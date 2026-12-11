
import { describe, it, expect } from "vitest";
import { formatUSD } from "./format";

describe("formatUSD", () => {
    it("formats whole dollars", () =>
        expect(formatUSD(1234.4)).toBe("$1,234"));
});
