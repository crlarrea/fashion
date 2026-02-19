import Image from "next/image";
import styles from "./page.module.scss";

type itemType = {
  image: string;
  description: string;
  backgroundColour: string;
};
export default function Item({
  image,
  description,
  backgroundColour,
}: itemType) {
  return (
    <article
      className={styles.item}
      style={{
        background: `linear-gradient(190deg, hsl(from ${backgroundColour} h s calc(l - 30)), ${backgroundColour} 70%, hsl(from ${backgroundColour} h s calc(l - 10)) 70%)`,
        
      }}
    >
      <Image
        src={image}
        fill
        sizes="(max-width:2014px) 300px"
        alt="image"
        style={{
          filter: `drop-shadow(0 0 2rem ${backgroundColour})`,
        }}
      />
      <p>{description}</p>
    </article>
  );
}
