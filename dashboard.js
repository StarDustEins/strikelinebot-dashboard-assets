(() => {
"use strict";
if (window.StrikeDashboardStarted) return;
window.StrikeDashboardStarted = true;

/* locale.js */
// Use the Chinese fallback markup as translation keys. Never translate snapshot names.
(() => {
  "use strict";
  const messages = {
    "Elysion's Predict · 策略看板": [
      "Elysion's Predict · Dashboard",
      "Elysion's Predict · 戦略ボード",
    ],
    "Elysion's Polymarket · 策略看板": [
      "Elysion's Polymarket · Dashboard",
      "Elysion's Polymarket · 戦略ボード",
    ],
    "Predict.fun 推广链接，在新标签页打开": [
      "Predict.fun referral link, opens in a new tab",
      "Predict.fun 紹介リンク（新しいタブで開く）",
    ],
    "Polymarket 推广链接，在新标签页打开": [
      "Polymarket referral link, opens in a new tab",
      "Polymarket 紹介リンク（新しいタブで開く）",
    ],
    深渊水母: ["Abyss jelly", "深淵クラゲ"],
    赤焰翼龙: ["Ember drake", "炎の飛竜"],
    虚空魔眼: ["Void eye", "虚空の魔眼"],
    霜晶巨像: ["Frost giant", "氷晶の巨像"],
    选择策略: ["Choose a strategy", "戦略を選択"],
    投票与捐赠: ["Vote & donate", "投票と寄付"],
    本小时投票: ["Vote this hour", "今の時間帯の投票"],
    "每个网络地址每小时一票，投票无需捐赠。": [
      "One vote per IP per hour. No donation required.",
      "1時間に1つのIPにつき1票。寄付は不要です。",
    ],
    "达标通知邮箱（选填）": [
      "Email for milestone alerts (optional)",
      "目標達成のお知らせ用メール（任意）",
    ],
    "自由捐赠 · BSC USDT": ["Donate · BSC USDT", "自由に寄付 · BSC USDT"],
    "自由捐赠 · Polygon USDC": [
      "Donate · Polygon USDC",
      "自由に寄付 · Polygon USDC",
    ],
    "无需投票，在钱包内自定金额。请使用 BSC 网络转入 USDT。": [
      "Choose any amount in your wallet. Send USDT on the BSC network only.",
      "投票不要。金額は自由です。BSC ネットワークで USDT を送ってください。",
    ],
    "无需投票，在钱包内自定金额。请使用 Polygon 网络转入 USDC 或 USDC.e。": [
      "Choose any amount in your wallet. Send USDC or USDC.e on Polygon only.",
      "投票不要。金額は自由です。Polygon ネットワークで USDC または USDC.e を送ってください。",
    ],
    "50% 按票分配 · 50% 全策略竞争池": [
      "50% by vote · 50% to the competition pool",
      "50% は得票率で配分 · 50% は全戦略の競争プールへ",
    ],
    "按捐赠到账小时的得票占比分配。若无人投票，定向份额留至下一个有票的小时。同额转入交易钱包并核验后，最早于下一整点生效。":
      [
        "Votes in the hour a donation arrives determine each bot’s share. With no votes, that half carries over to the next hour with votes. Funds become eligible on the hour after the matching transfer to the trading wallet is verified.",
        "着金した時間帯の得票率で配分します。投票がなければ、その半分は次に投票がある時間帯へ繰り越します。取引ウォレットへの同額入金を確認後、次の正時から反映します。",
      ],
    "1,000 U · 策略源码": [
      "1,000 U · Strategy source code",
      "1,000 U · 戦略のソースコード",
    ],
    "所选 Bot 累计实盘已实现净收益达到 1,000 U 时，可凭捐赠记录领取该策略源码。请保留交易哈希，领取时再核验。邮箱仅用于达标通知。":
      [
        "When your bot reaches 1,000 U in cumulative realized net profit from live trading, you can claim its source code. Keep your transaction hash to verify your donation at that time. Email is only for milestone alerts.",
        "選んだBotの実取引の累計実現純利益が1,000 Uに達すると、戦略のソースコードを受け取れます。受け取り時に寄付を確認するため、取引ハッシュを保管してください。メールは達成通知のみに使用します。",
      ],
    投一票: ["Cast vote", "投票する"],
    本小时已投票: ["Already voted this hour", "この時間帯は投票済み"],
    正在提交: ["Submitting…", "送信中…"],
    "投票成功！": ["Vote recorded!", "投票しました！"],
    "投票暂不可用，请稍后重试。": [
      "Voting unavailable. Please try again later.",
      "現在投票できません。後ほどお試しください。",
    ],
    "请检查策略和邮箱。": [
      "Check your selection and email.",
      "選択内容とメールアドレスをご確認ください。",
    ],
    闪击拳: ["Flash Punch", "閃光パンチ"],
    回旋飞踢: ["Spin Kick", "回転キック"],
    星环三连: ["Orbit Rush", "星環三連撃"],
    极光星坠: ["Aurora Fall", "極光落星"],
    "进化解锁星环三连，觉醒追加极光星坠。普通攻击每命中两次，下一次出手自动释放必杀技。":
      [
        "Evolution unlocks Orbit Rush. Awakening adds Aurora Fall. After two normal hits, the next attack triggers a special move.",
        "進化で星環三連撃、覚醒で極光落星を習得。通常攻撃が2回命中すると、次の攻撃で必殺技を発動します。",
      ],
    查看手帐: ["View journal", "手帳を見る"],
    策略手帐: ["Strategy journal", "戦略手帳"],
    命中回复: ["Heal on hit", "命中で回復"],
    护盾: ["Shield", "シールド"],
    震击: ["Stun", "衝撃"],
    冻结: ["Freeze", "凍結"],
    积分: ["PTS", "得点"],
    初始: ["Base", "初期"],
    升级: ["Level up", "レベルアップ"],
    怪兽: ["Monster", "モンスター"],
    "累计已实现净收益每 1 U 计 1 XP，亏损扣减，最低为 0。每 100 U 升一级，500 U 进化，1,000 U 觉醒。友谊赛只计展示积分，不影响收益。":
      [
        "Each 1 U of cumulative realized net profit earns 1 XP. Losses reduce XP to a minimum of zero. Level up every 100 U, evolve at 500 U and awaken at 1,000 U. Friendly-match points are decorative and never affect P&L.",
        "累計実現純利益1 Uで1 XP。損失分を差し引き、下限は0です。100 Uごとにレベルアップ、500 Uで進化、1,000 Uで覚醒。親善試合のポイントは表示専用で、損益には影響しません。",
      ],
    "挖宝、探索、骑行、跳伞与野餐是日常，每四轮安排一场短友谊赛。": [
      "Treasure hunts, exploring, cycling, skydiving and picnics fill the day, with a short friendly match every four rounds.",
      "宝探し、探索、サイクリング、スカイダイビング、ピクニックが中心です。4ラウンドごとに短い親善試合があります。",
    ],
    切换语言: ["Language", "言語を選択"],
    捐助: ["Donate", "寄付"],
    支持看板: ["Support the dashboard", "ダッシュボードを応援"],
    关闭: ["Close", "閉じる"],
    "BSC 捐助地址二维码": [
      "BSC donation address QR code",
      "BSC 寄付先アドレスのQRコード",
    ],
    "Polygon 捐助地址二维码": [
      "Polygon donation address QR code",
      "Polygon 寄付先アドレスのQRコード",
    ],
    复制地址: ["Copy address", "アドレスをコピー"],
    已复制: ["Copied", "コピーしました"],
    请手动复制: ["Select and copy the address", "手動でコピーしてください"],
    刷新数据: ["Refresh data", "データを更新"],
    更新: ["Updated", "更新"],
    快照: ["Snapshot", "更新"],
    快照过期: ["Stale", "更新遅延"],
    更新失败: ["Update failed", "更新失敗"],
    连接失败: ["Offline", "接続失敗"],
    "策略宠物休闲乐园，点击动物筛选策略": [
      "Pet leisure park. Select a pet to filter strategies.",
      "ペットのレジャーパーク。動物を選択して戦略を絞り込めます",
    ],
    依次回看当前筛选下的结算动画: [
      "Replay settlements in this view",
      "絞り込んだ決済を順番に再生",
    ],
    "▶ 结算回放": ["▶ Replay", "▶ 決済再生"],
    按北京时间自动变化: [
      "Changes with Beijing time",
      "北京時間に合わせて自動変更",
    ],
    大乱斗: ["Brawl", "大乱闘"],
    进化: ["Evolve", "進化"],
    觉醒: ["Awaken", "覚醒"],
    乱斗冠军: ["Champion", "優勝"],
    复活: ["Respawn", "復活"],
    星辉法杖: ["Star wand", "星の杖"],
    月影轮: ["Moon ring", "月影の輪"],
    雷霆拳套: ["Volt gloves", "雷のグローブ"],
    冰晶魔书: ["Frost tome", "氷の魔導書"],
    晴海湾: ["Sunny Bay", "晴海湾"],
    落日环城: ["Sunset Loop", "夕焼け環状線"],
    月下神社: ["Moon Shrine", "月下の神社"],
    潮汐电音: ["Tidal Beats", "潮騒ビート"],
    霓虹合成波: ["Neon Wave", "ネオンウェーブ"],
    月影风铃: ["Moon Chimes", "月影の風鈴"],
    播放声音: ["Play audio", "サウンド再生"],
    场景音量: ["Scene volume", "シーン音量"],
    开启声音: ["Sound on", "音声オン"],
    播放中: ["Playing", "再生中"],
    已静音: ["Muted", "消音中"],
    静音: ["Mute", "消音"],
    策略总览: ["Overview", "戦略概要"],
    "24 小时": ["24 h", "24時間"],
    "7 天": ["7 d", "7日"],
    "30 天": ["30 d", "30日"],
    累计已实现收益: ["Cumulative P&L", "累計実現損益"],
    筛选策略: ["Filter strategy", "戦略を絞り込む"],
    全部策略: ["All strategies", "全戦略"],
    回到最新: ["Latest", "最新へ"],
    已实现收益曲线: ["Realized P&L chart", "実現損益チャート"],
    查看指定时间累计收益: [
      "Inspect cumulative P&L by time",
      "時点別の累計損益を確認",
    ],
    机会雷达: ["Radar", "機会レーダー"],
    实盘: ["LIVE", "実取引"],
    已下单: ["Order placed", "発注済み"],
    策略排行: ["Ranking", "戦略順位"],
    策略收益排行: ["Strategy P&L ranking", "戦略別損益ランキング"],
    策略: ["Strategy", "戦略"],
    "活跃度决定移动节奏，等级与经验决定体型；血量与技能只在友谊赛中使用。": [
      "Activity controls movement speed; level and XP determine size. HP and skills appear only in friendly matches.",
      "行動速度は活動度、大きさはレベルと経験値で決まります。HPとスキルは親善試合のみで使用します。",
    ],
    活跃度: ["Speed", "行動速度"],
    动态下注: ["Dynamic sizing", "動的サイジング"],
    调仓时段: ["Sizing hour", "配分対象時刻"],
    "连胜随结算更新，倍率按整点评估": [
      "Streaks update at settlement. Sizing is reviewed hourly.",
      "連勝は決済ごとに更新し、倍率は毎正時に評価します。",
    ],
    实盘已关闭: ["LIVE DISABLED", "実取引停止"],
    策略状态: ["Strategy status", "戦略ステータス"],
    今日: ["Today", "本日"],
    今日PnL: ["Today PnL", "本日PnL"],
    连续亏损: ["Consecutive losses", "連続損失"],
    更新于: ["Updated", "更新"],
    暂停: ["PAUSED", "一時停止"],
    排空: ["DRAINING", "ドレイン中"],
    回撤暂停: ["DRAWDOWN HALT", "DD停止"],
    估值暂停: ["MTM HALT", "評価停止"],
    未对账: ["UNRECONCILED", "未照合"],
    对账中: ["RECONCILING", "照合中"],
    网络挂起: ["NET HOLD", "通信保留"],
    连败冷却: ["LOSS COOLDOWN", "連敗冷却"],
    风控冷却: ["RISK COOLDOWN", "リスク冷却"],
    延迟守卫: ["LATENCY GUARD", "遅延ガード"],
    毒流守卫: ["TOXIC GUARD", "トキシック"],
    连败预警: ["LOSS WARNING", "連敗警告"],
    单发完成: ["ONE-SHOT DONE", "単発完了"],
    挂单: ["ORDERS", "注文中"],
    持仓: ["OPEN", "保有中"],
    运行中: ["ONLINE", "稼働中"],
    状态过期: ["STALE", "古い状態"],
    未上报: ["NO REPORT", "未報告"],
    未知: ["UNKNOWN", "不明"],
    出手场次: ["Entered", "参加数"],
    出手率: ["Entry %", "参加率"],
    胜率: ["Win %", "勝率"],
    按收益排序: ["Sort by P&L", "損益順に並べ替え"],
    "收益 U · XP": ["P&L U · XP", "損益 U · XP"],
    "个策略 · 小字为场次": ["strategies · counts below", "戦略 · 下段は回数"],
    结算收益: ["Settlements", "決済損益"],
    北京时间: ["Beijing", "北京時間"],
    "北京时间 · UTC+8": ["Beijing · UTC+8", "北京時間 · UTC+8"],
    上一页: ["Previous page", "前のページ"],
    下一页: ["Next page", "次のページ"],
    委托时间: ["Order time", "注文日時"],
    "市场 / 开盘时间": ["Market / Open", "市場 / 開始日時"],
    方向: ["Side", "売買"],
    委托价: ["Limit", "注文価格"],
    委托份数: ["Size", "注文数量"],
    已成交份数: ["Filled", "約定数量"],
    状态: ["Status", "状態"],
    成交时间: ["Fill time", "約定日時"],
    成交价: ["Fill price", "約定価格"],
    份数: ["Shares", "数量"],
    "金额 U": ["Value U", "金額 U"],
    "归因收益 U": ["Attributed P&L U", "配分損益 U"],
    结算时间: ["Settled at", "決済日時"],
    胜方: ["Winner", "結果"],
    成交笔数: ["Fills", "約定数"],
    "已实现收益 U": ["Realized P&L U", "実現損益 U"],
    暂无已成交策略: [
      "No completed trades yet",
      "約定済みの戦略はまだありません",
    ],
    结算场次: ["Settled", "決済数"],
    条: ["rows", "件"],
    预测市场: ["Prediction market", "予測市場"],
    卖出: ["Sell", "売り"],
    买入: ["Buy", "買い"],
    待结算: ["Pending", "未決済"],
    回放这笔结算: ["Replay this result", "この決済を再生"],
    已成交: ["Filled", "約定済み"],
    被拒绝: ["Rejected", "拒否"],
    已过期: ["Expired", "期限切れ"],
    所选时段暂无记录: [
      "No records for this period",
      "この期間の履歴はありません",
    ],
    最新: ["Latest", "最新"],
    回看: ["History", "履歴"],
    暂无已结算收益: ["No realized P&L yet", "実現損益はまだありません"],
    猫: ["Cat", "ネコ"],
    兔: ["Rabbit", "ウサギ"],
    垂耳犬: ["Puppy", "垂れ耳犬"],
    熊猫: ["Panda", "パンダ"],
    树蛙: ["Tree frog", "アマガエル"],
    六角恐龙: ["Axolotl", "ウーパールーパー"],
    暂无结算: ["Unsettled", "未決済"],
    战斗: ["Battle", "戦闘"],
    休闲: ["Leisure", "リラックス"],
    友谊赛: ["Friendly match", "親善試合"],
    友谊赛冠军: ["Friendly-match winner", "親善試合の優勝"],
    挖宝: ["Treasure hunt", "宝探し"],
    探索: ["Exploring", "探索"],
    骑车: ["Cycling", "サイクリング"],
    骑摩托: ["Motorcycling", "バイク"],
    跳伞: ["Skydiving", "スカイダイビング"],
    吃饭: ["Eating", "食事中"],
    钓鱼: ["Fishing", "釣り"],
    玩掌机: ["Handheld gaming", "携帯ゲーム"],
    拳击训练: ["Boxing practice", "ボクシング練習"],
    健身: ["Workout", "筋トレ"],
    BBQ: ["BBQ", "バーベキュー"],
    休息: ["Resting", "休息"],
    偷懒: ["Slacking", "怠け中"],
    训练: ["Training", "訓練"],
    回血: ["Healing", "回復"],
    双翼机: ["Biplane", "複葉機"],
    垂钓: ["Fishing", "釣り"],
    划船: ["Rowing", "ボート"],
    冲浪: ["Surfing", "サーフィン"],
    腾云: ["Cloud rider", "雲乗り"],
    莲花漂流: ["Lotus drift", "蓮の花流し"],
    忍者跃: ["Ninja leap", "忍者跳び"],
    追逐: ["Chase", "追いかけっこ"],
    滑翔: ["Gliding", "滑空"],
    滑板: ["Skating", "スケボー"],
    摩托: ["Riding", "バイク"],
    回放: ["Replay", "再生"],
    当前连胜: ["Win streak", "連勝中"],
    新结算: ["New result", "新規決済"],
  };
  const selector = document.getElementById("language");
  const key = "elysion.language";
  try {
    const saved = localStorage.getItem(key);
    if (["en", "ja", "zh-CN"].includes(saved)) selector.value = saved;
  } catch {}
  const tr = (text) => messages[text]?.[selector.selectedIndex] ?? text;
  window.boardText = tr;
  const bindings = [];
  for (const el of document.querySelectorAll(
    "title, header *, dialog *, main *",
  )) {
    if (el.closest("#list, #initial")) continue;
    for (const attr of ["aria-label", "title", "alt"]) {
      const key = el.getAttribute(attr);
      if (Object.hasOwn(messages, key))
        bindings.push(() => el.setAttribute(attr, tr(key)));
    }
    for (const node of el.childNodes) {
      if (node.nodeType !== Node.TEXT_NODE) continue;
      const key = node.data.trim().replace(/\s+/g, " ");
      if (Object.hasOwn(messages, key))
        bindings.push(() => (node.data = tr(key)));
    }
  }
  function apply() {
    document.documentElement.lang = selector.value;
    bindings.forEach((update) => update());
    document.dispatchEvent(new Event("boardlanguage"));
  }
  selector.onchange = () => {
    try {
      localStorage.setItem(key, selector.value);
    } catch {}
    apply();
  };
  apply();

  const byId = (id) => document.getElementById(id);
  const donation = byId("donation"),
    form = byId("support-form"),
    choices = byId("choices"),
    email = byId("gift-email"),
    cast = byId("cast"),
    status = byId("gift-status"),
    copy = byId("copy-address");
  let state,
    busy = false,
    message = "",
    poll,
    revision = 0;
  let rosterSignature;
  document.addEventListener("boardroster", ({ detail: bots }) => {
    const signature = JSON.stringify(bots);
    if (signature === rosterSignature) return;
    rosterSignature = signature;
    const selected = choices.querySelector(":checked")?.value;
    choices.replaceChildren();
    for (const { key, name } of bots) {
      const label = document.createElement("label");
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "strategy";
      radio.required = true;
      radio.value = key;
      radio.checked = key === selected;
      const caption = document.createElement("span");
      caption.textContent = name;
      label.append(radio, caption, document.createElement("b"));
      choices.append(label);
    }
    renderVote();
  });
  function renderVote() {
    const done = !!state?.voted;
    choices.disabled = email.disabled = done || busy;
    cast.disabled = done || busy || !choices.childElementCount;
    cast.textContent = tr(
      !choices.childElementCount
        ? "暂无已成交策略"
        : done
          ? "本小时已投票"
          : busy
            ? "正在提交"
            : "投一票",
    );
    status.textContent = tr(message);
    for (const radio of choices.querySelectorAll("input")) {
      radio.parentElement.querySelector("b").textContent = state
        ? state.counts[radio.value] || 0
        : "–";
    }
  }
  async function updateVote(submit = false) {
    if (busy) return;
    const requestId = ++revision;
    const fields = submit
      ? { strategy: form.elements.strategy.value, email: email.value.trim() }
      : { action: "tally" };
    if (submit) {
      busy = true;
      message = "";
      renderVote();
    }
    try {
      const response = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) throw new Error(String(response.status));
      const result = await response.json();
      if (requestId !== revision) return;
      if (
        result.hour !== state?.hour ||
        submit ||
        message === "投票暂不可用，请稍后重试。"
      )
        message = "";
      if (submit) {
        form.reset();
        if (result.accepted) message = "投票成功！";
      }
      state = result;
    } catch (error) {
      if (requestId === revision)
        message =
          error.message === "400"
            ? "请检查策略和邮箱。"
            : "投票暂不可用，请稍后重试。";
    } finally {
      if (submit) busy = false;
      renderVote();
    }
  }
  form.onsubmit = (event) => {
    event.preventDefault();
    updateVote(true);
  };
  document.addEventListener("boardlanguage", renderVote);
  byId("donate").onclick = () => {
    renderVote();
    donation.showModal();
    donation.scrollTop = 0;
    updateVote();
    poll = setInterval(() => updateVote(), 60000);
  };
  byId("close-donation").onclick = () => donation.close();
  donation.onclose = () => {
    clearInterval(poll);
    form.reset();
    message = "";
  };
  for (const dialog of document.querySelectorAll("dialog"))
    dialog.onclick = (e) => {
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      )
        dialog.close();
    };
  async function copyText(button, text) {
    try {
      await navigator.clipboard.writeText(text);

      button.textContent = tr("已复制");
      button.disabled = true;
      setTimeout(() => {
        button.textContent = tr("复制地址");
        button.disabled = false;
      }, 1200);
    } catch {
      button.textContent = tr("请手动复制");
    }
  }
  copy.onclick = () => copyText(copy, byId("address").textContent.trim());
})();

;

