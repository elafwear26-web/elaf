"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

type Product = {
  id: number;
  name: string;
  stock_s: number;
  stock_m: number;
  stock_l: number;
  stock_xl: number;
};


export default function InventoryClient({
  products,
}: {
  products: Product[];
}) {

  const [items, setItems] = useState(products);
  const [loading, setLoading] = useState<number | null>(null);


  function updateStock(
    id: number,
    size: "stock_s" | "stock_m" | "stock_l" | "stock_xl",
    value: number
  ) {

    setItems((prev) =>
      prev.map((product) =>
        product.id === id
          ? {
              ...product,
              [size]: value,
            }
          : product
      )
    );

  }



  async function saveStock(product: Product) {

    setLoading(product.id);


    const { error } = await supabase
      .from("products")
      .update({
        stock_s: product.stock_s,
        stock_m: product.stock_m,
        stock_l: product.stock_l,
        stock_xl: product.stock_xl,
      })
      .eq("id", product.id);



    setLoading(null);



    if(error){

      alert("Update failed");

    } else {

      alert("Stock updated successfully");

    }

  }





  return (

    <main className="min-h-screen bg-gray-50 p-10">

      <div className="max-w-7xl mx-auto">


        <h1 className="text-3xl font-bold mb-8">
          Inventory
        </h1>



        <div className="bg-white border rounded-2xl overflow-hidden">


          <table className="w-full">


            <thead className="bg-gray-100">

              <tr>

                <th className="p-4 text-left">
                  Product
                </th>

                <th className="p-4">
                  S
                </th>

                <th className="p-4">
                  M
                </th>

                <th className="p-4">
                  L
                </th>

                <th className="p-4">
                  XL
                </th>

                <th className="p-4">
                  Action
                </th>

              </tr>

            </thead>



            <tbody>


              {items.map((product)=>(

                <tr
                  key={product.id}
                  className="border-t"
                >


                  <td className="p-4 font-semibold">
                    {product.name}
                  </td>



                  <td className="p-4 text-center">

                    <input
                      type="number"
                      value={product.stock_s}
                      onChange={(e)=>
                        updateStock(
                          product.id,
                          "stock_s",
                          Number(e.target.value)
                        )
                      }
                      className="w-20 border rounded-lg p-2 text-center"
                    />

                  </td>



                  <td className="p-4 text-center">

                    <input
                      type="number"
                      value={product.stock_m}
                      onChange={(e)=>
                        updateStock(
                          product.id,
                          "stock_m",
                          Number(e.target.value)
                        )
                      }
                      className="w-20 border rounded-lg p-2 text-center"
                    />

                  </td>




                  <td className="p-4 text-center">

                    <input
                      type="number"
                      value={product.stock_l}
                      onChange={(e)=>
                        updateStock(
                          product.id,
                          "stock_l",
                          Number(e.target.value)
                        )
                      }
                      className="w-20 border rounded-lg p-2 text-center"
                    />

                  </td>




                  <td className="p-4 text-center">

                    <input
                      type="number"
                      value={product.stock_xl}
                      onChange={(e)=>
                        updateStock(
                          product.id,
                          "stock_xl",
                          Number(e.target.value)
                        )
                      }
                      className="w-20 border rounded-lg p-2 text-center"
                    />

                  </td>




                  <td className="p-4 text-center">

                    <button
                      onClick={()=>saveStock(product)}
                      disabled={loading === product.id}
                      className="bg-black text-white px-5 py-2 rounded-xl disabled:opacity-50"
                    >

                      {loading === product.id
                        ? "Saving..."
                        : "Save"
                      }

                    </button>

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