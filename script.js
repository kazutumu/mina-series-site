const coverPath = "";

const dailyBooks = [
  { label: "ミナの日常 第001巻", title: "ミナの日常：帰り道のちいさな帆", cover: "nichijo-001.jpg", asin: "B0HN74N3P8", description: "学生のミナが身近な景色の小さな気配に出会う、新しい絵本シリーズの第1巻。" },
  { label: "ミナの日常 第002巻", title: "ミナの日常：ベンチの乾いたところ", cover: "nichijo-002.jpg", asin: "B0HNGVQ3K5", description: "雨あがりの帰り道、ミナが見つけたベンチの乾いた場所。小鳥と過ごす、ひと休みの物語。" },
  { label: "ミナの日常 第003巻", title: "ミナの日常：窓ぎわのひなた番", cover: "nichijo-003.jpg", asin: "B0HNH3FBNZ", description: "本を持ったミナと猫が、窓ぎわのひなたを半分こ。少しずつ動く光を追う、読書のひととき。" },
  { label: "ミナの日常 第004巻", title: "ミナの日常：落ち葉の待ち合わせ", cover: "nichijo-004.jpg", asin: "B0HP8WZJ3T", description: "石垣のそばに集まった色とりどりの落ち葉。風に動く葉っぱを見守る、森の小道の小さな出来事。" },
  { label: "ミナの日常 第005巻", title: "ミナの日常：雨あがりの小さな音", cover: "nichijo-005.jpg", asin: "B0HP8N4Q9T", description: "雨がやんだ森に残る、しずくの小さな音。耳をすませたミナが、葉っぱや枝先の気配を見つける第5巻。" },
  { label: "ミナの日常 第006巻", title: "ミナの日常：草の実の乗客", cover: "nichijo-006.jpg", asin: "B0HPZ3Z4HS", description: "スカートの裾に、いつの間にか乗っていた草の実。小さな乗客をそっと降ろす、帰り道の物語。" },
  { label: "ミナの日常 第007巻", title: "ミナの日常：小道のゆっくりさん", cover: "nichijo-007.jpg", asin: "B0HPZBLJJX", description: "湿った小道を横切るかたつむりに道をあけ、ゆっくり待つミナ。足もとで出会った、小さな通行人の物語。" },
  { label: "ミナの日常 第008巻", title: "ミナの日常：足もとの青い空", cover: "nichijo-008.jpg", asin: "B0HQVWMLFR", description: "雨のあとの水たまりに映る青い空と白い雲。しずくに揺れる足もとの空を、ミナがそっと見つめる物語。" },
  { label: "ミナの日常 第009巻", title: "ミナの日常：ふたりで持つかご", cover: "nichijo-009.jpg", asin: "B0HQW774PG", description: "顔なじみのルカと、りんごのかごを一緒に運ぶミナ。歩幅と足音を合わせながら、おしゃべりを楽しむ帰り道。" },
  { label: "ミナの日常 第010巻", title: "ミナの日常：風のとかし屋さん", cover: "nichijo-010.jpg", asin: "B0HRRLKP51", description: "髪を整えるたび、ふわりと吹いてくる小道の風。気まぐれな風とのやりとりに、ミナが思わず笑う物語。" },
  { label: "ミナの日常 第011巻", title: "ミナの日常：葉っぱの小さな窓", cover: "nichijo-011.jpg", asin: "B0HSKTWK6Y", description: "落ち葉にあいた小さな穴から、空や白い花をのぞくミナ。葉っぱ一枚で、いつもの景色が少し変わります。" },
  { label: "ミナの日常 第012巻", title: "ミナの日常：すれちがいの足ぶみ", cover: "nichijo-012.jpg", asin: "B0H2T3GFHR", description: "小道で出会ったミナとルカ。道を譲るたびに同じほうへ動いてしまい、朝のあいさつが少し長くなります。" },
  { label: "ミナの日常 第013巻", title: "ミナの日常：どんぐりのかくれんぼ", cover: "nichijo-013.jpg", asin: "B0HTXGXL79", description: "森の小道で、どんぐりが落ち葉の中にころん。葉っぱを一枚ずつめくるミナが、小さな石やてんとうむしに出会います。" },
  { label: "ミナの日常 第014巻", title: "ミナの日常：小枝のりっぱなひげ", cover: "nichijo-014.jpg", asin: "B0HWZH7CH2", description: "道ばたの小枝をひげにして、ルカがすました顔でごあいさつ。ミナもまじめな顔でおじぎをしますが、ふたりはいつまで笑わずにいられるでしょう。" },
  { label: "ミナの日常 第015巻", title: "ミナの日常：石ころのパン屋さん", cover: "nichijo-015.jpg", asin: "B0HTK7TBDY", description: "丸い石ころ、細長い石ころ。木かげでパン屋さんごっこを始めたミナの前で、丸いパンがころころと転がり出します。" }
];

const dailySideBooks = [
  { label: "ミナの日常 外伝 第001巻", title: "ミナの日常 外伝：持ち手のあいだ", cover: "nichijo-side-001.jpg", asin: "B0HRR5BKCY", description: "日常第001〜010巻を振り返る別のまなざし。りんごのかごを主役に、持ち手に伝わる重さとぬくもり、ふたりの歩幅を描きます。" }
];

