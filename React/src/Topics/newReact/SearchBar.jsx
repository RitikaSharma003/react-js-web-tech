import React from 'react'
import{useState} from "react";
import "./style.css";

const SearchBar = ({setSearch,search}) => {
   
const handleChange=(e)=>{
    setSearch(e.target.value);
    console.log("search",search);
}

  return (
    <div id="search-component">
        <input type="text"  placeholder='search here....'  value={search} onChange={handleChange}/>
        <button>
❌
        </button>
        <button>
🔍
        </button>
    
    </div>
  )
}

export default SearchBar
