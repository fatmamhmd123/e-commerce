import React, { useContext } from 'react'
import { CartContext } from '../../component/context/CartContext'
import Product from '../../component/slideProducts/Product'
import PageTransition from '../../component/PageTransition'

function Favorites() {
const{favorites} = useContext(CartContext)

  return (

    <PageTransition>
        <div className="category-products favoritesPage">
            <div className="container">
                <div className="top-slide">
                    <h2>Your Favorites</h2>
                </div>
                
                    {favorites.length === 0 ? (
                        <p>No Favorites Products Yet.</p>
                    ): (
                        <div className="products">
                            {favorites.map(item => (
                            <Product item={item} key={item.id}/>
                            ))}
                        </div>
                    )}

            </div>

        </div>
    </PageTransition>
  )
}

export default Favorites
