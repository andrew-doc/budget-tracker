import { Dispatch, SetStateAction } from "react";
import ToolTip from "./ToolTip";

type TransactionType = "income" | "expense";

export interface TransactionTypeToggleProps {
  // an instance of useState
  state: [TransactionType, Dispatch<SetStateAction<TransactionType>>];
}

export default function TransactionTypeToggle({ state }: TransactionTypeToggleProps ) {
  const [inOrOut, setInOrOut] = state;

  return (
    <div className="text-xl flex absolute top-3 right-3 bg-[#1a1a1a] text-white font-bold rounded justify-evenly w-30">
      <ToolTip text="Income">
        <div onClick={() => setInOrOut("income")} className={`cursor-pointer select-none px-2 m-1 ${inOrOut == "income" ? "bg-[#2b95ff] rounded" : ""}`}>💰</div>
      </ToolTip>
      <div className="border border-white my-1"></div>
      <ToolTip text="Expenses">
        <div onClick={() => setInOrOut("expense")} className={`cursor-pointer select-none px-2 m-1 ${inOrOut == "expense" ? "bg-[#2b95ff] rounded" : ""}`}>💸</div>
      </ToolTip>
    </div>
  )
}