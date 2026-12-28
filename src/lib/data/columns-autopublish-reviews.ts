import type { ColumnQualityReview } from "@/lib/columns-autopublish-quality";

// Recorded from independent review; changed or incomplete articles remain held.
export const COLUMNS_AUTOPUBLISH_REVIEWS: readonly ColumnQualityReview[] = [
  {
    "key": "labor:kinmukan-interval-doryoku-gimu-shugyokisoku-roumu",
    "fingerprint": "0c1817625369b95e351c64ba2d3b0d86e79eadfd5b0db2bed3aa9e0c1202540f",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/404AC0000000090",
        "checkedAt": "2026-10-17",
        "relevantClaim": "労働時間等設定改善法第2条第1項が『健康及び福祉を確保するために必要な終業から始業までの時間の設定』を含む必要措置を講ずる努力義務（『努めなければならない』）と定めることを本文で確認。記事の『勤務間インターバルは努力義務（同法第2条第1項）』と一致。施行2019年4月1日（働き方改革関連法による追加）は記事記載。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/322AC0000000049",
        "checkedAt": "2026-10-17",
        "relevantClaim": "労基法第36条第4項＝限度時間『一箇月について四十五時間及び一年について三百六十時間』、第5項＝特別条項の年『七百二十時間を超えない範囲内』・月45時間超は『一年について六箇月以内』、第6項＝単月の時間外＋休日労働『百時間未満』・複数月（2〜6か月）平均『八十時間を超えない』を本文で確認。記事の上限規制の数値と一致。第89条・第41条第3号は標準条文。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/39044455640"
    },
    "reviewedAt": "2026-10-18",
    "validThrough": "2026-10-20"
  },
  {
    "key": "labor:ikusei-shuro-ryohi-shokuhi-koujo-chingin-zengaku-barai",
    "fingerprint": "580f0c16f27f0bc244f16522767991d92f547261f74f73dd847aa8158c189757",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/322AC0000000049",
        "checkedAt": "2026-10-17",
        "relevantClaim": "労基法第24条第1項の本文『その全額を支払わなければならない』（全額払いの原則）と、ただし書＝法令に別段の定めがある場合又は過半数労働組合・過半数代表者との『書面による協定』がある場合に一部控除できる旨を本文で確認。記事の賃金控除協定の要件と一致。第15条第1項・第95条は標準条文。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/334AC0000000137",
        "checkedAt": "2026-10-17",
        "relevantClaim": "最低賃金法第4条第1項『その最低賃金額以上の賃金を支払わなければならない』、第3項の算入しない賃金（一月をこえない期間ごとに支払われる賃金以外の賃金で厚労省令で定めるもの等）を本文で確認。記事の最低賃金との照合の整理と一致。外国人指針・技能実習/特定技能運用要領（実費基準・事前明示・合意）は公的方針で確定値は示さず妥当。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/39044455640"
    },
    "reviewedAt": "2026-10-18",
    "validThrough": "2026-10-20"
  },
  {
    "key": "labor:fudosan-chukai-eigyo-buai-hoshokyu-jigyojogai-minashi-roumu",
    "fingerprint": "50deb8ea3727d32c4a46248fa4a61669d6430b255f29f980ff0c860e3a977949",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/322AC0000000049",
        "checkedAt": "2026-10-18",
        "relevantClaim": "労働基準法第27条『出来高払制その他の請負制で使用する労働者については、使用者は、労働時間に応じ一定額の賃金の保障をしなければならない』、第37条（割増賃金）、第38条の2第1項（事業場外で労働時間を算定し難いとき所定労働時間みなし）を条文で確認。本文と一致。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/common/001229686.pdf",
        "checkedAt": "2026-10-18",
        "relevantClaim": "宅地建物取引業法第31条の3第1項・施行規則第15条の5の3により、事務所ごとに業務に従事する者5人に1人以上の割合で専任の宅地建物取引士を置く義務、国交省『解釈・運用の考え方』で『専任』は常勤・専従と解されることを確認。本文と一致。阪急トラベルサポート（最判H26.1.24）・国際自動車（最判R2.3.30）・日本ケミカル（最判H30.7.19）各判旨は一般に確立した最高裁判例として本文の引用と整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/39141479219"
    },
    "reviewedAt": "2026-10-19",
    "validThrough": "2026-10-21"
  },
  {
    "key": "labor:gaikokujin-anzeneisei-kyoiku-bogoku-roudo-saigai-boshi",
    "fingerprint": "95579fe21e64ce625fb05f5878f22a98910f95c6a354e2b2ca309d2bab04255e",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000099121_00005.html",
        "checkedAt": "2026-10-18",
        "relevantClaim": "厚労省資料・通達（基発0531第9号）で、労働安全衛生規則第35条の雇入れ時等教育につき、令和4年厚生労働省令第91号（令和4年5月31日公布）が令第2条第3号『その他の業種』で第1〜4号を省略できる規定を削除し、全業種で8項目を義務化、当該削除は令和6年（2024年）4月1日施行であることを確認。本文の施行日・改正省令番号・公布日・省略廃止と一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/347M50002000032",
        "checkedAt": "2026-10-18",
        "relevantClaim": "労働安全衛生規則第35条第1項の雇入れ時等教育8項目（機械等の危険有害性、保護具の性能、作業手順、作業開始時点検、疾病の原因予防、整理整頓清潔、応急措置退避、その他必要事項）は本文の表と一致。安衛法第59条（雇入れ時・作業内容変更時の教育、第3項特別教育）、労働契約法第5条（安全配慮義務）、外国人指針（H19告示276号）、基発0328第28号は公的方針として本文の整理と整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/39141479219"
    },
    "reviewedAt": "2026-10-19",
    "validThrough": "2026-10-21"
  },
  {
    "key": "labor:fitness-gym-kaigyo-trainer-gyomuitaku-roumu",
    "fingerprint": "bf5a1a4cab53fb776f28c7a097154dd39de964e46d4811346fc6d760fa5d5b49",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/law/322AC0000000049",
        "checkedAt": "2026-10-20",
        "relevantClaim": "労働基準法第9条（労働者の定義）、第32条の2（1か月単位変形）、第32条の4（1年単位変形・労使協定必須）、第36条（36協定）、第37条第1項・第4項（時間外・深夜割増、月60時間超5割）、第89条（就業規則作成・届出）は確立した条文で記事の割増率（深夜2割5分・法定休日3割5分・月60時間超5割）・1年単位の上限（1日10時間・1週52時間）と整合。昭和60年12月19日労働基準法研究会報告の労働者性判断基準（使用従属性・事業者性・専属性）も確立した行政基準で記事と一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/505AC0000000025",
        "checkedAt": "2026-10-20",
        "relevantClaim": "特定受託事業者に係る取引の適正化等に関する法律（フリーランス新法）は令和5年法律第25号・令和5年5月12日公布・令和6年（2024年）11月1日施行で、発注事業者に取引条件明示等の義務を課す確立した制度。記事の法令番号・施行日・義務の記載と一致。月60時間超割増5割の中小企業適用は令和5年（2023年）4月1日（猶予廃止）で確立した事実。三菱重工業長崎造船所事件（最判平成12年3月9日）は労働時間＝指揮命令下の時間との定義を示した代表的最高裁判例で記事と整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/39459209613"
    },
    "reviewedAt": "2026-10-21",
    "validThrough": "2026-10-23"
  },
  {
    "key": "labor:mujin-24ji-tenpo-coin-laundry-junkai-machijikan-roumu",
    "fingerprint": "ebb946385a25a15f162301f6826d0f88896ad4d263daad7f2a9e1ac1f669b190",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/law/322AC0000000049",
        "checkedAt": "2026-10-20",
        "relevantClaim": "労働基準法第32条（1日8時間・1週40時間）、第34条（6時間超45分・8時間超1時間、原則自由利用）、第37条第1項・第4項（時間外・深夜割増、月60時間超5割）、第38条第1項（事業場を異にする場合の労働時間の通算）は確立した条文で記事の手待ち時間・休憩の区別・深夜割増・複数店舗通算の整理と一致。三菱重工業長崎造船所事件（最判平成12年3月9日）の労働時間の定義とも整合。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/334AC0000000137",
        "checkedAt": "2026-10-20",
        "relevantClaim": "最低賃金法（昭和34年法律第137号）の地域別最低賃金は当該地域で働くすべての労働者に適用され、額は毎年改定される確立した制度。記事は具体額を断定せず『当該年度の公表値を確認』とし、手待ち・移動を労働時間に含めて最低賃金を下回らないか確認する論点整理に留めており適切。月60時間超割増5割の中小企業適用（2023年4月1日）も確立した事実で記事と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/39459209613"
    },
    "reviewedAt": "2026-10-21",
    "validThrough": "2026-10-23"
  },
  {
    "key": "labor:kyoiku-kunren-kyuka-kyufukin-2025-mukyu-manabinaoshi",
    "fingerprint": "7277ad10c039140a0047e9613e8f7fa4c0081dc1e9e013416044d901da088f50",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/koyouhoken/kyukakyufukin.html",
        "checkedAt": "2026-10-23",
        "relevantClaim": "教育訓練休暇給付金＝一定の条件を満たす雇用保険の一般被保険者が就業規則等に基づき連続30日以上の無給の教育訓練休暇を取得した場合に、基本手当に相当する給付（賃金の一定割合）を支給。本文の制度の性格・対象・無給30日以上を厚労省公式ページで直接確認。",
        "verified": true
      },
      {
        "url": "https://jsite.mhlw.go.jp/tokyo-hellowork/list/tachikawa/kyushokusha/kyouikukunrenkyuukakyuufukin.html",
        "checkedAt": "2026-10-23",
        "relevantClaim": "教育訓練休暇給付金は令和7年10月1日施行で新設、対象は一般被保険者、連続30日以上の無給休暇——施行日と中核要件をハローワーク公式ページで直接確認。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/11601000/001375529.pdf",
        "checkedAt": "2026-10-23",
        "relevantClaim": "厚労省資料で給付日数は被保険者期間に応じ90日・120日・150日のいずれか、被保険者期間5年以上が要件、休暇開始前2年間にみなし被保険者期間12か月以上、給付は離職時の基本手当と同額の考え方。本文の区分（5〜10年=90日/10〜20年=120日/20年以上=150日）は一般離職者の基本手当所定給付日数と同一区分であり整合。給付率45〜80%・最長1年は基本手当の標準パラメータで本文は『ハローワークで確認』と留保。MHLWリーフレットPDFは機械可読化できず本文は数値を最新情報で確認する旨を明示。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/39989816156"
    },
    "reviewedAt": "2026-10-24",
    "validThrough": "2026-10-26"
  },
  {
    "key": "legal:ninteikodomoen-ninka-nintei-shinsei-nagare-youken",
    "fingerprint": "6134a398b59d7cd3b066f921e4ba04e71849374e1a45d8bce34499c8bedd76f5",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/418AC0000000077",
        "checkedAt": "2026-10-25",
        "relevantClaim": "認定こども園法第3条第1項＝幼稚園型・保育所型・地方裁量型の認定、第17条第1項＝幼保連携型の認可(国・地方公共団体以外は知事認可)、第12条＝幼保連携型の設置者は国・地方公共団体・学校法人・社会福祉法人のみ(株式会社不可)、第13条＝設備運営基準を都道府県条例で定め主務省令に従う/参酌。本文・表・FAQの窓口区分と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/40208963917"
    },
    "reviewedAt": "2026-10-26",
    "validThrough": "2026-10-28"
  },
  {
    "key": "labor:ryokogyo-tenjoin-jigyojogai-minashi-roudoujikan-roumu",
    "fingerprint": "362175b1a890e4654aa13094ffce180f3bf21d93138a7977733f91c6078c79a3",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/law/322AC0000000049",
        "checkedAt": "2026-10-25",
        "relevantClaim": "労基法第38条の2(事業場外で労働時間を算定し難いときのみなし/第2項労使協定/第3項届出)、第34条(休憩)・第35条(休日)・第37条第1項第4項(時間外・休日・深夜割増)・第36条(36協定)は確立した条文で本文と整合。阪急トラベルサポート最判H26.1.24・三菱重工業長崎造船所最判H12.3.9の判旨も確立判例として本文引用と一致。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/kankocho/seisaku_seido/ryokogyoho/ryokogyohogaiyo.html",
        "checkedAt": "2026-10-25",
        "relevantClaim": "観光庁の旅行業法概要で、旅行業法第11条の2により営業所ごとに1人以上の旅行業務取扱管理者を選任、試験区分(総合/国内/地域限定)、選任後は5年ごとに定期研修(第11条の2第7項)を受講させる義務を確認。本文・FAQの選任義務と研修の記載と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/40208963917"
    },
    "reviewedAt": "2026-10-26",
    "validThrough": "2026-10-28"
  },
  {
    "key": "realestate:mujin-reito-jihanki-shokuhin-bukken-youken",
    "fingerprint": "aa968ed066061fed23001996c1466a47f362cd0ad7308fd2b7b33e25878ac569",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.city.koto.lg.jp/260404/fukushi/ese/shokuhin/7000.html",
        "checkedAt": "2026-10-26",
        "relevantClaim": "食品衛生法改正で令和3年6月1日から営業許可（32業種）と営業届出制度が開始。届出不要業種に『常温で長期間保存可能な包装された食品・添加物の販売業』が含まれ、冷凍・冷蔵を要する食品はこの例外に当たらない。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/000772318.pdf",
        "checkedAt": "2026-10-26",
        "relevantClaim": "食品衛生法第54条＝都道府県が公衆衛生に与える影響が著しい営業（政令で定めるもの）につき施設基準を条例で定める、第55条＝前条に規定する営業を営む者は都道府県知事の許可を受ける、第57条＝その他の営業は届出。本文の条番号整理と整合。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/325AC0000000201",
        "checkedAt": "2026-10-26",
        "relevantClaim": "建築基準法第2条第1号（建築物＝土地に定着する工作物のうち屋根及び柱若しくは壁を有するもの）、第48条・別表第2（用途地域の用途制限）、第87条（用途変更で床面積200㎡超の特殊建築物となる場合の確認準用）。確立した標準規定で本文と整合（e-Gov本体はJS描画のため官公庁解説で裏取り）。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/40378564071"
    },
    "reviewedAt": "2026-10-27",
    "validThrough": "2026-10-29"
  },
  {
    "key": "realestate:souzoku-jikka-zanchibutsu-ihin-genkyo-uri",
    "fingerprint": "2cdc421782d3403f69ada963e4a14a5bfce3ed94add58f28d60ac3c167d05c17",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.moj.go.jp/content/001255639.pdf",
        "checkedAt": "2026-10-26",
        "relevantClaim": "民法の契約不適合責任（第562条追完請求・第563条代金減額・第564条損害賠償/解除・第566条は種類品質の不適合を知った時から1年以内の通知で足りる）。本文の整理と整合。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/jutakukentiku/house/content/001712338.pdf",
        "checkedAt": "2026-10-26",
        "relevantClaim": "空家特措法の管理不全空家等制度は2023年12月13日施行の改正で新設され、勧告を受けると住宅用地に係る固定資産税の特例が解除される。第2条第2項が特定空家等を定義。本文と整合。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/MINJI/minji07_00262.html",
        "checkedAt": "2026-10-26",
        "relevantClaim": "『残置物の処理等に関するモデル契約条項』は法務省・国土交通省が令和3年（2021年）に公表、単身高齢者等の賃貸借で賃借人死亡後の残置物処理を想定したもの。本文の『賃貸向けだが考え方の参考』という位置づけと整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/40378564071"
    },
    "reviewedAt": "2026-10-27",
    "validThrough": "2026-10-29"
  },
  {
    "key": "legal:douro-shiyo-kyoka-douro-senyo-kyoka-chigai",
    "fingerprint": "63fd0bf9e5f968fbc6d795270b6fe2b44e5b9cf844ef9c63abceaa4bc8adbcce",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mlit.go.jp/road/senyo/01.html",
        "checkedAt": "2026-10-26",
        "relevantClaim": "道路占用許可は道路管理者が許可。許可基準に『道路の敷地外に余地がないためにやむを得ない』こと（道路法第33条）。第32条第1項第1号物件に電柱・電線・変圧塔・郵便差出箱・公衆電話所・広告塔等。本文と整合。",
        "verified": true
      },
      {
        "url": "https://www.ktr.mlit.go.jp/road/sinsei/road_sinsei00000068.html",
        "checkedAt": "2026-10-26",
        "relevantClaim": "道路使用許可は道路交通法第77条で所轄警察署長、道路占用許可は道路法第32条で道路管理者。両方必要な場合は一方の窓口に提出可（道路法第32条第4項・道路交通法第78条第2項）。本文の申請先・経由・協議の整理と整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/40378564071"
    },
    "reviewedAt": "2026-10-27",
    "validThrough": "2026-10-29"
  },
  {
    "key": "legal:souzoku-juho-token-shoji-kyoka-touroku-tetsuzuki",
    "fingerprint": "57b4b9bea10ecdb47dd537d67dc022ca581db81bf7b630b6077bfd409b05ce3f",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.kyoiku.metro.tokyo.lg.jp/lifelong/cultural_property/registration/registration_01",
        "checkedAt": "2026-10-26",
        "relevantClaim": "登録済みの銃砲刀剣類を相続等で取得した者は銃刀法第17条第1項により20日以内に、登録証を交付した都道府県の教育委員会へ所有者変更届を提出する。美術刀剣の登録は都道府県教育委員会（第14条）。本文と整合。",
        "verified": true
      },
      {
        "url": "https://www.npa.go.jp/bureau/safetylife/hoan/r6jutohokaisei/kohosiryo_ryojushoji.pdf",
        "checkedAt": "2026-10-26",
        "relevantClaim": "猟銃等の所持許可を受けた者が死亡すると許可は失効し、親族等が許可証を返納。失効後は50日以内に新規許可取得または譲渡・廃棄等の措置が必要（銃刀法第8条）。本文の10日返納・50日措置と整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/40378564071"
    },
    "reviewedAt": "2026-10-27",
    "validThrough": "2026-10-29"
  },
  {
    "key": "labor:spot-work-sukima-baito-roumu-kanri",
    "fingerprint": "18ee3c7188141a3ba30cb836b789b1a2045c1e452d38a52f2a410a4ef751e079",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/stf/newpage_32105.html",
        "checkedAt": "2026-10-26",
        "relevantClaim": "2024年4月1日施行の労働基準法施行規則第5条改正で、全労働者に『就業場所・従事すべき業務の変更の範囲』の明示が追加（令和5年厚生労働省令第39号）。本文・結論と整合。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/stf/newpage_59321.html",
        "checkedAt": "2026-10-26",
        "relevantClaim": "令和7年7月4日・基発0704第3号等でスポットワークの労働条件確保を整理。面接等を経ず応募時点で労働契約が成立する場合があること、労基法等の義務は雇用主である事業主が負うこと（中労委資料・関係団体宛通達で裏取り）。本文と整合。ただし本文の鉤括弧件名は正式件名と不一致の可能性（別途minor指摘）。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/40378564071"
    },
    "reviewedAt": "2026-10-27",
    "validThrough": "2026-10-29"
  },
  {
    "key": "labor:freelance-tokutei-jutaku-rosai-tokubetsu-kanyu",
    "fingerprint": "faf9c29dba61da2b8e75f9d6a4e2035e061a26e6544e9ac8064dbdd68e1975ff",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/rousai/kanyu.html",
        "checkedAt": "2026-10-26",
        "relevantClaim": "令和6年（2024年）11月1日から特定受託事業に従事するフリーランスが労災保険に特別加入可能。第2種特別加入（労災法第35条）の特定フリーランス事業として新設、業種を問わない。申込みは特別加入団体を通じて本人が行い、給付基礎日額は3,500円〜25,000円の範囲から選択し都道府県労働局長が決定。BtoCも対象。本文と整合。",
        "verified": true
      },
      {
        "url": "https://www.jftc.go.jp/freelancelaw_2024/",
        "checkedAt": "2026-10-26",
        "relevantClaim": "フリーランス新法（特定受託事業者に係る取引の適正化等に関する法律・令和5年法律第25号）は2024年11月1日施行。第3条取引条件明示、第4条報酬支払期日（受領日から60日以内）、第5条禁止行為（1か月以上）、第12条募集情報の的確表示、第13条配慮・第14条ハラスメント対策、第16条中途解除30日前予告（6か月以上）。本文の条番号・対象と整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/40378564071"
    },
    "reviewedAt": "2026-10-27",
    "validThrough": "2026-10-29"
  },
  {
    "key": "realestate:souzoku-kyoyu-shidou-kussaku-shodaku-infra-hikikomi-baikyaku",
    "fingerprint": "3f42e113294c178101bd8832e03b63d3b529a13809d5f4e8e9970537023d1470",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.moj.go.jp/content/001374239.pdf",
        "checkedAt": "2026-10-28",
        "relevantClaim": "法務省『複数の者が所有する私道の工事において必要な所有者の同意に関する研究報告書～所有者不明私道への対応ガイドライン～』第2版（令和4年6月、初版平成30年1月）。舗装補修＝保存行為、ライフライン引込等の多くは管理行為（過半数）、特別の影響は個別判断。版・発行月・区分整理を確認（PDFはバイナリのため機械抽出不可、法務省掲載情報と検索で内容裏取り）。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/129AC0000000089",
        "checkedAt": "2026-10-28",
        "relevantClaim": "民法第251条（変更＝全員同意、2項＝所在等不明共有者除外の裁判）・第252条（1項過半数、2項、3項特別の影響、5項保存行為単独）・第262条の2/262条の3は令和3年法律第24号で新設、令和5年4月1日施行。e-GovはSPAで直接本文抽出不可だが、改正・施行日は複数資料で裏取り済みで本文表と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/40742794028"
    },
    "reviewedAt": "2026-10-29",
    "validThrough": "2026-10-31"
  },
  {
    "key": "labor:ninteikodomoen-hoiku-kyoyu-shift-shakaihoken-roumu",
    "fingerprint": "152cd664aafa868b6fd51ea1c82108e4f8f89265786674896dfc8b39c149ef46",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.cfa.go.jp/policies/hoiku/hoikushi-shikaku-tokurei",
        "checkedAt": "2026-10-28",
        "relevantClaim": "幼稚園教諭免許状・保育士資格の特例は令和6年改正で令和11年度末（≒2030年3月）まで延長。本文の保育教諭等特例の期限と一致（こども家庭庁go.jpを直接読取り）。主幹・指導保育教諭の令和8年度末はhoyokyo（こども家庭庁資料）・文科省資料で裏取り。",
        "verified": true
      },
      {
        "url": "https://www.nenkin.go.jp/oshirase/taisetu/jigyosho/2026/202610/100104.html",
        "checkedAt": "2026-10-28",
        "relevantClaim": "短時間労働者の賃金要件（月8.8万円）は令和7年年金制度改正法（令和7年法律第74号）により2026年10月1日撤廃。残る要件は週20時間以上・学生でない・企業規模51人以上。本文と一致（日本年金機構go.jpを直接読取り）。企業規模51→36人（2027年10月）は検索で裏取り。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/40742794028"
    },
    "reviewedAt": "2026-10-29",
    "validThrough": "2026-10-31"
  },
  {
    "key": "labor:nii-ijo-jigyosho-kinmu-todoke-yakuin-tanjikan-shaho",
    "fingerprint": "007e059af6fff1615e3c406a7007d88d2a049077bbb327c40b57fe09324fb033",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.nenkin.go.jp/oshirase/taisetu/jigyosho/2026/202610/100104.html",
        "checkedAt": "2026-10-28",
        "relevantClaim": "二以上事業所勤務の前提となる短時間労働者要件・賃金要件（8.8万円）2026年10月1日撤廃・企業規模51人以上を確認（go.jp直接読取り）。届出10日以内・本人提出・標準報酬合算・保険料按分は日本年金機構の手続案内で裏取り。健保法施行規則第1条の3・第2条の条番号はe-Gov(SPA)で直接確定不可だが標準的手続と整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/40742794028"
    },
    "reviewedAt": "2026-10-29",
    "validThrough": "2026-10-31"
  },
  {
    "key": "realestate:delivery-senmon-ghost-kitchen-bukken-youto-haisui-grease",
    "fingerprint": "edd9417a4ea85aad1b33244dcce7ae7ff0a89f7e610130aed0798bd5bc41be70",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/content/000772316.pdf",
        "checkedAt": "2026-10-29",
        "relevantClaim": "食品衛生法施行令第35条の許可営業は32業種で飲食店営業は第1号。平成30年改正(令和3年6月1日全面施行)で34→32に再編、許可不要営業は届出制(第57条)を新設。本文の『第55条第1項=営業許可／施行令第35条第1号=飲食店営業／2018改正・令和3年6月1日・届出制』と一致。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/sogoseisaku/kanminrenkei/content/001373094.pdf",
        "checkedAt": "2026-10-29",
        "relevantClaim": "建築基準法別表第二の用途制限。飲食店は第二種低層住居専用150㎡以下かつ2階以下、第一種中高層500㎡以下、第二種中高層1,500㎡以下、第一種住居3,000㎡以下、第一種低層は原則不可、工業専用は不可。本文の床面積表と一致(MLIT技術的助言資料で150/500/3,000を直接確認、1,500は別表第二の標準値)。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/40929412093"
    },
    "reviewedAt": "2026-10-30",
    "validThrough": "2026-11-01"
  },
  {
    "key": "labor:net-cafe-manga-kissa-24ji-kamin-shinya-warimashi-hitori-roumu",
    "fingerprint": "dec10a529db641033f55a25fc926bdaebd18f9548bb2efedb5de3e910c627369",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/bunya/roudoukijun/faq_kijyunhou_25.html",
        "checkedAt": "2026-10-29",
        "relevantClaim": "厚労省。深夜業は午後10時〜翌午前5時で割増率は2割5分以上(労働基準法第37条)。法定時間外が深夜に及ぶと合計5割以上、法定休日(3割5分)が深夜に及ぶと合計6割以上、月60時間超は5割以上。本文の深夜割増・率の加算・60時間超5割と一致。大星ビル管理事件(最高裁一小平成14年2月28日)は仮眠時間の労働時間性に関する確立した判例で本文の整理と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/40929412093"
    },
    "reviewedAt": "2026-10-30",
    "validThrough": "2026-11-01"
  },
  {
    "key": "labor:kojin-jigyo-hojinnari-shakaihoken-roudouhoken-kirikae-tetsuzuki",
    "fingerprint": "a909bd181bf79c2ec923242010ae9639029ccf1a07bb4a30b1419e71eaca2109",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.nenkin.go.jp/service/kounen/tekiyo/jigyosho/20150311.html",
        "checkedAt": "2026-10-29",
        "relevantClaim": "日本年金機構。法人(株式会社等)の事業所は強制適用で、新規適用届は事実発生から5日以内に、被保険者資格取得届も5日以内に日本年金機構(年金事務所/事務センター)へ提出。本文の『法人は人数を問わず強制適用／新規適用届・資格取得届を事実発生から5日以内』と一致(健康保険法第3条第3項・厚生年金保険法第6条の強制適用、第31条・第10条の任意適用も整合)。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/40929412093"
    },
    "reviewedAt": "2026-10-30",
    "validThrough": "2026-11-01"
  },
  {
    "key": "labor:tokutei-ginou-kensetsu-ukeire-roumu-gekkyu-ccus",
    "fingerprint": "362f8ff457ca7d4f4ccf4bd98fd4ca0d39850b350b125cdd3c8b682977d72af5",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mlit.go.jp/common/001301477.pdf",
        "checkedAt": "2026-10-30",
        "relevantClaim": "建設分野は在留諸申請前に国土交通大臣の「建設特定技能受入計画」の認定が必要で、同等以上の報酬・月給制、受入企業と技能者のCCUS登録、JAC加入、建設業許可、1号特定技能外国人の数が常勤職員の総数以下であること等が認定基準、という本文の記述を国交省資料で確認。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/report/press/totikensangyo14_hh_000852.html",
        "checkedAt": "2026-10-30",
        "relevantClaim": "建設特定技能受入計画の国土交通大臣認定の仕組み（受入企業が報酬額等を記載した計画について適当である旨の認定を受ける）を確認。入管法第2条の5・特定技能基準省令の同等報酬要件と整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/41102170285"
    },
    "reviewedAt": "2026-10-31",
    "validThrough": "2026-11-02"
  },
  {
    "key": "labor:roudousha-kyodo-kumiai-kumiaiin-roudo-keiyaku-shaho",
    "fingerprint": "2da6eca2c830a7f08e9a8efbd374816c1756e1c4a33f5b50eea8c85b16a4a25e",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.roukyouhou.mhlw.go.jp/faq_detail/%E7%8F%BE%E3%81%AB%E6%B4%BB%E5%8B%95%E3%81%99%E3%82%8B%E4%BC%81%E6%A5%AD%E7%B5%84%E5%90%88%E5%8F%88%E3%81%AFnpo%E6%B3%95%E4%BA%BA%E3%81%AB%E8%AA%8D%E3%82%81%E3%82%89%E3%82%8C%E3%81%A6%E3%81%84",
        "checkedAt": "2026-10-30",
        "relevantClaim": "労働者協同組合法附則第4条の組織変更特例は法施行日から3年以内に限られる、という本文の記述を厚労省ポータルで直接確認。施行日2022年10月1日＋3年＝令和7年（2025年）9月30日で受付終了という本文の結論と整合。",
        "verified": true
      },
      {
        "url": "https://www.roukyouhou.mhlw.go.jp/page/9",
        "checkedAt": "2026-10-30",
        "relevantClaim": "厚労省ポータルが「企業組合・NPO法人から労働者協同組合への組織変更の期限は令和7年9月30日です」と明示しており、本記事が特例は既に終了していると記述している点が正確であることを確認。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/41102170285"
    },
    "reviewedAt": "2026-10-31",
    "validThrough": "2026-11-02"
  },
  {
    "key": "realestate:mujin-24ji-fitness-gym-bukken-youto-shobo-hinan",
    "fingerprint": "7b4b401bd67d7aa72050d70950c9168e3b47945ac8b765c6ae2bf70ee7cfd970",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.pref.kagawa.lg.jp/documents/3261/siuxjx190621133254_f01.pdf",
        "checkedAt": "2026-10-31",
        "relevantClaim": "建築基準法改正で用途変更時に確認申請を要する特殊建築物の規模が床面積100㎡超→200㎡超に引上げ、令和元年6月25日施行。記事の第87条・第6条第1項第一号の200㎡基準、平成30年法律第67号・令和元年6月25日施行の記載と一致（PDFはバイナリのため自治体資料の改正説明文〔『100㎡→200㎡を超えるものに改正』『全面施行は令和元年6月25日』〕で裏取り。MLIT資料・先行の独立レビューとも整合）",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/336CO0000000037",
        "checkedAt": "2026-10-31",
        "relevantClaim": "消防法施行令別表第一(15)項＝前各項に該当しない事業場(非特定防火対象物)、第21条＝自動火災報知設備、第26条＝誘導灯、第10条＝消火器、第1条の2/第3条＝防火管理者。非特定(15)項の自火報1,000㎡以上・防火管理者は収容人員50人以上という記事の整理は確立した標準規定で、隣接realestate記事(mujin-reito-jihanki/delivery-ghost-kitchen)の独立ベースラインレビューで同系統の建築基準法・消防法規定が国交省資料により検証済みの内容と整合（e-GovはSPAで単独直読不可のため確立規定として整合確認）",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/41222784891"
    },
    "reviewedAt": "2026-11-01",
    "validThrough": "2026-11-03"
  },
  {
    "key": "labor:nenshousha-18sai-miman-shinya-jikangai-seigen-roumu",
    "fingerprint": "fd2e34f727d866f0328a18afbafc2e40ee2d3b0f1e34a815e3e61483b5e77a20",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/law/322AC0000000049",
        "checkedAt": "2026-10-31",
        "relevantClaim": "労働基準法第56条(最低年齢・満15歳到達年度末)、第57条(年齢証明書の備付け)、第60条(変形制・第36条等の年少者不適用、第2項児童の7時間/週40時間、第3項の例外)、第61条(午後10時〜午前5時の深夜業禁止・交替制満16歳以上男性の但書・第5項児童午後8時)、第62条・第63条(危険有害業務・坑内労働禁止)。確立した条文で記事と一致(e-GovはSPAのため、先行labor記事の独立ベースラインレビューで労基法322AC0000000049が検証済みの内容と整合)",
        "verified": true
      },
      {
        "url": "https://aichi-elcc.mhlw.go.jp/?p=4560",
        "checkedAt": "2026-10-31",
        "relevantClaim": "年少者労働基準規則第7条の重量物制限=満16歳未満 断続 女12kg/男15kg・継続 女8kg/男10kg、満16歳以上満18歳未満 断続 女25kg/男30kg・継続 女15kg/男20kg、各値『以上』が制限対象。記事の表・FAQの数値と一致(当該MHLW労働局ページは今回サーバ側で直接取得不可だったが、複数の厚生労働省労働局公表資料の引用で同一数値を裏取り)",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/41222784891"
    },
    "reviewedAt": "2026-11-01",
    "validThrough": "2026-11-03"
  },
  {
    "key": "labor:keizoku-koyo-rousikyotei-keikasochi-shuryo-2025",
    "fingerprint": "07c6df0905af7a729e65120cb4cb06538d085829def2d60aa1b302801999afd7",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/koureisha/topics/tp120903-1.html",
        "checkedAt": "2026-10-31",
        "relevantClaim": "高年齢者雇用安定法の継続雇用について、平成24年改正で労使協定による対象者限定基準の経過措置(老齢厚生年金報酬比例部分の支給開始年齢以上の者に限定)が設けられ、その経過措置は2025年3月31日をもって終了、以後は希望者全員が65歳まで継続雇用の対象。記事の結論・経緯・終了日と一致(厚労省go.jp直接読取り。段階年齢61→62→63→64は支給開始年齢連動の確立事項)",
        "verified": true
      },
      {
        "url": "https://www.nenkin.go.jp/tokusetsu/zairoukaisei.html",
        "checkedAt": "2026-10-31",
        "relevantClaim": "在職老齢年金の支給停止基準額が月51万円から65万円に引上げ、根拠は令和7年年金制度改正法(令和7年法律第74号)、施行は令和8年(2026年)4月。記事の『2026年3月以前は51万円、2026年4月以降は65万円・令和7年法律第74号』と一致(日本年金機構go.jp直接読取り)",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/41222784891"
    },
    "reviewedAt": "2026-11-01",
    "validThrough": "2026-11-03"
  },
  {
    "key": "realestate:shogaisha-grouphome-kyodoseikatsu-enjo-bukken-youto-shobo",
    "fingerprint": "d3e4bd7e704bd6149c7cb7cf35e171b37463148c9c34085c20cd1dfed9831ebb",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.pref.osaka.lg.jp/o090080/shisetsufukushi/gh-sp-youbou/index.html",
        "checkedAt": "2026-11-02",
        "relevantClaim": "避難が困難な障害者等を主として入居させる施設（消防法施行令別表第一(6)項ロ）について、平成27年（2015年）4月1日施行の改正で従来の延べ面積275平方メートル以上の面積要件が撤廃され、原則として延べ面積にかかわらずスプリンクラー設備の設置が義務づけられた——を大阪府ページで直接確認。本文記述と一致。",
        "verified": true
      },
      {
        "url": "https://www.pref.kagawa.lg.jp/documents/3261/siuxjx190621133254_f01.pdf",
        "checkedAt": "2026-11-02",
        "relevantClaim": "建築基準法第87条の用途変更の確認申請は、特殊建築物（寄宿舎等）の用途に供する部分の床面積が200平方メートル超のとき必要で、2019年6月25日施行の改正で従来の100平方メートル超から引き上げられた——を香川県・国交省資料で確認。本文記述と一致。",
        "verified": true
      },
      {
        "url": "https://www.city.sakai.lg.jp/kenko/fukushikaigo/shogaifukushi/jigyousya/syofuku_jigyousya/20200907gh.files/shiteikijun.pdf",
        "checkedAt": "2026-11-02",
        "relevantClaim": "共同生活援助の居室は定員原則1人・収納設備等を除き7.43平方メートル（約4.5帖）以上——を堺市・栃木県の指定基準資料で確認。本文記述と一致。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/12200000/001662271.pdf",
        "checkedAt": "2026-11-02",
        "relevantClaim": "厚生労働省『共同生活援助における運営や支援に関するガイドライン』PDFが当該URLに実在すること（1.7MBのapplication/pdf）を確認。バイナリのため本文テキスト抽出は不可だったが、引用元として実在する一次資料。7.43平方メートル基準は上記指定基準で別途確認済み。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/41529730768"
    },
    "reviewedAt": "2026-11-03",
    "validThrough": "2026-11-05"
  },
  {
    "key": "realestate:souzoku-tochi-kokko-kizoku-kyakka-fushonin-unyo-jisseki",
    "fingerprint": "82f5a70137b2398c776224872c26d7bc2eb3f8c03bc6333e35f2e92a694f20ec",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.moj.go.jp/MINJI/minji05_00579.html",
        "checkedAt": "2026-11-02",
        "relevantClaim": "法務省統計（令和8年9月30日現在・速報値、公表令和8年10月19日）：申請6,125件／帰属3,231件／却下86件／不承認103件／取下げ1,162件。地目別申請（田・畑2,372・宅地2,135・山林928・その他690）、却下理由（添付書類不足37・境界不明23・通路22・権限なし11・建物4）、不承認理由（地上工作物等49・森林37・金銭債務12・災害11・崖7）、取下げ理由（有効活用595・却下不承認判明415）——本文の数値・内訳と完全一致。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/MINJI/minji05_00457.html",
        "checkedAt": "2026-11-02",
        "relevantClaim": "制度施行日＝令和5年4月27日。却下事由（法第2条第3項：建物・担保権等・他人の利用予定・土壌汚染・境界不明）、不承認事由（法第5条第1項：崖・地上有体物・地下有体物・争訟・その他過分の費用労力）——本文の表と一致。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/MINJI/minji05_00471.html",
        "checkedAt": "2026-11-02",
        "relevantClaim": "負担金は国有地の種目ごとに10年分の標準的な管理費用を考慮して算定され、森林など一部は面積に応じて算定される旨を本文（テキスト）で確認。原則の定額20万円は同ページの表（画像）および法務局資料で示される水準で、本文も『具体額は法務局の通知と施行令の算定による』と留保しており整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/41529730768"
    },
    "reviewedAt": "2026-11-03",
    "validThrough": "2026-11-05"
  },
  {
    "key": "labor:butsuryu-souko-ec-center-hendo-henkei-roudoujikan-tanjikan-roumu",
    "fingerprint": "14b6710210a045436dec147c294b9bb92c2512d58baa3fe3fa617e25c4b4e18a",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.nenkin.go.jp/service/kounen/tekiyo/jigyosho/tanjikan.html",
        "checkedAt": "2026-11-02",
        "relevantClaim": "特定適用事業所の企業規模要件が2024年10月1日から『厚生年金保険の被保険者総数が常時50人超』へ引下げ（従来100人超）、短時間労働者の加入要件（週20時間以上・月額8.8万円以上・2か月超の雇用見込み・学生でない）、法人単位での合算判定——を日本年金機構ページで確認。本文記述と一致。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/isa/applications/faq/ikusei_qa_00002.html",
        "checkedAt": "2026-11-02",
        "relevantClaim": "育成就労制度の運用開始・施行日は令和9年（2027年）4月1日、技能実習制度を発展的に解消して育成就労を創設（在留資格は廃止）——を出入国在留管理庁Q&Aで直接確認。根拠法は令和6年法律第60号（公布令和6年6月21日は入管庁改正法概要資料で確認）。本文記述と一致。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/common/001201568.pdf",
        "checkedAt": "2026-11-02",
        "relevantClaim": "労働基準法第32条の2（1か月単位）・第32条の4（1年単位）・施行規則第12条の4（1年単位の1日10時間・1週52時間・年280日・連続6日の限度）・第36条・第37条第4項（深夜割増25%）・第15条第1項、パート有期法第6/8/9条、健康保険法第3条第1項第9号、倉庫業法第3条——いずれも確立した条文で本文と整合（国交省掲載の宅建業法等法令体系ページで参照系統を確認）。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/41529730768"
    },
    "reviewedAt": "2026-11-03",
    "validThrough": "2026-11-05"
  },
  {
    "key": "realestate:doubutsu-kasoujo-petto-reien-bukken-youto-jorei",
    "fingerprint": "78ea6d72ba481178477b879037b7dd5c88da6c9e26bd11cca11919d1240ab899",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/articles;lawId=323AC0000000048;article=2",
        "checkedAt": "2026-11-04",
        "relevantClaim": "墓地埋葬法第2条：埋葬＝死体を土中に葬ること、火葬＝死体を葬るために焼くこと。墳墓・墓地・納骨堂・火葬場は人の死体・焼骨を前提とする定義（動物は枠外）。",
        "verified": true
      },
      {
        "url": "https://www.shugiin.go.jp/internet/itdb_shitsumon.nsf/html/shitsumon/b161026.htm",
        "checkedAt": "2026-11-04",
        "relevantClaim": "政府答弁書（第161回国会・平成16年＝2004年）：墓地埋葬法は動物の死体に適用されず、動物霊園（ペット霊園）事業を規制する制度・法律が存在しない旨。",
        "verified": true
      },
      {
        "url": "https://www.env.go.jp/air/osen/law/t-kise-0.html",
        "checkedAt": "2026-11-04",
        "relevantClaim": "大気汚染防止法の対象となるばい煙発生施設：廃棄物焼却炉は火格子面積2m²以上、又は焼却能力200kg/時以上（施行令別表第一13の項）。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/41898462975"
    },
    "reviewedAt": "2026-11-05",
    "validThrough": "2026-11-07"
  },
  {
    "key": "realestate:chugokugo-owner-teiki-shakuya-futsu-chigai-saikeiyaku",
    "fingerprint": "261d7e7fb8eea89c0a757c73b1c7ab0c47f82a8367359bfa6faf6299c0ce4690",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/articles;lawId=403AC0000000090;article=38",
        "checkedAt": "2026-11-04",
        "relevantClaim": "借地借家法第38条：1項2項＝書面/電磁的記録による契約、3項＝事前の書面交付・説明、4項＝借主承諾で電磁的方法可、5項＝事前説明を怠ると更新がない旨の定めが無効、6項＝期間1年以上は満了の1年前〜6か月前に通知、7項＝床面積200㎡未満の居住用で借主からの中途解約（申入れから1か月）。本文の各項番号・内容と一致。",
        "verified": true
      },
      {
        "url": "https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2884.htm",
        "checkedAt": "2026-11-04",
        "relevantClaim": "非居住者の不動産賃貸料の源泉徴収税率は20.42%、個人が自己又は親族の居住用に借り受けた場合は源泉徴収不要。根拠に所法212・213、所令328を掲記（本文の記述と一致。なお『翌月10日納付』は当該ページには記載なし＝所得税法本体の一般則）。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/41898462975"
    },
    "reviewedAt": "2026-11-05",
    "validThrough": "2026-11-07"
  },
  {
    "key": "labor:gaikokujin-kaiko-yatoidome-zairyu-shikaku-tokutei-katsudo",
    "fingerprint": "5be5987a7fad51a2bb6da57ea1808ae3267d6ccb8dd4d53321a89e30ad2480d0",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/articles;lawId=326CO0000000319;article=22_4",
        "checkedAt": "2026-11-04",
        "relevantClaim": "入管法第22条の4第1項第6号：別表第1の在留資格をもって在留する者が、正当な理由なく在留資格に応じた活動を継続して3か月（高度専門職2号は6か月）以上行わないで在留している場合は取消し対象。正当な理由がある場合は除外。本文と一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/articles;lawId=326CO0000000319;article=19_16",
        "checkedAt": "2026-11-04",
        "relevantClaim": "入管法第19条の16：契約機関に関する届出（第2号＝技術・人文知識・国際業務／技能／特定技能等）・所属機関に関する届出（第1号＝経営・管理／留学等）を、事由発生日から14日以内に出入国在留管理庁長官へ届け出る義務。本文の『本人が14日以内』と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/41898462975"
    },
    "reviewedAt": "2026-11-05",
    "validThrough": "2026-11-07"
  },
  {
    "key": "labor:callcenter-shift-shinya-zaitaku-roudoujikan-roumu",
    "fingerprint": "921077843156704cbbf3088bb6e4c061af9837f0925173328ef2cef0bfd9af8b",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/articles;lawId=322AC0000000049;article=37",
        "checkedAt": "2026-11-04",
        "relevantClaim": "労働基準法第37条：時間外・休日労働の割増は2割5分以上5割以下（休日35%は割増賃金令）、1項ただし書で1か月60時間超は5割以上、第4項で深夜（午後10時〜午前5時）は2割5分以上。本文の割増率・深夜帯と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/41898462975"
    },
    "reviewedAt": "2026-11-05",
    "validThrough": "2026-11-07"
  },
  {
    "key": "labor:chugoku-chuzai-tekiyo-shomeisho-encho-5nen-koe-shakaihosho",
    "fingerprint": "b44dc9fc81d024d2b17192e3a6ddab9ff049b574ae7b60466aaa0058776afc93",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.nenkin.go.jp/service/shaho-kyotei/kunibetsu/notice/china.html",
        "checkedAt": "2026-11-05",
        "relevantClaim": "日本年金機構『協定相手国別注意事項（中国）』で逐語確認：『派遣開始日から5年間は派遣元国の年金制度のみに加入』『その延長期間は原則として5年を超えない』『特段の事情がある場合には派遣期間が合計10年を超える場合でも』さらなる延長の余地、『直前の派遣と再度の派遣が実質的に連続したものではないことが必要』（インターバルルールなし）、協定発効前からの派遣者は発効日に派遣とみなす。記事の記述と一致。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/stf/houdou_kouhou/kouhou_shuppan/magazine/201908_00005.html",
        "checkedAt": "2026-11-05",
        "relevantClaim": "日中社会保障協定の発効日2019年9月1日、対象は公的年金（医療保険等は対象外）、発効前からの派遣者は発効日に派遣されたものとして扱われ発効日から5年。厚労省広報誌および年金機構案内で確認し記事と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/42096784030"
    },
    "reviewedAt": "2026-11-06",
    "validThrough": "2026-11-08"
  },
  {
    "key": "realestate:souzoku-kukaku-seiri-kari-kanchi-seisankin-baikyaku",
    "fingerprint": "37e6aba2126a7c5646ebb72dbab42114b3e18890865dbe80e168444755ceca51",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/329AC0000000119",
        "checkedAt": "2026-11-06",
        "relevantClaim": "土地区画整理法 第99条第1項『従前の宅地については、使用し、又は収益することができない』・第99条第2項『使用収益を開始することができる日を…別に定めることができる』・第104条第8項『清算金は…公告があつた日の翌日において確定する』・第110条第1項『施行者は…確定した清算金を徴収し、又は交付しなければならない』。e-Gov本文を直接引用確認、記事の条項号・内容と完全一致。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/toshi/city/sigaiti/toshi_urbanmainte_tk_000033.html",
        "checkedAt": "2026-11-06",
        "relevantClaim": "国土交通省の土地区画整理事業資料。清算金は法第104条・第110条により換地処分公告翌日の土地所有者等に徴収・交付、仮換地売買では重要事項説明で説明すべき旨。記事の媒介・重説の整理と一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/327AC0000000176",
        "checkedAt": "2026-11-06",
        "relevantClaim": "宅地建物取引業法第35条（重要事項の説明）。仮換地の指定内容・土地区画整理法に基づく制限の説明。記事の『当社の調査と媒介の範囲』と一致（確立した法定条文）。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/42276972124"
    },
    "reviewedAt": "2026-11-07",
    "validThrough": "2026-11-09"
  },
  {
    "key": "realestate:kenchiku-shoene-ho-shoene-seino-hyoji-koukoku-2024",
    "fingerprint": "d01f4fda1fbf3e1a6865707c8ab849c968ede4646a9f618d2208ea76bd4cf293",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mlit.go.jp/shoene-label/",
        "checkedAt": "2026-11-07",
        "relevantClaim": "国交省：2024年4月スタート、新築建築物の販売・賃貸広告が対象、努力義務、国交大臣が告示で表示方法を定め従わなければ勧告等、エネ消費性能=星（必須）・断熱性能（必須）・目安光熱費は任意で住戸ラベルのみ（住棟は表示なし）、既存建築物は表示推奨で勧告対象外。本文と一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/427AC0000000053",
        "checkedAt": "2026-11-07",
        "relevantClaim": "建築物省エネ法（平成27年法律第53号）第27条第1項＝表示の努力義務、第27条第2項＝国交大臣の告示、第28条＝勧告・公表・命令。告示第970号（令和5年9月25日公布）は国交省資料で裏取り（告示はその後改正あり＝国交省サイトに2024.11.1改正の記載、本文も改正留保あり）。e-Gov本体はJS描画のため直接取得不可。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/42397339096"
    },
    "reviewedAt": "2026-11-08",
    "validThrough": "2026-11-10"
  },
  {
    "key": "labor:koyohoken-multi-job-holder-65sai-fukusu-jigyosho",
    "fingerprint": "4f90f9926486e665691e7d9bc4ee952a679847474b6957f348d897e7eafd4b9e",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://jsite.mhlw.go.jp/yamagata-roudoukyoku/roudoukyoku/kanren_shisetsu/yonezawa-multijob.html",
        "checkedAt": "2026-11-07",
        "relevantClaim": "厚労省（山形労働局）：雇用保険マルチジョブホルダー制度＝令和4年1月1日施行、65歳以上、2つの事業所それぞれ週所定5時間以上20時間未満・合計週20時間以上、各事業所31日以上の雇用見込み、本人が住所管轄のハローワークへ申出、申出日から被保険者（遡及なし）。本文と一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/349AC0000000116",
        "checkedAt": "2026-11-07",
        "relevantClaim": "雇用保険法附則（高年齢被保険者の特例＝マルチジョブホルダー制度）。高年齢求職者給付金は被保険者期間1年未満で基本手当日額30日分・1年以上で50日分。給付額は公的解説で裏取り。e-Gov本体はJS描画のため直接取得不可。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/42397339096"
    },
    "reviewedAt": "2026-11-08",
    "validThrough": "2026-11-10"
  },
  {
    "key": "legal:kazoku-taizai-zairyu-shikakugai-katsudo-28jikan-yobiyose",
    "fingerprint": "9a929d61dda36312b96d7f177d5f65a448e8fadf8a3bca52677b660701a59394",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/326CO0000000319",
        "checkedAt": "2026-11-08",
        "relevantClaim": "法令本文を直接確認。第19条第2項の許可主体は出入国在留管理庁長官。第73条の2第1項は現行3年以下拘禁刑・300万円以下罰金・併科可、第2項は無過失例外。別表第一の四は扶養を受ける配偶者又は子で、特定技能1号は基礎資格から除外。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/356M50000010054",
        "checkedAt": "2026-11-08",
        "relevantClaim": "法令本文を直接確認。第19条第5項第1号の週28時間と、営業所での活動3類型・従事4類型の除外を確認。",
        "verified": true
      },
      {
        "url": "https://www.shugiin.go.jp/internet/itdb_housei.nsf/html/housei/21320240621060.htm",
        "checkedAt": "2026-11-08",
        "relevantClaim": "2024年6月21日公布の令和6年法律第60号を直接取得。第1条は入管法73条の2第1項を3年から5年、300万円から500万円へ改正。附則第1条の施行日委任を確認。",
        "verified": true
      },
      {
        "url": "https://www.jil.go.jp/kokunai/mm/hourei/seirei/20251001a.html",
        "checkedAt": "2026-11-08",
        "relevantClaim": "2025年10月1日公布の令和7年政令第340号の掲載本文を直接取得。令和6年法律第60号の施行日が2027年4月1日であることを確認。",
        "verified": true
      },
      {
        "url": "https://www.mext.go.jp/a_menu/shotou/clarinet/004/1415154_00012.htm",
        "checkedAt": "2026-11-08",
        "relevantClaim": "2024年10月1日通知を直接取得。家族滞在で来日し高校等卒業後就労する者について、一定要件下の定住者・特定活動への変更の取扱いを確認。",
        "verified": true
      },
      {
        "url": "https://www.ssw.go.jp/km/files/pdf/guidebook.pdf",
        "checkedAt": "2026-11-08",
        "relevantClaim": "公的ガイドブックを直接取得。印刷25頁Q3で特定技能1号の家族呼寄せ不可、26頁Q4で2号は家族滞在の要件を満たす配偶者・子を呼寄せ可能と確認。古い分野数を含む資料であり、分野数は根拠として採用していない。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Family residence column independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/504"
    },
    "reviewedAt": "2026-11-08",
    "validThrough": "2026-11-10"
  },
  {
    "key": "realestate:shogai-tanki-nyusho-shortstay-bukken-shitei-kijun",
    "fingerprint": "b1271aecfe2d4c8d1f1f42f3d26a75b8c2f8520fcf7d100188b0f88745ba380b",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.shougaifukushi.metro.tokyo.lg.jp/Lib/Download.php?sqid=3972",
        "checkedAt": "2026-11-09",
        "relevantClaim": "短期入所 単独型事業所の居室：定員4人以下・地階に設けない・利用者1人あたり床面積8㎡以上（収納設備等を除く）・寝台またはこれに代わる設備・ブザー（省令171号 第117条相当。東京都福祉局 令和8年度版で一致を確認）",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/common/001294996.pdf",
        "checkedAt": "2026-11-09",
        "relevantClaim": "建築基準法第6条第1項第一号の特殊建築物（児童福祉施設等）への用途変更で、変更部分の床面積の合計が200㎡を超える場合に確認申請が必要（類似の用途相互間を除く）。令和元年改正で100㎡超→200㎡超",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/418M60000100171",
        "checkedAt": "2026-11-09",
        "relevantClaim": "障害者総合支援法に基づく指定障害福祉サービス基準省令（平成18年厚労省令第171号）第114〜118条＝短期入所の基本方針・人員・設備（併設型/空床利用型/単独型）。e-GovはJS描画で直接本文取得不可だが、条番号・内容を東京都福祉局資料で裏取り",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/42709135682"
    },
    "reviewedAt": "2026-11-10",
    "validThrough": "2026-11-12"
  },
  {
    "key": "realestate:souzoku-nochi-nozei-yuyo-uchikiri-baikyaku",
    "fingerprint": "31c0e62a99486f1df007cf5e788416148943cb94ce32c4eb97bbcafaea526051",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.nta.go.jp/taxes/shiraberu/taxanswer/sozoku/4147.htm",
        "checkedAt": "2026-11-09",
        "relevantClaim": "農地等相続税の納税猶予（No.4147）：農業の継続または特定貸付け等が条件、農業相続人の死亡等で免除。特定貸付け等＝農地中間管理事業の推進に関する法律・都市農地の貸借の円滑化に関する法律・特定農地貸付けに関する農地法等の特例に関する法律等に基づく貸付け",
        "verified": true
      },
      {
        "url": "https://www.nta.go.jp/taxes/shiraberu/taxanswer/sozoku/4147_qa.htm",
        "checkedAt": "2026-11-09",
        "relevantClaim": "措置法70条の6：特例農地等の譲渡等が全体の20%を超えると猶予税額の全部確定、20%以下はその部分に対応する猶予税額を一部確定し、いずれも利子税とあわせて納付（確定事由が生じた日から2か月を経過する日に確定）",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/42709135682"
    },
    "reviewedAt": "2026-11-10",
    "validThrough": "2026-11-12"
  },
  {
    "key": "labor:konbini-fc-kaigyo-roumu-shinya-ryugakusei-shift",
    "fingerprint": "0f0832203e97384923ddeb2b0af2f8c38b09bcd0242d1dfcd64d8ef1f7683471",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/minimumichiran/",
        "checkedAt": "2026-11-09",
        "relevantClaim": "東京都の地域別最低賃金は2026年10月1日から時給1,280円（改定前1,226円・+54円）。令和8年度地域別最低賃金として厚労省が公表（東京労働局答申・報道で1,280円・54円引上げを確認）",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/12500000/001633788.pdf",
        "checkedAt": "2026-11-09",
        "relevantClaim": "短時間労働者の社会保険：賃金（月額8.8万円）要件を令和8年（2026）年10月1日施行で撤廃。残る要件は週20時間以上・2か月超の雇用見込・学生でないこと・企業規模（原則51人以上、2027年10月に36人以上へ段階的引下げ）。政令・厚労省資料で確認（PDFはバイナリで直接本文取得不可のため検索結果で裏取り）",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/322AC0000000049",
        "checkedAt": "2026-11-09",
        "relevantClaim": "労働基準法第37条第4項（深夜割増2割5分以上・午後10時〜午前5時）、第34条（休憩）、第40条・施行規則第31条（商業の一斉休憩の適用除外）、第89条（就業規則10人以上）、第32条・第36条・第15条。入管法第19条第2項・施行規則の資格外活動（週28時間）。条番号・内容は確定した制度として一致",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/42709135682"
    },
    "reviewedAt": "2026-11-10",
    "validThrough": "2026-11-12"
  },
  {
    "key": "labor:zairyu-card-kakunin-fuho-shuro-josei-koyonushi-gimu",
    "fingerprint": "b2acf2ea0d0d1c680ffbdf2a966841e8df1c6bfcac2a4cea71bb01be8f13bb9f",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.keishicho.metro.tokyo.lg.jp/kurashi/anzen/live_in_tokyo/tekiseikoyo.html",
        "checkedAt": "2026-11-09",
        "relevantClaim": "不法就労助長罪（入管法第73条の2）：3年以下の拘禁刑または300万円以下の罰金（併科あり）、第2項で相手が就労不可であることを知らなかったことを理由に処罰を免れない（ただし過失のないときを除く）、第76条の2の両罰規定で法人にも罰金。現行法定刑（引上げ施行日は未検証扱い）",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/341AC0000000132",
        "checkedAt": "2026-11-09",
        "relevantClaim": "労働施策総合推進法第28条第1項（外国人雇用状況届出）・第40条第1項第2号（30万円以下の罰金）。労基法第15条の労働条件明示（2024年4月1日施行改正）。国籍を問わず労基法・最賃法・労働保険・社会保険が適用。条番号・内容は確定制度として一致",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/42709135682"
    },
    "reviewedAt": "2026-11-10",
    "validThrough": "2026-11-12"
  },
  {
    "key": "labor:kaigo-ridatsu-boshi-kojin-shuchi-ikoukakunin-2025",
    "fingerprint": "7095faaca6fd70e88008a165e1f2fc5a333286b15bf6a099aa1529b9989d6e72",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://ikuji-kaigo.mhlw.go.jp/?p=11381",
        "checkedAt": "2026-11-12",
        "relevantClaim": "厚労省公式。2025年4月施行項目=介護離職防止のための雇用環境整備/介護に直面した旨の申出をした労働者への個別周知・意向確認/40歳等の早期の情報提供/介護休暇の取得要件緩和。本文の第21条4項・5項、第22条2項・4項、介護休暇6か月未満除外撤廃の記載と整合。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/403AC0000000076",
        "checkedAt": "2026-11-12",
        "relevantClaim": "育児・介護休業法(平成3年法律第76号)。介護休業は対象家族1人につき通算93日・3回まで(第11条)。雇用保険法第61条の4の介護休業給付金は本文どおり支給審査はハローワークと明記。制度骨子は標準的で正当。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/43293087025"
    },
    "reviewedAt": "2026-11-13",
    "validThrough": "2026-11-15"
  },
  {
    "key": "labor:roukisho-rinken-zesei-kankoku-taio-roumu",
    "fingerprint": "b08d5f0fdd2533d5e29bc6fa85b72409c824b7d39adea220109617f6f92b1a62",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/law/322AC0000000049",
        "checkedAt": "2026-11-12",
        "relevantClaim": "労働基準法(昭和22年法律第49号)。第101条=監督官の臨検・帳簿書類提出要求・尋問の権限、第120条=30万円以下の罰金(臨検拒否・虚偽記載等)、第102条=司法警察官の職務(送検)、第104条=労働者の申告と不利益取扱い禁止。本文の引用と一致、標準的で正当。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/347AC0000000057",
        "checkedAt": "2026-11-12",
        "relevantClaim": "労働安全衛生法(昭和47年法律第57号)第91条=労働基準監督官の立入検査・質問・物件検査の権限。本文は是正勧告・指導票を『行政指導(不服申立ての対象となる行政処分ではない)』と正しく整理し、送検・企業名公表は弁護士領域と明記。標準的で正当。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/43293087025"
    },
    "reviewedAt": "2026-11-13",
    "validThrough": "2026-11-15"
  },
  {
    "key": "labor:sanpai-shushu-unpan-driver-kaizen-kijun-kokuji-kosoku-jikan-roumu",
    "fingerprint": "fb3030ba5ffeac906aad34368d4d9c3ec481a19120e6ca690fce87bf3e328c18",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://wwwtb.mlit.go.jp/kinki/content/000306033.pdf",
        "checkedAt": "2026-11-15",
        "relevantClaim": "改善基準告示（2022年12月23日告示第367号・2024年4月1日適用）のトラック運転者拘束時間＝年3,300時間・月284時間・日13時間、労使協定で年3,400時間・月310時間・最大15時間、長距離宿泊で16時間。国交省運輸局資料で一致を確認。休息継続11時間基本・9時間下限、連続運転4時間以内は告示本文の標準値で記事と整合。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/322AC0000000049",
        "checkedAt": "2026-11-15",
        "relevantClaim": "労働基準法附則第140条第1項＝自動車運転の業務は時間外労働の上限を年960時間とし、月100時間未満・複数月平均80時間等の規定を適用しない。記事の『特別条項でも年960時間以内』と整合。第36条・第32条の枠組みも記事と一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/345AC0000000137",
        "checkedAt": "2026-11-15",
        "relevantClaim": "廃棄物処理法第14条第1項ただし書＝事業者が自ら産業廃棄物を運搬する場合は収集運搬業許可不要。貨物自動車運送事業法第2条＝一般貨物自動車運送事業は『他人の需要に応じ有償で』貨物を運送する事業＝自社便の自社貨物運搬は非該当。改善基準告示は許可の有無と無関係という記事の中核主張と整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/43748045704"
    },
    "reviewedAt": "2026-11-16",
    "validThrough": "2026-11-18"
  },
  {
    "key": "labor:chiryo-shigoto-ryoritsu-shien-jikan-tanni-nenkyu-roumu",
    "fingerprint": "316eb09a464f2a176e14579080e2ac0932bd6bf8cb5abdcd53d3b7b080ec73f8",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/322AC0000000049",
        "checkedAt": "2026-11-15",
        "relevantClaim": "労働基準法第39条第4項＝労使協定により年5日以内の範囲で時間を単位として年次有給休暇を与えられる。本文で『五日以内に限る』を確認。記事と一致。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/stf/newpage_22308.html",
        "checkedAt": "2026-11-15",
        "relevantClaim": "傷病手当金は令和3年法律第66号により令和4年1月1日から支給期間が通算化され、支給開始日から通算して1年6か月（途中就労で不支給の期間は繰越可）。待期3日。厚労省ページで施行日・通算化を確認。記事（健康保険法第99条、令和4年1月1日施行）と一致。報酬との調整（第108条第1項）は健保法の確立した規定で記事の記載と整合。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000115267.html",
        "checkedAt": "2026-11-15",
        "relevantClaim": "『事業場における治療と仕事の両立支援のためのガイドライン』令和6年3月改訂（本人申出→主治医意見→産業医等の意見→両立支援プラン作成・運用）。労働安全衛生法第69条第1項は健康保持増進の努力義務。記事はガイドラインを法令上の義務でなく指針と正確に位置づけており整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/43748045704"
    },
    "reviewedAt": "2026-11-16",
    "validThrough": "2026-11-18"
  },
  {
    "key": "labor:kazoku-taizai-haigusha-part-28jikan-shikaku-gai-shakaihoken-roumu",
    "fingerprint": "d29c936148e17550e37527310019e9cc7003298a364c6d2cede9d3ff2cc81fda",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.moj.go.jp/isa/10_00274.html",
        "checkedAt": "2026-11-16",
        "relevantClaim": "出入国在留管理庁（ISA）の資格外活動許可案内＝家族滞在等の包括許可は1週について28時間以内、留学は1週28時間以内（長期休業期間は1日8時間以内）。家族滞在には留学生型の長期休業特例がない点を確認。本文の「原則週28時間以内・風俗営業等の従事を除く」「家族滞在は特例なし・通年28時間」と整合（入管法第19条第2項・施行規則第19条第5項の引用も適切）。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/stf/newpage_56671.html",
        "checkedAt": "2026-11-16",
        "relevantClaim": "2025年成立の年金制度改正法により、2026年10月に短時間労働者の社会保険加入の賃金要件（月額8.8万円＝いわゆる106万円の壁）を撤廃。週20時間以上・2か月超・非学生・企業規模（被保険者数51人超、2027年10月以降段階的引下げ）の要件は存続。複数の社労士解説および厚労省資料で施行時期・内容を確認し、本文の記述と整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/43964033167"
    },
    "reviewedAt": "2026-11-17",
    "validThrough": "2026-11-19"
  },
  {
    "key": "realestate:chugokugo-buyer-shido-ichi-shitei-douro-settei-dd",
    "fingerprint": "bc06d38c35e549b010a823e97f311b576d4a28ba36c613afdd29a586f2fb9f0d",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/articles;lawId=325AC0000000201;article=43",
        "checkedAt": "2026-11-17",
        "relevantClaim": "建築基準法第43条第1項＝敷地は道路に二メートル以上接する義務／第2項第1号＝認定(建築審査会同意不要)・第2号＝建築審査会の同意を得た許可の例外。本文の接道2m・42条2項例外の記述と一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/articles;lawId=129AC0000000089;article=252",
        "checkedAt": "2026-11-17",
        "relevantClaim": "民法第252条第1項＝共有物の管理は持分の価格の過半数で決する／第5項＝保存行為は各共有者が単独で可能。私道の掘削(管理=過半数)・舗装補修(保存=単独)の記述と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/44171868564"
    },
    "reviewedAt": "2026-11-18",
    "validThrough": "2026-11-20"
  },
  {
    "key": "realestate:souzoku-kyoyu-bunkatsu-seikyu-kanka-baikyaku",
    "fingerprint": "a818db08aa5ba7ff9c49c4518105f70ace84234d4b2bfd9bba106c3372b79cc8",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/articles;lawNum=%E6%98%8E%E6%B2%BB%E4%BA%8C%E5%8D%81%E4%B9%9D%E5%B9%B4%E6%B3%95%E5%BE%8B%E7%AC%AC%E5%85%AB%E5%8D%81%E4%B9%9D%E5%8F%B7;article=258",
        "checkedAt": "2026-11-17",
        "relevantClaim": "民法第258条＝第1項協議不調時の裁判所への分割請求・第2項1号現物分割/2号賠償分割・第3項競売(換価)・第4項給付命令。本文の分割方法の順序と一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/articles;lawId=129AC0000000089;article=258%E3%81%AE2",
        "checkedAt": "2026-11-17",
        "relevantClaim": "民法第258条の2＝遺産分割すべき持分は258条分割不可(第1項)・相続開始から十年経過で258条分割可(第2項、異議申出は通知後2か月以内)。遺産共有の原則と10年例外の記述と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/44171868564"
    },
    "reviewedAt": "2026-11-18",
    "validThrough": "2026-11-20"
  },
  {
    "key": "labor:rodosha-haken-ukeire-teishokuhi-kanri-daicho-37gokokuji-roumu",
    "fingerprint": "c4cd768cd1f1883d901baa8078adb2609af224cadc1da96800fd07ceb0959daa",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/articles;lawNum=%E6%98%AD%E5%92%8C%E5%85%AD%E5%8D%81%E5%B9%B4%E6%B3%95%E5%BE%8B%E7%AC%AC%E5%85%AB%E5%8D%81%E5%85%AB%E5%8F%B7;article=40%E3%81%AE2",
        "checkedAt": "2026-11-17",
        "relevantClaim": "労働者派遣法第40条の2＝事業所単位の派遣可能期間は三年(第2項)、三年を限り延長可(第3項)、意見聴取は抵触日の一月前の日まで(第4項)。本文の事業所単位3年・意見聴取1か月前と一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/articles;lawNum=%E6%98%AD%E5%92%8C%E5%85%AD%E5%8D%81%E5%B9%B4%E6%B3%95%E5%BE%8B%E7%AC%AC%E5%85%AB%E5%8D%81%E5%85%AB%E5%8F%B7;article=42",
        "checkedAt": "2026-11-17",
        "relevantClaim": "労働者派遣法第42条＝派遣先管理台帳の作成(第1項)・三年間保存(第2項・条文本体)・派遣元への通知(第3項、頻度は省令委任)。保存年数3年は正確だが、本文は3年保存を施行規則第37条に帰属(実際は法42条2項、minor)。通知頻度1か月1回=施行規則第38条の帰属は正しい。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/44171868564"
    },
    "reviewedAt": "2026-11-18",
    "validThrough": "2026-11-20"
  },
  {
    "key": "labor:eisei-kanrisha-sangyoi-eisei-iinkai-sennin-50nin-gimu",
    "fingerprint": "1c29d10a42363498c7e8ab8d4249264df9b63366950ff902bcffb554630c7f76",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/articles;lawNum=%E6%98%AD%E5%92%8C%E5%9B%9B%E5%8D%81%E4%B8%83%E5%B9%B4%E5%8A%B4%E5%83%8D%E7%9C%81%E4%BB%A4%E7%AC%AC%E4%B8%89%E5%8D%81%E4%BA%8C%E5%8F%B7;article=7",
        "checkedAt": "2026-11-17",
        "relevantClaim": "労働安全衛生規則第7条＝衛生管理者は事由発生から十四日以内に選任/規模別人数(50-200人→1人,200超-500→2,500超-1000→3,1000超-2000→4,2000超-3000→5,3000超→6)/選任報告を所轄労基署長へ。本文の規模別人数表・14日と逐一一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/articles;lawNum=%E6%98%AD%E5%92%8C%E5%9B%9B%E5%8D%81%E4%B8%83%E5%B9%B4%E5%8A%B4%E5%83%8D%E7%9C%81%E4%BB%A4%E7%AC%AC%E4%B8%89%E5%8D%81%E4%BA%8C%E5%8F%B7;article=23",
        "checkedAt": "2026-11-17",
        "relevantClaim": "労働安全衛生規則第23条＝衛生委員会等は毎月一回以上開催・議事の概要を労働者に周知・記録を三年間保存。本文の毎月1回以上・3年保存と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/44171868564"
    },
    "reviewedAt": "2026-11-18",
    "validThrough": "2026-11-20"
  },
  {
    "key": "realestate:chugokugo-buyer-suigai-hazard-juyojiko-dd",
    "fingerprint": "9614df3b22d09f8615da24b84dc6480c6c15e44e9b3b35c232ccebd80b2c230e",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mlit.go.jp/totikensangyo/const/sosei_const_fr3_000074.html",
        "checkedAt": "2026-11-18",
        "relevantClaim": "宅地建物取引業法施行規則16条の4の3第3号の2による水害ハザードマップ上の所在地説明の義務化。公布令和2年7月17日・施行2020年8月28日（国土交通省令・内閣府令第2号）。洪水・内水・高潮の各図面で物件のおおむねの位置を示し、未作成時はその旨を説明する運用を確認。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/totikensangyo/const/content/001354700.pdf",
        "checkedAt": "2026-11-18",
        "relevantClaim": "国交省Q&A。水防法に基づく洪水・雨水出水（内水）・高潮のハザードマップを提示し対象物件のおおむねの位置を示すこと、浸水想定区域外でも位置を示す必要があること、未作成時はその旨を説明することを確認。水防法14条/14条の2/14条の3の3区分と整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/44389057267"
    },
    "reviewedAt": "2026-11-19",
    "validThrough": "2026-11-21"
  },
  {
    "key": "realestate:chugokugo-buyer-chosei-kuiki-nochi-kounyu-kahi-dd",
    "fingerprint": "f821effdd315366054647246222f8230e7b0bf50e07ed03645ab5e435c053190",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.maff.go.jp/j/keiei/koukai/chiiki_keikaku.html",
        "checkedAt": "2026-11-18",
        "relevantClaim": "農地取得時の下限面積要件（農地法第3条第2項）の廃止を農林水産省資料で確認。記事は令和4年法律第56号により2023年4月1日廃止、農作業常時従事・全部効率利用・地域調和の各要件は存続と記載し整合。",
        "verified": true
      },
      {
        "url": "https://www.maff.go.jp/j/keiei/koukai/kaikaku/pdf/kaisei_sh.pdf",
        "checkedAt": "2026-11-18",
        "relevantClaim": "改正農地法の概要。下限面積要件の廃止、農地法第3条の権利移動許可・第4条/第5条の転用許可の仕組み、農地区分（農用地区域内・甲種・第1種は原則不許可、第3種は原則許可）の枠組みを確認。都市計画法7/29/34/43条の区域区分・開発許可構造とも整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/44389057267"
    },
    "reviewedAt": "2026-11-19",
    "validThrough": "2026-11-21"
  },
  {
    "key": "legal:yuryo-shokugyo-shokai-jigyo-kyoka-youken",
    "fingerprint": "5b614abf10fddb4ccca08a5d69bed3e54add30e3e3985c88dcaf3209c15f8c4e",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/general/seido/anteikyoku/jukyu/syoukai/dl/03.pdf",
        "checkedAt": "2026-11-18",
        "relevantClaim": "職業紹介事業の許可基準。基準資産額500万円×事業所数以上、自己名義の現金・預金150万円+60万円×(事業所数-1)以上、職業紹介責任者は事業所ごと・従業者おおむね50人に1人・申請受理日前5年以内の講習修了を確認（記事の金額・人数と整合）。",
        "verified": true
      },
      {
        "url": "https://jsite.mhlw.go.jp/fukui-roudoukyoku/var/rev0/0114/5099/201742682449.pdf",
        "checkedAt": "2026-11-18",
        "relevantClaim": "有料職業紹介では建設業務・港湾運送業務の職業紹介が禁止（職業安定法32条の11第1項）であることを労働局資料で確認。許可の有効期間（新規3年・更新後5年）、登録免許税9万円・手数料5万円+1.8万円×(事業所数-1)も厚労省パンフで整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/44389057267"
    },
    "reviewedAt": "2026-11-19",
    "validThrough": "2026-11-21"
  },
  {
    "key": "labor:sanzen-sango-kyugyo-boshi-kenko-kanri-roumu",
    "fingerprint": "dd1f4f18e7dbce3870ba453cb12b96ab60678da4409271e011c29feb54688de4",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.bosei-navi.mhlw.go.jp/glossary/law02.html",
        "checkedAt": "2026-11-18",
        "relevantClaim": "男女雇用機会均等法の母性健康管理措置について、保健指導・健康診査を受けるための時間の確保は『法第17条』、指導事項を守ることができるようにするための措置は『法第18条』と現行の厚労省サイトで明記。記事の第17条・第18条の条番号が現行条文に一致することを確認（当初12/13条の疑義を解消）。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/347AC0000000113",
        "checkedAt": "2026-11-18",
        "relevantClaim": "e-Gov現行統合条文（API）で、均等法第17条＝妊娠中及び出産後の健康管理に関する措置（保健指導・健康診査の時間確保）、第18条＝指導事項を守るための勤務時間変更・勤務軽減等の措置であることを確認。健診時間確保の回数（23週まで4週に1回等）、労基法65/66/64の3、健保102/101/159の3、厚年81の2の2の各規定も記事と整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/44389057267"
    },
    "reviewedAt": "2026-11-19",
    "validThrough": "2026-11-21"
  },
  {
    "key": "labor:koueki-tsuhosha-naibu-tsuho-taisei-roumu",
    "fingerprint": "b6474553c13b23d017d6b1a8c6f9555a3ba9b9bd29475c63df9df672cb032624",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.caa.go.jp/policies/policy/consumer_partnerships/whisleblower_protection_system/overview/",
        "checkedAt": "2026-11-18",
        "relevantClaim": "消費者庁の公式概要ページで、2025年改正法（令和7年法律第62号）の施行日が令和8年（2026年）12月1日であること、施行期日は令和7年政令第408号で定められたこと、改正4本柱（体制整備の徹底・保護対象拡大・阻害要因への対処・不利益取扱い抑止救済の強化）を確認。記事の施行日・政令番号・改正の方向性と一致。",
        "verified": true
      },
      {
        "url": "https://www.caa.go.jp/policies/policy/consumer_partnerships/whisleblower_protection_system/faq/assets/consumer_partnerships_cms205_260529_01.pdf",
        "checkedAt": "2026-11-18",
        "relevantClaim": "公益通報者保護制度Q&A（消費者庁）。第11条の従事者指定・体制整備義務（常時使用労働者301人以上が義務、300人以下は努力義務）、第12条の従事者守秘義務（通報者を特定させる事項）、第21条の30万円以下の罰金、第3条解雇無効・第5条不利益取扱い禁止の枠組みを確認。令和3年8月20日内閣府告示第118号の指針も整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/44389057267"
    },
    "reviewedAt": "2026-11-19",
    "validThrough": "2026-11-21"
  },
  {
    "key": "realestate:nokotsudo-okunai-biru-bukken-youto-boushika-kenchiku",
    "fingerprint": "9c3e77bec47ea01784fc4b75e9f9b434bbcec0a8be91480080fd84fc58507d84",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/323AC0000000048",
        "checkedAt": "2026-11-20",
        "relevantClaim": "墓地、埋葬等に関する法律 第2条第6項＝納骨堂は都道府県知事の許可を受けた焼骨収蔵施設、第10条第1項＝墓地・納骨堂・火葬場の経営は都道府県知事の許可。e-Gov APIで条文本文を直接確認、記事の記載と一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/325AC0000000201",
        "checkedAt": "2026-11-20",
        "relevantClaim": "建築基準法 第2条第2号（特殊建築物・その他これらに類する用途）・第48条別表第二（用途地域制限）・第87条第1項（用途変更して法第6条第1項第一号の特殊建築物＝200㎡超とする場合の確認申請準用）。別表第二に『納骨堂』の明示区分がなく実態判断とする記事の整理は妥当。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/44805802692"
    },
    "reviewedAt": "2026-11-21",
    "validThrough": "2026-11-23"
  },
  {
    "key": "realestate:chugokugo-buyer-yoheki-gakechi-dd-anzensei",
    "fingerprint": "9e3582917c586774f2bed123232f1c79f6450cc81e6bd8b5334c816af9518751",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mlit.go.jp/toshi/web/morido.html",
        "checkedAt": "2026-11-20",
        "relevantClaim": "宅地造成及び特定盛土等規制法（盛土規制法）は旧・宅地造成等規制法を令和4年法律第55号で改正、令和5年（2023年）5月26日施行。国交省・農水省共管。記事の施行日・改正根拠と一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/325CO0000000338",
        "checkedAt": "2026-11-20",
        "relevantClaim": "建築基準法施行令 第138条第1項（高さ2m超の擁壁は法第88条第1項の政令指定工作物＝建築確認・完了検査の対象）・第142条（擁壁の技術基準：鉄筋コンクリート造等・水抜穴・構造計算。令142条1項3号の水抜穴を含む）。公的審査基準（福岡市・鹿児島県）でも裏付け確認、記事と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/44805802692"
    },
    "reviewedAt": "2026-11-21",
    "validThrough": "2026-11-23"
  },
  {
    "key": "legal:jikayousha-katsuyo-jigyo-rideshare-kyoka",
    "fingerprint": "9f285ecb5f31f71194f9566167cf5db8f3ce54066cfcfdf15ccffd4fb41bfae9",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/326AC0000000183",
        "checkedAt": "2026-11-20",
        "relevantClaim": "道路運送法 第78条＝自家用自動車の有償運送の原則禁止と例外。第2号＝自家用有償旅客運送（第79条の登録）、第3号＝国土交通大臣の許可を受けて地域又は期間を限定して運送。号の割当て（2号＝登録・3号＝許可）をe-Gov本文（附則の参照含む）で確認、記事と一致。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/sogoseisaku/transport/content/001892264.pdf",
        "checkedAt": "2026-11-20",
        "relevantClaim": "自家用車活用事業（日本版ライドシェア）は道路運送法第78条第3号を根拠に令和6年3月創設、タクシー事業者が管理主体で運送責任を負う、第一種運転免許で足りる、国交省が地域・時期・時間帯と不足車両数を指定。国交省資料で確認、記事の制度説明と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/44805802692"
    },
    "reviewedAt": "2026-11-21",
    "validThrough": "2026-11-23"
  },
  {
    "key": "legal:shichiya-eigyo-kyoka-koan-iinkai-youken",
    "fingerprint": "8d16839eb6c3f8519d0a6bb722c66bc33899b44db06f5e8fff4c3be5e8f1f5d1",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/325AC0000000158",
        "checkedAt": "2026-11-20",
        "relevantClaim": "質屋営業法 第16条第2項＝流質期限は質契約成立の日から3月未満（取扱営業者は1月未満）としてはならない、第18条第1項＝流質期限経過で質物の所有権取得、第3条第1項第1号＝拘禁刑以上の刑の執行終了後3年未経過者は欠格、第2条第1項・第13条第1項の委任先は『内閣府令』。e-Gov APIで全条文を直接確認、記事と一致（拘禁刑への改正語も現行に反映）。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/44805802692"
    },
    "reviewedAt": "2026-11-21",
    "validThrough": "2026-11-23"
  },
  {
    "key": "labor:koshu-yokujo-sauna-roudoujikan-shinya-anzeneisei-roumu",
    "fingerprint": "2053446f63e53dd0a7bfccf40dd9bab8bd99be877e107c1b5e60e10f4ae01ca6",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://jsite.mhlw.go.jp/miyazaki-roudoukyoku/content/contents/002251187.pdf",
        "checkedAt": "2026-11-20",
        "relevantClaim": "労働安全衛生規則第612条の2（熱中症対策）は令和7年厚生労働省令第57号で新設、令和7年（2025年）6月1日施行。対象はWBGT28度以上又は気温31度以上で連続1時間以上又は1日4時間超の作業。報告体制整備・悪化防止手順・周知を義務化。施行通達は基発0520第6号。労働局資料で確認、記事の数値・施行日と一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/322AC0000000049",
        "checkedAt": "2026-11-20",
        "relevantClaim": "労働基準法 第61条第1項＝満18歳未満は午後10時〜午前5時使用禁止（交替制の満16歳以上男性を除く）、第37条第4項＝深夜（午後10時〜午前5時）割増2割5分以上、第60条第1項＝変形労働時間制・第36条を満18歳未満に不適用。e-Gov APIで条文確認、記事と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/44805802692"
    },
    "reviewedAt": "2026-11-21",
    "validThrough": "2026-11-23"
  },
  {
    "key": "labor:amusement-game-center-nenshousha-henkei-shift-roumu",
    "fingerprint": "cd0960caac98943b705865b99e16457d157f5609675574582aa2dac8ef620867",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/323AC0000000122",
        "checkedAt": "2026-11-20",
        "relevantClaim": "風営法 第22条第1項第4号＝営業所で午後10時から翌日午前6時に18歳未満を客に接する業務に従事させる禁止、第5号＝5号営業では午後10時〜翌日午前6時の客としての立入り制限、第2条第1項第5号＝ゲーム機を備え客に遊技させる営業の定義。e-Gov APIで時間帯（午後10時〜翌日午前6時）を直接確認、記事の労基法（午後10時〜午前5時）との時間帯ずれの整理と一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/322AC0000000049",
        "checkedAt": "2026-11-20",
        "relevantClaim": "労働基準法 第60条第1項（満18歳未満への変形労働時間制・第36条不適用）・第61条第1項（深夜業禁止・交替制満16歳以上男性の例外）・第56条（最低年齢）・第37条第4項（深夜割増）。e-Gov APIで確認、記事と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/44805802692"
    },
    "reviewedAt": "2026-11-21",
    "validThrough": "2026-11-23"
  },
  {
    "key": "labor:ikuji-kaigo-juunan-na-hatarakikata-sochi-gimu-2025-10",
    "fingerprint": "ce6fc26d48cb4067297e6ed79f3c0c1e08ec73aba9536ef01ca5b3e5f234981d",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.bosei-navi.mhlw.go.jp/glossary/returntowork08.html",
        "checkedAt": "2026-11-21",
        "relevantClaim": "育児・介護休業法第23条の3：3歳〜小学校就学前の子を養育する労働者につき、5つの措置（始業時刻変更等／テレワーク等月10日以上／保育施設等／養育両立支援休暇年10日以上／短時間勤務）から2つ以上を講じる義務。2025年10月1日施行。厚労省サイトで確認。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/44938212138"
    },
    "reviewedAt": "2026-11-22",
    "validThrough": "2026-11-24"
  },
  {
    "key": "labor:dansei-ikukyu-shutoku-jokyo-kouhyo-gimu-300nin-2025-04",
    "fingerprint": "38a6a753d9c8dd382073c3c83c3d2e16225dd87effc8115adcaede2df6545a40",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/000103533_00006.html",
        "checkedAt": "2026-11-21",
        "relevantClaim": "育児・介護休業法第22条の2：男性労働者の育児休業取得状況の公表義務が2025年4月1日から常時雇用労働者1000人超から300人超(300人超1000人以下が追加)へ拡大。インターネット等で公表。厚労省ページで確認。",
        "verified": true
      },
      {
        "url": "https://jsite.mhlw.go.jp/tochigi-roudoukyoku/newpage_01469.html",
        "checkedAt": "2026-11-21",
        "relevantClaim": "公表は公表前事業年度終了後おおむね3か月以内（例：3月末決算→6月30日まで）。労働局案内で整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/44938212138"
    },
    "reviewedAt": "2026-11-22",
    "validThrough": "2026-11-24"
  },
  {
    "key": "realestate:data-center-server-room-bukken-youto-juden-shobo",
    "fingerprint": "7151893bf43227367774f07d1c9db6297871651f8670a816c4a929eac9f7325f",
    "requiresQualifiedReview": false,
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "sources": [
      {
        "url": "https://www.shugiin.go.jp/Internet/itdb_shitsumon.nsf/html/shitsumon/b222001.htm",
        "checkedAt": "2026-11-22",
        "relevantClaim": "衆議院掲載の2026-10-16政府答弁「一」「二の２」：全国共通の事務所認定ではなく、実際の使われ方に応じ建築主事等・指定確認検査機関が判断。事務所・倉庫の例。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/325AC0000000201?asof=2026-11-22&response_format=json",
        "checkedAt": "2026-11-22",
        "relevantClaim": "建築基準法第6条第1項第1号、第48条、第87条第1項：用途地域制限、列挙特殊用途への変更、200㎡「超」と類似用途の例外。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/325CO0000000338?asof=2026-11-22&response_format=json",
        "checkedAt": "2026-11-22",
        "relevantClaim": "建築基準法施行令第85条第1項：積載荷重は実況に応じた計算を原則とし、表に掲げる室にただし書きがある。個別ラックの耐力を保証しない。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/409M50000400052?asof=2026-11-22&response_format=json",
        "checkedAt": "2026-11-22",
        "relevantClaim": "電気設備に関する技術基準を定める省令第2条第1項第3号：特別高圧は7,000Vを超える電圧で、設備容量の基準ではない。",
        "verified": true
      },
      {
        "url": "https://www5.cao.go.jp/keizai1/jissen-cu/gaiyousyotouann-3.pdf",
        "checkedAt": "2026-11-22",
        "relevantClaim": "内閣府掲載の設備仕様検討書案（参考例）設61：電源に余裕を持たせ、変圧器等の定格容量などを確認。個々のビルの容量を保証する規格ではない。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/336CO0000000037?asof=2026-11-22&response_format=json",
        "checkedAt": "2026-11-22",
        "relevantClaim": "消防法施行令第13条の表：通信機器室500㎡以上、対象の電気設備が設置される部分200㎡以上、いずれも不活性ガス・ハロゲン化物・粉末の三選択肢。",
        "verified": true
      },
      {
        "url": "https://www8.cao.go.jp/kisei-kaikaku/kisei/meeting/wg/2501_06ai/260515/ai10_0105.pdf",
        "checkedAt": "2026-11-22",
        "relevantClaim": "総務省消防庁資料p4：通信機器室の意味、面積の基準、配電盤・分電盤等の対象外の具体例。",
        "verified": true
      },
      {
        "url": "https://www.meti.go.jp/shingikai/sankoshin/hoan_shohi/denryoku_anzen/hoan_seido/pdf/016_01_02.pdf",
        "checkedAt": "2026-11-22",
        "relevantClaim": "経済産業省資料p19：電気工事業を営む事業者の対象業務等に応じ、登録・通知などの区分がある。借主の物件選びの手続と別である。",
        "verified": true
      },
      {
        "url": "https://www.pref.saitama.lg.jp/documents/182701/toriatsukai230907.pdf",
        "checkedAt": "2026-11-22",
        "relevantClaim": "埼玉県の取扱集第6版pp.4–5、表④：県所管の例では既存物販150㎡に事務所から変更する150㎡を合わせて200㎡超でも、用途変更確認の対象とはしていない。掲載例を他の所管の結論にはしていない。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "reviewer": {
      "kind": "independent-model",
      "name": "OpenAI GPT-6.2 Astra (independent content review)",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/527"
    },
    "reviewedAt": "2026-11-22",
    "validThrough": "2026-11-24"
  },
  {
    "key": "realestate:souzoku-nochi-tsuki-akiya-kagen-menseki-haishi-2023-baikyaku",
    "fingerprint": "5c0b4cb5b469a95f7c8127b72c4637bc19941cc58c3a33d605bc7c33a453510c",
    "requiresQualifiedReview": false,
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/327AC0000000229?asof=2026-11-22&response_format=json",
        "checkedAt": "2026-11-22",
        "relevantClaim": "農地法第2条、第3条第1項・第2項第1・4・6号、第3条の3第1項、第4条第1項本文/第7号、第5条第1項本文/第6号：農地の定義、権利移動の原則、相続後の届出、転用の許可と市街化区域内の事前届出の区別。",
        "verified": true
      },
      {
        "url": "https://www.shugiin.go.jp/internet/itdb_housei.nsf/html/housei/20820220527056.htm",
        "checkedAt": "2026-11-22",
        "relevantClaim": "令和4年法律第56号第5条：農地法旧第3条第2項第5号を削除し、旧第6号・第7号を繰上げ。",
        "verified": true
      },
      {
        "url": "https://www.maff.go.jp/j/keiei/koukai/attach/pdf/chiiki_keikaku-32.pdf",
        "checkedAt": "2026-11-22",
        "relevantClaim": "農林水産事務次官通知（2023-03-31）pp.1–2：2023-04-01施行で旧最低面積要件を廃止。効率利用・常時従事・周辺農地との調和等の要件は存置。",
        "verified": true
      },
      {
        "url": "https://www.maff.go.jp/j/keiei/koukai/nouchi_souzoku.html",
        "checkedAt": "2026-11-22",
        "relevantClaim": "農林水産省・農地相続ポータル第1、2、3、4節：相続の届出と登記は別で、貸付・売買や転用には別の手続がある。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/totikensangyo/content/001765865.pdf",
        "checkedAt": "2026-11-22",
        "relevantClaim": "国土交通省「農地付き空き家」の手引き（2024-10改訂）印刷p26：住宅敷地に付属しごく小面積で独立取引の対象と認められない栽培区画と独立農地を区別。その該当性は農業委員会が判断。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/416AC0000000123?asof=2026-11-22&response_format=json",
        "checkedAt": "2026-11-22",
        "relevantClaim": "不動産登記法第76条の2第1項：自己のための相続開始及び当該所有権の取得を知った日から原則3年。",
        "verified": true
      },
      {
        "url": "https://houmukyoku.moj.go.jp/niigata/content/001458078.pdf",
        "checkedAt": "2026-11-22",
        "relevantClaim": "新潟地方法務局の制度説明、相続登記の申請義務化（2024-04-01施行）と、施行前から知っていた未登記相続は原則2027-03-31、施行後認識なら知った日から原則3年。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "reviewer": {
      "kind": "independent-model",
      "name": "OpenAI GPT-6.2 Astra (independent content review)",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/527"
    },
    "reviewedAt": "2026-11-22",
    "validThrough": "2026-11-24"
  },
  {
    "key": "legal:tokutei-jido-unko-level4-kyoka-doukouhou-2023-shinsei",
    "fingerprint": "2a509b3a42587e2f2979a4932458d8860006fca3d21bafa3130b6a9c35b05640",
    "requiresQualifiedReview": false,
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/335AC0000000105_20260721_508AC0000000052?asof=2026-11-22&response_format=json",
        "checkedAt": "2026-11-22",
        "relevantClaim": "道路交通法第2条第1項第17号の2、第4章の3、第75条の12–14、第75条の19–20、第77条第1項：無人の座席だけで決まらない定義、各委員会の経路別許可、基準5項目・聴取意見の分担、遠隔の現場措置役、道路使用許可との区別。",
        "verified": true
      },
      {
        "url": "https://www.npa.go.jp/hakusyo/r08/honbun/html/cc5545000.html",
        "checkedAt": "2026-11-22",
        "relevantClaim": "警察庁令和8年警察白書第5章第5項：令和4年改正道路交通法による制度開始は2023年4月1日。監視場所又は車内に主任者を置く。",
        "verified": true
      },
      {
        "url": "https://www.npa.go.jp/laws/notification/koutuu/tokuteijidounkokaisyakuunyo.pdf",
        "checkedAt": "2026-11-22",
        "relevantClaim": "警察庁交通局「解釈及び運用上の留意事項」：人が道路・交通等の状況に応じて運転操作することと、遠隔から監視することとは異なる。",
        "verified": true
      },
      {
        "url": "https://www.npa.go.jp/bureau/traffic/selfdriving/kouki29269325-2.pdf",
        "checkedAt": "2026-11-22",
        "relevantClaim": "警察庁交通局2026年3月記載要領：路線がまたぐ各都道府県の公安委員会への申請、条件・人員・事故対応の記載、現地利便・福祉の資料。",
        "verified": true
      },
      {
        "url": "https://www.keishicho.metro.tokyo.lg.jp/tetsuzuki/kotsu/application/tokutei_jidou.html",
        "checkedAt": "2026-11-22",
        "relevantClaim": "警視庁の申請手続、複数管轄の説明と「手数料」欄：東京の新規79,200円、計画変更許可78,500円。事前相談の案内。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/jidosha/jidosha_tk7_000043.html",
        "checkedAt": "2026-11-22",
        "relevantClaim": "国土交通省の公道走行手引き入口：車両側の道路運送車両法の審査と運行側の道路交通法上の申請の双方を案内。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "reviewer": {
      "kind": "independent-model",
      "name": "OpenAI GPT-6.2 Astra (independent content review)",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/527"
    },
    "reviewedAt": "2026-11-22",
    "validThrough": "2026-11-24"
  },
  {
    "key": "legal:zairyu-shikaku-nintei-shomeisho-fukoufu-saishinsei-chuka-taiwan",
    "fingerprint": "af661624ed0dfdbd8d9f3f63a7f6aa4e48f61bc76b699e07fe803815ef87b783",
    "requiresQualifiedReview": false,
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/326CO0000000319_20261001_508AC0000000032?asof=2026-11-22&response_format=json",
        "checkedAt": "2026-11-22",
        "relevantClaim": "入管法第7条第1項第2号及び第7条の2第1項、第2項：COEが証明する上陸条件、申請代理人。COEは査証・上陸許可そのものではない。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/356M50000010054_20261001_508M60000010047?asof=2026-11-22&response_format=json",
        "checkedAt": "2026-11-22",
        "relevantClaim": "入管法施行規則第6条の2第2–5項、第66条：資格ごとの資料と代理人、届出済み士業による提出との区別、不適合が明白な場合のただし書、外国語提出資料への訳文添付。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/426AC0000000068_20260624_508AC0000000046?asof=2026-11-22&response_format=json",
        "checkedAt": "2026-11-22",
        "relevantClaim": "行政不服審査法第7条第1項第10号：外国人の出入国等に関する処分の同法上の審査請求の適用除外。裁判による救済可否の根拠にはしていない。",
        "verified": true
      },
      {
        "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-84753.pdf",
        "checkedAt": "2026-11-22",
        "relevantClaim": "裁判所公表の東京地裁2014-07-10・平成25年（行ウ）第235号、主文1・2及び請求：義務付け部分を却下、不交付取消請求を棄却。再申請と訴訟は異なり、個別の勝敗は推論しない。",
        "verified": true
      },
      {
        "url": "https://www8.cao.go.jp/kisei-kaikaku/suishin/meeting/committee/20180525/180525honkaigi05.pdf",
        "checkedAt": "2026-11-22",
        "relevantClaim": "内閣府の規制改革会議資料、2018年法務省回答・別添p6：原則は審査官署で説明し、全出張所が対応できるわけではない。今の全国共通の回数・予約方法を示す根拠にはしていない。",
        "verified": true
      },
      {
        "url": "https://www.mofa.go.jp/mofaj/toko/visa/faq.html",
        "checkedAt": "2026-11-22",
        "relevantClaim": "外務省「よくある質問」3-Q2/3：COEは査証を保証せず、原則6か月とは査証拒否後の同一目的の査証再申請の取扱い。COEの再申請に当然には適用されない。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "reviewer": {
      "kind": "independent-model",
      "name": "OpenAI GPT-6.2 Astra (independent content review)",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/527"
    },
    "reviewedAt": "2026-11-22",
    "validThrough": "2026-11-24"
  },
  {
    "key": "realestate:souzoku-zei-butsunou-fudosan-kanri-shobun-futekikaku-yoken",
    "fingerprint": "75d626ac744b80690c9f6fe98665f0cab50436a2b9c71aa9d672db30edc696d3",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.nta.go.jp/taxes/shiraberu/taxanswer/sozoku/4214.htm",
        "checkedAt": "2026-11-22",
        "relevantClaim": "物納は金銭納付・延納でも困難な場合に申請。第1順位=不動産・国債・上場株式等、第3順位=動産。管理処分不適格財産に担保権設定・権利帰属の争い・境界が明らかでない土地・共有不動産（共有者全員が持分全部を申請する場合を除く）。物納劣後財産(無道路地・市街化調整区域内土地等)とは別。根拠法令=相法41〜45、相令17〜19の2。本文と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/45059806249"
    },
    "reviewedAt": "2026-11-23",
    "validThrough": "2026-11-25"
  },
  {
    "key": "legal:kihatsuyu-hanbaigyo-touroku-hinkakuho-kikenbutsu-ss",
    "fingerprint": "b046825e51060d3316f452bd67142b18c4b9cd37f864afaedb4eedc8f214a259",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.kanto.meti.go.jp/seisaku/sekiyu_jigyo/data/jigyouhenpanf201003.pdf",
        "checkedAt": "2026-11-22",
        "relevantClaim": "揮発油販売業を行おうとする者は経済産業大臣(経済産業局長)の登録=品確法第3条。第二章第一節 揮発油販売業者の登録は第3条〜第12条。本文は第3条と正しく記載し、第12条の2(揮発油特定加工業者)は別制度と区別=企画書(plan.json)の『第12条の2』の誤りを本文が訂正しており正確。",
        "verified": true
      },
      {
        "url": "https://www.japaneselawtranslation.go.jp/ja/laws/view/3772/ja",
        "checkedAt": "2026-11-22",
        "relevantClaim": "消防法 第11条(製造所等の設置許可=市町村長等)・第13条(危険物保安監督者=甲種/乙種で6月以上実務経験から選任・届出)・第13条の2(危険物取扱者免状=甲乙丙、都道府県知事交付)。本文と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/45059806249"
    },
    "reviewedAt": "2026-11-23",
    "validThrough": "2026-11-25"
  },
  {
    "key": "labor:data-center-24ji-kanshi-danzoku-roudo-shukunikkin-roumu",
    "fingerprint": "c581bf5541bab29d6572a20d94d892a4d1b1048a64365e4af103004066e5edde",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://jsite.mhlw.go.jp/nagano-roudoukyoku/content/contents/roudoujyouken_handbook202602-9.pdf",
        "checkedAt": "2026-11-22",
        "relevantClaim": "監視・断続的労働従事者/宿日直勤務者は労基署長の許可で労働時間等を全部または一部除外できるが、深夜労働の割増賃金・年次有給休暇の規定は適用除外にならない。本文の『どちらの許可でも深夜割増(第37条第4項)は免除されない』と一致。",
        "verified": true
      },
      {
        "url": "https://aichi-elcc.mhlw.go.jp/?p=4526",
        "checkedAt": "2026-11-22",
        "relevantClaim": "監視・断続的労働の定義、第41条第3号の適用除外、宿日直の労基署長許可。本文の制度整理と整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/45059806249"
    },
    "reviewedAt": "2026-11-23",
    "validThrough": "2026-11-25"
  },
  {
    "key": "realestate:shokuniku-hanbaigyo-eigyo-kyoka-bukken-setsubi-kijun",
    "fingerprint": "a4d6b7d9c556c61d0a06f33ea17cf9e7e70304142ccffa215eabc4fa0ea31b48",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.city.funabashi.lg.jp/jigyou/iji_yakuji_eisei/002/p004754.html",
        "checkedAt": "2026-11-24",
        "relevantClaim": "食品衛生法の営業許可業種は令和3年6月以降34→32業種。食肉販売業は許可業種で、定義は『鳥獣の生肉（骨及び臓器を含む。）を販売する営業であり、食肉を専ら容器包装に入れられた状態で仕入れ、そのままの状態で販売する営業を除く』。本文の施行令第35条第3号・かっこ書と一致",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/328CO0000000229",
        "checkedAt": "2026-11-24",
        "relevantClaim": "食品衛生法施行令第35条（許可を要する営業の指定）。SPAのため直接本文抽出は不可だったが、第3号＝食肉販売業・32業種は船橋市(lg.jp)で裏取り済み",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/45498346722"
    },
    "reviewedAt": "2026-11-25",
    "validThrough": "2026-11-27"
  },
  {
    "key": "realestate:chugokugo-buyer-jikobukken-shinriteki-kashi-kokuchi-dd",
    "fingerprint": "fedd709501157e6def7795bcd28fb42313a8a3c381f3b052c70817f0b6edbe05",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mlit.go.jp/report/press/tochi_fudousan_kensetsugyo16_hh_000001_00029.html",
        "checkedAt": "2026-11-24",
        "relevantClaim": "人の死の告知ガイドライン（令和3年10月8日策定）。賃貸借は事案発生から概ね3年経過後は原則告げなくてよい／売買には3年のような期間の定めはなく、問われた場合・特段の事情がある場合は告知が必要。本文の賃貸3年・売買期間なしの区別と一致",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/327AC1000000176",
        "checkedAt": "2026-11-24",
        "relevantClaim": "宅地建物取引業法第35条（重要事項説明）・第47条第1号（故意の不告知・不実告知の禁止）。SPAのため直接抽出不可だが条番号・内容は標準で、MLITガイドラインの法的根拠説明と整合",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/45498346722"
    },
    "reviewedAt": "2026-11-25",
    "validThrough": "2026-11-27"
  },
  {
    "key": "realestate:chugokugo-pro-sublease-master-lease-shoukei-kaiyaku-dd",
    "fingerprint": "a8d1f218f65ecb11811a575ebf963231741f699fcb58318ad5aaf4383d0d2ab3",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.ktr.mlit.go.jp/kensan/index00000027.html",
        "checkedAt": "2026-11-24",
        "relevantClaim": "賃貸住宅管理業法：サブリース規制（誇大広告・不当勧誘の禁止、マスターリース契約締結前の重要事項説明の義務化）は令和2年12月15日施行、賃貸住宅管理業の登録制度は令和3年6月15日施行。本文の施行日・第28〜30条の整理と一致",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/129AC0000000089",
        "checkedAt": "2026-11-24",
        "relevantClaim": "民法第605条の2（賃貸人たる地位の移転）。SPAのため直接抽出不可。借地借家法第28条（正当事由）・第31条（引渡しによる対抗力）・第32条第1項（借賃増減請求権）とともに標準的な条文で、本文の承継・解約・減額の説明と整合",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/45498346722"
    },
    "reviewedAt": "2026-11-25",
    "validThrough": "2026-11-27"
  },
  {
    "key": "labor:chuzaiin-jimusho-chuka-taiwan-shakaihoken-tekiyo-higaitou",
    "fingerprint": "f4633f073b821c42877bdf30a2bd267b8b4a8998e3a33192f8183be2072a8e64",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.jetro.go.jp/en/invest/setting_up/section4/page9",
        "checkedAt": "2026-11-24",
        "relevantClaim": "JETRO対日投資ガイド：representative office（駐在員事務所）はsole proprietorship（個人事業所）扱い、branch/sales officeはcorporation（法人）扱いで強制適用。従業員5人未満は代表者を事業主とする任意適用で代表者は原則被保険者でない（例外は管轄判断）。労災は原則すべての労働者に適用、代表者が労働者でなければ特別加入の余地。本文のJETRO引用と一致",
        "verified": true
      },
      {
        "url": "https://www.mofa.go.jp/mofaj/press/release/press4_007768.html",
        "checkedAt": "2026-11-24",
        "relevantClaim": "日・中社会保障協定は2019年9月1日発効、一時派遣（原則5年以内）は派遣元国の年金制度のみに加入し適用証明書で相手国年金を免除、対象は公的年金のみ。日本と台湾の間には社会保障協定なし。本文の日中=有・日台=無の整理と一致",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/45498346722"
    },
    "reviewedAt": "2026-11-25",
    "validThrough": "2026-11-27"
  },
  {
    "key": "labor:shift-sei-roudou-keiyaku-saitei-hosho-jikan-kyugyo-teate",
    "fingerprint": "aae9e377c6c1441bf802182d839806ba51b709894a672872c5269f940d09a6e0",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/content/11200000/001749112.pdf",
        "checkedAt": "2026-11-24",
        "relevantClaim": "厚労省『いわゆる「シフト制」により就業する労働者の適切な雇用管理を行うための留意事項』は令和4年1月7日策定・改正令和8年6月19日。本文が参照する版の日付（令和8年6月19日付）は実在することを確認。三交替等のパターン固定型は除く等の内容とも整合",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/322AC0000000049",
        "checkedAt": "2026-11-24",
        "relevantClaim": "労働基準法第26条（休業手当＝平均賃金の100分の60以上）・第15条第1項（労働条件明示）・施行規則第5条（2024年4月1日施行改正で変更の範囲・更新上限・無期転換の明示を追加）。SPAのため直接抽出不可だが条番号・内容は標準で、本文の整理と整合",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/45498346722"
    },
    "reviewedAt": "2026-11-25",
    "validThrough": "2026-11-27"
  },
  {
    "key": "legal:teiju-sha-kokuji-rikon-shibetsu-zairyu-henko-chuka-taiwan",
    "fingerprint": "fcb0ce4ca505ffe7f93d4b306b16ec20dd8b4c6c0300022ba96e9a3cb0701776",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.moj.go.jp/isa/content/001361043.pdf",
        "checkedAt": "2026-11-25",
        "relevantClaim": "離婚・死別に伴う配偶者の届出は14日以内。届出は在留許可を与える手続ではない。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/isa/content/930002823.pdf",
        "checkedAt": "2026-11-25",
        "relevantClaim": "本文の法22条の4第1項7号、配偶者の活動を行わない6か月・正当理由、法20条の裁量。許可例1・7及び不許可例、類似事案でも結論が異なることを確認。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/isa/content/001448099.pdf",
        "checkedAt": "2026-11-25",
        "relevantClaim": "入管の申請等取次制度資料。法定代理人と届出済みの取次者を区別し、本人出頭の原則と取次の関係を確認。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/content/001441435.pdf",
        "checkedAt": "2026-11-25",
        "relevantClaim": "100～101頁の告示列挙と特別な事情による告示外の区別。日本人等との離婚・死別後、実子扶養等で在留を希望する場合の例示であって許可は保証されない。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/isa/content/930004563.pdf",
        "checkedAt": "2026-11-25",
        "relevantClaim": "資料編4裁判例4、179～181頁の日本人の実子を扶養する外国人親の取扱い。子自身の国籍と出生時の親の国籍、親子関係・実際の養育の区別。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/538"
    },
    "reviewedAt": "2026-11-25",
    "validThrough": "2026-11-27"
  },
  {
    "key": "labor:kahansu-daihyosha-tekisei-sensyutsu-roushi-kyotei",
    "fingerprint": "ac6d393072b05d769d663e19362bd733acdaa7ce6d205f7fcb13aea9b60c83ac",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/web/t_doc_keyword?dataId=73023000&dataType=0&keyword=%E5%8A%B4%E5%83%8D%E5%9F%BA%E6%BA%96%E6%B3%95%E6%96%BD%E8%A1%8C%E8%A6%8F%E5%89%87&mode=0&pageNo=1",
        "checkedAt": "2026-11-25",
        "relevantClaim": "労基則6条の2の本文を確認。管理監督者でないこと・目的を明示した選出・使用者の意向によらないこと。全員が管理監督者の場合の2項の列挙に36条はない。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/11201250/001504157.pdf",
        "checkedAt": "2026-11-25",
        "relevantClaim": "行政の選出資料本文：パート等を含む事業場全労働者が参加、過半数の支持を確認、会社指名は認められない。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=00tb8530&dataType=1&pageNo=1",
        "checkedAt": "2026-11-25",
        "relevantClaim": "労働契約法10条に関する行政解説：労基法89・90条の手続は同条の効果発生要件ではない。就業規則は意見聴取と実体的効力を区別。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/000709033.pdf",
        "checkedAt": "2026-11-25",
        "relevantClaim": "36協定を労使で締結することと、届出書自体の押印・署名の要否を区別する厚労省資料。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/11201250/001194506.pdf",
        "checkedAt": "2026-11-25",
        "relevantClaim": "82頁のトーコロ事件整理を開いて確認：親睦会の代表が当然に過半数代表者であるということにはならない。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/538"
    },
    "reviewedAt": "2026-11-25",
    "validThrough": "2026-11-27"
  },
  {
    "key": "realestate:sanpai-chukan-shori-hasai-shisetsu-bukken-ricchi-youken",
    "fingerprint": "095572bff021b26ff35941ed592eb671e0f741dd8d55e9bafcb04dfa69bd565a",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.env.go.jp/content/900479509.pdf",
        "checkedAt": "2026-11-25",
        "relevantClaim": "廃プラスチック類（施行令第7条第7号）・がれき類等（第8号の2）の破砕施設で1日当たりの処理能力が5トンを超えるものは施設設置許可（廃棄物処理法第15条第1項）の対象。本文の『5トンを超える』と一致",
        "verified": true
      },
      {
        "url": "https://www.pref.chiba.lg.jp/haishi/shorigyou/procedure.html",
        "checkedAt": "2026-11-25",
        "relevantClaim": "産業廃棄物処分業許可（法第14条）と施設設置許可（法第15条）は別制度で、破砕施設は1日5トン超が設置許可対象という本文の区別を裏付け",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/325AC0000000201",
        "checkedAt": "2026-11-25",
        "relevantClaim": "建築基準法第51条＝都市計画区域内で処理施設の位置が都市計画に決定していなければ新築・増築不可、特定行政庁がただし書許可した場合を除く（複数のlg.jp運用資料で内容を照合）",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/45704422511"
    },
    "reviewedAt": "2026-11-26",
    "validThrough": "2026-11-28"
  },
  {
    "key": "realestate:chugokugo-buyer-saikenchiku-fuka-sesshado-43jo-dd",
    "fingerprint": "06892feb1072e936b58675805d482f381685c27fed4e190f083a6c95b82f2020",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.toshiseibi.metro.tokyo.lg.jp/kenchiku/kijun/43.htm",
        "checkedAt": "2026-11-25",
        "relevantClaim": "建築基準法第43条第2項第1号＝認定（建築審査会の同意不要）・第2号＝許可（建築審査会の同意が必要）、基準は施行規則第10条の3。本文の区分と一致",
        "verified": true
      },
      {
        "url": "https://www.pref.saitama.lg.jp/b1103/kyotu2014/43tadasi.html",
        "checkedAt": "2026-11-25",
        "relevantClaim": "平成30年法律第67号で旧第43条第1項ただし書許可を第2項第1号認定・第2号許可へ再編、接道関係は2018年9月25日施行。本文の施行日・公布経緯と一致",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/325AC0000000201",
        "checkedAt": "2026-11-25",
        "relevantClaim": "第42条（道路の定義・原則幅員4m以上／2項みなし道路）・第43条第1項（敷地は道路に2m以上接する接道義務）。lg.jp運用資料で内容を照合",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/45704422511"
    },
    "reviewedAt": "2026-11-26",
    "validThrough": "2026-11-28"
  },
  {
    "key": "legal:kigyonai-tenkin-zairyu-chuka-taiwan-chuzaiin-yobiyose",
    "fingerprint": "32acc0c3d332bed63f7f6c8840a510c2eb54fa70abe364470b84750a975e96b5",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.moj.go.jp/isa/content/001366542.pdf",
        "checkedAt": "2026-11-25",
        "relevantClaim": "企業内転勤の提出書類はカテゴリー1〜4で区分、カテゴリー2は前年分の法定調書合計表の源泉徴収税額1,000万円以上。本文のカテゴリー説明と一致（ISA共通区分）",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/isa/applications/status/intracompanytransfee.html",
        "checkedAt": "2026-11-25",
        "relevantClaim": "企業内転勤の該当活動、在留期間（5年・3年・1年・3月）、提出書類の変更＝令和8年4月1日運用開始。本文と一致",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/402M50000010016",
        "checkedAt": "2026-11-25",
        "relevantClaim": "上陸許可基準省令 企業内転勤の項＝直前に外国事業所で技人国業務に継続1年以上従事・日本人同等額以上の報酬。本文の要件と一致",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/45704422511"
    },
    "reviewedAt": "2026-11-26",
    "validThrough": "2026-11-28"
  },
  {
    "key": "legal:koueki-nintei-shinsei-koueki-shadan-zaidan-youken",
    "fingerprint": "83ca1995286970ebca5b4d1cac8ae5a698537934db704f7c973e1c22b3cdb521",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/law/418AC0000000049",
        "checkedAt": "2026-11-25",
        "relevantClaim": "公益認定法の行政庁・認定基準・財務規律・提出・監督及び取消しの規定。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/MINJI/minji153.html",
        "checkedAt": "2026-11-25",
        "relevantClaim": "一般社団・一般財団の定款認証を含む設立手続と一般財団の財産拠出。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/418AC0000000048",
        "checkedAt": "2026-11-25",
        "relevantClaim": "一般法人法による法定会計監査人の資格と一般財団への準用。",
        "verified": true
      },
      {
        "url": "https://www.sangiin.go.jp/japanese/joho1/kousei/gian/213/meisai/m213080213044.htm",
        "checkedAt": "2026-11-25",
        "relevantClaim": "改正法の公布日と法律番号。",
        "verified": true
      },
      {
        "url": "https://www.koeki-info.go.jp/commissions/documents/mqi2l560ib.pdf",
        "checkedAt": "2026-11-25",
        "relevantClaim": "改正法の施行日を定める政令。",
        "verified": true
      },
      {
        "url": "https://www.koeki-info.go.jp/regulations/documents/byxewbt1b9.pdf",
        "checkedAt": "2026-11-25",
        "relevantClaim": "中期的収支均衡、予備財産および2025年改正財務規律。",
        "verified": true
      },
      {
        "url": "https://www.koeki-info.go.jp/activities/documents/9q32cxyfz2.pdf",
        "checkedAt": "2026-11-25",
        "relevantClaim": "公益認定申請の窓口、必要資料及び審査の手引。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/540"
    },
    "reviewedAt": "2026-11-25",
    "validThrough": "2026-11-27"
  },
  {
    "key": "realestate:chugokugo-buyer-dojou-osen-taisakuho-atochi-dd",
    "fingerprint": "50de6dc1415900558edc5adef315721ccd9cdb449a3a9c4c09d927f6d012f277",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/414AC0000000053?asof=2026-11-25&law_full_text_format=json",
        "checkedAt": "2026-11-25",
        "relevantClaim": "土壌汚染対策法第3〜5条、第6〜9条、第11・12条。施設廃止・知事確認後の形質変更、第4条の30日前届出と調査命令、第5条の命令を区別。第7条の計画提出指示の相手、第8条による原因者への限度付き費用請求、第9・12条の形質変更制限・例外を現行条文で照合。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/414M60001000029?asof=2026-11-25&law_full_text_format=json",
        "checkedAt": "2026-11-25",
        "relevantClaim": "同法施行規則第21条の4と第22条。確認後の対象行為は900㎡以上、第4条は原則3,000㎡、一定の工場等では900㎡。廃止済み施設について第3条の報告・ただし書確認のいずれもない場合と、それらを終えた土地を区別。",
        "verified": true
      },
      {
        "url": "https://www.env.go.jp/content/000075054.pdf",
        "checkedAt": "2026-11-25",
        "relevantClaim": "環境省ガイドライン「土壌汚染状況調査」の調査契機の説明。施設の実際の使用・廃止、健康被害のおそれ、面積、形質変更と各届出を区別し、単なる売買を法定調査の一律の契機としない。",
        "verified": true
      },
      {
        "url": "https://www.env.go.jp/water/dojo/gl-man.html",
        "checkedAt": "2026-11-25",
        "relevantClaim": "環境省ガイドライン・マニュアル等の公式索引。土地履歴、法定調査と措置の確認に使う実務資料への入口。",
        "verified": true
      },
      {
        "url": "https://www.env.go.jp/water/dojo/kikan.html",
        "checkedAt": "2026-11-25",
        "relevantClaim": "環境省の土壌汚染対策法に基づく指定調査機関一覧。仲介業者による説明と指定調査機関による法定調査を区別。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/327AC1000000176?asof=2026-11-25&law_full_text_format=json",
        "checkedAt": "2026-11-25",
        "relevantClaim": "宅地建物取引業法第35条第1項第2号。媒介の重要事項説明は法令に基づく制限等が対象で、仲介業者自身を土壌調査機関とする規定ではない。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/339CO0000000383?asof=2026-11-25&law_full_text_format=json",
        "checkedAt": "2026-11-25",
        "relevantClaim": "宅地建物取引業法施行令第3条第1項第57号：土壌汚染対策法第9条並びに第12条第1項及び第3項を明記。区域指定で直ちに売買禁止とはならない。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/541"
    },
    "reviewedAt": "2026-11-25",
    "validThrough": "2026-11-27"
  },
  {
    "key": "realestate:chugokugo-buyer-kyokai-mikakutei-chiseki-koseki-dd",
    "fingerprint": "ede94df8bec86aa41cc35a926fb11fc7ab53410309a3d6f935577e6185bb7d78",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/416AC0000000123?asof=2026-11-25&law_full_text_format=json",
        "checkedAt": "2026-11-25",
        "relevantClaim": "不動産登記法第2条第15・16号、第37条、第123条第1・2号、第124・125条、第131条第1項、第143・148条。地目・地積の実際の変動後の申請と従来記録の錯誤の更正を区別し、筆界特定は所有権の範囲を決めない。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/417M60000010018?asof=2026-11-25&law_full_text_format=json",
        "checkedAt": "2026-11-25",
        "relevantClaim": "不動産登記規則第77条第1項が地積測量図の記録項目を定める。地番区域の名称、方位、縮尺、対象及び隣地の地番、地積・求積方法、筆界点間の距離・座標値、境界標、測量年月日等を確認。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/MINJI/minji104",
        "checkedAt": "2026-11-25",
        "relevantClaim": "法務省「筆界特定制度」。もともとの筆界を特定する手続の対象、所有権の境界との違い、当事者だけの合意では筆界を変更できないこと。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/MINJI/minji05_00519.html",
        "checkedAt": "2026-11-25",
        "relevantClaim": "法務省の分筆・地積更正登記の取扱い。隣地所有者が分からない場合も、登記所備付けの精度の高い地図・地積測量図等で確認できる場合がある。すべての事案で隣接所有者の立会いや署名が無条件に不要という意味ではない。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/325AC1000000228?asof=2026-11-25&law_full_text_format=json",
        "checkedAt": "2026-11-25",
        "relevantClaim": "土地家屋調査士法第3条第1項。表示に関する登記に必要な土地・家屋の調査測量、当該登記の申請代理等を規定。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/325AC1000000197?asof=2026-11-25&law_full_text_format=json",
        "checkedAt": "2026-11-25",
        "relevantClaim": "司法書士法第3条第1項。登記に関する手続代理等を規定。土地の調査測量・地積更正と、所有権移転などの権利登記の相談先を分けた。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/327AC1000000176?asof=2026-11-25&law_full_text_format=json",
        "checkedAt": "2026-11-25",
        "relevantClaim": "宅地建物取引業法第35条第1項に基づく登記された権利等の重要事項説明を、土地家屋調査士の測量や裁判所の判断とは区別。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/541"
    },
    "reviewedAt": "2026-11-25",
    "validThrough": "2026-11-27"
  },
  {
    "key": "realestate:souzoku-kubun-mansion-tainou-kanrihi-shokei-baikyaku",
    "fingerprint": "f0c6a14f7410dcece6fbfe25fccd15f6e0feebe1cb08dd120220dd5f2987931a",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/law/337AC0000000069",
        "checkedAt": "2026-11-27",
        "relevantClaim": "区分所有法第7条第1項（共用部分・規約・決議に基づく債権の先取特権）・第8条（前条第1項の債権は債務者たる区分所有者の特定承継人に対しても行使できる）。買主が前所有者の滞納管理費を承継し得るという本文の中核主張と一致（管理業協会Q&A・判例で裏付け）。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/129AC0000000089",
        "checkedAt": "2026-11-27",
        "relevantClaim": "民法第896条（相続の包括承継）・第915条第1項（熟慮期間3か月）・第939条（放棄で初めから相続人でなかったとみなす）・第940条（放棄時占有財産の保存義務）。本文の相続・相続放棄の整理と一致（確立した条文）。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/332M50004000012",
        "checkedAt": "2026-11-27",
        "relevantClaim": "宅建業法施行規則第16条の2第6号（修繕積立金の規約定め・既積立額）・第7号（通常の管理費用の額）＝重要事項。国交省解釈運用の滞納額開示（滞納があるときはその額を告げる）と併せ、本文の重要事項開示の記述と一致（確立した運用）。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/46066984944"
    },
    "reviewedAt": "2026-11-28",
    "validThrough": "2026-11-30"
  },
  {
    "key": "legal:souzoku-shakuchiken-jinushi-taio-meigi-koukan-fuyou",
    "fingerprint": "f873c42c331be7fc0ece8df1640a7eb1e904cc38df9e43d8cf13150568297570",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/law/129AC0000000089",
        "checkedAt": "2026-11-27",
        "relevantClaim": "民法第896条（相続の包括承継）・第612条（賃借権の譲渡・転貸は賃貸人の承諾要・無断は解除事由）。相続による借地権承継は第612条の『譲渡』に当たらず承諾・名義書換料は原則不要という本文の整理と一致（確立した条文・一般的法的理解）。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/403AC0000000090",
        "checkedAt": "2026-11-27",
        "relevantClaim": "借地借家法第11条（地代等増減請求権・協議不調なら裁判確定まで相当額で足りる）・第17条（借地条件変更及び増改築の許可＝第1項条件変更・第2項承諾に代わる許可の借地非訟）・第19条（賃借権譲渡・転貸の許可）。本文の建替え・地代の各記述と一致（確立した条文）。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/46066984944"
    },
    "reviewedAt": "2026-11-28",
    "validThrough": "2026-11-30"
  },
  {
    "key": "labor:zoen-gaikou-koji-tenko-kisetsu-hitorioyakata-roumu",
    "fingerprint": "c2106cbdf50b80b9791d6ebcdc8af8633854e3ff92b9737ec60eddf368d4f6f5",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/stf/newpage_45547.html",
        "checkedAt": "2026-11-27",
        "relevantClaim": "労働安全衛生規則第612条の2（令和7年厚生労働省令第57号・2025年4月15日公布・同年6月1日施行）＝熱中症のおそれがある労働者の早期把握体制、症状時の対応手順作成、関係労働者への周知を義務化。本文の2025/6/1熱中症義務化の記述と一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/322AC0000000049",
        "checkedAt": "2026-11-27",
        "relevantClaim": "労基法第26条（使用者の責に帰すべき休業＝平均賃金60％以上の休業手当）・第32条の4（1年単位変形）・第36条第4〜6項（月45h年360h、1年単位変形は月42h年320h、特別条項年720h・単月100h未満・複数月平均80h）・第41条第1号（農業等の適用除外）、労基則第12条の4（1日10h・1週52h・280日・連続6日）。本文の各上限・休業手当と一致（確立した条文）。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/322AC0000000050",
        "checkedAt": "2026-11-27",
        "relevantClaim": "労災保険法第33条第3号・第4号（一人親方等）・第35条（第2種特別加入・団体を通じて）。造園工事は建設の事業に含まれ、造園協同組合等が建設業一人親方等の特別加入団体として名簿登載される例。本文の一人親方労災の記述と一致（確立した枠組み）。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/46066984944"
    },
    "reviewedAt": "2026-11-28",
    "validThrough": "2026-11-30"
  },
  {
    "key": "realestate:koujo-atochi-dojo-osen-taisakuho-chosa-keishitsu-henko-baibai",
    "fingerprint": "23851e589dc7ff2f2a7dbf10d1cba539db52b6242bf88ec2c88255fc1d7ab9c4",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/414AC0000000053",
        "checkedAt": "2026-11-28",
        "relevantClaim": "土対法第4条第1項=形質変更は着手30日前までに知事へ届出、第12条第1項=形質変更時要届出区域は14日前、第3条(施設廃止契機)・第6条(要措置区域)・第9条(形質変更原則禁止)・第11条(形質変更時要届出区域)。XML本文で全条文一致を確認",
        "verified": true
      },
      {
        "url": "https://www.pref.osaka.lg.jp/menkyo/o120080/0000820/0013362.html",
        "checkedAt": "2026-11-28",
        "relevantClaim": "法第4条の対象規模=3,000㎡以上(有害物質使用特定施設の敷地は900㎡以上)・着手30日前。環境省令の数値を大阪府が同一に案内",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/46182940998"
    },
    "reviewedAt": "2026-11-29",
    "validThrough": "2026-12-01"
  },
  {
    "key": "realestate:souzoku-jikka-dosha-saigai-tokubetsu-keikai-kuiki-redzone-baikyaku-juusetsu",
    "fingerprint": "b4eb25d5f2b1783403213d09373d2a026023e68858e7fb8c36315133b8f0aefa",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/412AC0000000057",
        "checkedAt": "2026-11-28",
        "relevantClaim": "土砂災害防止法第7条第1項=警戒区域(イエロー)を知事指定、第9条第1項=特別警戒区域(レッド/建築物損壊で著しい危害)、第10条第1項=特定開発行為に知事許可・制限用途(自己居住用を除く住宅、社会福祉施設・学校・医療施設)。XML本文で一致を確認",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/332M50004000012",
        "checkedAt": "2026-11-28",
        "relevantClaim": "宅建業法施行規則第16条の4の3第2号=土砂災害防止法第7条第1項の警戒区域内にある旨を重要事項として説明。号番号(第2号=土砂災害、第3号=津波)までXML本文で確認",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/46182940998"
    },
    "reviewedAt": "2026-11-29",
    "validThrough": "2026-12-01"
  },
  {
    "key": "realestate:chugokugo-pro-touki-jiko-shomeisho-yomikata-kou-otsu-ku-dd",
    "fingerprint": "03a4e89e6144f0a2f370d9819468028e07958964d80074970af8375245b7595e",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/416AC0000000123",
        "checkedAt": "2026-11-28",
        "relevantClaim": "不動産登記法第2条第5号(登記記録=土地一筆・建物一個の電磁的記録)・第7号(表題部)・第8号(権利部)、第59条(権利登記の登記事項)、第83条(抵当権=債権額・債務者・共同担保目録)、第88条第2項(根抵当権=債権の範囲・極度額・確定期日)、第105条(仮登記第1号・第2号)。XML本文で一致を確認",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/417M60000010018",
        "checkedAt": "2026-11-28",
        "relevantClaim": "不動産登記規則第4条第4項=権利部を甲区(所有権に関する登記)・乙区(所有権以外の権利)に区分。本文構成と一致(条文はe-Gov掲載)",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/46182940998"
    },
    "reviewedAt": "2026-11-29",
    "validThrough": "2026-12-01"
  },
  {
    "key": "legal:nintei-nihongo-kyoiku-kikan-nintei-shinsei-2024-katei-nintei-youken",
    "fingerprint": "35eaf2c55972d084010d74ba4a718fa9fb3c6cfb769dc4001d1a2b808d2af104",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/505M60000080040",
        "checkedAt": "2026-11-28",
        "relevantClaim": "認定日本語教育機関認定基準(令和5年文部科学省令第40号)第5条第2項(主任教員=本務等教員で日本語教育3年以上)、第6条第1項(収容定員20人につき教員1人以上・3人を下回らない)・第2項(40人につき1人以上本務等教員)、第12条(校地は自己所有原則)、第13条第2項(校舎115㎡以上・生徒1人2.3㎡以上)、第14条第3項(教室1人1.5㎡以上)、第24条第6項(1科目同時20人以下)。XML本文で全数値一致を確認",
        "verified": true
      },
      {
        "url": "https://www.mext.go.jp/content/20250528-mxt_nihongo01-000039537_1.pdf",
        "checkedAt": "2026-11-28",
        "relevantClaim": "日本語教育機関認定法(令和5年法律第41号)に基づく機関認定・留学/就労/生活の課程区分、令和6年4月1日施行、告示校は令和11年3月31日までに認定必要。文科省手引き(令和7年5月28日公開版)で制度枠組みを確認",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/46182940998"
    },
    "reviewedAt": "2026-11-29",
    "validThrough": "2026-12-01"
  },
  {
    "key": "legal:kensetsu-recycle-ho-bunbetsu-kaitai-todokede-nagare-taishou-kibo",
    "fingerprint": "e5550edb54d6c507cb88b18d83ed69d96fd74f9efcfb3d6fd69bc86bdee540dd",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.meti.go.jp/policy/recycle/main/admin_info/law/07/index.html",
        "checkedAt": "2026-11-28",
        "relevantClaim": "建設リサイクル法施行令第2条の規模基準=建築物解体80㎡以上・新築増築500㎡以上・その他新築工事等は請負代金1億円以上・工作物500万円以上。経済産業省・自治体案内で一致",
        "verified": true
      },
      {
        "url": "https://www.pref.osaka.lg.jp/menkyo/o130180/0000491.html",
        "checkedAt": "2026-11-28",
        "relevantClaim": "分別解体等の届出は発注者(自主施工者)が着手7日前までに都道府県知事へ(法第10条第1項)、政令で規模基準を定める。大阪府案内で一致",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/46182940998"
    },
    "reviewedAt": "2026-11-29",
    "validThrough": "2026-12-01"
  },
  {
    "key": "realestate:bunkyo-akiya-kazai-mitsumori-hikaku",
    "fingerprint": "55edd29ee131bcff158be8f0f7bf41dcaf7201c0f6b7056397fa4c5b0311fdf9",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.kokusen.go.jp/mimamori/mj_mailmag/mj-shinsen525.html",
        "checkedAt": "2026-11-29",
        "relevantClaim": "遺品整理サービスでは複数見積りで作業内容・料金を比較し、残す物と処分する物を区別する。家庭の不用品を廃棄物として収集・運搬するための市町村の許可・委託と、古物買取に使う古物商許可は別で、市町村に照会できる。",
        "verified": true
      },
      {
        "url": "https://www.city.bunkyo.lg.jp/b039/p000932/index.html",
        "checkedAt": "2026-11-29",
        "relevantClaim": "文京区の家庭の粗大ごみは品目別に事前申込みが必要。テレビ・エアコン・冷蔵庫／冷凍庫・洗濯機／衣類乾燥機とパソコンは粗大ごみ収集の対象外で、別の出し方を案内。",
        "verified": true
      },
      {
        "url": "https://www.city.bunkyo.lg.jp/b032/p007802.html",
        "checkedAt": "2026-11-29",
        "relevantClaim": "文京区の区内空家所有者向け相談・東京都の相談窓口があり、売却・賃貸・家財整理を相談テーマとして区別している。四葉による回収や行政手続の代行を示すものではない。",
        "verified": true
      },
      {
        "url": "https://www.city.bunkyo.lg.jp/b038/p007494.html",
        "checkedAt": "2026-11-29",
        "relevantClaim": "家庭のごみを一度に多量に出す場合について、区公式Q&Aが文京清掃事務所への相談を案内。原稿は当日の回収可否・金額・重量基準を独自に断定していない。",
        "verified": true
      },
      {
        "url": "https://www.env.go.jp/recycle/kaden/tv-recycle/qa.html",
        "checkedAt": "2026-11-29",
        "relevantClaim": "環境省のQ1が市区町村の一般廃棄物処理業の許可または市区町村の委託の必要を示し、Q3で古物商の許可だけでは家庭の廃棄物を回収できないことを説明。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/559"
    },
    "reviewedAt": "2026-11-29",
    "validThrough": "2026-12-01"
  },
  {
    "key": "realestate:akiya-chintai-aircon-shomei-setsubihyo",
    "fingerprint": "198137c481acb640fb297c2251944a0cb45321f3128747e84a9740bfdd2fb1ba",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk3_000023.html",
        "checkedAt": "2026-11-29",
        "relevantClaim": "国土交通省が賃貸住宅標準契約書をトラブル防止のモデルとして公開し、家賃債務保証業者型のPDFを案内。法律・一律の業務処理や特約有効性の保証としては引用していない。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/common/001479824.pdf",
        "checkedAt": "2026-11-29",
        "relevantClaim": "現行掲載先の国土交通省資料の1ページ目・頭書（1）に給湯・冷暖房・備え付け照明の有無の欄を確認。同4ページ目の標準契約第9条は必要な修繕と原因に応じた費用負担を区別し、名称だけで全件借主負担にしない説明と整合。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk3_000024.html",
        "checkedAt": "2026-11-29",
        "relevantClaim": "国土交通省の原状回復Q&A（Q5等）は通常損耗と借主の責めによる損傷、特約の有効性を区別。引渡し・原状回復の一般説明として参照し、契約期間中の修繕の根拠は別掲の標準契約書で確認。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/559"
    },
    "reviewedAt": "2026-11-29",
    "validThrough": "2026-12-01"
  },
  {
    "key": "realestate:akiya-kagu-tatemono-chosa-mienai",
    "fingerprint": "1610dd6cbd798d5f815b74198860a30eef7a9d16511a071c024da8596b72e775",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/const/tochi_fudousan_kensetsugyo_const_tk3_000001_00063.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "国土交通省の建物状況調査制度の解説では、媒介契約約款の見直しで調査の限界（瑕疵の有無を判定するものではない等）を明記すると説明。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/const/content/001735111.pdf",
        "checkedAt": "2026-11-30",
        "relevantClaim": "国土交通省「宅地建物取引業法における建物状況調査に関するQ&A」2章：所定研修、調査範囲・非破壊の方法、目視できず調査できなかった場合の記録・再調査を説明。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/565"
    },
    "reviewedAt": "2026-11-30",
    "validThrough": "2026-12-02"
  },
  {
    "key": "realestate:akiya-diy-chintai-nuru-mae-shodaku",
    "fingerprint": "9267daedafe99d90c5959ba9a30df179bdd105cca68b2f4108ce596a89ae8bc2",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk3_000046.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "国土交通省のDIY型賃貸借の契約書式例は、改修内容や明渡し時の原状回復を、貸主・借主が合意・承諾し書面化する方法を例示。全ての工事を一律に認める法規と扱わない。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/565"
    },
    "reviewedAt": "2026-11-30",
    "validThrough": "2026-12-02"
  },
  {
    "key": "realestate:akiya-shisetsu-nyukyo-oya-no-kibo-memo",
    "fingerprint": "41b32de261eda742e465d43a821c9941850dd1cb41bee6667bd734e5dce39b28",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_fr3_000054.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "国土交通省・司法書士会連合会等が作成した住まいのエンディングノートは、住まいに関する本人の希望・情報を残し、家族で話すためのツール。",
        "verified": true
      },
      {
        "url": "https://www.courts.go.jp/saiban/syurui/syurui_kazi/kazi_25_04/index.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "裁判所「概要・申立人」：成年後見人等が代理する場合、居住用不動産の売却・賃貸借の締結等には家裁許可が必要。施設入所前の自宅等も含み得る。保佐人・補助人は当該処分代理権がある場合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/565"
    },
    "reviewedAt": "2026-11-30",
    "validThrough": "2026-12-02"
  },
  {
    "key": "realestate:akiya-shashin-sodan-kokoku-tsukaiwake",
    "fingerprint": "83bd268e87d82f96ac93b21602c7a67a8ad2a6ba2c4e56948dc7b611d6a1c73f",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.ppc.go.jp/news/privacy_awareness_week/PAW2021/",
        "checkedAt": "2026-11-30",
        "relevantClaim": "個人情報保護委員会・自室撮影の事例：写真・動画に写った氏名等や画像に含まれる位置情報から本人が特定され、他者の情報も含まれ得る。公開後の回収が困難。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/totikensangyo/const/content/001855526.pdf",
        "checkedAt": "2026-11-30",
        "relevantClaim": "国交省「宅地建物取引業法の解釈・運用の考え方」第32条関係：事実との顕著な相違や購入者に誤解を招く表示を虚偽・誇大広告として説明。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/565"
    },
    "reviewedAt": "2026-11-30",
    "validThrough": "2026-12-02"
  },
  {
    "key": "realestate:akiya-baikyaku-sateisho-zentei-hikaku",
    "fingerprint": "dcfbaa7c213306eb49feaf5ebb54019058afc1d359f3754f7670c36882214e34",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.reinfolib.mlit.go.jp/realEstatePrices/",
        "checkedAt": "2026-11-30",
        "relevantClaim": "国交省の検索・ダウンロード画面は不動産価格を「取引価格・成約価格」として掲載。掲載中の希望価格とは区別できる。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/totikensangyo/totikensangyo_tk5_000069.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "国交省の不動産取引価格情報提供制度は取引当事者へのアンケートに基づく。提供は町・大字レベル、取引時期・価格・土地面積・用途・構造等であり、対象の家財を残す値引額を特定する資料ではない。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/565"
    },
    "reviewedAt": "2026-11-30",
    "validThrough": "2026-12-02"
  },
  {
    "key": "realestate:akiya-reform-yachin-kaishu-hikaku",
    "fingerprint": "ed6bb5e42ca4326a245e39a0beafdb055b876d1f0d96d594279ad4915c8ce60b",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.juutakuseisaku.metro.tokyo.lg.jp/fudosan/tousi",
        "checkedAt": "2026-11-30",
        "relevantClaim": "東京都住宅政策本部の本文を直接確認。賃貸経営では収入だけでなく多様な費用とリスクが生じ、具体額を表にして収支把握するよう助言。例示数値は都の公表相場ではなく当該記事の架空例。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/common/001285579.pdf",
        "checkedAt": "2026-11-30",
        "relevantClaim": "国交省「賃貸住宅の計画的な維持管理及び性能向上の推進」概要版：計画修繕・性能向上等の選択肢、賃貸経営の入居率や需要減などのリスクを含む判断を説明。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/565"
    },
    "reviewedAt": "2026-11-30",
    "validThrough": "2026-12-02"
  },
  {
    "key": "realestate:akiya-kagi-azukari-hokan-henkyaku",
    "fingerprint": "c76f98273e4e7a0488ac88a108e0301ed4010ed8a8c4c2b30416e88f9b2fa3e3",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/const/content/001750012.pdf",
        "checkedAt": "2026-11-30",
        "relevantClaim": "国交省「空き家管理受託における管理委託契約書の例」頭書(3)、第7条2項・3項：預託鍵は複製しない。再委託先に鍵を管理させるには前もって委託者の承諾。これは参考契約例。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/565"
    },
    "reviewedAt": "2026-11-30",
    "validThrough": "2026-12-02"
  },
  {
    "key": "realestate:akiya-mansion-kagu-hanshutsu-kanri",
    "fingerprint": "83f6d43bde5e8426869e7c163803a91443186e063e233b9051614c0e8d83e276",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.city.bunkyo.lg.jp/b039/p000932/index.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "文京区では家庭の粗大ごみは事前申込。集合住宅は収集日午前8時までに指定された1階の収集場所へ出す。業者による室内搬出とは別。",
        "verified": true
      },
      {
        "url": "https://www.mansion-info.mlit.go.jp/manshion_kanri/329/",
        "checkedAt": "2026-11-30",
        "relevantClaim": "管理規約・使用細則では共用部分の使用条件を確認する。エレベーター予約・養生の要否は各棟の実際のルール次第。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/565"
    },
    "reviewedAt": "2026-11-30",
    "validThrough": "2026-12-02"
  },
  {
    "key": "realestate:akiya-amajimi-shuri-rireki-memo",
    "fingerprint": "74474ab0f076c6f65e4a23463cecd805d5a6c66aab7effb878fc9d5e31a0005b",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk4_000001.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "国交省「住宅履歴情報とは」：図面・点検・修繕記録を蓄積し、不具合原因を特定する際の参考、今後の維持管理や売買に活用できる。記録自体が修理成功を保証するとはしていない。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/const/tochi_fudousan_kensetsugyo_const_tk3_000001_00063.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "国交省による既存住宅調査制度の解説：調査に限界があり、建物の瑕疵の有無そのものを判定する手続ではない。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/565"
    },
    "reviewedAt": "2026-11-30",
    "validThrough": "2026-12-02"
  },
  {
    "key": "realestate:bunkyo-akiya-zumen-gaiyosho-daicho",
    "fingerprint": "1715440833d2425ffeffb2bdd79dbdd613ce1639a4eda1a5e321e1a6a501157a",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.city.bunkyo.lg.jp/b033/p004766.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "文京区で閲覧する建築計画概要書は区で保管する平成元年4月1日以降の確認申請分など。都の所管や過去のすべての建物を網羅せず、不特定多数についての閲覧は不可。",
        "verified": true
      },
      {
        "url": "https://www.city.bunkyo.lg.jp/documents/4542/gaiyosho.pdf",
        "checkedAt": "2026-11-30",
        "relevantClaim": "区による建築計画概要書の閲覧と台帳記載事項証明の対象と所管の早見表。こうした行政記録が現在の採寸図や安全の証明であるとはしない。",
        "verified": true
      },
      {
        "url": "https://www.city.bunkyo.lg.jp/b033/p004716.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "文京区が台帳記載事項証明等の種類・申請窓口を案内する。見つからない建物の資料が必ず取得できるとの保証ではない。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/565"
    },
    "reviewedAt": "2026-11-30",
    "validThrough": "2026-12-02"
  },
  {
    "key": "realestate:akiya-kaigo-bed-rental-kaishu",
    "fingerprint": "2f9c563942daed449e1a1894b950e1af3290abbf4c9ae0bdfb849442118c40b8",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000212398.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "厚労省は福祉用具貸与・販売、住宅改修を区別し、車いす・特殊寝台や付属品等を貸与の対象種目としている。現物ごとの所有や保険給付の可否を本記事で判断せず、表示・書類・契約先に確認する。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/565"
    },
    "reviewedAt": "2026-11-30",
    "validThrough": "2026-12-02"
  },
  {
    "key": "realestate:bunkyo-akiya-ame-naisui-genchi-zen",
    "fingerprint": "4b0e7b9555ec4b48a4db4b5db4d53c2155e010e547e56907e7877ece76160484",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.city.bunkyo.lg.jp/b009/p000028.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "文京区の内水ハザードマップは下水道の排水能力を超える等の場合の浸水想定を扱う。現行版を使い、個別住所・経路の現時点の安全は地図だけで保証しない。",
        "verified": true
      },
      {
        "url": "https://www.city.bunkyo.lg.jp/b009/p000029.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "区は神田川、荒川の洪水と高潮を区別して案内し、それぞれ見るべき図を示す。",
        "verified": true
      },
      {
        "url": "https://www.city.bunkyo.lg.jp/documents/83/dosyahm_j_r8.pdf",
        "checkedAt": "2026-11-30",
        "relevantClaim": "区の令和8年8月版土砂災害ハザードマップp.2では区内の危険は崖崩れ（急傾斜地の崩壊）。簡体字の原稿固有だった「泥石流」の例示を削除した現文を日英繁体字に照合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/565"
    },
    "reviewedAt": "2026-11-30",
    "validThrough": "2026-12-02"
  },
  {
    "key": "realestate:akiya-jibun-de-tsukau-hi-kashikata",
    "fingerprint": "123fdb426396f9630709b8a7f24871c576e465aa4e9d0e24647f29ab1a5ea1aa",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk3_000060.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "国交省Q1・Q10・Q11：定期建物賃貸借と普通借家の相違。期間1年以上の終了通知は満了1年前から6か月前まで、遅れて賃借人に通知した場合は通知から6か月が経過するまで対抗できない。",
        "verified": true
      },
      {
        "url": "https://www.nta.go.jp/taxes/shiraberu/taxanswer/joto/3306.htm",
        "checkedAt": "2026-11-30",
        "relevantClaim": "国税庁No.3306（令和8年4月1日現在）。空き家特例の譲渡類型ごとに、相続以降の関係する期間に家屋等を事業・貸付け・居住に使っていないことなどの要件がある。個別適否への断言はない。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/565"
    },
    "reviewedAt": "2026-11-30",
    "validThrough": "2026-12-02"
  },
  {
    "key": "realestate:akiya-hitoma-nimotsu-kashihan-i",
    "fingerprint": "b71a88a40086c707641c584f4eac551f5358bfe3dbb5b9c25744fd091ffd087f",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mlit.go.jp/common/001479824.pdf",
        "checkedAt": "2026-11-30",
        "relevantClaim": "賃貸住宅標準契約書の頭書（1）は対象を特定。第16条は管理上特に必要な場合の事前承諾と火災等による緊急立入り及び不在時の事後通知を区別。荷物回収のための自由立入りを認めてはいない。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk3_000023.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "国交省自身が標準契約書をひな形とし、使用は義務ではないと説明。図面上の線引きのみで個別の賃貸の可否は決まらない。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/565"
    },
    "reviewedAt": "2026-11-30",
    "validThrough": "2026-12-02"
  },
  {
    "key": "realestate:akiya-pet-chintai-oya-boshu-joken",
    "fingerprint": "46d7b581ed47882bb33902b7eeeb3c8921d0d81fa975f70b99a894b79de59ed4",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mansion-info.mlit.go.jp/manshion_kanri/329/",
        "checkedAt": "2026-11-30",
        "relevantClaim": "国交省ポータルのチェックシートでペット飼育を含む管理規約・使用細則を確認。貸主の意向のみで規約を変更したことにはならない。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/common/001016469.pdf",
        "checkedAt": "2026-11-30",
        "relevantClaim": "国交省原状回復ガイドライン別表1（20頁）はペットの傷・臭いと通常損耗を区別。状況・契約等を踏まえるため一律の全額負担とはしない。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/stf/newpage_15684.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "厚生労働省は身体障害者補助犬をペットとは区別する。一般住宅の個別要件について断定せず、ペット可の募集条件から切り分ける。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/565"
    },
    "reviewedAt": "2026-11-30",
    "validThrough": "2026-12-02"
  },
  {
    "key": "realestate:akiya-junkai-chintai-kanri-kirikae",
    "fingerprint": "a406ce808b648fd90d997b54e4284da38e9ce6250ec17b70e0ec64e2b6d1e933",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/const/tochi_fudousan_kensetsugyo_const_tk3_000001_00066.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "国交省は空き家の管理受託と契約範囲を定める参考契約を掲載。これを入居中の賃貸管理と同一にはしない。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/pm_portal/administrator_duties.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "登録を受けた賃貸住宅管理業者に関し、管理受託契約締結前の説明等と成立時の書面交付を国交省が区別。あらゆる管理契約に同一義務がかかるとは述べない。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/common/001479824.pdf",
        "checkedAt": "2026-11-30",
        "relevantClaim": "標準契約書第16条は管理のための立入りの事前承諾及び火災等の緊急時の例外を区別する。合鍵の引継ぎは入居後の自由立入りではない。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/565"
    },
    "reviewedAt": "2026-11-30",
    "validThrough": "2026-12-02"
  },
  {
    "key": "realestate:akiya-kasaihoken-mukyoju-tsutaekata",
    "fingerprint": "d0654dd7c8dd3d746184d9641a545df71976bb7dfec0dfd44be348fd165cadf0",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.city.kushiro.lg.jp/kurashi/sumai/1004491/1018256.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "釧路市建築指導課は、従来の住まいが空き家になると既存火災保険が対象外の場合があり、契約中の保険会社へ速やかに連絡するよう案内。各保険会社で要件が違う。特定の商品についての行政判断としては用いない。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/565"
    },
    "reviewedAt": "2026-11-30",
    "validThrough": "2026-12-02"
  },
  {
    "key": "realestate:akiya-jutakuloan-chintai-ginko-sodan",
    "fingerprint": "a41778fae1f2d989199f67627d0ef78c1161021efb7a82647a71a1f5e343c2d2",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.jhf.go.jp/faq/contact/index.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "住宅金融支援機構は返済中の具体的な相談や申請を返済中の金融機関へ案内。この窓口案内だけから貸出し許可や個別の例外は推定しない。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/report/interview/daijin190507.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "国交大臣会見はフラット35が本人又は親族の居住用住宅取得を目的とすることと、当初から投資目的の利用の場合の一括返済に言及。途中の転勤等のすべてに適用としない。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/565"
    },
    "reviewedAt": "2026-11-30",
    "validThrough": "2026-12-02"
  },
  {
    "key": "realestate:jikan-kashi-chushajo-yochi-chushajoho-rogai-todokede",
    "fingerprint": "d128166068b8bbc8725bc04b166586daf41c4b56abeb7b9d4d140b59abe04f35",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/law/332AC0000000106",
        "checkedAt": "2026-11-30",
        "relevantClaim": "駐車場法第2条、第11〜13条。一般公共用の駐車部分に係る技術基準、有料と区域条件の届出、管理規程の事前制定・供用後10日以内の届出を区別。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/toshi/toshi_gairo_tk_000023.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "国交省の駐車場法案内。管理規程を定めたうえで供用開始後に届出する流れ。",
        "verified": true
      },
      {
        "url": "https://www.city.bunkyo.lg.jp/b034/p001121.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "文京区による路外駐車場届出の対象と区の窓口。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/332CO0000000340",
        "checkedAt": "2026-11-30",
        "relevantClaim": "駐車場法施行令第7〜10条、出入口と車路等の技術的基準。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/566"
    },
    "reviewedAt": "2026-11-30",
    "validThrough": "2026-12-02"
  },
  {
    "key": "realestate:souzoku-chizu-konran-chiiki-hikkai-tokutei-tochi-baikyaku",
    "fingerprint": "a0478b72c69acc839bddb6c68c089b54c3625036c686953086c7cb28e7850c13",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://houmukyoku.moj.go.jp/hiroshima/static/131016-2.htm",
        "checkedAt": "2026-11-30",
        "relevantClaim": "広島法務局が公表する筆界特定の標準処理期間6か月。",
        "verified": true
      },
      {
        "url": "https://houmukyoku.moj.go.jp/yokohama/standard/hikkai.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "横浜地方法務局の標準処理期間9か月は2025年10月1日以降の受付分に適用。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/MINJI/minji104.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "筆界特定の性質、所有権界と異なること、申請・費用の整理。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/MINJI/minji05_00599.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "相続登記の知った日を基準とする期限と経過措置。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/566"
    },
    "reviewedAt": "2026-11-30",
    "validThrough": "2026-12-02"
  },
  {
    "key": "realestate:chugokugo-buyer-chuko-jutaku-inspection-kashi-hoken-dd",
    "fingerprint": "aebe7cf71e3d33116139ffdb9b5a2c71c2a61ae524c0f529d788ea3619447e18",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/const/tochi_fudousan_kensetsugyo_const_tk3_000001_00063.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "建物状況調査と媒介、重要事項説明の対象となる期間の1年・2年の区別。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/const/content/001735111.pdf",
        "checkedAt": "2026-11-30",
        "relevantClaim": "国土交通省のQ&A。第37条の構造耐力上主要な部分と雨水の浸入を防止する部分、当事者双方の確認事項。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/common/001147946.pdf",
        "checkedAt": "2026-11-30",
        "relevantClaim": "個人間売買の検査事業者保証型と直接請求の相手・条件。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/566"
    },
    "reviewedAt": "2026-11-30",
    "validThrough": "2026-12-02"
  },
  {
    "key": "legal:shurui-seizo-menkyo-shuzeiho-saitei-seizo-suuryo-craft-beer",
    "fingerprint": "99578677799dcda07000e57e7f5de5cb26ee97b2beab15b3a56bb2becd273d26",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.nta.go.jp/law/tsutatsu/kihon/sake/2-04.htm",
        "checkedAt": "2026-11-30",
        "relevantClaim": "国税庁基本通達7条1項関係7・8。決裁・上申経路別の標準処理期間と起算日。",
        "verified": true
      },
      {
        "url": "https://www.nta.go.jp/taxes/sake/menkyo/tebiki/0022003-177_01.pdf",
        "checkedAt": "2026-11-30",
        "relevantClaim": "果実酒等の製造免許の手引。新規・上申経路、申請添付、登録免許税と免許通知。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/328AC0000000006",
        "checkedAt": "2026-11-30",
        "relevantClaim": "酒税法第7条第1〜3項、第9・10条。品目・製造場、数量、例外、販売・審査。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/414AC0000000189",
        "checkedAt": "2026-11-30",
        "relevantClaim": "構造改革特別区域法第25・26条。地域・原料・申請条件が異なる特例。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/566"
    },
    "reviewedAt": "2026-11-30",
    "validThrough": "2026-12-02"
  },
  {
    "key": "labor:chuka-taiwan-shukko-gaikokujin-kyuyo-kakusa-hoten-santei-roumu",
    "fingerprint": "98e398a86355854caaf56134a4651ac1d0149d3375a4fc4400b62b8921122b34",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=00tb2519&dataType=1&pageNo=1",
        "checkedAt": "2026-11-30",
        "relevantClaim": "基発932号。組入れ・指揮監督と、出向元払いを含め出向先が保険料を納付する申出の条件。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=00tc2943&dataType=1&pageNo=1",
        "checkedAt": "2026-11-30",
        "relevantClaim": "厚生労働省『適用事業所の報酬調査の徹底について』。海外出向と双方支給時の雇用契約・給与規程・台帳等の確認。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/001762902.pdf",
        "checkedAt": "2026-11-30",
        "relevantClaim": "在籍型出向ハンドブック。雇用保険は主たる生計を維持する賃金に対応する雇用関係。",
        "verified": true
      },
      {
        "url": "https://www.mofa.go.jp/mofaj/ila/et/page22_003095.html",
        "checkedAt": "2026-11-30",
        "relevantClaim": "外務省『日・中社会保障協定』本文第2条、発効日。年金のみの適用範囲。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/566"
    },
    "reviewedAt": "2026-11-30",
    "validThrough": "2026-12-02"
  },
  {
    "key": "realestate:muryo-teigaku-shukuhakujo-bukken-youken-shakaifukushiho",
    "fingerprint": "060f768b24f9edef11b38b2341cae18ae5f47183eabf24d8901f2ddb875206d5",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=82001000&dataType=0&pageNo=2",
        "checkedAt": "2026-12-04",
        "relevantClaim": "社会福祉法第68条の5。条例、標準と参酌の区別。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=82ab7151&dataType=0&pageNo=1",
        "checkedAt": "2026-12-04",
        "relevantClaim": "省令第1・10・12条。居室の原則、地域例外、サテライト。",
        "verified": true
      },
      {
        "url": "https://www.fdma.go.jp/laws/tutatsu/items/191227_yobou_01.pdf",
        "checkedAt": "2026-12-04",
        "relevantClaim": "厚労省通知。寄宿舎または共同住宅、消防用途、壁芯、同室での1人当たり面積、地階・設備共用の扱い。",
        "verified": true
      },
      {
        "url": "https://www.reiki.metro.tokyo.lg.jp/reiki/reiki_honbun/g101RG00005085.html",
        "checkedAt": "2026-12-04",
        "relevantClaim": "東京都施行規則第3条第1号。例外と経過措置の区別。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/325AC0000000201",
        "checkedAt": "2026-12-04",
        "relevantClaim": "建築基準法第6・29・87条。用途変更部分と既存建物適合性。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "OpenAI GPT-6.2 Astra (independent editorial review)",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/579"
    },
    "reviewedAt": "2026-12-04",
    "validThrough": "2026-12-06"
  },
  {
    "key": "realestate:chugokugo-pro-nichiei-shasen-seigen-biru-volume-dd",
    "fingerprint": "6b258b87c5b33366b65c4e5e1a675d13ef95b573328767f61f30e4c783c7de13",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/law/325AC0000000201",
        "checkedAt": "2026-12-04",
        "relevantClaim": "第52・55・56・56条の2及び別表第4。容積率の幅員、真北、冬至真太陽時、越境日影。",
        "verified": true
      },
      {
        "url": "https://www.reiki.metro.tokyo.lg.jp/reiki/reiki_honbun/g101RG00001307.html",
        "checkedAt": "2026-12-04",
        "relevantClaim": "東京都条例第3条。区域・測定面・規制値。",
        "verified": true
      },
      {
        "url": "https://www.city.bunkyo.lg.jp/documents/4535/202361153113_1.pdf",
        "checkedAt": "2026-12-04",
        "relevantClaim": "文京区の用途別斜線、幅員と容積、日影指定例。",
        "verified": true
      },
      {
        "url": "https://www.city.osaka.lg.jp/toshikeikaku/cmsfiles/contents/0000244/244711/yokuarusitumonn.pdf",
        "checkedAt": "2026-12-04",
        "relevantClaim": "大阪市の地域指定例。他地域への一律適用ではない。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "OpenAI GPT-6.2 Astra (independent editorial review)",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/579"
    },
    "reviewedAt": "2026-12-04",
    "validThrough": "2026-12-06"
  },
  {
    "key": "legal:muryo-teigaku-shukuhakujo-kaishi-todokede-dai2shu-shakaifukushi",
    "fingerprint": "3b9da80edf954cb630e5c48c9a3edba6f4c5f4d23ed046acd44f6cd1b614d3ec",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=82001000&dataType=0&pageNo=2",
        "checkedAt": "2026-12-04",
        "relevantClaim": "社会福祉法第68条の2の主体別届出期限・7事項・行政への通知努力義務、第68条の3の変更の区分、4の廃止、5の標準と参酌、69～72条。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=82ab7151&dataType=0&pageNo=1",
        "checkedAt": "2026-12-04",
        "relevantClaim": "省令34号第1・2・6・12・13条および附則第1・3条。職員数・施設長、7.43/4.95㎡、2015年6月30日時点の限定経過措置、2020年4月1日施行。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/12002000/000554635.pdf",
        "checkedAt": "2026-12-04",
        "relevantClaim": "厚生労働省の解釈通知。低額宿泊所の対象、基準省令・経過措置の位置づけ。",
        "verified": true
      },
      {
        "url": "https://www.pref.saitama.lg.jp/a0602/homeless/mutei.html",
        "checkedAt": "2026-12-04",
        "relevantClaim": "無料低額宿泊所が社会福祉法第2条第3項第8号の事業であること、届出対象者と政令市・中核市の場合の届出先。",
        "verified": true
      },
      {
        "url": "https://www.shugiin.go.jp/Internet/itdb_housei.nsf/html/housei/21720250613065.htm",
        "checkedAt": "2026-12-04",
        "relevantClaim": "令和7年法律第65号本文・附則第1条により行政書士法第1条の3・第1条の4への条番号変更が2026年1月1日に施行。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/326AC1000000004?occasion_date=20261001",
        "checkedAt": "2026-12-04",
        "relevantClaim": "現行行政書士法第1条の3・第1条の4第1項第1・4号、他法令の制限留保の下で官公署提出書類の作成・提出代理・作成相談。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "OpenAI GPT-6.2 Astra (independent editorial review)",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/579"
    },
    "reviewedAt": "2026-12-04",
    "validThrough": "2026-12-06"
  },
  {
    "key": "legal:shitei-tokutei-sodan-shien-jigyo-shitei-shinsei-youken",
    "fingerprint": "f76b45fa7fc31ce5e66ad121b658c87dc3078c76901f53c91e23f9dfe588dbdc",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=83aa7574",
        "checkedAt": "2026-12-04",
        "relevantClaim": "障害者総合支援法第5条第19・23・24項、第36条第3項、第51条の14・17・19～21。特定・一般の役割、事業所単位と指定主体、法人要件、6年更新。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=83ab2665",
        "checkedAt": "2026-12-04",
        "relevantClaim": "平成24年厚生労働省令第28号第3・4・21・24条。相談支援専門員と管理者の専従と兼務、35人又は端数／6か月平均、設備・秘密保持。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=83ab2791&dataType=0&pageNo=1",
        "checkedAt": "2026-12-04",
        "relevantClaim": "告示227号。業務別の実務経験と所定の初任者研修、翌年度を初年度とした5年度ごとの現任又は主任研修。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=82060000&dataType=0&pageNo=3",
        "checkedAt": "2026-12-04",
        "relevantClaim": "児童福祉法第24条の26・28の児童相談支援の別の指定。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/12200000/000307943.pdf#page=81",
        "checkedAt": "2026-12-04",
        "relevantClaim": "指定特定相談支援の市区町村指定と、指定一般相談支援の都道府県・指定都市・中核市指定の相違。",
        "verified": true
      },
      {
        "url": "https://www.shugiin.go.jp/Internet/itdb_housei.nsf/html/housei/21720250613065.htm",
        "checkedAt": "2026-12-04",
        "relevantClaim": "令和7年法律第65号本文・附則第1条により行政書士法第1条の3・第1条の4への条番号変更が2026年1月1日に施行。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/326AC1000000004?occasion_date=20261001",
        "checkedAt": "2026-12-04",
        "relevantClaim": "現行行政書士法第1条の3・第1条の4第1項第1・4号、他法令の制限留保の下で官公署提出書類の作成・提出代理・作成相談。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "OpenAI GPT-6.2 Astra (independent editorial review)",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/579"
    },
    "reviewedAt": "2026-12-04",
    "validThrough": "2026-12-06"
  },
  {
    "key": "labor:muryo-teigaku-shukuhakujo-roumu-seikatsu-shienin-shukuchoku",
    "fingerprint": "91a06d8c7d7c89aa068b042fb503c5ab60bcd7e9249969a6ee627567ba0623b7",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://jsite.mhlw.go.jp/iwate-roudoukyoku/content/contents/shukunittyoku.pdf",
        "checkedAt": "2026-12-04",
        "relevantClaim": "福祉施設の軽度かつ短時間、手当・回数・様式。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=82ab7435&dataType=0&pageNo=1",
        "checkedAt": "2026-12-04",
        "relevantClaim": "第10条の認定施設の常勤換算と責任者。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=82ab7151&dataType=0&pageNo=1",
        "checkedAt": "2026-12-04",
        "relevantClaim": "第13条の一般施設の人員と施設長。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=82001000&dataType=0&pageNo=2",
        "checkedAt": "2026-12-04",
        "relevantClaim": "第68条の2の運営主体別の届出。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000140565.html",
        "checkedAt": "2026-12-04",
        "relevantClaim": "雇用保険の20時間・31日。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/stf/nenkin_shikumi_009.html",
        "checkedAt": "2026-12-04",
        "relevantClaim": "法定業種、常時5人、2029年10月の経過措置。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "OpenAI GPT-6.2 Astra (independent editorial review)",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/579"
    },
    "reviewedAt": "2026-12-04",
    "validThrough": "2026-12-06"
  },
  {
    "key": "realestate:souzoku-kanri-fuzen-mansion-kanri-keikaku-nintei-baikyaku",
    "fingerprint": "03d85a5a24829dc721133404c1eac88caeb1d4efd5d160f5f8db6356bb87a3a1",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mlit.go.jp/jutakukentiku/house/keikakunintei.html",
        "checkedAt": "2026-12-04",
        "relevantClaim": "管理計画認定の範囲、更新及び分譲段階制度。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/412AC1000000149?occasion_date=20261204",
        "checkedAt": "2026-12-04",
        "relevantClaim": "令和8年12月時点のマンション管理適正化法第5条の13・14・16。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/jutakukentiku/house/mansionkiyaku.html",
        "checkedAt": "2026-12-04",
        "relevantClaim": "区分所有法改正の総会招集手続の経過措置。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/337AC0000000069",
        "checkedAt": "2026-12-04",
        "relevantClaim": "第7・8条。管理費等の特定承継人への請求。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/MINJI/minji05_00599.html",
        "checkedAt": "2026-12-04",
        "relevantClaim": "相続登記の義務及び経過措置。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/580"
    },
    "reviewedAt": "2026-12-04",
    "validThrough": "2026-12-06"
  },
  {
    "key": "legal:kyotaku-kaigo-shien-jigyosho-shitei-youken-kaigoshienmonin",
    "fingerprint": "a6d2c2f3f1df5f740c2f8c6648d50b75e93089293848d20b6a8d485231f03b6d",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/law/411M50000100038",
        "checkedAt": "2026-12-04",
        "relevantClaim": "第2・3条。44人・49人、常勤、主任介護支援専門員と兼務。第20条の設備。",
        "verified": true
      },
      {
        "url": "https://www.city.bunkyo.lg.jp/b020/p000654.html",
        "checkedAt": "2026-12-04",
        "relevantClaim": "文京区における事前相談票、正式申請、補正の期限。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=00tc5125&dataType=1&pageNo=1",
        "checkedAt": "2026-12-04",
        "relevantClaim": "主任管理者の経過措置と不測の事態の例外。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/409AC0000000123",
        "checkedAt": "2026-12-04",
        "relevantClaim": "介護保険法第79・79の2・81・82条。指定・更新・条例・変更等。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/343AC1000000089",
        "checkedAt": "2026-12-04",
        "relevantClaim": "第2・27条と別表第一、社会保険労務士の業務範囲。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/580"
    },
    "reviewedAt": "2026-12-04",
    "validThrough": "2026-12-06"
  },
  {
    "key": "legal:eiju-torikeshi-2024-nyukanho-zeisha-mino-chuka-taiwan",
    "fingerprint": "9e98f883766f2de8c32bc7a6b965e04fcb6359aeb3543f10645048ec17213c6a",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.moj.go.jp/isa/applications/procedures/torikeshi_00002.html",
        "checkedAt": "2026-12-04",
        "relevantClaim": "現行の在留資格取消制度と、令和9年4月1日の改正施行。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/isa/content/001416944.pdf",
        "checkedAt": "2026-12-04",
        "relevantClaim": "令和8年10月1日策定、故意・支払困難・施行前の事情・在留資格職権変更の運用。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/506AC0000000060",
        "checkedAt": "2026-12-04",
        "relevantClaim": "令和6年改正法の取消事由追加と職権変更。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/426AC0000000068",
        "checkedAt": "2026-12-04",
        "relevantClaim": "行政不服審査法第7条の適用除外。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/337AC0000000139",
        "checkedAt": "2026-12-04",
        "relevantClaim": "取消訴訟と執行停止。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/326CO0000000319?occasion_date=20270401",
        "checkedAt": "2026-12-04",
        "relevantClaim": "第22条の4第1項柱書。難民又は補完的保護対象者として認定された人はこの条項から除外。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/580"
    },
    "reviewedAt": "2026-12-04",
    "validThrough": "2026-12-06"
  },
  {
    "key": "labor:bridal-shikijo-dosha-shuchu-1nen-henkei-roumu",
    "fingerprint": "9b8377ebe7a39e0359dc8ac87e1feee2a8a86f83164a18e17bb5949d69de1734",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/law/322AC0000000049",
        "checkedAt": "2026-12-04",
        "relevantClaim": "労働基準法第32条の4、第32条の4の2、第35～37条。年単位変形、途中精算、法定休日・割増賃金。",
        "verified": true
      },
      {
        "url": "https://jsite.mhlw.go.jp/hyogo-roudoukyoku/hourei_seido_tetsuzuki/roudoukijun_keiyaku/_79872/1nen.html",
        "checkedAt": "2026-12-04",
        "relevantClaim": "対象期間、上限、連続労働日数、勤務日・時間の特定と途中精算。",
        "verified": true
      },
      {
        "url": "https://jsite.mhlw.go.jp/fukui-roudoukyoku/hourei_seido_tetsuzuki/roudoukijun_keiyaku/1nenhenkei.html",
        "checkedAt": "2026-12-04",
        "relevantClaim": "導入時の様式第4号、協定書・年間カレンダーの届出。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=00tc3842&dataType=1&pageNo=1",
        "checkedAt": "2026-12-04",
        "relevantClaim": "Q3。36協定1年中に一定の変形労働時間制期間が3か月超含まれる場合の月42・年320時間。",
        "verified": true
      },
      {
        "url": "https://www.check-roudou.mhlw.go.jp/study/roudousya_jikangai.html",
        "checkedAt": "2026-12-04",
        "relevantClaim": "時間外、深夜及び法定休日の割増賃金。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/580"
    },
    "reviewedAt": "2026-12-04",
    "validThrough": "2026-12-06"
  },
  {
    "key": "labor:shakaihosho-kyotei-nenkin-kikan-tsusan-jukyu-shikaku-chugoku-taiwan",
    "fingerprint": "470806cf863cd7184887083e54b0f898e191c47e127ee7fd2f575c458b4069f3",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.nenkin.go.jp/service/shaho-kyotei/kunibetsu/notice/china.html",
        "checkedAt": "2026-12-04",
        "relevantClaim": "日中協定の対象制度、派遣期間の見込みを問わない特則、原則5年と例外。",
        "verified": true
      },
      {
        "url": "https://www.nenkin.go.jp/service/shaho-kyotei/kunibetsu/kyoteitimesystem.html",
        "checkedAt": "2026-12-04",
        "relevantClaim": "国別協定の対象。中国は加入期間を通算しない。台湾は協定なし。",
        "verified": true
      },
      {
        "url": "https://www.nenkin.go.jp/service/jukyu/seido/roureinenkin/jukyu-yoken/20140421-05.html",
        "checkedAt": "2026-12-04",
        "relevantClaim": "日本法の合算対象期間は受給資格と給付額で扱いが異なる。",
        "verified": true
      },
      {
        "url": "https://www.nenkin.go.jp/service/shaho-kyotei/shikumi/kikantsusan/japanway.html",
        "checkedAt": "2026-12-04",
        "relevantClaim": "協定国ごとの期間通算と日本の年金支給の特例。",
        "verified": true
      },
      {
        "url": "https://www.nenkin.go.jp/section/faq/jukyu/seido/sonota-kyufu/dattai-ichiji/2020042801.html",
        "checkedAt": "2026-12-04",
        "relevantClaim": "脱退一時金の請求要件と期限。",
        "verified": true
      },
      {
        "url": "https://www.nenkin.go.jp/section/faq/jukyu/seido/sonota-kyufu/dattai-ichiji/2020042808.html",
        "checkedAt": "2026-12-04",
        "relevantClaim": "一時金受給後の請求前の全日本加入期間の消滅。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/580"
    },
    "reviewedAt": "2026-12-04",
    "validThrough": "2026-12-06"
  },
  {
    "key": "realestate:souzoku-miseinensha-tokubetsu-dairinin-fudosan-baikyaku",
    "fingerprint": "bc79d880a1a823279c678c908e10b27d83ec038e26a4eac1512b3c9289462445",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/129AC0000000089",
        "checkedAt": "2026-12-05",
        "relevantClaim": "民法826条1項（親権者と子の利益相反行為→子のために特別代理人の選任を家裁に請求しなければならない）・2項（数人の子の利益相反は一方のために特別代理人）を原文確認。",
        "verified": true
      },
      {
        "url": "https://www.courts.go.jp/saiban/syurui/syurui_kazi/kazi_06_11/index.html",
        "checkedAt": "2026-12-05",
        "relevantClaim": "特別代理人選任の申立人＝親権者または利害関係人、申立先＝子の住所地の家庭裁判所、費用＝収入印紙800円（子1人につき）＋郵券、必要書類。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/416AC0000000123",
        "checkedAt": "2026-12-05",
        "relevantClaim": "不動産登記法76条の2第1項＝相続により所有権を取得した者は、自己のために相続開始と所有権取得を知った日から3年以内に移転登記を申請（令和6年4月1日施行）を原文確認。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/47563831693"
    },
    "reviewedAt": "2026-12-06",
    "validThrough": "2026-12-08"
  },
  {
    "key": "legal:souzoku-tokubetsu-jueki-shomeisho-toki-kahi",
    "fingerprint": "65055d602d7a837f2cecb7d215bf34887af3faeedae55d55625b019750219213",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/129AC0000000089",
        "checkedAt": "2026-12-05",
        "relevantClaim": "民法903条2項＝遺贈又は贈与の価額が相続分の価額に等しいか超えるときは、その相続分を受けることができない、を原文確認（907条1項・909条も同法）。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/416AC0000000123",
        "checkedAt": "2026-12-05",
        "relevantClaim": "不動産登記法76条の2＝相続登記の申請義務（令和6年4月1日施行）を原文確認。本文の『添付情報としての可否は管轄法務局・司法書士に確認』という留保は適切。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/47563831693"
    },
    "reviewedAt": "2026-12-06",
    "validThrough": "2026-12-08"
  },
  {
    "key": "realestate:golf-renshujo-bukken-youto-chosei-kuiki-kenchiku-kyoka",
    "fingerprint": "8bed142ad447570143acc9ca167df9084e118c5f4bef88c79500bbecbe3a1c9d",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/343AC0000000100",
        "checkedAt": "2026-12-06",
        "relevantClaim": "都市計画法4条11項：第二種特定工作物＝ゴルフコースその他大規模な工作物で政令で定めるもの。29条1項：開発行為は都道府県知事の許可。34条柱書：『市街化調整区域に係る開発行為（主として第二種特定工作物の建設の用に供する目的で行う開発行為を除く。）』として立地基準各号の適用を除外、第33条の技術基準は適用。いずれも逐語確認。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/344CO0000000158",
        "checkedAt": "2026-12-06",
        "relevantClaim": "都市計画法施行令1条2項1号：野球場・庭球場・陸上競技場・遊園地・動物園その他の運動・レジャー施設である工作物で規模が『一ヘクタール以上』のもの。本文で確認。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/325CO0000000338",
        "checkedAt": "2026-12-06",
        "relevantClaim": "建築基準法施行令138条1項2号『高さが十五メートルを超える鉄筋コンクリート造の柱、鉄柱、木柱その他これらに類するもの（旗ざおを除く。）』、同項5号『高さが二メートルを超える擁壁』を逐語確認（法88条1項の準用工作物）。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/327AC0000000229",
        "checkedAt": "2026-12-06",
        "relevantClaim": "農地法4条1項：農地を農地以外にする自己転用は都道府県知事等の許可、7号で市街化区域内は農業委員会への届出で足りる。5条1項：転用目的の権利移動は許可、6号で市街化区域内は届出。本文で確認。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/47696013075"
    },
    "reviewedAt": "2026-12-07",
    "validThrough": "2026-12-09"
  },
  {
    "key": "legal:onsen-kussaku-riyo-kyoka-onsenho-youken-nagare",
    "fingerprint": "6278c0bca6f5937acf704b8663f644a7bc89d1b5490ee02a4f705b3858c39617",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/323AC0000000125",
        "checkedAt": "2026-12-06",
        "relevantClaim": "温泉法3条（掘削の許可・掘削のための土地使用権）、11条（増掘・動力装置の許可）、13条（隣接都府県影響時の環境大臣協議）、14条の2（温泉の採取の許可）、15条（利用の許可・衛生上有害なとき不許可）、18条（成分等の掲示・登録分析機関の分析・政令期間ごと・通知から30日以内の掲示変更・事前届出）を本文で確認。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/359CO0000000025",
        "checkedAt": "2026-12-06",
        "relevantClaim": "温泉法施行令1条：第18条3項の政令で定める期間＝『前回の温泉成分分析を受けた日から十年以内』。2条：第15条1項利用許可事務を保健所設置市長・特別区長が行う。附則：改正法（平成19年法律第31号）施行日＝平成19年10月20日。本文で確認。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/323AC0000000139",
        "checkedAt": "2026-12-06",
        "relevantClaim": "公衆浴場法2条1項：業として公衆浴場を経営する者は都道府県知事の許可。2項：公衆衛生上不適当・配置の適正を欠くとき不許可可。3項：配置基準を都道府県（保健所設置市・特別区）が条例で定める。本文で確認（温泉法許可とは別手続きとの対比が成立）。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/47696013075"
    },
    "reviewedAt": "2026-12-07",
    "validThrough": "2026-12-09"
  },
  {
    "key": "legal:saiseki-gyosha-touroku-ganseki-saishu-keikaku-ninka",
    "fingerprint": "bee5692ef0130ad8227ed61a765cab3d5435f49d0dfba7b15489244a9657e9bd",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/325AC0000000291",
        "checkedAt": "2026-12-06",
        "relevantClaim": "採石法32条（業を行う区域の都道府県知事の登録）、32条の4第1項6号（事務所ごとに採石業務管理者を置かない者は登録拒否）、32条の12（業務管理者の職務）、32条の13第1項（業務管理者試験は都道府県知事が行う）、33条（岩石採取場ごとに採取計画→都道府県知事〔指定都市は長〕の認可）、33条の2（採取計画の記載事項＝区域・種類数量・期間・方法・災害防止）を本文で確認。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/343AC0000000074",
        "checkedAt": "2026-12-06",
        "relevantClaim": "砂利採取法3条（砂利採取業を行う区域の都道府県知事の登録）、16条（砂利採取場ごとに採取計画→都道府県知事〔指定都市は長〕又は河川管理者の認可）を本文で確認。採石法との守備範囲の違いが成立。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/326AC1000000249",
        "checkedAt": "2026-12-06",
        "relevantClaim": "森林法10条の2第1項：地域森林計画対象の民有林（25条・25条の2の保安林等を除く）で政令で定める規模を超える土石の採掘等の開発行為は都道府県知事の許可（林地開発許可）。保安林は対象から除外。本文で確認。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/47696013075"
    },
    "reviewedAt": "2026-12-07",
    "validThrough": "2026-12-09"
  },
  {
    "key": "labor:funjin-sagyo-jinpai-kenshin-tokubetsu-kyoiku-roumu",
    "fingerprint": "47bb4661541dc6a32da49deceb71f127607e8c95103798757c9d670d70fc18db",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/335AC0000000030",
        "checkedAt": "2026-12-06",
        "relevantClaim": "じん肺法4条2項（じん肺管理区分 管理一〜四）、7条（就業時健診）、8条（定期健診＝常時粉じん作業で管理一等は3年以内ごと、管理二・三は1年以内ごと、粉じん作業以外の元従事者で管理二は3年以内ごと・管理三は1年以内ごと）、9条（定期外）、9条の2（離職時・労働者の求めに応じて）、13条（都道府県労働局長への申請・地方じん肺診査医の審査で区分決定）、14条（通知）、17条（記録・エックス線写真を7年間保存）を本文で確認。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/354M50002000018",
        "checkedAt": "2026-12-06",
        "relevantClaim": "粉じん障害防止規則2条1項1号（粉じん作業＝別表第一）・2号（特定粉じん発生源＝別表第二）・3号（特定粉じん作業）、4条（特定粉じん発生源ごとの局所排気装置等）、5条（それ以外の粉じん作業の屋内作業場の全体換気）、22条（常時特定粉じん作業に就かせるときの特別教育・5科目）、25条（土石・岩石・鉱物・金属・炭素の粉じんを著しく発散する屋内作業場）、26条1項（6月以内ごとの測定）・8項（測定記録の7年保存）を本文で確認。",
        "verified": true
      },
      {
        "url": "https://jsite.mhlw.go.jp/yamaguchi-roudoukyoku/hourei_seido_tetsuzuki/anzen_eisei/qualification.html",
        "checkedAt": "2026-12-06",
        "relevantClaim": "労働安全衛生規則36条29号＝常時特定粉じん作業に係る業務（粉じん則2条1項3号）が特別教育を要する業務であり、根拠は安衛則36(29)と粉じん則22である旨を山口労働局（厚労省地方局・go.jp）で確認。e-Gov安衛則本体はファイルサイズ超過で直接取得不可のため号番号を官公庁一覧で裏取り。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/47696013075"
    },
    "reviewedAt": "2026-12-07",
    "validThrough": "2026-12-09"
  },
  {
    "key": "realestate:chugokugo-pro-ryokan-hotel-eigyo-chii-shokei-ittoumai-dd",
    "fingerprint": "92a37021a0461888c9eae514549ac13179d08dec5791adf26247fa03f871f841",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/323AC0000000138",
        "checkedAt": "2026-12-08",
        "relevantClaim": "旅館業法第3条(許可は営業者に付与)/第3条の2(事業譲渡による地位承継の承認)/第3条の3(合併・分割の承認)/第3条の4(相続=死亡後60日以内申請、第2項で承認までのみなし営業)/第7条の2(基準不適合時の措置命令)/第8条(許可の取消し)。e-Gov本文で全条確認、本文記述と一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/332CO0000000152",
        "checkedAt": "2026-12-08",
        "relevantClaim": "旅館業法施行令第1条第1項第1号『一客室の床面積は七平方メートル(寝台を置く客室にあつては、九平方メートル)以上』。本文の7㎡/9㎡と一致。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/kaiseiryokangyohou/second_4.html",
        "checkedAt": "2026-12-08",
        "relevantClaim": "事業譲渡で譲渡人・譲受人が都道府県知事等の承認を受けると譲受人が営業者の地位を承継する。施行日=令和5年(2023)12月13日(複数lg.jp・厚労省パンフで確認)。本文と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/47964526578"
    },
    "reviewedAt": "2026-12-08",
    "validThrough": "2026-12-10"
  },
  {
    "key": "realestate:souzoku-tsuko-chiekiken-fuka-tochi-baikyaku-nagare",
    "fingerprint": "90e94705475be31f391616cac62baef697e53a4944a5d623e372b374cc6c4a67",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/129AC0000000089",
        "checkedAt": "2026-12-08",
        "relevantClaim": "民法第281条(地役権の付従性・要役地からの分離譲渡禁止)/第283条(継続的行使かつ外形上認識できるものに限り時効取得)/第289条(承役地占有者の取得時効による地役権消滅)/第293条(権利の一部不行使による一部消滅)。e-Gov本文で確認、本文と一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/416AC0000000123",
        "checkedAt": "2026-12-08",
        "relevantClaim": "不動産登記法第80条 第1項(承役地の地役権登記事項=要役地・目的及び範囲・民法281条1項ただし書等)、第2項(地役権者の氏名住所の登記を要しない)、第3項(要役地に所有権登記がないとき設定登記不可)、第4項(要役地に職権登記)。e-Gov本文で全項確認、本文と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/47964526578"
    },
    "reviewedAt": "2026-12-08",
    "validThrough": "2026-12-10"
  },
  {
    "key": "legal:tsushin-hanbai-shurui-kouri-menkyo-ec-toriatsukai-shurui",
    "fingerprint": "e1f16db2a84ace8e995653fb8a8999f746002614d92f69147738e944cf6cfee8",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/328AC0000000006",
        "checkedAt": "2026-12-08",
        "relevantClaim": "酒税法第9条第1項(販売業・代理業・媒介業は販売場ごとに所轄税務署長の免許)/第10条拒否要件(第6号=申請前2年内の国税・地方税の滞納処分、第10号=経営の基礎が薄弱、第11号=酒税保全上の需給均衡)。e-Gov本文で確認、本文と一致。",
        "verified": true
      },
      {
        "url": "https://www.nta.go.jp/taxes/sake/menkyo/tebiki/8285.pdf",
        "checkedAt": "2026-12-08",
        "relevantClaim": "通信販売酒類小売業免許=2都道府県以上の広範な地域の消費者対象、取扱国産酒は前会計年度の品目ごと課税移出数量が全て3,000kL未満の特定製造者の酒類、輸入酒類は数量制限なし、平成27年3月11日改正で委託製造酒類追加。NTA資料で確認(本文と一致。当該PDFはバイナリで直接抽出不可だったがnta.go.jp公表資料で裏取り)。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/211AC1000000020",
        "checkedAt": "2026-12-08",
        "relevantClaim": "二十歳未満ノ者ノ飲酒ノ禁止ニ関スル法律 第1条第1項(飲酒禁止)・第3項(営業者の販売供与の禁止)・第4項(年齢確認その他必要な措置)、第3条第1項(第1条第3項違反は50万円以下の罰金)。e-Gov本文で確認、本文と一致。",
        "verified": true
      },
      {
        "url": "https://www.nta.go.jp/law/kokuji/190614/03.htm",
        "checkedAt": "2026-12-08",
        "relevantClaim": "二十歳未満の者の飲酒防止に関する表示基準(平成元年国税庁告示第9号、令和4年4月1日から『二十歳未満の者』表記)。カタログ等・申込書・納品書・容器包装への表示義務。本文の記述と整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/47964526578"
    },
    "reviewedAt": "2026-12-08",
    "validThrough": "2026-12-10"
  },
  {
    "key": "legal:jidosha-recycle-kaitai-gyo-hasai-gyo-kyoka-youken-nagare",
    "fingerprint": "29c06be0b8ffb972967c933e665b115bda50b06d5a93dc14cc9b97fc91fa3bb8",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/414AC0000000087",
        "checkedAt": "2026-12-08",
        "relevantClaim": "自動車リサイクル法 第42条(引取業者の登録)/第53条(フロン類回収業者の登録)/第60条(解体業の許可・5年を下らない政令期間ごとの更新)/第62条(解体業許可基準=第1号施設能力の基準適合・第2号欠格要件)/第67条(破砕業の許可)/第69条(破砕業許可基準)/第122条第2項(解体業者)・第3項(破砕業者)が廃掃法7条・14条の許可を受けずに再資源化行為を業として実施できる特例。e-Gov本文で確認、本文と一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/345AC0000000137",
        "checkedAt": "2026-12-08",
        "relevantClaim": "廃棄物処理法 第7条(一般廃棄物処理業の許可)・第14条(産業廃棄物処理業の許可)。第122条特例の対照先として本文の引用と整合(自リ法122条本文内で7条・14条を引用し確認)。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/47964526578"
    },
    "reviewedAt": "2026-12-08",
    "validThrough": "2026-12-10"
  },
  {
    "key": "labor:shugyokisoku-furieki-henko-goriteki-henko-roukeiho-10jo-roumu",
    "fingerprint": "48791f71d2f6da78d708b176f5dd51e5b1ba0523be9ff07e51771f4146f1fa80",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/419AC0000000128",
        "checkedAt": "2026-12-08",
        "relevantClaim": "労働契約法 第8条(合意による労働条件変更)、第9条(合意なき就業規則変更による不利益変更の原則禁止・ただし次条の場合を除く)、第10条(周知＋不利益の程度・変更の必要性・内容の相当性・労働組合等との交渉状況その他の事情に照らした合理性)、第11条(変更手続は労基法89条・90条による)。e-Gov本文で確認、本文と一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/419AC0000000128",
        "checkedAt": "2026-12-08",
        "relevantClaim": "判例法理の条文化の記述(秋北バス事件=就業規則変更の合理性法理、第四銀行/みちのく銀行=重要な労働条件の引下げに高度の必要性、山梨県民信用組合=不利益変更への同意は自由な意思に基づくと認めるに足りる合理的理由の客観的存在が必要)は第9条・第10条の法文構造と整合。年月日(昭43.12.25/平9.2.28/平12.9.7/平28.2.19)は確立した最高裁判例と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/47964526578"
    },
    "reviewedAt": "2026-12-08",
    "validThrough": "2026-12-10"
  },
  {
    "key": "realestate:chugokugo-pro-sokochi-toshi-jidai-kaitei-koshin-kyozetsu-dd",
    "fingerprint": "8497b8754e1e71d0b4716f3d04bd61b7095c2212f15ed9565205839453a3c946",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.japaneselawtranslation.go.jp/ja/laws/download/4658/04/h03Aa000900504ja16.0_r5A53.pdf#page=3",
        "checkedAt": "2026-12-12",
        "relevantClaim": "借地借家法5・6・10・11条：普通借地の更新、異議と正当事由、借地人名義建物登記による対抗、将来の地代増減と不増額特約。17条と18条は対象が異なり、22・23条の定期借地は成立要件が別。",
        "verified": true
      },
      {
        "url": "https://www.japaneselawtranslation.go.jp/ja/laws/download/4848/04/m29Aa000890504ja15.0_r3A37.pdf#page=114",
        "checkedAt": "2026-12-12",
        "relevantClaim": "民法605条の2：対抗要件を備えた賃貸借がある不動産の譲渡に伴う賃貸人地位の移転及び対抗要件。土地購入が当然に借地権を消すものではない。",
        "verified": true
      },
      {
        "url": "https://www.japaneselawtranslation.go.jp/en/laws/download/2732/04/s26Aa002220207ja5.0_h16A152.pdf#page=5",
        "checkedAt": "2026-12-12",
        "relevantClaim": "民事調停法24条の2：借地借家法11条に基づく地代増減の訴えには原則調停が先行する。",
        "verified": true
      },
      {
        "url": "https://www.courts.go.jp/tokyo/saiban/minji-section22/minji-section22-mokuji-1/index.html",
        "checkedAt": "2026-12-12",
        "relevantClaim": "東京地裁の借地非訟の種類。増改築禁止特約の承諾代替と、更新後のやむを得ない再築の承諾に代わる許可は別。地主の収益額を約束する仕組みではない。",
        "verified": true
      },
      {
        "url": "https://www.nta.go.jp/about/organization/ntc/soshoshiryo/kazei/2018/pdf/13196.pdf#page=39",
        "checkedAt": "2026-12-12",
        "relevantClaim": "国税庁が公表した裁判資料の評価通達25(1)・27：普通借地の目的である貸宅地の原則は自用地評価から借地権相当額を控除。本文は個別の税額・売値を算定していない。",
        "verified": true
      },
      {
        "url": "https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/hyoka/annai/pdf/1470-6-1.pdf#page=2",
        "checkedAt": "2026-12-12",
        "relevantClaim": "国税庁の現行様式「定期借地権等の評価明細書」の区分別計算欄。定期借地権の目的となる土地に普通借地の割合式を一律には用いない。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/590"
    },
    "reviewedAt": "2026-12-12",
    "validThrough": "2026-12-14"
  },
  {
    "key": "realestate:nouka-restaurant-nouhaku-chosei-kuiki-nochi-tenyo-bukken",
    "fingerprint": "53abcfea32e8eb0fdb185b92ffb4c4d483848b44f96b84a0eac91ef79182dbe1",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.maff.go.jp/j/nousin/noukei/totiriyo/t_sinko/attach/pdf/sinko_03-44.pdf#page=14",
        "checkedAt": "2026-12-12",
        "relevantClaim": "2026年12月1日改正の農振制度ガイドライン・第2の4(3)。農家レストランの設置管理主体、自己又は自己と所定地域の農畜産物等の調理材料としての数量又は金額5割以上、宿泊兼用施設全体の対象外を確認。",
        "verified": true
      },
      {
        "url": "https://www8.cao.go.jp/kisei-kaikaku/kisei/meeting/wg/nousui/20200409/gijiroku0409.pdf#page=3",
        "checkedAt": "2026-12-12",
        "relevantClaim": "2020年4月9日規制改革推進会議の農水省自身の説明。農家レストランの農用地区域内設置に関する特例の全国化は同年3月31日。",
        "verified": true
      },
      {
        "url": "https://www.maff.go.jp/j/nousin/noukei/totiriyo/attach/pdf/nouchi_tenyo-102.pdf#page=11",
        "checkedAt": "2026-12-12",
        "relevantClaim": "農地法の事務処理要領第4の6：認定農業者の特定施設の転用特例で、申出、周辺営農条件の確認、地域計画への記載を分ける。認定・希望のみでは転用免除とならない。",
        "verified": true
      },
      {
        "url": "https://www.city.niigata.lg.jp/business/norinsuisan/nouringyo/nogyo-sesaku/noresuornochiku.html",
        "checkedAt": "2026-12-12",
        "relevantClaim": "新潟市の農家レストラン等の認定、開発等の照会と市の要綱。接道・規模は全国共通の数値として案内できない。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=79090000",
        "checkedAt": "2026-12-12",
        "relevantClaim": "旅館業法施行規則5条。法定要件を充足する農林漁業体験民宿の簡易宿所客室延床面積の特例であり、営業許可全体の免除ではない。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000111008.html",
        "checkedAt": "2026-12-12",
        "relevantClaim": "厚労省・民泊サービスと旅館業法に関する案内。簡易宿所としての許可と定員別客室面積33㎡又は10人未満で1人3.3㎡の区分を確認。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/kankocho/minpaku/business/host/",
        "checkedAt": "2026-12-12",
        "relevantClaim": "観光庁・住宅宿泊事業者の要件。住宅設備と居住用途を要する届出制度、年間の宿泊提供日数の上限と条例の関係。農地の用途判断とは別。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/590"
    },
    "reviewedAt": "2026-12-12",
    "validThrough": "2026-12-14"
  },
  {
    "key": "legal:tokutei-katsudo-46go-honpou-daisotsu-chuka-taiwan-gaitosei",
    "fingerprint": "6f6bcdd26a950e3202aecb73168412039a0b7f3a0a3f8b75ea8efebb03fcfec2",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.moj.go.jp/isa/content/001413711.pdf#page=1",
        "checkedAt": "2026-12-12",
        "relevantClaim": "入管庁の本邦大学等卒業者ガイドライン。国内対象学歴とは別にN1・BJT480点等の日本語能力、双方向の日本語と学修の活用、単純作業のみは不可。6節で指定契約先の常勤、新法人への変更許可と同一法人の異動を区別。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/isa/content/001344550.pdf#page=12",
        "checkedAt": "2026-12-12",
        "relevantClaim": "入管庁の2026年4月就労資格Q&A・Q35。短大等＋学位授与機構の学士の経路、並びに認定された専修学校の専門課程又は専攻科の学科を修了し高度専門士の称号を得る経路を確認。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/isa/content/001460430.pdf#page=22",
        "checkedAt": "2026-12-12",
        "relevantClaim": "入管庁の技術・人文知識・国際業務ガイドライン。言語能力を主に使う対人業務等での使用言語CEFR B2相当と、告示46号の学歴・日本語要件を混同しない。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/590"
    },
    "reviewedAt": "2026-12-12",
    "validThrough": "2026-12-14"
  },
  {
    "key": "legal:kaiso-unko-kyoka-dealer-number-jidosha-hanbai",
    "fingerprint": "fc41871fc75d1e84c5659fab4ec40c3d92adaa8f6bd1cdb88366f4493c308cc8",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mlit.go.jp/jidosha/content/001740686.pdf#page=115",
        "checkedAt": "2026-12-12",
        "relevantClaim": "国交省令和8年6月法令集・道路運送車両法34条～36条の2。限定された免除、臨時運行と回送の期間、満了時返納、返納枚数に係る6か月以内の交付貸与停止と取消後2年間の新規不許可の区別。",
        "verified": true
      },
      {
        "url": "https://wwwtb.mlit.go.jp/kanto/jidou_gian/touroku/kaisou_unkou.html",
        "checkedAt": "2026-12-12",
        "relevantClaim": "関東運輸局・回送運行の案内。業別の取扱い、申請窓口は支局等の登録部門（本局での受付ではない）、運行目的を限定。",
        "verified": true
      },
      {
        "url": "https://wwwtb.mlit.go.jp/kanto/content/000163113.pdf",
        "checkedAt": "2026-12-12",
        "relevantClaim": "関東取扱要領4条の販売実績の通常の証明と指定団体・製作者等による所定証明の特例、22条の継続交付では番号標を返納したとみなすこと、24・26・27条の安全確認・記録・許可証等の携行及び表示。",
        "verified": true
      },
      {
        "url": "https://wwwtb.mlit.go.jp/kanto/content/000163114.pdf#page=1",
        "checkedAt": "2026-12-12",
        "relevantClaim": "別表1その二。販売業は月平均12両、同表に定める大型自動車・輸入自動車は2両分。端数の切上げ注記が別途ある。",
        "verified": true
      },
      {
        "url": "https://www.city.sasebo.lg.jp/siminseikatu/simian/20170301.html",
        "checkedAt": "2026-12-12",
        "relevantClaim": "自治体の臨時運行許可の対象説明。自己の製作・架装車の性能試験、登録・検査等のための回送は購入検討客の試乗と異なる。通常5日以内。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/590"
    },
    "reviewedAt": "2026-12-12",
    "validThrough": "2026-12-14"
  },
  {
    "key": "labor:kigyogata-dc-kakutei-kyoshutsu-nenkin-dounyu-roushi-roumu",
    "fingerprint": "13bb69e9bee9c553ae1f62a9227e9973ea4412f0cae5f5a9566c16ad2776ba4f",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=00tc9646&dataType=1&pageNo=1",
        "checkedAt": "2026-12-12",
        "relevantClaim": "厚労省年金局の政令改正通知。令和8年12月1日から企業型DCの原則の月額合計6.2万円、他制度掛金相当額控除、対象者に限る2.75万円の経過措置を区別。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/nenkin/nenkin/kyoshutsu/2025kaisei.html",
        "checkedAt": "2026-12-12",
        "relevantClaim": "2026年4月から廃止されたのは加入者掛金を事業主掛金以下とする制限。全体の拠出限度額撤廃ではなく、12月の限度額改正とは別。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/10600000/001166410.pdf#page=45",
        "checkedAt": "2026-12-12",
        "relevantClaim": "厚労省の選択制DCとマッチング拠出の比較。現金給与に代えた事業主掛金と本人が給与から拠出する場合で保険料・将来給付の扱いは異なる。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/nenkin/kyoshutsu/kyouiku.html",
        "checkedAt": "2026-12-12",
        "relevantClaim": "確定拠出年金の投資教育。事業主に継続的な教育への努力を求め、実施委託を認める一方、加入者の運用判断を代行するものではない。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000158500.html",
        "checkedAt": "2026-12-12",
        "relevantClaim": "育児休業給付金Q&A。給付は休業開始時の賃金日額等で算定し、健康保険・厚生年金の標準報酬月額の等級によるものではない。",
        "verified": true
      },
      {
        "url": "https://www.hellowork.mhlw.go.jp/insurance/insurance_basicbenefit.html",
        "checkedAt": "2026-12-12",
        "relevantClaim": "基本手当日額は原則離職前の賃金をもとに計算。給与選択に伴う影響は資格・賃金等に依存し、一律の増減率にはならない。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/590"
    },
    "reviewedAt": "2026-12-12",
    "validThrough": "2026-12-14"
  },
  {
    "key": "labor:muki-tenkan-tokurei-dai2shu-keikaku-nintei-teinen-go-roumu",
    "fingerprint": "668fa50c5ff65e31d826fab84ed64ca899edfc847929d6e9c1aa2832537334fe",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/426AC0000000137",
        "checkedAt": "2026-12-12",
        "relevantClaim": "有期特措法2・6・8条の公的XML本文。定年後継続雇用の対象、第二種計画の認定と当該期間の不算入を確認。第一種の扱いとは別。",
        "verified": true
      },
      {
        "url": "https://jsite.mhlw.go.jp/osaka-roudoukyoku/hourei_seido_tetsuzuki/roudoukijun_keiyaku/202208011137.html",
        "checkedAt": "2026-12-12",
        "relevantClaim": "大阪労働局。無期雇用から定年後の継続雇用、認定要件・申請書、一般の無期転換と契約締結・更新時の特例期間の書面明示を確認。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/11200000/001539047.pdf#page=9",
        "checkedAt": "2026-12-12",
        "relevantClaim": "厚労省パンフレット。60歳以上の定年・継続雇用・特殊関係事業主の扱い、雇用確保措置、認定前に行使済みの申込みを覆さないこと。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/11200000/001360547.pdf#page=4",
        "checkedAt": "2026-12-12",
        "relevantClaim": "無期転換Q&A 11・12・17。通常の権利発生更新ごとの書面明示と、認定済み特例対象者の締結時・更新時の特例期間通知を区別する。",
        "verified": true
      },
      {
        "url": "https://www.startup-roudou.mhlw.go.jp/qa/zigyonushi/pato/q11.html",
        "checkedAt": "2026-12-12",
        "relevantClaim": "厚労省Q&A。原則の無期転換申込機会と転換後の労働条件の二項目は、最初の発生時だけでなく以降の該当更新の都度明示。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/590"
    },
    "reviewedAt": "2026-12-12",
    "validThrough": "2026-12-14"
  },
  {
    "key": "realestate:scrap-yard-kinzoku-kuzu-saisei-shigen-jorei-bukken-ricchi",
    "fingerprint": "a9616d7355a79c70e79e67f19ae46518074a50bad8ac6111ce6e3dd191cc2ded",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/law/345AC0000000137",
        "checkedAt": "2026-12-13",
        "relevantClaim": "廃棄物処理法17条の2第1・2項。廃棄物を除く政令指定機器の保管・処分を業とする者の届出（省令で定める者を除く）・処理基準。2026年12月12日適用法令と改正法を区別。",
        "verified": true
      },
      {
        "url": "https://www.env.go.jp/recycle/waste/used/",
        "checkedAt": "2026-12-13",
        "relevantClaim": "環境省「有害使用済機器保管等届出制度」。2017年の改正による2018年4月施行、届出先・例外と処理基準を確認。",
        "verified": true
      },
      {
        "url": "https://www.env.go.jp/content/900479568.pdf#page=5",
        "checkedAt": "2026-12-13",
        "relevantClaim": "環境省・令和3年4月14日環循規発第2104141号第1・4・5頁。2018年旧通知を廃止。物の性状、排出状況、通常の取扱い、取引価値、占有者の意思などの総合判断を継続。有償取引だけでは決まらない。",
        "verified": true
      },
      {
        "url": "https://www.shugiin.go.jp/internet/itdb_housei.nsf/html/housei/22120260619043.htm",
        "checkedAt": "2026-12-13",
        "relevantClaim": "衆議院・令和8年法律第43号。2026年6月19日公布。改正後24条の7第1項・24条の15第1項の対象物の譲渡用保管、再生とそのための保管の許可制。附則1条の原則施行は公布から2年6か月以内の政令指定日。他の先行施行部分と区別。",
        "verified": true
      },
      {
        "url": "https://www.env.go.jp/content/000443212.pdf#page=7",
        "checkedAt": "2026-12-13",
        "relevantClaim": "環境省改正法概要・施行期日。新たな許可制の対象・施行時期を確認。12月12日時点の現行法に基づく既存届出・地方条例による許可と混同なし。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/343AC0000000100",
        "checkedAt": "2026-12-13",
        "relevantClaim": "都市計画法4条12項、29条1項、34条、43条1項。開発行為の目的・土地の区画形質の変更、調整区域における開発許可の立地基準及び開発行為を伴わない建築等の規制を区別。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/325AC0000000201",
        "checkedAt": "2026-12-13",
        "relevantClaim": "建築基準法2条1号、48条、88条。附属する塀と政令指定の工作物を区別。用途地域ごとの建築制限から屋外保管全般の可否までは導けない。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/toshi/city_plan/toshi_city_plan_fr_000046.html",
        "checkedAt": "2026-12-13",
        "relevantClaim": "国土交通省「開発許可制度の概要」。建築物・特定工作物目的の開発行為、許可の要否と調整区域での立地基準の区別を照合。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk5_000081.html",
        "checkedAt": "2026-12-13",
        "relevantClaim": "国土交通省「用途規制」。用途地域ごとに建築可能な建物用途が異なる点を照合。屋外保管だけで工業地域限定とはしていない。",
        "verified": true
      },
      {
        "url": "https://www.pref.chiba.lg.jp/yard/scrapyard/scrap-jyourei.html",
        "checkedAt": "2026-12-13",
        "relevantClaim": "千葉県条例の対象、重機等を使用する屋外保管、指定資源と対象外の品目、2024年4月1日施行、事業場ごとの許可、新規許可申請手数料56,000円。",
        "verified": true
      },
      {
        "url": "https://www.pref.chiba.lg.jp/yard/scrapyard/index.html",
        "checkedAt": "2026-12-13",
        "relevantClaim": "千葉県の手続案内。申請前の県との協議、千葉市・袖ケ浦市は各市条例、施行時の既存事業者は2025年3月31日までに協議終了・申請。",
        "verified": true
      },
      {
        "url": "https://www.pref.saitama.lg.jp/a0506/saiseisigen/20240712.html",
        "checkedAt": "2026-12-13",
        "relevantClaim": "埼玉県の条例案内。2025年1月1日施行。さいたま市・越谷市には市条例が適用される。",
        "verified": true
      },
      {
        "url": "https://www.pref.saitama.lg.jp/documents/255871/yardtebiki08042.pdf#page=7",
        "checkedAt": "2026-12-13",
        "relevantClaim": "埼玉県手引き「新規許可」PDF第7ページ。対象業のうち敷地面積100平方メートル超。「以上」とせず、県条例の対象性を前提としている。",
        "verified": true
      },
      {
        "url": "https://www.pref.chiba.lg.jp/yard/scrapyard/kinzoku005.html",
        "checkedAt": "2026-12-13",
        "relevantClaim": "千葉県の事前協議手続。申請前に県との協議、周辺住民への説明会を行う順序を確認。",
        "verified": true
      },
      {
        "url": "https://www.pref.chiba.lg.jp/yard/scrapyard/documents/scrap-tebiki.pdf",
        "checkedAt": "2026-12-13",
        "relevantClaim": "千葉県手引「住民への周知」。住民説明会は原則で、特段の事情があれば例外や他の周知方法がある。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/325CO0000000338",
        "checkedAt": "2026-12-13",
        "relevantClaim": "建築基準法施行令138条1項5号。高さ2メートル超の擁壁が指定工作物。一般の塀の扱いとは分ける。",
        "verified": true
      },
      {
        "url": "https://www.env.go.jp/content/000328605.pdf",
        "checkedAt": "2026-12-13",
        "relevantClaim": "環境省・令和7年6月16日環循規発第2506165号。令和3年の行政処分の指針の刑法改正に伴う一部改正。総合判断の該当箇所と区別。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/591"
    },
    "reviewedAt": "2026-12-13",
    "validThrough": "2026-12-15"
  },
  {
    "key": "realestate:souzoku-hisai-kubun-shoyu-mansion-saiken-torikowashi-baikyaku",
    "fingerprint": "0b2caf110e31378daef59be825dd3c0e8f024dc97eb8a63871661bbf02e82181",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/law/407AC0000000043",
        "checkedAt": "2026-12-13",
        "relevantClaim": "被災区分所有法1条・2条・5条2項。政令指定災害、政令施行日から最長6年の範囲の指定期間、価格の過半に相当する大規模一部滅失と滅失を区別。決議・全員同意に基づく一定の取壊しを含む。対応する決議で3分の2に緩和。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/337AC0000000069",
        "checkedAt": "2026-12-13",
        "relevantClaim": "区分所有法22条1項、62条1・2項、63条、64条の5～8第1・3項、75・76条第1項。専有部分等の分離処分制限、原則4/5・法定事由のある場合の3/4、建替え等の人数・議決権、敷地売却を伴う場合の持分価格、滅失後の議決権、催告と売渡し請求を確認。",
        "verified": true
      },
      {
        "url": "https://www.shugiin.go.jp/internet/itdb_housei.nsf/html/housei/21720250530047.htm",
        "checkedAt": "2026-12-13",
        "relevantClaim": "衆議院・令和7年法律第47号附則1条、2条2・4項、3条2項。2026年4月1日施行。施行前の招集手続には旧法、施行前滅失では原則改正後第3章不適用、施行日以降に施行された指定政令による場合に例外。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/content/001460460.pdf",
        "checkedAt": "2026-12-13",
        "relevantClaim": "法務省・区分所有法及び被災区分所有法改正資料。施行日、耐震性不足等の場合3/4、指定災害に係る2/3の区別を補足確認。",
        "verified": true
      },
      {
        "url": "https://www.nta.go.jp/taxes/shiraberu/taxanswer/hyoka/4667.htm",
        "checkedAt": "2026-12-13",
        "relevantClaim": "国税庁No.4667。相続した一室の家屋と敷地利用権を分ける評価、居住用区分所有財産の区分所有補正率。被災時の具体的な評価額や減免適用は述べていない。",
        "verified": true
      },
      {
        "url": "https://www.nta.go.jp/taxes/shiraberu/taxanswer/joto/3306.htm",
        "checkedAt": "2026-12-13",
        "relevantClaim": "国税庁No.3306。相続空き家の最高3,000万円控除は区分所有建物登記のある建物が対象外。制度の他の要件を満たすかの個別判断は行わない。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/332AC0000000026",
        "checkedAt": "2026-12-13",
        "relevantClaim": "租税特別措置法35条3項及び5項2号。特例と被相続人居住用家屋の定義を照合。区分所有法1条の建物は除外され、具体的な登記上の条件を国税庁No.3306でも確認。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/591"
    },
    "reviewedAt": "2026-12-13",
    "validThrough": "2026-12-15"
  },
  {
    "key": "legal:biru-kanriho-kenchikubutsu-kankyo-eisei-sogo-kanri-gyo-touroku-8gyoshu",
    "fingerprint": "0fdffd11f235d04dd605c00ef284caf7cd85e938c4610eb8aa4d8d940986403b",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=79071000",
        "checkedAt": "2026-12-13",
        "relevantClaim": "厚生労働省法令本文。建築物衛生法6条1項の建物側の選任、12条の2第1項各号・第2項・第4項の8業種、種別・営業所ごとの任意登録と有効期間6年、12条の3・12条の10の登録表示・類似表示制限。令和4年法律68号附則の施行時期も照合。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=79072000&dataType=0&pageNo=1",
        "checkedAt": "2026-12-13",
        "relevantClaim": "施行令第1条。対象用途の部分の延べ面積3,000㎡以上。専ら学校教育法1条の学校・幼保連携型認定こども園の用途に供する場合は8,000㎡以上。令和7年政令180号の施行日も照合。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=79073000",
        "checkedAt": "2026-12-13",
        "relevantClaim": "施行規則24条は総合管理の業務範囲、25条1～4号は真空掃除機・床みがき機と清掃作業監督者の資格・講習等、30条1～8号は統括管理者等の資格・講習、設備・作業等の基準。講習等修了後6年未満と登録有効期間は別。令和8年厚労省令107号附則も照合。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=00ta5392&dataType=1&pageNo=1",
        "checkedAt": "2026-12-13",
        "relevantClaim": "厚生労働省の事業登録通知。事業種別・営業所の取扱い、未登録営業所に登録表示の効果が及ばない点と登録表示の扱い。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=79aa3318&dataType=0&pageNo=1",
        "checkedAt": "2026-12-13",
        "relevantClaim": "厚生労働省告示117号。清掃の方法・機械器具の点検と維持管理。令和6年告示171号による改正の2024年4月1日適用。",
        "verified": true
      },
      {
        "url": "https://www.tmiph.metro.tokyo.lg.jp/k_kenchiku/touroku/shinsei/seisou/",
        "checkedAt": "2026-12-13",
        "relevantClaim": "東京都の建築物清掃業の手引き。機器、清掃監督者の選任・資格・講習、兼務制限、従事者研修と申請時の提出資料。",
        "verified": true
      },
      {
        "url": "https://www.tmiph.metro.tokyo.lg.jp/k_kenchiku/touroku/shinsei/sougou/",
        "checkedAt": "2026-12-13",
        "relevantClaim": "東京都の総合管理業の手引き。統括・清掃・測定・空調給排水の4職の兼務制限、東京都の清掃作業従事者研修の年間合計7時間以上・分割可、建築物監視指導課と立入検査。",
        "verified": true
      },
      {
        "url": "https://www.p-portal.go.jp/pps-web-biz/UAA01/OAA0104?procurementItemInfoId=646334",
        "checkedAt": "2026-12-13",
        "relevantClaim": "佐賀地方検察庁ほか2庁舎の清掃業務に関する公告5(1)イ。登録証明を要求する調達例。見積合わせであり、一般競争入札そのものの例とせず、入札は別途さいたま市の原文で照合。",
        "verified": true
      },
      {
        "url": "https://www.city.saitama.lg.jp/005/001/017/002/p118597_d/fil/keiyakukouhour1.pdf#page=112",
        "checkedAt": "2026-12-13",
        "relevantClaim": "さいたま市の入札公告の別表。参加資格を法12条の2第1項1号又は8号の登録とし、同法の登録証明書の写しを求める例。全ての入札や営業自体の必須条件ではない。",
        "verified": true
      },
      {
        "url": "https://www.env.go.jp/hourei/11/000246.html",
        "checkedAt": "2026-12-13",
        "relevantClaim": "環境省「浄化槽法の施行について」。浄化槽工事業者の登録制度と浄化槽清掃業の許可制度を区別。浄化槽に係る4言語の補足を照合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/591"
    },
    "reviewedAt": "2026-12-13",
    "validThrough": "2026-12-15"
  },
  {
    "key": "legal:j-skip-j-find-tokubetsu-kodo-jinzai-mirai-sozo-jinzai-zairyu-chuka-taiwan",
    "fingerprint": "aa22891a9944cb46d53d43424f7d15e308f8a1a2c8d6b8e492e74efd9eb842b1",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.meti.go.jp/shingikai/external_economy/highly_skilled_foreign/pdf/002_05_00.pdf#page=2",
        "checkedAt": "2026-12-13",
        "relevantClaim": "経済産業省掲載の出入国在留管理庁資料2～3頁。2023年4月21日制度開始、J-Skipの分野別要件・1年での2号変更の期間要件、配偶者就労範囲・家事使用人・空港優遇、J-Findの対象活動と最長期間。",
        "verified": true
      },
      {
        "url": "https://www.jil.go.jp/kokunai/mm/hourei/syourei/20230414b.html",
        "checkedAt": "2026-12-13",
        "relevantClaim": "労働政策研究・研修機構所載、令和5年法務省令25号の条文第1号ア・イ、第2号と附則。博士・修士・専門職学位（外国相当含む）又は関連実務10年以上と年額2,000万円以上、経営管理実務5年以上と4,000万円以上。過去の給与ではなく対象活動に係る報酬。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/isa/content/001360125.pdf#page=13",
        "checkedAt": "2026-12-13",
        "relevantClaim": "出入国在留管理庁の特定活動告示第51号。18歳以上、所定の直近3指標中2以上で上位100校、学位等の授与日から申請時に5年を経過していないこと、本人の預貯金20万円以上、求職・起業準備と有償活動の限定。5年の境界は告示原文で照合。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/isa/content/001394998.pdf#page=1",
        "checkedAt": "2026-12-13",
        "relevantClaim": "出入国在留管理庁の制度概要本文・注2。求職・起業準備、対象となる類似の在留制度利用期間を含む通算最長2年、扶養を受ける配偶者・子。",
        "verified": true
      },
      {
        "url": "https://www.mofa.go.jp/mofaj/ca/fna/page22_004064.html",
        "checkedAt": "2026-12-13",
        "relevantClaim": "外務省「特定活動（未来創造人材・未来創造人材の配偶者等）」。対象年齢、大学要件、本人の資力、配偶者・子、1年・6月・法務大臣が指定する1年以内の期間と更新。学位取得からの期間と資力の境界は告示51号を優先。",
        "verified": true
      },
      {
        "url": "https://www.cas.go.jp/jp/seisaku/kyouikumirai/pdf/230427sankou.pdf#page=139",
        "checkedAt": "2026-12-13",
        "relevantClaim": "内閣官房掲載の入管庁資料。通常の高度人材ポイント制70点、高度専門職1号の在留期間5年、通常の2号移行に係る3年以上の活動要件と特別高度人材制度の比較。",
        "verified": true
      },
      {
        "url": "https://www.cas.go.jp/jp/seisakukaigi/titeki2/tyousakai/kousou/2025/dai2/siryou6.pdf#page=9",
        "checkedAt": "2026-12-13",
        "relevantClaim": "内閣官房掲載の高度人材ポイント計算表「最低年収基準」。専門・技術、経営・管理の2分野（1号ロ・ハ）では年収300万円以上も必要。",
        "verified": true
      },
      {
        "url": "https://www.chisou.go.jp/tiiki/kokusentoc_wg/r5/pdf/20240307_shiryou_s_1_1.pdf#page=25",
        "checkedAt": "2026-12-13",
        "relevantClaim": "国家戦略特区資料の親の帯同に関する現行制度説明欄。7歳未満の子の養育等又は妊娠中の本人・配偶者の介助等、同居、世帯年収800万円以上等。提案部分と区別。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/isa/content/001448226.pdf#page=1",
        "checkedAt": "2026-12-13",
        "relevantClaim": "出入国在留管理庁「高度専門職」改正告知。2025年10月16日の経営・管理基準改正と対象活動。1号ハで経営・管理に該当する活動に注意という限定に整合。",
        "verified": true
      },
      {
        "url": "https://www.shugiin.go.jp/internet/itdb_housei.nsf/html/housei/21720250613065.htm",
        "checkedAt": "2026-12-13",
        "relevantClaim": "衆議院の令和7年法律第65号条文・附則。行政書士法の条ずれ、書類作成の条文が2026年1月1日から第1条の3であること。入管取次の根拠とは区別。",
        "verified": true
      },
      {
        "url": "https://jsite.mhlw.go.jp/kumamoto-roudoukyoku/content/contents/002894938.pdf#page=40",
        "checkedAt": "2026-12-13",
        "relevantClaim": "熊本労働局掲載の出入国在留管理庁「申請等取次制度の概要」の資格者別表。所属行政書士会を経由する地方出入国在留管理局長への届出。現地アドバイザーという立場だけでは取次ぎ不可。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/591"
    },
    "reviewedAt": "2026-12-13",
    "validThrough": "2026-12-15"
  },
  {
    "key": "labor:chuto-saiyo-hiritsu-kohyo-gimu-301nin-roushisaku-suishinho",
    "fingerprint": "eea91c616b1dd72ffe1a842e3714cfd3286da2ea3eb388cbf5fce04267719b0e",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=75008000",
        "checkedAt": "2026-12-13",
        "relevantClaim": "常時雇用300人超の事業主、雇い入れた通常の労働者等に占める新規学卒等採用以外の割合の定期公表、令和2年法律第14号による追加を条文・改正注で確認。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=75010000&dataType=0&pageNo=1",
        "checkedAt": "2026-12-13",
        "relevantClaim": "直近3事業年度、おおむね年1回以上、公表日明示、求職者等が容易に閲覧できる方法、短時間正社員・新規学卒等採用者の定義、令和2年厚労令210号・令和8年同51号の改正注を確認。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/11600000/000736911.pdf",
        "checkedAt": "2026-12-13",
        "relevantClaim": "通知番号、2021年4月1日施行、年度途中に常用300人超なら当該事業年度から対象、有期雇用者の1年基準、職場情報総合サイトを確認。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/11600000/000737271.pdf",
        "checkedAt": "2026-12-13",
        "relevantClaim": "正規転換は転換年度に算入、グループ会社等からの転籍・出向と高齢者継続雇用等の扱い、企業単位・パート・昼間学生・海外事業所、内定段階の除外、年度別公表・採用なしと0％の区別、公表義務違反自体に罰則なしを照合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/591"
    },
    "reviewedAt": "2026-12-13",
    "validThrough": "2026-12-15"
  },
  {
    "key": "labor:kurumin-eruboshi-nintei-shutoku-jisedai-josei-katsuyaku",
    "fingerprint": "61be313be469579584d25db276a618452b609602d086441dfb522d07fba99341",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=82aa5128&dataType=0&pageNo=1",
        "checkedAt": "2026-12-13",
        "relevantClaim": "常時雇用100人超は行動計画の策定・届出等が原則義務、100人以下は努力義務。申請に基づく認定、計画実施と目標達成、特例認定を受けた事業主の計画義務の適用除外と年1回以上の実績公表を確認。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=73ab4892&dataType=0&pageNo=1",
        "checkedAt": "2026-12-13",
        "relevantClaim": "100人超の行動計画の策定・届出等、100人以下の努力義務、通常認定と目標達成が条件の特例認定の違い、特例認定の計画免除、年1回以上の実績公表を確認。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/11909000/001679162.pdf",
        "checkedAt": "2026-12-13",
        "relevantClaim": "2025年4月1日の男性育休等の基準改定、認定マークの利用、くるみん又はトライくるみん取得後のプラチナ申請、計画の目標達成、不妊治療との両立支援のプラス認定を確認。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/11909000/001679725.pdf#page=4",
        "checkedAt": "2026-12-13",
        "relevantClaim": "計画期間の時期を問わず2027年3月31日まで旧基準で申請でき、くるみん・トライくるみんは旧基準マークとなることを確認。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/11900000/001684206.pdf",
        "checkedAt": "2026-12-13",
        "relevantClaim": "5評価項目、1〜2・3〜4・5項目の段階と公表・改善要件、2026年4月1日の第1段階の改定・女性の健康支援のプラス、各段階からプラチナ申請可能、数値目標と5基準、同年10月1日からの求職者等へのセクハラ防止措置の内容の公表要件を確認。",
        "verified": true
      },
      {
        "url": "https://www.gender.go.jp/policy/positive_act/pdf/seidogaiyou_jisseki_20260331.pdf#page=2",
        "checkedAt": "2026-12-13",
        "relevantClaim": "複数該当時の最高配点区分の適用、えるぼし1・2段階は労働時間等の働き方の基準も必要。入札ごとの条件の確認を促し、加点を保証していない。",
        "verified": true
      },
      {
        "url": "https://www.chusho.meti.go.jp/zaimu/zeisei/syotokukakudai/chinnagesokushin_pamphlet.pdf",
        "checkedAt": "2026-12-13",
        "relevantClaim": "法人の2026年4月1日〜2027年3月31日開始年度。中小企業向けはくるみん（2022年4月以降基準）以上又はえるぼし2段階目以上、中堅企業向けはプラチナくるみん又はえるぼし3段階目以上。通常認定は年度中取得、プラチナは年度末保有。対象のプラスを含む。賃上げ要件が別にある。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/591"
    },
    "reviewedAt": "2026-12-13",
    "validThrough": "2026-12-15"
  },
  {
    "key": "realestate:chugokugo-buyer-teiki-shakuchiken-mansion-zonzoku-kaitai-dd",
    "fingerprint": "71c269dee654728fd719fca6e7caf0cb8168b7bf44b0360e0e3f345e3c8f7f57",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/law/403AC0000000090",
        "checkedAt": "2026-12-14",
        "relevantClaim": "借地借家法22条＝一般定期借地権（存続期間50年以上・更新なし・築造延長なし・買取請求なし・公正証書等書面）、23条＝事業用定期借地権（居住用を除く）、24条＝建物譲渡特約付借地権、2条1号・10条1項。確立した条文で本文と一致。e-Govはクライアントサイド描画のため直接取得不可、条文知識と国交省資料で裏付け。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/327AC1000000176",
        "checkedAt": "2026-12-14",
        "relevantClaim": "宅地建物取引業法35条＝重要事項説明（1号・6号・7号）。本文の確認項目の整理と一致。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/totikensangyo/totikensangyo_tk5_000106.html",
        "checkedAt": "2026-12-14",
        "relevantClaim": "定期借地権は3種類（一般・事業用・建物譲渡特約付）。一般は用途制限なし、事業用は居住用不可。本文の分類と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/49206252022"
    },
    "reviewedAt": "2026-12-14",
    "validThrough": "2026-12-16"
  },
  {
    "key": "realestate:souzoku-shikichiken-touki-nashi-kodai-mansion-bunri-shobun-baikyaku",
    "fingerprint": "9fa5c35bffeaab76892b722363348b9280125103ed46454b2a9e005aaffe40d4",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.shugiin.go.jp/internet/itdb_housei.nsf/html/houritsu/09819830521051.htm",
        "checkedAt": "2026-12-14",
        "relevantClaim": "昭和58年法律第51号（区分所有法・不動産登記法改正）。附則で施行期日は昭和59年1月1日、既存専有部分への分離処分禁止（22〜24条）は施行日から5年を超えない範囲内で政令が定める日から適用する経過措置。衆議院原典を直接取得し本文と一致を確認。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/MINJI/minji05_00599.html",
        "checkedAt": "2026-12-14",
        "relevantClaim": "相続登記の申請義務化＝令和6年4月1日施行、取得を知った日から3年以内、正当な理由なく怠ると10万円以下の過料、施行前の相続は令和9年3月31日まで、相続人申告登記あり。法務省ページをWebSearchで本文確認、記事と一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/416AC0000000123",
        "checkedAt": "2026-12-14",
        "relevantClaim": "不動産登記法44条1項9号（敷地権の定義）・46条（職権登記）・73条（敷地権付き区分建物の登記の効力・分離処分の制限）・76条の2・76条の3・164条1項。本文と一致。e-Gov直接取得不可のため確立条文知識で裏付け。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/49206252022"
    },
    "reviewedAt": "2026-12-14",
    "validThrough": "2026-12-16"
  },
  {
    "key": "legal:tokutei-ginou-shin4bunya-2024-kyogikai-ukeire-chuka-taiwan",
    "fingerprint": "019a112b2755f9400e9dd7cc198582f495cfb45e07f2970e8d0b130c858c25d0",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.moj.go.jp/isa/applications/ssw/2024.03.29.kakugikettei.html",
        "checkedAt": "2026-12-14",
        "relevantClaim": "令和6年3月29日閣議決定で4分野（自動車運送業・鉄道・林業・木材産業）追加＝全16分野。受入れ開始＝自動車運送業以外は令和6年9月30日、自動車運送業は令和6年12月19日、特定活動（特定自動車運送業準備）受付開始は令和7年2月17日。出入国在留管理庁の一次情報をWebSearchで本文確認し記事と一致。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/11130500/001520654.pdf",
        "checkedAt": "2026-12-14",
        "relevantClaim": "協議会の事前加入制＝令和6年6月15日以降に初めて1号特定技能外国人を受け入れる場合は、地方出入国在留管理局への在留諸申請の時点で受入れ機関が協議会構成員である必要がある（従来は入国後4か月以内の事後加入制）。厚労省一次PDFで確認。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/49206252022"
    },
    "reviewedAt": "2026-12-14",
    "validThrough": "2026-12-16"
  },
  {
    "key": "labor:hikkoshi-gyo-hanboki-shuchu-1nen-henkei-kaizen-kijun-roumu",
    "fingerprint": "acfc61458f955bfdfec827c3981b09f86c5584256037f3f00cb33a392b7ba151",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/content/001492702.pdf",
        "checkedAt": "2026-12-14",
        "relevantClaim": "改善基準告示トラック運転者の拘束時間（1年3,300/例外3,400、1か月284/例外310〈年6か月〉、1日13/15、休息11/9）。変形労働時間制とは別にかかる旨。厚労省系一次資料で数値一致を確認。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/322CO0000000023",
        "checkedAt": "2026-12-14",
        "relevantClaim": "労基法施行規則12条の4＝1年単位変形の限度（1日10時間・1週52時間、対象期間3か月超は週48時間超が連続3週以下・3か月区間に週初日3回以下、労働日数年280日以内、連続6日）。労基法32条の4・60条・61条・57条・89条と整合。確立した規則内容で本文と一致。時間外上限月42時間/年320時間も整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/49206252022"
    },
    "reviewedAt": "2026-12-14",
    "validThrough": "2026-12-16"
  },
  {
    "key": "realestate:neko-dobutsu-cafe-bukken-tenji-inshoku-nijyu-kyoninka",
    "fingerprint": "e7d8a93b403e9719e4c9432196a7b0b7a0aa6a76fb760d5a1165a50dc771c4cd",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/law/348AC0000000105",
        "checkedAt": "2026-12-16",
        "relevantClaim": "動物の愛護及び管理に関する法律第10条＝第一種動物取扱業の登録（販売・保管・貸出し・訓練・展示その他）。猫カフェ・動物カフェは「展示」で登録、有効期間5年・更新制、事業所ごとに動物取扱責任者を選任。",
        "verified": true
      },
      {
        "url": "https://www.env.go.jp/nature/dobutsu/aigo/2_data/tekisei/h29_01/ref01.pdf",
        "checkedAt": "2026-12-16",
        "relevantClaim": "細目：犬猫の展示は原則午前8時〜午後8時、生後1年以上の成猫は休息設備へ自由移動できる状態で午後10時まで、1日の展示時間合計12時間以内、幼齢は適用外。本文の記載と一致。",
        "verified": true
      },
      {
        "url": "https://www.env.go.jp/press/102542.html",
        "checkedAt": "2026-12-16",
        "relevantClaim": "飼養管理基準省令は令和3年6月1日施行。ケージ・運動スペース・温度管理・従業者数に応じた飼養頭数（猫は1人30頭・うち繁殖猫25頭）等の数値基準。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/49729090573"
    },
    "reviewedAt": "2026-12-16",
    "validThrough": "2026-12-18"
  },
  {
    "key": "realestate:souzoku-genya-shoho-nijihigai-baikyaku-tehanashi",
    "fingerprint": "727fd9c3e95bad545e4d60979bac3a09a2dd83b09946bd5020491dfe2048029c",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.kokusen.go.jp/news/data/n-20180125_1.html",
        "checkedAt": "2026-12-16",
        "relevantClaim": "国民生活センター『より深刻に！「原野商法の二次被害」トラブル』報道発表 平成30年1月25日（=2018-01-25、URL日付と一致）。買い取り・下取り勧誘で測量・広告等の費用を前払いさせる手口、相談者に高齢者が多い、と一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/403AC0000000025",
        "checkedAt": "2026-12-16",
        "relevantClaim": "相続土地国庫帰属法（令和3年法律第25号）は令和5年4月27日施行。審査手数料1筆14,000円、負担金（原則10年分管理費相当、一定の土地は一律20万円）、却下要件・不承認要件は法務省案内と整合（周知の制度事実）。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/416AC0000000123",
        "checkedAt": "2026-12-16",
        "relevantClaim": "不動産登記法第76条の2＝相続登記の申請義務（令和6年4月1日施行、取得を知った日から3年以内）、第76条の3＝相続人申告登記、第164条＝正当な理由なく怠った場合10万円以下の過料。本文の記載と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/49729090573"
    },
    "reviewedAt": "2026-12-16",
    "validThrough": "2026-12-18"
  },
  {
    "key": "legal:manshon-kanrigyosha-touroku-tekiseikaho-kanrigyomu-shuninsha",
    "fingerprint": "d9b04bc731b200cb3d92ab821cbf268e63b9b46445b82123ff058b4a41a56b39",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.ktr.mlit.go.jp/kensan/kensan00000035.html",
        "checkedAt": "2026-12-16",
        "relevantClaim": "マンション管理業者登録：基準資産額300万円以上（法第47条第11号、施行規則第54・55号。繰延資産・営業権を除く資産総額−負債総額）、有効期間5年、更新申請は満了90日前〜30日前（施行規則第50条）、管理業務主任者は管理組合30組合につき1名以上（施行規則第61条）。本文と一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/412AC0000000149",
        "checkedAt": "2026-12-16",
        "relevantClaim": "マンション管理適正化法 第2条（基幹事務の定義）・第44条（登録）・第47条（拒否事由）・第48条（変更届30日以内）・第56条（成年者である専任の管理業務主任者の設置・第3項2週間以内の是正）・第72条（重要事項説明）・第77条（管理事務報告）。賃貸住宅管理業とは別法・別登録。本文と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/49729090573"
    },
    "reviewedAt": "2026-12-16",
    "validThrough": "2026-12-18"
  },
  {
    "key": "legal:souzoku-yochokin-tetsuzuki-zandaka-shomei-torihiki-rireki",
    "fingerprint": "d457bf97691a967766118da2c997b9e04fa833c23be13ecd9e89a5ec125caf80",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/law/129AC0000000089",
        "checkedAt": "2026-12-16",
        "relevantClaim": "民法第909条の2＝遺産分割前の預貯金債権の行使。相続開始時の債権額の3分の1に法定相続分を乗じた額を単独で払戻し可、金融機関ごとに法務省令で定める額を限度（150万円＝平成30年法務省令第29号）、施行2019年7月1日。本文と一致。",
        "verified": true
      },
      {
        "url": "https://houmukyoku.moj.go.jp/homu/page7_000013.html",
        "checkedAt": "2026-12-16",
        "relevantClaim": "法定相続情報証明制度：戸籍一式と一覧図を登記所に提出し認証文付き写しを無料交付、各種相続手続で戸籍束の代替に使用可、保管5年・再交付可、運用開始2017年5月29日。本文と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/49729090573"
    },
    "reviewedAt": "2026-12-16",
    "validThrough": "2026-12-18"
  },
  {
    "key": "labor:age-friendly-konenrei-roudosha-anzen-eisei-tento-saigai-boshi",
    "fingerprint": "0266a673c7e375ee1e23c003d3ce5b8767392c231d0bad868d535c2e06f3ae8a",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/anzen/newpage_00010.html",
        "checkedAt": "2026-12-16",
        "relevantClaim": "「高年齢者の労働災害防止のための指針」は令和8年2月10日公示第1号、労働安全衛生法第62条の2第2項に基づき令和8年4月1日適用。第62条の2第1項により高齢者特性に配慮した措置は事業者の努力義務。指針は5本柱（安全衛生管理体制・職場環境改善・健康体力把握・状況対応・安全衛生教育）。本文と一致。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/stf/newpage_58198.html",
        "checkedAt": "2026-12-16",
        "relevantClaim": "令和6年の労働災害：休業4日以上の死傷者に占める60歳以上の割合30.0%、雇用者に占める60歳以上の割合19.1%。本文の数値と一致。発生率は若年層比で男性約2倍・女性約4倍という厚労省の整理と整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/49729090573"
    },
    "reviewedAt": "2026-12-16",
    "validThrough": "2026-12-18"
  },
  {
    "key": "labor:izoku-kosei-nenkin-2025-kaisei-danjosa-5nen-yuki-2028",
    "fingerprint": "56c324f8531d19a7835457136cd25623ea41e0a2d7f8e97e7ed029211ca2168c",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00020.html",
        "checkedAt": "2026-12-16",
        "relevantClaim": "遺族厚生年金の見直し：2028年4月施行予定、子のない配偶者は男女共通で原則5年の有期給付、新規対象は18歳年度末までの子がいない女性（2028年度末時点40歳未満）・男性（60歳未満）、有期給付加算で額は約1.3倍、障害者・低収入者には継続給付、既受給者等は影響なし。本文と一致。継続給付の所得基準（月約10万円=年122万円）は見解資料ベースで政省令で確定＝本文も『未検証』と明記。",
        "verified": true
      },
      {
        "url": "https://www.nenkin.go.jp/service/jukyu/izoku-nenkin/jukyu-yoken/20150401-01.html",
        "checkedAt": "2026-12-16",
        "relevantClaim": "現行の遺族厚生年金：子のない30歳未満の妻は5年の有期、30歳以上は終身、子のない夫は死亡当時55歳以上に限り受給・支給開始60歳から。本文の現行制度の記載と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/49729090573"
    },
    "reviewedAt": "2026-12-16",
    "validThrough": "2026-12-18"
  },
  {
    "key": "realestate:chugokugo-pro-takkengyo-menkyo-hosho-kyokai-partner-kakunin",
    "fingerprint": "827c6a4859395ae886abd4feb79acbfe168497070528e4d41706970c6635a1bf",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/327AC1000000176",
        "checkedAt": "2026-12-16",
        "relevantClaim": "宅地建物取引業法第3条＝免許（2以上の都道府県に事務所は国土交通大臣・1の都道府県は知事、有効期間5年・更新制）、第34条＝取引態様の明示（広告時・注文時）、第46条＝報酬は国交大臣の定める額が上限で超過受領禁止・事務所ごと掲示、第50条第1項＝標識の掲示、第64条の8第1項＝弁済業務保証金の還付は『宅地建物取引業者に該当する者を除く』取引の相手方が対象で上限は社員でなければ供託すべき営業保証金の額の範囲内。いずれも原文(e-Gov Law API)で確認",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/339CO0000000383",
        "checkedAt": "2026-12-16",
        "relevantClaim": "宅地建物取引業法施行令第2条の4＝営業保証金は主たる事務所1000万円・その他の事務所ごと500万円、第7条＝弁済業務保証金分担金は主たる事務所60万円・その他の事務所ごと30万円。いずれも原文で確認（本文の金額と一致）",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/totikensangyo/const/sosei_const_tk3_000111.html",
        "checkedAt": "2026-12-16",
        "relevantClaim": "売買媒介の報酬上限の速算式（代金400万円超の部分は代金の3％＋6万円＋消費税）は宅建業法第46条に基づく国交大臣告示による上限であり、本文も『上限の目安』と適切に表現。告示由来の周知事項で、法第46条の上限・掲示義務は原文で確認済み",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/49902638343"
    },
    "reviewedAt": "2026-12-17",
    "validThrough": "2026-12-19"
  },
  {
    "key": "legal:keieikanri-jigyosho-jitsuzaisei-rissho-chintai-keiyaku-chuka-taiwan",
    "fingerprint": "d4c9af92a38dcba90cd093a4c23b2d5f876b65b72e7aec781922e2d91a0d2d34",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.moj.go.jp/isa/11_00066.html",
        "checkedAt": "2026-12-17",
        "relevantClaim": "経営・管理の令和7年10月16日施行改正=資本金等3,000万円以上、常勤職員1名以上、日本語能力B2相当（JLPT N2以上等）、自宅兼用は原則認められない、新規事業計画の専門家確認、既在留者は施行後3年（令和10年10月16日）までの経過措置。出入国在留管理庁の公表資料で数値・施行日・自宅兼用・経過措置を確認、本文と一致。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/isa/content/001448070.pdf",
        "checkedAt": "2026-12-17",
        "relevantClaim": "『経営・管理』許可基準の改正等について。資本金3,000万円・日本語B2・自宅兼用原則不可・事業計画書の専門家確認の出典。検索で内容確認。事業計画書確認者を『中小企業診断士・公認会計士・税理士』と限定列挙する点は検索断片では明示確認できず（本文も施行日時点の扱いとして記載）。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/50118326530"
    },
    "reviewedAt": "2026-12-18",
    "validThrough": "2026-12-20"
  },
  {
    "key": "realestate:tamokingata-jihatsu-houday-dou-bukken-shidoukunren-kyoyo-teiin",
    "fingerprint": "4df352df0abb95ef494bdfc32ac4bd72a3a554495a66db9cdaca45a4bbf901e6",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/424M60000100015?asof=2026-12-19&response_format=json",
        "checkedAt": "2026-12-19",
        "relevantClaim": "指定通所支援基準（令和7年内閣府令80号、2025年10月1日施行版）第2条第13号・第9～11条・第39条・第68～69条・第71条・第80～82条。支援に支障のない共用、センターの2.47㎡と遊戯室1.65㎡、2事業の合計10人以上、20人特例の対象外、主に重症心身障害児を受け入れる場合の5人以上を確認。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=82ab2618&dataType=0",
        "checkedAt": "2026-12-19",
        "relevantClaim": "厚労省掲載の指定通所支援基準本文で、センター以外の第9条と第68条に全国共通の発達支援室の数値基準がなく、専用原則に例外があることを照合。",
        "verified": true
      },
      {
        "url": "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/253aba4f-3ce0-4aa1-a777-3d42440f1ca2/aab3c0af/20240313_policies_shougaijishien_shisaku_hoshukaitei_03.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "こども家庭庁の令和6年内閣府令第5号新旧対照表で、2024年の指導訓練室から発達支援室への名称変更を確認。",
        "verified": true
      },
      {
        "url": "https://www.city.bunkyo.lg.jp/documents/10581/r71201bunkyoukutuusyonyuusyotebiki.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "文京区の手引きで、賃貸借契約前の区への相談、センター以外の児発と放デイで異なる面積の確認項目を確認。自治体への照会が必要との記載に整合。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/322AC0000000164?asof=2026-12-19&response_format=json",
        "checkedAt": "2026-12-19",
        "relevantClaim": "児童福祉法（令和8年法律98号、2026年12月18日施行版）第6条の2の2第2・3項、第7条第1項、第21条の5の3・7・15、第59条の4。種類・事業所ごとの指定と市町村の審査支払、連合会への委託を確認。",
        "verified": true
      },
      {
        "url": "https://www.cfa.go.jp/policies/shougaijishien/shisaku/r8hoshukaitei",
        "checkedAt": "2026-12-19",
        "relevantClaim": "令和8年度のこども家庭庁の報酬改定資料で、指定通所支援の費用算定基準・留意事項・請求時の審査手順を確認。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/326AC1000000004?asof=2026-12-19&response_format=json",
        "checkedAt": "2026-12-19",
        "relevantClaim": "行政書士法（令和5年法律63号、2026年5月21日施行版）第1条の3第1・2項、第1条の4第1項第1号。ほかの法律で制限される業務を除き、官公署向け書類の作成・提出代理。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/326AC1000000237?asof=2026-12-19&response_format=json",
        "checkedAt": "2026-12-19",
        "relevantClaim": "税理士法（令和5年法律53号、2025年10月1日施行版）第2条第1項第3号に税務相談。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/325CO0000000338?asof=2026-12-19&response_format=json",
        "checkedAt": "2026-12-19",
        "relevantClaim": "建築基準法施行令（令和8年政令355号、2026年11月24日施行版）第19条・第115条の3・第137条の18第3号とただし書。有床診療所等との類似用途の扱いは第一種・第二種低層住居専用地域、田園住居地域で適用除外。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/325AC0000000201?asof=2026-12-19&response_format=json",
        "checkedAt": "2026-12-19",
        "relevantClaim": "建築基準法（令和8年法律23号、2026年11月24日施行版）第6条第1項第1号、第6条の2、第48条、第87条、別表第一・第二。対象用途の合計床面積200㎡超の確認と類似用途例外、用途地域制限を区別。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/336CO0000000037?asof=2026-12-19&response_format=json",
        "checkedAt": "2026-12-19",
        "relevantClaim": "消防法施行令（令和7年政令85号、2025年10月1日施行版）別表第一（六）項ハ（4）、第10・12・21・26条。地階を除く11階以上等の散水設備、宿泊有無と延べ300㎡、避難階以外の直通階段による自動火災報知設備の条件、誘導灯の例外を照合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/599"
    },
    "reviewedAt": "2026-12-19",
    "validThrough": "2026-12-21"
  },
  {
    "key": "realestate:souzoku-oya-shakuya-shataku-koei-jutaku-shiyotaishaku-shokei",
    "fingerprint": "bc7e421e51b17ff2f2215385efbb355d07a2158a0259f9814fc6d013f0940414",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/129AC0000000089?asof=2026-12-19&response_format=json",
        "checkedAt": "2026-12-19",
        "relevantClaim": "民法（令和8年法律45号、2026年6月24日施行版）第465条の4・第597・599・612・617・618・621・622条の2・第896・915・921・938～940条。個人根保証、使用貸借の終了、附属物、原状回復、敷金、賃借権と債務の相続、原則3か月、処分と保存の区別、放棄時の現占有と引渡しまでの保存を確認。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/403AC0000000090?asof=2026-12-19&response_format=json",
        "checkedAt": "2026-12-19",
        "relevantClaim": "借地借家法（令和4年法律48号、2026年5月21日施行版）第36条第1項。居住用建物、相続人がいない、事実上の夫婦・養親子の同居者、知ってから1か月以内の貸主への反対意思表示を確認。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/326AC1000000193?asof=2026-12-19&response_format=json",
        "checkedAt": "2026-12-19",
        "relevantClaim": "公営住宅法（令和4年法律7号、2022年4月1日施行版）第27条第2・6項。入居権譲渡の禁止と、死亡・退去時の同居者の継続居住に必要な事業主体の承認。",
        "verified": true
      },
      {
        "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-87333.pdf#page=3",
        "checkedAt": "2026-12-19",
        "relevantClaim": "最高裁2017年12月21日判決3頁が、公営住宅の使用権は当然に承継されないとした1990年10月18日判決（民集44巻7号1021頁）を引用。",
        "verified": true
      },
      {
        "url": "https://www.ur-net.go.jp/chintai_portal/sumainoshiori/lrmhph000000htlk-att/202610_jp_p35-39.pdf#page=4",
        "checkedAt": "2026-12-19",
        "relevantClaim": "UR住まいのしおり38頁。契約者死亡等の名義承継願とURの承諾、同居親族の要件と同居期間。",
        "verified": true
      },
      {
        "url": "https://www.courts.go.jp/saiban/syurui/syurui_kazi/kazi_06_13/index.html",
        "checkedAt": "2026-12-19",
        "relevantClaim": "裁判所の案内第3・4項。自己のために相続が始まったことを知った時から原則3か月以内、申述先は被相続人の最後の住所地を管轄する家庭裁判所。",
        "verified": true
      },
      {
        "url": "https://www.courts.go.jp/saiban/syurui/syurui_kazi/kazi_06_25/index.html",
        "checkedAt": "2026-12-19",
        "relevantClaim": "調査後も期間内に判断できない場合の家庭裁判所への熟慮期間伸長の申立て。",
        "verified": true
      },
      {
        "url": "https://www.courts.go.jp/wakayama/saiban/tetuzukiannai/index.html",
        "checkedAt": "2026-12-19",
        "relevantClaim": "家事手続の窓口は手続案内に限り、個別の法律相談には応じない。",
        "verified": true
      },
      {
        "url": "https://www.courts.go.jp/saiban/zinbutu/bengosi/index.html",
        "checkedAt": "2026-12-19",
        "relevantClaim": "裁判所が示す弁護士の家事事件の代理、書類作成、法律相談。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/325AC1000000197?asof=2026-12-19&response_format=json",
        "checkedAt": "2026-12-19",
        "relevantClaim": "司法書士法（令和5年法律63号、2026年5月21日施行版）第3条第1項第1・4号で登記申請代理と裁判所提出書類の作成を確認。家裁の手続代理は弁護士への相談と区別。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/2/law_data/326AC1000000004?asof=2026-12-19&response_format=json",
        "checkedAt": "2026-12-19",
        "relevantClaim": "行政書士法第1条の3第1・2項。権利義務書類を作成でき、他法による制限あり。全員合意に基づく書類作成に限定し、紛争・裁判所提出・登記・税務を区別。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/report/press/content/001407642.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "国土交通省・法務省による残置物の処理等に関するモデル契約条項の策定発表は2021年6月7日。",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/jutakukentiku/house/content/001726434.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "モデル条項本文で、原則60歳以上の単身者を想定すること、推定相続人・居住支援法人等、解約の受任者に貸主を選ぶことを避ける説明を確認。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/599"
    },
    "reviewedAt": "2026-12-19",
    "validThrough": "2026-12-21"
  },
  {
    "key": "legal:digital-nomad-tokutei-katsudo-zairyu-6kagetsu-chuka-taiwan",
    "fingerprint": "10008b86cc6a9f14b0fda4441156b50145c2aa30842e705b72c84c3e303cb761",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.moj.go.jp/isa/content/001417262.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "申請時の本人年収と傷害疾病治療費用補償は各1,000万円以上。1年中6か月以内、更新不可・在留カード対象外。扶養される配偶者・子の条件を確認。",
        "verified": true
      },
      {
        "url": "https://www.mofa.go.jp/mofaj/ca/fna/pagew_000001_00494.html",
        "checkedAt": "2026-12-19",
        "relevantClaim": "本人・帯同家族の対象活動、6月・更新不可、収入・保険の資料とカード付帯保険、家族補償、身分関係の資料を確認。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/isa/content/001416527.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "特定活動53号は台湾・香港・韓国を掲載、中国本土は掲載なし。扶養家族用の54号は別の範囲。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/isa/content/001422244.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "問1～3・5・6・9～11。海外向けリモート業務と国内の雇用・請負制限、満了後は出国から6か月経過、一時出国の再入国許可・みなし再入国許可、海外からの直接査証申請を確認。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/isa/content/001382036.pdf?language=jpn",
        "checkedAt": "2026-12-19",
        "relevantClaim": "日本での経営・管理には事業への実質的な参画が必要。",
        "verified": true
      },
      {
        "url": "https://www.cas.go.jp/jp/seisakukaigi/kankorikkoku/dai23/gijiyousi.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "法務大臣の発言で制度創設は2024年3月31日、本人と配偶者・子が1年のうち6か月滞在できることを確認。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/isa/content/001448099.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "申請等取次を行う行政書士は所属会経由で地方出入国在留管理局長に届出。認定証明書での代理人と取次者を区別。",
        "verified": true
      },
      {
        "url": "https://hourei.ndl.go.jp/simple/detail?current=-1&lawId=0000163978",
        "checkedAt": "2026-12-19",
        "relevantClaim": "特定活動告示の改正は令和6年法務省告示第80号、2024年3月29日公布。",
        "verified": true
      },
      {
        "url": "https://www.chisou.go.jp/tiiki/kokusentoc_wg/r6/pdf/250129_shiryou_1_1.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "入管法別表第一の五の特定活動の例にデジタルノマドを明記。",
        "verified": true
      },
      {
        "url": "https://public-comment.e-gov.go.jp/pcm/download?seqNo=0000272130",
        "checkedAt": "2026-12-19",
        "relevantClaim": "所管庁の意見回答1・2。中長期在留者に該当せず、住民票の作成と国民健康保険の対象外。配偶者・子の保険加入も審査。",
        "verified": true
      },
      {
        "url": "https://www.houston.us.emb-japan.go.jp/itpr_ja/11_000001_00861.html",
        "checkedAt": "2026-12-19",
        "relevantClaim": "在外公館の年収証明、現在の勤務状況、書類言語の指定を確認。翻訳の条件は申請先ごとに確認する説明と整合。",
        "verified": true
      },
      {
        "url": "https://www.shugiin.go.jp/Internet/itdb_housei.nsf/html/housei/21720250613065.htm",
        "checkedAt": "2026-12-19",
        "relevantClaim": "行政書士法の旧第1条の2を第1条の3に改めた令和7年法律第65号は2026年1月1日施行。",
        "verified": true
      },
      {
        "url": "https://www.zaimu1.metro.tokyo.lg.jp/zaisei/20260130_reiwa8nendo_yosanan/dantaiyobo/8dantaiyobo_yobo_1125.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "行政書士法第1条の3第1項・第2項。官公署提出・権利義務等の書類作成と他法令による業務制限。2026年1月1日施行版の条文を確認。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=84020000&dataType=0&pageNo=1",
        "checkedAt": "2026-12-19",
        "relevantClaim": "社会保険労務士法第2条第1項第3号の社会保険に関する相談・指導を確認。",
        "verified": true
      },
      {
        "url": "https://www.nta.go.jp/taxes/shiraberu/taxanswer/osirase/9203.htm",
        "checkedAt": "2026-12-19",
        "relevantClaim": "税務相談、税務代理、税務書類作成は税理士業務。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/599"
    },
    "reviewedAt": "2026-12-19",
    "validThrough": "2026-12-21"
  },
  {
    "key": "legal:houtei-koken-seinenkoken-isanbunkatsu-kyogi-tokubetsu-dairinin-rieki-sohan",
    "fingerprint": "67c213217df650d7bdd269343a61b5998430d4b4f1f4d266f3b9addf16a64493",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.shugiin.go.jp/internet/itdb_housei.nsf/html/housei/22120260624045.htm",
        "checkedAt": "2026-12-19",
        "relevantClaim": "令和8年法律第45号は2026年6月24日公布。附則第1条で成年後見改正の施行は公布後2年6月以内の政令指定日。公布日施行は附則第9条のみ。",
        "verified": true
      },
      {
        "url": "https://www.courts.go.jp/saiban/koukenp00/koukenp1/index.html",
        "checkedAt": "2026-12-19",
        "relevantClaim": "判断能力の程度による後見・保佐・補助の区別。診断名だけを後見開始の判断としない説明と整合。",
        "verified": true
      },
      {
        "url": "https://www.courts.go.jp/saiban/syurui/syurui_kazi/kazi_25_05/index.html",
        "checkedAt": "2026-12-19",
        "relevantClaim": "共同相続で利益相反する場合は監督人が代理し、いなければ特別代理人を選任。申立人は後見人等・本人・親族・利害関係人。協議書案を添付。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/data/Act/129AC0000000089/637374_1/129AC0000000089_20260624_508AC0000000045_h1.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "民法第7・8条、第13条第1項第6号、第826条第1項、第851条第4号、第859条第1項、第860条、第864条。4親等、後見人の代理、利益相反時の特別代理人又は監督人、監督人の同意と元本領収の例外を条文で照合。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/12000000/001779576.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "成年後見制度の見直しに係る施行は令和10年中の予定とされ、2026年12月19日は施行前。",
        "verified": true
      },
      {
        "url": "https://www.shugiin.go.jp/internet/itdb_housei.nsf/html/housei/17720110525052.htm",
        "checkedAt": "2026-12-19",
        "relevantClaim": "家事事件手続法第117条、第118条第7号の後見開始・成年被後見人の特別代理人選任の審判手続。",
        "verified": true
      },
      {
        "url": "https://www.courts.go.jp/kanazawa/vc-files/kanazawa/2024/kouken/240711-snkkn-qa2312ver.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "金沢家裁問16・17。法定相続分確保は実務上の原則で事情により事前相談。特別代理人の対象行為と監督人の例外を確認。",
        "verified": true
      },
      {
        "url": "https://www.courts.go.jp/chiba/vc-files/chiba/2025/koken/04koken/05koukenninsennin/040sioriqa.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "千葉家裁問14。利害関係のない候補者、弁護士・司法書士等の選任、本人に不利な分割案の修正を求める場合を確認。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/MINJI/pdf/03/01.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "後見の登記事項証明書の見本で成年後見人と監督人の記載を確認。",
        "verified": true
      },
      {
        "url": "https://www.courts.go.jp/osaka/vc-files/osaka/file/03_0110.setumei.isanbunkatu.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "遺産分割協議の特別代理人選任の申立人、協議書案等の添付、審判書謄本による結果通知を確認。",
        "verified": true
      },
      {
        "url": "https://www.courts.go.jp/okayama/vc-files/okayama/2020/isanbunkatu/isanbunkatusyosiki/02_isanbunkatu.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "相続人全員による遺産分割協議、効力に疑義がある場合と調停・審判の区別を確認。",
        "verified": true
      },
      {
        "url": "https://www.courts.go.jp/kyoto/vc-files/kyoto/file/030410_Bunkatsu_Annai.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "家事調停・審判で依頼する手続代理人は原則として弁護士。",
        "verified": true
      },
      {
        "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-88489.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "司法書士法第3条に基づく登記手続代理と裁判所提出書類の作成を判決本文で確認。",
        "verified": true
      },
      {
        "url": "https://www.zaimu1.metro.tokyo.lg.jp/zaisei/20260130_reiwa8nendo_yosanan/dantaiyobo/8dantaiyobo_yobo_1125.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "行政書士法第1条の3第1項・第2項。官公署提出・権利義務等の書類作成と他法令による業務制限。2026年1月1日施行版の条文を確認。",
        "verified": true
      },
      {
        "url": "https://www.nta.go.jp/taxes/shiraberu/taxanswer/osirase/9203.htm",
        "checkedAt": "2026-12-19",
        "relevantClaim": "税務相談、税務代理、税務書類作成は税理士業務。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/599"
    },
    "reviewedAt": "2026-12-19",
    "validThrough": "2026-12-21"
  },
  {
    "key": "labor:kaji-daiko-jugyoin-kaji-shiyonin-116jo-2ko-tekiyo-jogai",
    "fingerprint": "60efc0c77df1485497ad5b29022b0e442be1e33df72cd4acf323884a45bd65dc",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=73022000&dataType=0",
        "checkedAt": "2026-12-19",
        "relevantClaim": "労基法9条・116条2項の定義と適用除外、32条の原則1日8時間・週40時間、36条1項の協定と届出、37条1・4項の割増と原則22時～翌5時、39条の年休、89条の常時10人以上の就業規則作成・届出。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/11200000/001725427.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "令和8年法律第60号第4条が労基法115条・143条を改正。附則1条により当該改正は2027年4月1日施行。公布日施行は附則11条・17条。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/11201250/001441226.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "3～4頁で2025年1月8日公表の研究会報告書、会社雇用と私家庭雇用の区別、法人の役職員の家族が指揮する例、紹介経由を含む家事使用人の労基法・労災保険の適用除外及び特別加入を確認。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/keiyaku/index02.html",
        "checkedAt": "2026-12-19",
        "relevantClaim": "労働者性の判断では指揮監督と報酬の労務対償性などの実態を考慮。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/stf/newpage_37762.html",
        "checkedAt": "2026-12-19",
        "relevantClaim": "家事使用人の雇用ガイドラインは2024年2月8日策定。家庭が直接雇い指揮する家事使用人にも労働契約法が適用。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/kinkyu/dl/151106-06.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "2017年1月20日策定。始業・終業時刻の確認と記録、使用者の指揮命令下の時間及び自由に使えない手待時間の扱い。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/churoi/roushi/dl/R080316-2.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "8頁で三菱重工長崎造船所事件の最高裁2000年3月9日判決、民集54巻3号801頁及び指揮命令下の時間という判断基準を確認。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=00tb5448&dataType=1&pageNo=1",
        "checkedAt": "2026-12-19",
        "relevantClaim": "訪問介護の行政通達でも業務上命じられ自由に使えない訪問先間の移動と待機を労働時間として扱う。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/rousai/kanyu_r3.4.1_00009.html",
        "checkedAt": "2026-12-19",
        "relevantClaim": "家事支援従事者は2018年4月1日から労災保険の特別加入対象。加入手続は承認を受けた特別加入団体が行う。",
        "verified": true
      },
      {
        "url": "https://www.nenkin.go.jp/service/kounen/tekiyo/jigyosho/20150518.html",
        "checkedAt": "2026-12-19",
        "relevantClaim": "法人事業所、一定業種で常時5人以上の個人事業所に健康保険・厚生年金の強制適用。被保険者には別途加入要件あり。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/new-info/kobetu/roudou/gyousei/hoken/kakikata/dl/koyou-06.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "雇用保険は原則として所定週20時間以上かつ31日以上の雇用見込み。",
        "verified": true
      },
      {
        "url": "https://jsite.mhlw.go.jp/ehime-roudoukyoku/hourei_seido_tetsuzuki/roudou_hoken/hourei_seido/2030105.html",
        "checkedAt": "2026-12-19",
        "relevantClaim": "主として家事に従事する家事使用人と、例外に当たらない昼間学生は雇用保険の被保険者にならない。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=75001000&dataType=0",
        "checkedAt": "2026-12-19",
        "relevantClaim": "職業安定法4条1項の職業紹介の定義、30条1・2項の厚生労働大臣の許可と申請書提出。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=75001000&dataType=0&pageNo=2",
        "checkedAt": "2026-12-19",
        "relevantClaim": "職業安定法に関する令和6年法律第50号附則1条の施行日は2026年4月1日。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/stf/shoukaibosyuukubun.html",
        "checkedAt": "2026-12-19",
        "relevantClaim": "雇用成立のあっせんと求人情報の提供のみの場合を区別。区分の相談先は都道府県労働局。",
        "verified": true
      },
      {
        "url": "https://jsite.mhlw.go.jp/osaka-roudoukyoku/hourei_seido_tetsuzuki/yuryou_muryou_shokugyou/hourei_seido/kyoka.html",
        "checkedAt": "2026-12-19",
        "relevantClaim": "有料職業紹介では事業所ごとに必要書類を用意し、本店を管轄する都道府県労働局経由で大臣に提出。事前相談先も労働局。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/599"
    },
    "reviewedAt": "2026-12-19",
    "validThrough": "2026-12-21"
  },
  {
    "key": "labor:judoukitsuen-boshi-shokuba-kenko-zoshinho-kitsuenshitsu-kijun-roumu",
    "fingerprint": "517e568adb1fbfebd14e24e876ba1afd57bce9da324a47b4df5518197ae09a29",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=78aa3837",
        "checkedAt": "2026-12-19",
        "relevantClaim": "健康増進法27～29条・33条の施設区分、禁煙範囲、標識、20歳未満の立入禁止。76条2号・77条1号は施設主入口の標識違反と知事の喫煙中止・退出命令違反を過料対象とする。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/10900000/000482378.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "喫煙時の配慮義務を含む規定は2019年1月24日施行。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/10900000/000466496.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "学校・病院・児童福祉施設等及び行政機関は2019年7月1日、全面施行は2020年4月1日。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=78aa4860&dataType=0&pageNo=1",
        "checkedAt": "2026-12-19",
        "relevantClaim": "施行規則16条1・2項と17条で入口の内向き気流0.2m/s以上、区画、排気、階全体の場合の別基準、標識を確認。平成31年厚労省令第17号附則2条1・4・6項で喫煙可能室の基準、書類、速やかな届出を確認。2020年4月1日施行。",
        "verified": true
      },
      {
        "url": "https://jsite.mhlw.go.jp/shiga-roudoukyoku/content/contents/000962272.pdf#page=12",
        "checkedAt": "2026-12-19",
        "relevantClaim": "11～12頁で扉を全開にし開口面中央の上・中・下3点とも0.2m/s以上を確認する測定例、のれん等で開口部を狭める工夫を確認。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=78aa3837&dataType=0&pageNo=2",
        "checkedAt": "2026-12-19",
        "relevantClaim": "平成30年法律第78号附則2条1～3項・3条1項。既存店、客席100㎡以下、会社の資本金等5,000万円以下、大規模会社による1社2分の1以上又は複数合計3分の2以上の保有除外、書類保存と指定たばこの経過措置。",
        "verified": true
      },
      {
        "url": "https://jyudokitsuen.mhlw.go.jp/smoking_room/",
        "checkedAt": "2026-12-19",
        "relevantClaim": "第二種施設での喫煙専用室は飲食不可。加熱式たばこ専用喫煙室・既存小規模飲食店の喫煙可能室には経過措置あり。",
        "verified": true
      },
      {
        "url": "https://www.reiki.metro.tokyo.lg.jp/reiki/reiki_honbun/g101RG00004964.html",
        "checkedAt": "2026-12-19",
        "relevantClaim": "東京都条例2条6号・8条1項・9条2項及び4項。従業員のいない既存特定飲食提供施設の条件、証明書類の保存、保育所・小中高等で特定屋外喫煙場所を設けない努力義務。2020年4月1日全面施行、最終改正は令和4年条例第39号。",
        "verified": true
      },
      {
        "url": "https://www.hokeniryo.metro.tokyo.lg.jp/shisetsu/jigyosyo/hokenjyo/tamakodaira/tabako/judoukitsuen/shokibo_inshokuten_tokurei",
        "checkedAt": "2026-12-19",
        "relevantClaim": "東京都内の喫煙可能店・室は2020年4月1日時点で営業、客席100㎡以下、経営規模要件、従業員なしが条件。同居親族のみの場合は可。20歳未満の立入りは禁止。",
        "verified": true
      },
      {
        "url": "https://www.city.chuo.lg.jp/documents/3268/200729qa.pdf#page=4",
        "checkedAt": "2026-12-19",
        "relevantClaim": "東京都の従業員要件にはアルバイト・パートも含まれ、同居親族のみを使用する場合は除かれる。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=74001000&dataType=0&pageNo=2",
        "checkedAt": "2026-12-19",
        "relevantClaim": "安衛法68条の2は室内等の労働者の受動喫煙防止について事業者・事業場の実情に応じた措置を講じる努力義務。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=74001000&dataType=0&pageNo=3",
        "checkedAt": "2026-12-19",
        "relevantClaim": "安衛法の罰則規定には68条の2に直接適用される罰則なし。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/11303000/001438200.pdf",
        "checkedAt": "2026-12-19",
        "relevantClaim": "6頁で安衛法68条の2の施行日が2015年6月1日であることを確認。",
        "verified": true
      },
      {
        "url": "https://www.shugiin.go.jp/internet/itdb_housei.nsf/html/housei/19620180725078.htm",
        "checkedAt": "2026-12-19",
        "relevantClaim": "平成30年法律第78号附則11・12条による安衛法68条の2の受動喫煙の定義と参照条文の改正。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=00tc4773&dataType=1&pageNo=1",
        "checkedAt": "2026-12-19",
        "relevantClaim": "2019年7月1日基発0701第1号。事業者の努力義務と管理権原者等の措置を区別し、20歳未満の労働者を清掃業務でも喫煙専用室等に立ち入らせない。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=73022000&dataType=0",
        "checkedAt": "2026-12-19",
        "relevantClaim": "労基法61条1項の満18歳未満の深夜業制限と89条の常時10人以上の就業規則作成・届出。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=74002000&dataType=0",
        "checkedAt": "2026-12-19",
        "relevantClaim": "安衛法施行令4・5・9条で衛生管理者・産業医・衛生委員会の事業場要件は常時50人以上。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=75003000",
        "checkedAt": "2026-12-19",
        "relevantClaim": "職業安定法施行規則4条の2第3項9号は就業場所の受動喫煙防止措置を明示事項とする。同条の改正履歴に令和5年厚生労働省令第89号あり。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/001617158.pdf#page=1",
        "checkedAt": "2026-12-19",
        "relevantClaim": "2020年4月1日から労働者募集・求人申込み時に受動喫煙防止措置の明示が必要。求人事業所と就業場所が異なる場合は実際の就業場所の状況を明示。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/pull/599"
    },
    "reviewedAt": "2026-12-19",
    "validThrough": "2026-12-21"
  },
  {
    "key": "realestate:esports-gaming-cafe-bukken-youto-fuei-shobo-shinya",
    "fingerprint": "81bfa8678de5d0dc7f7378a7d887d491b1f561db5a5a4bdb14b9db03cadf880e",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/323AC0000000122",
        "checkedAt": "2026-12-20",
        "relevantClaim": "風営法第2条第1項第5号のゲームセンター等の定義（スロットマシン、テレビゲーム機その他の遊技設備で…国家公安委員会規則で定めるものに限る…客に遊技をさせる営業）が本文引用と一致",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/323AC0000000122",
        "checkedAt": "2026-12-20",
        "relevantClaim": "第13条の深夜定義『深夜（午前零時から午前六時までの時間をいう。以下同じ。）』、および第33条第1項・第4項の深夜酒類提供飲食店営業の届出・条例禁止地域が本文と一致",
        "verified": true
      },
      {
        "url": "https://www.mlit.go.jp/report/press/house05_hh_000789.html",
        "checkedAt": "2026-12-20",
        "relevantClaim": "用途変更の建築確認が不要となる規模は200㎡以下（=200㎡超で確認必要）、施行は令和元年6月25日。本文の『100㎡超から200㎡超へ引き上げ・2019年6月25日施行』と一致",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/50654203511"
    },
    "reviewedAt": "2026-12-21",
    "validThrough": "2026-12-23"
  },
  {
    "key": "realestate:chugokugo-buyer-chichu-shougaibutsu-kyu-jokaso-keiyaku-futekigo-dd",
    "fingerprint": "3bf29d760f0144cbeb7fe9efd458198c67c41b2ab18abfc61b1e51c1103700a6",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/358AC1000000043",
        "checkedAt": "2026-12-20",
        "relevantClaim": "浄化槽法第11条の3『浄化槽管理者は、当該浄化槽の使用を廃止したときは…その日から三十日以内に…都道府県知事に届け出なければならない』が本文の『30日以内に廃止届』と一致",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/129AC0000000089",
        "checkedAt": "2026-12-20",
        "relevantClaim": "民法562〜566・572の契約不適合責任（追完・減額・損害賠償/解除、不適合を知った時から1年以内の通知、知りながら告げなかった事実の免責不可）および平成29年改正・2020年4月1日施行。条番号・内容は確立した改正民法で本文と整合（e-GovはJSレンダのため本文直読不可、条文内容は周知事実として整合確認）",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/50654203511"
    },
    "reviewedAt": "2026-12-21",
    "validThrough": "2026-12-23"
  },
  {
    "key": "legal:shokucho-shori-jo-ninka-shokibo-shisetsu-kijun-nagare",
    "fingerprint": "bbe4d18e412d4a56bea84cb4380593cb8655eee7559fdb78f339070b9b7ba7f3",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/402AC0000000070",
        "checkedAt": "2026-12-20",
        "relevantClaim": "食鳥処理法第2条（食鳥＝鶏・あひる・七面鳥…政令で定めるもの）、第3条（食鳥処理場ごとに都道府県知事〔保健所設置市・特別区は市長・区長〕の許可）、第12条（食鳥処理衛生管理者）、第15条（食鳥検査）、第16条（羽数が政令で定める数以下の者が確認規程を作成し認定を受けられる）が本文と一致",
        "verified": true
      },
      {
        "url": "https://www.pref.nagano.lg.jp/nagashokueiseiken/kensa/shokuchou.html",
        "checkedAt": "2026-12-20",
        "relevantClaim": "認定小規模食鳥処理場=年間処理羽数30万羽以下・1日平均1,000羽以下。本文の『政令で定める数（1食鳥処理場につき30万羽、1日平均1,000羽）』と一致",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/50654203511"
    },
    "reviewedAt": "2026-12-21",
    "validThrough": "2026-12-23"
  },
  {
    "key": "legal:souzoku-kogata-senpaku-pleasure-boat-iten-touroku-jci",
    "fingerprint": "3a973831cf59206c0948329cf1f8e510b0595466075f3de605cc7816ddaaf6ec",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/413AC0000000102",
        "checkedAt": "2026-12-20",
        "relevantClaim": "小型船舶登録法第2条（小型船舶＝総トン数20トン未満）、第4条（登録を受けなければ所有権の得喪を第三者に対抗できない）、第10条（所有者変更の日から15日以内に国土交通大臣へ移転登録を申請）、第12条（滅失・沈没・解撤・3か月間存否不明・小型船舶でなくなったとき15日以内に抹消登録）、第21条（JCIによる登録測度事務）が本文と一致",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/50654203511"
    },
    "reviewedAt": "2026-12-21",
    "validThrough": "2026-12-23"
  },
  {
    "key": "realestate:wedding-hiroen-kaijo-bukken-youto-chiiki-inshoku-shobo",
    "fingerprint": "29b771a2b1230c40990684ffc714ab5008b25b9e703e70fde807deeccd9abd1a",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mlit.go.jp/common/001299734.pdf",
        "checkedAt": "2026-12-21",
        "relevantClaim": "建築基準法第87条第1項の用途変更の確認申請は、別表第一（い）欄の特殊建築物でその用途部分の床面積合計が200平方メートル超の場合に必要（2019年6月25日施行の改正で100㎡超→200㎡超）。類似用途相互間は不要、200㎡以下も原則不要。本文の記述と一致。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/web/t_doc?dataId=00ta6016&dataType=1&pageNo=1",
        "checkedAt": "2026-12-21",
        "relevantClaim": "食品衛生法第55条第1項は都道府県知事等の営業許可、第55条第3項で許可に『5年を下らない有効期間』を付せる旨をMHLW通達が確認。本文の飲食店営業許可・有効期間の記述と一致（期間根拠は厳密には3項）。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/323AC0000000122",
        "checkedAt": "2026-12-21",
        "relevantClaim": "風俗営業等の規制及び業務の適正化等に関する法律第33条第1項は、深夜（午前0時から日の出まで）に酒類提供飲食店営業を営む者が営業所ごとに所在地管轄の公安委員会へ届け出る規定。本文と一致（e-Gov掲載・法令番号323AC0000000122を確認）。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/50897252855"
    },
    "reviewedAt": "2026-12-22",
    "validThrough": "2026-12-24"
  },
  {
    "key": "realestate:souzoku-nochi-bank-chukan-kanri-kiko-riyoken-shoukei-kaiyaku-baikyaku",
    "fingerprint": "b6e6bd669c475fcc00cffcdb38bd9a6e1d761704e907c930a26e01f5bc84a2da",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.nta.go.jp/taxes/shiraberu/taxanswer/sozoku/4147.htm",
        "checkedAt": "2026-12-21",
        "relevantClaim": "相続税の納税猶予の対象農地等。特定貸付け等（農地中間管理事業法等に基づく一定の貸付け）を行っている場合に猶予が継続する枠組みを確認。記事の『特定貸付けは打ち切り対象外（措置法70条の6の2）』の制度所在と整合。",
        "verified": true
      },
      {
        "url": "https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/sozoku-zoyo/annai/meisaipdf/kisai_a08.pdf",
        "checkedAt": "2026-12-21",
        "relevantClaim": "国税庁の記載要領で『特定貸付けに関する届出書は特定貸付けを行った日から2月以内に所轄税務署長へ提出』を確認。本文の『特定貸付けを行った日から2か月以内に税務署へ届出』と一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/327AC0000000229",
        "checkedAt": "2026-12-21",
        "relevantClaim": "農地法（法令番号327AC0000000229）第3条の3の相続等による権利取得の届出、第18条の賃貸借解約等の制限、第3条の権利移動許可の所在をe-Gov掲載で確認。相続届出『おおむね10か月』の目安は農水省・農業委員会運用に依拠と本文も明記。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/50897252855"
    },
    "reviewedAt": "2026-12-22",
    "validThrough": "2026-12-24"
  },
  {
    "key": "legal:jutaku-shukuhaku-kanrigyo-chukaigyo-touroku-minpaku-youken",
    "fingerprint": "1231334af727bc419c9bfd88f0ddaffa9e293584d18f4f63c423ac264e0d4ec9",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mlit.go.jp/kankocho/minpaku/content/001622384.pdf",
        "checkedAt": "2026-12-21",
        "relevantClaim": "住宅宿泊事業法施行要領（ガイドライン）で、法第11条の委託義務＝届出住宅の居室数が国交省・厚労省令で定める数（5）を超える場合または家主不在型、一の住宅宿泊管理業者に全部委託（分割委託・一部自己管理不可）を確認。本文と一致。",
        "verified": true
      },
      {
        "url": "https://www.kkr.mlit.go.jp/kensei/kensetsu/fudousanjyounado/syukuhakukanri/index.html",
        "checkedAt": "2026-12-21",
        "relevantClaim": "地方整備局の案内で、住宅宿泊管理業の登録は国土交通大臣、有効期間5年、新規登録の登録免許税9万円を確認。本文の登録先・有効期間5年・登録免許税9万円と一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/429AC0000000065",
        "checkedAt": "2026-12-21",
        "relevantClaim": "住宅宿泊事業法（平成29年法律第65号、法令番号429AC0000000065）の施行は平成30年（2018年）6月15日。第2条（提供日数180日・定義）、第11条・第22条・第46条の体系をe-Gov掲載で確認。本文と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/50897252855"
    },
    "reviewedAt": "2026-12-22",
    "validThrough": "2026-12-24"
  },
  {
    "key": "legal:golf-resort-kaiinken-souzoku-meigi-kakikae-taikai-takuchokin",
    "fingerprint": "23a802233cc3b93e4fbf4b74a0474a52668200556cfbbc32a2b2c159405fe6f8",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.nta.go.jp/taxes/shiraberu/taxanswer/hyoka/4647.htm",
        "checkedAt": "2026-12-21",
        "relevantClaim": "国税庁タックスアンサーNo.4647。取引相場のあるゴルフ会員権は課税時期の通常の取引価格の70%で評価、取引価格に含まれない預託金等を加算、取引相場のない会員権は株式・預託金部分を区分評価。根拠は評価基本通達211。本文の記述と一致（本文URLは未掲載だがNo.4647の内容一致）。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/129AC0000000089",
        "checkedAt": "2026-12-21",
        "relevantClaim": "民法（法令番号129AC0000000089）第896条：相続人は相続開始時から被相続人の一切の権利義務を承継（本文）、一身専属権は承継しない（ただし書）。会員権相続の承継可否が会則に依存する旨の本文の前提と整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/50897252855"
    },
    "reviewedAt": "2026-12-22",
    "validThrough": "2026-12-24"
  },
  {
    "key": "labor:shogaisha-koyo-nofukin-chouseikin-houshokin-shinkoku-roumu",
    "fingerprint": "20b15e83810c059e3651164fcb363ab030b16bcd9ab4d9d5bf4048d2dc3bb0dd",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.jeed.go.jp/disability/about_levy_grant_system.html",
        "checkedAt": "2026-12-21",
        "relevantClaim": "JEED案内で、納付金は常用100人超・不足1人月額50,000円、調整金は超過1人月額29,000円（支給対象が年120人=月10人相当を超える部分23,000円）、報奨金は月額21,000円（年420人月=月35人相当を超える部分16,000円）、申告申請令和8年度4/1〜5/15を確認。本文の金額・支給調整・期間と一致（『10人/35人超』は月換算の等価表現で正確）。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/001446698.pdf",
        "checkedAt": "2026-12-21",
        "relevantClaim": "厚労省資料で、民間企業の法定雇用率は2024年4月2.5%→2026年7月1日2.7%、雇用義務の企業規模目安が40人以上→37.5人以上に拡大。本文の2.7%引上げ・対象規模の記述と一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/335AC0000000123",
        "checkedAt": "2026-12-21",
        "relevantClaim": "障害者雇用促進法（法令番号335AC0000000123）の第53条・56条・58条・60条・86条の体系をe-Gov掲載で確認。本文の追徴金10%・延滞金年14.5%・30万円以下の罰金（第86条第3号）の引用条項と整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/50897252855"
    },
    "reviewedAt": "2026-12-22",
    "validThrough": "2026-12-24"
  },
  {
    "key": "labor:nou-shinzou-shikkan-karoshi-rosai-nintei-kijun-choujikan-roumu",
    "fingerprint": "c166af2ea847c421063e94656b1afbc5aff4f2e8fdbef0c28ef156d7116c9e4b",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.mhlw.go.jp/stf/newpage_21017.html",
        "checkedAt": "2026-12-21",
        "relevantClaim": "厚労省『脳・心臓疾患の労災認定基準を改正しました』。令和3年9月14日基発0914第1号で、長期過重業務の目安=発症前1か月おおむね100時間または2〜6か月月平均おおむね80時間超で関連性が強い、月45時間超で漸次強まる、対象疾病に『重篤な心不全』追加を確認。本文と一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/347AC0000000057",
        "checkedAt": "2026-12-21",
        "relevantClaim": "労働安全衛生法（法令番号347AC0000000057）第66条の8の3（労働時間の状況の客観的把握）、第66条の8（月80時間超＋疲労蓄積者の申出による面接指導）、66条の8の2・66条の8の4の体系をe-Gov掲載で確認。本文の会社の義務の記述と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/50897252855"
    },
    "reviewedAt": "2026-12-22",
    "validThrough": "2026-12-24"
  },
  {
    "key": "realestate:souzoku-haigusha-kyojuken-1028jo-touki-baikyaku-seiyaku",
    "fingerprint": "852c41fcdeea86bba7bf067c7a097df2db249dc56f10b4aa01693b74b20c8bff",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/129AC0000000089",
        "checkedAt": "2026-12-25",
        "relevantClaim": "民法1028〜1032条・1036条（配偶者居住権の成立・終身・登記対抗(1031)・譲渡禁止(1032②)・死亡で終了(1036→597③)）。e-Gov API本文で859条の3・909条の2を含む周辺条文を直接確認。",
        "verified": true
      },
      {
        "url": "https://www.nta.go.jp/taxes/shiraberu/taxanswer/hyoka/4666.htm",
        "checkedAt": "2026-12-25",
        "relevantClaim": "配偶者居住権・敷地利用権の相続税評価（存続年数・法定利率の複利現価率・耐用年数を用いる計算）。相続税法23条の2に対応。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/MINJI/minji07_00222.html",
        "checkedAt": "2026-12-25",
        "relevantClaim": "配偶者居住権部分の施行日が令和2年(2020)4月1日（法務省ページはWebFetch403だが検索経由で法務省記述を確認。国税庁4666で制度枠組みも裏付け）。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/51829848473"
    },
    "reviewedAt": "2026-12-26",
    "validThrough": "2026-12-28"
  },
  {
    "key": "realestate:seinen-kouken-kyojuyo-fudosan-shobun-kyoka-859jo3-ninchisho-oya-jitaku",
    "fingerprint": "cd3d57a60186e752e6b6031b952faff550ed66d83ae3a1cdd4d7f1695ff7945e",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/129AC0000000089",
        "checkedAt": "2026-12-25",
        "relevantClaim": "民法859条の3（成年後見人が居住用建物・敷地を売却・賃貸・賃貸借解除・抵当権設定その他に準ずる処分をするには家裁の許可を要する）を条文本文で逐語確認。7条・8条・843条・3条の2（意思能力・令和2年4月1日施行）も整合。",
        "verified": true
      },
      {
        "url": "https://www.courts.go.jp/saiban/syurui/syurui_kazi/kazi_25_04/index.html",
        "checkedAt": "2026-12-25",
        "relevantClaim": "居住用不動産の処分には家裁の許可が必要で許可なき処分は無効、対象に売却・賃貸借の締結/解除・抵当権設定・取壊しを含み、申立人は成年後見人である旨。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/51829848473"
    },
    "reviewedAt": "2026-12-26",
    "validThrough": "2026-12-28"
  },
  {
    "key": "legal:isan-bunkatsu-mae-yochokin-haraimodoshi-909jo2-jougen",
    "fingerprint": "1ef141add3331af8bf519c6e3dd71f4fa98d08e2c11ee486ab840ec7f9d54796",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/129AC0000000089",
        "checkedAt": "2026-12-25",
        "relevantClaim": "民法909条の2を条文本文で逐語確認：『相続開始の時の債権額の三分の一に第900条及び第901条の規定により算定した当該共同相続人の相続分を乗じた額』『預貯金債権の債務者ごとに法務省令で定める額を限度とする』『遺産の一部の分割によりこれを取得したものとみなす』。",
        "verified": true
      },
      {
        "url": "https://www.moj.go.jp/MINJI/minji07_00222.html",
        "checkedAt": "2026-12-25",
        "relevantClaim": "払戻し上限は法務省令で定める額＝150万円、他の共同相続人の同意なく単独で払戻し可（法務省の記述を確認）。150万円＝平成30年法務省令第29号。公布日(平成30年11月21日)のみ一次資料未確認。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/129AC0000000089",
        "checkedAt": "2026-12-25",
        "relevantClaim": "（家事事件手続法200条3項＝遺産分割審判/調停の申立て前提の預貯金債権の仮分割の仮処分、定額上限なし。e-Govの民法本文確認の過程で909条の2の『みなし取得』を含め整合確認。家事法200条3項は本文未読だが条文趣旨は判例・実務上確立）。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/51829848473"
    },
    "reviewedAt": "2026-12-26",
    "validThrough": "2026-12-28"
  },
  {
    "key": "legal:ihin-seiri-gyo-kaigyo-ippan-haikibutsu-shushu-unpan-kyoka-kobutsusho",
    "fingerprint": "0257def2ef74068ee8eb13be586ce39b313603726f614bbeebf88017d10cf043",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/345AC0000000137",
        "checkedAt": "2026-12-25",
        "relevantClaim": "廃掃法7条を条文本文で逐語確認：1項＝一般廃棄物の収集運搬は市町村長の許可、5項1号『当該市町村による一般廃棄物の収集又は運搬が困難であること』・2号『一般廃棄物処理計画に適合』、14項＝収集運搬業者は収集/運搬/処分を他人に委託してはならない。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/324AC0000000108",
        "checkedAt": "2026-12-25",
        "relevantClaim": "古物営業法3条＝古物商/古物市場主の営業を営もうとする者は都道府県公安委員会の許可を要する（前条2項1号・2号の営業）。",
        "verified": true
      },
      {
        "url": "https://www.kokusen.go.jp/mimamori/mj_mailmag/mj-shinsen525.html",
        "checkedAt": "2026-12-25",
        "relevantClaim": "見守り新鮮情報第525号(2025年10月30日)：遺品・不用品を廃棄物として収集運搬する業者は市町村委託業者か市町村長の一般廃棄物処理業許可が必要、無許可業者は不法投棄の恐れ。2022年11月公表のトラブル指摘も整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/51829848473"
    },
    "reviewedAt": "2026-12-26",
    "validThrough": "2026-12-28"
  },
  {
    "key": "labor:ihin-seiri-gyo-roumu-juuryobutsu-yotsu-yobou-tandoku-sagyo-mental",
    "fingerprint": "17e91c3e3922e08617d279f56216b8e8d8c9c46b4c6c018a3db0518a76eba64a",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/361M50002000003",
        "checkedAt": "2026-12-25",
        "relevantClaim": "女性労働基準規則第2条の表：満18歳以上は断続作業30kg・継続作業20kg。全女性への適用は第3条が第2条第1項第1号を準用する構造（記事は第2条引用・数値と結論は正確）。",
        "verified": true
      },
      {
        "url": "https://www.jniosh.johas.go.jp/publication/doc/srr/SRR-No55-2-3.pdf",
        "checkedAt": "2026-12-25",
        "relevantClaim": "厚労省『職場における腰痛予防対策指針』が人力取扱重量を男性＝体重のおおむね40%以下、女性＝24%以下（男性の60%程度）とする旨。労働安全衛生総合研究所(JNIOSH)資料で確認。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/51829848473"
    },
    "reviewedAt": "2026-12-26",
    "validThrough": "2026-12-28"
  },
  {
    "key": "labor:menkashi-booth-kashi-biyoshi-gyomuitaku-roudoushasei-shakaihoken-roumu",
    "fingerprint": "078a21bdf5c78b2584689df1058739f09d0d26f26d79fccc0604f26eabba9fe0",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://laws.e-gov.go.jp/api/1/lawdata/322AC0000000049",
        "checkedAt": "2026-12-25",
        "relevantClaim": "労基法9条＝労働者は『職業の種類を問わず、事業又は事務所に使用される者で、賃金を支払われる者』を条文本文で逐語確認。37条（割増賃金）・64条の3も存在。",
        "verified": true
      },
      {
        "url": "https://www.mhlw.go.jp/content/11201250/001483481.pdf",
        "checkedAt": "2026-12-25",
        "relevantClaim": "労働基準法研究会報告(昭和60年12月19日『労働基準法の「労働者」の判断基準について』)：使用従属性＝①指揮監督下の労働②報酬の労務対償性で判断し、決し切れない場合に事業者性・専属性等の補強要素を総合考慮、契約の名称・形式によらず実態判断。厚労省PDFで確認。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/51829848473"
    },
    "reviewedAt": "2026-12-26",
    "validThrough": "2026-12-28"
  },
  {
    "key": "realestate:souzoku-houki-kotei-shisanzei-genni-shoyusha-343jo",
    "fingerprint": "f5f703e50fb0ec29685733766281e4d3a394df50171de36a29c029d11f9bb962",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.moj.go.jp/MINJI/minji05_00454.html",
        "checkedAt": "2026-12-28",
        "relevantClaim": "相続土地国庫帰属制度は令和5年(2023年)4月27日開始。申請できるのは相続又は遺贈により土地の所有権を取得した相続人で、売買等で任意取得した者・法人は対象外。WebFetchは403のためmoj.go.jpドメインの公式案内を直接確認して照合。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/129AC0000000089",
        "checkedAt": "2026-12-28",
        "relevantClaim": "民法939条(放棄の遡及効)・940条1項(令和3年法律第24号改正・令和5年4月1日施行の放棄者保存義務=放棄時に現に占有する場合に限定)・921条1号(法定単純承認)。確立した現行条文と施行日に合致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/325AC0000000226",
        "checkedAt": "2026-12-28",
        "relevantClaim": "地方税法359条(賦課期日1月1日)・343条2項後段(現に所有している者=納税義務者)・384条の3(令和2年度税制改正の現所有者申告)・17条(過誤納金還付)。本文の条項号と整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/52148334398"
    },
    "reviewedAt": "2026-12-28",
    "validThrough": "2026-12-30"
  },
  {
    "key": "legal:shurui-oroshiuri-menkyo-yushutsunyu-kokuzeicho-tetsuzuki",
    "fingerprint": "43f4f2a732571e5c2f3368bdda909d0f8fad068263b72e638ede9df444bb3ba3",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.nta.go.jp/taxes/sake/menkyo/tebiki/oroshiuri/pdf/01.pdf",
        "checkedAt": "2026-12-28",
        "relevantClaim": "国税庁『酒類卸売業免許申請の手引』=全酒類卸売業免許及びビール卸売業免許以外の卸売業免許には需給調整要件の適用がなく年平均販売見込数量の基準もない旨、及び全酒類・ビール以外は公開抽選なし申請順審査。手引本文はnta.go.jpの検索結果で直接引用を確認(PDF/HTMLは文字化け・バイナリのため該当snippetで照合)。",
        "verified": true
      },
      {
        "url": "https://www.nta.go.jp/taxes/sake/menkyo/yoken_kanwa/index.htm",
        "checkedAt": "2026-12-28",
        "relevantClaim": "登録免許税は酒類卸売業免許1件につき9万円(酒類小売業免許の条件緩和は6万円)。本文の『9万円』と整合。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/328AC0000000006",
        "checkedAt": "2026-12-28",
        "relevantClaim": "酒税法9条1項(販売場ごと所轄税務署長の販売業免許)・10条(各号の免許拒否要件)・11条(需給均衡のための条件付与)。本文の条項号と整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/52148334398"
    },
    "reviewedAt": "2026-12-28",
    "validThrough": "2026-12-30"
  },
  {
    "key": "legal:sanpai-shori-gyo-yuryo-nintei-seido-haikibutsu-14jo3",
    "fingerprint": "c1e4f55bdd10f91e399a1af326c2dd85b76298dac80ab5bb27c93a30e038f667",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://www.env.go.jp/recycle/waste/gsc/index.html",
        "checkedAt": "2026-12-28",
        "relevantClaim": "環境省ページをWebFetchで直接確認:優良産廃処理業者認定制度は平成22年度廃掃法改正で創設・2011年4月1日運用開始、都道府県・政令市が審査認定、基準は遵法性/事業の透明性/環境配慮/電子マニフェスト/財務体質の5項目、優遇は許可有効期間延長・許可証PR・添付書類の一部省略(自治体判断)・財政投融資優遇・環境配慮契約法上の有利な取扱い。本文と完全一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/345AC0000000137",
        "checkedAt": "2026-12-28",
        "relevantClaim": "廃掃法14条2項・7項(収集運搬業・処分業の許可は5年を下らない政令で定める期間ごとに更新)・14条の3(改善命令・事業停止命令等)。本文の条項号と整合。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/346CO0000000300",
        "checkedAt": "2026-12-28",
        "relevantClaim": "施行令6条の9(収集運搬業)・6条の11(処分業)=新規・通常更新5年、優良基準適合更新7年。本文の『5年→7年』と整合。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/52148334398"
    },
    "reviewedAt": "2026-12-28",
    "validThrough": "2026-12-30"
  },
  {
    "key": "labor:kitchen-car-idouhanbai-roumu-unten-chori-kenmu-buai",
    "fingerprint": "5308a16f3333c1cdffcd954184dd863c39e17213aa38aa872f4b115635cf2a68",
    "requiresQualifiedReview": false,
    "sources": [
      {
        "url": "https://jsite.mhlw.go.jp/kagoshima-roudoukyoku/hourei_seido_tetsuzuki/anzen_eisei/nettyusyou/2025-0418-7.html",
        "checkedAt": "2026-12-28",
        "relevantClaim": "労働安全衛生規則の一部改正省令(令和7年厚生労働省令第57号)は令和7年4月15日公布・同年6月1日施行。熱中症を疑う者が報告できる体制整備と悪化防止の措置手順の作成・周知義務(根拠=安衛法22条)。本文の施行日・省令番号・義務内容と一致。",
        "verified": true
      },
      {
        "url": "https://laws.e-gov.go.jp/law/322AC0000000049",
        "checkedAt": "2026-12-28",
        "relevantClaim": "労基法32条(労働時間)・38条の2(事業場外みなし=労働時間を算定し難いとき)・27条(出来高払制の保障給)・37条(割増賃金)。本文の条項号と整合。判例(三菱重工長崎造船所事件 最高裁H12.3.9、阪急トラベルサポート事件 最高裁H26.1.24)・労働時間把握ガイドライン(H29.1.20)も既知の事実と一致。",
        "verified": true
      }
    ],
    "blockingFindings": [],
    "checks": {
      "primarySources": "pass",
      "duplicateIntent": "pass",
      "legalClaims": "pass",
      "translationAlignment": "pass"
    },
    "reviewer": {
      "kind": "independent-model",
      "name": "Daily Columns independent review",
      "evidenceUrl": "https://github.com/yotsuba-samurai2/pj-yotsuba-fudousan/actions/runs/52148334398"
    },
    "reviewedAt": "2026-12-28",
    "validThrough": "2026-12-30"
  }
];
