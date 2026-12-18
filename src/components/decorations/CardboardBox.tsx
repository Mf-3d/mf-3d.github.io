import Image from "next/image";

export type CardboardSize = "small" | "medium" | "large";

type CardboardBoxProps = {
  size: CardboardSize;
};

const cardboardImages: Record<CardboardSize, string> = {
  small: "/images/cardboard/small.png",
  medium: "/images/cardboard/medium.png",
  large: "/images/cardboard/large.png",
};

export default function CardboardBox({ size }: CardboardBoxProps) {
  return (
    <div className="cardboard-box">
      <img
        src={cardboardImages[size]}
        alt=""
        width={512}
        height={512}
        draggable={false}
      />
    </div>
  );
}