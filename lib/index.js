import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "象棋开局";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "chess_open",
    description: "象棋开局：按参数返回棋类学习方案。",
    parameters: {"style":{"type":"string","description":"象棋风格（新手/稳健型/攻击型/冷门型/对抗屏风马），默认新手"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const style = a.style || "新手";
  const rows = {
    "新手": { open: "炮二平五（中炮）+ 马八进七", idea: "中炮抢中卒，双马护中兵", tip: "开局三原则：快出大子、占好位、勿送子" },
    "稳健型": { open: "相三进五（飞相局）+ 仙人指路", idea: "先固后攻，稳中求胜", tip: "适合后手防守反击" },
    "攻击型": { open: "炮二平五 急进中兵 或 中炮巡河车", idea: "中炮+巡河车控制河界", tip: "攻型开局要算准，防反击" },
    "冷门型": { open: "兵七进一（仙人指路转列炮）", idea: "试探对手，灵活转换", tip: "仙人指路是万金油开局" },
    "对抗屏风马": { open: "中炮对屏风马，车九进一（横车）", idea: "横车占肋，灵活调度", tip: "屏风马是最强后手防御" },
  };
  const r = rows[style] || rows["新手"];
  return { output: { style, open: r.open, idea: r.idea, tip: r.tip, note: "开局铁律：一子一着、大子出动、别重复走子；中炮对屏风马是最经典体系。" } };
})(args),
  }));
}

export { apply, inject, name };
