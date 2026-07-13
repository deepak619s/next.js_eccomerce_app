"use client";

import axios from "axios";
import React, { useContext, useEffect, useState } from "react";

import { createContext } from "react";

const API_BASE_URL = "/api";

// create product context
const ProductContext = createContext();

// create product provider
export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [data, setData] = useState([]);
  const [cart, setCart] = useState([]);

  const addTocart = async (title, imgSrc, price, toast) => {
    const api = await axios.post(`${API_BASE_URL}/cart`, {
      title,
      imgSrc,
      price,
    });

    if (api.data.success) {
      toast.success(api.data.message, {
        position: "top-right",
        autoClose: 1500,
      });
    }
  };

  const getCartItems = async () => {
    const api = await axios.get(`${API_BASE_URL}/cart`);
    setCart(api.data.cartItems);
  };

  const clearCartItems = async () => {
    const api = await axios.delete(`${API_BASE_URL}/cart`);
    getCartItems();
  };

  useEffect(() => {
    const fetchAllProducts = async () => {
      const api = await axios.get(`${API_BASE_URL}/products`);
      setProducts(api.data.product);
      setData(api.data.product);
    };

    // eslint-disable-next-line react-hooks/set-state-in-effect
    getCartItems();

    fetchAllProducts();
  }, []);

  return (
    <ProductContext.Provider
      value={{
        products,
        data,
        setData,
        addTocart,
        getCartItems,
        cart,
        clearCartItems,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

// custom hook for context
export const useProductContext = () => useContext(ProductContext);

export default ProductContext;
