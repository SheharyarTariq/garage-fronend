import React from "react";
import Image from "next/image";

interface SubText {
  value?: string | number;
  text?: string;
  textColor?: string; // Tailwind class like "text-green-500"
  prefixIcon?: string; // e.g. "arrow-up.svg"
}

export interface StatsCardProps {
  id: string | number;
  title: string;
  value: string | number;
  icon: string; // e.g. "user.svg"
  iconBgColor: string; // Tailwind class like "bg-blue-100"
  subText?: SubText;
}

const StatsCard: React.FC<{ card: StatsCardProps }> = ({ card }) => {
  return (
    <div
      className="bg-white rounded-xl shadow sm:p-6 p-2"
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-500 font-QuicksandBold sm:text-lg text-sm">{card.title}</p>
          <h3 className="lg:text-3xl text-xl font-bold">{card.value}</h3>
        </div>
        <div
          className={`${card.iconBgColor} lg:flex hidden p-2 rounded-full`}
        >
          <Image
            src={`/assets/user/${card.icon}`}
            alt={card.title}
            width={25}
            height={25}
          />
        </div>
      </div>
      <p
        className={`${card?.subText?.textColor} lg:text-sm text-xs flex gap-1`}
      >
        {card?.subText?.prefixIcon && (
          <Image
            src={`/assets/user/${card?.subText?.prefixIcon}`}
            alt="icon"
            width={15}
            height={15}
          />
        )}
        {card?.subText?.value} {card?.subText?.text}
      </p>
    </div>
  );
};

export default StatsCard;
