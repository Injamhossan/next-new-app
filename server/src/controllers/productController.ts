import { Request, Response } from 'express';
import Product from '../models/Product';

interface AuthRequest extends Request {
  user?: any;
}

// @desc    Fetch all products
// @route   GET /products
// @access  Public
export const getProducts = async (req: Request, res: Response) => {
  const products = await Product.find({});
  res.json(products);
};

// @desc    Fetch single product
// @route   GET /products/:id
// @access  Public
export const getProductById = async (req: Request, res: Response) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

// @desc    Create a product
// @route   POST /admin/products
// @access  Private/Admin
export const createProduct = async (req: AuthRequest, res: Response) => {
  const { title, description, price, stock, category, images } = req.body;

  const product = new Product({
    title,
    description,
    price,
    stock,
    category,
    images: images || [],
    user: req.user._id,
  });

  const createdProduct = await product.save();
  res.status(201).json(createdProduct);
};

// @desc    Update a product
// @route   PUT /admin/products/:id
// @access  Private/Admin
export const updateProduct = async (req: AuthRequest, res: Response) => {
  const { title, description, price, stock, category, images } = req.body;

  const product = await Product.findById(req.params.id);

  if (product) {
    product.title = title || product.title;
    product.description = description || product.description;
    product.price = price ?? product.price;
    product.stock = stock ?? product.stock;
    product.category = category || product.category;
    product.images = images || product.images;

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

// @desc    Delete a product
// @route   DELETE /admin/products/:id
// @access  Private/Admin
export const deleteProduct = async (req: Request, res: Response) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    await product.deleteOne();
    res.json({ message: 'Product removed' });
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};
