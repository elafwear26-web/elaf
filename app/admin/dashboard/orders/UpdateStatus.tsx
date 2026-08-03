"use client";


import { useState } from "react";
import { supabase } from "@/lib/supabase";


export default function UpdateStatus({

  id,

  currentStatus,

}: {

  id:string;

  currentStatus:string;

}) {



  const [status,setStatus] = useState(currentStatus);

  const [loading,setLoading] = useState(false);





  async function updateStatus(){


    setLoading(true);



    const {error} = await supabase

      .from("orders")

      .update({

        status,

      })

      .eq("id", Number(id));





    if(error){

      alert(error.message);

    }else{

      alert("Status updated");

    }





    setLoading(false);



  }






  return (


    <div className="flex gap-3">



      <select

        value={status}

        onChange={(e)=>setStatus(e.target.value)}

        className="
        border
        rounded-xl
        p-3
        "

      >


        <option value="Pending">

          Pending

        </option>


        <option value="Confirmed">

          Confirmed

        </option>


        <option value="Shipped">

          Shipped

        </option>


        <option value="Delivered">

          Delivered

        </option>


        <option value="Cancelled">

          Cancelled

        </option>


      </select>





      <button

        onClick={updateStatus}

        disabled={loading}

        className="
        bg-black
        text-white
        px-5
        rounded-xl
        "

      >

        {loading ? "Saving..." : "Save"}


      </button>




    </div>


  );


}