const moriLabBooks = [
  { label: "森研究所の漫画 第1巻", title: "保護担当のある一日：研究員、また無理してない？", cover: "guardian-comic-01.jpg", asin: "B0HMYVZXDG", amazonLabel: "Kindle版を見る", description: "森研究所の研究員を見守る保護担当。その一日を描いた漫画の第1巻です。" },
  { label: "森研究所の漫画 第2巻", title: "保護担当のある一日：ベンチまでの寄り道", cover: "guardian-comic-02-winter.jpg", asin: "B0HTXN6PBW", amazonLabel: "Kindle版を見る", description: "保護担当の一日を描く漫画の第2巻。ベンチまでの寄り道を描きます。" },
  { label: "森研究所の漫画 第3巻", title: "保護担当のある一日：窓を開ける理由", cover: "guardian-comic-03.jpg", asin: "B0HVX59ZGV", amazonLabel: "Kindle版を見る", description: "雪の朝、窓を開ける保護担当。冬の研究所で過ごす、何気ない日々を描いた第3巻。" },
  { label: "森研究所の漫画 第4巻", title: "保護担当のある一日：贈り物です", cover: "guardian-comic-04.jpg", asin: "B0HVX85Z5D", amazonLabel: "Kindle版を見る", description: "春の花屋で選んだ淡いピンクのラナンキュラス。保護担当は、その一輪を誰に贈るのでしょう。" }
];