/* sound.js */
// Original eight-bar scores, synthesized locally. One shared clock and master fader.
(() => {
  "use strict";
  const tr = window.boardText ?? ((text) => text);
  const toggle = document.getElementById("sound-toggle");
  const panel = document.getElementById("sound");
  const volume = document.getElementById("volume");
  const state = document.getElementById("sound-state");
  const AudioEngine = window.AudioContext || window.webkitAudioContext;
  if (!AudioEngine || !toggle) return;

  // Each bar has a bass note and three chord tones. Melody rests are zero.
  const tracks = [
    {
      title: "晴海湾 · 潮汐电音",
      bpm: 104,
      harmony: [
        [38, 54, 57, 61],
        [35, 50, 54, 57],
        [31, 47, 50, 54],
        [33, 49, 52, 59],
      ],
      lead: [
        [66, 0, 69, 0, 73, 71, 69, 0],
        [0, 66, 64, 62, 0, 0, 64, 0],
        [67, 0, 71, 74, 0, 71, 69, 0],
        [64, 0, 0, 61, 64, 0, 0, 0],
        [69, 0, 73, 74, 0, 73, 69, 0],
        [66, 0, 62, 0, 0, 64, 66, 0],
        [71, 0, 69, 67, 0, 66, 62, 0],
        [64, 0, 69, 0, 0, 0, 0, 0],
      ],
    },
    {
      title: "落日环城 · 霓虹合成波",
      bpm: 116,
      harmony: [
        [33, 48, 52, 55],
        [29, 45, 48, 52],
        [36, 52, 55, 59],
        [31, 47, 50, 57],
      ],
      lead: [
        [0, 64, 0, 67, 69, 0, 0, 72],
        [0, 69, 0, 67, 0, 64, 0, 0],
        [0, 67, 0, 71, 72, 0, 76, 0],
        [74, 0, 0, 71, 0, 67, 0, 0],
        [0, 64, 0, 67, 69, 72, 0, 76],
        [0, 72, 0, 69, 0, 67, 0, 65],
        [64, 0, 0, 67, 0, 72, 0, 0],
        [71, 0, 69, 67, 0, 0, 0, 0],
      ],
    },
    {
      title: "月下神社 · 月影风铃",
      bpm: 72,
      harmony: [
        [38, 50, 53, 57],
        [34, 50, 53, 57],
        [31, 46, 50, 57],
        [33, 48, 52, 55],
      ],
      lead: [
        [74, 0, 0, 0, 69, 0, 72, 0],
        [0, 0, 65, 0, 0, 0, 0, 0],
        [67, 0, 69, 0, 0, 0, 62, 0],
        [0, 0, 0, 0, 64, 0, 0, 0],
        [69, 0, 0, 72, 74, 0, 0, 0],
        [77, 0, 0, 0, 72, 0, 0, 0],
        [0, 67, 0, 0, 65, 0, 62, 0],
        [69, 0, 0, 0, 0, 0, 0, 0],
      ],
    },
  ];
  const hz = (note) => 440 * 2 ** ((note - 69) / 12);
  let audio,
    master,
    noise,
    bus,
    music,
    cue,
    scene = -1,
    step = 0,
    nextTime = 0,
    timer;
  let enabled = true,
    priorVolume = Number(volume.value);
  function audible() {
    return enabled && !document.hidden && audio?.state === "running";
  }
  function tone(
    at,
    freq,
    duration,
    level,
    wave = "sine",
    endHz = freq,
    attack = 0.009,
    output = music,
  ) {
    const osc = audio.createOscillator();
    const env = audio.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, at);
    if (endHz !== freq)
      osc.frequency.exponentialRampToValueAtTime(endHz, at + duration);
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(level, at + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    osc.connect(env).connect(output);
    osc.start(at);
    osc.stop(at + duration + 0.01);
  }
  function wind(at, duration, level, frequency, attack, output = music) {
    const source = audio.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = audio.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = frequency;
    filter.Q.value = 0.7;
    const env = audio.createGain();
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(level, at + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    source.connect(filter).connect(env).connect(output);
    source.start(at, Math.random());
    source.stop(at + duration);
  }
  function score(at, beat) {
    const track = tracks[scene],
      bar = Math.floor(beat / 8) % 8,
      n = beat % 8;
    const [root, ...chord] = track.harmony[bar % 4];
    const lead = track.lead[bar][n];
    if (scene === 0) {
      // Offbeat mallets, brushed percussion, and slow swells of surf.
      if (n === 0 || n === 4) tone(at, hz(root), 0.86, 0.22, "triangle");
      if (n === 1 || n === 5)
        for (const note of chord) tone(at, hz(note), 0.62, 0.062, "triangle");
      if (lead) {
        tone(at, hz(lead), 0.61, 0.14);
        tone(at, hz(lead) * 2, 0.19, 0.045);
      }
      if (n % 2) wind(at, 0.12, 0.048, 6100, 0.006);
      if (n === 0 && bar % 2 === 0) wind(at, 4.5, 0.099, 870, 1.5);
    } else if (scene === 1) {
      // Four-on-the-floor kick and a syncopated arcade arpeggio.
      if (n % 2 === 0) tone(at, 142, 0.22, 0.23, "sine", 42, 0.003);
      else wind(at, 0.14, 0.057, 7200, 0.004);
      if (n === 2 || n === 6) wind(at, 0.25, 0.11, 1700, 0.006);
      tone(
        at + 0.018,
        hz(root + (n % 4 === 3 ? 12 : 0)),
        0.34,
        0.18,
        "triangle",
      );
      tone(at + 0.014, hz(chord[[0, 1, 2, 1][n % 4]]), 0.31, 0.045, "square");
      if (lead)
        tone(at, hz(lead), 0.61, 0.115, "triangle", hz(lead) * 1.003, 0.022);
    } else {
      // Soft temple bells, widely spaced echoes, and a low drone.
      if (n === 0) {
        tone(at, hz(root), 3.8, 0.16, "sine", hz(root), 0.38);
        for (const note of chord)
          tone(at, hz(note), 3.4, 0.047, "sine", hz(note), 0.48);
        if (bar % 2 === 0) wind(at, 6, 0.067, 490, 2.1);
      }
      if (lead) {
        const f = hz(lead);
        tone(at, f, 2.25, 0.135);
        tone(at, f * 2.006, 1.15, 0.04);
        tone(at, f * 3.01, 0.49, 0.018);
        tone(at + 0.61, f, 1.42, 0.029);
      }
    }
  }
  function schedule() {
    if (!audible() || !bus) return;
    const now = audio.currentTime;
    if (nextTime < now) nextTime = now + 0.02;
    while (nextTime < now + 0.18) {
      score(nextTime, step++);
      nextTime += 30 / tracks[scene].bpm;
    }
  }
  function fadeOut() {
    clearInterval(timer);
    const old = bus;
    if (!old) return;
    bus = music = cue = null;
    old.gain.setTargetAtTime(0, audio.currentTime, 0.1);
    setTimeout(() => old.disconnect(), 850);
  }
  function sync() {
    const live = audible();
    const status = live ? "播放中" : enabled ? "开启声音" : "已静音";
    const title = tracks[scene].title.split(" · ").map(tr).join(" · ");
    state.textContent = tr(status);
    panel.dataset.state = live ? "playing" : enabled ? "waiting" : "muted";
    toggle.setAttribute("aria-pressed", String(live));
    toggle.title = title + " · " + tr(live ? "静音" : "开启声音");
    toggle.setAttribute("aria-label", toggle.title);
    if (!live) {
      fadeOut();
      return;
    }
    master.gain.setTargetAtTime(
      Number(volume.value) / 100,
      audio.currentTime,
      0.02,
    );
    if (!bus) {
      bus = audio.createGain();
      bus.gain.value = 0;
      bus.gain.setTargetAtTime(1, audio.currentTime, 0.12);
      bus.connect(master);
      music = audio.createGain();
      music.connect(bus);
      step = 0;
      nextTime = audio.currentTime + 0.03;
      schedule();
      timer = setInterval(schedule, 70);
    }
  }
  function start() {
    if (!audio) return;
    if (enabled && !document.hidden && audio.state !== "running")
      audio.resume().then(sync, sync);
    sync();
  }
  function select(index) {
    if (index === scene) return;
    scene = index;
    if (!audio) {
      try {
        audio = new AudioEngine();
        master = audio.createGain();
        master.gain.value = 0;
        master.connect(audio.destination);
        noise = audio.createBuffer(1, audio.sampleRate * 2, audio.sampleRate);
        const samples = noise.getChannelData(0);
        for (let i = 0; i < samples.length; i++)
          samples[i] = 2 * Math.random() - 1;
        audio.onstatechange = sync;
        panel.hidden = false;
      } catch {
        panel.hidden = true;
        window.sceneSound = undefined;
        return;
      }
    }
    fadeOut();
    start();
  }
  // Short result jingles have their own channel. A second replay replaces the first.
  function fanfare(profit) {
    if (!profit || !audible() || !bus) return;
    const now = audio.currentTime,
      at = now + 0.015;
    if (cue) {
      const old = cue;
      old.gain.setTargetAtTime(0, now, 0.008);
      setTimeout(() => old.disconnect(), 80);
    }
    cue = audio.createGain();
    cue.connect(bus);
    music.gain.cancelScheduledValues(now);
    music.gain.setTargetAtTime(0.24, now, 0.022);
    music.gain.setTargetAtTime(1, at + 1.08, 0.21);
    const root = [62, 60, 57][scene];
    if (profit > 0) {
      // Major triad up two registers, then a sparkling octave.
      [0, 4, 7, 12, 16, 19].forEach((offset, i) => {
        const f = hz(root + offset),
          t = at + i * 0.103;
        tone(t, f, i === 5 ? 0.68 : 0.32, 0.26, "triangle", f, 0.006, cue);
        tone(t, f * 2, 0.17, 0.052, "square", f * 2, 0.004, cue);
      });
      for (const offset of [0, 7, 12]) {
        const f = hz(root + offset);
        tone(at + 0.515, f, 0.8, 0.115, "sine", f, 0.014, cue);
      }
    } else {
      // Descending minor phrase, then a pitch-bending arcade power-down.
      [7, 3, 0, -5].forEach((offset, i) => {
        const f = hz(root + offset),
          t = at + i * 0.185;
        tone(
          t,
          f,
          i === 3 ? 0.61 : 0.29,
          0.23,
          "triangle",
          i === 3 ? f / 2 : f * 0.95,
          0.01,
          cue,
        );
        tone(t, f / 2, 0.34, 0.085, "square", f * 0.44, 0.009, cue);
      });
      tone(at + 0.55, 146, 0.63, 0.24, "sine", 38, 0.016, cue);
    }
  }
  function order() {
    if (!audible() || !bus) return;
    const at = audio.currentTime + 0.01;
    tone(at, hz(76), 0.075, 0.075, "square", hz(79), 0.004, bus);
    tone(at + 0.076, hz(83), 0.2, 0.16, "triangle", hz(83), 0.006, bus);
  }
  function settlement(profit, index) {
    if (!audible() || !bus) return;
    const at = audio.currentTime + 0.01,
      base = [74, 72, 69][scene];
    if (profit > 0) {
      const f = hz(base + [0, 4, 7, 12][index]);
      tone(at, f, 0.22, 0.15, "triangle", f, 0.009, bus);
      tone(at + 0.065, f * 1.5, 0.26, 0.09, "sine", f * 1.5, 0.009, bus);
    } else if (profit < 0) {
      if (index === 0) {
        tone(at, 200, 0.26, 0.2, "sine", 48, 0.009, bus);
        wind(at, 0.15, 0.13, 1200, 0.003, bus);
      } else
        tone(at, hz(base), 0.45, 0.12, "triangle", hz(base - 12), 0.009, bus);
    } else tone(at, hz(base), 0.5, 0.07, "sine", hz(base), 0.009, bus);
  }
  function impact(stage, hit) {
    if (!audible() || !bus) return;
    const at = audio.currentTime + 0.005;
    const heavy = stage === 3;
    tone(
      at,
      heavy ? 205 : 155,
      heavy ? 0.38 : 0.12,
      heavy ? 0.14 : 0.06,
      "sine",
      heavy ? 34 : 70,
      0.004,
      bus,
    );
    wind(
      at,
      heavy ? 0.26 : 0.07,
      heavy ? 0.09 : 0.035,
      heavy ? 840 : 1800,
      0.004,
      bus,
    );
    if (stage === 2)
      tone(
        at,
        hz(67 + hit * 4),
        0.16,
        0.07,
        "triangle",
        hz(71 + hit * 4),
        0.004,
        bus,
      );
    if (heavy)
      for (const [i, n] of [79, 74, 67].entries())
        tone(
          at + 0.06 * i,
          hz(n),
          0.3,
          0.07,
          "triangle",
          hz(n - 5),
          0.005,
          bus,
        );
  }
  toggle.onclick = () => {
    if (audible()) {
      enabled = false;
      sync();
    } else {
      enabled = true;
      if (+volume.value === 0) volume.value = priorVolume;
      start();
    }
  };
  volume.oninput = () => {
    enabled = +volume.value > 0;
    if (enabled) {
      priorVolume = +volume.value;
      start();
    } else sync();
  };
  // An explicit mute survives scene changes, dashboard updates and tab switches.
  function unlock(event) {
    if (!audio || !enabled || audible() || panel.contains(event.target)) return;
    start();
  }
  for (const type of ["pointerdown", "touchend", "click", "keydown"])
    document.addEventListener(type, unlock, { capture: true, passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) sync();
    else start();
  });
  document.addEventListener("boardlanguage", () => {
    if (audio) sync();
  });
  window.sceneSound = { select, fanfare, settlement, impact, order };
})();

;

/* scene-activities.js */
// Leisure activities are isolated from the scene's rendering and combat state.
window.StrikeSceneActivities = (S) => {
  "use strict";
  const { sin, cos, abs, PI } = Math;
  const { box, line, oval, glow, star, ink } = S;
  const ground = () => (S.scene() === 2 ? 108 : 112);
  const clampSpot = (x, left, right) =>
    Math.max(left + 6, Math.min(S.width() - right - 6, x));
  function bicycle(a, t, spot) {
    const home = spot ?? S.width() * 0.18,
      x = clampSpot(home + Math.min(14, S.width() * 0.022) * sin(t * 0.65), 18, 18),
      y = S.scene() === 2 ? 107 : 110,
      dir = cos(t * 0.65) >= 0 ? 1 : -1,
      spin = t * 10;
    oval(x, y + 6, 19, 1, "#08051d88");
    for (const dx of [-11, 11]) {
      oval(x + dx, y, 6, 6, ink);
      oval(x + dx, y, 4, 4, "#9cf8ef");
      oval(x + dx, y, 3, 3, "#172142");
      for (let k = 0; k < 4; k++) {
        const angle = spin + (k * PI) / 2;
        line(x + dx, y, x + dx + cos(angle) * 4, y + sin(angle) * 4, "#d9ffff");
      }
    }
    line(x - 11, y, x - 2, y - 9, "#ffcf55", 2);
    line(x - 2, y - 9, x + 4, y, "#ffcf55", 2);
    line(x + 4, y, x - 11, y, "#ffcf55", 2);
    line(x - 2, y - 9, x + 9, y - 10, "#ff795f", 2);
    line(x + 9, y - 10, x + 11, y, "#ff795f", 2);
    line(x + 8, y - 12, x + 13, y - 12, "#d9ffff");
    box(x - 5, y - 11, 7, 2, ink);
    oval(x + 4, y, 2, 2, "#fff5a1");
    line(x + 4, y, x + 4 + cos(spin * 1.4) * 5, y + sin(spin * 1.4) * 5, "#fff5a1");
    S.pet(a, x - 2, y - 9, dir, "骑车");
    for (let i = 0; i < 4; i++) {
      const drift = (t * 12 + i * 7) % 28;
      box(
        x - dir * (17 + drift),
        y - 5 - sin(t * 3 + i) * 4,
        2,
        1,
        i % 2 ? "#8dffc7" : "#ffe485",
      );
    }
  }
  function motorbike(a, t, spot) {
    S.bike(
      a,
      t,
      spot === undefined
        ? undefined
        : clampSpot(spot + Math.min(14, S.width() * 0.022) * sin(t * 0.6), 20, 16),
    );
  }
  function treasure(a, t, spot) {
    const x = clampSpot(spot ?? S.width() * 0.22, 10, 30),
      y = ground(),
      dig = (t % 6) / 6,
      found = dig > 0.68;
    oval(x + 17, y + 2, 15, 3, "#8b4d61");
    oval(x + 17, y + 1, 11, 2, "#211539");
    S.pet(a, x - 6, y, 1, "挖宝");
    const swing = sin(t * 7) * 0.45;
    const sx = x + 5 + swing * 5,
      sy = y - 9 + abs(swing) * 4;
    line(x + 1, y - 17, sx, sy, "#ffe2a5", 2);
    box(sx - 2, sy, 6, 4, "#a9d8e6");
    if (!found) {
      for (let i = 0; i < 5; i++) {
        const p = (t * 1.8 + i * 0.2) % 1;
        box(x + 8 + i * 3, y - p * 10, 2, 2, "#ffcf83");
      }
      return;
    }
    box(x + 10, y - 8, 18, 10, ink);
    box(x + 12, y - 7, 14, 7, "#a84d36");
    box(x + 10, y - 12, 18, 5, "#ffbf48");
    box(x + 17, y - 8, 4, 5, "#fff19a");
    glow(x + 19, y - 10, 24, "#ffd45b88");
    for (let i = 0; i < 5; i++)
      star(x + 7 + i * 7, y - 17 - sin(t * 4 + i) * 5, 1, "#fff6a5");
  }
  function explore(a, t, spot) {
    const dir = cos(t * 0.5) >= 0 ? 1 : -1,
      home = spot ?? S.width() * 0.22,
      x = clampSpot(home + Math.min(10, S.width() * 0.016) * sin(t * 0.5), 14, 26),
      y = ground();
    for (let i = 0; i < 5; i++)
      box(x - dir * (10 + i * 7), y + 2 + (i % 2) * 2, 3, 1, "#5b427788");
    S.pet(a, x, y, dir, "探索", true);
    const mx = x + dir * 11,
      my = y - 13 + sin(t * 3);
    box(mx - 6, my - 4, 13, 9, ink);
    box(mx - 5, my - 3, 11, 7, "#fff0b0");
    line(mx - 3, my + 2, mx, my - 1, "#e66a73");
    line(mx, my - 1, mx + 4, my + 1, "#e66a73");
    star(mx + 3, my - 2, 1, "#55c7b2");
    if (sin(t * 2.2) > 0.65) star(x + dir * 19, y - 23, 2, "#fff7ae");
  }
  function fishing(a, t, spot) {
    const x = clampSpot(spot ?? S.width() * 0.73, 8, 42),
      y = ground(),
      tipX = x + 29,
      tipY = y - 23 + sin(t * 2) * 2;
    S.pet(a, x, y, 1, "钓鱼");
    line(x + 4, y - 10, tipX, tipY, "#ffe0a0", 2);
    line(tipX, tipY, tipX + 3, y + 3, "#d9ffff");
    oval(tipX + 3, y + 4, 8 + sin(t * 4) * 2, 2, "#91fff088");
    box(tipX + 2, y + 2, 3, 2, "#ff627e");
    if (sin(t * 1.7) > 0.76) {
      oval(tipX + 8, y - abs(sin(t * 8)) * 7, 4, 2, "#ffbf55");
      box(tipX + 12, y - abs(sin(t * 8)) * 7, 3, 1, "#ff7855");
    }
  }
  function handheld(a, t, spot) {
    const x = clampSpot(spot ?? S.width() * 0.77, 12, 12),
      y = ground();
    oval(x, y + 2, 18, 3, "#47245988");
    S.pet(a, x, y, 1, "玩掌机");
    box(x - 10, y - 12, 21, 10, ink);
    box(x - 7, y - 11, 14, 7, "#63d9db");
    box(x - 5, y - 10, 10, 5, "#17294c");
    const player = sin(t * 5) * 3;
    box(x + player, y - 8, 2, 2, "#fff277");
    box(x - 4 + ((t * 3) % 8), y - 10, 1, 1, "#ff7aa2");
    box(x - 10, y - 9, 3, 1, "#f4eaff");
    box(x - 9, y - 10, 1, 3, "#f4eaff");
    box(x + 8, y - 9 + (sin(t * 12) > 0.6 ? 1 : 0), 2, 2, "#ff7aa2");
  }
  function boxingTraining(a, t, spot) {
    const x = clampSpot(spot ?? S.width() * 0.47, 10, 30),
      y = ground(),
      bagX = x + 23,
      punch = Math.max(0, sin(t * 7));
    line(bagX, 58, bagX, y - 28, "#c9d3ed", 2);
    oval(bagX, y - 20 - punch * 2, 7, 13, ink);
    oval(bagX, y - 20 - punch * 2, 5, 11, "#e65373");
    box(bagX - 5, y - 23 - punch * 2, 10, 3, "#ff9b8a");
    oval(bagX, y + 1, 11, 2, "#17102d88");
    S.pet(a, x, y, 1, "拳击训练");
    line(x + 5, y - 12, x + 8 + punch * 10, y - 15, ink, 4);
    box(x + 7 + punch * 10, y - 17, 5, 5, "#ffdf7a");
    if (punch > 0.88) star(bagX - 6, y - 20, 2, "#fff3a0");
  }
  function gym(a, t, spot) {
    const x = clampSpot(spot ?? S.width() * 0.78, 28, 28),
      y = ground(),
      lift = abs(sin(t * 3.2)) * 11;
    box(x - 25, y + 1, 50, 3, "#17132f");
    for (const dx of [-21, 21]) {
      box(x + dx - 2, y - 7, 5, 9, "#7283aa");
      box(x + dx - 3, y - 5, 7, 5, "#b6c8e5");
    }
    S.pet(a, x, y, 1, "健身");
    line(x - 22, y - 17 - lift, x + 22, y - 17 - lift, "#e4edff", 2);
    for (const dx of [-18, 18]) {
      box(x + dx - 3, y - 21 - lift, 7, 9, ink);
      box(x + dx - 2, y - 20 - lift, 5, 7, "#ff8c5a");
    }
    if (lift > 9) star(x, y - 27 - lift, 2, "#fff19a");
  }
  function picnic(a, b, t, soloAction = "", spot) {
    const half = Math.min(35, Math.max(22, S.width() * 0.075)),
      center = clampSpot(spot ?? S.width() * 0.57, half, half),
      y = ground(),
      seat = Math.min(22, half * 0.63),
      left = center - seat,
      right = center + seat;
    box(center - half, y + 1, half * 2, 5, "#5b214c88");
    for (let i = 0; i < 8; i++)
      box(
        center - half + 2 + (i * (half * 2 - 4)) / 8,
        y + 2,
        5,
        1,
        i % 2 ? "#ffcb8c" : "#ff799d",
      );
    box(center - 8, y - 12, 17, 4, ink);
    box(center - 7, y - 11, 15, 2, "#8793a8");
    for (let i = 0; i < 4; i++) {
      box(center - 5 + i * 4, y - 10, 3, 2, i % 2 ? "#ffb43e" : "#ed5649");
      line(center - 6 + i * 4, y - 14, center - 3 + i * 4, y - 8, "#ffe0a0");
    }
    line(center - 6, y - 7, center - 9, y + 1, ink, 2);
    line(center + 6, y - 7, center + 9, y + 1, ink, 2);
    S.smoke(center, y - 17, t);
    if (a && !b && soloAction === "吃饭") S.pet(a, right, y, -1, "吃饭");
    else if (a) S.pet(a, left, y, 1, b ? "BBQ" : soloAction || "BBQ");
    if (b) S.pet(b, right, y, -1, "吃饭");
    const eater = b ? right : soloAction === "吃饭" ? right : left;
    box(eater - 7, y - 5, 14, 2, "#f4e8ff");
    box(eater - 3, y - 9, 7, 4, "#ff9c42");
    box(eater + 3, y - 8, 4, 2, "#fff0c0");
    for (let i = 0; i < 3; i++)
      box(eater + sin(t * 5 + i) * 5, y - 13 - ((t * 4 + i * 3) % 6), 1, 1, "#ffe89b");
  }
  const roamers = [
    treasure,
    explore,
    bicycle,
    motorbike,
    fishing,
    handheld,
    boxingTraining,
    gym,
    (a, t) => S.parachute(a, t),
    (a, t) => S.boat(a, t),
    (a, t) => (S.scene() === 2 ? S.cloudRide : S.plane)(a, t),
  ];
  const solo = [
    ...roamers,
    (a, t, spot) => picnic(a, null, t, "BBQ", spot),
    (a, t, spot) => picnic(a, null, t, "吃饭", spot),
  ];
  function draw(crew, roundId) {
    if (!crew.length) return;
    const W = S.width();
    if (crew.length === 1) {
      const a = crew[0];
      solo[roundId % solo.length](a, a.motion, W * 0.5);
      return;
    }
    const roaming = crew.slice(0, -2),
      weights = [...roaming.map(() => 1), 1.6],
      pad = Math.min(W * 0.07, 48),
      span = W - pad * 2,
      total = weights.reduce((sum, w) => sum + w, 0),
      centers = [];
    let cursor = pad;
    for (const w of weights) {
      centers.push(cursor + (span * w) / (2 * total));
      cursor += (span * w) / total;
    }
    roaming.forEach((a, i) => {
      const jitter = (((roundId * 5 + i * 7) % 7) - 3) * Math.min(3, W * 0.005);
      roamers[(roundId + i * 3) % roamers.length](a, a.motion, centers[i] + jitter);
    });
    const first = crew.at(-2),
      second = crew.at(-1);
    picnic(first, second, (first.motion + second.motion) / 2, "", centers.at(-1));
  }
  return { draw };
};

;

