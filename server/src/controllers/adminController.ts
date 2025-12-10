import { Request, Response } from 'express';
import User from '../models/User';
import Order from '../models/Order';
import Product from '../models/Product';

// @desc    Get all users
// @route   GET /admin/users
// @access  Private/Admin
export const getUsers = async (req: Request, res: Response) => {
  const users = await User.find({});
  res.json(users);
};

// @desc    Get dashboard analytics
// @route   GET /admin/analytics
// @access  Private/Admin
export const getAnalytics = async (req: Request, res: Response) => {
  const totalSalesResult = await Order.aggregate([
    {
      $group: {
        _id: null,
        totalSales: { $sum: '$totalPrice' },
      },
    },
  ]);
  const totalSales = totalSalesResult[0]?.totalSales || 0;

  const totalOrders = await Order.countDocuments();
  const totalProducts = await Product.countDocuments();
  const totalUsers = await User.countDocuments();

  // Low stock products
  const lowStockProducts = await Product.find({ stock: { $lt: 5 } }).select('title stock');

  res.json({
    totalSales,
    totalOrders,
    totalProducts,
    totalUsers,
    lowStockProducts,
  });
};