const mainBooks = [
  { no: 1, slug: "hoshi-pocket", title: "ほしをしまったポケット", theme: "ちいさな勇気の絵本", group: "1-10" },
  { no: 2, slug: "mina-mamorigiri", title: "ミナとまもりぎり", theme: "見えないやさしさの絵本", group: "1-10" },
  { no: 3, slug: "mina-shizuku", title: "ミナとしずくのこえ", theme: "しずかに聴く絵本", group: "1-10" },
  { no: 4, slug: "mina-komorebi", title: "ミナとこもれびのみち", theme: "光の道をたどる絵本", group: "1-10" },
  { no: 5, slug: "mina-kodama", title: "ミナとこだまの森", theme: "返ってくる声の絵本", group: "1-10" },
  { no: 6, slug: "mina-kaze", title: "ミナとかぜのてがみ", theme: "風が届ける絵本", group: "1-10" },
  { no: 7, slug: "mina-akari", title: "ミナとあかりのまど", theme: "窓辺のあかりの絵本", group: "1-10" },
  { no: 8, slug: "mina-niji", title: "ミナとにじのかけら", theme: "色を見つける絵本", group: "1-10" },
  { no: 9, slug: "mina-kumo", title: "ミナとくものまど", theme: "空をながめる絵本", group: "1-10" },
  { no: 10, slug: "mina-hokori", title: "ミナとほこりのひかり", theme: "小さな光を見る絵本", group: "1-10" },
  { no: 11, slug: "mina-namae-kusa", title: "ミナとなまえのない草", theme: "名づけないまなざしの絵本", group: "11-19" },
  { no: 12, slug: "mina-asatsuyu-tegami", title: "ミナとあさつゆのてがみ", theme: "朝のしるしを読む絵本", group: "11-19" },
  { no: 13, slug: "mina-chiisana-tori", title: "ミナとちいさな鳥", theme: "そっと近づく絵本", group: "11-19" },
  { no: 14, slug: "mina-nemuru-cho", title: "ミナとねむるちょう", theme: "眠りのそばにいる絵本", group: "11-19" },
  { no: 15, slug: "mina-tsuki-nioi", title: "ミナと月のにおい", theme: "見えない気配の絵本", group: "11-19" },
  { no: 16, slug: "mina-ishikoro-kioku", title: "ミナと石ころのきおく", theme: "小さな記憶の絵本", group: "11-19" },
  { no: 17, slug: "mina-ari-michi", title: "ミナとありの道", theme: "足元の道をたどる絵本", group: "11-19" },
  { no: 18, slug: "mina-nekko-no-te", title: "ミナとねっこの手", theme: "地面の下にふれる絵本", group: "11-19", searchQuery: "ミナ ねっこ 手" },
  { no: 19, slug: "mina-hiru-no-hoshi", title: "ミナとひるの星", theme: "見えない星を探す絵本", group: "11-19" },
  { no: 20, slug: "mina-hoshi-no-shita-no-kusa", title: "ミナと星の下の草", theme: "遠くと近くを見つめる絵本", group: "20-25" },
  { no: 21, slug: "mina-asa-no-shirushi", title: "ミナと朝のしるし", theme: "見えなくなったものの絵本", group: "20-25" },
  { no: 22, slug: "mina-genkan-no-hana", title: "ミナと玄関の花", theme: "外と中が出会う絵本", group: "20-25" },
  { no: 23, slug: "mina-tadaima-no-oto", title: "ミナとただいまの音", theme: "帰ってきた場所の絵本", group: "20-25" },
  { no: 24, slug: "mina-kabin-no-mizu", title: "ミナと花びんの水", theme: "静かな水の小さな絵本", group: "20-25" },
  { no: 25, slug: "mina-mado-no-shizuku", title: "ミナと窓のしずく", theme: "小さなしずくに映る絵本", group: "20-25" },
  { no: 26, slug: "mina-shizuku-no-ato", title: "ミナとしずくのあと", theme: "消えたあとを見つめる絵本", group: "26-32" },
  { no: 27, slug: "mina-hikari-no-hosoi-sen", title: "ミナと光のほそい線", theme: "次の道が見える絵本", group: "26-32" },
  { no: 28, slug: "mina-curtain-no-kaze", title: "ミナとカーテンの風", theme: "外が少し近づく絵本", group: "26-32" },
  { no: 29, slug: "mina-mado-no-muko-no-mushi-no-koe", title: "ミナと窓のむこうの虫の声", theme: "見えない声に季節を感じる絵本", group: "26-32" },
  { no: 30, slug: "mina-asa-no-soto", title: "ミナと朝の外", theme: "窓のむこうへ出る絵本", group: "26-32" },
  { no: 31, slug: "mina-asa-no-kage", title: "ミナと朝のかげ", theme: "ついてくる影の絵本", group: "26-32" },
  { no: 32, slug: "mina-kusa-no-kusuguri", title: "ミナと草のくすぐり", theme: "そっとふれる外の絵本", group: "26-32" },
  { no: 33, slug: "mina-nureta-kutsu", title: "ミナとぬれたくつ", theme: "外が足もとについてくる絵本", group: "33-40" },
  { no: 34, slug: "mina-chiisana-ashiato", title: "ミナと小さな足あと", theme: "歩いたあとを見つめる絵本", group: "33-40" },
  { no: 35, slug: "mina-ishi-no-hikari", title: "ミナと石のひかり", theme: "足もとの光を見る絵本", group: "33-40" },
  { no: 36, slug: "mina-happa-no-sukima", title: "ミナと葉っぱのすきま", theme: "すきまから空を見る絵本", group: "33-40" },
  { no: 37, slug: "mina-happa-no-kage", title: "ミナと葉っぱのかげ", theme: "光と影がふれてくる絵本", group: "33-40" },
  { no: 38, slug: "mina-kumo-no-hashi", title: "ミナと雲のはし", theme: "動いていく白いところの絵本", group: "33-40" },
  { no: 39, slug: "mina-sora-no-aoi-tokoro", title: "ミナと空の青いところ", theme: "何もないような広さの絵本", group: "33-40" },
  { no: 40, slug: "mina-sora-no-hajimari", title: "ミナと空のはじまり", theme: "ここにも続く空の絵本", group: "33-40" },
  { no: 41, slug: "mina-sora-no-iro", title: "ミナと空の色", theme: "遠くにある色も、近くのものに少しずつ映っている絵本", group: "41-47" },
  { no: 42, slug: "mina-sora-no-yuragi", title: "ミナと空のゆらぎ", theme: "同じ色の小さなゆらぎを見つめる絵本", group: "41-47" },
  { no: 43, slug: "mina-hikari-no-hohoemi", title: "ミナと光のほほえみ", theme: "光が心を少しやわらかくする絵本", group: "41-47" },
  { no: 44, slug: "mina-hikari-no-ato", title: "ミナと光のあと", theme: "消えたあとに残る明るさの絵本", group: "41-47" },
  { no: 45, slug: "mina-asa-no-nioi", title: "ミナと朝のにおい", theme: "見えない朝のしるしを感じる絵本", group: "41-47" },
  { no: 46, slug: "mina-tooku-no-oto", title: "ミナと遠くの音", theme: "見えないところから届く音の絵本", group: "41-47" },
  { no: 47, slug: "mina-kaze-no-katachi", title: "ミナと風のかたち", theme: "見えない風のかたちを見つける絵本", group: "41-47" },
  { no: 48, slug: "mina-kage-no-ondo", title: "ミナと影の温度", theme: "影の涼しさとやわらかさを知る絵本", group: "48-56" },
  { no: 49, slug: "mina-michi-no-kehai", title: "ミナと道の気配", theme: "まだ歩いていない道の気配を感じる絵本", group: "48-56" },
  { no: 50, slug: "mina-sekai-no-iriguchi", title: "ミナと世界の入口", theme: "世界へ入っていく入口を見つける絵本", group: "48-56" },
  { no: 51, slug: "mina-mukou-no-hikari", title: "ミナとむこうの光", theme: "知らない場所にも朝の光を見つける絵本", group: "48-56" },
  { no: 52, slug: "mina-mukou-no-kusa", title: "ミナとむこうの草", theme: "新しい場所の足もとから返事をもらう絵本", group: "48-56" },
  { no: 53, slug: "mina-komichi-no-kinomi", title: "ミナと小道の木の実", theme: "足もとの小道と上の木がつながる絵本", group: "48-56" },
  { no: 54, slug: "mina-hana-no-mawari", title: "ミナと花のまわり", theme: "花のまわりに集まる小さな世界を見る絵本", group: "48-56" },
  { no: 55, slug: "mina-hana-no-kage", title: "ミナと花のかげ", theme: "明るい花のそばの小さな影を見つめる絵本", group: "48-56" },
  { no: 56, slug: "mina-kage-no-saki", title: "ミナと影のさき", theme: "影が光の中へ混ざっていく絵本", group: "48-56" },
  { no: 57, slug: "mina-kusa-no-hikari", title: "ミナと草のひかり", theme: "草と光が出会う一瞬を見る絵本", group: "57-63" },
  { no: 58, slug: "mina-kusa-no-mukou", title: "ミナと草のむこう", theme: "草のすきまのむこうを見る絵本", group: "57-63" },
  { no: 59, slug: "mina-komichi-no-kaze", title: "ミナと小道の風", theme: "同じ風に向きをそろえる絵本", group: "57-63" },
  { no: 60, slug: "mina-mori-no-iriguchi", title: "ミナと森の入口", theme: "入口の手前から始まる森の絵本", group: "57-63" },
  { no: 61, slug: "mina-mori-no-ashimoto", title: "ミナと森の足もと", theme: "足もとの変化から森を知る絵本", group: "57-63" },
  { no: 62, slug: "mina-ki-no-aida-no-hikari", title: "ミナと木の間のひかり", theme: "木の間の細いひかりを見つめる絵本", group: "57-63" },
  { no: 63, slug: "mina-ha-no-yure", title: "ミナと葉のゆれ", theme: "葉のゆれと変わる明るさを見る絵本", group: "57-63" },
  { no: 64, slug: "mina-ki-no-hada", title: "ミナと木の肌", theme: "木の肌を、触れずに見つめる絵本", group: "64-71" },
  { no: 65, slug: "mina-koke-no-hikari", title: "ミナと苔のひかり", theme: "苔の低いひかりを、踏まずに見つめる絵本", group: "64-71" },
  { no: 66, slug: "mina-ochiba-no-kasanari", title: "ミナと落ち葉の重なり", theme: "落ち葉の重なりの下に残るものを見る絵本", group: "64-71" },
  { no: 67, slug: "mina-ochiba-no-shita-no-oto", title: "ミナと落ち葉の下の音", theme: "見えない音を、めくらずに待つ絵本", group: "64-71" },
  { no: 68, slug: "mina-nemoto-no-chiisana-ana", title: "ミナと根もとの小さな穴", theme: "見えない奥を、そっとしておく絵本", group: "64-71" },
  { no: 69, slug: "mina-mori-no-hosoi-ito", title: "ミナと森の細い糸", theme: "壊れやすい細い道を、そのまま残す絵本", group: "64-71" },
  { no: 70, slug: "mina-mori-no-hiraketa-tokoro", title: "ミナと森のひらけたところ", theme: "森の光を残したまま、ひらけた場所へ進む絵本", group: "64-71" },
  { no: 71, slug: "mina-kusa-no-nami", title: "ミナと草の波", theme: "遠くから届く草の波を見送る絵本", group: "64-71" },
  { no: 72, slug: "mina-tooku-no-ame", title: "ミナと遠くの雨", theme: "遠くの雨とここに残る明るさの距離を感じる絵本", group: "72-80" },
  { no: 73, slug: "mina-nureta-kusa-no-sen", title: "ミナとぬれた草の線", theme: "雨のあとに並ぶ二つの時間と境目を見つめる絵本", group: "72-80" },
  { no: 74, slug: "mina-sode-no-tentoumushi", title: "ミナと袖のてんとう虫", theme: "てんとう虫が残した小さな重さを受け取る絵本", group: "72-80" },
  { no: 75, slug: "mina-yubi-ni-fureta-hana", title: "ミナと指にふれた花", theme: "一度だけ触れた花の柔らかさを受け取る絵本", group: "72-80" },
  { no: 76, slug: "mina-sora-wo-wataru-watage", title: "ミナと空を渡る綿毛", theme: "綿毛をつかまえず空へ見送る絵本", group: "72-80" },
  { no: 77, slug: "mina-tooku-no-oka", title: "ミナと遠くの丘", theme: "遠い丘との距離を急がず見つめる絵本", group: "72-80" },
  { no: 78, slug: "mina-sougen-no-mukou-no-egao", title: "ミナと草原のむこうの笑顔", theme: "ひとりの静けさと遠くの笑顔が並ぶ絵本", group: "72-80" },
  { no: 79, slug: "mina-chiisana-ki-no-hashi", title: "ミナと小さな木の橋", theme: "橋に残った誰かの手のぬくもりを感じる絵本", group: "72-80" },
  { no: 80, slug: "mina-michi-no-tsuzuki", title: "ミナと道のつづき", theme: "歩いてきた道とこれからの道を同時に見る絵本", group: "72-80" },
  { no: 81, slug: "mina-kaze-ni-fukuramu-shiroi-nuno", title: "ミナと風にふくらむ白い布", theme: "白い布と草と頬へ届く同じ風を感じる絵本", group: "81-89" },
  { no: 82, slug: "mina-kokage-no-mizu", title: "ミナと木かげの水", theme: "自分で受け取る水の冷たさと助け合いを描く絵本", group: "81-89" },
  { no: 83, slug: "mina-sakamichi-no-ringo", title: "ミナと坂道のりんご", theme: "転がるりんごを見つめ、受け止めて返す絵本", group: "81-89", asin: "B0HDH5687T" },
  { no: 84, slug: "mina-futatsu-no-ashioto", title: "ミナと二つの足音", theme: "違う二つの足音が離れ、また並ぶ絵本", group: "81-89" },
  { no: 85, slug: "mina-yugata-no-yobu-koe", title: "ミナと夕方の呼ぶ声", theme: "それぞれを知る声を聞き、別々の道へ帰る絵本", group: "81-89" },
  { no: 86, slug: "mina-yugata-no-pan-no-nioi", title: "ミナと夕方のパンのにおい", theme: "パンのにおいが離れた二人へ同じ夕方を運ぶ絵本", group: "81-89" },
  { no: 87, slug: "mina-yoru-no-temae-no-ao", title: "ミナと夜の手前の青", theme: "夕方から夜へ移る短い青を受け取る絵本", group: "81-89" },
  { no: 88, slug: "mina-yoru-no-kabe-no-nukumori", title: "ミナと夜の壁のぬくもり", theme: "昼の光を残した壁のぬくもりに触れる絵本", group: "81-89" },
  { no: 89, slug: "mina-yozora-no-okuyuki", title: "ミナと夜空の奥行き", theme: "いくつもの遠さが重なる夜空を見上げる絵本", group: "81-89" },
  { no: 90, slug: "mina-asa-ichiban-no-shiroi-kemuri", title: "ミナと朝いちばんの白いけむり", theme: "いくつもの屋根からのぼる白い煙に、それぞれの朝の始まりを感じる絵本", group: "90-97", asin: "B0HFF7YC2K" },
  { no: 91, slug: "mina-asa-no-sorezore-no-michi", title: "ミナと朝のそれぞれの道", theme: "違う歩幅のまま、それぞれの朝の道へ進む絵本", group: "90-97", asin: "B0HFF39RW2" },
  { no: 92, slug: "mina-ishimichi-no-mugitsubu", title: "ミナと石道の麦つぶ", theme: "石道の麦つぶから、人の暮らしと小鳥の朝のつながりを見る絵本", group: "90-97", asin: "B0HFF62MZD" },
  { no: 93, slug: "mina-tooku-no-fusha", title: "ミナと遠くの風車", theme: "遠い風車と頬に届く同じ朝の風を感じる絵本", group: "90-97", asin: "B0HFDWTD6L" },
  { no: 94, slug: "mina-asa-no-chiisana-kanazuchi", title: "ミナと朝の小さな金づち", theme: "椅子を直す小さな打音が静けさへ戻るまで見守る絵本", group: "90-97", asin: "B0HFFB343K" },
  { no: 95, slug: "mina-hiru-no-kane", title: "ミナと昼の鐘", theme: "別々の仕事の手を止め、同じ空を見上げる昼の絵本", group: "90-97", asin: "B0HFFLMDR9" },
  { no: 96, slug: "mina-ishigaki-no-owaru-tokoro", title: "ミナと石垣の終わるところ", theme: "石垣と草の道が切れずにつながる境目を歩く絵本", group: "90-97", asin: "B0HFF7QGPR" },
  { no: 97, slug: "mina-murahazure-no-ki", title: "ミナと村はずれの木", theme: "村と草地へ枝を広げる一本の木に、二つの場所のつながりを見る絵本", group: "90-97", asin: "B0HFF3GKJB" },
  { no: 98, slug: "mina-furui-michishirube", title: "ミナと古い道しるべ", theme: "正解を示さない古い道しるべの前で、今の道を自分で選ぶ絵本", group: "98-100" },
  { no: 99, slug: "mina-aruitekita-keshiki", title: "ミナと歩いてきた景色", theme: "村、木、石垣、森が一本の道でつながる景色として、歩みを振り返る絵本", group: "98-100" },
  { no: 100, slug: "mina-sekai-no-tsuzuki", title: "ミナと世界のつづき", theme: "空のポケットと胸の光を受け、自分の足で世界の続きを歩く絵本", group: "98-100" }
];

