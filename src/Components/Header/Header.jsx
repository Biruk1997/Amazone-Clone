import React, { useContext } from "react";
import Classes from "./Header.module.css";
import { BsSearch } from "react-icons/bs";
import { SlLocationPin } from "react-icons/sl";
import { BiCart } from "react-icons/bi";
import { Link, useNavigate } from "react-router-dom";
import LowerHeader from "./LowerHeader";
import { DataContext } from "../DataProvider/DataProvider";
import { auth } from "../../firebase";
import { signOut } from "firebase/auth";
import { Type } from "../../Utility/Actiontype";

const Header = () => {
  const [{ basket, user }, dispatch] = useContext(DataContext);
  const navigate = useNavigate();

  const totalItems = basket.reduce((sum, item) => sum + item.amount, 0);

  const handleSignOut = () => {
    signOut(auth).then(() => {
      dispatch({ type: Type.SET_USER, user: null });
      navigate("/");
    });
  };

  return (
    <>
      <section>
        <div className={Classes.header_container}>
          {/* Logo */}
          <div className={Classes.logo_container}>
            <Link to="/">
              <img
                src="https://pngimg.com/uploads/amazon/small/amazon_PNG11.png"
                alt="amazon logo"
              />
            </Link>
            <div className={Classes.delivery}>
              <span>
                <SlLocationPin size={18} />
              </span>
              <div>
                <p>Deliver to</p>
                <span>Ethiopia</span>
              </div>
            </div>
          </div>

          {/* Search */}
          <div className={Classes.search}>
            <select name="" id="">
              <option value="All">All</option>
            </select>
            <input
              type="text"
              placeholder="Search Amazon"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.target.value.trim()) {
                  navigate(`/category/${e.target.value.trim()}`);
                }
              }}
            />
            <BsSearch size={16} />
          </div>

          {/* Other */}
          <div className={Classes.other_container}>
            <Link to="" className={Classes.language}>
              <img
                src="https://cdn.britannica.com/33/4833-050-F6E415FE/Flag-United-States-of-America.jpg"
                alt="america flag"
              />
              <select>
                <option value="">EN</option>
              </select>
            </Link>

            {/* Sign in / Sign out */}
            {user ? (
              <div
                className={`${Classes.language1} ${Classes.user__btn}`}
                onClick={handleSignOut}
              >
                <p>Hello, {user.email?.split("@")[0]}</p>
                <span>Sign Out</span>
              </div>
            ) : (
              <Link to="/Auth" className={Classes.language1}>
                <p>Hello, sign in</p>
                <span>Account & Lists</span>
              </Link>
            )}

            {/* Orders */}
            <Link to="/Orders" className={Classes.language2}>
              <p>Returns</p>
              <span>& Orders</span>
            </Link>

            {/* Cart */}
            <Link to="/cart" className={Classes.cart}>
              <span className={Classes.cart_count0}>{totalItems}</span>
              <BiCart size={40} />
              <span className={Classes.cart_count1}>Cart</span>
            </Link>
          </div>
        </div>
      </section>
      <LowerHeader />
    </>
  );
};

export default Header;
