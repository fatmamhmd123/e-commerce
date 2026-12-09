import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Product from '../../component/slideProducts/Product'
import './categoryPage.css'
import SlideProductLoading from '../../component/slideProducts/SlideProductLoading'
import PageTransition from '../../component/PageTransition'

function CategoryPage() {
const {category} = useParams()
const[loading,setLoading]=useState(true)

const[categoryProducts,setCategoryProducts]=useState([])

useEffect(()=>{
    fetch(`https://dummyjson.com/products/category/${category}`)
    .then((res)=>res.json())
    .then((data)=>{
        setCategoryProducts(data)
    })
    .catch((err)=>console.log(err))
    .finally(()=> setLoading(false))
},[category])

  return (
   <PageTransition key={category}>
    <div className="category-products">

{loading? <SlideProductLoading key={category} /> :
  <div className="container">
  <div className="top-slide">
                <h2>{category}: {categoryProducts.limit}</h2>
                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quibusdam, optio!</p>
            </div>

    <div className="products">
        {categoryProducts.products.map((item,index)=>(
            <Product item={item} key={index}/>
        ))}
    </div>
    </div>
}

  
   </div>
   </PageTransition>
  )
}

export default CategoryPage
