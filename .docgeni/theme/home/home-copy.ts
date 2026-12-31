export interface HomeTaskCopy {
    title: string;
    tag: string;
    meta: string;
    avatar: string;
}

export interface HomeFeatureCopy {
    title: string;
    description: string;
}

export interface HomeStepCopy {
    title: string;
    before: string;
    code?: string;
    after?: string;
}

export interface HomeCopy {
    metaTitle: string;
    metaDescription: string;
    hero: {
        badge: string;
        license: string;
        titleLine1: string;
        titleLine2a: string;
        titleLine2b: string;
        desc: (count: number) => string;
        ctaPrimary: string;
        ctaSecondary: string;
        copyLabel: string;
        copyAria: string;
        statsLabels: [string, string, string, string];
    };
    mock: {
        breadcrumb: string;
        notifyAria: string;
        eyebrow: string;
        heading: string;
        status: string;
        progressLabel: (done: number, total: number) => string;
        markDone: string;
        markUndone: string;
        autoFlow: string;
        newTask: string;
        ratingLabel: string;
        themeTitle: string;
        themeDesc: string;
    };
    tasks: HomeTaskCopy[];
    showcase: {
        eyebrow: string;
        title: string;
        subtitle: string;
        viewDocs: string;
        button: {
            title: string;
            description: string;
            create: string;
            detail: string;
            learnMore: string;
            loadingText: string;
            load: string;
        };
        tagAvatar: {
            title: string;
            description: string;
            tags: string[];
            notifyAria: string;
        };
        switchRate: {
            title: string;
            description: string;
            autoFlow: string;
            notify: string;
            rating: string;
        };
        progressAlert: {
            title: string;
            description: string;
            progress: string;
            decrease: string;
            increase: string;
            alert: string;
            trigger: string;
        };
    };
    categories: {
        eyebrow: string;
        title: string;
        desc: string;
        all: string;
        countSuffix: string;
        explore: (title: string) => string;
        descriptions: Record<string, string>;
    };
    features: {
        eyebrow: string;
        title: string;
        subtitle: string;
        items: HomeFeatureCopy[];
    };
    quickstart: {
        eyebrow: string;
        title: string;
        description: string;
        steps: HomeStepCopy[];
        readGuide: string;
        themeCustomize: string;
        copyCodeAria: string;
        codeTabs: [string, string, string];
    };
    cta: {
        eyebrow: string;
        title: string;
        desc: string;
        primary: string;
        github: string;
    };
    messages: {
        task: string;
        button: string;
        info: string;
    };
}

