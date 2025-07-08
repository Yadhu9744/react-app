import  { createContext,useState } from "react";
export const CartContext = createContext();

export const CartProvider =({children})=>{

  const [cartItems, setCartItems] =useState([]);

  const addToCart = (product)=>{
    setCartItems(prevItems => {
      const existing =prevItems.find(item => item.id === product.id);
       if (existing){
        return prevItems.map(item =>
          item.id ===product.id ? {...item, quantity: item.quantity +1}:item      
        );

       }else {
        return [...prevItems, {...product, quantity:1}];

       }
    });
  };

  const increment =(id)=>{
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id ===id ? {...item, quantity: item.quantity+1}: item
      )
    )
  };
   
  const decrement =(id)=>{
    setCartItems(prevItems =>
      prevItems.map(item=>
        item.id ===id? {...item, quantity : item.quantity > 1? item.quantity -1 :1 }: item
      )
    );
  };

  const removeFromCart =(id)=> {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));

  };
   
  return(
    <CartContext.Provider value ={{cartItems, addToCart, increment,decrement, removeFromCart}}>
      {children}
    </CartContext.Provider>
  )





}