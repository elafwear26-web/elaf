import { supabase } from "@/lib/supabase";


export async function getShippingPrice(){

  const {data,error}=await supabase

  .from("settings")

  .select("shipping_price")

  .eq("id",1)

  .single();



  if(error || !data){

    return 0;

  }


  return Number(data.shipping_price);


}