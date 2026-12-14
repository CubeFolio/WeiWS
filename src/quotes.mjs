export const quotes = [
  ["上场，", "就全力以赴。", "Step up and give it your all."],
  ["看准，", "再出手。", "See your move, then make it."],
  ["失误了，", "下一把见。", "Missed a move? Go again."],
  ["慢一点，", "更稳一点。", "Slow down. Find your rhythm."],
  ["倒计时，", "深呼吸。", "Breathe before the clock starts."],
  ["每一练，", "都算数。", "Every practice counts."],
  ["敢上场，", "就进了一步。", "Showing up is a step forward."],
  ["好对手，", "让你更强。", "A good rival makes you better."],
  ["输了，", "也能学一招。", "You can learn a move from a loss."],
  ["起跑线，", "不是终点。", "The starting line isn't the finish."],
  ["不比别人，", "比昨天的你。", "Compete with who you were yesterday."],
  ["有压力，", "也能稳住。", "Stay steady under pressure."],
  ["好成绩，", "从练习开始。", "Great results start in practice."],
  ["手要快，", "心要稳。", "Quick hands, a calm mind."],
  ["哨声响，", "专注当下。", "When the whistle blows, be present."],
  ["差一点，", "就再试一次。", "Almost there? Give it one more try."],
  ["轮到你，", "照常发挥。", "Your turn. Trust what you practiced."],
  ["落后时，", "先追一分。", "Behind? Win the next point."],
  ["领先时，", "打好下一分。", "Ahead? Play the next point well."],
  ["赛场上，", "也为对手喝彩。", "Cheer for your rivals, too."],
  ["卡住了，", "换个角度。", "Stuck? Try a different angle."],
  ["计时前，", "先想第一步。", "See your first move before you start."],
  ["破纪录，", "先破自己的。", "Make your own record the one to beat."],
  ["别赶，", "找到节奏。", "Don't rush. Find your rhythm."],
  ["够不着，", "就再跳一次。", "Can't reach it yet? Jump again."],
  ["一圈圈，", "跑出耐力。", "Build endurance one lap at a time."],
  ["没热好，", "就先热身。", "Give yourself time to warm up."],
  ["练累了，", "就歇一歇。", "Rest is part of training."],
  ["接到球，", "记得看队友。", "Got the ball? Look for your team."],
  ["会摔倒，", "也会再起身。", "Falls happen. Get back up."],
  ["比分外，", "还有进步。", "The score isn't the only progress."],
  ["手心出汗，", "也能上场。", "Sweaty palms? You can still play."],
  ["终点前，", "跑完这一步。", "Finish the step you're on."],
  ["练会一招，", "再学一招。", "Learn one move, then the next."],
  ["比完了，", "握个手。", "After the match, shake hands."],
];

const dayMs = 86_400_000;
const firstDay = Date.UTC(2026, 10, 28) / dayMs;
const shanghaiDay = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit",
});

export function quoteDay(date = new Date()) {
  const parts = Object.fromEntries(shanghaiDay.formatToParts(date).map(({ type, value }) => [type, value]));
  return Date.UTC(+parts.year, +parts.month - 1, +parts.day) / dayMs;
}

export function quoteIndex(date = new Date()) {
  const index = (quoteDay(date) - firstDay) % quotes.length;
  return (index + quotes.length) % quotes.length;
}

export function msUntilQuoteDay(date = new Date()) {
  // At present Shanghai uses UTC+08:00 year-round. Use the formatted
  // calendar day above so the reader's own time zone never affects the index.
  return (quoteDay(date) + 1) * dayMs - 8 * 3_600_000 - date.getTime();
}