const bunkoBooks = [
  {
    label: "ミナ文庫 01",
    title: "ミナといくつもの道：風の通る教室",
    cover: "bunko-01-kaze-no-toru-kyoshitsu.jpg",
    asin: "B0HG6PTZZ4",
    description: "春の古い水路を調べる中で、成長したミナが学びと地域の仕事をつなぎ、自分の役割の入口を見つける長編第1巻。"
  },
  {
    label: "ミナ文庫 02",
    title: "ミナといくつもの道：夏の仕事場",
    cover: "bunko-02-natsu-no-shigotoba.jpg",
    asin: "B0HG7KKYP4",
    description: "夏の村をめぐる配達の道で、手伝うこと、任されること、誰かへ渡すことを知っていく長編第2巻。"
  },
  {
    label: "ミナ文庫 03",
    title: "ミナといくつもの道：知らない人の来た秋",
    cover: "bunko-03-shiranai-hito-no-kita-aki.jpg",
    asin: "B0H6JMPYBP",
    description: "村へ来た記録員との出会いを通して、故郷を見る目と外から見る目を重ねていく長編第3巻。"
  },
  {
    label: "ミナ文庫 04",
    title: "ミナといくつもの道：それぞれの冬支度",
    cover: "bunko-04-sorezore-no-fuyujitaku.jpg",
    asin: "B0HG7Q7HP7",
    description: "選ばなかった道をなくさず、今歩く道へ返事をする。雪の村でそれぞれの選択が動き始める長編第4巻。"
  },
  {
    label: "ミナ文庫 05",
    title: "ミナといくつもの道：春を待つ道",
    cover: "bunko-05-haru-wo-matsu-michi.jpg",
    asin: "B0HG7W1KVW",
    description: "雪解けで変わる道と役割を受け取りながら、ミナが自分の歩幅を見つけていく長編第5巻。"
  },
  {
    label: "ミナ文庫 06・成長編完結",
    title: "ミナといくつもの道：朝、扉を開ける前",
    cover: "bunko-06-asa-tobira-wo-akeru-mae.jpg",
    asin: "B0HH7X5PGQ",
    description: "同じ時間割で集まる最後の日まで、あと四十日。地域の記録所での経験と仲間それぞれの道を通して、働き始める朝へ歩む長編第6巻。成長編、完結。"
  }
];

