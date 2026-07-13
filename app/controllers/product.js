import { NextResponse } from "next/server";
import Product from "../Models/Product";

// Add Product
export const createProduct = async (req) => {
  const body = await req.json();

  const newProduct = await Product.create(body);

  return NextResponse.json({
    message: "Product added successfully",
    success: true,
    newProduct,
  });
};

// Get All Products
export const getProducts = async () => {
  const product = await Product.find();

  return NextResponse.json({
    message: "All Product Fetched...!!",
    success: true,
    product,
  });
};
