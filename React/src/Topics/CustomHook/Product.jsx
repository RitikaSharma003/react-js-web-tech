import {useApi} from "./customHook";
const Product=()=>{
    const products=useApi("https://dummyjson.com/products");
   console.log(products); // 


    return <div>Products</div>
};
export default Product;
