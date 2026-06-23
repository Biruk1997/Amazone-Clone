import React from "react";
import CategoryCard from "./CategoryCard";
import { Categoryinfos } from "./CategoryFullInfos"; 
import classes from "./Category.module.css";
const Category = () => {
  return (
    <section className={classes.category__container}>
      {Categoryinfos.map((info, index) => (
        <CategoryCard key={index} data={info} />
      ))}
    </section>
  );
};
console.log(Categoryinfos);

export default Category;