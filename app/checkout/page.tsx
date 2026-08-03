"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/app/context/CartContext";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";


export default function CheckoutPage(){


  const { cart, clearCart } = useCart();

  const router = useRouter();



  const [name,setName] = useState("");

  const [phone,setPhone] = useState("");

  const [address,setAddress] = useState("");

  const [shippingPrice,setShippingPrice] = useState(0);

  const [loading,setLoading] = useState(false);





  useEffect(()=>{

    getShippingPrice();

  },[]);






  async function getShippingPrice(){


    const {data,error}=await supabase

    .from("settings")

    .select("shipping_price")

    .eq("id",1)

    .single();




    if(!error && data){


      setShippingPrice(

        Number(data.shipping_price)

      );


    }


  }







  const productsTotal = cart.reduce(

    (total,item)=>

      total + item.price * item.quantity,

    0

  );






  const shipping =

    productsTotal >= 2000

    ? 0

    : shippingPrice;







  const finalTotal =

    productsTotal + shipping;








  function getStockColumn(size:string){


    switch(size){


      case "S":
        return "stock_s";


      case "M":
        return "stock_m";


      case "L":
        return "stock_l";


      case "XL":
        return "stock_xl";


      case "XXL":
        return "stock_xxl";


      default:
        return null;

    }


  }










  async function placeOrder(){



    if(!name || !phone || !address){

      alert("Please fill all information");

      return;

    }




    if(cart.length===0){

      alert("Cart is empty");

      return;

    }







    try{


      setLoading(true);





      for(const item of cart){


        const column=getStockColumn(item.size);


        if(!column) continue;




        const {data:product}=await supabase

        .from("products")

        .select("*")

        .eq("id",Number(item.id))

        .single();






        if(!product) continue;





        if(Number(product[column]) < item.quantity){


          throw new Error(

            `${item.name} is out of stock`

          );


        }



      }









      const {data:order,error:orderError}=await supabase

      .from("orders")

      .insert({


        customer_name:name,

        customer_phone:phone,

        customer_address:address,


        subtotal_price:productsTotal,


        shipping_price:shipping,


        total_price:finalTotal,


        status:"Pending"



      })

      .select()

      .single();







      if(orderError){

        throw orderError;

      }









      const items=cart.map(item=>({



        order_id:order.id,


        product_id:Number(item.id),


        product_name:item.name,


        price:item.price,


        quantity:item.quantity,


        size:item.size



      }));








      const {error:itemError}=await supabase

      .from("order_items")

      .insert(items);






      if(itemError){

        throw itemError;

      }









      for(const item of cart){



        const column=getStockColumn(item.size);


        if(!column) continue;





        const {data:product}=await supabase

        .from("products")

        .select("*")

        .eq("id",Number(item.id))

        .single();






        if(!product) continue;








        await supabase

        .from("products")

        .update({


          [column]:

          Number(product[column]) - item.quantity



        })

        .eq("id",product.id);



      }









      await fetch("/api/telegram",{

        method:"POST",

        headers:{


          "Content-Type":"application/json"

        },


        body:JSON.stringify({


          message:`


🛒 NEW ELAF ORDER


👤 ${name}


📞 ${phone}


📍 ${address}



🧾 Products:

${cart.map(item=>`


${item.name}

Size: ${item.size}

Qty: ${item.quantity}

EGP ${item.price * item.quantity}


`).join("\n")}



💵 Products:

EGP ${productsTotal}



🚚 Shipping:

${shipping === 0 ? "FREE" : `EGP ${shipping}`}



💰 Total:

EGP ${finalTotal}



Status:

Pending


`

        })


      });







      clearCart();


      alert("Order placed successfully");


      router.push("/");






    }catch(error:any){



      console.log(error);


      alert(error.message);



    }finally{


      setLoading(false);


    }



  }









  return(



    <main className="min-h-screen bg-white text-black px-8 py-16">



      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">






        <div>


          <h1 className="text-4xl font-semibold mb-8">

            Checkout

          </h1>





          <input

          placeholder="Full Name"

          value={name}

          onChange={(e)=>setName(e.target.value)}

          className="w-full border p-4 rounded-xl mb-4"

          />






          <input

          placeholder="Phone Number"

          value={phone}

          onChange={(e)=>setPhone(e.target.value)}

          className="w-full border p-4 rounded-xl mb-4"

          />







          <textarea

          placeholder="Address"

          value={address}

          onChange={(e)=>setAddress(e.target.value)}

          className="w-full border p-4 rounded-xl mb-4"

          />







          <button

          onClick={placeOrder}

          disabled={loading}

          className="w-full bg-black text-white py-4 rounded-xl"

          >

          {loading ? "Placing Order..." : "Place Order"}

          </button>



        </div>









        <div className="bg-[#f7f7f7] p-8 rounded-2xl">



          <h2 className="text-2xl font-semibold mb-6">

            Your Order

          </h2>







          {cart.map(item=>(



            <div

            key={`${item.id}-${item.size}`}

            className="flex justify-between mb-4"

            >



              <p>

                {item.name}

                <br/>

                <span className="text-gray-500">

                  {item.size} × {item.quantity}

                </span>


              </p>





              <p>

              EGP {item.price * item.quantity}

              </p>



            </div>



          ))}







          <hr className="my-6"/>







          <div className="flex justify-between mb-3">


            <span>

              Products

            </span>


            <span>

              EGP {productsTotal}

            </span>


          </div>








          <div className="flex justify-between mb-5">


            <span>

              Shipping

            </span>


            <span>


              {shipping === 0 && productsTotal >= 2000

              ? "FREE"

              : `EGP ${shipping}`

              }


            </span>


          </div>







          <div className="flex justify-between text-xl font-bold">


            <span>

              Total

            </span>



            <span>

              EGP {finalTotal}

            </span>


          </div>





        </div>






      </div>



    </main>



  );


}