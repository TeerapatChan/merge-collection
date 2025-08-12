export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  const collection_2_asc = [];
  for (let i = collection_2.length - 1; i >= 0; i--) {
    collection_2_asc.push(collection_2[i]);
  }

  const merged_collection = [];
  let i = 0,
    j = 0,
    k = 0;

  while (
    i < collection_1.length ||
    j < collection_2_asc.length ||
    k < collection_3.length
  ) {
    const val1 = i < collection_1.length ? collection_1[i] : Infinity;
    const val2 = j < collection_2_asc.length ? collection_2_asc[j] : Infinity;
    const val3 = k < collection_3.length ? collection_3[k] : Infinity;

    const min = Math.min(val1, val2, val3);

    if (min === val1) i++;
    else if (min === val2) j++;
    else k++;

    merged_collection.push(min);
  }

  return merged_collection;
}
