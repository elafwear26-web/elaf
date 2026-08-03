import { NextResponse } from "next/server";


export async function POST(req: Request) {


  try {


    const { message } = await req.json();



    const token = process.env.TELEGRAM_BOT_TOKEN;

    const chatId = process.env.TELEGRAM_CHAT_ID;



    if (!token || !chatId) {


      return NextResponse.json(
        {
          error: "Telegram settings missing"
        },
        {
          status: 500
        }
      );


    }




    const response = await fetch(

      `https://api.telegram.org/bot${token}/sendMessage`,

      {

        method:"POST",

        headers:{

          "Content-Type":"application/json"

        },

        body:JSON.stringify({

          chat_id:chatId,

          text:message,

          parse_mode:"HTML"

        })

      }

    );





    const data = await response.json();



    return NextResponse.json(data);



  } catch(error:any){



    return NextResponse.json(

      {
        error:error.message
      },

      {
        status:500
      }

    );


  }


}