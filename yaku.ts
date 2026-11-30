import { HanafudaCard } from "./cards";

export interface YakuHit {
  name: string;
  baseMon: number;
  extraMon: number;
  totalMon: number;
}

export interface ScoreResult {
  yakuList: YakuHit[];
  rawMon: number;       // 2倍適用前の合計文数
  doubled: boolean;     // 7文以上による2倍が適用されたか
  finalMon: number;     // 最終文数
}

export interface ScoreOptions {
  doubleAtSevenOrMore?: boolean; // 7文以上で2倍（デフォルト: true）
}

export function evaluateYaku(
  captured: HanafudaCard[],
  options: ScoreOptions = {}
): ScoreResult {
  const doubleAtSevenOrMore = options.doubleAtSevenOrMore ?? true;
  const yakuList: YakuHit[] = [];

  const hikariCards = captured.filter((c) => c.type === "hikari");
  const rainHikari = hikariCards.some((c) => c.isRain);

  // 1. 光系（排他）
  if (hikariCards.length === 5) {
    yakuList.push({ name: "五光", baseMon: 10, extraMon: 0, totalMon: 10 });
  } else if (hikariCards.length === 4) {
    if (rainHikari) {
      yakuList.push({ name: "雨四光", baseMon: 7, extraMon: 0, totalMon: 7 });
    } else {
      yakuList.push({ name: "四光", baseMon: 8, extraMon: 0, totalMon: 8 });
    }
  } else if (hikariCards.length === 3 && !rainHikari) {
    yakuList.push({ name: "三光", baseMon: 5, extraMon: 0, totalMon: 5 });
  }

  // 2. 花見で一杯 / 月見で一杯
  const hasSakeCup = captured.some((c) => c.isSakeCup);
  const hasSakuraMaku = captured.some((c) => c.id === "03-1");
  const hasSusukiTsuki = captured.some((c) => c.id === "08-1");

  if (hasSakeCup && hasSakuraMaku) {
    yakuList.push({ name: "花見で一杯", baseMon: 3, extraMon: 0, totalMon: 3 });
  }
  if (hasSakeCup && hasSusukiTsuki) {
    yakuList.push({ name: "月見で一杯", baseMon: 3, extraMon: 0, totalMon: 3 });
  }

  // 3. 猪鹿蝶
  const inoshikachoCards = captured.filter((c) => c.isInoshikacho);
  if (inoshikachoCards.length === 3) {
    const extra = Math.max(0, inoshikachoCards.length - 3);
    yakuList.push({
      name: "猪鹿蝶",
      baseMon: 5,
      extraMon: extra,
      totalMon: 5 + extra,
    });
  }

  // 4. 赤短・青短
  const akaCards = captured.filter((c) => c.tanzakuKind === "aka");
  if (akaCards.length >= 3) {
    const extra = akaCards.length - 3;
    yakuList.push({
      name: "赤短",
      baseMon: 5,
      extraMon: extra,
      totalMon: 5 + extra,
    });
  }

  const aoCards = captured.filter((c) => c.tanzakuKind === "ao");
  if (aoCards.length >= 3) {
    const extra = aoCards.length - 3;
    yakuList.push({
      name: "青短",
      baseMon: 5,
      extraMon: extra,
      totalMon: 5 + extra,
    });
  }

  // 5. タン（短冊5枚以上）
  const tanzakuCards = captured.filter((c) => c.type === "tanzaku");
  if (tanzakuCards.length >= 5) {
    const extra = tanzakuCards.length - 5;
    yakuList.push({
      name: "タン",
      baseMon: 1,
      extraMon: extra,
      totalMon: 1 + extra,
    });
  }

  // 6. タネ（タネ5枚以上）
  const taneCards = captured.filter((c) => c.type === "tane");
  if (taneCards.length >= 5) {
    const extra = taneCards.length - 5;
    yakuList.push({
      name: "タネ",
      baseMon: 1,
      extraMon: extra,
      totalMon: 1 + extra,
    });
  }

  // 7. カス（カス10枚以上）
  const kasuCards = captured.filter((c) => c.type === "kasu");
  if (kasuCards.length >= 10) {
    const extra = kasuCards.length - 10;
    yakuList.push({
      name: "カス",
      baseMon: 1,
      extraMon: extra,
      totalMon: 1 + extra,
    });
  }

  const rawMon = yakuList.reduce((sum, y) => sum + y.totalMon, 0);
  const doubled = doubleAtSevenOrMore && rawMon >= 7;
  const finalMon = doubled ? rawMon * 2 : rawMon;

  return {
    yakuList,
    rawMon,
    doubled,
    finalMon,
  };
}
