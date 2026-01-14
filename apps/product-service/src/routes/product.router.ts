import express from 'express';
import { createProduct, getAllProducts } from '../controller/product.controller';
// import isAuthenticated from '@packages/middleware/isAuthenticated'; // Uncomment to protect routes

const router = express.Router();

router.post('/create-product', createProduct); // Should add IsSeller middleware here
router.get('/get-all-products', getAllProducts);

export default router;