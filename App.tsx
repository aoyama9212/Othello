// ========================================
// React本体の機能（Hooks）
// useEffect、useStateを使用する
// ========================================
import { useEffect, useState, useRef } from 'react';

// ========================================
// React Nativeのコンポーネント
// スマホ画面を作る（View、Textなど）
// ========================================
import {
  Pressable,
  StatusBar,
  Text,
  View,
} from 'react-native';

// ========================================
// 自分で作ったconfig.tsから読み込む
// 型・定数
// ========================================
import {
  c__INITIAL_BOARD, // 定数
  c__test1,          // test 定数
  c__test2,          // test 定数
  type Board,        // 型
  type Player,       // 型
  type Aoyama,       // 型
} from './config';

// ========================================
// 自分で作ったfunctions.tsから読み込む
// 関数
// ========================================
import {
  checkValidMove,
  placeStone,
  checkHasValidMove,
  countStones,
} from './functions';
//------------------------------------------------------------
import { styles } from './styles';

// ========================================
// オセロの司令塔
// ========================================

function App() {


          // 分割代入テスト ------------------------------------------
          const array = [
            [10, 20],
            [30, 40],
          ];

          let i = 0;
          let c = 0;
          let d = 0;
          for (const [a, b] of array) {
            console.log(i);
            console.log('配列のテスト');
            c = a;
            d = b;
            i++;
          }
          console.log('forの外');
          console.log(c);
          console.log(d);
          // ------------------------------------------------------



  useEffect(() => {
    console.log('1 →', c__test2);

    // testName - 定数名
    // Aoyama - 型
    // 'aoyama' - 代入する値
    const testName: Aoyama = 'aoyama';

    console.log('2 →', testName);
  }, []);


        const test = [
          [1, 2, 3],
          [4, 5, 6],
        ];

        for (const [a, b, c] of test){

          console.log('a → ' + a); // 1,4
          console.log('b → ' + b); // 2,5
          console.log('c → ' + c); // 3,6

        }

        //console.log('array1 → ' + test);

        // --------------------------------------------------------
        // line → 1行取得
        // [...line] → その1行の中身を使って、新しい配列を作る
        // 最後の行まで繰り返す
        const copied = test.map(line => [...line]);
        // --------------------------------------------------------

        //console.log('array2 → ' + copied);
        // array1 → 1,2,3,4,5,6
        //array2 → 1,2,3,4,5,6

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

  /*
    console.log(c__INITIAL_BOARD);
  */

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

  useEffect(() => {
    console.log('3→', s__currentPlayer);
  }, []);

  // メッセージ
  const [s__message, set__message] = useState('黒の番です');

  // ゲーム終了判定
  const [s__isGameOver, set__isGameOver] = useState(false);

  // ========================================
  // 白CPUの自動操作
  // ========================================

  useEffect(() => {

    if (s__currentPlayer === 'W'){
      console.log('現在のプレイヤー白だよ');
    }else{
      console.log('現在のプレイヤー黒だよ');
    }

    // currentPlayer = 現在のプレイヤー

    // s__currentPlayer / 現在のプレイヤーが 'B' である
    // または
    // s__isGameOver / ゲームが終了している

    // 黒の番、またはゲーム終了なら何もしない
    if (s__currentPlayer === 'B' || s__isGameOver) {
      return;
    }
    // ここから下は白の番、かつ、ゲームオーバーでない場合の処理


    // CPU = コンピュータ
    // 少し待ってからCPUが石を置く
    //  }, 500); = 0.5秒後に実行
    const timer = setTimeout(() => {
      /*
        - y：Y座標
        - x：X座標
        - number：数値

        配列の中に次のようなオブジェクトを入れるという意味
        (例)
            [
              { y: 2, x: 3 },
              { y: 4, x: 5 },
            ]
      */

      // 最後の {hoge: number;}[] の [] は「この型の配列ですよ」
      //
      // 毎回空の配列を作る（前回のデータは引き継がない）
      const validMoves: { y: number; x: number }[] = [];

      //console.log('validMoves1 →', validMoves);
   
     /*
        この時点では、まだ下の for 文が実行されていないので、表示結果は [] になる。

        その後、for 文で push() していく。
      */

      // 置ける場所をすべて探す
      for (let y = 0; y < 8; y++) { // Y座標
        // 1回目のループ = 0行目
        // 2回目のループ = 1行目
        // 3回目のループ = 2行目
        // ...
        // 8回目のループ = 7行目

        for (let x = 0; x < 8; x++) { // X座標
          // 1回目のループ = 0列目
          // 2回目のループ = 1列目
          // 3回目のループ = 2列目
          // ...
          // 8回目のループ = 7列目

          // 現在のマスに白が置けるか確認
          if (checkValidMove(s__board, y, x, 'W')) {

            // 置ける場所を配列に追加
            validMoves.push({ y, x });

            console.log(`白が置ける → y:${y}, x:${x}`);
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
        selectedMove.y,
        selectedMove.x,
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

  }, [s__board, s__currentPlayer, s__isGameOver]); // 監視対象のstate（依存配列）

  // ========================================
  // 石を置く処理
  // ========================================

  /*
      <Pressable
        onPress={() => handleCellPress(y, x)}
        </Pressable> マスごとにあるボタン
  */
  const handleCellPress = (y: number, x: number) => {
    // ゲーム終了後は操作できない
    if (s__isGameOver) {
      return;
    }
    // 白CPUの番は終了
    if (s__currentPlayer === 'W') {
      return;
    }
    //---ここから下は黒の番の時の処理----------

    // 黒の番でcheckValidMove(確認係)を実行
    // - 置けない場所なら何もしない
    if (!checkValidMove(s__board, y, x, 'B')) {
      return;
    }
    //------------------------------------------------------------
    // 今タップしたマスに石を置けるときだけ、↓↓↓↓↓↓の処理を実行

    // placeStoneは実行係
    // 石を置いて相手の石を裏返す
    const newBoard = placeStone(
      s__board,
      y,
      x,
      s__currentPlayer, // 現在のPlayer (W または B)
    );







    
    // 次のプレイヤー
    // const nextPlayer: Player =
    // カレントプレイヤー / 現在のプレイヤー（今の番の人）は黒？白？
    // s__currentPlayer === 'B' ? 'W' : 'B';



    // --------------------------------------------------------------------

    // 相手プレイヤーを入れる変数
    // 型を定義した変数
    // B か W か 初期値の空 が入れれる
    let nextPlayer: Player | '初期値の空' = '初期値の空';

    // 現在のプレイヤーは黒？
    if (s__currentPlayer === 'B') {
      // 黒なら相手は白
      nextPlayer = 'W';
    } else {
      // 白なら相手は黒
      nextPlayer = 'B';
    }

    // --------------------------------------------------------------------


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



// レンダリングの回数を数える。
// stateに保存すると、変更のたびに再レンダリングが発生して無限ループになる。
// useRefに保存する。
const renderCount = useRef(0);

// レンダリングのたびに1増やす
renderCount.current++;

console.log(renderCount.current + '回目のレンダリングです');
console.log('-----------------------------');
console.log('現在のs__board');
console.log(s__board);
console.log('-----------------------------');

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




        {/* これで1マス ---------------------------------------------------------       
            - line：現在取り出したY座標の行の配列
            - y：Y座標
        */}


{ /*--------------------------------------------------------------------------------------------------*/ }
{ /*--------------------------------------------------------------------------------------------------*/ }
        {s__board.map((line, y) => (　// Y座標
          <View key={y} style={styles.row}>

            {/* ---------------------------------------------------------       
                - line：現在取り出したY座標の行の配列
                - x：X座標
            */}
            {line.map((cell, x) => ( // X座標
              <Pressable
                key={`${y}-${x}`}
                style={styles.cell}
                onPress={() => handleCellPress(y, x)}
              >
{ /*--------------------------------------------------------------------------------------------------*/ }
{ /*--------------------------------------------------------------------------------------------------*/ }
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
        {/* これで1マス --------------------------------------------------------- */}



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