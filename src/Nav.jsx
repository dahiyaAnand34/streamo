import "./Nav.css";
import { Link } from "react-router-dom";

function Nav() {
    return (
        <>
            <div className="nav-upper">
                
                <ul className="link-list">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/category">All movies</Link></li>
                    <li><Link to="/new">New Upcoming</Link></li>
                </ul>

            </div>
        </>
    );
}

export default Nav;
