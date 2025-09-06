import { BrowserRouter, Routes, Route } from "react-router-dom";
import { createContext, useReducer } from "react";
import HomePage from "./pages/HomePage";
import Product from "./pages/Product";
export const ContextValue = createContext();
const Show = { count: 1 };
const Reducer = (state, action) => {
  switch (action.type) {
    case "increase":
      return { count: state.count + 1 };
    case "decrease":
      return { count: state.count - 1 };
  }
};

function App() {
  const [state, dispatch] = useReducer(Reducer, Show);
  function Increase() {
    dispatch({ type: "increase" });
  }

  function Decrease() {
    dispatch({ type: "decrease" });
  }
  return (
    <>
      <h1>count🤙</h1>
      <ContextValue.Provider value={{ Decrease, Increase, state }}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/product" element={<Product />} />
            {/* <Route path="/dashi" element={<Dashi/>} /> */}
            {/* <Route path="/Notfound" element={<Notfound/>}/> */}
          </Routes>
        </BrowserRouter>
      </ContextValue.Provider>
    </>
  );
}

export default App;
