import { StyleSheet } from 'react-native';

// ========================================
// オセロ画面のデザイン
// ========================================

export const styles = StyleSheet.create({
  // 画面全体
  container: {
    flex: 1,
    backgroundColor: '#263B32',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },

  // タイトル
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#ffffff',
  },

  // 現在のプレイヤー表示
  status: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#ffffff',
  },

  // 盤面全体
  board: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: '#168044',
    borderWidth: 2,
    borderColor: '#222222',
  },

  // 横1列
  row: {
    flex: 1,
    flexDirection: 'row',
  },

  // 1マス
  cell: {
    flex: 1,
    borderWidth: 0.5,
    borderColor: '#222222',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // 石
  stone: {
    width: '80%',
    height: '80%',
    borderRadius: 999,
  },

  // 黒石
  blackStone: {
    backgroundColor: '#111111',
  },

  // 白石
  whiteStone: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#222222',
  },
  // 石の数
  stoneCount: {
    color: '#E8C75A',
    fontSize: 18,
    marginBottom: 16,
  },

  // リプレイボタン
  replayButton: {
    backgroundColor: '#333333',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    marginTop: 24,
  },

  // リプレイボタンの文字
  replayButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
  },
});