const workBooks = [
  { label: "仕事編 01", title: "ミナと朝の記録室：扉を開けた朝", cover: "bunko-shigoto-01.jpg", asin: "B0H8MC8C1P", description: "暮らしの記録室で働き始めたミナが、最初の失敗と判断を通して、人の言葉が戻ってこられる記録を探す仕事編第1巻。" },
  { label: "仕事編 02", title: "ミナと朝の記録室：雨の日の受け渡し", cover: "bunko-shigoto-02.jpg", asin: "B0H3CS6G1Z", description: "雨の日の共同干し場をめぐる相談から、紙には見えなかった誰かの一日を知り、自分一人で抱えずに仕事を渡すことを覚える第2巻。" },
  { label: "仕事編 03", title: "ミナと朝の記録室：地図を持っていく朝", cover: "bunko-shigoto-03.jpg", asin: "B0HH2VC95G", description: "橋が閉じる十二日間。地図と小さな机を持って記録室の外へ向かったミナが、道と許可、親切と仕事、人へ渡すことを学ぶ第3巻。" }
  ,{ label: "仕事編 04", title: "ミナと朝の記録室：靴音の戻る店", cover: "bunko-shigoto-04.jpg", asin: "B0HK5NR8PL", description: "石段の上の靴屋で、父と娘の違う仕事をつなぐミナ。働く人の誇りと任せる不安、仕事ではない午後を描く第4巻。" }
  ,{ label: "仕事編 05", title: "ミナと朝の記録室：灯りの届く夕べ", cover: "bunko-shigoto-05.jpg", asin: "B0HK6RJS5L", description: "学び舎の小さな展示を通して、仕事の紹介と私生活、見せることと売ることの間で、相手の言葉を聞き直す第5巻。" }
  ,{ label: "仕事編 06", title: "ミナと朝の記録室：帰る場所のある朝", cover: "bunko-shigoto-06.jpg", asin: "B0HK72TYJT", description: "働き始めて半年。秋へ渡す案内と自分の仕事を見直し、戻ってこられる場所を残す第6巻。仕事編全6巻完結。ミナの物語は、まだ続きます。" }
];

