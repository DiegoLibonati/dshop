import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { RenderResult } from "@testing-library/react";
import type { Clothes } from "shared-core/sdk";
import type { GalleryClothesProps } from "@shared-react/types/props";

import GalleryClothes from "@shared-react/components/Galleries/GalleryClothes/GalleryClothes";

import { mockClothes } from "@tests/__mocks__/clothes.mock";

const renderComponent = (props: Partial<GalleryClothesProps> = {}): RenderResult => {
  const defaultProps: GalleryClothesProps = {
    title: "YOU MIGHT ALSO LIKE",
    clothes: mockClothes,
    getClothesHref: (c: Clothes): string => `/product/${c.id}`,
    onClothesClick: jest.fn(),
    ...props,
  };

  return render(<GalleryClothes {...defaultProps} />);
};

const getGrid = (container: HTMLElement): HTMLElement =>
  container.querySelector<HTMLDivElement>(".gallery-clothes__clothes")!;

const waitForMfeContentToLoad = async (): Promise<void> => {
  await waitFor(() => {
    expect(document.querySelectorAll<HTMLDivElement>(".skeleton-shimmer")).toHaveLength(0);
  });
};

beforeAll(async () => {
  await import("shared-core/sdk");
});

describe("GalleryClothes", () => {
  describe("rendering", () => {
    it("should render the gallery title", async () => {
      renderComponent({ title: "YOU MIGHT ALSO LIKE" });

      expect(screen.getByRole("heading", { name: "YOU MIGHT ALSO LIKE" })).toBeInTheDocument();

      await waitForMfeContentToLoad();
    });

    it("should render at most four items in the grid", async () => {
      const { container } = renderComponent();
      const grid = getGrid(container);

      expect(grid.querySelectorAll<HTMLAnchorElement>(".item-clothes")).toHaveLength(4);
      expect(await within(grid).findAllByRole("img")).toHaveLength(4);

      await waitForMfeContentToLoad();
    });

    it("should render every item in the grid when there are fewer than four", async () => {
      const { container } = renderComponent({ clothes: mockClothes.slice(0, 2) });
      const grid = getGrid(container);

      expect(grid.querySelectorAll<HTMLAnchorElement>(".item-clothes")).toHaveLength(2);

      await waitForMfeContentToLoad();
    });

    it("should render an empty grid when clothes is null", async () => {
      const { container } = renderComponent({ clothes: null });
      const grid = getGrid(container);

      expect(grid.querySelectorAll<HTMLAnchorElement>(".item-clothes")).toHaveLength(0);

      await waitForMfeContentToLoad();
    });

    it("should render an empty grid when clothes is an empty array", async () => {
      const { container } = renderComponent({ clothes: [] });
      const grid = getGrid(container);

      expect(grid.querySelectorAll<HTMLAnchorElement>(".item-clothes")).toHaveLength(0);

      await waitForMfeContentToLoad();
    });
  });

  describe("links", () => {
    it("should render every grid card as a link to the href built for its clothes", async () => {
      const { container } = renderComponent();

      const cards = [...getGrid(container).querySelectorAll<HTMLAnchorElement>(".item-clothes")];

      expect(cards.map((card) => card.getAttribute("href"))).toEqual(
        mockClothes.slice(0, 4).map((c) => `/product/${c.id}`)
      );

      await waitForMfeContentToLoad();
    });

    it("should render every slider card as a link to the href built for its clothes", async () => {
      const { container } = renderComponent();

      await waitForMfeContentToLoad();

      const slider = container.querySelector<HTMLDivElement>(".gallery-clothes__slider")!;
      const cards = [...slider.querySelectorAll<HTMLAnchorElement>(".item-clothes")];

      expect(cards.map((card) => card.getAttribute("href"))).toEqual(
        mockClothes.map((c) => `/product/${c.id}`)
      );
    });

    it("should build each href with getClothesHref", async () => {
      const mockGetClothesHref = jest.fn((c: Clothes): string => `/custom/${c.id}`);
      const { container } = renderComponent({ getClothesHref: mockGetClothesHref });

      const firstCard = getGrid(container).querySelector<HTMLAnchorElement>(".item-clothes");

      expect(firstCard).toHaveAttribute("href", `/custom/${mockClothes[0]!.id}`);
      expect(mockGetClothesHref).toHaveBeenCalledWith(mockClothes[0]);

      await waitForMfeContentToLoad();
    });
  });

  describe("behavior", () => {
    it("should call onClothesClick with the clicked clothes", async () => {
      const user = userEvent.setup();
      const mockOnClothesClick = jest.fn();
      const { container } = renderComponent({ onClothesClick: mockOnClothesClick });

      const firstItem = getGrid(container).querySelector<HTMLAnchorElement>(".item-clothes");
      await user.click(firstItem!);

      expect(mockOnClothesClick).toHaveBeenCalledWith(mockClothes[0]);

      await waitForMfeContentToLoad();
    });

    it("should not call onClothesClick when the card is ctrl-clicked", async () => {
      const user = userEvent.setup();
      const mockOnClothesClick = jest.fn();
      const { container } = renderComponent({ onClothesClick: mockOnClothesClick });
      const stopJsdomNavigation = (e: Event): void => {
        e.preventDefault();
      };

      window.addEventListener("click", stopJsdomNavigation);

      const firstItem = getGrid(container).querySelector<HTMLAnchorElement>(".item-clothes");
      await user.keyboard("{Control>}");
      await user.click(firstItem!);
      await user.keyboard("{/Control}");

      window.removeEventListener("click", stopJsdomNavigation);

      expect(mockOnClothesClick).not.toHaveBeenCalled();

      await waitForMfeContentToLoad();
    });
  });
});