const ZH_CN: HomeCopy = {
    metaTitle: 'TETHYS - 开箱即用的企业级 Angular 组件库',
    metaDescription:
        'TETHYS 开箱即用的企业级 Angular 组件库，提供丰富的组件、完整 TypeScript 类型与同步 Angular 升级能力。',
    hero: {
        badge: 'TETHYS · Angular 22 已就绪',
        license: '开源 · MIT',
        titleLine1: '开箱即用的',
        titleLine2a: '企业级 Angular',
        titleLine2b: '组件库',
        desc: count =>
            `TETHYS 提供 ${count}+ 高质量组件与完整 TypeScript 类型，覆盖企业级应用全场景，已支撑 Worktile、PingCode 等大型 SaaS 产品稳定运行。`,
        ctaPrimary: '快速上手',
        ctaSecondary: '浏览组件',
        copyLabel: '复制',
        copyAria: '复制安装命令',
        statsLabels: ['高质量组件', 'TypeScript', '语言国际化', 'CDK 模块']
    },
    mock: {
        breadcrumb: '工作项看板',
        notifyAria: '通知',
        eyebrow: 'SPRINT 24 · 官网改版',
        heading: '迭代进度',
        status: '进行中',
        progressLabel: (done, total) => `已完成 ${done}/${total} 项工作项`,
        markDone: '标记为已完成',
        markUndone: '标记为未完成',
        autoFlow: '自动流转',
        newTask: '新建任务',
        ratingLabel: '开发者体验评分',
        themeTitle: 'Tethys Design',
        themeDesc: '主题可定制 · 深浅色自适应'
    },
    tasks: [
        { title: '梳理「工作项看板」交互规范', tag: '产品', meta: '今天 10:24', avatar: '林晓' },
        { title: '实现高级筛选与视图切换', tag: '前端', meta: '今天 09:15', avatar: '陈墨' },
        { title: '接入权限校验与操作日志', tag: '后端', meta: '昨天 18:40', avatar: '王川' },
        { title: '补充组件单元测试与文档', tag: '质量', meta: '昨天 16:02', avatar: '苏禾' }
    ],
    showcase: {
        eyebrow: 'LIVE PLAYGROUND',
        title: '组件能力，触手可及',
        subtitle: '下面每一个交互都来自真实的 TETHYS 组件，点击试试看。',
        viewDocs: '查看文档',
        button: {
            title: 'Button 按钮',
            description: '填充、线框、文字与加载态，一致的交互反馈',
            create: '创建任务',
            detail: '查看详情',
            learnMore: '了解更多',
            loadingText: '加载中...',
            load: '点击加载'
        },
        tagAvatar: {
            title: 'Tag & Avatar 标签头像',
            description: '语义化标签、头像组与徽标，信息层次一目了然',
            tags: ['进行中', '已完成', '待评审', '已阻塞', '草稿'],
            notifyAria: '通知'
        },
        switchRate: {
            title: 'Switch & Rate 表单控件',
            description: '轻量交互控件，表单场景开箱即用',
            autoFlow: '工作项自动流转',
            notify: '消息通知',
            rating: '组件体验评分'
        },
        progressAlert: {
            title: 'Progress & Alert 反馈提示',
            description: '清晰的进度表达与操作反馈，让状态始终可见',
            progress: '项目进度',
            decrease: '减少',
            increase: '增加',
            alert: '发布成功！新版本已部署到生产环境。',
            trigger: '触发一条消息'
        }
    },
    categories: {
        eyebrow: 'COMPONENT ECOSYSTEM',
        title: '覆盖企业级应用全场景',
        desc: '组件与 4 个 CDK 能力模块，从基础控件到复杂数据录入，一站配齐。',
        all: '全部组件',
        countSuffix: '个组件',
        explore: title => `探索${title}组件`,
        descriptions: {
            general: '基础控件与设计规范，构建一致的企业级交互语言',
            layout: '页面框架、栅格与间距，灵活组织每一块内容',
            nav: '清晰的导航结构与路径引导，让信息触手可及',
            form: '覆盖复杂业务场景的数据录入与校验能力',
            display: '表格、树、进度等数据展示组件，高效呈现信息',
            feedback: '及时清晰的反馈提示，让每一次操作都有回应',
            other: '水印、复制、引导等实用工具，补齐细节体验'
        }
    },
    features: {
        eyebrow: 'WHY TETHYS',
        title: '为大型企业级应用而生',
        subtitle: '源自 Worktile 与 PingCode 多年 SaaS 研发实践，经过大规模业务验证。',
        items: [
            { title: '开箱即用', description: '一条 ng add ngx-tethys 命令完成模块、样式与图标初始化，几分钟内启动企业级项目。' },
            { title: '强大组件矩阵', description: '81 个组件与 4 个 CDK 能力模块，覆盖表格、表单、导航、反馈等企业级核心场景。' },
            { title: 'TypeScript 优先', description: '全量 TypeScript 构建，完整的类型定义与智能提示，让重构和协作更安心。' },
            { title: 'Tethys Design', description: '提炼自企业级产品的交互语言与视觉风格，支持 CSS 变量与深浅色主题定制。' },
            { title: '同步升级 Angular', description: '紧跟 Angular 大版本节奏，拥抱 standalone、signals 等最新生态能力。' },
            { title: '高质量保障', description: '完善的单元测试、文档与多语言支持，每个组件都经过真实业务长期打磨。' }
        ]
    },
    quickstart: {
        eyebrow: 'QUICK START',
        title: '三步接入，即刻开始',
        description: '无需复杂配置，使用 Angular CLI 就能把 TETHYS 添加到你的项目。',
        steps: [
            { title: '添加 TETHYS', before: '运行 ', code: 'ng add ngx-tethys', after: '，自动完成依赖安装与基础配置。' },
            { title: '引入所需模块', before: '按需导入组件模块，享受完整的 TypeScript 类型提示。' },
            { title: '开始构建', before: '使用 TETHYS 组件快速搭建一致、高效的企业级界面。' }
        ],
        readGuide: '阅读完整指南',
        themeCustomize: '主题定制',
        copyCodeAria: '复制代码',
        codeTabs: ['安装', '使用组件', '定制主题']
    },
    cta: {
        eyebrow: 'GET STARTED',
        title: '准备好构建下一个企业级应用了吗？',
        desc: '加入 TETHYS 生态，让 Angular 应用开发更高效、更一致。',
        primary: '快速上手',
        github: 'GitHub'
    },
    messages: {
        task: '已触发新建任务 · 这是 ThyMessage 的实时反馈',
        button: 'Button 点击成功，ThyMessage 实时反馈已送达',
        info: '这是一条 Info 消息 · 支持队列与自动关闭'
    }
};

