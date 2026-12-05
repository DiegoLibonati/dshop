import type { JSX } from "react";
import type { Clothes } from "shared-core/sdk";

interface GalleryClothesStubProps {
  title: string;
  clothes: Clothes[] | null;
  className?: string;
  getClothesHref: (clothes: Clothes) => string;
  onClothesClick: (clothes: Clothes) => void;
}

export const GalleryClothes = ({
  title,
  clothes,
  getClothesHref,
  onClothesClick,
}: GalleryClothesStubProps): JSX.Element => {
  return (
    <div data-testid="gallery-clothes">
      <h2>{title}</h2>

      {(clothes ?? []).map((item) => (
        <a
          key={item.id}
          href={getClothesHref(item)}
          onClick={(e): void => {
            e.preventDefault();
            onClothesClick(item);
          }}
        >
          {item.name}
        </a>
      ))}
    </div>
  );
};
