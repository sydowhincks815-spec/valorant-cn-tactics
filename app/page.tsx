const maps = [
  {
    name: "Ascent",
    desc: "中路控制与资源交换核心地图",
    attack: "默认控中 → 双侧施压 → 后期爆弹",
    defense: "前期信息侦察，后期快速回防",
    comp: ["Jett", "KAY/O", "Omen", "Killjoy", "Sova"],
    team: "EDG",
  },
  {
    name: "Haven",
    desc: "三包点信息博弈地图",
    attack: "1-3-1 默认拉扯，压缩防守轮转",
    defense: "重视中路信息与快速补防",
    comp: ["Jett", "Breach", "Omen", "Cypher", "Sova"],
    team: "XLG",
  },
  {
    name: "Split",
    desc: "高低差与烟位协同地图",
    attack: "中路压力 + 双向夹击",
    defense: "重视管道、B heaven 与 A heaven 控制",
    comp: ["Raze", "Omen", "Viper", "Cypher", "Skye"],
    team: "AG",
  },
  {
    name: "Lotus",
    desc: "转点与假打频繁地图",
    attack: "默认拉满地图控制，制造防守误判",
    defense: "强调信息前顶与快速补防",
    comp: ["Raze", "Fade", "Omen", "Viper", "Killjoy"],
    team: "JDG",
  },
  {
    name: "Icebox",
    desc: "垂直空间与后点残局地图",
    attack: "利用高低差切割点内防守",
    defense: "重视后点拖延与回防技能保留",
    comp: ["Jett", "Sova", "Viper", "Killjoy", "KAY/O"],
    team: "EDG",
  },
  {
    name: "Breeze",
    desc: "大范围长枪线与边路控制地图",
    attack: "长线控图，慢压弱侧",
    defense: "防侧翼与中路信息非常关键",
    comp: ["Jett", "Sova", "Viper", "Cypher", "KAY/O"],
    team: "XLG",
  },
];

const teams = [
  {
    name: "EDG",
    style: "中期变化快 · 中路施压强 · 信息运营成熟",
    best: "Ascent",
    winrate: "71%",
    detail: "默认节奏稳定，擅长中后期转点和资源交换。",
  },
  {
    name: "XLG",
    style: "默认细腻 · 团队同步高 · 控图意识强",
    best: "Haven",
    winrate: "69%",
    detail: "偏向慢节奏运营，通过信息差寻找进攻窗口。",
  },
  {
    name: "AG",
    style: "高压推进 · 强硬前顶 · 个人能力突出",
    best: "Split",
    winrate: "66%",
    detail: "喜欢前期争夺关键区域，用压迫打乱对手默认。",
  },
  {
    name: "JDG",
    style: "假转点多 · 变速强 · 中后期运营灵活",
    best: "Lotus",
    winrate: "64%",
    detail: "擅长制造防守误判，通过转点拉扯赢下回合。",
  },
];

