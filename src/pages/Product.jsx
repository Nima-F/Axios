import { useContext , useReducer} from "react";
import Navbar from "../componet/Navbar";
import { ContextValue } from "../App";

function Product(){
    const {state} =useContext(ContextValue)
    return(
        <>
        <Navbar/>
    
        <h1>{state.count}</h1>
        <div className="vl"><h1>سلام قشنگم :)</h1></div>
        {/* <Outlet/> */}
        </>
    )
}
export default Product;