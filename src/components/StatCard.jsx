import Card from "./Card";

const StatCard = ({stat}) => {
  return (
    <Card>
      <p className="text-sm text-gray-500">{stat?.title}</p>
      <h3 className="text-foreground font-semibold text-2xl mb-2">{stat?.value}</h3>
      <p className="text-sm text-gray-500">{stat?.percentage}</p>
    </Card>
  );
};

export default StatCard;
