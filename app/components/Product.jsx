"use client";

import Link from "next/link";
import Image from "next/image";
import React from "react";
import { useProductContext } from "../context/ProductContext";

import { ToastContainer, toast, Bounce } from "react-toastify";

const Product = ({ items }) => {
  const { addTocart, getCartItems } = useProductContext();

  if (items.length === 0) {
    return (
      <h1 className="text-center my-5" style={{ marginTop: "15rem" }}>
        Loading...
      </h1>
    );
  }

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={1500}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Bounce}
      />
      <div className="container my-5">
        <div className="row">
          {items.map((curElem) => (
            <div
              key={curElem._id}
              className="col-lg-4 col-md-6 my-3 text-center d-flex justify-content-center align-items-center"
            >
              <div
                className="card bg-dark text-light"
                style={{ width: "18rem" }}
              >
                <Link href={`/${curElem._id}`}>
                  <div className="d-flex justify-content-center align-items-center p-4">
                    <Image
                      src={curElem.imgSrc}
                      alt={curElem.title}
                      className="card-img-top"
                      width={200}
                      height={200}
                      unoptimized
                      style={{
                        borderRadius: "10px",
                        border: "1px solid yellow",
                      }}
                    />
                  </div>
                </Link>

                <div className="card-body">
                  <h5 className="card-title">{curElem.title}</h5>
                  <p className="card-text">{curElem.description}</p>

                  <button className="btn btn-primary mx-3">
                    ₹{curElem.price}
                  </button>
                  <button
                    onClick={() => {
                      addTocart(
                        curElem.title,
                        curElem.imgSrc,
                        curElem.price,
                        toast,
                      );

                      getCartItems();
                    }}
                    className="btn btn-warning mx-3"
                  >
                    Add To Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Product;
