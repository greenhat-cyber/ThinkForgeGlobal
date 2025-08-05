import { Calendar, Headset, House, WalletCards } from "lucide-react";

const BottomNav = () => {
  const navItems = [
    { name: "Dashboard", icon:  <House size={18}/> },
    { name: "Wallet", icon: <WalletCards size={18}/> },
    { name: "Support", icon: <Headset size={18}/> },
    { name: "Calender", icon: <Calendar size={18}/> },
  ];

  return (
    <div className="p-6 fixed bottom-0 w-full bg-linear-to-t from-[#111] to-transparent">
      <nav className="bg-card border shadow-2xl shadow-black border-border rounded-lg p-4 flex justify-around items-center max-w-[25%] h-[60px] mx-auto">
        {navItems.map((item, index) => (
          <div key={index} className="flex flex-col items-center cursor-pointer hover:text-primary-text">
            <span className="text-2xl">{item.icon}</span>
            <p className="text-xs text-muted-foreground">{item.name}</p>
          </div>
        ))}
          <img
            src="https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg"
            alt="pro-pic"
            className="w-[50px] h-[50px] object-cover rounded-full"
          />
      </nav>
    </div>
  );
};

export default BottomNav;
