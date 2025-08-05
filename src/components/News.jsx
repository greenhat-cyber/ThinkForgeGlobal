import Button from "./Button";
import Card from "./Card";

const News = () => {
  const newsData = [
    {
      title: "Firing Powell could slash 5% from DXY",
      date: "Dow Jones News.. .Jul 17 . 11:13 Am",
    },
    {
      title: "FX Options Expires for 17 July 10 am new York cut",
      date: "Forex Live .Jul 17 . 11:13 Am",
    },
    {
      title: "Yen Mostly Weakens Ahead of japan's upper house election-market talk",
      date: "Dow Jones News.. .Jul 17 . 11:13 Am",
    },
  ];

  return (
    <Card>
      <h1 className="text-2xl">News</h1>
      {newsData.map((item, index) => (
        <div key={index} className="p-4 bg-secondary/50 rounded-lg my-4">
         <p className="text-foreground text-sm font-bold">{item?.title}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center justify-start gap-1">
              <img
                src="https://upload.wikimedia.org/wikipedia/en/archive/a/a4/20151118161037%21Flag_of_the_United_States.svg"
                alt="flag-img"
                className="w-3 h-3 object-cover rounded-full"
              />
              <p className="text-gray-500 text-[12px]">{item?.date}</p>
            </div>
          </div>
        </div>
      ))}
      <div className="flex items-center w-full justify-start gap-4">
        <Button className="btn-primary w-full" title="Read More" />
      </div>
    </Card>
  );
};

export default News;
