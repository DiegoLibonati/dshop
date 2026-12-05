import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { RenderResult } from "@testing-library/react";
import type { ItemClothesProps } from "@shared-react/types/props";

import ItemClothes from "@shared-react/components/Items/ItemClothes/ItemClothes";

const renderComponent = (props: Partial<ItemClothesProps> = {}): RenderResult => {
  const defaultProps: ItemClothesProps = {
    src: "https://example.com/shirt.png",
    name: "Casual White T-Shirt",
    rate: 4.5,
    price: 120,
    discount: 10,
    href: "/product/7",
    ...props,
  };

  return render(<ItemClothes {...defaultProps} />);
};

const waitForMfeContentToLoad = async (): Promise<void> => {
  await waitFor(() => {
    expect(document.querySelectorAll<HTMLDivElement>(".skeleton-shimmer")).toHaveLength(0);
  });
};

const getItem = (container: HTMLElement): HTMLAnchorElement =>
  container.querySelector<HTMLAnchorElement>(".item-clothes")!;

const clickAndGetDefaultPrevented = (element: HTMLElement, init: MouseEventInit = {}): boolean => {
  let defaultPrevented = false;

  const recordAndStopNavigation = (e: Event): void => {
    defaultPrevented = e.defaultPrevented;
    e.preventDefault();
  };

  window.addEventListener("click", recordAndStopNavigation);
  fireEvent.click(element, init);
  window.removeEventListener("click", recordAndStopNavigation);

  return defaultPrevented;
};

describe("ItemClothes", () => {
  describe("rendering", () => {
    it("should render the item as a link to the given href", async () => {
      const { container } = renderComponent({ href: "/product/42" });

      const item = getItem(container);

      expect(item.tagName).toBe("A");
      expect(item).toHaveAttribute("href", "/product/42");

      await waitForMfeContentToLoad();
    });

    it("should apply the pointer modifier class when onClick is provided", async () => {
      const { container } = renderComponent({ onClick: jest.fn() });

      expect(getItem(container)).toHaveClass("item-clothes--pointer");

      await waitForMfeContentToLoad();
    });

    it("should not apply the pointer modifier class when onClick is omitted", async () => {
      const { container } = renderComponent();

      expect(getItem(container)).not.toHaveClass("item-clothes--pointer");

      await waitForMfeContentToLoad();
    });

    it("should render the clothes image using the name as alt text", async () => {
      renderComponent({ name: "Blue Denim Jacket", src: "https://example.com/jacket.png" });

      const image = await screen.findByRole("img", { name: "Blue Denim Jacket" });

      expect(image).toHaveAttribute("src", "https://example.com/jacket.png");

      await waitForMfeContentToLoad();
    });

    it("should render the clothes name as a level 3 heading", async () => {
      renderComponent({ name: "Blue Denim Jacket" });

      expect(
        await screen.findByRole("heading", { level: 3, name: "Blue Denim Jacket" })
      ).toBeInTheDocument();

      await waitForMfeContentToLoad();
    });
  });

  describe("behavior", () => {
    it("should call onClick when the item is clicked", async () => {
      const user = userEvent.setup();
      const mockOnClick = jest.fn();
      const { container } = renderComponent({ onClick: mockOnClick });

      await user.click(getItem(container));

      expect(mockOnClick).toHaveBeenCalledTimes(1);

      await waitForMfeContentToLoad();
    });

    it("should prevent the default navigation on a plain left click", async () => {
      const mockOnClick = jest.fn();
      const { container } = renderComponent({ onClick: mockOnClick });

      const defaultPrevented = clickAndGetDefaultPrevented(getItem(container));

      expect(defaultPrevented).toBe(true);
      expect(mockOnClick).toHaveBeenCalledTimes(1);

      await waitForMfeContentToLoad();
    });

    it.each<[string, MouseEventInit]>([
      ["ctrl", { ctrlKey: true }],
      ["meta (cmd)", { metaKey: true }],
      ["shift", { shiftKey: true }],
      ["alt", { altKey: true }],
      ["middle button", { button: 1 }],
    ])(
      "should keep the native link behavior on a %s click",
      async (_name, init: MouseEventInit) => {
        const mockOnClick = jest.fn();
        const { container } = renderComponent({ onClick: mockOnClick });

        const defaultPrevented = clickAndGetDefaultPrevented(getItem(container), init);

        expect(defaultPrevented).toBe(false);
        expect(mockOnClick).not.toHaveBeenCalled();

        await waitForMfeContentToLoad();
      }
    );

    it("should keep the native link behavior when onClick is omitted", async () => {
      const { container } = renderComponent();

      const defaultPrevented = clickAndGetDefaultPrevented(getItem(container));

      expect(defaultPrevented).toBe(false);

      await waitForMfeContentToLoad();
    });
  });
});
