"use client";
import { useState } from "react";
import Item from "./item";
import styles from "./page.module.scss";

type ColourItem = {
  description: string;
  image: string;
  textColour: string;
  backgroundColour: string;
};

type StyleState = {
  backgroundColour: string;
};

export default function Home() {
  const data: ColourItem[] = [
    {
      description: "pink",
      image: "/pink.png",
      textColour: "red",
      backgroundColour: "#F653A6",
    },
    {
      description: "orange",
      image: "/orange.png",
      textColour: "red",
      backgroundColour: "#FF4F00",
    },
    {
      description: "yellow",
      image: "/yellow.png",
      textColour: "red",
      backgroundColour: "#DAA520",
    },
    {
      description: "cyan",
      image: "/cyan.png",
      textColour: "red",
      backgroundColour: "#1E90FF",
    },
    {
      description: "red",
      image: "/red.png",
      textColour: "#E34234",
      backgroundColour: "#990000",
    },
    {
      description: "green",
      image: "/green.png",
      textColour: "#00693E", // fixed missing #
      backgroundColour: "#228B22",
    },
    {
      description: "purple",
      image: "/purple.png",
      textColour: "#00693E", // fixed missing #
      backgroundColour: "#32127A",
    },
  ];

  const [styleState, setStyleState] = useState<StyleState>({
    backgroundColour: "transparent",
  });

  const updateStyle = (obj: StyleState): void => {
    setStyleState(obj);
  };

  return (
    <main className={styles.main}>
      <section
        className={styles.page}
        style={{
          background: `repeating-conic-gradient(
            from 0deg at 100% 100%,  
            hsl(from ${styleState.backgroundColour} calc(h - 10) s l) 0deg 20deg, 
            ${styleState.backgroundColour} 30deg 60deg,  
            hsl(from ${styleState.backgroundColour} calc(h + 10) s l) 70deg 90deg
          )`,
        }}
      >
        <h1 className={styles.headline}>colour</h1>
        <h2 className={styles.subheader}>fshn</h2>

        {data.map(({ description, image, backgroundColour }) => (
          <Item
            key={description}
            image={image}
            description={description}
            backgroundColour={backgroundColour}
            updateStyle={updateStyle}
          />
        ))}
      </section>
    </main>
  );
}
