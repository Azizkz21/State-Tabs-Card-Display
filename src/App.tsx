import { useState } from "react";
import CardContainer from "./CardContainer";
import "./index.css";

export interface CardData {
  title: string;
  description: string;
  date: string;
  imageUrl: string;
  tags: string[];
  archived: boolean;
}

const cardData: CardData[] = [
  {
    title: "Mocha",
    description: "Developing a fintech product for the international market",
    date: "April 24, 2024",
    imageUrl: "/img-1.jpeg",
    tags: ["#fintech", "#international", "#market"],
    archived: false,
  },
  {
    title: "Money Forward",
    description: "Frontend and backend for a salary payout service on demand",
    date: "January 16, 2024",
    imageUrl: "/img-2.jpeg",
    tags: ["#finance", "#service", "#payouts"],
    archived: false,
  },
  {
    title: "ActivePlatform",
    description:
      "Adobe integration and platform development for comprehensive subscriptions",
    date: "November 10, 2022",
    imageUrl: "/img-4.jpeg",
    tags: ["#integration", "#platform", "#subscription"],
    archived: false,
  },
  {
    title: "START",
    description: "Developed an A/B testing platform for a streaming service",
    date: "September 22, 2022",
    imageUrl: "/img-5.jpeg",
    tags: ["#A/B testing", "#streaming", "#platform"],
    archived: false,
  },
  {
    title: "Mindbox",
    description: "Supporting the redesign of an automated marketing platform",
    date: "September 21, 2022",
    imageUrl: "/img-6.jpeg",
    tags: ["#marketing", "#redesign", "#automation"],
    archived: false,
  },
];

export type TabData = CardData[][];

const tabData: TabData = [
  [cardData[0], cardData[1]],
  [cardData[2], cardData[3]],
  [cardData[4]],
];

export default function App() {
  const tabs = tabData;
  const [isOpen, setIsOpen] = useState(false);
  const [count, setCount] = useState(0);
  const currentTabData = tabs[count];

  const handleNext = () => {
    setCount((prev) => (prev < tabs.length - 1 ? prev + 1 : prev));
  };

  const handlePrev = () => {
    setCount((prev) => (prev > 0 ? prev - 1 : prev));
  };

  return (
    <>
      {isOpen ? (
        <button onClick={() => setIsOpen((prev) => !prev)}>Start</button>
      ) : (
        <div className="app">
          <span className="close" onClick={() => setIsOpen((prev) => !prev)}>
            &times;
          </span>
          <h1>State Tabs Card Display</h1>

          <div className="tab-buttons">
            {tabs.map((_, i) => (
              <button
                key={i}
                onClick={() => setCount(i)}
                className={`tab-button  ${count === i ? "active" : ""}`}
              >
                Tab {i + 1}
              </button>
            ))}
          </div>

          <CardContainer key={count} data={currentTabData} />

          <div className="navigation-buttons">
            <button onClick={() => handlePrev()} disabled={count === 0}>
              &lt; Previous
            </button>
            <button
              onClick={() => handleNext()}
              disabled={count === tabs.length - 1}
            >
              Next &gt;
            </button>
          </div>

          <Footer />
        </div>
      )}
    </>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>
        <strong>Technologies used:</strong> React, TSX, useState, Conditional
        Rendering, CSS Modules, Event Handling.
      </p>
    </footer>
  );
}
