import React from "react";

interface CardTagProps {
  tags: string;
}

export default function CardTag({ tags }: CardTagProps) {
  return <span className="card-tag">{tags}</span>;
}
