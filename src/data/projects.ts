export interface Project {
  id: string;
  title: string;
  type: string;
  description: string;
  descriptionEn: string;
  status: string;
  tags: string[];
  url?: string;
  urlLabel?: string;
  resources?: { label: string; url: string }[];
  citation?: string;
  internalNote?: string;
}

// 英文介绍基于已确认的中文文案，Work 页同时展示两种语言。
export const projects: Project[] = [
  {
    id: 'odyssey', title: 'Odyssey', type: 'Systems & Design',
    descriptionEn: 'An independent design exploration of human–AI collaboration, presented through design documentation and an interactive prototype.',
    description: '围绕人机协作的独立设计探索，以设计文档和交互原型呈现。',
    status: '设计文档与交互原型', tags: ['Human–AI collaboration', 'Interaction design'],
    url: 'https://riverliang008.github.io/odyssey-architecture/',
    urlLabel: '设计文档',
    resources: [
      { label: '交互演示', url: 'https://shiny-dawn-ff43.houliang008.workers.dev/' },
      { label: 'Figma UI Design', url: 'https://www.figma.com/design/P3EF9io2DhyhwkNYBVqB5Z/Odyssey-Design?node-id=1-2' },
    ],
    internalNote: '公开链接来自用户整理的 Links Collection.md；不代表可运行的 agent runtime 或 kernel。',
  },
  {
    id: 'governance', title: 'Stability of AI Governance Systems', type: 'Research',
    descriptionEn: 'Research on the coupled dynamics of public trust and social disruptions, and the stability of AI governance systems.',
    description: '研究公众信任与社会争议之间的耦合动态，以及 AI 治理系统的稳定性。',
    status: 'arXiv 预印本', tags: ['AI governance', 'Dynamical systems'],
    url: 'https://arxiv.org/abs/2603.20248',
    citation: 'Stability of AI Governance Systems: A Coupled Dynamics Model of Public Trust and Social Disruptions — Jiaqi Lai, Hou Liang, Weihong Huang. arXiv:2603.20248. Preprint.',
    internalNote: '链接及引文来自已提供架构，发布前需核验；不得称为同行评审论文。',
  },
  {
    id: 'river', title: 'River', type: 'Writing & Ideas',
    descriptionEn: 'An independent literary and philosophical writing project, with works organized on a dedicated website.',
    description: '独立的文学与思想写作项目，内容在单独的网站中组织。',
    status: '独立写作项目', tags: ['Writing', 'Ideas'],
    url: 'https://riverliang008.github.io/river-writings/en/',
    urlLabel: '作品归档',
    internalNote: '公开链接来自用户整理的 Links Collection.md；不导入或公开私人手稿。',
  },
  {
    id: 'films', title: 'Film & Visual Media', type: 'Media',
    descriptionEn: 'Filmmaking and audiovisual expression.',
    description: '影像创作与视听表达。',
    status: 'YouTube', tags: ['Film', 'Visual Essays'],
    url: 'https://www.youtube.com/@riverriver4210',
    urlLabel: 'YouTube Channel',
  },
];

export const profile = {
  name: 'RIVER LIANG',
  // 只填入经确认、可公开的个人信息与链接。
  bio: '',
  contacts: [] as { label: string; url: string }[],
};

// Public URLs supplied in riverWritings/docs/Links Collection.md.
export const links = {
  odysseyMark: 'https://riverliang008.github.io/odyssey-architecture/design-evolution/odyssey-mark',
  portfolioDesign: 'https://youtu.be/ltQGNhfGXwY?si=PcRkcRHPJ68-_yBv',
  odyssey: 'https://riverliang008.github.io/odyssey-architecture/',
  odysseyDemo: 'https://shiny-dawn-ff43.houliang008.workers.dev/',
  figma: 'https://www.figma.com/design/P3EF9io2DhyhwkNYBVqB5Z/Odyssey-Design?node-id=1-2',
  research: 'https://arxiv.org/abs/2603.20248',
  sstm: 'https://riverliang008.github.io/river-writings/en/literature/thought-experiments/editions/selected-v1/sstm',
  ad: 'https://riverliang008.github.io/river-writings/en/literature/thought-experiments/editions/selected-v1/ad',
  river: 'https://riverliang008.github.io/river-writings/en/',
  medium: 'https://medium.com/@houliang008',
  blueBicycle: 'https://riverliang008.github.io/river-writings/en/literature/a-cloud/editions/selected-v1/blue-bicycle',
  thoughtAndThought: 'https://riverliang008.github.io/river-writings/en/literature/a-cloud/editions/selected-v1/thought-and-thought',
  preface: 'https://youtu.be/y1BpnuOXIq0?si=qs_LqmgKhi8ibEox',
  costOfAttention: 'https://youtu.be/17qtAgI7Lq0?si=lU2sqSqjaZGRVWik',
  films: 'https://www.youtube.com/@riverriver4210',
  linkedin: 'https://www.linkedin.com/in/%E5%8E%9A-%E6%A2%81-771282294/',
  emails: [
    'houliang008@gmail.com',
    'riverhouliang@qq.com',
    '1306715855@qq.com',
    'HLIANG008@e.ntu.edu.sg',
  ],
};
