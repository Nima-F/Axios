import { Link } from "react-router-dom";

function Navbar(){
    return(
        <div className="moz">
        <ul>
            <li>
                <Link to="/">HomePage</Link>
            </li>
            <li>
                <Link to="/product">Product</Link>
            </li>
            <li>
                <Link to="/dashi">Dashi</Link>
            </li>
        </ul>
        </div>
    )
}
export default Navbar;