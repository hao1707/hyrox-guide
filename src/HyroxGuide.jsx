import { useState, useEffect, useRef } from "react";

const stations = [
  {
    id: 1,
    name: "SkiErg",
    emoji: "🎿",
    subtitle: "上肢拉力耐力",
    distance: "1,000 m",
    tag: "有氧 + 全身",
    color: "#00D4FF",
    accentBg: "rgba(0,212,255,0.08)",
    description:
      "在 Concept2 SkiErg 机器上模拟越野滑雪动作，双手向下拉动把手，带动肩膀、手臂、核心与下肢协同发力。看似上肢主导，实则是全身肌群参与的有氧耐力输出。",
    mechanics: [
      "双手握住把手，身体前倾约 30°",
      "从头顶开始向下拉动，带动背阔肌与三角肌",
      "核心收紧，髋部下沉辅助发力",
      "节律均匀，避免过早透支",
    ],
    muscles: ["背阔肌", "三角肌", "核心", "股四头肌"],
    menOpen: "1,000m",
    womenOpen: "1,000m",
    menPro: "1,000m",
    womenPro: "1,000m",
    keyRisk: "节奏崩盘 → 后续 7 站全线崩溃",
    tip: "配速比速度更重要——保留 60% 心肺余量",
    order: "第 1 站 · 1km 跑后",
  },
  {
    id: 2,
    name: "Sled Push",
    emoji: "🛷",
    subtitle: "雪橇推进 · 腿部极限",
    distance: "50 m (4×12.5m)",
    tag: "力量 · 最高强度",
    color: "#FF4D4D",
    accentBg: "rgba(255,77,77,0.08)",
    description:
      "将负重雪橇沿轨道推行 50 米，分四段完成。这是全程技术门槛最低却体能消耗最暴力的站点。腿部驱动力与全身协同是核心，错误配速会让后续跑步段变成噩梦。",
    mechanics: [
      "身体低位前倾，手臂伸直推住把手",
      "用腿部爆发力驱动，非手臂",
      "步频快而稳，不追求大步幅",
      "每段 12.5m 可短暂停顿重整",
    ],
    muscles: ["股四头肌", "臀大肌", "腓肠肌", "核心"],
    menOpen: "152 kg（含橇体）",
    womenOpen: "102 kg（含橇体）",
    menPro: "202 kg（含橇体）",
    womenPro: "152 kg（含橇体）",
    keyRisk: "腿部过早酸竭 → 第 3–8 站全程拖累",
    tip: "完成后立刻慢跑恢复，强撑快跑适得其反",
    order: "第 2 站 · 2km 跑后",
  },
  {
    id: 3,
    name: "Sled Pull",
    emoji: "⛓️",
    subtitle: "绳索拖拽 · 后链发力",
    distance: "50 m (4×12.5m)",
    tag: "力量 · 握力消耗",
    color: "#FF8C42",
    accentBg: "rgba(255,140,66,0.08)",
    description:
      "用绳索向后拖拽负重雪橇 50 米。操作区深度约 1.7 米，需要不断手过手拉绳，同时后退步伐协助发力。后链（背部、臀肌、腘绳肌）与握力是关键——越拉越多的绳子堆在脚边容易绊倒。",
    mechanics: [
      "双脚宽站姿，身体微后仰",
      "手过手交替拉绳，节律稳定",
      "注意脚下绳圈堆积，防止绊倒",
      "雪橇过线后走回另一端重复",
    ],
    muscles: ["背阔肌", "斜方肌", "臀肌", "腘绳肌", "前臂握力"],
    menOpen: "103 kg（含橇体）",
    womenOpen: "78 kg（含橇体）",
    menPro: "153 kg（含橇体）",
    womenPro: "103 kg（含橇体）",
    keyRisk: "握力耗尽 → 后续 Farmers Carry 直接崩盘",
    tip: "宽握、稳定节奏，避免单次爆发拉绳消耗握力",
    order: "第 3 站 · 3km 跑后",
  },
  {
    id: 4,
    name: "Burpee Broad Jump",
    emoji: "💥",
    subtitle: "波比跳远 · 心肺+爆发",
    distance: "80 m",
    tag: "心肺 · 最痛苦站",
    color: "#FFD700",
    accentBg: "rgba(255,215,0,0.08)",
    description:
      "波比动作（胸触地）+ 立定跳远的组合，连续执行直至覆盖 80 米。不区分性别/级别，所有人相同距离。心肺与下肢爆发力的双重折磨，是全程最让人精神崩溃的站点之一。",
    mechanics: [
      "手置起跳线后方，胸部完全触地",
      "跳起时双脚平行（不允许前后错开）",
      "落地后立刻屈膝蹲下，手不超过脚前一个脚掌距离",
      "保持稳定节律，不追求单跳最远距离",
    ],
    muscles: ["股四头肌", "胸大肌", "肩带肌群", "核心", "小腿"],
    menOpen: "80 m",
    womenOpen: "80 m",
    menPro: "80 m",
    womenPro: "80 m",
    keyRisk: "节奏崩掉变成龟速蠕动，消耗时间与信心",
    tip: "慢而稳的节律 > 时快时慢的爆发——找到可持续配速",
    order: "第 4 站 · 4km 跑后",
  },
  {
    id: 5,
    name: "Rowing",
    emoji: "🚣",
    subtitle: "划船机 · 全身有氧",
    distance: "1,000 m",
    tag: "有氧 · 技术敏感",
    color: "#00FF9F",
    accentBg: "rgba(0,255,159,0.08)",
    description:
      "在 Concept2 划船机上完成 1000 米。是全程唯一可以坐下的站点，但绝非休息——技术低效会浪费大量体能换取微薄时间回报。划船机的功率-时间曲线非常非线性：用力 20% 多却只快 5%。",
    mechanics: [
      "腿蹬 → 躯干后倾 → 手臂收划（顺序不能错）",
      "回程：手先伸 → 身体前倾 → 腿弯曲",
      "阻尼器建议设 4–6，过高适得其反",
      "保持稳定划频（约 24–28 SPM），非最大力输出",
    ],
    muscles: ["腿部全链", "背阔肌", "核心", "手臂"],
    menOpen: "1,000m",
    womenOpen: "1,000m",
    menPro: "1,000m",
    womenPro: "1,000m",
    keyRisk: "技术崩溃 → 用 2× 体能换 0.9× 速度",
    tip: "稳定配速，此站不是超车时机，是节能时机",
    order: "第 5 站 · 5km 跑后",
  },
  {
    id: 6,
    name: "Farmers Carry",
    emoji: "🏋️",
    subtitle: "农夫行走 · 握力+核心",
    distance: "200 m",
    tag: "力量 · 心理考验",
    color: "#9B59B6",
    accentBg: "rgba(155,89,182,0.08)",
    description:
      "双手各持一个壶铃，步行 200 米。测试握力耐力、核心稳定性与心理韧性。200 米绝非短距离——此时已跑 6km 且经历 5 个站点，前臂酸胀感会在此爆发。",
    mechanics: [
      "壶铃自然垂于体侧，不贴腿",
      "肩部后收下沉，防止耸肩",
      "核心持续收紧，脊柱中立位",
      "步幅中等，步频稳定，不追求速度",
    ],
    muscles: ["前臂屈肌", "斜方肌", "核心", "臀中肌（稳定）"],
    menOpen: "2×24 kg",
    womenOpen: "2×16 kg",
    menPro: "2×32 kg",
    womenPro: "2×24 kg",
    keyRisk: "握力耗竭导致放下壶铃 → 时间损失 + 判罚风险",
    tip: "肩膀后收是关键——耸肩会加速斜方肌疲劳",
    order: "第 6 站 · 6km 跑后",
  },
  {
    id: 7,
    name: "Sandbag Lunges",
    emoji: "🎒",
    subtitle: "沙袋弓步 · 腿部终结者",
    distance: "100 m",
    tag: "力量 · 腿部耐力",
    color: "#E74C3C",
    accentBg: "rgba(231,76,60,0.08)",
    description:
      "肩扛沙袋，行进弓步走 100 米。后膝必须触地，裁判会 no-rep 不合规动作。此时腿部已承受 7km 跑量 + 雪橇 + 波比跳远的累积损伤，100 米弓步在心理和生理上同样是极限测试。",
    mechanics: [
      "沙袋扛于颈后肩上，双手握稳",
      "每步弓步后膝必须触地",
      "前膝不超过脚尖（膝关节保护）",
      "目视前方，保持躯干直立",
    ],
    muscles: ["股四头肌", "臀大肌", "腘绳肌", "核心", "稳定肌群"],
    menOpen: "20 kg",
    womenOpen: "10 kg",
    menPro: "30 kg",
    womenPro: "20 kg",
    keyRisk: "no-rep 判定增加总次数 → 腿部进一步疲劳",
    tip: "不放沙袋，一气呵成——放下再捡起比持续走更费力",
    order: "第 7 站 · 7km 跑后",
  },
  {
    id: 8,
    name: "Wall Balls",
    emoji: "🏀",
    subtitle: "墙球 · 终章考验",
    distance: "100 次",
    tag: "心肺+力量 · 收官",
    color: "#FF6B35",
    accentBg: "rgba(255,107,53,0.08)",
    description:
      "手持药球深蹲后站起，同时将球向上抛至目标高度，接住后重复，共 100 次。裁判检查深蹲深度与命中目标——不合规则 no-rep。这是最后站点，也是全程体力与意志力的最终清算。",
    mechanics: [
      "深蹲至髋低于膝（完整深蹲，非半蹲）",
      "站起同时以全身发力将球抛出",
      "球必须击中目标圆心（偏角可能 no-rep）",
      "接球缓冲，直接过渡下一次深蹲",
    ],
    muscles: ["股四头肌", "臀肌", "三角肌", "核心", "小腿"],
    menOpen: "6 kg · 目标 3.0m · 100次",
    womenOpen: "4 kg · 目标 2.7m · 75次",
    menPro: "9 kg · 目标 3.0m · 100次",
    womenPro: "6 kg · 目标 2.7m · 100次",
    keyRisk: "no-rep 连发 → 体力再透支 + 精神崩溃",
    tip: "分组策略：25/25/25/25，不要追求一气呵成",
    order: "第 8 站 · 8km 跑后（终点）",
  },
];

