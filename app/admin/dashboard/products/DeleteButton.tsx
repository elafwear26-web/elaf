"use client";

import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";


export default function DeleteButton({

  id,

}: {

  id: number;

}) {


  const router = useRouter();



  async function deleteProduct() {


    const confirmDelete = confirm(
      "Are you sure you want to delete this product?"
    );


    if (!confirmDelete) return;



    console.log("Deleting ID:", id);



    const { data, error } = await supabase

      .from("products")

      .delete()

      .eq("id", id)

      .select();




    console.log("Delete result:", data);
    console.log("Delete error:", error);




    if (error) {

      alert(error.message);

      return;

    }



    alert("Deleted successfully");


    router.refresh();


  }





  return (

    <button

      onClick={deleteProduct}

      className="border border-red-500 text-red-500 px-4 py-2 rounded-lg"

    >

      Delete

    </button>

  );

}