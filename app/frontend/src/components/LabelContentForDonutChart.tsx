import { useEffect, useRef } from "react";
import { DonutData } from "../types";

export default function LabelContentForDonutChart(props: { view: "pie" | "bar" | "tree", transactionData: DonutData[] }) {
  const textRef = useRef<SVGTextElement>(null);

  // Fade effect for the text when the view changes
  useEffect(() => {
    textRef.current?.setAttribute("class", "opacity-0 transition-opacity duration-1000");
    setTimeout(() => {
      textRef.current?.setAttribute("class", "opacity-100 transition-opacity duration-1000");
    }, 500);
  }, [props.view]);

  
  const total = props.transactionData.reduce((prev, curr) => prev + curr.value, 0);

  // Prettify the total to add commas
  const prettifyTotal = (totalToPrettify: string) => {
    return totalToPrettify.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  // This JSX format conforms to how Recharts shows the label for donut charts
  return (
    <text ref={textRef} offset="5" x="150" y="125" className="opacity-100 transition-opacity duration-1000" textAnchor="middle" fill="#dcdcdc">
      <tspan x="150" dy="0.355em">{`£${prettifyTotal(total.toFixed(2))}`}</tspan>
    </text>
  );
}