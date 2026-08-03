"use client";


import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";



export default function SalesChart({

  data,

}:{

  data:{
    name:string;
    sales:number;
  }[];

}){



return(


<div className="bg-white rounded-2xl p-6 shadow">


<h2 className="text-xl font-bold mb-6">
Sales Overview
</h2>



<div className="h-[300px]">


<ResponsiveContainer width="100%" height="100%">


<BarChart data={data}>


<XAxis dataKey="name"/>


<YAxis/>


<Tooltip/>



<Bar

dataKey="sales"

radius={[8,8,0,0]}

/>


</BarChart>


</ResponsiveContainer>


</div>



</div>


)



}