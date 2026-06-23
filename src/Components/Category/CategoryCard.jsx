import React from "react";
import { Link } from "react-router-dom";
import classes from "./Category.module.css";

const CategoryCard = ({ data }) => {
  return (
    <div className={classes.Category}>
     <Link to={`/category/${data.name}`}>

        <span>
          <h2>{data?.title}</h2>
        </span>
        <img src={data?.imgLink} alt={data?.title || "Category image"} />
        <p>Shop now</p>
      </Link>
    </div>
  );
};
export default CategoryCard;