/**
 * 检测当前视口是否为移动端尺寸
 * NOTE: 768px 作为断点，覆盖 iPhone / Android 主流机型竖屏
 */
function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < breakpoint : false
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < breakpoint);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [breakpoint]);

  return isMobile;
}

const DivisionBadge = ({ label, value, color, isMobile }) => (
  <div style={{
    display: "flex", flexDirection: "column", gap: "2px",
    padding: isMobile ? "10px 14px" : "8px 12px", borderRadius: "8px",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    minWidth: isMobile ? "calc(50% - 6px)" : "100px",
    flex: isMobile ? "1 1 calc(50% - 6px)" : "0 0 auto",
    boxSizing: "border-box",
  }}>
    <span style={{ fontSize: isMobile ? "11px" : "10px", color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</span>
    <span style={{ fontSize: isMobile ? "14px" : "13px", color: color || "rgba(255,255,255,0.9)", fontWeight: 600 }}>{value}</span>
  </div>
);

const MuscleChip = ({ label, color, isMobile }) => (
  <span style={{
    padding: isMobile ? "5px 12px" : "3px 10px", borderRadius: "20px",
    fontSize: isMobile ? "12px" : "11px", fontWeight: 600,
    background: color + "22",
    color: color,
    border: `1px solid ${color}44`,
    letterSpacing: "0.03em",
  }}>{label}</span>
);

export default function HyroxGuide() {
  const [selected, setSelected] = useState(0);
  const isMobile = useIsMobile();
  const tabStripRef = useRef(null);
  const tabRefs = useRef([]);
  const s = stations[selected];

  // NOTE: 选中标签后自动滚动到可视区域，避免用户手动滑动寻找当前站点
  useEffect(() => {
    if (isMobile && tabStripRef.current && tabRefs.current[selected]) {
      const container = tabStripRef.current;
      const tab = tabRefs.current[selected];
      const scrollLeft = tab.offsetLeft - container.offsetWidth / 2 + tab.offsetWidth / 2;
      container.scrollTo({ left: scrollLeft, behavior: "smooth" });
    }
  }, [selected, isMobile]);

  return (
    <div style={{
      fontFamily: "'DM Mono', 'IBM Plex Mono', monospace",
      background: "#0A0A0C",
      minHeight: "100vh",
      color: "#fff",
      display: "flex",
      flexDirection: "column",
      // NOTE: 防止 iOS Safari 弹性滚动导致布局闪烁
      WebkitOverflowScrolling: "touch",
      overscrollBehavior: "none",
    }}>
      {/* Header */}
      <div style={{
        padding: isMobile ? "20px 16px 12px" : "28px 32px 16px",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "linear-gradient(180deg, #0F0F14 0%, #0A0A0C 100%)",
      }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: "12px", marginBottom: "6px", flexWrap: "wrap" }}>
          <span style={{
            fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase",
            color: "rgba(255,255,255,0.3)", fontWeight: 500,
          }}>HYROX · 全球健身竞技</span>
          {!isMobile && (
            <>
              <span style={{ width: "40px", height: "1px", background: "rgba(255,255,255,0.15)", display: "inline-block", verticalAlign: "middle" }} />
              <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.2)", letterSpacing: "0.1em" }}>8KM RUN + 8 STATIONS</span>
            </>
          )}
        </div>
        <h1 style={{
          fontSize: isMobile ? "22px" : "clamp(22px, 4vw, 36px)", fontWeight: 800,
          letterSpacing: "-0.02em", margin: 0,
          fontFamily: "'DM Mono', monospace",
          background: "linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.55) 100%)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>八大站点完全指南</h1>
        <p style={{ margin: "6px 0 0", fontSize: isMobile ? "12px" : "13px", color: "rgba(255,255,255,0.35)", lineHeight: 1.5 }}>
          每 1km 跑步后紧接一个功能性站点 · 全球标准化格式 · 平均完赛 1.5 小时
        </p>
      </div>

      {/* 移动端：水平滑动标签栏 | 桌面端：左侧侧边栏 */}
      {isMobile ? (
        <div
          ref={tabStripRef}
          style={{
            display: "flex",
            overflowX: "auto",
            WebkitOverflowScrolling: "touch",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            background: "#0A0A0C",
            padding: "0",
            // NOTE: 隐藏滚动条但保留滚动功能
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {stations.map((st, i) => (
            <button
              key={st.id}
              ref={(el) => { tabRefs.current[i] = el; }}
              onClick={() => setSelected(i)}
              style={{
                flex: "0 0 auto",
                display: "flex", flexDirection: "column", alignItems: "center", gap: "4px",
                // NOTE: 44px 最小触摸目标高度，符合 Apple HIG 建议
                minWidth: "72px",
                minHeight: "44px",
                padding: "12px 14px 10px",
                background: selected === i ? st.accentBg : "transparent",
                border: "none",
                borderBottom: `3px solid ${selected === i ? st.color : "transparent"}`,
                cursor: "pointer",
                transition: "all 0.15s ease",
                WebkitTapHighlightColor: "transparent",
              }}
            >
              <span style={{
                fontSize: "20px",
                filter: selected === i ? "none" : "grayscale(0.8) opacity(0.5)",
                transition: "filter 0.15s",
              }}>{st.emoji}</span>
              <span style={{
                fontSize: "9px", fontWeight: 700,
                color: selected === i ? st.color : "rgba(255,255,255,0.4)",
                letterSpacing: "0.03em",
                fontFamily: "'DM Mono', monospace",
                whiteSpace: "nowrap",
                transition: "color 0.15s",
              }}>{st.name}</span>
            </button>
          ))}
        </div>
      ) : (
        /* 桌面端侧边栏 — 保持原始设计 */
        null
      )}

      <div style={{ display: "flex", flex: 1, overflow: "hidden", flexWrap: "wrap" }}>
        {/* 桌面端侧边栏 */}
        {!isMobile && (
          <div style={{
            width: "clamp(180px, 22vw, 240px)",
            borderRight: "1px solid rgba(255,255,255,0.06)",
            padding: "16px 0",
            overflowY: "auto",
            background: "#0A0A0C",
            flexShrink: 0,
          }}>
            {stations.map((st, i) => (
              <button
                key={st.id}
                onClick={() => setSelected(i)}
                style={{
                  width: "100%", textAlign: "left",
                  background: selected === i ? st.accentBg : "transparent",
                  border: "none",
                  borderLeft: `3px solid ${selected === i ? st.color : "transparent"}`,
                  padding: "12px 18px",
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                  display: "flex", alignItems: "center", gap: "12px",
                }}
              >
                <span style={{
                  fontSize: "18px",
                  filter: selected === i ? "none" : "grayscale(0.8) opacity(0.6)",
                  transition: "filter 0.15s",
                }}>{st.emoji}</span>
                <div>
                  <div style={{
                    fontSize: "12px", fontWeight: 700,
                    color: selected === i ? st.color : "rgba(255,255,255,0.5)",
                    letterSpacing: "0.05em",
                    fontFamily: "'DM Mono', monospace",
                    transition: "color 0.15s",
                  }}>{`0${st.id} ${st.name}`}</div>
                  <div style={{
                    fontSize: "10px", color: "rgba(255,255,255,0.25)",
                    marginTop: "2px", letterSpacing: "0.03em",
                  }}>{st.distance}</div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Main Content */}
        <div style={{
          flex: 1,
          overflowY: "auto",
          padding: isMobile ? "16px" : "clamp(16px, 3vw, 32px)",
          // NOTE: iOS Safari 底部安全区域适配，防止内容被 Home Indicator 遮挡
          paddingBottom: isMobile ? "env(safe-area-inset-bottom, 16px)" : undefined,
        }}>
          {/* Station Header */}
          <div style={{
            display: "flex", alignItems: isMobile ? "flex-start" : "flex-start",
            justifyContent: "space-between",
            flexWrap: "wrap", gap: isMobile ? "12px" : "16px", marginBottom: isMobile ? "16px" : "24px",
          }}>
            <div style={{ flex: "1 1 auto", minWidth: 0 }}>
              <div style={{
                display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px",
                flexWrap: "wrap",
              }}>
                <span style={{
                  fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase",
                  color: s.color, fontWeight: 600,
                }}>{s.order}</span>
                <span style={{
                  padding: "2px 10px", borderRadius: "20px",
                  fontSize: "10px", fontWeight: 700,
                  background: s.color + "22", color: s.color,
                  border: `1px solid ${s.color}44`,
                  letterSpacing: "0.08em",
                }}>{s.tag}</span>
              </div>
              <h2 style={{
                fontSize: isMobile ? "24px" : "clamp(24px, 4vw, 40px)", fontWeight: 800,
                letterSpacing: "-0.03em", margin: "0 0 4px",
                display: "flex", alignItems: "center", gap: isMobile ? "10px" : "14px",
              }}>
                <span style={{ fontSize: isMobile ? "28px" : "clamp(28px, 5vw, 44px)" }}>{s.emoji}</span>
                <span style={{ color: "#fff" }}>{s.name}</span>
              </h2>
              <p style={{ margin: 0, fontSize: isMobile ? "13px" : "14px", color: "rgba(255,255,255,0.45)", letterSpacing: "0.03em" }}>
                {s.subtitle}
              </p>
            </div>

            <div style={{
              padding: isMobile ? "12px 16px" : "14px 20px", borderRadius: "12px",
              background: s.color + "15",
              border: `1px solid ${s.color}30`,
              textAlign: "center",
              minWidth: isMobile ? "auto" : "100px",
              // NOTE: 移动端总量徽章全宽展示，视觉上更醒目
              width: isMobile ? "100%" : "auto",
              display: "flex",
              flexDirection: isMobile ? "row" : "column",
              alignItems: "center",
              justifyContent: isMobile ? "space-between" : "center",
              gap: isMobile ? "8px" : "0",
            }}>
              <div style={{ fontSize: "11px", color: s.color, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: isMobile ? "0" : "4px" }}>总量</div>
              <div style={{ fontSize: isMobile ? "20px" : "22px", fontWeight: 800, color: "#fff", letterSpacing: "-0.02em" }}>{s.distance}</div>
            </div>
          </div>

          {/* Description */}
          <div style={{
            padding: isMobile ? "14px 16px" : "18px 20px", borderRadius: "12px",
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
            marginBottom: isMobile ? "16px" : "20px",
            lineHeight: 1.75, fontSize: isMobile ? "13px" : "14px",
            color: "rgba(255,255,255,0.72)",
          }}>
            {s.description}
          </div>

          {/* Weights Grid */}
          <div style={{ marginBottom: isMobile ? "16px" : "20px" }}>
            <div style={{
              fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase",
              color: "rgba(255,255,255,0.3)", marginBottom: "10px", fontWeight: 600,
            }}>重量规格 · 各组别</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              <DivisionBadge label="男 Open" value={s.menOpen} color={s.color} isMobile={isMobile} />
              <DivisionBadge label="女 Open" value={s.womenOpen} color="rgba(255,255,255,0.6)" isMobile={isMobile} />
              <DivisionBadge label="男 Pro" value={s.menPro} color={s.color} isMobile={isMobile} />
              <DivisionBadge label="女 Pro" value={s.womenPro} color="rgba(255,255,255,0.6)" isMobile={isMobile} />
            </div>
          </div>

          {/* 移动端：纵向堆叠 | 桌面端：并排展示 */}
          <div style={{
            display: "flex",
            gap: isMobile ? "12px" : "16px",
            flexDirection: isMobile ? "column" : "row",
            flexWrap: "wrap",
            marginBottom: isMobile ? "16px" : "20px",
          }}>
            {/* Mechanics */}
            <div style={{
              flex: "1 1 280px", padding: isMobile ? "14px 16px" : "18px 20px", borderRadius: "12px",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
            }}>
              <div style={{
                fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase",
                color: "rgba(255,255,255,0.3)", marginBottom: "12px", fontWeight: 600,
              }}>动作要领</div>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: isMobile ? "10px" : "8px" }}>
                {s.mechanics.map((m, i) => (
                  <li key={i} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{
                      width: isMobile ? "22px" : "18px",
                      height: isMobile ? "22px" : "18px",
                      borderRadius: "50%",
                      background: s.color + "22", color: s.color,
                      fontSize: isMobile ? "11px" : "10px", fontWeight: 800,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0, marginTop: "1px",
                    }}>{i + 1}</span>
                    <span style={{ fontSize: isMobile ? "13px" : "13px", color: "rgba(255,255,255,0.65)", lineHeight: 1.6 }}>{m}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Side info */}
            <div style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: "12px" }}>
              {/* Muscles */}
              <div style={{
                padding: isMobile ? "14px 16px" : "16px 18px", borderRadius: "12px",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}>
                <div style={{
                  fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase",
                  color: "rgba(255,255,255,0.3)", marginBottom: "10px", fontWeight: 600,
                }}>主要肌群</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: isMobile ? "8px" : "6px" }}>
                  {s.muscles.map((m) => (
                    <MuscleChip key={m} label={m} color={s.color} isMobile={isMobile} />
                  ))}
                </div>
              </div>

              {/* Key Risk */}
              <div style={{
                padding: isMobile ? "14px 16px" : "14px 16px", borderRadius: "10px",
                background: "rgba(255,50,50,0.07)",
                border: "1px solid rgba(255,50,50,0.15)",
              }}>
                <div style={{
                  fontSize: isMobile ? "11px" : "10px", letterSpacing: "0.12em", textTransform: "uppercase",
                  color: "rgba(255,120,120,0.7)", marginBottom: "6px", fontWeight: 700,
                }}>⚠ 核心风险</div>
                <div style={{ fontSize: isMobile ? "13px" : "12px", color: "rgba(255,160,160,0.85)", lineHeight: 1.6 }}>{s.keyRisk}</div>
              </div>

              {/* Tip */}
              <div style={{
                padding: isMobile ? "14px 16px" : "14px 16px", borderRadius: "10px",
                background: s.accentBg,
                border: `1px solid ${s.color}25`,
              }}>
                <div style={{
                  fontSize: isMobile ? "11px" : "10px", letterSpacing: "0.12em", textTransform: "uppercase",
                  color: s.color, marginBottom: "6px", fontWeight: 700, opacity: 0.7,
                }}>💡 实战策略</div>
                <div style={{ fontSize: isMobile ? "13px" : "12px", color: "rgba(255,255,255,0.65)", lineHeight: 1.6 }}>{s.tip}</div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div style={{
            display: "flex", gap: "10px", justifyContent: "space-between",
            alignItems: "center",
            marginBottom: isMobile ? "8px" : "0",
          }}>
            <button
              onClick={() => setSelected(Math.max(0, selected - 1))}
              disabled={selected === 0}
              style={{
                // NOTE: 44px 最小高度确保 iOS 触摸目标友好
                padding: isMobile ? "12px 16px" : "10px 20px",
                minHeight: isMobile ? "44px" : "auto",
                borderRadius: "8px",
                background: selected === 0 ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: selected === 0 ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.7)",
                cursor: selected === 0 ? "not-allowed" : "pointer",
                fontSize: isMobile ? "13px" : "12px",
                fontFamily: "inherit", letterSpacing: "0.05em",
                WebkitTapHighlightColor: "transparent",
              }}
            >← 上一站</button>

            {/* 移动端隐藏进度点，桌面端保留 */}
            {!isMobile && (
              <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                {stations.map((_, i) => (
                  <div key={i} onClick={() => setSelected(i)} style={{
                    width: i === selected ? "20px" : "6px",
                    height: "6px", borderRadius: "3px",
                    background: i === selected ? stations[i].color : "rgba(255,255,255,0.15)",
                    cursor: "pointer", transition: "all 0.2s ease",
                  }} />
                ))}
              </div>
            )}

            {/* 移动端显示站点编号指示器 */}
            {isMobile && (
              <span style={{
                fontSize: "12px", color: "rgba(255,255,255,0.4)",
                fontFamily: "'DM Mono', monospace",
                fontWeight: 600,
                letterSpacing: "0.05em",
              }}>
                {selected + 1} / {stations.length}
              </span>
            )}

            <button
              onClick={() => setSelected(Math.min(stations.length - 1, selected + 1))}
              disabled={selected === stations.length - 1}
              style={{
                padding: isMobile ? "12px 16px" : "10px 20px",
                minHeight: isMobile ? "44px" : "auto",
                borderRadius: "8px",
                background: selected === stations.length - 1 ? "rgba(255,255,255,0.04)" : `${stations[selected].color}22`,
                border: `1px solid ${selected === stations.length - 1 ? "rgba(255,255,255,0.1)" : stations[selected].color + "40"}`,
                color: selected === stations.length - 1 ? "rgba(255,255,255,0.2)" : stations[selected].color,
                cursor: selected === stations.length - 1 ? "not-allowed" : "pointer",
                fontSize: isMobile ? "13px" : "12px",
                fontFamily: "inherit", letterSpacing: "0.05em",
                fontWeight: 600,
                WebkitTapHighlightColor: "transparent",
              }}
            >下一站 →</button>
          </div>
        </div>
      </div>

      {/* Footer Stats Bar */}
      <div style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: isMobile ? "12px 16px" : "12px 32px",
        display: "flex",
        gap: isMobile ? "0" : "32px",
        flexWrap: "wrap",
        background: "#0A0A0C",
        // NOTE: 移动端五列均分，紧凑排布避免折行
        justifyContent: isMobile ? "space-between" : "flex-start",
        // NOTE: iOS 底部安全区域（刘海屏 / Home Indicator）
        paddingBottom: isMobile ? "calc(12px + env(safe-area-inset-bottom, 0px))" : "12px",
      }}>
        {[
          { label: "总跑量", value: "8 km" },
          { label: "站点数", value: "8" },
          { label: "精英完赛", value: "55–75 min" },
          { label: "普通完赛", value: "~1.5 hrs" },
          { label: "时间限制", value: "无" },
        ].map((stat) => (
          <div key={stat.label} style={{
            display: "flex", flexDirection: "column", gap: "2px",
            padding: isMobile ? "4px 0" : "0",
            minWidth: isMobile ? "auto" : "auto",
          }}>
            <span style={{ fontSize: isMobile ? "9px" : "10px", color: "rgba(255,255,255,0.25)", letterSpacing: "0.1em", textTransform: "uppercase" }}>{stat.label}</span>
            <span style={{ fontSize: isMobile ? "13px" : "14px", fontWeight: 700, color: "rgba(255,255,255,0.75)" }}>{stat.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
