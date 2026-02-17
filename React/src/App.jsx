import StatesInFunctionBased from "./Topics/02_States/StatesInFunctionBased";
import StatesInClassBased from "./Topics/02_States/StatesInClassBased";
import DropDown from "./Topics/02_States/Dropdown";
import PropsParent from "./Topics/03_props/PropsParent";
import DrillingParent from "./Topics/04_PropsDrilling/DrillingParent";
import Parent1 from "./Topics/05_context/Parent1";
import Context from "./Topics/05_context/Context";
import MyContext from "./Topics/05.1_context-rivision/MyContext";
import ParentComp from "./Topics/05.1_context-rivision/ParentComp";
import UserLists from "./Topics/06_Lists/UserLists";
import LifeCycleInCBC from "./Topics/07_LifeCycle/LifeCycleInCBC";
import { useState } from "react";
import LifeCycleInFBC from "./Topics/07_LifeCycle/LifeCycleInFBC";
import Fetch1 from "./Topics/08_FetchApi/Fetch1";
import Fetch2 from "./Topics/08_FetchApi/Fetch2";
import Loader from "./Components/Loader";
import Navbar from "./Topics/09_ReactCss/Navbar";
import Header from "./Topics/09_ReactCss/Header";
import Card from "./Topics/09_ReactCss/Card";
import Footer from "./Topics/09_ReactCss/Footer";
import Controlled1 from "./Topics/10_Forms/Controlled1";
import Controlled2 from "./Topics/10_Forms/Controlled2";
import Uncontrolled from "./Topics/10_Forms/Uncontrolled";
import Reducer from "./Topics/Reducer/Reducer";
import Dashboard from "./Topics/Task1/Dashboard";
import Router from "./Topics/Task1/Router";
import MemoExample from "./Topics/Memo and Callback/MemoExample";
import Product from "./Topics/CustomHook/Product";
import Container from "./Topics/newReact/Container";
import Counter from "./Topics/useEffect Stale case/Counter";

function App() {
  const [toggle, setToggle] = useState(false);

  const handleToggle = () => setToggle(!toggle);

  return (
    <div>
      {/* <StatesInFunctionBased /> */}
      {/* <StatesInClassBased /> */}
      {/* <DropDown/> */}
      {/* <PropsParent/> */}
      {/* <DrillingParent /> */}
      {/* <Context>
        <Parent1 />
      </Context> */}

      {/* <MyContext>
        <ParentComp />
      </MyContext> */}

      {/* <UserLists/> */}

      {/* <button onClick={handleToggle}>toggle me</button> */}

      {/* {toggle && <LifeCycleInCBC />} */}

      {/* {toggle && <LifeCycleInFBC />} */}

      {/* <Fetch1 /> */}

      {/* <Fetch2 /> */}

      {/* <Navbar /> */}

      {/* <Header/> */}

      {/* <Card/> */}

      {/* <Footer/> */}

      {/* <Controlled1 /> */}

      {/* <Controlled2/> */}
      {/* <Uncontrolled/> */}
      {/* <Reducer/> */}
       {/* <Dashboard/>   */}

       {/* <Router/>  */}
       {/* <Product/> */}
      <MemoExample/>
      {/* <Container/> */}  <Counter/>
    </div>
  );
}

export default App;
