import { useSelector,useDispatch } from "react-redux"
import { incre,decre } from "./counterSlice"
const Counter = () => {
    let count=useSelector((state)=>{state.counter})
    const dispatch=useDispatch();

  return (
    <div>
      <h1>Counter:{count}</h1>
      <button onClick={()=>dispatch(incre)}>Increment</button>
       <button onClick={()=>dispatch(decre)}>Decrement</button>
    </div>
  )
}

export default Counter
