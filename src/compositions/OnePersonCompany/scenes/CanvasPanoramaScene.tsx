import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
} from "remotion";
import { z } from "zod";
import { TerminalWindow } from "../components/TerminalWindow";
import { AreaCard } from "../components/AreaCard";

// Schema for adjustable props
export const canvasPanoramaSchema = z.object({
  initialScale: z.number().min(0.5).max(5).default(1.3),
  zoomStartFrame: z.number().min(0).max(100).default(50),
  zoomEndFrame: z.number().min(50).max(180).default(150),
});

export type CanvasPanoramaProps = z.infer<typeof canvasPanoramaSchema>;

// 12个领域的完整数据 + 位置（包含所有 idea.md 内容）
const areas = [
  {
    icon: "🎯",
    title: "市场与人群",
    subtitle: "你服务谁、为什么现在需要？",
    color: "#FF6B6B",
    focusPoints: [
      "细分人群：谁付钱、谁使用、谁影响决策",
      "场景：什么时候最痛、在哪里发生、频率多高",
      "替代方案：现在怎么做、成本在哪、为什么凑合",
      "购买触发：什么事件会让他们立刻想解决",
    ],
    deliverables: [
      "Persona 卡片（角色画像）",
      "场景地图（一天/一周流程）",
      "竞品/替代方案对比表",
      "触发事件清单（买单的瞬间）",
    ],
    keyQuestions: [
      "你解决的是谁的 KPI/痛苦？",
      "需求是刚需还是锦上添花？",
      "付费预算来自哪里？",
    ],
    metrics: [
      "10次访谈有3次以上同类强痛点",
      "替代方案成本是否可量化",
    ],
    x: 40, y: 20,
  },
  {
    icon: "💎",
    title: "价值主张",
    subtitle: "你到底帮他们得到什么结果？",
    color: "#4ECDC4",
    focusPoints: [
      "价值类型：省时间/省钱/增收/降风险/提体验",
      "结果承诺：从 A 到 B（尽量具体）",
      "差异化：为什么是你而不是别人",
    ],
    deliverables: [
      "一句话价值主张",
      "功能→结果映射表",
      "ROI 计算草表（保守/中性/激进）",
    ],
    keyQuestions: [
      "你卖的是功能还是可交付结果？",
      "能在2分钟内讲清楚谁为什么要现在买？",
    ],
    metrics: [
      "用户复述价值主张的准确率",
      "能否量化：节省x小时/减少x%错误",
    ],
    x: 440, y: 10,
  },
  {
    icon: "📦",
    title: "产品形态",
    subtitle: "做工具还是方案/服务/托管？",
    color: "#F39C12",
    focusPoints: [
      "产品化层级：咨询→半产品化→SaaS→托管结果",
      "谁来做脏活累活（数据整理、导入、迁移、培训）",
    ],
    deliverables: [
      "服务边界说明（包含/不包含）",
      "套餐结构（基础/专业/企业）",
      "Onboarding 流程图",
    ],
    keyQuestions: [
      "你想要的生活方式是哪种？",
      "最不想做的20%工作能否自动化/外包？",
    ],
    metrics: [
      "TTV：签约到交付价值的周期",
      "交付是否可重复：同类客户能否80%复用",
    ],
    x: 840, y: 30,
  },
  {
    icon: "📈",
    title: "分发与增长",
    subtitle: "让人看到你、信任你、愿意试",
    color: "#45B7D1",
    focusPoints: [
      "渠道策略：X/小红书/微信/社群/SEO/合作伙伴",
      "内容与信任：案例、对比、拆解、模板、demo",
      "转化路径：曝光→线索→试用→付费→转介绍",
    ],
    deliverables: [
      "内容栏目化（固定系列）",
      "落地页（1页讲清楚）",
      "演示脚本（5分钟/15分钟版本）",
    ],
    keyQuestions: [
      "你的流量从哪里来？（现在就搭）",
      "你的信任凭证是什么？",
    ],
    metrics: [
      "每周固定产出：内容数、demo数、对话数",
      "漏斗指标：点击→注册→激活→付费",
    ],
    x: 1240, y: 20,
  },
  {
    icon: "💰",
    title: "定价与商业模式",
    subtitle: "让钱可持续",
    color: "#96CEB4",
    focusPoints: [
      "定价锚点：按价值定价（省下/多赚/减少风险）",
      "收费方式：订阅/按量/席位/项目制/结果分成",
      "单位经济：CAC、LTV、毛利、支持成本",
    ],
    deliverables: [
      "价格页（清晰边界+推荐套餐）",
      "价值对齐话术",
      "升级路径（何时从基础升到专业）",
    ],
    keyQuestions: [
      "你是卖便宜还是卖确定性/省心？",
      "客户买的是：便宜、快、稳、还是省心？",
    ],
    metrics: [
      "毛利率（SaaS/半产品化目标更高）",
      "续费率、流失原因归因",
    ],
    x: 1640, y: 40,
  },
  {
    icon: "🚀",
    title: "交付与客户成功",
    subtitle: "从买了到用出结果",
    color: "#E74C3C",
    focusPoints: [
      "Onboarding：首次10分钟能看到价值（Aha）",
      "数据导入/迁移：最容易卡住的环节",
      "客户成功：定期复盘、使用指导、目标对齐",
    ],
    deliverables: [
      "Onboarding Checklist",
      "帮助中心/视频教程",
      "成功模板：哪些动作会让客户成功",
    ],
    keyQuestions: [
      "客户失败最常见原因是什么？",
      "你如何让成功变成默认发生？",
    ],
    metrics: [
      "激活率（注册后24h/7d内完成关键动作）",
      "客户支持工单量、平均响应时间",
      "价值达成率",
    ],
    x: 2040, y: 30,
  },
  {
    icon: "📊",
    title: "数据与增长飞轮",
    subtitle: "用数据驱动迭代",
    color: "#98D8C8",
    focusPoints: [
      "北极星指标：最能代表价值的指标",
      "关键链路埋点：从进入到达成价值",
      "实验机制：A/B 或灰度",
    ],
    deliverables: [
      "指标看板（激活、留存、转化、使用频次）",
      "事件埋点文档（Event Spec）",
      "实验记录（假设→实验→结论→行动）",
    ],
    keyQuestions: [
      "你每周做的事是否会改变一个指标？",
      "你是凭感觉加功能还是用数据验证价值？",
    ],
    metrics: [
      "留存（D7/D30）、核心功能使用频次",
      "转化率变化（每次迭代都要能归因）",
    ],
    x: 40, y: 400,
  },
  {
    icon: "⚙️",
    title: "运营与流程",
    subtitle: "把你从重复劳动里解放出来",
    color: "#9B59B6",
    focusPoints: [
      "SOP：销售、交付、支持、迭代",
      "自动化：表单→CRM→工单→邮件→回访",
      "团队协作：即便你一个人，也要像团队一样运转",
    ],
    deliverables: [
      "SOP 文档（一步一步照做）",
      "模板库：提案、合同、报价、PRD、复盘",
      "自动化工作流（n8n/脚本/集成）",
    ],
    keyQuestions: [
      "哪些事情每周重复发生？能否一键化？",
      "你是否在用人脑当系统？",
    ],
    metrics: [
      "交付周期是否缩短",
      "支持成本是否下降（同类问题是否减少）",
    ],
    x: 440, y: 420,
  },
  {
    icon: "🔧",
    title: "技术与架构",
    subtitle: "服务于商业，不是反过来",
    color: "#00D4FF",
    focusPoints: [
      "1. 可靠：日志、监控、告警、备份",
      "2. 安全：权限、审计、数据隔离",
      "3. 可演进：模块化、配置化、可替换",
      "4. 成本：云费用、依赖成本、模型调用成本",
      "5. 体验：性能、稳定、可用性",
    ],
    deliverables: [
      "架构图（数据流/权限/租户隔离）",
      "运行手册（Runbook）",
      "成本预算表（按用户/按量）",
    ],
    keyQuestions: [
      "你的技术选择是否在降低未来交付成本？",
      "哪些部分必须工程化，哪些可以先糊起来验证？",
    ],
    metrics: [
      "MTTR（故障恢复时间）、错误率",
      "单用户成本、边际成本",
    ],
    isCodeArea: true,
    x: 840, y: 400,
  },
  {
    icon: "🛡️",
    title: "合规与风险",
    subtitle: "别一次事故把你清零",
    color: "#BB8FCE",
    focusPoints: [
      "隐私与数据治理（尤其涉及未成年人/教育数据）",
      "访问控制、审计日志、备份恢复演练",
      "条款：服务协议、隐私政策、数据保留策略",
    ],
    deliverables: [
      "权限矩阵（谁能看什么）",
      "数据分类分级（敏感/非敏感）",
      "合规清单（最低可行合规）",
    ],
    keyQuestions: [
      "数据存哪里？谁能访问？怎么删？怎么导出？",
      "恢复演练是否做过（不是写文档就完了）",
    ],
    metrics: [
      "是否能回答上述所有数据问题",
      "恢复演练是否执行过",
    ],
    x: 1240, y: 420,
  },
  {
    icon: "🏗️",
    title: "资产与复利",
    subtitle: "你的护城河从这里来",
    color: "#F7DC6F",
    focusPoints: [
      "内容资产：文章、案例、视频、开源 demo",
      "模板资产：PRD、SOP、UI模板、提示词/工作流",
      "关系资产：合作伙伴、渠道、KOL、客户群",
      "品牌资产：一致的表达、可识别的定位",
    ],
    deliverables: [
      "案例库：每个案例可复用成内容、销售材料",
      "模板库：你的全套作战手册",
      "工作流库：Claude Code 为核心的工作流沉淀",
    ],
    keyQuestions: [
      "新项目里直接拿旧资产能覆盖多少？",
      "内容带来的自然线索占比是否越来越高？",
    ],
    metrics: [
      "复用率：新项目能覆盖多少",
      "内容带来的自然线索占比（越来越高才是复利）",
    ],
    x: 1640, y: 400,
  },
  {
    icon: "🧠",
    title: "个人系统",
    subtitle: "精力、节奏、学习路径",
    color: "#85C1E9",
    focusPoints: [
      "时间分配：交付/增长/产品/复盘（四象限）",
      "学习策略：围绕即将变现的瓶颈学习",
      "复盘机制：每周复盘一次（本周做对了什么？下周只改1个点）",
    ],
    deliverables: [
      "周计划模板（只盯1-2个关键指标）",
      "复盘模板（假设→行动→结果→结论）",
      "能量管理（深度工作块）",
    ],
    keyQuestions: [
      "你的学习是否围绕即将变现的瓶颈？",
      "你是否有固定的复盘节奏？",
    ],
    metrics: [
      "每周是否完成复盘",
      "学习内容是否与当前瓶颈相关",
    ],
    x: 2040, y: 420,
  },
];

