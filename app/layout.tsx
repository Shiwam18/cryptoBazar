import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.min.css"
import "./globals.css";
import '../public/assets/css/responsive.css'
import Script from "next/script";
import BootstrapClient from "./components/bootstrap/bootstrap";
import SessionWrapper from "@/components/SessionWrapper";
import Header from "./components/header/header";
import Footer from "./components/footer/footer";
import { Toaster } from "react-hot-toast";
import { fullCryptoList } from "@/actions/getCrypto";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import getCoinPrice from "@/actions/getCoinPrice";
import { marketCoinsList, marketCoinsList250 } from "@/actions/exchange/coingecko/getMarketData";
import mostSearchedCoins from "@/actions/searchedCoins/getMostSearchedCoins";

export const metadata: Metadata = {
  title: "Crypto Coins Bazar",
  description: "....",
  authors: [{name:"Sudhanshu Dubey"}]
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const cryptoCoins = await marketCoinsList250(1);
  const session = await getServerSession(authOptions);
  const sesssionId = session?.user?.email?session?.user?.email:"abc";
  const accKey="123hjY456";
  const encryptedPrice = await getCoinPrice(sesssionId, accKey);

  const getRecentSearch = await mostSearchedCoins();
  return (
    <SessionWrapper>
      <html lang="en">
        <body className="body">
        <Toaster position="top-center" />        
          <Header recentSearch={Array.isArray(getRecentSearch?.response)?getRecentSearch?.response:[]} cryptoCoinsList = {cryptoCoins?.response} encryptedPrice={encryptedPrice} />
          {children}
          <Footer />
          <Script src="/assets/js/jquery-3.6.4.min.js"></Script>
          <BootstrapClient/>
          </body>
      </html>
    </SessionWrapper>
  );
}
