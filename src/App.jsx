import React from 'react'
import TopHeader from './component/header/TopHeader'
import BtnHeader from './component/header/BtnHeader'
import Home from './page/home/Home'
import { Route, Routes} from 'react-router-dom'
import ProductDetails from './page/productDetails/ProductDetails'
import Cart from './page/cart/Cart'
import {Toaster} from 'react-hot-toast'
import ScrollTop from './component/ScrollTop'
import {AnimatePresence} from 'framer-motion'
import CategoryPage from './page/CategoryPage/CategoryPage'
import SearchResult from './page/SearchResult'
import Favorites from './page/favorites/Favorites'

export default function App() {

  return (
    <div>
      <header>
        <TopHeader/>
        <BtnHeader/>
      </header>
      <Toaster position='bottom-right' toastOptions={{
        style :{
          background: '#e9e9e9',
          borderRadius:'5px',
          padding:"14px",
        }
      }} />

      <ScrollTop/>
      <AnimatePresence mode='wait'>
<Routes>
<Route path='/' element={<Home/>}/>
<Route path='/cart' element={<Cart/>}/>
<Route path='/search' element={<SearchResult/>}/>
<Route path='/favorites' element={<Favorites/>}/>
<Route path='/products/:id' element={<ProductDetails/>} />
<Route path='/category/:category' element={<CategoryPage/>} />

      </Routes>

      </AnimatePresence>
      
    </div>
  )
}
