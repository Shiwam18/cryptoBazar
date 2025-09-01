"use client";
import React, { useEffect, useRef } from "react";

declare global {
  interface Window {
    TradingView: any;
  }
}

const TradingViewChart = ({ coinSymbol }: { coinSymbol: string }) => {
  const coinSym = coinSymbol.slice(0, -4);
  const containerRef = useRef<HTMLDivElement | null>(null);
  

  useEffect(() => {
    if (typeof window !== "undefined" && !window.TradingView && containerRef.current) {
      const script = document.createElement("script");
      script.src = "https://s3.tradingview.com/tv.js";
      script.async = true;
      script.onload = () => {
        if (window.TradingView) {
          new window.TradingView.widget({
            container_id: "tradingview_btc",
            autosize: true,
            symbol: `BINANCE:${coinSym === "undefined" ? "BTCUSDT" : coinSymbol}`,
            interval: "D",
            timezone: "Etc/UTC",
            theme: "light",
            style: "1", // Line chart style
            locale: "en",
            hide_top_toolbar: true, // Hide the top toolbar
            hide_legend: true, // Hide the legend
            hide_side_toolbar: true, // Hide the side toolbar
            withdateranges: false, // Hide date range selector
            save_image: false,
            studies: [], // Remove any studies if needed
            show_popup_button: false, // Hide the popup button
            details: false, // Hide the symbol details
            calendar: false, // Hide the calendar
            news: [], // Remove any news widgets
            hidevolume: true, // Hide the volume under the chart
            allow_symbol_change: false, // Prevent symbol change
            hidewatermark: true, // Hide watermark
          });
        }
      };
      containerRef.current.appendChild(script);
    } else if (window.TradingView && containerRef.current) {
      new window.TradingView.widget({
        container_id: "tradingview_btc",
        autosize: true,
        symbol: `BINANCE:${coinSym === "undefined" ? "BTCUSDT" : coinSymbol}`,
        interval: "D",
        timezone: "Etc/UTC",
        theme: "light",
        style: "1",
        locale: "en",
        hide_top_toolbar: true,
        hide_legend: true,
        hide_side_toolbar: true,
        withdateranges: false,
        save_image: false,
        studies: [],
        show_popup_button: false,
        details: false,
        calendar: false,
        news: [],
        hidevolume: true,
        allow_symbol_change: false,
        hidewatermark: true,
      });
    }
  }, []);

  return <div ref={containerRef} id="tradingview_btc" style={{ height: "200px" }} />;
};

export default TradingViewChart;
