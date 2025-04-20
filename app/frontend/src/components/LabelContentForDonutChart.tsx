import { useEffect, useRef } from "react";
import { DonutData } from "../types";

export default function LabelContentForDonutChart(props: { view: "pie" | "bar" | "tree", transactionData: DonutData[] }) {
  const textRef = useRef<SVGTextElement>(null);

  useEffect(() => {
    textRef.current?.setAttribute("class", "opacity-0 transition-opacity duration-1000");
    setTimeout(() => {
      textRef.current?.setAttribute("class", "opacity-100 transition-opacity duration-1000");
    }, 500);
  }, [props.view]);

  const total = Math.round(props.transactionData.reduce((prev, curr) => prev + curr.value, 0));

  const prettifyTotal = (totalToPrettify: string) => {
    return totalToPrettify.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  return (
    <text ref={textRef} offset="5" x="150" y="125" className="opacity-100 transition-opacity duration-1000" textAnchor="middle" fill="#dcdcdc">
      <tspan x="150" dy="0.355em">{`£${prettifyTotal(total.toFixed(2))}`}</tspan>
    </text>
  );
}