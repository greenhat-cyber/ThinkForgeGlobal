import BottomNav from "./components/BottomNav";
import EconomicCalendar from "./components/EconomicCalendar";
import LiveForexSignals from "./components/LiveForexSignals";
import News from "./components/News";
import OverallProfitAndLoss from "./components/OverallProfitAndLoss";
import OverallWalletChart from "./components/OverallWalletChart";
import StatCard from "./components/StatCard";
import { TotalBalanceCard } from "./components/TotalBalanceCard";

const App = () => {
  const statData = [
    {
      title: "Bonus",
      value: "122 USD",
      percentage: "+40.1% from last month",
    },
    {
      title: "Referrel",
      value: "122 USD",
      percentage: "+40.1% from last month",
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="container mx-auto p-4">
        <div className="grid gap-4 grid-rows-1">
          {/* first row */}
          <div className="col-span-full grid grid-cols-2  gap-4">
            <div className="grid grid-cols-1 gap-4">
              <TotalBalanceCard />
              <div className="grid grid-cols-2 gap-4">
                {
                  statData?.map((stat, idx) => <StatCard key={idx} stat={stat}/>)
                }
              </div>
            </div>
            <OverallWalletChart />
          </div>
          {/* second row */}
          <div className="col-span-full grid grid-cols-4 gap-4">
            <OverallProfitAndLoss/>
            <EconomicCalendar/>
            <LiveForexSignals/>
            <News/>
          </div>
        </div>
      </div>
        <BottomNav/>
    </div>
  );
};

export default App;
