// 分类 1-3：AI 工具 / 开发工具 / 设计与创意
export default [
  {
    slug: 'ai-tools',
    key: 'cat_ai_tools',
    name: 'AI 工具',
    icon: 'sparkles',
    sites: [
      ['ChatGPT', { pricing: 'freemium', tags: ['ai', 'chatbot', 'openai', 'gpt'] }],
      ['Claude', { pricing: 'freemium', tags: ['ai', 'chatbot', 'anthropic'] }],
      ['Gemini', { pricing: 'freemium', tags: ['ai', 'chatbot', 'google', 'multimodal'] }],
      ['Perplexity', { pricing: 'freemium', tags: ['ai', 'search', 'answers'] }],
      ['Midjourney', { pricing: 'paid', tags: ['ai', 'image', 'art'] }],
      ['Hugging Face', { tags: ['ai', 'models', 'datasets', 'open-source'] }],
      ['GitHub Copilot', { slug: 'github-copilot', pricing: 'freemium', tags: ['ai', 'coding', 'autocomplete'] }],
      ['Poe', { pricing: 'freemium', tags: ['ai', 'chatbot', 'aggregator'] }],
      ['Runway', { pricing: 'freemium', tags: ['ai', 'video', 'editing'] }],
      ['Suno', { pricing: 'freemium', tags: ['ai', 'music', 'audio'] }],
      ['ElevenLabs', { pricing: 'freemium', tags: ['ai', 'voice', 'tts', 'audio'] }],
      ['Stability AI', { pricing: 'freemium', tags: ['ai', 'image', 'open-source'] }],
      ['ERNIE Bot', { pricing: 'freemium', tags: ['ai', 'chatbot', 'baidu'] }],
      ['Tongyi Qianwen', { pricing: 'freemium', tags: ['ai', 'chatbot', 'alibaba'] }],
      ['Zhipu Qingyan', { pricing: 'freemium', tags: ['ai', 'chatbot', 'glm'] }],
      ['Kimi', { tags: ['ai', 'chatbot', 'long-context'] }],
      ['Doubao', { tags: ['ai', 'chatbot', 'bytedance'] }],
      ['iFlytek Spark', { pricing: 'freemium', tags: ['ai', 'chatbot', 'iflytek'] }],
      ['DeepSeek', { tags: ['ai', 'chatbot', 'open-source', 'llm'] }],
      ['Tiangong', { tags: ['ai', 'chatbot', 'kunlun'] }],
      {
        slug: 'grok', name: 'Grok', label: 'G',
        desc: 'AI assistant from xAI with real-time access to X.',
        descZh: 'xAI 推出的 AI 助手，接入 X 实时信息。',
        url: 'https://grok.com/', tags: ['ai', 'chatbot', 'xai'], pricing: 'freemium'
      },
      {
        slug: 'mistral', name: 'Mistral', label: 'M',
        desc: 'Open-weight AI models and Le Chat assistant from France.',
        descZh: '法国团队打造的开源权重模型与 Le Chat 助手。',
        url: 'https://mistral.ai/', tags: ['ai', 'llm', 'open-source'], pricing: 'freemium'
      },
      {
        slug: 'cursor', name: 'Cursor', label: 'C',
        desc: 'AI-first code editor built for pair programming.',
        descZh: '面向 AI 结对编程的代码编辑器。',
        url: 'https://cursor.com/', tags: ['ai', 'coding', 'editor', 'ide'], pricing: 'freemium'
      },
      {
        slug: 'v0', name: 'v0', label: 'v0',
        desc: 'Generate UI components and full-stack apps from prompts.',
        descZh: '用自然语言生成 UI 组件与全栈应用。',
        url: 'https://v0.dev/', tags: ['ai', 'ui', 'frontend', 'generator'], pricing: 'freemium'
      },
      {
        slug: 'bolt', name: 'Bolt', label: 'B',
        desc: 'Prompt, run and deploy full-stack web apps in the browser.',
        descZh: '在浏览器中生成、运行并部署全栈 Web 应用。',
        url: 'https://bolt.new/', tags: ['ai', 'coding', 'fullstack'], pricing: 'freemium'
      },
      {
        slug: 'lovable', name: 'Lovable', label: 'L',
        desc: 'Build full-stack apps by chatting with AI.',
        descZh: '通过对话构建全栈应用。',
        url: 'https://lovable.dev/', tags: ['ai', 'app-builder', 'nocode'], pricing: 'freemium'
      },
      {
        slug: 'comfyui', name: 'ComfyUI', label: 'C',
        desc: 'Node-based interface for Stable Diffusion and image workflows.',
        descZh: '节点式生成图像工作流工具。',
        url: 'https://www.comfy.org/', tags: ['ai', 'image', 'stable-diffusion', 'workflow'], pricing: 'free'
      },
      {
        slug: 'ollama', name: 'Ollama', label: 'O',
        desc: 'Run open-source LLMs locally on your own machine.',
        descZh: '在本机离线运行开源大模型。',
        url: 'https://ollama.com/', tags: ['ai', 'local', 'llm', 'offline'], pricing: 'free'
      },
      {
        slug: 'google-ai-studio', name: 'Google AI Studio', label: 'AI',
        desc: 'Prototype with Gemini models and get an API key.',
        descZh: '使用 Gemini 模型快速原型开发并获取 API Key。',
        url: 'https://aistudio.google.com/', tags: ['ai', 'gemini', 'api', 'google'], pricing: 'freemium'
      },
      {
        slug: 'notebooklm', name: 'NotebookLM', label: 'N',
        desc: 'AI notebook that grounds answers in your own sources.',
        descZh: '基于你自己的资料进行问答与整理的 AI 笔记。',
        url: 'https://notebooklm.google.com/', tags: ['ai', 'notes', 'research', 'google'], pricing: 'freemium'
      }
    ]
  },
  {
    slug: 'dev-tools',
    key: 'cat_dev_tools',
    name: '开发工具',
    icon: 'code',
    sites: [
      ['GitHub', { slug: 'github', tags: ['code', 'git', 'open-source', 'hosting'] }],
      ['MDN Web Docs', { tags: ['docs', 'web', 'reference', 'javascript', 'css'] }],
      ['Stack Overflow', { tags: ['qa', 'community', 'programming'] }],
      ['Can I Use', { tags: ['compatibility', 'browser', 'css', 'html'] }],
      ['Regex101', { tags: ['regex', 'tester', 'regexp'] }],
      ['CodePen', { tags: ['frontend', 'playground', 'snippets'] }],
      ['CPAN', { tags: ['perl', 'modules', 'package'] }],
      ['AWS', { pricing: 'paid', tags: ['cloud', 'hosting', 'infrastructure'] }],
      ['Google Cloud', { pricing: 'paid', tags: ['cloud', 'hosting', 'infrastructure'] }],
      ['Microsoft Azure', { pricing: 'paid', tags: ['cloud', 'hosting', 'infrastructure'] }],
      ['DigitalOcean', { pricing: 'paid', tags: ['cloud', 'vps', 'hosting'] }],
      ['Vercel', { pricing: 'freemium', tags: ['deploy', 'frontend', 'hosting', 'serverless'] }],
      ['阿里云', { pricing: 'freemium', tags: ['cloud', 'china', 'hosting'] }],
      ['腾讯云', { pricing: 'freemium', tags: ['cloud', 'china', 'hosting'] }],
      ['华为云', { pricing: 'freemium', tags: ['cloud', 'china', 'hosting'] }],
      ['wappalyzer', { name: 'Wappalyzer', pricing: 'freemium', tags: ['extension', 'tech-stack', 'detect'] }],
      ['sizzy', { name: 'Sizzy', pricing: 'freemium', tags: ['extension', 'responsive', 'browser'] }],
      ['csspeeper', { name: 'CSS Peeper', pricing: 'freemium', tags: ['extension', 'css', 'inspect'] }],
      ['在线工具助手', {
        name: 'Tool.lu', key: 'site_online_tools', mono: true, label: 'TL', pricing: 'freemium',
        desc: 'Online toolbox for developers and designers.', descZh: '面向开发与设计的在线工具箱。',
        tags: ['tools', 'online', 'converter']
      }],
      {
        slug: 'devdocs', name: 'DevDocs', label: 'DD',
        desc: 'Fast, offline-capable API docs for hundreds of libraries.',
        descZh: '聚合数百种库、支持离线的 API 文档。',
        url: 'https://devdocs.io/', tags: ['docs', 'api', 'reference', 'offline'], pricing: 'free'
      },
      {
        slug: 'npm', name: 'npm', label: 'npm',
        desc: 'The JavaScript package registry and discovery hub.',
        descZh: 'JavaScript 包注册与检索平台。',
        url: 'https://www.npmjs.com/', tags: ['javascript', 'packages', 'registry', 'node'], pricing: 'free'
      },
      {
        slug: 'docker-hub', name: 'Docker Hub', label: 'D',
        desc: 'Container image registry for Docker.',
        descZh: 'Docker 容器镜像仓库。',
        url: 'https://hub.docker.com/', tags: ['docker', 'containers', 'images', 'devops'], pricing: 'freemium'
      },
      {
        slug: 'postman', name: 'Postman', label: 'P',
        desc: 'API client and collaboration platform.',
        descZh: 'API 调试与协作平台。',
        url: 'https://www.postman.com/', tags: ['api', 'http', 'testing', 'rest'], pricing: 'freemium'
      },
      {
        slug: 'cloudflare', name: 'Cloudflare', label: 'CF',
        desc: 'CDN, DNS, edge platform and Workers.',
        descZh: 'CDN、DNS、边缘计算与 Workers 平台。',
        url: 'https://www.cloudflare.com/', tags: ['cdn', 'dns', 'edge', 'hosting', 'security'], pricing: 'freemium'
      },
      {
        slug: 'netlify', name: 'Netlify', label: 'N',
        desc: 'Deploy static sites and frontend apps straight from git.',
        descZh: '通过 Git 部署静态站点与前端应用。',
        url: 'https://www.netlify.com/', tags: ['deploy', 'static', 'hosting', 'frontend'], pricing: 'freemium'
      },
      {
        slug: 'railway', name: 'Railway', label: 'R',
        desc: 'Deploy apps and databases from a git repository.',
        descZh: '从代码仓库一键部署应用与数据库。',
        url: 'https://railway.com/', tags: ['deploy', 'paas', 'database', 'hosting'], pricing: 'freemium'
      },
      {
        slug: 'supabase', name: 'Supabase', label: 'S',
        desc: 'Open-source Postgres backend with auth, storage and edge functions.',
        descZh: '开源 Postgres 后端，集成认证、存储与边缘函数。',
        url: 'https://supabase.com/', tags: ['database', 'postgres', 'backend', 'auth', 'open-source'], pricing: 'freemium'
      },
      {
        slug: 'codesandbox', name: 'CodeSandbox', label: 'CS',
        desc: 'Online IDE for rapid web development.',
        descZh: '在线 IDE，适合快速开发 Web 应用。',
        url: 'https://codesandbox.io/', tags: ['ide', 'online', 'playground', 'frontend'], pricing: 'freemium'
      },
      {
        slug: 'stackblitz', name: 'StackBlitz', label: 'SB',
        desc: 'Instant full-stack development environments in the browser.',
        descZh: '浏览器里的即时全栈开发环境。',
        url: 'https://stackblitz.com/', tags: ['ide', 'online', 'playground', 'node'], pricing: 'freemium'
      },
      {
        slug: 'replit', name: 'Replit', label: 'R',
        desc: 'Cloud IDE with hosting and AI coding.',
        descZh: '云端 IDE，支持托管与 AI 编程。',
        url: 'https://replit.com/', tags: ['ide', 'cloud', 'hosting', 'ai'], pricing: 'freemium'
      },
      {
        slug: 'refined-github', name: 'Refined GitHub', label: 'RG',
        desc: 'Browser extension that adds useful features to GitHub.',
        descZh: '为 GitHub 增加实用功能的浏览器扩展。',
        url: 'https://github.com/refined-github/refined-github', slug: 'refined-github', tags: ['extension', 'github', 'productivity'], pricing: 'free'
      },
      {
        slug: 'ublock-origin', name: 'uBlock Origin', label: 'uB',
        desc: 'Efficient, wide-spectrum content blocker for browsers.',
        descZh: '高效的开源广告与内容拦截扩展。',
        url: 'https://ublockorigin.com/', tags: ['extension', 'privacy', 'adblock'], pricing: 'free'
      },
      {
        slug: 'dark-reader', name: 'Dark Reader', label: 'DR',
        desc: 'Dark mode for every website in your browser.',
        descZh: '为任意网站启用深色模式的浏览器扩展。',
        url: 'https://darkreader.org/', tags: ['extension', 'dark-mode', 'accessibility'], pricing: 'free'
      }
    ]
  },
  {
    slug: 'design-tools',
    key: 'cat_design_tools',
    name: '设计与创意',
    icon: 'palette',
    sites: [
      ['figma', { name: 'Figma', key: '', slug: 'figma', pricing: 'freemium', tags: ['ui', 'design', 'prototyping', 'collaboration'] }],
      ['Sketch', { url: 'https://www.sketch.com/', pricing: 'paid', tags: ['ui', 'design', 'macos'] }],
      {
        slug: 'framer', name: 'Framer', icon: 'assets/images/logos/framer.png',
        desc: 'Design and publish interactive websites visually.', descZh: '可视化设计与发布交互式网站。',
        url: 'https://www.framer.com/', tags: ['website', 'design', 'no-code', 'prototyping'], pricing: 'freemium'
      },
      ['Blender', { pricing: 'free', tags: ['3d', 'modeling', 'animation', 'open-source'] }],
      ['photoshop', {
        name: 'Adobe Photoshop', key: '', slug: 'photoshop', pricing: 'paid',
        url: 'https://www.adobe.com/products/photoshop.html', tags: ['photo', 'editing', 'raster']
      }],
      ['Illustrator', {
        name: 'Adobe Illustrator', slug: 'illustrator', pricing: 'paid',
        url: 'https://www.adobe.com/products/illustrator.html', tags: ['vector', 'illustration', 'design']
      }],
      ['indesign', {
        name: 'Adobe InDesign', key: '', slug: 'indesign', pricing: 'paid',
        url: 'https://www.adobe.com/products/indesign.html', tags: ['layout', 'print', 'publishing']
      }],
      ['Affinity Designer', { pricing: 'paid', tags: ['vector', 'design', 'illustration'] }],
      ['Cinema 4D', { pricing: 'paid', tags: ['3d', 'motion', 'animation'] }],
      ['3ds Max', { pricing: 'paid', tags: ['3d', 'modeling', 'rendering'] }],
      {
        slug: 'canva', name: 'Canva', label: 'C',
        desc: 'Browser-based graphic design for decks, social posts and more.',
        descZh: '浏览器里的平面设计工具，模板丰富。',
        url: 'https://www.canva.com/', tags: ['design', 'templates', 'graphics', 'presentation'], pricing: 'freemium'
      },
      {
        slug: 'miro', name: 'Miro', label: 'M',
        desc: 'Collaborative visual whiteboard for teams.',
        descZh: '团队协作白板。',
        url: 'https://miro.com/', tags: ['whiteboard', 'collaboration', 'diagram'], pricing: 'freemium'
      },
      {
        slug: 'penpot', name: 'Penpot', label: 'P',
        desc: 'Open-source design tool for design and code collaboration.',
        descZh: '开源的设计与代码协作工具。',
        url: 'https://penpot.app/', tags: ['ui', 'design', 'open-source', 'prototyping'], pricing: 'free'
      },
      {
        slug: 'excalidraw', name: 'Excalidraw', label: 'E',
        desc: 'Hand-drawn style whiteboard for quick diagrams.',
        descZh: '手绘风格在线白板，快速画流程图。',
        url: 'https://excalidraw.com/', tags: ['diagram', 'whiteboard', 'sketch'], pricing: 'free'
      },
      ['khroma', { name: 'Khroma', tags: ['color', 'ai', 'palette'] }],
      ['uigradients', { name: 'uiGradients', tags: ['gradient', 'color', 'css'] }],
      ['webgradients', { name: 'WebGradients', tags: ['gradient', 'color', 'css'] }],
      ['grabient', { name: 'Grabient', tags: ['gradient', 'color', 'generator'] }],
      ['flatuicolors', { name: 'Flat UI Colors', tags: ['color', 'palette', 'flat'] }],
      ['flatuicolorpicker', { name: 'Flat UI Color Picker', tags: ['color', 'palette'] }],
      ['coolors', { name: 'Coolors', tags: ['color', 'palette', 'generator'] }],
      ['colorhunt', { name: 'Color Hunt', tags: ['color', 'palette', 'inspiration'] }],
      ['Adobe Color CC', {
        name: 'Adobe Color', url: 'https://color.adobe.com/create/color-wheel',
        tags: ['color', 'palette', 'adobe']
      }],
      ['klart', { name: 'Klart', tags: ['color', 'palette', 'inspiration'] }],
      {
        slug: 'realtime-colors', name: 'Realtime Colors', label: 'RC',
        desc: 'Preview color palettes and fonts on a live website layout.',
        descZh: '在真实页面布局上实时预览配色与字体。',
        url: 'https://realtimecolors.com/', tags: ['color', 'palette', 'fonts', 'preview'], pricing: 'free'
      },
      {
        slug: 'happy-hues', name: 'Happy Hues', label: 'HH',
        desc: 'Curated color palettes shown in real contexts.',
        descZh: '在真实场景中展示的精选配色方案。',
        url: 'https://www.happyhues.co/', tags: ['color', 'palette', 'inspiration'], pricing: 'free'
      },
      ['tinypng', { name: 'TinyPNG', tags: ['image', 'compress', 'png', 'webp'], pricing: 'freemium' }],
      ['ezgif', { name: 'ezgif', tags: ['gif', 'image', 'video', 'convert'], pricing: 'free' }],
      {
        slug: 'squoosh', name: 'Squoosh', label: 'S',
        desc: 'Compress and compare images right in the browser.',
        descZh: '在浏览器本地压缩并对比图片。',
        url: 'https://squoosh.app/', tags: ['image', 'compress', 'webp', 'local'], pricing: 'free'
      },
      {
        slug: 'svgomg', name: 'SVGOMG', icon: 'assets/images/logos/svgomg.png',
        desc: 'Optimize and compress SVG files in the browser.',
        descZh: '在线优化压缩 SVG 文件。',
        url: 'https://jakearchibald.github.io/svgomg/', tags: ['svg', 'optimize', 'compress'], pricing: 'free'
      },
      {
        slug: 'remove-bg', name: 'remove.bg', label: 'r',
        desc: 'Remove image backgrounds automatically.',
        descZh: '自动去除图片背景。',
        url: 'https://www.remove.bg/', tags: ['image', 'background', 'cutout'], pricing: 'freemium'
      },
      ['Material Design', {
        name: 'Material Design 3', url: 'https://m3.material.io/', tags: ['guidelines', 'google', 'design-system']
      }],
      ['Human Interface Guidelines', {
        name: 'Apple HIG', url: 'https://developer.apple.com/design/human-interface-guidelines/',
        tags: ['guidelines', 'apple', 'ios', 'design-system']
      }],
      ['Awesome design systems', {
        name: 'Awesome Design Systems', slug: 'awesome-design-systems', tags: ['guidelines', 'design-system', 'curated', 'github']
      }]
    ]
  }
];