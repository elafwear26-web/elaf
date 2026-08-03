"use client";


export default function BestSellingProducts({

orders,

}:{

orders:any[];

}){



const products:any = {};



orders.forEach(order=>{


if(order.order_items){


order.order_items.forEach((item:any)=>{


if(!products[item.product_name]){

products[item.product_name]=0;

}


products[item.product_name]+=item.quantity;



})


}



});




const list = Object.entries(products)

.sort(
(a:any,b:any)=>b[1]-a[1]
)

.slice(0,5);





return(


<div className="bg-white rounded-2xl p-6 shadow">


<h2 className="text-xl font-bold mb-6">

Top Selling Products

</h2>



{

list.length===0 ?


<p className="text-gray-500">
No sales data yet
</p>



:


list.map((item:any)=>(


<div

key={item[0]}

className="flex justify-between border-b py-3"

>


<span>
{item[0]}
</span>


<span className="font-bold">
{item[1]}
</span>



</div>



))


}



</div>



)


}