import Card from "./Card";

const OverallProfitAndLoss = () => {
  return (
    <Card>
      <h1 className="text-2xl">Overall Profit/Loss</h1>
      <div className="p-4 bg-black rounded-lg my-4">
        <p className="text-foreground text-4xl font-bold">$1000 (+200)</p>
      </div>
      {Array.from({ length: 2 }).map((_, index) => (
        <div key={index} className="p-4 bg-secondary/50 rounded-lg my-4">
          <div className="flex items-center justify-start gap-1">
            <img
              src="https://upload.wikimedia.org/wikipedia/en/archive/a/a4/20151118161037%21Flag_of_the_United_States.svg"
              alt="flag-img"
              className="w-5 h-5 object-cover rounded-full"
            />
            <p className="text-foreground text-[12px]">USDGBP</p>
          </div>
          <p className="text-foreground  text-[18px] font-bold">$122 USD</p>
          <p className="text-sm text-gray-500">$10 x 2.47 lots</p>
        </div>
      ))}
    </Card>
  );
};

export default OverallProfitAndLoss;
