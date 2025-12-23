
import React, { useEffect, useState } from 'react';
import Header from './Header';
import Dropdown from '../../utills/Dropdown';
import { PiPhoneCallBold } from "react-icons/pi";  
import { IoSearchSharp } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa6";
import { BsHandbag } from "react-icons/bs";
import { FaRegUser } from "react-icons/fa";
import { RiMenu3Fill } from "react-icons/ri";
import { MdClose } from "react-icons/md";

const Navigation = () => {

  const [toggle, setToggle] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);

  const toggleHandler = () => {
    setToggle(!toggle);
  };

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };


  useEffect(() => {
    const delay = setTimeout(() => {
      if (search.trim() !== "") {
        fetch(`https://dummyjson.com/products/search?q=${search}`)
          .then(res => res.json())
          .then(data => setProducts(data.products));
      } else {
        setProducts([]);
      }
    }, 400);

    return () => clearTimeout(delay);
  }, [search]);

  return (
    <div className="shadow lg:shadow-none relative">

      <Header />

      <div className="container px-5 mx-auto py-[15px]">
        <div className="grid grid-cols-5 items-center">

          <div className="col-span-2 hidden lg:flex items-center">
            <Dropdown />
          </div>

          <div className="col-span-1 flex justify-center">
            <img src="/images/Logo.png" className="max-w-[130px]" alt="Logo"/>
          </div>

          <div className="col-span-2 hidden lg:flex gap-6 justify-end items-center">
            <div className="flex items-center gap-2">
              <PiPhoneCallBold />
              <span>(219) 555-0114</span>
            </div>

            <ul className="flex items-center gap-4">
              <li
                className="text-2xl cursor-pointer"
                onClick={() => setShowSearch(true)}
              >
                <IoSearchSharp />
              </li>
              <li className="text-2xl"><FaRegHeart /></li>
              <li className="text-2xl relative">
                <BsHandbag />
                <span className="absolute text-[10px] top-0 -right-[5px] bg-green-400 border border-white w-[15px] h-[15px] flex items-center justify-center rounded-full text-white">
                  2
                </span>
              </li>
              <li className="text-2xl"><FaRegUser /></li>
            </ul>
          </div>

          <div
            onClick={toggleHandler}
            className="menu cursor-pointer lg:hidden col-span-4 text-2xl flex justify-end items-center"
          >
            {toggle ? <MdClose /> : <RiMenu3Fill />}
          </div>

        </div>
      </div>

      {showSearch && (
        <div
          className="fixed inset-0 bg-black/60 z-50 flex justify-center items-start pt-28"
          onClick={() => setShowSearch(false)}
        >
          <div
            className="bg-white w-[80%] max-w-3xl p-6 rounded-lg shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >

            <h1 className="text-xl font-bold text-black mb-3">
              Search Product
            </h1>

            <input
              type="search"
              placeholder="search product"
              className="w-full border-b-2 border-b-blue-300 p-3 focus:outline-none"
              value={search}
              onChange={handleSearch}
              autoFocus
            />


            <div className="mt-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">

                {products.length > 0 ? (
                  products.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white shadow-lg p-4 rounded-lg transition hover:scale-[1.02]"
                    >
                      <img
                        src={item.images?.[0]}
                        alt={item.title}
                        className="w-full h-40 object-cover rounded-md"
                      />
                      <h2 className="text-md font-semibold mt-2">
                        {item.title}
                      </h2>
                      <p className="text-sm text-gray-700 mt-1 line-clamp-2">
                        {item.description}
                      </p>

                      <div className="mt-2 text-sm">
                        <b>Price:</b> ${item.price} <br />
                        <b>Discount:</b> <del>{item.discountPercentage}%</del>
                      </div>
                    </div>
                  ))
                ) : search.length > 0 ? (
                  <h2 className="col-span-4 text-center font-semibold">
                    No Data Found
                  </h2>
                ) : (
                  <h2 className="col-span-4 text-center text-gray-500">
                    Search something to see results...
                  </h2>
                )}

              </div>
            </div>

          </div>
        </div>
      )}

      <div
        className={`sidebar lg:hidden fixed transform transition-transform duration-300 z-40
        ${toggle ? "translate-x-0" : "-translate-x-full"}
        px-5 py-10 top-0 h-screen bg-green-100 max-w-[300px] w-[80%] text-xl`}
      >
        <Dropdown />
      </div>

    </div>
  );
};

export default Navigation;
