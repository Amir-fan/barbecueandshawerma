import { describe, expect, it } from "vitest";
import { menuItems } from "./menu";

const priceFor = (id) => menuItems.find((item) => item.id === id)?.price;

describe("December 2026 menu price update", () => {
  it("applies every requested price to the correct menu item", () => {
    expect({
      chickenShawarma: priceFor(2),
      chickenKhartoucha: priceFor(1),
      samoonShawarma: priceFor(5),
      crazyChickenShawarma: priceFor(59),
      chickenArabicMeal: priceFor(6),
      shawarmaChic: priceFor(10),
      grilledChicken: priceFor(28),
      halfGasGrilledChicken: priceFor(29),
      bonelessChicken: priceFor(65),
      halfBonelessChicken: priceFor(66),
      fullBarbecueChicken: priceFor(26),
      halfBarbecueChicken: priceFor(27),
      shish: priceFor(21),
      chickenKebab: priceFor(19),
      kibbehOnSkewer: priceFor(20),
      wings: priceFor(24),
      shishSandwich: priceFor(63),
      kebabSandwich: priceFor(64),
    }).toEqual({
      chickenShawarma: 280,
      chickenKhartoucha: 125,
      samoonShawarma: 300,
      crazyChickenShawarma: 300,
      chickenArabicMeal: 650,
      shawarmaChic: 400,
      grilledChicken: 1400,
      halfGasGrilledChicken: 750,
      bonelessChicken: 1600,
      halfBonelessChicken: 850,
      fullBarbecueChicken: 1400,
      halfBarbecueChicken: 700,
      shish: 1300,
      chickenKebab: 1100,
      kibbehOnSkewer: 1200,
      wings: 1100,
      shishSandwich: 330,
      kebabSandwich: 330,
    });
  });
});
