import React, { useContext } from 'react'
import { CartContext } from '../../component/context/CartContext'
import { FaTrashAlt } from "react-icons/fa";
import './cart.css'
import PageTransition from '../../component/PageTransition';

function Cart() {

    const {cartItems , increaseQuantity , decreaseQuantity , removeFromCart}=useContext(CartContext)
console.log(cartItems)

const total=cartItems.reduce((acc,item)=>acc + item.price * item.quantity ,0)

  return (
   <PageTransition>
     <div className='checkout'>
        <div className="ordersummary">
            <h1 >Order Summary</h1>
            <div className="items">
    {cartItems.length === 0 ? (
        <p>Your Cart Is Empty</p>
    ): (
        cartItems.map((item,index)=>(
            <div className="item-cart" key={index}>
                <div className="image-name">
<div className="image-item">
    <img src={item.images[0]} alt="" />

</div>
                    <div className="content">
                        <h4>{item.title}</h4>
                        <p className='price-item'>${item.price}</p>

                        <div className="quantity-control">
                            <button onClick={()=> decreaseQuantity(item.id)}>-</button>
                            <span className='quantity'>{item.quantity}</span>
                            <button onClick={()=> increaseQuantity(item.id)}>+</button>
                        </div>
                    </div>
                </div>
                <button onClick={()=> removeFromCart(item.id)} className='delete-item'><FaTrashAlt /></button>
            </div>
        ))
    )}
            </div>

            <div className="buttom-summary">
                <div className="shop-table">
                    <p>Total:</p>
                    <span className='total-checkout'>${total.toFixed(2)}</span>
                </div>

                <div className="button-div">
                    <button type='submit'>Place Order</button>
                </div>
            </div>
        </div>
    </div>
   </PageTransition>
  )
}

export default Cart
