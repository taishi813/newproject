/*
 * キャラクター設定
 * HTMLと同じフォルダに配置してください。
 * moves[].sound: 技を出したときのMP3ファイル名
 * finishVoice: このキャラクターが負けたときに再生するボイスMP3
 * 画像・MP3はすべてHTMLと同じフォルダに置いてください。
 */
window.CHARACTERS = [
  {
    id: "taishi",
    name: "大志",
    image: "taishi.png",
    finishVoice: "taishi.mp3",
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
        sound: "smile.mp3"
      },
      {
        name: "熱い視線",
        power: 15,
        desc: "まっすぐな視線を送る",
        sound: "look.mp3"
      },
      {
        name: "情熱トーク",
        power: 18,
        desc: "情熱的な言葉で攻める",
        sound: "talk.mp3"
      },
      {
        name: "運命の告白",
        power: 27,
        desc: "フィニッシュ技",
        sound: "special.mp3",
        special: true
      }
    ]
  },

  {
    id: "aizawa",
    name: "相澤仁美",
    image: "aizawa.png",
    finishVoice: "aizawa.mp3",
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
        sound: "smile.mp3"
      },
      {
        name: "ウインク",
        power: 15,
        desc: "華やかなアピール",
        sound: "wink.mp3"
      },
      {
        name: "魅惑のポーズ",
        power: 19,
        desc: "堂々としたポージング",
        sound: "pose.mp3"
      },
      {
        name: "スペシャルステージ",
        power: 27,
        desc: "フィニッシュ技",
        sound: "special.mp3",
        special: true
      }
    ]
  },

  {
    id: "nemoto",
    name: "根本はるみ",
    image: "nemoto.png",
    finishVoice: "nemoto.mp3",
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
        sound: "smile.mp3"
      },
      {
        name: "ウインク",
        power: 15,
        desc: "華やかなアピール",
        sound: "wink.mp3"
      },
      {
        name: "魅惑のポーズ",
        power: 19,
        desc: "堂々としたポージング",
        sound: "pose.mp3"
      },
      {
        name: "スペシャルステージ",
        power: 27,
        desc: "フィニッシュ技",
        sound: "special.mp3",
        special: true
      }
    ]
  },

  {
    id: "megumi",
    name: "MEGUMI",
    image: "megumi.png",
    finishVoice: "megumi.mp3",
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
        sound: "smile.mp3"
      },
      {
        name: "ウインク",
        power: 15,
        desc: "華やかなアピール",
        sound: "wink.mp3"
      },
      {
        name: "魅惑のポーズ",
        power: 19,
        desc: "堂々としたポージング",
        sound: "pose.mp3"
      },
      {
        name: "スペシャルステージ",
        power: 27,
        desc: "フィニッシュ技",
        sound: "special.mp3",
        special: true
      }
    ]
  },

  {
    id: "shinozaki",
    name: "篠崎愛",
    image: "shinozaki.png",
    finishVoice: "shinozaki.mp3",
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
        sound: "smile.mp3"
      },
      {
        name: "ウインク",
        power: 15,
        desc: "華やかなアピール",
        sound: "wink.mp3"
      },
      {
        name: "魅惑のポーズ",
        power: 19,
        desc: "堂々としたポージング",
        sound: "pose.mp3"
      },
      {
        name: "スペシャルステージ",
        power: 27,
        desc: "フィニッシュ技",
        sound: "special.mp3",
        special: true
      }
    ]
  },

  {
    id: "wachi",
    name: "わちみなみ",
    image: "wachi.png",
    finishVoice: "wachi.mp3",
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
        sound: "smile.mp3"
      },
      {
        name: "ウインク",
        power: 15,
        desc: "華やかなアピール",
        sound: "wink.mp3"
      },
      {
        name: "魅惑のポーズ",
        power: 19,
        desc: "堂々としたポージング",
        sound: "pose.mp3"
      },
      {
        name: "スペシャルステージ",
        power: 27,
        desc: "フィニッシュ技",
        sound: "special.mp3",
        special: true
      }
    ]
  }
];
