import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      {/* back to top */}
      <div className="footer__top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        <span>Back to top</span>
      </div>

      {/* links grid */}
      <div className="footer__links">
        <div className="footer__col">
          <h3>Get to Know Us</h3>
          <ul>
            <li><Link to="/">Careers</Link></li>
            <li><Link to="/">Blog</Link></li>
            <li><Link to="/">About Amazon</Link></li>
            <li><Link to="/">Investor Relations</Link></li>
            <li><Link to="/">Amazon Devices</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h3>Make Money with Us</h3>
          <ul>
            <li><Link to="/">Sell products on Amazon</Link></li>
            <li><Link to="/">Sell on Amazon Business</Link></li>
            <li><Link to="/">Sell apps on AWS</Link></li>
            <li><Link to="/">Become an Affiliate</Link></li>
            <li><Link to="/">Advertise Your Products</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h3>Amazon Payment Products</h3>
          <ul>
            <li><Link to="/">Amazon Business Card</Link></li>
            <li><Link to="/">Shop with Points</Link></li>
            <li><Link to="/">Reload Your Balance</Link></li>
            <li><Link to="/">Amazon Currency Converter</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h3>Let Us Help You</h3>
          <ul>
            <li><Link to="/">Amazon and COVID-19</Link></li>
            <li><Link to="/">Your Account</Link></li>
            <li><Link to="/">Your Orders</Link></li>
            <li><Link to="/">Shipping Rates & Policies</Link></li>
            <li><Link to="/">Returns & Replacements</Link></li>
            <li><Link to="/">Manage Your Content</Link></li>
            <li><Link to="/">Help</Link></li>
          </ul>
        </div>
      </div>

      {/* bottom bar */}
      <div className="footer__bottom">
        <Link to="/">
          <img
            src="https://pngimg.com/uploads/amazon/amazon_PNG11.png"
            alt="amazon logo"
            className="footer__logo"
          />
        </Link>
        <div className="footer__bottom__links">
          <Link to="/">Conditions of Use</Link>
          <Link to="/">Privacy Notice</Link>
          <Link to="/">Your Ads Privacy Choices</Link>
        </div>
        <p className="footer__copy">
          © 1996–2024, Amazon.com, Inc. or its affiliates
        </p>
      </div>
    </footer>
  );
};

export default Footer;
