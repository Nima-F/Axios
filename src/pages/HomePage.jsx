import Navbar from "../componet/Navbar";
// import {useContext} from "../App"

import { useContext } from "react";
import { ContextValue } from "../App";

function HomePage() {
  const {Decrease, Increase} = useContext(ContextValue);
  return (
    <>
      <Navbar />
      <div className="Home">
        <h1>Velcome the Home🏠</h1>
        <button onClick={Increase}></button>
        <button onClick={Decrease}></button>
      </div>
    </>
  );
}
// function Button({number, setNumber}){
//     return(
//         <>
//         <button onClick={() => setNumber(number + 1 )}>Click</button>
//         </>
//     )
// }
export default HomePage;
