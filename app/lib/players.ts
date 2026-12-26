/** タイトル画面に出す情報。パスキーは入れない */
export type Player = {
  id: string;
  name: string;
  /** アイコンにする都道府県のコード */
  avatar: number;
  /** 1〜6年生 */
  grade: number;
  /** おうちの人がリセットした直後は false。次に遊ぶときに新しく決める */
  hasPasskey: boolean;
  /** 見つけた都道府県の数 */
  collected: number;
};

/** 北海道・群馬県・沖縄県。アイコン1つが1人ぶんの登録になる */
export const AVATARS = [1, 10, 47];
export const MAX_NAME_LENGTH = 8;
export const GRADES = [1, 2, 3, 4, 5, 6];
export const PASSKEY_PATTERN = /^[0-9]{4}$/;
