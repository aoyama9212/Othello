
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





//まずこの関数をおぼえる！！！！
//==========================================================
//==========================================================
//==========================================================
// まだ石を置いていない段階で、自分の番になったとき、石を置ける場所を調べるために使う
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
  // 石を置ける場所を調べる関数なので、
  // すでに石が置いてある座標なら false で終了
  if (val_1[val_2][val_3] !== null) {
    return false;
  }
  // ==================================================
  // 石がまだ置いてないマスだけ判定   ここから
  // ==================================================

  // 相手の色を入れる変数(型はBかWしか入れれないPlayer)
  let opponent: Player;

  // 相手の色を取得
  // val_4 = 現在のプレイヤー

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
    // 1回目ループ　左上　-1,-1
    // 2回目ループ　上　-1,0
    // 3回目ループ　右上　-1,1
    // 4回目ループ　左　0,-1
    // 5回目ループ　右　0,1
    // 6回目ループ　左下　1,-1
    // 7回目ループ　下　1,0
    // 8回目ループ　右下　1,1
    // ---------------------------------------------------------------------
    // (例) 石を置こうとしているマスが x = 3、y = 3 なら

    // 3 + (-1) = 2
    let checkY = val_2 + y; // 2 → 1 → 0 → -1 → -2・・・

    // 3 + (-1) = 2
    let checkX = val_3 + x; // 2 → 1 → 0 → -1 → -2・・・　つまりさらに左上になる
    // ---------------------------------------------------------------------

    // 相手の石を見つけたらtrueにする
    // 初期値はfalse
    let foundOpponent = false;

    // ---------------------------------------------------------------------

    // 盤面の中にいる間、調べる
    // 盤面の外に出た座標をすべて弾く
    // checkY と checkX がどちらも 0〜7 の範囲にある間、次のマスを調べ続けるループ
    while ( // ------------------------------------------------ start while
      checkY >= 0 &&
      checkY < 8 &&
      checkX >= 0 &&
      checkX < 8
    ) {

        // 相手の石があればtrue
        // opponent = 'W'; または opponent = 'B';
        // (例) 左上方向へ進んでいる途中で、相手の石を見つけた
        if (val_1[checkY][checkX] === opponent) { // W または B と一致

            foundOpponent = true; // この方向に相手の石がありました

        }
        // =================================================================
        //大事なのは、自分の石を見つける前に、相手の石を1つ以上見つけていたこと。
        // =================================================================
        // (例) 左上方向へ進んでいる途中で、自分の石を見つけた
        else if (val_1[checkY][checkX] === val_4) {

            // この方向ですでに相手の石を見つけていたら
            if (foundOpponent) {

                // 石を置こうとしているマスと自分の石で相手の石を挟める
                return true;


            }else{
                // 相手の石がなければ、この方向は終了
                break;
            }
        }else { // 空きマスなら終了
            break;
        }


        // (例) 石を置こうとしているマスが x = 3、y = 3 なら
        checkY += y; // 2 → 1 → 0 → -1 → -2・・・
        checkX += x; // 2 → 1 → 0 → -1 → -2・・・　つまりさらに左上になる
    } // ------------------------------------------------ end while
  }
  /*
    for で8方向すべてを調べ終わった後に実行されるよ。
    - どれか1方向でも挟めた → return true で終了
    - 8方向すべて挟めなかった → return false で終了
  */
  return false;
};
//==========================================================
//==========================================================
//==========================================================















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
