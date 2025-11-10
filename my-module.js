/**
 * Merges discontinuous time ranges within a given threshold.
 *
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges
 * @param {number} threshold - Max gap (in ms) allowed to merge
 * @returns {Array<[number, number]>}
 */

const mergeTimeRanges = (ranges, threshold) => {
  if (!ranges || ranges.length === 0) return [];

  // 1. Sort ranges by start time
  const sorted = ranges.sort((a, b) => a[0] - b[0]);

  const merged = [];
  let [currStart, currEnd] = sorted[0];

  for (let i = 1; i < sorted.length; i++) {
    const [nextStart, nextEnd] = sorted[i];

    // If overlapping OR within threshold gap
    if (nextStart <= currEnd || nextStart - currEnd <= threshold) {
      // Extend the current merged range
      currEnd = Math.max(currEnd, nextEnd);
    } else {
      // Gap larger than threshold, push current and start new
      merged.push([currStart, currEnd]);
      currStart = nextStart;
      currEnd = nextEnd;
    }
  }

  // Push the last range
  merged.push([currStart, currEnd]);

  return merged;
};

module.exports = { mergeTimeRanges };
