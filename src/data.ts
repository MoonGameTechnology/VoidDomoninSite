export type Locale = 'ru' | 'en' | 'zh';

export const GAME = {
  name: 'Void Dominion',
  apkUrl:
    'https://77-221-140-87.sslip.io/downloads/android/player/latest.apk',
  browserUrl: 'https://77-221-140-87.sslip.io/',
};

export interface Feature {
  icon: string;
  title: string;
  text: string;
}

export interface Faction {
  name: string;
  color: string;
  passive: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface UpcomingLink {
  icon: string;
  title: string;
  text: string;
  /** Появится URL — блок автоматически станет ссылкой. */
  href?: string;
}

export interface SectionHead {
  kicker: string;
  h2: string;
  sub?: string;
}

export interface SiteContent {
  meta: { title: string; description: string };
  nav: { features: string; factions: string; play: string };
  hero: {
    eyebrow: string;
    intro: string;
    download: string;
    browser: string;
    apkNote: string;
    modeNote: string;
  };
  soonBadge: string;
  stats: Stat[];
  features: { head: SectionHead; items: Feature[] };
  factions: { head: SectionHead; items: Faction[] };
  cta: { h2: string; text: string; download: string };
  upcoming: UpcomingLink[];
  footer: { copyright: string; soon: string };
}

export const CONTENT: Record<Locale, SiteContent> = {
  "ru": {
    "meta": {
      "title": "Void Dominion — космическая стратегия онлайн",
      "description": "Развивайте миры, командуйте флотами и заключайте союзы в Void Dominion. Galactic War, корпорации и PvE-кампания Sector Zero. Играйте на сервере в браузере или скачайте APK для Android."
    },
    "nav": {
      "features": "Об игре",
      "factions": "Фракции",
      "play": "Играть"
    },
    "hero": {
      "eyebrow": "Стратегия реального времени · Альфа",
      "intro": "От первого мира до галактической державы. Стройте экономику, исследуйте технологии, собирайте флоты и договаривайтесь с другими командирами. Откройте игру в браузере или продолжите на Android.",
      "download": "Скачать APK для Android",
      "browser": "Играть в браузере",
      "apkNote": "APK скачивается с нашего сервера. Откройте файл и подтвердите установку в Android.",
      "modeNote": "Браузер и Android · Сетевые партии на нашем сервере"
    },
    "soonBadge": "В разработке",
    "stats": [
      {
        "value": "2–50",
        "label": "мест на картах Galactic War"
      },
      {
        "value": "6",
        "label": "глав кампании Sector Zero"
      },
      {
        "value": "5",
        "label": "основных ресурсов"
      },
      {
        "value": "4",
        "label": "дома в Galactic War"
      }
    ],
    "features": {
      "head": {
        "kicker": "Об игре",
        "h2": "Империя складывается из ваших решений",
        "sub": "Void Dominion объединяет войну за галактику, развитие командира и отдельную кампанию против Роя. Проект находится в альфе и продолжает развиваться."
      },
      "items": [
        {
          "icon": "🛰",
          "title": "Флоты и захват миров",
          "text": "Разведывайте карту, стройте корабли, оснащайте их модулями и перевозите десант. Сражайтесь на орбите и высаживайте войска на поверхность."
        },
        {
          "icon": "⛏",
          "title": "Экономика и исследования",
          "text": "Добывайте ресурсы, развивайте колонии и открывайте технологии. Выбирайте, куда вложить запасы: в производство, новый флот или следующий научный прорыв."
        },
        {
          "icon": "🔬",
          "title": "Командир и герои",
          "text": "Развивайте командира между партиями, получайте медали и используйте способности героев. Подбирайте оснащение под свою стратегию."
        },
        {
          "icon": "🤝",
          "title": "Дипломатия и корпорации",
          "text": "Заключайте союзы, объединяйтесь в коалиции и ведите разведку. В главном хабе доступны корпорации, общение и новости."
        },
        {
          "icon": "🌐",
          "title": "Galactic War",
          "text": "Сетевые партии на нашем сервере: дуэли, командные карты и FFA на 4, 20 или 50 мест. Мир развивается в реальном времени; список доступных партий находится в игре."
        },
        {
          "icon": "🛡",
          "title": "Sector Zero",
          "text": "Отдельная PvE-кампания из шести глав против Роя. Выполняйте задачи сценариев, отражайте волны и развивайте собственный прогресс кампании."
        }
      ]
    },
    "factions": {
      "head": {
        "kicker": "Galactic War",
        "h2": "Выберите свой дом",
        "sub": "Четыре стартовые фракции основной игры. Их бонусы помогают задать направление развития."
      },
      "items": [
        {
          "name": "Azure Compact",
          "color": "#35d6e6",
          "passive": "+12% производства"
        },
        {
          "name": "Crimson Hegemony",
          "color": "#ff5a4d",
          "passive": "+10% урона"
        },
        {
          "name": "Amber Concord",
          "color": "#ffb43a",
          "passive": "+5% скорости флотов"
        },
        {
          "name": "Violet Ascendancy",
          "color": "#b48cff",
          "passive": "+5% производства и +5% урона"
        }
      ]
    },
    "cta": {
      "h2": "Займите место на галактической карте.",
      "text": "Откройте игровой сервер в браузере без установки или скачайте клиент для Android. Это альфа: доступные партии и режимы смотрите в игре.",
      "download": "Скачать APK для Android"
    },
    "upcoming": [
      {
        "icon": "🌐",
        "title": "Играть в браузере",
        "text": "Открыть игру на нашем сервере.",
        "href": GAME.browserUrl
      },
      {
        "icon": "💬",
        "title": "Скриншоты игры",
        "text": "Карта, управление флотом и интерфейс на телефоне.",
        "href": "#screenshots"
      },
      {
        "icon": "🛒",
        "title": "Android APK",
        "text": "Прямая загрузка актуального игрового клиента.",
        "href": GAME.apkUrl
      }
    ],
    "footer": {
      "copyright": "© 2026 Void Dominion · Браузер и Android",
      "soon": "Альфа · Игра развивается"
    }
  },
  "en": {
    "meta": {
      "title": "Void Dominion — online space strategy",
      "description": "Develop worlds, command fleets and forge alliances in Void Dominion. Galactic War, corporations and the Sector Zero PvE campaign. Play on our server in your browser or download the Android APK."
    },
    "nav": {
      "features": "About",
      "factions": "Factions",
      "play": "Play"
    },
    "hero": {
      "eyebrow": "Real-time strategy · Alpha",
      "intro": "From your first world to a galactic empire. Build an economy, research technology, assemble fleets and negotiate with other commanders. Open the game in your browser or play on Android.",
      "download": "Download Android APK",
      "browser": "Play in browser",
      "apkNote": "The APK downloads from our server. Open the file and confirm installation in Android.",
      "modeNote": "Browser and Android · Online matches on our server"
    },
    "soonBadge": "In development",
    "stats": [
      {
        "value": "2–50",
        "label": "seats on Galactic War maps"
      },
      {
        "value": "6",
        "label": "Sector Zero campaign chapters"
      },
      {
        "value": "5",
        "label": "core resources"
      },
      {
        "value": "4",
        "label": "Galactic War houses"
      }
    ],
    "features": {
      "head": {
        "kicker": "About the game",
        "h2": "An empire built on your decisions",
        "sub": "Void Dominion brings together galactic warfare, commander progression and a separate campaign against the Swarm. The game is in alpha and continues to evolve."
      },
      "items": [
        {
          "icon": "🛰",
          "title": "Fleets and conquest",
          "text": "Scout the map, build ships, fit modules and transport landing forces. Fight in orbit and deploy troops to capture the surface."
        },
        {
          "icon": "⛏",
          "title": "Economy and research",
          "text": "Gather resources, develop colonies and unlock technologies. Choose where to invest your reserves: production, a new fleet or the next scientific breakthrough."
        },
        {
          "icon": "🔬",
          "title": "Commanders and heroes",
          "text": "Develop your commander between matches, earn medals and use hero abilities. Choose equipment to support your strategy."
        },
        {
          "icon": "🤝",
          "title": "Diplomacy and corporations",
          "text": "Forge alliances, form coalitions and gather intelligence. Access corporations, conversations and news from the main hub."
        },
        {
          "icon": "🌐",
          "title": "Galactic War",
          "text": "Online matches on our server: duels, team maps and free-for-all maps with 4, 20 or 50 seats. Worlds advance in real time; find available matches inside the game."
        },
        {
          "icon": "🛡",
          "title": "Sector Zero",
          "text": "A separate six-chapter PvE campaign against the Swarm. Complete scenario objectives, withstand waves and build your campaign progress."
        }
      ]
    },
    "factions": {
      "head": {
        "kicker": "Galactic War",
        "h2": "Choose your house",
        "sub": "Four starting factions in the main game. Their bonuses help shape your strategy."
      },
      "items": [
        {
          "name": "Azure Compact",
          "color": "#35d6e6",
          "passive": "+12% production"
        },
        {
          "name": "Crimson Hegemony",
          "color": "#ff5a4d",
          "passive": "+10% damage"
        },
        {
          "name": "Amber Concord",
          "color": "#ffb43a",
          "passive": "+5% fleet speed"
        },
        {
          "name": "Violet Ascendancy",
          "color": "#b48cff",
          "passive": "+5% production and +5% damage"
        }
      ]
    },
    "cta": {
      "h2": "Take your place on the galactic map.",
      "text": "Open the game server in your browser without installing, or download the Android client. This is an alpha; check the game for available matches and modes.",
      "download": "Download Android APK"
    },
    "upcoming": [
      {
        "icon": "🌐",
        "title": "Play in browser",
        "text": "Open the game on our server.",
        "href": GAME.browserUrl
      },
      {
        "icon": "💬",
        "title": "Game screenshots",
        "text": "The map, fleet controls and phone interface.",
        "href": "#screenshots"
      },
      {
        "icon": "🛒",
        "title": "Android APK",
        "text": "Download the current player client directly.",
        "href": GAME.apkUrl
      }
    ],
    "footer": {
      "copyright": "© 2026 Void Dominion · Browser and Android",
      "soon": "Alpha · In active development"
    }
  },
  "zh": {
    "meta": {
      "title": "Void Dominion — 在线太空战略游戏",
      "description": "发展星球、指挥舰队、建立联盟。体验 Galactic War、军团与 Sector Zero PvE 战役。在浏览器中连接我们的服务器，或下载 Android APK。"
    },
    "nav": {
      "features": "关于游戏",
      "factions": "阵营",
      "play": "开始游戏"
    },
    "hero": {
      "eyebrow": "实时战略 · Alpha",
      "intro": "从第一颗星球到银河帝国。发展经济、研究科技、组建舰队，与其他指挥官展开外交。在浏览器中打开游戏，或在 Android 上游玩。",
      "download": "下载 Android APK",
      "browser": "在浏览器中游玩",
      "apkNote": "APK 从我们的服务器直接下载。打开文件并在 Android 中确认安装。",
      "modeNote": "浏览器与 Android · 在我们的服务器上进行在线对战"
    },
    "soonBadge": "开发中",
    "stats": [
      {
        "value": "2–50",
        "label": "Galactic War 地图席位"
      },
      {
        "value": "6",
        "label": "Sector Zero 战役章节"
      },
      {
        "value": "5",
        "label": "种主要资源"
      },
      {
        "value": "4",
        "label": "个 Galactic War 家族"
      }
    ],
    "features": {
      "head": {
        "kicker": "关于游戏",
        "h2": "每一次决策，塑造你的帝国",
        "sub": "Void Dominion 将银河战争、指挥官成长与对抗虫群的独立战役结合在一起。游戏处于 Alpha 阶段，仍在持续开发。"
      },
      "items": [
        {
          "icon": "🛰",
          "title": "舰队与征服",
          "text": "侦察地图、建造舰船、安装模块并运输登陆部队。在轨道上作战，再派遣地面部队夺取星球。"
        },
        {
          "icon": "⛏",
          "title": "经济与科研",
          "text": "收集资源、发展殖民地、解锁科技。决定将储备投入生产、新舰队还是下一项科研突破。"
        },
        {
          "icon": "🔬",
          "title": "指挥官与英雄",
          "text": "在比赛之间培养指挥官、赢取勋章并使用英雄技能。选择适合自身战略的装备。"
        },
        {
          "icon": "🤝",
          "title": "外交与军团",
          "text": "建立联盟、组建联合阵营、收集情报。在主界面中访问军团、交流和新闻。"
        },
        {
          "icon": "🌐",
          "title": "Galactic War",
          "text": "在我们的服务器上参加在线对战：决斗、团队地图，以及 4、20 或 50 席位的混战地图。世界实时发展；可加入的比赛请在游戏内查看。"
        },
        {
          "icon": "🛡",
          "title": "Sector Zero",
          "text": "对抗虫群的独立六章 PvE 战役。完成场景目标、抵御进攻波次，推进自己的战役进度。"
        }
      ]
    },
    "factions": {
      "head": {
        "kicker": "Galactic War",
        "h2": "选择你的家族",
        "sub": "主游戏中的四个初始阵营，各具不同加成，为你的战略提供方向。"
      },
      "items": [
        {
          "name": "Azure Compact",
          "color": "#35d6e6",
          "passive": "+12% 生产"
        },
        {
          "name": "Crimson Hegemony",
          "color": "#ff5a4d",
          "passive": "+10% 伤害"
        },
        {
          "name": "Amber Concord",
          "color": "#ffb43a",
          "passive": "+5% 舰队速度"
        },
        {
          "name": "Violet Ascendancy",
          "color": "#b48cff",
          "passive": "+5% 生产与 +5% 伤害"
        }
      ]
    },
    "cta": {
      "h2": "在银河地图上占据一席之地。",
      "text": "无需安装即可在浏览器中打开游戏服务器，也可下载 Android 客户端。游戏处于 Alpha 阶段；可用比赛与模式请在游戏内查看。",
      "download": "下载 Android APK"
    },
    "upcoming": [
      {
        "icon": "🌐",
        "title": "浏览器游戏",
        "text": "在我们的服务器上打开游戏。",
        "href": GAME.browserUrl
      },
      {
        "icon": "💬",
        "title": "游戏截图",
        "text": "地图、舰队操作与手机界面。",
        "href": "#screenshots"
      },
      {
        "icon": "🛒",
        "title": "Android APK",
        "text": "直接下载当前玩家客户端。",
        "href": GAME.apkUrl
      }
    ],
    "footer": {
      "copyright": "© 2026 Void Dominion · 浏览器与 Android",
      "soon": "Alpha · 持续开发中"
    }
  }
};
