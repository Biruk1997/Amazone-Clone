import React, { useContext, useEffect, useState } from 'react'
import LayOut from '../../Components/LayOut/LayOut'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { productUrl } from '../../Api/EndPoint'
import Loader from '../../Components/Loader/Loader'
import { Rating } from '@mui/material'
import Classes from "./ProductDetail.module.css";
import { DataContext } from '../../Components/DataProvider/DataProvider'
import { Type } from '../../Utility/Actiontype'

export default function ProductDetail() {
  const { productId } = useParams()
  const [product, setProduct] = useState(null);
  const [isLoading, setisLoading] = useState(false);
  const [, dispatch] = useContext(DataContext);

  useEffect(() => {
    setisLoading(true)
    axios
      .get(`${productUrl}/products/${productId}`)
      .then((res) => {
        const p = res.data;
        // normalize dummyjson shape to match what the component expects
        setProduct({
          ...p,
          image: p.thumbnail,
          rating: { rate: p.rating, count: p.stock },
        });
        setisLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setisLoading(false);
      });
  }, [productId]);

  return (
    <LayOut>
      {isLoading ? (
        <Loader />
      ) : product && (
        <div className={Classes.container}>
          {/* Left - Image */}
          <div className={Classes.image__section}>
            <img src={product.image} alt={product.title} className={Classes.image} />
          </div>

          {/* Right - All info */}
          <div className={Classes.info__section}>
            <h1 className={Classes.title}>{product.title}</h1>
            <div className={Classes.rating}>
              <Rating value={product.rating?.rate} precision={0.1} readOnly />
              <span>{product.rating?.count} ratings</span>
            </div>
            <hr />
            <p className={Classes.price}>${product.price?.toFixed(2)}</p>
            <p className={Classes.description}>{product.description}</p>
            <button
              className={Classes.cart__btn}
              onClick={() =>
                dispatch({
                  type: Type.ADD_TO_BASKET,
                  item: {
                    id: product.id,
                    image: product.image,
                    title: product.title,
                    rating: product.rating,
                    price: product.price,
                  },
                })
              }
            >
              Add to Cart
            </button>
          </div>
        </div>
      )}
    </LayOut>
  )
}