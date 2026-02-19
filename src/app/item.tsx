"use client";
import Image from "next/image";
import styles from "./page.module.scss";
import { useIntersectionObserver } from "@uidotdev/usehooks";
import { useEffect } from "react";
type itemType = {
  image: string;
  description: string;
  backgroundColour: string;
  updateStyle: (style: { backgroundColour: string }) => void;
};
export default function Item({
  image,
  description,
  backgroundColour,
  updateStyle,
}: itemType) {
  const [ref, entry] = useIntersectionObserver({
    threshold: 1,
    root: null,
    rootMargin: "0px",
  });

  useEffect(() => {
    updateStyle({ backgroundColour: backgroundColour });
  }, [entry?.isIntersecting]);
  return (
    <article className={styles.item} ref={ref}>
      {/* {entry?.isIntersecting && console.log(description)} */}
      <Image
        src={image}
        fill
        sizes="(max-width:2014px) 300px"
        alt="image"
        className={entry?.isIntersecting ? styles.dissolveIn : ""}
      />
      <p
        className={`${styles.description} ${entry?.isIntersecting ? styles.overlay : ""}`}
      >
        {description.padEnd(10, ".").repeat(10)}
      </p>
      <div
        style={{
          background: `radial-gradient(circle at 50% 50%,transparent 50%, ${backgroundColour})`,
        }}
        className={entry?.isIntersecting ? styles.overlay : ""}
      ></div>
    </article>
  );
}