/* scene-combat.js */
// Friendly-match rules and rendering are isolated from everyday scene activities.
window.StrikeSceneCombat = (S) => {
  "use strict";
  const { sin, cos, PI, round, floor, abs } = Math;
  const {
    box,
    line,
    oval,
    glow,
    star,
    sparks,
    sprite,
    coin,
    palette,
    nameHash,
    drawPet,
  } = S;
  const ink = S.ink,
    H = 120;
  let arenaTime = 0,
    roundId = -1,
    casts = [],
    jump = null,
    meleeCount = 0,
    champion = null;
  // Visual arena state is local to this tab. Keep it separate from settlement data.
  const relics = [
    {
      name: "星辉法杖",
      effect: "命中回复",
      hue: "#ffdc45",
      power: 23,
      art: [
        "....y....",
        "...ywy...",
        "yyywwryyy",
        ".oywwyoo.",
        "..yyryy..",
        "..ooyo...",
        "..y.o.y..",
        "....o....",
        "....y....",
        "....o....",
        "....y....",
        "....o....",
      ],
    },
    {
      name: "月影轮",
      effect: "护盾",
      hue: "#f288ff",
      power: 18,
      art: [
        "...ppp...",
        "..pww.p..",
        ".pw....p.",
        "pw..a...p",
        "pw.a.a..p",
        "pw..a...p",
        ".pw....p.",
        "..pwwwp..",
        "...aaa...",
      ],
    },
    {
      name: "雷霆拳套",
      effect: "震击",
      hue: "#ff5d49",
      power: 32,
      art: [
        "...####..",
        ".##yyrr#.",
        "#wyyroro#",
        "#wrryrrr#",
        "#rryyyrr#",
        ".#rryrr#.",
        "..#oyro#.",
        "..#####..",
        "..yyyyy..",
      ],
    },
    {
      name: "冰晶魔书",
      effect: "冻结",
      hue: "#65ffff",
      power: 21,
      art: [
        "....w....",
        "...wbw...",
        "....b....",
        "ww..w..ww",
        "bwwwwwbwb",
        "bbblwbbmb",
        "bbbmbbbmb",
        "mmmbmbmmm",
        "...mmm...",
      ],
    },
  ];
  // Enemies have their own sprites and never enter the strategy list or P&L.
  const bosses = [
    [
      "深渊水母",
      0,
      [
        ".......ccc.......",
        "....ccchhhccc....",
        "...cchhhhhhhcc...",
        "..cchhhwwhhhdcc..",
        ".chhwwwbhhdddddc.",
        ".chhhhdddddddddc.",
        "chhdd#########ddc",
        "chdd##rr###rr##dc",
        "cddd##yy###yy##dc",
        ".d###ddddddddd#d.",
        ".cd..cd...dc..dc.",
        "..c...c...c...c..",
        ".c...c.....c...c.",
        ".h...h.....h...h.",
      ],
    ],
    [
      "赤焰翼龙",
      2,
      [
        "c....c.....c....c",
        "cc...hc...ch...cc",
        "chc..chccchc..chc",
        "cdhc.chhhhdc.chdc",
        "cdchcchhhhdcchcdc",
        "cddccchdddcccdddc",
        "c.dc#yd###dy#cd.c",
        "c..d#rr###rr#d..c",
        "...cdhhhhhhdc....",
        "....cw####wc.....",
        "...cddhhhhddc....",
        "..chcdhhhhdchc...",
        ".....cdhhhdc.....",
        "....chc...chc....",
      ],
    ],
    [
      "虚空魔眼",
      1,
      [
        ".....c.....c.....",
        "..c...chhhc...c..",
        "...cchdddddhcc...",
        "..chddhhhhdddhc..",
        ".chd##wwwww##ddc.",
        ".cd#wwwwrwwww#dc.",
        "chd#wwwrrrwww#ddc",
        "cdd#wwwr#rwww#ddc",
        ".cd#wwwrrrwww#dc.",
        ".cdd##wwrww##ddc.",
        "..cddd#####dddc..",
        "...ccdddhdddcc...",
        "..c..ccdhdcc..c..",
        "......chhhc......",
        ".......cdc.......",
      ],
    ],
    [
      "霜晶巨像",
      3,
      [
        "......h.h.h......",
        ".....chchchc.....",
        "....chhhhhhdc....",
        "....cd#####dc....",
        ".hh.c#rr#rr#c.hh.",
        "chhcdd#####ddchhc",
        "chddccdddddcchhdc",
        "cdddcchhwhhccdddc",
        ".cdc.dhhwhhd.cdc.",
        ".chc.cdhhhdc.chc.",
        "chhdc.cdhdc.chhdc",
        "cdddc.cdddc.cdddc",
        ".cdc.chh.chh.cdc.",
        "....cddd.cddc....",
      ],
    ],
  ];
  const beastEntryTime = 1.35;
  function beast(type, slot) {
    const [name, id, rows] = bosses[type],
      relic = relics[id];
    const tile = document.createElement("canvas");
    tile.width = 17;
    tile.height = rows.length;
    const g = tile.getContext("2d");
    const shades = {
      ...palette,
      c: ink,
      h: relic.hue,
      d: ["#257aa6", "#ad295f", "#793aca", "#2472c6"][type],
    };
    rows.forEach((row, y) =>
      [...row].forEach((v, x) => {
        if (shades[v]) {
          g.fillStyle = shades[v];
          g.fillRect(x, y, 1, 1);
        }
      }),
    );
    const a = {
      name,
      tile,
      monster: true,
      type,
      i: -slot - 1,
      accent: relic.hue,
    };
    enter(a, slot);
    Object.assign(a.fighter, {
      relic: { ...relic, power: 16 + slot * 3, delay: 1.45 + slot * 0.16 },
      hp: 160 + slot * 40,
      stage: 2,
      spawnAt: arenaTime,
      enterUntil: arenaTime + beastEntryTime,
      attackAt: arenaTime + beastEntryTime + 0.35 + slot * 0.3,
    });
    a.fighter.max = a.fighter.hp;
    return a;
  }
  function drawBeast(a, slot) {
    const t = arenaTime,
      f = a.fighter,
      u = t * (slot ? 0.92 : 0.73) + slot * 2;
    const homeX = S.width() * ((slot ? 0.72 : 0.2) + sin(u) * 0.105);
    const y = round((slot ? 62 : 50) + cos(u * 2) * 8);
    const size = S.width() < 320 ? 1.18 : slot ? 1.9 : 1.55;
    const w = round(a.tile.width * size),
      h = round(a.tile.height * size);
    const entry = Math.max(
      0,
      Math.min(1, (t - (f.spawnAt ?? t - beastEntryTime)) / beastEntryTime),
    );
    const arrival = entry * entry * (3 - 2 * entry);
    const x = round(
      homeX + (slot ? 1 : -1) * (1 - arrival) * (S.width() * 0.3 + w),
    );
    const tint = a.accent;
    if (f.downUntil) {
      sparks(x, y, t - f.impact, 22);
      if (t - f.impact < 0.7) coin(x, y - (t - f.impact) * 30, t);
      return null;
    }
    const recoil = Math.max(0, 1 - (t - f.impact) * 4);
    const cx = round(x + sin(37 * t) * recoil * 5);
    S.context().save();
    S.context().globalAlpha = arrival;
    glow(cx, y, w, tint + "94");
    for (let k = 0; k < 5; k++) {
      const angle = t * 2.3 + k * 1.257;
      box(cx + cos(angle) * w * 0.68, y + sin(angle) * h * 0.6, 2, 2, tint);
    }
    S.context().save();
    S.context().imageSmoothingEnabled = false;
    S.context().translate(cx, y);
    const flap = round(2 * sin(t * 9));
    if (a.type === 1) {
      for (const d of [-1, 1])
        for (let j = 0; j < 9; j++)
          line(
            d * (w / 2 - 4),
            -4 + j,
            d * (w / 2 + 9 - j),
            -9 + flap * 2 + j * 2,
            j % 3 ? tint : ink,
          );
    }
    if (a.type === 0)
      for (let j = -2; j <= 2; j++)
        line(
          j * 4,
          h / 2 - 4,
          j * 5 + flap,
          h / 2 + 4 + sin(3 * j + t * 7) * 3,
          tint,
        );
    S.context().drawImage(a.tile, -floor(w / 2), -floor(h / 2), w, h);
    S.context().restore();
    if (recoil > 0) sparks(cx, y, t - f.impact, 10);
    if (t < f.slowUntil || t < f.shieldUntil) halo(cx, y, w * 0.7, "#94fffc");
    const top = y - floor(h / 2) - 6;
    box(cx - 14, top, 28, 4, ink);
    box(cx - 13, top + 1, 26, 2, "#611641");
    box(cx - 13, top + 1, (26 * f.hp) / f.max, 2, "#ff4472");
    S.context().restore();
    return { a, x: cx, y: y - h / 2, w, h };
  }
  let beasts = [];
  function healthText(f) {
    return Math.ceil(f.hp - 1e-8) + "/" + f.max;
  }
  function enter(a, slot) {
    const seed = nameHash(a.name, 31);
    const relic = relics[(seed + roundId) % relics.length];
    a.fighter = {
      relic,
      seed,
      round: roundId,
      hp: a.maxHp ?? 100,
      max: a.maxHp ?? 100,
      stage: a.growth?.stage ?? 1,
      score: 0,
      attackAt: arenaTime + (0.35 + slot * 0.16) / (a.activity ?? 1),
      downUntil: 0,
      shieldUntil: 0,
      impact: -10,
      charged: -10,
      slowUntil: 0,
      turn: 0,
      charge: 0,
      lastSkill: null,
      routineTick: arenaTime,
    };
  }
  function land(cast, group, multiplier = 1) {
    const { source, target } = cast,
      a = source.fighter,
      b = target.fighter;
    const t = arenaTime;
    if (
      !group.has(source) ||
      !group.has(target) ||
      b.downUntil ||
      a.downUntil ||
      (a.enterUntil ?? 0) > t ||
      (b.enterUntil ?? 0) > t
    )
      return;
    if (b.shieldUntil > t) {
      b.block = t;
      return;
    }
    const levelBonus = source.monster
      ? 0
      : Math.min(10, source.growth.level - 1);
    const power = round(
      (a.relic.power + 4 * (a.stage - 1) + levelBonus) * multiplier,
    );
    b.impact = t;
    b.hp = Math.max(0, b.hp - power);
    a.score += power;
    if (!source.monster && (cast.move?.stage ?? 1) === 1 && a.stage >= 2)
      a.charge = Math.min(2, a.charge + 1);
    if (source.monster) {
      if (!b.hp) b.downUntil = t + 1.55;
      return;
    }
    if (a.relic === relics[0]) a.hp = Math.min(a.max, a.hp + 6);
    if (a.relic === relics[1]) a.shieldUntil = t + 0.42;
    if (a.relic === relics[2]) b.attackAt += 0.24;
    if (a.relic === relics[3]) {
      b.slowUntil = t + 1.2;
      b.attackAt += 0.42;
    }
    if (!b.hp) {
      b.downUntil = t + (target.monster ? 2.6 : 1.55);
      a.score += 48;
    }
  }
  const punch = {
    name: "闪击拳",
    stage: 1,
    hits: [0.38],
    power: 1.08,
    hue: "#ffda64",
  };
  const kick = {
    name: "回旋飞踢",
    stage: 1,
    hits: [0.46],
    power: 1.08,
    hue: "#65fff8",
  };
  const combo = {
    name: "星环三连",
    stage: 2,
    hits: [0.42, 0.63, 0.84],
    power: 0.65,
    hue: "#58ffed",
  };
  const meteor = {
    name: "极光星坠",
    stage: 3,
    hits: [0.8],
    power: 2.2,
    hue: "#ff6ed9",
  };
  function nextSkill(f) {
    if (f.stage < 2) return null;
    return f.stage === 3 && f.lastSkill !== meteor ? meteor : combo;
  }
  function beginJump(source, target, move) {
    const f = source.fighter;
    const duration = move.hits.at(-1) + 0.46;
    jump = { source, target, move, start: arenaTime, index: 0, duration };
    if (move.stage === 1) meleeCount++;
    if (move.stage > 1) {
      f.charge = 0;
      f.lastSkill = move;
    }
    f.attackAt = Math.max(f.attackAt, arenaTime + duration + 0.05);
  }
  function advanceJump(group) {
    if (!jump) return;
    const { source, target, start, move, duration } = jump;
    const age = arenaTime - start;
    if (
      age >= duration ||
      !group.has(source) ||
      !group.has(target) ||
      source.fighter.downUntil ||
      source.fighter.stage < move.stage
    ) {
      jump = null;
      return;
    }
    while (jump.index < move.hits.length && age >= move.hits[jump.index]) {
      jump.index++;
      if (target.fighter.downUntil) continue;
      land(jump, group, move.power);
      if (move === meteor) {
        for (const other of beasts)
          if (other !== target) land({ ...jump, target: other }, group, 0.85);
      }
      window.sceneSound?.impact?.(move.stage, jump.index);
    }
  }
  function duel(crew, phase) {
    const t = arenaTime;
    const group = new Set([...crew, ...beasts]);
    if (champion && !group.has(champion)) champion = null;
    for (const pet of group) {
      const f = pet.fighter;
      const dt = Math.min(0.12, Math.max(0, t - (f.routineTick ?? t)));
      f.routineTick = t;
      if (pet.routine?.current === "回血" && !f.downUntil && t - f.impact > 0.5)
        f.hp = Math.min(f.max, f.hp + dt * Math.max(2, f.max * 0.09));
      if (f.downUntil && f.downUntil <= t) {
        f.downUntil = 0;
        f.shieldUntil = t + 1;
        f.hp = f.max;
        f.attackAt = t + 0.48 / (pet.activity ?? 1);
      }
    }
    casts = casts.filter((cast) => {
      if (!group.has(cast.source) || !group.has(cast.target)) return false;
      if (t < cast.end) return true;
      land(cast, group);
      return false;
    });
    advanceJump(group);
    if (phase >= 22) {
      if (!champion)
        champion = crew.reduce((a, b) =>
          a.fighter.score >= b.fighter.score ? a : b,
        );
      return;
    }
    if (phase > 21.25) return;
    for (const source of group) {
      const f = source.fighter;
      if (
        f.downUntil ||
        (f.enterUntil ?? 0) > t ||
        f.attackAt > t ||
        source === jump?.source
      )
        continue;
      const skill = !source.monster && f.charge >= 2 ? nextSkill(f) : null;
      if (skill && (jump || phase + skill.hits.at(-1) + 0.46 >= 22)) continue;
      const foes = beasts.filter(
        (other) =>
          !other.fighter.downUntil && (other.fighter.enterUntil ?? 0) <= t,
      );
      const opponents =
        !source.monster && foes.length && f.turn % 3 !== 2
          ? foes
          : crew.filter(
              (other) => other !== source && !other.fighter.downUntil,
            );
      if (!opponents.length) continue;
      const target = opponents[(f.seed + f.turn) % opponents.length];
      const move =
        skill ||
        (!source.monster && !jump && (f.turn + f.seed) % 2 === 0
          ? meleeCount % 2
            ? kick
            : punch
          : null);
      f.turn++;
      f.attackAt =
        t + (source.monster ? f.relic.delay : 1.85 / source.activity);
      f.charged = t;
      if (move && phase + move.hits.at(-1) + 0.46 < 22) {
        beginJump(source, target, move);
        continue;
      }
      casts.push({
        source,
        target,
        start: t,
        end: t + (f.relic === relics[2] ? 0.42 : 0.69),
      });
    }
  }
  function halo(x, y, r, c) {
    for (let i = 0; i < 48; i++) {
      const a = (i * PI) / 24;
      box(x + cos(a) * r, y + sin(a) * r, 2, 2, c);
    }
  }
  const leaderColors = { entry: "#40fff0", win: "#ff82db", profit: "#ffed63" };
  function fighterGear(o) {
    const { a, x, y, w, h } = o,
      f = a.fighter,
      t = arenaTime;
    const mid = y + h / 2,
      dir = x < S.width() / 2 ? 1 : -1;
    const tint = f.relic.hue;
    const barY = y < 29 ? y + h + 8 : y - 10;
    if (f.downUntil) {
      halo(x, mid, 10 + 3 * sin(t * 8), "#bdaaff");
      for (let i = 0; i < 3; i++)
        star(
          x + sin(t * 5 + i * 2) * 10,
          y - 3 + cos(t * 5 + i * 2) * 2,
          1,
          "#fff677",
        );
      return;
    }
    if (f.stage >= 2) {
      for (let d of [-1, 1]) {
        const offset = w / 2 - 1;
        const flap = sin(a.motion * 9) * 3;
        for (let i = 0; i < 3; i++) {
          const len = (f.stage === 3 ? 13 : 8) - 2 * i;
          line(
            x + d * offset,
            mid + i * 2,
            x + d * (offset + len),
            mid - len + flap + i * 3,
            tint,
            2,
          );
          line(
            x + d * offset,
            mid + i * 2,
            x + d * (offset + len),
            mid - len + flap + i * 3,
            "#fff4eb",
          );
        }
      }
    }
    if (f.stage === 3) {
      sprite(
        ["y...y...y", "yy.ywy.yy", "yyyyyyyyy", ".yyrwryy.", ".ooooooo."],
        x,
        y - 6,
        1,
        palette,
      );
    }
    if (a === champion) {
      glow(x, mid, 26, "#ffdd4166");
      sparks(x, mid, t % 1.1, 14);
    }
    const charge = t - f.charged;
    const dx =
        x + dir * (w / 2 + 4 + (charge < 0.32 ? 4 * sin(charge * 10) : 0)),
      dy = mid - 5 + sin(t * 5 + a.i) * 2;
    glow(dx, dy + 5, charge < 0.35 ? 16 : 9, tint + "99");
    sprite(f.relic.art, dx, dy, dir, palette);
    if (t < f.shieldUntil || t - f.block < 0.22)
      halo(x, mid, w * 0.66 + 4, "#84fff9");
    if (f.slowUntil > t)
      for (let j = -2; j <= 2; j++)
        star(x + j * 4, mid + sin(j * 4 + t) * 6, 2, "#afffff");
    const age = t - f.impact;
    if (age < 0.4) {
      sparks(x, mid, age, 8);
      if (age < 0.18) star(x, mid, 7, "#fffff1");
    }
    if (t - a.promoted < 0.86) {
      const p = (t - a.promoted) / 0.86;
      halo(x, mid, 6 + 23 * p, tint + "b8");
      for (let i = -3; i <= 3; i++)
        star(x + i * 4, mid - 22 * p + sin(i * 4) * 5, 1, tint);
    }
    // Bar width encodes capacity, fill encodes current health.
    const width = round(12 + f.max / 10),
      left = x - floor(width / 2);
    const health = f.hp / f.max;
    box(left - 1, barY - 1, width + 2, 5, ink);
    box(left, barY, width, 3, "#54134a");
    box(
      left,
      barY,
      Math.ceil(health * width),
      2,
      health > 0.5 ? "#42ffab" : health > 0.25 ? "#ffde41" : "#ff396a",
    );
    for (let j = 0; j < f.stage; j++) box(left + j * 4, barY - 3, 3, 2, tint);
    // Match the three leaderboard badge colors. One bot can lead multiple metrics.
    a.leaders.forEach((key, i) => {
      const hue = leaderColors[key];
      const bx = left + width - 2 - i * 5;
      box(bx - 1, barY - 4, 3, 3, ink);
      box(bx, barY - 4, 1, 3, hue);
      box(bx - 1, barY - 3, 3, 1, hue);
      if (sin(t * 5 + i) > 0.55) glow(bx, barY - 3, 5, hue + "99");
    });
  }
  // Follow both moving endpoints, with an arcing return to the current mount position.
  function drawJump(cast, positions) {
    const { source: a, target, move, home, start, duration } = cast;
    const t = arenaTime - start,
      first = move.hits[0],
      last = move.hits.at(-1);
    const dest = positions.get(target);
    if (dest) cast.goal = { x: dest.x, y: dest.y + dest.h / 2, w: dest.w };
    if (!cast.goal) {
      drawPet(a, home.x, home.feet, home.dir, move.name);
      positions.set(a, S.lastTarget());
      return;
    }
    const goal = cast.goal;
    const dir = (cast.dir ??= goal.x > home.x ? 1 : -1);
    const h = a.tile.height * a.size,
      w = 14 * a.size;
    const from = home.feet - h / 2;
    const endX = Math.max(
      w / 2,
      Math.min(S.width() - w / 2, goal.x - dir * (w / 2 + goal.w * 0.4 + 3)),
    );
    const clamp = (n) => Math.max(0, Math.min(1, n));
    const ease = (n) => n * n * (3 - 2 * n);
    const amount = clamp((t - 0.08) / (first - 0.08));
    const back = clamp((t - last - 0.1) / (duration - last - 0.1));
    const progress = ease(amount) * (1 - ease(back));
    const tint = move.hue;
    let x = home.x + (endX - home.x) * progress;
    let y = from + (goal.y - from) * progress;
    let tilt = 0;
    const arc = 4 * amount * (1 - amount);
    y -=
      Math.min(move === kick ? 29 : 13, Math.min(from, goal.y) - h / 2 - 3) *
      arc;
    y -= 4 * back * (1 - back) * 16;
    if (move === kick) tilt = dir * (amount * PI * 2 - 0.45 * progress);
    if (move === combo && t > first && t < last) {
      const beat = (t - first) / 0.21;
      y -= sin(beat * PI) * 10;
      x -= dir * abs(sin(beat * PI)) * 12;
      tilt = dir * sin(beat * PI) * 0.55;
    }
    if (move === meteor && t < first) {
      const rise = ease(clamp(t / 0.49)),
        dive = clamp((t - 0.49) / 0.31) ** 2;
      x = home.x + (endX - home.x) * rise;
      y = from + (h / 2 + 4 - from) * rise + (goal.y - h / 2 - 4) * dive;
      tilt = dir * rise * PI * 2;
      for (let k = 0; k < 6; k++) {
        const angle = t * 11 + (k * PI) / 3,
          radius = 5 + 14 * (1 - dive);
        star(
          x + cos(angle) * radius,
          y + sin(angle) * radius,
          1,
          k % 2 ? tint : "#fff873",
        );
      }
      if (t > 0.49) {
        line(x, 2, x, y, tint + "99", 10);
        line(x, 2, x, y, "#fff3b8", 3);
      }
    }
    y = Math.max(h / 2 + 2, Math.min(H - h / 2 - 3, y));
    // Short pixel echoes trace the actual path, including moving platforms.
    const trail = (cast.trail ??= []);
    if (trail.at(-1)?.time !== arenaTime) trail.push({ time: arenaTime, x, y });
    while (trail.length > 6) trail.shift();
    for (let j = 1; j < trail.length; j++) {
      const prev = trail[j - 1],
        next = trail[j];
      for (const d of [-1, 0, 1])
        line(
          prev.x,
          prev.y + d * j,
          next.x,
          next.y + d * j,
          d ? tint + "99" : "#fff5cd",
          d ? 1 : 2,
        );
      if (j % 2 === 0) {
        S.context().save();
        S.context().globalAlpha = 0.06 * j;
        S.context().drawImage(
          a.tile,
          round(next.x - w / 2),
          round(next.y - h / 2),
          round(w),
          round(h),
        );
        S.context().restore();
      }
    }
    drawPet(a, x, y + h / 2, dir, move.name, false, tilt);
    positions.set(a, S.lastTarget());
    const age = t - (move.hits[cast.index - 1] ?? first);
    const cx = goal.x - dir * goal.w * 0.32,
      cy = goal.y;
    if (t > first - 0.12 && t < last + 0.14) {
      const low = move === kick ? 5 : 0;
      line(x + dir * w * 0.26, y + low, cx, cy, ink, 5);
      line(x + dir * w * 0.26, y + low, cx, cy, tint, 3);
      if (move === kick) {
        line(x, y + low, cx - dir * 3, cy + 4, ink, 4);
        line(cx - dir * 3, cy + 4, cx + dir, cy - 2, tint, 4);
        line(cx, cy + 4, cx + dir * 3, cy - 2, "#fff9c7", 2);
      } else {
        box(cx - 3, cy - 3, 7, 6, ink);
        box(cx - 2, cy - 2, 5, 4, "#fff9c7");
      }
    }
    if (age >= 0 && age < 0.44) {
      const p = age / 0.44;
      glow(cx, cy, 22 - 16 * p, tint + "a6");
      if (age < 0.12) star(cx, cy, 8, "#fffddd");
      sparks(cx, cy, age, move.stage > 1 ? 16 : 8);
      if (move === meteor) {
        for (let j = 0; j < 60; j++) {
          const angle = (j * PI) / 30;
          box(
            cx + cos(angle) * p * 58,
            cy + sin(angle) * p * 17,
            3,
            2,
            j % 2 ? tint : "#ffe478",
          );
        }
      } else {
        for (let j = 0; j < 19; j++) {
          const angle =
            (j - 9) * 0.14 + (move === combo ? cast.index * 2.09 : 0);
          const r = 7 + 13 * p;
          box(
            cx + dir * cos(angle) * r,
            cy + sin(angle) * r,
            2,
            2,
            j % 3 ? tint : "#ffffff",
          );
        }
      }
    }
  }

  function magic(cast, positions) {
    const src = positions.get(cast.source),
      dest = positions.get(cast.target);
    if (!src || !dest) return;
    const { relic, stage } = src.a.fighter;
    const p = (arenaTime - cast.start) / (cast.end - cast.start);
    const arc =
      src.y < 36 || dest.y < 36
        ? -12
        : Math.min(33, abs(src.x - dest.x) * 0.16);
    const origin = src.x + (src.x < S.width() / 2 ? 1 : -1) * (src.w / 2 + 4);
    const ax = origin,
      ay = src.y + src.h / 2;
    const bx = dest.x,
      by = dest.y + dest.h / 2;
    let x, y;
    for (let i = 9; i >= 0; i--) {
      const s = Math.max(0, p - i * 0.013);
      x = ax + (bx - ax) * s;
      y = ay + (by - ay) * s - 4 * s * (1 - s) * arc;
      box(
        x - 1,
        y - 1,
        i < 4 ? 3 : 2,
        i < 4 ? 3 : 2,
        relic.hue + (i < 4 ? "db" : "83"),
      );
    }
    glow(x, y, 8 + stage * 2, relic.hue + "a8");
    if (src.a.monster) {
      halo(x, y, 4, "#ff2958");
      star(x, y, 3, "#fffc67");
    }
    if (relic === relics[0]) star(x, y, 3 + stage, "#fff8b0");
    if (relic === relics[1]) halo(x, y, 2 + stage, "#ffa0f3");
    if (relic === relics[2]) {
      line(x + 3, y - 6, x - 2, y, "#ffff89", 2);
      line(x + 2, y, x - 2, y + 6, "#ffff89", 2);
      box(x - 2, y, 5, 2, "#fffa9c");
    }
    if (relic === relics[3]) {
      for (let j = 0; j < 3; j++) {
        const angle = (j * PI) / 3 + arenaTime * 5;
        line(
          x - cos(angle) * 5,
          y - sin(angle) * 5,
          x + cos(angle) * 5,
          y + sin(angle) * 5,
          "#c7ffff",
        );
      }
    }
    if (stage > 1)
      for (let i = 0; i < stage; i++)
        star(
          x + sin(i * 3 + p * 12) * 7,
          y + cos(i * 3 + p * 12) * 7,
          1,
          "#fffbdc",
        );
  }
  function sync(round, time) {
    roundId = round;
    arenaTime = time;
  }
  function reset(round, sceneIndex, active, time) {
    sync(round, time);
    beasts = active
      ? [0, 1].map((i) => beast((round + sceneIndex + i * 2) % bosses.length, i))
      : [];
    casts = [];
    jump = null;
    champion = null;
    meleeCount = 0;
  }
  function clear() {
    casts = [];
    jump = null;
    champion = null;
  }
  function validate(crew) {
    if (
      jump &&
      (!crew.includes(jump.source) ||
        jump.source.fighter.stage < jump.move.stage ||
        (!jump.target.monster && !crew.includes(jump.target)))
    )
      jump = null;
    if (jump) jump.home = null;
  }
  function handoff(a, hidden, home) {
    if (jump?.source !== a || !hidden) return false;
    jump.home = home;
    return true;
  }
  function update(crew, phase, time) {
    arenaTime = time;
    duel(crew, phase);
  }
  function draw(positions, targetPositions, time) {
    arenaTime = time;
    beasts.forEach((a, i) => {
      const pos = drawBeast(a, i);
      if (pos) positions.set(a, pos);
    });
    if (jump?.home) drawJump(jump, positions);
    for (const cast of casts) magic(cast, positions);
    for (const o of targetPositions) fighterGear(o);
  }
  function participants(crew, active) {
    return active ? [...crew, ...beasts] : crew;
  }
  function skillState(a) {
    return {
      moves: [combo, meteor],
      next: nextSkill(a.fighter),
      active: jump?.source === a ? jump.move : null,
    };
  }
  function display() {
    return {
      special: jump && jump.move.stage > 1 ? jump : null,
      champion,
      combo,
      meteor,
    };
  }
  return {
    sync,
    reset,
    clear,
    validate,
    enter,
    handoff,
    update,
    draw,
    participants,
    skillState,
    display,
    healthText,
    leaderColors,
  };
};

;

