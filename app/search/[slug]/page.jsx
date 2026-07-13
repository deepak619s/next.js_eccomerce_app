"use client";

import { useProductContext } from "../../context/ProductContext";
import React from "react";
import Product from "../../components/Product";

const page = ({ params }) => {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const { slug } = React.use(params);

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const { products } = useProductContext();

  const items = products.filter((p) => p.title.toLowerCase().includes(slug));

  return (
    <div>
      <Product items={items} />
    </div>
  );
};

export default page;
