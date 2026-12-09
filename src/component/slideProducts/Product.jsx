import { FaStar } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import { CiHeart } from "react-icons/ci";
import { FaShare } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { FaCheck } from "react-icons/fa";
import toast from "react-hot-toast";


export default function Product ({item}) {
const navigate=useNavigate()

const{cartItems , addToCart ,  addToFavorites,favorites , removeFromFav}=useContext(CartContext)

const isInCart = cartItems.some(i => i.id === item.id )
const handleQddToCart=()=>{
  addToCart(item)

  toast.success(
    <div className="toast-wrapper">
      <img src={item.images[0]} alt="" className="toast-img" />

      <div className="toast-content">
        <strong>{item.title}</strong>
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
const isInFav = favorites.some(i => i.id === item.id )
const handleAddToFav= ()=>{
  if(isInFav){
    removeFromFav(item.id)
    toast.error(`${item.title} Removed From favorites`)
  }else{
    addToFavorites(item)
    toast.success(`${item.title} added To favorites`)
  }
}


  return ( 
    <div>
      <div className={`product ${isInCart ? 'in-cart' : " "}`}>
       <Link to={`/products/${item.id}`}>
        <span className="status-cart"><FaCheck /> in cart</span>

        <div className="img-product">
            <img src={item.images[0]} alt="" />
        </div>
        <p className='name-product'>{item.title}</p>
        <div className="stars">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaRegStarHalfStroke />
        </div>
        <p className="price"><span>{item.price}</span></p>
</Link>
        <div className="icons">
            <span className="btn-addToCart" onClick={handleQddToCart}><FaShoppingCart /></span>
            <span className={`${isInFav ? "in-fav" : ""}`} onClick={handleAddToFav}><CiHeart /></span>
            <span><FaShare /></span>
        </div>
      </div>
    </div>
  )
}
