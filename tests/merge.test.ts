import { merge } from "../src/merge";

describe("Merge", () => {
  it("should merge 3 collections correctly", () => {
    const collection_1 = [1, 3, 5];
    const collection_2 = [6, 4, 2];
    const collection_3 = [7, 8, 9];

    const result = merge(collection_1, collection_2, collection_3);
    expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  it("should merge collections with duplicates", () => {
    const collection_1 = [1, 3, 5];
    const collection_2 = [6, 4, 2];
    const collection_3 = [2, 3, 7, 8, 9];

    const result = merge(collection_1, collection_2, collection_3);
    expect(result).toEqual([1, 2, 2, 3, 3, 4, 5, 6, 7, 8, 9]);
  });

  it("should return empty collection if all inputs are empty", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  it("should handle empty collections correctly", () => {
    expect(merge([1, 2], [], [])).toEqual([1, 2]);
    expect(merge([], [3, 2, 1], [])).toEqual([1, 2, 3]);
    expect(merge([], [], [4, 5])).toEqual([4, 5]);
  });

  it("should handle single-element collection", () => {
    expect(merge([1], [1], [1])).toEqual([1, 1, 1]);
  });
});