// 画布尺寸 - 扩大以容纳更多内容
const CANVAS_WIDTH = 2400;
const CANVAS_HEIGHT = 1200;

// 找到技术与架构的位置（代码所在）
const codeArea = areas.find((a) => a.isCodeArea)!;

export const CanvasPanoramaScene: React.FC<CanvasPanoramaProps> = ({
  initialScale = 1.3,
  zoomStartFrame = 50,
  zoomEndFrame = 150,
}) => {
  const frame = useCurrentFrame();

  // 画布缩放 - 缩放到0.75以便在1920x1080视口中显示2400x1200画布
  const finalScale = 0.75;
  const canvasScale = interpolate(
    frame,
    [zoomStartFrame, zoomEndFrame],
    [initialScale, finalScale],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  // 画布位置 - 从聚焦代码区域移动到中心
  const targetCenterX = CANVAS_WIDTH / 2;
  const targetCenterY = CANVAS_HEIGHT / 2;
  const codeAreaCenterX = codeArea.x + 140;
  const codeAreaCenterY = codeArea.y + 100;

  const canvasOffsetX = interpolate(
    frame,
    [zoomStartFrame, zoomEndFrame],
    [targetCenterX - codeAreaCenterX, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  const canvasOffsetY = interpolate(
    frame,
    [zoomStartFrame, zoomEndFrame],
    [targetCenterY - codeAreaCenterY, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  // 终端动画
  const terminalScale = interpolate(
    frame,
    [zoomStartFrame + 20, zoomEndFrame - 20],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    }
  );

  const terminalOpacity = interpolate(
    frame,
    [zoomStartFrame + 40, zoomEndFrame - 30],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // 卡片淡入动画
  const cardsOpacity = interpolate(
    frame,
    [zoomStartFrame + 30, zoomEndFrame],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // 代码标识动画
  const codeIndicatorOpacity = interpolate(
    frame,
    [zoomEndFrame - 20, zoomEndFrame + 10],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // 标题动画
  const titleOpacity = interpolate(
    frame,
    [zoomEndFrame - 10, zoomEndFrame + 20],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // 提示文字
  const hintOpacity = interpolate(frame, [30, 45, 60, 80], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 浮动动画
  const floatY = frame < zoomStartFrame ? Math.sin(frame * 0.06) * 5 : 0;

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #0a0f1c 0%, #1a1f3c 50%, #0d1225 100%)",
        fontFamily:
          "'Inter', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* ===== 画布容器 ===== */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: `translate(-50%, -50%) translate(${canvasOffsetX}px, ${canvasOffsetY}px) scale(${canvasScale})`,
          transformOrigin: "center center",
          width: CANVAS_WIDTH,
          height: CANVAS_HEIGHT,
        }}
      >
        {/* 背景光晕 */}
        <div
          style={{
            position: "absolute",
            top: -200,
            left: -200,
            width: CANVAS_WIDTH + 400,
            height: CANVAS_HEIGHT + 400,
            backgroundImage: `
              radial-gradient(circle at 20% 20%, rgba(255, 107, 107, 0.06) 0%, transparent 35%),
              radial-gradient(circle at 80% 20%, rgba(0, 212, 255, 0.08) 0%, transparent 35%),
              radial-gradient(circle at 50% 80%, rgba(78, 205, 196, 0.06) 0%, transparent 35%),
              radial-gradient(circle at 20% 70%, rgba(247, 220, 111, 0.05) 0%, transparent 30%),
              linear-gradient(rgba(255, 255, 255, 0.015) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.015) 1px, transparent 1px)
            `,
            backgroundSize: "100% 100%, 100% 100%, 100% 100%, 100% 100%, 80px 80px, 80px 80px",
          }}
        />

        {/* ===== 所有领域卡片 ===== */}
        {areas.map((area, index) => (
          <div
            key={area.title}
            style={{
              position: "absolute",
              left: area.x,
              top: area.y,
              opacity: cardsOpacity,
            }}
          >
            <AreaCard
              index={index}
              icon={area.icon}
              title={area.title}
              subtitle={area.subtitle}
              color={area.color}
              focusPoints={area.focusPoints}
              deliverables={area.deliverables}
              keyQuestions={area.keyQuestions}
              metrics={area.metrics}
              isCodeArea={area.isCodeArea}
              terminalOpacity={codeIndicatorOpacity}
              terminalScale={codeIndicatorOpacity}
            />
          </div>
        ))}

        {/* ===== 终端窗口 - 在技术与架构位置 ===== */}
        <div
          style={{
            position: "absolute",
            left: codeArea.x + 140,
            top: codeArea.y + 100,
            transform: `translate(-50%, -50%) translateY(${floatY}px) scale(${terminalScale})`,
            opacity: terminalOpacity,
            transformOrigin: "center center",
            zIndex: 10,
          }}
        >
          <TerminalWindow />
        </div>
      </div>

      {/* ===== UI 覆盖层 ===== */}

      {/* 提示文字 */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: 28,
          color: "#a0aec0",
          opacity: hintOpacity,
          textShadow: "0 2px 10px rgba(0, 0, 0, 0.5)",
        }}
      >
        技术只是 12 个领域之一...
      </div>

      {/* 标题 */}
      <div
        style={{
          position: "absolute",
          top: 20,
          left: "50%",
          transform: "translateX(-50%)",
          textAlign: "center",
          opacity: titleOpacity,
          zIndex: 20,
        }}
      >
        <div
          style={{
            fontSize: 36,
            fontWeight: 700,
            color: "#ffffff",
            textShadow: "0 0 30px rgba(0, 212, 255, 0.5)",
          }}
        >
          一人公司全景图
        </div>
      </div>

      {/* 暗角效果 */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(10, 15, 28, 0.4) 100%)",
          pointerEvents: "none",
          opacity: interpolate(
            frame,
            [0, zoomStartFrame, zoomEndFrame, 180],
            [0.6, 0.6, 0, 0]
          ),
        }}
      />
    </AbsoluteFill>
  );
};
