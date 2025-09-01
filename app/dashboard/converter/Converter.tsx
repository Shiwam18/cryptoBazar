"use client"
import { AiOutlineSwap } from "react-icons/ai";
import style from "./converter.module.css";
import { useState, ChangeEvent } from "react";
import { useParams } from "next/navigation";
const Conveter = ({ finalData, newCoinData, cg_response}: { finalData: any, newCoinData:any, cg_response:any}) => {
  // console.log(newCoinData)
  const params =  useParams()
  const oneUnitValue = (newCoinData?.status==200?1.7:cg_response?.market_data?.current_price?.usd)
  const [finalCoinPrice, setFinalCoinPrice] = useState<number>(oneUnitValue);
  const [units, setUnits] = useState(1);
  
  const [changeOptions, setChangeOptions] = useState("USD");
  const convertPrice = () => {
    setFinalCoinPrice(units*oneUnitValue);
  }
  return (
    <>
      <div className={style.converter}>
        <div className={style.converterHead}>
          <span>{newCoinData?.status==200?newCoinData?.data?.project_name:cg_response?.symbol?cg_response?.symbol.toUpperCase():params.id}</span>
          <span><AiOutlineSwap /></span>
          <span>{changeOptions}</span>
          
          
        </div>
        <div className={`${style.converterBody} gap-3`}>
          <div className={style.down}>
            <input type="number" value={units} onChange={(e)=>setUnits(parseInt(e.target.value))} />
          </div>
          <select
            className={`${style.compareDropdown} form-select`}
            id="inputGroupSelect04"
            aria-label="Example select with button addon"
            value={changeOptions}
          >
            <option value={1}>USD</option>
            
          </select>
          
        </div>
        <div className="row gap-4">
          <div className="col-12 d-flex justify-content-center">
            <button className="bg-transparent border-1 rounded-pill" onClick={convertPrice}>convert</button>
          </div>
          <div className="col-12 d-flex justify-content-center mb-2">
            <span> $ {finalCoinPrice?finalCoinPrice:"--"} </span>
          </div>
        </div>
      </div>
    </>
  );
};
export default Conveter;
