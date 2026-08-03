import Link from "next/link";
import { supabase } from "@/lib/supabase";
import UpdateStatus from "../UpdateStatus";


export default async function OrderDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {


  const { id } = await params;



  const { data: order, error } = await supabase
    .from("orders")
    .select(`
      *,
      order_items(*)
    `)
    .eq("id", Number(id))
    .single();



  if (error || !order) {

    return (

      <div className="p-10">

        Order not found

      </div>

    );

  }




  return (

    <main className="min-h-screen bg-[#f7f7f7] p-10">


      <div className="max-w-5xl mx-auto">



        <Link
          href="/admin/orders"
          className="
          inline-block
          mb-8
          text-gray-600
          hover:text-black
          "
        >

          ← Back to Orders

        </Link>





        <div className="bg-white rounded-3xl p-10 shadow-sm">



          <div className="flex justify-between items-start mb-8">



            <div>


              <h1 className="text-4xl font-semibold mb-4">

                Order #{order.id}

              </h1>



              <p className="text-xl">

                {order.customer_name}

              </p>



              <p>

                📞 {order.customer_phone}

              </p>



              <p>

                📍 {order.customer_address}

              </p>



            </div>





            <UpdateStatus

              id={String(order.id)}

              currentStatus={order.status}

            />



          </div>






          <hr className="my-8" />






          <h2 className="text-2xl font-semibold mb-6">

            Products

          </h2>







          <div className="space-y-4">



            {order.order_items?.map((item:any)=>(



              <div

                key={item.id}

                className="
                flex
                justify-between
                border-b
                pb-4
                "

              >



                <div>


                  <p className="font-semibold">

                    {item.product_name}

                  </p>



                  <p className="text-gray-500">

                    Size: {item.size}

                  </p>



                  <p className="text-gray-500">

                    Quantity: {item.quantity}

                  </p>



                </div>





                <p className="font-semibold">

                  EGP {item.price * item.quantity}

                </p>



              </div>



            ))}



          </div>








          <div className="flex justify-between mt-10 text-2xl font-semibold">


            <span>

              Total

            </span>



            <span>

              EGP {order.total_price}

            </span>



          </div>





        </div>



      </div>



    </main>


  );

}