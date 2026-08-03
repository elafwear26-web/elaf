"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";


type Order = {

  id:number;

  created_at:string;

  customer_name:string;

  customer_phone:string;

  customer_address:string;

  total_price:number;

  status:string;

  order_items:any[];

};





export default function OrdersPage(){



  const [orders,setOrders] = useState<Order[]>([]);

  const [loading,setLoading] = useState(true);

  const [search,setSearch] = useState("");





  useEffect(()=>{

    getOrders();

  },[]);





  async function getOrders(){



    const {data,error}=await supabase

    .from("orders")

    .select(`

      *,

      order_items(*)

    `)

    .order("created_at",{

      ascending:false

    });





    if(error){

      console.log(error);

      return;

    }





    setOrders(data || []);

    setLoading(false);



  }







  async function updateStatus(

    id:number,

    status:string

  ){



    const {error}=await supabase

    .from("orders")

    .update({

      status

    })

    .eq("id",id);





    if(error){

      alert(error.message);

      return;

    }





    getOrders();



  }







  function statusColor(status:string){



    switch(status){


      case "Pending":
        return "bg-yellow-100 text-yellow-700";


      case "Confirmed":
        return "bg-blue-100 text-blue-700";


      case "Shipped":
        return "bg-purple-100 text-purple-700";


      case "Delivered":
        return "bg-green-100 text-green-700";


      case "Cancelled":
        return "bg-red-100 text-red-700";


      default:
        return "bg-gray-100";

    }


  }






  if(loading){


    return(

      <div className="p-10">

        Loading Orders...

      </div>

    )

  }







  const filteredOrders = orders.filter((order)=>

    order.customer_name

    .toLowerCase()

    .includes(search.toLowerCase())

    ||

    order.customer_phone.includes(search)

  );







  return(



    <main className="min-h-screen bg-[#f7f7f7] p-10">


      <div className="max-w-7xl mx-auto">





        <div className="flex justify-between items-center mb-10">


          <h1 className="text-4xl font-semibold">

            Orders

          </h1>



          <button

            onClick={getOrders}

            className="
            bg-black
            text-white
            px-5
            py-3
            rounded-xl
            "

          >

            Refresh

          </button>



        </div>






        <input

          placeholder="Search customer..."

          value={search}

          onChange={(e)=>setSearch(e.target.value)}

          className="
          w-full
          border
          p-4
          rounded-xl
          mb-8
          "

        />







        <div className="space-y-6">



        {filteredOrders.map((order)=>(



          <div

          key={order.id}

          className="
          bg-white
          rounded-2xl
          p-8
          shadow-sm
          "


          >





            <div className="flex justify-between">



              <div>


                <h2 className="text-xl font-semibold">

                  {order.customer_name}

                </h2>



                <p>
                  📞 {order.customer_phone}
                </p>



                <p>
                  📍 {order.customer_address}
                </p>



              </div>





              <div className="flex flex-col items-end gap-3">



                <span

                className={`
                px-4
                py-2
                rounded-full
                text-sm
                font-semibold
                ${statusColor(order.status)}
                `}

                >

                  {order.status}

                </span>






                <select

                value={order.status}

                onChange={(e)=>

                  updateStatus(

                    order.id,

                    e.target.value

                  )

                }

                className="
                border
                p-3
                rounded-xl
                "

                >


                  <option>Pending</option>

                  <option>Confirmed</option>

                  <option>Shipped</option>

                  <option>Delivered</option>

                  <option>Cancelled</option>



                </select>



              </div>





            </div>







            <hr className="my-6"/>






            <h3 className="font-semibold mb-4">

              Products

            </h3>






            {order.order_items?.map((item:any)=>(



              <div

              key={item.id}

              className="
              flex
              justify-between
              border-b
              py-3
              "

              >




                <div>


                  <p className="font-medium">

                    {item.product_name}

                  </p>



                  <p className="text-gray-500">

                    Size: {item.size}

                  </p>



                  <p className="text-gray-500">

                    Quantity: {item.quantity}

                  </p>



                </div>






                <p>

                  EGP {item.price * item.quantity}

                </p>





              </div>



            ))}








            <div className="flex justify-between items-center mt-6">





              <p className="text-xl font-semibold">

                Total: EGP {order.total_price}

              </p>






              <Link

              href={`/admin/dashboard/orders/${order.id}`}

              className="
              bg-black
              text-white
              px-6
              py-3
              rounded-xl
              "

              >

                View Order

              </Link>





            </div>






          </div>



        ))}





        </div>





      </div>





    </main>



  )


}