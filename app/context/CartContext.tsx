"use client";


import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";


import type { CartProduct } from "../types/product";




type CartContextType = {

  cart: CartProduct[];

  setCart: React.Dispatch<
    React.SetStateAction<CartProduct[]>
  >;

  addToCart:(item:CartProduct)=>void;

  removeFromCart:(id:string,size:string)=>void;

  increaseQuantity:(id:string,size:string)=>void;

  decreaseQuantity:(id:string,size:string)=>void;

  clearCart:()=>void;

  total:number;

};





const CartContext = createContext<
CartContextType | undefined
>(undefined);







export function CartProvider({

children,

}:{

children:ReactNode;

}){



const [cart,setCart]=useState<CartProduct[]>([]);





useEffect(()=>{


const saved = localStorage.getItem(
"elaf-cart"
);


if(saved){

setCart(JSON.parse(saved));

}


},[]);







useEffect(()=>{


localStorage.setItem(

"elaf-cart",

JSON.stringify(cart)

);


},[cart]);









function addToCart(item:CartProduct){


const existing = cart.find(

(product)=>

product.id === item.id &&

product.size === item.size

);





if(existing){


if(existing.quantity >= existing.stock){


alert(
"Maximum available quantity reached"
);


return;

}





setCart((prev)=>

prev.map((product)=>

product.id === item.id &&

product.size === item.size

?

{

...product,

quantity:product.quantity + 1,

}

:

product

)

);


}

else{


setCart((prev)=>[

...prev,

item

]);


}


}









function removeFromCart(

id:string,

size:string

){


setCart((prev)=>

prev.filter((item)=>

!(

item.id===id &&

item.size===size

)

)

);


}









function increaseQuantity(

id:string,

size:string

){


setCart((prev)=>

prev.map((item)=>{


if(

item.id===id &&

item.size===size

){


if(item.quantity >= item.stock){


alert(
"Maximum available quantity reached"
);


return item;


}



return {


...item,


quantity:item.quantity + 1


};



}



return item;



})

);


}









function decreaseQuantity(

id:string,

size:string

){


setCart((prev)=>

prev.map((item)=>

item.id===id &&

item.size===size &&

item.quantity>1

?

{

...item,

quantity:item.quantity-1

}

:

item

)

);


}









function clearCart(){


setCart([]);


localStorage.removeItem(
"elaf-cart"
);


}









const total = cart.reduce(


(sum,item)=>

sum +

item.price *

item.quantity,


0


);









return(

<CartContext.Provider

value={{

cart,

setCart,

addToCart,

removeFromCart,

increaseQuantity,

decreaseQuantity,

clearCart,

total

}}

>


{children}


</CartContext.Provider>

);


}








export function useCart(){


const context = useContext(CartContext);



if(!context){


throw new Error(

"useCart must be used inside CartProvider"

);


}




return context;


}