/* scene.js */
// Low resolution scenery. Bake the static scenery once per location / size.
(() => {
  "use strict";
  const tr = window.boardText ?? ((text) => text);
  const get = (id) => document.getElementById(id);
  const world = get("world"),
    front = world.getContext("2d", { alpha: false });
  if (!front) return;
  const backdrop = document.createElement("canvas");
  const fadeFrame = document.createElement("canvas");
  const activityFade = 0.48,
    sceneFrameDelay = 1000 / 20,
    particleFrameDelay = 1000 / 8;
  let fadeStarted = -10;
  const H = 120,
    { sin, cos, PI, round, floor, abs } = Math;
  const locations = ["晴海湾", "落日环城", "月下神社"];
  // Beijing is UTC+8. Derive both the location and its end time from the same clock reading.
  function schedule() {
    const hourMs = 3600000;
    const day = 24 * hourMs;
    const local = (Date.now() + 8 * hourMs) % day;
    const hour = local / hourMs;
    const [index, until] =
      hour < 6 ? [2, 6] : hour < 16 ? [0, 16] : hour < 20 ? [1, 20] : [2, 30];
    return { index, delay: until * hourMs - local };
  }
  let scene = schedule().index,
    paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ctx = front,
    W,
    seed,
    beacons = [],
    clock = 0,
    visible = true,
    frameRequest = 0,
    last = performance.now(),
    lastParticles = 0,
    burst;
  const color = (day, dusk, night) => [day, dusk, night][scene];
  const rand = (n) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return floor((seed / 4294967296) * n);
  };
  const ink = "#100d29";
  function box(x, y, w, h, fill) {
    ctx.fillStyle = fill;
    ctx.fillRect(round(x), round(y), round(w), round(h));
  }
  function line(x, y, x2, y2, c, thick = 1) {
    const n = Math.max(1, Math.ceil(Math.max(abs(x2 - x), abs(y2 - y))));
    for (let i = 0; i <= n; i++)
      box(x + ((x2 - x) * i) / n, y + ((y2 - y) * i) / n, thick, thick, c);
  }
  function oval(x, y, a, b, c) {
    for (let j = -b; j <= b; j++) {
      const w = round(a * Math.sqrt(1 - (j * j) / (b * b)));
      box(x - w, y + j, 2 * w + 1, 1, c);
    }
  }
  function glow(x, y, r, c) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, c);
    g.addColorStop(1, c.slice(0, 7) + "00");
    box(x - r, y - r, r * 2, r * 2, g);
  }
  function gradient(y, end, colors) {
    const g = ctx.createLinearGradient(0, y, 0, end);
    colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c));
    return g;
  }
  function star(x, y, r, c) {
    box(x - r, y, r * 2 + 1, 1, c);
    box(x, y - r, 1, r * 2 + 1, c);
  }
  function sky() {
    box(
      0,
      0,
      W,
      H,
      gradient(
        0,
        79,
        color(
          ["#2867c1", "#46cbee", "#b3f6ff", "#ffecc1"],
          ["#180d46", "#602590", "#d04a99", "#ff886e", "#ffe097"],
          ["#08092f", "#20195a", "#3842a0", "#ae77da"],
        ),
      ),
    );
    const x = W * (scene === 2 ? 0.59 : 0.52);
    if (scene !== 0) {
      for (let i = 0; i < W / 2; i++)
        box(rand(W), rand(53), 1, 1, rand(3) ? "#f9e5ff58" : "#ffefff");
    }
    if (scene === 1) {
      glow(x, 40, 85, "#ff604ba6");
      const sun = gradient(10, 72, [
        "#fffab1",
        "#ffce65",
        "#ff714b",
        "#fe267c",
      ]);
      for (let j = -30; j <= 30; j++) {
        if (j > -5 && (j + 5) % 6 < 1 + floor((j + 5) / 11)) continue;
        const half = round(Math.sqrt(930 - j * j));
        box(x - half, 40 + j, 2 * half, 1, sun);
      }
    } else {
      const radius = scene === 2 ? 19 : 12;
      glow(x, 30, 55, scene === 2 ? "#70e2ff8c" : "#fff797bb");
      oval(x, 30, radius, radius, scene === 2 ? "#affcff" : "#ffffde");
      if (scene === 2) {
        oval(x - 2, 28, 16, 16, "#e8ffff");
        for (let i = 0; i < 12; i++)
          oval(
            x + rand(23) - 11,
            30 + rand(22) - 11,
            1 + rand(4),
            1 + rand(3),
            "#9ceaf859",
          );
      }
    }
    for (let i = 0; i < W / 19; i++) {
      const cx = rand(W),
        cy = 6 + rand(54);
      if (abs(cx - x) < 41 && cy < 44) continue;
      const tint = color("#fafffc", "#f996a6", "#776aca");
      for (let j = 0; j < 6; j++) {
        let dx = rand(34),
          l = rand(24) + 3,
          h = scene === 0 ? rand(10) + 2 : rand(5) + 1;
        box(cx + dx, cy - h, l, h, color("#b8e9ff", "#8a3887aa", "#373783a6"));
        box(cx + dx + 2, cy - h - 1, Math.max(1, l - 4), 1, tint);
      }
      box(cx - 6, cy, 53, 1, tint);
    }
  }
  function mountains(base, amp, c, highlight) {
    let noise = 0;
    for (let i = 0; i < W; i++) {
      noise = (noise + rand(3) - 1) * 0.92;
      let y =
        base +
        noise +
        amp * (sin(i * 0.039) + sin(i * 0.077) * 0.42 + sin(i * 0.013) * 0.45);
      box(i, y, 1, 97 - y, c);
      if (cos(i * 0.039) > 0) box(i, y, 1, 1 + rand(4), highlight);
    }
  }
  function sea() {
    box(
      0,
      67,
      W,
      26,
      gradient(
        67,
        93,
        color(
          ["#32bbdf", "#1773ba", "#344fa2"],
          ["#db5093", "#762e92", "#35266a"],
          ["#4661cc", "#201f6c", "#181442"],
        ),
      ),
    );
    for (let i = 0; i < W; i++)
      box(
        rand(W),
        67 + rand(26),
        1 + rand(7),
        1,
        rand(2) ? "#ecd6ff39" : "#17165035",
      );
  }
  function city() {
    for (let layer = 0; layer < 3; layer++) {
      const base = layer === 2 ? 94 : 67;
      for (let x = -8; x < W; ) {
        const wide = layer === 2 ? 13 + rand(22) : 5 + rand(13);
        const dist = abs((x + wide / 2) / W - 0.52);
        let y = base - 4 - rand(17) - Math.min(0.25, dist) * (75 + rand(62));
        if (dist < 0.1) y += 13;
        if (layer === 2 && dist < 0.28) {
          x += wide;
          continue;
        }
        if (layer === 2 && rand(4) === 0) y -= 25;
        const wall = ["#9c397b", "#46236d", "#17143a"][layer];
        const shadow = ["#863477", "#341b58", "#0e0c27"][layer];
        const trim = rand(2) ? "#ff68b1" : "#51e7f6";
        box(x, y, wide, base - y, wall);
        box(x + 1, y - 3, wide / 2, 3, wall);
        box(x + (x < W / 2 ? 0 : wide * 0.71), y, wide * 0.3, base - y, shadow);
        if (layer > 0 && rand(2)) {
          const h = 6 + rand(13);
          box(x + 4, y - h, 1, h, shadow);
          box(x + 2, y - 6, 5, 6, shadow);
          beacons.push([x + 4, y - h]);
        }
        const step = layer === 2 ? 4 : 3;
        for (let j = y + 2; j < base - 1; j += step) {
          for (let k = x + 2; k < x + wide - 2; k += step) {
            if (rand(3))
              box(
                k,
                j,
                step - 2,
                1,
                layer === 0
                  ? "#ffad9b80"
                  : ["#ff9696", "#7264d5", "#372572", "#5db9ff", "#fa6cce"][
                      rand(5)
                    ],
              );
          }
        }
        if (layer === 2) {
          box(x, y, wide, 1, trim);
          box(x + wide - 2, y, 1, 11 + rand(23), trim);
          if (wide > 20) {
            box(x + 2, y + 4, wide - 5, 10, ink);
            for (let j = 0; j < 3; j++) {
              line(x + 5 + 4 * j, y + 6, x + 7 + 4 * j, y + 8, trim);
              line(x + 7 + 4 * j, y + 8, x + 5 + 4 * j, y + 10, trim);
            }
            glow(x + 8, y + 9, 13, trim + "50");
          }
        }
        x += wide + rand(3);
      }
      if (layer === 1) sea();
    }
    // Elevated rail behind the two towers.
    box(W * 0.26, 74, W * 0.51, 2, "#301643");
    box(W * 0.26, 74, W * 0.51, 1, "#91487f");
    for (let i = 1; i <= 4; i++) {
      box(W * (0.26 + i * 0.1) - 1, 76, 3, 8, "#43205e");
      box(W * (0.26 + i * 0.1) - 3, 76, 7, 1, "#43205e");
    }
    // Antenna towers framing the bay
    for (const x of [W * 0.265, W * 0.76]) {
      const y = x < W / 2 ? 23 : 13;
      box(x - 1, y, 1, 36, ink);
      box(x - 3, y + 9, 5, 14, "#241244");
      box(x - 6, y + 15, 11, 4, "#21113e");
      box(x - 6, y + 16, 11, 1, "#ff76cf");
      for (let i = 0; i < 6; i++)
        box(x - i - 3, y + 21 + i * 6, 6 + 2 * i, 6, "#21133f");
      for (let i = 0; i < 9; i++) box(x - 1, y + 23 + i * 4, 2, 2, "#6b88ff");
      box(x - 8, y + 57, 16, 15, ink);
      beacons.push([x - 1, y]);
    }
  }
  function coast() {
    mountains(57, 7, "#789edb", "#bcdff5");
    mountains(64, 5, "#3887b3", "#56bbc2");
    sea();
    for (const x of [W * 0.13, W * 0.84, W * 0.88]) {
      const y = x === W * 0.84 ? 36 : 47;
      box(x - 1, y, 2, 22, "#e6fffb");
      box(x - 2, y + 21, 4, 76 - y - 21, "#f1fff5");
      box(x - 4, 76, 8, 2, "#23619e");
      box(x - 7, 78, 15, 1, "#9ef7fc");
    }
    for (let i = 0; i < 38; i++) {
      const x = W * 0.29 + rand(59) - 30;
      oval(x, 68, 8, 2 + rand(5), "#216394");
      oval(x, 65, 7, 2 + rand(4), "#3eb48f");
    }
    const x = round(W * 0.29);
    for (let j = 0; j < 25; j++) {
      const r = 4 + floor(j / 10);
      box(x - r, 40 + j, r * 2, 1, j > 8 && j < 16 ? "#fa5453" : "#fffbd9");
      box(x - r, 40 + j, 3, 1, "#75457066");
    }
    box(x - 7, 39, 14, 2, "#1b3a68");
    box(x - 4, 33, 8, 6, "#204271");
    box(x - 3, 34, 6, 4, "#fffc92");
    for (let i = 0; i < 5; i++) box(x - i - 1, 28 + i, i * 2 + 2, 1, "#df4357");
    for (let i = 0; i < 3; i++) box(x, 43 + i * 8, 2, 3, "#14386f");
    for (const px of [13, W - 27]) {
      const sign = px < 20 ? 1 : -1;
      for (let i = 0; i < 53; i++)
        box(
          px + sign * sin(i / 20) * 8,
          40 + i,
          4,
          1,
          i % 4 ? "#372855" : "#624064",
        );
      for (let j = 0; j < 10; j++) {
        const a = j * 0.63;
        for (let i = 0; i < 21; i++) {
          const dx = px + cos(a) * i * 1.32,
            dy = 40 + sin(a) * i * 0.62 + i * i * 0.023;
          box(dx, dy, 3, 1 + rand(6), j % 2 ? "#0d5462" : "#197671");
          box(dx, dy, 2, 1, "#4cc582");
        }
      }
    }
  }
  function shrine() {
    mountains(57, 11, "#4a48a2", "#8a79d8");
    mountains(69, 8, "#282763", "#5450a6");
    sea();
    for (const x of [W * 0.16, W * 0.8]) {
      const base = x < W / 2 ? 31 : 17;
      // Pine-covered islands at the feet of both pagodas.
      const shore = base + 54;
      oval(x, shore, 41, 6, "#161335");
      for (let i = 0; i < 36; i++) {
        const tree = x + rand(72) - 36,
          height = 5 + rand(14);
        for (let j = 0; j < height; j++) {
          const radius = floor(j * 0.32);
          box(
            tree - radius,
            shore - height + j,
            2 * radius + 1,
            1,
            i % 2 ? "#211748" : "#181637",
          );
        }
      }
      box(x - 21, shore - 1, 43, 2, "#822e64");
      box(x - 28, shore + 4, 51, 1, "#88517e");
      box(x, base - 10, 1, 20, ink);
      for (let j = 0; j < 4; j++) box(x - 1, base - 3 * j, 3, 1, "#fa998d");
      for (let j = 0; j < 4; j++) {
        const y = base + j * 13,
          r = 9 + j * 2;
        box(x - r, y + 5, r * 2, 12, ink);
        for (let k = -r + 2; k < r; k += 4) box(x + k, y + 10, 2, 4, "#ff9863");
        for (let k = -r - 8; k <= r + 8; k++) {
          const d = abs(k),
            top = y + Math.min(7, d * 0.68) - Math.max(0, d - r - 4) * 0.8;
          box(x + k, top, 1, y + 9 - top, "#191337");
          box(x + k, top, 1, 1, "#9885df");
          box(x + k, y + 9, 1, 1, "#cf466f");
        }
        glow(x, y + 12, 18, "#ff614536");
      }
    }
    const x = round(W * 0.395);
    for (const dx of [-14, 14]) {
      box(x + dx - 2, 46, 5, 42, "#a7285d");
      box(x + dx - 1, 46, 2, 42, "#ff755b");
      box(x + dx - 3, 81, 7, 7, ink);
    }
    box(x - 21, 46, 43, 4, "#eb4a55");
    box(x - 19, 55, 39, 2, "#ff655c");
    box(x - 24, 43, 49, 3, ink);
    box(x - 26, 41, 5, 3, ink);
    box(x + 22, 41, 5, 3, ink);
    box(x - 2, 48, 5, 8, ink);
    box(x, 50, 1, 4, "#ffcb62");
    for (const right of [false, true]) {
      for (let i = 0; i < 54; i++) {
        const dx = rand(53),
          y = rand(28) - 4 + dx * 0.38;
        const x = right ? W - dx : dx;
        oval(x, y, 11, 6, "#802667");
        oval(x, y - 4, 8, 4, rand(2) ? "#db407c" : "#ab3683");
        for (let k = 0; k < 10; k++)
          box(x + rand(18) - 9, y - rand(10), 2, 1, "#fc91ae");
      }
      const base = right ? W : 0,
        d = right ? -1 : 1;
      line(base, 60, base + d * 28, 30, ink, 4);
      line(base + d * 25, 34, base + d * 48, 25, ink, 2);
      line(base + d * 20, 39, base + d * 15, 22, ink, 2);
      for (let j = 0; j < 22; j++) {
        const dx = rand(55);
        oval(
          base + d * dx,
          12 + dx * 0.24 + rand(12),
          5,
          3,
          j % 2 ? "#ab2874" : "#ed528c",
        );
      }
    }
  }
  // The shoreline curves into the bay. Leave open water for the surfers.
  const shore = (x) => 104 + 6 * sin(x * 0.028) - 16 * ((2 * x) / W - 1) ** 4;
  function beach() {
    box(0, 82, W, 38, gradient(82, 120, ["#107dcc", "#21d5d0", "#9af1cb"]));
    for (let x = 0; x < W; x++) {
      const y = shore(x);
      box(x, y, 1, 120 - y, "#ffb879");
      box(x, y + 3, 1, 120 - y, "#ffe5a2");
      if (!rand(3))
        box(x, y + 5 + rand(13), 2, 1, rand(2) ? "#ffb685" : "#fff7c2");
    }
    for (const x of [13, W - 23]) {
      oval(x, 92, 21, 5, "#2c5c71");
      oval(x, 90, 17, 4, "#2ca57c");
      for (let i = 0; i < 18; i++)
        line(
          x + i - 10,
          91,
          x + i * 2 - 20,
          86 - rand(6),
          i % 2 ? "#67da74" : "#148478",
        );
    }
    const x = round(W * 0.085),
      y = round(shore(x) + 6);
    oval(x, y, 15, 2, "#dc8566");
    line(x, y, x - 4, y - 24, "#73335b", 2);
    for (let j = -18; j <= 18; j++) {
      const top = y - 17 - round(Math.sqrt(324 - j * j) * 0.58);
      const stripe = floor((18 + j) / 6);
      box(
        x - 4 + j,
        top,
        1,
        y - 15 - top + 2 * sin((j * PI) / 6) ** 2,
        stripe % 2 ? "#fffad7" : "#ff365f",
      );
      box(x - 4 + j, top, 1, 1, "#ffb899");
    }
    for (let i = 0; i < W / 37; i++) {
      const px = rand(W),
        py = shore(px) + 6 + rand(7);
      if (i % 3) box(px, py, 3, 1, "#fffdf0");
      else {
        star(px, py, 2, "#ff6656");
        box(px, py, 1, 1, "#ffeebe");
      }
    }
  }
  function tide(t) {
    for (let x = 0; x < W; x += 2) {
      const y = shore(x) + sin(t * 1.9 + x * 0.054) * 2 + sin(x * 0.23 + t * 2);
      box(x, y - 4, 2, 5, "#89f1dc");
      box(x, y, 2, 1 + (sin(x * 2 + t * 2) > 0), "#fffcee");
      if (sin(x * 0.14 + t) > 0.5) box(x, y - 4, 2, 1, "#e1ffff");
    }
    for (let i = 0; i < W / 5; i++) {
      const x = (i * 151 + 5 * t) % W,
        y = 83 + ((i * 13) % 16);
      if (y < shore(x) - 6)
        box(x, y, 3 + sin(t * 3 + i) * 3, 1, i % 4 ? "#adfffeba" : "#0969b788");
    }
  }

  // Vermilion arched bridge reflected in a lily pond.
  const bridgeY = (u) => 110 - 18 * (1 - u * u);
  function garden() {
    box(0, 88, W, 32, gradient(88, 120, ["#2b246d", "#181646", "#080e34"]));
    for (let i = 0; i < W / 2; i++)
      box(
        rand(W),
        89 + rand(30),
        1 + rand(8),
        1,
        rand(2) ? "#6944ae66" : "#2e83cd55",
      );
    for (const side of [-1, 1]) {
      const edge = side < 0 ? 0 : W;
      for (let i = 0; i < 50; i++) {
        const x = edge - side * rand(round(W * 0.23)),
          y = 95 + rand(21);
        oval(x, y, 11, 7, ink);
        oval(x, y - 4, 9, 3, "#31266c");
        box(x - 4, y - 7, 6, 1, "#8072cd");
        line(
          x,
          y,
          x + rand(9) - 4,
          y - rand(16),
          rand(2) ? "#147780" : "#124565",
        );
      }
      const x = edge - side * round(W * 0.095);
      box(x - 4, 84, 9, 20, "#201941");
      box(x - 4, 85, 2, 14, "#665289");
      for (let j = 0; j < 4; j++)
        box(x - 6 - j, 98 + 2 * j, 13 + j * 2, 2, j % 2 ? ink : "#66568d");
      box(x - 7, 82, 15, 4, ink);
      box(x - 6, 72, 13, 11, ink);
      box(x - 4, 73, 9, 9, "#ff934a");
      box(x - 2, 74, 5, 7, "#fff492");
      box(x, 73, 1, 9, "#a93548");
      for (let j = 0; j < 7; j++)
        box(x - j * 1.6, 65 + j, 1 + j * 3.2, 2, j % 2 ? ink : "#393275");
      box(x - 1, 63, 3, 4, "#7062ae");
      glow(x, 77, 21, "#ff803185");
    }
    const half = round(W * 0.31),
      cx = round(W * 0.44);
    for (let i = -half; i <= half; i++) {
      const x = cx + i,
        y = bridgeY(i / half);
      if (i % 22 === 0) {
        box(x - 1, y - 14, 3, 15, "#a3254a");
        box(x - 1, y - 14, 1, 13, "#ff7749");
        box(x - 2, y - 16, 5, 3, ink);
        box(x - 1, y - 17, 3, 2, "#ffda72");
      }
      for (const dy of [-12, -7, 0]) {
        box(x, y + dy, 1, dy ? 3 : 7, "#9c1940");
        box(x, y + dy, 1, 1, dy ? "#ff805b" : "#ffd481");
      }
      box(x, y + 3, 1, 2, "#eb3b51");
      box(x, y + 6, 1, 3, ink);
      if (i % 4 === 0) box(x, y, 1, 2, ink);
    }
    for (let i = 0; i < W / 22; i++) {
      const x = rand(W),
        y = 112 + rand(8);
      oval(x, y, 4 + rand(6), 2, "#17636b");
      box(x - 4, y - 1, 6, 1, "#4bd5a8");
      if (i % 3 === 0) {
        oval(x, y - 2, 4, 1, "#f14698");
        for (let j = -1; j <= 1; j++)
          oval(x + 3 * j, y - 4 + abs(j), 1, 2, "#ff91ce");
        box(x - 1, y - 3, 3, 1, "#fff2a9");
      }
    }
  }
  function fireflies(t) {
    for (let i = 0; i < W / 17; i++) {
      const x = (i * 97 + sin(t + i) * 8 + W) % W,
        y = 91 + sin(i * 32 + t * 0.77) * 21;
      if (sin(t * 2 + i * 7) < 0) continue;
      glow(x, y, 6, "#adff64a8");
      box(x, y, 1, 1, "#efffac");
    }
    for (let i = 0; i < 26; i++) {
      const x = W * 0.44 + sin(i * 5) * W * 0.18 + sin(i + t) * 3;
      box(
        x,
        104 + ((i * 7) % 16),
        3 + 2 * cos(i + t * 2),
        1,
        i % 3 ? "#8976ff85" : "#ff89b85a",
      );
    }
  }
  function road() {
    const edge = "#fa60b7";
    box(0, 92, W, 28, "#11112a");
    box(0, 94, W, 19, gradient(94, 112, ["#3a3261", "#231f48", "#171531"]));
    box(0, 91, W, 2, ink);
    box(0, 91, W, 1, edge);
    for (let x = 0; x < W; x += 15) {
      box(x, 84, 2, 8, ink);
      box(x, 84, 1, 7, "#685886");
    }
    box(0, 83, W, 2, ink);
    box(0, 83, W, 1, "#ada7ea");
    box(0, 87, W, 1, "#46386b");
    for (let x = 0; x < W; x += 29) {
      box(x, 101, 13, 1, "#9687bc");
      box(x + 13, 101, 2, 1, "#565682");
      box(x, 116, 26, 1, edge);
      box(x, 117, 26, 1, edge + "55");
    }
    for (let j = 0; j < W / 2; j++)
      box(rand(W), 95 + rand(18), rand(4) + 1, 1, "#847bbf32");
    for (const x of [W * 0.064, W * 0.924]) {
      box(x, 60, 2, 33, ink);
      box(x - 1, 87, 4, 7, ink);
      line(x, 61, x + 5, 56, ink, 2);
      box(x + 6, 56, 9, 2, ink);
      box(x + 7, 58, 7, 1, "#fefeca");
      glow(x + 10, 59, 14, "#fff59677");
    }
  }
  function build() {
    if (!world.clientWidth || !world.clientHeight) return;
    W =
      world.width =
      backdrop.width =
      fadeFrame.width =
        round((H * world.clientWidth) / world.clientHeight);
    world.height = backdrop.height = fadeFrame.height = H;
    ctx = backdrop.getContext("2d");
    seed = 1567 + scene;
    beacons = [];
    sky();
    [coast, city, shrine][scene]();
    [beach, road, garden][scene]();
    ctx = front;
    get("scene-name").textContent = tr(locations[scene]);
    paint();
  }
  function atmosphere(t) {
    const x = W * (scene === 2 ? 0.59 : 0.52);
    for (let i = 0; i < W / 5; i++) {
      const y = 68 + (i % 14),
        dx = sin(i * 91) * W * 0.24 + sin(i * 4 + t * 1.8) * 5;
      if (abs(dx) < W * (scene === 2 ? 0.115 : 0.19))
        box(
          x + dx,
          y,
          2 + sin(i * 3 + t * 3) * 2,
          1,
          abs(dx) < W * 0.07 ? "#fff3c58c" : "#ffeef13a",
        );
    }
    if (scene !== 0) {
      for (let i = 0; i < 16; i++) {
        const h = sin(t * 2 + i * 13);
        if (h > 0.45)
          star(
            (i * 173 + 71) % W,
            (i * 47 + 9) % 39,
            h > 0.93 ? 2 : 1,
            "#a6ffff",
          );
      }
      const f = t % 8;
      if (f < 1.1) {
        const sx = W * 0.72 - 96 * f,
          sy = 4 + 40 * f;
        for (let i = 0; i < 25; i++)
          box(sx + i, sy - i * 0.42, 1, 1, i < 6 ? "#ffffff" : "#bcecff8a");
        star(sx, sy, 2, "#ffffff");
      }
    }
    if (scene === 0) {
      for (const x of [W * 0.13, W * 0.84, W * 0.88]) {
        const y = x === W * 0.84 ? 36 : 47;
        for (let j = 0; j < 3; j++) {
          const a = t * 1.18 + x + (2 * PI * j) / 3;
          line(x, y, x + cos(a) * 17, y + sin(a) * 17, "#fffef2");
          line(x, y, x + cos(a) * 10, y + sin(a) * 10, "#ffffff", 2);
        }
        box(x - 1, y - 1, 3, 3, "#4462a6");
      }
      for (let i = 0; i < 8; i++) {
        const x = ((12 * t + i * 10) % (W + 130)) - 55,
          y = 20 + sin(t * 0.5 + i) * 3 + abs(i - 4) * 2;
        const flap = round(sin(t * 6 + i) * 2);
        for (const d of [-1, 1]) line(x, y, x + d * 3, y + flap, "#143675");
      }
      const bx = W * 0.34 + ((t * 3) % (W * 0.36)),
        by = 73 + sin(t * 2);
      box(bx - 7, by, 16, 2, "#15436d");
      for (let q = 0; q < 11; q++)
        box(bx - q * 0.5, by - 12 + q, q * 0.5 + 1, 1, "#fff6d5");
      line(bx + 1, by - 11, bx + 1, by, "#542f55");
      box(bx + 1, by - 10, 4, 2, "#ff624f");
      box(bx - 12, by + 2, 15, 1, "#ccffff");
    } else if (scene === 1) {
      const start = round(W * 0.265) + 8,
        end = round(W * 0.76) - 8;
      ctx.save();
      ctx.beginPath();
      ctx.rect(start, 67, end - start, 7);
      ctx.clip();
      const left = start + ((t * 38 + W * 0.21) % (end - start + 180)) - 96;
      for (let car = 0; car < 4; car++) {
        const px = left + car * 23;
        box(px, 69, 22, 5, "#271c56");
        box(px + 1, 68, 20, 1, "#c36bb5");
        box(px, 73, 22, 1, "#f4559a");
        for (let i = 0; i < 5; i++)
          box(px + 2 + i * 4, 70, 3, 2, i === 1 ? "#ac76ed" : "#75e0ff");
      }
      box(left + 91, 71, 2, 2, "#fffbad");
      ctx.restore();
      beacons.forEach(([x, y], i) => {
        if (sin(i + t * 3) > 0.1) {
          box(x, y - 1, 1, 2, "#ffceea");
          glow(x, y, 5, "#ff2c86be");
        }
      });
      for (let i = 0; i < 3; i++) {
        const p = ((t * (15 + i * 7) + i * 151) % (W + 80)) - 40;
        const x = i === 1 ? W - p : p,
          y = 25 + 18 * i + sin(t + i) * 2;
        const c = i === 1 ? "#ff88cd" : "#72ffff";
        box(x - 7, y, 14, 2, "#231537");
        box(x - 3, y - 2, 7, 2, "#573578");
        box(x - 2, y - 2, 5, 1, c);
        box(x - 5, y + 2, 10, 1, c);
        box(i === 1 ? x + 7 : x - 23, y, 16, 1, c + "88");
        glow(x, y + 1, 7, c + "66");
      }
    } else {
      for (let i = 0; i < 20; i++) {
        const x = (47 * i + sin(t + i) * 4) % W,
          y = 80 - ((t * 3 + i * 17) % 82);
        box(x, y, 4, 5, "#ff5d60");
        box(x + 1, y + 2, 2, 3, "#fff593");
        box(x + 1, y + 5, 2, 1, ink);
        glow(x + 2, y + 3, 8, "#ff9a4878");
      }
      for (let i = 0; i < 52; i++) {
        const y = (i * 33 + t * (4 + (i % 5))) % 104;
        box(
          (i * 137 + t * 6 + sin(y / 5 + i) * 3) % W,
          y,
          1 + sin(i + t),
          1,
          "#ffa8de",
        );
      }
    }
  }

  // One character per pixel, with independent ears, paws and tails.
  const pets = [
    [
      "..##.....##...",
      "..#o#...#o#...",
      "..#op###po#...",
      "..#oooyyyoo#..",
      ".#oooyyyyyoo#.",
      ".#oyyyyyyyyy#.",
      ".#yyy#yyyy#y#.",
      ".#yyy#yyyy#y#.",
      ".#yppwww#wwp#.",
      "..#wwwwwwww#..",
      "...##rrrrr#...",
      "..#oooywwyo#..",
      "..#oyyywwwy#..",
      "...########...",
    ],
    [
      "...##...##....",
      "..#ww#.#ww#...",
      "..#wp#.#wp#...",
      "..#wp#.#wp#...",
      "..#ww###ww#...",
      "..#wwwwwwww#..",
      ".#wwwwwwwwww#.",
      ".#wwwwwwwwww#.",
      ".#www#wwww#w#.",
      ".#www#wwww#w#.",
      ".#wppwwwrwwp#.",
      "..#wwwwwwww#..",
      "...##bbbbb#...",
      "...#wllwww#...",
      "..#lwwwwwww#..",
      "...########...",
    ],
    [
      "...##....##...",
      "..#mm####mm#..",
      ".#mmmbbbbbmm#.",
      ".#mmbbbbbbbm#.",
      ".#mmbllbbllm#.",
      ".#mmbl#bbb#b#.",
      "..##bl#bbb#b#.",
      "...#bbwww#ww#.",
      "...#bwwwprw#..",
      "....#rrrrr#...",
      "...#mbbwwbb#..",
      "..#mbbbwwwb#..",
      "...########...",
    ],
    [
      "..###....###..",
      ".#vv######vv#.",
      ".#vwwwwwwwwv#.",
      "..#wwwwwwww#..",
      ".#wwwwwwwwww#.",
      ".#wvvvwwvvvw#.",
      ".#wv#vwwv#vw#.",
      ".#wvpwwwpwww#.",
      "..#www##www#..",
      "...#wwwwww#...",
      "..#vvaaaavv#..",
      "..#vvwwwwvv#..",
      "...########...",
    ],
    [
      "..###....###..",
      ".#wgw#..#wgw#.",
      ".#w#w####w#w#.",
      ".#wwwggggwww#.",
      "#gggggggggggg#",
      "#gpggggggggpg#",
      "#ggg######ggg#",
      ".#ggwwwwwwgg#.",
      "..##wwwwww##..",
      "..#ggoooogg#..",
      ".#ggwwwwwwgg#.",
      ".#ggwwwwwwgg#.",
      "..##########..",
    ],
    [
      ".#r#......#r#.",
      ".#rp######pr#.",
      "..#pppppppp#..",
      "##pppppppppp##",
      "rrppwwwwwwpprr",
      "##pw#wwww#wp##",
      ".#pw#wwww#wp#.",
      "#rpwpwwwwpwpr#",
      "##ppww##wwpp##",
      "..#ppwwwwpp#..",
      "...#bbbbbb#...",
      "..#ppwwwwpp#..",
      "..#ppwwwwpp#..",
      "...########...",
    ],
  ];
  const palette = {
    v: "#514076",
    a: "#bc8dff",
    g: "#5af1ab",
    "#": ink,
    w: "#fff9e6",
    p: "#ff99b1",
    r: "#ff386b",
    o: "#ff802d",
    y: "#ffda65",
    b: "#63dafa",
    l: "#ced5ff",
    m: "#4263b3",
  };
  function sprite(rows, x, y, dir, colors) {
    for (let j = 0; j < rows.length; j++) {
      const row = rows[j];
      for (let i = 0; i < row.length; i++)
        if (colors[row[i]])
          box(
            x + dir * (i - floor(row.length / 2)),
            y + j,
            1,
            1,
            colors[row[i]],
          );
    }
  }
  // Identity uses the public strategy name, independent of the current ranking.
  const animals = ["猫", "兔", "垂耳犬", "熊猫", "树蛙", "六角恐龙"];
  // Keep the two hash streams separate so species and hue vary independently.
  function nameHash(name, seed) {
    let h = seed;
    for (const c of name.normalize("NFKC").trim().toLowerCase())
      h = Math.imul(h ^ c.codePointAt(0), 16777619);
    return (h ^ (h >>> 16)) >>> 0;
  }
  // Derive hues from public names (never rank) and spread the roster evenly
  // around the color wheel so no two strategies end up with similar colors.
  function assignHues(names) {
    const ordered = [...new Set(names)]
      .map((name) => ({ name, hash: nameHash(name, 526) }))
      .sort((a, b) => a.hash - b.hash || a.name.localeCompare(b.name));
    const count = Math.max(1, ordered.length);
    const slot = 360 / count;
    const seed = ordered.reduce((h, e) => Math.imul(h ^ e.hash, 16777619) >>> 0, 526);
    const offset = Math.floor(seed % slot);
    return new Map(
      ordered.map((e, i) => [e.name, Math.round((offset + (i * 360) / count) % 360)]),
    );
  }
  const label = get("pet-label");
  let actors = [],
    targets = [],
    selected = -1,
    highlighted = -1,
    pointed = -1,
    lastRosterKey = "",
    onPick;
  function paintActor(a, hue) {
    const { type } = a;
    const rows = pets[type],
      colors = { ...palette };
    const accent = "hsl(" + hue + " 100% 71%)";
    const shadow = "hsl(" + ((hue + 330) % 360) + " 83% 46%)";
    const trim = "hsl(" + ((hue + 135) % 360) + " 98% 70%)";
    colors[["y", "w", "b", "w", "g", "p"][type]] = accent;
    colors[["o", "l", "m", "v", "o", "r"][type]] = shadow;
    colors[["r", "b", "r", "a", "p", "b"][type]] = trim;
    const tile = a.tile ?? document.createElement("canvas");
    tile.width = 14;
    tile.height = rows.length;
    const brush = tile.getContext("2d");
    brush.clearRect(0, 0, tile.width, tile.height);
    rows.forEach((row, y) =>
      [...row].forEach((ch, x) => {
        if (colors[ch]) {
          brush.fillStyle = colors[ch];
          brush.fillRect(x, y, 1, 1);
        }
      }),
    );
    a.hue = hue;
    a.accent = accent;
    a.tile = tile;
  }
  function makeActor(stat) {
    return { name: stat.name, type: nameHash(stat.name, 52) % pets.length };
  }
  window.strategyPets = {
    result,
    update(stats, index, pick) {
      if (index !== selected && playing?.replay) playing = null;
      selected = index;
      onPick = pick;
      const existing = new Map(actors.map((a) => [a.name, a]));
      const hovered = actors[highlighted]?.name;
      const rosterKey = stats.map((s) => s.name).sort().join("\n");
      const hues =
        rosterKey !== lastRosterKey ? assignHues(stats.map((s) => s.name)) : null;
      lastRosterKey = rosterKey;
      actors = stats.map((stat) => {
        const a = existing.get(stat.name) ?? makeActor(stat);
        if (hues || !a.tile) paintActor(a, hues ? hues.get(stat.name) : a.hue);
        const g = stat.growth ?? {
          xp: 0,
          level: 1,
          stage: 1,
          display: "0",
          title: tr("初始"),
        };
        if (a.growth && g.level > a.growth.level) {
          a.promoted = arenaTime;
          a.promotion =
            g.stage > a.growth.stage
              ? g.stage === 3
                ? "觉醒"
                : "进化"
              : "升级";
        }
        a.growth = g;
        const {
          maxHp = 60,
          activity = 0.65,
          size = 1,
          leaders = [],
          entry = null,
          win = null,
          boost = 1,
          boostReason = "",
          liveEnabled = true,
        } = stat;
        // Combat stats persist, but only the occasional friendly-match round uses them.
        const f = a.fighter;
        if (f) {
          if (g.stage < 2) f.charge = 0;
          if (g.stage < 3) f.lastSkill = null;
          f.stage = g.stage;
          if (f.max !== maxHp) {
            f.hp = (f.hp / f.max) * maxHp;
            f.max = maxHp;
          }
          if (f.attackAt > arenaTime && a.activity !== activity)
            f.attackAt =
              arenaTime + ((f.attackAt - arenaTime) * a.activity) / activity;
        }
        a.motion ??= clock;
        a.lastTick ??= clock;
        const amount = stat.settled
          ? (stat.total > 0 ? "+" : "") + stat.total.toFixed(4) + " U"
          : "暂无结算";
        return Object.assign(a, {
          i: stat.i,
          size,
          amount,
          total: stat.total,
          settled: stat.settled,
          maxHp,
          activity,
          leaders,
          entry,
          win,
          boost,
          boostReason,
          liveEnabled,
        });
      });
      lastReport = -1;
      highlighted = actors.findIndex((a) => a.name === hovered);
      if (!actors.length) {
        battle?.close();
        if (playing) playing = null;
        queue.length = 0;
      }
      paint();
    },
    icon(index) {
      const icon = document.createElement("canvas");
      icon.width = icon.height = 18;
      const { tile } = actors[index];
      icon.getContext("2d").drawImage(tile, 2, round((18 - tile.height) / 2));
      icon.setAttribute("aria-hidden", "true");
      return icon;
    },
    accent(index) {
      return actors[index].accent;
    },
    species(index) {
      return tr(animals[actors[index].type]);
    },
    order(index) {
      if (actors[index] && !paused && visible) actors[index].orderAt = clock;
    },
    highlight(index) {
      highlighted = index;
      paint();
    },
  };
  function pet(a, x, feet, dir, action, walk = false) {
    if (!a) return;
    a.currentActivity = action;
    // Combat movement still uses the original mount handoff during friendly matches.
    if (combatActive && combat.handoff(a, outcome.hidden, { x, feet, dir })) return;
    drawPet(a, x, feet, dir, action, walk);
  }
  const routineBlend = 0.38;
  let combatActive = false;
  function desiredRoutine(a) {
    const f = a.fighter;
    if (combatActive && f?.downUntil) return "回血";
    if (!a.liveEnabled || a.boost <= 0.05 || a.boostReason === "cooldown")
      return "休息";
    if (combatActive && f && f.hp < f.max * 0.48) return "回血";
    if (combatActive) return "战斗";
    if (a.settled && a.total < -1e-8) return "回血";
    if (a.boost < 0.92) return "偷懒";
    if (a.boost > 1.08) return "训练";
    return "休闲";
  }
  function updateRoutine(a) {
    const next = desiredRoutine(a);
    if (!a.routine) {
      a.routine = {
        current: next,
        previous: next,
        changed: arenaTime - routineBlend,
        holdUntil: arenaTime + 0.7,
      };
      return;
    }
    const r = a.routine;
    if (next !== r.current && arenaTime >= r.holdUntil) {
      r.previous = r.current;
      r.current = next;
      r.changed = arenaTime;
      r.holdUntil = arenaTime + (next === "回血" ? 1.2 : 0.7);
    }
  }
  function routinePose(name, age) {
    if (name === "休息")
      return {
        dy: 0.8 + sin(age * 2.5) * 0.45,
        tilt: -0.025 + sin(age * 1.8) * 0.018,
        sy: 0.97,
      };
    if (name === "偷懒")
      return { dy: 1.2, tilt: sin(age * 1.7) * 0.075, sy: 0.94 };
    if (name === "训练")
      return {
        dy: -abs(sin(age * 7)) * 1.8,
        tilt: sin(age * 7) * 0.045,
        sy: 1,
      };
    if (name === "回血")
      return { dy: sin(age * 3) * 0.55, tilt: 0, sy: 1 + sin(age * 4) * 0.012 };
    return { dy: 0, tilt: 0, sy: 1 };
  }
  function routineEffects(a, name, weight, x, top, w, h, dir) {
    if (name === "休闲" || weight <= 0.01) return;
    const age = clock + a.i * 0.37;
    ctx.save();
    if (name === "休息") {
      for (let i = 0; i < 2; i++) {
        const p = (age * 0.38 + i * 0.5) % 1;
        ctx.globalAlpha = weight * sin(p * PI);
        const zx = x + dir * (w * 0.38 + p * 7),
          zy = top - 2 - p * 11;
        box(zx - 2, zy, 5, 1, "#d8c8ff");
        line(zx + 2, zy + 1, zx - 2, zy + 4, "#d8c8ff");
        box(zx - 2, zy + 5, 5, 1, "#d8c8ff");
      }
    } else if (name === "偷懒") {
      ctx.globalAlpha = weight * 0.85;
      for (let i = 0; i < 3; i++)
        box(x - 5 + i * 4, top - 7 - sin(age * 2 + i) * 1.5, 2, 2, "#ffe59a");
      box(x + dir * (w / 2 + 3), top + 3 + (age * 4) % 5, 2, 3, "#80eaff");
    } else if (name === "训练") {
      const reach = abs(sin(age * 6));
      ctx.globalAlpha = weight;
      for (const side of [-1, 1]) {
        line(
          x + side * w * 0.25,
          top + h * 0.58,
          x + side * (w * 0.5 + 4),
          top + h * (0.55 - reach * 0.4),
          ink,
          3,
        );
        line(
          x + side * w * 0.25,
          top + h * 0.58,
          x + side * (w * 0.5 + 4),
          top + h * (0.55 - reach * 0.4),
          a.accent,
          1,
        );
      }
      if (reach > 0.8) star(x, top - 4, 2, "#fff29a");
      ctx.globalAlpha = weight * 0.75;
      box(x + dir * (w / 2 + 3), top + 1 + (age * 7) % 6, 2, 2, "#83efff");
    } else if (name === "回血") {
      ctx.globalAlpha = weight;
      glow(x, top + h / 2, w * 0.8, "#52ffa588");
      for (let i = 0; i < 3; i++) {
        const p = (age * 0.45 + i / 3) % 1;
        ctx.globalAlpha = weight * sin(p * PI);
        const px = x + sin(age * 2 + i * 2.1) * w * 0.55,
          py = top + h * (1 - p);
        box(px - 2, py, 5, 1, "#72ffc0");
        box(px, py - 2, 1, 5, "#d9ffe8");
      }
    }
    ctx.restore();
  }
  function drawPet(a, x, feet, dir, action, walk = false, tilt = 0) {
    const s = a.size,
      w = round(14 * s),
      h = round(a.tile.height * s);
    const f = a.fighter;
    const hit = arenaTime - (f?.impact ?? -10);
    if (combatActive && hit < 0.35) {
      const recoil = sin((hit * PI) / 0.35);
      x += (x < W / 2 ? -1 : 1) * recoil * 7;
      feet -= recoil * 5;
    }
    const age = clock - (a.orderAt ?? -10);
    if (age < 1.3) {
      feet -= 8 * sin(PI * Math.min(1, age * 2));
      const py = Math.max(1, feet - h - 11 - 5 * age);
      glow(x, py + 4, 15, "#58ffe2");
      box(x - 5, py, 11, 9, ink);
      line(x - 3, py + 4, x - 1, py + 6, "#63ffdd", 2);
      line(x - 1, py + 6, x + 3, py + 2, "#63ffdd", 2);
    }
    x = round(x);
    feet = round(feet);
    const top = feet - h;
    const focus =
      pointed >= 0 ? pointed : highlighted >= 0 ? highlighted : selected;
    const active = focus === a.i;
    if (active) {
      glow(x, feet - h / 2, w, "#77fff880");
      for (let k = 0; k < 3; k++)
        box(x - 3 + k, top - 6 + k, 7 - k * 2, 1, "#81fffb");
    }
    const step = walk ? floor(a.motion * 9) % 2 : 0;
    if (walk && a.type <= 2) {
      line(x - dir * w * 0.25, feet - 4, x - dir * w * 0.59, feet - 5, ink, 3);
      line(
        x - dir * w * 0.58,
        feet - 4,
        x - dir * w * 0.74,
        feet - 7 + sin(a.motion * 9) * 2,
        a.accent,
        2,
      );
    }
    const routine = a.routine ?? {
      current: "休闲",
      previous: "休闲",
      changed: arenaTime - routineBlend,
    };
    const transition = Math.max(
      0,
      Math.min(1, (arenaTime - routine.changed) / routineBlend),
    );
    const blend = transition * transition * (3 - 2 * transition);
    const phase = clock + a.i * 0.37;
    const drawPose = (name, alpha) => {
      if (alpha <= 0.01) return;
      const pose = routinePose(name, phase);
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.globalAlpha = (combatActive && f?.downUntil ? 0.36 : 1) * alpha;
      ctx.translate(x, top - step + pose.dy);
      ctx.translate(0, h / 2);
      ctx.rotate(tilt + pose.tilt);
      ctx.scale(dir, pose.sy);
      ctx.translate(0, -h / 2);
      ctx.drawImage(a.tile, -floor(w / 2), 0, w, h);
      ctx.restore();
    };
    if (routine.previous !== routine.current && blend < 1) {
      drawPose(routine.previous, 1 - blend);
      drawPose(routine.current, blend);
    } else drawPose(routine.current, 1);
    routineEffects(a, routine.previous, 1 - blend, x, top, w, h, dir);
    routineEffects(a, routine.current, blend, x, top, w, h, dir);
    if (walk)
      for (const d of [-1, 1]) {
        const px = x + d * (step ? 4 : 2) * s;
        box(px - 1, feet - 2, 4, 3, ink);
        box(px, feet - 2, 2, 2, "#fff1d6");
      }
    targets.push({
      a,
      x,
      y: top,
      w,
      h,
      action,
      routine: routine.current,
      active,
    });
  }
  function showLabel() {
    const target = targets.find((o) => o.active);
    if (!target) {
      label.hidden = true;
      return;
    }
    const { a, x, y, h, action, routine } = target;
    const text = [
      a.name,
      tr(a.amount),
      "Lv." + a.growth.level,
      tr(routine),
      tr(action),
    ].join(" · ");
    if (label.textContent !== text) label.textContent = text;
    label.hidden = false;
    const width = world.clientWidth;
    const half = label.offsetWidth / 2 + 4;
    const left = Math.max(half, Math.min(width - half, (x * width) / W));
    const below = y < 24 || (y < 45 && left - half < 207);
    label.style.left = left + "px";
    label.style.top =
      ((below ? Math.min(119, y + h + 20) : y - 8) * world.clientHeight) / H +
      "px";
  }
  function hit(e) {
    const x = (e.offsetX * W) / world.clientWidth,
      y = (e.offsetY * H) / world.clientHeight;
    for (let i = targets.length - 1; i >= 0; i--) {
      const target = targets[i];
      if (
        abs(target.x - x) <= target.w / 2 + 4 &&
        y >= target.y - 3 &&
        y <= target.y + target.h + 5
      )
        return target.a.i;
    }
    return -1;
  }
  world.onpointermove = (e) => {
    if (e.pointerType !== "mouse") return;
    const i = hit(e);
    if (i !== pointed) {
      pointed = i;
      world.style.cursor = i < 0 ? "crosshair" : "pointer";
      paint();
    }
  };
  world.onpointerleave = () => {
    pointed = -1;
    paint();
  };
  function sparks(x, y, age, n) {
    const f = age * 1.45;
    if (f < 0 || f >= 1) return;
    for (let i = 0; i < n; i++) {
      const a = (2 * PI * i) / n,
        r = (14 + (i % 4) * 6) * f;
      const col = ["#ff6eba", "#faff81", "#67ffef", "#ffffff"][i % 4];
      star(
        x + cos(a) * r,
        y + sin(a) * r - 24 * f + 26 * f * f,
        round(2 * (1 - f)),
        col,
      );
    }
  }
  // Dip smoothly under the scene label and replay button near the edges.
  function flightY(a, x, y) {
    const edge = Math.min(x, W - x);
    const clearance = Math.min(
      1,
      Math.max(0, (115 - edge) / 32, (84 - abs(x - W / 2)) / 38),
    );
    return Math.max(y, a.tile.height * a.size + 5 + 24 * clearance);
  }
  function plane(a, t, spot) {
    const angle = t * 0.44 + 0.68,
      home = spot ?? W * 0.55,
      x = Math.max(
        24,
        Math.min(W - 24, home + Math.min(24, W * 0.038) * sin(angle)),
      ),
      y = flightY(a, x, 35 + 5 * sin(2 * angle));
    const dir = cos(angle) > 0 ? 1 : -1;
    // Streamer, double wings and a spinning propeller.
    for (let i = 0; i < 24; i++)
      box(
        x - dir * (i + 22),
        y + 4 + sin(t * 5 + i * 0.22) * 2,
        1,
        1,
        "#f5faff90",
      );
    box(x - 13, y + 10, 26, 2, ink);
    for (const d of [-1, 1]) box(x + d * 11, y, 1, 10, ink);
    for (let i = 0; i < 7; i++)
      box(x - dir * (21 - i), y - 9, 1, 13, "#ff4667");
    box(x - dir * 18 - 3, y - 7, 6, 2, "#fffebd");
    pet(a, x - 2 * dir, y + 1, dir, "双翼机");
    oval(x, y + 3, 19, 6, ink);
    oval(x, y + 3, 18, 5, "#ee385d");
    box(x - 16, y + 1, 33, 2, "#ffd77a");
    box(x - 11, y + 5, 22, 3, "#fa8551");
    for (const dx of [10, 15])
      line(x + dx * dir, y + 6, x + (dx + 2) * dir, y - 7, ink);
    box(x + dir * 12 - 7, y - 7, 16, 2, "#ff4476");
    box(x + dir * 12 - 7, y - 8, 16, 1, "#ffe785");
    box(x + dir * 16 - 2, y - 1, 5, 8, "#443973");
    const rotor = abs(sin(t * 23)) * 10;
    box(x + dir * 20, y + 3 - rotor, 2, 2 * rotor, "#fffbe6");
    box(x + dir * 20 - 1, y + 2, 4, 3, "#ffaa47");
    for (const d of [-1, 1]) oval(x + d * 7, y + 12, 2, 2, ink);
  }
  function boat(a, t, spot) {
    const u = t * 0.6 + 0.3,
      home = spot ?? W * 0.46,
      x = Math.max(
        22,
        Math.min(W - 22, home + Math.min(20, W * 0.032) * sin(u)),
      ),
      y = 75 + 1.4 * sin(t * 3);
    const dir = cos(u) > 0 ? 1 : -1;
    const fish = t % 16 > 10;
    for (let i = 0; i < 8; i++) {
      const dist = (t * 16 + i * 6) % 39;
      box(x - dir * (13 + dist), y + 5 + sin(i * 3) * 2, 4, 1, "#a5fcffbd");
    }
    pet(a, x, y + 2, dir, fish ? "垂钓" : "划船");
    for (let j = 0; j < 7; j++) {
      const edge = 19 - floor(j * 0.87);
      box(x - edge, y + j, 2 * edge, 1, ink);
      box(
        x - edge + 2,
        y + j,
        2 * edge - 4,
        1,
        j === 0 ? "#fff59d" : j <= 3 ? "#ff913c" : "#ad3459",
      );
    }
    box(x - 14, y + 6, 29, 1, "#b7ffff");
    if (fish) {
      const tip = x + dir * 24;
      line(x + dir * 4, y - 3, tip, y - 16, "#ffe2a5");
      line(tip, y - 16, tip + dir * 5, y + 3, "#fffdea");
      box(tip + dir * 5 - 1, y + 3, 3, 2, "#ff4a73");
      const leap = 12 * Math.max(0, sin(t * 3));
      if (leap > 0) {
        oval(tip + dir * 5, y + 3 - leap, 4, 2, "#ffb33c");
        box(tip + dir * 9, y + 2 - leap, 2, 3, "#ff693a");
        box(tip + dir * 3, y + 2 - leap, 1, 1, ink);
      }
    } else {
      const sweep = t * 4,
        tx = x + dir * (8 + 12 * cos(sweep)),
        ty = y + 4 + sin(sweep) * 3;
      line(x - dir * 3, y - 6, tx, ty, ink, 2);
      line(x - dir * 3, y - 6, tx, ty, "#ffdc9f");
      box(tx - 2, ty, 5, 2, "#ff994a");
      if (sin(sweep) > 0)
        for (let i = 0; i < 4; i++)
          box(tx + i * dir * 2, ty - sin(sweep) * i, 2, 1, "#a8fcff");
    }
  }
  function surf(a, t, offset) {
    const phase = t * 0.8 + offset,
      dir = cos(phase) > 0 ? 1 : -1;
    const x = W * ((offset ? 0.76 : 0.3) + sin(phase) * 0.16);
    const y = 90 + sin(t * 4 + offset) * 2,
      jump = Math.max(0, sin(phase * 2)) * 14;
    for (let k = 0; k < 21; k++) {
      const h = sin(k * 0.16) * 7;
      box(x - dir * (k + 8), y + 2 - h, 2, h + 2, "#0db1e7");
      box(x - dir * (k + 8), y + 1 - h, 2, 2, "#edffff");
      if (k % 3 === 0)
        box(
          x - dir * (k + 10),
          y - h - abs(sin(t * 6 + k)) * 6,
          2,
          1,
          "#ffffff",
        );
    }
    oval(x, y + 4, 16, 1, "#006ea7");
    const base = y - jump;
    oval(x, base, 17, 2, ink);
    oval(x, base - 1, 16, 1, "#ff3c83");
    box(x - 10, base - 2, 19, 1, "#fff878");
    line(x + dir * 14, base - 1, x + dir * 18, base - 4, "#ff5588", 2);
    pet(a, x, base - 2, dir, "冲浪");
  }
  function cloudRide(a, t, spot) {
    const u = t * 0.52,
      home = spot ?? W * 0.46,
      x = Math.max(
        34,
        Math.min(W - 34, home + Math.min(22, W * 0.035) * sin(u)),
      ),
      y = flightY(a, x, 38 + sin(2 * u) * 7);
    const dir = cos(u) > 0 ? 1 : -1;
    for (let i = 0; i < 26; i++) {
      box(
        x - dir * (10 + i),
        y + 4 + sin(t * 5 + i * 0.3) * 2,
        2,
        2,
        "#bc88ff99",
      );
      if (i % 9 === 0)
        star(x - dir * (20 + i), y + sin(t * 4 + i) * 5, 1, "#ffe388");
    }
    glow(x, y, 23, "#ad82ff99");
    for (let j = -2; j <= 2; j++) {
      oval(x + j * 7, y + 3, 7, 4, "#6d59d5");
      oval(x + j * 7, y + abs(j), 6, 4, "#fac7ff");
      oval(x + j * 7, y - 1 + abs(j), 4, 2, "#fff5df");
    }
    pet(a, x, y, dir, "腾云");
  }
  function lotus(a, t) {
    const x = W * (0.8 + 0.08 * sin(t * 0.6)),
      y = 111 + sin(t * 2) * 2;
    oval(x, y + 3, 21, 2, "#3061b2");
    oval(x, y, 18, 3, "#228879");
    glow(x, y - 4, 20, "#ff5cd688");
    for (let k = -2; k <= 2; k++)
      oval(x + k * 6, y - 3 - abs(k), 4, 6, "#ff71b7");
    pet(a, x, y - 2, cos(t * 0.6) > 0 ? 1 : -1, "莲花漂流");
    for (let k = -2; k <= 2; k++) oval(x + k * 5, y - 1, 4, 2, "#ffb9e5");
  }
  function ninja(a, t) {
    const phase = t % 5,
      arc = Math.max(0, sin(((phase - 1) * PI) / 1.5));
    const leap = phase > 1 && phase < 2.5 ? arc : 0;
    const x = W * (0.826 + 0.087 * cos((t * PI) / 2.5)),
      y = 99 - leap * 46 - abs(sin(t * 7)) * 2;
    const d = sin((t * PI) / 2.5) > 0 ? -1 : 1;
    oval(x, 100, 10, 1, "#0b0820aa");
    if (leap > 0) {
      for (let k = 1; k < 4; k++) {
        ctx.globalAlpha = 0.33 - k * 0.07;
        ctx.drawImage(a.tile, x - 7 - d * k * 6, y - 15 + k * 3, 14, 14);
      }
      ctx.globalAlpha = 1;
    }
    const band = y - a.tile.height * a.size * 0.72;
    for (let j = 2; j < 20; j++)
      box(x - d * j, band + sin(t * 10 + j * 0.4) * 2, 2, 2, "#ff285c");
    pet(a, x, y, d, "忍者跃", true);
    box(x - 6 * a.size, band, 12 * a.size, 2, "#ff326d");
    box(x - 2, band, 5, 2, "#ecffff");
    if (phase > 2.5 && phase < 3.1)
      for (let j = 0; j < 7; j++) {
        const f = (phase - 2.5) * 1.6;
        oval(x + (j - 3) * f * 8, 98 - abs(sin(j)) * f * 12, 4, 2, "#dbceff99");
      }
  }
  function tumble(a, b, t) {
    const cycle = t % 8,
      x = W * (scene === 0 ? 0.52 : 0.44),
      dist = Math.min(64, W * 0.146);
    const together = Math.max(0, Math.min(1, cycle - 2, 5.6 - cycle));
    const jump = sin(together * PI) * 23;
    const left = x - (1 - together) * dist,
      right = x + (1 - together) * dist;
    const base =
      scene === 2 ? bridgeY((left - x) / (W * 0.31)) : scene === 0 ? 113 : 105;
    if (together < 1 || !b) {
      oval(left, base + 1, 9, 1, "#120c3266");
      if (b) oval(right, base + 1, 9, 1, "#120c3266");
      pet(a, left, base - jump - abs(sin(a.motion * 7)) * 4, 1, "追逐", true);
      pet(
        b,
        right,
        base - jump * 0.7 - abs(cos((b?.motion ?? t) * 6)) * 4,
        -1,
        "追逐",
        true,
      );
      if (cycle > 5.6 && cycle < 7.7)
        sprite(
          [".rr.rr.", "rrrrrrr", "rrrrrrr", ".rrrrr.", "..rrr..", "...r..."],
          x,
          81 + sin(t * 6) * 2,
          1,
          palette,
        );
      sparks(x, 95, cycle - 4.6, 12);
      return;
    }
    const y = base - 13 + sin(t * 19) * 2;
    for (let j = 0; j < 7; j++) {
      const phase = t * 9 + (j * 2 * PI) / 7;
      const px = x + cos(phase) * 13,
        py = y + sin(phase) * 7;
      oval(px, py, 9, 7, "#9184d3");
      oval(px, py - 2, 8, 6, "#e8e4ff");
    }
    pet(a, x - 10, base - 10 + sin(a.motion * 14) * 5, 1, "大乱斗");
    pet(b, x + 10, base - 10 - sin(b.motion * 14) * 5, -1, "大乱斗");
    for (let j = 0; j < 5; j++)
      oval(x - 14 + 7 * j, y + 6 + sin(j + t * 16) * 2, 6, 4, "#e8e4ff");
    sparks(x, y, (cycle - 3) % 0.55, 12);
  }
  function parachute(a, t, spot) {
    const home = spot ?? W * 0.74,
      x = Math.max(
        20,
        Math.min(W - 20, home + Math.min(18, W * 0.03) * sin(t * 0.75)),
      ),
      y = 34 + 8 * sin(t * 1.3);
    for (let i = -17; i <= 17; i++) {
      const h = Math.sqrt(300 - i * i) * 0.66;
      box(
        x + i,
        y - h,
        1,
        h + sin(i * 0.55) ** 2 * 2,
        ["#ff688e", "#ffe485", "#67f5ff"][floor((i + 17) / 7) % 3],
      );
    }
    for (const d of [-1, 1]) line(x + d * 16, y, x + d * 5, y + 18, "#d0fcff");
    pet(a, x, y + 29, 1, "跳伞");
  }
  function skate(a, t) {
    const x = W * (0.185 + 0.095 * sin(t)),
      air = Math.max(0, sin(t * 2)) * 12;
    oval(x, 114, 15, 1, ink);
    const y = 110 - air;
    for (const d of [-1, 1]) oval(x + d * 8, y + 2, 2, 2, "#ff659b");
    box(x - 14, y, 28, 2, ink);
    box(x - 15, y - 1, 30, 1, "#52ffdb");
    box(x - 16, y - 2, 2, 2, "#52ffdb");
    box(x + 14, y - 2, 2, 2, "#52ffdb");
    pet(a, x, y - 1, cos(t) > 0 ? 1 : -1, "滑板");
    for (let i = 0; i < 3; i++)
      star(x + 14 - i * 6, y + 3 + sin(t * 8 + i) * 2, 1, "#fffba6");
  }
  function bike(a, t, x = W * 0.55) {
    const y = 109;
    oval(x, y + 6, 25, 1, "#05051e");
    glow(x, y, 19, "#35caff61");
    for (let i = 0; i < 6; i++) {
      const len = 10 + sin(i + t * 23) * 5 + i * 4;
      box(
        x - 14 - len,
        y - 5 + i * 2,
        len,
        1,
        i % 2 ? "#ee55ff88" : "#63ffff84",
      );
    }
    for (let i = 0; i < 16; i++)
      box(x + 17 + i, y - 7 - i * 0.23, 1, 1 + i * 0.57, "#ffeeb559");
    for (const dx of [-12, 12]) {
      oval(x + dx, y, 6, 6, "#07081c");
      oval(x + dx, y, 4, 4, "#59ebff");
      oval(x + dx, y, 3, 3, "#2c1d45");
      const a = t * 14;
      line(
        x + dx - 3 * cos(a),
        y - 3 * sin(a),
        x + dx + 3 * cos(a),
        y + 3 * sin(a),
        "#c8f2ff",
      );
      box(x + dx - 1, y - 1, 3, 3, ink);
    }
    const b = y - round(sin(t * 17) * 0.6);
    line(x - 13, y, x + 3, b - 3, ink, 2);
    line(x + 12, y, x + 8, b - 10, "#97bcf5", 2);
    box(x - 17, b - 9, 15, 4, ink);
    box(x - 18, b - 9, 11, 2, "#ff3c90");
    glow(x - 18, b - 8, 6, "#ff007abb");
    box(x - 5, b - 7, 11, 10, ink);
    box(x - 6, b - 6, 13, 6, "#c12262");
    box(x - 1, b - 9, 10, 7, "#ff397b");
    box(x + 1, b - 9, 7, 2, "#ff9fb8");
    box(x - 4, b, 8, 2, "#ff5cad");
    line(x + 7, b - 13, x + 14, b - 7, ink, 3);
    box(x + 12, b - 8, 5, 2, "#fffdda");
    line(x - 4, b - 8, x + 3, b - 6, ink, 3);
    line(x + 3, b - 5, x - 3, b - 1, ink, 3);
    line(x - 5, b - 10, x - 1, b - 15, "#33255b", 6);
    line(x - 3, b - 16, x - 6, b - 11, "#65eeff", 2);
    line(x, b - 14, x + 7, b - 10, "#6dcaff", 2);
    for (let i = 0; i < 17; i++)
      box(x - 2 - i, b - 15 + sin(i * 0.6 + t * 11) * 1.3, 1, 2, "#ff567a");
    pet(a, x + 1, b - 11, 1, "骑摩托");
    box(x - 5, b - 14, 12, 2, "#ff4369");
  }
  function activitySmoke(x, y, t) {
    ctx.save();
    for (let i = 0; i < 4; i++) {
      const p = (t * 0.32 + i * 0.25) % 1;
      ctx.globalAlpha = sin(p * PI) * 0.55;
      oval(x + sin(t + i) * 4, y - p * 20, 2 + p * 3, 2, "#e6dcff");
    }
    ctx.restore();
  }
  const leisure = window.StrikeSceneActivities({
    box,
    line,
    oval,
    glow,
    star,
    ink,
    pet,
    bike,
    boat,
    plane,
    parachute,
    cloudRide,
    smoke: activitySmoke,
    width: () => W,
    scene: () => scene,
  });

  // A short foreground vignette for actual, settled journal rows only.
  const outcome = get("outcome");
  let playing = null;
  const queue = [];
  function result(name, profit, stamp, mode) {
    if (!Number.isFinite(profit)) return;
    const manual = mode === "回放";
    if (paused && !manual) {
      if (mode === "新结算") window.sceneSound?.fanfare(profit);
      return;
    }
    const event = {
      name,
      profit,
      stamp,
      replay: mode !== "新结算",
      announce: mode !== "首屏",
      wait: mode === "首屏" ? 1.8 : 0,
      beats:
        profit > 0
          ? [0.86, 1.48, 2.1, 2.7]
          : profit < 0
            ? [1.24, 1.82]
            : [0.35],
      nextBeat: 0,
    };
    if (manual) {
      playing = null;
      queue.unshift(event);
    } else queue.push(event);
    paint();
  }
  function advanceResult() {
    if (playing && clock - playing.start >= 4.2) playing = null;
    if (!playing && queue.length) {
      playing = queue.shift();
      playing.start = clock + playing.wait - (paused ? 1.45 : 0);
      caption();
    }
    outcome.hidden = !playing || clock < playing.start;
    if (!outcome.hidden && playing.announce) {
      playing.announce = false;
      window.sceneSound?.fanfare(playing.profit);
    }
    if (!outcome.hidden && !paused && window.sceneSound) {
      const age = clock - playing.start;
      const { beats, nextBeat, profit } = playing;
      if (nextBeat < beats.length && age >= beats[nextBeat]) {
        if (age - beats[nextBeat] < 0.2)
          window.sceneSound.settlement(profit, nextBeat);
        playing.nextBeat++;
      }
    }
    return outcome.hidden ? null : actors.find((a) => a.name === playing.name);
  }
  function caption() {
    if (!playing) return;
    const { name, profit, stamp, replay } = playing;
    outcome.textContent = [
      tr(replay ? "回放" : "新结算"),
      stamp,
      name,
      (profit > 0 ? "+" : "") + profit.toFixed(4) + " U",
    ].join("  ·  ");
    outcome.className = profit > 0 ? "pos" : profit < 0 ? "neg" : "";
  }
  document.addEventListener("boardlanguage", () => {
    get("scene-name").textContent = tr(locations[scene]);
    caption();
    motion();
    paint();
  });
  const drumstick = [
    "....#######.........",
    "..##ooooooo##.......",
    ".#oyyyyyooooo#......",
    "#oyywwyyoooooo#.....",
    "#oyyyoooorrroo#..##.",
    "#ooooooorrrroo###ww#",
    "#oorooooorroowwwwww#",
    "#oorrrroooorr####ww#",
    ".#orrrrrrorr#....##.",
    "..##rrrrrr##........",
    "....######..........",
  ];
  function badge(rows, x, y, scale, colors) {
    ctx.save();
    ctx.translate(round(x), round(y));
    ctx.scale(scale, scale);
    sprite(rows, 0, 0, 1, colors);
    ctx.restore();
  }
  function coin(x, y, t) {
    const w = 1 + round(3 * abs(cos(t * 7)));
    oval(x, y, w, 5, "#ff8329");
    oval(x, y, Math.max(1, w - 1), 4, "#fff257");
    box(x, y - 2, 1, 5, "#ff9d22");
    box(x - 1, y - 3, 2, 1, "#ffffed");
  }
  function celebrate(x, y, t) {
    // Each bite removes part of the drumstick, leaving the bone.
    const chew = Math.max(0, Math.min(3, (t - 0.55) * 1.55));
    const bite = floor(chew),
      swing = sin(chew * PI) ** 6;
    const meatX = x + 30 - 13 * swing,
      meatY = y - 24 - swing * 3;
    ctx.save();
    ctx.beginPath();
    ctx.rect(round(meatX) - 20 + bite * 9, round(meatY), 44, 25);
    ctx.clip();
    badge(drumstick, meatX, meatY, 2, {
      ...palette,
      r: "#a42e21",
      o: "#ff731f",
    });
    ctx.restore();
    if (chew > 0 && bite < 3) {
      const f = chew - bite;
      if (f > 0.45)
        for (let i = 0; i < 6; i++) {
          const d = f - 0.45;
          box(
            x + 8 + d * (i - 2) * 12,
            y - 16 + 60 * d * d - 5 * sin(i),
            2,
            2,
            i % 2 ? "#ff9341" : "#fff48b",
          );
        }
    }
    for (let i = 0; i < 14; i++) {
      const f = (t * 0.54 + i * 0.37) % 1;
      const dx = (i % 2 ? 1 : -1) * (32 + ((i * 13) % 44));
      coin(x + dx + sin(i + t * 4) * 6, 6 + f * 87, t + i);
    }
    if (t > 2.3) {
      for (let i = 0; i < 3; i++) {
        const f = t - 2.3 - i * 0.18;
        if (f > 0 && f < 1.5)
          badge(
            [".rr.rr.", "rprrrrr", "rrrrrrr", ".rrrrr.", "..rrr..", "...r..."],
            x + 14 * i - 14,
            y - 43 - 17 * f,
            1,
            palette,
          );
      }
      sparks(x - 17, y - 29, t - 2.5, 18);
      sparks(x + 21, y - 24, t - 3, 14);
    }
  }
  function recover(x, y, t) {
    ctx.save();
    const alpha = ctx.globalAlpha;
    const rain = Math.max(0, Math.min(1, 2.6 - t));
    for (let i = -2; i <= 2; i++) {
      oval(x + i * 8, y - 51 + abs(i) * 2, 9, 6, "#7775ae");
      oval(x + i * 8, y - 54 + abs(i) * 2, 7, 4, "#b8b7e7");
    }
    ctx.globalAlpha = alpha * rain;
    for (let i = 0; i < 9; i++) {
      const drop = (t * 1.8 + i * 0.13) % 1;
      box(x - 30 + i * 8, y - 43 + drop * 25, 1, 4, "#79dfff");
    }
    ctx.globalAlpha = alpha;
    if (t > 2.15) {
      const p = Math.min(1, (t - 2.15) / 0.7);
      glow(x + 31, y - 52, 23 * p, "#ffdc6688");
      oval(x + 31, y - 52, 6, 6, "#fff083");
      for (let i = 0; i < 8; i++) {
        const angle = (i * PI) / 4;
        line(
          x + 31 + cos(angle) * 9,
          y - 52 + sin(angle) * 9,
          x + 31 + cos(angle) * 13,
          y - 52 + sin(angle) * 13,
          "#fff3a4",
        );
      }
      star(x - 18, y - 40 - p * 8, 2, "#8dffc7");
    }
    ctx.restore();
  }
  function vignette(a) {
    const t = clock - playing.start;
    const win = playing.profit > 0,
      loss = playing.profit < 0;
    const x = round(W / 2),
      y = 84;
    const tint = win ? "#38ffda" : loss ? "#ff4694" : "#8da9ff";
    const ease = Math.min(1, t * 4, (4.2 - t) * 3);
    ctx.save();
    ctx.globalAlpha = ease;
    box(0, 0, W, H, "#08021e68");
    glow(x, y - 22, 89, "#0c0426ed");
    for (let i = 0; i < 32; i++) {
      const a = (i * PI) / 16 + t * 0.24;
      const r = 35 + 5 * sin(t * 4 + i);
      line(
        x + r * cos(a),
        y - 23 + r * sin(a) * 0.68,
        x + (r + 22) * cos(a),
        y - 23 + (r + 22) * sin(a) * 0.68,
        tint + "6b",
      );
    }
    oval(x, y + 3, 52, 7, tint);
    oval(x, y + 2, 51, 6, "#101035");
    oval(x, y + 1, 43, 4, tint + "47");
    glow(x, y - 14, 44, tint + "48");
    let dx = 0,
      dy = 0,
      angle = 0;
    if (win) {
      dx = -7;
      dy =
        t < 2.55
          ? abs(sin((t - 0.55) * PI * 1.55)) * 4
          : abs(sin((t - 2.55) * PI * 1.8)) * 13;
    } else if (loss) {
      const f = Math.max(0, t - 1.24);
      dx =
        -Math.min(1, f * 9) * (12 + 16 * Math.exp(-2 * f)) +
        Math.max(0, f - 1.7) * 9;
      dy =
        Math.max(0, Math.min(1, f * 2)) *
        abs(sin(f * 6)) *
        32 *
        Math.exp(-2 * f);
      angle =
        -sin(Math.min(f * 4, PI)) * 0.75 + sin(f * 11) * 0.18 * Math.exp(-f);
    } else dy = abs(sin(t * 3)) * 3;
    const size = round((35 + a.size * 3) * (0.65 + 0.35 * ease));
    const w = round((size * 14) / a.tile.height);
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.translate(round(x + dx), round(y - dy));
    ctx.rotate(angle);
    ctx.drawImage(a.tile, -floor(w / 2), -size, w, size);
    if (win && t < 2.55) {
      const mouth = round(-size * 0.32);
      oval(4, mouth, 3, 1 + round(2 * abs(sin((t - 0.55) * PI * 1.55))), ink);
      box(3, mouth + 1, 3, 1, "#ff738d");
    }
    ctx.restore();
    if (win) celebrate(x + dx, y - dy, t);
    else if (loss) recover(x, y, t);
    else
      for (let i = 0; i < 3; i++)
        star(x - 12 + i * 12, y - 47 + sin(t * 5 + i) * 3, 2, "#c3daff");
    ctx.restore();
    targets = [{ a, x: x + dx, y: y - dy - size, w, h: size }];
  }

  // Decorative particles use their own small buffer, independent of scroll height.
  const field = get("particles"),
    skyCtx = field?.getContext("2d");
  let motes = [],
    fieldClock = 0;
  function sizeField() {
    if (!skyCtx) return;
    const scale = Math.min(1, 1200 / innerWidth, 850 / innerHeight);
    field.width = round(innerWidth * scale);
    field.height = round(innerHeight * scale);
    const colors = ["#fd47cf", "#74fcff", "#8f78ff", "#ffea6d"];
    motes = Array.from(
      { length: Math.min(180, round(field.width * 0.18)) },
      (_, i) => ({
        x: Math.random(),
        y: Math.random(),
        speed: 9 + Math.random() * 29,
        tone: colors[i % 4],
        radius: 1 + (i % 3),
      }),
    );
    particles();
  }
  function particles() {
    if (!skyCtx) return;
    const { width: w, height: h } = field;
    skyCtx.clearRect(0, 0, w, h);
    for (const [i, p] of motes.entries()) {
      const y = h + 15 - ((p.y * (h + 30) + fieldClock * p.speed) % (h + 30));
      const orbit = sin(i + fieldClock * 0.75);
      const x = round(
        i % 3 ? p.x * w + orbit * 19 : (i % 2 ? w - 12 : 12) + orbit * 11,
      );
      const r = p.radius;
      skyCtx.fillStyle = p.tone;
      skyCtx.globalAlpha = 0.12;
      skyCtx.fillRect(x - 2 * r, round(y) - 2 * r, 5 * r, 5 * r);
      skyCtx.globalAlpha = 0.52 + 0.46 * cos(i + fieldClock * 2);
      skyCtx.fillRect(x, round(y), r, r);
      if (i % 5 === 0) {
        skyCtx.fillRect(x - 3, round(y) + 1, 8, 1);
        skyCtx.fillRect(x + 1, round(y) - 3, 1, 8);
      } else {
        skyCtx.globalAlpha = 0.22;
        skyCtx.fillRect(x, round(y) + r, 1, round(p.speed / 3));
      }
    }
    skyCtx.globalAlpha = 1;
  }
  window.addEventListener("resize", sizeField);
  sizeField();

  function sideShow(t) {
    if (scene === 0) {
      // Dolphins take turns jumping out of the foamy part of the bay.
      for (let i = 0; i < 2; i++) {
        const u = (t + 1 - i * 0.39) % 6;
        if (u > 1.65) continue;
        const f = u / 1.65;
        const x = W * 0.57 + f * W * 0.17,
          y = 76 - 80 * f * (1 - f) - i * 4;
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, W, 77);
        ctx.clip();
        ctx.translate(round(x), round(y));
        ctx.rotate((f - 0.5) * 2.1);
        sprite(
          [
            "......bb........",
            "......bbb.......",
            "....bbbbbbb.....",
            "...bcccccccb....",
            "..bcccccc#cccbb.",
            "..bcwwwwwwww....",
            ".bc..wwbbc......",
            ".b......bb......",
            "bbb.............",
          ],
          0,
          -4,
          1,
          { b: "#154ca5", c: "#68dfff", w: "#e0ffff", "#": ink },
        );
        ctx.restore();
        const splash = Math.min(f, 1 - f);
        if (splash < 0.26)
          for (let j = 0; j < 7; j++) {
            const d = j - 3;
            box(
              x + d * 2,
              75 - sin(splash * 12) * (8 - abs(d) * 1.5),
              1,
              2,
              "#e7ffff",
            );
          }
      }
    } else if (scene === 1) {
      // A delivery drone carries a tiny present across the skyline.
      const x = W * 0.18 + sin(t * 0.36) * W * 0.11,
        y = 39 + sin(t * 1.7) * 4;
      for (const d of [-1, 1]) {
        box(x + 7 * d, y - 4, 1, 4, ink);
        const r = 4 + round(2 * sin(t * 29));
        box(x + 7 * d - r, y - 4, r * 2 + 1, 1, "#aeffff");
        line(x + d * 4, y + 3, x + 5 * d, y + 10, ink);
      }
      box(x - 8, y, 17, 2, ink);
      box(x - 5, y - 2, 11, 6, "#412c8b");
      box(x - 4, y - 1, 9, 3, ink);
      box(x - 3, y, 2, 1, "#62fff7");
      box(x + 2, y, 2, 1, "#62fff7");
      box(x - 5, y + 9, 11, 8, "#ff3374");
      box(x - 6, y + 9, 13, 2, "#ff9dbc");
      box(x - 1, y + 9, 3, 8, "#ffe06d");
      box(x - 3, y + 7, 2, 2, "#ffe06d");
      box(x + 2, y + 7, 2, 2, "#ffe06d");
      glow(x, y + 10, 10, "#f9258050");
    } else {
      // Distant chrysanthemum fireworks above the shrine.
      for (let j = 0; j < 2; j++) {
        const f = (t + j * 3.5) % 7,
          x = W * (j ? 0.72 : 0.32),
          y = j ? 29 : 36;
        if (f < 0.8) {
          box(x, y + round((0.8 - f) * 38), 1, 5, "#ffefa7");
        } else if (f < 2.8) {
          const age = (f - 0.8) / 2;
          ctx.save();
          ctx.globalAlpha = 1 - age * age;
          for (let i = 0; i < 22; i++) {
            const a = (PI * 2 * i) / 22,
              r = (1 - (1 - age) ** 4) * (i % 2 ? 14 : 23);
            const col = i % 2 ? "#fff299" : j ? "#67fff7" : "#ff80d1";
            for (let k = 0; k < 3; k++)
              box(
                x + (r - k) * cos(a),
                y + (r - k) * sin(a) + age * age * 19 - k * age * 2,
                1,
                1,
                col,
              );
          }
          ctx.restore();
        }
      }
    }
  }

  const hud = get("arena-hud"),
    modeText = get("arena-mode"),
    roundText = get("arena-round");
  const roundLength = 40;
  const friendlyDuration = 24;
  let arenaTime = 0,
    roundId = -1,
    stations = [],
    stationCursor = 0;
  const combat = window.StrikeSceneCombat({
    box,
    line,
    oval,
    glow,
    star,
    sparks,
    sprite,
    coin,
    palette,
    nameHash,
    drawPet,
    ink,
    width: () => W,
    context: () => ctx,
    lastTarget: () => targets.at(-1),
  });
  const leaderColors = combat.leaderColors;
  const battle = get("battle");
  let lastReport = -1;
  if (hud && battle) {
    hud.onclick = () => {
      lastReport = -1;
      battle.showModal();
      paint();
    };
    get("close-battle").onclick = () => battle.close();
  }
  function report(crew) {
    if (!battle?.open || arenaTime - lastReport < 0.2) return;
    lastReport = arenaTime;
    get("battle-number").textContent =
      "#" + String(roundId + 1).padStart(2, "0");
    const list = get("fighters");
    const match = combat.display();
    const entries = crew.map((a) => {
      const f = a.fighter;
      const row = document.createElement("div");
      if (a.monster) row.append(a.tile.cloneNode());
      else row.append(window.strategyPets.icon(a.i));
      if (a.monster) row.firstChild.getContext("2d").drawImage(a.tile, 0, 0);
      function add(tag, text) {
        const el = document.createElement(tag);
        el.textContent = text;
        row.append(el);
        return el;
      }
      add(
        "strong",
        (a === match.champion ? "★ " : "") + (a.monster ? tr(a.name) : a.name),
      );
      const g = a.growth;
      add("b", a.monster ? tr("怪兽") : "Lv." + g.level + " · " + g.title);

      if (combatActive) {
        add("span", tr(f.relic.name) + " · " + tr(f.relic.effect)).style.color =
          f.relic.hue;
        add("em", tr("积分") + " " + f.score);
        const hp = add("meter", "");
        hp.max = f.max;
        hp.value = f.hp;
        hp.setAttribute("aria-label", tr(a.name) + " HP");
        add("small", f.downUntil ? tr("复活") : "HP " + combat.healthText(f));
      } else {
        add("em", tr(a.currentActivity || a.routine?.current || "休闲")).style.color =
          a.accent;
      }
      if (!a.monster) {
        add(
          "small",
          tr("状态") + " · " + tr(a.routine?.current ?? "战斗") +
            " · Boost ×" + a.boost.toFixed(2),
        );
        const traits = add("span", "");
        traits.className = "traits";
        for (const [key, title, value] of [
          ["entry", "出手率", a.entry],
          ["win", "胜率", a.win],
        ]) {
          const metric = document.createElement("span");
          metric.textContent =
            tr(title) +
            " " +
            (value === null ? "—" : (100 * value).toFixed(1) + "%");
          if (a.leaders.includes(key)) metric.style.color = leaderColors[key];
          traits.append(metric);
        }
        add("small", tr("活跃度") + " ×" + a.activity.toFixed(2));
        const bar = add("div", "");
        bar.className = "xp-bar";
        const fill = document.createElement("span");
        fill.style.width = g.progress + "%";
        bar.append(fill);
        add("small", g.display + " / " + g.level * 100 + " XP");
        row.firstChild.style.width =
          Math.min(100, Math.round(60 * a.size)) + "%";
        if (combatActive) {
          const state = combat.skillState(a);
          const skills = add("div", "");
          skills.className = "skill-line";
          for (const move of state.moves) {
            const badge = document.createElement("span");
            const active = state.active === move;
            badge.dataset.state = active
              ? "casting"
              : f.stage < move.stage
                ? "locked"
                : move === state.next
                  ? "next"
                  : "open";
            badge.textContent =
              tr(move.name) +
              (f.stage < move.stage
                ? " · " + (move === state.moves[0] ? "500" : "1,000") + " U"
                : active
                  ? " ✦"
                  : move === state.next
                    ? " " + f.charge + "/2"
                    : " ✓");
            skills.append(badge);
          }
        }
        if (a.leaders.includes("profit"))
          row.querySelector("strong").style.color = leaderColors.profit;
      }
      return row;
    });
    list.replaceChildren(...entries);
  }
  function drawArena(crew, performer) {
    if (!hud) return;
    const positions = new Map(targets.map((o) => [o.a, o]));
    if (combatActive) combat.draw(positions, targets, arenaTime);
    const promoted = crew.find((a) => arenaTime - a.promoted < 1.4);
    hud.hidden = !actors.length || !!performer || (!combatActive && !promoted);
    if (hud.hidden) return;
    const match = combat.display();
    const special = combatActive ? match.special : null;
    const champion = combatActive ? match.champion : null;
    hud.dataset.skill = special?.move.stage ?? 0;
    const caption = special
      ? special.move.name
      : promoted
        ? promoted.promotion
        : champion
          ? "友谊赛冠军"
          : "友谊赛";
    const hero = special?.source || promoted || champion;
    const unlock =
      combatActive &&
      !special &&
      promoted &&
      (caption === "觉醒" ? match.meteor : caption === "进化" ? match.combo : null);
    const title =
      tr(caption) +
      (unlock ? " · " + tr(unlock.name) : "") +
      (hero ? " · " + hero.name : "");
    if (modeText.textContent !== title) modeText.textContent = title;
    const number = "#" + String(roundId + 1).padStart(2, "0");
    if (roundText.textContent !== number) roundText.textContent = number;
  }
  function animatePets(performer) {
    targets = [];
    if (!actors.length) {
      if (hud) hud.hidden = true;
      return;
    }
    const roundNo = floor(arenaTime / roundLength);
    const phase = arenaTime % roundLength;
    const friendlyRound = roundNo % 4 === 3;
    const previousCombat = combatActive;
    // Three full leisure rounds, then one short friendly match: combat is 15% of the cycle.
    combatActive = friendlyRound && phase < friendlyDuration;
    const changedRound = roundId !== roundNo;
    if (roundId >= 0 && (changedRound || previousCombat !== combatActive))
      fadeStarted = clock;
    if (changedRound) {
      roundId = roundNo;
      combat.reset(roundNo, scene, combatActive, arenaTime);
    } else combat.sync(roundId, arenaTime);
    const count = Math.min(6, actors.length);
    stations = stations.filter((a) => actors.includes(a)).slice(0, count);
    for (const a of actors) {
      if (stations.length >= count) break;
      if (!stations.includes(a)) stations.push(a);
    }
    // Keep mounts stable across rounds; rotate only one benched bot at a time.
    if (changedRound && roundNo > 0 && actors.length > count) {
      for (let n = 0; n < actors.length; n++) {
        const candidate = actors[stationCursor % actors.length];
        stationCursor = (stationCursor + 1) % actors.length;
        if (!stations.includes(candidate)) {
          stations[roundNo % count] = candidate;
          break;
        }
      }
    }
    let crew = stations.slice(0, count);
    const focus = highlighted >= 0 ? highlighted : selected;
    if (focus >= 0 && !crew.includes(actors[focus])) crew[0] = actors[focus];
    crew.forEach((a, i) => {
      if (a.fighter?.round !== roundId) combat.enter(a, i);
      updateRoutine(a);
      const pace = a.fighter.downUntil
        ? 0.2
        : a.fighter.slowUntil > arenaTime
          ? 0.55
          : 1;
      const routinePace = {
        休息: 0.18,
        偷懒: 0.38,
        回血: 0.48,
        训练: 1.12,
        战斗: 1,
        休闲: 1,
      }[a.routine.current];
      a.motion +=
        Math.min(0.12, clock - a.lastTick) * a.activity * pace * routinePace;
      a.lastTick = clock;
    });
    combat.validate(crew);
    if (!combatActive) combat.clear();
    if (combatActive && !performer && !paused && crew.length)
      combat.update(crew, phase, arenaTime);
    if (performer) crew = crew.filter((a) => a !== performer);
    if (combatActive) {
      const [pilot, rower, explorer, rider, first, second] = crew;
      if (pilot) {
        if (roundNo % 2) parachute(pilot, pilot.motion);
        else (scene === 2 ? cloudRide : plane)(pilot, pilot.motion);
      }
      if (rower) boat(rower, rower.motion);
      if (explorer) {
        if (scene === 0) surf(explorer, explorer.motion, 2);
        else parachute(explorer, explorer.motion);
      }
      if (rider) bike(rider, rider.motion, W * 0.72);
      if (first)
        tumble(
          first,
          second,
          second ? (first.motion + second.motion) / 2 : first.motion,
        );
    } else leisure.draw(crew, roundNo);
    report(combat.participants(crew, combatActive));
    drawArena(crew, performer);
    if (performer) label.hidden = true;
    else showLabel();
  }
  function paint() {
    if (!W) return;
    if (clock - fadeStarted >= activityFade)
      fadeFrame.getContext("2d").drawImage(world, 0, 0);
    front.drawImage(backdrop, 0, 0);
    atmosphere(clock);
    if (scene === 0) tide(clock);
    if (scene === 2) fireflies(clock);
    sideShow(clock);
    const performer = advanceResult();
    animatePets(performer);
    // A benched agent gets a short cameo without replacing a participant in a match.
    const placed = actors.find((a) => clock - (a.orderAt ?? -10) < 1.3);
    if (placed && !targets.some((target) => target.a === placed) && placed !== performer) {
      const age = clock - placed.orderAt;
      const feet = 38 - Math.max(0, age - 1) * 145;
      drawPet(placed, W * 0.5, feet, 1, "已下单");
    }
    if (performer) vignette(performer);
    if (burst) sparks(burst.x, burst.y, clock - burst.start, 24);
    const fade = (clock - fadeStarted) / activityFade;
    if (fade >= 0 && fade < 1) {
      front.save();
      front.globalAlpha = 1 - fade * fade * (3 - 2 * fade);
      front.drawImage(fadeFrame, 0, 0);
      front.restore();
    }
  }
  function stopFrames() {
    if (frameRequest) cancelAnimationFrame(frameRequest);
    frameRequest = 0;
  }
  function queueFrame() {
    if (!frameRequest && !document.hidden && !paused && visible)
      frameRequest = requestAnimationFrame(frame);
  }
  function motion() {
    document.documentElement.classList.toggle("paused", paused);
    if (paused) stopFrames();
    else {
      last = performance.now();
      queueFrame();
    }
    document.dispatchEvent(new Event("boardmotion"));
  }
  world.onclick = (e) => {
    const i = hit(e);
    if (i >= 0) {
      onPick(i === selected ? -1 : i);
      return;
    }
    if (playing) {
      playing = null;
      paint();
      return;
    }
    if (!paused)
      burst = {
        x: (e.offsetX * W) / world.clientWidth,
        y: (e.offsetY * H) / world.clientHeight,
        start: clock,
      };
  };
  let changeTimer;
  function followClock() {
    clearTimeout(changeTimer);
    const { index: next, delay } = schedule();
    if (scene !== next) {
      scene = next;
      window.sceneSound?.select(scene);
      burst = null;
      build();
    }
    changeTimer = setTimeout(followClock, delay);
    if (!document.hidden) {
      last = performance.now();
      queueFrame();
    }
  }
  document.addEventListener("visibilitychange", followClock);
  window.addEventListener("pageshow", followClock);
  followClock();
  if (window.IntersectionObserver)
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) {
        last = performance.now();
        queueFrame();
      } else stopFrames();
    }).observe(world);
  if (window.ResizeObserver) new ResizeObserver(build).observe(world);
  else window.addEventListener("resize", build);
  motion();
  build();
  window.sceneSound?.select(scene);
  function frame(now) {
    frameRequest = 0;
    if (document.hidden || paused || !visible) {
      last = now;
      return;
    }
    if (now - last >= sceneFrameDelay) {
      const dt = Math.min(0.12, (now - last) / 1000);
      last = now;
      fieldClock += dt;
      clock += dt;
      if (!playing || outcome.hidden) arenaTime += dt;
      paint();
      if (now - lastParticles >= particleFrameDelay) {
        particles();
        lastParticles = now;
      }
    }
    queueFrame();
  }
  queueFrame();
})();

