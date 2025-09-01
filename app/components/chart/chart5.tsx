  "use client";
  import React, { useEffect, useRef } from "react";


  const timeFrameToInterval = {
    "1D": "60",    // 1h candles
    "7D": "180",   // 3h candles
    "1M": "D",     // 1 day candles
    "1Y": "W",     // 1 week candles
    "ALL": "M",    // 1 month candles
  };

  declare global {
    interface Window {
      TradingView: any;
    }
  }

  const TradingViewChart = ({ coinSymbol, candlechart, chartType, marketChart}: { coinSymbol: string, candlechart: boolean, chartType: "1D" | "7D" | "1M" | "1Y" | "ALL", marketChart:boolean }) => {
    const coinSym = coinSymbol.slice(0, -4);
    const containerRef = useRef<HTMLDivElement | null>(null);
    console.log( coinSym, coinSymbol, "this is coinsym")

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
              symbol: `BINANCE:${coinSym === "undefined" ? "BTCUSDT" : coinSym==="USDT"?"BTCUSDT":coinSymbol}`,
              interval: Object.keys(chartType)?Object.keys(chartType):"180",
              timezone: "Etc/UTC",
              theme: "light",
              style: marketChart?"2":candlechart===true?"1":"10", // Line chart style(10,2 for price chart and 11 )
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
          interval: timeFrameToInterval[chartType],
          timezone: "Etc/UTC",
          theme: "light",
          style: candlechart===true?"1":"10",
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
    }, [coinSymbol, candlechart, chartType, marketChart]);

    console.log(Object.values(chartType), "The chartValues")

    return <div ref={containerRef} id="tradingview_btc"  className="trading-chart"/>;
  };

  export default TradingViewChart;
