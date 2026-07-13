"use client";

import React from "react";
import Product from "./components/Product";
import { useProductContext } from "./context/ProductContext";

const page = () => {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const { data } = useProductContext();
  return (
    <div>
      <Product items={data} />
    </div>
  );
};

export default page;
