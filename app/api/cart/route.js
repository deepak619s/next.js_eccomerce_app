import connectDB from "../../utils/database";
import { addToCart, clearItems, getCartItems } from "../../controllers/cart";

// http://localhost:3000/api/cart    ( Method -> POST)
export async function POST(req) {
  await connectDB();
  return addToCart(req);
}

// http://localhost:3000/api/cart    ( Method -> GET)
export async function GET(req) {
  await connectDB();
  return getCartItems(req);
}

// http://localhost:3000/api/cart    ( Method -> DELETE)
export async function DELETE(req) {
  await connectDB();
  return clearItems(req);
}