const ZH_HANT: HomeCopy = {
    metaTitle: 'TETHYS - 開箱即用的企業級 Angular 元件庫',
    metaDescription: 'TETHYS 開箱即用的企業級 Angular 元件庫，提供豐富的元件、完整 TypeScript 型別與同步 Angular 升級能力。',
    hero: {
        badge: 'TETHYS · Angular 22 已就緒',
        license: '開源 · MIT',
        titleLine1: '開箱即用的',
        titleLine2a: '企業級 Angular',
        titleLine2b: '元件庫',
        desc: count =>
            `TETHYS 提供 ${count}+ 高品質元件與完整 TypeScript 型別，涵蓋企業級應用全場景，已支撐 Worktile、PingCode 等大型 SaaS 產品穩定運行。`,
        ctaPrimary: '快速上手',
        ctaSecondary: '瀏覽元件',
        copyLabel: '複製',
        copyAria: '複製安裝指令',
        statsLabels: ['高品質元件', 'TypeScript', '多語言國際化', 'CDK 模組']
    },
    mock: {
        breadcrumb: '工作項看板',
        notifyAria: '通知',
        eyebrow: 'SPRINT 24 · 官網改版',
        heading: '迭代進度',
        status: '進行中',
        progressLabel: (done, total) => `已完成 ${done}/${total} 項工作項`,
        markDone: '標記為已完成',
        markUndone: '標記為未完成',
        autoFlow: '自動流轉',
        newTask: '新增任務',
        ratingLabel: '開發者體驗評分',
        themeTitle: 'Tethys Design',
        themeDesc: '主題可自訂 · 深淺色自適應'
    },
    tasks: [
        { title: '梳理「工作項看板」互動規範', tag: '產品', meta: '今天 10:24', avatar: '林曉' },
        { title: '實作進階篩選與檢視切換', tag: '前端', meta: '今天 09:15', avatar: '陳墨' },
        { title: '接入權限校驗與操作日誌', tag: '後端', meta: '昨天 18:40', avatar: '王川' },
        { title: '補充元件單元測試與文件', tag: '品質', meta: '昨天 16:02', avatar: '蘇禾' }
    ],
    showcase: {
        eyebrow: 'LIVE PLAYGROUND',
        title: '元件能力，觸手可及',
        subtitle: '下方的每個互動都來自真實的 TETHYS 元件，點擊試試看。',
        viewDocs: '查看文件',
        button: {
            title: 'Button 按鈕',
            description: '填充、線框、文字與載入態，一致的互動回饋',
            create: '建立任務',
            detail: '查看詳情',
            learnMore: '瞭解更多',
            loadingText: '載入中...',
            load: '點擊載入'
        },
        tagAvatar: {
            title: 'Tag & Avatar 標籤頭像',
            description: '語意化標籤、頭像組與徽標，資訊層次一目瞭然',
            tags: ['進行中', '已完成', '待評審', '已阻塞', '草稿'],
            notifyAria: '通知'
        },
        switchRate: {
            title: 'Switch & Rate 表單控制項',
            description: '輕量互動控制項，表單情境開箱即用',
            autoFlow: '工作項自動流轉',
            notify: '訊息通知',
            rating: '元件體驗評分'
        },
        progressAlert: {
            title: 'Progress & Alert 回饋提示',
            description: '清晰的進度表達與操作回饋，讓狀態始終可見',
            progress: '專案進度',
            decrease: '減少',
            increase: '增加',
            alert: '發佈成功！新版本已部署到正式環境。',
            trigger: '觸發一則訊息'
        }
    },
    categories: {
        eyebrow: 'COMPONENT ECOSYSTEM',
        title: '涵蓋企業級應用全場景',
        desc: '元件與 4 個 CDK 能力模組，從基礎控制項到複雜資料錄入，一站配齊。',
        all: '全部元件',
        countSuffix: '個元件',
        explore: title => `探索${title}元件`,
        descriptions: {
            general: '基礎控制項與設計規範，建立一致的企業級互動語言',
            layout: '頁面框架、格線與間距，靈活組織每一塊內容',
            nav: '清晰的導覽結構與路徑引導，讓資訊觸手可及',
            form: '涵蓋複雜業務情境的資料錄入與校驗能力',
            display: '表格、樹狀、進度等資料展示元件，高效呈現資訊',
            feedback: '即時清晰的回饋提示，讓每一次操作都有回應',
            other: '浮水印、複製、引導等實用工具，補齊細節體驗'
        }
    },
    features: {
        eyebrow: 'WHY TETHYS',
        title: '為大型企業級應用而生',
        subtitle: '源自 Worktile 與 PingCode 多年 SaaS 研發實踐，經過大規模業務驗證。',
        items: [
            { title: '開箱即用', description: '一條 ng add ngx-tethys 指令完成模組、樣式與圖示初始化，幾分鐘內啟動企業級專案。' },
            { title: '強大元件矩陣', description: '81 個元件與 4 個 CDK 能力模組，涵蓋表格、表單、導覽、回饋等企業級核心情境。' },
            { title: 'TypeScript 優先', description: '全量 TypeScript 建置，完整的型別定義與智慧提示，讓重構和協作更安心。' },
            { title: 'Tethys Design', description: '提煉自企業級產品的互動語言與視覺風格，支援 CSS 變數與深淺色主題自訂。' },
            { title: '同步升級 Angular', description: '緊跟 Angular 大版本節奏，擁抱 standalone、signals 等最新生態能力。' },
            { title: '高品質保障', description: '完善的單元測試、文件與多語言支援，每個元件都經過真實業務長期打磨。' }
        ]
    },
    quickstart: {
        eyebrow: 'QUICK START',
        title: '三步接入，即刻開始',
        description: '無需複雜設定，使用 Angular CLI 就能把 TETHYS 加入你的專案。',
        steps: [
            { title: '加入 TETHYS', before: '執行 ', code: 'ng add ngx-tethys', after: '，自動完成相依套件安裝與基礎設定。' },
            { title: '引入所需模組', before: '按需匯入元件模組，享受完整的 TypeScript 型別提示。' },
            { title: '開始建置', before: '使用 TETHYS 元件快速建立一致、高效的企業級介面。' }
        ],
        readGuide: '閱讀完整指南',
        themeCustomize: '主題自訂',
        copyCodeAria: '複製程式碼',
        codeTabs: ['安裝', '使用元件', '自訂主題']
    },
    cta: {
        eyebrow: 'GET STARTED',
        title: '準備好打造下一個企業級應用了嗎？',
        desc: '加入 TETHYS 生態，讓 Angular 應用開發更高效、更一致。',
        primary: '快速上手',
        github: 'GitHub'
    },
    messages: {
        task: '已觸發新增任務 · 這是 ThyMessage 的即時回饋',
        button: 'Button 點擊成功，ThyMessage 即時回饋已送達',
        info: '這是一則 Info 訊息 · 支援佇列與自動關閉'
    }
};

