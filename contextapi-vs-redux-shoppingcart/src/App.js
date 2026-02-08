import React, { useContext } from "react";
import { useSelector, useDispatch } from "react-redux";
import "./App.css";
import { CartContext } from "./context/CartContext";

const products = [
  { id: 1, name: "Laptop" },
  { id: 2, name: "Phone" },
  { id: 3, name: "Headphones" }
];

function App() {
  const { cart: contextCart, addToCart } = useContext(CartContext);
  const reduxCart = useSelector(state => state.cart);
  const dispatch = useDispatch();

  return (
    <div className="cart-page">

      <h1 className="page-title">
        Shopping Cart – Context API vs Redux
      </h1>

      <div className="cart-wrapper">

        {/* CONTEXT CART */}
        <div className="cart-card context">
          <h2>Context API</h2>
          <p className="subtitle">Local Global State</p>

          <div className="cart-box">
            {contextCart.length === 0
              ? <span className="empty">Cart is Empty</span>
              : contextCart.map((item, i) => (
                  <span key={i} className="chip green">
                    {item.name}
                  </span>
                ))
            }
          </div>

          {products.map(p => (
            <button
              key={p.id}
              className="cart-btn green-btn"
              onClick={() => addToCart(p)}
            >
              Add {p.name}
            </button>
          ))}
        </div>

        {/* REDUX CART */}
        <div className="cart-card redux">
          <h2>Redux</h2>
          <p className="subtitle">Centralized Store</p>

          <div className="cart-box">
            {reduxCart.length === 0
              ? <span className="empty">Cart is Empty</span>
              : reduxCart.map((item, i) => (
                  <span key={i} className="chip red">
                    {item.name}
                  </span>
                ))
            }
          </div>

          {products.map(p => (
            <button
              key={p.id}
              className="cart-btn red-btn"
              onClick={() =>
                dispatch({ type: "ADD_TO_CART", payload: p })
              }
            >
              Add {p.name}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;
