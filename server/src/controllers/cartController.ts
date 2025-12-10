import { Request, Response } from 'express';
import Cart from '../models/Cart';

interface AuthRequest extends Request {
  user?: any;
}

// @desc    Get user cart
// @route   GET /cart
// @access  Private
export const getCart = async (req: AuthRequest, res: Response) => {
  let cart = await Cart.findOne({ user: req.user._id }).populate('cartItems.product');
  
  if (!cart) {
    cart = await Cart.create({ user: req.user._id, cartItems: [] });
  }
  
  res.json(cart);
};

// @desc    Update user cart
// @route   POST /cart
// @access  Private
export const updateCart = async (req: AuthRequest, res: Response) => {
  const { cartItems } = req.body;

  let cart = await Cart.findOne({ user: req.user._id });

  if (cart) {
    cart.cartItems = cartItems;
    const updatedCart = await cart.save();
    res.json(updatedCart);
  } else {
    const newCart = await Cart.create({
      user: req.user._id,
      cartItems,
    });
    res.status(201).json(newCart);
  }
};