const reviews = [
  {
    title: "EDG vs XLG · Ascent",
    score: "13 : 11",
    key: "第 7 回合开始，EDG 明显提高了中路施压频率。",
    detail:
      "连续默认 mid control 后，EDG 通过假转点拉扯防守阵型，最终完成经济翻盘。",
  },
  {
    title: "AG vs JDG · Split",
    score: "13 : 9",
    key: "AG 暂停后开始双人前顶 mid，打断 JDG 默认节奏。",
    detail:
      "JDG 无法稳定获取中路信息，导致后续防守频繁失位，A/B 两点回防质量下降。",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl font-black tracking-tight">CN VCT 战术库</h1>
            <p className="mt-1 text-sm text-zinc-400">
              地图 · 阵容 · 默认 · 暂停调整 · 职业复盘
            </p>
          </div>

          <nav className="hidden gap-6 text-sm text-zinc-300 md:flex">
            <a href="#maps" className="transition hover:text-white">
              地图数据库
            </a>
            <a href="#teams" className="transition hover:text-white">
              战队数据库
            </a>
            <a href="#reviews" className="transition hover:text-white">
              比赛复盘
            </a>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm text-red-300">
              VCT CN 2026 战术数据库
            </div>

            <h2 className="text-5xl font-black leading-tight tracking-tight">
              把职业队的复杂战术
              <span className="block text-red-500">翻译给普通玩家</span>
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-400">
              专注 CN 赛区，解析职业队默认控图、爆弹 timing、暂停调整与地图运营逻辑。
              让玩家在进入地图前 30 秒，就知道这张图该怎么打。
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#maps"
                className="rounded-2xl bg-red-500 px-6 py-3 font-semibold transition hover:bg-red-400"
              >
                查看地图数据库
              </a>

              <a
                href="#reviews"
                className="rounded-2xl border border-zinc-700 px-6 py-3 transition hover:border-zinc-500"
              >
                查看职业复盘
              </a>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {teams.map((team) => (
              <div
                key={team.name}
                className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold">{team.name}</h3>
                  <span className="text-sm text-green-400">{team.winrate}</span>
                </div>

                <p className="mt-4 text-sm leading-6 text-zinc-400">
                  {team.style}
                </p>

                <div className="mt-6 rounded-2xl bg-zinc-800/60 p-4">
                  <p className="text-xs uppercase tracking-widest text-zinc-500">
                    最强地图
                  </p>
                  <p className="mt-1 text-xl font-semibold">{team.best}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="maps" className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-red-400">
              Maps Database
            </p>
            <h2 className="mt-2 text-4xl font-black">当前版本图池</h2>
          </div>

          <p className="hidden max-w-md text-right text-zinc-500 md:block">
            按职业赛场思路整理默认、阵容、控图与暂停后调整。
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {maps.map((map) => (
            <article
              key={map.name}
              className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900"
            >
              <div className="p-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h3 className="text-3xl font-bold">{map.name}</h3>
                    <p className="mt-2 text-zinc-400">{map.desc}</p>
                  </div>

                  <div className="w-fit rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm text-red-300">
                    推荐参考：{map.team}
                  </div>
                </div>

                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl bg-zinc-800/50 p-5">
                    <p className="text-xs uppercase tracking-widest text-zinc-500">
                      进攻思路
                    </p>
                    <p className="mt-3 leading-7 text-zinc-100">{map.attack}</p>
                  </div>

                  <div className="rounded-2xl bg-zinc-800/50 p-5">
                    <p className="text-xs uppercase tracking-widest text-zinc-500">
                      防守重点
                    </p>
                    <p className="mt-3 leading-7 text-zinc-100">{map.defense}</p>
                  </div>
                </div>

                <div className="mt-8">
                  <p className="mb-4 text-xs uppercase tracking-widest text-zinc-500">
                    当前版本推荐阵容
                  </p>

                  <div className="flex flex-wrap gap-3">
                    {map.comp.map((agent) => (
                      <span
                        key={agent}
                        className="rounded-full border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm"
                      >
                        {agent}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-10 rounded-2xl border border-zinc-800 bg-black/30 p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <h4 className="text-xl font-bold">默认控图时间轴</h4>
                    <span className="text-xs text-zinc-500">职业标准开局</span>
                  </div>

                  <div className="space-y-4 text-sm text-zinc-300">
                    <div className="flex gap-4">
                      <span className="text-red-400">00:00</span>
                      <p>侦察技能获取关键区域信息。</p>
                    </div>

                    <div className="flex gap-4">
                      <span className="text-red-400">00:08</span>
                      <p>烟位封锁主要枪线，避免无效掉人。</p>
                    </div>

                    <div className="flex gap-4">
                      <span className="text-red-400">00:15</span>
                      <p>默认拉开，观察防守资源分布。</p>
                    </div>

                    <div className="flex gap-4">
                      <span className="text-red-400">00:25</span>
                      <p>根据防守信息决定爆点、转点或重新控图。</p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="teams" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-red-400">
            Teams Analysis
          </p>
          <h2 className="mt-2 text-4xl font-black">CN 战队数据库</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {teams.map((team) => (
            <article
              key={team.name}
              className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-3xl font-bold">{team.name}</h3>
                <div className="rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 text-sm text-green-300">
                  胜率 {team.winrate}
                </div>
              </div>

              <p className="mt-5 leading-7 text-zinc-400">{team.style}</p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-zinc-800/50 p-5">
                  <p className="text-xs uppercase tracking-widest text-zinc-500">
                    最强地图
                  </p>
                  <p className="mt-2 text-2xl font-semibold">{team.best}</p>
                </div>

                <div className="rounded-2xl bg-zinc-800/50 p-5">
                  <p className="text-xs uppercase tracking-widest text-zinc-500">
                    战术特点
                  </p>
                  <p className="mt-2 text-zinc-100">{team.detail}</p>
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-zinc-800 bg-black/30 p-6">
                <h4 className="mb-5 text-xl font-bold">暂停后调整</h4>

                <ul className="space-y-4 text-zinc-300">
                  <li>• 增加中路施压频率。</li>
                  <li>• 更偏向 fake rotate，诱导对手提前补防。</li>
                  <li>• 双烟同步爆弹，提高进点成功率。</li>
                  <li>• 防守回合开始主动前顶获取信息。</li>
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="reviews" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-red-400">
            Match Reviews
          </p>
          <h2 className="mt-2 text-4xl font-black">比赛复盘</h2>
        </div>

        <div className="space-y-6">
          {reviews.map((review) => (
            <article
              key={review.title}
              className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-3xl font-bold">{review.title}</h3>
                  <p className="mt-2 text-zinc-500">比分：{review.score}</p>
                </div>

                <button className="rounded-2xl border border-zinc-700 px-5 py-3 text-sm transition hover:border-zinc-500">
                  查看完整复盘
                </button>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl bg-zinc-800/40 p-6">
                  <p className="text-xs uppercase tracking-widest text-zinc-500">
                    比赛转折点
                  </p>

                  <p className="mt-4 text-lg leading-8 text-zinc-100">
                    {review.key}
                  </p>
                </div>

                <div className="rounded-2xl bg-zinc-800/40 p-6">
                  <p className="text-xs uppercase tracking-widest text-zinc-500">
                    战术分析
                  </p>

                  <p className="mt-4 leading-8 text-zinc-300">
                    {review.detail}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="mt-20 border-t border-zinc-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-10 md:flex-row">
          <div>
            <h3 className="text-2xl font-bold">CN VCT 战术库</h3>
            <p className="mt-2 text-sm text-zinc-500">
              职业战术翻译器 · 让普通玩家真正理解比赛
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {["Ascent", "Haven", "Split", "Lotus", "Icebox", "Breeze"].map(
              (item) => (
                <span
                  key={item}
                  className="rounded-full border border-zinc-700 px-4 py-2 text-sm text-zinc-300"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      </footer>
    </main>
  );
}