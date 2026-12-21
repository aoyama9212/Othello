
import { useEffect, useState } from 'react';
import {
  Pressable,
  StatusBar,
  Text,
  View,
} from 'react-native';

import {
  c__INITIAL_BOARD,
  type Board,
  type Player,
} from './config';

import {
  checkValidMove,
  placeStone,
  checkHasValidMove,
  countStones,
} from './functions';

import { styles } from './styles';

// ========================================
// オセロの司令塔
// ========================================

function App() {



// TEST_AREA -----------------------------


        const test = [
          [1, 2, 3],
          [4, 5, 6],
        ];

        //console.log('array1 → ' + test);

        // 1行ずつコピーする
        const copied = test.map(line => [...line]);

        //console.log('array2 → ' + copied);

        /*

        array1 → 1,2,3,4,5,6
        array2 → 1,2,3,4,5,6


// TEST_AREA -----------------------------*/







  // ========================================
  // state（状態変数）
  // ========================================

  // 盤面
  /*
    - s__board：現在の盤面
    - set__board：盤面を変更するスイッチ
    - Board：盤面の型
    - useState：stateを管理する仕組み
  */

    //console.log(c__INITIAL_BOARD);



        const [s__board, set__board] = useState<Board>(
          // 配列を取り出して1行ずつコピーする
          c__INITIAL_BOARD.map(line => [...line]),
        );
/*
                  // stateに保存された値をconsole.logで見る方法
                  useEffect(() => {
                    console.log('s__board →', s__board);
                  }, []);
*/





  // 現在のプレイヤー
  const [s__currentPlayer, set__currentPlayer] = useState<Player>('B');

/*
                  useEffect(() => {
                    console.log('s__currentPlayer →', s__currentPlayer); // B
                  }, []);
*/




  // メッセージ
  const [s__message, set__message] = useState('黒の番です');

  // ゲーム終了判定
  const [s__isGameOver, set__isGameOver] = useState(false);

  // ========================================
  // 白CPUの自動操作
  // ========================================

  useEffect(() => {
    // W = 白(コンピュータ)の番ではない、またはゲーム終了なら何もしない
    // s__currentPlayer / 現在のプレイヤーが 'W' ではない
    // s__isGameOver / ゲームが終了
    if (s__currentPlayer !== 'W' || s__isGameOver) {
      return;
    }

    // 少し待ってからCPUが石を置く
    const timer = setTimeout(() => {
      /*
        - row：行番号
        - col：列番号
        - number：数値

        配列の中に次のようなオブジェクトを入れるという意味
        (例)
            [
              { row: 2, col: 3 },
              { row: 4, col: 5 },
            ]
      */

      // 最後の {hoge: number;}[] の [] は「この型の配列ですよ」
      //
      // 毎回空の配列を作る（前回のデータは引き継がない）
      const validMoves: { row: number; col: number }[] = [];

      console.log('validMoves1 →', validMoves);
   
     /*
        この時点では、まだ下の for 文が実行されていないので、表示結果は [] になる。

        その後、for 文で push() していく。
      */

// 置ける場所をすべて探す
for (let row = 0; row < 8; row++) {
  for (let col = 0; col < 8; col++) {
    if (checkValidMove(s__board, row, col, 'W')) {
      validMoves.push({ row, col });

      console.log(`白が置ける → row:${row}, col:${col}`);
    }
  }
}

console.log('白が置ける場所 →', validMoves);
console.log('置ける箇所の数 →', validMoves.length);

      // 白CPUが置ける場所がない場合
      if (validMoves.length === 0) {

        // 黒が置けるなら、白はパスして黒の番へ
        /*
          - 'B' = Black（黒）
          - 'W' = White（白）
        */

        if (checkHasValidMove(s__board, 'B')) {
          set__currentPlayer('B');
          set__message('白CPUはパス！黒の番です');
          return;
        }

        // 黒も置けない場合はゲーム終了
        set__isGameOver(true);

        const stoneCounts = countStones(s__board);

        if (stoneCounts.black > stoneCounts.white) {
          set__message('ゲーム終了！黒の勝ち！');
        } else if (stoneCounts.white > stoneCounts.black) {
          set__message('ゲーム終了！白の勝ち！');
        } else {
          set__message('ゲーム終了！引き分け！');
        }

        return;
      }

      // 置ける場所からランダムに選ぶ
      const randomIndex = Math.floor(
        Math.random() * validMoves.length,
      );

      const selectedMove = validMoves[randomIndex];

      // 白の石を置く
      const newBoard = placeStone(
        s__board,
        selectedMove.row,
        selectedMove.col,
        'W',
      );

      set__board(newBoard);

      // 黒が置けるか確認
      if (checkHasValidMove(newBoard, 'B')) {
        set__currentPlayer('B');
        set__message('黒の番です');
        return;
      }

      // 黒が置けず、白が続けて置ける場合
      if (checkHasValidMove(newBoard, 'W')) {
        set__message('黒はパス！白CPUが続けます');
        return;
      }

      // 両方とも置けない場合
      set__isGameOver(true);

      const stoneCounts = countStones(newBoard);

      if (stoneCounts.black > stoneCounts.white) {
        set__message('ゲーム終了！黒の勝ち！');
      } else if (stoneCounts.white > stoneCounts.black) {
        set__message('ゲーム終了！白の勝ち！');
      } else {
        set__message('ゲーム終了！引き分け！');
      }
    }, 500);

    // 画面更新時などにタイマーを解除
    return () => clearTimeout(timer);

  }, [s__board, s__currentPlayer, s__isGameOver]);

  // ========================================
  // 石を置く処理
  // ========================================

  const handleCellPress = (row: number, col: number) => {
    // ゲーム終了後は操作できない
    if (s__isGameOver) {
      return;
    }

    // 白CPUの番は人間が操作できない
    if (s__currentPlayer !== 'B') {
      return;
    }

    // 置けない場所なら何もしない
    if (!checkValidMove(s__board, row, col, s__currentPlayer)) {
      return;
    }

    // 石を置いて相手の石を裏返す
    const newBoard = placeStone(
      s__board,
      row,
      col,
      s__currentPlayer,
    );

    // 次のプレイヤー
    const nextPlayer: Player =
      s__currentPlayer === 'B' ? 'W' : 'B';

    // 次のプレイヤーが置ける場所を持っているか確認
    if (checkHasValidMove(newBoard, nextPlayer)) {
      set__board(newBoard);
      set__currentPlayer(nextPlayer);
      set__message(
        nextPlayer === 'B' ? '黒の番です' : '白の番です',
      );
      return;
    }

    // 次のプレイヤーが置けない場合、現在のプレイヤーを確認
    if (checkHasValidMove(newBoard, s__currentPlayer)) {
      set__board(newBoard);
      set__message(
        nextPlayer === 'B'
          ? '黒は置ける場所がありません。白の番です'
          : '白は置ける場所がありません。黒の番です',
      );
      return;
    }

    // 両方とも置けない場合はゲーム終了
    set__board(newBoard);
    set__isGameOver(true);

    const stoneCounts = countStones(newBoard);

    if (stoneCounts.black > stoneCounts.white) {
      set__message('ゲーム終了！黒の勝ち！');
    } else if (stoneCounts.white > stoneCounts.black) {
      set__message('ゲーム終了！白の勝ち！');
    } else {
      set__message('ゲーム終了！引き分け！');
    }
  };

  // ========================================
  // リプレイ処理
  // ========================================

  const handleReplay = () => {
    set__board(c__INITIAL_BOARD.map(line => [...line]));
    set__currentPlayer('B');
    set__message('黒の番です');
    set__isGameOver(false);
  };

  // ========================================
  // 石の数を取得
  // ========================================

  const stoneCounts = countStones(s__board);

  // ========================================
  // 画面表示
  // ========================================

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      <Text style={styles.title}>オセロ</Text>

      <Text style={styles.status}>
        {s__message}
      </Text>

      <Text style={styles.stoneCount}>
        黒：{stoneCounts.black}　白：{stoneCounts.white}
      </Text>

      {/* 盤面 */}
      <View style={styles.board}>
        {s__board.map((line, row) => (
          <View key={row} style={styles.row}>
            {line.map((cell, col) => (
              <Pressable
                key={`${row}-${col}`}
                style={styles.cell}
                onPress={() => handleCellPress(row, col)}
              >
                {cell !== null && (
                  <View
                    style={[
                      styles.stone,
                      cell === 'B'
                        ? styles.blackStone
                        : styles.whiteStone,
                    ]}
                  />
                )}
              </Pressable>
            ))}
          </View>
        ))}
      </View>

      {/* リプレイボタン */}
      <Pressable
        onPress={handleReplay}
        style={styles.replayButton}
      >
        <Text style={styles.replayButtonText}>
          もう一度遊ぶ
        </Text>
      </Pressable>
    </View>
  );
}

export default App;