const EN_US: HomeCopy = {
    metaTitle: 'TETHYS - Enterprise Angular UI Component Library',
    metaDescription:
        'TETHYS is an out-of-the-box enterprise Angular UI component library with rich components, complete TypeScript types and Angular-aligned releases.',
    hero: {
        badge: 'TETHYS · Ready for Angular 22',
        license: 'Open Source · MIT',
        titleLine1: 'Enterprise Angular',
        titleLine2a: 'UI Component',
        titleLine2b: 'Library',
        desc: count =>
            `TETHYS offers ${count}+ high-quality components with complete TypeScript types, covering every enterprise scenario and powering large SaaS products like Worktile and PingCode.`,
        ctaPrimary: 'Get Started',
        ctaSecondary: 'Browse Components',
        copyLabel: 'Copy',
        copyAria: 'Copy install command',
        statsLabels: ['Components', 'TypeScript', 'Locales', 'CDK Modules']
    },
    mock: {
        breadcrumb: 'Work Items',
        notifyAria: 'Notifications',
        eyebrow: 'SPRINT 24 · WEBSITE REDESIGN',
        heading: 'Sprint Progress',
        status: 'In Progress',
        progressLabel: (done, total) => `${done}/${total} work items completed`,
        markDone: 'Mark as done',
        markUndone: 'Mark as not done',
        autoFlow: 'Auto transition',
        newTask: 'New Task',
        ratingLabel: 'Developer experience',
        themeTitle: 'Tethys Design',
        themeDesc: 'Themeable · Light & dark ready'
    },
    tasks: [
        { title: 'Define interaction spec for the work item board', tag: 'Product', meta: 'Today 10:24', avatar: 'Mia' },
        { title: 'Build advanced filters and view switching', tag: 'Frontend', meta: 'Today 09:15', avatar: 'Alex' },
        { title: 'Add permission checks and activity logs', tag: 'Backend', meta: 'Yesterday 18:40', avatar: 'Ryan' },
        { title: 'Add component unit tests and docs', tag: 'Quality', meta: 'Yesterday 16:02', avatar: 'Sophie' }
    ],
    showcase: {
        eyebrow: 'LIVE PLAYGROUND',
        title: 'Component power, at your fingertips',
        subtitle: 'Every interaction below is powered by real TETHYS components — go ahead and try.',
        viewDocs: 'View docs',
        button: {
            title: 'Button',
            description: 'Filled, outline, link and loading states with consistent feedback',
            create: 'Create Task',
            detail: 'View Details',
            learnMore: 'Learn More',
            loadingText: 'Loading...',
            load: 'Load Demo'
        },
        tagAvatar: {
            title: 'Tag & Avatar',
            description: 'Semantic tags, avatar groups and badges make every hierarchy clear',
            tags: ['In Progress', 'Completed', 'In Review', 'Blocked', 'Draft'],
            notifyAria: 'Notifications'
        },
        switchRate: {
            title: 'Switch & Rate Form Controls',
            description: 'Lightweight interactive controls, ready for any form scenario',
            autoFlow: 'Auto work item transition',
            notify: 'Notifications',
            rating: 'Component experience rating'
        },
        progressAlert: {
            title: 'Progress & Alert Feedback',
            description: 'Clear progress indicators and feedback keep every state visible',
            progress: 'Project Progress',
            decrease: 'Decrease',
            increase: 'Increase',
            alert: 'Released! The new version is now live in production.',
            trigger: 'Trigger a message'
        }
    },
    categories: {
        eyebrow: 'COMPONENT ECOSYSTEM',
        title: 'Built for every enterprise scenario',
        desc: 'components and 4 CDK modules, covering everything from basic controls to complex data entry.',
        all: 'All Components',
        countSuffix: 'components',
        explore: title => `Explore ${title}`,
        descriptions: {
            general: 'Core controls and design guidelines for a consistent enterprise interaction language',
            layout: 'Page shells, grids and spacing to organize every piece of content',
            nav: 'Clear navigation structures and wayfinding that keep information within reach',
            form: 'Data entry and validation capabilities for complex business scenarios',
            display: 'Tables, trees, progress and more to present information efficiently',
            feedback: 'Timely, clear feedback so every action gets a response',
            other: 'Watermark, copy, onboarding and other utilities for the finishing touches'
        }
    },
    features: {
        eyebrow: 'WHY TETHYS',
        title: 'Built for large-scale enterprise applications',
        subtitle: 'Born from years of SaaS development at Worktile and PingCode, validated at scale.',
        items: [
            {
                title: 'Ready Out of the Box',
                description: 'One ng add ngx-tethys command sets up modules, styles and icons so you can start building in minutes.'
            },
            {
                title: 'Rich Component Matrix',
                description: '81 components and 4 CDK modules covering tables, forms, navigation, feedback and more.'
            },
            {
                title: 'TypeScript First',
                description:
                    'Built entirely in TypeScript with complete typings and IntelliSense for confident refactoring and collaboration.'
            },
            {
                title: 'Tethys Design',
                description:
                    'An interaction language and visual style refined from enterprise products, with CSS variables and light/dark theming.'
            },
            {
                title: 'In Sync with Angular',
                description: 'Tracks Angular major releases and embraces standalone, signals and the latest ecosystem features.'
            },
            {
                title: 'Quality Assured',
                description: 'Comprehensive unit tests, docs and i18n support — every component is battle-tested in real products.'
            }
        ]
    },
    quickstart: {
        eyebrow: 'QUICK START',
        title: 'Get started in three steps',
        description: 'No complex setup — add TETHYS to your project with the Angular CLI.',
        steps: [
            {
                title: 'Add TETHYS',
                before: 'Run ',
                code: 'ng add ngx-tethys',
                after: ' to automatically install dependencies and configure your project.'
            },
            {
                title: 'Import what you need',
                before: 'Import component modules on demand and enjoy full TypeScript IntelliSense.'
            },
            {
                title: 'Start building',
                before: 'Build consistent, efficient enterprise interfaces with TETHYS components.'
            }
        ],
        readGuide: 'Read the full guide',
        themeCustomize: 'Theme Customization',
        copyCodeAria: 'Copy code',
        codeTabs: ['Install', 'Use', 'Theme']
    },
    cta: {
        eyebrow: 'GET STARTED',
        title: 'Ready to build your next enterprise app?',
        desc: 'Join the TETHYS ecosystem and make Angular development faster and more consistent.',
        primary: 'Get Started',
        github: 'GitHub'
    },
    messages: {
        task: 'Task created · live feedback from ThyMessage',
        button: 'Button clicked — live feedback delivered by ThyMessage',
        info: 'This is an info message · queued and auto-dismissed'
    }
};

