"use client";

export default function PrintButton() {

  return (

    <button

      onClick={() => window.print()}

      className="mt-6 bg-black text-white px-8 py-3 rounded-xl"

    >

      Print Invoice

    </button>

  );

}