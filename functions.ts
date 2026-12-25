
import type { Player } from './config';

// ========================================
// 石を調べる8方向
// ========================================

const DIRECTIONS: [number, number][] = [
  // 8方向全て
  // y = 縦方向
  // x = 横方向
  // [ y , x ]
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

  // 受け取った引数の各型を定義
  // --------------------------------------
  // val_1：オセロ盤面
  val_1: (Player | null)[][],

  // 数字（y座標）
  val_2: number,

  // 数字（x座標）
  val_3: number,

  // 現在のプレイヤー
  val_4: Player,

): boolean => {

  console.log('testだよ');

  // すでに石があるマスには置けない
  if (val_1[val_2][val_3] !== null) {
    return false;
  }
  // ==================================================
  // 石がまだ置いてないマスだけ判定   ここから
  // ==================================================

  // 相手の色を入れる変数(型はBかWしか入れれないPlayer)
  let opponent: Player;

  // 自分が黒なら、相手は白
  if (val_4 === 'B') {
    opponent = 'W';
  } else {
    // 自分が白なら、相手は黒
    opponent = 'B';
  }

  // 8方向を順番に調べる
  for (const [y, x] of DIRECTIONS) { // DIRECTIONS配列から分割代入

    // 現在しらべているマスの周囲を調べる
    // 1回目ループ　左上
    // 2回目ループ　上
    // 3回目ループ　右上
    // 4回目ループ　左
    // 5回目ループ　右
    // 6回目ループ　左下
    // 7回目ループ　下
    // 8回目ループ　右下
    let checkY = val_2 + y;
    let checkX = val_3 + x;

    // 相手の石を見つけたらtrueにする
    // 初期値はfalse
    let foundOpponent = false;





    // 盤面の中にいる間、調べる
    // 一番外のぐるりだけ、これで弾く
    // checkY と checkX がどちらも 0〜7 の範囲にある間、次のマスを調べ続けるループ
    while ( // ------------------------------------------------ start while
      checkY >= 0 &&
      checkY < 8 &&
      checkX >= 0 &&
      checkX < 8
    ) {

        // 相手の石があればtrue
        // opponent = 'W'; または opponent = 'B';
        // 現在調べているマスに相手の石がありました
        if (val_1[checkY][checkX] === opponent) { // W または B と一致

            foundOpponent = true; // この方向に相手の石がありました

        }

        // 現在調べているマスに自分の石がありました
        else if (val_1[checkY][checkX] === val_4) {

            // 自分の石のぐるりに相手の石がある
            if (foundOpponent) {
                return true;
            }else{
                // 相手の石がなければ、この方向は終了
                break;
            }
        }else { // 空きマスなら終了
            break;
        }



        checkY += y;
        checkX += x;
    } // ------------------------------------------------ end while
  }

  // どの方向でも挟めなかった
  return false;
};

// ========================================
// 石を置いて、挟んだ相手の石を裏返す
// ========================================

export const placeStone = (
  board: (Player | null)[][],
  y: number,
  x: number,
  currentPlayer: Player,
): (Player | null)[][] => {

  // 盤面をコピーする（元の盤面は変更しない）
  const newBoard = board.map(line => [...line]);

  // 自分の石を置く
  newBoard[y][x] = currentPlayer;

  // 相手の石
  const opponent: Player = currentPlayer === 'B' ? 'W' : 'B';

  // 8方向を調べる
  for (const [directionY, directionX] of DIRECTIONS) {

    let nextY = y + directionY;
    let nextX = x + directionX;

    const stonesToFlip: [number, number][] = [];

    // 相手の石が続く間、座標を記録する
    while (
      nextY >= 0 &&
      nextY < 8 &&
      nextX >= 0 &&
      nextX < 8 &&
      newBoard[nextY][nextX] === opponent
    ) {

      stonesToFlip.push([nextY, nextX]);

      nextY += directionY;
      nextX += directionX;
    }

    // 最後に自分の石があれば、間の石を裏返す
    if (
      stonesToFlip.length > 0 &&
      nextY >= 0 &&
      nextY < 8 &&
      nextX >= 0 &&
      nextX < 8 &&
      newBoard[nextY][nextX] === currentPlayer
    ) {

      for (const [flipY, flipX] of stonesToFlip) {
        newBoard[flipY][flipX] = currentPlayer;
      }
    }
  }

  return newBoard;
};

// ========================================
// 石を置ける場所があるか判定
// ========================================

export const checkHasValidMove = (

  // 第一引数：盤面
  val_1: (Player | null)[][],

  // 第二引数：プレイヤー
  val_2: Player,

): boolean => {

  // 盤面のすべてのマスを調べる
  for (let y = 0; y < 8; y++) {

    for (let x = 0; x < 8; x++) {

      // 置ける場所が1つでもあれば true
      if (checkValidMove(val_1, y, x, val_2)) {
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
  val_1: (Player | null)[][],
): { black: number; white: number } => {

  let black = 0;
  let white = 0;

  // 盤面のすべてのマスを調べる
  for (let y = 0; y < 8; y++) {

    for (let x = 0; x < 8; x++) {

      if (val_1[y][x] === 'B') {
        black++;
      }

      if (val_1[y][x] === 'W') {
        white++;
      }
    }
  }

  return { black, white };
};
