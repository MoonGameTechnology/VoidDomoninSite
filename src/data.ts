export type Locale = 'ru' | 'en' | 'zh';

export const GAME = {
  name: 'Averion',
  apkUrl:
    'https://playaverion.com/downloads/android/player/latest.apk',
  browserUrl: 'https://playaverion.com/',
};

export interface Feature {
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

export interface SectionHead {
  kicker: string;
  h2: string;
  sub?: string;
}

export interface SiteContent {
  meta: { title: string; description: string };
  nav: { features: string; factions: string; screenshots: string; language: string; menu: string };
  hero: {
    scenes: { name: string; title: string }[];
    previous: string;
    next: string;
    label: string;
    download: string;
    browser: string;
    apkNote: string;
    modeNote: string;
  };
  stats: Stat[];
  features: { head: SectionHead; items: Feature[] };
  factions: { head: SectionHead; items: Faction[] };
  gallery: SectionHead & { captions: string[] };
  cta: { h2: string; text: string };
  footer: { copyright: string; soon: string };
}

export const CONTENT: Record<Locale, SiteContent> = {
  "ru": {
    "meta": {
      "title": "Averion — космическая стратегия онлайн",
      "description": "Развивайте планеты, командуйте флотами и заключайте союзы в Averion. Начните партию в браузере и продолжите на Android."
    },
    "nav": {
      "features": "Об игре",
      "factions": "Фракции",
      "menu": "Меню",
      "language": "Язык",
      "screenshots": "Скриншоты"
    },
    "hero": {
      "scenes": [
        {
          "name": "Карта",
          "title": "Космическая стратегия в реальном времени"
        },
        {
          "name": "Флот",
          "title": "Соберите флот и высадите десант"
        },
        {
          "name": "Дипломатия",
          "title": "Договаривайтесь о проходе и торговле"
        }
      ],
      "previous": "Предыдущая сцена",
      "next": "Следующая сцена",
      "label": "Сцены игры",
      "browser": "Играть в браузере",
      "download": "Скачать APK",
      "modeNote": "Одна партия на ПК и телефоне",
      "apkNote": "APK скачивается с нашего сервера. Откройте файл и подтвердите установку в Android."
    },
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
        "sub": "Averion объединяет войну за галактику, развитие командира и отдельную кампанию против Роя. Проект находится в альфе и продолжает развиваться."
      },
      "items": [
        {
          "title": "Флоты и захват миров",
          "text": "Разведывайте карту, стройте корабли, оснащайте их модулями и перевозите десант. Сражайтесь на орбите и высаживайте войска на поверхность."
        },
        {
          "title": "Экономика и исследования",
          "text": "Добывайте ресурсы, развивайте колонии и открывайте технологии. Выбирайте, куда вложить запасы: в производство, новый флот или следующий научный прорыв."
        },
        {
          "title": "Командир и герои",
          "text": "Развивайте командира между партиями, получайте медали и используйте способности героев. Подбирайте оснащение под свою стратегию."
        },
        {
          "title": "Дипломатия и корпорации",
          "text": "Заключайте союзы, объединяйтесь в коалиции и ведите разведку. В главном хабе доступны корпорации, общение и новости."
        },
        {
          "title": "Galactic War",
          "text": "Сетевые партии на нашем сервере: дуэли, командные карты и FFA на 4, 20 или 50 мест. Мир развивается в реальном времени; список доступных партий находится в игре."
        },
        {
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
          "name": "Лазурный пакт",
          "color": "#35d6e6",
          "passive": "+12% производства"
        },
        {
          "name": "Багровая гегемония",
          "color": "#ff5a4d",
          "passive": "+10% урона"
        },
        {
          "name": "Янтарное согласие",
          "color": "#ffb43a",
          "passive": "+5% скорости флотов"
        },
        {
          "name": "Пурпурное владычество",
          "color": "#b48cff",
          "passive": "+5% производства и +5% урона"
        }
      ]
    },
    "cta": {
      "h2": "Начните партию",
      "text": "Играйте в браузере или установите Averion на Android. Войдите в тот же аккаунт, чтобы продолжить партию на другом устройстве."
    },
    "footer": {
      "copyright": "© 2026 Averion · Браузер и Android",
      "soon": "Альфа · Игра развивается"
    },
    "gallery": {
      "kicker": "Внутри игры",
      "h2": "Скриншоты Averion",
      "sub": "Игровая карта и управление флотом на ПК и телефоне. Нажмите на снимок, чтобы рассмотреть детали.",
      "captions": [
        "Карта галактики",
        "Приказы флоту",
        "Карта на телефоне"
      ]
    }
  },
  "en": {
    "meta": {
      "title": "Averion — online space strategy",
      "description": "Develop planets, command fleets and form alliances in Averion. Start a match in your browser and continue on Android."
    },
    "nav": {
      "features": "About",
      "factions": "Factions",
      "menu": "Menu",
      "language": "Language",
      "screenshots": "Screenshots"
    },
    "hero": {
      "scenes": [
        {
          "name": "Map",
          "title": "Real-time space strategy"
        },
        {
          "name": "Fleet",
          "title": "Build a fleet and land your troops"
        },
        {
          "name": "Diplomacy",
          "title": "Negotiate passage and trade agreements"
        }
      ],
      "previous": "Previous scene",
      "next": "Next scene",
      "label": "Game scenes",
      "browser": "Play in browser",
      "download": "Download APK",
      "modeNote": "One match on desktop and mobile",
      "apkNote": "The APK downloads from our server. Open the file and confirm installation in Android."
    },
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
        "sub": "Averion brings together galactic warfare, commander progression and a separate campaign against the Swarm. The game is in alpha and continues to evolve."
      },
      "items": [
        {
          "title": "Fleets and conquest",
          "text": "Scout the map, build ships, fit modules and transport landing forces. Fight in orbit and deploy troops to capture the surface."
        },
        {
          "title": "Economy and research",
          "text": "Gather resources, develop colonies and unlock technologies. Choose where to invest your reserves: production, a new fleet or the next scientific breakthrough."
        },
        {
          "title": "Commanders and heroes",
          "text": "Develop your commander between matches, earn medals and use hero abilities. Choose equipment to support your strategy."
        },
        {
          "title": "Diplomacy and corporations",
          "text": "Forge alliances, form coalitions and gather intelligence. Access corporations, conversations and news from the main hub."
        },
        {
          "title": "Galactic War",
          "text": "Online matches on our server: duels, team maps and free-for-all maps with 4, 20 or 50 seats. Worlds advance in real time; find available matches inside the game."
        },
        {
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
      "h2": "Start a match",
      "text": "Play in your browser or install Averion on Android. Sign in with the same account to continue your match on another device."
    },
    "footer": {
      "copyright": "© 2026 Averion · Browser and Android",
      "soon": "Alpha · In active development"
    },
    "gallery": {
      "kicker": "Inside the game",
      "h2": "Averion screenshots",
      "sub": "Explore the galaxy map and fleet controls on desktop and mobile. Select a screenshot to see it at full size.",
      "captions": [
        "Galaxy map",
        "Fleet orders",
        "Mobile map"
      ]
    }
  },
  "zh": {
    "meta": {
      "title": "Averion — 在线太空战略游戏",
      "description": "在 Averion 中发展星球、指挥舰队、建立联盟。在浏览器中开始对局，随时在 Android 上继续。"
    },
    "nav": {
      "features": "关于游戏",
      "factions": "阵营",
      "menu": "菜单",
      "language": "语言",
      "screenshots": "游戏截图"
    },
    "hero": {
      "scenes": [
        {
          "name": "星图",
          "title": "太空实时战略游戏"
        },
        {
          "name": "舰队",
          "title": "组建舰队，派遣地面部队登陆"
        },
        {
          "name": "外交",
          "title": "协商通行权和贸易协议"
        }
      ],
      "previous": "上一幕",
      "next": "下一幕",
      "label": "游戏场景",
      "browser": "在浏览器中游玩",
      "download": "下载 APK",
      "modeNote": "电脑与手机随时接续同一场对局",
      "apkNote": "APK 从我们的服务器直接下载。打开文件并在 Android 中确认安装。"
    },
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
        "sub": "Averion 将银河战争、指挥官成长与对抗虫群的独立战役结合在一起。游戏处于 Alpha 阶段，仍在持续开发。"
      },
      "items": [
        {
          "title": "舰队与征服",
          "text": "侦察地图、建造舰船、安装模块并运输登陆部队。在轨道上作战，再派遣地面部队夺取星球。"
        },
        {
          "title": "经济与科研",
          "text": "收集资源、发展殖民地、解锁科技。决定将储备投入生产、新舰队还是下一项科研突破。"
        },
        {
          "title": "指挥官与英雄",
          "text": "在比赛之间培养指挥官、赢取勋章并使用英雄技能。选择适合自身战略的装备。"
        },
        {
          "title": "外交与军团",
          "text": "建立联盟、组建联合阵营、收集情报。在主界面中访问军团、交流和新闻。"
        },
        {
          "title": "Galactic War",
          "text": "在我们的服务器上参加在线对战：决斗、团队地图，以及 4、20 或 50 席位的混战地图。世界实时发展；可加入的比赛请在游戏内查看。"
        },
        {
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
          "name": "蔚蓝协定",
          "color": "#35d6e6",
          "passive": "+12% 生产"
        },
        {
          "name": "绯红霸权",
          "color": "#ff5a4d",
          "passive": "+10% 伤害"
        },
        {
          "name": "琥珀协定",
          "color": "#ffb43a",
          "passive": "+5% 舰队速度"
        },
        {
          "name": "紫辉王朝",
          "color": "#b48cff",
          "passive": "+5% 生产与 +5% 伤害"
        }
      ]
    },
    "cta": {
      "h2": "开始对局",
      "text": "在浏览器中游玩或在 Android 上安装 Averion。登录同一账号，即可在另一台设备上继续对局。"
    },
    "footer": {
      "copyright": "© 2026 Averion · 浏览器与 Android",
      "soon": "Alpha · 持续开发中"
    },
    "gallery": {
      "kicker": "游戏画面",
      "h2": "Averion 游戏截图",
      "sub": "查看电脑与手机上的星图和舰队指令。点击图片查看原图。",
      "captions": [
        "银河星图",
        "舰队指令",
        "手机星图"
      ]
    }
  }
};
