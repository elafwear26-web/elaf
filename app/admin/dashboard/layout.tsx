import AdminSidebar from "../components/AdminSidebar";
import { createClient } from "@/lib/supabase-server";
import { redirect } from "next/navigation";


export default async function AdminLayout({

  children,

}: {

  children: React.ReactNode;

}) {


  const supabase = await createClient();


  const {

    data:{session}

  } = await supabase.auth.getSession();



  if(!session){

    redirect("/admin/login");

  }




  return (

    <div className="min-h-screen flex bg-gray-50">


      <AdminSidebar />


      <main className="flex-1">

        {children}

      </main>


    </div>

  );


}