import type { Localized } from "../i18n";

export type ProjectCategory = "strategy" | "identity" | "spatial";

export type ProjectSummary = {
  id: string;
  no: string;
  title: string;
  description: Localized;
  industry: Localized;
  scope: Localized;
  categories: ProjectCategory[];
  year: string;
  image: string;
  workCover?: string;
  href?: string;
};

export const projects: ProjectSummary[] = [
  {
    id: "ubess",
    no: "01",
    title: "UBESS",
    description: {
      en: "A modular identity built from colour, texture and design inspiration.",
      zh: "以色彩与肌理为桥梁，将上游装饰膜制造企业重塑为面向设计灵感的家居色彩品牌。",
    },
    industry: {
      en: "Decorative surface films",
      zh: "家居装饰表面膜",
    },
    scope: {
      en: "Brand Strategy · Identity · Applications",
      zh: "品牌战略 · 视觉识别 · 应用延展",
    },
    categories: ["strategy", "identity", "spatial"],
    year: "2024",
    image: "/work/ubess/01.webp",
    workCover: "/work/ubess/02.webp",
    href: "/work/ubess",
  },
  {
    id: "paido",
    no: "02",
    title: "PAIDO",
    description: {
      en: "A refined identity system for a premium doors and windows brand.",
      zh: "从产品材质、标志导视延伸至极简展厅空间的门窗视觉识别与品牌规范系统。",
    },
    industry: {
      en: "Doors & windows",
      zh: "系统门窗",
    },
    scope: {
      en: "Brand Identity · Brand Guidelines · Applications",
      zh: "品牌识别 · 规范手册 · 空间应用",
    },
    categories: ["identity", "spatial"],
    year: "2024",
    image: "/work/paido/06.webp",
    href: "/work/paido",
  },
  {
    id: "simix",
    no: "03",
    title: "SIMIX 思米馨",
    description: {
      en: "A warm, precise identity expressed through a distinctive modular mark.",
      zh: "以克制而温暖的模块化符号表达当代家居生活美学。",
    },
    industry: {
      en: "Home & living",
      zh: "家居生活",
    },
    scope: {
      en: "Brand Identity · Visual System · Applications",
      zh: "品牌识别 · 视觉系统 · 物料应用",
    },
    categories: ["identity"],
    year: "2024",
    image: "/work/simix.webp",
  },
  {
    id: "garis",
    no: "04",
    title: "GARIS 格瑞斯",
    description: {
      en: "A bold visual language for a home hardware brand built around movement.",
      zh: "围绕机械动势与精密结构构建的家居五金品牌战略与空间视觉语言。",
    },
    industry: {
      en: "Home hardware",
      zh: "家居五金",
    },
    scope: {
      en: "Brand Strategy · Identity · Environmental",
      zh: "品牌战略 · 品牌识别 · 空间导视",
    },
    categories: ["strategy", "identity", "spatial"],
    year: "2023",
    image: "/work/garis.webp",
  },
  {
    id: "upin",
    no: "05",
    title: "UPIN 优品新材",
    description: {
      en: "A future-facing system connecting new materials with accessible quality.",
      zh: "连接新型材料研发与日常品质体验的现代工业品牌升级系统。",
    },
    industry: {
      en: "New materials",
      zh: "新型材料",
    },
    scope: {
      en: "Brand Upgrade · Identity · Applications",
      zh: "品牌升级 · 视觉识别 · 延展应用",
    },
    categories: ["strategy", "identity"],
    year: "2023",
    image: "/work/upin.webp",
  },
  {
    id: "alu88",
    no: "06",
    title: "阿铝八八",
    description: {
      en: "A concise monochrome identity for an aluminium doors and windows brand.",
      zh: "面向铝门窗行业的利落黑白视觉识别与画册传播系统。",
    },
    industry: {
      en: "Doors & windows",
      zh: "铝合金门窗",
    },
    scope: {
      en: "Brand Upgrade · Identity · Editorial",
      zh: "品牌升级 · 视觉识别 · 出版画册",
    },
    categories: ["identity"],
    year: "2023",
    image: "/work/alu88.webp",
  },
  {
    id: "xiujue",
    no: "07",
    title: "XIU JUE 秀觉珠宝",
    description: {
      en: "A luminous visual world shaped around jewellery, reflection and precision.",
      zh: "围绕光影折射与精细工艺塑造的当代珠宝品牌视觉叙事。",
    },
    industry: {
      en: "Jewellery",
      zh: "珠宝首饰",
    },
    scope: {
      en: "Brand Identity · Art Direction · Applications",
      zh: "品牌识别 · 艺术指导 · 包装应用",
    },
    categories: ["identity"],
    year: "2024",
    image: "/work/xiujue.webp",
  },
  {
    id: "delosa",
    no: "08",
    title: "DELOSA",
    description: {
      en: "Structure made recognisable through a flexible geometric visual system.",
      zh: "从字形出发提炼几何母题，让建筑门窗结构化为清晰可辨的品牌视觉语言。",
    },
    industry: {
      en: "Doors & windows",
      zh: "系统门窗",
    },
    scope: {
      en: "Visual Identity · Brand Applications",
      zh: "视觉识别 · 品牌全案应用",
    },
    categories: ["identity", "spatial"],
    year: "2024",
    image: "/work/delosa/21.webp",
    href: "/work/delosa",
  },
];
