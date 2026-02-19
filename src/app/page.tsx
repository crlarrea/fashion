import Item from "./item";
import styles from "./page.module.scss";

export default function Home() {
  const data = [
    {
      description: "description 1",
      image: "/pink.png",
      textColour: "red",
      backgroundColour: "#F653A6",
    },
    {
      description: "description 2",
      image: "/yellow.png",
      textColour: "red",
      backgroundColour: "#FFBF00",
    },
    {
      description: "description 3",
      image: "/cyan.png",
      textColour: "red",
      backgroundColour: "#00BFFF",
    },
    {
      description: "description 4",
      image: "/red.png",
      textColour: "#E34234",
      backgroundColour: "red",
    },
    {
      description: "description 5",
      image: "/green.png",
      textColour: "00693E",
      backgroundColour: "#228B22",
    },
  ];
  return (
    <main className={styles.main}>
      <section className={styles.page}>
        {data.map((entry) => {
          const { description, image, backgroundColour } = entry;
          return (
            <Item
              key={description}
              image={image}
              description={description}
              backgroundColour={backgroundColour}
            />
          );
        })}
      </section>
    </main>
  );
}
