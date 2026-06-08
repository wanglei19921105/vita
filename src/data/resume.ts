export type Profile = {
  name: string;
  role: string;
  location: string;
  email: string;
  github: string;
  githubLabel: string;
  resumeUrl: string;
  summary: string;
  focus: string[];
  metrics: Array<{
    value: string;
    label: string;
  }>;
};

export type Highlight = {
  title: string;
  description: string;
};

export type SkillGroup = {
  title: string;
  description: string;
  items: string[];
};

export type Experience = {
  period: string;
  company: string;
  role: string;
  summary: string;
  achievements: string[];
};

export type Project = {
  period: string;
  name: string;
  role: string;
  stack: string[];
  summary: string;
  impact: string;
};

export type Education = {
  school: string;
  degree: string;
  major: string;
  period: string;
};

export const profile: Profile = {
  name: "王磊",
  role: "前端 / 全栈工程师 · AI 工程化实践者",
  location: "北京",
  email: "18510931963@163.com",
  github: "https://github.com/wanglei19921105/ai-video-generation",
  githubLabel: "github.com/wanglei19921105/ai-video-generation",
  resumeUrl: "/resume-wanglei.pdf",
  summary:
    "具备 10 年以上前端开发与架构经验，长期负责从 0 到 1 的业务系统建设、前端工程化、AI 工具链集成和跨端产品交付。擅长把复杂业务流程拆解为可配置、可复用、可部署的工程体系。",
  focus: ["AI 工程化", "前端架构", "全栈交付", "团队效能"],
  metrics: [
    {
      value: "10+",
      label: "年前端与架构经验",
    },
    {
      value: "50+",
      label: "MCP 工具集成经验",
    },
    {
      value: "5000万+",
      label: "项目 GMV 规模",
    },
    {
      value: "40%+",
      label: "团队效能提升",
    },
  ],
};

export const highlights: Highlight[] = [
  {
    title: "AI 驱动的研发提效",
    description:
      "深度使用 Claude Code、Codex Pro、Dify 等工具，参与 AI Web 应用生成平台、AI 海报工作台和智能下单流程，推动研发与业务流程效率提升。",
  },
  {
    title: "从 0 到 1 的系统建设",
    description:
      "负责 ERP、舆情系统、营销活动平台、小程序发布平台、AI 海报工作台等多套系统建设，覆盖后台、前端、小程序与任务链路。",
  },
  {
    title: "工程化与性能治理",
    description:
      "推动 Webpack/Vite 优化、微前端、CI/CD、组件库和代码规范落地，在多个项目中降低首屏时间、重复代码和发布失败率。",
  },
  {
    title: "技术团队带领经验",
    description:
      "有 3 到 8 人团队协作与培养经验，建立开发规范、导师机制、Code Review 和技术分享机制，帮助团队稳定交付复杂项目。",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "前端框架",
    description: "能在复杂业务系统中进行架构选型、组件拆分和长期维护。",
    items: ["Vue2 / Vue3", "React 18", "TypeScript", "Redux / Zustand", "Ant Design"],
  },
  {
    title: "跨端与实时通信",
    description: "覆盖小程序、桌面端、移动端和实时音视频场景。",
    items: ["Taro", "Electron", "React Native", "WebSocket", "WebRTC"],
  },
  {
    title: "工程化体系",
    description: "关注可复用、可发布、可观测和团队协作效率。",
    items: ["Webpack / Vite", "Qiankun", "CI/CD", "ESLint", "组件库建设"],
  },
  {
    title: "AI 与全栈交付",
    description: "把 AI 能力接入真实业务流程，并沉淀为可运维产品。",
    items: ["Node.js", "Docker Sandbox", "MCP", "Dify", "图像生成工作流"],
  },
];

