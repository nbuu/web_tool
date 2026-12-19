// 分类 7-10：生物信息 / 影音娱乐 / 社区与资讯 / 生活与常用
export default [
  {
    slug: 'bioinfo',
    key: 'cat_bioinfo',
    name: '生物信息',
    icon: 'dna',
    sites: [
      ['NCBI', { tags: ['bioinformatics', 'genomics', 'database', 'pubmed'], pricing: 'free' }],
      ['Bioconda', { tags: ['bioinformatics', 'conda', 'packages'], pricing: 'free' }],
      ['R Project', { pricing: 'free', tags: ['statistics', 'language', 'r'] }],
      ['Bioconductor', { pricing: 'free', tags: ['bioinformatics', 'r', 'packages', 'genomics'] }],
      ['Gitter Galaxy', {
        name: 'Galaxy Project', key: '', slug: 'galaxy-project', mono: true, label: 'GX',
        desc: 'Open web platform for accessible bioinformatics analysis.', descZh: '开放易用的在线生物信息分析平台。',
        url: 'https://galaxyproject.org/', tags: ['bioinformatics', 'workflow', 'analysis', 'open-source'], pricing: 'free'
      }],
      {
        slug: 'pubmed', name: 'PubMed', label: 'PM',
        desc: 'Biomedical literature citations and abstracts.', descZh: '生物医学文献检索与摘要数据库。',
        url: 'https://pubmed.ncbi.nlm.nih.gov/', tags: ['bioinformatics', 'papers', 'literature', 'medicine'], pricing: 'free'
      },
      {
        slug: 'uniprot', name: 'UniProt', label: 'UP',
        desc: 'Comprehensive protein sequence and function database.', descZh: '蛋白质序列与功能综合数据库。',
        url: 'https://www.uniprot.org/', tags: ['bioinformatics', 'protein', 'database'], pricing: 'free'
      },
      {
        slug: 'rcsb-pdb', name: 'RCSB PDB', label: 'PDB',
        desc: 'Protein Data Bank: 3D structures of biological molecules.', descZh: '蛋白质数据库，收录生物大分子三维结构。',
        url: 'https://www.rcsb.org/', tags: ['bioinformatics', 'protein', 'structure', 'database'], pricing: 'free'
      },
      {
        slug: 'ensembl', name: 'Ensembl', label: 'En',
        desc: 'Genome browser and annotation database.', descZh: '基因组浏览器与注释数据库。',
        url: 'https://www.ensembl.org/', tags: ['bioinformatics', 'genomics', 'genome', 'database'], pricing: 'free'
      },
      {
        slug: 'ucsc-genome-browser', name: 'UCSC Genome Browser', label: 'UC',
        desc: 'Interactive genome browser from UCSC.', descZh: 'UCSC 提供的交互式基因组浏览器。',
        url: 'https://genome.ucsc.edu/', tags: ['bioinformatics', 'genomics', 'genome', 'browser'], pricing: 'free'
      },
      {
        slug: 'kegg', name: 'KEGG', label: 'K',
        desc: 'Pathway, gene and metabolite databases.', descZh: '代谢通路、基因与化合物数据库。',
        url: 'https://www.genome.jp/kegg/', tags: ['bioinformatics', 'pathway', 'metabolism', 'database'], pricing: 'free'
      },
      {
        slug: 'alphafold-db', name: 'AlphaFold DB', label: 'AF',
        desc: 'AI-predicted protein structures from DeepMind and EMBL-EBI.', descZh: 'DeepMind 与 EMBL-EBI 的 AI 蛋白质结构预测库。',
        url: 'https://alphafold.ebi.ac.uk/', tags: ['bioinformatics', 'protein', 'ai', 'structure'], pricing: 'free'
      },
      {
        slug: 'biorender', name: 'BioRender', label: 'BR',
        desc: 'Scientific illustration and figure creation tool.', descZh: '科研插画与示意图绘制工具。',
        url: 'https://www.biorender.com/', tags: ['bioinformatics', 'figures', 'illustration', 'science'], pricing: 'freemium'
      },
      {
        slug: 'benchling', name: 'Benchling', label: 'B',
        desc: 'Electronic lab notebook and R&D cloud for life sciences.', descZh: '生命科学领域的电子实验记录与研发云平台。',
        url: 'https://www.benchling.com/', tags: ['bioinformatics', 'eln', 'molecular-biology', 'rnd'], pricing: 'freemium'
      },
      {
        slug: 'addgene', name: 'Addgene', label: 'A',
        desc: 'Nonprofit plasmid repository for sharing DNA reagents.', descZh: '非营利质粒库，共享 DNA 试剂。',
        url: 'https://www.addgene.org/', tags: ['bioinformatics', 'plasmids', 'repository', 'biology'], pricing: 'free'
      },
      {
        slug: 'embl-ebi', name: 'EMBL-EBI', label: 'EB',
        desc: 'European Bioinformatics Institute data resources and tools.', descZh: '欧洲生物信息研究所的数据资源与工具。',
        url: 'https://www.ebi.ac.uk/', tags: ['bioinformatics', 'data', 'research', 'database'], pricing: 'free'
      }
    ]
  },
  {
    slug: 'media',
    key: 'cat_media',
    name: '影音娱乐',
    icon: 'play',
    sites: [
      ['YouTube', { tags: ['video', 'streaming', 'google'] }],
      ['Netflix', { pricing: 'paid', tags: ['movies', 'tv', 'streaming'] }],
      ['Spotify', { pricing: 'freemium', tags: ['music', 'podcast', 'streaming'] }],
      ['Twitch', { tags: ['live', 'streaming', 'gaming'] }],
      ['Vimeo', { pricing: 'freemium', tags: ['video', 'hosting', 'creators'] }],
      ['Steam', { tags: ['games', 'store', 'pc'] }],
      ['Epic Games', { tags: ['games', 'store', 'fortnite'] }],
      ['GOG', { tags: ['games', 'store', 'drm-free'] }],
      ['itch.io', { tags: ['games', 'indie', 'store'] }],
      ['Roblox', { tags: ['games', 'platform', 'ugc'] }],
      ['哔哩哔哩', { pricing: 'freemium', tags: ['china', 'video', 'danmaku', 'anime'] }],
      ['腾讯视频', { pricing: 'freemium', tags: ['china', 'video', 'streaming'] }],
      ['优酷', { pricing: 'freemium', tags: ['china', 'video', 'streaming'] }],
      ['爱奇艺', { pricing: 'freemium', tags: ['china', 'video', 'streaming'] }],
      ['QQ 音乐', { pricing: 'freemium', tags: ['china', 'music', 'streaming'] }],
      ['网易云音乐', { pricing: 'freemium', tags: ['china', 'music', 'streaming'] }],
      {
        slug: 'imdb', name: 'IMDb', label: 'IMDb',
        desc: 'Movie, TV and celebrity database with ratings.', descZh: '电影、剧集与影人资料及评分库。',
        url: 'https://www.imdb.com/', tags: ['movies', 'tv', 'database', 'ratings'], pricing: 'free'
      },
      {
        slug: 'letterboxd', name: 'Letterboxd', label: 'L',
        desc: 'Social catalog for film lovers and reviews.', descZh: '影迷的观影记录与影评社区。',
        url: 'https://letterboxd.com/', tags: ['movies', 'reviews', 'community', 'film'], pricing: 'freemium'
      },
      {
        slug: 'soundcloud', name: 'SoundCloud', label: 'SC',
        desc: 'Discover and share independent music and audio.', descZh: '发现与分享独立音乐和音频。',
        url: 'https://soundcloud.com/', tags: ['music', 'audio', 'artists'], pricing: 'freemium'
      },
      {
        slug: 'bandcamp', name: 'Bandcamp', label: 'B',
        desc: 'Buy music directly from artists and labels.', descZh: '直接向音乐人和厂牌购买音乐。',
        url: 'https://bandcamp.com/', tags: ['music', 'indie', 'store'], pricing: 'freemium'
      },
      {
        slug: 'prime-video', name: 'Prime Video', label: 'PV',
        desc: 'Amazon streaming service for movies and series.', descZh: '亚马逊影视流媒体服务。',
        url: 'https://www.primevideo.com/', tags: ['movies', 'tv', 'streaming'], pricing: 'paid'
      },
      {
        slug: 'disney-plus', name: 'Disney+', label: 'D+',
        desc: 'Streaming home of Disney, Pixar, Marvel and Star Wars.', descZh: '迪士尼、皮克斯、漫威与星战流媒体。',
        url: 'https://www.disneyplus.com/', tags: ['movies', 'tv', 'streaming'], pricing: 'paid'
      }
    ]
  },
  {
    slug: 'community',
    key: 'cat_community',
    name: '社区与资讯',
    icon: 'chat',
    sites: [
      ['Reddit', { tags: ['community', 'forum', 'news'] }],
      ['Hacker News', { tags: ['tech', 'news', 'startups', 'ycombinator'] }],
      ['Lobste.rs', { tags: ['tech', 'news', 'programming'] }],
      ['Dev.to', { tags: ['developers', 'blogging', 'community'] }],
      ['Medium', { pricing: 'freemium', tags: ['blogging', 'articles', 'reading'] }],
      ['V2EX', { tags: ['china', 'community', 'developers'] }],
      ['知乎', { pricing: 'freemium', tags: ['china', 'qa', 'community'] }],
      ['百度贴吧', { tags: ['china', 'forum', 'community'] }],
      ['开源中国', { tags: ['china', 'open-source', 'developers'] }],
      ['阮一峰的网络日志', { tags: ['china', 'blog', 'technology', 'weekly'] }],
      ['酷壳', { tags: ['china', 'blog', 'programming'] }],
      ['BBC', { tags: ['news', 'world', 'uk'] }],
      ['The Verge', { tags: ['tech', 'news', 'reviews'] }],
      {
        slug: 'x', name: 'X (Twitter)', label: 'X',
        desc: 'Real-time social network and news feed.', descZh: '实时社交网络与资讯流。',
        url: 'https://x.com/', tags: ['social', 'news', 'microblog'], pricing: 'free'
      },
      {
        slug: 'linkedin', name: 'LinkedIn', label: 'in',
        desc: 'Professional network for jobs, hiring and industry news.', descZh: '职业社交网络，求职招聘与行业动态。',
        url: 'https://www.linkedin.com/', tags: ['jobs', 'career', 'network', 'social'], pricing: 'freemium'
      },
      {
        slug: 'product-hunt', name: 'Product Hunt', icon: 'assets/images/logos/producthunt.png',
        desc: 'Daily leaderboard of new tech products.', descZh: '每日新科技产品发布与发现社区。',
        url: 'https://www.producthunt.com/', tags: ['products', 'startups', 'launch', 'community'], pricing: 'free'
      },
      {
        slug: 'indie-hackers', name: 'Indie Hackers', label: 'IH',
        desc: 'Community of founders building profitable businesses.', descZh: '独立开发者与创业者社区。',
        url: 'https://www.indiehackers.com/', tags: ['startups', 'founders', 'community', 'business'], pricing: 'free'
      },
      {
        slug: 'discord', name: 'Discord', label: 'D',
        desc: 'Voice, video and text chat for communities.', descZh: '面向社区的语音、视频与文字聊天平台。',
        url: 'https://discord.com/', tags: ['chat', 'community', 'voice', 'gaming'], pricing: 'freemium'
      },
      {
        slug: 'bluesky', name: 'Bluesky', label: 'BS',
        desc: 'Open social network built on the AT Protocol.', descZh: '基于 AT 协议的开放社交网络。',
        url: 'https://bsky.app/', tags: ['social', 'microblog', 'open-source'], pricing: 'free'
      },
      {
        slug: 'quora', name: 'Quora', label: 'Q',
        desc: 'Q&A platform where people share knowledge.', descZh: '知识问答与经验分享社区。',
        url: 'https://www.quora.com/', tags: ['qa', 'knowledge', 'community'], pricing: 'freemium'
      }
    ]
  },
  {
    slug: 'utilities',
    key: 'cat_utilities',
    name: '生活与常用',
    icon: 'compass',
    sites: [
      ['Google', { tags: ['search', 'engine', 'google'] }],
      ['Bing', { tags: ['search', 'engine', 'microsoft'] }],
      ['DuckDuckGo', { tags: ['search', 'privacy', 'engine'] }],
      ['Yahoo', { tags: ['portal', 'news', 'search'] }],
      ['Gmail', { tags: ['email', 'google', 'mail'] }],
      {
        slug: 'taobao', name: '淘宝', key: 'site_taobao', label: '淘',
        desc: "China's largest online shopping marketplace.", descZh: '中国最大的综合网购平台。',
        url: 'https://www.taobao.com/', tags: ['china', 'shopping', 'ecommerce'], pricing: 'free'
      },
      {
        slug: 'jd', name: '京东', key: 'site_jd', label: '京',
        desc: 'Chinese e-commerce giant known for fast delivery.', descZh: '以快速物流著称的综合电商平台。',
        url: 'https://www.jd.com/', tags: ['china', 'shopping', 'ecommerce'], pricing: 'free'
      },
      ['goqr', { name: 'QR Code Generator', tags: ['qr', 'generator', 'utility'] }],
      ['房贷计算器', { icon: 'mono', label: '¥', mono: true, tags: ['china', 'calculator', 'finance', 'mortgage'] }],
      {
        slug: 'google-maps', name: 'Google Maps', label: 'GM',
        desc: 'Maps, navigation, local search and Street View.', descZh: '地图、导航、本地搜索与街景。',
        url: 'https://www.google.com/maps', tags: ['maps', 'navigation', 'travel', 'google'], pricing: 'free'
      },
      {
        slug: 'openstreetmap', name: 'OpenStreetMap', label: 'OSM',
        desc: 'The free, editable map of the whole world.', descZh: '免费开放、人人可编辑的世界地图。',
        url: 'https://www.openstreetmap.org/', tags: ['maps', 'open-source', 'navigation', 'data'], pricing: 'free'
      },
      {
        slug: 'amazon', name: 'Amazon', label: 'a',
        desc: 'Global online store for almost everything.', descZh: '全球综合在线购物平台。',
        url: 'https://www.amazon.com/', tags: ['shopping', 'ecommerce', 'store'], pricing: 'free'
      },
      {
        slug: 'ebay', name: 'eBay', label: 'e',
        desc: 'Online marketplace for new and used goods.', descZh: '新品与二手商品在线交易市场。',
        url: 'https://www.ebay.com/', tags: ['shopping', 'marketplace', 'auction'], pricing: 'free'
      },
      {
        slug: 'airbnb', name: 'Airbnb', label: 'A',
        desc: 'Book unique homes and experiences worldwide.', descZh: '全球民宿与特色住宿预订。',
        url: 'https://www.airbnb.com/', tags: ['travel', 'stay', 'booking'], pricing: 'free'
      },
      {
        slug: 'booking', name: 'Booking.com', label: 'B.',
        desc: 'Hotels, apartments and flights worldwide.', descZh: '全球酒店、公寓与机票预订。',
        url: 'https://www.booking.com/', tags: ['travel', 'hotel', 'booking'], pricing: 'free'
      },
      {
        slug: 'paypal', name: 'PayPal', label: 'PP',
        desc: 'Online payments and money transfers.', descZh: '在线支付与跨境转账。',
        url: 'https://www.paypal.com/', tags: ['payment', 'finance', 'wallet'], pricing: 'free'
      },
      {
        slug: 'wise', name: 'Wise', label: 'W',
        desc: 'Low-cost international money transfers.', descZh: '低成本的跨境汇款与多币种账户。',
        url: 'https://wise.com/', tags: ['finance', 'transfer', 'currency', 'banking'], pricing: 'free'
      },
      {
        slug: 'brave-search', name: 'Brave Search', label: 'BS',
        desc: 'Independent, privacy-first search engine.', descZh: '独立、注重隐私的搜索引擎。',
        url: 'https://search.brave.com/', tags: ['search', 'privacy', 'engine'], pricing: 'free'
      },
      {
        slug: 'wolframalpha', name: 'WolframAlpha', label: 'Wα',
        desc: 'Computational answers for math, science and data.', descZh: '数学、科学与数据的计算型问答引擎。',
        url: 'https://www.wolframalpha.com/', tags: ['calculator', 'math', 'knowledge', 'ai'], pricing: 'freemium'
      },
      {
        slug: 'internet-archive', name: 'Internet Archive', label: 'IA',
        desc: 'Digital library and Wayback Machine snapshots of the web.', descZh: '数字图书馆与 Wayback Machine 网页存档。',
        url: 'https://archive.org/', tags: ['archive', 'library', 'wayback', 'preservation'], pricing: 'free'
      }
    ]
  }
];