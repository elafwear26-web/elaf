"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";


export default function OrdersPage(){

  const router = useRouter();

  const [orders,setOrders] = useState<any[]>([]);
  const [loading,setLoading] = useState(true);



  useEffect(()=>{


    async function getOrders(){


      const {
        data:{
          session
        }

      } = await supabase.auth.getSession();




      if(!session){

        router.push("/login");

        return;

      }






      const {

        data,

        error

      } = await supabase


      .from("orders")


      .select(`

        *,

        order_items(*)

      `)


      .eq(

        "user_id",

        session.user.id

      )


      .order(

        "created_at",

        {

          ascending:false

        }

      );






      if(error){

        console.log(error);

      }

      else{

        setOrders(data || []);

      }






      setLoading(false);



    }





    getOrders();



  },[router]);









  if(loading){

    return(

      <div className="
      min-h-screen
      flex
      items-center
      justify-center
      ">

        Loading...

      </div>

    );

  }








  return(


    <main className="
    min-h-screen
    bg-[#f7f7f7]
    px-6
    py-32
    ">



      <div className="
      max-w-4xl
      mx-auto
      ">





        <h1 className="
        text-4xl
        font-serif
        text-center
        mb-10
        ">

          My Orders

        </h1>







        {
          orders.length === 0 ?


          (

            <div className="
            bg-white
            rounded-3xl
            p-8
            text-center
            ">

              <p className="text-gray-500">

                You don't have any orders yet.

              </p>


            </div>


          )



          :



          (

            <div className="space-y-6">


              {
                orders.map((order)=>(


                  <div

                  key={order.id}

                  className="
                  bg-white
                  rounded-3xl
                  p-8
                  shadow-sm
                  "


                  >





                    <div className="
                    flex
                    justify-between
                    mb-6
                    ">



                      <div>

                        <p className="text-gray-400 text-sm">

                          Order ID

                        </p>


                        <p className="font-bold">

                          #{order.id}

                        </p>


                      </div>








                      <div>

                        <p className="text-gray-400 text-sm">

                          Status

                        </p>


                        <p className="font-bold">

                          {order.status}

                        </p>


                      </div>




                    </div>









                    <div className="space-y-4">



                    {

                      order.order_items?.map((item:any)=>(



                        <div

                        key={item.id}

                        className="
                        border-b
                        pb-4
                        flex
                        justify-between
                        "

                        >




                          <div>


                            <p className="font-medium">

                              {item.product_name}

                            </p>



                            <p className="text-gray-500 text-sm">

                              Size: {item.size} × {item.quantity}

                            </p>



                          </div>






                          <p>

                            EGP {item.price * item.quantity}

                          </p>





                        </div>



                      ))

                    }



                    </div>









                    <div className="
                    mt-6
                    space-y-2
                    text-right
                    ">



                      <p className="text-gray-500">

                        Shipping: EGP {order.shipping_price}

                      </p>





                      <p className="
                      font-bold
                      text-xl
                      ">

                        Total: EGP {order.total_price}

                      </p>




                    </div>






                  </div>



                ))

              }



            </div>



          )

        }






      </div>



    </main>


  );


}