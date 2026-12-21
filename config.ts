
// ========================================
// オセロの基本設定
// ========================================

// 盤面のマス目の数
export const c__BOARD_SIZE = 8;

// 盤面の初期状態
// null = 空きマス
// B = 黒石
// W = 白石
export const c__INITIAL_BOARD: Board = [
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, 'W', 'B', null, null, null],
  [null, null, null, 'B', 'W', null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
];

// ========================================
// オセロのデータ型
// ========================================

// 石の種類
export type Player = 'B' | 'W';

// 盤面の1マス
export type Cell = Player | null;

// 8×8の盤面
export type Board = Cell[][];