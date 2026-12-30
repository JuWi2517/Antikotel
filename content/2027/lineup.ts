import type { BandRow } from "../types";

// Rows, colours and small shifts follow the poster. The first three rows are also on the home page.
export const bandRows: BandRow[] = [
  {
    indent: 0.06,
    bands: [
      { name: "", width: 5.3, color: "secondary", },
      { name: "", width: 4.4, color: "primary", shift: 0.06,  },
    ],
  },
  {
    indent: 0,
    bands: [
      { name: "", width: 3.2, color: "white" },
      { name: "", width: 5.5, color: "secondary", shift: 0.02 },
    ],
  },
  {
    indent: 0.02,
    bands: [
      { name: "", width: 2.1, color: "primary", shift: 0.04 },
      { name: "", width: 3.9, color: "white", shift: -0.04 },
      { name: "", width: 3, color: "secondary" },
    ],
  },
  {
    indent: 0.06,
    bands: [
      { name: "", width: 3.1, color: "primary", shift: 0.05 },
      { name: "", width: 2, color: "secondary", shift: -0.05 },
      { name: "", width: 2.1, color: "white", shift: 0.02 },
      { name: "", width: 3.8, color: "primary", shift: 0.01 },
    ],
  },
  {
    indent: 0.07,
    bands: [
      { name: "", width: 2.1, color: "secondary", shift: 0.02 },
      { name: "", width: 3.5, color: "white", shift: 0.02 },
      { name: "", width: 3.7, color: "primary" },
      { name: "", width: 2.1, color: "secondary", shift: -0.07 },
    ],
  },
  {
    indent: 0.03,
    bands: [
      { name: "", width: 2.3, color: "primary" },
      { name: "", width: 4.6, color: "secondary", shift: -0.01 },
      { name: "", width: 2.7, color: "white", shift: 0.02 },
    ],
  },
];