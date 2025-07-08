
import { useNavigate } from "react-router-dom";

const ProductCard = ({product}) => {
    const navigate = useNavigate();
    return (  
        <div className=" card h-100">
            <img src={product.image} className="card-img-top p-3" alt={product.title}style={{height:'200px', objectFit:'contain'}}/>
            <div className="card-body">
                <h5 className="card-title">{product.title}</h5>
                <p className="card-text">${product.price}</p>
             
                <button  onClick={() => navigate(`/product/${product.id}`)}>View Details</button>

            </div>





        </div>
    );
};
 
export default ProductCard;