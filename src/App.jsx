import CountDisplay from "./components/CountDisplay";
import { useState, useReducer } from "react";
import "./App.css";
import productsData from "./mock/products.json";
import productReducer from "./reducers/productReducer.js";

function App() {
  const [state, dispatch] = useReducer(productReducer, productsData);

  const onChange = (e) => {
    dispatch({ type: e.target.value });
  };
  
  return (
    <>
      <div>
        <select onChange={onChange}>
          <option>Sort by</option>
          <option value="lowest-price">Lowest Price</option>
          <option value="highest-rating">Highest Rating</option>
        </select>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {
          state.products.map((product) => (
          <div style={{ width:'33%', border: '1px solid'}}>
            <img src={product.thumbnail} style={{height: '50px'}}/>
            <p>{product.title}</p>
            <p>Price: {product.price}</p>
            <p>Rating: {product.rating}</p>
          </div>
        ))
      }  
      </div>
    </>
  );
}

export default App;

// Pure Component Example
// function App() {
//   const [count, setCount] = useState(0)
//   const [isNightModeActive, setIsNightModeActive] = useState(true)

//   return (
//    <div className={`container ${isNightModeActive ? 'dark' : 'light'}`}>
//     <CountDisplay count={count}/>
//     <button onClick={() => setCount(count + 1)}>Increment</button>
//     <button onClick={() => setIsNightModeActive(!isNightModeActive)}>{ !isNightModeActive ? 'Switch to Dark Mode' : 'Switch to Light Mode'}</button>
//    </div>
//   )
// }