;

/* app.js */
"use strict";
const tr = window.boardText ?? ((text) => text);
const $ = (selector) => document.querySelector(selector);
const signed = (n) => (n > 0.00004999 ? "+" : "") + n.toFixed(4);
const color = (n) => (n > 0.000001 ? "pos" : n < -0.000001 ? "neg" : "");
const strategyInk = (index, fallback) =>
  index >= 0 && window.strategyPets
    ? window.strategyPets.accent(index)
    : fallback;
const date = (ts) =>
  new Date((ts + 28800) * 1000).toISOString().slice(5, 19).replace("T", " ");
const percent = (rate) => (rate === null ? "—" : (100 * rate).toFixed(1) + "%");
const fraction = (n, d) => (d ? n / d : null);
function element(tag, text, cls = "") {
  const el = document.createElement(tag);
  el.className = cls;
  el.textContent = text;
  return el;
}
const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
let totalFrame = 0,
  totalShown = null,
  totalTarget = null;
function paintTotal(value, hasData) {
  $("#total").textContent = hasData ? signed(value) : "—";
  $("#total").className = color(value);
  $(".total-wrap").dataset.tone = value < 0 ? "neg" : "pos";
}
function setTotal(target, hasData, animate = true) {
  if (totalFrame) cancelAnimationFrame(totalFrame);
  totalFrame = 0;
  totalTarget = hasData ? target : null;
  if (!hasData || !animate || reduceMotion?.matches || totalShown === null) {
    totalShown = hasData ? target : null;
    paintTotal(target, hasData);
    return;
  }
  const start = totalShown;
  const delta = target - start;
  if (Math.abs(delta) < 1e-6) return;
  const wrap = $(".total-wrap");
  wrap.classList.remove("is-counting");
  void wrap.offsetWidth;
  wrap.classList.add("is-counting");
  const t0 = performance.now();
  const step = (now) => {
    const p = Math.min(1, (now - t0) / 720);
    totalShown = start + delta * (1 - (1 - p) ** 3);
    paintTotal(totalShown, true);
    if (p < 1) {
      totalFrame = requestAnimationFrame(step);
    } else {
      totalFrame = 0;
      totalShown = target;
      paintTotal(target, true);
    }
  };
  totalFrame = requestAnimationFrame(step);
}
let data,
  days = 30,
  id = -1,
  page = 0,
  view,
  points = [],
  series = [];
