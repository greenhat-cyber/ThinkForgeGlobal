import Card from "./Card";

const LiveForexSignals = () => {
  return (
    <Card>
      <h1 className="text-2xl">Live Forex Signals</h1>
      {Array.from({ length: 3 }).map((_, index) => (
        <div key={index} className="p-4 bg-secondary/50 rounded-lg my-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center justify-start gap-1">
              <img
                src="https://upload.wikimedia.org/wikipedia/en/archive/a/a4/20151118161037%21Flag_of_the_United_States.svg"
                alt="flag-img"
                className="w-5 h-5 object-cover rounded-full"
              />
              <p className="text-foreground text-[12px]">USDGBP</p>
            </div>
          </div>
          <p className="text-foreground text-[18px] font-bold">
            1.3391 GBP
          </p>
          <div className="flex items-center justify-start gap-4">
            <p className="text-sm text-gray-500">SL: 22899</p>
            <p className="text-sm text-gray-500">TP: 2.7355</p>
            <p className="text-sm text-gray-500">EP: 2.2823</p>
          </div>
        </div>
      ))}
    </Card>
  );
};

export default LiveForexSignals;
