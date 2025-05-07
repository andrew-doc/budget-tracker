import { useEffect, useRef, useState } from "react";
import { VITE_API_URL } from "../constants/api";
import { Bar, BarChart, Label, Pie, PieChart, Tooltip, XAxis, YAxis } from "recharts";
import { Account, DonutData } from "../types";
import LabelContentForDonutChart from "./LabelContentForDonutChart";
import TransactionTypeToggle from "./TransactionTypeToggle";
import SideBar from "./SideBar";
import SVG from "react-inlinesvg";
import feather from "feather-icons";

export default function ReportsPage() {
  const effectRan = useRef(false);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [transactionData, setTransactionData] = useState<DonutData[]>([]);
  const [view, setView] = useState<"pie" | "bar" | "tree">("bar");
  const [selectedAccount, setSelectedAccount] = useState<string>("All Accounts");
  const [inOrOut, setInOrOut] = useState<"income" | "expense">("income");
  const [sideBarVisible, setSideBarVisible] = useState(false);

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

  useEffect(() => {
    if (accounts.length == 0) return;
    setTransactionData(collateTransactions(accounts));
  }, [inOrOut, selectedAccount]);

  // Filter on all accounts, or by a single account
  // Collate the transactions by name and sum the values
  // Return an array of objects with name and value
  // Refer to the type DonutData
  function collateTransactions(account: Account | Account[]) {
    let accountData = Array.isArray(account) ? structuredClone(account) : structuredClone([account]);

    // Filter layer for acconts
    accountData = accountData.filter(a => a.name == selectedAccount || selectedAccount == "All Accounts");
    accountData.forEach(a => {
      a.transactions = a.transactions.filter(t => t.transactionType == inOrOut);
    });

    const transactionsFromData = accountData.flatMap(a => a.transactions).map(t => ({ name: t.name, value: t.amount, transactionType: t.transactionType }));
    const collatedTransactions = [] as DonutData[];

    // Squash the transactions by name and sum the values
    [...new Set(transactionsFromData.map(p => p.name))].forEach(name => {
      collatedTransactions.push({
        name: name,
        value: transactionsFromData.filter(x => x.name == name).reduce((prev, curr) => Number((prev + curr.value).toFixed(2)), 0)
      });
    })

    return collatedTransactions;
  }

  return (
    <div className="flex flex-col h-screen overflow-auto">
      <div className="flex relative items-center justify-between h-20 w-full">
        <SideBar setSelectedAccount={setSelectedAccount} accounts={accounts} sideBarState={[sideBarVisible, setSideBarVisible]} />
        <div className="flex items-center relative justify-evenly w-full">

          {!sideBarVisible && (
            <div onClick={() => setSideBarVisible(s => !s)} className="absolute left-4 top-0  cursor-pointer">
              <SVG className={`w-10 h-10 transition-rotate duration-300 ease-in-out text-gray-500 pointer-events-none`} src={feather.icons["menu"].toSvg()} />
            </div>
          )}

          <button onClick={() => setView("pie")} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded">Pie Chart</button>
          <button onClick={() => setView("bar")} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded">Bar Chart</button>
          <button onClick={() => setView("tree")} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded">Tree Map</button>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center h-full relative">
        <TransactionTypeToggle state={[inOrOut, setInOrOut]} />
        {view == "pie" && (
          <PieChart width={300} height={250}>
            <Pie data={transactionData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={100} fill="#2b95ff">
              <Label content={<LabelContentForDonutChart transactionData={transactionData} view={view} />} />
            </Pie>
          </PieChart>
        )}
        {view == "bar" && (
          <BarChart width={600} height={400} data={transactionData}>d
            <Bar dataKey="value" fill="#2b95ff" />
            <XAxis dataKey="name" allowDuplicatedCategory />
            <YAxis allowDecimals />
            <Tooltip />
          </BarChart>
        )}
      </div>
    </div>
  );
};