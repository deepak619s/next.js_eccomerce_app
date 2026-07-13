"use client";

import Link from "next/link";
import React, { useState } from "react";

import { FaSearch, FaShoppingCart } from "react-icons/fa";
import { useProductContext } from "../context/ProductContext";
import { usePathname, useRouter } from "next/navigation";

const Navbar = () => {
  const { products, data, setData, cart } = useProductContext();

  const filterByCategory = (category) => {
    setData(products.filter((cat) => cat.category == category));
  };

  const filerByPrice = (price) => {
    setData(products.filter((pri) => pri.price >= price));
  };

  const pathname = usePathname();

  const router = useRouter();

  const [searchTerm, setSearchTerm] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    router.push(`/search/${searchTerm}`);
    setSearchTerm("");
  };

  return (
    <>
      <nav
        className="navbar navbar-expand sticky-top p-3"
        style={{ backgroundColor: "blue" }}
      >
        <div className="container d-flex justify-content-center align-items-center">
          <Link href="/" className="navbar-brand fw-bold text-light">
            Next.Js Ecommerce App
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSubmit} className="d-flex flex-grow-1 mx-4">
            <div className="input-group">
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                type="text"
                className="form-control border-secondary"
                placeholder="Search Products..."
              />
              <button className="btn btn-danger" type="submit">
                <FaSearch />
              </button>
            </div>
          </form>

          {/* Cart Button */}
          <Link href="/cart" className="ms-2">
            <button className="btn btn-light position-relative">
              <FaShoppingCart className="fs-5 text-warning" />
              {cart.length > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {cart.length}
                </span>
              )}
            </button>
          </Link>
        </div>
      </nav>

      {/* Filter System */}

      {pathname === "/" && (
        <div className="container">
          <div className="bg-dark text-light my-3">
            <div className="container p-3 rounded">
              <div className="row">
                {/* Category Filters */}
                <div className="col-md-6 d-flex flex-wrap align-items-center gap-2">
                  <strong>Category: </strong>
                  <button
                    onClick={() => setData(products)}
                    className="btn btn-outline-light px-3"
                  >
                    All
                  </button>
                  <button
                    onClick={() => filterByCategory("mobiles")}
                    className="btn btn-outline-light px-3"
                  >
                    Mobiles
                  </button>
                  <button
                    onClick={() => filterByCategory("laptops")}
                    className="btn btn-outline-light px-3"
                  >
                    Laptops
                  </button>
                  <button
                    onClick={() => filterByCategory("tablets")}
                    className="btn btn-outline-light px-3"
                  >
                    Tablets
                  </button>
                </div>

                {/* Price Filter */}
                <div className="col-md-6 d-flex flex-wrap align-items-center gap-2">
                  <strong>Price: </strong>
                  <button
                    onClick={() => filerByPrice(29999)}
                    className="btn btn-outline-warning px-3"
                  >
                    {">="} 29,999
                  </button>
                  <button
                    onClick={() => filerByPrice(49999)}
                    className="btn btn-outline-warning px-3"
                  >
                    {">="} 49,999
                  </button>
                  <button
                    onClick={() => filerByPrice(69999)}
                    className="btn btn-outline-warning px-3"
                  >
                    {">="} 69,999
                  </button>
                  <button
                    onClick={() => filerByPrice(89999)}
                    className="btn btn-outline-warning px-3"
                  >
                    {">="} 89,999
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
