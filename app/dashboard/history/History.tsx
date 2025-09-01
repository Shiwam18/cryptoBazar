"use client";
import { IoMdArrowDropdown } from "react-icons/io";
import style from "./history.module.css";
import { formatDate } from "@/utils/getDate";
const HistoryData = ({ cg_response }: { cg_response: any }) => {
  const History = [
    {
      id: 1,
      time: "24H Range",
      price: `$${
        cg_response?.market_data?.low_24h.usd
          ? cg_response?.market_data?.low_24h.usd
          : "--"
      } – $${
        cg_response?.market_data?.high_24h.usd
          ? cg_response?.market_data?.high_24h.usd
          : "--"
      }`,
      move: "",
    },
    {
      id: 2,
      time: "7D Range",
      price: `$${
        cg_response?.market_data?.sparkline_7d?.price
          ? Math.max(...cg_response?.market_data?.sparkline_7d?.price).toFixed(
              3
            )
          : "--"
      } – $${
        cg_response?.market_data?.sparkline_7d?.price
          ? Math.min(...cg_response?.market_data?.sparkline_7d?.price).toFixed(
              3
            )
          : "--"
      }`,
      move: "",
    },
    {
      id: 3,
      time: "All-Time High",
      price: `$${
        cg_response?.market_data?.ath?.usd
          ? cg_response?.market_data?.ath?.usd
          : "--"
      }`,
      change: `${
        cg_response?.market_data?.ath_change_percentage?.usd
          ? Math.abs(cg_response?.market_data?.ath_change_percentage?.usd)
          : "--"
      }%`,
      timeline: cg_response?.market_data?.ath_date?.usd
        ? formatDate(cg_response?.market_data?.ath_date?.usd)
        : "No Date present",
      move:
        cg_response?.market_data?.ath_change_percentage?.usd < 0
          ? "down"
          : "up",
    },
    {
      id: 4,
      time: "All-Time Low",
      price: `$${
        cg_response?.market_data?.atl?.usd
          ? cg_response?.market_data?.atl?.usd
          : "--"
      }`,
      change: `${
        cg_response?.market_data?.atl_change_percentage?.usd
          ? Math.abs(cg_response?.market_data?.atl_change_percentage?.usd)
          : "--"
      }%`,
      timeline: cg_response?.market_data?.atl_date?.usd
        ? formatDate(cg_response?.market_data?.atl_date?.usd)
        : "No Date Present",
      move:
        cg_response?.market_data?.atl_change_percentage?.usd < 0
          ? "down"
          : "up",
    },
  ];
  return (
    <>
      <div className={style.historyBody}>
        <ul>
          {History.map((data) => (
            <li key={data.id}>
              <span>{data.time}</span>
              <span className={style.price}>
                {data.price}{" "}
                <small className={data.move === "down" ? style.down : style.up}>
                  {" "}
                  {data.move === "" ? <></> : <IoMdArrowDropdown />}{" "}
                  {data.change}
                </small>
              </span>
              <span className={`${style.timeline} w-100 text-end`}>
                {data.timeline}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};
export default HistoryData;
