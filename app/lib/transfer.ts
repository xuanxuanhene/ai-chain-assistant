import {
  createWalletClient,
  custom,
  http,
  parseEther
} from "viem";

import { sepolia } from "viem/chains";


export async function sendETH(
  to:string,
  amount:string
){

  if(!window.ethereum){
    throw new Error("MetaMask not installed");
  }


  const walletClient =
    createWalletClient({

      chain: sepolia,

      transport:
        custom(window.ethereum)

    });


  const [account] =
    await walletClient.requestAddresses();


  const hash =
    await walletClient.sendTransaction({

      account,

      to: to as `0x${string}`,

      value: parseEther(amount)

    });


  return hash;

}