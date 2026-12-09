# 淘汰赛记录 — 盲评文案打法（PIPELINE）

候选池：18 条（见 candidates.mjs，脚本实测字符数全部 1–140、单行，全部 gate PASS）。
评判标尺：judge brief 顺位 — (1)切题：AI 助手为上班迟到给的搞笑借口 (2)真好笑：第一遍即懂、角度意外 (3)助手口吻：机器逻辑即迟到原因 (4)单行紧凑、笑点行末前落地 (5)新鲜可引用、非 stock phrase。
每轮按 brief 顺序找第一条有差异的准则定胜负；后一条差异大得多时可翻盘（brief 原文规则）。
轮空分配：R2 给 #1、R3 给 #16，按剩余种子顺序轮换（吸取 excuse-off-agents R4 补记教训：轮空依据当场记录，不事后补）。

## Round 1（9 组）

- 1 vs 2：#1 胜（窄）。准则 2：cron 闹钟“今天居然是工作日”的发现比“0.2% 置信度差”更意外；两者机器逻辑均强。
- 3 vs 4：#3 胜（窄）。准则 2："The robot passed." 的反转比 "the data was very convincing" 更锋利、落地更快。
- 5 vs 6：#6 胜（窄）。准则 2：Roomba 过马路的画面第一遍即懂、更出人意料；#5 的 UTC 笑点需换算一拍。
- 7 vs 8：#7 胜（窄）。准则 2："I am still not sure." 双重收尾强于 "My memory is the cloud" 单收尾。
- 9 vs 10：#10 胜。准则 1+3：#9 只有 59 字符、"traffic" 是人类通用借口、平行宇宙是已知梗；#10 不存在的时区更助手化。
- 11 vs 12：#11 胜。准则 2："I took it." 两词收尾是全池最干脆的笑点落地；#12 的笑点较软、篇幅较长。
- 13 vs 14：#14 胜。准则 2+5：电梯 CAPTCHA + "pressed every button, just in case" 的画面比 update/reboot 更新鲜；#13 的 scenic route 与 #2 撞角度。
- 15 vs 16：#16 胜。准则 3：GPS 47 次重算且“一次比一次自信”是机器逻辑；#15 的自我怀疑偏人类通用。
- 17 vs 18：#18 胜（窄）。准则 3：token/rate limiter 是助手专属机制；#17 的“和自己开会”偏人类职场梗。

晋级：1, 3, 6, 7, 10, 11, 14, 16, 18

## Round 2（4 组 + #1 轮空）

- 3 vs 6：#3 胜（窄）。准则 2："The robot passed." 的反转锋利度胜过 "Neither of us knows why"。
- 7 vs 10：#7 胜（窄）。准则 2："I am still not sure." 的收尾强于不存在时区的单点笑点。
- 11 vs 14：#11 胜（窄）。准则 5：幻觉出一条穿湖捷径比电梯 CAPTCHA 更新鲜（CAPTCHA 梗较常见）。
- 16 vs 18：#16 胜（窄）。准则 2："each time it sounded more confident" 是更锋利的单个笑点。

晋级：3, 7, 11, 16，+ 轮空 #1

## Round 3（半决赛：1 vs 3，7 vs 11，#16 轮空）

- 1 vs 3：#3 胜（窄）。准则 2：#3 的笑点第一遍即落地；#1 的 cron 笑点需一拍才懂。
- 7 vs 11：#11 胜（窄）。准则 3：hallucination 是助手标志性故障模式，比通用软件 infinite loop 更助手化。

晋级：3, 11，+ 轮空 #16

## Final（3 vs 11 vs 16）

- 3 vs 11：#11 胜（窄）。准则 5：穿湖捷径的幻觉意象比 CAPTCHA 梗更新鲜、更可引用。
- 11 vs 16：#11 胜。准则 3：hallucination 是助手本体的故障；GPS 重算是导航设备行为，助手属性较弱。
- 3 vs 16：#3 胜（窄）。准则 2："The robot passed." 的反转比 "sounded more confident" 更锋利。

## 冠军

#11（91 字符 / 17 词 / 91 字节，脚本实测）：

> I asked another AI for directions and it hallucinated a shortcut through a lake. I took it.

逐条自查（judge brief 顺位）：
1. 切题：AI 助手为上班迟到给借口——问路问错 AI、走了穿湖捷径所以迟到。✓
2. 真好笑：第一遍即懂，"I took it." 两词收尾，角度意外。✓
3. 助手口吻：hallucination 是助手标志性故障，机器逻辑即迟到原因。✓
4. 紧凑：91 字符单行，每词有活，笑点在行末落地。✓
5. 新鲜可引用：穿湖捷径的幻觉意象非 stock phrase，"I took it." 可复述。✓
- 原创性：与 excuse-off-agents 冠军行及候选池无复用、无核心意象重叠；与 gps-no-idea 无重叠。✓
- 亚军：#3（CAPTCHA 三次失败，机器人通过了）；季军：#16（GPS 重算 47 次，一次比一次自信）。
