import { NextFunction, Request, Response } from "express";
import prisma from "@packages/libs/prisma"; // Ensure this path is correct for your repo structure
import { ValidationError } from "@packages/error-handler";

// Create Product
export const createProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name, description, price, stock, images, shopId } = req.body;

        if (!name || !description || !price || !stock || !shopId) {
            return next(new ValidationError("Please fill all fields!"));
        }

        const product = await prisma.products.create({
            data: {
                name,
                description,
                price: parseFloat(price),
                stock: parseInt(stock),
                images: images || [],
                shopId
            }
        });

        res.status(201).json({ success: true, product });
    } catch (error) {
        next(error);
    }
};

// Get All Products
export const getAllProducts = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const products = await prisma.products.findMany({
            include: { shop: { select: { name: true } } }, // Include shop name
            orderBy: { createdAt: 'desc' }
        });
        res.status(200).json({ success: true, products });
    } catch (error) {
        next(error);
    }
};