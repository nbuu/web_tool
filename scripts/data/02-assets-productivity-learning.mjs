// 分类 4-6：素材与灵感 / 效率办公 / 学习与参考
export default [
  {
    slug: 'design-assets',
    key: 'cat_design_assets',
    name: '素材与灵感',
    icon: 'image',
    sites: [
      {
        slug: 'unsplash', name: 'Unsplash', icon: 'assets/images/logos/unsplash.png',
        desc: 'Free high-resolution photos for any project.', descZh: '免费高清摄影图片素材库。',
        url: 'https://unsplash.com/', tags: ['photos', 'stock', 'free', 'images'], pricing: 'freemium'
      },
      {
        slug: 'pexels', name: 'Pexels', label: 'P',
        desc: 'Free stock photos and videos shared by creators.', descZh: '创作者分享的免费图片与视频素材。',
        url: 'https://www.pexels.com/', tags: ['photos', 'stock', 'free', 'video'], pricing: 'free'
      },
      {
        slug: 'pixabay', name: 'Pixabay', icon: 'assets/images/logos/pixabay.png',
        desc: 'Royalty-free images, videos, music and illustrations.', descZh: '免版税的图片、视频、音乐与插画素材。',
        url: 'https://pixabay.com/', tags: ['photos', 'stock', 'free', 'illustrations'], pricing: 'free'
      },
      ['freepik', { name: 'Freepik', pricing: 'freemium', tags: ['vectors', 'psd', 'stock', 'templates'] }],
      ['Dribbble', { icon: 'assets/images/logos/dribbble.png', tags: ['inspiration', 'ui', 'portfolio', 'design'] }],
      {
        slug: 'behance', name: 'Behance', icon: 'assets/images/logos/behance.png',
        desc: 'Showcase and discover creative portfolios from Adobe.', descZh: 'Adobe 旗下的创意作品集展示社区。',
        url: 'https://www.behance.net/', tags: ['inspiration', 'portfolio', 'design', 'creative'], pricing: 'free'
      },
      {
        slug: 'awwwards', name: 'Awwwards', icon: 'assets/images/logos/awwwards.png',
        desc: 'Awards and inspiration for the best web design.', descZh: '优秀网页设计评选与灵感站。',
        url: 'https://www.awwwards.com/', tags: ['inspiration', 'web-design', 'awards'], pricing: 'free'
      },
      {
        slug: 'siteinspire', name: 'SiteInspire', icon: 'assets/images/logos/siteInspire.png',
        desc: 'Curated gallery of the best web design.', descZh: '精选优秀网站设计案例库。',
        url: 'https://www.siteinspire.com/', tags: ['inspiration', 'web-design', 'gallery'], pricing: 'free'
      },
      {
        slug: 'lapa-ninja', name: 'Lapa Ninja', icon: 'assets/images/logos/Lapa.png',
        desc: 'Landing page inspiration and free design resources.', descZh: '落地页设计灵感与免费设计资源。',
        url: 'https://www.lapa.ninja/', tags: ['inspiration', 'landing-page', 'web-design'], pricing: 'free'
      },
      {
        slug: 'collect-ui', name: 'Collect UI', icon: 'assets/images/logos/CollectUI.png',
        desc: 'Daily UI inspiration collected by category.', descZh: '按类别整理的每日 UI 设计灵感。',
        url: 'https://collectui.com/', tags: ['inspiration', 'ui', 'gallery'], pricing: 'free'
      },
      {
        slug: 'mobbin', name: 'Mobbin', label: 'M',
        desc: 'Mobile and web app design patterns library.', descZh: '移动端与网页应用设计模式库。',
        url: 'https://mobbin.com/', tags: ['inspiration', 'mobile', 'ui', 'patterns'], pricing: 'freemium'
      },
      ['Iconfinder', { pricing: 'freemium', tags: ['icons', 'search', 'svg'] }],
      ['flaticon', { name: 'Flaticon', pricing: 'freemium', tags: ['icons', 'svg', 'png'] }],
      ['iconfont', { name: 'Iconfont', tags: ['icons', 'china', 'alibaba', 'svg'] }],
      ['iconmonstr', { name: 'Iconmonstr', tags: ['icons', 'free', 'svg'] }],
      ['Font Awesome Icon', { name: 'Font Awesome', tags: ['icons', 'library', 'svg', 'fonts'] }],
      ['Material icons', {
        name: 'Material Icons', slug: 'material-icons', url: 'https://fonts.google.com/icons',
        tags: ['icons', 'google', 'material', 'svg']
      }],
      ['IcoMoonApp', { name: 'IcoMoon', url: 'https://icomoon.io/app/', tags: ['icons', 'font', 'generator'] }],
      ['World Vector Logo', { tags: ['logos', 'vector', 'brands'] }],
      {
        slug: 'iconify', name: 'Iconify', label: 'Ic',
        desc: 'Unified search over 200,000 open-source icons.', descZh: '聚合 20 万+ 开源图标的一站式搜索。',
        url: 'https://icon-sets.iconify.design/', tags: ['icons', 'search', 'open-source', 'svg'], pricing: 'free'
      },
      {
        slug: 'lucide', name: 'Lucide', label: 'L',
        desc: 'Beautiful, consistent open-source icon toolkit.', descZh: '风格统一的开源图标库。',
        url: 'https://lucide.dev/', tags: ['icons', 'open-source', 'svg', 'library'], pricing: 'free'
      },
      {
        slug: 'brandfetch', name: 'Brandfetch', label: 'B',
        desc: 'Find logos, colors and fonts for any brand.', descZh: '查询任意品牌的 Logo、配色与字体。',
        url: 'https://brandfetch.com/', tags: ['logos', 'brand', 'assets'], pricing: 'freemium'
      },
      {
        slug: 'simple-icons', name: 'Simple Icons', label: 'SI',
        desc: 'Free SVG icons for popular brands.', descZh: '热门品牌的免费 SVG 图标集。',
        url: 'https://simpleicons.org/', tags: ['icons', 'brands', 'svg', 'free'], pricing: 'free'
      },
      {
        slug: 'undraw', name: 'unDraw', label: 'uD',
        desc: 'Open-source illustrations you can recolor freely.', descZh: '可自由换色的开源插画库。',
        url: 'https://undraw.co/illustrations', tags: ['illustrations', 'svg', 'open-source'], pricing: 'free'
      },
      {
        slug: 'storyset', name: 'Storyset', label: 'St',
        desc: 'Customizable free illustrations for your projects.', descZh: '可自定义配色的免费插画。',
        url: 'https://storyset.com/', tags: ['illustrations', 'free', 'customizable'], pricing: 'freemium'
      },
      ['千图网', { tags: ['china', 'templates', 'design', 'stock'] }],
      ['千库网', { tags: ['china', 'png', 'templates', 'design'] }],
      ['我图网', { tags: ['china', 'templates', 'design'] }],
      ['昵图网', { tags: ['china', 'photos', 'design'] }],
      {
        slug: 'zcool', name: '站酷', icon: 'assets/images/logos/zcool.png', key: 'site_zcool',
        desc: 'ZCOOL: Chinese designers community and portfolios.', descZh: '站酷，中国设计师作品与交流社区。',
        url: 'https://www.zcool.com.cn/', tags: ['china', 'portfolio', 'community', 'design'], pricing: 'free'
      },
      {
        slug: 'huaban', name: '花瓣', icon: 'assets/images/logos/huaban.png', key: 'site_huaban',
        desc: 'Huaban: image discovery and design inspiration boards.', descZh: '花瓣网，图片收藏与设计灵感画板。',
        url: 'https://huaban.com/', tags: ['china', 'inspiration', 'boards', 'design'], pricing: 'free'
      },
      ['Google Font', { name: 'Google Fonts', slug: 'google-fonts', tags: ['fonts', 'free', 'web', 'google'] }],
      ['Typekit', {
        name: 'Adobe Fonts', slug: 'adobe-fonts', url: 'https://fonts.adobe.com/', tags: ['fonts', 'adobe', 'web'], pricing: 'paid'
      }],
      {
        slug: 'fontshare', name: 'Fontshare', label: 'FS',
        desc: 'Free, professional-quality fonts from Indian Type Foundry.', descZh: '高品质免费商用字体库。',
        url: 'https://www.fontshare.com/', tags: ['fonts', 'free', 'web'], pricing: 'free'
      },
      ['Fontsquirrel', { tags: ['fonts', 'free', 'webfonts'] }],
      ['Da Font', { name: 'DaFont', tags: ['fonts', 'free', 'download'] }],
      ['My Fonts', { name: 'MyFonts', pricing: 'paid', tags: ['fonts', 'commercial', 'foundry'] }],
      ['Lost Type', { pricing: 'paid', tags: ['fonts', 'independent', 'foundry'] }],
      ['FontM', { tags: ['fonts', 'free', 'download'] }],
      ['Fontex', { url: 'https://www.fontex.org/', tags: ['fonts', 'free', 'download'] }],
      ['Urban Fonts', { url: 'https://www.urbanfonts.com/', tags: ['fonts', 'free', 'download'] }],
      ['OnlineWebFonts', { url: 'https://www.onlinewebfonts.com/', tags: ['fonts', 'webfonts', 'free'] }],
      ['方正字库', { pricing: 'paid', tags: ['china', 'fonts', 'foundry', 'chinese'] }]
    ]
  },
  {
    slug: 'productivity',
    key: 'cat_productivity',
    name: '效率办公',
    icon: 'briefcase',
    sites: [
      ['Notion', { pricing: 'freemium', tags: ['notes', 'wiki', 'workspace', 'docs'] }],
      ['Grammarly', { pricing: 'freemium', tags: ['writing', 'grammar', 'english'] }],
      ['Inoreader', { pricing: 'freemium', tags: ['rss', 'reader', 'news'] }],
      ['有道词典', { tags: ['china', 'dictionary', 'english', 'translate'] }],
      ['有道翻译', { url: 'https://fanyi.youdao.com/', tags: ['china', 'translate', 'youdao'] }],
      ['谷歌翻译', { name: 'Google Translate', url: 'https://translate.google.com/', tags: ['translate', 'google', 'languages'] }],
      {
        slug: 'processon', name: 'ProcessOn', icon: 'assets/images/logos/ProcessOn.png',
        desc: 'Online flowchart and mind mapping tool.', descZh: '在线流程图与思维导图工具。',
        url: 'https://www.processon.com/', tags: ['china', 'diagram', 'mindmap', 'flowchart'], pricing: 'freemium'
      },
      ['优品PPT', { tags: ['china', 'ppt', 'templates'] }],
      ['PPT+', { name: '第一PPT', key: '', url: 'https://www.1ppt.com/', tags: ['china', 'ppt', 'templates'] }],
      {
        slug: 'microsoft-create', name: 'Microsoft Create', label: 'MC',
        desc: 'Free Office templates, designs and creative tools.', descZh: '微软官方免费模板与设计工具。',
        url: 'https://create.microsoft.com/', tags: ['templates', 'office', 'microsoft', 'free'], pricing: 'free'
      },
      {
        slug: 'obsidian', name: 'Obsidian', label: 'O',
        desc: 'Local-first Markdown knowledge base and note app.', descZh: '本地优先的 Markdown 知识库与笔记应用。',
        url: 'https://obsidian.md/', tags: ['notes', 'markdown', 'local', 'knowledge-base'], pricing: 'freemium'
      },
      {
        slug: 'todoist', name: 'Todoist', label: 'T',
        desc: 'Simple task manager and to-do list across devices.', descZh: '跨平台的待办事项与任务管理工具。',
        url: 'https://todoist.com/', tags: ['todo', 'tasks', 'productivity'], pricing: 'freemium'
      },
      {
        slug: 'linear', name: 'Linear', label: 'L',
        desc: 'Issue tracking and project planning for modern teams.', descZh: '面向现代团队的项目与问题追踪工具。',
        url: 'https://linear.app/', tags: ['project', 'issues', 'teams', 'productivity'], pricing: 'freemium'
      },
      {
        slug: 'zapier', name: 'Zapier', label: 'Z',
        desc: 'Connect thousands of apps with no-code automations.', descZh: '无代码连接数千款应用的自动化平台。',
        url: 'https://zapier.com/', tags: ['automation', 'no-code', 'integrations'], pricing: 'freemium'
      },
      {
        slug: 'slack', name: 'Slack', label: 'S',
        desc: 'Team chat and collaboration hub.', descZh: '团队沟通与协作平台。',
        url: 'https://slack.com/', tags: ['chat', 'team', 'collaboration'], pricing: 'freemium'
      },
      {
        slug: 'deepl', name: 'DeepL', label: 'D',
        desc: 'High-quality AI translation and writing assistant.', descZh: '高质量 AI 翻译与写作助手。',
        url: 'https://www.deepl.com/translator', tags: ['translate', 'ai', 'languages'], pricing: 'freemium'
      },
      {
        slug: 'calendly', name: 'Calendly', label: 'C',
        desc: 'Scheduling links that remove back-and-forth emails.', descZh: '预约排期链接，减少邮件往返。',
        url: 'https://calendly.com/', tags: ['calendar', 'scheduling', 'meetings'], pricing: 'freemium'
      },
      {
        slug: 'google-workspace', name: 'Google Workspace', label: 'GW',
        desc: 'Gmail, Docs, Sheets, Drive and Meet in one suite.', descZh: 'Gmail、文档、表格、云盘与会议套件。',
        url: 'https://workspace.google.com/', tags: ['docs', 'sheets', 'office', 'google'], pricing: 'paid'
      },
      {
        slug: 'microsoft-365', name: 'Microsoft 365', label: 'M365',
        desc: 'Word, Excel, PowerPoint, Teams and cloud storage.', descZh: 'Word、Excel、PowerPoint、Teams 与云存储套件。',
        url: 'https://www.microsoft.com/microsoft-365', tags: ['docs', 'office', 'excel', 'word', 'microsoft'], pricing: 'paid'
      },
      {
        slug: 'gamma', name: 'Gamma', label: 'G',
        desc: 'AI-generated presentations, docs and webpages.', descZh: 'AI 生成演示文稿、文档与网页。',
        url: 'https://gamma.app/', tags: ['ppt', 'presentation', 'ai', 'slides'], pricing: 'freemium'
      },
      {
        slug: 'slidesgo', name: 'Slidesgo', label: 'SG',
        desc: 'Free presentation templates for Google Slides and PowerPoint.', descZh: '免费的 PPT 与 Google Slides 演示模板。',
        url: 'https://slidesgo.com/', tags: ['ppt', 'templates', 'presentation', 'free'], pricing: 'freemium'
      }
    ]
  },
  {
    slug: 'learning',
    key: 'cat_learning',
    name: '学习与参考',
    icon: 'book',
    sites: [
      ['Wikipedia', { tags: ['encyclopedia', 'reference', 'wiki'] }],
      ['Coursera', { pricing: 'freemium', tags: ['courses', 'mooc', 'university'] }],
      ['Duolingo', { pricing: 'freemium', tags: ['language', 'learning', 'app'] }],
      ['Goodreads', { tags: ['books', 'reading', 'reviews'] }],
      ['微信读书', { pricing: 'freemium', tags: ['china', 'books', 'reading'] }],
      ['书栈网', { tags: ['china', 'ebooks', 'programming', 'docs'] }],
      ['慕课网', { pricing: 'freemium', tags: ['china', 'courses', 'programming'] }],
      ['Photoshop Lady', { tags: ['photoshop', 'tutorials', 'design'] }],
      ['doyoudo', { pricing: 'freemium', tags: ['china', 'tutorials', 'design', 'video'] }],
      ['没位道', { tags: ['china', 'tutorials', 'web-design'] }],
      {
        slug: 'khan-academy', name: 'Khan Academy', label: 'KA',
        desc: 'Free lessons in math, science and more for every learner.', descZh: '免费的数学、科学等学科在线课程。',
        url: 'https://www.khanacademy.org/', tags: ['courses', 'math', 'free', 'education'], pricing: 'free'
      },
      {
        slug: 'freecodecamp', name: 'freeCodeCamp', label: 'fCC',
        desc: 'Learn to code for free with certifications and projects.', descZh: '免费学习编程，提供认证与实战项目。',
        url: 'https://www.freecodecamp.org/', tags: ['courses', 'coding', 'free', 'certification'], pricing: 'free'
      },
      {
        slug: 'edx', name: 'edX', label: 'eX',
        desc: 'Online courses from top universities and institutions.', descZh: '顶尖大学与机构提供的在线课程。',
        url: 'https://www.edx.org/', tags: ['courses', 'mooc', 'university'], pricing: 'freemium'
      },
      {
        slug: 'mit-ocw', name: 'MIT OpenCourseWare', label: 'MIT',
        desc: 'Free course materials from MIT for self-learners.', descZh: '麻省理工学院公开的免费课程资料。',
        url: 'https://ocw.mit.edu/', tags: ['courses', 'university', 'free', 'mit'], pricing: 'free'
      },
      {
        slug: 'brilliant', name: 'Brilliant', label: 'B',
        desc: 'Interactive lessons in math, logic, science and CS.', descZh: '数学、逻辑、科学与计算机互动课程。',
        url: 'https://brilliant.org/', tags: ['courses', 'math', 'science', 'interactive'], pricing: 'paid'
      },
      {
        slug: 'google-scholar', name: 'Google Scholar', label: 'GS',
        desc: 'Search scholarly papers, citations and case law.', descZh: '学术论文、引用与判例检索。',
        url: 'https://scholar.google.com/', tags: ['research', 'papers', 'citations', 'academic'], pricing: 'free'
      },
      {
        slug: 'semantic-scholar', name: 'Semantic Scholar', label: 'SS',
        desc: 'AI-powered academic search over 200M papers.', descZh: 'AI 驱动的学术论文检索，覆盖 2 亿+ 文献。',
        url: 'https://www.semanticscholar.org/', tags: ['research', 'papers', 'ai', 'academic'], pricing: 'free'
      },
      {
        slug: 'arxiv', name: 'arXiv', label: 'aX',
        desc: 'Open-access preprints in physics, CS, math and more.', descZh: '物理、计算机、数学等领域的开放预印本库。',
        url: 'https://arxiv.org/', tags: ['research', 'papers', 'preprint', 'open-access'], pricing: 'free'
      },
      {
        slug: 'overleaf', name: 'Overleaf', label: 'OL',
        desc: 'Collaborative LaTeX editor for scientific papers.', descZh: '在线 LaTeX 协作编辑器，适合学术写作。',
        url: 'https://www.overleaf.com/', tags: ['latex', 'writing', 'papers', 'research'], pricing: 'freemium'
      },
      {
        slug: 'zotero', name: 'Zotero', label: 'Z',
        desc: 'Free, open-source reference manager for researchers.', descZh: '开源的文献管理与引用工具。',
        url: 'https://www.zotero.org/', tags: ['references', 'citations', 'research', 'open-source'], pricing: 'free'
      }
    ]
  }
];