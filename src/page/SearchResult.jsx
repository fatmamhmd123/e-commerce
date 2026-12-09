import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import PageTransition from '../component/PageTransition';
import SlideProductLoading from '../component/slideProducts/SlideProductLoading';
import Product from '../component/slideProducts/Product';

function SearchResult() {

    const[loading,setLoading]=useState(true)
    const [results,setResults]=useState([])
    const query=new URLSearchParams(useLocation().search).get("query");
    console.log(query)

    useEffect(()=>{
        const fetchResults=async()=>{
            try{
                const res=await fetch(
                    `https://dummyjson.com/products/search?q=${query}`
                )
                const data=await res.json();
                setResults(data.products || [])
            }catch(error){
                console.log(error)
            } finally{
                setLoading(false)
            }
        }
        if(query) fetchResults();
    },[query])

  return (
   <PageTransition key={query}>
 <div className="category-products">

{loading? <SlideProductLoading key={query} /> :
 results.length>0 ? (
 <div className="container">
  <div className="top-slide">
                <h2>Results for: {query}</h2>
            </div>

    <div className="products">
        {results.map((item,index)=>(
            <Product item={item} key={index}/>
        ))}
    </div>
    </div>
 ) 
: <div className="container">
    <p>No Results Found</p>
</div>

}

  
   </div>
   </PageTransition>
  )
}

export default SearchResult