export const experiences: Experience[] = [
  {
    period: "2026.01 - 至今",
    company: "北京知家信息科技股份有限公司",
    role: "全栈工程师",
    summary:
      "负责 ERP、舆情系统、Agent 智能体、营销系统和 AI 海报工作台等业务系统建设。",
    achievements: [
      "基于 Node.js、Vue、Taro 打通服务号、商户号、小程序、任务系统与后台管理系统。",
      "设计营销活动配置、批量二维码、扫码核销、红包发放和地区/手机号采集等流程。",
      "接入图像生成模型，将人工制图流程标准化为业务人员可自助使用的在线工具。",
      "沉淀配置化能力和部署流程，推动核心能力演进为可独立部署的 SaaS 化方案。",
    ],
  },
  {
    period: "2025.09 - 2025.12",
    company: "软通动力信息技术（集团）股份有限公司",
    role: "前端开发工程师",
    summary:
      "参与基于 Claude Code SDK 的 AI 驱动 Web 应用生成平台，负责生成、验证、预览与工具链集成。",
    achievements: [
      "设计 Docker 沙箱隔离和代码检查修复流程，使生成代码可用率从 35% 提升到 82%。",
      "建设 MCP 工具链插件化接入方案，支持 50+ 工具集成，生成准确率提升 35%。",
      "通过 WebSocket 消息队列和断线重连机制保障生成过程实时反馈。",
    ],
  },
  {
    period: "2024.03 - 2025.08",
    company: "北京融道科技有限公司",
    role: "架构师",
    summary:
      "组建 5 人前端团队，从 0 到 1 建立前端基础架构体系，主导技术选型与代码规范。",
    achievements: [
      "建立导师制培养体系，新人上手周期从 4 周缩短至 1.5 周。",
      "基于 Ant Design 二次封装 20+ 业务组件，代码复用率从 15% 提升至 45%。",
      "通过 Webpack 优化、懒加载和虚拟列表，将首屏加载从 4.2s 优化至 1.3s。",
      "主导月度技术分享和技术内容输出，支撑团队招聘与知识沉淀。",
    ],
  },
  {
    period: "2020.09 - 2024.03",
    company: "北京奥金拓网络科技有限公司",
    role: "前端开发工程师",
    summary:
      "带领 3 人团队负责多条产品线移动端开发，主导小程序框架设计与 WebRTC 音视频通信。",
    achievements: [
      "设计统一 Bridge SDK，原生交互出错率从 25% 降至 3%。",
      "通过自适应码率、断线重连和硬件加速，弱网通话成功率从 62% 提升至 89%。",
      "基于 Vue3 插件化架构重构小程序框架，支持 10+ 业务线。",
    ],
  },
  {
    period: "2016.03 - 2020.09",
    company: "中建材信息技术股份有限公司 / 北京中科软科技有限公司",
    role: "前端开发工程师",
    summary:
      "负责 OA 后台、PDA 离线同步、审批流、保险行业 H5 与 CMS 模板等系统开发。",
    achievements: [
      "使用 Redux、Redux-Saga 与 FSM 模型优化审批流，审批流 bug 率下降 80%。",
      "通过 SQLite、本地队列和增量同步提升仓库管理效率，数据丢失率降至 0.1%。",
      "实现 Word 文档自动转换 HTML，内容发布效率提升 60%。",
    ],
  },
];

export const projects: Project[] = [
  {
    period: "2026.05 - 2026.06",
    name: "蓝 V 海报工作台",
    role: "全栈开发",
    stack: ["Node.js", "Vue", "图像生成模型", "AI 工作流"],
    summary:
      "将需求、审查、生成、复核和交付环节整理为可开发原型，封装统一的模型调用与结果处理流程。",
    impact: "把线下人工制图流程改造成业务人员可自助使用的在线工具。",
  },
  {
    period: "2026.02 - 2026.05",
    name: "钻十牌营销管理系统",
    role: "全栈架构",
    stack: ["Node.js", "Vue", "Taro", "微信服务号", "微信商户号"],
    summary:
      "搭建后台配置、小程序核销抽奖、服务号通知和红包奖励发放链路，支持活动创建与批量二维码生成。",
    impact: "沉淀可配置规则和部署参数，形成可独立部署的 SaaS 化营销活动平台。",
  },
  {
    period: "2025.09 - 2025.12",
    name: "CodeSphere AI Web 应用生成平台",
    role: "前端架构师",
    stack: ["Claude Code SDK", "Docker Sandbox", "MCP", "Vue3", "TypeScript"],
    summary:
      "通过自然语言生成可运行 Web 应用，覆盖 AI 代码验证、实时预览、工具链集成和消息链路追踪。",
    impact: "代码可用率提升至 82%，简单页面可在 5 分钟内生成。",
  },
  {
    period: "2024.03 - 2025.08",
    name: "政府企政通",
    role: "前端负责人",
    stack: ["React 18", "Ant Design", "Taro", "Dify AI", "Jenkins"],
    summary:
      "覆盖 53 个地市的政府服务数字化项目，支持一键发布、配置化开店、AI 智能下单和灰度发布。",
    impact: "开店周期从 3 周缩短至 1 天，GMV 突破 5000 万。",
  },
];

export const education: Education[] = [
  {
    school: "中国地质大学（北京）继续教育学院",
    degree: "本科",
    major: "计算机科学与技术",
    period: "2022 - 2024",
  },
  {
    school: "包头轻工职业技术学院",
    degree: "大专",
    major: "计算机科学与技术",
    period: "2011 - 2014",
  },
];
