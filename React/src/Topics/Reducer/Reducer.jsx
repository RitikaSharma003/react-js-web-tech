import React from 'react'
import { useReducer } from 'react';
let initialState=0;
const reducerFunc=(prevState,action)=>{
    switch(action)
    {
        case "incre":
            return prevState+1;
            case "decre":
                return prevState-1;
                case "reset":
                    return  0;

    }
}

const Reducer = () => {

const [state,dispatch]=useReducer(reducerFunc,initialState);


  return (
    <div>
        <h1 className="text-center text-4xl">Learn useReducer{state}</h1>

      <button  className="bg-gray-400 m-3" onClick={()=>{
        dispatch("incre")
      }}>Increment</button>
      <br />
        <button  className="bg-gray-400 m-3" onClick={()=>{
        dispatch("decre")
      }}>decrement</button>
      <br />
        <button  className="bg-gray-400 m-3" onClick={()=>{
        dispatch("reset")
      }}>reset</button>
    </div>
  )
}

export default Reducer
