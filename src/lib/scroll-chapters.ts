export function getChapterRange(index: number, count: number) {
  const step = 1 / count;
  const start = index * step;
  const enter = start + step * 0.1;
  const peak = start + step * 0.52;
  const exit = start + step * 0.9;
  const end = (index + 1) * step;
  return { start, enter, peak, exit, end, step };
}

export function chapterOpacity(index: number, count: number) {
  const { start, enter, peak, exit, end } = getChapterRange(index, count);
  const isLast = index === count - 1;

  if (isLast) {
    return {
      input: [start, enter, peak, 1],
      output: [0, 0.4, 1, 1],
    };
  }
  if (index === 0) {
    return {
      input: [0, enter, peak, exit, end],
      output: [1, 1, 1, 0.6, 0],
    };
  }
  return {
    input: [start, enter, peak, exit, end],
    output: [0, 0.35, 1, 0.5, 0],
  };
}

export function chapterVisualOpacity(index: number, count: number) {
  const { start, enter, peak, exit, end, step } = getChapterRange(index, count);
  const lag = step * 0.06;
  const isLast = index === count - 1;

  if (isLast) {
    return {
      input: [start + lag, enter + lag, peak + lag, 1],
      output: [0, 0.3, 1, 1],
    };
  }
  if (index === 0) {
    return {
      input: [0, enter + lag, peak + lag, exit + lag, end],
      output: [1, 1, 1, 0.5, 0],
    };
  }
  return {
    input: [start + lag, enter + lag, peak + lag, exit + lag, end],
    output: [0, 0.3, 1, 0.4, 0],
  };
}
