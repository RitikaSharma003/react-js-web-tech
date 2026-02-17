import React, { Component } from "react";
import "./style.css";
import Card from "./Card";
import { useState,useEffect } from "react";
import SearchBar from "./SearchBar";
const Container=()=>{
    const [allProducts,setAllProducts]=useState([]);
    const [displayproducts,setDisplayProducts]=useState([]);
    const [filter,setFilter]=useState(false);
    const [sort,setSort]=useState("none");
     const[search,setSearch]=useState("");

    useEffect(()=>{
        getCrafts();

    },[])

    useEffect(()=>{
        applyFilterandSort();

    },[filter,sort,allProducts])


    const getCrafts=async()=>{
        try{
            const response=await fetch("https://api.theindianhome.in/api/product/list");
            if(!response.ok)
            throw new Error("failed to fetch ");

                const data =await response.json();
                setAllProducts(data.products);
// setDisplayProducts(data.products);


            }
            catch(error)
            {
console.log("Error",error);

            }
        
    }


    const applyFilterandSort=()=>{

        let result=[...allProducts];
        if(filter)
        { 
            result=result.filter(product=>product.rating>4);
        }
        if(sort=== "highToLow")
        {
            result=result.sort((a,b)=>b.price-a.price);
         
        }
        else if(sort==="lowToHigh")
        {
            result=result.sort((a,b)=>a.price-b.price);
          
        }
          setDisplayProducts(result);
    }





const handleTopRated=()=>{
    setFilter(!filter);
}

const handleHighSort=()=>{
    setSort(sort==="highToLow"?"none":"highToLow");
}

const handleLowSort=()=>{
    setSort(sort==="lowToHigh"?"none":"lowToHigh");
}

const handleReset=()=>{
    setFilter(false);
    setSort("none");
}




    return  (displayproducts.length===0)?"hello":<div id="container-component"> 
    
    
           <div className="top-banner">


            {/* SearchBar  */}
            <SearchBar   setSearch={setSearch} search={search}/>

        <button onClick={handleTopRated}>
            {filter ? "✅ Top Rated Crafts" :"Top Rated Crafts"}
        </button>

        <button onClick={handleHighSort}>
         {sort === "highToLow" ? "✅ High To Low": "High To Low"}
        </button>

        <button onClick={handleLowSort}>
         {sort ==="lowToHigh" ? "✅ Low To High": "Low To High"}
        </button>

        <button onClick={handleReset}>
          Reset
        </button>

      </div>

    
          <div className="card-container">
  
          {
            // displayProducts = [ {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}]
            displayproducts.map(product => <Card key={product._id} {...product}/>)
          }
      </div>

    
    </div>        


      
       
    

}
export default Container ;
