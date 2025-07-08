import { useParams, useNavigate } from "react-router-dom";
import { useEffect,useState,useContext } from "react";
import { CartContext } from "../context/CartContext";


function ProductDetailPage() {
    const {id}= useParams();
    const navigate =useNavigate();
    const [product, setProduct]= useState(null);
    const {addToCart}= useContext(CartContext);
    useEffect(()=>{
        fetch(`https://fakestoreapi.com/products/${id}`)
        .then(res=> res.json())
        .then(data=> setProduct(data));
        
    },[id]);
    if (!product) return <div> ⏳ </div>;

    return ( 
        <div className="container mt-5">
            <div className="row g-4 align-items-center">
                <div className="col-md-6"><img src={product.image} className= "img-fluid" style={{maxHeight: '400px', objectFit: 'contain'}} alt= {product.title}/></div>
                <div className="col-md-6">
                    <div className="border-bottom pb-3 mb-3">
                       <h3 className="fw-bold mb-2">{product.title}</h3>
                        <p className="text-secondary mb-4" style={{ lineHeight: '1.6' }}>{product.description}</p>
                       <h4 className="text-success mb-2 fw-semibold"> ${product.price}</h4>
                       <button className="btn btn-success" onClick={()=> { addToCart(product); navigate('/cart');}}>Cart</button>
                    </div>
                   
                </div>
            </div>
        </div>
     );
}

export default ProductDetailPage;