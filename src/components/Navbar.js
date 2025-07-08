import { NavLink, } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import './Navbarstyles.css'


const Navbar = () => {
  const { cartItems } = useContext(CartContext);

  return (
         <nav className="navbar navbar-expand-lg   px-4" >
      <div className="container-fluid ">
       
        
      <NavLink className="navbar-brand d-flex align-items-center text-white fw-bold" to="/">
          <img
            src="https://images-static.nykaa.com/fashion-images/pub/media/logo-full.svg"
            alt="Logo"
            width="150"
            height="80"
            className="me-2"
            style={{ objectFit: "contain" }}
          />
          
        </NavLink>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto ">

            <li className="nav-item ">
              <NavLink  to="/"   className="nav-link text-white">Home</NavLink></li>

            <li className="nav-item ">
              <NavLink  to="/productlist" className="nav-link text-white " >Products</NavLink></li>

            <li className="nav-item">
              <NavLink  to="/about"className="nav-link  text-white" >About Us</NavLink></li>

            <li className="nav-item">
              <NavLink  to="/contact"className="nav-link text-white" >Contact Us</NavLink></li>

          </ul>
          
              <input className="form-control w-50 mx-2" type="search" placeholder="🔎Search products"></input>

            </div>
            
          <NavLink to="/cart" className="btn btn-outline-light">
            🛒 Cart ({cartItems.length})
          </NavLink>
        </div>
      
    </nav>
     
        



  );
};

export default Navbar;