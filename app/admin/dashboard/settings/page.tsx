"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";


export default function SettingsPage(){


  const [shippingPrice,setShippingPrice] = useState("");

  const [loading,setLoading] = useState(true);

  const [saving,setSaving] = useState(false);





  useEffect(()=>{

    getSettings();

  },[]);







  async function getSettings(){


    const {data,error}=await supabase

    .from("settings")

    .select("*")

    .eq("id",1)

    .single();





    if(!error && data){


      setShippingPrice(

        String(data.shipping_price)

      );


    }



    setLoading(false);



  }








  async function saveSettings(){



    if(!shippingPrice){

      alert("Enter shipping price");

      return;

    }





    try{


      setSaving(true);





      const {error}=await supabase

      .from("settings")

      .update({

        shipping_price:Number(shippingPrice)

      })

      .eq("id",1);






      if(error){

        throw error;

      }





      alert("Shipping price updated");





    }catch(error:any){


      alert(error.message);



    }finally{


      setSaving(false);


    }



  }








  if(loading){


    return(

      <div className="p-10">

        Loading Settings...

      </div>

    );


  }









  return(



    <main className="min-h-screen bg-gray-50 p-10">


      <div className="max-w-5xl mx-auto">



        <h1 className="text-4xl font-semibold mb-8">

          Settings

        </h1>






        <div className="bg-white rounded-2xl p-8 shadow">



          <h2 className="text-xl font-semibold mb-6">

            Store Settings

          </h2>







          <label className="block mb-2 text-gray-600">

            Shipping Price (EGP)

          </label>






          <input


          type="number"


          value={shippingPrice}


          onChange={(e)=>

            setShippingPrice(e.target.value)

          }


          className="

          w-full

          border

          p-4

          rounded-xl

          mb-6

          "


          />








          <button


          onClick={saveSettings}


          disabled={saving}


          className="

          bg-black

          text-white

          px-8

          py-4

          rounded-xl

          hover:bg-gray-800

          transition

          "


          >



          {saving ? "Saving..." : "Save Changes"}



          </button>






        </div>




      </div>




    </main>


  );


}