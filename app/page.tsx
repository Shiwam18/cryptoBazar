import { getCryptoTags } from "@/actions/getCryptoTags";
import Home from "./Home";
import getCoinPrice from "@/actions/getCoinPrice";
import { useSession } from "next-auth/react";
import { getServerSession } from "next-auth";


export default async function page() {
  const session= await getServerSession();
  const sesssionId = session?.user?.email?session?.user?.email:"abc";
  const accKey="123hjY456";
  const encryptedPrice = await getCoinPrice(sesssionId, accKey);
  // console.log(encryptedPrice.data.coin_initial_value, "decrypted final data in the server ")
  return (
    <>
      
      <Home encryptedPrice={encryptedPrice}  />
      
    </>
  );
}
