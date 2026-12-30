export const PAY_DOTS = [
  "...#####...",
  "..#.....#..",
  ".#...#...#.",
  "#...###...#",
  "#..#.#....#",
  "#...###...#",
  "#....#.#..#",
  "#...###...#",
  ".#...#...#.",
  "..#.....#..",
  "...#####...",
] as const;

export const SWAP_DOTS = [
  ".......#...",
  ".......##..",
  "##########.",
  "###########",
  ".......##..",
  ".......#...",
  "...#.......",
  "..##.......",
  "###########",
  ".##########",
  "..##.......",
  "...#.......",
] as const;

export const EARN_DOTS = [
  ".......####",
  "........###",
  ".......#.##",
  "......#...#",
  "..#..#.....",
  ".#.##......",
  "#...#...##.",
  "........##.",
  "....##..##.",
  "##..##..##.",
  "##..##..##.",
] as const;

export const BRIDGE_DOTS = [
  "..#.....#..",
  "..#.....#..",
  ".###...###.",
  "#.#.#.#.#.#",
  "..#..#..#..",
  "###########",
  "###########",
  "..#.....#..",
  "..#.....#..",
  "..#.....#..",
] as const;

export const LINK_DOTS = [
  "..#.....#..",
  "..#.....#..",
  "..#.....#..",
  "###########",
  "###########",
  ".#########.",
  "..#######..",
  "...#####...",
  ".....#.....",
  ".....#.....",
  ".....#.....",
] as const;

const FIELD_COLUMNS = 74;
const FIELD_ROWS = 40;

const MARK_SCALE = 1.36;

function insideMark(x: number, row: number): boolean {
  const across = Math.abs(x) / MARK_SCALE;
  const down = row / MARK_SCALE + 2;
  if (across <= 1.8 && down <= 14) return true;
  if (across > 13.5 || down < 8 || down > 30) return false;
  if (across < 3.5) return down >= 17 && down <= 22.6;
  return across <= 5.5 || down <= 22 || (across - 5.5) ** 2 + (down - 22) ** 2 <= 64;
}

function isStray(x: number, column: number, row: number): boolean {
  return Math.abs(x) > 22 && (column * 7 + row * 13) % 61 === 0;
}

export const POT_FIELD: readonly string[] = Array.from({ length: FIELD_ROWS }, (_, row) =>
  Array.from({ length: FIELD_COLUMNS }, (_, column) => {
    const x = column - FIELD_COLUMNS / 2;
    return insideMark(x, row) || isStray(x, column, row) ? "#" : ".";
  }).join(""),
);

export const POT_MARK = [
  "......#......",
  "......#......",
  "#####.#.#####",
  "#####.#.#####",
  "#####.#.#####",
  "#####...#####",
  "#############",
  "#############",
  "#####...#####",
  "#####...#####",
  ".####...####.",
  "..###...###..",
] as const;
