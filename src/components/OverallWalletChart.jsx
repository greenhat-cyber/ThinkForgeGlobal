import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";
import Card from "./Card";

const OverallWalletChart = () => {
const data = [
    { name: "Apr 1", value: 400 },
    { name: "Apr 3", value: 420 },
    { name: "Apr 5", value: 850 },
    { name: "Apr 7", value: 470 },
    { name: "Apr 9", value: 800 },
    { name: "Apr 11", value: 830 },
    { name: "Apr 13", value: 560 },
    { name: "Apr 15", value: 590 },
    { name: "Apr 17", value: 610 },
    { name: "Apr 19", value: 840 },
    { name: "Apr 21", value: 670 },
    { name: "Apr 23", value: 700 },
    { name: "Apr 25", value: 830 },
    { name: "Apr 27", value: 760 },
    { name: "Apr 29", value: 790 },
    { name: "May 1", value: 820 },
    { name: "May 3", value: 850 },
    { name: "May 5", value: 880 },
    { name: "May 7", value: 910 },
    { name: "May 9", value: 940 },
    { name: "May 11", value: 970 },
    { name: "May 13", value:500 },
    { name: "May 15", value: 530 },
    { name: "May 17", value: 560 },
    { name: "May 19", value: 590 },
    { name: "May 21", value: 520 },
    { name: "May 23", value: 950 },
    { name: "May 25", value: 1180 },
    { name: "May 27", value: 1210 },
    { name: "May 29", value: 1240 },
];
  return (
    <Card>
      <div className="w-full border-b-2 border-border mb-4 pb-4">
        <h3 className="text-foreground font-semibold text-2xl">
          Overall Wallet Chart
        </h3>
        <p className="text-sm text-gray-500">Showing your wallet balances over time</p>
      </div>
      <ResponsiveContainer width="100%" height="80%">
        <BarChart data={data}>
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            className="text-xs fill-muted-foreground"
          />
          <YAxis hide />
          <Bar dataKey="value" fill="#33cc95" radius={[2, 2, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
};

export default OverallWalletChart;
