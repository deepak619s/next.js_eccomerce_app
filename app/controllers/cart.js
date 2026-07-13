import Cart from "../Models/Cart";
import { NextResponse } from "next/server";

// Add items to cart
export const addToCart = async (req) => {
  const body = await req.json();

  const newCart = await Cart.create(body);

  return NextResponse.json({
    message: "Items added to cart successfully",
    success: true,
    cartItems: newCart,
  });
};

// Get items from cart
export const getCartItems = async (req) => {
  const cartItems = await Cart.find();
  return NextResponse.json({
    message: "Fetched all cart items",
    success: true,
    cartItems,
  });
};

// Clear all cart items
export const clearItems = async (req) => {
  await Cart.deleteMany({});
  return NextResponse.json({
    message: "Cart has been cleared..!!",
    success: true,
  });
};
