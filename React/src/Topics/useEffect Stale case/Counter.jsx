import React from 'react'
import { useState,useEffect } from 'react'
const Counter = () => {
    const[count,setCount] = useState(0);

useEffect(()=>{
setInterval(()=>{ 
console.log("count",count);  //  here due to setinterval taking the value of a closure  as parent vaue is  zero 
//~Stale case in useEffect when  the eefect captures an old value of a variable from a previous render  and keep using it even though the varibale has since updated '. 

},1000)
},[count])
  return (
    <div>
      <h1>Count:{count}</h1>
      <button onClick={()=>{setCount(count+1)}}></button>
    </div>
  )
}

export default Counter
