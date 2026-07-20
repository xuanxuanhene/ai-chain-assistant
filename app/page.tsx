"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { parseCommand } from "./lib/parser";
import { sendETH } from "./lib/transfer";


const WalletConnect = dynamic(
  () => import("./WalletConnect"),
  {
    ssr: false
  }
);


export default function Home() {

  const [command, setCommand] = useState("");

  const [result, setResult] = useState<any>(null);

  const [hash, setHash] = useState("");


  async function execute() {

    const data = parseCommand(command);

    setResult(data);


    if (!data) {
      return;
    }


    try {

      const txHash = await sendETH(
        data.to,
        data.amount
      );


      setHash(txHash);


    } catch (error) {

      console.error(error);

      alert("Transaction failed");

    }

  }



  return (

    <main
      style={{
        padding: "40px"
      }}
    >

      <h1>
        AI Chain Assistant
      </h1>


      <WalletConnect />


      <br />


      <input

        value={command}

        onChange={(e)=>
          setCommand(e.target.value)
        }

        placeholder="Send 0.001 ETH to 0x..."

        style={{
          width:"450px",
          padding:"10px"
        }}

      />


      <button

        onClick={execute}

        style={{
          marginLeft:"10px",
          padding:"10px 20px"
        }}

      >

        Execute

      </button>



      {
        result && (

          <pre>

            {
              JSON.stringify(
                result,
                null,
                2
              )
            }

          </pre>

        )
      }



      {
        hash && (

          <p>

            Transaction:

            <a

              href={
                `https://sepolia.etherscan.io/tx/${hash}`
              }

              target="_blank"

            >

              {hash}

            </a>

          </p>

        )
      }


    </main>

  );

}