import styles from "./ranking.module.css";
import ExchangeTable from "../components/coin-table/exchange-table";
import { getSpotExchange } from "@/actions/exchange/spot/getSpotExchange";

export default async function ranking() {
  const exchange_list = await getSpotExchange();
  return (
    <div className="container">
      <div className={styles.headings}>
        <h1>Top Cryptocurrency Spot Exchanges</h1>
        <p>
          CryptoCoinsBazar ranks and scores exchanges based on traffic,
          liquidity, trading volumes, and confidence in the legitimacy of
          trading volumes reported.We now track 251 spot exchanges with a total
          24h volume of $718.57B. For more info on exchange ranking, click here.
        </p>
      </div>
      
      <div className="pb-4 pb-lg-5">
        <ExchangeTable ex_list={exchange_list?.response} />
      </div>
    </div>
  );
}
