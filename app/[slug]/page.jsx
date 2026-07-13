"use client";

import React, { useEffect, useState } from "react";
import { useProductContext } from "../context/ProductContext";
import Product from "../components/Product";
import Image from "next/image";

const Page = ({ params }) => {
  const { slug } = React.use(params);

  const { products } = useProductContext();

  const [productById, setProductById] = useState(null);
  const [relatedProduct, setRelatedProduct] = useState([]);

  useEffect(() => {
    const filterProduct = products.find((fil) => fil._id === slug);

    if (filterProduct) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setProductById(filterProduct);

      const related = products.filter(
        (rel) => rel.category === filterProduct.category,
      );

      setRelatedProduct(related);
    }
  }, [products, slug]);

  if (!productById) {
    return <p className="text-center my-5">Loading...</p>;
  }

  return (
    <div>
      <div className="container my-5">
        <div className="row align-items-center">
          <div className="col-md-6 d-flex justify-content-center align-items-center p-4">
            <Image
              src={productById.imgSrc}
              alt={productById.title}
              width={500}
              height={500}
              unoptimized
              style={{
                width: "50%",
                height: "auto",
                borderRadius: "10px",
                border: "1px solid yellow",
              }}
            />
          </div>

          {/* Product Details */}
          <div className="col-md-6 text-center">
            <h1 className="card-title">{productById.title}</h1>
            <p className="card-text">{productById.description}</p>

            <button className="btn btn-primary mx-3">
              {productById.price}
            </button>

            <button className="btn btn-danger mx-3">Buy now</button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <h1 className="text-center my-5">Related Products</h1>
      <Product items={relatedProduct} />
    </div>
  );
};

export default Page;
