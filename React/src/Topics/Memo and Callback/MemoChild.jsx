import React,{memo} from 'react';
//?memo is a function used to avoid rerendering of a component unnecessary if we are not passing ny props. 


const MemoChild = (props) => {
    
    
console.log("hello");


  return (
    <div>
        <h1>MemoChild</h1>
   
    </div>
    

  )
}

export default memo(MemoChild);

