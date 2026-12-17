import type { Localized } from "../i18n";

export type CaseImageItem = {
  src: string;
  alt: Localized;
  contain?: boolean;
  objectPosition?: string;
  aspectRatio?: string;
};

export type CaseBlock =
  | {
      type: "intro" | "result";
      eyebrow: Localized;
      heading: Localized<string[]>;
      columns: [Localized, Localized];
    }
  | {
      type: "text";
      eyebrow: Localized;
      heading: Localized<string[]>;
      body: Localized;
    }
  | {
      type: "facts";
      items: Array<{
        label: Localized;
        lines: Localized<string[]>;
      }>;
    }
  | {
      type: "proposition";
      eyebrow: Localized;
      heading: Localized<string[]>;
      body: Localized;
      image: CaseImageItem;
    }
  | {
      type: "wide";
      image: CaseImageItem;
    }
  | {
      type: "pair";
      images: [CaseImageItem, CaseImageItem];
    };

export type CaseStudy = {
  slug: string;
  eyebrow: Localized;
  title: string;
  metaLines: Localized<string[]>;
  deck: Localized;
  seoTitle: string;
  seoDescription: string;
  heroImage: CaseImageItem;
  nextSlug: string;
  blocks: CaseBlock[];
};

const ubessImg = (n: number) => `/work/ubess/${String(n).padStart(2, "0")}.webp`;
const paidoImg = (file: string) => `/work/paido/${file}.webp`;
const delosaImg = (n: number) =>
  `/work/delosa/${String(n).padStart(2, "0")}.webp`;