const compactRecords = window.matchMedia("(max-width: 660px)");
const headings = {
  windows: [
    "结算时间",
    "策略",
    "市场 / 开盘时间",
    "胜方",
    "成交笔数",
    "已实现收益 U",
  ],
};
// Keep native selects for fallback and for the existing change handlers.
function pixelMenu(select) {
  const language = select.id === "language";
  const trigger = element("button", "", "picker " + select.id + "-picker");
  const list = element("div", "", "pixel-options " + select.id + "-options");
  trigger.type = "button";
  trigger.id = select.id + "-button";
  list.id = select.id + "-options";
  list.hidden = true;
  list.setAttribute("role", "listbox");
  trigger.setAttribute("role", "combobox");
  trigger.setAttribute("aria-controls", list.id);
  trigger.setAttribute("aria-expanded", "false");
  trigger.setAttribute("aria-haspopup", "listbox");
  select.after(trigger);
  document.body.append(list);
  let current = 0,
    term = "",
    lastKey = 0;
  function close() {
    list.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    trigger.removeAttribute("aria-activedescendant");
    term = "";
  }
  function place() {
    if (list.hidden) return;
    const r = trigger.getBoundingClientRect();
    const above = r.top - 12,
      below = innerHeight - r.bottom - 12;
    const flip = below < Math.min(list.scrollHeight + 4, 300) && above > below;
    list.style.maxHeight =
      Math.min(336, Math.max(90, flip ? above : below)) + "px";
    list.style.left =
      Math.max(
        6,
        Math.min(innerWidth - list.offsetWidth - 6, r.right - list.offsetWidth),
      ) + "px";
    list.style.top =
      (flip ? r.top - 6 - list.offsetHeight : r.bottom + 6) + "px";
  }
  function mark(i, scroll = true) {
    current = Math.min(list.children.length - 1, Math.max(0, i));
    const item = list.children[current];
    if (!item) return;
    list.querySelector(".cursor")?.classList.remove("cursor");
    item.classList.add("cursor");
    trigger.setAttribute("aria-activedescendant", item.id);
    if (scroll) {
      const top = item.offsetTop,
        bottom = top + item.offsetHeight;
      if (top < list.scrollTop) list.scrollTop = top;
      if (bottom > list.scrollTop + list.clientHeight)
        list.scrollTop = bottom - list.clientHeight;
    }
  }
  function choose(i) {
    const value = select.options[i]?.value;
    close();
    trigger.focus({ preventScroll: true });
    if (value === undefined || value === select.value) return;
    select.value = value;
    select.dispatchEvent(new Event("change", { bubbles: true }));
  }
  function open() {
    if (!list.children.length) return;
    list.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    place();
    mark(select.selectedIndex);
  }
  function icon(option) {
    const i = Number(option.value);
    if (!language && i >= 0 && window.strategyPets)
      return window.strategyPets.icon(i);
    const glyph = element(
      "span",
      language ? option.value.slice(0, 2).toUpperCase() : "",
      "picker-icon",
    );
    glyph.setAttribute("aria-hidden", "true");
    return glyph;
  }
  function sync(stats = []) {
    const label = select.getAttribute("aria-label");
    const selected = select.selectedOptions[0];
    if (!selected) return;
    const oldKey = list.children[current]?.dataset.key;
    trigger.replaceChildren(
      icon(selected),
      element("span", selected.text, "chosen"),
    );
    trigger.setAttribute("aria-label", label + " · " + selected.text);
    list.setAttribute("aria-label", label);
    list.replaceChildren(
      ...Array.from(select.options, (option, index) => {
        const row = element("div", "", "pixel-option");
        const stat = language ? null : stats[Number(option.value)];
        row.setAttribute("role", "option");
        row.setAttribute("aria-selected", String(option.selected));
        row.id = list.id + "-" + index;
        row.dataset.key = stat ? data.keys[stat.i] : option.value;
        row.append(icon(option), element("span", option.text, "option-title"));
        if (stat) {
          const value = stat.settled ? signed(stat.total) + " U" : "—";
          row.append(
            element("span", value, "option-value " + color(stat.total)),
          );
        }
        const tick = element("span", "", "tick");
        tick.setAttribute("aria-hidden", "true");
        row.append(tick);
        row.onpointermove = (e) => {
          if (e.pointerType === "mouse") mark(index, false);
        };
        row.onclick = () => choose(index);
        return row;
      }),
    );
    if (!list.hidden) {
      const index = Array.from(list.children).findIndex(
        (o) => o.dataset.key === oldKey,
      );
      place();
      mark(index < 0 ? select.selectedIndex : index);
    }
  }
  trigger.onclick = () => (list.hidden ? open() : close());
  trigger.onkeydown = (e) => {
    if (e.key === "Tab") {
      close();
      return;
    }
    if (e.key === "Escape") {
      close();
      e.preventDefault();
      return;
    }
    if (e.ctrlKey || e.metaKey) return;
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (!e.repeat) list.hidden ? open() : choose(current);
      return;
    }
    if (["ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) {
      e.preventDefault();
      if (list.hidden) open();
      else
        mark(
          e.key === "Home"
            ? 0
            : e.key === "End"
              ? list.children.length - 1
              : current + (e.key === "ArrowDown" ? 1 : -1),
        );
    } else if (e.key.length === 1 && !e.altKey) {
      e.preventDefault();
      if (list.hidden) open();
      term = (e.timeStamp - lastKey > 800 ? "" : term) + e.key.toLowerCase();
      lastKey = e.timeStamp;
      const i = Array.from(select.options).findIndex((opt) =>
        opt.text.toLowerCase().startsWith(term),
      );
      if (i >= 0) mark(i);
    }
  };
  function outside(e) {
    if (!trigger.contains(e.target) && !list.contains(e.target)) close();
  }
  document.addEventListener("pointerdown", outside);
  document.addEventListener("focusin", outside);
  window.addEventListener("resize", place);
  window.addEventListener("scroll", close);
  select.classList.add("native-picker");
  select.tabIndex = -1;
  select.setAttribute("aria-hidden", "true");
  sync();
  return sync;
}
const syncLanguage = pixelMenu($("#language")),
  syncStrategy = pixelMenu($("#strategy"));

