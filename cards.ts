export type Month = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
export type CardType = "hikari" | "tane" | "tanzaku" | "kasu";
export type TanzakuKind = "aka" | "ao" | "none";

export interface HanafudaCard {
  id: string;
  month: Month;
  name: string;
  type: CardType;
  tanzakuKind: TanzakuKind;
  isRain?: boolean;      // 柳（11月）の光・タネ・短冊判定用
  isSakeCup?: boolean;   // 菊に盃（9月）
  isInoshikacho?: boolean; // 萩に猪・紅葉に鹿・牡丹に蝶
}

export const ALL_CARDS: HanafudaCard[] = [
  // 1月 松
  { id: "01-1", month: 1, name: "松に鶴", type: "hikari", tanzakuKind: "none" },
  { id: "01-2", month: 1, name: "松に赤短", type: "tanzaku", tanzakuKind: "aka" },
  { id: "01-3", month: 1, name: "松のカス1", type: "kasu", tanzakuKind: "none" },
  { id: "01-4", month: 1, name: "松のカス2", type: "kasu", tanzakuKind: "none" },

  // 2月 梅
  { id: "02-1", month: 2, name: "梅に鶯", type: "tane", tanzakuKind: "none" },
  { id: "02-2", month: 2, name: "梅に赤短", type: "tanzaku", tanzakuKind: "aka" },
  { id: "02-3", month: 2, name: "梅のカス1", type: "kasu", tanzakuKind: "none" },
  { id: "02-4", month: 2, name: "梅のカス2", type: "kasu", tanzakuKind: "none" },

  // 3月 桜
  { id: "03-1", month: 3, name: "桜に幕", type: "hikari", tanzakuKind: "none" },
  { id: "03-2", month: 3, name: "桜に赤短", type: "tanzaku", tanzakuKind: "aka" },
  { id: "03-3", month: 3, name: "桜のカス1", type: "kasu", tanzakuKind: "none" },
  { id: "03-4", month: "03-4" as unknown as Month, name: "桜のカス2", type: "kasu", tanzakuKind: "none" } as HanafudaCard,

  // 4月 藤
  { id: "04-1", month: 4, name: "藤に不如帰", type: "tane", tanzakuKind: "none" },
  { id: "04-2", month: 4, name: "藤に短冊", type: "tanzaku", tanzakuKind: "none" },
  { id: "04-3", month: 4, name: "藤のカス1", type: "kasu", tanzakuKind: "none" },
  { id: "04-4", month: 4, name: "藤のカス2", type: "kasu", tanzakuKind: "none" },

  // 5月 菖蒲
  { id: "05-1", month: 5, name: "菖蒲に八橋", type: "tane", tanzakuKind: "none" },
  { id: "05-2", month: 5, name: "菖蒲に短冊", type: "tanzaku", tanzakuKind: "none" },
  { id: "05-3", month: 5, name: "菖蒲のカス1", type: "kasu", tanzakuKind: "none" },
  { id: "05-4", month: 5, name: "菖蒲のカス2", type: "kasu", tanzakuKind: "none" },

  // 6月 牡丹
  { id: "06-1", month: 6, name: "牡丹に蝶", type: "tane", tanzakuKind: "none", isInoshikacho: true },
  { id: "06-2", month: 6, name: "牡丹に青短", type: "tanzaku", tanzakuKind: "ao" },
  { id: "06-3", month: 6, name: "牡丹のカス1", type: "kasu", tanzakuKind: "none" },
  { id: "06-4", month: 6, name: "牡丹のカス2", type: "kasu", tanzakuKind: "none" },

  // 7月 萩
  { id: "07-1", month: 7, name: "萩に猪", type: "tane", tanzakuKind: "none", isInoshikacho: true },
  { id: "07-2", month: 7, name: "萩に短冊", type: "tanzaku", tanzakuKind: "none" },
  { id: "07-3", month: 7, name: "萩のカス1", type: "kasu", tanzakuKind: "none" },
  { id: "07-4", month: 7, name: "萩のカス2", type: "kasu", tanzakuKind: "none" },

  // 8月 ススキ
  { id: "08-1", month: 8, name: "芒に月", type: "hikari", tanzakuKind: "none" },
  { id: "08-2", month: 8, name: "芒に雁", type: "tane", tanzakuKind: "none" },
  { id: "08-3", month: 8, name: "芒のカス1", type: "kasu", tanzakuKind: "none" },
  { id: "08-4", month: 8, name: "芒のカス2", type: "kasu", tanzakuKind: "none" },

  // 9月 菊
  { id: "09-1", month: 9, name: "菊に盃", type: "tane", tanzakuKind: "none", isSakeCup: true },
  { id: "09-2", month: 9, name: "菊に青短", type: "tanzaku", tanzakuKind: "ao" },
  { id: "09-3", month: 9, name: "菊のカス1", type: "kasu", tanzakuKind: "none" },
  { id: "09-4", month: 9, name: "菊のカス2", type: "kasu", tanzakuKind: "none" },

  // 10月 紅葉
  { id: "10-1", month: 10, name: "紅葉に鹿", type: "tane", tanzakuKind: "none", isInoshikacho: true },
  { id: "10-2", month: 10, name: "紅葉に青短", type: "tanzaku", tanzakuKind: "ao" },
  { id: "10-3", month: 10, name: "紅葉のカス1", type: "kasu", tanzakuKind: "none" },
  { id: "10-4", month: 10, name: "紅葉のカス2", type: "kasu", tanzakuKind: "none" },

  // 11月 柳
  { id: "11-1", month: 11, name: "柳に小野道風", type: "hikari", tanzakuKind: "none", isRain: true },
  { id: "11-2", month: 11, name: "柳に燕", type: "tane", tanzakuKind: "none", isRain: true },
  { id: "11-3", month: 11, name: "柳に短冊", type: "tanzaku", tanzakuKind: "none", isRain: true },
  { id: "11-4", month: 11, name: "柳のカス（雷）", type: "kasu", tanzakuKind: "none", isRain: true },

  // 12月 桐
  { id: "12-1", month: 12, name: "桐に鳳凰", type: "hikari", tanzakuKind: "none" },
  { id: "12-2", month: 12, name: "桐のカス1", type: "kasu", tanzakuKind: "none" },
  { id: "12-3", month: 12, name: "桐のカス2", type: "kasu", tanzakuKind: "none" },
  { id: "12-4", month: 12, name: "桐のカス3", type: "kasu", tanzakuKind: "none" },
];

// 03-4 の month を 3 に正規化
ALL_CARDS[11].month = 3;
