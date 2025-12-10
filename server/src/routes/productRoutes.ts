import express from 'express';
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/productController';
import { protect, admin } from '../middlewares/authMiddleware';

const router = express.Router();

router.route('/').get(getProducts);
router.route('/:id').get(getProductById);

// Admin routes
router.route('/admin').post(protect, admin, createProduct);
router.route('/admin/:id')
    .put(protect, admin, updateProduct)
    .delete(protect, admin, deleteProduct);

export default router;
