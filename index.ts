import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { ALL_CARDS, HanafudaCard } from "./cards";
import { evaluateYaku } from "./yaku";

function printCardCatalog(): void {
  console.log("=== 札ID一覧（カンマ区切りで入力） ===");
  for (let m = 1; m <= 12; m++) {
    const monthCards = ALL_CARDS.filter((c) => c.month === m)
      .map((c) => `${c.id}:${c.name}`)
      .join(" / ");
    console.log(`${String(m).padStart(2, " ")}月: ${monthCards}`);
  }
  console.log("========================================");
}

function renderResult(selected: HanafudaCard[], doubleAtSevenOrMore: boolean): void {
  const res = evaluateYaku(selected, { doubleAtSevenOrMore });

  console.log("\n--- 獲得札 ---");
  console.log(selected.map((c) => `[${c.id}] ${c.name}`).join(", ") || "なし");

  console.log("\n--- 役判定結果 ---");
  if (res.yakuList.length === 0) {
    console.log("成立した役はありません（0文）。");
    return;
  }

  for (const y of res.yakuList) {
    const detail =
      y.extraMon > 0 ? `基本${y.baseMon}文 + 追加${y.extraMon}文` : `基本${y.baseMon}文`;
    console.log(`・${y.name}: ${y.totalMon}文 (${detail})`);
  }

  console.log("------------------------");
  console.log(`小計: ${res.rawMon}文`);
  if (res.doubled) {
    console.log("★ 7文以上のため文数2倍ルール適用！");
  }
  console.log(`合計: ${res.finalMon}文`);
}

async function runInteractive(): Promise<void> {
  const rl = readline.createInterface({ input, output });
  let doubleAtSevenOrMore = true;

  printCardCatalog();
  console.log("コマンド: 札ID列 (例: 01-2,02-2,03-2) | 'list' で一覧 | 'rule' で7文2倍切替 | 'exit' で終了\n");

  while (true) {
    const modeLabel = doubleAtSevenOrMore ? "7文2倍:ON" : "7文2倍:OFF";
    const line = (await rl.question(`[${modeLabel}] 札IDを入力 > `)).trim();

    if (!line) continue;
    if (line === "exit" || line === "quit") break;
    if (line === "list") {
      printCardCatalog();
      continue;
    }
    if (line === "rule") {
      doubleAtSevenOrMore = !doubleAtSevenOrMore;
      console.log(`7文以上2倍ルールを ${doubleAtSevenOrMore ? "ON" : "OFF"} に変更しました。\n`);
      continue;
    }

    const ids = line
      .split(/[,\s]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const uniqueIds = Array.from(new Set(ids));
    const cardMap = new Map(ALL_CARDS.map((c) => [c.id, c]));
    const unknownIds = uniqueIds.filter((id) => !cardMap.has(id));

    if (unknownIds.length > 0) {
      console.log(`不明な札IDがあります: ${unknownIds.join(", ")}\n`);
      continue;
    }

    const selected = uniqueIds.map((id) => cardMap.get(id)!);
    renderResult(selected, doubleAtSevenOrMore);
    console.log("");
  }

  rl.close();
}

function runSample(): void {
  const sampleIds = ["01-1", "03-1", "08-1", "09-1"]; // 三光(5) + 月見で一杯(3) + 花見で一杯(3) = 11文 -> 2倍で22文
  const selected = ALL_CARDS.filter((c) => sampleIds.includes(c.id));
  console.log("=== サンプル判定 ===");
  renderResult(selected, true);
}

if (process.argv.includes("--sample")) {
  runSample();
} else {
  runInteractive();
}
