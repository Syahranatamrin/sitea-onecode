import { expect, test } from "vitest";
import { formatIdr } from "../lib/format-idr";

test("formats rupiah with a dot as the thousands separator", () => {
  expect(formatIdr(18000)).toBe("Rp18.000");
  expect(formatIdr(12500)).toBe("Rp12.500");
  expect(formatIdr(5000)).toBe("Rp5.000");
  expect(formatIdr(1000000)).toBe("Rp1.000.000");
});
