import { useEffect, useState } from "react";
import ProductCard from '../components/ProductCard'

const ProductList = () => {
    const [details, setDetails] = useState([]);

    useEffect(()=>{
        fetch('https://fakestoreapi.com/products')
        .then((Response)=> Response.json())
        .then((data)=> setDetails(data))
        .catch((error) => console.error(error));
    },[]);
    return ( 
        <div className="container mt-4">
            <h2>Product List</h2>

            <div className="row">
                {details.map(product=>(
                    <div className="col-md-4 mb-4" key={product.id}> 
                    <ProductCard product={product}/>
                    </div>
                ))}

            </div>

        </div>
     );
};
 
export default ProductList;