import React, { useState,useMemo, useCallback } from 'react'
import MemoChild from './MemoChild';

const MemoExample = () => {
    const [add,setAdd]=useState(0);
    const[minus,setMinus]=useState(100);

    // function multiply()
    // { console.log("multiply");
    //     return add *2;
       

    //     }

    // function display(){
    //     console.log("hi");

    // }


    const display=useCallback(()=>{
console.log("gijhj");

    },[]);

   let memorized_value= useMemo(()=>{ // ? returns memorized value 
console.log("multiply");
return add*2; //?at the time of mnius component render but calculation will not be done '

    },[add]);





  return (
    <div>

        {/* <p>Multiplication:{multiply()}</p> */}
          <p>Multiplication:{memorized_value}</p> 
        <p>Addition: {add} </p>
        <button onClick={()=>{setAdd(add+1)}}> Add</button>
      

        <p>Subtraction: {minus} </p>
        <button onClick={()=>{setMinus(minus-1)}}> Add</button>

        <MemoChild display={display}/>
    </div>
  )
}

export default MemoExample
