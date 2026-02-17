

import { Provider } from "react-redux";
import Counter from "./Counter";
import { myReduxStore } from "./store";
const App = () => {
  return (
   <Provider store={myReduxStore}>
    <Counter/>
   </Provider>
  )
}

export default App