const JA_JP: HomeCopy = {
    metaTitle: 'TETHYS - すぐに使えるエンタープライズ Angular コンポーネントライブラリ',
    metaDescription:
        'TETHYS は、豊富なコンポーネント、完全な TypeScript 型定義、Angular に追従するアップデートを備えたエンタープライズ向け Angular UI コンポーネントライブラリです。',
    hero: {
        badge: 'TETHYS · Angular 22 対応',
        license: 'オープンソース · MIT',
        titleLine1: 'すぐに使える',
        titleLine2a: 'エンタープライズ Angular',
        titleLine2b: 'コンポーネントライブラリ',
        desc: count =>
            `TETHYS は ${count}+ の高品質なコンポーネントと完全な TypeScript 型定義を提供し、Worktile や PingCode などの大規模 SaaS 製品を支えています。`,
        ctaPrimary: 'クイックスタート',
        ctaSecondary: 'コンポーネントを見る',
        copyLabel: 'コピー',
        copyAria: 'インストールコマンドをコピー',
        statsLabels: ['高品質コンポーネント', 'TypeScript', '多言語対応', 'CDK モジュール']
    },
    mock: {
        breadcrumb: 'ワークアイテムボード',
        notifyAria: '通知',
        eyebrow: 'SPRINT 24 · サイトリニューアル',
        heading: 'スプリント進捗',
        status: '進行中',
        progressLabel: (done, total) => `${total} 件中 ${done} 件完了`,
        markDone: '完了にする',
        markUndone: '未完了に戻す',
        autoFlow: '自動遷移',
        newTask: '新規タスク',
        ratingLabel: '開発者体験スコア',
        themeTitle: 'Tethys Design',
        themeDesc: 'テーマカスタマイズ · ライト/ダーク対応'
    },
    tasks: [
        { title: '「ワークアイテムボード」の操作仕様を整理', tag: 'プロダクト', meta: '今日 10:24', avatar: '林' },
        { title: '高度なフィルターとビュー切り替えを実装', tag: 'フロント', meta: '今日 09:15', avatar: '陳' },
        { title: '権限チェックと操作ログを追加', tag: 'バックエンド', meta: '昨日 18:40', avatar: '王' },
        { title: 'コンポーネントのテストとドキュメントを追加', tag: '品質', meta: '昨日 16:02', avatar: '蘇' }
    ],
    showcase: {
        eyebrow: 'LIVE PLAYGROUND',
        title: 'コンポーネントの実力を、その手に',
        subtitle: '以下はすべて実際の TETHYS コンポーネントによるインタラクションです。ぜひ触ってみてください。',
        viewDocs: 'ドキュメントを見る',
        button: {
            title: 'Button ボタン',
            description: '塗りつぶし・アウトライン・リンク・読み込み状態に対応した一貫したフィードバック',
            create: 'タスクを作成',
            detail: '詳細を見る',
            learnMore: '詳しく見る',
            loadingText: '読み込み中...',
            load: '読み込みを試す'
        },
        tagAvatar: {
            title: 'Tag & Avatar タグとアバター',
            description: '意味のあるタグ、アバターグループ、バッジで情報の階層がひと目でわかります',
            tags: ['進行中', '完了', 'レビュー待ち', 'ブロック中', '下書き'],
            notifyAria: '通知'
        },
        switchRate: {
            title: 'Switch & Rate フォームコントロール',
            description: '軽量なインタラクション部品で、フォームにすぐ使えます',
            autoFlow: 'ワークアイテムの自動遷移',
            notify: '通知メッセージ',
            rating: 'コンポーネント体験スコア'
        },
        progressAlert: {
            title: 'Progress & Alert フィードバック',
            description: 'わかりやすい進捗表示と操作フィードバックで状態を見える化',
            progress: 'プロジェクト進捗',
            decrease: '減らす',
            increase: '増やす',
            alert: 'リリース成功！新しいバージョンを本番環境にデプロイしました。',
            trigger: 'メッセージを表示'
        }
    },
    categories: {
        eyebrow: 'COMPONENT ECOSYSTEM',
        title: 'エンタープライズアプリのあらゆるシーンをカバー',
        desc: 'コンポーネントと 4 つの CDK モジュールで、基本コントロールから複雑なデータ入力までまとめて対応。',
        all: 'すべてのコンポーネント',
        countSuffix: 'コンポーネント',
        explore: title => `${title} を見る`,
        descriptions: {
            general: '基本コントロールとデザインガイドラインで、一貫したエンタープライズ UI を構築',
            layout: 'ページレイアウト、グリッド、余白でコンテンツを柔軟に配置',
            nav: 'わかりやすいナビゲーション構造と導線で、情報にすぐアクセス',
            form: '複雑な業務シーンをカバーするデータ入力とバリデーション',
            display: 'テーブル、ツリー、進捗など、情報を効率的に表示するコンポーネント',
            feedback: 'タイムリーで明確なフィードバックで、すべての操作に応答',
            other: 'ウォーターマーク、コピー、ガイドなど細部を支えるユーティリティ'
        }
    },
    features: {
        eyebrow: 'WHY TETHYS',
        title: '大規模なエンタープライズアプリのために',
        subtitle: 'Worktile と PingCode の長年にわたる SaaS 開発実践から生まれ、大規模な業務で検証済み。',
        items: [
            {
                title: 'すぐに使える',
                description: 'ng add ngx-tethys の 1 コマンドでモジュール、スタイル、アイコンを初期化。数分で開発を始められます。'
            },
            {
                title: '充実のコンポーネント群',
                description: '81 個のコンポーネントと 4 つの CDK モジュールで、テーブル、フォーム、ナビゲーション、フィードバックまで対応。'
            },
            {
                title: 'TypeScript ファースト',
                description: 'すべて TypeScript で構築し、完全な型定義と補完で安全なリファクタリングと協業を実現。'
            },
            {
                title: 'Tethys Design',
                description: 'エンタープライズ製品から磨き上げたインタラクションとビジュアル。CSS 変数とライト/ダークテーマに対応。'
            },
            {
                title: 'Angular と歩調を合わせる',
                description: 'Angular のメジャーバージョンに追随し、standalone や signals など最新のエコシステムに対応。'
            },
            {
                title: '高い品質を保証',
                description: '充実したユニットテスト、ドキュメント、多言語対応。すべてのコンポーネントが実業務で磨かれています。'
            }
        ]
    },
    quickstart: {
        eyebrow: 'QUICK START',
        title: '3 ステップですぐに導入',
        description: '複雑な設定は不要。Angular CLI で TETHYS をプロジェクトに追加できます。',
        steps: [
            {
                title: 'TETHYS を追加',
                before: '',
                code: 'ng add ngx-tethys',
                after: ' を実行すると、依存関係のインストールと基本設定が自動で完了します。'
            },
            {
                title: '必要なモジュールを導入',
                before: '必要なコンポーネントモジュールだけを読み込み、完全な TypeScript 型補完を利用できます。'
            },
            {
                title: '開発を始める',
                before: 'TETHYS コンポーネントで、一貫性のある効率的なエンタープライズ UI をすばやく構築。'
            }
        ],
        readGuide: 'ガイドを読む',
        themeCustomize: 'テーマカスタマイズ',
        copyCodeAria: 'コードをコピー',
        codeTabs: ['インストール', 'コンポーネント', 'テーマ']
    },
    cta: {
        eyebrow: 'GET STARTED',
        title: '次のエンタープライズアプリを作りませんか？',
        desc: 'TETHYS エコシステムに参加して、より効率的で一貫性のある Angular 開発を。',
        primary: 'クイックスタート',
        github: 'GitHub'
    },
    messages: {
        task: 'タスクを作成しました · これは ThyMessage のリアルタイムフィードバックです',
        button: 'Button をクリックしました — ThyMessage のリアルタイムフィードバックです',
        info: 'これは Info メッセージです · キューと自動クローズに対応'
    }
};

