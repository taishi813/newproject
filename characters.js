/*
 * CHARM BATTLE - CHARACTER CONFIGURATION
 *
 * キャラクター追加・編集用ファイル
 *
 * stats:
 *   attack  : 攻撃力
 *   defense : 防御力
 *   speed   : 素早さ
 *   luck    : 運
 *
 * moves:
 *   name    : 技名
 *   power   : 威力
 *   desc    : 技の説明
 *   sound   : 効果音
 *   special : true にすると相手ゲージ50以上で解禁
 *
 * sound の種類:
 *   "chime"    キラン
 *   "sparkle"  キラキラ
 *   "pop"      ポン
 *   "impact"   ドン
 *   "fanfare"  ファンファーレ
 *   "none"     無音
 */

window.CHARACTERS = [

  {
    id: "taishi",
    name: "大志",
    image: "taishi.png",

    stats: {
      attack: 13,
      defense: 12,
      speed: 12,
      luck: 10
    },

    moves: [
      {
        name: "スマイル",
        power: 12,
        desc: "爽やかな笑顔でアピール",
        sound: "chime"
      },
      {
        name: "熱い視線",
        power: 15,
        desc: "まっすぐな視線を送る",
        sound: "sparkle"
      },
      {
        name: "情熱トーク",
        power: 18,
        desc: "情熱的な言葉で攻める",
        sound: "impact"
      },
      {
        name: "運命の告白",
        power: 27,
        desc: "フィニッシュ技",
        sound: "fanfare",
        special: true
      }
    ]
  },

  {
    id: "aizawa",
    name: "相澤仁美",
    image: "aizawa.png",

    stats: {
      attack: 15,
      defense: 11,
      speed: 11,
      luck: 13
    },

    moves: [
      {
        name: "スマイル",
        power: 12,
        desc: "明るい笑顔",
        sound: "chime"
      },
      {
        name: "ウインク",
        power: 15,
        desc: "華やかなアピール",
        sound: "sparkle"
      },
      {
        name: "魅惑のポーズ",
        power: 19,
        desc: "堂々としたポージング",
        sound: "pop"
      },
      {
        name: "スペシャルステージ",
        power: 27,
        desc: "フィニッシュ技",
        sound: "fanfare",
        special: true
      }
    ]
  },

  {
    id: "nemoto",
    name: "根本はるみ",
    image: "nemoto.png",

    stats: {
      attack: 16,
      defense: 13,
      speed: 9,
      luck: 11
    },

    moves: [
      {
        name: "スマイル",
        power: 12,
        desc: "明るい笑顔",
        sound: "chime"
      },
      {
        name: "ウインク",
        power: 15,
        desc: "華やかなアピール",
        sound: "sparkle"
      },
      {
        name: "魅惑のポーズ",
        power: 19,
        desc: "堂々としたポージング",
        sound: "pop"
      },
      {
        name: "スペシャルステージ",
        power: 27,
        desc: "フィニッシュ技",
        sound: "fanfare",
        special: true
      }
    ]
  },

  {
    id: "megumi",
    name: "MEGUMI",
    image: "megumi.png",

    stats: {
      attack: 14,
      defense: 14,
      speed: 12,
      luck: 12
    },

    moves: [
      {
        name: "スマイル",
        power: 12,
        desc: "明るい笑顔",
        sound: "chime"
      },
      {
        name: "ウインク",
        power: 15,
        desc: "華やかなアピール",
        sound: "sparkle"
      },
      {
        name: "魅惑のポーズ",
        power: 19,
        desc: "堂々としたポージング",
        sound: "pop"
      },
      {
        name: "スペシャルステージ",
        power: 27,
        desc: "フィニッシュ技",
        sound: "fanfare",
        special: true
      }
    ]
  },

  {
    id: "shinozaki",
    name: "篠崎愛",
    image: "shinozaki.png",

    stats: {
      attack: 13,
      defense: 12,
      speed: 13,
      luck: 15
    },

    moves: [
      {
        name: "スマイル",
        power: 12,
        desc: "明るい笑顔",
        sound: "chime"
      },
      {
        name: "ウインク",
        power: 15,
        desc: "華やかなアピール",
        sound: "sparkle"
      },
      {
        name: "魅惑のポーズ",
        power: 19,
        desc: "堂々としたポージング",
        sound: "pop"
      },
      {
        name: "スペシャルステージ",
        power: 27,
        desc: "フィニッシュ技",
        sound: "fanfare",
        special: true
      }
    ]
  },

  {
    id: "wachi",
    name: "わちみなみ",
    image: "wachi.png",

    stats: {
      attack: 14,
      defense: 11,
      speed: 14,
      luck: 12
    },

    moves: [
      {
        name: "スマイル",
        power: 12,
        desc: "明るい笑顔",
        sound: "chime"
      },
      {
        name: "ウインク",
        power: 15,
        desc: "華やかなアピール",
        sound: "sparkle"
      },
      {
        name: "魅惑のポーズ",
        power: 19,
        desc: "堂々としたポージング",
        sound: "pop"
      },
      {
        name: "スペシャルステージ",
        power: 27,
        desc: "フィニッシュ技",
        sound: "fanfare",
        special: true
      }
    ]
  }

];
