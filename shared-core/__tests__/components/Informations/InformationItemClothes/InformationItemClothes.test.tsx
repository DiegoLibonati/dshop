import { render, screen } from "@testing-library/react";

import type { RenderResult } from "@testing-library/react";
import type { InformationItemClothesProps } from "@shared-core/types/props";

import InformationItemClothes from "@shared-core/components/Informations/InformationItemClothes/InformationItemClothes";

const renderComponent = (props: Partial<InformationItemClothesProps> = {}): RenderResult => {
  const defaultProps: InformationItemClothesProps = {
    name: "Casual White T-Shirt",
    rate: 4,
    price: 200,
    discount: 10,
    ...props,
  };

  return render(<InformationItemClothes {...defaultProps} />);
};

describe("InformationItemClothes", () => {
  describe("rendering", () => {
    it("should render the name as a level 3 heading by default", () => {
      renderComponent({ name: "Blue Denim Jacket" });

      expect(
        screen.getByRole("heading", { level: 3, name: "Blue Denim Jacket" })
      ).toBeInTheDocument();
    });

    it("should render the name with the heading tag given in titleAs", () => {
      renderComponent({ name: "Blue Denim Jacket", titleAs: "h1" });

      expect(
        screen.getByRole("heading", { level: 1, name: "Blue Denim Jacket" })
      ).toBeInTheDocument();
    });

    it("should render the name as the only heading", () => {
      renderComponent({ name: "Blue Denim Jacket", price: 200, discount: 10 });

      expect(screen.getAllByRole("heading")).toHaveLength(1);
    });

    it("should render the rate over the maximum stars", () => {
      renderComponent({ rate: 4 });

      expect(screen.getByText("4/5")).toBeInTheDocument();
    });

    it("should render the description when provided", () => {
      renderComponent({ description: "Soft breathable cotton tee." });

      expect(screen.getByText("Soft breathable cotton tee.")).toBeInTheDocument();
    });

    it("should not render a description when it is omitted", () => {
      const { container } = renderComponent();

      expect(
        container.querySelector<HTMLParagraphElement>(".information-item-clothes__description")
      ).not.toBeInTheDocument();
    });
  });

  describe("price", () => {
    it("should render the discounted final price with two decimals", () => {
      renderComponent({ price: 200, discount: 10 });

      expect(screen.getByText("$180.00")).toBeInTheDocument();
    });

    it("should render the prices as paragraphs, not headings", () => {
      renderComponent({ price: 200, discount: 10 });

      expect(screen.getByText("$180.00").tagName).toBe("P");
      expect(screen.getByText("$200.00").tagName).toBe("P");
    });

    it("should render the original price and the discount when there is a discount", () => {
      renderComponent({ price: 200, discount: 10 });

      expect(screen.getByText("$200.00")).toBeInTheDocument();
      expect(screen.getByText("-10%")).toBeInTheDocument();
    });

    it("should compute the final price from the exact discount and round the label to an integer", () => {
      renderComponent({ price: 29.99, discount: 15.33 });

      expect(screen.getByText("$25.39")).toBeInTheDocument();
      expect(screen.getByText("$29.99")).toBeInTheDocument();
      expect(screen.getByText("-15%")).toBeInTheDocument();
    });

    it("should render the discount once it rounds up to 1%", () => {
      renderComponent({ price: 100, discount: 0.5 });

      expect(screen.getByText("$99.50")).toBeInTheDocument();
      expect(screen.getByText("$100.00")).toBeInTheDocument();
      expect(screen.getByText("-1%")).toBeInTheDocument();
    });

    it("should render only the price and no discount when the discount is zero", () => {
      const { container } = renderComponent({ price: 200, discount: 0 });

      expect(screen.getByText("$200.00")).toBeInTheDocument();
      expect(screen.queryByText("-0%")).not.toBeInTheDocument();
      expect(
        container.querySelector<HTMLParagraphElement>(".information-item-clothes__price-current")
      ).not.toBeInTheDocument();
    });

    it("should never render a final price above the original price for a small discount", () => {
      renderComponent({ price: 24.99, discount: 0.94 });

      expect(screen.getByText("$24.76")).toBeInTheDocument();
      expect(screen.getByText("$24.99")).toBeInTheDocument();
      expect(screen.getByText("-1%")).toBeInTheDocument();
      expect(screen.queryByText("$25.00")).not.toBeInTheDocument();
    });

    describe("when the discount rounds to 0%", () => {
      it("should render only the original price", () => {
        renderComponent({ price: 24.99, discount: 0.49 });

        expect(screen.getByText("$24.99")).toBeInTheDocument();
        expect(screen.queryByText("$24.87")).not.toBeInTheDocument();
      });

      it("should not render the struck-through price nor the discount label", () => {
        const { container } = renderComponent({ price: 24.99, discount: 0.49 });

        expect(
          container.querySelector<HTMLParagraphElement>(".information-item-clothes__price-current")
        ).not.toBeInTheDocument();
        expect(
          container.querySelector<HTMLDivElement>(
            ".information-item-clothes__price-wrapper-discount"
          )
        ).not.toBeInTheDocument();
        expect(screen.queryByText("-0%")).not.toBeInTheDocument();
      });
    });
  });
});
