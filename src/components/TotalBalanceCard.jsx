import { TrendingUp } from "lucide-react";
import Button from "./Button";
import Card from "./Card";

export const TotalBalanceCard = () => {
  return (
    <Card>
        <h3 className="text-foreground font-semibold text-2xl mb-6">Total Balance</h3>
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="text-4xl font-bold text-primary-text">$45,231.89</div>
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <TrendingUp className="h-4 w-4" />
              +20.1% from last month
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <Button title="Add to wallet" className="btn-primary" />
            <Button title="Withdraw" className="btn-secondary" />
            <Button title="Request Trade" className="btn-secondary" />
          </div>
        </div>
    </Card>
  );
};