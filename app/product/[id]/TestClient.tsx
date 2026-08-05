"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useCart } from "@/app/context/CartContext";


export default function ProductClient({

  product,

}: {

  product: {

    id: string;

    name: string;

    price: number;

    old_price:number;

    sale_price:number;

    image: string;

    images?: string[];

    description: string;

    fabric: string;

    fit: string;

    sizes?: string[];

    stock_s:number;

    stock_m:number;

    stock_l:number;

    stock_xl:number;

    stock_xxl:number;

  };

}) {



const { addToCart } = useCart();





const images =

product.images && product.images.length > 0

? product.images

: [product.image];





const [activeImage,setActiveImage] = useState(0);

const [selectedSize,setSelectedSize] = useState("");







useEffect(()=>{


if(images.length <= 1) return;


const timer = setInterval(()=>{


setActiveImage((prev)=>

(prev + 1) % images.length

);


},4000);



return ()=>clearInterval(timer);


},[images.length]);







const sizes = [


{

name:"S",

stock:product.stock_s

},


{

name:"M",

stock:product.stock_m

},


{

name:"L",

stock:product.stock_l

},


{

name:"XL",

stock:product.stock_xl

},


{

name:"XXL",

stock:product.stock_xxl

},


].filter(size =>

product.sizes?.includes(size.name)

|| !product.sizes

);







const selectedStock = sizes.find(

(size)=>size.name === selectedSize

)?.stock;









function addProduct(){



if(!selectedSize){

alert("Please select size");

return;

}






if(!selectedStock || selectedStock <= 0){

alert("Out of stock");

return;

}







addToCart({

id:product.id,

name:product.name,

price:

product.sale_price > 0

? product.sale_price

: product.price,

image:images[activeImage],

size:selectedSize,

quantity:1,

stock:selectedStock,

});



alert("Added to cart");


}









return (


<main className="
min-h-screen
bg-white
text-black
px-8
py-16
">



<div className="
max-w-6xl
mx-auto
grid
md:grid-cols-2
gap-12
">






<div>


<div className="
relative
aspect-square
overflow-hidden
rounded-2xl
">


<Image

src={images[activeImage]}

alt={product.name}

fill

className="object-cover"

/>



</div>



</div>









<div className="
flex
flex-col
justify-center
">





<p className="
text-gray-500
tracking-[5px]
text-sm
">

ELAF COLLECTION

</p>





<h1 className="
text-5xl
font-serif
mt-5
">

{product.name}

</h1>








<div className="mt-6">


{

product.sale_price > 0 ? (


<div className="flex items-center gap-4">


<span className="
text-gray-400
line-through
text-xl
">

EGP {product.old_price}

</span>



<span className="
text-2xl
font-semibold
">

EGP {product.sale_price}

</span>



</div>


) : (


<p className="text-2xl">

EGP {product.price}

</p>


)


}



</div>









<div className="
mt-8
space-y-5
text-gray-600
">



<p>

{product.description}

</p>





<div>


<p className="text-black font-semibold">

Fabric

</p>


<p>

{product.fabric}

</p>


</div>





<div>


<p className="text-black font-semibold">

Fit

</p>


<p>

{product.fit}

</p>


</div>





</div>









<div className="mt-10">


<p className="
text-sm
tracking-widest
mb-4
">

SELECT SIZE

</p>







<div className="
flex
gap-3
flex-wrap
">



{

sizes.map((size)=>(


<button

key={size.name}

disabled={size.stock <= 0}

onClick={()=>setSelectedSize(size.name)}

className={`

border

px-5

py-3

transition


${

selectedSize === size.name

?

"bg-black text-white"

:

""

}



${

size.stock <=0

?

"opacity-40 line-through"

:

"hover:bg-black hover:text-white"

}

`}

>


{size.name}


</button>



))


}





</div>


</div>









{

selectedStock && selectedStock <=5 && (


<p className="
text-red-500
mt-4
">

Only {selectedStock} left in stock

</p>


)

}









<button

onClick={addProduct}

className="
mt-10
bg-black
text-white
py-4
rounded-xl
hover:bg-gray-800
transition
"


>

ADD TO CART

</button>









</div>






</div>


</main>


);


}