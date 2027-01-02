/**
 * Tadabbur long-form articles — surah 64.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "64:1": {
    "sections": [
      {
        "h": {
          "en": "Last of the Five Openings",
          "bn": "পাঁচ মুসাব্বিহাতের শেষটি"
        },
        "p": [
          {
            "en": "Surat at-Taghabun opens with seventeen Arabic words: yusabbihu lillahi ma fi as-samawati wa ma fi al-ard; lahu al-mulku wa lahu al-hamd; wa huwa 'ala kulli shay'in qadir. Whatever is in the heavens and whatever is on the earth is exalting Allah; His is the dominion and His is the praise, and He is over all things competent. Ibn Kathir places it in one line: this surah is the last of the Musabbihat. The glorification of created things for their Maker and Owner, he adds, has already been discussed.",
            "bn": "সূরা তাগাবুন শুরু হয় সতেরোটি আরবি শব্দে: ইউসাব্বিহু লিল্লাহি মা ফিস সামাওয়াতি ওয়া মা ফিল আরদ; লাহুল মুলকু ওয়া লাহুল হামদ; ওয়া হুয়া আলা কুল্লি শাইয়িন কাদীর। আসমানে যা আছে আর যমীনে যা আছে, সবই আল্লাহর পবিত্রতা ঘোষণা করছে। রাজত্ব তাঁর, প্রশংসাও তাঁর, আর তিনি সব কিছুর উপর ক্ষমতাবান। ইবন কাসীর একটিমাত্র বাক্যে সূরাটির অবস্থান বলে দেন: মুসাব্বিহাত সূরাগুলোর মধ্যে এটিই শেষ। সঙ্গে বলেন, স্রষ্টা ও মালিকের উদ্দেশে সৃষ্টিজগতের তাসবীহ নিয়ে আলোচনা আগেই হয়ে গেছে।"
          },
          {
            "en": "The opening verb has been discussed too. Three of the five surahs open with the past form sabbaha (57:1, 59:1, 61:1), while al-Jumu'a and this surah use the present yusabbihu (62:1). What commentators draw from that split is set out in the articles on 57:1 and 62:1 and is not repeated here. One feature, though, belongs to this verse alone among the five, and it can be read straight off the text of the five openings.",
            "bn": "শুরুর ক্রিয়াটি নিয়েও কথা হয়ে গেছে। পাঁচটির তিনটি সূরা শুরু হয় অতীতকালের সাব্বাহা দিয়ে (৫৭:১, ৫৯:১, ৬১:১)। আর জুমুআ ও এ সূরা আনে বর্তমানকালের ইউসাব্বিহু (৬২:১)। এ ভাগ থেকে তাফসীরকারেরা কী শিক্ষা নেন, তা ৫৭:১ ও ৬২:১ আয়াতের প্রবন্ধে আছে। এখানে আর বলা হলো না। তবে পাঁচ সূচনার মধ্যে একটি বৈশিষ্ট্য শুধু এ আয়াতেরই। পাঁচটি আয়াতের পাঠ পাশাপাশি রাখলেই তা চোখে পড়ে।"
          },
          {
            "en": "The other four end on names. 57:1, 59:1 and 61:1 close wa huwa al-'azizu al-hakim, and He is the Mighty, the Wise; 62:1 sets four names after Allah: al-Malik, al-Quddus, al-'Aziz, al-Hakim. 64:1 closes on no name. It ends on three clauses instead: lahu al-mulk, wa lahu al-hamd, wa huwa 'ala kulli shay'in qadir. In the first two, lahu, to Him, comes before the noun. The sections below take the three clauses in turn.",
            "bn": "বাকি চারটি আয়াত শেষ হয় আল্লাহর নামে। ৫৭:১, ৫৯:১ ও ৬১:১ আয়াতের শেষে আছে ওয়া হুয়াল আযীযুল হাকীম, তিনি পরাক্রমশালী, প্রজ্ঞাময়। ৬২:১ আয়াতে আল্লাহ নামের পরে চারটি নাম: আল-মালিক, আল-কুদ্দূস, আল-আযীয, আল-হাকীম। ৬৪:১ কোনো নামে শেষ হয় না। এর শেষে তিনটি বাক্যাংশ: লাহুল মুলক, ওয়া লাহুল হামদ, ওয়া হুয়া আলা কুল্লি শাইয়িন কাদীর। আরবিতে প্রথম দুটিতে লাহু, অর্থাৎ তাঁরই, শব্দটি বিশেষ্যের আগে বসেছে। নিচের অংশগুলো এ তিন বাক্যাংশ একে একে দেখবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Makka, Madina, or Both",
          "bn": "মক্কায়, মদীনায়, নাকি দুই জায়গায়"
        },
        "p": [
          {
            "en": "Where the surah came down is disputed, and the sources name the sides. Al-Qurtubi says it is Madinan fi qawl al-akthar, in the view of most, and counts eighteen verses. Ibn Kathir labels it Madinan and adds, wa qila, it is said, that it is Makkan. Al-Qurtubi records that ad-Dahhak held it Makkan and that al-Kalbi called it both Makkan and Madinan. Al-Baghawi heads it Madinan, then reports from 'Ata' that it is Makkan except for three verses, from ya ayyuha alladhina amanu inna min azwajikum wa awladikum to their end.",
            "bn": "সূরাটি কোথায় নাযিল হয়েছে, তা নিয়ে মতভেদ আছে, আর উৎসগুলো দুই পক্ষের নামই বলে দেয়। কুরতুবী বলেন, অধিকাংশের মতে এটি মাদানী, আর এর আয়াত আঠারোটি। ইবন কাসীরও একে মাদানী বলেন, তবে 'বলা হয়' কথাটি জুড়ে মাক্কী হওয়ার মতটিও আনেন। কুরতুবী জানান, যাহহাক একে মাক্কী বলতেন, আর কালবীর মতে এর কিছু মাক্কী, কিছু মাদানী। বাগাভী শিরোনামে একে মাদানী লেখেন। তারপর আতা থেকে বর্ণনা করেন যে সূরাটি মাক্কী, শুধু তিনটি আয়াত বাদে। সেগুলো শুরু হয় ইয়া আইয়ুহাল্লাযীনা আমানূ ইন্না মিন আযওয়াজিকুম ওয়া আওলাদিকুম দিয়ে, চলে শেষ পর্যন্ত।"
          },
          {
            "en": "Al-Qurtubi gives a close view from Ibn 'Abbas (RA): the surah came down in Makka except for verses at its end, which came down in Madina in connection with 'Awf ibn Malik al-Ashja'i, from 64:14 to the close. That account belongs to 64:14 and is left to it. Neither al-Qurtubi nor Ibn Kathir argues for one position against the other; each gives Madinan first and records the other view. This article leaves the question where they leave it.",
            "bn": "কুরতুবী ইবন আব্বাস (রাঃ) থেকে কাছাকাছি একটি মত আনেন। তাঁর মতে সূরাটি মক্কায় নাযিল হয়েছে, শেষের কয়েকটি আয়াত বাদে। সেগুলো মদীনায় নাযিল হয়েছে আওফ ইবন মালিক আল-আশজাঈ (রাঃ)-এর প্রসঙ্গে, ৬৪:১৪ থেকে সূরার শেষ পর্যন্ত। সে ঘটনা ৬৪:১৪ আয়াতের বিষয়, তাই সেখানেই থাকল। কুরতুবী বা ইবন কাসীর কেউই দুই মতের মধ্যে ফয়সালা করেননি। দুজনেই আগে মাদানী বলেছেন, তারপর অন্য মতটিও লিখে রেখেছেন। এ প্রবন্ধও প্রশ্নটি সেখানেই রেখে দিচ্ছে, যেখানে তাঁরা রেখেছেন।"
          },
          {
            "en": "Ibn Kathir also relays, through at-Tabarani, a report raised to the Prophet ﷺ that links this surah to every newborn child. He does not let it stand: he calls it gharib jiddan, bal munkar, very strange, indeed munkar, a report to be rejected. Al-Qurtubi carries a similar report from 'Abdullah ibn 'Umar without comment. On Ibn Kathir's verdict it is not treated here as a virtue of the surah, and its wording is not given.",
            "bn": "ইবন কাসীর তাবারানীর সূত্রে নবী ﷺ-এর নামে বর্ণিত একটি রিওয়ায়াতও আনেন, যা এ সূরাকে প্রতিটি নবজাতকের সঙ্গে যুক্ত করে। কিন্তু তিনি সেটিকে টিকতে দেন না। তাঁর ভাষায় এটি গারীব জিদ্দান, বাল মুনকার: খুবই অদ্ভুত, বরং প্রত্যাখ্যাত। কুরতুবী আবদুল্লাহ ইবন উমার (রাঃ) থেকে একই রকম একটি বর্ণনা কোনো মন্তব্য ছাড়াই উল্লেখ করেন। ইবন কাসীরের এ রায়ের কারণে এখানে রিওয়ায়াতটিকে সূরার ফযীলত হিসেবে ধরা হয়নি, আর এর ভাষ্যও উদ্ধৃত করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Prostrating Before Its Maker",
          "bn": "স্রষ্টার সামনে সিজদায়"
        },
        "p": [
          {
            "en": "At-Tabari reads yusabbihu through two other verbs. Whatever is in the seven heavens and in the earth of His creation, he writes, yasjudu lahu wa yu'azzimuhu: prostrates to Him and magnifies Him. In his gloss the glorification is not only something said; it is a posture and a regard. Al-Qurtubi relays from Ibn 'Abbas (RA) a near reading: salla lillah, has prayed to Allah, whatever is in the heavens of the angels He created and whatever is in the earth, of anything that has a soul or has none.",
            "bn": "তাবারী ইউসাব্বিহু শব্দটি বোঝান আরও দুটি ক্রিয়া দিয়ে। সাতটি আসমানে আর যমীনে তাঁর যত সৃষ্টি আছে, তারা ইয়াসজুদু লাহু ওয়া ইউআযযিমুহু: তাঁকে সিজদা করে আর তাঁর মহিমা স্বীকার করে। তাঁর ব্যাখ্যায় তাসবীহ শুধু মুখের কথা নয়। তা একই সঙ্গে দেহের ভঙ্গি আর অন্তরের সম্মান। কুরতুবী ইবন আব্বাস (রাঃ) থেকে কাছাকাছি একটি অর্থ আনেন: সাল্লা লিল্লাহ, আল্লাহর উদ্দেশে সালাত আদায় করেছে। আসমানে তাঁর সৃষ্ট ফেরেশতারা, আর যমীনে যা কিছু আছে, প্রাণ থাকুক বা না থাকুক।"
          },
          {
            "en": "Al-Muyassar keeps to the root sense: everything in the heavens and the earth yunazzihu Allah, declares Him clear of whatever does not befit Him. Between them the readings cover an act, prostration or prayer; an attitude, magnifying; and a content, declaring Him above every flaw. How a stone or a tree glorifies, by real speech or by the silent witness of being made, al-Qurtubi weighs at length here and settles on real glorification by all things. The arguments are set out at 62:1 and 17:44 and are not retold.",
            "bn": "মুয়াসসার শব্দমূলের অর্থেই থাকে: আসমান ও যমীনের সব কিছু ইউনাযযিহু, আল্লাহকে এমন সব কিছু থেকে মুক্ত ঘোষণা করে যা তাঁর শানে মানায় না। তিন ব্যাখ্যা মিলে তাসবীহের তিনটি দিক ধরা পড়ে। একটি কাজ: সিজদা বা সালাত। একটি মনোভাব: মহিমা স্বীকার। আর একটি কথা: তাঁকে সব ত্রুটির ঊর্ধ্বে ঘোষণা। পাথর বা গাছ কীভাবে তাসবীহ করে, সত্যিকারের উচ্চারণে নাকি সৃষ্ট হওয়ার নীরব সাক্ষ্যে, কুরতুবী এখানে তা বিস্তারিত তুলনা করেন। তাঁর সিদ্ধান্ত, সব কিছুই সত্যিকার অর্থে তাসবীহ করে। যুক্তিগুলো ৬২:১ ও ১৭:৪৪ আয়াতের প্রবন্ধে আছে, এখানে আর বলা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Command Still in Force",
          "bn": "যে ফয়সালা কার্যকর হয়েই চলে"
        },
        "p": [
          {
            "en": "Lahu al-mulk, His is the dominion. At-Tabari: His is the dominion of the heavens and the earth, and the authority; His decree in them is madin, carried through, and His command in them is nafidh, in force. Ibn Kathir: He is al-mutasarrif fi jami' al-ka'inat, the One who disposes of all that exists. Al-Muyassar says the same with one word added: His is at-tasarruf al-mutlaq, unrestricted disposal over everything. In all three glosses dominion is not a title held at a distance but a command that is operating in each thing.",
            "bn": "লাহুল মুলক, রাজত্ব তাঁরই। তাবারীর ব্যাখ্যা: আসমান ও যমীনের রাজত্ব তাঁর, ক্ষমতাও তাঁর। সেখানে তাঁর ফয়সালা মাদিন, অর্থাৎ কার্যকর হয়েই চলে, আর তাঁর আদেশ নাফিয, অর্থাৎ বলবৎ। ইবন কাসীর বলেন, তিনি আল-মুতাসাররিফ ফী জামীইল কাইনাত: যা কিছু অস্তিত্বে আছে, সবকিছুর উপর কর্তৃত্ব চালান তিনিই। মুয়াসসার একই কথা বলে, শুধু একটি শব্দ যোগ করে: সব কিছুর উপর তাঁর কর্তৃত্ব মুতলাক, কোনো সীমায় বাঁধা নয়। তিনটি ব্যাখ্যাতেই রাজত্ব দূর থেকে ধরে রাখা কোনো উপাধি নয়। প্রতিটি জিনিসের ভেতরে তাঁর আদেশ সক্রিয়।"
          },
          {
            "en": "As-Sa'di states the consequence: al-mulku kulluhu lillah, fa-la yakhruju makhluqun 'an mulkih, the dominion is all Allah's, so no creature passes out of His dominion. He then says the same of praise: wal-hamdu kulluhu lah, and the praise is all His. The word kullu, all of it, is his, added in his paraphrase of both clauses. The pairing of dominion with power is not confined to this verse; 67:1 opens tabaraka alladhi bi-yadihi al-mulk, wa huwa 'ala kulli shay'in qadir.",
            "bn": "সাদী এর ফলটা বলে দেন: আল-মুলকু কুল্লুহু লিল্লাহ, ফালা ইয়াখরুজু মাখলূকুন আন মুলকিহি। গোটা রাজত্ব আল্লাহর, তাই কোনো সৃষ্টি তাঁর রাজত্বের বাইরে যেতে পারে না। প্রশংসার বেলাতেও তিনি একই কথা বলেন: ওয়াল হামদু কুল্লুহু লাহু, সব প্রশংসাও তাঁর। কুল্লু, অর্থাৎ সবটুকু, শব্দটি তাঁর নিজের। দুই বাক্যাংশের ব্যাখ্যাতেই তিনি এটি জুড়েছেন। রাজত্ব আর ক্ষমতার এই জোড় শুধু এ আয়াতে নয়। ৬৭:১ আয়াতের শুরুতেও আছে: তাবারাকাল্লাযী বিয়াদিহিল মুলক, ওয়া হুয়া আলা কুল্লি শাইয়িন কাদীর।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Praise, and for What",
          "bn": "কার প্রশংসা, কীসের জন্য"
        },
        "p": [
          {
            "en": "Wa lahu al-hamd, and His is the praise. Whose praise, and for what? The commentators answer from different sides. At-Tabari looks at those who praise. His, he says, is the praise of every creature in the heavens and the earth, because all of them la ya'rifuna al-khayra illa minhu, know good only from Him, and they have no provider besides Him; so the praise of all of them is His. On this reading praise is the answer of those who have received everything they have from one hand.",
            "bn": "ওয়া লাহুল হামদ, প্রশংসাও তাঁরই। কিন্তু কার প্রশংসা, আর কীসের জন্য? তাফসীরকারেরা উত্তর দেন ভিন্ন ভিন্ন দিক থেকে। তাবারী তাকান প্রশংসাকারীদের দিকে। তাঁর কথায়, আসমান ও যমীনের প্রতিটি সৃষ্টির প্রশংসা তাঁরই প্রাপ্য। কারণ তারা কেউ লা ইয়া'রিফূনাল খাইরা ইল্লা মিনহু, কল্যাণ চেনে কেবল তাঁরই কাছ থেকে, আর তিনি ছাড়া তাদের কোনো রিযিকদাতা নেই। তাই সবার প্রশংসা তাঁর। এ ব্যাখ্যায় প্রশংসা হলো তাদের জবাব, যারা যা কিছু পেয়েছে সব একই হাত থেকে পেয়েছে।"
          },
          {
            "en": "As-Sa'di looks at the One praised and names three grounds. He is praised for the attributes of perfection that are His; for what He has brought into being; and for the rulings He has legislated and the blessings He has bestowed. Ibn Kathir's gloss is close to the second ground and wider in one word: al-mahmud 'ala jami' ma yakhluquhu wa yuqaddiruh, praised for all that He creates and decrees. Al-Muyassar's phrase is the plainest: His is ath-thana' al-hasan al-jamil, the good and beautiful praise.",
            "bn": "সাদী তাকান যাঁর প্রশংসা করা হয় তাঁর দিকে, আর তিনটি কারণ বলেন। এক, তাঁর পূর্ণতার গুণাবলির জন্য প্রশংসা। দুই, তিনি যা অস্তিত্বে এনেছেন তার জন্য। তিন, তিনি যে বিধান দিয়েছেন আর যে নিয়ামত দান করেছেন তার জন্য। ইবন কাসীরের ব্যাখ্যা দ্বিতীয় কারণের কাছাকাছি, তবে একটি শব্দে তা আরও প্রশস্ত: আল-মাহমূদু আলা জামীই মা ইয়াখলুকুহু ওয়া ইউকাদ্দিরুহু। তিনি যা সৃষ্টি করেন আর যা নির্ধারণ করেন, সবকিছুর জন্যই প্রশংসিত। মুয়াসসারের কথা সবচেয়ে সরল: সুন্দর ও উত্তম প্রশংসা তাঁরই।"
          },
          {
            "en": "The difference lies in the angle, not in a dispute. At-Tabari grounds the praise in what creatures receive; as-Sa'di grounds it first in who Allah is, then in what He makes and gives. As-Sa'di also says these opening verses describe the breadth of His freedom from need and the need of every creature for Him. The surah returns to the word five verses on: 64:6 ends wallahu ghaniyyun hamid, and Allah is Free of need and Praiseworthy, after a people turned away from their messengers. It describes them and licenses nothing against any living person or community.",
            "bn": "এ পার্থক্য দৃষ্টিকোণের, মতবিরোধের নয়। তাবারী প্রশংসার ভিত্তি খোঁজেন সৃষ্টি যা পায় তার মধ্যে। সাদী প্রথমে খোঁজেন আল্লাহ কে তার মধ্যে, তারপর তিনি যা সৃষ্টি করেন ও দান করেন তার মধ্যে। সাদী আরও বলেন, সূরার শুরুর এ আয়াতগুলো তাঁর অমুখাপেক্ষিতার বিশালতা আর প্রতিটি সৃষ্টির তাঁর প্রতি মুখাপেক্ষিতার কথা বলে। পাঁচ আয়াত পরে শব্দটি আবার ফিরে আসে। একদল মানুষ তাদের রসূলদের থেকে মুখ ফিরিয়ে নিলে ৬৪:৬ আয়াত শেষ হয় ওয়াল্লাহু গানিয়্যুন হামীদ দিয়ে: আল্লাহ অমুখাপেক্ষী, প্রশংসিত। আয়াতটি শুধু তাদের বর্ণনা দেয়, আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুর অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Stands in the Way",
          "bn": "কিছুই পথ আটকায় না"
        },
        "p": [
          {
            "en": "Wa huwa 'ala kulli shay'in qadir, and He is over all things competent. At-Tabari unfolds qadir into a list. He creates what He wills and causes to die whom He wills; He enriches whom He wants and makes poor whom He wills; He honours whom He wills and humbles whom He wills. Nothing He wants is beyond Him, he says, because He has the complete power with which nothing can frustrate Him. The list runs through what fills a human life, its beginning, its means, its standing and its end, and puts each in one hand.",
            "bn": "ওয়া হুয়া আলা কুল্লি শাইয়িন কাদীর, আর তিনি সব কিছুর উপর ক্ষমতাবান। তাবারী কাদীর শব্দটি খুলে একটি তালিকা দেন। তিনি যা চান সৃষ্টি করেন, যাকে চান মৃত্যু দেন। যাকে চান ধনী করেন, যাকে চান অভাবী করেন। যাকে চান সম্মান দেন, যাকে চান লাঞ্ছিত করেন। তাবারী বলেন, তিনি যা চান তার কিছুই তাঁর সাধ্যের বাইরে নয়, কারণ তাঁর ক্ষমতা পরিপূর্ণ, কোনো কিছুই তাঁকে অক্ষম করতে পারে না। তালিকাটি মানুষের জীবনের শুরু, জীবিকা, মর্যাদা আর শেষ, সবকিছু ছুঁয়ে যায়, আর সব রাখে একই হাতে।"
          },
          {
            "en": "Ibn Kathir puts it as two sentences that leave nothing between them: mahma arada kana bila mumani' wa la mudafi', whatever He wills comes to be, with no one to prevent it or push it back; wa ma lam yasha' lam yakun, and what He does not will does not come to be. As-Sa'di adds the scope: His power is shamila, all-embracing; no existing thing passes outside it, and nothing He wants is beyond Him. The three readings agree. Each looks at the same clause from a different side.",
            "bn": "ইবন কাসীর কথাটি বলেন দুই বাক্যে, মাঝখানে কিছুই না রেখে। মাহমা আরাদা কানা বিলা মুমানিইন ওয়ালা মুদাফি: তিনি যা চান তা হয়, কেউ তা ঠেকাতে বা ফেরাতে পারে না। ওয়া মা লাম ইয়াশা লাম ইয়াকুন: আর যা তিনি চান না, তা হয় না। সাদী এর পরিধি বলে দেন। তাঁর ক্ষমতা শামিলা, সবকিছু ঘিরে রাখে। কোনো অস্তিত্বশীল জিনিস তার বাইরে যায় না, আর তিনি যা চান তার কিছুই তাঁকে অক্ষম করে না। তিনটি ব্যাখ্যাই একমত। প্রত্যেকে একই বাক্যাংশ দেখেন ভিন্ন দিক থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Clauses on the Tongue",
          "bn": "জিহ্বায় এ আয়াতের বাক্য"
        },
        "p": [
          {
            "en": "No commentary fetched for this verse attaches a sound hadith to it. The newborn report is rejected by Ibn Kathir, and the narrations al-Qurtubi gathers here bear on the glorification of things in general. Two sound narrations in Sahih al-Bukhari are not attached to the verse either, but they carry its last three clauses word for word, inside the words of tawhid: la ilaha illa Allah wahdahu la sharika lah, lahu al-mulk wa lahu al-hamd wa huwa 'ala kulli shay'in qadir.",
            "bn": "এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। নবজাতক বিষয়ক রিওয়ায়াতটি ইবন কাসীর প্রত্যাখ্যান করেছেন। আর কুরতুবী এখানে যেসব বর্ণনা এনেছেন, সেগুলো সাধারণভাবে সৃষ্টির তাসবীহ নিয়ে। সহীহ বুখারীর দুটি সহীহ হাদীসও এ আয়াতের সঙ্গে যুক্ত নয়। তবে সেগুলোতে আয়াতের শেষ তিনটি বাক্যাংশ হুবহু এসেছে, তাওহীদের বাণীর ভেতরে: লা ইলাহা ইল্লাল্লাহু ওয়াহদাহু লা শারীকা লাহু, লাহুল মুলকু ওয়া লাহুল হামদু ওয়া হুয়া আলা কুল্লি শাইয়িন কাদীর।"
          },
          {
            "en": "Al-Bukhari (6403) records from Abu Huraira (RA) that Allah's Messenger ﷺ said: Whoever says: \"La ilaha illal-lah wahdahu la sharika lahu, lahu-l-mulk wa lahul- hamd wa huwa 'ala kulli shai'in qadir,\" one hundred times will get the same reward as given for manumitting ten slaves; and one hundred good deeds will be written in his accounts, and one hundred sins will be deducted from his accounts, and it (his saying) will be a shield for him from Satan on that day till night, and nobody will be able to do a better deed except the one who does more than he.",
            "bn": "বুখারী (৬৪০৩) আবূ হুরায়রা (রাঃ) থেকে একটি হাদীস বর্ণনা করেন। রসূলুল্লাহ ﷺ বলেছেন: যে ব্যক্তি দিনে একশো বার বলে, লা ইলাহা ইল্লাল্লাহু ওয়াহদাহু লা শারীকা লাহু, লাহুল মুলকু ওয়া লাহুল হামদু ওয়া হুয়া আলা কুল্লি শাইয়িন কাদীর, তার জন্য তা দশজন দাস মুক্ত করার সমান হবে। তার জন্য একশো নেকি লেখা হবে, তার একশো গুনাহ মুছে দেওয়া হবে, আর সেদিন সন্ধ্যা পর্যন্ত তা তাকে শয়তান থেকে রক্ষা করবে। কেউ তার চেয়ে উত্তম কিছু নিয়ে আসতে পারবে না, তবে যে এর চেয়ে বেশি আমল করে সে ছাড়া (আমাদের অনুবাদ)।"
          },
          {
            "en": "Al-Bukhari (844) also records, through Warrad, the scribe of al-Mughira ibn Shu'ba (RA), that the Prophet ﷺ used to say after every compulsory prayer the same formula followed by a supplication. In the published English: There is no Deity but Allah, Alone, no Partner to Him. His is the Kingdom and all praise, and Omnipotent is he. O Allah! Nobody can hold back what you gave, nobody can give what You held back, and no struggler's effort can benefit against You. Its second half turns to Allah in direct address and rests on the root Ibn Kathir used for qadir: la mani'a, none to prevent, as in his bila mumani'.",
            "bn": "বুখারী (৮৪৪) মুগীরা ইবন শু'বা (রাঃ)-এর লেখক ওয়াররাদের সূত্রে আরও বর্ণনা করেন যে, নবী ﷺ প্রতিটি ফরয সালাতের পরে একই বাক্যগুলো বলতেন, তারপর একটি দুআ করতেন: আল্লাহ ছাড়া কোনো ইলাহ নেই, তিনি এক, তাঁর কোনো শরীক নেই। রাজত্ব তাঁর, প্রশংসাও তাঁর, আর তিনি সব কিছুর উপর ক্ষমতাবান। হে আল্লাহ, আপনি যা দেন তা ঠেকানোর কেউ নেই, আর যা আটকে রাখেন তা দেওয়ার কেউ নেই। আর আপনার কাছে কোনো সম্পদশালীর সম্পদ কাজে আসে না (আমাদের অনুবাদ)। দুআর দ্বিতীয় ভাগ সরাসরি আল্লাহকে সম্বোধন করে। এতে আছে লা মানিআ, ঠেকানোর কেউ নেই। কাদীরের ব্যাখ্যায় ইবন কাসীর এ শব্দমূলই ব্যবহার করেছেন: বিলা মুমানি।"
          }
        ]
      },
      {
        "h": {
          "en": "From All Things to You",
          "bn": "সব কিছু থেকে আপনার দিকে"
        },
        "p": [
          {
            "en": "The verse speaks of everything; the verse after it turns to its hearers. 64:2 begins huwa alladhi khalaqakum, He it is who created you, and divides them at once: among you is the disbeliever and among you is the believer. The opening sets all creation glorifying, and the very next verse says that among those addressed the response divides. That verse is only pointed to here, and 64:3, on the heavens made in truth and the forms made good, has its own article.",
            "bn": "এ আয়াত কথা বলে সব কিছু নিয়ে। পরের আয়াত ফিরে তাকায় শ্রোতাদের দিকে। ৬৪:২ শুরু হয় হুয়াল্লাযী খালাকাকুম দিয়ে, তিনিই তোমাদের সৃষ্টি করেছেন। আর সঙ্গে সঙ্গে শ্রোতাদের দুই ভাগ করে: তোমাদের কেউ কাফির, কেউ মু'মিন। সূচনায় গোটা সৃষ্টি তাসবীহে রত। ঠিক পরের আয়াতেই জানা যায়, যাদের সম্বোধন করা হচ্ছে তাদের সাড়া এক রকম নয়। সে আয়াতের দিকে এখানে শুধু ইশারা থাকল। আর সত্যের সঙ্গে আসমান-যমীনের সৃষ্টি ও সুন্দর আকৃতির কথা বলা ৬৪:৩ আয়াতের আলাদা প্রবন্ধ আছে।"
          },
          {
            "en": "The verse contains no command. A reader who believes it is still handed three corrections. What I hold lies inside a dominion that is not mine, where, in at-Tabari's words, His decree is carried through. Whatever good reaches me comes, on his reading, from no other source, so the praise goes back to Him. And what I fear or hope for depends on a will that, as Ibn Kathir puts it, no one can prevent. Whoever repeats the formula after prayer is saying this verse's three clauses back to Him who spoke them.",
            "bn": "আয়াতে কোনো আদেশ নেই। তবু যে পাঠক একে বিশ্বাস করেন, তিনি তিনটি সংশোধন হাতে পান। আমার হাতে যা আছে তা এমন এক রাজত্বের ভেতরে, যা আমার নয়। তাবারীর ভাষায়, সেখানে তাঁর ফয়সালাই কার্যকর। আমার কাছে যত ভালো কিছু আসে, তাবারীর ব্যাখ্যা অনুযায়ী তার উৎস আর কেউ নয়, তাই প্রশংসাও তাঁরই দিকে ফেরে। আর যা নিয়ে আমি ভয় পাই বা আশা করি, তা এমন এক ইচ্ছার উপর নির্ভর করে, ইবন কাসীরের কথায় যাকে কেউ ঠেকাতে পারে না। সালাতের পরে যে এ বাক্যগুলো বলে, সে এ আয়াতের তিনটি বাক্যাংশই ফিরিয়ে দিচ্ছে যিনি বলেছেন তাঁর কাছে।"
          }
        ]
      }
    ]
  },
  "64:2": {
    "sections": [
      {
        "h": {
          "en": "One Maker Behind Both Answers",
          "bn": "দুই সাড়ার পেছনে এক স্রষ্টা"
        },
        "p": [
          {
            "en": "Huwa alladhi khalaqakum fa-minkum kafirun wa minkum mu'min, wallahu bima ta'maluna basir: it is He who created you, and among you is a disbeliever, and among you is a believer, and Allah sees what you do. The verse has eleven Arabic words in three steps. First comes one act of Allah, creating. Then come two kinds of people, each introduced by minkum, among you. Last comes a sentence about deeds, with Allah as the One who sees them.",
            "bn": "হুয়াল্লাযী খালাকাকুম ফামিনকুম কাফিরুওঁ ওয়া মিনকুম মু'মিন, ওয়াল্লাহু বিমা তা'মালূনা বাসীর: তিনিই তোমাদের সৃষ্টি করেছেন, অতঃপর তোমাদের মধ্যে কেউ কাফির, কেউ মুমিন, আর তোমরা যা করো আল্লাহ তা দেখেন। আরবিতে ১১টি শব্দ, আর তাতে তিনটি ধাপ। প্রথমে আল্লাহর একটি কাজ: সৃষ্টি করা। তারপর দুই ধরনের মানুষ, দুজনের আগেই আছে মিনকুম, তোমাদের মধ্যে। সবশেষে আমলের কথা, যা আল্লাহ দেখছেন।"
          },
          {
            "en": "Four verses of the Qur'an open with the same three words, huwa alladhi khalaqakum. In 6:2 the next words are of clay, in 7:189 of a single soul, in 40:67 of dust. Here no material is named. The sentence goes straight from being created to how the created respond. The comparison is this reflection's own. At-Tabari hears the address as wide as it can be, O people, so the you that was created is the same you that is then found to hold both the one who denies and the one who believes.",
            "bn": "হুয়াল্লাযী খালাকাকুম, এই তিনটি শব্দ দিয়ে কুরআনের চারটি আয়াত শুরু হয়েছে। ৬:২ আয়াতে এর পরেই আসে মাটির কথা, ৭:১৮৯ আয়াতে একটি প্রাণের কথা, ৪০:৬৭ আয়াতে ধূলিমাটির কথা। এখানে কোনো উপাদানের নাম নেই। সৃষ্টির কথা বলেই বাক্যটি চলে যায় সৃষ্ট মানুষ কী সাড়া দিল সেদিকে। তুলনাটা এ লেখার নিজের। তাবারীর ব্যাখ্যায় সম্বোধনটা সবার জন্য: হে মানুষ। তাই যাদের সৃষ্টি করা হলো, তাদেরই মধ্যে পাওয়া যায় অস্বীকারকারীকেও, ঈমানদারকেও।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Denier Denies",
          "bn": "অস্বীকারকারী কী অস্বীকার করে"
        },
        "p": [
          {
            "en": "Kafir and mu'min stand here without an object. The verse does not say disbeliever in what, or believer in what. At-Tabari fills the gap from the words just before. Among you, he writes, is one who disbelieves in his Creator and in the fact that He created him; and among you is one who affirms Him and is certain that He is his Creator and Maker. On this gloss the first half of the verse states a fact, and the second half tells us that people part ways over that very fact.",
            "bn": "কাফির আর মুমিন, শব্দ দুটো এখানে একা দাঁড়িয়ে আছে। কিসে অবিশ্বাস, কিসে বিশ্বাস, আয়াত তা খুলে বলে না। তাবারী সেই ফাঁক ভরেন ঠিক আগের কথা দিয়ে। তিনি লেখেন, তোমাদের মধ্যে কেউ তার স্রষ্টাকে অস্বীকার করে, আর তিনি যে তাকে সৃষ্টি করেছেন তা-ও অস্বীকার করে। আবার তোমাদের মধ্যে কেউ তাঁকে সত্য বলে মানে, নিশ্চিত জানে যে তিনিই তার স্রষ্টা ও নির্মাতা। এ ব্যাখ্যায় আয়াতের প্রথম অংশ একটা সত্য জানায়, আর দ্বিতীয় অংশ বলে, ঠিক সেই সত্যকে ঘিরেই মানুষ দুই দিকে গেছে।"
          },
          {
            "en": "Al-Baghawi records a reading close to this one among others, introduced only with it is said. Al-Muyassar words the matter more widely. Some of you, it says, deny His right to be worshipped, and some of you affirm Him and act by His law. At-Tabari keeps the eye on who made us; al-Muyassar moves it to who is worshipped, and adds practice to belief. The second also prepares the ear for the last part of the verse, which is about what people do.",
            "bn": "বাগাভী অন্য কয়েকটি মতের সঙ্গে এর কাছাকাছি একটি ব্যাখ্যাও আনেন, শুধু 'বলা হয়' বলে। মুয়াসসারের কথা আরেকটু ছড়ানো: তোমাদের কেউ তাঁর ইবাদতের হককে অস্বীকার করে, আর কেউ তাঁকে সত্য বলে মানে ও তাঁর শরীয়ত অনুযায়ী আমল করে। তাবারী নজর রাখেন, কে আমাদের বানিয়েছেন সেদিকে। মুয়াসসার নিয়ে যায় ইবাদত কার জন্য সেদিকে, আর বিশ্বাসের সঙ্গে আমলকেও জুড়ে দেয়। মুয়াসসারের কথা আয়াতের শেষ অংশের জন্য কানও তৈরি করে দেয়, যেখানে প্রসঙ্গ মানুষের কাজ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Pause After 'Created You'",
          "bn": "'সৃষ্টি করেছেন' বলে একটু থামা"
        },
        "p": [
          {
            "en": "How does the creating relate to the two kinds of people? One answer turns on where the sentence rests. A group of scholars, in al-Qurtubi and al-Baghawi, say that Allah created the creation, and then they disbelieved and believed. For them, al-Qurtubi explains, the statement is complete at He created you, and what follows describes people by what they themselves do. They compare 24:45: Allah created every creature from water, and some of them walk on their bellies. Allah created them, and the walking is their act.",
            "bn": "সৃষ্টির সঙ্গে এই দুই ধরনের মানুষের সম্পর্ক কী? একটা উত্তর নির্ভর করে বাক্যটা কোথায় গিয়ে থামে তার উপর। কুরতুবী ও বাগাভী একদল আলেমের কথা আনেন: আল্লাহ সৃষ্টিকে সৃষ্টি করেছেন, তারপর তারা কুফরি করেছে, ঈমান এনেছে। কুরতুবী বুঝিয়ে বলেন, তাঁদের মতে 'তিনি তোমাদের সৃষ্টি করেছেন' পর্যন্ত এসে কথা পূর্ণ হয়ে যায়। পরের অংশ মানুষের পরিচয় দেয় তাদের নিজেদের কাজ দিয়ে। তাঁরা তুলনা করেন ২৪:৪৫ আয়াতের সঙ্গে: আল্লাহ সব প্রাণী পানি থেকে সৃষ্টি করেছেন, তাদের কেউ পেটে ভর দিয়ে চলে। সৃষ্টি করেছেন আল্লাহ, আর চলাটা তাদের কাজ।"
          },
          {
            "en": "Al-Qurtubi says al-Husayn ibn al-Fadl chose this view, and gives his reasoning: had Allah created them as believers and disbelievers, He would not have described them by their own act in saying among you is a disbeliever and among you is a believer. Those who hold it also bring the hadith that every child is born upon the fitra, worded at 7:172. Ma'arif al-Qur'an reads along the same line. The particle fa, it says, marks one thing after another: there were no disbelievers when creation began, and the division came later, through the free will and choice Allah gave.",
            "bn": "কুরতুবী বলেন, হুসাইন ইবনুল ফাদল এ মতটিই বেছে নিয়েছেন। তাঁর যুক্তি, আল্লাহ যদি তাদের মুমিন ও কাফির করেই সৃষ্টি করতেন, তাহলে 'তোমাদের কেউ কাফির, কেউ মুমিন' বলে তাদের নিজেদের কাজ দিয়ে তাদের পরিচয় দিতেন না। এ মতের লোকেরা সেই হাদীসও আনেন, যাতে আছে প্রতিটি শিশু ফিতরার উপর জন্মায়। হাদীসটির ভাষা আছে ৭:১৭২ আয়াতের আলোচনায়। মাআরিফুল কুরআনের ব্যাখ্যাও এই ধারার। সেখানে বলা হয়েছে, ফা অক্ষরটি বোঝায় একটার পরে আরেকটা ঘটা। সৃষ্টির শুরুতে কোনো কাফির ছিল না। ভাগটা এসেছে পরে, আল্লাহর দেওয়া স্বাধীন ইচ্ছা ও পছন্দের পথ ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Known and Willed Beforehand",
          "bn": "আগে থেকেই তাঁর জ্ঞানে, ইচ্ছায়"
        },
        "p": [
          {
            "en": "Another answer begins from Allah's knowledge and will. Al-Qurtubi and al-Baghawi both report from Ibn 'Abbas (RA) that Allah created the children of Adam as believer and disbeliever, and will bring them back so on the Day of Resurrection. The reflection on 7:29 follows that saying further. Ibn Kathir explains the verse in this direction: He created you with this description and willed it for you, so there must be a believer and a disbeliever, and He sees who deserves guidance and who deserves to be left astray.",
            "bn": "আরেক উত্তরের শুরু আল্লাহর জ্ঞান আর ইচ্ছা থেকে। কুরতুবী ও বাগাভী দুজনেই ইবন আব্বাস (রাঃ)-এর কথা আনেন: আল্লাহ আদমসন্তানকে মুমিন ও কাফির হিসেবে সৃষ্টি করেছেন, আর কিয়ামতের দিন সেভাবেই ফিরিয়ে আনবেন। কথাটির বিস্তারিত আলোচনা আছে ৭:২৯ আয়াতে। ইবন কাসীর আয়াতটি এদিক থেকেই বোঝান। তিনিই তোমাদের এই বৈশিষ্ট্যে সৃষ্টি করেছেন আর তোমাদের জন্য তা চেয়েছেন, তাই মুমিনও থাকবে, কাফিরও থাকবে। কে হেদায়েতের যোগ্য আর কে পথহারা থাকার যোগ্য, তা তিনি দেখেন।"
          },
          {
            "en": "Several narrations are set beside the verse on this side. Al-Baghawi brings, through al-Bukhari, Anas's (RA) report of the angel placed over the womb, who asks what is to be written for the child (Bukhari 6595). The reflection on 79:5 quotes it from another place in the same Sahih. He also cites the hadith about the boy in the story of al-Khidr (AS), which belongs to 18:80. At-Tabari's only report here, on the same subject as the angel's, is in the words of Abu Dharr (RA), not raised to the Prophet ﷺ; he adds no judgement on it, so it is only mentioned.",
            "bn": "এ পক্ষে আয়াতের পাশে কয়েকটি বর্ণনাও রাখা হয়েছে। বাগাভী বুখারীর সূত্রে আনাস (রাঃ)-এর হাদীস আনেন: মাতৃগর্ভের দায়িত্বে এক ফেরেশতা আছেন, শিশুটির জন্য কী লেখা হবে তিনি তা জিজ্ঞেস করেন (বুখারী ৬৫৯৫)। ৭৯:৫ আয়াতের আলোচনায় একই সহীহর অন্য জায়গা থেকে হাদীসটি উদ্ধৃত আছে। খিযির (আঃ)-এর কাহিনির সেই বালকের হাদীসও তিনি আনেন, যার জায়গা ১৮:৮০ আয়াতে। তাবারী এখানে একটিমাত্র বর্ণনা এনেছেন, বিষয় ওই ফেরেশতারই কথা। কথাগুলো আবু যর (রাঃ)-এর নিজের, নবী ﷺ পর্যন্ত পৌঁছানো নয়। তাবারী এর মান নিয়ে কিছু বলেননি, তাই এখানে শুধু উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "An Act That Stays Yours",
          "bn": "কাজটা তবু মানুষেরই"
        },
        "p": [
          {
            "en": "A third voice tries to keep both sides in one sentence. Az-Zajjaj, as al-Qurtubi relays him, says that Allah created the disbeliever, and his disbelief is his own act and earning, although Allah is the Creator of disbelief; and He created the believer, and his faith is his own act and earning, although Allah is the Creator of faith. The disbeliever chooses disbelief after being created, because Allah had decreed that for him and known it of him. Al-Qurtubi calls this the best view and says the imams and most of the community hold it.",
            "bn": "তৃতীয় একটি কণ্ঠ দুই দিককে এক বাক্যে ধরে রাখতে চায়। কুরতুবীর বর্ণনায় যাজ্জাজ বলেন, আল্লাহ কাফিরকে সৃষ্টি করেছেন, আর তার কুফরি তার নিজের কাজ ও অর্জন, যদিও কুফরির স্রষ্টাও আল্লাহ। তিনি মুমিনকে সৃষ্টি করেছেন, আর তার ঈমান তার নিজের কাজ ও অর্জন, যদিও ঈমানের স্রষ্টাও আল্লাহ। আল্লাহ সৃষ্টি করার পর কাফির নিজেই কুফরি বেছে নেয়, কারণ আল্লাহ তার জন্য তা নির্ধারণ করেছেন ও তার সম্পর্কে তা জেনেছেন। কুরতুবীর মতে এটিই সবচেয়ে সুন্দর মত, আর ইমামগণ ও উম্মতের অধিকাংশ এর উপর।"
          },
          {
            "en": "Al-Baghawi closes his comment in nearly the same words: each of the two has an earning and a choice, and these are by Allah's decree and will. As-Sa'di says it from the side of what a person is given. Their faith and their disbelief are all by Allah's decree, he writes, and He is the One who willed it, in that He gave them an ability and a will by which they can do whatever they want of what is commanded and forbidden.",
            "bn": "বাগাভীও প্রায় একই ভাষায় আলোচনা শেষ করেন: দুই পক্ষের প্রত্যেকের নিজের অর্জন আছে, নিজের পছন্দ আছে, আর সেই অর্জন ও পছন্দ আল্লাহর নির্ধারণ ও ইচ্ছাতেই। সা'দী কথাটা বলেন মানুষকে কী দেওয়া হয়েছে সেদিক থেকে। তিনি লেখেন, তাদের ঈমান ও কুফরি সবই আল্লাহর ফায়সালা ও তাকদীরে, আর তিনিই তা চেয়েছেন। চেয়েছেন এভাবে যে, তিনি তাদের সামর্থ্য ও ইচ্ছাশক্তি দিয়েছেন। তা দিয়ে আদেশ-নিষেধের ব্যাপারে তারা যা চায় তা-ই করতে পারে।"
          },
          {
            "en": "This page does not rule between these readings. Al-Qurtubi himself ends with a story of restraint. A bedouin came to Basra and was asked what he had to say about the decree. It is a matter, he answered, in which guesses have run to excess and disputants have differed, so our duty is to return whatever is unclear to us of His ruling to what has gone before of His knowledge. He did not pretend to see the join.",
            "bn": "এ লেখা এই মতগুলোর মধ্যে কোনো ফায়সালা দেয় না। কুরতুবী নিজেও শেষ করেন সংযমের এক ঘটনা দিয়ে। এক বেদুইন বসরায় এলে তাকে জিজ্ঞেস করা হলো, তাকদীর নিয়ে আপনি কী বলেন? সে বলল, এ এমন বিষয়, যাতে ধারণা সীমা ছাড়িয়েছে আর তর্ককারীরা নানা মতে ভাগ হয়েছে। তাঁর হুকুমের যেটুকু আমাদের কাছে অস্পষ্ট, তা তাঁর পূর্ব জ্ঞানের কাছে ফিরিয়ে দেওয়াই আমাদের কর্তব্য। দুই দিক কোথায় মিলেছে, তা দেখে ফেলার দাবি সে করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Hidden Inside, Shown Outside",
          "bn": "ভেতরে এক, বাইরে আরেক"
        },
        "p": [
          {
            "en": "Other early readers ask what sort of disbeliever and believer is meant. Abu Sa'id al-Khudri (RA), in al-Baghawi, is reported to have read it across a lifetime: a disbeliever during his life who is a believer at the end, and a believer during his life who is a disbeliever at the end. Ad-Dahhak, in al-Qurtubi, reads it across the skin: one disbelieves in secret and believes in public, like the hypocrite, and one believes in secret and disbelieves in public, like 'Ammar (RA) and those with him. His story, and the faith that stayed in his heart, are told at 16:106.",
            "bn": "প্রথম যুগের আরও কয়েকজন প্রশ্ন করেন, এখানে কেমন কাফির আর কেমন মুমিনের কথা বলা হচ্ছে। বাগাভীর কিতাবে আবু সাঈদ খুদরী (রাঃ) থেকে বর্ণিত ব্যাখ্যা গোটা জীবন জুড়ে: কেউ জীবনভর কাফির, শেষে মুমিন। কেউ জীবনভর মুমিন, শেষে কাফির। কুরতুবীর কিতাবে দাহহাকের ব্যাখ্যা ভেতর আর বাহির নিয়ে: একজন গোপনে কাফির, প্রকাশ্যে মুমিন, যেমন মুনাফিক। আরেকজন গোপনে মুমিন, প্রকাশ্যে কাফির, যেমন আম্মার (রাঃ) ও তাঁর সঙ্গীরা। তাঁর কাহিনি, আর অন্তরে ঈমান কীভাবে অটল ছিল, সে কথা আছে ১৬:১০৬ আয়াতে।"
          },
          {
            "en": "'Ata' ibn Abi Rabah takes the two words to rain. One disbelieves in Allah and believes in the stars, and one believes in Allah and disbelieves in the stars; al-Qurtubi adds that he means the matter of crediting rain to star-settings. The narration from Hudaybiyya that uses such words is quoted at 10:21. Al-Hasan hears a third person left unsaid, the fasiq, the disobedient one, since the wording already points to him. Others answer that nothing has been left out, because the purpose was to mention the two ends.",
            "bn": "আতা ইবন আবী রাবাহ শব্দ দুটোকে নিয়ে যান বৃষ্টির প্রসঙ্গে। কেউ আল্লাহকে অস্বীকার করে নক্ষত্রে বিশ্বাস করে, কেউ আল্লাহর উপর ঈমান রেখে নক্ষত্রকে অস্বীকার করে। কুরতুবী বুঝিয়ে দেন, তিনি বলছেন নক্ষত্রের উদয়-অস্তকে বৃষ্টির কৃতিত্ব দেওয়ার কথা। হুদায়বিয়ার যে হাদীসে এমন কথা আছে, তা উদ্ধৃত হয়েছে ১০:২১ আয়াতে। হাসানের মতে এখানে তৃতীয় একজন উহ্য আছে: ফাসিক, অর্থাৎ নাফরমান। বাক্যের ধরনই তার দিকে ইশারা করে। অন্যরা বলেন, কিছুই বাদ পড়েনি, উদ্দেশ্য ছিল দুই প্রান্তের কথা বলা।"
          }
        ]
      },
      {
        "h": {
          "en": "Endings No Onlooker Can Read",
          "bn": "যে শেষ দর্শকের চোখে পড়ে না"
        },
        "p": [
          {
            "en": "Al-Qurtubi brings two more narrations that turn the verse towards endings. One, from Abu Sa'id al-Khudri (RA), describes people who are born and live on one side and die on the other, as well as those who never cross; at-Tirmidhi records it inside a long sermon (2191) and grades it hasan. The other is in Sahih Muslim (112), from Sahl ibn Sa'd (RA). In gist, a man may do what looks to people like the work of Paradise, or of the Fire, and belong to the other. The event behind it is told at 38:74.",
            "bn": "কুরতুবী আরও দুটি বর্ণনা আনেন, যা আয়াতটিকে নিয়ে যায় জীবনের শেষের দিকে। একটি আবু সাঈদ খুদরী (রাঃ) থেকে। তাতে এমন মানুষের কথা আছে, যারা এক দিকে জন্মায় ও বাঁচে, কিন্তু মারা যায় অন্য দিকে। যারা কখনো দিক বদলায় না, তাদের কথাও আছে। তিরমিযী এটি এনেছেন এক দীর্ঘ খুতবার ভেতরে (২১৯১), আর একে হাসান বলেছেন। অন্যটি সহীহ মুসলিমে (১১২), সাহল ইবন সা'দ (রাঃ) থেকে। সারকথা, কারও কাজ মানুষের চোখে জান্নাতিদের মতো মনে হতে পারে, অথবা জাহান্নামিদের মতো, অথচ সে আসলে অন্য দলের। পেছনের ঘটনাটি বলা হয়েছে ৩৮:৭৪ আয়াতের আলোচনায়।"
          },
          {
            "en": "A general narration, which none of the commentaries read here ties to this verse, says the same about time. Muslim records it in his Sahih (2651) from Abu Hurayra (RA), who reported Allah's Messenger ﷺ as saying: \"Verily, a man would perform the deeds of the people of Paradise for a long time, then his deeds would be concluded with the deeds of the people of Hell. And verily, a man would perform the deeds of the people of Hell for a long time, and then his deeds would be concluded with the deeds of the people of Paradise.\"",
            "bn": "সময়ের দিক থেকে একই কথা বলে একটি সাধারণ হাদীস। এখানে পড়া কোনো তাফসীর একে এ আয়াতের সঙ্গে জোড়েনি। মুসলিম তাঁর সহীহতে (২৬৫১) আবু হুরায়রা (রাঃ) থেকে এনেছেন, আল্লাহর রাসূল ﷺ বলেছেন: \"নিশ্চয়ই কোনো লোক দীর্ঘকাল জান্নাতিদের আমল করে, তারপর তার আমলের সমাপ্তি হয় জাহান্নামিদের আমল দিয়ে। আর নিশ্চয়ই কোনো লোক দীর্ঘকাল জাহান্নামিদের আমল করে, তারপর তার আমলের সমাপ্তি হয় জান্নাতিদের আমল দিয়ে।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "The hadith cuts in two directions, and both are needed. Whoever has prayed for years has no ground for feeling safe, and whoever has been far away for years has no ground for despair. Nor does it make effort pointless: the close it speaks of is itself made of deeds. If a long stretch of a life does not tell us how it will close, then neither word in this verse is a label to fix on a passer-by after a glance. The verse says such people exist, not that we can sort them.",
            "bn": "হাদীসটি দুই দলকেই কিছু বলে, আর দুটো কথাই দরকার। যে বহু বছর ধরে নামায পড়ছে, তার নিশ্চিন্ত হয়ে বসার কারণ নেই। যে বহু বছর ধরে দূরে, তারও নিরাশ হওয়ার কারণ নেই। চেষ্টা বৃথা, এমন কথাও হাদীসটি বলে না: যে সমাপ্তির কথা এতে আছে, তা-ও তো আমল দিয়েই। জীবনের লম্বা একটা অংশ দেখেও যদি বোঝা না যায় শেষটা কেমন হবে, তাহলে এক নজর দেখে পথের কোনো মানুষের গায়ে এ আয়াতের কোনো শব্দই সেঁটে দেওয়া যায় না। আয়াত বলে, এমন মানুষ আছে। তাদের বাছাই করার কাজ আমাদের, এ কথা বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Then the Verse Mentions Deeds",
          "bn": "তারপর এল আমলের কথা"
        },
        "p": [
          {
            "en": "Wallahu bima ta'maluna basir: and Allah sees what you do. At-Tabari explains that He who created you sees and knows your deeds, that none is hidden from Him, and that He will repay you for them, so beware of opposing His command or His prohibition. Ibn Kathir calls Him a witness over the deeds of His servants, who will repay them in full. Al-Qurtubi reports from the scholars that basir means He who knows the hidden side of things; more on the word is at 2:96.",
            "bn": "ওয়াল্লাহু বিমা তা'মালূনা বাসীর: আর তোমরা যা করো আল্লাহ তা দেখেন। তাবারীর ব্যাখ্যায়, যিনি তোমাদের সৃষ্টি করেছেন, তিনি তোমাদের আমল দেখেন ও জানেন। এর কিছুই তাঁর কাছে লুকানো নয়, আর তিনি এর প্রতিদান দেবেন। কাজেই তাঁর আদেশ বা নিষেধের বিরোধিতা থেকে বেঁচে থাকো। ইবন কাসীর বলেন, তিনি বান্দাদের আমলের সাক্ষী, আর তিনি পুরোপুরি প্রতিদান দেবেন। কুরতুবী আলেমদের থেকে বাসীর শব্দের অর্থ আনেন, যিনি সবকিছুর গোপন দিক জানেন। শব্দটি নিয়ে আরও কথা আছে ২:৯৬ আয়াতের আলোচনায়।"
          },
          {
            "en": "Al-Qurtubi also passes on a less familiar reading, with it is said: Allah is basir of His servants in the sense that He makes them see, having created in them the means and the strength to perceive. Set at the end of this verse, that reading puts another gift beside being created. The link is this reflection's own, but it sharpens the question: a person given sight has been given something to answer with. 64:3 goes on to the form He gave.",
            "bn": "কুরতুবী কম পরিচিত আরেকটি ব্যাখ্যাও আনেন, 'বলা হয়' বলে: আল্লাহ বান্দাদের ব্যাপারে বাসীর এই অর্থে যে, তিনি তাদের দেখতে দেন। দেখার উপকরণ আর শক্তি তিনিই তাদের মধ্যে সৃষ্টি করেছেন। এ আয়াতের শেষে বসালে এই ব্যাখ্যা সৃষ্টির নিয়ামতের পাশে আরেকটি নিয়ামত এনে রাখে। যোগসূত্রটা এ লেখার নিজের, তবে প্রশ্নটা এতে আরও ধারালো হয়। যাকে দৃষ্টি দেওয়া হয়েছে, সাড়া দেওয়ার উপায়ও তো তাকে দেওয়া হয়েছে। এরপর ৬৪:৩ আয়াত বলে তাঁর দেওয়া আকৃতির কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "No List in My Hand",
          "bn": "আমার হাতে কোনো তালিকা নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: human beings, all made by one Lord, among whom some disbelieve and some believe. It names nobody, and it licenses nothing against any living person or community. It gives no one the right to pronounce on a neighbour's heart or to announce a stranger's end. Nor is it an excuse, as though a person could point to what was written and put down the choice that az-Zajjaj, al-Baghawi and as-Sa'di, while affirming the decree, leave in his hands.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বলার তা-ই বলছে: সব মানুষের স্রষ্টা একজন, আর তাদের মধ্যে কেউ কুফরি করে, কেউ ঈমান আনে। আয়াতে কারও নাম নেই। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। প্রতিবেশীর অন্তর নিয়ে রায় দেওয়ার, বা অচেনা কারও শেষ পরিণতি ঘোষণা করার অধিকারও কাউকে দেয় না। আয়াতটি অজুহাতও নয়। যাজ্জাজ, বাগাভী ও সা'দী তাকদীর মেনেই পছন্দটা মানুষের হাতে রেখেছেন। 'লেখা ছিল' বলে সেই পছন্দের দায় নামিয়ে রাখা চলে না।"
          },
          {
            "en": "What is left is close at hand. I did not make myself. Whether my day agrees with that fact is still being decided, in small things: how I earn, what I say when I am angry, whether I thank Him for faith as a gift or wear it as a rank. And because nobody has seen his own ending, the fitting response is a request. Ask to be kept firm. The supplication for that, O Changer of the hearts, is given at 3:8.",
            "bn": "বাকি থাকে যা, তা হাতের কাছেই। আমি নিজেকে বানাইনি। আমার দিনটা সেই সত্যের সঙ্গে মেলে কি না, তা ঠিক হচ্ছে এখনো, ছোট ছোট বিষয়ে: কীভাবে রোজগার করি, রাগলে কী বলি, ঈমানকে দান ভেবে শোকর করি, নাকি মর্যাদার তকমা বানিয়ে পরি। আর নিজের শেষ যেহেতু কেউ দেখেনি, তাই মানানসই সাড়া হলো চাওয়া। অটল থাকার দোয়া করুন। সেই দোয়া, হে অন্তর পরিবর্তনকারী, আছে ৩:৮ আয়াতের আলোচনায়।"
          }
        ]
      }
    ]
  },
  "64:3": {
    "sections": [
      {
        "h": {
          "en": "Nine Words, Three Movements",
          "bn": "নয় শব্দে তিন ধাপ"
        },
        "p": [
          {
            "en": "Khalaqa as-samawati wa-l-arda bi-l-haqqi wa sawwarakum fa-ahsana suwarakum wa ilayhi al-masir: He created the heavens and the earth with the truth, and He formed you and made your forms good, and to Him is the return. Nine Arabic words in three clauses. The first takes in the whole cosmos, the second narrows to the listener's own body, and the third looks ahead to where every listener is going. Wide, then near, then forward: the eye is moved in that order before anything is asked of it.",
            "bn": "খালাকাস সামাওয়াতি ওয়াল আরদা বিল হাক্কি ওয়া সাওওয়ারাকুম ফাআহসানা সুওয়ারাকুম ওয়া ইলাইহিল মাসীর: তিনি আসমান ও যমীন সৃষ্টি করেছেন হক দিয়ে, তোমাদের আকৃতি দিয়েছেন আর সেই আকৃতি সুন্দর করেছেন, আর ফিরে যাওয়া তাঁরই কাছে। আরবিতে নয়টি শব্দ, তিনটি বাক্যাংশ। প্রথমটি গোটা সৃষ্টিজগৎকে ধরে। দ্বিতীয়টি নেমে আসে শ্রোতার নিজের শরীরে। তৃতীয়টি সামনে তাকায়, প্রত্যেক শ্রোতা কোথায় যাচ্ছে সেদিকে। আগে বিস্তার, তারপর নিকট, তারপর সামনের পথ। কিছু চাওয়ার আগে আয়াত চোখকে এই ক্রমে ঘুরিয়ে আনে।"
          },
          {
            "en": "The verse stands in a run that opens the surah. 64:1 says that all in the heavens and the earth glorify Allah, to whom belong the dominion and the praise. 64:2 says it is He who created you, and that among you are the one who disbelieves and the one who believes. As-Sa'di reads 64:3 as the next step: having mentioned the creation of the human being who is charged with commands and prohibitions, Allah now mentions the creation of everything else. He explains the heavens and the earth as their bodies and all that is in them, and says Allah made their creation good.",
            "bn": "সূরার শুরুর একটানা কয়েকটি আয়াতের মধ্যে এর জায়গা। ৬৪:১ বলে, আসমান ও যমীনে যা কিছু আছে সবই আল্লাহর তাসবীহ করে, রাজত্ব তাঁর, প্রশংসাও তাঁর। ৬৪:২ বলে, তিনিই তোমাদের সৃষ্টি করেছেন, আর তোমাদের মধ্যে কেউ কাফির, কেউ মু'মিন। সা'দী ৬৪:৩-কে দেখেন পরের ধাপ হিসেবে। আদেশ-নিষেধের দায় যার কাঁধে, সেই মানুষের সৃষ্টির কথা বলার পর আল্লাহ এবার বাকি সৃষ্টির কথা বলছেন। সা'দীর ব্যাখ্যায় আসমান ও যমীন মানে এদের দেহ আর এদের ভেতরের সবকিছু, আর আল্লাহ এদের সৃষ্টি সুন্দর করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Five Glosses of Bi-l-Haqq",
          "bn": "বিল-হাক্ক: পাঁচ ব্যাখ্যা"
        },
        "p": [
          {
            "en": "What does bi-l-haqq add? The commentators consulted for this verse answer in different words, and they are set side by side here without ranking. Ibn Kathir glosses it as bi-l-'adl wa-l-hikmah, with justice and wisdom; the abridged English Ibn Kathir renders the same pair as with equity and wisdom. At-Tabari has bi-l-'adl wa-l-insaf, with justice and fairness, and he names the heavens as the seven heavens. The Muyassar says Allah created them bi-l-hikmah al-balighah, with consummate wisdom.",
            "bn": "বিল-হাক্ক শব্দটি এখানে কী যোগ করে? এ আয়াতের জন্য যে তাফসীরগুলো সংগ্রহ করা হয়েছে, সেগুলো ভিন্ন ভিন্ন শব্দে এর জবাব দেয়। এখানে সেগুলো পাশাপাশি রাখা হলো, কোনোটাকে ওপরে না তুলে। ইবন কাসীর এর ব্যাখ্যা করেন বিল-আদলি ওয়াল-হিকমাহ, অর্থাৎ ইনসাফ ও হিকমত দিয়ে। সংক্ষিপ্ত ইংরেজি ইবন কাসীরেও একই জোড়া, ন্যায্যতা ও হিকমত। তাবারী বলেন বিল-আদলি ওয়াল-ইনসাফ, ইনসাফ ও ন্যায়বিচার দিয়ে, আর আসমান বলতে তিনি যে সাতটি আসমান বোঝান, তা স্পষ্ট করে দেন। মুয়াসসার বলে, আল্লাহ এগুলো সৃষ্টি করেছেন বিল-হিকমাতিল বালিগাহ, পরিপূর্ণ হিকমত দিয়ে।"
          },
          {
            "en": "As-Sa'di gives bi-l-hikmah wa-l-ghayah al-maqsudah lahu: with wisdom, and with the end He intended for it. The stress there falls on purpose, the heavens and the earth made towards an aim. Al-Qurtubi offers two readings. In the first, He created them truly, a certainty in which there is no doubt. The second he introduces with qila, it is said: the preposition bi here carries the sense of li, so the phrase means for the truth. He then names that truth: that those who did evil be repaid for what they did, and those who did good be rewarded with the best.",
            "bn": "সা'দী বলেন বিল-হিকমাতি ওয়াল-গায়াতিল মাকসূদাতি লাহু: হিকমত দিয়ে, আর সেই লক্ষ্য নিয়ে যা আল্লাহ উদ্দেশ্য করেছেন। তাঁর কথায় জোর পড়ে উদ্দেশ্যের ওপর। আসমান ও যমীন বানানো হয়েছে একটা লক্ষ্যের দিকে। কুরতুবী দুটি ব্যাখ্যা দেন। প্রথমটিতে, আল্লাহ এগুলো সৃষ্টি করেছেন সত্যিই, এমন নিশ্চিতভাবে যাতে কোনো সন্দেহ নেই। দ্বিতীয়টি তিনি আনেন 'বলা হয়' দিয়ে। এ মতে 'বি' অব্যয়টি এখানে 'লি'-এর অর্থে, তাই বাক্যের মানে দাঁড়ায় হকের জন্য। সেই হক কী, তাও তিনি বলে দেন: যারা মন্দ করেছে তাদের কাজের প্রতিফল দেওয়া, আর যারা ভালো করেছে তাদের উত্তম পুরস্কার দেওয়া।"
          },
          {
            "en": "So the one phrase is read as justice, as wisdom, as an intended end, as certainty, and as a reason that points towards recompense. In the texts read here no commentator argues against another; each places the weight on a different side of the same two words. Al-Baghawi, in the text consulted for this verse, reproduces the verse and adds no comment of his own, and Ma'arif al-Qur'an moves straight to the forming clause. The verse itself says only bi-l-haqq; the rest is the reading of those who weighed it.",
            "bn": "তাহলে একই শব্দবন্ধের পাঠ দাঁড়াল ইনসাফ, হিকমত, উদ্দিষ্ট লক্ষ্য, নিশ্চয়তা, আর প্রতিফলের দিকে ইঙ্গিত করা এক কারণ। এখানে যে লেখাগুলো পড়া হয়েছে, তাতে কোনো তাফসীরকার অন্যজনের বিরোধিতা করেননি। প্রত্যেকে একই দুটি শব্দের ভিন্ন এক দিকে ভার রেখেছেন। এ আয়াতের জন্য বাগাভীর যে লেখা পাওয়া গেছে, তাতে তিনি শুধু আয়াতটি উদ্ধৃত করেছেন, নিজের কোনো মন্তব্য যোগ করেননি। মাআরিফুল কুরআন সরাসরি আকৃতি দেওয়ার অংশে চলে যায়। আয়াত নিজে শুধু বলে বিল-হাক্ক। বাকিটা তাঁদের পাঠ, যাঁরা কথাটা ওজন করে দেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Shaper and the Shaping",
          "bn": "আকৃতিদাতা ও তাঁর গড়া"
        },
        "p": [
          {
            "en": "Wa sawwarakum: and He formed you. Al-Qurtubi defines taswir as takhtit and tashkil, the drawing of outlines and the giving of shape. At-Tabari glosses it with another verb: maththalakum fa-ahsana mathalakum, He gave you your likeness and made your likeness good. Ibn Kathir's word is ashkal, shapes: He made your shapes good. The Muyassar folds the two verbs into one phrase: He created you in the best of forms.",
            "bn": "ওয়া সাওওয়ারাকুম: আর তিনি তোমাদের আকৃতি দিয়েছেন। কুরতুবী তাসবীরের সংজ্ঞা দেন তাখতীত ও তাশকীল দিয়ে, অর্থাৎ রেখা টানা আর গড়ন দেওয়া। তাবারী অন্য একটি ক্রিয়া দিয়ে ব্যাখ্যা করেন: মাছছালাকুম ফাআহসানা মাছালাকুম, তিনি তোমাদের অবয়ব দিয়েছেন, আর সেই অবয়ব সুন্দর করেছেন। ইবন কাসীরের শব্দ আশকাল, মানে গড়ন। তিনি বলেন, আল্লাহ তোমাদের গড়ন সুন্দর করেছেন। মুয়াসসার দুটি ক্রিয়াকে এক কথায় বেঁধে দেয়: তিনি তোমাদের সৃষ্টি করেছেন সবচেয়ে সুন্দর আকৃতিতে।"
          },
          {
            "en": "Ma'arif al-Qur'an begins from a name. Shaping the figures of creatures, it says, is one of the exclusive attributes of Allah, which is why al-Musawwir, the Shaper, is among His names. It then calls the giving of shape one of the Divine blessings the verse mentions, and notes that fa-ahsana suwarakum follows it at once. On that reading the clause names a favour twice: once for being formed at all, and once for being formed well. Neither part is something the one formed did for himself.",
            "bn": "মাআরিফুল কুরআন শুরু করে আল্লাহর একটি নাম থেকে। মাআরিফের ভাষায়, সৃষ্টির আকৃতি গড়া একান্তভাবে আল্লাহরই গুণ। এ কারণেই আল-মুসাওয়ির, আকৃতিদাতা, তাঁর নামগুলোর একটি। এরপর মাআরিফ বলে, আকৃতি দেওয়াকে আয়াতটি আল্লাহর নিয়ামতের মধ্যে গুনেছে, আর ঠিক তার পরেই এসেছে ফাআহসানা সুওয়ারাকুম। এ পাঠে বাক্যাংশটি অনুগ্রহের কথা বলে দুবার: একবার আকৃতি পাওয়ার জন্য, আরেকবার সুন্দর আকৃতি পাওয়ার জন্য। যাকে গড়া হলো, এর কোনোটাই সে নিজে নিজের জন্য করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Adam Alone, or Everyone",
          "bn": "শুধু আদম, নাকি সবাই"
        },
        "p": [
          {
            "en": "Whom does the you of sawwarakum mean? Al-Qurtubi records two answers. The first, which he attributes to Muqatil, is that the clause means Adam (AS), whom Allah created with His hand as an honour to him. The second is that it means all of creation. At-Tabari's own gloss speaks to the listeners directly, but he also reports the first view: it has been said that the forming of Adam is meant, and his being created by Allah's hand. He gives it with a chain to Ibn 'Abbas, in these words: it means Adam; He created him with His hand.",
            "bn": "সাওওয়ারাকুম-এর 'তোমাদের' কারা? কুরতুবী দুটি জবাব লিখে রাখেন। প্রথমটি তিনি মুকাতিলের নামে বলেন: এখানে আদম (আঃ)-এর কথা বলা হয়েছে, যাঁকে আল্লাহ সম্মান দিয়ে নিজ হাতে সৃষ্টি করেছেন। দ্বিতীয় জবাব, এখানে উদ্দেশ্য সমস্ত সৃষ্টি। তাবারী নিজের ব্যাখ্যায় শ্রোতাদের সরাসরি সম্বোধন করেন। তবে প্রথম মতটিও তিনি উল্লেখ করেন: কেউ কেউ বলেছেন, এখানে উদ্দেশ্য আদমকে আকৃতি দেওয়া আর আল্লাহর নিজ হাতে তাঁকে সৃষ্টি করা। এ মত তিনি সনদসহ ইবন আব্বাস (রাঃ) পর্যন্ত পৌঁছে দেন। তাঁর কথা: এর মানে আদম, আল্লাহ তাঁকে নিজ হাতে সৃষ্টি করেছেন।"
          },
          {
            "en": "At-Tabari gives the chain in full, and this article reports it as he does, without grading it. The two views are kept as two. On the first, the verse reminds the children of Adam (AS) of the honour shown to their father. On the second, it speaks to every listener of his or her own forming. The article does not choose between them. Both readings agree on the direction of the clause: the form is received, and its Giver is named alongside the heavens and the earth.",
            "bn": "তাবারী পুরো সনদ উল্লেখ করেছেন। এ প্রবন্ধ সেটি তাঁর মতোই উদ্ধৃত করছে, সনদের মান যাচাই না করে। দুটি মত এখানে দুটি মত হিসেবেই থাকছে। প্রথম মতে আয়াতটি আদম সন্তানদের মনে করিয়ে দেয় তাদের পিতা আদম (আঃ)-কে দেওয়া সম্মানের কথা। দ্বিতীয় মতে আয়াত প্রত্যেক শ্রোতাকে তার নিজের গড়নের কথা বলে। এ প্রবন্ধ এর কোনোটিকে বেছে নিচ্ছে না। দুই পাঠেই বাক্যাংশটির দিক এক: আকৃতি মানুষের পাওয়া জিনিস, আর যিনি দিয়েছেন, আসমান ও যমীনের সঙ্গে একই বাক্যে তাঁর নাম এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Form Is Good",
          "bn": "আকৃতি সুন্দর কিসে"
        },
        "p": [
          {
            "en": "Al-Qurtubi asks the question the clause invites: how did He make their forms good? He answers that Allah made human beings the best of all living creatures and the most splendid in form. His evidence is an observation: a human being does not wish that his form were different from what it is, when he sees the other forms around him. Part of the beauty of the form, he adds, is that it was made upright, muntasib, not bent towards the ground, and he cites 95:4: We have certainly created man in the best of stature.",
            "bn": "বাক্যাংশটি যে প্রশ্ন জাগায়, কুরতুবী সেটাই তোলেন: আল্লাহ তাদের আকৃতি সুন্দর করলেন কীভাবে? তাঁর জবাব, আল্লাহ মানুষকে সব প্রাণীর মধ্যে শ্রেষ্ঠ আর আকৃতিতে সবচেয়ে মনোহর বানিয়েছেন। প্রমাণ হিসেবে তিনি একটা পর্যবেক্ষণ দেন। চারপাশের অন্য সব আকৃতি দেখেও মানুষ চায় না যে তার নিজের আকৃতি অন্যরকম হোক। তিনি আরও বলেন, আকৃতির সৌন্দর্যের একটা দিক হলো মানুষকে সোজা দাঁড় করিয়ে বানানো হয়েছে, মাটির দিকে ঝুঁকিয়ে নয়। এর পক্ষে তিনি ৯৫:৪ আয়াত আনেন: আমি মানুষকে সৃষ্টি করেছি সর্বোত্তম গঠনে।"
          },
          {
            "en": "As-Sa'di cites the same verse and says that the human being is the best of creatures in form and the most splendid to look upon. Ibn Kathir reaches for two other verses. One is 82:6, 82:7 and 82:8: O man, what has deceived you concerning your Lord, the Generous, who created you, proportioned you and balanced you, and assembled you in whatever form He willed. The other is 40:64, where the same three words, wa sawwarakum fa-ahsana suwarakum, stand between the earth made a resting place and the sky a canopy, and the good things given as provision.",
            "bn": "সা'দীও একই আয়াত উদ্ধৃত করে বলেন, আকৃতিতে মানুষ সব সৃষ্টির সেরা, দেখতেও সবচেয়ে মনোহর। ইবন কাসীর আরও দুটি আয়াত টেনে আনেন। একটি ৮২:৬, ৮২:৭ ও ৮২:৮: হে মানুষ, কিসে তোমাকে তোমার মহান রবের ব্যাপারে ধোঁকায় ফেলল, যিনি তোমাকে সৃষ্টি করেছেন, সুঠাম করেছেন, ভারসাম্যপূর্ণ করেছেন, আর যে আকৃতিতে চেয়েছেন তোমাকে গড়ে দিয়েছেন? অন্যটি ৪০:৬৪। সেখানে হুবহু এই তিনটি শব্দ, ওয়া সাওওয়ারাকুম ফাআহসানা সুওয়ারাকুম, এসেছে বসবাসের জন্য স্থির যমীন আর ছাদের মতো আসমানের কথার পরে, আর পবিত্র রিযিকের কথার আগে।"
          },
          {
            "en": "That repetition is worth a pause. In 40:64 the clause sits among the gifts of a dwelling, and the Tadabbur article on that verse follows the commentators into the limbs and the hands at length, so this one does not repeat it. Here the same words stand with something else: before them the truth on which creation rests, and after them the return.",
            "bn": "এই পুনরাবৃত্তি একটু থেমে দেখার মতো। ৪০:৬৪ আয়াতে বাক্যাংশটি এসেছে বসবাসের নানা দানের মাঝে। সেই আয়াতের তাদাব্বুর প্রবন্ধ তাফসীরকারদের অনুসরণ করে হাত-পা ও অঙ্গপ্রত্যঙ্গের আলোচনায় অনেক দূর গেছে, তাই এখানে তার পুনরাবৃত্তি করা হচ্ছে না। এখানে একই শব্দগুলোর পাশে অন্য জিনিস। আগে সেই হক, যার ওপর সৃষ্টি দাঁড়িয়ে আছে। পরে ফিরে যাওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "No Two Faces Alike",
          "bn": "কোনো দুই চেহারা এক নয়"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an dwells on something every reader can see. Creation falls into classes, the classes into species, and each species holds vast numbers of members, and yet, it says, no single shape ever exactly resembles another. Among human beings, differences of land, stock and nation show clearly in their faces, and the face of each individual is so unique that it baffles the imagination. Ma'arif remarks how small the human face is, and that among uncountable faces of the same kind, one does not look exactly like another.",
            "bn": "মাআরিফুল কুরআন এমন একটা জিনিসের কাছে থামে যা যে-কেউ নিজের চোখে দেখতে পারে। সৃষ্টি নানা শ্রেণিতে ভাগ, প্রতিটি শ্রেণি নানা প্রজাতিতে, আর প্রতিটি প্রজাতিতে অগণিত সদস্য। তবু মাআরিফের কথায়, একটি আকৃতি আরেকটির সঙ্গে হুবহু মেলে না। মানুষের মধ্যে দেশ, বংশ আর জাতির পার্থক্য চেহারায় স্পষ্ট ধরা পড়ে। প্রত্যেকের মুখ এমনই অনন্য যে কল্পনাও হার মানে। মাআরিফ লক্ষ করে, মানুষের মুখ আকারে কত ছোট, অথচ একই ধরনের অসংখ্য মুখের মধ্যে একটি আরেকটির মতো হুবহু দেখায় না।"
          },
          {
            "en": "Then Ma'arif adds a sentence that guards the clause from misuse. In the whole universe, it says, Allah made the human shape the most beautiful, and however ugly a man might seem in his own community, he is still beautiful in his own right when set beside the shapes of all non-human creatures. The comparison the commentators draw, in Ma'arif as in al-Qurtubi and as-Sa'di, is between human beings and other living things. It is not a comparison between one person and another.",
            "bn": "এরপর মাআরিফ একটি কথা যোগ করে, যাতে বাক্যাংশটির অপব্যবহার না হয়। গোটা সৃষ্টিজগতে আল্লাহ মানুষের আকৃতিকেই সবচেয়ে সুন্দর করেছেন। কোনো মানুষকে তার নিজের সমাজে যত কুশ্রীই মনে হোক, মানুষ ছাড়া অন্য সব প্রাণীর আকৃতির পাশে রাখলে সে-ও নিজ গুণে সুন্দর। মাআরিফ, কুরতুবী ও সা'দী তিনজনই যে তুলনা টানেন, তা মানুষ আর অন্য প্রাণীর মধ্যে। এক মানুষের সঙ্গে আরেক মানুষের তুলনা সেটা নয়।"
          },
          {
            "en": "That needs saying plainly, because a phrase like made your forms good is easy to bend. The verse makes no claim about any one person's looks, ranks no face above another, and gives no one a reason to think less of a face that differs from the taste of a place or an age. It speaks to its listeners together: He formed you, in the plural, and made your forms good. Whoever uses it to praise his own face or to belittle someone else's has read into it a contest the commentators never found there.",
            "bn": "কথাটা সোজাসুজি বলা দরকার, কারণ 'তোমাদের আকৃতি সুন্দর করেছেন' কথাটাকে বাঁকিয়ে ফেলা সহজ। আয়াতটি কোনো একজন মানুষের চেহারা নিয়ে কিছু দাবি করে না। এক মুখকে আরেক মুখের ওপরে স্থান দেয় না। কোনো এলাকা বা যুগের রুচির সঙ্গে না মেলা চেহারাকে ছোট করে দেখার কোনো কারণও কাউকে দেয় না। আয়াত সব শ্রোতার সঙ্গে একসঙ্গে কথা বলে: তিনি তোমাদের আকৃতি দিয়েছেন, বহুবচনে, আর তোমাদের আকৃতি সুন্দর করেছেন। কেউ যদি একে নিজের চেহারার বড়াই বা অন্যের চেহারার তাচ্ছিল্যে কাজে লাগায়, তবে সে আয়াতে এমন এক প্রতিযোগিতা ঢুকিয়েছে যা তাফসীরকারেরা সেখানে খুঁজে পাননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Returning to the Shaper",
          "bn": "যিনি গড়েছেন, তাঁরই কাছে ফেরা"
        },
        "p": [
          {
            "en": "Wa ilayhi al-masir: and to Him is the return. Ibn Kathir glosses it as al-marji' wa-l-ma'ab, the place of going back and of coming home. At-Tabari says who returns: to Allah is the return of all of you, O people. The Muyassar and as-Sa'di place the return on the Day of Resurrection, and the Muyassar, together with al-Qurtubi, names what follows it: He will repay each person according to his deeds.",
            "bn": "ওয়া ইলাইহিল মাসীর: আর ফিরে যাওয়া তাঁরই কাছে। ইবন কাসীর এর ব্যাখ্যা করেন আল-মারজি' ওয়াল-মাআব দিয়ে, অর্থাৎ যেখানে ফিরে যেতে হয়, যেখানে শেষে পৌঁছাতে হয়। কারা ফিরবে, তাবারী তা বলে দেন: হে মানুষ, তোমাদের সবার ফেরা আল্লাহরই কাছে। মুয়াসসার ও সা'দী এই ফেরাকে কিয়ামতের দিনের সঙ্গে যুক্ত করেন। মুয়াসসার আর কুরতুবী এর পরে কী ঘটবে তাও বলেন: তিনি প্রত্যেককে তার আমল অনুযায়ী প্রতিদান দেবেন।"
          },
          {
            "en": "As-Sa'di widens the reckoning. On that Day, he writes, Allah will repay you for your faith and your disbelief, and He will ask you about the blessings and the favours He granted you: did you fulfil the thanks owed for them, or did you not? As-Sa'di does not name the form at this point. Yet a reader who has just heard that his form was made good can hardly leave it off that list, and so the clause about the return turns back on the clause before it.",
            "bn": "সা'দী হিসাবের পরিধি আরও বড় করে দেখান। তিনি লেখেন, সেদিন আল্লাহ তোমাদের ঈমান ও কুফরের প্রতিদান দেবেন। আর তিনি তোমাদের জিজ্ঞেস করবেন, যত নিয়ামত আর অনুগ্রহ তোমাদের দিয়েছিলেন, তোমরা কি সেগুলোর শোকর আদায় করেছিলে, নাকি করোনি? সা'দী এখানে আকৃতির কথা আলাদা করে বলেননি। কিন্তু যে পাঠক এইমাত্র শুনল যে তার আকৃতি সুন্দর করে গড়া হয়েছে, সে এই তালিকা থেকে আকৃতিকে বাদ রাখবে কী করে? এভাবে ফেরার কথাটা আগের বাক্যাংশের দিকেই ঘুরে আসে।"
          },
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it, and none gives an occasion of revelation, so the article offers neither. Nor does any of them, in the text read here, tie al-masir by number to the verses later in the surah, so no such link is drawn here. What the verses that follow say about knowledge and about earlier peoples belongs to those verses, and is left for them.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো সংগ্রহ করা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদিস যুক্ত করেনি, কোনো শানে নুযূলও দেয়নি। তাই এ প্রবন্ধেও এর কোনোটি নেই। এখানে পড়া লেখাগুলোর কোনোটি আল-মাসীরকে সূরার পরের কোনো আয়াতের সঙ্গে নম্বর ধরে যুক্তও করেনি, তাই এখানেও সে যোগসূত্র টানা হচ্ছে না। পরের আয়াতগুলো জ্ঞান আর আগের জাতিদের সম্পর্কে যা বলে, তা সেই আয়াতগুলোরই বিষয়, তাদের জন্যই রেখে দেওয়া হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Living in a Given Form",
          "bn": "দেওয়া আকৃতি নিয়ে বাঁচা"
        },
        "p": [
          {
            "en": "Three practical lines run out of the verse. The first comes from bi-l-haqq. If the heavens and the earth were made with justice, wisdom and an intended end, as the commentators gloss it, then a human life lived inside them is not meant to be aimless either, and the question worth asking each day is what it is being spent towards. The second comes from the forming. The body a person wakes in was received, not earned, and the fitting first response to it is thanks rather than complaint.",
            "bn": "আয়াত থেকে তিনটি বাস্তব শিক্ষা বেরিয়ে আসে। প্রথমটি বিল-হাক্ক থেকে। তাফসীরকারদের ব্যাখ্যামতো আসমান ও যমীন যদি ইনসাফ, হিকমত আর উদ্দিষ্ট লক্ষ্য নিয়ে সৃষ্টি হয়ে থাকে, তবে এর ভেতরে কাটানো মানুষের জীবনও লক্ষ্যহীন হওয়ার কথা নয়। তাই প্রতিদিন নিজেকে জিজ্ঞেস করা দরকার, জীবনটা কোন দিকে খরচ হচ্ছে। দ্বিতীয়টি আকৃতি দেওয়ার কথা থেকে। যে শরীরে আমরা প্রতিদিন জেগে উঠি, তা আমাদের অর্জন নয়, আমাদের পাওয়া। তাই এর প্রতি প্রথম সাড়া হওয়া উচিত শোকর, অভিযোগ নয়।"
          },
          {
            "en": "The third comes from the return. The One who formed you is the One you are going back to, and as-Sa'di's question about thanks is the question waiting there. That shapes how a person treats his own form, in what he does with his eyes, his hands and his tongue, and how he treats everyone else's. A face you are tempted to mock was formed by the same Lord who formed yours, and its owner is travelling to the same return. Read this way, the nine words ask for gratitude, humility and readiness.",
            "bn": "তৃতীয়টি ফেরার কথা থেকে। যিনি আপনাকে গড়েছেন, আপনি ফিরে যাচ্ছেন তাঁরই কাছে। সা'দী শোকরের যে প্রশ্নের কথা বলেছেন, সেখানে সেই প্রশ্নই অপেক্ষা করছে। এ কথা ঠিক করে দেয় মানুষ নিজের আকৃতির সঙ্গে কেমন আচরণ করবে: চোখ, হাত আর জিহ্বা দিয়ে সে কী করবে। আর অন্যের আকৃতির সঙ্গেই বা কেমন আচরণ করবে। যে চেহারা নিয়ে উপহাস করতে মন চায়, সেটিও গড়েছেন সেই একই রব, যিনি আপনার চেহারা গড়েছেন। আর সেই মানুষটিও চলেছে একই ফেরার পথে। এভাবে পড়লে নয়টি শব্দ চায় শোকর, বিনয় আর প্রস্তুতি।"
          }
        ]
      }
    ]
  },
  "64:5": {
    "sections": [
      {
        "h": {
          "en": "After the Attributes, a Question",
          "bn": "গুণাবলির পর একটি প্রশ্ন"
        },
        "p": [
          {
            "en": "Alam ya'tikum naba'u alladhina kafaru min qabl: has there not come to you the news of those who disbelieved before? The surah opens with four verses about Allah. They speak of His dominion, His creating and shaping, and His knowledge of what the breasts conceal. As-Sa'di explains the turn that follows. Having mentioned His perfect and tremendous attributes, by which He is known and worshipped, He now tells what He did with the earlier nations and the generations that have passed.",
            "bn": "আলাম ইয়া'তিকুম নাবাউল্লাযীনা কাফারূ মিন কাবল: আগে যারা কুফরী করেছিল, তাদের খবর কি তোমাদের কাছে আসেনি? সূরার শুরুর চারটি আয়াত আল্লাহকে নিয়ে। সেখানে তাঁর রাজত্ব, তাঁর সৃষ্টি ও আকৃতি দান, আর অন্তরের গোপন কথা জানার বর্ণনা। এরপরের মোড়টা সা'দী ব্যাখ্যা করেন এভাবে: আল্লাহ প্রথমে নিজের পূর্ণ ও মহান গুণাবলির কথা বলেছেন, যা দিয়ে তাঁকে চেনা যায় এবং তাঁর ইবাদত করা হয়। তারপর জানাচ্ছেন, আগের জাতিগুলো আর অতীত প্রজন্মগুলোর সঙ্গে তিনি কী করেছেন।"
          },
          {
            "en": "Who is being asked? At-Tabari says the words are spoken to the idolaters of Quraysh: has the news not reached you, O people, of those who disbelieved before you? Al-Qurtubi says the address is to Quraysh, and al-Baghawi that it speaks to the disbelievers of Makkah. The Muyassar writes the address into the question itself: O idolaters. The question asks for a conclusion rather than information: its listeners are expected to admit that the news has reached them, and to ask what it means for them.",
            "bn": "প্রশ্নটা কাকে করা হচ্ছে? তাবারী বলেন, কথাটা কুরাইশের মুশরিকদের উদ্দেশে: হে লোকসকল, তোমাদের আগে যারা কুফরী করেছিল, তাদের খবর কি তোমাদের কাছে পৌঁছায়নি? কুরতুবীর মতে সম্বোধন কুরাইশকে। বাগাভী বলেন, এখানে মক্কার কাফিরদের সঙ্গে কথা বলা হচ্ছে। মুয়াসসার প্রশ্নের ভেতরেই সম্বোধনটা বসিয়ে দেয়: হে মুশরিকরা। প্রশ্নটা আসলে নতুন তথ্য চাইছে না, চাইছে একটা সিদ্ধান্ত। শ্রোতার কাছে আশা করা হচ্ছে, সে স্বীকার করবে যে খবর তার কাছে পৌঁছেছে। তারপর নিজেকে জিজ্ঞেস করবে, এর মানে তার জন্য কী।"
          }
        ]
      },
      {
        "h": {
          "en": "News Still Being Told",
          "bn": "যে খবর আজও বলা হয়"
        },
        "p": [
          {
            "en": "Ibn Kathir opens the passage by saying that Allah is informing about the past nations, and the punishment and exemplary penalty that came upon them for opposing the messengers and denying the truth. He glosses naba' simply as their report and what became of their affair. As-Sa'di adds a phrase about how such news travels: these are nations whose reports later generations have never stopped talking about, and which truthful people pass on. The news is old, but it has never gone quiet.",
            "bn": "ইবন কাসীর অংশটি শুরু করেন এই বলে যে, আল্লাহ অতীত জাতিগুলোর খবর দিচ্ছেন। রাসূলদের বিরোধিতা আর সত্যকে মিথ্যা বলার কারণে তাদের উপর যে শাস্তি ও দৃষ্টান্তমূলক সাজা নেমেছিল, সে খবর। নাবা' শব্দের ব্যাখ্যায় তিনি সোজা বলেন: তাদের খবর, আর তাদের ব্যাপারটা শেষে কোথায় গিয়ে দাঁড়িয়েছিল। এ খবর কীভাবে ছড়ায়, সা'দী সে কথা যোগ করেন। এরা এমন জাতি, যাদের কথা পরের প্রজন্মগুলো বলাবলি করা কখনো থামায়নি, আর সত্যবাদীরা তা পরের মানুষের কাছে পৌঁছে দিয়েছে। খবরটা পুরোনো, কিন্তু কখনো চুপ হয়ে যায়নি।"
          },
          {
            "en": "At-Tabari gives examples of whom the verse means: the people of Nuh, 'Ad, Thamud, the people of Ibrahim and the people of Lut. The verse itself names none of them. Al-Qurtubi says the disbelievers of the past nations, and al-Baghawi the nations that have gone by. So the verse gathers many peoples under one description, those who disbelieved, and gives them one outcome.",
            "bn": "আয়াতে কাদের কথা বলা হচ্ছে, তাবারী তার উদাহরণ দেন: নূহ (আঃ)-এর কওম, আদ, সামূদ, ইবরাহীম (আঃ)-এর কওম আর লূত (আঃ)-এর কওম। আয়াত নিজে কারও নাম নেয়নি। কুরতুবী বলেন, অতীত জাতিগুলোর কাফিররা। বাগাভী বলেন, যেসব জাতি চলে গেছে। অর্থাৎ অনেক জাতিকে আয়াতটি এক পরিচয়ে বেঁধেছে, যারা কুফরী করেছিল। আর সবার জন্য একটাই পরিণাম দেখিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Pasture That Sickens",
          "bn": "যে চারণভূমি অসুখ আনে"
        },
        "p": [
          {
            "en": "Fa-dhaqu wabala amrihim: so they tasted the wabal of their affair. Al-Qurtubi does not define the word at this verse; he says only that they were punished, and that the matter has been discussed already. At 5:95, where the same phrase is used of a pilgrim who kills game, he defines it: al-wabal is an evil outcome. He gives the image behind the word. Al-mar'a al-wabil is a pasture whose grazing harms the animal after it has eaten, and food is called wabil when it lies heavy.",
            "bn": "ফাযাকূ ওয়াবালা আমরিহিম: তারা নিজেদের কাজের ওয়াবাল চেখে দেখল। কুরতুবী এই আয়াতে শব্দটির সংজ্ঞা দেননি। শুধু বলেছেন, তাদের শাস্তি দেওয়া হয়েছে, আর বিষয়টি আগেই আলোচিত হয়েছে। ৫:৯৫ আয়াতে একই কথা এসেছে ইহরাম অবস্থায় শিকার করা ব্যক্তির ব্যাপারে। সেখানে তিনি সংজ্ঞা দেন: ওয়াবাল মানে মন্দ পরিণাম। শব্দের পেছনের ছবিটাও তিনি দেখান। আল-মারআল ওয়াবীল এমন চারণভূমি, যেখানে চরার পর পশুর কষ্ট শুরু হয়। আর খাবার পেটে ভারী হয়ে থাকলে তাকে বলা হয় ওয়াবীল।"
          },
          {
            "en": "At this verse the others give the word in their own terms. Ibn Kathir calls it the unwholesome result of their denial and the vileness of their deeds, and says it is the punishment and disgrace that came upon them in this world. The Muyassar has the evil end of their disbelief and of their deeds. At-Tabari says Allah's punishment touched them for their disbelief, and al-Baghawi says it is the punishment that overtook them in this world.",
            "bn": "এই আয়াতে বাকিরা শব্দটা নিজেদের ভাষায় বুঝিয়েছেন। ইবন কাসীর বলেন, তাদের মিথ্যা বলার অশুভ ফল আর তাদের কাজের নিকৃষ্টতা। তাঁর মতে এ হলো দুনিয়াতে তাদের উপর নেমে আসা শাস্তি ও লাঞ্ছনা। মুয়াসসারে আছে: তাদের কুফরী আর কর্মকাণ্ডের মন্দ পরিণাম। তাবারী বলেন, কুফরীর কারণে আল্লাহর শাস্তি তাদের স্পর্শ করেছিল। বাগাভী বলেন, এ সেই শাস্তি যা দুনিয়াতে তাদের পেয়ে বসেছিল।"
          },
          {
            "en": "These glosses do not compete. Some name the thing that was tasted: punishment, as at-Tabari and al-Baghawi have it. Others name its quality: an outcome that turned bad, as in the Muyassar and in al-Qurtubi's definition at 5:95. The pasture image holds both together. The grazing looked like nourishment, and the sickness came afterwards from the same mouthful. The verse calls it the wabal of their affair, so the bitterness is tied to what they themselves chose, not described as something that arrived from nowhere.",
            "bn": "এসব ব্যাখ্যা একে অন্যের বিপরীত নয়। কেউ বলেছেন কী চেখে দেখা হয়েছিল তার নাম: শাস্তি, যেমন তাবারী আর বাগাভী বলেছেন। কেউ বলেছেন তার স্বভাব: এমন পরিণাম যা শেষে মন্দ হয়ে দাঁড়ায়, যেমন মুয়াসসারে আর ৫:৯৫ আয়াতে কুরতুবীর সংজ্ঞায়। চারণভূমির ছবিটা দুটোকেই ধরে রাখে। চরার সময় মনে হয়েছিল খাদ্য। অসুখটা এসেছে পরে, সেই একই গ্রাস থেকে। আয়াতটি একে বলেছে তাদের নিজেদের কাজের ওয়াবাল। তাই এ তিক্ততা কোথাও থেকে হঠাৎ আসেনি, বাঁধা আছে তাদের নিজেদের বেছে নেওয়া পথের সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Verb Is Taste",
          "bn": "ক্রিয়াটি কেন চেখে দেখা"
        },
        "p": [
          {
            "en": "Why tasted, and not suffered or received? Al-Qurtubi, again at 5:95, says that tasting in such phrases is borrowed. Real tasting belongs to the sense in the tongue; in these uses it is extended to experience felt from within. He sets it beside two other verses: Taste! You are the mighty, the noble (44:49), and So Allah made it taste the garment of hunger and fear (16:112). In each, what is tasted is not food but a state, known from the inside as directly as a flavour.",
            "bn": "চেখে দেখল কেন, ভোগ করল বা পেল কেন নয়? কুরতুবী ৫:৯৫ আয়াতেই বলেন, এ ধরনের কথায় চেখে দেখা শব্দটা ধার করা অর্থে এসেছে। আসল স্বাদ নেওয়া জিভের কাজ। এখানে তা বিস্তৃত হয়েছে ভেতর থেকে অনুভব করা অভিজ্ঞতা বোঝাতে। তিনি এর পাশে আরও দুটি আয়াত রাখেন: চেখে দেখ, তুমি তো ছিলে পরাক্রমশালী, সম্মানিত (৪৪:৪৯)। আর: আল্লাহ তাকে ক্ষুধা ও ভয়ের পোশাক চাখালেন (১৬:১১২)। প্রতিটিতে যা চাখা হচ্ছে তা খাবার নয়, একটা অবস্থা। আর সে অবস্থা ভেতর থেকে চেনা যায়, স্বাদ যেমন সরাসরি চেনা যায়।"
          },
          {
            "en": "He then cites a hadith for the same use of the verb. Muslim records in his Sahih, from al-'Abbas ibn 'Abd al-Muttalib, that he heard the Messenger of Allah ﷺ say: He has found the taste of faith who is content with Allah as his Lord, with Islam as his religion and with Muhammad as his Messenger. This narration is not about 64:5, and none of the commentators consulted attaches a hadith to this verse. It shows only that the verb that names this bitterness also names the sweetness of faith.",
            "bn": "ক্রিয়াটির এই ব্যবহার দেখাতে তিনি একটি হাদীসও আনেন। মুসলিম তাঁর সহীহ গ্রন্থে আব্বাস ইবন আব্দুল মুত্তালিব (রাঃ) থেকে বর্ণনা করেছেন, তিনি আল্লাহর রাসূল ﷺ-কে বলতে শুনেছেন: সে ঈমানের স্বাদ পেয়েছে, যে আল্লাহকে রব হিসেবে, ইসলামকে দ্বীন হিসেবে আর মুহাম্মাদকে রাসূল হিসেবে পেয়ে সন্তুষ্ট। এই বর্ণনা ৬৪:৫ আয়াত সম্পর্কে নয়। আর যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। বর্ণনাটি শুধু এটুকু দেখায়: যে ক্রিয়া এখানে তিক্ততার নাম, সেই ক্রিয়াই ঈমানের মিষ্টতারও নাম।"
          },
          {
            "en": "One more note from the same place concerns amr, affair. Al-Qurtubi says that by his affair the verse expresses the whole of a person's condition. Read that way here, wabala amrihim is not the result of a single act but of the whole course they took. Ibn Kathir's gloss points the same direction, since he speaks of both their denial and their deeds.",
            "bn": "একই জায়গা থেকে আরেকটি কথা আমর শব্দ নিয়ে, অর্থাৎ ব্যাপার বা কাজ। কুরতুবী বলেন, তার ব্যাপার বলে মানুষের পুরো অবস্থাটাই বোঝানো হয়েছে। এখানে সেভাবে পড়লে ওয়াবালা আমরিহিম কোনো একটি কাজের ফল নয়। এ হলো তাদের গোটা চলার পথের ফল। ইবন কাসীরের ব্যাখ্যাও সেদিকেই ইঙ্গিত দেয়, কারণ তিনি তাদের মিথ্যা বলা আর কাজকর্ম দুটোর কথাই বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Taste, Then the Meal",
          "bn": "আগে স্বাদ, পরে পুরো ভাগ"
        },
        "p": [
          {
            "en": "Wa-lahum 'adhabun alim: and for them is a painful punishment. Every commentator consulted places this second punishment in the Hereafter. Ibn Kathir says it is in the abode of the Hereafter, added to the punishment of this world. At-Tabari says it is a painful, aching punishment on the Day of Resurrection in the fire of Jahannam, together with the wabal of their disbelief that Allah made them taste in this world. Al-Qurtubi, al-Baghawi and the Muyassar also say in the Hereafter, and al-Qurtubi glosses alim as aching.",
            "bn": "ওয়া লাহুম আযাবুন আলীম: আর তাদের জন্য আছে কষ্টদায়ক শাস্তি। যেসব তাফসীর দেখা হয়েছে, সবাই এই দ্বিতীয় শাস্তিকে আখিরাতে রেখেছেন। ইবন কাসীর বলেন, তা আখিরাতের ঘরে, দুনিয়ার শাস্তির সঙ্গে যোগ হয়ে। তাবারী বলেন, কিয়ামতের দিন জাহান্নামের আগুনে যন্ত্রণাদায়ক, ব্যথাভরা শাস্তি। আর তা আসবে দুনিয়াতে আল্লাহ তাদের যে কুফরীর ওয়াবাল চাখিয়েছেন, তার সঙ্গে মিলে। কুরতুবী, বাগাভী আর মুয়াসসারও বলেন, আখিরাতে। কুরতুবী আলীম শব্দের অর্থ করেন ব্যথাদায়ক।"
          },
          {
            "en": "As-Sa'di separates them in the same way: Allah made them taste the wabal of their affair in this world and disgraced them in it, and for them in the Hereafter is a painful punishment. The verse marks the difference in its grammar as well. Dhaqu, they tasted, is a past verb: that part is finished. Lahum 'adhab, for them is a punishment, is a sentence with no past tense in it: that part still stands. The worldly ruin did not close their account. In the image of the verb, it was a taste.",
            "bn": "সা'দীও এভাবেই এদের আলাদা রাখেন: আল্লাহ দুনিয়াতে তাদের কাজের ওয়াবাল চাখিয়েছেন, সেখানে লাঞ্ছিত করেছেন। আর আখিরাতে তাদের জন্য আছে কষ্টদায়ক শাস্তি। আয়াতের ব্যাকরণেও এ পার্থক্য চোখে পড়ে। যাকূ, তারা চেখেছে, অতীত কালের ক্রিয়া। সে অংশ শেষ হয়ে গেছে। লাহুম আযাব, তাদের জন্য আছে শাস্তি, এ বাক্যে কোনো অতীত কাল নেই। সে অংশ এখনো বাকি। দুনিয়ার ধ্বংসে তাদের হিসাব মিটে যায়নি। ক্রিয়াটির ছবি দিয়েই বললে, ওটা ছিল কেবল স্বাদ নেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "The Objection Was the Messenger",
          "bn": "আপত্তি ছিল বাহককে নিয়ে"
        },
        "p": [
          {
            "en": "The next verse gives the cause, and the commentators read it as the cause of what this verse describes. At-Tabari spells the link out: what befell those who disbelieved before these idolaters, the wabal of their disbelief and what their Lord prepared for them on the Day of Resurrection, came because their messengers brought them clear proofs. Ibn Kathir explains those proofs as arguments, indications and demonstrations; the Muyassar as clear signs and evident miracles.",
            "bn": "পরের আয়াতে কারণটা বলা হয়েছে, আর তাফসীরকারেরা তা পড়েন এই আয়াতে বর্ণিত পরিণামের কারণ হিসেবে। তাবারী যোগসূত্রটা খুলে বলেন। এই মুশরিকদের আগে যারা কুফরী করেছিল, তাদের উপর কুফরীর যে ওয়াবাল নেমেছিল, আর কিয়ামতের দিনের জন্য তাদের রব যে শাস্তি তৈরি রেখেছেন, তার কারণ হলো রাসূলগণ তাদের কাছে স্পষ্ট প্রমাণ নিয়ে এসেছিলেন। ইবন কাসীর সেসব প্রমাণের ব্যাখ্যা করেন যুক্তি, নিদর্শন আর অকাট্য দলিল বলে। মুয়াসসার বলে, সুস্পষ্ট আয়াত আর প্রকাশ্য মুজিযা।"
          },
          {
            "en": "Their reply was a-basharun yahdunana: shall humans guide us? Ibn Kathir says they thought it unlikely that the message should come among humans, and that their guidance should come at the hand of a human like themselves. At-Tabari names the motive as arrogance: too proud to accept that Allah's messengers were humans like them, and too proud to follow the truth because a human like them called to it. At-Tabari, al-Qurtubi and al-Baghawi note that bashar is singular in form but plural in meaning, which is why the verb is plural.",
            "bn": "তাদের জবাব ছিল আবাশারুন ইয়াহদূনানা: মানুষ আমাদের পথ দেখাবে? ইবন কাসীর বলেন, রিসালাত মানুষের মধ্যে আসবে, আর তাদের মতোই একজন মানুষের হাতে তাদের হেদায়েত আসবে, এটা তারা অসম্ভব মনে করেছিল। তাবারী এর পেছনের কারণকে বলেন অহংকার। আল্লাহর রাসূলরা তাদের মতোই মানুষ, এটা মানতে তাদের অহংকারে বেধেছিল। আর তাদের মতো একজন মানুষ ডাকছে বলে সত্যের অনুসরণেও তারা অহংকার দেখিয়েছিল। তাবারী, কুরতুবী আর বাগাভী লক্ষ করেন, বাশার শব্দটি দেখতে একবচন হলেও অর্থে বহুবচন। সে কারণেই ক্রিয়াটি বহুবচনে এসেছে।"
          },
          {
            "en": "As-Sa'di puts words to the complaint: they have no merit over us, so why has Allah singled them out? He answers with the messengers' reply in another surah: we are only humans like you, but Allah confers favour on whom He wills of His servants (14:11). In his reading they tried to fence off Allah's favour from His prophets, and were too proud to follow them. Then he adds a consequence: they were afflicted with the worship of stones, trees and the like. They would not be guided by a human, and ended up bowing to what is less than one.",
            "bn": "সা'দী তাদের অভিযোগটা ভাষায় তুলে ধরেন: আমাদের উপর তাদের কোনো শ্রেষ্ঠত্ব নেই, তাহলে আল্লাহ আমাদের বাদ দিয়ে তাদেরই বেছে নিলেন কেন? এর জবাব তিনি দেন অন্য সূরায় রাসূলদের কথা দিয়ে: আমরা তোমাদের মতোই মানুষ মাত্র, কিন্তু আল্লাহ তাঁর বান্দাদের মধ্যে যার প্রতি ইচ্ছা অনুগ্রহ করেন (১৪:১১)। তাঁর মতে তারা নবীদের উপর আল্লাহর অনুগ্রহকে আটকে দিতে চেয়েছিল, আর অহংকারে তাঁদের অনুসরণ করেনি। তারপর তিনি একটা পরিণাম যোগ করেন। তাদের পরীক্ষায় ফেলা হলো পাথর, গাছ আর এ জাতীয় জিনিসের পূজায়। মানুষের হাতে পথ পেতে তারা রাজি হয়নি। শেষে মাথা নোয়াল মানুষের চেয়েও নিচু জিনিসের সামনে।"
          }
        ]
      },
      {
        "h": {
          "en": "He Was Free of Them",
          "bn": "তিনি তাদের মুখাপেক্ষী নন"
        },
        "p": [
          {
            "en": "Fa-kafaru wa-tawallaw: so they disbelieved and turned away. Al-Qurtubi gives two readings. In the first, they disbelieved by this very saying, which they spoke in belittlement, not knowing that Allah sends whom He wills to His servants. In the second, introduced with it is said, they disbelieved in the messengers, turned from the proof and turned away from faith and admonition. At-Tabari has them reject the messengers' mission out of arrogance and turn their backs on the truth.",
            "bn": "ফাকাফারূ ওয়া তাওয়াল্লাও: তারা কুফরী করল আর মুখ ফিরিয়ে নিল। কুরতুবী দুটি ব্যাখ্যা দেন। প্রথমটিতে, ওই কথা বলাটাই ছিল তাদের কুফরী। তুচ্ছ করে তারা কথাটা বলেছিল, অথচ জানত না যে আল্লাহ তাঁর বান্দাদের কাছে যাকে ইচ্ছা পাঠান। দ্বিতীয়টি তিনি আনেন 'বলা হয়' দিয়ে: তারা রাসূলদের অস্বীকার করেছিল, প্রমাণ থেকে সরে গিয়েছিল, ঈমান আর নসিহত থেকে মুখ ফিরিয়েছিল। তাবারীর মতে অহংকারবশে তারা রাসূলদের রিসালাত অস্বীকার করেছিল, আর সত্যের দিকে পিঠ ফিরিয়েছিল।"
          },
          {
            "en": "Wa-staghna Allah: and Allah was free of need. Of what? Al-Qurtubi again records two readings and does not choose. Muqatil said: free, by His sovereignty, of the obedience of His servants. Others said: free, through the proof He had shown them and the clarity He had given, of any further addition that would call them to guidance. At-Tabari reads it as free of them and of their faith in Him and His messengers, with no need of that from them.",
            "bn": "ওয়াসতাগনাল্লাহ: আর আল্লাহ অমুখাপেক্ষী রইলেন। কিসের থেকে? কুরতুবী এখানেও দুটি মত উল্লেখ করেন, কোনোটিকে বেছে নেন না। মুকাতিল বলেন, নিজের রাজত্বের জোরে বান্দাদের আনুগত্য থেকে অমুখাপেক্ষী। অন্যরা বলেন, তাদের সামনে যে প্রমাণ তিনি প্রকাশ করেছিলেন আর যে স্পষ্ট বর্ণনা দিয়েছিলেন, তার পর হেদায়েতের দিকে ডাকার জন্য আর কোনো বাড়তি কিছুর দরকার তাঁর ছিল না। তাবারী অর্থ করেন, তাদের থেকে আর তাঁর ও তাঁর রাসূলদের প্রতি তাদের ঈমান থেকে তিনি অমুখাপেক্ষী, তাদের কাছে এর কোনো প্রয়োজন তাঁর ছিল না।"
          },
          {
            "en": "The verse closes, wa-llahu ghaniyyun hamid: Allah is Free of need, Praiseworthy. At-Tabari says He is free of need of all His creation, and praised by all of them for His fine favours and generous dealings with them. As-Sa'di and the Muyassar say His independence is complete and absolute, that He pays them no heed, and that their going astray harms Him in nothing. Al-Qurtubi says no loss reaches Him by it. Read back into 64:5, the warning was never about what Allah stood to lose.",
            "bn": "আয়াত শেষ হয় এভাবে, ওয়াল্লাহু গানিয়্যুন হামীদ: আল্লাহ অমুখাপেক্ষী, প্রশংসিত। তাবারী বলেন, তিনি তাঁর সব সৃষ্টি থেকে অমুখাপেক্ষী। আর তাদের প্রতি তাঁর সুন্দর অনুগ্রহ আর উদার আচরণের জন্য সবাই তাঁর প্রশংসা করে। সা'দী আর মুয়াসসার বলেন, তাঁর অমুখাপেক্ষিতা পূর্ণ ও শর্তহীন। তাদের নিয়ে তাঁর কোনো পরোয়া নেই, তাদের গোমরাহি তাঁর কোনো ক্ষতিই করে না। কুরতুবী বলেন, এতে তাঁর কোনো ঘাটতি হয় না। এ কথা ৬৪:৫ আয়াতে ফিরিয়ে পড়লে বোঝা যায়, সতর্কবাণীটা কখনো আল্লাহর কিছু হারানোর ভয় থেকে আসেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "The News Has Now Arrived",
          "bn": "খবর এখন পৌঁছে গেছে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: earlier peoples who rejected the messengers sent to them with clear proofs, and the outcome Allah gave them. The examples at-Tabari gives are peoples of the distant past. The verse licenses nothing against any living person or community. It does not identify any present-day nation, people or group with those peoples, and it gives no one the right to name a disaster that strikes others today as their wabal. That judgement belongs to Allah alone.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি তা-ই বর্ণনা করে, যা তার ভাষায় আছে: আগের কিছু জাতি, যারা স্পষ্ট প্রমাণসহ পাঠানো রাসূলদের প্রত্যাখ্যান করেছিল, আর আল্লাহ তাদের যে পরিণাম দিয়েছেন। তাবারী যেসব উদাহরণ দেন, তারা বহু আগের জাতি। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আজকের কোনো জাতি, গোষ্ঠী বা দলকে এ আয়াত ওই জাতিগুলোর সঙ্গে এক করে না। আজ অন্য কারও উপর বিপদ এলে তাকে তাদের ওয়াবাল বলে ঘোষণা করার অধিকারও কাউকে দেয় না। সে বিচার কেবল আল্লাহর।"
          },
          {
            "en": "The question's first hearers were Quraysh, and it now reaches everyone who recites the surah. What the earlier peoples did, according to 64:6, was not to answer the proofs but to object to the person who brought them. That move is familiar. A reminder is set aside because the one who gives it seems too ordinary, too young, too close or too much like oneself. The verse places that refusal at the root of a ruin, and the reader is asked to look for it first in himself, not in others.",
            "bn": "প্রশ্নটির প্রথম শ্রোতা ছিল কুরাইশ। আর এখন তা পৌঁছায় প্রত্যেক মানুষের কাছে, যে এই সূরা তিলাওয়াত করে। ৬৪:৬ আয়াত অনুযায়ী আগের জাতিগুলো প্রমাণের জবাব দেয়নি, আপত্তি তুলেছিল প্রমাণ যিনি এনেছেন তাঁকে নিয়ে। এই আচরণ আমাদের অচেনা নয়। নসিহত যিনি করছেন, তাঁকে খুব সাধারণ মনে হয়, বয়সে ছোট মনে হয়, খুব কাছের বা নিজেরই মতো মনে হয়। আর সেজন্য কথাটাই সরিয়ে রাখা হয়। আয়াতটি এই প্রত্যাখ্যানকে একটি ধ্বংসের মূলে রেখেছে। পাঠককে বলা হচ্ছে, এটা আগে নিজের মধ্যে খুঁজুন, অন্যের মধ্যে নয়।"
          },
          {
            "en": "Alam ya'tikum expects the answer yes. For the reader, the news has arrived, and in this very verse. What follows in the surah is the call it was leading to: so believe in Allah and His Messenger and the light We have sent down (64:8). The past nations are not held up as a curiosity or as a weapon. They are held up as a report, and a report asks only one thing of the person who receives it: what will you now do with what you know?",
            "bn": "আলাম ইয়া'তিকুম প্রশ্নটার উত্তর হওয়ার কথা: হ্যাঁ, পৌঁছেছে। পাঠকের কাছে খবরটা পৌঁছে গেছে, এই আয়াতেই। সূরায় এরপর আসে সেই ডাক, যার দিকে কথাটা এগোচ্ছিল: অতএব আল্লাহ, তাঁর রাসূল আর আমার নাযিল করা নূরের প্রতি ঈমান আনো (৬৪:৮)। অতীত জাতিগুলোকে কৌতূহলের বিষয় বা অস্ত্র হিসেবে সামনে আনা হয়নি। আনা হয়েছে একটা খবর হিসেবে। আর খবর যার কাছে পৌঁছায়, তার কাছে সে একটাই জিনিস চায়: যা জানলেন, এখন তা দিয়ে কী করবেন?"
          }
        ]
      }
    ]
  },
  "64:8": {
    "sections": [
      {
        "h": {
          "en": "An Oath, Then a Command",
          "bn": "আগে শপথ, তারপর আদেশ"
        },
        "p": [
          {
            "en": "Fa-aminu bi-llahi wa rasulihi wa-n-nuri alladhi anzalna: so believe in Allah and His Messenger and the light which We have sent down. The verse opens on the small particle fa, so, and a so always looks back. Directly behind it stands 64:7. Those who disbelieve claimed they would never be raised, and the Prophet ﷺ was told to answer them with an oath: yes, by my Lord, you will surely be raised, then you will surely be told what you did, and that is easy for Allah. The command in this verse is built on that oath.",
            "bn": "ফাআমিনূ বিল্লাহি ওয়া রাসূলিহী ওয়ান নূরিল্লাযী আনযালনা: কাজেই তোমরা ঈমান আনো আল্লাহ, তাঁর রসূল আর সেই নূরের প্রতি, যা আমি নাযিল করেছি। আয়াতের শুরুতেই ছোট্ট অব্যয় 'ফা', মানে 'কাজেই'। এ শব্দ সবসময় পেছনে তাকায়। ঠিক পেছনে আছে ৬৪:৭ আয়াত। কাফিররা দাবি করেছিল, তাদের আর কখনো জীবিত করে ওঠানো হবে না। নবী ﷺ-কে বলা হলো শপথ করে জবাব দিতে: হ্যাঁ, আমার রবের শপথ, তোমাদের অবশ্যই ওঠানো হবে, তারপর তোমরা কী করেছ তা অবশ্যই জানানো হবে, আর আল্লাহর জন্য এ কাজ সহজ। এ আয়াতের আদেশ দাঁড়িয়ে আছে সেই শপথের উপর।"
          },
          {
            "en": "Ibn Kathir, in the abridged English edition of his commentary, counts 64:7 as the third verse in which Allah orders His Messenger to swear by his Lord that the Resurrection will come; the other two are 10:53 and 34:3. That oath is the ground on which this verse stands. Having heard it, the listener is not left to admire a strong answer to an old denial. The very next words tell him what to do with it: believe. The oath settles the question, and the command asks for a response.",
            "bn": "ইবন কাসীরের তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, ৬৪:৭ হলো সেই তৃতীয় আয়াত, যেখানে আল্লাহ তাঁর রসূলকে আদেশ দিয়েছেন রবের নামে শপথ করে বলতে যে পুনরুত্থান ঘটবেই। অন্য দুটি হলো ১০:৫৩ আর ৩৪:৩। এ আয়াত দাঁড়িয়ে আছে সেই শপথের ভিতের উপর। শপথ শোনার পর শ্রোতাকে শুধু একটা জোরালো জবাবের তারিফ করার জন্য ছেড়ে দেওয়া হয়নি। ঠিক পরের কথাতেই তাকে বলা হচ্ছে এখন কী করতে হবে: ঈমান আনো। শপথ প্রশ্নের মীমাংসা করে দিল, আর আদেশ চাইছে সাড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Addressed to the Deniers",
          "bn": "অস্বীকারকারীদের প্রতি ডাক"
        },
        "p": [
          {
            "en": "At-Tabari names the addressees outright. He glosses the command as: so affirm Allah and His Messenger, you polytheists who deny the resurrection, and affirm the Messenger's news to you that you will be raised after your death and brought out of your graves after you have decayed. Belief here has a definite content. It is belief in Allah, and it is also belief in the very report the deniers had just rejected. The Muyassar keeps the same address in a short aside: believe in Allah and His Messenger, O polytheists.",
            "bn": "তাবারী সরাসরি বলে দেন কাদের ডাকা হচ্ছে। তাঁর ব্যাখ্যায় আদেশটা এরকম: হে পুনরুত্থান অস্বীকারকারী মুশরিকরা, আল্লাহ ও তাঁর রসূলকে সত্য বলে মেনে নাও। আর রসূল তোমাদের যে খবর দিয়েছেন, তা-ও মেনে নাও: মৃত্যুর পর তোমাদের ওঠানো হবে, পচে-গলে যাওয়ার পর কবর থেকে বের করে আনা হবে। তাই এখানে ঈমানের একটা নির্দিষ্ট বিষয় আছে। আল্লাহর প্রতি ঈমান তো আছেই, সঙ্গে সেই খবরের প্রতিও, যা অস্বীকারকারীরা এইমাত্র প্রত্যাখ্যান করেছে। মুয়াসসারও ছোট্ট এক টুকরো কথায় একই সম্বোধন রাখে: আল্লাহ ও তাঁর রসূলের প্রতি ঈমান আনো, হে মুশরিকরা।"
          },
          {
            "en": "Al-Qurtubi frames the link as a matter of order: He commanded them to believe after He had made known to them that the Hour would come. As-Sa'di frames it as rescue. Allah mentioned the denial of those who deny the resurrection, he says, and that this denial is what brings on their disbelief in Allah and His signs; then He commanded what protects from ruin and wretchedness, and that is belief in Allah, His Messenger and His Book. One reads the verse as teaching followed by command, the other as danger followed by the way out.",
            "bn": "কুরতুবী সম্পর্কটা দেখেন ক্রমের দিক থেকে: কিয়ামত আসবেই, এ কথা জানিয়ে দেওয়ার পর আল্লাহ তাদের ঈমানের আদেশ দিলেন। সা'দী দেখেন উদ্ধারের দিক থেকে। তিনি বলেন, পুনরুত্থান অস্বীকারকারীদের অস্বীকারের কথা আল্লাহ উল্লেখ করেছেন, আর এ-ও যে এই অস্বীকারই আল্লাহ ও তাঁর আয়াতের প্রতি তাদের কুফরির কারণ। তারপর তিনি আদেশ দিলেন সেই জিনিসের, যা ধ্বংস আর দুর্ভাগ্য থেকে বাঁচায়: আল্লাহ, তাঁর রসূল আর তাঁর কিতাবের প্রতি ঈমান। একজন আয়াতটি পড়েন জানানোর পরে আদেশ হিসেবে, অন্যজন বিপদের পরে বেরোনোর পথ হিসেবে।"
          },
          {
            "en": "Because the address falls on people who denied the resurrection, one thing should be said plainly. The verse describes their claim, answers it and calls them to believe; it licenses nothing against any living person or community. What it hands the reader is an invitation first spoken to those furthest from it. If the door was opened to them, the reader who already believes has no reason to think it closed to anyone else, and every reason to walk through it again himself.",
            "bn": "সম্বোধনটা যেহেতু পুনরুত্থান অস্বীকারকারীদের প্রতি, একটা কথা সোজাসুজি বলা দরকার। আয়াতটি তাদের দাবির বর্ণনা দেয়, জবাব দেয়, আর তাদের ঈমানের দিকে ডাকে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এটি দেয় না। পাঠকের হাতে এটি তুলে দেয় এমন এক দাওয়াত, যা প্রথম শোনানো হয়েছিল সবচেয়ে দূরে থাকা মানুষদের। তাদের জন্যই যদি দরজা খোলা হয়ে থাকে, তবে যে পাঠক আগে থেকেই ঈমান এনেছেন, অন্য কারও জন্য দরজা বন্ধ ভাবার কোনো কারণ তাঁর নেই। বরং নিজে আবার সেই দরজা দিয়ে ঢোকার সব কারণই আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Objects of One Verb",
          "bn": "এক ক্রিয়ার তিন বিষয়"
        },
        "p": [
          {
            "en": "The verb aminu, believe, takes three objects joined by and: Allah, His Messenger, and the light. As-Sa'di restates them as belief in Allah, His Messenger and His Book, so the third object is the Qur'an under another name. The second object is tied to the first by a possessive, rasulihi, His Messenger; the third is tied to Him by a verb, alladhi anzalna, which We sent down. Neither stands on its own. The Messenger is believed in as His Messenger, and the light as the light He sent.",
            "bn": "'আমিনূ' (ঈমান আনো) ক্রিয়ার বিষয় তিনটি, 'ওয়া' দিয়ে জোড়া: আল্লাহ, তাঁর রসূল আর নূর। সা'দী তিনটিকে বলেন আল্লাহ, তাঁর রসূল ও তাঁর কিতাবের প্রতি ঈমান। অর্থাৎ তৃতীয়টি অন্য নামে কুরআন। দ্বিতীয়টি প্রথমটির সঙ্গে বাঁধা ছোট্ট 'হী' দিয়ে: রাসূলিহী, তাঁর রসূল। তৃতীয়টি তাঁর সঙ্গে বাঁধা একটি ক্রিয়া দিয়ে: আল্লাযী আনযালনা, যা আমি নাযিল করেছি। কোনোটিই একা দাঁড়িয়ে নেই। রসূলের প্রতি ঈমান মানে তাঁকে আল্লাহর রসূল বলে মানা, আর নূরের প্রতি ঈমান মানে একে আল্লাহর পাঠানো বলে মানা।"
          },
          {
            "en": "The grammar also turns. The first two objects speak of Allah from outside, by name: in Allah, and His Messenger. Then, with the light, the speaker becomes We: the light which We sent down. The same sentence that names Allah from outside ends with Him speaking of His own act. The Book is not offered as a text that happens to be about Allah; it is the thing He Himself says He sent. The surah keeps Allah and the Messenger side by side a few verses on, in 64:12: obey Allah and obey the Messenger.",
            "bn": "বাক্যের ভঙ্গিও এখানে বদলায়। প্রথম দুটি বিষয়ে আল্লাহর কথা বলা হয়েছে বাইরে থেকে, নাম ধরে: আল্লাহর প্রতি, তাঁর রসূলের প্রতি। তারপর নূরের বেলায় বক্তা নিজেই কথা বলেন: সেই নূর, যা আমি নাযিল করেছি। যে বাক্য আল্লাহর নাম নেয় বাইরে থেকে, সেটিই শেষ হয় তাঁর নিজের মুখে নিজের কাজের কথায়। কিতাবটি তাই আল্লাহ-সম্পর্কিত কোনো লেখা মাত্র নয়। তিনি নিজেই বলছেন, এটি তিনি পাঠিয়েছেন। কয়েক আয়াত পরে ৬৪:১২-তে সূরাটি আল্লাহ ও রসূলকে আবার পাশাপাশি রাখে: আল্লাহর আনুগত্য কর, রসূলের আনুগত্য কর।"
          }
        ]
      },
      {
        "h": {
          "en": "The Book Given the Name Light",
          "bn": "যে কিতাবের নাম নূর"
        },
        "p": [
          {
            "en": "On what the light is, the commentaries fetched for this verse speak with one voice. Ibn Kathir, at-Tabari, al-Qurtubi, al-Baghawi and as-Sa'di all say it is the Qur'an, and Ma'arif al-Qur'an says the same. At-Tabari spells out the clause: believe in the light which We sent down, and that is this Qur'an which Allah sent down to His Prophet Muhammad ﷺ. Al-Baghawi says only that it is the Qur'an, and moves on. Where everyone agrees so briefly, there is no dispute to report, only a name to notice.",
            "bn": "নূর কী, এ প্রশ্নে এ আয়াতের জন্য সংগৃহীত তাফসীরগুলো একই কথা বলে। ইবন কাসীর, তাবারী, কুরতুবী, বাগাভী আর সা'দী সবাই বলেন, এটি কুরআন। মাআরিফুল কুরআনও তা-ই বলে। তাবারী বাক্যাংশটা খুলে বলেন: যে নূর আমি নাযিল করেছি তার প্রতি ঈমান আনো, আর তা হলো এই কুরআন, যা আল্লাহ তাঁর নবী মুহাম্মাদ ﷺ-এর উপর নাযিল করেছেন। বাগাভী শুধু বলেন, তা কুরআন, তারপর এগিয়ে যান। সবাই যখন এত সংক্ষেপে একমত, তখন এখানে বলার মতো কোনো মতভেদ নেই। লক্ষ করার আছে শুধু নামটা।"
          },
          {
            "en": "Al-Qurtubi gives the reason for the name: it is a light by which one is guided out of the darkness of misguidance. As-Sa'di grounds it in the word itself. Light, he says, is the opposite of darkness, and what the Book contains of rulings, laws and reports are lights by which one is guided in the deep darkness of ignorance, and by which one walks in the blackness of a pitch-dark night. The Muyassar, restating the verse, turns its third object into an act: be guided by the Qur'an which He sent down to His Messenger.",
            "bn": "নামের কারণ কুরতুবী বলেন এভাবে: এটি এমন নূর, যার সাহায্যে মানুষ গোমরাহির অন্ধকার থেকে বেরিয়ে পথ পায়। সা'দী কারণটা খোঁজেন শব্দটির ভেতরেই। তিনি বলেন, নূর অন্ধকারের বিপরীত। কিতাবে যত বিধান, শরীয়ত আর খবর আছে, সবই একেকটি আলো। জাহালতের ঘন অন্ধকারে সেগুলো দিয়ে পথ পাওয়া যায়, নিকষ কালো রাতের আঁধারে সেগুলোর আলোয় হাঁটা যায়। মুয়াসসার আয়াতটি নিজের ভাষায় বলতে গিয়ে তৃতীয় বিষয়টিকে একটি কাজে পরিণত করে: তিনি তাঁর রসূলের উপর যে কুরআন নাযিল করেছেন, তা থেকে হিদায়াত নাও।"
          }
        ]
      },
      {
        "h": {
          "en": "Shining and Making Things Seen",
          "bn": "নিজে আলো, অন্যকেও আলোকিত"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an draws out what light does. It fulfils two functions: it is luminous in itself, and it makes other things luminous and bright. The Qur'an, it says, is luminous in itself on account of its miraculous nature, and it illuminates what pleases or displeases Allah, the sacred laws, injunctions and commands, and the realities of the Hereafter, which human beings ought to know. The two functions answer two needs. A reader first needs to know that the Book is true, and then needs to see by it.",
            "bn": "নূর কী কাজ করে, মাআরিফুল কুরআন তা খুলে দেখায়। আলোর কাজ দুটি: সে নিজে উজ্জ্বল, আর অন্য জিনিসকেও উজ্জ্বল ও স্পষ্ট করে তোলে। মাআরিফুল কুরআনের ভাষায়, কুরআন তার অলৌকিকতার কারণে নিজেই আলোকিত। আর তা আলোকিত করে আল্লাহ কিসে খুশি আর কিসে নারাজ, শরীয়তের বিধান, আদেশ-নিষেধ, আর আখিরাতের সেই বাস্তবতা, যা মানুষের জানা উচিত। দুটি কাজ দুটি প্রয়োজনের জবাব দেয়। পাঠকের প্রথমে জানা দরকার কিতাবটি সত্য, তারপর দরকার তার আলোয় দেখা।"
          },
          {
            "en": "Read beside 64:7, the last item on that list stands out. The deniers' claim was about the Hereafter: they would never be raised. What the verse offers them next is not a further argument to weigh in the dark but a light to see the matter by, and among the things that light shows are the very realities they had denied. The next verse, 64:9, opens on the Day of Gathering, the day the oath of 64:7 promised. The light is named between the oath and the Day it speaks of.",
            "bn": "৬৪:৭ আয়াতের পাশে রেখে পড়লে তালিকার শেষ বিষয়টি চোখে পড়ে। অস্বীকারকারীদের দাবি ছিল আখিরাত নিয়েই: তাদের আর কখনো ওঠানো হবে না। এরপর আয়াত তাদের সামনে অন্ধকারে বসে মাপার মতো আরেকটা যুক্তি রাখে না। রাখে এমন আলো, যাতে বিষয়টা দেখা যায়। আর সেই আলো যা দেখায়, তার মধ্যে আছে ঠিক সেই বাস্তবতা, যা তারা অস্বীকার করেছিল। পরের আয়াত ৬৪:৯ শুরু হয় একত্র করার দিনের কথা দিয়ে, ৬৪:৭-এর শপথ যে দিনের প্রতিশ্রুতি দিয়েছিল। নূরের উল্লেখ তাই শপথ আর সেই দিনের মাঝখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Learning That Loses Its Way",
          "bn": "পথ হারানো বিদ্যা"
        },
        "p": [
          {
            "en": "As-Sa'di follows his image of light with a strong judgement, and it should be heard as his. Whatever is other than being guided by the Book of Allah, he writes, consists of sciences whose harm is greater than their benefit and whose evil is greater than their good; indeed there is no good or benefit in them, except what agrees with what the messengers brought. The exception is part of the sentence. Quoted without it, the line would say something he did not say.",
            "bn": "নূরের উপমার পরেই সা'দী একটি কঠোর মন্তব্য করেন, আর সেটিকে তাঁর কথা হিসেবেই শুনতে হবে। তিনি লেখেন, আল্লাহর কিতাব দিয়ে হিদায়াত পাওয়ার বাইরে যা কিছু, সেসব এমন বিদ্যা, যার ক্ষতি উপকারের চেয়ে বেশি, যার মন্দ ভালোর চেয়ে বেশি। বরং তাতে কোনো কল্যাণ বা উপকারই নেই, তবে রসূলগণ যা নিয়ে এসেছেন তার সঙ্গে যা মেলে, সেটুকু ছাড়া। ব্যতিক্রমটুকু বাক্যেরই অংশ। এটুকু বাদ দিয়ে উদ্ধৃত করলে বাক্যটা এমন কথা বলবে, যা তিনি বলেননি।"
          },
          {
            "en": "His sentence is framed around guidance: its subject is whatever stands apart from being guided by the Book. The verse itself says nothing about the sciences. It commands belief in a light. What a reader may take from as-Sa'di without overreaching is the question his line raises: is what I learn being read by that light, or is it being asked to replace it? That question is worth carrying into any study, religious or otherwise, and it is a question for the student before it is a verdict on any subject.",
            "bn": "তাঁর বাক্যটি হিদায়াতকে ঘিরেই গাঁথা: এর বিষয় হলো আল্লাহর কিতাব দিয়ে হিদায়াত পাওয়ার বাইরে যা কিছু। আয়াতটি নিজে বিদ্যা নিয়ে কিছু বলে না। এটি আদেশ দেয় একটি নূরের প্রতি ঈমানের। সা'দীর কথা থেকে বাড়াবাড়ি না করে পাঠক যা নিতে পারেন, তা হলো তাঁর বাক্যের তোলা প্রশ্নটা: আমি যা শিখছি, তা কি সেই আলোয় পড়ছি, নাকি তাকে দিয়ে সেই আলোর জায়গা নিতে চাইছি? দ্বীনি হোক বা দুনিয়াবি, যেকোনো পড়াশোনায় এ প্রশ্ন সঙ্গে রাখার মতো। কোনো বিষয়ের উপর রায় দেওয়ার আগে এটি শিক্ষার্থীর নিজের কাছে প্রশ্ন।"
          }
        ]
      },
      {
        "h": {
          "en": "Certainty That Shows in Deeds",
          "bn": "ইয়াকীন যখন আমলে দেখা দেয়"
        },
        "p": [
          {
            "en": "At-Tabari glosses aminu with saddiqu, affirm as true. As-Sa'di also says what the command asks for, and his answer goes further. Belief in Allah, His Messenger and His Book, he writes, requires complete conviction and truthful certainty in them, and acting on what that affirmation demands: carrying out the commands and keeping away from the prohibitions. In his reading the verb aminu carries more than assent. It reaches from the heart into the working day, from saying that the Book is a light to walking by it, from accepting the Messenger to following what he brought.",
            "bn": "তাবারী 'আমিনূ'-র ব্যাখ্যায় বলেন 'সাদ্দিকূ', অর্থাৎ সত্য বলে মেনে নাও। আদেশটা কী চায়, সা'দীও তা বলেন, আর তাঁর জবাব আরও দূর যায়। তাঁর মতে আল্লাহ, তাঁর রসূল ও তাঁর কিতাবের প্রতি ঈমানের দাবি হলো পূর্ণ দৃঢ়তা আর সত্যিকারের ইয়াকীন। সঙ্গে সেই সত্য বলে মেনে নেওয়ার দাবি অনুযায়ী আমল: আদেশ পালন করা, নিষেধ থেকে দূরে থাকা। তাঁর পাঠে 'আমিনূ' ক্রিয়াটি শুধু মৌখিক স্বীকৃতি বহন করে না। তা অন্তর থেকে প্রতিদিনের কাজে গিয়ে পৌঁছায়। কিতাবকে আলো বলা থেকে তার আলোয় হাঁটা পর্যন্ত, রসূলকে মেনে নেওয়া থেকে তিনি যা এনেছেন তার অনুসরণ পর্যন্ত।"
          },
          {
            "en": "The verse's own shape fits his reading. It commands belief, yet its closing line does not say that Allah knows what you believe. It says wa-llahu bima ta'maluna khabir: Allah is Aware of what you do. The word chosen for the end is a word about deeds. A person told to believe in a light is reminded, in the same breath, that what he then does by that light, or does in spite of it, is fully known. Belief is asked first; doing is what the verse leaves ringing in the ear.",
            "bn": "আয়াতের নিজের গড়নও তাঁর পাঠের সঙ্গে মেলে। আয়াতটি ঈমানের আদেশ দেয়, কিন্তু শেষ বাক্যে বলে না যে তোমরা কী বিশ্বাস কর আল্লাহ তা জানেন। বলে: ওয়াল্লাহু বিমা তা'মালূনা খাবীর, তোমরা যা কর আল্লাহ সে সম্পর্কে পুরোপুরি অবগত। শেষে বেছে নেওয়া শব্দটি কাজের শব্দ। যাকে নূরের প্রতি ঈমান আনতে বলা হলো, একই নিঃশ্বাসে তাকে মনে করিয়ে দেওয়া হলো: সেই আলো মেনে, কিংবা তা উপেক্ষা করে, সে যা-ই করুক, সবই জানা। ঈমান চাওয়া হয়েছে আগে, কিন্তু কানে যে কথাটা বাজতে থাকে, তা কাজের কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Not One Deed Slips Past",
          "bn": "কোনো আমলই আড়ালে নয়"
        },
        "p": [
          {
            "en": "The commentators gloss khabir closely. At-Tabari: Allah has full awareness of your deeds, you people, encompassing them and counting them all; nothing of them is hidden from Him, and He will recompense you for all of them. Ibn Kathir: nothing of your deeds is hidden from Him. The Muyassar widens the scope slightly: nothing of your deeds or your words is hidden from Him, and He will recompense you for them on the Day of Resurrection. As-Sa'di: so He will recompense you for your deeds, the righteous and the evil.",
            "bn": "খাবীর শব্দের ব্যাখ্যা তাফসীরকারেরা খুব কাছাকাছি করেন। তাবারী: হে মানুষ, তোমাদের আমল সম্পর্কে আল্লাহ পূর্ণ খবর রাখেন, সবকিছু ঘিরে রেখেছেন, প্রতিটি গুনে রেখেছেন। তার কিছুই তাঁর কাছে গোপন নয়, আর সবকিছুরই তিনি প্রতিদান দেবেন। ইবন কাসীর: তোমাদের কোনো আমলই তাঁর কাছে গোপন থাকে না। মুয়াসসার পরিসর একটু বাড়ায়: তোমাদের কাজ ও কথার কিছুই তাঁর কাছে গোপন নয়, আর কিয়ামতের দিন তিনি এর প্রতিদান দেবেন। সা'দী: তাই তিনি তোমাদের ভালো-মন্দ সব আমলের প্রতিদান দেবেন।"
          },
          {
            "en": "One detail in at-Tabari is worth noticing. He opens the verse with a call to the polytheists who deny the resurrection, but when he reaches the closing line his address becomes you people, ayyuha an-nas. The command was spoken to deniers; the reminder that every deed is counted is, in his gloss, spoken to everyone. The surah had already said in 64:2 that Allah sees what you do; here it says He is aware of it. No commentary fetched for this verse attaches a hadith to it, so none is cited here.",
            "bn": "তাবারীর ব্যাখ্যায় একটি খুঁটিনাটি লক্ষ করার মতো। আয়াতের শুরুতে তিনি ডাকেন পুনরুত্থান অস্বীকারকারী মুশরিকদের। কিন্তু শেষ বাক্যে পৌঁছে তাঁর সম্বোধন হয়ে যায় 'হে মানুষ' (আইয়ুহান নাস)। আদেশ শোনানো হয়েছিল অস্বীকারকারীদের, কিন্তু প্রতিটি আমল গোনা হচ্ছে, এই স্মরণ তাঁর ব্যাখ্যায় সবার জন্য। সূরাটি ৬৪:২ আয়াতে আগেই বলেছে, তোমরা যা কর আল্লাহ তা দেখেন। এখানে বলছে, তিনি সে সম্পর্কে পুরোপুরি অবগত। এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানে কোনো হাদীস উদ্ধৃত হয়নি।"
          },
          {
            "en": "Taken whole, the verse is short: ten Arabic words, a command with three objects and a closing line. Its demand is not short. It asks the reader who has heard that he will be raised and told what he did to believe in the One who will raise him, in the Messenger ﷺ who swore to it, and in the light that shows the way there, and then to live knowing that every deed of that life is in view. The verses that follow describe the Day itself.",
            "bn": "পুরো আয়াতটা ছোট: দশটি আরবি শব্দ, তিনটি বিষয়সহ একটি আদেশ, আর শেষে একটি বাক্য। কিন্তু এর দাবি ছোট নয়। যে পাঠক শুনেছেন তাঁকে ওঠানো হবে আর তাঁর কাজের খবর দেওয়া হবে, আয়াতটি তাঁকে ঈমান আনতে বলে সেই সত্তার প্রতি, যিনি তাঁকে ওঠাবেন। সেই রসূল ﷺ-এর প্রতি, যিনি এর শপথ করেছেন। আর সেই নূরের প্রতি, যা সেখানে পৌঁছানোর পথ দেখায়। তারপর এমনভাবে বাঁচতে বলে, যেন মনে থাকে, এ জীবনের প্রতিটি কাজই চোখের সামনে। পরের আয়াতগুলো সেই দিনেরই বর্ণনা দেয়।"
          }
        ]
      }
    ]
  },
  "64:9": {
    "sections": [
      {
        "h": {
          "en": "A Day Given Two Names",
          "bn": "এক দিনের দুই নাম"
        },
        "p": [
          {
            "en": "Yawma yajma'ukum li-yawmi-l-jam': the Day He gathers you for the Day of Gathering. The verse opens on a time word with nothing visibly governing it, and al-Qurtubi offers three answers. It may hang on la-tunabba'unna, you will surely be informed, in 64:7; or on khabir, Aware, closing 64:8, since that word carries a threat: Allah will requite you on the Day He gathers you; or on an implied remember. The Muyassar and as-Sa'di both open with that command.",
            "bn": "ইয়াওমা ইয়াজমাউকুম লিইয়াওমিল জাম: যেদিন তিনি তোমাদের একত্র করবেন একত্র হওয়ার দিনের জন্য। আয়াতটি শুরু হয়েছে সময়বাচক শব্দ দিয়ে, অথচ তাকে কোন শব্দ নিয়ন্ত্রণ করছে, তা চোখে পড়ে না। কুরতুবী এর তিনটি উত্তর দেন। হয় ৬৪:৭-এর লাতুনাব্বাউন্না, তোমাদের অবশ্যই জানিয়ে দেওয়া হবে। নয়তো ৬৪:৮-এর শেষ শব্দ খাবীর, সম্যক অবগত, কারণ এতে হুমকির সুর আছে: যেদিন তিনি তোমাদের একত্র করবেন, সেদিন আল্লাহ প্রতিফল দেবেন। অথবা উহ্য আদেশ: স্মরণ করো। মুয়াসসার আর সা'দী দুজনেই ব্যাখ্যা শুরু করেন এই আদেশ দিয়ে।"
          },
          {
            "en": "Al-Qurtubi notes that most read yajma'ukum, He gathers, with ya', since Allah's name came first, while Ya'qub and others read najma'ukum, We gather, with nun, matching the We of 64:8. Either way the Day carries two names in one breath. Ibn Kathir explains the first as the Day of Resurrection, and Ma'arif al-Qur'an says plainly that both are its names.",
            "bn": "কুরতুবী জানান, অধিকাংশ কারী পড়েন ইয়াজমাউকুম, তিনি একত্র করবেন, ইয়া দিয়ে, কারণ আল্লাহর নাম আগে এসেছে। আর ইয়াকূবসহ কয়েকজন পড়েন নাজমাউকুম, আমি একত্র করব, নূন দিয়ে, ৬৪:৮-এর 'আমি'-র সঙ্গে মিল রেখে। যেভাবেই পড়া হোক, একই নিঃশ্বাসে দিনটির দুই নাম উচ্চারিত হয়। ইবন কাসীর প্রথম নামটির ব্যাখ্যা দেন কিয়ামতের দিন বলে। আর মাআরিফুল কুরআন সোজাসুজি বলে, দুটোই কিয়ামতের নাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Gathered, and Gathered With",
          "bn": "কারা একত্র হবে, কিসের সঙ্গে"
        },
        "p": [
          {
            "en": "Who is gathered? Ibn Kathir: the first and the last, on one plain, where a caller makes them all hear and the sight takes them all in, as in 11:103, a Day for which mankind is gathered, and in 56:49 and 56:50. Al-Baghawi widens the circle to the people of the heavens and the earth, and at-Tabari gives the purpose in a word: the creatures are gathered lil-'ard, for the presentation.",
            "bn": "কারা একত্র হবে? ইবন কাসীর বলেন: আগের ও পরের সবাই, একই প্রান্তরে, যেখানে একজন আহ্বানকারীর ডাক সবাই শুনবে, আর দৃষ্টি সবাইকে একসঙ্গে দেখতে পাবে। তিনি পাশে রাখেন ১১:১০৩, যেদিন সব মানুষকে একত্র করা হবে, আর ৫৬:৪৯ ও ৫৬:৫০। বাগাভী বৃত্তটা আরও বড় করেন: আসমান ও যমীনের সব অধিবাসী। আর তাবারী উদ্দেশ্যটা বলেন এক শব্দে: সৃষ্টিকে একত্র করা হবে লিল-আরদ, হাজির করার জন্য।"
          },
          {
            "en": "Al-Qurtubi keeps that plain meaning, adding mankind and jinn, and then lists other readings, each under it is said. It is the Day Allah brings every servant together with his deeds; the Day the wrongdoer and the person he wronged meet; the Day every prophet is gathered with his community; the Day the reward of the obedient and the punishment of the disobedient are brought together. He ranks none above the rest, and the wronged return below.",
            "bn": "কুরতুবী এই সাধারণ অর্থটা রাখেন, সঙ্গে যোগ করেন মানুষ ও জিন। তারপর 'বলা হয়' বলে আরও কয়েকটি ব্যাখ্যা আনেন। এ সেই দিন, যেদিন আল্লাহ প্রত্যেক বান্দাকে তার আমলের সঙ্গে মিলিয়ে দেবেন। যেদিন জালিম আর মজলুম মুখোমুখি হবে। যেদিন প্রত্যেক নবী তাঁর উম্মতের সঙ্গে একত্র হবেন। যেদিন অনুগতদের পুরস্কার আর নাফরমানদের শাস্তি একসঙ্গে সামনে আসবে। কোনোটিকে তিনি অন্যগুলোর উপরে রাখেননি। মজলুমের কথা নিচে আবার ফিরে আসবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Borrowed From Trade",
          "bn": "বাজারের ভাষা থেকে নেওয়া শব্দ"
        },
        "p": [
          {
            "en": "At-taghabun is built on ghabn, which al-Qurtubi defines as naqs, a shortfall. The Arabs say ghabanahu when a man took a thing from another below its worth, and ghabantu fulanan when you traded with someone and the loss fell on him while the upper hand was yours. Al-Baghawi adds that ghabn is fawt al-hazz, missing one's share, and that taghabun is the pattern of mutual action: a deal between parties, one of whom loses.",
            "bn": "তাগাবুন শব্দের মূলে আছে গাবন। কুরতুবী এর অর্থ বলেন নাকস, অর্থাৎ ঘাটতি। আরবরা বলে গাবানাহু, যখন কেউ অন্যের কাছ থেকে কোনো জিনিস তার ন্যায্য দামের চেয়ে কমে নিয়ে নেয়। আর বলে গাবানতু ফুলানান, যখন আপনি কারও সঙ্গে বেচাকেনা করলেন, লোকসানটা পড়ল তার ঘাড়ে, আর লাভ রইল আপনার হাতে। বাগাভী যোগ করেন, গাবন হলো ফাওতুল হাজ্জ, নিজের প্রাপ্য ভাগটা হাতছাড়া হওয়া। আর তাগাবুন শব্দের গড়ন পারস্পরিক কাজের: কয়েক পক্ষের এক লেনদেন, যাতে একজন ঠকে।"
          },
          {
            "en": "Ma'arif al-Qur'an adds a distinction from ar-Raghib al-Isfahani: ghubina, in the passive, is said of a loss in money, while ghabina is said of a lapse in judgement. The mutual form, it says, usually means two parties causing or exposing each other's loss, but here the sense runs one way: the Day lays bare the loss of those who disbelieved, an accepted use of the form as well.",
            "bn": "মাআরিফুল কুরআন রাগিব ইসফাহানী থেকে একটি পার্থক্য তুলে আনে। কর্মবাচ্যে গুবিনা বলা হয় টাকাপয়সার লোকসানে। আর গাবিনা বলা হয় যখন কারও বিচারবুদ্ধিতে ঘাটতি পড়ে। মাআরিফ বলে, পারস্পরিক গড়নের শব্দে সাধারণত বোঝায় দুই পক্ষ একে অন্যকে লোকসানে ফেলছে বা একে অন্যের লোকসান প্রকাশ করছে। কিন্তু এখানে অর্থটা একমুখী: সেদিন কাফিরদের লোকসান প্রকাশ হয়ে পড়বে। এমন ব্যবহারও শব্দটির স্বীকৃত ব্যবহার।"
          },
          {
            "en": "But what deal was struck, that anyone could be cheated in it? Al-Qurtubi raises the objection and answers that the word is a likeness from buying and selling, as in 2:16, those who bought misguidance with guidance and whose trade did not profit. The people of Paradise bought the Hereafter and paid for it with the world; the people of the Fire bought the world and paid with the Hereafter. It is an exchange, he says, by extension and figure.",
            "bn": "কিন্তু লেনদেনটা হলো কোথায়, যে কেউ তাতে ঠকবে? আপত্তিটা কুরতুবী নিজেই তোলেন। তাঁর উত্তর: শব্দটি কেনাবেচা থেকে নেওয়া উপমা, যেমন ২:১৬ আয়াতে, যারা হিদায়াতের বদলে গোমরাহি কিনেছে, তাদের ব্যবসায় লাভ হয়নি। জান্নাতবাসীরা আখিরাত কিনেছে, দাম দিয়েছে দুনিয়া ছেড়ে। জাহান্নামবাসীরা দুনিয়া কিনেছে, দাম দিয়েছে আখিরাত ছেড়ে। কুরতুবী বলেন, এ বিনিময় প্রসারিত ও রূপক অর্থে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Early Readers on Taghabun",
          "bn": "প্রথম যুগের ব্যাখ্যায় তাগাবুন"
        },
        "p": [
          {
            "en": "The earliest explanation is from Ibn 'Abbas (RA). At-Tabari carries it through 'Ali ibn Abi Talha: one of the names of the Day of Resurrection, which Allah made great and warned His servants of. Ibn Kathir gives the reason with it: the people of Paradise get the better of the people of the Fire. At-Tabari makes that his own gloss, says the people of interpretation said the same, and gives Mujahid and Qatada with their chains in nearly those words.",
            "bn": "সবচেয়ে প্রাচীন ব্যাখ্যাটি ইবন আব্বাস (রাঃ)-এর। তাবারী আলী ইবন আবী তালহার সূত্রে বর্ণনা করেন: এটি কিয়ামতের দিনের একটি নাম, আল্লাহ দিনটিকে মহান করেছেন আর বান্দাদের এ সম্পর্কে সতর্ক করেছেন। ইবন কাসীর সঙ্গে কারণটাও দেন: জান্নাতবাসীরা জাহান্নামবাসীদের উপর জিতে যাবে। তাবারী এটিকেই নিজের ব্যাখ্যা হিসেবে নেন, বলেন ব্যাখ্যাকারেরা এমনই বলেছেন, তারপর সনদসহ মুজাহিদ ও কাতাদার কথা আনেন। দুজনের কথা প্রায় হুবহু এক।"
          },
          {
            "en": "Ibn Kathir closes with Muqatil ibn Hayyan: there is no taking-the-better greater than that these enter Paradise and those are led away to the Fire. The Muyassar spells out the same picture with a careful balance. On that Day the disparity between creatures becomes visible, and the believers get the better of the disbelievers and the sinners: the people of faith enter Paradise by Allah's mercy, and the people of disbelief enter the Fire by Allah's justice. Paradise is named as mercy, and the Fire as justice.",
            "bn": "ইবন কাসীর শেষ করেন মুকাতিল ইবন হাইয়ানের কথায়: এরা জান্নাতে ঢুকবে আর ওদের জাহান্নামে নিয়ে যাওয়া হবে, এর চেয়ে বড় ঠকা আর হয় না। মুয়াসসার একই ছবি আঁকে, তবে মাপা ভারসাম্যে। সেদিন সৃষ্টির মধ্যকার ব্যবধান চোখের সামনে এসে যাবে। মু'মিনরা কাফির আর ফাসিকদের উপর জিতে যাবে। ঈমানদাররা জান্নাতে যাবে আল্লাহর রহমতে, কুফরের লোকেরা জাহান্নামে যাবে আল্লাহর ইনসাফে। জান্নাতকে বলা হলো রহমত, আর জাহান্নামকে ইনসাফ।"
          },
          {
            "en": "As-Sa'di draws the scene at length. Allah halts the first and the last in a vast and fearful standing and tells them what they did. Then the difference shows: some are raised to the highest of 'Illiyyin, to lofty chambers holding every delight; others are lowered to the lowest of the low, a place of grief and severe punishment, the fruit of what they sent ahead in their lives. The criminals learn they stood on nothing, and that they are the losers.",
            "bn": "সা'দী দৃশ্যটা আঁকেন বিস্তারে। আল্লাহ আগের ও পরের সবাইকে এক ভয়ংকর বিশাল অবস্থানে দাঁড় করাবেন, আর তারা যা করেছে তা জানিয়ে দেবেন। তখনই ব্যবধানটা স্পষ্ট হবে। কাউকে তোলা হবে ইল্লিয়্যীনের সর্বোচ্চ স্তরে, সব আনন্দে ভরা উঁচু কক্ষে। কাউকে নামানো হবে সবচেয়ে নিচে, দুঃখ আর কঠিন আযাবের জায়গায়। সা'দী বলেন, এ হলো জীবনে তারা আগে যা পাঠিয়েছে তারই ফল। অপরাধীরা তখন বুঝবে, তারা আসলে কিছুর উপরই ছিল না, আর তারাই ক্ষতিগ্রস্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Houses, One Taken",
          "bn": "দুটি ঘর, একটি হাতছাড়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi then gives the reading that makes the trade literal. Allah divided creation into a party for the Garden and a party for the Fire, and the places of all are laid out in both. When a servant is forsaken and joins the people of the Fire, the one granted success receives his place in the Garden, and the successful one's place in the Fire goes to him. It is as if an exchange took place, and so taghabun happened. Elsewhere, he adds, this is told as inheritance, as in Surah al-Mu'minun.",
            "bn": "এরপর কুরতুবী এমন ব্যাখ্যা দেন, যাতে লেনদেনটা প্রায় আক্ষরিক হয়ে যায়। আল্লাহ সৃষ্টিকে ভাগ করেছেন জান্নাতের দল আর জাহান্নামের দলে, আর সবার জায়গা দুই জায়গাতেই রাখা আছে। কোনো বান্দা তাওফীক থেকে বঞ্চিত হয়ে জাহান্নামীদের দলে গেলে, তাওফীকপ্রাপ্ত একজন জান্নাতে তার জায়গাটা পেয়ে যায়। আর জাহান্নামে তাওফীকপ্রাপ্তের যে জায়গা ছিল, তা যায় বঞ্চিতের ভাগে। কুরতুবী বলেন, যেন বিনিময় হয়ে গেল, আর এভাবেই তাগাবুন ঘটল। তিনি যোগ করেন, অন্যত্র একে বলা হয়েছে উত্তরাধিকার, যেমন সূরা মু'মিনূনে।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi both give the commentators' definition that follows: al-maghbun is the one cheated of his family and his dwellings in Paradise. Ma'arif al-Qur'an fills in the scene from narrations. Each person has two abodes. Believers are shown the abode in the Fire they were spared, so their thanks deepens; disbelievers are shown the abode in Paradise they forfeited, so their regret sharpens. One such narration, from Ibn Majah (4341), is quoted with its grading at 23:11 and not repeated here.",
            "bn": "বাগাভী ও কুরতুবী দুজনেই এ থেকে আসা তাফসীরকারদের সংজ্ঞাটি দেন: মাগবূন হলো সে, যে জান্নাতে নিজের পরিবার আর ঘরবাড়ি হারিয়ে ঠকেছে। মাআরিফুল কুরআন বিভিন্ন বর্ণনা থেকে দৃশ্যটা পূর্ণ করে। প্রত্যেকের দুটি ঘর। মু'মিনদের দেখানো হবে জাহান্নামের সেই ঘর, যা থেকে তারা বেঁচে গেছে, যাতে শোকর আরও গভীর হয়। কাফিরদের দেখানো হবে জান্নাতের সেই ঘর, যা তারা হারিয়েছে, যাতে আফসোস আরও তীব্র হয়। এমন একটি বর্ণনা ইবন মাজাহতে আছে (৪৩৪১)। এর শব্দ ও মান ২৩:১১ আয়াতে আলোচিত হয়েছে, এখানে পুনরাবৃত্তি করা হলো না।"
          },
          {
            "en": "Al-Qurtubi also records az-Zajjaj, who carries the word inside the Garden itself: the one whose rank is raised in Paradise gets the better of the one whose rank is below his. On that reading taghabun is not only the gap between the two destinations. It also runs between neighbours in the same Garden, where one rank looks up at another and knows what more it might have had.",
            "bn": "কুরতুবী যাজ্জাজের কথাও আনেন, যিনি শব্দটিকে জান্নাতের ভেতরেও নিয়ে যান: জান্নাতে যার মর্যাদা উঁচু, সে তার চেয়ে নিচের স্তরের লোকের উপর জিতে যায়। এ ব্যাখ্যায় তাগাবুন কেবল দুই ঠিকানার ব্যবধান নয়। একই জান্নাতের প্রতিবেশীদের মধ্যেও তা চলে। নিচের স্তর উপরের দিকে তাকিয়ে বোঝে, আরও কতটা পাওয়া যেত।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Wronged Are Paid",
          "bn": "মজলুম যেদিন পাওনা পাবে"
        },
        "p": [
          {
            "en": "A second strand ties the word to wrongs between people. Al-Qurtubi listed the meeting of wrongdoer and wronged among the meanings of the Day of Gathering, and Ma'arif al-Qur'an, explaining the name at-taghabun, brings two narrations on how that account is settled. The first, cited through al-Mazhari, is the hadith of the bankrupt, which Sahih Muslim records at 2581: the man who comes with prayer, fasting and zakah, having also abused, slandered, seized wealth and shed blood. It is quoted in full at 26:183.",
            "bn": "আরেকটি ধারা শব্দটিকে মানুষে মানুষে অন্যায়ের সঙ্গে জুড়ে দেয়। কুরতুবী একত্র হওয়ার দিনের অর্থের মধ্যে জালিম আর মজলুমের মুখোমুখি হওয়ার কথা বলেছিলেন। আর মাআরিফুল কুরআন তাগাবুন নামের ব্যাখ্যায় দুটি বর্ণনা আনে, সেই হিসাব কীভাবে মেটানো হবে তা নিয়ে। প্রথমটি মাযহারীর সূত্রে, দেউলিয়া ব্যক্তির হাদীস, যা সহীহ মুসলিমে আছে (২৫৮১)। সে আসবে নামাজ, রোজা আর যাকাত নিয়ে, অথচ কাউকে গালি দিয়েছে, কারও নামে অপবাদ দিয়েছে, কারও সম্পদ খেয়েছে, কারও রক্ত ঝরিয়েছে। পুরো হাদীসটি ২৬:১৮৩ আয়াতে উদ্ধৃত হয়েছে।"
          },
          {
            "en": "Ma'arif cites the second from Sahih al-Bukhari (2449), from Abu Hurayrah (RA). Allah's Messenger ﷺ said: \"Whoever has oppressed another person concerning his reputation or anything else, he should beg him to forgive him before the Day of Resurrection when there will be no money (to compensate for wrong deeds), but if he has good deeds, those good deeds will be taken from him according to his oppression which he has done, and if he has no good deeds, the sins of the oppressed person will be loaded on him.\" Neither narration names this verse; Ma'arif brings them to explain the name.",
            "bn": "দ্বিতীয়টি মাআরিফ উদ্ধৃত করে সহীহ বুখারী থেকে (২৪৪৯), আবু হুরায়রা (রাঃ)-এর সূত্রে। রাসূলুল্লাহ ﷺ বলেছেন: \"কারও সম্মানহানি বা অন্য কোনো বিষয়ে যে তার উপর জুলুম করেছে, সে যেন আজই তার কাছ থেকে মাফ চেয়ে নেয়, সেই দিন আসার আগে, যেদিন কোনো দিনার বা দিরহাম থাকবে না। তার কোনো নেক আমল থাকলে, জুলুমের পরিমাণ অনুযায়ী তা তার কাছ থেকে নিয়ে নেওয়া হবে। আর তার কোনো নেকি না থাকলে, মজলুমের গুনাহ নিয়ে তার উপর চাপিয়ে দেওয়া হবে।\" কোনো বর্ণনাতেই এ আয়াতের উল্লেখ নেই। নামটির ব্যাখ্যা হিসেবে মাআরিফ এগুলো এনেছে।"
          },
          {
            "en": "Al-Qurtubi relays from al-Hasan and Qatada a saying that opens with it has reached us: taghabun lies in three kinds of men. One taught knowledge he neglected himself and was wretched by it, while his student acted on it and was saved. One gathered wealth by means he will be asked about, clung to it, fell short in obedience for it, and left it to an heir who spent it in obedience. And one owned a slave who obeyed his Lord and was happy, while the master disobeyed and was wretched.",
            "bn": "কুরতুবী হাসান ও কাতাদা থেকে একটি কথা উদ্ধৃত করেন, যা শুরু হয় 'আমাদের কাছে পৌঁছেছে' বলে: তাগাবুন ঘটে তিনটি শ্রেণির মানুষের বেলায়। একজন অন্যকে ইলম শিখিয়েছে, অথচ নিজে তা অবহেলা করে হতভাগা হয়েছে, আর তার ছাত্র সে অনুযায়ী আমল করে মুক্তি পেয়েছে। আরেকজন এমন পথে সম্পদ জমিয়েছে যার জবাব দিতে হবে, আঁকড়ে রেখেছে, এর জন্য রবের আনুগত্যে ত্রুটি করেছে, তারপর রেখে গেছে এমন উত্তরাধিকারীর জন্য, যে তা আনুগত্যে খরচ করেছে। আর তৃতীয়জনের এক গোলাম রবের আনুগত্য করে সৌভাগ্যবান হয়েছে, অথচ মনিব নাফরমানি করে হতভাগা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Loss Nothing Makes Good",
          "bn": "যে ক্ষতি আর পূরণ হয় না"
        },
        "p": [
          {
            "en": "The loss is not the disbeliever's alone. Al-Baghawi and al-Qurtubi both say that on that Day the loss of every disbeliever appears, for leaving faith, and of every believer, for falling short in ihsan; al-Qurtubi adds, and for wasting the days. Ma'arif al-Qur'an likens the name to the Day of Regret in 19:39 and cites Ruh al-Ma'ani: the wrongdoers regret their wrongs, the righteous regret their shortfalls in good deeds, and so everyone feels a loss.",
            "bn": "ক্ষতিটা কেবল কাফিরের নয়। বাগাভী ও কুরতুবী দুজনেই বলেন, সেদিন প্রত্যেক কাফিরের ক্ষতি প্রকাশ পাবে ঈমান ছেড়ে দেওয়ার কারণে, আর প্রত্যেক মু'মিনের ক্ষতি প্রকাশ পাবে ইহসানে ত্রুটির কারণে। কুরতুবী যোগ করেন: আর দিনগুলো নষ্ট করার কারণে। মাআরিফুল কুরআন নামটিকে মিলিয়ে দেখে ১৯:৩৯ আয়াতের আফসোসের দিনের সঙ্গে, আর রূহুল মাআনী থেকে উদ্ধৃত করে: জালিমরা আফসোস করবে নিজেদের জুলুমের জন্য, নেককাররা নেক আমলে নিজেদের ঘাটতির জন্য। তাই সেদিন প্রত্যেকেই কোনো না কোনো ক্ষতি টের পাবে।"
          },
          {
            "en": "Al-Qurtubi then quotes Ibn al-'Arabi on a point of law drawn from the verse. Some scholars of his school reasoned that since Allah assigned taghabun to the Day of Resurrection, gross ghabn has no standing in worldly sales: goods sold at more than a third above their worth may be returned. Ibn al-'Arabi calls the question long and gives its core: cheating is forbidden as deception, but a little of it no one can avoid, so it stands, while much can be guarded against, so it is returned.",
            "bn": "এরপর কুরতুবী ইবনুল আরাবীর একটি ফিকহি আলোচনা উদ্ধৃত করেন, যা এ আয়াত থেকেই বের করা। তাঁর মাযহাবের কিছু আলিম যুক্তি দিয়েছেন: আল্লাহ যখন তাগাবুনকে কিয়ামতের দিনের সঙ্গে নির্দিষ্ট করেছেন, তখন দুনিয়ার কেনাবেচায় বড় রকমের ঠকানোর বৈধতা নেই। ন্যায্য দামের চেয়ে এক-তৃতীয়াংশের বেশিতে বেচা পণ্য ফেরত দেওয়া যায়। ইবনুল আরাবী বলেন, প্রশ্নটি দীর্ঘ আলোচনার, তবে মূল কথাটা তিনি দেন। ঠকানো হারাম, কারণ তা প্রতারণা। কিন্তু সামান্য ঠকা থেকে কেউই বাঁচতে পারে না, তাই সেটুকু চলে যায়। বেশি ঠকা থেকে সাবধান থাকা যায়, তাই তা ফেরতযোগ্য।"
          },
          {
            "en": "From that he draws a meaning for the verse: that is the Day of the taghabun that is never made good. Worldly ghabn is recovered either by returning the goods or by profit in another sale, he says, but whoever loses the Garden has no recovery, ever. Al-Qurtubi says the same in his own words: taghabun can happen on other days, but the verse means the kind whose end admits no repair. Every other bad bargain in a life can still be set right.",
            "bn": "এ থেকে তিনি আয়াতের একটি অর্থ বের করেন: সেটা এমন তাগাবুনের দিন, যার ক্ষতি আর কখনো পূরণ হয় না। তাঁর ভাষায়, দুনিয়ার ঠকা পুষিয়ে নেওয়া যায় পণ্য ফেরত দিয়ে, নয়তো অন্য কোনো বেচাকেনায় লাভ করে। কিন্তু যে জান্নাত হারাল, তার আর কোনো পূরণ নেই, কোনোদিন না। কুরতুবীও নিজের ভাষায় একই কথা বলেন: অন্য দিনেও তাগাবুন ঘটতে পারে, তবে আয়াতে বোঝানো হয়েছে সেই তাগাবুন, যার শেষ পরিণামের আর কোনো মেরামত নেই। জীবনের বাকি সব বাজে সওদা এখনো শুধরে নেওয়া যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Price Named at Once",
          "bn": "দামটা সঙ্গে সঙ্গেই বলা"
        },
        "p": [
          {
            "en": "As-Sa'di hears the rest of the verse as an answer, as if someone asked: by what, then, come success and ruin? So Allah named the causes. Wa man yu'min billah: whoever believes in Allah, with a complete faith covering all He commanded belief in. Wa ya'mal salihan: and does righteousness, obligatory and voluntary, giving Allah His rights and His servants theirs. At-Tabari glosses the pair: whoever affirms Allah, obeys Him, and stops at His command and prohibition.",
            "bn": "সা'দী আয়াতের বাকি অংশকে শোনেন একটা প্রশ্নের উত্তর হিসেবে। যেন কেউ জিজ্ঞেস করল: তাহলে সফলতা আর সর্বনাশ আসে কিসের মাধ্যমে? তখন আল্লাহ কারণগুলো বলে দিলেন। ওয়া মাই ইউ'মিন বিল্লাহ: যে আল্লাহর উপর ঈমান আনে, পূর্ণ ঈমান, আল্লাহ যা কিছুর উপর ঈমান আনতে বলেছেন তার সবটাকে ঘিরে। ওয়া ইয়া'মাল সালিহা: আর নেক আমল করে, ফরজ ও নফল দুটোই, আল্লাহর হক আর বান্দার হক আদায় করে। তাবারীও এই জোড়ার ব্যাখ্যা দেন: যে আল্লাহকে সত্য বলে মানে, তাঁর আনুগত্য করে, আর তাঁর আদেশ-নিষেধের সীমায় থেমে যায়।"
          },
          {
            "en": "Then the promise. Yukaffir 'anhu sayyi'atihi, at-Tabari says, means He erases his sins; al-Baghawi records that the people of Madinah and Syria read nukaffir and nudkhilhu, We remove and We admit, with nun. The gardens are orchards with rivers running beneath their trees, in at-Tabari, or beneath their palaces, in the Muyassar. Khalidina fiha abadan: staying there forever, says at-Tabari, neither dying nor leaving. And that is al-fawz al-'azim: in at-Tabari, the great deliverance; in the Muyassar, the success after which there is no other.",
            "bn": "তারপর প্রতিশ্রুতি। ইউকাফফির আনহু সাইয়িআতিহ, তাবারী বলেন, এর অর্থ তিনি তার গুনাহ মুছে দেবেন। বাগাভী জানান, মদীনা ও শামের কারীরা পড়েছেন নুকাফফির ও নুদখিলহু, নূন দিয়ে: আমি মুছে দেব, আমি প্রবেশ করাব। জান্নাত হলো এমন বাগান, তাবারীর ভাষায় যার গাছের নিচ দিয়ে নদী বয়ে যায়, মুয়াসসারের ভাষায় যার প্রাসাদের নিচ দিয়ে। খালিদীনা ফীহা আবাদা: তাবারী বলেন, সেখানে চিরকাল থাকবে, মরবেও না, বেরও হবে না। আর এটাই আল-ফাওযুল আযীম: তাবারীর কাছে মহা মুক্তি, মুয়াসসারের কাছে এমন সাফল্য, যার পরে আর কোনো সাফল্য নেই।"
          },
          {
            "en": "Ibn Kathir reads this verse with the next, where those who disbelieved and denied are named the companions of the Fire (64:10). The verse describes two outcomes on one Day and licenses nothing against any living person or community; it gives no one the right to say who will be found the loser. What it gives the reader is the terms, stated while the market is still open: believe, do right, settle what you owe, before the books close.",
            "bn": "ইবন কাসীর এ আয়াতকে পড়েন পরের আয়াতের সঙ্গে, যেখানে যারা কুফরি করেছে আর আয়াতগুলোকে মিথ্যা বলেছে, তাদের বলা হয়েছে জাহান্নামের অধিবাসী (৬৪:১০)। আয়াতটি বর্ণনা করে একই দিনে দুই পরিণাম, এর বেশি কিছু নয়। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। কে সেদিন ক্ষতিগ্রস্ত বলে প্রমাণিত হবে, তা বলার অধিকারও কাউকে দেওয়া হয়নি। পাঠকের হাতে আয়াত তুলে দেয় শর্তগুলো, বাজার খোলা থাকতেই: ঈমান আনুন, নেক আমল করুন, অন্যের পাওনা মিটিয়ে দিন, খাতা বন্ধ হওয়ার আগেই।"
          }
        ]
      }
    ]
  },
  "64:11": {
    "sections": [
      {
        "h": {
          "en": "After the Two Destinations",
          "bn": "দুই পরিণতির পর"
        },
        "p": [
          {
            "en": "Surah at-Taghabun has just set the two ends side by side. 64:9 names the Day of Assembly the Day of Taghabun and promises whoever believes and does righteous deeds the removal of his misdeeds and gardens; 64:10 names the companions of the Fire. Then 64:11 turns from the end to the present, and to what a believer meets most often in it: the blow he did not choose. Ma asaba min musibatin illa bi-idhni-llah: no calamity strikes except by the leave of Allah.",
            "bn": "সূরা তাগাবুন এইমাত্র দুই শেষ পরিণতি পাশাপাশি রেখেছে। ৬৪:৯ আয়াত একত্র হওয়ার দিনকে বলেছে তাগাবুনের দিন, আর যে ঈমান আনে ও সৎকাজ করে, তাকে কথা দিয়েছে গুনাহ মোচনের আর জান্নাতের। ৬৪:১০ আয়াত বলেছে জাহান্নামবাসীদের কথা। এরপর ৬৪:১১ শেষ পরিণতি থেকে চোখ ফেরায় এই জীবনের দিকে, আর সেখানে মু'মিন যার মুখোমুখি হয় সবচেয়ে বেশি, সেই কথায়: যে আঘাত সে নিজে বেছে নেয়নি। মা আসাবা মিন মুসীবাতিন ইল্লা বিইযনিল্লাহ: আল্লাহর অনুমতি ছাড়া কোনো বিপদ আসে না।"
          },
          {
            "en": "Ibn Kathir opens his comment by pointing to Surat al-Hadid: Allah informs here as He informed there. He quotes 57:22, no calamity strikes on the earth or in yourselves but it is in a Book before We bring it into being. That pair has its own article; here it is enough that Ibn Kathir reads the two together. The verse itself has three clauses: a statement about every calamity, a promise about the heart of the one who believes, and a closing name, Knowing of all things.",
            "bn": "ইবন কাসীর তাঁর ব্যাখ্যা শুরু করেন সূরা হাদীদের দিকে ইঙ্গিত করে। তাঁর কথায়, আল্লাহ সেখানে যে খবর দিয়েছেন, এখানেও সেই খবরই দিচ্ছেন। তিনি উদ্ধৃত করেন ৫৭:২২: পৃথিবীতে বা তোমাদের নিজেদের ওপর যে বিপদই আসে, তা সৃষ্টির আগেই কিতাবে লেখা থাকে। ওই আয়াত-জোড়ার আলাদা প্রবন্ধ আছে। এখানে এটুকু জানাই যথেষ্ট যে ইবন কাসীর দুটিকে একসঙ্গে পড়েন। আমাদের আয়াতের তিনটি অংশ। প্রথমে প্রত্যেক বিপদ নিয়ে একটি ঘোষণা, তারপর ঈমানদারের অন্তর নিয়ে একটি প্রতিশ্রুতি, আর শেষে একটি নাম: তিনি সব কিছু জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Command, Decree and Knowledge",
          "bn": "আদেশ, ফয়সালা ও জ্ঞান"
        },
        "p": [
          {
            "en": "What does bi-idhni-llah, by the leave of Allah, mean here? Ibn Kathir reports Ibn 'Abbas (RA): by the command of Allah, and explains it, meaning from His decree and His will. At-Tabari paraphrases the whole clause: no one among the creation is struck by a calamity except by Allah's decree and His ordaining of it for him. Al-Baghawi and al-Qurtubi both gloss it as by His will and His decree, and the Muyassar gathers three words: by Allah's leave, His decree and His qadar.",
            "bn": "বিইযনিল্লাহ, আল্লাহর অনুমতিতে, কথাটির মানে এখানে কী? ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে আনেন: আল্লাহর আদেশে। তারপর নিজে খুলে বলেন, অর্থাৎ তাঁর তাকদীর ও ইচ্ছা থেকে। তাবারী পুরো অংশটা নিজের ভাষায় বলেন: সৃষ্টির কারও ওপর কোনো বিপদ আসে না, আল্লাহর ফয়সালা আর তার জন্য তা নির্ধারণ করে দেওয়া ছাড়া। বাগাভী ও কুরতুবী দুজনেই বলেন, তাঁর ইচ্ছা ও ফয়সালায়। মুয়াসসার তিনটি শব্দ একসঙ্গে রাখে: আল্লাহর অনুমতি, তাঁর ফয়সালা আর তাঁর তাকদীর।"
          },
          {
            "en": "Al-Qurtubi adds two more glosses. Al-Farra' said the meaning is except by the command of Allah, which matches what Ibn Kathir carries from Ibn 'Abbas. A further view, which he introduces only with it is said, takes it as except by the knowledge of Allah. The Muyassar also defines the noun broadly: a musibah is anything disliked that comes down on a person. Command, will, decree and knowledge each name a side of idhn, and none is set against the others.",
            "bn": "কুরতুবী আরও দুটি ব্যাখ্যা যোগ করেন। ফাররা বলেছেন, এর মানে আল্লাহর আদেশ ছাড়া। ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে যা আনেন, এটি তার সঙ্গেই মেলে। আরেকটি মত কুরতুবী আনেন শুধু 'বলা হয়' বলে: আল্লাহর জ্ঞান ছাড়া। মুয়াসসার বিশেষ্যটিকেও বড় পরিসরে ধরে। তার কথায়, মুসীবাহ হলো মানুষের ওপর নেমে আসা যেকোনো অপছন্দের জিনিস। আদেশ, ইচ্ছা, ফয়সালা, জ্ঞান: ইযন শব্দের এক এক দিক এগুলো, একটি অন্যটির বিপরীত নয়।"
          },
          {
            "en": "As-Sa'di spells out the scope. The statement, he says, is general for every calamity: in the self, in wealth, in children, in loved ones and the like. All that strikes the servants is by Allah's decree and qadar; His knowledge preceded it, His pen ran with it, His will was carried out in it and His wisdom required it. Then he turns at once to the servant. The whole matter, he says, is whether the servant carries out the duty that falls on him in this station or not. If he does, his reward is great in this world and the next.",
            "bn": "পরিসরটা সা'দী পরিষ্কার করে বলেন। তাঁর মতে কথাটি সব বিপদের জন্য সাধারণ: জানের বিপদ, মালের, সন্তানের, প্রিয়জনের, এ রকম আর যা আছে। বান্দাদের ওপর যা কিছু আসে, সবই আল্লাহর ফয়সালা ও তাকদীরে। তাঁর জ্ঞান আগেই তা জেনেছে, তাঁর কলম তা লিখে গেছে, তাঁর ইচ্ছা তা কার্যকর করেছে, তাঁর হিকমত তা দাবি করেছে। এরপর তিনি সঙ্গে সঙ্গে বান্দার দিকে ফেরেন। আসল প্রশ্ন, তিনি বলেন, এই অবস্থায় বান্দার ওপর যে দায়িত্ব, সে তা পালন করে কি না। করলে দুনিয়া ও আখিরাতে তার জন্য বিরাট প্রতিদান।"
          }
        ]
      },
      {
        "h": {
          "en": "An Objection It Answers",
          "bn": "এক আপত্তির জবাব"
        },
        "p": [
          {
            "en": "Al-Qurtubi reports a cause of revelation, introduced with it is said, so with no chain and no firm attribution. The unbelievers, on this report, said: if what the Muslims follow were true, Allah would have protected them from calamities in this world. The verse, on this account, answers that argument. Of the commentaries fetched for this verse, only al-Qurtubi carries the report, and he gives it as one view among others, so it is best read as a possible setting rather than settled history.",
            "bn": "কুরতুবী আয়াত নাযিলের একটি কারণ উল্লেখ করেন, তবে 'বলা হয়' দিয়ে শুরু করে। তাই এর কোনো সনদ নেই, কারও নামে দৃঢ়ভাবে বলাও নেই। এই বর্ণনা অনুযায়ী অবিশ্বাসীরা বলেছিল: মুসলমানরা যে পথে আছে তা সত্য হলে আল্লাহ তাদের দুনিয়ার বিপদ থেকে রক্ষা করতেন। আয়াতটি তখন সেই যুক্তির জবাব। এই আয়াতের জন্য যত তাফসীর আনা হয়েছে, তার মধ্যে কেবল কুরতুবীই বর্ণনাটি এনেছেন, তাও কয়েকটি মতের একটি হিসেবে। তাই একে নিশ্চিত ইতিহাস না ধরে সম্ভাব্য প্রেক্ষাপট হিসেবে পড়াই ভালো।"
          },
          {
            "en": "The answer, as al-Qurtubi draws it, is broad. Allah made clear that whatever calamity strikes, in body or wealth, in word or deed, whether it brings grief or carries a punishment soon or late, comes by His knowledge and decree. The objection assumed that being in the right would mean being spared. The verse does not deny that believers are struck. It places the blow under Allah's leave, and moves straight on to what happens in the heart it strikes.",
            "bn": "কুরতুবীর বর্ণনায় জবাবটা ব্যাপক। আল্লাহ স্পষ্ট করে দিলেন, বিপদ যেখানেই আসুক, জানে বা মালে, কথায় বা কাজে, তা দুশ্চিন্তা আনুক বা আগে-পরে শাস্তি বয়ে আনুক, সবই আসে তাঁর জ্ঞান ও ফয়সালায়। আপত্তির পেছনে ধারণাটা ছিল এই: সঠিক পথে থাকলে বিপদ ছুঁতে পারবে না। আয়াতটি অস্বীকার করে না যে মু'মিনের ওপরও বিপদ আসে। আঘাতটাকে সে রাখে আল্লাহর অনুমতির অধীনে। তারপর সোজা চলে যায় সেই প্রশ্নে: আঘাত যার ওপর পড়ল, তার অন্তরে কী ঘটে।"
          }
        ]
      },
      {
        "h": {
          "en": "Belief About the Blow",
          "bn": "আঘাত নিয়ে ঈমান"
        },
        "p": [
          {
            "en": "Wa-man yu'min billahi yahdi qalbah: and whoever believes in Allah, He guides his heart. For several commentators the belief meant here is belief about the calamity in particular. At-Tabari: whoever affirms Allah and so knows that no one is struck by a calamity except by Allah's leave. Al-Baghawi: he affirms that no calamity strikes him except by Allah's leave. Al-Qurtubi: he affirms and knows the same. On this reading the second clause takes its content straight from the first.",
            "bn": "ওয়া মাই ইউ'মিন বিল্লাহি ইয়াহদি কালবাহ: আর যে আল্লাহর ওপর ঈমান আনে, তিনি তার অন্তরকে পথ দেখান। কয়েকজন তাফসীরকারের মতে এখানে ঈমান মানে বিশেষ করে বিপদ নিয়ে ঈমান। তাবারী বলেন, যে আল্লাহকে সত্য বলে মানে, আর তাই জানে যে আল্লাহর অনুমতি ছাড়া কারও ওপর বিপদ আসে না। বাগাভীর কথাও তাই: সে বিশ্বাস করে, আল্লাহর অনুমতি ছাড়া তার ওপর কোনো বিপদ আসবে না। কুরতুবীও একই কথা বলেন। এভাবে পড়লে দ্বিতীয় অংশের বিষয়বস্তু সরাসরি আসে প্রথম অংশ থেকে।"
          },
          {
            "en": "Ibn Kathir describes the person step by step. He is struck; he knows it came by Allah's judgement and decree; he is patient and seeks his reward with Allah; he surrenders to the decree. Then Allah guides his heart. Ibn Kathir also says what the guidance is worth: Allah compensates him for what he lost of this world with guidance in his heart and true certainty, and He may replace what was taken from him, or give something better. The exchange begins inside the heart, and anything returned outside comes on top of it.",
            "bn": "ইবন কাসীর মানুষটির ছবি আঁকেন ধাপে ধাপে। তার ওপর বিপদ এল। সে জানল, এটা এসেছে আল্লাহর ফয়সালা ও তাকদীরে। সে সবর করল, প্রতিদানের আশা রাখল আল্লাহর কাছে, আর ফয়সালার কাছে নিজেকে সঁপে দিল। তখন আল্লাহ তার অন্তরকে পথ দেখান। এই হিদায়াতের মূল্যও ইবন কাসীর বলে দেন। দুনিয়ার যা হারিয়েছে, তার বদলে আল্লাহ তার অন্তরে দেন হিদায়াত আর খাঁটি ইয়াকীন। কখনো যা নেওয়া হয়েছিল তা ফিরিয়েও দেন, বা তার চেয়ে ভালো কিছু দেন। বদলটা শুরু হয় অন্তরের ভেতরে। বাইরে যা ফেরত আসে, তা এর ওপর বাড়তি।"
          }
        ]
      },
      {
        "h": {
          "en": "Guided to What, Exactly",
          "bn": "অন্তর পথ পায় কোন দিকে"
        },
        "p": [
          {
            "en": "On the words yahdi qalbah the early readers give several glosses. Ibn 'Abbas (RA), in the line through 'Ali ibn Abi Talhah that at-Tabari and Ibn Kathir both carry, said: He guides his heart to certainty, so that he knows that what struck him was never going to miss him, and what missed him was never going to strike him. Al-Baghawi gives the same words without a name, and al-Qurtubi gives them under Ibn 'Abbas's name, as Allah placing certainty in his heart.",
            "bn": "ইয়াহদি কালবাহ কথাটির কয়েকটি ব্যাখ্যা প্রথম যুগের আলেমদের কাছ থেকে এসেছে। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর কথা তাবারী ও ইবন কাসীর দুজনেই এনেছেন: তিনি তার অন্তরকে ইয়াকীনের দিকে পথ দেখান। ফলে সে জানে, তার ওপর যা এসেছে তা তাকে এড়িয়ে যাওয়ার ছিল না, আর যা তাকে এড়িয়ে গেছে তা তার ওপর আসার ছিল না। বাগাভী একই কথা বলেন কারও নাম ছাড়া। কুরতুবী তা আনেন ইবন আব্বাস (রাঃ)-এর নামে, এভাবে: আল্লাহ তার অন্তরে ইয়াকীন রেখে দেন।"
          },
          {
            "en": "'Alqamah, asked about the verse when it was recited in his presence, said: it is the man struck by a calamity who knows it is from Allah, and he is content and submits. At-Tabari gives this through several chains from al-A'mash from Abu Zabyan, one of them saying from the decree of Allah. Sa'id ibn Jubayr took it as the words said at the moment of loss, inna lillahi wa inna ilayhi raji'un, from 2:156; Ibn Kathir names Muqatil ibn Hayyan with him. The passage from 2:155 to 2:157 has its own article.",
            "bn": "আলকামার সামনে আয়াতটি পড়া হলে তাঁকে এর মানে জিজ্ঞেস করা হয়েছিল। তিনি বলেছিলেন: এ সেই মানুষ, যার ওপর বিপদ আসে আর সে জানে এটা আল্লাহর কাছ থেকে, তাই সে সন্তুষ্ট থাকে ও মেনে নেয়। তাবারী কথাটি আনেন আ'মাশ থেকে আবু যাবইয়ানের মাধ্যমে কয়েকটি সনদে। তার একটিতে আছে, আল্লাহর ফয়সালা থেকে। সাঈদ ইবন জুবাইর এর মানে নিয়েছেন হারানোর মুহূর্তের সেই কথা: ইন্না লিল্লাহি ওয়া ইন্না ইলাইহি রাজিউন, যা আছে ২:১৫৬ আয়াতে। ইবন কাসীর তাঁর সঙ্গে মুকাতিল ইবন হাইয়ানের নামও আনেন। ২:১৫৫ থেকে ২:১৫৭ আয়াত নিয়ে আলাদা প্রবন্ধ আছে।"
          },
          {
            "en": "Al-Qurtubi lists further views. His own gloss is to patience and contentment. It is said: He keeps him firm in faith. Abu 'Uthman al-Jizi: whoever's faith is sound, Allah guides his heart to follow the Sunnah. Al-Kalbi: when he is tested he is patient, when he is blessed he is grateful, when he is wronged he forgives. And it is said: He guides his heart to attaining the reward in Paradise. Al-Qurtubi sets these side by side without ranking them, and this article picks none of them.",
            "bn": "কুরতুবী আরও কয়েকটি মত তুলে ধরেন। তাঁর নিজের ব্যাখ্যা: সবর ও সন্তুষ্টির দিকে। বলা হয়, তিনি তাকে ঈমানের ওপর অটল রাখেন। আবু উসমান আল-জীযী বলেন, যার ঈমান খাঁটি, আল্লাহ তার অন্তরকে সুন্নাহ মেনে চলার পথ দেখান। কালবীর কথা: পরীক্ষায় পড়লে সে সবর করে, নিয়ামত পেলে শোকর করে, তার ওপর জুলুম হলে মাফ করে দেয়। আরও বলা হয়, তিনি তার অন্তরকে জান্নাতের প্রতিদান লাভের পথ দেখান। কুরতুবী মতগুলো পাশাপাশি রাখেন, কোনোটিকে আগে-পিছে করেন না। এই প্রবন্ধও কোনোটি বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Verb, Several Readings",
          "bn": "এক ক্রিয়া, কয়েক কিরাআত"
        },
        "p": [
          {
            "en": "Al-Qurtubi also records how the verb was read. The reading of the generality is yahdi, with a on the ya and i on the dal: He guides, because Allah's name has just been mentioned. As-Sulami and Qatada read yuhda qalbuhu, in the passive: his heart is guided, with the heart now the subject of the sentence. Talhah ibn Musarrif and al-A'raj read nahdi qalbahu, We guide his heart, in the plural of majesty. Each keeps the same promise.",
            "bn": "ক্রিয়াটি কীভাবে পড়া হয়েছে, কুরতুবী তাও লিখে রাখেন। অধিকাংশের কিরাআত ইয়াহদি, ইয়া-তে যবর আর দাল-এ যের: তিনি পথ দেখান, কারণ ঠিক আগেই আল্লাহর নাম এসেছে। সুলামী ও কাতাদা পড়েছেন ইউহদা কালবুহু, কর্মবাচ্যে: তার অন্তরকে পথ দেখানো হয়। এখানে অন্তরই বাক্যের কর্তা। তালহা ইবন মুসাররিফ ও আ'রাজ পড়েছেন নাহদি কালবাহু: আমি তার অন্তরকে পথ দেখাই, মর্যাদা বোঝাতে বহুবচনে। প্রতিশ্রুতি সব কিরাআতে একই।"
          },
          {
            "en": "'Ikrimah read yahda' qalbuhu, with a hamza, meaning his heart becomes still and settles, and al-Qurtubi notes that Malik ibn Dinar read the same with the hamza softened. The text printed in the mushaf follows the first reading, yahdi. 'Ikrimah's reading sits close to as-Sa'di's gloss in the next section, that the guided heart is at rest when calamities come.",
            "bn": "ইকরিমা পড়েছেন ইয়াহদা' কালবুহু, হামযাসহ। এর মানে, তার অন্তর শান্ত হয়, স্থির হয়। কুরতুবী জানান, মালিক ইবন দীনারও এভাবে পড়েছেন, তবে হামযা নরম করে। মুসহাফে ছাপা পাঠ প্রথম কিরাআত অনুযায়ী: ইয়াহদি। ইকরিমার কিরাআত পরের অংশে সা'দীর ব্যাখ্যার খুব কাছাকাছি। সা'দী বলেন, বিপদ এলে পথ পাওয়া অন্তর প্রশান্ত থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Stillness, or Left to Oneself",
          "bn": "প্রশান্তি, নয়তো একা ছেড়ে দেওয়া"
        },
        "p": [
          {
            "en": "As-Sa'di describes the guided heart as one that is at rest and is not thrown into panic when calamities come, as happens to the one whose heart Allah has not guided. Allah gives it firmness when they arrive and the strength to do what patience requires. So a reward comes now, he says, besides what Allah stores up for the Day of Recompense, and he quotes 39:10: only the patient will be paid their reward in full, without reckoning.",
            "bn": "সা'দীর বর্ণনায় পথ পাওয়া অন্তর প্রশান্ত থাকে। বিপদ এলে সে আতঙ্কে দিশেহারা হয় না, যেমনটা হয় তার, যার অন্তরকে আল্লাহ পথ দেখাননি। বিপদ নেমে এলে আল্লাহ তাকে অটল রাখেন, আর সবরের দাবি পূরণের শক্তি দেন। ফলে প্রতিদানের একটা অংশ মেলে এখনই, তিনি বলেন। প্রতিদানের দিনের জন্য আল্লাহ যা জমিয়ে রাখেন, তা এর বাইরে। সঙ্গে তিনি উদ্ধৃত করেন ৩৯:১০: সবরকারীদের প্রতিদান পুরোপুরি দেওয়া হবে, হিসাব ছাড়াই।"
          },
          {
            "en": "He also draws the reverse. Whoever does not believe in Allah when calamities come, in the sense of not looking to Allah's decree and stopping at bare causes, is let down and left to himself. And the self, left alone, has nothing but alarm and anguish, jaza' and hala', which as-Sa'di calls a punishment hastened in this life before the punishment of the next, for neglecting the duty of patience. The contrast is his, and he draws it about a state of the heart, not about any group of people.",
            "bn": "উল্টো দিকটাও সা'দী দেখান। বিপদের সময় যে আল্লাহর ওপর ঈমান রাখে না, মানে আল্লাহর ফয়সালার দিকে তাকায় না, শুধু বাহ্যিক কারণ নিয়েই আটকে থাকে, তাকে সাহায্য থেকে বঞ্চিত করা হয়, তার নিজের হাতে ছেড়ে দেওয়া হয়। আর একা ছেড়ে দেওয়া নফসের কাছে অস্থিরতা আর হাহাকার ছাড়া কিছু নেই। সা'দী একে বলেন সবরের দায়িত্বে অবহেলার শাস্তি, আখিরাতের শাস্তির আগেই দুনিয়াতে দ্রুত আসা শাস্তি। তুলনাটা তাঁর। আর তিনি তা টানেন অন্তরের একটা অবস্থা নিয়ে, কোনো মানুষের দল নিয়ে নয়।"
          },
          {
            "en": "Then as-Sa'di reads the words by their general sense. Whoever has the faith Allah commanded, in Allah, His angels, His books, His messengers, the Last Day and qadar, its good and its bad, and fulfils what that faith requires, has taken the greatest means to Allah's guidance in his states, words and deeds, in his knowledge and his action. He ties this to 14:27, Allah makes firm those who believe with the firm word, and says the root of firmness is the heart's firmness. The Muyassar puts it briefly: guidance begins in the heart, and the limbs follow.",
            "bn": "এরপর সা'দী শব্দগুলোকে পড়েন তাদের সাধারণ অর্থে। আল্লাহ যে ঈমানের আদেশ দিয়েছেন, অর্থাৎ আল্লাহ, ফেরেশতা, কিতাব, রসূল, শেষ দিবস এবং ভালো-মন্দ তাকদীরের ওপর ঈমান, তা যার আছে এবং যে সেই ঈমানের দাবিগুলো পূরণ করে, সে আল্লাহর হিদায়াত পাওয়ার সবচেয়ে বড় উপায় ধরেছে। সেই হিদায়াত আসে তার অবস্থায়, কথায়, কাজে, জ্ঞানে ও আমলে। তিনি একে জুড়ে দেন ১৪:২৭ আয়াতের সঙ্গে: যারা ঈমান আনে, আল্লাহ তাদের দৃঢ় বাণী দিয়ে অটল রাখেন। আর বলেন, অটল থাকার মূল হলো অন্তরের অটলতা। মুয়াসসার কথাটা বলে সংক্ষেপে: হিদায়াতের মূল অন্তরে, অঙ্গপ্রত্যঙ্গ তার অনুসারী।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks in Ease, Patience in Harm",
          "bn": "সুখে শোকর, কষ্টে সবর"
        },
        "p": [
          {
            "en": "Ibn Kathir follows the verse with a hadith that he calls agreed upon, beginning amazing is the believer. The wording confirmed for this article is Muslim's, in his Sahih, number 2999, from Suhayb (RA), that the Messenger of Allah ﷺ said: Amazing is the affair of the believer, for all of his affair is good, and that is so for no one but the believer. If something pleasing reaches him he gives thanks, and that is good for him; and if harm reaches him he is patient, and that is good for him.",
            "bn": "আয়াতের পরে ইবন কাসীর একটি হাদীস আনেন, যাকে তিনি বলেন মুত্তাফাক আলাইহ। শুরুটা এ রকম: মু'মিন কী আশ্চর্য! এই প্রবন্ধের জন্য যে শব্দগুলো মিলিয়ে নেওয়া হয়েছে, তা মুসলিমের, তাঁর সহীহ গ্রন্থে, হাদীস নম্বর ২৯৯৯। সুহাইব (রাঃ) থেকে বর্ণিত, রসূলুল্লাহ ﷺ বলেছেন: মু'মিনের ব্যাপারটা কী আশ্চর্য! তার সব কিছুতেই কল্যাণ। মু'মিন ছাড়া আর কারও বেলায় এমনটা হয় না। আনন্দের কিছু পেলে সে শোকর করে, তাতে তার কল্যাণ হয়। কষ্টে পড়লে সে সবর করে, তাতেও তার কল্যাণ হয়।"
          },
          {
            "en": "The wording Ibn Kathir himself quotes differs a little from Muslim's: it opens with Allah making no decree for the believer but that it is good for him. This article quotes Muslim's wording alone, and whole. The hadith speaks of patience in harm, which is where the verse stands, and adds thanks in ease, which the verse does not mention. Ma'arif al-Qur'an makes a nearby point: the believer's certainty, and the reward in the Hereafter that he keeps in view, lighten the worst calamity of this world.",
            "bn": "ইবন কাসীর নিজে যে শব্দে হাদীসটি উদ্ধৃত করেন, তা মুসলিমের শব্দ থেকে একটু আলাদা। তাঁর পাঠে শুরু হয় এভাবে: আল্লাহ মু'মিনের জন্য যে ফয়সালাই করেন, তাতেই তার কল্যাণ। এই প্রবন্ধ শুধু মুসলিমের শব্দই নিয়েছে, পুরোটা। হাদীসটি কষ্টে সবরের কথা বলে, আয়াতের বিষয় সেটাই। সঙ্গে সুখে শোকরের কথাও যোগ করে, যা আয়াতে নেই। মাআরিফুল কুরআন কাছাকাছি একটা কথা বলে। মু'মিনের ইয়াকীন, আর আখিরাতের যে প্রতিদান সে সব সময় চোখের সামনে রাখে, দুনিয়ার সবচেয়ে কঠিন বিপদকেও তা হালকা করে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Known Before, Known Now",
          "bn": "আগেও জানা, এখনও জানা"
        },
        "p": [
          {
            "en": "The verse closes, wallahu bi-kulli shay'in 'alim: and Allah is Knowing of all things. At-Tabari explains it as knowledge of what was and what will be, and of what is coming before it comes. Al-Qurtubi ties the name to the verse's own subject: hidden from Him is neither the surrender of whoever yields to His command, nor the resentment of whoever resents it. The Muyassar says it in a few words: nothing of that is hidden from Him.",
            "bn": "আয়াত শেষ হয় এই কথায়: ওয়াল্লাহু বিকুল্লি শাইয়িন আলীম, আর আল্লাহ সব কিছু জানেন। তাবারীর ব্যাখ্যায়, যা ছিল আর যা হবে, তা তিনি জানেন। যা আসছে, তা আসার আগেই জানেন। কুরতুবী নামটিকে জুড়ে দেন আয়াতের নিজের বিষয়ের সঙ্গে। যে তাঁর আদেশের কাছে মাথা নত করে মেনে নেয়, তার মেনে নেওয়া তাঁর অজানা নয়। যে অপছন্দ করে, তার অপছন্দও তাঁর অজানা নয়। মুয়াসসার কথাটা বলে অল্প কথায়: এর কিছুই তাঁর কাছে গোপন নয়।"
          },
          {
            "en": "So the name looks back over both clauses. The calamity was known before it came, in at-Tabari's words, and the heart's answer to it is known as it comes, in al-Qurtubi's. The surah then moves on. 64:12 commands obedience to Allah and the Messenger, and 64:13 says there is no god but Allah, so upon Allah let the believers rely. After that, 64:14 and 64:15 turn to spouses, children and wealth as a trial.",
            "bn": "তাই নামটি পেছন ফিরে দুই অংশকেই ছুঁয়ে যায়। তাবারীর কথায়, বিপদ আসার আগেই তা জানা ছিল। কুরতুবীর কথায়, বিপদের সামনে অন্তর কী জবাব দেয়, তাও তিনি জানেন যখন তা ঘটে। এরপর সূরা সামনে এগোয়। ৬৪:১২ আয়াত আল্লাহ ও রসূলের আনুগত্যের আদেশ দেয়। ৬৪:১৩ আয়াত বলে, আল্লাহ ছাড়া কোনো ইলাহ নেই, তাই মু'মিনরা আল্লাহরই ওপর ভরসা করুক। তারপর ৬৪:১৪ ও ৬৪:১৫ আয়াত স্ত্রী, সন্তান আর সম্পদকে পরীক্ষা হিসেবে তুলে ধরে।"
          }
        ]
      }
    ]
  },
  "64:14": {
    "sections": [
      {
        "h": {
          "en": "Among, Not All of Them",
          "bn": "সবাই নয়, তাদের মধ্যে কেউ"
        },
        "p": [
          {
            "en": "The verse follows 64:13: Allah, there is no god but He, and upon Allah let the believers rely. It opens with a call, ya ayyuha alladhina amanu, then names the nearest people a believer has: inna min azwajikum wa-awladikum 'aduwwan lakum, among your spouses and your children are enemies to you. The small preposition min carries the first lesson. Ibn Kathir's Arabic paraphrase reads it as 'among them is someone who is an enemy', and as-Sa'di says plainly that some of them are an enemy to you.",
            "bn": "আয়াতটি আসে ৬৪:১৩-এর পরে, যেখানে বলা হয়েছে: আল্লাহ, তিনি ছাড়া কোনো ইলাহ নেই, আর মু’মিনরা যেন আল্লাহরই উপর ভরসা করে। শুরুতে এক ডাক: ইয়া আইয়্যুহাল্লাযীনা আমানূ, হে মু’মিনগণ। তারপর মু’মিনের সবচেয়ে কাছের মানুষদের নাম আসে: ইন্না মিন আযওয়াজিকুম ওয়া আওলাদিকুম আদুওয়্যাল লাকুম, তোমাদের স্ত্রী ও সন্তানদের মধ্যে তোমাদের শত্রু আছে। প্রথম শিক্ষাটা লুকিয়ে আছে ছোট্ট অব্যয় ‘মিন’-এর ভেতরে। ইবন কাসীর আরবিতে এর ব্যাখ্যা দেন এভাবে: তাদের মধ্যে এমন কেউ আছে, যে শত্রু। সা'দী সোজাসুজি বলেন, তাদের কেউ কেউ তোমাদের শত্রু।"
          },
          {
            "en": "So the verse does not declare a household hostile; it warns that hostility can arise inside it. Al-Qurtubi then widens the address. Just as a man may find an enemy in his wife and child, he writes, so a woman may find an enemy in her husband and child, in exactly the same sense. The general wording 'from your spouses' takes in male and female alike, since both are included in every verse addressed to believers. The warning concerns a pull that any member of a family may exert on another.",
            "bn": "কাজেই আয়াতটি কোনো পরিবারকে শত্রুপক্ষ ঘোষণা করছে না। সতর্ক করছে যে পরিবারের ভেতর থেকেও শত্রুতা জন্মাতে পারে। এরপর কুরতুবী সম্বোধনের পরিধি বাড়িয়ে দেন। তিনি লেখেন, পুরুষের জন্য যেমন তার স্ত্রী ও সন্তান শত্রু হতে পারে, নারীর জন্যও তেমনি তার স্বামী ও সন্তান শত্রু হতে পারে, হুবহু একই অর্থে। ‘তোমাদের স্ত্রীদের মধ্যে’ কথাটা সাধারণ, তাই নারী-পুরুষ দুজনই এর ভেতরে পড়ে, কারণ মু’মিনদের উদ্দেশে বলা প্রতিটি আয়াতে দুজনই শামিল। সতর্কবাণীটা এমন এক টান নিয়ে, যা পরিবারের যে কেউ অন্য কারও উপর খাটাতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Enemy by the Deed",
          "bn": "শত্রু হয় কাজের কারণে"
        },
        "p": [
          {
            "en": "Al-Qurtubi records how al-Qadi Abu Bakr ibn al-'Arabi read the matter. The report of the occasion, he says, shows the nature of the enmity: the enemy was not an enemy in himself; he was an enemy by what he did. When a spouse or a child does what an enemy does, he is an enemy, and there is no deed uglier than coming between a servant and obedience to Allah. On this reading the verse sets up no rivalry of persons. It measures conduct, and the conduct it singles out is obstruction.",
            "bn": "কুরতুবী উল্লেখ করেন, কাযী আবু বকর ইবনুল আরাবী বিষয়টা কীভাবে বুঝেছেন। তাঁর কথায়, নাযিলের প্রেক্ষাপটের বর্ণনাই শত্রুতার ধরন স্পষ্ট করে দেয়। শত্রু নিজ সত্তায় শত্রু ছিল না, শত্রু হয়েছিল নিজের কাজে। স্ত্রী বা সন্তান যখন শত্রুর মতো কাজ করে, তখন সে শত্রু। আর বান্দা ও আল্লাহর আনুগত্যের মাঝখানে দেয়াল হয়ে দাঁড়ানোর চেয়ে জঘন্য কাজ আর নেই। এই পাঠে আয়াতটি মানুষে মানুষে কোনো বৈরিতা দাঁড় করায় না। আয়াত মাপে আচরণ, আর যে আচরণকে আলাদা করে ধরিয়ে দেয়, তা হলো বাধা দেওয়া।"
          },
          {
            "en": "As-Sa'di defines the enemy as the person who wants evil for you, and says your task with anyone so described is caution. Then he names the mechanism. The soul is made to love spouses and children, so Allah counselled His servants not to let that love draw them into doing what their families ask when the request contains something the Sharia forbids, and urged them to prefer the Hereafter to a passing world. The danger rides on love itself: a beloved face is harder to refuse than a stranger.",
            "bn": "সা'দী শত্রুর সংজ্ঞা দেন এভাবে: যে তোমার অমঙ্গল চায়। আর এমন কারও ব্যাপারে তোমার কাজ হলো সতর্ক থাকা। তারপর তিনি কলকাঠিটা দেখিয়ে দেন। স্ত্রী ও সন্তানের প্রতি ভালোবাসা মানুষের স্বভাবে গাঁথা। তাই আল্লাহ বান্দাদের নসিহত করেছেন, এই ভালোবাসা যেন তাদের পরিবারের এমন দাবির কাছে মাথা নোয়াতে বাধ্য না করে, যার মধ্যে শরীয়তের নিষিদ্ধ কিছু আছে। আর উৎসাহ দিয়েছেন নশ্বর দুনিয়ার চেয়ে আখিরাতকে অগ্রাধিকার দিতে। বিপদটা চড়ে বসে ভালোবাসার পিঠেই। অচেনা লোককে না বলা সহজ, প্রিয় মুখকে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Enmity Looks Like",
          "bn": "শত্রুতার চেহারাটা কেমন"
        },
        "p": [
          {
            "en": "The commentators describe the enmity concretely. At-Tabari's paraphrase is that such spouses and children turn you from the way of Allah and slow you in obeying Him; the Muyassar says almost the same. Ibn Kathir reads it as being kept busy with them instead of righteous deeds, and sets beside it 63:9: let not your wealth and your children divert you from the remembrance of Allah. In each account the harm is distraction or delay, a slow drift away from the good.",
            "bn": "তাফসীরকারেরা শত্রুতাটা বর্ণনা করেন একেবারে বাস্তব ভাষায়। তাবারীর ব্যাখ্যায়, এমন স্ত্রী-সন্তান তোমাদের আল্লাহর পথ থেকে ফিরিয়ে রাখে, তাঁর আনুগত্যে তোমাদের গতি কমিয়ে দেয়। মুয়াসসারও প্রায় একই কথা বলে। ইবন কাসীর এর অর্থ নেন, তাদের নিয়ে ব্যস্ত থেকে নেক আমল থেকে দূরে সরে যাওয়া। পাশে রাখেন ৬৩:৯ আয়াত: তোমাদের ধন-সম্পদ ও সন্তান-সন্ততি যেন তোমাদের আল্লাহর যিকির থেকে গাফিল না করে। প্রতিটি ব্যাখ্যায় ক্ষতিটা হলো মন সরে যাওয়া বা পিছিয়ে পড়া, ভালো থেকে ধীরে ধীরে দূরে ভেসে যাওয়া।"
          },
          {
            "en": "Mujahid makes the pressure sharper. In at-Tabari and Ibn Kathir he says they push a man to cut his ties of kinship or to disobey his Lord, and with his love for them he cannot help but obey. Al-Qurtubi quotes another line from him: they did not show them enmity in this world, but affection for them led the men to take what was unlawful on their behalf and hand it to them. Ibn Zayd's gloss is the shortest: enemies to you in your religion, so beware of them for your religion.",
            "bn": "মুজাহিদের কথায় চাপটা আরও তীক্ষ্ণ হয়। তাবারী ও ইবন কাসীরের বর্ণনায় তিনি বলেন, তারা মানুষকে আত্মীয়তার বন্ধন ছিন্ন করতে বা রবের নাফরমানি করতে ঠেলে দেয়, আর তাদের প্রতি ভালোবাসার কারণে সে তাদের কথা না মেনে পারে না। কুরতুবী তাঁর আরেকটি কথা উদ্ধৃত করেন: দুনিয়াতে তারা তাদের সঙ্গে শত্রুতা দেখায়নি, কিন্তু তাদের প্রতি মমতাই পুরুষদেরকে তাদের জন্য হারাম জিনিস নিয়ে এসে তাদের হাতে তুলে দিতে টেনে নিয়েছে। ইবন যায়দের ব্যাখ্যা সবচেয়ে ছোট: তোমাদের দ্বীনের ব্যাপারে তারা শত্রু, তাই দ্বীনের ব্যাপারে তাদের থেকে সাবধান থাকো।"
          },
          {
            "en": "Qatada is reported two ways in at-Tabari. Through Sa'id: among them are those who neither command obedience to Allah nor forbid disobedience, and they held people back from hijra to the Messenger ﷺ and from jihad. Through Ma'mar: they forbid Islam and hold others back from it, and they are of the disbelievers. Here the readings part. The Ma'mar report places these relatives outside faith; Mujahid's picture, of a man whose love leads him to the unlawful for his family, says nothing of their belief. The sources leave the difference standing.",
            "bn": "তাবারী কাতাদার কথা দুইভাবে বর্ণনা করেন। সাঈদের সূত্রে: তাদের মধ্যে এমন লোক আছে, যারা আল্লাহর আনুগত্যের আদেশ দেয় না, নাফরমানি থেকেও নিষেধ করে না। তারা মানুষকে রসূল ﷺ-এর দিকে হিজরত আর জিহাদ থেকে পিছিয়ে রাখত। মা'মারের সূত্রে: তারা ইসলাম থেকে নিষেধ করে, অন্যদের ইসলাম থেকে পিছিয়ে রাখে, আর তারা কাফিরদের অন্তর্ভুক্ত। এখানে ব্যাখ্যা দুই দিকে ভাগ হয়ে যায়। মা'মারের বর্ণনা এই আত্মীয়দের ঈমানের বাইরে রাখে। অথচ মুজাহিদের ছবিতে, যেখানে ভালোবাসার টানে একজন মানুষ পরিবারের জন্য হারাম নিয়ে আসে, পরিবারের ঈমান নিয়ে কোনো কথাই নেই। সূত্রগুলো মতভেদটা যেমন আছে তেমনই রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Wary of the Request",
          "bn": "সতর্কতা অনুরোধের ব্যাপারে"
        },
        "p": [
          {
            "en": "Fa-hdharuhum, so beware of them. Of what, exactly? At-Tabari answers: of accepting from them what they bid you to do by way of leaving obedience to Allah. Al-Baghawi gives: of obeying them and abandoning the hijra, or, in the second account, of accepting it from them. The Muyassar says: be on your guard with them, and do not obey them. None of the fetched texts reads beware as an instruction to cut off a family or withhold what they are owed. The caution is aimed at compliance, and the verse turns at once to pardon.",
            "bn": "ফাহযারূহুম, অতএব তাদের ব্যাপারে সতর্ক থাকো। ঠিক কোন জিনিস থেকে? তাবারীর জবাব: আল্লাহর আনুগত্য ছেড়ে দেওয়ার যে কথা তারা তোমাদের বলে, তা মেনে নেওয়া থেকে। বাগাভী বলেন: তাদের কথা মেনে হিজরত ছেড়ে দেওয়া থেকে, আর দ্বিতীয় বর্ণনায়, তাদের কাছ থেকে তা গ্রহণ করা থেকে। মুয়াসসার বলে: তাদের ব্যাপারে সজাগ থাকো, আর তাদের আনুগত্য কোরো না। সংগৃহীত কোনো লেখাই ‘সতর্ক থাকো’ কথাটাকে পরিবারের সঙ্গে সম্পর্ক ছিন্ন করার বা তাদের হক আটকে রাখার নির্দেশ হিসেবে পড়ে না। সতর্কতার লক্ষ্য তাদের কথা মেনে নেওয়া। আর আয়াত নিজেই সঙ্গে সঙ্গে মাফের দিকে মোড় নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Waiting Beside the Road",
          "bn": "পথের ধারে ওত পেতে"
        },
        "p": [
          {
            "en": "Al-Qurtubi brings a narration he gives as from Sahih al-Bukhari through Abu Hurayra (RA): Satan sits in wait for the son of Adam on the road of faith, then of hijra, then of jihad. That attribution could not be confirmed in the texts read. A narration of this kind is in Sunan an-Nasa'i (3134), from Sabrah ibn Abi Fakih (RA), with no grading from an-Nasa'i, and it is not attached to this verse. Al-Qurtubi's own point is that Satan waits in two ways: by whispering, and by working through a spouse, a child or a companion, as in 41:25.",
            "bn": "কুরতুবী একটি বর্ণনা আনেন, যা তিনি সহীহ বুখারী থেকে আবু হুরায়রা (রাঃ)-এর সূত্রে বলে উল্লেখ করেন: শয়তান আদম সন্তানের জন্য ওত পেতে বসে, প্রথমে ঈমানের পথে, তারপর হিজরতের পথে, তারপর জিহাদের পথে। সংগৃহীত পাঠগুলোতে বুখারীর সেই সূত্র নিশ্চিত করা যায়নি। এ ধরনের একটি বর্ণনা সুনান নাসাঈতে (৩১৩৪) আছে, সাবরা ইবন আবী ফাকিহ (রাঃ)-এর সূত্রে। নাসাঈ এর কোনো মান উল্লেখ করেননি, আর বর্ণনাটি এ আয়াতের সঙ্গে যুক্ত নয়। কুরতুবীর নিজের কথা হলো, শয়তান ওত পাতে দুইভাবে: ওয়াসওয়াসা দিয়ে, আর স্ত্রী, সন্তান বা সঙ্গীকে কাজে লাগিয়ে, যেমন ৪১:২৫ আয়াতে এসেছে।"
          },
          {
            "en": "He also records a line he calls the wisdom of 'Isa (AS), on household, wealth and children making a person a servant of the world; it is a saying, not a hadith. Then he cites a sound hadith on a state lower still. Al-Bukhari records it from Abu Hurayra (RA): \"Perish the slave of Dinar, Dirham, Qatifa (thick soft cloth), and Khamisa (a garment), for if he is given, he is pleased; otherwise he is dissatisfied.\" (Sahih al-Bukhari 6435). It is a general warning, not tied to this verse.",
            "bn": "ঈসা (আঃ)-এর হিকমত বলে তিনি একটি কথাও উল্লেখ করেন, পরিবার, সম্পদ ও সন্তান কীভাবে মানুষকে দুনিয়ার গোলাম বানাতে পারে, সে বিষয়ে। এটি একটি উক্তি, হাদীস নয়। এরপর তিনি একটি সহীহ হাদীস আনেন, যাতে আছে এর চেয়েও নিচু এক অবস্থার কথা। বুখারী আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন: “দীনার, দিরহাম, কাতীফা (মোটা নরম কাপড়) আর খামীসা (একধরনের পোশাক)-এর গোলাম ধ্বংস হোক। তাকে দেওয়া হলে সে খুশি, না দেওয়া হলে নাখোশ।” (সহীহ বুখারী ৬৪৩৫)। এটি একটি সাধারণ সতর্কবাণী, এ আয়াতের সঙ্গে যুক্ত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Held Back, Then Angry",
          "bn": "আটকে রাখা, তারপর রাগ"
        },
        "p": [
          {
            "en": "Asked about this verse, Ibn 'Abbas (RA) answered, in at-Tirmidhi's record through 'Ikrima: \"These are men who submitted (to Islam) in Makkah, and they wanted to come to the Prophet but their wives and children refused to allow them to come to the Messenger of Allah. So when they came to the Messenger of Allah, they saw that the people had gained such understanding in the religion that they wanted to punish them (their families). So Allah revealed the Ayah: O you who believe! Verily, among your wives and your children there are enemies for you; therefore beware of them!\" (Jami' at-Tirmidhi 3317). At-Tirmidhi grades it hasan sahih.",
            "bn": "এই আয়াত সম্পর্কে জিজ্ঞেস করা হলে ইবন আব্বাস (রাঃ) জবাব দেন, তিরমিযীর বর্ণনায় ইকরিমার সূত্রে: “এরা মক্কার কিছু লোক, যারা ইসলাম গ্রহণ করেছিল এবং নবী ﷺ-এর কাছে আসতে চেয়েছিল। কিন্তু তাদের স্ত্রী ও সন্তানেরা তাদের আল্লাহর রসূলের কাছে আসতে দিতে রাজি হয়নি। পরে যখন তারা আল্লাহর রসূলের কাছে এল, দেখল লোকেরা দ্বীনের এমন গভীর বুঝ অর্জন করে ফেলেছে যে তারা (নিজেদের পরিবারকে) শাস্তি দিতে চাইল। তখন আল্লাহ আয়াত নাযিল করলেন: হে মু’মিনগণ! নিশ্চয়ই তোমাদের স্ত্রী ও সন্তানদের মধ্যে তোমাদের শত্রু আছে, অতএব তাদের ব্যাপারে সতর্ক থাকো!” (জামে তিরমিযী ৩৩১৭)। তিরমিযী একে হাসান সহীহ বলেছেন।"
          },
          {
            "en": "The versions differ on which words came down. At-Tirmidhi's text, like at-Tabari's from the same chain, quotes the opening and then says 'the verse'; Ibn Kathir, giving it from Ibn Abi Hatim, has the pardon clause. In at-Tabari, 'Ikrima's own account has a man's family ask him, Where are you going, leaving us? Once he had accepted Islam and gained understanding, he vowed to go back to those who had stopped him and do this and that, and the pardon clause came down. Al-'Awfi's line from Ibn 'Abbas (RA) has him swear an oath to punish them.",
            "bn": "ঠিক কোন অংশটা তখন নাযিল হয়েছিল, তা নিয়ে বর্ণনাগুলোর মধ্যে পার্থক্য আছে। তিরমিযীর পাঠে, একই সূত্রে তাবারীর পাঠের মতোই, আয়াতের শুরুটা উদ্ধৃত করে বলা হয়েছে ‘আয়াতটি’। ইবন কাসীর ইবন আবী হাতিমের সূত্রে এনে বলেন, নাযিল হয়েছিল মাফের অংশটা। তাবারীতে ইকরিমার নিজের বর্ণনায় পরিবার লোকটিকে জিজ্ঞেস করে: আমাদের ফেলে কোথায় যাচ্ছ? পরে ইসলাম গ্রহণ করে দ্বীনের বুঝ পাওয়ার পর সে কসম করে বলে, যারা তাকে আটকেছিল তাদের কাছে ফিরে গিয়ে অমুক অমুক করে ছাড়বে। তখন মাফের অংশটা নাযিল হয়। ইবন আব্বাস (রাঃ) থেকে আওফীর সূত্রের বর্ণনায় লোকটি তাদের শাস্তি দেওয়ার কসম খায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Household That Wept",
          "bn": "যে পরিবার কেঁদে আটকাত"
        },
        "p": [
          {
            "en": "A second report points elsewhere. At-Tabari and al-Qurtubi relay from 'Ata' ibn Yasar that the surah is Makkan except these verses, revealed in Madinah about 'Awf ibn Malik al-Ashja'i (RA); al-Baghawi gives the same account of 'Awf. Whenever he meant to go out on campaign, his wife and children wept and softened him: to whom are you leaving us? So he would stay. Al-Qurtubi adds, citing an-Nahhas, a report from Ibn 'Abbas (RA) that 'Awf complained to the Prophet ﷺ of his family's harshness, and the verse came down.",
            "bn": "দ্বিতীয় একটি বর্ণনা অন্য দিকে ইঙ্গিত করে। তাবারী ও কুরতুবী আতা ইবন ইয়াসার থেকে বর্ণনা করেন: সূরাটি মক্কী, শুধু এই আয়াতগুলো ছাড়া, যা মদীনায় নাযিল হয়েছে আওফ ইবন মালিক আল-আশজাঈ (রাঃ)-কে নিয়ে। বাগাভীও আওফের একই ঘটনা বর্ণনা করেন। যখনই তিনি অভিযানে বের হতে চাইতেন, তাঁর স্ত্রী-সন্তান তাঁর সামনে কাঁদত, তাঁর মন নরম করে দিত: আমাদের কার কাছে রেখে যাচ্ছ? ফলে তিনি থেকে যেতেন। কুরতুবী নাহহাসের বরাতে ইবন আব্বাস (রাঃ) থেকে আরেকটি বর্ণনা যোগ করেন: আওফ নবী ﷺ-এর কাছে পরিবারের রূঢ় আচরণের অভিযোগ করেছিলেন, তখন আয়াতটি নাযিল হয়।"
          },
          {
            "en": "Ma'arif al-Qur'an names this narrator 'Ata' ibn Rabah; the Arabic commentaries say ibn Yasar, which is followed here. Ma'arif holds that the two reports do not conflict and that both can be causes of revelation; at-Tabari, al-Baghawi and al-Qurtubi simply set them side by side. At-Tabari also records ad-Dahhak, on tribesmen whose families implored them to stay, and Isma'il ibn Abi Khalid, on a convert blamed by his family. The question is left here where the sources leave it.",
            "bn": "মাআরিফুল কুরআন এই বর্ণনাকারীর নাম লেখে আতা ইবন আবী রাবাহ। আরবি তাফসীরগুলোতে নামটি আতা ইবন ইয়াসার, এখানে সেটাই নেওয়া হয়েছে। মাআরিফুল কুরআনের মতে দুই বর্ণনার মধ্যে কোনো বিরোধ নেই, দুটোই নাযিলের কারণ হতে পারে। তাবারী, বাগাভী ও কুরতুবী বর্ণনা দুটো শুধু পাশাপাশি রেখে দেন। তাবারী দাহহাকের কথাও আনেন, যেখানে গোত্রের লোকদের পরিবার কাকুতি-মিনতি করে তাদের থেকে যেতে বলত। আর ইসমাঈল ইবন আবী খালিদের কথা: কেউ ইসলাম গ্রহণ করলে পরিবার তাকে দোষারোপ করত। প্রশ্নটা সূত্রগুলো যেখানে রেখেছে, এ লেখাও সেখানেই রেখে দিচ্ছে।"
          },
          {
            "en": "Al-Qurtubi closes with a principle that frees the verse from both stories. The verse is general, he says, covering every act of disobedience a person commits because of family and children, and the specific cause does not block the general ruling. Hijra held back and a campaign missed are two shapes of a single pull. Whatever is done against Allah's command for a spouse or child falls under the same warning, and under the same invitation to pardon.",
            "bn": "কুরতুবী আলোচনা শেষ করেন এমন একটি মূলনীতি দিয়ে, যা আয়াতকে দুই কাহিনির গণ্ডি থেকে মুক্ত করে দেয়। তাঁর কথায়, আয়াতটি সাধারণ। পরিবার ও সন্তানের কারণে মানুষ যে গুনাহই করে, সবই এর আওতায় পড়ে। আর নির্দিষ্ট কারণ সাধারণ বিধানকে আটকে রাখে না। হিজরত থেকে আটকে থাকা আর অভিযানে না যাওয়া একই টানের দুই রূপ। স্ত্রী বা সন্তানের খাতিরে আল্লাহর হুকুমের বিরুদ্ধে যা-ই করা হয়, তা একই সতর্কবাণীর আওতায় পড়ে, আর মাফ করার একই আহ্বানেরও।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Verbs, Three Objects",
          "bn": "তিন ক্রিয়া, তিন লক্ষ্য"
        },
        "p": [
          {
            "en": "Wa-in ta'fu wa-tasfahu wa-taghfiru: but if you pardon and overlook and forgive. At-Tabari gives each verb its own object. Pardon what is past of their turning you away from Islam and hijra; overlook, by setting aside the punishment you meant to impose for it; and forgive them their other faults besides. On his reading the three are not repetition. Then the close: Allah is Forgiving to you, to whoever of His servants repents, for your sins, and Merciful to you in not punishing you for them after your repentance.",
            "bn": "ওয়া ইন তা'ফূ ওয়া তাসফাহূ ওয়া তাগফিরূ: আর যদি তোমরা মাফ করো, এড়িয়ে যাও ও ক্ষমা করো। তাবারী প্রতিটি ক্রিয়ার আলাদা লক্ষ্য ঠিক করে দেন। মাফ করো, ইসলাম ও হিজরত থেকে তারা তোমাদের যে ফিরিয়ে রেখেছিল, অতীতের সেই কাজ। এড়িয়ে যাও, অর্থাৎ এর জন্য তাদের যে শাস্তি দিতে চেয়েছিলে, তা থেকে বিরত থাকো। আর ক্ষমা করো এর বাইরে তাদের অন্য দোষগুলোও। তাঁর পাঠে তিনটি শব্দ একই কথার পুনরাবৃত্তি নয়। তারপর আয়াতের সমাপ্তি: আল্লাহ তোমাদের প্রতি গাফূর, তাঁর বান্দাদের মধ্যে যে তওবা করে তার গুনাহ তিনি মাফ করেন। আর রাহীম, তওবার পর সে গুনাহের জন্য তিনি তোমাদের শাস্তি দেন না।"
          },
          {
            "en": "The Muyassar reads the verbs as passing over their wrongs, turning away from them and covering them, for Allah is great in forgiveness and wide in mercy. Al-Baghawi brings the pardon into daily life. Some men who emigrated later resolved to punish the families that had held them back and, if those families followed them to Madinah, to give them no maintenance and no kindness, and Allah commanded them to pardon. In the 'Awf account he glosses it: do not punish them for opposing you.",
            "bn": "মুয়াসসার তিনটি ক্রিয়ার অর্থ করে এভাবে: তাদের অন্যায় পার হয়ে যাওয়া, তা থেকে মুখ ফিরিয়ে নেওয়া, আর তা ঢেকে রাখা, কারণ আল্লাহ বিরাট ক্ষমাশীল, তাঁর রহমত সুবিস্তৃত। বাগাভী মাফের বিষয়টা নামিয়ে আনেন রোজকার জীবনে। পরে যারা হিজরত করেছিল তাদের কেউ কেউ ঠিক করেছিল, যে পরিবার তাদের আটকে রেখেছিল তাদের শাস্তি দেবে। আর পরিবার মদীনায় তাদের কাছে চলে এলে খরচও দেবে না, কোনো ভালো আচরণও করবে না। আল্লাহ তাদের মাফ করার আদেশ দিলেন। আওফের বর্ণনায় তিনি অর্থ করেন: তোমাদের বিরোধিতা করার জন্য তাদের শাস্তি দিয়ো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Pardoned as You Pardon",
          "bn": "যেমন মাফ করবেন, তেমন মাফ পাবেন"
        },
        "p": [
          {
            "en": "As-Sa'di explains why the pardon follows the warning so closely. Forbidding obedience to family in what harms a servant, and warning against them, might be taken as licence for harshness and punishment, so Allah commanded caution and, with it, overlooking and pardon, in which lie benefits beyond counting. Then he gives the reason for the closing names: the reward is of the kind of the deed. Whoever pardons, Allah pardons him; whoever overlooks, Allah overlooks for him; whoever forgives, Allah forgives him.",
            "bn": "সতর্কবাণীর এত কাছে মাফের কথা কেন, সা'দী তা ব্যাখ্যা করেন। ক্ষতিকর বিষয়ে পরিবারের কথা মানতে নিষেধ করা আর তাদের ব্যাপারে সাবধান করা, এ থেকে কেউ ভেবে বসতে পারে যে তাদের সঙ্গে কঠোর হওয়া আর তাদের শাস্তি দেওয়ার অনুমতি মিলেছে। তাই আল্লাহ সতর্কতার আদেশের সঙ্গেই উপেক্ষা ও মাফের আদেশ দিয়েছেন, যার মধ্যে অগণিত কল্যাণ আছে। তারপর তিনি আয়াতের শেষে আল্লাহর দুই নামের কারণ বলেন: প্রতিদান আমলের ধরন অনুযায়ীই হয়। যে মাফ করে, আল্লাহ তাকে মাফ করেন। যে উপেক্ষা করে, আল্লাহ তার দোষ উপেক্ষা করেন। যে ক্ষমা করে, আল্লাহ তাকে ক্ষমা করেন।"
          },
          {
            "en": "He widens it: whoever deals with Allah as Allah loves, and with His servants as they love and as benefits them, wins the love of Allah and of His servants. Ma'arif al-Qur'an, relaying Ruh al-Ma'ani, draws a ruling from the verse: if family members do something against the sacred law, it is not right to despair of them entirely, to turn hostile to them, or to hate or curse them. They are to be treated gently, not harshly.",
            "bn": "তিনি কথাটা আরও বিস্তৃত করেন: যে আল্লাহর সঙ্গে এমন আচরণ করে যা আল্লাহ ভালোবাসেন, আর তাঁর বান্দাদের সঙ্গে এমন আচরণ করে যা তারা ভালোবাসে এবং যাতে তাদের উপকার হয়, সে আল্লাহর ভালোবাসা পায়, বান্দাদের ভালোবাসাও পায়। মাআরিফুল কুরআন রূহুল মাআনীর বরাতে এ আয়াত থেকে একটি বিধান বের করে: পরিবারের কেউ শরীয়তবিরোধী কিছু করলে তাদের ব্যাপারে পুরোপুরি নিরাশ হওয়া, তাদের প্রতি শত্রুভাবাপন্ন হওয়া, কিংবা তাদের ঘৃণা বা অভিশাপ দেওয়া ঠিক নয়। তাদের সঙ্গে আচরণ হবে নরম, কঠোর নয়।"
          },
          {
            "en": "This needs saying plainly. The verse describes a pull that can arise inside some families and names its remedy. It licenses no suspicion of a spouse or child as such, no blame on women as a class, since al-Qurtubi applies it to husbands exactly as to wives, and no harshness towards any living person. The next verse, 64:15, calls wealth and children a trial, and 64:16 asks for taqwa as far as you are able. Here the instruction is twofold: refuse the pull, and pardon whoever pulled.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি এমন এক টানের বর্ণনা দেয়, যা কিছু পরিবারের ভেতরে তৈরি হতে পারে, আর তার প্রতিকারও বলে দেয়। স্ত্রী, স্বামী বা সন্তানকে শুধু এই পরিচয়ের কারণে সন্দেহ করার কোনো অনুমতি এ আয়াত দেয় না। নারীদের গোটা জাতকে দোষ দেওয়ারও অনুমতি দেয় না, কারণ কুরতুবী আয়াতটিকে স্ত্রীর বেলায় যেমন, স্বামীর বেলায়ও হুবহু তেমনই প্রযোজ্য করেন। কোনো জীবিত মানুষের প্রতি কঠোরতারও অনুমতি এতে নেই। পরের আয়াত ৬৪:১৫ সম্পদ ও সন্তানকে পরীক্ষা বলে, আর ৬৪:১৬ সাধ্যমতো তাকওয়া চায়। এখানে নির্দেশ দুটো: টানটাকে না বলুন, আর যে টানল তাকে মাফ করুন।"
          }
        ]
      }
    ]
  },
  "64:15": {
    "sections": [
      {
        "h": {
          "en": "What You Hold, What He Holds",
          "bn": "যা আপনার হাতে, যা তাঁর কাছে"
        },
        "p": [
          {
            "en": "Innama amwalukum wa awladukum fitnah, wa-llahu 'indahu ajrun 'azim: your wealth and your children are but a trial, and Allah has with Him a great reward. The verse is eight words in the Arabic, and it comes straight after 64:14, which warned that among a believer's spouses and children are enemies to him and then asked him to pardon. Here there is no 'among'. Wealth and children as such are named with a single word, a difference the commentators take up below.",
            "bn": "ইন্নামা আমওয়ালুকুম ওয়া আওলাদুকুম ফিতনাহ, ওয়াল্লাহু ইনদাহু আজরুন আযীম: তোমাদের ধন-সম্পদ আর সন্তান-সন্ততি তো কেবল পরীক্ষা, আর আল্লাহর কাছে আছে মহা পুরস্কার। আরবিতে আয়াতটি মাত্র আটটি শব্দের। এর ঠিক আগে ৬৪:১৪ সতর্ক করেছিল, মুমিনের স্ত্রী ও সন্তানদের কেউ কেউ তার শত্রু, তারপর তাকে বলেছিল ক্ষমা করে দিতে। এখানে আর ‘কেউ কেউ’ নেই। সম্পদ আর সন্তান, দুটোকেই পুরোপুরি এক শব্দে চেনানো হয়েছে। এই পার্থক্য নিয়ে তাফসীরকারেরা কী বলেন, তা সামনে আসছে।"
          },
          {
            "en": "The opening particle, innama, restricts: it says what a thing is and nothing besides. None of the commentaries fetched for this verse stops on the particle itself, but two carry its force into their paraphrase. At-Tabari writes 'your wealth, O people, and your children are nothing but a fitnah', and the Muyassar 'nothing but a trial and a test for you'. The second clause turns on the pronouns. Wealth and children are yours, amwalukum; the reward is 'indahu, with Him. Ibn Kathir says 'with Him' means on the Day of Resurrection.",
            "bn": "শুরুর শব্দ ইন্নামা সীমা টেনে দেয়: জিনিসটা কী, শুধু সেটুকুই বলে, এর বাইরে কিছু নয়। এ আয়াতের জন্য যেসব তাফসীর সংগ্রহ করা হয়েছে, তার কোনোটিই শব্দটি নিয়ে আলাদা করে থামেনি। তবে দুটি তাফসীর নিজেদের ব্যাখ্যায় এর জোরটা ধরে রেখেছে। তাবারী লেখেন, ‘হে লোকসকল, তোমাদের সম্পদ ও সন্তান ফিতনা ছাড়া আর কিছু নয়।’ মুয়াসসার লেখে, ‘তোমাদের জন্য পরীক্ষা ও যাচাই ছাড়া আর কিছু নয়।’ দ্বিতীয় অংশের ভার সর্বনামে। সম্পদ ও সন্তান তোমাদের, আমওয়ালুকুম। আর পুরস্কার ইনদাহু, তাঁর কাছে। ইবন কাসীর বলেন, ‘তাঁর কাছে’ মানে কিয়ামতের দিন।"
          }
        ]
      },
      {
        "h": {
          "en": "Trial, Distraction, Infatuation",
          "bn": "পরীক্ষা, ব্যস্ততা, মোহ"
        },
        "p": [
          {
            "en": "The commentators agree on the core sense of fitnah and differ at its edges. Ibn Kathir glosses it as ikhtibar wa ibtila', a test and a trial from Allah for His creatures, so that He may know who obeys Him from who disobeys Him. At-Tabari says it means bala' upon you in this world, and supports it with Qatada, who said simply: bala'. The Muyassar gives the pair bala' and ikhtibar. On this first reading wealth and children are an examination set by Allah, and the verse names it.",
            "bn": "ফিতনা শব্দের মূল অর্থে তাফসীরকারেরা একমত, মতভেদ কিনারায়। ইবন কাসীর এর ব্যাখ্যা দেন ইখতিবার ও ইবতিলা দিয়ে: সৃষ্টির জন্য আল্লাহর পক্ষ থেকে পরীক্ষা ও যাচাই, যাতে তিনি জেনে নেন কে তাঁর আনুগত্য করে আর কে নাফরমানি করে। তাবারী বলেন, এর মানে দুনিয়াতে তোমাদের উপর বালা। সমর্থনে তিনি কাতাদার কথা আনেন, যিনি এক শব্দে বলেছিলেন: বালা। মুয়াসসার দুটি শব্দ পাশাপাশি রাখে, বালা ও ইখতিবার। এই প্রথম পাঠে সম্পদ আর সন্তান আল্লাহর নেওয়া এক পরীক্ষা, আর আয়াতটি সেই পরীক্ষার নাম বলে দিচ্ছে।"
          },
          {
            "en": "Al-Baghawi adds a second layer. Fitnah for him is trial and test and also shughl 'an al-akhirah, a preoccupation that keeps a person from the Hereafter, through which he falls into grave sins, withholds what is due and takes what is unlawful. Al-Qurtubi goes the same way: a trial that drives you to earn what is forbidden and to withhold the right of Allah. Ma'arif al-Qur'an says that a person mostly commits sins for love of wealth and children, especially when he earns a living by unlawful means.",
            "bn": "বাগাভী আরেকটি স্তর যোগ করেন। তাঁর কাছে ফিতনা মানে পরীক্ষা ও যাচাই, সেই সঙ্গে শুগল আনিল আখিরাহ: এমন ব্যস্ততা যা মানুষকে আখিরাত থেকে সরিয়ে রাখে। এর কারণেই মানুষ বড় বড় গুনাহে জড়ায়, হক আটকে রাখে, হারাম হাতে তুলে নেয়। কুরতুবীও একই পথে হাঁটেন। তাঁর ভাষায় এ এমন পরীক্ষা, যা হারাম উপার্জনের দিকে ঠেলে দেয় আর আল্লাহর হক আদায়ে বাধা দেয়। মাআরিফুল কুরআন বলে, মানুষ বেশির ভাগ গুনাহ করে সম্পদ আর সন্তানের ভালোবাসায়, বিশেষ করে যখন হারাম পথে রুজি কামায়।"
          },
          {
            "en": "Al-Qurtubi then records two further glosses. From al-Qutabi he gives ighram, ardent attachment, explained by the usage futina al-rajulu bi-l-mar'ah, the man was smitten with the woman. Under 'it is said' he gives mihnah, an ordeal, with a line of verse about people being tried in their religion. The glosses place the danger in different places: in an examination set by Allah, in a distraction from the Hereafter, in sin committed for the family's sake, or in the heart's own attachment.",
            "bn": "এরপর কুরতুবী আরও দুটি ব্যাখ্যা লিখে রাখেন। কুতাবী থেকে তিনি আনেন ইগরাম, অর্থাৎ গভীর আসক্তি। প্রমাণ হিসেবে আরবদের কথা: ফুতিনার রাজুলু বিল মারআহ, লোকটি মহিলার মোহে পড়েছে। আর ‘বলা হয়’ বলে তিনি আনেন মিহনাহ, অর্থাৎ কঠিন যাচাই। সঙ্গে এক লাইন কবিতা, যেখানে মানুষকে তাদের দ্বীনের ব্যাপারে পরীক্ষায় ফেলার কথা আছে। ব্যাখ্যাগুলো বিপদটাকে খোঁজে ভিন্ন ভিন্ন জায়গায়। কেউ দেখেন আল্লাহর নেওয়া পরীক্ষা, কেউ আখিরাত ভুলিয়ে দেওয়া ব্যস্ততা। কেউ দেখেন পরিবারের জন্য করা গুনাহ, কেউ হৃদয়ের নিজের টান।"
          }
        ]
      },
      {
        "h": {
          "en": "Why No 'Among' Here",
          "bn": "এখানে ‘কেউ কেউ’ নেই কেন"
        },
        "p": [
          {
            "en": "Al-Qurtubi notices the small difference between the two verses and credits the explanation to al-Hasan. In 64:14 the Qur'an says inna min azwajikum, among your spouses, with min for part of a whole, because not all of them are enemies. In 64:15 there is no min: wealth and children as such are called fitnah, because the two are never free of fitnah and of the heart's being taken up with them. Al-Baghawi gives the same reasoning, introduced only with 'some of them said'. Enmity is partial; the test reaches everyone.",
            "bn": "দুই আয়াতের ছোট্ট পার্থক্যটা কুরতুবী লক্ষ করেছেন, আর এর ব্যাখ্যা দিয়েছেন হাসানের নামে। ৬৪:১৪-এ কুরআন বলে ইন্না মিন আযওয়াজিকুম, তোমাদের স্ত্রীদের মধ্যে কেউ কেউ। এখানে মিন অংশ বোঝায়, কারণ সবাই শত্রু নয়। ৬৪:১৫-এ কোনো মিন নেই। সম্পদ আর সন্তানকে পুরোপুরিই ফিতনা বলা হয়েছে, কারণ এ দুটি কখনো ফিতনা থেকে মুক্ত থাকে না, হৃদয়কেও এগুলো ব্যস্ত না রেখে ছাড়ে না। বাগাভী একই যুক্তি দেন, শুধু ‘কেউ কেউ বলেছেন’ বলে। শত্রুতা কারও কারও বেলায়, কিন্তু পরীক্ষা সবার।"
          },
          {
            "en": "Ibn Mas'ud (RA), quoted by both al-Qurtubi and al-Baghawi, drew the practical conclusion. In al-Qurtubi's wording: let none of you say, O Allah, protect me from fitnah, for there is none of you who returns to wealth, family and children but he is wrapped in fitnah; rather let him say, O Allah, I seek refuge with You from the fitnahs that lead astray. In al-Baghawi's wording the first prayer is 'I seek refuge with You from fitnah'. The test itself cannot be escaped. What a person asks to be spared is being led astray by it.",
            "bn": "ইবন মাসউদ (রাঃ) এর বাস্তব ফল টেনেছিলেন। কুরতুবী ও বাগাভী দুজনেই তাঁর কথা এনেছেন। কুরতুবীর ভাষায়: তোমাদের কেউ যেন না বলে, হে আল্লাহ, আমাকে ফিতনা থেকে রক্ষা করো। কারণ তোমাদের এমন কেউ নেই, যে সম্পদ, পরিবার ও সন্তানের কাছে ফেরে অথচ ফিতনায় জড়ানো থাকে না। বরং সে যেন বলে, হে আল্লাহ, পথভ্রষ্টকারী ফিতনাগুলো থেকে আমি তোমার আশ্রয় চাই। বাগাভীর ভাষায় প্রথম দোয়াটি হলো, ‘ফিতনা থেকে আমি তোমার আশ্রয় চাই।’ পরীক্ষা এড়ানোর উপায় নেই। মানুষ যা থেকে বাঁচতে চায়, তা হলো পরীক্ষার ভেতর পথ হারানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Families Who Held Back Hijrah",
          "bn": "যে পরিবার হিজরতে বাধা দিল"
        },
        "p": [
          {
            "en": "The verse before ours reads: O you who believe, among your spouses and your children are enemies to you, so beware of them; but if you pardon and overlook and forgive, Allah is Forgiving, Merciful. Ibn Kathir, in the abridged English, explains the enmity as keeping a man busy with them instead of good deeds, and cites 63:9: let not your wealth and your children divert you from the remembrance of Allah. He adds Mujahid's reading, that they may push a man to cut family ties or disobey his Lord, and Ibn Zayd's: beware of them for your religion.",
            "bn": "আমাদের আয়াতের আগের আয়াতটি বলে: হে মুমিনগণ, তোমাদের স্ত্রী ও সন্তানদের মধ্যে কেউ কেউ তোমাদের শত্রু, কাজেই তাদের ব্যাপারে সতর্ক থাকো। আর যদি তোমরা মাফ করো, উপেক্ষা করো ও ক্ষমা করো, তবে আল্লাহ ক্ষমাশীল, দয়ালু। সংক্ষিপ্ত ইংরেজি ইবন কাসীরে এই শত্রুতার ব্যাখ্যা হলো, তারা মানুষকে নেক আমল ছেড়ে নিজেদের নিয়ে ব্যস্ত রাখে। সঙ্গে তিনি আনেন ৬৩:৯: তোমাদের সম্পদ ও সন্তান যেন তোমাদেরকে আল্লাহর জিকির থেকে গাফেল না করে। মুজাহিদের মতে, তারা মানুষকে আত্মীয়তা ছিন্ন করতে বা রবের নাফরমানি করতে ঠেলে দিতে পারে। আর ইবন যায়দ বলেন, দ্বীনের ব্যাপারে তাদের থেকে সতর্ক থাকো।"
          },
          {
            "en": "Ibn Kathir also gives the occasion from Ibn Abbas (RA), which at-Tirmidhi narrates (Jami' at-Tirmidhi 3317). Asked about the verse, Ibn Abbas said: 'These were men from the people of Makkah who accepted Islam and wanted to come to the Prophet ﷺ, but their wives and children refused to let them come to the Messenger of Allah ﷺ. When they did come to the Messenger of Allah ﷺ, they saw that the people had gained understanding in the religion, and they resolved to punish them. So Allah revealed: O you who believe, among your spouses and your children are enemies to you, so beware of them.' At-Tirmidhi says: hasan sahih.",
            "bn": "ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে আয়াতের প্রেক্ষাপটও আনেন, যা তিরমিযী বর্ণনা করেছেন (জামে তিরমিযী ৩৩১৭)। এক ব্যক্তি আয়াতটি সম্পর্কে জিজ্ঞেস করলে ইবন আব্বাস বলেন: ‘এরা মক্কার কিছু লোক, যারা ইসলাম গ্রহণ করেছিল এবং নবী ﷺ-এর কাছে আসতে চেয়েছিল। কিন্তু তাদের স্ত্রী-সন্তানেরা তাদের রাসূলুল্লাহ ﷺ-এর কাছে আসতে দিতে রাজি হয়নি। পরে যখন তারা রাসূলুল্লাহ ﷺ-এর কাছে এল, দেখল লোকেরা দ্বীনের গভীর বুঝ অর্জন করে ফেলেছে। তখন তারা নিজেদের পরিবারকে শাস্তি দিতে উদ্যত হলো। তখন আল্লাহ নাযিল করলেন: হে মুমিনগণ, তোমাদের স্ত্রী ও সন্তানদের মধ্যে কেউ কেউ তোমাদের শত্রু, কাজেই তাদের ব্যাপারে সতর্ক থাকো।’ তিরমিযী বলেন: হাসান সহীহ।"
          },
          {
            "en": "At-Tirmidhi's wording quotes the warning and then says 'the verse', meaning the whole of it, and Ibn Kathir's English presents the pardon clause as what came down. So the men who had been held back were not told to cut off their families. They were told to beware, and then to pardon, overlook and forgive. Our verse follows and names what made the pull so strong in the first place: wealth and children are a fitnah, and Allah has with Him a great reward.",
            "bn": "তিরমিযীর বর্ণনা সতর্কবাণী পর্যন্ত উদ্ধৃত করে বলে ‘আয়াতটি’, অর্থাৎ পুরো আয়াত। আর ইবন কাসীরের ইংরেজি পাঠে ক্ষমার অংশটিকেই নাযিল হওয়া জবাব হিসেবে দেখানো হয়েছে। মানে, যাদের আটকে রাখা হয়েছিল, তাদের পরিবার ছেঁটে ফেলতে বলা হয়নি। বলা হয়েছিল সতর্ক থাকতে, তারপর মাফ করতে, উপেক্ষা করতে, ক্ষমা করতে। এরপর আমাদের আয়াত এসে জানিয়ে দেয়, টানটা এত জোরালো ছিল কেন: সম্পদ আর সন্তান ফিতনা, আর আল্লাহর কাছে আছে মহা পুরস্কার।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Sermon Paused",
          "bn": "যখন খুতবা থেমে গেল"
        },
        "p": [
          {
            "en": "Ibn Kathir, al-Qurtubi and al-Baghawi all bring one hadith under this verse. In at-Tirmidhi's wording (Jami' at-Tirmidhi 3774), Buraydah (RA) said: the Messenger of Allah ﷺ was giving us a sermon when al-Hasan and al-Husayn came, wearing red shirts, walking and stumbling. The Messenger of Allah ﷺ came down from the minbar, carried them and placed them in front of him, then said: 'Allah has spoken the truth: your wealth and your children are but a trial. I looked at these two boys walking and stumbling, and I could not hold back until I broke off my talk and lifted them up.'",
            "bn": "ইবন কাসীর, কুরতুবী ও বাগাভী তিনজনই এ আয়াতের অধীনে একটি হাদীস আনেন। তিরমিযীর ভাষায় (জামে তিরমিযী ৩৭৭৪), বুরায়দা (রাঃ) বলেন: রাসূলুল্লাহ ﷺ আমাদের সামনে খুতবা দিচ্ছিলেন। এমন সময় হাসান ও হুসাইন (রাঃ) এলেন, গায়ে লাল জামা, হাঁটছেন আর হোঁচট খাচ্ছেন। রাসূলুল্লাহ ﷺ মিম্বার থেকে নেমে তাঁদের কোলে তুলে নিলেন এবং নিজের সামনে বসালেন। তারপর বললেন: ‘আল্লাহ সত্য বলেছেন: তোমাদের সম্পদ ও সন্তান তো কেবল পরীক্ষা। আমি এই দুই শিশুকে হাঁটতে আর হোঁচট খেতে দেখলাম, আর ধৈর্য রাখতে পারলাম না, শেষে কথা থামিয়ে তাদের তুলে নিলাম।’"
          },
          {
            "en": "At-Tirmidhi grades it hasan gharib and adds that it is known only through al-Husayn ibn Waqid; Ibn Kathir, who gives it from Imam Ahmad and says the compilers of the Sunan narrate it too, repeats that grading. The scene shapes how the verse is read. The Prophet ﷺ did not cite the verse to scold the boys or to warn against loving them. He cited it about the pull he himself felt, tender and immediate, answered it by carrying them, and then, as al-Qurtubi records, returned to his sermon.",
            "bn": "তিরমিযী হাদীসটিকে হাসান গরীব বলেছেন, আর যোগ করেছেন যে হুসাইন ইবন ওয়াকিদের সূত্র ছাড়া এটি জানা যায় না। ইবন কাসীর হাদীসটি ইমাম আহমাদ থেকে আনেন, বলেন সুনান সংকলকেরাও এটি বর্ণনা করেছেন, আর তিরমিযীর এই মানই উদ্ধৃত করেন। দৃশ্যটি আয়াত পড়ার ধরন বদলে দেয়। নবী ﷺ শিশু দুটিকে বকতে আয়াতটি পড়েননি, তাদের ভালোবাসতেও নিষেধ করেননি। নিজের ভেতরে যে কোমল, তাৎক্ষণিক টান অনুভব করেছিলেন, আয়াতটি পড়েছিলেন সেটির কথা বলতে। সাড়া দিয়েছিলেন তাদের কোলে তুলে নিয়ে। তারপর, কুরতুবীর বর্ণনায়, আবার খুতবায় ফিরে গিয়েছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Love Within Its Limits",
          "bn": "ভালোবাসা, তবে সীমার ভেতরে"
        },
        "p": [
          {
            "en": "None of the commentaries fetched here reads the verse as a verdict against family. Where they draw a line, they draw it at disobedience. Al-Qurtubi's instruction is exact: do not obey them in disobedience to Allah. At-Tabari ties the great reward to the moment when you go against your children and spouses in obedience to Allah, and pay Allah's right in your wealth. The Muyassar promises it to whoever gives obedience to Allah precedence over obedience to anyone else. Love of family is nowhere the fault; letting it outrank Allah is.",
            "bn": "এখানে সংগ্রহ করা কোনো তাফসীর আয়াতটিকে পরিবারের বিরুদ্ধে রায় হিসেবে পড়েনি। যেখানে তাঁরা সীমা টানেন, টানেন নাফরমানির জায়গায়। কুরতুবীর নির্দেশ একেবারে স্পষ্ট: আল্লাহর নাফরমানিতে তাদের কথা মেনো না। তাবারী মহা পুরস্কারকে জুড়ে দেন সেই মুহূর্তের সঙ্গে, যখন আপনি আল্লাহর আনুগত্যের খাতিরে স্ত্রী-সন্তানের বিপরীতে দাঁড়ান এবং সম্পদে আল্লাহর হক আদায় করেন। মুয়াসসার এই পুরস্কারের কথা দেয় তাকে, যে অন্য সবার আনুগত্যের চেয়ে আল্লাহর আনুগত্যকে আগে রাখে। পরিবারকে ভালোবাসা কোথাও দোষ নয়। দোষ হলো সেই ভালোবাসাকে আল্লাহর উপরে তুলে দেওয়া।"
          },
          {
            "en": "Ma'arif al-Qur'an states the balance in so many words: the test is whether a person becomes so engrossed in love of wealth and children that he grows heedless of Allah's commands, or keeps that love within limits and stays mindful of his duties. Love is assumed; its limits are examined. Al-Qurtubi and Ma'arif both quote a harsher line from an unnamed early authority, al-'iyal sus al-ta'at, a household is the weevil of good deeds. Neither names the speaker, and both place it beside the same warning against earning unlawfully for a family's sake.",
            "bn": "মাআরিফুল কুরআন ভারসাম্যটা সরাসরি বলে দেয়। পরীক্ষা হলো, মানুষ কি সম্পদ আর সন্তানের ভালোবাসায় এতটা ডুবে যায় যে আল্লাহর হুকুম ভুলে বসে, নাকি সেই ভালোবাসাকে সীমার ভেতরে রেখে নিজের দায়িত্বের কথা মনে রাখে? ভালোবাসা থাকবে, এটা ধরেই নেওয়া। যাচাই হয় তার সীমা। কুরতুবী ও মাআরিফ দুজনেই নাম না জানা এক পূর্বসূরির আরও কড়া একটি কথা আনেন: আল-ইয়ালু সূসুত তাআত, পরিবার হলো নেক আমলের ঘুণপোকা। কেউই বক্তার নাম বলেননি। আর দুজনেই কথাটি রেখেছেন পরিবারের জন্য হারাম উপার্জনের সেই একই সতর্কবাণীর পাশে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Is Kept With Him",
          "bn": "যা তাঁর কাছে রাখা আছে"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the second clause against 3:14 and the verse after it. There, love of desirable things is made attractive to people: women, sons, heaped-up gold and silver, branded horses, cattle and tilled land. That is the enjoyment of the life of this world, and Allah has with Him the best return. The same words, wa-llahu 'indahu, close both verses, and 3:15 goes on to name what is better: gardens with their Lord for those who are mindful of Him.",
            "bn": "ইবন কাসীর দ্বিতীয় অংশটি পড়েন ৩:১৪ ও তার পরের আয়াতের আলোয়। সেখানে বলা হয়েছে, মানুষের কাছে কামনার জিনিসের ভালোবাসাকে আকর্ষণীয় করে তোলা হয়েছে: নারী, পুত্র, স্তূপ করা সোনা-রুপা, চিহ্নিত ঘোড়া, গবাদি পশু আর খেতখামার। এসব দুনিয়ার জীবনের ভোগের সামগ্রী, আর আল্লাহর কাছে আছে উত্তম ঠিকানা। দুই আয়াতই শেষ হয় একই কথায়, ওয়াল্লাহু ইনদাহু। তারপর ৩:১৫ বলে দেয় এর চেয়ে ভালো কী: যারা তাকওয়া অবলম্বন করে, তাদের জন্য তাদের রবের কাছে আছে জান্নাত।"
          },
          {
            "en": "The other commentators say outright what the reward is. Qatada, in at-Tabari's report, says it is Paradise, and at-Tabari's own paraphrase ends on the same word. Al-Qurtubi calls Paradise the goal, with no reward greater than it in the view of the commentators. Then he adds a hadith from the Two Sahihs, in Bukhari's wording. It is not a report about this verse. He brings it in under the reward and concludes that there is no doubt Allah's good pleasure is the utmost of hopes.",
            "bn": "অন্য তাফসীরকারেরা পুরস্কারটা কী, তা সরাসরি বলে দেন। তাবারীর বর্ণনায় কাতাদা বলেন, সেটি জান্নাত। তাবারীর নিজের ব্যাখ্যাও শেষ হয় এই শব্দেই। কুরতুবী জান্নাতকে বলেন চূড়ান্ত লক্ষ্য, তাফসীরকারদের মতে এর চেয়ে বড় পুরস্কার নেই। তারপর তিনি দুই সহীহ গ্রন্থ, বুখারী ও মুসলিম থেকে একটি হাদীস আনেন, ভাষা বুখারীর। হাদীসটি এ আয়াত সম্পর্কে বর্ণিত নয়। তিনি এটি এনেছেন পুরস্কারের আলোচনায়, আর উপসংহার টেনেছেন: আল্লাহর সন্তুষ্টিই যে সব আশার শেষ সীমা, তাতে কোনো সন্দেহ নেই।"
          },
          {
            "en": "Abu Sa'id (RA) reports (Sahih al-Bukhari 6549) that the Messenger of Allah ﷺ said: 'Allah will say to the people of Paradise, O people of Paradise! They will say, Here we are, our Lord, at Your service. He will say, Are you pleased? They will say, Why should we not be pleased, when You have given us what You have not given to anyone of Your creation? He will say, I will give you something better than that. They will say, O Lord, what is better than that? He will say, I will let My good pleasure descend upon you, and I will never be displeased with you after it.'",
            "bn": "আবু সাঈদ খুদরী (রাঃ) বর্ণনা করেন (সহীহ বুখারী ৬৫৪৯), রাসূলুল্লাহ ﷺ বলেছেন: ‘আল্লাহ জান্নাতবাসীদের বলবেন, হে জান্নাতবাসীরা! তারা বলবে, হে আমাদের রব, আমরা হাজির, আপনার খেদমতে। তিনি বলবেন, তোমরা কি সন্তুষ্ট? তারা বলবে, আমরা কেন সন্তুষ্ট হব না, আপনি তো আমাদের এমন জিনিস দিয়েছেন যা আপনার সৃষ্টির আর কাউকে দেননি! তিনি বলবেন, আমি তোমাদের এর চেয়েও উত্তম কিছু দেব। তারা বলবে, হে রব, এর চেয়ে উত্তম আর কী হতে পারে? তিনি বলবেন, আমি তোমাদের উপর আমার সন্তুষ্টি নামিয়ে দেব, এরপর আর কখনো তোমাদের উপর অসন্তুষ্ট হব না।’"
          }
        ]
      },
      {
        "h": {
          "en": "Carrying the Test Well",
          "bn": "পরীক্ষাটা ভালোভাবে বয়ে নেওয়া"
        },
        "p": [
          {
            "en": "The verse after ours turns the test into instructions: fear Allah as much as you are able, listen, obey and spend, and whoever is protected from the stinginess of his own soul, those are the successful (64:16). Ibn Kathir refers that last clause to the same words in al-Hashr, at 59:9. Read beside our verse, it points to where the test is usually met: in the earning, where al-Baghawi and al-Qurtubi warn against taking what is unlawful, and in the spending, where the Muyassar asks that Allah's right in wealth be paid.",
            "bn": "আমাদের আয়াতের পরের আয়াত পরীক্ষাটাকে কাজের নির্দেশে রূপ দেয়: সাধ্যমতো আল্লাহকে ভয় করো, শোনো, মানো ও খরচ করো। আর যাকে তার নিজের মনের কৃপণতা থেকে বাঁচানো হলো, তারাই সফল (৬৪:১৬)। শেষ অংশটির জন্য ইবন কাসীর সূরা হাশরের ৫৯:৯-এর একই কথার দিকে ইঙ্গিত করেন। আমাদের আয়াতের পাশে রেখে পড়লে বোঝা যায়, পরীক্ষাটা সাধারণত কোথায় আসে। আসে উপার্জনে, যেখানে বাগাভী ও কুরতুবী হারাম হাতে নেওয়ার ব্যাপারে সতর্ক করেন। আর আসে খরচে, যেখানে মুয়াসসার চায় সম্পদে আল্লাহর হক আদায় হোক।"
          },
          {
            "en": "For a reader today the verse asks for a habit of noticing, not of suspicion. When a choice about money or children comes up, the question is that of Ma'arif al-Qur'an: is my love staying within its limits, or making me heedless? When someone at home pulls against obedience, al-Qurtubi's line and 64:14 together give the answer: do not obey in disobedience, and still pardon, overlook and forgive. And when the pull is only tenderness, as it was beside the minbar, the verse does not forbid it. It reminds whoever feels it that a great reward is with Allah.",
            "bn": "আজকের পাঠকের কাছে আয়াতটি চায় খেয়াল রাখার অভ্যাস, সন্দেহের অভ্যাস নয়। টাকা-পয়সা বা সন্তান নিয়ে কোনো সিদ্ধান্ত সামনে এলে প্রশ্নটা মাআরিফুল কুরআনের সেই প্রশ্নই: আমার ভালোবাসা কি সীমার ভেতরে আছে, নাকি আমাকে গাফেল করে দিচ্ছে? ঘরের কেউ আনুগত্যের উল্টো দিকে টানলে কুরতুবীর কথা আর ৬৪:১৪ মিলে জবাব দেয়: নাফরমানিতে কথা মানবেন না, তবু মাফ করবেন, উপেক্ষা করবেন, ক্ষমা করবেন। আর টানটা যদি শুধুই মমতা হয়, যেমন হয়েছিল মিম্বারের পাশে, আয়াত তা নিষেধ করে না। শুধু মনে করিয়ে দেয়, আল্লাহর কাছে আছে মহা পুরস্কার।"
          }
        ]
      }
    ]
  },
  "64:16": {
    "sections": [
      {
        "h": {
          "en": "Four Commands, One Promise",
          "bn": "চার আদেশ, এক সুসংবাদ"
        },
        "p": [
          {
            "en": "Fattaqu Allaha ma istata'tum wa-sma'u wa ati'u wa anfiqu khayran li-anfusikum: so fear Allah as much as you are able, and listen, and obey, and spend; it is good for yourselves. The verse is sixteen words in the Arabic, and four of them are commands. A promise closes it: whoever is protected from the shuhh, the stinginess, of his own soul, those are the successful. The two verses before it, 64:14 and 64:15, name the pull of home and property, and each has its own reflection. This verse says what to do about that pull.",
            "bn": "ফাত্তাকুল্লাহা মাস্তাতা'তুম ওয়াসমাঊ ওয়া আতীঊ ওয়া আনফিকূ খাইরাল লিআনফুসিকুম: কাজেই যতটা পারো আল্লাহকে ভয় করো, শোনো, মানো আর খরচ করো, তাতে তোমাদের নিজেদেরই ভালো। আরবিতে আয়াতটি ষোলো শব্দের। তার চারটিই আদেশ। শেষে আছে সুসংবাদ: নিজের নফসের শুহহ বা কৃপণতা থেকে যাদের রক্ষা করা হয়, তারাই সফলকাম। ঠিক আগের দুই আয়াত, ৬৪:১৪ ও ৬৪:১৫, ঘর আর সম্পদের টানটাকে চিনিয়ে দেয়। দুটিরই আলাদা আলোচনা আছে। সেই টান নিয়ে কী করতে হবে, তা বলে এ আয়াত।"
          },
          {
            "en": "At-Tabari opens the first command into its parts. Beware of Allah and fear His punishment, and keep clear of His torment by carrying out what He made obligatory, by leaving what He forbade, and by doing what brings you near to Him. As-Sa'di gives the short form: taqwa is following His commands and avoiding His prohibitions. So the fear in this verse shows in what a person does all day, and is not only a feeling. At-Tabari states the limit: as far as you are able and your capacity reaches. As-Sa'di says Allah has tied the command to ability and power.",
            "bn": "প্রথম আদেশটি তাবারী ভাগে ভাগে খুলে দেন। আল্লাহর ব্যাপারে সাবধান হও, তাঁর শাস্তিকে ভয় করো। তাঁর আযাব থেকে দূরে থাকো ফরজ আদায় করে, নাফরমানি ছেড়ে দিয়ে, আর যে কাজ তাঁর কাছে নিয়ে যায় তা করে। সা'দী বলেন অল্প কথায়: তাকওয়া মানে তাঁর আদেশ মানা আর নিষেধ এড়িয়ে চলা। তাই এ আয়াতে ভয় শুধু মনের অনুভূতি নয়, তা সারা দিনের কাজে দেখা যায়। সীমাটা তাবারী বলেন এভাবে: যতটা তোমরা পারো, যত দূর তোমাদের সাধ্য পৌঁছায়। সা'দী বলেন, আল্লাহ আদেশটিকে সামর্থ্য আর ক্ষমতার সঙ্গে বেঁধে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "As Far as Your Strength Goes",
          "bn": "শক্তি যত দূর যায়"
        },
        "p": [
          {
            "en": "Ma istata'tum sets a limit, and the commentators hear effort inside it. Ibn Kathir glosses it with two nouns, your exertion and your capacity. Al-Baghawi uses one verb: as far as you can manage. The Muyassar turns the phrase into the command itself: put your exertion and your capacity into the fear of Allah. Read this way, the words ask for whatever a person really has, not for how little will do. The measure is each listener's own strength, so the amount will differ from person to person and from week to week.",
            "bn": "মাস্তাতা'তুম কথাটি সীমা টানে, আর তাফসীরকারেরা সেই সীমার ভেতরে চেষ্টার ডাকও শোনেন। ইবন কাসীর এর অর্থ করেন দুটি শব্দে: তোমাদের চেষ্টা আর তোমাদের সামর্থ্য। বাগাভী বলেন একটি শব্দে: যতটা তোমরা পেরে ওঠো। মুয়াসসার একে আদেশের মূল কথাই বানিয়ে দেয়: আল্লাহর তাকওয়ায় তোমাদের চেষ্টা ও সামর্থ্য ঢেলে দাও। এভাবে পড়লে প্রশ্নটা আর এই থাকে না যে কত কমে চলে। প্রশ্ন হয়, মানুষটির কাছে সত্যিই কতটুকু আছে। মাপকাঠি প্রত্যেকের নিজের শক্তি। তাই পরিমাণ একেক মানুষের একেক রকম, একেক সপ্তাহেও একেক রকম।"
          },
          {
            "en": "As-Sa'di draws a rule from the phrase. Every duty a servant is unable to perform falls away from him; and if he can do part of what is commanded and not the rest, he does the part he can, and the rest falls away. He supports it with a saying of the Prophet ﷺ that Ibn Kathir also brings here, from al-Bukhari and Muslim. Its gist is that what he commands is to be done as far as one is able, while what he forbids is to be left alone. The full wording is in the reflection on 4:66 (Sahih al-Bukhari 7288).",
            "bn": "এ কথা থেকে সা'দী একটি মূলনীতি বের করেন। বান্দা যে ওয়াজিব পালনে অক্ষম, তা তার উপর থেকে নেমে যায়। আর আদেশের কিছু অংশ পারলে ও কিছু অংশ না পারলে, যা পারে তা সে করবে, বাকিটা তার উপর থাকে না। দলিল হিসেবে তিনি আনেন নবী ﷺ-এর একটি কথা, যা ইবন কাসীরও এখানে বুখারী ও মুসলিমের সহীহ থেকে আনেন। তার সারকথা: তিনি যা আদেশ করেন তা সাধ্যমতো করতে হবে, আর যা নিষেধ করেন তা ছেড়ে দিতে হবে। পুরো কথাটি আছে ৪:৬৬ আয়াতের আলোচনায় (সহীহ বুখারী ৭২৮৮)।"
          }
        ]
      },
      {
        "h": {
          "en": "Swollen Heels, Blistered Foreheads",
          "bn": "ফোলা গোড়ালি, কপালে ঘা"
        },
        "p": [
          {
            "en": "Why was the limit spelled out? Sa'id ibn Jubayr tells it this way. When the command of 3:102 came down, to fear Allah with the fear that is His due, the work grew hard on the people. They stood so long that their heels swelled and their foreheads broke into sores. Then Allah sent down, to lighten the load on the Muslims: fear Allah as much as you are able. Ibn Kathir gives the report with Ibn Abi Hatim's chain and states no grading. Al-Qurtubi records it too, under a reading that ties the phrase to voluntary worship and charity.",
            "bn": "সীমাটা মুখে বলে দেওয়ার দরকার হলো কেন? সাঈদ ইবন জুবায়র ঘটনাটা বলেন এভাবে। ৩:১০২ আয়াতে যখন আদেশ এল আল্লাহকে তাঁর হক অনুযায়ী ভয় করার, তখন আমল মানুষের জন্য কঠিন হয়ে গেল। তাঁরা এত দীর্ঘ সময় দাঁড়ালেন যে পায়ের গোড়ালি ফুলে গেল, কপালে ঘা হয়ে গেল। তখন মুসলিমদের ভার হালকা করতে আল্লাহ নাযিল করলেন: যতটা পারো আল্লাহকে ভয় করো। ইবন কাসীর বর্ণনাটি আনেন ইবন আবী হাতিমের সনদে, তবে মান বলেন না। কুরতুবীও এটি উল্লেখ করেন, এমন এক ব্যাখ্যার সঙ্গে যা কথাটিকে নফল ইবাদত আর সদকার সঙ্গে জোড়ে।"
          },
          {
            "en": "Ma'arif al-Qur'an, in its note on 64:16 to 64:18, describes the same moment without naming a narrator. The Companions found the words of 3:102 very hard, since no one can give Allah all the taqwa that is His due, and this verse made clear that nobody is charged with more than he can bear. Al-Qurtubi adds a careful note from al-Mawardi. If that report is not established, al-Mawardi says, the phrase may mean that a person forced into a sin is not held to account for it, because he was not able to guard himself against it.",
            "bn": "৬৪:১৬ থেকে ৬৪:১৮ আয়াতের আলোচনায় মাআরিফুল কুরআন একই কথা বলে, তবে কোনো বর্ণনাকারীর নাম নেয় না। ৩:১০২-এর কথা সাহাবীদের কাছে খুব কঠিন লেগেছিল, কারণ আল্লাহর যতটা হক ততটা তাকওয়া কারও পক্ষে সম্ভব নয়। এ আয়াত জানিয়ে দিল, সাধ্যের বাইরে কারও উপর কিছু চাপানো হয় না। কুরতুবী মাওয়ারদীর একটি সতর্ক কথাও জুড়ে দেন। ওই বর্ণনা যদি প্রমাণিত না হয়, তবে কথাটির অর্থ এমনও হতে পারে: যাকে জোর করে গুনাহ করানো হয়েছে, তাকে সে জন্য ধরা হবে না, কারণ তা থেকে বাঁচার সামর্থ্য তার ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Acting on Both Verses",
          "bn": "দুই আয়াতেই আমল"
        },
        "p": [
          {
            "en": "Does this verse then abrogate 3:102? Sa'id ibn Jubayr, Qatadah, al-Baghawi and several others say it does; Ibn 'Abbas (RA) says it does not. The reflections on 3:102 and 22:78 open up the question. What belongs here is at-Tabari's own conclusion. He finds in the words of 64:16 no clear proof of abrogation, since 3:102 could itself mean: fear Allah as is His due, in what you are able. Nor, he says, is abrogation reported from the Messenger of Allah ﷺ. So both verses must be acted on together.",
            "bn": "তাহলে এ আয়াত কি ৩:১০২-কে রহিত করেছে? সাঈদ ইবন জুবায়র, কাতাদা, বাগাভী ও আরও কয়েকজন বলেন, হ্যাঁ। ইবন আব্বাস (রাঃ) বলেন, না। ৩:১০২ ও ২২:৭৮ আয়াতের আলোচনায় প্রশ্নটি খুলে বলা আছে। এখানে বলার মতো কথা তাবারীর নিজের সিদ্ধান্ত। তাঁর মতে ৬৪:১৬-এর শব্দে রহিত হওয়ার স্পষ্ট প্রমাণ নেই। কারণ ৩:১০২-এর অর্থও হতে পারে: তোমাদের সাধ্যের ভেতরে আল্লাহকে তাঁর হক অনুযায়ী ভয় করো। তিনি বলেন, রাসূলুল্লাহ ﷺ থেকেও রহিত হওয়ার কথা আসেনি। তাই দুই আয়াতের উপরেই একসঙ্গে আমল করতে হবে।"
          },
          {
            "en": "Two opposite answers here end in the same mercy. Qatadah, who holds that 3:102 was abrogated, explains the fear that is His due in this way: that Allah be obeyed and not disobeyed. Then, he says, Allah lightened the load of His servants. At-Tabari, who finds no clear proof of abrogation, can still read the limit of ability inside 3:102 itself. Ma'arif al-Qur'an says it of taqwa as such: it too is to be kept as far as a person is able. None of the three leaves anyone owing more than he has. Which answer is right is not settled here.",
            "bn": "দুই বিপরীত উত্তর এখানে এসে মেলে একই দয়ায়। কাতাদার মতে ৩:১০২ রহিত। যে ভয় আল্লাহর হক, তার অর্থ তিনি করেন এভাবে: আল্লাহর আনুগত্য করা হবে, নাফরমানি করা হবে না। তিনি বলেন, এরপর আল্লাহ বান্দাদের ভার হালকা করে দিলেন। তাবারী রহিত হওয়ার স্পষ্ট প্রমাণ দেখেন না, তবু তাঁর মতে ৩:১০২-এর ভেতরেও সাধ্যের সীমাটি ধরা যায়। মাআরিফুল কুরআন কথাটি বলে তাকওয়া নিয়েই: তাকওয়াও রক্ষা করতে হয় ততটাই, যতটা মানুষের পক্ষে সম্ভব। তিনটির কোনোটিই কাউকে তার সাধ্যের বেশি কিছুর দায়ে রাখে না। কোন উত্তরটি ঠিক, এখানে তার ফয়সালা করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Listening That Accepts",
          "bn": "যে শোনা মেনে নেয়"
        },
        "p": [
          {
            "en": "Wa-sma'u wa ati'u: and listen, and obey. Al-Qurtubi gives several glosses of the first word. Listen to what you are admonished with. Muqatil: lend your ear to what comes down to you of the Book of Allah, which is the basis of listening. Others: accept what you hear, and the verse says hearing because acceptance is its benefit. As-Sa'di joins the steps: listen to what Allah admonishes you with and lays down for you, know it, and yield to it. The Muyassar says how to listen: with reflection and thought.",
            "bn": "ওয়াসমাঊ ওয়া আতীঊ: আর শোনো, আর মানো। প্রথম শব্দটির কয়েকটি ব্যাখ্যা কুরতুবী দেন। একটি হলো, তোমাদের যে উপদেশ দেওয়া হয় তা শোনো। মুকাতিল বলেন, আল্লাহর কিতাব থেকে যা তোমাদের কাছে নাযিল হয় তাতে কান পাতো, শোনার আসল কথা এটাই। আরেকটি ব্যাখ্যা: যা শোনো তা কবুল করো। কবুল করাই শোনার ফল, তাই আয়াতে শোনার কথা বলা হয়েছে। সা'দী ধাপগুলো এক সুতোয় গাঁথেন: আল্লাহ যে উপদেশ দেন আর যে বিধান দেন তা শোনো, জানো, তারপর তার সামনে নত হও। কেমন করে শুনতে হবে, মুয়াসসার তা বলে: ভেবেচিন্তে, মন দিয়ে।"
          },
          {
            "en": "Whom to obey is said as well. Al-Baghawi and as-Sa'di: Allah and His Messenger. At-Tabari: the Messenger of Allah ﷺ, in what he commanded and what he forbade. Ibn Kathir describes obedience by directions. Be led by what Allah and His Messenger command, do not swerve from it to the right or the left, do not push ahead of them, and do not fall behind what you were told to do.",
            "bn": "কার আনুগত্য, তাও বলা আছে। বাগাভী ও সা'দী বলেন, আল্লাহ ও তাঁর রাসূলের। তাবারী বলেন, রাসূলুল্লাহ ﷺ-এর, তিনি যা আদেশ করেছেন আর যা নিষেধ করেছেন তাতে। ইবন কাসীর আনুগত্যের চেহারাটা আঁকেন দিক দেখিয়ে। আল্লাহ ও তাঁর রাসূল যা আদেশ করেন তার অনুগত থাকো, ডানে বা বাঁয়ে সরে যেয়ো না, তাঁদের আগে বেড়ে যেয়ো না, আবার যা করতে বলা হয়েছে তা থেকে পিছিয়েও থেকো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Pledge With Room Inside",
          "bn": "সাধ্যের শর্তে বাইআত"
        },
        "p": [
          {
            "en": "Qatadah, in at-Tabari, calls the verse a concession from Allah, who is merciful to His servants, and hears it speak to each person: in what you are able, child of Adam. He recalls that the Messenger of Allah ﷺ took the pledge to hear and obey on those terms. Sahih al-Bukhari (7202) has the same from 'Abdullah ibn 'Umar (RA): 'When we pledged to the Messenger of Allah ﷺ to hear and obey, he would say to us: In what you are able' (our translation). It is a general report about the pledge, not one tied to this verse.",
            "bn": "তাবারীর বর্ণনায় কাতাদা এ আয়াতকে বলেন আল্লাহর দেওয়া ছাড়, কারণ আল্লাহ বান্দাদের প্রতি দয়ালু। তিনি একে প্রতিটি মানুষের প্রতি ডাক হিসেবে শোনেন: হে আদম সন্তান, তোমার যতটা সাধ্য ততটাতে। তিনি মনে করিয়ে দেন, রাসূলুল্লাহ ﷺ শোনা ও মানার বাইআতও নিয়েছিলেন এই শর্তেই। সহীহ বুখারীতে (৭২০২) আবদুল্লাহ ইবন উমর (রাঃ) একই কথা বলেন: 'আমরা যখন রাসূলুল্লাহ ﷺ-এর কাছে শোনা ও মানার বাইআত করতাম, তিনি আমাদের বলতেন: তোমার যতটা সাধ্য ততটাতে' (আমাদের অনুবাদ)। হাদীসটি বাইআত নিয়ে, সাধারণভাবে। এ আয়াতের সঙ্গে তা সরাসরি যুক্ত নয়।"
          },
          {
            "en": "The Arabic of that reply, fima istata'ta, uses the verb of our verse. The Prophet ﷺ put the limit in himself, at the moment when people were binding themselves and might have promised more than they could carry. Al-Bukhari also has Jarir ibn 'Abdullah (RA) (7204), whom the Prophet ﷺ prompted, at this same kind of pledge, to add that it was as far as he was able, along with sincere counsel to every Muslim. A person can give his word honestly without claiming a strength he does not have.",
            "bn": "ওই জবাবের আরবি, ফীমাস্তাতা'তা, এ আয়াতের ক্রিয়াটিই ব্যবহার করে। সীমাটা জুড়ে দিয়েছেন নবী ﷺ নিজে, ঠিক সেই মুহূর্তে যখন মানুষ ওয়াদায় নিজেকে বাঁধছে আর সাধ্যের বেশি কথা দিয়ে ফেলতে পারে। বুখারীতে জারীর ইবন আবদুল্লাহ (রাঃ)-এর কথাও আছে (৭২০৪)। এমনই এক বাইআতের সময় নবী ﷺ তাঁকে শিখিয়ে দেন বলতে যে তা তাঁর সাধ্যমতো, আর সঙ্গে প্রত্যেক মুসলিমের কল্যাণ চাওয়ার কথাও। যে শক্তি নেই তা আছে বলে দাবি না করেও মানুষ সৎভাবে কথা দিতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Good That Returns to You",
          "bn": "যে ভালো নিজের কাছেই ফেরে"
        },
        "p": [
          {
            "en": "Wa anfiqu: and spend. On what? Al-Qurtubi lists the answers. Ibn 'Abbas: zakah. Others: voluntary giving. Ad-Dahhak: jihad. Al-Hasan: what a man spends on himself. Ibn al-'Arabi thinks the words for yourselves led to that last view, and replies that charity, obligatory or voluntary, is already spending on oneself, citing 17:7: if you do good, you do it for yourselves. As-Sa'di hears both kinds in it, the obligatory and the recommended. Ibn Kathir names who receives, relatives, the poor and the needy, and asks for kindness to Allah's creation as Allah has been kind to you.",
            "bn": "ওয়া আনফিকূ: আর খরচ করো। কোন খাতে? কুরতুবী উত্তরগুলো একে একে বলেন। ইবন আব্বাস (রাঃ): যাকাত। কেউ কেউ: নফল দান। দাহহাক: জিহাদ। হাসান: মানুষ নিজের জন্য যা খরচ করে। ইবনুল আরাবী মনে করেন, 'নিজেদের জন্য' কথাটি থেকেই শেষ মতটি এসেছে। তাঁর জবাব, ফরজ হোক বা নফল, সদকা তো এমনিতেই নিজের জন্য খরচ। প্রমাণ হিসেবে তিনি আনেন ১৭:৭: ভালো করলে তোমরা নিজেদের জন্যই ভালো করো। সা'দীর মতে এতে দুই রকম খরচই আছে, ওয়াজিবও, মুস্তাহাবও। কারা পাবে, ইবন কাসীর তা বলেন: আত্মীয়, গরিব ও অভাবী মানুষ। আর আল্লাহ যেমন তোমাদের প্রতি ভালো করেছেন, তাঁর সৃষ্টির প্রতি তেমন ভালো করতে বলেন।"
          },
          {
            "en": "For the order of giving, al-Qurtubi mentions a man who told the Prophet ﷺ he had a dinar, then another, and another. A version from Abu Hurayrah (RA) is in Sunan Abi Dawud (1691), where Abu Dawud gives no grading. Its gist: after calling for charity, the Prophet ﷺ sent one coin after another to the man's own self, his children, his wife and his servant, and left the next to his judgement. The Arabic there calls each of these charity. Al-Qurtubi takes from his version that self and household come first, and charity to others after.",
            "bn": "কার পর কাকে দিতে হবে, তা বোঝাতে কুরতুবী এক ব্যক্তির কথা আনেন, যে নবী ﷺ-কে জানাল তার কাছে এক দীনার আছে, তারপর আরেকটি, তারপর আরও একটি। আবু হুরায়রা (রাঃ) থেকে এর একটি বর্ণনা আছে সুনান আবু দাউদে (১৬৯১), আবু দাউদ সেখানে মান উল্লেখ করেননি। সারকথা হলো, সদকার আদেশ দেওয়ার পর নবী ﷺ একেকটি মুদ্রা পাঠালেন লোকটির নিজের দিকে, তারপর সন্তান, স্ত্রী ও খাদেমের দিকে। পরেরটি ছেড়ে দিলেন তার নিজের বিবেচনায়। সেখানে আরবিতে এর প্রতিটিকেই সদকা বলা হয়েছে। কুরতুবী তাঁর আনা বর্ণনা থেকে বোঝেন, আগে নিজে ও পরিবার, তারপর অন্যদের সদকা।"
          },
          {
            "en": "Khayran, good, is explained in more than one way. Sibawayh supplies a verb: bring something good for yourselves, or send it ahead from your wealth. Al-Kisa'i and al-Farra' take it to describe the spending: spend in a way that is good for you. Abu 'Ubaydah supplies it will be, and Ibn Kathir and the Muyassar phrase it so: it will be good for you. At-Tabari takes khayr here as wealth itself: spend from your wealth for yourselves, and rescue yourselves with it from Allah's punishment. Each way, the giver is the one who gains.",
            "bn": "খাইরান, অর্থাৎ ভালো, শব্দটির ব্যাখ্যা একাধিক। সীবাওয়াইহ একটি ক্রিয়া ধরে নেন: নিজেদের জন্য ভালো কিছু আনো, বা সম্পদ থেকে তা আগে পাঠাও। কিসাঈ ও ফাররার মতে শব্দটি খরচের গুণ বলছে: এমন খরচ করো যা তোমাদের জন্য ভালো। আবু উবায়দা 'হবে' কথাটি ধরে নেন, আর ইবন কাসীর ও মুয়াসসারও এভাবেই বলেন: তা তোমাদের জন্য ভালো হবে। তাবারীর মতে খাইর এখানে সম্পদ: নিজেদের জন্য তোমাদের সম্পদ থেকে খরচ করো, তা দিয়ে আল্লাহর আযাব থেকে নিজেদের বাঁচাও। যেভাবেই পড়ুন, লাভটা দাতারই।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Soul Grips",
          "bn": "নফস কেন মুঠো করে"
        },
        "p": [
          {
            "en": "Wa man yuqa shuhha nafsihi. The same clause, word for word, closes 59:9, and the early discussion of shuhh is told in the reflection there. At this verse at-Tabari explains it as following the soul's desire into what Allah has forbidden, and brings Ibn 'Abbas: the desire of his soul, when he follows it and does not accept faith. Al-Qurtubi describes who is protected: a man who spends on zakah, kin and guests is no miser even if he holds back from himself, while whoever is generous to himself and skips these has not been protected.",
            "bn": "ওয়া মাই ইউকা শুহহা নাফসিহী। হুবহু এই কথা দিয়েই শেষ হয়েছে ৫৯:৯। শুহহ কী, তা নিয়ে প্রথম যুগের কথাগুলো আছে ওই আয়াতের আলোচনায়। এ আয়াতে তাবারী এর অর্থ করেন আল্লাহ যা নিষেধ করেছেন তাতে নফসের খেয়ালের পেছনে চলা। ইবন আব্বাস (রাঃ) থেকে তিনি আনেন: নফসের খেয়াল, যখন মানুষ তার পেছনে চলে আর ঈমান কবুল করে না। কে রক্ষা পেল, কুরতুবী তা বলেন। যে যাকাত দেয়, আত্মীয় ও মেহমানের জন্য খরচ করে, সে নিজের বেলায় হাত গুটিয়ে রাখলেও কৃপণ নয়। আর যে নিজের জন্য দুহাতে খরচ করে অথচ এসব বাদ দেয়, সে রক্ষা পায়নি।"
          },
          {
            "en": "As-Sa'di explains why the clause closes this verse. After the command to spend comes the blight that keeps many people from it, the shuhh on which most souls are formed: they cling to wealth, love having it, and hate to see it leave the hand. He then suggests it may cover every command and prohibition. A tight soul does not yield to what it is told. A generous one is calm and open to Allah's law, and only not knowing a duty stands between it and the deed. The successful, at-Tabari says, are those who reached what they sought with their Lord.",
            "bn": "আয়াতের শেষে এ কথা কেন, সা'দী তা বুঝিয়ে দেন। খরচের আদেশের পরেই আছে এক রোগ, যা অনেক মানুষকে তা থেকে আটকে রাখে: সেই শুহহ, যা বেশির ভাগ নফসের স্বভাবেই আছে। নফস সম্পদ আঁকড়ে ধরে, তা কাছে থাকুক এটাই ভালোবাসে, আর হাত থেকে বেরিয়ে যাওয়া খুবই অপছন্দ করে। এরপর তিনি বলেন, কথাটি হয়তো সব আদেশ আর নিষেধকেই ছোঁয়। আঁটসাঁট নফস যা বলা হয় তার সামনে নত হয় না। উদার নফস শান্ত, আল্লাহর বিধানের জন্য তার বুক খোলা। তার আর আমলের মাঝখানে বাধা শুধু একটাই, বিধানটা না জানা। সফলকাম কারা? তাবারী বলেন, যারা রবের কাছে যা চেয়েছিল তা পেয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Honest Measure",
          "bn": "নিজের সঙ্গে সৎ হিসাব"
        },
        "p": [
          {
            "en": "As much as you are able can be misused in two directions. It is no excuse to stop early: the commentators explain it as exertion and capacity, and as-Sa'di's rule still asks for the part a person can do. Nor is it a stick for anyone else. Someone who is ill, worn out or poor is measured by what Allah has given them, and no onlooker can see that measure from outside. The verse gives no one leave to grade a neighbour's prayer or charity.",
            "bn": "'যতটা পারো' কথাটির ভুল ব্যবহার হতে পারে দুই দিকে। এটি তাড়াতাড়ি থেমে যাওয়ার অজুহাত নয়। তাফসীরকারেরা এর অর্থ করেছেন চেষ্টা আর সামর্থ্য, আর সা'দীর মূলনীতিতেও যতটুকু পারা যায় ততটুকু করতেই হয়। আবার এটি অন্যকে পেটানোর লাঠিও নয়। যে অসুস্থ, ক্লান্ত বা গরিব, তার মাপ হয় আল্লাহ তাকে যা দিয়েছেন তা দিয়ে। বাইরে থেকে কেউ সেই মাপ দেখতে পায় না। পাশের মানুষের নামায বা দানে নম্বর দেওয়ার অনুমতি এ আয়াত কাউকে দেয় না।"
          },
          {
            "en": "In practice the verse asks for plain things. Take a duty you dropped because you could not do all of it, and return to the part you can. Listen to the Qur'an expecting to be told something, and act on it while it is fresh. Give once this week before the hand has time to close, starting with those who depend on you. And ask Allah for protection from shuhh, since in at-Tabari's reading it is He who protects. The next verse, 64:17, calls such giving a loan to Allah.",
            "bn": "কাজে নামালে আয়াতটি সোজা কয়েকটি জিনিস চায়। পুরোটা পারবেন না বলে যে আমল ছেড়ে দিয়েছেন, তার যতটুকু পারেন সেটুকুতে ফিরে আসুন। কুরআন শুনুন এই আশা নিয়ে যে আপনাকে কিছু বলা হবে, আর শোনা তাজা থাকতেই তার উপর আমল করুন। এ সপ্তাহে একবার দান করুন, মুঠো বন্ধ হওয়ার আগেই, শুরু করুন যাঁরা আপনার উপর নির্ভর করেন তাঁদের দিয়ে। আর শুহহ থেকে রক্ষা চান আল্লাহর কাছেই, কারণ তাবারীর ব্যাখ্যায় রক্ষা করেন তিনিই। পরের আয়াত ৬৪:১৭ এমন দানকেই বলে আল্লাহকে দেওয়া ঋণ।"
          }
        ]
      }
    ]
  },
  "64:17": {
    "sections": [
      {
        "h": {
          "en": "From Command to Invitation",
          "bn": "আদেশের পরে আহ্বান"
        },
        "p": [
          {
            "en": "The previous verse closes a run of commands: fear Allah as far as you are able, listen, obey, and spend, for that is better for yourselves; and whoever is guarded from the avarice of his own soul, those are the successful (64:16). As-Sa'di opens his note on 64:17 with the link: then Allah encouraged spending. The order has been given; now comes the reason to want it. The verse makes its case in twelve Arabic words, and the ordinary word for spending is absent from them.",
            "bn": "আগের আয়াতে পরপর কয়েকটি আদেশ: সাধ্যমতো আল্লাহকে ভয় করো, শোনো, আনুগত্য করো, আর খরচ করো, এতে তোমাদেরই কল্যাণ। যে নিজের মনের কৃপণতা থেকে রক্ষা পেল, সে-ই সফল (৬৪:১৬)। সা'দী ৬৪:১৭-এর আলোচনা শুরু করেন এই যোগসূত্র দিয়ে: এরপর আল্লাহ খরচের প্রতি আগ্রহ জাগালেন। আদেশ আগেই দেওয়া হয়ে গেছে। এবার আসছে সেটা মন থেকে চাওয়ার কারণ। আয়াতটি তার কথা বলে আরবিতে মাত্র বারোটি শব্দে। আর মজার ব্যাপার, খরচের জন্য সচরাচর যে শব্দ, সেটি এর মধ্যে একবারও নেই।"
          },
          {
            "en": "The sentence is a condition with two answers. In tuqridu: if you lend. Then two verbs follow, yuda'ifhu, He will multiply it, and yaghfir, He will forgive, both shortened in the jussive as the answer to that if. The surah has just said that wealth and children are a trial (64:15, which has its own article). Here the trial is given a way through. The same wealth that can pull a person away from Allah can be handed to Him, and the verse says what becomes of it when it is.",
            "bn": "বাক্যটি একটি শর্ত, আর তার জবাব দুটি। ইন তুকরিদূ: যদি তোমরা ঋণ দাও। তারপর দুটি ক্রিয়া, ইউদাইফহু, তিনি তা বহুগুণ করবেন, আর ইয়াগফির, তিনি মাফ করবেন। শর্তের জবাব হওয়ায় দুটিই জযম অবস্থায় এসেছে। সূরাটি একটু আগেই বলেছে, ধন-সম্পদ আর সন্তান পরীক্ষা (৬৪:১৫, যার আলাদা প্রবন্ধ আছে)। এখানে সেই পরীক্ষা পার হওয়ার একটা পথ দেখানো হলো। যে সম্পদ মানুষকে আল্লাহ থেকে দূরে টানতে পারে, সেটাই তাঁর হাতে তুলে দেওয়া যায়। আর তুলে দিলে কী হয়, আয়াতটি তা জানিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Lent to the Self-Sufficient",
          "bn": "অমুখাপেক্ষীকে ঋণ দেওয়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the word its range. Qard, he says, is a name for anything given in expectation of a return, and to lend someone is to give him what he will repay. The root means cutting, as in miqrad, shears: aqradtuhu is to cut off a piece of your wealth for another, to be repaid for it. He also cites az-Zajjaj, for whom qard in the language covers a good or a bad turn done to another.",
            "bn": "কুরতুবী শব্দটার পরিধি দেখিয়ে দেন। তাঁর ভাষায় কারদ এমন সব কিছুর নাম, যা বিনিময়ের আশায় দেওয়া হয়। কাউকে কারদ দেওয়া মানে তাকে এমন কিছু দেওয়া, যা সে ফেরত দেবে। মূল ধাতুর অর্থ কাটা, যেমন মিকরাদ মানে কাঁচি। আকরাদতুহু মানে নিজের সম্পদ থেকে এক টুকরো কেটে তাকে দিলাম, যার প্রতিদান পাওয়া যাবে। তিনি যাজ্জাজের মতও আনেন: ভাষায় কারদ মানে কারও প্রতি করা ভালো বা মন্দ আচরণ।"
          },
          {
            "en": "Then al-Qurtubi meets the obvious question. The call for a loan in such verses, he writes, is only a way of putting people at ease and bringing the matter close to them in terms they understand, for Allah is al-Ghani al-Hamid, the Self-Sufficient, the Praised. He likened the believer's giving in this world, for which he hopes reward in the next, to a loan, just as He likened the giving of lives and wealth for Paradise to a sale and a purchase, which is how 9:111 speaks. Nothing in the word implies need in Allah.",
            "bn": "এরপর কুরতুবী স্বাভাবিক প্রশ্নটির জবাব দেন। তিনি লেখেন, এ ধরনের আয়াতে ঋণ চাওয়ার কথাটা কেবল মানুষকে আপন করে নেওয়ার জন্য, তাদের বোঝার ভাষায় বিষয়টা কাছে এনে দেওয়ার জন্য। কারণ আল্লাহ আল-গানি, আল-হামীদ: তিনি অমুখাপেক্ষী, প্রশংসিত। মুমিন দুনিয়ায় যা দেয় আর আখিরাতে তার সওয়াব আশা করে, আল্লাহ সেটাকে ঋণের সঙ্গে তুলনা করেছেন। ঠিক যেমন জান্নাতের বিনিময়ে জান ও মাল দেওয়াকে তুলনা করেছেন কেনাবেচার সঙ্গে, ৯:১১১ আয়াত যেভাবে বলে। শব্দটির ভেতরে আল্লাহর কোনো অভাবের ইঙ্গিত নেই।"
          },
          {
            "en": "Ibn Kathir reads the figure from the giver's side. Whatever you spend, he says, Allah replaces it, and whatever you give in charity, its reward falls on Him; that is why it was given the standing of a loan to Him. At-Tabari, al-Muyassar and as-Sa'di all gloss the verb as spending, and al-Baghawi's entry on this verse repeats its words and adds nothing. The commentators agree, then, that the loan is a figure for giving, and that the borrower is He who lacks nothing.",
            "bn": "ইবন কাসীর উপমাটি দেখেন দাতার দিক থেকে। তিনি বলেন, তোমরা যা কিছু খরচ করো, আল্লাহ তার বদলা দেন। আর যা কিছু সদকা করো, তার প্রতিদান দেওয়ার দায় তাঁর। এ কারণেই একে তাঁকে দেওয়া ঋণের মর্যাদা দেওয়া হয়েছে। তাবারী, মুয়াসসার আর সা'দী তিনজনই ক্রিয়াটির ব্যাখ্যা করেন খরচ দিয়ে। বাগাভী এ আয়াতে শুধু আয়াতের শব্দগুলোই উদ্ধৃত করেন, আর কিছু যোগ করেন না। তাহলে তাফসীরকারেরা সবাই একমত: ঋণ এখানে দানের উপমা, আর ঋণগ্রহীতা সেই সত্তা, যাঁর কোনো কিছুর অভাব নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Destitute Nor Unjust",
          "bn": "নিঃস্বও নন, জালিমও নন"
        },
        "p": [
          {
            "en": "Ibn Kathir supports the figure with a narration he says is established in the Sahih, without giving a number. It is in Sahih Muslim (Hadith 758d), from Abu Hurayra, who reported that the Messenger of Allah ﷺ said: Allah descends to the lowest heaven at half the night, or at the last third of the night, and says: Who will call on Me, that I may answer him, or ask of Me, that I may give him? Then He says: Who will lend to One who is neither destitute nor unjust?",
            "bn": "ইবন কাসীর উপমাটির পক্ষে একটি বর্ণনা আনেন এবং বলেন, এটি সহীহ গ্রন্থে প্রমাণিত। তবে কোনো নম্বর দেন না। বর্ণনাটি সহীহ মুসলিমে আছে (হাদীস ৭৫৮d), আবু হুরায়রা (রাঃ) থেকে। তিনি বলেন, রাসূলুল্লাহ ﷺ বলেছেন: আল্লাহ মধ্যরাতে, অথবা রাতের শেষ তৃতীয়াংশে দুনিয়ার আসমানে নেমে আসেন এবং বলেন: কে আছে আমাকে ডাকবে, আমি তার ডাকে সাড়া দেব? অথবা আমার কাছে চাইবে, আমি তাকে দেব? তারপর তিনি বলেন: কে আছে এমন সত্তাকে ঋণ দেবে, যিনি নিঃস্বও নন, জালিমও নন?"
          },
          {
            "en": "Two things should be said about it. It is a general narration about the night, not a report about why or when 64:17 came down, and no source fetched for this verse gives it an occasion of revelation. And its two words answer the two fears every lender has: that the borrower will be unable to repay, or unwilling to. Allah is neither. Ibn Kathir's reading of the verse is that a loan to Allah cannot.",
            "bn": "এ বর্ণনা নিয়ে দুটি কথা বলা দরকার। প্রথমত, এটি রাত সম্পর্কে একটি সাধারণ হাদীস। ৬৪:১৭ কেন বা কখন নাযিল হয়েছে, সে বিষয়ের বর্ণনা এটি নয়। এ আয়াতের জন্য যেসব সূত্র দেখা হয়েছে, তার কোনোটিই এর শানে নুযূল উল্লেখ করেনি। দ্বিতীয়ত, হাদীসের শব্দ দুটি যেকোনো ঋণদাতার দুই ভয়ের জবাব দেয়। ভয় এই যে, ঋণগ্রহীতা হয়তো শোধ করতে পারবে না, নয়তো শোধ করতে চাইবে না। আল্লাহ এর কোনোটিই নন। ইবন কাসীরের ব্যাখ্যা অনুযায়ী আল্লাহকে দেওয়া ঋণ কখনো মারা যায় না।"
          },
          {
            "en": "Al-Qurtubi sees the same courtesy at work elsewhere. Allah, he writes, alluded to the poor by His own exalted self, which is far above all need, to stir people to charity, just as He alluded to the sick, the hungry and the thirsty by His own self. He points to the narration, recorded by Muslim (Hadith 2569), in which on the Day of Resurrection Allah tells a servant that He was sick and not visited, hungry and not fed, thirsty and given no drink, and explains that it was His servant who was in need. All of this, al-Qurtubi says, honours those spoken of.",
            "bn": "কুরতুবী একই সৌজন্য অন্য জায়গাতেও দেখতে পান। তিনি লেখেন, আল্লাহ দানের প্রতি উৎসাহ দিতে গরিবের কথা বলেছেন নিজের মহান সত্তার উল্লেখ করে, যদিও তিনি সব প্রয়োজনের ঊর্ধ্বে। একইভাবে রোগী, ক্ষুধার্ত আর তৃষ্ণার্তের কথাও বলেছেন নিজের উল্লেখ করে। তিনি সেই হাদীসের দিকে ইঙ্গিত করেন, যা মুসলিম বর্ণনা করেছেন (হাদীস ২৫৬৯)। কিয়ামতের দিন আল্লাহ এক বান্দাকে বলবেন, তিনি অসুস্থ ছিলেন অথচ বান্দা তাঁকে দেখতে যায়নি, ক্ষুধার্ত ছিলেন অথচ খেতে দেয়নি, তৃষ্ণার্ত ছিলেন অথচ পানি দেয়নি। তারপর বুঝিয়ে দেবেন, অভাবে ছিল আসলে তাঁর এক বান্দা। কুরতুবী বলেন, এসবের উদ্দেশ্য যাদের কথা বলা হলো তাদের সম্মান দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Ways of Hearing",
          "bn": "এক ডাক, তিন রকম সাড়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi relays from Ibn al-'Arabi that when people heard the call to lend to Allah, they split into three groups. The passage belongs to his commentary on the parallel call in 2:245 and is carried into his note on this verse. The first group said that Muhammad's Lord is poor and needs us while we are rich, an ignorance Allah answered in 3:181. The second, hearing it, chose stinginess, put love of wealth first, and spent nothing in Allah's way. The third hastened to obey, Abu d-Dahdah among them.",
            "bn": "কুরতুবী ইবনুল আরাবী থেকে বর্ণনা করেন, আল্লাহকে ঋণ দেওয়ার ডাক শুনে মানুষ তিনটি দলে ভাগ হয়ে গিয়েছিল। অংশটি আসলে ২:২৪৫ আয়াতের একই ধরনের ডাকের উপর তাঁর আলোচনা, যা তিনি এ আয়াতের আলোচনাতেও এনেছেন। প্রথম দল বলেছিল, মুহাম্মাদের রব গরিব, আমাদের মুখাপেক্ষী, আর আমরা ধনী। এ মূর্খতার জবাব আল্লাহ দিয়েছেন ৩:১৮১ আয়াতে। দ্বিতীয় দল কথাটা শুনে কৃপণতাকেই বেছে নিল, সম্পদের মায়াকে আগে রাখল, আল্লাহর পথে কিছুই খরচ করল না। তৃতীয় দল দ্রুত সাড়া দিল। আবুদ দাহদাহ (রাঃ) ছিলেন তাঁদের একজন।"
          },
          {
            "en": "Abu d-Dahdah's story comes in two reports that al-Qurtubi gives, one through his own chain to Ibn Mas'ud and one from Zayd ibn Aslam, both tied to 2:245 and neither graded there. It concerns a palm garden he gave away. It is mentioned here only, and nothing in this article rests on it. These lines describe sayings and choices; they license nothing against any living person or community. Every hearer of 64:17 stands in one of his three places, and the second is the easiest to slip into without saying a word.",
            "bn": "আবুদ দাহদাহ (রাঃ)-এর ঘটনা কুরতুবী দুটি বর্ণনায় এনেছেন। একটি তাঁর নিজের সনদে ইবন মাসউদ (রাঃ) পর্যন্ত, অন্যটি যায়দ ইবন আসলাম থেকে। দুটিই ২:২৪৫ আয়াতের সঙ্গে যুক্ত, আর সেখানে কোনোটির মান যাচাই করা হয়নি। ঘটনাটি একটি খেজুর বাগান দান করা নিয়ে। এখানে শুধু তার উল্লেখ রইল, এ প্রবন্ধের কোনো কথা এর উপর দাঁড়িয়ে নেই। এ অংশে কিছু কথা আর কিছু আচরণের বর্ণনা আছে মাত্র। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ থেকে কিছুই বৈধ হয় না। ৬৪:১৭ যে-ই শোনে, সে এই তিনটি জায়গার কোনো একটিতে দাঁড়ায়। আর দ্বিতীয় জায়গাটিতে একটি কথাও না বলে সবচেয়ে সহজে গিয়ে পড়া যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Goodly Begins and Ends",
          "bn": "উত্তম ঋণের সীমানা"
        },
        "p": [
          {
            "en": "The verse calls the loan hasan, goodly, and the commentators do not draw its edges in the same place. Al-Qurtubi relays al-Hasan's view that every goodly loan in the Qur'an is tatawwu', voluntary giving beyond what is obligatory. He then gives a second view, introduced only as 'it is said': the goodly loan is any righteous deed, charity and other things besides, done sincerely and in hope of its reward.",
            "bn": "আয়াতটি ঋণকে বলেছে হাসান, উত্তম। কিন্তু এর সীমা তাফসীরকারেরা এক জায়গায় টানেন না। কুরতুবী আল-হাসানের মত বর্ণনা করেন: কুরআনে যত জায়গায় উত্তম ঋণের কথা আছে, সবই তাতাওউ, অর্থাৎ ফরজের বাইরে স্বেচ্ছায় দেওয়া দান। তারপর তিনি আরেকটি মত আনেন, শুধু 'বলা হয়' কথাটি দিয়ে: উত্তম ঋণ মানে যেকোনো নেক আমল, সদকা হোক বা অন্য কিছু, যদি তা আন্তরিকভাবে সওয়াবের আশায় করা হয়।"
          },
          {
            "en": "The others tie the loan to spending but add conditions. At-Tabari: spending in Allah's way, spending well, and counting on the reward. Al-Muyassar: spending their wealth in Allah's way with sincerity and a willing heart. As-Sa'di is the most exact: every outlay from what is halal, when the servant intends by it the face of Allah and seeks His pleasure, and puts it where it belongs. His three conditions name the source of the money, the intention behind it and the place it goes.",
            "bn": "বাকিরা ঋণকে খরচের সঙ্গেই বাঁধেন, তবে শর্ত জুড়ে দেন। তাবারী বলেন: আল্লাহর পথে খরচ করা, সুন্দরভাবে খরচ করা, আর সওয়াবের হিসাব তাঁর কাছেই রাখা। মুয়াসসার বলে: ইখলাস আর খুশি মনে আল্লাহর পথে নিজের সম্পদ খরচ করা। সবচেয়ে নিখুঁত সংজ্ঞা সা'দীর: হালাল উৎস থেকে করা প্রতিটি খরচ, যদি বান্দা এর দ্বারা আল্লাহর সন্তুষ্টি আর তাঁর চেহারা কামনা করে, এবং খরচটা ঠিক জায়গায় করে। তাঁর তিনটি শর্তে আছে টাকার উৎস, পেছনের নিয়ত, আর টাকা কোথায় যাচ্ছে।"
          },
          {
            "en": "For the single word hasan, al-Qurtubi collects three short glosses. Al-Waqidi: in hope of reward, with a willing heart. 'Amr ibn 'Uthman as-Sadafi: without reminding the recipient of it or hurting him. Sahl ibn 'Abd Allah: without holding that anything is owed back in exchange for it. Sahl's gloss is the most demanding of the three. Whether it rules out the hope of reward that al-Waqidi and at-Tabari mention, or only the feeling of a bargain, the sources do not say, and the question is left open here.",
            "bn": "শুধু হাসান শব্দটির জন্য কুরতুবী তিনটি ছোট ব্যাখ্যা জড়ো করেন। ওয়াকিদী বলেন: সওয়াবের আশায়, খুশি মনে। আমর ইবন উসমান সাদাফী বলেন: যাকে দেওয়া হলো তাকে খোঁটা না দিয়ে, কষ্ট না দিয়ে। সাহল ইবন আবদুল্লাহ বলেন: এর বিনিময়ে কিছু পাওনা হলো, মনে এমন ধারণা না রেখে। তিনটির মধ্যে সাহলের ব্যাখ্যাই সবচেয়ে কঠিন। ওয়াকিদী আর তাবারী যে সওয়াবের আশার কথা বলেন, সাহলের কথা কি সেটাকেও বাদ দেয়, নাকি শুধু লেনদেনের মনোভাবকে? সূত্রগুলো তা বলে না। প্রশ্নটা তাই এখানেও খোলা রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Far More Than Double",
          "bn": "দ্বিগুণের চেয়ে ঢের বেশি"
        },
        "p": [
          {
            "en": "Yuda'ifhu lakum: He will multiply it for you. Some English and Bengali renderings say doubled, but the commentators read the verb far more widely. At-Tabari: your Lord will put in place of one, 700 times, and more than that, as much multiplying as He wills. As-Sa'di: the spending is multiplied tenfold, up to 700 times, up to many multiples. Ibn Kathir points back to the Baqarah verse that promises many multiples (2:245), and the article on 2:245 takes that promise up.",
            "bn": "ইউদাইফহু লাকুম: তিনি তোমাদের জন্য তা বহুগুণ করবেন। কোনো কোনো ইংরেজি ও বাংলা অনুবাদে আছে দ্বিগুণ। কিন্তু তাফসীরকারেরা ক্রিয়াটিকে এর চেয়ে অনেক বড় অর্থে পড়েন। তাবারী বলেন: তোমাদের রব একটির বদলে ৭০০ গুণ দেবেন, তারও বেশি, যত গুণ তিনি চান। সা'দী বলেন: খরচকে দশ গুণ করা হয়, তারপর ৭০০ গুণ পর্যন্ত, তারপর আরও বহু গুণ। ইবন কাসীর ফিরিয়ে নিয়ে যান সূরা বাকারার সেই আয়াতে, যেখানে বহু গুণের প্রতিশ্রুতি আছে (২:২৪৫)। সেই প্রতিশ্রুতির আলোচনা আছে ২:২৪৫ আয়াতের প্রবন্ধে।"
          },
          {
            "en": "The figure 700 recalls the picture in 2:261, a grain that grows seven ears with a hundred grains in each, which has its own article; al-Qurtubi points to that verse when he speaks of the multiplying. Neither number is a ceiling. At-Tabari's 'as He wills' and as-Sa'di's 'many multiples' leave the top open. A loan to people, al-Qurtubi notes, comes back at its own size: one for one, the like of what was lent. The loan to Allah does not come back that way.",
            "bn": "৭০০ সংখ্যাটি মনে করিয়ে দেয় ২:২৬১ আয়াতের ছবি: একটি দানা, তা থেকে সাতটি শীষ, প্রতিটি শীষে একশো দানা। সে আয়াতের আলাদা প্রবন্ধ আছে। বহুগুণ বৃদ্ধির কথা বলতে গিয়ে কুরতুবীও সে আয়াতের দিকে ইঙ্গিত করেন। তবে কোনো সংখ্যাই শেষ সীমা নয়। তাবারীর 'যত গুণ তিনি চান' আর সা'দীর 'আরও বহু গুণ' কথাদুটি উপরের দিকটা খোলা রেখে দেয়। কুরতুবী বলেন, মানুষকে দেওয়া ঋণ ফেরত আসে নিজের মাপেই: একের বদলে এক, যা দেওয়া হয়েছিল ঠিক তার মতো। আল্লাহকে দেওয়া ঋণ সেভাবে ফেরে না।"
          },
          {
            "en": "Wa-yaghfir lakum: and He will forgive you. At-Tabari: He will forgive your sins and pardon you their punishment. Ibn Kathir: He will expiate your bad deeds. As-Sa'di makes the giving itself the cause: because of the spending and the charity, since Allah expiates sins by charities and good deeds, and he cites good deeds do away with misdeeds (11:114, which has its own article). So the loan returns twice over, as reward added and as sin removed.",
            "bn": "ওয়া ইয়াগফির লাকুম: আর তিনি তোমাদের মাফ করবেন। তাবারী বলেন: তিনি তোমাদের গুনাহ মাফ করবেন, তার শাস্তি থেকে রেহাই দেবেন। ইবন কাসীর বলেন: তিনি তোমাদের মন্দ কাজগুলো মুছে দেবেন। সা'দী দানকেই এর কারণ বানান। তাঁর কথায়, খরচ আর সদকার কারণেই মাফ, কারণ আল্লাহ সদকা ও নেক আমল দিয়ে গুনাহ মুছে দেন। প্রমাণে তিনি আনেন, নেক কাজ মন্দ কাজকে দূর করে দেয় (১১:১১৪, যার আলাদা প্রবন্ধ আছে)। তাহলে ঋণটি ফেরে দুইভাবে: সওয়াব যোগ হয়ে, আর গুনাহ বাদ পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Borrower Who Thanks",
          "bn": "ঋণগ্রহীতা নিজেই কৃতজ্ঞ"
        },
        "p": [
          {
            "en": "The verse closes wa-Llahu shakurun halim. On Shakur the commentators agree in substance. Ibn Kathir: He gives much in return for little. As-Sa'di: He accepts a little work from His servants and rewards them for it with much; He thanks whoever bears hardship and heavy burdens for His sake, and whoever leaves something for Allah, Allah gives him better in its place. At-Tabari: He thanks those who spend in His way, by rewarding them well for what they spent in this world.",
            "bn": "আয়াতের শেষ কথা: ওয়াল্লাহু শাকূরুন হালীম। শাকূর নামের ব্যাখ্যায় তাফসীরকারদের মূল কথা এক। ইবন কাসীর বলেন: তিনি অল্পের বদলে অনেক দেন। সা'দী বলেন: বান্দার সামান্য আমলও তিনি কবুল করেন, আর তার বদলে দেন বিপুল প্রতিদান। যে তাঁর জন্য কষ্ট আর ভারী বোঝা বয়, তিনি তার কদর করেন। আর যে আল্লাহর জন্য কিছু ছাড়ে, আল্লাহ তাকে তার চেয়ে উত্তম কিছু দেন। তাবারী বলেন: যারা তাঁর পথে খরচ করে, তিনি তাদের প্রতি কৃতজ্ঞ। দুনিয়ায় তারা যা খরচ করেছে, তার উত্তম প্রতিদান দিয়েই তিনি সে কৃতজ্ঞতা দেখান।"
          },
          {
            "en": "Al-Qurtubi adds the root. In the language, he says, shukr is showing, from the Arabs' phrase dabba shakur, a riding animal that shows more fat on it than the fodder it is given. Set beside this verse, the image fits closely: what is given to Allah comes back visibly larger than what went in. Here He who repays is also He who thanks, and both names are given to the same Lord who called for the loan.",
            "bn": "কুরতুবী শব্দের মূলটা জুড়ে দেন। তিনি বলেন, ভাষায় শুকর মানে প্রকাশ পাওয়া। আরবরা বলে দাব্বাতুন শাকূর, অর্থাৎ এমন বাহন পশু, যাকে যতটা খাবার দেওয়া হয়, তার চেয়ে বেশি চর্বি তার গায়ে ফুটে ওঠে। এ আয়াতের পাশে রাখলে ছবিটা খুব মানিয়ে যায়: আল্লাহকে যা দেওয়া হয়, তা চোখে পড়ার মতো বড় হয়ে ফেরে। এখানে যিনি শোধ করেন, তিনিই আবার কৃতজ্ঞতা জানান। আর যে রব ঋণের ডাক দিলেন, দুটি নামই তাঁর।"
          },
          {
            "en": "On Halim there are two emphases, and both should be named. At-Tabari, al-Muyassar and al-Qurtubi say He does not hasten punishment on those who disobey Him. As-Sa'di adds that He gives respite but does not neglect, and cites 35:45: if Allah were to take people to task for what they earned, He would not leave a creature on its back. Ibn Kathir reads the name as active pardon: He pardons, overlooks, forgives, covers and passes over sins, slips and faults.",
            "bn": "হালীম নামের ব্যাখ্যায় দুটি ঝোঁক আছে, দুটির কথাই বলা দরকার। তাবারী, মুয়াসসার আর কুরতুবী বলেন: যারা তাঁর নাফরমানি করে, তাদের শাস্তি দিতে তিনি তাড়াহুড়া করেন না। সা'দী যোগ করেন, তিনি অবকাশ দেন, কিন্তু ছেড়ে দেন না। প্রমাণে তিনি আনেন ৩৫:৪৫ আয়াত: আল্লাহ যদি মানুষকে তাদের কৃতকর্মের জন্য পাকড়াও করতেন, তবে পৃথিবীর বুকে কোনো প্রাণীকেই ছাড়তেন না। ইবন কাসীর নামটিকে পড়েন সক্রিয় ক্ষমা হিসেবে: তিনি মাফ করেন, উপেক্ষা করেন, ক্ষমা করেন, ঢেকে রাখেন, আর গুনাহ, পদস্খলন ও ভুলত্রুটি এড়িয়ে যান।"
          }
        ]
      },
      {
        "h": {
          "en": "Lending From a Tight Hand",
          "bn": "মুঠো খুলে ঋণ দেওয়া"
        },
        "p": [
          {
            "en": "Read with its neighbours, the verse is aimed at a particular weakness. 64:15 has named wealth as a trial, and 64:16 has named the avarice of one's own soul. 64:17 does not argue with that avarice; it changes the account. The money is not leaving, it is being lent, and the borrower is neither destitute nor unjust. The next verse, 64:18, closes the surah by naming Him Knower of the unseen and the witnessed, so the intention behind each gift is known as surely as the gift itself.",
            "bn": "পাশের আয়াতগুলোর সঙ্গে মিলিয়ে পড়লে বোঝা যায়, আয়াতটি একটি নির্দিষ্ট দুর্বলতার দিকে তাক করা। ৬৪:১৫ সম্পদকে পরীক্ষা বলেছে, আর ৬৪:১৬ বলেছে মনের কৃপণতার কথা। ৬৪:১৭ সেই কৃপণতার সঙ্গে তর্কে যায় না, বরং হিসাবটাই বদলে দেয়। টাকা চলে যাচ্ছে না, ঋণ হিসেবে যাচ্ছে। আর ঋণগ্রহীতা নিঃস্বও নন, জালিমও নন। পরের আয়াত ৬৪:১৮ সূরাটি শেষ করে তাঁকে অদৃশ্য ও দৃশ্যের জ্ঞাতা বলে। তাই প্রতিটি দানের পেছনের নিয়তও তিনি ঠিক ততটাই জানেন, যতটা জানেন দানটিকে।"
          },
          {
            "en": "In practice, the conditions the commentators set are enough to live by: give from what is lawful, for His face and not for notice, without reminding anyone afterwards, and put it where it is needed. The same goodly loan to Allah is named in 2:245, 57:18 and 73:20, each with its own article, and in 57:11. This verse removes the lender's usual worry and adds forgiveness.",
            "bn": "বাস্তব জীবনে তাফসীরকারদের দেওয়া শর্তগুলোই চলার জন্য যথেষ্ট। হালাল থেকে দিন, আল্লাহর সন্তুষ্টির জন্য দিন, লোক দেখানোর জন্য নয়। দেওয়ার পরে কাউকে খোঁটা দেবেন না। আর দিন সেখানে, যেখানে সত্যিই প্রয়োজন। আল্লাহকে দেওয়া একই উত্তম ঋণের কথা আছে ২:২৪৫, ৫৭:১৮ ও ৭৩:২০ আয়াতে, প্রতিটির আলাদা প্রবন্ধ আছে। কথাটি ৫৭:১১ আয়াতেও আছে। ঋণদাতার চিরচেনা দুশ্চিন্তা এ আয়াত দূর করে দেয়, তার উপর যোগ করে মাগফিরাত।"
          }
        ]
      }
    ]
  }
});
