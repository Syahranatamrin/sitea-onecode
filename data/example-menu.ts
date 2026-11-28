import type { OutletMenu } from "@/data/types";

/**
 * CONTOH / example data
 *
 * Bukan menu asli Sitea. Nama, harga, foto, dan status habis di sini cuma contoh.
 * Halaman menampilkan badge "Data contoh" karena `source` bernilai "example".
 * Menu asli nanti masuk lewat `getOutletMenu()` di `data/menu.ts`.
 */
export const exampleMenus: readonly OutletMenu[] = [
  {
    source: "example",
    outlet: {
      slug: "sitea-tamalate",
      name: "Sitea Tamalate",
    },
    categories: [
      {
        id: "kopi",
        name: "Kopi",
        items: [
          {
            id: "espresso",
            name: "Espresso",
            priceIdr: 18000,
            available: true,
            image: "/menu/example/espresso.png",
          },
          {
            id: "americano",
            name: "Americano",
            priceIdr: 22000,
            available: true,
            image: "/menu/example/americano.png",
          },
          {
            id: "latte",
            name: "Latte",
            priceIdr: 28000,
            available: true,
            image: "/menu/example/latte.png",
          },
          {
            id: "kopi-susu-sitea",
            name: "Kopi Susu Sitea",
            priceIdr: 26000,
            available: false,
            image: "/menu/example/kopi-susu.png",
          },
        ],
      },
      {
        id: "teh",
        name: "Teh",
        items: [
          {
            id: "teh-tarik",
            name: "Teh Tarik",
            priceIdr: 20000,
            available: true,
            image: "/menu/example/teh-tarik.png",
          },
          {
            id: "teh-melati",
            name: "Teh Melati",
            priceIdr: 18000,
            available: true,
            image: "/menu/example/teh-melati.png",
          },
          {
            id: "lemon-tea",
            name: "Lemon Tea",
            priceIdr: 22000,
            available: false,
            image: "/menu/example/lemon-tea.png",
          },
          {
            id: "matcha-latte",
            name: "Matcha Latte",
            priceIdr: 32000,
            available: true,
            image: "/menu/example/matcha.png",
          },
        ],
      },
      {
        id: "cemilan",
        name: "Cemilan",
        items: [
          {
            id: "croissant",
            name: "Croissant",
            priceIdr: 18000,
            available: true,
            image: "/menu/example/croissant.png",
          },
          {
            id: "roti-bakar-cokelat",
            name: "Roti Bakar Cokelat",
            priceIdr: 23000,
            available: true,
            image: "/menu/example/roti-bakar.png",
          },
          {
            id: "pisang-goreng",
            name: "Pisang Goreng",
            priceIdr: 15000,
            available: false,
            image: "/menu/example/pisang-goreng.png",
          },
        ],
      },
    ],
  },
];
