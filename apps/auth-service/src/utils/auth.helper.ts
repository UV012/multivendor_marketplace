import crypto from 'crypto';
import { ValidationError } from '@packages/error-handler';
import { NextFunction, Request, Response } from 'express';
// import { NextFunction, Request, Response } from 'express';
import redis from '@packages/libs/redis';
import { SendMail } from './sendMail';
import prisma from '@packages/libs/prisma';
// import exp from 'constants';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateRegistrationData = (data : any, userType: 'user' | 'seller') => {
    const { name, email, password, phone_number, country } = data;
    if (!name || !email || !password || (userType === 'seller' && (!phone_number || !country))) {
        throw new ValidationError ("Missing required fields!")
    }

    if (!emailRegex.test(email)) {
        throw new ValidationError("Invalid email format!");
    }
};

export const checkOtpRestrictions = async (email: string, next: NextFunction) => {
    if (await redis.get(`otp_lock:${email}`)){
        throw new ValidationError("Your account is locked due to multiple failed attempts. Please try again after 30 minutes.");
    }
    if (await redis.get(`otp_spam_lock:${email}`)) {
        throw new ValidationError(
            "You have reached the maximum number of OTP requests. Please try again after 1 hour.");
    }
    if (await redis.get(`otp_cooldown:${email}`)) {
        throw new ValidationError(
            "Please wait 1 minute before requesting a new OTP!"
        );
    }
};

export const trackOtpRequests = async (email: string, next: NextFunction) => {
    const otpRequestKey = `otp_request_count:${email}`;
    let otpRequests = parseInt(await redis.get(otpRequestKey) || '0');

    if (otpRequests >= 2) {
        await redis.set(`otp_spam_lock:${email}`, 'locked', 'EX', 3600); // Lock for 1 hour
        throw new ValidationError(
            "You have reached the maximum number of OTP requests. Please try again after 1 hour."
        );
    }

    await redis.set(otpRequestKey, otpRequests + 1, 'EX', 3600); // Track requests for 1 hour
};

export const sendOtp = async (name: string, email: string, template: string) => {
    const otp = crypto.randomInt(1000, 9999).toString();
    await SendMail(email, "Verify your email", template, { name, otp });
    await redis.set(`otp:${email}`, otp, 'EX', 300);
    await redis.set(`otp_cooldown:${email}`, "true", 'EX', 60);
};

export const verifyOtp = async (
    email: string,
    otp: string,
    next: NextFunction,
) => {
    const storedOtp = await redis.get(`otp:${email}`);
    if (!storedOtp) {
        throw new ValidationError("Expired or invalid OTP");
    }

    const failedAttemptsKey = `otp_attempts:${email}`;
    let failedAttempts = parseInt(await redis.get(failedAttemptsKey) || '0');

    if (storedOtp !== otp) {
        if (failedAttempts >= 2) {
            await redis.set(`otp_lock:${email}`, 'locked', 'EX', 1800); // Lock for 30 minutes
            await redis.del(`otp_lock:${email}`, failedAttemptsKey);
            throw new ValidationError(
                "Too many failed attempts. Your account is locked for 30 minutes."
            );
        }
        await redis.set(failedAttemptsKey, failedAttempts + 1, 'EX', 300);
        throw new ValidationError(`Incorrect OTP. ${2 - failedAttempts} attempts left.`);
    }

    await redis.del(`otp:${email}`, failedAttemptsKey);
};

export const handleForgotPassword = async (
    req: Request,
    res: Response,
    next: NextFunction,
    userType: 'user' | 'seller'
) => {
    try {
        const { email } = req.body;
        if (!email) throw new ValidationError("Email is required");

        // Find user/seller in Database
        const user = userType === 'user' ? await prisma.users.findUnique({where: { email }}) : await prisma.sellers.findUnique({where: { email }});

        if (!user) throw new ValidationError(`${userType} not found`);

        // Check OTP restrictions
        await checkOtpRestrictions(email, next);
        await trackOtpRequests(email, next);

        // Generate OTP and send email
        await sendOtp(user.name, email, userType === "user" ? "forgot-password-user-mail" : "forgot-password-seller-mail");
        res.status(200).json({ message: "OTP sent to your email. Please verify your account." });
    } catch (error) {
        next(error);
    }
};

export const verifyForgotPasswordOtp = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { email, otp } = req.body;
        if (!email || !otp) throw new ValidationError("Email and OTP are required");

        await verifyOtp(email, otp, next);

        res.status(200).json({message: "OTP verified successfully. You can now reset your password."});
        
    } catch (error) {
        next(error);
    }
};