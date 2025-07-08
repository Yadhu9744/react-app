import  { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { NavItem } from "react-bootstrap";
const CartPage =()=> {
    const {cartItems, increment, decrement, removeFromCart}= useContext(CartContext);

    const total = cartItems.reduce((sum) => sum + NavItem.price * NavItem.quantity, 0).toFixed(2);
   
    return (
        <div className="container mt-5">
   
   <h2 className="mb-4">Your Cart</h2>
      {cartItems.length === 0 ? (
        
        <h5>Your shopping Cart is empty!</h5>
       
      ) : (
        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody> {cartItems.map(item => (
                <tr key={item.id}>
                  <td>
                    <div className="d-flex align-items-center">
                      <img src={item.image} alt={item.title} style={{ width: '50px', height: '50px', objectFit: 'contain' }} className="me-2" />
                      <span>{item.title}</span>
                    </div>
                  </td>
                  <td>${item.price.toFixed(2)}</td>
                  <td>
                    <div className="d-flex align-items-center">
                      <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => decrement(item.id)}>-</button>
                      <span>{item.quantity}</span>
                      <button className="btn btn-sm btn-outline-secondary ms-2" onClick={() => increment(item.id)}>+</button>
                    </div>
                  </td>
                  <td>${(item.price * item.quantity).toFixed(2)}</td>
                  <td>
                    <button className="btn btn-sm btn-danger" onClick={() => removeFromCart(item.id)}>Remove</button>
                  </td>
                </tr>
              ))}
              <tr>
                <td colSpan="4" className="text-end fw-bold">Grand Total:</td>
                <td className="fw-bold">${total}</td>
              </tr>




              
            </tbody>
          </table>
        </div>
      )}
           </div>
    );
};

export default CartPage;