import { render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { MenuItemCard } from "../components/menu-item-card";
import type { MenuItem } from "../data/types";

vi.mock("next/image", () => ({
  default: () => null,
}));

function item(overrides: Partial<MenuItem>): MenuItem {
  return {
    id: "espresso",
    name: "Espresso",
    priceIdr: 18000,
    available: true,
    image: "/menu/example/espresso.png",
    ...overrides,
  };
}

test("available item shows the formatted price and no habis label", () => {
  render(<MenuItemCard item={item({ available: true })} />);

  expect(screen.getByRole("heading", { name: "Espresso" })).toBeDefined();
  expect(screen.getByText("Rp18.000")).toBeDefined();
  expect(screen.queryByText("Habis")).toBeNull();
});

test("sold out item renders habis", () => {
  render(
    <MenuItemCard
      item={item({
        id: "kopi-susu-sitea",
        name: "Kopi Susu Sitea",
        priceIdr: 26000,
        available: false,
      })}
    />,
  );

  expect(screen.getByRole("heading", { name: "Kopi Susu Sitea" })).toBeDefined();
  expect(screen.getByText("Habis")).toBeDefined();
  expect(screen.getByText("Rp26.000")).toBeDefined();
});
