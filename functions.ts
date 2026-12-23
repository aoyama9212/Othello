import type { Player } from './config';

// ========================================
// 石を調べる8方向
// ========================================

const DIRECTIONS = [
  [-1, -1], // 左上
  [-1, 0],  // 上
  [-1, 1],  // 右上
  [0, -1],  // 左
  [0, 1],   // 右
  [1, -1],  // 左下
  [1, 0],   // 下
  [1, 1],   // 右下
];

// ========================================
// 石を置けるか判定
// ========================================

export const checkValidMove = (

    

  // Player または null の2次元配列（オセロ盤面）
  val_1: (Player | null)[][],

  // 数字（行番号）
  val_2: number,

  // 数字（列番号）
  val_3: number,

  // 'B' または 'W'（現在のプレイヤー）
  val_4: Player,
): boolean => { // 返り値の型

    console.log('testだよ');

  // すでに石があるマスには置けない
  if (val_1[val_2][val_3] !== null) {
    return false;
  }

  // 相手の石
  /*
    : Player    Player型（BまたはW）
    val_4 === 'B'    現在のプレイヤーは黒？
    ? 'W'            黒なら相手は白
    : 'B'            黒でなければ相手は黒
  */
  const opponent: Player = val_4 === 'B' ? 'W' : 'B';

  // 8方向を順番に調べる
  for (const [directionRow, directionCol] of DIRECTIONS) {
    let nextRow = val_2 + directionRow;
    let nextCol = val_3 + directionCol;

    let foundOpponent = false;

    // 盤面の中にいる間、調べる
    while (
      nextRow >= 0 &&
      nextRow < 8 &&
      nextCol >= 0 &&
      nextCol < 8
    ) {
      // 相手の石があれば先へ進む
      if (val_1[nextRow][nextCol] === opponent) {
        foundOpponent = true;
      }
      // 自分の石があれば、相手の石を挟めた
      else if (
        val_1[nextRow][nextCol] === val_4 &&
        foundOpponent
      ) {
        return true;
      }
      // 空きマス、または挟めない場合
      else {
        break;
      }

      nextRow += directionRow;
      nextCol += directionCol;
    }
  }

  // どの方向でも挟めなかった
  return false;
};

// ========================================
// 石を置いて、挟んだ相手の石を裏返す
// ========================================

export const placeStone = (
  board: (Player | null)[][],
  row: number,
  col: number,
  currentPlayer: Player,
): (Player | null)[][] => {
  // 盤面をコピーする（元の盤面は変更しない）
  const newBoard = board.map(line => [...line]);

  // 自分の石を置く
  newBoard[row][col] = currentPlayer;

  // 相手の石
  const opponent: Player = currentPlayer === 'B' ? 'W' : 'B';

  // 8方向を調べる
  for (const [directionRow, directionCol] of DIRECTIONS) {
    let nextRow = row + directionRow;
    let nextCol = col + directionCol;

    const stonesToFlip: [number, number][] = [];

    // 相手の石が続く間、座標を記録する
    while (
      nextRow >= 0 &&
      nextRow < 8 &&
      nextCol >= 0 &&
      nextCol < 8 &&
      newBoard[nextRow][nextCol] === opponent
    ) {
      stonesToFlip.push([nextRow, nextCol]);

      nextRow += directionRow;
      nextCol += directionCol;
    }

    // 最後に自分の石があれば、間の石を裏返す
    if (
      stonesToFlip.length > 0 &&
      nextRow >= 0 &&
      nextRow < 8 &&
      nextCol >= 0 &&
      nextCol < 8 &&
      newBoard[nextRow][nextCol] === currentPlayer
    ) {
      for (const [flipRow, flipCol] of stonesToFlip) {
        newBoard[flipRow][flipCol] = currentPlayer;
      }
    }
  }

  return newBoard;
};

// ========================================
// 石を置ける場所があるか判定
// ========================================
/*
    1次元配列
    const val_1: number[] = [1, 2, 3];

    2次元配列（行と列）
    const val_2: number[][] = [
    [1, 2, 3],
    [4, 5, 6],
    ];
*/
export const checkHasValidMove = ( // checkHasValidMove関数
  // 第一引数
  // 型はPlayer または null　の2次元配列
  val_1: (Player | null)[][],
  // 第二引数
  // 型はPlayer
  val_2: Player,
): boolean => { //返り値の型
  // 盤面のすべてのマスを調べる
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      // 置ける場所が1つでもあれば true
      if (checkValidMove(val_1, row, col, val_2)) {
        return true;
      }
    }
  }

  // 置ける場所がなければ false
  return false;
};

// ========================================
// 盤面の石の数を数える
// ========================================

export const countStones = (
  board: (Player | null)[][],
): { black: number; white: number } => {
  let black = 0;
  let white = 0;

  // 盤面のすべてのマスを調べる
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      if (board[row][col] === 'B') {
        black++;
      }

      if (board[row][col] === 'W') {
        white++;
      }
    }
  }

  return { black, white };
};