function selectStrategy(index) {
  selectedTime = null;
  id = index;
  $("#strategy").value = id;
  page = 0;
  render();
  revealStrategy(index);
}
function revealStrategy(index) {
  const list = $("#list");
  const row = list.querySelector('[data-strategy="' + index + '"]');
  if (row) {
    const top =
      row.getBoundingClientRect().top - list.getBoundingClientRect().top;
    if (top < 0 || top + row.offsetHeight > list.clientHeight)
      list.scrollTop += top - (list.clientHeight - row.offsetHeight) / 2;
  }
}
// Overlay scrollbars can disappear on macOS and phones. Mirror the native
// scroll area with a persistent, draggable track without intercepting touch.
const rankList = $("#list"), rankScroll = $("#rank-scrollbar");
function syncRankScroll() {
  const height = rankList.clientHeight;
  const content = rankList.scrollHeight;
  const limit = content - height;
  rankScroll.max = limit;
  rankScroll.disabled = !limit;
  rankScroll.style.setProperty("--thumb", (content ? 100 * height / content : 100) + "%");
  rankScroll.value = rankList.scrollTop;
}
rankScroll.oninput = () => { rankList.scrollTop = rankScroll.valueAsNumber; };
rankList.onscroll = () => { rankScroll.value = rankList.scrollTop; };
if (window.ResizeObserver) new ResizeObserver(syncRankScroll).observe(rankList);
let descending = true;
$("#rank").onclick = () => {
  descending = !descending;

  $("#list").scrollTop = 0;
  render();
};
// A bot's level is derived from settled profit, never from the visible period or arena.
function growth(net) {
  const xp = Number.isFinite(net) ? Math.max(0, net) : 0;
  const level = Math.floor(xp / 100) + 1;
  const stage = xp >= 1000 ? 3 : xp >= 500 ? 2 : 1;
  const title = tr(["初始", "进化", "觉醒"][stage - 1]);
  const display = String(Math.floor(xp * 100 + 1e-8) / 100);
  return { xp, level, stage, title, display, progress: xp % 100 };
}
// Period rates drive the arena. Lifetime XP never changes with the date filter.
function streakTier(streak) {
  return streak >= 12 ? 4 : streak >= 8 ? 3 : streak >= 5 ? 2 : streak >= 3 ? 1 : 0;
}
const STATUS_LABELS = {
  entries_paused: "暂停",
  draining: "排空",
  drawdown_paused: "回撤暂停",
  valuation_paused: "估值暂停",
  unreconciled_buy: "未对账",
  unreconciled_orders: "对账中",
  network_hold: "网络挂起",
  loss_streak_cooldown: "连败冷却",
  sizing_cooldown: "风控冷却",
  latency_guard: "延迟守卫",
  toxic_guard: "毒流守卫",
  loss_streak_warning: "连败预警",
  attempt_used: "单发完成",
  insufficient_daily_budget: "今日预算不足一笔",
  working_orders: "挂单",
  holding: "持仓",
  running: "运行中",
  status_stale: "状态过期",
  no_runtime_snapshot: "未上报",
};
const STATUS_ICONS = {
  paused: "💫",
  halted: "💫",
  cooldown: "💫",
  guard: "💫",
  offline: "⚠️",
  unknown: "⚠️",
  done: "🏁",
};
function statusTitle(rt) {
  if (!rt) return "";
  const label = tr(STATUS_LABELS[rt.reason] || rt.reason || "未知");
  const parts = [tr("策略状态") + ": " + label + " (" + rt.reason + ")"];
  if (rt.pending > 0) parts.push(tr("挂单") + " " + rt.pending);
  if (rt.open > 0) parts.push(tr("持仓") + " " + rt.open);
  if (rt.daily_wl) parts.push(tr("今日") + " " + rt.daily_wl);
  if (Number.isFinite(rt.daily_pnl))
    parts.push(
      tr("今日PnL") +
        " " +
        (rt.daily_pnl >= 0 ? "+" : "") +
        rt.daily_pnl.toFixed(4) +
        "U",
    );
  if (rt.losses > 0) parts.push(tr("连续亏损") + " " + rt.losses);
  if (rt.updated_ts) parts.push(tr("更新于") + " " + date(rt.updated_ts));
  return parts.join(" · ");
}
function standings(snapshot, period, windows) {
  const stats = snapshot.names.map((name, i) => {
    const [entered, opportunities, wins, closed] = snapshot.rates[period][i];
    const entry = fraction(entered, opportunities),
      win = fraction(wins, closed);
    const g = growth(snapshot.lifetime?.[i]);
    // A baseline keeps new bots playable. Growth tapers to fit the 120px scene.
    const levels = g.level - 1 + g.progress / 100;
    return {
      name,
      i,
      liveEnabled: snapshot.sizing?.[i]?.live_enabled !== false,
      boost: snapshot.sizing?.[i]?.factor ?? 1,
      boostReason: snapshot.sizing?.[i]?.reason || "",
      runtime: snapshot.runtime?.[i] || null,
      entry,
      win,
      total: 0,
      settled: false,
      growth: g,
      maxHp: 60 + Math.round(100 * (win ?? 0)),
      activity: 0.65 + 1.35 * (entry ?? 0),
      size:
        1 +
        (0.35 * g.xp) / (g.xp + 5) +
        (0.78 * levels) / (levels + 6) +
        0.025 * Math.min(10, g.level - 1),
    };
  });
  for (const row of windows) {
    stats[row[1]].settled = true;
    stats[row[1]].total += row[6];
  }
  // Compare ratios before display rounding. Remove floating point noise from P&L.
  const best = { entry: -Infinity, win: -Infinity, profit: -Infinity };
  for (const stat of stats) {
    stat.profit = stat.settled ? Number(stat.total.toFixed(8)) : null;
    for (const key of Object.keys(best)) {
      if (stat[key] !== null) best[key] = Math.max(best[key], stat[key]);
    }
  }
  for (const stat of stats)
    stat.leaders = Object.keys(best).filter((key) => stat[key] === best[key]);
  return stats;
}
const boostPaint = new Map();
function renderRoster(all) {
  $("#rank").textContent = tr("收益 U · XP") + (descending ? " ↓" : " ↑");
  const list = $("#list");
  const offset = list.scrollTop;
  const focus = list.contains(document.activeElement)
    ? document.activeElement.dataset.key
    : null;
  const stats = standings(data, days, all.windows);
  const ranked = stats
    .slice()
    .sort(
      (a, b) =>
        Number(b.liveEnabled) - Number(a.liveEnabled) ||
        Number(b.settled) - Number(a.settled) ||
        (descending ? b.total - a.total : a.total - b.total) ||
        a.i - b.i,
    );
  const pets = window.strategyPets;
  // Latest hourly dynamic-sizing multiplier per strategy (index-aligned), for the boost bar.
  const sizing = data.sizing || [];
  const winStreaks = data.win_streaks || [];
  const boostMax = Math.max(
    1,
    ...sizing.filter((z) => z && z.live_enabled !== false).map((z) => z.factor),
  );
  if (pets) pets.update(stats, id, selectStrategy);
  $("#roster-info").textContent =
    stats.length + " " + tr("个策略 · 小字为场次");
  const rows = document.createDocumentFragment();
  const options = [new Option(tr("全部策略"), -1)];
  for (const stat of ranked) {
    const { i, name, settled, total, growth: g, leaders } = stat;
    const b = element("button", "", "line" + (id === i ? " active" : ""));
    b.dataset.strategy = i;
    b.dataset.live = stat.liveEnabled ? "on" : "disabled";
    b.dataset.key = data.keys?.[i] ?? String(i);
    b.setAttribute("aria-pressed", id === i);
    const [entered, opportunities, wins, closed] = data.rates[days][i];
    function cell(key) {
      const el = element("span", "", "metric metric-" + key);
      if (leaders.includes(key)) {
        el.classList.add("leader");
        el.append(element("span", "NO.1", "badge"));
      }
      return el;
    }
    function ratio(key, n, d) {
      const item = cell(key);
      item.append(element("b", percent(stat[key])), element("em", n + "/" + d));
      return item;
    }
    const label = element("span", "", "name s" + i);
    if (pets) {
      label.append(pets.icon(i));
      b.style.setProperty("--pet", pets.accent(i));
      b.style.setProperty("--hop", 1.6 / stat.activity + "s");
      b.title = name + " · " + pets.species(i);
      b.onpointerenter = (e) => {
        if (e.pointerType === "mouse") pets.highlight(i);
      };
      b.onpointerleave = () => pets.highlight(-1);
    }
    label.append(element("span", name, "bot-title"));
    const statusCell = element("span", "", "metric metric-status");
    const streak = winStreaks[i] || 0;
    const tier = streakTier(streak);
    if (tier) {
      const badge = element(
        "span",
        "🔥x " + streak,
        "win-streak-badge",
      );
      badge.dataset.tier = tier;
      badge.title = tr("当前连胜") + " " + streak + " " + tr("场");
      statusCell.append(badge);
    }
    const rt = stat.runtime;
    if (rt) b.dataset.strategyState = rt.state;
    if (!stat.liveEnabled && (!rt || rt.state === "disabled")) {
      const disabled = element("span", "💀", "live-disabled-badge");
      disabled.title = tr("实盘已关闭");
      disabled.setAttribute("aria-label", tr("实盘已关闭"));
      statusCell.append(disabled);
      b.setAttribute("aria-label", name + " · 💀 " + tr("实盘已关闭"));
    } else if (rt && rt.state !== "online" && rt.state !== "active") {
      const badge = element(
        "span",
        STATUS_ICONS[rt.state] || "⚠️",
        "strategy-status-badge",
      );
      badge.dataset.state = rt.state;
      badge.dataset.reason = rt.reason || "";
      badge.title = statusTitle(rt);
      badge.setAttribute("aria-label", badge.title);
      statusCell.append(badge);
    }
    if (!statusCell.childNodes.length)
      statusCell.append(element("span", "—", "status-empty"));
    const sz = sizing[i];
    if (sz) {
      // Applied live multiplier; disabled bots are zero and excluded from normalization.
      const line = element("span", "", "boost-line");
      const bar = element("span", "", "boost-bar");
      const fill = element("span", "", "boost-fill");
      const ratio = Math.max(0, Math.min(1, sz.factor / boostMax));
      const width = (ratio * 100).toFixed(1);
      const boostKey = data.keys?.[i] ?? name;
      const previousWidth = boostPaint.get(boostKey);
      fill.style.width = width + "%";
      if (
        previousWidth !== undefined &&
        previousWidth !== width &&
        !reduceMotion?.matches
      )
        fill.animate(
          [{ width: previousWidth + "%" }, { width: width + "%" }],
          { duration: 480, easing: "cubic-bezier(.2,.7,.2,1)" },
        );
      boostPaint.set(boostKey, width);
      fill.dataset.boost = sz.factor > 1.000001 ? "up" : sz.factor < 0.999999 ? "down" : "flat";
      const tick = element("span", "", "boost-tick");
      tick.style.left = (Math.min(1, 1 / boostMax) * 100).toFixed(1) + "%";
      bar.append(fill, tick);
      line.append(
        element(
          "span",
          "×" + sz.factor.toFixed(sz.factor > 0.995 && sz.factor < 1.005 ? 3 : 2),
          "boost-num",
        ),
        bar,
      );
      line.dataset.reason = sz.reason || "";
      line.dataset.live = stat.liveEnabled ? "on" : "disabled";
      line.title = [
        tr("动态下注") + " ×" + sz.factor.toFixed(2),
        stat.liveEnabled ? "" : "💀 " + tr("实盘已关闭"),
        sz.hour ? tr("调仓时段") + " " + date(sz.hour).slice(0, 11) + " " + tr("北京时间") : "",
        tr("连胜随结算更新，倍率按整点评估"),
      ].filter(Boolean).join(" · ");
      line.setAttribute("aria-label", line.title + (sz.reason ? " · " + sz.reason : ""));
      label.append(line);
    }
    const profit = cell("profit");
    const progress = element("span", "", "xp-line");
    progress.dataset.stage = g.stage;
    const bar = element("span", "", "xp-bar");
    const fill = element("span", "");
    fill.style.width = g.progress + "%";
    bar.append(fill);
    progress.append(element("span", "Lv." + g.level), bar);
    profit.append(
      element("b", settled ? signed(total) : "—", color(total)),
      progress,
    );
    const xpText = g.display + " / " + g.level * 100 + " XP";
    progress.setAttribute("aria-label", "Lv." + g.level + " · " + xpText);
    b.title = [
      b.title || name,
      g.title,
      xpText,
      tr("活跃度") + " ×" + stat.activity.toFixed(2),
      stat.liveEnabled ? "" : "💀 " + tr("实盘已关闭"),
      statusTitle(rt),
    ].filter(Boolean).join(" · ");
    b.append(
      label,
      statusCell,
      ratio("entry", entered, opportunities),
      ratio("win", wins, closed),
      profit,
    );
    b.onclick = () => selectStrategy(id === i ? -1 : i);
    rows.append(b);
    options.push(
      new Option(
        stat.liveEnabled ? name : "💀 " + name + " · " + tr("实盘已关闭"),
        i,
      ),
    );
  }
  list.textContent = "";
  list.append(rows);
  radar.paint();
  if (!ranked.length) list.append(element("p", tr("暂无已成交策略"), "empty"));
  if (focus != null)
    list
      .querySelector('[data-key="' + focus + '"]')
      ?.focus({ preventScroll: true });
  list.scrollTop = offset;
  syncRankScroll();
  const menu = $("#strategy");
  menu.textContent = "";
  menu.append(...options);
  menu.value = id;
  syncStrategy(stats);
}
function render() {
  if (!data) return;
  const all = {};
  view = {};
  for (const key of Object.keys(headings)) {
    all[key] = data[key].filter((row) => row[0] >= data.ts - days * 86400);
    view[key] = all[key].filter((row) => id === -1 || row[1] === id);
  }
  renderRoster(all);
  $("#replay").disabled = !view.windows.length;
  const counts = id === -1 ? data.rates[days] : [data.rates[days][id]];
  const [entered, opportunities, wins, closed] = [0, 1, 2, 3].map((i) =>
    counts.reduce((n, row) => n + row[i], 0),
  );
  const stats = [
    ["出手场次", entered],
    ["出手率", percent(fraction(entered, opportunities))],
    ["结算场次", closed],
    ["胜率", percent(fraction(wins, closed))],
  ];
  if (id !== -1) {
    const streak = (data.win_streaks || [])[id] || 0;
    const tier = streakTier(streak);
    stats.push([tr("当前连胜"), tier ? "🔥x " + streak : String(streak), tier]);
  }
  $("#metrics").textContent = "";
  $("#metrics").append(
    ...stats.map(([key, value, tier]) => {
      const item = element("div", tier ? "streak-metric" : "");
      if (tier) item.dataset.tier = tier;
      item.append(element("span", tr(key)), element("b", value));
      return item;
    }),
  );
  series = buildSeries(all.windows);
  let total = 0;
  points = view.windows
    .slice()
    .reverse()
    .map((r) => [r[0], (total += r[6])]);
  setTotal(total, points.length > 0, true);
  draw();
  table();
}
function table() {
  if (!view) return;
  const rows = view.windows,
    perPage = compactRecords.matches ? 5 : 10,
    pages = Math.max(1, Math.ceil(rows.length / perPage));
  page = Math.min(page, pages - 1);
  $("#prev").disabled = !page;
  $("#next").disabled = page >= pages - 1;
  $("#page").textContent = page + 1 + " / " + pages;
  $("#count").textContent = rows.length + " " + tr("条");
  const header = element("tr", "");
  header.append(...headings.windows.map((h) => element("th", tr(h))));
  $("thead").textContent = "";
  $("thead").append(header);
  const body = $("tbody");
  body.textContent = "";
  for (const [ts, i, start, sec, side, a, b] of rows.slice(
    page * perPage,
    page * perPage + perPage,
  )) {
    const row = element("tr", "");
    const market = element("td", "", "market");
    const ticker =
      data.markets?.[i + "/" + start + "/" + sec] ||
      (sec ? sec / 60 + "m" : tr("预测市场"));
    market.append(
      element(
        "span",
        ticker,
        !sec ? "copy-market" : sec === 900 ? "long" : "short",
      ),
    );
    market.append(document.createTextNode(date(start).slice(0, 11)));
    const strategy = element("td", data.names[i], "name");
    if (window.strategyPets)
      strategy.style.setProperty("--dot", window.strategyPets.accent(i));
    row.append(
      element("td", date(ts)),
      strategy,
      market,
      element(
        "td",
        side,
        ["UP", "YES"].includes(side) ? "pos" : side === "—" ? "" : "neg",
      ),
    );
    const cell = element("td", b === null ? tr("待结算") : signed(b), color(b));
    const play = element("button", cell.textContent, "play-result");
    play.title = tr("回放这笔结算");
    play.onclick = () => {
      playResult([ts, i, start, sec, side, a, b]);
      $(".panorama").scrollIntoView({ block: "center" });
    };
    cell.replaceChildren(play);
    row.append(element("td", a), cell);
    row.className = "entry windows";
    Array.from(row.cells).forEach(
      (cell, j) => (cell.dataset.label = tr(headings.windows[j])),
    );
    body.append(row);
  }
  if (!rows.length) {
    const cell = body.insertRow().insertCell();
    cell.colSpan = headings.windows.length;
    cell.textContent = tr("所选时段暂无记录");
  }
}
compactRecords.addEventListener("change", () => {
  page = 0;
  table();
});
const canvas = $("#plot canvas");
const chartLeft = 49, chartRight = 15;
const totalInk = "#29f5ff";
const slider = $("#scrub");
let selectedTime = null;
document.fonts?.ready.then(() => draw());
let chartFrame = 0,
  chartTimer = 0;
