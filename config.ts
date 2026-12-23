
// ========================================
// オセロの基本設定
// ========================================

// 盤面のマス目の数
export const c__BOARD_SIZE = 8;

// 盤面の初期状態
// null = 空きマス
// B = 黒石
// W = 白石

/*
    面白いのは、自分で型を作れること。

    例えば Board は、オセロの盤面に名前を付けた独自の型だね。

    型は「この変数には、どんなデータを入れていいか」を決めるルールだよ！
*/

// 2次元配列
export const c__INITIAL_BOARD: Board = [　// ← Boardは自分で付けた型の名前
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, 'W', 'B', null, null, null],
  [null, null, null, 'B', 'W', null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
];





// test
// OK
export const c__test1: Aoyama = 'aoyama';

// test
// OK
export const c__test2: Aoyama = 'naoki';

// test
// エラー
//export const name3: Aoyama = 'aoyama1';


// ========================================
// オセロのデータ型
// ========================================

// 石の種類
// Player も自分で付けた型の名前
export type Player = 'B' | 'W';

// 盤面の1マス
// Cell も自分で付けた型の名前
export type Cell = Player | null;

// 8×8の盤面
// 型を定義してる箇所には空の2次元配列を入れてる
// 自分で作った型Boardには、Cell型の2次元配列を指定する
export type Board = Cell[][];

// test
export type Aoyama = 'aoyama' | 'naoki';