const DE_DE: HomeCopy = {
    metaTitle: 'TETHYS - Sofort einsatzbereite Angular-Komponentenbibliothek für Unternehmen',
    metaDescription:
        'TETHYS ist eine sofort einsatzbereite Angular-UI-Komponentenbibliothek für Unternehmen mit umfangreichen Komponenten, vollständigen TypeScript-Typen und Angular-synchronen Releases.',
    hero: {
        badge: 'TETHYS · Bereit für Angular 22',
        license: 'Open Source · MIT',
        titleLine1: 'Sofort einsatzbereit',
        titleLine2a: 'Enterprise Angular',
        titleLine2b: 'Komponentenbibliothek',
        desc: count =>
            `TETHYS bietet ${count}+ hochwertige Komponenten mit vollständigen TypeScript-Typen für jedes Enterprise-Szenario – bewährt in großen SaaS-Produkten wie Worktile und PingCode.`,
        ctaPrimary: 'Erste Schritte',
        ctaSecondary: 'Komponenten ansehen',
        copyLabel: 'Kopieren',
        copyAria: 'Installationsbefehl kopieren',
        statsLabels: ['Komponenten', 'TypeScript', 'Sprachen', 'CDK-Module']
    },
    mock: {
        breadcrumb: 'Arbeitsaufgaben',
        notifyAria: 'Benachrichtigungen',
        eyebrow: 'SPRINT 24 · WEBSITE-RELAUNCH',
        heading: 'Sprint-Fortschritt',
        status: 'In Bearbeitung',
        progressLabel: (done, total) => `${done}/${total} Aufgaben erledigt`,
        markDone: 'Als erledigt markieren',
        markUndone: 'Als offen markieren',
        autoFlow: 'Auto-Übergang',
        newTask: 'Neue Aufgabe',
        ratingLabel: 'Entwicklererfahrung',
        themeTitle: 'Tethys Design',
        themeDesc: 'Anpassbares Theme · Hell & Dunkel'
    },
    tasks: [
        { title: 'Interaktionsspezifikation für das Task-Board definieren', tag: 'Produkt', meta: 'Heute 10:24', avatar: 'Mia' },
        { title: 'Erweiterte Filter und Ansichtswechsel umsetzen', tag: 'Frontend', meta: 'Heute 09:15', avatar: 'Alex' },
        { title: 'Berechtigungsprüfung und Aktivitätsprotokolle integrieren', tag: 'Backend', meta: 'Gestern 18:40', avatar: 'Ryan' },
        { title: 'Unit-Tests und Dokumentation ergänzen', tag: 'Qualität', meta: 'Gestern 16:02', avatar: 'Sophie' }
    ],
    showcase: {
        eyebrow: 'LIVE PLAYGROUND',
        title: 'Komponenten-Stärke zum Anfassen',
        subtitle: 'Jede Interaktion unten stammt von echten TETHYS-Komponenten – probieren Sie es aus.',
        viewDocs: 'Zur Dokumentation',
        button: {
            title: 'Button',
            description: 'Gefüllt, Outline, Link und Ladezustand mit konsistentem Feedback',
            create: 'Aufgabe erstellen',
            detail: 'Details ansehen',
            learnMore: 'Mehr erfahren',
            loadingText: 'Lädt...',
            load: 'Laden testen'
        },
        tagAvatar: {
            title: 'Tag & Avatar',
            description: 'Semantische Tags, Avatar-Gruppen und Badges schaffen sofort Klarheit',
            tags: ['In Bearbeitung', 'Erledigt', 'In Prüfung', 'Blockiert', 'Entwurf'],
            notifyAria: 'Benachrichtigungen'
        },
        switchRate: {
            title: 'Switch & Rate Formularsteuerung',
            description: 'Leichte Interaktions-Controls, sofort in Formularen einsetzbar',
            autoFlow: 'Automatischer Aufgabenübergang',
            notify: 'Benachrichtigungen',
            rating: 'Bewertung des Komponenten-Erlebnisses'
        },
        progressAlert: {
            title: 'Progress & Alert Rückmeldung',
            description: 'Klare Fortschrittsanzeigen und Feedback halten jeden Status sichtbar',
            progress: 'Projektfortschritt',
            decrease: 'Weniger',
            increase: 'Mehr',
            alert: 'Veröffentlicht! Die neue Version ist jetzt in Produktion.',
            trigger: 'Nachricht auslösen'
        }
    },
    categories: {
        eyebrow: 'COMPONENT ECOSYSTEM',
        title: 'Für jedes Enterprise-Szenario gerüstet',
        desc: 'Komponenten und 4 CDK-Module – von Basiselementen bis zur komplexen Dateneingabe.',
        all: 'Alle Komponenten',
        countSuffix: 'Komponenten',
        explore: title => `${title} entdecken`,
        descriptions: {
            general: 'Basis-Controls und Design-Richtlinien für eine konsistente Enterprise-UX',
            layout: 'Seitenlayouts, Raster und Abstände für flexible Inhaltsorganisation',
            nav: 'Klare Navigationsstrukturen und Wegweiser für schnellen Informationszugriff',
            form: 'Dateneingabe und Validierung für komplexe Geschäftsprozesse',
            display: 'Tabellen, Trees, Fortschritt und mehr für effiziente Datenvisualisierung',
            feedback: 'Zeitnahes, klares Feedback, damit jede Aktion beantwortet wird',
            other: 'Wasserzeichen, Kopieren, Onboarding und weitere Utilities für den Feinschliff'
        }
    },
    features: {
        eyebrow: 'WARUM TETHYS',
        title: 'Gebaut für große Enterprise-Anwendungen',
        subtitle: 'Entstanden aus jahrelanger SaaS-Entwicklung bei Worktile und PingCode – im großen Maßstab erprobt.',
        items: [
            {
                title: 'Sofort einsatzbereit',
                description: 'Ein Befehl ng add ngx-tethys initialisiert Module, Styles und Icons – in wenigen Minuten startklar.'
            },
            {
                title: 'Umfangreiche Komponenten',
                description: '81 Komponenten und 4 CDK-Module für Tabellen, Formulare, Navigation, Feedback und mehr.'
            },
            {
                title: 'TypeScript First',
                description: 'Vollständig in TypeScript gebaut – mit vollständigen Typen und IntelliSense für sicheres Refactoring.'
            },
            {
                title: 'Tethys Design',
                description:
                    'Aus Enterprise-Produkten verfeinerte Interaktionssprache und visueller Stil – mit CSS-Variablen und Hell/Dunkel-Themes.'
            },
            {
                title: 'Im Takt mit Angular',
                description: 'Folgt jedem Angular-Major-Release und nutzt standalone, signals und die neuesten Ökosystem-Features.'
            },
            {
                title: 'Hohe Qualität',
                description: 'Umfassende Unit-Tests, Dokumentation und i18n – jede Komponente ist im echten Produkt erprobt.'
            }
        ]
    },
    quickstart: {
        eyebrow: 'QUICK START',
        title: 'In drei Schritten startklar',
        description: 'Keine komplexe Konfiguration – fügen Sie TETHYS mit der Angular CLI zu Ihrem Projekt hinzu.',
        steps: [
            {
                title: 'TETHYS hinzufügen',
                before: 'Führen Sie ',
                code: 'ng add ngx-tethys',
                after: ' aus, um Abhängigkeiten zu installieren und Ihr Projekt automatisch zu konfigurieren.'
            },
            {
                title: 'Benötigte Module importieren',
                before: 'Importieren Sie Komponentenmodule nach Bedarf und profitieren Sie von vollständigem TypeScript-IntelliSense.'
            },
            {
                title: 'Loslegen',
                before: 'Erstellen Sie mit TETHYS-Komponenten konsistente, effiziente Enterprise-Oberflächen.'
            }
        ],
        readGuide: 'Komplette Anleitung lesen',
        themeCustomize: 'Theme anpassen',
        copyCodeAria: 'Code kopieren',
        codeTabs: ['Installation', 'Verwendung', 'Theme']
    },
    cta: {
        eyebrow: 'LOSLEGEN',
        title: 'Bereit für Ihre nächste Enterprise-App?',
        desc: 'Werden Sie Teil des TETHYS-Ökosystems für schnellere und konsistentere Angular-Entwicklung.',
        primary: 'Erste Schritte',
        github: 'GitHub'
    },
    messages: {
        task: 'Aufgabe erstellt · Live-Feedback von ThyMessage',
        button: 'Button geklickt – Live-Feedback von ThyMessage',
        info: 'Dies ist eine Info-Nachricht · mit Warteschlange und automatischem Schließen'
    }
};

const HOME_COPY: Record<string, HomeCopy> = {
    'zh-cn': ZH_CN,
    'zh-hant': ZH_HANT,
    'en-us': EN_US,
    'ja-jp': JA_JP,
    'de-de': DE_DE
};

export function getHomeCopy(locale: string): HomeCopy {
    const key = (locale || '').toLowerCase();
    if (HOME_COPY[key]) {
        return HOME_COPY[key];
    }
    const language = key.split('-')[0];
    const matched = Object.keys(HOME_COPY).find(item => item.split('-')[0] === language);
    return matched ? HOME_COPY[matched] : ZH_CN;
}
