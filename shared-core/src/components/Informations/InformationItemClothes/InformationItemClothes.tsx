import { Fragment } from "react";

import type { JSX } from "react";
import type { InformationItemClothesProps } from "@shared-core/types/props";

import RateStars from "@shared-core/components/Ratings/RateStars/RateStars";

import { formatPrice } from "@shared-core/helpers/formatPrice";
import { getFinalPriceByDiscount } from "@shared-core/helpers/getFinalPriceByDiscount";

import "@shared-core/components/Informations/InformationItemClothes/InformationItemClothes.css";

const InformationItemClothes = ({
  name,
  rate,
  price,
  discount,
  description,
  titleAs: TitleTag = "h3",
  language,
  className,
}: InformationItemClothesProps): JSX.Element => {
  const maxStars = 5;

  const roundedDiscount = Math.round(discount);
  const hasDiscount = roundedDiscount > 0;
  const finalPrice = hasDiscount ? getFinalPriceByDiscount(price, discount) : price;

  return (
    <div className={`information-item-clothes ${className}`}>
      <TitleTag className="information-item-clothes__title" title={name}>
        {name}
      </TitleTag>
      <div className="information-item-clothes__rating">
        <RateStars
          max={maxStars}
          value={rate}
          outColor={"#FFFFFF"}
          inColor="#FFC633"
          language={language!}
          className="information-item-clothes__rating-stars"
          classNameStar="information-item-clothes__rating-star"
        ></RateStars>
        <p className="information-item-clothes__rating-rate">
          {rate}/{maxStars}
        </p>
      </div>

      <div className="information-item-clothes__price">
        <p className="information-item-clothes__price-final">{formatPrice(finalPrice)}</p>

        {hasDiscount && (
          <Fragment>
            <p className="information-item-clothes__price-current">{formatPrice(price)}</p>
            <div className="information-item-clothes__price-wrapper-discount">
              <p className="information-item-clothes__price-discount">-{roundedDiscount}%</p>
            </div>
          </Fragment>
        )}
      </div>

      {description && <p className="information-item-clothes__description">{description}</p>}
    </div>
  );
};

export default InformationItemClothes;
