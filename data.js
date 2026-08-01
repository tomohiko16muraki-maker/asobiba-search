// あそび場・イベント リサーチ結果
// このファイルは月・金のスケジュールタスクが自動更新します（手動編集も可）
// ageRange はあくまで「目安」。多少外れても楽しめることが多いので参考程度に。
window.ASOBIBA_DATA = {
  updated: "2026-08-01",
  pref: "岐阜県",
  city: "岐阜市",
  items: [
    // ================= 岐阜市内のイベント・体験（日付あり） =================
    {
      id: "gifu-kagakukan-kyoryu-0718",
      mapQuery: "岐阜市科学館",
      tags: ["恐竜"],
      type: "exp",
      pref: "岐阜県",
      title: "岐阜市科学館 夏の特別展「はっけん！たいけん！恐竜ランド」",
      place: "岐阜市 科学館",
      desc: "恐竜ロボットや骨格展示、3Dシアター、化石発掘体験、恐竜ライド、色塗り、トリックアート。4歳ごろが一番はしゃげる内容。3歳以上500円／高校生以上1,000円。9:30〜17:30（入館17:00まで）。",
      ageRange: "3歳〜（0歳は抱っこで同伴可）",
      date: "2026-08-01",
      endDate: "2026-08-30",
      dateLabel: "〜2026年8月30日(日)まで",
      url: "https://www.city.gifu.lg.jp/kankoubunka/kagakukan/1005525/1015992.html"
    },
    {
      id: "gifu-nagaragawa-hanabi-0808",
      mapQuery: "岐阜市 長良橋",
      type: "event",
      pref: "岐阜県",
      title: "第4回 ぎふ長良川花火大会",
      place: "岐阜市 長良川河畔（長良橋下流〜金華橋上流）",
      desc: "岐阜市最大の花火大会。19:30〜20:40頃。有料観覧席は事前チケット制。※0歳には音が大きいので、離れた場所や車内から見るのがおすすめ。",
      ageRange: "全年齢",
      date: "2026-08-08",
      dateLabel: "2026年8月8日(土) 19:30〜20:40頃",
      url: "https://www.gifucvb.or.jp/event/detail_summer.php?eid=00107&calendar_keisai=1"
    },
    {
      id: "gifu-mokuyukan-woodprog-0801",
      mapQuery: "ぎふ木遊館",
      type: "exp",
      pref: "岐阜県",
      title: "ぎふ木遊館 木育プログラム（こっぱーTOY・スプーン作り等）",
      place: "岐阜市 ぎふ木遊館",
      desc: "こっぱーTOY・田舟の笛・朴ノ木のスプーン作り・木型を使ったベンガラ染めなど。0歳も館内で遊べるので、上の子が体験する間も過ごしやすい。",
      ageRange: "0歳〜（プログラムにより対象あり）",
      date: "2026-08-01",
      endDate: "2026-08-08",
      dateLabel: "2026年8月1日(土)〜8日(土)",
      url: "https://mokuyukan.pref.gifu.lg.jp/"
    },
    {
      id: "gifu-slipware-0808",
      type: "exp",
      pref: "岐阜県",
      title: "スリップウェア技法でお皿デザイン ワークショップ",
      place: "岐阜市",
      desc: "スリップウェア技法でお皿をデザインするワークショップ。ものづくり体験。※対象年齢は要確認。",
      ageRange: "要確認",
      date: "2026-08-08",
      dateLabel: "2026年8月8日(土)",
      url: "https://iko-yo.net/events?category_ids%5B%5D=65&prefecture_ids%5B%5D=21"
    },

    // ================= 近隣（各務原・多治見・羽島ほか）のイベント =================
    {
      id: "aeon-kakamigahara-kobito-0822",
      mapQuery: "イオンモール各務原",
      tags: ["キャラクター"],
      type: "event",
      pref: "岐阜県",
      title: "こびとづかん 見つけた！こびと迷路アドベンチャー",
      place: "各務原市 イオンモール各務原インター",
      desc: "ふわふわのエアー迷路にかくれたコビトを探すイベント。スタンプラリー、なりきりフォトスポット、高さ2mのカクレモモジリも登場。10:00〜17:00（最終受付16:30）。",
      ageRange: "幼児〜",
      date: "2026-08-22",
      endDate: "2026-08-23",
      dateLabel: "2026年8月22日(土)〜23日(日)",
      url: "https://www.kobitos.com/post/snb-kagamihara202608"
    },
    {
      id: "tajimi-miffy-0801",
      mapQuery: "多治見市 こども陶器博物館",
      tags: ["キャラクター"],
      type: "event",
      pref: "岐阜県",
      title: "ミッフィーとこどものじかん",
      place: "多治見市 こども陶器博物館",
      desc: "ミッフィーをテーマにした企画展。会期が長いので予定を合わせやすい。キャラクター好きの子におすすめ。",
      ageRange: "幼児〜",
      date: "2026-08-01",
      endDate: "2026-11-23",
      dateLabel: "2026年8月1日(土)〜11月23日(月)",
      url: "https://iko-yo.net/events?prefecture_ids%5B%5D=21"
    },
    {
      id: "kakamigahara-hanabi-0801",
      mapQuery: "各務原市 木曽川河畔",
      type: "event",
      pref: "岐阜県",
      title: "日本ライン夏まつり ロングラン花火",
      place: "各務原市（木曽川河畔）",
      desc: "犬山城を背景に毎日打ち上がる花火。期間中いつでも見られるので予定を組みやすい。無料。※0歳には音が大きいので離れた場所からがおすすめ。",
      ageRange: "全年齢",
      date: "2026-08-01",
      endDate: "2026-08-10",
      dateLabel: "2026年8月1日(土)〜10日(月)",
      url: "https://iko-yo.net/events?prefecture_ids%5B%5D=21"
    },
    {
      id: "kakamigahara-takezaiku-0801",
      type: "exp",
      pref: "岐阜県",
      title: "音を楽しむ竹細工（鳥笛・ミニ鉄砲づくり）",
      place: "各務原市",
      desc: "竹で鳥笛やミニ鉄砲を作る体験。手を動かす遊びが好きな子に。期間が長く、いつでも参加しやすい。",
      ageRange: "幼児〜（保護者と一緒に）",
      date: "2026-08-01",
      endDate: "2026-08-21",
      dateLabel: "2026年8月1日(土)〜21日(金)",
      url: "https://iko-yo.net/events?prefecture_ids%5B%5D=21"
    },
    {
      id: "gifu-kodomonokuni-tougei-0809",
      mapQuery: "岐阜県こどもの国",
      type: "exp",
      pref: "岐阜県",
      title: "陶芸体験（オリジナルのお皿づくり）",
      place: "各務原市 岐阜県こどもの国",
      desc: "オリジナルのお皿を作れる陶芸体験。親子で楽しめる。園内に遊具もあるので、体験の前後に遊べる。",
      ageRange: "幼児〜（要確認）",
      date: "2026-08-09",
      dateLabel: "2026年8月9日(日)",
      url: "https://iko-yo.net/events?prefecture_ids%5B%5D=21"
    },
    {
      id: "mizuho-dcm-diy-0808",
      mapQuery: "DCM21瑞穂店",
      type: "exp",
      pref: "岐阜県",
      title: "DCM21瑞穂店 DIYイベント",
      place: "瑞穂市 DCM21瑞穂店",
      desc: "初心者向けのDIYワークショップ。月内に複数日開催されているので、都合の良い日を選びやすい。予約受付中。",
      ageRange: "幼児〜（保護者と一緒に）",
      date: "2026-08-08",
      endDate: "2026-08-09",
      dateLabel: "2026年8月8日(土)・9日(日) ほか月内に複数日",
      url: "https://iko-yo.net/events?prefecture_ids%5B%5D=21"
    },
    {
      id: "hashima-kodomo-bijutsukan-0718",
      type: "exp",
      pref: "岐阜県",
      title: "はしま☆こどもびじゅつかん",
      place: "羽島市",
      desc: "大きな紙に自由に絵を描いたり、町屋を作ったりできるワークショップ。完全無料で、汚れてもよい服なら0歳連れでも過ごしやすい。",
      ageRange: "幼児〜",
      date: "2026-08-01",
      endDate: "2026-08-02",
      dateLabel: "〜2026年8月2日(日)まで",
      url: "https://iko-yo.net/events?prefecture_ids%5B%5D=21"
    },
    {
      id: "minokamo-tomushi-0718",
      mapQuery: "MEGAドン・キホーテ美濃加茂店",
      tags: ["動物"],
      type: "event",
      pref: "岐阜県",
      title: "TOMUSHIのカブクワすごいぞ!!",
      place: "美濃加茂市 MEGAドン・キホーテ美濃加茂店",
      desc: "カブトムシ・クワガタムシとふれあって撮影できる。虫に興味が出てくる年頃にぴったり。買い物ついでに立ち寄れる。",
      ageRange: "幼児〜",
      date: "2026-08-01",
      endDate: "2026-08-02",
      dateLabel: "〜2026年8月2日(日)まで",
      url: "https://iko-yo.net/events?prefecture_ids%5B%5D=21"
    },
    {
      id: "gifu-natsu-taiken-2026",
      type: "event",
      pref: "岐阜県",
      title: "夏の体験ガイド（岐阜咲楽 まとめ）",
      place: "岐阜県内 各所",
      desc: "2026年 夏の親子向け体験イベントのまとめ特集。近隣の最新イベントをまとめてチェックできる。",
      ageRange: "幼児〜",
      url: "https://gifu.mediajapan.jp/newentry-familyevent-digest/"
    },

    // ================= テーマ別（乗り物・動物・恐竜） =================
    {
      id: "gifu-chikusan-center",
      tags: ["動物"],
      type: "play",
      pref: "岐阜県",
      title: "岐阜市畜産センター公園",
      place: "岐阜市 椿洞",
      desc: "牛・ポニー・木曽馬・ブタ・やぎ・羊・うさぎ・あひる・鶏とふれあえる。入場も駐車場も無料。35,000㎡の芝生広場と遊具もあり、動物を見たあと思いきり走れる。乗馬（有料）も。8:30〜18:00（4〜9月）。",
      ageRange: "0歳〜",
      url: "https://chikusan-center.com/"
    },
    {
      id: "kakamigahara-sorahaku",
      mapQuery: "岐阜かかみがはら航空宇宙博物館",
      tags: ["乗り物"],
      type: "play",
      pref: "岐阜県",
      title: "岐阜かかみがはら航空宇宙博物館（空宙博）",
      place: "各務原市 下切町",
      desc: "本物の飛行機・ヘリコプターを50機以上展示（実機展示数は国内最多）。ジェット機や旅客機のシミュレータ、体を使って「はやぶさ2」を操作する展示も。中学生以下は無料。",
      ageRange: "0歳〜（4歳ごろから特に楽しめる）",
      url: "https://www.pref.gifu.lg.jp/site/ken-shisetsu/129200.html"
    },
    {
      id: "mizunami-kaseki-museum",
      mapQuery: "瑞浪市化石博物館",
      tags: ["恐竜"],
      type: "play",
      pref: "岐阜県",
      title: "瑞浪市化石博物館（化石発掘体験）",
      place: "瑞浪市",
      desc: "恐竜の骨格標本が子どもに人気。受付をすれば追加料金なしで、車で3分の土岐川河原「野外学習地」での化石発掘体験ができる。大人200円・高校生まで無料。",
      ageRange: "幼児〜（発掘は保護者と一緒に）",
      url: "https://www.city.mizunami.lg.jp/kankou_bunka/1004960/kaseki_museum/index.html"
    },
    {
      id: "nagaragawa-tetsudo",
      mapQuery: "長良川鉄道 美濃太田駅",
      tags: ["乗り物"],
      type: "play",
      pref: "岐阜県",
      title: "長良川鉄道（観光列車「ながら」）",
      place: "美濃加茂市〜郡上市（美濃太田駅 発）",
      desc: "長良川沿いをのんびり走るローカル鉄道。観光列車「ながら」やイベント列車も運行。電車好きの子に。普通列車なら気軽に短区間だけ乗るのもおすすめ。",
      ageRange: "0歳〜",
      url: "https://www.kankou-gifu.jp/spot/detail_1174.html"
    },

    // ================= 岐阜市内の施設（無料中心・通年） =================
    {
      id: "gifu-dreamtheater",
      type: "play",
      pref: "岐阜県",
      title: "ドリームシアター岐阜",
      place: "岐阜市 明徳町",
      desc: "市の児童文化施設。4・5階の子どもフロアで手作り遊具・クラフト体験・楽器遊びができる。土足禁止エリアがあり、ねんね・ハイハイの子でも安心。幼児は無料。人形劇やファミリー劇場などの催しも多い。",
      ageRange: "0歳〜",
      url: "https://gikyobun.or.jp/dtg/events/"
    },
    {
      id: "gifu-mediacosmos",
      mapQuery: "ぎふメディアコスモス",
      type: "play",
      pref: "岐阜県",
      title: "みんなの森 ぎふメディアコスモス（中央図書館）",
      place: "岐阜市 司町",
      desc: "木の天蓋が印象的な図書館。こどもコーナーが広く、おはなし会も定期開催。無料で長く過ごせるので雨の日の定番に。ドリームシアター岐阜のすぐ近く。",
      ageRange: "0歳〜（回により対象あり）",
      url: "https://g-mediacosmos.jp/lib/information/children/event"
    },
    {
      id: "gifu-tsunagute",
      mapQuery: "岐阜市 ツナグテ 柳ケ瀬",
      type: "play",
      pref: "岐阜県",
      title: "ツナグテ（柳ケ瀬子育て支援施設）",
      place: "岐阜市 柳ケ瀬",
      desc: "市の子育て支援施設。高さ3mのネット遊具・クライミング・ボールプール・はいはいパーク。上の子は大型遊具、下の子ははいはいパークと分けて遊べる。一時預かりもあり。",
      ageRange: "0歳〜就学前",
      url: "https://iko-yo.net/facilities?prefecture_ids%5B%5D=21"
    },
    {
      id: "gifu-mokuyukan",
      type: "play",
      pref: "岐阜県",
      title: "ぎふ木遊館",
      place: "岐阜市 学園町",
      desc: "0歳から遊べる木育施設。木の温もりの中で五感を使って全身で遊べる。雨の日でも安心で、上の子も下の子も同時に楽しめる。",
      ageRange: "0歳〜",
      url: "https://mokuyukan.pref.gifu.lg.jp/"
    },
    {
      id: "gifu-uzura-jidocenter",
      type: "play",
      pref: "岐阜県",
      title: "サンフレンドうずら児童センター",
      place: "岐阜市",
      desc: "2階建て。多目的ホール・遊戯室・幼児室・図書学習室・おもちゃ図書館。授乳スペースと乳児ベッドがあるので0歳連れでも安心。無料。",
      ageRange: "0歳〜",
      url: "https://iko-yo.net/facilities?city_ids%5B%5D=421001&genre_ids%5B%5D=33&prefecture_ids%5B%5D=21"
    },
    {
      id: "gifu-nishi-jidocenter",
      type: "play",
      pref: "岐阜県",
      title: "西児童センター",
      place: "岐阜市（JR西岐阜駅 徒歩8分）",
      desc: "駅から歩ける児童センター。おもちゃ図書館を併設していて、いろいろなおもちゃを試せる。無料。",
      ageRange: "0歳〜",
      url: "https://iko-yo.net/facilities?city_ids%5B%5D=421001&genre_ids%5B%5D=33&prefecture_ids%5B%5D=21"
    },
    {
      id: "gifu-nagara-jidocenter",
      type: "play",
      pref: "岐阜県",
      title: "長良児童センター",
      place: "岐阜市 長良",
      desc: "日当たりがよく明るい雰囲気。図書学習室・遊戯室に加えて幼児向けスペースがあり、小さい子でも落ち着いて遊べる。無料。",
      ageRange: "0歳〜",
      url: "https://iko-yo.net/facilities?city_ids%5B%5D=421001&genre_ids%5B%5D=33&prefecture_ids%5B%5D=21"
    },
    {
      id: "gifu-kano-jidocenter",
      type: "play",
      pref: "岐阜県",
      title: "加納児童センター",
      place: "岐阜市（岐阜駅から徒歩15分・加納西小学校隣）",
      desc: "乳幼児向けのおもちゃが豊富な児童センター。幼児向けの行事や親子の集まりが定期的に開かれている。無料。",
      ageRange: "0歳〜",
      url: "https://www.wakokai.ed.jp/kano-jido/"
    },
    {
      id: "gifu-higashi-jidocenter",
      type: "play",
      pref: "岐阜県",
      title: "東児童センター",
      place: "岐阜市",
      desc: "遊戯室・図書室に加え、乳幼児が安心して遊べる幼児室を設置。子育て支援の集まりも実施。無料。",
      ageRange: "0歳〜",
      url: "https://iko-yo.net/facilities?city_ids%5B%5D=421001&genre_ids%5B%5D=33&prefecture_ids%5B%5D=21"
    },
    {
      id: "gifu-nagamori-jidocenter",
      type: "play",
      pref: "岐阜県",
      title: "長森児童センター",
      place: "岐阜市 野一色",
      desc: "国道からアクセスしやすく駐車場あり。すぐ近くに野一色公園があるので、室内で遊んだあと外でも遊べる。無料。",
      ageRange: "0歳〜",
      url: "https://iko-yo.net/facilities?city_ids%5B%5D=421001&genre_ids%5B%5D=33&prefecture_ids%5B%5D=21"
    },
    {
      id: "gifu-bairin-jidokan",
      type: "play",
      pref: "岐阜県",
      title: "梅林児童館",
      place: "岐阜市 梅林（金竜公園 隣接）",
      desc: "金竜公園に隣接した児童館。自然に恵まれた環境で、公園遊びとセットにしやすい。無料。",
      ageRange: "0歳〜",
      url: "https://iko-yo.net/facilities?city_ids%5B%5D=421001&genre_ids%5B%5D=33&prefecture_ids%5B%5D=21"
    },
    {
      id: "gifu-niconico",
      mapQuery: "岐阜市 MASA21",
      type: "play",
      pref: "岐阜県",
      title: "地域コミュニティセンター nico nico",
      place: "岐阜市（ショッピングセンター MASA21 北館4階）",
      desc: "ショッピングセンター内にあるので、買い物ついでに立ち寄れる。天気が悪い日の短時間のおでかけに便利。無料。",
      ageRange: "0歳〜",
      url: "https://iko-yo.net/facilities?city_ids%5B%5D=421001&genre_ids%5B%5D=33&prefecture_ids%5B%5D=21"
    },
    {
      id: "gifu-yuzuriha",
      mapQuery: "岐阜市 黒野こども園",
      type: "play",
      pref: "岐阜県",
      title: "子育て支援センター ゆずりは",
      place: "岐阜市 黒野（黒野こども園内）",
      desc: "0歳〜未就園児と保護者が使える無料のひろば。平日9:30〜15:00開放。保育士に相談もできる。下の子と2人のときに行きやすい。",
      ageRange: "0歳〜就学前",
      url: "https://iko-yo.net/facilities?prefecture_ids%5B%5D=21&tags%5B%5D=%E5%AD%90%E8%82%B2%E3%81%A6%E6%94%AF%E6%8F%B4%E3%82%BB%E3%83%B3%E3%82%BF%E3%83%BC"
    },
    {
      id: "gifu-jidokan-list",
      type: "play",
      pref: "岐阜県",
      title: "岐阜市の児童館・児童センター 一覧",
      place: "岐阜市 全域",
      desc: "岐阜市には他にも岩野田・本郷・日光・サンフレンドみわ・柳津などの児童センターがあり、いずれも無料。一番近い施設を探すときに。",
      ageRange: "0歳〜",
      url: "https://iko-yo.net/facilities?city_ids%5B%5D=421001&genre_ids%5B%5D=33&prefecture_ids%5B%5D=21"
    },
    {
      id: "gifu-kidsland-yanaizu",
      type: "play",
      pref: "岐阜県",
      title: "キッズランドUS 岐阜柳津店",
      place: "岐阜市 柳津",
      desc: "0歳〜小6対象。スーパージャングルジムで思いきり体を動かせる室内遊び場（有料）。",
      ageRange: "0歳〜小6",
      url: "https://kids.rurubu.jp/article/152572/"
    },

    // ================= 近隣の遊び場（通年） =================
    {
      id: "gifu-kodomonokuni",
      type: "play",
      pref: "岐阜県",
      title: "岐阜県こどもの国",
      place: "各務原市",
      desc: "県営の大型児童公園。遊具や芝生広場があり、体験教室も随時開催。1日ゆっくり過ごせる。",
      ageRange: "0歳〜",
      url: "https://iko-yo.net/facilities?prefecture_ids%5B%5D=21"
    },
    {
      id: "gifu-kankyorakuen",
      mapQuery: "河川環境楽園 オアシスパーク",
      tags: ["動物"],
      type: "play",
      pref: "岐阜県",
      title: "河川環境楽園（オアシスパーク）",
      place: "各務原市",
      desc: "水遊び・大型遊具・水族館アクアトトぎふ併設。屋内エリアもあるので天気が変わっても対応できる。1日おでかけ向き。",
      ageRange: "0歳〜",
      url: "https://kankyorakuen.jp/event/"
    },
    {
      id: "kakamigahara-library-ohanashi",
      mapQuery: "各務原市立中央図書館",
      type: "play",
      pref: "岐阜県",
      title: "各務原市立中央図書館（おはなし会）",
      place: "各務原市",
      desc: "絵本の読み聞かせ「おはなし会」を定期開催。無料で、0歳向けの回が設けられていることも。開催日は図書館のイベントカレンダーで確認を。",
      ageRange: "0歳〜（回により対象あり）",
      url: "https://library.city.kakamigahara.gifu.jp/?page_id=176"
    },
    {
      id: "gifu-mori-wakuwaku",
      type: "play",
      pref: "岐阜県",
      title: "森のわくわくの庭 輪之内店",
      place: "安八郡輪之内町",
      desc: "「創る・考える・遊ぶ」がテーマの体験型室内遊び場。段ボール工作や造形遊び、大型遊具。工作好きな子にぴったり。",
      ageRange: "0歳〜",
      url: "https://www.asoview.com/note/5429/"
    },
    {
      id: "gifu-pureheart-ogaki",
      type: "play",
      pref: "岐阜県",
      title: "ピュアハートキッズランド イオンモール大垣",
      place: "大垣市 イオンモール大垣内",
      desc: "ショッピングモール内の大型室内遊び場。多彩な遊具で安全に遊べる。買い物ついでに立ち寄りやすい。",
      ageRange: "0歳〜",
      url: "https://www.nap-camp.com/mag/81927"
    }
  ]
};
