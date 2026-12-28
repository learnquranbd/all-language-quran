/**
 * Tadabbur long-form articles — surah 25.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "25:1": {
    "sections": [
      {
        "h": {
          "en": "Praise at the Surah's Door",
          "bn": "সূরার দুয়ারে প্রশংসা"
        },
        "p": [
          {
            "en": "Surat al-Furqan is wholly Makkan in the view of the majority, al-Qurtubi reports. Ibn 'Abbas (RA) and Qatada excepted three verses revealed in Madinah, 25:68 to 25:70; ad-Dahhak held the reverse, that the surah is Madinan with Makkan verses inside it. Al-Qurtubi then names its purpose: to show where the greatness of the Qur'an lies, to record the disbelievers' attacks on prophethood, and to answer what they said.",
            "bn": "অধিকাংশ আলেমের মতে সূরা আল-ফুরকান পুরোটাই মক্কী, কুরতুবী এ কথা জানান। ইবন আব্বাস (রাঃ) ও কাতাদা এর তিনটি আয়াতকে আলাদা করেছেন, যেগুলো মদীনায় নাযিল হয়েছে: ২৫:৬৮ থেকে ২৫:৭০। দাহহাকের মত ঠিক উল্টো: সূরাটি মাদানী, তবে ভেতরে কিছু মক্কী আয়াত আছে। এরপর কুরতুবী সূরার লক্ষ্যও বলে দেন। কুরআনের মহত্ত্ব কোথায়, তা দেখানো। নবুওয়াতের বিরুদ্ধে কাফিরদের আক্রমণগুলো তুলে ধরা। আর তাদের কথার জবাব দেওয়া।"
          },
          {
            "en": "One attack he names outright: that Muhammad ﷺ invented the Qur'an and that it is not from Allah. The surah quotes it at 25:4, where it is treated. Yet before any objection is voiced, the surah has already replied with praise. Ibn Kathir reads the opening as Allah praising Himself for what He sent down upon His noble Messenger, and sets it beside the start of al-Kahf: praise be to Allah, who sent down the Book upon His servant (18:1).",
            "bn": "সেই আক্রমণগুলোর একটির নাম তিনি সরাসরি বলেন: কুরআন মুহাম্মাদ ﷺ নিজে বানিয়েছেন, এটি আল্লাহর কাছ থেকে আসেনি। সূরাটি এ অভিযোগ উদ্ধৃত করে ২৫:৪ আয়াতে, আর তার আলোচনা সেখানেই হয়েছে। কিন্তু কোনো আপত্তি মুখে আসার আগেই সূরা প্রশংসা দিয়ে জবাব দিয়ে রেখেছে। ইবন কাসীরের পাঠে শুরুটা এমন: আল্লাহ তাঁর সম্মানিত রাসূলের উপর যা নাযিল করেছেন, তার জন্য নিজেই নিজের প্রশংসা করছেন। পাশে তিনি রাখেন সূরা কাহফের সূচনা: সব প্রশংসা আল্লাহর, যিনি তাঁর বান্দার উপর কিতাব নাযিল করেছেন (১৮:১)।"
          }
        ]
      },
      {
        "h": {
          "en": "Tabaraka, Weighed by the Linguists",
          "bn": "তাবারাকা শব্দের ওজন"
        },
        "p": [
          {
            "en": "Tabaraka is the surah's first word, and the commentators define it differently. At-Tabari calls it a tafa'ul form from baraka, blessing, giving a chain to Ibn 'Abbas (RA), who said exactly that, and likens it to a speaker saying taqaddasa rabbuna, holy is our Lord. On his reading the sentence runs: blessed is He who sent down the separation between truth and falsehood upon His servant Muhammad ﷺ.",
            "bn": "তাবারাকা সূরার প্রথম শব্দ, আর তাফসীরকারেরা একে একইভাবে ব্যাখ্যা করেন না। তাবারী বলেন, এটি বারাকাহ অর্থাৎ বরকত থেকে তাফাউল রূপ। এ ব্যাখ্যার পক্ষে তিনি সনদসহ ইবন আব্বাস (রাঃ)-এর কথা আনেন, যিনি হুবহু এ কথাই বলেছেন। সঙ্গে একটা তুলনাও দেন: এ যেন কেউ বলছে তাকাদ্দাসা রাব্বুনা, পবিত্র আমাদের রব। তাঁর পাঠে প্রথম বাক্যের অর্থ দাঁড়ায়: বরকতময় তিনি, যিনি সত্য ও মিথ্যার মাঝে পার্থক্যকারীকে নাযিল করেছেন তাঁর বান্দা মুহাম্মাদ ﷺ-এর উপর।"
          },
          {
            "en": "Al-Qurtubi opens with the words 'its meaning is disputed' and sets the views side by side. Al-Farra' held that tabaraka and taqaddasa are the same in Arabic, both expressing greatness. Az-Zajjaj said it is tafa'ul from baraka, which means abundance in everything good. Others said it means He is exalted; or that His giving is exalted, having increased and multiplied; or that His favour has lasted and stood firm.",
            "bn": "কুরতুবী শুরুই করেন এ কথা বলে যে শব্দটির অর্থ নিয়ে মতভেদ আছে, তারপর মতগুলো পাশাপাশি সাজান। ফাররার মতে আরবিতে তাবারাকা আর তাকাদ্দাসা একই, দুটোই মহত্ত্ব বোঝায়। যাজ্জাজ বলেন, এটি বারাকাহ থেকে তাফাউল, আর বারাকাহ মানে যেকোনো কল্যাণকর জিনিসের প্রাচুর্য। অন্যরা বলেছেন, এর অর্থ তিনি সমুন্নত। কেউ বলেছেন, তাঁর দান সমুন্নত, অর্থাৎ বেড়েছে, বহুগুণ হয়েছে। আবার কারও মতে, তাঁর অনুগ্রহ স্থায়ী হয়েছে, অটল হয়ে আছে।"
          },
          {
            "en": "An-Nahhas, as al-Qurtubi reports him, judged the last the soundest in language and derivation: it comes from baraka ash-shay', said of a thing that stays fixed, as in baraka al-jamal, the camel kneeling down, or birds settling on water. He called the first view confused, since taqdis comes from purity and has nothing to do with this root. So a difference stands: at-Tabari sets tabaraka beside taqaddasa as a like expression, while an-Nahhas rejects treating them as the same in meaning.",
            "bn": "কুরতুবীর বর্ণনায় নাহহাস এগুলোর মধ্যে শেষ মতটিকেই ভাষা ও শব্দমূলের বিচারে সবচেয়ে উপযুক্ত বলেছেন। এর উৎস বারাকাশ শাই, যা বলা হয় কোনো জিনিস স্থির হয়ে থাকলে। এখান থেকেই বারাকাল জামাল, মানে উট হাঁটু গেড়ে বসে পড়ল। পাখির পানির উপর থিতু হওয়াও এই অর্থে বলা হয়। প্রথম মতটিকে তিনি গুলিয়ে ফেলা কথা বলেছেন, কারণ তাকদীস এসেছে পবিত্রতা থেকে, এই শব্দমূলের সঙ্গে তার কোনো সম্পর্ক নেই। তাই এখানে একটা মতভেদ থেকে যায়। তাবারী তাবারাকাকে তাকাদ্দাসার মতো একটি প্রয়োগ হিসেবে পাশে রাখেন, আর নাহহাস দুটোকে একই অর্থের বলা প্রত্যাখ্যান করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Blessing That Settles and Stays",
          "bn": "যে বরকত থিতু হয়ে থাকে"
        },
        "p": [
          {
            "en": "Ibn Kathir's definition lands near an-Nahhas's choice: tafa'ul from blessing that is settled, lasting and firm. Al-Baghawi reports from Ibn 'Abbas (RA) that it means He brought every blessing, citing in support the words of al-Hasan: the coming of blessing is from Him. Ad-Dahhak, in al-Baghawi's report, said it means He is magnified. Ma'arif al-Qur'an gives Ibn 'Abbas's explanation that all blessings come from Allah alone.",
            "bn": "ইবন কাসীরের সংজ্ঞা নাহহাসের পছন্দের কাছাকাছি গিয়ে পড়ে। তাঁর মতে তাবারাকা এমন বরকত থেকে তাফাউল, যা থিতু, স্থায়ী ও অটল। বাগাভী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, এর অর্থ তিনি সব বরকত নিয়ে এসেছেন। এর সমর্থনে তিনি হাসানের কথা আনেন: বরকত আসে তাঁরই কাছ থেকে। বাগাভীর বর্ণনায় দাহহাক বলেছেন, এর অর্থ তিনি মহিমান্বিত। মাআরিফুল কুরআনে আছে ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা: সমস্ত বরকত কেবল আল্লাহর কাছ থেকেই আসে।"
          },
          {
            "en": "The Muyassar folds three meanings into one line: great are Allah's blessings, many are His good gifts, complete are His attributes. As-Sa'di uses the same three, then ties the word to the rest of the verse: among the greatest of His gifts is that He sent down this Qur'an. Is there anything above this favour and grace, he asks, and he answers with the verse's own word: blessed is He, of whose goodness this is only a part.",
            "bn": "মুয়াসসার তিনটি অর্থ একই বাক্যে ধরে রাখে: আল্লাহর বরকত মহান, তাঁর কল্যাণ অঢেল, তাঁর গুণাবলি পূর্ণ। সা'দীও এই তিনটি অর্থ নেন, তারপর শব্দটিকে আয়াতের বাকি অংশের সঙ্গে জুড়ে দেন। তিনি বলেন, তাঁর সবচেয়ে বড় কল্যাণগুলোর একটি হলো এই কুরআন নাযিল করা। এরপর প্রশ্ন রাখেন: এই নিয়ামত আর এই অনুগ্রহের উপরে আর কিছু আছে কি? জবাবও দেন আয়াতের নিজের শব্দেই: বরকতময় তিনি, এ তো তাঁর দয়ার একটি অংশমাত্র।"
          },
          {
            "en": "Al-Qurtubi adds a point of usage from ath-Tha'labi: one says tabaraka Allah, but one does not say mutabarik or mubarak of Him, because His names and attributes stop where the texts have reached. Al-Qurtubi then answers in his own voice: some scholars listed al-Mubarak among the Beautiful Names, as he did in his own book. If there is agreement that it is not said, he defers to that consensus; if there is disagreement, many names were disputed in the counting.",
            "bn": "কুরতুবী সা'লাবী থেকে শব্দ প্রয়োগের একটা কথা আনেন। বলা হয় তাবারাকাল্লাহ, কিন্তু তাঁর ক্ষেত্রে মুতাবারিক বা মুবারক বলা হয় না। কারণ তাঁর নাম ও গুণাবলির বেলায় থামতে হয় সেখানেই, যতদূর নস পৌঁছেছে। এরপর কুরতুবী নিজের কথা বলেন। কিছু আলেম আল-মুবারককে আসমাউল হুসনার মধ্যে গণ্য করেছেন, আর তিনি নিজেও আসমাউল হুসনা নিয়ে লেখা নিজের কিতাবে এটি উল্লেখ করেছেন। যদি এ নাম না বলার ব্যাপারে ঐকমত্য থাকে, তবে তিনি সেই ইজমা মেনে নেন। আর যদি মতভেদ থাকে, তবে গণনার বেলায় বহু নাম নিয়েই মতভেদ হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Doubled Letter in Nazzala",
          "bn": "নাযযালা: বারবার নাযিল"
        },
        "p": [
          {
            "en": "The verb is nazzala, not anzala. Ibn Kathir calls it a form of repetition and abundance, and points to 4:136, where both forms stand in one verse: the Book that He nazzala upon His Messenger, and the Book that He anzala before. The earlier scriptures, he explains, came down all at once. The Qur'an came down in portions, divided and set out: verses after verses, rulings after rulings, surahs after surahs.",
            "bn": "ক্রিয়াটি নাযযালা, আনযালা নয়। ইবন কাসীর বলেন, এ রূপে আছে বারবার আর বেশি পরিমাণে হওয়ার অর্থ। প্রমাণ হিসেবে তিনি ৪:১৩৬ আয়াত দেখান, যেখানে একই আয়াতে দুটো রূপ পাশাপাশি এসেছে: যে কিতাব তিনি তাঁর রাসূলের উপর নাযযালা করেছেন, আর যে কিতাব তিনি আগে আনযালা করেছেন। তাঁর ব্যাখ্যায়, আগের কিতাবগুলো নাযিল হয়েছিল একবারে। কুরআন নাযিল হয়েছে ভাগে ভাগে, আলাদা আলাদা করে, খুলে খুলে। আয়াতের পর আয়াত, বিধানের পর বিধান, সূরার পর সূরা।"
          },
          {
            "en": "He calls this the stronger and more eloquent way, and a sign of greater care for its recipient, pointing ahead to 25:32 and 25:33, where the disbelievers ask why it was not sent down all at once and are told: so that We may make your heart firm by it. At-Tabari's paraphrase keeps the same picture inside this verse: He sent down the fasl, the separating of truth from falsehood, fasl after fasl and surah after surah.",
            "bn": "তিনি বলেন, এ পদ্ধতি বেশি শক্তিশালী, বেশি অলংকারপূর্ণ। আর যাঁর উপর নাযিল হচ্ছে, তাঁর প্রতি বেশি যত্নের নিদর্শন। প্রমাণের জন্য তিনি এ সূরারই সামনের দিকে ২৫:৩২ ও ২৫:৩৩ আয়াতে যান। সেখানে কাফিররা জানতে চায়, পুরো কুরআন একবারে নাযিল হলো না কেন। জবাব আসে: এভাবেই, যাতে এর দ্বারা আমি আপনার অন্তর মজবুত করি। তাবারীর ব্যাখ্যাতেও এই আয়াতের ভেতরে একই ছবি। তিনি নাযিল করেছেন ফাসল, অর্থাৎ সত্য ও মিথ্যার মাঝে মীমাংসা, একের পর এক ফাসল, এক সূরার পর আরেক সূরা।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Name Is Furqan",
          "bn": "নামটি কেন ফুরকান"
        },
        "p": [
          {
            "en": "Al-Furqan here is the Qur'an, al-Qurtubi says; it is also said to be a name for every revealed book, as in the verse: and We gave Musa (AS) and Harun (AS) the Furqan (21:48). He gives two reasons for the name. One is that it separates truth from falsehood, and the believer from the disbeliever. The other, which he relays from an-Naqqash, is that it contains the explanation of what has been laid down as law, the lawful and the forbidden.",
            "bn": "কুরতুবী বলেন, এখানে আল-ফুরকান মানে কুরআন। আবার বলা হয়, নাযিল হওয়া প্রতিটি কিতাবেরই নাম ফুরকান, যেমন আয়াতে আছে: আমি মূসা (আঃ) ও হারূন (আঃ)-কে ফুরকান দিয়েছিলাম (২১:৪৮)। নামটির দুটি কারণ তিনি দেখান। একটি হলো, এ কিতাব সত্যকে মিথ্যা থেকে আর মুমিনকে কাফির থেকে আলাদা করে। দ্বিতীয় কারণটি তিনি নাক্কাশ থেকে আনেন: এতে আছে শরীয়তের বিধানের বিবরণ, কী হালাল আর কী হারাম।"
          },
          {
            "en": "Others widen the list. Ibn Kathir, right after describing the gradual revelation, says: for this reason He named it here al-Furqan, because it separates truth from falsehood, guidance from misguidance, error from right conduct, and the lawful from the forbidden. As-Sa'di adds that it separates the people of felicity from the people of wretchedness. Ma'arif al-Qur'an says it distinguishes right from wrong by its very nature, and the right people from the wrong ones through miracles.",
            "bn": "অন্যরা তালিকাটা আরও বড় করেন। ধাপে ধাপে নাযিলের কথা বলার ঠিক পরেই ইবন কাসীর বলেন: এ কারণেই এখানে তিনি এর নাম রেখেছেন আল-ফুরকান। কারণ এ কিতাব সত্য আর মিথ্যা, হেদায়াত আর গোমরাহি, বিপথ আর সুপথ, হালাল আর হারামের মাঝে পার্থক্য গড়ে দেয়। সা'দী যোগ করেন, এটি সৌভাগ্যবান মানুষকে হতভাগ্য মানুষ থেকেও আলাদা করে। মাআরিফুল কুরআন বলে, স্বভাবগতভাবেই এ কিতাব ঠিক ও ভুল আলাদা করে। আর মুজিযার মাধ্যমে সত্যপন্থী মানুষকে ভুলপথের মানুষ থেকে আলাদা করে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Named Servant at the Revelation",
          "bn": "নাযিলের মুহূর্তে বান্দা নামে"
        },
        "p": [
          {
            "en": "'Ala 'abdihi, upon His servant. Ibn Kathir calls this a description of praise and commendation, because Allah attaches him to his servanthood. He names the settings where the same word appears: the noblest of his states, the Night Journey (17:1), already treated in its place; his standing to call people to Allah, when the servant of Allah stood calling upon Him (72:19); and here, at the sending down of the Book and the angel's descent to him.",
            "bn": "আলা আবদিহি, তাঁর বান্দার উপর। ইবন কাসীর বলেন, এটি প্রশংসা ও গুণগানের বিশেষণ, কারণ আল্লাহ তাঁকে যুক্ত করছেন তাঁর বান্দা হওয়ার পরিচয়ের সঙ্গে। একই শব্দ কোথায় কোথায় এসেছে, তিনি তা দেখান। তাঁর জীবনের সবচেয়ে মর্যাদার মুহূর্ত ইসরার রাতে (১৭:১), যার আলোচনা সেখানেই হয়েছে। আল্লাহর দিকে দাওয়াতের অবস্থানে: যখন আল্লাহর বান্দা তাঁকে ডাকতে দাঁড়ালেন (৭২:১৯)। আর এখানে, কিতাব নাযিল ও ফেরেশতার অবতরণের মুহূর্তে।"
          },
          {
            "en": "As-Sa'di adds why the title fits: the servant is Muhammad ﷺ, who completed the ranks of servanthood and surpassed all the messengers. At-Tabari, al-Baghawi and the Muyassar likewise name the servant as Muhammad ﷺ. Al-Qurtubi records one variant reading, from 'Abdullah ibn az-Zubayr: 'ala 'ibadihi, upon His servants, in the plural. He reports it without discussion and passes on, and none of the other commentators fetched here mentions it.",
            "bn": "উপাধিটা কেন মানানসই, সা'দী তা যোগ করেন। এই বান্দা মুহাম্মাদ ﷺ, যিনি বান্দা হওয়ার সব স্তর পূর্ণ করেছেন আর সব রাসূলকে ছাড়িয়ে গেছেন। তাবারী, বাগাভী আর মুয়াসসারও বান্দা বলতে মুহাম্মাদ ﷺ-কেই বোঝান। কুরতুবী একটি ভিন্ন কিরাআত উল্লেখ করেন আবদুল্লাহ ইবন যুবাইর থেকে: আলা ইবাদিহি, অর্থাৎ তাঁর বান্দাদের উপর, বহুবচনে। তিনি কোনো আলোচনা ছাড়াই কথাটি জানিয়ে সামনে এগিয়ে যান। এখানে আনা অন্য কোনো তাফসীরকার এর উল্লেখ করেননি।"
          },
          {
            "en": "Then, who is the warner? Al-Qurtubi says the hidden subject of li-yakuna points back to 'abdihi, which is preferable because it is nearer, though it may also point back to al-Furqan. Al-Baghawi reports both without choosing: it is said the warner is the Qur'an, and it is said Muhammad ﷺ. As-Sa'di reads a third way: the very sending down of the Furqan upon His servant is what becomes a warner. At-Tabari and the Muyassar make the Messenger ﷺ the warner.",
            "bn": "তাহলে সতর্ককারী কে? কুরতুবী বলেন, লিয়াকূনা ক্রিয়ার কর্তা উহ্য, আর তা ফিরে যায় আবদিহি শব্দের দিকে। এটিই উত্তম, কারণ শব্দটি কাছে। তবে আল-ফুরকানের দিকে ফেরাও সম্ভব। বাগাভী কোনোটিকে বেছে না নিয়ে দুটোই জানান: বলা হয়, সতর্ককারী কুরআন। আবার বলা হয়, মুহাম্মাদ ﷺ। সা'দী পড়েন তৃতীয়ভাবে। তাঁর মতে বান্দার উপর ফুরকান নাযিলের এই ঘটনাটিই সতর্ককারী হয়। তাবারী ও মুয়াসসার সতর্ককারী বলতে রাসূল ﷺ-কে বোঝান।"
          }
        ]
      },
      {
        "h": {
          "en": "As Far as the Warning Reaches",
          "bn": "সতর্কবাণী যতদূর পৌঁছায়"
        },
        "p": [
          {
            "en": "Al-'alamin here means humankind and jinn, al-Qurtubi says, because the Prophet ﷺ was a messenger and a warner to both, and he is the Seal of the Prophets. No one else had a universal message except Nuh (AS), whose message covered all humankind after the flood, since creation began again with him. At-Tabari, al-Baghawi and the Muyassar also say jinn and humans. Ma'arif al-Qur'an extends the reach through time as well: every age, not a single community or period.",
            "bn": "কুরতুবী বলেন, আল-আলামীন অর্থাৎ বিশ্বজগৎ বলতে এখানে মানুষ ও জিন। কারণ নবী ﷺ দুই জাতিরই রাসূল ও সতর্ককারী, আর তিনি খাতামুন নাবিয়্যীন। নূহ (আঃ) ছাড়া আর কারও রিসালাত এমন সর্বজনীন ছিল না। প্লাবনের পর তাঁর রিসালাত গোটা মানবজাতিকে ঘিরে ছিল, কারণ সৃষ্টির নতুন শুরু হয়েছিল তাঁকে দিয়েই। তাবারী, বাগাভী ও মুয়াসসারও জিন ও মানুষের কথাই বলেন। মাআরিফুল কুরআন এই বিস্তারকে সময়ের উপর দিয়েও টেনে নেয়। এ নবুওয়াত সব যুগের জন্য, শুধু একটি জাতি বা একটি কালের জন্য নয়।"
          },
          {
            "en": "At-Tabari records Ibn Zayd on the verse: the Prophet is the warner. He recited 35:24, there is no community but a warner has passed among it, and 26:208, We destroyed no town but it had warners, explaining that the warners are the messengers. He named Dhul-Qarnayn as a warner who reached from east to west, though he had heard no one establish that he was a prophet. Then he recited 6:19, that I may warn you by it and whomever it reaches: whoever the Qur'an reaches, the Messenger of Allah ﷺ is his warner.",
            "bn": "তাবারী এ আয়াতে ইবন যায়দের কথা উল্লেখ করেন: নবীই সতর্ককারী। ইবন যায়দ তিলাওয়াত করেন: এমন কোনো উম্মত নেই, যার মধ্যে কোনো সতর্ককারী আসেনি (৩৫:২৪)। আরও পড়েন: আমি এমন কোনো জনপদ ধ্বংস করিনি, যার জন্য সতর্ককারী ছিল না (২৬:২০৮)। তাঁর ব্যাখ্যায় এই সতর্ককারীরা হলেন রাসূলগণ। তিনি যুলকারনাইনের নাম করেন, যিনি পূর্ব থেকে পশ্চিম পর্যন্ত পৌঁছানো এক সতর্ককারী ছিলেন। সঙ্গে বলেন, তিনি নবী ছিলেন, এমন কথা প্রমাণ করতে তিনি কাউকে শোনেননি। এরপর পড়েন: যাতে এর দ্বারা আমি তোমাদের সতর্ক করি এবং যার কাছে এটি পৌঁছায় তাকেও (৬:১৯)। অর্থাৎ সৃষ্টির মধ্যে যার কাছেই কুরআন পৌঁছায়, আল্লাহর রাসূল ﷺ তার সতর্ককারী।"
          },
          {
            "en": "Al-Qurtubi defines the nadhir as one who warns of ruin, and relays al-Jawhari that the word also names the warning itself. At-Tabari says he warns them of Allah's punishment if they do not affirm His oneness, make their worship sincere for Him, and cast off every god and idol besides Him. As-Sa'di gives the warning a second face: it shows people where His pleasure lies, as distinct from His anger, and whoever accepts it and acts on it is among the saved in this world and the next.",
            "bn": "কুরতুবীর সংজ্ঞায় নাযীর তিনি, যিনি ধ্বংস সম্পর্কে সাবধান করেন। জাওহারী থেকে তিনি আরও আনেন যে শব্দটি সতর্কবাণীকেও বোঝায়। তাবারী বলেন, তিনি তাদের আল্লাহর শাস্তির ভয় দেখান, যদি তারা তাঁর একত্ব না মানে, ইবাদত তাঁর জন্য খাঁটি না করে, আর তাঁকে ছাড়া সব ইলাহ ও মূর্তি ছুঁড়ে না ফেলে। সা'দী সতর্কবাণীর আরেকটি দিক দেখান। এটি মানুষকে দেখিয়ে দেয় আল্লাহর সন্তুষ্টি কোথায়, আর অসন্তুষ্টি কোথায়। তাঁর ভাষায়, যে এই সতর্কবাণী কবুল করে তার উপর আমল করে, সে দুনিয়া ও আখিরাতে মুক্তিপ্রাপ্তদের একজন।"
          }
        ]
      },
      {
        "h": {
          "en": "To Every Red and Black",
          "bn": "প্রত্যেক লাল ও কালোর কাছে"
        },
        "p": [
          {
            "en": "Ibn Kathir supports the scope with two sayings of the Prophet ﷺ, without naming a collection: that he was sent to the red and the black, and the hadith of five things given to no prophet before him. Muslim records that hadith in his Sahih (521) from Jabir ibn 'Abdullah (RA). One of the five is the very point of this verse: every earlier prophet was sent to his own people only, and he was sent to every red and black. The full wording is in the reflection on 72:13.",
            "bn": "ইবন কাসীর এই বিস্তারের পক্ষে নবী ﷺ-এর দুটি কথা আনেন, কোনো গ্রন্থের নাম না করে: তিনি লাল ও কালোর কাছে প্রেরিত, আর পাঁচটি জিনিসের হাদীস, যা তাঁর আগে কোনো নবীকে দেওয়া হয়নি। ইমাম মুসলিম তাঁর সহীহ গ্রন্থে (৫২১) জাবির ইবন আবদুল্লাহ (রাঃ) থেকে হাদীসটি বর্ণনা করেছেন। পাঁচটির একটি এ আয়াতেরই কথা: আগের প্রত্যেক নবীকে পাঠানো হতো শুধু তাঁর নিজের জাতির কাছে, আর তাঁকে পাঠানো হয়েছে প্রত্যেক লাল ও কালোর কাছে। পুরো ভাষ্য আছে ৭২:১৩ আয়াতের আলোচনায়।"
          },
          {
            "en": "The other four are gifts of another kind: spoils made lawful, the earth made a place of prayer and a means of purification, help through awe at a month's distance, and intercession. Al-Bukhari records the hadith from Jabir (RA) too (335), and 34:28 quotes his version in full. These are general narrations on the reach of the mission, not reports attached to this verse, and no commentator read here gives a hadith or an occasion of revelation as its cause.",
            "bn": "বাকি চারটি অন্য ধরনের দান: গনীমত হালাল হওয়া, জমিন সিজদার স্থান ও পবিত্রতা অর্জনের উপায় হওয়া, এক মাসের পথের দূরত্ব থেকে ভীতি দিয়ে সাহায্য, আর শাফাআত। ইমাম বুখারীও জাবির (রাঃ) থেকে হাদীসটি বর্ণনা করেছেন (৩৩৫), আর ৩৪:২৮ আয়াতের প্রবন্ধে তাঁর বর্ণনাটি পুরো উদ্ধৃত হয়েছে। এগুলো রিসালাতের বিস্তার নিয়ে সাধারণ বর্ণনা, এ আয়াতের সঙ্গে যুক্ত নয়। এখানে পড়া কোনো তাফসীরকার এমন কোনো হাদীস বা শানে নুযূল দেননি, যাকে এ আয়াত নাযিলের কারণ বলা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sender Owns the Worlds",
          "bn": "পাঠিয়েছেন জগতের মালিক"
        },
        "p": [
          {
            "en": "The next verse names the Sender: He to whom belongs the dominion of the heavens and the earth, who has taken no son and has no partner in the dominion (25:2). Ibn Kathir draws the link through 7:158, where the Messenger ﷺ declares himself Allah's messenger to all mankind. He who sent me, Ibn Kathir paraphrases, owns the heavens and the earth, says to a thing Be and it is, and gives life and gives death.",
            "bn": "যিনি পাঠিয়েছেন, পরের আয়াত তাঁর পরিচয় দেয়: আসমান ও জমিনের রাজত্ব যাঁর, যিনি কোনো সন্তান গ্রহণ করেননি, রাজত্বে যাঁর কোনো শরীক নেই (২৫:২)। ইবন কাসীর ৭:১৫৮ আয়াতের মাধ্যমে এ যোগসূত্র দেখান। সেখানে রাসূল ﷺ সব মানুষকে বলেন, তিনি তাদের সবার কাছে আল্লাহর রাসূল। ইবন কাসীরের ব্যাখ্যায় কথাটা এমন: যিনি আমাকে পাঠিয়েছেন, তিনি আসমান ও জমিনের মালিক। তিনি কোনো কিছুকে বলেন হও, আর তা হয়ে যায়। তিনিই জীবন দেন, তিনিই মৃত্যু দেন।"
          },
          {
            "en": "This verse describes a Book that separates truth from falsehood and a warning entrusted to one Messenger ﷺ. It licenses nothing against any living person or community, and gives no one leave to make himself a warner over others by force or contempt. As-Sa'di's reading keeps the tone: the warning exists so that whoever accepts it is saved. What the verse leaves its reader is a narrower question. The Criterion was sent to the worlds, and I am in them. What has it yet separated in my own life?",
            "bn": "এ আয়াত বর্ণনা করে এমন এক কিতাব, যা সত্যকে মিথ্যা থেকে আলাদা করে, আর এমন এক সতর্কবাণী, যার দায়িত্ব দেওয়া হয়েছিল একজন রাসূল ﷺ-কে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। জোর খাটিয়ে বা তুচ্ছ করে অন্যদের উপর নিজেকে সতর্ককারী বানানোর অনুমতিও কাউকে দেয় না। সা'দীর পাঠ সুরটা ঠিক রাখে: সতর্কবাণী আছে, যাতে যে তা কবুল করে সে মুক্তি পায়। পাঠকের জন্য আয়াতটি রেখে যায় আরও কাছের একটি প্রশ্ন। ফুরকান পাঠানো হয়েছে সব জগতের জন্য, আর আমিও তার মধ্যে আছি। আমার নিজের জীবনে এটি এখন পর্যন্ত কী আলাদা করেছে?"
          }
        ]
      }
    ]
  },
  "25:2": {
    "sections": [
      {
        "h": {
          "en": "The One the Blessing Names",
          "bn": "বরকতের প্রশংসা যাঁর"
        },
        "p": [
          {
            "en": "The surah opened with Tabaraka, praise for the One who sent down the Criterion upon His servant (25:1). This verse does not begin a new sentence. It begins with alladhi, the One who, and at-Tabari reads it as a second description of that same One. Both words stand in the nominative, he explains: the first because Tabaraka is said of it, the second as an attribute of the first. The verse is therefore the content of the blessing. The One praised for the Book is the One to whom the heavens and the earth belong.",
            "bn": "সূরার শুরু তাবারাকা দিয়ে, তাঁর প্রশংসায় যিনি নিজের বান্দার উপর ফুরকান নাযিল করেছেন (২৫:১)। এ আয়াত নতুন বাক্য শুরু করে না। এর প্রথম শব্দ আল্লাযী, অর্থাৎ যিনি। তাবারী একে পড়েন সেই একই সত্তার দ্বিতীয় বিশেষণ হিসেবে। তাঁর ব্যাখ্যায় দুটি শব্দই কর্তৃকারকে আছে। প্রথমটি, কারণ তাবারাকা তার সম্পর্কেই বলা হয়েছে। দ্বিতীয়টি, কারণ সেটি প্রথমটিরই গুণ। তাই এ আয়াত আসলে সেই বরকতের বিবরণ। কিতাব নাযিলের জন্য যাঁর প্রশংসা, আসমান ও যমীন তাঁরই।"
          },
          {
            "en": "Four statements follow, each joined to the last by and: He owns the dominion of the heavens and the earth; He has not taken a son; He has no partner in the dominion; He created every thing and measured it out. Al-Qurtubi's gloss on the first clause is short: here Allah magnifies Himself. Ibn Kathir, in his Arabic text, reads the middle two as one move, in which Allah declares Himself free of a son and of a partner, and then tells us that He created everything. The verse moves from what He owns, to what He is not, to what He made.",
            "bn": "এরপর চারটি কথা, প্রতিটি আগেরটির সঙ্গে 'এবং' দিয়ে জোড়া। আসমান ও যমীনের রাজত্ব তাঁর। তিনি কোনো সন্তান গ্রহণ করেননি। রাজত্বে তাঁর কোনো অংশীদার নেই। তিনি সবকিছু সৃষ্টি করেছেন, তারপর প্রত্যেকটির মাপ ঠিক করেছেন। প্রথম অংশ নিয়ে কুরতুবীর মন্তব্য ছোট: এখানে আল্লাহ নিজের মহত্ত্ব ঘোষণা করছেন। ইবন কাসীর তাঁর আরবি তাফসীরে মাঝের দুটি কথাকে তিনি একটিই ঘোষণা হিসেবে পড়েন। আল্লাহ নিজেকে সন্তান ও অংশীদার থেকে পবিত্র ঘোষণা করেছেন, তারপর জানিয়েছেন যে সবকিছু তিনিই সৃষ্টি করেছেন। আয়াতের গতি তাই এমন: তিনি কীসের মালিক, তিনি কী নন, আর তিনি কী গড়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Command That Reaches Everywhere",
          "bn": "যে হুকুম সবখানে পৌঁছায়"
        },
        "p": [
          {
            "en": "At-Tabari explains the dominion of the heavens and the earth as authority, sultan, over them: His command and His decree are carried out in all of them, and His rulings take effect throughout. From that he draws a duty. Whoever holds such authority has the right to be obeyed by the people of his kingdom and by all under his rule, and not to be disobeyed. He then turns it to the listeners: so do not disobey My warner to you, O people; follow him, and act on the truth he has brought you.",
            "bn": "তাবারী আসমান ও যমীনের রাজত্বের ব্যাখ্যা দেন সুলতান শব্দ দিয়ে, অর্থাৎ এ দুইয়ের উপর কর্তৃত্ব। এর সবখানে তাঁর হুকুম আর ফয়সালা কার্যকর হয়, তাঁর বিধান চলে সর্বত্র। এখান থেকে তিনি একটি দায়িত্বের কথা বের করেন। যাঁর এমন কর্তৃত্ব, তাঁর রাজ্যের লোকেরা আর তাঁর অধীন সবাই তাঁর আনুগত্য করবে, নাফরমানি করবে না, এটাই তাঁর হক। তারপর কথাটা তিনি শ্রোতাদের দিকে ফেরান: হে মানুষ, তোমাদের কাছে পাঠানো আমার সতর্ককারীর অবাধ্য হয়ো না। তাঁর অনুসরণ করো, আর তিনি যে সত্য এনেছেন সে অনুযায়ী আমল করো।"
          },
          {
            "en": "As-Sa'di describes ownership that is exercised. The dominion means that He alone disposes of the heavens and the earth, and that everyone in them is owned and a servant: yielding to His greatness, submitting to His lordship, in need of His mercy. Ibn Kathir's Arabic says much the same from the other side. Everything is under His subjugation and His subjection, His management and His measuring. Three commentators, then, read al-mulk not as a title held at a distance but as authority at work in every corner of creation.",
            "bn": "সা'দী এমন মালিকানার কথা বলেন, যা কেবল কাগজে নয়, কাজে চলে। রাজত্বের অর্থ, আসমান ও যমীনে একমাত্র তিনিই যেমন ইচ্ছা পরিচালনা করেন। এর ভেতরে যারা আছে, সবাই তাঁর মালিকানাধীন, তাঁর বান্দা। তাঁর মহত্ত্বের সামনে তারা নত, তাঁর রুবুবিয়্যাতের কাছে অনুগত, তাঁর রহমতের মুখাপেক্ষী। ইবন কাসীরের আরবি তাফসীর একই কথা বলে উল্টো দিক থেকে। সবকিছুই তাঁর দাপট আর নিয়ন্ত্রণের অধীন, তাঁর পরিচালনা আর পরিমাপের অধীন। তিনজন তাফসীরকারের কাছেই আল-মুলক দূরে রাখা কোনো উপাধি নয়। সৃষ্টির প্রতিটি কোণে সক্রিয় কর্তৃত্ব।"
          },
          {
            "en": "The point is plain enough to be missed. Human ownership is partial and on loan. A farmer owns a field but not the rain that falls on it; a ruler commands a city but not the hearts inside it. In the verse's picture nothing in the heavens or the earth stands outside His authority, and that is why at-Tabari passes straight from the dominion to obedience. A king whose orders stop at the border is owed only so much. But the King whose command reaches everything is owed everything, by everything.",
            "bn": "কথাটা এত সোজা যে সহজেই চোখ এড়িয়ে যায়। মানুষের মালিকানা আংশিক, আর ধার করা। কৃষক জমির মালিক, কিন্তু জমিতে পড়া বৃষ্টির মালিক নন। শাসক শহরে হুকুম চালান, কিন্তু শহরের মানুষের মনের উপর তাঁর হুকুম চলে না। আয়াতের ছবিতে আসমান-যমীনের কিছুই তাঁর কর্তৃত্বের বাইরে নেই। তাবারী তাই রাজত্বের কথা থেকে সোজা আনুগত্যের কথায় চলে যান। যে রাজার হুকুম সীমান্তে গিয়ে থেমে যায়, তাঁর প্রাপ্যও সীমিত। যাঁর হুকুম সবকিছুতে পৌঁছায়, সবকিছুর কাছ থেকে সবকিছুই তাঁর প্রাপ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "A Son He Never Took",
          "bn": "সন্তান তিনি নেননি"
        },
        "p": [
          {
            "en": "Wa-lam yattakhidh waladan: and He has not taken a son. At-Tabari reads the clause as a denial aimed at those who ascribed offspring to Him and said that the angels are the daughters of Allah. He who sent down the Criterion upon His servant, he writes, has taken no child, and whoever attributes a child to Him has lied and invented a falsehood against his Lord. The charge is put in strong terms. To speak of a son for Allah is not treated as a slip in wording but as a lie about Him.",
            "bn": "ওয়া লাম ইয়াত্তাখিয ওয়ালাদা: আর তিনি কোনো সন্তান গ্রহণ করেননি। তাবারীর মতে এ অংশ তাদের কথা খণ্ডন করে, যারা আল্লাহর প্রতি সন্তান আরোপ করত আর বলত ফেরেশতারা আল্লাহর কন্যা। তিনি লেখেন, যিনি নিজের বান্দার উপর ফুরকান নাযিল করেছেন, তিনি কোনো সন্তান গ্রহণ করেননি। যে তাঁর প্রতি সন্তান আরোপ করে, সে মিথ্যা বলেছে, নিজের রবের নামে মিথ্যা রটিয়েছে। অভিযোগটা কঠিন ভাষায় আনা হয়েছে। আল্লাহর সন্তানের কথা বলাকে শব্দের সামান্য ভুল ধরা হয়নি। ধরা হয়েছে তাঁর সম্পর্কে মিথ্যা হিসেবে।"
          },
          {
            "en": "Al-Qurtubi widens the list of claims the clause answers. Allah, he says, declares Himself free of the saying that the angels are His children, meaning His daughters; of the saying that 'Uzayr is the son of Allah; and of the saying that the Messiah is the son of Allah. After each he adds a short glorification of Allah, such as exalted is Allah above that. For him the clause is not a reply to one audience only. It answers each of these claims in turn, though they were made by different people, in different words, about different figures.",
            "bn": "কুরতুবী তালিকাটা আরও লম্বা করেন। তাঁর মতে আল্লাহ এখানে নিজেকে পবিত্র ঘোষণা করছেন কয়েকটি দাবি থেকে। একটি দাবি, ফেরেশতারা তাঁর সন্তান, মানে তাঁর কন্যা। আরেকটি, উযাইর আল্লাহর পুত্র। আরেকটি, মাসীহ আল্লাহর পুত্র। প্রতিটির পরে তিনি আল্লাহর পবিত্রতার ছোট্ট একটি ঘোষণা জুড়ে দেন, যেমন: আল্লাহ এর বহু ঊর্ধ্বে। তাঁর কাছে এ অংশ শুধু এক দল শ্রোতার জবাব নয়। দাবিগুলো তুলেছিল ভিন্ন ভিন্ন লোক, ভিন্ন ভাষায়, ভিন্ন ভিন্ন সত্তাকে নিয়ে। এ অংশ এদের প্রত্যেকটির জবাব দেয়।"
          },
          {
            "en": "As-Sa'di turns the denial into a question. How could He have a son or a partner, when He is the Owner and everything else is owned, He is the Subduer and everything else is subdued, and He is self-sufficient in every respect while creatures need Him in their very being, in every respect? Read this way, the first clause of the verse already answers the second. What is owned cannot stand beside its Owner as His offspring, and what needs Him for its existence cannot share in what He is.",
            "bn": "সা'দী অস্বীকারটাকে একটা প্রশ্নে রূপ দেন। তাঁর সন্তান বা অংশীদার কীভাবে থাকবে? তিনি মালিক, বাকি সব মালিকানাধীন। তিনি পরাক্রমশালী, বাকি সব তাঁর কাছে পরাভূত। তিনি নিজ সত্তায় সব দিক থেকে অমুখাপেক্ষী, আর সৃষ্টি তার অস্তিত্বের গোড়া থেকেই সব দিক থেকে তাঁর মুখাপেক্ষী। এভাবে পড়লে আয়াতের প্রথম কথাই দ্বিতীয় কথার জবাব দিয়ে দেয়। যে মালিকানাধীন, সে মালিকের পাশে তাঁর সন্তান হয়ে দাঁড়াতে পারে না। অস্তিত্বের জন্য যে তাঁর মুখাপেক্ষী, তাঁর সত্তায় তার কোনো ভাগ থাকতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Except a Partner You Own",
          "bn": "যে শরীকের মালিক তুমিই"
        },
        "p": [
          {
            "en": "Wa-lam yakun lahu sharikun fi l-mulk: and He has no partner in the dominion. At-Tabari reads this as a denial aimed at the idolaters among the Arabs, who ascribed divinity to idols and worshipped them besides Allah. He quotes the words of their talbiya, the pilgrim's call: Here I am; You have no partner, except a partner who is Yours, whom You own along with all he owns. Those who said this lied, at-Tabari writes. Allah had no partner in His dominion and His authority who might fittingly be worshipped besides Him.",
            "bn": "ওয়া লাম ইয়াকুল লাহূ শারীকুন ফিল মুলক: আর রাজত্বে তাঁর কোনো অংশীদার নেই। তাবারীর মতে এ অংশ আরবের মুশরিকদের কথা খণ্ডন করে। তারা মূর্তিকে ইলাহ বানাত, আল্লাহকে বাদ দিয়ে তাদের ইবাদত করত। তিনি তাদের তালবিয়ার শব্দগুলো উদ্ধৃত করেন, হাজীর সেই ডাক: হাজির আমি, তোমার কোনো শরীক নেই, তবে এমন এক শরীক আছে যে তোমারই। তুমি তার মালিক, আর সে যা কিছুর মালিক তারও মালিক তুমি। তাবারী লেখেন, যারা এ কথা বলত তারা মিথ্যা বলেছে। আল্লাহর রাজত্বে ও কর্তৃত্বে এমন কোনো শরীক ছিল না, যার ইবাদত তাঁকে বাদ দিয়ে করা চলে।"
          },
          {
            "en": "The talbiya shows how the confusion worked. Its speakers did not deny that Allah owned the partner; they said so in the same breath. Yet they gave the owned thing a share of worship. At-Tabari answers by pressing the point they had already granted. Single out your Lord, who sent the Criterion to His servant Muhammad ﷺ, as the only God, and make your worship sincerely His, apart from every god you worship besides Him: idols, angels, jinn or humans. All of that is His creation and within His dominion, so worship is fit for Allah alone, the Owner of it all.",
            "bn": "তালবিয়ার শব্দেই বোঝা যায় গোলমালটা কোথায়। যারা এটা বলত, তারা অস্বীকার করত না যে ওই শরীকের মালিক আল্লাহ। এক নিঃশ্বাসেই তা স্বীকার করত। তবু মালিকানাধীন জিনিসকে তারা ইবাদতের ভাগ দিত। তাবারী তাদের নিজেদের মেনে নেওয়া কথাটাই সামনে আনেন। তোমাদের রব, যিনি নিজের বান্দা মুহাম্মাদ ﷺ-এর উপর ফুরকান নাযিল করেছেন, তাঁকেই একমাত্র ইলাহ মানো। তাঁকে বাদ দিয়ে যাদের ইবাদত করো, মূর্তি, ফেরেশতা, জিন কিংবা মানুষ, সবাইকে ছেড়ে ইবাদত খাঁটিভাবে তাঁর জন্যই করো। এরা সবাই তাঁর সৃষ্টি, তাঁর রাজত্বের অধীন। তাই ইবাদত কেবল আল্লাহরই প্রাপ্য, যিনি এদের সবার মালিক।"
          },
          {
            "en": "As-Sa'di adds a picture. How could He have a partner in the dominion, when the forelocks of all His servants are in His hand, and they do not move, rest or act except by His leave? Whoever says such a thing, he writes, has not estimated Allah as He deserves. His phrase, lam yaqdiruhu haqqa qadrihi, shares its root, q-d-r, with the word that closes the verse, the measuring out. The next verse names those whom people set beside Him: gods that create nothing while they themselves are created (25:3).",
            "bn": "সা'দী একটা ছবি যোগ করেন। রাজত্বে তাঁর শরীক কীভাবে থাকবে, যখন সব বান্দার কপালের চুল তাঁর হাতে? তাঁর অনুমতি ছাড়া তারা নড়তে পারে না, থামতে পারে না, কিছু করতেও পারে না। তিনি লেখেন, যে এমন কথা বলে, সে আল্লাহর যথাযথ কদর করেনি। তাঁর বাক্যাংশ 'লাম ইয়াকদিরহু হাক্কা কাদরিহী' এসেছে ক-দ-র ধাতু থেকে। আয়াতের শেষে যে শব্দে মাপ ঠিক করার কথা, তারও ধাতু এটাই। পরের আয়াত জানিয়ে দেয় মানুষ কাদের তাঁর পাশে বসিয়েছিল: এমন সব ইলাহ, যারা কিছুই সৃষ্টি করে না, বরং নিজেরাই সৃষ্ট (২৫:৩)।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Every Thing Ends",
          "bn": "সবকিছু মানে কতটুকু"
        },
        "p": [
          {
            "en": "Wa-khalaqa kulla shay': and He created every thing. As-Sa'di says the phrase takes in the upper world and the lower, with their animals, plants and lifeless things. Al-Baghawi draws its boundary: every thing to which the description of being created applies. Ibn Kathir's Arabic says it outright: everything other than Him is created and under His lordship, and He is its Creator, Lord, Sovereign and God. Ma'arif al-Qur'an defines the verb itself: to create is to bring a thing into being from nothing, with no substance before it.",
            "bn": "ওয়া খালাকা কুল্লা শাইয়িন: আর তিনি সবকিছু সৃষ্টি করেছেন। সা'দী বলেন, এ কথার ভেতরে আছে ঊর্ধ্বজগৎ আর নিম্নজগৎ, তাদের প্রাণী, উদ্ভিদ আর জড়বস্তু সব। বাগাভী এর সীমা টেনে দেন: যা কিছুর উপর সৃষ্ট হওয়ার গুণ খাটে, তার সবই। ইবন কাসীরের আরবি তাফসীর কথাটা খোলাখুলি বলে। তিনি ছাড়া বাকি সবকিছু সৃষ্ট, তাঁর রুবুবিয়্যাতের অধীন। তিনিই সবকিছুর স্রষ্টা, রব, অধিপতি ও ইলাহ। মাআরিফুল কুরআন ক্রিয়াটিরই সংজ্ঞা দেয়: সৃষ্টি মানে শূন্য থেকে কোনো কিছুকে অস্তিত্বে আনা, যার আগে কোনো উপাদানই ছিল না।"
          },
          {
            "en": "At-Tabari again draws the practical line. All things are His creation and His property, and the owned owe their owner obedience and service, to him and to no one else; in his paraphrase Allah says: I am your Creator and your Owner, so make your worship sincerely Mine. Al-Qurtubi reads the clause as a reply to two further claims. One held that Satan, or darkness, creates some things. The other, voiced by some theologians, held that a created being has its own power to bring things into existence. The verse, he says, answers both.",
            "bn": "তাবারী এখানেও বাস্তব দিকটা টেনে আনেন। সব জিনিস তাঁর সৃষ্টি, তাঁর মালিকানা। আর মালিকানাধীনদের কর্তব্য মালিকের আনুগত্য আর সেবা, শুধু তাঁরই, আর কারও নয়। তাঁর ব্যাখ্যায় আল্লাহর কথাটা দাঁড়ায় এমন: আমিই তোমাদের স্রষ্টা, তোমাদের মালিক, তাই ইবাদত খাঁটিভাবে আমারই করো। কুরতুবী এ অংশকে আরও দুটি দাবির জবাব হিসেবে পড়েন। একটি দাবি ছিল, শয়তান বা অন্ধকার কিছু কিছু জিনিস সৃষ্টি করে। অন্যটি এসেছিল কিছু কালামশাস্ত্রবিদের কাছ থেকে: সৃষ্ট সত্তার নিজেরই অস্তিত্ব দানের ক্ষমতা আছে। তাঁর মতে আয়াত দুটিরই জবাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Measured in Form or in Span",
          "bn": "মাপ গড়নে, না মেয়াদে"
        },
        "p": [
          {
            "en": "Fa-qaddarahu taqdira: and measured it out precisely. Here the commentators differ over what the measuring is. Several read it as fashioning. At-Tabari: He made each thing even and prepared it for what suits it, with no flaw in it and no disparity. Al-Baghawi gives the same gloss first. Al-Muyassar: He shaped it in what suits it, as His wisdom requires, without deficiency or flaw. As-Sa'di: He gave each creature the form that befits it and that His wisdom calls for.",
            "bn": "ফা কাদ্দারাহূ তাকদীরা: তারপর তিনি প্রত্যেকটির যথাযথ মাপ ঠিক করেছেন। এখানে এসে তাফসীরকারদের মত দুই ভাগ হয়ে যায়: মাপ ঠিক করা বলতে কী বোঝায়? অনেকের মতে এর অর্থ গড়ে তোলা। তাবারী বলেন, প্রতিটি জিনিসকে তিনি সুঠাম করেছেন, যে কাজের উপযোগী সে কাজের জন্য প্রস্তুত করেছেন। তাতে কোনো ত্রুটি নেই, কোনো অসামঞ্জস্য নেই। বাগাভীর প্রথম ব্যাখ্যাও হুবহু এটাই। মুয়াসসার বলে, তাঁর হিকমত যা দাবি করে সে অনুযায়ী প্রত্যেকটিকে তিনি মানানসই করে গড়েছেন, কোনো কমতি বা ত্রুটি ছাড়া। সা'দী বলেন, প্রতিটি সৃষ্টিকে তিনি সেই গড়ন দিয়েছেন যা তার জন্য শোভন, যা তাঁর হিকমতের দাবি।"
          },
          {
            "en": "The other reading makes it a decree. Al-Baghawi records it with 'it is said': He set for each thing a measure of term and provision, and the measures ran on what He created. Al-Qurtubi gives this reading in his own voice. Allah measured each thing by His wisdom as He willed, not out of heedlessness, and the measures run on what He created until the Day of Resurrection and beyond it; He is the Creator and the Measurer, so worship Him. One reading looks at a thing's form, the other at its course, and the commentators leave both standing.",
            "bn": "অন্য মতে এর অর্থ তাকদীর বা নির্ধারণ। বাগাভী 'বলা হয়' কথাটি দিয়ে এ মত উল্লেখ করেন: প্রতিটি জিনিসের জন্য তিনি মেয়াদ ও রিযিকের মাপ ঠিক করে দিয়েছেন, আর তাঁর সৃষ্টির উপর সে মাপ চলেছে। কুরতুবী এ মত দেন নিজের ভাষায়। আল্লাহ নিজের হিকমত দিয়ে, নিজের ইচ্ছামতো প্রতিটি জিনিসের মাপ ঠিক করেছেন, অমনোযোগ বা গাফিলতি থেকে নয়। কিয়ামত পর্যন্ত, এমনকি তার পরেও, তাঁর সৃষ্টির উপর সেই মাপ চলতে থাকবে। তিনিই স্রষ্টা, তিনিই মাপ নির্ধারণকারী, তাই তাঁরই ইবাদত করো। একটি মত তাকায় জিনিসের গড়নের দিকে, অন্যটি তার চলার পথের দিকে। তাফসীরকারেরা দুটিকেই রেখে দিয়েছেন।"
          },
          {
            "en": "As-Sa'di presses the first reading to its edge. Each creature is so fitted that a sound mind cannot picture it otherwise than in the form we see, and each part and limb of a single creature suits no place but the one it holds. He sets two verses beside this one: glorify the name of your Lord, the Most High, who created and proportioned, and who measured and guided (87:1 to 87:3), and our Lord is He who gave each thing its form and then guided it (20:50).",
            "bn": "সা'দী প্রথম মতটিকে একেবারে শেষ সীমা পর্যন্ত নিয়ে যান। প্রতিটি সৃষ্টিকে এমনভাবে মানানসই করা হয়েছে যে সুস্থ বিবেক তাকে চোখে দেখা গড়ন ছাড়া অন্য কোনো রূপে কল্পনাই করতে পারে না। একটি সৃষ্টির প্রতিটি অংশ আর অঙ্গ যেখানে আছে, তার জন্য সে জায়গা ছাড়া আর কোনো জায়গা মানায় না। এর পাশে তিনি দুটি আয়াত রাখেন। আপনার সুমহান রবের নামের পবিত্রতা ঘোষণা করুন, যিনি সৃষ্টি করেছেন ও সুঠাম করেছেন, যিনি মাপ ঠিক করেছেন ও পথ দেখিয়েছেন (৮৭:১ থেকে ৮৭:৩)। আর: আমাদের রব তিনি, যিনি প্রতিটি জিনিসকে তার আকৃতি দিয়েছেন, তারপর পথ দেখিয়েছেন (২০:৫০)।"
          }
        ]
      },
      {
        "h": {
          "en": "Firm Ground, Flowing Water",
          "bn": "শক্ত মাটি, বহমান পানি"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an notes that the measuring is named after the creating, and explains it as making each thing's parts, appearance and properties suit the purpose for which it was made. Its examples are close at hand. The earth is not liquid, so that whatever is placed on it would sink, nor hard like steel or concrete, so that it could not be dug. It is firm enough to build on, and it yields to whoever digs for water.",
            "bn": "মাআরিফুল কুরআন খেয়াল করিয়ে দেয়, মাপ ঠিক করার কথা এসেছে সৃষ্টির কথার পরে। এর ব্যাখ্যা: প্রতিটি জিনিসের উপাদান, আকৃতি আর বৈশিষ্ট্যকে সেই উদ্দেশ্যের উপযোগী করা, যার জন্য তাকে সৃষ্টি করা হয়েছে। উদাহরণগুলো একেবারে হাতের কাছের। মাটি তরল নয় যে তার উপর যা রাখা হবে তা-ই ডুবে যাবে। আবার ইস্পাত বা কংক্রিটের মতো এত শক্তও নয় যে খোঁড়া যাবে না। তার উপর ঘর তোলা যায়, আবার পানির খোঁজে কেউ খুঁড়লে সে পথও দেয়।"
          },
          {
            "en": "Water is given a liquid form, yet it does not reach every place it is needed by itself; people must bring skill and labour to carry it there. Air, by contrast, reaches everywhere without any effort from us, and it would take effort to keep it out. Describing such wisdom, Ma'arif says, would fill volumes, and it mentions a book al-Ghazali wrote on the subject, al-Hikma fi Makhluqat Allah.",
            "bn": "পানিকে দেওয়া হয়েছে তরল রূপ। তবু যেখানে দরকার, সেখানে সে নিজে থেকে পৌঁছায় না। মানুষকে দক্ষতা আর শ্রম খাটিয়ে তাকে সেখানে নিয়ে যেতে হয়। বাতাস ঠিক উল্টো। আমাদের কোনো চেষ্টা ছাড়াই সে সবখানে পৌঁছে যায়, বরং তাকে ঠেকাতে চাইলেই চেষ্টা লাগে। মাআরিফুল কুরআন বলে, এ রকম হিকমতের বর্ণনা দিতে গেলে খণ্ডের পর খণ্ড লাগবে। সেখানে উল্লেখ আছে, এ বিষয়ে গাযালী একটি বই লিখেছেন, আল-হিকমা ফী মাখলূকাতিল্লাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Owned, and Cared For",
          "bn": "মালিকানাধীন, তবু যত্নে রাখা"
        },
        "p": [
          {
            "en": "As-Sa'di explains how this verse leads into the next. Once the passage has shown His perfection, His greatness and the abundance of His goodness, it follows that He alone is to be loved, worshipped and magnified, singled out for sincere devotion with no partner; so the passage turns next to the falsity of worshipping anything else. None of the commentators fetched for this verse attaches a hadith or an occasion of revelation to it.",
            "bn": "সা'দী দেখান, এ আয়াত কীভাবে পরের আয়াতে গিয়ে মেশে। আল্লাহর পূর্ণতা, মহত্ত্ব আর অঢেল অনুগ্রহের কথা বলার পর স্বাভাবিকভাবেই দাবি দাঁড়ায়: ভালোবাসা, ইবাদত আর সম্মান কেবল তাঁর, ইখলাস কেবল তাঁর জন্য, তাঁর কোনো শরীক নেই। তাই এর পরেই আসে অন্য কিছুর ইবাদত যে বাতিল, সে কথা। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস বা শানে নুযূল জোড়েনি।"
          },
          {
            "en": "The verse rejects beliefs, and the commentators name those who held them. It describes what the text describes and licenses nothing against any living person or community; its own way is argument, set out for anyone to weigh. What it asks of its reader is closer to home. If every thing was measured, then so were my span, my provision and my form. Do I live as one who is owned and cared for, or as if I owned myself?",
            "bn": "আয়াতটি কিছু বিশ্বাসকে প্রত্যাখ্যান করে, আর তাফসীরকারেরা জানান কারা সেগুলো পোষণ করত। আয়াত যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। এর নিজের পথ যুক্তি, যা যে কেউ সামনে রেখে বিচার করে দেখতে পারে। পাঠকের কাছে এর চাওয়াটা বরং ঘরের কাছের। সবকিছুর মাপ যদি ঠিক করা থাকে, তবে আমার আয়ু, আমার রিযিক, আমার গড়নও মেপেই দেওয়া। আমি কি এমন একজনের মতো বাঁচি, যে মালিকানাধীন আর যত্নে রাখা? নাকি এমনভাবে, যেন নিজের মালিক আমি নিজেই?"
          }
        ]
      }
    ]
  },
  "25:4": {
    "sections": [
      {
        "h": {
          "en": "The Charge in Two Moves",
          "bn": "দুই ধাপে অভিযোগ"
        },
        "p": [
          {
            "en": "The surah opens by blessing the One who sent down the Furqān, the Criterion, upon His servant as a warning to the worlds (25:1), and it has just exposed the idols that create nothing and own neither harm nor benefit for themselves (25:3). Then comes the reply of those who reject him. Their sentence carries two charges, not one. First: in hādhā illā ifk iftarāh — this is nothing but a lie he invented. Then, as though that were still too thin, a second: wa a'ānahu 'alayhi qawmun ākharūn — and another people helped him with it.",
            "bn": "সূরাটি শুরু হয়েছে সেই মহান সত্তার বরকতের ঘোষণা দিয়ে, যিনি তাঁর বান্দার উপর ফুরকান নাজিল করেছেন, অর্থাৎ সত্য-মিথ্যার পার্থক্যকারী কিতাব, যাতে তিনি বিশ্ববাসীর জন্য সতর্ককারী হন (২৫:১)। একটু আগেই সূরা ফাঁস করে দিয়েছে সেই মূর্তিদের অসারতা, যারা কিছুই সৃষ্টি করে না, নিজেদের ভালো-মন্দেরও মালিক নয় (২৫:৩)। এরপর আসে অস্বীকারকারীদের জবাব। তাদের এক কথাতেই অভিযোগ একটা নয়, দুটো। প্রথমটা: ইন হা-যা ইল্লা ইফক ইফতারা-হু, এটা মিথ্যা ছাড়া কিছু নয়, সে নিজেই বানিয়েছে। তারপর, যেন এটুকুতে কথাটা জমল না, দ্বিতীয়টা: ওয়া আ'আনাহু আলাইহি কাওমুন আ-খারুন, আর অন্য এক জাতি এ কাজে তাকে সাহায্য করেছে।"
          },
          {
            "en": "So the accusation is no longer only that a man is lying. It is that he is lying with help, that the words must have a hidden human workshop behind them. The Qur'an lets the whole charge stand, and then answers it with two words of its own: fa-qad jā'ū ẓulman wa zūrā — they have come with injustice and falsehood. This piece follows both halves of the charge: who the 'others' were said to be, and why the reply to the borrowing claim was already there, waiting inside the Book they were trying to explain away.",
            "bn": "ফলে অভিযোগটা আর শুধু এটুকু থাকে না যে লোকটা মিথ্যা বলছে। এখন দাবি হলো, সে মিথ্যা বলছে অন্যের সাহায্য নিয়ে; এই কথাগুলোর পেছনে নিশ্চয়ই কিছু মানুষের গোপন কারখানা আছে। কুরআন পুরো অভিযোগটা হুবহু তুলে ধরে, তারপর নিজের দুটো শব্দে জবাব দেয়: ফাকাদ জা-ঊ যুলমান ওয়া যূরা, তারা অন্যায় আর মিথ্যা নিয়ে এসেছে। এই লেখায় অভিযোগের দুটো অংশই আমরা খতিয়ে দেখব: সেই 'অন্যেরা' কারা বলে দাবি করা হতো, আর ধার করার অভিযোগের জবাব কেন আগে থেকেই সেই কিতাবের ভেতরে অপেক্ষা করছিল, যাকে তারা উড়িয়ে দিতে চাইছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Were the Others?",
          "bn": "সেই অন্যেরা কারা?"
        },
        "p": [
          {
            "en": "Who was speaking? Al-Qurtubi, on the authority of Ibn 'Abbās, reports that the one who said this among them was an-Naḍr ibn al-Ḥārith, and that wherever the Qur'an mentions 'legends of the ancients' it points to him; Ibn Isḥāq, al-Qurtubi adds, described this man as one who used to injure the Prophet ﷺ. Al-Baghawī names the same figure — an-Naḍr and his circle — as the disbelievers meant here. So the commentators place a particular opponent behind the sentence, not a faceless crowd.",
            "bn": "কথাটা বলছিল কে? কুরতুবী ইবন আব্বাস (রাঃ)-এর সূত্রে বলেন, তাদের মধ্যে যে এ কথা বলত সে ছিল নাদর ইবনুল হারিস। কুরআনে যেখানেই 'পূর্বপুরুষদের কিসসা' কথাটা এসেছে, সেখানেই ইঙ্গিত তার দিকে। কুরতুবী আরও জানান, ইবন ইসহাকের বর্ণনায় এই লোকটি নবী ﷺ-কে কষ্ট দিত। বাগাভীও এখানে অস্বীকারকারী বলতে এই লোককেই বোঝান, নাদর আর তার দলবল। তাই তাফসীরকারেরা এই কথার পেছনে একজন নির্দিষ্ট বিরোধীকে দেখেন, নামহীন কোনো জটলাকে নয়।"
          },
          {
            "en": "And the 'others' who supposedly helped? At-Ṭabarī reports, through Ibn Abī Najīḥ from Mujāhid, that they were the Jews: the Meccans were saying that it was the Jews who taught Muḥammad ﷺ what he brought them, and this, at-Ṭabarī says, is the sense of wa a'ānahu 'alayhi qawmun ākharūn. Al-Baghawī carries the same reading from Mujāhid. Two independent commentaries thus preserve one early identification — that the alleged 'other people' were Jewish informants of the town.",
            "bn": "আর 'অন্যেরা', যারা নাকি সাহায্য করেছিল? তাবারী ইবন আবী নাজীহের মাধ্যমে মুজাহিদ থেকে বর্ণনা করেন, তারা ছিল ইহুদিরা। মক্কাবাসীরা বলত, মুহাম্মাদ ﷺ যা নিয়ে আসছেন তা তাঁকে ইহুদিরাই শেখাচ্ছে। তাবারীর মতে ওয়া আ'আনাহু আলাইহি কাওমুন আ-খারুন কথার এটাই মর্ম। বাগাভীও মুজাহিদ থেকে একই ব্যাখ্যা আনেন। এভাবে দুটি আলাদা তাফসীরে একই পুরোনো ব্যাখ্যা টিকে আছে: কথিত সেই 'অন্য জাতি' মানে শহরের কিছু ইহুদি, যারা নাকি তাঁকে এসব জানিয়ে দিত।"
          },
          {
            "en": "Others named individuals. Al-Qurtubi, again from Ibn 'Abbās, lists three men from the People of the Book — Abū Fukayha the freedman of Banū al-Ḥaḍramī, 'Addās, and Jabr — and notes that they had already been discussed back in Sūrat an-Naḥl. Al-Baghawī gives an overlapping but not identical list — Jabr, Yasār, and 'Addās ibn 'Ubayd, People of the Book living at Makka — and reports from al-Ḥasan a different name again, one 'Ubayd al-Ḥabashī. The lists do not match, and the commentators offer them as reports, not as settled fact.",
            "bn": "কেউ কেউ নির্দিষ্ট নামও বলেছেন। কুরতুবী আবার ইবন আব্বাস (রাঃ) থেকে আহলে কিতাবের তিনজনের নাম দেন: বনু হাদরামীর মুক্ত করা দাস আবু ফুকাইহা, আদ্দাস আর জাবর। তিনি জানান, এদের কথা আগেই সূরা নাহলে এসেছে। বাগাভীর তালিকা এর কাছাকাছি, তবে হুবহু এক নয়: জাবর, ইয়াসার আর আদ্দাস ইবন উবাইদ, মক্কায় থাকা আহলে কিতাবের লোক। হাসান থেকে তিনি আবার আরেকটি নাম আনেন, উবাইদ আল-হাবাশী। তালিকাগুলো মেলে না, আর তাফসীরকারেরা এগুলো বর্ণনা হিসেবেই পেশ করেন, প্রমাণিত সত্য হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Foreign Tongue, an Arabic Book",
          "bn": "ভিনদেশি জবান, আরবি কিতাব"
        },
        "p": [
          {
            "en": "When al-Qurtubi sends the reader back to Sūrat an-Naḥl for those names, he is pointing at where the borrowing charge had already been met. There, in 16:103, the Qur'an quotes the very same accusation — that a human being is teaching him — and answers it in one clause: the tongue of the one they allude to is foreign, while this is a clear Arabic tongue. The supposed informant spoke a non-Arabic speech; the Book is Arabic of the highest order. The story does not survive its own detail.",
            "bn": "কুরতুবী যখন সেই নামগুলোর জন্য পাঠককে সূরা নাহলে ফিরিয়ে নেন, তখন তিনি দেখিয়ে দেন, ধার করার অভিযোগের জবাব আগেই কোথায় দেওয়া হয়ে গেছে। সেখানে, ১৬:১০৩ আয়াতে, কুরআন হুবহু একই অভিযোগ তুলে ধরে: একজন মানুষ তাঁকে শেখাচ্ছে। আর এক বাক্যেই জবাব দেয়: তারা যার দিকে ইঙ্গিত করছে তার ভাষা অনারব, অথচ এটা স্পষ্ট আরবি ভাষা। কথিত সেই শিক্ষকের মুখের ভাষা আরবিই ছিল না, আর কিতাবটি সবচেয়ে উঁচু মানের আরবি। গল্পটা নিজের খুঁটিনাটির ভারেই ভেঙে পড়ে।"
          },
          {
            "en": "That is exactly why al-Muyassar, after stating the charge plainly — that they called the Qur'an a lie invented by Muḥammad ﷺ with the help of other people — closes on one sentence: the Qur'an is not something any human being could fabricate (fa-l-Qur'ānu laysa mimmā yumkinu li-basharin an yakhtaliqah). The point is not that this or that informant cannot be found. It is that the thing itself lies past human manufacture, so the picture of a hidden workshop of helpers never even gets off the ground.",
            "bn": "ঠিক এ কারণেই মুয়াসসার আগে অভিযোগটা খোলাখুলি বলে নেন: তারা কুরআনকে বলেছিল মুহাম্মাদ ﷺ-এর বানানো মিথ্যা, যা বানাতে অন্য লোকেরা তাঁকে সাহায্য করেছে। তারপর শেষ করেন এক বাক্যে: কুরআন এমন জিনিস নয় যা কোনো মানুষ বানাতে পারে। কথা এটা নয় যে অমুক বা তমুক শিক্ষককে খুঁজে পাওয়া যায় না। কথা হলো, জিনিসটাই মানুষের বানানোর সাধ্যের বাইরে। তাই গোপন সাহায্যকারীদের কারখানার গল্পটা দাঁড়ানোর সুযোগই পায় না।"
          },
          {
            "en": "As-Sa'dī presses the same nerve from the side of what they knew. He calls the charge sheer obstinacy (mukābara), a thing no sound mind could hold, because the Meccans of all people knew the Messenger ﷺ best — his truthfulness, his trustworthiness, the fullness of his integrity — and knew that neither he nor the whole of creation could bring a discourse this lofty, and that he had never sat with anyone to be coached in it. What they brought, as-Sa'dī concludes, was ẓulm and zūr — wrong and a lie.",
            "bn": "সা'দী একই জায়গায় আঘাত করেন, তবে মক্কাবাসীরা নিজেরা যা জানত সেই দিক থেকে। তিনি অভিযোগটাকে বলেন নিছক গোঁয়ার্তুমি, যা কোনো সুস্থ মাথায় আসতে পারে না। কারণ রাসূল ﷺ-কে সবচেয়ে ভালো চিনত মক্কাবাসীরাই: তাঁর সত্যবাদিতা, তাঁর আমানতদারি, তাঁর চরিত্রের পূর্ণতা। তারা জানত, এত উঁচু বাণী তিনি তো দূরের কথা, গোটা সৃষ্টি মিলেও আনতে পারবে না। এটাও জানত, তিনি কখনো কারও কাছে বসে এসব তালিম নেননি। সা'দীর উপসংহার: তারা যা এনেছে তা যুলম আর যূর, অন্যায় আর মিথ্যা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Unlettered Man They Knew",
          "bn": "যে নিরক্ষর মানুষটিকে তারা চিনত"
        },
        "p": [
          {
            "en": "Ibn Kathir, commenting here, meets the borrowing charge with a fact the accusers themselves could not deny. It is established by mass-transmitted report, he says, that Muḥammad ﷺ never learned to read or write, at the beginning of his life or at its end. He grew up among them for some forty years before his mission, and in all that time they had called him al-Amīn, the Trustworthy, for the truthfulness and honesty they saw in him. An unlettered man of that settled reputation is a poor candidate for a secret literary partnership with foreign scribes.",
            "bn": "ইবন কাসীর এখানে ধার করার অভিযোগের জবাব দেন এমন এক তথ্য দিয়ে, যা অভিযোগকারীরা নিজেরাও অস্বীকার করতে পারত না। তিনি বলেন, বহু ধারায় বর্ণিত হয়ে এটা প্রতিষ্ঠিত যে মুহাম্মাদ ﷺ জীবনের শুরুতে বা শেষে কখনো পড়তে বা লিখতে শেখেননি। নবুয়তের আগে প্রায় চল্লিশ বছর তিনি তাদের মাঝেই বড় হয়েছেন। পুরো সময়টা তারা তাঁকে আল-আমীন বলে ডাকত, কারণ তাঁর মধ্যে তারা সততা আর বিশ্বস্ততা দেখেছিল। এমন পাকা সুনামের একজন নিরক্ষর মানুষ ভিনদেশি লেখকদের সঙ্গে গোপনে বসে কিতাব রচনা করবেন, এ কথা একেবারেই খাপ খায় না।"
          },
          {
            "en": "That unlettered state is the picture drawn by the report of how revelation began. Al-Bukhārī records from 'Ā'isha (RA) that when the angel first came to him in the cave of Ḥirā' and said 'Read', the Prophet ﷺ answered mā anā bi-qāri' — I am not one who reads — and said it again under the angel's grip, a second and a third time, before the words of Sūrat al-'Alaq were placed on him. This is a narration about the onset of revelation, not an occasion for 25:4; but it shows plainly the man the Meccans imagined as the author of a forgery he had been coached to write.",
            "bn": "সেই নিরক্ষরতার ছবিটাই ফুটে ওঠে ওহি শুরু হওয়ার বর্ণনায়। বুখারী আয়িশা (রাঃ) থেকে বর্ণনা করেন, হেরা গুহায় ফেরেশতা প্রথম এসে যখন বললেন 'পড়ুন', নবী ﷺ জবাব দিলেন, মা আনা বিকারি, আমি পড়তে জানি না। ফেরেশতা তাঁকে চেপে ধরলেন, তিনি আবার একই কথা বললেন, দ্বিতীয়বার, তৃতীয়বার। তারপর তাঁকে দেওয়া হলো সূরা আলাকের শুরুর শব্দগুলো। এটি ওহির সূচনার বর্ণনা, ২৫:৪ আয়াতের কোনো শানে-নুযূল নয়। তবে এ থেকে পরিষ্কার বোঝা যায়, মক্কাবাসীরা যাকে অন্যের শিখিয়ে দেওয়া জালিয়াতির লেখক ভাবছিল, সেই মানুষটি আসলে কেমন ছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verdict Named Twice",
          "bn": "দুই নামে ঘোষিত রায়"
        },
        "p": [
          {
            "en": "Return to the Qur'an's two-word answer. At-Ṭabarī takes the pair apart. Ẓulm, he reminds us, means at root putting a thing where it does not belong; the wrong here was to file God's own speech and revelation under the label of a fabrication invented by Muḥammad ﷺ. Zūr, he says, is at root the dressing-up of falsehood so that it looks like something true. And from Mujāhid he narrates the plain gloss on the whole clause — kadhiban, a lie, pure and simple. The verdict is not abuse thrown back; it is exact.",
            "bn": "ফিরে আসি কুরআনের সেই দুই শব্দের জবাবে। তাবারী শব্দ দুটোকে আলাদা করে দেখেন। তিনি মনে করিয়ে দেন, যুলমের মূল অর্থ কোনো জিনিসকে তার জায়গা ছাড়া অন্য জায়গায় রাখা। এখানে অন্যায়টা হলো আল্লাহর নিজের কালাম আর ওহিকে মুহাম্মাদ ﷺ-এর বানানো জালিয়াতি বলে দাগিয়ে দেওয়া। আর যূরের মূল অর্থ, তাঁর ভাষায়, মিথ্যাকে সাজিয়ে-গুছিয়ে সত্যের মতো দেখানো। মুজাহিদ থেকে তিনি গোটা বাক্যের সোজা ব্যাখ্যাটা আনেন: কিযব, নিছক মিথ্যা। এই রায় পাল্টা গালি নয়, একেবারে মাপা কথা।"
          },
          {
            "en": "Al-Baghawī reads the same pair as shirk and lie at once — associating partners and speaking falsehood — since to call God's word a human invention is both together. Ibn Kathir sharpens the edge: they have produced an unjust wrong and a lie, and they are the liars, knowing within themselves that what they claim is untrue. The charge, then, was not an honest mistake about where the Book came from. It was an accusation its own makers knew to be false, which is why the reply names it twice over: injustice, and a lie.",
            "bn": "বাগাভী শব্দ দুটোতে একসঙ্গে শিরক আর মিথ্যা দেখেন, কারণ আল্লাহর কালামকে মানুষের বানানো বলা মানে দুটোই একসঙ্গে করা। ইবন কাসীর কথাটা আরও ধারালো করেন: তারা অন্যায় আর মিথ্যা নিয়ে এসেছে, আর তারাই মিথ্যাবাদী; মনে মনে তারা জানে, তাদের দাবি সত্য নয়। তাহলে কিতাব কোথা থেকে এল, তা নিয়ে এটা সরল মনের কোনো ভুল ছিল না। যারা অভিযোগটা বানিয়েছিল, তারা নিজেরাই জানত এটা মিথ্যা। এ জন্যই জবাবে দুটো নাম: অন্যায়, আর মিথ্যা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Charge That Keeps Shifting",
          "bn": "যে অভিযোগ বারবার রূপ বদলায়"
        },
        "p": [
          {
            "en": "Watch the charge move even across these few verses. In 25:4 the Qur'an is an invented lie with hidden co-authors. In the next breath, 25:5, it becomes legends of the ancients he has had written down, dictated to him morning and evening. A little later the target slides from the Book to the man: why does this messenger eat food and walk the markets (25:7), and then, you follow only a man bewitched (25:8). Forger, copyist, ordinary mortal, a man under a spell — the accusation cannot settle into a single shape.",
            "bn": "এই কয়েকটি আয়াতের ভেতরেই খেয়াল করুন, অভিযোগটা কীভাবে জায়গা বদলায়। ২৫:৪ আয়াতে কুরআন হলো বানানো মিথ্যা, যার পেছনে গোপন সহলেখক আছে। ঠিক পরের আয়াতে, ২৫:৫-এ, তা হয়ে যায় পূর্বপুরুষদের কিসসা, যা সে লিখিয়ে নিয়েছে, আর সকাল-সন্ধ্যা তাকে পড়ে শোনানো হয়। একটু পরে নিশানা কিতাব থেকে সরে যায় মানুষটার দিকে: এ কেমন রাসূল, যে খাবার খায় আর হাটবাজারে ঘোরে (২৫:৭)! তারপর: তোমরা তো এক যাদুগ্রস্ত লোকেরই অনুসরণ করছ (২৫:৮)। জালিয়াত, নকলনবিশ, সাধারণ মানুষ, যাদুগ্রস্ত লোক: অভিযোগটা কোনো এক চেহারায় থিতু হতে পারে না।"
          },
          {
            "en": "Ibn Kathir names the pattern outright. They were not sure what to accuse him of, he writes: at times a sorcerer, at times a poet, at times mad, at times a liar — and he cites the Qur'an's own summary, see what comparisons they strike for you; they have strayed and cannot find a way (17:48). A charge that keeps changing shape has stopped being an argument about whether a thing is true and become a hunt for any exit from it. The tell is not the content of the objection but its restlessness.",
            "bn": "ইবন কাসীর স্বভাবটার নাম সরাসরি বলে দেন। তিনি লেখেন, তারা ঠিক করতে পারত না তাঁকে কী বলে দোষ দেবে, কখনো যাদুকর, কখনো কবি, কখনো পাগল, কখনো মিথ্যাবাদী। আর তিনি কুরআনের নিজের সারকথাটাও তুলে ধরেন, দেখো তারা তোমার জন্য কেমন উপমা ছোড়ে, তারা পথ হারিয়েছে আর পথ খুঁজে পায় না (১৭:৪৮)। যে অভিযোগ বারবার রূপ বদলায়, সেটা আর কোনো জিনিস সত্য কি না তার তর্ক থাকে না, হয়ে দাঁড়ায় সেটা থেকে যেকোনো পথে পালানোর খোঁজ। আসল লক্ষণ আপত্তির বিষয়বস্তু নয়, তার অস্থিরতা।"
          }
        ]
      },
      {
        "h": {
          "en": "Named Speakers, Not a People",
          "bn": "নির্দিষ্ট বক্তা, গোটা জাতি নয়"
        },
        "p": [
          {
            "en": "One caution must be stated plainly, in the reading and in the living of it. This verse reports what a particular set of Meccan opponents said, and the commentators, in explaining 'another people', report names — an-Naḍr ibn al-Ḥārith among the speakers, and among the alleged informants certain Jews or People of the Book of that town. The verse speaks only of what it names: a false claim made by named individuals in one specific dispute. It licenses nothing against any living person or community.",
            "bn": "একটা সতর্কতার কথা পরিষ্কার বলে রাখা দরকার, পড়ার বেলায়ও, জীবনে মানার বেলায়ও। এই আয়াত জানায়, মক্কার একদল নির্দিষ্ট বিরোধী কী বলেছিল। আর 'অন্য জাতি'-র ব্যাখ্যায় তাফসীরকারেরা কিছু নাম আনেন: বক্তাদের মধ্যে নাদর ইবনুল হারিস, আর কথিত তথ্যদাতাদের মধ্যে সেই শহরের কিছু ইহুদি বা আহলে কিতাব। আয়াতের কথা ঠিক ততটুকুই: একটা নির্দিষ্ট বিবাদে নির্দিষ্ট কয়েকজন লোকের একটা মিথ্যা দাবি। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না।"
          },
          {
            "en": "To take an early report of who was rumoured to be coaching the Prophet ﷺ and turn it into suspicion of Jews, or of the People of the Book, as a class today is to repeat the very sin the verse condemns — putting a thing where it does not belong, which is ẓulm itself. The Qur'an's quarrel here is with a lie about the Book's origin, not with a people. To read it as a warrant to accuse a whole community would be, in the verse's own words, injustice and falsehood.",
            "bn": "নবী ﷺ-কে কে শিখিয়ে দিচ্ছে বলে একসময় গুজব ছিল, সেই পুরোনো বর্ণনা টেনে এনে আজ ইহুদি বা আহলে কিতাবকে গোটা জাত ধরে সন্দেহ করা মানে আয়াত যে গুনাহর নিন্দা করছে, ঠিক সেটাই আবার করা: জিনিসকে তার জায়গার বাইরে বসানো, আর সেটাই তো যুলম। এখানে কুরআনের বিরোধ কিতাবের উৎস নিয়ে বানানো এক মিথ্যার সঙ্গে, কোনো জাতির সঙ্গে নয়। একে গোটা সম্প্রদায়কে দোষ দেওয়ার ছাড়পত্র বানালে, আয়াতেরই ভাষায়, সেটা হবে অন্যায় আর মিথ্যা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Door Left Open",
          "bn": "যে দরজা খোলা রইল"
        },
        "p": [
          {
            "en": "After a charge this ugly, the surah's next move is startling. Say: it was sent down by Him who knows every secret in the heavens and the earth; indeed He is ever Forgiving, Merciful (25:6). Ibn Kathir reads those closing names as an open invitation: after all their lying and stubbornness and what they had said about the Messenger ﷺ and the Book, He still calls them to turn back, for His mercy is vast and His forbearance immense, and whoever repents to Him is received. Al-Ḥasan al-Baṣrī marvels at it — they were killing His friends, and He was calling them to repentance and mercy.",
            "bn": "এমন কুৎসিত অভিযোগের পর সূরার পরের পদক্ষেপটা চমকে দেয়। বলো, তা নাজিল করেছেন সেই সত্তা, আসমান-যমীনের প্রতিটি গোপন কথা যিনি জানেন। নিশ্চয়ই তিনি বড়ই ক্ষমাশীল, পরম দয়ালু (২৫:৬)। ইবন কাসীর শেষের এই নামগুলোকে পড়েন খোলা এক আহ্বান হিসেবে। তাদের এত মিথ্যা, এত গোঁয়ার্তুমি, রাসূল ﷺ আর কিতাব নিয়ে এত কথার পরও তিনি তাদের ফিরে আসতে ডাকেন, কারণ তাঁর রহমত বিশাল আর তাঁর সহনশীলতা অপার, আর যে তাঁর কাছে তওবা করে তাকে তিনি কবুল করেন। হাসান বসরী এতে বিস্মিত হন, তারা তাঁর বন্ধুদের হত্যা করছিল, আর তিনি তাদের ডাকছিলেন তওবা আর রহমতের দিকে।"
          },
          {
            "en": "That leaves the harder question, the one under the whole scene. The Meccans built a story about where the Book came from so they would not have to answer what it said. The same reflex is nearer than we like to admit. When a truth reaches me that would cost me something to accept, do I weigh what was said, or stay busy with the one who said it, assembling a story about how he 'really' came by it? The honest reply to a message is a reply to the message. Everything else is an exit, and this verse has already named it: injustice, and a lie.",
            "bn": "এরপর থাকে আরও কঠিন প্রশ্নটা, যা গোটা দৃশ্যের নিচে চাপা আছে। মক্কাবাসীরা কিতাব কোথা থেকে এল তা নিয়ে একটা গল্প বানিয়েছিল, যাতে কিতাব কী বলছে তার জবাব দিতে না হয়। এই স্বভাবকে আমরা যতটা দূরের ভাবতে চাই, আসলে তা ততটা দূরে নয়। যে সত্য মানতে গেলে আমার কিছু খোয়াতে হবে, তা যখন আমার কাছে আসে, আমি কি কথাটা ওজন করি? নাকি যে বলেছে তাকে নিয়েই ব্যস্ত থাকি, আর গল্প সাজাই, সে 'আসলে' এটা কোথা থেকে পেল? কোনো বার্তার সৎ জবাব হলো বার্তাটারই জবাব। বাকি সবই পালানোর পথ, আর এই আয়াত আগেই তার নাম বলে দিয়েছে: অন্যায়, আর মিথ্যা।"
          }
        ]
      }
    ]
  },
  "25:6": {
    "sections": [
      {
        "h": {
          "en": "A Reply Twelve Words Long",
          "bn": "বারো শব্দের জবাব"
        },
        "p": [
          {
            "en": "Qul anzalahu alladhi ya'lamu al-sirra fi al-samawati wa al-ard: say, He sent it down who knows the secret in the heavens and the earth. Two charges stand behind this order. In 25:4 the deniers called the Qur'an a lie invented with other people's help, and in 25:5 old legends dictated morning and evening. The reflection on 25:4 follows who said it and whom they meant. Here the whole answer, closing names included, takes twelve Arabic words, and al-Baghawi introduces it simply as a reply to them.",
            "bn": "কুল আনযালাহুল্লাযী ইয়ালামুস সিররা ফিস সামাওয়াতি ওয়াল আরদ: বলুন, এটি নাযিল করেছেন তিনি, যিনি আসমান ও যমীনের গোপন কথা জানেন। এই আদেশের পেছনে আছে দুটি অভিযোগ। ২৫:৪ আয়াতে অস্বীকারকারীরা কুরআনকে বলেছিল অন্যদের সাহায্যে বানানো মিথ্যা, আর ২৫:৫ আয়াতে সকাল-সন্ধ্যা পড়ে শোনানো পুরোনো কাহিনি। কে বলেছিল, কাদের কথা বোঝাতে চেয়েছিল, তা আছে ২৫:৪ আয়াতের আলোচনায়। এখানে শেষের দুই নামসহ পুরো জবাব আরবিতে মাত্র বারোটি শব্দ। বাগাভী এর পরিচয় দেন এক কথায়: তাদের জবাব।"
          },
          {
            "en": "At-Tabari writes the reply out in full. Say, Muhammad, to these idolaters of your people who deny the signs of Allah: the matter is not as you say, that this Qur'an is legends of the ancients and that Muhammad ﷺ invented it with the help of others. Rather it is the truth, and it was sent down by the Lord who knows the secret of whoever is in the heavens and whoever is on the earth, from whom nothing is hidden. The denial is brief. The weight falls on who sent it.",
            "bn": "তাবারী জবাবটি পুরো খুলে লেখেন। হে মুহাম্মাদ, আপনার কওমের যে মুশরিকরা আল্লাহর আয়াতকে মিথ্যা বলছে, তাদের বলুন: ব্যাপারটা তোমরা যেমন বলছ তেমন নয়। এ কুরআন আগের যুগের কাহিনি নয়, মুহাম্মাদ ﷺ অন্যদের সাহায্যে এটি বানিয়েও নেননি। বরং এটি সত্য। এটি নাযিল করেছেন সেই রব, যিনি আসমানে যারা আছে আর যমীনে যারা আছে সবার গোপন কথা জানেন, যাঁর কাছে কিছুই লুকানো নেই। অস্বীকারের জবাব এখানে সংক্ষিপ্ত। জোরটা পড়েছে কে নাযিল করেছেন তার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sender Needs No Tutor",
          "bn": "যাঁর কোনো শিক্ষক লাগে না"
        },
        "p": [
          {
            "en": "The verse could have named the Sender in many ways. It chose His knowledge, and al-Qurtubi explains how that choice meets the charge. The One who sent this Qur'an down knows the secret, he writes, so He is the Knower of the unseen, and He does not need a teacher: fa-la yahtaju ila mu'allim. The accusers had pictured a chain of human instruction, someone who knew the old stories reading them to someone who did not. The reply traces the Book to a knowledge that was never taught by anyone.",
            "bn": "যিনি নাযিল করেছেন, তাঁর পরিচয় আয়াতটি নানাভাবে দিতে পারত। বেছে নিয়েছে তাঁর জ্ঞানের কথা। এই বাছাই অভিযোগের জবাব হয় কীভাবে, কুরতুবী তা বুঝিয়ে দেন। তিনি লেখেন, এ কুরআন যিনি নাযিল করেছেন তিনি গোপন কথা জানেন, তাই তিনি গায়েবের জ্ঞানী, আর তাঁর কোনো শিক্ষকের দরকার নেই: ফালা ইয়াহতাজু ইলা মুআল্লিম। অভিযোগকারীরা কল্পনা করেছিল মানুষের কাছে মানুষের শেখার এক ধারা, যেখানে পুরোনো কাহিনি জানা কেউ তা পড়ে শোনাচ্ছে এমন একজনকে, যে জানে না। জবাব কিতাবটিকে নিয়ে যায় এমন এক জ্ঞানের কাছে, যা কারও কাছ থেকে শেখা নয়।"
          },
          {
            "en": "He then asks why the verse mentions the secret and leaves out what is said openly. His answer is one line: whoever knows the secret knows the open all the more. Naming the harder thing covers the easier one. As-Sa'di reaches the same breadth by listing both sides: He whose knowledge encompasses what is in the heavens and what is on the earth, the unseen and the seen, the spoken aloud and the secret. The same pairing of open speech and secret is treated at length in the reflection on 20:7 and 20:8.",
            "bn": "এরপর তিনি একটি প্রশ্নের জবাব দেন: আয়াতে গোপন কথার উল্লেখ আছে, প্রকাশ্য কথার নেই কেন? জবাব এক লাইনের। যিনি গোপনটা জানেন, প্রকাশ্যটা তো তিনি আরও ভালো জানেন। কঠিনটার নাম নিলে সহজটা আপনিই এসে যায়। সা'দী একই ব্যাপ্তি বোঝান দুই দিকই গুনে গুনে বলে। আসমানে যা আছে আর যমীনে যা আছে সবই তাঁর জ্ঞানের ঘেরে: গায়েব ও দৃশ্য, প্রকাশ্য ও গোপন। জোরে বলা কথা আর গোপন কথার এই জোড়া নিয়ে বিস্তারিত আলোচনা আছে ২০:৭ ও ২০:৮ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Secret Is Meant?",
          "bn": "কার গোপন কথা?"
        },
        "p": [
          {
            "en": "What exactly is al-sirr here? The commentators give glosses of different width. Al-Baghawi has a single word for it: al-ghayb, the unseen. At-Tabari reads it through persons, the secret of those in the heavens and those on the earth, and he supports this with a chain to Ibn Jurayj, whose gloss is: what the people of the earth and the people of heaven keep secret. On the first reading the secret is whatever lies out of sight. On the second it is something a creature is holding back.",
            "bn": "এখানে আস-সির্‌র বলতে ঠিক কী বোঝানো হচ্ছে? তাফসীরকারদের ব্যাখ্যা কোথাও চওড়া, কোথাও সুনির্দিষ্ট। বাগাভী এক শব্দে বলেন: আল-গাইব, অদৃশ্য। তাবারী কথাটা ধরেন গোপন যারা রাখে তাদের দিক থেকে: আসমানে যারা আছে আর যমীনে যারা আছে, তাদের গোপন কথা। এর পক্ষে তিনি সনদসহ ইবন জুরাইজের ব্যাখ্যা আনেন: যমীনবাসী ও আসমানবাসী যা গোপন রাখে। প্রথম অর্থে গোপন মানে যা কিছু চোখের আড়ালে। দ্বিতীয় অর্থে গোপন হলো তা, যা কোনো সৃষ্টি নিজের মধ্যে চেপে রাখছে।"
          },
          {
            "en": "Ibn Kathir holds the two together. Allah knows the unseen of the heavens and the earth, he says, and He knows the sara'ir, the inner secrets, just as He knows outward things. The Muyassar does not single out the secret at all, and speaks of a knowledge that encompasses everything in the heavens and the earth. None of them presents his gloss as a rebuttal of another. They differ in where they stand to look: at the hidden world as a whole, or at the hidden part of each being in it.",
            "bn": "ইবন কাসীর দুটিকে একসঙ্গে রাখেন। তাঁর কথায়, আল্লাহ আসমান ও যমীনের গায়েব জানেন, আর মনের ভেতরের গোপন বিষয় সারাইরও জানেন, ঠিক যেমন জানেন বাইরের বিষয়। মুয়াসসার গোপনের কথা আলাদা করে তোলেই না। সেখানে আছে এমন এক জ্ঞানের কথা, যা আসমান ও যমীনের সবকিছুকে ঘিরে আছে। কেউই নিজের ব্যাখ্যা দিয়ে অন্যেরটা খণ্ডন করছেন না। তফাত শুধু তাকানোর জায়গায়। কেউ দেখছেন গোটা অদৃশ্য জগৎ, কেউ দেখছেন তার ভেতরের প্রত্যেকের লুকানো দিকটুকু।"
          }
        ]
      },
      {
        "h": {
          "en": "If It Had Been Borrowed",
          "bn": "যদি ধার করা হতো"
        },
        "p": [
          {
            "en": "Al-Qurtubi goes on to test the borrowing charge on its own terms, with two arguments. First, if the Qur'an had been taken from the People of the Book and others, it would not have gone beyond what they had. Yet it came with kinds of knowledge, funun, that lie outside their material. So it was not taken from there. The point is about content: a copy cannot hold more than its original, and a reader who suspects copying should be able to say where the surplus came from.",
            "bn": "কুরতুবী এরপর ধার করার অভিযোগটাকে তার নিজের শর্তেই যাচাই করেন, দুটি যুক্তি দিয়ে। প্রথমত, কুরআন যদি আহলে কিতাব ও অন্যদের কাছ থেকে নেওয়া হতো, তবে তাদের কাছে যা ছিল তার বেশি কিছু এতে থাকত না। অথচ এতে এসেছে জ্ঞানের এমন নানা শাখা, ফুনূন, যা তাদের ভান্ডারের বাইরে। কাজেই এটি সেখান থেকে নেওয়া নয়। যুক্তিটা বিষয়বস্তু নিয়ে। নকলে তো আসলের চেয়ে বেশি থাকতে পারে না। যে নকলের সন্দেহ করে, বাড়তিটুকু কোথা থেকে এল সেটা তাকেই বলতে হবে।"
          },
          {
            "en": "Second, had it been taken from those people, the idolaters would have been as able to get it as Muhammad ﷺ was. The supposed teachers were within everyone's reach. So why did they not produce something to oppose it: fa-halla 'araduhu? With that question he closes the case, saying that their objection fails from every side. The two arguments work differently. One looks inside the Book and finds more than the alleged source could give; the other looks at the accusers and finds that they never used the source they claimed to have found.",
            "bn": "দ্বিতীয়ত, এটি যদি ওই লোকদের কাছ থেকে নেওয়া হতো, তবে মুহাম্মাদ ﷺ যেমন পেরেছেন, মুশরিকরাও তেমনি পারত। কথিত সেই শিক্ষকেরা তো সবারই নাগালে ছিল। তাহলে তারা এর মোকাবিলায় কিছু আনল না কেন: ফাহাল্লা আরাদূহু? এই প্রশ্ন দিয়েই তিনি আলোচনা গুটিয়ে বলেন, তাদের আপত্তি সব দিক থেকেই বাতিল। যুক্তি দুটির পথ আলাদা। একটি কিতাবের ভেতরে তাকিয়ে দেখে, কথিত উৎস যা দিতে পারত তার চেয়ে বেশি সেখানে আছে। অন্যটি অভিযোগকারীদের দিকে তাকিয়ে দেখে, যে উৎস খুঁজে পাওয়ার দাবি তারা করেছে, তা তারা নিজেরা কখনো কাজে লাগায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "News That Fits the Facts",
          "bn": "খবর, যা ঘটনার সঙ্গে মেলে"
        },
        "p": [
          {
            "en": "Ibn Kathir answers the word legends directly. Allah sent down the Qur'an, he says, containing news of the earlier and the later peoples, news that is true and truthful and that matches what is really there, in the past and in the future. A legend is a story whose truth nobody can vouch for. This verse puts behind the Qur'an's accounts One to whom no part of what they tell was ever hidden. The deniers were right that the Book speaks of former peoples. They were wrong about how it knows them.",
            "bn": "'কাহিনি' কথাটার সরাসরি জবাব দেন ইবন কাসীর। তিনি বলেন, আল্লাহ যে কুরআন নাযিল করেছেন তাতে আছে আগের ও পরের মানুষদের খবর। সে খবর হক ও সত্য, অতীতে হোক বা ভবিষ্যতে, বাস্তবের সঙ্গে তা মিলে যায়। কাহিনি হলো এমন গল্প, যার সত্যতার জামিন কেউ হতে পারে না। আর এ আয়াত কুরআনের বিবরণের পেছনে দাঁড় করায় এমন একজনকে, যাঁর কাছে এসব ঘটনার কোনো অংশ কখনো গোপন ছিল না। কিতাবে আগের জাতিদের কথা আছে, অস্বীকারকারীদের এটুকু কথা ঠিক। কিতাব সেসব জানে কীভাবে, ভুলটা তাদের সেখানে।"
          },
          {
            "en": "Ma'arif al-Qur'an, commenting on 25:6 to 25:8 together, reads the reply as pointing to the Qur'an itself: its many subjects could be handled only by One who knows everything, hidden or exposed. It adds that the Arabs, known for their eloquence, were challenged to match a surah and did not; the reflections on 11:13 and 17:88 take up that challenge. As-Sa'di hears an invitation as well. Mentioning Allah's all-embracing knowledge alerts them and urges them to ponder the Qur'an, for had they pondered it they would have seen in it, of His knowledge and rulings, what proves its source.",
            "bn": "মাআরিফুল কুরআন ২৫:৬ থেকে ২৫:৮ আয়াতের আলোচনা একসঙ্গে করেছে। সেখানে বলা হয়, জবাবটি খোদ কুরআনের দিকেই ইশারা করে। এর এত রকম বিষয় নিয়ে কথা বলা কেবল তাঁর পক্ষেই সম্ভব, যিনি গোপন ও প্রকাশ্য সব জানেন। আরও বলা হয়, ভাষার দক্ষতায় বিখ্যাত আরবদের একটি সূরার সমকক্ষ আনতে বলা হয়েছিল, তারা আনেনি। সেই চ্যালেঞ্জের কথা আছে ১১:১৩ ও ১৭:৮৮ আয়াতের আলোচনায়। সা'দী এখানে একটি দাওয়াতও শোনেন। আল্লাহর সর্বব্যাপী জ্ঞানের কথা তাদের সজাগ করে, কুরআন নিয়ে ভাবতে ডাকে। ভাবলে তারা এতে তাঁর জ্ঞান ও বিধানের এমন কিছু দেখত, যা এর উৎস প্রমাণ করে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "He Knew, and Still Supported Him",
          "bn": "সব জেনেও তাঁকে সাহায্য করলেন"
        },
        "p": [
          {
            "en": "As-Sa'di finds a further proof in the same clause and calls it the way the argument is established against them. The One who sent the Book down has knowledge that encompasses everything. It is therefore impossible, he says, that a created being should forge this Qur'an in His name and say it is from Allah when it is not, while Allah knows it all and yet supports him and helps him against his enemies. As we understand it, a forger can hope to succeed only where the person he misquotes does not know.",
            "bn": "একই বাক্যাংশে সা'দী আরেকটি প্রমাণ পান। তাঁর ভাষায়, তাদের বিরুদ্ধে দলিল দাঁড়ায় এভাবেই। কিতাব যিনি নাযিল করেছেন, তাঁর জ্ঞান সবকিছুকে ঘিরে আছে। তাই এটা অসম্ভব যে কোনো সৃষ্টি এই কুরআন নিজে বানিয়ে আল্লাহর নামে চালিয়ে দেবে, বলবে এটি আল্লাহর কাছ থেকে, অথচ তা নয়; আর আল্লাহ সব জেনেও তাকে শক্তি জোগাবেন, শত্রুদের বিরুদ্ধে সাহায্য করবেন। আমরা যতটুকু বুঝি, কারও নামে মিথ্যা কথা চালানো লোক সফল হওয়ার আশা করতে পারে কেবল তখনই, যখন যার নামে চালাচ্ছে সে কিছুই জানে না।"
          },
          {
            "en": "He also sets beside this verse a passage from another surah, 26:192 to 26:194, where the Qur'an is called a revelation from the Lord of the worlds, brought down by the Trustworthy Spirit upon the Prophet's ﷺ heart. That passage fills in what this verse leaves short: here we are told who sent it, there also who carried it and where it came to rest. The reflection on 26:193 stays with that descent, and the one on 46:8 shows as-Sa'di making a similar argument when the charge of forgery returns.",
            "bn": "এ আয়াতের পাশে তিনি অন্য সূরার একটি অংশ রাখেন, ২৬:১৯২ থেকে ২৬:১৯৪। সেখানে কুরআনকে বলা হয়েছে সারা জাহানের রবের নাযিল করা কিতাব, যা বিশ্বস্ত রূহ নবী ﷺ-এর অন্তরে নিয়ে নেমেছেন। এ আয়াতে যা সংক্ষেপে আছে, ওই অংশ তা ভরে দেয়। এখানে জানা গেল কে পাঠিয়েছেন। সেখানে আরও জানা গেল কে বয়ে এনেছেন আর কোথায় এসে পৌঁছেছে। সেই নেমে আসার কথা আছে ২৬:১৯৩ আয়াতের আলোচনায়। আর বানিয়ে বলার অভিযোগ যখন আবার ওঠে, সা'দী তখন কাছাকাছি এক যুক্তি দেন, তা আছে ৪৬:৮ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Their Hearts Had Settled",
          "bn": "অন্তরে যা ঠিক করা ছিল"
        },
        "p": [
          {
            "en": "At-Tabari does not leave the knowledge of secrets as a proof only. He continues: Allah keeps count of that against His creatures, and He will repay them for what their hearts resolved on and what they concealed within themselves. So the clause that defends the Book also turns towards those attacking it. Ibn Kathir says of them, in his comment on the verses just before this, that they knew in themselves that what they were claiming was false. If so, the secret known in the heavens and the earth includes theirs.",
            "bn": "গোপন জানার কথাটাকে তাবারী শুধু প্রমাণ হিসেবে রেখে দেন না। তিনি এগিয়ে বলেন, আল্লাহ সৃষ্টির এসব কিছুর হিসাব রাখছেন। তাদের অন্তর যা সংকল্প করেছে আর মনের ভেতরে যা লুকিয়ে রেখেছে, তার প্রতিদান তিনি দেবেন। যে বাক্য কিতাবের পক্ষে দাঁড়ায়, সেটাই তাই ঘুরে তাকায় আক্রমণকারীদের দিকে। ঠিক আগের আয়াতগুলোর আলোচনায় ইবন কাসীর তাদের সম্পর্কে বলেন, নিজেদের দাবি যে মিথ্যা, তারা মনে মনে তা জানত। তা-ই যদি হয়, আসমান ও যমীনের যে গোপন কথা আল্লাহ জানেন, তার মধ্যে তাদের এই গোপন কথাটাও আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Forgiving Toward Whom?",
          "bn": "এই ক্ষমা কাদের জন্য?"
        },
        "p": [
          {
            "en": "Innahu kana ghafuran rahima: He is ever Forgiving, Merciful. Here the commentators part. Al-Qurtubi reads the names as meant for those close to Him: forgiving to His awliya', merciful to them. The Muyassar reads them with the wrongdoers in view: forgiving to whoever repents of sins, and merciful to them in that He did not hurry their punishment. Ibn Kathir hears a call to the deniers themselves to repent, which the reflection on 25:4 has already told. The difference is real, and this page leaves it standing.",
            "bn": "ইন্নাহূ কানা গাফূরার রাহীমা: নিশ্চয়ই তিনি ক্ষমাশীল, দয়ালু। এখানে এসে তাফসীরকারদের মত আলাদা হয়। কুরতুবীর মতে নাম দুটি তাঁর আপনজনদের জন্য: তিনি তাঁর আউলিয়াদের প্রতি ক্ষমাশীল, তাদের প্রতি দয়ালু। মুয়াসসারের দৃষ্টি গুনাহগারদের দিকে: যে গুনাহ থেকে তওবা করে তার প্রতি তিনি ক্ষমাশীল, আর দয়ালু এই অর্থে যে তাদের শাস্তি দিতে তাড়াহুড়া করেননি। ইবন কাসীর এতে খোদ অস্বীকারকারীদের জন্যই তওবার ডাক শোনেন। সে কথা ২৫:৪ আয়াতের আলোচনায় বলা হয়েছে। পার্থক্যটা সত্যিকারের, আমরা তা যেমন আছে তেমনই রাখছি।"
          },
          {
            "en": "At-Tabari rests on the verb. Kana, in his paraphrase, is lam yazal: He has never ceased to pardon His creatures and have mercy on them, favouring them with His forgiveness. Then he draws the consequence in direct address: because that is His way with His creation, He gives you respite, you who said what you said of falsehood and did what you did of disbelief. In this reading the two names explain a silence. The accusers had spoken, and nothing had struck them. That was His mercy at work, and no sign that He had not heard.",
            "bn": "তাবারী ভর দেন ক্রিয়াটির উপর। 'কানা' শব্দের মর্ম তিনি বলেন 'লাম ইয়াযাল': তিনি বরাবরই সৃষ্টিকে মাফ করে আসছেন, তাদের দয়া করে আসছেন, নিজের ক্ষমা দিয়ে তাদের উপর অনুগ্রহ করছেন। তারপর সরাসরি তাদের ডেকে ফলটা বলেন। সৃষ্টির সঙ্গে এটাই তাঁর রীতি, তাই তিনি তোমাদের অবকাশ দিচ্ছেন, তোমরা যারা এমন মিথ্যা বলেছ আর এমন কুফরি করেছ। এ ব্যাখ্যায় নাম দুটি একটি নীরবতার কারণ জানায়। অভিযোগকারীরা কথা বলে ফেলেছে, অথচ তাদের উপর কিছু নেমে আসেনি। এ ছিল তাঁর দয়া। তিনি শোনেননি, ব্যাপারটা এমন নয়।"
          },
          {
            "en": "As-Sa'di gives the fullest account of rahim. He was merciful to them in not hastening a punishment they had earned; in accepting their repentance after acts of disobedience; in wiping out the wrongs that went before; in accepting their good deeds; and in restoring whoever returns after running away to the state of those who obey. The last item reaches furthest. On this account a person who comes back is not kept at the edge as a former enemy. He is given the place of the obedient.",
            "bn": "'রহীম' নামের সবচেয়ে বিস্তারিত ব্যাখ্যা দেন সা'দী। তাদের প্রতি আল্লাহর দয়া কোথায় কোথায়? শাস্তি পাওনা হয়ে গেলেও তিনি তা দিতে তাড়াহুড়া করেননি। নাফরমানির পরেও তাদের তওবা কবুল করেছেন। আগের গুনাহ মুছে দিয়েছেন। নেক আমল কবুল করেছেন। আর যে পালিয়ে গিয়ে আবার ফিরে আসে, তাকে ফিরিয়ে দিয়েছেন অনুগতদের অবস্থায়। শেষ কথাটাই সবচেয়ে দূর পর্যন্ত যায়। এ ব্যাখ্যায়, যে ফিরে আসে তাকে সাবেক শত্রু বলে এক কোণে ফেলে রাখা হয় না। সে জায়গা পায় অনুগতদের কাতারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Known Completely, Invited Anyway",
          "bn": "সব জানা, তবু ডাক আসে"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a hadith or an occasion of revelation to this verse. A sound narration on a wider theme sits close to its ending, though it is not tied to it: Sahih al-Bukhari 7378, from Abu Musa al-Ash'ari (RA), on Allah's patience with the hurtful things people say of Him while He keeps them well and provides for them. Its wording is in the reflection on 10:68.",
            "bn": "এখানে যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস বা নাযিলের উপলক্ষ জুড়ে দেয়নি। তবে বড় পরিসরের একটি সহীহ বর্ণনা এর শেষ কথার কাছাকাছি, যদিও তা এ আয়াতের সঙ্গে যুক্ত নয়। সেটি সহীহ বুখারীর ৭৩৭৮ নম্বর হাদীস, আবু মূসা আশআরী (রাঃ) থেকে। মানুষ আল্লাহ সম্পর্কে কষ্টদায়ক কথা বলে, তবু তিনি ধৈর্য ধরেন, তাদের সুস্থ রাখেন, রিযিক দেন, হাদীসটির বিষয় এই। এর পুরো ভাষ্য আছে ১০:৬৮ আয়াতের আলোচনায়।"
          },
          {
            "en": "The verse answers what certain idolaters of Makkah said about the Qur'an. It describes them and licenses nothing against any living person or community, and it gives no one the power to read another's hidden motives, since that knowledge is exactly what it reserves for Allah. What it leaves a reader with is personal. The One who sent this Book knows why I open it and why I put it off. The same sentence says He has always been Forgiving and Merciful. What would I tell Him, if I stopped explaining myself?",
            "bn": "কুরআন নিয়ে মক্কার কিছু মুশরিক যা বলেছিল, এ আয়াত তার জবাব। এটি তাদের কথা বর্ণনা করে, আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুর অনুমতি দেয় না। অন্যের মনের গোপন মতলব পড়ে ফেলার অধিকারও কাউকে দেয় না, কারণ ঠিক এই জ্ঞানটাই আয়াত আল্লাহর জন্য রেখে দিয়েছে। পাঠকের জন্য যা থাকে তা একান্ত নিজের। এ কিতাব যিনি পাঠিয়েছেন, তিনি জানেন আমি কেন এটি খুলি, আর কেন খুলতে দেরি করি। সেই একই আয়াত বলছে, তিনি বরাবরই ক্ষমাশীল, দয়ালু। নিজের পক্ষে সাফাই দেওয়া থামালে আমি তাঁকে কী বলতাম?"
          }
        ]
      }
    ]
  },
  "25:7": {
    "sections": [
      {
        "h": {
          "en": "From the Book to the Man",
          "bn": "কিতাব থেকে বাহকের দিকে"
        },
        "p": [
          {
            "en": "The verses just before this were about the Book. In 25:4 and 25:5 the deniers called the Qur'an a lie he had invented with others' help, and old legends read out to him morning and evening; 25:6 answered that it was sent down by Him who knows every secret in the heavens and the earth. Now wa-qalu, and they said, opens a new front. Al-Qurtubi calls it another of their attacks and says the pronoun refers to Quraysh. The target is no longer the message but the man who brings it.",
            "bn": "আগের আয়াতগুলোর বিষয় ছিল কিতাব। ২৫:৪ ও ২৫:৫ আয়াতে অস্বীকারকারীরা বলেছিল, কুরআন তাঁর বানানো মিথ্যা, অন্যরা এতে সাহায্য করেছে, এ হলো সকাল-সন্ধ্যা পড়ে শোনানো আগের যুগের কাহিনি। ২৫:৬ আয়াত জবাব দিয়েছে, এটি নাযিল করেছেন তিনি, যিনি আসমান ও যমীনের সব গোপন কথা জানেন। এবার ওয়া কালূ, অর্থাৎ 'আর তারা বলল', দিয়ে শুরু হলো নতুন আক্রমণ। কুরতুবী একে বলেন তাদের আরেকটি আঘাত, আর জানান যে এখানে 'তারা' মানে কুরাইশ। নিশানা এখন আর বাণী নয়, বাণীর বাহক।"
          },
          {
            "en": "At-Tabari and al-Muyassar call the speakers the idolaters, al-mushrikun, and both gloss this messenger with the scorn it carried: this one who claims to be God's messenger, or in at-Tabari's words, who claims that God sent him to us. As-Sa'di hears the same note. The words ma li-hadha ar-rasul, he says, were spoken tahakkuman minhum wa-istihza'an, in mockery and ridicule, as if to say: what is the matter with this one who has claimed the mission? They give him the title of messenger only in order to throw it back at him.",
            "bn": "তাবারী ও মুয়াসসার বক্তাদের বলেন মুশরিক, আর দুজনেই 'এই রসূল' কথাটার ব্যাখ্যায় এর ভেতরের তাচ্ছিল্যটা খুলে দেন: এই লোক, যে নিজেকে আল্লাহর রসূল বলে দাবি করে। তাবারীর ভাষায়, যে দাবি করে আল্লাহ তাকে আমাদের কাছে পাঠিয়েছেন। সা'দীও একই সুর শোনেন। তাঁর মতে মা লি-হাযার রসূল কথাটা তারা বলেছিল ঠাট্টা আর বিদ্রূপ করে, তাহাক্কুমান মিনহুম ওয়াস্তিহযাআন। ভাবখানা এমন: যে লোক রিসালাতের দাবি করেছে, তার আবার হলোটা কী? রসূল উপাধিটা তারা মুখে আনে শুধু তাঁর দিকে ছুড়ে মারার জন্য।"
          },
          {
            "en": "Ibn Kathir names what lies under the complaint. God is telling us, he writes, of the disbelievers' obstinacy, their stubbornness and their denial of the truth with no proof or evidence on their side; they merely made excuses with these words, innama ta'allalu. The difference matters for reading the verse. An argument can be weighed and answered on its merits. A pretext is offered by someone who has already decided, and its real work is to cover a refusal that came before it.",
            "bn": "অভিযোগের নিচে কী আছে, ইবন কাসীর তার নাম বলে দেন। তিনি লেখেন, আল্লাহ এখানে কাফিরদের জেদ, একগুঁয়েমি আর সত্যকে মিথ্যা বলার কথা জানাচ্ছেন। তাদের হাতে কোনো প্রমাণ বা দলিল ছিল না। এ কথাগুলো ছিল নিছক বাহানা, ইন্নামা তাআল্লালূ। আয়াতটা বুঝতে এই পার্থক্য জরুরি। যুক্তি হলে তা ওজন করা যায়, জবাব দেওয়া যায়। বাহানা আসে তার কাছ থেকে, যে আগেই মন ঠিক করে ফেলেছে। আগে থেকে নেওয়া অস্বীকারটাকে ঢেকে রাখাই বাহানার আসল কাজ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Gathering Behind the Ka'ba",
          "bn": "কাবার পেছনে এক বৈঠক"
        },
        "p": [
          {
            "en": "At-Tabari opens with a report he introduces as dhukira, it is mentioned: that this verse and the next came down about what the idolaters of his people said to the Prophet ﷺ on the night their nobles gathered behind the Ka'ba, put proposals to him and asked him for signs. He gives it a chain through Ibn Ishaq to Ibn 'Abbas, and the chain as he writes it carries a doubt over one link, from Sa'id ibn Jubayr or 'Ikrima. At-Tabari attaches no grading to it.",
            "bn": "তাবারী শুরু করেন একটি বর্ণনা দিয়ে, যার ভূমিকায় তিনি লেখেন যুকিরা, অর্থাৎ 'উল্লেখ করা হয়'। বর্ণনাটি বলে, এ আয়াত ও পরের আয়াত নাযিল হয়েছিল এক রাতের প্রসঙ্গে। সে রাতে কাবার পেছনে তাঁর কওমের মুশরিক নেতারা জড়ো হয়ে নবী ﷺ-এর সামনে নানা প্রস্তাব রাখে এবং নিদর্শন চায়। তাবারী এর সনদ দেন ইবন ইসহাক হয়ে ইবন আব্বাস (রাঃ) পর্যন্ত। তাঁর লেখা সনদেই এক জায়গায় সংশয় আছে: সাঈদ ইবন জুবাইর, নাকি ইকরিমা। তাবারী বর্ণনাটির মান নিয়ে কিছু বলেননি।"
          },
          {
            "en": "The topic of that report is a list of demands. Beside the signs they had asked for, which at-Tabari says God mentions in Surat Bani Isra'il, that is 17:90 to 17:93, they told him to ask his Lord for an angel to confirm him, and for palaces, gardens and treasures, since he stood in the markets seeking a living as they did. The report then records his answer. Because it reaches us only through this ungraded chain, we leave his words unquoted and build nothing on them.",
            "bn": "সেই বর্ণনার বিষয় একগুচ্ছ দাবি। যেসব নিদর্শন তারা চেয়েছিল, তাবারী বলেন সেগুলোর কথা আল্লাহ সূরা বনী ইসরাঈলে উল্লেখ করেছেন, অর্থাৎ ১৭:৯০ থেকে ১৭:৯৩ আয়াতে। তার সঙ্গে তারা বলে, আপনার রবের কাছে চান যেন তিনি আপনাকে সত্যায়ন করার জন্য একজন ফেরেশতা পাঠান, আর প্রাসাদ, বাগান ও ধনভান্ডার দেন। কারণ আপনি তো আমাদের মতোই জীবিকার খোঁজে বাজারে দাঁড়ান। এরপর বর্ণনায় তাঁর জবাবও আছে। কিন্তু তা আমাদের কাছে এসেছে কেবল এই মানহীন সনদে, তাই তাঁর কথাগুলো আমরা উদ্ধৃত করছি না, তার উপর কিছু দাঁড় করাচ্ছিও না।"
          },
          {
            "en": "Al-Qurtubi tells the setting from another source. Quraysh, he says, had a well-known session with the Prophet ﷺ, related by Ibn Ishaq in the Sira and by others. In its gist their chiefs, 'Utba ibn Rabi'a among them, offered to make him their leader if he wanted rank, and to pool their wealth for him if he wanted money. When he refused, they turned to arguing and said: what is wrong with you, God's messenger, that you eat food and stand in the markets? None of the tafsir here attaches a sound hadith to the verse; these reports give its setting only.",
            "bn": "কুরতুবী প্রেক্ষাপটটা বলেন আরেক সূত্র থেকে। তিনি জানান, নবী ﷺ-এর সঙ্গে কুরাইশের একটি বৈঠক প্রসিদ্ধ ছিল, যা ইবন ইসহাক সীরাতে এবং আরও অনেকে বর্ণনা করেছেন। তার সারকথা হলো, উতবা ইবন রাবীআসহ তাদের সর্দাররা প্রস্তাব দেয়: নেতৃত্ব চাইলে আপনাকে আমাদের নেতা বানাব, সম্পদ চাইলে সবার সম্পদ জড়ো করে আপনাকে দেব। তিনি রাজি না হওয়ায় তারা তর্কে নামে আর বলে, আপনি আল্লাহর রসূল হয়ে খাবার খান, বাজারে দাঁড়ান, আপনার হলোটা কী? এখানকার কোনো তাফসীর এ আয়াতের সঙ্গে কোনো সহীহ হাদীস জোড়েনি। এসব বর্ণনা শুধু প্রেক্ষাপট জানায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Hunger Held Against Him",
          "bn": "খিদেও হলো অভিযোগ"
        },
        "p": [
          {
            "en": "Ya'kulu at-ta'am, he eats food. Every commentator here hears in it the same comparison. At-Tabari: he eats food as we eat. Al-Baghawi: as we ourselves eat. Al-Muyassar: he eats food like us. Ibn Kathir completes the thought: they meant that he eats as we eat, and needs food as we need it. The complaint is not that eating is shameful in itself. It is that need sets him on their level, and they could not picture a messenger of God standing there.",
            "bn": "ইয়া'কুলুত তাআম, সে খাবার খায়। এখানকার সব তাফসীরকার এতে একই তুলনা শোনেন। তাবারী বলেন, আমরা যেমন খাই, সেও তেমন খায়। বাগাভী বলেন, ঠিক যেমন আমরা নিজেরা খাই। মুয়াসসারের কথায়, আমাদের মতোই খাবার খায়। ইবন কাসীর কথাটা পূর্ণ করেন: তারা বোঝাতে চেয়েছিল, সে আমাদের মতো খায়, আর আমাদের মতোই খাবারের মুখাপেক্ষী। খাওয়াটা নিজে লজ্জার, আপত্তি সেটা নয়। আপত্তি হলো, অভাব তাঁকে তাদের সারিতে নামিয়ে আনে। আল্লাহর রসূল সেই সারিতে দাঁড়িয়ে আছেন, এ ছবি তারা কল্পনাই করতে পারত না।"
          },
          {
            "en": "As-Sa'di and al-Qurtubi say what they wanted instead. Eating, as-Sa'di writes, is one of the marks of human beings, so why was he not an angel who eats no food and needs none of what people need? Al-Qurtubi gives the same reason for the reproach: they wanted the messenger to be an angel. So the first half of the verse is a refusal of a human messenger as such. What a mother, a farmer or a beggar shares with him, the need to eat, was offered as proof that he could not be sent.",
            "bn": "তারা আসলে কী চেয়েছিল, সা'দী ও কুরতুবী তা বলেন। সা'দী লেখেন, খাবার খাওয়া মানুষের বৈশিষ্ট্য। তাই তাদের প্রশ্ন, সে কেন ফেরেশতা হলো না, যে খায় না, মানুষের কোনো প্রয়োজনই যার নেই? কুরতুবীও খাওয়া নিয়ে খোঁটার একই কারণ দেন: তারা চেয়েছিল রসূল হবেন ফেরেশতা। অর্থাৎ আয়াতের প্রথম অংশে তারা মানুষ রসূলকেই নাকচ করছে। একজন মা, একজন কৃষক বা একজন ভিখারির সঙ্গে তাঁর যা মিল, সেই খাবারের প্রয়োজনকেই তারা দেখাল প্রমাণ হিসেবে যে তাঁকে পাঠানো হতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Conduct of Kings",
          "bn": "রাজাদের রীতি"
        },
        "p": [
          {
            "en": "Al-Qurtubi reads the market clause through power. They faulted his walking in the markets, he says, because they saw that the Chosroes, the Caesars and the tyrant kings held themselves above markets, while he mixed with people in their markets, commanding and forbidding them. So they reasoned: this man is seeking to rule over us, so why does he break with the conduct of kings? On this reading they took his call for a bid to rule, and then faulted him for not ruling in the manner of rulers.",
            "bn": "বাজারের কথাটা কুরতুবী পড়েন ক্ষমতার চোখে। তিনি বলেন, বাজারে হাঁটা নিয়ে তারা দোষ ধরেছিল, কারণ তারা দেখত পারস্যের কিসরা, রোমের কায়সার আর দাম্ভিক রাজারা বাজার থেকে নিজেদের দূরে রাখে। আর তিনি লোকের বাজারে তাদের সঙ্গে মিশে চলতেন, তাদের আদেশ-নিষেধ করতেন। তাই তাদের হিসাব ছিল: এ লোক আমাদের উপর কর্তৃত্ব চায়, তাহলে রাজাদের রীতি ভাঙে কেন? এই ব্যাখ্যায় তারা তাঁর দাওয়াতকে ধরে নিয়েছিল শাসনের দাবি বলে, তারপর দোষ দিয়েছিল যে তিনি শাসকদের মতো চলেন না।"
          },
          {
            "en": "Al-Baghawi puts the same thought into two Arabic words that differ by one vowel. They used to say to him, he reports, you are neither a malak nor a malik: not an angel, because you eat and an angel does not eat; and not a king, because a king does not go to market, while you go to market and do your own plain errands, tatabadhdhal. As-Sa'di holds both expectations together: they objected that he was not malakan aw malikan, an angel or a sovereign, or else a man helped by an angel.",
            "bn": "একই ভাবনা বাগাভী ধরেন এমন দুটি আরবি শব্দে, যাদের তফাত মাত্র একটি স্বরধ্বনির। তিনি জানান, তারা তাঁকে বলত: তুমি মালাকও নও, মালিকও নও। মালাক অর্থাৎ ফেরেশতা নও, কারণ তুমি খাও, আর ফেরেশতা খায় না। মালিক অর্থাৎ রাজাও নও, কারণ রাজা বাজারে যায় না, অথচ তুমি বাজারে যাও, নিজের সাধারণ কাজ নিজেই সারো, তাতাবাযযাল। সা'দী দুটো প্রত্যাশাকে একসঙ্গে রাখেন। তাঁর মতে তাদের আপত্তি ছিল, তিনি কেন মালাকান আও মালীকান, ফেরেশতা বা বাদশাহ হলেন না, অথবা কেন কোনো ফেরেশতা তাঁর সাহায্যকারী হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "An Angel Walking Beside Him",
          "bn": "পাশে হাঁটা এক ফেরেশতা"
        },
        "p": [
          {
            "en": "Lawla unzila ilayhi malakun: why has no angel been sent down to him? Ibn Kathir, at-Tabari and al-Qurtubi all gloss lawla as halla, a word of demand, why not. Al-Qurtubi adds that fa-yakuna ma'ahu nadhiran is the answer to that question, the result that would follow if the angel came. What would the angel do? For Ibn Kathir he would be a witness to the truth of what the Prophet claimed, and al-Muyassar says the same. At-Tabari makes him a warner to the people who confirms the Prophet in what he says. Al-Baghawi glosses nadhiran as da'iyan, a caller.",
            "bn": "লাওলা উনযিলা ইলাইহি মালাকুন: তার কাছে কোনো ফেরেশতা নামানো হলো না কেন? ইবন কাসীর, তাবারী ও কুরতুবী তিনজনই লাওলা-র অর্থ করেন হাল্লা, অর্থাৎ দাবির সুরে 'কেন নয়'। কুরতুবী যোগ করেন, ফা-ইয়াকূনা মাআহু নাযীরা হলো সেই প্রশ্নের জওয়াব, মানে ফেরেশতা এলে যা ঘটত। ফেরেশতা এসে কী করতেন? ইবন কাসীরের মতে তিনি হতেন সাক্ষী, যে নবী ﷺ-এর দাবি সত্য। মুয়াসসারও তা-ই বলেন। তাবারীর মতে তিনি হতেন মানুষের জন্য সতর্ককারী, যিনি নবী ﷺ-এর কথাকে সত্যায়ন করবেন। বাগাভী নাযীর-এর অর্থ করেন দাঈ, অর্থাৎ আহ্বানকারী।"
          },
          {
            "en": "As-Sa'di reads more into the request. They wanted an angel to help and assist him, he says, because in their claim he was not sufficient for the mission, and carrying it was beyond his capacity and strength. So the demand doubts the man's ability as much as his truth. Ibn Kathir sets it beside Pharaoh's words in 43:53, why were bracelets of gold not put on him, or angels sent along with him, and says the two spoke alike because their hearts were alike. The next verse, 25:8, carries the same list on, with a treasure and a garden.",
            "bn": "সা'দী দাবিটার ভেতরে আরও একটু দেখেন। তাঁর মতে তারা চেয়েছিল এমন ফেরেশতা, যে তাঁকে সাহায্য করবে, তাঁর পাশে দাঁড়াবে। কারণ তাদের ধারণায় তিনি একা রিসালাতের জন্য যথেষ্ট নন, এ দায়িত্ব বয়ে নেওয়ার সাধ্য ও শক্তি তাঁর নেই। তাহলে এ দাবি তাঁর সত্যতার মতো তাঁর সামর্থ্য নিয়েও সন্দেহ তোলে। ইবন কাসীর একে রাখেন ৪৩:৫৩ আয়াতে ফিরআউনের কথার পাশে: তাকে সোনার কাঁকন দেওয়া হলো না কেন, কিংবা তার সঙ্গে ফেরেশতারা এল না কেন? তিনি বলেন, দুই দলের কথা মিলে যায়, কারণ তাদের অন্তর একই রকম। পরের আয়াত ২৫:৮ একই তালিকা এগিয়ে নেয় ধনভান্ডার আর বাগানের দাবি দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Human by Nature, Humble by Choice",
          "bn": "স্বভাবে মানুষ, স্বেচ্ছায় বিনয়ী"
        },
        "p": [
          {
            "en": "Al-Baghawi does not leave the taunt standing. What they said, he writes, is fasid, unsound: his eating food is because he is a human being, and his walking in the markets is out of his humility, li-tawadu'ihi. That was a quality of his, and none of it is at odds with prophethood. In two clauses each half of the charge is turned around. The eating shows what he was, a man among men, and the market shows how he chose to carry himself among them. Neither is a lack in him; both are part of his honour.",
            "bn": "বাগাভী খোঁটাটাকে টিকতে দেন না। তিনি লেখেন, তাদের কথা ফাসিদ, অচল। তিনি খাবার খান, কারণ তিনি মানুষ। আর বাজারে হাঁটেন বিনয়ের কারণে, লি-তাওয়াদুইহী। এ ছিল তাঁর স্বভাবের গুণ, আর এর কোনোটাই নবুওয়াতের সঙ্গে সাংঘর্ষিক নয়। দুই বাক্যে অভিযোগের দুটো অংশই উল্টে যায়। খাওয়া দেখায় তিনি কী ছিলেন: মানুষের মাঝে একজন মানুষ। আর বাজার দেখায় তাদের মাঝে তিনি নিজেকে কীভাবে রাখতে বেছে নিয়েছিলেন। এর কোনোটাই তাঁর ঘাটতি নয়, দুটোই তাঁর মর্যাদার অংশ।"
          },
          {
            "en": "As-Sa'di answers from the Qur'an itself. In their claim, he says, walking the markets to buy and sell did not befit a messenger, yet God has said that He sent no messenger before who did not eat food and walk in the markets. That reply is 25:20, and its own article treats it at length, so it is enough here to point to it. The surah lets the complaint stand at 25:7 and 25:8, calls it a striking of likenesses that led them astray at 25:9, and at 25:10 says God could, if He willed, give him better than all they named.",
            "bn": "সা'দী জবাব দেন কুরআন থেকেই। তিনি বলেন, তাদের দাবি অনুযায়ী কেনাবেচার জন্য বাজারে হাঁটা রসূলের শোভা পায় না। অথচ আল্লাহ বলেছেন, তাঁর আগে যত রসূল পাঠানো হয়েছে, সবাই খাবার খেতেন, বাজারে হাঁটতেন। এই জবাব ২৫:২০ আয়াতে, আর সে আয়াতের নিজস্ব প্রবন্ধে বিস্তারিত আলোচনা আছে, তাই এখানে শুধু ইঙ্গিত দেওয়াই যথেষ্ট। সূরাটি অভিযোগকে ২৫:৭ ও ২৫:৮ আয়াতে বলতে দেয়। ২৫:৯ আয়াতে বলে, তারা তাঁর জন্য নানা উপমা গড়েছে, ফলে পথ হারিয়েছে। আর ২৫:১০ আয়াতে বলে, আল্লাহ চাইলে তাদের দাবির চেয়েও উত্তম কিছু তাঁকে দিতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Gentle Amid the Noise",
          "bn": "হট্টগোলের মাঝে কোমল"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws a ruling from the verse. Entering markets is permitted, he says, for trade and for seeking a living. The Prophet ﷺ entered them for his own needs, and also to remind people of God's command and His call, and to present himself to the tribes there, in the hope that God would bring them back to the truth. On this account the market was not only where he bought what he needed. It was also one of the places where he delivered his message.",
            "bn": "কুরতুবী আয়াত থেকে একটি বিধান বের করেন। তিনি বলেন, ব্যবসা ও জীবিকার খোঁজে বাজারে যাওয়া জায়েয। নবী ﷺ নিজের প্রয়োজনে বাজারে যেতেন। আবার যেতেন মানুষকে আল্লাহর হুকুম ও তাঁর দাওয়াতের কথা মনে করিয়ে দিতে, আর সেখানে আসা গোত্রগুলোর সামনে নিজেকে পেশ করতে, এই আশায় যে আল্লাহ হয়তো তাদের সত্যের দিকে ফিরিয়ে আনবেন। তাহলে বাজার শুধু তাঁর কেনাকাটার জায়গা ছিল না। বাণী পৌঁছে দেওয়ারও একটা জায়গা ছিল।"
          },
          {
            "en": "Al-Qurtubi then cites al-Bukhari on how the Prophet ﷺ was described. The report is not tied to this verse; al-Qurtubi brings it to show him in the market. Al-Bukhari records in his Sahih (no. 2125) that 'Ata' ibn Yasar asked 'Abdullah ibn 'Amr ibn al-'As (RA) about the Prophet's description in the Torah, and he recited part of it: \"You are neither discourteous, harsh Nor a noisemaker in the markets And you do not do evil to those Who do evil to you, but you deal With them with forgiveness and kindness.\"",
            "bn": "এরপর কুরতুবী বুখারী থেকে নবী ﷺ-এর বর্ণিত গুণের কথা আনেন। বর্ণনাটি এ আয়াতের সঙ্গে যুক্ত নয়। বাজারে তিনি কেমন ছিলেন, তা দেখাতেই কুরতুবী এটি আনেন। বুখারী তাঁর সহীহ গ্রন্থে (নং ২১২৫) বর্ণনা করেন, আতা ইবন ইয়াসার আবদুল্লাহ ইবন আমর ইবনুল আস (রাঃ)-কে তাওরাতে নবী ﷺ-এর বর্ণনা সম্পর্কে জিজ্ঞেস করেন। তিনি তার কিছু অংশ শোনান: \"তিনি রূঢ় নন, কঠোর নন, বাজারে চেঁচামেচি করেন না। মন্দের জবাব মন্দ দিয়ে দেন না, বরং মাফ করে দেন, ক্ষমা করেন।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "Notice what the description takes for granted. It does not say he kept away from markets; it says how he was in them: not coarse, not harsh, not raising his voice over the din of buying and selling. Al-Qurtubi adds that the Companions' trade in the markets was well known, the Muhajirun's especially, and cites Abu Hurayra (RA) in al-Bukhari (no. 118), who said that his brothers among the Muhajirun were kept busy by their dealings in the market. The place the deniers thought beneath a messenger was where his followers earned their bread.",
            "bn": "খেয়াল করুন, বর্ণনাটি কোন কথা ধরে নিয়েছে। এতে বলা হয়নি যে তিনি বাজার এড়িয়ে চলতেন। বলা হয়েছে বাজারে তিনি কেমন ছিলেন: রূঢ় নন, কঠোর নন, কেনাবেচার হট্টগোলে গলা চড়ান না। কুরতুবী যোগ করেন, বাজারে সাহাবীদের ব্যবসা সুপরিচিত ছিল, বিশেষ করে মুহাজিরদের। তিনি বুখারী (নং ১১৮) থেকে আবু হুরায়রা (রাঃ)-এর কথা আনেন: তাঁর মুহাজির ভাইয়েরা বাজারে কেনাবেচায় ব্যস্ত থাকতেন। অস্বীকারকারীরা যে জায়গাকে রসূলের অযোগ্য ভাবত, সেখানেই তাঁর অনুসারীরা রুটি-রুজি কামাতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Scale Am I Using?",
          "bn": "আমি কার দাঁড়িপাল্লায় মাপি?"
        },
        "p": [
          {
            "en": "It should be said plainly what the verse describes and what it does not. It reports a stance taken by the deniers of Quraysh in Makkah towards the Prophet ﷺ, and the surah answers that stance in its own words. It names no one living and licenses nothing against any person or community today: no contempt for those who doubt a message, and no habit of calling every questioner obstinate. Its lesson faces inward, at the scale each of us uses when a true word reaches us.",
            "bn": "কথাটা সোজাসুজি বলা দরকার, আয়াত কী বর্ণনা করে আর কী করে না। এটি জানায় মক্কায় কুরাইশের অস্বীকারকারীরা নবী ﷺ-এর ব্যাপারে কোন অবস্থান নিয়েছিল, আর সূরাটি নিজের ভাষায় তার জবাব দেয়। এতে আজকের কোনো জীবিত মানুষের নাম নেই। আজকের কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতিও এ আয়াত দেয় না। কোনো বাণী নিয়ে যার সন্দেহ আছে, তাকে তুচ্ছ করার অনুমতি নেই, প্রশ্ন করলেই কাউকে জেদি বলার অভ্যাসেরও নয়। এর শিক্ষা ভেতরের দিকে: সত্য কথা কানে এলে আমরা প্রত্যেকে কোন পাল্লায় তা মাপি।"
          },
          {
            "en": "That scale is easy to recognise. The deniers measured a messenger by his distance from need: an angel who never eats, a king who never shops. We still measure people by clothes, title, accent and income, and still listen less closely to a person who works with his hands. The verse invites the opposite habit. Eating is what a human being does, and walking the market humbly is part of what made the Prophet ﷺ an example within reach. The question it leaves is whether I can hear the truth from someone who needs bread as I do.",
            "bn": "পাল্লাটা চিনতে কষ্ট হয় না। অস্বীকারকারীরা রসূলকে মেপেছিল অভাব থেকে তাঁর দূরত্ব দিয়ে: এমন ফেরেশতা, যে কখনো খায় না, এমন রাজা, যে কখনো বাজারে যায় না। আমরাও আজ মানুষকে মাপি পোশাক, পদবি, উচ্চারণ আর আয় দিয়ে। যে নিজের হাতে খেটে খায়, তার কথায় মনোযোগ দিই কম। আয়াত উল্টো অভ্যাসের দিকে ডাকে। খাওয়া মানুষের কাজ। আর বিনয়ের সঙ্গে বাজারে হাঁটা সেই গুণের অংশ, যা নবী ﷺ-কে নাগালের মধ্যের আদর্শ বানিয়েছে। প্রশ্ন থেকে যায়: যে মানুষ আমার মতোই রুটির মুখাপেক্ষী, তার মুখ থেকে কি আমি সত্য শুনতে পারি?"
          }
        ]
      }
    ]
  },
  "25:8": {
    "sections": [
      {
        "h": {
          "en": "The Test They Set",
          "bn": "যে মাপকাঠি তারা বসাল"
        },
        "p": [
          {
            "en": "The disbelievers of Makkah had a standard for what a messenger should look like, and this man failed it. In 25:7 they complain: what is this messenger that eats food and walks in the markets? A true envoy of God, to their minds, should not need bread and should not haggle for a living. Al-Muyassar renders the objection plainly: he eats as we eat and walks the markets seeking his livelihood. So they asked that an angel be sent down with him, a visible warner to vouch for his claim.",
            "bn": "মক্কার অবিশ্বাসীদের মনে একজন রাসূল কেমন হবেন তার একটা মাপকাঠি ছিল, আর এই মানুষটি সে মাপে মিলল না। ২৫:৭ আয়াতে তারা আপত্তি তোলে: এ কেমন রাসূল, যে খাবার খায় আর হাটে-বাজারে হেঁটে বেড়ায়? তাদের ধারণায় আল্লাহর সত্যিকারের দূতের রুটির দরকার হওয়ার কথা নয়, জীবিকার জন্য দরদাম করার কথা নয়। মুয়াসসার তাদের আপত্তি সোজা কথায় তুলে ধরে: সে আমাদের মতোই খায়, আর রিজিকের খোঁজে বাজারে ঘোরে। তাই তারা দাবি করে, তার সঙ্গে একজন ফেরেশতা নেমে আসুক, চোখে দেখা এক সতর্ককারী, যে তার দাবির সাক্ষী হবে।"
          },
          {
            "en": "Then comes 25:8 with two more demands. Or why is a treasure not cast down to him, or a garden given him to eat from? Ibn Kathir sets these beside Pharaoh's taunt in 43:53, why are golden bracelets not thrown on him, or angels sent along with him. The mind is the same across the two scenes: measure the messenger by wealth and spectacle, and if the grandeur is missing, refuse the message. The verse gathers their tests into one list so that we can see the error whole.",
            "bn": "এরপর ২৫:৮ আয়াতে আরও দুটি দাবি: তার কাছে ধন-ভান্ডার ফেলা হয় না কেন, কিংবা তার একটা বাগান হয় না কেন, যা থেকে সে খাবে? ইবন কাসীর এ দাবিগুলোকে রাখেন ৪৩:৫৩ আয়াতে ফেরাউনের টিটকারির পাশে: তার গায়ে সোনার কাঁকন পরানো হলো না কেন, বা তার সঙ্গে ফেরেশতারা এল না কেন? দুই দৃশ্যেই মানসিকতা একই: রাসূলকে মাপো ধন আর জাঁকজমক দিয়ে, আর সেই জাঁক না থাকলে বার্তাটাই নাকচ করো। আয়াতটি তাদের এই সব শর্ত এক তালিকায় সাজিয়ে দেয়, যাতে ভুলটা আমরা পুরোটা একবারে দেখতে পাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Treasure Out of the Sky",
          "bn": "আসমান থেকে ধন-ভান্ডার"
        },
        "p": [
          {
            "en": "Take the treasure first. Al-Baghawi explains it as a treasure sent down on him from the sky, one he could spend, so that he would not have to go back and forth working for his keep. As-Sa'di sharpens it to wealth gathered without effort, mal majmu' min ghayri ta'ab. Their picture of a prophet is a man lifted above ordinary need, funded from heaven, never seen bargaining in a market. Ibn Kathir reads the treasure the same way, as money he could spend from.",
            "bn": "আগে ধন-ভান্ডারের কথা ধরুন। বাগাভী বলেন, এ হলো আসমান থেকে তার উপর নেমে আসা এক ধন, যা সে খরচ করতে পারবে, ফলে রুজির জন্য তাকে আর ছোটাছুটি করতে হবে না। সাদী কথাটা আরও ধারালো করেন: কোনো পরিশ্রম ছাড়াই জমা হওয়া সম্পদ। তাদের কল্পনার নবী এমন একজন, যিনি সাধারণ অভাবের ঊর্ধ্বে, যাঁর খরচ আসে আসমান থেকে, যাঁকে কখনো বাজারে দরদাম করতে দেখা যায় না। ইবন কাসীরও ধনটাকে একইভাবে বোঝেন: এমন অর্থ, যা থেকে সে খরচ করবে।"
          },
          {
            "en": "The garden is the second half of the wish. At-Tabari glosses jannah simply as a bustan, an orchard, and Ibn Kathir adds a vivid touch: a garden that would travel with him wherever he went, so its fruit was always at hand. As-Sa'di ties it back to 25:7: with such a garden he would be spared walking the markets to seek his food. Both demands share one assumption, that God shows His favour by removing a man from labour and want. The Qur'an will answer that assumption rather than grant it.",
            "bn": "দ্বিতীয় চাওয়া হলো বাগান। তাবারী জান্নাত শব্দটির অর্থ করেন সোজা 'বুসতান', মানে বাগান। ইবন কাসীর এতে জীবন্ত এক ছোঁয়া যোগ করেন: এমন বাগান যা তার সঙ্গে সঙ্গে চলবে, যেখানেই সে যাবে, যাতে ফল সব সময় হাতের কাছে থাকে। সাদী একে ২৫:৭ আয়াতের সঙ্গে বাঁধেন: এমন বাগান থাকলে খাবারের খোঁজে তাকে আর বাজারে হাঁটতে হতো না। দুই দাবিরই মূলে একটি ধারণা, আল্লাহ তাঁর অনুগ্রহ দেখান মানুষকে খাটুনি আর অভাব থেকে সরিয়ে দিয়ে। কুরআন এই ধারণা মেনে না নিয়ে বরং এর জবাব দেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Verb, Two Readings",
          "bn": "এক ক্রিয়া, দুই কিরাআত"
        },
        "p": [
          {
            "en": "A small difference of recitation sits inside the words yakulu minha, from which he eats. At-Tabari records that the reciters of Madinah and Basrah, and some of Kufa, read it with ya, yakulu, meaning the messenger eats from the garden. The general reciters of Kufa read it with nun, nakulu, meaning we eat from it. Al-Baghawi names the second reading precisely: Hamzah and al-Kisa'i read nakulu, that is, we too would eat from it.",
            "bn": "'ইয়াকুলু মিনহা', মানে 'যা থেকে সে খায়', এই শব্দগুলোর ভেতরে কিরাআতের ছোট্ট একটা পার্থক্য আছে। তাবারী লেখেন, মদীনা ও বসরার ক্বারীরা আর কূফার কয়েকজন এটা 'ইয়া' দিয়ে পড়েন, 'ইয়াকুলু', অর্থাৎ রাসূল বাগান থেকে খান। কূফার অধিকাংশ ক্বারী পড়েন 'নূন' দিয়ে, 'নাকুলু', অর্থাৎ আমরা তা থেকে খাই। বাগাভী দ্বিতীয় কিরাআতের পাঠকদের নাম বলে দেন: হামযা ও কিসাঈ 'নাকুলু' পড়েন, অর্থাৎ আমরাও তা থেকে খেতাম।"
          },
          {
            "en": "The two readings shift who benefits. On the ya reading the demand is only about the Prophet's own comfort. On the nun reading the objectors imagine sharing in the garden themselves. At-Tabari prefers the ya reading, and gives his reason: the pagans had asked the Prophet to seek these favours for himself, not for them, so it would not fit for them to say seek it that we may eat. He adds that 25:10, blessed is He who could give you better than that, gardens and palaces, addresses the Prophet alone and confirms the point.",
            "bn": "দুই কিরাআতে বদলে যায়, লাভটা কার। 'ইয়া' কিরাআতে দাবিটা কেবল নবীর নিজের আরামের। 'নূন' কিরাআতে আপত্তিকারীরা কল্পনা করে, তারাও সেই বাগানে ভাগ পাবে। তাবারী 'ইয়া' কিরাআতকেই প্রাধান্য দেন, আর কারণও বলেন: মুশরিকরা নবীকে বলেছিল এসব অনুগ্রহ নিজের জন্য চাইতে, তাদের জন্য নয়। তাই তাদের মুখে 'চাও, যাতে আমরা খেতে পারি' কথাটা খাপ খায় না। তিনি আরও বলেন, ২৫:১০ আয়াত, মহাকল্যাণময় তিনি, যিনি চাইলে তোমাকে এর চেয়ে ভালো বাগান ও প্রাসাদ দিতে পারতেন, শুধু নবীকেই সম্বোধন করে, আর তাতে কথাটা আরও পাকা হয়।"
          },
          {
            "en": "Al-Qurtubi reaches the same preference by grammar. Both readings, he says, are good and carry a sound meaning, yet the ya reading is clearer, because the Prophet alone has just been mentioned, so the pronoun returns to him most naturally; he cites this from an-Nahhas. Here two masters of tafsir agree on the stronger reading while keeping the weaker one as a valid recitation, not an error. The disagreement is small, but the habit is the point: name both, weigh both, and do not flatten a real variant into a single line.",
            "bn": "কুরতুবী ব্যাকরণের পথ ধরে একই সিদ্ধান্তে পৌঁছান। তিনি বলেন, দুটো কিরাআতই ভালো, দুটোরই অর্থ সঠিক, তবু 'ইয়া' কিরাআত বেশি স্পষ্ট। কারণ ঠিক আগে শুধু নবীর কথাই এসেছে, তাই সর্বনামটা সবচেয়ে স্বাভাবিকভাবে তাঁর দিকেই ফেরে; এ কথা তিনি নাহহাস থেকে নিয়েছেন। এখানে তাফসীরের দুই ইমাম জোরালো কিরাআতের ব্যাপারে একমত, অথচ দুর্বলটিকে ভুল বলেন না, বৈধ কিরাআত হিসেবেই রেখে দেন। মতভেদটা ছোট, কিন্তু আসল শিক্ষা এই অভ্যাসে: দুটোরই উল্লেখ করা, দুটোই ওজন করা, আর সত্যিকারের একটা ভিন্ন কিরাআতকে মুছে এক লাইনে নামিয়ে না আনা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prophet Who Ate Bread",
          "bn": "যে নবী রুটি খেতেন"
        },
        "p": [
          {
            "en": "What the objectors held against the Prophet is exactly what makes him reachable. Ibn Kathir, explaining their words, says he walked about and went often to the markets, seeking to trade and earn a living. As-Sa'di too speaks of his walking the markets in search of provision. This is a man who knew hunger and work, who bought and sold among people, who was not a distant figure sealed behind wealth. The disbelievers read that nearness as a defect. Read rightly, it is a mercy.",
            "bn": "আপত্তিকারীরা নবীর যে দিকটা নিয়ে আপত্তি তুলেছিল, ঠিক সেটাই তাঁকে মানুষের নাগালে এনে দেয়। ইবন কাসীর তাদের কথার ব্যাখ্যায় বলেন, তিনি চলাফেরা করতেন, প্রায়ই বাজারে যেতেন ব্যবসা আর রুজির খোঁজে। সাদীও বলেন রিজিকের খোঁজে তাঁর বাজারে যাওয়ার কথা। তিনি এমন মানুষ, যিনি ক্ষুধা চিনতেন, খাটুনি চিনতেন, মানুষের মাঝে কেনাবেচা করতেন; সম্পদের দেয়ালের আড়ালে থাকা দূরের কেউ ছিলেন না। অবিশ্বাসীরা এই কাছে থাকাটাকে দোষ ভেবেছিল। ঠিকভাবে বুঝলে এটাই রহমত।"
          },
          {
            "en": "A messenger who eats and works can be followed, because his life can be copied. Had guidance come through an angel, or through a rich man walled off from need, the ordinary believer could admire it but never imitate it. Because the Prophet lived within the same limits as those he called, every part of his conduct, from how he ate to how he traded, became a pattern within reach. The very humanity the Makkans mocked is what makes him, in the Qur'an's own words, a beautiful example to follow, in 33:21.",
            "bn": "যে রাসূল খাবার খান, পরিশ্রম করেন, তাঁকে অনুসরণ করা যায়, কারণ তাঁর জীবন হুবহু অনুকরণ করা যায়। হিদায়াত যদি আসত কোনো ফেরেশতার মাধ্যমে, কিংবা অভাবের নাগালের বাইরে থাকা কোনো ধনীর মাধ্যমে, সাধারণ মুমিন হয়তো মুগ্ধ হতো, কিন্তু অনুকরণ করতে পারত না। নবী যাদের ডেকেছেন, তিনি তাদেরই মতো একই সীমার ভেতরে জীবন কাটিয়েছেন। তাই খাওয়া থেকে কেনাবেচা পর্যন্ত তাঁর প্রতিটি আচরণ এমন আদর্শ হয়ে উঠেছে, যা সবার নাগালে। মক্কাবাসীরা তাঁর যে মানুষ হওয়াকে বিদ্রূপ করেছিল, সেটাই তাঁকে বানিয়েছে, কুরআনের ভাষায়, অনুসরণের জন্য উত্তম আদর্শ (৩৩:২১)।"
          }
        ]
      },
      {
        "h": {
          "en": "The Charge of Sorcery",
          "bn": "যাদুর অপবাদ"
        },
        "p": [
          {
            "en": "The objection ends with an insult aimed not at the message but at those who followed it: you follow none but a man mashur, bewitched. Al-Muyassar reads mashur as a man in whom magic has taken hold and overcome his mind. This is the primary sense: a man under a spell, his reason no longer his own, so that whoever trusts him is trusting a broken instrument. It is a way of dismissing every word he says without answering a single one of them.",
            "bn": "আপত্তির শেষটা একটা খোঁচা, তবে সেটা বার্তার দিকে নয়, যারা বার্তা মেনেছে তাদের দিকে: তোমরা তো এক 'মাসহুর', যাদুগ্রস্ত লোকেরই অনুসরণ করছ। মুয়াসসার 'মাসহুর'-এর ব্যাখ্যা করেন এমন লোক, যার উপর যাদু ভর করেছে আর তার বুদ্ধি কাবু করে ফেলেছে। এটাই মূল অর্থ: যাদুতে আচ্ছন্ন এক লোক, যার বুদ্ধি আর তার নিজের বশে নেই। ফলে যে তাকে বিশ্বাস করে, সে যেন একটা ভাঙা যন্ত্রের উপর ভরসা করছে। তার একটা কথারও জবাব না দিয়ে সব কথা উড়িয়ে দেওয়ার এ এক কৌশল।"
          },
          {
            "en": "Other readings sit alongside it. Al-Baghawi glosses mashur first as makhdu', deceived or taken in; then reports a second view, masruf 'ani-l-haqq, one turned away from the truth. Ibn Kathir, listing the charges thrown at the Prophet, gathers them together: they called him a sorcerer, or bewitched, or crazy, or a liar, or a poet. The commentators do not force these into one meaning. They let bewitched, deceived, and turned from the truth stand as the range the word carried, with bewitched foremost.",
            "bn": "এর পাশাপাশি আরও কিছু ব্যাখ্যা আছে। বাগাভী 'মাসহুর'-এর প্রথম অর্থ করেন 'মাখদূ', মানে প্রতারিত, ধোঁকা খাওয়া লোক; এরপর দ্বিতীয় একটি মত আনেন, 'মাসরূফ আনিল হক্ক', মানে সত্য থেকে সরিয়ে দেওয়া লোক। ইবন কাসীর নবীর দিকে ছোড়া অপবাদগুলো একসঙ্গে গোনেন: তারা তাঁকে বলেছে যাদুকর, বা যাদুগ্রস্ত, বা পাগল, বা মিথ্যুক, বা কবি। তাফসীরকারেরা এগুলোকে জোর করে এক অর্থে বাঁধেন না। যাদুগ্রস্ত, প্রতারিত আর সত্য থেকে বিমুখ, এই সবগুলোকেই তাঁরা শব্দটির অর্থের পরিসর হিসেবে রেখে দেন, তবে সবার আগে যাদুগ্রস্ত।"
          },
          {
            "en": "What none of the readings can supply is a reason. As-Sa'di makes the sharpest observation here: they said this while they knew the perfection of his intellect, the excellence of his speech, and his freedom from every fault worth naming. The charge of sorcery was not a diagnosis; it was a way to be rid of a man they could not answer. When an argument cannot be met, it is easier to declare its speaker unwell than to weigh what he actually said.",
            "bn": "কোনো ব্যাখ্যাই যা দিতে পারে না, তা হলো এ কথার পক্ষে কোনো কারণ। সাদী এখানে সবচেয়ে ধারালো কথাটা বলেন: তারা এটা বলেছিল জেনেশুনেই। তারা জানত তাঁর বুদ্ধি কত পূর্ণ, তাঁর কথা কত সুন্দর, আর উল্লেখ করার মতো কোনো দোষই তাঁর নেই। যাদুর অপবাদ কোনো রোগ ধরার ব্যাপার ছিল না; যে মানুষের জবাব তারা দিতে পারছিল না, তাঁর হাত থেকে রেহাই পাওয়ার উপায় ছিল। যুক্তির জবাব দিতে না পারলে বক্তাকে অসুস্থ ঘোষণা করা সহজ, তিনি আসলে কী বললেন তা ওজন করার চেয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wrongdoing, Not Confusion",
          "bn": "জুলুম, সংশয় নয়"
        },
        "p": [
          {
            "en": "The verse does not call these speakers doubters or the confused; it calls them az-zalimun, the wrongdoers. As-Sa'di draws the line exactly: what drove them to speak was their wrongdoing, not any genuine confusion on their part. At-Tabari identifies them as the polytheists speaking to the believers, telling the faithful that in following Muhammad they follow only a bewitched man. The name the Qur'an gives the speakers already carries its verdict on the speech.",
            "bn": "আয়াত এই বক্তাদের সন্দিহান বা বিভ্রান্ত বলে না; বলে 'আয-যালিমূন', জালিমরা। সাদী রেখাটা ঠিক জায়গায় টানেন: তাদের এ কথা বলতে ঠেলে দিয়েছিল তাদের জুলুম, কোনো সত্যিকারের সংশয় নয়। তাবারীর মতে এরা মুশরিক, আর কথাটা তারা বলছিল মুমিনদের: মুহাম্মাদকে মেনে তোমরা তো কেবল এক যাদুগ্রস্ত লোকের পিছু নিচ্ছ। কুরআন বক্তাদের যে নাম দেয়, তার মধ্যেই তাদের কথার ব্যাপারে রায় লেখা আছে।"
          },
          {
            "en": "This must be said plainly, in what the verse condemns and in what it does not. The verse records the words of a group of deniers in Makkah and names their sin; it speaks only of what it names and licenses nothing against any living person or community. It is no warrant to brand people today as bewitched, deceived, or astray for holding a different view, nor to borrow the wrongdoers' tactic of dismissing a person instead of answering an argument. The lesson faces inward, at how I judge, not outward as a label to hand out.",
            "bn": "কথাটা পরিষ্কার বলা দরকার: আয়াত কী নিন্দা করে, আর কী করে না। আয়াতটি মক্কার একদল অস্বীকারকারীর কথা তুলে ধরে আর তাদের গুনাহের নাম বলে দেয়। এর বেশি কিছু নয়; কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি এটি দেয় না। ভিন্ন মত রাখার কারণে আজ কাউকে যাদুগ্রস্ত, প্রতারিত বা পথভ্রষ্ট বলে দাগিয়ে দেওয়ার ছাড়পত্র এ আয়াত নয়। যুক্তির জবাব না দিয়ে মানুষটাকেই উড়িয়ে দেওয়ার সেই জালিমদের কৌশল ধার করার অনুমতিও নয়। শিক্ষাটা নিজের দিকে ফেরানো: আমি কীভাবে বিচার করি। অন্যের গায়ে সেঁটে দেওয়ার মতো কোনো লেবেল এটা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Faces and Wealth, or Hearts",
          "bn": "চেহারা-সম্পদ, নাকি অন্তর"
        },
        "p": [
          {
            "en": "The tafsir consulted here attach no hadith to this verse; the narration below is not tied to 25:8 by any of them, but it names the very scale the wrongdoers refused. Muslim records from Abu Hurayrah (RA) that the Messenger of God (peace be upon him) said: Verily Allah does not look to your faces and your wealth, but He looks to your hearts and your deeds. This is in the Sahih of Muslim, sound by its collector's standard.",
            "bn": "এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদিস যুক্ত করেনি। নিচের বর্ণনাটিও তাঁদের কেউ ২৫:৮ আয়াতের সঙ্গে জোড়েননি, তবে জালিমরা যে মাপকাঠি মানতে রাজি হয়নি, এ হাদিস ঠিক সেটারই নাম বলে দেয়। মুসলিম আবু হুরাইরা (রাঃ) থেকে বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: নিশ্চয় আল্লাহ তোমাদের চেহারা আর সম্পদের দিকে তাকান না, বরং তিনি তাকান তোমাদের অন্তর আর আমলের দিকে। হাদিসটি সহীহ মুসলিমে আছে, সংকলকের মানদণ্ডে সহীহ।"
          },
          {
            "en": "Set that beside the demand of 25:8 and the answer is complete. The Makkans wanted the messenger measured by faces and wealth, by treasure heaped on him and a garden at his door. The hadith says God weighs neither, and weighs instead the heart and what it does. A man walking to market with nothing in his hands may carry more before God than the man behind gates of gold. The objectors were sorting by the wrong ledger, and the sorting itself was the error.",
            "bn": "এ কথা ২৫:৮ আয়াতের দাবির পাশে রাখুন, জবাব পূর্ণ হয়ে যায়। মক্কাবাসীরা চেয়েছিল রাসূলকে মাপা হোক চেহারা আর সম্পদ দিয়ে, তার উপর স্তূপ করা ধন আর দুয়ারের বাগান দিয়ে। হাদিস বলছে, আল্লাহ এর কোনোটাই ওজন করেন না, বরং ওজন করেন অন্তর আর তার আমল। খালি হাতে বাজারে হাঁটা এক মানুষ আল্লাহর কাছে হয়তো সোনার ফটকের আড়ালের মানুষটির চেয়ে বেশি ভার বহন করে। আপত্তিকারীরা ভুল খাতায় হিসাব কষছিল, আর সেই হিসাব কষাটাই ছিল ভুল।"
          }
        ]
      },
      {
        "h": {
          "en": "What He Chose to Withhold",
          "bn": "যা তিনি ইচ্ছে করেই দেননি"
        },
        "p": [
          {
            "en": "Could God have granted their list? Ibn Kathir answers that all of this, the treasure, the garden, the descending angel, is easy for God, but He had a wisdom in leaving it, and His is the conclusive proof, lahu-l-hujjatu-l-balighah. The withholding was not inability; it was choice. And the very next passage lifts the matter higher: 25:10 declares blessed is He who, if He willed, could give you better than that, gardens beneath which rivers flow, and palaces. The gift they demanded was small beside what He can give and, Ibn Kathir notes from Mujahid, could give even in this world.",
            "bn": "আল্লাহ কি তাদের ফর্দ পূরণ করতে পারতেন? ইবন কাসীরের জবাব: ধন, বাগান, নেমে আসা ফেরেশতা, এসবই আল্লাহর জন্য সহজ। কিন্তু না দেওয়ার মধ্যে তাঁর হিকমত ছিল, আর চূড়ান্ত দলিল তাঁরই। না দেওয়াটা অক্ষমতা ছিল না, ছিল তাঁর নিজের বাছাই। আর ঠিক পরের অংশ বিষয়টাকে আরও উঁচুতে তোলে: ২৫:১০ আয়াত ঘোষণা করে, মহাকল্যাণময় তিনি, যিনি চাইলে তোমাকে এর চেয়ে ভালো দিতে পারতেন, এমন বাগান যার নিচ দিয়ে নদী বয়, আর প্রাসাদ। তিনি যা দিতে পারেন, তার তুলনায় তাদের চাওয়া উপহার সামান্য। ইবন কাসীর মুজাহিদের সূত্রে বলেন, এমনকি এই দুনিয়াতেও তিনি তা দিতে পারতেন।"
          },
          {
            "en": "So the refusal to send treasure was itself an argument. Had a garden and a fortune arrived, faith would have become a transaction, and the message would have been believed for its packaging rather than its truth. God left the messenger plain on purpose, so that whoever followed him followed the truth of what he brought. The question the verse leaves is not whether guidance can afford gold, but whether I will accept the truth when it comes to me with empty hands.",
            "bn": "তাই ধন না পাঠানোটাই ছিল একটা যুক্তি। বাগান আর সম্পদ এসে গেলে ঈমান হয়ে যেত লেনদেন, আর মানুষ বার্তাটা মানত তার মোড়ক দেখে, সত্য দেখে নয়। আল্লাহ ইচ্ছে করেই রাসূলকে সাদামাটা রেখেছেন, যাতে যে তাঁকে অনুসরণ করে, সে অনুসরণ করে তাঁর আনা সত্যকেই। আয়াত যে প্রশ্ন রেখে যায়, তা এই নয় যে হিদায়াতের সঙ্গে সোনা আসতে পারত কি না। প্রশ্নটা হলো: সত্য যখন খালি হাতে আমার কাছে আসে, আমি কি তা কবুল করব?"
          }
        ]
      }
    ]
  },
  "25:10": {
    "sections": [
      {
        "h": {
          "en": "Said to Him, Not to Them",
          "bn": "তাদের নয়, কথাটা তাঁকেই বলা"
        },
        "p": [
          {
            "en": "The deniers of Quraysh had asked, in 25:7 and 25:8, why this messenger ate food and walked in the markets, why no treasure was cast down to him, and why he had no garden to eat from. 25:9 told him to look at the comparisons they struck. Now 25:10 says: blessed is He who, if He willed, could make for you better than that, gardens beneath which rivers flow, and could make for you palaces. The demands themselves are weighed in the reflections on 25:7 and 25:8; this one stays with the answer.",
            "bn": "২৫:৭ ও ২৫:৮ আয়াতে কুরাইশের অস্বীকারকারীরা জানতে চেয়েছিল, এ রাসূল খাবার খান কেন, বাজারে হাঁটেন কেন, তাঁর কাছে ধনভান্ডার নেমে আসে না কেন, আর খাওয়ার মতো একটা বাগানই বা তাঁর নেই কেন। ২৫:৯ তাঁকে বলল, দেখুন, তারা আপনার জন্য কেমন সব তুলনা দাঁড় করাচ্ছে। এবার ২৫:১০ বলছে: বরকতময় তিনি, যিনি চাইলে আপনার জন্য এর চেয়ে ভালো কিছু করে দিতে পারেন, এমন সব বাগান যার নিচ দিয়ে নদী বয়ে যায়, আর আপনার জন্য গড়ে দিতে পারেন প্রাসাদ। দাবিগুলোর বিচার আছে ২৫:৭ ও ২৫:৮ আয়াতের আলোচনায়। এখানে আমরা থাকব জবাবটুকু নিয়ে।"
          },
          {
            "en": "Look first at who is addressed. In 25:8 the talk was about him: a treasure cast to him, a garden for him. Here it is said to him, and laka, for you, comes twice in seventeen words; the count is our own. Al-Muyassar adds the address openly: O Messenger. Ibn Kathir begins the same way. Allah is telling His Prophet that, had He willed, He would have given him in this world something better than what they were saying, finer and more excellent. The verse opens with tabaraka, blessed is He, a word traced in the reflections on 25:1 and 25:61.",
            "bn": "প্রথমে দেখার বিষয়, কথাটা কাকে বলা হচ্ছে। ২৫:৮ আয়াতে কথা হচ্ছিল তাঁকে নিয়ে: তাঁর কাছে ভান্ডার, তাঁর জন্য বাগান। এখানে বলা হচ্ছে সরাসরি তাঁকে, আর সতেরো শব্দের মধ্যে 'লাকা', অর্থাৎ আপনার জন্য, এসেছে দুবার; গোনাটা আমাদের। মুয়াসসার সম্বোধনটা খুলেই লেখে: হে রাসূল। ইবন কাসীরও এভাবেই শুরু করেন। আল্লাহ তাঁর নবীকে জানাচ্ছেন, তিনি চাইলে দুনিয়াতেই তাঁকে এমন কিছু দিতেন যা তাদের কথার চেয়ে ভালো, আরও উত্তম, আরও সুন্দর। আয়াতের শুরু 'তাবারাকা' দিয়ে, বরকতময় তিনি। শব্দটির আলোচনা আছে ২৫:১ ও ২৫:৬১ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Better Than Which Thing?",
          "bn": "কোন জিনিসের চেয়ে ভালো?"
        },
        "p": [
          {
            "en": "Khayran min dhalika: better than that. Dhalika points back, but to what? At-Tabari reports two answers. The first is Mujahid's: better than what they said. In a second chain Mujahid adds, and wished for you, so that in its place Allah would make for you gardens beneath which rivers flow. On this reading \"that\" is the treasure and the orchard. Al-Baghawi puts the same meaning first, better than the treasure and the orchard they mentioned; as-Sa'di writes, better than what they said; al-Muyassar, better than what they wished for you.",
            "bn": "খাইরাম মিন যালিকা: তার চেয়ে ভালো। 'তার' বলতে কী? তাবারী দুটি জবাব বর্ণনা করেন। প্রথমটি মুজাহিদের: তারা যা বলেছে তার চেয়ে ভালো। দ্বিতীয় এক সনদে মুজাহিদ আরেকটু যোগ করেন: আর আপনার জন্য যা কামনা করেছে, তার বদলে আল্লাহ আপনাকে দেবেন এমন বাগান যার নিচ দিয়ে নদী বয়। এ ব্যাখ্যায় 'তার' মানে সেই ভান্ডার আর বাগান। বাগাভীও এ অর্থটিই আগে রাখেন: তারা যে ভান্ডার আর বাগানের কথা তুলেছিল, তার চেয়ে উত্তম। সা'দী লেখেন, তারা যা বলেছে তার চেয়ে ভালো। মুয়াসসার লেখে, তারা আপনার জন্য যা কামনা করেছে তার চেয়ে ভালো।"
          },
          {
            "en": "The second answer comes from Ibn 'Abbas (RA), in at-Tabari through a chain that leaves open whether Sa'id ibn Jubayr or 'Ikrima carried it, and in al-Baghawi from 'Ikrima. On it, \"that\" is the walking itself: better than going about in the markets and seeking a living as people seek it. The two answers look at different halves of the complaint. One hears Allah naming more than the wealth they wished on him. The other hears Him speaking of the daily labour they held against him, and of what He could give in its place.",
            "bn": "দ্বিতীয় জবাব ইবন আব্বাস (রাঃ)-এর। কথাটি সাঈদ ইবন জুবায়রের মাধ্যমে এসেছে, নাকি ইকরিমার, তাবারীর সনদে তা খোলা থেকে যায়। বাগাভী আনেন ইকরিমার সূত্রে। এ ব্যাখ্যায় 'তার' মানে খোদ বাজারে হাঁটাটাই: মানুষ যেমন বাজারে ঘুরে জীবিকা খোঁজে, তার চেয়ে ভালো কিছু। দুই জবাব তাকায় অভিযোগের দুই অংশের দিকে। একটিতে আল্লাহ সেই সম্পদের চেয়ে বড় কিছুর কথা বলছেন, যা তারা তাঁর জন্য চেয়েছিল। অন্যটিতে বলছেন সেই রোজকার পরিশ্রমের কথা, যা নিয়ে তারা তাঁকে খোঁটা দিত, আর তার বদলে তিনি কী দিতে পারেন।"
          },
          {
            "en": "At-Tabari prefers Mujahid's answer, and his reason is worth following. The idolaters thought it a grave thing that he had no garden to eat from and that no treasure was cast to him, while his walking in the markets was something they objected to in a messenger of Allah. So when Allah makes him a promise, at-Tabari reasons, it more fittingly promises what is better than the thing they held great, not better than the thing they found objectionable. He calls this closer to the meaning of the verse. Ibn 'Abbas's answer still stands beside it.",
            "bn": "তাবারী বেছে নেন মুজাহিদের জবাব, আর তাঁর যুক্তিটা মন দিয়ে দেখার মতো। খাওয়ার মতো বাগান নেই, ভান্ডারও নেমে আসেনি, মুশরিকদের চোখে এটাই ছিল বিরাট ব্যাপার। আর আল্লাহর রাসূল হয়ে বাজারে হাঁটা ছিল তাদের আপত্তির বিষয়। তাবারী বলেন, আল্লাহ যখন তাঁকে প্রতিশ্রুতি দেন, তখন তারা যেটাকে বড় মনে করত তার চেয়ে ভালো কিছুর প্রতিশ্রুতিই বেশি মানানসই, যেটাকে তারা আপত্তিকর ভাবত তার চেয়ে ভালো কিছুর নয়। তাঁর কাছে এটাই আয়াতের অর্থের বেশি কাছাকাছি। ইবন আব্বাস (রাঃ)-এর জবাবও পাশে থেকে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Gardens for Their One Garden",
          "bn": "এক বাগানের জবাবে অনেক বাগান"
        },
        "p": [
          {
            "en": "The verse then says what the better thing is. As-Sa'di and al-Baghawi both treat the words that follow as its explanation. They had spoken of a garden, jannah, one; the answer says jannat, gardens. At-Tabari explains them as orchards with rivers running at the roots of their trees, and reports a one-word gloss from Mujahid, hawa'it, orchards. Al-Muyassar says many gardens threaded with rivers. They had wanted a garden he could eat from. Nothing is said here of eating, only of the water that runs under the trees.",
            "bn": "ভালো জিনিসটা কী, আয়াত এরপর নিজেই বলে দেয়। সা'দী ও বাগাভী দুজনেই পরের শব্দগুলোকে তার ব্যাখ্যা হিসেবে দেখেন। তারা বলেছিল 'জান্নাহ', একটা বাগান। জবাবে শব্দটি বহুবচনে, অনেক বাগান। তাবারীর ব্যাখ্যায় এগুলো এমন বাগান, যার গাছের গোড়ায় গোড়ায় নদী বয়ে যায়। মুজাহিদ থেকে তিনি এক শব্দের একটা অর্থও আনেন: হাওয়াইত, অর্থাৎ বাগবাগিচা। মুয়াসসার বলে, অনেক বাগান, যার ভেতর দিয়ে নদী বয়ে গেছে। তারা চেয়েছিল এমন বাগান, যা থেকে তিনি খাবেন। এখানে খাওয়ার কথা নেই, আছে শুধু গাছের নিচে বয়ে চলা পানির কথা।"
          },
          {
            "en": "Something they asked for is also missing. The treasure, kanz, which 25:8 put first, is not named in the answer. No commentary read here remarks on it, so this is only an observation of ours: of their two wishes the verse takes up the garden, makes it many, and sets beside it something 25:8 had not mentioned, palaces. A garden with rivers driven through it is also demanded in 17:91, and a house of gold in 17:93, and each of those has its own reflection.",
            "bn": "তাদের চাওয়া একটা জিনিস আবার জবাবে নেই। ২৫:৮ আয়াতে সবার আগে ছিল কানয, ধনভান্ডার। জবাবে তার নাম আসেনি। এখানে দেখা কোনো তাফসীর এ নিয়ে কিছু বলেনি, তাই এ শুধু আমাদের চোখে পড়া একটা কথা। তাদের দুই চাওয়ার মধ্যে আয়াত বাগানটাকে নেয়, এক থেকে অনেক করে, আর তার পাশে রাখে এমন কিছু যার কথা ২৫:৮ আয়াতে ছিলই না: প্রাসাদ। ভেতর দিয়ে নদী বইয়ে দেওয়া বাগানের দাবি আছে ১৭:৯১ আয়াতেও, আর সোনার ঘরের দাবি ১৭:৯৩ আয়াতে। দুটিরই আলাদা আলোচনা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Stone House Was a Palace",
          "bn": "পাথরের ঘরকেই তারা প্রাসাদ বলত"
        },
        "p": [
          {
            "en": "Qusur is the plural of qasr. At-Tabari explains it plainly as built houses, and reports from Mujahid: houses built and raised high. Mujahid then says how the word was used by the people who first heard it. Quraysh regarded a house of stone as a qasr, whatever it was. In Ibn Kathir's quotation the phrase is, whether it was large or small. Al-Baghawi makes the usage wider: the Arabs call every raised house a qasr. As-Sa'di describes the palaces of the verse as lofty and ornamented.",
            "bn": "কুসূর হলো কাসর শব্দের বহুবচন। তাবারী সোজা করে বলেন, এর মানে নির্মিত ঘর। মুজাহিদ থেকে তিনি বর্ণনা করেন: গেঁথে তোলা উঁচু ঘর। যারা প্রথম এ শব্দ শুনেছিল, তারা এটি কীভাবে ব্যবহার করত, সে কথাও মুজাহিদ জানান। কুরাইশ পাথরের ঘর মাত্রকেই কাসর মনে করত, তা যেমনই হোক। ইবন কাসীরের উদ্ধৃতিতে কথাটা এমন: বড় হোক বা ছোট। বাগাভীর কথা আরও ব্যাপক: আরবরা উঁচু করে গাঁথা প্রতিটি ঘরকেই কাসর বলে। সা'দীর বর্ণনায় আয়াতের প্রাসাদগুলো উঁচু আর কারুকার্যময়।"
          },
          {
            "en": "Al-Qurtubi looks inside the word. Qasr in the language, he says, is al-habs, holding in, and a palace is called qasr because whoever is inside it is kept from being reached. He adds from al-Qushayri, under the words it is said, that the Arabs call houses of clay qasr, while what is made from wool and hair is called bayt. The reflection on 55:72 meets the same sense of holding in, in another setting.",
            "bn": "কুরতুবী শব্দটির ভেতরে তাকান। তাঁর কথায়, ভাষায় কাসর মানে আটকে রাখা। প্রাসাদের নাম কাসর হয়েছে, কারণ ভেতরে যে থাকে, তার কাছে পৌঁছানোর পথ আটকানো থাকে। কুশাইরীর বরাতে তিনি আরেকটা কথাও আনেন, 'বলা হয়' বলে: আরবরা মাটির ঘরকে বলে কাসর, আর পশম ও চুল দিয়ে যা বানানো হয় তাকে বলে বাইত। আটকে রাখার এই অর্থটাই অন্য এক প্রসঙ্গে এসেছে ৫৫:৭২ আয়াতের আলোচনায়।"
          },
          {
            "en": "These notes bring the picture down to the size of the town. We hear palace and think of kings. By Mujahid's account the first listeners could use this name for a stone house, whatever its size. That does not shrink what Allah could give, since as-Sa'di's lofty, ornamented buildings stand beside it. It does show how near the answer was to their own speech. The verse speaks to that town with a word its people already used for houses they could see.",
            "bn": "এসব কথায় ছবিটা নেমে আসে মক্কার মাপে। প্রাসাদ শুনলে আমাদের মনে আসে রাজাদের কথা। অথচ মুজাহিদের বর্ণনা অনুযায়ী, প্রথম শ্রোতারা যেকোনো মাপের পাথরের ঘরকে এ নামে ডাকতে পারত। তাতে আল্লাহ যা দিতে পারেন তা ছোট হয়ে যায় না, সা'দীর বলা উঁচু কারুকার্যময় দালান তো পাশেই আছে। তবে বোঝা যায়, জবাবটা তাদের নিজেদের ভাষার কত কাছে। চোখের সামনে দেখা ঘরের জন্য যে শব্দ তারা ব্যবহার করত, আয়াত সেই শব্দেই কথা বলছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Vowel on One Lam",
          "bn": "এক লামের হরকত, দুই অর্থ"
        },
        "p": [
          {
            "en": "The last clause is recited in two ways, and the difference is one vowel. Al-Baghawi names the reciters. Ibn Kathir the reciter, Ibn 'Amir, and 'Asim in Abu Bakr's transmission read wa-yaj'alu, with u on the lam. The others read wa-yaj'al, with no vowel there, joined to the answer of the condition: if He willed, He would make for you. Al-Qurtubi gives the reading with u as that of the people of Sham, and says it is also related from 'Asim.",
            "bn": "শেষ অংশটি দুই ভাবে পড়া হয়, পার্থক্য মাত্র একটি হরকতের। কারা কীভাবে পড়েন, বাগাভী তা জানান। কিরাআতের ইমাম ইবন কাসীর, ইবন আমির, আর আবু বকরের বর্ণনায় আসিম পড়েন 'ওয়া ইয়াজআলু', লামে পেশ দিয়ে। বাকিরা পড়েন 'ওয়া ইয়াজআল', লামে জযম দিয়ে। তখন এটি জুড়ে যায় শর্তের জবাবের সঙ্গে: তিনি চাইলে আপনার জন্য করে দিতেন। কুরতুবী পেশ দিয়ে পড়াটাকে শামবাসীদের কিরাআত হিসেবে উল্লেখ করেন, আর বলেন, আসিম থেকেও এটি বর্ণিত আছে।"
          },
          {
            "en": "Read without the vowel, the palaces belong inside the condition: if Allah willed, He would make gardens for you and would make palaces for you. Both are things He could do. Read with it, al-Qurtubi explains, the clause is cut off from what came before, and he gives its sense: and He will make for you palaces in the Hereafter. In that reading the gardens are still spoken of under \"if He willed\", while the palaces become a promise.",
            "bn": "জযম দিয়ে পড়লে প্রাসাদও শর্তের ভেতরেই থাকে: আল্লাহ চাইলে আপনার জন্য বাগান করে দিতেন, প্রাসাদও করে দিতেন। দুটোই তিনি পারেন। পেশ দিয়ে পড়লে, কুরতুবীর ব্যাখ্যায়, কথাটা আগের অংশ থেকে আলাদা হয়ে যায়। তখন তিনি অর্থ করেন: আর তিনি আখিরাতে আপনার জন্য প্রাসাদ করে দেবেন। এ কিরাআতে বাগানের কথা থাকে 'তিনি চাইলে' কথাটার অধীনে, আর প্রাসাদ হয়ে যায় প্রতিশ্রুতি।"
          },
          {
            "en": "That raises a question of place. Mujahid, in Ibn Kathir, says the verse means in this world, and at-Tabari has the same from him on the palaces: raised houses, in this world. Al-Muyassar likewise puts both the gardens and the palaces in this world. Al-Qurtubi's gloss on the reading with u sets the palaces in the Hereafter. Neither side needs to be settled here. One shows what Allah could have given him among these very people; the other, what He will give him afterwards. The lasting Garden is named in 25:15, which has its own reflection.",
            "bn": "তাতে প্রশ্ন ওঠে, এসব কোথায়? ইবন কাসীরের উদ্ধৃতিতে মুজাহিদ বলেন, দুনিয়ায়। প্রাসাদের বেলায় তাবারীও তাঁর কাছ থেকে একই কথা আনেন: দুনিয়ার উঁচু ঘর। মুয়াসসারও বাগান আর প্রাসাদ দুটোকেই দুনিয়ার বলে ধরে। অন্যদিকে পেশ দিয়ে পড়ার যে অর্থ কুরতুবী করেন, তাতে প্রাসাদ আখিরাতের। কোনো এক পক্ষে রায় দেওয়ার দরকার এখানে নেই। একটি দেখায়, এই মানুষদের মাঝেই আল্লাহ তাঁকে কী দিতে পারতেন। অন্যটি দেখায়, পরে তাঁকে কী দেবেন। চিরস্থায়ী জান্নাতের নাম আসে ২৫:১৫ আয়াতে, তার আলোচনা আলাদা।"
          }
        ]
      },
      {
        "h": {
          "en": "Able to Give, Wise in Giving",
          "bn": "দেওয়ার ক্ষমতা, দেওয়ার হিকমত"
        },
        "p": [
          {
            "en": "In sha'a, if He willed, is the hinge of the sentence. As-Sa'di says what it rules out: Allah's power and will do not fall short of such things. He then says why they were not poured out. Since this world is, with Him, at the furthest point of remoteness and lowliness, He gave His close friends and His messengers of it what His wisdom called for. On this account, what the Prophet ﷺ did not have measures neither what Allah could do nor where the Prophet ﷺ stood with Him.",
            "bn": "ইন শাআ, যদি তিনি চান: পুরো বাক্য দাঁড়িয়ে আছে এ কথার উপর। এ কথায় কোন ভুল ধারণা বাদ পড়ে, সা'দী তা বলেন: আল্লাহর ক্ষমতা ও ইচ্ছার কাছে এসব মোটেই অসাধ্য নয়। তাহলে ঢেলে দেওয়া হলো না কেন, সেটাও তিনি বলেন। দুনিয়া আল্লাহর কাছে অতি দূরের, অতি তুচ্ছ জিনিস। তাই নিজের প্রিয় বান্দা ও রাসূলদের তিনি দুনিয়া থেকে ততটুকু দিয়েছেন, যতটুকু তাঁর হিকমত চেয়েছে। এ ব্যাখ্যা ধরলে, নবী ﷺ-এর যা ছিল না তা দিয়ে আল্লাহর ক্ষমতা মাপা যায় না, আল্লাহর কাছে নবী ﷺ-এর মর্যাদাও মাপা যায় না।"
          },
          {
            "en": "As-Sa'di ends with a judgement on the proposal itself: that their enemies should suggest the messengers be given a very great provision was wrongdoing and audacity. As we read him, the fault lies in setting the terms, not in wealth. The distinction is worth keeping. The verse does not call gardens and palaces bad; it calls them something Allah could give, and better than what was asked. Nor does it say that going without is a proof of closeness to Him. 43:33, on roofs of silver, comes near this point, and its reflection treats it in full.",
            "bn": "সা'দী শেষ করেন খোদ প্রস্তাবটার বিচার দিয়ে। রাসূলদের কেন দুনিয়ার বিপুল রিজিক দেওয়া হলো না, শত্রুদের তোলা এমন প্রস্তাবকে তিনি বলেন জুলুম আর দুঃসাহস। আমরা তাঁর কথা যেভাবে বুঝি, দোষটা শর্ত বসানোয়, সম্পদে নয়। এ পার্থক্যটা ধরে রাখা দরকার। আয়াত বাগান আর প্রাসাদকে মন্দ বলেনি। বলেছে, আল্লাহ চাইলে তা দিতে পারেন, আর তা তাদের চাওয়ার চেয়ে ভালো। আবার না থাকাটাকেও আল্লাহর নৈকট্যের প্রমাণ বলেনি। রুপার ছাদ নিয়ে ৪৩:৩৩ আয়াতের কথা এর কাছাকাছি, তার আলোচনায় সেটা পুরো আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Offer in the Reports",
          "bn": "বর্ণনায় এক প্রস্তাবের কথা"
        },
        "p": [
          {
            "en": "Several commentators attach a report to the verse, about the Prophet ﷺ being offered the treasures of the earth. At-Tabari gives it from Habib; Ibn Kathir and al-Qurtubi give it through Habib ibn Abi Thabit from Khaythama. In all three the report says the verse came down about it. None of the three names a Companion who told it, a collection that holds it, or a grading. So it is mentioned here as something they relate. Its wording is not quoted, and nothing is built on it.",
            "bn": "কয়েকজন তাফসীরকার আয়াতের সঙ্গে একটা বর্ণনা জোড়েন। বিষয়: নবী ﷺ-কে দুনিয়ার ধনভান্ডার দেওয়ার প্রস্তাব। তাবারী এটি আনেন হাবীব থেকে। ইবন কাসীর ও কুরতুবী আনেন হাবীব ইবন আবু সাবিতের মাধ্যমে খায়সামা থেকে। তিনজনের কাছেই বর্ণনাটি বলে, আয়াতটি এ প্রসঙ্গে নাযিল হয়েছে। কিন্তু কোন সাহাবী এটি বলেছেন, কোন হাদীসগ্রন্থে আছে, এর মান কী, তিনজনের কেউই তা জানান না। তাই এখানে শুধু জানানো হলো যে তাঁরা এটি বর্ণনা করেন। এর কথাগুলো উদ্ধৃত করা হলো না, এর উপর কিছু দাঁড়ও করানো হলো না।"
          },
          {
            "en": "Al-Baghawi attaches two others, both with his own chains. One, from Abu Umamah (RA), concerns the valley of Makkah being offered as gold. The reflection on 25:20 tells it, and the one on 17:93 notes what at-Tirmidhi says of its chain. The other, from 'A'ishah (RA), concerns a choice between being a prophet and servant and being a prophet and king; 25:20 touches on that too. Al-Baghawi grades neither of them here.",
            "bn": "বাগাভী নিজের সনদে আরও দুটি আনেন। একটি আবু উমামা (রাঃ) থেকে, মক্কার উপত্যকাকে সোনা করে দেওয়ার প্রস্তাব নিয়ে। সেটি আছে ২৫:২০ আয়াতের আলোচনায়, আর তিরমিযী এর সনদ নিয়ে কী বলেন তা আছে ১৭:৯৩ আয়াতের আলোচনায়। অন্যটি আয়েশা (রাঃ) থেকে, নবী ও বান্দা হওয়া আর নবী ও বাদশাহ হওয়ার মধ্যে বেছে নেওয়ার প্রসঙ্গে। ২৫:২০ আয়াতের আলোচনা সেটিও ছুঁয়ে গেছে। বাগাভী এখানে দুটির কোনোটির মান জানান না।"
          },
          {
            "en": "No commentary read here attaches to this verse a hadith that it calls sound. What the Prophet ﷺ asked for his own household is known from a general narration, not reported about 25:10. Muslim records in his Sahih (no. 1055), from Abu Hurayrah (RA), that the Prophet ﷺ said: \"O Allah, make for the family of Muhammad the provision which is a bare subsistence.\" Set beside \"if He willed\", our own step, it shows that he knew whom to ask, and what he asked for there was not a palace. He asked it for his own family; we do not bring it here as a rule for everyone's table.",
            "bn": "এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে এমন কোনো হাদীস জোড়েনি, যাকে সে নিজে সহীহ বলেছে। তবে নিজের পরিবারের জন্য নবী ﷺ কী চেয়েছিলেন, তা একটি সাধারণ হাদীসে জানা যায়, যা ২৫:১০ সম্পর্কে বর্ণিত নয়। মুসলিম তাঁর সহীহ গ্রন্থে (১০৫৫) আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: \"হে আল্লাহ, মুহাম্মাদের পরিবারের রিজিক করে দিন কেবল জীবনধারণের মতো।\" 'তিনি চাইলে' কথাটার পাশে একে রাখছি আমরা নিজেরা। তাতে দেখা যায়, কার কাছে চাইতে হয় তা তিনি জানতেন, আর সেখানে তিনি যা চাইলেন তা প্রাসাদ নয়। দোয়াটি ছিল তাঁর নিজের পরিবারের জন্য। সবার সংসারের নিয়ম হিসেবে এখানে তা আনা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "If He Willed, Said Calmly",
          "bn": "'তিনি চাইলে', শান্ত মনে বলা"
        },
        "p": [
          {
            "en": "It needs saying plainly what the verse describes: an answer given to the Prophet ﷺ about what some deniers in Makkah had demanded of him. It licenses nothing against any living person or community. It gives nobody the right to read a neighbour's comfort as distance from Allah, or an empty purse as His displeasure. And whoever asks Allah for a better house or an easier living does nothing this verse blames. The fault as-Sa'di names lay with those who set terms for His messengers.",
            "bn": "আয়াতটি কী বর্ণনা করে, তা সোজাসুজি বলা দরকার। মক্কার কিছু অস্বীকারকারী নবী ﷺ-এর কাছে যা দাবি করেছিল, এ তারই জবাব, আর বলা হয়েছে তাঁকেই। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি এতে নেই। প্রতিবেশীর সচ্ছলতা দেখে তাকে আল্লাহ থেকে দূরে ভাবার অধিকার কেউ পায় না, খালি পকেট দেখে আল্লাহর অসন্তুষ্টি ধরে নেওয়ারও না। আর যে আল্লাহর কাছে একটা ভালো ঘর বা একটু সহজ জীবিকা চায়, সে এমন কিছু করে না যাকে এ আয়াত দোষ দেয়। সা'দী যে দোষের কথা বলেন, তা তাদের, যারা আল্লাহর রাসূলদের জন্য শর্ত বেঁধে দিচ্ছিল।"
          },
          {
            "en": "What it leaves me with is a way of thinking about what I do not have. The next verse, 25:11, uncovers the real cause of their complaints. Here there is only a calm answer: He could, if He willed. I can say those words bitterly, as someone passed over. The verse puts them after tabaraka, after praise, and says them to the Prophet ﷺ, who still walked the markets for his living. Said in that order, they leave me free to ask, to work, and to trust the One who decides.",
            "bn": "আমার যা নেই তা নিয়ে কীভাবে ভাবব, আয়াতটি আমাকে তা শেখায়। অভিযোগগুলোর আসল কারণ খুলে বলে পরের আয়াত, ২৫:১১। এখানে আছে শুধু শান্ত একটা জবাব: তিনি চাইলে পারতেন। এ কথা আমি তেতো মনেও বলতে পারি, যেন আমাকে বাদ দেওয়া হয়েছে। আয়াত কথাটা বলে 'তাবারাকা' বলার পরে, প্রশংসার পরে। আর বলে নবী ﷺ-কে, যিনি তখনো জীবিকার খোঁজে বাজারে হাঁটতেন। এভাবে বললে চাইতে বাধা থাকে না, খাটতেও না, আর ফয়সালা যাঁর হাতে তাঁর উপর ভরসা করাও সহজ হয়।"
          }
        ]
      }
    ]
  },
  "25:11": {
    "sections": [
      {
        "h": {
          "en": "One Word Turns the Case",
          "bn": "এক শব্দে মামলার মোড়"
        },
        "p": [
          {
            "en": "The preceding verses read like a list of charges. The deniers asked what kind of messenger eats food and walks in the markets, why no angel came down to warn beside him, why no treasure or garden was given him, and they called him a man bewitched (25:7 and 25:8). 25:9 calls these comparisons that led them astray, and 25:10 answers that God, if He willed, could give him better than all of it. Then 25:11 opens with bal: rather, or nay. It does not answer the next complaint. It sets the whole list aside.",
            "bn": "এ আয়াতের আগের আয়াতগুলো যেন অভিযোগের এক তালিকা। অস্বীকারকারীরা প্রশ্ন তুলেছিল, এ কেমন রসূল যে খাবার খায় আর বাজারে ঘোরে? তার সঙ্গে সতর্ক করার জন্য কোনো ফেরেশতা নামল না কেন? তাকে ধনভান্ডার বা বাগান দেওয়া হলো না কেন? শেষে তারা তাঁকে জাদুগ্রস্ত লোক বলে ডেকেছিল (২৫:৭ ও ২৫:৮)। ২৫:৯ এসব উপমাকে বলেছে পথভ্রষ্ট হওয়ার কারণ। ২৫:১০ জবাব দিয়েছে, আল্লাহ চাইলে তাঁকে এর সবকিছুর চেয়ে উত্তম জিনিস দিতে পারেন। এরপর ২৫:১১ শুরু হয় 'বাল' শব্দ দিয়ে, যার মানে বরং, আসলে। শব্দটি পরের অভিযোগের জবাব দেয় না। পুরো তালিকাটাকেই একপাশে সরিয়ে রাখে।"
          },
          {
            "en": "At-Tabari opens the word up in a paraphrase. These polytheists, he says, did not deny God and reject the truth you brought them, O Muhammad, because you eat food and walk in the markets. They did so because they are not certain of the Return and do not believe in reward and punishment, out of their denial of the Resurrection. Al-Muyassar puts it in fewer words: they did not deny you because you eat food and walk in the markets; rather, they denied the Day of Resurrection and the recompense it holds.",
            "bn": "তাবারী একটি ব্যাখ্যামূলক বাক্যে শব্দটির ভেতরটা খুলে দেখান। তাঁর কথা হলো, হে মুহাম্মাদ, এই মুশরিকরা আল্লাহকে অস্বীকার করেনি, আপনার আনা সত্যকে প্রত্যাখ্যানও করেনি এ কারণে যে আপনি খাবার খান আর বাজারে চলাফেরা করেন। তারা এমন করেছে কারণ পরকালে ফিরে যাওয়ার উপর তাদের দৃঢ় বিশ্বাস নেই। সওয়াব আর শাস্তিকেও তারা সত্য বলে মানে না, কারণ কিয়ামতকেই তারা মিথ্যা বলে। মুয়াসসার আরও সংক্ষেপে বলে: আপনি খাবার খান আর বাজারে হাঁটেন বলে তারা আপনাকে মিথ্যাবাদী বলেনি। বরং তারা কিয়ামতের দিন আর সেদিনের প্রতিদানকে অস্বীকার করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Insight Nor Guidance",
          "bn": "জানার জন্যও নয়, পথের জন্যও নয়"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the motive behind the talk. They say what they say, he writes, takdhiban wa 'inadan, out of denial and stubbornness, and not tabassuran wa istirshadan, as people seeking insight and guidance. Then he gives the mechanism in one clause: their denial of the Day of Resurrection is what carries them to say all these sayings. The order matters. The denial does not follow from the objections, as if a careful mind had weighed the evidence and found the messenger wanting. It came first, and the objections grew out of it.",
            "bn": "ইবন কাসীর কথাগুলোর পেছনের উদ্দেশ্যটা পড়েন। তাঁর ভাষায়, তারা এসব বলে তাকযীবান ওয়া ইনাদান, অর্থাৎ মিথ্যা প্রতিপন্ন করতে আর জেদের বশে। তাবাসসুরান ওয়া ইসতিরশাদান নয়, মানে বুঝতে চেয়ে বা পথ খুঁজে নয়। এরপর একটিমাত্র বাক্যে তিনি কারণটাও বলে দেন: কিয়ামতের দিনকে অস্বীকার করাই তাদের দিয়ে এসব কথা বলিয়ে নেয়। ক্রমটা খেয়াল করার মতো। আপত্তিগুলো থেকে অস্বীকার জন্মায়নি, যেন কোনো সতর্ক মানুষ প্রমাণ মেপে দেখে রসূলকে অযোগ্য পেয়েছে। অস্বীকারটা এসেছে আগে। আপত্তিগুলো গজিয়েছে তার ভেতর থেকে।"
          },
          {
            "en": "As-Sa'di starts from the quality of the sayings themselves. Their corruption, he says, was plain to see, so God made known that they did not come from seeking the truth or from following proof. They came from ta'annut, deliberately making things hard, from wrongdoing, and from denial of the truth; they said what was in their hearts. That last phrase is worth holding. What the deniers said about markets, angels and treasure was not really an account of the Prophet. It was an account of themselves, and of what they had already decided.",
            "bn": "সা'দী শুরু করেন কথাগুলোর মান দিয়ে। তাঁর মতে, এগুলো যে অসার, তা সবার জানা ছিল। তাই আল্লাহ জানিয়ে দিলেন, এসব কথা সত্যের খোঁজ থেকে আসেনি, প্রমাণ মেনে চলার ইচ্ছা থেকেও আসেনি। এসেছে তাআন্নুত থেকে, মানে ইচ্ছা করে ঝামেলা পাকানো থেকে, আর এসেছে জুলুম ও সত্যকে মিথ্যা বলার মনোভাব থেকে। তাদের অন্তরে যা ছিল, তারা মুখে সেটাই বলেছে। শেষ কথাটা মনে রাখার মতো। বাজার, ফেরেশতা আর ধনভান্ডার নিয়ে তারা যা বলেছিল, তা আসলে নবীর পরিচয় ছিল না। ছিল তাদের নিজেদের পরিচয়, আর তারা আগেই কী ঠিক করে রেখেছিল তার পরিচয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Hour They Denied",
          "bn": "কোন মুহূর্তকে তারা অস্বীকার করল"
        },
        "p": [
          {
            "en": "The word sa'ah means an hour, a stretch of time, and the commentators fix what it means here. Al-Qurtubi says simply that it means the Day of Resurrection. Al-Baghawi glosses it with one word, al-qiyamah, the Resurrection. Al-Muyassar adds what that Day holds: the Day of Resurrection and the recompense in it. So the Hour in this verse is not a moment on a clock. It is the Day on which the dead rise and every life is answered for, and to deny it is to deny that there is any answering at all.",
            "bn": "সাআহ শব্দের মানে এক ঘণ্টা, সময়ের একটা অংশ। এখানে এর অর্থ কী, তাফসীরকারেরা তা নির্দিষ্ট করে দেন। কুরতুবী সোজা বলেন, এর দ্বারা কিয়ামতের দিন বোঝানো হয়েছে। বাগাভী এক শব্দে ব্যাখ্যা দেন: আল-কিয়ামাহ, পুনরুত্থান। মুয়াসসার যোগ করে, সেদিন কী থাকবে: কিয়ামতের দিন, আর সেদিনের প্রতিদান। তাই এ আয়াতের 'সাআহ' ঘড়ির কোনো মুহূর্ত নয়। এ সেই দিন, যেদিন মৃতরা উঠবে আর প্রতিটি জীবনের হিসাব হবে। সেই দিনকে অস্বীকার করা মানে হিসাব বলে যে কিছু আছে, সেটাকেই অস্বীকার করা।"
          },
          {
            "en": "At-Tabari spells out what the denial contains. In his paraphrase the deniers were not certain of al-ma'ad, the Return, and did not believe in reward and punishment, denying the Resurrection and God's raising the dead alive for the gathering of that Day. Put that way, the denial is not a quarrel over a date. It is a claim that death closes the account, that no one will be brought back and asked. Much of 25:7 and 25:8 follows easily from such a claim: if no one is ever asked, a messenger is only a man making demands.",
            "bn": "অস্বীকারের ভেতরে কী কী আছে, তাবারী তা খুলে বলেন। তাঁর ব্যাখ্যায় অস্বীকারকারীদের মাআদ, মানে ফিরে যাওয়ার উপর দৃঢ় বিশ্বাস ছিল না। সওয়াব আর শাস্তিকে তারা সত্য বলে মানত না। তারা কিয়ামতকে মিথ্যা বলত, আর হাশরের জন্য আল্লাহ যে মৃতদের জীবিত করে ওঠাবেন, সেটাকেও মিথ্যা বলত। এভাবে দেখলে অস্বীকারটা কোনো তারিখ নিয়ে বিতর্ক নয়। এ এক দাবি যে মৃত্যুতেই খাতা বন্ধ, কাউকে ফিরিয়ে এনে কিছু জিজ্ঞেস করা হবে না। এমন দাবি থেকে ২৫:৭ ও ২৫:৮ আয়াতের অনেক কথা সহজেই বেরিয়ে আসে। কাউকে যদি কোনোদিন জিজ্ঞেস করা না হয়, তবে রসূল কেবল দাবি তোলা একজন মানুষ।"
          }
        ]
      },
      {
        "h": {
          "en": "When Nothing Will Be Weighed",
          "bn": "যখন কিছুই মাপা হবে না"
        },
        "p": [
          {
            "en": "Why should disbelief in the Hour come out as complaints about food and markets? The commentators state the link; its logic is worth tracing. A messenger's claim is a claim about consequence: what you do now will be answered for later. Remove the later, and the claim loses its weight. What remains to argue over is the messenger himself, his meals, his errands, his empty hands. The objections of 25:7 and 25:8 are what argument looks like once the stakes have been denied in advance. They measure the bearer because the message has been ruled irrelevant.",
            "bn": "কিয়ামতে অবিশ্বাস কেন খাবার আর বাজার নিয়ে নালিশের রূপ নেয়? তাফসীরকারেরা যোগসূত্রটা বলে দেন। এর যুক্তিটা একটু ধরে দেখা যাক। রসূলের দাবি মূলত পরিণতির দাবি: আজ যা করছেন, পরে তার জবাব দিতে হবে। 'পরে' কথাটা বাদ দিলে দাবির ওজন আর থাকে না। তর্কের বিষয় তখন থাকে শুধু রসূল নিজে। তিনি কী খান, কোথায় যান, তাঁর হাত কেন খালি। ২৫:৭ ও ২৫:৮ আয়াতের আপত্তিগুলো ঠিক এমনই। ঝুঁকির কথা আগেই নাকচ করে দিলে তর্ক এ চেহারা নেয়। বার্তাকে অপ্রাসঙ্গিক ধরে নিয়ে তারা বার্তাবাহককে মাপতে বসে।"
          },
          {
            "en": "This also explains why no answer could satisfy them. 25:10 had already said that God, if He willed, could give gardens and palaces. Yet a garden would not have touched the denial underneath, because the denial was never about gardens. An objection raised in search of the truth ends when it is answered. An objection raised to keep a conclusion away is simply replaced by the next one. The bal of 25:11 names the conclusion that was being kept away.",
            "bn": "কোনো জবাবেই কেন তারা সন্তুষ্ট হতো না, তাও এখান থেকে বোঝা যায়। ২৫:১০ আগেই বলেছে, আল্লাহ চাইলে বাগান আর প্রাসাদ দিতে পারেন। তবু একটা বাগান নিচের অস্বীকারটাকে ছুঁতেও পারত না, কারণ অস্বীকারটা কখনো বাগান নিয়ে ছিল না। সত্য খুঁজতে গিয়ে যে আপত্তি ওঠে, জবাব পেলে তা থেমে যায়। কোনো সিদ্ধান্ত থেকে দূরে থাকার জন্য যে আপত্তি তোলা হয়, তার জায়গায় শুধু আরেকটা আপত্তি এসে বসে। ২৫:১১ আয়াতের 'বাল' সেই সিদ্ধান্তের নাম বলে দেয়, যা তারা দূরে ঠেলে রাখছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "From They to Whoever",
          "bn": "'তারা' থেকে 'যে-কেউ'"
        },
        "p": [
          {
            "en": "The verse uses the same phrase twice. First kadhdhabu bi-s-sa'ah, they denied the Hour: a plural verb whose subject is already in view, the speakers of 25:7 and 25:8. Then li-man kadhdhaba bi-s-sa'ah, for whoever denies the Hour. The verse could have said for them; it repeats the description instead. The effect is that the warning is not held to one group in one city. It attaches to a stance, and to anyone who takes it.",
            "bn": "আয়াতে একই কথা দুবার এসেছে। প্রথমে 'কাযযাবূ বিস-সাআহ', তারা কিয়ামতকে অস্বীকার করেছে। এখানে ক্রিয়াটি বহুবচন, আর কর্তা আগে থেকেই চোখের সামনে: ২৫:৭ ও ২৫:৮ আয়াতের সেই বক্তারা। তারপর 'লিমান কাযযাবা বিস-সাআহ', যে কিয়ামতকে অস্বীকার করে তার জন্য। আয়াত চাইলে বলতে পারত 'তাদের জন্য'। তা না বলে বর্ণনাটাই আবার এনেছে। ফলে সতর্কবাণী এক শহরের এক দলের মধ্যে আটকে থাকে না। তা জুড়ে যায় একটা অবস্থানের সঙ্গে, আর যে-কেউ সেই অবস্থান নেয় তার সঙ্গে।"
          },
          {
            "en": "At-Tabari's paraphrase keeps that general form. We have prepared, he writes, for whoever denied God's raising of the dead alive after their perishing, for the standing of the Hour, a fire kindled upon them. Notice what the second half gives as the ground of the warning. It is not the remarks about food, markets or treasure. It is the denial named in the first half. The complaints were the visible part; the verse sets its warning against the cause beneath them, which is also what a person can still change.",
            "bn": "তাবারীর ব্যাখ্যাও এই সাধারণ রূপ ধরে রাখে। তিনি লেখেন, ধ্বংস হয়ে যাওয়ার পর কিয়ামত কায়েমের জন্য আল্লাহ মৃতদের যে জীবিত করে ওঠাবেন, যে তা অস্বীকার করেছে, তার জন্য আমি প্রস্তুত করেছি এমন আগুন, যা তাদের উপর জ্বালানো হবে। খেয়াল করুন, আয়াতের দ্বিতীয় অংশ সতর্কবাণীর ভিত্তি হিসেবে কী দেখাচ্ছে। খাবার, বাজার বা ধনভান্ডার নিয়ে মন্তব্য নয়। ভিত্তি সেই অস্বীকার, যার নাম প্রথম অংশে এসেছে। অভিযোগগুলো ছিল চোখে পড়ার মতো অংশ। আয়াত সতর্কবাণী রেখেছে তার নিচের কারণের সামনে, আর মানুষ এখনো বদলাতে পারে ঠিক সেটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Made Ready in Advance",
          "bn": "আগে থেকেই তৈরি"
        },
        "p": [
          {
            "en": "Wa a'tadna: and We have prepared. Ibn Kathir glosses it arsadna, We have made ready and kept in readiness. At-Tabari glosses it a'dadna, We have prepared. Both keep the verb in the past tense, as the verse does: the preparation is spoken of as done. The deniers argued over whether a reckoning would ever come, and the verse answers them in a tense that treats its consequence as already in place. The speaker also changes to We, God speaking of Himself, so that the warning comes from Him whose promise the Hour is.",
            "bn": "'ওয়া আ'তাদনা': আর আমি প্রস্তুত করে রেখেছি। ইবন কাসীর এর ব্যাখ্যা দেন 'আরসাদনা' দিয়ে, মানে তৈরি করে অপেক্ষায় রেখে দিয়েছি। তাবারী বলেন 'আ'দাদনা', প্রস্তুত করেছি। দুজনেই ক্রিয়াটি অতীত কালে রাখেন, আয়াত যেমন রেখেছে। প্রস্তুতির কথা বলা হচ্ছে সম্পন্ন কাজ হিসেবে। অস্বীকারকারীরা তর্ক করত, হিসাব আদৌ আসবে কি না। আয়াত তাদের জবাব দেয় এমন এক কালে, যেখানে পরিণতিটা আগেই তৈরি হয়ে আছে। বক্তাও এখানে বদলে যান 'আমি'-তে, আল্লাহ নিজের কথা বলছেন। ফলে সতর্কবাণী আসে তাঁর কাছ থেকে, কিয়ামত যাঁর দেওয়া ওয়াদা।"
          },
          {
            "en": "As-Sa'di explains why the verse turns from argument to warning at exactly this point. The obstinate denier, he writes, who has no intention of following the truth, has no path to guidance and no stratagem in disputing with him; there is only one recourse for him, the coming down of punishment upon him. For this reason, he says, God said: and We have prepared for whoever denies the Hour a Blaze. On this reading the second half is not a change of subject. It marks where debate ends, because the other side was never debating.",
            "bn": "ঠিক এ জায়গায় এসে আয়াত কেন যুক্তি ছেড়ে সতর্কবাণীতে যায়, সা'দী তা ব্যাখ্যা করেন। তিনি লেখেন, যে জেদি অস্বীকারকারীর সত্য মেনে নেওয়ার কোনো ইচ্ছাই নেই, তার হিদায়াতের কোনো পথ নেই। তার সঙ্গে তর্ক করেও কোনো লাভ নেই। তার জন্য উপায় একটাই: তার উপর আযাব নেমে আসা। সেজন্যই, তাঁর কথায়, আল্লাহ বলেছেন: আর যে কিয়ামতকে অস্বীকার করে, তার জন্য আমি প্রস্তুত রেখেছি জ্বলন্ত আগুন। এভাবে পড়লে আয়াতের দ্বিতীয় অংশ বিষয় বদল নয়। এ দেখিয়ে দেয় তর্ক কোথায় শেষ হয়, কারণ অপর পক্ষ কখনো তর্কই করছিল না।"
          },
          {
            "en": "His words are exact about whom they mean: the muta'annit, the one with no aim of following the truth, not anyone who brings a hard question. The surrounding verses support the line he draws. Ibn Kathir, on 25:9 and its words they cannot find a way, says that whoever steps outside the way of truth has gone astray whichever direction he takes, because the truth is one. 25:11 shows why these deniers could find no way: they had shut the door the other roads lead through, the coming Day on which everything is weighed.",
            "bn": "কার কথা বলছেন, সে ব্যাপারে সা'দীর ভাষা নিখুঁত। তিনি বলছেন মুতাআন্নিতের কথা, যার সত্য মানার কোনো লক্ষ্যই নেই। কঠিন প্রশ্ন নিয়ে আসা যে-কারও কথা নয়। আশপাশের আয়াতও তাঁর টানা সীমারেখাকে সমর্থন করে। ২৫:৯ আয়াতের 'তারা কোনো পথ পাবে না' কথাটির আলোচনায় ইবন কাসীর বলেন, যে সত্যের পথ থেকে বেরিয়ে যায়, সে যেদিকেই যাক, পথ হারায়, কারণ সত্য একটাই। এই অস্বীকারকারীরা কেন কোনো পথ পেল না, ২৫:১১ তা দেখায়। যে দরজা দিয়ে বাকি সব পথ যায়, সেটাই তারা বন্ধ করে দিয়েছিল: সেই আগত দিন, যেদিন সবকিছু মাপা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Sa'ir Names",
          "bn": "সাঈর শব্দে কী আছে"
        },
        "p": [
          {
            "en": "The last word, sa'ira, a Blaze, carries the sense of fire that is lit and stoked, and the commentators gloss it with that motion in view. At-Tabari: a fire that is kindled upon them and burns. Al-Baghawi: a fire set ablaze. Al-Qurtubi: Jahannam, flaring up against them. Al-Muyassar: a hot fire, tus'ar bihim, kindled with them. Ibn Kathir: a painful, hot torment beyond bearing, in the fire of Jahannam. Each of these keeps the word active: on their glosses the Blaze is a fire still being fed, and the verse ends on it.",
            "bn": "শেষ শব্দ 'সাঈরা', জ্বলন্ত আগুন। এর ভেতরে আছে আগুন জ্বালানো আর উসকে দেওয়ার ভাব। তাফসীরকারেরা সেই গতিটা মাথায় রেখেই এর ব্যাখ্যা দেন। তাবারী বলেন, এমন আগুন যা তাদের উপর জ্বালানো হয় আর দাউদাউ করে জ্বলে। বাগাভী বলেন, প্রজ্বলিত আগুন। কুরতুবী বলেন, জাহান্নাম, যা তাদের উপর লেলিহান হয়ে ওঠে। মুয়াসসার বলে, প্রচণ্ড গরম আগুন, 'তুসআরু বিহিম', তাদের দিয়ে যা জ্বালানো হয়। ইবন কাসীর বলেন, জাহান্নামের আগুনে যন্ত্রণাদায়ক, অসহ্য উত্তপ্ত শাস্তি। প্রতিটি ব্যাখ্যাই শব্দটিকে সক্রিয় রাখে। তাঁদের ব্যাখ্যায় সাঈর এমন আগুন, যাতে অবিরাম ইন্ধন পড়ছে। আয়াত শেষ হয় এ শব্দেই।"
          },
          {
            "en": "As-Sa'di reads more into the single word: a mighty fire whose blaze has grown intense, which rages at its people and whose roaring has grown fierce. His language already reaches toward the next verse. Ibn Kathir adds a different kind of explanation through a report: ath-Thawri, from Salamah ibn Kuhayl, from Sa'id ibn Jubayr, that as-sa'ir is a valley of pus in Jahannam. One reading describes what the fire does; the other names a place within it. Ibn Kathir gives both, one after the other, and does not choose between them.",
            "bn": "সা'দী এই এক শব্দে আরও বেশি পড়েন: এক বিশাল আগুন, যার শিখা তীব্র হয়ে উঠেছে, যা তার বাসিন্দাদের উপর ক্রোধে ফুঁসছে, আর যার গর্জন প্রচণ্ড হয়ে উঠেছে। তাঁর ভাষা এখনই পরের আয়াতের দিকে হাত বাড়ায়। ইবন কাসীর একটি বর্ণনার মাধ্যমে ভিন্ন ধরনের ব্যাখ্যা যোগ করেন। সাওরী, সালামা ইবন কুহাইল থেকে, তিনি সাঈদ ইবন জুবাইর থেকে বর্ণনা করেন: সাঈর হলো জাহান্নামের পুঁজের এক উপত্যকা। একটি ব্যাখ্যা বলে আগুন কী করে, অন্যটি তার ভেতরের একটি জায়গার নাম বলে। ইবন কাসীর দুটোই পরপর আনেন, কোনোটিকে বেছে নেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Fire That Sees",
          "bn": "যে আগুন দেখতে পায়"
        },
        "p": [
          {
            "en": "The next verse continues the picture: when it sees them from a distant place, they will hear its raging and roaring (25:12). Al-Qurtubi records two readings of who sees. On one, Jahannam itself sees them and they hear the sound of its fury; on the other, its keepers see them and rage in their eagerness to punish them. He calls the first sounder, citing a report on that subject which he relates from the Prophet ﷺ without a grade, so it is only mentioned here.",
            "bn": "পরের আয়াত ছবিটা এগিয়ে নেয়: আগুন যখন দূর থেকে তাদের দেখবে, তারা শুনবে তার ক্রুদ্ধ গর্জন আর হুংকার (২৫:১২)। কে দেখবে, এ নিয়ে কুরতুবী দুটি মত উল্লেখ করেন। এক মতে জাহান্নাম নিজেই তাদের দেখবে, আর তারা শুনবে তার ক্রোধের আওয়াজ। অন্য মতে জাহান্নামের রক্ষীরা তাদের দেখবে, আর তাদের শাস্তি দেওয়ার আগ্রহে ক্রোধে ফুঁসবে। কুরতুবী প্রথম মতকে বেশি সঠিক বলেন। প্রমাণ হিসেবে আনেন এ বিষয়ে নবী ﷺ থেকে বর্ণিত একটি কথা, যার মান তিনি উল্লেখ করেন না। তাই এখানে শুধু এর উল্লেখ রইল।"
          },
          {
            "en": "On 25:12 al-Qurtubi also cites a report from at-Tirmidhi. It stands in his Jami' (no. 2574), from Abu Hurayrah (RA), and speaks of the Fire on the Day of Resurrection. At-Tirmidhi grades it hasan gharib sahih, so it is only mentioned here and nothing is built on it. It belongs, in any case, to the verse after this one. None of the commentaries read here attaches a hadith to 25:11 itself. What this verse says in its own words is enough: whoever denies the Hour, the blaze has already been made ready for him.",
            "bn": "২৫:১২ আয়াতের আলোচনায় কুরতুবী তিরমিযীর একটি বর্ণনাও আনেন। সেটি আছে তাঁর জামি' গ্রন্থে (নং ২৫৭৪), আবু হুরাইরা (রাঃ) থেকে, আর তার বিষয় কিয়ামতের দিনের আগুন। তিরমিযী একে হাসান গরীব সহীহ বলেছেন, তাই এখানে শুধু এর উল্লেখ থাকল, এর উপর কোনো কথা দাঁড় করানো হলো না। তাছাড়া বর্ণনাটি পরের আয়াতের। এখানে দেখা কোনো তাফসীর ২৫:১১ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করে না। এ আয়াতের নিজের কথাটুকুই যথেষ্ট: যে কিয়ামতকে অস্বীকার করে, তার জন্য জ্বলন্ত আগুন আগে থেকেই তৈরি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Question Beneath My Reasons",
          "bn": "আমার কারণের নিচের প্রশ্ন"
        },
        "p": [
          {
            "en": "It needs saying plainly. The verse describes what it describes: a group in Makkah who raised these objections against the Prophet, the cause the Qur'an names beneath them, and what is prepared for whoever denies the Hour. It licenses nothing against any living person or community. It gives no one the right to name a neighbour, a relative or a people as bound for the Blaze, or to treat someone who asks a hard question as the obstinate denier as-Sa'di describes. What lies in a heart, and how a life ends, is known to God.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: মক্কার একটি দল, যারা নবীর বিরুদ্ধে এসব আপত্তি তুলেছিল, সেসব আপত্তির নিচে কুরআনের দেখানো কারণ, আর কিয়ামত অস্বীকারকারীর জন্য যা প্রস্তুত। জীবিত কোনো ব্যক্তি বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিবেশী, আত্মীয় বা কোনো জাতিকে জাহান্নামি বলে ঘোষণা করার অধিকার এটি কাউকে দেয় না। কঠিন প্রশ্ন নিয়ে আসা কাউকে সা'দীর বর্ণিত সেই জেদি অস্বীকারকারী বলে ধরে নেওয়ার অধিকারও দেয় না। কার অন্তরে কী আছে আর কার জীবন কীভাবে শেষ হবে, তা আল্লাহই জানেন।"
          },
          {
            "en": "What the verse does give is a question to turn inward. Bal asks what lies beneath my own reasons. When I put off something I know to be right, the reason I offer is often a small one: the cost, the timing, the person who said it. The real one may be the same in kind as theirs, a reckoning I say I believe in but do not expect. The verse that diagnoses the deniers also counsels the believer. Keep the Hour in view, and the excuses lose their hold.",
            "bn": "আয়াত যা দেয়, তা নিজের দিকে ফেরানোর মতো একটা প্রশ্ন। 'বাল' জিজ্ঞেস করে, আমার নিজের কারণগুলোর নিচে কী আছে? যে কাজ ঠিক বলে জানি, তা যখন পিছিয়ে দিই, তখন দেখানো কারণটা প্রায়ই ছোট। খরচ বেশি, সময় ঠিক নয়, কিংবা কথাটা কে বলেছে। আসল কারণ হয়তো তাদেরটার মতোই: এমন এক হিসাব, যাতে মুখে বিশ্বাস করি, কিন্তু মনে মনে আশা করি না। যে আয়াত অস্বীকারকারীদের রোগ ধরিয়ে দেয়, সেটাই মুমিনকে উপদেশ দেয়। কিয়ামতকে চোখের সামনে রাখুন, অজুহাতগুলো তখন আর ধরে রাখতে পারবে না।"
          }
        ]
      }
    ]
  },
  "25:13": {
    "sections": [
      {
        "h": {
          "en": "From Far Off to Hemmed In",
          "bn": "দূরের দৃশ্য থেকে চেপে ধরা জায়গায়"
        },
        "p": [
          {
            "en": "Wa-idha ulqu minha makanan dayyiqan muqarranin da'aw hunalika thubura: and when they are flung into a narrow place of it, bound together, they cry out there for ruin. The verse finishes a scene. In 25:11 the cause was named, the denial of the Hour. In 25:12 the Fire sees them from a distant place and they hear its rage and its roaring. Now the distance is gone. The verb ulqu is passive: they do not walk in, they are thrown, and the verse does not stop to say by whom.",
            "bn": "ওয়া ইযা উলকূ মিনহা মাকানান দাইয়িকান মুকাররানীনা দাআও হুনালিকা সুবূরা: আর যখন তাদেরকে একসঙ্গে বেঁধে সেখানকার এক সংকীর্ণ জায়গায় ছুড়ে ফেলা হবে, তখন সেখানে তারা ধ্বংসকে ডাকবে। আয়াতটি একটি দৃশ্যের সমাপ্তি টানে। ২৫:১১ আয়াতে কারণটা বলা হয়েছিল: কিয়ামতকে অস্বীকার। ২৫:১২ আয়াতে আগুন তাদের দেখে বহু দূর থেকে, আর তারা শোনে তার ক্রোধ আর গর্জন। এবার সেই দূরত্ব আর নেই। উলকূ ক্রিয়াটি কর্মবাচ্যে। তারা হেঁটে ঢোকে না, তাদের ছুড়ে ফেলা হয়। কে ছুড়ে ফেলে, আয়াত তা বলতে থামে না।"
          },
          {
            "en": "As-Sa'di fixes the moment: the time of their punishment, when they are already in the midst of the Fire. The Muyassar reads minha, of it, as a place of severe narrowness within Jahannam itself. At-Tabari's paraphrase keeps the subject in view: these deniers of the Hour, when they are thrown from the Fire into a narrow place, their hands bound to their necks in fetters, call out there for thubur. The verse has not changed whom it is about, only where they stand.",
            "bn": "সা'দী মুহূর্তটা নির্দিষ্ট করে দেন: তাদের শাস্তির সময়, যখন তারা আগুনের ঠিক মাঝখানে। মুয়াসসার মিনহা, অর্থাৎ তার মধ্য থেকে, কথাটিকে পড়ে জাহান্নামেরই এক জায়গা হিসেবে, যা ভীষণ সংকীর্ণ। তাবারীর ব্যাখ্যায় কারা, সেটা চোখের সামনেই থাকে: কিয়ামত অস্বীকারকারী এই লোকদের যখন আগুনের এক সংকীর্ণ জায়গায় ছুড়ে ফেলা হবে, হাত গলার সঙ্গে বেড়িতে বাঁধা, তখন তারা সেখানে সুবূরকে ডাকবে। আয়াত বদলায়নি কাদের কথা বলছে। বদলেছে তারা কোথায় দাঁড়িয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Tight as Iron on a Shaft",
          "bn": "দণ্ডে আঁটা লোহার মতো"
        },
        "p": [
          {
            "en": "How narrow is the place? Ibn Kathir gives a report with its chain: Qatada, from Abu Ayyub, from Abdullah ibn 'Amr, who said: like the zujj in the spear. Ibn Kathir adds his own gloss, meaning in its narrowness. The zujj is the iron piece fitted onto a spear's shaft, which the abridged English Ibn Kathir renders as the point of a spear. The image is of metal driven onto wood until nothing can move. Ibn Kathir gives no grading for the report, and it is the word of a Companion, not of the Prophet ﷺ.",
            "bn": "জায়গাটা কতটা সংকীর্ণ? ইবন কাসীর সনদসহ একটি বর্ণনা আনেন: কাতাদা, আবু আইয়ুব থেকে, তিনি আবদুল্লাহ ইবন আমর (রাঃ) থেকে, যিনি বলেছেন: বর্শার যুজ্জের মতো। ইবন কাসীর নিজের ব্যাখ্যা জুড়ে দেন: মানে তার সংকীর্ণতায়। যুজ্জ হলো বর্শার দণ্ডে আঁটা লোহার অংশ। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ একে বলে বর্শার ডগা। ছবিটা এমন, কাঠের উপর লোহা এমনভাবে বসানো যে একটুও নড়ার উপায় নেই। ইবন কাসীর বর্ণনাটির কোনো মান উল্লেখ করেন না। আর এটি একজন সাহাবীর কথা, নবী ﷺ-এর বাণী নয়।"
          },
          {
            "en": "Al-Qurtubi has the same image by other routes. Qatada said: it was mentioned to us that Abdullah used to say, Jahannam narrows upon the disbeliever as the zujj narrows upon the spear; al-Qurtubi notes that Ibn al-Mubarak recorded it in his Raqa'iq. He adds that Ibn 'Abbas said the same, as ath-Tha'labi and al-Qushayri report from him, and that al-Mawardi relates it from Abdullah ibn 'Amr. Al-Baghawi gives it as Ibn 'Abbas's words: it narrows on them as the zujj narrows in the spear. Al-Qurtubi's line names only Abdullah, with no father's name.",
            "bn": "কুরতুবী একই ছবি আনেন অন্য পথে। কাতাদা বলেছেন: আমাদের কাছে উল্লেখ করা হয়েছে যে আবদুল্লাহ বলতেন, জাহান্নাম কাফিরের উপর এমনভাবে চেপে আসবে, যেমন বর্শার উপর যুজ্জ চেপে বসে। কুরতুবী জানান, ইবনুল মুবারক তাঁর রাকাইক গ্রন্থে এটি এনেছেন। তিনি আরও বলেন, ইবন আব্বাস (রাঃ)-ও একই কথা বলেছেন, সা'লাবী ও কুশাইরী তাঁর থেকে তা জানান। আর মাওয়ার্দী এটি আনেন আবদুল্লাহ ইবন আমর (রাঃ) থেকে। বাগাভী একে ইবন আব্বাস (রাঃ)-এর কথা হিসেবে দেন: বর্শায় যুজ্জ যেমন আঁটসাঁট, তাদের উপর জায়গাও তেমন সংকীর্ণ হবে। কুরতুবীর বর্ণনায় শুধু আবদুল্লাহ নামটি আছে, পিতার নাম নেই।"
          },
          {
            "en": "Ibn Kathir also relays, through Ibn Wahb, a report that Yahya ibn Abi Usayd raises to the Prophet ﷺ, given as an answer when he was asked about this verse and its narrow place. Ibn Kathir gives it no grading, and it was not confirmed here in a canonical collection, so this article only mentions that it exists and builds nothing on it. What remains is enough: the verse's own word, dayyiq, narrow, and the ungraded Companion reports above that picture it as iron fitted tight.",
            "bn": "ইবন কাসীর ইবন ওয়াহবের সূত্রে আরও একটি বর্ণনা আনেন, যা ইয়াহইয়া ইবন আবী উসাইদ নবী ﷺ পর্যন্ত পৌঁছান। বলা হয়েছে, এ আয়াত ও তার সংকীর্ণ জায়গা সম্পর্কে জিজ্ঞেস করা হলে এটি ছিল তাঁর জবাব। ইবন কাসীর এর কোনো মান উল্লেখ করেন না, আর কোনো প্রামাণ্য হাদীসগ্রন্থে এটি এখানে যাচাই করা যায়নি। তাই এ লেখা শুধু এর অস্তিত্বের কথা জানায়, এর উপর কিছু দাঁড় করায় না। নিশ্চিতভাবে যা বলা যায়, তা ছোট হলেও যথেষ্ট। আয়াতের নিজের শব্দ দাইয়িক, সংকীর্ণ। আর উপরের সাহাবীদের বর্ণনা, যেগুলোর মানও উল্লেখ নেই, সেই সংকীর্ণতাকে দেখায় শক্ত করে আঁটা লোহার মতো।"
          }
        ]
      },
      {
        "h": {
          "en": "Bound, and Bound to Whom?",
          "bn": "বাঁধা, কিন্তু কার সঙ্গে?"
        },
        "p": [
          {
            "en": "Muqarranin, joined together or bound, is read in several ways, and the commentators keep the readings apart. The first is Abu Salih's, which Ibn Kathir and al-Qurtubi both report: muktafin, pinioned, which the abridged English Ibn Kathir gives as tied from their shoulders. A man whose arms are bound cannot shield his face or push against the walls of a place that is already pressing in on him from every side.",
            "bn": "মুকাররানীন, অর্থাৎ জুড়ে দেওয়া বা বাঁধা, শব্দটির একাধিক পাঠ আছে, আর তাফসীরকারেরা পাঠগুলো আলাদা করেই রাখেন। প্রথমটি আবু সালিহের, ইবন কাসীর ও কুরতুবী দুজনেই তা জানান: মুকতাফীন, যাদের বাহু বেঁধে রাখা। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ একে বলে কাঁধ থেকে বাঁধা। যার বাহু বাঁধা, সে মুখ আড়াল করতে পারে না। যে জায়গা চারদিক থেকে চেপে আসছে, তার দেয়াল ঠেলে সরাতেও পারে না।"
          },
          {
            "en": "The second reading is musaffadin, shackled, with their hands joined to their necks in fetters. At-Tabari writes it into his paraphrase as the plain meaning. Al-Baghawi gives it first, al-Qurtubi gives it under the words it is said, and the Muyassar has hands bound to necks with chains. Al-Qurtubi also cites a line of the poet 'Amr ibn Kulthum, in which his side returns with captured kings muqarranin, to show the word used for prisoners led away in bonds. The picture here is of captives, not of a crowd.",
            "bn": "দ্বিতীয় পাঠ মুসাফফাদীন, শৃঙ্খলিত, যাদের হাত গলার সঙ্গে বেড়িতে জোড়া। তাবারী একে সরল অর্থ হিসেবেই নিজের ব্যাখ্যায় লিখে দেন। বাগাভী এটি প্রথমে দেন, কুরতুবী আনেন 'বলা হয়' কথাটি দিয়ে, আর মুয়াসসারে আছে শিকল দিয়ে গলার সঙ্গে বাঁধা হাত। কুরতুবী কবি আমর ইবন কুলসুমের একটি পঙ্‌ক্তিও উদ্ধৃত করেন, যেখানে কবির দল বন্দি রাজাদের মুকাররানীন অবস্থায় নিয়ে ফেরে। তিনি দেখান, বাঁধা অবস্থায় নিয়ে যাওয়া বন্দিদের জন্য শব্দটি ব্যবহার হতো। এখানে ছবিটা ভিড়ের নয়, বন্দিদের।"
          },
          {
            "en": "The third reading changes who is bound to whom. Al-Qurtubi reports from Yahya ibn Sallam that they are joined with the devils, each one tied to his own devil, and he notes that the point was discussed earlier, in Surah Ibrahim. Al-Baghawi gives the same reading under it is said: joined with the devils in chains. In this reading the companion who whispered in this life is the companion one cannot shake off in the next. Each commentator either sets the readings side by side or states one without refuting the others, and this article does not choose between them.",
            "bn": "তৃতীয় পাঠে বদলে যায়, কাকে কার সঙ্গে বাঁধা হবে। কুরতুবী ইয়াহইয়া ইবন সাল্লাম থেকে জানান, তাদের জুড়ে দেওয়া হবে শয়তানদের সঙ্গে, প্রত্যেককে তার নিজের শয়তানের সঙ্গে। তিনি এও বলেন, সূরা ইবরাহীমে এ নিয়ে আগেই আলোচনা হয়েছে। বাগাভী 'বলা হয়' কথাটি দিয়ে একই পাঠ দেন: শিকলে শয়তানদের সঙ্গে জোড়া। এ পাঠে দুনিয়ায় যে সঙ্গী কানে কুমন্ত্রণা দিত, আখিরাতে সে-ই হয়ে যায় এমন সঙ্গী, যাকে ঝেড়ে ফেলা যায় না। তাফসীরকারেরা হয় পাঠগুলো পাশাপাশি রাখেন, নয়তো একটি বলেন অন্যগুলো খণ্ডন না করে। এ লেখাও কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Crowded, Chained, Confined",
          "bn": "ভিড়, শিকল আর আটক"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse as one place that gathers three hardships together: the narrowness of the place, the crowding of those who live in it, and their binding in chains and fetters. When they reach that wretched place, he writes, and are held in the worst of confinements, they cry out. He does not choose between the readings of muqarranin; he simply names chains and fetters together. His point is the accumulation. Each hardship would be heavy on its own, and the verse lays all three on the same people at once.",
            "bn": "সা'দী আয়াতটিকে পড়েন এমন এক জায়গা হিসেবে, যেখানে তিনটি কষ্ট একসঙ্গে জমা হয়: জায়গার সংকীর্ণতা, সেখানকার বাসিন্দাদের ঠাসাঠাসি ভিড়, আর শিকল ও বেড়িতে তাদের বাঁধন। তিনি লেখেন, যখন তারা সেই অশুভ জায়গায় পৌঁছায় আর সবচেয়ে নিকৃষ্ট বন্দিত্বে আটকে যায়, তখনই তারা চিৎকার করে। মুকাররানীনের পাঠগুলোর মধ্যে তিনি কোনোটি বেছে নেন না, শুধু শিকল আর বেড়ির কথা একসঙ্গে বলেন। তাঁর মূল কথা হলো স্তূপ হয়ে জমা হওয়া। প্রতিটি কষ্ট একাই ভারী। আর আয়াত তিনটিকেই একসঙ্গে চাপিয়ে দেয় একই মানুষদের উপর।"
          },
          {
            "en": "Set beside the verses before it, the narrowness gains weight. This passage opened with complaints about a messenger who ate food and walked in the markets (25:7). The ones who had streets to walk, trade to pursue and time to raise objection after objection are now where none of that is possible: no room to move, no hand free, no way out. The surah does not state the contrast; the order of its verses sets it out, from the open market to the tightest place.",
            "bn": "আগের আয়াতগুলোর পাশে রাখলে এ সংকীর্ণতার ভার আরও বাড়ে। এ অংশ শুরু হয়েছিল এমন এক রাসূলকে নিয়ে আপত্তি দিয়ে, যিনি খাবার খান আর বাজারে চলাফেরা করেন (২৫:৭)। যাদের হাঁটার মতো পথ ছিল, ব্যবসার সুযোগ ছিল, একের পর এক আপত্তি তোলার সময় ছিল, তারা এখন এমন জায়গায়, যেখানে এর কিছুই সম্ভব নয়। নড়ার জায়গা নেই, হাত খোলা নেই, বেরোনোর পথ নেই। সূরাটি এ তুলনা মুখে বলে না, আয়াতের বিন্যাসই তা মেলে ধরে: খোলা বাজার থেকে সবচেয়ে সরু জায়গা পর্যন্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Woe or Ruin: Two Glosses",
          "bn": "হায় হায়, নাকি ধ্বংস"
        },
        "p": [
          {
            "en": "Then the cry: da'aw hunalika thubura, they call out there for thubur. At-Tabari states plainly that the people of interpretation differed over the word. Some said it is wayl, woe, and he gives this from Ibn 'Abbas by two chains, both commenting on the wording of the next verse: do not call today for one thubur. Others said it is halak, destruction, and he gives this from ad-Dahhak, again on the wording of the next verse. The glosses are close, but not the same.",
            "bn": "তারপর সেই ডাক: দাআও হুনালিকা সুবূরা, সেখানে তারা সুবূরকে ডাকবে। তাবারী সোজাসুজি বলেন, শব্দটির অর্থ নিয়ে ব্যাখ্যাকারদের মধ্যে মতভেদ আছে। কেউ বলেছেন এর অর্থ ওয়াইল, হায় হায়। এটি তিনি ইবন আব্বাস (রাঃ) থেকে দুটি সনদে আনেন, আর দুটিই পরের আয়াতের শব্দ নিয়ে: আজ একটি সুবূরকে ডেকো না। অন্যরা বলেছেন এর অর্থ হালাক, ধ্বংস। এটি তিনি আনেন দাহহাক থেকে, সেটিও পরের আয়াতের শব্দ নিয়ে। ব্যাখ্যা দুটি কাছাকাছি, তবে হুবহু এক নয়।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi set the same two names side by side: ad-Dahhak for halak, destruction, and Ibn 'Abbas for wayl, woe. Ibn Kathir gathers more into the cry: they call out with woe, with bitter regret and with loss, al-wayl wa-l-hasra wa-l-khayba. At-Tabari also reports an expert in Arabic from Basra who read thubur here as halaka, a perishing, the verbal noun of thabara in the sense of being destroyed, and who cited a line by the poet Ibn az-Ziba'ra in which the word mathbur appears.",
            "bn": "কুরতুবী ও বাগাভী একই দুটি নাম পাশাপাশি রাখেন: ধ্বংস অর্থে দাহহাক, আর হায় হায় অর্থে ইবন আব্বাস (রাঃ)। ইবন কাসীর এ ডাকের ভেতরে আরও কিছু জড়ো করেন: তারা ডাকবে হায় হায়, তীব্র আফসোস আর ব্যর্থতার কান্না নিয়ে, আল-ওয়াইল ওয়াল-হাসরা ওয়াল-খাইবা। তাবারী বসরার এক আরবি ভাষাবিদের কথাও আনেন। তাঁর মতে এখানে সুবূর মানে হালাকা, বিনাশ, যা সাবারা ক্রিয়ার মাসদার, ধ্বংস হয়ে যাওয়ার অর্থে। প্রমাণ হিসেবে তিনি কবি ইবনুয যিবারার একটি পঙ্‌ক্তি উদ্ধৃত করেন, যেখানে মাসবূর শব্দটি এসেছে।"
          },
          {
            "en": "Al-Qurtubi adds a point of grammar that changes the picture slightly. Az-Zajjaj took thubura as a verbal noun standing for its own verb, as if they say: we are ruined, utterly ruined. Others took it as the object of the calling, the thing they summon. On the first reading the cry is the ruin given a voice; on the second they call ruin to come to them. The Muyassar's paraphrase fits the second: they pray against themselves for destruction, hoping to be rid of the Fire by it.",
            "bn": "কুরতুবী ব্যাকরণের একটি কথা যোগ করেন, যাতে ছবিটা খানিক বদলে যায়। যাজ্জাজের মতে সুবূরা এখানে মাসদার, নিজের ক্রিয়ার জায়গায় বসেছে, যেন তারা বলছে: আমরা ধ্বংস হয়ে গেছি, পুরোপুরি ধ্বংস। অন্যদের মতে শব্দটি ডাকার কর্ম, অর্থাৎ যাকে তারা ডাকে। প্রথম পাঠে আর্তনাদটাই ধ্বংসের কণ্ঠস্বর। দ্বিতীয় পাঠে তারা ধ্বংসকে ডেকে আনতে চায়। মুয়াসসারের ব্যাখ্যা দ্বিতীয়টির সঙ্গে মেলে: তারা নিজেদের বিরুদ্ধেই ধ্বংসের দোয়া করে, যাতে এভাবে আগুন থেকে রেহাই মেলে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Regret of Turning Away",
          "bn": "মুখ ফেরানোর আফসোস"
        },
        "p": [
          {
            "en": "At-Tabari then gives his own account of the word. In the speech of the Arabs, he says, the root of thubur is a man's turning away from a thing; the Arabs say ma thabaraka 'an hadha, what turned you away from this? In this place, he writes, it is these people's cry of regret at having turned away, in the world, from obeying Allah and from believing in what the Prophet ﷺ brought them, until they earned His punishment. It is like a man saying: oh, my regret, oh, my grief.",
            "bn": "এরপর তাবারী শব্দটির নিজস্ব ব্যাখ্যা দেন। তিনি বলেন, আরবদের ভাষায় সুবূরের মূল হলো কোনো কিছু থেকে মানুষের মুখ ফিরিয়ে নেওয়া। বলা হয়, মা সাবারাকা আন হাযা, কিসে তোমাকে এ থেকে ফিরিয়ে রাখল? তাঁর মতে এখানে এটি ওই লোকদের আফসোসের আর্তনাদ। দুনিয়ায় তারা আল্লাহর আনুগত্য থেকে মুখ ফিরিয়েছিল, নবী ﷺ যা নিয়ে এসেছিলেন তাতে ঈমান আনা থেকেও। শেষে তারা তাঁর শাস্তির যোগ্য হয়ে গেল। যেন কেউ বলছে: হায় আমার অনুশোচনা, হায় আমার দুঃখ।"
          },
          {
            "en": "He completes the comparison with words that echo 39:56: regret for what was neglected of what was owed to Allah. On this reading the cry names its own cause. What they lament is not only the narrow place but the turning away that led to it, the same turning away that 25:11 traced to their denial of the Hour. As-Sa'di reaches a related point by another road. They call down thubur on themselves, with disgrace and exposure, and they know now that they were wrongdoers and transgressors.",
            "bn": "তুলনাটা তিনি শেষ করেন এমন কথায়, যা ৩৯:৫৬ আয়াতের প্রতিধ্বনি: আল্লাহর হকের ব্যাপারে যে অবহেলা করেছি, তার জন্য আফসোস। এ পাঠে আর্তনাদ নিজের কারণটাও বলে দেয়। তারা যে বিলাপ করে, তা শুধু সংকীর্ণ জায়গার জন্য নয়। সেই মুখ ফেরানোর জন্যও, যা তাদের এখানে এনেছে। ২৫:১১ আয়াত এ মুখ ফেরানোর মূল দেখিয়েছিল কিয়ামতকে অস্বীকারে। সা'দী অন্য পথে কাছাকাছি কথায় পৌঁছান। তারা নিজেদের উপর সুবূর ডেকে আনে, সঙ্গে লাঞ্ছনা আর অপমান। আর এখন তারা জানে যে তারা ছিল জালিম ও সীমালঙ্ঘনকারী।"
          },
          {
            "en": "As-Sa'di then adds two things. The Creator has been just with them, he writes, since He brought them to this dwelling by their own deeds. And the calling and the cry for help will neither benefit them nor spare them anything of Allah's punishment. The regret is real and the knowledge is now complete, but both have arrived after the time when either could change the outcome. At-Tabari hears regret in the cry; as-Sa'di adds that it comes when it can no longer help.",
            "bn": "সা'দী এরপর দুটি কথা যোগ করেন। তিনি লেখেন, স্রষ্টা তাদের প্রতি ইনসাফই করেছেন, কারণ তাদের নিজেদের আমলের কারণেই তিনি তাদের এ ঠিকানায় এনেছেন। আর সেই ডাকাডাকি আর সাহায্যের আর্তি তাদের কোনো উপকারে আসবে না, আল্লাহর শাস্তি থেকে কিছুই রক্ষা করবে না। আফসোস সত্যি, বোঝাও এখন পূর্ণ। কিন্তু দুটোই এসেছে এমন সময়ে, যখন আর কোনোটাই পরিণাম বদলাতে পারে না। তাবারী এ আর্তনাদে আফসোস শোনেন। সা'দী যোগ করেন, তা এসেছে এমন সময়ে, যখন আর কোনো কাজে আসে না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Cry Met With Many",
          "bn": "এক ডাকের জবাবে বহু"
        },
        "p": [
          {
            "en": "The answer to the cry comes in the very next verse, 25:14, which has its own place: do not call today for one thubur, call for many. At-Tabari explains the grammar there. Thubur is a verbal noun, and verbal nouns are not made plural; they are described instead by their length and their abundance, as one says he sat a long sitting. So one means once, and many means call it again and again. The cry of 25:13 is not silenced. It is told that it will have to go on.",
            "bn": "ডাকের জবাব আসে ঠিক পরের আয়াতে, ২৫:১৪-এ, যার নিজের আলোচনা আলাদা: আজ একটি সুবূরকে ডেকো না, বহু সুবূরকে ডাকো। তাবারী সেখানে ব্যাকরণটা খুলে বলেন। সুবূর মাসদার, আর মাসদারের বহুবচন হয় না। বরং তার দৈর্ঘ্য আর আধিক্য দিয়ে তাকে বর্ণনা করা হয়, যেমন বলা হয় সে দীর্ঘ সময় বসে রইল। তাই এক মানে একবার, আর বহু মানে বারবার ডাকো। ২৫:১৩-এর আর্তনাদকে থামিয়ে দেওয়া হয় না। তাকে জানিয়ে দেওয়া হয় যে তা চলতেই থাকবে।"
          },
          {
            "en": "No sound hadith attached to this verse was found in the texts fetched for it. At-Tabari, al-Qurtubi and al-Baghawi each relay a narration raised to the Prophet ﷺ about Iblis and the cry of thubur in the Fire; at-Tabari gives it a chain through 'Ali ibn Zayd from Anas, and none of the three grades it. Like the report Ibn Kathir relays through Ibn Wahb, it was not confirmed here in a canonical collection, so it is mentioned and not quoted, and nothing in this article rests on it.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলোতে আয়াতটির সঙ্গে যুক্ত কোনো সহীহ হাদীস পাওয়া যায়নি। তাবারী, কুরতুবী ও বাগাভী প্রত্যেকেই নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনা আনেন, যার বিষয় ইবলীস আর জাহান্নামে সুবূরের ডাক। তাবারী এর সনদ দেন আলী ইবন যায়দ হয়ে আনাস (রাঃ) পর্যন্ত, আর তিনজনের কেউই এর মান উল্লেখ করেন না। ইবন ওয়াহবের সূত্রে ইবন কাসীর যে বর্ণনা আনেন, তার মতো এটিও কোনো প্রামাণ্য হাদীসগ্রন্থে এখানে যাচাই করা যায়নি। তাই এর শুধু উল্লেখ আছে, উদ্ধৃতি নেই, আর এ লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard While It Still Helps",
          "bn": "শোনার সময় থাকতেই"
        },
        "p": [
          {
            "en": "This verse describes what its text describes: the end, as the Qur'an presents it, of those who denied the Hour and turned from the message. It names no living person and licenses nothing against any living person or community. No reader is told here who will be thrown into that place, and no one is given the right to say it of anyone. The verse is addressed to the one hearing it while hearing can still help, and the honest way to read it is to ask what it is warning me about.",
            "bn": "এ আয়াত ঠিক তা-ই বর্ণনা করে, যা তার শব্দে আছে: কুরআনের বিবরণে, যারা কিয়ামতকে অস্বীকার করেছিল আর বাণী থেকে মুখ ফিরিয়েছিল, তাদের পরিণতি। এখানে কোনো জীবিত মানুষের নাম নেই। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতিও এ আয়াত দেয় না। কাকে সেই জায়গায় ছুড়ে ফেলা হবে, তা কোনো পাঠককে এখানে বলা হয়নি, আর কারও সম্পর্কে তা বলার অধিকারও কাউকে দেওয়া হয়নি। আয়াতটি তার উদ্দেশে, যে এখন শুনছে, যখন শোনা এখনো কাজে আসে। সৎভাবে পড়ার পথ তাই একটাই: নিজেকে জিজ্ঞেস করা, এ আয়াত আমাকে কোন বিষয়ে সতর্ক করছে।"
          },
          {
            "en": "Read with at-Tabari's account of the word, the verse holds out its own remedy. The cry in the Fire is regret for having turned away. The same regret, felt today, has another name: it is the beginning of repentance, and today it can still change the outcome. The room this life gives, to walk, to choose and to come back, is exactly what the narrow place takes away. Then 25:15 asks the question the whole scene has been leading to: is that better, or the Garden of eternity?",
            "bn": "তাবারীর ব্যাখ্যার আলোয় পড়লে আয়াতটি নিজেই তার প্রতিকার দেখিয়ে দেয়। জাহান্নামের আর্তনাদ হলো মুখ ফিরিয়ে নেওয়ার আফসোস। আজ যদি সেই আফসোস জাগে, তার নাম অন্য: তা তওবার শুরু, আর আজ তা পরিণাম বদলে দিতে পারে। হাঁটার, বেছে নেওয়ার আর ফিরে আসার যে জায়গা এ জীবন দেয়, সংকীর্ণ সেই জায়গা ঠিক সেটাই কেড়ে নেয়। তারপর ২৫:১৫ আয়াত সেই প্রশ্নটা করে, পুরো দৃশ্য যার দিকে এগোচ্ছিল: ওটাই কি ভালো, নাকি চিরস্থায়ী জান্নাত?"
          }
        ]
      }
    ]
  },
  "25:15": {
    "sections": [
      {
        "h": {
          "en": "A Question Put to the Deniers",
          "bn": "অস্বীকারকারীদের প্রতি এক প্রশ্ন"
        },
        "p": [
          {
            "en": "By the time this verse arrives, the reader has just watched a terrible scene. Those who denied the Hour are dragged toward a Fire that rages and roars when it sees them from afar (25:12), thrown bound into a narrow place within it (25:13), and told to cry not for a single destruction but for many (25:14). Then the address turns: Say, is that better, or the Garden of Eternity? At-Tabari reads the opening exactly this way, as words to the deniers of the Hour: is this Fire, whose description your Lord has laid out for you, better?",
            "bn": "এই আয়াত আসার আগে পাঠক এক ভয়ংকর দৃশ্য দেখে ফেলেছে। যারা কিয়ামাত অস্বীকার করেছিল, তাদের টেনে নেওয়া হচ্ছে সেই আগুনের দিকে, যা দূর থেকে দেখলেই ক্রুদ্ধ গর্জন করে ওঠে (২৫:১২), তাদের বাঁধা অবস্থায় ছুড়ে দেওয়া হয় তার ভেতরের সংকীর্ণ কোণে (২৫:১৩), আর বলা হয় এক মৃত্যুকে নয়, বহু মৃত্যুকে ডাকতে (২৫:১৪)। এরপর সম্বোধন ঘুরে যায়: বলো, এটা ভালো, না চিরস্থায়ী জান্নাত? তাবারী আয়াতের শুরুটা ঠিক এভাবেই পড়েন, কিয়ামাত অস্বীকারকারীদের উদ্দেশে বলা কথা হিসেবে: এই আগুন, যার বর্ণনা তোমাদের রব তোমাদের দিয়েছেন, সেটা কি ভালো?"
          },
          {
            "en": "Ibn Kathir spells out what this points back to. It is, he says, the state of those wretched ones dragged on their faces to Hell, met with a scowling face, with fury and roaring, thrown into its cramped spaces bound at the shoulders, unable to move, unable to help themselves, unable to escape what they are in. Against all of that stands the alternative. The verse does not add a fresh threat; it takes the threat just given and sets a second picture beside it, so that the two can be seen together and weighed against each other.",
            "bn": "'এটা' বলতে কী বোঝানো হচ্ছে, ইবন কাসীর তা খুলে বলেন। তাঁর মতে, এটা সেই হতভাগাদের অবস্থা, যাদের মুখের উপর উপুড় করে টেনে নেওয়া হয় জাহান্নামের দিকে। সেখানে তাদের স্বাগত জানায় এক বিকৃত, ক্রুদ্ধ চেহারা, ক্রোধ আর গর্জন। তারপর কাঁধ পর্যন্ত বেঁধে ছুড়ে ফেলা হয় তার সরু জায়গাগুলোতে। তারা নড়তে পারে না, নিজেদের সাহায্য করতে পারে না, যে অবস্থায় আছে তা থেকে বেরোতেও পারে না। এই সবকিছুর বিপরীতে দাঁড়িয়ে আছে অন্য পরিণতিটি। আয়াত নতুন কোনো হুমকি যোগ করে না। এইমাত্র দেওয়া হুমকির পাশে আরেকটা ছবি বসিয়ে দেয়, যাতে দুটো একসঙ্গে দেখে একটাকে আরেকটার সঙ্গে ওজন করা যায়।"
          },
          {
            "en": "That pairing is the whole force of the line. A scene of the Fire alone frightens; a scene of the Garden alone comforts. Placed as a question with two named answers, they become a choice, and the choice is not abstract. It is the direction a person walks in this life, made visible by naming where each road ends. The verse hands the deniers, and every later reader, the clarity of seeing both destinations at once and being asked, plainly, which of the two they are living toward.",
            "bn": "এই পাশাপাশি রাখাটাই আয়াতের আসল জোর। শুধু আগুনের দৃশ্য ভয় দেখায়, শুধু জান্নাতের দৃশ্য সান্ত্বনা দেয়। কিন্তু নাম ধরে দুটো উত্তর দিয়ে প্রশ্নের আকারে সামনে রাখলে তা হয়ে যায় একটা বাছাই, আর সে বাছাই কোনো তাত্ত্বিক ব্যাপার নয়। এ হলো এই জীবনে মানুষ কোন দিকে হাঁটছে, সেটাই; প্রতিটি পথ কোথায় গিয়ে শেষ হয়, তা নাম ধরে বলে দেওয়ায় দিকটা চোখের সামনে স্পষ্ট হয়ে ওঠে। আয়াত অস্বীকারকারীদের, আর পরে যারা পড়বে তাদের প্রত্যেককে, দুটো ঠিকানা একসঙ্গে দেখার সুযোগ দেয়। তারপর সোজাসুজি জানতে চায়, দুটোর কোনটার দিকে তারা জীবন কাটাচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "How Fire Can Be Weighed",
          "bn": "আগুনকে তুলনায় আনা যায় কীভাবে"
        },
        "p": [
          {
            "en": "A careful reader stops at one word. How can the verse ask whether the Fire is better, when there is no good in the Fire at all? Al-Qurtubi raises exactly this objection and answers it. He reports, on the authority of Sibawayh, that the Arabs would say: is misery more beloved to you, or happiness, though everyone knows happiness is the more beloved. The form of a comparison does not always claim that both sides hold some share of the good; it can simply set two things against each other for the mind to judge.",
            "bn": "মনোযোগী পাঠক একটা শব্দে থমকে যায়। আগুন ভালো কিনা আয়াত এ প্রশ্ন করে কীভাবে, যেখানে আগুনে ভালো বলে তো কিছুই নেই? কুরতুবী ঠিক এই আপত্তিটাই তোলেন, আর তার জবাব দেন। তিনি সীবাওয়াইহের সূত্রে জানান, আরবরা বলত: দুঃখ তোমার কাছে বেশি প্রিয়, না সুখ? অথচ সবাই জানে সুখই বেশি প্রিয়। তুলনার এই গড়ন সবসময় দাবি করে না যে দুই পক্ষেই কিছু না কিছু ভালো আছে, বরং তা শুধু দুটো জিনিসকে মুখোমুখি দাঁড় করায় মন যাচাই করবে বলে।"
          },
          {
            "en": "He offers a second reading through the grammarian an-Nahhas, who calls it a fine explanation: the word better here is not the comparative of true equals, but is used as one might say there is good with him. Al-Qurtubi cites a line of the poet Hassan ibn Thabit built on the same turn. And he notes a further sense: the two, Paradise and the Fire, have both entered the category of dwellings, so the wording weighs the vast distance between the two stations rather than granting the Fire any worth at all.",
            "bn": "কুরতুবী দ্বিতীয় একটা ব্যাখ্যা আনেন নাহহাসের সূত্রে, যাকে তিনি চমৎকার ব্যাখ্যা বলেন: এখানে 'ভালো' শব্দটি সমান দুটি জিনিসের মধ্যে তুলনা নয়, বরং যেমন কেউ বলে 'তার কাছে ভালো কিছু আছে', তেমন। কুরতুবী এই একই ঢঙে গড়া হাসসান ইবন সাবিতের একটি কবিতার চরণও উদ্ধৃত করেন। আর তিনি আরেকটি অর্থ ধরিয়ে দেন: জান্নাত আর আগুন, দুটোই যেহেতু 'বাসস্থানের' খাতায় ঢুকে গেছে, তাই শব্দগুলো দুই অবস্থানের মধ্যকার বিশাল ফারাক মাপে, আগুনকে কোনো মূল্য দেয় না।"
          },
          {
            "en": "Al-Qurtubi keeps one more reading in view, and it cuts deepest. The question, he suggests, may be posed according to your own knowledge and belief, O disbelievers. Because they lived the deeds of the people of the Fire and turned from the Garden, they behaved as though they held the Fire to be the better bargain. The verse then holds their own choice up to them in the shape of a question: you have been living as if this were better; look now at what you have preferred.",
            "bn": "কুরতুবী আরও একটি ব্যাখ্যা সামনে রাখেন, আর সেটাই সবচেয়ে গভীরে গিয়ে বেঁধে। তাঁর মতে, প্রশ্নটা হয়তো করা হয়েছে, হে অবিশ্বাসীরা, তোমাদের নিজেদের জানা আর বিশ্বাস অনুযায়ী। তারা জাহান্নামিদের মতো আমল করত আর জান্নাত থেকে মুখ ফিরিয়ে নিত, তাই তাদের আচরণ ছিল এমন, যেন আগুনটাই লাভের সওদা। আয়াত তখন তাদের নিজেদের বাছাইটাই প্রশ্নের আকারে তাদের সামনে তুলে ধরে: তোমরা তো এমনভাবে জীবন কাটিয়েছ যেন এটাই ভালো; এবার দেখো, কোনটা তোমরা বেছে নিয়েছ।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Word Recalls",
          "bn": "'এটা' শব্দে কী ফিরে আসে"
        },
        "p": [
          {
            "en": "The small word dhalika, that, can point back to more than one thing, and al-Qurtubi lists them. On one reading it points back to the Fire just described, the nearest and most natural sense, shared by Ibn Kathir, al-Baghawi and as-Sa'di alike. On another it reaches back to 25:10, Blessed is He who, if He willed, could have made for you better than that, gardens and palaces. On a third it returns to 25:8, or a treasure is cast to him, or he has a garden to eat from, the very riches the deniers had demanded of the Prophet.",
            "bn": "ছোট্ট শব্দ 'এটা' একাধিক জিনিসের দিকে ফিরতে পারে, আর কুরতুবী সেগুলো একে একে বলেন। এক ব্যাখ্যায় এটা ফিরে যায় এইমাত্র বর্ণিত আগুনের দিকে; এটাই সবচেয়ে কাছের ও স্বাভাবিক অর্থ, যা ইবন কাসীর, বাগাভী আর সাদী সবাই মানেন। আরেক ব্যাখ্যায় এটা পৌঁছে যায় ২৫:১০ আয়াতে: মহাকল্যাণময় তিনি, যিনি ইচ্ছে করলে তোমাকে এর চেয়ে ভালো কিছু দিতে পারতেন, বাগান আর প্রাসাদ। তৃতীয় ব্যাখ্যায় এটা ফেরে ২৫:৮ আয়াতে: তার কাছে ধন-ভান্ডার ফেলা হয় না কেন, বা তার একটা বাগান হয় না কেন? এ সেই সম্পদ, যা অস্বীকারকারীরা নবীর কাছে দাবি করেছিল।"
          },
          {
            "en": "The readings are not rivals so much as layers. Whether that means the Fire of the doomed, or the fleeting comforts God could grant in this world, or the treasure the deniers wished for, the answer the verse presses is the same: none of these is better than the Garden of Eternity. Set the worst end against it and the Garden wins; set the best of this world against it and the Garden still wins. The comparison is built so that every candidate on the other side falls short.",
            "bn": "এই ব্যাখ্যাগুলো একে অপরের প্রতিদ্বন্দ্বী নয়, বরং একটার উপর আরেকটা স্তর। 'এটা' মানে হতভাগাদের আগুন হোক, কিংবা দুনিয়ায় আল্লাহ যে ক্ষণস্থায়ী সুখ দিতে পারেন তা, অথবা অস্বীকারকারীদের চাওয়া ধন, আয়াত একই জবাবের দিকে ঠেলে দেয়: এর কোনোটাই চিরস্থায়ী জান্নাতের চেয়ে ভালো নয়। সবচেয়ে খারাপ পরিণতিকে এর পাশে রাখলে জান্নাত জেতে; দুনিয়ার সেরা জিনিস রাখলেও জান্নাতই জেতে। তুলনাটা এমনভাবে সাজানো যে অপর পাশের প্রতিটি জিনিসই পিছিয়ে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Garden Without an End",
          "bn": "যে জান্নাতের শেষ নেই"
        },
        "p": [
          {
            "en": "The Garden is named not merely as a garden but as the Garden of Eternity, jannat al-khuld. At-Tabari fixes the sense of the word: the garden of eternity whose bliss endures and does not perish. The point is not the beauty of the place alone but its permanence. What ends, however lovely, carries the ache of its ending. This is a good with the ending taken out of it, so that nothing in it is shadowed by the knowledge that it will someday be lost.",
            "bn": "জান্নাতকে শুধু জান্নাত বলা হয়নি, বলা হয়েছে চিরস্থায়ী জান্নাত, জান্নাতুল খুলদ। তাবারী শব্দটির অর্থ স্থির করে দেন: চিরস্থায়িতার সেই বাগান, যার নিয়ামত টিকে থাকে, শেষ হয় না। এখানে মূল কথা শুধু জায়গাটার সৌন্দর্য নয়, তার স্থায়িত্ব। যা শেষ হয়ে যায়, তা যত সুন্দরই হোক, তার ভেতরে শেষ হওয়ার এক ব্যথা লুকিয়ে থাকে। এ এমন এক নিয়ামত যার ভেতর থেকে শেষটাকে তুলে নেওয়া হয়েছে, ফলে এর কোনো কিছুই একদিন হারিয়ে যাওয়ার আশঙ্কায় ম্লান হয় না।"
          },
          {
            "en": "As-Sa'di closes his comment on the verse with the same weight, describing it as a place they return to, settle in, and abide within forever, unendingly. There is no death after it to fear, no expulsion to dread, no clock running down. Set beside the narrow, chained place of 25:13, the contrast is total: one is confinement without release, the other a home without an end. The word eternity is doing the deciding work; it is what makes the two ends genuinely incomparable.",
            "bn": "সাদী আয়াতের আলোচনা শেষ করেন একই ভার দিয়ে। তিনি একে বলেন এমন জায়গা, যেখানে তারা ফিরে আসে, থিতু হয়, আর চিরকাল থেকে যায়, যার কোনো শেষ নেই। এর পরে ভয় পাওয়ার মতো কোনো মৃত্যু নেই, বের করে দেওয়ার কোনো আশঙ্কা নেই, ফুরিয়ে আসা কোনো সময় নেই। ২৫:১৩ আয়াতের সরু, শিকলে বাঁধা জায়গার পাশে রাখলে ফারাকটা আকাশ-পাতাল: একটা মুক্তিহীন বন্দিদশা, অন্যটা শেষহীন এক ঘর। এখানে ফয়সালা করে দিচ্ছে 'চিরস্থায়ী' শব্দটাই; এটাই দুই পরিণতিকে সত্যিকার অর্থে অতুলনীয় করে তোলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Promise Already Given",
          "bn": "আগেই দেওয়া এক ওয়াদা"
        },
        "p": [
          {
            "en": "Notice the verb: the Garden is something that has been promised to the God-conscious. It is not described as a prize that might be won if things go well, but as a pledge already spoken. At-Tabari ties the promise to a life: it is promised to whoever feared his Lord in this world by obeying Him in what He commanded and forbade. As-Sa'di makes the link tighter still, saying that whoever upholds taqwa, God has already promised it to him. The Garden is owed on a word that God has given.",
            "bn": "ক্রিয়াটা খেয়াল করুন: জান্নাতের ওয়াদা মুত্তাকীদের আগেই দেওয়া হয়ে গেছে। এটা এমন পুরস্কার নয়, যা ভাগ্য ভালো হলে হয়তো মিলবে; এটা আগেই দেওয়া এক প্রতিশ্রুতি। তাবারী এই ওয়াদাকে একটা জীবনের সঙ্গে বেঁধে দেন: যে দুনিয়ায় তার রবকে ভয় করেছে, তাঁর আদেশ-নিষেধ মেনে তাঁর আনুগত্য করেছে, তাকেই এর ওয়াদা দেওয়া হয়েছে। সাদী বাঁধনটা আরও শক্ত করেন: যে তাকওয়া ধরে রাখে, আল্লাহ তাকে এর ওয়াদা দিয়ে রেখেছেন। জান্নাত পাওনা হয়েছে আল্লাহর দেওয়া কথার জোরে।"
          },
          {
            "en": "Who exactly is promised it? Al-Muyassar glosses the God-conscious as those who fear the punishment of their Lord, so the door is not narrow. And the certainty grows firmer in the next verse: 25:16 calls it a promise resting upon your Lord, and Ibn Kathir, reporting the older Arabic scholars, glosses the words a promise requested to mean a binding pledge that must inevitably come to pass. So the tone here is not the dread of the Fire scene but its opposite: hope resting on a guarantee. The Fire is a warning; the Garden is a promise kept.",
            "bn": "ঠিক কাকে এর ওয়াদা দেওয়া হয়েছে? মুয়াসসার মুত্তাকীদের ব্যাখ্যা করেন এভাবে, যারা তাদের রবের শাস্তিকে ভয় করে, কাজেই দরজাটা সরু নয়। আর পরের আয়াতে নিশ্চয়তা আরও পোক্ত হয়: ২৫:১৬ একে বলে তোমার রবের উপর বর্তানো এক ওয়াদা, আর ইবন কাসীর প্রাচীন আরবি ভাষাবিদদের সূত্রে 'চাওয়া ওয়াদা' কথাটির অর্থ করেন এক অলঙ্ঘনীয় অঙ্গীকার, যা অবশ্যই ঘটবে। তাই এখানকার সুর আগুনের দৃশ্যের আতঙ্ক নয়, বরং তার উল্টো: এক নিশ্চয়তার উপর দাঁড়ানো আশা। আগুন এক সতর্কবার্তা, আর জান্নাত রক্ষা-করা এক ওয়াদা।"
          }
        ]
      },
      {
        "h": {
          "en": "Earned, and Come Home To",
          "bn": "অর্জিত, আবার ফেরার ঠিকানা"
        },
        "p": [
          {
            "en": "The verse ends by calling the Garden two things at once: for them it is a reward and a destination. The first word, jaza', is recompense earned. At-Tabari reads it as the requital of the God-conscious for their deeds done for God in this world by obeying Him, and the reward of their taqwa. Al-Baghawi glosses the same word simply as thawab, reward. The Garden, on this half of the verse, is wages: it answers to a life of obedience, given back in kind.",
            "bn": "আয়াত শেষ হয় জান্নাতকে একসঙ্গে দুটো নামে ডেকে: তাদের জন্য এটা প্রতিদান, আর ফেরার ঠিকানা। প্রথম শব্দ 'জাযা' মানে অর্জিত বিনিময়। তাবারীর ব্যাখ্যায় এটা মুত্তাকীদের সেই বদলা, যা তারা পাবে দুনিয়ায় আল্লাহর আনুগত্য করে তাঁর জন্য যে আমল করেছে তার বিনিময়ে; এটা তাদের তাকওয়ার পুরস্কার। বাগাভী শব্দটির অর্থ করেন সোজা সওয়াব, প্রতিদান। আয়াতের এই অংশে জান্নাত যেন মজুরি: আনুগত্যে কাটানো জীবনের জবাব, যেমন আমল তেমন ফল।"
          },
          {
            "en": "The second word, masir, turns the same place into a homecoming. At-Tabari explains it as a destination the God-conscious come to in the Hereafter; al-Baghawi renders it a place of return; as-Sa'di calls it a refuge they go back to and settle in. So the Garden is not only what obedience earns but where the traveler finally arrives. A reward can feel like a transaction; a destination speaks of belonging. The verse holds both, so that the end of the road is at once justly given and truly home.",
            "bn": "দ্বিতীয় শব্দ, মাসীর, সেই একই জায়গাকে বানিয়ে দেয় ফেরার ঠিকানা। তাবারী এর ব্যাখ্যা করেন আখিরাতে মুত্তাকীরা যেখানে এসে পৌঁছবে সেই গন্তব্য হিসেবে; বাগাভী বলেন প্রত্যাবর্তনের জায়গা; সাদী বলেন এমন আশ্রয় যেখানে তারা ফিরে গিয়ে থিতু হয়। তাই জান্নাত শুধু আনুগত্যের অর্জন নয়, পথিক শেষে যেখানে এসে পৌঁছয় সেই জায়গাও। প্রতিদানকে মনে হতে পারে এক লেনদেন, কিন্তু ঠিকানা বলে আপন হয়ে ওঠার কথা। আয়াত দুটোই ধরে রাখে, যাতে পথের শেষটা একই সঙ্গে ন্যায্যভাবে দেওয়া আর সত্যিকারের ঘর হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Beyond What Eyes Have Seen",
          "bn": "চোখ যা কখনো দেখেনি"
        },
        "p": [
          {
            "en": "How good is this promised reward? The Prophet, peace be upon him, reported a saying of God that matches the verse closely. In Sahih al-Bukhari, Abu Hurayra relates that God said: I have prepared for My pious slaves what no eye has seen, no ear has heard, and what no human heart has conceived. The wording lands on the same note as the verse: a Garden prepared and promised for the God-conscious, a reward laid up in advance for those who obeyed.",
            "bn": "এই ওয়াদা-করা প্রতিদান কতখানি ভালো? নবী ﷺ আল্লাহর একটি বাণী বর্ণনা করেছেন যা আয়াতের সঙ্গে খুব মেলে। সহীহ বুখারীতে আবু হুরায়রা (রাঃ) বর্ণনা করেন, আল্লাহ বলেছেন: আমি আমার নেক বান্দাদের জন্য এমন জিনিস তৈরি করে রেখেছি যা কোনো চোখ দেখেনি, কোনো কান শোনেনি, আর কোনো মানুষের অন্তরে যার কল্পনাও আসেনি। এ কথার সুর আয়াতের সুরেই বাজে: মুত্তাকীদের জন্য তৈরি করে রাখা আর ওয়াদা করা এক জান্নাত, যারা আনুগত্য করেছে তাদের জন্য আগে থেকে জমিয়ে রাখা এক প্রতিদান।"
          },
          {
            "en": "The same report adds an invitation: if you wish, recite the verse, No soul knows what is kept hidden for it of joy, as a reward for what they used to do (32:17). That closing phrase, a reward for what they used to do, is the very jaza' of our verse, and the hidden joy no heart has imagined is its Garden. Ibn Kathir, commenting on the next verse, gathers exactly this: delights of food, drink, dwelling and more that no eye has seen and no heart has grasped. The promise is real, and it is larger than the mind that reaches for it.",
            "bn": "একই বর্ণনায় একটা আহ্বানও আছে: ইচ্ছে হলে এ আয়াতটি পড়ো, কোনো প্রাণ জানে না তার জন্য চোখ জুড়ানোর কী লুকিয়ে রাখা হয়েছে, তাদের কাজের প্রতিদান হিসেবে (৩২:১৭)। শেষের কথাটা, 'তাদের কাজের প্রতিদান', আমাদের আয়াতের সেই 'জাযা'-ই; আর যে লুকানো আনন্দ কোনো অন্তর কল্পনাও করেনি, সেটাই আমাদের আয়াতের জান্নাত। ইবন কাসীর পরের আয়াতের ব্যাখ্যায় ঠিক এটাই জড়ো করেন: খাবার, পানীয়, বাসস্থান, আরও এমন সব নিয়ামত, যা কোনো চোখ দেখেনি, কোনো অন্তর ধারণা করতে পারেনি। ওয়াদাটা সত্যি, আর যে মন তাকে ছুঁতে চায়, তার চেয়ে ঢের বড়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Choice a Life Makes",
          "bn": "জীবন যে পছন্দটা করে"
        },
        "p": [
          {
            "en": "Why put it as a question at all? As-Sa'di reads the whole line as God making plain the folly of their judgment and their choosing the harmful over the beneficial. A statement could have informed them; a question makes them answer. Standing between a named Fire and a named Garden, the deniers are made to say, if only to themselves, which they are actually choosing. And the honesty of that is the mercy in it: nobody is condemned in the dark, everyone is shown the two ends and asked.",
            "bn": "প্রশ্নের আকারে বলা হলো কেন? সাদীর ব্যাখ্যায়, আল্লাহ এখানে দেখিয়ে দিচ্ছেন তাদের বিচার কত বোকামির, তারা উপকারী ছেড়ে ক্ষতিকরটাই বেছে নিচ্ছে। শুধু ঘোষণা দিলে তারা কেবল জানত; প্রশ্ন তাদের জবাব দিতে বাধ্য করে। নাম ধরে বলা এক আগুন আর নাম ধরে বলা এক জান্নাতের মাঝখানে দাঁড়িয়ে অস্বীকারকারীদের বলতেই হয়, অন্তত মনে মনে, তারা আসলে কোনটা বেছে নিচ্ছে। এই খোলাখুলি ভাবটাই এর ভেতরের রহমত: কাউকে অন্ধকারে রেখে দোষী সাব্যস্ত করা হয় না; সবাইকে দুই পরিণতি দেখিয়ে তারপর জিজ্ঞেস করা হয়।"
          },
          {
            "en": "This is a pattern in the Qur'an, not an isolated case. Ibn Kathir points to Surat as-Saffat, where God describes the joy of the people of the Garden and then asks, Is that better as hospitality, or the tree of Zaqqum? (37:62). The same balance is struck: name the good end, name the bitter end, and let the hearer weigh them. When the two are set side by side and spoken aloud, the choice that a life has been quietly making all along is brought into the open where it can still be changed.",
            "bn": "এটা কুরআনের একটা রীতি, একবারের ঘটনা নয়। ইবন কাসীর সূরা সাফফাতের কথা মনে করিয়ে দেন, যেখানে আল্লাহ জান্নাতবাসীদের আনন্দের বর্ণনা দিয়ে তারপর প্রশ্ন করেন: আপ্যায়ন হিসেবে এটা ভালো, না যাক্কুম গাছ? (৩৭:৬২)। সেখানেও একই ভারসাম্য: ভালো পরিণতির নাম বলা, তিক্ত পরিণতির নাম বলা, তারপর শ্রোতাকে ওজন করতে দেওয়া। দুটো পাশাপাশি রেখে মুখে উচ্চারণ করলে একটা জীবন এতদিন চুপচাপ যা বেছে আসছিল, তা খোলা জায়গায় বেরিয়ে আসে, যেখানে এখনো তা বদলানো যায়।"
          },
          {
            "en": "So the verse leaves its reader with a mirror, not a verdict. It does not say the Garden is out of reach or the Fire already sealed; it draws both, calls one a promise to the God-conscious, and asks which way I am facing. Most of us would never, in words, choose the Fire. The question is quieter and harder: does the direction of my days, the small and steadily repeated choices of them, actually bend toward the homecoming I claim to want? Naming the two ends is how the verse makes that question impossible to avoid.",
            "bn": "তাই আয়াত পাঠকের হাতে তুলে দেয় একটা আয়না, কোনো রায় নয়। আয়াত বলে না যে জান্নাত নাগালের বাইরে, বা আগুন আগেই পাকা হয়ে গেছে। দুটোরই ছবি আঁকে, একটাকে বলে মুত্তাকীদের দেওয়া ওয়াদা, তারপর জিজ্ঞেস করে, আমি কোন দিকে মুখ করে আছি। আমাদের বেশির ভাগই মুখে কখনো আগুন বেছে নেব না। প্রশ্নটা আরও নীরব, আরও কঠিন: আমার দিনগুলো, প্রতিদিনের ছোট ছোট বারবার করা সিদ্ধান্তগুলো, সত্যিই কি সেই ঘরে ফেরার দিকে ঝুঁকে আছে, যা আমি চাই বলে দাবি করি? দুই পরিণতির নাম বলে দিয়ে আয়াত এই প্রশ্ন এড়ানোর আর কোনো পথ রাখে না।"
          }
        ]
      }
    ]
  },
  "25:16": {
    "sections": [
      {
        "h": {
          "en": "What the Promise Holds",
          "bn": "ওয়াদার ভেতরে কী আছে"
        },
        "p": [
          {
            "en": "Lahum fiha ma yasha'una khalidin: for them in it is whatever they wish, and they abide there. The verse before named the Garden of Eternity and said that it had been promised to the God-fearing (25:15). This verse carries it on. At-Tabari fills in the pronouns: for these God-fearing people, in the Garden Allah promised them, is what they wish. The question that opens the passage and the name of that Garden belong to the reflection on 25:15. Here the promise is opened.",
            "bn": "লাহুম ফীহা মা ইয়াশাঊনা খালিদীন: সেখানে তাদের জন্য আছে যা তারা চাইবে, আর সেখানেই তারা থেকে যাবে। আগের আয়াত চিরস্থায়ী জান্নাতের নাম নিয়েছে, বলেছে মুত্তাকীদের এর ওয়াদা দেওয়া হয়েছে (২৫:১৫)। এই আয়াত সেখান থেকেই এগোয়। সর্বনামগুলো কার দিকে, তাবারী তা ধরিয়ে দেন: এই মুত্তাকীদের জন্য, আল্লাহর ওয়াদা করা সেই জান্নাতে, আছে তাদের চাওয়ার সবকিছু। কথার শুরুতে যে প্রশ্ন, আর ওই জান্নাতের নামের যে অর্থ, তার আলোচনা আছে ২৫:১৫ আয়াতের লেখায়। এখানে ওয়াদাটা খুলে দেখানো হচ্ছে।"
          },
          {
            "en": "By our own count the verse has ten Arabic words, in two equal halves. The first five say what these people have. The other five say what stands behind it: kana 'ala rabbika wa'dan mas'ula, it is upon your Lord a promise asked for. Most of the commentaries read here stay longest with the last word, mas'ul. Asked for by whom, and when? Or does it mean something other than a request? They do not all give the same answer.",
            "bn": "আমাদের গণনায় আয়াতটিতে দশটি আরবি শব্দ, সমান দুই ভাগে। প্রথম পাঁচটি বলে এই মানুষগুলো কী পাবে। বাকি পাঁচটি বলে এর পেছনে কী আছে: কানা আলা রাব্বিকা ওয়া'দাম মাসঊলা, এ তোমার রবের উপর এমন ওয়াদা যা চাওয়া হয়। এখানে পড়া তাফসীরগুলোর বেশির ভাগই সবচেয়ে বেশি সময় দেয় শেষ শব্দ মাসঊল-কে। চাওয়া হয়, কিন্তু কে চায়, কখন চায়? নাকি শব্দটার অর্থ চাওয়া নয়, অন্য কিছু? সবার জবাব এক নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Top of the List",
          "bn": "তালিকার সবচেয়ে উপরে"
        },
        "p": [
          {
            "en": "Whatever they wish: at-Tabari explains it as what souls desire and what eyes delight in, words that recall 43:71. Al-Qurtubi says only: of the bliss. Ibn Kathir names food and drink, clothing and homes, mounts and sights, and other things that no eye has seen, no ear has heard and no heart has imagined. The hadith behind that last phrase is given in the reflections on 25:15 and 32:17, and how far such a wish can reach is followed at 16:31.",
            "bn": "যা তারা চাইবে: তাবারীর ব্যাখ্যায় তা হলো মন যা কামনা করে আর চোখ যাতে জুড়ায়। কথাটা ৪৩:৭১ আয়াতকে মনে করিয়ে দেয়। কুরতুবী শুধু বলেন, নিয়ামতের মধ্য থেকে। ইবন কাসীর নাম ধরে বলেন খাবার ও পানীয়, পোশাক ও ঘর, বাহন ও দৃশ্যের কথা। তারপর আরও এমন সব জিনিস, যা কোনো চোখ দেখেনি, কোনো কান শোনেনি, কোনো অন্তরে যার ভাবনাও আসেনি। শেষের কথাটা যে হাদীস থেকে, তা আছে ২৫:১৫ ও ৩২:১৭ আয়াতের লেখায়। আর এমন চাওয়া কত দূর যেতে পারে, সে আলোচনা ১৬:৩১ আয়াতে।"
          },
          {
            "en": "As-Sa'di's list is the longest, and it climbs. He glosses they wish as they ask for, with their hopes and their will fastened to it. Then he counts: food and drink, high palaces, gardens and fruit, rivers they direct wherever they like, moving voices, visits between friends, the enjoyment of meeting those they love. Higher than all of that, he says, is looking at the Face of the merciful Lord, hearing His speech, being near Him, happy in His pleasure and safe from His anger. The reflections on 10:26 and 75:23 treat that sight.",
            "bn": "সবচেয়ে লম্বা তালিকা সা'দীর, আর তা ধাপে ধাপে উপরে ওঠে। তারা চাইবে কথাটার অর্থ তিনি করেন, তারা তলব করবে, তাদের আশা আর ইচ্ছা যার সঙ্গে জড়িয়ে থাকবে। তারপর গুনতে থাকেন: খাবার ও পানীয়, উঁচু প্রাসাদ, বাগান আর ফল, এমন নদী যা তারা যেদিকে খুশি বইয়ে নেবে, মন ছুঁয়ে যাওয়া সুর, ভাই-বন্ধুদের দেখা-সাক্ষাৎ, প্রিয়জনকে কাছে পাওয়ার আনন্দ। তাঁর কথায়, এ সবকিছুর উপরে আছে দয়াময় রবের চেহারার দিকে তাকানো, তাঁর কথা শোনা, তাঁর কাছে থাকা, তাঁর সন্তুষ্টিতে সুখী হওয়া আর তাঁর অসন্তুষ্টি থেকে নিরাপদ থাকা। সেই দেখার আলোচনা ১০:২৬ ও ৭৫:২৩ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Leaves the Other",
          "bn": "কেউ কাউকে ছেড়ে যাবে না"
        },
        "p": [
          {
            "en": "Khalidin, abiding. At-Tabari gives it two sides: they do not pass away from the Garden, and its bliss does not pass away from them. A good thing here can end in either way. The house stands and its owner has died, or the owner lives and the house is gone. His gloss shuts both doors. Ibn Kathir adds that they will want no move away from it, the words of 18:108. As-Sa'di goes a step further: this bliss lasts, and it also increases as time passes. In 25:15 a word from this same root described the Garden; here it describes the people in it.",
            "bn": "খালিদীন, চিরকাল থাকবে। তাবারী এর দুটি দিক দেখান: তারা জান্নাত থেকে সরে যাবে না, আর জান্নাতের নিয়ামতও তাদের থেকে সরে যাবে না। দুনিয়ার ভালো জিনিস দুভাবেই ফুরায়। কখনো বাড়ি দাঁড়িয়ে থাকে, মালিক চলে যান। কখনো মালিক বেঁচে থাকেন, বাড়ি থাকে না। তাবারীর ব্যাখ্যা দুই পথই বন্ধ করে দেয়। ইবন কাসীর যোগ করেন, তারা সেখান থেকে সরতেও চাইবে না। কথাটা ১৮:১০৮ আয়াতের। সা'দী আরও এক ধাপ এগোন: এই নিয়ামত শুধু টিকেই থাকে না, সময়ের সঙ্গে বাড়তেও থাকে। ২৫:১৫ আয়াতে এই একই মূলের শব্দ ছিল জান্নাতের পরিচয়, এখানে তা জান্নাতের মানুষদের।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked For in This World",
          "bn": "দুনিয়ায় থাকতেই চাওয়া"
        },
        "p": [
          {
            "en": "Who asked? At-Tabari answers: the believers did, in this world, when they said, grant us what You promised us through Your messengers (3:194). He then puts the line in his own words. Giving the believers the Garden of Eternity in the Hereafter was a promise Allah made them for their obeying Him in this world and for their asking Him for it. Al-Baghawi glosses the word as matlub, sought, and explains it in the same way with the same verse. Two things, then, stand beside the promise: a life of obedience, and a request.",
            "bn": "কে চেয়েছিল? তাবারীর জবাব: মুমিনরা, এই দুনিয়াতেই, যখন তারা বলেছিল, তোমার রাসূলদের মাধ্যমে আমাদের যে ওয়াদা দিয়েছ তা আমাদের দাও (৩:১৯৪)। তারপর তিনি পুরো কথাটা নিজের ভাষায় বলেন। আখিরাতে মুমিনদের চিরস্থায়ী জান্নাত দেওয়া ছিল আল্লাহর ওয়াদা। এ ওয়াদা তিনি দিয়েছেন দুনিয়ায় তারা তাঁর আনুগত্য করেছে বলে, আর তাঁর কাছে তা চেয়েছে বলে। বাগাভী শব্দটার অর্থ করেন মাতলূব, যা তলব করা হয়েছে। একই আয়াত এনে তিনি একই ব্যাখ্যা দেন। ওয়াদার পাশে তাহলে দাঁড়িয়ে আছে দুটি জিনিস: আনুগত্যের জীবন, আর একটি চাওয়া।"
          },
          {
            "en": "At-Tabari supports this from Ibn 'Abbas (RA), through 'Ata' al-Khurasani: they asked for what He had promised them, and sought its fulfilment. Ibn Kathir has the saying from Ibn 'Abbas by way of 'Ata' too, but in another form. There it is not an account of what people did. It is a call to do it: ask for what you were promised, and it will be fulfilled. The first form looks back on the asking; the second invites it. In both, the promise and the request belong together.",
            "bn": "এর পক্ষে তাবারী আতা খুরাসানীর সূত্রে ইবন আব্বাস (রাঃ)-এর কথা আনেন: আল্লাহ তাদের যে ওয়াদা দিয়েছিলেন তারা তা চাইল, আর তা পূরণের আবেদন করল। ইবন কাসীরও কথাটা আতার মাধ্যমেই ইবন আব্বাস থেকে এনেছেন, তবে অন্য রূপে। সেখানে মানুষ কী করেছিল তার বিবরণ নেই, আছে করার ডাক: তোমাদের যে ওয়াদা দেওয়া হয়েছে তা চাও, পূরণ করা হবে। প্রথম রূপ পেছনের চাওয়ার দিকে তাকায়, দ্বিতীয়টি চাইতে ডাকে। দুটোতেই ওয়াদা আর চাওয়া একসঙ্গে বাঁধা।"
          },
          {
            "en": "Al-Qurtubi brings two more early voices. Al-Kalbi says that Allah promised the believers the Garden as a reward for their deeds, so they asked Him for that promise in the words of 3:194. Zayd ibn Aslam says that they asked Allah for the Garden in this world and turned to Him in du'a with longing, so in the Hereafter He answered them and gave them what they sought. This, al-Qurtubi remarks, goes back to the first view. Why ask for a thing already promised? The reflection on 40:55 records an answer: the asking is itself worship.",
            "bn": "কুরতুবী আরও দুজন আদি তাফসীরকারের কথা আনেন। কালবী বলেন, আল্লাহ মুমিনদের আমলের প্রতিদান হিসেবে জান্নাতের ওয়াদা দিয়েছেন, তাই তারা ৩:১৯৪ আয়াতের ভাষায় সেই ওয়াদা চেয়েছে। যায়দ ইবন আসলাম বলেন, তারা দুনিয়ায় আল্লাহর কাছে জান্নাত চেয়েছে, আগ্রহ নিয়ে দোয়ায় তাঁর দিকে ঝুঁকেছে। তাই আখিরাতে তিনি তাদের ডাকে সাড়া দিলেন, যা চেয়েছিল তা-ই দিলেন। কুরতুবীর মন্তব্য, এ কথা প্রথম মতেই গিয়ে মেলে। যার ওয়াদা হয়েই গেছে তা আবার চাওয়া কেন? ৪০:৫৫ আয়াতের লেখায় তার একটা জবাব আছে: চাওয়াটাই ইবাদত।"
          }
        ]
      },
      {
        "h": {
          "en": "Measured Like Daily Bread",
          "bn": "রুজির মতোই মেপে রাখা"
        },
        "p": [
          {
            "en": "Ibn Zayd's explanation, in at-Tabari, begins on the same ground. They asked Him for it in this world, he says, and He gave them what He had promised when they asked Him to give it. Then he sets beside it the food we eat. Allah fixed the provisions of His servants in the earth before He created them, and made them sustenance for those who ask; in the same way He fixed this upon their asking. And he recited 41:10, where the earth's provisions are measured out, alike for those who ask.",
            "bn": "ইবন যায়দের ব্যাখ্যাও তাবারীতে আছে। শুরুটা একই জায়গা থেকে। তিনি বলেন, তারা দুনিয়ায় তাঁর কাছে তা চেয়েছে, আর চাওয়ার পর তিনি তাদের ওয়াদার জিনিস দিয়েছেন। এরপর পাশে রাখেন আমাদের রোজকার খাবার। বান্দাদের সৃষ্টি করার আগেই আল্লাহ জমিনে তাদের রিজিক ঠিক করে রেখেছেন, যারা চায় তাদের খোরাক বানিয়েছেন। তেমনি এটাও তিনি ঠিক করেছেন তাদের চাওয়ার উপর। তারপর তিনি পড়লেন ৪১:১০ আয়াত, যেখানে জমিনের খোরাক মেপে দেওয়া হয়েছে, যারা চায় তাদের জন্য সমানভাবে।"
          },
          {
            "en": "The reflection on 41:10 sets out the readings of that closing phrase, his among them. What he adds here is the likeness. Food was measured out before there was anyone to be hungry, and people still plough, sow and pray for rain. Nobody leaves the field alone because provision is decreed. To leave the Garden out of our du'a because it has been promised would make as little sense. That application is ours, not Ibn Zayd's.",
            "bn": "৪১:১০ আয়াতের শেষ কথাটা কে কীভাবে পড়েছেন, তাঁর পাঠসহ সে আলোচনা ওই আয়াতের লেখায় আছে। এখানে তিনি যোগ করেন তুলনাটা। খিদে পাওয়ার মতো কেউ আসার আগেই খাবার মাপা হয়ে গেছে। তবু মানুষ জমি চষে, বীজ বোনে, বৃষ্টির জন্য দোয়া করে। রিজিক লেখা আছে বলে কেউ মাঠ ফেলে রাখে না। তাহলে ওয়াদা হয়ে গেছে বলে দোয়া থেকে জান্নাত বাদ দেওয়াও চলে না। এই প্রয়োগটুকু আমাদের, ইবন যায়দের নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Other Voices That Ask",
          "bn": "আরও যারা চায়"
        },
        "p": [
          {
            "en": "Muhammad ibn Ka'b al-Qurazi hears someone else in the word. The angels ask for it on the believers' behalf: Our Lord, admit them to the gardens of 'Adn which You have promised them (40:8). Al-Baghawi, al-Qurtubi and Ibn Kathir all carry his view. Set his verse beside at-Tabari's, and we notice a likeness: in 3:194 people say what You promised us, and in 40:8 angels say which You have promised them. The reflection on 40:8 follows the angels' prayer through.",
            "bn": "মুহাম্মাদ ইবন কা'ব কুরাযী শব্দটার মধ্যে শোনেন অন্য কারও গলা। মুমিনদের হয়ে তা চান ফেরেশতারা: হে আমাদের রব, তাদের আদন জান্নাতে দাখিল করো, যার ওয়াদা তুমি তাদের দিয়েছ (৪০:৮)। বাগাভী, কুরতুবী ও ইবন কাসীর তিনজনই তাঁর মতটা এনেছেন। তাঁর আয়াত আর তাবারীর আয়াত পাশাপাশি রাখলে একটা মিল আমাদের চোখে পড়ে। ৩:১৯৪ আয়াতে মানুষ বলে, আমাদের যে ওয়াদা দিয়েছ। ৪০:৮ আয়াতে ফেরেশতারা বলেন, তাদের যে ওয়াদা দিয়েছ। ফেরেশতাদের দোয়াটির পুরো আলোচনা ৪০:৮ আয়াতের লেখায়।"
          },
          {
            "en": "Abu Hazim, in Ibn Kathir, moves the asking to the Day itself. When the Day of Resurrection comes, the believers will say: Our Lord, we did for You what You commanded us, so fulfil for us what You promised us. That, he says, is the promise asked for. As-Sa'di names no time. Allah's God-fearing servants, he says, ask Him for it with the tongue of their state and the tongue of their speech. None of these commentators says that his answer rules out the others, and this page does not choose between them.",
            "bn": "ইবন কাসীরের তাফসীরে আবু হাযিম এই চাওয়াকে নিয়ে যান খোদ কিয়ামাতের দিনে। সেদিন মুমিনরা বলবে: হে আমাদের রব, তুমি আমাদের যা আদেশ করেছিলে আমরা তোমার জন্য তা করেছি, এবার আমাদের যে ওয়াদা দিয়েছিলে তা পূরণ করো। তাঁর মতে এটাই সেই চাওয়া ওয়াদা। সা'দী কোনো সময়ের কথা বলেন না। তাঁর ভাষায়, আল্লাহর মুত্তাকী বান্দারা তাঁর কাছে তা চায় অবস্থার ভাষায়, আবার মুখের ভাষায়ও। এঁদের কেউই বলেন না যে তাঁর জবাবে অন্যদের জবাব বাতিল হয়ে যায়। এ লেখাও কোনো একটা বেছে নেয় না।"
          },
          {
            "en": "As-Sa'di leaves the two tongues unexplained. We hear them this way, and the reading is only ours: words ask when the hands are raised, and a state asks when a life leans towards what it says it wants. Someone who prays for the Garden, then guards the next prayer and gives back what he owes, has asked in both ways.",
            "bn": "এই দুই ভাষা বলতে কী বোঝায়, সা'দী তা খুলে বলেন না। একভাবে শোনা যায়, আর এ শুধু আমাদেরই বোঝা: হাত তুললে মুখ চায়, আর জীবন যখন নিজের চাওয়া জিনিসের দিকে ঝুঁকে চলে তখন অবস্থা চায়। যে জান্নাতের দোয়া করে, তারপর পরের ওয়াক্তের নামাজ আগলে রাখে আর কারও পাওনা ফিরিয়ে দেয়, সে চাইল দুই ভাষাতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Due, Even If Unasked",
          "bn": "কেউ না চাইলেও পাওনা"
        },
        "p": [
          {
            "en": "There is another answer, and in it the word does not depend on any request. At-Tabari reports it from some of the scholars of Arabic: wa'dan mas'ula means a promise that is due, since a thing that can be asked for is owed even if nobody asks, like a debt. They compared it with what the Arabs say: I will surely give you a thousand, a promise to be asked for, meaning that it is yours by right, so you may ask for it. Ibn Kathir explains that it must take place and must be, and cites their view.",
            "bn": "আরেকটা জবাবও আছে, যেখানে শব্দটা কারও চাওয়ার উপর নির্ভর করে না। আরবি ভাষার কয়েকজন আলিম থেকে তাবারী তা বর্ণনা করেন: ওয়া'দাম মাসঊলা মানে অবধারিত ওয়াদা। কারণ যা চাওয়ার হক আছে, কেউ না চাইলেও তা পাওনা থাকে, ঋণের মতো। তাঁরা আরবদের একটা কথার সঙ্গে একে মেলান: আমি তোমাকে এক হাজার দেবই, চেয়ে নেওয়ার মতো ওয়াদা। অর্থাৎ এ তোমার হক, তাই তুমি চাইতে পারো। ইবন কাসীরের ব্যাখ্যা, এ ঘটতেই হবে, না হয়ে পারে না। তারপর তিনি ওই আলিমদের মতটা উল্লেখ করেন।"
          },
          {
            "en": "Al-Qurtubi records it under it is said, in two shades. In the first, the promise is due even if it is never asked for. In the second, it is due to you, and so you ask for it. What separates this from the earlier readings is order. There people ask, and the promise is named after their asking. Here the promise stands firm by itself, and whoever asks is asking for something already certain. The commentaries leave both answers in place.",
            "bn": "কুরতুবী এ মত আনেন 'বলা হয়' বলে, দুটি রূপে। প্রথম রূপে, কেউ কোনোদিন না চাইলেও ওয়াদাটা পাওনা। দ্বিতীয় রূপে, এ তোমার পাওনা, আর সে জন্যই তুমি তা চাও। আগের ব্যাখ্যাগুলোর সঙ্গে এর তফাত আসলে কোনটা আগে তা নিয়ে। সেখানে মানুষ চায়, আর সেই চাওয়া থেকেই ওয়াদার নাম। এখানে ওয়াদা নিজের জোরেই পাকা, আর যে চায় সে চায় এমন কিছু যা আগেই নিশ্চিত। তাফসীরগুলো দুই জবাবকেই নিজের জায়গায় রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word He Gave Himself",
          "bn": "তাঁর নিজেরই দেওয়া কথা"
        },
        "p": [
          {
            "en": "Kana 'ala rabbika: it is upon your Lord. How can something be upon Allah? Ibn Kathir leads up to the phrase in this way: it is part of the promise of Allah, by which He favoured them and was good to them, and that is why He said these words. The Muyassar ends its comment: and Allah does not break His promise. The certainty, then, comes from His own word and His own favour, not from a claim anyone holds against Him. The reflection on 11:6, where provision too is said to be upon Allah, gives the commentators' explanations of that word.",
            "bn": "কানা আলা রাব্বিকা: এ তোমার রবের উপর। আল্লাহর উপর আবার কিছু থাকে কী করে? ইবন কাসীর কথাটায় পৌঁছান এভাবে: এ আল্লাহর সেই ওয়াদার অংশ, যা দিয়ে তিনি তাদের উপর অনুগ্রহ করেছেন, তাদের প্রতি ইহসান করেছেন, আর এ কারণেই তিনি এ কথা বলেছেন। মুয়াসসার শেষ করে এই বলে: আল্লাহ তাঁর ওয়াদা ভাঙেন না। নিশ্চয়তাটা তাহলে আসে তাঁর নিজের কথা আর নিজের অনুগ্রহ থেকে, তাঁর উপর কারও কোনো দাবি থেকে নয়। ১১:৬ আয়াতে রিজিকের বেলায়ও বলা হয়েছে তা আল্লাহর উপর। শব্দটার ব্যাখ্যা তাফসীরকারেরা কীভাবে করেছেন, তা আছে ওই আয়াতের লেখায়।"
          },
          {
            "en": "Our own search of the Qur'an adds two small things. The words kana 'ala rabbika come only twice, here and in 19:71. There they carry a decree; here they carry a promise. And mas'ulan, in this form, comes four times. In 17:34, 17:36 and 33:15 it belongs to the reckoning: people are asked about their pledges, and about their hearing, sight and heart. Only here is it said of what Allah gives. There the question comes to us. Here, on the first readings above, the asking goes from us to Him.",
            "bn": "কুরআনে আমরা নিজেরা খুঁজে আরও দুটি ছোট জিনিস পাই। কানা আলা রাব্বিকা কথাটা এসেছে মাত্র দুবার, এখানে আর ১৯:৭১ আয়াতে। সেখানে তা বয়ে আনে এক ফয়সালা, এখানে এক ওয়াদা। আর মাসঊলান শব্দটা এই রূপে আছে চারটি জায়গায়। ১৭:৩৪, ১৭:৩৬ ও ৩৩:১৫ আয়াতে তা হিসাবের শব্দ: মানুষকে জিজ্ঞেস করা হবে তাদের অঙ্গীকার নিয়ে, তাদের কান, চোখ আর অন্তর নিয়ে। কেবল এখানেই শব্দটা এসেছে আল্লাহর দানের বেলায়। ওখানে প্রশ্ন আসে আমাদের দিকে। এখানে, উপরের প্রথম ব্যাখ্যাগুলো ধরলে, চাওয়া যায় আমাদের কাছ থেকে তাঁর দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Line in the Prayer",
          "bn": "নামাজের ভেতরে একটি চাওয়া"
        },
        "p": [
          {
            "en": "None of the commentaries read here names a hadith for this verse. A general narration in Sunan Abu Dawud (792), not told about it, lets us hear such asking. Abu Dawud gives no grading there, so only its gist is given here. Some of the Companions report that a man told the Prophet ﷺ what he says in his prayer: after the tashahhud he asks Allah for the Garden and seeks refuge from the Fire. The murmured prayers of the Prophet ﷺ and of Mu'adh, he said, were beyond him. The answer he received is that their murmuring, too, goes around it.",
            "bn": "এখানে পড়া কোনো তাফসীরই এ আয়াতের সঙ্গে কোনো হাদীসের নাম নেয় না। সুনান আবু দাউদের (৭৯২) একটি সাধারণ বর্ণনা আছে, এ আয়াত নিয়ে নয়, তবে তাতে এমন চাওয়া শোনা যায়। আবু দাউদ সেখানে কোনো মান উল্লেখ করেননি, তাই এখানে শুধু মূল কথাটুকু। কয়েকজন সাহাবী বর্ণনা করেন, এক লোক নবী ﷺ-কে জানায় সে নামাজে কী বলে: তাশাহহুদের পর সে আল্লাহর কাছে জান্নাত চায়, আর জাহান্নাম থেকে আশ্রয় চায়। নবী ﷺ আর মুআয যেভাবে গুনগুন করে দোয়া করেন, তা তার আসে না, সে এ কথাও বলে। জবাবে সে শোনে, তাঁদের গুনগুনও এরই চারপাশে।"
          },
          {
            "en": "As we hear it, the answer puts the man's single line at the centre of the longer prayers too. Another general narration, in al-Bukhari (2790), tells those who ask Allah to ask for al-Firdaws; the reflection on 23:11 gives its wording. Whatever words a person has are enough to begin with, and what he asks for may be the highest there is.",
            "bn": "আমরা যেমন বুঝি, জবাবটা লোকটির ওই এক লাইনের চাওয়াকেই রাখল অন্যদের লম্বা দোয়ারও ঠিক মাঝখানে। বুখারীর (২৭৯০) আরেকটি সাধারণ বর্ণনায় বলা হয়েছে, আল্লাহর কাছে চাইলে ফিরদাউস চাও। তার শব্দগুলো আছে ২৩:১১ আয়াতের লেখায়। যার মুখে যেটুকু কথা আছে, শুরু করতে সেটুকুই যথেষ্ট। আর যা চাইবে, তা হতে পারে সবচেয়ে উঁচুটাই।"
          },
          {
            "en": "As-Sa'di does not end his comment with an explanation. Having said that the God-fearing ask for this promise in speech, he turns to Allah and asks, hoping to be made one of those for whom He has written the best and more, the words of 10:26. The verse leaves the same door open to whoever has just read it. Ask for the Garden now, in any language. Ask it for someone you love, as the angels do. Then let one thing you do today ask for it too.",
            "bn": "সা'দী তাঁর আলোচনা ব্যাখ্যা দিয়ে শেষ করেন না। মুত্তাকীরা মুখের ভাষায় এই ওয়াদা চায়, এ কথা বলার পর তিনি নিজেই আল্লাহর দিকে ফিরে চাইতে শুরু করেন। তাঁর আশা, আল্লাহ তাঁকে তাদের একজন করবেন যাদের জন্য তিনি লিখে রেখেছেন কল্যাণ এবং আরও বেশি, ১০:২৬ আয়াতের কথায়। এইমাত্র যিনি আয়াতটি পড়লেন, তাঁর জন্যও সেই দরজা খোলা। এখনই জান্নাত চান, যে ভাষায় পারেন। প্রিয় কারও জন্যও চান, ফেরেশতারা যেমন চান। তারপর আজকের একটা কাজও যেন সেটাই চায়।"
          }
        ]
      }
    ]
  },
  "25:17-18": {
    "sections": [
      {
        "h": {
          "en": "Worshipper and Worshipped Summoned",
          "bn": "পূজারি ও পূজিত একসঙ্গে হাজির"
        },
        "p": [
          {
            "en": "These two verses come straight after 25:15 and 25:16, where the Fire is set beside the Garden of eternity. Wa-yawma yahshuruhum: and the Day He gathers them, together with what they worship besides Allah. At-Tabari names the gathered as those who denied the Hour, the worshippers of idols, which ties them back to 25:11. As-Sa'di says the passage tells of the idolaters and their partners on the Day of Resurrection: the partners disown them, and their striving comes to nothing.",
            "bn": "এ দুই আয়াত এসেছে ২৫:১৫ ও ২৫:১৬ আয়াতের ঠিক পরে, যেখানে আগুনকে রাখা হয়েছে চিরস্থায়ী জান্নাতের পাশে। ওয়া ইয়াওমা ইয়াহশুরুহুম: যেদিন তিনি তাদের একত্র করবেন, আর আল্লাহকে ছেড়ে তারা যাদের ইবাদত করত তাদেরও। তাবারী বলেন, এখানে যাদের জড়ো করা হবে তারা কিয়ামাত অস্বীকারকারী মূর্তিপূজারি। ফলে আয়াতটি গিয়ে মেলে ২৫:১১ আয়াতের সঙ্গে। সা'দীর ভাষায়, এখানে কিয়ামাতের দিনে মুশরিক আর তাদের শরিকদের অবস্থার খবর দেওয়া হচ্ছে। শরিকেরা তাদের থেকে নিজেদের দায় ঝেড়ে ফেলবে, আর তাদের সব চেষ্টা বৃথা যাবে।"
          },
          {
            "en": "Then comes the question: a-antum adlaltum 'ibadi ha'ula'i am hum dallu as-sabil? Did you lead these servants of Mine astray, or did they stray from the way themselves? The words are spoken to the worshipped, yet the commentators agree on whom they are aimed at. Al-Qurtubi calls it a question of rebuke to the disbelievers. As-Sa'di says Allah addresses the worshipped by way of reproach to those who worshipped them. Ibn Kathir opens his comment by calling the whole scene the reproach of the disbelievers for what they worshipped.",
            "bn": "তারপর প্রশ্ন: আআনতুম আদলালতুম ইবাদী হাউলায়ি আম হুম দাল্লুস সাবীল? তোমরাই কি আমার এই বান্দাদের পথভ্রষ্ট করেছিলে, নাকি তারা নিজেরাই পথ হারিয়েছিল? কথাগুলো বলা হচ্ছে যাদের ইবাদত করা হতো তাদের উদ্দেশে। কিন্তু নিশানা আসলে কারা, সে ব্যাপারে তাফসীরকারেরা একমত। কুরতুবী একে বলেন কাফিরদের প্রতি ভর্ৎসনার প্রশ্ন। সা'দী বলেন, আল্লাহ পূজিতদের সম্বোধন করছেন তাদের পূজারিদের ধমক দেওয়ার জন্য। ইবন কাসীরও তাঁর আলোচনা শুরু করেন এ কথা দিয়ে যে, পুরো দৃশ্যটাই কাফিরদের উপাসনার জন্য তাদের তিরস্কার।"
          },
          {
            "en": "The question does not seek something Allah does not know. Ibn Kathir unfolds it: did you call these people to worship you instead of Me, or did they worship you of their own accord, with no call from you? He and as-Sa'di both set it beside 5:116 and 5:117, where 'Isa (AS) is asked whether he told people to take him and his mother as gods. He answers with the same first word, subhanak, and says, You know what is in my self.",
            "bn": "প্রশ্নটা এমন কিছু জানার জন্য নয় যা আল্লাহর অজানা। ইবন কাসীর তা খুলে বলেন: তোমরা কি এদের ডেকেছিলে আমাকে ছেড়ে তোমাদের ইবাদত করতে, নাকি তোমাদের কোনো ডাক ছাড়াই এরা নিজেরা তোমাদের পূজা করেছে? তিনি আর সা'দী দুজনেই এর পাশে রাখেন ৫:১১৬ ও ৫:১১৭ আয়াত। সেখানে ঈসা (আঃ)-কে জিজ্ঞেস করা হয়, তিনি কি মানুষকে বলেছিলেন তাঁকে আর তাঁর মাকে ইলাহ বানাতে। তিনিও জবাব শুরু করেন সুবহানাকা দিয়ে, আর বলেন, আমার মনে যা আছে তুমি তা জানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Are the Worshipped Here?",
          "bn": "এখানে পূজিত কারা?"
        },
        "p": [
          {
            "en": "The commentators do not agree on who stands beside the worshippers. At-Tabari gives Mujahid's answer through two chains, one via Ibn Abi Najih and one via Ibn Jurayj: 'Isa, 'Uzayr and the angels. Ibn Kathir quotes the same words from Mujahid. At-Tabari's own gloss is wider, the angels, humans and jinn whom people worshipped besides Allah. On the next verse he names the speakers of the reply as the angels whom these idolaters worshipped, and 'Isa (AS).",
            "bn": "পূজারিদের পাশে কারা দাঁড়াবে, এ নিয়ে তাফসীরকারেরা একমত নন। তাবারী মুজাহিদের জবাব দুটি সনদে এনেছেন, একটি ইবন আবী নাজীহের মাধ্যমে, অন্যটি ইবন জুরাইজের মাধ্যমে: ঈসা, উযাইর ও ফেরেশতারা। ইবন কাসীরও মুজাহিদের এই কথাটিই উদ্ধৃত করেন। তবে তাবারীর নিজের ব্যাখ্যা আরও বিস্তৃত। তাঁর মতে এরা সেই ফেরেশতা, মানুষ ও জিন, আল্লাহকে ছেড়ে যাদের ইবাদত করা হতো। পরের আয়াতে তিনি জবাবদাতাদের নাম বলেন: এই মুশরিকরা যে ফেরেশতাদের পূজা করত তারা, আর ঈসা (আঃ)।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi widen Mujahid's list and then set a second view against it. Al-Qurtubi reports from Mujahid and Ibn Jurayj the angels, humans, jinn, the Messiah and 'Uzayr; al-Baghawi reports from Mujahid the angels, jinn, humans, 'Isa and 'Uzayr. Against this, al-Qurtubi gives ad-Dahhak and 'Ikrima, and al-Baghawi gives 'Ikrima, ad-Dahhak and al-Kalbi, for a plain answer: the idols.",
            "bn": "কুরতুবী আর বাগাভী মুজাহিদের তালিকা আরও লম্বা করেন, তারপর এর বিপরীতে আরেকটি মত রাখেন। কুরতুবী মুজাহিদ ও ইবন জুরাইজ থেকে বর্ণনা করেন: ফেরেশতা, মানুষ, জিন, মাসীহ আর উযাইর। বাগাভী মুজাহিদ থেকে আনেন: ফেরেশতা, জিন, মানুষ, ঈসা ও উযাইর। এর উল্টো দিকে কুরতুবী দাহহাক ও ইকরিমার নাম নেন, আর বাগাভী নেন ইকরিমা, দাহহাক ও কালবীর নাম। তাঁদের জবাব সোজা: মূর্তিগুলো।"
          },
          {
            "en": "That reading raises an obvious question, and al-Qurtubi puts it himself: if the idols are gathered, how can they speak when they are lifeless matter? His answer is that Allah makes them speak on the Day of Resurrection, as He makes hands and feet speak. Ibn Kathir keeps the wording open, the angels and others. The sources leave both answers standing, and so do we. Either way the reply in the next verse belongs to those who were worshipped, not to those who worshipped them.",
            "bn": "এই ব্যাখ্যায় একটা প্রশ্ন স্বাভাবিকভাবেই ওঠে, আর কুরতুবী নিজেই তা তোলেন। মূর্তিদের যদি হাজির করা হয়, তবে প্রাণহীন জড় বস্তু কথা বলবে কীভাবে? তাঁর জবাব: কিয়ামাতের দিন আল্লাহ তাদের কথা বলাবেন, যেমন তিনি হাত-পাকে কথা বলাবেন। ইবন কাসীর শব্দটা খোলা রাখেন: ফেরেশতা ও অন্যরা। উৎসগুলো দুই জবাবই রেখে দিয়েছে, আমরাও কোনোটির পক্ষ নিচ্ছি না। যে ব্যাখ্যাই ধরা হোক, পরের আয়াতের জবাব পূজিতদের মুখের কথা, পূজারিদের নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "He Gathers, or We Gather",
          "bn": "তিনি জড়ো করেন, না আমরা"
        },
        "p": [
          {
            "en": "The verse has two well-known readings at its opening. Al-Baghawi lists them: yahshuruhum, He will gather them, with the letter ya', was read by Ibn Kathir (the reader 'Abd Allah ibn Kathir, not the commentator), Abu Ja'far, Ya'qub and Hafs; the rest read nahshuruhum, We will gather them. For the verb that follows, all read fa-yaqulu, and He will say, except Ibn 'Amir, who read fa-naqulu, and We will say. Hafs's reading gives He gathers and He says.",
            "bn": "আয়াতের শুরুতে দুটি প্রসিদ্ধ কিরাআত আছে। বাগাভী তালিকা দেন: ইয়া অক্ষর দিয়ে ইয়াহশুরুহুম, তিনি তাদের জড়ো করবেন, পড়েছেন ইবন কাসীর (কারী আবদুল্লাহ ইবন কাসীর, তাফসীরকার নন), আবু জা'ফর, ইয়াকূব ও হাফস। বাকিরা পড়েছেন নাহশুরুহুম, আমি তাদের জড়ো করব। পরের ক্রিয়াটি সবাই পড়েছেন ফা-ইয়াকূলু, তিনি বলবেন। ব্যতিক্রম শুধু ইবন আমির, তিনি পড়েছেন ফা-নাকূলু, আমি বলব। হাফসের কিরাআতে: তিনি জড়ো করবেন, তিনি বলবেন।"
          },
          {
            "en": "Al-Qurtubi adds names to the ya' side, among them Ibn Muhaysin, Humayd, and Abu 'Amr in ad-Duri's transmission, and says Abu 'Ubayd and Abu Hatim chose it because of the words around it: 'ala rabbika just before, in 25:16, and 'ibadi, My servants, just after. The nun, he says, is the plural of majesty. At-Tabari sets the two readings side by side and closes the question: both are well known and close in meaning, and whichever a reader follows, he is right.",
            "bn": "কুরতুবী ইয়া-র পক্ষে আরও কিছু নাম যোগ করেন। তাঁদের মধ্যে আছেন ইবন মুহাইসিন, হুমাইদ, আর দূরীর বর্ণনায় আবু আমর। তিনি বলেন, আবু উবাইদ ও আবু হাতিম এ কিরাআত বেছে নিয়েছেন আশপাশের শব্দের কারণে। ঠিক আগে ২৫:১৬ আয়াতে আছে আলা রাব্বিকা, তোমার রবের উপর। আর ঠিক পরে আছে ইবাদী, আমার বান্দারা। তাঁর মতে নূন এসেছে মহিমা প্রকাশের বহুবচন হিসেবে। তাবারী দুই কিরাআত পাশাপাশি রেখে প্রশ্নটার মীমাংসা করেন: দুটিই প্রসিদ্ধ, অর্থও কাছাকাছি। যে যেটা পড়ে, সে ঠিকই পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Glory to You Before Anything",
          "bn": "সবার আগে তাঁর পবিত্রতা"
        },
        "p": [
          {
            "en": "The reply opens with qalu subhanak, they will say: Glory be to You. Al-Baghawi glosses it as declaring Allah far above having any god beside Him. As-Sa'di says they declared Him free of the idolaters' shirk and cleared themselves of it. At-Tabari has the angels and 'Isa say, in effect: we declare You exalted, and free of what these idolaters ascribed to You. The order matters; their own innocence comes second.",
            "bn": "জবাব শুরু হয় কালূ সুবহানাকা দিয়ে, তারা বলবে: তুমি পবিত্র। বাগাভীর ব্যাখ্যায়, তাঁর সঙ্গে অন্য কোনো ইলাহ থাকা থেকে তারা আল্লাহকে পবিত্র ঘোষণা করল। সা'দী বলেন, মুশরিকদের শিরক থেকে তারা তাঁকে পবিত্র বলল, আর নিজেদেরও তা থেকে মুক্ত করল। তাবারীর ভাষায় ফেরেশতারা ও ঈসা যেন বলছে: আমরা তোমার মহিমা ঘোষণা করি, এই মুশরিকরা তোমার প্রতি যা আরোপ করেছে তা থেকে তুমি মুক্ত। ক্রমটা লক্ষ করার মতো। নিজেদের নির্দোষ হওয়ার কথা আসে পরে।"
          },
          {
            "en": "Then: ma kana yanbaghi lana an nattakhidha min dunika min awliya', it was not for us to take any patrons besides You. At-Tabari and al-Baghawi read it as loyalty: it was never for us to befriend Your enemies; You are our patron, not they. A second meaning, which al-Baghawi brings with it is said, turns on worship: it was not for us to order them to worship us while we worship You. As-Sa'di draws it out: if we ourselves need to worship You and disown the worship of others, how would we command anyone to worship us?",
            "bn": "তারপর: মা কানা ইয়ানবাগী লানা আন নাত্তাখিযা মিন দূনিকা মিন আওলিয়া, তোমাকে ছেড়ে কোনো অভিভাবক গ্রহণ করা আমাদের কাজ ছিল না। তাবারী ও বাগাভী একে বন্ধুত্বের কথা হিসেবে পড়েন। তোমার শত্রুদের সঙ্গে বন্ধুত্ব করা আমাদের সাজে না, তুমিই আমাদের অভিভাবক, ওরা নয়। দ্বিতীয় অর্থটি বাগাভী আনেন 'বলা হয়' দিয়ে, আর তা ইবাদত নিয়ে। আমরা নিজেরাই তোমার ইবাদত করি, তাহলে ওদের কীভাবে বলব আমাদের ইবাদত করতে? সা'দী কথাটা আরও খুলে বলেন। তোমার ইবাদত আমাদের নিজেদেরই প্রয়োজন, অন্যের ইবাদত থেকে আমরা মুক্ত। এমন অবস্থায় কাউকে আমাদের ইবাদতের হুকুম দেব কী করে?"
          },
          {
            "en": "Ibn Kathir joins the two: it is not for any created being, neither us nor them, to worship anyone but You; we did not call them to it, they did it of their own accord, without our command or approval, and we are clear of them and their worship. He, at-Tabari and as-Sa'di set the reply beside 34:40 and 34:41, where the angels say, You are our patron, not they. As-Sa'di adds 46:6: when people are gathered, the ones they called on become their enemies and deny their worship.",
            "bn": "ইবন কাসীর দুই অর্থ এক করে দেন। কোনো সৃষ্টির জন্যই, আমাদের জন্যও না, ওদের জন্যও না, তোমাকে ছেড়ে অন্য কারও ইবাদত বৈধ নয়। আমরা ওদের এদিকে ডাকিনি। ওরা নিজের ইচ্ছায় করেছে, আমাদের হুকুম বা সম্মতি ছাড়াই। ওদের থেকে আর ওদের ইবাদত থেকে আমরা মুক্ত। তিনি, তাবারী ও সা'দী এ জবাবের পাশে রাখেন ৩৪:৪০ ও ৩৪:৪১ আয়াত, যেখানে ফেরেশতারা বলে, তুমিই আমাদের অভিভাবক, ওরা নয়। সা'দী এর সঙ্গে যোগ করেন ৪৬:৬ আয়াত: মানুষকে যখন জড়ো করা হবে, যাদের তারা ডাকত তারাই হয়ে যাবে তাদের শত্রু, আর তাদের ইবাদতকে অস্বীকার করবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Taking Patrons, or Being Taken",
          "bn": "অভিভাবক গ্রহণ, নাকি গৃহীত হওয়া"
        },
        "p": [
          {
            "en": "Most readers say nattakhidha, that we take. At-Tabari and al-Qurtubi report that al-Hasan and Abu Ja'far, Yazid ibn al-Qa'qa', read nuttakhadha, that we be taken: it was not for us to be taken as patrons besides You. At-Tabari explains it: the worshipped disown before Allah that it was ever theirs to be worshipped besides Him, as 'Isa (AS) answers in 5:116 and 5:117. Ibn Kathir gives the same meaning, none should worship us, for we are Your servants in need of You, and calls it close to the first.",
            "bn": "অধিকাংশ কারী পড়েন নাত্তাখিযা, আমরা গ্রহণ করব। তাবারী ও কুরতুবী জানান, হাসান আর আবু জা'ফর ইয়াযীদ ইবনুল কা'কা পড়েছেন নুত্তাখাযা, আমাদের গ্রহণ করা হবে। অর্থাৎ তোমাকে ছেড়ে আমাদের অভিভাবক বানানো হোক, এটা আমাদের প্রাপ্য ছিল না। তাবারীর ব্যাখ্যায়, আল্লাহকে ছেড়ে তাদের ইবাদত করা হবে, এমন অধিকার কখনো তাদের ছিল বলে পূজিতরা আল্লাহর সামনে অস্বীকার করছে, যেমন ৫:১১৬ ও ৫:১১৭ আয়াতে ঈসা (আঃ) জবাব দেন। ইবন কাসীরও একই অর্থ দেন: কেউ আমাদের ইবাদত করুক, তা সাজে না, আমরা তো তোমার বান্দা, তোমার মুখাপেক্ষী। তাঁর মতে এ অর্থ প্রথমটির কাছাকাছি।"
          },
          {
            "en": "At-Tabari prefers the active reading and gives three reasons: the readers' agreement on it; the parallel in 34:40 and 34:41, where the angels disown any patron but Allah; and a point of Arabic, that this negating min goes on a noun, not on a predicate. Al-Qurtubi reports a grammatical objection from Abu 'Amr ibn al-'Ala', 'Isa ibn 'Umar and Abu 'Ubayda, which an-Nahhas found persuasive. Al-Baghawi explains the passive reading another way, with the second min as a connective, a view al-Qurtubi also records. We record the debate as theirs and rule on no reading.",
            "bn": "তাবারী কর্তৃবাচ্য কিরাআতটিকে অগ্রাধিকার দেন, আর তিনটি কারণ বলেন। প্রথমত, কারীরা এ কিরাআতে একমত। দ্বিতীয়ত, ৩৪:৪০ ও ৩৪:৪১ আয়াতে একই ঘটনা আছে, যেখানে ফেরেশতারা আল্লাহ ছাড়া অন্য অভিভাবককে অস্বীকার করে। তৃতীয়ত আরবি ভাষার একটি নিয়ম: না-বাচক এই মিন বসে বিশেষ্যের উপর, বিধেয়ের উপর নয়। কুরতুবী আবু আমর ইবনুল আলা, ঈসা ইবন উমার ও আবু উবাইদার একটি ব্যাকরণগত আপত্তি উল্লেখ করেন, আর জানান নাহহাস সেই যুক্তিকে জোরালো মনে করেছেন। বাগাভী কর্মবাচ্য কিরাআতটি ভিন্নভাবে ব্যাখ্যা করেন: সেখানে দ্বিতীয় মিন সংযোজক অব্যয়। কুরতুবীও এ মত উল্লেখ করেছেন। এ বিতর্ক আমরা তাঁদের কথা হিসেবেই রাখছি, কোনো কিরাআতের বিরুদ্ধে রায় দিচ্ছি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ease That Wore Memory Away",
          "bn": "যে আরাম স্মৃতি ক্ষইয়ে দিল"
        },
        "p": [
          {
            "en": "Wa-lakin matta'tahum wa-aba'ahum: but You gave them and their fathers enjoyment. At-Tabari says wealth and health in this world. Al-Baghawi names long life, health and blessing. Al-Qurtubi gives health, wealth and long life, and places it after the messengers had died. Ibn Kathir puts it as time: so long a span passed over them that they forgot. As-Sa'di speaks of the pleasures of this world, its desires and the self's pursuits, and the Muyassar of wealth and well-being.",
            "bn": "ওয়া লাকিন মাত্তা'তাহুম ওয়া আবাআহুম: বরং তুমি ওদের আর ওদের বাপ-দাদাদের ভোগের সামগ্রী দিয়েছিলে। তাবারী বলেন, দুনিয়ার ধনসম্পদ আর সুস্বাস্থ্য। বাগাভী বলেন দীর্ঘ আয়ু, সুস্থতা ও নিয়ামতের কথা। কুরতুবী বলেন সুস্থতা, সচ্ছলতা ও দীর্ঘ জীবন, আর তা রাসূলদের মৃত্যুর পরের কালে। ইবন কাসীর একে দেখেন সময়ের হিসাবে: এত লম্বা কাল ওদের উপর দিয়ে গেল যে ওরা ভুলে গেল। সা'দী বলেন দুনিয়ার স্বাদ, কামনা আর মনের চাহিদার কথা। মুয়াসসার বলে সম্পদ আর নিরাপদ সুস্থ জীবনের কথা।"
          },
          {
            "en": "Hatta nasu adh-dhikr: until they forgot the dhikr. Al-Qurtubi records two views. Ibn Zayd says it is the Qur'an sent down on the messengers, which they left unpractised; the other view makes it gratitude for the kindness and favours shown them. Ibn Kathir reads it as what was sent down through the messengers, the call to worship Allah alone. Al-Baghawi says they left the admonition and faith in the Qur'an, and adds, with it is said, that they left remembrance of You and grew heedless.",
            "bn": "হাত্তা নাসুয যিকর: শেষে তারা যিকর ভুলে গেল। কুরতুবী দুটি মত উল্লেখ করেন। ইবন যায়দ বলেন, এ হলো রাসূলদের উপর নাজিল হওয়া কুরআন, যার উপর আমল তারা ছেড়ে দিয়েছিল। অন্য মতে, এ হলো তাদের প্রতি যে দয়া ও নিয়ামত দেখানো হয়েছিল, তার শোকর। ইবন কাসীরের মতে, রাসূলদের মাধ্যমে যা নাজিল হয়েছিল, অর্থাৎ এক আল্লাহর ইবাদতের দাওয়াত, তারা সেটাই ভুলে গিয়েছিল। বাগাভী বলেন, তারা উপদেশ আর কুরআনের প্রতি ঈমান ছেড়ে দিয়েছিল। 'বলা হয়' দিয়ে তিনি আরেকটি অর্থ যোগ করেন: তারা তোমার জিকির ছেড়ে দিয়ে গাফিল হয়ে গিয়েছিল।"
          },
          {
            "en": "Al-Qurtubi's own gloss ties the forgetting to what followed: they left remembrance of You and set up partners with You, out of exultation and ignorance, and worshipped us without our command. As-Sa'di finds a structure in the reply. The worshipped name what stood in the way of guidance, the enjoyment that turned them from it, and what was missing that guidance needs, any good in them. Where the requirement is absent and the obstacle present, he says, every kind of harm is found.",
            "bn": "কুরতুবীর নিজের ব্যাখ্যায় ভুলে যাওয়ার সঙ্গে পরের ঘটনাটাও জোড়া লাগে। তারা তোমার জিকির ছেড়ে দিল, অহংকারে আর অজ্ঞতায় তোমার সঙ্গে শরিক করল, আর আমাদের হুকুম ছাড়াই আমাদের পূজা করল। সা'দী এ জবাবের ভেতরে একটা কাঠামো দেখেন। পূজিতরা দুটি জিনিসের কথা বলে। একটি হিদায়াতের পথে বাধা, সেই ভোগবিলাস যা তাদের সঠিক পথ থেকে ফিরিয়ে রেখেছিল। অন্যটি হিদায়াতের জন্য যা দরকার তার অভাব: তাদের মধ্যে কোনো কল্যাণ ছিল না। তিনি বলেন, যেখানে প্রয়োজনীয় জিনিসটি নেই আর বাধাটি আছে, সেখানে সব রকমের অনিষ্টই পাওয়া যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Unsold Goods, Unsown Land",
          "bn": "অবিক্রীত পণ্য, অনাবাদি জমি"
        },
        "p": [
          {
            "en": "Wa-kanu qawman bura: and they were a people bur. Through the chain of 'Ali from Ibn 'Abbas, at-Tabari gives halka, perished, and Mujahid says the same. Al-Hasan says those with no good in them; Ibn Zayd, nothing of good in them at all; and Ibn Kathir adds that Malik relays the same from az-Zuhri. A second chain in at-Tabari has Ibn 'Abbas say: a people whose deeds were already gone while they were still in this world, with no righteous deeds to their name.",
            "bn": "ওয়া কানূ কাওমান বূরা: আর তারা ছিল এক বূর জাতি। আলীর সূত্রে ইবন আব্বাস থেকে তাবারী অর্থ আনেন হালকা, অর্থাৎ ধ্বংসপ্রাপ্ত। মুজাহিদও একই কথা বলেন। হাসান বলেন, যাদের মধ্যে কোনো কল্যাণ নেই। ইবন যায়দের ভাষায়, কল্যাণের কিছুই তাদের মধ্যে নেই। ইবন কাসীর জানান, মালিকও যুহরী থেকে একই অর্থ বর্ণনা করেছেন। তাবারীর আরেকটি সনদে ইবন আব্বাস বলেন: এরা এমন লোক, দুনিয়াতে থাকতেই যাদের আমল বরবাদ হয়ে গিয়েছিল, কোনো নেক আমল তাদের ছিল না।"
          },
          {
            "en": "The word's roots in daily speech give the picture. At-Tabari says bur serves for one and for many, as in their homes became bur, empty, and that a market or food is said to go bur when no one seeks or buys it, so that it is like something perished. Al-Qurtubi reports Shahr ibn Hawshab: bawar is corruption and stagnation, from goods that fail to sell. Al-Hasan, in al-Qurtubi, takes it from land left unsown. At-Tabari concludes that here it means their deeds were void, not having been done for Allah.",
            "bn": "শব্দটির শিকড় রোজকার কথাবার্তায়, আর সেখান থেকেই ছবিটা ফোটে। তাবারী বলেন, বূর একজনের জন্যও বসে, অনেকের জন্যও। যেমন বলা হয়, তাদের ঘরবাড়ি বূর হয়ে গেল, মানে খালি পড়ে রইল। বাজার বা খাবারের বেলায়ও বলা হয়, যখন কেউ তা চায় না, কেনে না, ফলে তা যেন ধ্বংস হয়ে যাওয়া জিনিস। কুরতুবী শাহর ইবন হাওশাবের কথা আনেন: বাওয়ার মানে নষ্ট হওয়া আর অচল হয়ে পড়া, যেমন পণ্য বিক্রি না হয়ে পড়ে থাকে। কুরতুবীর বর্ণনায় হাসান শব্দটি নেন অনাবাদি জমি থেকে, যেখানে ফসল হয় না। তাবারীর সিদ্ধান্ত: এখানে অর্থ হলো, তাদের আমল বাতিল ছিল, কারণ তা আল্লাহর জন্য ছিল না।"
          },
          {
            "en": "Ibn Kathir cites a line by Ibn az-Zib'ara, said when he accepted Islam, and at-Tabari cites it as witness to the word: O Messenger of the Sovereign, my tongue now mends what it tore when I was bur (our translation). Al-Qurtubi also relays, with no chain or source, a saying of Abu d-Darda' to the people of Hims and a short narration that use the word; we build nothing on either. None of the commentaries we read attaches a sound hadith to these two verses.",
            "bn": "ইবন কাসীর ইবনুয যিবা'রার একটি কবিতার চরণ আনেন, যা তিনি ইসলাম গ্রহণের সময় বলেছিলেন। তাবারীও শব্দটির সাক্ষী হিসেবে চরণটি উদ্ধৃত করেন: হে মালিকের রাসূল, আমি যখন বূর ছিলাম, তখন যা ছিঁড়েছিলাম, আমার জিহ্বা এখন তা সেলাই করছে (আমাদের অনুবাদ)। কুরতুবী কোনো সনদ বা উৎস ছাড়াই আবুদ দারদা (রাঃ)-এর হিমসবাসীদের উদ্দেশে বলা একটি কথা আর একটি ছোট বর্ণনা আনেন, যেখানে শব্দটি আছে। এ দুটির কোনোটির উপর আমরা কিছু দাঁড় করাচ্ছি না। আমাদের পড়া তাফসীরগুলোর কোনোটিই এ দুই আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "When Comfort Becomes a Mirror",
          "bn": "আরাম যখন আয়না হয়ে ওঠে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The two verses describe the idolaters at the gathering and what those they worshipped will say of them; they describe what the text describes, and license nothing against any living person or community. Nor does the scene cast any blame on 'Isa (AS), on the angels, or on anyone righteous who was worshipped without consent: they are the ones who answer, and their answer clears them. The next verse, 25:19, turns to the worshippers: So they have denied you in what you say.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এ দুই আয়াত হাশরের দিনে মুশরিকদের অবস্থা আর তাদের পূজিতরা তাদের সম্পর্কে কী বলবে, সেটুকুই বর্ণনা করে। পাঠ্য যা বলে আয়াত তা-ই বলে, আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি দেয় না। ঈসা (আঃ), ফেরেশতারা, কিংবা যে নেককারের অনুমতি ছাড়াই তার পূজা করা হয়েছে, তাদের উপরও এ দৃশ্য কোনো দোষ চাপায় না। জবাব তো তারাই দিচ্ছে, আর সেই জবাবই তাদের নির্দোষ প্রমাণ করে। পরের আয়াত ২৫:১৯ ফেরে পূজারিদের দিকে: তোমরা যা বলতে, তারা তো তা মিথ্যা প্রমাণ করল।"
          },
          {
            "en": "What the verses leave with the reader is the reply's diagnosis. The gift named in it is not condemned in itself; between them, at-Tabari, al-Qurtubi and al-Baghawi gloss it plainly as wealth, health and long life. The loss came from what the ease crowded out. As-Sa'di's summary, they guarded their world and wasted their religion, reads as a question a comfortable life can put to itself: is the ease I have been given keeping the reminder alive in me, or slowly letting it go?",
            "bn": "আয়াত দুটি পাঠকের হাতে রেখে যায় জবাবের ভেতরে ধরিয়ে দেওয়া কারণটুকু। যে দানের কথা এখানে এসেছে, তা নিজে নিন্দনীয় নয়। তাবারী, কুরতুবী ও বাগাভী মিলে একে সাদামাটা ভাষায় বলেন সম্পদ, সুস্থতা আর দীর্ঘ জীবন। ক্ষতি এসেছে সেখান থেকে, যা এই আরাম ঠেলে সরিয়ে দিয়েছিল। সা'দীর সারকথা হলো, তারা দুনিয়া আগলে রাখল আর দ্বীন নষ্ট করল। স্বচ্ছন্দ জীবনের মানুষ এ কথা নিজেকেই প্রশ্ন হিসেবে করতে পারে: যে আরাম আমাকে দেওয়া হয়েছে, তা কি আমার ভেতরে উপদেশকে জীবিত রাখছে, নাকি ধীরে ধীরে হারিয়ে যেতে দিচ্ছে?"
          }
        ]
      }
    ]
  },
  "25:20": {
    "sections": [
      {
        "h": {
          "en": "Aimed Straight at the Objection",
          "bn": "আপত্তির দিকেই সোজা তাক করা"
        },
        "p": [
          {
            "en": "At-Tabari reads this verse as God's argument on His Prophet's behalf against the pagans who had said, in 25:7, \"What is with this messenger that he eats food and walks in the markets?\" God's reply, in at-Tabari's paraphrase, is to ask what they found to deny: you eat and you walk the markets, and you are God's messenger — and they already know We sent no messenger before you who did not eat food and walk the markets exactly as you do. So the objection carries no argument against you at all.",
            "bn": "তাবারী এ আয়াতকে পড়েন নবীর পক্ষে আল্লাহর দলিল হিসেবে, সেই মুশরিকদের বিরুদ্ধে যারা ২৫:৭ আয়াতে বলেছিল, ‘এই রাসূলের কী হলো, খাবার খায় আর হাটবাজারে ঘোরে?’ তাবারীর ব্যাখ্যায় আল্লাহর জবাব যেন প্রশ্ন করা: তোমরা কী দোষ পেলে? তুমি খাও, বাজারে চলো, আর তুমি আল্লাহর রাসূল। তারা তো জানেই, তোমার আগে যত রাসূল পাঠিয়েছি প্রত্যেকে ঠিক তোমার মতোই খাবার খেতেন, বাজারে চলাফেরা করতেন। তাই এ আপত্তি তোমার বিরুদ্ধে কোনো যুক্তিই দাঁড় করায় না।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi tie the words to the occasion. On the report of ad-Dahhak from Ibn Abbas, when the pagans taunted the Prophet ﷺ over his poverty and said those very words, this verse came down. Al-Qurtubi adds that the reproach grieved him, and the verse arrived as consolation; he cites a narration that Gabriel brought God's greeting of peace before reciting it. Whatever weight one gives that detail, the placement is plain: the verse is the reply to the complaint that stood two lines earlier.",
            "bn": "বাগাভী ও কুরতুবী কথাগুলোকে বাঁধেন উপলক্ষের সঙ্গে। যাহহাক ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, মুশরিকরা যখন নবী ﷺ-কে তাঁর অভাব নিয়ে খোঁটা দিয়ে ঠিক ওই কথাগুলোই বলল, তখন এ আয়াত নাজিল হয়। কুরতুবী যোগ করেন, এ খোঁটা তাঁকে ব্যথিত করেছিল, আর আয়াতটি এল সান্ত্বনা হয়ে। তিনি একটি বর্ণনা আনেন যে জিবরীল (আঃ) আয়াত পড়ার আগে আল্লাহর সালাম পৌঁছে দেন। এ খুঁটিনাটিকে যে ওজনই দিন, আয়াতের অবস্থান পরিষ্কার: দুই লাইন আগে দাঁড়ানো অভিযোগেরই এটি জবাব।"
          }
        ]
      },
      {
        "h": {
          "en": "They Ate, They Traded, They Led",
          "bn": "খেতেন, ব্যবসা করতেন, পথ দেখাতেন"
        },
        "p": [
          {
            "en": "Ibn Kathir takes the verse as a statement about every earlier messenger: they ate food because their bodies needed the nourishment in it, and they walked the markets to earn and trade. None of this, he insists, lowered their rank or office. God had given them fine traits, noble words, complete deeds, dazzling miracles and clear proofs, so that anyone of sound mind could see what they brought was true. He links the verse to 12:109, that God sent before them only men, and to 21:8, that He made them no bodies that ate no food.",
            "bn": "ইবন কাসীর আয়াতটিকে ধরেন আগের প্রত্যেক রাসূল সম্পর্কে একটি ঘোষণা হিসেবে: তাঁরা খাবার খেতেন, কারণ দেহের সেই খাদ্যের পুষ্টি দরকার ছিল, আর বাজারে চলতেন রুজি ও ব্যবসার জন্য। তিনি জোর দিয়ে বলেন, এর কোনো কিছুই তাঁদের মর্যাদা বা পদ ছোট করেনি। আল্লাহ তাঁদের দিয়েছিলেন সুন্দর গুণ, মহৎ কথা, পূর্ণ আমল, চোখধাঁধানো মুজিযা আর স্পষ্ট প্রমাণ, যাতে সুস্থ বিবেকের যে কেউ বুঝতে পারে তাঁরা যা এনেছেন তা সত্য। তিনি আয়াতকে জোড়েন ১২:১০৯-এর সঙ্গে, আল্লাহ তাঁদের আগে কেবল মানুষই পাঠিয়েছেন, আর ২১:৮-এর সঙ্গে, তিনি তাঁদের এমন দেহ বানাননি যা খাবার খেত না।"
          },
          {
            "en": "As-Sa'di draws the same line into a lesson for the reader. God did not make His messengers bodies that ate nothing, nor did He make them angels; He made them men, and so, as-Sa'di says, in them there is a pattern for you to follow. The complaint had assumed that a true messenger must be something other than human, remote and self-sufficient. The Qur'an answers by making the messenger's humanity not an embarrassment to explain away but the very ground on which an ordinary person can walk behind him.",
            "bn": "সাদী একই কথা থেকে পাঠকের জন্য শিক্ষা বের করে আনেন। আল্লাহ তাঁর রাসূলদের এমন দেহ দেননি যা কিছুই খায় না, তাঁদের ফেরেশতাও বানাননি; বানিয়েছেন মানুষ। তাই, সাদী বলেন, তাঁদের মধ্যে আপনার জন্য রয়েছে অনুসরণের আদর্শ। আপত্তিটা ধরে নিয়েছিল, সত্যিকারের রাসূল মানুষ ছাড়া অন্য কিছু হবেন, দূরের কেউ, কারও মুখাপেক্ষী নন। কুরআনের জবাবে রাসূলের মানুষ হওয়াটা লুকিয়ে রাখার মতো লজ্জার কিছু নয়। বরং সেটাই সেই জমি, যার উপর দিয়ে একজন সাধারণ মানুষ তাঁর পিছু পিছু হাঁটতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Plain Life Was a Choice",
          "bn": "সাদামাটা জীবন ছিল বেছে নেওয়া"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an turns the objection around. There was no difficulty at all in God's providing His messengers with wealth; He could have made them emperors, as He made Dawud (AS) and Sulayman (AS) rulers of vast kingdoms endowed with great riches. But in the interest of ordinary people it was fitting that prophets be kept clear of the world's wealth, and in the Prophet's ﷺ case God preferred to keep him level with the ordinary Muslims, which he preferred for himself as well. The plainness was not a lack God failed to fill; it was chosen.",
            "bn": "মাআরিফুল কুরআন আপত্তিটাকে ঘুরিয়ে দেয়। আল্লাহর পক্ষে তাঁর রাসূলদের সম্পদ দেওয়ায় কোনো অসুবিধাই ছিল না; তিনি তাঁদের সম্রাট বানাতে পারতেন, যেমন দাউদ (আঃ) ও সুলাইমান (আঃ)-কে বানিয়েছিলেন বিশাল রাজ্যের অধিপতি, বিপুল সম্পদে ভূষিত। কিন্তু সাধারণ মানুষের স্বার্থেই মানানসই ছিল যে নবীদের দুনিয়ার সম্পদ থেকে দূরে রাখা হবে, আর নবী ﷺ-এর বেলায় আল্লাহ পছন্দ করলেন তাঁকে সাধারণ মুসলিমদের সমান স্তরে রাখতে, যা তিনি নিজেও নিজের জন্য পছন্দ করতেন। এই সাদামাটা জীবন এমন ঘাটতি নয় যা আল্লাহ পূরণ করতে পারেননি; এ ছিল বেছে নেওয়া।"
          },
          {
            "en": "The commentaries also point to reports on how the choice came to him. Ma'arif cites one through Abu Umamah (RA), from Ahmad and at-Tirmidhi, about the valley of Makkah being offered to him as gold; its grading is given in the reflection on 17:93, and it is only mentioned here. Ibn Kathir names two more by their topics, mountains of gold, and the choice between a servant-messenger and a prophet-king. He also gives Ibn Ishaq's reading of this verse, that Allah could have put the world with His messengers so that none would oppose them, but willed to test people by them.",
            "bn": "সুযোগটা কীভাবে তাঁর সামনে এসেছিল, তাফসীরগুলো তা নিয়ে কিছু বর্ণনার কথাও বলে। মাআরিফ আহমাদ ও তিরমিযী থেকে আবু উমামা (রাঃ)-এর সূত্রে একটি বর্ণনা আনে, মক্কার উপত্যকা সোনা করে তাঁকে দেওয়ার প্রস্তাব নিয়ে। এর মান বলা আছে ১৭:৯৩ আয়াতের আলোচনায়, এখানে শুধু উল্লেখটুকু থাকল। ইবন কাসীর আরও দুটি বর্ণনার বিষয় বলেন: সোনার পাহাড়, আর বান্দা-রাসূল ও নবী-বাদশাহর মধ্যে একটি বেছে নেওয়া। এ আয়াতের ব্যাখ্যায় তিনি ইবন ইসহাকের কথাও আনেন: আল্লাহ চাইলে তাঁর রাসূলদের সঙ্গে দুনিয়া দিয়ে দিতে পারতেন, তখন কেউ তাঁদের বিরোধিতা করত না। কিন্তু তিনি চেয়েছেন তাঁদের দিয়ে মানুষকে পরীক্ষা করতে।"
          },
          {
            "en": "At-Tabari names the wisdom behind the withholding, and here the two halves of the verse meet. God did not give Muhammad ﷺ the world; He made him seek his living in the markets, so as to test people: whether they would obey their Lord and answer His messenger with no worldly prize to hope for from him. Had I put the world with him, at-Tabari writes in God's voice, many would have rushed to follow coveting his wealth. So the plain man is not incidental to the test; the absence of spectacle is the test. Will you follow truth for its own sake?",
            "bn": "না দেওয়ার পেছনের হিকমতটা তাবারী খুলে বলেন, আর এখানেই আয়াতের দুই অংশ এসে মেলে। আল্লাহ মুহাম্মাদ ﷺ-কে দুনিয়া দেননি; তাঁকে বাজারে গিয়ে রুজি খুঁজতে দিয়েছেন, যাতে মানুষকে পরীক্ষা করা যায়: তাঁর কাছ থেকে দুনিয়ার কোনো লাভের আশা না থাকলেও তারা কি রবের আনুগত্য করবে, তাঁর রাসূলের ডাকে সাড়া দেবে? তাবারী আল্লাহর জবানিতে লেখেন, আমি যদি তাঁর সঙ্গে দুনিয়া জুড়ে দিতাম, অনেকেই তাঁর সম্পদের লোভে তাঁর পিছনে ছুটে আসত। তাই সাদামাটা মানুষটি পরীক্ষার বাড়তি কোনো অংশ নয়; জাঁকজমক না থাকাটাই পরীক্ষা। আপনি কি সত্যকে মানবেন শুধু সত্য বলেই?"
          }
        ]
      },
      {
        "h": {
          "en": "Made a Trial for One Another",
          "bn": "একে অপরের জন্য পরীক্ষা"
        },
        "p": [
          {
            "en": "\"And We have made some of you a trial for others.\" As-Sa'di reads the trial as running in every direction at once. The messenger is a trial for the people he is sent to, sorting the obedient from the defiant, and the messengers themselves are tried by the labour of calling others. Wealth is a trial for the poor and poverty a trial for the rich, and so it goes, he says, for every class of creature in this abode — the abode of trial and testing. No station is exempt; each one is a question put to the person standing in it.",
            "bn": "‘আর আমি তোমাদের একজনকে অন্যজনের জন্য করেছি পরীক্ষা।’ সাদীর ব্যাখ্যায় এই পরীক্ষা চলে সব দিকে একসঙ্গে। রাসূল যাদের কাছে প্রেরিত, তাদের জন্য তিনি পরীক্ষা: কে মানে আর কে অবাধ্য হয়, তা আলাদা হয়ে যায়। রাসূলরাও পরীক্ষিত হন মানুষকে দাওয়াত দেওয়ার কষ্টে। ধন গরিবের জন্য পরীক্ষা, দারিদ্র্য ধনীর জন্য পরীক্ষা। তিনি বলেন, এই দুনিয়ায় প্রতিটি শ্রেণির সৃষ্টির বেলায় এমনই, কারণ এটা পরীক্ষা আর যাচাইয়ের ঘর। কোনো অবস্থানই ছাড় পায় না; প্রতিটি অবস্থান সেখানে দাঁড়ানো মানুষটির কাছে একেকটা প্রশ্ন।"
          },
          {
            "en": "Ibn Kathir and the Muyassar spell out the pairs. God tries some of us by means of others, Ibn Kathir writes, to know who obeys and who disobeys; the Muyassar lists guidance and misguidance, wealth and poverty, health and sickness. At-Tabari fills in the inner voice the trial provokes, quoting al-Hasan: this blind man says, had God willed He would have made me seeing like so-and-so; this poor man, rich like so-and-so; this sick man, well like so-and-so. The verse names that murmur exactly, and then asks its one question of it.",
            "bn": "ইবন কাসীর ও মুয়াসসার জোড়াগুলো খুলে বলেন। আল্লাহ আমাদের একজনকে অন্যজন দিয়ে পরীক্ষা করেন, ইবন কাসীর লেখেন, যাতে জানা যায় কে মানে আর কে অমান্য করে; মুয়াসসার তালিকা করে হেদায়েত ও গোমরাহি, ধন ও দারিদ্র্য, সুস্থতা ও অসুস্থতা। তাবারী ভেতরের সেই স্বরটি ধরিয়ে দেন যা পরীক্ষা জাগায়, হাসান (রহ) সূত্রে: এই অন্ধ বলে, আল্লাহ চাইলে আমাকেও অমুকের মতো চোখওয়ালা করতেন; এই গরিব বলে, অমুকের মতো ধনী; এই রোগী বলে, অমুকের মতো সুস্থ। আয়াত সেই বিড়বিড়টিকে হুবহু নাম দেয়, তারপর তার সামনে রাখে নিজের একটি প্রশ্ন।"
          },
          {
            "en": "Al-Qurtubi sets out what each side owes the other, so the trial is not mistaken for a ranking of worth. The rich man is tested by the poor: his duty is to console him and never mock him. The poor man is tested by the rich: his duty is not to envy, to take only what he is given, and for both to be patient upon the truth. Wealth and health are no proof of God's favour, nor poverty and illness of His displeasure; the verse licenses no contempt for the poor, the sick or the low-born, only the labour of holding your own station honestly.",
            "bn": "কুরতুবী দেখিয়ে দেন কে অপরের কাছে কী পাওনা, যাতে এই পরীক্ষাকে মানুষের মূল্যের মাপকাঠি ভেবে ভুল না হয়। ধনী পরীক্ষিত হয় গরিব দিয়ে: তার কর্তব্য তাকে সান্ত্বনা দেওয়া, কখনো তাকে বিদ্রূপ না করা। গরিব পরীক্ষিত হয় ধনী দিয়ে: তার কর্তব্য হিংসা না করা, কেবল যা দেওয়া হয়েছে তা-ই নেওয়া, আর দুজনেরই সত্যের উপর ধৈর্য ধরা। ধন ও স্বাস্থ্য আল্লাহর অনুগ্রহের প্রমাণ নয়, দারিদ্র্য ও রোগও তাঁর অসন্তোষের প্রমাণ নয়; এ আয়াত গরিব, রোগী বা নিচু বংশের মানুষকে তাচ্ছিল্য করার কোনো অনুমতি দেয় না, কেবল নিজের জায়গা সততায় ধরে রাখার শ্রমটুকুর কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Occasions the Reports Name",
          "bn": "বর্ণনায় যেসব উপলক্ষের কথা আছে"
        },
        "p": [
          {
            "en": "Beside the general reading, al-Baghawi and al-Qurtubi preserve narrower occasions, and it is worth keeping both rather than choosing. On Muqatil's account the words came about certain Quraysh chiefs — Abu Jahl, al-As ibn Wa'il, an-Nadr ibn al-Harith and others — who, seeing that Abu Dharr, Ibn Mas'ud, Ammar, Bilal, Suhayb and men like them had believed, said mockingly, \"Are we to accept Islam and become like these?\" On another report, al-Baghawi's al-Kalbi, a nobleman who meant to believe held back once a low-born man believed first, unwilling to come after him.",
            "bn": "সাধারণ ব্যাখ্যার পাশাপাশি বাগাভী ও কুরতুবী আরও নির্দিষ্ট কিছু উপলক্ষের বর্ণনা রেখেছেন; একটিকে বেছে না নিয়ে দুটোই মনে রাখা ভালো। মুকাতিলের বর্ণনায় আয়াতটি এসেছিল কুরাইশের কিছু সরদারকে নিয়ে: আবু জাহল, আস ইবন ওয়ায়িল, নাদর ইবন হারিস ও অন্যরা। তারা যখন দেখল আবু যর, ইবন মাসউদ, আম্মার, বিলাল, সুহাইব (রাঃ) আর তাঁদের মতো মানুষেরা ঈমান এনেছেন, তখন বিদ্রূপ করে বলল, ‘আমরা কি ইসলাম গ্রহণ করে এদের মতো হয়ে যাব?’ বাগাভীর আনা কালবীর আরেক বর্ণনায়, এক অভিজাত লোক ঈমান আনতে চেয়েছিল, কিন্তু নিচু বংশের এক লোক আগে ঈমান আনায় সে থেমে গেল; তার পরে আসতে সে রাজি হলো না।"
          },
          {
            "en": "A third report al-Baghawi carries turns the trial the other way: it came down about the poor believers being tested by the scoffers of Quraysh, who sneered, \"Look at these — the slaves and the lowly among us — who have followed Muhammad.\" To these believers, al-Baghawi says, God addressed the question, \"Will you be patient?\" — that is, patient over this hard state of poverty and abuse. The occasions differ in who is tested by whom, but they converge on the verse's single demand, and none of them makes birth or wealth a measure of a soul.",
            "bn": "বাগাভীর আনা তৃতীয় একটি বর্ণনা পরীক্ষাটাকে উল্টো দিক থেকে দেখায়: আয়াতটি নাজিল হয়েছিল সেই গরিব মুমিনদের নিয়ে, যাদের পরীক্ষা হচ্ছিল কুরাইশের বিদ্রূপকারীদের দিয়ে। তারা টিটকারি দিত, ‘এদের দেখো, আমাদের গোলাম আর নিচু লোকগুলো মুহাম্মাদের পিছু নিয়েছে।’ বাগাভী বলেন, এই মুমিনদেরই আল্লাহ জিজ্ঞেস করলেন, ‘তোমরা কি ধৈর্য ধরবে?’ অর্থাৎ অভাব আর নির্যাতনের এই কঠিন অবস্থায় ধৈর্য ধরবে কি না। কে কার দ্বারা পরীক্ষিত, তাতে উপলক্ষগুলো আলাদা, কিন্তু সবগুলো এসে মেলে আয়াতের একই দাবিতে। আর কোনোটিই বংশ বা সম্পদকে মানুষের মূল্যের মাপকাঠি বানায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Question That Waits for You",
          "bn": "যে প্রশ্ন আপনার জন্য অপেক্ষা করছে"
        },
        "p": [
          {
            "en": "\"Will you be patient?\" The Muyassar and as-Sa'di read it as a question with its answer left hanging: will you carry out what God has laid on you and thank Him, so your Lord rewards you, or fail to endure and deserve the punishment? Al-Qurtubi notes the answer is elided precisely so the hearer must supply it: \"or will you not be patient?\" A minority, he adds, read the word not as a question but as a command, \"be patient,\" the way \"will you not desist?\" means \"desist.\" Either way the verse turns to face the one reading it.",
            "bn": "‘তোমরা কি ধৈর্য ধরবে?’ মুয়াসসার ও সাদী একে পড়েন এমন প্রশ্ন হিসেবে, যার জবাব ঝুলিয়ে রাখা হয়েছে: আল্লাহ তোমার উপর যা চাপিয়েছেন তা কি পালন করবে, তাঁর শোকর করবে, যাতে তোমার রব তোমাকে পুরস্কার দেন? নাকি সইতে না পেরে শাস্তির যোগ্য হবে? কুরতুবী লক্ষ করেন, জবাবটা ইচ্ছে করেই উহ্য রাখা হয়েছে, যাতে শ্রোতা নিজেই তা পূরণ করে: ‘নাকি তোমরা ধৈর্য ধরবে না?’ তিনি আরও জানান, অল্প কয়েকজন শব্দটিকে প্রশ্ন নয়, আদেশ হিসেবে পড়েছেন, ‘ধৈর্য ধরো’, যেমন ‘তোমরা কি থামবে না?’ মানে ‘থামো’। যেভাবেই পড়া হোক, আয়াত শেষে ঘুরে দাঁড়ায় পাঠকের দিকেই।"
          },
          {
            "en": "Al-Qurtubi names the two failures the trial invites and the one patience that answers both. The afflicted may envy the one at ease, and the one at ease may scorn the afflicted; patience is that each restrains himself, this one from insolence, that one from anguish. He recalls al-Muzani, whom poverty had driven out, catching sight of a servant riding in fine style; something stirred in him, and just then he heard a voice reciting \"Will you be patient?\" He answered, \"Yes, our Lord; we will be patient and seek the reward.\" The verse, read aloud in a market, had reached the very man walking through it.",
            "bn": "এই পরীক্ষা দুই রকম ব্যর্থতার দিকে টানে, কুরতুবী তা চিহ্নিত করেন, আর দেখান একটাই ধৈর্য দুটোর জবাব। বিপদে থাকা মানুষ হয়তো সুখে থাকা মানুষকে হিংসা করে, আর সুখে থাকা মানুষ হয়তো বিপদগ্রস্তকে তুচ্ছ ভাবে। ধৈর্য মানে দুজনেই নিজেকে সামলায়: একজন অহংকার থেকে, অন্যজন হাহাকার থেকে। তিনি মুযানীর ঘটনা বলেন। অভাব তাঁকে ঘর থেকে বের করে এনেছিল, পথে দেখলেন এক ভৃত্য জমকালো সাজে সওয়ার হয়ে যাচ্ছে। মনের ভেতর কিছু একটা নড়ে উঠল। ঠিক তখনই শুনলেন কেউ পড়ছে, ‘তোমরা কি ধৈর্য ধরবে?’ তিনি জবাব দিলেন, ‘হ্যাঁ, হে আমাদের রব; আমরা ধৈর্য ধরব, আর সওয়াবের আশা রাখব।’ বাজারে উচ্চস্বরে পড়া আয়াতটি গিয়ে পৌঁছল ঠিক সেই মানুষটির কাছে, যিনি তখন সেই বাজার দিয়েই হাঁটছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Look to the One Below You",
          "bn": "নিচের জনের দিকে তাকান"
        },
        "p": [
          {
            "en": "The Prophet ﷺ gave the trial a plain, workable rule, and Ma'arif and al-Baghawi both cite it here. In the wording recorded in Sahih Muslim (no. 2963), on the authority of Abu Hurayra, he said: \"When one of you looks at someone favoured over him in wealth and bodily form, let him look at one who is below him, among those over whom he himself has been favoured.\" The direction of the glance is the whole discipline: turned upward it breeds the envy the trial is meant to expose, turned downward it turns into thanks for what is already in hand.",
            "bn": "এই পরীক্ষা সামলানোর জন্য নবী ﷺ একটা সহজ, কাজের নিয়ম দিয়ে গেছেন। মাআরিফ ও বাগাভী দুজনেই এখানে সেটি উল্লেখ করেছেন। সহীহ মুসলিমে (নং ২৯৬৩) আবু হুরায়রা (রাঃ) থেকে বর্ণিত শব্দে তিনি বলেছেন: ‘তোমাদের কেউ যখন এমন কাউকে দেখে, যাকে সম্পদে ও দৈহিক গড়নে তার চেয়ে বেশি দেওয়া হয়েছে, তখন সে যেন তার চেয়ে নিচের কারও দিকে তাকায়, যাদের চেয়ে তাকে বেশি দেওয়া হয়েছে।’ পুরো সাধনাটা নির্ভর করে চোখ কোন দিকে যায় তার উপর। উপরে তাকালে জন্ম নেয় সেই হিংসা, যা ধরিয়ে দেওয়ার জন্যই এই পরীক্ষা। নিচে তাকালে সেই দৃষ্টিই হাতে যা আছে তার জন্য শোকর হয়ে ওঠে।"
          },
          {
            "en": "That the messenger himself is a means of testing is stated even more directly in a report Ibn Kathir cites from Sahih Muslim, within a longer address of the Prophet ﷺ on the authority of Iyad ibn Himar: that God said, \"I am testing you and testing others through you.\" It is the fitna clause of this verse put in the first person. The one sent and the ones sent to are set against each other on purpose, so that the sending itself weighs every heart. What the eye reaches for, upward or downward, is the reading God is taking.",
            "bn": "রাসূল নিজেই যে পরীক্ষার মাধ্যম, সে কথা আরও সরাসরি এসেছে ইবন কাসীরের উদ্ধৃত সহীহ মুসলিমের এক বর্ণনায়। ইয়ায ইবন হিমার (রাঃ) থেকে বর্ণিত নবী ﷺ-এর একটি দীর্ঘ ভাষণের ভেতরে আছে, আল্লাহ বলেছেন: ‘আমি তোমাকে পরীক্ষা করছি, আর তোমার মাধ্যমে অন্যদেরও পরীক্ষা করছি।’ এ আয়াতে যে ফিতনার কথা, এখানে আল্লাহ নিজের জবানিতে সেটাই বলছেন। যাঁকে পাঠানো হয়েছে আর যাদের কাছে পাঠানো হয়েছে, তাদের ইচ্ছা করেই মুখোমুখি রাখা হয়েছে, যাতে এই পাঠানোটাই প্রতিটি অন্তরকে মেপে নেয়। চোখ কোন দিকে ছুটে যায়, উপরে না নিচে, আল্লাহ ঠিক সেটাই মেপে দেখছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "And Your Lord Is Ever Seeing",
          "bn": "আর তোমার রব সদা দ্রষ্টা"
        },
        "p": [
          {
            "en": "The verse closes on a single name: \"And your Lord is ever Seeing.\" The Muyassar reads it as sight bent on exactly what the trial produces: He sees who breaks down and who bears up, who is ungrateful and who gives thanks. As-Sa'di widens it: He knows your states, selects for His message the one He knows is fit, and knows your deeds so as to repay them, good for good and evil for evil. Ibn Kathir hears in it the answer to the whole complaint, joining it to 6:124: God knows best where to place His message.",
            "bn": "আয়াত শেষ হয়েছে একটিমাত্র নামে: ‘আর তোমার রব সদা দ্রষ্টা।’ মুয়াসসারের ব্যাখ্যায়, এই দেখা ঠিক সেই জিনিসের উপর, যা পরীক্ষা বের করে আনে: তিনি দেখেন কে ভেঙে পড়ে আর কে সয়ে যায়, কে নাশোকরি করে আর কে শোকর করে। সাদী অর্থটা আরও বিস্তৃত করেন: তিনি বান্দাদের অবস্থা জানেন, তাই তাঁর বার্তার জন্য তাকেই বেছে নেন যাকে তিনি যোগ্য বলে জানেন। আর তিনি তাদের আমলও জানেন, প্রতিদান দেওয়ার জন্য: ভালোর বদলে ভালো, মন্দের বদলে মন্দ। ইবন কাসীর এখানে গোটা অভিযোগের জবাব শুনতে পান। তিনি একে ৬:১২৪-এর সঙ্গে মিলিয়ে পড়েন: আল্লাহই ভালো জানেন তাঁর বার্তা কোথায় রাখবেন।"
          },
          {
            "en": "Both halves of the verse rest on this one word. The people wanted a messenger who could not be missed, draped in treasure, lifted above the market. God gave them a man who ate and earned like them, and set them the harder task of knowing truth without a spectacle. He gave each of us a station that hides its test from onlookers: no one sees the envy swallowed, the scorn refused, the thanks chosen over complaint. But the Seeing does. The patience no eye notices is the patience being watched, and the only kind the last word promises to weigh.",
            "bn": "আয়াতের দুই অংশই দাঁড়িয়ে আছে এই একটি শব্দের উপর। লোকেরা চেয়েছিল এমন রাসূল, যাঁকে চোখ এড়িয়ে যাওয়ার উপায় নেই: ধনভান্ডারে মোড়া, বাজারের অনেক ঊর্ধ্বে। আল্লাহ তাদের দিলেন এমন একজন মানুষ, যিনি তাদের মতোই খেতেন, তাদের মতোই রোজগার করতেন। আর তাদের সামনে রাখলেন কঠিনতর কাজ: চোখধাঁধানো কোনো দৃশ্য ছাড়াই সত্যকে চিনে নেওয়া। আমাদের প্রত্যেককেও তিনি এমন অবস্থায় রেখেছেন, যার পরীক্ষা বাইরের লোকের চোখে পড়ে না। কে হিংসা গিলে ফেলল, কে কাউকে তুচ্ছ করা থেকে নিজেকে সামলাল, কে নালিশের বদলে শোকর বেছে নিল, কেউ দেখে না। কিন্তু যিনি সদা দ্রষ্টা, তিনি দেখেন। যে ধৈর্য কারও চোখে পড়ে না, সেই ধৈর্যের উপরই তাঁর নজর। আয়াতের শেষ শব্দটি কেবল এমন ধৈর্যকেই ওজন করার ওয়াদা দেয়।"
          }
        ]
      }
    ]
  },
  "25:22": {
    "sections": [
      {
        "h": {
          "en": "Granted, but Not as Asked",
          "bn": "চাওয়া মিলবে, তবে অন্যভাবে"
        },
        "p": [
          {
            "en": "The verse before this one records a demand. Those who do not hope to meet God said: why are the angels not sent down to us, or why do we not see our Lord? The Qur'an answers at once that they have grown arrogant within themselves and are insolent with a great insolence. Ibn Kathir explains the demand as a wish to see the angels with their own eyes and hear them say that Muhammad ﷺ is God's Messenger, and sets it beside 17:92, where they ask him to bring God and the angels before them face to face.",
            "bn": "আগের আয়াতে একটা দাবির কথা আছে। যারা আল্লাহর সঙ্গে সাক্ষাতের আশা রাখে না, তারা বলেছিল: আমাদের কাছে ফেরেশতা নামানো হয় না কেন? কিংবা আমরা আমাদের রবকে দেখি না কেন? কুরআন সঙ্গে সঙ্গে জবাব দেয়: তারা মনে মনে অহংকারী হয়ে উঠেছে, আর সীমা ছাড়িয়েছে চরম ঔদ্ধত্যে। ইবন কাসীর বলেন, তারা চেয়েছিল নিজের চোখে ফেরেশতা দেখতে, আর তাঁদের মুখ থেকে শুনতে যে মুহাম্মাদ ﷺ আল্লাহর রাসূল। এর পাশে তিনি রাখেন ১৭:৯২ আয়াত, যেখানে তারা দাবি করেছিল আল্লাহ আর ফেরেশতাদের সামনাসামনি এনে হাজির করতে।"
          },
          {
            "en": "Verse 25:22 answers the demand without granting it on their terms. At-Tabari opens by naming whom it means: those who said, why were the angels not sent down to us to confirm Muhammad. As-Sa'di calls these the angels they had proposed, and says that if they persist in their crime they must see and meet what they asked for. The Muyassar adds that they will see them in a form they never asked for: not to give them tidings of the Garden, but to tell them it has been made forbidden to them.",
            "bn": "২৫:২২ আয়াত সেই দাবির জবাব দেয়, তবে তাদের শর্তে নয়। তাবারী শুরুতেই বলে দেন আয়াতটি কাদের নিয়ে: যারা বলেছিল, মুহাম্মাদকে সত্য বলে সাক্ষ্য দিতে আমাদের কাছে ফেরেশতা নামানো হলো না কেন। সা'দীর ভাষায়, এরাই সেই ফেরেশতা যাদের নামানোর প্রস্তাব তারা দিয়েছিল। অপরাধে অটল থাকলে যা তারা চেয়েছিল, তা তাদের দেখতেই হবে, মুখোমুখি হতেই হবে। মুয়াসসার যোগ করে, তারা ফেরেশতাদের দেখবে চাওয়া রূপে নয়, অন্য রূপে। জান্নাতের সুসংবাদ দিতে নয়, বরং জানিয়ে দিতে যে জান্নাত তাদের জন্য নিষিদ্ধ করা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "At the Deathbed or the Rising",
          "bn": "মৃত্যুশয্যায়, নাকি পুনরুত্থানে"
        },
        "p": [
          {
            "en": "When do they see the angels? The commentators read the day in two ways, and the difference is real. Al-Qurtubi gives first the view that no one sees the angels except at death: they give the believers good news of the Garden, and strike the idolaters and disbelievers with iron rods until their souls come out. Al-Baghawi glosses the opening words simply as at death, then adds, it is said, at the Resurrection. Ibn Kathir says the verse holds true of the time of dying, when the angels bring the disbelievers tidings of the Fire and of the anger of the Compeller.",
            "bn": "ফেরেশতাদের তারা দেখবে কখন? দিনটিকে তাফসীরকারেরা দুইভাবে পড়েছেন, আর মতভেদটা সত্যিকারের। কুরতুবী প্রথমে আনেন এই মত: মৃত্যুর সময় ছাড়া কেউ ফেরেশতা দেখে না। তখন তাঁরা মুমিনদের জান্নাতের সুসংবাদ দেন, আর মুশরিক ও কাফিরদের লোহার মুগুর দিয়ে পেটাতে থাকেন, যতক্ষণ না প্রাণ বেরিয়ে যায়। বাগাভী আয়াতের শুরুর কথাগুলোর ব্যাখ্যা দেন এক কথায়: মৃত্যুর সময়। তারপর যোগ করেন, কেউ কেউ বলেন কিয়ামতে। ইবন কাসীরের মতে আয়াতটি খাটে মৃত্যুর মুহূর্তে, যখন ফেরেশতারা কাফিরকে জাহান্নাম আর মহাপরাক্রমশালী রবের ক্রোধের খবর শোনান।"
          },
          {
            "en": "For that reading Ibn Kathir points to two other verses. In 8:50 the angels take the souls of those who disbelieved, striking their faces and their backs. In 6:93 the wrongdoers are in the floods of death while the angels stretch out their hands: deliver up your souls; today you are repaid with the punishment of humiliation. He sets against this the believers at death, on whom, in 41:30, the angels descend saying: do not fear and do not grieve, and receive the good news of the Garden you were promised.",
            "bn": "এই ব্যাখ্যার পক্ষে ইবন কাসীর আরও দুটি আয়াত দেখান। ৮:৫০ আয়াতে ফেরেশতারা কাফিরদের প্রাণ কবজ করেন, আর তাদের মুখে ও পিঠে আঘাত করেন। ৬:৯৩ আয়াতে জালিমরা মৃত্যুযন্ত্রণায় ডুবে আছে, আর ফেরেশতারা হাত বাড়িয়ে বলছেন: বের করো তোমাদের প্রাণ, আজ তোমাদের প্রতিদান লাঞ্ছনার শাস্তি। এর বিপরীতে তিনি রাখেন মৃত্যুর সময় মুমিনদের অবস্থা। ৪১:৩০ আয়াতে তাদের উপর ফেরেশতারা নেমে আসেন আর বলেন: ভয় পেয়ো না, দুঃখ কোরো না, যে জান্নাতের ওয়াদা তোমাদের দেওয়া হয়েছিল তার সুসংবাদ নাও।"
          },
          {
            "en": "The other reading places the day at the Resurrection. At-Tabari relays Mujahid explaining the day they see the angels as the Day of Resurrection, and ad-Dahhak describing the quakes of the Hour, when the sky splits and the angels stand on its edges, in the words of 69:16 and 69:17. Al-Qurtubi names Mujahid and 'Atiyya al-'Awfi for this view, and Ibn Kathir names Mujahid, ad-Dahhak and others. Al-Baghawi records Muqatil placing the angels' words at the moment the disbelievers come out of their graves.",
            "bn": "অন্য ব্যাখ্যায় দিনটি কিয়ামতের দিন। তাবারী মুজাহিদের কথা আনেন: যেদিন তারা ফেরেশতা দেখবে, তা কিয়ামতের দিন। দাহহাকের বর্ণনাও আনেন, যেখানে কিয়ামতের ভূকম্পনের ছবি আছে: আকাশ ফেটে যায়, আর ফেরেশতারা দাঁড়ান তার কিনারে কিনারে, ৬৯:১৬ ও ৬৯:১৭ আয়াতের ভাষায়। কুরতুবী এ মতের পক্ষে মুজাহিদ ও আতিয়্যা আল-আওফীর নাম নেন। ইবন কাসীর নাম নেন মুজাহিদ, দাহহাক ও আরও কয়েকজনের। বাগাভী মুকাতিলের মত উল্লেখ করেন: কাফিররা যখন কবর থেকে বেরিয়ে আসবে, ফেরেশতারা তখন তাদের ওই কথা বলবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Death, the Grave, the Gathering",
          "bn": "মৃত্যু, কবর, তারপর হাশর"
        },
        "p": [
          {
            "en": "Some commentators do not choose between the two. Ibn Kathir, after reporting the Resurrection view, says there is no contradiction between it and the first, because on both days, the day of death and the Day of Return, the angels appear to believers and disbelievers alike. To the believers they bring good news of mercy and good pleasure; to the disbelievers they bring news of failure and loss. On either day, then, there is no good news for the criminals.",
            "bn": "কোনো কোনো তাফসীরকার দুই মতের একটিকে বেছে নেন না। কিয়ামতের মতটি উল্লেখ করার পর ইবন কাসীর বলেন, আগের মতের সঙ্গে এর কোনো বিরোধ নেই। কারণ দুই দিনেই, মৃত্যুর দিনে আর পুনরুত্থানের দিনে, ফেরেশতারা মুমিন ও কাফির সবার সামনে প্রকাশ পান। মুমিনদের তাঁরা রহমত আর সন্তুষ্টির সুসংবাদ দেন। কাফিরদের শোনান ব্যর্থতা আর ক্ষতির খবর। তাই যেদিনই হোক, অপরাধীদের জন্য সেদিন কোনো সুসংবাদ নেই।"
          },
          {
            "en": "As-Sa'di draws the same line through three stations. The first is at death, when the angels descend on them, and he quotes 6:93. Then comes the grave, where Munkar and Nakir ask them about their Lord, their prophet and their religion, and they give no answer that saves them. Last is the Day of Resurrection, when the angels drive them to the Fire and hand them to its keepers. The Muyassar's short gloss names the same three: at the deathbed, in the grave, and on the Day of Resurrection. The disagreement remains: some name a single day, others read the verse across several.",
            "bn": "সা'দী একই কথা বলেন তিনটি ধাপে। প্রথম ধাপ মৃত্যুর সময়, যখন ফেরেশতারা তাদের উপর নেমে আসেন। এখানে তিনি ৬:৯৩ আয়াত উদ্ধৃত করেন। তারপর কবর। সেখানে মুনকার ও নাকীর তাদের জিজ্ঞেস করেন রব, নবী আর দ্বীন সম্পর্কে, আর তারা এমন কোনো জবাব দিতে পারে না যা তাদের বাঁচাবে। তারপর কিয়ামতের দিন। ফেরেশতারা সেদিন তাদের তাড়িয়ে নিয়ে যান জাহান্নামের দিকে, তুলে দেন তার প্রহরীদের হাতে। মুয়াসসারের সংক্ষিপ্ত ব্যাখ্যাতেও এই তিনটি: মৃত্যুশয্যা, কবর আর কিয়ামতের দিন। মতভেদ তবু থেকে যায়। কেউ একটি দিনের নাম নেন, কেউ আয়াতটিকে একাধিক দিনে বিস্তৃত দেখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Good News Withheld",
          "bn": "যে সুসংবাদ আসে না"
        },
        "p": [
          {
            "en": "La bushra yawma'idhin lil-mujrimin: no good news on that day for the criminals. Bushra is glad tidings, and the denial falls on the very thing the angels are elsewhere sent to bring. Ibn Kathir puts it in a turn of phrase: they do not see the angels on a day that is good for them. As-Sa'di explains why. As long as they persist in their crime and their stubbornness, they see the angels only for their punishment and for the descent of harm upon them.",
            "bn": "লা বুশরা ইয়াওমাইযিন লিল-মুজরিমীন: সেদিন অপরাধীদের জন্য কোনো সুসংবাদ নেই। বুশরা মানে খুশির খবর। আর অন্য জায়গায় ফেরেশতারা ঠিক যে জিনিস নিয়ে আসেন, এখানে না-টা পড়েছে সেটার উপরই। ইবন কাসীর কথাটা ঘুরিয়ে বলেন: তারা এমন কোনো দিনে ফেরেশতা দেখবে না যা তাদের জন্য ভালো। কেন, তা খুলে বলেন সা'দী। অপরাধ আর হঠকারিতায় যতদিন তারা অটল, ততদিন ফেরেশতাদের দেখা পাবে কেবল শাস্তির জন্য, তাদের উপর বিপদ নেমে আসার জন্য।"
          },
          {
            "en": "Al-Baghawi glosses the criminals here as the disbelievers. He gives 'Atiyya's account: the angels give the believers glad tidings on the Day of Resurrection and say to the disbelievers, there is no good news for you. Al-Qurtubi relays 'Atiyya with a sharper image: on that Day the believer is met with good news, and when the disbeliever sees it he longs for it, and sees none of it coming to him from the angels. Others, al-Baghawi adds, take the meaning to be that the criminals receive no tidings of the Garden as the believers do.",
            "bn": "বাগাভী এখানে অপরাধী বলতে কাফিরদের বুঝিয়েছেন। তিনি আতিয়্যার বর্ণনা আনেন: কিয়ামতের দিন ফেরেশতারা মুমিনদের সুসংবাদ দেবেন, আর কাফিরদের বলবেন, তোমাদের জন্য কোনো সুসংবাদ নেই। কুরতুবী আতিয়্যার কথাটা আনেন আরও তীক্ষ্ণ ছবিতে। সেদিন মুমিনকে স্বাগত জানানো হবে সুসংবাদ দিয়ে। কাফির তা দেখে মনে মনে কামনা করবে, অথচ ফেরেশতাদের কাছ থেকে তার ভাগে কিছুই আসবে না। বাগাভী আরও জানান, কেউ কেউ এর অর্থ করেন এভাবে: মুমিনরা যেমন জান্নাতের সুসংবাদ পায়, অপরাধীরা তেমন কিছু পাবে না।"
          },
          {
            "en": "The grammar keeps the day at the front. Al-Qurtubi reports an-Nahhas: the opening yawma, the day, cannot be governed by bushra, because what lies inside the scope of a negation does not act on what comes before it. So something is understood: they are kept from good news on the day they see the angels, or there is no good news on the day they see them, with yawma'idhin, that day, repeating it for emphasis. Or the sense is: remember the day they see the angels, and then the sentence begins afresh.",
            "bn": "ব্যাকরণও দিনটিকে সামনে রাখে। কুরতুবী নাহহাসের মত উদ্ধৃত করেন: শুরুর ইয়াওমা, অর্থাৎ দিন, শব্দটির নিয়ন্ত্রক বুশরা হতে পারে না। কারণ না-বাচকের আওতায় যা থাকে, তা আগের শব্দের উপর কাজ করে না। তাই এখানে কিছু উহ্য আছে। হয় অর্থ, যেদিন তারা ফেরেশতা দেখবে সেদিন তাদের সুসংবাদ থেকে বঞ্চিত রাখা হবে। নয়তো, যেদিন দেখবে সেদিন কোনো সুসংবাদ থাকবে না, আর ইয়াওমাইযিন, সেদিন, কথাটা জোর দিতে আবার এসেছে। আরেক অর্থ: স্মরণ করো সেই দিন, যেদিন তারা ফেরেশতা দেখবে। তারপর বাক্য নতুন করে শুরু।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Built on Barring",
          "bn": "নিষেধের শিকড়ে গাঁথা শব্দ"
        },
        "p": [
          {
            "en": "Wa yaquluna hijran mahjura: and they say, hijran mahjura. Ibn Kathir gives the root's first sense as prevention. A judge is said to impose hajr on a person when he bars him from handling his own wealth, for foolishness, bankruptcy, being under age or the like. The Hijr beside the Sacred House takes its name from this, because people are kept from circling inside it and go round behind it. And the mind is called hijr because it holds its owner back from what does not befit him.",
            "bn": "ওয়া ইয়াকূলূনা হিজরান মাহজূরা: আর তারা বলে, হিজরান মাহজূরা। ইবন কাসীর বলেন, এই ধাতুর মূল অর্থ বাধা দেওয়া। কাজী যখন কাউকে নিজের সম্পদ লেনদেন করতে বাধা দেন, নির্বুদ্ধিতা, দেউলিয়াপনা, নাবালেগ হওয়া বা এ রকম কোনো কারণে, তখন বলা হয় কাজী তার উপর হাজর জারি করেছেন। কাবার পাশের হিজর নামটিও এখান থেকে, কারণ তাওয়াফকারীদের তার ভেতর দিয়ে ঘুরতে দেওয়া হয় না, ঘুরতে হয় তার পেছন দিয়ে। আর বিবেককেও হিজর বলে, কারণ অশোভন কাজ থেকে সে মানুষকে আটকে রাখে।"
          },
          {
            "en": "At-Tabari glosses the pair as haraman muharraman, forbidden and made forbidden, and brings a line of the poet al-Mutalammis in which hijr means forbidden; al-Qurtubi cites the same line and another beside it. The phrase sets a noun and a participle from the same root side by side, so the barring is said twice over. Al-Qurtubi also records that al-Hasan and Abu Raja' read hujran, with the first vowel u, while the readers at large say hijran.",
            "bn": "তাবারী জোড়া শব্দটির অর্থ করেন হারামান মুহাররামান, অর্থাৎ নিষিদ্ধ, পুরোপুরি নিষিদ্ধ। প্রমাণ হিসেবে আনেন কবি মুতালাম্মিসের একটি পঙক্তি, যেখানে হিজর মানে নিষিদ্ধ। কুরতুবীও সেই পঙক্তি উদ্ধৃত করেন, সঙ্গে আরেকটি। একই ধাতুর একটি বিশেষ্য আর একটি কর্মবাচক রূপ পাশাপাশি বসেছে, তাই নিষেধের কথাটা বলা হলো দুবার। কুরতুবী আরও জানান, হাসান ও আবু রাজা পড়েছেন হুজরান, প্রথম হরফে পেশ দিয়ে। আর সাধারণ কারীরা পড়েন হিজরান।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Says Hijran Mahjura?",
          "bn": "কথাটি কার মুখের?"
        },
        "p": [
          {
            "en": "At-Tabari states openly that the interpreters differed over who says it. The first view, which he chooses, is that the angels say it to the criminals: forbidden and made forbidden to you today is good news from God. He relays it from ad-Dahhak, and from Mujahid in a version that adds, the angels say it. Ibn Kathir lists for it Mujahid, 'Ikrima, ad-Dahhak, al-Hasan, Qatada, 'Atiyya al-'Awfi, 'Ata' al-Khurasani, Khusayf and others, and relays Abu Sa'id al-Khudri: forbidden that they be given the good news the God-fearing are given.",
            "bn": "তাবারী খোলাখুলি বলেন, কথাটা কে বলবে তা নিয়ে ব্যাখ্যাকারেরা একমত নন। প্রথম মত, যা তিনি নিজে গ্রহণ করেছেন: ফেরেশতারা অপরাধীদের বলবেন, আজ আল্লাহর পক্ষ থেকে কোনো সুসংবাদ পাওয়া তোমাদের জন্য নিষিদ্ধ, পুরোপুরি নিষিদ্ধ। এ মত তিনি আনেন দাহহাক থেকে, আর মুজাহিদের এমন এক বর্ণনা থেকে যেখানে যোগ আছে: কথাটা ফেরেশতারা বলবেন। ইবন কাসীর এ মতের পক্ষে নাম নেন মুজাহিদ, ইকরিমা, দাহহাক, হাসান, কাতাদা, আতিয়্যা আল-আওফী, আতা আল-খুরাসানী, খুসাইফ ও আরও অনেকের। আবু সাঈদ খুদরী (রাঃ)-এর কথাও আনেন: মুত্তাকীদের যে সুসংবাদ দেওয়া হয়, তা এদের দেওয়া নিষিদ্ধ।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi give it from Ibn 'Abbas in another form: the angels say it is forbidden for anyone to enter the Garden except one who said there is no god but God. The Muyassar takes the same side. The second view is that the criminals say it. At-Tabari relays Ibn Jurayj: when the Arabs disliked something they said hijran, and so they said it on seeing the angels. In the same report Mujahid glosses it as 'awdhan, a seeking of refuge: they seek refuge from the angels.",
            "bn": "কুরতুবী ও বাগাভী ইবন আব্বাস (রাঃ) থেকে কথাটা আনেন আরেক রূপে: ফেরেশতারা বলবেন, লা ইলাহা ইল্লাল্লাহ যে বলেছে, সে ছাড়া আর কারও জান্নাতে ঢোকা নিষিদ্ধ। মুয়াসসারও এ পক্ষে। দ্বিতীয় মত হলো, কথাটা অপরাধীরাই বলবে। তাবারী ইবন জুরাইজের কথা আনেন: আরবরা কোনো কিছু অপছন্দ করলে বলত হিজরান। তাই ফেরেশতাদের দেখে তারা এ কথাই বলবে। একই বর্ণনায় মুজাহিদ এর অর্থ করেন আউযান, অর্থাৎ আশ্রয় চাওয়া। তারা ফেরেশতাদের হাত থেকে আশ্রয় চাইবে।"
          },
          {
            "en": "Al-Qurtubi describes it as a known formula of seeking refuge before Islam: a man meeting someone he feared would say hijran mahjura, meaning, you are forbidden to touch me. As-Sa'di, just before the phrase, writes that at that point they seek refuge from the angels and flee, with nowhere to flee to. Al-Qurtubi also relays al-Hasan splitting the phrase: hijran is the criminals' plea, and mahjuran the reply, barred from them that they be given refuge. Ma'arif al-Qur'an sets out both readings.",
            "bn": "কুরতুবী বলেন, ইসলামের আগে এটা আশ্রয় চাওয়ার এক পরিচিত বুলি ছিল। কেউ ভয়ের কোনো লোকের মুখোমুখি হলে বলত হিজরান মাহজূরা, অর্থাৎ আমার গায়ে হাত দেওয়া তোমার জন্য নিষিদ্ধ। সা'দী কথাটির ঠিক আগে লেখেন, তখন তারা ফেরেশতাদের থেকে আশ্রয় চাইবে, পালাতে চাইবে, কিন্তু পালানোর কোনো জায়গা থাকবে না। কুরতুবী হাসানের আরেকটি মতও আনেন, যেখানে কথাটি দুই ভাগে ভাগ করা। হিজরান অপরাধীদের আকুতি, আর মাহজূরা তার জবাব: আশ্রয় পাওয়া তাদের জন্য নিষিদ্ধ। মাআরিফুল কুরআন দুটি ব্যাখ্যাই তুলে ধরে।"
          },
          {
            "en": "Those who weigh the two say why. At-Tabari reasons from the word: hijr means forbidden, and it is the angels who tell the people of disbelief that good news is forbidden them; seeking refuge is asking for protection, not a prohibition, and the disbelievers would not say to the angels, forbidden to you. Ibn Kathir grants that Ibn Jurayj's view has a basis, but finds it far from the context, the more so as the majority said otherwise. Mujahid's refuge gloss, he notes, may mean the same, yet one version of it adds that the angels say it; and he ends: God knows best.",
            "bn": "যাঁরা দুই মত মেপে দেখেছেন, তাঁরা কারণও বলেছেন। তাবারী যুক্তি দেন শব্দ থেকে। হিজর মানে নিষিদ্ধ। আর কাফিরদের যে সুসংবাদ নিষিদ্ধ, সে খবর ফেরেশতারাই দেন। আশ্রয় চাওয়া মানে রক্ষা চাওয়া, নিষেধ করা নয়। কাফিররা ফেরেশতাদের বলবে না যে তোমাদের জন্য নিষিদ্ধ। ইবন কাসীর মানেন, ইবন জুরাইজের মতের পেছনে যুক্তি আছে। তবে আয়াতের প্রসঙ্গ থেকে তা দূরের, বিশেষ করে যখন অধিকাংশ আলেম অন্য কথা বলেছেন। মুজাহিদের আশ্রয়ের ব্যাখ্যাও হয়তো একই অর্থে, তিনি বলেন। তবে তার এক বর্ণনায় যোগ আছে যে কথাটা ফেরেশতারা বলবেন। শেষে তিনি থামেন এ কথায়: আল্লাহই ভালো জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Criminals of This Verse",
          "bn": "অপরাধী বলতে যারা"
        },
        "p": [
          {
            "en": "Al-Baghawi glosses al-mujrimin, the criminals, as the disbelievers, and in the setting they are the deniers of 25:21, who did not hope to meet God and set angels as the price of belief. This needs saying plainly. The verse describes what the text describes: a people of denial, and the day their demand is met. It licenses nothing against any living person or community, and it hands no one the angels' words to pronounce over another.",
            "bn": "বাগাভী আল-মুজরিমীন, অর্থাৎ অপরাধীদের ব্যাখ্যা করেন কাফির বলে। প্রসঙ্গ অনুযায়ী এরা ২৫:২১ আয়াতের সেই অস্বীকারকারীরা, যারা আল্লাহর সাক্ষাতের আশা রাখত না, আর ঈমানের দাম হিসেবে ফেরেশতা নামানোর শর্ত দিয়েছিল। কথাটা সোজাসুজি বলা দরকার। আয়াতটি কেবল তা-ই বর্ণনা করে যা এর ভাষায় আছে: অস্বীকারকারী এক দল, আর যেদিন তাদের দাবি পূরণ হবে সেই দিন। জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। ফেরেশতাদের এই কথা অন্য কারও উপর উচ্চারণ করার অধিকারও কাউকে দেয় না।"
          },
          {
            "en": "As-Sa'di's wording carries a condition: while they persist in their crime, they see the angels only for punishment. What follows in 25:23, deeds turned to scattered dust, belongs to the same day and is not taken up here. The commentaries read for this verse attach no hadith to it. What they bring are the explanations of Companions and Successors, and the verses that speak of the angels at death.",
            "bn": "সা'দীর কথায় একটা শর্ত আছে: অপরাধে যতদিন অটল থাকবে, ততদিন ফেরেশতাদের দেখবে কেবল শাস্তির জন্য। এর পরের ২৫:২৩ আয়াতে আমল ছড়ানো ধূলিকণা হয়ে যাওয়ার কথা, সেটাও একই দিনের, তবে এখানে তার আলোচনা নয়। এ আয়াতের জন্য পড়া তাফসীরগুলো এর সঙ্গে কোনো হাদীস যুক্ত করেনি। তারা এনেছে সাহাবী ও তাবেয়ীদের ব্যাখ্যা, আর সেই আয়াতগুলো যেখানে মৃত্যুর সময় ফেরেশতাদের কথা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking for the Wrong Sign",
          "bn": "ভুল নিদর্শনের দাবি"
        },
        "p": [
          {
            "en": "Read against its setup, the verse turns a demand inside out. They asked to see angels in order to believe, and they will see them, on a day when belief no longer opens anything. The sign they named as their price is real and it comes, but as the end of choosing, not as a proof for someone still choosing. What was sent to persuade them while there was time was a messenger who ate food and walked in the markets, as 25:20 has just said.",
            "bn": "আগের আয়াতের পাশে রেখে পড়লে বোঝা যায়, এ আয়াত দাবিটাকেই উল্টে দেয়। তারা ঈমান আনার জন্য ফেরেশতা দেখতে চেয়েছিল। দেখবে ঠিকই, কিন্তু এমন দিনে যখন ঈমান আর কোনো দরজা খোলে না। যে নিদর্শনকে তারা দাম হিসেবে ধরেছিল, তা সত্যি এবং তা আসবেই। তবে আসবে বেছে নেওয়ার সময় ফুরিয়ে যাওয়ার পর, যে এখনো বেছে নিচ্ছে তার জন্য প্রমাণ হিসেবে নয়। সময় থাকতে তাদের বোঝানোর জন্য যাঁকে পাঠানো হয়েছিল, তিনি একজন রাসূল, যিনি খাবার খেতেন আর বাজারে চলাফেরা করতেন, যেমন ২৫:২০ আয়াত এইমাত্র বলেছে।"
          },
          {
            "en": "Two companies stand on that day, and 25:24 names the other: the companions of the Garden, in a better abode and a fairer place of rest. The same angels who meet the deniers with a barring meet the others with good news. The difference is not who sees the angels, since everyone will, but what each brings to the meeting. The signs already given are enough to begin with, while the door still stands open.",
            "bn": "সেদিন দুই দল দাঁড়াবে, আর ২৫:২৪ আয়াত অন্য দলটির কথা বলে: জান্নাতবাসীরা, যাদের ঠিকানা উত্তম, বিশ্রামের জায়গা সুন্দরতম। যে ফেরেশতারা অস্বীকারকারীদের শোনান নিষেধের কথা, তাঁরাই অন্যদের দেন সুসংবাদ। পার্থক্যটা এখানে নয় যে কে ফেরেশতা দেখবে, কারণ দেখবে সবাই। পার্থক্য হলো, সাক্ষাতের সময় কে কী নিয়ে হাজির হচ্ছে। দরজা যতক্ষণ খোলা, শুরু করার জন্য আগে পাওয়া নিদর্শনগুলোই যথেষ্ট।"
          }
        ]
      }
    ]
  },
  "25:24": {
    "sections": [
      {
        "h": {
          "en": "Dust, Then a Dwelling",
          "bn": "ধুলার পরে এক ঠিকানা"
        },
        "p": [
          {
            "en": "In 25:23 deeds turn to scattered dust. Then, in seven Arabic words, the scene changes sides: ashabu l-jannati yawma'idhin khayrun mustaqarran wa-ahsanu maqila, the companions of the Garden, that Day, are better in their place of settling and fairer in their place of rest. Ibn Kathir says that Allah, by describing the state of the happy, draws attention to the state of the wretched. The other side is left for the listener to picture.",
            "bn": "২৫:২৩ আয়াতে আমল হয়ে যায় ছড়ানো ধুলা। তারপর মাত্র সাতটি আরবি শব্দে দৃশ্য চলে যায় অন্য পাশে: আসহাবুল জান্নাতি ইয়াওমাইযিন খাইরুম মুস্তাকাররান ওয়া আহসানু মাকীলা। সেদিন জান্নাতবাসীরা থাকবে উত্তম ঠিকানায়, আর তাদের বিশ্রামের জায়গা হবে আরও সুন্দর। ইবন কাসীর বলেন, আল্লাহ সৌভাগ্যবানদের অবস্থা জানিয়ে হতভাগ্যদের অবস্থার দিকেও নজর ফেরান। অন্য পাশের ছবিটা শ্রোতা নিজেই এঁকে নেয়।"
          },
          {
            "en": "As-Sa'di fills in both the Day and the people. The Day is a terrifying one, crowded with distress. The companions of the Garden are those who believed in Allah, did righteous deeds and were mindful of their Lord. Ibn Kathir places 59:20 beside the verse: the companions of the Fire and the companions of the Garden are not equal; it is the companions of the Garden who succeed. What 59:20 says in general, this verse says about two things every person looks for: somewhere to settle, and somewhere to rest.",
            "bn": "সেই দিন আর সেই মানুষ, দুয়েরই পরিচয় দেন সা'দী। দিনটি ভয়াবহ, দুশ্চিন্তা আর অস্থিরতায় ভরা। আর জান্নাতবাসী তারা, যারা আল্লাহর উপর ঈমান এনেছে, নেক আমল করেছে এবং নিজেদের রবকে ভয় করে চলেছে। ইবন কাসীর এ আয়াতের পাশে রাখেন ৫৯:২০: জাহান্নামবাসী আর জান্নাতবাসী সমান নয়, জান্নাতবাসীরাই সফল। ৫৯:২০ যে কথা সাধারণভাবে বলে, এ আয়াত তা বলে এমন দুটি জিনিস নিয়ে, যা প্রত্যেক মানুষ খোঁজে: থিতু হওয়ার একটা জায়গা, আর একটু বিশ্রামের জায়গা।"
          }
        ]
      },
      {
        "h": {
          "en": "Better Than Whom, Exactly?",
          "bn": "ঠিক কাদের চেয়ে ভালো?"
        },
        "p": [
          {
            "en": "Better than whom? The verse does not say, and the commentators supply the answer. At-Tabari begins with the idolaters who boast of their wealth and of what they were given of this world's passing goods: the place where the people of the Garden settle is better than the place where those people settled in this world. Al-Baghawi is briefer: better than these arrogant idolaters. Al-Muyassar and as-Sa'di name the other side as the people of the Fire.",
            "bn": "কাদের চেয়ে ভালো? আয়াত নিজে তা বলেনি, তাফসীরকারেরা জবাব দিয়েছেন। তাবারী শুরু করেন সেই মুশরিকদের দিয়ে, যারা নিজেদের ধনসম্পদ আর দুনিয়ার ক্ষণস্থায়ী প্রাপ্তি নিয়ে বড়াই করত। দুনিয়ায় তারা যেখানে থিতু হয়েছিল, জান্নাতবাসীদের ঠিকানা তার চেয়ে ভালো। বাগাভীর কথা আরও ছোট: এই অহংকারী মুশরিকদের চেয়ে ভালো। মুয়াসসার আর সা'দী অন্য পক্ষ হিসেবে নাম নেন জাহান্নামবাসীদের।"
          },
          {
            "en": "At-Tabari then comes back to the question and refuses to narrow the answer. Allah spoke generally, he argues. He did not say that they are better off only than the others will be in the Fire, leaving out this world, nor only than the others were in this world, leaving out the next. So the statement has to stay as wide as Allah left it: the companions of the Garden are better settled and better rested than the people of the Fire in this life and the next. On this reading, even the most comfortable years of a proud life lose the comparison.",
            "bn": "এরপর তাবারী আবার প্রশ্নটায় ফেরেন, আর জবাবকে ছোট করতে রাজি হন না। তাঁর যুক্তি, আল্লাহ কথাটা সাধারণভাবে বলেছেন। দুনিয়াকে বাদ দিয়ে শুধু জাহান্নামের অবস্থার সঙ্গে তুলনা করেননি, আবার আখিরাতকে বাদ দিয়ে শুধু দুনিয়ার অবস্থার সঙ্গেও নয়। আল্লাহ কথাটা যত ব্যাপক রেখেছেন, তত ব্যাপকই রাখতে হবে। জাহান্নামবাসীদের দুনিয়া ও আখিরাত, দুই অবস্থার চেয়েই জান্নাতবাসীদের ঠিকানা ভালো, বিশ্রামও ভালো। এই ব্যাখ্যায় অহংকারী জীবনের সবচেয়ে আরামের বছরগুলোও তুলনায় হেরে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "When One Side Has Nothing",
          "bn": "এক পাশে যখন কিছুই নেই"
        },
        "p": [
          {
            "en": "A second question follows. Better usually suggests that both sides have some good and the first has more. Is there any good in the abode of the Fire? Ibn Kathir says its people have none at all. As-Sa'di explains the wording: a comparative can be used where the other side holds nothing of the quality, since there is no good in where the people of the Fire settle or rest. He compares the question in 27:59: is Allah better, or what they associate with Him?",
            "bn": "এখান থেকে আরেকটা প্রশ্ন ওঠে। 'এর চেয়ে ভালো' শুনলে মনে হয় দুই পাশেই কিছু ভালো আছে, প্রথম পাশে শুধু বেশি। জাহান্নামের ঠিকানায় কি তবে ভালো কিছু আছে? ইবন কাসীর বলেন, তাদের কাছে ভালো বলতে একেবারেই কিছু নেই। সা'দী শব্দের ব্যবহারটা বুঝিয়ে দেন: অন্য পাশে গুণটি একটুও না থাকলেও আরবিতে এভাবে তুলনা করা যায়, কারণ জাহান্নামবাসীদের ঠিকানা বা বিশ্রামে কোনো কল্যাণ নেই। তিনি মিলিয়ে দেখান ২৭:৫৯-এর প্রশ্নের সঙ্গে: আল্লাহ ভালো, নাকি তারা যাদের শরিক করে?"
          },
          {
            "en": "An-Nahhas, in al-Qurtubi's report, does not accept that use. The Kufan grammarians allow someone to say that honey is sweeter than vinegar. He calls this a rejected view: to be better than another is to have more good, and vinegar has no sweetness at all. Al-Qurtubi then gives, from an-Nahhas and al-Mahdawi, both ways of parsing the phrase. Either it is a comparative, or it means that they have good in a place of settling. The reflection on 25:15 follows his longer discussion.",
            "bn": "কুরতুবীর বর্ণনায় নাহহাস এই ব্যবহার মানেন না। কূফার ব্যাকরণবিদেরা বলতে দেন, মধু সিরকার চেয়ে মিষ্টি। নাহহাসের কাছে এ মত প্রত্যাখ্যাত। কারও চেয়ে ভালো হওয়া মানে তার চেয়ে বেশি ভালো থাকা, আর সিরকায় তো মিষ্টতা বলতে কিছুই নেই। এরপর কুরতুবী নাহহাস ও মাহদাবীর সূত্রে বাক্যটি বোঝার দুই পথই দেখান। হয় এটি তুলনা, নয়তো অর্থ হবে: থিতু হওয়ার জায়গায় তাদের জন্য কল্যাণ আছে। তাঁর লম্বা আলোচনাটা আছে ২৫:১৫ আয়াতের আলোচনায়।"
          },
          {
            "en": "At-Tabari takes neither path. Once the verse is read as widely as he reads it, with this world counted in, the comparison is the ordinary kind people make when they say that this is better than that, and he holds that this shows the mistake of anyone who imagined otherwise. The scholars differ over how the word works, and the difference stands.",
            "bn": "তাবারী এ দুই পথের কোনোটিতেই যান না। তিনি আয়াতকে যত ব্যাপক অর্থে পড়েন, দুনিয়াকেও হিসাবে ধরে, তাতে তুলনাটা একেবারে সাধারণ তুলনাই থাকে, মানুষ যেমন বলে 'এটা ওটার চেয়ে ভালো'। তাঁর মতে, যারা অন্য রকম ভেবেছে তাদের ভুল এতেই ধরা পড়ে। শব্দটি কীভাবে কাজ করছে তা নিয়ে আলেমদের মতভেদ আছে, সে মতভেদ থাকছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Settled, for Good or Ill",
          "bn": "থিতু হওয়া, ভালোয় কিংবা মন্দে"
        },
        "p": [
          {
            "en": "Mustaqarr comes first. At-Tabari explains it as the place where they settle, among their dwellings in the Garden, and Ma'arif al-Qur'an as a permanent residence. Ibn Kathir describes what makes it good. The people of the Garden come to high ranks and secure chambers, so they are in a safe station, beautiful to look at and pleasant to stay in. He supports this with 25:76, where the same surah says of that dwelling: abiding in it; how good it is as a place to settle and to stay.",
            "bn": "প্রথম শব্দ মুস্তাকার। তাবারীর ব্যাখ্যায় এ হলো জান্নাতের ঘরগুলোর মধ্যে তাদের থিতু হওয়ার জায়গা। মাআরিফুল কুরআন বলে, স্থায়ী বাসস্থান। জায়গাটা কেন ভালো, তা বলেন ইবন কাসীর। জান্নাতবাসীরা পৌঁছায় উঁচু মর্যাদায় আর নিরাপদ কক্ষে। তাই তাদের অবস্থান নিরাপদ, দেখতে সুন্দর, থাকতে আরামের। প্রমাণ হিসেবে তিনি আনেন ২৫:৭৬, যেখানে এই সূরাই সেই ঠিকানা সম্পর্কে বলে: সেখানে তারা স্থায়ী হবে; থিতু হওয়ার আর থাকার জায়গা হিসেবে তা কত সুন্দর!"
          },
          {
            "en": "He sets the opposite beside it from 25:66, which says of Hell: how evil it is as a place to settle and to stay. So the surah uses mustaqarr for both ends. The word alone promises nothing pleasant; it says that the moving about is over. As-Sa'di describes the settling in this verse as the kind that truly benefits, with complete rest, because it holds the whole of bliss and nothing clouds it.",
            "bn": "উল্টো দিকটাও তিনি পাশে রাখেন, ২৫:৬৬ থেকে। সেখানে জাহান্নাম সম্পর্কে বলা হয়েছে: থিতু হওয়ার আর থাকার জায়গা হিসেবে তা কত মন্দ! অর্থাৎ এই সূরায় মুস্তাকার শব্দটি দুই পরিণতির জন্যই এসেছে। শব্দটা একা কোনো সুখের কথা দেয় না, শুধু বলে, ঘোরাঘুরি শেষ। সা'দী বলেন, এ আয়াতের ঠিকানাই আসল উপকারী ঠিকানা, আর এর বিশ্রামই পূর্ণ বিশ্রাম, কারণ এতে আছে পুরো নিয়ামত, যাতে কোনো মলিনতা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Midday Rest Without Sleep",
          "bn": "ঘুম নেই, তবু দুপুরের বিশ্রাম"
        },
        "p": [
          {
            "en": "The second word is more surprising. Ma'arif al-Qur'an derives maqil from qaylula, the siesta, and explains it as the place where it is taken. At-Tabari voices the obvious objection himself: is there a midday rest in the Garden, that it should be called fairer in its maqil? His answer is that they are fairer in their repose there, at the hours when they used to take their midday rest in this world. He rests this on what is mentioned of them: in the Hereafter no more passes over them than the span of a day from its start to the midday rest, until they settle in their homes.",
            "bn": "দ্বিতীয় শব্দটা আরও অবাক করে। মাআরিফুল কুরআন বলে, মাকীল এসেছে কাইলূলা থেকে, যার মানে দুপুরের বিশ্রাম, আর মাকীল হলো সেই বিশ্রামের জায়গা। যে আপত্তি সহজেই মনে আসে, তাবারী তা নিজেই তোলেন: জান্নাতে কি দুপুরের বিশ্রাম আছে যে তার মাকীলকে আরও সুন্দর বলা হবে? তাঁর জবাব, দুনিয়ায় যে সময়ে তারা দুপুরের বিশ্রাম নিত, জান্নাতে সেই সময়টাতে তাদের স্থিতি হবে আরও সুন্দর। এর ভিত্তি হিসেবে তিনি বলেন, তাদের সম্পর্কে উল্লেখ আছে, আখিরাতে দিনের শুরু থেকে দুপুরের বিশ্রাম পর্যন্ত যতটুকু সময়, তাদের উপর দিয়ে তার বেশি যাবে না, এর মধ্যেই তারা নিজেদের ঘরে থিতু হবে।"
          },
          {
            "en": "Al-Baghawi quotes the lexicographer al-Azhari: qaylula and maqil mean resting at the middle of the day, even if no sleep goes with it, because Allah said fairer in maqil, and there is no sleep in the Garden. Qatada leaves the hour out and glosses the word as a refuge and a dwelling. Al-Qurtubi records Qatada's gloss first and then, without a name, the midday rest that the Arabs knew. So maqil is heard either as a home, or as an hour of ease within one.",
            "bn": "বাগাভী ভাষাবিদ আযহারীর কথা আনেন: কাইলূলা আর মাকীল মানে দুপুরে বিশ্রাম নেওয়া, সঙ্গে ঘুম না থাকলেও। কারণ আল্লাহ বলেছেন 'আহসানু মাকীলা', অথচ জান্নাতে ঘুম নেই। কাতাদা সময়ের কথাই তোলেন না, শব্দটির অর্থ করেন আশ্রয় আর বাসস্থান। কুরতুবী আগে কাতাদার অর্থটি দেন, তারপর কারও নাম না নিয়ে জানান আরবদের চেনা দুপুরের বিশ্রামের কথা। তাই মাকীল কারও কানে একটা ঘর, কারও কানে সেই ঘরের ভেতর আরামের একটা সময়।"
          },
          {
            "en": "The same root appears in 7:4, where the punishment reached towns by night or while they were resting at midday, and the reflection there explains the word. The two verses can be read side by side, though the commentaries read here do not pair them. In 7:4 the midday rest is broken into. Here, in as-Sa'di's description, it is a rest that nothing clouds.",
            "bn": "একই মূলের শব্দ আছে ৭:৪ আয়াতে। সেখানে জনপদের উপর শাস্তি এসেছিল রাতে, কিংবা যখন তারা দুপুরে বিশ্রাম নিচ্ছিল। শব্দটির ব্যাখ্যা ওই আয়াতের আলোচনায় আছে। দুটি আয়াত পাশাপাশি রেখে পড়া যায়, যদিও এখানে দেখা তাফসীরগুলো তা করেনি। ৭:৪ আয়াতে দুপুরের বিশ্রাম ভেঙে যায়। আর এখানে, সা'দীর বর্ণনায়, সে বিশ্রামে কোনো মলিনতা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Home Before Noon",
          "bn": "দুপুরের আগেই ঘরে ফেরা"
        },
        "p": [
          {
            "en": "Several early voices heard in this word a hint of when the judgement ends. At-Tabari relays from Ibrahim, through al-A'mash: they used to hold that the reckoning of people on the Day of Resurrection would be finished at the middle of the day, and then these would take their midday rest in the Garden and those in the Fire. From Ibn Jurayj he relays that midday will not come before Allah has judged between them.",
            "bn": "প্রথম যুগের কয়েকজন এই শব্দে শুনেছেন বিচার কখন শেষ হবে তার ইঙ্গিত। তাবারী আ'মাশের সূত্রে ইবরাহীমের কথা আনেন: তাঁরা মনে করতেন, কিয়ামতের দিন মানুষের হিসাব শেষ হবে দিনের মাঝামাঝি, তারপর এরা দুপুরের বিশ্রাম নেবে জান্নাতে আর ওরা জাহান্নামে। ইবন জুরাইজ থেকে তিনি আনেন, আল্লাহ তাদের মধ্যে ফয়সালা করার আগে দুপুর হবে না।"
          },
          {
            "en": "Ibn 'Abbas (RA), in at-Tabari and al-Baghawi, places the reckoning in the first part of that Day. In Ibn Kathir, 'Ikrima says he knows the hour when the people of the Garden enter the Garden and the people of the Fire enter the Fire: it is the hour that in this world is the late forenoon, when people turn back to their families for the midday rest. The oath of Ibn Mas'ud (RA) to the same effect, followed by his recitation of this verse, is in the reflection on 37:68.",
            "bn": "তাবারী ও বাগাভীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, হিসাব হবে সেই দিনের প্রথম ভাগে। ইবন কাসীর আনেন ইকরিমার কথা। তিনি বলেন, জান্নাতবাসীরা কখন জান্নাতে আর জাহান্নামবাসীরা কখন জাহান্নামে ঢুকবে, সে সময়টা তিনি জানেন। দুনিয়ার হিসাবে তা বেলা অনেকটা চড়ে যাওয়ার সময়, মানুষ যখন দুপুরের বিশ্রামের জন্য পরিবারের কাছে ফেরে। একই কথা নিয়ে ইবন মাসউদ (রাঃ)-এর কসম, আর তারপর তাঁর এই আয়াত তিলাওয়াতের কথা আছে ৩৭:৬৮ আয়াতের আলোচনায়।"
          },
          {
            "en": "These are the words of Companions and those who came after them. Al-Qurtubi also mentions a report on this subject raised to the Prophet ﷺ, which al-Mahdawi cited, and Ma'arif al-Qur'an refers to it. Neither names a collection, so nothing is built on it here, and no timetable of that Day should be drawn from these lines. What the speakers share is simpler: for the people of the Garden the reckoning has an end, and after it comes rest.",
            "bn": "এগুলো সাহাবী ও তাঁদের পরের মানুষদের কথা। কুরতুবী এ বিষয়ে নবী ﷺ পর্যন্ত পৌঁছানো এক বর্ণনার কথাও বলেন, যা মাহদাবী এনেছেন। মাআরিফুল কুরআনও তার উল্লেখ করে। কেউই কোনো হাদীসগ্রন্থের নাম দেন না। তাই এখানে তার উপর কিছু দাঁড় করানো হলো না, আর এসব কথা থেকে সেই দিনের সময়সূচি বানানোও ঠিক নয়। সবার কথার মিল আরও সহজ জায়গায়: জান্নাতবাসীদের হিসাব একসময় শেষ হয়, আর তার পরে আসে বিশ্রাম।"
          }
        ]
      },
      {
        "h": {
          "en": "One Showing, and It Ends",
          "bn": "একবার পেশ, তারপর ছুটি"
        },
        "p": [
          {
            "en": "Through al-'Awfi, at-Tabari and Ibn Kathir relay another saying of Ibn 'Abbas (RA): they took their rest in the chambers of the Garden, and their reckoning was that they were shown to their Lord a single time. That, he says, is the easy reckoning, and he likens it to 84:7 to 84:9, where the person given his book in his right hand is reckoned easily and goes back to his people happy. What this showing means is explained in the reflection on 84:8.",
            "bn": "আওফীর সূত্রে তাবারী ও ইবন কাসীর ইবন আব্বাস (রাঃ)-এর আরেকটি কথা আনেন: তারা বিশ্রাম নিয়েছে জান্নাতের কক্ষগুলোতে, আর তাদের হিসাব ছিল এই যে একবার তাদের রবের সামনে পেশ করা হয়েছে। তিনি বলেন, এটাই সহজ হিসাব। তিনি একে মেলান ৮৪:৭ থেকে ৮৪:৯ আয়াতের সঙ্গে, যেখানে ডান হাতে আমলনামা পাওয়া মানুষটির হিসাব সহজে নেওয়া হয় আর সে খুশিমনে আপনজনদের কাছে ফেরে। এই পেশ করার মানে কী, তা আছে ৮৪:৮ আয়াতের আলোচনায়।"
          },
          {
            "en": "Sa'id as-Sawwaf passes on something that reached him, without saying from whom. In Ibn Kathir's text it says that the Day of Resurrection is shortened for the believer until it is like the time between 'Asr and sunset, and that they rest in the meadows of the Garden until people's reckoning is finished. Al-Qurtubi adds a report raised to the Prophet ﷺ on how light that Day is for the believer; the reflection on 70:4 takes it up, and nothing is built on it here.",
            "bn": "সাঈদ আস-সাওওয়াফ এমন এক কথা জানান, যা তাঁর কাছে পৌঁছেছে, তবে কার কাছ থেকে তা বলেন না। ইবন কাসীরের পাঠে কথাটা এই: মুমিনের জন্য কিয়ামতের দিন ছোট করে দেওয়া হবে, হয়ে যাবে আসর থেকে সূর্যাস্ত পর্যন্ত সময়ের মতো। মানুষের হিসাব শেষ না হওয়া পর্যন্ত তারা বিশ্রাম নেবে জান্নাতের বাগানে। মুমিনের জন্য সেই দিন কত হালকা হবে, তা নিয়ে কুরতুবী নবী ﷺ পর্যন্ত পৌঁছানো আরেকটি বর্ণনা যোগ করেন। সেটির কথা আছে ৭০:৪ আয়াতের আলোচনায়, এখানে তার উপর কিছু দাঁড় করানো হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Homes, Nothing Shared",
          "bn": "দুই ঠিকানা, মিল নেই কোথাও"
        },
        "p": [
          {
            "en": "Ibn Kathir also describes the side the verse leaves unnamed. The people of the Fire, he writes, go down to the lowest levels, to regrets that follow one another and to kinds of punishment, a dwelling evil to look at and evil to stay in. Unlike the people of the Garden, they have not a single deed that would call for their entering the Garden and being saved from the Fire. So the comparison in this verse is between two homes that have nothing in common.",
            "bn": "আয়াত যে পক্ষের নাম নেয়নি, ইবন কাসীর তার কথাও বলেন। জাহান্নামবাসীরা নামবে সবচেয়ে নিচের স্তরগুলোতে, একের পর এক আফসোস আর নানা রকম শাস্তির মধ্যে। সে ঠিকানা দেখতেও মন্দ, থাকতেও মন্দ। জান্নাতবাসীদের মতো নয় তারা। তাদের এমন একটি আমলও নেই, যার কারণে জান্নাতে ঢোকা আর জাহান্নাম থেকে বাঁচা যায়। তাই এ আয়াতের তুলনা এমন দুই ঠিকানার মধ্যে, যাদের কোনো মিলই নেই।"
          },
          {
            "en": "A hadith in Sahih Muslim (2807), from Anas ibn Malik (RA), shows how completely that end outweighs a whole life here. The most comfortable person of this world, from the people of the Fire, and the most miserable, from the people of the Garden, are each dipped once and asked whether they ever knew ease or hardship, and each says no. None of the commentaries read here attaches it to this verse, and its wording is in the reflection on 10:24. It sits well beside at-Tabari's point that the comparison takes in this world as well as the next.",
            "bn": "সহীহ মুসলিমে (২৮০৭) আনাস ইবন মালিক (রাঃ)-এর সূত্রে একটি হাদীস আছে। তাতে বোঝা যায়, সেই পরিণতির পাশে দুনিয়ার গোটা জীবন কত হালকা। জাহান্নামীদের মধ্যে দুনিয়ায় যে সবচেয়ে আরামে ছিল, আর জান্নাতীদের মধ্যে যে সবচেয়ে কষ্টে ছিল, দুজনকে একবার করে ডুবিয়ে জিজ্ঞেস করা হবে, আরাম বা কষ্ট তারা কখনো দেখেছে কি না। দুজনেই বলবে, না। এখানে দেখা কোনো তাফসীর হাদীসটিকে এ আয়াতের সঙ্গে জোড়েনি। এর পুরো কথা আছে ১০:২৪ আয়াতের আলোচনায়। তাবারীর কথার সঙ্গে এটি মেলে: তুলনায় আখিরাতের পাশে দুনিয়াও আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Rest Not Ours to Assign",
          "bn": "বিশ্রামের ফয়সালা আমাদের হাতে নয়"
        },
        "p": [
          {
            "en": "The commentaries read here attach no sound hadith to this verse. The verse describes two outcomes on that Day. It licenses nothing against any living person or community, and it does not ask us to place anyone we know in either abode. As-Sa'di describes the companions of the Garden by faith, righteous deeds and mindfulness of their Lord, and he names no one. Those are marks to look for in ourselves.",
            "bn": "এখানে দেখা তাফসীরগুলো এ আয়াতের সঙ্গে কোনো সহীহ হাদীস জোড়েনি। আয়াতটি সেই দিনের দুটি পরিণতির বর্ণনা দেয়। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি দেয় না। চেনা কাউকে জান্নাতে বা জাহান্নামে বসিয়ে দিতেও বলে না। সা'দী জান্নাতবাসীদের পরিচয় দেন ঈমান, নেক আমল আর রবের ভয় দিয়ে, কারও নাম নেন না। এই চিহ্নগুলো খুঁজতে হয় নিজের মধ্যে।"
          },
          {
            "en": "Ibn Kathir gives the reason for the good ending: they reached it through the accepted deeds they had done. The word accepted leaves room for hope and none for boasting, since we cannot see which of our deeds has been accepted. We plan with care for a house and for a free afternoon. After 25:23, where other deeds come to dust, this verse asks how much of that care goes to the place where we will settle, and to the rest that nothing interrupts.",
            "bn": "এই সুন্দর পরিণতির কারণ বলেন ইবন কাসীর: তারা সেখানে পৌঁছেছে নিজেদের কবুল হওয়া আমল দিয়ে। 'কবুল হওয়া' কথাটায় আশার জায়গা আছে, বড়াইয়ের জায়গা নেই। কারণ আমাদের কোন আমল কবুল হলো, আমরা তা দেখতে পাই না। একটা বাড়ি কিংবা একটা অবসর বিকেলের জন্য আমরা কত যত্ন করে পরিকল্পনা করি! ২৫:২৩ আয়াতে অন্যদের আমল ধুলা হয়ে যাওয়ার পর এ আয়াত জানতে চায়, সেই যত্নের কতটুকু যায় চিরদিনের ঠিকানার জন্য, আর সেই বিশ্রামের জন্য যাতে কোনো ব্যাঘাত নেই।"
          }
        ]
      }
    ]
  },
  "25:25": {
    "sections": [
      {
        "h": {
          "en": "Set Right After Paradise",
          "bn": "জান্নাতের ঠিক পরেই"
        },
        "p": [
          {
            "en": "The verse just before this leaves the companions of Paradise in the best of settlements, at their ease (25:24). Then, without a pause, the Qur'an turns the eye to something else entirely: wa-yawma tashaqqaqu s-samaʾu bi-l-ghamam, the Day the heaven splits open with the clouds. As-Sa'di reads the whole passage as God telling of the greatness of the Day of Resurrection and what it holds of hardship and distress and things that shake the hearts. The scene is placed here to be looked at, not skimmed past.",
            "bn": "এর আগের আয়াত জান্নাতবাসীদের রেখে যায় উত্তম বাসস্থানে, আরামের অবস্থায় (২৫:২৪)। এরপর কোনো বিরতি ছাড়াই কুরআন চোখ ফেরায় একেবারে ভিন্ন কিছুর দিকে: ওয়া ইয়াওমা তাশাক্কাকুস সামাউ বিল গামাম, যেদিন মেঘসহ আকাশ বিদীর্ণ হবে। সাদী গোটা অংশটিকে পড়েন এভাবে: আল্লাহ এখানে কিয়ামতের দিনের ভয়াবহতা এবং তাতে যে কঠিনতা, উৎকণ্ঠা আর হৃদয় কাঁপানো ব্যাপার আছে তা জানাচ্ছেন। দৃশ্যটা এখানে বসানো হয়েছে চোখ মেলে দেখার জন্য, দ্রুত পেরিয়ে যাওয়ার জন্য নয়।"
          },
          {
            "en": "There is a command tucked inside the wording: and the Day. Al-Qurtubi supplies the implied verb, wa-dhkur, remember, or call to mind, the Day the heaven splits open with the clouds. The verse is not filing a fact away for the record; it is handing the listener a scene to hold before the eyes. Everything that follows in this passage, up to the sovereignty that belongs to the Most Merciful, grows out of the sky's tearing open.",
            "bn": "আয়াতের শব্দের ভেতরেই একটা নির্দেশ লুকিয়ে আছে: ‘আর সেই দিন।’ কুরতুবী উহ্য ক্রিয়াটি বসিয়ে দেন, ওয়াদকুর, অর্থাৎ স্মরণ করো, মনে আনো সেই দিনকে, যেদিন মেঘসহ আকাশ বিদীর্ণ হবে। আয়াতটি নথিতে একটা তথ্য তুলে রাখছে না। শ্রোতার হাতে তুলে দিচ্ছে একটা দৃশ্য, যা চোখের সামনে ধরে রাখতে হবে। এই অংশে এরপর যা কিছু আসে, দয়াময়ের রাজত্ব পর্যন্ত, সবই জন্ম নেয় আকাশ ফেটে যাওয়া থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sky Splits Away",
          "bn": "আকাশ ফাটে মেঘ ছেড়ে"
        },
        "p": [
          {
            "en": "Tashaqqaqu s-samaʾu bi-l-ghamam reads, on its surface, the heaven splits with the clouds. At-Tabari, al-Qurtubi and al-Baghawi all take the baʾ here to stand for ʿan, from: the heaven splits open from the clouds, splitting away to lay them bare. Al-Baghawi hands the Arabic ear its everyday parallel. You say I shot from the bow and I shot with the bow and mean the same thing, so the two particles trade places without altering the sense.",
            "bn": "তাশাক্কাকুস সামাউ বিল গামাম কথাটির বাহ্যিক অর্থ: মেঘসহ আকাশ বিদীর্ণ হবে। তাবারী, কুরতুবী ও বাগভী এখানে ‘বা’ অক্ষরটিকে ‘আন’ অর্থে ধরেন, অর্থাৎ ‘থেকে’: আকাশ মেঘ থেকে বিদীর্ণ হবে, সরে গিয়ে মেঘকে উন্মুক্ত করে দেবে। বাগভী আরবি কানের পরিচিত একটা উদাহরণ দেন। আরবিতে বলা হয় ‘ধনুক থেকে তীর ছুড়লাম’, আবার ‘ধনুক দিয়ে তীর ছুড়লাম’, দুটোর অর্থ একই। তাই অব্যয় দুটি জায়গা বদল করলেও অর্থ পাল্টায় না।"
          },
          {
            "en": "There is a small difference in how the word is recited. At-Tabari records that the reciters of the Hijaz read it as tashshaqqaqu, doubling the shin, while the reciters of Kufa read it lighter, as tashaqqaqu. Both readings, he says, are widespread and sound, and whichever a reciter follows he has hit the mark, for the meaning is one and the same: the sky comes apart. The difference lies on the tongue, not in the event the word describes.",
            "bn": "শব্দটি পড়ার ক্ষেত্রে একটুখানি পার্থক্য আছে। তাবারী লিখে রাখেন, হিজাযের ক্বারীরা পড়েন তাশ্শাক্কাকু, শীন অক্ষরকে দ্বিত্ব করে, আর কুফার ক্বারীরা পড়েন হালকা করে, তাশাক্কাকু। তিনি বলেন, দুই পড়াই ব্যাপকভাবে প্রচলিত ও নির্ভরযোগ্য, ক্বারী যেটাই অনুসরণ করুন তিনি সঠিক পথেই আছেন, কারণ অর্থ একই: আকাশ ভেঙে টুকরো হয়ে যায়। পার্থক্যটা জিভের উচ্চারণে, শব্দটি যা বর্ণনা করছে সেই ঘটনায় নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Cloud Is",
          "bn": "সেই মেঘ কী"
        },
        "p": [
          {
            "en": "What is this ghamam? Al-Qurtubi and al-Baghawi describe it as a thin white cloud, fine as a light mist, and both add a striking note: a cloud of just this kind had appeared before only for the children of Israel, during their wandering in the wilderness, when God shaded them with it. On the Day of Resurrection the sky itself parts to reveal such a canopy. The word used here, ghamam, is the very word the Qur'an keeps for that earlier shade.",
            "bn": "এই গামাম বা মেঘ কী? কুরতুবী ও বাগভী একে বর্ণনা করেন পাতলা সাদা মেঘ বলে, হালকা কুয়াশার মতো মিহি। দুজনেই একটি লক্ষণীয় কথা যোগ করেন: ঠিক এমন মেঘ আগে দেখা গিয়েছিল কেবল বনী ইসরাঈলের বেলায়, যখন তারা প্রান্তরে পথ হারিয়ে ঘুরছিল আর আল্লাহ সেই মেঘ দিয়ে তাদের ছায়া দিয়েছিলেন। কিয়ামতের দিন আকাশ নিজেই ফেটে গিয়ে এমন এক চাঁদোয়া বের করে দেবে। আর এখানকার শব্দ গামাম, আগের সেই ছায়ার কথা বলতেও কুরআন ঠিক এই শব্দটিই ব্যবহার করেছে।"
          },
          {
            "en": "Mujahid, as at-Tabari reports him, ties this cloud straight to another verse: do they await but that God should come to them in canopies of cloud, with the angels (2:210). The ghamam of our verse, he says, is that same ghamam in which God comes on the Day of Resurrection. Ibn Kathir carries the same link, calling the cloud here the canopies of that tremendous light which overwhelms all sight.",
            "bn": "তাবারীর বর্ণনায় মুজাহিদ এই মেঘকে সরাসরি আরেকটি আয়াতের সঙ্গে জুড়ে দেন: তারা কি কেবল এরই অপেক্ষায় আছে যে আল্লাহ মেঘের চাঁদোয়ায় তাদের কাছে আসবেন, সঙ্গে ফেরেশতারাও (২:২১০)? তিনি বলেন, আমাদের আয়াতের গামাম সেই গামামই, যার ভেতরে আল্লাহ কিয়ামতের দিন আসবেন। ইবন কাসীরও একই যোগসূত্র টানেন। তাঁর মতে এখানকার মেঘ হলো সেই বিশাল আলোর চাঁদোয়া, যা সব দৃষ্টিকে আচ্ছন্ন করে দেয়।"
          },
          {
            "en": "Ma'arif al-Qurʾan, drawing on Bayan al-Qurʾan, pictures it as a canopy descending from the sky, bearing God's refulgence and ringed about with angels, and adds a careful qualification: this splitting of the sky is only an opening, not the shattering that comes when the Trumpet is blown to end the heavens and the earth. The commentators do not all press the image the same way, and the verse itself leaves the manner of it open.",
            "bn": "মাআরিফুল কুরআন বয়ানুল কুরআন থেকে নিয়ে দৃশ্যটি এভাবে আঁকে: আকাশ থেকে একটি চাঁদোয়া নেমে আসছে, তাতে আল্লাহর জ্যোতি, চারপাশ ঘিরে আছে ফেরেশতারা। সঙ্গে একটি সতর্ক শর্তও জুড়ে দেয়: আকাশের এই বিদীর্ণ হওয়া কেবল খুলে যাওয়া। এ সেই চূর্ণবিচূর্ণ হওয়া নয়, যা ঘটবে আসমান-জমিন শেষ করে দিতে শিঙায় ফুঁ দেওয়ার সময়। তাফসিরকারেরা সবাই এই ছবিকে একইভাবে খুঁটিয়ে ব্যাখ্যা করেন না, আর আয়াত নিজেও এর ধরন খোলা রেখে দিয়েছে।"
          },
          {
            "en": "Al-Qurtubi records a second way of picturing it. On this reading the cloud lies between the sky and the people below, so that when the cloud is rent the sky is rent along with it; and once the sky splits, its fabric comes undone, is rolled up, and the angels descend to a place made ready in its stead. He sets the two pictures side by side without forcing a choice between them. That is how the classical commentary handles a scene no living eye has ever seen.",
            "bn": "কুরতুবী দৃশ্যটির আরেকটি ছবিও উল্লেখ করেন। এই ব্যাখ্যা অনুযায়ী মেঘটি থাকে আকাশ আর নিচের মানুষের মাঝখানে। ফলে মেঘ যখন ছিঁড়ে যায়, তার সঙ্গে আকাশও ছিঁড়ে যায়। আকাশ একবার ফেটে গেলে তার গাঁথুনি খুলে আসে, তাকে গুটিয়ে নেওয়া হয়, আর ফেরেশতারা নেমে আসে তার জায়গায় তৈরি করে রাখা এক স্থানে। কুরতুবী দুটি ছবি পাশাপাশি রাখেন, কোনো একটিকে বেছে নিতে জোর করেন না। যে দৃশ্য কোনো জীবিত চোখ কখনো দেখেনি, প্রাচীন তাফসির তা এভাবেই সামলায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent Down in Ranks",
          "bn": "সারি বেঁধে অবতরণ"
        },
        "p": [
          {
            "en": "Wa-nuzzila l-malaʾikatu tanzila: and the angels are sent down in a descent. The verse closes on a verbal noun, tanzila, that does nothing but drive the verb home, sent down in a sending-down. As-Sa'di reads it as the angels of every heaven coming down and standing rank behind rank, whether in one rank that encircles the whole of creation or with each heaven forming a rank of its own. Either way, the sky fills with them.",
            "bn": "ওয়া নুযযিলাল মালাইকাতু তানযীলা: আর ফেরেশতাদের নামিয়ে আনা হবে, পুরোদস্তুর নামিয়ে আনা। আয়াতের শেষে আছে একটি ক্রিয়াবাচক বিশেষ্য, তানযীলা। এর কাজ একটাই: ক্রিয়াটিকে আরও জোরালো করা, যেন বলা হচ্ছে, নামানো হবে, সত্যিই নামানো হবে। সাদীর ব্যাখ্যায়, প্রতিটি আসমানের ফেরেশতারা নেমে এসে সারির পেছনে সারি বেঁধে দাঁড়াবে। হয় একটিমাত্র সারি গোটা সৃষ্টিকে ঘিরে ফেলবে, নয়তো প্রতিটি আসমানের ফেরেশতারা আলাদা আলাদা সারি বানাবে। যেভাবেই হোক, আকাশ তাদের দিয়ে ভরে যাবে।"
          },
          {
            "en": "The closing verb is itself recited in several ways. Al-Qurtubi notes that Ibn Kathir read wa-nunzilu l-malaʾikata, from anzala, we send down the angels, while most reciters read the passive wa-nuzzila, the angels are sent down. The verbal noun tanzila, he points out, sits with the passive reading, since the other would have called for inzalan. Still other wordings are recorded from the Companions. The sense holds steady across every one of them: the angels are brought down, and their descent is stressed.",
            "bn": "শেষের ক্রিয়াটি নিজেই কয়েকভাবে পড়া হয়। কুরতুবী জানান, ইবন কাসীর পড়েছেন ওয়া নুনযিলুল মালাইকাতা, আনযালা ক্রিয়া থেকে, অর্থাৎ আমি ফেরেশতাদের নামাই, আর অধিকাংশ ক্বারী পড়েছেন কর্মবাচ্যে ওয়া নুযযিলা, অর্থাৎ ফেরেশতাদের নামিয়ে দেওয়া হয়। তিনি ধরিয়ে দেন, ক্রিয়াবাচক বিশেষ্য তানযীলা কর্মবাচ্য পড়ার সঙ্গে খাপ খায়, কারণ অন্য পড়াটি হলে 'ইনযালান' লাগত। সাহাবিদের থেকে আরও কিছু পাঠও বর্ণিত আছে। সবগুলোর ভেতরেই অর্থ একই থাকে: ফেরেশতাদের নামানো হয়, আর তাদের অবতরণকে জোর দেওয়া হয়।"
          },
          {
            "en": "A longer report, traced back to Ibn ʿAbbas, fills in the picture: the lowest heaven splits and its dwellers come down, more in number than all the jinn and men on earth; then the second heaven, its dwellers more still; and so on up through every heaven, until the bearers of the Throne descend last of all. Ibn Kathir preserves this report but is candid about its chain, which turns on ʿAli ibn Zayd, a weak narrator whose accounts, he says, often carry real strangeness. He notes only that something close to it appears in the well-known hadith of the Trumpet.",
            "bn": "ইবন আব্বাস (রাঃ) পর্যন্ত পৌঁছানো একটি দীর্ঘ বর্ণনা ছবিটা আরও ভরিয়ে তোলে: সবচেয়ে নিচের আসমান ফেটে যাবে, তার অধিবাসীরা নেমে আসবে, সংখ্যায় তারা জমিনের সব জিন ও মানুষের চেয়ে বেশি। তারপর দ্বিতীয় আসমান, তার অধিবাসীরা আরও বেশি। এভাবে একের পর এক প্রতিটি আসমান, আর সবার শেষে নেমে আসবেন আরশ বহনকারীরা। ইবন কাসীর বর্ণনাটি রেখে দিয়েছেন, তবে এর সনদ নিয়ে খোলাখুলি কথা বলেছেন। সনদটি আলী ইবন যায়দের উপর নির্ভর করে। তিনি দুর্বল রাবী, আর ইবন কাসীরের ভাষায় তাঁর বর্ণনায় প্রায়ই সত্যিকারের অদ্ভুত কথা থাকে। ইবন কাসীর শুধু এটুকু উল্লেখ করেন যে এর কাছাকাছি কিছু কথা শিঙার প্রসিদ্ধ হাদিসে এসেছে।"
          },
          {
            "en": "Why so many, and why in ranks? Al-Qurtubi answers in a phrase: the angels come down from the heavens to the earth for the reckoning of the two weighty kinds, jinn and mankind. As-Sa'di draws the lesson out. These angels, for all their number and strength, descend in full submission to their Lord's command, none of them speaking except by His leave. If that is how the mightiest of creatures stand on that Day, what then of weak man?",
            "bn": "এত সংখ্যা কেন, আর সারি বেঁধেই বা কেন? কুরতুবী এক কথায় জবাব দেন: ফেরেশতারা আসমান থেকে জমিনে নেমে আসে দুই ভারী সৃষ্টির হিসাব নেওয়ার জন্য, অর্থাৎ জিন আর মানুষের। সাদী শিক্ষাটি টেনে বের করেন। এই ফেরেশতারা, এত সংখ্যা আর শক্তি সত্ত্বেও, নেমে আসে তাদের রবের হুকুমের সামনে পূর্ণ নতিস্বীকার করে, তাঁর অনুমতি ছাড়া কেউ মুখ খোলে না। সৃষ্টির সবচেয়ে শক্তিশালীরা যদি সেদিন এভাবে দাঁড়ায়, তবে দুর্বল মানুষের অবস্থা কী হবে?"
          }
        ]
      },
      {
        "h": {
          "en": "The Coming for Judgment",
          "bn": "বিচারের জন্য আগমন"
        },
        "p": [
          {
            "en": "The descent of the angels clears the way for what the passage is moving toward. Al-Muyassar states it plainly: God, blessed and exalted, comes to settle the judgment among His servants, in a coming that befits His majesty. Al-Qurtubi adds the guard that Sunni readers keep on verses like this. This coming is not to be grasped by what belongs to created things, their movement and their shifting from place to place, but only in the way that suits Him alone.",
            "bn": "ফেরেশতাদের অবতরণ সেই ঘটনার পথ খুলে দেয়, যার দিকে গোটা অংশটি এগোচ্ছে। মুয়াসসার সোজা কথায় বলে: বরকতময় ও মহান আল্লাহ বান্দাদের মধ্যে বিচারের ফয়সালা করতে আসবেন, এমনভাবে যা তাঁর মহিমার উপযুক্ত। এ ধরনের আয়াত পড়তে গিয়ে আহলে সুন্নাত যে সতর্কতা মেনে চলেন, কুরতুবী সেটি মনে করিয়ে দেন। এই আগমনকে সৃষ্টির বৈশিষ্ট্য দিয়ে বোঝা যাবে না, অর্থাৎ নড়াচড়া বা এক জায়গা থেকে আরেক জায়গায় সরে যাওয়া দিয়ে নয়। বুঝতে হবে কেবল সেভাবে, যা একমাত্র তাঁরই উপযুক্ত।"
          },
          {
            "en": "So the torn sky, the white canopy and the ranked angels are not the event itself but its approach, the court assembling before the Judge arrives. The Qur'an holds the scene at exactly this point, letting the reader feel its gathering weight before any verdict is spoken. Nothing in the verse invites us to picture God in a bodily way; it invites us to grasp that the whole of creation is being brought to stand before its Lord.",
            "bn": "তাই ফাটা আকাশ, সাদা চাঁদোয়া আর সারিবদ্ধ ফেরেশতা ঘটনাটি নয়, বরং তার আগমনের ইঙ্গিত, বিচারক আসার আগে আদালত জড়ো হচ্ছে। কুরআন দৃশ্যটিকে ঠিক এই জায়গায় ধরে রাখে, কোনো রায় উচ্চারিত হওয়ার আগেই পাঠককে এর জমে ওঠা ভার অনুভব করতে দেয়। আয়াতের কোথাও আল্লাহকে দেহধারী রূপে কল্পনা করার আহ্বান নেই। আহ্বান আছে এটুকু বোঝার, যে গোটা সৃষ্টিকে তার রবের সামনে দাঁড় করানো হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Heavens Folded in a Hand",
          "bn": "মুঠোয় গুটানো আসমান"
        },
        "p": [
          {
            "en": "Ibn Kathir, reaching the sovereignty that on this Day belongs to the Most Merciful, cites a hadith recorded by Muslim. ʿAbdullah ibn ʿUmar reported that the Messenger of God ﷺ said: God will fold up the heavens on the Day of Resurrection, then take them in His right hand and say, I am the Sovereign; where are the tyrants, where are the proud? Then He will fold up the earths in His left hand and say, I am the Sovereign; where are the tyrants, where are the proud?",
            "bn": "আয়াতের যে অংশে বলা হয়েছে সেদিনের কর্তৃত্ব দয়াময়ের, সেখানে পৌঁছে ইবন কাসীর মুসলিমে বর্ণিত একটি হাদিস উল্লেখ করেন। আবদুল্লাহ ইবন উমার (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: আল্লাহ কিয়ামতের দিন আসমানগুলোকে গুটিয়ে নেবেন, তারপর ডান হাতে ধরে বলবেন, আমিই বাদশাহ; কোথায় সেই দাম্ভিকরা, কোথায় সেই অহংকারীরা? তারপর জমিনগুলোকে বাঁ হাতে গুটিয়ে বলবেন, আমিই বাদশাহ; কোথায় সেই দাম্ভিকরা, কোথায় সেই অহংকারীরা?"
          },
          {
            "en": "Muslim placed it in his Sahih, so it carries his own grading of soundness, and its wording lands on the verse that follows this scene, where true sovereignty on that Day is named as belonging to the Most Merciful (25:26). Every crown that ever ruled is folded away with the heavens; the only kingship left standing is the kingship that was always real. That is the answer the whole scene has been building toward.",
            "bn": "মুসলিম হাদিসটি তাঁর সহীহ গ্রন্থে রেখেছেন, তাই এর উপর তাঁর নিজের সহীহ হওয়ার রায় আছে। আর হাদিসের শব্দগুলো গিয়ে মেলে এই দৃশ্যের পরের আয়াতের সঙ্গে, যেখানে বলা হয়েছে সেদিন প্রকৃত কর্তৃত্ব দয়াময়ের (২৫:২৬)। যত মুকুট কখনো রাজত্ব করেছে, সব আসমানের সঙ্গে গুটিয়ে ফেলা হবে। টিকে থাকবে কেবল সেই রাজত্ব, যা বরাবরই আসল ছিল। গোটা দৃশ্য এই জবাবের দিকেই এগোচ্ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Hard for Some, Light for Others",
          "bn": "কারও কঠিন, কারও সহজ"
        },
        "p": [
          {
            "en": "As-Sa'di turns the majesty of the scene into a question each soul must answer. If the angels stand in awe, he asks, what of a weak human being, above all a servant who braved his Master with grave sins and came to this Day carrying wrongs he never repented of? The True King will judge him with a ruling that does not wrong him by the weight of an atom. That is why the passage calls it a Day hard upon the disbelievers: hard by its sheer severity, its every matter turned difficult for them.",
            "bn": "সাদী এই দৃশ্যের মহিমাকে এমন এক প্রশ্নে পরিণত করেন, যার জবাব প্রত্যেককে দিতে হবে। তিনি বলেন, ফেরেশতারাই যদি ভয়ে নত হয়ে দাঁড়ায়, তবে দুর্বল মানুষের কী অবস্থা হবে? বিশেষ করে সেই বান্দার, যে বড় বড় গুনাহ করে নিজের মালিকের সঙ্গে দুঃসাহস দেখিয়েছে, আর তওবা না করা অন্যায়ের বোঝা কাঁধে নিয়ে এই দিনে হাজির হয়েছে? সত্যিকারের বাদশাহ তার বিচার করবেন এমন রায়ে, যাতে তার উপর অণু পরিমাণও জুলুম হবে না। এ কারণেই এই অংশে সেদিনকে বলা হয়েছে কাফিরদের জন্য কঠিন দিন: ভয়াবহতায় কঠিন, আর সেদিন তাদের প্রতিটি ব্যাপারই কঠিন হয়ে উঠবে।"
          },
          {
            "en": "For the believer, as-Sa'di adds, the same Day is light and its load easy. And there is mercy folded into the very naming: the sovereignty of that Day is tied to the name ar-Rahman, the Most Merciful, whose mercy takes in every living thing and outruns His wrath. The Day that terrifies the heedless is ruled by the One whose mercy came first. The verse describes the reckoning as the Qur'an describes it; it hands no reader a verdict to pass on any living person or people.",
            "bn": "সাদী যোগ করেন, মুমিনের জন্য সেই একই দিন হালকা, তার বোঝা সহজ। আর নামটির মধ্যেই রহমত লুকিয়ে আছে: সেদিনের কর্তৃত্ব জুড়ে দেওয়া হয়েছে আর-রহমান নামের সঙ্গে। তিনি সেই দয়াময়, যাঁর রহমত প্রতিটি প্রাণীকে ঘিরে আছে, যাঁর রহমত তাঁর গজবকে ছাড়িয়ে যায়। যে দিন গাফেলদের কাঁপিয়ে দেবে, সেদিনের মালিক তিনিই, যাঁর রহমত সবার আগে। আয়াতটি হিসাবের দিনকে সেভাবেই বর্ণনা করে, যেভাবে কুরআন বর্ণনা করে। কোনো জীবিত মানুষ বা জাতির উপর রায় দেওয়ার অধিকার এটি কোনো পাঠকের হাতে তুলে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Scene Asks",
          "bn": "দৃশ্যটি কী চায়"
        },
        "p": [
          {
            "en": "Set against all this, the verse is doing something to the one who hears it. It is not adding an item to a list of beliefs; it is trying to move a heart from heedlessness to readiness. The sky above us looks fixed and permanent, and that very steadiness is what lulls us. The verse says: that same sky will tear open in its time, and every soul now busy with its distractions will stand in the open, ringed by ranks of angels, before the Judge.",
            "bn": "এসব কিছুর আলোয় দেখলে বোঝা যায়, আয়াতটি শ্রোতার ভেতরে কিছু একটা ঘটাতে চায়। বিশ্বাসের তালিকায় নতুন কোনো দফা যোগ করা এর উদ্দেশ্য নয়। এর চেষ্টা হলো অন্তরকে গাফলতি থেকে প্রস্তুতির দিকে টেনে আনা। মাথার উপরের আকাশ দেখতে স্থির, চিরস্থায়ী, আর এই স্থিরতাই আমাদের ভুলিয়ে রাখে। আয়াত বলছে: সেই একই আকাশ নির্ধারিত সময়ে ফেটে যাবে। আর আজ যে প্রতিটি প্রাণ নানা ব্যস্ততায় ডুবে আছে, সে তখন খোলা ময়দানে দাঁড়াবে, সারি সারি ফেরেশতায় ঘেরা, বিচারকের সামনে।"
          },
          {
            "en": "The honest response is not a fear that freezes but a change that begins today, in the ordinary hours nobody sees. The people who will find that Day light did not meet it unprepared; they had been getting ready inside lives that looked much like ours. To read this verse well is to let its certainty reach past the argument and settle into how the next quiet day is actually spent.",
            "bn": "এর সত্যিকারের জবাব এমন ভয় নয়, যা মানুষকে জমিয়ে দেয়। জবাব হলো এমন বদল, যা আজই শুরু হয়, সাধারণ সময়গুলোতে, যখন কেউ দেখছে না। যারা সেই দিনকে হালকা পাবে, তারা অপ্রস্তুত অবস্থায় তার মুখোমুখি হয়নি। তাদের জীবনও দেখতে আমাদের জীবনের মতোই ছিল, তবু তার ভেতরেই তারা প্রস্তুতি নিচ্ছিল। এই আয়াত ঠিকভাবে পড়া মানে এর নিশ্চয়তাকে কেবল যুক্তির ঘরে আটকে না রাখা, বরং পরের নিরিবিলি দিনটা আসলে কীভাবে কাটছে, তার ভেতরে বসিয়ে দেওয়া।"
          }
        ]
      }
    ]
  },
  "25:27": {
    "sections": [
      {
        "h": {
          "en": "From the Sky to Two Hands",
          "bn": "আকাশ থেকে দুটি হাতে"
        },
        "p": [
          {
            "en": "Surah al-Furqan has just painted the Day on the largest scale it has. In 25:25 the sky splits open with clouds and the angels are sent down; in 25:26 true sovereignty that Day belongs to the Most Merciful, and the Day is hard on the disbelievers. Then 25:27 opens with wa yawma, and the Day, and narrows the whole scene to one figure and his two hands. Al-Muyassar reads the opening as a word to the Prophet ﷺ: and mention, O Messenger, the Day on which the one who wronged himself bites on his hands.",
            "bn": "বিচার দিবসের সবচেয়ে বিশাল ছবিটা সূরা আল-ফুরকান এইমাত্র এঁকে শেষ করেছে। ২৫:২৫ আয়াতে মেঘমালা নিয়ে আকাশ ফেটে যায়, ফেরেশতাদের নামিয়ে আনা হয়। ২৫:২৬ আয়াতে বলা হয়, সেদিন সত্যিকারের রাজত্ব দয়াময়ের, আর দিনটি কাফিরদের জন্য বড় কঠিন। তারপর ২৫:২৭ শুরু হয় ওয়া ইয়াওমা দিয়ে, অর্থাৎ আর সেই দিন। গোটা দৃশ্য গুটিয়ে আসে একজন মানুষ আর তার দুই হাতে। মুয়াসসার শুরুটাকে পড়ে নবী ﷺ-এর প্রতি সম্বোধন হিসেবে: হে রাসূল, স্মরণ করুন সেই দিনের কথা, যেদিন নিজের উপর জুলুমকারী নিজের দুই হাত কামড়াবে।"
          },
          {
            "en": "With this verse a confession begins that runs for three verses. Here the man wishes he had taken a way with the Messenger. In 25:28 he cries out in woe and wishes he had never taken so-and-so as a close friend, and in 25:29 he says that friend led him away from the reminder after it had come to him. The friend, his name and his method are treated with 25:29. This article stays with what belongs to this verse alone: the man, the bite, and the road he wishes he had taken.",
            "bn": "এখান থেকে শুরু হয় এক স্বীকারোক্তি, যা চলে টানা তিনটি আয়াত জুড়ে। এ আয়াতে লোকটি আফসোস করে, রাসূলের সঙ্গে যদি একটা পথ ধরত! ২৫:২৮ আয়াতে সে হায় হায় করে ওঠে, অমুককে যদি অন্তরঙ্গ বন্ধু না বানাত! আর ২৫:২৯ আয়াতে সে বলে, উপদেশ তার কাছে আসার পরও ওই বন্ধুই তাকে তা থেকে সরিয়ে নিয়েছিল। বন্ধুটি কে, তার নাম কী, কোন কৌশলে সে বিপথে নিল, সে আলোচনা ২৫:২৯ আয়াতের সঙ্গে। এ লেখা থাকবে শুধু এই আয়াতের নিজস্ব বিষয় নিয়ে: লোকটি, তার কামড়, আর যে পথ না ধরার আফসোস সে করে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Wrong Done to Oneself",
          "bn": "নিজের উপর নিজের জুলুম"
        },
        "p": [
          {
            "en": "Who is az-zalim, the wrongdoer? The commentators fetched for this verse answer first by describing him, not by naming him. At-Tabari calls him the one who wronged himself, the one who associated partners with his Lord. Al-Muyassar likewise has the one who wronged himself. As-Sa'di says his wrong was his shirk, his disbelief and his denial of the messengers. Ibn Kathir describes a man who parted from the path of the Messenger and from what he brought from Allah, the clear truth in which there is no doubt, and walked a road other than his.",
            "bn": "আয-যালিম, অর্থাৎ এই জালিম কে? এ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, সেগুলো প্রথমে তার নাম বলে না, পরিচয় দেয়। তাবারী বলেন, সে নিজের উপর জুলুম করেছে, রবের সঙ্গে শরিক করেছে। মুয়াসসারও বলে, নিজের উপর জুলুমকারী। সা'দীর ভাষায় তার জুলুম হলো শিরক, কুফর আর রাসূলদের অস্বীকার। ইবন কাসীর এমন একজন লোকের ছবি দেন, যে রাসূলের পথ ছেড়ে দিয়েছিল। আল্লাহর কাছ থেকে তিনি যে সুস্পষ্ট সত্য এনেছিলেন, যাতে কোনো সন্দেহের অবকাশ নেই, সেটাও ছেড়েছিল। তারপর সে হেঁটেছিল তাঁর পথ ছাড়া অন্য এক পথে।"
          },
          {
            "en": "Ibn Kathir then states the verse's reach in so many words. Whether it came down about 'Uqbah ibn Abi Mu'ayt or about another of the wretched, it is general to every wrongdoer. Every wrongdoer, he says, will regret on the Day of Resurrection with the utmost regret and bite on his hands, saying this very sentence. That is the reading this article leads with. The verse describes a kind of person by what he did with his life, and any reader can measure himself against that description without knowing anyone's name.",
            "bn": "এরপর ইবন কাসীর আয়াতের পরিধি সোজাসুজি বলে দেন। আয়াতটি উকবা ইবন আবী মুআইতকে নিয়ে নাজিল হোক বা অন্য কোনো হতভাগাকে নিয়ে, এর কথা প্রত্যেক জালিমের জন্য। তাঁর ভাষায়, কিয়ামতের দিন প্রত্যেক জালিম চরম আফসোস করবে, নিজের হাত কামড়াবে আর ঠিক এ কথাটাই বলবে। এ লেখা এই ব্যাখ্যাকেই সামনে রাখে। আয়াতটি একজন মানুষকে চেনায় জীবন দিয়ে সে কী করেছে তা দিয়ে। কারও নাম না জেনেও যেকোনো পাঠক নিজেকে এ বর্ণনার পাশে রেখে মেপে দেখতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name the Reports Attach",
          "bn": "বর্ণনায় জুড়ে যাওয়া নাম"
        },
        "p": [
          {
            "en": "Several commentators also give the wrongdoer a name. Al-Qurtubi writes that the people of tafsir, among them Ibn 'Abbas (RA) and Sa'id ibn al-Musayyab, specified that the wrongdoer here is 'Uqbah ibn Abi Mu'ayt, and his close friend Umayyah ibn Khalaf. He then relays from Ibn 'Abbas, Qatadah and others that 'Uqbah had resolved on Islam and Ubayy ibn Khalaf held him back. Al-Baghawi names 'Uqbah and gives the friend as Ubayy, and from ash-Sha'bi he relays Umayyah instead. The reports differ over the friend, and nothing here settles between them.",
            "bn": "কয়েকজন তাফসীরকার জালিমের একটা নামও উল্লেখ করেন। কুরতুবী লেখেন, ইবন আব্বাস (রাঃ) ও সাঈদ ইবনুল মুসাইয়িবসহ তাফসীরের আলেমরা নির্দিষ্ট করে বলেছেন, এখানে জালিম হলো উকবা ইবন আবী মুআইত, আর তার অন্তরঙ্গ বন্ধু উমাইয়া ইবন খালাফ। তারপর তিনি ইবন আব্বাস (রাঃ), কাতাদা ও অন্যদের থেকে আনেন, উকবা ইসলাম গ্রহণের মনস্থির করেছিল, কিন্তু উবাই ইবন খালাফ তাকে আটকে দেয়। বাগাভী উকবার নাম বলেন, বন্ধু হিসেবে ধরেন উবাইকে। আবার শা'বী থেকে তিনি আনেন উমাইয়ার নাম। বন্ধুর পরিচয় নিয়ে বর্ণনাগুলো আলাদা, আর এখানে কোনোটিকে চূড়ান্ত ধরা হচ্ছে না।"
          },
          {
            "en": "Al-Baghawi, and as-Suhayli as al-Qurtubi relays him, also tell of an occasion: a meal 'Uqbah hosted, the testimony of faith he gave there, and a friend who then demanded an insult to the Prophet ﷺ as the price of his friendship. Neither gives a chain for it, so it is mentioned here as their report and nothing is built on it; the article on 25:29 sets out its versions. Al-Qurtubi and al-Baghawi also record that 'Uqbah was killed as a captive at Badr and Ubayy at Uhud.",
            "bn": "বাগাভী, আর কুরতুবীর উদ্ধৃতিতে সুহাইলী, একটা উপলক্ষের কথাও বলেন। উকবা এক ভোজের আয়োজন করেছিল, সেখানে সে কালেমার সাক্ষ্য দিয়েছিল। পরে তার বন্ধু বন্ধুত্ব টিকিয়ে রাখার শর্ত হিসেবে নবী ﷺ-এর প্রতি একটি অপমানজনক আচরণ দাবি করে। তাঁদের কেউই এর সনদ দেননি। তাই এটি তাঁদের বর্ণনা হিসেবেই উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হচ্ছে না। কাহিনির বিভিন্ন রূপ ২৫:২৯ আয়াতের লেখায় আছে। কুরতুবী ও বাগাভী আরও জানান, উকবা বদরে বন্দি অবস্থায় নিহত হয়, আর উবাই উহুদে।"
          },
          {
            "en": "This needs saying plainly. The verse describes what the text describes: one wrongdoer's regret on the Day of Judgment. It names no one, and it licenses nothing against any living person or community. It gives no one the standing to point at a neighbour and assign him the bitten hands. Its lesson turns the other way, toward the reader's own path and own company, chosen now, while choosing still counts. In this verse the bitten hands belong to anyone who leaves the Messenger's road for another, and the question it leaves is which road the reader is on.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কেবল ততটুকুই বর্ণনা করে, যতটুকু এর পাঠে আছে: বিচার দিবসে একজন জালিমের আফসোস। আয়াত কারও নাম নেয় না। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। প্রতিবেশীর দিকে আঙুল তুলে ওই কামড়ানো হাত তার বলে দাগিয়ে দেওয়ার অধিকারও কাউকে দেয় না। এর শিক্ষা উল্টো দিকে ফেরে, পাঠকের নিজের পথ আর নিজের সঙ্গীর দিকে। সেগুলো বেছে নিতে হবে এখনই, যখন বেছে নেওয়ার মূল্য আছে। এ আয়াতে কামড়ানো হাত তারই, যে রাসূলের পথ ছেড়ে অন্য পথ ধরে। আর আয়াতটি পাঠকের কাছে প্রশ্ন রেখে যায়, সে নিজে কোন পথে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Teeth on His Own Hands",
          "bn": "নিজের হাতেই নিজের দাঁত"
        },
        "p": [
          {
            "en": "Ya'addu 'ala yadayhi: he bites on his hands, and the word for hands is dual, so it is both of them. Al-Qurtubi pauses first on the verb, giving its past form and noting that al-Kisa'i also reports that past with a fatha on the first dad, 'adadtu. Then he says what the act is: fi'l an-nadim al-hazin, the act of the grieving penitent, done because he obeyed his close friend. At-Tabari gives the same act two motives, nadam and asaf, regret and sorrow, over what he neglected in regard to Allah.",
            "bn": "ইয়াআদ্দু আলা ইয়াদাইহি: সে তার হাত কামড়ায়। হাতের শব্দটি দ্বিবচন, অর্থাৎ দুই হাতই। কুরতুবী প্রথমে ক্রিয়াটি নিয়ে একটু থামেন। তিনি এর অতীতকালের রূপ উল্লেখ করেন, আর জানান যে কিসাঈ সেই অতীত রূপটি প্রথম দাদে যবর দিয়েও বর্ণনা করেছেন: আদাদতু। তারপর তিনি বলেন কাজটা আসলে কী: ফি'লুন নাদিমিল হাযীন, অনুতপ্ত শোকার্ত মানুষের কাজ। বন্ধুর আনুগত্য করেছিল বলেই এ কামড়। তাবারী এ কাজের দুটি কারণ বলেন, নাদাম আর আসাফ, অনুশোচনা আর দুঃখ। আল্লাহর ব্যাপারে সে যা অবহেলা করেছিল, তারই জন্য।"
          },
          {
            "en": "At-Tabari's phrase, ma farrata fi janbi Allah, echoes the wording of 39:56, where a soul cries out in anguish over what it neglected in regard to Allah. Al-Baghawi uses the same words, and both add that the man ruined himself through disbelief by obeying the friend who barred him from his Lord's path. As-Sa'di stacks four words of grief into one line: ta'assufan, tahassuran, huznan, asafan, in grief and anguish, sadness and sorrow. Ibn Kathir has him bite his hands hasratan wa asafan, in anguish and sorrow.",
            "bn": "তাবারীর কথাটি, মা ফাররাতা ফী জানবিল্লাহ, ৩৯:৫৬ আয়াতের শব্দেরই প্রতিধ্বনি। সেখানে এক আত্মা হাহাকার করে বলে, হায়, আল্লাহর ব্যাপারে আমি কত অবহেলা করেছি! বাগাভীও একই শব্দ ব্যবহার করেন। দুজনেই যোগ করেন, যে বন্ধু তাকে রবের পথ থেকে আটকে রেখেছিল, তার আনুগত্য করে কুফরের মধ্য দিয়ে সে নিজেকে ধ্বংস করেছে। সা'দী এক লাইনে চারটি শোকের শব্দ সাজান: তাআসসুফান, তাহাসসুরান, হুযনান, আসাফান। আফসোস, হাহাকার, দুঃখ আর বেদনা। ইবন কাসীরের ভাষায় সে হাত কামড়ায় হাসরাতান ওয়া আসাফান, হাহাকার আর দুঃখে।"
          },
          {
            "en": "The same verb appears in 3:119, where those who say we believe when they meet the believers bite their fingertips at them in private, min al-ghayz, out of rage. There the bite is anger aimed at others. Here the commentators fetched read it as regret turned on oneself. Al-Baghawi also relays from 'Ata' a far more graphic picture of this biting. He gives no chain for it, and it is left aside here, since nothing in the verse needs it to be understood.",
            "bn": "একই ক্রিয়া এসেছে ৩:১১৯ আয়াতেও। সেখানে যারা মুমিনদের সামনে বলে আমরা ঈমান এনেছি, তারা একান্তে তাদের উপর নিজেদের আঙুলের মাথা কামড়ায়, মিনাল গাইয, অর্থাৎ ক্রোধে। সেখানে কামড় অন্যের প্রতি রাগ। আর এখানে তাফসীরকারেরা একে পড়েন নিজের প্রতি অনুশোচনা হিসেবে। বাগাভী আতা থেকে এ কামড়ের আরও ভয়াবহ এক ছবি বর্ণনা করেন। এর কোনো সনদ তিনি দেননি, তাই এখানে তা বাদ রাখা হলো। আয়াতটি বোঝার জন্য এর কোনো প্রয়োজনও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Regret That No Longer Helps",
          "bn": "যে আফসোস আর কাজে আসে না"
        },
        "p": [
          {
            "en": "Ibn Kathir names what makes this regret so heavy. On the Day of Resurrection, he writes, the man will regret at a point where regret will not benefit him, nadima haythu la yanfa'uhu an-nadam. The bite is real and the sorrow is real, but neither can now be turned into anything. To show that this holds for every wrongdoer, he sets beside the verse 33:66 to 33:68: on the Day their faces are turned about in the Fire, they will say, would that we had obeyed Allah and obeyed the Messenger.",
            "bn": "এ আফসোস কেন এত ভারী, ইবন কাসীর তা ধরিয়ে দেন। তিনি লেখেন, কিয়ামতের দিন লোকটি অনুতপ্ত হবে এমন সময়ে, যখন অনুশোচনা আর তার কোনো উপকারে আসবে না: নাদিমা হাইসু লা ইয়ানফাউহুন নাদাম। কামড়টা সত্যি, দুঃখটাও সত্যি, কিন্তু কোনোটাকেই তখন আর কোনো কাজে লাগানো যায় না। কথাটা যে প্রত্যেক জালিমের বেলায় খাটে, তা দেখাতে তিনি আয়াতটির পাশে রাখেন ৩৩:৬৬ থেকে ৩৩:৬৮। যেদিন আগুনে তাদের মুখ উলটপালট করা হবে, তারা বলবে, হায়, আমরা যদি আল্লাহর আনুগত্য করতাম, রাসূলের আনুগত্য করতাম!"
          },
          {
            "en": "The passage he cites goes on: our Lord, we obeyed our masters and our great ones, and they led us astray from the way; our Lord, give them double the punishment. The two passages share their words. Both open the wish with layta, would that; both look to the Messenger; and the way, as-sabil, that the man of 25:27 wishes he had taken is the way that 33:67 says the chiefs led them from. One is a man and his friend, the other a people and their leaders. Ibn Kathir cites it as a parallel, and nothing more is drawn from it here.",
            "bn": "তাঁর উদ্ধৃত অংশটি এগিয়ে চলে: হে আমাদের রব, আমরা আমাদের নেতা আর বড়দের কথা মেনেছিলাম, তারাই আমাদের পথ থেকে সরিয়ে দিয়েছে। হে আমাদের রব, তাদের দ্বিগুণ শাস্তি দিন। দুই জায়গার শব্দ একই সুতোয় বাঁধা। দুটোই আক্ষেপ শুরু করে লাইতা দিয়ে, অর্থাৎ হায় যদি। দুটোরই দৃষ্টি রাসূলের দিকে। আর ২৫:২৭ আয়াতে যে আস-সাবীল, যে পথ না ধরার আফসোস, ৩৩:৬৭ আয়াতে সেই পথ থেকেই নেতারা তাদের সরিয়ে নিয়েছিল। একদিকে এক লোক আর তার বন্ধু, অন্যদিকে এক জাতি আর তার নেতারা। ইবন কাসীর একে সমান্তরাল উদাহরণ হিসেবেই আনেন, এখানেও এর বেশি কিছু টানা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ya Laytani, Recited Two Ways",
          "bn": "ইয়া লাইতানী, দুই রকম পাঠ"
        },
        "p": [
          {
            "en": "The wish itself is ya laytani ittakhadhtu, oh, would that I had taken. Al-Baghawi records how it is recited: Abu 'Amr reads ya laytaniya, giving the ya' of laytani a fatha, and the others read it with that ya' silent. The difference sits on a single letter, the ya' that means me, and the words of the wish are the same in both. Right after the wish comes the verb ittakhadhtu, I had taken, and that verb carries the whole passage. Al-Baghawi records both recitations without preferring either.",
            "bn": "আক্ষেপের বাক্যটি হলো ইয়া লাইতানিত্তাখাযতু, হায়, যদি আমি ধরতাম। এর পাঠ নিয়ে বাগাভী জানান, আবু আমর পড়েন ইয়া লাইতানিয়া, লাইতানীর ইয়া অক্ষরে যবর দিয়ে। অন্যরা পড়েন সেই ইয়া অক্ষরটি সাকিন রেখে। পার্থক্য কেবল একটি অক্ষরে, যে ইয়া মানে আমি। আক্ষেপের শব্দগুলো দুই পাঠেই এক। আক্ষেপের ঠিক পরেই আসে ক্রিয়া ইত্তাখাযতু, আমি গ্রহণ করতাম। এই ক্রিয়াটিই গোটা অংশটাকে ধরে রাখে। বাগাভী দুটো পাঠই উল্লেখ করেন, কোনোটিকে অগ্রাধিকার দেন না।"
          },
          {
            "en": "The same verb returns twice in the verses after it. In 25:28 the man says, would that I had not taken so-and-so as a close friend: lam attakhidh. In 25:30 the Messenger says his people have taken this Qur'an as a thing abandoned: ittakhadhu. A way taken, a friend taken, a Book taken as abandoned. At-Tabari, al-Qurtubi and al-Baghawi each set fi ad-dunya, in the world, inside the wish: would that I had taken, in the world, a way with the Messenger. The wish is spoken on the Day, but it looks back to the only place where a way could be taken.",
            "bn": "পরের আয়াতগুলোতে একই ক্রিয়া আরও দুবার ফিরে আসে। ২৫:২৮ আয়াতে লোকটি বলে, হায়, অমুককে যদি অন্তরঙ্গ বন্ধু হিসেবে গ্রহণ না করতাম: লাম আত্তাখিয। ২৫:৩০ আয়াতে রাসূল বলেন, তাঁর জাতি এ কুরআনকে পরিত্যক্ত করে রেখেছিল: ইত্তাখাযূ। একটি পথ গ্রহণ, একজন বন্ধু গ্রহণ, আর একটি কিতাবকে পরিত্যক্ত বানিয়ে রাখা। তাবারী, কুরতুবী ও বাগাভী তিনজনই আক্ষেপের ভেতরে ফিদ দুনইয়া, অর্থাৎ দুনিয়ায়, কথাটি বসিয়ে দেন: হায়, দুনিয়ায় থাকতে যদি রাসূলের সঙ্গে একটা পথ ধরতাম! আক্ষেপ উচ্চারিত হয় সেই দিনে, কিন্তু তার দৃষ্টি পেছনে, সেই একমাত্র জায়গায়, যেখানে পথ ধরা যেত।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Way Would Lead",
          "bn": "পথটা কোথায় নিয়ে যেত"
        },
        "p": [
          {
            "en": "Sabil, a way: the commentators fill the word from different ends. At-Tabari calls it a road to rescue from Allah's punishment. Al-Qurtubi calls it a road to Paradise. Al-Muyassar spells the wish out: would that I had kept company with the Messenger of Allah, Muhammad ﷺ, and followed him in taking Islam as a road to Paradise. Al-Baghawi has: would that I had followed Muhammad ﷺ and taken with him a way to guidance. As-Sa'di defines the way by what it is made of: belief in him, affirming him and following him.",
            "bn": "সাবীল, অর্থাৎ পথ। তাফসীরকারেরা শব্দটির অর্থ ভরে তোলেন ভিন্ন ভিন্ন প্রান্ত থেকে। তাবারীর মতে এটি আল্লাহর শাস্তি থেকে মুক্তির পথ। কুরতুবীর মতে জান্নাতের পথ। মুয়াসসার আক্ষেপটা খুলে বলে এভাবে: হায়, যদি আল্লাহর রাসূল মুহাম্মাদ ﷺ-এর সঙ্গী হতাম, ইসলামকে জান্নাতের পথ হিসেবে গ্রহণ করে তাঁর অনুসরণ করতাম! বাগাভীর ভাষায়: হায়, যদি মুহাম্মাদ ﷺ-এর অনুসরণ করতাম, তাঁর সঙ্গে হিদায়াতের পথ ধরতাম! সা'দী পথটির সংজ্ঞা দেন তার উপাদান দিয়ে: তাঁর উপর ঈমান, তাঁকে সত্য বলে মেনে নেওয়া আর তাঁর অনুসরণ।"
          },
          {
            "en": "These are not rival readings. They describe one road from different points along it: its first steps in belief and following, its course in guidance, its end in rescue and the Garden. The small word ma'a, with, matters too. Al-Muyassar's kept company and al-Baghawi's taken with him both keep it: the wish is not for a road found alone, but for a road walked beside the Messenger. Ibn Kathir describes the other choice. The wrongdoer, he writes, parted from the Messenger's path and walked another road.",
            "bn": "এগুলো পরস্পরবিরোধী ব্যাখ্যা নয়। একই পথকে দেখা হয়েছে তার ভিন্ন ভিন্ন জায়গা থেকে। শুরুটা ঈমান আর অনুসরণে, চলার পথ হিদায়াত, আর শেষে শাস্তি থেকে মুক্তি ও জান্নাত। ছোট্ট শব্দ মাআ, অর্থাৎ সঙ্গে, সেটিরও ওজন আছে। মুয়াসসারের 'সঙ্গী হতাম' আর বাগাভীর 'তাঁর সঙ্গে পথ ধরতাম', দুটোই শব্দটাকে ধরে রাখে। আক্ষেপটা একা খুঁজে পাওয়া কোনো পথের জন্য নয়, রাসূলের পাশে হাঁটা পথের জন্য। উল্টো বাছাইটার ছবি দেন ইবন কাসীর। তাঁর ভাষায়, জালিম রাসূলের পথ ছেড়ে অন্য এক পথে হেঁটেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Taking the Road Today",
          "bn": "আজই পথে নামা"
        },
        "p": [
          {
            "en": "None of the tafsirs fetched for this verse attaches a graded hadith to it. The meal story comes without a chain, and the hadith on companionship are discussed with 25:29. What the verse offers instead needs no chain: a man who had the message within reach, who took another road, and who understands the cost only when it can no longer be paid. Al-Muyassar, reading the three verses together, closes them with a warning against keeping company with a bad companion, since such a one may become the cause of his companion entering the Fire.",
            "bn": "এ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে মান নির্ধারিত কোনো হাদীস যুক্ত করেনি। ভোজের কাহিনির কোনো সনদ নেই। আর সঙ্গ নিয়ে হাদীসগুলোর আলোচনা ২৫:২৯ আয়াতের সঙ্গে। আয়াতটি যা দেয়, তার জন্য কোনো সনদ লাগে না: একজন মানুষ, বার্তা যার নাগালেই ছিল, অথচ সে অন্য পথ ধরেছিল। আর দামটা সে বুঝল তখন, যখন তা শোধ করার কোনো উপায় আর নেই। তিনটি আয়াত একসঙ্গে পড়ে মুয়াসসার শেষে খারাপ সঙ্গ থেকে সাবধান করে, কেননা এমন সঙ্গী তার সঙ্গীর জাহান্নামে যাওয়ার কারণ হয়ে উঠতে পারে।"
          },
          {
            "en": "Heard today, the wish is still one that can be granted. The bite on that Day will change nothing; a step taken now changes the road. The step is often small: letting the Sunnah decide when it asks something of me, keeping company that leaves me nearer the Qur'an, starting the good I already know and keep postponing. Ibn Kathir's word was that regret on that Day will not benefit. Regret felt today still can, if it turns into a way taken with the Messenger ﷺ.",
            "bn": "আজ শুনলে এ আক্ষেপ এখনো এমন এক ইচ্ছা, যা পূরণ হতে পারে। সেদিনের কামড় কিছুই বদলাবে না, কিন্তু আজকের একটি পদক্ষেপ পথটাই বদলে দেয়। পদক্ষেপটা প্রায়ই ছোট। সুন্নাহ যখন কিছু চায়, সিদ্ধান্তটা তাকেই নিতে দেওয়া। এমন সঙ্গ রাখা, যা আমাকে কুরআনের কাছে নিয়ে আসে। যে ভালো কাজ ঠিক বলে জানি অথচ পিছিয়েই চলেছি, সেটা শুরু করে দেওয়া। ইবন কাসীরের কথা ছিল, সেদিনের অনুশোচনা কোনো উপকারে আসবে না। আজকের অনুশোচনা এখনো আসতে পারে, যদি তা রাসূল ﷺ-এর সঙ্গে পথ ধরায় রূপ নেয়।"
          }
        ]
      }
    ]
  },
  "25:29": {
    "sections": [
      {
        "h": {
          "en": "Where the Bitten Hands Lead",
          "bn": "হাত কামড়ানোর পরের কথা"
        },
        "p": [
          {
            "en": "Surah al-Furqan pauses here on a single scene from the Day of Judgment. In 25:27 the wrongdoer bites on his hands and says he wishes he had taken a way with the Messenger. In 25:28 he cries out in woe and wishes he had never taken so-and-so as a khalil, a close friend. This verse, 25:29, gives the reason behind both wishes. He says what the friend did to him, and then a final clause steps back to say something about Satan and man.",
            "bn": "সূরা আল-ফুরকান এখানে বিচার দিবসের একটিমাত্র দৃশ্যে থেমে দাঁড়ায়। ২৫:২৭ আয়াতে জালিম নিজের হাত কামড়ায় আর বলে, হায়, যদি রাসূলের সঙ্গে একটা পথ ধরতাম! ২৫:২৮ আয়াতে সে আফসোসে চিৎকার করে ওঠে: হায়, অমুককে যদি খলিল, মানে অন্তরঙ্গ বন্ধু বানিয়ে না নিতাম! দুটো আফসোসের কারণ খুলে বলে এই আয়াত, ২৫:২৯। বন্ধুটি তার সঙ্গে কী করেছে, সে তা বলে। তারপর শেষ বাক্যটি একটু সরে দাঁড়িয়ে শয়তান আর মানুষের সম্পর্ক নিয়ে একটা কথা বলে।"
          },
          {
            "en": "The three verses read as one confession. At-Tabari, on 25:27, glosses the wrongdoer as one who wronged himself by associating partners with his Lord, biting his hands in regret for ruining himself through obedience to the friend who barred him from his Lord's path. The Muyassar reads 25:27 to 25:29 together and closes them with a warning: these verses caution against keeping bad company, since a bad companion may be the cause of bringing his companion into the Fire.",
            "bn": "তিনটি আয়াত মিলে একটাই স্বীকারোক্তি। ২৫:২৭ আয়াতের ব্যাখ্যায় তাবারী বলেন, এ জালিম রবের সঙ্গে শরিক করে নিজের উপর জুলুম করেছে। যে বন্ধু তাকে রবের পথ থেকে আটকে রেখেছিল, তার আনুগত্য করে সে নিজেকে ধ্বংস করেছে। সেই আফসোসেই সে হাত কামড়ায়। মুয়াসসার ২৫:২৭ থেকে ২৫:২৯ একসঙ্গে পড়ে, আর শেষে একটা সতর্কবাণী জুড়ে দেয়: এ আয়াতগুলো খারাপ সঙ্গ থেকে সাবধান করে, কেননা খারাপ সঙ্গী তার সঙ্গীকে জাহান্নামে নিয়ে যাওয়ার কারণ হতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Led Astray by a Friend",
          "bn": "বন্ধুর হাতে বিপথে"
        },
        "p": [
          {
            "en": "The confession opens with la-qad adallani: he truly led me astray. At-Tabari explains it as the words of this man, regretful over what he did in the world, when he disobeyed his Lord in obedience to his friend: he led me astray from faith in the Qur'an after it came to me from Allah, and turned me away from it. Al-Qurtubi has the regretful man say that the friend he took in the world led him astray from the Qur'an and from believing in it.",
            "bn": "স্বীকারোক্তির শুরু লাকাদ আদাল্লানী দিয়ে: সে-ই তো আমাকে পথভ্রষ্ট করেছিল। তাবারীর ব্যাখ্যায় এ সেই অনুতপ্ত লোকের কথা, যে দুনিয়ায় বন্ধুর আনুগত্য করতে গিয়ে রবের নাফরমানি করেছিল। সে বলছে: আল্লাহর কাছ থেকে কুরআন আমার কাছে আসার পরও সে আমাকে তার উপর ঈমান আনা থেকে বিপথে নিয়েছিল, ফিরিয়ে রেখেছিল। কুরতুবীর ব্যাখ্যায় অনুতপ্ত লোকটি বলে, দুনিয়ায় যাকে আমি বন্ধু বানিয়েছিলাম, সে-ই আমাকে কুরআন থেকে আর কুরআনে বিশ্বাস থেকে দূরে সরিয়ে দিয়েছিল।"
          },
          {
            "en": "As-Sa'di names the method. The friend led him astray by making his misguidance look attractive to him, through deception and through taswil, the dressing up of a wrong path as sensible. Nothing in that description is force. The friend did not drag him; he decorated. That is why the wish of 25:28 is aimed so precisely. The man does not say he was overpowered. He says he chose the friendship, and the friendship did the rest.",
            "bn": "পথভ্রষ্ট করার কৌশলটা সা'দী স্পষ্ট করে বলেন। ধোঁকা আর তাসওয়ীলের মাধ্যমে বন্ধুটি তার গোমরাহিকে তার চোখে সুন্দর করে তুলেছিল। তাসওয়ীল মানে ভুল পথকে সাজিয়ে-গুছিয়ে যুক্তিসঙ্গত দেখানো। এ বর্ণনায় জোরজবরদস্তির কোনো কথা নেই। বন্ধু তাকে টেনে নেয়নি, সাজিয়ে দেখিয়েছে। এ কারণেই ২৫:২৮ আয়াতের আফসোস এত নির্দিষ্ট। লোকটি বলে না যে তাকে কেউ কাবু করে ফেলেছিল। সে বলে, বন্ধুত্বটা আমি নিজেই বেছে নিয়েছিলাম, বাকিটা সেই বন্ধুত্বই করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reminder Had Already Come",
          "bn": "উপদেশ তো এসেই গিয়েছিল"
        },
        "p": [
          {
            "en": "The commentators largely agree on what adh-dhikr, the reminder, means here. Ibn Kathir and the Muyassar say it is the Qur'an. At-Tabari says faith in the Qur'an, adding that the Qur'an is the dhikr. Al-Baghawi gives faith and the Qur'an together. Al-Qurtubi takes the Qur'an and belief in it as his main reading, and then reports a second view with the words it is said: the reminder here is the Messenger himself.",
            "bn": "আয-যিকর, অর্থাৎ উপদেশ, এখানে কী, এ নিয়ে তাফসীরকারেরা মোটামুটি একমত। ইবন কাসীর ও মুয়াসসার বলেন, এটি কুরআন। তাবারী বলেন কুরআনের উপর ঈমান, আর সোজাসুজি যোগ করেন যে কুরআনই সেই যিকর। বাগাভী ঈমান ও কুরআন দুটোকে একসঙ্গে ধরেন। কুরতুবীর মূল ব্যাখ্যা কুরআন ও তাতে বিশ্বাস। তারপর 'বলা হয়' শব্দে তিনি আরেকটি মত আনেন: এখানে উপদেশ মানে স্বয়ং রাসূল।"
          },
          {
            "en": "The next phrase, ba'da idh ja'ani, after it had come to me, is where the regret cuts deepest. Ibn Kathir reads it as after it had reached me. At-Tabari specifies that it came to him from Allah. Al-Baghawi says the reminder came with the Messenger, which ties this verse back to the wish of 25:27 to have taken a way with him. The man is not pleading ignorance. He is admitting that the message was in his hands and that he let a friend take it from him.",
            "bn": "পরের অংশ বা'দা ইয জাআনী, অর্থাৎ আমার কাছে আসার পর। আফসোসের সবচেয়ে গভীর খোঁচা এখানেই। ইবন কাসীর এর মানে করেন: আমার কাছে পৌঁছে যাওয়ার পর। তাবারী নির্দিষ্ট করে বলেন, তা এসেছিল আল্লাহর কাছ থেকে। বাগাভী বলেন, উপদেশ এসেছিল রাসূলের সঙ্গে। এতে আয়াতটি আবার জুড়ে যায় ২৫:২৭ আয়াতের সেই আফসোসের সঙ্গে, রাসূলের সঙ্গে পথ ধরার আফসোস। লোকটি না জানার অজুহাত দিচ্ছে না। সে মেনে নিচ্ছে, বার্তা তার হাতেই ছিল, আর সে এক বন্ধুকে তা কেড়ে নিতে দিয়েছে।"
          },
          {
            "en": "The very next verse, 25:30, turns to the Messenger, who tells his Lord that his people have taken this Qur'an as something abandoned. Side by side stand one man's admission that he was turned from the reminder after it reached him, and the Messenger's complaint about a people who left it. That verse has its own lesson; the reminder is simply the thread that runs through both.",
            "bn": "ঠিক পরের আয়াত, ২৫:৩০, জালিমের কথা থেকে চলে যায় রাসূলের কথায়। তিনি তাঁর রবকে বলেন, আমার জাতি এ কুরআনকে পরিত্যক্ত করে রেখেছিল। পাশাপাশি দুই কথা। একদিকে এক লোকের স্বীকারোক্তি, উপদেশ পৌঁছানোর পরও তাকে তা থেকে ফিরিয়ে রাখা হয়েছিল। অন্যদিকে রাসূলের অভিযোগ, এক জাতি তা ফেলে রেখেছিল। সে আয়াতের শিক্ষা আলাদা। দুটোকে একই সুতোয় বেঁধে রেখেছে উপদেশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Was So-and-So?",
          "bn": "কে সেই অমুক?"
        },
        "p": [
          {
            "en": "At-Tabari, on 25:28, records that the interpreters differed over whom the wrongdoer and so-and-so refer to. Some said the wrongdoer was 'Uqbah ibn Abi Mu'ayt, who turned back after accepting Islam to win the approval of Ubayy ibn Khalaf, and that so-and-so is Ubayy. He relays this from Ibn 'Abbas (RA) and from Miqsam. From ash-Sha'bi he relays instead that 'Uqbah's close friend was Umayyah ibn Khalaf, who told him his face was forbidden to him if he followed Muhammad.",
            "bn": "২৫:২৮ আয়াতের ব্যাখ্যায় তাবারী জানান, জালিম আর অমুক বলতে কাকে বোঝানো হয়েছে, তা নিয়ে তাফসীরকারদের মতভেদ আছে। কারও কারও মতে জালিম হলো উকবা ইবন আবী মুআইত। সে ইসলাম গ্রহণ করে উবাই ইবন খালাফের মন রাখতে আবার ফিরে গিয়েছিল। আর অমুক হলো উবাই। এ কথা তিনি বর্ণনা করেন ইবন আব্বাস (রাঃ) ও মিকসাম থেকে। শা'বী থেকে তিনি আনেন ভিন্ন নাম: উকবার অন্তরঙ্গ বন্ধু ছিল উমাইয়া ইবন খালাফ। সে উকবাকে বলেছিল, তুমি মুহাম্মাদের অনুসরণ করলে তোমার মুখ দেখা আমার জন্য হারাম।"
          },
          {
            "en": "The fullest story runs through a meal. In Mujahid's report in at-Tabari, and in al-Baghawi, 'Uqbah invited people to eat, spoke the testimony of faith in front of the Prophet ﷺ, was rebuked for it by his friend, and made his excuse. The versions differ over who the friend was, over the excuse, and over the insult to the Prophet ﷺ that some say the friend demanded; in Miqsam's report, Allah did not give 'Uqbah the power to carry it out. Another version in at-Tabari, from Ibn 'Abbas (RA), turns the story round: it was Ubayy who used to sit with the Prophet ﷺ, and 'Uqbah who rebuked him.",
            "bn": "সবচেয়ে বিস্তারিত কাহিনিটা এক দাওয়াতকে ঘিরে। তাবারীতে মুজাহিদের বর্ণনায় আর বাগাভীতে আছে: উকবা লোকজনকে খাওয়ার দাওয়াত দিল, নবী ﷺ-এর সামনে কালেমার সাক্ষ্য দিল, এজন্য বন্ধুর তিরস্কার শুনল, তারপর একটা অজুহাত দিল। বন্ধুটি কে, অজুহাতটা কী, আর কোনো কোনো বর্ণনায় নবী ﷺ-এর প্রতি যে অপমানজনক আচরণ সে দাবি করেছিল, তা নিয়ে বর্ণনাগুলো আলাদা। মিকসামের বর্ণনায় আছে, আল্লাহ উকবাকে তা করার ক্ষমতা দেননি। তাবারীতে ইবন আব্বাস (রাঃ) থেকে আরেকটি বর্ণনা কাহিনিটা উল্টে দেয়: নবী ﷺ-এর কাছে বসত উবাই, আর তাকে তিরস্কার করেছিল উকবা।"
          },
          {
            "en": "Mujahid also has a second view, which at-Tabari files under others said: so-and-so is Satan. Al-Qurtubi relays it from Mujahid and Abu Raja', with the wrongdoer taken as any wrongdoer at all, and notes that its holders point to what follows: and Satan is ever a deserter of man. Ibn Kathir leaves the identity open, writing that the friend may be Umayyah ibn Khalaf, his brother Ubayy, or someone else among those who call to misguidance.",
            "bn": "মুজাহিদের আরেকটি মতও আছে, তাবারী যেটিকে রেখেছেন 'অন্যরা বলেছেন' শিরোনামে: অমুক হলো শয়তান। কুরতুবী এ মত আনেন মুজাহিদ ও আবু রাজা থেকে। তাঁদের মতে জালিম বলতে যেকোনো জালিমকেই বোঝায়। কুরতুবী আরও জানান, এ মতের পক্ষের লোকেরা পরের অংশকে দলিল হিসেবে আনেন: আর শয়তান মানুষকে বরাবরই অসহায় ফেলে চলে যায়। ইবন কাসীর পরিচয়টা খোলা রাখেন। তাঁর মতে বন্ধুটি উমাইয়া ইবন খালাফ হতে পারে, তার ভাই উবাই হতে পারে, কিংবা গোমরাহির দিকে ডাকা অন্য কেউ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name Withheld on Purpose",
          "bn": "নামটা ইচ্ছা করেই নেই"
        },
        "p": [
          {
            "en": "Why does the verse say so-and-so and not a name? Al-Qurtubi answers twice. On 25:27 he says the two men were not named because that carries the benefit further, so that it is known this is the way of every wrongdoer who accepts another's lead in disobeying Allah. On 25:28 he adds that the friend was alluded to rather than named so that the threat would not be confined to him, but would reach everyone who does what the two of them did.",
            "bn": "আয়াতে নাম না বলে 'অমুক' বলা হলো কেন? কুরতুবী এর জবাব দেন দুই জায়গায়। ২৫:২৭ আয়াতে তিনি বলেন, দুজনের নাম না আসায় শিক্ষাটা আরও দূর পর্যন্ত পৌঁছায়। সবাই বুঝে নেয়, আল্লাহর নাফরমানিতে যে-ই অন্যের কথা মেনে নেয়, প্রত্যেক এমন জালিমের পরিণতি এটাই। ২৫:২৮ আয়াতে তিনি যোগ করেন, বন্ধুর নাম স্পষ্ট না বলে ইঙ্গিতে রাখা হয়েছে, যাতে এ হুমকি শুধু তার মধ্যেই আটকে না থাকে। ওই দুজনের মতো কাজ যে-ই করুক, হুমকি তার কাছেও পৌঁছায়।"
          },
          {
            "en": "The others say the same in their own terms. Ibn Kathir writes that whether the verse came down about 'Uqbah or another of the wretched, it is general for every wrongdoer. Al-Baghawi, on this verse, says its ruling is general for any two who love each other and come together on disobeying Allah. Ma'arif al-Qur'an says the verse was revealed on a particular occasion but its implication is universal, and reads the word fulan, so-and-so, as the sign of that.",
            "bn": "বাকিরাও নিজের ভাষায় একই কথা বলেন। ইবন কাসীর লেখেন, আয়াতটি উকবার ব্যাপারে নাজিল হোক বা অন্য কোনো হতভাগার ব্যাপারে, এর হুকুম প্রত্যেক জালিমের জন্য। বাগাভী এই আয়াতের ব্যাখ্যায় বলেন, আল্লাহর নাফরমানির উপর এক হওয়া যেকোনো দুই বন্ধুর ক্ষেত্রেই এ হুকুম খাটে। মাআরিফুল কুরআন বলে, আয়াতটি নাজিল হয়েছিল একটি নির্দিষ্ট উপলক্ষে, কিন্তু এর বার্তা সবার জন্য। আর ফুলান, মানে অমুক, শব্দটিকেই সে এর প্রমাণ হিসেবে দেখে।"
          },
          {
            "en": "So the occasion is where the verse begins, not where it ends. And this needs saying plainly: the verse describes what the text describes, one wrongdoer's regret on the Day of Judgment and the friend he blames for it. It licenses nothing against any living person or community. It gives no one the standing to point at someone today and assign him the place of this friend. Its question points inward, at the friendships each reader keeps.",
            "bn": "তাই উপলক্ষ হলো আয়াতের শুরু, সীমানা নয়। আর একটা কথা সোজাসুজি বলা দরকার। আয়াতটি কেবল ততটুকুই বর্ণনা করে যতটুকু এর পাঠে আছে: বিচার দিবসে এক জালিমের আফসোস, আর যে বন্ধুকে সে এর জন্য দায়ী করে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের কাউকে দেখিয়ে তাকে ওই বন্ধুর জায়গায় বসানোর অধিকারও কাউকে দেয় না। এর প্রশ্ন ভেতরের দিকে, প্রত্যেক পাঠক নিজে যেসব বন্ধুত্ব রাখেন সেদিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Voice Ends the Verse",
          "bn": "শেষ বাক্যটি কার মুখে"
        },
        "p": [
          {
            "en": "The final clause, wa kana ash-shaytanu lil-insani khadhula, raises a genuine question: is the wrongdoer still speaking, or has Allah taken up the word? At-Tabari and Ibn Kathir both introduce it with Allah says, which makes it Allah's comment on the scene. Al-Qurtubi reports that view with it is said: this is Allah's word and not the wrongdoer's, and on that reading the man's speech is complete at after it had come to me.",
            "bn": "শেষ বাক্য ওয়া কানাশ শায়তানু লিল ইনসানি খাযূলা নিয়ে একটা সত্যিকারের প্রশ্ন ওঠে। জালিম কি তখনো কথা বলছে, নাকি এবার আল্লাহ নিজে বলছেন? তাবারী ও ইবন কাসীর দুজনেই বাক্যটির আগে লেখেন 'আল্লাহ বলেন'। তাতে এটি হয়ে যায় দৃশ্যটির উপর আল্লাহর মন্তব্য। কুরতুবী এ মতটি আনেন 'বলা হয়' দিয়ে: এটি আল্লাহর কথা, জালিমের নয়। এ পাঠে লোকটির কথা শেষ হয়ে যায় 'আমার কাছে আসার পর' পর্যন্ত গিয়ে।"
          },
          {
            "en": "The other reading keeps the clause inside the lament. Al-Qurtubi's own gloss makes the regretful man the speaker of the first half and leaves the second unsettled; none of the commentators fetched here argues by name that the man speaks it. The English translation printed with this verse reads it so, closing the quotation after deserter. Either way the meaning stands: from the man, a truth learned too late; from Allah, a warning given in time.",
            "bn": "অন্য পাঠে বাক্যটি আফসোসের ভেতরেই থাকে। কুরতুবীর নিজের ব্যাখ্যায় আয়াতের প্রথম অংশের বক্তা অনুতপ্ত লোকটি, দ্বিতীয় অংশ নিয়ে তিনি কোনো ফয়সালা দেন না। এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই নাম ধরে বলে না যে শেষ বাক্যটিও লোকটির। আয়াতটির সঙ্গে যে ইংরেজি অনুবাদ দেওয়া আছে, তা এভাবেই পড়ে, উদ্ধৃতিচিহ্ন বন্ধ করে 'deserter' শব্দের পরে। যেভাবেই পড়া হোক, অর্থ টিকে থাকে। লোকটির মুখে এটি দেরিতে শেখা সত্য, আল্লাহর মুখে সময় থাকতে দেওয়া সতর্কবাণী।"
          }
        ]
      },
      {
        "h": {
          "en": "Khadhul, the One Who Withdraws",
          "bn": "খাযূল, যে হাত গুটিয়ে নেয়"
        },
        "p": [
          {
            "en": "Khadhul comes from khadhl, which al-Qurtubi defines as leaving off help: withdrawing support at the moment it is needed. He gives an example from this life. Iblis, he says, deserted the idolaters when he appeared to them in the form of Suraqah ibn Malik, and when he saw the angels he disowned them. The Qur'an tells that scene in 8:48, where Satan assures the army he is their protector, then turns on his heels and says he is free of them.",
            "bn": "খাযূল এসেছে খাযল থেকে। কুরতুবী এর সংজ্ঞা দেন: সাহায্য ছেড়ে দেওয়া, ঠিক যখন সাহায্য দরকার তখন হাত গুটিয়ে নেওয়া। এর একটা দৃষ্টান্তও তিনি দেন এই দুনিয়া থেকে। তাঁর বর্ণনায় ইবলিস সুরাকা ইবন মালিকের রূপ ধরে মুশরিকদের সামনে এসেছিল। তারপর ফেরেশতাদের দেখে সে তাদের ফেলে রেখে নিজেকে তাদের থেকে মুক্ত ঘোষণা করে। কুরআন ৮:৪৮ আয়াতে সেই দৃশ্যের কথা বলে। সেখানে শয়তান বাহিনীকে আশ্বাস দেয় যে সে তাদের রক্ষাকারী, তারপর পেছন ফিরে পালায় আর বলে, তোমাদের সঙ্গে আমার কোনো সম্পর্ক নেই।"
          },
          {
            "en": "At-Tabari says Satan hands man over to the affliction that comes down on him, neither rescuing nor saving him. Ibn Kathir says he forsakes him where the truth is concerned, turns him away from it, uses him in falsehood and calls him to it. As-Sa'di traces the whole arc: Satan makes falsehood look fair and truth look ugly, holds out hopes, then leaves and disowns him, as he will tell all his followers once judgment is done, in the words of 14:22.",
            "bn": "তাবারী বলেন, মানুষের উপর যে বিপদ নেমে আসে, শয়তান তাকে সেই বিপদের হাতেই তুলে দেয়। তাকে উদ্ধারও করে না, বাঁচায়ও না। ইবন কাসীর বলেন, সত্যের ব্যাপারে সে মানুষকে অসহায় ফেলে যায়, সত্য থেকে তাকে ফিরিয়ে দেয়, বাতিলের কাজে তাকে খাটায় আর বাতিলের দিকেই ডাকে। সা'দী পুরো ধারাটা দেখান। শয়তান বাতিলকে সুন্দর আর হককে কুৎসিত করে দেখায়, আশার পর আশা দেয়, তারপর তাকে ছেড়ে দিয়ে দায় অস্বীকার করে। বিচার শেষ হলে সে তার সব অনুসারীকে ১৪:২২ আয়াতের ভাষায় এ কথাই বলবে।"
          },
          {
            "en": "Al-Baghawi widens the word Satan itself. It is, he says, every insolent rebel among humans and jinn, and whoever bars people from the path of Allah is a satan. Al-Qurtubi says much the same: whoever turns others from Allah's path and is obeyed in disobeying Him is a satan to man, and a deserter when punishment and trial come down. On their reading the friend of 25:28 and the Satan of 25:29 are not separate lessons. They are a single pattern, seen twice.",
            "bn": "বাগাভী 'শয়তান' শব্দটিকেই আরও প্রশস্ত করেন। তাঁর মতে মানুষ ও জিনের মধ্যে প্রত্যেক উদ্ধত বিদ্রোহীই শয়তান। আল্লাহর পথ থেকে যে মানুষকে আটকায়, সে-ই শয়তান। কুরতুবীও প্রায় একই কথা বলেন। যে অন্যকে আল্লাহর পথ থেকে ফিরিয়ে রাখে আর আল্লাহর নাফরমানিতে যার কথা মানা হয়, সে মানুষের জন্য শয়তান। শাস্তি আর বিপদ নেমে এলে সে-ই ফেলে চলে যায়। তাঁদের এ ব্যাখ্যায় ২৫:২৮ আয়াতের বন্ধু আর ২৫:২৯ আয়াতের শয়তান আলাদা আলাদা শিক্ষা নয়। একই ছাঁচ, দুবার দেখা।"
          }
        ]
      },
      {
        "h": {
          "en": "Musk Carrier and Bellows Blower",
          "bn": "আতরওয়ালা আর হাপরওয়ালা"
        },
        "p": [
          {
            "en": "Al-Baghawi and al-Qurtubi set beside this verse a hadith on companionship. Sahih al-Bukhari 5534 has, from Abu Musa (RA), that the Prophet ﷺ said: \"The example of a good pious companion and an evil one is that of a person carrying musk and another blowing a pair of bellows. The one who is carrying musk will either give you some perfume as a present, or you will buy some from him, or you will get a good smell from him, but the one who is blowing a pair of bellows will either burn your clothes or you will get a bad smell from him.\"",
            "bn": "বাগাভী ও কুরতুবী এ আয়াতের পাশে সঙ্গ নিয়ে একটি হাদীস রাখেন। সহীহ বুখারী ৫৫৩৪-এ আবু মূসা (রাঃ) থেকে বর্ণিত, নবী ﷺ বলেছেন: \"সৎ সঙ্গী আর অসৎ সঙ্গীর দৃষ্টান্ত হলো মেশক বহনকারী আর হাপরে ফুঁ দেওয়া লোকের মতো। মেশক বহনকারী হয় তোমাকে কিছু আতর উপহার দেবে, নয়তো তুমি তার কাছ থেকে কিনবে, নয়তো অন্তত তার কাছ থেকে সুঘ্রাণ পাবে। আর হাপরে ফুঁ দেওয়া লোক হয় তোমার কাপড় পুড়িয়ে দেবে, নয়তো তুমি তার কাছ থেকে দুর্গন্ধ পাবে।\""
          },
          {
            "en": "Al-Baghawi also brings, with his own chain, a narration from Abu Hurayrah (RA) that Jami' at-Tirmidhi 2378 records: \"A man is upon the religion of his friend, so let one of you look at whom he befriends.\" At-Tirmidhi grades it hasan gharib, and Abu Dawud 4833 carries the same words. Neither hadith is a report about this verse. They are general teachings the commentators place beside it. None of the tafsirs fetched here attaches to 25:29 a graded hadith about the verse itself.",
            "bn": "বাগাভী নিজের সনদে আবু হুরায়রা (রাঃ) থেকে আরেকটি বর্ণনাও আনেন, যা জামি' আত-তিরমিযী ২৩৭৮-এ আছে। রাসূলুল্লাহ ﷺ বলেছেন: \"মানুষ তার বন্ধুর দীনের উপর থাকে। তাই তোমাদের প্রত্যেকে যেন দেখে নেয়, সে কাকে বন্ধু বানাচ্ছে।\" তিরমিযী একে হাসান গরীব বলেছেন। আবু দাউদ ৪৮৩৩-এও একই শব্দে বর্ণনাটি আছে। দুটো হাদীসের কোনোটিই এ আয়াত সম্পর্কে বর্ণনা নয়। এগুলো সাধারণ শিক্ষা, তাফসীরকারেরা আয়াতের পাশে রেখেছেন। এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই খোদ ২৫:২৯ আয়াত সম্পর্কে বর্ণিত এমন কোনো হাদীস আনেনি, যার মান উল্লেখ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Choosing While Choice Remains",
          "bn": "সুযোগ থাকতেই বেছে নেওয়া"
        },
        "p": [
          {
            "en": "As-Sa'di ends his comment on this verse with counsel rather than explanation. Let the servant look to himself while he still can, he writes, and make good what can be made good before that is no longer possible. Let him take as his ally the one whose friendship brings him happiness, and set himself against the one whose enmity does him good and whose friendship does him harm. That turns the verse from a scene into a choice.",
            "bn": "সা'দী এ আয়াতের ব্যাখ্যা শেষ করেন ব্যাখ্যা দিয়ে নয়, নসিহত দিয়ে। তিনি লেখেন, বান্দা যেন সুযোগ থাকতেই নিজের দিকে তাকায়। যা এখনো শুধরে নেওয়া যায়, তা যেন শুধরে নেয়, সে সুযোগ ফুরিয়ে যাওয়ার আগেই। যার বন্ধুত্বে তার কল্যাণ, তাকে যেন বন্ধু বানায়। আর যার শত্রুতা তার উপকারে আসে, যার বন্ধুত্ব তার ক্ষতি করে, তার সঙ্গে যেন দূরত্ব রাখে। এতে আয়াতটি একটা দৃশ্য থেকে হয়ে ওঠে বেছে নেওয়ার প্রশ্ন।"
          },
          {
            "en": "The wrongdoer of these verses had the reminder and he had a friend, and he chose the friend. The verse asks the reader to make that choice the other way while it is still a choice: to notice whose voice weighs more when the Qur'an asks for something, and to be, for others, the companion who carries musk. The day of bitten hands is described in such detail so that no one has to reach it.",
            "bn": "এ আয়াতগুলোর জালিমের কাছে উপদেশও ছিল, বন্ধুও ছিল। সে বেছে নিয়েছিল বন্ধুকে। আয়াতটি পাঠককে বলে, বেছে নেওয়ার সুযোগ থাকতেই উল্টোটা বেছে নিন। কুরআন যখন কিছু চায়, তখন কার কথার ওজন আপনার কাছে বেশি হয়ে ওঠে, তা খেয়াল করুন। আর অন্যের জন্য আপনি নিজে হয়ে উঠুন সেই মেশক বহনকারী সঙ্গী। হাত কামড়ানোর দিনটির এত খুঁটিনাটি বর্ণনা এসেছে এজন্যই, যাতে কাউকে সে দিন পর্যন্ত পৌঁছাতে না হয়।"
          }
        ]
      }
    ]
  },
  "25:31": {
    "sections": [
      {
        "h": {
          "en": "Spoken After a Complaint",
          "bn": "এক অভিযোগের পরের কথা"
        },
        "p": [
          {
            "en": "25:30 is short and heavy: and the Messenger said, my Lord, my people have taken this Qur'an as a thing abandoned. Ibn Kathir's abridged English, which treats 25:30 and 25:31 together, sets it among the idolaters who would not listen and who, when he recited, talked over it so as not to hear, citing 41:26. Al-Qurtubi records, under it has been said, a view that the Messenger speaks these words on the Day of Resurrection: they abandoned the Qur'an, abandoned me and called me a liar.",
            "bn": "২৫:৩০ আয়াতটি ছোট, কিন্তু ভারী: রসূল বললেন, হে আমার রব, আমার জাতি এই কুরআনকে পরিত্যক্ত বানিয়ে রেখেছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি ভাষ্য ২৫:৩০ ও ২৫:৩১ একসাথে আলোচনা করে। সেখানে প্রেক্ষাপট হিসেবে আসে সেই মুশরিকরা, যারা কুরআন শুনত না। তিনি তিলাওয়াত করলে তারা জোরে অন্য কথা বলত, যাতে কানে না আসে। এর পক্ষে তিনি ৪১:২৬ উদ্ধৃত করেন। কুরতুবী 'বলা হয়েছে' কথাটি দিয়ে একটি মত উল্লেখ করেন: রসূল এ কথা বলবেন কিয়ামতের দিন। অর্থাৎ তারা কুরআন ছেড়েছে, আমাকে ছেড়েছে, আমাকে মিথ্যাবাদী বলেছে।"
          },
          {
            "en": "Our verse comes straight after, and the commentators read it as the reply. Al-Qurtubi's first words are that Allah consoled him and comforted him with it. As-Sa'di says Allah spoke it to console His Messenger and to tell him that these people had predecessors who did as they did. The Muyassar ends its gloss by calling it a consolation for the Prophet ﷺ. The answer does not deny the loss. It places it in a longer history, then names the Lord who is enough.",
            "bn": "আমাদের আয়াতটি ঠিক তার পরেই, আর তাফসীরকারেরা একে সেই অভিযোগের জবাব হিসেবেই পড়েন। কুরতুবীর প্রথম কথাই হলো, আল্লাহ এর মাধ্যমে তাঁকে সান্ত্বনা দিলেন, তাঁর মন হালকা করলেন। সা'দী বলেন, আল্লাহ তাঁর রসূলকে প্রবোধ দিতে আর এ খবর জানাতে কথাটি বলেছেন যে এই লোকদের আগেও এমন লোক ছিল, যারা ঠিক এদের মতোই করেছে। মুয়াসসার তার ব্যাখ্যা শেষ করে এ কথা বলে যে এতে নবী ﷺ-এর জন্য সান্ত্বনা আছে। জবাব ক্ষতিটা অস্বীকার করে না। বরং তাকে এক দীর্ঘ ইতিহাসের ভেতরে বসিয়ে দেয়, তারপর সেই সত্তার নাম নেয় যিনি যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Singled Out Among Them",
          "bn": "শুধু আপনার বেলায় নয়"
        },
        "p": [
          {
            "en": "Wa kadhalika, and thus. At-Tabari spells out the comparison as Allah's address to His Prophet: as We made for you, Muhammad, enemies from among the idolaters of your people, so We made for everyone We sent as a prophet before you an enemy from among the idolaters of his people. Then comes a short clause: so you were not singled out for this among them. He adds that the people of interpretation said the same.",
            "bn": "ওয়া কাযালিকা, আর এভাবেই। তাবারী তুলনাটা খুলে বলেন আল্লাহর পক্ষ থেকে নবীকে সম্বোধন হিসেবে: হে মুহাম্মাদ, যেভাবে আমি তোমার জাতির মুশরিকদের মধ্য থেকে তোমার শত্রু বানিয়েছি, সেভাবেই তোমার আগে যাকেই নবী করে পাঠিয়েছি, তার জাতির মুশরিকদের মধ্য থেকে তার জন্যও শত্রু বানিয়েছি। তারপর ছোট্ট একটি বাক্য: কাজেই এ ব্যাপারে তাদের মধ্যে কেবল তোমাকেই আলাদা করা হয়নি। তিনি যোগ করেন, ব্যাখ্যাকারেরাও এমনটাই বলেছেন।"
          },
          {
            "en": "Ibn Kathir draws the line from the abandoning of the Qur'an itself. As it was for you among your people, those who abandoned the Qur'an, so it was among the past nations, because Allah made for every prophet an enemy from the criminals, who call people to their own misguidance and disbelief. The opposition he describes is more than private dislike. It is a counter-call, a rival invitation set up against the prophet's invitation.",
            "bn": "ইবন কাসীর রেখাটা টানেন কুরআন পরিত্যাগের ঘটনা থেকেই। তোমার জাতির মধ্যে যারা কুরআন ছেড়ে দিয়েছে, তাদের নিয়ে তোমার যা হয়েছে, আগের উম্মতগুলোতেও তা-ই হয়েছিল। কারণ আল্লাহ প্রত্যেক নবীর জন্য অপরাধীদের মধ্য থেকে শত্রু বানিয়েছেন, যারা মানুষকে নিজেদের গোমরাহি আর কুফরের দিকে ডাকে। তাঁর বর্ণনায় এই বিরোধিতা কেবল ব্যক্তিগত অপছন্দ নয়। এ এক পাল্টা দাওয়াত, নবীর দাওয়াতের বিপরীতে দাঁড় করানো আরেকটা ডাক।"
          },
          {
            "en": "At-Tabari supports his reading with a report from Ibn 'Abbas (RA), and its verb is worth noticing. Ibn 'Abbas says the verse prepares Muhammad ﷺ, readying him for the fact that Allah would make for him an enemy from the criminals, as He had made for those before him. On this reading the verse is preparation as well as comfort: what was still to come would be met as something every prophet had met.",
            "bn": "তাবারী তাঁর ব্যাখ্যার পক্ষে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন, আর তার ক্রিয়াপদটা খেয়াল করার মতো। ইবন আব্বাস বলেন, আয়াতটি মুহাম্মাদ ﷺ-কে আগে থেকে প্রস্তুত করছে। তাঁর মনকে তৈরি করছে এ কথার জন্য যে আল্লাহ তাঁর জন্যও অপরাধীদের মধ্য থেকে শত্রু বানাবেন, যেমন বানিয়েছিলেন তাঁর আগের নবীদের জন্য। এভাবে পড়লে আয়াতটি সান্ত্বনার পাশাপাশি প্রস্তুতিও। সামনে যা আসবে, তা আসবে এমন জিনিস হিসেবে, যার মুখোমুখি প্রত্যেক নবীই হয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Criminals Near at Hand",
          "bn": "কাছের মানুষই অপরাধী"
        },
        "p": [
          {
            "en": "The verse says min al-mujrimin, from among the criminals, and the commentators name them in the terms of the setting. Al-Baghawi says plainly that the criminals are the idolaters. At-Tabari and the Muyassar both speak of the idolaters, or the criminals, of each prophet's own people, so the enemy is someone near, not a stranger. As-Sa'di describes them by character: those not fit for good and not purified by it, who oppose the prophets, answer them back and dispute with them by falsehood.",
            "bn": "আয়াত বলছে মিনাল মুজরিমীন, অপরাধীদের মধ্য থেকে। তাফসীরকারেরা প্রেক্ষাপটের ভাষাতেই তাদের পরিচয় দেন। বাগাভী সোজা বলেন, অপরাধী মানে মুশরিকরা। তাবারী আর মুয়াসসার দুজনেই বলেন প্রত্যেক নবীর নিজের জাতির মুশরিক বা অপরাধীদের কথা। অর্থাৎ শত্রু কাছের মানুষ, দূরের অচেনা কেউ নয়। সা'দী তাদের চেনান স্বভাব দিয়ে: যারা কল্যাণের উপযুক্ত নয়, কল্যাণ পেয়েও যাদের পরিশুদ্ধি আসে না। তারা নবীদের বিরোধিতা করে, তাঁদের কথা ফিরিয়ে দেয়, আর বাতিল দিয়ে তাঁদের সঙ্গে তর্ক করে।"
          },
          {
            "en": "Al-Qurtubi names the Prophet's own enemy. As We made for you, Muhammad, an enemy from the idolaters of your people, he writes, and adds that this was Abu Jahl in the saying of Ibn 'Abbas (RA); at the end of his entry he repeats that Ibn 'Abbas named Abu Jahl as the enemy of the Prophet ﷺ. The other commentaries fetched for this verse name no one. They keep the verse's wide sense, an enmity that every prophet met, and leave the individual faces to the history books.",
            "bn": "কুরতুবী নবী ﷺ-এর নিজের শত্রুর নাম বলেন। তিনি লেখেন, হে মুহাম্মাদ, যেভাবে তোমার জাতির মুশরিকদের মধ্য থেকে তোমার জন্য শত্রু বানিয়েছি। তারপর যোগ করেন, ইবন আব্বাস (রাঃ)-এর কথা অনুযায়ী সে ছিল আবু জাহল। তাঁর আলোচনার শেষেও তিনি আবার উল্লেখ করেন যে ইবন আব্বাস আবু জাহলকেই নবী ﷺ-এর শত্রু বলেছেন। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, বাকিগুলো কারও নাম নেয় না। তারা আয়াতের বিস্তৃত অর্থটাই ধরে রাখে, অর্থাৎ এমন শত্রুতা যার মুখোমুখি প্রত্যেক নবী হয়েছেন। আলাদা আলাদা চেহারার কথা তারা ইতিহাসের হাতে ছেড়ে দেয়।"
          },
          {
            "en": "This needs saying plainly. The verse describes what the text describes: the opponents of the prophets, and in this setting the idolaters of the Prophet's own people who turned others away from the Qur'an. It licenses nothing against any living person or community. It gives no one today the standing to call a neighbour, a relative or a rival the criminal of this verse, or to treat whoever disagrees with him as an enemy appointed against the truth. The word belongs to the record of the prophets, not to anyone's quarrel.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি সেটুকুই বর্ণনা করে যা এর ভাষায় আছে: নবীদের বিরোধীরা, আর এই প্রেক্ষাপটে নবী ﷺ-এর নিজের জাতির সেই মুশরিকরা, যারা অন্যদের কুরআন থেকে ফিরিয়ে রাখত। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিবেশী, আত্মীয় বা প্রতিদ্বন্দ্বীকে এ আয়াতের অপরাধী বলে দাগিয়ে দেওয়ার অধিকার এটি কাউকে দেয় না। যে দ্বিমত করে, তাকে সত্যের বিরুদ্ধে নিযুক্ত শত্রু ভাবারও অধিকার দেয় না। শব্দটা নবীদের ইতিহাসের, কারও ব্যক্তিগত ঝগড়ার নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Patient as the Resolute Were",
          "bn": "দৃঢ়প্রতিজ্ঞদের মতো সবর"
        },
        "p": [
          {
            "en": "The comparison carries an instruction, and at-Tabari draws it out: so be patient with what reaches you from them, as the resolute among Our messengers were patient before you. Al-Baghawi relays from Muqatil the same counsel in a more personal voice: let it not weigh heavily on you, for the prophets before you met this from their peoples, so be patient with My command as they were patient, for I am your helper and your guide. The Muyassar says it briefly: be patient as they were patient.",
            "bn": "তুলনার ভেতরেই একটা নির্দেশ আছে, তাবারী সেটা বের করে আনেন: তাদের কাছ থেকে তোমার উপর যা আসে, তাতে সবর করো, যেমন তোমার আগে আমার রসূলদের মধ্যে উলুল আযম, অর্থাৎ দৃঢ়প্রতিজ্ঞরা সবর করেছিলেন। বাগাভী মুকাতিল থেকে একই উপদেশ আনেন আরও আপন সুরে: এটা যেন তোমার কাছে ভারী না ঠেকে। তোমার আগের নবীরাও নিজেদের জাতির কাছ থেকে এমনটাই পেয়েছেন। কাজেই আমার হুকুমের উপর সবর করো, যেমন তাঁরা করেছিলেন। আমিই তোমার সাহায্যকারী, আমিই পথপ্রদর্শক। মুয়াসসার কথাটা বলে অল্প কথায়: তাঁরা যেমন সবর করেছেন, তুমিও করো।"
          },
          {
            "en": "Ma'arif al-Qur'an puts the point in its own terms: if your adversaries do not accept the Qur'an, it is nothing new, for the messengers before had to contend with the same. The surah itself goes on to show it. A few verses later it turns to Musa (AS) and Harun (AS), sent to a people who denied, and then to the people of Nuh (AS), in 25:35 to 25:37. The verse states the rule, and the verses after it begin calling the witnesses.",
            "bn": "মাআরিফুল কুরআন কথাটা বলে নিজের ভাষায়: তোমার বিরোধীরা কুরআন না মানলে তা নতুন কিছু নয়। আগের রসূলদেরও একই জিনিসের মোকাবিলা করতে হয়েছে। সূরাটি নিজেই সামনে গিয়ে তা দেখায়। কয়েক আয়াত পরেই আসে মূসা (আঃ) ও হারূন (আঃ)-এর কথা, যাঁদের পাঠানো হয়েছিল মিথ্যারোপকারী এক জাতির কাছে। তারপর আসে নূহ (আঃ)-এর জাতি, ২৫:৩৫ থেকে ২৫:৩৭ আয়াতে। আমাদের আয়াত নিয়মটা জানিয়ে দেয়, আর পরের আয়াতগুলো একে একে সাক্ষী হাজির করতে শুরু করে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Resistance Makes Plain",
          "bn": "বাধা যা পরিষ্কার করে দেয়"
        },
        "p": [
          {
            "en": "Why would Allah make such enemies at all? As-Sa'di answers on this verse with some of the benefits of the arrangement. One is that truth rises above falsehood. Another is that the truth becomes plain and very clear, because falsehood's resistance to it only adds to its clarity, its exposition and the completeness of its proof. A third is that it becomes evident what Allah does with the people of truth, in honour, and with the people of falsehood, in punishment. The enmity is real, and it is made to serve the truth it attacks.",
            "bn": "আল্লাহ এমন শত্রু বানান কেন? এ আয়াতের আলোচনায় সা'দী এই ব্যবস্থার কিছু উপকারিতা দিয়ে উত্তর দেন। একটি হলো, হক বাতিলের উপরে ওঠে। আরেকটি হলো, হক স্পষ্ট হয়, খুব স্পষ্ট হয়। কারণ বাতিল যখন হকের বিরোধিতা করে, তাতে হকের স্বচ্ছতা বাড়ে, ব্যাখ্যা খোলে, দলিল পূর্ণ হয়। তৃতীয়টি হলো, স্পষ্ট হয়ে যায় আল্লাহ হকপন্থীদের কীভাবে সম্মান দেন আর বাতিলপন্থীদের কীভাবে শাস্তি দেন। শত্রুতাটা সত্যি। তবু তাকে কাজে লাগানো হয় সেই হকেরই সেবায়, যার উপর সে আঘাত করে।"
          },
          {
            "en": "From that he draws a word for the Prophet's heart: so do not grieve over them, and do not let your soul waste away in regrets for them. Ibn Kathir cites 6:112 and 6:113 beside this verse, where the same sentence of appointment names the enemies as devils of mankind and the jinn, and that verse has its own article. Here the point is narrower: the enmity has a wisdom behind it.",
            "bn": "এখান থেকে তিনি নবী ﷺ-এর মনের জন্য একটা কথা বের করেন: তাদের জন্য দুঃখ কোরো না, আফসোসে নিজেকে শেষ করে দিয়ো না। ইবন কাসীর এ আয়াতের পাশে ৬:১১২ ও ৬:১১৩ উদ্ধৃত করেন। সেখানেও শত্রু বানানোর একই বাক্য আছে, তবে শত্রুদের বলা হয়েছে মানুষ ও জিনের শয়তান। সে আয়াতের নিজস্ব আলোচনা আলাদা আছে। এখানে কথাটা আরও সরু: শত্রুতার পেছনে হিকমত আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Enough as Guide and Helper",
          "bn": "পথপ্রদর্শক ও সাহায্যকারী হিসেবে যথেষ্ট"
        },
        "p": [
          {
            "en": "Then the verse turns: wa kafa bi-rabbika hadiyan wa nasiran, and your Lord suffices as a guide and a helper. At-Tabari keeps the address on the Prophet ﷺ: your Lord is enough for you, Muhammad, as a guide who guides you to the truth and shows you what is right, and as a helper who helps you against your enemies. As-Sa'di widens what each word reaches. The guide guides you so that you attain what you seek, and what is good for your religion and your world.",
            "bn": "তারপর আয়াতের মোড় ঘোরে: ওয়া কাফা বিরব্বিকা হাদিয়ান ওয়া নাসীরা, পথপ্রদর্শক ও সাহায্যকারী হিসেবে তোমার রবই যথেষ্ট। তাবারী সম্বোধনটা নবী ﷺ-এর উপরেই রাখেন: হে মুহাম্মাদ, তোমার রবই তোমার জন্য যথেষ্ট। তিনি এমন পথপ্রদর্শক যিনি তোমাকে হকের দিকে নিয়ে যান, সঠিক পথ দেখিয়ে দেন। আর এমন সাহায্যকারী যিনি শত্রুর বিরুদ্ধে তোমাকে সাহায্য করেন। সা'দী প্রতিটি শব্দের পরিধি আরও বাড়ান। পথপ্রদর্শক তোমাকে পথ দেখান, ফলে তুমি যা চাও তা পাও, আর পাও দীন ও দুনিয়ার কল্যাণ।"
          },
          {
            "en": "On the second word as-Sa'di writes that the helper helps you against your enemies and turns away from you every harm, in religion and in worldly matters. His conclusion is a command in two parts: so be content with Him, and rely on Him. At-Tabari's conclusion is close in spirit but turned towards the mission: let your enemies among the idolaters not frighten you, for I am your helper against them, so be patient with My command and go on delivering My message to them.",
            "bn": "দ্বিতীয় শব্দটি নিয়ে সা'দী লেখেন, সাহায্যকারী শত্রুর বিরুদ্ধে তোমাকে সাহায্য করেন, আর দীন ও দুনিয়ার সব অপছন্দনীয় জিনিস তোমার থেকে সরিয়ে দেন। তাঁর উপসংহার দুই ভাগের এক হুকুম: কাজেই তাঁকেই যথেষ্ট মনে করো, আর তাঁর উপরই তাওয়াক্কুল করো। তাবারীর উপসংহার কাছাকাছি, তবে তার মুখ দাওয়াতের কাজের দিকে: মুশরিকদের মধ্যে তোমার শত্রুরা যেন তোমাকে ভয় পাইয়ে না দেয়। আমিই তাদের বিরুদ্ধে তোমার সাহায্যকারী। কাজেই আমার হুকুমের উপর সবর করো, আর তাদের কাছে আমার বার্তা পৌঁছে দিতে থাকো।"
          },
          {
            "en": "Al-Qurtubi adds a note of grammar. The two words hadiyan and nasiran stand in the accusative either as a state, hal, or as a specification, tamyiz: your Lord suffices in the role of guide and helper, or suffices as to guiding and helping. Either way his gloss ends on the same practical line: He guides you and helps you, so pay no heed to whoever shows you enmity. One Lord meets two needs. The one who is opposed must keep to the way, and must not be overpowered on it.",
            "bn": "কুরতুবী ব্যাকরণের একটা কথা যোগ করেন। হাদিয়ান আর নাসীরা শব্দ দুটি যবরযুক্ত, হয় হাল হিসেবে, নয়তো তাময়ীয হিসেবে। প্রথম মতে অর্থ, পথপ্রদর্শক ও সাহায্যকারীর ভূমিকায় তোমার রবই যথেষ্ট। দ্বিতীয় মতে অর্থ, পথ দেখানো আর সাহায্য করার ব্যাপারে তিনিই যথেষ্ট। যেভাবেই পড়া হোক, তাঁর ব্যাখ্যা শেষ হয় একই কাজের কথায়: তিনি তোমাকে পথ দেখান, তোমাকে সাহায্য করেন, কাজেই যে তোমার সাথে শত্রুতা করে তার পরোয়া কোরো না। একজন রব দুটি প্রয়োজন মেটান। যার বিরোধিতা হচ্ছে, তাকে পথে টিকে থাকতে হয়, আবার সেই পথে পরাজিতও হওয়া চলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "To Him, or to Every Follower",
          "bn": "শুধু নবীকে, নাকি প্রত্যেক অনুসারীকে"
        },
        "p": [
          {
            "en": "Here the commentaries differ in emphasis. At-Tabari, al-Baghawi through Muqatil, al-Qurtubi and as-Sa'di all read the closing words as said to the Prophet ﷺ: your Lord is your guide and your helper. Ibn Kathir reads them wider. Your Lord suffices, he writes, for whoever follows His Messenger, believes in His Book, affirms it and follows it, for Allah is his guide and his helper in this world and the Hereafter. Both readings sit in the words, and neither commentator argues against the other.",
            "bn": "এখানে তাফসীরগুলোর জোর পড়ে ভিন্ন জায়গায়। তাবারী, মুকাতিলের সূত্রে বাগাভী, কুরতুবী আর সা'দী সবাই শেষ বাক্যটি পড়েন নবী ﷺ-কে বলা কথা হিসেবে: তোমার রবই তোমার পথপ্রদর্শক, তোমার সাহায্যকারী। ইবন কাসীর পড়েন আরও বিস্তৃত করে। তিনি লেখেন, যে তাঁর রসূলের অনুসরণ করে, তাঁর কিতাবে ঈমান আনে, তাকে সত্য বলে মানে আর মেনে চলে, তার জন্য তোমার রবই যথেষ্ট। দুনিয়া ও আখিরাতে আল্লাহই তার পথপ্রদর্শক ও সাহায্যকারী। দুটি পাঠই আয়াতের শব্দে জায়গা পায়, আর কোনো তাফসীরকার অন্যজনের বিরুদ্ধে যুক্তি দেন না।"
          },
          {
            "en": "Ibn Kathir also explains why these two words were chosen. The idolaters, he says, used to block people from following the Qur'an, so that no one would be guided by it, and so that their own way would overcome the way of the Qur'an. Read beside that, guide answers the first aim: they worked to stop guidance, and the Lord Himself guides. Helper answers the second: they wanted their way to win, and the Lord Himself helps. The closing meets the opposition point for point.",
            "bn": "এই দুটি শব্দই কেন বেছে নেওয়া হলো, ইবন কাসীর তাও ব্যাখ্যা করেন। তিনি বলেন, মুশরিকরা মানুষকে কুরআনের অনুসরণ থেকে বাধা দিত, যাতে কেউ এর দ্বারা হিদায়াত না পায়, আর যাতে তাদের নিজেদের পথ কুরআনের পথকে হারিয়ে দেয়। এর পাশে রেখে পড়লে, পথপ্রদর্শক শব্দটি প্রথম উদ্দেশ্যের জবাব। তারা হিদায়াত আটকাতে চেয়েছিল, আর রব নিজেই হিদায়াত দেন। সাহায্যকারী শব্দটি দ্বিতীয় উদ্দেশ্যের জবাব। তারা নিজেদের পথের জয় চেয়েছিল, আর রব নিজেই সাহায্য করেন। শেষ বাক্যটি বিরোধিতার প্রতিটি দিকের মুখোমুখি দাঁড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Narrations Near the Verse",
          "bn": "আয়াতের আশেপাশের বর্ণনা"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a sound hadith to it. Al-Qurtubi and Ma'arif al-Qur'an, discussing the abandonment of 25:30, both relay from ath-Tha'labi a report traced to Anas (RA) about a person who learns the Qur'an and then neglects it. Neither of them gives it a grading, and its source is not one that could be checked for this article. It is therefore mentioned here and nothing is built on it.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই একে কোনো সহীহ হাদীসের সঙ্গে যুক্ত করে না। কুরতুবী আর মাআরিফুল কুরআন ২৫:৩০ আয়াতের পরিত্যাগ নিয়ে আলোচনায় সা'লাবী থেকে আনাস (রাঃ)-এর সূত্রে একটি বর্ণনা আনেন। বিষয় এমন একজন, যে কুরআন শিখে তারপর অবহেলা করে। দুজনের কেউই এর মান উল্লেখ করেন না, আর এর উৎস এই আলোচনার জন্য যাচাই করা যায়নি। তাই এখানে শুধু এর উল্লেখটুকু থাকল, এর উপর কিছু দাঁড় করানো হলো না।"
          },
          {
            "en": "In a general narration not attached to this verse, at-Tirmidhi reports from Mus'ab ibn Sa'd, from his father, that a man asked the Messenger of Allah ﷺ who is tried most severely. He said: The Prophets, then those nearest to them, then those nearest to them. A man is tried according to his religion; if he is firm in his religion, then his trials are more severe, and if he is frail in his religion, then he is tried according to the strength of his religion. The servant shall continue to be tried until he is left walking upon the earth without any sins. He grades it hasan sahih.",
            "bn": "এ আয়াতের সঙ্গে যুক্ত নয় এমন একটি সাধারণ বর্ণনায় তিরমিযী মুসআব ইবন সা'দ থেকে, তিনি তাঁর পিতা থেকে বর্ণনা করেন যে এক ব্যক্তি আল্লাহর রসূল ﷺ-কে জিজ্ঞেস করল, মানুষের মধ্যে সবচেয়ে কঠিন পরীক্ষা কাদের হয়? তিনি বললেন: নবীদের, তারপর যারা তাঁদের নিকটবর্তী, তারপর যারা তাদের নিকটবর্তী। মানুষকে পরীক্ষা করা হয় তার দীন অনুযায়ী। তার দীন মজবুত হলে পরীক্ষাও কঠিন হয়, আর দীনে দুর্বলতা থাকলে দীনের সেই মাপ অনুযায়ী পরীক্ষা হয়। বান্দার উপর পরীক্ষা চলতেই থাকে, শেষে তাকে এমন অবস্থায় ছেড়ে দেয় যে সে পৃথিবীর উপর হেঁটে বেড়ায়, তার উপর কোনো গুনাহ থাকে না। তিরমিযী একে হাসান সহীহ বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Eyes Moved Off the Enemy",
          "bn": "শত্রু থেকে চোখ সরিয়ে"
        },
        "p": [
          {
            "en": "Look at the shape of the verse. Its first half is about the enemy, and its second half does not mention him again. It ends on your Lord, a guide and a helper. Someone opposed can spend all his attention on the opponent. The verse moves the eye elsewhere. At-Tabari's gloss ends not on the enemy's defeat but on the work: be patient with My command, and go on delivering My message.",
            "bn": "আয়াতের গড়নটা লক্ষ করুন। প্রথম অর্ধেক শত্রুকে নিয়ে, আর দ্বিতীয় অর্ধেকে তার নাম আর আসেই না। আয়াত শেষ হয় আপনার রবের কথায়, যিনি পথপ্রদর্শক ও সাহায্যকারী। যার বিরোধিতা হচ্ছে, সে চাইলে পুরো মনোযোগ বিরোধীর পেছনেই খরচ করতে পারে। আয়াত চোখটা অন্যদিকে ঘুরিয়ে দেয়। তাবারীর ব্যাখ্যাও শত্রুর পরাজয়ে শেষ হয় না, শেষ হয় কাজের কথায়: আমার হুকুমের উপর সবর করো, আর আমার বার্তা পৌঁছে দিতে থাকো।"
          },
          {
            "en": "As-Sa'di's closing words, be content with Him and rely on Him, turn that into practice: ask for guidance when the way is unclear, ask for help when the weight is too much, and keep doing the work while the asking goes on. The verse also guards the heart from the other side. It names the prophets' enemies, not ours, and it invites no one to go hunting for enemies. Whoever reads it should look first at his own patience, and only last, if at all, at another's hostility.",
            "bn": "সা'দীর শেষ কথা, তাঁকেই যথেষ্ট মনে করো আর তাঁর উপর তাওয়াক্কুল করো, এটাকেই আমলে নিয়ে আসে। পথ অস্পষ্ট লাগলে হিদায়াত চান। বোঝা বেশি ভারী লাগলে সাহায্য চান। আর চাইতে চাইতেই কাজটা চালিয়ে যান। আয়াতটি অন্য দিক থেকেও মনকে পাহারা দেয়। এখানে নাম এসেছে নবীদের শত্রুদের, আমাদের শত্রুদের নয়। শত্রু খুঁজে বেড়ানোর দাওয়াত এ আয়াত কাউকে দেয় না। যে এটা পড়বে, সে আগে দেখুক নিজের সবর কতটুকু। অন্যের শত্রুতার দিকে তাকানো থাকুক সবার শেষে, যদি আদৌ তাকাতে হয়।"
          }
        ]
      }
    ]
  },
  "25:33": {
    "sections": [
      {
        "h": {
          "en": "The Reply Held in Reserve",
          "bn": "সময়মতো জবাবের জন্য রাখা"
        },
        "p": [
          {
            "en": "Wa-la ya'tunaka bi-mathalin illa ji'naka bil-haqqi wa-ahsana tafsira: and they do not come to you with a mathal except that We bring you the truth and the best explanation. The verse completes a reply that begins in 25:32. There the disbelievers asked why the Qur'an was not sent down to him all at once, and the answer was that it came this way so that Allah might make the Prophet's heart ﷺ firm. As-Sa'di opens his comment on this verse with wa-li-hadha, 'and for this reason', binding the two into one argument.",
            "bn": "ওয়ালা ইয়াতূনাকা বিমাসালিন ইল্লা জি'নাকা বিলহাক্কি ওয়া আহসানা তাফসীরা: তারা তোমার কাছে যে মাসালই নিয়ে আসুক, আমি তোমার কাছে নিয়ে আসি সত্য আর সবচেয়ে সুন্দর ব্যাখ্যা। ২৫:৩২ আয়াতে যে জবাব শুরু হয়েছিল, এ আয়াতে তা পূর্ণ হয়। সেখানে কাফিররা প্রশ্ন তুলেছিল, পুরো কুরআন তাঁর উপর একবারে নাযিল হলো না কেন। জবাব ছিল, এভাবে নাযিল হয়েছে যাতে আল্লাহ নবী ﷺ-এর হৃদয়কে মজবুত রাখেন। সা'দী এ আয়াতের ব্যাখ্যা শুরু করেন ওয়া লিহাযা দিয়ে, মানে 'আর এ কারণেই'। তাঁর কাছে দুই আয়াত একই যুক্তির দুই অংশ।"
          },
          {
            "en": "Al-Qurtubi gives the link in Allah's voice. Had We sent the Qur'an down to you all at once, and then they questioned you, you would have had nothing to answer with; instead We hold it back for you, and when they ask, you answer. Ma'arif al-Qur'an reads the verse the same way: it supports the wisdom of gradual revelation, and it promises Allah's support whenever the disbelievers pressed awkward questions on him. On this reading, the spacing of the revelation was itself part of the reply.",
            "bn": "কুরতুবী এই যোগসূত্রটা বলেন আল্লাহর জবানিতে। পুরো কুরআন যদি তোমার উপর একবারে নাযিল করতাম, তারপর তারা তোমাকে প্রশ্ন করত, তখন জবাব দেওয়ার মতো কিছুই তোমার হাতে থাকত না। বরং আমি তা তোমার জন্য রেখে দিই, তারা প্রশ্ন করলে তুমি জবাব দাও। মাআরিফুল কুরআনও আয়াতটি এভাবেই পড়ে। ধাপে ধাপে নাযিলের হিকমতকে এ আয়াত আরও মজবুত করে। আর কাফিররা যখনই কঠিন ও বিব্রতকর প্রশ্ন নিয়ে আসত, তখন আল্লাহর সাহায্যের প্রতিশ্রুতি দেয়। এ পাঠে নাযিলের মাঝের বিরতিগুলোও জবাবেরই অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mathal Struck to Undo",
          "bn": "যে মাসাল তারা নিয়ে আসত"
        },
        "p": [
          {
            "en": "The word at the centre is mathal, a likeness or a parable. At-Tabari keeps that sense: these idolaters do not come to you, O Muhammad, with a mathal that they strike. Al-Baghawi says what the striking was for: a mathal they strike to void your mission. Then he pairs the verse's two key terms. What they bring forward of doubts, he says, is called a mathal, and what repels those doubts is called the truth. The opening noun names the attack, and the reply names what turns it back.",
            "bn": "আয়াতের কেন্দ্রে আছে মাসাল শব্দটি, সাধারণ অর্থে উপমা বা দৃষ্টান্ত। তাবারী এই অর্থই ধরে রাখেন: হে মুহাম্মাদ, এই মুশরিকরা তোমার কাছে যে মাসাল বানিয়ে আনে। বাগাভী বলে দেন, এই মাসাল বানানোর উদ্দেশ্য ছিল তোমার দাওয়াতকে বাতিল প্রমাণ করা। তারপর তিনি আয়াতের দুটি মূল শব্দকে জোড়া বাঁধেন। তারা যে সংশয় হাজির করে, তার নাম মাসাল। আর যা দিয়ে সেই সংশয় ঠেকানো হয়, তার নাম হক। শুরুর শব্দটি আক্রমণের নাম, আর জবাবের শব্দটি তার নাম, যা সেই আক্রমণ ফিরিয়ে দেয়।"
          },
          {
            "en": "Ibn Kathir and al-Muyassar gloss the word by what it does rather than by its form. For Ibn Kathir, a mathal here is a hujja and a shubha, an argument and a doubt, and he widens it to any word they say to oppose the truth. Al-Muyassar puts it as an argument or a doubt that the idolaters bring to the Messenger. As-Sa'di names the aim: a mathal with which they oppose the truth and push back against your message. Across these readings, a mathal is whatever is set up against the message.",
            "bn": "ইবন কাসীর আর মুয়াসসার শব্দটির ব্যাখ্যা দেন তার চেহারা দিয়ে নয়, তার কাজ দিয়ে। ইবন কাসীরের কাছে এখানে মাসাল মানে হুজ্জাত ও শুবহা, যুক্তি আর সংশয়। তিনি পরিধি আরও বাড়িয়ে বলেন, সত্যের মোকাবিলায় তারা যে কথাই বলে, সবই এর মধ্যে পড়ে। মুয়াসসার বলে, মুশরিকরা রসূলের কাছে যে যুক্তি বা সংশয় নিয়ে আসে। সা'দী উদ্দেশ্যটা স্পষ্ট করেন: এমন মাসাল, যা দিয়ে তারা সত্যের বিরোধিতা করে আর তোমার রিসালাতকে ঠেলে সরাতে চায়। সব মিলিয়ে, বার্তার বিরুদ্ধে যা-ই দাঁড় করানো হয়, তা-ই মাসাল।"
          },
          {
            "en": "Ibn Kathir also relays an explanation from Ibn 'Abbas (RA), through Sa'id ibn Jubayr. The mathal, in that report, is whatever they look for in order to find fault with the Qur'an and with the Messenger. And illa ji'naka bil-haqq means: except that Jibril came down from Allah with their answer. The report ties the reply to revelation itself. The answer to their fault-finding came down with the angel, and that is what links this verse back to the question of stages in 25:32.",
            "bn": "ইবন কাসীর সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস (রাঃ)-এর ব্যাখ্যাও উদ্ধৃত করেন। সেই বর্ণনায় মাসাল মানে কুরআন আর রসূলের দোষ ধরতে তারা যা কিছু খুঁজে বেড়ায়। আর ইল্লা জি'নাকা বিলহাক্ক মানে: জিবরীল আল্লাহর কাছ থেকে তাদের জবাব নিয়ে নেমে আসেন। বর্ণনাটি জবাবকে বেঁধে দেয় ওহীর সঙ্গেই। দোষ খোঁজার জবাব এসেছে ফেরেশতার হাত ধরে। এ কারণেই আয়াতটি ফিরে যায় ২৫:৩২ আয়াতের সেই প্রশ্নে, কুরআন কেন ধাপে ধাপে এল।"
          }
        ]
      },
      {
        "h": {
          "en": "Truth That Undoes the Doubt",
          "bn": "সংশয় ভাঙে যে সত্য"
        },
        "p": [
          {
            "en": "Illa ji'naka bil-haqq: except that We bring you the truth. The verse sets two comings side by side. They come to the Prophet ﷺ with their mathal, and Allah comes to him with the truth. At-Tabari reads the truth as that by which We void what they brought. Ibn Jurayj, in a report at-Tabari gives, names it outright: the Book, with which you turn back the likenesses they came with. Al-Baghawi agrees, glossing it as that with which you rebut what they brought and void it.",
            "bn": "ইল্লা জি'নাকা বিলহাক্ক: তবে আমি তোমার কাছে নিয়ে আসি সত্য। আয়াতটি দুই রকম আগমনকে পাশাপাশি রাখে। তারা নবী ﷺ-এর কাছে আসে তাদের মাসাল নিয়ে, আর আল্লাহ তাঁর কাছে আনেন সত্য। তাবারীর ব্যাখ্যায় এই সত্য হলো তা-ই, যা দিয়ে আমি তাদের আনা কথা বাতিল করে দিই। তাবারী ইবন জুরাইজের যে বর্ণনা আনেন, তাতে সরাসরি নাম বলা আছে: কিতাব, যা দিয়ে তুমি তাদের আনা উপমাগুলো ফিরিয়ে দাও। বাগাভীও একমত। তাঁর ব্যাখ্যায় এ সেই জিনিস, যা দিয়ে তুমি তাদের আনা কথা খণ্ডন করো, বাতিল করো।"
          },
          {
            "en": "Ibn Kathir adds a qualifier worth noticing. The answer, he says, is what is the truth fi nafs al-amr, in the reality of the matter, and it is plainer, clearer and more eloquent than their talk. Al-Muyassar keeps it brief: Allah brings the true answer and the best explanation of it. Each gloss puts its stress first on whether the reply is true, and only then on how well it is put. Clarity, on their reading, serves the truth; it does not replace it.",
            "bn": "এখানে ইবন কাসীরের একটা সংযোজন খেয়াল করার মতো। তিনি বলেন, জবাব হলো তা-ই, যা ফী নাফসিল আমর, মানে বাস্তবেই সত্য। আর তা তাদের কথার চেয়ে বেশি স্পষ্ট, বেশি পরিষ্কার, বেশি প্রাঞ্জল। মুয়াসসার সংক্ষেপে বলে: আল্লাহ আনেন সত্য জবাব আর তার সবচেয়ে সুন্দর ব্যাখ্যা। প্রতিটি ব্যাখ্যায় প্রথম প্রশ্ন হলো, জবাবটা সত্য কি না। কত সুন্দর করে বলা হলো, সে প্রশ্ন আসে তার পরে। তাঁদের পাঠে স্পষ্টতা সত্যের সেবা করে, সত্যের জায়গা দখল করে না।"
          },
          {
            "en": "Al-Qurtubi records two further views, each under qila, 'it was said', without a name. In the first, the idolaters drew on the People of the Book, whose material, the view says, had become mixed through alteration; so what the Prophet ﷺ brought was better in explanation than what they had, because pure truth is better than truth mixed with falsehood. He cites 2:42, do not mix the truth with falsehood. The second illustrates a mathal with an argument about the birth of 'Isa (AS), answered by the creation of Adam (AS); he gives it only as an example.",
            "bn": "কুরতুবী আরও দুটি মত উল্লেখ করেন। দুটিই 'কীলা', মানে 'বলা হয়েছে', কারও নাম ছাড়া। প্রথম মতে মুশরিকরা আহলে কিতাবের কাছ থেকে কথা ধার করত। এই মত বলে, সেসব কথায় বিকৃতি ঢুকে সত্য আর মিথ্যা মিশে গিয়েছিল। তাই নবী ﷺ যা আনলেন, তা ব্যাখ্যায় তাদের কাছে থাকা কথার চেয়ে উত্তম, কারণ খাঁটি সত্য মিথ্যা-মেশানো সত্যের চেয়ে উত্তম। এর সমর্থনে তিনি ২:৪২ আয়াত আনেন: সত্যকে মিথ্যার সঙ্গে মিশিয়ো না। দ্বিতীয় মত মাসালের উদাহরণ দেয় ঈসা (আঃ)-এর জন্ম নিয়ে এক যুক্তি দিয়ে, যার জবাব আদম (আঃ)-এর সৃষ্টিতে। তিনি এটি শুধু উদাহরণ হিসেবেই আনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Uncovering What Was Covered",
          "bn": "ঢাকা জিনিসের পর্দা খোলা"
        },
        "p": [
          {
            "en": "Wa-ahsana tafsira: and the best explanation. The early glosses at-Tabari gathers turn on two words. Ibn 'Abbas (RA), in a report at-Tabari carries from Muhammad ibn Sa'd through his family, said: better in tafsil, in detail. Ad-Dahhak said the same: tafsil. Mujahid, through Ibn Jurayj, said: bayan, clear statement. At-Tabari folds both into his own reading, better than the mathal they brought in bayan and in tafsil, and adds that the people of interpretation said much the same.",
            "bn": "ওয়া আহসানা তাফসীরা: আর সবচেয়ে সুন্দর ব্যাখ্যা। তাবারী যে প্রাচীন ব্যাখ্যাগুলো জড়ো করেন, সেগুলো দুটি শব্দকে ঘিরে ঘোরে। মুহাম্মাদ ইবন সা'দের পারিবারিক সূত্রে তাবারী ইবন আব্বাস (রাঃ)-এর বক্তব্য আনেন: বিস্তারিত বর্ণনায় উত্তম, মানে তাফসীল। দাহহাকও একই কথা বলেন: তাফসীল। ইবন জুরাইজের সূত্রে মুজাহিদ বলেন: বায়ান, মানে স্পষ্ট বর্ণনা। তাবারী দুটোকেই নিজের ব্যাখ্যায় মিলিয়ে নেন: তাদের আনা মাসালের চেয়ে বায়ান আর তাফসীল, দুদিকেই উত্তম। তিনি আরও বলেন, তাফসীরবিদরাও মোটামুটি এ কথাই বলেছেন।"
          },
          {
            "en": "Al-Qurtubi notices something left unsaid. The meaning, he writes, is better than their mathal in detail, and 'than their mathal' was dropped because the hearer already knows it. Al-Baghawi turns to the word itself. Tafsir, he says, is on the pattern taf'il, from al-fasr, which is kashf ma qad ghuttiya, the uncovering of what has been covered. Read with that root in mind, the phrase pictures a reply that lifts a cover off the matter rather than laying another one over it.",
            "bn": "কুরতুবী এমন একটা জিনিস ধরিয়ে দেন, যা আয়াতে উচ্চারিত হয়নি। তাঁর মতে অর্থ হলো, তাদের মাসালের চেয়ে বিস্তারিত বর্ণনায় উত্তম। 'তাদের মাসালের চেয়ে' অংশটা বাদ পড়েছে, কারণ শ্রোতা তা আগে থেকেই জানে। বাগাভী নজর দেন শব্দটির গড়নে। তিনি বলেন, তাফসীর শব্দটি তাফ'ঈল ওজনে, এসেছে আল-ফাসর থেকে, যার মানে কাশফু মা কাদ গুত্তিয়া: যা ঢাকা পড়েছিল তা খুলে দেখানো। এই মূল মাথায় রেখে পড়লে বাক্যাংশটি এমন জবাবের ছবি আঁকে, যা বিষয়ের উপর থেকে পর্দা সরায়, নতুন পর্দা চাপায় না।"
          },
          {
            "en": "As-Sa'di reads the phrase as a description of the Qur'an as a whole. Allah sent down a Qur'an, he says, that gathers the truth in its meanings and full clarity in its words. Its meanings are all truth and honesty, with no falsehood or doubt mixed into them in any way; its words, and the bounds it sets for things, are the clearest wording and the best explanation. Where at-Tabari, Ibn Kathir and al-Qurtubi measure the reply against the objectors' words, as-Sa'di's stress falls on the Book's own clarity.",
            "bn": "সা'দী বাক্যাংশটিকে পড়েন গোটা কুরআনের পরিচয় হিসেবে। তিনি বলেন, আল্লাহ এমন কুরআন নাযিল করেছেন, যার অর্থে সত্যের সমাবেশ আর শব্দে পূর্ণ স্পষ্টতা। এর সব অর্থই হক ও সত্য, কোনোভাবেই তাতে বাতিল বা সংশয়ের মিশেল নেই। এর শব্দ, আর বিভিন্ন বিষয়ের যে সীমারেখা এটি টানে, তা সবচেয়ে স্পষ্ট শব্দ আর সবচেয়ে সুন্দর ব্যাখ্যা। তাবারী, ইবন কাসীর ও কুরতুবী জবাবকে মাপেন আপত্তিকারীদের কথার পাশে রেখে। সা'দীর জোর পড়ে কিতাবের নিজস্ব স্পষ্টতার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Question Answered, a Sign",
          "bn": "প্রতিটি প্রশ্নের জবাবই নিদর্শন"
        },
        "p": [
          {
            "en": "Al-Qurtubi then quotes an-Nahhas, who saw a proof in the pattern itself. That was among the signs of prophethood, an-Nahhas says, because they asked about nothing without being answered, and that could only come from a prophet. So it was a firming of his heart and of their hearts, and the verse, the passage adds, points to it. On that reading, 25:32 and 25:33 explain each other: the firming of the heart named in the first is carried out through the answers promised in the second.",
            "bn": "এরপর কুরতুবী নাহহাসের বক্তব্য আনেন, যিনি এই ধারার ভেতরেই প্রমাণ দেখেছিলেন। নাহহাস বলেন, এটি নবুওয়াতের আলামতগুলোর একটি। কারণ তারা যা-ই জিজ্ঞেস করত, তার জবাব পেত, আর এমনটা নবী ছাড়া আর কারও পক্ষে সম্ভব নয়। এভাবে তা তাঁর হৃদয়কে মজবুত করেছে, তাদের হৃদয়কেও। এ অংশ আরও বলে, এ আয়াতই সেদিকে ইঙ্গিত করে। এ পাঠে ২৫:৩২ ও ২৫:৩৩ একে অপরকে ব্যাখ্যা করে। প্রথম আয়াতে যে হৃদয় মজবুত করার কথা, দ্বিতীয় আয়াতে প্রতিশ্রুত জবাবগুলোর ভেতর দিয়েই তা ঘটে।"
          },
          {
            "en": "The passage in al-Qurtubi goes on to further reasons for the stages. Sent down all at once with all its obligations, it would have weighed heavily on them; Allah knew the good lay in sending it in parts, so that they would be alerted by it time after time, and a single descent would have removed that repeated alerting. It also holds abrogating and abrogated rulings: they would practise a thing until a time Allah had fixed, and then the abrogation would come down. It could not, the passage says, come down at once saying do this and do not.",
            "bn": "কুরতুবীর এ অংশে ধাপে ধাপে নাযিলের আরও কারণ আসে। সব ফরজ বিধান নিয়ে একবারে নাযিল হলে তা তাদের উপর ভারী হয়ে যেত। আল্লাহ জানতেন, কল্যাণ আছে খণ্ড খণ্ড করে নাযিলে, যাতে তা দিয়ে তারা বারবার সজাগ হয়। একবারে এলে বারবার সজাগ করার সেই অর্থটাই আর থাকত না। এতে নাসিখ ও মানসূখ বিধানও আছে। তারা কোনো আমল করত আল্লাহর ঠিক করে রাখা সময় পর্যন্ত, তারপর রহিতকারী বিধান নাযিল হতো। এ অংশ বলে, একসঙ্গে 'এটা করো' আর 'এটা করো না' নিয়ে নাযিল হওয়া অসম্ভব।"
          }
        ]
      },
      {
        "h": {
          "en": "Revelation by Night and Day",
          "bn": "দিনে রাতে, ঘরে সফরে"
        },
        "p": [
          {
            "en": "Ibn Kathir finds in the verse a great mark of care, owed to the honour of the Messenger ﷺ. Revelation came to him from Allah with the Qur'an morning and evening, by night and by day, on journeys and at home. Each time the angel brought him Qur'an, he writes, it was like the sending down of an earlier scripture. He calls the Qur'an the noblest Book Allah has sent down.",
            "bn": "ইবন কাসীর এ আয়াতে দেখেন রসূল ﷺ-এর মর্যাদার খাতিরে আল্লাহর বিশেষ যত্ন। সকাল-সন্ধ্যা, রাতে-দিনে, সফরে আর ঘরে, আল্লাহর কাছ থেকে কুরআন নিয়ে তাঁর কাছে ওহী আসত। তিনি লেখেন, প্রতিবার ফেরেশতা যখন কুরআন নিয়ে আসতেন, তা যেন আগের যুগের কোনো কিতাব নাযিল হওয়ার মতো। তাঁর মতে কুরআন আল্লাহর নাযিল করা সবচেয়ে সম্মানিত কিতাব।"
          },
          {
            "en": "He then shows that, on his reading, the Qur'an had both. Allah, he says, joined the two qualities for it. In the highest assembly it was sent down whole from the Preserved Tablet to the House of Might in the lowest heaven, and after that it came down to earth in parts, according to events and happenings. He cites a report from Ibn 'Abbas (RA), through an-Nasa'i, on this two-stage descent; it was not found on a collection page fetched for this verse, so it is noted here and not relied on. He sets 17:106 beside the verse.",
            "bn": "তারপর তিনি দেখান, তাঁর পাঠে কুরআনের ক্ষেত্রে দুটোই সত্য। তিনি বলেন, আল্লাহ কুরআনের জন্য দুই বৈশিষ্ট্যই একত্র করেছেন। ঊর্ধ্বজগতে তা পুরোটা একসঙ্গে নাযিল হয় লাওহে মাহফূয থেকে দুনিয়ার আসমানে বাইতুল ইযযাহতে। তারপর ঘটনা ও পরিস্থিতি অনুযায়ী তা খণ্ড খণ্ড হয়ে পৃথিবীতে নামে। এই দুই ধাপের নাযিল নিয়ে তিনি নাসাঈর সূত্রে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা উল্লেখ করেন। এ আয়াতের জন্য খোঁজা কোনো হাদীস সংকলনের পাতায় সেটি পাওয়া যায়নি, তাই এখানে শুধু উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হয়নি। আয়াতটির পাশে তিনি রাখেন ১৭:১০৬।"
          },
          {
            "en": "None of the commentaries read for this verse attaches a sound hadith to it. A general report in Sahih al-Bukhari, which none of them ties to this verse, shows the steady flow Ibn Kathir describes. Anas ibn Malik (RA) said: 'Allah sent down His Divine Inspiration to His Apostle continuously and abundantly during the period preceding his death till He took him unto Him. That was the period of the greatest part of revelation; and Allah's Messenger (ﷺ) died after that.' (Sahih al-Bukhari 4982)",
            "bn": "এ আয়াতের জন্য পড়া তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস জোড়েনি। সহীহ বুখারীতে একটি সাধারণ বর্ণনা আছে, যা তাঁদের কেউ এ আয়াতের সঙ্গে যুক্ত করেননি। তবে ইবন কাসীর যে অবিরাম ধারার কথা বলেন, তা এতে দেখা যায়। আনাস ইবন মালিক (রাঃ) বলেন: 'আল্লাহ তাঁর রসূল ﷺ-এর ইন্তিকালের আগে তাঁর উপর একটানা ওহী পাঠাতে থাকেন, তাঁকে তুলে নেওয়া পর্যন্ত। সে সময়েই ওহী এসেছিল সবচেয়ে বেশি। তারপর রসূলুল্লাহ ﷺ ইন্তিকাল করেন।' (আমাদের অনুবাদ) (সহীহ বুখারী ৪৯৮২)"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Fitted to Its Hour",
          "bn": "সময়ের সঙ্গে মিলিয়ে কথা"
        },
        "p": [
          {
            "en": "As-Sa'di draws a working lesson from the verse. Whoever speaks on matters of knowledge, he says, whether hadith narrator, teacher or preacher, should take his Lord as his model in how He handled the situation of His Messenger. Whenever something arises that calls for a word, or a season comes round, he should bring what fits it from the verses of the Qur'an, the hadiths of the Prophet and the admonitions that suit the moment. Revelation answered each occasion; on his reading, those who teach it should try to do the same.",
            "bn": "সা'দী আয়াতটি থেকে কাজের একটা শিক্ষা বের করেন। তিনি বলেন, ইলম নিয়ে যে কথা বলে, সে মুহাদ্দিস হোক, শিক্ষক হোক বা ওয়ায়েজ, আল্লাহ তাঁর রসূলের অবস্থা যেভাবে সামলেছেন, সেটাকেই তার আদর্শ বানানো উচিত। যখনই এমন কিছু ঘটে যা কথার দাবি রাখে, কিংবা কোনো মৌসুম আসে, তখন সে কুরআনের আয়াত, নবীজির হাদীস আর সময়োপযোগী নসীহত থেকে মানানসই কথাটা আনবে। ওহী প্রতিটি উপলক্ষে জবাব দিয়েছে। তাঁর পাঠে, যারা তা শেখায়, তাদেরও সেই চেষ্টাই করা উচিত।"
          },
          {
            "en": "The verse also needs a plain boundary. It describes the idolaters who brought objections against the Prophet ﷺ, and the answers revelation gave him. It says what the text says about them, and it licenses nothing against any living person or community. Nor does it turn everyone who asks a hard question into an opponent. A mathal here is an objection raised to void a mission. A sincere question asked in order to understand is a different thing, and the verse's own reply even to hostility was truth and clarity, not abuse.",
            "bn": "একটা সীমারেখা এখানে স্পষ্ট করে বলা দরকার। আয়াতটি সেই মুশরিকদের কথা বলে, যারা নবী ﷺ-এর বিরুদ্ধে আপত্তি তুলত, আর বলে ওহী তাঁকে কী জবাব দিয়েছিল। তাদের সম্পর্কে পাঠ যতটুকু বলে, আয়াত ততটুকুই বলে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। কঠিন প্রশ্ন করলেই কেউ প্রতিপক্ষ হয়ে যায় না। এখানে মাসাল মানে দাওয়াত বাতিল করার জন্য তোলা আপত্তি। বুঝতে চেয়ে আন্তরিকভাবে করা প্রশ্ন আলাদা জিনিস। আর শত্রুতার জবাবেও আয়াতের নিজের উত্তর ছিল সত্য ও স্পষ্টতা, গালমন্দ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Bringing My Doubts to It",
          "bn": "নিজের সংশয় নিয়ে কুরআনের কাছে"
        },
        "p": [
          {
            "en": "The verse is addressed to the Prophet ﷺ, but its shape speaks to any reader. Something is brought, and something better is brought in return. Doubts still arrive, from other people and from within, and the commentators' glosses suggest how to meet them: look first for what is true in the matter, then for the clearest statement of it, before reaching for the sharpest retort. Al-Baghawi's root image fits here. A good explanation does not pile more words on a doubt; it lifts the cover and lets the reader see.",
            "bn": "আয়াতের সম্বোধন নবী ﷺ-এর প্রতি, কিন্তু এর গড়ন যেকোনো পাঠকের সঙ্গে কথা বলে। কিছু একটা আনা হয়, আর জবাবে আসে তার চেয়ে ভালো কিছু। সংশয় আজও আসে, অন্যের কাছ থেকে, নিজের ভেতর থেকেও। তাফসীরকারদের ব্যাখ্যা থেকে বোঝা যায় কীভাবে তার মোকাবিলা করতে হয়। আগে খুঁজুন বিষয়টার মধ্যে সত্য কী, তারপর তার সবচেয়ে পরিষ্কার প্রকাশ, ধারালো পাল্টা কথার দিকে হাত বাড়ানোর আগেই। বাগাভীর শব্দমূলের ছবিটা এখানে মানায়। ভালো ব্যাখ্যা সংশয়ের উপর আরও কথার স্তূপ চাপায় না। পর্দা সরিয়ে দেয়, যাতে পাঠক নিজেই দেখতে পান।"
          },
          {
            "en": "The surah moves on at once. 25:34 turns to those gathered on their faces to Hell, and the story of Musa (AS) and Harun (AS) begins at 25:35, with the people of Nuh (AS) following at 25:37. For the reader, the verse leaves a standing invitation. Bring the question to the Book, read it slowly and in its setting, and come back for the answer, trusting that what it gives is the truth and the clearest account of it, better than any mathal set against it.",
            "bn": "সূরা এরপর সঙ্গে সঙ্গেই সামনে এগোয়। ২৫:৩৪ আয়াত বলে তাদের কথা, যাদের মুখের ভরে জাহান্নামের দিকে জড়ো করা হবে। ২৫:৩৫ আয়াতে শুরু হয় মূসা (আঃ) ও হারূন (আঃ)-এর কাহিনি, তারপর ২৫:৩৭ আয়াতে নূহ (আঃ)-এর কওম। পাঠকের জন্য আয়াতটি রেখে যায় এক স্থায়ী আমন্ত্রণ। প্রশ্নটা নিয়ে কিতাবের কাছে আসুন, ধীরে ধীরে আর প্রসঙ্গসহ পড়ুন, তারপর জবাবের জন্য ফিরে আসুন। ভরসা রাখুন, সেখানে যা মেলে তা-ই সত্য, আর তার সবচেয়ে পরিষ্কার ব্যাখ্যা, তার বিরুদ্ধে দাঁড় করানো যেকোনো মাসালের চেয়ে উত্তম।"
          }
        ]
      }
    ]
  },
  "25:35": {
    "sections": [
      {
        "h": {
          "en": "Two Gifts in One Verse",
          "bn": "এক আয়াতে দুই দান"
        },
        "p": [
          {
            "en": "The verse opens with an oath, wa-laqad, 'And We had certainly given.' At-Tabari and Ibn Kathir read the whole passage as Allah addressing the Prophet ﷺ, warning the deniers among his people with the fate of earlier nations and steadying him against their rejection. Before any of that warning arrives, this opening line names two things Allah placed in the hands of Musa (AS): a Book, and a brother. Everything the passage goes on to say about denial and ruin rests on this first picture of a messenger who was fully equipped for what lay ahead.",
            "bn": "আয়াতটি শুরু হয় কসম দিয়ে, ওয়া-লাকাদ, 'আমি অবশ্যই দিয়েছিলাম।' তাবারী ও ইবন কাসীর গোটা অংশটিকে পড়েন এভাবে: আল্লাহ এখানে নবী ﷺ-কে সম্বোধন করছেন, তাঁর জাতির অস্বীকারকারীদের আগের জাতিগুলোর পরিণতি দিয়ে সতর্ক করছেন আর তাদের প্রত্যাখ্যানের মুখে তাঁকে অটল রাখছেন। সেই সতর্কবাণী আসার আগেই এই প্রথম বাক্য জানিয়ে দেয় আল্লাহ মূসা (আঃ)-এর হাতে দুই জিনিস তুলে দিয়েছেন: একটি কিতাব আর একজন ভাই। অস্বীকার আর ধ্বংস নিয়ে অংশটি পরে যা কিছু বলে, তার সবই দাঁড়িয়ে আছে পুরোপুরি প্রস্তুত এক রাসূলের এই ছবির উপর।"
          },
          {
            "en": "The two gifts are not the same kind of thing. One is revelation, the Torah, a text to be carried and recited. The other is a person, Harun (AS), set at the side of Musa (AS). At-Tabari and al-Baghawi both gloss the word for that second gift, wazir, with a pair of terms: muin and zahir, a helper and a backer. So the verse is saying that when God sends a man to a hard task, He gives him truth to hold in his hands and a shoulder to stand at his side. Neither of the two was treated as enough on its own.",
            "bn": "দুটি দান এক জাতের নয়। একটি ওহি, তাওরাত, যা বহন করতে হয়, তিলাওয়াত করতে হয়। অন্যটি একজন মানুষ, হারূন (আঃ), যাঁকে মূসা (আঃ)-এর পাশে রাখা হলো। এই দ্বিতীয় দানের জন্য আয়াতে যে শব্দ, ওযীর, তাবারী ও বাগভী দুজনেই তার অর্থ করেন দুটি শব্দে: মুঈন আর যহীর, অর্থাৎ সাহায্যকারী আর পৃষ্ঠপোষক। তাহলে আয়াত বলছে, আল্লাহ যখন কাউকে কঠিন কাজে পাঠান, তখন তার হাতে দেন ধরে রাখার মতো সত্য, আর পাশে দেন ভরসার একটা কাঁধ। দুটির কোনোটিকেই একা যথেষ্ট ধরা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Book Given to Musa",
          "bn": "মূসাকে দেওয়া কিতাব"
        },
        "p": [
          {
            "en": "'We had certainly given Musa the Book.' At-Tabari and al-Qurtubi both read al-kitab here as the Torah, the scripture sent down to Musa (AS) for his people. At-Tabari draws the parallel out loud: We gave Musa the Book, he says, just as We have given you, Muhammad ﷺ, the Furqan. Without raising its voice, the verse sets the Prophet ﷺ in the same line as Musa (AS), each of them handed a revelation from God and sent with it towards a people who were already prepared to turn it away.",
            "bn": "'আমি অবশ্যই মূসাকে কিতাব দিয়েছিলাম।' তাবারী ও কুরতুবী দুজনেই এখানে আল-কিতাব বলতে তাওরাত বোঝেন, মূসা (আঃ)-এর জাতির জন্য নাজিল হওয়া সেই গ্রন্থ। তাবারী তুলনাটা মুখ ফুটে বলেই দেন: আমি মূসাকে কিতাব দিয়েছি, তেমনি হে মুহাম্মদ ﷺ, তোমাকে দিয়েছি ফুরকান। গলা না চড়িয়েই আয়াত নবী ﷺ-কে মূসা (আঃ)-এর সেই একই ধারায় বসিয়ে দেয়, যেখানে প্রত্যেকের হাতে আল্লাহর পক্ষ থেকে এক ওহি, আর তা নিয়ে পাঠানো এমন এক জাতির দিকে যারা আগে থেকেই তা ফিরিয়ে দিতে প্রস্তুত।"
          },
          {
            "en": "That first gift sets the pattern for everything the messenger does. A prophet is not sent with his own cleverness or his own arguments to win people over; he is sent with a Book from God, and his task is to carry it faithfully and to deliver it whole. When the passage later turns to Fir'awn's refusal and to nation after nation brought to ruin, the contrast is sharpened by this opening. The truth had been given, plainly and from God, and still it was pushed away. The gift itself was never the thing that failed.",
            "bn": "প্রথম এই দানই ঠিক করে দেয় রাসূল বাকি সব কী করবেন। কোনো নবীকে পাঠানো হয় না তাঁর নিজের চাতুর্য বা নিজের যুক্তি দিয়ে মানুষ জয় করতে; তাঁকে পাঠানো হয় আল্লাহর পক্ষ থেকে এক কিতাব দিয়ে, আর তাঁর কাজ সেটিকে বিশ্বস্তভাবে বহন করা আর অবিকৃত অবস্থায় পৌঁছে দেওয়া। অংশটি যখন পরে ফেরাউনের অস্বীকার আর একের পর এক জাতির ধ্বংসের দিকে যায়, তখন এই শুরুটাই বৈপরীত্যকে আরও তীক্ষ্ণ করে। সত্য দেওয়া হয়েছিল স্পষ্ট করে, আল্লাহর পক্ষ থেকেই, তবু তা ঠেলে সরিয়ে দেওয়া হলো। দানটি নিজে কখনো ব্যর্থ হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Weight of Wazir",
          "bn": "ওযীর শব্দের ভার"
        },
        "p": [
          {
            "en": "What exactly is a wazir? The commentators keep their glosses short and firm. At-Tabari and al-Baghawi both say it means muin wa zahir, a helper and a backer, the zahir being the one who stands at your back to strengthen it. Ibn Kathir stretches the sense across three words, muwazir, muayyid and nasir: one who shares the load, one who confirms and reinforces, and one who comes to your aid. The single Arabic word gathers all of that and hands it to Harun (AS).",
            "bn": "ওযীর আসলে কী? তাফসীরকারদের ব্যাখ্যা এখানে ছোট আর দৃঢ়। তাবারী ও বাগভী দুজনেই বলেন এর অর্থ মুঈন ওয়া যহীর, সাহায্যকারী আর পৃষ্ঠপোষক; যহীর সেই মানুষ যে আপনার পিঠের পেছনে দাঁড়িয়ে তাকে শক্ত করে। ইবন কাসীর অর্থটাকে ছড়িয়ে দেন তিনটি শব্দে, মুওয়াযির, মুআইয়িদ আর নাসির: একজন যে বোঝা ভাগ করে নেয়, একজন যে সমর্থন দিয়ে দৃঢ় করে, আর একজন যে সাহায্যে এগিয়ে আসে। একটিমাত্র আরবি শব্দ এই সবটুকু জড়ো করে হারূন (আঃ)-এর হাতে তুলে দেয়।"
          },
          {
            "en": "Ibn Kathir adds a detail that lifts the gift higher still. Harun (AS), he says, was given as another Prophet who helped and supported him. The helper here is no servant, and no subordinate carrying bags behind his master. He is himself a prophet, and his prophethood is spent standing beside his brother's mission rather than off on some errand of his own. That is the dignity this verse quietly hands to Harun (AS), and with him to everyone whose calling is to strengthen a work that another person leads.",
            "bn": "ইবন কাসীর এমন একটি কথা যোগ করেন, যা এই দানকে আরও উঁচুতে তোলে। তিনি বলেন, হারূন (আঃ)-কে দেওয়া হয়েছিল আরেকজন নবী হিসেবে, যিনি মূসা (আঃ)-কে সাহায্য ও সমর্থন করতেন। এখানে সাহায্যকারী কোনো ভৃত্য নন, মনিবের পেছনে মালপত্র বয়ে চলা কোনো অধীনস্থও নন। তিনি নিজেই একজন নবী। আর তাঁর নবুয়ত কাটে ভাইয়ের মিশনের পাশে দাঁড়িয়ে, নিজের আলাদা কোনো কাজে নয়। এই মর্যাদা আয়াত নিঃশব্দে হারূন (আঃ)-কে দেয়। আর তাঁর সঙ্গে দেয় তাদের সবাইকে, যাদের দায়িত্ব অন্যের নেতৃত্বে চলা কোনো কাজকে শক্তি জোগানো।"
          },
          {
            "en": "Al-Muyassar keeps to the plainest reading of them all: God made Harun (AS) a helper for him, and then sent the two of them to Fir'awn together. The richer words the other commentators reach for never pull against this simple one. Across every account the shape holds steady. Harun's whole place in the verse is defined by his brother's mission, and his greatness is measured by how fully he throws his weight behind it. To be that kind of helper, the verse says, is to be a man named and honoured by God.",
            "bn": "মুয়াসসার সবচেয়ে সাদামাটা ব্যাখ্যাটাই ধরে রাখেন: আল্লাহ হারূন (আঃ)-কে তাঁর সাহায্যকারী বানালেন, তারপর দুজনকে একসাথে ফেরাউনের কাছে পাঠালেন। অন্য তাফসীরকাররা যত সমৃদ্ধ শব্দই বেছে নিন, এই সহজ কথার সঙ্গে তার কোনো বিরোধ নেই। সব বর্ণনাতেই মূল ছবিটা এক। আয়াতে হারূন (আঃ)-এর পুরো অবস্থান ঠিক হয়েছে ভাইয়ের মিশন দিয়ে, আর তাঁর মহত্ত্ব মাপা হয় তিনি সেই মিশনের পেছনে কতটা পুরোপুরি নিজেকে ঢেলে দেন তা দিয়ে। আয়াত বলছে, এমন সাহায্যকারী হওয়া মানে এমন মানুষ হওয়া, যাঁর নাম আল্লাহ নিজে নিয়েছেন, যাঁকে তিনি সম্মান দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Brother Asked For",
          "bn": "চেয়ে নেওয়া ভাই"
        },
        "p": [
          {
            "en": "Al-Qurtubi, commenting on this verse, sends the reader back to Surat Ta Ha, where the appointment was first told. There, he notes, the sequence runs this way: Musa (AS) was commanded, and then, when Musa asked 'and appoint for me a wazir from my family' (20:29), the word came, 'Go, both of you, to Fir'awn.' On al-Qurtubi's reading, the brother placed at the side of Musa (AS) was a brother he had prayed for. The helper, in other words, arrived as an answered supplication.",
            "bn": "এই আয়াতের ব্যাখ্যায় কুরতুবী পাঠককে ফিরিয়ে নিয়ে যান সূরা ত্বা-হায়, যেখানে এই নিয়োগের কথা প্রথম এসেছে। তিনি দেখান, সেখানে ঘটনার ধারা এমন: মূসা (আঃ)-কে আদেশ দেওয়া হলো। তারপর মূসা যখন চাইলেন, 'আর আমার পরিবার থেকে আমার জন্য একজন ওযীর নিযুক্ত করুন' (২০:২৯), তখন হুকুম এল, 'তোমরা দুজন ফেরাউনের কাছে যাও।' কুরতুবীর ব্যাখ্যা অনুযায়ী, মূসা (আঃ)-এর পাশে যে ভাইকে রাখা হলো, তাঁর জন্য মূসা (আঃ) নিজেই দোয়া করেছিলেন। অর্থাৎ সাহায্যকারী এসেছিলেন কবুল হওয়া এক দোয়ার জবাব হয়ে।"
          },
          {
            "en": "That single detail reframes the whole verse. The support God gives His messenger is not only something poured down on him from above; it is also something Musa (AS) reached out and asked for, naming the very person he wanted and giving the reason he needed him. God then answered by making that exact man his wazir. There is a quiet lesson here about how help tends to arrive. Very often it comes because someone had the sense to ask for it, by name, before the hard road had even begun.",
            "bn": "এই একটি তথ্য গোটা আয়াতকে নতুন আলোয় দেখায়। আল্লাহ তাঁর রাসূলকে যে সাহায্য দেন, তা কেবল উপর থেকে ঢেলে দেওয়া কিছু নয়। মূসা (আঃ) নিজেও হাত বাড়িয়ে তা চেয়েছিলেন: যাঁকে চান তাঁর নাম ধরে, আর কেন দরকার তার কারণ জানিয়ে। আল্লাহ জবাব দিলেন ঠিক সেই মানুষটিকেই তাঁর ওযীর বানিয়ে। সাহায্য সাধারণত কীভাবে আসে, তা নিয়ে এখানে একটা নীরব শিক্ষা আছে। অনেক সময় সাহায্য আসে এ কারণে যে, কঠিন পথ শুরু হওয়ার আগেই কেউ বুদ্ধি করে নাম ধরে তা চেয়ে নিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Sent, Two Commanded",
          "bn": "দুজনকে পাঠানো, দুজনকে আদেশ"
        },
        "p": [
          {
            "en": "Al-Qurtubi lingers over a small grammatical knot. The command in the passage, 'Go, both of you,' is addressed to two people, yet elsewhere Allah speaks to Musa (AS) by himself, telling him to go to Fir'awn who had transgressed. How can both be true at once? Some earlier readers, he reports, tried to argue that only Musa was really meant. An-Nahhas rejects that outright, saying such boldness with the Book of God is not to be dared, since the verses plainly address the pair.",
            "bn": "কুরতুবী একটি ছোট ব্যাকরণগত জটের কাছে খানিক থামেন। এই অংশের হুকুম 'তোমরা দুজন যাও' দুজন মানুষকে লক্ষ্য করে বলা। অথচ অন্য জায়গায় আল্লাহ শুধু মূসা (আঃ)-কে ফেরাউনের কাছে যেতে বলছেন, যে সীমা ছাড়িয়ে গিয়েছিল। দুটো একসাথে সত্য হয় কীভাবে? কুরতুবী জানান, আগের কেউ কেউ বলার চেষ্টা করেছিলেন যে আসলে শুধু মূসাকেই বোঝানো হয়েছে। নাহহাস তা সরাসরি নাকচ করে দেন। তিনি বলেন, আল্লাহর কিতাব নিয়ে এমন দুঃসাহস দেখানো চলে না, কারণ আয়াতগুলো স্পষ্টতই দুজনকেই সম্বোধন করছে।"
          },
          {
            "en": "Al-Qushayri settles the matter simply, and al-Qurtubi passes the answer along: when two people are commanded together, each of them is commanded as well, so 'go, both of you' and 'go' do not collide. What survives the grammar is the part that matters for us. The mission to the greatest tyrant of the age was carried by two men under a single command, sent out together and answerable together. Even before Fir'awn, Musa (AS) did not stand as a lone figure but as half of an appointed pair.",
            "bn": "কুশায়রী বিষয়টা সহজেই মীমাংসা করেন, আর কুরতুবী সেই জবাব পৌঁছে দেন: যখন দুজনকে একসাথে আদেশ করা হয়, তখন তাদের প্রত্যেককেই আদেশ করা হয়, তাই 'তোমরা দুজন যাও' আর 'যাও' পরস্পরে ঠোকাঠুকি করে না। ব্যাকরণ পেরিয়ে যা টিকে থাকে, সেটাই আমাদের জন্য আসল কথা। যুগের সবচেয়ে বড় স্বৈরাচারীর কাছে মিশনটা বহন করলেন দুজন মানুষ, এক হুকুমের অধীনে, একসাথে পাঠানো আর একসাথে জবাবদিহি। ফেরাউনের সামনেও মূসা (আঃ) দাঁড়াননি একা কোনো মানুষ হয়ে, দাঁড়িয়েছিলেন নিযুক্ত এক জোড়ার অর্ধেক হয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Bound Together for God",
          "bn": "আল্লাহর জন্য বাঁধা বন্ধন"
        },
        "p": [
          {
            "en": "None of the commentaries we consulted attaches a specific sound hadith to this verse, so nothing should be forced onto it. Yet the bond the verse honours, two people joined in one work for the sake of God, has a clear place in the words of the Prophet ﷺ. In Sahih al-Bukhari he named seven whom Allah will shade on the Day when there is no shade but His, and among them are 'two persons who love each other for Allah's sake, meeting for that and parting for that.'",
            "bn": "আমরা যেসব তাফসীর দেখেছি, তার কোনোটিতেই এই আয়াতের সঙ্গে নির্দিষ্ট কোনো সহীহ হাদিস জুড়ে দেওয়া হয়নি। তাই জোর করে কিছু চাপানো ঠিক হবে না। তবে আয়াত যে বন্ধনকে সম্মান দেয়, আল্লাহর জন্য এক কাজে মিলিত দুই মানুষের বন্ধন, নবী ﷺ-এর কথায় তার স্পষ্ট জায়গা আছে। সহীহ বুখারীতে তিনি ৭ ধরনের মানুষের কথা বলেছেন, যাদের আল্লাহ সেদিন ছায়া দেবেন যেদিন তাঁর ছায়া ছাড়া আর কোনো ছায়া থাকবে না। তাদের মধ্যে আছে 'এমন দুই ব্যক্তি, যারা আল্লাহর জন্য একে অপরকে ভালোবাসে, এর জন্যই মিলিত হয়, এর জন্যই আলাদা হয়।'"
          },
          {
            "en": "This narration is not a comment on Musa (AS) and Harun (AS); it stands as a general teaching about what such a bond is worth, and it must be read as that rather than as tafsir of the verse. Set beside these words, though, the two brothers become the teaching's highest illustration: two who loved one another and met, laboured and stood before Fir'awn purely for the sake of God. The hadith tells the ordinary believer that a friendship built around obedience is no small thing. It is among the ties God Himself will honour when nothing else casts a shadow.",
            "bn": "এই বর্ণনা মূসা (আঃ) ও হারূন (আঃ)-এর ওপর কোনো মন্তব্য নয়; এটি এমন এক বন্ধন কতটা মূল্যবান তা নিয়ে সাধারণ এক শিক্ষা, আর একে আয়াতের তাফসীর নয়, ওই শিক্ষা হিসেবেই পড়তে হবে। তবু এই কথার পাশে রাখলে দুই ভাই হয়ে ওঠেন সেই শিক্ষার সর্বোচ্চ দৃষ্টান্ত: দুজন যাঁরা একে অপরকে ভালোবাসতেন আর কেবল আল্লাহর সন্তুষ্টির জন্যই মিললেন, খাটলেন আর ফেরাউনের সামনে দাঁড়ালেন। হাদিসটি সাধারণ মুমিনকে বলে, আনুগত্যকে ঘিরে গড়া বন্ধুত্ব ছোট কিছু নয়। তা সেই বন্ধনগুলোর একটি যা স্বয়ং আল্লাহ সম্মান দেবেন যেদিন আর কিছুই ছায়া ফেলবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Sent Are Denied",
          "bn": "প্রেরিতদের যখন অস্বীকার করা হয়"
        },
        "p": [
          {
            "en": "The verse does not stop at the gifts. The next lines send the pair to 'the people who denied Our signs,' and al-Muyassar fills the sequence in: Musa (AS) and Harun (AS) went to them, called them to believe in God and obey Him, were met with denial, and the deniers were then destroyed. Ibn Kathir reads the run that follows, the people of Nuh (AS) drowned, Ad and Thamud and others brought low, as a single sustained warning laid before the Prophet's own deniers. This, it says, is how the story of rejection has always ended.",
            "bn": "আয়াত দানের কথা বলেই থেমে যায় না। পরের অংশ দুই ভাইকে পাঠায় 'সেই জাতির কাছে, যারা আমার নিদর্শন অস্বীকার করেছিল।' মুয়াসসার পুরো ধারাটা খুলে বলেন: মূসা (আঃ) ও হারূন (আঃ) তাদের কাছে গেলেন, আল্লাহর উপর ঈমান আনতে আর তাঁর আনুগত্য করতে ডাকলেন, কিন্তু তারা অস্বীকার করল, তারপর সেই অস্বীকারকারীদের ধ্বংস করা হলো। এরপরের আয়াতগুলোতে আছে নূহ (আঃ)-এর জাতির ডুবে মরা, আদ, সামূদ আর অন্যদের পতন। ইবন কাসীর এসবকে পড়েন নবী ﷺ-এর নিজের অস্বীকারকারীদের সামনে রাখা এক টানা সতর্কবার্তা হিসেবে। এর বার্তা হলো: অস্বীকারের কাহিনি বরাবর এভাবেই শেষ হয়েছে।"
          },
          {
            "en": "A word of care belongs here. These verses report what befell particular peoples who rejected their messengers after the truth had been made plain to them. They speak only of what they name, and they license nothing against any living person or community today. Their purpose, as as-Sadi explains, is to move the ones being addressed towards fear and reflection, never to place a weapon in anyone's hand. What the believer is meant to take from Fir'awn's end is a warning aimed first of all at his own heart.",
            "bn": "এখানে একটা সতর্কতার কথা বলে রাখা দরকার। এই আয়াতগুলো নির্দিষ্ট কিছু জাতির পরিণতির কথা জানায়, যারা সত্য স্পষ্ট হয়ে যাওয়ার পরও নিজেদের রাসূলদের প্রত্যাখ্যান করেছিল। এগুলো কেবল সেই ঘটনাটুকুই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি এতে নেই। আস-সাদী যেমন ব্যাখ্যা করেন, এর উদ্দেশ্য হলো যাদের সম্বোধন করা হচ্ছে তাদের ভয় আর ভাবনার দিকে নিয়ে যাওয়া, কারও হাতে অস্ত্র তুলে দেওয়া কখনোই নয়। ফেরাউনের পরিণতি থেকে মুমিন যে সতর্কবার্তা নেবে, তার প্রথম লক্ষ্য তার নিজের অন্তর।"
          }
        ]
      },
      {
        "h": {
          "en": "The Honour of the Helper",
          "bn": "সাহায্যকারীর মর্যাদা"
        },
        "p": [
          {
            "en": "Set the two gifts side by side and a quiet teaching stands clear. God, who needs no help at all, still chose to send His messenger with support rather than alone, and He raised the supporter's worth by making him a prophet in his own right. The world tends to remember the leader and forget the one who held him steady behind the scenes. This verse does the reverse. It names Harun (AS), calls him a wazir, and writes his help into the scripture for good.",
            "bn": "দুটি দান পাশাপাশি রাখলে একটা নীরব শিক্ষা স্পষ্ট হয়ে ওঠে। আল্লাহর কোনো সাহায্যের প্রয়োজন নেই। তবু তিনি তাঁর রাসূলকে একা না পাঠিয়ে সঙ্গে সাহায্যকারী দিয়ে পাঠালেন। আর সেই সাহায্যকারীকে নিজেও নবী বানিয়ে তাঁর মর্যাদা উঁচু করলেন। দুনিয়া সাধারণত নেতাকে মনে রাখে, আর ভুলে যায় তাঁকে, যিনি আড়াল থেকে নেতাকে অটল রেখেছিলেন। এই আয়াত করে ঠিক উল্টোটা। হারূন (আঃ)-এর নাম নেয়, তাঁকে ওযীর বলে, আর তাঁর সাহায্যের কথা চিরদিনের জন্য কিতাবে লিখে রাখে।"
          },
          {
            "en": "For the reader the lesson turns in two directions. When you carry a good and heavy task, do as Musa (AS) did: ask God plainly for the right people to stand beside you, and never mistake needing help for weakness. And when your own role is to be the helper, to strengthen a work that someone else leads, know that this is no lesser calling at all. Scripture gives that place a name of its own, wazir, and it gives that name the face of a prophet.",
            "bn": "পাঠকের জন্য শিক্ষাটা দুই দিকে যায়। আপনি যখন কোনো ভালো অথচ ভারী কাজ কাঁধে নেন, তখন মূসা (আঃ)-এর মতো করুন: পাশে দাঁড়ানোর মতো সঠিক মানুষগুলোর জন্য আল্লাহর কাছে খোলাখুলি চেয়ে নিন। আর সাহায্যের দরকারকে কখনো দুর্বলতা ভাববেন না। আবার আপনার নিজের ভূমিকা যদি হয় সাহায্যকারীর, অন্যের নেতৃত্বে চলা কোনো কাজকে শক্তি জোগানো, তবে জেনে রাখুন, এ মোটেও ছোট কোনো দায়িত্ব নয়। কিতাব এই জায়গাটির আলাদা একটি নাম দিয়েছে, ওযীর, আর সেই নামকে দিয়েছে এক নবীর চেহারা।"
          }
        ]
      }
    ]
  },
  "25:37": {
    "sections": [
      {
        "h": {
          "en": "Next in the Line of Warnings",
          "bn": "সতর্কবার্তার সারিতে পরের নাম"
        },
        "p": [
          {
            "en": "Wa-qawma Nuhin lamma kadhdhabu ar-rusul: and the people of Nuh, when they denied the messengers. The verse before had sent Musa (AS) and Harun (AS) to 'the people who have denied Our signs' and closed with 'Then We destroyed them with complete destruction' (25:36). Ibn Kathir reads the passage from 25:35 to 25:40 as a warning to the idolaters who denied and opposed the Prophet ﷺ, setting before them the punishment that came upon earlier nations who rejected their messengers. The people of Nuh are the next name in that line.",
            "bn": "ওয়া কাওমা নূহিন লাম্মা কাযযাবুর রুসুল: আর নূহের জাতি, যখন তারা রসূলদের মিথ্যা বলল। ঠিক আগের আয়াতে মূসা (আঃ) ও হারূন (আঃ)-কে পাঠানো হয়েছিল 'সেই জাতির কাছে, যারা আমার নিদর্শনগুলোকে মিথ্যা বলেছে'। আয়াতটি শেষ হয়েছিল এ কথায়: 'অতঃপর আমি তাদের সম্পূর্ণ ধ্বংস করে দিলাম' (২৫:৩৬)। ইবন কাসীর ২৫:৩৫ থেকে ২৫:৪০ পর্যন্ত পুরো অংশটিকে পড়েন এক হুঁশিয়ারি হিসেবে। যে মুশরিকরা নবী ﷺ-কে মিথ্যা বলেছিল আর তাঁর বিরোধিতা করেছিল, তাদের সামনে তিনি তুলে ধরেন আগের জাতিগুলোর পরিণতি, যারা নিজেদের রসূলদের ফিরিয়ে দিয়েছিল। সেই সারিতে পরের নামটি নূহ (আঃ)-এর জাতির।"
          },
          {
            "en": "Even the case ending of the first word links the two verses. The noun qawm, people, stands in the accusative, and al-Qurtubi lists four explanations: it is joined to the 'them' of 'We destroyed them' in 25:36; it means 'and remember the people of Nuh'; it is the object of a verb left unsaid and explained by the one that follows, 'We drowned the people of Nuh, We drowned them'; or, as al-Farra' held, aghraqnahum governs it directly. An-Nahhas rejected that last view, al-Qurtubi reports, because the verb does not take two objects. On the first reading, Nuh's people are counted among those just destroyed.",
            "bn": "প্রথম শব্দের শেষ স্বরটিও দুই আয়াতকে জুড়ে দেয়। 'কাওম' (জাতি) শব্দের শেষে যবর কেন, কুরতুবী তার চারটি ব্যাখ্যা দেন। এক, এটি ২৫:৩৬-এর 'আমি তাদের ধ্বংস করলাম' কথার 'তাদের'-এর সঙ্গে যুক্ত। দুই, এর অর্থ 'আর নূহের জাতির কথা স্মরণ করো'। তিন, এখানে একটি ক্রিয়া উহ্য, পরের ক্রিয়াটিই যার ব্যাখ্যা দেয়: 'আমি নূহের জাতিকে ডুবিয়েছি, ডুবিয়েছি তাদের'। চার, ফাররার মতে 'আগরাকনাহুম' ক্রিয়াটিই সরাসরি শব্দটিকে নিয়ন্ত্রণ করছে। কুরতুবী জানান, নাহহাস এই শেষ মত নাকচ করেছেন, কারণ ক্রিয়াটি দুটি কর্ম নেয় না। প্রথম ব্যাখ্যা ধরলে নূহ (আঃ)-এর জাতি গণ্য হয় সদ্য ধ্বংস হওয়া লোকদের সঙ্গেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Messengers, Though One Was Sent",
          "bn": "একজন এলেন, তবু বহুবচন"
        },
        "p": [
          {
            "en": "The verse says they denied ar-rusul, the messengers, in the plural. Yet Ibn Kathir is plain that none was sent to them but Nuh alone, and al-Qurtubi states the same fact: at that time they had no messenger except Nuh. At-Tabari keeps the plural in his paraphrase, 'when they denied Our messengers and turned back on them the truth they had brought', and moves on. The same plural returns in 26:105, where the people of Nuh deny 'the messengers' once more. The wording is deliberate, and the commentators explain it in two ways.",
            "bn": "আয়াত বলছে, তারা 'আর-রুসুল' অর্থাৎ রসূলদের মিথ্যা বলেছিল। শব্দটি বহুবচন। অথচ ইবন কাসীর স্পষ্ট বলেন, তাদের কাছে নূহ (আঃ) ছাড়া আর কাউকে পাঠানো হয়নি। কুরতুবীও একই তথ্য দেন: সে সময় তাদের কাছে নূহ ছাড়া কোনো রসূল ছিলেন না। তাবারী নিজের ব্যাখ্যায় বহুবচনটাই রেখে দেন, 'যখন তারা আমার রসূলদের মিথ্যা বলল আর তাঁরা যে সত্য এনেছিলেন তা তাঁদের মুখের ওপর ফিরিয়ে দিল', তারপর এগিয়ে যান। ২৬:১০৫ আয়াতেও নূহ (আঃ)-এর জাতি সম্পর্কে আবার এসেছে সেই বহুবচন, 'রসূলদের'। শব্দচয়ন তাই ইচ্ছাকৃত, আর তাফসীরকারেরা এর দুই রকম ব্যাখ্যা দেন।"
          },
          {
            "en": "Ma'arif al-Qur'an sharpens the puzzle: the people of Nuh had never seen the earlier prophets, nor had they rejected them. In what sense, then, did they deny the messengers? The abridged English of Ibn Kathir answers with a supposition: had Allah sent all His messengers to them, they would have denied every one, because there is no difference between one messenger and another. On that reading, their refusal of Nuh was a refusal of the message itself, and the message would have met the same answer whoever carried it.",
            "bn": "মাআরিফুল কুরআন প্রশ্নটাকে আরও ধারালো করে। আগের নবীদের নূহ (আঃ)-এর জাতি দেখেনি, তাঁদের প্রত্যাখ্যানও করেনি। তাহলে কোন অর্থে তারা রসূলদের মিথ্যা বলল? ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ উত্তর দেয় একটি অনুমান দিয়ে: আল্লাহ যদি তাঁর সব রসূলকে তাদের কাছে পাঠাতেন, তারা প্রত্যেককেই মিথ্যা বলত, কারণ একজন রসূল আর আরেকজন রসূলের মধ্যে কোনো পার্থক্য নেই। এই ব্যাখ্যায় নূহ (আঃ)-কে ফিরিয়ে দেওয়া মানে বার্তাটাকেই ফিরিয়ে দেওয়া। যিনিই তা নিয়ে আসতেন, একই জবাব পেতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "One Word, Every Messenger",
          "bn": "এক কালেমা, সব রসূল"
        },
        "p": [
          {
            "en": "Al-Qurtubi's first answer is that the verse names the whole class while meaning Nuh alone. Nuh was sent with la ilaha illa Allah, there is no god but Allah, and with faith in whatever Allah would send down. So when his people denied him, their denial reached every messenger sent after him with that same word. On this reading the plural looks forward in time: in rejecting Nuh, they rejected in advance all who would later carry his message.",
            "bn": "কুরতুবীর প্রথম ব্যাখ্যা: আয়াত এখানে গোটা শ্রেণির নাম নিয়েছে, কিন্তু উদ্দেশ্য শুধু নূহ (আঃ)। তাঁকে পাঠানো হয়েছিল লা ইলাহা ইল্লাল্লাহ, আল্লাহ ছাড়া কোনো ইলাহ নেই, এই কালেমা দিয়ে, আর আল্লাহ যা নাযিল করবেন তার প্রতি ঈমানের দাওয়াত দিয়ে। তাই তাঁর জাতি যখন তাঁকে মিথ্যা বলল, সেই মিথ্যারোপ গিয়ে পৌঁছাল তাঁর পরে এই একই কালেমা নিয়ে আসা প্রত্যেক রসূলের কাছে। এ ব্যাখ্যায় বহুবচনটি তাকায় সময়ের সামনের দিকে। নূহ (আঃ)-কে ফিরিয়ে দিয়ে তারা আগেভাগেই ফিরিয়ে দিল সেই বার্তার পরবর্তী সব বাহককে।"
          },
          {
            "en": "His second answer, introduced with 'it is said', is the one several others give: whoever denies one messenger has denied them all, because no distinction is made among them in faith, and because every prophet confirms all of Allah's other prophets, so denying one is denying each prophet who confirmed him. Al-Baghawi puts it in a line: the plural is used because whoever denies a single messenger denies all. Al-Muyassar says the same, and Ma'arif al-Qur'an grounds it in the principles of religion, which all the prophets taught alike.",
            "bn": "দ্বিতীয় ব্যাখ্যাটি তিনি আনেন 'বলা হয়' কথাটি দিয়ে, আর অন্য কয়েকজন তাফসীরকারও এটাই বলেন। যে একজন রসূলকে মিথ্যা বলে, সে সব রসূলকেই মিথ্যা বলে। কারণ ঈমানের বেলায় তাঁদের মধ্যে কোনো ভেদ করা হয় না। তা ছাড়া প্রত্যেক নবীই আল্লাহর বাকি সব নবীকে সত্য বলে মানেন। তাই একজন নবীকে অস্বীকার করা মানে তাঁকে যাঁরা সত্য বলে মেনেছেন, সেই সব নবীকেই অস্বীকার করা। বাগাভী কথাটা সারেন এক লাইনে: একজন রসূলকে যে মিথ্যা বলে সে সবাইকেই মিথ্যা বলে, তাই বহুবচন। মুয়াসসারও একই কথা বলে। মাআরিফুল কুরআন এর ভিত্তি দেখায় দ্বীনের মূলনীতিতে, যা সব নবী একইভাবে শিখিয়েছেন।"
          },
          {
            "en": "The two answers do not compete. One traces the line of messengers through time; the other looks at the bond that holds them together. Both arrive at the same place: the message cannot be split. The believers' own words in 2:285 state it from the other side: 'We make no distinction between any of His messengers.' For the reader the point turns inward. To accept a truth from a voice I like, and refuse the same truth from another, is to make the messenger the measure rather than the message.",
            "bn": "দুটি ব্যাখ্যা পরস্পরবিরোধী নয়। একটি দেখে সময়ের ধারায় রসূলদের সারি, অন্যটি দেখে সেই বন্ধন, যা তাঁদের এক সুতোয় বেঁধে রেখেছে। দুটিই পৌঁছায় একই জায়গায়: বার্তাকে ভাগ করা যায় না। ২:২৮৫ আয়াতে মুমিনদের নিজেদের মুখে একই কথা উচ্চারিত হয়েছে উল্টো দিক থেকে: 'আমরা তাঁর রসূলদের কারও মধ্যে পার্থক্য করি না।' পাঠকের জন্য কথাটা ঘুরে আসে নিজের দিকে। পছন্দের মানুষের মুখে সত্য শুনলে মেনে নিলাম, আর অপছন্দের মানুষের মুখে সেই একই সত্য শুনে ফিরিয়ে দিলাম, এর মানে বার্তার বদলে বাহককেই মাপকাঠি বানানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Centuries Folded Into a Clause",
          "bn": "এক বাক্যে বহু শতাব্দী"
        },
        "p": [
          {
            "en": "Lamma kadhdhabu ar-rusula aghraqnahum: when they denied the messengers, We drowned them. Behind those few words lies a long history. Ibn Kathir notes that Nuh stayed among them a thousand years less fifty, the span the Qur'an itself gives in 29:14, calling them to Allah and warning them of His punishment, and that only a few believed with him; the abridged English cites 11:40 for this. At-Tabari, al-Qurtubi and al-Muyassar all name the means: the Flood, at-tufan. Al-Qurtubi refers the reader back to Surah Hud, where the story is told at length, as it is in Surah Nuh.",
            "bn": "লাম্মা কাযযাবুর রুসুলা আগরাকনাহুম: যখন তারা রসূলদের মিথ্যা বলল, আমি তাদের ডুবিয়ে দিলাম। এই কটি শব্দের পেছনে আছে দীর্ঘ এক ইতিহাস। ইবন কাসীর মনে করিয়ে দেন, নূহ (আঃ) তাদের মধ্যে ছিলেন পঞ্চাশ কম এক হাজার বছর, কুরআন নিজেও ২৯:১৪ আয়াতে এই হিসাবই দেয়। এই পুরো সময় তিনি তাদের আল্লাহর দিকে ডেকেছেন, তাঁর শাস্তির ভয় দেখিয়েছেন, অথচ তাঁর সঙ্গে ঈমান এনেছিল অল্প কয়েকজন। সংক্ষিপ্ত ইংরেজি সংস্করণ এ কথার জন্য ১১:৪০ আয়াত উল্লেখ করে। তাবারী, কুরতুবী ও মুয়াসসার তিনজনই ডোবানোর মাধ্যমের নাম বলেন: তুফান, অর্থাৎ মহাপ্লাবন। কুরতুবী পাঠককে ফেরত পাঠান সূরা হূদে, যেখানে কাহিনিটি বিস্তারিত এসেছে, যেমন এসেছে সূরা নূহেও।"
          },
          {
            "en": "Ibn Kathir then states the outcome without softening it: for this reason Allah drowned them all, not one of them remained, and of the children of Adam none was left on the face of the earth except the people of the ship. The verse itself spends no words on the ark, the rising water or the long years of calling. Set beside that long count of years, the speed is its own lesson: the respite was long, the ending came at once, and the time to answer was the time before it came.",
            "bn": "এরপর ইবন কাসীর পরিণতিটা বলেন কোনো রাখঢাক ছাড়াই। এ কারণেই আল্লাহ তাদের সবাইকে ডুবিয়ে দিলেন, তাদের একজনও বাকি রইল না। নৌকার আরোহীরা ছাড়া পৃথিবীর বুকে আদমসন্তানদের আর কেউ টিকে থাকল না। আয়াত নিজে নৌকা, ফুলে ওঠা পানি কিংবা দাওয়াতের দীর্ঘ বছরগুলো নিয়ে একটি শব্দও খরচ করে না। বছরের ওই দীর্ঘ হিসাবের পাশে রাখলে এই দ্রুততাই এক শিক্ষা। অবকাশ ছিল দীর্ঘ, পরিণতি এল এক নিমেষে। সাড়া দেওয়ার সময় ছিল সেটা আসার আগ পর্যন্তই।"
          }
        ]
      },
      {
        "h": {
          "en": "Lesson, or Mark of Power",
          "bn": "শিক্ষা, নাকি কুদরতের চিহ্ন"
        },
        "p": [
          {
            "en": "Wa-ja'alnahum li-n-nasi ayah: and We made them a sign for mankind. At-Tabari says what the sign is: Our drowning and destruction of them, made an admonition and a lesson, 'izah wa-'ibrah, for people to take warning by. Al-Baghawi calls it a lesson for those who came after them, and al-Muyassar likewise makes their drowning a lesson for people. Ibn Kathir also reads ayah as 'ibrah, a lesson to be drawn. For these commentators the sign faces forward, towards the generations who would hear of it.",
            "bn": "ওয়া জাআলনাহুম লিন্নাসি আয়াহ: আর আমি তাদের মানুষের জন্য নিদর্শন বানালাম। নিদর্শনটা কী, তাবারী বলে দেন: তাদের ডুবিয়ে দেওয়া আর ধ্বংস করাকেই আমি বানালাম উপদেশ ও শিক্ষা, ইযাহ ওয়া ইবরাহ, যা থেকে মানুষ সতর্ক হবে। বাগাভী বলেন, এ শিক্ষা তাদের পরে যারা এসেছে তাদের জন্য। মুয়াসসারও তাদের ডুবে যাওয়াকে মানুষের জন্য শিক্ষা বলে। ইবন কাসীরও আয়াহ শব্দের অর্থ করেন ইবরাহ, যা থেকে শিক্ষা নেওয়া হয়। এই তাফসীরকারদের কাছে নিদর্শনের মুখ সামনের দিকে, সেই প্রজন্মগুলোর দিকে, যারা পরে এ ঘটনার কথা শুনবে।"
          },
          {
            "en": "Al-Qurtubi puts the weight elsewhere. For him the sign is 'alamah zahirah 'ala qudratina, a plain mark of Our power. The difference is one of emphasis, not a dispute. One reading asks what the hearer should learn from the drowned; the other asks what the drowning shows about the One who brought it about. The two fit together: the event displays a power no people can withstand, and that is exactly why it can serve as a warning.",
            "bn": "কুরতুবী জোর দেন অন্য জায়গায়। তাঁর কাছে নিদর্শন মানে আলামাতুন যাহিরাতুন আলা কুদরাতিনা, আমার কুদরতের স্পষ্ট চিহ্ন। পার্থক্যটা জোরের, বিরোধের নয়। একটি ব্যাখ্যা জানতে চায়, ডুবে যাওয়া লোকদের থেকে শ্রোতা কী শিখবে। অন্যটি জানতে চায়, যিনি এই ডোবানো ঘটালেন, তাঁর সম্পর্কে ঘটনাটি কী দেখায়। দুটি সহজেই মিলে যায়। ঘটনাটি এমন এক ক্ষমতা দেখায়, যার সামনে কোনো জাতি টিকতে পারে না, আর ঠিক এ কারণেই তা সতর্কবাণী হতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ships That Keep the Memory",
          "bn": "জাহাজে বয়ে চলা স্মৃতি"
        },
        "p": [
          {
            "en": "Ibn Kathir joins the verse to 69:11 and 69:12: 'Indeed, when the water overflowed, We carried you in the sailing ship, that We might make it for you a reminder and that a conscious ear would be conscious of it.' He explains that Allah left people ships to ride across the depths of the seas, so that they would remember His favour in saving them from drowning and in making them descendants of those who believed in Him and confirmed His command.",
            "bn": "ইবন কাসীর এ আয়াতকে জুড়ে দেন ৬৯:১১ ও ৬৯:১২ আয়াতের সঙ্গে: 'পানি যখন সীমা ছাড়িয়ে গেল, আমি তোমাদের তুলে নিলাম চলন্ত নৌযানে, যাতে একে তোমাদের জন্য স্মারক বানাই, আর মনোযোগী কান তা ধরে রাখে।' তাঁর ব্যাখ্যা: আল্লাহ মানুষের জন্য জাহাজ রেখে দিয়েছেন, যাতে চড়ে তারা গভীর সমুদ্র পাড়ি দেয়। উদ্দেশ্য, তারা যেন আল্লাহর অনুগ্রহ মনে রাখে। তিনি তাদের ডুবে মরা থেকে বাঁচিয়েছেন, আর তাদের বানিয়েছেন সেই মানুষদের বংশধর, যারা তাঁর প্রতি ঈমান এনেছিল আর তাঁর আদেশকে সত্য বলে মেনেছিল।"
          },
          {
            "en": "Read this way, the sign has two faces. One is the people who drowned; the other is the few who were carried, from whom, on Ibn Kathir's account, those who came after descend. The same water is a warning and a rescue at once. Every vessel that crosses the sea becomes a quiet reminder of a deliverance that happened long before its passengers were born. The conscious ear of 69:12 is the one that catches that reminder in the ordinary, without waiting for something extraordinary to happen first.",
            "bn": "এভাবে পড়লে নিদর্শনের দুটি দিক। একদিকে ডুবে যাওয়া জাতি, অন্যদিকে নৌকায় তুলে নেওয়া অল্প কজন। ইবন কাসীরের বর্ণনা অনুযায়ী পরের মানুষেরা তাঁদেরই বংশধর। একই পানি একসঙ্গে হুঁশিয়ারি আর উদ্ধার। সাগর পাড়ি দেওয়া প্রতিটি জাহাজ তাই এক নীরব স্মারক, এমন এক মুক্তির, যা যাত্রীদের জন্মের বহু আগে ঘটে গেছে। ৬৯:১২ আয়াতের মনোযোগী কান সেটাই, যা সাধারণের মধ্যেই এই স্মারক শুনতে পায়। অসাধারণ কিছু ঘটার অপেক্ষায় সে বসে থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Made Ready Beyond the Water",
          "bn": "পানির ওপারে প্রস্তুত শাস্তি"
        },
        "p": [
          {
            "en": "Wa-a'tadna li-z-zalimina 'adhaban aliman: and We have prepared for the wrongdoers a painful punishment. At-Tabari glosses a'tadna as a'dadna, We have made ready. The word speaks of something already prepared, not merely threatened. He reads the wrongdoers as those who disbelieved in Allah and places the punishment in the Hereafter, besides the hastened punishment that had already come upon them in this world. Al-Baghawi says the same in nearly the same words. On this reading the drowning was not the end of their account.",
            "bn": "ওয়া আ'তাদনা লিয্যালিমীনা আযাবান আলীমা: আর আমি যালিমদের জন্য কষ্টদায়ক শাস্তি প্রস্তুত করে রেখেছি। তাবারী 'আ'তাদনা'র অর্থ করেন 'আ'দাদনা', আমি তৈরি করে রেখেছি। শব্দটি এমন কিছুর কথা বলে, যা শুধু হুমকি নয়, আগে থেকেই তৈরি। তাবারীর মতে এখানে যালিম তারাই, যারা আল্লাহকে অস্বীকার করেছে। শাস্তিটা তিনি রাখেন আখিরাতে, দুনিয়াতে তাদের ওপর যে আগাম শাস্তি এসে গেছে তার অতিরিক্ত হিসেবে। বাগাভীও প্রায় একই ভাষায় একই কথা বলেন। এ ব্যাখ্যায় ডুবে মরাতেই তাদের হিসাব শেষ হয়ে যায়নি।"
          },
          {
            "en": "Who, then, are 'the wrongdoers'? Here the commentators part ways. Al-Qurtubi's main reading keeps the word close: the idolaters among the people of Nuh, punished in the Hereafter, and at-Tabari and al-Baghawi likewise tie it to the drowned. But al-Qurtubi also records, under 'it is said', a wider reading: this is My way with every wrongdoer. Al-Muyassar widens it as well: the punishment is for them and for whoever follows their path of denial, on the Day of Resurrection.",
            "bn": "তাহলে 'যালিম' কারা? এখানে তাফসীরকারদের পথ আলাদা হয়। কুরতুবীর মূল ব্যাখ্যা শব্দটিকে কাছেই রাখে: নূহ (আঃ)-এর জাতির মুশরিকরা, যাদের শাস্তি আখিরাতে। তাবারী ও বাগাভীও একে ডুবে যাওয়া লোকদের সঙ্গেই যুক্ত করেন। কিন্তু কুরতুবী 'বলা হয়' কথাটি দিয়ে একটি প্রশস্ত ব্যাখ্যাও উল্লেখ করেন: প্রত্যেক যালিমের সঙ্গে এটাই আমার নিয়ম। মুয়াসসারও অর্থটা প্রশস্ত করে। তার মতে কিয়ামতের দিনের এ শাস্তি তাদের জন্য, আর মিথ্যারোপে যারা তাদের পথ ধরবে তাদের জন্যও।"
          },
          {
            "en": "The verse names 'the wrongdoers' instead of repeating 'them', and the word is wide enough to carry both readings. Read narrowly, it is a verdict on one drowned people. Read broadly, it states a rule that outlasts them. The sources hold both, and this article takes no side between them. On one point all four agree: the punishment prepared lies in the Hereafter, beyond the water.",
            "bn": "আয়াত 'তাদের' কথাটি আবার না বলে বলেছে 'যালিমদের', আর শব্দটি দুই ব্যাখ্যাই ধারণ করার মতো প্রশস্ত। সংকীর্ণ অর্থে পড়লে এটি ডুবে যাওয়া একটি জাতির ওপর রায়। প্রশস্ত অর্থে পড়লে এটি এমন এক নিয়ম, যা তাদের পরেও টিকে থাকে। উৎসগুলোতে দুটি মতই আছে, আর এ লেখা কোনো পক্ষ নেয় না। একটি বিষয়ে চারজনই একমত: প্রস্তুত শাস্তিটি আখিরাতে, পানির ওপারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Signs Were Never the Shortage",
          "bn": "নিদর্শনের কমতি ছিল না"
        },
        "p": [
          {
            "en": "As-Sa'di reads 25:35 to 25:40 as one passage. Allah points to these stories, which He tells at length elsewhere, to warn those being addressed against persisting in denial of their own messenger, lest what struck these nations strike them too. Those nations, he says, were no worse than them, and their messengers were no better than the messenger sent to them. He quotes 54:43: 'Are your disbelievers better than those, or have you immunity in the scriptures?'",
            "bn": "সা'দী ২৫:৩৫ থেকে ২৫:৪০ পর্যন্ত আয়াতগুলোকে একটি অংশ হিসেবে পড়েন। এই কাহিনিগুলো আল্লাহ অন্য জায়গায় বিস্তারিত বলেছেন, এখানে শুধু ইঙ্গিত দিয়েছেন। উদ্দেশ্য, যাদের সম্বোধন করা হচ্ছে তারা যেন নিজেদের রসূলকে মিথ্যা বলায় অটল না থাকে, নইলে এই জাতিগুলোর ওপর যা এসেছিল তা তাদের ওপরও আসবে। সা'দী বলেন, ওই জাতিগুলো এদের চেয়ে খারাপ ছিল না, আর তাদের রসূলরাও এদের কাছে পাঠানো রসূলের চেয়ে উত্তম ছিলেন না। তিনি ৫৪:৪৩ আয়াত উদ্ধৃত করেন: 'তোমাদের কাফিররা কি ওদের চেয়ে ভালো, নাকি আসমানী কিতাবে তোমাদের জন্য অব্যাহতি লেখা আছে?'"
          },
          {
            "en": "Then he names what held them back. It was not a shortage of signs, for enough had come to them to leave no room for doubt. It was that they did not hope for a raising or a resurrection: they did not hope to meet their Lord, nor fear His punishment, and so they held to their stubbornness. The drowned people of Nuh are a sign, but a sign is heeded only by someone who expects to stand before the One who sent it. None of the commentaries consulted here attaches a hadith to this verse.",
            "bn": "এরপর তিনি দেখান, আসলে কী তাদের আটকে রেখেছিল। নিদর্শনের কমতি নয়। তাদের কাছে এত নিদর্শন এসেছিল যে সন্দেহের কোনো অবকাশ ছিল না। আসল কারণ, তারা পুনরুত্থানের, আবার জীবিত হয়ে ওঠার আশা রাখত না। রবের সাক্ষাতের আশা করত না, তাঁর শাস্তিকেও ভয় করত না। তাই জেদ আঁকড়ে রইল। নূহ (আঃ)-এর ডুবে যাওয়া জাতি একটি নিদর্শন। কিন্তু নিদর্শনে কান দেয় সে-ই, যে বিশ্বাস করে, যিনি তা পাঠিয়েছেন তাঁর সামনে একদিন দাঁড়াতে হবে। এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading the Flood Aright",
          "bn": "প্লাবনকে ঠিকভাবে পড়া"
        },
        "p": [
          {
            "en": "One thing must be said without hedging. The verse describes what befell the people of Nuh, who denied the messenger sent to them after long years of warning, and it describes that and nothing more. It gives no one licence to name any living person, nation or community as their heirs, and no ground to read a present-day flood, storm or disaster as Allah's verdict on the people it strikes. That judgement was Allah's alone, about one people, in one story. Whoever turns this sign into a charge against others has read it backwards.",
            "bn": "একটি কথা কোনো দ্বিধা ছাড়াই বলা দরকার। আয়াতটি বর্ণনা করে নূহ (আঃ)-এর জাতির পরিণতি, যারা বহু বছরের সতর্কবাণীর পরও তাদের কাছে পাঠানো রসূলকে মিথ্যা বলেছিল। আয়াত শুধু সেটুকুই বলে, এর বেশি নয়। কোনো জীবিত মানুষ, জাতি বা সম্প্রদায়কে তাদের উত্তরসূরি বলে চিহ্নিত করার অনুমতি এ আয়াত কাউকে দেয় না। আজকের কোনো বন্যা, ঝড় বা দুর্যোগকে আক্রান্ত মানুষদের ওপর আল্লাহর রায় বলে পড়ার ভিত্তিও দেয় না। সে রায় ছিল একমাত্র আল্লাহর, একটি জাতি আর একটি কাহিনিকে ঘিরে। যে এই নিদর্শনকে অন্যদের বিরুদ্ধে অভিযোগ বানায়, সে একে উল্টো পড়েছে।"
          },
          {
            "en": "What the verse does ask is turned inward. It asks whether I accept the truth whole, or only from voices I already like, the very splitting of the messengers that the plural rules out. It asks whether the reminders around me, the ship, the rescue, the ordinary safety of each day, still register as signs. And it asks the question as-Sa'di found at the root of the deniers' refusal: do I actually expect to meet my Lord? The time to answer is the time before the water rises.",
            "bn": "আয়াত যা চায়, তার মুখ নিজের দিকে। প্রশ্ন করে, আমি কি সত্যকে পুরোটা মেনে নিই, নাকি শুধু পছন্দের মানুষের মুখ থেকে এলে তবেই? রসূলদের এভাবে ভাগ করাকেই তো বহুবচনটি নাকচ করে দিয়েছে। প্রশ্ন করে, আমার চারপাশের স্মারকগুলো, জাহাজ, উদ্ধার, প্রতিদিনের সাধারণ নিরাপত্তা, এখনো কি আমার কাছে নিদর্শন হয়ে ধরা দেয়? আর সেই প্রশ্নও করে, যা সা'দী অস্বীকারকারীদের প্রত্যাখ্যানের মূলে খুঁজে পেয়েছেন: আমি কি সত্যিই আমার রবের সাক্ষাতের আশা রাখি? সাড়া দেওয়ার সময় পানি ওঠার আগ পর্যন্তই।"
          }
        ]
      }
    ]
  },
  "25:38": {
    "sections": [
      {
        "h": {
          "en": "The Roll-Call of Ruins",
          "bn": "ধ্বংসের নামগুলো একে একে"
        },
        "p": [
          {
            "en": "The verse before this drowned the people of Nuh (AS) and made them a sign for mankind. Now the list does not stop. And Ad, and Thamud, and the companions of the well, and many generations in between. As-Sa'di reads the whole passage as a warning held up to the deniers of Makka: God gestures at these stories so that those who keep rejecting their own messenger will fear what befell the nations before them. These were peoples they knew, whose accounts had spread and become well known among them.",
            "bn": "এর আগের আয়াতে নূহ (আঃ)-এর জাতিকে ডুবিয়ে মানুষের জন্য নিদর্শন বানানো হয়েছে। এবার তালিকা থামে না। ‘আদ, সামূদ, কূপবাসী, আর এদের মাঝখানের বহু বহু প্রজন্ম। সা’দী গোটা অংশটিকে পড়েন মক্কার অস্বীকারকারীদের জন্য এক সতর্কবার্তা হিসেবে। আল্লাহ এই কাহিনিগুলোর দিকে ইশারা করেন, যাতে যারা নিজেদের রাসূলকে বারবার মিথ্যা বলে যাচ্ছে তারা আগের জাতিগুলোর পরিণতিকে ভয় করে। এরা এমন সব জাতি ছিল যাদের কথা তারা জানত, যাদের ঘটনা তাদের মধ্যে ছড়িয়ে ও প্রসিদ্ধ হয়ে গিয়েছিল।"
          },
          {
            "en": "Some of those ruins the Quraysh did not merely hear about; they walked past them. As-Sa'di notes they saw the traces with their own eyes, like the dwellings of Thamud in al-Hijr and the overturned town showered with stones, passed morning and evening on their trading routes. What stopped them taking the lesson, he adds, was not lack of evidence but that they held no hope of being raised again. The roll-call is aimed less at the dead than at the living who ride past their graves.",
            "bn": "এই ধ্বংসস্তূপের কিছু কুরাইশরা শুধু শুনেই জানত না, তার পাশ দিয়ে হেঁটে যেত। সা’দী বলেন, তারা নিজ চোখে এদের চিহ্ন দেখত, যেমন হিজরে সামূদের ঘরবাড়ি আর পাথরের বৃষ্টিতে উল্টে যাওয়া জনপদ, যার পাশ দিয়ে তারা সকালে-সন্ধ্যায় ব্যবসার পথে যাতায়াত করত। তবু তারা শিক্ষা নিত না। সা’দী যোগ করেন, এর কারণ প্রমাণের অভাব ছিল না, বরং তারা পুনরুত্থানের আশাই রাখত না। তাই এই তালিকা মৃতদের চেয়ে বেশি তাক করা সেই জীবিতদের দিকে, যারা এদের কবরের পাশ দিয়ে চলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "ʿAd and Thamud Once More",
          "bn": "আবারও ‘আদ ও সামূদ"
        },
        "p": [
          {
            "en": "Ad and Thamud stand first because their fall was the best remembered. Al-Qurtubi fills in what the bare names carry: Ad denied Hud (AS) and God destroyed them by the barren wind that bore no rain, and Thamud denied Salih (AS) and were seized by the rajfa, the quaking that shook them to stillness. Ibn Kathir declines to retell either story here, noting that both have already been laid out in other places, such as Surat al-Araf, so there is no need to repeat them.",
            "bn": "তালিকায় ‘আদ ও সামূদ সবার আগে, কারণ এদের পতনই সবচেয়ে বেশি মনে ছিল। খালি নাম দুটি যা বহন করে, কুরতুবী তা খুলে বলেন। ‘আদ হূদ (আঃ)-কে মিথ্যা বলেছিল, আর আল্লাহ তাদের ধ্বংস করেন এমন এক বন্ধ্যা ঝড়ে যা কোনো বৃষ্টি বয়ে আনেনি। সামূদ সালিহ (আঃ)-কে মিথ্যা বলেছিল, আর তাদের ধরে ফেলে রাজফা, সেই ভূকম্পন যা তাদের নিথর করে দেয়। ইবন কাসীর এখানে কোনো কাহিনি আবার বলতে চান না। তিনি বলেন, দুটোই সূরা আ‘রাফসহ একাধিক জায়গায় বিস্তারিত এসেছে, তাই পুনরাবৃত্তির দরকার নেই।"
          },
          {
            "en": "The brevity is itself the argument. These are not obscure peoples dug up to frighten anyone; they are the standard warnings of the Arabs, whose ruins and reputations the listeners already carried. By setting Ad and Thamud at the head of the list, the verse tells the deniers of Makka that they stand in a long line. The outcome of denial is not a fresh threat but a settled record, and they are next in that record unless they turn back.",
            "bn": "এই সংক্ষিপ্ততাই আসল যুক্তি। এরা ভয় দেখানোর জন্য খুঁড়ে আনা অচেনা কোনো জাতি নয়। এরা আরবদের চিরচেনা সতর্ক-কাহিনি; এদের ধ্বংসস্তূপ শ্রোতারা চিনত, এদের কথা আগে থেকেই জানত। ‘আদ ও সামূদকে তালিকার শুরুতে বসিয়ে আয়াত মক্কার অস্বীকারকারীদের জানিয়ে দেয়, তারা এক দীর্ঘ সারিতে দাঁড়িয়ে আছে। অস্বীকারের পরিণতি নতুন কোনো হুমকি নয়, এ এক প্রতিষ্ঠিত ইতিহাস। ফিরে না এলে সেই ইতিহাসের পরের পাতায় তাদেরই নাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Were the People of Rass",
          "bn": "কূপবাসী আসলে কারা"
        },
        "p": [
          {
            "en": "With the third name the ground turns uncertain. At-Tabari opens by saying the interpreters differed over the companions of ar-Rass, and he sets their views side by side rather than choosing quickly. Some held they were a people of a village of Thamud, a reading he traces through Ibn Jurayj to Ibn Abbas. Others said ar-Rass was a village in al-Yamama called al-Falaj, on the authority of Qatadah. Others again, from Ikrimah, said they were a people who cast their own prophet down into a well.",
            "bn": "তৃতীয় নামে এসে পায়ের নিচের মাটি নড়বড়ে হয়ে যায়। তাবারী শুরুতেই বলেন, কূপবাসীদের নিয়ে ব্যাখ্যাকারেরা মতভেদ করেছেন, আর তিনি তাড়াহুড়ো করে একটা বেছে না নিয়ে মতগুলো পাশাপাশি সাজিয়ে দেন। কেউ বলেছেন, এরা ছিল সামূদের কোনো এক জনপদের লোক। এই মত তিনি ইবন জুরাইজের সূত্রে ইবন আব্বাস পর্যন্ত টানেন। কেউ বলেছেন, রাস ছিল ইয়ামামার আল-ফালজ নামের এক জনপদ, কাতাদার বরাতে। আবার কেউ ইকরিমার সূত্রে বলেছেন, এরা ছিল এমন এক জাতি যারা নিজেদের নবীকে কূপের ভেতর ফেলে দিয়েছিল।"
          },
          {
            "en": "Al-Qurtubi widens the field. From Kab and others he reports they were the people of Ya-Sin, the townsfolk of Antioch, and that ar-Rass was the well there in which they killed Habib the Carpenter, the believer of that surah. From Ali (RA) he carries a view that they worshipped a pine tree, killed the prophet who cursed it, cast him in a well, and were burned by a black cloud. From Wahb ibn Munabbih he reports they were herdsmen at a well to whom Shuayb (AS) was sent, and when they persisted the well caved in upon them.",
            "bn": "কুরতুবী পরিসরটা আরও বাড়ান। কা‘ব ও অন্যদের সূত্রে তিনি বলেন, এরা ছিল ইয়াসীনের লোক, আন্তাকিয়ার অধিবাসী, আর রাস ছিল সেই কূপ যেখানে তারা সূরা ইয়াসীনের মুমিন হাবীব নাজ্জারকে হত্যা করেছিল। আলী (রাঃ)-এর সূত্রে তিনি আনেন এক মত যে এরা এক সনোবর গাছের পূজা করত, গাছটির উপর বদদোয়াকারী নবীকে হত্যা করে কূপে ফেলে দেয়, আর এক কালো মেঘ এসে তাদের পুড়িয়ে দেয়। ওয়াহব ইবন মুনাব্বিহের সূত্রে তিনি বলেন, এরা ছিল কূপের ধারে থাকা পশুপালক, যাদের কাছে শু‘আইব (আঃ)-কে পাঠানো হয়, আর তারা গোঁ ধরে থাকলে কূপ ধসে তাদের গিলে ফেলে।"
          },
          {
            "en": "Al-Baghawi gathers much the same spread and adds another: Said ibn Jubayr's report that their prophet was named Hanzala ibn Safwan, whom they killed. Some, he says, held they were a remnant of Thamud, and that ar-Rass is the abandoned well named in Surat al-Hajj (22:45). The sheer number of accounts is the real finding. When the reports fan out this widely, no single one of them can be leaned on, and the honest reader notices that the disagreement is itself the state of the knowledge.",
            "bn": "বাগাভীও প্রায় একই মতগুলো জড়ো করেন, সঙ্গে আরেকটি যোগ করেন। সা‘ঈদ ইবন জুবাইরের বর্ণনায় তাদের নবীর নাম ছিল হানজালা ইবন সাফওয়ান, যাঁকে তারা হত্যা করেছিল। তিনি আরও বলেন, কারও কারও মতে এরা ছিল সামূদের অবশিষ্টাংশ, আর রাস হলো সূরা হজ্জে (২২:৪৫) উল্লিখিত সেই পরিত্যক্ত কূপ। আসলে বর্ণনার এই সংখ্যাধিক্যই সবচেয়ে বড় কথা। বর্ণনাগুলো যখন এত দিকে ছড়িয়ে যায়, তখন কোনো একটির উপর ভর করা যায় না। সৎ পাঠক বুঝতে পারেন, এই মতভেদটাই এ বিষয়ে জ্ঞানের প্রকৃত অবস্থা।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Word Rass Carries",
          "bn": "রাস শব্দ যা বহন করে"
        },
        "p": [
          {
            "en": "Under the noise of the stories, one thing stays steady: the word itself. At-Tabari, al-Qurtubi and al-Baghawi agree that in the speech of the Arabs ar-Rass is an unlined well, one not built up with stone, and more broadly any dug-out thing, a well, a grave, a mine. Its plural is risas, and the verb rassa means to bury or to sink something down into such a pit. Every rival account, however far apart, keeps this one image at its centre.",
            "bn": "কাহিনির এই কোলাহলের নিচে একটা জিনিস স্থির থাকে, শব্দটা নিজেই। তাবারী, কুরতুবী ও বাগাভী একমত যে আরবদের ভাষায় রাস মানে বাঁধানো নয় এমন কূপ, পাথরে গাঁথা হয়নি এমন কুয়ো, আর আরও ব্যাপক অর্থে যেকোনো খোঁড়া জিনিস, কূপ, কবর কিংবা খনি। এর বহুবচন রিসাস, আর রাসসা ক্রিয়ার মানে এমন গর্তে পুঁতে দেওয়া বা নামিয়ে দেওয়া। প্রতিটি প্রতিদ্বন্দ্বী বর্ণনা যত দূরেই থাকুক, এই একটি ছবিকেই কেন্দ্রে রাখে।"
          },
          {
            "en": "That is why at-Tabari settles, tentatively, on the plainest reading: that they were simply a people who lived by a well. He rests this not on any of the competing tales but on the meaning of the name, which fixes them to a pit and nothing more. The lesson of his method is worth as much as the result. Where the reports cannot be reconciled, he returns to the word and refuses to manufacture a certainty the sources do not give.",
            "bn": "এ কারণেই তাবারী দ্বিধাভরে সবচেয়ে সহজ পাঠে থিতু হন, এরা ছিল কেবল কূপের ধারে বাস করা এক জাতি। এই সিদ্ধান্ত তিনি কোনো প্রতিদ্বন্দ্বী কাহিনির উপর নয়, নামটির অর্থের উপর দাঁড় করান, যা তাদের একটি গর্তের সঙ্গে বেঁধে দেয়, এর বেশি নয়। তাঁর পদ্ধতির শিক্ষা ফলাফলের মতোই দামি। যেখানে বর্ণনাগুলো মেলানো যায় না, সেখানে তিনি শব্দের কাছে ফিরে যান, আর সূত্র যে নিশ্চয়তা দেয় না তা বানিয়ে তুলতে অস্বীকার করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name the Sources Leave Open",
          "bn": "যে পরিচয় সূত্র খোলা রাখে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an states the limit outright. Neither the Quran nor any sound tradition describes these people in any detail, and whatever is reported about them comes through Israelite narrations that do not agree among themselves. Its own guess is modest, that they were most likely a remnant of Thamud who had settled near a well. As for how they were punished, it says plainly that neither the Quran nor any tradition records it. The text names them and stops.",
            "bn": "মাআরিফুল কুরআন সীমাটা সোজাসুজি বলে দেয়। কুরআন বা কোনো নির্ভরযোগ্য বর্ণনা এই জাতির বিস্তারিত বিবরণ দেয়নি। তাদের নিয়ে যা কিছু বলা হয়, তা এসেছে ইসরাইলি বর্ণনা থেকে, আর সেসব বর্ণনা একটির সঙ্গে আরেকটি মেলে না। মাআরিফের নিজের অনুমানও সংযত: সম্ভবত এরা ছিল সামূদের অবশিষ্টাংশ, যারা কোনো কূপের কাছে বসতি গেড়েছিল। তাদের শাস্তি কীভাবে হয়েছিল, সে ব্যাপারে মাআরিফ স্পষ্ট বলে দেয় যে কুরআন বা কোনো বর্ণনায় তা নেই। কুরআন তাদের নাম নেয়, তারপর থেমে যায়।"
          },
          {
            "en": "At-Tabari, for his part, leaned towards identifying them with the companions of the ditch mentioned in Surat al-Buruj, since he knew of no other people in the Book with a story built around a dug pit. Yet he held even this loosely. Both he and al-Qurtubi rejected the identification drawn from the report of the buried prophet, because the Quran says ar-Rass were destroyed, while in that report the people repented and believed. The responsible course is to leave the name open.",
            "bn": "তাবারী নিজে অবশ্য এদের সূরা বুরূজে উল্লিখিত গর্তের অধিবাসীদের সঙ্গে মিলিয়ে দেখার দিকে ঝোঁকেন, কারণ কুরআনে খোঁড়া গর্ত ঘিরে কাহিনি আছে এমন আর কোনো জাতির কথা তাঁর জানা ছিল না। তবু তিনি এটিও আলগাভাবে ধরেন। তিনি ও কুরতুবী দুজনেই কূপে পুঁতে ফেলা নবীর বর্ণনা থেকে টানা পরিচয় বাতিল করেন, কারণ কুরআন বলে রাসবাসীদের ধ্বংস করা হয়েছিল, অথচ সেই বর্ণনায় জাতিটি তওবা করে ঈমান আনে। দায়িত্বশীল পথ হলো নামটি খোলা রাখা।"
          }
        ]
      },
      {
        "h": {
          "en": "Generations Only God Numbers",
          "bn": "যুগগুলো শুধু আল্লাহ জানেন"
        },
        "p": [
          {
            "en": "After the named nations comes the phrase that dwarfs them all: and many generations in between. Al-Qurtubi glosses these as nations known to no one but God, ranged between the peoples already listed. Al-Muyassar says the same in a line, that they are past anyone's counting but God's. The verse has just recited the famous ruins, and now it gestures at a far larger crowd of the forgotten, peoples who rose and were undone and left not even a name for the Quran to record.",
            "bn": "নামধারী জাতিগুলোর পর আসে সেই কথাটা যা এদের সবাইকে ছাপিয়ে যায়, আর এদের মাঝখানের বহু প্রজন্ম। কুরতুবী এদের ব্যাখ্যা করেন এমন সব জাতি হিসেবে যাদের আল্লাহ ছাড়া কেউ জানে না, যারা আগে উল্লিখিত জাতিগুলোর মাঝখানে ছিল। মুয়াসসার এক লাইনে একই কথা বলে, এদের সংখ্যা আল্লাহ ছাড়া আর কারও গোনার বাইরে। আয়াত এইমাত্র প্রসিদ্ধ ধ্বংসস্তূপগুলোর নাম নিল, আর এখন ইশারা করছে বিস্মৃতদের আরও বিশাল এক ভিড়ের দিকে, যারা উঠে এসেছিল, নিশ্চিহ্ন হয়েছিল, আর কুরআনের লিপিবদ্ধ করার মতো একটা নামও রেখে যায়নি।"
          },
          {
            "en": "The word for these generations is qurun, the plural of qarn, and the commentators pause on what a qarn is. Ibn Kathir reports that some fixed it at 120 years, others at 100, or 80, or 40; at-Tabari carries a report of 70 and another of 40. Ibn Kathir judges the soundest view to be that a qarn is not a fixed span of years at all, but a body of people who are each other's contemporaries; when they pass and others succeed them, that is the next qarn.",
            "bn": "এই প্রজন্মগুলোর জন্য ব্যবহৃত শব্দ কুরূন, যা কারন-এর বহুবচন, আর ব্যাখ্যাকারেরা থামেন কারন মানে কী তা নিয়ে। ইবন কাসীর জানান, কেউ একে ধরেছেন ১২০ বছর, কেউ ১০০, কেউ ৮০, কেউ ৪০ বছর। তাবারী আনেন ৭০-এর এক বর্ণনা আর ৪০-এর আরেকটি। ইবন কাসীরের মতে সবচেয়ে সহিহ মত হলো, কারন কোনো নির্দিষ্ট বছরের হিসাব নয়, বরং একে অপরের সমসাময়িক একদল মানুষ। এরা চলে গেলে অন্যরা এদের জায়গা নেয়, সেটাই পরের কারন।"
          },
          {
            "en": "For that meaning Ibn Kathir cites a hadith found in the two Sahih collections. In Sahih al-Bukhari the Prophet ﷺ says, The best people are those living in my generation, and then those who will follow them, and then those who will follow the latter. The grading is sound, since al-Bukhari placed it in his Sahih. The report praises the best of the generations while the verse counts the ruined ones, yet the shared word does one job here: it settles that a qarn is a living generation of people, not a bare span of years.",
            "bn": "এই অর্থের পক্ষে ইবন কাসীর দুই সহিহ গ্রন্থে থাকা এক হাদিস উদ্ধৃত করেন। সহিহ বুখারিতে নবী ﷺ বলেন, সর্বোত্তম মানুষ আমার প্রজন্মের লোকেরা, তারপর যারা তাদের পরে আসবে, তারপর যারা তাদের পরে আসবে। এর মান সহিহ, কারণ বুখারি একে তাঁর সহিহ গ্রন্থে রেখেছেন। হাদিসটি সর্বোত্তম প্রজন্মগুলোর প্রশংসা করে, আর আয়াত গোনে ধ্বংস হওয়া প্রজন্মগুলোকে। তবু দুটোতে একই শব্দ থাকায় এখানে একটা কাজ হয়: বোঝা যায়, কারন মানে একই সময়ে বেঁচে থাকা একদল মানুষ, নিছক কতগুলো বছর নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Report of the Lone Believer",
          "bn": "একলা ঈমান আনা বান্দার কথা"
        },
        "p": [
          {
            "en": "One long narration hovers over this verse and needs handling with care. At-Tabari, al-Qurtubi and Ibn Kathir all relay a report, sent down through Muhammad ibn Kab al-Qurazi, that the Prophet ﷺ said the first person to enter Paradise on the Day of Rising is a black slave. A prophet was sent to a village and none believed but that slave; the people dug a well, threw the prophet in, and sealed it with a great rock; the slave secretly fed him, until God cast him into sleep for fourteen years, after which the people relented, drew the prophet out, and believed.",
            "bn": "এই আয়াত ঘিরে একটি দীর্ঘ বর্ণনা চালু আছে, যা সাবধানে সামলানো দরকার। তাবারী, কুরতুবী ও ইবন কাসীর সবাই মুহাম্মাদ ইবন কা‘ব আল-কুরাজীর সূত্রে একটি বর্ণনা আনেন যে নবী ﷺ বলেছেন, কিয়ামতের দিন সবার আগে জান্নাতে ঢুকবে এক কালো গোলাম। এক নবীকে এক জনপদে পাঠানো হয়েছিল, সেই গোলাম ছাড়া কেউ ঈমান আনেনি। লোকেরা কূপ খুঁড়ে নবীকে তাতে ফেলে বড় এক পাথর দিয়ে মুখ বন্ধ করে দেয়। গোলামটি লুকিয়ে তাঁকে খাবার দিত। এরপর আল্লাহ তাকে চৌদ্দ বছরের ঘুমে ফেলে দেন, তারপর লোকেরা নরম হয়ে নবীকে বের করে আনে আর ঈমান আনে।"
          },
          {
            "en": "But the report cannot bear much weight. Ibn Kathir marks it as carrying strangeness and rejected material, and says it may hold an interpolation; it is a mursal narration, missing the link to a Companion, and so not a sound hadith attached to the verse. At-Tabari and al-Qurtubi make a further point: these cannot be the companions of ar-Rass at all, because the Quran says ar-Rass were destroyed, while in this story the people repented and were saved. It is a loose narration, not a settled comment on this verse.",
            "bn": "তবে এই বর্ণনার উপর বেশি ভার দেওয়া যায় না। ইবন কাসীর বলেন, এতে গারাবা ও নাকারা, অর্থাৎ অদ্ভুত ও আপত্তিকর কথা আছে, আর হয়তো কোনো বর্ণনাকারীর নিজের কথা এতে ঢুকে পড়েছে (ইদরাজ)। বর্ণনাটি মুরসাল, অর্থাৎ সনদে সাহাবির নাম নেই। তাই এটি আয়াতের সঙ্গে যুক্ত কোনো সহিহ হাদিস নয়। তাবারী ও কুরতুবী আরেকটি কথা বলেন: এরা কোনোভাবেই কূপবাসী হতে পারে না। কারণ কুরআন বলছে রাসবাসীদের ধ্বংস করা হয়েছিল, অথচ এই কাহিনিতে জাতিটি তওবা করে রক্ষা পায়। কাজেই এটি একটি আলগা বর্ণনা, এই আয়াতের প্রতিষ্ঠিত ব্যাখ্যা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Ruins as Warning, Not Warrant",
          "bn": "ধ্বংসস্তূপ সতর্কবার্তা, সনদ নয়"
        },
        "p": [
          {
            "en": "One thing must be said plainly, in case the roll-call is misused. The verse describes peoples whom God destroyed for denying His messengers, and it describes exactly that and nothing more. Their ruin was God's own judgement, carried out by His decree upon nations long gone. It hands no living person or community a warrant to raise a hand against anyone, nor a licence to name any present group the heirs of Ad or Thamud. To read a threat against neighbours into it is to abuse it.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার, পাছে এই তালিকার অপব্যবহার হয়। আয়াত এমন জাতিদের কথা বলে, যাদের আল্লাহ তাঁর রাসূলদের মিথ্যা বলার কারণে ধ্বংস করেছেন, আর ঠিক সেটুকুই বলে, এর বেশি কিছু নয়। তাদের ধ্বংস ছিল আল্লাহর নিজের বিচার, বহু আগে চলে যাওয়া জাতিদের উপর তাঁর হুকুমে কার্যকর। কোনো জীবিত মানুষ বা সম্প্রদায়কে আয়াত কারও গায়ে হাত তোলার সনদ দেয় না, আর কোনো বর্তমান দলকে ‘আদ বা সামূদের উত্তরসূরি বলে দাগিয়ে দেওয়ার অনুমতিও দেয় না। এ আয়াত থেকে প্রতিবেশীর বিরুদ্ধে হুমকি বের করা মানে আয়াতের অপব্যবহার করা।"
          },
          {
            "en": "What the verse does license is reflection on oneself. As-Sa'di draws the working lesson: these nations were no worse by nature than the deniers of Makka, and their messengers no lesser than the one now among them. What condemned them was that they met clear signs while holding no expectation of being raised and judged. The ruins are set out so that the one who passes them will fear the same end and turn before it is fixed upon him.",
            "bn": "আয়াত যে কাজের অনুমতি দেয়, তা হলো নিজের দিকে ফিরে তাকানো। সা’দী এখান থেকে কাজের শিক্ষাটা বের করে আনেন: এই জাতিগুলো স্বভাবে মক্কার অস্বীকারকারীদের চেয়ে খারাপ ছিল না, আর তাদের রাসূলরাও এখন এদের মাঝে থাকা রাসূলের চেয়ে ছোট ছিলেন না। তাদের সর্বনাশ ডেকে এনেছিল একটাই জিনিস: স্পষ্ট নিদর্শন সামনে পেয়েও তারা পুনরুত্থান ও হিসাবের কোনো আশা রাখত না। ধ্বংসস্তূপগুলো এজন্যই সাজিয়ে রাখা, যাতে যে এদের পাশ দিয়ে যায় সে একই পরিণতির ভয় পায়, আর সেই পরিণতি তার উপর স্থির হয়ে যাওয়ার আগেই ফিরে আসে।"
          },
          {
            "en": "The generations only God can number carry the sharpest edge. Whole peoples rose, refused, and vanished so completely that the Quran keeps no record of them beyond the crowd. To be forgotten is not rare; it is the ordinary end of those who will not listen. The verse invites me to walk past the wreckage of the deaf as one who might yet hear, treating the ruins as a mirror and not a museum, and to turn while my own name is still unwritten in that list.",
            "bn": "যে প্রজন্মগুলো কেবল আল্লাহ গুনতে পারেন, তাদের ধারটাই সবচেয়ে তীক্ষ্ণ। গোটা জাতি উঠে এসেছে, অস্বীকার করেছে, আর এমন নিঃশেষে মিলিয়ে গেছে যে কুরআন সেই ভিড় ছাড়া তাদের কোনো হিসাব রাখে না। বিস্মৃত হয়ে যাওয়া বিরল কিছু নয়, যারা শুনতে চায় না তাদের এটাই সাধারণ পরিণতি। আয়াত আমাকে ডাকে বধিরদের ধ্বংসাবশেষের পাশ দিয়ে এমন একজন হয়ে হাঁটতে যে হয়তো এখনো শুনতে পারে। ধ্বংসস্তূপকে জাদুঘর নয়, আয়না বলে দেখতে, আর সেই তালিকায় নিজের নাম লেখা হওয়ার আগেই ফিরে আসতে।"
          }
        ]
      }
    ]
  },
  "25:41": {
    "sections": [
      {
        "h": {
          "en": "From the Ruins to Makkah",
          "bn": "ধ্বংসস্তূপ থেকে মক্কায়"
        },
        "p": [
          {
            "en": "The preceding verses are a roll-call. Musa and Harun (AS) are sent and those who denied them destroyed, the people of Nuh (AS) are drowned, and then come 'Ad, Thamud, the people of ar-Rass and many generations between them (25:35 to 25:39). Verse 25:40 brings the list to the Makkans' own road: they have passed the town that was rained on with a rain of evil. At-Tabari explains why the sight did not move them. They denied, he says, not because they had not seen it, but because they did not fear any raising after death.",
            "bn": "এ আয়াতের আগের আয়াতগুলো যেন নাম ধরে ডাকা এক তালিকা। মূসা ও হারূন (আঃ)-কে পাঠানো হলো, আর যারা তাঁদের অস্বীকার করল তারা ধ্বংস হলো। নূহ (আঃ)-এর জাতি ডুবে গেল। তারপর আদ, সামূদ, কূপবাসী আর তাদের মাঝের বহু প্রজন্ম (২৫:৩৫ থেকে ২৫:৩৯)। ২৫:৪০ আয়াত তালিকাটাকে মক্কাবাসীর নিজেদের চলার পথে এনে দাঁড় করায়। যে জনপদে অকল্যাণের বৃষ্টি বর্ষিত হয়েছিল, তারা তো তার পাশ দিয়েই যাতায়াত করে। দৃশ্যটা কেন তাদের নাড়া দিল না, তাবারী তার কারণ বলেন। না দেখার কারণে তারা অস্বীকার করেনি। অস্বীকার করেছে, কারণ মৃত্যুর পর আবার ওঠানো হবে, এই ভয় তাদের ছিল না।"
          },
          {
            "en": "Our verse is where the passage turns from those peoples to the Prophet ﷺ himself. At-Tabari opens it as Allah's words to His Prophet: when these polytheists, whose stories I have related to you, see you. It is eleven words in Arabic, wa-idha ra'awka in yattakhidhunaka illa huzuwan, a-hadha alladhi ba'atha Allahu rasulan, and it falls into two halves. The first describes what they make of him; the second quotes what they say. Their speech runs on into the next verse.",
            "bn": "আমাদের আয়াতে এসে আলোচনা ওই জাতিগুলো থেকে ঘুরে সরাসরি নবী ﷺ-এর দিকে ফেরে। তাবারী আয়াতটি শুরু করেন নবীর প্রতি আল্লাহর সম্বোধন হিসেবে: যে মুশরিকদের কাহিনি আমি তোমাকে শুনিয়েছি, তারা যখন তোমাকে দেখে। আরবিতে আয়াতটি ১১ শব্দের: ওয়া ইযা রাআওকা ইন ইয়াত্তাখিযূনাকা ইল্লা হুযুওয়া, আহাযাল্লাযী বাআসাল্লাহু রসূলা। এর দুটি ভাগ। প্রথম ভাগ জানায় তারা তাঁকে কী বানিয়ে নেয়। দ্বিতীয় ভাগে তাদের মুখের কথা উদ্ধৃত। তাদের কথার বাকিটা আসে পরের আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing but an Object of Jest",
          "bn": "শুধুই ঠাট্টার বস্তু"
        },
        "p": [
          {
            "en": "In yattakhidhunaka illa huzuwan. Al-Baghawi glosses the particle in as ma, not, so the clause is a negation closed by illa, except: they do not take you except as huzuw. He reads huzuw as mahzu'an bihi, something laughed at. At-Tabari puts it as sukhriyya yaskharuna minka, a mockery with which they mock you, and al-Jalalayn's English has an object of derision. The shape of the clause leaves him a single role in their eyes. Whatever else he is, when they look at him they see a joke.",
            "bn": "ইন ইয়াত্তাখিযূনাকা ইল্লা হুযুওয়া। বাগাভী বলেন, এখানে ইন মানে মা, অর্থাৎ না। তাহলে বাক্যটি একটি নেতিবাচক কথা, যা ইল্লা দিয়ে শেষ হয়: তারা তোমাকে হুযু ছাড়া আর কিছু গণ্য করে না। হুযুর অর্থ তিনি করেন মাহযূউন বিহী, যাকে নিয়ে হাসাহাসি করা হয়। তাবারীর ভাষায়, সুখরিয়্যা ইয়াসখারূনা মিনকা, এমন বিদ্রূপ যা দিয়ে তারা তোমাকে নিয়ে মশকরা করে। জালালাইনের ইংরেজি অনুবাদে আছে উপহাসের পাত্র। বাক্যের গড়নই তাঁকে তাদের চোখে একটিমাত্র ভূমিকায় বেঁধে দেয়। তিনি আর যা-ই হোন, তারা তাঁর দিকে তাকিয়ে দেখে শুধু তামাশার খোরাক।"
          },
          {
            "en": "Al-Qurtubi pauses on the grammar of idha, when. Its answer, he says, is in yattakhidhunaka itself, since the sense is simply they take you. He then records a second view under wa-qila, it is said: the answer has been left out, and it is qalu or yaquluna, they said or they say, so that the words about mockery stand as an aside before the quoted question. Either way, the verse ties the mockery to the bare sight of him. It is idha ra'awka, when they see you, before he has said anything at all.",
            "bn": "কুরতুবী একটু থামেন ইযা, অর্থাৎ যখন, শব্দটির ব্যাকরণে। তিনি বলেন, এর জবাব হলো ইয়াত্তাখিযূনাকা নিজেই, কারণ অর্থ দাঁড়ায় সোজা: তারা তোমাকে গণ্য করে। এরপর তিনি 'বলা হয়' কথাটি দিয়ে দ্বিতীয় একটি মত আনেন। সে মতে জবাবটা উহ্য রাখা হয়েছে, আর তা হলো কালূ বা ইয়াকূলূন, তারা বলল বা তারা বলে। তখন ঠাট্টার কথাটা উদ্ধৃত প্রশ্নের আগে এক মাঝখানের মন্তব্য হয়ে দাঁড়ায়। যেভাবেই পড়া হোক, আয়াতটি ঠাট্টাকে জুড়ে দেয় তাঁকে শুধু দেখতে পাওয়ার সঙ্গে। ইযা রাআওকা, যখন তারা তোমাকে দেখে, তিনি কিছু বলার আগেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question Meant to Belittle",
          "bn": "ছোট করার জন্য প্রশ্ন"
        },
        "p": [
          {
            "en": "Then the quoted words: a-hadha alladhi ba'atha Allahu rasulan, is this the one whom Allah has sent as a messenger? Al-Qurtubi names the force of the opening a. It is an interrogative in the sense of taqrir and ihtiqar, a question that asserts and belittles at once. He parses the rest as well: a pronoun is understood, ba'athahu, sent him, and rasulan is a hal, a state, so the sense is sent him as one dispatched. He allows a second parsing in which rasulan is a verbal noun, meaning risala, a message.",
            "bn": "তারপর উদ্ধৃত কথাটি: আহাযাল্লাযী বাআসাল্লাহু রসূলা, এ-ই কি সেই লোক, যাকে আল্লাহ রসূল করে পাঠিয়েছেন? শুরুর 'আ' অক্ষরটির কাজ কী, কুরতুবী তা বলে দেন। এটি প্রশ্নবোধক, তবে তাকরীর আর ইহতিকারের অর্থে, অর্থাৎ এমন প্রশ্ন যা একই সঙ্গে কিছু সাব্যস্ত করে আর তুচ্ছ করে। বাকি অংশের ব্যাকরণও তিনি খোলেন। একটি সর্বনাম উহ্য আছে, বাআসাহু, তাঁকে পাঠিয়েছেন। আর রসূলা হলো হাল, অবস্থাবাচক, ফলে অর্থ দাঁড়ায়: প্রেরিত হিসেবে তাঁকে পাঠিয়েছেন। দ্বিতীয় আরেকটি বিশ্লেষণও তিনি মেনে নেন, যেখানে রসূলা ক্রিয়াবাচক বিশেষ্য, অর্থ রিসালা, বার্তা।"
          },
          {
            "en": "The other commentators fill in what the mockers left implied. At-Tabari supplies ilayna, to us, and min bayni khalqihi, from among His creation: has God sent this man to us, out of all His creatures? Al-Muyassar adds the word claims: is this the man who claims that Allah sent him to us as a messenger? Al-Jalalayn has as he is wont to claim, and explains the tone as contempt, treating him as unworthy of being a messenger. Both make plain that the speakers do not grant what their own sentence seems to say.",
            "bn": "বিদ্রূপকারীরা যা না বলে রেখে দিয়েছিল, অন্য তাফসীরকারেরা তা পূরণ করে দেন। তাবারী যোগ করেন ইলাইনা, আমাদের কাছে, আর মিন বাইনি খালকিহী, তাঁর সৃষ্টির মধ্য থেকে। অর্থাৎ, এত সৃষ্টির মাঝে আল্লাহ কি একেই আমাদের কাছে রসূল করে পাঠালেন? মুয়াসসার জুড়ে দেয় 'দাবি করে' কথাটি: এ-ই কি সেই লোক, যে দাবি করে আল্লাহ তাকে আমাদের কাছে রসূল করে পাঠিয়েছেন? জালালাইনেও আছে, যেমন সে দাবি করে থাকে। সুরটা তাচ্ছিল্যের, তাঁকে রসূল হওয়ার অযোগ্য ভেবে। মুয়াসসার আর জালালাইন দুটিই স্পষ্ট করে দেয়, নিজেদের বাক্য যা বলছে বলে মনে হয়, বক্তারা আসলে তা মানে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Name Two Commentators Give",
          "bn": "দুই তাফসীরে যার নাম আসে"
        },
        "p": [
          {
            "en": "Two of the commentaries fetched here attach the verse to a named man. Al-Qurtubi writes that it came down concerning Abu Jahl, who used to say to the Prophet ﷺ in mockery: is this the one whom Allah sent as a messenger? Al-Baghawi gives the same name and adds a scene: when Abu Jahl passed the Messenger of Allah ﷺ in the company of his friends, he would say it mockingly. Neither gives a chain of narrators for the report in the fetched text, and at-Tabari, Ibn Kathir, as-Sa'di and al-Muyassar name no one.",
            "bn": "এখানে সংগৃহীত তাফসীরগুলোর মধ্যে দুটি আয়াতটিকে নির্দিষ্ট এক ব্যক্তির সঙ্গে জোড়ে। কুরতুবী লেখেন, আয়াতটি নাযিল হয়েছে আবু জাহলের ব্যাপারে। সে নবী ﷺ-কে ঠাট্টা করে বলত: এ-ই কি সেই লোক, যাকে আল্লাহ রসূল করে পাঠিয়েছেন? বাগাভীও একই নাম আনেন, সঙ্গে একটা দৃশ্যও দেন। আবু জাহল যখন সঙ্গীদের নিয়ে রসূলুল্লাহ ﷺ-এর পাশ দিয়ে যেত, তখন বিদ্রূপের সুরে কথাটা বলত। এ আয়াতের জন্য সংগৃহীত লেখায় তাঁদের কেউই বর্ণনাটির সনদ দেননি। আর তাবারী, ইবন কাসীর, সা'দী ও মুয়াসসার কারও নাম নেন না।"
          },
          {
            "en": "Even read as the occasion, the name marks where the verse came down, not how far it reaches. Its verbs are plural, they see you, they take you, and at-Tabari speaks of these polytheists, as-Sa'di of those who denied him, resisted the signs of Allah and were arrogant in the land. The verse describes what the text describes: the conduct of particular deniers toward the Prophet ﷺ in his own lifetime. It licenses nothing against any living person or community, nor a warrant to pin the name Abu Jahl on anyone today.",
            "bn": "বর্ণনাটিকে নাযিলের উপলক্ষ ধরে নিলেও নামটি শুধু জানায় আয়াত কোথায় নেমেছিল, আয়াতের পরিধি কতদূর তা নয়। আয়াতের ক্রিয়াগুলো বহুবচনে: তারা তোমাকে দেখে, তারা তোমাকে গণ্য করে। তাবারী বলেন 'এই মুশরিকেরা'। সা'দী বলেন তাদের কথা, যারা তাঁকে মিথ্যা বলেছিল, আল্লাহর আয়াতের বিরোধিতা করেছিল আর পৃথিবীতে অহংকার দেখিয়েছিল। আয়াতটি তা-ই বর্ণনা করে, যা তার শব্দে আছে: নবী ﷺ-এর জীবদ্দশায় নির্দিষ্ট কিছু অস্বীকারকারীর আচরণ, তাঁর প্রতি। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজ কারও গায়ে আবু জাহলের নাম সেঁটে দেওয়ার অধিকারও কাউকে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Mocked Before, Answered Before",
          "bn": "আগের রসূলদের ভাগেও বিদ্রূপ"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the verse beside its twin. In 21:36 the Qur'an says: and when those who disbelieve see you, they take you not except in ridicule, saying, is this the one who mentions your gods? The opening words are nearly identical; only the quoted taunt differs. There, Ibn Kathir says, they meant him with fault and deficiency. Here they spoke 'ala sabil at-tanaqqus wa'l-izdira', by way of belittling and contempt, and he adds a curse on them, qabbahahum Allah.",
            "bn": "ইবন কাসীর আয়াতটিকে পড়েন তার যমজ আয়াতের পাশে রেখে। ২১:৩৬ আয়াতে কুরআন বলে: কাফিররা যখন তোমাকে দেখে, তখন তারা তোমাকে শুধু উপহাসের পাত্র বানায়, আর বলে, এ-ই কি সেই লোক, যে তোমাদের দেবতাদের কথা তোলে? শুরুর শব্দগুলো প্রায় হুবহু একই, তফাত শুধু উদ্ধৃত খোঁটায়। ইবন কাসীর বলেন, সেখানে তারা তাঁকে দোষ আর ত্রুটির খোঁটা দিত। আর এখানে কথাটা বলেছিল আলা সাবীলিত তানাক্কুসি ওয়াল ইযদিরা, অর্থাৎ ছোট করা আর অবজ্ঞার পথে। সঙ্গে তিনি তাদের প্রতি বদদোয়া জুড়ে দেন: কাব্বাহাহুমুল্লাহ।"
          },
          {
            "en": "He then sets out the answer Allah gave. In the Arabic text he cites 13:32: messengers before you were ridiculed, and I gave respite to those who disbelieved, then I seized them, and how was My penalty. The English abridgement cites 6:10 at the same point, which opens with the same words and ends: those who mocked them were enveloped by what they used to ridicule. Ma'arif al-Qur'an frames the whole passage in the same terms: rebuffing the prophets and the message they brought had been the common practice of peoples through the ages.",
            "bn": "এরপর তিনি আনেন আল্লাহর দেওয়া জবাব। আরবি পাঠে তিনি উদ্ধৃত করেন ১৩:৩২: তোমার আগেও বহু রসূলকে ঠাট্টা-বিদ্রূপ করা হয়েছিল, আমি কাফিরদের অবকাশ দিয়েছিলাম, তারপর পাকড়াও করেছিলাম, কেমন ছিল আমার শাস্তি! সংক্ষিপ্ত ইংরেজি সংস্করণ একই জায়গায় আনে ৬:১০। সে আয়াতও একই শব্দে শুরু, আর শেষ হয় এভাবে: যা নিয়ে তারা ঠাট্টা করত, তা-ই তাদের ঘিরে ফেলল। মাআরিফুল কুরআনও পুরো অংশটিকে একই চোখে দেখে। নবীদের আর তাঁদের আনা বার্তাকে ফিরিয়ে দেওয়া যুগে যুগে মানুষের চিরাচরিত রীতি ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Belittle the Man, Skip the Message",
          "bn": "মানুষকে খাটো করে বার্তা এড়ানো"
        },
        "p": [
          {
            "en": "As-Sa'di spells out what the taunt implies. Their words, he says, convey that the Messenger, far be it from him, was at the very bottom of lowliness, and that had the message gone to someone else it would have been more fitting. He sets beside it their complaint in 43:31: why was this Qur'an not sent down upon a great man from the two towns? He calls the taunt a mark of their severe wrongdoing and stubbornness, and of qalb al-haqa'iq, turning realities upside down.",
            "bn": "খোঁটাটার ভেতরে কী লুকানো, সা'দী তা খুলে বলেন। তাঁর মতে তাদের কথার মানে দাঁড়ায়, রসূল, যা থেকে তিনি মুক্ত, হীনতার একেবারে তলায়, আর রিসালাত অন্য কারও কাছে গেলেই বেশি মানানসই হতো। এর পাশে তিনি রাখেন ৪৩:৩১ আয়াতে তাদের আরেক অভিযোগ: এ কুরআন দুই জনপদের কোনো গণ্যমান্য ব্যক্তির উপর কেন নাযিল হলো না? সা'দী এ খোঁটাকে বলেন তাদের চরম জুলুম আর জেদের লক্ষণ, আর কালবুল হাকাইক, অর্থাৎ বাস্তবতাকে উল্টে দেওয়া।"
          },
          {
            "en": "He then names the motive. Such talk, he says, comes only from the most ignorant and misguided of people, or from the most stubborn of them, feigning ignorance, whose aim is to pass off the falsehood he holds by attacking the truth and its bearer. On 25:42 he says it again: the purpose of their disparaging and mocking him was to harden themselves in their falsehood and to deceive the weak-minded. In his reading, the ridicule is a way of defending a position that has no argument behind it.",
            "bn": "তারপর তিনি উদ্দেশ্যটা চিহ্নিত করেন। এমন কথা বের হয় কেবল সবচেয়ে মূর্খ আর পথভ্রষ্ট মানুষের মুখ থেকে, অথবা তাদের মধ্যে সবচেয়ে জেদি কারও মুখ থেকে, যে জেনেও না জানার ভান করে। তার লক্ষ্য হলো সত্য আর সত্যের বাহককে আঘাত করে নিজের বাতিলটাকে চালিয়ে দেওয়া। ২৫:৪২ আয়াতে এসে তিনি কথাটা আবার বলেন। তাঁকে খাটো করা আর তাঁকে নিয়ে বিদ্রূপের উদ্দেশ্য ছিল নিজেদের বাতিলের উপর আরও শক্ত হয়ে থাকা, আর দুর্বল বুদ্ধির লোকদের ধোঁকা দেওয়া। সা'দীর পাঠে ঠাট্টা হলো এমন এক অবস্থান টিকিয়ে রাখার উপায়, যার পেছনে কোনো যুক্তি নেই।"
          },
          {
            "en": "Al-Muyassar, which treats 25:41 and 25:42 together, supplies the other half in its paraphrase of the mockers' own admission: he nearly turned us from the worship of our idols bi-quwwati hujjatihi wa-bayanihi, by the strength of his argument and his clear speech, had we not held firm. On that reading the people laughing at the man concede that his case was hard to resist. As-Sa'di adds that whoever considers Muhammad ibn 'Abdillah ﷺ finds him foremost in intellect, knowledge, composure, chastity, courage, generosity and every noble trait.",
            "bn": "মুয়াসসার ২৫:৪১ ও ২৫:৪২ আয়াত একসঙ্গে ব্যাখ্যা করে, আর বিদ্রূপকারীদের নিজেদের স্বীকারোক্তির ব্যাখ্যায় বাকি অর্ধেকটা জুড়ে দেয়। তারা বলছে, সে তো তার যুক্তির জোর আর কথার স্পষ্টতা দিয়ে, বি-কুওয়াতি হুজ্জাতিহী ওয়া বায়ানিহী, আমাদের মূর্তিপূজা থেকে প্রায় ফিরিয়েই দিয়েছিল, আমরা অটল না থাকলে। এ পাঠে যারা লোকটাকে নিয়ে হাসছে, তারাই মেনে নিচ্ছে যে তাঁর কথা ঠেকানো কঠিন ছিল। সা'দী আরও বলেন, মুহাম্মাদ ইবন আবদুল্লাহ ﷺ-এর অবস্থা যে ভেবে দেখবে, সে তাঁকে পাবে বুদ্ধি, জ্ঞান, স্থিরতা, পবিত্রতা, সাহস, দানশীলতা আর সব উত্তম গুণে সবার আগে।"
          }
        ]
      },
      {
        "h": {
          "en": "Patience Spent on the Wrong Cause",
          "bn": "ভুল জায়গায় খরচ হওয়া ধৈর্য"
        },
        "p": [
          {
            "en": "Their speech closes in 25:42 with a boast: had we not been patient over them. Al-Qurtubi glosses the patience as habasna anfusana, we held ourselves to their worship; at-Tabari as our holding firm to it; Ibn Kathir as enduring, bracing themselves and carrying on. As-Sa'di observes that patience is praised in every setting except here, since it is patience upon the causes of Allah's anger. He sets it beside 38:6, where the chiefs tell each other to walk on and be patient over your gods, and against the believers of 103:3, who counsel each other to truth and to patience.",
            "bn": "২৫:৪২ আয়াতে তাদের কথা শেষ হয় এক বড়াই দিয়ে: আমরা যদি তাদের উপর ধৈর্য ধরে না থাকতাম। কুরতুবী এ ধৈর্যের ব্যাখ্যা করেন হাবাসনা আনফুসানা দিয়ে, অর্থাৎ নিজেদের তাদের পূজায় আটকে রেখেছি। তাবারীর কাছে এর মানে তাতে অটল থাকা। ইবন কাসীরের ভাষায় সয়ে যাওয়া, শক্ত থাকা আর চালিয়ে যাওয়া। সা'দী বলেন, সব জায়গায় ধৈর্য প্রশংসনীয়, শুধু এখানে নয়। কারণ এ ধৈর্য আল্লাহর ক্রোধ ডেকে আনার উপকরণের উপর ধৈর্য। এর পাশে তিনি রাখেন ৩৮:৬, যেখানে নেতারা একে অন্যকে বলে, চলে যাও আর নিজেদের ইলাহদের উপর ধৈর্য ধরো। আর বিপরীতে রাখেন ১০৩:৩ আয়াতের মুমিনদের, যারা পরস্পরকে সত্য আর ধৈর্যের উপদেশ দেয়।"
          },
          {
            "en": "The verse answers the boast with a warning: they will know, when they see the punishment, who is further astray. At-Tabari frames it as who has ridden off the road of guidance onto the path of ruin, you or they; al-Qurtubi adds that they saw it on the day of Badr. The passage then turns, in 25:43, to the man who takes his own desire as his god, a theme beyond this article. Here the point is narrower: the mockers took their stubbornness for steadfastness, and called it by that name.",
            "bn": "আয়াতটি বড়াইয়ের জবাব দেয় এক সতর্কবাণী দিয়ে: যখন তারা শাস্তি দেখবে, তখন জানবে পথের দিক থেকে কে বেশি ভ্রষ্ট। তাবারী প্রশ্নটা রাখেন এভাবে: হেদায়াতের পথ ছেড়ে ধ্বংসের পথে কে চলেছে, তুমি, নাকি তারা? কুরতুবী যোগ করেন, বদরের দিনেই তারা তা দেখেছিল। এরপর ২৫:৪৩ আয়াতে আলোচনা ঘোরে সেই লোকের দিকে, যে নিজের খেয়ালখুশিকে ইলাহ বানিয়ে নেয়। সে এক আলাদা প্রসঙ্গ, এ লেখার সীমার বাইরে। এখানে কথাটা আরও ছোট: বিদ্রূপকারীরা নিজেদের জেদকে অবিচলতা ভেবেছিল, আর তাকে সেই নামেই ডেকেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Insults Aimed at Another Name",
          "bn": "গালি গেল অন্য নামে"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it. A narration in Sahih al-Bukhari, not tied to 25:41 and not reported as its occasion, shows how the Prophet ﷺ himself spoke of the abuse he received from Quraysh. Abu Hurayrah (RA) narrates that the Messenger of Allah ﷺ said: Doesn't it astonish you how Allah protects me from the Quraish's abusing and cursing? They abuse Mudhammam and curse Mudhammam while I am Muhammad (and not Mudhammam). It is number 3533 in the Darussalam numbering.",
            "bn": "এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদীস জোড়েনি। সহীহ বুখারীতে একটি বর্ণনা আছে, যা ২৫:৪১ আয়াতের সঙ্গে যুক্ত নয়, আয়াতের নাযিলের উপলক্ষ হিসেবেও বর্ণিত নয়। তবে এতে দেখা যায়, কুরাইশের গালাগালির কথা নবী ﷺ নিজে কীভাবে বলতেন। আবু হুরায়রা (রাঃ) বর্ণনা করেন, রসূলুল্লাহ ﷺ বলেছেন: তোমরা কি অবাক হও না, আল্লাহ কীভাবে কুরাইশের গালি আর অভিশাপ আমার থেকে ফিরিয়ে দেন? তারা গালি দেয় মুযাম্মামকে, অভিশাপ দেয় মুযাম্মামকে, অথচ আমি মুহাম্মাদ। দারুসসালামের ক্রমে এটি ৩৫৩৩ নম্বর হাদীস।"
          },
          {
            "en": "The translator's closing bracket makes the contrast explicit: the abuse was aimed at a name that was not his. What stands out in the narration is where the Prophet ﷺ turns his Companions' attention. He does not dwell on the insult or ask them to answer it. He asks them to wonder, a-la ta'jabuna, at how Allah turns it away from him. The verse records the mockery; the narration shows the mocked Prophet ﷺ looking past it to the protection of his Lord.",
            "bn": "ইংরেজি অনুবাদক শেষে বন্ধনীতে জুড়ে দিয়েছেন, মুযাম্মাম নই। তাতে তফাতটা স্পষ্ট হয়: গালিটা গিয়েছিল এমন এক নামের দিকে, যা তাঁর নাম নয়। বর্ণনাটিতে চোখে পড়ার মতো হলো, নবী ﷺ সাহাবীদের মনোযোগ কোন দিকে ফেরান। তিনি অপমানটা নিয়ে পড়ে থাকেন না, তার জবাব দিতেও বলেন না। তিনি তাঁদের অবাক হতে বলেন, আলা তা'জাবূন, আল্লাহ কীভাবে তা তাঁর থেকে সরিয়ে দেন তা দেখে। আয়াতটি বিদ্রূপের কথা লিপিবদ্ধ করে। আর বর্ণনাটি দেখায়, যাঁকে বিদ্রূপ করা হচ্ছে, তিনি তা পেরিয়ে তাকিয়ে আছেন নিজের রবের হেফাজতের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "On Which Side of the Laughter",
          "bn": "হাসির কোন পাশে আমি"
        },
        "p": [
          {
            "en": "The first lesson for the reader is not to be among those laughing. Truth often reaches us through someone we have already ranked: younger, poorer, less polished, from the wrong family or the wrong town. The taunt as-Sa'di takes apart, that the message would have suited someone else better, can be thought without being said. A reader who answers a reminder by remarking on who gave it has taken a step down the same road, however small the step and however good the reader's own faith.",
            "bn": "পাঠকের জন্য প্রথম শিক্ষা: হাসিওয়ালাদের দলে না থাকা। সত্য প্রায়ই আমাদের কাছে আসে এমন কারও মাধ্যমে, যার একটা মান আমরা আগেই ঠিক করে রেখেছি। সে বয়সে ছোট, গরিব, কথাবার্তায় তেমন চৌকস নয়, কিংবা ভুল পরিবার বা ভুল এলাকার লোক। সা'দী যে খোঁটার ব্যবচ্ছেদ করেন, বার্তাটা অন্য কারও কাছে গেলেই বেশি মানাত, সে কথা মুখে না এনেও মনে মনে ভাবা যায়। কেউ উপদেশ দিলে যে পাঠক কথার বদলে বক্তাকে নিয়ে মন্তব্য করে, সে-ও ওই পথে এক পা এগোল। পা যত ছোটই হোক, আর তার নিজের ঈমান যত ভালোই হোক।"
          },
          {
            "en": "The second lesson is for the person laughed at. In Ibn Kathir's English abridgement, Allah puts the mockers in their place with the reply that messengers before the Prophet ﷺ were mocked too. That is the comfort on offer: mockery of the bearer of truth is old, it is seen, and its answer belongs to Allah. Someone ridiculed for prayer, honesty or modesty can hold steady without returning the jibe. As-Sa'di's contrast shows what that patience is for: not clinging to old habits, but holding to the truth.",
            "bn": "দ্বিতীয় শিক্ষা তার জন্য, যাকে নিয়ে হাসা হচ্ছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে আল্লাহ বিদ্রূপকারীদের তাদের জায়গা দেখিয়ে দেন এই জবাব দিয়ে যে, নবী ﷺ-এর আগের রসূলদেরও ঠাট্টা করা হয়েছিল। সান্ত্বনা এটুকুই। সত্যের বাহককে নিয়ে বিদ্রূপ নতুন কিছু নয়, আল্লাহ তা দেখছেন, আর তার জবাব তাঁরই হাতে। নামাজ, সততা বা লজ্জাশীলতার জন্য যাকে ঠাট্টা শুনতে হয়, সে পাল্টা খোঁচা না দিয়েও অটল থাকতে পারে। সা'দীর তুলনা দেখিয়ে দেয় এ ধৈর্য কীসের জন্য। পুরোনো অভ্যাস আঁকড়ে থাকার জন্য নয়, সত্যকে ধরে রাখার জন্য।"
          },
          {
            "en": "Last, the verse shows what mockery is often for. In as-Sa'di's reading it hardened the mockers in what they held and kept the weak from listening; in al-Muyassar's, the people laughing all but admitted that the argument had nearly moved them. When a jest rises in me at someone's reminder, it is worth asking which of these it serves. The honest response to a hard word is to weigh it first. The laugh, if still owed, can wait until the weighing is done.",
            "bn": "শেষ কথা, ঠাট্টা প্রায়ই কোন কাজে লাগে, আয়াতটি তা-ও দেখিয়ে দেয়। সা'দীর পাঠে ঠাট্টা বিদ্রূপকারীদের নিজেদের অবস্থানে আরও শক্ত করেছিল, আর দুর্বলদের শুনতে দেয়নি। মুয়াসসারের পাঠে হাসতে থাকা লোকেরা প্রায় মেনেই নিয়েছিল যে যুক্তিটা তাদের টলিয়ে দিচ্ছিল। কারও উপদেশ শুনে যখন আমার মুখে ঠাট্টা চলে আসে, তখন নিজেকে জিজ্ঞেস করা দরকার, এ ঠাট্টা কোনটার কাজ করছে। কঠিন কথার সৎ জবাব হলো আগে তা ওজন করা। হাসার মতো কিছু থাকলে, ওজন শেষ হওয়া পর্যন্ত তা অপেক্ষা করতে পারে।"
          }
        ]
      }
    ]
  },
  "25:43": {
    "sections": [
      {
        "h": {
          "en": "Steadfast Over Which Gods",
          "bn": "কোন ইলাহের উপর অটল"
        },
        "p": [
          {
            "en": "The verse before ours ends a quotation. The mockers said of the Prophet ﷺ that he had nearly led them away from their gods, had they not been patient over them (25:42). At-Tabari reports from Ibn Jurayj that la-wla an sabarna 'alayha means thabatna 'alayha, we held firm upon them. So the polytheists close their speech with a boast: their worship is constancy, a loyalty the Prophet ﷺ failed to break.",
            "bn": "আগের আয়াতটা শেষ হয় এক উদ্ধৃতি দিয়ে। বিদ্রূপকারীরা নবী ﷺ সম্পর্কে বলেছিল, তিনি তো আমাদের ইলাহদের থেকে আমাদের প্রায় সরিয়েই দিচ্ছিলেন, যদি না আমরা তাদের উপর ধৈর্য ধরে থাকতাম (২৫:৪২)। তাবারী ইবন জুরাইজ থেকে বর্ণনা করেন, লাওলা আন সাবারনা আলাইহা মানে সাবাতনা আলাইহা, আমরা তাদের উপর অটল ছিলাম। মুশরিকরা তাই কথা শেষ করে এক গর্ব দিয়ে: তাদের পূজা নাকি দৃঢ়তা, এমন আনুগত্য, যা নবী ﷺ ভাঙতে পারেননি।"
          },
          {
            "en": "Our verse answers that boast without repeating it. Its nine Arabic words are a-ra'ayta mani ttakhadha ilahahu hawahu, a-fa-anta takunu 'alayhi wakilan: have you seen the one who takes his own desire as his god? Would you then be a guardian over him? The first question looks at what their gods really were. The second turns to the Prophet ﷺ and to the limits of his task. Verse 25:44 then carries the same people a step further.",
            "bn": "আমাদের আয়াত সেই গর্বের জবাব দেয়, গর্বটা আর না দোহরিয়েই। আরবিতে এর নয়টি শব্দ: আরাআইতা মানিত্তাখাযা ইলাহাহু হাওয়াহু, আফাআনতা তাকূনু আলাইহি ওয়াকীলা। তুমি কি তাকে দেখেছ, যে নিজের খেয়াল-খুশিকে নিজের ইলাহ বানিয়ে নিয়েছে? তবে কি তুমি তার জিম্মাদার হবে? প্রথম প্রশ্নটা তাকায় তাদের ইলাহগুলো আসলে কী ছিল, সেদিকে। দ্বিতীয়টা ফেরে নবী ﷺ-এর দিকে, তাঁর দায়িত্বের সীমার দিকে। পরের আয়াত ২৫:৪৪ একই লোকদের কথা আরও এক ধাপ এগিয়ে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Look Meant to Astonish",
          "bn": "বিস্ময় জাগানো এক দৃষ্টি"
        },
        "p": [
          {
            "en": "A-ra'ayta is literally have you seen, but nobody is being asked to report a sighting. Al-Jalalayn glosses it as inform Me, and parses the clause beginning man ittakhadha as the verb's first object, with the following a-fa-anta question as its second. Al-Muyassar gives the tone instead of the grammar: look, O Messenger, in wonder, at whoever obeys his desire as Allah is obeyed. The question is an invitation to be astonished at a man's state.",
            "bn": "আরাআইতা শব্দের আক্ষরিক অর্থ, তুমি কি দেখেছ। কিন্তু এখানে কাউকে চোখে দেখা কিছুর খবর দিতে বলা হচ্ছে না। জালালাইন এর অর্থ করেন, আমাকে জানাও। তাঁর বিশ্লেষণে মান ইত্তাখাযা দিয়ে শুরু হওয়া অংশটা ক্রিয়ার প্রথম কর্ম, আর পরের আফাআনতা প্রশ্নটা দ্বিতীয়। মুয়াসসার ব্যাকরণে যান না, ধরেন সুরটা: হে রসূল, বিস্ময়ের চোখে তাকান তার দিকে, যে নিজের খেয়াল-খুশির আনুগত্য করে ঠিক যেভাবে আল্লাহর আনুগত্য করা হয়। প্রশ্নটা আসলে এক মানুষের অবস্থা দেখে অবাক হওয়ার ডাক।"
          },
          {
            "en": "Al-Qurtubi says what the wonder is at. Allah made His Prophet ﷺ marvel at their harbouring shirk and persisting in it, while they admitted that He was their Creator and Provider. Then the man turns to a stone and worships it with no proof at all. As-Sa'di asks the same question from another side: is there any straying beyond that of one who makes his desire the thing he worships, doing whatever he happens to want? He adds that this same man rules himself worthy of the highest ranks.",
            "bn": "বিস্ময়টা কীসে, কুরতুবী তা বলে দেন। তারা স্বীকার করত, আল্লাহই তাদের স্রষ্টা আর রিজিকদাতা। তবু তারা মনে শিরক পুষে রাখত, তাতেই অটল থাকত। আল্লাহ তাঁর নবী ﷺ-কে এ অবস্থা দেখে অবাক করেছেন। তারপর লোকটা একটা পাথরের দিকে ফেরে আর কোনো দলিল ছাড়াই তার পূজা করে। সা'দী একই প্রশ্ন তোলেন অন্য দিক থেকে: যে নিজের খেয়াল-খুশিকে উপাস্য বানায়, মন যা চায় তাই করে, তার চেয়ে বড় গোমরাহি আর কী আছে? তিনি যোগ করেন, এই লোকই নিজেকে সবচেয়ে উঁচু মর্যাদার যোগ্য বলে রায় দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The God Placed First",
          "bn": "আগে বসানো ইলাহ"
        },
        "p": [
          {
            "en": "The ordinary order would be ittakhadha hawahu ilahan, he took his desire as a god. The verse instead says ittakhadha ilahahu hawahu, he took his god, his desire. Al-Jalalayn explains the inversion: the second object, ilahahu, as his god, is placed before the first because it carries more weight. The word god arrives first, and only then the reader learns what fills it. At-Tabari names the filling plainly. His god, he writes, is his shahwa, the craving that he desires.",
            "bn": "স্বাভাবিক বিন্যাস হতো ইত্তাখাযা হাওয়াহু ইলাহা, সে তার খেয়াল-খুশিকে ইলাহ বানাল। আয়াতে আছে উল্টো: ইত্তাখাযা ইলাহাহু হাওয়াহু, সে বানাল তার ইলাহকে, তার খেয়াল-খুশিকে। জালালাইন এর কারণ বলেন। দ্বিতীয় কর্ম ইলাহাহু আগে এসেছে, কারণ এর গুরুত্ব বেশি। তাই প্রথমে আসে ইলাহ শব্দটা, তারপর পাঠক জানতে পারে সেই আসনে কে বসে আছে। তাবারী সেটা সোজাসুজি বলেন: তার ইলাহ হলো তার শাহওয়াত, সেই কামনা, যা সে মনে মনে চায়।"
          },
          {
            "en": "Ibn Kathir spells out how such a god rules. Whatever a man finds good and sees as fine in his own desire becomes his religion and his way. He sets beside it 35:8: is he, then, to whom the evil of his deed is made attractive, so that he sees it as good...? For Allah sends astray whom He wills and guides whom He wills, so do not let yourself waste away in grief over them. That, Ibn Kathir says, is why the verse here asks: would you then be a guardian over him?",
            "bn": "এমন ইলাহ কীভাবে শাসন করে, ইবন কাসীর তা খুলে বলেন। মানুষ নিজের খেয়াল-খুশিতে যা ভালো মনে করে, যাকে সুন্দর দেখে, সেটাই হয়ে যায় তার দীন আর তার পথ। পাশে তিনি রাখেন ৩৫:৮ আয়াত: যার কাছে তার মন্দ আমল সুশোভিত করে দেখানো হয়েছে, ফলে সে তাকে ভালো দেখে, সে কি...? আল্লাহ যাকে চান পথভ্রষ্ট করেন, যাকে চান পথ দেখান। কাজেই তাদের জন্য আফসোস করে নিজেকে শেষ করে দিও না। ইবন কাসীর বলেন, এ কারণেই এখানে প্রশ্ন করা হয়েছে: তবে কি তুমি তার জিম্মাদার হবে?"
          },
          {
            "en": "Al-Qurtubi records two short glosses that reach the same place. One, introduced with wa-qila, it is said, reads the phrase as he obeyed his desire. The other comes from al-Hasan: he does not desire a thing without following it. Al-Qurtubi adds that the meaning is one. Al-Muyassar's gloss, already seen, ties the two together: the man obeys his desire with the obedience owed to Allah. Worship here is measured by obedience.",
            "bn": "কুরতুবী দুটি ছোট ব্যাখ্যা উল্লেখ করেন, দুটিই এক জায়গায় পৌঁছায়। একটা আসে ওয়া কীলা, বলা হয়েছে, কথাটা দিয়ে: সে তার খেয়াল-খুশির আনুগত্য করল। অন্যটা হাসানের: সে কোনো কিছু চাইলে তার পেছনেই চলে। কুরতুবী বলেন, অর্থ একটাই। মুয়াসসারের যে ব্যাখ্যা আগে দেখা গেছে, তা দুটিকে মিলিয়ে দেয়। লোকটা নিজের খেয়াল-খুশিকে মানে সেভাবে, যেভাবে আল্লাহকে মানা উচিত। এখানে ইবাদতের মাপকাঠি আনুগত্য।"
          }
        ]
      },
      {
        "h": {
          "en": "A Finer Stone Comes Along",
          "bn": "আরও সুন্দর পাথর চোখে পড়ে"
        },
        "p": [
          {
            "en": "Several commentators give the verse a concrete picture from the age before Islam. Ibn Kathir reports from Ibn Abbas: a man in the Jahiliyya would worship a white stone for a time, and when he saw another finer than it, he would worship the second and leave the first. At-Tabari tells the same practice without naming a source. A man of the polytheists would worship a stone, and when he saw a better one he threw the first away and took the other to worship.",
            "bn": "কয়েকজন তাফসীরকার আয়াতটাকে ইসলামপূর্ব যুগের একটা বাস্তব ছবি দিয়ে বোঝান। ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: জাহিলিয়াতে কোনো লোক কিছুকাল একটা সাদা পাথরের পূজা করত। তারপর এর চেয়ে সুন্দর আরেকটা দেখলে দ্বিতীয়টার পূজা শুরু করত, আগেরটা ছেড়ে দিত। তাবারী একই রীতির কথা বলেন, কোনো সূত্রের নাম না নিয়ে। মুশরিকদের কেউ একটা পাথরের পূজা করত। আরও ভালো একটা দেখলে আগেরটা ছুড়ে ফেলত, আর নতুনটা তুলে নিয়ে পূজা করত।"
          },
          {
            "en": "At-Tabari draws the conclusion. The man's object of worship, his god, was simply whatever he chose for himself, and that, he says, is why Allah said: have you seen the one who takes his desire as his god? Al-Baghawi gives the same story, also without a name. The stone is not the real deity in this picture. It stays only as long as it pleases, and the moment a better one pleases more, it is gone. What remains constant is the liking that does the choosing.",
            "bn": "তাবারী এখান থেকে সিদ্ধান্ত টানেন। লোকটার উপাস্য, তার ইলাহ, ছিল আসলে সে নিজের জন্য যা বেছে নিত, সেটাই। আর তাবারীর ভাষায়, এ কারণেই আল্লাহ বলেছেন: তুমি কি তাকে দেখেছ, যে নিজের খেয়াল-খুশিকে ইলাহ বানিয়েছে? বাগাভীও একই কাহিনি আনেন, তিনিও কারও নাম নেন না। এই ছবিতে পাথরটা আসল উপাস্য নয়। যতক্ষণ মন ভরায়, ততক্ষণই সে টিকে থাকে। আরও ভালো কিছু বেশি মন কাড়লেই সে বিদায়। যা বদলায় না, তা হলো সেই পছন্দ, যে বাছাইটা করে।"
          },
          {
            "en": "Al-Qurtubi adds a grammatical reading built on that practice. Al-Kalbi and others said that among the Arabs, when a man desired something, he worshipped it instead of Allah, and if he saw something finer he left the first for it. On this account, al-Qurtubi says, the verse means he took his god by his desire, bi-hawahu, with the preposition dropped. So two readings stand side by side. In one, the desire itself is the god. In the other, the god is an idol chosen by desire.",
            "bn": "এ রীতির উপর ভিত্তি করে কুরতুবী ব্যাকরণের একটা পাঠ যোগ করেন। কালবী ও আরও কয়েকজন বলেছেন, আরবদের কেউ কোনো কিছু মনে ধরলে আল্লাহকে বাদ দিয়ে তারই পূজা করত। এর চেয়ে সুন্দর কিছু দেখলে আগেরটা ছেড়ে সেটা ধরত। কুরতুবী বলেন, এ ব্যাখ্যা মানলে আয়াতের অর্থ দাঁড়ায়: সে তার ইলাহকে গ্রহণ করল নিজের খেয়াল-খুশি দিয়ে, বিহাওয়াহু, মাঝের অব্যয়টা বাদ পড়েছে। ফলে দুটি পাঠ পাশাপাশি থাকে। একটায় খেয়াল-খুশিই ইলাহ। অন্যটায় ইলাহ এক মূর্তি, যাকে খেয়াল-খুশি বেছে নিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Idol Is Within",
          "bn": "মূর্তি যখন ভেতরে"
        },
        "p": [
          {
            "en": "A second saying of Ibn Abbas widens the verse beyond stones. Al-Qurtubi reports that he said: hawa is a god worshipped besides Allah, and then he recited this verse. Al-Baghawi gives a third, in which Ibn Abbas voices the verse as a question from Allah: have you seen the one who abandoned the worship of Allah, his Creator, then took a liking to a stone and worshipped it, what is his state with Me?",
            "bn": "ইবন আব্বাস (রাঃ)-এর আরেকটি কথা আয়াতটাকে পাথরের গণ্ডি ছাড়িয়ে নিয়ে যায়। কুরতুবী বর্ণনা করেন, তিনি বলেছেন: হাওয়া এমন এক ইলাহ, আল্লাহকে বাদ দিয়ে যার ইবাদত করা হয়। তারপর তিনি এ আয়াত তিলাওয়াত করেন। বাগাভী আনেন তৃতীয় একটি বর্ণনা। সেখানে ইবন আব্বাস (রাঃ) আয়াতটাকে আল্লাহর প্রশ্নের রূপে বলেন: যে তার স্রষ্টা আল্লাহর ইবাদত ছেড়ে দিল, তারপর একটা পাথর মনে ধরায় তার পূজা করল, আমার কাছে তার অবস্থা কী?"
          },
          {
            "en": "Ma'arif al-Qur'an, citing al-Qurtubi for the saying of Ibn Abbas, heads its note following forbidden things, a type of idolatry. It applies the verse to anyone who practises what is forbidden, against the tenets of Islam, to satisfy his desires: he is described here as a worshipper of his own lust. Maududi's Tafhim makes the same move. The one who becomes a slave of his lusts serves them as a worshipper serves his deity, and so, he writes, he is as guilty of shirk as one who worships an idol.",
            "bn": "মাআরিফুল কুরআন ইবন আব্বাস (রাঃ)-এর কথাটা কুরতুবীর বরাতে আনে, আর নোটের শিরোনাম দেয়: হারাম কাজের অনুসরণ, এক ধরনের মূর্তিপূজা। তার প্রয়োগ এরকম: যে নিজের কামনা মেটাতে ইসলামের মূলনীতির বিরুদ্ধে হারাম কাজ করে, এ আয়াত তাকে বলছে নিজের প্রবৃত্তির পূজারি। মওদূদীর তাফহীমুল কুরআনও একই দিকে যায়। যে মানুষ নিজের কামনা-বাসনার গোলাম হয়ে যায়, সে তার সেবা করে ঠিক যেভাবে উপাসক তার দেবতার সেবা করে। তাঁর ভাষায়, তাই সে মূর্তিপূজারির মতোই শিরকের অপরাধে অপরাধী।"
          },
          {
            "en": "Maududi adds an image: the slave of his desire is like a ship without an anchor, drifting down whatever path his lust leads, with little concern for the line between right and wrong. He also relays a narration from Abu Hurayra on desire as an object of worship, citing only at-Tabarani; it is not graded in what was fetched, and this article quotes nothing from it and builds nothing on it. None of the tafsirs fetched for this verse attaches a sound hadith to it.",
            "bn": "মওদূদী একটা উপমাও দেন। খেয়াল-খুশির গোলাম নোঙরহীন জাহাজের মতো। কামনা যে পথে টানে, সে পথেই ভেসে যায়, ঠিক আর ভুলের সীমারেখা নিয়ে তার মাথাব্যথা সামান্যই। তিনি আবু হুরায়রা (রাঃ) থেকে একটি বর্ণনাও আনেন, বিষয় খেয়াল-খুশিকে উপাস্য বানানো, আর বরাত দেন শুধু তাবারানীর। যে লেখা আনা হয়েছে, তাতে এর কোনো মান নির্ণয় নেই। এ লেখা সেখান থেকে কিছু উদ্ধৃত করে না, তার উপর কিছু দাঁড় করায়ও না। এ আয়াতের জন্য আনা কোনো তাফসীরই এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Keeper of Another's Heart",
          "bn": "অন্যের মনের পাহারাদার"
        },
        "p": [
          {
            "en": "Then the second question: a-fa-anta takunu 'alayhi wakilan, would you then be a wakil over him? At-Tabari reads wakil as hafiz, a keeper, and fills in the address: would you, Muhammad, be a keeper over this man in his deeds, given how great his ignorance is? Al-Qurtubi gives two words, hafiz and kafil, keeper and guarantor, and states the goal such a keeper would have: until you bring him back to faith and draw him out of this corruption.",
            "bn": "তারপর দ্বিতীয় প্রশ্ন: আফাআনতা তাকূনু আলাইহি ওয়াকীলা, তবে কি তুমি তার ওয়াকীল হবে? তাবারী ওয়াকীলের অর্থ করেন হাফিজ, পাহারাদার। সম্বোধনটাও খুলে বলেন: হে মুহাম্মাদ, এমন লোকের কাজকর্মের উপর কি তুমি পাহারাদার হবে, যার মূর্খতা এত বিশাল? কুরতুবী দুটি শব্দ দেন, হাফিজ আর কাফীল, পাহারাদার আর জামিনদার। এমন পাহারাদারের লক্ষ্যও তিনি বলে দেন: যাতে তুমি তাকে ঈমানে ফিরিয়ে আনো, এই বিপর্যয় থেকে বের করে আনো।"
          },
          {
            "en": "The question expects a no, and the commentators say so. Al-Baghawi puts it as: are you a guarantor over him, guarding him from following his desire and worshipping what he fancies besides Allah? That is, you are not. Al-Jalalayn ends his gloss with the single word no. Al-Qurtubi draws the principle out: guidance and misguidance are not entrusted to your will; your duty is only to convey. Ibn Kathir's English abridgment agrees: when Allah has decreed that someone is astray and wretched, none can guide him but Allah.",
            "bn": "প্রশ্নটার উত্তর যে না, তাফসীরকারেরা তা বলে দেন। বাগাভীর ভাষায়: তুমি কি তার জামিনদার, যে তাকে খেয়াল-খুশির অনুসরণ থেকে আর আল্লাহকে ছেড়ে মনে ধরা জিনিসের পূজা থেকে আগলে রাখবে? অর্থাৎ, তুমি তা নও। জালালাইন ব্যাখ্যা শেষ করেন একটি শব্দে: না। কুরতুবী নীতিটা বের করে আনেন: হিদায়াত আর গোমরাহি তোমার ইচ্ছার উপর ছেড়ে দেওয়া হয়নি, তোমার দায়িত্ব শুধু পৌঁছে দেওয়া। ইবন কাসীরের ইংরেজি সংক্ষেপও একমত: আল্লাহ যার জন্য গোমরাহি আর দুর্ভাগ্য নির্ধারণ করেছেন, আল্লাহ ছাড়া কেউ তাকে পথ দেখাতে পারে না।"
          },
          {
            "en": "As-Sa'di turns the denial into reassurance. You are not a musaytir over him, one with power to compel; you are only a warner. You have done your duty, and his reckoning is with Allah. Al-Qurtubi also presses the clause into a debate among theologians about divine will, which lies beyond this article. Tanwir al-Miqbas, a commentary transmitted under Ibn Abbas's name, offers another sense of the guardian: would you protect them from the punishment?",
            "bn": "সা'দী এই নাকচটাকে সান্ত্বনায় রূপ দেন। তুমি তার উপর মুসাইতির নও, জোর খাটানোর ক্ষমতা তোমার নেই। তুমি শুধু একজন সতর্ককারী। নিজের দায়িত্ব তুমি পালন করেছ, তার হিসাব আল্লাহর কাছে। কুরতুবী বাক্যাংশটাকে আল্লাহর ইচ্ছা নিয়ে ধর্মতাত্ত্বিকদের এক বিতর্কেও টেনে নেন, যা এ লেখার আলোচনার বাইরে। ইবন আব্বাস (রাঃ)-এর নামে প্রচলিত তাফসীর তানবীরুল মিকবাস জিম্মাদারের আরেকটা অর্থ দেয়: তুমি কি তাদের শাস্তি থেকে রক্ষা করবে?"
          }
        ]
      },
      {
        "h": {
          "en": "Superseded, or Still Consoling",
          "bn": "রহিত, নাকি এখনো সান্ত্বনা"
        },
        "p": [
          {
            "en": "Two of the sources record a view that this clause was later lifted. Al-Baghawi reports that al-Kalbi said: the verse of fighting abrogated it. Tanwir al-Miqbas says the same, that this was abrogated by the verse of jihad. Neither gives its reasoning in the text fetched, and neither names which verse of fighting is meant.",
            "bn": "দুটি সূত্রে এমন এক মত আছে যে এ বাক্যাংশের বিধান পরে উঠে গেছে। বাগাভী বর্ণনা করেন, কালবী বলেছেন: কিতালের আয়াত একে রহিত করেছে। তানবীরুল মিকবাসও একই কথা বলে, জিহাদের আয়াতে এটি রহিত হয়েছে। আনা লেখায় দুই সূত্রের কোনোটিই নিজের যুক্তি দেয় না, কিতালের কোন আয়াত বোঝানো হয়েছে তাও বলে না।"
          },
          {
            "en": "Al-Qurtubi records the question as open, with both sides unnamed. It is said, he writes, that it is abrogated by the verse of fighting. And it is said that it was not abrogated, because the verse is a consolation for the Prophet ﷺ. On that second view nothing here was ever a ruling that could be lifted. The clause tells a grieving messenger that the outcome is not his to secure. This article leaves the two views side by side.",
            "bn": "কুরতুবী প্রশ্নটাকে খোলা রেখেই উল্লেখ করেন, কোনো পক্ষেরই নাম না নিয়ে। তিনি লেখেন, বলা হয়েছে, কিতালের আয়াত একে রহিত করেছে। আবার বলা হয়েছে, এটি রহিত হয়নি, কারণ আয়াতটা নবী ﷺ-এর জন্য সান্ত্বনা। দ্বিতীয় মতে এখানে এমন কোনো বিধানই ছিল না, যা তুলে নেওয়া যায়। বাক্যটা শুধু এক ব্যথিত রসূলকে জানায়, ফলাফল নিশ্চিত করা তাঁর দায় নয়। এ লেখাও দুই মত পাশাপাশি রেখে দেয়।"
          },
          {
            "en": "Maududi's reading bears on the same question. Verses 43 and 44, he says, are not meant to stop the Prophet ﷺ from conveying the message to such people; they are an indirect warning to the deniers about where their conduct leads. Tanwir al-Miqbas names the one who took his desire as his god as al-Nadr and his host. No other commentary fetched here names anyone, and none gives an occasion of revelation for the verse, so it is read in its place in the passage.",
            "bn": "মওদূদী অংশটাকে যেভাবে পড়েন, তা একই প্রশ্নের সঙ্গে জড়িত। তাঁর মতে ৪৩ ও ৪৪ নম্বর আয়াতের উদ্দেশ্য নবী ﷺ-কে এমন লোকদের কাছে বার্তা পৌঁছানো থেকে থামানো নয়। বরং অস্বীকারকারীদের জন্য পরোক্ষ সতর্কবাণী, তাদের আচরণ তাদের কোথায় নিয়ে যাচ্ছে। তানবীরুল মিকবাস খেয়াল-খুশিকে ইলাহ বানানো লোকটির নাম বলে নাদর আর তার দলবল। এখানে আনা আর কোনো তাফসীর কারও নাম নেয় না, আয়াতের শানে নুযূলও কেউ দেয় না। তাই আয়াতটা পড়া হয় অংশের ভেতরে তার নিজের জায়গায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Liking Rules Here",
          "bn": "এখানে কার পছন্দ চলে"
        },
        "p": [
          {
            "en": "The next verse, 25:44, asks whether most of them hear or reason, and answers that they are like cattle, and even more astray. Ibn Kathir explains the comparison: cattle do only what they were created to do, while these people were created to worship Allah alone and worship others with Him, after proof has been set before them. The same phrase, the one who takes his desire as his god, returns at 45:23.",
            "bn": "পরের আয়াত ২৫:৪৪ জানতে চায়, তাদের অধিকাংশ কি শোনে বা বোঝে? উত্তর দেয়: তারা চতুষ্পদ জন্তুর মতো, বরং আরও বেশি পথভ্রষ্ট। ইবন কাসীর তুলনাটা ব্যাখ্যা করেন। জন্তুরা কেবল তা-ই করে, যার জন্য তাদের সৃষ্টি। আর এ লোকদের সৃষ্টি এক আল্লাহর ইবাদতের জন্য, অথচ প্রমাণ সামনে আসার পরও তারা তাঁর সঙ্গে অন্যদের ইবাদত করে। খেয়াল-খুশিকে ইলাহ বানানোর একই কথা আবার এসেছে ৪৫:২৩ আয়াতে।"
          },
          {
            "en": "This needs saying plainly. The verse describes what the text describes: particular deniers in Makkah who answered the Prophet ﷺ with mockery and kept to idols they themselves chose and discarded. It licenses nothing against any living person or community, and no one may be labelled by this verse as a worshipper of his desire. Al-Qurtubi and as-Sa'di both read it as telling the Prophet ﷺ what was not his to carry. Whoever uses it to pass a verdict on someone has taken on the very role it denies.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত যা বর্ণনা করে, ঠিক তা-ই বর্ণনা করে: মক্কার কিছু নির্দিষ্ট অস্বীকারকারী, যারা নবী ﷺ-কে বিদ্রূপ দিয়ে জবাব দিত, আর নিজেদের বাছাই করা ও ছুড়ে ফেলা মূর্তিগুলো আঁকড়ে থাকত। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। এ আয়াত দিয়ে কাউকে খেয়াল-খুশির পূজারি বলে তকমা দেওয়ার অধিকারও কারও নেই। কুরতুবী আর সা'দী দুজনেই আয়াতটাকে পড়েন এমনভাবে যে, যা নবী ﷺ-এর বহন করার নয়, তা তাঁকে জানিয়ে দেওয়া হচ্ছে। কেউ যদি একে কারও উপর রায় দিতে ব্যবহার করে, তবে আয়াত যে ভূমিকা নাকচ করেছে, সে নিজেই সেটা নিয়ে বসল।"
          },
          {
            "en": "What the verse leaves the reader is a question about the self. Ma'arif al-Qur'an already turned it inward, toward the believer who follows what is forbidden to satisfy a wish. Does my liking decide what I hold to be good, as Ibn Kathir put it, or does Allah's command decide it? The man with the white stone changed his god whenever a finer one caught his eye. The question is whether anything in my own life is held on the same terms.",
            "bn": "আয়াতটা পাঠকের হাতে রেখে যায় নিজের সম্পর্কে একটা প্রশ্ন। মাআরিফুল কুরআন এটাকে আগেই ভেতরের দিকে ঘুরিয়েছে, সেই মুমিনের দিকে, যে কোনো ইচ্ছা মেটাতে হারামের পেছনে চলে। ইবন কাসীরের ভাষায়, কোনটা ভালো, তা কি আমার পছন্দ ঠিক করে, নাকি আল্লাহর হুকুম? সাদা পাথরের সেই লোকটা আরও সুন্দর কিছু চোখে পড়লেই ইলাহ বদলাত। প্রশ্ন হলো, আমার নিজের জীবনেও কি কোনো কিছু ঠিক এই শর্তে টিকে আছে?"
          }
        ]
      }
    ]
  },
  "25:45": {
    "sections": [
      {
        "h": {
          "en": "Proofs Begin With a Shadow",
          "bn": "ছায়া দিয়ে প্রমাণের শুরু"
        },
        "p": [
          {
            "en": "Alam tara ila rabbika kayfa madda-z-zill, wa law sha'a la-ja'alahu sakinan, thumma ja'alna-sh-shamsa 'alayhi dalila: have you not seen your Lord, how He stretched the shade? Had He willed, He would have made it still. Then We made the sun a guide over it. The verses just before answer those who mocked the Messenger ﷺ and took their own desire as a god (25:41 to 25:44). Ibn Kathir marks the turn: from here, he says, Allah begins to set out the proofs of His existence and of His full power to create things that differ and things that are opposites.",
            "bn": "আলাম তারা ইলা রাব্বিকা কাইফা মাদ্দায যিল্ল, ওয়া লাও শা-আ লাজা'আলাহু সাকিনা, সুম্মা জা'আলনাশ শামসা আলাইহি দালীলা: তুমি কি তোমার রবকে দেখোনি, তিনি কীভাবে ছায়াকে বিছিয়ে দিয়েছেন? তিনি চাইলে একে স্থির করে রাখতেন। তারপর আমি সূর্যকে করেছি তার উপর দলীল। ঠিক আগের আয়াতগুলোতে জবাব দেওয়া হয়েছে তাদের, যারা রাসূল ﷺ-কে বিদ্রূপ করত আর নিজের খেয়ালখুশিকে ইলাহ বানিয়ে নিয়েছিল (২৫:৪১ থেকে ২৫:৪৪)। ইবন কাসীর এখানে মোড় ঘোরার জায়গাটা চিহ্নিত করেন। তাঁর ভাষায়, এখান থেকেই আল্লাহ তাঁর অস্তিত্বের প্রমাণ আর ভিন্ন ভিন্ন ও পরস্পরবিরোধী জিনিস সৃষ্টির পূর্ণ ক্ষমতার প্রমাণ তুলে ধরতে শুরু করেন।"
          },
          {
            "en": "Those earlier verses speak of the deniers of that moment, and they hand no one a verdict on any living person. Now the argument moves out of doors. Al-Muyassar closes its gloss by naming the aim: this is among the proofs of Allah's power and greatness, and that He alone deserves worship. Ma'arif al-Qur'an reads the run the same way, as showing His complete power and His favours to people, and as proving His Oneness. The wording itself sets shade and sun side by side as one Lord's work: He stretched, in the third person, then ja'alna, We made.",
            "bn": "আগের আয়াতগুলো যাদের বর্ণনা দেয়, শুধু সেই অস্বীকারকারীদের কথাই বলে। আজকের কোনো জীবিত মানুষের ব্যাপারে রায় দেওয়ার অধিকার তা কাউকে দেয় না। এবার যুক্তি ঘর ছেড়ে খোলা আকাশের নিচে আসে। মুয়াসসার তার ব্যাখ্যার শেষে উদ্দেশ্যটা বলে দেয়: এটি আল্লাহর কুদরত ও মহিমার প্রমাণগুলোর একটি, আর প্রমাণ যে ইবাদত পাওয়ার যোগ্য কেবল তিনিই। মাআরিফুল কুরআনও আয়াতগুলোকে এভাবেই পড়ে। এতে তাঁর পূর্ণ ক্ষমতা আর মানুষের প্রতি তাঁর অনুগ্রহ ফুটে ওঠে, আর তাঁর একত্ব প্রমাণিত হয়। আয়াতের শব্দও ছায়া আর সূর্যকে এক রবেরই কাজ হিসেবে পাশাপাশি রাখে। প্রথমে 'তিনি বিছিয়েছেন', তারপর জা'আলনা, 'আমি করেছি'।"
          }
        ]
      },
      {
        "h": {
          "en": "Looking With Eye and Insight",
          "bn": "চোখ আর অন্তর্দৃষ্টি দিয়ে দেখা"
        },
        "p": [
          {
            "en": "The verse opens with a question that works as an invitation: alam tara, have you not seen? Al-Qurtubi allows two senses: the seeing may be sight of the eye, or it may be knowledge. At-Tabari addresses it to the Prophet ﷺ by name: have you not seen, O Muhammad, how your Lord stretched the shade. Al-Baghawi recasts the phrase to show what is being looked at: its meaning is, have you not seen your Lord's stretching of the shade.",
            "bn": "আয়াতের শুরু একটি প্রশ্ন দিয়ে, যা আসলে দাওয়াত: আলাম তারা, তুমি কি দেখোনি? কুরতুবী দুই অর্থেরই সুযোগ রাখেন। এ দেখা চোখের দেখা হতে পারে, আবার জানাও হতে পারে। তাবারী প্রশ্নটা নাম ধরে নবী ﷺ-এর দিকে ফেরান: হে মুহাম্মাদ, তুমি কি দেখোনি তোমার রব কীভাবে ছায়া বিছিয়ে দিয়েছেন? বাগাভী বাক্যটা একটু সাজিয়ে দেখান আসলে কোন দিকে তাকাতে বলা হচ্ছে। তাঁর মতে অর্থ দাঁড়ায়: তুমি কি তোমার রবের ছায়া বিছানোটা দেখোনি?"
          },
          {
            "en": "As-Sa'di joins the two senses in one phrase. Have you not witnessed, he asks, with your sight and your insight, the perfection of your Lord's power and the breadth of His mercy, in that He stretched the shade over His servants before the sun rose? Ma'arif al-Qur'an draws the same line. Everyone sees the shadows lengthen and shorten and knows they follow the sun, it says, but who made the sun and bound it to its order the eyes cannot tell. That is perceived by the insight of heart and mind.",
            "bn": "সা'দী দুটি অর্থকে এক কথায় জুড়ে দেন। তিনি জিজ্ঞেস করেন, তুমি কি চোখ দিয়ে আর অন্তর্দৃষ্টি দিয়ে তোমার রবের কুদরতের পূর্ণতা আর রহমতের প্রশস্ততা দেখোনি? সূর্য ওঠার আগে তিনি বান্দাদের উপর ছায়া বিছিয়ে দিয়েছেন। মাআরিফুল কুরআনও একই সীমারেখা টানে। ছায়া লম্বা হয়, ছোট হয়, সবাই দেখে, আর সবাই জানে এটা সূর্যের চলার ফল। কিন্তু সূর্যকে কে বানালেন আর কে তাকে এক নিয়মে বেঁধে দিলেন, সে প্রশ্নের জবাব চোখ দিতে পারে না। তা ধরা পড়ে অন্তর আর বুদ্ধির দৃষ্টিতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Between First Light and Sunrise",
          "bn": "সুবহে সাদিক থেকে সূর্যোদয়"
        },
        "p": [
          {
            "en": "Which shade is meant? The early authorities named in these commentaries give one answer, and at-Tabari makes it his own: the shade is what lies between the break of dawn and sunrise, and the people of interpretation, he says, held the same. He reports it from Ibn 'Abbas by two chains, the second wording it as between the morning prayer and sunrise, and from Sa'id ibn Jubayr, Abu Malik and 'Ikrima. Mujahid called it the shade of early morning before the sun rises, and ad-Dahhak, from the dawn prayer until sunrise.",
            "bn": "কোন ছায়ার কথা বলা হচ্ছে? এসব তাফসীরে আগের যুগের যাঁদের নাম এসেছে, তাঁরা একই উত্তর দেন, আর তাবারী সেটাকেই নিজের মত হিসেবে নেন: ছায়া হলো সুবহে সাদিক থেকে সূর্যোদয়ের মাঝের সময়টুকু। তিনি বলেন, তাফসীরের আলেমরাও এ কথাই বলেছেন। ইবন আব্বাস থেকে তিনি এটি দুটি সূত্রে বর্ণনা করেন। দ্বিতীয় সূত্রে কথাটা এসেছে এভাবে: ফজরের নামায থেকে সূর্যোদয় পর্যন্ত। একই মত তিনি আনেন সাঈদ ইবন জুবাইর, আবু মালিক আর ইকরিমা থেকে। মুজাহিদ বলেছেন, সূর্য ওঠার আগের সকালের ছায়া। আর দাহহাকের ভাষায়, ফজরের নামায থেকে সূর্য ওঠা পর্যন্ত।"
          },
          {
            "en": "Ibn Kathir's list is longer still. He names Ibn 'Abbas, Ibn 'Umar, Abu l-'Aliya, Abu Malik, Masruq, Mujahid, Sa'id ibn Jubayr, Ibrahim an-Nakha'i, ad-Dahhak, al-Hasan al-Basri, Qatada, as-Suddi and others, all saying it is the time from the rising of the dawn to the rising of the sun. Al-Qurtubi records it from al-Hasan, Qatada and others. Al-Muyassar puts the same reading in its plain gloss, and as-Sa'di places the stretched shade before sunrise.",
            "bn": "ইবন কাসীরের তালিকা আরও লম্বা। তিনি নাম নেন ইবন আব্বাস, ইবন উমর, আবুল আলিয়া, আবু মালিক, মাসরূক, মুজাহিদ, সাঈদ ইবন জুবাইর, ইবরাহীম নাখাঈ, দাহহাক, হাসান বসরী, কাতাদা ও সুদ্দীর, সঙ্গে আরও অনেকের। সবার কথা এক: ফজরের আলো ফোটা থেকে সূর্য ওঠা পর্যন্ত সময়টাই এই ছায়া। কুরতুবী এ মত আনেন হাসান, কাতাদা ও অন্যদের থেকে। মুয়াসসার তার সহজ ব্যাখ্যায় এ মতই রাখে, আর সা'দী বিছানো ছায়াকে রাখেন সূর্যোদয়ের আগের সময়ে।"
          },
          {
            "en": "Al-Baghawi explains why such a shade is called stretched. It is made mamdud, he says, because it is a shade with no sun in it, and he compares the shade of Paradise, wa zillin mamdud, and shade extended (56:30), since no sun is with that shade either. The morning shade belongs to an hour when the light of dawn has already come but the sun itself has not, and that is the shade the reader is first asked to look at.",
            "bn": "এমন ছায়াকে কেন বিছানো বা দীর্ঘ বলা হলো, বাগাভী তা ব্যাখ্যা করেন। তাঁর মতে একে মামদূদ বলা হয়েছে, কারণ এ এমন ছায়া যার সঙ্গে সূর্য নেই। তিনি জান্নাতের ছায়ার সঙ্গে তুলনা টানেন: ওয়া যিল্লিম মামদূদ, আর বিস্তৃত ছায়া (৫৬:৩০)। সেখানেও ছায়ার সঙ্গে কোনো সূর্য নেই। ভোরের এই ছায়া এমন এক সময়ের, যখন ফজরের আলো এসে গেছে অথচ সূর্য নিজে ওঠেনি। পাঠককে প্রথমে এই ছায়ার দিকেই তাকাতে বলা হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Night to Morning, or All Day",
          "bn": "সারা রাত, নাকি সারা দিন"
        },
        "p": [
          {
            "en": "Not every reading stops at dawn. Al-Qurtubi reports a second view, introduced with qila, it has been said: the stretched shade runs from the setting of the sun to its rising. He judges the first view sounder and gives his reason. There is no hour sweeter than that one, he says. In it the sick find rest, as do the traveller and everyone who suffers an ailment, and the souls of the living are refreshed, a quality missing after sunset. He then adds a word of Abu l-'Aliya: the daytime of Paradise is like this, pointing to the hour of those who pray the dawn prayer.",
            "bn": "সব ব্যাখ্যা ভোরে এসে থামে না। কুরতুবী আরেকটি মত আনেন 'কীলা', অর্থাৎ 'বলা হয়েছে' দিয়ে: বিছানো ছায়া সূর্যাস্ত থেকে সূর্যোদয় পর্যন্ত। তিনি প্রথম মতকেই বেশি সঠিক মনে করেন, আর কারণটাও বলেন। তাঁর কথায়, ওই সময়ের চেয়ে মধুর সময় আর নেই। রোগী তখন আরাম পায়, মুসাফির আর যে কোনো কষ্টে থাকা মানুষও। জীবিতদের মনও তখন প্রশান্ত হয়। মাগরিবের পর এই গুণ পাওয়া যায় না। এরপর তিনি আবুল আলিয়ার একটি কথা যোগ করেন: জান্নাতের দিন এমনই। বলার সময় তিনি ইশারা করেছিলেন ফজরের নামায আদায়কারীদের সময়টার দিকে।"
          },
          {
            "en": "That is Abu l-'Aliya's own remark, as al-Qurtubi relays it, and not a saying of the Prophet ﷺ. Ma'arif al-Qur'an takes the widest view and reads the verse over the whole day: shadows are long as the sun rises in the east, shorten until they are shortest at noon, then lengthen again until they are longest before sunset. So the commentaries name three spans: dawn to sunrise, sunset to sunrise, and the full day's course. The disagreement is over which shade the eye is sent to; all three readings send it to the same Lord.",
            "bn": "কথাটি আবুল আলিয়ার নিজের, কুরতুবী যেভাবে উদ্ধৃত করেছেন। এটি নবী ﷺ-এর বাণী নয়। মাআরিফুল কুরআন সবচেয়ে প্রশস্ত দৃষ্টিতে আয়াতটিকে গোটা দিনের উপর পড়ে। পূর্বে সূর্য ওঠার সময় ছায়া লম্বা থাকে, তারপর ছোট হতে হতে দুপুরে সবচেয়ে ছোট হয়। তারপর আবার লম্বা হতে থাকে, সূর্য ডোবার আগে হয় সবচেয়ে লম্বা। তাহলে তাফসীরগুলোতে তিনটি সময়ের কথা এল: ফজর থেকে সূর্যোদয়, সূর্যাস্ত থেকে সূর্যোদয়, আর গোটা দিনের পরিক্রমা। মতভেদটা হলো চোখকে কোন ছায়ার দিকে পাঠানো হচ্ছে তা নিয়ে। তিনটি ব্যাখ্যাই চোখকে পাঠায় একই রবের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Shade That Could Have Stayed",
          "bn": "যে ছায়া থেমে থাকতে পারত"
        },
        "p": [
          {
            "en": "Wa law sha'a la-ja'alahu sakinan: had He willed, He would have made it still. At-Tabari explains sakin as permanent and never passing, stretched out, neither removed nor reduced by the sun. He reports permanent from Ibn 'Abbas; from Mujahid, the sun would not strike it and it would not pass; and from Ibn Zayd, permanent and never passing. Al-Baghawi and al-Muyassar say the same in their own words: fixed and settled, never taken away by the sun.",
            "bn": "ওয়া লাও শা-আ লাজা'আলাহু সাকিনা: তিনি চাইলে একে স্থির করে রাখতেন। তাবারী সাকিনের ব্যাখ্যা দেন এভাবে: স্থায়ী, যা কখনো সরে না, বিছানো থাকে, সূর্য তাকে সরায় না, কমায়ও না। ইবন আব্বাস থেকে তিনি আনেন এক শব্দ: স্থায়ী। মুজাহিদ থেকে: সূর্য তাকে স্পর্শ করত না, আর তা সরতও না। ইবন যায়দ থেকে: স্থায়ী, কখনো সরে না। বাগাভী আর মুয়াসসারও নিজ নিজ ভাষায় একই কথা বলেন: অটল, স্থির, সূর্য যাকে সরিয়ে নেয় না।"
          },
          {
            "en": "Al-Qurtubi adds two further senses. He reports Ibn 'Abbas as saying the intent is until the Day of Resurrection, and then, under qila, another: had He willed, He would have kept the sun from rising. Ibn Kathir glosses sakin as lasting and unchanging and places beside it two verses of al-Qasas that ask what would happen if Allah made the night endless until the Day of Resurrection, or the day endless (28:71 and 28:72).",
            "bn": "কুরতুবী আরও দুটি অর্থ যোগ করেন। ইবন আব্বাস থেকে তিনি আনেন, উদ্দেশ্য হলো কিয়ামত পর্যন্ত। তারপর 'কীলা' দিয়ে আরেকটি মত: তিনি চাইলে সূর্যকে উঠতেই দিতেন না। ইবন কাসীর সাকিনের অর্থ করেন চিরস্থায়ী, যা বদলায় না। এর পাশে তিনি রাখেন সূরা কাসাসের দুটি আয়াত, যেখানে প্রশ্ন করা হয়েছে, আল্লাহ যদি রাতকে কিয়ামত পর্যন্ত বিরামহীন করে দিতেন, কিংবা দিনকে বিরামহীন করে দিতেন, তবে কী হতো (২৮:৭১ ও ২৮:৭২)।"
          },
          {
            "en": "Ma'arif al-Qur'an spells out what such stillness would cost. Had He willed, sunlight would have stayed where it fell and shade where it lay, for ever. Light without end would trouble people and every living thing, and shade without end would leave neither people nor other creatures able to survive. In His wisdom He did not do it, and made light and shade both serve human need. The stillness that was possible and not chosen is part of the favour.",
            "bn": "এমন স্থিরতার মূল্য কী হতো, মাআরিফুল কুরআন তা খুলে বলে। তিনি চাইলে রোদ যেখানে পড়েছে সেখানেই থেকে যেত, ছায়া যেখানে আছে সেখানেই চিরকাল থাকত। সারাক্ষণ রোদ থাকলে মানুষ আর সব প্রাণীর কষ্ট হতো। আবার সারাক্ষণ ছায়া থাকলে মানুষ বা অন্য কোনো প্রাণী টিকতেই পারত না। কিন্তু নিজের হিকমতে তিনি তা করেননি, আলো আর ছায়া দুটোকেই মানুষের প্রয়োজনে কাজে লাগিয়েছেন। যে স্থিরতা সম্ভব ছিল অথচ তিনি বেছে নেননি, সেটাও অনুগ্রহেরই অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Known Only Through Its Opposite",
          "bn": "বিপরীত দিয়েই যাকে চেনা যায়"
        },
        "p": [
          {
            "en": "Thumma ja'alna-sh-shamsa 'alayhi dalila: then We made the sun a guide over it. The commentaries read dalil in two ways. On the first, the sun is what lets the shade be known at all. Ibn Kathir: were it not that the sun rises upon it, the shade would not be recognised, for an opposite is known only by its opposite. As-Sa'di says nearly the same: had there been no sun, the shade would not be known. Al-Baghawi widens the pair: without the sun no shade would be known, and without light no darkness.",
            "bn": "সুম্মা জা'আলনাশ শামসা আলাইহি দালীলা: তারপর আমি সূর্যকে করেছি তার উপর দলীল। দলীল শব্দটি তাফসীরে দুইভাবে পড়া হয়েছে। প্রথম পাঠে সূর্যের কারণেই ছায়াকে চেনা যায়। ইবন কাসীর বলেন, সূর্য তার উপর না উঠলে ছায়াকে চেনা যেত না, কারণ বিপরীতকে চেনা যায় কেবল তার বিপরীত দিয়েই। সা'দীর কথাও প্রায় এক: সূর্য না থাকলে ছায়া চেনা যেত না। বাগাভী জোড়াটাকে আরও বড় করেন। সূর্য না থাকলে ছায়া চেনা যেত না, আলো না থাকলে অন্ধকারও না।"
          },
          {
            "en": "At-Tabari reports this reading too, under qila, and gives homely examples of the rule: the sweet is known by the sour, the cold by the hot. Al-Qurtubi frames it in grammar. Dalil here follows the pattern fa'il with the sense of the doer, so the sun is the one that points, showing that the shade is a real thing with a meaning of its own; without the sun the shade would not be known, as darkness would not be known without light.",
            "bn": "তাবারীও 'কীলা' দিয়ে এ ব্যাখ্যা আনেন, আর নিয়মটা বোঝাতে ঘরোয়া উদাহরণ দেন: টক দিয়ে মিষ্টি চেনা যায়, গরম দিয়ে ঠান্ডা। কুরতুবী একে ব্যাকরণের ভাষায় বলেন। এখানে দলীল শব্দটি ফাঈল ওজনে, কর্তার অর্থে। মানে সূর্য নিজেই নির্দেশ করে, আর দেখিয়ে দেয় যে ছায়া সত্যিকারের একটা জিনিস, তার নিজস্ব একটা অর্থ আছে। সূর্য না থাকলে ছায়া চেনা যেত না, যেমন আলো না থাকলে অন্ধকার চেনা যেত না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sun That Overtakes It",
          "bn": "যে সূর্য ছায়াকে গুটিয়ে নেয়"
        },
        "p": [
          {
            "en": "The second reading makes the sun the shade's pursuer rather than its witness. Ibn Kathir reports Qatada and as-Suddi: a guide that follows it and comes after it until it has come over all of it. At-Tabari gives Mujahid's single word, tahwihi, it takes it in, and Ibn Zayd's: it brought that shade out and went off with it. Al-Qurtubi supplies the grammar: dalil may also carry a passive sense, like qatil, slain, and khadib, dyed, so the meaning is that We guided the sun to the shade until it took it away, We made it follow the shade.",
            "bn": "দ্বিতীয় পাঠে সূর্য ছায়ার সাক্ষী নয়, তার পিছু ধাওয়াকারী। ইবন কাসীর কাতাদা ও সুদ্দী থেকে আনেন: এমন পথপ্রদর্শক, যে ছায়ার পেছনে পেছনে চলে, যতক্ষণ না পুরোটাকে ঢেকে ফেলে। তাবারী মুজাহিদের এক শব্দের ব্যাখ্যা আনেন, তাহবীহি, সূর্য তাকে নিজের মধ্যে টেনে নেয়। আর ইবন যায়দের কথা: সূর্য ছায়াটাকে বের করে এনেছে, তারপর তাকে নিয়ে চলে গেছে। কুরতুবী এর ব্যাকরণও দেন। দলীল শব্দে কর্মবাচ্যের অর্থও থাকতে পারে, যেমন কাতীল (নিহত) বা খাদীব (রঙে রাঙানো)। তখন অর্থ হয়: আমি সূর্যকে ছায়ার দিকে চালিয়েছি, শেষে সূর্য তাকে সরিয়ে নিয়েছে। আমি সূর্যকে ছায়ার পিছে লাগিয়ে দিয়েছি।"
          },
          {
            "en": "At-Tabari's own paraphrase holds both elements: then We showed you, O people, by the sun's erasing the shade when it rises upon it, that the shade is a creation of your Lord, which He brings into being when He wills and ends when He wants. Al-Muyassar calls the sun a sign by whose states the shade's states are inferred. Each reading has weighty names behind it, and this article leaves the two side by side.",
            "bn": "তাবারীর নিজের ব্যাখ্যায় দুটি দিকই আছে, মুছে দেওয়া আর দেখিয়ে দেওয়া। তাঁর ভাষায় অর্থ দাঁড়ায়: হে মানুষ, সূর্য উঠে ছায়াকে মুছে দেয়, আর এর মাধ্যমে আমি তোমাদের দেখিয়েছি যে ছায়া তোমাদের রবের এক সৃষ্টি। তিনি চাইলে তাকে অস্তিত্বে আনেন, চাইলে মিলিয়ে দেন। মুয়াসসার সূর্যকে বলে এমন এক নিদর্শন, যার অবস্থা দেখে ছায়ার অবস্থা বোঝা যায়। দুই পাঠের পেছনেই ভারী নাম আছে, আর এই লেখা দুটিকেই পাশাপাশি রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Zill at Dawn, Fay' at Dusk",
          "bn": "সকালের যিল্ল, বিকেলের ফাই"
        },
        "p": [
          {
            "en": "The verse says zill, and al-Qurtubi gathers the language notes on it and its partner word, fay'. Abu 'Ubayda: zill belongs to the morning and fay' to the evening, because it returns after the sun has passed its height; it is called fay' because it has returned, fa'a, from the eastern side to the western. Al-Qurtubi adds a line by the poet Humayd ibn Thawr that pairs the shade with the cool of the forenoon and the fay' with the cool of the evening.",
            "bn": "আয়াতে শব্দটি যিল্ল। কুরতুবী এ শব্দ আর তার জোড়া শব্দ ফাই নিয়ে ভাষাবিদদের কথা জড়ো করেন। আবু উবাইদার মতে যিল্ল সকালের, ফাই বিকেলের। কারণ সূর্য মাথার উপর থেকে ঢলে পড়ার পর ছায়া ফিরে আসে। একে ফাই বলা হয়, কারণ তা পূর্ব দিক থেকে পশ্চিম দিকে ফিরে এসেছে, আরবিতে ফা-আ। কুরতুবী কবি হুমাইদ ইবন সাওরের একটি পঙক্তিও আনেন, যেখানে যিল্লের সঙ্গে জুড়ে আছে দুপুরের আগের শীতলতা, আর ফাইয়ের সঙ্গে সন্ধ্যার শীতলতা।"
          },
          {
            "en": "Ibn as-Sikkit, as al-Qurtubi quotes him, draws the line by what does the erasing: zill is what the sun has erased, and fay' is what has erased the sun. Al-Baghawi gives this same distinction under Abu 'Ubayda's name, so the two books credit it differently. Abu 'Ubayda also relays a wider usage from Ru'ba: wherever the sun was and then left is both fay' and zill, and wherever it never was is zill. On the morning account, the verse's word sits well with the majority reading.",
            "bn": "কুরতুবীর উদ্ধৃতিতে ইবনুস সিক্কীত পার্থক্যটা টানেন কে কাকে মুছে দেয় তা দিয়ে। সূর্য যাকে মুছে দিয়েছে তা যিল্ল, আর যা সূর্যকে মুছে দিয়েছে তা ফাই। বাগাভী এই একই পার্থক্য আনেন আবু উবাইদার নামে। অর্থাৎ দুই কিতাব কথাটা দুজনের নামে দিয়েছে। আবু উবাইদা রু'বা থেকে আরও প্রশস্ত এক ব্যবহারের কথা বলেন। যেখানে সূর্য ছিল, তারপর সরে গেছে, তা ফাইও, যিল্লও। আর যেখানে সূর্য কখনো পড়েনি, তা যিল্ল। সকালের ছায়াকে যিল্ল বলার হিসাব ধরলে আয়াতের শব্দটি অধিকাংশের ব্যাখ্যার সঙ্গেই মিলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "When Order Hides the Orderer",
          "bn": "শৃঙ্খলা যখন স্রষ্টাকে আড়াল করে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an draws the widest lesson. Allah has tied created things to causes, crops to land, water and air, light to the sun and moon, rain to clouds, and bound cause to effect so firmly that the sun and moon have kept their courses for centuries, needing no repair. That firmness was proof of His power and wisdom, it says, yet it is what made people neglectful of Him. Seeing every effect tied to a visible cause, they fixed their eyes on the causes and took them for the real makers.",
            "bn": "মাআরিফুল কুরআন এখান থেকে সবচেয়ে বড় শিক্ষাটা বের করে। আল্লাহ সৃষ্টিকে কার্যকারণের সঙ্গে বেঁধে দিয়েছেন। ফসল জমি, পানি আর বাতাসের সঙ্গে, আলো সূর্য আর চাঁদের সঙ্গে, বৃষ্টি মেঘের সঙ্গে। কারণ আর ফলকে তিনি এত শক্ত করে বেঁধেছেন যে শতাব্দীর পর শতাব্দী সূর্য আর চাঁদ নিজের পথে চলছে, কোনো মেরামত লাগেনি। এই দৃঢ়তা তাঁর কুদরত আর হিকমতের প্রমাণ ছিল। অথচ এটাই মানুষকে তাঁর ব্যাপারে গাফেল করে দিল। প্রতিটি ফলকে দৃশ্যমান কারণের সঙ্গে বাঁধা দেখে তারা চোখ আটকে রাখল কারণের উপর, আর সেগুলোকেই আসল স্রষ্টা ভাবতে শুরু করল।"
          },
          {
            "en": "Prophets were sent and books revealed, it continues, to lift people above that shortsightedness, and these verses point to it. The next verse carries the picture on: thumma qabadnahu ilayna qabdan yasira, then We draw it in to Us, a gentle drawing in (25:46). Ma'arif adds that Allah is beyond body and direction, so the drawing in means the shade shortens by His power. None of the commentaries fetched for this verse attaches a hadith to it. The same condition, had We willed, returns a few verses on, at 25:51.",
            "bn": "মাআরিফুল কুরআন আরও বলে, এই সংকীর্ণ দৃষ্টি থেকে মানুষকে উপরে তুলতেই নবীদের পাঠানো হয়েছে, কিতাব নাযিল হয়েছে, আর এ আয়াতগুলো সেদিকেই ইশারা করে। পরের আয়াত ছবিটাকে এগিয়ে নেয়: সুম্মা কাবাদনাহু ইলাইনা কাবদাই ইয়াসীরা, তারপর আমি তাকে নিজের দিকে গুটিয়ে আনি, ধীরে ধীরে (২৫:৪৬)। মাআরিফুল কুরআন মনে করিয়ে দেয়, আল্লাহ দেহ ও দিকের ঊর্ধ্বে, তাই গুটিয়ে আনার মানে তাঁর কুদরতে ছায়া ছোট হয়ে আসে। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি। ইচ্ছার একই শর্ত, 'আমি চাইলে', কয়েক আয়াত পরে ২৫:৫১-এ আবার আসে।"
          }
        ]
      }
    ]
  },
  "25:46": {
    "sections": [
      {
        "h": {
          "en": "The Shade's Third Movement",
          "bn": "ছায়ার তৃতীয় দৃশ্য"
        },
        "p": [
          {
            "en": "Thumma qabadnahu ilayna qabdan yasira: then We drew it in to Us, an easy drawing in. The verse is five words long and cannot stand alone, because its \"it\" belongs to the verse before. There the Lord stretched the shade, could have made it still, and made the sun a guide over it (25:45). Now the movement closes, and what was spread is collected. The reflection on 25:45 follows the stretching. Here we stay with the withdrawal, and with what the commentators ask about it: what was drawn in, when, and how.",
            "bn": "সুম্মা কাবাদনাহু ইলাইনা কাবদাই ইয়াসীরা: তারপর আমি তাকে নিজের দিকে গুটিয়ে নিলাম, সহজ এক গুটিয়ে নেওয়া। আয়াতটি মাত্র পাঁচ শব্দের, আর একা দাঁড়াতে পারে না। কারণ 'তাকে' বলতে যা বোঝায়, তা আছে আগের আয়াতে। সেখানে রব ছায়া বিছিয়েছেন, চাইলে তা স্থির রাখতে পারতেন, আর সূর্যকে করেছেন তার উপর দলীল (২৫:৪৫)। এবার সেই দৃশ্য শেষ হচ্ছে, যা বিছানো ছিল তা তুলে নেওয়া হচ্ছে। বিছানোর কথা আছে ২৫:৪৫ আয়াতের আলোচনায়। এ লেখা থাকবে গুটিয়ে নেওয়ার সঙ্গে, আর তাফসীরকারদের তিন প্রশ্নের সঙ্গে: কী গুটানো হলো, কখন, আর কেমন করে।"
          },
          {
            "en": "Al-Muyassar tells the two verses as one sequence. Allah stretched the shade from dawn to sunrise and made the sun a sign of it; then the shade shrank little by little, and the higher the sun climbed, the more it dwindled. The wording keeps that order, with thumma, then, standing before each new step. The speaker stays the same as well: We made, of the sun, and We drew it in, of the shade. Eyes see a sun rising. The verb names who is acting.",
            "bn": "মুয়াসসার দুই আয়াতকে একটানা এক ঘটনা হিসেবে বলে। আল্লাহ ফজর থেকে সূর্যোদয় পর্যন্ত ছায়া বিছিয়ে দিলেন, সূর্যকে করলেন তার চিহ্ন। তারপর ছায়া একটু একটু করে গুটিয়ে এল, সূর্য যত উপরে উঠল ছায়া তত কমল। আয়াতের শব্দেও এই ক্রম আছে, প্রতিটি নতুন ধাপের আগে বসেছে সুম্মা, 'তারপর'। বক্তাও একই থাকেন। সূর্যের বেলায় 'আমি করেছি', ছায়ার বেলায় 'আমি গুটিয়ে নিয়েছি'। চোখ দেখে সূর্য উঠছে। কাজটা কার, তা বলে দেয় ক্রিয়াটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Gathering What Lay Open",
          "bn": "ছড়ানো জিনিস গুটিয়ে আনা"
        },
        "p": [
          {
            "en": "Al-Baghawi defines the key word: al-qabd is jam' al-munbasit min ash-shay', the gathering of what is spread out of a thing. The definition fits his picture of the scene. Before sunrise, he says, shade covers the whole earth, and when the sun rises Allah draws the shade in, part by part. So the word assumes something already lying open. It answers madda, He stretched, in 25:45. The Lord who extends a thing is the One who gathers it, and neither happens by itself.",
            "bn": "মূল শব্দটির সংজ্ঞা দেন বাগাভী। কাব্দ মানে জাম'উল মুম্বাসিতি মিনাশ শাই, কোনো জিনিসের যা ছড়িয়ে আছে তা গুটিয়ে আনা। তাঁর আঁকা ছবির সঙ্গে সংজ্ঞাটি মিলে যায়। তিনি বলেন, সূর্য ওঠার আগে ছায়া গোটা জমিনকে ঢেকে রাখে, আর সূর্য উঠলে আল্লাহ সেই ছায়া অংশ অংশ করে গুটিয়ে নেন। অর্থাৎ শব্দটি ধরেই নেয়, আগে থেকে কিছু একটা বিছানো আছে। ২৫:৪৫ আয়াতের মাদ্দা, 'তিনি বিছিয়েছেন', এর জবাব যেন এই শব্দ। যে রব বিছিয়ে দেন, গুটিয়েও নেন তিনিই। কোনোটাই আপনা-আপনি ঘটে না।"
          },
          {
            "en": "The Qur'an uses the same root elsewhere. In 67:19 birds spread their wings overhead and draw them in, wa-yaqbidna. In 2:245 Allah withholds and extends, yaqbidu wa-yabsut, a line whose meanings are followed in the reflection on that verse. Placing these beside ours compares the wording only; the commentaries read here do not make the link. It helps the ear all the same. Open and gathered are two states of one thing, and in each of these verses both states are under Allah's care.",
            "bn": "একই ধাতুর শব্দ কুরআনে অন্য জায়গাতেও আছে। ৬৭:১৯ আয়াতে পাখিরা মাথার উপর ডানা মেলে, আবার গুটিয়ে নেয়, ওয়া ইয়াকবিদনা। ২:২৪৫ আয়াতে আল্লাহ সংকুচিত করেন আর প্রশস্ত করেন, ইয়াকবিদু ওয়া ইয়াবসুত। সে কথার অর্থগুলো আছে ওই আয়াতের আলোচনায়। এখানে মেলানো হচ্ছে শুধু শব্দ। যে তাফসীরগুলো দেখা হয়েছে, তারা এই যোগসূত্র টানেনি। তবু কান তাতে সাহায্য পায়। মেলা আর গুটানো একই জিনিসের দুই অবস্থা, আর এসব আয়াতের প্রতিটিতে দুই অবস্থাই আল্লাহর তত্ত্বাবধানে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Does \"It\" Point To?",
          "bn": "'তাকে' বলতে কাকে?"
        },
        "p": [
          {
            "en": "The pronoun in qabadnahu is small, yet it has been read in more than one way. The first reading is the shade. Al-Baghawi says so in two words, ya'ni az-zill, meaning the shade. Al-Qurtubi opens with the same: He means that stretched shade. Ibn Kathir puts the shade first too, then adds with qila, it is said, that it is the sun. He names no one for that second view and does not argue for either.",
            "bn": "কাবাদনাহু শব্দের শেষের সর্বনামটি ছোট, অথচ তা একাধিকভাবে পড়া হয়েছে। প্রথম পাঠে এটি ছায়া। বাগাভী দুই শব্দে বলে দেন, ইয়া'নিয যিল্ল, অর্থাৎ ছায়া। কুরতুবীও শুরু করেন একই কথায়: উদ্দেশ্য হলো সেই বিছানো ছায়া। ইবন কাসীরও ছায়াকেই আগে রাখেন, তারপর 'কীলা', অর্থাৎ 'বলা হয়েছে' দিয়ে যোগ করেন যে তা সূর্য। দ্বিতীয় মতটি কার, তিনি বলেন না। কোনোটির পক্ষে যুক্তিও দেন না।"
          },
          {
            "en": "At-Tabari's own paraphrase, given as he closes his comment on the verse before, is different. Then We drew in to Us, he writes, that guide, the sun over the shade, with a hidden and swift drawing in, by the fay' that We bring in the evening. On this account the sun's guiding is what gets gathered, and the afternoon shade is the means. He also reports, with qila, the view that the pronoun returns to the shade itself, drawn in after the sun has set.",
            "bn": "তাবারীর নিজের ব্যাখ্যা অন্য রকম। আগের আয়াতের আলোচনা শেষ করতে গিয়ে তিনি তা দেন। তাঁর ভাষায়: তারপর আমি সেই দলীলকে, ছায়ার উপর সূর্যকে, নিজের দিকে গুটিয়ে নিলাম, গোপন ও দ্রুত এক গুটিয়ে নেওয়ায়, বিকেলে যে ফাই আমি নিয়ে আসি তা দিয়ে। এ হিসাবে গুটানো হয় সূর্যের পথ দেখানোটা, আর তার মাধ্যম হলো বিকেলের ছায়া। 'কীলা' দিয়ে তিনি অন্য মতটিও আনেন: সর্বনামটি ছায়ার দিকেই ফেরে, আর তা গুটানো হয় সূর্য ডোবার পর।"
          },
          {
            "en": "Al-Qurtubi keeps a view close to that, again with qila: We drew in the light of the sun by the fay', an easy drawing in. So the readings face each other. If the pronoun is the shade, light clears the shade away. If it is the sun's light, the returning shade covers the light. Most of the commentaries read here take the shade, and this reflection leaves the others beside it. Fay', the evening partner of zill, is explained in the reflection on 25:45.",
            "bn": "কাছাকাছি একটি মত কুরতুবীও রেখেছেন, সেটিও 'কীলা' দিয়ে: আমি ফাই দিয়ে সূর্যের আলোকে গুটিয়ে নিলাম, সহজ এক গুটিয়ে নেওয়া। তাহলে পাঠগুলো দাঁড়ায় মুখোমুখি। সর্বনামটি ছায়া হলে আলো এসে ছায়াকে সরায়। আর তা সূর্যের আলো হলে ফিরে আসা ছায়া আলোকে ঢেকে দেয়। এখানে দেখা তাফসীরগুলোর বেশির ভাগ ছায়াকেই নেয়, আর এ লেখা বাকি মতগুলোকেও পাশে রেখে দিচ্ছে। ফাই হলো যিল্লের বিকেলবেলার জোড়া। তার ব্যাখ্যা আছে ২৫:৪৫ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "By Sunrise or by Nightfall",
          "bn": "সূর্যোদয়ে, নাকি রাত নামলে"
        },
        "p": [
          {
            "en": "Even those who agree on the shade differ about the hour. The first account watches the morning. Al-Qurtubi says the shade stays in this air for the span between dawn and sunrise; when the sun rises the shade is gathered, and the sun's rays take its place, shining on the earth until it sets. He names Abu Malik and Ibrahim at-Taymi for the view that the gathering is done by the sun: once it rises, the shade starts to go, bit by bit. Al-Baghawi explains it the same way.",
            "bn": "সর্বনামটি ছায়া, এ কথায় যাঁরা একমত, সময় নিয়ে তাঁদের মধ্যেও ভিন্নতা আছে। এক ব্যাখ্যার চোখ সকালের দিকে। কুরতুবী বলেন, এই আকাশে ছায়া থাকে ফজর থেকে সূর্যোদয় পর্যন্ত সময়টুকু। সূর্য উঠলে ছায়া গুটিয়ে যায়, তার জায়গা নেয় সূর্যের কিরণ, আর ডোবা পর্যন্ত তা জমিনকে আলোকিত রাখে। গুটানোর কাজটা হয় সূর্য দিয়ে, এ মত তিনি আনেন আবু মালিক ও ইবরাহীম তাইমীর নামে: সূর্য উঠলেই ছায়া একটু একটু করে যেতে শুরু করে। বাগাভীর ব্যাখ্যাও তা-ই।"
          },
          {
            "en": "Another account waits for evening. Al-Qurtubi gives it to some people: the gathering comes with sunset, because until the sun has set some shade remains, and its passing is complete only when night arrives and darkness enters upon it. The view at-Tabari relays reasons in the same way: when the sun sets, the stretched shade is gone, and that is the time of its drawing in. Al-Qurtubi's first account sees that hour differently. After sunset there is no shade there, it says, only what is left of the daylight.",
            "bn": "আরেক ব্যাখ্যা সন্ধ্যার অপেক্ষায় থাকে। কুরতুবী তা আনেন একদল লোকের কথা হিসেবে। তাঁদের মতে ছায়া গুটানো হয় সূর্যাস্তে। কারণ সূর্য না ডোবা পর্যন্ত কিছু ছায়া থেকেই যায়, আর তা পুরোপুরি মিলিয়ে যায় কেবল রাত এলে, অন্ধকার তার উপর নেমে পড়লে। তাবারী যে মতটি বর্ণনা করেন, তার যুক্তিও একই: সূর্য ডুবলে বিছানো ছায়া হারিয়ে যায়, আর সেটাই তাকে গুটানোর সময়। কুরতুবীর প্রথম ব্যাখ্যা ওই সময়টাকে অন্যভাবে দেখে। সূর্যাস্তের পর সেখানে ছায়া বলে কিছু নেই, আছে শুধু দিনের আলোর বাকিটুকু।"
          },
          {
            "en": "As-Sa'di and al-Muyassar stay with the climbing sun: the higher it goes, the smaller the shade, until, as-Sa'di says, it is gone altogether. Ma'arif al-Qur'an, reading both verses together, follows the whole day, with shades long at sunrise, shortest at noon and long again before sunset, and takes this verse as the shortening. This reflection does not choose between the hours. At either one, something spread across the land is taken back, and a reader can go out and watch.",
            "bn": "সা'দী আর মুয়াসসার থাকেন উপরে উঠতে থাকা সূর্যের সঙ্গে। সূর্য যত ওঠে, ছায়া তত ছোট হয়, আর সা'দীর কথায়, শেষে একেবারেই চলে যায়। মাআরিফুল কুরআন দুই আয়াত একসঙ্গে পড়ে গোটা দিনটাকে অনুসরণ করে। সূর্য ওঠার সময় ছায়া লম্বা, দুপুরে সবচেয়ে ছোট, সূর্যাস্তের আগে আবার লম্বা। এ আয়াতকে সে নেয় ছায়া ছোট হয়ে আসার অর্থে। কোন সময়টা ঠিক, এ লেখা তা বেছে নিচ্ছে না। দুই সময়েই জমিনজুড়ে বিছানো কিছু একটা ফিরিয়ে নেওয়া হয়, আর পাঠক বাইরে গিয়ে তা নিজেই দেখতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Yasir: Swift, Hidden, Easy",
          "bn": "ইয়াসীর: দ্রুত, গোপন, সহজ"
        },
        "p": [
          {
            "en": "Yasir describes the manner, and here the early authorities part. At-Tabari lists two views. From Ibn 'Abbas he reports sari'an, swiftly, which al-Qurtubi also gives from ad-Dahhak. From Mujahid and Ibn Jurayj he reports khafiyyan, hidden. Al-Qurtubi adds Qatada to that side, and al-Baghawi chooses the same word for his own gloss. Ibn Kathir brings one more, from Ayyub ibn Musa: qalilan qalilan, little by little. Al-Muyassar's phrase for the shrinking shade, yasiran yasiran, sits close to that last one.",
            "bn": "ইয়াসীর শব্দটি বলে গুটানোর ধরনটা কেমন, আর এখানেই আগের যুগের আলেমদের কথা আলাদা হয়ে যায়। তাবারী দুটি মত আনেন। ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন সারী'আন, দ্রুত। কুরতুবী একই কথা আনেন দাহহাক থেকেও। আর মুজাহিদ ও ইবন জুরাইজ থেকে তাবারী বর্ণনা করেন খাফিয়্যান, গোপনে। এ পক্ষে কুরতুবী যোগ করেন কাতাদাকে, আর বাগাভী নিজের ব্যাখ্যায় এই শব্দটিই বেছে নেন। ইবন কাসীর আইয়ুব ইবন মূসা থেকে আরেকটি আনেন: কালীলান কালীলা, একটু একটু করে। ছায়া কমার কথা মুয়াসসার বলে ইয়াসীরান ইয়াসীরা শব্দে, যা এই শেষ কথাটির কাছাকাছি।"
          },
          {
            "en": "Swift and hidden are not the same claim, and at-Tabari records them as separate views. Then he goes back to the language. Yasir, he says, is from yusr, ease, and in the speech of the Arabs it is what is simple and light. The sense can therefore turn towards what is related from Ibn 'Abbas and from Mujahid alike, because the ease of drawing the shade in may come with quickness and with hiddenness. The root makes room for both reports, and neither is thrown out.",
            "bn": "দ্রুত আর গোপন এক কথা নয়, তাবারীও এ দুটিকে আলাদা মত হিসেবেই লেখেন। তারপর তিনি ফিরে যান ভাষার কাছে। তাঁর মতে ইয়াসীর এসেছে ইউসর থেকে, মানে সহজতা। আরবদের কথায় ইয়াসীর হলো যা সহজ ও হালকা। তাই ইবন আব্বাস (রাঃ) আর মুজাহিদ, দুজনের বর্ণনার দিকেই অর্থটা যেতে পারে। কারণ ছায়া গুটানো যে সহজ, তা দ্রুততার মধ্যেও ফুটতে পারে, গোপনে ঘটার মধ্যেও। মূল শব্দটি দুই বর্ণনাকেই জায়গা দেয়, কোনোটিকে বাদ দিতে হয় না।"
          },
          {
            "en": "Ibn Kathir's Arabic also starts from ease. Yasiran, he says, means sahlan, easily, and only then does he list swift, hidden and little by little. Al-Qurtubi ties the ease to its owner: drawing it in is easy for Us, he explains, and every matter of our Lord is easy for Him. With that, the word is no longer only about how fast a shadow moves. It speaks of Him who moves it, for whom clearing the shade from a whole land is no labour.",
            "bn": "ইবন কাসীরও শুরু করেন সহজতা দিয়ে। তাঁর আরবিতে ইয়াসীরান মানে সাহলান, সহজে। দ্রুত, গোপন আর একটু একটু করে, এসব কথা তিনি আনেন তার পরে। সহজটা কার জন্য, কুরতুবী তা বলে দেন। তাঁর ব্যাখ্যায় একে গুটিয়ে নেওয়া আমার জন্য সহজ, আর আমাদের রবের প্রতিটি কাজই তাঁর জন্য সহজ। তখন শব্দটি আর শুধু ছায়ার গতির কথা থাকে না। যিনি ছায়া সরান, কথাটা তাঁকে নিয়েও। গোটা এক জমিন থেকে ছায়া তুলে নিতে তাঁর কোনো কষ্ট নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "As Fine as a Thread",
          "bn": "সুতার মতো সরু সীমা"
        },
        "p": [
          {
            "en": "Why would something as large as the shade over a land be drawn in unseen? Ibn Jurayj, in at-Tabari's report, offers an image: what lies between the sun and the shade is like a thread. As-Suddi, quoted by Ibn Kathir, follows the withdrawal to its end. It is a hidden drawing in, he says, until no shade is left on earth except under a roof or under a tree. What covered everything is reduced to the small patches people stand beneath.",
            "bn": "গোটা জমিনের উপরের ছায়া এত বড় জিনিস, তা চোখের আড়ালে গুটানো হয় কীভাবে? তাবারীর বর্ণনায় ইবন জুরাইজ একটা ছবি দেন: সূর্য আর ছায়ার মাঝখানে যা আছে, তা সুতার মতো। ইবন কাসীরের উদ্ধৃতিতে সুদ্দী এই গুটিয়ে নেওয়াকে শেষ পর্যন্ত অনুসরণ করেন। তিনি বলেন, এ এক গোপন গুটিয়ে নেওয়া, শেষে জমিনে আর কোনো ছায়া থাকে না, থাকে শুধু ছাদের নিচে বা গাছের নিচে। যা সবকিছু ঢেকে রেখেছিল, তা এসে ঠেকে মানুষের দাঁড়ানোর মতো ছোট ছোট টুকরায়।"
          },
          {
            "en": "The evening reading explains the hiddenness in its own way. At-Tabari relays, with qila, that the word was chosen because the shade does not all leave at once after sunset, nor does the darkness all arrive together. The shade is drawn in unseen, one piece after another, and each piece taken is followed by a piece of the dark. Al-Qurtubi gives nearly the same explanation as the meaning of Qatada's word, and says it is Mujahid's view as well: it does not pass in a single stroke.",
            "bn": "সন্ধ্যার পাঠ এই গোপনীয়তার ব্যাখ্যা দেয় নিজের মতো করে। তাবারী 'কীলা' দিয়ে বর্ণনা করেন, শব্দটি এসেছে এ কারণে যে সূর্যাস্তের পর ছায়া একবারে সবটা চলে যায় না, অন্ধকারও একসঙ্গে সবটা এসে পড়ে না। ছায়া গুটানো হয় চুপিসারে, এক অংশের পর আরেক অংশ, আর প্রতিটি অংশের পিছু পিছু আসে অন্ধকারের একটি অংশ। কাতাদার কথার অর্থ হিসেবে কুরতুবী প্রায় একই ব্যাখ্যা দেন, আর বলেন মুজাহিদের মতও এটাই। ছায়া এক ধাক্কায় মিলিয়ে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "To Us, by His Power",
          "bn": "ইলাইনা: আমার দিকে, কুদরতে"
        },
        "p": [
          {
            "en": "The verse says ilayna, to Us, and a listener may imagine the shade travelling somewhere. Ma'arif al-Qur'an removes that picture. It is well known, it says, that Allah is beyond body and direction, so there is no question of the shade being pulled towards Him in that sense; the meaning is that the shade shortens by His supreme power. The word still matters to the reader. It keeps the shade's going from looking like a mere absence, as if it had simply run out.",
            "bn": "আয়াতে আছে ইলাইনা, 'আমার দিকে'। শুনে মনে হতে পারে, ছায়াটা বুঝি কোথাও চলে যাচ্ছে। মাআরিফুল কুরআন সে ছবি সরিয়ে দেয়। তার কথায়, এ তো জানা বিষয় যে আল্লাহ দেহ ও দিকের ঊর্ধ্বে। তাই ওই অর্থে তাঁর দিকে ছায়া টেনে নেওয়ার প্রশ্নই ওঠে না। উদ্দেশ্য হলো, ছায়া ছোট হয় তাঁর পরিপূর্ণ কুদরতে। তবু পাঠকের কাছে শব্দটির মূল্য আছে। ছায়ার চলে যাওয়াকে সে নিছক ফুরিয়ে যাওয়া বলে মনে হতে দেয় না।"
          },
          {
            "en": "Al-Qurtubi's gloss, easy for Us, 'alayna, puts the weight on power as well. The Qur'an uses that pair of words for something far larger. In 50:44 the gathering of the dead is hashrun 'alayna yasir, a gathering easy for Us. The commentaries read here do not join the two verses, so this is only a likeness of wording. Even so, someone who has watched the shade gathered from a whole landscape has already seen a small picture of what easy means there.",
            "bn": "কুরতুবীর ব্যাখ্যা, 'আমার জন্য সহজ', আলাইনা, সেটাও জোর দেয় কুদরতের উপর। কুরআন এই দুই শব্দের জোড়া ব্যবহার করেছে আরও অনেক বড় কিছুর জন্য। ৫০:৪৪ আয়াতে মৃতদের জড়ো করা হলো হাশরুন আলাইনা ইয়াসীর, এমন এক সমাবেশ যা আমার জন্য সহজ। এখানে দেখা তাফসীরগুলো দুই আয়াতকে জোড়েনি, তাই মিলটা শুধু শব্দের। তবু যে মানুষ বিরাট এক প্রান্তর থেকে ছায়া গুটিয়ে যেতে দেখেছে, সেখানে 'সহজ' কথাটার মানে কী, তার ছোট একটা ছবি সে আগেই দেখে ফেলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Seasons, Benefits, Prayer Times",
          "bn": "ঋতু, উপকার আর নামাযের ওয়াক্ত"
        },
        "p": [
          {
            "en": "As-Sa'di widens the view. Shade and sun follow one another over people, who see it with their own eyes. From that come the alternation of night and day, the succession of the seasons and many benefits. All this, he says, is among the clearest proofs of Allah's power and greatness, of the fullness of His mercy and of His care for His servants, and that He alone is worshipped, praised, loved and magnified. Al-Muyassar closes on the same note: He alone deserves worship.",
            "bn": "সা'দী দৃষ্টিটা বড় করেন। মানুষের উপর ছায়া আর রোদ একের পর এক আসে, মানুষ তা নিজের চোখেই দেখে। এ থেকেই আসে রাত আর দিনের পালাবদল, ঋতুর পর ঋতু, আর বহু উপকার। তাঁর মতে এসবই আল্লাহর কুদরত ও মহিমার, তাঁর রহমতের পূর্ণতার আর বান্দাদের প্রতি তাঁর যত্নের সবচেয়ে স্পষ্ট প্রমাণগুলোর মধ্যে পড়ে। আরও প্রমাণ যে ইবাদত, প্রশংসা, ভালোবাসা আর সম্মান কেবল তাঁরই। মুয়াসসারও শেষ করে একই সুরে: ইবাদতের যোগ্য একমাত্র তিনি।"
          },
          {
            "en": "None of the commentaries read here attaches a hadith to this verse. A general narration, not spoken about it, shows the shade serving worship. In Sahih Muslim (612), from 'Abdullah ibn 'Amr, the Prophet ﷺ sets out the times of the prayers. One version mentions, for the noon prayer, the sun's passing its height and a man's shadow equal to his length, and it places the dawn prayer between the break of dawn and sunrise. Another line of that hadith is quoted in the reflection on 84:18.",
            "bn": "এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে হাদীস জুড়ে দেয়নি। তবে একটি সাধারণ বর্ণনা আছে, যা এ আয়াত প্রসঙ্গে বলা নয়। সেখানে দেখা যায়, ছায়া ইবাদতের কাজেও লাগে। সহীহ মুসলিমে (৬১২) আব্দুল্লাহ ইবন আমর (রাঃ) থেকে এসেছে, নবী ﷺ নামাযের ওয়াক্তগুলো বলে দিয়েছেন। এক বর্ণনায় যোহরের বেলায় আছে সূর্য ঢলে পড়া আর মানুষের ছায়া তার নিজের সমান হওয়ার কথা। আর ফজরের ওয়াক্ত রাখা হয়েছে সুবহে সাদিক থেকে সূর্যোদয়ের মাঝে। হাদীসটির আরেকটি অংশ উদ্ধৃত আছে ৮৪:১৮ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "While It Is Still Spread",
          "bn": "যতক্ষণ বিছানো আছে"
        },
        "p": [
          {
            "en": "The commentaries read here keep the verse to shade and sunlight. What follows is a reader's reflection, not their teaching. Much that leaves us leaves in this way: a season of health, a free hour, a parent's strength, drawn in so quietly that we notice only when the line has moved. The verse does not explain such losses. It does teach us to ask who gathers as well as who gives, and the shade it speaks of is spread again with the next dawn.",
            "bn": "এখানে দেখা তাফসীরগুলো আয়াতটিকে ছায়া আর রোদের কথাতেই রাখে। এরপর যা বলা হচ্ছে তা একজন পাঠকের ভাবনা, তাদের শিক্ষা নয়। আমাদের কাছ থেকে যা চলে যায়, তার অনেকটা এভাবেই যায়। সুস্থতার কিছু দিন, একটা অবসর সময়, মা-বাবার শরীরের জোর। এত চুপচাপ গুটিয়ে যায় যে টের পাই সীমারেখাটা সরে যাওয়ার পর। এসব হারানোর ব্যাখ্যা আয়াতটি দেয় না। তবে কে দেন, শুধু তা নয়, কে গুটিয়ে নেন সেটাও জিজ্ঞেস করতে শেখায়। আর যে ছায়ার কথা এখানে, পরের ভোরে তা আবার বিছানো হয়।"
          },
          {
            "en": "A small practice can come from this. Choose one shadow you pass every day, a wall by the gate or a tree on the road. Look at it early, and again before noon, and tell yourself: my Lord stretched this, and my Lord is drawing it in. Then ask what in your own day is being gathered while you look elsewhere, and use it while it is still spread. The night that comes after the shade has its own verse, 25:47.",
            "bn": "এখান থেকে ছোট একটা অভ্যাস গড়া যায়। প্রতিদিন যে ছায়ার পাশ দিয়ে যান, তার একটা বেছে নিন। গেটের পাশের দেয়াল হতে পারে, রাস্তার কোনো গাছও হতে পারে। ভোরে একবার দেখুন, দুপুরের আগে আরেকবার। মনে মনে বলুন: আমার রব এটা বিছিয়েছিলেন, আমার রবই এটা গুটিয়ে নিচ্ছেন। তারপর ভাবুন, আপনি অন্যদিকে তাকিয়ে থাকতে থাকতে নিজের দিনের কোন জিনিসটা গুটিয়ে যাচ্ছে। বিছানো থাকতেই তা কাজে লাগান। ছায়ার পরে যে রাত আসে, তার কথা আছে ২৫:৪৭ আয়াতে।"
          }
        ]
      }
    ]
  },
  "25:47": {
    "sections": [
      {
        "h": {
          "en": "After the Shadow Is Drawn In",
          "bn": "ছায়া গুটিয়ে নেওয়ার পর"
        },
        "p": [
          {
            "en": "Wa huwa-lladhi ja'ala lakumu-l-layla libasan wa-n-nawma subatan wa ja'ala-n-nahara nushura: and it is He who made the night a garment for you, and sleep a rest, and made the day a rising. The verse sits in a run of signs. Just before it, 25:45 and 25:46 describe the shadow stretched out and then drawn in. Ibn Kathir's abridged commentary reports from Ibn 'Abbas, Mujahid, Qatadah and others that this is the stretch from the first light of dawn until sunrise, and from as-Suddi that the withdrawal is gentle and concealed.",
            "bn": "ওয়া হুওয়াল্লাযী জাআলা লাকুমুল লাইলা লিবাসাঁও ওয়ান নাওমা সুবাতাঁও ওয়া জাআলান নাহারা নুশূরা: তিনিই তোমাদের জন্য রাতকে করেছেন পোশাক, ঘুমকে বিশ্রাম, আর দিনকে করেছেন জেগে ওঠার সময়। আয়াতটি নিদর্শনের একটা ধারার ভেতরে বসানো। ঠিক আগে ২৫:৪৫ ও ২৫:৪৬ আয়াতে ছায়ার কথা: তা ছড়িয়ে দেওয়া হয়, তারপর গুটিয়ে নেওয়া হয়। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ইবন আব্বাস, মুজাহিদ, কাতাদা ও অন্যদের থেকে জানায়, এ হলো ভোরের প্রথম আলো থেকে সূর্য ওঠা পর্যন্ত সময়টুকু। সুদ্দী বলেন, গুটিয়ে নেওয়াটা হয় কোমলভাবে, চোখের আড়ালে।"
          },
          {
            "en": "At-Tabari joins our verse to that scene in his opening sentence: the One who stretched the shadow and made the sun its guide is the One who made the night a garment for you, O people. Ibn Kathir's abridged commentary heads the whole passage as evidence of the Creator and of His power to make pairs of opposites. The same opening, wa huwa-lladhi, returns at 25:48, where the verse itself says He sends the winds as good tidings ahead of His mercy and sends down pure water, and again at 25:53 and 25:54.",
            "bn": "তাবারী প্রথম বাক্যেই আমাদের আয়াতকে ওই দৃশ্যের সঙ্গে জুড়ে দেন। যিনি ছায়া ছড়িয়ে দিয়েছেন আর সূর্যকে তার পথপ্রদর্শক করেছেন, হে মানুষ, তিনিই তোমাদের জন্য রাতকে পোশাক বানিয়েছেন। ইবন কাসীরের সংক্ষিপ্ত সংস্করণ গোটা অংশটির শিরোনাম দেয় স্রষ্টার অস্তিত্বের প্রমাণ, আর পরস্পরবিরোধী জোড়া সৃষ্টিতে তাঁর ক্ষমতা। একই সূচনা, ওয়া হুওয়াল্লাযী, আবার আসে ২৫:৪৮ আয়াতে। সেখানে আয়াত নিজেই বলে, তিনি তাঁর রহমতের আগে আগে সুসংবাদ হিসেবে বাতাস পাঠান আর আকাশ থেকে পবিত্র পানি নামান। এরপর একই সূচনা আসে ২৫:৫৩ ও ২৫:৫৪ আয়াতেও।"
          }
        ]
      },
      {
        "h": {
          "en": "Libas: The Night as Clothing",
          "bn": "লিবাস: রাত যেন পোশাক"
        },
        "p": [
          {
            "en": "Libas is the ordinary Arabic word for clothing, and the commentators agree on what it carries here: covering. Ibn Kathir says the night clothes all that exists and wraps over it, and he sets beside it two oaths on the same image: by the night when it covers, 92:1, and by the night when it covers it, 91:4. Al-Baghawi says its darkness envelops everything as a garment envelops the one who wears it. The Muyassar puts it most simply: the night screens you with its darkness as clothing screens you.",
            "bn": "লিবাস আরবিতে পোশাকের সাধারণ শব্দ। এখানে শব্দটি কী বোঝায়, তা নিয়ে মুফাসসিরগণ একমত: ঢেকে রাখা। ইবন কাসীর বলেন, রাত গোটা সৃষ্টিজগৎকে পোশাকের মতো পরিয়ে দেয়, তার ওপর ছেয়ে যায়। পাশে তিনি একই ছবির দুটি শপথ রাখেন: শপথ রাতের, যখন তা ঢেকে ফেলে (৯২:১), আর শপথ রাতের, যখন তা একে ঢেকে দেয় (৯১:৪)। বাগাভী বলেন, রাতের অন্ধকার সবকিছুকে এমনভাবে জড়িয়ে নেয়, যেভাবে পোশাক তার পরিধানকারীকে জড়িয়ে রাখে। মুয়াসসার সবচেয়ে সহজ করে বলে: পোশাক যেমন আপনাকে আড়াল করে, রাতও তেমনি অন্ধকার দিয়ে আপনাকে আড়াল করে।"
          },
          {
            "en": "At-Tabari gives the covering a purpose. Allah made the night a junnah for His creatures, a shelter in which they take cover and settle, so that it became a screen for them just as the clothes they are dressed in screen them. Al-Qurtubi reports him calling the description a comparison, since the night hides things and spreads over them. Ma'arif al-Qur'an pictures a natural sheet laid over everything, the way a dress covers a body. The verb ja'ala lakum, He made for you, frames the darkness as a provision, and as-Sa'di opens by calling it part of Allah's mercy and gentleness towards you.",
            "bn": "তাবারী এই ঢেকে রাখার একটা উদ্দেশ্য দেখান। আল্লাহ রাতকে তাঁর সৃষ্টির জন্য জুন্নাহ, অর্থাৎ আশ্রয় বানিয়েছেন। সেখানে তারা আড়াল নেয়, স্থির হয়। ফলে রাত তাদের জন্য পর্দা হয়ে যায়, ঠিক যেমন গায়ের কাপড় তাদের ঢেকে রাখে। কুরতুবী তাবারীর কথা উদ্ধৃত করে জানান, এটি একটি উপমা: রাত জিনিসপত্র আড়াল করে আর সেগুলোর ওপর ছেয়ে থাকে। মাআরিফুল কুরআন ছবিটা আঁকে প্রকৃতির এক চাদর হিসেবে, যা সবকিছুর ওপর বিছানো, যেভাবে কাপড় শরীর ঢাকে। জাআলা লাকুম, তিনি তোমাদের জন্য বানিয়েছেন, এই ক্রিয়াটিই অন্ধকারকে দান হিসেবে পেশ করে। সা'দীও শুরু করেন এ কথা দিয়ে যে, এটি আপনাদের প্রতি আল্লাহর রহমত ও কোমলতারই অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Darkness Does Not Clothe Prayer",
          "bn": "অন্ধকার নামাযের সতর নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi records one practical error that the word libas once invited. Ibn al-'Arabi said that some careless people supposed a man who prays unclothed in the dark has done enough, since the night is a garment. He answers that this would equally allow a man to pray unclothed in his own house once he has shut the door. Covering in prayer, he says, is an act of worship that belongs to the prayer itself, not a precaution against people's eyes, and he adds that the point needs no lengthy argument.",
            "bn": "লিবাস শব্দটি একসময় একটা বাস্তব ভুলের সুযোগ করে দিয়েছিল, কুরতুবী সেটি লিখে রেখেছেন। ইবনুল আরাবী বলেন, কিছু অসতর্ক লোক ভেবেছিল, অন্ধকারে কেউ বস্ত্রহীন অবস্থায় নামায পড়লে তা চলে যাবে, কারণ রাত তো পোশাক। তাঁর জবাব: তাহলে তো ঘরের দরজা বন্ধ করে বস্ত্রহীন হয়ে নামায পড়াও জায়েয হয়ে যায়। তিনি বলেন, নামাযে সতর ঢাকা একটি ইবাদত, যা নামাযেরই অংশ। মানুষের চোখ থেকে বাঁচার জন্য এটি নয়। সঙ্গে যোগ করেন, এ নিয়ে লম্বা আলোচনার কোনো দরকার নেই।"
          },
          {
            "en": "The exchange is a small lesson in how to read a Quranic image. The night is called a garment because it covers, and the commentators draw from that the shelter, stillness and privacy it gives. It does not follow that every rule attached to clothing is met by darkness. The figure tells you what Allah has provided; it does not quietly cancel what He has required. Ibn al-'Arabi's refusal to dwell on the matter says something too: some misreadings answer themselves as soon as they are spoken aloud.",
            "bn": "ঘটনাটি কুরআনের কোনো উপমা কীভাবে পড়তে হয়, তার ছোট্ট একটা শিক্ষা। রাতকে পোশাক বলা হয়েছে কারণ রাত ঢেকে রাখে। মুফাসসিরগণ এখান থেকে আশ্রয়, স্থিরতা আর আড়ালের কথা বের করেন। কিন্তু তাই বলে পোশাকের সঙ্গে জড়ানো প্রতিটি বিধান অন্ধকার দিয়ে পূরণ হয়ে যায় না। উপমাটি জানায় আল্লাহ কী দিয়েছেন। তিনি যা ফরয করেছেন, উপমা চুপিসারে তা বাতিল করে না। ইবনুল আরাবী যে বিষয়টা নিয়ে বেশি কথা বাড়াননি, সেটাও একটা ইঙ্গিত। কিছু ভুল ব্যাখ্যা মুখে উচ্চারণ করলেই নিজের জবাব নিজেই দিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Subat: Sleep as a Cutting Off",
          "bn": "সুবাত: ঘুম যেন এক ছেদ"
        },
        "p": [
          {
            "en": "Subat is the word the translation renders rest, and here the commentators open the root itself. Al-Baghawi says the root sense of sabt is cutting off; a sleeper is called masbut because his work and his movement have been cut off. Ibn Kathir explains subat as a cutting off of movement so that bodies can rest. Ma'arif al-Qur'an follows the same line, deriving subat from sabt, to cut, and saying that sleep cuts a person off from the strain of mind and body, which is why the word is usually translated as rest.",
            "bn": "অনুবাদে সুবাতের অর্থ লেখা হয় বিশ্রাম। মুফাসসিরগণ এখানে শব্দটির মূল ধাতু খুলে দেখান। বাগাভী বলেন, সাবত শব্দের আসল অর্থ কেটে দেওয়া। ঘুমন্ত মানুষকে মাসবূত বলা হয়, কারণ তার কাজ আর নড়াচড়া কেটে গেছে। ইবন কাসীরের ব্যাখ্যায় সুবাত মানে নড়াচড়ায় ছেদ, যাতে শরীর বিশ্রাম পায়। মাআরিফুল কুরআনও একই পথে চলে। সুবাত এসেছে সাবত থেকে, যার অর্থ কাটা। ঘুম মানুষকে মন আর শরীরের চাপ থেকে কেটে আলাদা করে দেয়। এ কারণেই শব্দটির অনুবাদ সাধারণত করা হয় বিশ্রাম।"
          },
          {
            "en": "Al-Qurtubi gives the fullest account, and he does not reduce it to one meaning. He first glosses the phrase as rest for your bodies through your being cut off from your occupations. Then he lists what has been said of the root. One view takes it from stretching out: a woman sabatat her hair when she loosened it and let it fall, a man masbut is long of frame, and sleep comes with lying stretched out, in which there is rest. Another takes it from cutting off, and from it the Sabbath of the Jews, because they cut off work on that day.",
            "bn": "সবচেয়ে বিস্তারিত বিবরণ দেন কুরতুবী, আর তিনি একটিমাত্র অর্থে আটকে থাকেন না। প্রথমে বাক্যাংশটির ব্যাখ্যা দেন এভাবে: কাজকর্ম থেকে বিচ্ছিন্ন হওয়ার ফলে আপনাদের শরীরের বিশ্রাম। তারপর মূল ধাতু নিয়ে যত মত আছে, তা গুনে গুনে বলেন। এক মতে শব্দটি এসেছে টানটান হয়ে ছড়িয়ে পড়া থেকে। আরবরা বলে, মহিলা চুল সাবাতাত করেছে, অর্থাৎ খুলে ছেড়ে দিয়েছে। লম্বা গড়নের লোককে বলে মাসবূত। ঘুম আসে শরীর টানটান করে শুলে, আর তাতেই বিশ্রাম। আরেক মতে শব্দটি এসেছে কেটে দেওয়া থেকে। ইহুদিদের সাবত এখান থেকেই, কারণ সেদিন তারা কাজ থেকে বিচ্ছিন্ন থাকে।"
          },
          {
            "en": "A third view takes sabt as staying put in a place, so that subat is a kind of stillness, sleep being a rest from agitation and movement. Al-Qurtubi then reports al-Khalil saying that subat is heavy sleep: Allah made your sleep deep so that refreshment and rest would be complete. At-Tabari keeps to the effect rather than the root: rest by which your bodies rest and your limbs grow calm. Ibn Kathir adds why it is needed. The limbs tire from constant movement as people spread out by day for their livelihoods, and sleep brings rest to body and soul together.",
            "bn": "তৃতীয় মতে সাবত মানে এক জায়গায় অবস্থান করা। তাহলে সুবাত হলো এক রকম স্থিরতা, আর ঘুম মানে অস্থিরতা ও নড়াচড়া থেকে বিরতি। এরপর কুরতুবী খলীলের মত উল্লেখ করেন: সুবাত হলো গভীর ঘুম। অর্থাৎ আল্লাহ আপনাদের ঘুম গাঢ় করেছেন, যাতে ক্লান্তি পুরোপুরি কাটে, বিশ্রাম পূর্ণ হয়। তাবারী মূল ধাতুতে যান না, ফলাফলের কথা বলেন: এমন বিশ্রাম, যাতে আপনাদের শরীর জিরিয়ে নেয়, অঙ্গপ্রত্যঙ্গ শান্ত হয়। ইবন কাসীর বলেন এর প্রয়োজন কেন। দিনভর জীবিকার খোঁজে ছোটাছুটিতে অঙ্গপ্রত্যঙ্গ ক্লান্ত হয়ে পড়ে। ঘুম তখন শরীর ও রূহ, দুটোকেই একসঙ্গে বিশ্রাম দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Day for Spreading Out",
          "bn": "ছড়িয়ে পড়ার দিন"
        },
        "p": [
          {
            "en": "The third word divides the commentators, and the difference is worth keeping. For several of them nushur names what people do in the day. Ibn Kathir says people spread out in it for their livelihoods, their earnings and their affairs, and he sets beside it 28:73: out of His mercy He made for you the night and the day, that you may rest in it and seek of His bounty. The Muyassar says He made the day so that you spread out in the land and seek your living. Mujahid, in a report at-Tabari carries with its chain, says simply: one spreads out in it.",
            "bn": "তৃতীয় শব্দটি নিয়ে মুফাসসিরদের মধ্যে মতভেদ আছে, আর মতভেদটা ধরে রাখার মতো। কয়েকজনের কাছে নুশূর বোঝায় দিনে মানুষ যা করে। ইবন কাসীর বলেন, দিনে মানুষ জীবিকা, উপার্জন আর নানা কাজের জন্য ছড়িয়ে পড়ে। পাশে তিনি রাখেন ২৮:৭৩ আয়াত: তিনি তাঁর রহমতে তোমাদের জন্য রাত ও দিন বানিয়েছেন, যাতে তোমরা রাতে বিশ্রাম নাও আর তাঁর অনুগ্রহ খোঁজো। মুয়াসসার বলে, তিনি দিন বানিয়েছেন যাতে আপনারা জমিনে ছড়িয়ে পড়েন, রুজির খোঁজ করেন। তাবারী সনদসহ মুজাহিদের একটি বর্ণনা আনেন, যেখানে মুজাহিদ ছোট্ট করে বলেন: দিনে মানুষ ছড়িয়ে পড়ে।"
          },
          {
            "en": "As-Sa'di has people spreading out for their trade, their journeys and their work, so that the interests of life are kept standing. Al-Baghawi joins both senses in a single gloss: the day is a waking, and a time in which you spread out to seek provision and go about your occupations. Al-Qurtubi likewise starts from spreading out for a living. On this reading the verse moves from cover, to rest, to work, the plain order of a human day, and it gives the same pairing of rest and seeking bounty that 28:73 gives.",
            "bn": "সা'দীর বর্ণনায় মানুষ ছড়িয়ে পড়ে ব্যবসা, সফর আর নানা কাজে, আর তাতেই জীবনের প্রয়োজনগুলো টিকে থাকে। বাগাভী এক ব্যাখ্যাতেই দুটি অর্থ মিলিয়ে দেন: দিন হলো জাগরণ, আর এমন সময় যখন আপনারা রিযিকের খোঁজে ও নিজের কাজে ছড়িয়ে পড়েন। কুরতুবীও শুরু করেন জীবিকার জন্য ছড়িয়ে পড়ার অর্থ দিয়ে। এভাবে পড়লে আয়াতটি এগোয় আড়াল থেকে বিশ্রামে, বিশ্রাম থেকে কাজে। মানুষের একটা দিনের সাদামাটা ক্রম এটাই। ২৮:৭৩ আয়াত বিশ্রাম আর অনুগ্রহ খোঁজার যে জোড়া দেখায়, এখানেও সেই একই জোড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Waking as a Return to Life",
          "bn": "জেগে ওঠা যেন আবার বেঁচে ওঠা"
        },
        "p": [
          {
            "en": "At-Tabari prefers another sense. Nushur, he says, means that Allah made the day a waking and a life, from the Arabic phrase nashara al-mayyit, the dead man came back to life. He cites the poet al-A'sha, whose line ends with people crying out in wonder at the dead man returning to life, and the Quran's own usage at 25:3, where the false gods own neither death, nor life, nor nushur. The word, on his account, is the word of resurrection, applied to the morning.",
            "bn": "তাবারী অন্য একটি অর্থকে বেশি সঠিক মনে করেন। তাঁর মতে নুশূর মানে, আল্লাহ দিনকে বানিয়েছেন জাগরণ ও জীবনের সময়। শব্দটি এসেছে আরবদের কথা নাশারাল মাইয়িত থেকে, অর্থাৎ মৃত লোকটি আবার জীবিত হলো। প্রমাণ হিসেবে তিনি কবি আ'শার একটি পঙক্তি আনেন, যার শেষে মানুষ মৃতের জীবিত হয়ে ওঠা দেখে বিস্ময়ে চেঁচিয়ে ওঠে। কুরআনের নিজের ব্যবহারও আনেন ২৫:৩ আয়াত থেকে, যেখানে মিথ্যা উপাস্যদের হাতে না আছে মৃত্যু, না জীবন, না নুশূর। তাঁর ব্যাখ্যায় শব্দটি পুনরুত্থানেরই শব্দ, যা এখানে সকালের ওপর বসানো হয়েছে।"
          },
          {
            "en": "He gives his reason. The phrase follows and sleep a rest, which belongs to the night, so describing the day as waking and rising from sleep fits better, since sleep is the brother of death. He does not dismiss Mujahid: that reading, he says, is not far from correct, because Allah has said He made the day a livelihood, the wording of 78:11. But nushur is the verbal noun of nashara, so it sits closer to rising from death and from sleep. Al-Qurtubi likewise says the day's waking is likened to life following death.",
            "bn": "তাবারী কারণও বলেন। বাক্যাংশটি এসেছে 'আর ঘুমকে বিশ্রাম' কথার ঠিক পরে, আর ঘুম তো রাতের ব্যাপার। তাই দিনকে ঘুম থেকে জেগে ওঠা ও উঠে দাঁড়ানোর সময় বলাটাই বেশি মানানসই, কারণ ঘুম মৃত্যুর ভাই। মুজাহিদের মত তিনি উড়িয়ে দেন না। বলেন, সেটিও সঠিকের থেকে দূরে নয়, কারণ আল্লাহ জানিয়েছেন তিনি দিনকে জীবিকার সময় বানিয়েছেন, যা ৭৮:১১ আয়াতের ভাষা। তবে নুশূর হলো নাশারা ক্রিয়ার মূল রূপ, তাই মৃত্যু ও ঘুম থেকে উঠে দাঁড়ানোর অর্থের সঙ্গেই এর মিল বেশি। কুরতুবীও বলেন, দিনের জাগরণকে মৃত্যুর পর জীবনের সঙ্গে তুলনা করা হয়েছে।"
          },
          {
            "en": "Both at-Tabari and al-Qurtubi close the point with the Prophet's ﷺ words on waking, at-Tabari calling the narration sound. Al-Bukhari records it in his Sahih (6312): \"Narrated Hudhaifa: When the Prophet ﷺ went to bed, he would say: Bismika amutu wa ahya. And when he got up he would say: Al-hamdu lillahi-lladhi ahyana ba'da ma amatana wa ilayhi-n-nushur.\" That is: in Your name I die and I live; and praise be to Allah who gave us life after He caused us to die, and to Him is the rising (our translation). The waking words end on the very word of our verse.",
            "bn": "তাবারী ও কুরতুবী দুজনেই কথাটা শেষ করেন ঘুম থেকে জাগার সময় নবী ﷺ যা বলতেন তা দিয়ে। তাবারী বর্ণনাটিকে সহীহ বলেছেন। ইমাম বুখারী তাঁর সহীহ গ্রন্থে (৬৩১২) হুযাইফা (রাঃ) থেকে এটি এনেছেন: \"নবী ﷺ যখন বিছানায় যেতেন, বলতেন: বিসমিকা আমূতু ওয়া আহইয়া। আর যখন উঠতেন, বলতেন: আলহামদু লিল্লাহিল্লাযী আহইয়ানা বা'দা মা আমাতানা ওয়া ইলাইহিন নুশূর।\" অর্থাৎ, তোমার নামেই আমি মরি ও বাঁচি। আর সমস্ত প্রশংসা আল্লাহর, যিনি আমাদের মৃত্যু দেওয়ার পর জীবন দিয়েছেন, আর তাঁরই কাছে উত্থান (আমাদের অনুবাদ)। জাগরণের এ দোয়া শেষ হয় ঠিক আমাদের আয়াতের শব্দটিতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Night and Day in Measure",
          "bn": "মাপমতো রাত আর দিন"
        },
        "p": [
          {
            "en": "As-Sa'di reads the whole verse as mercy and gentleness, and he argues from its absence. Were there no night, he says, people would never settle and would carry on with their dealings without pause, and that would harm them to the utmost. Were the darkness to continue, their livelihoods and interests would come to a halt. So He made the day a nushur in which they spread out, and by it the interests of life are kept standing. On his account the blessing lies in the alternation, not in either half alone.",
            "bn": "সা'দী গোটা আয়াতটিকে পড়েন রহমত ও কোমলতা হিসেবে, আর যুক্তি দেন এগুলো না থাকলে কী হতো তা দেখিয়ে। তিনি বলেন, রাত না থাকলে মানুষ কখনো স্থির হতে পারত না, বিরামহীনভাবে কাজকারবার চালিয়ে যেত, আর তাতে তাদের চরম ক্ষতি হতো। আবার অন্ধকার যদি থেকেই যেত, তাহলে তাদের রুজি-রোজগার আর দরকারি কাজ সব থেমে যেত। তাই তিনি দিনকে বানিয়েছেন নুশূর, যখন মানুষ ছড়িয়ে পড়ে, আর তাতেই জীবনের প্রয়োজনগুলো দাঁড়িয়ে থাকে। তাঁর ব্যাখ্যায় নিয়ামতটা পালাবদলের মধ্যে, কোনো একটা অর্ধেকে নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an counts the blessings one by one. The night is one, made dark and cool because people sleep best in darkness and wake quickly in daylight; sleep is a second. A third is that people and animals all sleep at night by instinct. If each slept at a different hour, the waking would disturb the sleeping and no one could count on another's help, and no agreement among billions could have fixed a common hour so well. It adds that the urge to be awake and working by day is set in human nature in the same way.",
            "bn": "মাআরিফুল কুরআন নিয়ামতগুলো একটা একটা করে গোনে। রাত একটি নিয়ামত। রাতকে অন্ধকার ও শীতল করা হয়েছে, কারণ মানুষ অন্ধকারেই ভালো ঘুমায়, দিনের আলোয় ঘুম তাড়াতাড়ি ভেঙে যায়। ঘুম দ্বিতীয় নিয়ামত। তৃতীয়টি হলো, মানুষ ও প্রাণী সবাই স্বভাবগতভাবেই রাতে ঘুমায়। প্রত্যেকে ভিন্ন ভিন্ন সময়ে ঘুমালে জেগে থাকা লোকেরা ঘুমন্তদের বিরক্ত করত, আর কেউ কারও সাহায্যের ওপর ভরসা করতে পারত না। শত কোটি মানুষের কোনো চুক্তিও এত ভালোভাবে একটা অভিন্ন সময় ঠিক করে দিতে পারত না। মাআরিফ আরও বলে, দিনে জেগে কাজ করার তাগিদও একইভাবে মানুষের স্বভাবে বসিয়ে দেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Living the Returned Day",
          "bn": "ফিরে পাওয়া দিনটি"
        },
        "p": [
          {
            "en": "Put together, the sources give a reader three things to notice in an ordinary twenty-four hours. The dark that ends the working day is a garment handed over, not time stolen from him. The sleep that stops every plan is a cutting off that every limb needs, and that Ma'arif al-Qur'an says a person resists only with great effort. The morning carries the word for resurrection, and the Prophet ﷺ greeted it with praise for life given back after death. None of the three is earned, and each arrives on time.",
            "bn": "সব সূত্র একসঙ্গে রাখলে সাধারণ চব্বিশ ঘণ্টার মধ্যে তিনটি জিনিস চোখে পড়ে। যে অন্ধকার কাজের দিন শেষ করে দেয়, তা আপনার হাতে তুলে দেওয়া পোশাক, আপনার কাছ থেকে চুরি করা সময় নয়। যে ঘুম সব পরিকল্পনা থামিয়ে দেয়, তা এমন এক ছেদ যা প্রতিটি অঙ্গের দরকার। মাআরিফুল কুরআন বলে, মানুষ অনেক কষ্ট করেই কেবল তা ঠেকিয়ে রাখতে পারে। আর সকালের গায়ে লেগে আছে পুনরুত্থানের শব্দ। নবী ﷺ সকালকে বরণ করতেন মৃত্যুর পর ফিরে পাওয়া জীবনের জন্য আল্লাহর প্রশংসা দিয়ে। তিনটির কোনোটিই কেউ উপার্জন করে না, অথচ প্রতিটি ঠিক সময়ে এসে হাজির হয়।"
          },
          {
            "en": "That suggests a small practice. Before sleep, say the words of Hudhaifa's report, in Your name I die and I live, and mean the handing over. On waking, say the praise for life returned and to Him is the rising, before the phone or the worry takes hold. Then use the day as the verse frames it and as the commentators describe it: spread out, earn, travel, serve the people who depend on you. A day received as a return to life is harder to spend on nothing.",
            "bn": "এখান থেকে একটা ছোট্ট অভ্যাস গড়ে নেওয়া যায়। ঘুমানোর আগে হুযাইফা (রাঃ)-এর বর্ণনার কথাগুলো বলুন: তোমার নামেই আমি মরি ও বাঁচি। আর মনে মনে নিজেকে সঁপে দিন। জেগে উঠে ফোন বা দুশ্চিন্তা মাথায় চেপে বসার আগেই ফিরে পাওয়া জীবনের জন্য প্রশংসা করুন, আর বলুন: তাঁরই কাছে উত্থান। তারপর দিনটা কাজে লাগান সেভাবে, যেভাবে আয়াত দিনকে সাজিয়েছে আর মুফাসসিরগণ বর্ণনা করেছেন। ছড়িয়ে পড়ুন, উপার্জন করুন, সফর করুন, যারা আপনার ওপর নির্ভর করে তাদের সেবা করুন। যে দিনকে নতুন করে পাওয়া জীবন হিসেবে গ্রহণ করা হয়, তা অনর্থক কাটিয়ে দেওয়া কঠিন।"
          }
        ]
      }
    ]
  },
  "25:48": {
    "sections": [
      {
        "h": {
          "en": "Where This Verse Sits",
          "bn": "নিদর্শনের ধারায় এই আয়াত"
        },
        "p": [
          {
            "en": "The verse opens with a refrain that runs through this whole passage: wa huwa alladhi, and it is He who. A few lines earlier God points to the shadow He stretches across the morning (25:45), then to the night He made a covering, sleep a rest, and the day a rising (25:47). Now come the winds and the rain. As-Sa'di reads the run of signs as a single argument: He alone showed mercy to His servants and poured out their provision. Shadow, sleep and rainfall answer to one Lord, and the passage is building towards the claim that He alone deserves to be worshipped.",
            "bn": "আয়াতটি শুরু হয় এমন এক কথায়, যা গোটা অনুচ্ছেদ জুড়ে ফিরে ফিরে আসে: ওয়া হুওয়াল্লাযী, তিনিই সেই সত্তা। কয়েক আয়াত আগে আল্লাহ দেখিয়েছেন সকালের ছায়া, যা তিনি বিছিয়ে দেন (২৫:৪৫); তারপর রাত, যাকে তিনি আবরণ বানিয়েছেন, ঘুমকে বিশ্রাম আর দিনকে আবার জেগে ওঠার সময় (২৫:৪৭)। এবার আসে বাতাস আর বৃষ্টি। সাদীর চোখে নিদর্শনের এই সারি আসলে একটাই যুক্তি: তিনি একাই তাঁর বান্দাদের প্রতি রহম করেছেন আর তাদের রিজিক ঢেলে দিয়েছেন। ছায়া, ঘুম আর বৃষ্টি একই রবের দিকে ইশারা করে, আর পুরো অনুচ্ছেদ এগিয়ে যায় এই কথার দিকে যে ইবাদতের যোগ্য কেবল তিনিই।"
          },
          {
            "en": "Inside this one verse the grammar itself moves. He sends the winds, arsala, in the third person; then the voice shifts to the first person of majesty, wa-anzalna, and We sent down. Al-Baghawi and al-Muyassar both gloss His mercy in the phrase bayna yaday rahmatihi plainly as the rain: the wind is the herald, the rain is the mercy it announces. So the two halves are not two subjects but one act of giving, told in two moments, the breeze first and the water close behind it.",
            "bn": "এই একটি আয়াতের ভেতরেই কথার ভঙ্গি বদলে যায়। প্রথমে বলা হয় 'তিনি বাতাস পাঠান', আরসালা; তারপর সুর বদলে হয় মহিমাসূচক 'আমি', ওয়া আনযালনা, আর আমি নামিয়ে দিলাম। বাগাভী ও মুয়াসসার দুজনেই 'বাইনা ইয়াদাই রহমাতিহি' কথায় তাঁর রহমতকে সোজাসুজি বৃষ্টি বলে ব্যাখ্যা করেন। বাতাস অগ্রদূত, আর বৃষ্টি সেই রহমত যার সে সুসংবাদ দেয়। তাই দুই অংশ দুটি আলাদা বিষয় নয়, দানের একটিই কাজ দুই ধাপে বলা— আগে বাতাস, পেছনে পানি।"
          }
        ]
      },
      {
        "h": {
          "en": "Winds With Many Tasks",
          "bn": "বাতাসের নানা কাজ"
        },
        "p": [
          {
            "en": "Ibn Kathir pauses on the plural, ar-riyah, the winds, and lists what they do. This too is part of His complete power, he says, and the winds come in many kinds. Some stir up and gather the clouds; some carry them; some drive them along; some go ahead of the clouds as heralds announcing their coming; some sweep the ground before them; and some fertilize the clouds so they release rain. One spell of weather is really a crew of winds, each with a task, and the herald of glad tidings named in the verse is one member of that crew.",
            "bn": "ইবন কাসীর বহুবচন শব্দটায় এসে থামেন: আর-রিয়াহ, বাতাসগুলো। তারপর গুনে দেখান এরা কী কী করে। তিনি বলেন, এটাও তাঁর পরিপূর্ণ কুদরতের অংশ, আর বাতাস নানা রকমের। কোনোটা মেঘ জাগিয়ে জড়ো করে; কোনোটা মেঘ বয়ে নেয়; কোনোটা তাকে হাঁকিয়ে নিয়ে যায়; কোনোটা মেঘের আগে আগে চলে তার আসার সুসংবাদ দেয়; কোনোটা আগেভাগে মাটি ঝেড়ে সাফ করে; আর কোনোটা মেঘকে গর্ভবতী করে, যাতে বৃষ্টি ঝরে। এক পশলা বৃষ্টির পেছনে আসলে কাজ করে বাতাসের একটা পুরো দল, প্রত্যেকের হাতে আলাদা কাজ। আয়াতে যে সুসংবাদবাহী অগ্রদূতের কথা, সে এই দলেরই একজন।"
          },
          {
            "en": "At-Tabari fixes on the same working detail. For him the winds sent here are al-mulaqqihah, the fertilizing winds, the ones that quicken the clouds, and bushra he glosses as life, or as the relief and rain-water God sends down upon His servants. Ibn Kathir's word for the last kind of wind comes from the same root: it yulqih, it pollinates the cloud so it will rain. The picture in both is not idle air but a deliberate arrangement with an outcome in view, water for a thirsty world, set in motion by a Lord who orders each step of it.",
            "bn": "তাবারীও কাজের এই খুঁটিনাটির দিকেই নজর দেন। তাঁর মতে এখানে যে বাতাস পাঠানো হয় তা আল-মুলাক্কিহা, মেঘকে গর্ভবতী করা বাতাস, যা মেঘে প্রাণ জাগায়। আর 'বুশরা' শব্দের অর্থ তিনি বলেন জীবন, কিংবা সেই স্বস্তি ও বৃষ্টির পানি, যা আল্লাহ তাঁর বান্দাদের উপর নামান। শেষ ধরনের বাতাসের জন্য ইবন কাসীর যে শব্দ ব্যবহার করেন, সেটাও একই ধাতু থেকে: ইউলকিহ, সে মেঘকে গর্ভবতী করে, যাতে বৃষ্টি হয়। দুজনের ছবিতেই এ বাতাস অলস হাওয়া নয়। এ এক ভেবেচিন্তে সাজানো আয়োজন, যার সামনে একটা লক্ষ্য আছে: তৃষ্ণার্ত দুনিয়ার জন্য পানি। আর এর প্রতিটি ধাপ সাজিয়ে চালু করেন একজন রব।"
          }
        ]
      },
      {
        "h": {
          "en": "The Herald of Mercy",
          "bn": "রহমতের অগ্রদূত"
        },
        "p": [
          {
            "en": "As-Sa'di draws out why the wind should come first at all. God sends the winds as heralds ahead of His mercy, which is the rain; by them the clouds are stirred and gather and thicken into masses, and He seeds them and makes them pour by His command. The reason he gives is tender: so the servants may take glad tidings of the rain before it falls, and ready themselves for it, rather than being caught all at once by a downpour that arrives with no warning. The herald is a mercy set inside the mercy, a kindness folded into the timing.",
            "bn": "সাদী খুলে বলেন কেন বাতাসকেই আগে আসতে হবে। আল্লাহ বাতাস পাঠান তাঁর রহমতের আগে আগে সুসংবাদদাতা হিসেবে, আর সেই রহমত হলো বৃষ্টি। এই বাতাসেই মেঘ জেগে ওঠে, জড়ো হয়, পুঞ্জ হয়ে ঘন হয়, আর তিনি সেই মেঘকে গর্ভবতী করে নিজের হুকুমে বর্ষণ করান। এর কারণটা তিনি বলেন কোমল ভাষায়: যাতে বান্দারা বৃষ্টি নামার আগেই তার সুসংবাদ পেয়ে যায় আর তার জন্য প্রস্তুত হতে পারে, কোনো সতর্কতা ছাড়া হঠাৎ নেমে আসা বর্ষণ যেন তাদের একবারে বেকায়দায় না ফেলে। এই অগ্রদূত যেন রহমতের ভেতরে রাখা আরেক রহমত; দয়াটা লুকিয়ে আছে সময় বেছে নেওয়ার মধ্যেই।"
          },
          {
            "en": "The phrase bayna yaday rahmatihi is literally between the hands of His mercy, that is, out in front of it, the way a herald walks ahead of the one he announces. Al-Baghawi and al-Muyassar both settle its meaning quietly: the mercy is the rain, and the wind carries its good news. It is worth noticing what gets called mercy here. Not a rescue from disaster, not a pardon after sin, but plain rainfall on ordinary ground. The Qur'an files the weather itself under rahmah, and asks the reader to feel it as exactly that.",
            "bn": "'বাইনা ইয়াদাই রহমাতিহি' কথাটির আক্ষরিক অর্থ তাঁর রহমতের দুই হাতের মাঝে, অর্থাৎ তার একেবারে সামনে, যেভাবে একজন অগ্রদূত যাঁর আগমনের খবর দিচ্ছে তাঁর আগে আগে হাঁটে। বাগাভী ও মুয়াসসার কোনো হইচই ছাড়াই অর্থটার মীমাংসা করে দেন: রহমত মানে বৃষ্টি, আর বাতাস তার সুখবর বয়ে আনে। এখানে কোন জিনিসটাকে রহমত বলা হচ্ছে, সেটা খেয়াল করার মতো। কোনো বিপর্যয় থেকে উদ্ধার নয়, গুনাহের পরে ক্ষমা নয়, বরং সাধারণ জমিনে সাধারণ বৃষ্টি। কুরআন আবহাওয়াকেই রহমতের খাতায় তোলে, আর পাঠককে বলে সেটাকে ঠিক সেভাবেই অনুভব করতে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word Tahur",
          "bn": "'তহূর' শব্দটি"
        },
        "p": [
          {
            "en": "With the water down, the verse adds one word that generations of jurists have leaned on: tahur, pure. Ibn Kathir's own preferred sense is that it names an instrument, a thing you purify yourself with, on the pattern of sahur, the food eaten before dawn, and waqud, the fuel a fire is lit with. Water is the tahur, the means of purification. He calls this the soundest thing said about the word, and sets aside the grammarians who read it as no more than an intensive of pure, noting that each of those readings runs into trouble in both language and law.",
            "bn": "পানি নেমে আসার পর আয়াত একটা শব্দ যোগ করে, যার উপর যুগের পর যুগ ফকিহরা ভর দিয়েছেন: 'তহূর', বিশুদ্ধ। ইবন কাসীরের নিজের পছন্দের অর্থ হলো, শব্দটি একটি উপকরণের নাম, যা দিয়ে আপনি নিজেকে পবিত্র করেন। যেমন 'সাহূর' মানে সেহরিতে খাওয়া খাবার, আর 'ওয়াকূদ' মানে যা দিয়ে আগুন জ্বালানো হয়। পানিই সেই 'তহূর', পবিত্রতা অর্জনের মাধ্যম। তাঁর মতে শব্দটি নিয়ে যত কথা বলা হয়েছে, এটাই সবচেয়ে সঠিক। যে ব্যাকরণবিদরা শব্দটিকে নিছক 'পবিত্র'-এর জোরালো রূপ ধরেন, তাঁদের মত তিনি সরিয়ে রাখেন, আর বলেন, ওই ব্যাখ্যাগুলোর প্রতিটিই ভাষা ও বিধান দুই দিক থেকেই ঝামেলায় পড়ে।"
          },
          {
            "en": "Al-Qurtubi opens fifteen questions on this single word, and his first sets a rule worth carrying: every tahur is pure, but not everything pure is tahur. The form is an intensification of tahir, pure, and that intensity, he says, makes the water both pure in itself and purifying for what it touches. This is the position of the majority. Ma'arif al-Qur'an sums up the settled result: water is clean by itself and carries the property of cleansing other things, and on this, it says, the ummah is agreed, as the plain sense of Qur'an and Sunnah.",
            "bn": "কুরতুবী এই এক শব্দ নিয়েই পনেরোটি প্রশ্ন তোলেন। প্রথমটিতেই আছে মনে রাখার মতো একটা নিয়ম: প্রতিটি 'তহূর' পবিত্র, কিন্তু প্রতিটি পবিত্র জিনিস 'তহূর' নয়। তিনি বলেন, শব্দটি 'তাহির' (পবিত্র)-এর জোরালো রূপ, আর এই জোরের কারণেই পানি নিজে পবিত্র, আবার যা ছোঁয় তাকেও পবিত্র করে। এটাই জমহুরের মত। মাআরিফুল কুরআন চূড়ান্ত কথাটা এক কথায় বলে দেয়: পানি নিজে পরিষ্কার, আর অন্য জিনিসকে পরিষ্কার করার গুণও তার আছে। কিতাবটি বলছে, এ বিষয়ে উম্মাহ একমত, আর কুরআন-সুন্নাহর সোজা অর্থও এটাই।"
          },
          {
            "en": "Al-Qurtubi then adds a proof from usage. The ummah agreed, in language and in law, that the word tahur is reserved for water and is not extended to other pure liquids. That very restriction, he argues, is the strongest evidence that tahur means the purifier and not merely the pure, since a word kept for water alone must be pointing at what water alone does, which is to lift a state of impurity, not simply to be clean.",
            "bn": "এরপর কুরতুবী শব্দটির ব্যবহার থেকে একটি দলিল যোগ করেন। ভাষায় ও বিধানে উম্মাহ একমত যে 'তহূর' শব্দটি কেবল পানির জন্য, অন্য কোনো পবিত্র তরলকে এ নামে ডাকা হয় না। তাঁর যুক্তি, এই সীমাবদ্ধতাই সবচেয়ে বড় প্রমাণ যে 'তহূর' মানে পবিত্রকারী, নিছক পবিত্র নয়। যে শব্দ শুধু পানির জন্য তোলা থাকে, তা নিশ্চয়ই এমন কিছুর দিকে ইশারা করে যা কেবল পানিই পারে: নাপাকির অবস্থা দূর করা, কেবল নিজে পরিষ্কার থাকা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Disagreement Over One Word",
          "bn": "এক শব্দ নিয়ে মতভেদ"
        },
        "p": [
          {
            "en": "Not everyone read the word the same way, and the article should let the difference stand. Al-Baghawi lays out three readings. The majority, with whom he sides, take tahur as pure-in-itself and purifying-for-others. The people of opinion, whom he names ahl ar-ra'y, the school of Abu Hanifa, read it as simply pure, tahir, and on that basis allowed impurity to be lifted with other clean liquids such as vinegar or rose-water. A third reading, which he attributes to Malik, hears in the form tahur something whose purifying recurs, the way sabur names one who is patient again and again.",
            "bn": "শব্দটি সবাই এক অর্থে নেননি, আর সেই মতভেদ এখানে যেমন আছে তেমনই থাকা উচিত। বাগাভী তিনটি ব্যাখ্যা তুলে ধরেন। জমহুরের মতে, যাঁদের পক্ষে তিনি নিজেও, 'তহূর' মানে যা নিজে পবিত্র এবং অন্যকে পবিত্র করে। যাঁদের তিনি 'আহলুর রায়' বলেন, অর্থাৎ আবু হানিফার মাযহাব, তাঁরা শব্দটিকে নিছক 'তাহির' (পবিত্র) অর্থে নেন। সেই ভিত্তিতে তাঁরা সিরকা বা গোলাপজলের মতো অন্য পরিষ্কার তরল দিয়েও নাপাকি দূর করা জায়েয বলেছেন। তৃতীয় ব্যাখ্যাটি তিনি মালিকের দিকে সম্পৃক্ত করেন: 'তহূর' রূপটি বোঝায় এমন কিছু, যা বারবার পবিত্র করে, যেমন 'সাবূর' মানে যে বারবার সবর করে।"
          },
          {
            "en": "What all three share is that this one word is where the law of purification with water is anchored. As-Sa'di says the water purifies from hadath, the state that breaks wudu, and from khabath, physical filth, and adds that it cleanses the heart too, from deceit and grime. Al-Baghawi backs the purifying sense from another verse, and sends down upon you water from the sky to purify you (8:11). Whichever grammar wins, the practical point holds: water is what Islam gives you to become clean for prayer, and this verse is its root.",
            "bn": "তিনটি পাঠেই মিল এক জায়গায়: পানি দিয়ে পবিত্রতার বিধান এই একটি শব্দেই গাঁথা। সাদী বলেন, এ পানি পবিত্র করে 'হাদাস' থেকে, অর্থাৎ যে অবস্থা অজু ভেঙে দেয়, আর 'খাবাস' থেকে, অর্থাৎ শরীরের ময়লা থেকে; আর যোগ করেন যে তা অন্তরকেও পরিষ্কার করে, ধোঁকা আর মালিন্য থেকে। বাগাভী পবিত্রকারী অর্থটির সমর্থন আনেন আরেক আয়াত থেকে, 'আর তিনি আকাশ থেকে তোমাদের উপর পানি নামান তোমাদের পবিত্র করতে' (৮:১১)। ব্যাকরণে যে পাঠই জিতুক, কাজের কথাটা একই থাকে: নামাজের জন্য পাক হতে ইসলাম আপনাকে যা দেয় তা হলো পানি, আর এই আয়াতই তার মূল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Well of Buda'ah",
          "bn": "বুদাআ কূপের ঘটনা"
        },
        "p": [
          {
            "en": "The clearest sound tradition on the verse fastens onto that same word. In Sunan Abu Dawud, Abu Sa'id al-Khudri reports that the people asked the Messenger of Allah ﷺ whether they could perform ablution from the well of Buda'ah, a well into which menstrual cloths, the flesh of dead dogs and refuse were thrown. He answered: Water is pure and is not defiled by anything. The reply does not inspect the well. It states a principle about water as tahur, that its purity is not undone by every impurity that happens to reach it.",
            "bn": "এই আয়াত নিয়ে সবচেয়ে স্পষ্ট নির্ভরযোগ্য বর্ণনাটি ঠিক এই শব্দটাকেই ধরে। সুনানে আবু দাউদে আবু সাঈদ খুদরি (রাঃ) বর্ণনা করেন, লোকেরা রাসূলুল্লাহ ﷺ-কে জিজ্ঞেস করল, তারা কি বুদাআ কূপের পানি দিয়ে অজু করতে পারে? সেই কূপে হায়েজের কাপড়, মরা কুকুরের গোশত আর আবর্জনা ফেলা হতো। তিনি জবাব দিলেন: পানি পবিত্র, কোনো কিছুই তাকে নাপাক করে না। তিনি কূপটা খুঁটিয়ে দেখতে যাননি। বরং পানি যে 'তহূর', সেই নীতিটাই বলে দিয়েছেন: যে কোনো নাপাকি এসে পড়লেই পানির পবিত্রতা নষ্ট হয়ে যায় না।"
          },
          {
            "en": "On its strength the reports differ, and the difference should be named. At-Tirmidhi graded the hadith hasan, sound enough to act on, and Ibn Kathir notes that Ahmad graded it sahih; it is also carried by an-Nasa'i. Al-Qurtubi, though, records that Ibn al-Arabi and Abu Umar judged its chain weak. What nobody disputes is the ruling that rests on the verse behind it: a body of clean water in quantity is not made impure by something falling into it unless its colour, taste or smell is changed, a point Ma'arif al-Qur'an reports as a general consensus.",
            "bn": "হাদিসটির মান নিয়ে বর্ণনাগুলোতে মতভেদ আছে, আর সেটা খোলাখুলি বলা দরকার। তিরমিযি একে হাসান বলেছেন, অর্থাৎ আমল করার মতো যথেষ্ট মজবুত; ইবন কাসীর জানান, আহমাদ একে সহিহ বলেছেন; নাসাঈও এটি বর্ণনা করেছেন। তবে কুরতুবী উল্লেখ করেন, ইবনুল আরাবি ও আবু উমার এর সনদকে দুর্বল বলেছেন। কিন্তু আয়াতের ওপর দাঁড়ানো বিধানটি নিয়ে কারও দ্বিমত নেই: বেশি পরিমাণ পরিষ্কার পানিতে কিছু পড়লে তা নাপাক হয় না, যতক্ষণ না তার রং, স্বাদ বা গন্ধ বদলে যায়। মাআরিফুল কুরআন একে সাধারণ ইজমা বলে উল্লেখ করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy You Can Trace",
          "bn": "যে রহমতের হদিস মেলে"
        },
        "p": [
          {
            "en": "The verse does not stop at pure water; it leans forward. As-Sa'di notes that this same water carries baraka, blessing, and is sent to bring a dead land to life so its plants and trees come up in their kinds, food for people and cattle, which the next verse spells out, that We may revive a dead land by it (25:49). And the verse after that adds that God distributes the water among them so they might remember (25:50). So the sign is not only that rain is pure; it is that rain is aimed, sent for life and shared out on purpose.",
            "bn": "আয়াত বিশুদ্ধ পানিতে এসেই থেমে যায় না, আরও সামনে এগোয়। সাদী লক্ষ করেন, এই পানিতেই আছে বরকত। আল্লাহ এটা পাঠান মৃত জমিনকে জীবিত করতে, যাতে নানা জাতের গাছপালা মাথা তোলে আর মানুষ ও পশুর খাবার হয়। পরের আয়াতই কথাটা খুলে বলে: 'যাতে আমি তা দিয়ে মৃত ভূমিকে জীবিত করি' (২৫:৪৯)। তার পরের আয়াত যোগ করে, আল্লাহ এই পানি মানুষের মাঝে ভাগ করে দেন, যাতে তারা স্মরণ করে (২৫:৫০)। তাই নিদর্শনটা শুধু এই নয় যে বৃষ্টি পবিত্র। বৃষ্টি লক্ষ্য ঠিক করে পাঠানো: জীবনের জন্য পাঠানো, আর ভেবেচিন্তে ভাগ করে দেওয়া।"
          },
          {
            "en": "As-Sa'di closes his comment with the question the whole passage has been driving at. Is not the One who sent the heralding winds, and set each of them to its own work, and sent down from the sky pure and blessed water holding provision for His servants and their animals, is not He the One who deserves to be worshipped alone, with no partner beside Him? The pure water is not offered as a curiosity of nature. It is offered as evidence, and the verdict it asks for is worship.",
            "bn": "সাদী তাঁর আলোচনা শেষ করেন এমন এক প্রশ্ন দিয়ে, যার দিকেই গোটা অনুচ্ছেদ এগোচ্ছিল। যিনি সুসংবাদদাতা বাতাস পাঠালেন, প্রত্যেকটিকে তার নিজের কাজে লাগালেন, আর আকাশ থেকে নামালেন পবিত্র ও বরকতময় পানি, যাতে আছে বান্দা আর তাদের পশুর রিজিক, তিনিই কি নন সেই সত্তা, একমাত্র যাঁর ইবাদত প্রাপ্য, যাঁর সঙ্গে কাউকে শরিক করা চলে না? এই বিশুদ্ধ পানির কথা প্রকৃতির কোনো মজার তথ্য হিসেবে আসেনি। এসেছে প্রমাণ হিসেবে, আর এ প্রমাণ একটাই রায় চায়: ইবাদত।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading Rain as Kindness",
          "bn": "বৃষ্টিকে দয়া হিসেবে পড়া"
        },
        "p": [
          {
            "en": "Set the pieces together and a habit of seeing emerges. The wind that turns cool before a storm, the smell the first drops raise from dry earth, the grey that gathers while there is still time to bring the washing in, the Qur'an has already read these as a herald, glad tidings sent ahead of a mercy on its way. Most of us treat such moments as forecast, a matter of pressure and cloud. The verse asks for something more attentive: to catch, in the ordinary run of weather, a kindness deliberately announced before it arrives.",
            "bn": "টুকরোগুলো জোড়া দিলে দেখার একটা অভ্যাস তৈরি হয়। ঝড়ের আগে বাতাস হঠাৎ ঠান্ডা হয়ে আসে, শুকনো মাটিতে প্রথম ফোঁটা পড়লে একটা গন্ধ ওঠে, আকাশে ধূসর মেঘ জমতে থাকে আর তখনো কাপড় তুলে আনার সময় থাকে। কুরআন এগুলোকে আগেই অগ্রদূত বলে চিনিয়ে দিয়েছে: পথে থাকা এক রহমতের আগাম সুসংবাদ। আমরা বেশির ভাগই এসব মুহূর্তকে নিছক আবহাওয়ার পূর্বাভাস ভাবি, বায়ুচাপ আর মেঘের ব্যাপার। আয়াত চায় আরেকটু মনোযোগ: রোজকার আবহাওয়ার মধ্যেই এমন এক দয়াকে চিনে নেওয়া, যা আসার আগেই ইচ্ছে করে জানিয়ে দেওয়া হয়।"
          },
          {
            "en": "Two things follow. One is gratitude for the plainest gift there is, the water we drink and wash and pray with, which the verse dignifies as pure and God names His mercy. The other is a way of reading God's timing. He rarely lets His mercies land on us without a herald; there is usually a wind before the rain, a sign that good is on its way, if we are watching for it. The believer learns to notice the herald, to make ready, and to be glad of the gift before the first drop has fallen.",
            "bn": "এ থেকে দুটি শিক্ষা আসে। প্রথমটি হলো সবচেয়ে সাদামাটা দানের জন্য শুকরিয়া: যে পানি আমরা পান করি, যা দিয়ে ধুই আর নামাজ পড়ি। আয়াত এ পানিকে বিশুদ্ধ বলে সম্মান দিয়েছে, আর আল্লাহ একে বলেছেন তাঁর রহমত। দ্বিতীয়টি হলো আল্লাহ কখন কী পাঠান, তা বোঝার একটা চোখ। তিনি খুব কমই কোনো অগ্রদূত না পাঠিয়ে তাঁর রহমত আমাদের উপর নামান। বৃষ্টির আগে সাধারণত একটা বাতাস আসে, ভালো কিছু আসছে তার একটা ইশারা থাকে, যদি আমরা খেয়াল রাখি। মুমিন শেখে অগ্রদূতকে চিনে নিতে, প্রস্তুত হতে, আর প্রথম ফোঁটা পড়ার আগেই দানের জন্য খুশি হতে।"
          }
        ]
      }
    ]
  },
  "25:51": {
    "sections": [
      {
        "h": {
          "en": "Seven Words After the Rain",
          "bn": "বৃষ্টির পরে সাতটি শব্দ"
        },
        "p": [
          {
            "en": "Wa-law shi'na la-ba'athna fi kulli qaryatin nadhira: and had We willed, We would have sent into every town a warner. Seven Arabic words, and they arrive at an unexpected moment. The verses before them speak of the winds sent ahead of mercy, of pure water brought down from the sky to revive a dead land and give drink to cattle and people, and then, in 25:50, of that water itself: We have distributed it among them so that they might be reminded, but most people refuse all but disbelief.",
            "bn": "ওয়া লাও শি'না লাবা'আসনা ফী কুল্লি কারইয়াতিন নাযীরা: আমি চাইলে প্রতিটি জনপদে একজন সতর্ককারী পাঠাতাম। আরবীতে সাতটি শব্দ, আর এগুলো আসে এমন এক জায়গায়, যেখানে পাঠক এমন কথা আশা করেন না। আগের আয়াতগুলোতে আছে রহমতের আগে পাঠানো বাতাসের কথা। আছে আকাশ থেকে নামানো পবিত্র পানির কথা, যা দিয়ে মৃত ভূমি জীবিত হয়, পশু আর মানুষ পান করে। তারপর ২৫:৫০ আয়াতে সেই পানিরই কথা: আমি তা তাদের মধ্যে বণ্টন করেছি, যাতে তারা উপদেশ নেয়। কিন্তু অধিকাংশ মানুষ কুফরি ছাড়া আর সবকিছুই প্রত্যাখ্যান করল।"
          },
          {
            "en": "Then, with no new subject announced, the verse turns to warners. The next verse, 25:52, draws the consequence for the Prophet ﷺ, and its article treats the one warner for all the towns as the ground of its two commands. This article stays with the sentence itself: the will it names and then holds back, the weight of the task that followed, the rank the commentators say came with it, and the thread one of them draws back to the rain.",
            "bn": "নতুন কোনো প্রসঙ্গের ঘোষণা ছাড়াই আয়াতটি চলে যায় সতর্ককারীদের কথায়। পরের আয়াত ২৫:৫২ নবী ﷺ-এর জন্য এর ফল টেনে আনে, আর সেই আয়াতের প্রবন্ধে সব জনপদের জন্য একজন সতর্ককারীর বিষয়টি এসেছে দুটি আদেশের ভিত্তি হিসেবে। এই প্রবন্ধ থাকবে এ আয়াতের বাক্যটির ভেতরেই। যে ইচ্ছার কথা আয়াতটি বলে আবার তুলে রাখে, তারপর যে দায়িত্বের ভার এল, মুফাসসিরদের মতে সেই ভারের সঙ্গে যে মর্যাদা এল, আর তাঁদের একজন যে সুতো টেনে বৃষ্টির সঙ্গে বেঁধে দেন, সেসব নিয়েই কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Divided as the Rain Is",
          "bn": "বৃষ্টির মতো ভাগ করে"
        },
        "p": [
          {
            "en": "Al-Qurtubi is the commentator who draws that thread. He explains nadhir as a messenger who would warn them, and then adds three words: kama qasamna al-matar, just as We shared out the rain. His verb is not the one in 25:50, which says sarrafnahu, We turned it about among them, but the picture is the same. Rain is not poured on one place and withheld from the rest; it is divided across lands. Warners, al-Qurtubi suggests, could have been divided across towns in the same way, one to each, so that the burdens of prophethood would be lighter.",
            "bn": "এই সুতোটি টানেন কুরতুবী। তিনি নাযীর শব্দের ব্যাখ্যা দেন: এমন একজন রাসূল, যিনি তাদের সতর্ক করবেন। তারপর জুড়ে দেন তিনটি শব্দ: কামা কাসামনাল মাতার, যেমন আমি বৃষ্টি ভাগ করে দিয়েছি। ২৫:৫০ আয়াতের ক্রিয়াটি অবশ্য ভিন্ন, সেখানে আছে সাররাফনাহু, আমি তা তাদের মধ্যে ঘুরিয়ে ঘুরিয়ে দিয়েছি। তবে ছবিটা একই। বৃষ্টি এক জায়গায় সবটা ঢেলে বাকি সব জায়গা থেকে আটকে রাখা হয় না, বরং নানা অঞ্চলে ভাগ হয়ে যায়। কুরতুবীর ইঙ্গিত, সতর্ককারীদেরও এভাবে জনপদে জনপদে ভাগ করা যেত, প্রতিটিতে একজন, যাতে নবুওয়াতের বোঝা হালকা হয়।"
          },
          {
            "en": "Ma'arif al-Qur'an, explaining 25:50, describes what that sharing looks like on the ground. We keep rotating the rainfall, it says: it falls sometimes in one locality and sometimes in another, and a place may receive more rain in one year and less in the years that follow. Ma'arif then relays a remark from Ibn Abbas about how the year's rain is apportioned between lands. It gives no chain or source for the remark, so it is only mentioned here, and nothing in this article is built on it.",
            "bn": "মাআরিফুল কুরআন ২৫:৫০ আয়াতের ব্যাখ্যায় দেখায়, মাটির উপর এই ভাগাভাগি দেখতে কেমন। সেখানে বলা হয়েছে, আমি বৃষ্টিকে ঘুরিয়ে ঘুরিয়ে দিই। কখনো তা এক এলাকায় পড়ে, কখনো আরেক এলাকায়। কোনো জায়গা এক বছর বেশি বৃষ্টি পায়, পরের বছরগুলোতে কম। এরপর মাআরিফ ইবন আব্বাস (রাঃ)-এর একটি মন্তব্য উল্লেখ করে, বছরের বৃষ্টি বিভিন্ন অঞ্চলে কীভাবে বণ্টন হয় সে বিষয়ে। মন্তব্যটির কোনো সনদ বা উৎস সেখানে দেওয়া হয়নি। তাই এখানে শুধু তার উল্লেখ রইল, এ প্রবন্ধের কোনো কথা এর উপর দাঁড় করানো হয়নি।"
          },
          {
            "en": "Al-Qurtubi says no more than his three words, and they should not be stretched. What they do is keep the two verses in one frame. The water of 25:48 to 25:50 went to every land by many routes; the warning went to every land through one man. Both are gifts, and the verse before has already said how most people answered the first.",
            "bn": "কুরতুবী তাঁর তিনটি শব্দের বাইরে আর কিছু বলেননি, তাই এগুলোকে টেনে লম্বা করা ঠিক হবে না। তবে শব্দগুলো দুটি আয়াতকে এক ফ্রেমে ধরে রাখে। ২৫:৪৮ থেকে ২৫:৫০ আয়াতের পানি প্রতিটি দেশে গেছে নানা পথে। সতর্কবাণী প্রতিটি দেশে গেছে একজন মানুষের মাধ্যমে। দুটোই দান। আর প্রথম দানের জবাব অধিকাংশ মানুষ কীভাবে দিয়েছে, আগের আয়াত তা আগেই বলে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warner Posted in Each Town",
          "bn": "প্রতিটি জনপদে আলাদা সতর্ককারী"
        },
        "p": [
          {
            "en": "What would the other arrangement have looked like? At-Tabari expands the town of the verse into misr wa-madina, a settled centre and a city, and addresses the Prophet ﷺ by name: had We willed, O Muhammad, We would have sent into every such place a warner, to warn them of Our might for their disbelief in Us. Al-Baghawi, al-Qurtubi and as-Sa'di all explain the warner the same way, as a rasul, a messenger who warns them. As-Sa'di adds a second verb: one who warns them and cautions them.",
            "bn": "অন্য ব্যবস্থাটা তাহলে দেখতে কেমন হতো? তাবারী আয়াতের কারইয়া শব্দকে খুলে বলেন মিসর ওয়া মাদীনা, অর্থাৎ বসতির কেন্দ্র আর শহর। আর নবী ﷺ-কে নাম ধরে সম্বোধন করেন: হে মুহাম্মাদ, আমি চাইলে এমন প্রতিটি জায়গায় একজন সতর্ককারী পাঠাতাম, যিনি আমার প্রতি তাদের কুফরির কারণে আমার শাস্তি সম্পর্কে তাদের সতর্ক করতেন। বাগাভী, কুরতুবী আর সা'দী তিনজনই নাযীরকে একইভাবে ব্যাখ্যা করেন: রাসূল, যিনি তাদের সতর্ক করেন। সা'দী এর সঙ্গে আরেকটি ক্রিয়া যোগ করেন: যিনি তাদের সতর্ক করেন এবং সাবধান করেন।"
          },
          {
            "en": "Ibn Kathir and the Muyassar describe the warner's work from its other side: yad'uhum ila Allah, calling them to Allah, Mighty and Majestic. The Muyassar joins both halves in one line: calling them to Allah and warning them of His punishment. So the warner of every town is not, in their words, a figure of threat alone. He would have done what every messenger does, inviting people to their Lord and telling them plainly what waits for those who refuse. The verse imagines many such callers and then, in the same breath, sets the picture aside.",
            "bn": "ইবন কাসীর আর মুয়াসসার সতর্ককারীর কাজকে দেখান অন্য দিক থেকে: ইয়াদ'ঊহুম ইলাল্লাহ, তিনি তাদের মহান ও প্রতাপশালী আল্লাহর দিকে ডাকবেন। মুয়াসসার এক বাক্যে দুটো দিকই জুড়ে দেয়: আল্লাহর দিকে ডাকবেন, আর তাঁর আযাব সম্পর্কে সতর্ক করবেন। তাঁদের ভাষায় তাই প্রতিটি জনপদের এই সতর্ককারী শুধু ভয় দেখানোর মানুষ নন। প্রত্যেক রাসূল যা করেন, তিনিও তা-ই করতেন। মানুষকে তাদের রবের দিকে ডাকতেন, আর যারা মুখ ফিরিয়ে নেয় তাদের জন্য কী অপেক্ষা করছে তা সোজাসুজি জানিয়ে দিতেন। আয়াতটি এমন অনেক আহ্বানকারীর ছবি আঁকে, আর একই নিঃশ্বাসে ছবিটা সরিয়ে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Will Not Short of It",
          "bn": "যে ইচ্ছায় কোনো ঘাটতি নেই"
        },
        "p": [
          {
            "en": "Law shi'na: had We willed. The sentence names something Allah could do and, by its very form, tells the reader that He did not do it. As-Sa'di reads the verse first as a statement about that will. Allah informs us, he writes, of the nufudh of His will, its reach and its force, and that had He willed He would have sent a warner into every town. Then he adds a clause that closes off a misreading: His will is ghayr qasira, not short of that. Nothing was lacking in the power; the matter was one of choice.",
            "bn": "লাও শি'না: আমি যদি চাইতাম। বাক্যটি এমন এক কাজের কথা বলে যা আল্লাহ করতে পারতেন, আর এর গঠন থেকেই পাঠক বোঝেন যে তিনি তা করেননি। সা'দী আয়াতটিকে প্রথমে পড়েন সেই ইচ্ছা সম্পর্কে এক ঘোষণা হিসেবে। তিনি লেখেন, আল্লাহ জানাচ্ছেন তাঁর ইচ্ছার নুফূযের কথা, অর্থাৎ তা কতদূর পৌঁছায় আর কতটা কার্যকর। জানাচ্ছেন, তিনি চাইলে প্রতিটি জনপদে সতর্ককারী পাঠাতেন। এরপর সা'দী একটি বাক্যাংশ যোগ করেন, যা ভুল বোঝার পথ বন্ধ করে দেয়: তাঁর ইচ্ছা গাইরু কাসিরা, এ কাজে অক্ষম নয়। ক্ষমতায় কোনো ঘাটতি ছিল না, প্রশ্নটা ছিল বেছে নেওয়ার।"
          },
          {
            "en": "Why, then, one warner? As-Sa'di answers with two nouns: His hikma and His rahma, wisdom and mercy, required otherwise. And he says whom the mercy was for: bika wa-bil-'ibad, to you, O Muhammad, and to the servants. Together they required that he be sent to all of them, and as-Sa'di spells out the all in three pairs: their red and their black, their Arabs and their non-Arabs, their humans and their jinn. The same shape, had He willed, appears a few verses earlier, in 25:45 on the shadow; that verse is only pointed to here.",
            "bn": "তাহলে একজনই কেন? সা'দী উত্তর দেন দুটি শব্দে: তাঁর হিকমত আর তাঁর রহমত অন্য কিছু দাবি করেছে। রহমতটা কার জন্য, তাও তিনি বলে দেন: বিকা ওয়া বিল'ইবাদ, হে মুহাম্মাদ, তোমার প্রতি এবং বান্দাদের প্রতি। এই দুইয়ের দাবি ছিল, তাঁকে পাঠানো হবে সবার কাছে। এই সবাই কারা, সা'দী তিনটি জোড়ায় তা খুলে বলেন: তাদের লাল আর কালো, তাদের আরব আর অনারব, তাদের মানুষ আর জিন। চাইলে পারতেন, বাক্যের এই একই ধাঁচ কয়েক আয়াত আগে ২৫:৪৫-এ ছায়া প্রসঙ্গেও এসেছে। সে আয়াতের দিকে এখানে শুধু ইঙ্গিত রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Weight of Every Town",
          "bn": "সব জনপদের ভার এক কাঁধে"
        },
        "p": [
          {
            "en": "At-Tabari turns from the will to what its choice meant for the one who was sent. Had We sent a warner to every town, he says, much of the burden, a'ba', that We placed on you would have been lightened, and a great load, mu'na 'azima, would have fallen away from you. But We loaded you with thiql nidharat jami' al-qura, the weight of warning all the towns. The picture is of a load that could have been split among many carriers and was instead given, whole, to one.",
            "bn": "তাবারী ইচ্ছার প্রসঙ্গ থেকে যান সেই সিদ্ধান্তের দিকে, যার মানে ছিল প্রেরিত মানুষটির কাছে আলাদা কিছু। তিনি বলেন, প্রতিটি জনপদে সতর্ককারী পাঠালে তোমার উপর রাখা আ'বা, অর্থাৎ বোঝার অনেকখানি হালকা হয়ে যেত। মু'না আযীমা, এক বিরাট দায় তোমার কাঁধ থেকে নেমে যেত। কিন্তু আমি তোমার উপর চাপিয়েছি সিকলু নিযারাতি জামী'ইল কুরা, সব জনপদকে সতর্ক করার ভার। ছবিটা এমন এক বোঝার, যা অনেকে মিলে ভাগ করে বইতে পারত, অথচ পুরোটাই দেওয়া হলো একজনকে।"
          },
          {
            "en": "He then gives the purpose: li-tastawjiba bi-sabrika 'alayhi in sabarta, so that by your patience over it, if you are patient, you may earn what Allah has prepared for you: karama, honour, with Him, and al-manazil ar-rafi'a, the high stations, near Him. The clause in sabarta, if you are patient, ties the reward to patience in so many words. The weight comes first, then the patience, then the honour. With that, at-Tabari moves straight into 25:52, so do not obey the disbelievers, without a break in his sentence.",
            "bn": "এরপর তিনি উদ্দেশ্যটা বলেন: লিতাসতাওজিবা বিসাবরিকা আলাইহি ইন সাবারতা, যাতে এ ভার বহনে তোমার সবরের বিনিময়ে, যদি তুমি সবর করো, তুমি সেই প্রতিদানের হকদার হও যা আল্লাহ তোমার জন্য প্রস্তুত রেখেছেন: তাঁর কাছে কারামাহ, অর্থাৎ সম্মান, আর তাঁর সান্নিধ্যে আল মানাযিলুর রাফী'আ, উঁচু মর্যাদার স্তর। ইন সাবারতা, যদি সবর করো, এই কথাটুকু প্রতিদানকে সরাসরি সবরের সঙ্গে বেঁধে দেয়। আগে ভার, তারপর সবর, তারপর সম্মান। এরপর বাক্য না থামিয়েই তাবারী সোজা চলে যান ২৫:৫২ আয়াতে: কাফিরদের আনুগত্য করো না।"
          },
          {
            "en": "Al-Baghawi says nearly the same in fewer words. Had We willed, a messenger to warn them; but We sent you to all the towns, and loaded you with the whole weight of warning, so that by your patience over it you would earn the honour and the high degree, ad-daraja ar-rafi'a, that We have prepared for you. His wording follows at-Tabari's closely. Two small differences stand out: he has no clause if you are patient, and he speaks of a single high degree where at-Tabari speaks of high stations.",
            "bn": "বাগাভী প্রায় একই কথা বলেন আরও কম শব্দে। আমি চাইলে এমন রাসূল পাঠাতাম যিনি তাদের সতর্ক করতেন। কিন্তু আমি তোমাকে পাঠিয়েছি সব জনপদে, আর সতর্ক করার পুরো ভার তোমার উপর রেখেছি, যাতে এ ভার বহনে তোমার সবরের বিনিময়ে তুমি সেই সম্মান আর আদ দারাজাতুর রাফী'আ, উঁচু মর্যাদার হকদার হও, যা আমি তোমার জন্য প্রস্তুত রেখেছি। তাঁর ভাষা তাবারীর ভাষার খুব কাছাকাছি। দুটি ছোট পার্থক্য চোখে পড়ে। তাঁর কথায় যদি তুমি সবর করো অংশটি নেই। আর তাবারী যেখানে উঁচু স্তরগুলোর কথা বলেন, বাগাভী সেখানে বলেন একটি উঁচু মর্যাদার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Raised in Rank, Called to Thanks",
          "bn": "মর্যাদা বাড়ল, ডাক এল শুকরিয়ার"
        },
        "p": [
          {
            "en": "Al-Qurtubi puts the same thought briefly and ends it differently. But We did not do that, he writes; We made you a warner for all, li-tartafi'a darajatuk, so that your rank would be raised. Then comes a command addressed, in his paraphrase, to the Prophet ﷺ: fa-shkur ni'mat Allah 'alayk, so give thanks for Allah's favour upon you. Where at-Tabari and al-Baghawi end on the reward that patience earns, al-Qurtubi ends on gratitude for the gift itself, the gift being the very task that might have looked like a burden.",
            "bn": "কুরতুবী একই ভাবনা বলেন সংক্ষেপে, তবে শেষ করেন অন্যভাবে। তিনি লেখেন, কিন্তু আমি তা করিনি। বরং তোমাকে সবার জন্য সতর্ককারী করেছি, লিতারতাফি'আ দারাজাতুকা, যাতে তোমার মর্যাদা উঁচু হয়। তারপর তাঁর ব্যাখ্যায় নবী ﷺ-এর প্রতি একটি আদেশ আসে: ফাশকুর নি'মাতাল্লাহি আলাইকা, তাই তোমার উপর আল্লাহর নিয়ামতের শুকরিয়া আদায় করো। তাবারী আর বাগাভী শেষ করেন সবরের বিনিময়ে পাওয়া প্রতিদানের কথায়। কুরতুবী শেষ করেন দানটির জন্যই শুকরিয়ায়। আর সেই দান হলো ঠিক সেই দায়িত্ব, যাকে বোঝা বলে মনে হতে পারত।"
          },
          {
            "en": "Al-Qurtubi does not draw the contrast, but a reader of the passage can hardly miss it. The verse before closes with most people refusing all but kufur; al-Qurtubi's comment on this verse closes with shukr. The Qur'an sets the two roots against each other elsewhere, as in 76:3: We guided him to the way, be he grateful, shakiran, or ungrateful, kafura. No commentary fetched here cites that verse; it is a reader's cross-reference only.",
            "bn": "কুরতুবী নিজে এই বৈপরীত্য দেখাননি, তবে অংশটির পাঠকের চোখ এড়ানো কঠিন। আগের আয়াত শেষ হয় অধিকাংশ মানুষের কুফর ছাড়া সবকিছু প্রত্যাখ্যানের কথায়, আর এ আয়াতে কুরতুবীর ব্যাখ্যা শেষ হয় শুকরের কথায়। কুরআন অন্য জায়গায় এই দুই ধাতুকে মুখোমুখি দাঁড় করিয়েছে, যেমন ৭৬:৩ আয়াতে: আমি তাকে পথ দেখিয়েছি, হয় সে শাকির, কৃতজ্ঞ, নয়তো কাফূর, অকৃতজ্ঞ। এখানে পড়া তাফসীরগুলোর কোনোটি ওই আয়াতের উল্লেখ করেনি, এটি শুধু পাঠকের নিজের মিলিয়ে দেখার জন্য।"
          },
          {
            "en": "Set side by side, the commentators give the choice of one warner for all several emphases, not rival answers. At-Tabari and al-Baghawi speak of a burden carried with patience and repaid with honour. Al-Qurtubi speaks of raised rank and calls for thanks. As-Sa'di speaks of wisdom, and of a mercy that reaches the people as well as the Prophet ﷺ. Ibn Kathir and the Muyassar, as the next section shows, speak of a commission given and a command to convey. None of them disputes the others, and none is preferred here.",
            "bn": "পাশাপাশি রাখলে দেখা যায়, সবার জন্য একজন সতর্ককারী বেছে নেওয়ার ব্যাখ্যায় মুফাসসিররা ভিন্ন ভিন্ন দিকে জোর দেন, কিন্তু পরস্পরবিরোধী উত্তর দেন না। তাবারী আর বাগাভী বলেন এমন বোঝার কথা, যা সবরের সঙ্গে বইতে হয় আর যার প্রতিদান সম্মান। কুরতুবী বলেন উঁচু মর্যাদার কথা, আর ডাক দেন শুকরিয়ার। সা'দী বলেন হিকমতের কথা, আর এমন রহমতের কথা যা নবী ﷺ-এর সঙ্গে মানুষের কাছেও পৌঁছায়। ইবন কাসীর আর মুয়াসসার বলেন দায়িত্ব অর্পণ আর পৌঁছে দেওয়ার আদেশের কথা, পরের অংশে যা আসছে। কেউ অন্যদের খণ্ডন করেননি, আর এখানেও কোনোটিকে অগ্রাধিকার দেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Singled Out for the Earth",
          "bn": "গোটা পৃথিবীর জন্য বাছাই"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the verse as a statement of the Prophet's commission. Had We willed, We would have sent into every town a warner calling them to Allah; but We singled you out, O Muhammad, for a mission to all the people of the earth, and commanded you to convey this Qur'an to people. The Muyassar uses almost the same sentence, with one change of verb. Where Ibn Kathir has khassasnaka, We singled you out, the Muyassar has ja'alnaka, We made you one sent to all the people of the earth.",
            "bn": "ইবন কাসীর আয়াতটিকে পড়েন নবী ﷺ-এর দায়িত্ব অর্পণের ঘোষণা হিসেবে। আমি চাইলে প্রতিটি জনপদে একজন সতর্ককারী পাঠাতাম, যিনি তাদের আল্লাহর দিকে ডাকতেন। কিন্তু হে মুহাম্মাদ, আমি তোমাকেই বিশেষভাবে বেছে নিয়েছি পৃথিবীর সব মানুষের কাছে প্রেরণের জন্য, আর আদেশ দিয়েছি এই কুরআন মানুষের কাছে পৌঁছে দিতে। মুয়াসসার প্রায় একই বাক্য ব্যবহার করে, শুধু একটি ক্রিয়া বদলে। ইবন কাসীর যেখানে বলেন খাসসাসনাকা, আমি তোমাকে বিশেষভাবে বেছে নিয়েছি, মুয়াসসার সেখানে বলে জা'আলনাকা, আমি তোমাকে পৃথিবীর সব মানুষের কাছে প্রেরিত করেছি।"
          },
          {
            "en": "Ibn Kathir backs the point with four verses. Two, 6:19 and 7:158, are discussed in the article on 25:52. The other two are only cited here. In 11:17, whoever of the factions disbelieves in the Book, the Fire is his promised destination. And he quotes wa-li-tundhira umm al-qura wa-man hawlaha, that you may warn the Mother of Cities and those around it, marked in his Arabic edition as 6:92, whose wording it matches. The phrase, without the opening wa, and, also stands in 42:7, the reference the abridged English gives.",
            "bn": "ইবন কাসীর কথাটির পক্ষে চারটি আয়াত আনেন। এর দুটি, ৬:১৯ আর ৭:১৫৮, ২৫:৫২ আয়াতের প্রবন্ধে আলোচিত হয়েছে। বাকি দুটির এখানে শুধু উল্লেখ রইল। ১১:১৭ আয়াতে আছে, দলগুলোর মধ্যে যে কিতাবটিকে অস্বীকার করে, জাহান্নামই তার প্রতিশ্রুত ঠিকানা। আর তিনি উদ্ধৃত করেন ওয়া লিতুনযিরা উম্মাল কুরা ওয়া মান হাওলাহা, যাতে তুমি উম্মুল কুরা, অর্থাৎ জনপদসমূহের মা, ও তার চারপাশের লোকদের সতর্ক করো। তাঁর আরবী সংস্করণ এটিকে ৬:৯২ বলে চিহ্নিত করেছে, আর উদ্ধৃত শব্দগুলো ওই আয়াতের সঙ্গেই মেলে। শুরুর ওয়া, অর্থাৎ এবং, বাদ দিয়ে একই বাক্যাংশ ৪২:৭ আয়াতেও আছে, আর সংক্ষিপ্ত ইংরেজি সংস্করণ সেই নম্বরই দেয়।"
          },
          {
            "en": "Ibn Kathir also cites the Two Sahihs, without numbers, for two sayings of the Prophet ﷺ: one on being sent to the red and the black, the other on earlier prophets being sent to their own people only. The second belongs to Jabir's narration of the five things, quoted in full from Sahih al-Bukhari (no. 335) under 25:52. The red-and-black wording we could confirm is in Sahih Muslim (no. 521), within that same narration from Jabir, so it is not quoted again. As-Sa'di's their red and their black names the same reach.",
            "bn": "ইবন কাসীর নম্বর ছাড়া দুই সহীহ গ্রন্থের বরাতে নবী ﷺ-এর দুটি কথা উল্লেখ করেন। একটি লাল ও কালোর কাছে প্রেরিত হওয়া নিয়ে, অন্যটি আগের নবীদের কেবল নিজ নিজ জাতির কাছে পাঠানো নিয়ে। দ্বিতীয়টি জাবির (রাঃ)-এর পাঁচ বিষয়ের বর্ণনার অংশ, যা ২৫:৫২ আয়াতের প্রবন্ধে সহীহ বুখারী (নং ৩৩৫) থেকে পুরোটা উদ্ধৃত হয়েছে। লাল ও কালোর কথাসহ যে ভাষ্য আমরা যাচাই করতে পেরেছি, তা আছে সহীহ মুসলিমে (নং ৫২১), জাবির (রাঃ)-এর সেই একই বর্ণনায়। তাই এখানে আবার উদ্ধৃত করা হলো না। সা'দীর তাদের লাল আর তাদের কালো কথাটিও সেই একই বিস্তারের দিকে ইঙ্গিত করে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Load Left Undivided",
          "bn": "যে বোঝা ভাগ করা হয়নি"
        },
        "p": [
          {
            "en": "The verse is about the Prophet ﷺ and a choice that belonged to Allah alone. It makes no one else a prophet. The refusal mentioned in 25:50 describes what the text describes, and licenses nothing against any living person or community. What the verse gives a reader is a way of seeing his ﷺ mission: not a message that merely happened to travel far, but a weight deliberately left undivided, carried by one man for every town, and, in the commentators' words, repaid with honour and rank.",
            "bn": "আয়াতটি নবী ﷺ সম্পর্কে, আর এমন এক সিদ্ধান্ত সম্পর্কে, যা কেবল আল্লাহর। এটি আর কাউকে নবী বানায় না। ২৫:৫০ আয়াতে যে প্রত্যাখ্যানের কথা আছে, তা কেবল আয়াতের বর্ণনা। এ থেকে আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি মেলে না। পাঠক এ আয়াত থেকে পান নবী ﷺ-এর দায়িত্বকে দেখার একটি দৃষ্টি। এ বার্তা কোনো দৈবক্রমে দূরে ছড়িয়ে পড়েনি। এ এক বোঝা, যা ইচ্ছা করেই ভাগ করা হয়নি। একজন মানুষ তা বহন করেছেন প্রতিটি জনপদের জন্য, আর মুফাসসিরদের ভাষায়, এর বিনিময়ে পেয়েছেন সম্মান আর মর্যাদা।"
          },
          {
            "en": "Two lessons stay within what the sources say. The first is gratitude: the message reached each reader because Allah chose to send it to all through one Messenger, and al-Qurtubi's fa-shkur, give thanks, though said to the Prophet ﷺ, sits well on the receiver too. The second is patience under a weight that might have been shared. At-Tabari's if you are patient was said to him, yet any believer meets the pattern in smaller things. What he asked of people in return is the subject of 25:57, pointed to here only.",
            "bn": "উৎসগুলোর সীমার ভেতরে থেকেই দুটি শিক্ষা নেওয়া যায়। প্রথমটি শুকরিয়া। বার্তাটি প্রত্যেক পাঠকের কাছে পৌঁছেছে, কারণ আল্লাহ একজন রাসূলের মাধ্যমে তা সবার কাছে পাঠাতে চেয়েছেন। কুরতুবীর ফাশকুর, শুকরিয়া আদায় করো, কথাটি নবী ﷺ-কে বলা হলেও যিনি বার্তা পেয়েছেন তাঁর বেলাতেও খাটে। দ্বিতীয়টি এমন বোঝার উপর সবর, যা ভাগ করে নেওয়া যেত। তাবারীর যদি তুমি সবর করো কথাটি তাঁকেই বলা, তবু ছোট ছোট বিষয়ে প্রত্যেক মুমিন এই ধারার মুখোমুখি হন। বিনিময়ে তিনি মানুষের কাছে কী চেয়েছিলেন, তা ২৫:৫৭ আয়াতের বিষয়। এখানে শুধু তার দিকে ইঙ্গিত রইল।"
          }
        ]
      }
    ]
  },
  "25:52": {
    "sections": [
      {
        "h": {
          "en": "One Warner for All the Towns",
          "bn": "সব জনপদের জন্য একজন সতর্ককারী"
        },
        "p": [
          {
            "en": "Fa-la tuti'i al-kafirina wa-jahidhum bihi jihadan kabira: so do not obey the disbelievers, and strive against them with it a great striving. Seven Arabic words carry two commands and a pronoun on which the whole verse turns. The verse opens with fa, so, and the so points back to the verse before it: had We willed, We would have sent a warner into every town. The Muyassar reads the two verses as one thought, and that reading frames both commands.",
            "bn": "ফালা তুতিইল কাফিরীনা ওয়া জাহিদহুম বিহী জিহাদান কাবীরা: কাজেই কাফিরদের কথা মেনো না, আর এর দ্বারা তাদের বিরুদ্ধে সংগ্রাম করো, বড় সংগ্রাম। আরবিতে মাত্র সাতটি শব্দ। তাতে দুটি আদেশ, আর একটি সর্বনাম, যার উপর পুরো আয়াত দাঁড়িয়ে। শুরুতে আছে 'ফা', মানে 'কাজেই'। এই 'কাজেই' ফিরে তাকায় আগের আয়াতের দিকে: আমি চাইলে প্রতিটি জনপদে একজন করে সতর্ককারী পাঠাতাম। মুয়াসসার দুটি আয়াতকে একটি ভাবনা হিসেবে পড়ে। আদেশ দুটি বোঝার কাঠামো ওই পাঠ থেকেই আসে।"
          },
          {
            "en": "Had We willed, the Muyassar says, We would have sent into every town a warner, calling its people to God and warning them of His punishment. But We made you, O Messenger, one sent to all the people of the earth, and commanded you to convey this Qur'an to them. So do not obey the disbelievers in abandoning anything you were sent with; spend your effort in conveying the message instead.",
            "bn": "মুয়াসসারের ব্যাখ্যা এরকম। আল্লাহ চাইলে প্রতিটি জনপদে একজন সতর্ককারী পাঠাতেন, যিনি সেখানকার মানুষকে আল্লাহর দিকে ডাকতেন আর তাঁর আজাবের ভয় দেখাতেন। কিন্তু হে রাসূল, আপনাকেই তিনি পাঠিয়েছেন পৃথিবীর সব মানুষের কাছে, আর আদেশ দিয়েছেন এই কুরআন তাদের কাছে পৌঁছে দিতে। কাজেই যা দিয়ে আপনাকে পাঠানো হয়েছে, তার কোনো কিছু ছেড়ে দেওয়ার ব্যাপারে কাফিরদের কথা মানবেন না। বরং বার্তা পৌঁছাতে নিজের চেষ্টা ঢেলে দিন।"
          },
          {
            "en": "Ibn Kathir supports the point with verses from elsewhere. Among them is 6:19, where the Prophet ﷺ says that this Qur'an has been revealed to him that I may warn you with it, and whomever it reaches; and 7:158, Say: O mankind, I am the Messenger of God to you all. Ibn Kathir does not remark on it, but the Arabic of 6:19 uses the same pronoun as our verse, bihi, with it, and there the thing meant is named outright: this Qur'an.",
            "bn": "ইবন কাসীর কথাটার সমর্থনে অন্য জায়গার আয়াত আনেন। তার একটি ৬:১৯, যেখানে নবী ﷺ বলছেন, এই কুরআন আমার কাছে ওহি করা হয়েছে, যাতে এর দ্বারা আমি তোমাদের সতর্ক করি এবং যার কাছে এটি পৌঁছায় তাকেও। আরেকটি ৭:১৫৮: বলুন, হে মানুষ, আমি তোমাদের সবার কাছে আল্লাহর রাসূল। ইবন কাসীর নিজে এ দিকে ইঙ্গিত করেননি। তবে ৬:১৯ আয়াতের আরবিতেও ঠিক আমাদের আয়াতের সর্বনামটিই আছে, 'বিহী', এর দ্বারা। আর সেখানে জিনিসটার নাম সরাসরি বলা আছে: এই কুরআন।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent to People at Large",
          "bn": "নির্দিষ্ট জাতি নয়, সব মানুষ"
        },
        "p": [
          {
            "en": "Ibn Kathir then cites the Two Sahihs for the same point. The wording in Sahih al-Bukhari (no. 335) comes from Jabir ibn Abdullah. The Prophet ﷺ said that he had been given five things not given to anyone before him: victory through awe at a month's distance, the earth made a place of prayer and a means of purification, the spoils of war made lawful, the right of intercession, and a fifth: every Prophet used to be sent to his nation only, but I have been sent to all mankind.",
            "bn": "এরপর ইবন কাসীর একই কথার জন্য দুই সহীহ গ্রন্থের উদ্ধৃতি দেন। সহীহ বুখারীতে (নং ৩৩৫) বর্ণনাটি জাবির ইবন আবদুল্লাহ (রাঃ)-এর। নবী ﷺ বলেছেন, তাঁকে এমন পাঁচটি জিনিস দেওয়া হয়েছে, যা তাঁর আগে কাউকে দেওয়া হয়নি। এক মাসের দূরত্ব পর্যন্ত শত্রুর মনে ভীতি দিয়ে সাহায্য। গোটা পৃথিবীকে নামাযের জায়গা আর পবিত্রতা অর্জনের উপায় বানিয়ে দেওয়া। গনিমতের মাল হালাল করা। শাফাআতের অধিকার। আর পঞ্চমটি: আগে প্রত্যেক নবীকে পাঠানো হতো কেবল তাঁর নিজের জাতির কাছে, আর আমাকে পাঠানো হয়েছে সব মানুষের কাছে।"
          },
          {
            "en": "Two cautions belong here. Ibn Kathir cites this narration for the verse before ours, about the warner not sent to every town, and none of the commentaries fetched for this verse attaches a hadith to 25:52 itself. Nor do any of them give an occasion of revelation for it. What the narration adds is the scale behind the command. One messenger for the whole earth means one book carried far, and the two commands of this verse are about how that carrying is to be done.",
            "bn": "এখানে দুটি সতর্কতা দরকার। ইবন কাসীর বর্ণনাটি এনেছেন আগের আয়াতের প্রসঙ্গে, যেখানে প্রতিটি জনপদে সতর্ককারী না পাঠানোর কথা। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই ২৫:৫২ আয়াতের সঙ্গে নির্দিষ্টভাবে কোনো হাদীস যুক্ত করেনি। শানে নুযূল বা নাযিলের কোনো উপলক্ষও তারা উল্লেখ করেনি। বর্ণনাটি যা যোগ করে, তা হলো আদেশের পেছনের পরিসর। গোটা পৃথিবীর জন্য একজন রাসূল মানে একটি কিতাবকে বহু দূর পৌঁছে দেওয়া। আর এ আয়াতের দুটি আদেশ সেই পৌঁছে দেওয়ার ধরন নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Offers to Meet Halfway",
          "bn": "আপসের প্রস্তাব, মাঝামাঝি পথ"
        },
        "p": [
          {
            "en": "What were the disbelievers asking him to obey? The commentators answer from different sides. Al-Qurtubi names the content: do not obey them in what they call you to, following their gods. Al-Baghawi names the manner: do not obey them in what they call you to of agreeing with them and mudahana, a word for smoothing things over at the expense of what is right. One commentator points at the idols themselves; the other points at the softer, more reasonable-sounding request to meet the opponents somewhere in the middle.",
            "bn": "কাফিররা আসলে কোন ব্যাপারে তাঁকে তাদের কথা মানতে বলছিল? তাফসীরকারেরা উত্তর দেন ভিন্ন ভিন্ন দিক থেকে। কুরতুবী বলেন দাবির বিষয়বস্তুর কথা: তারা আপনাকে তাদের দেবতাদের অনুসরণের দিকে যে ডাকে, তাতে তাদের কথা মানবেন না। বাগাভী বলেন দাবির ধরনের কথা: তাদের সঙ্গে একমত হওয়া আর মুদাহানার দিকে যে ডাকে, তাতে মানবেন না। মুদাহানা মানে সত্যের ক্ষতি করে ব্যাপারটা মিটমাট করে ফেলা। একজনের আঙুল সরাসরি মূর্তিগুলোর দিকে। অন্যজনের আঙুল সেই নরম, যুক্তিসংগত শোনানো অনুরোধের দিকে: চলো, মাঝামাঝি কোথাও মিলে যাই।"
          },
          {
            "en": "The Muyassar and as-Sa'di use almost the same words and name the cost: do not obey them in abandoning anything of what you were sent with; spend your effort in conveying it. As-Sa'di ends his comment with a related instruction: do not despair of their guidance, and do not stop conveying the message to them for the sake of their desires. On these readings the forbidden obedience is not only worship of idols. It is any trimming of the message, large or small, done to suit the people who reject it.",
            "bn": "মুয়াসসার আর সা'দী প্রায় একই ভাষায় এর মূল্যটা বলে দেন: যা দিয়ে আপনাকে পাঠানো হয়েছে, তার কোনো কিছু ছেড়ে দেওয়ার ব্যাপারে তাদের কথা মানবেন না। বরং তা পৌঁছে দিতে নিজের চেষ্টা ঢেলে দিন। সা'দী তাঁর ব্যাখ্যা শেষ করেন এর সঙ্গে জড়িত আরেকটি নির্দেশে: তাদের হিদায়াতের ব্যাপারে নিরাশ হবেন না, আর তাদের খেয়ালখুশির খাতিরে তাদের কাছে বার্তা পৌঁছানো বন্ধ করবেন না। এই পাঠ অনুযায়ী নিষিদ্ধ আনুগত্য শুধু মূর্তিপূজা নয়। যারা বার্তা প্রত্যাখ্যান করে, তাদের মন রাখতে বার্তার যেকোনো অংশ ছেঁটে ফেলা, ছোট হোক বা বড়, তাও এর মধ্যে পড়ে।"
          },
          {
            "en": "Al-Baghawi's word mudahana comes from the same root as the verb in 68:9: wadduu law tudhinu fa-yudhinun, they wish that you would compromise, so that they would compromise. None of the commentaries fetched for this verse cites 68:9 here, so the link is offered as a reader's cross-reference and nothing more. It shows only that the Qur'an names this pressure elsewhere too: a bargain, bend and we will bend.",
            "bn": "বাগাভীর ব্যবহৃত মুদাহানা শব্দটি ৬৮:৯ আয়াতের ক্রিয়াটির একই ধাতু থেকে এসেছে: ওয়াদ্দূ লাও তুদহিনু ফাইউদহিনূন, তারা চায় আপনি নমনীয় হোন, তাহলে তারাও নমনীয় হবে। এ আয়াতের জন্য দেখা কোনো তাফসীর এখানে ৬৮:৯ আয়াতের উল্লেখ করেনি। তাই সংযোগটা কেবল একজন পাঠকের মিলিয়ে দেখা, এর বেশি কিছু নয়। এতে শুধু এটুকু বোঝা যায় যে কুরআন অন্য জায়গাতেও এই চাপের কথা বলেছে: এক রকম দর কষাকষি, তুমি নত হও, আমরাও নত হব।"
          }
        ]
      },
      {
        "h": {
          "en": "With It: the Book, or Islam",
          "bn": "এর দ্বারা: কিতাব, নাকি ইসলাম"
        },
        "p": [
          {
            "en": "Then the pronoun. Wa-jahidhum bihi: strive against them with it. With what? The answer most of the commentaries give goes back to Ibn Abbas: with the Qur'an. At-Tabari reports it through Ibn Jurayj, who said that Ibn Abbas, on the words do not obey the disbelievers and strive against them with it, said: with the Qur'an. Al-Qurtubi gives the same attribution, and Ibn Kathir writes, meaning with the Qur'an, Ibn Abbas said it; his abridged English has, this was the view of Ibn Abbas.",
            "bn": "এবার সর্বনামের প্রশ্ন। ওয়া জাহিদহুম বিহী: এর দ্বারা তাদের বিরুদ্ধে সংগ্রাম করো। কিসের দ্বারা? বেশির ভাগ তাফসীর যে উত্তর দেয়, তার মূল ইবন আব্বাস (রাঃ): কুরআনের দ্বারা। তাবারী এটি বর্ণনা করেন ইবন জুরাইজের সূত্রে। তিনি বলেন, 'কাফিরদের কথা মেনো না, আর এর দ্বারা তাদের বিরুদ্ধে সংগ্রাম করো' অংশটি সম্পর্কে ইবন আব্বাস (রাঃ) বলেছেন: কুরআনের দ্বারা। কুরতুবীও কথাটি তাঁর নামেই আনেন। ইবন কাসীর লেখেন, অর্থাৎ কুরআনের দ্বারা, এটি ইবন আব্বাস (রাঃ)-এর কথা। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণেও আছে: এটি ইবন আব্বাস (রাঃ)-এর মত।"
          },
          {
            "en": "Three commentaries give the same gloss without naming anyone. Al-Baghawi writes simply, that is, with the Qur'an; as-Sa'di inserts the word bil-Qur'an after the verb; the Muyassar says, strive against the disbelievers with this Qur'an. Ma'arif al-Qur'an heads its comment with the phrase jihad with the Qur'an, the English translation shown with this verse supplies the Qur'an in brackets, and the Bengali writes it into the sentence. On this reading, it is the book he ﷺ was sent to convey to all the earth.",
            "bn": "আরও তিনটি তাফসীর কারও নাম না নিয়ে একই ব্যাখ্যা দেয়। বাগাভী সংক্ষেপে লেখেন, অর্থাৎ কুরআনের দ্বারা। সা'দী ক্রিয়াটির পরেই 'বিল-কুরআন' শব্দটি বসিয়ে দেন। মুয়াসসার বলে, এই কুরআন দিয়ে কাফিরদের বিরুদ্ধে সংগ্রাম করুন। মাআরিফুল কুরআন তার আলোচনার শিরোনামই দিয়েছে 'কুরআন দিয়ে জিহাদ'। এই আয়াতের সঙ্গে দেখানো ইংরেজি অনুবাদ বন্ধনীতে কুরআনের কথা যোগ করেছে, আর বাংলা অনুবাদ সেটি বাক্যের ভেতরেই বসিয়ে দিয়েছে। এই পাঠে 'এটি' হলো সেই কিতাব, যা গোটা পৃথিবীতে পৌঁছে দিতে নবী ﷺ-কে পাঠানো হয়েছিল।"
          },
          {
            "en": "A second answer is on record beside the first. At-Tabari introduces it with the words others said, and gives it from Ibn Zayd: strive against them with it means with Islam. Al-Qurtubi lists the same view under Ibn Zayd's name, directly after Ibn Abbas. In the text fetched, neither at-Tabari nor al-Qurtubi chooses between the two answers. Both readings are kept here as the sources keep them: the Qur'an, on the word of Ibn Abbas, and Islam, on the word of Ibn Zayd.",
            "bn": "প্রথম উত্তরের পাশে দ্বিতীয় একটি উত্তরও লিপিবদ্ধ আছে। তাবারী সেটি শুরু করেন 'অন্যরা বলেছেন' কথাটি দিয়ে, আর আনেন ইবন যায়দের সূত্রে: এর দ্বারা সংগ্রাম করো মানে ইসলামের দ্বারা। কুরতুবীও ইবন আব্বাস (রাঃ)-এর ঠিক পরেই ইবন যায়দের নামে একই মত উল্লেখ করেন। যে লেখা দেখা হয়েছে, তাতে তাবারী বা কুরতুবী কেউই দুই উত্তরের মধ্যে কোনোটিকে বেছে নেননি। তাই এখানে দুটি পাঠই রাখা হলো, যেভাবে উৎসগুলো রেখেছে: ইবন আব্বাস (রাঃ)-এর কথায় কুরআন, আর ইবন যায়দের কথায় ইসলাম।"
          }
        ]
      },
      {
        "h": {
          "en": "A Makkan Verse and Its Means",
          "bn": "মক্কী আয়াত, মক্কার উপায়"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a third view, introduced only with wa-qila, and it was said, with no name attached: strive against them with the sword. He answers it in the same breath: this is far-fetched, because the surah is Makkan, revealed before the command to fight. This is the only place in the commentaries fetched for this verse where fighting is raised as a reading, and it is raised in order to be set aside. Al-Qurtubi gives no holder for the view, so none is named here.",
            "bn": "কুরতুবী তৃতীয় একটি মত উল্লেখ করেন, শুধু 'ওয়া কীলা', মানে 'বলা হয়েছে' দিয়ে, কারও নাম ছাড়া: তলোয়ার দিয়ে তাদের বিরুদ্ধে সংগ্রাম করো। একই নিঃশ্বাসে তিনি এর জবাবও দেন: এটি দূরবর্তী ব্যাখ্যা, কারণ সূরাটি মক্কী, যুদ্ধের আদেশ আসার আগে নাযিল হয়েছে। এ আয়াতের জন্য দেখা তাফসীরগুলোর মধ্যে কেবল এখানেই যুদ্ধকে একটি সম্ভাব্য অর্থ হিসেবে তোলা হয়েছে। আর তোলা হয়েছে বাতিল করার জন্যই। কুরতুবী মতটির কোনো প্রবক্তার নাম দেননি, তাই এখানেও কারও নাম নেওয়া হলো না।"
          },
          {
            "en": "Ma'arif al-Qur'an says the same in its own words. This is a Makkan verse, it writes, revealed when the injunction for jihad in the sense of fighting the disbelievers had not yet come down. What the verse ordains is that the message of the Qur'an be spread among the people at large, and that they be helped to understand it. That propagation, it continues, is great jihad, whether it is carried out by mouth, by pen or by any other means. The striving named here is a striving of speech, explanation and proclamation.",
            "bn": "মাআরিফুল কুরআন নিজের ভাষায় একই কথা বলে। এটি মক্কী আয়াত, নাযিল হয়েছে এমন সময়ে, যখন কাফিরদের সঙ্গে লড়াই অর্থে জিহাদের আদেশ তখনো আসেনি। আয়াতটি যা নির্দেশ করে, তা হলো সাধারণ মানুষের মধ্যে কুরআনের বার্তা ছড়িয়ে দেওয়া, আর তাদের তা বুঝতে সাহায্য করা। মাআরিফুল কুরআন বলে, এই প্রচারই বড় জিহাদ, তা মুখে হোক, কলমে হোক বা অন্য যেকোনো উপায়ে। এখানে যে সংগ্রামের কথা, তা কথার, বুঝিয়ে বলার আর প্রকাশ্যে ঘোষণা দেওয়ার সংগ্রাম।"
          },
          {
            "en": "Two commentators set the verse beside verses from other surahs. Ibn Kathir compares the great striving to the command given in 9:73 and 66:9: O Prophet, strive against the disbelievers and the hypocrites and be harsh with them. Ibn Zayd, after saying with Islam, recited wa-ghluz alayhim, be harsh with them, which stands in 9:73 and 66:9, and then 9:123, and let them find harshness in you, and said: this is the great jihad. What either meant by the comparison, the text fetched does not explain, and neither says that this verse commanded fighting in Makkah.",
            "bn": "দুজন তাফসীরকার আয়াতটিকে অন্য সূরার কিছু আয়াতের পাশে রেখেছেন। ইবন কাসীর বড় সংগ্রামকে তুলনা করেন ৯:৭৩ ও ৬৬:৯ আয়াতের আদেশের সঙ্গে: হে নবী, কাফির ও মুনাফিকদের বিরুদ্ধে সংগ্রাম করুন এবং তাদের প্রতি কঠোর হোন। ইবন যায়দ 'ইসলামের দ্বারা' বলার পর তিলাওয়াত করেন 'ওয়াগলুয আলাইহিম', তাদের প্রতি কঠোর হোন, যা ৯:৭৩ ও ৬৬:৯ আয়াতে আছে। তারপর ৯:১২৩: তারা যেন তোমাদের মধ্যে কঠোরতা দেখতে পায়। আর বলেন, এটাই বড় জিহাদ। তুলনা দিয়ে তাঁরা কী বোঝাতে চেয়েছেন, দেখা লেখায় তার ব্যাখ্যা নেই। কেউই বলেননি যে এ আয়াত মক্কায় যুদ্ধের আদেশ দিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Effort That Admits No Slackening",
          "bn": "যে চেষ্টায় ঢিলেমি ঢোকে না"
        },
        "p": [
          {
            "en": "Jihadan kabira: a great striving. What makes it great? Al-Qurtubi and the Muyassar answer with the same three Arabic words, la yukhalituhu futur: one that no slackening mixes into. Al-Baghawi glosses kabir with a single word, shadid, intense, and the abridged Ibn Kathir renders the phrase as with the utmost endeavour. The verb itself, jahid, shares its root with juhd, effort. As-Sa'di explains the great striving with fa-bdhul juhdaka, so expend your effort, the same phrase he and the Muyassar had used a line earlier for conveying the message.",
            "bn": "জিহাদান কাবীরা: বড় সংগ্রাম। কিসে তা বড়? কুরতুবী আর মুয়াসসার একই তিনটি আরবি শব্দে জবাব দেন: 'লা ইউখালিতুহু ফুতূর', এমন সংগ্রাম, যাতে কোনো ঢিলেমি মেশে না। বাগাভী 'কাবীর'-এর ব্যাখ্যা দেন একটিমাত্র শব্দে, 'শাদীদ', মানে তীব্র। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ অংশটির অনুবাদ করেছে সর্বোচ্চ প্রচেষ্টা হিসেবে। 'জাহিদ' ক্রিয়াটির ধাতু আর 'জুহদ', মানে চেষ্টা, একই। সা'দী বড় সংগ্রামের ব্যাখ্যা দেন 'ফাবযুল জুহদাক' দিয়ে, কাজেই নিজের চেষ্টা ঢেলে দিন। এক লাইন আগে বার্তা পৌঁছানোর কথায় তিনি আর মুয়াসসার এই একই বাক্যাংশ ব্যবহার করেছেন।"
          },
          {
            "en": "As-Sa'di gives the fullest account of what this striving asks. Leave none of your effort unspent, he writes, in supporting the truth and suppressing falsehood, even if you see from them all the denial and audacity that you see. Spend your effort and exhaust your capacity. Do not despair of their guidance, and do not leave off conveying the message to them for the sake of their desires. The verbs he chooses are verbs of exertion and persistence, aimed at people whose guidance he still treats as something to hope for.",
            "bn": "এই সংগ্রাম কী চায়, তার সবচেয়ে পূর্ণ বিবরণ দেন সা'দী। তিনি লেখেন, সত্যকে সাহায্য করা আর মিথ্যাকে দমন করার কাজে আপনার চেষ্টার কিছুই বাকি রাখবেন না। তাদের কাছ থেকে যত অস্বীকার আর যত ধৃষ্টতাই দেখুন না কেন। চেষ্টা ঢেলে দিন, সামর্থ্যের শেষটুকু পর্যন্ত খরচ করুন। তাদের হিদায়াতের ব্যাপারে নিরাশ হবেন না। আর তাদের খেয়ালখুশির খাতিরে তাদের কাছে বার্তা পৌঁছানো ছেড়ে দেবেন না। তাঁর বেছে নেওয়া ক্রিয়াগুলো পরিশ্রম আর লেগে থাকার ক্রিয়া। আর সেগুলোর লক্ষ্য এমন মানুষ, যাদের হিদায়াত তিনি তখনো আশার বিষয় হিসেবেই দেখেন।"
          },
          {
            "en": "Together, his words show the verse's balance. The first command forbids giving way; the second forbids giving up. Someone who refused every proposal but stopped carrying the message would keep the first command and drop the second. Someone who kept talking while trimming what he said would do the reverse. As-Sa'di's do not despair stands between them: the opponents are to be refused in their demands and still addressed, again and again, with the same unaltered message.",
            "bn": "তাঁর কথায় আয়াতের ভারসাম্যটা চোখে পড়ে। প্রথম আদেশ নত হতে নিষেধ করে, দ্বিতীয় আদেশ হাল ছেড়ে দিতে। কেউ যদি প্রতিটি প্রস্তাব ফিরিয়ে দেয় কিন্তু বার্তা পৌঁছানো বন্ধ করে, সে প্রথম আদেশ রাখল, দ্বিতীয়টি ছাড়ল। আর যে কথা বলে যায় কিন্তু কথা ছেঁটে নেয়, সে করল উল্টোটা। সা'দীর 'নিরাশ হবেন না' কথাটি এ দুয়ের মাঝখানে দাঁড়িয়ে। প্রতিপক্ষের দাবি ফিরিয়ে দিতে হবে, আবার তাদের কাছেই বারবার পৌঁছাতে হবে একই অপরিবর্তিত বার্তা নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Book, Not a Grievance",
          "bn": "কিতাব, ক্ষোভ নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse addresses the Prophet ﷺ about the disbelievers who opposed him and pressed him to compromise, and it describes what the text describes. It licenses nothing against any living person or community: no hostility, no harm and no contempt. The means it names is, on the word of Ibn Abbas, the Qur'an, and on the word of Ibn Zayd, Islam. The only mention of the sword in the commentaries fetched is al-Qurtubi's, and he raises it to reject it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নবী ﷺ-কে সম্বোধন করে সেই কাফিরদের ব্যাপারে, যারা তাঁর বিরোধিতা করত আর আপসের জন্য চাপ দিত। আয়াত যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুরই অনুমতি দেয় না: না শত্রুতার, না ক্ষতির, না অবজ্ঞার। এখানে যে উপায়ের কথা, তা ইবন আব্বাস (রাঃ)-এর কথায় কুরআন, ইবন যায়দের কথায় ইসলাম। দেখা তাফসীরগুলোতে তলোয়ারের উল্লেখ কেবল কুরতুবীর লেখায়, আর তিনি তা এনেছেন বাতিল করার জন্যই।"
          },
          {
            "en": "What the commentaries draw from the verse is a duty of carrying and explaining. The Muyassar's word is convey; Ma'arif al-Qur'an speaks of spreading the message by mouth, by pen or by any other means, and of making people understand it; as-Sa'di forbids despairing of the opponents' guidance. A reader who comes away from this verse with a grievance against neighbours has read it against its own commentators. The striving they describe is aimed at people's understanding, and its tool is a book recited to them.",
            "bn": "তাফসীরগুলো এ আয়াত থেকে যা বের করে, তা হলো বার্তা বহন করা আর বুঝিয়ে বলার দায়িত্ব। মুয়াসসারের শব্দ 'পৌঁছে দেওয়া'। মাআরিফুল কুরআন বলে মুখে, কলমে বা অন্য যেকোনো উপায়ে বার্তা ছড়িয়ে দেওয়ার কথা, আর মানুষকে তা বুঝিয়ে দেওয়ার কথা। সা'দী প্রতিপক্ষের হিদায়াতের ব্যাপারে নিরাশ হতে নিষেধ করেন। কেউ যদি এ আয়াত পড়ে প্রতিবেশীর বিরুদ্ধে ক্ষোভ নিয়ে ওঠে, তবে সে আয়াতটিকে এর নিজের তাফসীরকারদের বিপরীতে পড়ল। তাঁরা যে সংগ্রামের কথা বলেন, তার লক্ষ্য মানুষের বোধ, আর তার হাতিয়ার মানুষের সামনে তিলাওয়াত করা একটি কিতাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Sweet and the Salt",
          "bn": "মিঠা আর লোনা পানির আগে"
        },
        "p": [
          {
            "en": "The next verse turns at once from the mission back to creation: and it is He who released the two seas, one sweet and fresh, the other salty and bitter, and set between them a barrier and a partition that is sealed. In the abridged Ibn Kathir the two verses sit within one passage, the first about the Prophet's universal message, the second about the waters God has portioned out among His creatures according to their needs.",
            "bn": "পরের আয়াতটি সঙ্গে সঙ্গে রিসালাতের প্রসঙ্গ থেকে ফিরে যায় সৃষ্টির দিকে: তিনিই দুই সমুদ্রকে পাশাপাশি প্রবাহিত করেছেন, একটি সুপেয় ও মিঠা, অন্যটি লোনা ও কটু, আর দুয়ের মাঝে রেখেছেন এক অন্তরাল আর এক অনতিক্রম্য প্রাচীর। ইবন কাসীরের সংক্ষিপ্ত সংস্করণে দুটি আয়াত একই আলোচনার ভেতরে। প্রথমটি নবী ﷺ-এর সর্বজনীন বার্তা নিয়ে, দ্বিতীয়টি সেই পানি নিয়ে, যা আল্লাহ তাঁর সৃষ্টির মধ্যে তাদের প্রয়োজন অনুযায়ী ভাগ করে দিয়েছেন।"
          },
          {
            "en": "For a reader today the verse asks two things that are easy to separate and hard to keep together. Do not obey: do not trim the message, by a word or a silence, to suit those who reject it. Strive with it: keep carrying it, with an effort that does not slacken when it meets denial. The means is the Qur'an itself, read, understood and explained. And as-Sa'di's last line on the verse travels with both commands: do not despair of anyone's guidance, and do not give up conveying to them.",
            "bn": "আজকের পাঠকের কাছে আয়াতটি দুটি জিনিস চায়, যা আলাদা করা সহজ, একসঙ্গে ধরে রাখা কঠিন। মেনো না: যারা বার্তা প্রত্যাখ্যান করে, তাদের মন রাখতে একটি শব্দ বা একটু নীরবতা দিয়েও বার্তা ছাঁটবেন না। এর দ্বারা সংগ্রাম করো: অস্বীকারের মুখে ঢিলে না হয়ে বার্তা বয়ে নিয়ে যেতে থাকুন। উপায় কুরআন নিজেই, পড়া, বোঝা আর বুঝিয়ে বলা। আর এ আয়াতে সা'দীর শেষ কথাটি দুই আদেশের সঙ্গেই চলে: কারও হিদায়াতের ব্যাপারে নিরাশ হবেন না, তাদের কাছে পৌঁছে দেওয়াও ছেড়ে দেবেন না।"
          }
        ]
      }
    ]
  },
  "25:54": {
    "sections": [
      {
        "h": {
          "en": "From Rivers to a Person",
          "bn": "নদীর পানি থেকে মানুষে"
        },
        "p": [
          {
            "en": "This verse closes a run of signs drawn from water. In 25:48 and 25:49 Allah sends the winds ahead of His mercy and sends down pure water from the sky to revive a dead land; 25:50 says the water is distributed among them so that they might remember. Then 25:53 sets two bodies of water side by side, one sweet and one salt, with a barrier between them. The words wa-huwa alladhi, and it is He who, open both 25:53 and this verse.",
            "bn": "পানি থেকে নেওয়া একগুচ্ছ নিদর্শনের শেষ আয়াত এটি। ২৫:৪৮ ও ২৫:৪৯ আয়াতে আল্লাহ তাঁর রহমতের আগে আগে বাতাস পাঠান, আকাশ থেকে নামান পবিত্র পানি। সেই পানিতে মরা জমিন জেগে ওঠে। ২৫:৫০ বলে, পানি তাদের মাঝে ভাগ করে দেওয়া হয় যাতে তারা স্মরণ করে। তারপর ২৫:৫৩ পাশাপাশি রাখে দুই ধারার পানি, একটি মিঠা, অন্যটি লোনা, মাঝখানে এক আড়াল। ২৫:৫৩ আর এ আয়াত, দুটোই শুরু হয় একই কথায়: ওয়া হুওয়াল্লাযী, আর তিনিই সেই সত্তা।"
          },
          {
            "en": "Khalaqa min al-ma'i basharan: He created from water a human being. Fa-ja'alahu nasaban wa-sihran: and made him kin by lineage and kin by marriage. Wa-kana rabbuka qadiran: and your Lord is ever able. Al-Qurtubi says the verse counts out a blessing upon people, that they were brought into being after they had not existed. What follows takes the three clauses in order: the water, the two kinds of tie, and the power behind both.",
            "bn": "খালাকা মিনাল মা-ই বাশারা: তিনি পানি থেকে মানুষ সৃষ্টি করেছেন। ফাজাআলাহু নাসাবাওঁ ওয়া সিহরা: তারপর তাকে করেছেন বংশের আত্মীয় আর বিয়ের আত্মীয়। ওয়া কানা রাব্বুকা কাদীরা: আর তোমার রব সর্বশক্তিমান। কুরতুবী বলেন, এ আয়াত মানুষের উপর আল্লাহর একটি নিয়ামত গুনে দেখায়। তারা ছিল না, তিনি তাদের অস্তিত্বে এনেছেন। সামনের আলোচনা তিনটি অংশ ক্রমানুসারে ধরবে: পানি, দুই ধরনের বন্ধন, আর এ দুয়ের পেছনের কুদরত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Drop, or Water Itself",
          "bn": "এক ফোঁটা, নাকি পানি নিজেই"
        },
        "p": [
          {
            "en": "Most of the commentators fetched here read al-ma' as the fluid of procreation. At-Tabari glosses it as min al-nutaf, from the drops of seed; al-Baghawi says min al-nutfa, and al-Qurtubi's first explanation is the same. The Muyassar names it as the fluid of the man and the woman, from which Allah made offspring, male and female. Ibn Kathir and as-Sa'di both call it ma' mahin, a lowly fluid, and Ibn Kathir also calls the drop weak.",
            "bn": "এখানে যেসব তাফসীর পড়া হয়েছে, তার বেশির ভাগই 'আল-মা' বলতে বোঝে প্রজননের তরল। তাবারী ব্যাখ্যা দেন মিনান নুতাফ, অর্থাৎ বীর্যের ফোঁটা থেকে। বাগাভী বলেন মিনান নুতফা, কুরতুবীর প্রথম ব্যাখ্যাও তাই। মুয়াসসার স্পষ্ট করে বলে, পুরুষ ও নারীর তরল থেকে আল্লাহ বংশধর বানিয়েছেন, ছেলে ও মেয়ে। ইবন কাসীর আর সা'দী দুজনেই একে বলেন মা-উম মাহীন, তুচ্ছ পানি। ইবন কাসীর ফোঁটাটিকে দুর্বলও বলেন।"
          },
          {
            "en": "Al-Qurtubi then records a second reading, introduced with qila, it has been said: that min al-ma' points to the root of creation, in the sense that every living thing is created from water. He states no preference between them, and none of the other tafsirs fetched for this verse mentions the second reading. Either way the clause holds one contrast in view. The beginning is small and plain, and what Allah builds from it is a person with a place among others.",
            "bn": "এরপর কুরতুবী আরেকটি ব্যাখ্যা উল্লেখ করেন, 'কীলা' অর্থাৎ 'বলা হয়েছে' শব্দ দিয়ে। এ ব্যাখ্যায় মিনাল মা ইঙ্গিত করে সৃষ্টির মূলের দিকে: প্রত্যেক জীবিত বস্তু পানি থেকেই সৃষ্ট। দুটোর মধ্যে কোনটি অগ্রগণ্য, কুরতুবী তা বলেননি। এ আয়াতের জন্য পড়া অন্য কোনো তাফসীরে দ্বিতীয় ব্যাখ্যাটি নেই। যে অর্থই নেওয়া হোক, বাক্যটি একটা বৈপরীত্য চোখের সামনে রাখে। শুরুটা সামান্য, সাদামাটা। আর তা থেকে আল্লাহ গড়ে তোলেন এমন এক মানুষ, অন্যদের মাঝে যার একটা জায়গা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Child, Then an In-Law",
          "bn": "প্রথমে সন্তান, পরে জামাই"
        },
        "p": [
          {
            "en": "Ibn Kathir reads fa-ja'alahu nasaban wa-sihran as the course of one life. At the start of his affair the human being is a child with a lineage, walad nasib. Then he marries and so becomes a sihr, an in-law to another family. Then he comes to have ashar and akhtan of his own, kin through the marriages of those around him. Ibn Kathir then closes the thought: all of that comes from a lowly fluid, and that is why the verse ends, and your Lord is ever able.",
            "bn": "ইবন কাসীর ফাজাআলাহু নাসাবাওঁ ওয়া সিহরা অংশটিকে পড়েন একটি জীবনের গতিপথ হিসেবে। শুরুতে মানুষ বংশপরিচয়ওয়ালা এক সন্তান, ওয়ালাদুন নাসীব। তারপর সে বিয়ে করে, ফলে আরেক পরিবারের সিহর, অর্থাৎ বৈবাহিক আত্মীয় হয়ে যায়। এরপর তার নিজেরও আসহার আর আখতান হয়, চারপাশের মানুষের বিয়ের সূত্রে পাওয়া আত্মীয়। ইবন কাসীর কথাটা শেষ করেন এভাবে: এর সবই এসেছে তুচ্ছ এক পানি থেকে। আর এ কারণেই আয়াতের শেষে বলা হয়েছে, তোমার রব সর্বশক্তিমান।"
          },
          {
            "en": "As-Sa'di widens the frame from one person to a whole people. Allah spread from that first human being many descendants and made them ansab and ashar, lineages and marriage-ties, scattered and gathered, while the material of all of it is the one lowly fluid. Ma'arif al-Qur'an defines the two terms. Nasab is the relationship that comes from either parent; sihr is the kinship drawn from the wife's side, the in-laws.",
            "bn": "সা'দী দৃষ্টিটা একজন মানুষ থেকে গোটা মানবজাতির দিকে ছড়িয়ে দেন। প্রথম সেই মানুষ থেকে আল্লাহ অসংখ্য বংশধর ছড়িয়ে দিয়েছেন। তাদের বানিয়েছেন আনসাব ও আসহার, বংশধারা আর বৈবাহিক বন্ধন, কখনো ছড়ানো, কখনো একত্র। অথচ সবকিছুর উপাদান সেই একই তুচ্ছ পানি। মাআরিফুল কুরআন শব্দ দুটির সংজ্ঞা দেয়। নাসাব হলো মা বা বাবা যেকোনো একজনের দিক থেকে আসা সম্পর্ক। আর সিহর হলো স্ত্রীর দিক থেকে আসা আত্মীয়তা, যাদের আমরা শ্বশুরপক্ষ বলি।"
          },
          {
            "en": "Ma'arif al-Qur'an then adds a judgement of its own. All these relations and bonds, it says, are Allah's graces given to mankind for a pleasant and tranquil life, and if they were taken away from someone's life it would be impossible for him to live by himself. Read this way, the verse names the two ties as favours, not as a bare fact of descent.",
            "bn": "এরপর মাআরিফুল কুরআন নিজের একটি মূল্যায়ন যোগ করে। তার ভাষায়, এসব সম্পর্ক ও বন্ধন মানুষের প্রতি আল্লাহর অনুগ্রহ, যাতে জীবন হয় স্বস্তির ও প্রশান্তির। কারও জীবন থেকে এগুলো তুলে নিলে একা বেঁচে থাকা তার পক্ষে অসম্ভব হয়ে পড়বে। এভাবে পড়লে আয়াতটি দুই বন্ধনের কথা বলে নিয়ামত হিসেবে, নিছক বংশগতির তথ্য হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Marriage Is Closed",
          "bn": "যেখানে বিয়ের পথ বন্ধ"
        },
        "p": [
          {
            "en": "Which of the two ties bars marriage? Al-Qurtubi quotes al-Farra': nasab is the kin whom it is not lawful to marry, and sihr the kin whom it is lawful to marry. Al-Zajjaj said the same, and al-Qurtubi adds that it is the view of 'Ali ibn Abi Talib (RA). Al-Baghawi gives this reading first, under qila, in a sharper form: nasab is what brings about the prohibition, and sihr is what does not. On this reading the verse sets the closed circle of birth beside the open field where marriages are made.",
            "bn": "দুটি বন্ধনের কোনটি বিয়েতে বাধা হয়? কুরতুবী ফাররার কথা উদ্ধৃত করেন। নাসাব সেই আত্মীয়, যাকে বিয়ে করা হালাল নয়। আর সিহর সেই আত্মীয়, যাকে বিয়ে করা হালাল। যাজ্জাজও একই কথা বলেছেন, আর কুরতুবী যোগ করেন, এটি আলী ইবন আবী তালিব (রাঃ)-এর মত। বাগাভী 'কীলা' বলে প্রথমে এ ব্যাখ্যাই আনেন, আরও ধারালো ভাষায়: নাসাব হারাম হওয়ার কারণ ঘটায়, সিহর ঘটায় না। এ পাঠে আয়াতটি জন্মের বন্ধ বৃত্তের পাশে রাখে সেই খোলা ময়দান, যেখানে বিয়ের সম্পর্ক গড়ে ওঠে।"
          },
          {
            "en": "Al-Baghawi then states the reading he calls the sound one. Nasab is kinship, and sihr is the khulta, the mixing that resembles kinship, and it is the sabab, the cause, that makes marriage unlawful. On his preferred view, then, both ties close certain doors: one by birth, the other by a marriage already made, as with the wives' mothers named in 4:23. The gap between the two readings is this: in the first, sihr is the side on which marriage is permitted; in the second, it is the bond that a marriage creates and that carries prohibitions of its own.",
            "bn": "এরপর বাগাভী সেই ব্যাখ্যা দেন, যাকে তিনি সঠিক বলেন। নাসাব হলো রক্তের আত্মীয়তা। আর সিহর হলো খুলতা, এমন মেলামেশা যা আত্মীয়তার মতো, আর এটিই সেই সাবাব বা কারণ, যা বিয়েকে হারাম করে। তাঁর পছন্দের মতে তাই দুটি বন্ধনই কিছু দরজা বন্ধ করে। একটি জন্মের কারণে, অন্যটি আগে হয়ে যাওয়া কোনো বিয়ের কারণে, যেমন ৪:২৩ আয়াতে উল্লিখিত স্ত্রীদের মায়েরা। দুই ব্যাখ্যার পার্থক্য এখানে। প্রথমটিতে সিহর সেই দিক, যেখানে বিয়ে বৈধ। দ্বিতীয়টিতে সিহর সেই বন্ধন, যা বিয়ের ফলে তৈরি হয় এবং যার সঙ্গে নিজস্ব কিছু নিষেধও জুড়ে থাকে।"
          },
          {
            "en": "Al-Qurtubi also quotes Ibn al-Arabi: nasab is the joining of the man's and the woman's fluid in the way the Shari'a recognises. Allah, he says, conferred lineage and marriage-kinship on His servants as a favour, and tied the rulings of lawful and unlawful to them, so what is unlawful is not joined to them. Al-Qurtubi then notes that the jurists differed over a child born outside marriage, naming Abu Hanifa among those who applied the prohibition and al-Shafi'i among those who did not. This article reports the difference and takes no side.",
            "bn": "কুরতুবী ইবনুল আরাবীর কথাও উদ্ধৃত করেন। তাঁর মতে নাসাব হলো শরীয়ত যেভাবে স্বীকৃতি দেয়, সেভাবে পুরুষ ও নারীর পানির মিলন। তিনি বলেন, বংশ ও বৈবাহিক আত্মীয়তা আল্লাহ বান্দাদের অনুগ্রহ হিসেবে দিয়েছেন, আর হালাল-হারামের বিধান এদের সঙ্গে জুড়ে দিয়েছেন। তাই যা হারাম, তা এদের সঙ্গে যুক্ত হয় না। এরপর কুরতুবী জানান, বিয়ের বাইরে জন্ম নেওয়া সন্তানের প্রশ্নে ফকীহরা ভিন্নমত পোষণ করেছেন। যাঁরা নিষেধ প্রযোজ্য ধরেছেন, তাঁদের মধ্যে তিনি আবু হানিফার নাম নেন, আর যাঁরা ধরেননি, তাঁদের মধ্যে শাফিঈর। এ লেখা মতভেদটুকু জানায়, কোনো পক্ষ নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Counting Back to 4:23",
          "bn": "গুনে গুনে ৪:২৩ পর্যন্ত"
        },
        "p": [
          {
            "en": "Several commentators link the two words to the list of women a man may not marry in 4:23. At-Tabari glosses the verse: He made him nasab, and that is seven, and sihr, and that is five. He then cites ad-Dahhak. The seven of nasab run from forbidden to you are your mothers to and your sisters' daughters: mothers, daughters, sisters, paternal aunts, maternal aunts, brothers' daughters and sisters' daughters. The five of sihr run from your mothers who nursed you to the wives of your sons who are from your loins.",
            "bn": "কয়েকজন মুফাসসির শব্দ দুটিকে জুড়েছেন ৪:২৩ আয়াতে উল্লিখিত সেই তালিকার সঙ্গে, যাদের বিয়ে করা যায় না। তাবারী আয়াতের ব্যাখ্যায় বলেন: তাকে করেছেন নাসাব, আর তা সাতটি, এবং সিহর, আর তা পাঁচটি। তারপর তিনি দাহহাকের বর্ণনা আনেন। নাসাবের সাতটি শুরু হয় 'তোমাদের জন্য হারাম করা হয়েছে তোমাদের মায়েদের' থেকে, শেষ হয় 'বোনের মেয়েদের' পর্যন্ত: মা, মেয়ে, বোন, ফুফু, খালা, ভাইয়ের মেয়ে আর বোনের মেয়ে। সিহরের পাঁচটি শুরু হয় 'তোমাদের সেই মায়েরা, যারা তোমাদের দুধ পান করিয়েছে' থেকে, শেষ হয় 'তোমাদের ঔরসজাত ছেলেদের স্ত্রীরা' পর্যন্ত।"
          },
          {
            "en": "The count is not the same in every report. Al-Qurtubi, through Ibn 'Atiyya, relays from Ibn 'Abbas (RA) seven forbidden by nasab and five by sihr, and in another narration seven by sihr: from your mothers who nursed you up to and that you combine two sisters, followed by the married women. Whoever narrates five, he explains, has left out the two sisters and the married women. Al-Baghawi gives seven by nasab and seven by sabab, the marriage-tie, and points to 4:23. The difference lies only in the counting.",
            "bn": "সব বর্ণনায় সংখ্যাটা এক নয়। কুরতুবী ইবন আতিয়্যার মাধ্যমে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: নাসাবের কারণে হারাম সাতটি সম্পর্ক, সিহরের কারণে পাঁচটি। আরেক বর্ণনায় সিহরের কারণে সাতটি, 'তোমাদের দুধমায়েরা' থেকে 'দুই বোনকে একসঙ্গে বিয়ে করা' পর্যন্ত, তারপর বিবাহিতা নারীরা। তিনি ব্যাখ্যা করেন, যিনি পাঁচ বলেছেন, তিনি দুই বোনের বিষয় আর বিবাহিতা নারীদের বাদ দিয়ে গুনেছেন। বাগাভী বলেন নাসাবের কারণে সাত আর সাবাব অর্থাৎ বৈবাহিক সূত্রের কারণে সাত, আর ইঙ্গিত করেন ৪:২৩ আয়াতের দিকে। মতভেদটা কেবল গোনার ধরনে।"
          },
          {
            "en": "Ad-Dahhak, al-Qurtubi reports, said that sihr is the kinship of nursing. Ibn 'Atiyya calls that a mistake, prompted by the wording of Ibn 'Abbas, who meant only what is forbidden alongside sihr. Nursing, says Ibn 'Atiyya, is not sihr but the counterpart of nasab, by the hadith on the matter. Al-Bukhari (2645) records, from Ibn 'Abbas (RA), that the Prophet ﷺ said of Hamza's daughter: She is not lawful for me; what nursing forbids is what lineage forbids; she is the daughter of my brother through nursing. It is a general ruling, not narrated about this verse.",
            "bn": "কুরতুবী জানান, দাহহাক বলেছেন সিহর মানে দুধ-সম্পর্কের আত্মীয়তা। ইবন আতিয়্যা একে ভুল বলেন। তাঁর মতে ইবন আব্বাসের কথার ধরন থেকেই এ ভুলের জন্ম, কারণ তিনি বোঝাতে চেয়েছিলেন সিহরের সঙ্গে যা যা হারাম, কেবল সেগুলো। ইবন আতিয়্যার কথায়, দুধ-সম্পর্ক সিহর নয়, বরং নাসাবের সমতুল্য, আর এর ভিত্তি এ বিষয়ের হাদীস। বুখারী (২৬৪৫) ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেছেন, নবী ﷺ হামযার মেয়ের ব্যাপারে বলেছেন: সে আমার জন্য হালাল নয়। বংশের কারণে যা হারাম, দুধপানের কারণেও তা হারাম। সে আমার দুধভাইয়ের মেয়ে। এটি একটি সাধারণ বিধান, এ আয়াত প্রসঙ্গে বর্ণিত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word for Blending",
          "bn": "মিশে যাওয়ার শব্দ"
        },
        "p": [
          {
            "en": "Al-Qurtubi traces sihr to sahartu al-shay', I blended the thing. Each of two families joined by marriage has blended with the other, and so the bonds of marriage are called sihr because people mix through them. He then gives the finer terms, on the authority of al-Asma'i. Sihr is the kinship of marriage; the wife's relatives are the akhtan and the husband's relatives are the ahma', while ashar covers the whole of it.",
            "bn": "কুরতুবী সিহর শব্দের মূল খুঁজে পান সাহারতুশ শাই কথায়, যার অর্থ: জিনিসটা আমি মিশিয়ে ফেললাম। বিয়ের সূত্রে জুড়ে যাওয়া দুই পরিবারের প্রত্যেকে অন্যটির সঙ্গে মিশে যায়। মানুষ এর মাধ্যমে মিলেমিশে যায় বলেই বিয়ের সম্পর্ককে সিহর বলা হয়। এরপর তিনি আসমাঈর বরাতে আরও সূক্ষ্ম পরিভাষা দেন। সিহর হলো বিয়ের আত্মীয়তা। স্ত্রীর আত্মীয়রা আখতান, স্বামীর আত্মীয়রা আহমা, আর আসহার শব্দ এ সবকিছুকে একসঙ্গে বোঝায়।"
          },
          {
            "en": "Al-Qurtubi also gives a division from Muhammad ibn al-Hasan: a man's akhtan are the husbands of his daughters, sisters, aunts and every woman he may not marry. An-Nahhas preferred this on akhtan for two reasons. The first is a narration in which the Prophet ﷺ says to 'Ali (RA): As for you, 'Ali, you are my khatan and the father of my children; you are of me and I am of you. Al-Qurtubi gives its chain through Muhammad ibn Ishaq but no collection or grading, so it stands here only as the evidence an-Nahhas used for the word's meaning.",
            "bn": "কুরতুবী মুহাম্মাদ ইবনুল হাসানের একটি ভাগও উল্লেখ করেন: কোনো পুরুষের আখতান হলো তার মেয়ে, বোন, ফুফু, খালা এবং যাদের সে বিয়ে করতে পারে না এমন সব নারীর স্বামী। আখতানের প্রশ্নে নাহহাস দুটি কারণে এ মতটিকে অগ্রাধিকার দিয়েছেন। প্রথম কারণ একটি বর্ণনা, যেখানে নবী ﷺ আলী (রাঃ)-কে বলেন: আর তুমি, হে আলী, তুমি আমার খাতান, আমার সন্তানদের পিতা। তুমি আমার থেকে, আমি তোমার থেকে। কুরতুবী মুহাম্মাদ ইবন ইসহাকের সূত্রে এর সনদ দিয়েছেন, তবে কোনো গ্রন্থের নাম বা মান উল্লেখ করেননি। তাই এখানে এটি কেবল শব্দের অর্থ বোঝাতে নাহহাসের ব্যবহৃত দলিল হিসেবেই থাকল।"
          },
          {
            "en": "The second reason is the root itself. Khatan comes from khatanahu, he cut it, as though the husband has been cut off from his own people and has cut his wife off from hers. Al-Qurtubi also relays, through Ibn 'Atiyya, a view al-Zahrawi recorded, that nasab comes through sons and sihr through daughters. Taken together, the two words describe one event from two sides. A marriage takes a person out of one household and blends that person into another.",
            "bn": "দ্বিতীয় কারণ শব্দের মূল। খাতান এসেছে খাতানাহু থেকে, যার অর্থ সে তা কেটে দিল। যেন স্বামী নিজের পরিবার থেকে বিচ্ছিন্ন হয়েছে, আর স্ত্রীকেও তার পরিবার থেকে আলাদা করে এনেছে। কুরতুবী ইবন আতিয়্যার মাধ্যমে যাহরাভীর লেখা একটি মতও জানান: নাসাব আসে ছেলেদের দিক থেকে, সিহর মেয়েদের দিক থেকে। দুটি শব্দ পাশাপাশি রাখলে একই ঘটনার দুই পিঠ দেখা যায়। বিয়ে একজন মানুষকে এক ঘর থেকে বের করে আনে, আর মিশিয়ে দেয় আরেক ঘরের সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Ibn Sirin Said",
          "bn": "ইবন সীরীনের একটি উক্তি"
        },
        "p": [
          {
            "en": "Al-Qurtubi relays one more statement, from Ibn Sirin: that this verse came down concerning the Prophet ﷺ and 'Ali (RA), because both nasab and sihr joined the two of them. Ibn 'Atiyya adds that the coming together of the two ties between them is a strengthening of sacred standing that lasts until the Day of Resurrection. The remark reads the verse through the household closest to the Prophet ﷺ.",
            "bn": "কুরতুবী আরও একটি উক্তি উদ্ধৃত করেন, ইবন সীরীন থেকে। তাঁর মতে এ আয়াত নাযিল হয়েছে নবী ﷺ ও আলী (রাঃ)-এর ব্যাপারে, কারণ নাসাব ও সিহর দুটি বন্ধনই তাঁদের দুজনকে জুড়ে রেখেছিল। ইবন আতিয়্যা যোগ করেন, তাঁদের মধ্যে দুই বন্ধনের এ মিলন এমন এক মর্যাদার দৃঢ়তা, যা কিয়ামত পর্যন্ত টিকে থাকবে। এভাবে উক্তিটি আয়াতটিকে পড়ে নবী ﷺ-এর সবচেয়ে কাছের পরিবারের আলোয়।"
          },
          {
            "en": "Some care is needed with it. Al-Qurtubi gives the statement without a chain, and none of the other tafsirs fetched for this verse mentions it. At-Tabari, Ibn Kathir, al-Baghawi, as-Sa'di and the Muyassar all read the verse as speaking of every human being, and its own word, basharan, a human being, is general. Nothing fetched here establishes the remark as the occasion of revelation, so it is not treated as one. It stands as an illustration: the honour these ties carry can be seen in a household of the Prophet's own family.",
            "bn": "তবে উক্তিটি সাবধানে নিতে হবে। কুরতুবী এটি কোনো সনদ ছাড়াই উল্লেখ করেছেন, আর এ আয়াতের জন্য পড়া অন্য কোনো তাফসীরে এর উল্লেখ নেই। তাবারী, ইবন কাসীর, বাগাভী, সা'দী ও মুয়াসসার সবাই আয়াতটিকে পড়েন প্রত্যেক মানুষের কথা হিসেবে। আয়াতের নিজের শব্দ বাশারা, অর্থাৎ মানুষ, সেটিও সাধারণ। এখানে পড়া কোনো সূত্র উক্তিটিকে নাযিলের প্রেক্ষাপট হিসেবে প্রতিষ্ঠিত করে না, তাই একে সেভাবে ধরা হয়নি। এটি থাকল একটি দৃষ্টান্ত হিসেবে: এসব বন্ধনের মর্যাদা দেখা যায় নবী ﷺ-এর নিজের পরিবারের ভেতরেও।"
          }
        ]
      },
      {
        "h": {
          "en": "Ties That Point to Him",
          "bn": "যে বন্ধন তাঁর দিকে দেখায়"
        },
        "p": [
          {
            "en": "Wa-kana rabbuka qadiran. At-Tabari explains: your Lord, O Muhammad, has power to create whatever He wills, and to direct them as He wills. For Ibn Kathir the closing words answer what came before: all those ties come from a lowly fluid, and that is why the verse ends on His power. As-Sa'di draws a further conclusion. The verse, he says, shows the perfection of Allah's power, and shows that worship of Him is the truth and worship of anything else is false. The very next verse, 25:55, turns to those who worship what neither benefits nor harms them.",
            "bn": "ওয়া কানা রাব্বুকা কাদীরা। তাবারী ব্যাখ্যা করেন: হে মুহাম্মাদ, তোমার রব যা ইচ্ছা সৃষ্টি করার ক্ষমতা রাখেন, আর সৃষ্টিকে যেভাবে চান পরিচালনা করেন। ইবন কাসীরের কাছে শেষ কথাটি আগের অংশেরই জবাব। এত সব বন্ধন এসেছে তুচ্ছ এক পানি থেকে, তাই আয়াত শেষ হয়েছে তাঁর কুদরতের কথায়। সা'দী আরেক ধাপ এগিয়ে যান। তাঁর মতে আয়াতটি আল্লাহর পরিপূর্ণ ক্ষমতা প্রমাণ করে, আরও প্রমাণ করে যে তাঁর ইবাদতই সত্য, অন্য সবকিছুর ইবাদত বাতিল। ঠিক পরের আয়াত, ২৫:৫৫, সেই লোকদের কথা বলে, যারা এমন কিছুর ইবাদত করে যা তাদের উপকারও করতে পারে না, ক্ষতিও না।"
          },
          {
            "en": "If the ties are His making, a relative is more than someone a person happens to have. The parent and the sibling, the wife's mother and the daughter's husband all reach a person through the same act of creation that the verse counts as a sign. The commentators' long attention to whom one may and may not marry shows that these ties carry rights and limits Allah has fixed, not ones a family sets by mood.",
            "bn": "বন্ধনগুলো যদি তাঁরই গড়া হয়, তবে আত্মীয় মানে কেবল ঘটনাচক্রে পাওয়া কেউ নয়। বাবা-মা, ভাইবোন, স্ত্রীর মা, মেয়ের জামাই, সবাই মানুষের জীবনে আসে সৃষ্টির সেই একই কাজের মধ্য দিয়ে, যাকে আয়াত নিদর্শন হিসেবে গুনেছে। কাকে বিয়ে করা যায় আর কাকে যায় না, এ নিয়ে মুফাসসিরদের দীর্ঘ মনোযোগ দেখায় যে এসব বন্ধনের সঙ্গে জুড়ে আছে আল্লাহর ঠিক করে দেওয়া হক ও সীমা। পরিবারের খেয়ালখুশিতে তা বদলায় না।"
          },
          {
            "en": "What the verse asks of a reader is modest and close at hand. Notice the people who came with your birth and with your marriage, and count them among Allah's favours. Treat in-laws as kin the Qur'an itself names, not as outsiders. When pride rises toward a relative, recall the little water from which both of you began. And in a family, scattered and gathered, as as-Sa'di put it, see the work of Him whom the verse calls qadir, ever able.",
            "bn": "আয়াতটি পাঠকের কাছে যা চায়, তা সাদামাটা আর হাতের কাছেই। জন্মের সঙ্গে আর বিয়ের সঙ্গে যে মানুষগুলো জীবনে এসেছে, তাদের দিকে খেয়াল করুন, আর তাদের আল্লাহর নিয়ামতের মধ্যে গুনে নিন। শ্বশুরপক্ষের লোকদের বাইরের মানুষ নয়, কুরআনের নিজের ভাষায় নাম নেওয়া আত্মীয় হিসেবে দেখুন। কোনো আত্মীয়ের প্রতি অহংকার জাগলে মনে করুন, আপনাদের দুজনের শুরুই সেই সামান্য পানি থেকে। আর সা'দীর ভাষায় কখনো ছড়ানো, কখনো একত্র যে পরিবার, তার মধ্যে দেখুন সেই সত্তার কাজ, আয়াত যাঁকে বলেছে কাদীর, সর্বশক্তিমান।"
          }
        ]
      }
    ]
  },
  "25:55": {
    "sections": [
      {
        "h": {
          "en": "After the Favours Are Counted",
          "bn": "নিয়ামত গোনা শেষ হলে"
        },
        "p": [
          {
            "en": "Wa ya'buduna min duni llahi ma la yanfa'uhum wa la yadurruhum: and they worship, besides Allah, what neither benefits them nor harms them. At-Tabari ties these words to what comes before them. The idolaters worship gods of that kind, he says, and leave the worship of Him who gave them favours of which even the least has no equal. He marks where the count of those favours runs: from the Lord who extended the shade, in 25:45, to the words ever able, which close 25:54.",
            "bn": "ওয়া ইয়া'বুদূনা মিন দূনিল্লাহি মা লা ইয়ানফাউহুম ওয়ালা ইয়াদুররুহুম: আর তারা আল্লাহকে ছেড়ে এমন কিছুর ইবাদত করে, যা তাদের উপকারও করে না, ক্ষতিও করে না। তাবারী কথাটিকে আগের আয়াতগুলোর সঙ্গে জুড়ে দেন। মুশরিকরা এমন উপাস্যের ইবাদত করে, আর ছেড়ে দেয় তাঁর ইবাদত, যাঁর সবচেয়ে ছোট নিয়ামতেরও কোনো তুলনা নেই। নিয়ামতের গণনাটা কোথা থেকে কোথায়, তা-ও তিনি দেখিয়ে দেন। শুরু ২৫:৪৫ আয়াতে, যেখানে রব ছায়া মেলে দেন। শেষ ২৫:৫৪ আয়াতের সমাপ্তিতে, যেখানে তাঁকে বলা হয়েছে কাদীর, সর্বশক্তিমান।"
          },
          {
            "en": "Al-Qurtubi hears wonder in the turn: once Allah had counted the favours and made clear the perfection of His power, He called for amazement at idolaters who join to Him what can neither benefit nor harm. At-Tabari sets that power beside the favours. When He wills to punish some who disobey Him, He brings on them what He brought on 'Ad, Thamud and the others described earlier in the surah, and whoever He was angry with had no helper against Him. Keep that word, for the second half of the verse is about help.",
            "bn": "কথার এই মোড়ে কুরতুবী বিস্ময় শুনতে পান। আল্লাহ নিয়ামত গুনে দেখালেন, নিজের কুদরতের পূর্ণতা স্পষ্ট করলেন। তারপর অবাক হতে বললেন মুশরিকদের দেখে, যারা তাঁর সঙ্গে শরিক করে এমন কিছুকে, যার উপকার বা ক্ষতি করার সাধ্য নেই। তাবারী নিয়ামতের পাশে সেই কুদরতকেও রাখেন। নাফরমানদের কাউকে শাস্তি দিতে চাইলে তিনি তার উপর তা-ই নামান, যা নামিয়েছিলেন আদ, সামূদ আর এ সূরায় আগে বর্ণিত অন্যদের উপর। তিনি যার উপর রাগ করেছেন, তাঁর বিরুদ্ধে তার কোনো সাহায্যকারী ছিল না। সাহায্যকারী শব্দটা মনে রাখুন, আয়াতের দ্বিতীয় অংশ সাহায্য নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Serve It or Leave It",
          "bn": "পূজা করলেও যা, ছাড়লেও তা"
        },
        "p": [
          {
            "en": "At-Tabari turns the two denials into two tests. The gods bring them no good if they worship them, and do them no harm if they give the worship up. Al-Baghawi and al-Muyassar read the pair with the same two conditions. So the worshipper gains nothing by staying and risks nothing by leaving. The pair comes to the Prophet ﷺ as a command in 10:106, and Ibrahim (AS) puts a like question to his father in 19:42; the reflections there weigh it at length.",
            "bn": "তাবারী আয়াতের দুই অস্বীকারকে দুটি পরীক্ষা বানিয়ে দেন। পূজা করলে এসব উপাস্য তাদের কোনো কল্যাণ এনে দেয় না। পূজা ছেড়ে দিলে কোনো ক্ষতিও করে না। বাগাভী ও মুয়াসসার একই দুই শর্তে কথাটা পড়েন। তার মানে পূজারি থেকে গিয়ে কিছু পায় না, চলে গেলেও কিছু হারায় না। এই জোড়া কথাটাই ১০:১০৬ আয়াতে নবী ﷺ-এর কাছে আসে হুকুম হয়ে। আর ১৯:৪২ আয়াতে ইবরাহীম (আঃ) তাঁর বাবাকে প্রায় একই প্রশ্ন করেন। বিস্তারিত আলোচনা ওই দুই আয়াতের লেখায় আছে।"
          },
          {
            "en": "What, then, holds them there? Ibn Kathir says that no proof led them to it and no argument brought them to it, only opinions, appetite and whims. He then follows the whim into action: they give these idols their loyalty, fight for their sake, and for their sake oppose Allah and His Messenger. What was due from them, as-Sa'di says, was to follow their Lord's guidance and defend His religion, but they turned the matter upside down. How a man's liking becomes his god is told at 25:43.",
            "bn": "তাহলে কীসে তারা আটকে থাকে? ইবন কাসীর বলেন, কোনো দলিল তাদের সেখানে নিয়ে যায়নি, কোনো যুক্তিও পৌঁছে দেয়নি। নিয়ে গেছে শুধু মনগড়া মত, লোভ আর খেয়াল। সেই খেয়াল কত দূর যায়, তা-ও তিনি দেখান: তারা এসব মূর্তিকে আপন করে নেয়, এদের জন্য লড়াই করে, এদের খাতিরেই আল্লাহ ও তাঁর রাসূলের বিরোধিতা করে। সা'দী বলেন, তাদের কর্তব্য ছিল রবের দেখানো পথে চলা আর তাঁর দ্বীনের পক্ষে দাঁড়ানো। তারা ব্যাপারটাকে উল্টে দিয়েছে। মনের পছন্দ কীভাবে মানুষের উপাস্য হয়ে বসে, সে কথা আছে ২৫:৪৩ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word for a Backer",
          "bn": "যাহীর মানে যে পাশে দাঁড়ায়"
        },
        "p": [
          {
            "en": "Wa kana l-kafiru 'ala rabbihi zahira: and the disbeliever is, against his Lord, a zahir. Ibn Zayd, in at-Tabari, explains the word simply: the zahir is the 'awin, the helper. Then he recites two other verses to show it. In 28:86 the Prophet ﷺ is told not to be a zahir for the disbelievers, that is, says Ibn Zayd, a helper to them. In 33:26 the verb zaharuhum means, he says, that they helped them. The same word closes 17:88, even if mankind and jinn were to back each other.",
            "bn": "ওয়া কানাল কাফিরু আলা রাব্বিহী যাহীরা: আর কাফির তার রবের বিরুদ্ধে যাহীর। তাবারীর তাফসীরে ইবন যায়দ শব্দটা সহজ করে দেন: যাহীর মানে আওয়ীন, অর্থাৎ সাহায্যকারী। প্রমাণ হিসেবে তিনি আরও দুটি আয়াত পড়েন। ২৮:৮৬ আয়াতে নবী ﷺ-কে বলা হয়েছে কাফিরদের যাহীর না হতে, ইবন যায়দের কথায়, তাদের সাহায্যকারী না হতে। আর ৩৩:২৬ আয়াতের যাহারূহুম ক্রিয়াটির মানে তিনি করেন, তারা তাদের সাহায্য করেছিল। ১৭:৮৮ আয়াতও শেষ হয়েছে এ শব্দেই: মানুষ আর জিন একে অপরের যাহীর হলেও।"
          },
          {
            "en": "A helper of whom? Several early voices answer: Satan. Mujahid says that he backs Satan in disobedience to Allah. Al-Hasan says: an aid to Satan against his Lord, in sins. Sa'id ibn Jubayr, in Ibn Kathir, names the means as enmity and shirk. At-Tabari takes this as his own reading, a helper of Satan against his Lord who backs him in disobeying Him, and al-Baghawi and al-Muyassar gloss the verse the same way.",
            "bn": "কার সাহায্যকারী? প্রথম যুগের কয়েকজনের উত্তর: শয়তানের। মুজাহিদ বলেন, সে আল্লাহর নাফরমানিতে শয়তানের পাশে দাঁড়ায়। হাসান বলেন, গুনাহের কাজে সে তার রবের বিরুদ্ধে শয়তানের সহায়। ইবন কাসীরের উদ্ধৃতিতে সাঈদ ইবন জুবাইর জানান, সাহায্যটা হয় শত্রুতা আর শিরক দিয়ে। তাবারী নিজেও এ অর্থই নেন: রবের বিরুদ্ধে সে শয়তানের সাহায্যকারী, তাঁর নাফরমানিতে শয়তানের পৃষ্ঠপোষক। বাগাভী ও মুয়াসসারও আয়াতটির একই ব্যাখ্যা দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Satan's Side, or the Idols'",
          "bn": "শয়তানের পক্ষে, নাকি মূর্তির"
        },
        "p": [
          {
            "en": "As-Sa'di sends the help somewhere else. Falsehood, which is the idols and the rivals set up beside Allah, is an enemy to Allah, he writes. The disbeliever has helped it and backed it against its Lord, and so has become an enemy to his own Lord, coming out against Him in enmity and war. Satan is not named in this reading. The things being backed are the same ones the first half of the verse described, and as-Sa'di's wording gives even them a Lord.",
            "bn": "সা'দীর ব্যাখ্যায় সাহায্যটা যায় অন্য দিকে। তিনি লেখেন, বাতিল মানে মূর্তি আর আল্লাহর সঙ্গে দাঁড় করানো শরিকেরা, আর এই বাতিল আল্লাহর শত্রু। কাফির সেই বাতিলকে তার রবের বিরুদ্ধে সাহায্য করেছে, তার পৃষ্ঠপোষক হয়েছে। এভাবে সে নিজের রবের শত্রু হয়ে গেছে, শত্রুতা আর যুদ্ধ নিয়ে তাঁর সামনে নেমেছে। এ ব্যাখ্যায় শয়তানের নাম নেই। যাদের পক্ষ নেওয়া হচ্ছে, আয়াতের প্রথম অংশে তাদেরই কথা ছিল। আর সা'দীর বাক্যে সেই মূর্তিগুলোরও একজন রব আছেন।"
          },
          {
            "en": "Az-Zajjaj, quoted by al-Baghawi, has a sentence in which the two answers come close: the disbeliever aids Satan in disobedience to Allah, because their worship of the idols is itself aid to Satan. Ibn Kathir draws it as two sides, an aid in the path of Satan against the party of Allah, who are the ones who prevail. He brings 36:74 and 36:75, where the gods cannot help their people and the people stand as troops for the gods; the reflection on 36:74 takes up the first verse. Worship usually asks for help. Here the worshippers supply it. This article does not choose between the two answers.",
            "bn": "বাগাভীর উদ্ধৃত যাজ্জাজের এক বাক্যে দুই উত্তর কাছাকাছি চলে আসে: কাফির আল্লাহর নাফরমানিতে শয়তানকে সাহায্য করে, কারণ তাদের মূর্তিপূজাই শয়তানকে সাহায্য করা। ইবন কাসীর ছবিটা আঁকেন দুই পক্ষ দিয়ে। সে শয়তানের পথে আল্লাহর দলের বিরুদ্ধে সহায়, অথচ আল্লাহর দলই বিজয়ী। তিনি আনেন ৩৬:৭৪ ও ৩৬:৭৫ আয়াত, যেখানে উপাস্যরা তাদের লোকদের সাহায্য করতে পারে না, উল্টো লোকেরাই উপাস্যদের বাহিনী হয়ে দাঁড়িয়ে থাকে। এ দুটির প্রথমটি নিয়ে কথা আছে ৩৬:৭৪ আয়াতের আলোচনায়। মানুষ সাধারণত ইবাদত করে সাহায্য চায়। এখানে পূজারিরাই সাহায্য জোগায়। দুই উত্তরের কোনোটি এ লেখা বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Or Left Behind the Back",
          "bn": "নাকি পিঠের পেছনে ফেলে রাখা"
        },
        "p": [
          {
            "en": "A second reading takes the word from zahr, the back. At-Tabari reports that some explained it this way: the disbeliever is of little account with his Lord, from the Arabs' saying zahartu bihi, used when a man puts a thing behind his back and does not turn to it. On this view zahir stands for a passive, as if the verse had said mazhur bihi, a thing put at the back. Al-Baghawi passes on the same reading under the words it is said.",
            "bn": "দ্বিতীয় একটা ব্যাখ্যা শব্দটিকে ধরে যাহর থেকে, যার মানে পিঠ। তাবারী জানান, কেউ কেউ অর্থ করেছেন এভাবে: কাফির তার রবের কাছে তুচ্ছ। আরবরা বলত যাহারতু বিহী, যখন কেউ কোনো জিনিস পিঠের পেছনে ফেলে রাখে আর তার দিকে ফিরে তাকায় না। এ মতে যাহীর এসেছে মাযহূর বিহী অর্থে, অর্থাৎ যাকে পেছনে ফেলে রাখা হয়েছে। বাগাভীও এ ব্যাখ্যা তুলে ধরেন 'বলা হয়েছে' কথাটি দিয়ে।"
          },
          {
            "en": "Al-Qurtubi, who says this is the sense of what Abu 'Ubayda held, spells out the picture: lowly, with no worth and no weight before Him. He sets beside it 11:92, where Shu'ayb (AS) tells his people what they have cast behind their backs, and a line of al-Farazdaq asking that his need not be left there. The reflection on 11:92 opens up the idiom. In that verse people do the casting; on this reading of our verse, they are themselves what is left behind.",
            "bn": "কুরতুবীর মতে আবু উবাইদার বক্তব্যের মর্ম এটাই। ছবিটা তিনি খুলে বলেন: লাঞ্ছিত, আল্লাহর কাছে যার কোনো কদর নেই, কোনো ওজন নেই। পাশে রাখেন ১১:৯২ আয়াত, যেখানে শুআইব (আঃ) তাঁর জাতিকে বলেন, তারা কী পিঠের পেছনে ছুঁড়ে ফেলেছে। রাখেন ফারাযদাকের একটি চরণও, যেখানে কবির অনুরোধ, তাঁর প্রয়োজনটা যেন পেছনে পড়ে না থাকে। বাগধারাটির কথা ১১:৯২ আয়াতের আলোচনায় বিস্তারিত আছে। সেখানে পেছনে ছুঁড়ে ফেলে মানুষ। আমাদের আয়াতের এ ব্যাখ্যায় পেছনে পড়ে থাকে তারা নিজেরাই।"
          },
          {
            "en": "At-Tabari does not accept it, and he argues from the run of the verse. Allah has just told how these disbelievers worship others besides Him. What should follow, he says, is blame of them and of their deed, not word of how low they stand with their Lord. Nor has their arrogance towards Him been mentioned, for news of their lowliness to follow it. So he calls the first reading the sound meaning. Al-Qurtubi and al-Baghawi relay the second without arguing against it.",
            "bn": "তাবারী এ মত মানেন না। তাঁর যুক্তি আয়াতের ধারাবাহিকতা। আল্লাহ এইমাত্র জানালেন, এই কাফিররা তাঁকে ছেড়ে অন্যের ইবাদত করে। তাঁর মতে এর পরে মানায় তাদের আর তাদের কাজের নিন্দা, রবের কাছে তারা কত তুচ্ছ সেই খবর নয়। আল্লাহর সামনে তাদের অহংকারের কথাও এখানে ওঠেনি যে তার জবাবে তাদের তুচ্ছতার কথা আসবে। তাই প্রথম ব্যাখ্যাটিকেই তিনি সঠিক অর্থ বলেন। কুরতুবী ও বাগাভী দ্বিতীয়টি উল্লেখ করেন, তবে তার বিরুদ্ধে কোনো যুক্তি দেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Disbeliever Is Meant",
          "bn": "কোন কাফিরের কথা বলা হচ্ছে"
        },
        "p": [
          {
            "en": "The verse says al-kafir, the disbeliever, in the singular, and some early voices hear one person in it. At-Tabari and al-Qurtubi both relay from Ibn 'Abbas (RA) that it is Abu Jahl. Ibn Jurayj, in at-Tabari, says the same: Abu Jahl, a helper, who backed Satan against his Lord. Al-Qurtubi explains how that fits: by worshipping the idols he sought strength against those close to Allah.",
            "bn": "আয়াতে আছে আল-কাফির, একবচনে। প্রথম যুগের কেউ কেউ এতে নির্দিষ্ট একজনকে দেখেছেন। তাবারী ও কুরতুবী দুজনেই ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, সে আবু জাহল। তাবারীর তাফসীরে ইবন জুরাইজও তা-ই বলেন: আবু জাহল, সাহায্যকারী, যে তার রবের বিরুদ্ধে শয়তানের পাশে দাঁড়িয়েছিল। কথাটা কীভাবে খাটে, কুরতুবী তা বুঝিয়ে দেন: আল্লাহর প্রিয় বান্দাদের বিরুদ্ধে সে শক্তি খুঁজত মূর্তিপূজায়।"
          },
          {
            "en": "Two more names in al-Qurtubi go further back. 'Ikrima says the disbeliever here is Iblis, who backed enmity to his Lord, and Mutarrif says it is Satan. On those readings the word describes Satan's own stand, not a man's help to him. Al-Muyassar, as-Sa'di and al-Baghawi name no one, and Ibn Kathir lets the line follow from what the idolaters do, and in their words it reads as the disbeliever in general. The names are given here as reported, and none is chosen.",
            "bn": "কুরতুবীতে আরও দুটি মত আছে, যা আরও পেছনে যায়। ইকরিমা বলেন, এখানে কাফির হলো ইবলিস, যে তার রবের শত্রুতার পক্ষ নিয়েছে। মুতাররিফ বলেন, সে শয়তান। এ দুই মতে শব্দটি শয়তানের নিজের অবস্থানের কথা বলে, তাকে করা মানুষের সাহায্যের কথা নয়। মুয়াসসার, সা'দী ও বাগাভী কারও নাম নেন না। ইবন কাসীর বাক্যটিকে আনেন মুশরিকদের কাজের সূত্র ধরে। তাই তাঁদের ব্যাখ্যায় শব্দটি সাধারণভাবে কাফিরকেই বোঝায়। নামগুলো এখানে এল যেভাবে বর্ণিত হয়েছে সেভাবেই, কোনোটি বেছে নেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Against Him, Never Harming Him",
          "bn": "বিরুদ্ধে দাঁড়িয়েও তাঁর ক্ষতি নেই"
        },
        "p": [
          {
            "en": "Against his Lord could be misheard, as though the One opposed were somehow exposed. Al-Qurtubi closes that door while explaining the second reading: the disbelief of the disbelievers is a slight thing to Allah, because it does Him no harm. As-Sa'di says it of the enmity itself. The man comes out to fight his Lord, and yet he never leaves His dominion, His authority and His grasp. The whole time he stands on ground that belongs to the One he defies.",
            "bn": "রবের বিরুদ্ধে কথাটা ভুল শোনাতে পারে, যেন যাঁর বিরোধিতা হচ্ছে তাঁর কোনো ক্ষতির ভয় আছে। দ্বিতীয় ব্যাখ্যাটি বোঝাতে গিয়ে কুরতুবী সে ভুলের পথ বন্ধ করে দেন: কাফিরদের কুফরি আল্লাহর কাছে তুচ্ছ, কারণ তা তাঁর কোনো ক্ষতি করে না। সা'দী একই কথা বলেন শত্রুতাটা নিয়েই। লোকটা রবের সঙ্গে লড়তে নামে, অথচ তাঁর রাজত্ব, তাঁর কর্তৃত্ব আর তাঁর মুঠো থেকে কখনো বের হয় না। যাঁকে সে অমান্য করে, পুরোটা সময় সে দাঁড়িয়ে থাকে তাঁরই জমিনে।"
          },
          {
            "en": "Al-Qurtubi ends with a further reading, again under the words it is said, and it changes who the lord is. His lord here is the thing he worships, the idol, and the disbeliever is strong over it and has the upper hand, doing with it whatever he wants, because a lifeless thing has no power to ward off harm or bring benefit. It stands alone among the commentaries read here, but the picture is sharp: a man bows to something that is entirely in his own hands, and calls it lord.",
            "bn": "কুরতুবী শেষ করেন আরেকটি মত দিয়ে, এটিও 'বলা হয়েছে' বলে। এখানে রব কথাটির মানেই বদলে যায়। তার রব বলতে সে যার পূজা করে, সেই মূর্তি। কাফির তার উপর প্রবল, হাতটা তারই উপরে, তাকে নিয়ে যা ইচ্ছা তা-ই করে। কারণ জড় বস্তুর ক্ষতি ঠেকানোর বা উপকার করার কোনো শক্তি নেই। এখানে পড়া তাফসীরগুলোর মধ্যে আর কেউ এ মত আনেননি। তবু ছবিটা ধারালো: মানুষ মাথা নোয়ায় এমন কিছুর সামনে, যা পুরোপুরি তার নিজের হাতে, আর তাকেই ডাকে রব বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Kindness He Has Not Cut Off",
          "bn": "যে অনুগ্রহ তিনি বন্ধ করেননি"
        },
        "p": [
          {
            "en": "As-Sa'di then turns to the man himself. All this enmity, he writes, while it is He who created him, provided for him, and favoured him with blessings open and hidden. Then comes a point the other commentaries read here do not make: Allah has not cut off from him His kindness and His goodness, and he, in his ignorance, goes on with this enmity and this challenge. The verse shows us a helper against his Lord. As-Sa'di makes us look at what the Lord is doing meanwhile, and He is still giving.",
            "bn": "এরপর সা'দী মানুষটার দিকেই তাকান। তিনি লেখেন, এত শত্রুতা, অথচ আল্লাহই তাকে সৃষ্টি করেছেন, রিজিক দিয়েছেন, প্রকাশ্য আর গোপন নিয়ামতে ভরে দিয়েছেন। পরের কথাটা এখানে পড়া অন্য তাফসীরগুলোতে নেই: আল্লাহ তার উপর থেকে নিজের দয়া আর অনুগ্রহ বন্ধ করেননি। আর সে নিজের অজ্ঞতায় এই শত্রুতা আর এই মোকাবিলা চালিয়েই যাচ্ছে। আয়াত আমাদের দেখায় রবের বিরুদ্ধে দাঁড়ানো এক সাহায্যকারীকে। সা'দী চোখ ফেরান রবের দিকে, তিনি এই সময়টায় কী করছেন। তিনি তখনও দিয়ে যাচ্ছেন।"
          },
          {
            "en": "What follows is this article's reading. Set his words beside the verses just before. The night still covers this man and the morning still wakes him (25:47). Rain still reaches the land and the herds (25:49). He still has his kin by birth and by marriage (25:54). None of it was withdrawn when he gave his loyalty elsewhere. That is no sign of approval, for the same surah has told what came upon earlier peoples. It is time given to him, and the next verses say what the time is for.",
            "bn": "এর পরের কথাগুলো এ লেখার নিজের পাঠ। সা'দীর কথাটা ঠিক আগের আয়াতগুলোর পাশে রাখুন। রাত এখনও এই মানুষটাকে ঢেকে দেয়, সকাল এখনও তাকে জাগায় (২৫:৪৭)। বৃষ্টি এখনও জমিনে আর পশুপালের কাছে পৌঁছায় (২৫:৪৯)। রক্তের আর বিয়ের আত্মীয়রা এখনও তার আছে (২৫:৫৪)। সে অন্যের পক্ষ নিয়েছে বলে এর কিছুই ফিরিয়ে নেওয়া হয়নি। এটা সম্মতির চিহ্ন নয়, আগের জাতিগুলোর উপর কী নেমে এসেছিল তা এ সূরাতেই বলা আছে। এটা তাকে দেওয়া সময়। সময়টা কীসের জন্য, পরের আয়াতগুলো তা বলে।"
          },
          {
            "en": "The next pairing is this article's own reading too. Here the disbeliever stands 'ala rabbihi, against his Lord. In 25:57 the Prophet ﷺ is told to ask no wage, only that whoever wills may take ila rabbihi, to his Lord, a path. The same Lord is named, and one small word has changed. Between those verses stands 25:56: he was sent only as a bringer of good tidings and a warner. So the surah has not finished with the one it has just described. Whoever wills, it says, and it does not shut him out.",
            "bn": "এর পরের মিলটাও এ লেখার নিজের পাঠ। এ আয়াতে কাফির দাঁড়িয়ে আছে আলা রাব্বিহী, তার রবের বিরুদ্ধে। ২৫:৫৭ আয়াতে নবী ﷺ-কে বলতে বলা হয়, তিনি কোনো পারিশ্রমিক চান না, শুধু যে চায় সে পথ ধরুক ইলা রাব্বিহী, তার রবের দিকে। রব সেই একজনই, বদলেছে কেবল ছোট একটা শব্দ। মাঝখানে আছে ২৫:৫৬: তাঁকে পাঠানো হয়েছে কেবল সুসংবাদদাতা আর সতর্ককারী হিসেবে। তাই এইমাত্র যার কথা বলা হলো, তার সঙ্গে সূরার কথা ফুরায়নি। সূরা বলছে, যে চায়। তাকে বাদ দিয়ে বলছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where My Own Help Goes",
          "bn": "আমার সাহায্য যায় কার কাছে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes the idolaters it speaks of, and it licenses nothing against any living person or community. No one may take it up to call a neighbour, or a people, Satan's helpers. None of the commentaries read here attaches a hadith to this verse or tells an occasion on which it came down, so none is offered. What they do leave us is a word, helper, and the safest place to point it is at oneself.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যে মুশরিকদের কথা বলছে, তাদেরই বর্ণনা দিচ্ছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। এ আয়াত হাতে নিয়ে কোনো প্রতিবেশীকে বা কোনো জনগোষ্ঠীকে শয়তানের সাহায্যকারী বলার অধিকার কারও নেই। এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে হাদীস যুক্ত করেনি, নাযিলের কোনো উপলক্ষও বলেনি, তাই এখানেও তেমন কিছু আনা হলো না। তাঁরা যা রেখে গেছেন তা একটা শব্দ, সাহায্যকারী। শব্দটা নিজের দিকে ফেরানোই সবচেয়ে নিরাপদ।"
          },
          {
            "en": "A believer's sin is not the shirk this verse condemns. Yet al-Hasan names the help with a word that reaches everyone: al-ma'asi, acts of disobedience. So the question can be asked quietly. When I pass on a lie, whom has my voice helped? When I spend on what Allah has forbidden, which side has my money joined? I would never say that I stand with Satan. But help is given with hands and tongues, and mine were His gifts to begin with.",
            "bn": "এ আয়াত যে শিরকের নিন্দা করে, মুমিনের গুনাহ তা নয়। তবু হাসান সাহায্যটা বোঝাতে এমন এক শব্দ বলেছেন, যা সবার গায়ে লাগে: আল-মাআসী, নাফরমানির কাজ। তাই প্রশ্নটা নিচু গলায় করা যায়। আমি যখন একটা মিথ্যা ছড়াই, আমার কণ্ঠ কার কাজে লাগে? আল্লাহ যা হারাম করেছেন তাতে খরচ করলে আমার টাকা কোন পক্ষে যায়? আমি শয়তানের পাশে আছি, এমন কথা মুখে কখনো বলব না। কিন্তু সাহায্য তো করা হয় হাত আর জিহ্বা দিয়ে। আর আমার হাত, আমার জিহ্বা গোড়া থেকেই তাঁর দেওয়া।"
          },
          {
            "en": "Musa (AS) says it the other way round in 28:17. For the favour You have bestowed on me, he tells his Lord, I will never be a zahir for the wrongdoers. It is the same word as in our verse, and the favour comes first. That order can be borrowed: count the favour, then decide whom to help. O Allah, You have not cut off Your kindness from us. Keep us from spending it against You, and make us helpers of what You love.",
            "bn": "২৮:১৭ আয়াতে মূসা (আঃ) কথাটা বলেন উল্টো দিক থেকে। তিনি তাঁর রবকে বলেন, আপনি আমার উপর যে অনুগ্রহ করেছেন, তার কারণে আমি কখনো অপরাধীদের যাহীর হব না। শব্দটা আমাদের আয়াতেরই, তবে অনুগ্রহের কথা এসেছে আগে। এই ক্রমটা আমরাও নিতে পারি: আগে অনুগ্রহ গুনি, তারপর ঠিক করি কাকে সাহায্য করব। হে আল্লাহ, আপনি আমাদের উপর থেকে আপনার অনুগ্রহ বন্ধ করেননি। তা আপনার বিরুদ্ধে খরচ করা থেকে আমাদের বাঁচান, আর আপনি যা ভালোবাসেন আমাদের তার সাহায্যকারী বানান।"
          }
        ]
      }
    ]
  },
  "25:57": {
    "sections": [
      {
        "h": {
          "en": "After the Bearer and the Warner",
          "bn": "সুসংবাদদাতা ও সতর্ককারীর পরে"
        },
        "p": [
          {
            "en": "Qul ma as'alukum 'alayhi min ajr: say, I do not ask of you any wage for it. The verse follows on from 25:56, which states the Prophet's ﷺ task in five Arabic words: And We have not sent you except as a bringer of good tidings and a warner. That verse says what he was sent to do; the next gives him the words for the question that always trails a message, which is what it will cost. Just before them, 25:55 had described people who worship, besides Allah, what neither benefits nor harms them.",
            "bn": "কুল মা আসআলুকুম আলাইহি মিন আজর: বলো, এর জন্য আমি তোমাদের কাছে কোনো পারিশ্রমিক চাই না। আয়াতটি এসেছে ২৫:৫৬-এর ঠিক পরে। সেখানে আরবি পাঁচটি শব্দে নবী ﷺ-এর দায়িত্ব বলে দেওয়া হয়েছে: আমি তোমাকে পাঠিয়েছি কেবল সুসংবাদদাতা ও ভয় প্রদর্শনকারী হিসেবে। এক আয়াত জানায় তাঁকে কী কাজে পাঠানো হলো। পরের আয়াত তাঁর মুখে তুলে দেয় সেই প্রশ্নের জবাব, যা যেকোনো বার্তার পিছু পিছু আসে: এর দাম কত? তার আগে ২৫:৫৫ আয়াতে বলা হয়েছিল এমন লোকদের কথা, যারা আল্লাহকে ছেড়ে এমন কিছুর ইবাদত করে, যা তাদের উপকারও করতে পারে না, ক্ষতিও না।"
          },
          {
            "en": "What is the it, the 'alayhi, for which no wage is asked? The commentators answer in close terms. At-Tabari: for what I have brought you from my Lord. Ibn Kathir: for this conveying and this warning, 'ala hadha al-balagh wa hadha al-indhar. Al-Qurtubi: for the Qur'an and the revelation I have brought you. Al-Baghawi: for conveying the revelation. As-Sa'di: for conveying the Qur'an and guidance to them. The Muyassar: for conveying the message. Together they cover the message and the labour of carrying it; the wage refused would have been pay for that labour.",
            "bn": "আলাইহি মানে এর জন্য। কিন্তু এই এর বলতে কী বোঝানো হলো, যার জন্য কোনো পারিশ্রমিক চাওয়া হচ্ছে না? তাফসীরকারেরা কাছাকাছি জবাবই দেন। তাবারী: রবের কাছ থেকে তোমাদের জন্য যা নিয়ে এসেছি, তার জন্য। ইবন কাসীর: এই পৌঁছে দেওয়া আর এই সতর্ক করার জন্য, আলা হাযাল বালাগি ওয়া হাযাল ইনযার। কুরতুবী: তোমাদের কাছে যে কুরআন ও ওহী এনেছি, তার জন্য। বাগাভী: ওহী পৌঁছানোর জন্য। সা'দী: তাদের কাছে কুরআন ও হিদায়াত পৌঁছানোর জন্য। মুয়াসসার: রিসালাত পৌঁছানোর জন্য। সব মিলিয়ে এর মধ্যে বার্তাও আছে, বার্তা বয়ে আনার খাটুনিও আছে। যে পারিশ্রমিক তিনি নিলেন না, তা হতো সেই খাটুনির মজুরি।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Any Wage at All",
          "bn": "কোনো পারিশ্রমিকই নয়"
        },
        "p": [
          {
            "en": "The denial is worded with force. Al-Qurtubi notes that the min in min ajr is there for emphasis, li-t-ta'kid, so the sense in English is close to: not any wage at all. Ibn Kathir names what is refused with a plainer noun, ujra, a fee: no fee that I seek from your wealth. In the same breath he gives what stands where the fee would have stood: I do this only seeking the Face of Allah, ibtigha'a wajhi-llah. The refusal of payment is not left empty; a purpose fills it.",
            "bn": "অস্বীকারটা বলা হয়েছে জোর দিয়ে। কুরতুবী জানান, মিন আজর কথাটির মিন এসেছে তাকীদের জন্য, লিত-তাকীদ, অর্থাৎ জোর দিতে। ফলে মর্ম দাঁড়ায় প্রায় এমন: কোনো রকম পারিশ্রমিকই নয়। যা ফিরিয়ে দেওয়া হলো, ইবন কাসীর তার জন্য আরও সাদামাটা শব্দ বেছে নেন: উজরা, মানে মজুরি বা ফি। তাঁর ভাষায়, তোমাদের সম্পদ থেকে আমি কোনো মজুরি চাই না। একই নিঃশ্বাসে তিনি বলে দেন, মজুরির জায়গায় কী দাঁড়িয়ে আছে: আমি এ কাজ করি কেবল আল্লাহর সন্তুষ্টি চেয়ে, ইবতিগাআ ওয়াজহিল্লাহ। পারিশ্রমিক না নেওয়ার জায়গাটা তাই ফাঁকা থাকে না, একটা উদ্দেশ্য সেটা ভরে রাখে।"
          },
          {
            "en": "The Qur'an gives messengers this refusal more than once. At 38:86 the Prophet ﷺ is told to say that he asks no wage for it and is not one of the pretenders. In Surat ash-Shu'ara' Nuh (AS) says it at 26:109, and the same words return four more times from other messengers, each followed by: my wage is only from the Lord of the worlds. In 25:57 the denial is followed by something else, an exception that speaks of the hearer, not the speaker. That exception is where the commentators part ways.",
            "bn": "পারিশ্রমিক না চাওয়ার এই কথা কুরআনে রাসূলদের মুখে একাধিকবার এসেছে। ৩৮:৮৬ আয়াতে নবী ﷺ-কে বলতে বলা হয়েছে, এর জন্য তিনি কোনো পারিশ্রমিক চান না, আর তিনি ভান করা লোকদের দলেও নন। সূরা আশ-শুআরায় নূহ (আঃ) কথাটি বলেন ২৬:১০৯ আয়াতে। তারপর অন্য রাসূলদের মুখে আরও চারটি আয়াতে হুবহু একই কথা ফিরে আসে, আর প্রতিবার তার পরে থাকে: আমার পারিশ্রমিক তো কেবল জগতসমূহের রবের কাছে। ২৫:৫৭ আয়াতে অস্বীকারের পরে আসে অন্য কিছু, এক ব্যতিক্রম, যার কথা বক্তাকে নিয়ে নয়, শ্রোতাকে নিয়ে। তাফসীরকারদের পথ আলাদা হয়েছে ঠিক এই ব্যতিক্রমের জায়গায়।"
          }
        ]
      },
      {
        "h": {
          "en": "So They Could Not Say It",
          "bn": "যাতে কেউ এ কথা না বলে"
        },
        "p": [
          {
            "en": "Why say it at all? At-Tabari answers by voicing those addressed. Say to the people I sent you to: I ask you, my people, no wage for what I have brought you from my Lord, that you might then say, Muhammad only wants our wealth through what he calls us to, so we will not follow him in it and will give him nothing of our wealth. Al-Baghawi has the same sentence in a shorter form.",
            "bn": "কথাটা বলার দরকার কী ছিল? তাবারী জবাব দেন শ্রোতাদের মুখে কথা বসিয়ে। যাদের কাছে তোমাকে পাঠিয়েছি, তাদের বলো: হে আমার কওম, রবের কাছ থেকে যা এনেছি, তার জন্য আমি তোমাদের কাছে কোনো পারিশ্রমিক চাই না। চাইলে তোমরা বলতে, মুহাম্মাদ যে দিকে ডাকছে, তার আড়ালে আসলে আমাদের সম্পদই চায়। কাজেই এতে আমরা তার অনুসরণ করব না, নিজেদের সম্পদ থেকে তাকে কিছুই দেব না। বাগাভীতেও একই কথা আছে, আরও সংক্ষেপে।"
          },
          {
            "en": "As-Sa'di frames it as a cost the hearers would have carried. The Prophet ﷺ asks them no wage for conveying the Qur'an and guidance, he says, such that it would hold them back from following him and they would have to shoulder a charge, al-gharama. The three readings agree: the refusal removes a reason for turning away before anyone can use it. A message that comes with a bill invites the question of whom it serves. A message that asks for nothing leaves the hearer only the message itself to weigh.",
            "bn": "সা'দী বিষয়টা দেখেন শ্রোতাদের ঘাড়ে চাপা খরচের দিক থেকে। তাঁর ভাষায়, কুরআন আর হিদায়াত পৌঁছানোর জন্য নবী ﷺ তাদের কাছে কোনো পারিশ্রমিক চান না। চাইলে তা তাদের অনুসরণের পথে বাধা হতো, আর তাদের মাথায় চাপত এক দায়, আল-গারামা। তিনজনের ব্যাখ্যাই এক জায়গায় মেলে: মুখ ফিরিয়ে নেওয়ার একটা অজুহাত কেউ তোলার আগেই সরিয়ে দেওয়া হলো। যে বার্তার সঙ্গে খরচের ফর্দ আসে, তা দেখে প্রশ্ন জাগে, এতে লাভ কার। যে বার্তা কিছুই চায় না, তার বেলায় শ্রোতার সামনে যাচাই করার মতো থাকে কেবল বার্তাটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "An Exception Cut Off",
          "bn": "বিচ্ছিন্ন ব্যতিক্রম"
        },
        "p": [
          {
            "en": "Illa man sha'a an yattakhidha ila rabbihi sabila: except whoever wills to take a path to his Lord. An exception after a refusal of wages makes the reader stop. Is the path a payment after all? Al-Qurtubi and al-Baghawi both answer that the exception is munqati', cut off from what precedes it: what follows illa is not a kind of wage, and illa does the work of lakin, but. Al-Qurtubi's paraphrase runs: but whoever wills to take a path to his Lord by spending of his wealth in the way of Allah, let him spend, fa-l-yunfiq.",
            "bn": "ইল্লা মান শাআ আন ইয়াত্তাখিযা ইলা রব্বিহী সাবীলা: তবে সে ছাড়া, যে তার রবের দিকে পথ ধরতে চায়। পারিশ্রমিক অস্বীকারের পরপরই ব্যতিক্রম দেখে পাঠক থমকে যান। তাহলে কি পথটাই শেষমেশ পারিশ্রমিক? কুরতুবী ও বাগাভী দুজনেই বলেন, এ ব্যতিক্রম মুনকাতি', অর্থাৎ আগের কথার সঙ্গে জোড়া নয়। ইল্লার পরে যা আসছে, তা কোনো রকম পারিশ্রমিক নয়। ইল্লা এখানে কাজ করছে লাকিন, মানে কিন্তু, শব্দের মতো। কুরতুবীর ব্যাখ্যা: কিন্তু যে আল্লাহর পথে নিজের সম্পদ খরচ করে রবের দিকে পথ ধরতে চায়, সে খরচ করুক, ফালইউনফিক।"
          },
          {
            "en": "Al-Baghawi ends his paraphrase with fa'ala dhalika, let him do so, and then gives the sense in a sentence: I do not ask you for a wage for myself, but I do not stop anyone spending wealth in seeking Allah's pleasure and in taking the path to His Paradise. At-Tabari uses no grammatical term, yet his paraphrase opens with the same word, lakin: but whoever of you wills takes to his Lord a path. On this reading nothing in the exception goes to the Prophet ﷺ. Whatever is spent goes in Allah's way.",
            "bn": "বাগাভী তাঁর ব্যাখ্যা শেষ করেন ফাআলা যালিক বলে, অর্থাৎ সে তা করুক। তারপর এক বাক্যে মর্মটা খুলে বলেন: নিজের জন্য আমি তোমাদের কাছে কোনো পারিশ্রমিক চাই না, তবে আল্লাহর সন্তুষ্টির খোঁজে সম্পদ খরচ করতে আর তাঁর জান্নাতের দিকে পথ ধরতে কাউকে বাধাও দিই না। তাবারী ব্যাকরণের কোনো পরিভাষা ব্যবহার করেন না। তবু তাঁর ব্যাখ্যা শুরু হয় সেই একই শব্দে, লাকিন: কিন্তু তোমাদের মধ্যে যে চায়, সে তার রবের দিকে পথ ধরে। এ পাঠে ব্যতিক্রমের কিছুই নবী ﷺ-এর কাছে যায় না। যা খরচ হয়, তা যায় আল্লাহর পথে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wage of Another Kind",
          "bn": "অন্য রকম এক পারিশ্রমিক"
        },
        "p": [
          {
            "en": "Al-Qurtubi does not stop at one reading. The exception may also be muttasil, he says, joined to what precedes, if a word is understood before man: illa ajra man sha'a, except the wage of one who wills to take a path to his Lord by following my religion, so that he attains the honour of this world and the next. On this reading a wage is named after all, but it belongs to the one who follows, and the honour it brings is his. Al-Qurtubi gives the cut-off reading first and the joined one as permissible, yajuzu; al-Baghawi names only the cut-off reading.",
            "bn": "কুরতুবী এক পাঠে থেমে থাকেন না। তিনি বলেন, ব্যতিক্রমটি মুত্তাসিলও হতে পারে, অর্থাৎ আগের কথার সঙ্গে জোড়া। তার জন্য মান শব্দের আগে একটি শব্দ উহ্য ধরে নিতে হয়: ইল্লা আজরা মান শাআ। মানে, আমি কোনো পারিশ্রমিক চাই না, তবে তার পারিশ্রমিক ছাড়া, যে আমার দ্বীন অনুসরণ করে রবের দিকে পথ ধরতে চায়, যাতে সে দুনিয়া ও আখিরাতের সম্মান লাভ করে। এ পাঠে শেষমেশ একটা পারিশ্রমিকের কথা আসে ঠিকই, কিন্তু তা অনুসারীর নিজের, আর সম্মানটাও তারই। কুরতুবী বিচ্ছিন্ন পাঠটি আগে আনেন, জোড়া পাঠটিকে বলেন জায়েয, ইয়াজুযু। বাগাভী কেবল বিচ্ছিন্ন পাঠের কথাই বলেন।"
          },
          {
            "en": "Ma'arif al-Qur'an comes to a similar place without the grammar. The Prophet ﷺ, it says, seeks no reward from them for his efforts; his reward is only that they turn towards Allah, and plainly the one who moves to the righteous path is the one who gains. Set beside al-Qurtubi's joined reading, the two meet: the only wage in view is bound up with the hearer's own turning. That pairing is this article's; neither author refers to the other. The two grammatical readings stay side by side, as al-Qurtubi leaves them.",
            "bn": "মাআরিফুল কুরআন ব্যাকরণে না গিয়েই কাছাকাছি জায়গায় পৌঁছায়। সেখানে বলা হয়েছে, নবী ﷺ তাঁর মেহনতের জন্য তাদের কাছে কোনো প্রতিদান চান না। তাঁর প্রতিদান কেবল এটুকু যে তারা আল্লাহর দিকে ফিরবে। আর এ তো স্পষ্ট, যে সঠিক পথে আসে, লাভ তারই। কুরতুবীর জোড়া পাঠের পাশে রাখলে দুটো একই বিন্দুতে মেলে: যে পারিশ্রমিকের কথা আসে, তা জড়িয়ে আছে শ্রোতার নিজের ফিরে আসার সঙ্গে। এই মিলিয়ে দেখা এ লেখার নিজের, দুই লেখকের কেউ অন্যজনের উল্লেখ করেননি। ব্যাকরণের দুটি পাঠ পাশাপাশিই থাকে, কুরতুবী যেমন রেখে গেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Spending, or a Method Followed",
          "bn": "খরচের পথ, না অনুসরণের পথ"
        },
        "p": [
          {
            "en": "What is the path made of? Most of the commentators fetched here fill it with spending. At-Tabari: a road, by his spending of his wealth in His way and in what brings him near to Him, from charity and spending in the striving against His enemy, and other paths of good, subul al-khayr. As-Sa'di: whoever wills to spend something in the pleasure of his Lord and in His way. The Muyassar holds two things in one line: whoever wants to be guided and walk the path of truth to his Lord, and to spend in His pleasure.",
            "bn": "পথটা কী দিয়ে গড়া? এখানে আনা তাফসীরগুলোর বেশির ভাগ একে খরচ দিয়ে ভরে দেয়। তাবারী: একটা রাস্তা, যা সে ধরে আল্লাহর পথে নিজের সম্পদ খরচ করে, আর যা তাকে আল্লাহর নৈকট্যে নিয়ে যায় তাতে খরচ করে, যেমন সাদাকা, তাঁর শত্রুর বিরুদ্ধে জিহাদে খরচ, আর কল্যাণের আরও নানা পথ, সুবুলুল খাইর। সা'দী: যে তার রবের সন্তুষ্টিতে ও তাঁর পথে কিছু খরচ করতে চায়। মুয়াসসার এক বাক্যে দুটি জিনিস ধরে রাখে: যে হিদায়াত পেতে চায়, রবের দিকে সত্যের পথে চলতে চায়, আর তাঁর সন্তুষ্টিতে খরচ করতে চায়।"
          },
          {
            "en": "Ibn Kathir reads the path without any mention of money. It is tariq, maslak and manhaj, a road, a course and a method, in which a person follows what I have brought, yaqtadi fiha bima ji'tu bih. Al-Qurtubi's joined reading points the same way: the path is following my religion. So the sources fetched for this verse give two answers, the path as spending in Allah's way and the path as following the message, with the Muyassar joining them. None argues against the other; each states his reading and moves on.",
            "bn": "ইবন কাসীর পথের ব্যাখ্যায় সম্পদের কথা তোলেনই না। তাঁর কাছে এ হলো তরীক, মাসলাক আর মানহাজ: রাস্তা, চলার ধারা আর পদ্ধতি, যেখানে মানুষ আমার আনা বিষয়ের অনুসরণ করে, ইয়াকতাদী ফীহা বিমা জি'তু বিহী। কুরতুবীর জোড়া পাঠও একই দিকে ইঙ্গিত করে: পথ মানে আমার দ্বীনের অনুসরণ। ফলে এ আয়াতের তাফসীরগুলো দুটি জবাব দেয়। এক, পথ মানে আল্লাহর পথে খরচ। দুই, পথ মানে বার্তার অনুসরণ। মুয়াসসার দুটোকে এক করে। কেউ অন্যের বিরুদ্ধে যুক্তি দেন না, প্রত্যেকে নিজের পাঠ বলে এগিয়ে যান।"
          }
        ]
      },
      {
        "h": {
          "en": "Left to the One Who Wills",
          "bn": "যে চায়, সিদ্ধান্ত তার"
        },
        "p": [
          {
            "en": "The exception turns on man sha'a, whoever wills, and as-Sa'di draws out what that leaves to the hearer. Even though I encourage you to it, the Prophet ﷺ is made to say in his gloss, I do not compel you to it, and it is not a wage to me from you either; it returns only to your own good and to your walking the road that leads to your Lord. The Muyassar says nearly the same: I do not compel you to it; it is only good for yourselves. Both name who gains, and it is not the caller.",
            "bn": "ব্যতিক্রমটি ঘুরছে মান শাআ, যে চায়, কথাটিকে ঘিরে। সা'দী দেখান, এতে শ্রোতার হাতে কী ছেড়ে দেওয়া হলো। তাঁর ব্যাখ্যায় নবী ﷺ-এর মুখে কথাটা এমন: এতে আমি তোমাদের উৎসাহ দিলেও জোর করি না। এটা তোমাদের কাছে আমার পারিশ্রমিকও নয়। এর লাভ ফিরে আসে তোমাদেরই কাছে, আর তোমাদের রবের কাছে পৌঁছে দেওয়া পথে তোমাদের চলায়। মুয়াসসারও প্রায় একই কথা বলে: আমি তোমাদের এতে বাধ্য করি না, এ কেবল তোমাদের নিজেদেরই কল্যাণ। দুজনেই জানিয়ে দেন লাভটা কার, আর তা দাওয়াতদাতার নয়।"
          },
          {
            "en": "Read as as-Sa'di and the Muyassar read it, the sentence makes two refusals. He asks nothing from them, and he forces nothing on them. What looks at first like a condition attached to the offer turns out to be the hearer's own freedom and the hearer's own profit. The verb is yattakhidh, to take up or adopt, so the path has to be taken by whoever walks it. Ibn Kathir's cross-reference, 81:28, likewise hangs the straight course on a will. The path is laid out; the walking belongs to the hearer.",
            "bn": "সা'দী ও মুয়াসসারের পাঠে বাক্যটিতে দুটি না আছে। তিনি তাদের কাছে কিছু চান না, আর তাদের উপর কিছু চাপিয়েও দেন না। প্রথমে যা প্রস্তাবের সঙ্গে জুড়ে দেওয়া শর্তের মতো দেখায়, তা আসলে শ্রোতার নিজের স্বাধীনতা আর নিজেরই লাভ। ক্রিয়াটি ইয়াত্তাখিয, মানে গ্রহণ করা বা বেছে নেওয়া। পথটা তাই যে হাঁটবে, তাকেই ধরতে হয়। ইবন কাসীর যে ৮১:২৮ আয়াতের উল্লেখ করেন, সেখানেও সরল পথে চলা বাঁধা আছে ইচ্ছার সঙ্গে। পথ বিছিয়ে দেওয়া হয়েছে, হাঁটার কাজটা শ্রোতার।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Meal, His Reward",
          "bn": "ওদের আহার, তাঁর প্রতিদান"
        },
        "p": [
          {
            "en": "Ma'arif, in a passage it closes with a reference to Tafsir Mazhari, gives a picture of what such a reward looks like. The Prophet ﷺ strove out of love for the people and counted their gain as his own. It is like an old father who tells his children to eat and drink and be merry, and declares that their eating and drinking is his reward. Ma'arif offers a second way too: the people's right conduct may count as his reward because he is also rewarded when they take up the right path.",
            "bn": "মাআরিফুল কুরআন এমন প্রতিদানের একটা ছবি আঁকে, আর অনুচ্ছেদটি শেষ করে তাফসীরে মাযহারীর বরাত দিয়ে। নবী ﷺ মেহনত করতেন মানুষের প্রতি ভালোবাসা থেকে, তাদের লাভকেই নিজের লাভ বলে ধরতেন। যেমন বুড়ো বাবা সন্তানদের বলেন, খাও, পান করো, আনন্দ করো, আর জানিয়ে দেন, তোমাদের এই খাওয়াদাওয়াই আমার পুরস্কার। মাআরিফ আরেকটি ব্যাখ্যাও দেয়: মানুষের সঠিক আচরণকে তাঁর প্রতিদান ধরা যায়, কারণ তারা সঠিক পথে এলে তিনিও প্রতিদান পান।"
          },
          {
            "en": "Ma'arif adds that some authentic traditions reward the one who brings others to the right path along with those who follow, but it names none. Muslim records a narration of that sense in his Sahih (2674) from Abu Hurayra (RA): the one who calls to guidance is given a reward like that of everyone who follows him, and their own reward is not made any smaller. The full wording, with its second half on the one who calls to error, is in the reflection on 16:88.",
            "bn": "মাআরিফ আরও বলে, কিছু সহীহ বর্ণনায় আছে, যে অন্যদের সঠিক পথে আনে, অনুসারীদের সঙ্গে সেও প্রতিদান পায়। তবে কোন বর্ণনা, তা বলা হয়নি। এ অর্থের একটি হাদীস মুসলিম তাঁর সহীহ গ্রন্থে (২৬৭৪) আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেছেন: যে হিদায়াতের দিকে ডাকে, সে তার প্রত্যেক অনুসারীর মতো প্রতিদান পায়, আর তাতে তাদের নিজেদের প্রতিদান ছোট হয় না। হাদীসটির দ্বিতীয় অংশ ভুল পথে ডাকা মানুষকে নিয়ে। পুরো ভাষ্য আছে ১৬:৮৮ আয়াতের আলোচনায়।"
          },
          {
            "en": "No commentator fetched for this verse attaches a hadith to it, and none gives an occasion of revelation, so the narration is general and stands here for Ma'arif's point only. The caller who asks the people for nothing is not left without reward; his reward runs alongside theirs and takes nothing from it. The hadith also has a warning half that the verse does not state: whoever calls to error carries a burden of sin like that of those who follow.",
            "bn": "এ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে কোনো হাদীস যুক্ত করেনি, শানে নুযূলও বলেনি। তাই হাদীসটি সাধারণ, এখানে এসেছে কেবল মাআরিফের কথাটির জন্য। যে দাওয়াতদাতা মানুষের কাছে কিছুই চান না, তিনি প্রতিদানহীন থাকেন না। তাঁর প্রতিদান চলে তাদের প্রতিদানের পাশাপাশি, আর তাদের ভাগ থেকে কিছুই কাটে না। হাদীসটিতে সতর্কবাণীর একটা অংশও আছে, যা আয়াতে নেই: যে গোমরাহির দিকে ডাকে, তার ঘাড়েও চাপে অনুসারীদের সমান গুনাহের বোঝা।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking Nothing, Opening a Road",
          "bn": "কিছু না চেয়ে পথ খুলে দেওয়া"
        },
        "p": [
          {
            "en": "What follows is this article's reading. The verse's two halves ask two things of anyone who passes on something good. First, settle the money question before it is raised, so that the hearer has only the message to weigh. Second, leave the choice where the verse leaves it, with whoever wills. A caller who keeps pressing until another person's yes becomes a trophy has quietly put a wage back into a sentence that refused any.",
            "bn": "এখান থেকে যা বলা হচ্ছে, তা এ লেখার নিজের পাঠ। ভালো কথা পৌঁছে দেয় এমন যেকোনো মানুষের কাছে আয়াতের দুই অংশ দুটি জিনিস চায়। প্রথমত, টাকার প্রশ্ন ওঠার আগেই তার মীমাংসা করে ফেলা, যাতে শ্রোতার সামনে যাচাই করার মতো কেবল বার্তাটাই থাকে। দ্বিতীয়ত, সিদ্ধান্তটা সেখানেই ছেড়ে দেওয়া, আয়াত যেখানে ছেড়েছে: যে চায়, তার হাতে। অন্যের সম্মতি নিজের জয়ের স্মারক না হওয়া পর্যন্ত যে দাওয়াতদাতা চাপ দিতেই থাকেন, তিনি পারিশ্রমিক ফিরিয়ে দেওয়া বাক্যটিতে চুপিচুপি আবার পারিশ্রমিক ঢুকিয়ে দিলেন।"
          },
          {
            "en": "One more thing is owed plainly. The verse answers a suspicion that at-Tabari and al-Baghawi place in the mouths of those it first addressed. It describes what it describes and licenses nothing against any living person or community. Its demand runs the other way: on the one who calls, to ask nothing for it; on the one who hears, to weigh the call without hiding behind a purse. The next verse, 25:58, turns the Prophet ﷺ to rely on the Living who does not die. The path of 25:57 stays open, and no one is charged for it.",
            "bn": "আরও একটা কথা সোজাসুজি বলা দরকার। তাবারী ও বাগাভী আয়াতের প্রথম শ্রোতাদের মুখে যে সন্দেহ তুলে দেন, আয়াতটি তারই জবাব। আয়াত যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। এর দাবি বরং উল্টো দিকে: যে ডাকে, সে এর জন্য কিছু চাইবে না। যে শোনে, সে টাকার থলির আড়ালে না লুকিয়ে ডাকটা যাচাই করবে। পরের আয়াত, ২৫:৫৮, নবী ﷺ-কে ভরসা রাখতে বলে সেই চিরঞ্জীবের উপর, যিনি মরবেন না। ২৫:৫৭-এর পথ খোলাই থাকে, আর তার জন্য কারও কাছে কোনো মাশুল চাওয়া হয় না।"
          }
        ]
      }
    ]
  },
  "25:58": {
    "sections": [
      {
        "h": {
          "en": "Three Verses That Draw Limits",
          "bn": "সীমা টেনে দেওয়া তিন আয়াত"
        },
        "p": [
          {
            "en": "Wa tawakkal 'ala-l-hayyi-lladhi la yamut: and rely upon the Ever-Living who does not die. The command closes a short run of verses that draw limits. 25:55 describes people who worship, instead of Allah, what neither benefits nor harms them. 25:56 tells the Prophet ﷺ that he was sent only as a bearer of good tidings and a warner, and 25:57 has him say that he asks no wage for it, only that whoever wills may take a path to his Lord. As-Sa'di links the next step in a single clause: then He commanded him to rely on Him and to seek His help.",
            "bn": "ওয়া তাওয়াক্কাল 'আলাল হাইয়্যিল্লাযী লা ইয়ামূত: আর ভরসা করুন সেই চিরঞ্জীবের উপর, যিনি মরবেন না। এর ঠিক আগের কয়েকটি আয়াত একের পর এক সীমা টেনে দিয়েছে। ২৫:৫৫ আয়াত বলেছে, কিছু মানুষ আল্লাহকে ছেড়ে এমন কিছুর ইবাদত করে যা তাদের উপকারও করতে পারে না, ক্ষতিও না। ২৫:৫৬ আয়াতে নবী ﷺ-কে জানানো হয়েছে, তাঁকে পাঠানো হয়েছে কেবল সুসংবাদদাতা ও সতর্ককারী হিসেবে। ২৫:৫৭ আয়াতে তিনি বলেন, এর জন্য তিনি কোনো পারিশ্রমিক চান না, চান শুধু এটুকু যে যার ইচ্ছা সে তার রবের দিকে পথ ধরুক। সা'দী পরের ধাপটা জুড়ে দেন এক বাক্যে: তারপর আল্লাহ তাঁকে আদেশ দিলেন তাঁরই উপর ভরসা করতে আর তাঁরই সাহায্য চাইতে।"
          },
          {
            "en": "Ibn Kathir reads the command as addressed to the Messenger and as covering every part of his life: fi umurika kulliha, in all your affairs. The sequence gives that command its weight. A messenger who cannot compel anyone, and who is paid by nobody, is told where his weight should rest. The verse then sets three clauses in a row: rely, glorify with His praise, and know that He is enough fully aware of His servants' sins. The sections below take them in that order, with what each commentator fetched for this verse says about them.",
            "bn": "ইবন কাসীর আদেশটিকে পড়েন রাসূল ﷺ-এর প্রতি সম্বোধন হিসেবে, আর তা তাঁর জীবনের সবটা জুড়ে: ফী উমূরিকা কুল্লিহা, আপনার সব কাজে। আগের আয়াতগুলোর ধারাবাহিকতাই আদেশটিকে ভারী করে তোলে। যিনি কাউকে জোর করে ঈমান আনাতে পারেন না, যাঁকে কেউ পারিশ্রমিকও দেয় না, তাঁকেই বলে দেওয়া হলো কোথায় ভর রাখতে হবে। এরপর আয়াতে পরপর তিনটি অংশ: ভরসা করুন, তাঁর প্রশংসাসহ তাসবীহ পড়ুন, আর জেনে রাখুন বান্দাদের গুনাহের খবর রাখতে তিনিই যথেষ্ট। নিচের অংশগুলো এই ক্রমেই এগোবে, এ আয়াতের জন্য সংগ্রহ করা প্রতিটি তাফসীর কী বলে তা সঙ্গে নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Life That Knows No Death",
          "bn": "যে জীবনের সঙ্গে মৃত্যু নেই"
        },
        "p": [
          {
            "en": "The commentators explain al-hayy in close terms. At-Tabari paraphrases: rely, O Muhammad, on Him who has lasting life with which there is no death, al-hayat ad-da'ima allati la mawta ma'aha. As-Sa'di says: He who has complete, absolute life, al-hayat al-kamila al-mutlaqa. The Muyassar says: He who has all the meanings of perfect life, as befits His majesty, who does not die. The glosses are near each other, and each puts its stress on that life being complete and lasting, not merely present for now.",
            "bn": "আল-হাইয়্য শব্দের ব্যাখ্যায় তাফসীরকারেরা কাছাকাছি কথা বলেন। তাবারীর ভাষায়: হে মুহাম্মাদ, ভরসা করুন তাঁর উপর, যাঁর জীবন চিরস্থায়ী, যার সঙ্গে কোনো মৃত্যু নেই: আল-হায়াতুদ দাইমা আল্লাতী লা মাওতা মা'আহা। সা'দী বলেন, তিনি সেই সত্তা যাঁর জীবন পূর্ণ ও নিরঙ্কুশ: আল-হায়াতুল কামিলা আল-মুতলাকা। মুয়াসসার বলে, তিনি পূর্ণ জীবনের সব অর্থের অধিকারী, যেমনটি তাঁর মহিমার উপযুক্ত, আর তিনি মরেন না। তিনটি ব্যাখ্যা প্রায় এক জায়গায় দাঁড়ায়। প্রত্যেকটির জোর এই কথায় যে তাঁর জীবন পূর্ণ ও স্থায়ী, শুধু এই মুহূর্তে বিদ্যমান নয়।"
          },
          {
            "en": "Ibn Kathir widens the frame. In all your affairs, he says, rely on Allah, the Living who never dies, la yamutu abadan, and he joins the verse to 57:3: He is the First and the Last, the Outward and the Inward, and He knows all things. He goes on with a string of descriptions: the Everlasting, the Abiding, the Eternal without beginning or end, al-Hayy al-Qayyum, Lord of everything and its Sovereign. Those are his words, set down as he gives them; this article reports them and adds no description of its own.",
            "bn": "ইবন কাসীর পরিসরটা আরও বড় করেন। তিনি বলেন, আপনার সব কাজে আল্লাহর উপর ভরসাকারী হোন, যিনি চিরঞ্জীব, কখনো মরবেন না: লা ইয়ামূতু আবাদা। এরপর আয়াতটিকে তিনি জুড়ে দেন ৫৭:৩ আয়াতের সঙ্গে: তিনিই প্রথম ও শেষ, প্রকাশ্য ও গোপন, আর তিনি সব বিষয়ে জ্ঞানী। তারপর তিনি একের পর এক গুণ উল্লেখ করেন: চিরস্থায়ী, চিরবিদ্যমান, আদি-অন্তহীন, আল-হাইয়্যুল কাইয়্যূম, সবকিছুর রব ও মালিক। কথাগুলো তাঁর নিজের, যেভাবে তিনি দিয়েছেন সেভাবেই রাখা হলো। এ লেখা নিজের পক্ষ থেকে কোনো গুণ যোগ করছে না।"
          },
          {
            "en": "None of the fetched commentators says, in so many words, that reliance on something mortal ends when that thing ends. The verse's setting points that way all the same. Three verses earlier, 25:55 described objects of worship that neither benefit nor harm. Here He who is to be relied upon is marked by a single negative clause, la yamut. Read in sequence, the passage sets what cannot help beside Him whose life does not end. The arrangement belongs to the verses; drawing the contrast out is this article's reading, not a commentator's.",
            "bn": "সংগ্রহ করা কোনো তাফসীর সরাসরি বলে না যে নশ্বর কিছুর উপর ভরসা সেই জিনিস ফুরোলে নিজেও ফুরিয়ে যায়। তবু আয়াতের অবস্থান সেদিকেই ইঙ্গিত করে। তিনটি আয়াত আগে ২৫:৫৫ এমন উপাস্যের কথা বলেছে, যারা উপকারও করে না, ক্ষতিও না। আর এখানে যাঁর উপর ভরসা করতে বলা হচ্ছে, তাঁর পরিচয় দেওয়া হয়েছে একটিমাত্র নেতিবাচক কথায়: লা ইয়ামূত, তিনি মরেন না। পরপর পড়লে দেখা যায়, যে কিছুই করতে পারে না তার পাশে রাখা হয়েছে তাঁকে, যাঁর জীবনের শেষ নেই। এই বিন্যাস আয়াতগুলোর নিজের। তবে তুলনাটা টেনে বের করা এ লেখার পাঠ, কোনো তাফসীরকারের নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Store, Refuge and a Report",
          "bn": "সঞ্চয়, আশ্রয় ও একটি বর্ণনা"
        },
        "p": [
          {
            "en": "Ibn Kathir then says what this reliance should look like for the Prophet ﷺ. Make Him your store and your refuge, ij'alhu dhukhraka wa malja'aka; it is He who is relied upon, and people run to Him in alarm, for He suffices you, helps you, supports you and grants you victory. He sets it beside 5:67, where the Messenger is told to convey what was sent down to him from his Lord, with the promise: and Allah will protect you from the people. The pairing ties reliance to the work of conveying the message.",
            "bn": "এরপর ইবন কাসীর বলেন, নবী ﷺ-এর বেলায় এ ভরসার চেহারা কেমন হবে। তাঁকেই আপনার সঞ্চয় আর আশ্রয় বানিয়ে নিন: ইজ'আলহু যুখরাকা ওয়া মালজাআকা। তিনিই সেই সত্তা, যাঁর উপর ভরসা করা হয়, বিপদে ভয় পেলে মানুষ যাঁর দিকে ছুটে যায়। কারণ তিনিই আপনার জন্য যথেষ্ট, তিনিই সাহায্যকারী, সমর্থনদাতা, বিজয়দাতা। কথাটির পাশে তিনি রাখেন ৫:৬৭ আয়াত, যেখানে রাসূলকে বলা হয়েছে রবের কাছ থেকে নাযিল হওয়া বাণী পৌঁছে দিতে, সঙ্গে এই প্রতিশ্রুতি: আর আল্লাহ আপনাকে মানুষের হাত থেকে রক্ষা করবেন। এ জোড়া ভরসাকে বেঁধে দেয় দাওয়াত পৌঁছানোর কাজের সঙ্গে।"
          },
          {
            "en": "Ibn Kathir next cites, through Ibn Abi Hatim, a report ending with Shahr ibn Hawshab, about Salman (RA) meeting the Messenger of Allah ﷺ in Madinah. Its topic is to whom prostration belongs. Ibn Kathir himself calls it mursal: its chain stops short of a Companion. This article could not confirm it in a hadith collection either. So it is only named here, its wording is left out, and nothing is built on it. The verse needs no such support, for it already names the One to rely on: the Living who does not die.",
            "bn": "এরপর ইবন কাসীর ইবন আবী হাতিমের সূত্রে একটি বর্ণনা আনেন, যার শেষ বর্ণনাকারী শাহর ইবন হাওশাব। বর্ণনাটি মদীনায় রাসূলুল্লাহ ﷺ-এর সঙ্গে সালমান (রাঃ)-এর এক সাক্ষাৎ নিয়ে, আর তার বিষয় সিজদা কার প্রাপ্য। ইবন কাসীর নিজেই একে মুরসাল বলেন: এর সনদ সাহাবী পর্যন্ত পৌঁছায়নি। কোনো হাদীসগ্রন্থেও এ লেখা বর্ণনাটি মিলিয়ে দেখতে পারেনি। তাই এখানে শুধু এর নাম রইল। ভাষা আনা হলো না, আর এর উপর কিছু দাঁড় করানোও হলো না। আয়াতের এমন সমর্থনের দরকারও নেই। কার উপর ভরসা করতে হবে, তা সে নিজেই বলে দিয়েছে: সেই চিরঞ্জীব, যিনি মরেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Heart Leans On",
          "bn": "হৃদয় যাঁর উপর ভর দেয়"
        },
        "p": [
          {
            "en": "At-Tabari spells out what the command asks of the Prophet ﷺ in four verbs: trust Him in the matter of your Lord, hand it over to Him, submit to Him, and be patient with whatever befalls you in it. Fa-thiq bihi fi amri rabbika wa fawwid ilayhi wa-staslim lahu wa-sbir 'ala ma nabaka fihi. In his reading the reliance is tied to amr rabbik, the mission itself, and it includes patience with what that mission costs whoever carries it.",
            "bn": "আদেশটি নবী ﷺ-এর কাছে কী চায়, তাবারী তা খুলে বলেন চারটি ক্রিয়ায়: আপনার রবের কাজে তাঁর উপর আস্থা রাখুন, বিষয়টা তাঁর হাতে সঁপে দিন, তাঁর কাছে আত্মসমর্পণ করুন, আর এ পথে যা কিছু আপনার উপর আসে তাতে সবর করুন। ফাসিক বিহি ফী আমরি রাব্বিকা ওয়া ফাওউইদ ইলাইহি ওয়াসতাসলিম লাহু ওয়াসবির 'আলা মা নাবাকা ফীহি। তাঁর পাঠে এ ভরসা বাঁধা আছে আমরু রাব্বিকের সঙ্গে, অর্থাৎ রিসালাতের দায়িত্বের সঙ্গেই। আর সেই দায়িত্ব বহন করতে গিয়ে যে কষ্ট আসে, তার উপর সবরও এর অংশ।"
          },
          {
            "en": "Al-Qurtubi gives a definition. Tawakkul, he says, is the heart's dependence on Allah in all matters, and the means, al-asbab, are intermediaries that one is commanded to take without depending on them. He adds that the meaning was explained earlier, in his commentary on Al 'Imran and in this surah. On his account, reliance does not cancel the means; the person still acts and still uses what is at hand. What changes is where the heart rests while doing so.",
            "bn": "কুরতুবী একটি সংজ্ঞা দেন। তাঁর ভাষায় তাওয়াক্কুল হলো সব বিষয়ে আল্লাহর উপর হৃদয়ের নির্ভরতা। আর উপায়-উপকরণ, অর্থাৎ আসবাব, হলো মাধ্যম। সেগুলো গ্রহণ করার আদেশ আছে, কিন্তু সেগুলোর উপর নির্ভর করার নয়। তিনি জানিয়ে দেন, এর অর্থ আগেই আলোচিত হয়েছে, সূরা আলে ইমরানের তাফসীরে এবং এই সূরাতেও। তাঁর ব্যাখ্যায় ভরসা উপকরণকে বাতিল করে না। মানুষ কাজ করবে, হাতের কাছে যা আছে তা কাজে লাগাবে। বদলায় শুধু এটুকু যে কাজ করার সময় হৃদয়টা কার উপর ভর দিয়ে আছে।"
          },
          {
            "en": "As-Sa'di names the range of the command: worship Him and rely on Him in the matters that concern you and in the matters that concern creation, al-umur al-muta'alliqa bika wa-l-muta'alliqa bi-l-khalq. For a messenger the second half is the people he calls, whose response is not in his hands. Ibn Kathir's fi umurika kulliha reaches the same breadth in fewer words. Between them the two leave no corner of a life outside the command, whether a person's own affairs or his dealings with others.",
            "bn": "সা'দী আদেশটির পরিধি বলে দেন: তাঁর ইবাদত করুন আর তাঁর উপর ভরসা করুন, যেসব বিষয় আপনার নিজের সঙ্গে জড়িত তাতে, আর যেসব বিষয় সৃষ্টির সঙ্গে জড়িত তাতেও। একজন রাসূলের বেলায় দ্বিতীয় অংশটি হলো সেই মানুষেরা, যাদের তিনি ডাকছেন, অথচ তাদের সাড়া দেওয়া না দেওয়া তাঁর হাতে নেই। ইবন কাসীরের ফী উমূরিকা কুল্লিহা কথাটি অল্প কথায় একই বিস্তার ধরে রাখে। দুজনের কথা মিলিয়ে দেখলে জীবনের কোনো কোণ এ আদেশের বাইরে থাকে না, তা নিজের কাজ হোক কিংবা অন্যের সঙ্গে লেনদেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Tasbih Paired With Hamd",
          "bn": "তাসবীহের সঙ্গে হামদ"
        },
        "p": [
          {
            "en": "Wa sabbih bi-hamdih: and glorify Him with His praise. Ibn Kathir's gloss is brief: join His praise to His glorification, iqrin bayna hamdihi wa tasbihihi. That is why, he says, the Messenger of Allah ﷺ used to say: Subhanaka Allahumma rabbana wa bi-hamdik, glory be to You, O Allah our Lord, and with Your praise. He gives the words without naming a collection, as the plainest example of the two joined in a single breath.",
            "bn": "ওয়া সাব্বিহ বিহামদিহী: আর তাঁর প্রশংসাসহ তাঁর পবিত্রতা ঘোষণা করুন। ইবন কাসীরের ব্যাখ্যা সংক্ষিপ্ত: তাঁর হামদ আর তাসবীহকে একসঙ্গে জুড়ে দিন, ইকরিন বাইনা হামদিহী ওয়া তাসবীহিহী। তিনি বলেন, এ কারণেই রাসূলুল্লাহ ﷺ বলতেন: সুবহানাকা আল্লাহুম্মা রাব্বানা ওয়া বিহামদিক, হে আল্লাহ, আমাদের রব, আপনি পবিত্র, আর আপনার প্রশংসাসহ। কোনো হাদীসগ্রন্থের নাম না নিয়েই তিনি বাক্যটি আনেন, এক নিঃশ্বাসে দুটিকে জুড়ে দেওয়ার সবচেয়ে সহজ নমুনা হিসেবে।"
          },
          {
            "en": "Al-Bukhari records the words in his Sahih (794, Dar-us-Salam numbering) from 'A'isha (RA): the Prophet ﷺ used to say in his bowing and his prostrations, Subhanaka-llahumma rabbana wa bi-hamdika, Allahumma-ghfir li: glory be to You, O Allah our Lord, and with Your praise; O Allah, forgive me. Ibn Kathir quotes only the first half; the collection's wording carries the request for forgiveness as well. No fetched tafsir attaches any other hadith to this verse, on tasbih or on reliance.",
            "bn": "বুখারী তাঁর সহীহ গ্রন্থে (দারুস সালাম নম্বর ৭৯৪) 'আয়িশা (রাঃ) থেকে বাক্যটি বর্ণনা করেছেন: নবী ﷺ তাঁর রুকূ ও সিজদায় বলতেন, সুবহানাকাল্লাহুম্মা রাব্বানা ওয়া বিহামদিকা, আল্লাহুম্মাগফির লী: হে আল্লাহ, আমাদের রব, আপনি পবিত্র, আর আপনার প্রশংসাসহ। হে আল্লাহ, আমাকে মাফ করুন। ইবন কাসীর কেবল প্রথম অর্ধেকটা উদ্ধৃত করেছেন। হাদীসগ্রন্থের পূর্ণ বাক্যে ক্ষমা চাওয়ার অংশটিও আছে। তাসবীহ বা ভরসা নিয়ে আর কোনো হাদীস সংগ্রহ করা কোনো তাফসীর এ আয়াতের সঙ্গে জুড়ে দেয়নি।"
          },
          {
            "en": "Ibn Kathir then states the sense of the whole: be sincere to Him in worship and in reliance, akhlis lahu al-'ibadata wa-t-tawakkul. He cites three verses that set the two side by side. 73:9: the Lord of the east and the west, there is no god but He, so take Him as Guardian. 11:123: so worship Him and rely upon Him. 67:29: say, He is the Most Merciful; we believe in Him, and upon Him we rely. In each, worship and reliance are placed together, the same pairing this verse makes.",
            "bn": "এরপর ইবন কাসীর পুরো কথাটির মর্ম বলে দেন: ইবাদতে আর ভরসায় তাঁর জন্য একনিষ্ঠ হোন, আখলিস লাহুল 'ইবাদাতা ওয়াত তাওয়াক্কুল। দুটিকে পাশাপাশি রাখে এমন তিনটি আয়াত তিনি উল্লেখ করেন। ৭৩:৯: তিনি পূর্ব ও পশ্চিমের রব, তিনি ছাড়া কোনো ইলাহ নেই, অতএব তাঁকেই অভিভাবক বানিয়ে নিন। ১১:১২৩: অতএব তাঁর ইবাদত করুন আর তাঁর উপর ভরসা করুন। ৬৭:২৯: বলুন, তিনিই রহমান, আমরা তাঁর উপর ঈমান এনেছি আর তাঁর উপরই ভরসা করেছি। প্রতিটি আয়াতে ইবাদত আর ভরসা একসঙ্গে এসেছে, ঠিক যে জোড়া এ আয়াতও বেঁধেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Prayer, Thanks, or Words",
          "bn": "নামায, শোকর, নাকি মুখের কথা"
        },
        "p": [
          {
            "en": "The commentators differ over what sabbih asks for. At-Tabari: worship Him in gratitude for what He has blessed you with. Al-Baghawi: pray to Him in thanks for His blessings, and then, introduced with it is said, qila: say subhana-llah and al-hamdu li-llah. Al-Qurtubi first takes it as tanzih: declare Allah free of what these disbelievers ascribe to Him by way of partners. Then, also with qila, he gives a second reading: pray to Him, since the prayer is called tasbih.",
            "bn": "সাব্বিহ শব্দটি আসলে কী চায়, তা নিয়ে তাফসীরকারদের মত আলাদা। তাবারী বলেন, তিনি আপনাকে যে নিয়ামত দিয়েছেন তার শোকর হিসেবে তাঁর ইবাদত করুন। বাগাভী বলেন, তাঁর নিয়ামতের শোকরস্বরূপ তাঁর জন্য নামায পড়ুন। তারপর 'বলা হয়' (কীলা) বলে আরেকটি মত আনেন: সুবহানাল্লাহ ও আলহামদু লিল্লাহ বলুন। কুরতুবী প্রথমে একে তানযীহ ধরেন: এই কাফিররা আল্লাহর সঙ্গে যে শরীক জুড়ে দেয়, তা থেকে তাঁকে মুক্ত ঘোষণা করুন। এরপর তিনিও 'কীলা' বলে দ্বিতীয় মত দেন: তাঁর জন্য নামায পড়ুন, কারণ নামাযকেও তাসবীহ বলা হয়।"
          },
          {
            "en": "The Muyassar keeps to tanzih in general terms: declare Him free of every attribute of deficiency. As-Sa'di folds the clause into the command around it: worship Him and rely on Him. So the readings run from worship in general (at-Tabari, as-Sa'di), to the ritual prayer (al-Baghawi's first reading, al-Qurtubi's second), to a declaration against the partners named in this passage (al-Qurtubi's first), to the spoken words themselves (al-Baghawi's second). The article keeps all of them and ranks none.",
            "bn": "মুয়াসসার তানযীহকেই সাধারণভাবে বলে: সব ধরনের ত্রুটির গুণ থেকে তাঁকে পবিত্র ঘোষণা করুন। সা'দী অংশটিকে আশপাশের আদেশের মধ্যেই মিলিয়ে নেন: তাঁর ইবাদত করুন, তাঁর উপর ভরসা করুন। ফলে মতগুলো ছড়িয়ে আছে কয়েক দিকে। কারও মতে সাধারণ ইবাদত (তাবারী, সা'দী)। কারও মতে নামায (বাগাভীর প্রথম মত, কুরতুবীর দ্বিতীয় মত)। কারও মতে এই আলোচনায় যে শরীকদের কথা এসেছে তাদের অস্বীকার করা (কুরতুবীর প্রথম মত)। আবার কারও মতে মুখে উচ্চারিত বাক্য দুটি (বাগাভীর দ্বিতীয় মত)। এ লেখা সবগুলো মত রেখে দিচ্ছে, কোনোটিকে অগ্রাধিকার দিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Enough as the One Who Knows",
          "bn": "জানার জন্য তিনিই যথেষ্ট"
        },
        "p": [
          {
            "en": "Wa kafa bihi bi-dhunubi 'ibadihi khabira: and sufficient is He as aware of the sins of His servants. At-Tabari keeps addressing the Prophet ﷺ: sufficient for you, hasbuka, is the Living who does not die as knower of the sins of His creation. None of them is hidden from Him, he says, and He counts each of them against them until He requites them for it on the Day of Resurrection.",
            "bn": "ওয়া কাফা বিহী বিযুনূবি 'ইবাদিহী খাবীরা: আর তাঁর বান্দাদের গুনাহের খবর রাখার জন্য তিনিই যথেষ্ট। তাবারী এখানেও নবী ﷺ-কে সম্বোধন করেই বলেন: হাসবুকা, আপনার জন্য যথেষ্ট সেই চিরঞ্জীব, যিনি মরেন না, তাঁর সৃষ্টির গুনাহ সম্পর্কে অবগত হিসেবে। তিনি বলেন, এর কোনোটিই তাঁর কাছে গোপন নয়। তিনি প্রতিটি গুনাহ গুনে গুনে তাদের নামে লিখে রাখেন, যতক্ষণ না কিয়ামতের দিন সেগুলোর প্রতিফল দেন।"
          },
          {
            "en": "Ibn Kathir grounds the clause in His complete knowledge, from which nothing hidden is concealed and from which not even the weight of a speck of dust escapes, la ya'zubu 'anhu mithqalu dharra. Al-Qurtubi and al-Baghawi gloss khabir as 'alim, knowing, and add that He will requite them for their sins. As-Sa'di: He knows them and requites them. The Muyassar: He will hold them to account and requite them. Of the six Arabic commentaries, all but Ibn Kathir tie His knowing of the sins to their requital.",
            "bn": "ইবন কাসীর অংশটির ভিত্তি রাখেন আল্লাহর পূর্ণ জ্ঞানের উপর। কোনো গোপন বিষয় তাঁর কাছে গোপন থাকে না, এমনকি ধূলিকণা পরিমাণ কিছুও তাঁর জ্ঞানের বাইরে যায় না: লা ইয়া'যুবু 'আনহু মিসকালু যাররা। কুরতুবী ও বাগাভী খাবীর শব্দের অর্থ করেন 'আলীম, অর্থাৎ জ্ঞানী, আর যোগ করেন যে তিনি তাদের গুনাহের প্রতিফল দেবেন। সা'দী বলেন, তিনি সেগুলো জানেন এবং প্রতিফল দেন। মুয়াসসার বলে, তিনি তাদের হিসাব নেবেন এবং প্রতিফল দেবেন। ছয়টি আরবি তাফসীরের মধ্যে ইবন কাসীর ছাড়া বাকি সবাই গুনাহ জানার কথার সঙ্গে প্রতিফলের কথা জুড়ে দেন।"
          },
          {
            "en": "No fetched commentator calls the clause a consolation. Yet at-Tabari's hasbuka, said to him whom 25:56 calls only a bearer of good tidings and a warner, leaves the reckoning of those who turn away where the verse places it: with Him. The messenger's task is to convey; the record of sins is kept by Him who does not die. The word is also 'ibadihi, His servants, which leaves no reader outside it. The clause that lifts the reckoning of others from your hands also names your own sins as known.",
            "bn": "সংগ্রহ করা কোনো তাফসীর এ অংশকে সান্ত্বনা বলে উল্লেখ করেনি। তবু তাবারীর হাসবুকা কথাটি বলা হয়েছে তাঁকে, যাঁকে ২৫:৫৬ আয়াত কেবল সুসংবাদদাতা ও সতর্ককারী বলেছে। ফলে যারা মুখ ফিরিয়ে নেয় তাদের হিসাব থেকে যায় সেখানেই, যেখানে আয়াত তা রেখেছে: আল্লাহর কাছে। রাসূলের কাজ পৌঁছে দেওয়া। গুনাহের খাতা রাখেন তিনি, যিনি মরেন না। শব্দটি আবার 'ইবাদিহী, তাঁর বান্দারা, যার বাইরে কোনো পাঠক নেই। যে কথা অন্যের হিসাব আপনার হাত থেকে সরিয়ে নেয়, সেই কথাই মনে করিয়ে দেয় যে আপনার নিজের গুনাহও তাঁর জানা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Living Named Again",
          "bn": "চিরঞ্জীবের পরিচয় আবার"
        },
        "p": [
          {
            "en": "The next verse, 25:59, continues the description: He who created the heavens and the earth and what is between them in six days, then rose over the Throne; the Most Merciful, so ask about Him whoever is well informed. Ibn Kathir links the two: He is the Ever-Living who never dies, the Creator, Sustainer and Sovereign of all things. On fas'al bihi khabira he says: find out about Him from whoever knows most about Him, and no one knows more about Allah than His Messenger Muhammad ﷺ. From 25:63 the surah turns to the servants of the Most Merciful.",
            "bn": "পরের আয়াত ২৫:৫৯ বর্ণনাটি এগিয়ে নেয়: তিনি আসমান, যমীন ও এ দুয়ের মাঝের সবকিছু ছয়টি দিনে সৃষ্টি করেছেন, তারপর আরশে সমুন্নত হয়েছেন। তিনিই রহমান, তাঁর সম্পর্কে জিজ্ঞেস করুন তাকে, যে ভালোভাবে জানে। ইবন কাসীর দুই আয়াতকে জুড়ে দেন: তিনিই সেই চিরঞ্জীব যিনি কখনো মরবেন না, তিনিই সবকিছুর স্রষ্টা, রিযিকদাতা ও মালিক। ফাসআল বিহী খাবীরা সম্পর্কে তিনি বলেন, তাঁর সম্পর্কে জেনে নিন তাঁর কাছ থেকে, যিনি তাঁকে সবচেয়ে বেশি জানেন। আর আল্লাহকে তাঁর রাসূল মুহাম্মাদ ﷺ-এর চেয়ে বেশি কেউ জানে না। ২৫:৬৩ থেকে সূরাটি রহমানের বান্দাদের কথায় চলে যায়।"
          },
          {
            "en": "The verse leaves three things to carry. Lean on the One who remains, and take the means without leaning on them, as al-Qurtubi puts it. Keep tasbih and hamd together on the tongue, in the words the Prophet ﷺ used in his bowing and prostration. And leave other people's reckoning to the One who knows it, while remembering that one's own sins are known too. An ordinary week tests all three: where the weight goes when a plan fails, what is said when it does, and whose account one is busy keeping.",
            "bn": "আয়াতটি সঙ্গে নেওয়ার মতো তিনটি কথা রেখে যায়। ভরসা রাখুন তাঁর উপর, যিনি থেকে যান। উপকরণ গ্রহণ করুন, কিন্তু সেগুলোর উপর ভর দেবেন না, যেমনটি কুরতুবী বলেছেন। তাসবীহ আর হামদ একসঙ্গে মুখে রাখুন, সেই বাক্যে যা নবী ﷺ রুকূ ও সিজদায় বলতেন। আর অন্যের হিসাব ছেড়ে দিন তাঁর হাতে, যিনি তা জানেন। সঙ্গে মনে রাখুন, আপনার নিজের গুনাহও তাঁর জানা। সাধারণ একটা সপ্তাহই তিনটিকে যাচাই করে নেয়। পরিকল্পনা ভেস্তে গেলে ভর কোথায় যায়, তখন মুখ দিয়ে কী বের হয়, আর আপনি আসলে কার হিসাব রাখতে ব্যস্ত।"
          }
        ]
      }
    ]
  },
  "25:59": {
    "sections": [
      {
        "h": {
          "en": "The Living One, Described Further",
          "bn": "চিরঞ্জীবের পরিচয় এগিয়ে চলে"
        },
        "p": [
          {
            "en": "Alladhi khalaqa as-samawati wal-arda wa ma baynahuma: He who created the heavens and the earth and what is between them. The verse opens with who, because its sentence began a verse earlier. 25:58 told the Prophet ﷺ to rely on the Ever-Living who does not die, and al-Qurtubi says alladhi here is in the genitive, as a description of al-Hayy, the Living. At-Tabari shows the same join by repeating that command before he explains this verse.",
            "bn": "আল্লাযী খালাকাস সামাওয়াতি ওয়াল আরদা ওয়া মা বাইনাহুমা: যিনি আসমান, যমীন আর এ দুইয়ের মাঝে যা আছে সব সৃষ্টি করেছেন। আয়াতের শুরু ‘যিনি’ দিয়ে, কারণ বাক্যটা শুরু হয়েছিল এক আয়াত আগে। ২৫:৫৮ আয়াতে নবী ﷺ-কে বলা হয়েছে সেই চিরঞ্জীবের উপর ভরসা করতে, যাঁর মৃত্যু নেই। কুরতুবী বলেন, এখানে আল্লাযী শব্দটি যের-অবস্থায় আছে, কারণ এটি আল-হাইয়্য, অর্থাৎ চিরঞ্জীব নামটিরই বর্ণনা। তাবারীও এ আয়াতের ব্যাখ্যা শুরুর আগে ওই নির্দেশটি আবার উল্লেখ করে জোড়াটা দেখিয়ে দেন।"
          },
          {
            "en": "Ibn Kathir fills the join out: He is the Living who does not die, and He is the Creator of everything, its Lord and its Sovereign, who by His power and authority created the seven heavens in their height and breadth and the seven earths in their depth and density. As-Sa'di looks back to the Prophet's ﷺ task. Nothing of their guidance is charged to you, he writes, nor is the keeping of their deeds; all of that is in the hand of Allah, who created the heavens and the earth.",
            "bn": "ইবন কাসীর জোড়াটা আরও খুলে বলেন। তিনিই চিরঞ্জীব, যাঁর মৃত্যু নেই। তিনিই সবকিছুর স্রষ্টা, রব ও মালিক। নিজের কুদরত আর ক্ষমতায় তিনি সাতটি আসমান সৃষ্টি করেছেন তাদের উচ্চতা ও প্রশস্ততাসহ, আর সাতটি যমীন সৃষ্টি করেছেন তাদের গভীরতা ও ঘনত্বসহ। সা'দী ফিরে তাকান নবী ﷺ-এর দায়িত্বের দিকে। তিনি লেখেন, তাদের হেদায়াতের কোনো ভার আপনার উপর নেই, তাদের আমলের হিসাব রাখাও আপনার কাজ নয়। এ সবই সেই আল্লাহর হাতে, যিনি আসমান ও যমীন সৃষ্টি করেছেন।"
          },
          {
            "en": "One small word drew the grammarians. The heavens are many, yet the verse says baynahuma, between the two of them. At-Tabari and al-Qurtubi answer alike: two kinds are meant, and both quote a line of al-Qutami in which the ropes of two tribes, each a plural, are counted as two. On the six days the commentaries read here say little; the reflections on 10:3, 11:7, 32:4 and 41:12 carry what is reported about them.",
            "bn": "ছোট একটি শব্দ ব্যাকরণবিদদের নজর কেড়েছে। আসমান তো অনেক, অথচ আয়াত বলছে বাইনাহুমা, অর্থাৎ ‘এ দুইয়ের মাঝে’। তাবারী ও কুরতুবীর উত্তর একই: উদ্দেশ্য হলো দুই শ্রেণি। দুজনেই কুতামীর একটি পঙ্‌ক্তি আনেন, যেখানে দুই গোত্রের রশিগুলোকে, প্রতিটি বহুবচন হলেও, দুই ধরে গোনা হয়েছে। ছয়টি দিন নিয়ে এখানে দেখা তাফসীরগুলো অল্পই বলে। সে বিষয়ে যা বর্ণিত হয়েছে, তা আছে ১০:৩, ১১:৭, ৩২:৪ ও ৪১:১২ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Few Words About the Throne",
          "bn": "আরশ নিয়ে অল্প কথা"
        },
        "p": [
          {
            "en": "Thumma istawa 'ala al-'arsh: then He rose over the Throne. The verse says it, and this article says no more than that; how it is belongs to Allah. Two of the commentators move on quickly from here. On the creation in six days al-Qurtubi says only that it came earlier, in al-A'raf, and after two notes of grammar he goes straight to the name ar-Rahman. Al-Baghawi begins his remarks at the command to ask.",
            "bn": "সুম্মাসতাওয়া আলাল আরশ: তারপর তিনি আরশের উপর উঠেছেন। আয়াত এ কথা বলেছে, আর এ লেখা এর বেশি কিছু বলে না। তা কেমন, সে জ্ঞান আল্লাহরই। দুজন তাফসীরকার এখান থেকে দ্রুত এগিয়ে যান। ছয়টি দিনে সৃষ্টির কথায় কুরতুবী শুধু বলেন, তা আগে সূরা আল-আ'রাফে এসে গেছে। তারপর ব্যাকরণের দুটি কথা সেরে তিনি সোজা চলে যান আর-রাহমান নামটিতে। বাগাভী কথা শুরুই করেন জিজ্ঞেস করার নির্দেশ থেকে।"
          },
          {
            "en": "What is reported on these words is kept, with its names, in the reflections on 7:54, 20:5 and 32:4. What can be noticed here, and the comparison is this article's own, is where the sentence goes next. In 10:3 the same words lead on to the arranging of all affairs, and in 7:54 to the night covering the day. Here they lead to a name and a command to ask, and most of what al-Qurtubi and al-Baghawi write is about those last four words.",
            "bn": "এ কথাগুলো নিয়ে যা বর্ণিত হয়েছে, তা নামসহ আছে ৭:৫৪, ২০:৫ ও ৩২:৪ আয়াতের আলোচনায়। এখানে খেয়াল করার বিষয় হলো, বাক্যটি এরপর কোন দিকে যায়। এই তুলনা এ লেখার নিজের। ১০:৩ আয়াতে একই শব্দের পরে আসে সব বিষয় পরিচালনার কথা, ৭:৫৪ আয়াতে আসে দিনকে রাতের ঢেকে দেওয়ার কথা। এখানে আসে একটি নাম আর জিজ্ঞেস করার নির্দেশ। কুরতুবী ও বাগাভী যা লিখেছেন, তার বেশির ভাগই শেষের এই চারটি শব্দ নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy Named at the Throne",
          "bn": "আরশের কথায় দয়াময় নাম"
        },
        "p": [
          {
            "en": "Ar-Rahman: the Most Merciful. The sentence goes on from the Throne to a name, and as-Sa'di explains the match. The Throne, he says, is the roof of created things, the highest, widest and most beautiful of them, and it encompasses the heavens and the earth. The name beside it is ar-Rahman, whose mercy encompasses everything. So he sets the widest of created things next to the widest of attributes. What the two share, as he tells it, is breadth.",
            "bn": "আর-রাহমান: পরম দয়াময়। বাক্যটি আরশের কথা থেকে এগিয়ে যায় একটি নামের দিকে, আর সা'দী এই মিলটা বুঝিয়ে দেন। তিনি বলেন, আরশ হলো সব সৃষ্টির ছাদ, সবচেয়ে উঁচু, সবচেয়ে প্রশস্ত, সবচেয়ে সুন্দর। আসমান ও যমীন তার ভেতরে এঁটে যায়। তার পাশে যে নামটি আছে তা আর-রাহমান, যাঁর রহমত সবকিছুকে ঘিরে আছে। এভাবে তিনি সবচেয়ে প্রশস্ত সৃষ্টির পাশে রাখেন সবচেয়ে প্রশস্ত গুণকে। তাঁর বর্ণনায় দুটির মিল এই প্রশস্ততায়।"
          },
          {
            "en": "The grammar lets the name attach in more than one way. Al-Qurtubi allows it to stand for the pronoun within istawa, to mean He is the Most Merciful, or to open a new sentence whose predicate is the command itself; the reflection on 20:5 sets out a similar freedom. On the last of these the command hangs directly on the name: the Most Merciful, ask about Him.",
            "bn": "ব্যাকরণ অনুযায়ী নামটি একাধিকভাবে বাক্যের সঙ্গে জুড়তে পারে। কুরতুবীর মতে এটি ইসতাওয়া ক্রিয়ার ভেতরের সর্বনামের জায়গায় বসতে পারে, ‘তিনিই পরম দয়াময়’ অর্থেও হতে পারে, আবার নতুন একটি বাক্যের শুরুও হতে পারে, যার বিধেয় ওই নির্দেশটিই। ২০:৫ আয়াতের আলোচনায় সেখানকার এমন সুযোগের কথা আছে। শেষ মতটিতে নির্দেশ সরাসরি নামের সঙ্গে বাঁধা: পরম দয়াময়, তাঁর সম্পর্কে জিজ্ঞেস করো।"
          },
          {
            "en": "The next verse shows the name meeting a different kind of question. In 25:60 people are told to prostrate to ar-Rahman, and they say: and what is ar-Rahman? It only adds to their aversion. Set side by side, and the pairing is this article's, the two verses hold two ways of asking: one is sent to someone who knows, the other is a way of refusing. 25:60 describes what those people said; it licenses nothing against any living person or community.",
            "bn": "পরের আয়াতে একই নামের সামনে আসে অন্য রকম এক প্রশ্ন। ২৫:৬০ আয়াতে কিছু লোককে বলা হয় আর-রাহমানকে সিজদা করতে, আর তারা বলে: আর-রাহমান আবার কী? এতে তাদের বিমুখতাই শুধু বাড়ে। আয়াত দুটি পাশাপাশি রাখলে, আর এই মিলিয়ে দেখা এ লেখারই, জিজ্ঞেস করার দুটি ধরন চোখে পড়ে। একটি প্রশ্ন যায় এমন কারও কাছে যে জানে। অন্যটি আসলে না মানার একটা উপায়। ২৫:৬০ ওই লোকদের কথারই বর্ণনা দেয়। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে তা কোনো কিছুর অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "To Whom the Command Speaks",
          "bn": "জিজ্ঞেস করতে বলা হলো কাকে"
        },
        "p": [
          {
            "en": "Fas'al bihi khabira: so ask about Him one who is khabir, fully aware. To whom is this said? At-Tabari answers by naming him: ask, O Muhammad, one who is khabir of ar-Rahman and khabir of His creation. The Muyassar has: ask, O Prophet. Ma'arif al-Qur'an words the instruction for anyone: if someone wants this confirmed, he should find it out from those who know the truth. So the command is said to him first, and, as this article reads it, any reader can take it up after him.",
            "bn": "ফাসআল বিহী খাবীরা: তাই তাঁর সম্পর্কে জিজ্ঞেস করো এমন কাউকে যে খাবীর, পুরোপুরি অবগত। কথাটা কাকে বলা হলো? তাবারী নাম ধরেই উত্তর দেন: হে মুহাম্মাদ, এমন একজনকে জিজ্ঞেস করুন যিনি আর-রাহমান সম্পর্কে খাবীর, তাঁর সৃষ্টি সম্পর্কেও খাবীর। মুয়াসসারে আছে: হে নবী, জিজ্ঞেস করুন। মাআরিফুল কুরআন নির্দেশটি যে কারও জন্যই বলে: কেউ এ কথার নিশ্চয়তা চাইলে সে যেন তাঁদের কাছ থেকে জেনে নেয়, যাঁরা সত্যটা জানেন। তাই কথাটা প্রথমে নবী ﷺ-কেই বলা, আর এ লেখার পাঠে, তাঁর পরে যেকোনো পাঠক এ নির্দেশ নিজের জন্য নিতে পারেন।"
          },
          {
            "en": "Ibn Jurayj, whom at-Tabari cites, hears an assurance in it. Allah is saying to Muhammad ﷺ: when I tell you something, know that it is as I told you; I am the Khabir. Ibn Kathir relays much the same from Mujahid: whatever I have told you of anything, it is as I told you. Read so, this article would add, the answer comes before the question, and the command teaches trust in it. A reader who opens the Qur'an to learn who ar-Rahman is finds that He has already spoken.",
            "bn": "তাবারী ইবন জুরাইজের কথা এনেছেন, যিনি এতে একটা আশ্বাস শোনেন। আল্লাহ মুহাম্মাদ ﷺ-কে বলছেন: আমি যখন আপনাকে কিছু জানাই, জেনে রাখুন, তা ঠিক তেমনই যেমন জানিয়েছি। আমিই খাবীর। ইবন কাসীর মুজাহিদ থেকেও প্রায় একই কথা আনেন: আপনাকে যা কিছুই জানিয়েছি, তা যেমন জানিয়েছি তেমনই। এ লেখা যোগ করতে চায়, এভাবে পড়লে প্রশ্নের আগেই উত্তর এসে গেছে, আর নির্দেশটি শেখায় সেই উত্তরে ভরসা রাখতে। আর-রাহমান কে, তা জানতে যে পাঠক কুরআন খোলেন, তিনি দেখেন, আল্লাহ আগেই বলে রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Small Letter, Argued Over",
          "bn": "ছোট এক হরফ নিয়ে আলোচনা"
        },
        "p": [
          {
            "en": "The ba' in bihi drew a longer discussion. Al-Qurtubi quotes az-Zajjaj: the meaning is fas'al 'anhu, ask about Him. A number of language scholars, he adds, relate that ba' can carry the sense of 'an, about. The support offered is 70:1, where an asker asks about a punishment, and two lines of old verse, one by 'Alqama, who uses the same two words in his line, ask and khabir. The reflection on 70:1 takes up that verse's own ba'.",
            "bn": "বিহী শব্দের বা হরফটি নিয়ে আলোচনা আরও লম্বা। কুরতুবী যাজ্জাজের কথা আনেন: অর্থ হলো ফাসআল আনহু, তাঁর সম্পর্কে জিজ্ঞেস করো। তিনি যোগ করেন, একদল ভাষাবিদ বর্ণনা করেছেন যে বা হরফটি ‘আন’, অর্থাৎ ‘সম্পর্কে’ অর্থেও আসতে পারে। প্রমাণ হিসেবে আসে ৭০:১ আয়াত, যেখানে এক প্রশ্নকারী আযাব সম্পর্কে জিজ্ঞেস করে। আসে পুরোনো কবিতার দুটি পঙ্‌ক্তিও। তার একটি আলকামার, যেখানে জিজ্ঞেস করা আর খাবীর, এই একই দুই শব্দ এসেছে। ৭০:১ আয়াতের নিজের বা হরফটির কথা আছে সেই আয়াতের আলোচনায়।"
          },
          {
            "en": "'Ali ibn Sulayman would not accept this. Those who study the matter closely, he says, deny that ba' means 'an, because it would spoil what the Arabs mean by such sayings as: had you met so-and-so, the lion would have met you in him, that is, by your meeting him. So he reads: ask, by your asking Him, One who is khabir. Al-Qurtubi then finds a good sense for az-Zajjaj's reading too, if the khabir is someone other than Allah: ask about Him one who knows Him, His attributes and His names.",
            "bn": "আলী ইবন সুলাইমান এ কথা মানেননি। তিনি বলেন, যাঁরা বিষয়টি খুঁটিয়ে দেখেন, তাঁরা বা হরফের অর্থ ‘আন’ হওয়া স্বীকার করেন না। কারণ তাতে আরবদের এমন কথার অর্থ নষ্ট হয়ে যায়: অমুকের সঙ্গে দেখা হলে তার মধ্যেই তুমি সিংহের দেখা পেতে, মানে তার সঙ্গে দেখা হওয়াটাই সিংহের সঙ্গে দেখা হওয়া। তাই তিনি পড়েন: তাঁকে জিজ্ঞেস করার মধ্য দিয়েই এক খাবীরকে জিজ্ঞেস করো। এরপর কুরতুবী যাজ্জাজের কথারও একটা সুন্দর অর্থ পান, যদি খাবীর আল্লাহ ছাড়া অন্য কেউ হন: তাঁর সম্পর্কে এমন কাউকে জিজ্ঞেস করো, যে তাঁকে, তাঁর গুণ আর তাঁর নামগুলোকে জানে।"
          },
          {
            "en": "One more point of grammar touches the meaning. At-Tabari takes khabiran as a hal, a word describing a state, attached to the pronoun in bihi. Al-Qurtubi passes on al-Mahdawi's objection: a state mostly changes and passes, while ar-Rahman is khabir always. Al-Mahdawi leaves one way open, a hal that only confirms, as in 2:91: and it is the truth, confirming. Behind the terms, as this article reads them, stands a plain care: that nobody should take this awareness for something that comes and goes.",
            "bn": "ব্যাকরণের আরেকটি কথা সরাসরি অর্থকে ছুঁয়ে যায়। তাবারী খাবীরান শব্দটিকে ধরেন হাল হিসেবে, অর্থাৎ অবস্থা বোঝানো শব্দ, যা বিহী শব্দের সর্বনামের সঙ্গে যুক্ত। কুরতুবী এতে মাহদাভীর আপত্তি তুলে ধরেন: অবস্থা বেশির ভাগ সময় বদলায়, আসে আর যায়, অথচ আর-রাহমান সব সময়ই খাবীর। মাহদাভী একটি পথ খোলা রাখেন, এমন হাল যা শুধু কথাটাকে জোরালো করে, যেমন ২:৯১ আয়াতে: আর তা-ই সত্য, সত্যায়নকারী। এ লেখার পাঠে, এসব পরিভাষার পেছনে আছে সোজা একটা সতর্কতা: কেউ যেন এই জানাকে এমন কিছু না ভাবে, যা আসে আর চলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Word Khabir Names",
          "bn": "খাবীর শব্দটি কার কথা বলে"
        },
        "p": [
          {
            "en": "The verse closes on the word that closed 25:58. There khabira describes Allah, fully aware of His servants' sins. Here it stands without a name beside it, and the commentators ask whom it means. The echo is worth hearing in recitation, though no commentary read here uses it to decide the matter. Their answers follow, each with its names.",
            "bn": "২৫:৫৮ আয়াত যে শব্দে শেষ হয়েছিল, এ আয়াতও শেষ হয় সেই শব্দেই। সেখানে খাবীরা শব্দটি আল্লাহর বর্ণনা, যিনি বান্দাদের গুনাহ সম্পর্কে পুরোপুরি অবগত। এখানে শব্দটির পাশে কোনো নাম নেই, তাই তাফসীরকারেরা প্রশ্ন তোলেন, কার কথা বলা হচ্ছে। তিলাওয়াতের সময় এই প্রতিধ্বনি খেয়াল করার মতো। তবে এখানে দেখা কোনো তাফসীর এর ভিত্তিতে প্রশ্নটির মীমাংসা করেনি। তাঁদের উত্তরগুলো নামসহ নিচে দেওয়া হলো।"
          },
          {
            "en": "Many answer: Allah Himself. Ibn Jurayj says so in at-Tabari and Ibn Jubayr in al-Qurtubi; al-Baghawi records it, and as-Sa'di and the Muyassar both write that He means His own noble self. Where a reason is given, it is knowledge. For at-Tabari He is the Creator of everything, and what He created is not hidden from Him; 67:14, a link this article adds, puts a like thought as a question: does He who created not know? For as-Sa'di and the Muyassar it is He who knows His attributes, His greatness and His majesty.",
            "bn": "অনেকের উত্তর: স্বয়ং আল্লাহ। তাবারীর বর্ণনায় ইবন জুরাইজ আর কুরতুবীর বর্ণনায় ইবন জুবাইর এ কথা বলেন। বাগাভীও মতটি লিখে রেখেছেন। সা'দী ও মুয়াসসার দুজায়গাতেই আছে, এখানে তিনি নিজের মহান সত্তাকেই বুঝিয়েছেন। যেখানে কারণ বলা হয়েছে, সেখানে কারণ হলো জ্ঞান। তাবারীর কাছে, তিনি সবকিছুর স্রষ্টা, আর যা তিনি সৃষ্টি করেছেন তা তাঁর কাছে গোপন নয়। ৬৭:১৪ কাছাকাছি একটি কথাই প্রশ্ন করে বলে, আর এই যোগটা এ লেখার: যিনি সৃষ্টি করেছেন, তিনি কি জানেন না? সা'দী ও মুয়াসসারের কাছে, নিজের গুণ, বড়ত্ব আর মহিমা তো তিনিই জানেন।"
          },
          {
            "en": "Ibn Kathir takes it as someone who knows Him, and says who: it is known that no one knows more about Allah, or is more aware of Him, than His servant and Messenger Muhammad ﷺ. The Muyassar, though it names Allah as the khabir, adds the same thought: no human being knows more about Allah than His Messenger ﷺ. So these two part over whom the word names, and agree on where, among human beings, the fullest knowledge of Allah is found.",
            "bn": "ইবন কাসীর ধরেন, এখানে এমন কারও কথা যিনি তাঁকে জানেন। তিনি কে, তা-ও বলে দেন: এ কথা জানা যে, আল্লাহকে তাঁর বান্দা ও রাসূল মুহাম্মাদ ﷺ-এর চেয়ে বেশি কেউ জানে না, তাঁর সম্পর্কে এর চেয়ে বেশি অবগতও কেউ নয়। মুয়াসসার খাবীর বলতে আল্লাহকেই ধরে, তবু একই কথা যোগ করে: মানুষের মধ্যে আল্লাহ সম্পর্কে তাঁর রাসূল ﷺ-এর চেয়ে বেশি কেউ জানে না। তাই শব্দটি কার কথা বলে, তা নিয়ে দুজনের মত আলাদা। কিন্তু মানুষের মধ্যে আল্লাহ সম্পর্কে সবচেয়ে পূর্ণ জ্ঞান কার কাছে, তাতে তাঁরা একমত।"
          },
          {
            "en": "Three more answers are recorded. Shimr ibn 'Atiyya, in Ibn Kathir, says: this Qur'an is khabir of Him. Al-Baghawi reports, under the words it is said, that Jibril (AS) is meant, and Ma'arif names him too, beside Allah. Ma'arif also allows, with a reference to Mazhari, that the scholars of the earlier Books may be intended, since the truth was mentioned there as well. This article sets the answers side by side and chooses none.",
            "bn": "আরও তিনটি উত্তর লেখা আছে। ইবন কাসীরের উদ্ধৃতিতে শিমর ইবন আতিয়্যা বলেন: এই কুরআনই তাঁর সম্পর্কে খাবীর। বাগাভী ‘বলা হয়’ কথাটি দিয়ে জানান, উদ্দেশ্য জিবরীল (আঃ)। মাআরিফুল কুরআনও আল্লাহর পাশাপাশি তাঁর নাম নেয়। মাযহারীর বরাত দিয়ে মাআরিফ আরেকটি সম্ভাবনাও রাখে: আগের কিতাবগুলোর আলেমরাও উদ্দেশ্য হতে পারেন, কারণ সেসব কিতাবেও এই সত্যের উল্লেখ ছিল। এ লেখা উত্তরগুলো পাশাপাশি রাখে, কোনোটি বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "An Answer Meant for Following",
          "bn": "যে উত্তর মেনে চলার জন্য"
        },
        "p": [
          {
            "en": "For Ibn Kathir the asking does not end with information. Find out about Him from someone who knows Him, he writes, then follow him and take him as your example, fa-ttabi'hu wa-qtadi bihi. He explains why such a guide can be followed, in words that echo 53:3 and 53:4: he does not speak from desire; it is only revelation revealed. What he said is true, and what he reported is truthful. When people dispute over something, it must be taken back to him, and here he cites 4:59, 42:10 and 6:115.",
            "bn": "ইবন কাসীরের কাছে জিজ্ঞেস করা শুধু তথ্য জানায় শেষ হয় না। তিনি লেখেন, যিনি তাঁকে জানেন তাঁর কাছ থেকে জেনে নিন, তারপর তাঁকে মেনে চলুন, তাঁকেই আদর্শ বানান: ফাত্তাবি'হু ওয়াকতাদি বিহী। এমন পথপ্রদর্শককে কেন মানা যায়, তা তিনি বোঝান ৫৩:৩ ও ৫৩:৪ আয়াতের প্রতিধ্বনি করা কথায়: তিনি মনগড়া কথা বলেন না, তা তো কেবল ওহী, যা তাঁর কাছে পাঠানো হয়। তিনি যা বলেছেন তা হক, যে খবর দিয়েছেন তা সত্য। মানুষ কোনো বিষয়ে বিবাদে জড়ালে তা তাঁর কাছেই ফেরাতে হবে। এখানে তিনি ৪:৫৯, ৪২:১০ ও ৬:১১৫ আয়াত উল্লেখ করেন।"
          },
          {
            "en": "As-Sa'di reaches a similar place from the other answer. Allah, who knows His own attributes, has told you of this, he writes, and has made clear to you enough of His greatness to prepare you for knowing Him. Those who came to know Him humbled themselves before His majesty, while the disbelievers were too proud to worship Him. In his account the answer has already been given. What is left open, this article would add, is how the hearer will stand before it.",
            "bn": "অন্য উত্তরটি ধরে এগিয়েও সা'দী কাছাকাছি জায়গায় পৌঁছান। তিনি লেখেন, আল্লাহ নিজের গুণাবলি জানেন, তিনিই তোমাদের এ খবর দিয়েছেন। নিজের বড়ত্বের এতটুকু তোমাদের কাছে স্পষ্ট করেছেন, যা দিয়ে তোমরা তাঁকে জানার জন্য তৈরি হতে পারো। যারা তাঁকে চিনেছে, তারা তাঁর মহিমার সামনে নত হয়েছে। আর কাফিররা তাঁর ইবাদত করতে অহংকার করেছে। তাঁর বর্ণনায় উত্তর আগেই দেওয়া হয়ে গেছে। এ লেখা যোগ করবে, বাকি থাকে শুধু এটুকু, শ্রোতা সেই উত্তরের সামনে কীভাবে দাঁড়াবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Carrying Your Question to Knowledge",
          "bn": "আপনার প্রশ্ন নিয়ে কোথায় যাবেন"
        },
        "p": [
          {
            "en": "The commentaries read here attach no hadith to this verse; the account of al-Hudaybiyya in the abridged Ibn Kathir belongs to 25:60. The verse's own command is enough to work with. It says ask, and it sets a condition on the one who is asked. This article sets two more verses beside it. 35:14 closes on the same word: and none can inform you like one who is khabir. 16:43 gives a like instruction to those who do not know: ask the people of the Reminder.",
            "bn": "এখানে দেখা তাফসীরগুলো এ আয়াতের সঙ্গে কোনো হাদিস যুক্ত করেনি। সংক্ষিপ্ত ইবন কাসীরে হুদাইবিয়ার যে ঘটনা আছে, তা ২৫:৬০ আয়াতের। আয়াতের নিজের নির্দেশই কাজে নামার জন্য যথেষ্ট। সে বলে, জিজ্ঞেস করো, আর যাকে জিজ্ঞেস করা হবে তার উপর একটা শর্তও দেয়। এ লেখা এর পাশে আরও দুটি আয়াত রাখে। ৩৫:১৪ আয়াতও শেষ হয় একই শব্দে: খাবীরের মতো করে কেউ তোমাকে জানাতে পারে না। যারা জানে না, ১৬:৪৩ তাদেরও এমন নির্দেশই দেয়: যিকরওয়ালাদের জিজ্ঞেস করো।"
          },
          {
            "en": "This can become a habit for anyone who wonders about Allah. A question about Him deserves more than a guess, a mood, or the loudest voice in the room. The answers recorded above show where it can go: to Him in dua, to the Book in which He describes Himself, to the words of His Messenger ﷺ, and to someone who has studied these with care. And if the person we ask does not know, an honest I do not know is a better answer than a confident invention.",
            "bn": "আল্লাহ সম্পর্কে যাঁর মনে প্রশ্ন জাগে, এটা তাঁর অভ্যাস হয়ে উঠতে পারে। তাঁর সম্পর্কে প্রশ্ন আন্দাজে, মনমেজাজ দিয়ে, কিংবা ঘরের সবচেয়ে জোরালো গলা শুনে মিটিয়ে ফেলার জিনিস নয়। উপরের উত্তরগুলো দেখিয়ে দেয়, প্রশ্নটা কোথায় নেওয়া যায়: দোয়ায় তাঁর কাছে, যে কিতাবে তিনি নিজের পরিচয় দিয়েছেন তার কাছে, তাঁর রাসূল ﷺ-এর কথার কাছে, আর যিনি যত্ন করে এগুলো শিখেছেন তাঁর কাছে। যাঁকে জিজ্ঞেস করি তিনি না জানলে, আত্মবিশ্বাস নিয়ে বানানো কথার চেয়ে সৎভাবে ‘জানি না’ বলাই ভালো উত্তর।"
          },
          {
            "en": "The name in the verse also sets the tone of the asking. The One we ask about is ar-Rahman. People come to such questions with doubt, with shame, or with something they wondered as a child and never dared to say, and the name placed before the command is mercy. A small beginning is possible this week: take one name of Allah, find a verse that uses it, ask someone who knows what it means, and let the answer change one prayer.",
            "bn": "আয়াতের নামটি জিজ্ঞেস করার সুরও ঠিক করে দেয়। আমরা যাঁর সম্পর্কে জিজ্ঞেস করছি, তিনি আর-রাহমান। এমন প্রশ্ন নিয়ে মানুষ আসে সংশয়ে, লজ্জায়, কিংবা ছোটবেলার এমন কোনো কৌতূহল নিয়ে, যা মুখ ফুটে বলার সাহস হয়নি। অথচ নির্দেশের আগেই যে নামটি রাখা হয়েছে, তা রহমতের। এ সপ্তাহেই ছোট করে শুরু করা যায়। আল্লাহর একটি নাম নিন, সেই নাম আছে এমন একটি আয়াত খুঁজুন, যিনি জানেন তাঁকে অর্থটা জিজ্ঞেস করুন, তারপর উত্তরটা দিয়ে অন্তত একটি নামায বদলে যেতে দিন।"
          }
        ]
      }
    ]
  },
  "25:61": {
    "sections": [
      {
        "h": {
          "en": "Blessing Named a Third Time",
          "bn": "তৃতীয়বার তাবারাকা"
        },
        "p": [
          {
            "en": "Tabaraka alladhi ja'ala fi al-sama'i burujan: blessed is He who placed buruj in the sky, and placed in it a lamp and a moon giving light. The verse comes straight after a refusal. In 25:60 the deniers, told to prostrate to the Most Merciful, ask what the Most Merciful is, and the command only adds to their aversion. The next words give no definition. They point upward, to the sky, its lamp and its moon, and name Him who placed them with a word of praise.",
            "bn": "তাবারাকাল্লাযী জা'আলা ফিস সামা-ই বুরূজা: কত বরকতময় তিনি, যিনি আকাশে বুরূজ স্থাপন করেছেন, আর তাতে রেখেছেন এক প্রদীপ ও আলো ছড়ানো চাঁদ। আয়াতটি আসে এক প্রত্যাখ্যানের ঠিক পরে। ২৫:৬০ আয়াতে অস্বীকারকারীদের বলা হয় রহমানকে সিজদা করতে। তারা উল্টো প্রশ্ন করে, রহমান আবার কী? আদেশটা শুধু তাদের বিমুখতাই বাড়ায়। পরের কথাগুলো কোনো সংজ্ঞা দেয় না। ইশারা করে উপরের দিকে, আকাশ, তার প্রদীপ আর তার চাঁদের দিকে। আর যিনি এগুলো বসিয়েছেন, প্রশংসার এক শব্দে তাঁর নাম নেয়।"
          },
          {
            "en": "As-Sa'di notes that the surah says tabaraka three times; the word opens 25:1, 25:10 and this verse. Its meaning, he explains, points to the greatness of the Creator, the abundance of His attributes, and the abundance of His good and His kindness. The surah, he says, is full of proofs of His greatness, the reach of His authority, the force of His will and the scope of His knowledge and power, and of His wide mercy and His many gifts, in religion and in this world. That is what calls for the praise to be said again.",
            "bn": "সা'দী লক্ষ করেন, এ সূরায় তাবারাকা এসেছে তিনবার। ২৫:১, ২৫:১০ আর এই আয়াত, তিনটিই শুরু হয় এ শব্দে। তাঁর ব্যাখ্যায় শব্দটি বোঝায় স্রষ্টার মহত্ত্ব, তাঁর গুণাবলির প্রাচুর্য, আর তাঁর কল্যাণ ও অনুগ্রহের প্রাচুর্য। তিনি বলেন, সূরাটি ভরা এমন সব প্রমাণে, যা দেখায় তাঁর মহত্ত্ব, তাঁর রাজত্বের বিস্তার, তাঁর ইচ্ছার কার্যকারিতা, তাঁর জ্ঞান ও ক্ষমতার ব্যাপ্তি। সেই সঙ্গে দেখায় তাঁর প্রশস্ত রহমত আর দ্বীন ও দুনিয়ার অগণিত দান। এ কারণেই প্রশংসার এ শব্দ বারবার ফিরে আসে।"
          },
          {
            "en": "At-Tabari glosses the opening as taqaddasa al-rabb: hallowed is the Lord who placed buruj in the sky. The Muyassar turns it toward mercy itself: great are the blessings of the Most Merciful, and abundant is His good. Read beside 25:60, the order of the verses is telling. People who asked who ar-Rahman is are answered with what ar-Rahman has given, and the reply is a sky that each of them had looked at all their lives. The rest of this article follows what the commentators say about each of its three gifts.",
            "bn": "তাবারী শুরুর শব্দটির ব্যাখ্যা দেন তাকাদ্দাসার রব্ব বলে: পবিত্র সেই রব, যিনি আকাশে বুরূজ স্থাপন করেছেন। মুয়াসসার একে নিয়ে যায় রহমতের দিকে: রহমানের বরকত বিশাল, তাঁর কল্যাণ অফুরান। ২৫:৬০ আয়াতের পাশে রেখে পড়লে আয়াতের এই ক্রম অর্থবহ হয়ে ওঠে। যারা জানতে চেয়েছিল রহমান কে, তাদের জবাব আসে রহমানের দেওয়া জিনিস দিয়ে। আর সে জবাব এমন এক আকাশ, যা তারা প্রত্যেকে সারা জীবন দেখে এসেছে। এ লেখার বাকি অংশ দেখবে, তিনটি দানের প্রতিটি নিয়ে তাফসীরকারেরা কী বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Great Stars Reading",
          "bn": "বড় নক্ষত্রের ব্যাখ্যা"
        },
        "p": [
          {
            "en": "What are the buruj? Ibn Kathir begins with the view that they are the great stars, al-kawakib al-'izam, and names those who held it: Mujahid, Sa'id ibn Jubayr, Abu Salih, al-Hasan and Qatada. He reads the verse as Allah glorifying Himself and magnifying the beauty of what He created in the sky. Of the views he records, he calls this one the more apparent. The Muyassar takes the same line, glossing buruj as the great stars, and adds that they come with their stations.",
            "bn": "বুরূজ আসলে কী? ইবন কাসীর শুরু করেন এই মত দিয়ে যে, এগুলো বড় বড় নক্ষত্র, আল-কাওয়াকিবুল ইযাম। যাঁরা এ মত দিয়েছেন, তাঁদের নামও বলেন: মুজাহিদ, সাঈদ ইবন জুবাইর, আবু সালিহ, হাসান ও কাতাদা। তাঁর পাঠে আল্লাহ এখানে নিজের মহিমা ঘোষণা করছেন, আর আকাশে যা সৃষ্টি করেছেন তার সৌন্দর্যের মর্যাদা তুলে ধরছেন। তিনি যত মত উল্লেখ করেন, তার মধ্যে এটিকেই বলেন বেশি স্পষ্ট। মুয়াসসারও একই পথে চলে। তার ব্যাখ্যায় বুরূজ হলো বড় বড় নক্ষত্র, সঙ্গে তাদের অবস্থানস্থলগুলো।"
          },
          {
            "en": "At-Tabari carries this view too, with its chains. From Abu Salih: the great stars. From Mujahid: the stars, al-kawakib. From Qatada: the buruj are the stars. Al-Baghawi gives the same reading from al-Hasan, Mujahid and Qatada and adds a reason for the name: the stars were called buruj because they stand out and are plainly seen, li-zuhuriha. On this view the word describes what anyone notices on a clear night, the lights that stand out above the rest, and the verse asks for praise of the One who set them there.",
            "bn": "তাবারীও এ মত এনেছেন, বর্ণনাসূত্রসহ। আবু সালিহ থেকে: বড় বড় নক্ষত্র। মুজাহিদ থেকে: নক্ষত্র, আল-কাওয়াকিব। কাতাদা থেকে: বুরূজ মানে তারকারাজি। বাগাভী একই ব্যাখ্যা আনেন হাসান, মুজাহিদ ও কাতাদা থেকে। সঙ্গে নামের একটা কারণও দেন: নক্ষত্রগুলোকে বুরূজ বলা হয়েছে, কারণ এগুলো স্পষ্ট চোখে পড়ে, লি-যুহূরিহা। এ মতে শব্দটি সেই দৃশ্যের কথা বলে, যা পরিষ্কার রাতে যে কেউ দেখে: বাকিদের ছাড়িয়ে জ্বলজ্বল করা আলোগুলো। আর আয়াত চায়, যিনি সেগুলো ওখানে বসিয়েছেন, তাঁর প্রশংসা করা হোক।"
          }
        ]
      },
      {
        "h": {
          "en": "Palaces Where Guards Keep Watch",
          "bn": "প্রহরীদের প্রাসাদ"
        },
        "p": [
          {
            "en": "A second view takes buruj as palaces, qusur. At-Tabari gives it first, through several chains. 'Atiyya ibn Sa'd said: palaces in the sky, with guards in them. Yahya ibn Rafi' and Ibrahim said: palaces in the sky. Abu Salih, in one of his chains, said: palaces in the sky with guards in them. Ibn Kathir lists the same view from 'Ali and Ibn 'Abbas, Muhammad ibn Ka'b, Ibrahim an-Nakha'i and al-A'mash, and notes that it is also reported from Abu Salih, who is therefore quoted on both sides.",
            "bn": "দ্বিতীয় মতে বুরূজ মানে প্রাসাদ, কুসূর। তাবারী এ মতই আগে আনেন, কয়েকটি সূত্রে। আতিয়্যা ইবন সা'দ বলেছেন: আকাশে কিছু প্রাসাদ, যেখানে প্রহরীরা থাকে। ইয়াহইয়া ইবন রাফি' আর ইবরাহীম বলেছেন: আকাশে প্রাসাদ। আবু সালিহ একটি সূত্রে বলেছেন: আকাশে প্রাসাদ, যাতে প্রহরী আছে। ইবন কাসীর এ মত উল্লেখ করেন আলী (রাঃ), ইবন আব্বাস (রাঃ), মুহাম্মাদ ইবন কা'ব, ইবরাহীম নাখঈ ও আ'মাশ থেকে। তিনি জানান, আবু সালিহ থেকেও এমন বর্ণনা আছে। ফলে আবু সালিহের নাম দুই দিকেই পাওয়া যায়।"
          },
          {
            "en": "Here at-Tabari and Ibn Kathir part ways. At-Tabari judges the palaces reading the more correct of the two, because that is what burj means in the speech of the Arabs. He cites 4:78, wa law kuntum fi burujin mushayyada, even if you were in towers built high, and a line of al-Akhtal: as though it were a Roman burj that a builder raises with gypsum, brick and stone. By burj, he says, the poet meant a palace. Al-Baghawi gives the palaces reading from 'Atiyya al-'Awfi and cites 4:78 as well. Ibn Kathir, as seen, holds the great-stars reading the more apparent. Both judgements stand as their authors made them.",
            "bn": "এখানে এসে তাবারী আর ইবন কাসীর দুই দিকে যান। তাবারীর বিচারে প্রাসাদের ব্যাখ্যাই বেশি সঠিক। কারণ আরবদের ভাষায় বুরজ শব্দের অর্থ এটাই। প্রমাণে তিনি আনেন ৪:৭৮ আয়াত, ওয়া লাও কুনতুম ফী বুরূজিম মুশাইয়াদাহ: যদি তোমরা সুউচ্চ দুর্গেও থাকো। আনেন আখতালের একটি পঙক্তিও: যেন সে এক রোমান বুরজ, যা নির্মাতা গড়ে তোলে চুন, ইট আর পাথরে। তাবারী বলেন, কবি এখানে বুরজ বলতে প্রাসাদই বুঝিয়েছেন। বাগাভী প্রাসাদের ব্যাখ্যা আনেন আতিয়্যা আল-আওফী থেকে, আর তিনিও ৪:৭৮ উদ্ধৃত করেন। অন্যদিকে ইবন কাসীরের কাছে বড় নক্ষত্রের ব্যাখ্যাই বেশি স্পষ্ট, যা আগে দেখা গেছে। দুজনের সিদ্ধান্তই এখানে রাখা হলো, যেভাবে তাঁরা দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Sayings Brought Together",
          "bn": "দুই মতের মিলনবিন্দু"
        },
        "p": [
          {
            "en": "Ibn Kathir then leaves room for the two to meet: unless the great stars are themselves the palaces of the guards, in which case the two sayings come together. He supports this with 67:5, where Allah says He adorned the nearest sky with lamps and made them missiles against the devils, and then quotes the present verse after it. On that reading the same lights do two things at once. They are a beauty for whoever looks up, and they are posts from which the sky is guarded.",
            "bn": "এরপর ইবন কাসীর দুই মত মেলানোর একটা পথ খোলা রাখেন: যদি না বড় নক্ষত্রগুলোই প্রহরীদের প্রাসাদ হয়, তাহলে দুই কথা এক জায়গায় এসে মেলে। এর সমর্থনে তিনি আনেন ৬৭:৫ আয়াত। সেখানে আল্লাহ বলেন, তিনি নিকটতম আকাশকে প্রদীপমালায় সাজিয়েছেন আর সেগুলোকে শয়তানদের প্রতি নিক্ষেপের উপকরণ বানিয়েছেন। তারপরই তিনি এ আয়াত উদ্ধৃত করেন। এ পাঠে একই আলো একসঙ্গে দুই কাজ করে। যে উপরে তাকায়, তার চোখে এগুলো সৌন্দর্য। আবার এগুলোই সেই চৌকি, যেখান থেকে আকাশ পাহারা দেওয়া হয়।"
          },
          {
            "en": "As-Sa'di offers two meanings without choosing: the stars in general, or the stations of the sun and moon, which they enter one station after another. He then explains why either may be called buruj. Towers and fortresses keep a city safe; the stars are like towers set up for guarding, since they are missiles against the devils. Al-Qurtubi glosses buruj simply as manazil, stations, and refers back to his earlier discussion. The same word stands in 15:16 and opens 85:1, but the commentators followed here are those who wrote on this verse.",
            "bn": "সা'দী কোনো একটি বেছে না নিয়ে দুটি অর্থ দেন: সাধারণভাবে সব নক্ষত্র, অথবা সূর্য ও চাঁদের অবস্থানস্থল, যেখানে তারা একটার পর একটায় নামে। তারপর বোঝান, দুটিকেই কেন বুরূজ বলা যায়। শহরকে নিরাপদ রাখে তার বুরুজ আর দুর্গ। নক্ষত্রও তেমনি পাহারার জন্য বসানো বুরুজের মতো, কারণ এগুলো শয়তানদের প্রতি নিক্ষেপের উপকরণ। কুরতুবী বুরূজের অর্থ সংক্ষেপে বলেন মানাযিল, অর্থাৎ অবস্থানস্থল, আর আগের আলোচনার দিকে ইঙ্গিত করেন। একই শব্দ আছে ১৫:১৬ আয়াতে, আর ৮৫:১ শুরুই হয় এ শব্দে। তবে এখানে শুধু সেই তাফসীরকারদের কথাই আনা হয়েছে, যাঁরা এ আয়াত নিয়ে লিখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Zodiac Lore in al-Baghawi",
          "bn": "বাগাভীর বর্ণনায় রাশিচক্র"
        },
        "p": [
          {
            "en": "Al-Baghawi records a further report, from 'Ata from Ibn 'Abbas: the buruj are the twelve signs that are the stations of the seven moving stars. He names them, from Aries, al-hamal, through to Pisces, al-hut. He then sets out which planet each sign is a house of, and how the twelve are shared among four natures, fire, earth, air and water, three to each. It reads as a catalogue, and he attaches no judgement of his own to it.",
            "bn": "বাগাভী আরেকটি বর্ণনা আনেন, আতা থেকে, তিনি ইবন আব্বাস (রাঃ) থেকে: বুরূজ হলো সেই বারোটি রাশি, যা সাতটি চলমান গ্রহের অবস্থানস্থল। তিনি নামগুলো একে একে বলেন, মেষ অর্থাৎ আল-হামাল থেকে মীন অর্থাৎ আল-হূত পর্যন্ত। তারপর জানান, কোন রাশি কোন গ্রহের ঘর। আরও জানান, বারোটি রাশি চারটি প্রকৃতিতে ভাগ হয়েছে: আগুন, মাটি, বাতাস আর পানি, প্রতিটিতে তিনটি করে। পুরোটা পড়ে মনে হয় একটা তালিকা, যার সঙ্গে তিনি নিজের কোনো মন্তব্য জোড়েন না।"
          },
          {
            "en": "That catalogue needs to be read for what it is. Al-Baghawi reports it; he draws no reading of anyone's fate from it, and neither does this article. The verse itself names the buruj as a reason to say tabaraka, a cause of praise for Him who placed them, and the commentators fetched here give them three roles: beauty, guarding, and the measured stations of the lights. None of them turns the sky into a book of fortunes, and the verse offers no foothold for treating it so.",
            "bn": "তালিকাটিকে তার নিজের জায়গাতেই রাখতে হবে। বাগাভী শুধু বর্ণনা করেছেন। কারও ভাগ্য নিয়ে কোনো কথা তিনি এ থেকে টানেননি, এ লেখাও টানছে না। আয়াত নিজে বুরূজের উল্লেখ করেছে তাবারাকা বলার কারণ হিসেবে, যিনি এগুলো বসিয়েছেন তাঁর প্রশংসার উপলক্ষ হিসেবে। এখানে যেসব তাফসীর দেখা হয়েছে, সেগুলো বুরূজকে তিনটি ভূমিকা দেয়: সৌন্দর্য, পাহারা, আর আলোগুলোর মাপা অবস্থানস্থল। তাঁদের কেউই আকাশকে ভাগ্য গণনার খাতা বানাননি। আর আয়াতেও এমন কিছু নেই, যার উপর দাঁড়িয়ে আকাশকে সেভাবে পড়া যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Lamp or Many Lamps",
          "bn": "এক প্রদীপ, না অনেক প্রদীপ"
        },
        "p": [
          {
            "en": "Wa ja'ala fiha sirajan: and placed in it a lamp. At-Tabari reports that the readers of Madina and Basra read siraj, singular, and took it to be the sun; he gives Qatada's gloss, the lamp is the sun. Al-Qurtubi gives the same from Ibn 'Abbas and points to 71:16, and made the sun a lamp. Ibn Kathir calls it the shining sun, which is like a lamp in the world, citing 78:13, and al-Baghawi and as-Sa'di identify the lamp as the sun in the same way.",
            "bn": "ওয়া জা'আলা ফীহা সিরাজা: আর তাতে রেখেছেন এক প্রদীপ। তাবারী জানান, মদীনা ও বসরার কারীগণ পড়েছেন সিরাজ, একবচনে, আর এর অর্থ ধরেছেন সূর্য। এখানে তিনি কাতাদার ব্যাখ্যা আনেন: প্রদীপ মানে সূর্য। কুরতুবী একই কথা আনেন ইবন আব্বাস (রাঃ) থেকে, আর ইঙ্গিত করেন ৭১:১৬ আয়াতের দিকে, যেখানে আছে: আর সূর্যকে বানিয়েছেন প্রদীপ। ইবন কাসীর বলেন, এ হলো উজ্জ্বল সূর্য, যা জগতে প্রদীপের মতো। সঙ্গে উদ্ধৃত করেন ৭৮:১৩ আয়াত। বাগাভী ও সা'দীও প্রদীপ বলতে সূর্যকেই বোঝান।"
          },
          {
            "en": "The readers of Kufa read suruj, lamps, in the plural; al-Qurtubi and al-Baghawi name Hamza and al-Kisa'i among them. At-Tabari explains their sense: He placed stars in it, and they called the stars lamps because people find their way by them. His verdict is that both are well-known readings in the cities, each with a sound meaning, so that whoever reads either reads correctly. Al-Qurtubi records a preference on the other side: Abu 'Ubayd favoured the singular, since if suruj are stars and buruj are stars, the meaning comes out as stars and stars.",
            "bn": "কূফার কারীগণ পড়েছেন সুরুজ, অর্থাৎ বহুবচনে, অনেক প্রদীপ। কুরতুবী ও বাগাভী তাঁদের মধ্যে হামযা ও কিসাঈর নাম বলেন। তাবারী তাঁদের পাঠের অর্থ খুলে বলেন: তিনি তাতে নক্ষত্র রেখেছেন। নক্ষত্রকে তাঁরা প্রদীপ বলেছেন, কারণ মানুষ এগুলো দেখে পথ খুঁজে পায়। তাবারীর সিদ্ধান্ত, দুটিই বিভিন্ন শহরে প্রসিদ্ধ পাঠ, দুটিরই বোধগম্য অর্থ আছে। তাই যে কোনোটি পড়লেই পাঠক সঠিক। কুরতুবী অন্য দিকের একটি পছন্দও উল্লেখ করেন। আবু উবাইদ একবচনকে প্রাধান্য দিতেন। কারণ সুরুজও যদি নক্ষত্র হয় আর বুরূজও নক্ষত্র, তাহলে অর্থ দাঁড়ায় নক্ষত্র আর নক্ষত্র।"
          },
          {
            "en": "Al-Qurtubi also gives what was said on behalf of the plural. An-Nahhas relays that Aban ibn Taghlib said the suruj are the brilliant stars, an-nujum ad-darari, and ath-Tha'labi gives examples such as Venus, Jupiter, Saturn and the two Simaks. The plural then names the brightest stars in particular. Al-Baghawi adds that on the plural reading the moon is already among the lamps, and is named again for a kind of merit it has, as date palms and pomegranates are named after fruit in 55:68 though they are fruit too.",
            "bn": "বহুবচনের পক্ষে যা বলা হয়েছে, কুরতুবী তা-ও আনেন। নাহহাস জানান, আবান ইবন তাগলিব বলেছেন, সুরুজ হলো দীপ্তিমান নক্ষত্ররাজি, আন-নুজূমুদ দারারী। সা'লাবী উদাহরণ দেন শুক্র, বৃহস্পতি, শনি আর দুই সিমাক নক্ষত্রের মতো তারার। এ পাঠে বহুবচন তাহলে বিশেষ করে সবচেয়ে উজ্জ্বল তারাগুলোকে বোঝায়। বাগাভী যোগ করেন, বহুবচনের পাঠে চাঁদ আগেই প্রদীপগুলোর মধ্যে এসে গেছে। তবু তার একটা বিশেষ মর্যাদার কারণে আলাদা করে তার নাম নেওয়া হয়েছে। যেমন ৫৫:৬৮ আয়াতে ফলের পরে খেজুর আর ডালিমের নাম আলাদা করে এসেছে, অথচ এগুলোও ফল।"
          }
        ]
      },
      {
        "h": {
          "en": "Heat in One, Light in Both",
          "bn": "একটিতে তাপ, দুটিতেই আলো"
        },
        "p": [
          {
            "en": "Wa qamaran muniran: and a moon giving light. At-Tabari glosses munir as mudi', shining. Al-Qurtubi says it lights the earth when it rises, and the Muyassar speaks of a sun that gives light and a moon that illumines. As-Sa'di draws the contrast in a few words: the lamp has light and heat in it, and that is the sun; the moon has light in it, not heat. One warms as it lights; the other lights without burning, and both are named in the same breath as gifts.",
            "bn": "ওয়া কামারাম মুনীরা: আর আলো ছড়ানো চাঁদ। তাবারী মুনীরের অর্থ বলেন মুদী, অর্থাৎ দীপ্তিমান। কুরতুবী বলেন, চাঁদ উঠলে পৃথিবীকে আলোকিত করে। মুয়াসসারের ভাষায়, সূর্য আলো দেয় আর চাঁদ আলো ছড়ায়। সা'দী অল্প কথায় পার্থক্যটা দেখান: প্রদীপে আছে আলো আর তাপ দুটোই, আর সেটাই সূর্য। চাঁদে আছে আলো, তাপ নেই। একটি আলো দেয় উষ্ণতার সঙ্গে, অন্যটি আলো দেয় না পুড়িয়ে। আর দুটির নামই একসঙ্গে এসেছে দান হিসেবে।"
          },
          {
            "en": "Ibn Kathir makes a related point. The moon, he says, is shining and bright with another light, of another kind and another order, other than the light of the sun. He cites 10:5, which calls the sun diya' and the moon nur, and the words of Nuh (AS) to his people in 71:15 and 71:16, that Allah placed the moon in the heavens as a light and made the sun a lamp. He is speaking of two kinds of light and the two names the Qur'an gives them. He makes no claim here about where the moon's light comes from, and neither does this article.",
            "bn": "ইবন কাসীরের কথাও কাছাকাছি। তিনি বলেন, চাঁদ উজ্জ্বল ও দীপ্তিমান আরেক আলোয়, যা ভিন্ন প্রকারের, ভিন্ন ধরনের, সূর্যের আলো থেকে আলাদা। প্রমাণে তিনি আনেন ১০:৫ আয়াত, যেখানে সূর্যকে বলা হয়েছে যিয়া আর চাঁদকে নূর। আনেন নূহ (আঃ)-এর কথাও, যা তিনি তাঁর কওমকে বলেছিলেন ৭১:১৫ ও ৭১:১৬ আয়াতে: আল্লাহ আসমানে চাঁদকে বানিয়েছেন আলো, আর সূর্যকে প্রদীপ। ইবন কাসীর এখানে কথা বলছেন দুই রকম আলো আর কুরআনে তাদের দুই নাম নিয়ে। চাঁদের আলো কোথা থেকে আসে, সে বিষয়ে তিনি এখানে কিছু দাবি করেন না। এ লেখাও করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Looking Up Without a Theory",
          "bn": "তত্ত্ব ছাড়াই আকাশ দেখা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an, which treats this verse together with the next, gives a long excursus on old and new theories of the heavens, and its conclusion is modest. What the buruj really are, and whether the stars are fixed in the sky or move through space, are questions on which no basic human need depends, in this world or the next. The repeated mention of these things in the Qur'an, it says, is so that people reflect on their creation and their movements, come to know Him who creates and controls them, and then thank Him.",
            "bn": "মাআরিফুল কুরআন এ আয়াত আর পরের আয়াত একসঙ্গে আলোচনা করে। সেখানে আকাশ নিয়ে পুরোনো ও নতুন নানা তত্ত্বের লম্বা আলোচনা আছে, কিন্তু উপসংহারটা সংযত। বুরূজ আসলে কী, নক্ষত্রগুলো আকাশে গাঁথা নাকি শূন্যে চলমান, এসব প্রশ্নের জবাবের উপর মানুষের কোনো মৌলিক প্রয়োজন নির্ভর করে না, দুনিয়াতেও না, আখিরাতেও না। মাআরিফ বলে, কুরআনে এসবের বারবার উল্লেখ এজন্য যে, মানুষ এগুলোর সৃষ্টি আর গতি নিয়ে ভাববে। তারপর চিনবে সেই সত্তাকে, যিনি এগুলো সৃষ্টি করেন ও চালান। আর শেষে তাঁর শোকর আদায় করবে।"
          },
          {
            "en": "It goes further. The ordinary person, Ma'arif says, needs no astronomy for this: the alternation of day and night, the rising and waning of the moon, and the precision with which they keep their course are enough to show that a Power made them and holds them. It also sets a rule for reading such verses. Where the Qur'an's wording is plain, it is not twisted to fit any theory; where the wording bears two meanings, the one nearer to what is observed is taken. Applying this to the present verse, it notes that sama' can mean the sky itself or everything above us.",
            "bn": "মাআরিফ আরও এগোয়। তার মতে সাধারণ মানুষের এজন্য জ্যোতির্বিদ্যা লাগে না। দিন-রাতের পালাবদল, চাঁদের বাড়া-কমা, আর কতটা নিখুঁতভাবে এগুলো নিজের পথে চলে, এটুকু দেখলেই বোঝা যায়, এক মহাশক্তি এগুলো বানিয়েছেন আর ধরে রেখেছেন। এমন আয়াত পড়ার একটা নিয়মও সে বেঁধে দেয়। কুরআনের ভাষা যেখানে স্পষ্ট, সেখানে কোনো তত্ত্বের সঙ্গে মেলাতে তাকে বাঁকানো হবে না। আর যেখানে শব্দে দুই অর্থের সুযোগ আছে, সেখানে পর্যবেক্ষণের কাছাকাছি অর্থটি নেওয়া হবে। এ আয়াতে নিয়মটি খাটাতে গিয়ে সে দেখায়, সামা শব্দের অর্থ আকাশ নিজেও হতে পারে, আবার আমাদের মাথার উপরের সবকিছুও হতে পারে।"
          },
          {
            "en": "As-Sa'di closes on the same two threads. The dazzling creation, the ordered arrangement and the great beauty of the sky point to the greatness of its Creator in all His attributes, and the benefits it holds for His creatures point to the abundance of His good. No tafsir fetched for this verse attaches a hadith to it. The next verse, 25:62, carries the thought down to the night and day that follow one another, for whoever wishes to remember or to give thanks, so that the look upward ends in remembrance and thanks.",
            "bn": "সা'দী শেষ করেন এই দুই সুতো ধরেই। আকাশের চোখধাঁধানো সৃষ্টি, তার সুশৃঙ্খল ব্যবস্থা আর বিপুল সৌন্দর্য দেখায়, এর স্রষ্টা তাঁর সব গুণে মহান। আর সৃষ্টিজীবের জন্য এতে যত উপকার আছে, তা দেখায় তাঁর কল্যাণ কত অফুরান। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। পরের আয়াত, ২৫:৬২, ভাবনাটিকে নামিয়ে আনে রাত আর দিনে, যা একটার পর একটা আসে তার জন্য, যে উপদেশ নিতে চায় বা শোকর করতে চায়। উপরের দিকে তাকানো এভাবেই গিয়ে শেষ হয় স্মরণ আর শোকরে।"
          }
        ]
      }
    ]
  },
  "25:63": {
    "sections": [
      {
        "h": {
          "en": "A Title Bound to Mercy",
          "bn": "রহমানের নামে পরিচয়"
        },
        "p": [
          {
            "en": "Wa-'ibadu r-Rahman: and the servants of the Most Merciful. Al-Qurtubi places the verse: having told of the polytheists' ignorance and their attacks on the Qur'an and on prophethood, the surah now names Allah's believing servants and their qualities. He attaches them to His servanthood as an honour, as in 17:1. Whoever obeys Allah and fills his hearing, sight, tongue and heart with His command deserves the name; whoever does the opposite falls under 7:179, like cattle, rather more astray.",
            "bn": "ওয়া ইবাদুর রহমান: আর রহমানের বান্দারা। কুরতুবী আয়াতটির জায়গা চিনিয়ে দেন। মুশরিকদের মূর্খতা এবং কুরআন ও নবুওয়াতের বিরুদ্ধে তাদের খোঁচার কথা শেষ করে সূরাটি এবার আল্লাহর মুমিন বান্দাদের নাম নেয়, তুলে ধরে তাঁদের গুণাবলি। কুরতুবীর মতে আল্লাহ তাঁদের নিজের বান্দা বলে সম্বোধন করেছেন সম্মান দিতে, যেমন ১৭:১ আয়াতে। যে আল্লাহর আনুগত্য করে, নিজের কান, চোখ, জিহ্বা আর অন্তরকে তাঁর হুকুমে ব্যস্ত রাখে, এই নাম তারই প্রাপ্য। যে এর উল্টো চলে, সে পড়ে ৭:১৭৯ আয়াতের আওতায়: চতুষ্পদ জন্তুর মতো, বরং তার চেয়েও বেশি পথভ্রষ্ট।"
          },
          {
            "en": "As-Sa'di distinguishes two servanthoods. One is to Allah's lordship, shared by all creation, believer and disbeliever, righteous and wicked, and he cites 19:93: none in the heavens and the earth but comes to the Most Merciful as a servant. The other is servanthood of worship and of His mercy, belonging to His prophets and friends, and that is the one meant here. Al-Baghawi agrees in brief: the best of servants, the annexation marking them out, since all creatures are Allah's servants.",
            "bn": "সা'দী বান্দা হওয়াকে দুই ভাগে ভাগ করেন। একটি হলো আল্লাহর রুবুবিয়্যাতের বান্দা হওয়া। এতে গোটা সৃষ্টি শরিক: মুসলিম-কাফির, নেককার-বদকার সবাই। প্রমাণ হিসেবে তিনি আনেন ১৯:৯৩ আয়াত: আসমান ও যমীনে এমন কেউ নেই, যে রহমানের কাছে বান্দা হয়ে আসবে না। অন্যটি ইবাদত আর তাঁর রহমতের বান্দা হওয়া, যা নবী ও আল্লাহর প্রিয়জনদের বৈশিষ্ট্য। এখানে এটাই উদ্দেশ্য। বাগাভী সংক্ষেপে একই কথা বলেন: এরা শ্রেষ্ঠ বান্দা। সব সৃষ্টিই তো আল্লাহর বান্দা, তাই 'রহমানের' সঙ্গে জুড়ে দেওয়া হয়েছে এদের আলাদা করে চেনাতে।"
          },
          {
            "en": "Why ar-Rahman? As-Sa'di says the name signals that they reached this state through His mercy. Ma'arif al-Qur'an offers, with a perhaps, the hint that servants of the All-Merciful should show mercy in their own conduct. On the grammar, al-Qurtubi reports al-Akhfash taking alladhina as the predicate of an implied they are, and az-Zajjaj allowing the predicate to come at the surah's end, in 25:75. On that reading the whole passage to 25:75 is one sentence about one people.",
            "bn": "রহমান নামটিই কেন? সা'দী বলেন, এ নাম ইঙ্গিত দেয় যে তাঁরা এই অবস্থায় পৌঁছেছেন তাঁর রহমতের বদৌলতে। মাআরিফুল কুরআন 'সম্ভবত' বলে একটি ইশারা দেয়: পরম দয়ালুর বান্দারা নিজেদের আচরণেও দয়া ফুটিয়ে তুলবে। ব্যাকরণের প্রশ্নে কুরতুবী দুটি মত জানান। আখফাশের মতে আল্লাযীনা শব্দটি উহ্য 'তারাই' কথাটির বিধেয়। যাজ্জাজ এটাও সম্ভব মনে করেন যে বিধেয় এসেছে সূরার শেষে, ২৫:৭৫ আয়াতে। সে পাঠে ২৫:৭৫ পর্যন্ত গোটা অংশটি একই মানুষদের নিয়ে একটিমাত্র বাক্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Walking Stands for Living",
          "bn": "হাঁটা মানে গোটা জীবন"
        },
        "p": [
          {
            "en": "Alladhina yamshuna 'ala l-ardi hawnan: who walk upon the earth hawnan. Al-Qurtubi reads yamshuna as an expression for their living, the span of their lives and their dealings. Walking is named because it is the greater part of that, above all since it means moving about the earth, which is to say keeping company with people and mixing with them. The first quality in the portrait, then, is a quality that shows among others.",
            "bn": "আল্লাযীনা ইয়ামশূনা আলাল আরদি হাওনা: যারা যমীনে চলে হাওনভাবে। কুরতুবীর মতে ইয়ামশূনা, অর্থাৎ তারা চলে, কথাটি দিয়ে বোঝানো হয়েছে তাদের জীবনযাপন, আয়ুষ্কাল আর লেনদেন। হাঁটার কথা আলাদা করে এসেছে, কারণ জীবনের বড় অংশ এটাই। তার উপর হাঁটা মানে যমীনে এদিক-ওদিক যাওয়া, আর সেটা মানুষের সঙ্গে ওঠাবসা ও মেলামেশা। ফলে এই ছবির প্রথম গুণটিই এমন, যা ধরা পড়ে অন্যদের মাঝে।"
          },
          {
            "en": "Hawn, al-Qurtubi says, is the verbal noun of hayyin, easy, and belongs to calm and dignity; al-Baghawi gives its sense in the language as gentleness and softness. Ibn Kathir: with calm and dignity, without tyranny or arrogance, and he sets beside it 17:37, do not walk on the earth exultantly. Al-Qurtubi cites the same command as it closes in 31:18: Allah does not love every self-admiring boaster.",
            "bn": "কুরতুবী বলেন, হাওন শব্দটি হাইয়িন, অর্থাৎ সহজ, থেকে আসা ক্রিয়াবাচক বিশেষ্য, আর এর সম্পর্ক প্রশান্তি ও গাম্ভীর্যের সঙ্গে। বাগাভী জানান, ভাষায় এর অর্থ কোমলতা ও নম্রতা। ইবন কাসীরের ব্যাখ্যা: প্রশান্তি ও গাম্ভীর্য নিয়ে, জবরদস্তি বা অহংকার ছাড়া। পাশে তিনি রাখেন ১৭:৩৭ আয়াত: যমীনে দম্ভভরে চলো না। কুরতুবী একই নিষেধ আনেন ৩১:১৮ আয়াত থেকে, যার শেষ কথা: আল্লাহ কোনো দাম্ভিক অহংকারীকে ভালোবাসেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Readings of Hawn",
          "bn": "হাওনের তিন ব্যাখ্যা"
        },
        "p": [
          {
            "en": "At-Tabari gives his own sense first: with forbearance, calm and dignity, not arrogant, not tyrannical, not going about the land in corruption and disobedience to Allah. The interpreters, he says, broadly agreed but differed in emphasis. Some said calm and dignity: he cites this from Mujahid through several chains, from Sa'id and 'Abd ar-Rahman together, from 'Ikrima and from 'Amr al-Mula'i. One chain from Mujahid has forbearance and dignity.",
            "bn": "তাবারী আগে নিজের ব্যাখ্যা দেন: সহনশীলতা, প্রশান্তি ও গাম্ভীর্য নিয়ে চলা। অহংকার নেই, জবরদস্তি নেই, যমীনে ফাসাদ আর আল্লাহর নাফরমানি করে বেড়ানো নেই। তিনি জানান, তাফসীরকারেরা মোটের উপর একমত, তবে জোর দিয়েছেন ভিন্ন জায়গায়। কারও মতে এর অর্থ প্রশান্তি ও গাম্ভীর্য। এ মত তিনি এনেছেন মুজাহিদ থেকে কয়েকটি সূত্রে, সাঈদ ও আবদুর রহমান থেকে একসঙ্গে, ইকরিমা থেকে এবং আমর আল-মুলাঈ থেকে। মুজাহিদের একটি সূত্রে আছে সহনশীলতা ও গাম্ভীর্য।"
          },
          {
            "en": "Others said obedience and humility. Ibn 'Abbas, through 'Ali ibn Abi Talha: with obedience, chastity and humility; through another chain, with obedience. Zayd ibn Aslam said he sought the verse's meaning and found it with no one, until he was told in a dream: those who do not want to cause corruption on earth. Ibn Zayd: they neither lord it over people nor act as tyrants nor corrupt, and he recited 28:83.",
            "bn": "অন্যদের মতে এর অর্থ আনুগত্য ও বিনয়। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেন: আনুগত্য, পবিত্রতা ও বিনয় নিয়ে। আরেক সূত্রে শুধু আনুগত্যের কথা। যায়দ ইবন আসলাম বলেন, আয়াতটির ব্যাখ্যা তিনি খুঁজেছিলেন, কারও কাছে পাননি। শেষে স্বপ্নে তাঁকে বলা হলো: এরা তারা, যারা যমীনে ফাসাদ ঘটাতে চায় না। ইবন যায়দ বলেন: তারা মানুষের উপর বড়াই করে না, জুলুম করে না, ফাসাদও ছড়ায় না। এ কথা বলে তিনি তিলাওয়াত করেন ২৮:৮৩ আয়াত।"
          },
          {
            "en": "A third group read it as forbearance. Al-Hasan: forbearing, and if treated ignorantly they do not act ignorantly; 'Ikrima: forbearing; al-Hasan again, through Ma'mar: learned and forbearing. Al-Baghawi adds Muhammad ibn al-Hanafiyya: people of dignity and chastity who do not act foolishly, and are forbearing when others do. Al-Qurtubi calls all these meanings close to each other, gathered by knowledge of Allah and fear of Him.",
            "bn": "তৃতীয় দলের মতে এর অর্থ সহনশীলতা। হাসান বসরী বলেন: তারা সহনশীল, কেউ তাদের সঙ্গে মূর্খের মতো আচরণ করলে তারা পাল্টা মূর্খতা করে না। ইকরিমা বলেন: সহনশীল। মা'মারের সূত্রে হাসান বলেন: জ্ঞানী ও সহনশীল। বাগাভী যোগ করেন মুহাম্মাদ ইবনুল হানাফিয়্যার কথা: তারা গাম্ভীর্য ও সংযমের মানুষ, নির্বোধের মতো আচরণ করে না, আর কেউ তা করলে ধৈর্য ধরে। কুরতুবী বলেন, এসব অর্থ একে অপরের কাছাকাছি। সবগুলোকে এক করে আল্লাহকে জানা আর তাঁকে ভয় করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Not the Shuffle of the Sick",
          "bn": "রোগীর মতো ধুঁকে চলা নয়"
        },
        "p": [
          {
            "en": "Ibn Kathir closes off a misreading. The verse does not mean walking like the sick, an affected slowness put on for show, for the master of the children of Adam ﷺ walked as though descending a slope, as though the earth were folded up for him. Some of the early generations, he says, disliked a feeble, affected walk, and it is reported that 'Umar saw a young man walking slowly and asked whether he was ill.",
            "bn": "ইবন কাসীর একটি ভুল বোঝাবুঝির পথ বন্ধ করে দেন। আয়াতের অর্থ রোগীর মতো হাঁটা নয়, লোক দেখানোর জন্য বানানো ধীরগতিও নয়। আদম সন্তানদের সরদার ﷺ হাঁটতেন যেন ঢালু পথ বেয়ে নামছেন, যেন যমীন তাঁর জন্য গুটিয়ে আসছে। ইবন কাসীর জানান, পূর্বসূরিদের কেউ কেউ দুর্বলতার ভান করে কৃত্রিমভাবে হাঁটা অপছন্দ করতেন। বর্ণিত আছে, উমর (রাঃ) এক যুবককে খুব ধীরে হাঁটতে দেখে জিজ্ঞেস করেছিলেন, সে অসুস্থ কি না।"
          },
          {
            "en": "When the youth said no, Ibn Kathir reports, 'Umar took his whip to him and told him to walk with strength. Ma'arif al-Qur'an carries the same report and draws the rule: hawn here means humility, modesty and decorum, not a very slow walk, which goes against the Sunnah when there is no need for it. The elders, it says, counted the put-on gait of a sick man as a sham and disliked it.",
            "bn": "ইবন কাসীরের বর্ণনায়, যুবক 'না' বলার পর উমর (রাঃ) তার দিকে চাবুক তোলেন এবং শক্তি নিয়ে হাঁটতে বলেন। মাআরিফুল কুরআনও ঘটনাটি এনেছে এবং তা থেকে একটি নিয়ম টেনেছে। এখানে হাওন মানে বিনয়, শালীনতা ও ভদ্রতা। অতি ধীরে হাঁটা এর অর্থ নয়, বরং প্রয়োজন ছাড়া তেমন হাঁটা সুন্নাহর পরিপন্থী। মাআরিফ জানায়, পূর্বসূরিরা রোগীর মতো বানানো চালকে ভান বলে গণ্য করতেন এবং অপছন্দ করতেন।"
          },
          {
            "en": "Al-Qurtubi, quoting Ibn 'Atiyya, presses the point. A faction tied hawn to the walk itself; to take it as describing the gait alone is false, Ibn 'Atiyya says, for many a man walks softly and slowly and is a grey wolf. Al-Qurtubi adds a poet's line against pretenders to religion: all of them walk slowly, all of them hunting prey. For Ibn 'Atiyya, the walker's character should be hawn, matching his gait.",
            "bn": "কুরতুবী ইবন আতিয়্যার উদ্ধৃতি দিয়ে কথাটা আরও স্পষ্ট করেন। একটি দল হাওনকে শুধু হাঁটার ধরনের সঙ্গে বেঁধেছিল। ইবন আতিয়্যা বলেন, একে কেবল চলার ভঙ্গি ধরা ভুল। কত মানুষ নরম পায়ে ধীরে হাঁটে, অথচ ভেতরে সে ধূসর নেকড়ে! ধর্মের ভেক ধরা লোকদের নিন্দায় এক কবির পঙক্তিও কুরতুবী আনেন: সবাই হাঁটে ধীরে ধীরে, সবাই খোঁজে শিকার। ইবন আতিয়্যার মতে আসল কথা হলো, পথিকের চরিত্রও হবে হাওন, তার চলার মতোই।"
          },
          {
            "en": "The opposite fault is named too. Al-Qurtubi cites az-Zuhri, that fast walking takes away the radiance of the face, and Ibn 'Atiyya's comment that az-Zuhri meant hard rushing, since it spoils dignity, and that the good lies in the middle. 'Umar himself, al-Qurtubi notes, walked quickly by nature and not by affectation. Calm, on these readings, is a matter of the self before it is a matter of the feet.",
            "bn": "উল্টো দিকের দোষের কথাও আছে। কুরতুবী যুহরীর কথা আনেন: দ্রুত হাঁটা চেহারার উজ্জ্বলতা কেড়ে নেয়। ইবন আতিয়্যা এর ব্যাখ্যায় বলেন, যুহরী বুঝিয়েছেন হুড়মুড় করে ছোটা, কারণ তাতে গাম্ভীর্য নষ্ট হয়। ভালো থাকে মাঝামাঝিতে। কুরতুবী আরও জানান, উমর (রাঃ) নিজে দ্রুত হাঁটতেন স্বভাবগতভাবে, কৃত্রিমভাবে নয়। এসব ব্যাখ্যায় প্রশান্তি আগে মনের ব্যাপার, পায়ের ব্যাপার পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Prophet Walked",
          "bn": "নবী ﷺ-এর হাঁটার ধরন"
        },
        "p": [
          {
            "en": "No narration in the fetched tafsirs is attached to this verse as the occasion of its revelation. Both phrases Ibn Kathir uses for the Prophet's ﷺ walk appear in at-Tirmidhi. Abu Hurayrah said (3648): \"I have not seen anything more beautiful than the Messenger of Allah (ﷺ). It was as if the sun flowed upon his face. And I have not seen anyone quicker in his walking than the Messenger of Allah (ﷺ). It was as if the earth was made easy for him. We would be exerting ourselves while he would not be struggling.\" At-Tirmidhi grades it gharib.",
            "bn": "সংগৃহীত তাফসীরগুলোতে এ আয়াতের শানে নুযূল হিসেবে কোনো বর্ণনা যুক্ত নেই। নবী ﷺ-এর হাঁটা বোঝাতে ইবন কাসীর যে দুটি উপমা ব্যবহার করেছেন, দুটিই তিরমিযীতে আছে। আবু হুরায়রা (রাঃ) বলেন (৩৬৪৮): \"আল্লাহর রাসূল ﷺ-এর চেয়ে সুন্দর কিছু আমি দেখিনি। মনে হতো যেন সূর্য তাঁর চেহারায় বয়ে চলেছে। আর আল্লাহর রাসূল ﷺ-এর চেয়ে দ্রুত হাঁটতে আমি কাউকে দেখিনি। মনে হতো যেন যমীন তাঁর জন্য সহজ করে দেওয়া হয়েছে। আমরা প্রাণপণ চেষ্টা করতাম, অথচ তাঁর কোনো কষ্টই হতো না।\" তিরমিযী একে গরীব বলেছেন।"
          },
          {
            "en": "The other phrase comes from 'Ali, inside a longer description of the Prophet's ﷺ appearance that at-Tirmidhi grades hasan sahih (3637): \"whenever he walked, he leaned forward as if he was going down a decline.\" Ibn Kathir then defines hawn itself by a saying on coming to prayer, which al-Bukhari records from Abu Hurayrah (908): \"If the prayer is started do not run for it but just walk for it calmly and pray whatever you get, and complete whatever is missed.\" These are general narrations, not attached to this verse.",
            "bn": "অন্য উপমাটি এসেছে আলী (রাঃ) থেকে, নবী ﷺ-এর চেহারা-গড়নের একটি দীর্ঘ বর্ণনার ভেতরে। তিরমিযী একে হাসান সহীহ বলেছেন (৩৬৩৭): \"তিনি যখন হাঁটতেন, সামনের দিকে ঝুঁকে হাঁটতেন, যেন ঢালু পথ বেয়ে নামছেন।\" এরপর ইবন কাসীর হাওন শব্দটিরই সংজ্ঞা দেন নামাযে আসা নিয়ে একটি হাদীস দিয়ে। বুখারী সেটি এনেছেন আবু হুরায়রা (রাঃ) থেকে (৯০৮): \"নামায শুরু হয়ে গেলে তার জন্য দৌড়ে এসো না, বরং শান্তভাবে হেঁটে এসো। যতটুকু পাও আদায় করো, আর যা ছুটে গেছে তা পূর্ণ করে নাও।\" এগুলো সাধারণ বর্ণনা, এ আয়াতের সঙ্গে যুক্ত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Hasan on the Humbled",
          "bn": "হাসান বসরীর চোখে বিনয়ী"
        },
        "p": [
          {
            "en": "Al-Hasan al-Basri's description, which at-Tabari and Ibn Kathir both carry through Ibn al-Mubarak, is the fullest portrait in the sources. The believers, he said, are a humbled people: by Allah, their hearing, sight and limbs are humbled, until one would think them sick, though they are healthy; in at-Tabari's wording, until the ignorant one thinks them sick, and they are healthy of heart. Fear has entered them as it has entered no one else.",
            "bn": "হাসান বসরীর একটি বর্ণনা তাবারী ও ইবন কাসীর দুজনেই এনেছেন ইবনুল মুবারকের সূত্রে। সূত্রগুলোর মধ্যে এটাই এই মানুষদের সবচেয়ে পূর্ণ ছবি। তিনি বলেন, মুমিনরা বিনয়ে নত এক দল। আল্লাহর কসম, তাদের কান, চোখ আর অঙ্গপ্রত্যঙ্গ নত হয়ে থাকে। দেখে মনে হয় তারা অসুস্থ, অথচ তারা সুস্থ। তাবারীর ভাষ্যে: মূর্খ লোক তাদের রোগী ভাবে, অথচ তাদের অন্তর সুস্থ। আসলে তাদের ভেতরে এমন ভয় ঢুকেছে, যা আর কারও ভেতরে ঢোকেনি।"
          },
          {
            "en": "Their knowledge of the Hereafter held them back from the world, al-Hasan went on, and so they said, in the words of 35:34, praise be to Allah who has removed grief from us. Nothing they did to seek Paradise seemed great to them; fear of the Fire made them weep. At-Tabari files this under the verse's second half, Ibn Kathir under its first. Al-Hasan called this their day, and al-Baghawi has him then reciting 25:64 as their night.",
            "bn": "হাসান আরও বলেন, আখিরাতের জ্ঞান তাদের দুনিয়া থেকে ফিরিয়ে রেখেছে। তাই তারা বলেছে ৩৫:৩৪ আয়াতের ভাষায়: সব প্রশংসা আল্লাহর, যিনি আমাদের থেকে দুঃখ দূর করেছেন। জান্নাত পেতে যা করেছে, তার কিছুই তাদের চোখে বড় মনে হয়নি। জাহান্নামের ভয় তাদের কাঁদিয়েছে। তাবারী কথাটি রেখেছেন আয়াতের দ্বিতীয় অংশের অধীনে, ইবন কাসীর প্রথম অংশের অধীনে। হাসান একে বলেছেন তাদের দিনের বর্ণনা। বাগাভীর বর্ণনায় এরপর তিনি ২৫:৬৪ আয়াত পড়ে বলেন, এ তাদের রাতের বর্ণনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Who the Jahilun Are",
          "bn": "জাহিলুন কারা"
        },
        "p": [
          {
            "en": "Wa idha khatabahumu l-jahiluna: and when the jahilun address them. At-Tabari: those ignorant of Allah, speaking to them in words they dislike. Ibn Kathir: when the ignorant behave foolishly toward them with evil. Al-Baghawi: the foolish, with what they dislike; al-Muyassar: the ignorant and foolish, with harm. As-Sa'di reads it from the grammar as an address of ignorance. Ma'arif al-Qur'an says the word covers anyone who behaves as the ignorant do, even a learned man.",
            "bn": "ওয়া ইযা খাতাবাহুমুল জাহিলূন: আর জাহিলরা যখন তাদের সম্বোধন করে। তাবারীর ব্যাখ্যা: আল্লাহ সম্পর্কে অজ্ঞ লোকেরা, যারা তাদের এমন কথা বলে যা তারা অপছন্দ করে। ইবন কাসীর বলেন: মূর্খরা যখন তাদের সঙ্গে মন্দ কথায় বেয়াদবি করে। বাগাভীর মতে নির্বোধরা, অপ্রিয় কথা দিয়ে; মুয়াসসারের মতে অজ্ঞ ও নির্বোধ লোকেরা, কষ্ট দিয়ে। সা'দী ব্যাকরণ থেকে বলেন, এটা মূর্খতাপূর্ণ সম্বোধন। মাআরিফুল কুরআনের মতে শব্দটি তাকেও বোঝায়, যে মূর্খের মতো আচরণ করে, যদিও সে জ্ঞানী।"
          },
          {
            "en": "The verse describes how a people answer whoever addresses them in ignorance. It licenses nothing against any living person or community: it gives nobody the right to label a neighbour, a sect or a nation as the jahilun and treat them with contempt. On Ma'arif's reading the word names a way of behaving, not a class of people, and the verse's demand falls wholly on whoever answers: what to say, not whom to despise.",
            "bn": "আয়াতটি বর্ণনা দেয়, এক দল মানুষ মূর্খতাপূর্ণ সম্বোধনের জবাব কীভাবে দেয়। আজকের কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। প্রতিবেশী, কোনো দল বা কোনো জাতিকে 'জাহিলুন' তকমা দিয়ে তুচ্ছ করার অধিকার এ আয়াত কাউকে দেয়নি। মাআরিফের পাঠে শব্দটি কোনো শ্রেণির নাম নয়, এক ধরনের আচরণের নাম। আয়াতের দাবি পুরোটাই জবাবদাতার উপর: কী বলতে হবে, সেটা তাকে বলা হয়েছে, কাকে তুচ্ছ করতে হবে তা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Five Ways to Read Salama",
          "bn": "সালামা শব্দের পাঁচ পাঠ"
        },
        "p": [
          {
            "en": "Qalu salama: they say salaman. Mujahid: right speech, sadad, which al-Qurtubi expands as a word that turns the ignorant away with gentleness; Sa'id ibn Jubayr, in Ibn Kathir: they returned a kind word. At-Tabari joins the two: they answered with what is kind in speech and right in address. A second reading makes it their own safety: Muqatil ibn Hayyan, in al-Baghawi, words in which they stay safe from sin.",
            "bn": "কালূ সালামা: তারা বলে সালাম। মুজাহিদের মতে এর অর্থ সাদাদ, অর্থাৎ সঠিক কথা। কুরতুবী একে খুলে বলেন: এমন কথা, যা দিয়ে মূর্খকে নরমভাবে সরিয়ে দেওয়া যায়। ইবন কাসীরের বর্ণনায় সাঈদ ইবন জুবায়র বলেন: তারা ভালো কথা দিয়ে জবাব দেয়। তাবারী দুটিকে এক করেন: তারা জবাব দেয় সদয় কথায়, সঠিক সম্বোধনে। দ্বিতীয় পাঠে শব্দটি তাদের নিজেদের নিরাপত্তা। বাগাভীর বর্ণনায় মুকাতিল ইবন হাইয়ান বলেন: এমন কথা, যাতে তারা গুনাহ থেকে নিরাপদ থাকে।"
          },
          {
            "en": "As-Sa'di and al-Muyassar say the same: safe from sin, and safe from meeting the ignorant with ignorance. A third reading sets the greeting aside: al-Baghawi gives al-Hasan's gloss, forbearing, with the note that the familiar salam is not meant, and Ma'arif al-Qur'an agrees. Yet al-Baghawi also reports from al-Hasan that it means they greeted them, citing 28:55, peace be upon you. Al-Qurtubi records a group who would say salam in that very word.",
            "bn": "সা'দী ও মুয়াসসারও একই কথা বলেন: গুনাহ থেকে নিরাপদ, আর মূর্খতার জবাব মূর্খতা দিয়ে দেওয়া থেকেও নিরাপদ। তৃতীয় পাঠ পরিচিত সালামকে বাদ রাখে। বাগাভী হাসান বসরীর ব্যাখ্যা আনেন: তারা সহনশীল। সঙ্গে মন্তব্য জুড়ে দেন যে এখানে প্রচলিত সালাম উদ্দেশ্য নয়। মাআরিফুল কুরআনও তা-ই বলে। অথচ বাগাভী হাসান থেকেই আরেকটি বর্ণনা আনেন: অর্থ হলো তারা সালাম দিয়েছে। প্রমাণ ২৮:৫৫ আয়াত: তোমাদের প্রতি সালাম। কুরতুবী জানান, একটি দলের মতে মূর্খকে ঠিক এই শব্দেই সালাম বলা উচিত।"
          },
          {
            "en": "The fifth reading is disengagement. An-Nahhas, in al-Qurtubi, says the word comes not from taslim, greeting, but from tasallum: the Arabs say salaman, meaning I am clear of you. Sibawayh glosses it: no good and no evil between us and you. Al-Qurtubi tells how al-Khalil declined a meal from a desert scholar, who replied salaman; a bystander explained it as a parting with neither good nor evil, and al-Khalil recognised the verse.",
            "bn": "পঞ্চম পাঠ হলো সম্পর্ক ছিন্ন করে সরে আসা। কুরতুবীর উদ্ধৃতিতে নাহহাস বলেন, শব্দটি তাসলীম, অর্থাৎ সালাম দেওয়া, থেকে নয়, এসেছে তাসাল্লুম থেকে। আরবরা সালামান বলে বোঝায়: তোমার থেকে আমি মুক্ত। সীবাওয়াইহের ব্যাখ্যা: আমাদের আর তোমাদের মাঝে ভালো-মন্দ কিছুই নেই। কুরতুবী একটি ঘটনা বলেন। খলীল এক মরুবাসী আলিমের খাবারের দাওয়াত ফিরিয়ে দিলে তিনি বললেন: সালামান। পাশের একজন বুঝিয়ে দিল, এর মানে ভালো-মন্দহীন বিদায়। খলীল তখন আয়াতটি চিনতে পারলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Abrogated or Still Binding",
          "bn": "রহিত, নাকি এখনও বহাল"
        },
        "p": [
          {
            "en": "Was this answer abrogated once fighting was commanded? Al-Baghawi reports al-Kalbi and Abu l-'Aliya: this was before the command to fight, then the verse of fighting abrogated it. Al-Qurtubi states a narrower view: the verse came before the verse of the sword, what concerned the disbelievers was abrogated, and its manners remain among Muslims until the Day of Resurrection. An-Nahhas knows of no other verse where Sibawayh spoke of abrogation.",
            "bn": "লড়াইয়ের হুকুম আসার পর কি এই জবাব রহিত হয়ে গেছে? বাগাভী কালবী ও আবুল আলিয়ার মত জানান: এটা লড়াইয়ের নির্দেশের আগের কথা, পরে লড়াইয়ের আয়াত একে রহিত করেছে। কুরতুবী একটি সীমিত মত তুলে ধরেন: আয়াতটি তরবারির আয়াতের আগের। কাফিরদের সঙ্গে সংশ্লিষ্ট অংশটুকু রহিত, কিন্তু এর আদব মুসলিমদের মাঝে কিয়ামত পর্যন্ত বহাল। নাহহাস বলেন, সীবাওয়াইহ রহিত হওয়ার কথা বলেছেন বলে এই আয়াত ছাড়া আর কোথাও তাঁর জানা নেই।"
          },
          {
            "en": "Sibawayh reasoned that Muslims were never commanded to greet the polytheists, so salam here means safety. Al-Mubarrad said he erred and should have said they were not yet commanded to fight them. Ibn al-'Arabi answered that they were neither commanded nor forbidden to greet them, but told to pardon, and that the Prophet ﷺ would greet them at their gatherings without compromising. Al-Qurtubi finds this closer to the Sunnah and sees no need to claim abrogation. The article takes no side.",
            "bn": "সীবাওয়াইহের যুক্তি ছিল, মুসলিমদের কখনো মুশরিকদের সালাম দিতে বলা হয়নি, তাই এখানে সালাম মানে নিরাপত্তা। মুবাররাদ বলেন, তিনি ভুল করেছেন। তাঁর বলা উচিত ছিল, তখনও তাদের সঙ্গে লড়াইয়ের হুকুম আসেনি। ইবনুল আরাবীর জবাব: তখন সালাম দেওয়ার হুকুমও ছিল না, নিষেধও ছিল না, বরং ক্ষমা করতে বলা হয়েছিল। নবী ﷺ তাদের মজলিসে গিয়ে সালাম দিতেন, তবে আপস করতেন না। কুরতুবীর মতে এ মত সুন্নাহর বেশি কাছাকাছি, তাই রহিত দাবির প্রয়োজন নেই। এ লেখা কোনো পক্ষ নিচ্ছে না।"
          }
        ]
      }
    ]
  },
  "25:64": {
    "sections": [
      {
        "h": {
          "en": "After the Day, the Night",
          "bn": "দিনের পরে রাতের ছবি"
        },
        "p": [
          {
            "en": "Wa-lladhina yabituna li-rabbihim sujjadan wa qiyama: and those who pass the night for their Lord, prostrating and standing. Five words in Arabic, and the second trait in the portrait of 'ibad ar-Rahman, the servants of the Most Merciful, that opens at 25:63. That verse shows them by day, walking on the earth gently and answering the ignorant with words of peace. This verse follows them indoors after dark. Ibn Kathir's abridged commentary marks the turn in a single line: having described their days, Allah says that their nights are the best of nights.",
            "bn": "ওয়াল্লাযীনা ইয়াবীতূনা লিরাব্বিহিম সুজ্জাদাঁও ওয়া কিয়ামা: আর যারা তাদের রবের উদ্দেশে রাত কাটায় সিজদায় ও দাঁড়িয়ে। আরবিতে মাত্র পাঁচটি শব্দ। ২৫:৬৩ আয়াতে ইবাদুর রহমান, অর্থাৎ পরম দয়াময়ের বান্দাদের যে ছবি শুরু হয়েছে, এটি তার দ্বিতীয় বৈশিষ্ট্য। সেই আয়াত তাদের দেখায় দিনের আলোয়: জমিনে তারা নম্রভাবে চলে, অজ্ঞরা কথা বলতে এলে শান্তির কথা বলে জবাব দেয়। এই আয়াত অন্ধকার নামার পর তাদের পিছু পিছু ঘরে ঢোকে। ইবন কাসীরের সংক্ষিপ্ত তাফসীর মোড়টা ধরিয়ে দেয় এক বাক্যে: দিনের বর্ণনা শেষে আল্লাহ জানান, তাদের রাতগুলো সবচেয়ে উত্তম রাত।"
          },
          {
            "en": "Ma'arif al-Qur'an, which counts the traits differently, heads this verse 'The Fourth Characteristic' and reads the day and the night as one life: these servants spend both in submission to Allah, by day teaching and spreading the religion and striving in His way, by night praying before Him. The list runs on to 25:77. Repentance in 25:70, refusing falsehood in 25:72 and the prayer for family in 25:74 each have an article of their own; this one stays with the five words about the night.",
            "bn": "মাআরিফুল কুরআন বৈশিষ্ট্যগুলো গোনে অন্যভাবে, তাই সেখানে এ আয়াতের শিরোনাম 'চতুর্থ বৈশিষ্ট্য'। দিন আর রাতকে সে পড়ে একটি জীবনের দুই অংশ হিসেবে। এই বান্দারা দুটোই কাটায় আল্লাহর আনুগত্যে: দিনে দ্বীন শেখায়, ছড়িয়ে দেয়, আল্লাহর পথে সংগ্রাম করে; রাতে তাঁর সামনে নামাজে দাঁড়ায়। তালিকাটা চলে ২৫:৭৭ পর্যন্ত। ২৫:৭০-এর তওবা, ২৫:৭২-এর মিথ্যা থেকে দূরে থাকা আর ২৫:৭৪-এর পরিবারের জন্য দোয়া, প্রতিটির আলাদা প্রবন্ধ আছে। এখানে কথা কেবল রাত নিয়ে ওই পাঁচটি শব্দের।"
          }
        ]
      },
      {
        "h": {
          "en": "When Night Overtakes a Man",
          "bn": "রাত যখন কাউকে পেয়ে বসে"
        },
        "p": [
          {
            "en": "Everything turns on the verb. Al-Qurtubi quotes the grammarian al-Zajjaj: bata al-rajulu yabitu is said when night overtakes a man, whether he sleeps or does not. Al-Baghawi gives the same definition in nearly the same words and adds an everyday example, bata fulanun qaliqan, so-and-so passed the night restless. The verb, then, does not mean sleeping, and it does not mean staying awake. It names the night as the stretch of time a person is in, and leaves the state to the words that follow it.",
            "bn": "সব কিছু ঘোরে ক্রিয়াটিকে ঘিরে। কুরতুবী ব্যাকরণবিদ যাজ্জাজের কথা উদ্ধৃত করেন: 'বাতার রাজুলু ইয়াবীতু' বলা হয় তখন, যখন রাত কাউকে পেয়ে বসে, সে ঘুমাক বা না ঘুমাক। বাগাভী প্রায় একই ভাষায় একই সংজ্ঞা দেন, সঙ্গে দেন রোজকার কথার একটা নমুনা: 'বাতা ফুলানুন কালিকান', অমুক রাতটা কাটিয়েছে অস্থির হয়ে। তাহলে ক্রিয়াটির মানে ঘুমানোও নয়, জেগে থাকাও নয়। এটুকুই জানায় যে মানুষটা রাতের ভেতরে আছে। কোন অবস্থায় আছে, তা বলে দেয় পরের শব্দগুলো।"
          },
          {
            "en": "Al-Qurtubi's witness for the usage is a line of the poet Zuhayr: fa-bitna qiyaman 'inda ra'si jawadina, so we passed the night standing at the head of our horse, the horse struggling to get free of us and we struggling with it. The words are almost the verse's own, bata with qiyam, yet the scene is a night spent tending an animal, with nothing to do with worship. What turns the same grammar into a picture of devotion is the phrase li-rabbihim and the posture set beside standing.",
            "bn": "এ ব্যবহারের সাক্ষী হিসেবে কুরতুবী আনেন কবি যুহাইরের একটি চরণ: 'ফাবিতনা কিয়ামান ইনদা রা'সি জাওয়াদিনা', আমরা রাত কাটালাম আমাদের ঘোড়ার মাথার কাছে দাঁড়িয়ে; ঘোড়াটা ছুটে যেতে চায়, আমরা তাকে সামলাতে থাকি। শব্দগুলো প্রায় আয়াতেরই, বাতা আর কিয়াম। অথচ দৃশ্যটা একটা পশু সামলে রাত পার করার, ইবাদতের সঙ্গে তার কোনো সম্পর্ক নেই। একই ব্যাকরণকে ইবাদতের ছবিতে বদলে দেয় 'লিরাব্বিহিম' কথাটি, আর দাঁড়ানোর পাশে বসানো সিজদা।"
          },
          {
            "en": "Read with that definition, the verse says something precise. It does not say these servants never sleep, and none of the commentaries fetched for it makes that claim. It says that when night overtakes them, it finds them in two postures and turned in one direction. At-Tabari's paraphrase names the activity outright, yusalluna lillah, they pray to Allah, so the state described by sujjadan wa qiyama is prayer, and not wakefulness for its own sake or the restlessness of al-Baghawi's example.",
            "bn": "এই সংজ্ঞা মাথায় রেখে পড়লে আয়াতের দাবিটা খুব নির্দিষ্ট। আয়াত বলে না যে এই বান্দারা কখনো ঘুমায় না, আর এ আয়াতের জন্য সংগৃহীত কোনো তাফসীরও তা বলে না। আয়াত বলে, রাত যখন তাদের পেয়ে বসে, তখন তাদের পাওয়া যায় দুটি ভঙ্গিতে, একটিমাত্র দিকে মুখ করে। তাবারীর ব্যাখ্যা কাজটার নাম সরাসরি বলে দেয়: 'ইউসাল্লূনা লিল্লাহ', তারা আল্লাহর উদ্দেশে নামাজ পড়ে। তাই সুজ্জাদাঁও ওয়া কিয়ামা যে অবস্থার বর্ণনা, তা নামাজ। নিছক জেগে থাকা নয়, বাগাভীর উদাহরণের অস্থিরতাও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "On Their Faces, On Their Feet",
          "bn": "কখনো মুখ মাটিতে, কখনো পায়ে ভর"
        },
        "p": [
          {
            "en": "At-Tabari's full sentence adds how the prayer moves: they alternate, yurawihuna, between prostration and standing in their prayer. The verb pictures the two postures taking turns through the night rather than one held throughout. He also explains the form of the second word: qiyam is the plural of qa'im, one who stands, just as siyam is the plural of sa'im, one who fasts. Al-Baghawi spells out the bodies behind the words: sujjadan, on their faces; qiyaman, on their feet.",
            "bn": "তাবারীর পুরো বাক্যে আরও আছে নামাজটা কীভাবে এগোয়: তারা নামাজের ভেতরে সিজদা আর দাঁড়ানোর মধ্যে পালা বদল করে, 'ইউরাবিহূনা'। এ ক্রিয়া দেখায়, ভঙ্গি দুটি সারা রাত পালা করে আসে, কোনো একটিকে সারাক্ষণ ধরে রাখা হয় না। দ্বিতীয় শব্দটির গঠনও তিনি বুঝিয়ে দেন: 'কিয়াম' হলো 'কায়িম' অর্থাৎ দাঁড়ানো মানুষের বহুবচন, যেমন 'সিয়াম' হলো 'সায়িম' অর্থাৎ রোজাদারের বহুবচন। শব্দের আড়ালের শরীরটা খুলে দেখান বাগাভী: সুজ্জাদান মানে মুখের উপর, কিয়ামান মানে পায়ের উপর।"
          },
          {
            "en": "Prostration comes first in the verse, though a prayer begins standing. None of the commentaries fetched for this verse stops to explain the order, and this article will not supply a reason they do not give. One observation can be made from the text alone. Ibn Kathir cites 39:9 beside this verse, and there the one devoted through the hours of the night is described as sajidan wa qa'iman, prostrating and standing, in the same order. Whatever the order carries, it is not peculiar to this verse.",
            "bn": "নামাজ শুরু হয় দাঁড়িয়ে, অথচ আয়াতে আগে এসেছে সিজদা। এ আয়াতের জন্য সংগৃহীত তাফসীরগুলোর কোনোটিই এই ক্রমের ব্যাখ্যা দিতে থামে না। তাঁরা যে কারণ বলেননি, এ প্রবন্ধও তা বানিয়ে বলবে না। শুধু আয়াতের পাঠ থেকে একটা কথা বলা যায়। ইবন কাসীর এ আয়াতের পাশে ৩৯:৯ উদ্ধৃত করেন। সেখানে রাতের প্রহরগুলোতে আনুগত্যে মগ্ন মানুষটির বর্ণনা 'সাজিদান ওয়া কায়িমান', সিজদারত ও দাঁড়ানো, ঠিক এই ক্রমেই। ক্রমটির তাৎপর্য যা-ই হোক, তা কেবল এই আয়াতের বৈশিষ্ট্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "An Audience of One",
          "bn": "দর্শক কেবল একজন"
        },
        "p": [
          {
            "en": "Li-rabbihim, for their Lord, is where the Muyassar and as-Sa'di put their weight. Both gloss the verse in almost the same words: they pray much at night, mukhlisina fiha li-rabbihim, sincere in it to their Lord, mutadhallilina lahu, humbling themselves before Him. The Muyassar adds that the humbling is by prostrating and standing, so the postures are themselves the lowering of the self. Ibn 'Abbas's phrase, reported by al-Qurtubi and al-Baghawi, says the same with another preposition: such a person has passed the night lillah, for Allah.",
            "bn": "'লিরাব্বিহিম', তাদের রবের উদ্দেশে, এই কথাটিতেই জোর দেন মুয়াসসার আর সা'দী। দুজনের ব্যাখ্যা প্রায় হুবহু এক: তারা রাতে বেশি বেশি নামাজ পড়ে, তাতে থাকে রবের জন্য ইখলাস, আর থাকে তাঁর সামনে নিজেকে ছোট করে দেওয়া। মুয়াসসার যোগ করে, এই বিনয় প্রকাশ পায় সিজদা আর দাঁড়ানোর ভেতর দিয়েই। অর্থাৎ ভঙ্গি দুটিই নিজেকে নত করার রূপ। কুরতুবী ও বাগাভী ইবন আব্বাস (রাঃ)-এর যে বাক্য এনেছেন, তাতেও একই কথা, শুধু অব্যয়টা আলাদা: এমন মানুষ রাত কাটিয়েছে 'লিল্লাহ', আল্লাহর জন্য।"
          },
          {
            "en": "Ma'arif al-Qur'an asks why worship at night is singled out at all, and gives two reasons. The night is the time of rest, so rising in it takes extra effort; and the night rules out the chance of displaying worship to others. The second reason joins the hour to the phrase for their Lord. A prayer offered while the household sleeps has no spectators to play to, and whatever sincerity it holds is left unmixed by anyone's opinion. The first reason is a reminder that the trait is costly.",
            "bn": "মাআরিফুল কুরআন প্রশ্ন তোলে, রাতের ইবাদতকে আলাদা করে বলা হলো কেন। উত্তরে দুটি কারণ দেয়। রাত বিশ্রামের সময়, তাই তখন উঠে দাঁড়াতে বাড়তি কষ্ট লাগে। আর রাতে নিজের ইবাদত অন্যকে দেখানোর সুযোগই থাকে না। দ্বিতীয় কারণটি সময়টাকে জুড়ে দেয় 'তাদের রবের উদ্দেশে' কথাটির সঙ্গে। ঘরের সবাই যখন ঘুমিয়ে, তখনকার নামাজের কোনো দর্শক নেই; তাতে যতটুকু ইখলাস থাকে, কারও মতামত এসে তা ঘোলা করে না। প্রথম কারণটি মনে করিয়ে দেয়, গুণটা সস্তা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "How Much of the Night",
          "bn": "রাতের কতটুকু চাই"
        },
        "p": [
          {
            "en": "How much of the night does the verse ask for? The fetched commentaries give two kinds of answer, and they are best heard side by side. The Muyassar and as-Sa'di speak of abundance: yukthiruna min salat al-layl, they pray much at night. Ibn Kathir keeps his gloss broad, fi 'ibadatihi wa ta'atihi, in His worship and obedience. At-Tabari describes the prayer without measuring it. None of these names a number of hours, and none names a number of units of prayer.",
            "bn": "আয়াত রাতের কতটা চায়? সংগৃহীত তাফসীরগুলোতে দুই ধরনের উত্তর আছে, আর দুটিকে পাশাপাশি শোনাই ভালো। মুয়াসসার আর সা'দী বলেন প্রাচুর্যের কথা: 'ইউকসিরূনা মিন সালাতিল লাইল', তারা রাতে বেশি বেশি নামাজ পড়ে। ইবন কাসীর তাঁর ব্যাখ্যাটা রাখেন প্রশস্ত: 'ফী ইবাদাতিহি ওয়া তাআতিহি', তাঁর ইবাদত ও আনুগত্যে। তাবারী নামাজের বর্ণনা দেন, পরিমাণ মাপেন না। এঁদের কেউই ঘণ্টার কোনো সংখ্যা বলেন না, রাকআতের সংখ্যাও না।"
          },
          {
            "en": "The other answer comes as a report from Ibn 'Abbas (RA), carried by both al-Qurtubi and al-Baghawi: whoever prays two rak'ahs or more after 'isha has passed the night for Allah prostrating and standing. Ma'arif al-Qur'an gives the same report through al-Mazhari, from al-Bayhaqi, and words it as being covered by the verse. Al-Qurtubi sets beside it a fuller count from al-Kalbi: whoever prays two rak'ahs after maghrib and four after 'isha has passed the night prostrating and standing.",
            "bn": "অন্য উত্তরটি এসেছে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনায়, যা কুরতুবী ও বাগাভী দুজনেই এনেছেন: যে ইশার পর দুই রাকআত বা তার বেশি নামাজ পড়ে, সে আল্লাহর জন্য সিজদায় ও দাঁড়িয়ে রাত কাটাল। মাআরিফুল কুরআন একই বর্ণনা এনেছে মাযহারীর সূত্রে, বায়হাকী থেকে, আর ভাষাটা এমন: সে-ও এই আয়াতের আওতায় পড়ে। কুরতুবী এর পাশে রাখেন কালবীর আরও বিস্তারিত হিসাব: যে মাগরিবের পর দুই রাকআত আর ইশার পর চারটি রাকআত পড়ে, সে সিজদায় ও দাঁড়িয়ে রাত কাটাল।"
          },
          {
            "en": "The commentaries leave the two answers side by side without reconciling them, and so does this article. One shows the trait at its fullest. The other says how little brings a person within the verse's words. A reader can hold both, aiming at the first without looking down on the second. Two rak'ahs after 'isha can be prayed even at the end of an exhausting day, before sleep, and by Ibn 'Abbas's report they already count as a night passed for Allah.",
            "bn": "তাফসীরগুলো দুটি উত্তরকে মেলানোর চেষ্টা না করে পাশাপাশি রেখে দিয়েছে, এ প্রবন্ধও তাই করে। একটি দেখায় গুণটার পূর্ণ রূপ। অন্যটি জানায়, কতটুকু করলে একজন মানুষ আয়াতের শব্দের আওতায় এসে যায়। পাঠক দুটিই ধরে রাখতে পারেন: লক্ষ্য রাখবেন প্রথমটির দিকে, আর দ্বিতীয়টিকে তুচ্ছ ভাববেন না। ক্লান্ত দিনের শেষেও, ঘুমানোর আগে, ইশার পর দুই রাকআত পড়া যায়। ইবন আব্বাস (রাঃ)-এর বর্ণনা অনুযায়ী তাতেই আল্লাহর জন্য রাত কাটানো হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Half a Night in Congregation",
          "bn": "জামাতে অর্ধেক রাত"
        },
        "p": [
          {
            "en": "Al-Baghawi follows the report from Ibn 'Abbas with a hadith given through his own chain, and Ma'arif al-Qur'an cites the same narration from Ahmad and Muslim. Muslim recorded it in his Sahih (656). 'Abd al-Rahman ibn Abi 'Amrah said: 'Uthman ibn 'Affan (RA) entered the mosque after the maghrib prayer and sat by himself, so I sat with him, and he said: O son of my brother, I heard the Messenger of Allah ﷺ say: whoever prays 'isha in congregation, it is as if he stood half the night; and whoever prays the dawn prayer in congregation, it is as if he prayed the whole night.",
            "bn": "ইবন আব্বাস (রাঃ)-এর বর্ণনার পরপরই বাগাভী নিজের সনদে একটি হাদীস আনেন। মাআরিফুল কুরআনও একই হাদীস উদ্ধৃত করে আহমাদ ও মুসলিমের বরাতে। ইমাম মুসলিম তাঁর সহীহ গ্রন্থে (৬৫৬) এটি সংকলন করেছেন। আবদুর রহমান ইবন আবী আমরা বলেন: উসমান ইবন আফফান (রাঃ) মাগরিবের নামাজের পর মসজিদে ঢুকে একা বসলেন। আমি গিয়ে তাঁর কাছে বসলাম। তিনি বললেন: ভাতিজা, আমি আল্লাহর রাসূল ﷺ-কে বলতে শুনেছি: যে ইশার নামাজ জামাতে পড়ে, সে যেন অর্ধেক রাত নামাজে দাঁড়াল। আর যে ফজরের নামাজ জামাতে পড়ে, সে যেন সারা রাত নামাজ পড়ল।"
          },
          {
            "en": "Read it for what it says. The hadith is about two obligatory prayers prayed with others, and it measures them against standing at night; it does not mention this verse. The link is made by the commentators, who place it beside Ibn 'Abbas's report under 25:64. Its grading is its place in Muslim's Sahih, and nothing is added to that. Al-Baghawi's chain runs through Sufyan from 'Uthman ibn Hakim, which matches the second chain Muslim gives for the same words.",
            "bn": "হাদীসটি যা বলে, ঠিক ততটুকুই পড়া দরকার। কথাটা দুটি ফরজ নামাজ জামাতে পড়া নিয়ে, আর সেগুলোকে মাপা হয়েছে রাতের কিয়ামের সঙ্গে। এই আয়াতের উল্লেখ এতে নেই। সংযোগটা করেছেন তাফসীরকারেরা, ২৫:৬৪-এর আলোচনায় ইবন আব্বাস (রাঃ)-এর বর্ণনার পাশে এটি রেখে। এর মান হলো সহীহ মুসলিমে এর স্থান পাওয়া; এর বেশি কিছু যোগ করা হচ্ছে না। বাগাভীর সনদ সুফইয়ান হয়ে উসমান ইবন হাকীম পর্যন্ত গেছে, যা একই কথার জন্য মুসলিমের দেওয়া দ্বিতীয় সনদের সঙ্গে মেলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Little Sleep, Beds Forsaken",
          "bn": "অল্প ঘুম, ছেড়ে আসা বিছানা"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the verse through three others. 51:17 and 51:18: they used to sleep but little of the night, and before dawn they would seek forgiveness. 32:16: their sides forsake their beds as they call on their Lord in fear and hope, and they spend from what We have provided for them. 39:9: the person devoutly obedient through the hours of the night, prostrating and standing, wary of the Hereafter and hoping for the mercy of his Lord. 32:16 and 39:9 each have a shorter article of their own.",
            "bn": "ইবন কাসীর আয়াতটি পড়েন আরও তিনটি আয়াতের আলোয়। ৫১:১৭ ও ৫১:১৮: তারা রাতের অল্প সময়ই ঘুমাত, আর শেষ রাতে ইস্তিগফার করত। ৩২:১৬: তাদের পাঁজর বিছানা থেকে আলাদা থাকে, তারা ভয় ও আশা নিয়ে রবকে ডাকে, আর আমার দেওয়া রিযিক থেকে খরচ করে। ৩৯:৯: যে রাতের প্রহরগুলোতে সিজদায় ও দাঁড়িয়ে আনুগত্যে মগ্ন থাকে, আখিরাতকে ভয় করে আর রবের রহমতের আশা রাখে। ৩২:১৬ ও ৩৯:৯ নিয়ে আলাদা ছোট প্রবন্ধ আছে।"
          },
          {
            "en": "As-Sa'di cites 32:16 too, but carries the quotation one verse further, into 32:17: no soul knows what delight of the eyes has been hidden away for them, as reward for what they used to do. Read beside this verse, the pairing is striking. A worship kept out of people's sight is answered, in the verse he chooses, by a reward kept from every soul's knowledge. The sister verses agree on the picture: little sleep, a bed left behind, a person found prostrating and standing while others rest.",
            "bn": "সা'দীও ৩২:১৬ উদ্ধৃত করেন, তবে উদ্ধৃতিটা টেনে নেন আরও এক আয়াত, ৩২:১৭ পর্যন্ত: তাদের কাজের প্রতিদান হিসেবে তাদের জন্য চোখজুড়ানো কী লুকিয়ে রাখা হয়েছে, কোনো প্রাণই তা জানে না। এ আয়াতের পাশে রেখে পড়লে মিলটা চোখে পড়ে। মানুষের চোখের আড়ালে রাখা ইবাদতের জবাবে, তাঁর বেছে নেওয়া আয়াতে আসে প্রতিটি প্রাণের জ্ঞানের আড়ালে রাখা প্রতিদান। সব কটি আয়াতের ছবি একই: অল্প ঘুম, ছেড়ে আসা বিছানা, আর অন্যরা যখন বিশ্রামে, তখন সিজদায় ও দাঁড়িয়ে থাকা একজন মানুষ।"
          }
        ]
      },
      {
        "h": {
          "en": "From the Night to a Plea",
          "bn": "রাতের নামাজ থেকে মিনতি"
        },
        "p": [
          {
            "en": "After the line from Zuhayr, al-Qurtubi quotes verses that were recited in description of the awliya', the friends of Allah: Allah has a people who were sincere in loving Him, so He was pleased with them and chose them as His servants; a people who, when darkness falls over them, pass the night there prostrating and standing; lean of belly from restraint, knowing no food but the lawful. The poem borrows the verse's own words, sujjadan wa qiyama, and sets beside them the restraint of their eating.",
            "bn": "যুহাইরের চরণের পর কুরতুবী আরও কয়েকটি চরণ আনেন, যেগুলো আল্লাহর ওলিদের বর্ণনায় আবৃত্তি করা হতো: আল্লাহর এমন কিছু বান্দা আছে, যারা তাঁর ভালোবাসায় খাঁটি; তিনি তাদের উপর সন্তুষ্ট হয়ে তাদের বেছে নিয়েছেন নিজের সেবক হিসেবে। তারা এমন মানুষ, আঁধার যখন তাদের ঢেকে ফেলে, তারা সেখানে রাত কাটায় সিজদায় আর দাঁড়িয়ে। সংযমে তাদের পেট খালি, শরীর কৃশ; হালাল ছাড়া কোনো খাবার তারা চেনে না। কবিতাটি আয়াতের নিজের শব্দই ধার নেয়, সুজ্জাদান ওয়া কিয়ামা, আর তার পাশে রাখে তাদের খাওয়ার সংযম।"
          },
          {
            "en": "The next verse, 25:65, gives the words these people say: our Lord, turn away from us the punishment of Hell; its punishment is gharam. In Ibn Kathir's abridged commentary al-Hasan explains the word: whatever strikes a son of Adam and then passes is not gharam; gharam is what lasts as long as the heavens and the earth. Sulayman at-Taymi held the same view. 25:66 adds that it is an evil place to settle and to stay. Those two verses need a reading of their own.",
            "bn": "পরের আয়াত, ২৫:৬৫, জানায় এই মানুষগুলো কী বলে: হে আমাদের রব, জাহান্নামের শাস্তি আমাদের থেকে ফিরিয়ে দিন; তার শাস্তি তো 'গারাম'। ইবন কাসীরের সংক্ষিপ্ত তাফসীরে হাসান শব্দটির ব্যাখ্যা দেন: আদমসন্তানের উপর যে বিপদ আসে আর চলে যায়, তা গারাম নয়; গারাম সেই শাস্তি, যা আসমান-জমিন যতদিন থাকে ততদিন থাকে। সুলাইমান আত-তাইমীর মতও এটাই। ২৫:৬৬ যোগ করে, ঠিকানা আর অবস্থানের জায়গা হিসেবে তা কতই না মন্দ। আয়াত দুটির বিস্তারিত পাঠ আলাদা আলোচনার বিষয়।"
          },
          {
            "en": "What the verse asks of a reader today is plain from its words. The night is passed for someone, li-rabbihim, and the postures are the two that the prayer is made of. The commentaries fetched here leave a range open, from much prayer at night to two rak'ahs after 'isha, and the hadith in Muslim likens 'isha and the dawn prayer in congregation to standing half the night and the whole night. Begin where the range begins, keep it, and let the hour nobody sees become the place where the gentleness of 25:63 is proved true.",
            "bn": "আজকের পাঠকের কাছে আয়াত কী চায়, তা এর শব্দেই স্পষ্ট। রাতটা কাটানো হয় কারও জন্য, 'লিরাব্বিহিম'; আর ভঙ্গি দুটি সেই দুটিই, যা দিয়ে নামাজ গড়া। এখানকার তাফসীরগুলো একটা পরিসর খোলা রেখেছে: রাতে বেশি বেশি নামাজ থেকে শুরু করে ইশার পর দুই রাকআত পর্যন্ত। আর মুসলিমের হাদীস জামাতে ইশা ও ফজর পড়াকে তুলনা করে অর্ধেক রাত ও সারা রাত দাঁড়ানোর সঙ্গে। পরিসরের শুরু থেকেই শুরু করুন, তারপর তা ধরে রাখুন। যে প্রহর কেউ দেখে না, সেটাই হয়ে উঠুক ২৫:৬৩-এর দিনের নম্রতা সত্য প্রমাণের জায়গা।"
          }
        ]
      }
    ]
  },
  "25:65": {
    "sections": [
      {
        "h": {
          "en": "After the Standing, the Asking",
          "bn": "দাঁড়ানোর পরে চাওয়া"
        },
        "p": [
          {
            "en": "Wa-lladhina yaquluna rabbana-srif 'anna 'adhaba jahannam, inna 'adhabaha kana gharama: and those who say, our Lord, turn away from us the punishment of Hell; its punishment is a thing that clings. Arabic has 11 words here, and nine of them are the prayer itself. In the portrait that opens at 25:63, the servants of the Most Merciful have been seen walking gently, answering the ignorant with peace, and passing the night in worship. Now the reader hears what they say to their Lord.",
            "bn": "ওয়াল্লাযীনা ইয়াকূলূনা রাব্বানাসরিফ আন্না আযাবা জাহান্নাম, ইন্না আযাবাহা কানা গারামা: আর যারা বলে, হে আমাদের রব, জাহান্নামের শাস্তি আমাদের থেকে ফিরিয়ে দিন; তার শাস্তি তো আঁকড়ে ধরে থাকে। আরবিতে শব্দ ১১টি, তার নয়টিই দোয়ার নিজের কথা। রহমানের বান্দাদের ছবি শুরু হয়েছে ২৫:৬৩ আয়াতে। এতক্ষণ দেখা গেছে তারা নম্রভাবে হাঁটে, অজ্ঞদের জবাবে শান্তির কথা বলে, রাত কাটায় ইবাদতে। এবার শোনা যায়, নিজেদের রবকে তারা কী বলে।"
          },
          {
            "en": "Ma'arif al-Qur'an, counting their traits, heads the verse 'The Fifth Characteristic' and treats it together with 25:66. It is the first of two prayers in the portrait. The other, in 25:74, asks for spouses and children who bring comfort to the eyes: something to be given. This one asks for something to be kept away. None of the commentaries read here attaches a hadith or an occasion of revelation to the verse, so what follows rests on its own words and on early sayings about them.",
            "bn": "মাআরিফুল কুরআন তাদের গুণগুলো গুনে গুনে এ আয়াতের শিরোনাম দেয় 'পঞ্চম বৈশিষ্ট্য', আর আলোচনা করে ২৫:৬৬-এর সঙ্গে মিলিয়ে। এই ছবিতে দোয়া আছে দুটি, এটি প্রথম। অন্যটি ২৫:৭৪ আয়াতে, সেখানে চাওয়া হয় চোখজুড়ানো জীবনসঙ্গী ও সন্তান, অর্থাৎ কিছু পাওয়ার দোয়া। আর এখানে চাওয়া হচ্ছে একটা জিনিস যেন কাছে না আসে। এখানে যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস বা নাযিলের উপলক্ষ জুড়ে দেয় না। তাই পরের আলোচনা দাঁড়িয়ে আছে আয়াতের নিজের শব্দ আর সেগুলো নিয়ে প্রথম যুগের কিছু উক্তির উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Obedient, and Still Afraid",
          "bn": "অনুগত, তবু ভয়ে ভয়ে"
        },
        "p": [
          {
            "en": "What stands out is who is asking. Al-Qurtubi writes that they are, ma'a ta'atihim, along with their obedience, anxious, fearful and trembling before the punishment of Allah. The Muyassar says the same in its own words: with all their exertion in worship they fear Allah, and so they call on Him to save them. At-Tabari describes the plea itself: they ask Allah to turn His punishment away from them, hadharan minhu wa wajalan, out of wariness of it and dread. In the first two, fear is set beside obedience and does not replace it.",
            "bn": "সবার আগে চোখে পড়ে, চাইছে কারা। কুরতুবী লেখেন, তারা 'মাআ তাআতিহিম', অর্থাৎ আনুগত্য থাকা সত্ত্বেও আল্লাহর শাস্তির ভয়ে উদ্বিগ্ন, ভীত, কম্পিত। মুয়াসসার নিজের ভাষায় একই কথা বলে: ইবাদতে এত পরিশ্রমের পরও তারা আল্লাহকে ভয় করে, তাই তাঁকে ডাকে যেন তিনি বাঁচিয়ে দেন। তাবারী বর্ণনা দেন খোদ আর্জিটার: তারা আল্লাহর কাছে চায় তাঁর শাস্তি যেন তাদের থেকে ফিরে যায়, 'হাযারান মিনহু ওয়া ওয়াজালান', সতর্ক হয়ে, ভয়ে কেঁপে। প্রথম দুজনের কথায় ভয় বসে আনুগত্যের পাশে, তার জায়গা দখল করে না।"
          },
          {
            "en": "Ma'arif al-Qur'an says that despite their constant prayers day and night these people do not sit content. They remain fearful and keep the Day of Judgment in mind, and to that end they keep alive both righteous deeds and supplication. That last remark separates healthy fear from the kind that crushes. On this account their fear has two results, more good work and more asking. The night of 25:64 is not handed over like a payment that closes the matter; those who prayed it are still asking.",
            "bn": "মাআরিফুল কুরআন বলে, দিনরাত এত নামাজের পরও এরা নিশ্চিন্ত হয়ে বসে থাকে না। ভয়টা থেকে যায়, বিচারের দিনের কথাও মনে থাকে। সেই তাগিদেই তারা নেক আমল আর দোয়া দুটোই জারি রাখে। যে ভয় মানুষকে সুস্থ রাখে আর যে ভয় ভেঙে দেয়, দুইয়ের তফাত ধরিয়ে দেয় এই শেষ কথাটা। এ বর্ণনায় তাদের ভয়ের ফল দুটি: আরও আমল, আরও চাওয়া। ২৫:৬৪-এর রাতটা তারা এমন দাম হিসেবে জমা দেয় না যে লেনদেন চুকে গেল। রাতের সেই নামাজ যারা পড়েছে, তারা তখনো চাইছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Said in Both Postures",
          "bn": "দুই ভঙ্গিতেই এক কথা"
        },
        "p": [
          {
            "en": "When do they say it? Al-Qurtubi relates one line from Ibn 'Abbas (RA), without giving its chain: yaquluna dhalika fi sujudihim wa qiyamihim, they say that in their prostration and their standing. The two words are those of 25:64, sujjadan wa qiyama. Heard with this saying, the two verses become a single scene, one giving the body and the other the voice. The plea is then no separate act that waits until the prayer is over. It belongs to the prayer.",
            "bn": "কথাটা তারা বলে কখন? কুরতুবী ইবন আব্বাস (রাঃ) থেকে এক লাইনের একটি উক্তি আনেন, সনদ উল্লেখ করেন না: 'ইয়াকূলূনা যালিকা ফী সুজূদিহিম ওয়া কিয়ামিহিম', তারা এ কথা বলে তাদের সিজদায় আর তাদের কিয়ামে। শব্দ দুটি ২৫:৬৪-এরই, সুজ্জাদান ওয়া কিয়ামা। উক্তিটি মাথায় রেখে পড়লে দুই আয়াত মিলে একটিই দৃশ্য হয়ে যায়। একটি আয়াত দেখায় শরীর, অন্যটি শোনায় কণ্ঠ। আর্জিটা তখন নামাজ শেষ হওয়ার অপেক্ষায় থাকা আলাদা কোনো কাজ নয়, নামাজেরই অংশ।"
          },
          {
            "en": "The other commentaries read here name no moment. They say only that these people call on Allah, so the detail stands as Ibn 'Abbas's saying, and al-Qurtubi draws no ruling from it. How much of the night the prayer takes, and for whom it is offered, is the subject of the reflection on 25:64. What this line adds is smaller and useful: those long postures had words in them, and the words were a request. Someone who prays and finds nothing in the heart to ask for has here a request that the Qur'an reports from people it praises.",
            "bn": "এখানে পড়া অন্য তাফসীরগুলো কোনো সময়ের কথা বলে না। শুধু বলে, এরা আল্লাহকে ডাকে। তাই কথাটা ইবন আব্বাস (রাঃ)-এর উক্তি হিসেবেই থাকল, আর কুরতুবীও এ থেকে কোনো বিধান বের করেন না। রাতের কতটুকু নামাজে যায়, কার জন্য যায়, সে আলোচনা আছে ২৫:৬৪-এর প্রবন্ধে। এই এক লাইন যোগ করে ছোট কিন্তু কাজের একটা কথা: সেই দীর্ঘ সিজদা আর কিয়ামে শব্দ ছিল, আর শব্দগুলো ছিল চাওয়ার। নামাজে দাঁড়িয়ে যে চাওয়ার মতো কিছু মনে খুঁজে পায় না, তার জন্য এখানে একটা চাওয়া আছে, যা কুরআন শুনিয়েছে তার প্রশংসিত মানুষদের মুখ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Guarded Ahead, Forgiven Behind",
          "bn": "সামনে হিফাজত, পেছনে মাফ"
        },
        "p": [
          {
            "en": "What exactly is being asked in isrif, turn away? As-Sa'di answers in one sentence: push it away from us, bi-l-'isma min asbabihi, by guarding us from its causes, and by forgiving what has already come from us that calls for the punishment. The single verb holds two requests. One looks ahead, to deeds not yet done, and asks for protection from them. The other looks back, to deeds that cannot be undone, and asks that they be forgiven. A whole life fits between the two.",
            "bn": "'ইসরিফ', ফিরিয়ে দিন, এ কথায় আসলে কী চাওয়া হচ্ছে? সা'দী উত্তর দেন এক বাক্যে: আমাদের থেকে তা হটিয়ে দিন, 'বিল ইসমাতি মিন আসবাবিহি', শাস্তির কারণগুলো থেকে আমাদের বাঁচিয়ে, আর শাস্তি ডেকে আনার মতো যা আমরা করে ফেলেছি তা মাফ করে দিয়ে। একটি ক্রিয়ার ভেতরে দুটি আরজি। একটি তাকায় সামনে, যে কাজ এখনো করা হয়নি সেদিকে, আর তা থেকে হিফাজত চায়। অন্যটি তাকায় পেছনে, যে কাজ আর ফেরানো যাবে না সেদিকে, আর তার জন্য মাফ চায়। গোটা জীবনটাই এ দুইয়ের মাঝে ধরে যায়।"
          },
          {
            "en": "Heard this way, the prayer is much closer to an ordinary morning than it first sounds. Hell may be far from a person's mind on the way to work; its causes are not. To ask to be guarded from them is to ask about the sentence I am about to say, the money I am about to accept, the grudge I am about to feed. To ask forgiveness is to admit that some of this has already happened. It is hard to say both halves honestly while keeping a firm grip on the sin.",
            "bn": "এভাবে শুনলে দোয়াটা রোজকার সকালের অনেক কাছে চলে আসে। কাজে বেরোনোর পথে জাহান্নামের কথা হয়তো মনেই থাকে না, কিন্তু তার কারণগুলো আশপাশেই ঘোরে। সেগুলো থেকে হিফাজত চাওয়া মানে এমন সব জিনিস নিয়ে চাওয়া: যে কথাটা এখনই মুখ দিয়ে বেরোবে, যে টাকাটা এখনই হাতে নেব, যে রাগটা মনে মনে পুষতে যাচ্ছি। আর মাফ চাওয়া মানে মেনে নেওয়া, এর কিছু কিছু এরই মধ্যে ঘটে গেছে। গুনাহটাকে শক্ত মুঠোয় ধরে রেখে এই দুই আরজি সৎভাবে মুখে আনা কঠিন।"
          },
          {
            "en": "The Qur'an uses the same verb for a cause as well as for a punishment. In 12:33 Yusuf (AS) asks his Lord to turn the women's plan away from him, and 12:34 says that his Lord did so. None of the commentaries read here makes that link; it is only there in the wording, and it sits well beside as-Sa'di's first half. The verb returns in 6:16, where the punishment of the tremendous Day feared in 6:15 is turned away as a mercy; the reflections on those two verses take it up.",
            "bn": "একই ক্রিয়া কুরআনে শাস্তির বেলায়ও আসে, কারণের বেলায়ও আসে। ১২:৩৩ আয়াতে ইউসুফ (আঃ) রবের কাছে চান, নারীদের চক্রান্ত যেন তাঁর থেকে ফিরিয়ে দেওয়া হয়। ১২:৩৪ জানায়, তাঁর রব তা-ই করলেন। এখানে পড়া কোনো তাফসীর এই যোগসূত্র টানে না। মিলটা শুধু শব্দের, তবে সা'দীর ব্যাখ্যার প্রথম অংশের পাশে তা সুন্দর মানায়। ক্রিয়াটি আবার আসে ৬:১৬ আয়াতে। ৬:১৫-তে যে মহাদিনের ভয়ের কথা, সেদিনের শাস্তি ফিরিয়ে দেওয়াকে সেখানে বলা হয়েছে রহমত। ওই দুই আয়াতের প্রবন্ধে সে কথা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Gharam Means",
          "bn": "গারাম শব্দের মানে"
        },
        "p": [
          {
            "en": "The plea carries its own reason: its punishment is gharam. The word stands nowhere else in the Qur'an, though its relatives do: maghram, a levy, in 52:40, and mughramun in 56:66, the cry of farmers whose crop is gone. At-Tabari explains it as pressing, lasting and clinging, never parting from the disbelievers who are punished with it, and ruinous to them. Al-Baghawi has the first part almost word for word. Al-Qurtubi and Ibn Kathir say lasting and clinging, Ibn Jurayj that it does not part from him, the Muyassar that it stays with its owner.",
            "bn": "আর্জির ভেতরেই তার কারণ বলা আছে: এ শাস্তি গারাম। কুরআনে শব্দটি আর কোথাও নেই, তবে তার আত্মীয়রা আছে। ৫২:৪০ আয়াতে মাগরাম, মানে চাপিয়ে দেওয়া পাওনা। ৫৬:৬৬ আয়াতে মুগরামূন, ফসল হারানো কৃষকদের আর্তনাদ। তাবারীর ব্যাখ্যায় গারাম হলো নাছোড়, স্থায়ী, আঁকড়ে থাকা শাস্তি; যে কাফিররা এতে শাস্তি পায় তাদের সে ছাড়ে না, তাদের ধ্বংস করে দেয়। প্রথম অংশটুকু বাগাভী প্রায় হুবহু বলেন। কুরতুবী ও ইবন কাসীর বলেন স্থায়ী ও লেগে থাকা। ইবন জুরাইজ বলেন, তাকে ছেড়ে যায় না। মুয়াসসার বলে, শাস্তি তার প্রাপকের সঙ্গে লেগেই থাকে।"
          },
          {
            "en": "Others heard a different shade. Al-Qurtubi quotes az-Zajjaj for the severest punishment, Ibn Zayd for evil, and Abu 'Ubayda for ruin. Al-Baghawi writes of an evil that clings and records ruin as a further opinion. Having set these beside his own gloss, al-Qurtubi adds a short remark, wa-l-ma'na wahid, the meaning is one: for him the answers describe a single thing from several sides. Al-Hasan's test of whether a suffering is gharam, by asking if it ever passes, is quoted in the reflection on 25:64.",
            "bn": "অন্যরা শব্দটিতে শুনেছেন অন্য আভাস। কুরতুবী উদ্ধৃত করেন যাজ্জাজকে: সবচেয়ে কঠিন শাস্তি। ইবন যায়দকে: অকল্যাণ। আবু উবাইদাকে: ধ্বংস। বাগাভী লেখেন এমন অকল্যাণের কথা যা লেগে থাকে, আর ধ্বংস অর্থটিও আলাদা মত হিসেবে উল্লেখ করেন। নিজের ব্যাখ্যার পাশে এগুলো রেখে কুরতুবী ছোট্ট একটি কথা যোগ করেন, 'ওয়াল মা'না ওয়াহিদ', অর্থ একটাই। অর্থাৎ তাঁর চোখে উত্তরগুলো একই জিনিসের নানা দিক। কোনো কষ্ট গারাম কি না, তা চেনার যে মাপকাঠি হাসান দিয়েছেন, সেটি কখনো কেটে যায় কি না, তা উদ্ধৃত আছে ২৫:৬৪-এর প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Creditor Who Stays",
          "bn": "যে পাওনাদার ফিরে যায় না"
        },
        "p": [
          {
            "en": "The same root names the gharim, the creditor. At-Tabari says he is called that because he seeks his due and presses his companion for it. Al-Baghawi adds that he stays at the man's side, and al-Qurtubi gives that staying as the whole reason for the name. As-Sa'di turns the picture into his gloss on this verse: the punishment clings to its people as a creditor clings to his debtor. He and the Muyassar use the image again at 25:77, for the word lizam, and the reflection there follows it up.",
            "bn": "একই ধাতু থেকে এসেছে গারীম, পাওনাদার। তাবারী বলেন, নাম এমন হওয়ার কারণ, সে নিজের পাওনা চায় আর দেনাদারকে তাগাদা দিতে থাকে। বাগাভী যোগ করেন, সে লোকটার পাশ ছাড়ে না। কুরতুবীর কাছে নামটির কারণ এই লেগে থাকাটাই। সা'দী এ ছবি দিয়েই আয়াতের ব্যাখ্যা করেন: পাওনাদার যেমন দেনাদারের সঙ্গে লেগে থাকে, এ শাস্তিও তার প্রাপকদের সঙ্গে তেমনি লেগে থাকে। ২৫:৭৭ আয়াতে লিযাম শব্দের বেলায় তিনি ও মুয়াসসার আবার এ ছবি আনেন, সেখানকার প্রবন্ধে তার আলোচনা আছে।"
          },
          {
            "en": "Al-Hasan carries the picture further. At-Tabari relates it with a chain, and al-Qurtubi repeats it: they know that every creditor parts from his debtor, except the creditor of Hell. The force lies in how familiar the first half is. Anyone who has owed money knows the caller at the door, and knows too that the caller at last goes home. Al-Hasan takes the most persistent visitor in ordinary life and says that even he leaves. The prayer in this verse is made before that other creditor has come.",
            "bn": "হাসান ছবিটাকে আরও এগিয়ে নেন। তাবারী কথাটা সনদসহ বর্ণনা করেন, কুরতুবীও আনেন: তারা জানে, প্রত্যেক পাওনাদার একসময় তার দেনাদারকে ছেড়ে যায়, কেবল জাহান্নামের পাওনাদার ছাড়া। কথাটার জোর তার প্রথম অংশে, যা সবার চেনা। যার কখনো দেনা ছিল, সে দরজায় দাঁড়ানো লোকটাকে চেনে। এও জানে, লোকটা শেষমেশ বাড়ি ফেরে। রোজকার জীবনের সবচেয়ে নাছোড় মানুষটাকে সামনে এনে হাসান বলেন, সেও চলে যায়। আর এ আয়াতের দোয়াটা করা হচ্ছে সেই অন্য পাওনাদার আসার আগেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Lovers Also Use",
          "bn": "প্রেমেও যে শব্দ চলে"
        },
        "p": [
          {
            "en": "At-Tabari records a gentler branch of the word. A man devoted to women is called mughram, and so-and-so is said to be mughram with someone when he cannot bear to be without that person. Al-Qurtubi has the same usage, attached to a thing and devoted to it, and cites Ibn al-A'rabi and Ibn 'Arafa that this is its meaning in the speech of the Arabs. At-Tabari and al-Qurtubi both quote the poet al-A'sha, in whose line the word is harsh again: if he punishes, it is gharam, and if he gives freely, he does not mind.",
            "bn": "শব্দটির এক কোমল শাখার কথাও তাবারী জানান। নারীর প্রতি অনুরক্ত পুরুষকে বলা হয় মুগরাম। অমুক অমুকের প্রতি মুগরাম, এ কথা বলা হয় তখন, যখন তাকে ছাড়া সে থাকতে পারে না। কুরতুবীও একই ব্যবহার আনেন, কোনো কিছুর সঙ্গে লেগে থাকা, তার প্রতি অনুরক্ত হওয়া। তিনি ইবনুল আ'রাবী ও ইবন আরাফার বরাতে বলেন, আরবদের কথায় শব্দটির অর্থ এটাই। তাবারী ও কুরতুবী দুজনেই কবি আ'শার একটি চরণও আনেন, যেখানে শব্দটি আবার কঠিন: সে শাস্তি দিলে তা হয় গারাম, আর উজাড় করে দিলে তাতে তার কিছু যায় আসে না।"
          },
          {
            "en": "The commentators bring these usages to explain a word, and draw no lesson from them. Still, a reader can take away a question. Creditor, lover and punishment share one feature here: each is something that will not let go. Everyone has some attachment that holds like that, and it quietly decides where the days and the money go. It is worth asking tonight which of mine leads towards the thing this prayer begs to be spared, and to ask for help in loosening it while it can still be loosened.",
            "bn": "মুফাসসিররা এসব ব্যবহার আনেন শব্দটা বোঝাতে, এ থেকে কোনো শিক্ষা টানেন না। তবু পাঠক একটা প্রশ্ন সঙ্গে নিতে পারেন। পাওনাদার, প্রেমিক আর এই শাস্তি, তিনটির মিল এক জায়গায়: কেউই ছাড়তে চায় না। এমন কোনো না কোনো টান সবারই থাকে। দিনগুলো কোথায় যাবে, টাকা কোথায় যাবে, চুপচাপ সে-ই তা ঠিক করে দেয়। আজ রাতে ভেবে দেখা যায়, এ দোয়ায় যা থেকে রেহাই চাওয়া হচ্ছে, আমার কোন টানটা সেদিকেই নিয়ে যায়। আলগা করার সময় থাকতে সেটা আলগা করার সাহায্যও চাওয়া যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Price of the Favours",
          "bn": "নিয়ামতের দাম চাওয়া হলে"
        },
        "p": [
          {
            "en": "Muhammad ibn Ka'b takes the root from the side of payment. In at-Tabari's report he says that Allah asked the disbelievers about His favours and they did not return them to Him, so He charged them, aghramahum, and entered them into the Fire. Al-Qurtubi and al-Baghawi have him speak of the price of those favours, which was asked for and not paid. Ibn Kathir's version mentions what they had enjoyed in this world. All four give this as Muhammad ibn Ka'b's own saying, not as a hadith, and it should be passed on in that way.",
            "bn": "মুহাম্মাদ ইবন কা'ব ধাতুটিকে ধরেন দাম চুকানোর দিক থেকে। তাবারীর বর্ণনায় তিনি বলেন, আল্লাহ কাফিরদের তাঁর নিয়ামত সম্পর্কে জিজ্ঞেস করলেন, তারা তা তাঁকে ফিরিয়ে দিল না। তাই তিনি তাদের উপর তার দায় চাপালেন, 'আগরামাহুম', আর তাদের আগুনে ঢোকালেন। কুরতুবী ও বাগাভীর বর্ণনায় আছে নিয়ামতের দামের কথা, যা চাওয়া হয়েছিল কিন্তু শোধ করা হয়নি। ইবন কাসীরের বর্ণনায় আসে দুনিয়ায় তাদের ভোগের কথা। চারজনই এটি এনেছেন মুহাম্মাদ ইবন কা'বের নিজের উক্তি হিসেবে, হাদীস হিসেবে নয়। অন্যকে বলার সময়ও সেভাবেই বলা উচিত।"
          },
          {
            "en": "The disbelievers are named in this saying, and in the glosses of at-Tabari and al-Baghawi. The verse describes what it describes. It licenses nothing against any living person or community, and it gives no reader the right to assign the Fire to anyone. The prayer itself is in the first person, 'anna, from us. People whom the Qur'an calls servants of the Most Merciful count themselves among those who need to be spared, and that is the only place this verse offers to whoever recites it.",
            "bn": "এই উক্তিতে, আর তাবারী ও বাগাভীর ব্যাখ্যায়, কাফিরদের কথা এসেছে। আয়াত যা বর্ণনা করে, ততটুকুই বর্ণনা করে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না, কাউকে জাহান্নামী ঠিক করে দেওয়ার অধিকারও কোনো পাঠককে দেয় না। দোয়ার শব্দটা হলো 'আন্না', আমাদের থেকে। কুরআন যাদের রহমানের বান্দা বলে ডাকে, তারাই নিজেদের গোনে রেহাইয়ের মুখাপেক্ষীদের দলে। যে এ আয়াত পড়ে, তার জন্যও আয়াতটি এই একটি জায়গাই রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Place to Settle",
          "bn": "থিতু হওয়ার জায়গা নয়"
        },
        "p": [
          {
            "en": "The next verse finishes the reason in four words: innaha sa'at mustaqarran wa muqama, it is evil as a place to settle and to stay. The Muyassar says it is the worst of settling and staying; Ibn Kathir, in the abridged English, says how evil it looks as a place to dwell and how evil it is as a place to rest. After a word for something that never leaves the person comes a place the person would never choose to remain.",
            "bn": "পরের আয়াত চারটি শব্দে কারণটা শেষ করে: ইন্নাহা সাআত মুসতাকাররাঁও ওয়া মুকামা, থিতু হওয়ার ও থাকার জায়গা হিসেবে তা কতই না মন্দ। মুয়াসসার বলে, থিতু হওয়া আর থাকার জন্য এর চেয়ে মন্দ কিছু নেই। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীরে আছে, বাসস্থান হিসেবে তা দেখতে কত মন্দ, আর বিশ্রামের জায়গা হিসেবেও কত মন্দ। আগের আয়াতে ছিল এমন কিছু যা মানুষকে ছাড়ে না। এবার এল এমন জায়গা, যেখানে কেউ স্বেচ্ছায় থাকতে চাইবে না।"
          },
          {
            "en": "Yet the prayer that fears so much begins with rabbana, our Lord, and as-Sa'di finds forgiveness inside its request. 39:9, which Ibn Kathir sets beside the night of 25:64, holds both sides: wary of the Hereafter, hoping for the mercy of his Lord. So the verse can be prayed as it stands, tonight, with as-Sa'di's two halves in mind. Name one cause to be guarded from. Name one thing already done, and ask forgiveness for it. Then ask in the words of those who had prayed in the night and still asked.",
            "bn": "তবু এত ভয়ের এই দোয়া শুরু হয় 'রাব্বানা', হে আমাদের রব, এই ডাক দিয়ে। আর সা'দী এর আরজির ভেতরেই মাফ চাওয়া খুঁজে পান। ২৫:৬৪-এর রাতের পাশে ইবন কাসীর যে ৩৯:৯ আয়াত আনেন, তাতে দুটি দিকই আছে: আখিরাতের ভয়, আবার রবের রহমতের আশা। কাজেই আয়াতটি যেমন আছে তেমনই আজ রাতে দোয়া হিসেবে পড়া যায়, সা'দীর দুই ভাগ মনে রেখে। একটি কারণের নাম নিন, যা থেকে হিফাজত চান। করে ফেলা একটি কাজের নাম নিন, তার জন্য মাফ চান। তারপর সেই মানুষদের ভাষায় চান, যারা রাতে নামাজ পড়েও চাওয়া থামায়নি।"
          }
        ]
      }
    ]
  },
  "25:67": {
    "sections": [
      {
        "h": {
          "en": "From Prayer Mat to Purse",
          "bn": "জায়নামাজ থেকে টাকার থলি"
        },
        "p": [
          {
            "en": "Wa-lladhina idha anfaqu lam yusrifu wa lam yaqturu wa kana bayna dhalika qawama: and those who, when they spend, are neither extravagant nor tight, and their spending is, between that, a level stand. Arabic has 11 words here. The verses just before it showed the servants of the Most Merciful at night, standing and prostrating, then pleading to be spared a punishment that clings. Now the portrait moves from the prayer mat to the purse. Ma'arif al-Qur'an, counting their traits, heads this verse 'The Sixth Characteristic'.",
            "bn": "ওয়াল্লাযীনা ইযা আনফাকূ লাম ইউসরিফূ ওয়া লাম ইয়াকতুরূ ওয়া কানা বাইনা যালিকা কাওয়ামা: আর যারা খরচ করার সময় অপব্যয় করে না, কৃপণতাও করে না, বরং তাদের খরচ থাকে এ দুইয়ের মাঝে, সোজা ও ভারসাম্যপূর্ণ। আরবিতে মাত্র ১১টি শব্দ। ঠিক আগের আয়াতগুলোতে রহমানের বান্দাদের দেখা গেছে রাতের বেলা, কখনো দাঁড়িয়ে, কখনো সিজদায়। তারপর তারা দোয়া করেছে এমন শাস্তি থেকে রেহাই চেয়ে, যা আঁকড়ে ধরে থাকে। এবার ছবিটা জায়নামাজ ছেড়ে চলে আসে টাকার থলিতে। মাআরিফুল কুরআন তাদের গুণগুলো গুনে গুনে এ আয়াতের শিরোনাম দিয়েছে ‘ষষ্ঠ বৈশিষ্ট্য’।"
          },
          {
            "en": "The Muyassar gives the plain line: when they spend from their wealth, they do not pass the limit in giving and do not narrow in spending, and their spending is a middle between squandering and constriction. As-Sa'di widens what anfaqu covers, naming both the spending that is obligatory and the spending that is recommended. The verse itself names no amount and no object. The commentators' work, as the next sections show, is to say what israf and iqtar actually are, and on that they did not agree.",
            "bn": "মুয়াসসার সহজ কথায় অর্থ বলে দেয়: নিজেদের সম্পদ থেকে খরচ করার সময় তারা দানে সীমা ছাড়ায় না, খরচে টানাটানিও করে না। তাদের ব্যয় থাকে অপচয় আর সংকীর্ণতার মাঝামাঝি। সা'দী আনফাকূ শব্দের পরিধি বাড়িয়ে দেন। তাঁর মতে এর ভেতরে আছে ফরজ খরচ, আছে মুস্তাহাব খরচও। আয়াত নিজে কোনো অঙ্ক বলেনি, কোন খাতে খরচ তাও বলেনি। মুফাসসিরদের কাজ তাই ইসরাফ আর ইকতার আসলে কী, সেটা খুলে বলা। পরের অংশগুলোতে দেখা যাবে, এ প্রশ্নে তাঁরা একমত হননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Where It Goes, Not How Much",
          "bn": "কত নয়, কোথায় যায়"
        },
        "p": [
          {
            "en": "At-Tabari opens by saying that the people of interpretation differed over which spending Allah meant here, and over what israf and iqtar in it are. The first group held that israf is any spending in disobedience to Allah, however small, and that this is what Allah meant and named israf; iqtar is withholding the right of Allah. He gives it from Ibn 'Abbas, through 'Ali ibn Abi Talha: these are the believers, who do not overspend by spending in disobedience to Allah, and do not hold back by withholding His rights.",
            "bn": "তাবারী শুরুতেই জানান, আয়াতের ব্যাখ্যাকারেরা দুটি বিষয়ে ভিন্নমত করেছেন। এখানে আল্লাহ কোন খরচের কথা বলছেন, আর সেই খরচে ইসরাফ ও ইকতার কী। প্রথম দলের মতে ইসরাফ হলো আল্লাহর নাফরমানিতে করা যেকোনো খরচ, তা যত অল্পই হোক। আল্লাহ এটাকেই বুঝিয়েছেন এবং এরই নাম দিয়েছেন ইসরাফ। আর ইকতার হলো আল্লাহর হক আটকে রাখা। তাবারী এ মত বর্ণনা করেন ইবনে আব্বাস (রাঃ) থেকে, আলী ইবনে আবী তালহার সূত্রে: এরা মুমিন। এরা আল্লাহর নাফরমানিতে খরচ করে অপব্যয় করে না, আবার আল্লাহর হকগুলো আটকে রেখে কৃপণতাও করে না।"
          },
          {
            "en": "Mujahid puts the same rule in a picture that at-Tabari preserves: if you spent the bulk of Abu Qubays in gold in obedience to Allah, it would not be saraf, and if you spent a single sa' in disobedience to Allah, it would be. Ibn Jurayj speaks of spending on what they were forbidden, even a single dirham. Ibn Zayd states the matching rule for the other side: whatever is held back from obedience to Allah, even if it is much, is iqtar. 'Umar, the freedman of Ghufra, asked what israf is, answered that it is everything spent outside obedience to Allah.",
            "bn": "মুজাহিদ একই কথা বলেছেন একটা ছবি এঁকে, যা তাবারী সংরক্ষণ করেছেন: আবু কুবাইসের সমান সোনাও যদি আল্লাহর আনুগত্যে খরচ করো, তা অপচয় নয়। আর আল্লাহর নাফরমানিতে এক সা' খরচ করলেও তা অপচয়। ইবনে জুরাইজ বলেন নিষিদ্ধ খাতে খরচের কথা, হোক তা মাত্র এক দিরহাম। ইবনে যায়দ অন্য দিকের নিয়মটাও বলে দেন: আল্লাহর আনুগত্য থেকে যা আটকে রাখা হয়, তা অনেক বেশি হলেও ইকতার। গুফরার আযাদকৃত গোলাম উমরকে জিজ্ঞেস করা হয়েছিল ইসরাফ কী। তিনি বলেন, আল্লাহর আনুগত্যের বাইরে যা কিছু খরচ করেছ, সবই অপচয়।"
          },
          {
            "en": "Al-Baghawi lists this view under Ibn 'Abbas, Mujahid, Qatada and Ibn Jurayj, and adds al-Hasan's wording: they did not spend in sins against Allah and did not hold back from what He made obligatory. Al-Qurtubi reports that an-Nahhas counted it among the best things said on the verse: spending outside obedience to Allah is israf, holding back from obedience is iqtar, and spending in obedience is qawam. His version from Ibn 'Abbas sets the scale plainly: a hundred thousand spent in a right is not saraf, a single dirham spent outside its right is.",
            "bn": "বাগাভী এ মতটি ইবনে আব্বাস (রাঃ), মুজাহিদ, কাতাদা ও ইবনে জুরাইজের নামে উল্লেখ করেন। সঙ্গে যোগ করেন হাসানের কথা: তারা আল্লাহর নাফরমানির কাজে খরচ করেনি, আবার আল্লাহর ফরজ করা খাত থেকে হাতও গুটিয়ে নেয়নি। কুরতুবী জানান, নাহহাস এ ব্যাখ্যাকে আয়াতের সবচেয়ে সুন্দর ব্যাখ্যাগুলোর একটি মনে করতেন। আনুগত্যের বাইরে খরচ ইসরাফ, আনুগত্য থেকে হাত গুটানো ইকতার, আর আনুগত্যে খরচই কাওয়াম। কুরতুবীর বর্ণনায় ইবনে আব্বাস (রাঃ) মাপকাঠিটা সোজা করে দেন: ন্যায্য খাতে এক লাখ খরচও অপচয় নয়। অন্যায্য খাতে এক দিরহামও অপচয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Too Much of a Lawful Thing",
          "bn": "হালালেও মাত্রা ছাড়ানো"
        },
        "p": [
          {
            "en": "At-Tabari's second group defines the words by measure rather than by destination: saraf is passing the limit in spending, and iqtar is falling short of what cannot be done without. He gives it from Ibrahim, whom al-Qurtubi names as Ibrahim an-Nakha'i: he does not let them go hungry, does not leave them unclothed, and does not spend in a way that makes people say he has been extravagant. Al-Baghawi states the view as overstepping the limit in spending until it enters tabdhir, squandering, and calls Ibrahim's words its meaning.",
            "bn": "তাবারীর দ্বিতীয় দলটি শব্দ দুটির সংজ্ঞা দেয় খাত দিয়ে নয়, মাত্রা দিয়ে। তাদের মতে খরচে সীমা ছাড়ানোই অপচয়, আর যা ছাড়া চলে না তাতে কমতি করাই ইকতার। তাবারী এটি বর্ণনা করেন ইবরাহীম থেকে, কুরতুবী যাঁর পুরো নাম বলেন ইবরাহীম নাখাঈ। তিনি বলেন: সে তাদের অভুক্ত রাখে না, বস্ত্রহীন রাখে না, আবার এমনভাবে খরচও করে না যে লোকে বলবে, লোকটা অপচয় করেছে। বাগাভী মতটি তুলে ধরেন এভাবে: খরচে সীমা এতটা ছাড়ানো যে তা তাবযীর বা অপচয়ের ঘরে ঢুকে পড়ে। আর ইবরাহীমের কথাকে তিনি এ মতেরই অর্থ বলে উল্লেখ করেন।"
          },
          {
            "en": "Ibn Kathir reads the verse this way and makes the family explicit. They are not squanderers who spend beyond need, nor misers towards their households who fall short of their right and do not give them enough; they are fair and choice, and the best of matters is the middle, neither this nor that. As-Sa'di keeps both halves in view. Israf is going beyond the limit so as to enter squandering and the neglect of obligatory rights; qatr is entering the door of bukhl and shuhh, stinginess and avarice.",
            "bn": "ইবনে কাসীর আয়াতটি এভাবেই পড়েন, আর পরিবারের কথাটা স্পষ্ট করে দেন। তারা অপচয়কারী নয় যে প্রয়োজনের বেশি খরচ করবে। আবার পরিবারের প্রতি কৃপণও নয় যে তাদের হকে কমতি করবে, তাদের প্রয়োজন মেটাবে না। তারা ন্যায়ের উপর, উত্তম পথে। কাজের মধ্যে সেরা হলো মাঝামাঝিটা, এদিকেও নয়, ওদিকেও নয়। সা'দী দুই দিকই চোখের সামনে রাখেন। ইসরাফ হলো সীমা এতটা ছাড়ানো যে মানুষ অপচয়ে ঢুকে পড়ে, ফরজ হকগুলো অবহেলায় পড়ে থাকে। আর কাতর হলো বুখল ও শুহের দরজায় ঢোকা, অর্থাৎ কৃপণতা ও লোভী হাতটানে।"
          },
          {
            "en": "A third view in at-Tabari is narrower still. 'Awn ibn 'Abdillah ibn 'Utba said that the musrif is not the one who consumes his own wealth; the musrif is the one who consumes the wealth of someone else. At-Tabari files it under those who said israf is consuming another's wealth without right. Al-Qurtubi relays Ibn 'Atiyya's verdict on this reading and others like it: they are not tied to the verse. His reason is the subject of the next section.",
            "bn": "তাবারীর বর্ণনায় তৃতীয় একটি মত আছে, যা আরও সংকীর্ণ। আওন ইবনে আবদিল্লাহ ইবনে উতবা বলেন, নিজের সম্পদ যে খায় সে মুসরিফ নয়। মুসরিফ সে, যে অন্যের সম্পদ খায়। তাবারী এ কথাটি রেখেছেন তাদের মতের অধীনে, যারা বলেছে অন্যের সম্পদ অন্যায়ভাবে খাওয়াই ইসরাফ। কুরতুবী এ ব্যাখ্যা ও এ ধরনের অন্য ব্যাখ্যা সম্পর্কে ইবনে আতিয়্যার রায় তুলে ধরেন: আয়াতের সঙ্গে এগুলোর যোগ নেই। কেন নেই, সে যুক্তি আসছে পরের অংশে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Definitions Set Side by Side",
          "bn": "দুই সংজ্ঞা পাশাপাশি"
        },
        "p": [
          {
            "en": "Ibn 'Atiyya's argument, as al-Qurtubi gives it, runs like this. Spending in disobedience is something the Shari'a has forbidden in little and in much, and so is encroaching on another's wealth; the people this verse describes are already clear of both. The discipline of the verse lies in spending on acts of obedience and on permitted things. A person should not overdo it until another right or his dependents are lost, nor tighten until his dependents go hungry and he goes too far in avarice. The good here is qawam, which he glosses as justice.",
            "bn": "কুরতুবী ইবনে আতিয়্যার যুক্তিটা তুলে ধরেন এভাবে। নাফরমানির খাতে খরচ শরীয়ত নিষেধ করেছে, অল্প হোক বা বেশি। অন্যের সম্পদে হাত দেওয়াও নিষিদ্ধ। এ আয়াত যাদের ছবি আঁকছে, তারা আগে থেকেই এ দুটো থেকে মুক্ত। আয়াতের শিক্ষাটা তাই আনুগত্যের কাজে আর বৈধ বিষয়ে খরচের ক্ষেত্রে। মানুষ এতটা বাড়াবাড়ি করবে না যে অন্য কোনো হক বা তার পরিবার-পরিজন অবহেলায় পড়ে যায়। আবার এতটা টানাটানিও করবে না যে পরিবারের লোকেরা ক্ষুধার্ত থাকে আর সে কৃপণতায় সীমা ছাড়ায়। এর মাঝের সুন্দর পথটাই কাওয়াম, যার অর্থ তিনি বলেন ইনসাফ।"
          },
          {
            "en": "At-Tabari then gives his own judgement. The correct view is that the israf Allah meant here is whatever goes beyond the limit He has permitted His servants, to what lies above it; iqtar is whatever falls short of what He commanded; and qawam is between. His reason is a short argument: if israf and iqtar in spending were allowed, neither would be blamed, nor would whoever does them, since whoever does what Allah has permitted does not deserve blame. His formula speaks of a limit set by Allah within spending, without confining it to spending in sin.",
            "bn": "এরপর তাবারী নিজের রায় দেন। সঠিক কথা হলো, এখানে আল্লাহ যে ইসরাফের কথা বলছেন, তা হলো বান্দাদের জন্য তিনি যে সীমা বৈধ করেছেন, তা পেরিয়ে আরও উপরে চলে যাওয়া। আর ইকতার হলো আল্লাহর আদেশের চেয়ে কম করা। কাওয়াম এ দুইয়ের মাঝে। তাঁর যুক্তি ছোট্ট: খরচে ইসরাফ আর ইকতার যদি অনুমোদিত হতো, তাহলে এ দুটোর নিন্দা হতো না, যে এগুলো করে তারও নিন্দা হতো না। আল্লাহ যা করার অনুমতি দিয়েছেন, তা করে কেউ নিন্দার যোগ্য হয় না। তাঁর সংজ্ঞায় সীমাটা আল্লাহর ঠিক করা, খরচের ভেতরেই, শুধু গুনাহর খাতে সীমাবদ্ধ নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing Mazhari, tries to fold one reading into the other. It gives Ibn 'Abbas, Mujahid, Qatada and Ibn Jurayj for spending on anything sinful, however little, and others for wasteful overspending even on allowed things; then it argues that wasteful spending is itself a sin, quoting 17:27, that the squanderers are brothers of the devils, so the second view falls inside the first. Iqtar, it says, is being tight-fisted where a believer is directed to spend. The two readings still measure differently, one by where the money goes, the other by how much.",
            "bn": "মাআরিফুল কুরআন মাযহারীর বরাতে এক ব্যাখ্যাকে অন্যটির ভেতরে মিলিয়ে নেওয়ার চেষ্টা করে। সে জানায়, ইবনে আব্বাস (রাঃ), মুজাহিদ, কাতাদা ও ইবনে জুরাইজের মতে গুনাহর কাজে খরচ, যত অল্পই হোক, ইসরাফ। অন্যদের মতে বৈধ বিষয়েও অপচয়মূলক বাড়তি খরচ ইসরাফ। তারপর যুক্তি দেয়, অপচয় নিজেই গুনাহ। প্রমাণ ১৭:২৭, অপচয়কারীরা শয়তানের ভাই। তাই দ্বিতীয় মতটি প্রথমটির ভেতরেই পড়ে। আর ইকতার মানে, যেখানে মুমিনকে খরচ করতে বলা হয়েছে, সেখানে হাত আঁটসাঁট করা। তবু দুই ব্যাখ্যার মাপকাঠি আলাদাই থাকে। একটি দেখে টাকা কোথায় যায়, অন্যটি দেখে কতটা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word for a Balanced Build",
          "bn": "সুগঠিত দেহের শব্দ"
        },
        "p": [
          {
            "en": "At-Tabari explains the word itself. Qawam, with the qaf vowelled a, is in the speech of the Arabs the thing between two things; of a woman of balanced build one says that her qawam is fine in its evenness, and he cites a line of al-Hutay'a. With the qaf vowelled i, qiwam ahlihi means that by which a family's affairs stand. So he paraphrases the verse: their spending was, between israf and iqtar, a balanced qawam, neither passing Allah's limit nor falling short of what He made obligatory, but a justice between, within what He permitted.",
            "bn": "তাবারী শব্দটির অর্থও খুলে বলেন। কাফে যবর দিয়ে কাওয়াম আরবদের ভাষায় দুই জিনিসের মাঝের জিনিস। কোনো নারীর দেহের গড়ন সুষম হলে বলা হয়, তার কাওয়াম ভারসাম্যে সুন্দর। এর সমর্থনে তিনি হুতাইআর একটি পঙক্তি উদ্ধৃত করেন। কাফে যের দিয়ে কিওয়ামু আহলিহী মানে সেই জিনিস, যার উপর পরিবারের কাজকর্ম দাঁড়িয়ে থাকে। তাই তাবারী আয়াতের মর্ম বলেন এভাবে: ইসরাফ আর ইকতারের মাঝে তাদের খরচ ছিল সুষম কাওয়াম। আল্লাহর সীমা পেরোয়নি, তাঁর ফরজ করা বিষয়ে কমতিও করেনি। আল্লাহ যা বৈধ করেছেন, তার ভেতরে থেকে মাঝের ইনসাফ।"
          },
          {
            "en": "Al-Qurtubi records that Abu 'Amr and most readers say qawaman, meaning justice, while Hassan ibn 'Abd ar-Rahman read qiwaman, meaning sufficiency, soundness and what holds one's condition together, since qiwam is that on which a matter rests and stays settled; some said the two are forms of one meaning. On the grammar he gives al-Farra': qawaman is the predicate of kana, whose subject is implied, so that the spending was qawam between israf and qatr. At-Tabari gives this and a second option, in which bayna itself is the subject: the middle of that was qawam.",
            "bn": "কুরতুবী জানান, আবু আমর ও অধিকাংশ কারী পড়েছেন কাওয়ামান, অর্থ ইনসাফ। হাসসান ইবনে আবদির রহমান পড়েছেন কিওয়ামান, অর্থ যথেষ্ট পরিমাণ, সঠিকতা, আর যা দিয়ে মানুষের অবস্থা টিকে থাকে। কারণ কিওয়াম মানে সেই ভিত, যার উপর কোনো বিষয় স্থির হয়ে থাকে। কেউ কেউ বলেছেন, দুটো একই অর্থের দুই রূপ। ব্যাকরণের প্রশ্নে কুরতুবী ফাররার মত দেন: কাওয়ামান হলো কানা-র খবর, আর এর ইসম উহ্য, অর্থাৎ খরচটা ছিল ইসরাফ ও কাতরের মাঝে কাওয়াম। তাবারী এ মত দেন, সঙ্গে দ্বিতীয় একটি সম্ভাবনাও: বাইনা নিজেই ইসম, অর্থাৎ এর মাঝেরটাই ছিল কাওয়াম।"
          }
        ]
      },
      {
        "h": {
          "en": "A Good Deed Between Two Wrongs",
          "bn": "দুই মন্দের মাঝে এক ভালো"
        },
        "p": [
          {
            "en": "Al-Baghawi glosses qawam as a middle course between israf and iqtar, a good deed between the two bad ones. At-Tabari traces that phrase. Mutarrif ibn 'Abdillah said that the best of these matters is their middle, and the good deed lies between the two bad deeds; the narrator asked Qatada what the good deed between the two bad deeds was, and Qatada recited this verse. Yazid ibn Murra al-Ju'fi is reported saying the same, explained as: when they spend, they neither overspend nor hold back, and the best of deeds are the middle ones.",
            "bn": "বাগাভী কাওয়ামের অর্থ বলেন ইসরাফ আর ইকতারের মাঝামাঝি পথ, দুই মন্দের মাঝে এক ভালো। তাবারী কথাটির উৎস খুঁজে দেখান। মুতাররিফ ইবনে আবদিল্লাহ বলেছিলেন, এসব বিষয়ের সেরা হলো মাঝেরটা, আর ভালো কাজ থাকে দুই মন্দের মাঝখানে। বর্ণনাকারী কাতাদাকে জিজ্ঞেস করেন, দুই মন্দের মাঝের ভালোটা কী? কাতাদা উত্তরে এ আয়াতটিই তিলাওয়াত করেন। ইয়াযীদ ইবনে মুররা জু'ফী থেকেও একই কথা বর্ণিত। তার ব্যাখ্যা দেওয়া হয়েছে এভাবে: খরচের সময় তারা অপচয়ও করে না, কৃপণতাও করে না। আর আমলের মধ্যে সেরা হলো মাঝেরগুলো।"
          },
          {
            "en": "Al-Qurtubi gives the phrase a scene. When 'Abd al-Malik ibn Marwan married his daughter Fatima to 'Umar ibn 'Abd al-'Aziz, he asked him what his spending was. 'Umar answered, the good deed between two bad ones, and recited this verse. Ibn Kathir sets 17:29 beside it, as Abu 'Ubayda does in al-Qurtubi's account: do not make your hand chained to your neck, nor stretch it out to its full reach. Both treat it as the same two extremes pictured as a hand. Al-Qurtubi adds a poet's line: do not go to excess in anything, keep to the middle, for both ends are blamed.",
            "bn": "কুরতুবী কথাটির সঙ্গে একটি ঘটনাও জুড়ে দেন। আবদুল মালিক ইবনে মারওয়ান তাঁর মেয়ে ফাতিমাকে উমর ইবনে আবদিল আযীযের সঙ্গে বিয়ে দেওয়ার সময় জিজ্ঞেস করেছিলেন, তোমার খরচের ধরন কেমন? উমর বললেন, দুই মন্দের মাঝে এক ভালো। তারপর এ আয়াতটি তিলাওয়াত করলেন। ইবনে কাসীর এর পাশে রাখেন ১৭:২৯ আয়াত, কুরতুবীর বর্ণনায় আবু উবাইদাও তাই করেন: তোমার হাত গলায় বেঁধে রেখো না, আবার পুরোপুরি মেলেও দিয়ো না। দুজনের কাছেই এ সেই দুই প্রান্ত, শুধু হাতের ছবিতে আঁকা। কুরতুবী এক কবির পঙক্তিও আনেন: কোনো কিছুতে বাড়াবাড়ি কোরো না, মাঝপথে থাকো, দুই প্রান্তই নিন্দিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Plain Fare and a Friday Garment",
          "bn": "সাদামাটা খাবার, জুমার পোশাক"
        },
        "p": [
          {
            "en": "Some reports read the verse austerely. Yazid ibn Abi Habib said of it that they did not wear clothes for beauty or eat food for pleasure; they wanted from clothing what covered them and kept off heat and cold, and from food what stilled hunger and gave them strength to worship their Lord. In al-Baghawi and al-Qurtubi he names them as the Companions of Muhammad ﷺ. 'Umar ibn al-Khattab, in both, says it is extravagance enough that a man craves nothing without buying it and eating it.",
            "bn": "কিছু বর্ণনা আয়াতটিকে কঠোর সংযমের দিকে টেনে পড়ে। ইয়াযীদ ইবনে আবী হাবীব এ আয়াত সম্পর্কে বলেন, তারা সৌন্দর্যের জন্য পোশাক পরত না, স্বাদের জন্য খাবার খেত না। পোশাক থেকে তারা চাইত এতটুকু, যা সতর ঢাকে আর গরম-ঠান্ডা থেকে বাঁচায়। খাবার থেকে চাইত এতটুকু, যা ক্ষুধা মেটায় আর রবের ইবাদতের শক্তি দেয়। বাগাভী ও কুরতুবীর বর্ণনায় তিনি নাম করে বলেন, এরা ছিলেন মুহাম্মাদ ﷺ-এর সাহাবীগণ। দুজনের বর্ণনাতেই উমর ইবনুল খাত্তাব (রাঃ) বলেন: মানুষের অপচয়ের জন্য এটুকুই যথেষ্ট যে, মন যা চায় তা-ই কিনে খায়।"
          },
          {
            "en": "At-Tabari draws the line with more room. The limit, he says, is understood in food, drink, clothing, charity and good works alike. Eating past fullness until the body weakens and is kept from its duties is israf; refusing food within reach until the body fails at them is iqtar. A good garment for gatherings, Fridays and Eids beside work clothes is qawam, because the Prophet ﷺ commanded or encouraged some of this. One proof he cites is close to at-Tirmidhi's (2819): 'Indeed Allah loves that the trace of His blessing be seen upon His servant.' At-Tirmidhi grades it hasan; it is not narrated about this verse.",
            "bn": "তাবারী সীমারেখাটা টানেন আরেকটু প্রশস্ত করে। তাঁর মতে সীমাটা বোঝা যায় খাবার, পানীয়, পোশাক, দান আর নেক আমল, সব ক্ষেত্রেই। পেট ভরার পরও এতটা খাওয়া যে শরীর দুর্বল হয়ে ফরজ আদায়ে বাধা পড়ে, তা ইসরাফ। খাবার হাতের কাছে থাকতেও না খেয়ে শরীরকে ফরজ আদায়ে অক্ষম করে ফেলা ইকতার। কাজের পোশাকের বাইরে মজলিস, জুমা আর ঈদের জন্য সুন্দর পোশাক কাওয়ামের ভেতরে পড়ে। কারণ নবী ﷺ এর কিছুটার আদেশ দিয়েছেন, কিছুটায় উৎসাহ দিয়েছেন। তাঁর একটি দলিল তিরমিযীর বর্ণনার (২৮১৯) কাছাকাছি: ‘নিশ্চয় আল্লাহ পছন্দ করেন, তাঁর বান্দার উপর তাঁর নিয়ামতের চিহ্ন দেখা যাক।’ তিরমিযী একে হাসান বলেছেন। তবে এটি এ আয়াত প্রসঙ্গে বর্ণিত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Measured by Each Household",
          "bn": "প্রতিটি ঘরের নিজস্ব মাপ"
        },
        "p": [
          {
            "en": "In al-Qurtubi's account Ibn 'Atiyya adds that qawam differs for each person according to his dependents and his situation, how light his burden is, and his patience and endurance in earning, or their opposites. That, the argument runs, is why the Prophet ﷺ let Abu Bakr give away all his wealth, since for him it was the middle given his endurance in religion, while he kept others from it. At-Tirmidhi (3675) records 'Umar's account: he brought half his wealth, and Abu Bakr brought everything, saying, 'I left Allah and His Messenger for them.' At-Tirmidhi grades it hasan sahih.",
            "bn": "কুরতুবীর বর্ণনায় ইবনে আতিয়্যা আরও বলেন, কাওয়াম প্রত্যেকের জন্য আলাদা। তা নির্ভর করে তার পোষ্য কতজন, তার অবস্থা কেমন, দায়ের বোঝা কতটা হালকা, আর উপার্জনে তার ধৈর্য ও সহনশক্তি কতটা, অথবা এসবের উল্টোটার উপর। এ কারণেই, যুক্তিটি বলে, নবী ﷺ আবু বকর (রাঃ)-কে তাঁর সব সম্পদ দান করতে দিয়েছিলেন। দ্বীনের পথে তাঁর সহনশক্তির বিচারে সেটাই তাঁর জন্য মাঝামাঝি ছিল। অন্যদের তিনি তা করতে দেননি। তিরমিযী (৩৬৭৫) উমর (রাঃ)-এর বিবরণ বর্ণনা করেছেন: তিনি এনেছিলেন অর্ধেক সম্পদ, আর আবু বকর (রাঃ) এনেছিলেন সবকিছু, বলেছিলেন, ‘তাদের জন্য আল্লাহ ও তাঁর রাসূলকে রেখে এসেছি।’ তিরমিযী একে হাসান সহীহ বলেছেন।"
          },
          {
            "en": "None of these commentaries ties a sound hadith or an occasion of revelation to the verse itself. What it leaves a household is a set of questions rather than figures: are those I support fed and clothed, are the rights I owe others paid, does charity have a settled place, and does anything I buy come only from craving? The amounts belong to each person's means and duties, and the detailed rulings of zakat and maintenance to the books of fiqh. The verse asks only that the hand stay level.",
            "bn": "এসব তাফসীরের কোনোটিই আয়াতের সঙ্গে কোনো সহীহ হাদীস বা নাযিলের প্রেক্ষাপট জুড়ে দেয়নি। একটা সংসারের জন্য আয়াতটি রেখে যায় কিছু প্রশ্ন, কোনো অঙ্ক নয়। যাদের ভরণপোষণ আমার দায়িত্বে, তারা কি খেতে-পরতে পাচ্ছে? অন্যের যে হক আমার উপর, তা কি শোধ হচ্ছে? দানের জন্য কি একটা নির্দিষ্ট জায়গা আছে? আর আমার কোনো কেনাকাটা কি শুধুই মনের টানে? পরিমাণ ঠিক হবে প্রত্যেকের সামর্থ্য আর দায় দেখে। যাকাত আর ভরণপোষণের খুঁটিনাটি বিধান ফিকহের কিতাবের বিষয়। আয়াত শুধু চায়, হাতটা সমান থাকুক।"
          }
        ]
      }
    ]
  },
  "25:68": {
    "sections": [
      {
        "h": {
          "en": "Walls After the Virtues",
          "bn": "গুণের পরে তিন প্রাচীর"
        },
        "p": [
          {
            "en": "Wa-lladhina la yad'una ma'a Allahi ilahan akhar: and those who do not call on another god along with Allah. The verses before it, 25:63 to 25:67, describe what the servants of the Most Merciful do: they walk gently, answer the ignorant with peace, pass the night standing and prostrating, ask to be spared Hell, and spend without waste or tightness. Ma'arif al-Qur'an marks the turn: the first six traits laid down the principles of obedience, and the traits of keeping away from disobedience now begin, counted as the seventh, eighth and ninth.",
            "bn": "ওয়াল্লাযীনা লা ইয়াদঊনা মাআল্লাহি ইলাহান আখার: আর যারা আল্লাহর সঙ্গে অন্য কোনো ইলাহকে ডাকে না। আগের আয়াতগুলো, ২৫:৬৩ থেকে ২৫:৬৭, বলেছে রহমানের বান্দারা কী করে। তারা নম্রভাবে চলে, অজ্ঞদের কথার জবাবে সালাম বলে, দাঁড়িয়ে আর সাজদায় রাত কাটায়, জাহান্নাম থেকে বাঁচার দোয়া করে, আর খরচ করে অপচয় ও কৃপণতা ছাড়া। মাআরিফুল কুরআন মোড়টা চিহ্নিত করে দেয়। প্রথম ছয়টি গুণে এসেছে আনুগত্যের মূলনীতি। এখান থেকে শুরু হল নাফরমানি থেকে দূরে থাকার গুণ, যাদের গোনা হয় সপ্তম, অষ্টম ও নবম হিসেবে।"
          },
          {
            "en": "Al-Qurtubi reads the verse as setting the believing servants apart from the ways of the disbelievers of that time: their worship of idols, their killing of souls by burying daughters alive, other wrongs such as killing by stealth and raiding, and the zina that they held to be permitted. Ma'arif adds a note on the order: the first avoidance concerns belief, which it takes to show that shirk is the gravest sin of all, and the next two are the major sins of deeds.",
            "bn": "কুরতুবীর পাঠে আয়াতটি মুমিন বান্দাদের আলাদা করে দেয় সে যুগের কাফিরদের রীতি থেকে। তারা মূর্তির পূজা করত, কন্যাশিশুকে জীবন্ত পুঁতে প্রাণ নিত, গোপনে হত্যা আর লুটতরাজের মতো আরও নানা জুলুম করত, আর জিনাকে নিজেদের মধ্যে বৈধ মনে করত। মাআরিফ ক্রম নিয়েও একটি কথা বলে। প্রথম বর্জনটি আকীদার, আর তা থেকে বোঝা যায় শিরকই সবচেয়ে বড় গুনাহ। পরের দুটি আমলের ক্ষেত্রে কবীরা গুনাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibn Mas'ud's Question",
          "bn": "ইবন মাসউদ (রাঃ)-এর প্রশ্ন"
        },
        "p": [
          {
            "en": "Al-Bukhari reports the exchange tied to this verse in his Sahih, number 4761, in his chapter on this surah: Narrated `Abdullah: I or somebody, asked Allah's Messenger (ﷺ) \"Which is the biggest sin in the Sight of Allah?\" He said, \"That you set up a rival (in worship) to Allah though He Alone created you.\" I asked, \"What is next?\" He said, \"Then, that you kill your son, being afraid that he may share your meals with you.\" I asked, \"What is next?\" He said, \"That you commit illegal sexual intercourse with the wife of your neighbor.\"",
            "bn": "এ আয়াতের সঙ্গে জড়িত প্রশ্নোত্তরটি বুখারী তাঁর সহীহ গ্রন্থে এই সূরার অধ্যায়ে এনেছেন, নম্বর ৪৭৬১। আবদুল্লাহ (রাঃ) বলেন, আমি অথবা অন্য কেউ রসূলুল্লাহ ﷺ-কে জিজ্ঞেস করল: আল্লাহর কাছে সবচেয়ে বড় গুনাহ কোনটি? তিনি বললেন: \"আল্লাহর সমকক্ষ দাঁড় করানো, অথচ তিনিই তোমাকে সৃষ্টি করেছেন।\" আমি বললাম: তারপর কোনটি? তিনি বললেন: \"তারপর তোমার সন্তানকে হত্যা করা, এই ভয়ে যে সে তোমার সঙ্গে খাবে।\" আমি বললাম: তারপর কোনটি? তিনি বললেন: \"তোমার প্রতিবেশীর স্ত্রীর সঙ্গে জিনা করা।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "The report closes on the verse: \"Then the following Verse was revealed to confirm the statement of Allah's Messenger (ﷺ): \"Those who invoke not with Allah, any other god, nor kill life as Allah has forbidden except for just cause, nor commit illegal sexual intercourse.\"\" Al-Bukhari's chain runs through Mansur and Sulayman, from Abu Wa'il, from Abu Maysara, from 'Abdullah, and a second line through Wasil, from Abu Wa'il, from 'Abdullah.",
            "bn": "হাদীসটি শেষ হয় আয়াত দিয়ে: \"তখন রসূলুল্লাহ ﷺ-এর কথার সত্যায়ন করে এই আয়াত নাযিল হল: যারা আল্লাহর সঙ্গে অন্য কোনো ইলাহকে ডাকে না, আল্লাহ যে প্রাণকে হারাম করেছেন ন্যায্য কারণ ছাড়া তা হত্যা করে না, আর জিনা করে না।\" (আমাদের অনুবাদ) বুখারীর সনদ গেছে মানসূর ও সুলাইমান থেকে আবূ ওয়াইল, তাঁর থেকে আবূ মাইসারা, তাঁর থেকে আবদুল্লাহ (রাঃ) পর্যন্ত। দ্বিতীয় একটি ধারা ওয়াসিল থেকে আবূ ওয়াইল হয়ে আবদুল্লাহ (রাঃ) পর্যন্ত পৌঁছেছে।"
          },
          {
            "en": "Ibn Kathir opens with the same exchange through Imam Ahmad's chain, notes that an-Nasa'i has it the same way, and says al-Bukhari and Muslim both record it through al-A'mash and Mansur, al-Bukhari adding Wasil. Al-Qurtubi cites it from Muslim, and al-Baghawi brings it through al-Bukhari's own chain. At-Tabari gives several chains, among them one through Masruq set in a different scene; Ibn Kathir heads that one a strange path, and it is only mentioned here.",
            "bn": "ইবন কাসীর একই প্রশ্নোত্তর দিয়ে শুরু করেন, ইমাম আহমাদের সনদে। তিনি জানান, নাসাঈও এটি একইভাবে এনেছেন, আর বুখারী ও মুসলিম দুজনেই আ'মাশ ও মানসূরের সূত্রে এটি বর্ণনা করেছেন। বুখারী সঙ্গে ওয়াসিলের সূত্রও যোগ করেছেন। কুরতুবী হাদীসটি উদ্ধৃত করেন মুসলিম থেকে, আর বাগাভী আনেন বুখারীর নিজস্ব সনদে। তাবারী কয়েকটি সনদ দেন, তার একটি মাসরূকের সূত্রে, যেখানে ঘটনাটি অন্য এক দৃশ্যে ঘটে। ইবন কাসীর ওই সূত্রকে বলেছেন 'গরীব পথ', তাই এখানে কেবল তার উল্লেখ রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Sin Made Heavier",
          "bn": "প্রতিটি গুনাহ আরও ভারী"
        },
        "p": [
          {
            "en": "Set beside the verse, each sin in the answer carries a detail that makes it heavier: a rival set up to the One who created you, a child killed for fear he will share your food, zina with a neighbour's wife. The verse then names the same three in their general form: no other god, no sacred life taken, no zina. Al-Qurtubi draws a ranking from it. The verse shows, he says, that after disbelief nothing is graver than killing a soul without right, and after that zina.",
            "bn": "আয়াতের পাশে রাখলে দেখা যায়, উত্তরের প্রতিটি গুনাহের সঙ্গে এমন একটি খুঁটিনাটি জুড়ে আছে, যা তাকে আরও ভারী করে। যিনি তোমাকে সৃষ্টি করেছেন, তাঁরই সমকক্ষ দাঁড় করানো। খাবারে ভাগ বসাবে, এই ভয়ে নিজের সন্তানকে হত্যা। প্রতিবেশীর স্ত্রীর সঙ্গে জিনা। আয়াত সেই তিনটিকেই সাধারণ রূপে বলে: অন্য কোনো ইলাহ নয়, হারাম প্রাণ হত্যা নয়, জিনা নয়। কুরতুবী এখান থেকে একটি ক্রম বের করেন। তাঁর মতে আয়াতটি দেখায়, কুফরের পরে অন্যায়ভাবে প্রাণ হত্যার চেয়ে বড় গুনাহ নেই, আর তার পরেই জিনা।"
          },
          {
            "en": "Ibn Kathir gathers more reports around the verse, and none is quoted here. From an-Nasa'i he relays one through Salama ibn Qays on prohibitions announced at the Farewell Pilgrimage, which could not be confirmed on a fetched page. From Ahmad he has one through al-Miqdad on the neighbour's wife, from Ibn Abi d-Dunya one through al-Haytham ibn Malik on the gravity of zina, and from Ibn Abi Hatim one through Abu Fakhita. The text grades none of them, so each is only named.",
            "bn": "ইবন কাসীর আয়াতটির চারপাশে আরও কয়েকটি বর্ণনা জড়ো করেন, এখানে তার কোনোটিই উদ্ধৃত হচ্ছে না। নাসাঈ থেকে তিনি আনেন সালামা ইবন কায়স (রাঃ)-এর সূত্রে বিদায় হজ্জে ঘোষিত কিছু নিষেধের একটি বর্ণনা। আমাদের দেখা কোনো পৃষ্ঠায় এটি যাচাই করা যায়নি। আহমাদ থেকে আনেন মিকদাদ (রাঃ)-এর সূত্রে প্রতিবেশীর স্ত্রী বিষয়ে একটি বর্ণনা, ইবন আবিদ দুনইয়া থেকে হাইসাম ইবন মালিকের সূত্রে জিনার গুরুত্ব বিষয়ে একটি, আর ইবন আবী হাতিম থেকে আবূ ফাখিতার সূত্রে একটি। পাঠে এগুলোর কোনোটির মান বলা নেই, তাই শুধু নাম উল্লেখ করা হল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Soul Made Inviolable",
          "bn": "যে প্রাণ আল্লাহ হারাম করেছেন"
        },
        "p": [
          {
            "en": "Wa la yaqtuluna an-nafsa allati harrama Allahu illa bil-haqq: nor do they kill the soul which Allah has made sacred, except by right. As-Sa'di says whose soul is meant: the soul of the Muslim, and of the disbeliever who lives under a covenant. For the exception, at-Tabari and al-Muyassar give the same three cases: disbelief after faith, zina after marriage, or the killing of another soul. Al-Qurtubi names the first two and refers back to his fuller discussion under al-An'am.",
            "bn": "ওয়ালা ইয়াকতুলূনান নাফসাল্লাতী হাররামাল্লাহু ইল্লা বিলহাক্ক: আর আল্লাহ যে প্রাণকে হারাম করেছেন, ন্যায্য কারণ ছাড়া তা হত্যা করে না। কার প্রাণের কথা বলা হচ্ছে, সা'দী তা বলে দেন: মুসলিমের প্রাণ, আর চুক্তির অধীনে বসবাসকারী কাফিরের প্রাণ। ব্যতিক্রমের ব্যাখ্যায় তাবারী ও মুয়াসসার একই তিনটি অবস্থার কথা বলেন: ঈমানের পরে কুফরি, বিয়ের পরে জিনা, অথবা অন্য কারও প্রাণ হত্যা। কুরতুবী প্রথম দুটির নাম নেন, আর বিস্তারিত আলোচনার জন্য সূরা আনআমে নিজের আগের ব্যাখ্যার দিকে ফিরিয়ে দেন।"
          },
          {
            "en": "These are the commentators' glosses on the phrase, reported here as theirs; the article draws no instruction from them and applies them to no one. Then wa la yaznun: nor do they commit zina. At-Tabari glosses it as not going to the intimacy Allah has forbidden them. Al-Qurtubi: they do not make intimacy lawful for themselves without marriage or ownership. As-Sa'di and al-Muyassar both answer it with the wording of 23:6: they guard their private parts except from their spouses or those their right hands possess.",
            "bn": "এগুলো আয়াতের এই অংশের উপর তাফসীরকারদের ব্যাখ্যা, তাঁদের কথা হিসেবেই এখানে তুলে ধরা হল। এ লেখা এগুলো থেকে পাঠকের জন্য কোনো নির্দেশ বের করে না, কারও উপর প্রয়োগও করে না। তারপর ওয়ালা ইয়াযনূন: আর তারা জিনা করে না। তাবারীর ব্যাখ্যায়, আল্লাহ যে মিলন তাদের জন্য হারাম করেছেন, তার কাছে তারা যায় না। কুরতুবী বলেন, বিয়ে বা মালিকানা ছাড়া তারা কোনো মিলনকে নিজেদের জন্য হালাল করে নেয় না। সা'দী ও মুয়াসসার দুজনেই এর জবাব দেন ২৩:৬ আয়াতের ভাষায়: তারা নিজেদের লজ্জাস্থান হেফাজত করে, কেবল নিজেদের স্ত্রী বা ডান হাতের মালিকানাধীনদের ক্ষেত্রে ছাড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reading Turned Inward",
          "bn": "ভেতরের দিকে ঘোরানো পাঠ"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a reading he did not accept. Some of ahl al-ma'ani, he says, turned the verse away from its plain sense. Their reasoning: it does not befit those whom the Merciful has drawn to Himself by name, and described with knowledge and honour, that such ugly deeds should even occur among them, so as to be praised for not doing them. So they read it inwardly: they do not take desire as a god, and they do not abase themselves with sins, which would be a killing of the self.",
            "bn": "কুরতুবী এমন একটি ব্যাখ্যা উল্লেখ করেন, যা তিনি গ্রহণ করেননি। তাঁর ভাষায়, আহলুল মাআনীর কেউ কেউ আয়াতটিকে তার বাহ্যিক অর্থ থেকে সরিয়ে নিয়েছেন। তাঁদের যুক্তি: রহমান যাদেরকে নিজের নামের সঙ্গে জুড়ে বিশেষ মর্যাদা দিয়েছেন, মারিফত ও সম্মানের গুণে বর্ণনা করেছেন, তাদের মধ্যে এমন কদর্য কাজ ঘটাই মানায় না। তাহলে সেগুলো না করার জন্য আবার প্রশংসা কেন? তাই তাঁরা আয়াতটি ভেতরের অর্থে পড়েন। তারা প্রবৃত্তিকে ইলাহ বানায় না, আর গুনাহ করে নিজেকে লাঞ্ছিত করে না, কারণ সেটা নিজেকেই হত্যা করার শামিল।"
          },
          {
            "en": "On this reading, except by right means except with the knife of patience and the sword of striving, and the clause on zina means they do not look with desire at women who are not mahram to them, which would be fornication, but only out of need, which would be like marriage. Al-Qurtubi's shaykh Abu l-'Abbas answered it in a phrase: pleasing to hear, yet foolish when tested. The servants, he said, earned the honour of being called His only after they put on the praised traits and stripped off the blameworthy ones.",
            "bn": "এই পাঠে ইল্লা বিলহাক্ক মানে সবরের ছুরি আর মুজাহাদার তলোয়ার দিয়ে ছাড়া। আর জিনার অংশের অর্থ দাঁড়ায়: যে নারীরা তাদের মাহরাম নয়, তাদের দিকে তারা কামনার দৃষ্টিতে তাকায় না, কারণ সেটা হবে ব্যভিচার। তাকায় কেবল প্রয়োজনে, যা বিয়ের মতোই গণ্য। কুরতুবীর শায়খ আবুল আব্বাস এক কথায় এর জবাব দেন: শুনতে সুন্দর, কিন্তু যাচাই করলে নির্বোধ। তাঁর মতে বান্দারা আল্লাহর নামের সঙ্গে যুক্ত হওয়ার মর্যাদা পেয়েছে তখনই, যখন প্রশংসিত গুণে নিজেদের সাজিয়েছে আর নিন্দিত গুণগুলো ঝেড়ে ফেলেছে।"
          },
          {
            "en": "So, in his account, the passage opens with the traits the servants take on, to honour them, and follows with the traits they leave behind, to put those far from them. Al-Qurtubi then adds his own proof that the three acts are meant literally: Ibn Mas'ud's report from Muslim, in which the verse comes down confirming what the Prophet ﷺ had named. Read this way, the praise is for people who stripped these deeds from their lives.",
            "bn": "তাই তাঁর বর্ণনায় আয়াতগুলোর ধারা এমন: শুরুতে আসে সেই গুণ যা বান্দারা ধারণ করে, তাদের সম্মান জানাতে। তারপর আসে সেই গুণ যা তারা ছেড়ে দেয়, সেগুলোকে তাদের থেকে দূরে রাখতে। কুরতুবী এরপর নিজের প্রমাণ যোগ করেন যে তিনটি কাজ আক্ষরিক অর্থেই বোঝানো হয়েছে। সে প্রমাণ মুসলিমে বর্ণিত ইবন মাসউদ (রাঃ)-এর হাদীস, যেখানে নবী ﷺ যা বলেছিলেন তার সত্যায়ন করে আয়াত নাযিল হয়। এভাবে পড়লে প্রশংসাটা সেই মানুষদের, যারা সত্যিই এসব কাজ নিজেদের জীবন থেকে ঝেড়ে ফেলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Athama: Penalty or Valley",
          "bn": "আসামা: শাস্তি, নাকি উপত্যকা"
        },
        "p": [
          {
            "en": "Wa man yaf'al dhalika yalqa athama: and whoever does that will meet athama. One group takes the word as a penalty. At-Tabari: he will meet from Allah a punishment and an exemplary penalty, as his Lord describes it in the next verse. He cites a line of Bal'a' ibn Qays al-Kinani, May Allah repay Ibn 'Urwa wherever he has come to be, undutiful, and undutifulness has its athama, and says athama there means punishment. Al-Qurtubi quotes the same line, saying that in the speech of the Arabs athama is punishment, and that Ibn Zayd and Qatada read the verse so.",
            "bn": "ওয়া মাই ইয়াফআল যালিকা ইয়ালকা আসামা: আর যে তা করে, সে আসামার মুখোমুখি হবে। একদল শব্দটিকে শাস্তি অর্থে নেন। তাবারী বলেন, সে আল্লাহর কাছ থেকে এমন শাস্তি ও দৃষ্টান্তমূলক সাজা পাবে, যার বর্ণনা তার রব পরের আয়াতে দিয়েছেন। তিনি বালআ ইবন কায়স আল-কিনানীর একটি পঙ্‌ক্তি আনেন: আল্লাহ ইবন উরওয়াকে প্রতিফল দিন, যেখানেই সে থাকুক, সে অবাধ্য সন্তান, আর অবাধ্যতার আছে আসামা। তাবারী বলেন, সেখানে আসামা মানে শাস্তি। কুরতুবীও একই পঙ্‌ক্তি আনেন এবং বলেন, আরবদের ভাষায় আসামা মানে শাস্তি, আর ইবন যায়দ ও কাতাদা আয়াতটি এ অর্থেই পড়েছেন।"
          },
          {
            "en": "Al-Baghawi adds Ibn 'Abbas, he means the recompense of sin, and Abu 'Ubayda, the punishment; Ma'arif al-Qur'an gives his sense first, then the valley. At-Tabari has Ibn Zayd say athama is evil, and that what comes after will tell you the rest. Ibn Kathir reports as-Suddi as glossing it recompense, and calls this the closest to the verse's plain sense, since the next verse explains athama by standing in its place: Multiplied for him is the punishment on the Day of Resurrection, and he will abide therein humiliated (25:69).",
            "bn": "বাগাভী যোগ করেন ইবন আব্বাস (রাঃ)-এর কথা: এর দ্বারা গুনাহের প্রতিফল বোঝানো হয়েছে। আর আবূ উবায়দার কথা: শাস্তি। মাআরিফুল কুরআন আগে তাঁর অর্থটি দেয়, পরে উপত্যকার মত। তাবারী ইবন যায়দের কথা আনেন: আসামা মানে অনিষ্ট, আর এরপর যা আসছে তা-ই বাকিটা বলে দেবে। ইবন কাসীর সুদ্দীর ব্যাখ্যা দেন প্রতিফল হিসেবে। তাঁর মতে আয়াতের বাহ্যিক অর্থের সঙ্গে এটিই সবচেয়ে বেশি মেলে, কারণ পরের আয়াত আসামার জায়গায় বসে তার ব্যাখ্যা দিয়েছে: কিয়ামতের দিন তার শাস্তি দ্বিগুণ করা হবে, আর সে সেখানে লাঞ্ছিত হয়ে চিরকাল থাকবে (২৫:৬৯)।"
          },
          {
            "en": "The other group takes athama as a place. 'Abdullah ibn 'Amr: a valley in Jahannam; Mujahid says the same, and Ibn Kathir adds Sa'id ibn Jubayr. 'Ikrima, in Ibn Kathir's wording, speaks of valleys in Jahannam where those who commit zina are punished. Qatada stands between the two: a penalty, and we used to be told it is a valley in Jahannam. At-Tabari says the people of interpretation agree with him on punishment, except that they place it in a valley called athama.",
            "bn": "অন্য দলটি আসামাকে একটি স্থান হিসেবে নেন। আবদুল্লাহ ইবন আমর (রাঃ) বলেন: জাহান্নামের একটি উপত্যকা। মুজাহিদও তাই বলেন, আর ইবন কাসীর সঙ্গে সাঈদ ইবন জুবাইরের নামও যোগ করেন। ইবন কাসীরের ভাষায় ইকরিমা বলেন জাহান্নামের এমন সব উপত্যকার কথা, যেখানে জিনাকারীদের শাস্তি দেওয়া হয়। কাতাদা দুইয়ের মাঝখানে দাঁড়ান: এক দৃষ্টান্তমূলক সাজা, আর আমাদের বলা হত, এটি জাহান্নামের একটি উপত্যকা। তাবারী বলেন, ব্যাখ্যাকারেরা শাস্তির অর্থে তাঁর সঙ্গে একমত, শুধু তাঁরা সেই শাস্তিকে আসামা নামের এক উপত্যকায় স্থাপন করেন।"
          },
          {
            "en": "One name comes out two ways: al-Qurtubi gives as-Suddi's view as a mountain in Jahannam, Ibn Kathir as recompense, and each stays with its reporter. A report through Abu Umama linking athama with the ghayy of 19:59 is carried by at-Tabari both as Abu Umama's own words and raised to the Prophet ﷺ, and Ibn Kathir notes both forms. No fetched source grades it, so it is only named.",
            "bn": "একই নাম দুইভাবে এসেছে। কুরতুবী সুদ্দীর মত দেন জাহান্নামের একটি পাহাড় হিসেবে, আর ইবন কাসীর দেন প্রতিফল হিসেবে। প্রতিটি মত যার বর্ণনা, তার নামেই থাকুক। আবূ উমামা (রাঃ)-এর সূত্রে একটি বর্ণনা আসামাকে ১৯:৫৯ আয়াতের গাই-এর সঙ্গে জুড়ে দেয়। তাবারী এটি আবূ উমামার নিজের কথা হিসেবেও এনেছেন, নবী ﷺ পর্যন্ত পৌঁছানো বর্ণনা হিসেবেও। ইবন কাসীরও দুই রূপের কথা বলেন। আমাদের দেখা কোনো সূত্র এর মান নির্ণয় করেনি, তাই কেবল নাম উল্লেখ করা হল।"
          }
        ]
      },
      {
        "h": {
          "en": "Any One, or All Three",
          "bn": "যেকোনো একটি, নাকি তিনটিই"
        },
        "p": [
          {
            "en": "Who is meant by whoever does that? Al-Baghawi: whoever does something of these acts. As-Sa'di spells it out with or: shirk with Allah, or killing the sacred soul without right, or zina. At-Tabari's paraphrase joins the three with and. Al-Muyassar says whoever commits any of these major sins meets punishment in the hereafter, then adds a bracketed note on the next verse: the threat of remaining in it forever is for whoever does all of them, or for whoever associates partners with Allah.",
            "bn": "যে তা করে, এখানে কার কথা বলা হচ্ছে? বাগাভী বলেন: যে এই কাজগুলোর কোনো একটি করে। সা'দী 'অথবা' দিয়ে খুলে বলেন: আল্লাহর সঙ্গে শিরক, অথবা অন্যায়ভাবে হারাম প্রাণ হত্যা, অথবা জিনা। তাবারীর ব্যাখ্যায় তিনটি কাজ 'এবং' দিয়ে জোড়া। মুয়াসসার বলেন, যে এই কবীরা গুনাহগুলোর যেকোনোটি করে, সে আখিরাতে শাস্তি পাবে। তারপর পরের আয়াত নিয়ে বন্ধনীর ভেতরে একটি টীকা যোগ করেন: চিরকাল থাকার হুমকি তার জন্য, যে সবগুলো করে, অথবা যে আল্লাহর সঙ্গে শিরক করে।"
          },
          {
            "en": "On the threat, then, al-Baghawi and as-Sa'di tie it to any single act, and al-Muyassar narrows only its eternity to the one who does all three or commits shirk. The article leaves the matter where they leave it. At-Tabari also relays, through his own chains, a story from Abu Hurayra about a woman who asked whether she could repent, and a saying of Abu l-Jawza' on forgiveness; the text grades neither, and both belong to the exception of 25:70.",
            "bn": "হুমকির প্রশ্নে তাহলে বাগাভী ও সা'দী একে যেকোনো একটি কাজের সঙ্গে যুক্ত করেন। মুয়াসসার শুধু চিরস্থায়িত্বের অংশটুকু সীমিত করেন সেই ব্যক্তির মধ্যে, যে তিনটিই করে বা শিরক করে। বিষয়টি এ লেখা সেখানেই রেখে দেয়, যেখানে তাঁরা রেখেছেন। তাবারী নিজের সনদে আবূ হুরায়রা (রাঃ) থেকে এক নারীর ঘটনা আনেন, যে জানতে চেয়েছিল তার তওবা হবে কি না। আবুল জাওযার একটি উক্তিও আনেন মাগফিরাত বিষয়ে। পাঠে কোনোটির মান বলা নেই, আর দুটিই ২৫:৭০ আয়াতের ব্যতিক্রমের সঙ্গে সম্পর্কিত।"
          },
          {
            "en": "That exception follows at once. The article on 25:70 gives Ibn 'Abbas's report about the polytheists who had killed and committed zina and asked whether their past could be expiated, and the separate question of the deliberate killer under 4:93; neither is retold here. What this verse adds is the weight that makes the exception matter: the sins are named, the penalty is named, and only then is the door named.",
            "bn": "সেই ব্যতিক্রম আসে ঠিক পরেই। ২৫:৭০ আয়াতের লেখায় আছে ইবন আব্বাস (রাঃ)-এর বর্ণনা: যে মুশরিকরা হত্যা ও জিনা করেছিল, তারা জানতে চেয়েছিল তাদের অতীতের কোনো কাফফারা আছে কি না। সেখানে ৪:৯৩ আয়াতের অধীনে ইচ্ছাকৃত হত্যাকারীর আলাদা প্রশ্নটিও আছে। এখানে তার কোনোটিই নতুন করে বলা হচ্ছে না। এ আয়াত যা যোগ করে তা হল সেই ভার, যার কারণে ব্যতিক্রমটির এত মূল্য। আগে গুনাহের নাম বলা হয়, তারপর শাস্তির নাম, আর তারপরেই দরজার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Described, Never Licensed",
          "bn": "বর্ণনা আছে, অনুমতি নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes the servants of the Most Merciful by what they avoid, and names the penalty that awaits whoever does these things. It licenses nothing against any living person: not against someone who has killed, someone who has committed zina, or someone who worships other than Allah. It makes no reader a judge or an executor. Its first work is on the reader, who must ask whether these walls stand in his own life.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি রহমানের বান্দাদের পরিচয় দেয় তারা কী থেকে বেঁচে থাকে তা দিয়ে, আর যে এসব করে তার জন্য অপেক্ষমাণ শাস্তির কথা বলে। কোনো জীবিত মানুষের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। যে হত্যা করেছে, যে জিনা করেছে, কিংবা যে আল্লাহ ছাড়া অন্যের ইবাদত করে, কারও বিরুদ্ধেই নয়। কোনো পাঠককে এ আয়াত বিচারক বা দণ্ডদাতা বানায় না। এর প্রথম কাজ যে পড়ছে তার নিজের উপর। তাকেই জিজ্ঞেস করা হচ্ছে, এই প্রাচীরগুলো তার নিজের জীবনে দাঁড়িয়ে আছে কি না।"
          },
          {
            "en": "The placement says the rest. Before the warning come the night prayer and the plea to be spared Hell. After it come the exception of 25:70 and then 25:71: And he who repents and does righteousness does indeed turn to Allah with accepted repentance. The servant of the Most Merciful is not pictured as someone never tempted. He is pictured as someone who keeps these lines, and the verses that follow leave a way back for whoever has crossed one.",
            "bn": "বাকিটা বলে দেয় আয়াতের অবস্থান। সতর্কবাণীর আগে আছে রাতের নামাজ আর জাহান্নাম থেকে বাঁচার দোয়া। তার পরে আসে ২৫:৭০ আয়াতের ব্যতিক্রম, তারপর ২৫:৭১: আর যে তওবা করে ও সৎকাজ করে, সে সত্যিই আল্লাহর দিকে ফিরে আসে, কবুল হওয়া তওবা নিয়ে। রহমানের বান্দার ছবি এমন কারও নয়, যার কখনো প্রলোভন আসেনি। ছবিটা এমন কারও, যে এই সীমাগুলো মেনে চলে। আর যে কোনো একটি সীমা পেরিয়ে গেছে, তার জন্যও পরের আয়াতগুলো ফেরার পথ খোলা রাখে।"
          }
        ]
      }
    ]
  },
  "25:70": {
    "sections": [
      {
        "h": {
          "en": "The Exception That Saves",
          "bn": "যে ব্যতিক্রম রক্ষা করে"
        },
        "p": [
          {
            "en": "Illa man taba wa amana wa 'amila 'amalan salihan: except whoever repents, believes and does righteous work. The verse is an exception, and what it excepts from is the hardest sentence in the closing portrait of al-Furqan. From 25:63 the surah draws the servants of the Most Merciful, and at 25:68 it names three things they never do: invoke another god with Allah, kill a soul Allah has made sacred except by right, and commit zina. Whoever does that meets athama, a penalty, which 25:69 describes as punishment doubled on the Day of Resurrection and an abiding in disgrace.",
            "bn": "ইল্লা মান তাবা ওয়া আমানা ওয়া আমিলা আমালান সালিহা: তবে যে তওবা করে, ঈমান আনে আর নেক আমল করে। আয়াতটা আসলে ব্যতিক্রমের বাক্য। আর যে কথা থেকে ব্যতিক্রম, সূরা ফুরকানের শেষ দিকের ছবিতে সেটাই সবচেয়ে কঠিন কথা। ২৫:৬৩ থেকে সূরাটি রহমানের বান্দাদের ছবি আঁকছে। ২৫:৬৮ আয়াতে এসে জানানো হয়, তিনটি কাজ তারা কখনো করে না: আল্লাহর সাথে অন্য ইলাহকে ডাকে না, আল্লাহ যে প্রাণকে হারাম করেছেন তা ন্যায্য কারণ ছাড়া হত্যা করে না, আর জিনা করে না। যে এসব করে সে আসামের, মানে শাস্তির মুখোমুখি হবে। ২৫:৬৯ আয়াত সেই শাস্তির বিবরণ দেয়: কিয়ামতের দিন দ্বিগুণ আজাব, আর লাঞ্ছিত অবস্থায় সেখানে চিরকাল থাকা।"
          },
          {
            "en": "On that sentence the commentators add short notes. Ma'arif al-Qur'an holds that the doubling belongs to the disbeliever who added these sins to his disbelief, and the Muyassar says the threat of abiding forever is for one who did all of them or who associated partners with Allah. Then everything turns on one particle, illa. At-Tabari reads it straight back onto the threat: whoever does these deeds meets the penalty, except the one who repents. The door opens inside the very sentence that seemed to close it, and it opens after shirk, killing and zina.",
            "bn": "এ কথার উপর তাফসীরকারদের টীকা সংক্ষিপ্ত। মাআরিফুল কুরআনের মতে দ্বিগুণ শাস্তি সেই কাফিরের জন্য, যে কুফরির সাথে এসব গুনাহও যোগ করেছে। মুয়াসসার বলে, চিরকাল থাকার হুমকি তার জন্য যে এর সবগুলো করেছে, কিংবা আল্লাহর সাথে শিরক করেছে। তারপর সবকিছু ঘুরে যায় ছোট্ট একটি শব্দে: ইল্লা, তবে। তাবারী শব্দটাকে সরাসরি জুড়ে দেন হুমকির সাথে। যে এসব করে সে শাস্তি পাবে, তবে যে তওবা করে সে নয়। যে বাক্য দরজা বন্ধ করে দিচ্ছিল বলে মনে হয়েছিল, তার ভেতরেই দরজাটা খুলে গেল। আর খুলল শিরক, হত্যা আর জিনার পরেও।"
          }
        ]
      },
      {
        "h": {
          "en": "What Each Condition Asks",
          "bn": "প্রতিটি শর্তের দাবি"
        },
        "p": [
          {
            "en": "The exception is not a single act, and at-Tabari defines each of its three verbs. Taba: he returned to obedience to Allah by leaving those deeds and turning to what Allah is pleased with. Amana: he affirmed what Muhammad, the Prophet of Allah, brought. 'Amila 'amalan salihan: he acted on the deeds Allah commanded him and stopped at what Allah forbade him. Al-Baghawi gives Qatada's shorter wording: he repented of his sin, believed in his Lord, and did righteous work in what lies between him and his Lord.",
            "bn": "ব্যতিক্রমটা কোনো একক কাজ নয়। তাবারী এর তিনটি ক্রিয়ার প্রতিটির অর্থ আলাদা করে বলেন। তাবা মানে, সে ওই কাজগুলো ছেড়ে আল্লাহর আনুগত্যে ফিরে এসেছে, আর আল্লাহ যাতে সন্তুষ্ট সেদিকে ঝুঁকেছে। আমানা মানে, আল্লাহর নবী মুহাম্মাদ ﷺ যা নিয়ে এসেছেন তা সে সত্য বলে মেনেছে। আমিলা আমালান সালিহা মানে, আল্লাহ যে আমলের হুকুম দিয়েছেন তা সে করেছে, আর যা নিষেধ করেছেন তা থেকে থেমেছে। বাগাভী কাতাদার আরও ছোট ভাষ্য আনেন: সে নিজের গুনাহ থেকে তওবা করেছে, রবের উপর ঈমান এনেছে, আর তার ও তার রবের মাঝের ব্যাপারে নেক আমল করেছে।"
          },
          {
            "en": "As-Sa'di spells repentance out in three parts: to quit the sin at once, to regret what has passed of it, and to resolve firmly never to return. He widens it to these sins and others besides, and he reads the faith here as a sound faith that itself requires leaving sins and doing acts of obedience. The righteous deed, in his words, is one the Lawgiver commanded, done for the face of Allah. Read together, the three verbs describe a person whose direction has changed and whose deeds now show it.",
            "bn": "সা'দী তওবাকে তিন ভাগে খুলে বলেন: সঙ্গে সঙ্গে গুনাহ ছেড়ে দেওয়া, যা হয়ে গেছে তার জন্য অনুতপ্ত হওয়া, আর কখনো ফিরে না যাওয়ার পাকা সংকল্প করা। তাঁর মতে তওবা শুধু এই তিন গুনাহ থেকে নয়, অন্য গুনাহ থেকেও। এখানকার ঈমানকে তিনি পড়েন খাঁটি ঈমান হিসেবে, যে ঈমান নিজেই গুনাহ ছাড়তে আর আনুগত্য করতে বলে। আর নেক আমল তাঁর ভাষায় সেই কাজ, শরীয়ত যার হুকুম দিয়েছে আর যা করা হয়েছে আল্লাহর সন্তুষ্টির জন্য। তিনটি ক্রিয়া একসাথে পড়লে এমন একজন মানুষের ছবি পাওয়া যায়, যার দিক বদলে গেছে আর তার আমলেও সেই বদল ধরা পড়ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Asked for This Verse",
          "bn": "কারা এই আয়াত চেয়েছিল"
        },
        "p": [
          {
            "en": "Sahih al-Bukhari (4810) records the occasion from Sa'id ibn Jubayr, from Ibn 'Abbas (RA): Some people of shirk had killed, and killed much, and committed zina, and committed much. They came to Muhammad ﷺ and said: What you say and call to is good; if only you would tell us that there is an expiation for what we have done. So there came down: And those who do not invoke another god with Allah, nor kill the soul Allah has made sacred except by right, nor commit zina. And there came down: Say, O My servants who have transgressed against themselves, do not despair of the mercy of Allah.",
            "bn": "আয়াতটির প্রেক্ষাপট বুখারী তাঁর সহীহতে (৪৮১০) সাঈদ ইবন জুবায়রের সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেছেন: শিরককারীদের কিছু লোক অনেক হত্যা করেছিল, অনেক জিনা করেছিল। তারা মুহাম্মাদ ﷺ-এর কাছে এসে বলল, আপনি যা বলেন আর যেদিকে ডাকেন তা তো ভালো। আমরা যা করেছি তার কোনো কাফফারা আছে, এ কথাটা যদি আপনি আমাদের জানাতেন! তখন নাজিল হল: আর যারা আল্লাহর সাথে অন্য ইলাহকে ডাকে না, আল্লাহ যে প্রাণকে হারাম করেছেন তা ন্যায্য কারণ ছাড়া হত্যা করে না, আর জিনা করে না। আরও নাজিল হল: বলুন, হে আমার বান্দারা, যারা নিজেদের উপর জুলুম করেছ, আল্লাহর রহমত থেকে নিরাশ হয়ো না।"
          },
          {
            "en": "Ibn Kathir brings this report in his comment on the passage. The verses al-Bukhari names are 25:68 and 39:53, so it gives the occasion of the whole passage, and within it the exception in 25:70 is what answers the question of expiation. The askers did not play down their past. They said they had killed much and fornicated much, granted that the call was good, and asked only whether such a record could be expiated. At-Tabari also records reports from early authorities that name the occasion otherwise; this article rests on al-Bukhari's alone.",
            "bn": "ইবন কাসীর এই অংশের আলোচনায় বর্ণনাটি আনেন। বুখারী যে আয়াতগুলোর নাম নিয়েছেন তা ২৫:৬৮ আর ৩৯:৫৩। অর্থাৎ বর্ণনাটি গোটা অংশের প্রেক্ষাপট জানায়, আর সেই অংশের ভেতরে কাফফারার প্রশ্নের জবাব আসে ২৫:৭০ আয়াতের ব্যতিক্রম থেকে। আর প্রশ্নকারীরা নিজেদের অতীত ছোট করে দেখায়নি। তারা নিজেরাই বলেছে যে অনেক খুন আর অনেক জিনা করেছে। দাওয়াত যে ভালো তাও মেনে নিয়েছে। চেয়েছে শুধু একটা কথা জানতে: এমন আমলনামারও কি কাফফারা হয়? তাবারী পূর্বসূরি আলেমদের কাছ থেকে আরও কিছু বর্ণনা আনেন, যেগুলো প্রেক্ষাপটকে অন্যভাবে বলে। এই প্রবন্ধ কেবল বুখারীর বর্ণনার উপর দাঁড়িয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Traits Exchanged in This Life",
          "bn": "দুনিয়াতেই স্বভাবের বদল"
        },
        "p": [
          {
            "en": "Then the promise: fa-ula'ika yubaddilu-llahu sayyi'atihim hasanat, for those, Allah replaces their evil deeds with good deeds. At-Tabari opens his comment with the words: the people of interpretation differed. Ibn Kathir likewise says there are two sayings, and al-Baghawi lays out the same two. On the first, the exchange happens in this life. In at-Tabari's summary, Allah replaces the ugly deeds of their time in shirk with the good deeds of Islam: faith in place of shirk, the speech of believers in place of the speech of idolaters, chastity in place of zina.",
            "bn": "তারপর প্রতিশ্রুতি: ফা উলাইকা ইউবাদ্দিলুল্লাহু সাইয়্যিআতিহিম হাসানাত, তাদের গুনাহগুলোকে আল্লাহ নেকি দিয়ে বদলে দেবেন। তাবারী তাঁর আলোচনা শুরুই করেন এ কথা দিয়ে: ব্যাখ্যাকারেরা এতে মতভেদ করেছেন। ইবন কাসীরও বলেন, এখানে দুটি মত। বাগাভীও সেই দুই মতই সাজিয়ে দেখান। প্রথম মতে বদলটা ঘটে এই দুনিয়াতেই। তাবারীর সারকথায়, শিরকের জীবনের কুৎসিত আমলের জায়গায় আল্লাহ ইসলামের সুন্দর আমল বসিয়ে দেন। শিরকের জায়গায় ঈমান, মুশরিকদের কথার জায়গায় মুমিনদের কথা, আর জিনার জায়গায় পবিত্রতা।"
          },
          {
            "en": "At-Tabari supports it from Ibn 'Abbas (RA), through 'Ali ibn Abi Talha: they are the believers, who before their faith were upon evil deeds; Allah turned them from that and moved them to good deeds. Through Ibn Jurayj, Ibn 'Abbas gives three pairs: faith for shirk, restraint for killing, chastity for zina. Ibn Kathir adds al-Hasan al-Basri, for whom Allah gave them sincerity for shirk and chastity for immorality, and calls this the view of Abu l-'Aliya, Qatada and a group of others. Al-Baghawi lists Ibn 'Abbas, Sa'id ibn Jubayr, al-Hasan, Mujahid, as-Suddi and ad-Dahhak.",
            "bn": "এ মতের পক্ষে তাবারী আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর কথা আনেন: এরা সেই মুমিন, ঈমানের আগে যারা গুনাহের উপর ছিল। আল্লাহ তাদের সেখান থেকে ফিরিয়ে নেকির দিকে নিয়ে এলেন। ইবন জুরাইজের সূত্রে ইবন আব্বাস (রাঃ) তিনটি জোড়া বলেন: শিরকের বদলে ঈমান, হত্যার বদলে সংযম, জিনার বদলে পবিত্রতা। ইবন কাসীর যোগ করেন হাসান বসরীর কথা। তাঁর মতে আল্লাহ তাদের শিরকের বদলে ইখলাস দিলেন, পাপাচারের বদলে সতীত্ব। ইবন কাসীর বলেন, আবুল আলিয়া, কাতাদা ও আরও একদল আলেমেরও এই মত। বাগাভীর তালিকায় আছেন ইবন আব্বাস (রাঃ), সাঈদ ইবন জুবায়র, হাসান, মুজাহিদ, সুদ্দী ও দাহহাক।"
          },
          {
            "en": "Some state the point bluntly. 'Ata' ibn Abi Rabah, in Ibn Kathir, says: this is in this world; a man is in an ugly state, then Allah exchanges it for good. Al-Qurtubi quotes al-Hasan more sharply still: some people say the exchange is in the Hereafter, and it is not so; the exchange is in this world. Ad-Dahhak, in at-Tabari, puts faith and entry into Islam in the place of shirk, killing and zina, and calls that the exchange in this world. On this saying the verse describes a turned life that people around the penitent can see.",
            "bn": "কেউ কেউ কথাটা খোলাখুলি বলেন। ইবন কাসীরের বর্ণনায় আতা ইবন আবী রাবাহ বলেন: এটা দুনিয়াতেই। মানুষ কুৎসিত অবস্থায় থাকে, তারপর আল্লাহ সেটা বদলে তাকে ভালো দেন। কুরতুবী হাসানের কথা আনেন আরও জোরালো ভাষায়: কিছু লোক বলে বদলটা আখিরাতে, ব্যাপারটা তা নয়, বদল হয় দুনিয়াতেই। তাবারীর বর্ণনায় দাহহাক শিরক, হত্যা আর জিনার জায়গায় বসান আল্লাহর উপর ঈমান আর ইসলামে প্রবেশ, এবং একেই বলেন দুনিয়ার বদল। এই মতে আয়াতটি এমন এক ঘুরে দাঁড়ানো জীবনের কথা বলে, যা তওবাকারীর আশপাশের মানুষ নিজের চোখেই দেখতে পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Entries Turned on the Day",
          "bn": "হিসাবের দিনে আমলনামার বদল"
        },
        "p": [
          {
            "en": "On the second saying, the change reaches the record itself. At-Tabari gives it from Sa'id ibn al-Musayyib: their evil deeds become good deeds for them on the Day of Resurrection. Al-Baghawi names Sa'id ibn al-Musayyib and Makhul, and speaks of the evil deeds they did in Islam. Ibn Kathir reports 'Ali ibn al-Husayn saying, in the Hereafter, and Makhul saying, He forgives them and makes them good deeds. Al-Qurtubi says the meaning is narrated from Salman al-Farisi, Sa'id ibn Jubayr and others, so Sa'id ibn Jubayr's name appears on both lists, depending on the book.",
            "bn": "দ্বিতীয় মতে বদলটা পৌঁছে যায় আমলনামা পর্যন্ত। তাবারী এটি আনেন সাঈদ ইবনুল মুসাইয়্যিব থেকে: কিয়ামতের দিন তাদের গুনাহগুলো তাদের জন্য নেকি হয়ে যাবে। বাগাভী এই মতের লোক হিসেবে সাঈদ ইবনুল মুসাইয়্যিব ও মাকহুলের নাম নেন, আর বলেন ইসলামে থাকা অবস্থায় করা গুনাহের কথা। ইবন কাসীর আলী ইবনুল হুসাইনের কথা আনেন: আখিরাতে। মাকহুলের কথাও আনেন: আল্লাহ তা মাফ করে দেন, তারপর নেকি বানিয়ে দেন। কুরতুবী বলেন, এই অর্থ সালমান ফারসী, সাঈদ ইবন জুবায়র ও অন্যদের থেকে বর্ণিত। ফলে কোন কিতাব দেখছেন তার উপর নির্ভর করে সাঈদ ইবন জুবায়রের নাম দুই তালিকাতেই পাওয়া যায়।"
          },
          {
            "en": "Sahih Muslim (190) carries this saying's narration, from Abu Dharr (RA): the Messenger of Allah ﷺ said: I know the last of the people of Paradise to enter it and the last of the people of the Fire to come out of it. He is a man brought on the Day of Resurrection, and it is said: Show him his small sins, and keep his great sins from him. So his small sins are shown to him, and it is said: On such and such a day you did such and such, and on such and such a day you did such and such. He says: Yes.",
            "bn": "এই মতের পক্ষে যে বর্ণনা আনা হয় তা সহীহ মুসলিমে (১৯০) আছে। আবু যার (রাঃ) বলেন, রাসূলুল্লাহ ﷺ বলেছেন: আমি জানি জান্নাতবাসীদের মধ্যে সবার শেষে কে জান্নাতে ঢুকবে, আর জাহান্নামবাসীদের মধ্যে সবার শেষে কে সেখান থেকে বের হবে। সে এমন এক লোক, যাকে কিয়ামতের দিন হাজির করা হবে। বলা হবে: তার সামনে তার ছোট গুনাহগুলো পেশ করো, আর বড়গুলো তার কাছ থেকে সরিয়ে রাখো। তখন তার ছোট গুনাহগুলো তার সামনে তুলে ধরা হবে। বলা হবে: অমুক দিন তুমি এই এই করেছিলে, অমুক দিন এই এই করেছিলে। সে বলবে: হ্যাঁ।"
          },
          {
            "en": "The hadith continues: He cannot deny it, and he is afraid that his great sins will be shown to him. Then it is said to him: In place of every evil deed you have a good deed. He says: My Lord, I have done things I do not see here. Abu Dharr said: I saw the Messenger of Allah ﷺ laugh until his molars showed. At-Tabari, Ibn Kathir, al-Qurtubi and al-Baghawi all bring this hadith under the verse, and as-Sa'di refers to it. In it the man is shown his sins first, and the exchange follows.",
            "bn": "হাদীসের বাকি অংশ: সে অস্বীকার করতে পারবে না, আর মনে মনে ভয় পাবে যে বড় গুনাহগুলোও না জানি সামনে আনা হয়। তখন তাকে বলা হবে: প্রতিটি গুনাহের জায়গায় তোমার জন্য একটি করে নেকি। সে বলবে: হে আমার রব, আমি তো এমন কিছু কাজও করেছি যেগুলো এখানে দেখছি না। আবু যার (রাঃ) বলেন: আমি রাসূলুল্লাহ ﷺ-কে এমনভাবে হাসতে দেখেছি যে তাঁর মাড়ির দাঁত দেখা যাচ্ছিল। তাবারী, ইবন কাসীর, কুরতুবী আর বাগাভী সবাই হাদীসটি এই আয়াতের আলোচনায় আনেন, আর সা'দীও এর দিকে ইঙ্গিত করেন। এই বর্ণনায় লোকটির সামনে আগে তার গুনাহ তুলে ধরা হয়, বদল আসে তার পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighing the Two Sayings",
          "bn": "দুই মতের ওজন"
        },
        "p": [
          {
            "en": "At-Tabari does not leave the question open. He judges the first saying the more correct: the deeds of their shirk are exchanged for good deeds in Islam, by moving them from what angers Allah to what pleases Him. His reason is that the evil deeds have already passed with their ugliness, and a thing that has passed cannot be turned into its opposite. Otherwise, he argues, the disbeliever's shirk itself would become faith on the Day and every sin an act of obedience, which no person of sense holds.",
            "bn": "তাবারী প্রশ্নটা খোলা রাখেন না। তাঁর বিচারে প্রথম মতটিই বেশি সঠিক: আল্লাহ যাতে অসন্তুষ্ট সেখান থেকে সরিয়ে যাতে সন্তুষ্ট সেদিকে নিয়ে গিয়ে তিনি তাদের শিরকের জীবনের আমলকে ইসলামের নেক আমল দিয়ে বদলে দেন। কারণ হিসেবে তিনি বলেন, গুনাহগুলো তো তাদের কদর্যতা নিয়েই অতীত হয়ে গেছে। যা ঘটে গেছে তাকে উল্টো জিনিসে রূপান্তর করা যায় না। নইলে কাফিরের শিরক নিজেই কিয়ামতের দিন ঈমান হয়ে যেত, আর প্রতিটি নাফরমানি হয়ে যেত আনুগত্য। তাবারীর ভাষায়, বুদ্ধিমান কেউ এমন কথা বলে না।"
          },
          {
            "en": "Ibn Kathir explains the second saying through the penitent's own heart. Whenever he remembers what has passed, he regrets it, says inna li-llah, and asks forgiveness, so in that respect the sin turns into obedience. On the Day, even if he finds it written against him, it does not harm him and becomes a good deed in his record. As-Sa'di holds both at once: their deeds and words change from evil to good, and the very evil deeds, each followed by repentance, turning and obedience, are changed into good deeds, which he calls the apparent sense of the verse.",
            "bn": "ইবন কাসীর দ্বিতীয় মতটি বোঝান তওবাকারীর অন্তর দিয়ে। অতীতের কথা যখনই তার মনে পড়ে, সে অনুতপ্ত হয়, ইন্না লিল্লাহ পড়ে, ইস্তিগফার করে। এই অর্থে গুনাহটাই তার জন্য আনুগত্য হয়ে যায়। কিয়ামতের দিন সে গুনাহটা লেখা অবস্থায় পেলেও তা তার কোনো ক্ষতি করবে না, বরং আমলনামায় নেকি হয়ে যাবে। সা'দী দুটোকে একসাথে ধরেন। তাঁর মতে তাদের কথা ও কাজ মন্দ থেকে ভালোর দিকে বদলে যায়। আবার যে গুনাহগুলো তারা করেছিল, যার প্রতিটির পরে তারা তওবা, আল্লাহর দিকে ফেরা আর আনুগত্য এনেছে, সেই গুনাহগুলোও নেকিতে বদলে যায়। তিনি একে আয়াতের বাহ্যিক অর্থ বলেন।"
          },
          {
            "en": "Al-Qurtubi gathers still more. An-Nahhas counted among the best things said that in place of 'disbeliever' is written 'believer', and in place of 'disobedient', 'obedient'. Az-Zajjaj said the evil deed is not made a good deed; repentance is put in its place, with the good deed alongside it. Others took the exchange as a word for forgiveness. Al-Qurtubi's own comment is that it is not far from Allah's generosity, once a servant's repentance is sound, to put a good deed in the place of every evil one. This article leaves the sayings standing as the books leave them.",
            "bn": "কুরতুবী আরও কিছু মত জড়ো করেন। নাহহাসের মতে এ বিষয়ে যা বলা হয়েছে তার মধ্যে সবচেয়ে সুন্দর কথাগুলোর একটি হল, যেখানে 'কাফির' লেখা ছিল সেখানে লেখা হয় 'মুমিন', আর যেখানে 'নাফরমান' ছিল সেখানে 'অনুগত'। জাজ্জাজ বলেন, গুনাহকে নেকি বানানো হয় না। গুনাহের জায়গায় বসানো হয় তওবা, আর তওবার সাথে আসে নেক আমল। কেউ কেউ বলেছেন, এই বদল মানে আসলে মাফ করে দেওয়া। কুরতুবীর নিজের মন্তব্য হল, বান্দার তওবা খাঁটি হলে প্রতিটি গুনাহের জায়গায় একটি করে নেকি বসিয়ে দেওয়া আল্লাহর দয়ার কাছে অসম্ভব কিছু নয়। কিতাবগুলো মতগুলোকে যেভাবে রেখেছে, এই প্রবন্ধও সেভাবেই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Killer's Repentance",
          "bn": "হত্যাকারীর তওবা"
        },
        "p": [
          {
            "en": "Ibn Kathir draws a ruling from the exception: it shows that a killer's repentance is valid. He finds no contradiction with 4:93, which threatens whoever kills a believer deliberately with Hell forever, because that Madinan verse is unqualified and is read as referring to one who did not repent, while this verse is qualified by repentance. He adds 4:48, and points to the authentic Sunnah, naming the story of the man who killed a hundred and then repented.",
            "bn": "ইবন কাসীর এই ব্যতিক্রম থেকে একটি বিধান বের করেন: হত্যাকারীর তওবাও সহীহ। ৪:৯৩ আয়াতে ইচ্ছাকৃতভাবে কোনো মুমিনকে হত্যাকারীর জন্য চিরস্থায়ী জাহান্নামের হুমকি আছে। ইবন কাসীর এর সাথে কোনো বিরোধ দেখেন না। তাঁর ব্যাখ্যায় মদীনায় নাজিল হওয়া সেই আয়াত শর্তহীন, তাই তাকে ধরা হবে যে তওবা করেনি তার বেলায়। আর এই আয়াত তওবার শর্তে বাঁধা। তিনি ৪:৪৮ আয়াতও আনেন, আর সহীহ সুন্নাহর দিকে ইঙ্গিত করেন। নাম নেন সেই লোকের ঘটনার, যে একশো জনকে হত্যা করে তারপর তওবা করেছিল।"
          },
          {
            "en": "Others weighed it differently. Al-Qurtubi says there is no disagreement among the scholars that the exception covers the disbeliever and the fornicator, and that they differed over the Muslim who kills, a question he treats under an-Nisa'. Ad-Dahhak, in at-Tabari, notes that the al-Furqan verse and 39:53 are Makkan, that 4:93 came down in Madina eight years later, and calls it vague, with no way out. The disagreement is real, and it stays here as the books record it.",
            "bn": "অন্যরা বিষয়টা অন্যভাবে মেপেছেন। কুরতুবী বলেন, কাফির আর জিনাকারী যে এই ব্যতিক্রমের ভেতরে পড়ে, তাতে আলেমদের কোনো মতভেদ নেই। মতভেদ হয়েছে মুসলিম হত্যাকারীকে নিয়ে, যার আলোচনা তিনি সূরা নিসায় করেছেন। তাবারীর বর্ণনায় দাহহাক বলেন, সূরা ফুরকানের আয়াত আর ৩৯:৫৩ দুটোই মক্কায় নাজিল। আর ৪:৯৩ নাজিল হয়েছে মদীনায়, ৮ বছর পরে। সেটিকে তিনি বলেন অস্পষ্ট, যাতে বের হওয়ার কোনো পথ নেই। মতভেদটা সত্যিকারের, আর কিতাবগুলো যেভাবে লিখেছে, এখানেও তা সেভাবেই থাকছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ghafur, Rahim, and the Reader",
          "bn": "গাফুর, রাহীম, আর পাঠক"
        },
        "p": [
          {
            "en": "Wa kana-llahu ghafuran rahima. At-Tabari glosses it: Allah pardons the sins of those of His servants who repent and return to His obedience, and has mercy on them by not punishing them for those sins after their repentance. As-Sa'di finds the mercy in a sequence: He called them to repentance after they had openly defied Him with enormities, then gave them the success to repent, then accepted it from them.",
            "bn": "ওয়া কানাল্লাহু গাফুরার রাহীমা। তাবারীর ব্যাখ্যায়, বান্দাদের মধ্যে যে তওবা করে আর তাঁর আনুগত্যে ফিরে আসে, আল্লাহ তার গুনাহ মাফ করেন। আর তওবার পর সেই গুনাহের জন্য তাকে শাস্তি না দিয়ে তার উপর রহম করেন। সা'দী রহমতটা দেখেন একটি ধারাবাহিকতায়। বড় বড় গুনাহ করে যারা প্রকাশ্যে তাঁর বিরুদ্ধে দাঁড়িয়েছিল, আল্লাহ তাদের তওবার দিকে ডাকলেন। তারপর তওবার তাওফিক দিলেন। তারপর তা কবুল করলেন।"
          },
          {
            "en": "The three sins of 25:68 are named to describe what the servants of the Most Merciful avoid; the verse describes, and it licenses nothing against any living person or community, and no verdict on anyone's past. 25:71 follows: whoever repents and does righteousness has turned to Allah with a true turning, and from 25:72 the portrait resumes. The application belongs to the reader, who knows his own record and finds that the exception still names the way: repentance, faith and righteous work.",
            "bn": "২৫:৬৮ আয়াতের তিনটি গুনাহের উল্লেখ এসেছে রহমানের বান্দারা কী থেকে দূরে থাকে তা বোঝাতে। আয়াতটি কেবল বর্ণনা দেয়। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না, কারও অতীত নিয়ে রায় দেওয়ারও না। এরপর ২৫:৭১ বলে, যে তওবা করে আর নেক আমল করে, সে সত্যিকার অর্থেই আল্লাহর দিকে ফিরে আসে। ২৫:৭২ থেকে আবার ছবিটা এগোতে থাকে। আয়াতটা কোথায় খাটে, তা পাঠকের নিজের ব্যাপার। নিজের আমলনামা তিনিই জানেন, আর দেখতে পান যে এই ব্যতিক্রম এখনো পথটা দেখিয়ে দিচ্ছে: তওবা, ঈমান আর নেক আমল।"
          }
        ]
      }
    ]
  },
  "25:72": {
    "sections": [
      {
        "h": {
          "en": "Inside the Portrait",
          "bn": "রহমানের বান্দাদের ছবিতে"
        },
        "p": [
          {
            "en": "Wa-lladhina la yashhaduna-z-zura wa idha marru bi-l-laghwi marru kirama: and those who do not witness az-zur, and when they pass by idle talk, pass by with dignity. Ibn Kathir opens by calling this, too, an attribute of the servants of the Most Merciful, the portrait that begins at 25:63. Ma'arif al-Qur'an counts the verse's two halves as the tenth and eleventh characteristics. One clause is about where these people will not stand; the other is about how they move when they cannot avoid passing by.",
            "bn": "ওয়াল্লাযীনা লা ইয়াশহাদূনায যূরা ওয়া ইযা মাররূ বিল লাগবি মাররূ কিরামা: আর যারা যূরে উপস্থিত হয় না, আর অনর্থক কথাবার্তার পাশ দিয়ে গেলে মর্যাদা নিয়ে চলে যায়। ইবন কাসীর শুরুতেই বলেন, এটিও রহমানের বান্দাদের একটি গুণ। এই ছবির শুরু ২৫:৬৩ আয়াতে। মাআরিফুল কুরআন আয়াতের দুই অংশকে দশম ও একাদশ গুণ হিসেবে গোনে। প্রথম অংশ বলে তারা কোথায় দাঁড়ায় না। দ্বিতীয় অংশ বলে, পাশ কাটানো যখন এড়ানো যায় না, তখন তারা কীভাবে চলে।"
          },
          {
            "en": "Around it the portrait keeps moving. Just before, 25:70 and 25:71 open the way of repentance to whoever turns back. Just after, 25:73 says that when these people are reminded of their Lord's signs they do not fall upon them deaf and blind; Ibn Kathir's abridged commentary calls this a trait of the believers, sets it beside 8:2, and contrasts those who hear the verses and are not moved. Then come the prayer for family in 25:74, the reward in 25:75 and 25:76, and the surah's closing word in 25:77.",
            "bn": "এর আশপাশে ছবিটা এগিয়ে চলে। ঠিক আগে ২৫:৭০ ও ২৫:৭১ আয়াত ফিরে আসা যে-কারও জন্য তওবার পথ খুলে দেয়। ঠিক পরে ২৫:৭৩ আয়াত বলে, রবের আয়াত দিয়ে উপদেশ দেওয়া হলে তারা তার উপর বধির ও অন্ধের মতো পড়ে থাকে না। ইবন কাসীরের সংক্ষিপ্ত তাফসীর একে মুমিনদের গুণ বলে, পাশে রাখে ৮:২ আয়াত, আর তুলনা টানে তাদের সঙ্গে যারা আয়াত শোনে অথচ নড়ে না। এরপর আসে ২৫:৭৪ আয়াতে পরিবারের জন্য দোয়া, ২৫:৭৫ ও ২৫:৭৬ আয়াতে প্রতিদান, আর ২৫:৭৭ আয়াতে সূরার শেষ কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "One Word, Many Answers",
          "bn": "এক শব্দ, অনেক জবাব"
        },
        "p": [
          {
            "en": "At-Tabari begins by saying plainly that the interpreters differed over the zur these people do not witness. Some said shirk. He cites ad-Dahhak with that single word, and Ibn Zayd, who said the verse meant the Emigrants and the zur was the polytheists' speech to their gods and their glorifying of them. Al-Baghawi gives shirk from ad-Dahhak and most of the commentators, and al-Qurtubi, who calls shirk and the glorifying of rivals the greatest zur, names ad-Dahhak, Ibn Zayd and Ibn 'Abbas for it. Others, in at-Tabari's chain from Mujahid, said: they do not listen to singing.",
            "bn": "তাবারী শুরুতেই সোজাসুজি বলে দেন, এরা যে যূরে উপস্থিত হয় না, সেই যূরের অর্থ নিয়ে ব্যাখ্যাকারদের মতভেদ আছে। একদল বলেছেন শিরক। তিনি দাহহাক থেকে এই এক শব্দই উদ্ধৃত করেন। ইবন যায়দ বলেছেন, আয়াতটি মুহাজিরদের কথা বলছে, আর যূর হলো মুশরিকরা তাদের দেবতাদের উদ্দেশে যা বলত এবং তাদের যেভাবে সম্মান দেখাত। বাগাভী শিরকের ব্যাখ্যা দেন দাহহাক ও অধিকাংশ মুফাসসির থেকে। কুরতুবী শিরক আর শরীকদের সম্মান করাকে সবচেয়ে বড় যূর বলেন এবং এ ব্যাখ্যার জন্য দাহহাক, ইবন যায়দ ও ইবন আব্বাস (রাঃ)-এর নাম নেন। অন্যরা, তাবারীর সনদে মুজাহিদ থেকে, বলেছেন: তারা গান শোনে না।"
          },
          {
            "en": "Ibn Jurayj, in at-Tabari, said lying. Another reading names the festivals of the polytheists, a'yad al-mushrikin: Ibn Kathir gives it from Abu al-'Aliyah, Tawus, Muhammad ibn Sirin, ad-Dahhak, ar-Rabi' ibn Anas and others, al-Baghawi from Mujahid, and al-Qurtubi from Ibn 'Abbas in one report. 'Ikrimah, in al-Qurtubi, said it was a game of the Jahiliyyah called az-zur. Muhammad ibn al-Hanafiyyah, in Ibn Kathir and al-Baghawi, said amusement and singing. 'Amr ibn Qays said gatherings of evil and obscenity, and Malik reported from az-Zuhri that it was wine-drinking, which they neither attend nor desire.",
            "bn": "তাবারীতে ইবন জুরাইজ বলেছেন মিথ্যা। আরেক মতে যূর হলো মুশরিকদের উৎসব, আ'ইয়াদুল মুশরিকীন। ইবন কাসীর এ মত আনেন আবুল আলিয়া, তাউস, মুহাম্মাদ ইবন সীরীন, দাহহাক, রাবী ইবন আনাস ও আরও কয়েকজন থেকে। বাগাভী আনেন মুজাহিদ থেকে, আর কুরতুবী এক বর্ণনায় ইবন আব্বাস (রাঃ) থেকে। কুরতুবীতে ইকরিমা বলেছেন, এটি জাহিলিয়াতের একটি খেলা, যার নামই ছিল যূর। ইবন কাসীর ও বাগাভীতে মুহাম্মাদ ইবনুল হানাফিয়্যা বলেছেন খেল-তামাশা ও গান। আমর ইবন কায়স বলেছেন মন্দ ও অশ্লীলতার মজলিস। আর মালিক যুহরী থেকে বর্ণনা করেছেন, এটি মদপান, যেখানে তারা হাজির হয় না, যার প্রতি আগ্রহও রাখে না।"
          },
          {
            "en": "Al-Baghawi adds wailing (an-nawh), introduced only with it was said, and Qatadah's they do not help the people of falsehood in their falsehood. The same name can stand behind two readings: ad-Dahhak is cited for shirk in at-Tabari and for the festivals in Ibn Kathir, and Mujahid for singing in at-Tabari and for the festivals in al-Baghawi. The sources lay these readings side by side, and this article keeps them that way, choosing none of them.",
            "bn": "বাগাভী আরও আনেন বিলাপ, আন-নাওহ, যা তিনি কেবল 'বলা হয়' বলে উল্লেখ করেন। সঙ্গে কাতাদার কথা: তারা বাতিলপন্থীদের বাতিল কাজে সাহায্য করে না। লক্ষ করার মতো, একই নাম দুই মতের পেছনে দাঁড়িয়ে আছে। তাবারীতে দাহহাক শিরকের পক্ষে, ইবন কাসীরে উৎসবের পক্ষে। তাবারীতে মুজাহিদ গানের পক্ষে, বাগাভীতে উৎসবের পক্ষে। উৎসগুলো মতগুলোকে পাশাপাশি রেখেছে। এই লেখাও সেভাবেই রাখছে, কোনোটিকে বেছে না নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Falsehood Dressed as Truth",
          "bn": "সত্যের সাজে মিথ্যা"
        },
        "p": [
          {
            "en": "At-Tabari does not leave the list as a list. The root of zur, he says, is making a thing look fair and describing it otherwise than it is, until whoever hears or sees it imagines it to be something it is not. Shirk enters that, being made attractive to its people until they think it true. Singing enters it, made sweet by the trilling of the voice. Lying enters it, dressed up until the liar himself thinks it true. Al-Baghawi gives the same root: zur is gilding falsehood so that it seems true.",
            "bn": "তাবারী তালিকাটিকে নিছক তালিকা হিসেবে ফেলে রাখেন না। তিনি বলেন, যূরের মূল অর্থ হলো কোনো জিনিসকে সুন্দর করে দেখানো, তার যা গুণ তার উল্টো বর্ণনা দেওয়া, যাতে যে শোনে বা দেখে তার মনে হয় জিনিসটা আসলে যা, তা নয়। শিরক এর মধ্যে পড়ে, কারণ শিরককারীদের চোখে তা এমন সাজানো যে তারা বাতিলকে হক ভাবে। গান এর মধ্যে পড়ে, কারণ সুরের ওঠানামা শ্রোতার কানে তাকে মিষ্টি করে তোলে। মিথ্যাও পড়ে, কারণ মিথ্যুক তাকে এমন সাজায় যে নিজেই তাকে সত্য ভাবতে থাকে। বাগাভীও একই মূল অর্থ দেন। তাঁর ভাষায়, যূর হলো বাতিলের গায়ে এমন প্রলেপ, যাতে তা হক বলে মনে হয়।"
          },
          {
            "en": "From that root at-Tabari draws his ruling: they witness nothing of falsehood, neither shirk nor singing nor lying nor anything else bearing the name, because Allah made the description general, and nothing may be singled out of it without a binding proof from a report or from reason. Ma'arif al-Qur'an likewise sees no contradiction among the explanations. Not every reading fared equally, though. Ibn al-'Arabi, quoted by al-Qurtubi, accepted lying, since all of it returns to lying, but said singing does not reach that limit; al-Qurtubi replied that some singing does, such as verse describing beautiful faces and wine.",
            "bn": "এই মূল থেকে তাবারী নিজের সিদ্ধান্ত টানেন: তারা কোনো বাতিলেই উপস্থিত হয় না, না শিরক, না গান, না মিথ্যা, না এমন আর কিছু যার উপর যূর নামটি বসে। কারণ আল্লাহ তাদের গুণ বর্ণনায় কথাটি ব্যাপক রেখেছেন, আর বর্ণনা বা যুক্তি থেকে অবশ্যগ্রহণীয় প্রমাণ ছাড়া এর ভেতর থেকে কিছুকে আলাদা করা যায় না। মাআরিফুল কুরআনও ব্যাখ্যাগুলোর মধ্যে কোনো বিরোধ দেখে না। তবে সব মত সমান সমাদর পায়নি। কুরতুবী ইবনুল আরাবীর কথা উদ্ধৃত করেন: যূর মানে মিথ্যা, এ মত ঠিক, কারণ সবই শেষে মিথ্যায় গিয়ে ঠেকে। কিন্তু যূর মানে গান, এ মত সে সীমায় পৌঁছায় না। কুরতুবী জবাব দেন, কিছু গান সে সীমায় পৌঁছায়, যেমন সুন্দর চেহারা আর মদের বর্ণনা দেওয়া কবিতা।"
          }
        ]
      },
      {
        "h": {
          "en": "Present At, or Testifying To",
          "bn": "হাজির থাকা, না সাক্ষ্য দেওয়া"
        },
        "p": [
          {
            "en": "The verb carries a second question, since shahida can mean to be present at something or to bear witness to it. Al-Qurtubi's own gloss takes the first: they do not attend lying and falsehood, nor look on at it. He then reports the other from 'Ali ibn Abi Talhah and Muhammad ibn 'Ali: they do not testify to zur, from shahadah, testimony, not mushahadah, presence. Al-Baghawi gives it from 'Ali ibn Talhah, as his text names him. Ibn Kathir records it too, defining false testimony as deliberately lying against someone else.",
            "bn": "ক্রিয়াটি আরেকটি প্রশ্ন তোলে। শাহিদা মানে কোনো কিছুতে হাজির থাকা, আবার কোনো কিছুর সাক্ষ্য দেওয়াও। কুরতুবীর নিজের ব্যাখ্যা প্রথমটি নেয়: তারা মিথ্যা ও বাতিলে হাজির হয় না, তা চেয়ে দেখেও না। এরপর তিনি আলী ইবন আবী তালহা ও মুহাম্মাদ ইবন আলী থেকে অন্য মতটি আনেন: তারা যূরের সাক্ষ্য দেয় না। এখানে শব্দটি শাহাদা অর্থাৎ সাক্ষ্য থেকে, মুশাহাদা অর্থাৎ উপস্থিতি থেকে নয়। বাগাভী মিথ্যা সাক্ষ্যের মতটি আনেন আলী ইবন তালহা থেকে, তাঁর পাঠে নামটি এভাবেই আছে। ইবন কাসীরও সাক্ষ্যের মতটি উল্লেখ করেন, আর মিথ্যা সাক্ষ্যের সংজ্ঞা দেন: জেনেশুনে অন্যের বিরুদ্ধে মিথ্যা বলা।"
          },
          {
            "en": "Then Ibn Kathir weighs it: what is more apparent from the context is that they do not attend az-zur, which is why the verse goes on to passing by laghw. They do not attend it, and if their way happens to cross it, they pass on unsoiled. As-Sa'di also reads attendance, then argues that whoever will not even attend it is all the more bound not to say or do it, so false testimony enters the verse by priority. The Muyassar holds both readings together: they do not testify with lies, and they do not attend its gatherings.",
            "bn": "এরপর ইবন কাসীর দুই মতের ওজন করেন। তিনি বলেন, প্রসঙ্গ থেকে বেশি স্পষ্ট হলো, তারা যূরে হাজির হয় না। এ কারণেই আয়াতটি এরপর লাগবের পাশ দিয়ে যাওয়ার কথা বলে। তারা সেখানে যায় না, আর পথে হঠাৎ পড়ে গেলে পার হয়ে যায়, তার কোনো কিছুতে নিজেকে কলুষিত না করে। সা'দীও উপস্থিতির অর্থ নেন। তারপর যুক্তি দেন, যে লোক সেখানে হাজিরই হয় না, তার জন্য তা বলা বা করা থেকে বিরত থাকা আরও বেশি জরুরি। তাই মিথ্যা সাক্ষ্য আরও জোরালোভাবে আয়াতের আওতায় আসে। মুয়াসসার দুটো অর্থই একসঙ্গে ধরে রাখে: তারা মিথ্যা সাক্ষ্য দেয় না, আর মিথ্যার মজলিসে হাজিরও হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning He Kept Repeating",
          "bn": "বারবার বলা এক সতর্কবাণী"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches one hadith to the testimony reading, citing it from the two Sahihs through Abu Bakrah (RA). Al-Bukhari's wording, in his Sahih, number 5976, reads: \"Shall I not tell you of the greatest of the major sins?\" We said: Yes, Messenger of Allah. He said: \"Associating partners with Allah, and undutifulness to parents.\" He had been reclining, and he sat up and said: \"Beware, false speech and false testimony; beware, false speech and false testimony.\" He kept saying it until I said: he will not stop. The repetition, and the change of posture before it, is part of the report.",
            "bn": "ইবন কাসীর সাক্ষ্যের মতটির সঙ্গে একটি হাদীস জুড়ে দেন, দুই সহীহ থেকে, আবূ বাকরা (রাঃ)-এর সূত্রে। সহীহ বুখারীর ৫৯৭৬ নম্বরে বুখারীর পাঠ এই: \"আমি কি তোমাদের সবচেয়ে বড় কবীরা গুনাহের কথা জানাব না?\" আমরা বললাম, অবশ্যই, হে আল্লাহর রাসূল। তিনি বললেন, \"আল্লাহর সঙ্গে শরীক করা, আর পিতামাতার অবাধ্য হওয়া।\" তিনি হেলান দিয়ে ছিলেন, এবার উঠে বসলেন এবং বললেন, \"সাবধান, মিথ্যা কথা আর মিথ্যা সাক্ষ্য। সাবধান, মিথ্যা কথা আর মিথ্যা সাক্ষ্য।\" তিনি কথাটি বলেই চললেন, শেষে আমি মনে মনে বললাম, তিনি থামবেন না। বারবার বলা, আর তার আগে বসার ভঙ্গি বদলানো, দুটোই বর্ণনার অংশ।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both report that 'Umar ibn al-Khattab (RA) used to have a false witness flogged forty lashes, his face blackened, and paraded through the market; al-Qurtubi adds that his head was shaved. Al-Qurtubi also records that most scholars held such a witness's testimony is never accepted again, even after repentance and reform, his affair resting with Allah, and he notes a further view that accepts it once his state has improved.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই বর্ণনা করেন, উমার ইবনুল খাত্তাব (রাঃ) মিথ্যা সাক্ষীকে চল্লিশ বেত্রাঘাত করাতেন, তার মুখে কালি মাখাতেন এবং বাজারে ঘোরাতেন। কুরতুবী যোগ করেন, তার মাথাও মুড়িয়ে দেওয়া হতো। কুরতুবী আরও উল্লেখ করেন, অধিকাংশ আলেমের মতে এমন সাক্ষীর সাক্ষ্য আর কখনো গ্রহণ করা হবে না, সে তওবা করলেও আর তার অবস্থা ভালো হলেও। তার বিষয়টি আল্লাহর হাতে। তিনি আরেকটি মতও উল্লেখ করেন, যাতে অবস্থা ভালো হলে সাক্ষ্য গ্রহণ করা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Counts as Laghw",
          "bn": "লাগব বলতে কী বোঝায়"
        },
        "p": [
          {
            "en": "On the second half, at-Tabari again reports a disagreement. Mujahid, through Ibn Abi Najih, said the laghw is the hurtful talk the polytheists aimed at the believers, and passing nobly means pardoning it. Through al-'Awwam ibn Hawshab, Mujahid said that when marriage relations were mentioned they held back from it, and Sayyar said that when they passed by obscene talk they held back. Ibn Zayd said these were the Emigrants and the laghw was the falsehood the polytheists were engaged in, and he recited from 22:30: so shun the filth of idols.",
            "bn": "আয়াতের দ্বিতীয় অংশ নিয়েও তাবারী মতভেদ তুলে ধরেন। ইবন আবী নাজীহের সূত্রে মুজাহিদ বলেছেন, এখানে লাগব মানে মুশরিকরা মুমিনদের যে কষ্টদায়ক কথা বলত। আর মর্যাদা নিয়ে চলে যাওয়ার অর্থ তা মাফ করে দেওয়া। আওয়াম ইবন হাওশাবের সূত্রে মুজাহিদ বলেছেন, দাম্পত্য সম্পর্কের প্রসঙ্গ উঠলে তারা তা থেকে বিরত থাকত। সাইয়ার বলেছেন, অশ্লীল কথার পাশ দিয়ে গেলে তারা মুখ বন্ধ রাখত। ইবন যায়দ বলেছেন, এরা মুহাজির, আর লাগব হলো মুশরিকরা যে বাতিলে ডুবে ছিল তা। তিনি ২২:৩০ আয়াত থেকে পড়েছেন: অতএব মূর্তির অপবিত্রতা থেকে বেঁচে থাকো।"
          },
          {
            "en": "That same verse, 22:30, goes on: and shun false speech, qawl az-zur. Al-Hasan said that laghw, all of it, is sins, and al-Qurtubi calls that the comprehensive answer. Al-Qurtubi defines laghw as every worthless word or deed, including singing and amusement, the polytheists' foolishness and harm, and talk of women. As-Sa'di frames it as speech with no benefit for religion or for this world, like the talk of fools. At-Tabari's own ruling: in Arabic laghw is any false word or deed with no reality or basis, or whatever is held to be ugly.",
            "bn": "ঐ ২২:৩০ আয়াতই এরপর বলে: আর মিথ্যা কথা থেকে বেঁচে থাকো, কাওলায যূর। হাসান বলেছেন, লাগব পুরোটাই গুনাহ। কুরতুবী একে সবকিছু ধারণ করা জবাব বলেন। কুরতুবীর সংজ্ঞায় লাগব হলো প্রতিটি মূল্যহীন কথা বা কাজ। এর মধ্যে পড়ে গান ও খেল-তামাশা, মুশরিকদের নির্বুদ্ধিতা ও মুমিনদের প্রতি তাদের কষ্টদায়ক আচরণ, আর নারীদের নিয়ে কথা। সা'দী একটু অন্যভাবে বলেন: এমন কথা যাতে দ্বীন বা দুনিয়ার কোনো উপকার নেই, যেমন নির্বোধদের কথাবার্তা। তাবারীর নিজের সিদ্ধান্ত হলো, আরবি ভাষায় লাগব মানে এমন যেকোনো বাতিল কথা বা কাজ যার কোনো বাস্তবতা বা ভিত্তি নেই, অথবা যা কুৎসিত বলে গণ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Many Ways to Pass Nobly",
          "bn": "সম্মানের সঙ্গে চলার নানা রূপ"
        },
        "p": [
          {
            "en": "Kiram, the noble or dignified, carries the verse's whole instruction on manner. Al-Qurtubi explains it as passing turned away and disapproving, not content with it, not colluding with it, not sitting with its people, as the noble pass, who do not enter into falsehood. He and al-Baghawi both cite the idiom takarrama fulan 'amma yashinuhu, he held himself too honourable for what would disgrace him. Al-Baghawi adds speed: hurrying and turning away. As-Sa'di says they keep themselves above wading into it, since even sinless idle talk is foolishness and a loss of dignity.",
            "bn": "কিরাম অর্থাৎ সম্মানিত, মর্যাদাবান। চলার ভঙ্গি নিয়ে আয়াতের পুরো নির্দেশ এই এক শব্দে। কুরতুবী এর ব্যাখ্যা দেন: মুখ ফিরিয়ে, অপছন্দ নিয়ে চলে যাওয়া। তাতে সন্তুষ্ট না থাকা, তার সঙ্গে হাত না মেলানো, তার লোকদের সঙ্গে না বসা। অর্থাৎ সেই সম্মানিতদের মতো চলে যাওয়া, যারা বাতিলে ঢোকে না। তিনি ও বাগাভী দুজনেই একটি আরবি বাগধারা আনেন: তাকাররামা ফুলানুন আম্মা ইয়াশীনুহু, অর্থাৎ যা তাকে কলঙ্কিত করবে তার চেয়ে সে নিজেকে উঁচুতে রাখল। বাগাভী গতির কথাও বলেন: তারা দ্রুত, মুখ ফিরিয়ে চলে যায়। সা'দী বলেন, তারা এতে নেমে পড়া থেকে নিজেদের উপরে রাখে। তাদের বিবেচনায় এমন কথায় গুনাহ না থাকলেও তা নির্বুদ্ধিতা, মানুষের মর্যাদার ঘাটতি।"
          },
          {
            "en": "The conditional itself, idha marru, when they pass, carries a point for as-Sa'di: they do not set out to attend it or to hear it; this is the unplanned encounter, and in it they honour themselves. The Muyassar says the same, adding that they do not approve of it for others either. Ma'arif al-Qur'an sets a guard on the other side: though they hold such acts hateful, they do not take pride in avoiding them or regard themselves as superior for not indulging in them. Dignity, on that reading, does not include looking down on anyone.",
            "bn": "ইযা মাররূ, যখন তারা পাশ দিয়ে যায়, এই শর্তবাক্যেও সা'দী একটি ইঙ্গিত দেখেন। তারা সেখানে হাজির হতে বা তা শুনতে বের হয় না। এ হলো অপরিকল্পিত সাক্ষাৎ, আর সেই মুহূর্তে তারা নিজেদের সম্মান রক্ষা করে। মুয়াসসারও একই কথা বলে, সঙ্গে যোগ করে যে অন্যের জন্যও তারা তা পছন্দ করে না। মাআরিফুল কুরআন উল্টো দিকেও একটি পাহারা বসায়। এসব কাজকে ঘৃণ্য মনে করলেও তারা তা এড়িয়ে চলা নিয়ে অহংকার করে না, এতে লিপ্ত হয় না বলে নিজেদের শ্রেষ্ঠ ভাবে না। এই পাঠে মর্যাদার মধ্যে কাউকে ছোট করে দেখা পড়ে না।"
          },
          {
            "en": "At-Tabari's account is the widest. Passing nobly, he says, takes different forms: with some laghw, such as singing, not listening; when they are hurt with ugly words, turning away and pardoning; where words can change a wrong, changing it with words; and where they see people waylaying travellers who cry out to them for help, answering that cry, even with swords. Al-Qurtubi records a related saying, that it includes enjoining right and forbidding wrong. As-Suddi called the verse Meccan, and al-Baghawi reports him saying the verse of fighting abrogated it.",
            "bn": "তাবারীর ব্যাখ্যা সবচেয়ে বিস্তৃত। তিনি বলেন, সম্মানের সঙ্গে চলে যাওয়ার রূপ একেক জায়গায় একেক রকম। কিছু লাগবের বেলায়, যেমন গান, এর মানে না শোনা। কুৎসিত কথায় কষ্ট দেওয়া হলে এর মানে মুখ ফিরিয়ে নেওয়া আর মাফ করে দেওয়া। এমন অন্যায় চোখে পড়লে যা কথা দিয়ে বদলানো যায়, এর মানে কথা দিয়ে তা বদলানো। আর যদি দেখে কেউ পথিকদের পথ আটকে লুট করছে, আর আক্রান্তরা সাহায্যের জন্য তাদের ডাকছে, তখন এর মানে সেই ডাকে সাড়া দেওয়া, প্রয়োজনে তলোয়ার নিয়ে। কুরতুবী একটি কাছাকাছি মতও আনেন: সৎকাজের আদেশ ও অসৎকাজে নিষেধও সম্মানের সঙ্গে লাগব পার হওয়ার অংশ। সুদ্দী আয়াতটিকে মাক্কী বলেছেন, আর বাগাভী তাঁর এ কথাও বর্ণনা করেন যে লড়াইয়ের আয়াত একে রহিত করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibn Mas'ud Did Not Stop",
          "bn": "ইবন মাসঊদ (রাঃ) থামেননি"
        },
        "p": [
          {
            "en": "One report illustrates the phrase, and the commentators give it with care. Ibn Kathir cites Ibn Abi Hatim through Ibrahim ibn Maysarah: Ibn Mas'ud (RA) passed by some amusement, turning away, and the Prophet ﷺ said that Ibn Mas'ud had become noble, morning and evening. In a second chain Ibrahim says it reached me, adds that Ibn Mas'ud did not stop, and then himself recites this verse. At-Tabari's version has him hurrying past. Al-Qurtubi introduces it with it is reported: he heard singing and hurried away, and when the Prophet ﷺ was told, he called him noble, naming him Ibn Umm 'Abd.",
            "bn": "একটি বর্ণনা কথাটিকে চোখের সামনে এনে দেয়, আর তাফসীরকারেরা তা সাবধানে উল্লেখ করেন। ইবন কাসীর ইবন আবী হাতিম থেকে ইবরাহীম ইবন মায়সারার সূত্রে আনেন: ইবন মাসঊদ (রাঃ) খেল-তামাশার পাশ দিয়ে মুখ ফিরিয়ে চলে গেলেন। তখন নবী ﷺ বললেন, ইবন মাসঊদ সকাল-সন্ধ্যা মর্যাদাবান হয়ে গেছে। আরেক সনদে ইবরাহীম বলেন, আমার কাছে এ খবর পৌঁছেছে, আর যোগ করেন যে ইবন মাসঊদ থামেননি। তারপর ইবরাহীম নিজেই এ আয়াত পড়েন। তাবারীর বর্ণনায় তিনি দ্রুত পার হয়ে যান। কুরতুবী একে 'বর্ণিত আছে' বলে আনেন: তিনি গান শুনে দ্রুত সরে গেলেন। নবী ﷺ-কে খবর দেওয়া হলে তিনি তাঁকে ইবন উম্মি আবদ নামে ডেকে মর্যাদাবান বললেন।"
          },
          {
            "en": "Ibrahim ibn Maysarah does not claim to have seen it; in Ibn Kathir's second chain he says only that it reached him, and none of the commentators grades the report. It is best held as they hold it: an illustration, not the foundation of a ruling. Ma'arif al-Qur'an, citing Ibn Kathir, has the Prophet ﷺ recite the verse, while Ibn Kathir's Arabic gives the recitation to Ibrahim. No fetched tafsir attaches any other hadith to this half of the verse.",
            "bn": "ইবরাহীম ইবন মায়সারা ঘটনাটি নিজে দেখেছেন বলে দাবি করেন না। ইবন কাসীরের দ্বিতীয় সনদে তিনি শুধু বলেন, খবরটি তাঁর কাছে পৌঁছেছে। আর কোনো তাফসীরকার বর্ণনাটির মান নির্ণয় করেননি। তাই তাঁরা যেভাবে রেখেছেন সেভাবেই রাখা ভালো: উদাহরণ হিসেবে, কোনো বিধানের ভিত্তি হিসেবে নয়। মাআরিফুল কুরআন ইবন কাসীরের বরাতে লিখেছে, আয়াতটি নবী ﷺ পড়েছিলেন। অথচ ইবন কাসীরের আরবি পাঠে আয়াত পড়েন ইবরাহীম। আয়াতের এই দ্বিতীয় অংশের সঙ্গে সংগৃহীত কোনো তাফসীর আর কোনো হাদীস জোড়েনি।"
          },
          {
            "en": "The festivals of the polytheists appear in this verse's commentary only as one early gloss among several; the verse describes what the servants of the Most Merciful keep away from, and it licenses nothing against any living person or community. What it asks of the reader is quieter: not to lend one's presence or one's word to what is false, and when the false is met by chance, to leave it unjoined and unrewarded, without a scene and without pride. The next verse completes the line: the same people, reminded of their Lord's signs, do not fall upon them deaf and blind.",
            "bn": "মুশরিকদের উৎসবের কথা এই আয়াতের ব্যাখ্যায় এসেছে কেবল প্রথম যুগের কয়েকটি ব্যাখ্যার একটি হিসেবে। আয়াতটি বলছে রহমানের বান্দারা কী থেকে দূরে থাকে। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। পাঠকের কাছে তার দাবি আরও নীরব। মিথ্যার পক্ষে নিজের উপস্থিতি বা নিজের কথা ধার না দেওয়া। আর হঠাৎ মিথ্যার মুখোমুখি হলে তাতে যোগ না দিয়ে, তাকে কোনো সাড়া না দিয়ে, হইচই আর অহংকার ছাড়া সরে আসা। পরের আয়াত ছবিটা পূর্ণ করে: এই মানুষগুলোকেই রবের আয়াত দিয়ে উপদেশ দেওয়া হলে তারা তার উপর বধির ও অন্ধের মতো পড়ে থাকে না।"
          }
        ]
      }
    ]
  },
  "25:73": {
    "sections": [
      {
        "h": {
          "en": "Met by Their Lord's Verses",
          "bn": "রবের আয়াত যখন সামনে আসে"
        },
        "p": [
          {
            "en": "Wa-lladhina idha dhukkiru bi-ayati rabbihim: and those who, when they are reminded of the verses of their Lord. The portrait of the servants of the Most Merciful has just shown them passing idle talk with dignity, in 25:72. Now the same people meet another kind of speech, and passing by will not do. Ma'arif al-Qur'an counts this as their twelfth characteristic. It is told through what they do not do: lam yakhirru 'alayha summan wa-'umyana, they do not fall upon the verses deaf and blind.",
            "bn": "ওয়াল্লাযীনা ইযা যুক্কিরূ বিআয়াতি রব্বিহিম: আর তারা, যাদেরকে রবের আয়াত স্মরণ করিয়ে দেওয়া হলে। রহমানের বান্দাদের ছবিতে এর ঠিক আগে, ২৫:৭২ আয়াতে, দেখা গেছে তারা বেহুদা কথার পাশ দিয়ে সসম্মানে চলে যায়। এবার সেই মানুষদের সামনে এসেছে অন্য রকম কথা, যার পাশ কাটিয়ে গেলে চলে না। মাআরিফুল কুরআনের হিসাবে এটি তাদের বারো নম্বর গুণ। গুণটা বলা হয়েছে তারা কী করে না তা দিয়ে: লাম ইয়াখিররূ আলাইহা সুম্মান ওয়া উমইয়ানা, তারা আয়াতের উপর বধির ও অন্ধ হয়ে পড়ে না।"
          },
          {
            "en": "Who reminds them, and of what? At-Tabari leaves the speaker open: when someone who reminds them reminds them of the proofs of Allah. Al-Muyassar names the verses of the Qur'an and the signs of Allah's oneness. Al-Qurtubi says what the reminder stirs: when the Qur'an is recited to them they remember their Hereafter and their return, and they are not so heedless as to be like a person who does not hear. As-Sa'di adds that these are the verses He commanded them to listen to and be guided by.",
            "bn": "কে স্মরণ করায়, আর কী স্মরণ করায়? তাবারী বক্তার নাম বলেন না। তাঁর কথায়, কোনো স্মরণকারী যখন আল্লাহর প্রমাণগুলো তাদের স্মরণ করিয়ে দেয়। মুয়াসসারে আছে কুরআনের আয়াত আর আল্লাহর একত্বের নিদর্শনের কথা। এতে মনে কী জাগে, তা বলেন কুরতুবী: কুরআন পড়া হলে তাদের মনে পড়ে আখিরাত আর ফিরে যাওয়ার কথা, তারা এমন গাফেল হয় না যে না-শোনা মানুষের মতো হয়ে যাবে। সা'দী যোগ করেন, এ সেই আয়াত, যা মন দিয়ে শুনতে আর যা থেকে পথ পেতে আল্লাহই তাদের আদেশ করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "He Sat, Though Nobody Sat",
          "bn": "বসল, অথচ কেউ বসেনি"
        },
        "p": [
          {
            "en": "Kharra is to fall; al-Baghawi glosses lam yakhirru with two plain verbs, they did not fall and did not drop. Does the verse, then, picture bodies going down? One answer is that no real falling is meant. At-Tabari points to how the Arabs speak. I insulted a man and he stood weeping: he went on weeping, though there was no standing, and he may well have wept sitting down. I forbade a man something and he sat abusing me: he began to abuse me and kept at it, though there was no sitting.",
            "bn": "খাররা মানে পড়ে যাওয়া। বাগাভী লাম ইয়াখিররূ-র অর্থ করেন দুটি সহজ ক্রিয়া দিয়ে: তারা পড়েনি, লুটিয়েও যায়নি। তাহলে কি আয়াতে সত্যিই শরীর পড়ে যাওয়ার ছবি আছে? একটা জবাব হলো, আসলে কোনো পড়া এখানে বোঝানো হয়নি। তাবারী দেখান আরবরা কীভাবে কথা বলে। 'লোকটাকে গালি দিলাম, সে দাঁড়িয়ে কাঁদতে লাগল': মানে সে কেঁদেই চলল, দাঁড়ানোর ব্যাপার সেখানে নেই, হয়তো বসেই কেঁদেছে। 'তাকে একটা কাজে মানা করলাম, সে বসে আমাকে গালি দিতে লাগল': মানে সে গালি শুরু করল আর দিয়েই চলল, বসার কোনো ব্যাপার নেই।"
          },
          {
            "en": "This usage has run on Arab tongues, he says, until they simply understand what it means. So he reads the phrase this way: they were not deaf to the verses nor blind to them, and did not become deaf and blind at their Lord's door. Al-Qurtubi reports the choice in a line: there is no falling there, just as people say he sat weeping of a man who is not sitting. He also quotes al-Farra': they did not sit on in their first state, as if they had not heard.",
            "bn": "তাবারী বলেন, কথাটা আরবদের মুখে মুখে এমন চালু হয়ে গেছে যে শুনলেই তারা অর্থ বুঝে নেয়। তাই বাক্যটি তিনি এভাবে বোঝেন: তারা আয়াতের ব্যাপারে বধির হয়নি, অন্ধও হয়নি, রবের দরজায় এসে বধির ও অন্ধ বনে যায়নি। কুরতুবী তাঁর এই মত এক কথায় তুলে ধরেন: সেখানে কোনো পড়ে যাওয়া নেই, যেমন বসে নেই এমন লোককেও বলা হয় সে বসে কাঁদছে। তিনি ফাররার কথাও আনেন: তারা আগের অবস্থাতেই বসে থাকেনি, যেন কিছু শোনেইনি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question at-Tabari Puts Himself",
          "bn": "তাবারী নিজেই যে প্রশ্ন তোলেন"
        },
        "p": [
          {
            "en": "At-Tabari then raises an objection himself. To say of the believers that they do not fall deaf and blind sounds as if somebody does. Do disbelievers fall deaf and blind when they are reminded of the verses of Allah, so that a thing which describes them has to be denied of these? Yes, he answers. When the verses of Allah are recited to a disbeliever, he falls upon them deaf and blind, and his falling upon them in this way is his remaining in his disbelief. The fall, on this reading, is a refusal to move.",
            "bn": "এরপর তাবারী নিজেই একটা আপত্তি তোলেন। মুমিনরা বধির ও অন্ধ হয়ে পড়ে না, এ কথা শুনলে মনে হয় কেউ না কেউ নিশ্চয়ই পড়ে। তাহলে কি আল্লাহর আয়াত স্মরণ করিয়ে দিলে কাফিররা বধির ও অন্ধ হয়ে পড়ে, যে কারণে তাদের সেই দোষ মুমিনদের থেকে নাকচ করতে হলো? তাঁর জবাব: হ্যাঁ। কাফিরের সামনে আল্লাহর আয়াত পড়া হলে সে তার উপর বধির ও অন্ধ হয়েই পড়ে। আর তার এভাবে পড়া মানে কুফরের উপর অটল থাকা। এ ব্যাখ্যায় পড়ে যাওয়া মানে আসলে নড়তে না চাওয়া।"
          },
          {
            "en": "Ibn Kathir draws the same contrast. The one who disbelieves hears the speech of Allah and it leaves no mark on him; he carries on as he was, as though he had not heard it. The believers are the people of 8:2, whose hearts tremble when Allah is mentioned and whose faith grows when His verses are recited to them. Beside it he sets 9:124 and 9:125, where a surah comes down and two kinds of listener come away from it differently; the reflection on 9:124 follows that scene. The words were the same for both.",
            "bn": "ইবন কাসীরও একই তুলনা টানেন। যে কুফর করে, সে আল্লাহর কালাম শোনে, অথচ তার উপর কোনো দাগ পড়ে না। যেমন ছিল তেমনই চলতে থাকে, যেন শোনেইনি। আর মুমিনরা হলো ৮:২ আয়াতের মানুষ: আল্লাহর কথা উঠলে যাদের অন্তর কেঁপে ওঠে, তাঁর আয়াত পড়া হলে যাদের ঈমান বাড়ে। এর পাশে তিনি রাখেন ৯:১২৪ ও ৯:১২৫ আয়াত, যেখানে একটি সূরা নামে আর দুই রকম শ্রোতা ফেরে দুই রকম হয়ে। সেই দৃশ্যের কথা আছে ৯:১২৪ আয়াতের আলোচনায়। দুই দলের জন্য কথাগুলো কিন্তু একই ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Listener Who Stands Upright",
          "bn": "যে শ্রোতা সোজা দাঁড়িয়ে"
        },
        "p": [
          {
            "en": "Al-Qurtubi quotes Ibn 'Atiyya at more length. To fall deaf and blind, he says, is the description of the disbelievers, and it is a way of expressing their turning away. He too compares so-and-so sat abusing me and so-and-so stood weeping, where you never set out to report any sitting or standing; such words only pave the way for the rest of the sentence. So far he agrees that nobody in the verse is dropping to the ground. But he does not leave the verb empty. He explains why falling, of all things, suits this thought.",
            "bn": "কুরতুবী ইবন আতিয়্যার কথা একটু বিস্তারে আনেন। তাঁর মতে বধির ও অন্ধ হয়ে পড়া কাফিরদের বৈশিষ্ট্য, আর এ কথায় বোঝানো হয়েছে তাদের মুখ ফিরিয়ে নেওয়া। তিনিও সেই তুলনা দেন: অমুক বসে আমাকে গালি দিল, অমুক দাঁড়িয়ে কাঁদল। বসা বা দাঁড়ানোর খবর দেওয়া সেখানে আপনার উদ্দেশ্য নয়, শব্দটা কেবল পরের কথার পথ তৈরি করে। এ পর্যন্ত তিনিও একমত যে আয়াতে কেউ মাটিতে লুটিয়ে পড়ছে না। তবে ক্রিয়াটিকে তিনি অর্থহীনও রাখেন না। এত শব্দ থাকতে পড়ে যাওয়ার কথাই কেন মানানসই, সেটা তিনি খুলে বলেন।"
          },
          {
            "en": "Whoever listens to the reminder, in his image, stands erect with his affair in order. When he turns away and goes astray, that is a khurur, a dropping without order or arrangement. He grants that the person who goes down in prostration has been likened to this, yet the root idea, he says, is a fall without order. The Qur'an uses the same verb in 16:26 for a roof that came down on the people beneath it. Listening can look passive. In this picture it is what keeps a person on his feet.",
            "bn": "তাঁর ছবিতে, যে মন দিয়ে উপদেশ শোনে সে যেন সোজা হয়ে দাঁড়িয়ে আছে, তার সবকিছু গোছানো। যখন সে মুখ ফেরায় আর পথ হারায়, সেটাই খুরূর, অর্থাৎ এলোমেলো হয়ে ধসে পড়া। তিনি মানেন, সিজদায় নুয়ে পড়া মানুষকেও এর সঙ্গে তুলনা করা হয়েছে, তবে শব্দটির মূলে আছে বিশৃঙ্খলভাবে পড়ে যাওয়া। ১৬:২৬ আয়াতে কুরআন এই ক্রিয়াই ব্যবহার করেছে সেই ছাদের জন্য, যা নিচের মানুষদের উপর ভেঙে পড়েছিল। শোনাকে নিষ্ক্রিয় কাজ মনে হতে পারে। এ ছবিতে কিন্তু শোনাই মানুষকে দাঁড় করিয়ে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Bowed Down, Yet Not Deaf",
          "bn": "নুয়ে পড়ে, তবে বধির হয়ে নয়"
        },
        "p": [
          {
            "en": "Others keep the fall real. Al-Qurtubi relays this reading with only it is said: when the verses of Allah are recited to them their hearts tremble, and they fall prostrating and weeping, and do not fall upon them deaf and blind. Here the denial lands on the deafness and the blindness, while the falling stays. Al-Muyassar ends in the same place: they did not neglect the verses as though they were deaf and blind; their hearts took them in, their insight opened to them, and they fell to Allah, prostrating and obedient.",
            "bn": "অন্যরা পড়াটাকে সত্যিকারের পড়াই ধরেন। কুরতুবী এ ব্যাখ্যা আনেন শুধু 'বলা হয়' বলে: আল্লাহর আয়াত পড়া হলে তাদের অন্তর কেঁপে ওঠে, তারা কাঁদতে কাঁদতে সিজদায় লুটিয়ে পড়ে, আয়াতের উপর বধির ও অন্ধ হয়ে পড়ে না। এখানে নাকচ হচ্ছে বধিরতা আর অন্ধত্ব, পড়াটা থেকেই যাচ্ছে। মুয়াসসারও শেষে এখানেই পৌঁছায়: তারা বধির ও অন্ধের মতো আয়াত থেকে গাফেল থাকেনি। তাদের অন্তর তা ধারণ করেছে, অন্তর্দৃষ্টি তার জন্য খুলে গেছে, আর তারা আল্লাহর উদ্দেশে অনুগত হয়ে সিজদায় লুটিয়ে পড়েছে।"
          },
          {
            "en": "As-Sa'di explains the state of these listeners with 32:15, whose people, reminded of the verses, fall down prostrating, glorify their Lord with praise and are not proud. The two verses share the verb kharra, denied in one and affirmed in the other. Ma'arif al-Qur'an finds two things held in this one verse: falling upon the revelation with full attention, which it commends, and falling upon it like the deaf, listening without purpose or commitment, so that the message never registers. The reflections on 32:15 and 19:58 tell of the praised fall. The two readings differ over the verb and agree about the listening.",
            "bn": "এই শ্রোতাদের অবস্থা সা'দী বোঝান ৩২:১৫ আয়াত দিয়ে। সেখানকার মানুষেরা আয়াত স্মরণ করিয়ে দিলে সিজদায় লুটিয়ে পড়ে, প্রশংসাসহ রবের তাসবীহ পড়ে, অহংকার করে না। দুই আয়াতেই খাররা ক্রিয়াটি আছে, একটিতে নাকচ, অন্যটিতে সাব্যস্ত। মাআরিফুল কুরআন এই এক আয়াতে দুটি বিষয় দেখে। একটি হলো পুরো মনোযোগ নিয়ে ওহীর উপর ঝুঁকে পড়া, যা প্রশংসার। অন্যটি বধিরের মতো পড়া: শোনা হচ্ছে, কিন্তু উদ্দেশ্য নেই, সংকল্প নেই, তাই কথাটা মনে বসেই না। প্রশংসিত সেই লুটিয়ে পড়ার কথা আছে ৩২:১৫ ও ১৯:৫৮ আয়াতের আলোচনায়। ক্রিয়াটি নিয়ে দুই ব্যাখ্যার মতভেদ আছে, শোনা নিয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Wakeful Hearts, Discerning Minds",
          "bn": "জাগ্রত অন্তর, বুঝদার মন"
        },
        "p": [
          {
            "en": "What exactly is missing in the deaf and blind? Mujahid, in at-Tabari and Ibn Kathir, names three things: they do not hear, do not see and do not understand. Al-Baghawi describes the opposite: they hear what they are reminded of and understand it, and they see the truth in it and follow it. He also carries al-Qutaybi's gloss, that they did not neglect the verses as though they were deaf people who had not heard them and blind people who had not seen them. In al-Baghawi's wording, hearing leads on to understanding, and seeing leads on to following.",
            "bn": "বধির ও অন্ধের মধ্যে আসলে কী নেই? তাবারী ও ইবন কাসীরের বর্ণনায় মুজাহিদ তিনটি জিনিসের কথা বলেন: তারা শোনে না, দেখে না, বোঝে না। বাগাভী আঁকেন উল্টো ছবিটা: তাদের যা স্মরণ করানো হয় তা তারা শোনে ও বোঝে, তাতে সত্যকে দেখে আর তার পেছনে চলে। কুতাইবীর ব্যাখ্যাও তিনি আনেন: তারা আয়াত থেকে এমন গাফেল থাকেনি, যেন তারা বধির, শোনেইনি, যেন তারা অন্ধ, দেখেইনি। বাগাভীর কথায় শোনা পৌঁছে দেয় বোঝায়, আর দেখা পৌঁছে দেয় মেনে চলায়।"
          },
          {
            "en": "At-Tabari's own description is warm: they are awake in heart and discerning in mind, understanding from Allah what He reminds them of, and they entrust His counsels to ears that heard them and hearts that held them. Qatada, in Ibn Kathir, says they were not deaf to the truth nor blind in it: by Allah, these are people who understood from Allah and benefited from what they heard of His Book. Ibn Zayd, in at-Tabari, calls the phrase a likeness Allah struck for them. They did not leave the verses for anything else, he says, and he recited 8:2.",
            "bn": "তাবারীর নিজের বর্ণনায় মমতা আছে: তাদের অন্তর জাগ্রত, মন বুঝদার। আল্লাহ যা স্মরণ করিয়ে দেন তা তারা তাঁর কাছ থেকেই বুঝে নেয়, আর তাঁর উপদেশ জমা রাখে এমন কানে যা শুনেছে, এমন অন্তরে যা ধরে রেখেছে। ইবন কাসীরের বর্ণনায় কাতাদা বলেন, তারা সত্যের ব্যাপারে বধির হয়নি, অন্ধও হয়নি। আল্লাহর কসম, এরা এমন মানুষ যারা আল্লাহর কথা বুঝেছে, আর তাঁর কিতাব থেকে যা শুনেছে তা দিয়ে উপকৃত হয়েছে। তাবারীর বর্ণনায় ইবন যায়দ একে বলেন আল্লাহর দেওয়া এক উপমা। তারা আয়াত ছেড়ে অন্য কিছুর দিকে যায়নি, এ কথা বলে তিনি ৮:২ আয়াত পড়েন।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Reciter Does Not Hear",
          "bn": "যে পড়ে, সে-ই যখন শোনে না"
        },
        "p": [
          {
            "en": "Up to this point the deaf and blind have been people who reject the verses. One sentence in Ibn Kathir brings the danger much closer. Al-Hasan al-Basri said: how many a man recites them and falls upon them deaf and blind. He is speaking of someone with the verses on his own tongue. Ibn Kathir gives no name with it and no example, and the sentence is best kept by each reciter for himself. I can reach the end of a page, and read it well, without having heard anything on it myself.",
            "bn": "এ পর্যন্ত বধির ও অন্ধ ছিল তারা, যারা আয়াত মানে না। ইবন কাসীরের আনা একটি বাক্য বিপদটাকে অনেক কাছে নিয়ে আসে। হাসান বসরী বলেছেন: কত মানুষ আয়াত পড়ে, অথচ তার উপর বধির ও অন্ধ হয়ে পড়ে। তিনি এমন মানুষের কথা বলছেন, আয়াত যার নিজের মুখেই আছে। ইবন কাসীর এর সঙ্গে কারও নাম দেননি, উদাহরণও দেননি। কথাটা প্রত্যেক তিলাওয়াতকারী নিজের জন্য রেখে দিলেই ভালো। আমি একটা পৃষ্ঠা শেষ পর্যন্ত পড়তে পারি, ভালোভাবেই পড়তে পারি, অথচ নিজে তার কিছুই না শুনে থাকতে পারি।"
          },
          {
            "en": "As-Sa'di describes what the opposite is like from within. They meet the verses with acceptance, with a sense of needing them, with submission and surrender. You find in them ears that listen and hearts that hold. Their faith increases by the verses and their certainty grows complete; the verses stir energy in them, and they rejoice in them with delight. Each phrase can be turned into a question once the recitation is over. Did I feel any need of this? Did I accept it? Did it leave me with the energy to do anything?",
            "bn": "উল্টো অবস্থাটা ভেতর থেকে কেমন, তা বলেন সা'দী। তারা আয়াতকে গ্রহণ করে কবুল করার মন নিয়ে, নিজের দরকার মনে করে, নিজেকে সঁপে দিয়ে। তাদের মধ্যে পাবেন এমন কান যা শোনে, এমন অন্তর যা ধরে রাখে। আয়াতে তাদের ঈমান বাড়ে, ইয়াকীন পূর্ণ হয়, ভেতরে উদ্যম জাগে, আর তারা আনন্দে ভরে ওঠে। তিলাওয়াত শেষে এর প্রতিটি কথাই নিজের জন্য প্রশ্ন হতে পারে। এ আয়াত যে আমার দরকার, তা কি টের পেলাম? মেনে নিলাম কি? কিছু করার উদ্যম কি পেলাম?"
          }
        ]
      },
      {
        "h": {
          "en": "Ash-Sha'bi Answers With a Verse",
          "bn": "আয়াত পড়েই শা'বীর জবাব"
        },
        "p": [
          {
            "en": "At-Tabari and Ibn Kathir both carry an exchange in which this verse is itself the reply. In Ibn Kathir's version Ibn 'Awn asks ash-Sha'bi about a man who sees people prostrating and has not heard what they prostrated for: does he prostrate with them? Ash-Sha'bi recited this verse. At-Tabari leaves the exchange there. Ibn Kathir's text goes on to explain: he does not join them, because he has not pondered the verse of prostration, and a believer should not be an imma'a, a mere follower of others, but should act with insight and clear certainty. The reflection on 26:40 looks at that word.",
            "bn": "তাবারী ও ইবন কাসীর দুজনেই এমন এক কথোপকথন আনেন, যেখানে জবাবটাই এই আয়াত। ইবন কাসীরের বর্ণনায় ইবন আওন শা'বীকে জিজ্ঞেস করেন: কেউ দেখল লোকেরা সিজদায় আছে, কিন্তু কোন আয়াতে সিজদা তা সে শোনেনি। সে কি তাদের সঙ্গে সিজদা করবে? শা'বী এই আয়াত পড়লেন। তাবারী এখানেই থামেন। ইবন কাসীরের কিতাবে এরপর ব্যাখ্যা আছে: সে তাদের সঙ্গে সিজদায় যোগ দেবে না, কারণ সিজদার আয়াতটি নিয়ে সে ভাবেনি। মুমিনের ইম্মা'আহ হওয়া সাজে না, অর্থাৎ এমন মানুষ, যে শুধু অন্যের দেখাদেখি চলে। সে চলবে বুঝেশুনে, স্পষ্ট ইয়াকীন নিয়ে। শব্দটির কথা আছে ২৬:৪০ আয়াতের আলোচনায়।"
          },
          {
            "en": "Al-Qurtubi records a different use of the verse. Some said that whoever hears a man recite a verse of prostration prostrates with him, since he has heard the verses of Allah recited to him. Ibn al-'Arabi replied that it is binding on the reciter alone, and on another person only in this case: if he sat with the reciter to listen, he prostrates too; if he had not undertaken to listen, none is due from him. These are jurists' positions, set down here without a verdict; the reflection on 53:62 takes up that discussion. Both exchanges turn on hearing: what was heard, and whether he sat to listen.",
            "bn": "কুরতুবী আয়াতটির আরেক রকম ব্যবহার লিখে রেখেছেন। কেউ কেউ বলেছেন, কাউকে সিজদার আয়াত পড়তে শুনলে শ্রোতাও তার সঙ্গে সিজদা করবে, কারণ আল্লাহর আয়াত তার সামনে পড়া হয়েছে আর সে শুনেছে। ইবনুল আরাবীর জবাব: এটা জরুরি শুধু যে পড়ছে তার উপর। অন্যের উপর কেবল এক অবস্থায়: সে যদি শোনার জন্যই তার সঙ্গে বসে থাকে, তবে সে-ও সিজদা করবে। শোনার নিয়ত করে না বসলে তার উপর সিজদা নেই। এগুলো ফকীহদের মত, এখানে কোনো রায় দেওয়া হচ্ছে না। আলোচনাটি আছে ৫৩:৬২ আয়াতের পাতায়। দুই জায়গাতেই মূল কথা শোনা: কী শোনা হয়েছে, আর শোনার জন্যই বসা হয়েছিল কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept for One's Own Ears",
          "bn": "কথাটা নিজের কানের জন্য"
        },
        "p": [
          {
            "en": "The verse describes a way of receiving revelation, and it licenses nothing against any living person or community. Nobody is given the right to call someone else deaf or blind to the verses; what a heart has taken in cannot be seen from outside. Nor is it a word about people whose ears or eyes do not work, since the commentators explain the phrase as heedlessness, turning away and not understanding. The commentaries read here attach no hadith of the Prophet ﷺ to this verse, so none is quoted.",
            "bn": "আয়াতটি বলছে ওহীকে কীভাবে গ্রহণ করতে হয়। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। অন্য কাউকে আয়াতের ব্যাপারে বধির বা অন্ধ বলার অধিকারও এ আয়াত কাউকে দেয় না। কার অন্তর কী গ্রহণ করেছে, বাইরে থেকে তা দেখা যায় না। যাঁদের কান বা চোখ কাজ করে না, কথাটা তাঁদের নিয়েও নয়। তাফসীরকারেরা এর অর্থ করেছেন গাফলতি, মুখ ফেরানো আর না বোঝা। এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস আনেনি, তাই কোনো হাদীস উদ্ধৃত করা হলো না।"
          },
          {
            "en": "What it leaves the reader with is modest and close at hand. Read fewer lines, if that is what it takes to hear them. Ask what the verse says before asking how much is left. Where the meaning is unclear, ask someone who knows; Ma'arif al-Qur'an recalls here that learning from books needs a teacher's guidance. Then let one thing be different afterwards, since for al-Farra' the opposite was to sit on as before, as if nothing had been heard. In 25:74 the people who listened to their Lord begin to speak to Him.",
            "bn": "পাঠকের জন্য যা থাকে তা সাদামাটা, হাতের নাগালেই। দরকার হলে কম আয়াত পড়ুন, তবু যেন শোনা হয়। আর কতটা বাকি, সে হিসাবের আগে জিজ্ঞেস করুন আয়াতটা কী বলছে। অর্থ পরিষ্কার না হলে যিনি জানেন তাঁকে জিজ্ঞেস করুন। মাআরিফুল কুরআন এখানে মনে করিয়ে দেয়, কিতাব থেকে শিখতে হলে শিক্ষকের দিকনির্দেশনা লাগে। তারপর নিজের একটা কিছু বদলাতে দিন। কারণ ফাররার কথায় উল্টোটা ছিল আগের মতোই বসে থাকা, যেন কিছু শোনাই হয়নি। ২৫:৭৪ আয়াতে এসে রবের কথা শোনা এই মানুষেরাই তাঁর সঙ্গে কথা বলতে শুরু করে।"
          }
        ]
      }
    ]
  },
  "25:74": {
    "sections": [
      {
        "h": {
          "en": "The Last Trait Is a Prayer",
          "bn": "শেষ গুণটি একটি দোয়া"
        },
        "p": [
          {
            "en": "Wa-lladhina yaquluna: and those who say. From 25:63 the surah has been drawing the servants of the Most Merciful one trait at a time: their humble walk and their word of peace to the ignorant in 25:63, their nights spent prostrating and standing in 25:64, the door of repentance held open in 25:70, their refusal to witness falsehood in 25:72. Ma'arif al-Qur'an counts this verse as the thirteenth characteristic and says that with it the description of their main traits is complete. The last trait is not a deed. It is something they say.",
            "bn": "ওয়াল্লাযীনা ইয়াকূলূন: আর যারা বলে। ২৫:৬৩ থেকে সূরাটি রহমানের বান্দাদের ছবি আঁকছে, একটি একটি করে গুণ যোগ করে। ২৫:৬৩ আয়াতে তাদের বিনয়ী চলা আর মূর্খের কথার জবাবে সালাম, ২৫:৬৪ আয়াতে সিজদা ও কিয়ামে কাটানো রাত, ২৫:৭০ আয়াতে খোলা রাখা তওবার দরজা, ২৫:৭২ আয়াতে মিথ্যার সাক্ষী না হওয়া। মাআরিফুল কুরআন এ আয়াতকে তেরোতম বৈশিষ্ট্য গণনা করে এবং বলে, এখানে এসে তাদের প্রধান গুণগুলোর বর্ণনা শেষ হলো। শেষ গুণটি কোনো আমল নয়। এটি তাদের মুখের একটি কথা।"
          },
          {
            "en": "At-Tabari glosses the verb with a phrase of his own: those who turn to Allah with longing in their supplication and their asking, by saying these words. The Muyassar is plainer: they ask Allah, saying. The prayer has two halves, a gift asked for the household and a standing asked for oneself, and the commentators read both slowly. The first half turns on an old Arabic idiom about the eye. The second turns on a single noun, imam, set where a reader expects a plural.",
            "bn": "তাবারী ক্রিয়াটির ব্যাখ্যা দেন নিজের ভাষায়: যারা দোয়া ও চাওয়ায় আল্লাহর দিকে আগ্রহভরে মুখ ফেরায়, এই কথাগুলো বলে। মুয়াসসার আরও সাদামাটা: তারা আল্লাহর কাছে চায়, এ কথা বলে। দোয়াটির দুটি অংশ। প্রথম অংশে পরিবারের জন্য একটি দান চাওয়া, দ্বিতীয় অংশে নিজের জন্য একটি মর্যাদা। তাফসীরকারেরা দুটিকেই ধীরে পড়েছেন। প্রথম অংশের কেন্দ্রে চোখ নিয়ে আরবির একটি পুরোনো বাগধারা। দ্বিতীয় অংশের কেন্দ্রে একটিমাত্র শব্দ, ইমাম, যেখানে পাঠক বহুবচন আশা করেন সেখানে একবচন।"
          }
        ]
      },
      {
        "h": {
          "en": "Cool Tears, Settled Eyes",
          "bn": "শীতল অশ্রু, স্থির চোখ"
        },
        "p": [
          {
            "en": "Qurrata a'yun, literally coolness of eyes. Al-Qurtubi offers two possible roots: qarar, settling and staying in place, or qurr, cold, which he calls the better known. The Arabs, he explains, were troubled by heat and found their rest in cold; and the tears of joy are cool while the tears of grief are hot. Hence the Arabic blessing aqarra Allahu 'aynak, may Allah cool your eye, and its opposite against a foe, askhana Allahu 'ayna al-'aduww, may Allah make the enemy's eye burn.",
            "bn": "কুররাতা আ'য়ুন, শব্দে শব্দে চোখের শীতলতা। কুরতুবী দুটি সম্ভাব্য মূলের কথা বলেন। একটি কারার, অর্থাৎ থিতু হওয়া, এক জায়গায় স্থির থাকা। অন্যটি কুর্র, অর্থাৎ ঠান্ডা, আর তাঁর মতে এটিই বেশি প্রসিদ্ধ। তিনি ব্যাখ্যা করেন, আরবরা গরমে কষ্ট পেত আর ঠান্ডায় আরাম পেত। তা ছাড়া আনন্দের অশ্রু শীতল, দুঃখের অশ্রু উষ্ণ। তাই আরবিতে দোয়া করা হয় আকাররাল্লাহু আইনাক, আল্লাহ তোমার চোখ শীতল করুন। শত্রুর বেলায় বলা হয় আসখানাল্লাহু আইনাল আদুওউ, আল্লাহ শত্রুর চোখ জ্বালিয়ে দিন।"
          },
          {
            "en": "Al-Baghawi traces the phrase to cold in the same way and repeats the point about cool and warm tears. He then adds another angle from the lexicographer al-Azhari: coolness of the eyes means that a person's heart meets someone it is pleased with, so that his eye rests there and stops looking towards anyone else. Al-Qurtubi works out the same thought in his own words. A man content in his family, he says, has no reason to look at another man's spouse or child, and his eye settles.",
            "bn": "বাগাভীও বাক্যাংশটির মূল খোঁজেন ঠান্ডায়, আর শীতল ও উষ্ণ অশ্রুর কথাটি আবার বলেন। এরপর তিনি অভিধানবিদ আযহারী থেকে আরেকটি দিক যোগ করেন। চোখের শীতলতা মানে, মানুষের মন এমন কাউকে পেয়ে যায় যাকে নিয়ে সে খুশি। তখন তার চোখ সেখানেই থেমে থাকে, অন্য কারও দিকে আর তাকায় না। কুরতুবীও নিজের ভাষায় একই ভাবনা খুলে বলেন। যে মানুষ নিজের পরিবারে তৃপ্ত, অন্যের স্ত্রী বা সন্তানের দিকে তাকানোর কোনো কারণ তার থাকে না। তার চোখ শান্ত হয়ে যায়।"
          },
          {
            "en": "Why one qurra for many spouses and children? At-Tabari answers that qurra is a verbal noun, from qarrat 'aynuka qurratan, and the Arabs hardly ever put a verbal noun in the plural. Al-Qurtubi and al-Baghawi give the same reason. Read that way, the request is for one joy that the whole household gives, rather than a tally of separate pleasures. The Muyassar paraphrases the phrase as that by which our eyes are cooled, in which lie our comfort and our gladness.",
            "bn": "স্ত্রী ও সন্তান তো অনেক, তবু কুররা একবচন কেন? তাবারী উত্তর দেন, কুররা একটি ক্রিয়াবাচক বিশেষ্য, কাররাত আইনুকা কুররাতান থেকে। আর আরবরা ক্রিয়াবাচক বিশেষ্যকে প্রায় কখনো বহুবচন করে না। কুরতুবী ও বাগাভীও একই কারণ দেখান। এভাবে পড়লে চাওয়াটা আলাদা আলাদা আনন্দের হিসাব নয়। গোটা পরিবার মিলে যে একটি আনন্দ দেয়, চাওয়া সেটিই। মুয়াসসার বাক্যাংশটির অর্থ করে এভাবে: যা দিয়ে আমাদের চোখ জুড়ায়, যার মধ্যে আমাদের প্রশান্তি ও খুশি।"
          }
        ]
      },
      {
        "h": {
          "en": "Seeing Them Obey Allah",
          "bn": "তাদের আনুগত্য দেখার আনন্দ"
        },
        "p": [
          {
            "en": "What, then, cools the eye? At-Tabari's own gloss is direct: that You show them to us acting in obedience to You. He says the interpreters said likewise, and quotes Ibn 'Abbas: they mean those who work for You in obedience, so that our eyes are cooled by them in this world and the next. Ibn Kathir carries the same words from Ibn 'Abbas. In at-Tabari, one Hadrami recites the verse and says their coolness of eyes is only to see them obeying Allah; ad-Dahhak, in al-Qurtubi, says simply: obedient to You.",
            "bn": "তাহলে চোখ জুড়ায় কীসে? তাবারীর নিজের ব্যাখ্যা সোজা: তুমি আমাদের দেখাও যে তারা তোমার আনুগত্যে আমল করছে। তিনি জানান, তাফসীরের আলেমরাও এমনই বলেছেন, আর উদ্ধৃত করেন ইবন আব্বাস (রাঃ)-কে: তারা বোঝাচ্ছে এমন লোক, যারা তোমার জন্য আনুগত্যের আমল করে, ফলে দুনিয়া ও আখিরাতে তাদের দেখে আমাদের চোখ জুড়ায়। ইবন কাসীরও ইবন আব্বাস (রাঃ)-এর একই কথা এনেছেন। তাবারীর বর্ণনায় হাদরামী নামে একজন আয়াতটি পড়ে বলেন, তাদের চোখের শীতলতা কেবল এটুকুই যে তারা ওদের আল্লাহর আনুগত্য করতে দেখবে। কুরতুবীর বর্ণনায় দাহহাক বলেন সংক্ষেপে: তোমার অনুগত।"
          },
          {
            "en": "Al-Hasan al-Basri was asked about the phrase, and the commentators keep two versions of his answer. In at-Tabari a man asks him: in this world and the next? He says: no, in this world. And what is that? The believer sees his wife and his child obeying Allah. Here Ibn 'Abbas and al-Hasan differ on where the joy falls, and at-Tabari records both without choosing. In Ibn Kathir, al-Hasan swears that nothing cools a Muslim's eye more than seeing a child, a grandchild, a brother or a close friend obedient to Allah.",
            "bn": "হাসান বসরীকে এই বাক্যাংশ নিয়ে জিজ্ঞেস করা হয়েছিল। তাঁর উত্তরের দুটি রূপ তাফসীরে রয়ে গেছে। তাবারীতে এক ব্যক্তি জিজ্ঞেস করে: দুনিয়া ও আখিরাত দুই জায়গাতেই? তিনি বলেন: না, বরং দুনিয়াতে। সেটা কী? মুমিন দেখে তার স্ত্রী ও সন্তান আল্লাহর আনুগত্য করছে। আনন্দটা কোথায়, এ প্রশ্নে ইবন আব্বাস (রাঃ) ও হাসান বসরীর মত তাই আলাদা, আর তাবারী কোনোটি বেছে না নিয়ে দুটিই রেখেছেন। ইবন কাসীরের বর্ণনায় হাসান কসম খেয়ে বলেন, সন্তান, নাতি, ভাই বা ঘনিষ্ঠ বন্ধুকে আল্লাহর অনুগত দেখার চেয়ে বেশি চোখ জুড়ানো কিছু মুসলিমের কাছে নেই।"
          },
          {
            "en": "Others narrow it further. 'Ikrimah, in Ibn Kathir, says they did not mean fair looks or beauty; they wanted them to be obedient. Ibn Jurayj, in both at-Tabari and Ibn Kathir: they worship You and worship You well, and do not drag crimes onto us. Ibn Zayd: they ask Allah to guide their spouses and offspring to Islam. Al-Baghawi has al-Qurazi say that nothing cools a believer's eye more than seeing his wife and children obedient to Allah, and adds that al-Hasan said it too. Al-Qurtubi notes that the verse shows it is permissible to pray for children.",
            "bn": "কেউ কেউ অর্থটা আরও সরু করেছেন। ইবন কাসীরের বর্ণনায় ইকরিমা বলেন, তারা সুন্দর চেহারা বা রূপ বোঝায়নি, তারা চেয়েছে ওরা যেন অনুগত হয়। তাবারী ও ইবন কাসীর দুজনের বর্ণনায় ইবন জুরাইজ বলেন: তারা তোমার ইবাদত করে, সুন্দরভাবে করে, আর আমাদের ঘাড়ে কোনো অপরাধের বোঝা টেনে আনে না। ইবন যায়দ বলেন: তারা আল্লাহর কাছে চায়, তিনি যেন তাদের স্ত্রী ও সন্তানদের ইসলামের পথ দেখান। বাগাভীর বর্ণনায় কুরাযী বলেন, স্ত্রী ও সন্তানদের আল্লাহর অনুগত দেখার চেয়ে বেশি চোখ জুড়ানো কিছু মুমিনের কাছে নেই, আর বাগাভী যোগ করেন যে হাসানও এ কথা বলেছেন। কুরতুবী বলেন, আয়াতটি প্রমাণ করে সন্তানের জন্য দোয়া করা জায়েজ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer That Comes Back",
          "bn": "যে দোয়া নিজের কাছেই ফেরে"
        },
        "p": [
          {
            "en": "As-Sa'di reads azwajina more widely than spouses: our companions, from friends and peers as well as wives. Their aims are so high, he says, that their eyes are not cooled until they see these people obedient to their Lord, knowing and acting. He then points to the words hab lana, grant to us. The prayer is for the spouses and offspring, yet it is also a prayer for oneself, since its benefit returns to whoever asks; that is why they call it a gift to us.",
            "bn": "সা'দী আযওয়াজিনা শব্দটি শুধু স্ত্রীর অর্থে পড়েন না, পড়েন আরও বড় পরিসরে: আমাদের সঙ্গী, অর্থাৎ বন্ধু, সমবয়সী ও স্ত্রী। তিনি বলেন, তাদের লক্ষ্য এত উঁচু যে এই মানুষগুলোকে রবের অনুগত, জ্ঞানী ও আমলকারী না দেখা পর্যন্ত তাদের চোখ জুড়ায় না। এরপর তিনি দৃষ্টি দেন হাব লানা কথাটির দিকে, অর্থাৎ আমাদের দান করো। দোয়াটি স্ত্রী ও সন্তানদের জন্য, আবার নিজের জন্যও, কারণ এর উপকার ফিরে আসে প্রার্থনাকারীর কাছেই। এ কারণেই তারা একে নিজেদের জন্য দান বলে চেয়েছে।"
          },
          {
            "en": "As-Sa'di goes further still: the prayer reaches the Muslims at large, because the righteousness of those named becomes a cause of righteousness in many who are connected to them. Al-Qurtubi paints a fuller domestic picture: a wife in whom a man's hopes gather, beauty and chastity among them, and offspring who keep to obedience and help him with the duties of religion and of the world. Ma'arif al-Qur'an, after al-Hasan, says the family's good health and well-being may rightly be added to the request. Set beside 'Ikrimah's words, the emphasis plainly differs.",
            "bn": "সা'দী আরও এক ধাপ এগিয়ে যান। তাঁর মতে দোয়াটি সাধারণ মুসলিমদের কাছেও পৌঁছে যায়, কারণ যাদের কথা বলা হলো তাদের নেক হওয়া তাদের সাথে যুক্ত বহু মানুষের নেক হওয়ার কারণ হয়। কুরতুবী সংসারের আরও পূর্ণ ছবি আঁকেন। এমন স্ত্রী, যার মধ্যে স্বামীর আশাগুলো এক জায়গায় মেলে, রূপ ও পবিত্রতাও তার মধ্যে। আর এমন সন্তান, যারা আনুগত্যে অটল এবং দ্বীন ও দুনিয়ার দায়িত্বে তাকে সাহায্য করে। মাআরিফুল কুরআন হাসান বসরীর ব্যাখ্যার পর বলে, পরিবারের সুস্বাস্থ্য ও ভালো থাকাও এই চাওয়ার সাথে যোগ হতে পারে, তাতে কোনো দোষ নেই। ইকরিমার কথার পাশে রাখলে জোরের জায়গাটা যে আলাদা, তা স্পষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Eye Could Not Rest",
          "bn": "যখন চোখ জুড়াত না"
        },
        "p": [
          {
            "en": "At-Tabari and Ibn Kathir both carry a report from Jubayr ibn Nufayr, who sat with the Companion al-Miqdad ibn al-Aswad. In Ibn Kathir's fuller version a man passes and says: blessed are these two eyes that saw the Messenger of Allah ﷺ. Al-Miqdad grows angry. Why wish to have witnessed a scene Allah kept you from, he asks, not knowing how you would have behaved in it? People were present with the Messenger who did not answer him or believe him, and Allah will throw them on their faces in Hell.",
            "bn": "তাবারী ও ইবন কাসীর দুজনেই জুবাইর ইবন নুফাইরের একটি বর্ণনা এনেছেন। তিনি সাহাবী মিকদাদ ইবনুল আসওয়াদ (রাঃ)-এর কাছে বসেছিলেন। ইবন কাসীরের পূর্ণতর রূপে এক ব্যক্তি পাশ দিয়ে যেতে যেতে বলে: ধন্য এই দুটি চোখ, যারা আল্লাহর রাসূল ﷺ-কে দেখেছে। মিকদাদ (রাঃ) রেগে যান। তিনি বলেন, যে দৃশ্য থেকে আল্লাহ তোমাকে দূরে রেখেছেন, সেখানে থাকার আকাঙ্ক্ষা কেন? তুমি তো জানো না সেখানে থাকলে তুমি কেমন হতে। কিছু লোক রাসূলের সামনেই ছিল, অথচ তাঁর ডাকে সাড়া দেয়নি, তাঁকে বিশ্বাস করেনি। আল্লাহ তাদের মুখ থুবড়ে জাহান্নামে ফেলবেন।"
          },
          {
            "en": "He goes on: the Prophet ﷺ was sent in the hardest condition any prophet was sent in, and he brought a furqan that separated truth from falsehood and separated a father from his son. A man whose heart Allah had opened would see his father, son or brother in disbelief, and his eye could not be cooled, knowing his beloved was bound for the Fire. That, al-Miqdad says, is what this verse means. Ibn Kathir, citing Imam Ahmad, calls the chain sound, adding that they did not record it. The words are a Companion's.",
            "bn": "তিনি বলতে থাকেন: নবী ﷺ এমন কঠিন অবস্থায় প্রেরিত হয়েছিলেন, যার চেয়ে কঠিন অবস্থায় আর কোনো নবী আসেননি। তিনি নিয়ে এলেন এমন ফুরকান, যা হক ও বাতিলকে আলাদা করল, আলাদা করল বাবাকে ছেলে থেকে। আল্লাহ যার অন্তর খুলে দিয়েছেন, সে দেখত তার বাবা, ছেলে বা ভাই কুফরে আছে। প্রিয়জন জাহান্নামের দিকে যাচ্ছে জেনে তার চোখ জুড়াত না। মিকদাদ (রাঃ) বলেন, এ আয়াত সেই কথাই বলছে। ইবন কাসীর ইমাম আহমাদের সূত্রে এটি এনে বলেন, এর সনদ সহীহ, তবে তাঁরা এটি বর্ণনা করেননি। কথাগুলো একজন সাহাবীর।"
          }
        ]
      },
      {
        "h": {
          "en": "One Imam for Many",
          "bn": "অনেকের জন্য এক ইমাম"
        },
        "p": [
          {
            "en": "Wa-j'alna lil-muttaqina imama: make us, plural, an imam, singular. At-Tabari says imam is a verbal noun, from amma fulanun fulanan imaman, like qama qiyaman and sama siyaman, and credits this to some Kufan grammarians. Al-Qurtubi and al-Baghawi give the same explanation. Some Basran grammarians, in at-Tabari, take imam as a collective, as one says kulluhum 'udul, all of them upright; or as quotation, like saying of several men, these are our amir, and they cite a line of poetry using amir for a group.",
            "bn": "ওয়াজআলনা লিলমুত্তাকীনা ইমামা: আমাদের বানাও, বহুবচন, একজন ইমাম, একবচন। তাবারী বলেন, ইমাম এখানে ক্রিয়াবাচক বিশেষ্য, আম্মা ফুলানুন ফুলানান ইমামান থেকে, যেমন কামা কিয়ামান, সামা সিয়ামান। এ ব্যাখ্যা তিনি কূফার কিছু ব্যাকরণবিদের বলে উল্লেখ করেন। কুরতুবী ও বাগাভীও একই ব্যাখ্যা দেন। তাবারীর বর্ণনায় বসরার কিছু ব্যাকরণবিদ ইমামকে সমষ্টিবাচক ধরেন, যেমন বলা হয় কুল্লুহুম উদূল, তারা সবাই ন্যায়পরায়ণ। অথবা উদ্ধৃতির ঢঙে, যেমন কয়েকজনকে দেখিয়ে কেউ বলে, এরাই আমাদের আমীর। প্রমাণ হিসেবে তাঁরা একটি কবিতার চরণ আনেন, যেখানে একটি দলকে বোঝাতে আমীর এসেছে।"
          },
          {
            "en": "Al-Baghawi compares 26:16, where Musa (AS) and Harun (AS) are told to say inna rasulu rabbi al-'alamin, two speakers and one rasul; and 26:77, fa-innahum 'aduwwun li, one noun for many enemies. Al-Qurtubi adds al-Akhfash, who takes imam itself as the plural of aam, one who leads, like sahib and sihab. There is a reading difference too: al-Qurtubi has Nafi', Ibn Kathir and Ibn 'Amir reading the plural dhurriyyaatina, and Abu 'Amr, Hamza and al-Kisa'i the singular dhurriyyatina; al-Baghawi lists Abu 'Amr, al-Kisa'i and Abu Bakr for the singular.",
            "bn": "বাগাভী তুলনা টানেন ২৬:১৬ আয়াতের সাথে, যেখানে মূসা (আঃ) ও হারূন (আঃ)-কে বলতে বলা হয় ইন্না রাসূলু রব্বিল আলামীন। বক্তা দুজন, অথচ রাসূল শব্দ একবচন। আর ২৬:৭৭ আয়াত, ফাইন্নাহুম আদুওউন লী, অনেক শত্রুর জন্য একটি শব্দ। কুরতুবী যোগ করেন আখফাশের মত: ইমাম শব্দটি নিজেই আম-এর বহুবচন, অর্থাৎ যে আগে চলে, যেমন সাহিব থেকে সিহাব। একই আয়াতে কিরাআতেরও একটি পার্থক্য আছে। কুরতুবীর বর্ণনায় নাফি, ইবন কাসীর ও ইবন আমির যুররিয়্যাতিনা শব্দটি পড়েন আলিফসহ বহুবচনে, আর আবূ আমর, হামযা ও কিসাঈ পড়েন আলিফ ছাড়া একবচনে। বাগাভী একবচনের কারী হিসেবে আবূ আমর, কিসাঈ ও আবূ বকরের নাম দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Follows Whom",
          "bn": "কে কার অনুসারী"
        },
        "p": [
          {
            "en": "At-Tabari says the interpreters differed on the meaning. The first group: make us imams whom those after us follow. Ibn 'Abbas, by two chains: imams who are followed; imams of taqwa, whom its people follow. Ibn Zayd compares what Allah said to Ibrahim (AS) in 2:124: I am making you an imam for mankind. Ibn Kathir names Ibn 'Abbas, al-Hasan, Qatadah, as-Suddi and ar-Rabi' ibn Anas for imams followed in good, and others for guides who call to good.",
            "bn": "তাবারী বলেন, এর অর্থ নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। প্রথম দলের মতে: আমাদের এমন ইমাম বানাও, যাদের অনুসরণ করবে আমাদের পরের লোকেরা। দুটি সূত্রে ইবন আব্বাস (রাঃ) বলেন: এমন ইমাম যাদের অনুসরণ করা হয়, তাকওয়ার ইমাম, যাদের অনুসরণ করে তাকওয়ার লোকেরা। ইবন যায়দ তুলনা করেন ২:১২৪ আয়াতে ইবরাহীম (আঃ)-কে বলা আল্লাহর কথার সাথে: আমি তোমাকে মানুষের ইমাম বানাব। ইবন কাসীর ভালো কাজে অনুসরণযোগ্য ইমাম অর্থের জন্য ইবন আব্বাস (রাঃ), হাসান, কাতাদা, সুদ্দী ও রবী ইবন আনাসের নাম নেন, আর অন্যদের থেকে আনেন: কল্যাণের দিকে ডাকা পথপ্রদর্শক।"
          },
          {
            "en": "The second group, in at-Tabari, is Mujahid: imams who follow those before us and are imams for those after us. A second chain from him has: make us followers of them, imitating them. Al-Baghawi has al-Hasan say: we follow the God-fearing, and the God-fearing follow us. Al-Qurtubi and al-Baghawi both report a reading that turns the phrase around, as if it said make the God-fearing an imam for us, and both name Mujahid for it.",
            "bn": "তাবারীর বর্ণনায় দ্বিতীয় দলে আছেন মুজাহিদ: এমন ইমাম, যারা আগের লোকদের অনুসরণ করে এবং পরের লোকদের ইমাম হয়। তাঁর থেকে আরেকটি সূত্রে আছে: আমাদের তাদের অনুসারী বানাও, তাদের পথে চলা মানুষ বানাও। বাগাভীর বর্ণনায় হাসান বলেন: আমরা মুত্তাকীদের অনুসরণ করি, মুত্তাকীরা আমাদের অনুসরণ করে। কুরতুবী ও বাগাভী দুজনেই একটি পাঠের কথা বলেন, যা বাক্যটিকে উল্টে পড়ে, যেন বলা হয়েছে মুত্তাকীদের আমাদের ইমাম বানাও। দুজনেই এ মতের জন্য মুজাহিদের নাম নেন।"
          },
          {
            "en": "At-Tabari prefers the first meaning, reasoning that they asked to be made imams for the God-fearing and did not ask that the God-fearing be made their imam. Al-Qurtubi calls the first view the more evident and says Ibn 'Abbas and Makhul come back to it. Ibn 'Abbas, in both al-Qurtubi and al-Baghawi, reads it as imams of guidance, citing 32:24; al-Baghawi adds: and not imams of misguidance, citing 28:41. The other reading stays in their books.",
            "bn": "তাবারী প্রথম অর্থটিকে প্রাধান্য দেন। তাঁর যুক্তি, তারা চেয়েছে নিজেরা মুত্তাকীদের ইমাম হতে, মুত্তাকীদের নিজেদের ইমাম বানাতে চায়নি। কুরতুবী প্রথম মতকে বেশি স্পষ্ট বলেন এবং জানান, ইবন আব্বাস (রাঃ) ও মাকহূলের কথাও এর দিকেই ফেরে। কুরতুবী ও বাগাভী দুজনের বর্ণনায় ইবন আব্বাস (রাঃ) এর অর্থ করেন হিদায়াতের ইমাম, প্রমাণ হিসেবে আনেন ৩২:২৪ আয়াত। বাগাভী যোগ করেন: গোমরাহির ইমাম নয়, প্রমাণ ২৮:৪১ আয়াত। অন্য পাঠটিও তাঁদের কিতাবে রয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Rank Asked Without a Claim",
          "bn": "দাবি ছাড়া মর্যাদার প্রার্থনা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an raises the obvious difficulty. The second half can look like a prayer for high status, which 28:83 seems to rule out: the Home of the Hereafter is for those who want no exaltation on earth. It reports some scholars saying that each person is the imam of his own family, so the prayer is really for the family's guidance. An-Nakha'i, in al-Qurtubi and Ma'arif, says they did not seek leadership, only to be a model in religion.",
            "bn": "মাআরিফুল কুরআন স্বাভাবিক প্রশ্নটি তোলে। দ্বিতীয় অংশটি উঁচু মর্যাদার প্রার্থনা বলে মনে হতে পারে, অথচ ২৮:৮৩ আয়াত যেন তা নিষেধ করে: আখিরাতের ঘর তাদের জন্য, যারা দুনিয়াতে বড়ত্ব চায় না। মাআরিফ কিছু আলেমের কথা আনে যে প্রত্যেক মানুষ নিজের পরিবারের ইমাম, তাই আসল প্রার্থনা পরিবারের হিদায়াতের জন্য। কুরতুবী ও মাআরিফের বর্ণনায় নাখঈ বলেন, তারা নেতৃত্ব চায়নি, চেয়েছে দ্বীনের ব্যাপারে আদর্শ হতে।"
          },
          {
            "en": "Al-Qurtubi quotes al-Qushayri: imama comes by du'a, not by da'wa, by Allah's enabling and favour, not by what anyone claims for himself. He adds that the prayer assumes whoever prays it is himself God-fearing. As-Sa'di says this rank is reached only through patience and certainty, citing 32:24: when they were patient and were certain of Our signs. So the prayer, he says, commits the asker to deeds, to patience and to knowledge.",
            "bn": "কুরতুবী কুশাইরীর কথা উদ্ধৃত করেন: ইমামত আসে দোয়ায়, দাবিতে নয়। অর্থাৎ আল্লাহর তাওফীক ও অনুগ্রহে, কেউ নিজের সম্পর্কে যা দাবি করে তাতে নয়। তিনি যোগ করেন, এ দোয়া ধরে নেয় যে প্রার্থনাকারী নিজেও মুত্তাকী। সা'দী বলেন, এই মর্যাদায় পৌঁছানো যায় কেবল সবর ও ইয়াকীনের মাধ্যমে, আর প্রমাণ দেন ৩২:২৪ আয়াত থেকে: যখন তারা সবর করেছিল এবং আমার আয়াতে দৃঢ় বিশ্বাস রাখত। তাই তাঁর মতে এ দোয়া প্রার্থনাকারীকে আমল, সবর ও জ্ঞানের দায়ে বাঁধে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Outlives the One Praying",
          "bn": "প্রার্থনাকারীর পরেও যা থাকে"
        },
        "p": [
          {
            "en": "Ibn Kathir says they wanted their worship joined to their children's and their guidance to reach others, and he attaches a hadith from Sahih Muslim. Muslim records from Abu Hurayrah that the Messenger of Allah ﷺ said: \"When a man dies, his acts come to an end, but three, recurring charity, or knowledge (by which people) benefit, or a pious child, who prays for him (for the deceased).\" It sits in Muslim's Sahih.",
            "bn": "ইবন কাসীর বলেন, তারা চেয়েছে তাদের ইবাদত সন্তানদের ইবাদতের সাথে জুড়ে থাকুক, আর তাদের হিদায়াত অন্যদের কাছেও পৌঁছাক। এরপর তিনি সহীহ মুসলিমের একটি হাদীস আনেন। মুসলিম আবূ হুরায়রা (রাঃ) থেকে বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: \"মানুষ যখন মারা যায়, তার আমল বন্ধ হয়ে যায়, তিনটি ছাড়া: চলমান সদকা, অথবা এমন জ্ঞান যা দিয়ে মানুষ উপকৃত হয়, অথবা নেক সন্তান, যে তার জন্য দোয়া করে।\" হাদীসটি মুসলিমের সহীহ গ্রন্থে আছে।"
          },
          {
            "en": "The prayer is not only for parents. As-Sa'di's companions and peers, and al-Hasan's brother and close friend, leave room for a reader with no spouse or child to pray it for those near, and the second half is open to anyone. Ma'arif notes that the reward follows: 25:75 and 25:76 promise al-ghurfa, the Chamber, for what they patiently endured, greeting and peace, and abiding there. Then 25:77 closes the surah on supplication itself.",
            "bn": "দোয়াটি শুধু মা-বাবার জন্য নয়। সা'দীর সঙ্গী ও সমবয়সী, আর হাসান বসরীর ভাই ও ঘনিষ্ঠ বন্ধুর কথায় জায়গা থাকে সেই পাঠকের জন্যও, যার স্ত্রী বা সন্তান নেই। তিনিও কাছের মানুষদের জন্য এ দোয়া করতে পারেন, আর দ্বিতীয় অংশ তো সবার জন্য খোলা। মাআরিফ জানায়, এরপরই আসে প্রতিদানের কথা। ২৫:৭৫ ও ২৫:৭৬ আয়াত তাদের ধৈর্যের বিনিময়ে প্রতিশ্রুতি দেয় সুউচ্চ কক্ষের, সালাম ও অভ্যর্থনার, আর সেখানে চিরকাল থাকার। তারপর ২৫:৭৭ আয়াতে সূরাটি শেষ হয় দোয়ার কথাতেই।"
          }
        ]
      }
    ]
  },
  "25:77": {
    "sections": [
      {
        "h": {
          "en": "After the Lofty Chamber",
          "bn": "সুউচ্চ কক্ষের পরে"
        },
        "p": [
          {
            "en": "The verse follows directly on 25:75 and 25:76, which promise al-ghurfa, the high chamber, greetings of peace and an abode that does not end to the servants of the Most Merciful, whose portrait runs through the passage from 25:63 to 25:74. It is the seventy-seventh and last verse of al-Furqan, and Ibn Kathir closes his commentary on the surah with it. As-Sa'di reads the link outright: having described those servants, Allah tells that He pays no heed to anyone other than these, and does not count them.",
            "bn": "আয়াতটি এসেছে ঠিক ২৫:৭৫ ও ২৫:৭৬ আয়াতের পরে। সেখানে রহমানের বান্দাদের জন্য ওয়াদা করা হয়েছে আল-গুরফা, অর্থাৎ সুউচ্চ কক্ষ, সালাম ও অভিবাদন, আর এমন আবাস যার শেষ নেই। এই বান্দাদের ছবি আঁকা হয়েছে ২৫:৬৩ থেকে ২৫:৭৪ পর্যন্ত পুরো অংশ জুড়ে। আল-ফুরকানের এটিই সাতাত্তরতম ও শেষ আয়াত, আর ইবনে কাসীর এ আয়াত দিয়েই সূরার তাফসীর শেষ করেন। সা'দী যোগসূত্রটা সরাসরি বলে দেন: ওই বান্দাদের বর্ণনা দেওয়ার পর আল্লাহ জানাচ্ছেন, এদের ছাড়া আর কাউকে তিনি পরোয়া করেন না, গোনার মধ্যেও ধরেন না।"
          },
          {
            "en": "Ibn Kathir's abridged English edition sets 25:75 to 25:77 under one heading, the reward of the servants of the Most Gracious and a warning to the people of Makkah. The verse is a hinge: one group's reward has just been named, and the address now turns. Al-Qurtubi opens his note with a caution of his own. This is a difficult verse, he says, one that heretics have clung to. The difficulty sits in three short phrases, and the commentators read each of them in more than one way.",
            "bn": "ইবনে কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ২৫:৭৫ থেকে ২৫:৭৭ পর্যন্ত আয়াতগুলোকে একটি শিরোনামের নিচে রাখে: রহমানের বান্দাদের পুরস্কার আর মক্কাবাসীর প্রতি সতর্কবাণী। আয়াতটি তাই এক কবজার মতো। এক দলের পুরস্কারের কথা এইমাত্র বলা হলো, এবার কথার মুখ ঘুরে যায়। কুরতুবী তাঁর আলোচনা শুরু করেন একটা সাবধানবাণী দিয়ে। তাঁর ভাষায়, এটি একটি জটিল আয়াত, বিপথগামী মুলহিদরা একে আঁকড়ে ধরেছে। জটিলতা লুকিয়ে আছে ছোট তিনটি বাক্যাংশে, আর মুফাসসিরগণ প্রতিটিকে একাধিকভাবে পড়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Ma Ya'ba'u Bikum",
          "bn": "মা ইয়া'বা'উ বিকুম"
        },
        "p": [
          {
            "en": "Al-Qurtubi traces the verb to al-'ab', a heavy load, whose plural is a'ba'. To say ma 'aba'tu bi-fulan is to say that a man had no weight and no worth with me. Al-Baghawi quotes Abu 'Ubayda for the same idiom: I did not reckon him at all, so that his being there and his absence were equal; the sense, he says, is what weight and what measure do you have with Him? Ibn Kathir puts it plainly: He pays no heed to you and is not concerned with you if you do not worship Him.",
            "bn": "কুরতুবী ক্রিয়াটির মূল খুঁজে পান আল-'ইব' শব্দে, যার অর্থ ভারী বোঝা, বহুবচনে আ'বা'। 'মা আবা'তু বি-ফুলান' বলার মানে, লোকটির আমার কাছে কোনো ওজন ছিল না, কোনো মূল্যও ছিল না। বাগাভী একই বাগধারার ব্যাখ্যায় আবু উবাইদার কথা আনেন: আমি তাকে কিছুই গুনিনি, সে থাকা আর না থাকা আমার কাছে সমান। তাঁর মতে আয়াতের ভাব হলো: তাঁর কাছে তোমাদের কী ওজন, কী পরিমাণ মূল্য আছে? ইবনে কাসীর সোজা ভাষায় বলেন: তোমরা যদি তাঁর ইবাদত না করো, তবে তিনি তোমাদের পরোয়া করেন না, তোমাদের নিয়ে মাথাও ঘামান না।"
          },
          {
            "en": "Others gloss the verb by what it would lead to rather than by its root. At-Tabari reports from Mujahid that ya'ba'u means yaf'al, does, and from Ibn Zayd that it means yasna', makes; al-Baghawi joins the two for Mujahid and Ibn Zayd: what would He do with you. Ibn Kathir sets 'Amr ibn Shu'ayb beside Mujahid. Al-Qurtubi adds that ma is a question, as az-Zajjaj implied and al-Farra' stated, though a question that carries a denial, and that the answer to lawla is left unsaid: He would not have cared for you.",
            "bn": "অন্যেরা ক্রিয়াটির ব্যাখ্যা করেন তার মূল দিয়ে নয়, তার ফল দিয়ে। তাবারী মুজাহিদ থেকে বর্ণনা করেন, ইয়া'বাউ মানে ইয়াফআল, অর্থাৎ করবেন; আর ইবনে যায়দ থেকে, এর মানে ইয়াসনা', অর্থাৎ বানাবেন। বাগাভী মুজাহিদ ও ইবনে যায়দের নামে দুটিকে একসাথে বলেন: তিনি তোমাদের নিয়ে কী করবেন? ইবনে কাসীর মুজাহিদের পাশে আমর ইবনে শুআইবের নামও আনেন। কুরতুবী যোগ করেন, এখানে 'মা' প্রশ্নবোধক; যাজ্জাজের কথায় তা ইঙ্গিতে এসেছে, ফাররা স্পষ্ট বলেছেন। তবে এ প্রশ্নের ভেতরে আছে অস্বীকার। আর 'লাওলা'-র জবাবটি উহ্য: তিনি তোমাদের পরোয়া করতেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Worship as the Reason",
          "bn": "কারণটা ইবাদত"
        },
        "p": [
          {
            "en": "At-Tabari's own reading of lawla du'a'ukum is: were it not for the worship of those among you who worship Him, and the obedience of those among you who obey Him; the people of interpretation, he says, said the like. Ibn Kathir gives the reason behind it: Allah created creation only so that they would worship Him, affirm His oneness and glorify Him morning and evening. Al-Baghawi records the same sense, that He created you for His worship, names it the view of Ibn 'Abbas and Mujahid, and cites 51:56: I did not create jinn and mankind except to worship Me.",
            "bn": "'লাওলা দু'আউকুম'-এর ব্যাখ্যায় তাবারীর নিজের পাঠ হলো: তোমাদের মধ্যে যারা তাঁর ইবাদত করে তাদের ইবাদত, আর যারা তাঁর আনুগত্য করে তাদের আনুগত্য যদি না থাকত। তিনি বলেন, তাফসীরের আলিমগণও এমনই বলেছেন। ইবনে কাসীর এর পেছনের কারণটা জানান: আল্লাহ সৃষ্টিকে বানিয়েছেনই এজন্য, যেন তারা তাঁর ইবাদত করে, তাঁর একত্ব মানে আর সকাল-সন্ধ্যা তাঁর তাসবীহ পড়ে। বাগাভীও একই অর্থ উল্লেখ করেন, যে তিনি তোমাদের সৃষ্টি করেছেন তাঁর ইবাদতের জন্য। তিনি একে ইবনে আব্বাস (রাঃ) ও মুজাহিদের মত বলে উল্লেখ করেন এবং ৫১:৫৬ আয়াত আনেন: আমি জিন ও মানুষকে কেবল আমার ইবাদতের জন্যই সৃষ্টি করেছি।"
          },
          {
            "en": "Ma'arif al-Qur'an calls this the simplest and most straightforward of the interpretations and cites 51:56 as well. A related gloss comes from Ibn 'Abbas in the report of 'Ali ibn Abi Talha, which at-Tabari and Ibn Kathir both carry: were it not for your faith. The report goes on that Allah told the disbelievers He had no need of them, since He had not created them believers, and that had He any need of them He would have made faith beloved to them, as He made it beloved to the believers.",
            "bn": "মাআরিফুল কুরআন একে সব ব্যাখ্যার মধ্যে সবচেয়ে সহজ ও সরল বলে উল্লেখ করে, আর সেও ৫১:৫৬ আয়াত আনে। কাছাকাছি আরেকটি ব্যাখ্যা এসেছে ইবনে আব্বাস (রাঃ) থেকে, আলী ইবনে আবী তালহার বর্ণনায়। তাবারী ও ইবনে কাসীর দুজনেই বর্ণনাটি এনেছেন: তোমাদের ঈমান যদি না থাকত। বর্ণনাটির বাকি অংশে আছে, আল্লাহ কাফিরদের জানিয়ে দিলেন যে তাদের প্রতি তাঁর কোনো প্রয়োজন নেই, কারণ তিনি তাদের মুমিন হিসেবে সৃষ্টি করেননি। তাদের প্রতি প্রয়োজন থাকলে তিনি ঈমানকে তাদের কাছে প্রিয় করে দিতেন, যেমন মুমিনদের কাছে প্রিয় করে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Or His Call to You",
          "bn": "নাকি তোমাদের প্রতি তাঁর ডাক"
        },
        "p": [
          {
            "en": "A second reading turns the grammar round. Al-Qurtubi reports Ibn ash-Shajari's analysis: what concern would my Lord have for you, were it not for His calling you to worship Him. On this view the verbal noun du'a is joined to its object, not to its doer, the doer is left unstated, and this was the choice of al-Farra'. Al-Qurtubi supports it with 51:56, so that the opening is addressed to all people. Al-Baghawi lists it too: were it not for His calling you to Islam, for once you believe, your worth appears.",
            "bn": "দ্বিতীয় পাঠে ব্যাকরণটা উল্টে যায়। কুরতুবী ইবনুশ শাজারীর বিশ্লেষণ বর্ণনা করেন: তাঁর ইবাদতের দিকে তিনি যদি তোমাদের না ডাকতেন, তবে আমার রব তোমাদের নিয়ে কী ভাবতেন? এই মতে 'দু'আ' ক্রিয়াবাচক বিশেষ্যটি যুক্ত হয়েছে তার কর্মের সঙ্গে, কর্তার সঙ্গে নয়; কর্তা উহ্য। ফাররা এ মতটিই বেছে নিয়েছিলেন। কুরতুবী একে সমর্থন করেন ৫১:৫৬ আয়াত দিয়ে, ফলে আয়াতের শুরুর সম্বোধন হয় সব মানুষের প্রতি। বাগাভীও মতটি উল্লেখ করেন: তিনি যদি তোমাদের ইসলামের দিকে না ডাকতেন। কারণ তোমরা ঈমান আনলে তবেই তোমাদের মূল্য প্রকাশ পায়।"
          },
          {
            "en": "A third reading keeps the pronoun as the doer and supplies a different object. Al-Qurtubi reports that al-Qutabi and al-Farisi took it as: were it not for your calling on gods besides Him, with the unsaid answer, He would not have punished you, and he sets 7:194 beside it. He gives ad-Dahhak a version tied to 4:147: forgiving you would be no great matter to Him, were it not that you call on other gods with Him. At-Tabari rejects this reading outright: it is not worth attention, he says, since it falls outside what the people of interpretation said.",
            "bn": "তৃতীয় পাঠে সর্বনামটি কর্তাই থাকে, তবে কর্ম বদলে যায়। কুরতুবী জানান, কুতাবী ও ফারিসী অর্থ করেছেন: তোমরা যদি তাঁকে ছাড়া অন্য উপাস্যদের না ডাকতে। তখন উহ্য জবাব দাঁড়ায়: তিনি তোমাদের শাস্তি দিতেন না। এর পাশে তিনি ৭:১৯৪ আয়াত রাখেন। দাহহাকের নামে তিনি আরেকটি রূপ আনেন, যা ৪:১৪৭ আয়াতের সঙ্গে বাঁধা: তোমাদের ক্ষমা করা তাঁর কাছে বড় কোনো ব্যাপার হতো না, যদি না তোমরা তাঁর সঙ্গে অন্য উপাস্যদের ডাকতে। তাবারী এই পাঠ সরাসরি নাকচ করেন। তাঁর মতে এ নিয়ে মাথা ঘামানোর কিছু নেই, কারণ এটি তাফসীরের আলিমদের মতের বাইরে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Cry in the Storm",
          "bn": "বিপদের মুখে আর্তডাক"
        },
        "p": [
          {
            "en": "A fourth reading takes du'a in its everyday sense. Al-Qurtubi reports from an-Naqqash and others: were it not for your crying out to Him for help in hardships, and cites 29:65, where people aboard ships call on Allah with sincere devotion and then, once brought safe to land, associate others with Him. Al-Baghawi gives it as a further opinion, that He would not care to punish you were it not for your supplication to Him in hardship, with 29:65 and 6:42, where earlier nations were seized with poverty and harm so that they might humble themselves.",
            "bn": "চতুর্থ পাঠ দোয়াকে নেয় তার রোজকার অর্থে। কুরতুবী নাক্কাশ ও আরও কয়েকজন থেকে বর্ণনা করেন: বিপদ-আপদে তোমরা যদি তাঁর কাছে সাহায্যের জন্য আর্তনাদ না করতে। তিনি ২৯:৬৫ আয়াত আনেন, যেখানে নৌকায় চড়া মানুষ একনিষ্ঠভাবে আল্লাহকে ডাকে, আর তিনি তাদের নিরাপদে ডাঙায় পৌঁছে দিলে তারা শিরক করে বসে। বাগাভী একে আরেকটি মত হিসেবে আনেন: কষ্টের সময় তাঁর কাছে তোমাদের দোয়া না থাকলে তোমাদের শাস্তি নিয়ে তিনি ভাবতেন না। সঙ্গে তিনি ২৯:৬৫ ও ৬:৪২ আয়াত আনেন। শেষেরটিতে আছে, আগের জাতিগুলোকে অভাব ও দুঃখকষ্ট দিয়ে পাকড়াও করা হয়েছিল, যাতে তারা বিনীত হয়।"
          },
          {
            "en": "As-Sa'di and the Muyassar do not choose between worship and asking. Both say the du'a meant is the du'a of worship and the du'a of asking together. Al-Qurtubi also records from al-Walid ibn Abi al-Walid, who said it had reached him: I did not create you out of any need of you, only that you ask Me so that I forgive you and give to you; al-Baghawi has the same among his opinions. The commentators fetched here leave these readings standing side by side, and this article does not rank one of them above the others.",
            "bn": "সা'দী ও মুয়াসসার ইবাদত আর চাওয়ার মধ্যে কোনো একটিকে বেছে নেন না। দুজনেরই কথা, এখানে দোয়া মানে ইবাদতের দোয়া আর চাওয়ার দোয়া, দুটোই। কুরতুবী ওয়ালীদ ইবনে আবিল ওয়ালীদ থেকেও একটি কথা বর্ণনা করেন, যিনি বলেছিলেন যে কথাটি তাঁর কাছে পৌঁছেছে: তোমাদের প্রতি কোনো প্রয়োজন থেকে আমি তোমাদের সৃষ্টি করিনি। করেছি এজন্য, যেন তোমরা আমার কাছে চাও, আর আমি তোমাদের ক্ষমা করি ও দান করি। বাগাভীও তাঁর উল্লেখ করা মতগুলোর মধ্যে এটি রেখেছেন। এখানে যেসব তাফসীর দেখা হয়েছে, সেগুলো এই পাঠগুলোকে পাশাপাশি রেখে দেয়, আর এ লেখাও কোনোটিকে অন্যটির উপরে তুলে ধরে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Then You Have Denied",
          "bn": "তোমরা তো মিথ্যা বলেছ"
        },
        "p": [
          {
            "en": "Fa-qad kadhdhabtum: and you have denied. At-Tabari says Allah is here addressing the idolaters of Quraysh, the Messenger's own people: you have denied the Messenger sent to you and opposed the command of your Lord, which, had you held to it, would have made Him care for you. Al-Baghawi names the addressees as the people of Makkah and spells out the link: Allah called you through the Messenger to His oneness and His worship, and you denied the Messenger and did not answer him. Ibn Kathir has simply: O disbelievers.",
            "bn": "'ফাকাদ কায্‌যাবতুম': তোমরা তো মিথ্যা প্রতিপন্ন করেছ। তাবারী বলেন, এখানে আল্লাহ কথা বলছেন কুরাইশের মুশরিকদের সঙ্গে, যারা রাসূলুল্লাহ ﷺ-এর নিজের কওম। অর্থ: তোমাদের কাছে পাঠানো রাসূলকে তোমরা মিথ্যা বলেছ, তোমাদের রবের হুকুমের বিরোধিতা করেছ। সেই হুকুম আঁকড়ে ধরলে তিনি তোমাদের পরোয়া করতেন। বাগাভী সম্বোধিতদের চিহ্নিত করেন মক্কাবাসী হিসেবে, আর যোগসূত্রটা খুলে বলেন: আল্লাহ রাসূলের মাধ্যমে তোমাদের ডেকেছিলেন তাঁর একত্ব ও ইবাদতের দিকে, অথচ তোমরা রাসূলকে মিথ্যা বলেছ, তাঁর ডাকে সাড়া দাওনি। ইবনে কাসীর শুধু বলেন: হে কাফিররা।"
          },
          {
            "en": "At-Tabari reports through his chains that Ibn az-Zubayr and Ibn 'Abbas recited it as fa-qad kadhdhaba al-kafirun, the disbelievers have denied. Al-Qurtubi adds, from az-Zahrawi and an-Nahhas, that this was Ibn Mas'ud's reading too, and that it is an explanation: it spells out who the you of kadhdhabtum is. For al-Qurtubi the verse's opening speaks to all people, and only this clause turns to Quraysh: you have denied and not worshipped Him, so the denial will be the cause of a punishment that clings.",
            "bn": "তাবারী নিজের সনদে বর্ণনা করেন, ইবনুয যুবাইর (রাঃ) ও ইবনে আব্বাস (রাঃ) অংশটি পড়তেন 'ফাকাদ কায্‌যাবাল কাফিরূন', অর্থাৎ কাফিররা মিথ্যা প্রতিপন্ন করেছে। কুরতুবী যাহরাভী ও নাহহাস থেকে যোগ করেন, এটি ইবনে মাসউদ (রাঃ)-এরও কিরাআত, আর এটি ব্যাখ্যামূলক: 'কায্‌যাবতুম'-এর 'তোমরা' কারা, তা খুলে বলে দেয়। কুরতুবীর মতে আয়াতের শুরুর কথা সব মানুষের উদ্দেশে, কেবল এই অংশটি কুরাইশের দিকে ফেরে: তোমরা মিথ্যা বলেছ, তাঁর ইবাদত করোনি, কাজেই এই মিথ্যা প্রতিপন্ন করাই হবে এমন শাস্তির কারণ, যা লেগে থাকবে।"
          },
          {
            "en": "The clause speaks of one group: the people who heard the Messenger ﷺ in Makkah and rejected him, and whose fate the commentators below discuss. It describes what the text describes. It licenses nothing against any living person or community, gives no one the right to number a neighbour among these deniers, and makes no believer the agent of the threat. The verse's opening faces every reader as well, since on al-Qurtubi's reading it addresses all people, and the question of weight is put to the believer before anyone else.",
            "bn": "এই অংশ কথা বলছে একটি নির্দিষ্ট দল নিয়ে: যারা মক্কায় রাসূলুল্লাহ ﷺ-এর কথা শুনে তাঁকে প্রত্যাখ্যান করেছিল, আর যাদের পরিণতি নিয়ে মুফাসসিরগণ নিচে আলোচনা করেছেন। আয়াত যা বর্ণনা করে, এটি কেবল সেটুকুরই বর্ণনা। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিবেশীকে এই অস্বীকারকারীদের দলে গুনে ফেলার অধিকার কাউকে দেয় না, আর কোনো মুমিনকে এই হুমকি কার্যকর করার দায়িত্বও দেয় না। আয়াতের শুরুর অংশ প্রত্যেক পাঠকের সামনেও দাঁড়ায়, কারণ কুরতুবীর পাঠে তা সব মানুষের উদ্দেশে। ওজনের প্রশ্নটা তাই সবার আগে মুমিনকেই করা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Lizam on the Day of Badr",
          "bn": "বদরের দিনের লিযাম"
        },
        "p": [
          {
            "en": "Fa-sawfa yakunu lizama: so it will be lizam, a clinging thing. At-Tabari reads it as your denial of your Lord's messenger becoming a punishment that clings to you: killing by the sword, and destruction that joins one of you to another. He cites the poet Abu Dhu'ayb, in whose line lizam is a great mass following one upon another, and concludes that Allah did this to them, kept His promise, and killed them on the day of Badr at the hands of His friends, joining one to another.",
            "bn": "'ফাসাওফা ইয়াকূনু লিযামা': কাজেই তা হবে লিযাম, এমন কিছু যা লেগে থাকে। তাবারী এর অর্থ করেন: তোমাদের রবের রাসূলকে মিথ্যা বলা তোমাদের জন্য এমন শাস্তি হয়ে দাঁড়াবে, যা তোমাদের সঙ্গে লেগে থাকবে। তরবারির আঘাতে মৃত্যু, আর এমন ধ্বংস যা তোমাদের একজনকে আরেকজনের সঙ্গে মিলিয়ে দেবে। তিনি কবি আবু যুআইবের একটি পঙক্তি আনেন, যেখানে লিযাম মানে বিশাল দল, একটার পর একটা আসতে থাকে। তারপর তাঁর উপসংহার: আল্লাহ তাদের সঙ্গে ঠিক তাই করেছেন, নিজের ওয়াদা সত্য করেছেন, বদরের দিন তাঁর বন্ধুদের হাতে তাদের হত্যা করেছেন, একজনকে আরেকজনের সঙ্গে মিলিয়ে দিয়েছেন।"
          },
          {
            "en": "He gives the Badr reading from Ibn Mas'ud, Ubayy ibn Ka'b, Mujahid, Ibrahim and ad-Dahhak, and through Ibrahim from 'Abdullah a count: the lizam has passed; it was the day of Badr, when they took seventy captive and killed seventy. Ibn Kathir names the same view from Ibn Mas'ud, Ubayy, Muhammad ibn Ka'b al-Qurazi, Mujahid, ad-Dahhak, Qatada, as-Suddi and others. Al-Qurtubi calls it the view of the majority of commentators, naming Abu Malik and Muqatil alongside Ibn Mas'ud, Ubayy and Mujahid.",
            "bn": "বদরের এই ব্যাখ্যা তিনি আনেন ইবনে মাসউদ (রাঃ), উবাই ইবনে কা'ব (রাঃ), মুজাহিদ, ইবরাহীম ও দাহহাক থেকে। ইবরাহীমের মাধ্যমে আবদুল্লাহ (রাঃ) থেকে একটি হিসাবও আনেন: লিযাম ঘটে গেছে, সেটা ছিল বদরের দিন, যেদিন তারা সত্তরজনকে বন্দি করেছিল আর সত্তরজনকে হত্যা করেছিল। ইবনে কাসীর একই মত উল্লেখ করেন ইবনে মাসউদ (রাঃ), উবাই (রাঃ), মুহাম্মাদ ইবনে কা'ব আল-কুরাযী, মুজাহিদ, দাহহাক, কাতাদা, সুদ্দী ও আরও অনেকের নামে। কুরতুবী একে অধিকাংশ মুফাসসিরের মত বলেন, আর ইবনে মাসউদ (রাঃ), উবাই (রাঃ) ও মুজাহিদের পাশে আবু মালিক ও মুকাতিলের নামও আনেন।"
          },
          {
            "en": "The report behind this is in Sahih al-Bukhari, number 4767, in his book of tafsir, and al-Baghawi narrates it through his own chain running to al-Bukhari. Masruq reports that 'Abdullah said: \"Five have passed: the smoke, the moon, the Romans, the seizing and the lizam: fa-sawfa yakunu lizama.\" It is a Companion's statement, not a saying of the Prophet ﷺ, and al-Bukhari placed it in his Sahih. Al-Qurtubi notes a wording in Sahih Muslim as well and leaves the detail for his commentary on Surah ad-Dukhan.",
            "bn": "এর পেছনের বর্ণনাটি আছে সহীহ বুখারীতে, ৪৭৬৭ নম্বরে, তাঁর তাফসীর অধ্যায়ে। বাগাভীও নিজের সনদে বুখারী পর্যন্ত পৌঁছে বর্ণনাটি আনেন। মাসরূক বলেন, আবদুল্লাহ (রাঃ) বলেছেন: \"পাঁচটি বিষয় ঘটে গেছে: ধোঁয়া, চাঁদ, রোমানরা, পাকড়াও আর লিযাম: ফাসাওফা ইয়াকূনু লিযামা।\" এটি একজন সাহাবীর কথা, নবী ﷺ-এর বাণী নয়, আর বুখারী একে তাঁর সহীহ গ্রন্থে স্থান দিয়েছেন। কুরতুবী জানান, সহীহ মুসলিমেও এর একটি ভাষ্য আছে, আর বিস্তারিত আলোচনা তিনি রেখে দেন সূরা আদ-দুখানের তাফসীরের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Like a Creditor at the Door",
          "bn": "পাওনাদারের মতো পিছু লাগা"
        },
        "p": [
          {
            "en": "Others read the lizam beyond Badr. Ibn Kathir reports al-Hasan al-Basri: it is the Day of Resurrection; then he writes that there is no conflict between the two, having said the denial brings ruin in this world and the next. Al-Qurtubi records a group who took it as a threat of the Hereafter's punishment. At-Tabari also reports Ibn Zayd: it will be fighting; and Ibn 'Abbas, through 'Ali: death. Al-Baghawi has Abu 'Ubayda gloss it as destruction, while al-Qurtubi quotes him for a decisive separation between you and the believers.",
            "bn": "অন্যেরা লিযামকে বদরের বাইরেও নিয়ে যান। ইবনে কাসীর হাসান বসরী থেকে বর্ণনা করেন: এটি কিয়ামতের দিন। তারপর তিনি লেখেন, দুই মতের মধ্যে কোনো বিরোধ নেই। এর আগেই তিনি বলেছেন, এই অস্বীকার দুনিয়া ও আখিরাত দুই জায়গাতেই ধ্বংস ডেকে আনে। কুরতুবী এমন একদলের কথা বলেন, যারা একে আখিরাতের শাস্তির হুমকি হিসেবে নিয়েছেন। তাবারী ইবনে যায়দ থেকেও বর্ণনা করেন: এটি হবে যুদ্ধ; আর আলীর সূত্রে ইবনে আব্বাস (রাঃ) থেকে: মৃত্যু। বাগাভীর বর্ণনায় আবু উবাইদা এর অর্থ করেছেন ধ্বংস, অথচ কুরতুবী তাঁরই কথা আনেন ভিন্ন অর্থে: তোমাদের আর মুমিনদের মধ্যে চূড়ান্ত ফয়সালা।"
          },
          {
            "en": "Another line keeps the denial itself as what clings. Al-Qurtubi relates through az-Zahrawi that Ibn Mas'ud also said the lizam is the denial itself, for they are not granted repentance from it. Al-Baghawi words it as the denial clinging to whoever denied, so that he is not given repentance until he is repaid for his deeds. As-Sa'di and the Muyassar give the image that stays: a punishment that clings to you as a creditor clings to his debtor. As-Sa'di adds that Allah will judge between you and His believing servants.",
            "bn": "আরেকটি ধারায় যা লেগে থাকে তা খোদ মিথ্যা প্রতিপন্ন করা। কুরতুবী যাহরাভীর সূত্রে জানান, ইবনে মাসউদ (রাঃ) এ কথাও বলেছেন যে লিযাম হলো এই অস্বীকারই, কারণ এ থেকে তাদের তওবার তাওফীক দেওয়া হয় না। বাগাভী কথাটা বলেন এভাবে: অস্বীকার লেগে থাকে অস্বীকারকারীর সঙ্গে, ফলে আমলের প্রতিফল না পাওয়া পর্যন্ত সে তওবার সুযোগ পায় না। সা'দী ও মুয়াসসার যে ছবিটা দেন, তা মনে গেঁথে যায়: এমন শাস্তি, যা তোমাদের পিছু লেগে থাকবে, যেমন পাওনাদার লেগে থাকে দেনাদারের পিছু। সা'দী যোগ করেন, আল্লাহ তোমাদের আর তাঁর মুমিন বান্দাদের মধ্যে ফয়সালা করবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Weight Comes From",
          "bn": "ওজন আসে কোথা থেকে"
        },
        "p": [
          {
            "en": "For a believer, the verse reads back across the passage it closes. As-Sa'di heard in it that Allah pays no heed to those other than the servants just described, and those servants were drawn by what they do toward Him: the night spent in prostration in 25:64, the prayer for family in 25:74. Most of the readings above place a person's weight in turning to Allah, by worship, by faith or by asking. The report al-Qurtubi and al-Baghawi carry says it most plainly: you were not created out of any need on His part, only to ask, so that He may forgive and give.",
            "bn": "মুমিনের কাছে আয়াতটি পেছনের পুরো অংশটার দিকে ফিরে তাকায়, যার শেষে এর অবস্থান। সা'দী এতে শুনেছেন যে, এইমাত্র যাদের বর্ণনা এল সেই বান্দারা ছাড়া অন্যদের আল্লাহ পরোয়া করেন না। আর সেই বান্দাদের ছবি আঁকা হয়েছে তাঁর প্রতি তাদের আমল দিয়ে: ২৫:৬৪ আয়াতে সিজদায় কাটানো রাত, ২৫:৭৪ আয়াতে পরিবারের জন্য দোয়া। উপরের বেশির ভাগ পাঠ মানুষের ওজন রাখে আল্লাহর দিকে ফেরার মধ্যে, ইবাদতে, ঈমানে কিংবা চাওয়ায়। কুরতুবী ও বাগাভী যে বর্ণনাটি এনেছেন, তা কথাটা সবচেয়ে সহজ করে বলে: তাঁর কোনো প্রয়োজনে তোমাদের সৃষ্টি করা হয়নি, করা হয়েছে যেন তোমরা চাও, আর তিনি ক্ষমা করেন ও দান করেন।"
          }
        ]
      }
    ]
  }
});
