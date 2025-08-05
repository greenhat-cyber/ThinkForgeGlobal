import Card from "./Card";

const EconomicCalendar = () => {
  return (
    <Card>
      <h1 className="text-2xl">Economic Calendar</h1>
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
            <div className="text-sm text-gray-300 text-center px-4 py-[2px] rounded-lg bg-secondary">
              02:30 pm
            </div>
          </div>
          <p className="text-foreground text-[18px] font-bold">
            129.07 Forecast
          </p>
          <div className="flex items-center justify-start gap-4">
            <p className="text-sm text-gray-500">Prior: 128.7</p>
            <p className="text-sm text-gray-500">Actual: Soon</p>
          </div>
        </div>
      ))}
    </Card>
  );
};

export default EconomicCalendar;
