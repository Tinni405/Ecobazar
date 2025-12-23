import React from 'react';
import { Link } from 'react-router-dom';
import { IoIosArrowDown } from "react-icons/io";

const Dropdown = () => {

    let menuItems = [
        {
            id:1, 
            title: "Home", 
            path: "/",
            children: [
                { id:1, title: "Home Sub 1", path: "/home-sub1" },
                { id:2, title: "Home Sub 2", path: "/home-sub2" },
            ]
        },

        {
            id:2, 
            title: "Shop", 
            path: "/shop",
            children: [
                { id:1, title: "Shop Sub 1", path: "/shop-sub1" },
                { id:2, title: "Shop Sub 2", path: "/shop-sub2" },
            ]
        },

        {
          id:3,
          title: "Pages",
          path: "/pages",
          children: [
             {id:1, title: "Page Sub 1", path: "/one"},
             {id:2, title: "Page Sub 2", path: "/two"},
          ],
        },

        {
            id:4, 
            title: "Blog", 
            path: "/blog",
            children: [
                { id:1, title: "Blog Sub 1", path: "/blog-sub1" },
                { id:2, title: "Blog Sub 2", path: "/blog-sub2" },
            ]
        },

        {id:5, title: "About Us", path: "/about-us"},   
    ];

  return (
    <div>
        <ul className='flex flex-col lg:flex-row gap-5'>
        {
          menuItems.map(menu => (
            <li className='relative group' key={menu.id}>

              <Link 
                  className='flex items-center gap-1 text-[14px] font-[500] text-gray-600 font-poppins' 
                  to={menu.path}
              >
                {menu.title}

                { menu.children && (
                    <span className='mt-1'>
                        <IoIosArrowDown />
                    </span>
                )}
              </Link>


              {menu.children && (
                <ul className='group-hover:mt-0 z-10 group-hover:visible transition-all duration-200 invisible bg-white shadow-lg absolute w-[150px] left-0 top-full mt-5'>
                  {menu.children.map(sub => (
                    <li className='px-5 py-1 hover:bg-gray-100' key={sub.id}>
                      <Link to={sub.path}>{sub.title}</Link>
                    </li>
                  ))}
                </ul>
              )}

            </li>
          ))
        }
        </ul>
    </div>
  );
};

export default Dropdown;