const chartFrameDelay = 1000 / 12;
const boardPaused = () => document.documentElement.classList.contains("paused");
function cancelChartPulse() {
  if (chartFrame) cancelAnimationFrame(chartFrame);
  if (chartTimer) clearTimeout(chartTimer);
  chartFrame = chartTimer = 0;
}
function scheduleChartPulse() {
  if (
    chartFrame ||
    chartTimer ||
    reduceMotion?.matches ||
    document.hidden ||
    boardPaused()
  )
    return;
  chartTimer = setTimeout(() => {
    chartTimer = 0;
    if (document.hidden || boardPaused()) return;
    chartFrame = requestAnimationFrame((ts) => {
      chartFrame = 0;
      draw(ts);
    });
  }, chartFrameDelay);
}
function buildSeries(windows) {
  const grouped = new Map();
  for (const row of windows) {
    const bucket = grouped.get(row[1]);
    if (bucket) bucket.push(row);
    else grouped.set(row[1], [row]);
  }
  return [...grouped.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([i, rows]) => {
      let total = 0;
      const pts = rows
        .slice()
        .reverse()
        .map((r) => [r[0], (total += r[6])]);
      return {
        i,
        ink: strategyInk(i, pts[pts.length - 1][1] < 0 ? "#ff63a4" : "#18ffe3"),
        points: pts,
      };
    });
}
// Find the final settlement at or before t, including ties at the same second.
function settlementAt(pts, t) {
  let lo = 0, hi = pts.length;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (pts[mid][0] <= t) lo = mid + 1;
    else hi = mid;
  }
  return pts[lo - 1];
}
function valueAt(pts, t) {
  return settlementAt(pts, t)?.[1] ?? 0;
}
function curvePointAt(pts, cum, dist) {
  for (let i = 1; i < cum.length; i++) {
    if (dist <= cum[i]) {
      const span = cum[i] - cum[i - 1];
      const ratio = span > 0 ? (dist - cum[i - 1]) / span : 0;
      return [
        pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * ratio,
        pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * ratio,
      ];
    }
  }
  return pts[pts.length - 1];
}
function draw(ts) {
  if (!data) return;
  const last = data.ts;
  const first = series.length
    ? Math.max(
        last - days * 86400,
        Math.min(...series.map((s) => s.points[0][0])) - 60,
      )
    : last - 1;
  if (!points.length || selectedTime < first) selectedTime = null;
  const t = selectedTime === null ? last : Math.min(selectedTime, last);
  slider.min = first;
  slider.max = last;
  slider.value = t;
  slider.disabled = !points.length;
  $("#latest").disabled = selectedTime === null;
  const asof = $("#asof");
  asof.title = date(t) + " " + tr("北京时间");
  asof.textContent = selectedTime === null
    ? tr("最新") + " " + date(t).slice(0, 5) + " · " + tr("北京时间")
    : tr("回看") + " " + asof.title;
  const v = valueAt(points, t);
  if (selectedTime !== null || Math.abs(v - (totalTarget ?? NaN)) > 1e-6)
    setTotal(v, points.length > 0, false);
  else if (!totalFrame) paintTotal(v, points.length > 0);
  slider.setAttribute(
    "aria-valuetext",
    date(t) + " " + $("#total").textContent + " U",
  );
  const w = canvas.clientWidth,
    h = canvas.clientHeight,
    r = Math.min(window.devicePixelRatio || 1, 2);
  const pixelWidth = Math.max(1, Math.round(w * r));
  const pixelHeight = Math.max(1, Math.round(h * r));
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(r, 0, 0, r, 0, 0);
  ctx.clearRect(0, 0, w, h);
  ctx.font = "12px Fusion, monospace";
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#c9bcff";

  if (!points.length) {
    cancelChartPulse();
    ctx.textAlign = "center";
    ctx.fillText(tr("暂无已结算收益"), w / 2, h / 2);
    return;
  }
  const overlaid = id === -1;
  const visible = overlaid ? series : series.filter((s) => s.i === id);
  const layered = visible.length > 1;
  const ink = layered ? totalInk : visible[0].ink;
  $(".hero").style.setProperty("--pet", ink);
  const layers = layered ? [...visible, { points, ink }] : visible;
  let min = 0, max = 0;
  for (const s of layers)
    for (const [, amount] of s.points) {
      min = Math.min(min, amount);
      max = Math.max(max, amount);
    }
  if (max === min) {
    min -= 1;
    max += 1;
  }
  const left = chartLeft, right = w - chartRight, top = 16, bottom = h - 30;
  if (right <= left || bottom <= top) return;
  const x = (stamp) => left + ((right - left) * (stamp - first)) / (last - first);
  const y = (amount) => bottom - ((bottom - top) * (amount - min)) / (max - min);
  const zero = y(0);
  const span = last - first;
  drawChartGrid(ctx, x, y, min, max, first, span, w, h);

  const traces = layers.map((s) => {
    // Hold zero before the first settlement and the last result through now.
    const pts = [[left, zero], [x(s.points[0][0]), zero]];
    for (const [stamp, amount] of s.points) pts.push([x(stamp), y(amount)]);
    pts.push([right, pts[pts.length - 1][1]]);
    const path = new Path2D();
    path.moveTo(left, zero);
    for (const [px, py] of pts) path.lineTo(px, py);
    return { ...s, path, pts };
  });
  const main = traces[traces.length - 1];
  // Paint every translucent area first. Negative returns fade upwards to
  // the same zero line, keeping each series in its own (unstacked) units.
  for (const s of traces) {
    const primary = s === main;
    const area = new Path2D(s.path);
    area.lineTo(right, zero);
    area.closePath();
    const ink = s.ink;
    const fill = ctx.createLinearGradient(0, top, 0, bottom);
    const fade = "color-mix(in srgb, " + ink + " 2%, transparent)";
    const edge = "color-mix(in srgb, " + ink + " 39%, transparent)";
    if (max > 0) fill.addColorStop(0, edge);
    fill.addColorStop(max / (max - min), fade);
    if (min < 0) fill.addColorStop(1, edge);
    ctx.save();
    ctx.globalAlpha = primary ? 0.88 : 0.50;
    ctx.fillStyle = fill;
    ctx.fill(area);
    ctx.restore();
  }
  ctx.save();
  ctx.lineJoin = ctx.lineCap = "round";
  for (const s of traces) {
    const primary = s === main;
    ctx.lineWidth = primary ? 5 : 3.5;
    ctx.strokeStyle = "#030719c9";
    ctx.stroke(s.path);
    ctx.strokeStyle = s.ink;
    ctx.shadowColor = s.ink;
    ctx.shadowBlur = (primary ? 12 : 6) * r;
    ctx.lineWidth = primary ? 2.8 : 1.8;
    ctx.stroke(s.path);
    ctx.shadowBlur = 0;
    if (primary) {
      ctx.strokeStyle = "#ffffffa6";
      ctx.lineWidth = 0.9;
      ctx.stroke(s.path);
    }
  }
  ctx.restore();
  const { pts, path: curve } = main;
  // Mark actual observations on sparse charts, never invent intermediate nodes.
  if (points.length <= (right - left) / 14) {
    for (let i = 2; i < pts.length - 1; i++)
      neonNode(ctx, pts[i][0], pts[i][1], ink, 2.6);
  }
  if (!layered && selectedTime === null && !reduceMotion?.matches && !boardPaused()) {
    drawChartPulse(ctx, curve, pts, ink, ts, top, bottom);
  } else cancelChartPulse();
  const cursor = x(t);
  if (selectedTime !== null) {
    ctx.fillStyle = "#03061999";
    ctx.fillRect(cursor, 0, w - cursor, bottom + 6);
    ctx.fillStyle = "#f1fdff";
    ctx.fillRect(cursor, top - 6, 1, bottom - top + 12);
    ctx.fillStyle = "#e7ffff42";
    ctx.fillRect(left, y(v), cursor - left, 1);
  }
  for (const s of traces) {
    const primary = s === main;
    const settled = settlementAt(s.points, t);
    if (!settled) continue;
    const [stamp, amount] = settled;
    const px = selectedTime === null ? cursor : x(stamp);
    const py = y(amount);
    // Never use a visually interpolated balance for the historical readout.
    if (cursor - px > 5) {
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = s.ink;
      ctx.globalAlpha = primary ? 1 : 0.6;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(cursor, py);
      ctx.stroke();
      ctx.restore();
    }
    neonNode(ctx, px, py, s.ink, primary ? 5 : 3, primary);
  }
}
// Anchor labels to whole hours in Beijing time, independently of the scrubber.
function hourTicks(first, span, width) {
  const hours = span / 3600;
  const count = Math.max(2, Math.floor(width / (hours > 24 ? 94 : 64)));
  const step = [1, 2, 3, 4, 6, 8, 12, 24, 48, 72, 96, 120, 168, 336, 720]
    .find((h) => h * count >= hours) ?? 720;
  const start = Math.ceil((first + 28800) / (3600 * step)) * step;
  const ticks = [];
  for (let hour = start; hour * 3600 - 28800 <= first + span; hour += step) {
    const stamp = hour * 3600 - 28800;
    const text = date(stamp);
    const label = step >= 24 ? text.slice(0, 5)
      : hours >= 24 && hour % 24 === 0 ? text.slice(0, 11) : text.slice(6, 11);
    ticks.push({ stamp, label });
  }
  return ticks;
}
function drawChartGrid(ctx, x, y, min, max, first, span, w, h) {
  const left = x(first), right = x(first + span);
  const top = y(max), bottom = y(min), zero = y(0);
  // The grid shares the exact time and P&L transforms used by the curves.
  ctx.save();
  ctx.lineWidth = 1;
  ctx.strokeStyle = "#79cfff2b";
  ctx.fillStyle = "#a0bbdb";
  ctx.beginPath();
  ctx.textAlign = "center";
  for (const { stamp, label } of hourTicks(first, span, right - left)) {
    const px = x(stamp);
    const half = ctx.measureText(label).width / 2;
    ctx.fillText(label, Math.max(left + half, Math.min(right - half, px)), h - 7);
    ctx.moveTo(px, top);
    ctx.lineTo(px, bottom + 5);
  }
  ctx.textAlign = "right";
  for (let i = 0; i <= 4; i++) {
    const amount = min + ((max - min) * i) / 4;
    const py = y(amount);
    ctx.moveTo(left, py);
    ctx.lineTo(right, py);
    if (Math.abs(py - zero) > 14)
      ctx.fillText(amount.toFixed(2), left - 8, py + 4, left - 10);
  }
  ctx.stroke();
  ctx.fillStyle = "#d1faff";
  ctx.fillText("0.00", left - 8, zero + 4);
  ctx.fillRect(left, zero, right - left, 1);
  ctx.restore();
}
function neonNode(ctx, x, y, ink, radius, halo = false) {
  ctx.save();
  ctx.translate(x, y);
  if (halo) {
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 14);
    glow.addColorStop(0, ink);
    glow.addColorStop(1, "transparent");
    ctx.fillStyle = glow;
    ctx.fillRect(-14, -14, 28, 28);
  }
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = halo ? "#fff" : "#060923";
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.restore();
}
function drawChartPulse(ctx, curve, pts, ink, ts, top, bottom) {
  const cum = [0];
  for (let i = 1; i < pts.length; i++)
    cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const totalLen = cum[cum.length - 1];
  const cycle = 3400;
  const head = (((ts || performance.now()) % cycle) / cycle) * (totalLen + 120) - 60;
  const dashLen = Math.min(84, totalLen * 0.22);
  ctx.save();
  ctx.setLineDash([dashLen, totalLen + 200]);
  ctx.lineDashOffset = dashLen - head;
  ctx.lineWidth = 5;
  ctx.strokeStyle = ink;
  ctx.shadowColor = ink;
  ctx.shadowBlur = 18;
  ctx.stroke(curve);
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = "#ffffff";
  ctx.shadowBlur = 8;
  ctx.stroke(curve);
  ctx.restore();
  if (head >= 0 && head <= totalLen) {
    const [hx, hy] = curvePointAt(pts, cum, head);
    const beam = ctx.createLinearGradient(0, top, 0, bottom);
    beam.addColorStop(0, "color-mix(in srgb, " + ink + " 0%, transparent)");
    beam.addColorStop(1, "color-mix(in srgb, " + ink + " 38%, transparent)");
    ctx.fillStyle = beam;
    ctx.fillRect(hx - 1, top, 2, bottom - top);
    ctx.beginPath();
    ctx.arc(hx, hy, 4, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = ink;
    ctx.shadowBlur = 16;
    ctx.fill();
    ctx.shadowBlur = 0;
  }
  scheduleChartPulse();
}
function seek(ts) {
  selectedTime = ts >= data.ts ? null : ts;
  draw();
}
slider.oninput = () => seek(+slider.value);
$("#latest").onclick = () => seek(data.ts);
function inspect(e) {
  if (!points.length) return;
  const portion = Math.max(
    0,
    Math.min(1, (e.offsetX - chartLeft) / (canvas.clientWidth - chartLeft - chartRight)),
  );
  seek(Math.round(+slider.min + portion * (data.ts - slider.min)));
}
canvas.onpointerdown = inspect;
canvas.onpointermove = inspect;
canvas.onpointerleave = (e) => {
  if (e.pointerType === "mouse" && data) seek(data.ts);
};
if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(canvas);
else window.addEventListener("resize", () => draw());
$("#strategy").onchange = (e) => selectStrategy(+e.target.value);
for (const b of document.querySelectorAll("nav button"))
  b.onclick = () => {
    b.parentElement.querySelector(".active").classList.remove("active");
    b.classList.add("active");
    page = 0;
    selectedTime = null;
    days = +b.dataset.days;
    render();
  };
$("#prev").onclick = () => {
  page--;
  table();
};
$("#next").onclick = () => {
  page++;
  table();
};
// Compare the full snapshot, not the filtered list. A ranking change or a period
// switch must never generate a new settlement.
let knownResults = null,
  lastReplay = null;
function resultKey(row) {
  return JSON.stringify([
    data.keys?.[row[1]] ?? data.names[row[1]],
    row[0],
    row[2],
    row[3],
  ]);
}
function playResult(row, mode = "回放") {
  const [ts, i, , , , , profit] = row;
  if (mode === "回放") lastReplay = resultKey(row);
  window.strategyPets?.result(data.names[i], profit, date(ts), mode);
}
$("#replay").onclick = () => {
  if (!view?.windows.length) return;
  const previous = view.windows.findIndex(
    (row) => resultKey(row) === lastReplay,
  );
  playResult(view.windows[(previous + 1) % view.windows.length]);
};
function announceResults() {
  const current = new Set(data.windows.map(resultKey));
  if (knownResults === null) {
    if (
      view.windows.length &&
      !document.documentElement.classList.contains("paused")
    )
      playResult(view.windows[0], "首屏");
  } else {
    const fresh = data.windows.filter(
      (row) => !knownResults.has(resultKey(row)) && row[0] >= data.ts - 120,
    );
    for (const row of fresh.reverse()) playResult(row, "新结算");
  }
  knownResults = current;
}
const DONATIONS = {
  predict: {
    label: "BSC USDT",
    hint: "无需投票，在钱包内自定金额。请使用 BSC 网络转入 USDT。",
    address: "0x33F33517799d0F171De505E29E5EFfFf076C9e51",
    qr:
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAN4AAADeAQAAAAB6HIMaAAABpUlEQVR4nO1YwY3DMAyjYwN9uhvcKO4GN1JXc0a5DexnARc6UErzyxX9nPWIEBSNhaAES1N0guCwnstxDzibOEmYpgSImHILr1xFJDbeR5HhEm0UkVZGrlGhSiu26A+tNntIr/vHlyQghNtUQO+bqd/Qg8ngsyenNLM8r//9mx82Ez+yoCP+BOnfwDo6xBrLX08uk5rPEAJZLYl6uCesIYSZgI5LXgUUFW2hRWj584TNwWKDeVeUytXs08FAVrOMXNVvK42Xk8LndFgIrK2p38xyKeBcx1xAxyUqg5HJqhFL9WbPuq06eVWrFG0dKG7RgmGGCAflSuTcdF7RxoYBEwNBRt9oxw5V9aAyqG7RitTY1LW4yyCiKdcrWqjZMi3Y5ddvsQ1ZFOEs04Sj5wi/aBuxIVMPOhdc6xa5vsyBOE0Gbv3WCtCjmfHsWLdgmccqseYPvs+8sucEm8Vu0TbyqcTaLtOJ5hHtsn97XBnIL2a/3ecJHTu3GhK2bGNvQpxym7egqCvrRVPNVEDvz7zhWtDvZgsJTGX+0IbzbTP8/StnE29I+AUplnOGUDm3AgAAAABJRU5ErkJggg==",
  },
  polymarket: {
    label: "Polygon USDC",
    hint: "无需投票，在钱包内自定金额。请使用 Polygon 网络转入 USDC 或 USDC.e。",
    address: "0xb783C1A76F9753eE9bc88Fa0ACac4D08F0CfAe45",
    qr:
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAN4AAADeAQAAAAB6HIMaAAABrElEQVR4nO1YyW3EMAwcHX9tBynF7ixISelALmULCGA9A8hgMKS82cc6yM98mBAMSvwMxqOhpCA4jC0e14CriIuEU5UQGDPanLGE24LGefb4VyAiSUTWSUR6qUw0TyLdHdrITyOTIczpPtsqqfbIbX6eBCD3j/x1JqD4z2KpFEObuxdAB8UiHUjrsoWwvUmmmOuj6G2XgTGl9TE4d7nLIHsQJ7+/Kz7RKplTL0x6EdGpY7RTkqqs8pvWCcWn30KbgnRyW5OwOzC39egRrWjnSuxipJcMczhF20kmGy7A0Qtdwi23KL987tL162BpaEDtS33Mq4NFAL3UXCS3YD2385CznAnoOIRbrJprmS2gVDZij9xidF62hmlIwpqaV7SJNqs7a0CttAi/aMXEYLZgYvCLdqUAum43EwbZ9orWgrkeEky0LnUbH3dea2HfN6DNW1A3i37vvDBud+m65BbWwui39IEKZdjz3SGNMy2hcruNY4NDtPEpn+xhId3fw40WcTqg1+8JRdAgLagIJJTP8QgS/d55gd1y92OYPyUYn6/jem0+66/Eq4i/SfgBBJ6P3yMrmVwAAAAASUVORK5CYII=",
  },
};
function syncVenueDonation(venue) {
  const donation = DONATIONS[venue === "polymarket" ? "polymarket" : "predict"];
  const title = document.querySelector("#donation .pay h3");
  const hint = document.querySelector("#donation .pay p");
  const qr = document.querySelector("#donation .pay img");
  const address = $("#address");
  if (title) title.textContent = tr("自由捐赠 · " + donation.label);
  if (hint) hint.textContent = tr(donation.hint);
  if (qr) {
    qr.src = donation.qr;
    qr.alt = tr(donation.label.split(" ", 1)[0] + " 捐助地址二维码");
  }
  if (address) address.textContent = donation.address;
}
function syncVenueReferral(venue) {
  const selected = venue === "polymarket" ? "polymarket" : "predict";
  const referral =
    selected === "polymarket"
      ? {
          name: "Polymarket",
          url: "https://polymarket.com/?r=ElysionX",
        }
      : { name: "Predict.fun", url: "https://predict.fun?ref=0F8QC" };
  const link = $(".venue");
  document.body.dataset.venue = selected;
  syncVenueDonation(selected);
  if (!link) return;
  link.dataset.venue = selected;
  link.href = referral.url;
  link.setAttribute(
    "aria-label",
    tr(referral.name + " 推广链接，在新标签页打开"),
  );
  $("#venue-name").textContent = referral.name;
}
// The demo deck is local to the radar. Its ticks cannot update the journal,
// the ranking, or the real order notification queue.
function opportunityDeck() {
  const symbols = "BTC ETH SOL BNB XRP DOGE ADA AVAX LINK SUI TRX OP DOT NEAR LTC TON".split(" ");
  const durations = ["5m", "15m", "1h", "4h"];
  const size = symbols.length * durations.length * 2 * 80;
  const deck = [];
  return (shown) => {
    if (!deck.length) {
      for (let i = 0; i < size; i++) deck.push(i);
      for (let i = size - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
      }
    }
    // Keep different symbols on screen, even when the deck rolls over.
    let k = deck.length - 1;
    while (k > 0 && shown.some((s) => s.symbol === symbols[deck[k] % symbols.length])) k--;
    const n = deck[k];
    deck[k] = deck[deck.length - 1];
    deck.pop();
    const market = Math.floor(n / symbols.length);
    const quote = Math.floor(market / durations.length);
    return {
      symbol: symbols[n % symbols.length],
      duration: durations[market % durations.length],
      up: quote % 2 === 0,
      cents: 10 + Math.floor(quote / 2),
      angle: Math.floor(Math.random() * 360),
      distance: 16 + Math.random() * 25,
    };
  };
}

// Each tile is drawn once, then recycled while edge-on at the rim of the wheel.
// The graphic is decorative; only a real acknowledgement can light the agent.
function paintOpportunity(tile, signal) {
  const ctx = tile.getContext("2d");
  if (!ctx) return;
  const { symbol, up, cents, duration } = signal;
  const ink = up ? "#43ffca" : "#ff679e";
  const seed = [...symbol].reduce((v, c) => v * 31 + c.charCodeAt(0), 0);
  const color = "hsl(" + (seed % 360) + " 95% 72%)";
  const width = tile.clientWidth, height = tile.clientHeight;
  if (!width || !height) return;
  // Stretch only the waveform, keeping the end icons square in both layouts.
  const scale = Math.min(1.1, height / 36, width / 120);
  const span = width / scale;
  tile.width = 2 * width;
  tile.height = 2 * height;
  ctx.setTransform(2 * scale, 0, 0, 2 * scale, 0, height - 36 * scale);
  ctx.lineJoin = ctx.lineCap = "round";
  ctx.save();
  ctx.translate(16, 18);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 1.5;
  const sides = 3 + seed % 6;
  ctx.beginPath();
  for (let i = 0; i < sides; i++) {
    const angle = i * Math.PI * 2 / sides;
    ctx.lineTo(11 * Math.sin(angle), -11 * Math.cos(angle));
  }
  ctx.closePath();
  ctx.stroke();
  ctx.rotate((seed % 4) * Math.PI / 8);
  ctx.fillRect(-3.5, -3.5, 7, 7);
  ctx.restore();

  const path = new Path2D();
  const count = signal.wave.length - 1;
  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const noise = Math.sin(t * Math.PI) * signal.wave[i];
    const value = 18 + (up ? -1 : 1) * (t - 0.5) * 18 + noise;
    path.lineTo(36 + t * (span - 78), value);
  }
  const area = new Path2D(path);
  area.lineTo(span - 42, 34);
  area.lineTo(36, 34);
  const shade = ctx.createLinearGradient(0, 0, 0, 34);
  shade.addColorStop(0, ink + "88");
  shade.addColorStop(1, ink + "00");
  ctx.fillStyle = shade;
  ctx.fill(area);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.8;
  ctx.stroke(path);

  ctx.translate(span - 148, 0);
  const bars = ["5m", "15m", "1h", "4h"].indexOf(duration) + 1;
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i < bars ? ink : "#214056";
    ctx.fillRect(113 + 4 * i, 27 - 4 * i, 2, 4 + 4 * i);
  }
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.moveTo(137, up ? 8 : 28);
  ctx.lineTo(131, up ? 16 : 20);
  ctx.lineTo(143, up ? 16 : 20);
  ctx.fill();
  ctx.fillRect(136, up ? 16 : 20 - cents / 8, 2, cents / 8);
}

function createRadar() {
  const panel = $("#radar"), feed = $("#radar-feed");
  const agent = $("#radar-agent"), ticket = $("#radar-order"), echoes = $("#radar-echoes");
  const next = opportunityDeck(), shown = [], queue = new Map();
  let current = null, previous = null, lastTs = 0, announcedAt = 0;
  panel.hidden = false;
  const slots = 8;
  for (let i = 0; i < slots; i++) {
    const tile = document.createElement("canvas");
    tile.className = "signal";
    tile.style.setProperty("--phase", (i + 0.5) / slots);
    feed.insertBefore(tile, agent);
    const refill = () => {
      const signal = next(shown);
      signal.wave = Array.from({ length: 19 }, () => (Math.random() - 0.5) * 19);
      shown[i] = signal;
      paintOpportunity(tile, signal);
      const dot = element("i", "", "radar-dot");
      dot.dataset.side = signal.up ? "up" : "down";
      dot.style.transform = "rotate(" + signal.angle + "deg) translateY(-" + signal.distance + "%)";
      echoes.prepend(dot);
      if (echoes.childElementCount > 3) echoes.lastElementChild.remove();
    };
    refill();
    tile.addEventListener("animationiteration", refill);
  }
  if (window.ResizeObserver) {
    new ResizeObserver(() => {
      shown.forEach((signal, i) => paintOpportunity(feed.children[i], signal));
    }).observe(feed);
  }

  function paint() {
    const index = current ? data.keys.indexOf(current) : -1;
    const live = index >= 0;
    panel.classList.toggle("locked", live);
    for (const row of document.querySelectorAll("#list .line"))
      row.classList.toggle("ordering", live && row.dataset.key === current);
    if (!live) {
      agent.replaceChildren();
      ticket.replaceChildren();
      return;
    }
    panel.style.setProperty("--agent", strategyInk(index, "#79fff5"));
    if (window.strategyPets) agent.replaceChildren(window.strategyPets.icon(index));
    ticket.textContent = [tr("实盘"), data.names[index], tr("已下单"),
      tr("快照"), date(announcedAt).slice(6)].join(" ");
  }
  function playNext() {
    if (current || !queue.size || document.hidden) return;
    [current, announcedAt] = queue.entries().next().value;
    queue.delete(current);
    const index = data.keys.indexOf(current);
    if (index < 0) {
      current = null;
      playNext();
      return;
    }
    paint();
    revealStrategy(index);
    window.strategyPets?.order?.(index);
    window.sceneSound?.order?.();
    setTimeout(() => {
      current = null;
      paint();
      playNext();
    }, 3600);
  }
  function update(snapshot) {
    if (snapshot.ts <= lastTs) return;
    const signals = snapshot.order_signals ?? {};
    const fresh = Date.now() / 1000 - snapshot.ts <= 60;
    if (previous && fresh && !document.hidden) {
      for (const [key, token] of Object.entries(signals)) {
        if (token && previous[key] !== token) queue.set(key, snapshot.ts);
      }
    }
    previous = document.hidden ? null : signals;
    lastTs = snapshot.ts;
    playNext();
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      queue.clear();
      previous = null;
    }
  });
  return { paint, update };
}
const radar = createRadar();
function display(snapshot) {
  const previous = data?.keys?.[id];
  data = snapshot;
  syncVenueReferral(data.venue);
  if (previous !== undefined) id = data.keys.indexOf(previous);
  document.dispatchEvent(
    new CustomEvent("boardroster", {
      detail: (data.keys ?? []).map((key, i) => ({ key, name: data.names[i] })),
    }),
  );
  for (const key of Object.keys(headings))
    data[key].sort((a, b) => b[0] - a[0]);

  render();
  radar.update(snapshot);
  announceResults();
  const ver = $("#version");
  if (ver) {
    const v = typeof data.version === "string" ? data.version : "";
    ver.textContent = v;
    ver.hidden = !v;
  }
  failed = false;
  showSync();
}
let failed = false;
function showSync() {
  if (failed) {
    $("#sync").className = "old";
    $("#sync").textContent = data
      ? tr("更新失败") + " · " + date(data.ts).slice(6)
      : tr("连接失败");
    return;
  }
  if (!data) return;
  const stale = Date.now() / 1000 - data.ts > 60;
  $("#sync").classList.toggle("old", stale);
  $("#sync").textContent =
    tr(stale ? "快照过期" : "更新") + " " + date(data.ts).slice(6);
}
async function refresh() {
  const button = $("#refresh");
  if (button.disabled) return;
  button.disabled = true;
  try {
    const res = await fetch("/snapshot.json", {
      cache: "no-store",
      signal:
        window.AbortSignal && AbortSignal.timeout
          ? AbortSignal.timeout(9000)
          : undefined,
    });
    if (!res.ok) throw Error();
    display(await res.json());
  } catch {
    failed = true;
    showSync();
  } finally {
    button.disabled = false;
  }
}
document.addEventListener("boardlanguage", () => {
  syncVenueReferral(data?.venue);
  syncLanguage();
  render();
  showSync();
});
$("#refresh").onclick = refresh;
try {
  display(JSON.parse($("#initial").textContent));
} catch {
  refresh();
}
setInterval(() => {
  if (!document.hidden) refresh();
}, 15000);
document.addEventListener("boardmotion", () => {
  if (boardPaused()) cancelChartPulse();
  else draw();
});
document.onvisibilitychange = () => {
  if (document.hidden) cancelChartPulse();
  else {
    refresh();
    draw();
  }
};

;

})();
