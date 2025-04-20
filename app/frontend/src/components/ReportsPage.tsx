import { useEffect, useRef, useState } from "react";
import { VITE_API_URL } from "../constants/api";
import { Label, Pie, PieChart } from "recharts";
import { Account, DonutData } from "../types";
import LabelContentForDonutChart from "./LabelContentForDonutChart";

export default function ReportsPage() {
  const effectRan = useRef(false);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [transactionData, setTransactionData] = useState<DonutData[]>([]);
  const [view, setView] = useState<"pie" | "bar" | "tree">("pie");

  // Fetch accounts from API
  useEffect(() => {

    async function fetchAccounts() {
      if (effectRan.current) return; // In the event of accidental re-renders, only run once
      effectRan.current = true;
      const response = await fetch(`${VITE_API_URL}/accounts`);
      if (!response.ok) {
        throw new Error("Something went wrong when fetching accounts");
      }

      const data = await response.json() as Account[];

      setAccounts(data);
      setTransactionData(collateTransactions(data));
    }

    fetchAccounts();
  }, []);

  // Filter on all accounts, or by a single account
  // Collate the transactions by name and sum the values
  // Return an array of objects with name and value
  // Refer to the type DonutData
  function collateTransactions(account: Account | Account[]) {
    const accountData = Array.isArray(account) ? account : [account];
    const transactionsFromData = accountData.flatMap(a => a.transactions).map(t => ({ name: t.name, value: t.amount }));
    const collatedTransactions = [] as DonutData[];

    // Squash the transactions by name and sum the values
    [...new Set(transactionsFromData.map(p => p.name))].forEach(name => {
      collatedTransactions.push({
        name: name,
        value: transactionsFromData.filter(x => x.name == name).reduce((prev, curr) => prev + curr.value, 0)
      });
    })

    return collatedTransactions;
  }

  // Update the chart when the user selects an account
  function updateChart(chart: string) {
    const selectedAccountData = accounts.find(account => account.name === chart);
    if (selectedAccountData) {
      setTransactionData(collateTransactions(selectedAccountData));
    } else {
      setTransactionData(collateTransactions(accounts));
    }
  }

  return (
    <div className="flex flex-col h-screen overflow-auto">
      <div className="flex relative items-center justify-between h-20 w-full">
        <div>
          <select onChange={(e) => updateChart(e.target.value)} className="bg-[#1a1a1a] flex border border-gray-300 rounded-md p-2 m-4">
            <option value="All Accounts">All Accounts</option>
            {accounts.map((account, i) => (
              <option key={i} value={account.name}>
                {account.name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center justify-evenly w-full">
          <button onClick={() => setView("pie")} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded">Pie Chart</button>
          <button onClick={() => setView("bar")} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded">Bar Chart</button>
          <button onClick={() => setView("tree")} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded">Tree Map</button>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center h-full">
        {view == "pie" && (
          <PieChart width={300} height={250}>
            <Pie data={transactionData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={100} fill="#2b95ff">
              <Label content={<LabelContentForDonutChart transactionData={transactionData} view={view} />} />
            </Pie>
          </PieChart>
        )}
      </div>
    </div>
  );
};