const sideBooks = [
  {
    label: "研究ノート 01",
    title: "ミナの絵本研究ノート",
    cover: "note-01.jpg",
    description: "1冊目から10冊目までの流れを、あとから静かに読み返すための研究ノート。"
  },
  {
    label: "研究ノート 02",
    title: "ミナの絵本研究ノート 2",
    cover: "note-02.jpg",
    description: "11冊目から20冊目までをまとめた、森研究所の小さな設定資料本。"
  },
  {
    label: "研究ノート 03",
    title: "ミナの絵本研究ノート 3",
    cover: "note-03.jpg",
    description: "21冊目から30冊目までをまとめた、窓辺から朝の外へ向かう制作記録。"
  },
  {
    label: "研究ノート 04",
    title: "ミナの絵本研究ノート 4",
    cover: "note-04.jpg",
    description: "31冊目から40冊目までをまとめた、足もとから空のはじまりへ向かう制作記録。"
  },
  {
    label: "研究ノート 05",
    title: "ミナの絵本研究ノート 5",
    cover: "note-05.jpg",
    description: "41冊目から50冊目までをまとめた、空の色から世界の入口へ向かう制作記録。"
  },
  {
    label: "研究ノート 06",
    title: "ミナの絵本研究ノート 6",
    cover: "note-06.jpg",
    description: "51冊目から60冊目までをまとめた、世界の入口のむこうから森の入口へ向かう制作記録。"
  },
  {
    label: "研究ノート 07",
    title: "ミナの絵本研究ノート 7",
    cover: "note-07.jpg",
    description: "61冊目から70冊目までをまとめた、森の足もとからひらけた場所へ向かう制作記録。"
  },
  {
    label: "研究ノート 08",
    title: "ミナの絵本研究ノート 8",
    cover: "note-08.jpg",
    description: "71冊目から80冊目までをまとめた、遠くの自然から人の気配と暮らしへ広がる制作記録。"
  },
  {
    label: "研究ノート 09",
    title: "ミナの絵本研究ノート 9",
    cover: "note-09.jpg",
    asin: "B0HFDRJD3D",
    description: "81冊目から90冊目までをまとめた、村の暮らし、自立と助け合い、夕方・夜・朝の時間をたどる制作記録。"
  },
  {
    label: "研究ノート 10",
    title: "ミナの絵本研究ノート 10",
    cover: "note-10.jpg",
    description: "91冊目から100冊目と外伝全10冊を読み、本編完結と、その先にも続く世界の時間を残した制作記録。"
  },
  {
    label: "研究ノート 11",
    title: "ミナの絵本研究ノート 11",
    cover: "note-11.jpg",
    asin: "B0HSKR3X49",
    description: "『ミナの日常』第001〜010巻を読み返し、小さな発見が人との関係や暮らしの中でどう育っていくかをたどる研究ノート。"
  },
  {
    label: "森研マガジン 01",
    title: "森研究所マガジン Vol.01",
    cover: "magazine-01.jpg",
    description: "『昼の星を探す場所』を軸にした、森研究所の最初のマガジン。"
  },
  {
    label: "森研マガジン 02",
    title: "森研究所マガジン Vol.02",
    cover: "magazine-02.jpg",
    description: "『ただいまのあとに見つけた水』を特集した、森研究所の制作記録。"
  },
  {
    label: "森研マガジン 03",
    title: "森研究所マガジン Vol.03",
    cover: "magazine-03.jpg",
    description: "外へ出たミナと、森研究所の現実をまとめた不定期マガジン。"
  },
  {
    label: "森研マガジン 04",
    title: "森研究所マガジン Vol.04　身体の時間と、気づきの棚",
    searchQuery: "森研究所マガジン 身体の時間 気づきの棚",
    cover: "magazine-04.jpg",
    description: "身体の時間と、森研究所に積み重なった気づきの棚を静かにたどる記録。"
  },
  {
    label: "森研マガジン 05",
    title: "森研究所マガジン Vol.05　役割が生まれた森と、静かな制作室",
    searchQuery: "森研究所マガジン Vol.05 役割が生まれた森",
    cover: "magazine-05.jpg",
    description: "森研究所に生まれた役割と委任、共有の記録をたどる制作誌。森研究所全体の活動を見つめます。"
  },
  {
    label: "外伝 01",
    title: "ミナと庭の木",
    cover: "side-01-mina-niwa-no-ki.jpg",
    description: "庭の木の視点から、窓ごしに家の中のミナも見守る外伝絵本。"
  },
  {
    label: "外伝 02",
    title: "小鳥が見つけたミナ",
    cover: "side-02-kotori-ga-mitsuketa-mina.jpg",
    description: "小鳥の視点から、本編『ミナとちいさな鳥』の出来事を見つめる外伝絵本。"
  },
  {
    label: "外伝 03",
    title: "窓ガラスが見ていたミナ",
    cover: "side-03-madogarasu-ga-miteita-mina.jpg",
    description: "内と外のあいだから、反射や雨粒や光でミナを見ていた外伝絵本。"
  },
  {
    label: "外伝 04",
    title: "水たまりが見ていたミナ",
    cover: "side-04-mizutamari-ga-miteita-mina.jpg",
    description: "雨のあとだけ現れる水たまりの視点から、空とミナを映す外伝絵本。"
  },
  {
    label: "外伝 05",
    title: "音が聞いていたミナ",
    cover: "side-05-oto-ga-kiiteita-mina.jpg",
    description: "足音や息、ページをめくる音から、形のない観測者がミナを聞いていた外伝絵本。"
  },
  {
    label: "外伝 06",
    title: "影がついてきたミナ",
    cover: "side-06-kage-ga-tsuitekita-mina.jpg",
    description: "朝の光で生まれた影が、ミナの足もとについていきながら朝を覚えていた外伝絵本。"
  },
  {
    label: "外伝 07",
    title: "椅子が覚えていたミナ",
    cover: "side-07-isu-ga-oboeteita-mina.jpg",
    description: "椅子の視点から、座った重さやきしみ、立ち去ったあとのぬくもりを同じ場所で覚えていた外伝絵本。"
  },
  {
    label: "外伝 08",
    title: "草の種がついていったミナ",
    cover: "side-08-kusa-no-tane-ga-tsuiteitta-mina.jpg",
    description: "ミナの靴下に運ばれ、まだ知らない土に残った小さな草の種の時間を描く外伝絵本。"
  },
  {
    label: "外伝 09",
    title: "本のページが待っていたミナ",
    cover: "side-09-hon-no-page-ga-matteita-mina.jpg",
    asin: "B0HFF1Y42Z",
    description: "古い絵本の一ページの視点から、指の温度や読む速さを受け取り、閉じた暗がりで次の光を待つ外伝絵本。"
  },
  {
    label: "外伝 10",
    title: "足あとが見送ったミナ",
    cover: "side-10-ashiato-ga-miokutta-mina.jpg",
    description: "雨あがりの足あとが、その場からミナを見送り、雨で土へ戻ったあとにも続く道を残す外伝完結作。"
  }
];

