import React from "react";
import Card from "./Card";
import type { CardData, TabData } from "./App";

interface CardContainerProps {
  data: CardData[];
}

export default function CardContainer({ data }: CardContainerProps) {
  return (
    <div className="card-container">
      {data.map((item) => (
        <Card
          key={item.title}
          title={item.title}
          description={item.description}
          date={item.date}
          imageUrl={item.imageUrl}
          tags={item.tags}
          archived={item.archived}
        />
      ))}
    </div>
  );
}
