import Link from "next/link";
import { supabase } from "@/lib/supabase";


export default async function InventoryPage() {


  const { data: products, error } = await supabase

    .from("products")

    .select(`
      id,
      name,
      price,
      image_url,
      stock_s,
      stock_m,
      stock_l,
      stock_xl,
      stock_xxl,
      stock
    `)

    .order("created_at", {
      ascending:false
    });





  if(error){

    return (

      <div className="p-10">

        Error loading inventory

      </div>

    );

  }





  return (


    <main className="min-h-screen bg-[#f7f7f7] p-10">


      <div className="max-w-7xl mx-auto">



        <h1 className="text-4xl font-semibold mb-10">

          Inventory

        </h1>







        <div className="bg-white rounded-2xl overflow-hidden shadow-sm">


          <table className="w-full">


            <thead className="bg-black text-white">


              <tr>


                <th className="p-5 text-left">
                  Product
                </th>


                <th className="p-5">
                  S
                </th>


                <th className="p-5">
                  M
                </th>


                <th className="p-5">
                  L
                </th>


                <th className="p-5">
                  XL
                </th>


                <th className="p-5">
                  XXL
                </th>


                <th className="p-5">
                  Action
                </th>


              </tr>


            </thead>






            <tbody>



            {products?.map((product)=>(


              <tr

                key={product.id}

                className="border-b"

              >




                <td className="p-5">


                  <div>


                    <p className="font-semibold">

                      {product.name}

                    </p>



                    <p className="text-gray-500 text-sm">

                      EGP {product.price}

                    </p>


                  </div>


                </td>







                <td className={`text-center ${
                  
                  product.stock_s < 5

                  ? "text-red-600 font-bold"

                  : ""

                }`}>

                  {product.stock_s}


                </td>







                <td className={`text-center ${
                  
                  product.stock_m < 5

                  ? "text-red-600 font-bold"

                  : ""

                }`}>

                  {product.stock_m}


                </td>







                <td className={`text-center ${
                  
                  product.stock_l < 5

                  ? "text-red-600 font-bold"

                  : ""

                }`}>

                  {product.stock_l}


                </td>







                <td className={`text-center ${
                  
                  product.stock_xl < 5

                  ? "text-red-600 font-bold"

                  : ""

                }`}>

                  {product.stock_xl}


                </td>







                <td className={`text-center ${
                  
                  product.stock_xxl < 5

                  ? "text-red-600 font-bold"

                  : ""

                }`}>

                  {product.stock_xxl}


                </td>








                <td className="text-center">


                  <Link

                    href={`/admin/dashboard/products/edit/${product.id}`}

                    className="
                    bg-black
                    text-white
                    px-4
                    py-2
                    rounded-xl
                    "

                  >

                    Edit

                  </Link>


                </td>







              </tr>



            ))}





            </tbody>





          </table>



        </div>






      </div>


    </main>


  );

}