"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { supabase } from "@/lib/supabase";


export default function CartPage() {


  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    total,
  } = useCart();



  const [shippingPrice,setShippingPrice] = useState(0);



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






  const shipping =

    total >= 2000

    ? 0

    : cart.length > 0

    ? shippingPrice

    : 0;





  const finalTotal = total + shipping;






  return (


    <main className="min-h-screen bg-[#fafafa] px-6 py-12">


      <div className="max-w-7xl mx-auto">



        <h1 className="text-4xl font-semibold mb-2">

          Shopping Cart

        </h1>




        <p className="mb-8 text-gray-500">

          Products in cart: {cart.length}

        </p>






        {cart.length === 0 ? (



          <div className="bg-white rounded-2xl p-16 text-center shadow-sm">


            <h2 className="text-2xl font-medium">

              Your cart is empty

            </h2>



            <p className="text-gray-500 mt-3">

              Start shopping and add your favourite pieces.

            </p>




            <Link

              href="/"

              className="inline-block mt-8 bg-black text-white px-8 py-4 rounded-xl"

            >

              Continue Shopping

            </Link>



          </div>



        ) : (



          <div className="grid lg:grid-cols-3 gap-8">





            <div className="lg:col-span-2 space-y-6">



              {cart.map((item)=>(



                <div

                  key={`${item.id}-${item.size}`}

                  className="bg-white rounded-2xl p-5 shadow-sm flex gap-5"

                >



                  <div className="relative w-36 h-40">


                    <Image

                      src={item.image}

                      alt={item.name}

                      fill

                      sizes="144px"

                      className="object-cover"

                    />


                  </div>






                  <div className="flex-1">



                    <h2 className="text-xl font-semibold">

                      {item.name}

                    </h2>




                    <p className="text-gray-500">

                      Size: {item.size}

                    </p>




                    <p className="mt-2">

                      EGP {item.price}

                    </p>





                    <div className="flex items-center gap-3 mt-5">


                      <button

                        onClick={()=>decreaseQuantity(

                          item.id,

                          item.size

                        )}

                        className="border w-10 h-10"

                      >

                        -

                      </button>




                      <span>

                        {item.quantity}

                      </span>





                      <button

                        onClick={()=>increaseQuantity(

                          item.id,

                          item.size

                        )}

                        className="border w-10 h-10"

                      >

                        +

                      </button>


                    </div>





                    <button

                      onClick={()=>removeFromCart(

                        item.id,

                        item.size

                      )}

                      className="text-red-500 mt-5"

                    >

                      Remove

                    </button>




                  </div>



                </div>



              ))}



            </div>








            <div className="bg-white rounded-2xl p-8 shadow-sm h-fit">



              <h2 className="text-2xl font-semibold mb-8">

                Order Summary

              </h2>





              <div className="flex justify-between">


                <span>

                  Subtotal

                </span>


                <span>

                  EGP {total}

                </span>


              </div>







              <div className="flex justify-between mt-3">


                <span>

                  Shipping

                </span>



                <span>

                  {shipping === 0 && total >= 2000

                  ? "FREE"

                  : `EGP ${shipping}`

                  }


                </span>


              </div>







              <hr className="my-6" />







              <div className="flex justify-between font-bold text-xl">


                <span>

                  Total

                </span>



                <span>

                  EGP {finalTotal}

                </span>


              </div>







              <Link

                href="/checkout"

                className="block w-full bg-black text-white py-4 mt-8 rounded-xl text-center"

              >

                CHECKOUT

              </Link>



            </div>





          </div>



        )}



      </div>



    </main>


  );


}