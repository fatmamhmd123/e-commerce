import React, { useEffect, useState } from 'react'
import { IoIosMenu } from "react-icons/io";
import { IoMdArrowDropdownCircle } from "react-icons/io";
import { Link, useLocation } from 'react-router-dom';
import { PiSignInLight } from "react-icons/pi";
import { FaUserPlus } from "react-icons/fa6";

const NavLinks=[
    {title: "Home", link:"/"},
    {title: "About", link:"/about"},
    {title: "Accessories", link:"/accessorries"},
    {title: "Blog", link:"/blog"},
    {title: "Contact", link:"/contact"},

]

export default function BtnHeader() { 
    const location=useLocation()
const[categories,setCategories]=useState([])
const [isCategoryOpen,setIsCategoryOpen]=useState(false)

useEffect(()=>{
    setIsCategoryOpen(false)
}, [location])

useEffect(()=>{
    fetch('https://dummyjson.com/products/categories')
    .then((res)=> res.json())
    .then((data)=> setCategories(data))
},[])

console.log(categories)
    
    return (
    <div>
    <div className="btn-header">
        <div className="container">
            <nav className="nav">

                <div className="category-nav">
                    <div className="category-btn" onClick={()=> setIsCategoryOpen(!isCategoryOpen)}>
                        <IoIosMenu />
                        <p>Browse Category</p>
                        <IoMdArrowDropdownCircle />

                    </div>
                <div className={`category-nav-list ${isCategoryOpen ? "active" : ""}`}>
                    {
                        categories.map((category)=>(
                            <Link key={category.slug} to={`category/${category.slug}`}>{category.name}</Link>
                        ))
                    }
                </div>
                </div>

                <div className="nav-links">
                    {NavLinks.map((item)=>(
                        <li key={item.link} className={location.pathname === item.link ? "active" : ""}><Link to={item.link}>{item.title}</Link></li>
                        
                    ))}
                </div>

            </nav>

            <div className="sign-regs-icon">
                <Link to="/"><PiSignInLight /></Link>
                <Link yo="/"><FaUserPlus /></Link>
                
            </div>


        </div>
    </div>
    </div>
            )
}