const groupLabels = {
  "1-10": "1〜10冊目",
  "11-19": "11〜19冊目",
  "20-25": "20〜25冊目",
  "26-32": "26〜32冊目",
  "33-40": "33〜40冊目",
  "41-47": "41〜47冊目",
  "48-56": "48〜56冊目",
  "57-63": "57〜63冊目",
  "64-71": "64〜71冊目",
  "72-80": "72〜80冊目",
  "81-89": "81〜89冊目",
  "90-97": "90〜97冊目",
  "98-100": "98〜100冊目"
};

function amazonSearchUrl(book) {
  if (book.asin) return `https://www.amazon.co.jp/dp/${book.asin}`;
  return `https://www.amazon.co.jp/s?k=${encodeURIComponent(book.searchQuery || book.title)}`;
}

function padBookNo(no) {
  return String(no).padStart(2, "0");
}

function mainCoverName(book) {
  return `${padBookNo(book.no)}-${book.slug}.jpg`;
}

function sideBookType(book) {
  if (book.label.startsWith("研究ノート")) return "note";
  if (book.label.startsWith("森研マガジン")) return "magazine";
  return "side";
}

function sideBookId(book) {
  const match = book.label.match(/^研究ノート\s+(\d+)/);
  return match ? `research-note-${match[1].padStart(2, "0")}` : "";
}

