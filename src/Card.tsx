import React from "react";
import CardTag from "./CardTag";

interface CardProps {
  title: string;
  description: string;
  date: string;
  imageUrl: string;
  tags: string[];
  archived: boolean;
}

export default function Card({
  title,
  description,
  date,
  imageUrl,
  tags,
  archived,
}: CardProps) {
  const isActive = archived;
  if (isActive) return null;
  return (
    <div className="card">
      <img className="card-image" src={imageUrl} alt={title} />
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
        <p className="card-date">{date}</p>
        <div className="card-tags">
          {tags.map((tag) => (
            <CardTag key={tag} tags={tag} />
          ))}
        </div>
      </div>
    </div>
  );
}