export const caseStudies: Record<string, CaseStudy> = {
  ubess: {
    slug: "ubess",
    eyebrow: {
      en: "Monograph / Pl. 01",
      zh: "精选案例 / Pl. 01",
    },
    title: "UBESS",
    metaLines: {
      en: [
        "Brand positioning · Identity · Applications",
        "Decorative surface films / 2024",
      ],
      zh: ["品牌定位 · 视觉识别 · 应用系统", "家居装饰表面膜 / 2024"],
    },
    deck: {
      en: "Repositioning an upstream manufacturer as a design-led home colour brand.",
      zh: "将一家上游制造型材料企业，重塑为以设计与色彩灵感为驱动的家居品牌。",
    },
    seoTitle: "UBESS — Brand Identity by NADU Brand Consultancy",
    seoDescription:
      "Repositioning UBESS from an upstream decorative-film supplier into a design-led home colour brand.",
    heroImage: {
      src: "/work/ubess/hero-architecture-v2.jpg",
      alt: {
        en: "UBESS brand signage in an architectural setting",
        zh: "UBESS 建筑外立面品牌标识应用",
      },
    },
    nextSlug: "paido",
    blocks: [
      {
        type: "intro",
        eyebrow: { en: "The challenge", zh: "项目背景与挑战" },
        heading: {
          en: ["Closing the gap", "in perceived value."],
          zh: ["缩小产品实力与", "品牌溢价之间的落差。"],
        },
        columns: [
          {
            en: "UBESS manufactures decorative films for the surfaces of custom furniture panels. Imported alternatives were often priced at around twice the level of domestic products, even though the difference in product quality was relatively small.",
            zh: "UBESS 优贝斯专注于定制家居板材饰面膜的研发与制造。在行业中，进口同类产品售价往往是国产材料的两倍左右，而产品本身的性能差异并不悬殊。",
          },
          {
            en: "The challenge was not simply to look more premium. UBESS needed a stronger brand position—one that could distinguish it from domestic competitors, support greater perceived value and build more influence across its distribution channels.",
            zh: "挑战不仅在于“看起来更高级”。UBESS 需要建立真正区别于传统国内同行的品牌站位，从而支撑更高的价值感知，并在设计师与渠道体系中建立话语权。",
          },
        ],
      },
      {
        type: "facts",
        items: [
          {
            label: { en: "Scope", zh: "服务范围" },
            lines: {
              en: [
                "Brand Positioning",
                "Brand Proposition",
                "Visual Identity",
                "Brand Applications",
                "Exhibition Concept",
              ],
              zh: [
                "品牌定位策略",
                "品牌核心主张",
                "视觉识别系统",
                "品牌应用物料",
                "展陈空间概念",
              ],
            },
          },
          {
            label: { en: "Brand idea", zh: "核心主张" },
            lines: {
              en: ["Colour, brought closer", "to design inspiration."],
              zh: ["以色彩，", "触达设计灵感。"],
            },
          },
          {
            label: { en: "Studio", zh: "咨询团队" },
            lines: {
              en: ["NADU Brand Consultancy", "Foshan, China"],
              zh: ["NADU 纳度品牌咨询", "中国 · 佛山"],
            },
          },
        ],
      },
      {
        type: "wide",
        image: {
          src: ubessImg(1),
          alt: { en: "UBESS wordmark", zh: "UBESS 品牌标准字组合" },
        },
      },
      {
        type: "pair",
        images: [
          {
            src: ubessImg(2),
            alt: {
              en: "UBESS identity construction",
              zh: "UBESS 标志结构规范",
            },
          },
          {
            src: ubessImg(3),
            alt: {
              en: "UBESS visual direction",
              zh: "UBESS 视觉方向探索",
            },
          },
        ],
      },
      {
        type: "wide",
        image: {
          src: ubessImg(4),
          alt: {
            en: "UBESS modular U symbol variations",
            zh: "UBESS 模块化 U 形符号变化系统",
          },
        },
      },
      {
        type: "text",
        eyebrow: { en: "The identity", zh: "视觉识别设计" },
        heading: {
          en: ["Texture on one side.", "Colour on the other."],
          zh: ["一半呈现肌理，", "一半容纳色彩。"],
        },
        body: {
          en: "Because the existing UBESS wordmark was already registered, the letter U became our starting point. We split the U into two halves: one holds texture, the other colour—the two most immediate and tangible qualities of the category. Leather, woodgrain and geometric surfaces can change alongside an evolving colour palette, making the identity responsive to the final application rather than fixed in one expression.",
          zh: "由于原有英文字标已完成商标注册，我们将首字母「U」作为视觉体系的原点，把「U」划分为左右两半：一侧承载材质肌理，另一侧承载色彩表达——这正是饰面膜品类最直观的两大属性。皮革、木纹、石纹与几何表面可以随色板系统动态替换，让品牌符号真正随着应用场景呼吸与变化，而不是被锁死在单一形态中。",
        },
      },
      {
        type: "pair",
        images: [
          {
            src: ubessImg(5),
            alt: {
              en: "UBESS modular identity system",
              zh: "UBESS 模块化识别系统延展",
            },
          },
          {
            src: ubessImg(9),
            alt: {
              en: "UBESS texture-led visual language",
              zh: "UBESS 肌理导向视觉语言",
            },
          },
        ],
      },
      {
        type: "text",
        eyebrow: { en: "The strategic shift", zh: "战略升维" },
        heading: {
          en: ["From material supplier", "to colour brand."],
          zh: ["从材料供应商，", "转向家居色彩品牌。"],
        },
        body: {
          en: "We moved the conversation beyond manufacturing specifications and towards the creative possibilities of the finished interior. Colour became the bridge between an industrial material and the people who select, combine and live with it—giving the brand a more relevant voice among designers, distributors and furniture makers.",
          zh: "我们将品牌叙事从工厂参数与生产规格，推向最终居住空间里的创作可能性。色彩成为连接工业材料与选材者、设计师和终端居者的情感桥梁，使 UBESS 在全屋定制厂商与室内设计师群体中拥有更清晰、更具共鸣的品牌声音。",
        },
      },
      {
        type: "proposition",
        eyebrow: { en: "The brand proposition", zh: "品牌主张" },
        heading: {
          en: ["Colour, brought closer", "to design inspiration."],
          zh: ["色彩，", "让设计灵感更近一步。"],
        },
        body: {
          en: "The line frames colour as an active creative tool, not a final decorative choice. It invites designers to begin with material, light and atmosphere—positioning UBESS as a partner in the design process rather than a supplier waiting at the end of it.",
          zh: "这一核心主张将色彩重新定义为积极主动的创作工具，而非流程末端的表面点缀。它邀请设计师从材料、光线与空间氛围出发进行创作，从而确立 UBESS 作为设计共创伙伴的专业站位。",
        },
        image: {
          src: ubessImg(6),
          alt: {
            en: "UBESS brand proposition expressed through colour and layered surfaces",
            zh: "UBESS 品牌主张与色彩层次视觉演绎",
          },
        },
      },
      {
        type: "wide",
        image: {
          src: ubessImg(7),
          alt: {
            en: "UBESS colour and texture symbol",
            zh: "UBESS 色彩与肌理符号呈现",
          },
        },
      },
      {
        type: "pair",
        images: [
          {
            src: ubessImg(15),
            alt: {
              en: "UBESS brand proposal in red and black",
              zh: "UBESS 红黑撞色应用提案",
            },
          },
          {
            src: ubessImg(14),
            alt: {
              en: "UBESS brand proposal in monochrome",
              zh: "UBESS 单色体系应用提案",
            },
          },
        ],
      },
      {
        type: "pair",
        images: [
          {
            src: ubessImg(8),
            alt: { en: "UBESS branded pins", zh: "UBESS 品牌徽章延展" },
          },
          {
            src: ubessImg(10),
            alt: {
              en: "UBESS printed collateral",
              zh: "UBESS 印刷宣传物料",
            },
          },
        ],
      },
      {
        type: "wide",
        image: {
          src: ubessImg(11),
          alt: {
            en: "UBESS notebook application",
            zh: "UBESS 笔记本与办公文具应用",
          },
        },
      },
      {
        type: "pair",
        images: [
          {
            src: ubessImg(12),
            alt: {
              en: "UBESS presentation folders",
              zh: "UBESS 提案文件夹设计",
            },
          },
          {
            src: ubessImg(13),
            alt: {
              en: "UBESS brand guideline books",
              zh: "UBESS 品牌视觉识别规范手册",
            },
          },
        ],
      },
      {
        type: "result",
        eyebrow: { en: "Beyond the identity", zh: "从系统到市场落地" },
        heading: {
          en: ["Bringing the position", "into the market."],
          zh: ["将全新品牌定位，", "带入真实市场场景。"],
        },
        columns: [
          {
            en: "The brand direction extended beyond visual identity into an exhibition concept, design salons and annual colour-led content—each designed to reinforce UBESS as a source of inspiration for the home design market.",
            zh: "全新的品牌方向不止停留在标志和平面规范，更进一步延伸至展会空间概念、设计师沙龙活动与年度色彩趋势内容，持续强化 UBESS 在家居设计领域中的灵感策源角色。",
          },
          {
            en: "Commercial figures remain confidential, so we do not claim a quantified result. The new direction was received very positively by the client and provided a clear platform for strengthening the brand’s position and channel voice.",
            zh: "出于商业保密原则，具体经营数据不作公开披露。新品牌战略与视觉系统在客户内部与核心渠道均获得高度认可，为后续终端沟通与品牌升级提供了坚实基础。",
          },
        ],
      },
    ],
  },

  paido: {
    slug: "paido",
    eyebrow: {
      en: "Monograph / Pl. 02",
      zh: "精选案例 / Pl. 02",
    },
    title: "PAIDO",
    metaLines: {
      en: ["Visual identity · Brand guidelines", "Doors & windows / 2024"],
      zh: ["视觉识别 · 品牌规范 · 空间导视", "系统门窗 / 2024"],
    },
    deck: {
      en: "A visual system for the places people encounter PAIDO, from product materials to the showroom.",
      zh: "为极简系统门窗品牌 PAIDO 派铂构建一套贯穿产品细节、日常触点与展厅空间的视觉识别系统。",
    },
    seoTitle: "PAIDO — Visual Identity by NADU Brand Consultancy",
    seoDescription:
      "A visual identity and brand guidelines for PAIDO, a doors and windows brand.",
    heroImage: {
      src: paidoImg("06"),
      alt: {
        en: "PAIDO signage on a dark building façade",
        zh: "PAIDO 派铂建筑外立面金属标识",
      },
      aspectRatio: "3 / 2",
      objectPosition: "center 55%",
    },
    nextSlug: "delosa",
    blocks: [
      {
        type: "facts",
        items: [
          {
            label: { en: "Scope", zh: "服务范围" },
            lines: {
              en: [
                "Brand Identity",
                "Brand Guidelines",
                "Material & Packaging",
                "Wayfinding & Signage",
                "Showroom Graphics",
              ],
              zh: [
                "品牌视觉识别",
                "VI 规范手册",
                "产品标签与物料",
                "导视标识系统",
                "展厅空间应用",
              ],
            },
          },
          {
            label: { en: "Brand idea", zh: "视觉策略" },
            lines: {
              en: ["Minimalist craft,", "consistent across scales."],
              zh: ["极简秩序，", "全尺度一致呈现。"],
            },
          },
          {
            label: { en: "Studio", zh: "咨询团队" },
            lines: {
              en: ["NADU Brand Consultancy", "Foshan, China"],
              zh: ["NADU 纳度品牌咨询", "中国 · 佛山"],
            },
          },
        ],
      },
      {
        type: "intro",
        eyebrow: { en: "Visual identity", zh: "视觉识别" },
        heading: {
          en: ["A mark with room", "to adapt."],
          zh: ["兼具识别度与", "多尺度适应力的标志。"],
        },
        columns: [
          {
            en: "The PAIDO wordmark is paired with a compact graphic device that can stand on its own on small surfaces, from tags to staff passes.",
            zh: "PAIDO 字标配合一个凝练紧凑的几何图形符号，既能与英文及中文标志组合使用，也可独立应用于吊牌、工牌等微小载体。",
          },
          {
            en: "A palette built around black and white keeps the identity consistent as materials and finishes change.",
            zh: "以纯粹的黑白灰作为核心品牌色调，让识别系统在面对铝合金型材、玻璃、纸张与石材等不同材质表面时始终保持沉稳一致。",
          },
        ],
      },
      {
        type: "wide",
        image: {
          src: paidoImg("05"),
          alt: {
            en: "PAIDO wordmark rendered in metal against a dark background",
            zh: "PAIDO 暗色背景下金属字标细节",
          },
        },
      },
      {
        type: "pair",
        images: [
          {
            src: paidoImg("26"),
            alt: {
              en: "Three black PAIDO folders",
              zh: "PAIDO 黑色系列文件夹",
            },
          },
          {
            src: paidoImg("28"),
            alt: {
              en: "White PAIDO stationery",
              zh: "PAIDO 白色办公信纸与物料",
            },
          },
        ],
      },
      {
        type: "pair",
        images: [
          {
            src: paidoImg("30"),
            alt: { en: "PAIDO business cards", zh: "PAIDO 品牌名片" },
          },
          {
            src: paidoImg("108"),
            alt: {
              en: "Black PAIDO brand guidelines book",
              zh: "PAIDO 品牌视觉识别规范手册",
            },
          },
        ],
      },
      {
        type: "intro",
        eyebrow: { en: "Brand applications", zh: "品牌应用系统" },
        heading: {
          en: ["From paper", "to product."],
          zh: ["从纸面触点，", "延伸至产品与终端。"],
        },
        columns: [
          {
            en: "The same graphic elements carry through bags, staff passes, uniforms and product tags.",
            zh: "同一套图形比例与网格规范贯穿手提袋、团队工牌、制服服饰与门窗产品吊牌。",
          },
          {
            en: "Light and dark versions let the mark remain legible across fabric, paper and signage.",
            zh: "明暗双色版本确保标志在织物、特种纸张及金属铭牌上都能保持高清晰度的辨识效果。",
          },
        ],
      },
      {
        type: "pair",
        images: [
          {
            src: paidoImg("39"),
            alt: {
              en: "PAIDO tote bag worn over the shoulder",
              zh: "PAIDO 品牌帆布托特袋应用",
            },
          },
          {
            src: paidoImg("41"),
            alt: {
              en: "Black and white PAIDO tote bags",
              zh: "PAIDO 黑白两款品牌手提袋",
            },
          },
        ],
      },
      {
        type: "pair",
        images: [
          {
            src: paidoImg("47"),
            alt: {
              en: "PAIDO staff passes on lanyards",
              zh: "PAIDO 团队工牌与挂绳",
            },
          },
          {
            src: paidoImg("65"),
            alt: {
              en: "Black PAIDO product tags",
              zh: "PAIDO 黑色产品吊牌系统",
            },
          },
        ],
      },
      {
        type: "pair",
        images: [
          {
            src: paidoImg("57"),
            alt: {
              en: "White PAIDO staff shirts",
              zh: "PAIDO 白色团队工作服",
            },
          },
          {
            src: paidoImg("59"),
            alt: {
              en: "Black PAIDO staff shirts",
              zh: "PAIDO 黑色团队工作服",
            },
          },
        ],
      },
      {
        type: "pair",
        images: [
          {
            src: paidoImg("66"),
            alt: {
              en: "PAIDO product presentation materials",
              zh: "PAIDO 产品展示样本册",
            },
          },
          {
            src: paidoImg("78"),
            alt: {
              en: "PAIDO directional sign designs",
              zh: "PAIDO 导视标牌设计",
            },
          },
        ],
      },
      {
        type: "wide",
        image: {
          src: paidoImg("75"),
          alt: {
            en: "PAIDO graphics applied to a delivery truck",
            zh: "PAIDO 物流运输车辆车身视觉规范",
          },
        },
      },
      {
        type: "intro",
        eyebrow: { en: "Signage and showroom", zh: "导视与展厅空间" },
        heading: {
          en: ["The identity", "in space."],
          zh: ["让品牌识别，", "融入建筑与展厅空间。"],
        },
        columns: [
          {
            en: "Exterior signage and interior graphics bring the identity into the built environment.",
            zh: "从建筑外立面招牌到室内导视系统，视觉符号自然融入建筑结构与动线之中。",
          },
          {
            en: "In the showroom, the restrained palette gives doors, glazing and finishes space to be seen.",
            zh: "在展厅空间内部，克制的黑白灰基调将视觉焦点真正让渡给门窗产品本身的型材比例、玻璃通透感与表面工艺。",
          },
        ],
      },
      {
        type: "pair",
        images: [
          {
            src: paidoImg("82"),
            alt: {
              en: "PAIDO branded building entrance",
              zh: "PAIDO 建筑入口形象标识",
            },
          },
          {
            src: paidoImg("84"),
            alt: {
              en: "Hanging wayfinding signs in an industrial interior",
              zh: "工业风展厅悬挂导视牌",
            },
          },
        ],
      },
      {
        type: "pair",
        images: [
          {
            src: paidoImg("88"),
            alt: {
              en: "PAIDO exterior poster mockups",
              zh: "PAIDO 户外灯箱海报应用",
            },
          },
          {
            src: paidoImg("90"),
            alt: {
              en: "PAIDO light and dark poster layouts",
              zh: "PAIDO 浅色与深色平面海报版式",
            },
          },
        ],
      },
      {
        type: "wide",
        image: {
          src: paidoImg("95"),
          alt: {
            en: "PAIDO advertising in a public interior",
            zh: "PAIDO 公共空间广告形象应用",
          },
        },
      },
      {
        type: "pair",
        images: [
          {
            src: paidoImg("104"),
            alt: {
              en: "PAIDO showroom reception with wall signage",
              zh: "PAIDO 极简展厅前厅形象墙",
            },
            objectPosition: "center 42%",
          },
          {
            src: paidoImg("111"),
            alt: {
              en: "Glazed door display in a PAIDO showroom",
              zh: "PAIDO 展厅玻璃移门陈列区",
            },
          },
        ],
      },
      {
        type: "pair",
        images: [
          {
            src: paidoImg("55"),
            alt: {
              en: "Illuminated product display in a PAIDO showroom",
              zh: "PAIDO 展厅发光产品展示柜",
            },
          },
          {
            src: paidoImg("114"),
            alt: {
              en: "PAIDO exhibition stand concept",
              zh: "PAIDO 展会形象展位概念",
            },
          },
        ],
      },
      {
        type: "wide",
        image: {
          src: paidoImg("116"),
          alt: {
            en: "PAIDO roadside billboard mockup",
            zh: "PAIDO 户外道路大型广告牌",
          },
        },
      },
    ],
  },

  delosa: {
    slug: "delosa",
    eyebrow: {
      en: "Monograph / Pl. 03",
      zh: "精选案例 / Pl. 03",
    },
    title: "DELOSA",
    metaLines: {
      en: ["Visual identity · Brand applications", "Doors & windows / 2024"],
      zh: ["视觉识别 · 品牌应用", "系统门窗 / 2024"],
    },
    deck: {
      en: "Structure made recognisable through clear letterforms and a flexible geometric language.",
      zh: "通过精准清晰的字母结构与富有节奏的几何图形语言，让门窗产品背后的结构秩序一目了然。",
    },
    seoTitle: "DELOSA — Visual Identity by NADU Brand Consultancy",
    seoDescription:
      "Structure made recognisable: a wordmark, geometric language and visual system for DELOSA doors and windows.",
    heroImage: {
      src: delosaImg(21),
      alt: {
        en: "DELOSA brand signage in an architectural setting",
        zh: "DELOSA 建筑空间品牌形象应用",
      },
      contain: true,
    },
    nextSlug: "ubess",
    blocks: [
      {
        type: "facts",
        items: [
          {
            label: { en: "Scope", zh: "服务范围" },
            lines: {
              en: [
                "Wordmark Design",
                "Geometric Graphic System",
                "Product & Hardware Graphics",
                "Print & Digital Applications",
              ],
              zh: [
                "品牌字标设计",
                "几何辅助图形系统",
                "五金与型材视觉规范",
                "印刷及数字端应用",
              ],
            },
          },
          {
            label: { en: "Brand idea", zh: "设计核心" },
            lines: {
              en: ["Structure made", "recognisable."],
              zh: ["让结构秩序，", "成为品牌识别。"],
            },
          },
          {
            label: { en: "Studio", zh: "咨询团队" },
            lines: {
              en: ["NADU Brand Consultancy", "Foshan, China"],
              zh: ["NADU 纳度品牌咨询", "中国 · 佛山"],
            },
          },
        ],
      },
      {
        type: "intro",
        eyebrow: { en: "The visual identity", zh: "视觉识别语言" },
        heading: {
          en: ["Structure made", "recognisable."],
          zh: ["结构之美，", "直观可辨。"],
        },
        columns: [
          {
            en: "Doors and windows form an interface between architecture and everyday life. DELOSA’s visual identity brings a clear, precise character to this setting, pairing readable letterforms with a geometric language that extends across the system.",
            zh: "门窗是连接建筑与日常生活的界面。DELOSA 的视觉识别为这一领域注入清晰、克制而精准的秩序感，将高度可读的定制字标与可延展的几何图形语言紧密结合。",
          },
          {
            en: "The curve of the D, the circle of the O and the triangle of the A create a rhythm of straight and curved lines. Across the identity, these forms appear as graphic units, enlarged, repeated, combined and reversed in black and white. They work both independently and alongside the brand name.",
            zh: "字母 D 的弧度、O 的圆形与 A 的三角形共同构成了直线与曲线交织的韵律。在整套视觉识别中，这些基本几何单元被放大、重复、组合并以黑白反转的形式呈现，既能与标志协同出现，也能独立承载品牌识别。",
          },
        ],
      },
      {
        type: "pair",
        images: [
          {
            src: delosaImg(8),
            alt: {
              en: "DELOSA wordmark in white on black",
              zh: "DELOSA 黑底白字品牌标志",
            },
            contain: true,
          },
          {
            src: delosaImg(9),
            alt: {
              en: "DELOSA wordmark in black on white",
              zh: "DELOSA 白底黑字品牌标志",
            },
            contain: true,
          },
        ],
      },
      {
        type: "pair",
        images: [
          {
            src: delosaImg(10),
            alt: {
              en: "DELOSA wordmark with architectural detail",
              zh: "DELOSA 标志与建筑细节比例",
            },
            contain: true,
          },
          {
            src: delosaImg(11),
            alt: {
              en: "DELOSA wordmark on a curved dark surface",
              zh: "DELOSA 深色曲面材质标志呈现",
            },
            contain: true,
          },
        ],
      },
      {
        type: "wide",
        image: {
          src: delosaImg(12),
          alt: {
            en: "DELOSA geometric identity variations",
            zh: "DELOSA 几何辅助图形变化规范",
          },
          contain: true,
        },
      },
      {
        type: "pair",
        images: [
          {
            src: delosaImg(13),
            alt: {
              en: "DELOSA letterform study",
              zh: "DELOSA 字形比例研究",
            },
            contain: true,
          },
          {
            src: delosaImg(14),
            alt: {
              en: "DELOSA auxiliary geometric shapes",
              zh: "DELOSA 辅助几何图形构成",
            },
            contain: true,
          },
        ],
      },
      {
        type: "wide",
        image: {
          src: delosaImg(15),
          alt: {
            en: "DELOSA geometric graphic system",
            zh: "DELOSA 几何图形系统总览",
          },
          contain: true,
        },
      },
      {
        type: "text",
        eyebrow: { en: "Across the system", zh: "全媒介系统应用" },
        heading: {
          en: ["One language,", "many surfaces."],
          zh: ["一套语言，", "贯通多样载体。"],
        },
        body: {
          en: "Strong black and white contrasts give profiles, hardware and window details a clear visual focus, while geometric graphics provide a consistent thread of recognition. The same language appears across business cards, stationery, printed materials, digital interfaces and packaging, connecting the brand across different media.",
          zh: "鲜明的黑白对比为型材、五金与门窗局部细节建立了明确的视觉焦点，几何图形则提供了一条贯穿全系统的识别脉络。这套语言从名片、信封信纸、画册物料一直延伸到数字界面与产品包装，使品牌在不同媒介间始终保持统一的秩序感。",
        },
      },
      {
        type: "pair",
        images: [
          {
            src: delosaImg(16),
            alt: {
              en: "DELOSA identity alongside door hardware",
              zh: "DELOSA 门窗五金细节与视觉应用",
            },
            contain: true,
          },
          {
            src: delosaImg(18),
            alt: {
              en: "DELOSA profile graphic and product detail",
              zh: "DELOSA 型材结构图形与产品细节",
            },
            contain: true,
          },
        ],
      },
      {
        type: "pair",
        images: [
          {
            src: delosaImg(19),
            alt: {
              en: "DELOSA hardware product graphic",
              zh: "DELOSA 五金配件产品平面呈现",
            },
            contain: true,
          },
          {
            src: delosaImg(20),
            alt: {
              en: "DELOSA brand photography",
              zh: "DELOSA 品牌产品摄影视觉",
            },
            contain: true,
          },
        ],
      },
      {
        type: "pair",
        images: [
          {
            src: delosaImg(22),
            alt: {
              en: "DELOSA business card applications",
              zh: "DELOSA 品牌名片延展",
            },
            contain: true,
          },
          {
            src: delosaImg(23),
            alt: {
              en: "DELOSA stationery application",
              zh: "DELOSA 办公信纸与文件袋应用",
            },
            contain: true,
          },
        ],
      },
      {
        type: "pair",
        images: [
          {
            src: delosaImg(24),
            alt: {
              en: "DELOSA printed brand materials",
              zh: "DELOSA 印刷宣传物料",
            },
            contain: true,
          },
          {
            src: delosaImg(25),
            alt: {
              en: "DELOSA digital brand application",
              zh: "DELOSA 数字端界面应用",
            },
            contain: true,
          },
        ],
      },
      {
        type: "pair",
        images: [
          {
            src: delosaImg(26),
            alt: {
              en: "DELOSA printed presentation materials",
              zh: "DELOSA 产品册与展示资料",
            },
            contain: true,
          },
          {
            src: delosaImg(27),
            alt: {
              en: "DELOSA branded cups",
              zh: "DELOSA 品牌定制杯具衍生品",
            },
            contain: true,
          },
        ],
      },
      {
        type: "wide",
        image: {
          src: delosaImg(28),
          alt: { en: "DELOSA branded bag", zh: "DELOSA 品牌手提袋" },
          contain: true,
        },
      },
      {
        type: "text",
        eyebrow: { en: "Beyond the mark", zh: "超越单一标志" },
        heading: {
          en: ["A visual order", "across contexts."],
          zh: ["跨场景的", "视觉秩序与辨识度。"],
        },
        body: {
          en: "DELOSA’s identity extends beyond a single logo. Consistent shapes, scale and contrast connect product, space and communication, allowing the system to vary while retaining a recognisable character.",
          zh: "DELOSA 的品牌识别远不止于一个孤立的 Logo。高度一致的几何形态、尺度比例与对比关系将产品、展厅空间与传播媒介串联为有机整体，让品牌系统既有灵活变化的空间，又始终保有鲜明的性格。",
        },
      },
    ],
  },
};
