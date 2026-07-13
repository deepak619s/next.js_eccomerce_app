"use client";

import React from "react";
import { useProductContext } from "../context/ProductContext";
import Link from "next/link";
import Image from "next/image";

const page = () => {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const { cart, clearCartItems } = useProductContext();
  return (
    <div className="text-center my-5">
      <div className="container my-5" style={{ width: "55%" }}>
        {cart.length == 0 ? (
          <div className="text-center">
            <h1>Your Cart is empty</h1>
            <Link href="/" className="btn btn-warning">
              Continue Shopping...
            </Link>
          </div>
        ) : (
          cart.map((curElem) => (
            <div
              key={curElem._id}
              className="card my-5 mb-3 bg-dark text-light"
              style={{ width: "700px" }}
            >
              <div className="row d-flex justify-content-center align-items-center">
                <div className="col-md-4 d-flex justify-content-center align-items-center p-3">
                  <Image
                    src={curElem.imgSrc}
                    alt={curElem.title}
                    width={500}
                    height={500}
                    unoptimized
                    style={{
                      width: "100%",
                      height: "auto",
                      borderRadius: "10px",
                      border: "1px solid yellow",
                    }}
                  />
                </div>

                <div className="col-md-8">
                  <div className="card-body text-center">
                    <h3 className="card-title">{curElem.title}</h3>
                    <p className="card-text">{curElem.description}</p>
                    <button className="btn btn-primary mx-3">
                      {curElem.price}
                    </button>
                    <button className="btn btn-danger mx-3">Buy now</button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {cart.length > 0 && (
        <button onClick={clearCartItems} className="btn btn-danger">
          Clear Cart
        </button>
      )}
    </div>
  );
};

export default page;
