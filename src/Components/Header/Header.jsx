import React from 'react'
import Classes from "./Header.module.css"
import { BsSearch } from "react-icons/bs";
import { SlLocationPin } from "react-icons/sl";
import { BiCart } from "react-icons/bi";
import { Link } from 'react-router-dom';
import LowerHeader from './LowerHeader';

const Header = () => {
  return (
    <>
        <section>
            <div className={Classes.header_container}>
                              {/* Logo */}
                <div className={Classes.logo_container}>  
                    <Link to="/">
                        <img src="https://pngimg.com/uploads/amazon/small/amazon_PNG11.png" alt="amazon logo" />
                    </Link>
                    <div className={Classes.delivery}>
                        <span>
                            <SlLocationPin size={18}/>
                        </span>
                        <div>
                            <p>Deliver to</p>
                            <span>Ethiopia</span>
                        </div>
                    </div>
                </div>
                              {/* search section */}
                <div className={Classes.search}>
                    <select name="" id="">
                        <option value="All">All</option>
                    </select>
                    <input type="text" name="" id="" placeholder="Search Amazon" />
                    <BsSearch size={16} /> 
                </div> 
            

                              {/*other section */}
                <div className={Classes.other_container}>
                    <Link to="" className={Classes.language}>
                    <img src="https://cdn.britannica.com/33/4833-050-F6E415FE/Flag-United-States-of-America.jpg" alt="america flag" />
                        <select>
                            <option value="">EN</option>
                        </select>
                    </Link>

                              {/* three component */}
                    <Link to='' className={Classes.language1}>
                        <p>Hello, sign in</p>
                        <span>Account & Lists</span>
                    </Link>

                              {/* orders */}
                    <Link to='' className={Classes.language2}>
                    <p>Returns</p>
                    <span>& orders</span>
                    </Link>

                    {/* cart */}
                    <Link className={Classes.cart}>
                        <span className={Classes.cart_count0}>0</span>
                        <BiCart size={40} />
                        <span className={Classes.cart_count1}>Cart</span>
                    </Link>

                </div>
            </div>    
        </section>
<LowerHeader/>
    </>
  );
}

export default Header