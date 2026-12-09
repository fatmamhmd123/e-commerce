import React, { useContext } from 'react'
import { CiHeart } from 'react-icons/ci'
import { FaShare, FaStar } from 'react-icons/fa'
import { FaRegStarHalfStroke } from 'react-icons/fa6'
import { TiShoppingCart } from 'react-icons/ti'
import { CartContext } from '../../component/context/CartContext'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

function ProductInfo({product}) {
    const{cartItems,addToCart , addToFavorites,favorites , removeFromFav}=useContext(CartContext)
    const navigate=useNavigate()
const isInCart = cartItems.some(i => i.id === product.id )

    
    const handleQddToCart=()=>{
  addToCart(product)

  toast.success(
    <div className="toast-wrapper">
      <img src={product.images[0]} alt="" className="toast-img" />

      <div className="toast-content">
        <strong>{product.title}</strong>
        added to Cart
        <div>
      <button className="btn" onClick={()=> navigate('/cart')}>View Cart</button>
        </div>
      </div>
    </div>
    ,{duration : 3500}
  )
  
}

// favorite
const isInFav = favorites.some(i => i.id === product.id )
const handleAddToFav= ()=>{
  if(isInFav){
    removeFromFav(product.id)
    toast.error(`${product.title} Removed From favorites`)
  }else{
    addToFavorites(product)
    toast.success(`${product.title} added To favorites`)
  }
}


    return (
    <div className="details-item">
                <h1 className='name'>{product.title}</h1>
                    <div className="stars">
                                <FaStar/>
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaRegStarHalfStroke />
                            </div>
                            <p className='price'>$ {product.price}</p>

                            <h5>Availability: <span>{product.availabilityStatus}</span></h5>
                            <h5>Brand: <span>{product.brand}</span></h5>
                            <p className='desc'>{product.description}</p>
                            <h5 className='stock'><span>"Harry Up! Only ${product.stock} Products Left in Stock.</span></h5>

<button className={`btn ${isInCart ? 'in-cart' : " "}`} onClick={handleQddToCart} >
    {isInCart ?"item in cart" : "Add To Cart "}                <TiShoppingCart/>
</button>

<div className="icons">
            <span className={`${isInFav ? "in-fav" : ""}`} onClick={handleAddToFav}><CiHeart /></span>
            <span><FaShare /></span>
        </div>
                    
            </div>
  )
}

export default ProductInfo