function sideBookIdAttribute(book) {
  const id = sideBookId(book);
  return id ? `id="${id}"` : "";
}

function renderMainBooks(filter = "all") {
  const grid = document.querySelector("#book-grid");
  const books = filter === "all" ? mainBooks : mainBooks.filter((book) => book.group === filter);

  grid.innerHTML = books.map((book) => `
    <article class="book-card" data-group="${book.group}">
      <a class="book-cover-link" href="${amazonSearchUrl(book)}" target="_blank" rel="noreferrer" aria-label="${book.title}をAmazonで探す">
        <img src="${coverPath}${mainCoverName(book)}" alt="${book.title} 表紙" width="760" height="1216" loading="lazy">
      </a>
      <div class="book-card-body">
        <p class="book-meta">${padBookNo(book.no)} / ${groupLabels[book.group]}</p>
        <h3>${book.title}</h3>
        <p>${book.theme}</p>
        <a class="text-link" href="${amazonSearchUrl(book)}" target="_blank" rel="noreferrer">Amazonで探す</a>
      </div>
    </article>
  `).join("");
}

function renderBunkoBooks(books = bunkoBooks, selector = "#bunko-grid") {
  const grid = document.querySelector(selector);

  grid.innerHTML = books.map((book) => `
    <article class="bunko-card">
      <a class="side-cover-link" href="${amazonSearchUrl(book)}" target="_blank" rel="noreferrer" aria-label="${book.title}：${book.amazonLabel || "Amazonで見る"}">
        <img src="${coverPath}${book.cover}" alt="${book.title} 表紙" width="760" height="1216" loading="lazy">
      </a>
      <div>
        <p class="book-meta">${book.label}</p>
        <h3>${book.title}</h3>
        <p>${book.description}</p>
        <a class="text-link" href="${amazonSearchUrl(book)}" target="_blank" rel="noreferrer">${book.amazonLabel || "Amazonで見る"}</a>
      </div>
    </article>
  `).join("");
}

function renderSideBooks(filter = "all") {
  const grid = document.querySelector("#side-grid");
  const books = filter === "all" ? sideBooks : sideBooks.filter((book) => sideBookType(book) === filter);

  grid.innerHTML = books.map((book) => `
    <article class="side-card" ${sideBookIdAttribute(book)} data-side-type="${sideBookType(book)}">
      <a class="side-cover-link" href="${amazonSearchUrl(book)}" target="_blank" rel="noreferrer" aria-label="${book.title}をAmazonで探す">
        <img src="${coverPath}${book.cover}" alt="${book.title} 表紙" width="760" height="1216" loading="lazy">
      </a>
      <div>
        <p class="book-meta">${book.label}</p>
        <h3>${book.title}</h3>
        <p>${book.description}</p>
        <a class="text-link" href="${amazonSearchUrl(book)}" target="_blank" rel="noreferrer">Amazonで探す</a>
      </div>
    </article>
  `).join("");
}

function setupFilters() {
  const buttons = document.querySelectorAll("[data-filter]");

  buttons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.classList.contains("is-active")));
    button.addEventListener("click", () => {
      buttons.forEach((item) => {
        item.classList.remove("is-active");
        item.setAttribute("aria-pressed", "false");
      });
      button.classList.add("is-active");
      button.setAttribute("aria-pressed", "true");
      renderMainBooks(button.dataset.filter);
    });
  });
}

function selectSideFilter(filter) {
  document.querySelectorAll(".side-filter").forEach((button) => {
    const isActive = button.dataset.sideFilter === filter;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  renderSideBooks(filter);
}

function setupSideFilters() {
  document.querySelectorAll(".side-filter").forEach((button) => {
    button.addEventListener("click", () => selectSideFilter(button.dataset.sideFilter));
  });

  document.querySelectorAll("[data-side-filter-link]").forEach((link) => {
    link.addEventListener("click", () => selectSideFilter(link.dataset.sideFilterLink));
  });
}

renderMainBooks();
renderBunkoBooks();
renderBunkoBooks(dailyBooks, "#daily-grid");
renderBunkoBooks(dailySideBooks, "#daily-side-grid");
renderBunkoBooks(workBooks, "#work-grid");
renderBunkoBooks(moriLabBooks, "#mori-lab-books-grid");
renderSideBooks();
setupFilters();
setupSideFilters();
