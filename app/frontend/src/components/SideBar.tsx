import { Dispatch, SetStateAction } from "react";
import { Account } from "../types";
import feather from "feather-icons";
import SVG from "react-inlinesvg";

export interface SideBarProps {
  setSelectedAccount: (account: string) => void;
  accounts: Account[];
  sideBarState: [boolean, Dispatch<SetStateAction<boolean>>];
}

export default function SideBar({ setSelectedAccount, accounts, sideBarState }: SideBarProps) {
  const [sideBarVisible, setSideBarVisible] = sideBarState;

  // Update the chart when the user selects an account
  function updateAccountUsed(account: string) {
    setSelectedAccount(account);
  }


  return (
    <div className={`transition-width duration-300 ease-in-out absolute left-0 top-0 h-screen bg-[#181818] z-50 shadow`} style={{ width: sideBarVisible ? "20rem" : "0rem" }}>
      <div onClick={() => setSideBarVisible(false)} className="cursor-pointer absolute right-2 top-2">
        <SVG className="w-5 h-5 text-white pointer-events-none" src={feather.icons["x"].toSvg()} />
      </div>

      <div className="overflow-hidden py-10">
        <div className="flex flex-col items-center w-full px-10 justify-center">
          <select onChange={(e) => updateAccountUsed(e.target.value)} className="bg-[#1a1a1a] w-full flex border border-gray-300 rounded-md p-2 m-4">
            <option value="All Accounts">All Accounts</option>
            {accounts.map((account, i) => (
              <option key={i} value={account.name}>
                {account.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}