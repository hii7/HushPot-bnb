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

function insideBars(x: number, y: number): boolean {
  if (Math.abs(x) <= 1) return y >= 0 && y <= 10;
  return Math.abs(Math.abs(x) - 11) <= 1 && y >= 2 && y <= 8;
}

function insidePot(x: number, y: number): boolean {
  if (y < 14 || y > 37) return false;
  const reach = y < 24 ? 25 : 25 - 14 * (1 - Math.sqrt(1 - ((y - 24) / 13.5) ** 2));
  return Math.abs(x) <= reach;
}

function isStray(x: number, column: number, row: number): boolean {
  return Math.abs(x) > 27 && (column * 7 + row * 13) % 61 === 0;
}

export const POT_FIELD: readonly string[] = Array.from({ length: FIELD_ROWS }, (_, row) =>
  Array.from({ length: FIELD_COLUMNS }, (_, column) => {
    const x = column - FIELD_COLUMNS / 2;
    return insideBars(x, row) || insidePot(x, row) || isStray(x, column, row) ? "#" : ".";
  }).join(""),
);

export const POT_MARK = [
  ".....#.....",
  "..#..#..#..",
  "..#..#..#..",
  "...........",
  "###########",
  "###########",
  "###########",
  ".#########.",
  "..#######..",
] as const;
