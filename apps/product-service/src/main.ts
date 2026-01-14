import express from 'express';
import cors from 'cors';
import { errorMiddleware } from '@packages/error-handler/error-middleware';
import productRouter from './routes/product.router';

const app = express();

app.use(
  cors({
    origin: ['http://localhost:3000', 'http://localhost:3001'],
    allowedHeaders: ['Authorization', 'Content-Type'],
    credentials: true,
  })
);

app.use(express.json());

// Routes
// Gateway proxies requests to /api/products -> /api here
app.use('/api', productRouter);

app.get('/health', (req, res) => {
    res.send({ message: 'Product Service is running' });
});

// Global Error Handler
app.use(errorMiddleware);

const PORT = process.env.PORT || 6002;
app.listen(PORT, () => {
    console.log(`Product service is running on http://localhost:${PORT}`);
});