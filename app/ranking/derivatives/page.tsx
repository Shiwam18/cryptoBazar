
import getDervativeList from "@/actions/exchange/derivative/getDerivativeDtls";
import style from "../ranking.module.css";
import DerivativeExchange from "@/app/components/coin-table/Derivative-exchange-table";
const page = async() => {
  const derivatives_list = await getDervativeList();
  
  return (
    <>
      <div className="container">
        <div className={style.headings}>
          <h1>
            Trade Futures and Derivatives Seamlessly with Crypto coins Bazar
          </h1>
          <p>
            The total derivatives volume is $720 Billion, a -12.67% change in
            the last 24 hours. We track 60 crypto derivative exchanges with
            Binance (Futures), Bybit (Futures), and Bitget Futures in the top 3
            rankings. Empower your trades with cutting-edge tools,
            lightning-fast execution, and unparalleled security. Whether you’re
            a beginner or a pro, we’ve got you covered.
          </p>
        </div>

        <div className="pb-4 pb-lg-5">
          <DerivativeExchange ex_list={derivatives_list.response} />
        </div>
      </div>

      
    </>
  );
};

export default page;
