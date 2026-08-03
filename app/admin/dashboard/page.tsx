import { supabase } from "@/lib/supabase";
import SalesChart from "@/app/admin/dashboard/components/SalesChart";
import BestSellingProducts from "@/app/admin/dashboard/components/BestSellingProducts";

export default async function DashboardPage() {


  const { data: products } = await supabase
    .from("products")
    .select("*");


  const { data: orders } = await supabase
    .from("orders")
    .select("*");


  const totalSales =
    orders?.reduce(
      (sum: number, order: any) =>
        sum + Number(order.total || 0),
      0
    ) || 0;


  const salesData =
    orders?.map((order: any) => ({
      name: new Date(order.created_at).toLocaleDateString(),
      sales: Number(order.total || 0),
    })) || [];


  return (

    <div className="p-6">

      <h1 className="text-3xl font-bold mb-8">
        Dashboard
      </h1>


      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">


        <div className="bg-white rounded-xl p-6 shadow">

          <h2 className="text-gray-500">
            Products
          </h2>

          <p className="text-3xl font-bold">
            {products?.length || 0}
          </p>

        </div>



        <div className="bg-white rounded-xl p-6 shadow">

          <h2 className="text-gray-500">
            Orders
          </h2>

          <p className="text-3xl font-bold">
            {orders?.length || 0}
          </p>

        </div>



        <div className="bg-white rounded-xl p-6 shadow">

          <h2 className="text-gray-500">
            Sales
          </h2>

          <p className="text-3xl font-bold">
            {totalSales} EGP
          </p>

        </div>


      </div>



      <div className="mt-10">

        <SalesChart
          data={salesData}
        />

      </div>



      <div className="mt-10">

        <BestSellingProducts
          orders={orders || []}
        />

      </div>


    </div>

  );
}