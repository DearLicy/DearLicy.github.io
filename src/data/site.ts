export const siteConfig = {
  name: 'DearLicy Notes',
  shortName: 'DearLicy',
  eyebrow: 'PERSONAL KNOWLEDGE BASE / 01',
  tagline: '把复杂技术，写成可执行的路径。',
  description: '一个关于软件、界面与独立项目的中文技术知识库。',
  author: 'DearLicy',
  github: 'https://github.com/DearLicy',
  repository: 'https://github.com/DearLicy/DearLicy.github.io/',
  url: 'https://dearlicy.github.io'
} as const;

export const navigation = [
  { label: '文章', href: '/archives/' },
  { label: '专题', href: '/topics/' },
  { label: '标签', href: '/tags/' },
  { label: '关于', href: '/about/' }
] as const;

export const topics = [
  {
    slug: 'frontend',
    category: '前端',
    label: '前端与界面',
    description: '从组件、交互到视觉系统，把界面做得更清楚。',
    accent: 'violet',
    index: '01'
  },
  {
    slug: 'tools',
    category: '工具',
    label: '工具与工作流',
    description: '让开发、写作和发布都变得更轻、更快。',
    accent: 'orange',
    index: '02'
  },
  {
    slug: 'systems',
    category: '系统',
    label: '部署与系统',
    description: '从静态站点到自动化，把复杂的基础设施讲简单。',
    accent: 'green',
    index: '03'
  },
  {
    slug: 'thinking',
    category: '思考',
    label: '方法与思考',
    description: '关于学习、设计决策和长期构建的一些记录。',
    accent: 'blue',
    index: '04'
  }
] as const;

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  }).format(date);
}

export function estimateReadingTime(text: string, declared?: number) {
  if (declared) return declared;
  const chineseCharacters = (text.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const latinWords = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(chineseCharacters / 420 + latinWords / 180));
}
