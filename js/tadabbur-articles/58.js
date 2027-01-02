/**
 * Tadabbur long-form articles — surah 58.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "58:1": {
    "sections": [
      {
        "h": {
          "en": "Heard Before It Is Told",
          "bn": "কাহিনির আগেই শোনার খবর"
        },
        "p": [
          {
            "en": "Qad sami'a Allahu qawla allati tujadiluka fi zawjiha: Allah has heard the words of the woman who argues with you about her husband. The surah does not open with a command, an oath or a call to the believers. It opens with the report that a hearing has already taken place, in the past tense, introduced by qad. At-Tabari reads the sentence as Allah addressing His Prophet ﷺ directly: Allah has heard, O Muhammad, the words of the woman who was arguing with the Messenger of Allah ﷺ about her husband.",
            "bn": "কাদ সামি‘আল্লাহু কাওলাল্লাতী তুজাদিলুকা ফী যাওজিহা: যে নারী তার স্বামীর বিষয়ে তোমার সঙ্গে বাদানুবাদ করছে, আল্লাহ তার কথা শুনেছেন। সূরাটি কোনো আদেশ, কসম বা মুমিনদের প্রতি ডাক দিয়ে শুরু হয়নি। শুরু হয়েছে একটি খবর দিয়ে: শোনা আগেই হয়ে গেছে। ক্রিয়াটি অতীতকালের, তার আগে বসেছে কাদ। তাবারীর মতে এখানে আল্লাহ সরাসরি তাঁর নবী ﷺ-কে বলছেন: হে মুহাম্মাদ, যে নারী তার স্বামীর ব্যাপারে আল্লাহর রাসূল ﷺ-এর সঙ্গে তর্ক করছিল, আল্লাহ তার কথা শুনেছেন।"
          },
          {
            "en": "Al-Qurtubi records that the surah is Madinan in the view of all, with two exceptions he names: a report from 'Ata' that its first ten verses are Madinan and the rest Makkan, and al-Kalbi's view that only the verse on secret conversations came down in Makkah. He also notes two recitations of the opening, with the dal of qad merged into the sin and with it pronounced clearly. The rulings that follow in 58:2 to 58:4 are another verse's ground; this article stays with the hearing.",
            "bn": "কুরতুবী লেখেন, সবার মতেই সূরাটি মাদানী। তবে দুটি ব্যতিক্রম তিনি উল্লেখ করেন। আতা থেকে এক বর্ণনা আছে যে প্রথম দশটি আয়াত মাদানী আর বাকিগুলো মক্কী। আর কালবীর মতে কেবল গোপন পরামর্শের আয়াতটি মক্কায় নাজিল হয়েছে। শুরুর শব্দ দুটির দুই রকম কিরাআতের কথাও তিনি বলেন: কাদ-এর দাল সীনের সঙ্গে মিশিয়ে, আবার আলাদা স্পষ্ট করে। ৫৮:২ থেকে ৫৮:৪ আয়াতে যে বিধান আসছে, তা অন্য আয়াতের আলোচনার বিষয়। এ লেখা থাকবে শোনার কথাতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Woman of the Ansar",
          "bn": "আনসারের এক নারী"
        },
        "p": [
          {
            "en": "At-Tabari says the woman who argued was from the Ansar, and that scholars differed over her name and lineage: Khawla bint Tha'labah, Khuwayla bint Tha'labah, Khuwayla bint Khuwaylid, Khuwayla bint as-Samit, or Khuwayla bint ad-Dulayj. Her husband was Aws ibn as-Samit. Her arguing, he explains, was her going back to the Prophet ﷺ over her husband's affair and his words to her, you are to me like my mother's back. That, he adds, is what the interpreters said, and the reports support one another.",
            "bn": "তাবারী বলেন, যে নারী তর্ক করেছিলেন তিনি আনসারদের একজন। তাঁর নাম ও বংশ নিয়ে আলেমদের মতভেদ আছে। কেউ বলেন খাওলাহ বিনত সা‘লাবাহ, কেউ খুওয়াইলাহ বিনত সা‘লাবাহ, কেউ খুওয়াইলাহ বিনত খুওয়াইলিদ, কেউ খুওয়াইলাহ বিনতুস সামিত, কেউ খুওয়াইলাহ বিনতুদ দুলাইজ। তাঁর স্বামী আওস ইবনুস সামিত। তাবারী ব্যাখ্যা করেন, তাঁর তর্ক মানে স্বামীর ব্যাপারটা নিয়ে বারবার নবী ﷺ-এর কাছে ফিরে আসা। স্বামী তাঁকে বলেছিলেন: তুমি আমার কাছে আমার মায়ের পিঠের মতো। তাবারী যোগ করেন, তাফসীরকারেরা এ কথাই বলেছেন, আর বর্ণনাগুলো একে অন্যকে সমর্থন করে।"
          },
          {
            "en": "Al-Qurtubi gives Khawla bint Tha'labah, notes that some said bint Hakim and some that her name was Jamila, and judges Khawla the more correct. Her husband, he says, was Aws ibn as-Samit, brother of 'Ubadah ibn as-Samit. He relays an-Nahhas: the people of tafsir agree she was Khawla and her husband Aws, and the differing lineages are no contradiction, since a person may be named after a father, a mother or a grandfather. The Muyassar names the same pair; as-Sa'di names neither.",
            "bn": "কুরতুবী নাম দেন খাওলাহ বিনত সা‘লাবাহ। তিনি জানান, কেউ বলেছেন বিনত হাকীম, কেউ বলেছেন তাঁর নাম জামীলাহ। তবে তাঁর বিচারে খাওলাহই বেশি সঠিক। স্বামী আওস ইবনুস সামিত, যিনি উবাদাহ ইবনুস সামিত (রাঃ)-এর ভাই। কুরতুবী নাহহাসের কথাও আনেন: তাফসীরবিদেরা একমত যে তিনি খাওলাহ আর তাঁর স্বামী আওস। বংশের ভিন্নতা কোনো বৈপরীত্য নয়, কারণ মানুষকে কখনো বাবার নামে, কখনো মায়ের নামে, কখনো দাদার নামে ডাকা হয়। মুয়াসসারও এই দুজনের নামই বলে। সা’দী কারও নাম নেন না।"
          },
          {
            "en": "How did she speak of him? In a report at-Tabari carries from Muhammad ibn Ka'b al-Qurazi, her husband regrets his words; when she urges him to ask the Prophet ﷺ he says he is too shy, so she asks to go, and he tells her to ask. Before the Prophet ﷺ she calls Aws the father of her children and the dearest of people to her; al-Baghawi has the same words. The verse describes one household's trouble as these sources tell it, and licenses nothing against any living person.",
            "bn": "স্বামীর কথা তিনি কীভাবে বলেছিলেন? মুহাম্মাদ ইবন কা‘ব আল-কুরাযী থেকে তাবারী যে বর্ণনা আনেন, তাতে স্বামী নিজের কথার জন্য অনুতপ্ত হন। স্ত্রী তাঁকে নবী ﷺ-এর কাছে গিয়ে জিজ্ঞেস করতে বলেন, কিন্তু তাঁর লজ্জা লাগে। তখন স্ত্রী নিজে যেতে চান, আর স্বামী বলেন, যাও, জিজ্ঞেস করো। নবী ﷺ-এর সামনে তিনি আওসকে বলেন তাঁর সন্তানদের বাবা, মানুষের মধ্যে তাঁর সবচেয়ে প্রিয়জন। বাগাভীর বর্ণনাতেও একই কথা আছে। আয়াতটি এই সূত্রগুলোর ভাষ্যে এক পরিবারের সংকটের বর্ণনা দেয়। কোনো জীবিত মানুষের বিরুদ্ধে কিছু করার অনুমতি এতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Wording Ibn Majah Kept",
          "bn": "ইবন মাজাহর সংকলনে তাঁর কথা"
        },
        "p": [
          {
            "en": "The narration that names her and preserves her words comes through 'Urwah ibn az-Zubayr from 'A'ishah, who was in the same house. At-Tabari, Ibn Kathir and al-Qurtubi all carry it, and al-Qurtubi says Ibn Majah recorded it in his Sunan. What follows is Sunan Ibn Majah 2063 in full, rendered closely from the Arabic, except that the closing citation of the verse is summarised rather than repeated.",
            "bn": "যে বর্ণনায় তাঁর নাম আছে আর তাঁর নিজের কথাগুলো রক্ষা পেয়েছে, সেটি এসেছে উরওয়াহ ইবনুয যুবাইর থেকে, তিনি শুনেছেন আয়েশা (রাঃ) থেকে। আয়েশা (রাঃ) তখন একই ঘরে ছিলেন। তাবারী, ইবন কাসীর ও কুরতুবী তিনজনই বর্ণনাটি এনেছেন। কুরতুবী বলেন, ইবন মাজাহ তাঁর সুনানে এটি সংকলন করেছেন। নিচে সুনান ইবন মাজাহ ২০৬৩ পুরোটাই দেওয়া হলো, আরবি মূলের কাছাকাছি থেকে। শুধু শেষে আয়াতের উদ্ধৃতিটুকু আবার না লিখে সংক্ষেপে বলা হয়েছে।"
          },
          {
            "en": "'A'ishah said: \"Blessed is He Whose hearing encompasses all things. I was hearing the words of Khawlah bint Tha'labah, and some of them were hidden from me, while she complained of her husband to the Messenger of Allah ﷺ, saying: 'O Messenger of Allah, he consumed my youth and I bore him child after child, until, when I grew old and my childbearing ended, he declared zihar on me. O Allah, I complain to You.' She had not left when Jibril came down with these verses.\" The opening of 58:1 follows, to and complains to Allah.",
            "bn": "আয়েশা (রাঃ) বলেন: \"বরকতময় তিনি, যাঁর শ্রবণ সবকিছুকে ঘিরে আছে। আমি খাওলাহ বিনত সা‘লাবাহর কথা শুনছিলাম, কিন্তু কিছু কথা আমার কাছে অস্পষ্ট থেকে যাচ্ছিল। তিনি আল্লাহর রাসূল ﷺ-এর কাছে স্বামীর বিরুদ্ধে অভিযোগ করছিলেন আর বলছিলেন: হে আল্লাহর রাসূল, সে আমার যৌবন খেয়ে ফেলেছে, আমি তার জন্য একের পর এক সন্তান জন্ম দিয়েছি। যখন আমার বয়স বেড়ে গেল আর সন্তান হওয়া বন্ধ হলো, তখন সে আমার সঙ্গে জিহার করল। হে আল্লাহ, আমি আপনার কাছে ফরিয়াদ করছি। তিনি সেখান থেকে সরেননি, এর মধ্যেই জিবরাঈল (আঃ) এই আয়াতগুলো নিয়ে নেমে এলেন।\" এরপর ৫৮:১ আয়াতের শুরু থেকে 'আল্লাহর কাছে ফরিয়াদ জানাচ্ছে' পর্যন্ত উদ্ধৃত হয়েছে।"
          },
          {
            "en": "Ibn Majah recorded it without a grading of his own, and none is added here. Ibn Kathir gives a shorter wording through Imam Ahmad that does not name her: praise be to Allah, Whose hearing takes in all voices; the woman who disputed came to the Prophet ﷺ while I was in a corner of the house, not hearing what she said. He notes that al-Bukhari cites this in the Book of Tawhid without a chain, and that an-Nasa'i and Ibn Majah record it too.",
            "bn": "ইবন মাজাহ বর্ণনাটির কোনো মান নিজে উল্লেখ করেননি, এখানেও কোনো মান যোগ করা হয়নি। ইবন কাসীর ইমাম আহমাদের সূত্রে আরও ছোট একটি ভাষ্য আনেন, যাতে নারীর নাম নেই: সব প্রশংসা আল্লাহর, যাঁর শ্রবণ সব আওয়াজকে ধারণ করে। তর্ককারিণী নবী ﷺ-এর কাছে এলেন। আমি ছিলাম ঘরের এক কোণে, তিনি কী বলছেন শুনতে পাচ্ছিলাম না। ইবন কাসীর জানান, বুখারী কিতাবুত তাওহিদে এটি সনদ ছাড়া উল্লেখ করেছেন। নাসাঈ ও ইবন মাজাহও এটি সংকলন করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "She Kept Coming Back",
          "bn": "তিনি বারবার ফিরে আসেন"
        },
        "p": [
          {
            "en": "Al-Baghawi glosses tujadiluka with three verbs: she disputes with you, converses with you, and comes back to you about her husband. Ma'arif al-Qur'an defines mujadalah as pleading one's case persistently and convincingly. As-Sa'di says she complained of her state and his to Allah and to the Messenger ﷺ, repeated it, and said it again and again. At-Tabari mentions that in the reading of 'Abdullah ibn Mas'ud the word is tuhawiruka, she converses with you, and al-Qurtubi also notes the reading tuhawiruka.",
            "bn": "বাগাভী তুজাদিলুকা শব্দের ব্যাখ্যা দেন তিনটি ক্রিয়া দিয়ে: সে তোমার সঙ্গে বিতর্ক করে, কথা চালায়, আর স্বামীর ব্যাপারে বারবার তোমার কাছে ফিরে আসে। মাআরিফুল কুরআনের সংজ্ঞায় মুজাদালাহ মানে নিজের বিষয়টি নাছোড়ভাবে ও যুক্তি দিয়ে তুলে ধরা। সা’দী বলেন, তিনি নিজের ও স্বামীর অবস্থার কথা আল্লাহর কাছে আর রাসূল ﷺ-এর কাছে জানিয়েছেন, বারবার বলেছেন, একই কথা ঘুরিয়ে ফিরিয়ে বলেছেন। তাবারী উল্লেখ করেন, আবদুল্লাহ ইবন মাসঊদ (রাঃ)-এর কিরাআতে শব্দটি তুহাবিরুকা, অর্থাৎ সে তোমার সঙ্গে কথা চালাচ্ছে। কুরতুবীও তুহাবিরুকা কিরাআতের কথা বলেন।"
          },
          {
            "en": "What was she answering? In the report from Muhammad ibn Ka'b al-Qurazi, the Prophet ﷺ says: I see only that you have become forbidden to him. She replies, do not say that, O Prophet of Allah, by Allah he did not mention divorce, and she goes back to him many times. Al-Baghawi's telling adds his words, and I have not been commanded anything concerning your affair. Ma'arif al-Qur'an explains that no revelation had yet come on the question, so he answered by the custom then known.",
            "bn": "তিনি কোন কথার জবাব দিচ্ছিলেন? মুহাম্মাদ ইবন কা‘ব আল-কুরাযীর বর্ণনায় নবী ﷺ বলেন: আমি তো দেখছি, তুমি তার জন্য হারাম হয়ে গেছ। তিনি বলেন, হে আল্লাহর নবী, এমন বলবেন না। আল্লাহর কসম, সে তালাকের কথা মুখে আনেনি। এভাবে তিনি বহুবার নবী ﷺ-এর কাছে কথা ফিরিয়ে আনেন। বাগাভীর বর্ণনায় নবী ﷺ-এর আরেকটি কথা আছে: তোমার বিষয়ে আমাকে এখনো কিছু আদেশ করা হয়নি। মাআরিফুল কুরআন ব্যাখ্যা করে, প্রশ্নটি নিয়ে তখনো কোনো ওহি আসেনি। তাই তিনি তখনকার প্রচলিত রীতি অনুযায়ী উত্তর দিয়েছিলেন।"
          },
          {
            "en": "Her point, that he had not said divorce, appears in al-Baghawi and al-Qurtubi as well. A report at-Tabari carries from Ibn 'Abbas explains why the question was open: the zihar of the Jahiliyyah had counted as divorce, and Aws ibn as-Samit was the first to pronounce it in Islam. She feared it would be a divorce and said, if we part, we perish. Al-Baghawi likewise calls it the first zihar in Islam. She was arguing a case that had no ruling yet.",
            "bn": "তালাক শব্দটি তিনি উচ্চারণ করেননি, এই যুক্তি বাগাভী ও কুরতুবীর বর্ণনাতেও আছে। প্রশ্নটা কেন খোলা ছিল, তাবারী ইবন আব্বাস (রাঃ) থেকে আনা এক বর্ণনায় তা বোঝা যায়। জাহিলিয়াতের জিহার তালাক বলে গণ্য হতো, আর ইসলামে প্রথম জিহার করেন আওস ইবনুস সামিত। স্ত্রী আশঙ্কা করেছিলেন এটা তালাক হয়ে যাবে। তিনি বলেছিলেন, আমরা আলাদা হলে ধ্বংস হয়ে যাব। বাগাভীও একে ইসলামের প্রথম জিহার বলেছেন। অর্থাৎ তিনি এমন এক বিষয়ে তর্ক করছিলেন, যার বিধান তখনো আসেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Her Complaint Turned Upward",
          "bn": "ফরিয়াদ গেল আল্লাহর দরবারে"
        },
        "p": [
          {
            "en": "Wa tashtaki ila Allah: and she complains to Allah. At-Tabari explains that the woman who argued was complaining to Allah of the grief that had come upon her from her husband's zihar, and asking Him for relief. The Muyassar says she was imploring Allah to lift her distress. Al-Qurtubi adds a note on the word itself: shaka and ishtaka carry one meaning. The verse gives her two addressees in one sentence, the Prophet ﷺ with whom she argues and Allah to whom she complains.",
            "bn": "ওয়া তাশতাকী ইলাল্লাহ: আর সে আল্লাহর কাছে ফরিয়াদ জানাচ্ছে। তাবারী ব্যাখ্যা করেন, স্বামীর জিহারের কারণে যে দুশ্চিন্তা তাঁর উপর নেমে এসেছিল, তর্ককারিণী তা আল্লাহর কাছে জানাচ্ছিলেন, আর তাঁর কাছে মুক্তির পথ চাইছিলেন। মুয়াসসার বলে, তিনি নিজের কষ্ট দূর করার জন্য আল্লাহর কাছে কাকুতি-মিনতি করছিলেন। কুরতুবী শব্দটি নিয়েও একটি কথা বলেন: শাকা আর ইশতাকা একই অর্থের। এক বাক্যেই আয়াতটি তাঁর কথার দুজন শ্রোতার উল্লেখ করে: নবী ﷺ, যাঁর সঙ্গে তিনি তর্ক করছেন, আর আল্লাহ, যাঁর কাছে তিনি ফরিয়াদ করছেন।"
          },
          {
            "en": "The reports give her complaint in her own voice. In al-Baghawi's telling, which he gives without a chain, each time she heard the same answer she cried out that she complained to Allah of her need and her hardship, and said: I have small children; if I leave them with him they will be lost, and if I keep them with me they will go hungry. Then she raised her head to the sky: O Allah, I complain to You; O Allah, send down a ruling on the tongue of Your Prophet.",
            "bn": "বর্ণনাগুলোতে তাঁর ফরিয়াদ এসেছে তাঁর নিজের ভাষায়। বাগাভী সনদ ছাড়াই ঘটনাটি বলেন। তাঁর বর্ণনায়, প্রতিবার একই উত্তর শুনে তিনি চিৎকার করে উঠতেন: আমার অভাব আর আমার কষ্টের কথা আমি আল্লাহর কাছে জানাই। তিনি বলতেন, আমার ছোট ছোট বাচ্চা আছে। ওদের তার কাছে রেখে দিলে ওরা হারিয়ে যাবে, আর আমার কাছে রাখলে ওরা না খেয়ে থাকবে। তারপর আকাশের দিকে মাথা তুলে বলতেন: হে আল্লাহ, আমি আপনার কাছে ফরিয়াদ করছি। হে আল্লাহ, আপনার নবীর মুখ দিয়ে বিধান নাজিল করুন।"
          },
          {
            "en": "At-Tabari's report from al-Qurazi has a similar prayer: O Allah, I complain to You today of the hardship of my state, my loneliness, and how hard parting from him is for me. Al-Qurtubi relays from al-Hasan that she asked how revelation could come on everything and be withheld on this; when he said it was as he had told her, she said: to Allah I complain, not to His Messenger. Ma'arif al-Qur'an reads the opening of the surah as an honour to this woman and a consolation: Allah was listening while she pleaded.",
            "bn": "কুরাযী থেকে তাবারীর বর্ণনাতেও প্রায় একই দোয়া আছে: হে আল্লাহ, আজ আমি আপনার কাছে আমার কঠিন অবস্থা, আমার একাকিত্ব আর তার থেকে আলাদা হওয়ার কষ্টের কথা জানাচ্ছি। কুরতুবী হাসান থেকে বর্ণনা করেন, তিনি জানতে চেয়েছিলেন, সব বিষয়ে ওহি আসে, তবে এ বিষয়ে কেন আটকে আছে? নবী ﷺ বললেন, আমি তোমাকে যা বলেছি, বিষয়টা তা-ই। তখন তিনি বললেন: আমি আল্লাহর কাছেই ফরিয়াদ করছি, তাঁর রাসূলের কাছে নয়। মাআরিফুল কুরআন সূরার এই শুরুকে দেখে এই নারীর প্রতি সম্মান আর সান্ত্বনা হিসেবে। তিনি যখন নিজের কথা বলছিলেন, আল্লাহ তখন শুনছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Voices, One Listener",
          "bn": "দুই কণ্ঠ, এক শ্রোতা"
        },
        "p": [
          {
            "en": "Wa Allahu yasma'u tahawurakuma: and Allah hears the exchange between the two of you. At-Tabari names the two: the Messenger of Allah ﷺ and the woman who argued, Khawla bint Tha'labah. Al-Baghawi glosses the word as your going back and forth in speech; the Muyassar as your speaking to each other and replying; as-Sa'di as your conversation between yourselves. So the dual takes in both sides. She argues with him, she complains to Allah, and Allah hears the whole exchange, his answers as well as her pleas.",
            "bn": "ওয়াল্লাহু ইয়াসমা‘উ তাহাউরাকুমা: আর আল্লাহ তোমাদের দুজনের কথোপকথন শুনছেন। তাবারী দুজনের নাম বলেন: আল্লাহর রাসূল ﷺ আর তর্ককারিণী খাওলাহ বিনত সা‘লাবাহ। বাগাভীর ব্যাখ্যায় শব্দটির মানে দুজনের মধ্যে কথা আদান-প্রদান। মুয়াসসারের ভাষায় একে অপরকে বলা ও জবাব দেওয়া। সা’দীর ভাষায় নিজেদের মধ্যে কথাবার্তা। অর্থাৎ দ্বিবচনটি দুই পক্ষকেই ধরে। তিনি নবী ﷺ-এর সঙ্গে তর্ক করছেন, আল্লাহর কাছে ফরিয়াদ করছেন, আর আল্লাহ পুরো কথোপকথনটাই শুনছেন। নবী ﷺ-এর উত্তরও, নারীর অনুনয়ও।"
          },
          {
            "en": "Al-Baghawi, and at-Tabari in a report from Abu al-'Aliyah, set the scene in the room. 'A'ishah was washing one side of the Prophet's ﷺ head, then moved to the other. When revelation began she told the woman to cut her talk short, or in at-Tabari's report signalled her to be quiet: could she not see the face of the Messenger of Allah ﷺ? When revelation came to him, they say, something like sleep would take him. When it ended he said, call your husband, and recited the verses to him.",
            "bn": "বাগাভী, আর আবুল আলিয়াহ থেকে এক বর্ণনায় তাবারী, ঘরের দৃশ্যটা তুলে ধরেন। আয়েশা (রাঃ) নবী ﷺ-এর মাথার এক পাশ ধুয়ে দিচ্ছিলেন, তারপর অন্য পাশে গেলেন। ওহি শুরু হলে তিনি নারীকে কথা থামাতে বললেন, তাবারীর বর্ণনায় ইশারায় চুপ করতে বললেন: আল্লাহর রাসূল ﷺ-এর চেহারা দেখছ না? তাঁরা বলেন, ওহি নাজিলের সময় তাঁকে ঘুমের মতো একটা অবস্থা ঘিরে ধরত। ওহি শেষ হলে তিনি বললেন, তোমার স্বামীকে ডেকে আনো। তারপর আয়াতগুলো তাকে পড়ে শোনালেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearing and Seeing, Glossed",
          "bn": "সামী‘ ও বাসীর: তাফসীরের ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Inna Allaha sami'un basir: indeed Allah is Hearing, Seeing. At-Tabari reads both names against the scene: hearing what the two say in answer to each other, and the rest of His creatures' speech; seeing what they do and what all His servants do. Al-Baghawi brings the names closer to her: hearing what she confides to Him and implores Him for, seeing whoever complains to Him. The Muyassar widens them: hearing every word, seeing everything, with nothing hidden from Him.",
            "bn": "ইন্নাল্লাহা সামী‘উন বাসীর: নিশ্চয়ই আল্লাহ সর্বশ্রোতা, সর্বদ্রষ্টা। তাবারী দুটি নামকে এই দৃশ্যের সঙ্গে মিলিয়ে পড়েন। তাঁরা দুজন একে অপরকে যা বলছেন, আর তাঁর সৃষ্টির বাকি সব কথা, তিনি শোনেন। তাঁরা যা করেন, আর তাঁর সব বান্দা যা করে, তিনি দেখেন। বাগাভী নাম দুটিকে নারীর আরও কাছে নিয়ে আসেন: তিনি গোপনে আল্লাহকে যা বলছেন আর যে কাকুতি জানাচ্ছেন, আল্লাহ তা শোনেন। আর যে তাঁর কাছে ফরিয়াদ করে, তাকে তিনি দেখেন। মুয়াসসার পরিসর বড় করে: তিনি প্রতিটি কথা শোনেন, সবকিছু দেখেন, কিছুই তাঁর কাছে গোপন থাকে না।"
          },
          {
            "en": "As-Sa'di writes that He hears all voices at all times, however varied the needs, and sees the creeping of the black ant on the solid rock in the dark night. This, he says, tells of the perfection of His hearing and seeing and their reach over small matters and great. He then draws a further point from the verse: within it is a hint that Allah would remove her complaint and lift her trial, which is why He went on to state her ruling, and others' in general terms.",
            "bn": "সা’দী লেখেন, সব সময় সব আওয়াজ তিনি শোনেন, প্রয়োজন যত রকমেরই হোক। অন্ধকার রাতে নিরেট পাথরের উপর কালো পিঁপড়ার হেঁটে যাওয়াও তিনি দেখেন। সা’দীর ভাষায়, এ থেকে বোঝা যায় তাঁর শোনা ও দেখা কত পূর্ণ, ছোট-বড় সব বিষয়েই তা পৌঁছে যায়। তারপর তিনি আয়াত থেকে আরেকটি কথা বের করেন: এর ভেতরেই ইঙ্গিত আছে যে আল্লাহ তাঁর ফরিয়াদের কারণ দূর করবেন, তাঁর বিপদ তুলে নেবেন। এ জন্যই আল্লাহ এরপর তাঁর বিধান জানিয়ে দিলেন, সাধারণভাবে অন্যদের বিধানও।"
          },
          {
            "en": "Al-Qurtubi treats the names as attributes. Hearing and seeing, he writes, are two attributes like knowledge, power, life and will, attributes of the Essence which the Creator has always possessed. He relays al-Hakim Abu 'Abdullah on as-Sami': He perceives the sounds that creatures perceive with their ears, without having an ear, meaning that no sound is hidden from Him. 'A'ishah's own opening, praise to Him Whose hearing takes in all voices, says the same in a single breath.",
            "bn": "কুরতুবী নাম দুটিকে সিফাত হিসেবে আলোচনা করেন। তিনি লেখেন, শোনা ও দেখা দুটি সিফাত, যেমন জ্ঞান, ক্ষমতা, জীবন ও ইচ্ছা। এগুলো সত্তাগত সিফাত, স্রষ্টা সব সময়ই এগুলোর অধিকারী। আস-সামী‘ নামের ব্যাখ্যায় তিনি হাকিম আবূ আবদুল্লাহর কথা আনেন: সৃষ্টি কান দিয়ে যে আওয়াজ ধরে, তিনি তা ধরেন কান ছাড়াই। অর্থাৎ কোনো আওয়াজ তাঁর কাছে গোপন থাকে না। আয়েশা (রাঃ)-এর মুখের প্রথম কথাটিও তা-ই বলে: প্রশংসা তাঁর, যাঁর শ্রবণ সব আওয়াজকে ধারণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "When 'Umar Stood Still",
          "bn": "যেদিন উমর (রাঃ) দাঁড়িয়ে রইলেন"
        },
        "p": [
          {
            "en": "Ibn Kathir carries, through Ibn Abi Hatim from Abu Yazid, that Khawla bint Tha'labah stopped 'Umar while he walked with people. He stood, leaned his head towards her and listened until she had finished. A man asked whether he had held back the men of Quraysh for this old woman. 'Umar said: this is a woman whose complaint Allah heard from above seven heavens. Ibn Kathir himself notes that the chain is broken between Abu Yazid and 'Umar, though it is narrated by another route.",
            "bn": "ইবন কাসীর ইবন আবী হাতিমের সূত্রে আবূ ইয়াযীদ থেকে বর্ণনা করেন, উমর (রাঃ) লোকজনের সঙ্গে হাঁটছিলেন, তখন খাওলাহ বিনত সা‘লাবাহ তাঁকে থামালেন। তিনি দাঁড়ালেন, মাথা তাঁর দিকে ঝুঁকিয়ে কথা শেষ হওয়া পর্যন্ত শুনলেন। একজন জিজ্ঞেস করল, এই বৃদ্ধার জন্য আপনি কুরাইশের লোকদের আটকে রাখলেন? উমর (রাঃ) বললেন: ইনি সেই নারী, যাঁর ফরিয়াদ আল্লাহ সাতটি আসমানের উপর থেকে শুনেছেন। ইবন কাসীর নিজেই জানান, আবূ ইয়াযীদ ও উমর (রাঃ)-এর মাঝে সনদ বিচ্ছিন্ন, যদিও অন্য সূত্রেও এটি বর্ণিত হয়েছে।"
          },
          {
            "en": "Al-Qurtubi gives a version without a chain, in which she admonishes 'Umar and he answers: does the Lord of the worlds hear her words, and 'Umar not hear them? Whatever weight such reports bear, the verse itself is plain. One woman's words, spoken partly out of earshot of the person beside her, are the first thing this surah reports, and they are reported as heard. The question the verse leaves with its reader is where their own complaint is taken, and who is listening.",
            "bn": "কুরতুবী সনদ ছাড়া একটি ভাষ্য আনেন। তাতে তিনি উমর (রাঃ)-কে উপদেশ দেন, আর উমর (রাঃ) বলেন: জগতসমূহের রব তাঁর কথা শুনবেন, আর উমর শুনবে না? এসব বর্ণনার ওজন যা-ই হোক, আয়াতটি নিজে পরিষ্কার। পাশে বসা মানুষটিও যাঁর সব কথা ধরতে পারেননি, সেই এক নারীর কথাই এ সূরার প্রথম খবর। আর সে খবর হলো, তাঁর কথা শোনা হয়েছে। পাঠকের জন্য আয়াতটি একটি প্রশ্ন রেখে যায়: নিজের ফরিয়াদ আমি কোথায় নিয়ে যাই, আর কে তা শুনছেন?"
          }
        ]
      }
    ]
  },
  "58:2": {
    "sections": [
      {
        "h": {
          "en": "Blame Placed on the Speakers",
          "bn": "দায়টা যারা বলে তাদের"
        },
        "p": [
          {
            "en": "Alladhina yuzahiruna minkum min nisa'ihim: those among you who pronounce zihar against their wives. The surah's first verse listened to a wife; her pleading is told in the reflection on 58:1 and is not repeated here. This verse turns from her to the men who say such words. Al-Baghawi introduces it in a phrase: then He blamed zihar. No one is named. The plural takes in everyone who speaks this way, and when at-Tabari reaches the charge of false speech he spells out who is meant: the men say it.",
            "bn": "আল্লাযীনা ইউযাহিরূনা মিনকুম মিন নিসাইহিম: তোমাদের মধ্যে যারা স্ত্রীদের সঙ্গে জিহার করে। সূরার প্রথম আয়াতে শোনা হয়েছিল এক স্ত্রীর কথা। তাঁর ফরিয়াদের বিবরণ ৫৮:১ আয়াতের আলোচনায় আছে, এখানে আর বলা হলো না। এই আয়াত তাঁর দিক থেকে ঘুরে দাঁড়ায় সেই পুরুষদের দিকে, যারা এমন কথা মুখে আনে। বাগাভী ছোট্ট এক বাক্যে ভূমিকা টানেন: এরপর আল্লাহ জিহারের নিন্দা করলেন। কারও নাম নেওয়া হয়নি। এমন কথা যে-ই বলে, বহুবচনে সে এসে যায়। আর মিথ্যা কথার অভিযোগে পৌঁছে তাবারী খুলে বলেন কাদের কথা হচ্ছে: পুরুষেরাই এ কথা বলে।"
          },
          {
            "en": "Minkum, among you, matters too. Al-Qurtubi explains it as from among the Muslims. So the rebuke does not point at some distant people with strange customs; it speaks to believers about a habit carried over from the days before Islam. In twenty-three words the verse does four things. It names what they do, denies what they claim, gives the claim its true description, and then tells them who Allah is. This verse is about the words themselves; what a man must do afterwards comes in 58:3 and 58:4.",
            "bn": "মিনকুম, তোমাদের মধ্যে, কথাটাও খেয়াল করার মতো। কুরতুবীর ব্যাখ্যায় এর মানে মুসলিমদের মধ্য থেকে। অর্থাৎ দূরের কোনো জাতির অদ্ভুত রীতির দিকে আঙুল তোলা হচ্ছে না। ইসলামের আগের যুগ থেকে বয়ে আসা একটা অভ্যাস নিয়ে মুমিনদের সঙ্গেই কথা হচ্ছে। তেইশটি শব্দে আয়াতটি চারটি কাজ করে। তারা কী করে তা বলে, তাদের দাবি নাকচ করে, সেই দাবির আসল পরিচয় দেয়, তারপর জানিয়ে দেয় আল্লাহ কেমন। এমন কথা বলে ফেললে কী করতে হবে, তা আছে ৫৮:৩ ও ৫৮:৪ আয়াতে। এই আয়াতের বিষয় খোদ কথাটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Back in the Name",
          "bn": "নামের ভেতরেই পিঠ"
        },
        "p": [
          {
            "en": "Zihar comes from zahr, the back. The formula, as at-Tabari, the Muyassar and as-Sa'di give it, was: you are to me like my mother's back. The Muyassar adds what the husband meant by it: as forbidden to me in marriage as she is. As-Sa'di notes that back was the word they customarily used, and that this is why Allah called the practice zihar. Al-Qurtubi says the back is an indirect expression, chosen to keep covered what it refers to. The name itself, then, preserves the comparison that the verse is about to reject.",
            "bn": "জিহার শব্দটি এসেছে যাহ্‌র থেকে, যার মানে পিঠ। তাবারী, মুয়াসসার ও সা'দীর বর্ণনায় কথাটা ছিল এরকম: তুমি আমার কাছে আমার মায়ের পিঠের মতো। স্বামী এতে কী বোঝাত, মুয়াসসার তাও বলে দেয়: বিয়ের সম্পর্কে মা যেমন হারাম, তুমিও তেমন। সা'দী বলেন, এ ব্যাপারে তাদের মুখে পিঠ শব্দটাই চলত, আল্লাহ তাই এর নাম দিয়েছেন জিহার। কুরতুবীর মতে পিঠ এখানে ইঙ্গিতের ভাষা, যাতে আসল কথাটা আড়ালে থাকে। যে তুলনা আয়াতটি একটু পরেই নাকচ করবে, নামটা সেই তুলনাকেই ধরে রেখেছে।"
          },
          {
            "en": "The verb is recited in three ways. 'Asim reads yuzahiruna. Ibn 'Amir, Hamzah and al-Kisa'i read yazzaharuna, while Nafi', Abu 'Amr and Ibn Kathir (the reciter, not the commentator) read yazzahharuna, as al-Qurtubi lists them. At-Tabari traces the second and third to verbs whose t was merged into the letter after it, and concludes that all three are close in meaning: whichever of them a reciter uses, he is right. The readings differ in sound. About what these men were doing, they agree.",
            "bn": "ক্রিয়াটি তিনভাবে পড়া হয়। আসিম পড়েন ইউযাহিরূনা। ইবন আমির, হামযা ও কিসাঈ পড়েন ইয়ায্‌যাহারূনা। আর নাফি, আবু আমর ও ইবন কাসীর (ইনি কারী, তাফসীরকার নন) পড়েন ইয়ায্‌যাহ্‌হারূনা। তালিকাটা কুরতুবীর। তাবারী দেখান, দ্বিতীয় ও তৃতীয় পাঠে মূল ক্রিয়ার তা অক্ষরটি পরের অক্ষরের সঙ্গে মিশে গেছে। তাঁর সিদ্ধান্ত, তিনটি পাঠের অর্থ কাছাকাছি, যে পাঠেই কেউ পড়ুক সে ঠিকই পড়ে। তফাতটা উচ্চারণে। ওই পুরুষেরা কী করত, তা নিয়ে পাঠগুলোর মধ্যে কোনো অমিল নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Harsher Than a Divorce",
          "bn": "তালাকের চেয়েও কঠিন এক কথা"
        },
        "p": [
          {
            "en": "At-Tabari says this was how a man divorced his wife in the Jahiliyyah, and he gives Abu Qilabah's words with a chain: zihar was a divorce in the Jahiliyyah, and once one of them had spoken it he never went back to his wife; then Allah revealed about it what He revealed. Ma'arif al-Qur'an calls it worse than divorce. A divorce could be taken back, it explains, but after zihar the old custom allowed no return at all. One sentence, and a marriage was closed for good.",
            "bn": "তাবারী বলেন, জাহিলিয়াতে পুরুষ এভাবেই স্ত্রীকে তালাক দিত। এর পক্ষে তিনি সনদসহ আবু কিলাবার কথা আনেন: জাহিলিয়াতে জিহার ছিল তালাক। কেউ একবার কথাটা বলে ফেললে আর কখনো স্ত্রীর কাছে ফিরত না। তারপর আল্লাহ এ বিষয়ে যা নাজিল করার তা নাজিল করলেন। মাআরিফুল কুরআন একে বলে তালাকের চেয়েও খারাপ। কারণ তালাক ফিরিয়ে নেওয়া যেত, কিন্তু জিহারের পর পুরোনো রীতিতে ফেরার কোনো পথই ছিল না। একটামাত্র বাক্যে একটা সংসার চিরদিনের জন্য শেষ।"
          },
          {
            "en": "Ma'arif al-Qur'an counts two reforms in this passage. First, zihar was declared a sin: a man who truly needs to separate must use divorce, never this formula, which it calls absurd and false. Second, the words no longer make a wife unlawful for ever, yet the husband is not free to carry on as if he had said nothing; he owes an expiation first. The reflection on 58:4 follows the steps of that expiation. Here it is enough to see that what used to be a dead end has become a wrong with a way out.",
            "bn": "মাআরিফুল কুরআন এই আয়াতগুলোতে দুটি সংস্কার দেখায়। প্রথমত, জিহারকে গুনাহ ঘোষণা করা হলো। কারও সত্যিই আলাদা হওয়ার দরকার হলে সে তালাকের পথ নেবে, এই কথার নয়। মাআরিফ একে বলে অর্থহীন ও মিথ্যা কথা। দ্বিতীয়ত, কথাটা বললেই স্ত্রী আর চিরকালের জন্য হারাম হয়ে যায় না। তবে স্বামীও এমনভাবে চলতে পারে না যেন কিছুই বলেনি, আগে তাকে কাফফারা দিতে হবে। কাফফারার ধাপগুলো আছে ৫৮:৪ আয়াতের আলোচনায়। এখানে এটুকু দেখাই যথেষ্ট: যেখানে আগে সব পথ বন্ধ ছিল, সেখানে এখন অন্যায়টা অন্যায়ই, তবে বেরোনোর পথ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Only Birth Can Do",
          "bn": "মা হয় জন্ম দিয়ে, কথায় নয়"
        },
        "p": [
          {
            "en": "Ma hunna ummahatihim: they are not their mothers. Al-Baghawi and al-Qurtubi compare the grammar with 12:31, ma hadha basharan, this is no human being, where the small word ma denies the whole description. At-Tabari spells out the result: their wives are not their mothers, that they should tell them you are to us like our mothers' backs; rather, they are lawful to them. The Muyassar says it from the other side: in reality they are not mothers, they are simply wives. The fact is stated before any penalty is mentioned.",
            "bn": "মা হুন্না উম্মাহাতিহিম: তারা তাদের মা নয়। বাক্যের গড়ন বোঝাতে বাগাভী ও কুরতুবী ১২:৩১ আয়াতের মা হাযা বাশারান, এ তো মানুষ নয়, কথাটির সঙ্গে মিলিয়ে দেখান। সেখানেও ছোট্ট মা শব্দটি পুরো পরিচয়টাই নাকচ করে। ফল কী দাঁড়াল, তাবারী তা বলে দেন: এই স্ত্রীরা তাদের মা নয় যে তারা বলবে, তোমরা আমাদের কাছে আমাদের মায়ের পিঠের মতো। বরং তারা তাদের জন্য হালাল। মুয়াসসার কথাটা বলে উল্টো দিক থেকে: আসলে তারা মা নয়, তারা কেবল স্ত্রী। শাস্তির কোনো কথা ওঠার আগেই সত্যটা জানিয়ে দেওয়া হলো।"
          },
          {
            "en": "In ummahatuhum illa alla'i waladnahum: their mothers are only those who gave birth to them. Al-Qurtubi glosses this simply as the women who bore them, and then quotes an Arab proverb, addressed to a woman: your child is the one who bloodied your heels. He leaves it without comment, but beside this clause it brings to mind what birth costs a mother. She is no figure of speech. She carried and delivered this man, and no sentence of his can hand her place to someone else.",
            "bn": "ইন উম্মাহাতুহুম ইল্লাল্লাঈ ওয়ালাদনাহুম: তাদের মা তো কেবল তারাই, যারা তাদের জন্ম দিয়েছে। কুরতুবী সহজ করে বলেন, জন্মদাত্রী ছাড়া তাদের আর কোনো মা নেই। তারপর তিনি নারীকে সম্বোধন করা একটা আরবি প্রবাদ আনেন: তোমার সন্তান সে-ই, যে তোমার গোড়ালি রক্তে ভিজিয়েছে। প্রবাদটার কোনো ব্যাখ্যা তিনি দেন না। তবে এই বাক্যের পাশে রাখলে মনে পড়ে, সন্তান জন্ম দিতে মাকে কতটা সইতে হয়। মা কোনো উপমা নন। এই মানুষটাকে তিনি পেটে ধরেছেন, জন্ম দিয়েছেন। ছেলের মুখের একটা কথায় তাঁর জায়গা অন্য কারও হয়ে যায় না।"
          },
          {
            "en": "Ibn Kathir puts the rule in one line. A woman does not become a man's mother because he says you are to me like my mother, or like my mother's back, or anything of the kind; his mother is the one who bore him. As-Sa'di hears astonishment in the clause: how can they speak words known to have no reality, and liken their wives to the mothers who gave birth to them? The reflection on 33:4 meets the same truth beside the case of the adopted son. Here it is said of the wife alone, and the reason given is birth.",
            "bn": "ইবন কাসীর নিয়মটা এক কথায় বলে দেন। তুমি আমার মায়ের মতো, বা আমার মায়ের পিঠের মতো, কিংবা এ ধরনের কিছু বললেই কোনো নারী পুরুষের মা হয়ে যায় না। তার মা তিনিই, যিনি তাকে জন্ম দিয়েছেন। সা'দী এই বাক্যে শোনেন বিস্ময়ের সুর: যে কথার কোনো বাস্তবতা নেই বলে সবাই জানে, সে কথা তারা মুখে আনে কী করে? জন্মদাত্রী মায়ের সঙ্গে স্ত্রীর তুলনা করে কী করে? একই সত্য ৩৩:৪ আয়াতের আলোচনায় এসেছে পালকপুত্রের প্রসঙ্গের পাশাপাশি। এখানে কথাটা কেবল স্ত্রীকে নিয়ে, আর কারণ হিসেবে বলা হয়েছে জন্ম দেওয়ার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Unknown, Ugly and Untrue",
          "bn": "অচেনা, কুৎসিত আর মিথ্যা"
        },
        "p": [
          {
            "en": "Then the words are judged, twice over. Munkaran mina l-qawl, a munkar of speech: al-Baghawi explains it as something not known in any religious law, al-Qurtubi as hideous speech the Law does not know, and at-Tabari as speech whose truth is not recognised. As-Sa'di calls it a repulsive saying, and Ibn Kathir foul and void. Zur takes less explaining. Qatadah, in at-Tabari's report, says it is a lie, and al-Baghawi, al-Qurtubi and as-Sa'di gloss it the same way. The reflections on 22:30 and 25:72 follow that word further.",
            "bn": "এরপর কথাটার বিচার হয়, একবার নয়, দুবার। মুনকারাম মিনাল কাওল: মুনকার ধরনের কথা। বাগাভীর ব্যাখ্যায়, কোনো শরীয়তে যার পরিচয় নেই। কুরতুবীর ব্যাখ্যায়, জঘন্য কথা, শরীয়ত যাকে চেনে না। তাবারীর ব্যাখ্যায়, যে কথার সত্যতা জানা নেই। সা'দী একে বলেন কদর্য কথা, ইবন কাসীর বলেন অশালীন ও বাতিল। যূর শব্দে এত ব্যাখ্যা লাগে না। তাবারীর বর্ণনায় কাতাদা বলেন, এর মানে মিথ্যা। বাগাভী, কুরতুবী ও সা'দীও তাই বলেন। শব্দটি নিয়ে আরও কথা আছে ২২:৩০ ও ২৫:৭২ আয়াতের আলোচনায়।"
          },
          {
            "en": "The two descriptions do different work. The words are ugly to the woman who has to hear them, and they are untrue, both about her and about the mother they borrow. Ma'arif al-Qur'an keeps the two charges side by side, calling the words contrary to truth and fact and also a heinous sin. As-Sa'di links the severity to what comes before it: because the comparison has no reality, Allah made the matter grave and declared it ugly.",
            "bn": "দুটি বিশেষণের কাজ আলাদা। যে নারীকে এটা শুনতে হয়, তার কাছে কথাটা কুৎসিত। আবার তার সম্পর্কে আর যে মায়ের নাম টেনে আনা হলো তাঁর সম্পর্কেও কথাটা মিথ্যা। মাআরিফুল কুরআন দুটো অভিযোগ পাশাপাশি রাখে: কথাটা সত্য ও বাস্তবের উল্টো, আবার জঘন্য গুনাহও। সা'দী এই কঠোরতাকে মেলান ঠিক আগের বাক্যের সঙ্গে। তুলনাটার কোনো বাস্তবতা নেই, আল্লাহ তাই বিষয়টাকে গুরুতর করেছেন, একে কুৎসিত বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Jurists Stop Agreeing",
          "bn": "ফকীহরা যেখানে একমত নন"
        },
        "p": [
          {
            "en": "Al-Qurtubi reports that the jurists agree about the plain formula with the mother's back, but not about what else counts. Most of them, including Malik, Abu Hanifa, al-Hasan, an-Nakha'i and az-Zuhri, apply the ruling when a man likens his wife to any close relative he may never marry, such as a daughter or a sister. Qatadah and ash-Sha'bi confine it to the mother. From ash-Shafi'i two reports are carried, one on each side. As-Sa'di's own definition takes in the other relatives too, and Ibn Kathir calls that the correct view.",
            "bn": "কুরতুবী জানান, মায়ের পিঠের সঙ্গে তুলনার সরাসরি কথাটা নিয়ে ফকীহরা একমত। এর বাইরে আর কোন কথা জিহার হবে, মতভেদ সেখানে। মালিক, আবু হানিফা, হাসান, নাখাঈ ও যুহরীসহ বেশির ভাগের মতে, মেয়ে বা বোনের মতো যে আত্মীয়াকে কখনো বিয়ে করা যায় না, তার সঙ্গে স্ত্রীর তুলনা করলেও একই বিধান। কাতাদা ও শা'বী বিধানটা কেবল মায়ের বেলায় সীমিত রাখেন। শাফিঈ থেকে দুটি বর্ণনাই আছে, দুই দিকে একটি করে। সা'দীর নিজের সংজ্ঞাতেও অন্য মাহরাম আত্মীয়ারা আছেন, আর ইবন কাসীর এ মতটিকেই সঠিক বলেন।"
          },
          {
            "en": "What of a man who says you are like my mother, and means honour? Al-Baghawi answers that this is not zihar unless he intends it to be. Al-Qurtubi reports that ash-Shafi'i and Abu Hanifa also go by the intention, while Malik counts the phrase as zihar when the man had neither zihar nor divorce in mind. This reflection takes no side and issues no ruling. Whoever has said such words, or has had them said to her, should take the case to a qualified scholar who can hear its details.",
            "bn": "কেউ যদি স্ত্রীকে বলে তুমি আমার মায়ের মতো, আর বোঝায় সম্মান? বাগাভীর উত্তর, জিহারের ইচ্ছা না থাকলে এটা জিহার নয়। কুরতুবীর বর্ণনায় শাফিঈ ও আবু হানিফাও নিয়ত দেখেন। আর মালিকের মতে, জিহার বা তালাক কোনোটার নিয়ত না থাকলেও কথাটা জিহার বলেই গণ্য হবে। এ আলোচনা কোনো পক্ষ নেয় না, কোনো ফতোয়াও দেয় না। যিনি এমন কথা বলে ফেলেছেন, কিংবা যাঁকে এমন কথা শুনতে হয়েছে, তিনি যেন একজন যোগ্য আলেমের কাছে যান, যিনি পুরো ঘটনা শুনে উত্তর দিতে পারবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Pardon With Equal Emphasis",
          "bn": "ক্ষমার কথাও সমান জোরে"
        },
        "p": [
          {
            "en": "Wa inna Allaha la-'afuwwun ghafur: and indeed Allah is Pardoning, Forgiving. Set it beside the sentence before it. Wa innahum la-yaquluna, and indeed they do say; wa inna Allaha la-'afuwwun, and indeed Allah is Pardoning. The same inna and the same la- stand in both. The verse is as firm about the pardon as it is about the wrong, and the pardon is where it comes to rest.",
            "bn": "ওয়া ইন্নাল্লাহা লা'আফুউউন গাফূর: আর নিশ্চয়ই আল্লাহ পাপ মোচনকারী, ক্ষমাশীল। আগের বাক্যটির পাশে এটি রেখে দেখুন। ওয়া ইন্নাহুম লাইয়াকূলূনা, নিশ্চয়ই তারা বলে। ওয়া ইন্নাল্লাহা লা'আফুউউন, নিশ্চয়ই আল্লাহ পাপ মোচনকারী। দুই জায়গাতেই সেই একই ইন্না, একই লা। অন্যায়টার কথা আয়াত যত জোর দিয়ে বলেছে, মাফের কথাও বলেছে ঠিক ততটাই জোর দিয়ে। আর আয়াতটি থেমেছে এই মাফের কথায় এসে।"
          },
          {
            "en": "At-Tabari finds that pardon in repentance: Allah overlooks His servants' sins when they repent and turn back, and does not punish them for those sins after that. As-Sa'di and the Muyassar say much the same. Al-Qurtubi finds it in the expiation, which Allah made a release for them from this objectionable word, and al-Baghawi says that He pardoned and forgave them by requiring it. Ibn Kathir names what was done in the time of Jahiliyyah, and what slips off the tongue unmeant. None of them makes the words harmless, and none leaves the speaker without hope.",
            "bn": "তাবারী এই মাফ দেখেন তওবায়: বান্দা গুনাহ থেকে তওবা করে ফিরে এলে আল্লাহ তা মাফ করে দেন, এরপর সে গুনাহের জন্য আর শাস্তি দেন না। সা'দী ও মুয়াসসারের কথাও প্রায় একই। কুরতুবী দেখেন কাফফারায়। আল্লাহ সেটাকে এই মন্দ কথা থেকে তাদের ছাড়া পাওয়ার উপায় করে দিয়েছেন। বাগাভীও বলেন, কাফফারা ওয়াজিব করেই আল্লাহ তাদের মাফ করেছেন। ইবন কাসীর বলেন জাহিলিয়াতের দিনে যা করা হয়েছে তার কথা, আর না চাইতেই মুখ ফসকে যা বেরিয়ে যায় তার কথা। কোনো ব্যাখ্যাই কথাটাকে তুচ্ছ করে না। আবার যে বলে ফেলেছে, তাকে নিরাশও করে না।"
          },
          {
            "en": "For that last case Ibn Kathir cites a short report from Abu Dawud's Sunan, about a man who called his wife by a word of kinship. It stands there as no. 2210, with a second route at 2211. Abu Dawud gives no grading with either, and in 2210 no one is named between Abu Tamimah, who tells it, and the Prophet ﷺ. So it is mentioned here by its topic only, and nothing in this reflection rests on it.",
            "bn": "শেষের এই কথাটার জন্য ইবন কাসীর আবু দাউদের সুনান থেকে একটি ছোট বর্ণনা আনেন, এক লোককে নিয়ে, যে স্ত্রীকে আত্মীয়তার একটা ডাকে ডেকেছিল। সেখানে এটি আছে ২২১০ নম্বরে, আর এর আরেকটি সূত্র ২২১১ নম্বরে। আবু দাউদ কোনোটিরই মান উল্লেখ করেননি। ২২১০ নম্বরে বর্ণনাকারী আবু তামীমা আর নবী ﷺ-এর মাঝখানে কারও নামও নেই। তাই এখানে শুধু বর্ণনাটির বিষয় জানানো হলো, এ আলোচনার কোনো কথা এর উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Held Against the Wife",
          "bn": "স্ত্রীর উপর কোনো দোষ নেই"
        },
        "p": [
          {
            "en": "One thing needs saying plainly. The rebuke here falls on the words and on the men who speak them. It lays no fault on the wife, and it gives no husband a tool against her: not a threat to hold over her, not a way to keep her waiting between marriage and release. Ma'arif al-Qur'an says that even a man who needs to separate must not resort to it. Nor does the verse license contempt for any living person or family.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। এখানে তিরস্কার করা হয়েছে কথাটাকে, আর যে পুরুষেরা তা বলে তাদের। স্ত্রীর উপর কোনো দোষ চাপানো হয়নি। স্বামীর হাতেও স্ত্রীর বিরুদ্ধে কোনো হাতিয়ার তুলে দেওয়া হয়নি। এটা তাকে ভয় দেখানোর জিনিস নয়, সংসার আর মুক্তির মাঝখানে ঝুলিয়ে রাখার উপায়ও নয়। মাআরিফুল কুরআন বলে, আলাদা হওয়ার দরকার হলেও কেউ যেন এ পথে না যায়। কোনো জীবিত মানুষ বা পরিবারকে হেয় করার অনুমতিও আয়াতটি দেয় না।"
          },
          {
            "en": "The verse guards two women at once. The mother keeps a place no phrase can lend out, because she gave birth. The wife keeps hers, because a cruel comparison cannot rename her. What is left for the reader is the tongue. People still reach for the sentence that will hurt most, and ask only later whether it was even true. This verse asks first. And to someone who has already said it, the last words are not munkar and zur but 'Afuww and Ghafur: own what you said, stop saying it, and turn back to Him.",
            "bn": "আয়াতটি একসঙ্গে দুজন নারীর মর্যাদা রক্ষা করে। মায়ের জায়গা কোনো কথায় ধার দেওয়া যায় না, কারণ তিনি জন্ম দিয়েছেন। স্ত্রীর জায়গাও অটুট থাকে, কারণ নিষ্ঠুর একটা তুলনায় তার পরিচয় বদলায় না। পাঠকের জন্য থাকে নিজের জিহ্বার হিসাব। আজও মানুষ খুঁজে খুঁজে সেই কথাটাই বলে, যেটা সবচেয়ে বেশি বিঁধবে। কথাটা আদৌ সত্য ছিল কি না, সে প্রশ্ন আসে পরে। এই আয়াত প্রশ্নটা আগে করে। আর যে বলেই ফেলেছে, তার জন্য শেষ কথা মুনকার বা যূর নয়, শেষ কথা আফুউ আর গাফূর। যা বলেছেন তার দায় নিন, আর বলবেন না, তাঁর দিকে ফিরে আসুন।"
          }
        ]
      }
    ]
  },
  "58:3": {
    "sections": [
      {
        "h": {
          "en": "The Debt Is His",
          "bn": "দেনাটা স্বামীর"
        },
        "p": [
          {
            "en": "Wa-lladhina yuzahiruna min nisa'ihim: and those who pronounce zihar against their wives. The previous verse judged the words themselves, objectionable and false (58:2). Here the subject is what follows when the man who said them wants his marriage back. At-Tabari restates the formula in the plural: those who say to their wives, you are to us like our mothers' backs. Three things then come in a row: a going back, a freeing, and a wait. The wife whose complaint opened the surah is met in the reflection on 58:1.",
            "bn": "ওয়াল্লাযীনা ইউযাহিরূনা মিন নিসাইহিম: আর যারা তাদের স্ত্রীদের সঙ্গে জিহার করে। কথাটা কেমন, আগের আয়াত তা বলে দিয়েছে: আপত্তিকর আর মিথ্যা (৫৮:২)। যে স্বামী কথাটা বলেছে সে এখন সংসারে ফিরতে চাইলে কী হবে, এই আয়াত সেদিকে মোড় নেয়। তাবারী কথাটা বহুবচনে আবার শোনান: যারা স্ত্রীদের বলে, তোমরা আমাদের কাছে আমাদের মায়েদের পিঠের মতো। এরপর পরপর তিনটি জিনিস আসে: ফিরে আসা, মুক্ত করা, আর অপেক্ষা। যে নারীর ফরিয়াদ দিয়ে সূরার শুরু, তাঁর কথা আছে ৫৮:১ আয়াতের আলোচনায়।"
          },
          {
            "en": "Al-Qurtubi points to something left unsaid. The sentence opens with these men, its predicate is the freeing of a neck, and 'alayhim, upon them, has been dropped because the speech already points to it: upon them is the freeing of a neck. At-Tabari fills the gap the same way: so upon him. The words were the husband's, and the debt is his. Nothing in the verse is asked of the wife, and nothing hints that she earned what was said. A woman who has heard such words should find no blame for herself here.",
            "bn": "একটা শব্দ এখানে উহ্য আছে, কুরতুবী সেটা ধরিয়ে দেন। বাক্যের শুরু এই লোকদের দিয়ে, আর তাদের সম্পর্কে খবরটা হলো একটি ঘাড় মুক্ত করা। মাঝের 'আলাইহিম', অর্থাৎ তাদের উপর, কথাটি বলা হয়নি, কারণ বাক্য থেকেই তা বোঝা যায়: তাদের উপর দায়িত্ব একজন দাস মুক্ত করা। তাবারীও ফাঁকটা একইভাবে পূরণ করেন: তার উপর দায়িত্ব। কথাটা ছিল স্বামীর, দেনাটাও তার। স্ত্রীর কাছে আয়াত কিছুই চায় না। কথাটা তার প্রাপ্য ছিল, এমন কোনো ইঙ্গিতও দেয় না। যে নারীকে এমন কথা শুনতে হয়েছে, তিনি যেন এখানে নিজের কোনো দোষ না খোঁজেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Seven Answers to One Clause",
          "bn": "এক বাক্যাংশে সাত মত"
        },
        "p": [
          {
            "en": "Thumma ya'uduna lima qalu: then they go back to, or on, what they said. Al-Qurtubi calls this a difficult expression and counts seven positions on it. Much hangs on the answer, for he infers from the clause that the expiation is not owed for speaking alone until the going back is joined to it. Al-Baghawi says likewise that going back makes it due. Yet he also reports a group, naming Mujahid and ath-Thawri, for whom the zihar itself makes it due; the going back, for them, is a return to what people did in the Jahiliyya.",
            "bn": "সুম্মা ইয়াঊদূনা লিমা কালূ: তারপর তারা যা বলেছিল, সেদিকে বা তা থেকে ফিরে আসে। কুরতুবী একে কঠিন এক বাক্যাংশ বলেন, আর এ নিয়ে সাতটি মত গোনেন। উত্তরের উপর অনেক কিছু নির্ভর করে। কারণ তিনি এখান থেকে বোঝেন, শুধু মুখে বললেই কাফফারা আসে না, তার সঙ্গে ফিরে আসাটাও যোগ হতে হয়। বাগাভীও বলেন, ফিরে আসার কারণেই কাফফারা ওয়াজিব হয়। তবে তিনি আরেক দলের কথাও জানান, নাম নেন মুজাহিদ ও সাওরীর। তাঁদের মতে জিহার করলেই কাফফারা এসে যায়, আর ফিরে আসা মানে জাহিলি যুগে লোকে যা করত তাতে ফিরে যাওয়া।"
          },
          {
            "en": "For many the going back is towards the wife, and they differ over when it happens. Al-Qurtubi gives the resolve to be intimate as the well-known view of Abu Hanifa and his companions. Al-Baghawi lists those who say it is intimacy itself: al-Hasan, Qatada, Tawus and az-Zuhri, though at-Tabari's own reports from Qatada speak of a man who wants to return to her. Ahmad ibn Hanbal, in Ibn Kathir, names either. Malik and Abu Hanifa are each reported in several ways; in Malik's Muwatta', al-Qurtubi says, it is resolving both to keep her and to be with her.",
            "bn": "অনেকের মতে এ ফিরে আসা স্ত্রীর দিকে। কিন্তু ঠিক কখন তা ঘটে, তা নিয়ে তাঁরা একমত নন। কুরতুবী জানান, আবু হানীফা ও তাঁর সঙ্গীদের প্রসিদ্ধ মত হলো মিলনের দৃঢ় ইচ্ছা করা। আর মিলনটাই ফিরে আসা, এ কথা যাঁরা বলেন বাগাভী তাঁদের নাম দেন: হাসান, কাতাদা, তাউস ও যুহরী। অবশ্য তাবারী কাতাদা থেকে যে বর্ণনাগুলো আনেন, সেখানে কথাটা এমন স্বামীর, যে স্ত্রীর কাছে ফিরতে চায়। ইবন কাসীরের বর্ণনায় আহমাদ ইবন হাম্বল দুটির যেকোনোটির কথাই বলেন। মালিক ও আবু হানীফা দুজনের মতই কয়েকভাবে বর্ণিত। কুরতুবীর ভাষ্যে, মুওয়াত্তায় মালিকের কথা হলো স্ত্রীকে রাখা আর তার কাছে যাওয়া, দুটোরই দৃঢ় ইচ্ছা করা।"
          },
          {
            "en": "As-Sa'di lays out the reasoning on both sides without choosing. For the resolve: Allah placed the expiation before the touching, and that can only be so if the resolve alone brings it due. For the act: they go back to what they said, and what they had spoken about was intimacy itself. Then he says that on either view, once the going back is there, the expiation for this prohibition is the freeing of a neck. The scholars part over the moment, and as-Sa'di shows them meeting again at the duty.",
            "bn": "সা'দী দুই পক্ষের যুক্তিই তুলে ধরেন, কিন্তু কোনো পক্ষ বেছে নেন না। যাঁরা ইচ্ছার কথা বলেন তাঁদের যুক্তি: আল্লাহ কাফফারা রেখেছেন স্পর্শের আগে, আর শুধু ইচ্ছা করলেই তা ওয়াজিব না হলে এমনটা সম্ভব নয়। যাঁরা মিলনের কথা বলেন তাঁদের যুক্তি: তারা যা বলেছিল তাতেই ফিরছে, আর তাদের সেই কথা তো ছিল মিলন নিয়েই। এরপর সা'দী বলেন, যে মতই ধরা হোক, ফিরে আসা ঘটলে এই হারাম করে নেওয়ার কাফফারা হলো একজন দাস মুক্ত করা। মুহূর্তটা নিয়ে আলেমরা আলাদা হয়েছেন, আর সা'দী দেখান, দায়িত্বের জায়গায় এসে তাঁরা আবার মিলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Holding On, or Repeating It",
          "bn": "ধরে রাখা, নাকি আবার বলা"
        },
        "p": [
          {
            "en": "Ash-Shafi'i looks at what the husband leaves undone. In Ibn Kathir's report, going back means he keeps her after the zihar for long enough to have divorced her, and does not. Al-Qurtubi gives the reasoning: by zihar he meant to make her forbidden, so if he holds back from divorce he has returned to where he was. Al-Qurtubi then objects, among other points, that thumma, then, suggests some delay, and that going back must be something the man does, while the passing of time is no act of his.",
            "bn": "শাফিঈ দেখেন স্বামী কোন কাজটা করল না। ইবন কাসীরের বর্ণনায়, তাঁর মতে ফিরে আসা মানে জিহারের পর স্ত্রীকে এতটা সময় রেখে দেওয়া, যার মধ্যে তালাক দেওয়া যেত, অথচ সে দিল না। যুক্তিটা কুরতুবী জানান: জিহার করে সে স্ত্রীকে হারাম করতে চেয়েছিল, তাই তালাক থেকে বিরত থাকলে সে আগের অবস্থাতেই ফিরে এল। কুরতুবী এরপর কয়েকটি আপত্তি তোলেন। একটি হলো, 'সুম্মা' বা তারপর শব্দটি কিছুটা বিলম্ব বোঝায়। আরেকটি হলো, ফিরে আসা স্বামীর নিজের করা কোনো কাজ হতে হবে, আর সময় গড়িয়ে যাওয়া তার কোনো কাজ নয়।"
          },
          {
            "en": "Another view takes the clause at its most literal: he goes back to the words by saying them a second time. Ibn Kathir names Dawud and Ibn Hazm for it and rejects it outright. Al-Qurtubi relays Ibn al-'Arabi's argument: Allah called this speech objectionable and false, so how could a man be told that he owes an expiation only once he repeats it? The accounts of those who pronounced zihar, he adds, mention no repetition. Al-Qurtubi still finds him too harsh on those who held the view, since others held it too.",
            "bn": "আরেকটি মত বাক্যাংশটিকে একেবারে আক্ষরিক অর্থে নেয়: সে কথাটা দ্বিতীয়বার বলে কথাটাতেই ফিরে যায়। ইবন কাসীর এ মতে দাউদ ও ইবন হাযমের নাম নেন, আর মতটি সরাসরি নাকচ করেন। কুরতুবী ইবনুল আরাবীর যুক্তি শোনান: আল্লাহ এ কথাকে আপত্তিকর ও মিথ্যা বলেছেন। তাহলে কাউকে কীভাবে বলা যায় যে কথাটা আবার বললে তবেই তোমার উপর কাফফারা আসবে? তিনি আরও বলেন, যাঁরা জিহার করেছিলেন তাঁদের ঘটনায় দ্বিতীয়বার বলার কোনো উল্লেখ নেই। তবু কুরতুবীর চোখে, এ মতের লোকদের ব্যাপারে ইবনুল আরাবী বেশি কঠোর হয়েছেন, কারণ অন্যরাও এ মত পোষণ করেছেন।"
          },
          {
            "en": "Even one man's view can arrive in two shapes. Al-Baghawi and al-Qurtubi count Abu al-'Aliya among those who speak of repeating the words. At-Tabari's report from him says only that lima qalu means fima qalu, in what they said: he goes back in it. So names should be held with some care here. This reflection weighs none of these positions against another and gives no ruling. Someone living with such words, on either side of them, needs a qualified scholar who can hear the whole case.",
            "bn": "একজনের মতও দুই চেহারায় পৌঁছাতে পারে। বাগাভী ও কুরতুবী আবুল আলিয়াকে রাখেন তাঁদের দলে, যাঁরা কথাটা আবার বলার কথা বলেন। অথচ তাবারী তাঁর থেকে যে বর্ণনা আনেন, তাতে শুধু এটুকু আছে: 'লিমা কালূ' মানে 'ফীমা কালূ', অর্থাৎ যা বলেছে সে বিষয়ে; সে তাতে ফিরে আসে। তাই কোন মত কার, তা বলতে গিয়ে এখানে একটু সাবধান থাকা দরকার। এই আলোচনা কোনো মতকে অন্যটির উপরে রাখছে না, কোনো ফতোয়াও দিচ্ছে না। এমন কথা যিনি বলেছেন বা যাঁকে বলা হয়েছে, তাঁর দরকার একজন যোগ্য আলেম, যিনি পুরো ঘটনাটা শুনবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning Against One's Own Word",
          "bn": "নিজের কথার বিপক্ষে ফেরা"
        },
        "p": [
          {
            "en": "At-Tabari settles the phrase through its smallest letter. The lam in lima qalu, he says, has the sense of ila, to, or fi, in: they go back to undo the prohibition they spoke, and make lawful what they had made forbidden. Al-Qurtubi reports al-Farra' reading it as 'an, from: they turn back from what they said. He also cites al-Akhfash, that lam and ila take each other's place, as guidance is joined to lam in 7:43 and to ila in 37:23. On these readings the man is turning against his own sentence.",
            "bn": "তাবারী সবচেয়ে ছোট হরফটি দিয়ে বাক্যাংশের মীমাংসা করেন। তাঁর মতে 'লিমা কালূ'-র লাম এখানে 'ইলা' (দিকে) বা 'ফী' (মধ্যে) অর্থে এসেছে। অর্থাৎ মুখে যা হারাম করেছিল, সেই কথা ভেঙে তারা তা আবার হালাল করতে ফিরে আসে। কুরতুবী জানান, ফাররা একে পড়েন 'আন' (থেকে) অর্থে: যা বলেছিল তা থেকে তারা ফিরে আসে। আখফাশের কথাও তিনি আনেন, লাম আর ইলা একে অন্যের জায়গায় বসে। যেমন হেদায়েতের কথা ৭:৪৩ আয়াতে এসেছে লাম দিয়ে, আর ৩৭:২৩ আয়াতে ইলা দিয়ে। এসব পাঠে মানুষটি দাঁড়াচ্ছে তার নিজের বলা কথারই বিপক্ষে।"
          },
          {
            "en": "Al-Baghawi also passes on a gloss from Ibn 'Abbas that reaches further inside. He explained the going back as regret: they regret it, and so they return to affection. Ma'arif al-Qur'an carries the same sense from him, that they regret what they said and wish to live with their wives again. The jurists have to ask when a duty begins, and their question is a real one. This gloss listens for what moves a man before any of that: he is sorry, and he wants the warmth back.",
            "bn": "বাগাভী ইবন আব্বাস (রাঃ)-এর একটি ব্যাখ্যাও আনেন, যা আরও ভেতরে পৌঁছায়। তিনি এই ফিরে আসাকে বুঝিয়েছেন অনুতাপ দিয়ে: তারা অনুতপ্ত হয়, তাই আবার ভালোবাসার বন্ধনে ফিরে আসে। মাআরিফুল কুরআনও তাঁর থেকে একই অর্থ জানায়: যা বলেছে তার জন্য তারা অনুতপ্ত, আর স্ত্রীর সঙ্গে আবার সংসার করতে চায়। দায়িত্বটা ঠিক কখন শুরু হয়, ফকীহদের তা জিজ্ঞেস করতেই হয়, আর প্রশ্নটা জরুরি। এই ব্যাখ্যা কান পাতে তারও আগের জায়গায়, মানুষটাকে যা নাড়া দেয় সেখানে: সে অনুতপ্ত, আর হারানো উষ্ণতাটুকু সে ফেরত চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Someone Else Walks Free",
          "bn": "মুক্তি পায় আরেকজন মানুষ"
        },
        "p": [
          {
            "en": "Fa-tahriru raqabatin: then the freeing of a neck. Al-Qurtubi explains the verb simply: I made him hurr, free. At-Tabari says it means releasing a neck, whether a male or a female slave. Why a person in bondage is called a neck is told in the reflection on 90:13. What stands out here is where the act has been placed. A husband has spoken falsely inside his own house, and the first thing required of him reaches past that house, to a stranger to the quarrel whose whole life changes because of it.",
            "bn": "ফাতাহরীরু রাকাবাহ: তাহলে একটি ঘাড় মুক্ত করা। কুরতুবী ক্রিয়াটি সহজ করে বোঝান: আমি তাকে হুর, অর্থাৎ স্বাধীন করে দিলাম। তাবারী বলেন, এর মানে একজন দাস বা দাসীকে মুক্ত করা। দাসত্বে থাকা মানুষকে কেন ঘাড় বলা হয়, সে কথা আছে ৯০:১৩ আয়াতের আলোচনায়। এখানে চোখে পড়ে কাজটা কোথায় রাখা হয়েছে। স্বামী মিথ্যা কথা বলেছে নিজের ঘরের ভেতরে। অথচ তার কাছে প্রথম যা চাওয়া হলো, তা সেই ঘর ছাড়িয়ে যায় এমন একজনের কাছে, এই ঝগড়ার সঙ্গে যার কোনো সম্পর্কই নেই, কিন্তু যার গোটা জীবন এতে বদলে যায়।"
          },
          {
            "en": "This should be said plainly. The verse speaks to a world in which human beings were owned. It does not praise that state or invite anyone back to it. It takes a wrong done by the tongue and makes its first remedy a way out of bondage for someone. Each time a man of that world had to answer for these words and had the means, a person was to go free. For the one who does not find this, the passage does not stop: 58:4 gives what comes next, and its reflection follows those steps.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি এমন এক সমাজের সঙ্গে কথা বলছে, যেখানে মানুষ মানুষের মালিক হতো। সেই অবস্থার প্রশংসা এখানে নেই, তাতে ফিরে যাওয়ার ডাকও নেই। বরং মুখের এক অন্যায়ের প্রথম প্রতিকার হিসেবে আয়াতটি কারও দাসত্ব থেকে বেরোনোর পথ খুলে দেয়। সেই সমাজে সামর্থ্য আছে এমন কাউকে যতবার এই কথার দায় মেটাতে হয়েছে, ততবার একজন মানুষের মুক্তি পাওয়ার কথা। যে তা পায় না, তার জন্যও কথা এখানে থামে না। এরপর কী, তা আছে ৫৮:৪ আয়াতে, আর সেই ধাপগুলো নিয়ে আলোচনাও সেখানে।"
          },
          {
            "en": "Salama ibn Sakhr felt the weight of this first step. He had pronounced zihar until Ramadan should end, did not keep to it, and went to the Prophet ﷺ himself. Sunan Abu Dawud (2213) has this exchange: \"He said: Free a slave. I said: By Him Who sent you with truth, I do not possess a neck other than this: and I struck the surface of my neck.\" Abu Dawud gives no grading. At-Tirmidhi (3299) grades his version hasan, while recording a remark that Sulayman ibn Yasar, who narrates it, did not hear from Salama.",
            "bn": "প্রথম ধাপটা কত ভারী, সালামা ইবন সাখর (রাঃ) তা টের পেয়েছিলেন। রমযান শেষ হওয়া পর্যন্ত তিনি জিহার করেছিলেন, কিন্তু তা ধরে রাখতে পারেননি। তারপর নিজেই নবী ﷺ-এর কাছে গেলেন। সুনান আবু দাউদে (২২১৩) কথাবার্তাটা এভাবে আছে: \"তিনি বললেন, একজন দাস মুক্ত করো। আমি বললাম, যিনি আপনাকে সত্যসহ পাঠিয়েছেন তাঁর কসম, এই ঘাড়টা ছাড়া আমার আর কোনো ঘাড় নেই। আর আমি নিজের ঘাড়ের উপর হাত মারলাম।\" আবু দাউদ কোনো মান উল্লেখ করেননি। তিরমিযী (৩২৯৯) তাঁর বর্ণনাটিকে হাসান বলেছেন। সেই সঙ্গে তিনি এ মন্তব্যও তুলে ধরেছেন যে, বর্ণনাকারী সুলাইমান ইবন ইয়াসার সালামা থেকে সরাসরি শোনেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "First the Repair, Then the Nearness",
          "bn": "আগে শোধরানো, পরে কাছে আসা"
        },
        "p": [
          {
            "en": "Min qabli an yatamassa: before they touch each other. At-Tabari spells it out both ways, before the man touches his wife or she touches him. He reports a disagreement over how much the word covers. Al-Hasan and Sufyan took it narrowly, as intimacy itself; others said the verse is general and takes in every touch, and a further report has al-Hasan himself disliking it. Al-Baghawi and al-Qurtubi give the narrower reading as that of most scholars, and al-Qurtubi names Malik for the wider, with ash-Shafi'i reported on both sides. The reflection on 58:4 names more of the early voices.",
            "bn": "মিন কাবলি আই ইয়াতামাস্সা: তারা পরস্পরকে স্পর্শ করার আগে। তাবারী দুই দিক থেকেই কথাটা খুলে বলেন: স্বামী স্ত্রীকে ছোঁয়ার আগে, বা স্ত্রী স্বামীকে ছোঁয়ার আগে। শব্দটা কতদূর পর্যন্ত যায়, তা নিয়ে তিনি মতভেদের কথাও জানান। হাসান ও সুফিয়ান একে সীমিত অর্থে নিয়েছেন, অর্থাৎ শুধু মিলন। অন্যরা বলেছেন, আয়াতটি ব্যাপক, সব রকম স্পর্শই এর মধ্যে পড়ে। আরেক বর্ণনায় হাসান নিজেও স্পর্শ অপছন্দ করতেন। বাগাভী ও কুরতুবী সীমিত অর্থটিকে বেশির ভাগ আলেমের মত বলেন। ব্যাপক অর্থের পক্ষে কুরতুবী মালিকের নাম নেন, আর শাফিঈ থেকে দুটি মতই বর্ণিত। প্রথম যুগের আরও কয়েকজনের নাম আছে ৫৮:৪ আয়াতের আলোচনায়।"
          },
          {
            "en": "What if the order is broken? Al-Qurtubi says the man has sinned and the expiation still stands. He reports others who held that a second one is added, or that the first lapses because its time has gone, and answers the latter with a comparison: a prayer delayed past its hour is still owed. Al-Baghawi agrees that it remains on him, without a second. A man who had slipped in this very way came and told the Prophet ﷺ; the wording is in the reflection on 58:4. Failing at the order did not close the way.",
            "bn": "এই ক্রম ভেঙে গেলে কী হবে? কুরতুবী বলেন, সে গুনাহ করল, তবে কাফফারা তার উপর রয়েই গেল। তিনি অন্যদের মতও জানান: কারও মতে আরেকটি কাফফারা যোগ হয়, কারও মতে সময় পেরিয়ে যাওয়ায় আগেরটাও আর থাকে না। শেষ মতটির জবাব তিনি দেন একটি তুলনা দিয়ে: নামাযের ওয়াক্ত পার হয়ে গেলেও নামায তো পড়তেই হয়। বাগাভীও বলেন, কাফফারা তার জিম্মায় থেকে যায়, দ্বিতীয় আরেকটি আসে না। ঠিক এভাবেই পা পিছলে যাওয়া একজন এসে নবী ﷺ-কে তা জানিয়েছিলেন। সেই বর্ণনা আছে ৫৮:৪ আয়াতের আলোচনায়। ক্রম রাখতে না পারায় ফেরার পথ বন্ধ হয়ে যায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Counsel You Can Feel",
          "bn": "যে উপদেশ মনে দাগ কাটে"
        },
        "p": [
          {
            "en": "Dhalikum tu'azuna bihi: that is what you are admonished with. The commentators hear different weights in the verb. Al-Qurtubi and al-Baghawi gloss it as you are commanded with it, Ibn Kathir as you are restrained by it. At-Tabari keeps the sense of counsel: your Lord made this binding as an admonition, so that you take heed and give up zihar and false speech. For as-Sa'di, admonition means stating a ruling together with encouragement and warning, so the ruling and the appeal to the heart arrive together.",
            "bn": "যালিকুম তূআযূনা বিহী: এ দিয়েই তোমাদের উপদেশ দেওয়া হচ্ছে। ক্রিয়াটিতে তাফসীরকারেরা একেকজন একেক রকম জোর শোনেন। কুরতুবী ও বাগাভীর ব্যাখ্যা: এ দিয়ে তোমাদের আদেশ করা হচ্ছে। ইবন কাসীরের ব্যাখ্যা: এ দিয়ে তোমাদের বিরত রাখা হচ্ছে। তাবারী উপদেশের অর্থটাই ধরে রাখেন: তোমাদের রব এটা ওয়াজিব করেছেন নসিহত হিসেবে, যাতে তোমরা শিক্ষা নাও আর জিহার ও মিথ্যা কথা ছেড়ে দাও। সা'দীর মতে, উপদেশ মানে উৎসাহ ও ভয় দেখানোর সঙ্গে বিধান জানিয়ে দেওয়া। তাই বিধান আর অন্তরের প্রতি ডাক এখানে একসঙ্গেই আসে।"
          },
          {
            "en": "As-Sa'di then pictures it working. A man is about to say the words; he remembers that he would have to free a slave, and he holds himself back. So the cost does its best work when it is never paid. The Muyassar counts the purposes one after another: that you do not fall into zihar and false speech, that you make expiation if you do, and that you do not go back to it. The same few words stand guard before the sentence is spoken and show the way home after it.",
            "bn": "সা'দী এরপর দেখান, উপদেশটা কীভাবে কাজ করে। কেউ কথাটা বলতে যাচ্ছে, এমন সময় মনে পড়ল, বললে একজন দাস মুক্ত করতে হবে। অমনি সে নিজেকে সামলে নিল। দামটা তাই সবচেয়ে বেশি কাজে লাগে তখনই, যখন তা আর দিতেই হয় না। মুয়াসসার উদ্দেশ্যগুলো একে একে গোনে: তোমরা যেন জিহার ও মিথ্যা কথায় না পড়ো, পড়লে যেন কাফফারা দাও, আর যেন আবার তাতে ফিরে না যাও। অল্প এই কটি শব্দ মুখ খোলার আগে পাহারা দেয়, আর বলে ফেলার পরে ঘরে ফেরার পথ দেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "He Knows What Comes After",
          "bn": "এরপর কী করি, তিনি জানেন"
        },
        "p": [
          {
            "en": "Wa-llahu bima ta'maluna khabir: and Allah is Aware of what you do. Al-Qurtubi ties this to the passage: aware of your expiation and of everything else. Ibn Kathir hears care in it, aware of what sets you right and knowing your condition; at-Tabari hears warning, for nothing is hidden and all will be repaid. Both matter in a home, where others see little. Ma'arif al-Qur'an adds that a husband may not simply leave his wife suspended: if she asks, he must return with the expiation or release her, and she may go to a judge.",
            "bn": "ওয়াল্লাহু বিমা তা'মালূনা খাবীর: আর তোমরা যা করো আল্লাহ তার খবর রাখেন। কুরতুবী একে এই প্রসঙ্গের সঙ্গেই জুড়ে দেন: তোমাদের কাফফারার খবর, আর অন্য সবকিছুরও। ইবন কাসীর এতে যত্নের সুর শোনেন: কিসে তোমাদের ভালো হবে তিনি তা জানেন, তোমাদের অবস্থাও জানেন। তাবারী শোনেন সতর্কবাণী: কিছুই তাঁর কাছে লুকানো নয়, সবকিছুর প্রতিফল তিনি দেবেন। ঘরের ভেতরে দুটোই জরুরি, কারণ সেখানে বাইরের মানুষ কমই দেখে। মাআরিফুল কুরআন যোগ করে, স্বামী স্ত্রীকে ঝুলিয়ে রাখতে পারে না। স্ত্রী দাবি করলে হয় কাফফারা দিয়ে ফিরবে, নয়তো তাকে মুক্ত করে দেবে। স্ত্রী বিচারকের কাছেও যেতে পারেন।"
          },
          {
            "en": "The verse licenses nothing against any living person or household; it speaks to the person whose own words did the harm. Most readers will never say this formula, yet most know the wish to slip back in without mending anything. The verse sets another order: be sorry, pay what is yours to pay, then come near. Salama went home from the Prophet ﷺ and told his people, in Abu Dawud's wording, \"I found with you poverty and bad opinion; and I found with the Prophet (ﷺ) prosperity and good opinion.\" Owning the wrong had led him to kindness.",
            "bn": "কোনো জীবিত মানুষ বা কারও সংসারের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। যার নিজের কথায় ক্ষতি হয়েছে, কথাটা তাকেই বলা। বেশির ভাগ পাঠক হয়তো কখনোই এ কথা মুখে আনবেন না। কিন্তু কিছু না শুধরেই চুপচাপ আগের জায়গায় ফিরে যাওয়ার ইচ্ছেটা অনেকেরই চেনা। আয়াত অন্য এক ক্রম শেখায়: অনুতপ্ত হও, নিজের দেনা মেটাও, তারপর কাছে এসো। নবী ﷺ-এর কাছ থেকে ফিরে সালামা (রাঃ) তাঁর গোত্রের লোকদের যা বলেছিলেন, আবু দাউদের বর্ণনায় তা এই: \"তোমাদের কাছে পেয়েছি অভাব আর মন্দ ধারণা, আর নবী ﷺ-এর কাছে পেয়েছি সচ্ছলতা আর ভালো ধারণা।\" ভুলটা স্বীকার করেই তিনি দয়ার কাছে পৌঁছেছিলেন।"
          }
        ]
      }
    ]
  },
  "58:4": {
    "sections": [
      {
        "h": {
          "en": "Stepping Down by Degrees",
          "bn": "ধাপে ধাপে নেমে আসা"
        },
        "p": [
          {
            "en": "The surah opened with a woman's complaint that Allah heard (58:1). The next two verses name her husband's word, zihar, and its first remedy: freeing a slave before the two touch each other (58:2, 58:3). This verse completes it. Fa-man lam yajid: whoever does not find. At-Tabari: the man who pronounced zihar and finds no slave to set free. As-Sa'di: either he finds none, or he cannot find its price.",
            "bn": "সূরার শুরু এক নারীর ফরিয়াদ দিয়ে, যা আল্লাহ শুনেছেন (৫৮:১)। পরের দুই আয়াতে এসেছে তার স্বামীর সেই কথার নাম, জিহার, আর তার প্রথম প্রতিকার: স্বামী-স্ত্রী পরস্পরকে স্পর্শ করার আগে একজন দাস মুক্ত করা (৫৮:২ ও ৫৮:৩)। এই আয়াত প্রতিকারটা পূর্ণ করে। ফামান লাম ইয়াজিদ: যে পায় না। তাবারীর ব্যাখ্যায়, তোমাদের মধ্যে যে স্ত্রীর সঙ্গে জিহার করেছে অথচ মুক্ত করার মতো দাস পায় না। সা'দী যোগ করেন, হয় সে দাসই পায় না, নয়তো তার দাম জোগাড় করতে পারে না।"
          },
          {
            "en": "Two more steps follow, and each opens only when the step before it is closed. Al-Qurtubi makes this his first ruling on the verse: Allah set out the expiation in order, so fasting is open only to the man unable to free a slave, and feeding only to the man unable to fast. Ibn Kathir says the hadiths came in this order, as established in the Two Sahihs in the story of the man who had intercourse with his wife in Ramadan.",
            "bn": "এরপর আরও দুটি ধাপ। আগেরটার দরজা বন্ধ হলে তবেই পরেরটা খোলে। কুরতুবী এ আয়াতের বিধানগুলোর প্রথমটাই এটা বলেন: আল্লাহ এখানে কাফফারাকে ক্রমানুসারে সাজিয়েছেন। তাই দাস মুক্ত করতে অক্ষম না হলে রোযার পথ খোলে না, আর রোযায় অক্ষম না হলে খাওয়ানোর পথ খোলে না। ইবন কাসীর বলেন, এ বিষয়ের হাদীসগুলোও এই ক্রমেই এসেছে, যেমনটা দুই সহীহ গ্রন্থে প্রমাণিত, রমযানে স্ত্রী-সহবাস করে ফেলা সেই লোকের ঘটনায়।"
          },
          {
            "en": "What counts as not finding divides the jurists. A man may own a slave he needs for his service, or hold its price but need it for his keep. Ash-Shafi'i, in al-Qurtubi's report, lets him fast; al-Baghawi rules the same without naming anyone. Malik and al-Awza'i, per al-Baghawi, require freeing even so; al-Qurtubi has Malik bind a man with a house and a servant to free. On Abu Hanifa the reports differ: al-Qurtubi has him require freeing even in need; al-Baghawi, only from the owner of a slave, letting one who holds just its price fast.",
            "bn": "না পাওয়া বলতে ঠিক কী বোঝায়, এখানে ফকীহদের পথ আলাদা হয়ে যায়। হতে পারে লোকটার একজন দাস আছে, কিন্তু নিজের সেবার জন্য তাকে তার দরকার। কিংবা দামটা হাতে আছে, কিন্তু সংসার চালাতে সেটাই লাগবে। কুরতুবীর বর্ণনায় শাফিঈর মতে সে রোযা রাখতে পারে। বাগাভীও একই বিধান দেন, তবে কারও নাম না নিয়ে। বাগাভীর বর্ণনায় মালিক ও আওযাঈর মতে তবুও দাস মুক্ত করা জরুরি। কুরতুবীর বর্ণনায় মালিক বলেন, যার একটা বাড়ি আর একজন খাদেম আছে, তাকে দাস মুক্ত করতেই হবে। আবু হানিফার মত নিয়ে দুই বর্ণনা মেলে না। কুরতুবী বলেন, প্রয়োজন থাকলেও তাঁর মতে মুক্ত করতে হবে। বাগাভী বলেন, দাস নিজের মালিকানায় থাকলে মুক্ত করতে হবে, আর শুধু দাম হাতে থাকলে রোযা রাখা চলবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Months Without a Gap",
          "bn": "মাঝে ফাঁক নেই, টানা দুই মাস"
        },
        "p": [
          {
            "en": "Shahrayni mutatabi'ayn: two months in succession. At-Tabari defines them as two months unbroken by eating on any of their days, unless for an excuse, and there the scholars differed. Some said: if he broke the fast for an excuse that has since ended, he builds on what he fasted. Others said he starts again, since whoever breaks the fast, with an excuse or without, has not fasted two months in succession.",
            "bn": "শাহরাইনি মুতাতাবিআইন: পরপর দুই মাস। তাবারীর সংজ্ঞায়, এমন দুই মাস যার কোনো দিনের বেলায় খেয়ে ফেলার কারণে মাঝে ফাঁক পড়েনি, তবে ওজরের কারণে হলে আলাদা কথা। ওজরের বেলায়, তিনি বলেন, আলেমদের মধ্যে মতভেদ আছে। একদলের মতে, ওজরে রোযা ভাঙার পর ওজর কেটে গেলে আগে যতটা রেখেছে তার উপরই বাকিটা গড়বে। আরেক দল বলে, নতুন করে শুরু করতে হবে। কারণ ওজরে হোক বা বিনা ওজরে, যে রোযা ভেঙেছে সে আর পরপর দুই মাস রোযা রাখেনি।"
          },
          {
            "en": "For building, at-Tabari's reports run to Sa'id ibn al-Musayyib, al-Hasan, 'Ata', 'Amr ibn Dinar and ash-Sha'bi; for starting again, to Ibrahim an-Nakha'i and Abu Ja'far. Al-Qurtubi gives building as the sounder of ash-Shafi'i's two views, and has Malik say that a man taken ill builds once he is well. Starting again is Abu Hanifa's position, and ash-Shafi'i's other view.",
            "bn": "আগের রোযার উপর গড়ার পক্ষে তাবারীর বর্ণনাগুলো পৌঁছায় সাঈদ ইবনুল মুসাইয়িব, হাসান, আতা, আমর ইবন দীনার ও শা'বী পর্যন্ত। নতুন করে শুরুর পক্ষে তাবারী আনেন ইবরাহীম নাখাঈ ও আবু জা'ফরকে। কুরতুবীর বর্ণনায় গড়ার মতটা শাফিঈর দুই মতের একটি, আর সেটাই তাঁর দুই মতের মধ্যে বিশুদ্ধতর। মালিকও বলেন, অসুস্থ লোক সুস্থ হলে আগের উপর গড়বে। আর নতুন করে শুরু করা আবু হানিফার মত, শাফিঈরও অন্য মত সেটাই।"
          },
          {
            "en": "At-Tabari's own preference: whoever breaks the fast for an excuse builds, and whoever breaks it without excuse starts again. His ground is what all agree on about a woman whose period comes during her two months of fasting: her break is an excuse from Allah, and every excuse from Allah is treated like it. Al-Qurtubi adds that if days on which this fast is not allowed, such as the two 'Ids and Ramadan, fall inside the two months, the succession is cut.",
            "bn": "এরপর তাবারী নিজের পছন্দের মত জানান: ওজরে যে রোযা ভেঙেছে সে আগের উপর গড়বে, আর বিনা ওজরে যে ভেঙেছে সে নতুন করে শুরু করবে। তাঁর ভিত্তি এমন এক বিষয়, যাতে সবাই একমত: দুই মাসের রোযা চলার সময় কোনো নারীর ঋতুস্রাব শুরু হলে তার কী হুকুম। তাবারীর যুক্তি, তার রোযা ভাঙাটা আল্লাহর পক্ষ থেকে আসা ওজর। তাই আল্লাহর পক্ষ থেকে আসা যে কোনো ওজর একই হুকুম পাবে। কুরতুবী আরেকটা সীমা টানেন: দুই মাসের মাঝে যদি এমন দিন পড়ে যেদিন এই কাফফারার রোযা রাখা জায়েয নয়, যেমন দুই ঈদ বা রমযান মাস, তাহলে ধারাবাহিকতা ভেঙে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Before They Come Together",
          "bn": "কাছে আসার আগেই"
        },
        "p": [
          {
            "en": "Min qabli an yatamassa, before they touch each other, returns from 58:3 to govern the fast too. Ibn Kathir reports through 'Ali ibn Abi Talha that Ibn 'Abbas took the touching to be intercourse, as did 'Ata', az-Zuhri, Qatada and Muqatil ibn Hayyan; az-Zuhri added: no kiss or touch until the expiation is paid. As-Sa'di notes the condition sits on two steps only: freeing and fasting come first, while touching during the feeding is allowed.",
            "bn": "মিন কাবলি আঁই ইয়াতামাসসা, পরস্পরকে স্পর্শ করার আগে: কথাটা ৫৮:৩ থেকে ফিরে এসে এবার রোযাকেও বেঁধে দেয়। ইবন কাসীর আলী ইবন আবী তালহার সূত্রে বর্ণনা করেন, ইবন আব্বাস (রাঃ)-এর মতে এখানে স্পর্শ মানে সহবাস। আতা, যুহরী, কাতাদা ও মুকাতিল ইবন হাইয়ানও তাই বলেছেন। যুহরী আরও বলেন, কাফফারা আদায়ের আগে সে স্ত্রীকে চুমুও খাবে না, ছোঁবেও না। সা'দী খেয়াল করেন, শর্তটা তিন ধাপের দুটির উপর। দাস মুক্ত করা আর রোযা আগে শেষ করতে হবে, কিন্তু খাওয়ানোর কাফফারা চলার মাঝে স্ত্রীর কাছে যাওয়া জায়েয।"
          },
          {
            "en": "As-Sa'di sees a wisdom in it: a man who longs for his wife, knowing the way to her lies through the expiation, will hurry to pay it. The jurists differ over a man who comes to his wife at night between fasting days. Al-Baghawi: he disobeys Allah by putting intercourse first but need not restart; Abu Hanifa, in his report, requires a restart. Al-Qurtubi reports ash-Shafi'i: by day it breaks the succession, by night it does not; for Malik and Abu Hanifa it breaks it either way.",
            "bn": "শর্তটার পেছনে সা'দী একটা হিকমতের দিকেও ইঙ্গিত করেন। স্ত্রীর জন্য যার মন টানছে, সে যখন জানে কাফফারা ছাড়া তার কাছে যাওয়ার পথ নেই, তখন সে তাড়াতাড়ি কাফফারা আদায় করে ফেলবে। রোযার দিনগুলোর মাঝে রাতে কেউ স্ত্রীর কাছে গেলে কী হবে, এ নিয়ে ফকীহরা একমত নন। বাগাভী বলেন, কাফফারার আগে সহবাস করে সে আল্লাহর নাফরমানি করেছে, তবে নতুন করে শুরু করতে হবে না। তাঁর বর্ণনায় আবু হানিফার মতে আবার শুরু করতে হবে। কুরতুবী শাফিঈর মত জানান: দিনে হলে ধারাবাহিকতা ভাঙে, রাতে ভাঙে না। মালিক ও আবু হানিফার মতে দুই অবস্থাতেই ভেঙে যায়।"
          },
          {
            "en": "At-Tirmidhi records from Ibn 'Abbas (Jami' at-Tirmidhi 1199): \"A man came to the Prophet, and he had uttered Zihar upon his wife then he had intercourse with her. So he said: 'O Messenger of Allah! I uttered Zihar against my wife, then I had intercourse with her before atoning.' He said: 'What caused you to do that, may Allah have mercy upon you?' He said: 'I saw her anklets in the moonlight.' He said: 'Then do not go near her until you have done what Allah ordered (for it).'\" At-Tirmidhi grades it hasan gharib sahih.",
            "bn": "তিরমিযী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন (জামে তিরমিযী ১১৯৯): এক লোক নবী ﷺ-এর কাছে এল। সে স্ত্রীর সঙ্গে জিহার করেছিল, তারপর তার সঙ্গে সহবাসও করে ফেলেছিল। সে বলল, 'হে আল্লাহর রাসূল! আমি স্ত্রীর সঙ্গে জিহার করেছিলাম, তারপর কাফফারা দেওয়ার আগেই তার সঙ্গে সহবাস করে ফেলেছি।' তিনি বললেন, 'আল্লাহ তোমার উপর রহম করুন, কিসে তোমাকে এ কাজে টেনে নিল?' সে বলল, 'চাঁদের আলোয় তার পায়ের নূপুর দেখেছিলাম।' তিনি বললেন, 'তাহলে আল্লাহ তোমাকে যা করতে আদেশ করেছেন তা না করা পর্যন্ত তার কাছে যেও না।' তিরমিযী একে হাসান গারীব সহীহ বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Sixty Fed, and How Much",
          "bn": "ষাটজনকে খাওয়ানো, কতটুকু করে"
        },
        "p": [
          {
            "en": "Fa-man lam yastati': whoever is unable, that is, unable to fast, at-Tabari says. Al-Baghawi names the causes: illness, old age, or desire so strong he cannot hold back from his wife. Al-Qurtubi treats a long illness with no hope of recovery like the disability of age, opening the way to feeding. Where recovery is hoped for and his need is pressing, the better choice is to wait until he can fast, though feeding without waiting still counts.",
            "bn": "ফামান লাম ইয়াসতাতি': যে সক্ষম নয়, তাবারীর ব্যাখ্যায় অর্থাৎ রোযা রাখতে সক্ষম নয়। কী কী কারণে মানুষ অক্ষম হয়, বাগাভী তা গুনে দেন: অসুখ, বার্ধক্য, কিংবা এমন তীব্র কামনা যে স্ত্রী থেকে দূরে থাকা তার পক্ষে সম্ভব নয়। কুরতুবী বলেন, যার অসুখ দীর্ঘ হয়েছে আর সেরে ওঠার আশা নেই, সে বার্ধক্যে অক্ষম লোকের মতো, খাওয়ানোর দিকে যেতে পারে। আর সেরে ওঠার আশা থাকলে, স্ত্রীর প্রতি টান যত তীব্রই হোক, ভালো পথ হলো রোযার সামর্থ্য আসা পর্যন্ত অপেক্ষা করা। তবে অপেক্ষা না করে খাওয়ালেও কাফফারা আদায় হয়ে যায়।"
          },
          {
            "en": "How much each of the sixty receives is a second disagreement. As-Sa'di gives both sides: many commentators say he feeds them from his land's staple what suffices them; another group says a mudd of wheat each, or half a sa' of other food accepted in zakat al-fitr. Al-Qurtubi reports two mudds each, by the Prophet's mudd, among the views transmitted from Malik through Ashhab, Ibn Wahb and Mutarrif, and as the position of Abu Hanifa and his companions. Ash-Shafi'i holds a single mudd.",
            "bn": "ষাটজনের প্রত্যেকে কতটুকু পাবে, এ নিয়ে দ্বিতীয় মতভেদ। সা'দী দুই দিকই তুলে ধরেন। অনেক মুফাসসিরের মতে, নিজের এলাকার প্রধান খাদ্য থেকে যতটুকুতে তাদের চলে যায় ততটুকু খাওয়াবে। আরেক দলের মতে, প্রত্যেককে এক মুদ গম, অথবা সদকাতুল ফিতরে চলে এমন অন্য খাবারের আধা সা' দিতে হবে। কুরতুবী মালিক থেকে আশহাব, ইবন ওয়াহব ও মুতাররিফের সূত্রে আসা বর্ণনাগুলোর মধ্যে এই মতটি আনেন: নবী ﷺ-এর মুদ অনুযায়ী প্রত্যেককে দুই মুদ। তিনি বলেন, আবু হানিফা ও তাঁর সঙ্গীদের মাযহাবও এটাই। আর শাফিঈর মতে এক মুদই যথেষ্ট।"
          },
          {
            "en": "And they must be sixty people. As-Sa'di says that food for sixty given to one person, or to any number short of sixty, does not count, because Allah said the feeding of sixty poor. Al-Qurtubi gives this as the view of Malik and ash-Shafi'i, and reports Abu Hanifa and his companions allowing a single poor person half a sa' daily until the number is complete. The Muyassar describes the sixty as people lacking what suffices them, fed until full.",
            "bn": "আর মানুষগুলোও হতে হবে ষাটজন। সা'দী বলেন, কেউ যদি ষাটজনের খাবার এক জায়গায় করে একজনকে বা ষাটের কম কয়েকজনকে দিয়ে দেয়, তাতে কাফফারা আদায় হবে না, কারণ আল্লাহ বলেছেন ষাটজন মিসকিনকে খাওয়ানো। কুরতুবী একই কথাকে মালিক ও শাফিঈর মত হিসেবে উল্লেখ করেন। আর আবু হানিফা ও তাঁর সঙ্গীদের মত বর্ণনা করেন এভাবে: একজন মিসকিনকে প্রতিদিন আধা সা' করে দিলেও চলবে, যতদিন না সংখ্যা পূর্ণ হয়। মুয়াসসারের বর্ণনায় এই ষাটজন এমন মানুষ, যাদের প্রয়োজন মেটানোর মতো সম্বল নেই, আর তাদের পেট ভরে খাওয়াতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Three Steps, Applied",
          "bn": "একই তিন ধাপ, বাস্তবে"
        },
        "p": [
          {
            "en": "Her complaint is told under 58:1 and not retold here. Abu Dawud's report from Khuwaylah bint Malik ibn Tha'labah (Sunan Abu Dawud 2214) picks up where the expiation came down: \"He then said: He should set free a slave. She said: He cannot afford it. He said: He should fast for two consecutive months. She said: Messenger of Allah, he is an old man; he cannot keep fasts. He said: He should feed sixty poor people. She said: He has nothing which he may give in alms.\"",
            "bn": "তাঁর ফরিয়াদের কাহিনি ৫৮:১-এর আলোচনায় এসেছে, এখানে আর বলা হচ্ছে না। খুওয়াইলা বিনত মালিক ইবন সা'লাবা (রাঃ) থেকে আবু দাউদের বর্ণনা (সুনানে আবু দাউদ ২২১৪) সেখান থেকে শুরু হয়, যেখানে কাফফারার বিধান নাজিল হলো: তিনি বললেন, 'সে একজন দাস মুক্ত করবে।' খুওয়াইলা বললেন, 'তার সে সামর্থ্য নেই।' তিনি বললেন, 'তাহলে পরপর দুই মাস রোযা রাখবে।' খুওয়াইলা বললেন, 'হে আল্লাহর রাসূল, সে বুড়ো মানুষ, রোযা রাখার শক্তি তার নেই।' তিনি বললেন, 'তাহলে ষাটজন মিসকিনকে খাওয়াবে।' খুওয়াইলা বললেন, 'সদকা করার মতো কিছুই তার কাছে নেই।'"
          },
          {
            "en": "In the same report a basket of dates arrived at that moment; she offered a second, and he told her she had done well and should feed sixty poor people with it on his behalf. Abu Dawud gives no grading, noting only that she made the expiation without asking her husband's leave. Salama ibn Sakhr's case ran the same course: at-Tirmidhi (1200) has the Prophet ﷺ tell him to free a slave, then fast two consecutive months, then feed sixty, and grades it hasan.",
            "bn": "একই বর্ণনায় আছে, ঠিক তখনই এক ঝুড়ি খেজুর এসে পৌঁছায়। খুওয়াইলা আরেক ঝুড়ি দিয়ে সাহায্য করার প্রস্তাব দেন। তিনি বললেন, ভালো করেছ, এ দিয়ে তার পক্ষ থেকে ষাটজন মিসকিনকে খাওয়াও। আবু দাউদ হাদীসটির কোনো মান উল্লেখ করেননি। তিনি শুধু জানান, স্বামীর অনুমতি না নিয়েই খুওয়াইলা তার কাফফারা আদায় করেছিলেন। সালামা ইবন সাখর (রাঃ)-এর ঘটনাও একই পথে গেছে। তিরমিযীর বর্ণনায় (১২০০) নবী ﷺ তাঁকে প্রথমে দাস মুক্ত করতে, তারপর পরপর দুই মাস রোযা রাখতে, তারপর ষাটজনকে খাওয়াতে বলেন। তিরমিযী একে হাসান বলেছেন।"
          },
          {
            "en": "At-Tirmidhi adds that the people of knowledge act on this hadith in the expiation for zihar. Abu Dawud (2213) has a longer telling, which al-Baghawi also relays. Ibn Kathir points to the same order in the Two Sahihs: in Sahih al-Bukhari 1936 the Prophet ﷺ asks a man who had intercourse while fasting whether he can free a slave, fast two successive months, or feed sixty. Al-Baghawi's version of Khawla's case through 'Ata' ibn Yasar names no Companion and is not relied on here.",
            "bn": "তিরমিযী আরও বলেন, জিহারের কাফফারায় আলেমরা এ হাদীস অনুযায়ীই আমল করেন। আবু দাউদে (২২১৩) ঘটনাটির দীর্ঘতর বর্ণনা আছে, বাগাভীও সেটি উদ্ধৃত করেছেন। ইবন কাসীর দুই সহীহ গ্রন্থের দিকে ইঙ্গিত করেন, সেখানেও একই ক্রম। বুখারীর বর্ণনায় (সহীহ বুখারী ১৯৩৬) রোযা অবস্থায় সহবাস করে ফেলা এক লোককে নবী ﷺ একে একে জিজ্ঞেস করেন: দাস মুক্ত করতে পারবে কি না, পরপর দুই মাস রোযা রাখতে পারবে কি না, ষাটজনকে খাওয়াতে পারবে কি না। আতা ইবন ইয়াসারের সূত্রে খাওলার ঘটনার যে বর্ণনা বাগাভী এনেছেন, তাতে কোনো সাহাবীর নাম নেই, তাই এখানে তার উপর নির্ভর করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "So That You Believe",
          "bn": "ঈমানের জন্যই এ বিধান"
        },
        "p": [
          {
            "en": "Dhalika li-tu'minu billahi wa rasulihi: that is so that you believe in Allah and His Messenger. At-Tabari reads the whole arrangement into that word: freeing for the man who can, lightened to fasting, then to feeding. Allah did this, he says, so that people affirm His oneness and the messengership of Muhammad ﷺ, believe it, act on it, and stop saying falsehood and lies. Al-Baghawi: so that you believe what the Messenger ﷺ brought from Allah.",
            "bn": "যালিকা লিতু'মিনূ বিল্লাহি ওয়া রাসূলিহি: এটা এজন্য, যাতে তোমরা আল্লাহ ও তাঁর রাসূলের প্রতি ঈমান আনো। তাবারী 'এটা' শব্দের ভেতরে পুরো ব্যবস্থাটাই পড়েন। যে পারে তার উপর দাস মুক্ত করার দায়, না পারলে তা হালকা হয়ে রোযায় নামে, রোযাও না পারলে খাওয়ানোয়। তিনি বলেন, আল্লাহ এমনটা করেছেন যাতে মানুষ তাঁর একত্ব আর মুহাম্মাদ ﷺ-এর রিসালাত মেনে নেয়, বিশ্বাস করে, সে অনুযায়ী আমল করে, আর মিথ্যা ও অসত্য কথা বলা ছেড়ে দেয়। বাগাভীর ব্যাখ্যা: যাতে রাসূল ﷺ আল্লাহর কাছ থেকে যা এনেছেন তা তোমরা সত্য বলে মানো।"
          },
          {
            "en": "As-Sa'di sharpens it: belief here comes by holding to this ruling and others and acting on them, for that is part of faith, and among the things by which faith grows and becomes complete. Ma'arif al-Qur'an: belief here means acting on the sacred laws and obeying Allah and His Messenger. The Muyassar adds leaving the ways of your jahiliyya, and Ibn Kathir keeps it brief: We legislated this for this.",
            "bn": "সা'দী কথাটা আরও ধারালো করেন। এখানে ঈমান আসে এই বিধান আর অন্যান্য বিধান আঁকড়ে ধরা ও সে অনুযায়ী আমল করার মধ্য দিয়ে। কারণ আল্লাহর বিধান মেনে চলা ও আমল করা ঈমানেরই অংশ, আর এসবের মাধ্যমেই ঈমান বাড়ে, পূর্ণ হয়। মাআরিফুল কুরআন বলে, এ আয়াতে ঈমান মানে শরীয়তের বিধান অনুযায়ী আমল করা, আল্লাহ ও তাঁর রাসূলের হুকুম মেনে চলা। মুয়াসসার যোগ করে, জাহিলিয়াতে তোমরা যে পথে চলতে তা ছেড়ে দেওয়া। আর ইবন কাসীর এক লাইনে সারেন: আমরা এটা বিধিবদ্ধ করেছি এই উদ্দেশ্যে।"
          },
          {
            "en": "Al-Qurtubi first glosses it as so that you affirm that Allah commanded it. He then reports that some scholars inferred that this expiation is itself called faith: paying it is obedience and keeping to His limit, so it is named iman. He records the objection that the phrase may mean so that you do not return to zihar, and the reply that both may be meant. That is a reading of this verse's wording; the wider debate over deeds and faith is left aside.",
            "bn": "কুরতুবী প্রথমে অর্থ করেন: যাতে তোমরা বিশ্বাস করো যে আল্লাহই এর আদেশ দিয়েছেন। তারপর জানান, কিছু আলেম এখান থেকে সিদ্ধান্ত টেনেছেন যে এই কাফফারাকেই ঈমান বলা হয়েছে। কারণ কাফফারা আদায় করা আনুগত্য, তাঁর সীমার ভেতরে থাকা, তাই তার নাম দেওয়া হয়েছে ঈমান। এর বিরুদ্ধে একটা আপত্তিও তিনি তুলে ধরেন: অর্থটা হয়তো এই যে, তোমরা যেন আবার জিহারে ফিরে না যাও। জবাবে বলা হয়, দুটোই একসঙ্গে উদ্দেশ্য হতে পারে। এটা এই আয়াতের শব্দ নিয়ে একটা ব্যাখ্যা। আমল ঈমানের অংশ কি না, সেই বড় বিতর্ক এখানে তোলা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where His Limits Run",
          "bn": "তাঁর সীমারেখা কোথায়"
        },
        "p": [
          {
            "en": "Wa tilka hududu Allah: and those are the limits of Allah. Ibn Kathir: His prohibitions, so do not violate them. At-Tabari: the limits He set and the duties He made clear, not to be overstepped. As-Sa'di: neither to be exceeded nor fallen short of. Al-Baghawi: the expiations described for zihar. Al-Qurtubi draws the line within the passage: the limit lies between disobeying Him and obeying Him; the disobedience is the zihar, and the obedience is the expiation.",
            "bn": "ওয়া তিলকা হুদূদুল্লাহ: আর এগুলো আল্লাহর সীমারেখা। ইবন কাসীরের ব্যাখ্যায়, এগুলো তাঁর নিষিদ্ধ বিষয়, তাই এগুলো লঙ্ঘন কোরো না। তাবারীর মতে, আল্লাহ যে সীমা টেনেছেন আর যে ফরজগুলো স্পষ্ট করেছেন, তা অতিক্রম করা চলবে না। সা'দী বলেন, এ সীমা ছাড়িয়েও যাওয়া যাবে না, আবার তার চেয়ে কমও করা যাবে না। বাগাভীর মতে, এখানে বোঝানো হয়েছে জিহারের কাফফারার যে বর্ণনা এল তা। কুরতুবী রেখাটা টানেন এই আয়াতগুলোর ভেতরেই: সীমা হলো তাঁর নাফরমানি আর আনুগত্যের মাঝখানে। নাফরমানি হলো জিহার, আর আনুগত্য হলো কাফফারা।"
          },
          {
            "en": "The commentators also note what the passage undid. Ibn Kathir says that in the jahiliyya zihar was a way of divorcing a wife, and Allah gave this community an expiation for the word instead of making it a divorce. Al-Qurtubi reports some scholars holding that the ruling abrogated the old view of zihar as divorce, a meaning narrated from Ibn 'Abbas, Abu Qilaba and others. Ma'arif al-Qur'an reads the limits as Islam setting aside pagan custom in marriage and divorce.",
            "bn": "এই আয়াতগুলো কোন প্রথা ভেঙে দিল, তাফসীরকারেরা সেটাও দেখান। ইবন কাসীর বলেন, জাহিলিয়াতে জিহার ছিল স্ত্রীকে তালাক দেওয়ার একটা উপায়। আল্লাহ এই উম্মতের জন্য কথাটাকে তালাক না বানিয়ে তার কাফফারার ব্যবস্থা দিয়েছেন। কুরতুবী জানান, কিছু আলেমের মতে জিহারের এই বিধান আগের সেই ধারণা রহিত করেছে, যেখানে জিহারকেই তালাক ধরা হতো। এ অর্থ ইবন আব্বাস (রাঃ), আবু কিলাবা ও অন্যদের থেকে বর্ণিত। মাআরিফুল কুরআনের পাঠে, এই সীমারেখার মাধ্যমে বিয়ে ও তালাকের ব্যাপারে ইসলাম জাহিলি যুগের রীতিনীতি সরিয়ে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning Aimed at Denial",
          "bn": "সতর্কবাণী অস্বীকারের প্রতি"
        },
        "p": [
          {
            "en": "Wa lil-kafirina 'adhabun alim: and for the disbelievers is a painful punishment. Al-Baghawi reports Ibn 'Abbas: for whoever denies it and calls it a lie. At-Tabari: those who deny that these limits and Allah's other obligations come from Him. Al-Qurtubi: whoever does not affirm Allah's rulings. Ibn Kathir: those who neither believed nor bound themselves to the rulings of this law; let them not think they will escape, for theirs is a painful punishment in this world and the Hereafter.",
            "bn": "ওয়া লিলকাফিরীনা আযাবুন আলীম: আর কাফিরদের জন্য আছে যন্ত্রণাদায়ক শাস্তি। বাগাভী ইবন আব্বাস (রাঃ)-এর কথা আনেন: যে এ বিধান অস্বীকার করে আর মিথ্যা বলে উড়িয়ে দেয়, তার জন্য। তাবারীর মতে, যারা অস্বীকার করে যে এই সীমারেখা আর আল্লাহর অন্যান্য ফরজ তাঁর কাছ থেকে এসেছে। কুরতুবীর মতে, যে আল্লাহর বিধানকে সত্য বলে মানে না। ইবন কাসীর বলেন, যারা ঈমান আনেনি আর এই শরীয়তের বিধানও মেনে নেয়নি, তারা যেন না ভাবে যে রেহাই পাবে। তাদের জন্য আছে যন্ত্রণাদায়ক শাস্তি, দুনিয়াতে এবং আখিরাতে।"
          },
          {
            "en": "So the warning falls on rejecting the ruling. The verse describes what the text describes and licenses nothing against any living person or community; it is no label for a believer who struggles to keep it, and the easier steps in this same verse exist for him. As-Sa'di draws a lesson from the whole passage: Allah's kindness to His servants, for He recorded an afflicted woman's complaint, removed her trial, and lifted it by a general ruling for all tried the same way. The cost falls on the word, never on her.",
            "bn": "তাহলে সতর্কবাণীটা পড়ছে বিধান প্রত্যাখ্যানের উপর। আয়াতটি কেবল সেটুকুই বর্ণনা করে যা এর শব্দে আছে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। বিধান পালনে হিমশিম খাওয়া কোনো মুমিনের গায়ে এটা লাগানোর মতো তকমাও নয়। তার জন্যই তো একই আয়াতে সহজতর ধাপগুলো রাখা হয়েছে। সা'দী পুরো অংশ থেকে একটা শিক্ষা বের করেন: বান্দাদের প্রতি আল্লাহর মমতা। তিনি এক বিপদগ্রস্ত নারীর ফরিয়াদ উল্লেখ করলেন, তার বিপদ দূর করলেন, আর একই বিপদে পড়া সবার জন্য একটা সাধারণ বিধান দিয়ে সেই কষ্ট তুলে নিলেন। দাম চাওয়া হয় ওই কথার জন্য, দোষ কখনো নারীটির ঘাড়ে চাপানো হয় না।"
          }
        ]
      }
    ]
  },
  "58:5": {
    "sections": [
      {
        "h": {
          "en": "After Those Who Keep the Limits",
          "bn": "সীমা মানার পর সীমার বিরোধিতা"
        },
        "p": [
          {
            "en": "The verse before this one closed the rules on zihar by calling them the limits of Allah (58:4). This verse turns to people who stand against Him. Al-Qurtubi explains the join in one sentence: having mentioned the believers who stop at His limits, Allah mentioned those who set themselves against Him and go against those limits. Ma'arif al-Qur'an reads the same order. The preceding verse stressed keeping to the divine limits and the sacred laws, it says, and the current one warns those who oppose or reject them.",
            "bn": "আগের আয়াত জিহারের বিধান শেষ করেছে একটি কথা বলে: এগুলো আল্লাহর সীমা (৫৮:৪)। এ আয়াত ফিরে তাকায় তাদের দিকে, যারা তাঁর বিরুদ্ধে দাঁড়ায়। দুইয়ের যোগসূত্র কুরতুবী এক বাক্যে বলে দেন। যে মুমিনরা আল্লাহর সীমায় এসে থামে, আগে তাদের কথা এসেছে। এবার এসেছে তাদের কথা, যারা তাঁর বিরোধী হয় আর সেই সীমা অমান্য করে। মাআরিফুল কুরআনও ক্রমটা এভাবেই পড়ে। আগের আয়াতে জোর ছিল আল্লাহর সীমা ও শরীয়তের বিধান মেনে চলার উপর। এ আয়াত সতর্ক করে তাদের, যারা সেসবের বিরোধিতা করে বা তা প্রত্যাখ্যান করে।"
          },
          {
            "en": "The verse has eighteen Arabic words and moves in four steps. It names the people by what they do: alladhina yuhadduna Allaha wa rasulahu, those who oppose Allah and His Messenger. It tells what became of them: kubitu, they were brought low, as those before them were. It says that clear signs had already been sent down. And it ends on a humiliating punishment for the disbelievers. The Day on which that punishment falls opens the next verse (58:6).",
            "bn": "আয়াতটিতে আরবি শব্দ আঠারোটি, আর কথা এগিয়েছে চারটি ধাপে। প্রথমে মানুষগুলোর পরিচয়, তাদের কাজ দিয়ে: আল্লাযীনা ইউহাদ্দূনাল্লাহা ওয়া রসূলাহু, যারা আল্লাহ ও তাঁর রসূলের বিরোধিতা করে। তারপর তাদের পরিণতি: কুবিতূ, তাদের লাঞ্ছিত করা হয়েছে, যেমন করা হয়েছিল আগের লোকদের। তারপর জানানো হলো, স্পষ্ট নিদর্শন আগেই নাযিল হয়েছে। শেষে আছে কাফিরদের জন্য অপমানজনক শাস্তির কথা। সে শাস্তি যেদিন নামবে, পরের আয়াত শুরু হয়েছে সেই দিনটি দিয়ে (৫৮:৬)।"
          }
        ]
      },
      {
        "h": {
          "en": "A Boundary of One's Own",
          "bn": "নিজের টানা আলাদা সীমানা"
        },
        "p": [
          {
            "en": "Much rests on the verb yuhadduna. At-Tabari explains it as going against Allah in His limits and His obligations, so that people set up limits other than His; that, he says, is muhadda against Allah and His Messenger. He then turns to Qatada, whose words he gives through a chain of his own: they show enmity to Allah and His Messenger. The first explanation describes what these people do with the law. The second describes how they stand towards its Giver.",
            "bn": "অনেক কিছু দাঁড়িয়ে আছে ইউহাদ্দূনা ক্রিয়াটির উপর। তাবারী এর অর্থ বলেন: আল্লাহর সীমা ও ফরজ বিধানের ক্ষেত্রে তাঁর বিরুদ্ধে যাওয়া, ফলে তাঁর সীমার জায়গায় অন্য সীমা বানিয়ে নেওয়া। তাঁর কথায়, আল্লাহ ও তাঁর রসূলের সঙ্গে মুহাদ্দা মানে এটাই। এরপর তিনি নিজের সনদে কাতাদার কথা আনেন: তারা আল্লাহ ও তাঁর রসূলের সঙ্গে শত্রুতা করে। প্রথম ব্যাখ্যা বলে, এই লোকেরা বিধানের সঙ্গে কী করে। দ্বিতীয়টি বলে, বিধান যিনি দিয়েছেন তাঁর প্রতি তাদের অবস্থান কী।"
          },
          {
            "en": "Al-Qurtubi holds the two together: enmity, and opposition in the limits. Then he reports az-Zajjaj, for whom muhadda is to be in a hadd, a boundary, that differs from your companion's. Beneath the word al-Qurtubi places a root sense of holding back. From it, he says, comes hadid, iron, and haddad as a name for the doorkeeper. Ibn Kathir draws a similar picture when the same words return in 58:20: such people are in one boundary and the law in another, they on one side and the guidance on another.",
            "bn": "কুরতুবী দুটি অর্থই একসঙ্গে ধরেন: শত্রুতা, আর সীমার ক্ষেত্রে বিরোধিতা। তারপর আনেন যাজ্জাজের কথা। তাঁর মতে মুহাদ্দা হলো এমন এক হদ বা সীমানায় থাকা, যা আপনার সঙ্গীর সীমানা থেকে আলাদা। শব্দটির মূলে কুরতুবী দেখেন আটকে রাখার অর্থ। তিনি বলেন, সেখান থেকেই এসেছে হাদীদ, মানে লোহা, আর দারোয়ানের এক নাম হাদ্দাদ। একই কথা যখন ৫৮:২০ আয়াতে ফিরে আসে, ইবন কাসীর কাছাকাছি একটা ছবি আঁকেন: তারা এক সীমানায়, শরীয়ত আরেক সীমানায়; তারা এক পাশে, হেদায়েত আরেক পাশে।"
          },
          {
            "en": "The other commentators fill in the stance. Al-Baghawi speaks of enmity, of breaking away, and of going against the command of Allah and His Messenger. Ibn Kathir speaks of those who broke with them and stubbornly resisted His law. As-Sa'di defines the word as opposing and disobeying them, especially in grave matters, and gives two examples: doing so through disbelief, and through enmity to the allies of Allah. His definition is broad, since disobedience is a broad word. Yet both of his examples are sides that a person has taken, not slips that a person regrets.",
            "bn": "অবস্থানটা কেমন, অন্য তাফসীরকারেরা তা খুলে বলেন। বাগাভীর কথায় আছে শত্রুতা, সম্পর্ক ছিন্ন করা, আর আল্লাহ ও তাঁর রসূলের আদেশ অমান্য করা। ইবন কাসীর বলেন তাদের কথা, যারা আল্লাহ ও রসূলের সঙ্গে সম্পর্ক ছিন্ন করেছে আর জেদ ধরে তাঁর শরীয়ত ঠেকিয়েছে। সা'দীর সংজ্ঞা: তাঁদের বিরোধিতা ও নাফরমানি, বিশেষ করে গুরুতর বিষয়ে। উদাহরণ দেন দুটি: কুফরির মাধ্যমে বিরোধিতা, আর আল্লাহর ওলীদের সঙ্গে শত্রুতা। সংজ্ঞাটা চওড়া, কারণ নাফরমানি শব্দটাই চওড়া। তবে তাঁর দুটি উদাহরণেই মানুষ জেনেবুঝে একটা পক্ষ নিয়েছে। পা পিছলে গিয়ে পরে অনুতপ্ত হওয়ার কথা সেখানে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Enmity That Lands on His Friends",
          "bn": "যে শত্রুতা তাঁর ওলীদের উপর পড়ে"
        },
        "p": [
          {
            "en": "How does anyone show enmity to Allah, whom no one can reach or harm? Al-Qurtubi passes on one answer, introduced only with qila, it is said: they oppose Allah means they oppose the allies of Allah, awliya' Allah. On this reading the hostility is aimed at people, and the verse names the One to whom those people belong. Al-Qurtubi supports it with a report about demeaning an ally of Allah. He names no collector for it there and gives no grading, so its wording is not repeated here.",
            "bn": "আল্লাহর কাছে কেউ পৌঁছাতে পারে না, তাঁর কোনো ক্ষতিও করতে পারে না। তাহলে তাঁর সঙ্গে শত্রুতা হয় কীভাবে? কুরতুবী একটি উত্তর জানান, শুধু 'কীলা' বা 'বলা হয়েছে' বলে: আল্লাহর বিরোধিতা করে মানে আল্লাহর ওলীদের বিরোধিতা করে। এ অর্থে শত্রুতাটা মানুষের দিকে ছোঁড়া, আর সেই মানুষেরা যাঁর, আয়াত তাঁরই নাম নিয়েছে। এর সমর্থনে কুরতুবী আল্লাহর ওলীকে অপমান করা নিয়ে একটি বর্ণনা আনেন। সেখানে তিনি কোনো সংকলকের নাম বলেননি, বর্ণনাটির মানও জানাননি। তাই এর কথাগুলো এখানে তোলা হলো না।"
          },
          {
            "en": "A narration on the same subject is in Sahih al-Bukhari (6502), from Abu Hurayra (RA): the Prophet ﷺ relates that Allah declares war on whoever shows hostility to an ally of His. The reflection on 10:62 gives its wording. None of the commentaries read here attaches al-Bukhari's narration to this verse, so it stands beside al-Qurtubi's note as a general one. The thought is reason enough to be careful with people whose standing before Allah we cannot see.",
            "bn": "একই বিষয়ে একটি বর্ণনা আছে সহীহ বুখারীতে (৬৫০২), আবু হুরায়রা (রাঃ)-এর সূত্রে। নবী ﷺ সেখানে জানান, আল্লাহর কোনো ওলীর সঙ্গে যে শত্রুতা করে, আল্লাহ তার বিরুদ্ধে যুদ্ধ ঘোষণা করেন। কথাগুলো পাওয়া যাবে ১০:৬২ আয়াতের আলোচনায়। এখানে পড়া কোনো তাফসীরই বুখারীর বর্ণনাটিকে এ আয়াতের সঙ্গে জোড়েনি। তাই কুরতুবীর কথার পাশে এটি থাকল একটি সাধারণ বর্ণনা হিসেবে। আল্লাহর কাছে কার মর্যাদা কতটুকু, আমরা দেখতে পাই না। মানুষের সঙ্গে আচরণে সাবধান থাকার জন্য এটুকুই যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Kubitu, From Rage to Ruin",
          "bn": "কুবিতূ: ক্ষোভ থেকে ধ্বংস পর্যন্ত"
        },
        "p": [
          {
            "en": "What befell them is told in one word, kubitu. The same root appears in 3:127, and the reflection on that verse gathers what was said of it there. Here at-Tabari explains it with a pair, ghizu wa ukhzu: they were filled with rage and disgraced. For Qatada, in his chain, it is disgrace alone: they were disgraced as those before them were disgraced. At-Tabari then adds a different sense from someone he describes only as learned in the speech of the Arabs: they were destroyed.",
            "bn": "তাদের কী হলো, তা বলা হয়েছে এক শব্দে: কুবিতূ। একই ধাতু এসেছে ৩:১২৭ আয়াতে, সেখানকার ব্যাখ্যাগুলো ওই আয়াতের আলোচনায় জড়ো করা আছে। এখানে তাবারী শব্দটি বোঝান জোড়া শব্দে, গীযূ ওয়া উখযূ: তারা ক্ষোভে জ্বলেছে আর লাঞ্ছিত হয়েছে। তাঁর সনদে কাতাদা শুধু লাঞ্ছনার কথাই বলেন: আগের লোকেরা যেমন লাঞ্ছিত হয়েছিল, এরাও তেমনি লাঞ্ছিত হয়েছে। এরপর তাবারী আরেকটি অর্থ জানান। যাঁর কথা, তাঁর নাম বলেন না, শুধু বলেন তিনি আরবদের ভাষা জানা একজন: তাদের ধ্বংস করা হয়েছে।"
          },
          {
            "en": "Al-Qurtubi's list is longer and carries names. Abu 'Ubayda and al-Akhfash: they were destroyed. Qatada: they were disgraced. Ibn Zayd: they were punished. As-Suddi: they were cursed. Al-Farra': they were filled with rage on the day of the Trench. He also passes on, without a name, that the word belongs to the dialect of Madhhij. Al-Baghawi folds three senses into a single line, humbled, disgraced and destroyed, and Ibn Kathir folds three as well: demeaned, cursed and disgraced.",
            "bn": "কুরতুবীর তালিকা আরও লম্বা, নামসহ। আবু উবাইদা ও আখফাশ: তাদের ধ্বংস করা হয়েছে। কাতাদা: তাদের লাঞ্ছিত করা হয়েছে। ইবন যায়দ: তাদের শাস্তি দেওয়া হয়েছে। সুদ্দী: তাদের লানত করা হয়েছে। ফাররা: খন্দকের দিন তারা ক্ষোভে জ্বলেছে। কারও নাম না নিয়ে তিনি এ-ও জানান যে শব্দটি মাযহিজের ভাষার। বাগাভী এক লাইনে তিনটি অর্থ রাখেন: তাদের হেয়, লাঞ্ছিত ও ধ্বংস করা হয়েছে। ইবন কাসীরও রাখেন তিনটি: তাদের অপমানিত, অভিশপ্ত ও লাঞ্ছিত করা হয়েছে।"
          },
          {
            "en": "The Muyassar adds a shade that the others leave out, khudhilu: they were abandoned, left without help, and demeaned. Laid together, the glosses look at one fall from several sides. Destroyed and punished speak of what is done to people. Disgraced and demeaned speak of the standing they lose. Rage speaks of what is left burning inside them. Al-Qurtubi ranks none of these above another.",
            "bn": "মুয়াসসার এমন একটি দিক যোগ করে, যা অন্যরা বলেননি। শব্দটি খুযিলূ: তাদের সাহায্যহীন অবস্থায় ছেড়ে দেওয়া হয়েছে, আর অপমানিত করা হয়েছে। অর্থগুলো পাশাপাশি রাখলে একটাই পতন কয়েক দিক থেকে দেখা যায়। ধ্বংস আর শাস্তি বলে, মানুষগুলোর সঙ্গে কী করা হলো। লাঞ্ছনা আর অপমান বলে, তারা কোন মর্যাদা হারাল। ক্ষোভ বলে, তাদের ভেতরে কী জ্বলতে থাকল। কুরতুবী এগুলোর কোনোটিকে অন্যটির উপরে রাখেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Past Tense That Looks Ahead",
          "bn": "অতীতের ক্রিয়ায় আগামীর খবর"
        },
        "p": [
          {
            "en": "The verse says they were brought low, as something already done. When? One answer points to a battle. At-Tabari reports from another scholar of the language, unnamed, that they were filled with rage and disgraced on the day of the Trench. Al-Qurtubi gives that reading under the name of al-Farra', and adds that it is also said to be the day of Badr. He does not decide between them. On either one, the humiliation belongs to a particular day that can be named.",
            "bn": "আয়াত বলছে তাদের লাঞ্ছিত করা হয়েছে, যেন কাজটা হয়েই গেছে। কবে? একটি উত্তর যুদ্ধের দিকে ইশারা করে। তাবারী ভাষাবিদদের আরেকজনের কথা জানান, নাম না বলে: খন্দকের দিন তারা ক্ষোভে জ্বলেছে আর লাঞ্ছিত হয়েছে। কুরতুবী এ মতটি দেন ফাররার নামে। সঙ্গে জানান, এমনও বলা হয়েছে যে দিনটি বদরের। তিনি কোনো একটিকে বেছে নেননি। যেটিই ধরা হোক, লাঞ্ছনাটা একটা নির্দিষ্ট দিনের, যার নাম বলা যায়।"
          },
          {
            "en": "The other answer looks forward. It is said, al-Qurtubi reports, that kubitu means they will be brought low, and that this is good news from Allah to the believers that they will be helped. The past tense is used, the explanation goes on, to bring the thing foretold near. Ma'arif al-Qur'an also speaks of what is coming: their designs shall be foiled, they shall be humiliated in this world, and punishment follows in the Hereafter. One reading makes the sentence a memory, the other a promise, and al-Qurtubi leaves both standing.",
            "bn": "আরেকটি উত্তর তাকায় সামনের দিকে। কুরতুবী জানান, বলা হয়েছে কুবিতূ মানে তাদের লাঞ্ছিত করা হবে। এটি মুমিনদের জন্য আল্লাহর পক্ষ থেকে সাহায্যের সুসংবাদ। তাহলে অতীতের ক্রিয়া কেন? এ ব্যাখ্যায়, যে ঘটনার খবর দেওয়া হচ্ছে, তাকে কাছে এনে দেখানোর জন্য। মাআরিফুল কুরআনও আগামীর কথা বলে: তাদের চক্রান্ত ব্যর্থ হবে, দুনিয়ায় তারা লাঞ্ছিত হবে, আর আখিরাতে আছে শাস্তি। একটি পাঠে বাক্যটি স্মৃতি, অন্য পাঠে ওয়াদা। কুরতুবী দুটোই রেখে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Walked It Earlier",
          "bn": "এ পথে আগে যারা হেঁটেছে"
        },
        "p": [
          {
            "en": "Kama kubita alladhina min qablihim: as those before them were brought low. At-Tabari takes these to be the earlier nations who opposed Allah and His Messenger, and the Muyassar says much the same. The unnamed scholar of the language whom at-Tabari quotes is narrower: the ones who fought the prophets before them. Ibn Kathir's phrase is man ashbahahum, those who resembled them among the people before. What links the two groups in all these readings is conduct. The verse names no nation, tribe or land for either of them.",
            "bn": "কামা কুবিতাল্লাযীনা মিন কাবলিহিম: যেমন লাঞ্ছিত করা হয়েছিল তাদের আগের লোকদের। তাবারীর মতে এরা আগের সেই সব জাতি, যারা আল্লাহ ও তাঁর রসূলের বিরোধিতা করেছিল। মুয়াসসারও প্রায় একই কথা বলে। তাবারী যে ভাষাবিদের নাম বলেননি, তাঁর কথা আরও নির্দিষ্ট: আগে যারা নবীদের সঙ্গে লড়াই করেছিল। ইবন কাসীরের শব্দ মান আশবাহাহুম, আগের লোকদের মধ্যে যারা এদের মতো ছিল। সব ব্যাখ্যাতেই দুই দলকে যা মেলায়, তা হলো আচরণ। কোনো দলের বেলাতেই আয়াত জাতি, গোত্র বা দেশের নাম নেয়নি।"
          },
          {
            "en": "Who, then, are the people of the first clause? Al-Qurtubi says the polytheists are meant, and records that it is also said the hypocrites are meant. As-Sa'di does not name a group at all. His interest is in the measure: they were humbled and demeaned as was done to those before them, jaza'an wifaqa, a recompense that fits. Read that way, the word kama, as, does more than recall old stories. It says that the same stance was met in the same way twice, so the outcome was no accident.",
            "bn": "তাহলে আয়াতের শুরুতে যাদের কথা, তারা কারা? কুরতুবী বলেন, উদ্দেশ্য মুশরিকরা। তিনি এ-ও জানান, কারও কারও কথায় উদ্দেশ্য মুনাফিকরা। সা'দী কোনো দলের নামই নেন না। তাঁর নজর প্রতিদানের মাপে: আগের লোকদের যেমন করা হয়েছিল, এদেরও তেমনি হেয় ও অপমানিত করা হয়েছে, জাযাআন উইফাকা, কাজের সঙ্গে মানানসই প্রতিদান। এভাবে পড়লে কামা বা 'যেমন' শব্দটি শুধু পুরোনো কাহিনি মনে করায় না। একই অবস্থানের জবাব দুবার একইভাবে এসেছে, তাই পরিণতিটা হঠাৎ ঘটে যাওয়া কিছু নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Evidence Came Before the Sentence",
          "bn": "শাস্তির আগে এসেছে প্রমাণ"
        },
        "p": [
          {
            "en": "Between the fall and the punishment stands a short clause: wa qad anzalna ayatin bayyinat, and We have sent down clear signs. Signs of what? At-Tabari's answer leads back to the limits: detailed indications and firm signs that point to the truths of Allah's limits. The Muyassar follows the same line, calling them verses clear in argument, which show that Allah's law and His limits are true. On this reading the limits of 58:4 were never bare commands. They came with their evidence, and whoever set up other limits had that evidence in front of him.",
            "bn": "লাঞ্ছনা আর শাস্তির মাঝখানে আছে ছোট একটি বাক্য: ওয়া কাদ আনযালনা আয়াতিম বায়্যিনাত, আমি তো স্পষ্ট নিদর্শন নাযিল করেছি। কীসের নিদর্শন? তাবারীর উত্তর ফিরিয়ে নেয় সীমার কথায়: বিস্তারিত প্রমাণ ও মজবুত আলামত, যা আল্লাহর সীমাগুলোর সত্যতা দেখিয়ে দেয়। মুয়াসসারও এ পথেই যায়: এমন আয়াত, যার যুক্তি স্পষ্ট, আর যা প্রমাণ করে আল্লাহর শরীয়ত ও সীমা সত্য। এ অর্থে ৫৮:৪ আয়াতের সীমাগুলো শুধু হুকুম ছিল না, সঙ্গে প্রমাণও ছিল। যে অন্য সীমা বানিয়েছে, সেই প্রমাণ তার সামনেই ছিল।"
          },
          {
            "en": "Al-Qurtubi ties the clause to the words just before it instead. The clear signs, he writes, concern those of the earlier people who opposed Allah and His Messenger, in what We did to them. For him the evidence is history: the record of what became of others who took this stand. So the one phrase is read in two directions. At-Tabari and the Muyassar find the proof in the law itself, and al-Qurtubi finds it in the fate of those who fought it.",
            "bn": "কুরতুবী বাক্যটিকে জোড়েন ঠিক আগের কথার সঙ্গে। তিনি লেখেন, স্পষ্ট নিদর্শনগুলো আগের সেই লোকদের বিষয়ে, যারা আল্লাহ ও তাঁর রসূলের বিরোধিতা করেছিল, আর আল্লাহ তাদের সঙ্গে যা করেছেন সে বিষয়ে। তাঁর কাছে প্রমাণ হলো ইতিহাস: এ অবস্থান নিয়ে অন্যদের কী হয়েছিল, তার বিবরণ। একই বাক্য তাই দুই দিকে পড়া হয়েছে। তাবারী ও মুয়াসসার প্রমাণ খুঁজে পান বিধানের ভেতরেই। কুরতুবী পান তাদের পরিণতিতে, যারা সেই বিধানের বিরুদ্ধে লড়েছে।"
          },
          {
            "en": "As-Sa'di draws out what the clause is doing in the argument. These people have no case against Allah, he says, because His conclusive proof stands over all creation; He has sent down signs and proofs that make the truths plain and the aims clear. Then he turns to the reader who responds: whoever follows them and acts on them is among the guided, the successful. The same signs that leave the opponent without an excuse are a road for anyone willing to walk it.",
            "bn": "যুক্তির ভেতরে বাক্যটির কাজ কী, সা'দী তা খুলে বলেন। আল্লাহর বিরুদ্ধে এদের কোনো অজুহাত নেই, কারণ সৃষ্টির উপর তাঁর চূড়ান্ত প্রমাণ কায়েম হয়ে গেছে। তিনি এমন নিদর্শন ও দলিল নাযিল করেছেন, যা সত্যকে খুলে দেয়, উদ্দেশ্যকে পরিষ্কার করে। তারপর তিনি ফেরেন সেই মানুষের দিকে, যে সাড়া দেয়: যে এগুলো মেনে চলে আর সে অনুযায়ী আমল করে, সে হেদায়েতপ্রাপ্ত ও সফলদের একজন। যে নিদর্শন বিরোধীর অজুহাত কেড়ে নেয়, সেটাই আবার চলতে রাজি মানুষের পথ।"
          }
        ]
      },
      {
        "h": {
          "en": "Refusing to Bow, Then Brought Down",
          "bn": "নত হতে অস্বীকার, তারপর অপমান"
        },
        "p": [
          {
            "en": "The verse closes: wa lil-kafirina 'adhabun muhin, and for the disbelievers is a humiliating punishment. At-Tabari says who is meant: those who deny the clear signs sent down to Muhammad ﷺ. He says when and where: on the Day of Resurrection, a punishment that abases in Hell. Why this quality and not another? Ibn Kathir answers that it is in return for their being too proud to follow Allah's law, to yield to Him and to be humble before Him. As-Sa'di matches the two as well: as they were too proud for Allah's signs, Allah humiliated and abased them.",
            "bn": "আয়াতের শেষ কথা: ওয়া লিলকাফিরীনা আযাবুম মুহীন, কাফিরদের জন্য আছে অপমানজনক শাস্তি। কারা, তাবারী তা বলেন: মুহাম্মদ ﷺ-এর উপর নাযিল হওয়া স্পষ্ট নিদর্শনগুলো যারা অস্বীকার করে। কখন আর কোথায়, তা-ও বলেন: কিয়ামতের দিন, জাহান্নামে, হেয় করে দেওয়া শাস্তি। কিন্তু শাস্তির এই গুণটিই কেন? ইবন কাসীরের উত্তর: তারা অহংকার করে আল্লাহর শরীয়ত মানেনি, তাঁর অনুগত হয়নি, তাঁর সামনে বিনয়ী হয়নি, এ তারই বদলা। সা'দীও দুটি জিনিস মেলান: তারা আল্লাহর নিদর্শনের সামনে অহংকার করেছে, আল্লাহ তাদের অপমানিত ও হেয় করেছেন।"
          },
          {
            "en": "The verse before ended on a punishment called alim, painful, and this one ends on muhin, humiliating. The commentaries read here do not remark on the change; it is simply there to be noticed. As this page reads it, the word suits the people described. They would not lower themselves before a limit, and lowering is what they meet, first in kubitu and then in muhin.",
            "bn": "আগের আয়াত শেষ হয়েছিল আলীম বা যন্ত্রণাদায়ক শাস্তির কথায়। এ আয়াত শেষ হলো মুহীন বা অপমানজনক শাস্তিতে। এখানে পড়া তাফসীরগুলো এ বদল নিয়ে কিছু বলেনি, তবে তা চোখে পড়ে। আমাদের পাঠে শব্দটি এই মানুষগুলোর সঙ্গে মিলে যায়। একটা সীমার সামনে তারা নিচু হতে চায়নি, আর তাদের জুটেছে নিচু হওয়াই, প্রথমে কুবিতূ শব্দে, পরে মুহীন শব্দে।"
          }
        ]
      },
      {
        "h": {
          "en": "My Own Side of the Line",
          "bn": "সীমারেখার কোন পাশে আমি"
        },
        "p": [
          {
            "en": "The verse speaks of those who oppose Allah and His Messenger. It describes what the text describes, and it licenses nothing against any living person or community. This page draws from it no judgement on anyone's faith. Even the commentators differ over whom the words first meant, polytheists or hypocrites, and over which day they had in view. None of the commentaries read here gives an occasion for its revelation. A reader who supplies a name from his own time is adding something that the verse did not say.",
            "bn": "আয়াতটি তাদের কথা বলে, যারা আল্লাহ ও তাঁর রসূলের বিরোধিতা করে। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে সে কোনো কিছুর অনুমতি দেয় না। কারও ঈমান নিয়ে কোনো রায়ও এ লেখা এখান থেকে টানে না। কথাগুলো প্রথমে কাদের নিয়ে, মুশরিক না মুনাফিক, তাফসীরকারেরাই সেখানে একমত নন। কোন দিনের কথা, তা নিয়েও ভিন্ন মত আছে। এখানে পড়া কোনো তাফসীর নাযিলের উপলক্ষও জানায়নি। যে পাঠক নিজের সময়ের কারও নাম এখানে বসান, তিনি এমন কিছু যোগ করেন যা আয়াত বলেনি।"
          },
          {
            "en": "What remains is the line itself, and where I stand by it. In al-Qurtubi's sentence the believers are known by one thing: they stop at His limits. That can be tested in an ordinary week, over a debt, a promise, a word said in anger at home. A private exception is not the stance this verse condemns. It is still a good place to stop and turn round, while the signs are clear and the turning costs only a little pride.",
            "bn": "বাকি থাকে সীমারেখাটা, আর তার কোন পাশে আমি দাঁড়িয়ে। কুরতুবীর বাক্যে মুমিনদের পরিচয় একটাই: তারা আল্লাহর সীমায় এসে থামে। সাধারণ একটা সপ্তাহেই এর পরীক্ষা হয়ে যায়: একটা ঋণে, একটা ওয়াদায়, ঘরের ভেতরে রাগের মাথায় বলা একটা কথায়। নিজের জন্য গোপনে একটু ছাড় রাখা আর এ আয়াতে নিন্দিত অবস্থান এক জিনিস নয়। তবু থেমে ঘুরে দাঁড়ানোর জন্য জায়গাটা ভালো। নিদর্শন স্পষ্ট, আর ফিরতে খরচ শুধু একটুখানি অহংকার।"
          }
        ]
      }
    ]
  },
  "58:6": {
    "sections": [
      {
        "h": {
          "en": "A Day Tied to a Warning",
          "bn": "সতর্কবাণীর সঙ্গে বাঁধা দিন"
        },
        "p": [
          {
            "en": "The verse opens on a single word of time, yawma, on the Day, and that word leans on the verse before it. Verse 58:5 says that those who oppose Allah and His Messenger are abased as those before them were abased, that clear verses have been sent down, and that for the disbelievers is a humiliating punishment. Ibn Kathir, in the abridged English, reads the abasement as being humiliated, cursed and disgraced, just as happened to their like before them.",
            "bn": "আয়াতটি শুরু হয়েছে সময়ের একটি শব্দ দিয়ে: ইয়াওমা, সেদিন। আর শব্দটি ভর দিয়ে আছে আগের আয়াতের উপর। ৫৮:৫ আয়াত বলে, যারা আল্লাহ ও তাঁর রসূলের বিরোধিতা করে তারা লাঞ্ছিত হবে, যেমন লাঞ্ছিত হয়েছিল তাদের পূর্ববর্তীরা। সুস্পষ্ট আয়াত নাযিল হয়ে গেছে, আর কাফিরদের জন্য আছে অপমানজনক শাস্তি। সংক্ষিপ্ত ইংরেজি সংস্করণে ইবন কাসীর লাঞ্ছনার ব্যাখ্যা দেন এভাবে: তারা অপমানিত, অভিশপ্ত ও হেয় হবে, ঠিক যেমন হয়েছিল তাদের আগের সমগোত্রীয়রা।"
          },
          {
            "en": "On the clear verses he adds that none contradicts or opposes them except a disbeliever, rebellious and sinful. The humiliating punishment, he says, is just recompense for their arrogant refusal to follow, obey and submit to the religion of Allah. That is the setting 58:6 steps into. It does not open a new subject. It takes the last clause of 58:5, the punishment, and sets it on a Day with a shape: a raising, a telling, a count and a witness.",
            "bn": "সুস্পষ্ট আয়াত সম্পর্কে তিনি যোগ করেন, কাফির, অবাধ্য আর পাপাচারী ছাড়া কেউ এগুলোর বিরোধিতা করে না। আর অপমানজনক শাস্তি, তাঁর কথায়, ন্যায্য প্রতিফল। কারণ তারা অহংকারে আল্লাহর দ্বীন মানতে, তাঁর আনুগত্য করতে আর তাঁর কাছে নত হতে অস্বীকার করেছিল। ৫৮:৬ আয়াত এই প্রেক্ষাপটেই পা রাখে। নতুন কোনো বিষয় শুরু করে না। ৫৮:৫-এর শেষ অংশ, শাস্তির কথাটি, তুলে নিয়ে বসিয়ে দেয় এমন এক দিনে, যার চেহারা স্পষ্ট: ওঠানো, জানানো, হিসাব আর সাক্ষী।"
          },
          {
            "en": "How the word is tied is where the commentators speak. At-Tabari reads it straight on: for the disbelievers is a humiliating punishment on the Day Allah raises them all. Al-Qurtubi gives that reading and a second, that yawma is governed by an implied verb, remember, so as to magnify the Day. The Muyassar takes the second road and opens: and remember, O Messenger, the Day of Resurrection. On the first reading the Day is when the humiliation of 58:5 falls; on the second it stands as a Day to hold in mind. Al-Qurtubi gives both without choosing.",
            "bn": "শব্দটি কীসের সঙ্গে জোড়া, সেখানেই তাফসীরকারদের কথা। তাবারী সোজা পড়েন: কাফিরদের জন্য অপমানজনক শাস্তি সেদিন, যেদিন আল্লাহ তাদের সবাইকে উঠাবেন। কুরতুবী এই পাঠটি দেন, সঙ্গে আরেকটিও: ইয়াওমা-র আগে একটি ক্রিয়া উহ্য আছে, 'স্মরণ করো', যাতে দিনটির মহিমা বড় হয়ে ধরা পড়ে। মুয়াসসার দ্বিতীয় পথটিই নেয়, শুরু করে এভাবে: হে রসূল, কিয়ামতের দিনটির কথা স্মরণ করুন। প্রথম পাঠে এ দিন হলো ৫৮:৫-এর লাঞ্ছনা নেমে আসার সময়। দ্বিতীয় পাঠে এ এমন দিন, যা মনে গেঁথে রাখতে হয়। কুরতুবী দুটোই দেন, কোনোটিকে বেছে নেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Generation on One Plain",
          "bn": "সব প্রজন্ম এক প্রান্তরে"
        },
        "p": [
          {
            "en": "Yab'athuhumu Allahu jami'an: Allah raises them all. Ibn Kathir says this is the Day of Resurrection, when Allah gathers the first and the last in one plain, sa'id wahid. The Muyassar draws the same picture in two steps: Allah gives life to all the dead, then gathers the first and the last in one plain. The word jami'an leaves no one out, and on this reading no generation is raised apart from another. The people of the earliest age and of the latest stand on the same ground.",
            "bn": "ইয়াব'আসুহুমুল্লাহু জামী'আন: আল্লাহ তাদের সবাইকে উঠাবেন। ইবন কাসীর বলেন, এ হলো কিয়ামতের দিন, যেদিন আল্লাহ আগের ও পরের সবাইকে এক প্রান্তরে জমা করবেন, সা'ঈদিন ওয়াহিদ। মুয়াসসার একই ছবি আঁকে দুই ধাপে: আল্লাহ সব মৃতকে জীবিত করবেন, তারপর আগের ও পরের মানুষদের একই প্রান্তরে একত্র করবেন। জামী'আন শব্দটি কাউকে বাদ রাখে না। এ পাঠে কোনো প্রজন্মকে অন্য প্রজন্ম থেকে আলাদা করে ওঠানো হবে না। সবচেয়ে আগের যুগের মানুষ আর সবচেয়ে পরের যুগের মানুষ দাঁড়াবে একই মাটিতে।"
          },
          {
            "en": "Al-Qurtubi looks at the same word from another side: men and women, he says, raised from their graves in one state. At-Tabari names the two ends of the journey, from their graves to the standing-place of the Resurrection, mawqif al-qiyamah. As-Sa'di adds pace: they rise from their graves swiftly, and He requites them for their deeds. Each commentator draws one stroke, and together they make a picture: graves opening, every kind of person rising at once, and all of them moving to a single place to be addressed.",
            "bn": "কুরতুবী একই শব্দকে দেখেন অন্য দিক থেকে: নারী-পুরুষ সবাই কবর থেকে উঠবে একই অবস্থায়। তাবারী যাত্রার দুই প্রান্তের নাম দেন: কবর থেকে কিয়ামতের অবস্থানস্থল পর্যন্ত, মাওকিফুল কিয়ামাহ। সা'দী যোগ করেন গতি: তারা কবর থেকে দ্রুত উঠে দাঁড়াবে, আর তিনি তাদের আমলের প্রতিদান দেবেন। প্রত্যেক মুফাসসির একটি করে রেখা টানেন, সব মিলিয়ে একটা ছবি দাঁড়ায়। কবর খুলে যাচ্ছে, সব ধরনের মানুষ একসঙ্গে উঠছে, আর সবাই চলেছে একটিমাত্র জায়গার দিকে, যেখানে তাদের সামনে কথা তোলা হবে।"
          },
          {
            "en": "Whom does them refer to? The nearest people in the text are those of 58:5 who oppose Allah and His Messenger, and at-Tabari keeps the verse tied to them, since he joins it to their punishment. Ibn Kathir and the Muyassar describe the scene in wider terms, the first and the last gathered together. The two do not pull against each other. The opposers are raised within a gathering of everyone, and not one of them is missing from it.",
            "bn": "'তাদের' বলতে কারা? লেখার সবচেয়ে কাছের লোক ৫৮:৫-এর তারা, যারা আল্লাহ ও তাঁর রসূলের বিরোধিতা করে। তাবারী আয়াতটিকে তাদের সঙ্গেই বেঁধে রাখেন, কারণ তিনি একে তাদের শাস্তির সঙ্গে জুড়ে পড়েন। ইবন কাসীর ও মুয়াসসার দৃশ্যটি বর্ণনা করেন আরও বড় পরিসরে: আগের ও পরের সবাই একসঙ্গে জমা। দুই কথা একে অন্যকে কাটে না। বিরোধীরা উঠবে সবার সমাবেশের ভেতরেই, আর তাদের একজনও সেখান থেকে বাদ পড়বে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Informed of Good and Evil",
          "bn": "ভালো-মন্দ সবই জানানো হবে"
        },
        "p": [
          {
            "en": "Fa-yunabbi'uhum bima 'amilu: and He informs them of what they did. In the verse the raising comes first and the telling follows it. Ibn Kathir glosses the verb as He tells them what they did, of good and of evil, and the abridged English adds that He will tell them in detail. The Muyassar keeps the same pairing, good and evil. Al-Qurtubi fixes when the deeds were done, what they did in the world, so that what is told on that Day is a life lived here.",
            "bn": "ফাইউনাব্বিউহুম বিমা 'আমিলূ: অতঃপর তিনি তাদের জানাবেন তারা যা করেছে। আয়াতে আগে আসে ওঠানো, তারপর জানানো। ইবন কাসীর ক্রিয়াটির ব্যাখ্যা দেন এভাবে: তারা যা করেছে, ভালো হোক বা মন্দ, তিনি তা তাদের জানাবেন। সংক্ষিপ্ত ইংরেজি সংস্করণ যোগ করে, তিনি জানাবেন খুঁটিনাটিসহ। মুয়াসসারেও একই জোড়া: ভালো ও মন্দ। কুরতুবী কাজগুলোর সময় বেঁধে দেন: দুনিয়াতে তারা যা করেছে। ফলে সেদিন যা শোনানো হবে, তা এখানেই কাটানো একটা জীবন।"
          },
          {
            "en": "As-Sa'di places the telling inside a larger act: He requites them for their deeds and informs them of what they did, good and evil, because He knew it. Being informed here is not hearing news. A person told of his own deeds learns nothing new about the deeds; what is new is that the one who did them and forgot is hearing them again. The same verb returns at the close of 58:7, which has its own article. Here it stands at the centre of the Day the verse describes.",
            "bn": "সা'দী জানানোকে রাখেন আরও বড় এক কাজের ভেতরে: তিনি তাদের আমলের প্রতিদান দেবেন, আর ভালো-মন্দ যা করেছে তা জানাবেন, কারণ তিনি তা জানতেন। এখানে জানানো মানে নতুন খবর শোনানো নয়। নিজের আমলের কথা যে শোনে, আমল সম্পর্কে নতুন কিছু সে জানে না। নতুন শুধু এটুকু যে, করে ভুলে যাওয়া মানুষটি সেগুলো আবার শুনছে। একই ক্রিয়া ফিরে আসে ৫৮:৭ আয়াতের শেষে, যার আলাদা আলোচনা আছে। এখানে তা দাঁড়িয়ে আছে আয়াতে বর্ণিত দিনটির কেন্দ্রে।"
          }
        ]
      },
      {
        "h": {
          "en": "Counted While They Forgot",
          "bn": "তারা ভুলেছে, তিনি গুনে রেখেছেন"
        },
        "p": [
          {
            "en": "Ahsahu Allahu wa nasuh: Allah counted it, and they forgot it. At-Tabari unfolds the first verb: Allah counted what they did and reckoned it against them, fixed it and kept it, while those who did it forgot it. His word for the counting is 'adda, and the phrase 'alayhim, against them, shows which way the count faces. Nothing in it is lost, and nothing in it is left to the memory of the people who did it.",
            "bn": "আহসাহুল্লাহু ওয়া নাসূহ: আল্লাহ তা গুনে রেখেছেন, আর তারা তা ভুলে গেছে। তাবারী প্রথম ক্রিয়াটি খুলে বলেন: তারা যা করেছে আল্লাহ তা গুনেছেন এবং তাদের বিপক্ষে হিসাবে তুলেছেন, স্থির করে রেখেছেন, সংরক্ষণ করেছেন। আর যারা কাজগুলো করেছে, তারা নিজেরাই ভুলে গেছে। গোনার জন্য তাঁর শব্দ 'আদ্দা। আর 'আলাইহিম, তাদের বিপক্ষে, কথাটি বলে দেয় হিসাবটা কোন দিকে মুখ করে আছে। এর কিছুই হারায় না, কর্তাদের স্মৃতির উপর কিছুই ছেড়ে দেওয়া হয় না।"
          },
          {
            "en": "Ibn Kathir uses two verbs of his own, dabatahu wa hafizahu 'alayhim: Allah held it fast and kept it against them, while they had forgotten what they used to be upon. The abridged English renders this as Allah recorded and kept all these actions, even though they have forgotten what they did. Al-Baghawi says only that Allah kept their deeds. On the core the sources agree: the record is held by Allah, and the doers' forgetting does not reach it.",
            "bn": "ইবন কাসীর নিজের দুটি ক্রিয়া ব্যবহার করেন, দাবাতাহু ওয়া হাফিযাহু 'আলাইহিম: আল্লাহ তা শক্ত করে ধরে রেখেছেন এবং তাদের বিপক্ষে সংরক্ষণ করেছেন, অথচ তারা যে অবস্থায় ছিল তা ভুলে গেছে। সংক্ষিপ্ত ইংরেজি সংস্করণে আছে: আল্লাহ এ সব কাজ লিখে রেখেছেন ও সংরক্ষণ করেছেন, যদিও তারা যা করেছে তা ভুলে গেছে। বাগাভী শুধু বলেন, আল্লাহ তাদের আমল সংরক্ষণ করেছেন। মূল কথায় সবাই এক: হিসাবটা আল্লাহর কাছে রক্ষিত, আর কর্তাদের ভুলে যাওয়া সেখানে পৌঁছায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Count Is Written",
          "bn": "হিসাব লেখা আছে যেখানে"
        },
        "p": [
          {
            "en": "Three commentators say where the count is held. The Muyassar names two places: Allah wrote it in the Preserved Tablet, al-lawh al-mahfuz, and kept it against them in the records of their deeds. As-Sa'di names the same Tablet and adds the scribes: Allah knew it, wrote it in the Preserved Tablet, and commanded the noble guardian angels to write it. Al-Qurtubi speaks only of the records: Allah counted it against them in the pages of their deeds.",
            "bn": "হিসাবটা কোথায় রাখা আছে, তিনজন মুফাসসির তা বলেন। মুয়াসসার দুটি জায়গার নাম দেয়: আল্লাহ তা লিখে রেখেছেন লাওহে মাহফূযে, সংরক্ষিত ফলকে, আর তাদের বিপক্ষে রেখে দিয়েছেন তাদের আমলনামায়। সা'দীও একই লাওহের কথা বলেন, সঙ্গে যোগ করেন লেখকদের: আল্লাহ তা জানতেন, লাওহে মাহফূযে লিখে রেখেছেন, আর সম্মানিত রক্ষী ফেরেশতাদের তা লিখে রাখার আদেশ দিয়েছেন। কুরতুবী বলেন শুধু আমলনামার কথা: আল্লাহ তা তাদের বিপক্ষে গুনে রেখেছেন তাদের আমলের পাতায়।"
          },
          {
            "en": "Al-Qurtubi then adds the clause that gives the verse its edge. They forgot it, he writes, until He reminded them of it in their records, so that it would be more conclusive as proof against them, li-yakuna ablagha fi al-hujjah. The reminder serves the case, not Allah's memory. It is given to the forgetter, so that when the deed is named he cannot say it was never his, and so that nothing is left of his denial once his own page has spoken.",
            "bn": "এরপর কুরতুবী একটি বাক্য যোগ করেন, যা আয়াতটিকে ধার দেয়। তারা তা ভুলে গিয়েছিল, তিনি লেখেন, শেষে আল্লাহ তাদের আমলনামায় তা মনে করিয়ে দিলেন, যাতে তাদের বিপক্ষে প্রমাণ হয় আরও অকাট্য, লিয়াকূনা আবলাগা ফিল হুজ্জাহ। এ স্মরণ করানো আল্লাহর স্মৃতির জন্য নয়, প্রমাণ পূর্ণ করার জন্য। তা দেওয়া হয় ভুলে যাওয়া মানুষটিকে, যাতে আমলের নাম উঠলে সে বলতে না পারে, এ কাজ তার ছিল না। নিজের পাতাই যখন কথা বলে, অস্বীকারের আর কিছু বাকি থাকে না।"
          },
          {
            "en": "Laid side by side, these are layers of one account, not rival views. In as-Sa'di's order Allah's knowledge comes first, then the writing in the Tablet, then the guardian angels' writing; al-Qurtubi's record of deeds is what the forgetter is shown. None of the commentators sets one layer against another, and the verse itself needs only its two verbs, ahsa and nasu, to hold all of them.",
            "bn": "পাশাপাশি রাখলে এগুলো একই হিসাবের কয়েকটি স্তর, পরস্পরবিরোধী মত নয়। সা'দীর ক্রমে প্রথমে আল্লাহর জ্ঞান, তারপর লাওহে লেখা, তারপর রক্ষী ফেরেশতাদের লেখা। আর কুরতুবীর আমলনামা হলো সেই জিনিস, যা ভুলে যাওয়া মানুষটিকে দেখানো হয়। কোনো মুফাসসির এক স্তরকে অন্য স্তরের বিপক্ষে দাঁড় করান না। আর আয়াতের নিজের দরকার শুধু দুটি ক্রিয়া, আহসা আর নাসূ, সব স্তরকে ধরে রাখার জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Too Small to Remember",
          "bn": "মনে রাখার মতো বড় নয়"
        },
        "p": [
          {
            "en": "Why would anyone forget his own deeds? Ma'arif al-Qur'an gives a reason. A person forgets his transgressions because he treats them as trivial and insignificant, and so he is unable to remember and recall them. Yet they are all recorded and kept safely with Allah, even though the people who did them have forgotten them, and on the Day of Resurrection Allah will call them to give an account of them and will chastise them.",
            "bn": "মানুষ নিজের কাজ ভুলে যায় কেন? মাআরিফুল কুরআন একটা কারণ দেয়। মানুষ তার নাফরমানিগুলো ভুলে যায়, কারণ সেগুলোকে সে তুচ্ছ আর গুরুত্বহীন মনে করে। তাই সেগুলো তার মনেও পড়ে না, স্মরণেও আসে না। অথচ সবকিছু আল্লাহর কাছে লেখা আছে, নিরাপদে রাখা আছে, যদিও যারা করেছে তারা ভুলে গেছে। কিয়ামতের দিন আল্লাহ তাদের কাছে সেগুলোর হিসাব চাইবেন এবং শাস্তি দেবেন।"
          },
          {
            "en": "That reason turns the verse toward the reader. Much forgetting is not chosen at all; but the forgetting Ma'arif describes begins with a choice, the decision that a thing was too small to matter. The deed is then filed nowhere, and in time it is gone from the mind. The verse sets the two sides next to each other with a single and: Allah counted it, and they forgot it. What has grown light in the doer's memory is no lighter in the count.",
            "bn": "এই কারণটা আয়াতকে পাঠকের দিকে ঘুরিয়ে দেয়। অনেক ভুলে যাওয়া মানুষ বেছে নেয় না। কিন্তু মাআরিফ যে ভুলে যাওয়ার কথা বলে, তার শুরু একটা সিদ্ধান্তে: এ তো সামান্য ব্যাপার। তারপর কাজটা মনের কোনো খাতায় ওঠে না, আর একসময় মন থেকে মুছে যায়। আয়াত দুই দিককে পাশাপাশি রাখে একটিমাত্র 'ওয়া' দিয়ে: আল্লাহ গুনে রেখেছেন, আর তারা ভুলে গেছে। কর্তার স্মৃতিতে যা হালকা হয়ে গেছে, হিসাবে তা একটুও হালকা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Absent, Nothing Forgotten",
          "bn": "কিছুই অনুপস্থিত নয়, বিস্মৃত নয়"
        },
        "p": [
          {
            "en": "Wa-Allahu 'ala kulli shay'in shahid: and Allah is witness over all things. Ibn Kathir explains: nothing is absent from Him, nothing is hidden from Him, and He forgets nothing. The last of those three answers the verse's own contrast. They forgot; He does not. Al-Qurtubi calls Him muttali' wa nazir, aware and looking on, from whom nothing is hidden. The Muyassar keeps the same line: nothing is hidden from Him.",
            "bn": "ওয়াল্লাহু 'আলা কুল্লি শাইয়িন শাহীদ: আর আল্লাহ সবকিছুর সাক্ষী। ইবন কাসীরের ব্যাখ্যা: কোনো কিছুই তাঁর কাছ থেকে অনুপস্থিত থাকে না, কিছুই গোপন থাকে না, আর তিনি কিছুই ভোলেন না। এই তিনটি কথার শেষটি আয়াতের নিজের বৈপরীত্যের জবাব। তারা ভুলে গেছে, তিনি ভোলেন না। কুরতুবী তাঁকে বলেন মুত্তালি' ওয়া নাযির, সব বিষয়ে অবগত, সবকিছুর দিকে দৃষ্টিমান, যাঁর কাছে কিছুই গোপন নয়। মুয়াসসারও একই সুরে বলে, তাঁর কাছে কিছুই লুকানো নয়।"
          },
          {
            "en": "At-Tabari widens what the witness covers: over everything they did, and over everything else in the affairs of His creation, He is shahid, meaning a witness who knows it and encompasses it, so that nothing of it escapes Him. As-Sa'di spells out the range: the outward and the inward, the hidden and the concealed. Then he notes why the next verse follows as it does. For this reason, he says, Allah went on to tell of the breadth of His knowledge and His encompassing of what is in the heavens and the earth, fine and great.",
            "bn": "তাবারী সাক্ষ্যের পরিধি বাড়িয়ে দেন: তারা যা করেছে তার সবকিছুর উপর, আর তাঁর সৃষ্টির অন্য সব বিষয়ের উপরও তিনি শাহীদ। অর্থাৎ এমন সাক্ষী, যিনি তা জানেন ও ঘিরে রাখেন, ফলে এর কিছুই তাঁর কাছ থেকে সরে যায় না। সা'দী পরিধিটা খুলে বলেন: প্রকাশ্য ও গোপন, লুকানো ও আড়ালের সবকিছু। তারপর তিনি দেখান, পরের আয়াত কেন এভাবে আসে। এ কারণেই, তিনি বলেন, আল্লাহ এরপর জানিয়েছেন তাঁর জ্ঞান কত প্রশস্ত, আর আসমান-যমীনের ছোট-বড় সবকিছু তিনি কীভাবে ঘিরে রেখেছেন।"
          },
          {
            "en": "That is the hinge into 58:7, which opens on Allah's knowledge of every private conversation and has its own article. The present verse stays with the last scene of the record: a people raised, a deed named, and a witness from whom it was never hidden. It gives the reason the telling cannot be disputed, and leaves the detail of every gathering and whisper to the verse after it.",
            "bn": "এখান থেকেই দরজা খোলে ৫৮:৭ আয়াতের দিকে, যা শুরু হয় প্রতিটি গোপন আলাপ সম্পর্কে আল্লাহর জ্ঞানের কথা দিয়ে, আর যার আলাদা আলোচনা আছে। এই আয়াত থাকে হিসাবের শেষ দৃশ্যে: মানুষদের উঠানো হয়েছে, আমলের নাম বলা হচ্ছে, আর সাক্ষী এমন একজন, যাঁর কাছ থেকে কাজটি কখনো গোপন ছিল না। জানানোকে কেন অস্বীকার করা যায় না, আয়াতটি তার কারণ দেয়। আর প্রতিটি বৈঠক ও কানাকানির খুঁটিনাটি ছেড়ে রাখে পরের আয়াতের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Pointed Inward, Never Outward",
          "bn": "আঙুল নিজের দিকে, অন্যের দিকে নয়"
        },
        "p": [
          {
            "en": "None of the tafsir texts fetched for this verse attaches a hadith to it, and none gives an occasion of revelation for it, so none is offered here. The verse is spoken of those who oppose Allah and His Messenger, the people 58:5 names. It describes what the text describes, and it licenses nothing against any living person or community. No reader is handed the right to point at a neighbour and say that this is the person whose deeds were counted.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর সংগ্রহ করা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, নাযিলের কোনো উপলক্ষও উল্লেখ করেনি। তাই এখানেও তা দেওয়া হলো না। আয়াতটি বলা হয়েছে তাদের সম্পর্কে, যারা আল্লাহ ও তাঁর রসূলের বিরোধিতা করে, ৫৮:৫ যাদের কথা বলে। আয়াত যা বর্ণনা করে শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে সে কোনো কিছুর অনুমতি দেয় না। কোনো পাঠক প্রতিবেশীর দিকে আঙুল তুলে বলার অধিকার পায় না যে, এর আমলই গুনে রাখা হয়েছে।"
          },
          {
            "en": "What the verse hands every reader is simple. The count is already running, and memory is a poor keeper of it. Ma'arif locates the forgetting in treating deeds as trivial. The reverse of that habit is open to anyone today: to give the small deed its due attention now, to own it, and to set right what can still be set right, while it is still a matter of this world and not yet of that Day.",
            "bn": "প্রত্যেক পাঠকের হাতে আয়াতটি যা তুলে দেয়, তা সহজ কথা। হিসাব চলছেই, আর স্মৃতি সেই হিসাবের দুর্বল রক্ষক। মাআরিফ ভুলে যাওয়ার উৎস খুঁজে পায় আমলকে তুচ্ছ ভাবার মধ্যে। এর উল্টো অভ্যাসটা আজই যে কারও জন্য খোলা: ছোট আমলকেও এখনই তার প্রাপ্য মনোযোগ দেওয়া, নিজের বলে স্বীকার করা, আর যা এখনো শোধরানো যায় তা শুধরে নেওয়া। যতক্ষণ ব্যাপারটা এই দুনিয়ার, সেই দিনের নয়।"
          }
        ]
      }
    ]
  },
  "58:7": {
    "sections": [
      {
        "h": {
          "en": "The Eye of the Heart",
          "bn": "দেখা যখন অন্তরের চোখে"
        },
        "p": [
          {
            "en": "A-lam tara anna Allaha ya'lamu ma fi as-samawati wa ma fi al-ard: have you not seen that Allah knows what is in the heavens and what is on the earth? At-Tabari takes the question as addressed to the Prophet ﷺ and glosses the seeing as looking with the eye of the heart, so that he sees that nothing in the heavens or the earth, small or great, is hidden from Allah. The Muyassar renders the opening as have you not known. Al-Qurtubi adds that no secret and no open matter is hidden from Him.",
            "bn": "আলাম তারা আন্নাল্লাহা ইয়া'লামু মা ফিস-সামাওয়াতি ওয়া মা ফিল-আরদ: তুমি কি দেখোনি, আসমানে যা আছে আর যমীনে যা আছে, আল্লাহ সব জানেন? তাবারীর মতে প্রশ্নটি নবী ﷺ-এর প্রতি। আর এখানে দেখা মানে অন্তরের চোখে দেখা, যাতে তিনি দেখতে পান, আসমান-যমীনের ছোট-বড় কোনো কিছুই আল্লাহর কাছে লুকানো নয়। মুয়াসসার শুরুটার অর্থ করে এভাবে: তুমি কি জানো না? কুরতুবী যোগ করেন, গোপন বা প্রকাশ্য কোনো বিষয়ই তাঁর কাছে অজানা থাকে না।"
          },
          {
            "en": "At-Tabari then draws out the argument the question carries: how could the deeds of these disbelievers, and their disobedience to their Lord, be hidden from One who has this attribute? The verse comes straight after 58:6, where Allah raises them all and informs them of what they did. Ibn Kathir, in the abridged English, explains that verse as Allah recording and keeping every deed although they themselves forgot. Ma'arif al-Qur'an adds that a person forgets such deeds because he treats them as trivial. Verse 58:7 then brings that knowledge into a single room.",
            "bn": "প্রশ্নটির ভেতরে যে যুক্তি আছে, তাবারী তা খুলে দেখান: যাঁর গুণ এমন, তাঁর কাছে এই কাফিরদের আমল আর রবের প্রতি তাদের নাফরমানি কী করে লুকানো থাকবে? আয়াতটি এসেছে ঠিক ৫৮:৬ আয়াতের পরে। সেখানে আল্লাহ তাদের সবাইকে উঠাবেন আর তারা কী করেছিল তা জানিয়ে দেবেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ সে আয়াতের ব্যাখ্যায় বলে, তারা ভুলে গেলেও আল্লাহ প্রতিটি আমল লিখে সংরক্ষণ করেছেন। মাআরিফুল কুরআন যোগ করে, মানুষ এমন কাজ ভুলে যায় কারণ সে সেগুলোকে তুচ্ছ মনে করে। ৫৮:৭ আয়াত সেই জ্ঞানকে নিয়ে আসে একটি ঘরের ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Najwa, Glossed Four Ways",
          "bn": "নাজওয়ার চার রকম ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Ma yakunu min najwa thalathatin: there is no najwa of three. Ibn Kathir glosses najwa thalatha as the secret of three. Al-Baghawi gives the confidential talk of three, and explains it as anything a man confides to his two companions; then, under it is said, he offers a second reading: there are no three people conferring, each confiding in the others, but He is their fourth in knowledge. The Muyassar puts it as three of His creation holding a secret conversation among themselves.",
            "bn": "মা ইয়াকূনু মিন নাজওয়া ছালাছাতিন: তিনজনের এমন কোনো নাজওয়া হয় না। ইবন কাসীর নাজওয়া ছালাছাহ-র অর্থ করেন তিনজনের গোপন কথা। বাগাভী বলেন তিনজনের কানে কানে আলাপ, অর্থাৎ একজন মানুষ তার দুই সঙ্গীকে গোপনে যা বলে। তারপর 'বলা হয়' কথাটি দিয়ে তিনি দ্বিতীয় একটি অর্থ আনেন: এমন তিনজন পরামর্শকারী নেই, যারা একে অন্যের সঙ্গে চুপিচুপি কথা বলে, অথচ জ্ঞানে তিনি তাদের চতুর্থ নন। মুয়াসসারের ভাষায়, তাঁর সৃষ্টির তিনজন নিজেদের মধ্যে গোপন আলাপ করে।"
          },
          {
            "en": "Al-Qurtubi works through the word itself. Najwa, he says, is sirar, confidential speech, and it is a verbal noun; a verbal noun can be used to describe people, so one says qawmun najwa, people in confidential talk, as in 17:47: wa idh hum najwa, and when they confer in private. He then records two definitions. One says that every confidential exchange is najwa. The other says that najwa is what three people say in seclusion while keeping something hidden among themselves, and that sirar is what passes between two.",
            "bn": "কুরতুবী শব্দটি নিয়েই আলোচনা করেন। তিনি বলেন, নাজওয়া মানে সিরার, অর্থাৎ গোপন কথা, আর এটি একটি মাসদার বা ক্রিয়াবাচক বিশেষ্য। মাসদার দিয়ে মানুষের বর্ণনাও দেওয়া যায়। তাই বলা হয় কাওমুন নাজওয়া, মানে গোপন আলাপে থাকা লোকজন। ১৭:৪৭ আয়াতে যেমন এসেছে: ওয়া ইয হুম নাজওয়া, আর যখন তারা গোপনে পরামর্শ করে। তারপর তিনি দুটি সংজ্ঞা উল্লেখ করেন। একটি মতে, যেকোনো গোপন কথাই নাজওয়া। অন্য মতে, তিনজন নিভৃতে বসে কিছু লুকিয়ে যে কথা বলে, সেটাই নাজওয়া, আর দুজনের মধ্যে যা হয় তা সিরার।"
          },
          {
            "en": "A third explanation al-Qurtubi gives under it is said: najwa comes from najwa in the sense of raised ground. People who confer withdraw with their secret the way a piece of high ground stands apart from what surrounds it. The meaning, he continues, is that Allah's hearing encompasses every speech, and he points back to the surah's opening: Allah heard the disputing of the woman whose husband had pronounced zihar on her. That opening at 58:1 has its own article.",
            "bn": "কুরতুবী 'বলা হয়' কথাটি দিয়ে তৃতীয় একটি ব্যাখ্যাও দেন। নাজওয়া এসেছে নাজওয়াহ থেকে, যার অর্থ উঁচু জমি। উঁচু জমি যেমন আশপাশ থেকে আলাদা হয়ে দাঁড়িয়ে থাকে, পরামর্শকারীরাও তেমনি নিজেদের গোপন কথা নিয়ে আলাদা হয়ে যায়। তিনি বলেন, এর অর্থ হলো আল্লাহর শোনা প্রতিটি কথাকে ঘিরে আছে। তারপর তিনি সূরার শুরুর দিকে ফিরিয়ে দেন: যে নারীর স্বামী তার সঙ্গে জিহার করেছিল, তার বাদানুবাদ আল্লাহ শুনেছেন। ৫৮:১ আয়াতের সেই শুরুটা নিয়ে আলাদা প্রবন্ধ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three, Five, and Every Count",
          "bn": "তিন, পাঁচ আর সব সংখ্যা"
        },
        "p": [
          {
            "en": "At-Tabari walks through the clauses one at a time. There is no najwa of three of His creation but He is their fourth, hearing their secret and their confidential talk, with nothing of their secrets hidden from Him. Nor of five but He is their sixth in the same way. Wa la adna min dhalika, nor fewer than that, he explains as fewer than three; wa la akthar, nor more, as more than five. Illa huwa ma'ahum, but He is with them when they confer, ayna ma kanu, in whatever spot and place they are.",
            "bn": "তাবারী বাক্যগুলো একটা একটা করে খোলেন। তাঁর সৃষ্টির তিনজনের এমন কোনো নাজওয়া নেই, যেখানে তিনি চতুর্থ নন। তিনি তাদের গোপন কথা আর কানাকানি শোনেন, তাদের কোনো রহস্যই তাঁর কাছে লুকানো নয়। পাঁচজনেরও এমন নাজওয়া নেই, যেখানে তিনি একইভাবে ষষ্ঠ নন। ওয়া লা আদনা মিন যালিকা, এর চেয়ে কম নয়, তাঁর ব্যাখ্যায় মানে তিনজনের কম। ওয়া লা আকছার, বেশিও নয়, মানে পাঁচজনের বেশি। ইল্লা হুয়া মা'আহুম, তারা পরামর্শ করলে তিনি তাদের সঙ্গে আছেন, আইনা মা কানূ, যে জায়গায়, যে স্থানেই তারা থাকুক।"
          },
          {
            "en": "Why name three and five at all? Al-Qurtubi reports al-Farra': the number itself is not the aim. What Allah intended, and He knows best, is that He is with every number, few or many, knowing what they say in secret and aloud, with nothing hidden from Him; for that reason the verse was content to name some numbers and not others. The two counts stand for every count, and the closing pair, fewer and more, leaves no gathering outside the clause.",
            "bn": "তিনজন আর পাঁচজনের কথাই বা আলাদা করে কেন? কুরতুবী ফাররার মত উদ্ধৃত করেন: সংখ্যাটাই এখানে উদ্দেশ্য নয়। আল্লাহর উদ্দেশ্য, আর তিনিই ভালো জানেন, এটা বোঝানো যে কম হোক বা বেশি, প্রতিটি সংখ্যার সঙ্গেই তিনি আছেন। তারা গোপনে বা প্রকাশ্যে যা বলে তিনি জানেন, কিছুই তাঁর কাছে লুকানো নয়। এ কারণেই আয়াতটি কয়েকটি সংখ্যার নাম নিয়েই থেমেছে, সবগুলোর নয়। দুটি সংখ্যা তাই সব সংখ্যার প্রতিনিধি। আর শেষের জোড়া কথা, কম আর বেশি, কোনো বৈঠককেই বাক্যের বাইরে রাখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Readers Voiced It",
          "bn": "কারীরা যেভাবে পড়েছেন"
        },
        "p": [
          {
            "en": "The commentators also record how the verse was read. At-Tabari says the readers of the great cities read ma yakunu with the masculine ya', except Abu Ja'far, who read ma takunu with the feminine ta'; he holds that the ya' is correct, because the authorities agree on it and it is sound Arabic. Al-Qurtubi and al-Baghawi give the reasons on each side: the ya' because a word stands between the verb and najwa, the ta' because najwa is feminine. Al-Qurtubi names al-A'raj, Abu Haywa and 'Isa alongside Abu Ja'far.",
            "bn": "আয়াতটি কীভাবে পড়া হয়েছে, মুফাসসিরগণ তাও লিখে রেখেছেন। তাবারী বলেন, বড় বড় শহরের কারীরা মা ইয়াকূনু পড়েছেন পুংলিঙ্গের ইয়া দিয়ে। ব্যতিক্রম কেবল আবু জা'ফর, তিনি পড়েছেন মা তাকূনু, স্ত্রীলিঙ্গের তা দিয়ে। তাবারীর মতে ইয়া-ই সঠিক, কারণ নির্ভরযোগ্য কারীরা এতে একমত আর আরবিতেও তা শুদ্ধ। দুই পক্ষের কারণ দেন কুরতুবী ও বাগাভী। ইয়া, কারণ ক্রিয়া আর নাজওয়ার মাঝে একটি শব্দ আছে। তা, কারণ নাজওয়া শব্দটি স্ত্রীলিঙ্গ। কুরতুবী আবু জা'ফরের সঙ্গে আ'রাজ, আবু হাইওয়া ও ঈসার নামও উল্লেখ করেন।"
          },
          {
            "en": "Then wa la akthara. Al-Qurtubi says most read it with a fatha on the final ra', following the wording, while its grammatical place is genitive. Al-Baghawi reports that Ya'qub read wa la aktharu in the nominative, on the place the phrase had before min entered it; al-Qurtubi lists Sallam, Ya'qub, Abu al-'Aliya, Nasr and 'Isa for that reading, and adds that az-Zuhri and 'Ikrima read akbar, greater, with a ba'. He also cites az-Zamakhshari for Ibn Abi 'Abla's thalathatan and khamsatan in the accusative, as a circumstantial phrase with they confer understood.",
            "bn": "এরপর ওয়া লা আকছারা। কুরতুবী বলেন, অধিকাংশ কারী শব্দের রূপ অনুসরণ করে শেষের রা-তে যবর দিয়ে পড়েছেন, যদিও ব্যাকরণে এর অবস্থান যের-এর। বাগাভী জানান, ইয়াকুব পড়েছেন ওয়া লা আকছারু, পেশ দিয়ে। কারণ 'মিন' যুক্ত হওয়ার আগে বাক্যে শব্দটির অবস্থান ছিল সেটাই। কুরতুবী এই পাঠের জন্য সাল্লাম, ইয়াকুব, আবুল আলিয়া, নাসর ও ঈসার নাম দেন। তিনি আরও বলেন, যুহরী ও ইকরিমা পড়েছেন আকবার, অর্থাৎ বড়, বা দিয়ে। যামাখশারীর বরাতে তিনি ইবন আবী আবলার পাঠও আনেন: ছালাছাতান ও খামসাতান, যবর দিয়ে, হাল হিসেবে, যেখানে 'তারা পরামর্শ করে' কথাটি উহ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "With Them, in Their Words",
          "bn": "‘তাদের সঙ্গে’, তাঁদের ভাষায়"
        },
        "p": [
          {
            "en": "Illa huwa ma'ahum ayna ma kanu: but He is with them wherever they are. Ibn Kathir explains the clause as Allah looking upon them and hearing their speech, their secret and their confidential talk. He then reports that more than one scholar has recorded a consensus that what this verse means is the with-ness of Allah's knowledge. There is no doubt, he says, that this is meant; but His hearing, too, encompasses them along with His knowledge, and His sight penetrates them, so that nothing of their affairs is absent from Him.",
            "bn": "ইল্লা হুয়া মা'আহুম আইনা মা কানূ: তারা যেখানেই থাকুক, তিনি তাদের সঙ্গে আছেন। ইবন কাসীর এর ব্যাখ্যায় বলেন, আল্লাহ তাদের দেখছেন, তাদের কথা, তাদের গোপন কথা আর কানাকানি শুনছেন। তারপর তিনি জানান, একজনের বেশি আলেম ইজমা উল্লেখ করেছেন যে এ আয়াতে উদ্দেশ্য আল্লাহর জ্ঞানের সঙ্গ, অর্থাৎ জ্ঞানের মাধ্যমে সঙ্গে থাকা। তিনি বলেন, এটাই যে উদ্দেশ্য তাতে কোনো সন্দেহ নেই। তবে জ্ঞানের সঙ্গে তাঁর শোনাও তাদের ঘিরে আছে, আর তাঁর দৃষ্টি তাদের ভেদ করে যায়। ফলে তাদের কোনো বিষয়ই তাঁর অগোচরে থাকে না।"
          },
          {
            "en": "At-Tabari says that by He is their fourth is meant that He witnesses them by His knowledge, while He is upon His Throne, and he gives a chain to ad-Dahhak, who said of the verse: He is above the Throne and His knowledge is with them. As-Sa'di states that the with-ness meant here is the with-ness of knowledge, and of encompassing what they conferred about and kept hidden among themselves. The Muyassar has their fourth by His knowledge and His encompassing, and with them by His knowledge in whatever place they are. Al-Baghawi writes their fourth in knowledge.",
            "bn": "তাবারী বলেন, 'তিনি তাদের চতুর্থ' কথার অর্থ, তিনি তাঁর জ্ঞান দিয়ে তাদের প্রত্যক্ষ করছেন, আর তিনি আছেন তাঁর আরশের উপর। এর সমর্থনে তিনি সনদসহ দাহহাকের কথা আনেন। দাহহাক এই আয়াত সম্পর্কে বলেছেন: তিনি আরশের উপরে, আর তাঁর জ্ঞান তাদের সঙ্গে। সা'দী বলেন, এখানে সঙ্গে থাকা মানে জ্ঞানের সঙ্গ। তারা যা নিয়ে পরামর্শ করেছে আর নিজেদের মধ্যে লুকিয়ে রেখেছে, সবকিছু তাঁর জ্ঞানের বেষ্টনীতে। মুয়াসসারের ভাষায়, তিনি তাঁর জ্ঞান ও বেষ্টনে তাদের চতুর্থ, আর যেখানেই থাকুক, জ্ঞান দিয়ে তাদের সঙ্গে। বাগাভী লেখেন, জ্ঞানে তিনি তাদের চতুর্থ।"
          },
          {
            "en": "Al-Qurtubi explains He is their fourth as He knows and hears their najwa, and offers as evidence that the verse opens with knowledge and then closes with knowledge. He adds, under it is said, that Allah is with them by His knowledge wherever they are, without departing or moving. This article reports these readings in the commentators' own terms and adds nothing of its own to them. The same words, ayna ma, wherever, return at 57:4: and He is with you wherever you are.",
            "bn": "কুরতুবী 'তিনি তাদের চতুর্থ'-এর ব্যাখ্যা দেন এভাবে: তিনি তাদের নাজওয়া জানেন ও শোনেন। প্রমাণ হিসেবে বলেন, আয়াতটি শুরু হয়েছে জ্ঞান দিয়ে, শেষও হয়েছে জ্ঞান দিয়ে। 'বলা হয়' কথাটি দিয়ে তিনি আরও আনেন: তারা যেখানেই থাকুক, আল্লাহ তাঁর জ্ঞান দিয়ে তাদের সঙ্গে আছেন, কোনো সরে যাওয়া বা স্থানান্তর ছাড়াই। এই প্রবন্ধ এসব ব্যাখ্যা মুফাসসিরদের নিজেদের ভাষাতেই তুলে ধরছে, নিজের পক্ষ থেকে কিছু যোগ করছে না। আইনা মা, যেখানেই, এই একই শব্দ আবার এসেছে ৫৭:৪ আয়াতে: তোমরা যেখানেই থাকো, তিনি তোমাদের সঙ্গে আছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Opened and Sealed With Knowing",
          "bn": "জ্ঞানে শুরু, জ্ঞানেই সমাপ্তি"
        },
        "p": [
          {
            "en": "Ibn Kathir closes his comment with a remark of Imam Ahmad: He opened the verse with knowledge and closed it with knowledge. The opening is ya'lamu, He knows what is in the heavens and the earth; the close is inna Allaha bi-kulli shay'in 'alim, Allah is Knowing of all things. Al-Qurtubi, as seen above, uses the same frame as his evidence for reading their fourth as knowing and hearing. As-Sa'di ties the close to the with-ness directly: for this reason, he writes, Allah said that He is Knowing of all things.",
            "bn": "ইবন কাসীর তাঁর ব্যাখ্যা শেষ করেন ইমাম আহমাদের একটি মন্তব্য দিয়ে: তিনি আয়াতটি শুরু করেছেন জ্ঞান দিয়ে, শেষও করেছেন জ্ঞান দিয়ে। শুরুতে আছে ইয়া'লামু, আসমান-যমীনে যা আছে তিনি জানেন। শেষে আছে ইন্নাল্লাহা বিকুল্লি শাইয়িন আলীম, আল্লাহ সব বিষয়ে জানেন। আগেই দেখা গেছে, 'তাদের চতুর্থ' মানে জানা ও শোনা, এ কথার প্রমাণ হিসেবে কুরতুবীও এই কাঠামোই ব্যবহার করেন। সা'দী শেষ বাক্যটিকে সরাসরি সঙ্গে থাকার অর্থের সঙ্গে জোড়েন। তিনি লেখেন, এ কারণেই আল্লাহ বলেছেন, তিনি সব বিষয়ে জানেন।"
          },
          {
            "en": "At-Tabari spells out what the closing 'alim takes in: Allah knows their najwa and their secrets, the hidden side of their deeds, and every other affair of theirs and of His servants. Ibn Kathir adds a second witness to the room. His messengers, he says, also write down what the conferrers say, alongside Allah's knowledge and hearing, and he cites 9:78, do they not know that Allah knows their secret and their najwa, and that Allah is the Knower of the unseen, and 43:80, or do they think We do not hear their secret and their najwa? Yes, and Our messengers with them are writing.",
            "bn": "শেষের 'আলীম' শব্দটি কী কী ধারণ করে, তাবারী তা খুলে বলেন: আল্লাহ তাদের নাজওয়া আর গোপন কথা জানেন, তাদের আমলের লুকানো দিক জানেন, তাদের আর তাঁর বান্দাদের অন্য সব বিষয়ও জানেন। ইবন কাসীর সেই ঘরে আরেক সাক্ষীর কথা যোগ করেন। তিনি বলেন, আল্লাহর জ্ঞান ও শোনার পাশাপাশি তাঁর প্রেরিত দূতেরাও পরামর্শকারীদের কথা লিখে রাখেন। এর সমর্থনে তিনি আনেন ৯:৭৮: তারা কি জানে না, আল্লাহ তাদের গোপন কথা ও নাজওয়া জানেন, আর আল্লাহ অদৃশ্যের মহাজ্ঞানী? আর ৪৩:৮০: তারা কি ভাবে, আমি তাদের গোপন কথা ও নাজওয়া শুনি না? অবশ্যই শুনি, আর আমার দূতেরা তাদের কাছে থেকে লিখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Whispering Came First",
          "bn": "প্রথমে কাদের কানাকানি"
        },
        "p": [
          {
            "en": "Of the commentaries fetched for this verse, only al-Qurtubi names an occasion, and he gives two reports without deciding between them. Ibn Abbas (RA) said it came down about a group of hypocrites who had done something in secret, so Allah let it be known that this was not hidden from Him. Qatadah and Mujahid said it came down about the Jews. Both reports are kept here as reports, with their names, and neither is preferred. The other commentaries fetched give no occasion for it.",
            "bn": "এই আয়াতের জন্য যেসব তাফসীর সংগ্রহ করা হয়েছে, তার মধ্যে কেবল কুরতুবী নাযিলের প্রেক্ষাপট বলেন। তিনি দুটি বর্ণনা আনেন, কোনোটিকে বেছে নেন না। ইবন আব্বাস (রাঃ) বলেছেন, আয়াতটি নাযিল হয়েছে একদল মুনাফিক সম্পর্কে, যারা গোপনে কিছু একটা করেছিল। তখন আল্লাহ জানিয়ে দিলেন, তা তাঁর কাছে লুকানো নয়। কাতাদা ও মুজাহিদ বলেছেন, আয়াতটি নাযিল হয়েছে ইহুদিদের সম্পর্কে। দুটি বর্ণনাই এখানে বর্ণনা হিসেবে, বর্ণনাকারীর নামসহ রাখা হলো, কোনোটিকে প্রাধান্য দেওয়া হয়নি। বাকি তাফসীরগুলো এর কোনো প্রেক্ষাপট উল্লেখ করে না।"
          },
          {
            "en": "This needs saying plainly. These reports describe particular people in Madinah in the time of the Prophet ﷺ, and the verse describes what the text describes. It licenses nothing against any living person or community, Jewish or otherwise, and it gives no one the right to call a neighbour a hypocrite or to suspect a gathering of plotting. The verse's own address is to whoever is in the room, and that includes the reader. Its warning is aimed first at one's own private talk.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এই বর্ণনাগুলো নবী ﷺ-এর যুগে মদীনার নির্দিষ্ট কিছু মানুষের কথা বলে। আর আয়াতটি ঠিক ততটুকুই বর্ণনা করে, যতটুকু তার ভাষায় আছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে, ইহুদি হোক বা অন্য কেউ, এ আয়াত কোনো অনুমতি দেয় না। প্রতিবেশীকে মুনাফিক বলার বা কোনো বৈঠককে ষড়যন্ত্র বলে সন্দেহ করার অধিকারও কাউকে দেয় না। আয়াতটির কথা ঘরে যে আছে তার প্রতি, আর পাঠকও সেই ঘরেরই একজন। এর সতর্কবাণী সবার আগে নিজের গোপন আলাপের জন্য।"
          },
          {
            "en": "The verses that follow carry the theme in their own words. 58:8 speaks of those who were forbidden secret counsel and then returned to it, conferring in sin, aggression and disobedience to the Messenger, and greeting the Prophet ﷺ with words Allah had not greeted him with. 58:9 turns to the believers: when you confer privately, do not confer in sin, aggression and disobedience to the Messenger, but in righteousness and taqwa. 58:10 says that such najwa is only from Shaytan, to grieve the believers, though he cannot harm them except by Allah's permission.",
            "bn": "পরের আয়াতগুলো নিজেদের ভাষাতেই প্রসঙ্গটা এগিয়ে নেয়। ৫৮:৮ আয়াত বলে তাদের কথা, যাদের গোপন পরামর্শ থেকে নিষেধ করা হয়েছিল, তবু তারা আবার তাতেই ফিরে গেছে। তারা গুনাহ, সীমালঙ্ঘন আর রাসূলের নাফরমানি নিয়ে কানাকানি করে, আর নবী ﷺ-কে এমন ভাষায় সালাম দেয়, যে ভাষায় আল্লাহ তাঁকে সালাম দেননি। ৫৮:৯ আয়াত মুমিনদের দিকে ফেরে: গোপনে পরামর্শ করলে গুনাহ, সীমালঙ্ঘন আর রাসূলের নাফরমানির পরামর্শ কোরো না, নেকি আর তাকওয়ার পরামর্শ করো। ৫৮:১০ আয়াত বলে, এমন নাজওয়া শয়তানের কাজ, মুমিনদের দুঃখ দেওয়ার জন্য। তবে আল্লাহর অনুমতি ছাড়া সে তাদের কোনো ক্ষতি করতে পারে না।"
          },
          {
            "en": "On hadith, none of the commentaries fetched for this verse attaches one to it, so none is quoted here. What the passage gives the believers is a direction for their private talk rather than a ban on it: 58:9 does not tell them to stop conferring, it tells them what to confer about. In the commentators' words, the fourth in a room of three is His knowing and His hearing, and no closed door is closed to them.",
            "bn": "হাদীসের ব্যাপারে: এই আয়াতের জন্য সংগৃহীত কোনো তাফসীরই এর সঙ্গে একটি হাদীসও যুক্ত করেনি, তাই এখানে কোনো হাদীস উদ্ধৃত হলো না। এই অংশ মুমিনদের গোপন আলাপ নিষেধ করে না, বরং তার দিক ঠিক করে দেয়। ৫৮:৯ আয়াত তাদের পরামর্শ থামাতে বলে না, বলে কী নিয়ে পরামর্শ করতে হবে। মুফাসসিরদের ভাষায়, তিনজনের ঘরের সেই চতুর্থজন মানে তাঁর জানা আর তাঁর শোনা। কোনো বন্ধ দরজাই তার সামনে বন্ধ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Told Back on the Day",
          "bn": "সেদিন সব খুলে বলা হবে"
        },
        "p": [
          {
            "en": "Thumma yunabbi'uhum bima 'amilu yawma al-qiyamah: then He will inform them of what they did, on the Day of Resurrection. At-Tabari explains that He will tell these conferrers, and others besides them, of the deeds they did, both what He loves and what angers Him. The Muyassar says He will inform them of the good and evil they did and requite them for it; al-Qurtubi, of the good and the bad. The verb is the same one 58:6 used, fa-yunabbi'uhum.",
            "bn": "ছুম্মা ইউনাব্বিউহুম বিমা 'আমিলূ ইয়াওমাল কিয়ামাহ: তারপর কিয়ামতের দিন তিনি তাদের জানিয়ে দেবেন তারা কী করেছিল। তাবারীর ব্যাখ্যায়, তিনি এই পরামর্শকারীদের আর অন্যদেরও জানাবেন তাদের আমলের কথা, যা তিনি ভালোবাসেন আর যাতে তিনি অসন্তুষ্ট হন, দুটোই। মুয়াসসার বলে, তারা যে ভালো-মন্দ করেছে তিনি তা জানাবেন আর তার প্রতিদান দেবেন। কুরতুবীর ভাষায়, ভালো ও মন্দ দুটোই। ক্রিয়াটি সেই একই, যা ৫৮:৬ আয়াতে এসেছে: ফা-ইউনাব্বিউহুম।"
          },
          {
            "en": "The surah keeps najwa in view after this. 58:12 asks the believers to give charity before consulting the Messenger in private, and 58:13 lifts that while keeping prayer, zakah and obedience in place. The surah closes at 58:22 on believers who hold no affection for those who oppose Allah and His Messenger, even close kin. Those verses have their own articles. This one leaves a simpler question: what is said in the rooms one sits in, since all of it will be told back.",
            "bn": "এরপরও সূরাটি নাজওয়ার প্রসঙ্গ ছাড়ে না। ৫৮:১২ আয়াত মুমিনদের বলে, রাসূলের সঙ্গে একান্তে কথা বলার আগে সদকা দিতে। ৫৮:১৩ আয়াত সে বাধ্যবাধকতা তুলে নেয়, তবে নামায, যাকাত আর আনুগত্য বহাল রাখে। আর সূরাটি শেষ হয় ৫৮:২২ আয়াতে সেই মুমিনদের কথায়, যারা আল্লাহ ও তাঁর রাসূলের বিরোধীদের ভালোবাসে না, তারা আপন আত্মীয় হলেও। সেসব আয়াত নিয়ে আলাদা প্রবন্ধ আছে। এই আয়াত রেখে যায় সহজ একটি প্রশ্ন: যেসব ঘরে আপনি বসেন, সেখানে কী বলা হয়? কারণ সবই একদিন খুলে বলা হবে।"
          }
        ]
      }
    ]
  },
  "58:8": {
    "sections": [
      {
        "h": {
          "en": "Forbidden, Then Back Again",
          "bn": "নিষেধের পরেও ফিরে আসা"
        },
        "p": [
          {
            "en": "A-lam tara ila alladhina nuhu 'an an-najwa: have you not seen those who were forbidden najwa, private conferring? At-Tabari reads the question as addressed to the Prophet ﷺ and says those forbidden were from the Jews, citing Mujahid with a chain. The Muyassar names what was forbidden: secret talk that stirs doubt in the believers. Then thumma ya'uduna li-ma nuhu 'anhu: then they return to what they were forbidden. At-Tabari glosses it plainly: they go back to the forbidden najwa.",
            "bn": "আলাম তারা ইলাল্লাযীনা নুহূ আনিন নাজওয়া: যাদেরকে নাজওয়া, মানে গোপন সলাপরামর্শ থেকে নিষেধ করা হয়েছিল, তুমি কি তাদের দেখোনি? তাবারীর মতে প্রশ্নটি নবী ﷺ-কে লক্ষ্য করে। তিনি সনদসহ মুজাহিদের কথা এনে বলেন, নিষেধ করা হয়েছিল ইহুদিদের মধ্যকার কিছু লোককে। মুয়াসসার জানায় কী নিষেধ ছিল: এমন চুপিচুপি কথা, যাতে মুমিনদের মনে সন্দেহ জাগে। তারপর সুম্মা ইয়াঊদূনা লিমা নুহূ আনহু: তারপর যা থেকে নিষেধ করা হয়েছিল, তারা আবার সেদিকেই ফিরে যায়। তাবারীর সোজা ব্যাখ্যা: নিষিদ্ধ সেই নাজওয়াতেই তারা আবার ফেরে।"
          },
          {
            "en": "The verse comes straight after 58:7, which says that no three confer in private but Allah is their fourth. Verse 58:8 moves from that knowledge to a case: people who had heard a prohibition and carried on. The verbs draw the picture. Nuhu, they were forbidden, is past; ya'uduna, they return, and yatanajawna, they confer, are present, a habit still running. Al-Baghawi says the Prophet ﷺ had forbidden them najwa, and they disobeyed him.",
            "bn": "আয়াতটি এসেছে ঠিক ৫৮:৭-এর পরে। সেখানে বলা হয়েছে, তিনজন গোপনে পরামর্শ করলে চতুর্থজন আল্লাহ। ৫৮:৮ সেই জ্ঞানের কথা থেকে নেমে আসে একটি ঘটনায়: কিছু মানুষ নিষেধ শুনেছিল, তবু থামেনি। ক্রিয়াগুলোই ছবিটা এঁকে দেয়। নুহূ, তাদের নিষেধ করা হয়েছিল, অতীতকালের ক্রিয়া। কিন্তু ইয়াঊদূনা, তারা ফিরে যায়, আর ইয়াতানাজাওনা, তারা কানাকানি করে, বর্তমানকালের। অর্থাৎ অভ্যাসটা তখনো চলছে। বাগাভী বলেন, নবী ﷺ তাদের নাজওয়া করতে নিষেধ করেছিলেন, তারা তাঁর অবাধ্য হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Whispers That Unsettled the Believers",
          "bn": "যে কানাকানিতে মুমিনরা ভয় পেত"
        },
        "p": [
          {
            "en": "The commentators carry several reports of who they were. Ibn Kathir, after Mujahid's answer, the Jews, gives a fuller account from Muqatil ibn Hayyan, and al-Qurtubi gives it under Muqatil's name. There was a truce between the Prophet ﷺ and the Jews. When a believer passed them, they would draw together and whisper until he imagined they were conferring about killing him, or about something he would hate. Fearing them, he would leave his road. The Prophet ﷺ forbade them the najwa; they did not stop.",
            "bn": "এরা কারা, সে বিষয়ে তাফসীরকারেরা কয়েকটি বর্ণনা আনেন। ইবন কাসীর মুজাহিদের জবাব, অর্থাৎ ইহুদিরা, উল্লেখ করার পর মুকাতিল ইবন হাইয়ানের বিস্তারিত বর্ণনা দেন। কুরতুবীও মুকাতিলের নামে তা আনেন। নবী ﷺ ও ইহুদিদের মধ্যে তখন সন্ধিচুক্তি ছিল। কোনো মুমিন তাদের পাশ দিয়ে গেলে তারা মাথা জড়ো করে ফিসফিস করত। মুমিন ভাবতেন, হয়তো তাঁকে হত্যার পরামর্শ চলছে, কিংবা এমন কিছু যা তাঁর অপছন্দ। ভয়ে তিনি রাস্তা বদলে অন্য পথ ধরতেন। নবী ﷺ তাদের নাজওয়া নিষেধ করলেন, কিন্তু তারা থামল না।"
          },
          {
            "en": "Al-Qurtubi gives a second report from Ibn Abbas (RA), which al-Baghawi also tells without naming him: the verse came down about Jews and hypocrites. They would confer among themselves, glance at the believers and wink at one another. The believers would fear news of their kin among the Muhajirun and Ansar, whom al-Baghawi places in the raiding parties: a killing, a calamity, a defeat. Complaints to the Prophet ﷺ multiplied; he forbade the najwa, they did not stop, and the verse came down.",
            "bn": "কুরতুবী ইবন আব্বাস (রাঃ) থেকে দ্বিতীয় একটি বর্ণনা আনেন। বাগাভীও একই কথা বলেন, তবে তাঁর নাম না নিয়ে। বর্ণনাটি হলো, আয়াত নাযিল হয়েছে ইহুদি ও মুনাফিকদের ব্যাপারে। তারা নিজেদের মধ্যে কানাকানি করত, মুমিনদের দিকে তাকাত, আর চোখ টিপে ইশারা করত। মুমিনরা ভয় পেতেন, মুহাজির ও আনসারদের মধ্যে তাঁদের আত্মীয়দের কোনো খবর হয়তো এদের কানে পৌঁছেছে: কেউ নিহত হয়েছে, বিপদ ঘটেছে, কিংবা পরাজয় হয়েছে। বাগাভীর বর্ণনায় সেই আত্মীয়রা ছিলেন অভিযানে বের হওয়া ছোট বাহিনীগুলোতে। নবী ﷺ-এর কাছে অভিযোগ বাড়তে থাকল। তিনি নাজওয়া নিষেধ করলেন, তারা থামল না, তখন আয়াত নাযিল হলো।"
          },
          {
            "en": "Al-Qurtubi adds two more. From 'Abd ar-Rahman ibn Zayd ibn Aslam: a man would come to the Prophet ﷺ and speak his need privately while the land was at war, and people feared he was confiding news of a battle or a calamity. And, under it is said, that the verse concerns Muslims. These reports are kept side by side, with no preference.",
            "bn": "কুরতুবী আরও দুটি মত আনেন। আবদুর রহমান ইবন যায়দ ইবন আসলাম বলেছেন, তখন দেশজুড়ে যুদ্ধাবস্থা। কেউ নবী ﷺ-এর কাছে এসে নিজের প্রয়োজনের কথা একান্তে বলত, আর লোকেরা ভয় পেত, হয়তো কোনো যুদ্ধ বা বিপদের খবর দেওয়া হচ্ছে। আর 'বলা হয়' কথাটি দিয়ে তিনি আনেন, আয়াতটি মুসলিমদের সম্পর্কে। এই বর্ণনাগুলো পাশাপাশি রাখা হলো, কোনোটিকে প্রাধান্য দেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Sin, Aggression and Defiance",
          "bn": "গুনাহ, জুলুম আর নাফরমানি"
        },
        "p": [
          {
            "en": "Wa yatanajawna bil-ithmi wal-'udwani wa ma'siyati ar-rasul: and they confer in sin, aggression and disobedience to the Messenger. Ibn Kathir draws the line between the first two: ithm is the wrong that stays with the doer, 'udwan the wrong that reaches others. Defying the Messenger they persist in and urge on one another. At-Tabari glosses the first as indecencies Allah forbade them, all of it contrary to His command. Al-Qurtubi is shorter still: lying and injustice, and opposition to the Messenger.",
            "bn": "ওয়া ইয়াতানাজাওনা বিল ইসমি ওয়াল উদওয়ানি ওয়া মা'সিয়াতির রাসূল: আর তারা কানাকানি করে গুনাহ, সীমালঙ্ঘন আর রাসূলের নাফরমানি নিয়ে। প্রথম দুটির মধ্যে ইবন কাসীর একটা রেখা টানেন। ইসম সেই অন্যায়, যা কর্তার নিজের মধ্যেই থাকে। উদওয়ান সেই অন্যায়, যা গিয়ে পড়ে অন্যের উপর। আর রাসূলের নাফরমানি ও তাঁর বিরোধিতায় তারা অটল থাকত, একে অন্যকে তাতে উসকে দিত। তাবারী প্রথমটির অর্থ করেন আল্লাহর নিষিদ্ধ অশ্লীল কাজ, যার পুরোটাই তাঁর হুকুমের উল্টো। কুরতুবীর ব্যাখ্যা আরও ছোট: মিথ্যা আর জুলুম, আর রাসূলের বিরোধিতা।"
          },
          {
            "en": "At-Tabari records that most readers of Madinah and Basra read yatanajawna, pointing to the same pattern in 58:9, idha tanajaytum, while Yahya, Hamza and al-A'mash read yantajuna. Al-Qurtubi relays from an-Nahhas that Sibawayh held the two patterns to carry one meaning, and reports ad-Dahhak, Mujahid and Humayd reading ma'siyat in the plural: acts of disobedience.",
            "bn": "তাবারী জানান, মদীনা ও বসরার অধিকাংশ কারী পড়েছেন ইয়াতানাজাওনা। তাঁদের যুক্তি ৫৮:৯, যেখানে একই গঠনে আছে ইযা তানাজাইতুম। আর ইয়াহইয়া, হামযা ও আ'মাশ পড়েছেন ইয়ানতাজূনা। কুরতুবী নাহহাসের সূত্রে জানান, সীবাওয়াইহের মতে দুটি গঠনের অর্থ একই। তিনি আরও জানান, দাহহাক, মুজাহিদ ও হুমাইদ মা'সিয়াত শব্দটি বহুবচনে পড়েছেন, অর্থাৎ নাফরমানির নানা কাজ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Greeting Bent Out of Shape",
          "bn": "সালামের বাঁকা রূপ"
        },
        "p": [
          {
            "en": "Wa idha ja'uka hayyawka bima lam yuhayyika bihi Allah: and when they come to you, they greet you with what Allah did not greet you with. At-Tabari explains: with a greeting other than the greeting Allah made yours, and adds that, by the reports, they used to say as-samu 'alayka. The Muyassar glosses as-sam as death to you. Al-Baghawi describes the trick: they let him think they were saying as-salamu 'alayka, peace be upon you. Al-Qurtubi puts the contrast in a line: Allah greeted you with peace, and they say death.",
            "bn": "ওয়া ইযা জাঊকা হাইয়াওকা বিমা লাম ইউহাইয়িকা বিহিল্লাহ: আর যখন তারা তোমার কাছে আসে, তোমাকে এমন শব্দে সম্ভাষণ করে, যে শব্দে আল্লাহ তোমাকে সম্ভাষণ করেননি। তাবারী ব্যাখ্যা করেন: আল্লাহ যে সম্ভাষণ তোমার জন্য ঠিক করে দিয়েছেন, তার বদলে অন্য কিছু দিয়ে। তিনি যোগ করেন, বর্ণনা অনুযায়ী তারা বলত আস-সামু আলাইকা। মুয়াসসার বলে, আস-সাম মানে মৃত্যু, অর্থাৎ তোমার মরণ হোক। বাগাভী কৌশলটা খুলে দেখান: তারা এমনভাবে বলত, যেন তিনি মনে করেন তারা আস-সালামু আলাইকা বলছে, তোমার উপর শান্তি। কুরতুবী এক বাক্যে তফাতটা দেখান: আল্লাহ তোমাকে শান্তির সালাম দিয়েছেন, আর তারা বলে মৃত্যু।"
          },
          {
            "en": "A second sense is recorded too. In the report from Anas (RA) that at-Tabari and Ibn Kathir carry, the word is sa'm, glossed as you will grow weary of your religion. Al-Qurtubi gives both senses: death, or weariness of the religion, from sa'ima, to tire. As-Sa'di keeps to the plain charge: they were ill-mannered with him in their greeting, while hiding what they meant.",
            "bn": "আরেকটি অর্থও লেখা আছে। আনাস (রাঃ)-এর যে বর্ণনা তাবারী ও ইবন কাসীর এনেছেন, সেখানে শব্দটি সা'ম, আর তার ব্যাখ্যা: তোমরা নিজেদের দীনের প্রতি বিরক্ত হয়ে পড়বে। কুরতুবী দুটি অর্থই দেন। একটি মৃত্যু, অন্যটি দীনের প্রতি বিরক্তি, যা এসেছে সায়িমা থেকে, অর্থাৎ ক্লান্ত হওয়া। সা'দী সাদামাটা অভিযোগেই থাকেন: সালামে তারা তাঁর সঙ্গে বেয়াদবি করত, আর আসল উদ্দেশ্য মনে লুকিয়ে রাখত।"
          },
          {
            "en": "On who did this, the commentators differ. Al-Qurtubi writes that there is no disagreement among the transmitters that the greeting clause means Jews. At-Tabari and Ibn Kathir, though, both carry a report from Ibn Abbas (RA), through al-'Awfi, that it was the hypocrites who greeted the Prophet ﷺ so. As-Sa'di leaves it open: either hypocrites who showed faith while lying, or some of the People of the Book. The differences are kept here as they stand.",
            "bn": "কাজটা কারা করত, এ নিয়ে তাফসীরকারদের মধ্যে ভিন্নতা আছে। কুরতুবী লেখেন, সালামের অংশটি যে ইহুদিদের বোঝায়, এতে বর্ণনাকারীদের মধ্যে কোনো মতভেদ নেই। অথচ তাবারী ও ইবন কাসীর দুজনেই আওফীর সূত্রে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন: মুনাফিকরাই নবী ﷺ-কে এভাবে সম্ভাষণ করত। সা'দী বিষয়টি খোলা রাখেন। তাঁর মতে এরা হয় মুনাফিক, যারা মুখে ঈমান দেখাত আর ভেতরে মিথ্যা বলত, নয়তো আহলে কিতাবের কিছু লোক। ভিন্নমতগুলো যেমন আছে, তেমনই এখানে রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Gentleness in Every Matter",
          "bn": "সব কাজে কোমলতা"
        },
        "p": [
          {
            "en": "Several commentators tie the greeting to one scene, narrated by Aishah (RA). What follows is Sahih al-Bukhari 6024 in full, rendered closely from the Arabic. A group of Jews came in to the Messenger of Allah ﷺ and said: as-samu 'alaykum. Aishah said: I understood it, and I said: wa 'alaykum as-samu wal-la'nah, and upon you be death and the curse. The Messenger of Allah ﷺ said: Gently, O Aishah; Allah loves gentleness in every matter. I said: O Messenger of Allah, did you not hear what they said? He said: I have said, wa 'alaykum.",
            "bn": "কয়েকজন তাফসীরকার এই সালামকে একটি ঘটনার সঙ্গে যুক্ত করেন, যা বর্ণনা করেছেন আয়েশা (রাঃ)। নিচে সহীহ বুখারী ৬০২৪ পুরোটাই দেওয়া হলো, আরবি মূলের কাছাকাছি থেকে। ইহুদিদের একটি দল রাসূলুল্লাহ ﷺ-এর কাছে এসে বলল: আস-সামু আলাইকুম। আয়েশা (রাঃ) বলেন, আমি কথাটা বুঝে ফেললাম এবং বললাম: ওয়া আলাইকুমুস সামু ওয়াল লা'নাহ, তোমাদের উপরই মৃত্যু আর লানত। রাসূলুল্লাহ ﷺ বললেন: থামো, আয়েশা। আল্লাহ সব কাজে কোমলতা ভালোবাসেন। আমি বললাম: হে আল্লাহর রাসূল, ওরা কী বলল, আপনি শোনেননি? তিনি বললেন: আমি তো বলেছি, ওয়া আলাইকুম।"
          },
          {
            "en": "Al-Bukhari's wording does not mention the verse. The link is in Sahih Muslim 2165, which gathers the same account through several chains. One of them, through al-A'mash, differs in saying that Aishah understood them and reviled them, and that the Messenger of Allah ﷺ said: Stop, O Aishah, for Allah does not love obscenity or the affecting of it. That narration adds: so Allah, Mighty and Majestic, revealed, and when they come to you, they greet you with what Allah did not greet you with, to the end of the verse.",
            "bn": "বুখারীর এই বর্ণনায় আয়াতের উল্লেখ নেই। আয়াতের সঙ্গে সম্পর্কটা পাওয়া যায় সহীহ মুসলিম ২১৬৫-এ, যেখানে একই ঘটনা কয়েকটি সনদে এসেছে। আ'মাশের সূত্রে আসা একটি বর্ণনায় ভিন্নতা এটুকু: আয়েশা (রাঃ) তাদের কথা ধরে ফেলে তাদের গালমন্দ করলেন। তখন রাসূলুল্লাহ ﷺ বললেন: থামো, আয়েশা। আল্লাহ অশ্লীল কথা ভালোবাসেন না, ইচ্ছে করে অশ্লীল কথা বলাও না। সেই বর্ণনায় আরও আছে: তখন মহান আল্লাহ নাযিল করলেন, আর যখন তারা তোমার কাছে আসে, তোমাকে এমন শব্দে সম্ভাষণ করে, যে শব্দে আল্লাহ তোমাকে সম্ভাষণ করেননি, আয়াতের শেষ পর্যন্ত।"
          },
          {
            "en": "Jami' at-Tirmidhi 3301 ties the verse to a second scene, from Anas (RA). A Jewish man came upon the Prophet ﷺ and his Companions and said as-samu 'alaykum, and the people returned it. The Prophet ﷺ said: Do you know what he said? They said: Allah and His Messenger know best; he gave the salam. He said: No, he said such-and-such; bring him back. They did, and he said: You said as-samu 'alaykum? He said: Yes. He said: when any of the People of the Book greets you, say 'alayk, upon you what you said. The verse follows. At-Tirmidhi grades it hasan sahih.",
            "bn": "জামি' তিরমিযী ৩৩০১ আয়াতটিকে আরেকটি ঘটনার সঙ্গে যুক্ত করে, যা বর্ণনা করেছেন আনাস (রাঃ)। এক ইহুদি লোক নবী ﷺ ও তাঁর সাহাবিদের কাছে এসে বলল: আস-সামু আলাইকুম। লোকেরা তার জবাব দিল। নবী ﷺ বললেন: জানো, সে কী বলেছে? তাঁরা বললেন: আল্লাহ ও তাঁর রাসূলই ভালো জানেন, সে সালাম দিয়েছে। তিনি বললেন: না, সে এমন এমন বলেছে, তাকে ফিরিয়ে আনো। তারা ফিরিয়ে আনল। তিনি বললেন: তুমি কি আস-সামু আলাইকুম বলেছ? সে বলল: হ্যাঁ। তখন তিনি বললেন: আহলে কিতাবের কেউ তোমাদের সালাম দিলে বলবে, আলাইকা, তুমি যা বলেছ তা তোমার উপরই। এরপর আয়াতটি এসেছে। তিরমিযী একে হাসান সহীহ বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Returned, and Nothing Added",
          "bn": "যা এসেছিল, শুধু তা-ই ফেরত"
        },
        "p": [
          {
            "en": "Al-Qurtubi pauses on the reply. Some narrations have 'alaykum, upon you, others wa 'alaykum, and upon you, and the scholars weighed that and: joined that way, it could seem to share in the death that had been wished. He records three answers. The waw is extra; it opens a fresh clause; or it keeps its joining sense and does no harm, because, as the Prophet ﷺ said, we are answered against them and they are not answered against us. He judges the waw the better meaning and the sounder transmission.",
            "bn": "কুরতুবী জবাবটির উপর একটু থামেন। কিছু বর্ণনায় আছে আলাইকুম, তোমাদের উপর। আবার কিছু বর্ণনায় ওয়া আলাইকুম, তোমাদের উপরও। এই 'ওয়া' নিয়ে আলেমরা ভেবেছেন। সংযোজক 'ওয়া' মনে হতে পারে, তারা যে মৃত্যু কামনা করেছে তাতে নিজেরাও শরিক হয়ে যাচ্ছি। কুরতুবী তিনটি জবাব আনেন। এক, 'ওয়া' এখানে অতিরিক্ত। দুই, এটি নতুন বাক্যের সূচনা। তিন, এটি সংযোজকই, তবে তাতে ক্ষতি নেই, কারণ নবী ﷺ বলেছেন, তাদের বিরুদ্ধে আমাদের দোয়া কবুল হয়, আমাদের বিরুদ্ধে তাদেরটা হয় না। কুরতুবীর বিচারে 'ওয়া'-সহ পাঠটি অর্থে উত্তম, আর বর্ণনায় অধিক বিশুদ্ধ।"
          },
          {
            "en": "That saying is in Sahih Muslim 2166, from Jabir ibn Abdullah (RA): some Jews greeted the Messenger of Allah ﷺ, saying as-samu 'alayka, O Abu al-Qasim, and he said wa 'alaykum. Aishah, angered, said: did you not hear what they said? He said: Yes, I heard, and I returned it to them; and we are answered against them, and they are not answered against us. He who was insulted to his face returned the exact measure of what was said, and what he checked was the harshness beside him.",
            "bn": "কথাটি আছে সহীহ মুসলিম ২১৬৬-এ, জাবির ইবন আবদুল্লাহ (রাঃ) থেকে। কয়েকজন ইহুদি রাসূলুল্লাহ ﷺ-কে সালাম দিল এভাবে: আস-সামু আলাইকা, হে আবুল কাসিম। তিনি বললেন: ওয়া আলাইকুম। আয়েশা (রাঃ) রেগে গিয়ে বললেন: ওরা কী বলল, আপনি শোনেননি? তিনি বললেন: হ্যাঁ, শুনেছি, আর তাদের কথা তাদের দিকেই ফিরিয়ে দিয়েছি। তাদের বিরুদ্ধে আমাদের দোয়া কবুল হয়, আমাদের বিরুদ্ধে তাদেরটা হয় না। যাঁকে মুখের উপর অপমান করা হলো, তিনি ঠিক ততটুকুই ফেরত দিলেন, যতটুকু বলা হয়েছিল। আর যা থামালেন, তা ছিল পাশের মানুষের কঠোরতা।"
          }
        ]
      },
      {
        "h": {
          "en": "Mistaking Delay for Safety",
          "bn": "দেরিকে নিরাপত্তা ভাবার ভুল"
        },
        "p": [
          {
            "en": "Wa yaquluna fi anfusihim law-la yu'adhdhibuna Allahu bima naqul: and they say within themselves, why does Allah not punish us for what we say? Ibn Kathir unpacks it: Allah knows what we conceal, so were this man a prophet, punishment would soon reach us in this world. He cites from Imam Ahmad a report of 'Abdullah ibn 'Amr (RA): the Jews would say sam 'alayk, then say this within themselves, and the verse came down. Ibn Kathir calls its chain hasan and notes that al-Bukhari and Muslim did not record it.",
            "bn": "ওয়া ইয়াকূলূনা ফী আনফুসিহিম লাওলা ইউআযযিবুনাল্লাহু বিমা নাকূল: আর তারা মনে মনে বলে, আমরা যা বলি তার জন্য আল্লাহ আমাদের শাস্তি দেন না কেন? ইবন কাসীর ভাবনাটা খুলে বলেন: আমরা যা লুকাই আল্লাহ তা জানেন। কাজেই এ লোক সত্যিই নবী হলে আল্লাহ দুনিয়াতেই তাড়াতাড়ি আমাদের শাস্তি দিতেন। তিনি ইমাম আহমাদ থেকে আবদুল্লাহ ইবন আমর (রাঃ)-এর একটি বর্ণনা আনেন: ইহুদিরা বলত সাম আলাইকা, তারপর মনে মনে এ কথা বলত, আর তখন আয়াতটি নাযিল হয়। ইবন কাসীর এর সনদকে হাসান বলেছেন, আর জানিয়েছেন, বুখারী ও মুসলিম এটি সংকলন করেননি।"
          },
          {
            "en": "Al-Qurtubi relays Ibn al-'Arabi: they did not know that the Creator is Halim, forbearing, and does not hasten punishment on one who reviles Him, so how much less on one who reviles His prophet. He adds a hadith he calls established. Sahih al-Bukhari 6099 records it from Abu Musa (RA), a general saying not tied to this verse: No one, or nothing, is more patient over harm it hears than Allah. They ascribe a child to Him, and yet He gives them well-being and provides for them.",
            "bn": "কুরতুবী ইবনুল আরাবীর কথা আনেন: তারা জানত না যে স্রষ্টা হালীম, পরম সহনশীল। যে তাঁকে গালি দেয়, তিনি তাকেও শাস্তি দিতে তাড়াহুড়া করেন না। তাহলে তাঁর নবীকে যে গালি দেয়, তার বেলায় তো আরও নয়। এরপর কুরতুবী একটি হাদীস আনেন, যাকে তিনি প্রমাণিত বলেন। সহীহ বুখারী ৬০৯৯-এ আবু মূসা (রাঃ) থেকে তা বর্ণিত। এটি সাধারণ বাণী, এই আয়াতের সঙ্গে যুক্ত নয়: কষ্টদায়ক কথা শুনে আল্লাহর চেয়ে বেশি ধৈর্য ধরে, এমন কেউ নেই, বা এমন কিছু নেই। তারা তাঁর সন্তান আছে বলে দাবি করে, তবু তিনি তাদের সুস্থ রাখেন, রিযিক দেন।"
          },
          {
            "en": "Al-Qurtubi records a second line of thought under it is said: he answers us wa 'alaykum, and if he were a prophet that prayer would be answered against us and we would die. He finds it astonishing: as people of scripture they knew prophets are angered without whoever angers them being punished at once. As-Sa'di names the error: they took delayed punishment as proof their words were harmless, and Allah shows He gives respite but does not neglect. Hasbuhum jahannam: Hell suffices them, al-Qurtubi says, as punishment tomorrow.",
            "bn": "'বলা হয়' কথাটি দিয়ে কুরতুবী তাদের আরেকটি ভাবনা আনেন: সে তো আমাদের জবাবে বলে ওয়া আলাইকুম। সে নবী হলে আমাদের বিরুদ্ধে সেই দোয়া কবুল হতো, আর আমরা মরে যেতাম। কুরতুবীর কাছে এটা বিস্ময়কর। তারা ছিল আহলে কিতাব, জানত যে নবীরা রাগ করেন, অথচ যে রাগায় তাকে সঙ্গে সঙ্গে শাস্তি দেওয়া হয় না। সা'দী ভুলটা চিহ্নিত করেন: শাস্তি তাড়াতাড়ি আসেনি বলে তারা ধরে নিল, তাদের কথায় কোনো দোষ নেই। আল্লাহ জবাব দেন, তিনি অবকাশ দেন, কিন্তু উপেক্ষা করেন না। হাসবুহুম জাহান্নাম: কুরতুবী বলেন, আগামীর শাস্তি হিসেবে জাহান্নামই তাদের জন্য যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "From Their Corner to Ours",
          "bn": "তাদের কোণ থেকে আমাদের কোণে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The reports above describe particular people in Madinah in the Prophet's ﷺ lifetime. The verse describes what the text describes. It licenses nothing against any living person or community, Jewish or otherwise, and gives no one leave to hear a neighbour's greeting as a curse or a neighbour's quiet talk as a plot. He who was wronged in the scene set its tone himself: Allah loves gentleness in every matter.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। ওপরের বর্ণনাগুলো নবী ﷺ-এর জীবদ্দশায় মদীনার নির্দিষ্ট কিছু মানুষের কথা বলে। আয়াতটি ঠিক ততটুকুই বর্ণনা করে, যতটুকু তার ভাষায় আছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে, ইহুদি হোক বা অন্য কেউ, এ আয়াত কোনো অনুমতি দেয় না। প্রতিবেশীর সালামকে বদদোয়া ভাবার, কিংবা তার নিচু গলার আলাপকে ষড়যন্ত্র ভাবার অধিকারও কাউকে দেয় না। ঘটনায় যাঁর উপর অন্যায় হয়েছিল, সুরটা তিনিই বেঁধে দিয়েছেন: আল্লাহ সব কাজে কোমলতা ভালোবাসেন।"
          },
          {
            "en": "The passage then turns, at 58:9, to the believers: when you confer privately, do not confer in sin, aggression and disobedience to the Messenger, but confer in birr and taqwa. As-Sa'di, in his comment here, says najwa can be for good or for evil; birr gathers every good and obedience, and taqwa here means leaving everything forbidden. The believer confers only in what brings him nearer to Allah. Ma'arif al-Qur'an adds that the rule is general and binds Muslims too: no secret conference to harm another Muslim.",
            "bn": "এরপর ৫৮:৯-এ আয়াত ফিরে আসে মুমিনদের দিকে: তোমরা যখন গোপনে পরামর্শ করো, গুনাহ, সীমালঙ্ঘন আর রাসূলের নাফরমানি নিয়ে পরামর্শ কোরো না, পরামর্শ করো নেকি আর তাকওয়া নিয়ে। সা'দী এখানকার আলোচনায় বলেন, নাজওয়া ভালোর জন্যও হতে পারে, মন্দের জন্যও। বির্র শব্দে সব ভালো কাজ আর সব আনুগত্য ধরা আছে। আর তাকওয়া এখানে মানে সব নিষিদ্ধ কাজ ছেড়ে দেওয়া। তাঁর কথায়, মুমিনকে আপনি গোপন আলাপে পাবেন কেবল সেসব নিয়ে, যা তাকে আল্লাহর কাছে নিয়ে যায়। মাআরিফুল কুরআন যোগ করে, নিয়মটি সবার জন্য, মুসলিমদের জন্যও: অন্য মুসলিমের ক্ষতি করতে গোপন বৈঠক চলবে না।"
          },
          {
            "en": "The Sunnah carries the same care into ordinary company. Sahih al-Bukhari 6290 records from 'Abdullah (RA) that the Prophet ﷺ said: when you are three, two should not converse privately apart from the other until you mix with people, because that would grieve him. It is general, not attached to this verse; Ibn Kathir cites the teaching beside 58:10: najwa is from Shaytan, to grieve the believers. The verse's question then comes home: what is said in my corner of the room, and does my greeting mean what it says?",
            "bn": "সাধারণ মেলামেশাতেও সুন্নাহ একই যত্ন শেখায়। সহীহ বুখারী ৬২৯০-এ আবদুল্লাহ (রাঃ) থেকে বর্ণিত, নবী ﷺ বলেছেন: তোমরা তিনজন থাকলে দুজন তৃতীয়জনকে বাদ দিয়ে কানাকানি করবে না, যতক্ষণ না অন্য মানুষের সঙ্গে মিশে যাও, কারণ তাতে সে কষ্ট পাবে। এটি সাধারণ বর্ণনা, এই আয়াতের সঙ্গে যুক্ত নয়। ইবন কাসীর একই শিক্ষা আনেন ৫৮:১০-এর পাশে, যেখানে বলা হয়েছে, নাজওয়া শয়তানের কাজ, মুমিনদের দুঃখ দেওয়ার জন্য। তখন আয়াতের প্রশ্নটা নিজের ঘরে এসে দাঁড়ায়: আমার কোণে বসে কী বলা হয়? আর আমার সালাম কি সত্যিই তা-ই বোঝায়, যা মুখে বলি?"
          }
        ]
      }
    ]
  },
  "58:10": {
    "sections": [
      {
        "h": {
          "en": "Whispering Traced to Its Source",
          "bn": "কানাকানির উৎস কোথায়"
        },
        "p": [
          {
            "en": "Innama an-najwa mina ash-shaytan: najwa, private conferring, is only from Shaytan. The verse does not stand alone. Just before it, 58:9 gives the believers a command: when you confer privately, do not confer in sin, aggression and disobedience to the Messenger, but in righteousness and taqwa. Verse 58:10 now explains what lies behind the forbidden kind and why it was forbidden. The word innama, only, narrows the source to one: this sort of whispering is not neutral talk that happens to go wrong.",
            "bn": "ইন্নামান নাজওয়া মিনাশ শাইতান: নাজওয়া, অর্থাৎ গোপন শলাপরামর্শ, কেবল শয়তানের পক্ষ থেকে। আয়াতটি একা দাঁড়িয়ে নেই। ঠিক আগে ৫৮:৯ আয়াতে মুমিনদের প্রতি নির্দেশ এসেছে: তোমরা গোপনে পরামর্শ করলে গুনাহ, সীমালঙ্ঘন আর রাসূলের নাফরমানির পরামর্শ কোরো না, পরামর্শ করো নেকি ও তাকওয়ার। ৫৮:১০ এখন বলে দিচ্ছে নিষিদ্ধ সেই কানাকানির পেছনে কে আছে, আর কেন তা নিষিদ্ধ হলো। ইন্নামা শব্দটি উৎসকে একটিতে বেঁধে দেয়। এমন ফিসফিসানি নিরীহ আলাপ নয় যা ঘটনাচক্রে খারাপ দিকে মোড় নিয়েছে।"
          },
          {
            "en": "The commentators explain how Shaytan stands behind talk that people themselves speak. Ibn Kathir says it issues from those who confer through Shaytan's enticement and his making it seem attractive. Al-Baghawi and al-Qurtubi gloss mina ash-shaytan as from the adorning of Shaytan. The Muyassar narrows the whispering to secret talk in sin and aggression, and calls it Shaytan's whispering: he makes it look fair and he drives people to it. The speakers are human; the push, in this reading, comes from elsewhere.",
            "bn": "মানুষ নিজের মুখে যে কথা বলে, তার পেছনে শয়তান কীভাবে থাকে, তাফসীরকারেরা তা খুলে বলেন। ইবন কাসীর বলেন, যারা কানাকানি করে, তারা তা করে শয়তানের প্ররোচনায় আর তার সাজিয়ে দেখানোর ফলে। বাগাভী ও কুরতুবী মিনাশ শাইতানের অর্থ করেন: শয়তানের সাজিয়ে তোলা থেকে। মুয়াসসার কানাকানিকে সীমিত করে গুনাহ ও সীমালঙ্ঘনের গোপন আলাপে, আর বলে এটা শয়তানের ওয়াসওয়াসা। সে-ই তা সুন্দর করে দেখায়, সে-ই মানুষকে তাতে ঠেলে দেয়। মুখগুলো মানুষের, কিন্তু এ ব্যাখ্যায় ধাক্কাটা আসে অন্য জায়গা থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Answers to Which Najwa",
          "bn": "কোন নাজওয়া, তিন জবাব"
        },
        "p": [
          {
            "en": "Which najwa is meant? At-Tabari says the people of knowledge differed and records three answers. The first: the hypocrites' conferring with one another. He gives it from Qatadah: the hypocrites used to whisper among themselves, it angered the believers and weighed on them, so Allah sent down this verse about it. He adds a report from Ma'mar in the same vein: when the Muslims saw the hypocrites withdraw to whisper together, it was hard on them, and the verse came down.",
            "bn": "কোন নাজওয়ার কথা বলা হচ্ছে? তাবারী জানান, আলিমরা এ নিয়ে ভিন্নমত পোষণ করেছেন, আর তিনি তিনটি জবাব উল্লেখ করেন। প্রথম জবাব: মুনাফিকদের নিজেদের মধ্যে কানাকানি। এটি তিনি আনেন কাতাদা থেকে। মুনাফিকরা নিজেদের মধ্যে ফিসফিস করত, তাতে মুমিনরা রেগে যেতেন, ব্যাপারটা তাঁদের কাছে ভারী লাগত। তখন আল্লাহ এ নিয়ে আয়াতটি নাযিল করেন। একই সুরে তিনি মা'মারের একটি বর্ণনাও আনেন: মুনাফিকদের আলাদা হয়ে কানাকানি করতে দেখলে মুসলিমদের কষ্ট হতো, তখন আয়াতটি নাযিল হয়।"
          },
          {
            "en": "The second answer comes from Ibn Zayd, whose report of men confiding their needs to the Prophet ﷺ while the land was at war is told in the article on 58:8. At-Tabari's version adds one detail that belongs to this verse: Iblis would come to people and tell them, they are only whispering about matters that have arisen and forces that have been gathered against you. Here the whispering is innocent in itself, and Shaytan's part is the rumour he builds on top of it.",
            "bn": "দ্বিতীয় জবাবটি ইবন যায়দের। যুদ্ধাবস্থার সময় লোকেরা নিজেদের প্রয়োজনের কথা নবী ﷺ-কে একান্তে বলত, তাঁর এ বর্ণনা ৫৮:৮ আয়াতের প্রবন্ধে এসেছে। তাবারীর বর্ণনায় একটি বাড়তি কথা আছে, যা এ আয়াতেরই। ইবলীস লোকদের কাছে এসে বলত: ওরা তো কানাকানি করছে এমন সব ঘটনা নিয়ে যা ঘটে গেছে, আর এমন সব বাহিনী নিয়ে যা তোমাদের বিরুদ্ধে জড়ো করা হয়েছে। এখানে কানাকানিটা নিজে নির্দোষ। শয়তানের কাজ হলো তার উপর গুজবের দালান তোলা।"
          },
          {
            "en": "The third answer moves the najwa into sleep. At-Tabari reports that 'Atiyyah was asked about dreams and said they come in three ranks: one is the whispering of Shaytan, and that is His saying, najwa is only from Shaytan; another is what a man tells himself by day and then sees at night; and another is like being taken by the hand. On this reading the verse speaks of the bad dream that grieves the sleeper when he wakes.",
            "bn": "তৃতীয় জবাব নাজওয়াকে নিয়ে যায় ঘুমের ভেতরে। তাবারী বর্ণনা করেন, আতিয়্যাকে স্বপ্ন সম্পর্কে জিজ্ঞেস করা হলে তিনি বলেন, স্বপ্নের তিনটি স্তর। একটি শয়তানের ওয়াসওয়াসা, আর সেটাই আল্লাহর এ বাণী: নাজওয়া কেবল শয়তানের পক্ষ থেকে। আরেকটি হলো মানুষ দিনে মনে মনে যা ভাবে, রাতে তা-ই দেখে। আর একটি যেন হাত ধরে নিয়ে যাওয়ার মতো। এ পাঠে আয়াতটি সেই মন্দ স্বপ্নের কথা বলছে, যা ঘুম ভাঙার পর মানুষকে বিষণ্ন করে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why At-Tabari Chose the First",
          "bn": "তাবারী কেন প্রথমটি নিলেন"
        },
        "p": [
          {
            "en": "At-Tabari judges the first answer the most correct: the hypocrites' conferring among themselves in sin and aggression. His reason is the order of the passage. Allah had just forbidden such najwa in 58:9, when you confer privately, do not confer in sin and aggression and disobedience to the Messenger; then He told the believers what harm lay in it for them and why He had forbidden it. Coming straight after that prohibition, he says, the verse describes this najwa as belonging to what had been forbidden.",
            "bn": "তাবারী প্রথম জবাবটিকেই সবচেয়ে সঠিক মনে করেন: গুনাহ ও সীমালঙ্ঘন নিয়ে মুনাফিকদের পারস্পরিক কানাকানি। তাঁর যুক্তি অংশটির বিন্যাস। আল্লাহ ঠিক আগে ৫৮:৯ আয়াতে এমন নাজওয়া নিষেধ করেছেন: তোমরা গোপনে পরামর্শ করলে গুনাহ, সীমালঙ্ঘন আর রাসূলের নাফরমানির পরামর্শ কোরো না। তারপর মুমিনদের জানিয়েছেন এতে তাদের কী ক্ষতি আছে আর কেন তিনি তা নিষেধ করেছেন। তাবারী বলেন, নিষেধের ঠিক পরেই আসায় আয়াতটি এই নাজওয়াকে নিষিদ্ধ জিনিসেরই অংশ হিসেবে বর্ণনা করছে।"
          },
          {
            "en": "Al-Qurtubi, without naming reporters, lists what the hypocrites' najwa did to the believers. They imagined that Muslims had been struck in the raiding parties; or the whisperers were joining together to plot against the Muslims; or they would confide in the Prophet ﷺ himself, and the Muslims supposed they were running them down before him. As-Sa'di reads the najwa as the conferring of the believers' enemies about them, with scheming and deceit, and calls it from Shaytan, whose plotting is weak and whose scheming gains nothing.",
            "bn": "কুরতুবী কোনো বর্ণনাকারীর নাম না নিয়ে তালিকা দেন, মুনাফিকদের নাজওয়া মুমিনদের কী করত। মুমিনরা ভাবতেন, অভিযানে যাওয়া মুসলিমরা হয়তো বিপদে পড়েছে। অথবা কানাকানিকারীরা মুসলিমদের বিরুদ্ধে ষড়যন্ত্রে একজোট হচ্ছিল। কখনো তারা স্বয়ং নবী ﷺ-এর সঙ্গে একান্তে কথা বলত, আর মুসলিমরা ভাবতেন তাঁর কাছে তাদের নিন্দা করা হচ্ছে। সা'দী নাজওয়াকে পড়েন মুমিনদের শত্রুদের কানাকানি হিসেবে, যা চলে মুমিনদের নিয়ে, চক্রান্ত আর প্রতারণার সঙ্গে। তিনি বলেন এটা শয়তানের কাজ, যার কৌশল দুর্বল আর যার চক্রান্ত কোনো কাজে আসে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Grief Was the Whole Point",
          "bn": "লক্ষ্য শুধু মন ভাঙা"
        },
        "p": [
          {
            "en": "Li-yahzuna alladhina amanu: so that he may grieve those who believe. Ibn Kathir glosses it as to distress them, and he frames the whole verse around the moment a believer imagines something bad from the whispering he sees. As-Sa'di calls the grief the goal and purpose of the plotting. Taken together, the line describes a harm that works on the heart rather than the body: the whisperers may achieve nothing outside, and still the onlooker goes home heavy with what he thinks they said.",
            "bn": "লি-ইয়াহযুনাল্লাযীনা আমানূ: যাতে সে মুমিনদের দুঃখ দিতে পারে। ইবন কাসীর এর অর্থ করেন: তাদের কষ্ট দেওয়ার জন্য। গোটা আয়াতটিকে তিনি দেখেন সেই মুহূর্তের আলোয়, যখন কোনো মুমিন কানাকানি দেখে তা থেকে খারাপ কিছু আন্দাজ করে বসে। সা'দী বলেন, এই দুঃখটাই সেই চক্রান্তের শেষ লক্ষ্য ও উদ্দেশ্য। দুটো কথা মেলালে বোঝা যায়, এ ক্ষতি শরীরে নয়, মনে লাগে। কানাকানিকারীরা বাইরে হয়তো কিছুই করতে পারল না, তবু দর্শক ঘরে ফেরে ভারী মন নিয়ে, তারা কী বলেছে বলে সে ধরে নিয়েছে তার ভারে।"
          },
          {
            "en": "That is why the commentators read the verse as easing a burden as much as condemning a wrong. At-Tabari closes his comment on it by saying the believers should not grieve at the hypocrites' conferring or at whoever schemes against them by it. The anxiety itself is the trap, so refusing to carry it is already a kind of victory. The verse names the purpose of the whispering so that whoever it targets can see it for what it is and decline what it was meant to do.",
            "bn": "তাই তাফসীরকারেরা আয়াতটিকে যেমন নিন্দা হিসেবে পড়েন, তেমনি বোঝা হালকা করার কথা হিসেবেও পড়েন। তাবারী তাঁর আলোচনা শেষ করেন এই বলে যে মুমিনরা মুনাফিকদের কানাকানিতে কিংবা যে এর মাধ্যমে তাদের বিরুদ্ধে কৌশল করে, তার কারণে দুঃখ পাবে না। উদ্বেগটাই আসল ফাঁদ, তাই সেটা বহন করতে অস্বীকার করাই এক ধরনের জয়। আয়াতটি কানাকানির উদ্দেশ্য খুলে বলে দেয়, যাতে যাকে লক্ষ্য করে তা করা হচ্ছে, সে তা চিনতে পারে এবং যে কাজের জন্য তা করা হয়েছিল, সে কাজ হতে না দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Harm Without His Leave",
          "bn": "তাঁর অনুমতি ছাড়া ক্ষতি নেই"
        },
        "p": [
          {
            "en": "Wa laysa bi-darrihim shay'an illa bi-idhni Allah: and it will not harm them at all, except by Allah's leave. What is the it? At-Tabari and al-Qurtubi take the conferring itself as the subject. Al-Baghawi does too, then adds under it is said that the subject is Shaytan: he will not harm them at all. Both readings arrive at the same comfort. Whether the danger is the whisper or the one who prompts it, neither reaches a believer except by the leave that only Allah gives.",
            "bn": "ওয়া লাইসা বিদাররিহিম শাইআন ইল্লা বিইযনিল্লাহ: আর আল্লাহর অনুমতি ছাড়া তা তাদের কোনো ক্ষতিই করতে পারে না। এখানে তা মানে কী? তাবারী ও কুরতুবী কানাকানিকেই কর্তা ধরেন। বাগাভীও তাই ধরেন, তারপর 'বলা হয়' বলে আরেকটি মত যোগ করেন: কর্তা শয়তান, সে তাদের কোনো ক্ষতিই করতে পারবে না। দুই পাঠই একই সান্ত্বনায় পৌঁছায়। বিপদ কানাকানি হোক বা যে তাতে উসকানি দেয় সে হোক, আল্লাহর অনুমতি ছাড়া কোনোটিই মুমিনের কাছে পৌঁছাতে পারে না।"
          },
          {
            "en": "On idhn, leave, the glosses differ in emphasis. At-Tabari says by Allah's decree and qadar. The Muyassar and al-Qurtubi say by His will; al-Qurtubi adds, under it is said, by His knowledge, and from Ibn Abbas (RA), by His command. As-Sa'di grounds the clause in a promise: Allah has promised the believers sufficiency and victory over their enemies. However much Allah's enemies confer and plot, he says, the harm returns on themselves, and he cites 35:43 for it; nothing reaches the believers except what Allah has decreed.",
            "bn": "ইযন, অর্থাৎ অনুমতি, শব্দের ব্যাখ্যায় জোর পড়ে ভিন্ন ভিন্ন জায়গায়। তাবারী বলেন, আল্লাহর ফয়সালা ও তাকদীর অনুযায়ী। মুয়াসসার ও কুরতুবী বলেন, তাঁর ইচ্ছায়। কুরতুবী 'বলা হয়' বলে যোগ করেন: তাঁর জ্ঞানে। আর ইবন আব্বাস (রাঃ) থেকে আনেন: তাঁর আদেশে। সা'দী বাক্যটির ভিত্তি খোঁজেন একটি প্রতিশ্রুতিতে। আল্লাহ মুমিনদের প্রতিশ্রুতি দিয়েছেন, তিনিই তাদের জন্য যথেষ্ট হবেন এবং শত্রুর বিরুদ্ধে সাহায্য করবেন। তিনি বলেন, আল্লাহর শত্রুরা যত কানাকানি আর চক্রান্তই করুক, তার ক্ষতি ফিরে আসে তাদের নিজেদের উপর, আর এর পক্ষে তিনি ৩৫:৪৩ উল্লেখ করেন। আল্লাহ যা নির্ধারণ করেছেন, তা ছাড়া কিছুই মুমিনদের ক্ষতি করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Leaning the Whole Weight",
          "bn": "পুরো ভার তাঁর উপর"
        },
        "p": [
          {
            "en": "Wa 'ala Allahi fal-yatawakkali al-mu'minun: and upon Allah let the believers rely. The Muyassar reads it as upon Allah alone, and on no one else. At-Tabari reads it as reliance in all their affairs, and adds that the hypocrites' conferring will not harm them as long as their Lord guards them. Ibn Kathir turns it into a practice: whoever senses any of this should seek refuge in Allah and rely on Him, for nothing will harm him, by Allah's leave.",
            "bn": "ওয়া আলাল্লাহি ফালইয়াতাওয়াক্কালিল মু'মিনূন: আর মুমিনরা যেন আল্লাহর উপরই ভরসা করে। মুয়াসসারের পাঠে: একমাত্র আল্লাহর উপর, আর কারও উপর নয়। তাবারীর পাঠে এ ভরসা তাদের সব কাজে। তিনি যোগ করেন, রব যতক্ষণ তাদের হেফাজত করেন, ততক্ষণ মুনাফিকদের কানাকানি তাদের ক্ষতি করতে পারে না। ইবন কাসীর একে একটি আমলে রূপ দেন: যে এর কিছু টের পায়, সে আল্লাহর কাছে আশ্রয় চাক আর তাঁর উপর ভরসা করুক, কারণ আল্লাহর অনুমতিতে কিছুই তার ক্ষতি করবে না।"
          },
          {
            "en": "Al-Qurtubi describes tawakkul as handing every affair to Allah, entrusting all concerns to His help, and seeking refuge in Him from Shaytan and from every evil. He then explains why the whispering exists at all: Allah Himself gave Shaytan power over people through whisperings, as a trial and a test for the servant, and had He willed He would have turned it away from him. As-Sa'di ends on the reward of reliance: whoever relies on Allah, He suffices him and takes charge of his religion and his world.",
            "bn": "কুরতুবীর বর্ণনায় তাওয়াক্কুল মানে নিজের সব বিষয় আল্লাহর হাতে সঁপে দেওয়া, সব কাজ তাঁর সাহায্যের উপর ছেড়ে দেওয়া, আর শয়তান ও সব অনিষ্ট থেকে তাঁর কাছে আশ্রয় চাওয়া। তারপর তিনি বলেন, ওয়াসওয়াসা আদৌ কেন আছে। আল্লাহই শয়তানকে ওয়াসওয়াসার মাধ্যমে মানুষের উপর চড়াও হওয়ার সুযোগ দিয়েছেন, বান্দার জন্য পরীক্ষা ও যাচাই হিসেবে। তিনি চাইলে তাকে বান্দা থেকে ফিরিয়ে দিতে পারতেন। সা'দী শেষ করেন ভরসার পুরস্কার দিয়ে: যে আল্লাহর উপর ভরসা করে, আল্লাহ তার জন্য যথেষ্ট হন, আর তার দ্বীন ও দুনিয়ার ভার নিজে নেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Leaning Away From One",
          "bn": "একজনকে রেখে দুজনের আলাপ"
        },
        "p": [
          {
            "en": "Ibn Kathir notes that the Sunnah also forbids conferring privately where it hurts a believer, and al-Qurtubi devotes his second discussion of this verse to the same teaching. Both cite the hadith of Ibn Mas'ud (RA), which Ibn Kathir says the two Sahihs collected; its full wording from Sahih al-Bukhari 6290 is quoted in the article on 58:8. Neither the commentators nor the hadith collections present these reports as the occasion of this verse. They are general teachings, placed beside it because they share its concern.",
            "bn": "ইবন কাসীর বলেন, যেখানে গোপন আলাপে কোনো মুমিন কষ্ট পায়, সেখানে সুন্নাহও তা নিষেধ করেছে। কুরতুবী এ আয়াতের দ্বিতীয় আলোচনাটি এই শিক্ষাকেই দেন। দুজনেই ইবন মাসঊদ (রাঃ)-এর হাদীস উল্লেখ করেন, যা ইবন কাসীরের ভাষায় দুই সহীহ গ্রন্থেই আছে। সহীহ বুখারী ৬২৯০ থেকে তার পূর্ণ ভাষ্য ৫৮:৮ আয়াতের প্রবন্ধে উদ্ধৃত হয়েছে। তাফসীরকারেরা বা হাদীস সংকলকেরা কেউই এ বর্ণনাগুলোকে এ আয়াতের শানে নুযূল হিসেবে পেশ করেননি। এগুলো সাধারণ শিক্ষা, এক উদ্বেগ থেকে আসায় আয়াতের পাশে রাখা।"
          },
          {
            "en": "The same teaching comes from Ibn 'Umar (RA). Sahih Muslim 2183 records it through Malik, from Nafi', from Ibn 'Umar: Allah's Messenger ﷺ said, \"When there are three (persons), two should not converse secretly between themselves to the exclusion of the (third) one.\" Muslim adds several other chains to Nafi' with the same meaning, without spelling out their wording. Ibn Kathir and al-Baghawi relay, through 'Abd ar-Razzaq, a longer version from Ibn 'Umar; since the text read does not give its extra words, they are not quoted here.",
            "bn": "একই শিক্ষা এসেছে ইবন উমার (রাঃ) থেকেও। সহীহ মুসলিম ২১৮৩ তা বর্ণনা করেছে মালিক থেকে, নাফি' থেকে, ইবন উমার থেকে। আল্লাহর রাসূল ﷺ বলেছেন: \"যখন তিনজন থাকে, তখন একজনকে বাদ দিয়ে দুজন যেন গোপনে কথা না বলে।\" (আমাদের অনুবাদ) মুসলিম নাফি' পর্যন্ত আরও কয়েকটি সনদ যোগ করেন, যেগুলোর অর্থ একই, তবে ভাষ্য আলাদা করে দেননি। ইবন কাসীর ও বাগাভী আবদুর রাযযাকের সূত্রে ইবন উমার থেকে একটি দীর্ঘতর ভাষ্য বর্ণনা করেন। যে পাঠ আমরা দেখেছি তাতে সেই বাড়তি শব্দগুলো নেই, তাই এখানে তা উদ্ধৃত করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Qurtubi on Where It Stops",
          "bn": "নিষেধের সীমা, কুরতুবীর চোখে"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws the limit of the ban from the phrase until you mix with people in Ibn Mas'ud's (RA) wording: the prohibition ends once the third person has someone else to talk to. He illustrates it with Ibn 'Umar (RA), from the Muwatta': Ibn 'Umar was talking with one man when another came wanting a private word. He did not confide in him until he had called a fourth man, then told him and the first man to step back, and spoke privately with the one who had asked.",
            "bn": "ইবন মাসঊদ (রাঃ)-এর ভাষ্যে আছে, যতক্ষণ না তোমরা অন্য লোকদের সঙ্গে মিশে যাও। কুরতুবী এ কথা থেকেই নিষেধের সীমা টানেন। তৃতীয়জন কথা বলার মতো অন্য কাউকে পেয়ে গেলে নিষেধ আর থাকে না। এর উদাহরণ তিনি দেন মুয়াত্তা থেকে, ইবন উমার (রাঃ)-এর ঘটনা দিয়ে। ইবন উমার একজনের সঙ্গে কথা বলছিলেন, এমন সময় আরেকজন এসে একান্তে কিছু বলতে চাইল। তিনি চতুর্থ একজনকে ডেকে আনার আগে তার সঙ্গে গোপনে কথা বলেননি। তারপর ওই চতুর্থজন আর প্রথম লোকটিকে একটু সরে যেতে বললেন, এবং যে একান্তে কথা চেয়েছিল তার সঙ্গে কথা বললেন।"
          },
          {
            "en": "He then explains the reason given in the wording, because it would grieve him. The third person may suppose he is being spoken of unkindly, or that they did not think him worthy to share their talk, and other such promptings of Shaytan and of the self. All of it comes from his being left alone. So, al-Qurtubi argues, every number is the same: four should not confer apart from one, nor ten, nor a thousand, and with a crowd the hurt is more likely. Three is named because it is the first number where this can happen.",
            "bn": "তারপর তিনি ভাষ্যে দেওয়া কারণটি ব্যাখ্যা করেন: কারণ এটা তাকে কষ্ট দেবে। তৃতীয়জন ভাবতে পারে, তাকে নিয়ে অপছন্দের কিছু বলা হচ্ছে। কিংবা ভাবতে পারে, ওরা তাকে নিজেদের আলাপে শরিক করার যোগ্য মনে করেনি। শয়তানের এমন আরও কুমন্ত্রণা আর মনের নানা কথা আসে। এর সবই আসে তার একা পড়ে যাওয়া থেকে। তাই কুরতুবীর যুক্তি, সব সংখ্যাই সমান। চারজন একজনকে বাদ দিয়ে কানাকানি করবে না, দশজনও না, এক হাজারজনও না। বড় দলে বরং কষ্টটা আরও বেশি লাগার কথা। তিনজনের কথা বলা হয়েছে, কারণ এটাই প্রথম সংখ্যা যেখানে ব্যাপারটা ঘটতে পারে।"
          },
          {
            "en": "On how far the rule reaches, al-Qurtubi records a difference. The apparent sense of the hadith covers all times and situations, and that, he says, was the view of Ibn 'Umar, Malik and the majority, whether the private talk concerns something recommended, permitted or obligatory, since the grief comes either way. Some held it belonged to early Islam, when hypocrites would confer apart from believers, and lapsed once Islam spread. Others restricted it to journeys, where a man cannot trust his companion and no help is near. The views are kept here as he gives them.",
            "bn": "নিয়মটি কতদূর পর্যন্ত প্রযোজ্য, এ নিয়ে কুরতুবী মতভেদ উল্লেখ করেন। হাদীসের বাহ্যিক অর্থ সব সময় ও সব অবস্থাকে শামিল করে। তিনি বলেন, এটাই ইবন উমার, মালিক ও অধিকাংশ আলিমের মত। গোপন আলাপের বিষয় মুস্তাহাব, মুবাহ বা ওয়াজিব, যা-ই হোক, কষ্টটা তো লাগেই। কেউ কেউ মনে করেছেন, এটা ছিল ইসলামের শুরুর যুগের বিধান, যখন মুনাফিকরা মুমিনদের বাদ দিয়ে কানাকানি করত। ইসলাম ছড়িয়ে পড়ার পর তা আর থাকেনি। আবার কারও মতে এটা কেবল সফরের জন্য, যেখানে মানুষ সঙ্গীকে ভরসা করতে পারে না আর কাছে সাহায্যকারী থাকে না। মতগুলো এখানে রাখা হলো যেমন তিনি দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Both Sides of the Huddle",
          "bn": "জটলার দুই পাশ"
        },
        "p": [
          {
            "en": "This needs saying plainly. The reports above describe hypocrites and enemies in Madinah in the Prophet's ﷺ lifetime, and the verse describes what the text describes. It licenses nothing against any living person or community. It gives no one leave to call a neighbour a hypocrite, to treat a quiet conversation as a conspiracy, or to read Shaytan's hand into talk nobody has actually heard. The commentators read the verse as easing the believer's fear, not as feeding his suspicion.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। ওপরের বর্ণনাগুলো নবী ﷺ-এর জীবদ্দশায় মদীনার মুনাফিক ও শত্রুদের কথা বলে। আয়াতটি সেটুকুই বর্ণনা করে, যা তার পাঠে আছে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। প্রতিবেশীকে মুনাফিক বলার, নিচু গলার আলাপকে ষড়যন্ত্র ধরে নেওয়ার, কিংবা না-শোনা কথার ভেতরে শয়তানের হাত খোঁজার অধিকার এ আয়াত কাউকে দেয় না। তাফসীরকারেরা আয়াতটি পড়েছেন মুমিনের ভয় কমানোর কথা হিসেবে, তার সন্দেহ বাড়ানোর কথা হিসেবে নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an, commenting on 58:9 and 58:10 together, says it is the purpose of a private conference that decides what it is, so believers may confer in private for good ends. The verse thus speaks to both sides of the huddle. To whoever is whispering it says: check whose work you are doing, and whether someone beside you is being left out. To whoever is left outside it says: the whisper cannot touch you except by Allah's leave, so hand the worry to Him and go on.",
            "bn": "মাআরিফুল কুরআন ৫৮:৯ ও ৫৮:১০ আয়াত একসঙ্গে আলোচনা করে বলে, কোনো গোপন বৈঠক কেমন, তা ঠিক করে তার উদ্দেশ্য। তাই ভালো উদ্দেশ্যে মুমিনরা গোপনে পরামর্শ করতে পারে। এভাবে আয়াতটি জটলার দুই পাশের মানুষকেই কিছু বলে। যে ফিসফিস করছে, তাকে বলে: দেখুন, আপনি কার কাজ করে দিচ্ছেন, আর পাশে কেউ বাদ পড়ে যাচ্ছে কি না। আর যে বাইরে রয়ে গেল, তাকে বলে: আল্লাহর অনুমতি ছাড়া ওই ফিসফিসানি আপনাকে ছুঁতেও পারবে না, তাই দুশ্চিন্তাটা তাঁর হাতে দিয়ে নিজের পথে চলুন।"
          }
        ]
      }
    ]
  },
  "58:11": {
    "sections": [
      {
        "h": {
          "en": "Room Asked, Room Given",
          "bn": "জায়গা ছাড়া, জায়গা পাওয়া"
        },
        "p": [
          {
            "en": "Ya ayyuha alladhina amanu idha qila lakum tafassahu fi al-majalisi fa-fsahu yafsahi Allahu lakum: O you who believe, when you are told to make room in the gatherings, then make room; Allah will make room for you. At-Tabari glosses tafassahu as spread out, from the phrase makan fasih, a wide place. The request, the command and the promise share a single root. What is asked for, what is given and what Allah gives back are all the same thing: space.",
            "bn": "ইয়া আইয়ুহাল্লাযীনা আমানূ ইযা কীলা লাকুম তাফাসসাহূ ফিল মাজালিসি ফাফসাহূ ইয়াফসাহিল্লাহু লাকুম: হে মুমিনগণ, মজলিসে যখন তোমাদের জায়গা করে দিতে বলা হয়, তখন জায়গা করে দাও; আল্লাহ তোমাদের জন্য জায়গা করে দেবেন। তাবারীর ব্যাখ্যায় তাফাসসাহূ মানে ছড়িয়ে বসা। প্রশস্ত জায়গাকে আরবিতে বলে মাকান ফাসীহ, শব্দটি সেখান থেকেই। অনুরোধ, হুকুম আর প্রতিশ্রুতি, সবই একই মূল শব্দ থেকে। যা চাওয়া হয়, যা দেওয়া হয়, আর আল্লাহ যা ফিরিয়ে দেন, সবই জায়গা।"
          },
          {
            "en": "Al-Qurtubi ties this verse to the false greeting of 58:8. After blaming that, he says, Allah added good manners in sitting with the Messenger ﷺ, so that the gathering would not be made narrow for him, and told the Muslims to be tender with each other and make room, until all could hear him and see him. As-Sa'di describes the ordinary case. Someone in a gathering, or someone arriving, needs space; giving it meets his need and does the person sitting no harm at all.",
            "bn": "কুরতুবী আয়াতটিকে জুড়ে দেন ৫৮:৮ আয়াত আর তার বিকৃত সালামের সঙ্গে। তাঁর কথায়, সেই আচরণের নিন্দার পর আল্লাহ শেখালেন রাসূল ﷺ-এর সঙ্গে বসার আদব, যেন তাঁর মজলিস তাঁর জন্য সংকীর্ণ হয়ে না যায়। মুসলিমদের বললেন পরস্পরের প্রতি দরদি হতে, জায়গা করে দিতে, যাতে সবাই তাঁর কথা শুনতে পায়, তাঁকে দেখতে পায়। সা'দী বলেন সাধারণ অবস্থার কথা। মজলিসের কেউ, বা নতুন আসা কেউ, একটু জায়গা চায়। জায়গা দিলে তার প্রয়োজন মেটে, আর যে বসে আছে তার কোনো ক্ষতিই হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Gathering or Many",
          "bn": "এক মজলিস, নাকি সব"
        },
        "p": [
          {
            "en": "Readers recite the word in two ways. 'Asim and a few others read al-majalis, gatherings; the rest read al-majlis, the gathering. At-Tabari prefers the singular, since the body of readers agrees on it. Al-Baghawi hears in the plural that each person there has a seat of his own, and in the singular the Prophet's ﷺ gathering. Al-Qurtubi allows the singular to stand for the whole kind. Both readings are received, and neither by itself says which gathering is meant.",
            "bn": "শব্দটি দুই রকম পড়া হয়। আসিম ও আরও কয়েকজন পড়েন আল-মাজালিস, অর্থাৎ মজলিসগুলো; বাকিরা পড়েন আল-মাজলিস, অর্থাৎ মজলিস। তাবারী একবচনটি বেছে নেন, কারণ কারীদের বড় দল এতে একমত। বহুবচনে বাগাভী শোনেন, সেখানে প্রত্যেকের নিজের আসন আছে; আর একবচনে বোঝেন নবী ﷺ-এর মজলিস। কুরতুবীর মতে একবচন দিয়েও সব মজলিস বোঝানো যেতে পারে। দুটি কিরাআতই গৃহীত, আর শুধু কিরাআত দিয়ে ঠিক হয় না কোন মজলিসের কথা বলা হচ্ছে।"
          },
          {
            "en": "On that the early voices part. Mujahid, Qatadah and Ibn Zayd, in at-Tabari, say it was the Prophet's ﷺ gathering; when people saw someone coming, Qatadah explains, they were loath to part with their places beside him. Ibn 'Abbas (RA) says it is the gathering for battle, and al-Baghawi names Abu al-'Aliyah, al-Qurazi and al-Hasan for this: a man would come to the row asking for room, and they would refuse him out of eagerness to fight and longing for martyrdom. Ad-Dahhak names both places.",
            "bn": "এখানেই প্রথম যুগের মুফাসসিরদের মত আলাদা হয়ে যায়। তাবারীর বর্ণনায় মুজাহিদ, কাতাদা ও ইবন যায়দ বলেন, এ ছিল নবী ﷺ-এর মজলিস। কাতাদা বুঝিয়ে বলেন, কাউকে আসতে দেখলে তাঁর পাশের জায়গাটুকু ছাড়তে লোকের মন চাইত না। ইবন আব্বাস (রাঃ) বলেন, এ হলো যুদ্ধের মজলিস। বাগাভী এ মতে নাম নেন আবুল আলিয়া, কুরাযী ও হাসানের: কেউ কাতারে এসে জায়গা চাইত, আর লড়াইয়ের আগ্রহে, শাহাদাতের আকাঙ্ক্ষায় অন্যরা তাকে জায়গা দিত না। দাহহাক দুই জায়গার কথাই বলেন।"
          },
          {
            "en": "At-Tabari declines to choose. Allah did not single out the Prophet's ﷺ gathering over the gathering for battle, he says, and both are called a majlis, so the command covers both. Al-Qurtubi goes wider and calls this the sound view: the verse is general for every gathering in which Muslims meet for good and for reward, be it of battle, of remembrance or of a Friday. He adds a limit: a person makes room for his brother as long as it does not harm him and force him out of his own place.",
            "bn": "তাবারী কোনো পক্ষ নেন না। তিনি বলেন, আল্লাহ যুদ্ধের মজলিস বাদ দিয়ে শুধু নবী ﷺ-এর মজলিসের কথা বলেননি। দুটোকেই মজলিস বলা হয়, তাই হুকুমটি দুই জায়গাতেই খাটে। কুরতুবী আরও প্রশস্ত অর্থ নেন, আর সেটিকেই সঠিক বলেন: কল্যাণ ও সওয়াবের জন্য মুসলিমরা যেখানেই একত্র হয়, সেই সব মজলিসের জন্য আয়াতটি সাধারণ, তা যুদ্ধের হোক, জিকিরের হোক বা জুমার দিনের। সঙ্গে সীমাও বলে দেন: মানুষ ভাইকে জায়গা দেবে ততক্ষণ, যতক্ষণ তার নিজের কষ্ট না হয় আর চাপে পড়ে নিজের জায়গাটাই ছাড়তে না হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Guarding a Place Beside Him",
          "bn": "তাঁর পাশের জায়গাটুকু আগলে রাখা"
        },
        "p": [
          {
            "en": "Ibn Zayd, in at-Tabari, lets us hear the request itself. A man would come to the Prophet's ﷺ gathering and say: make room for me, may Allah have mercy on you. Each one there held on to his nearness to Allah's Messenger ﷺ. So Allah commanded them to make room, Ibn Zayd says, and saw that it was better for them. What they were guarding was a good thing, closeness to him. The command asks them to let one more person share it.",
            "bn": "তাবারীর বর্ণনায় ইবন যায়দ অনুরোধটুকুই শুনিয়ে দেন। নবী ﷺ-এর মজলিসে কেউ এসে বলতেন: আমাকে একটু জায়গা দিন, আল্লাহ আপনাদের রহম করুন। কিন্তু আল্লাহর রাসূল ﷺ-এর কাছের জায়গাটুকু কেউ ছাড়তে চাইতেন না। ইবন যায়দ বলেন, তাই আল্লাহ তাঁদের জায়গা করে দেওয়ার হুকুম দিলেন, আর দেখলেন এটাই তাঁদের জন্য ভালো। তাঁরা যা আগলে রাখছিলেন তা ভালো একটি জিনিস, তাঁর নৈকট্য। হুকুমটি চায়, আরও একজন যেন তার ভাগ পায়।"
          },
          {
            "en": "One report adds a day and a place. Ibn Kathir relays it from Muqatil ibn Hayyan, as Ibn Abi Hatim recorded it, and al-Baghawi and al-Qurtubi bring Muqatil's account too. Its subject is a crowded Friday in the Suffah and seats for the men of Badr. None of the three gives it a grading, so only its subject is named here, and nothing is built on it.",
            "bn": "একটি বর্ণনা এর সঙ্গে একটি দিন আর একটি জায়গা যোগ করে। ইবন কাসীর এটি আনেন মুকাতিল ইবন হাইয়ান থেকে, ইবন আবী হাতিমের সংকলনের সূত্রে; বাগাভী ও কুরতুবীও মুকাতিলের বর্ণনাটি আনেন। এর বিষয় সুফফায় ভিড়ের এক জুমার দিন, আর বদরের সাহাবীদের বসার জায়গা। তিনজনের কেউই বর্ণনাটির মান বলেননি। তাই এখানে শুধু বিষয়টুকু বলা হলো, এর উপর কিছু দাঁড় করানো হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Seat Not Yours to Claim",
          "bn": "যে আসন আপনার নয়"
        },
        "p": [
          {
            "en": "Ibn Kathir, al-Baghawi and al-Qurtubi all place a hadith of Ibn 'Umar (RA) beside the verse. Sahih al-Bukhari (6270) has it in these words: \"The Prophet (ﷺ) forbade that a man should be made to get up from his seat so that another might sit on it, but one should make room and spread out. Ibn `Umar disliked that a man should get up from his seat and then somebody else sit at his place.\" The Arabic for make room here is tafassahu, the very word of the verse, though none of the three calls the hadith its occasion.",
            "bn": "ইবন কাসীর, বাগাভী ও কুরতুবী, তিনজনই আয়াতের পাশে ইবন উমার (রাঃ)-এর একটি হাদীস রাখেন। সহীহ বুখারীতে (৬২৭০) তার ভাষ্য: \"নবী ﷺ নিষেধ করেছেন, কাউকে তার আসন থেকে উঠিয়ে দিয়ে সেখানে আরেকজন বসবে; বরং তোমরা জায়গা করে দাও, ছড়িয়ে বসো। আর ইবন উমার অপছন্দ করতেন যে, কেউ নিজের আসন থেকে উঠে যাবে, তারপর তার জায়গায় আরেকজনকে বসানো হবে।\" (আমাদের অনুবাদ) জায়গা করে দেওয়ার আরবি শব্দটি এখানে তাফাসসাহূ, ঠিক আয়াতের শব্দ। তবে তিনজনের কেউই হাদীসটিকে আয়াত নাযিলের কারণ বলেননি।"
          },
          {
            "en": "The verse speaks to those already seated, and the hadith to the one who arrives: he may ask for room, but he may not empty a place for himself. Sahih Muslim has the same from Jabir (RA) about Friday (2178), and adds that Ibn 'Umar (RA) would not sit where a man had stood up for him (2177). From Abu Hurayrah (RA) it reports that whoever leaves his seat and returns to it has more right to it (2179). Whether to rise in honour of someone who comes in is a separate question, and Ibn Kathir reports that jurists differ over it.",
            "bn": "আয়াতের কথা যারা আগে থেকে বসে আছে তাদের সঙ্গে, আর হাদীসের কথা সেই একজনের সঙ্গে যে পরে এল। সে জায়গা চাইতে পারে, কিন্তু নিজের জন্য কাউকে উঠিয়ে দিতে পারে না। সহীহ মুসলিমে জাবির (রাঃ) থেকে জুমার দিন নিয়ে একই কথা এসেছে (২১৭৮)। সেখানে আছে, কেউ ইবন উমার (রাঃ)-এর জন্য উঠে দাঁড়ালে তিনি সে জায়গায় বসতেন না (২১৭৭)। আবু হুরায়রা (রাঃ) থেকে আছে, যে নিজের আসন ছেড়ে উঠে আবার ফিরে আসে, সেই আসনে তার হকই বেশি (২১৭৯)। কেউ এলে সম্মানে উঠে দাঁড়ানো যাবে কি না, সেটা আলাদা প্রশ্ন। ইবন কাসীর বলেন, এ নিয়ে ফকীহদের মতভেদ আছে।"
          },
          {
            "en": "Ma'arif al-Qur'an notices that the verse says when you are told, without saying who does the telling. The latecomer is ruled out by the hadith, so it gives the word to the host, or whoever runs the gathering. He may ask some guests to give up their places, but courteously, when they will lose nothing by it, and with care that nobody feels belittled. Like Ibn Kathir, it adds another courtesy: a newcomer does not come between two people sitting together without their leave, a hadith which at-Tirmidhi (2752) grades hasan sahih.",
            "bn": "মাআরিফুল কুরআন খেয়াল করে, আয়াত বলছে যখন তোমাদের বলা হয়, কিন্তু কে বলবে তা বলেনি। হাদীস অনুযায়ী পরে আসা লোকটির সে অধিকার নেই। তাই কথাটা বলার ভার পড়ে মেজবানের, বা যিনি মজলিস চালাচ্ছেন তাঁর উপর। তিনি কিছু অতিথিকে জায়গা ছাড়তে বলতে পারেন। তবে বলতে হবে ভদ্রভাবে, যখন তাঁদের কোনো লোকসান হবে না, আর খেয়াল রাখতে হবে কেউ যেন ছোট বোধ না করেন। ইবন কাসীরের মতো এখানেও আরেকটি আদব আছে: পাশাপাশি বসা দুজনের মাঝখানে তাঁদের অনুমতি ছাড়া কেউ ঢুকবে না। এ হাদীসকে তিরমিযী (২৭৫২) হাসান সহীহ বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Room That Comes Back",
          "bn": "যে জায়গা ফিরে আসে"
        },
        "p": [
          {
            "en": "Yafsahi Allahu lakum: Allah will make room for you. Where? In your dwellings in Paradise, says at-Tabari, and al-Baghawi says He will widen Paradise for you and the sittings in it. Al-Qurtubi opens with your graves, then passes on two more answers: your hearts, or ease in this world and the next. Ma'arif al-Qur'an speaks first of the Hereafter, then adds that room may well be made in this life also. The verse names no place, and the answers run from the grave to Paradise.",
            "bn": "ইয়াফসাহিল্লাহু লাকুম: আল্লাহ তোমাদের জন্য জায়গা করে দেবেন। কোথায়? তাবারী বলেন, জান্নাতে তোমাদের ঘরে। বাগাভী বলেন, জান্নাত আর তার মজলিসগুলো তিনি তোমাদের জন্য প্রশস্ত করবেন। কুরতুবী প্রথমে বলেন কবরের কথা, তারপর আনেন আরও দুটি মত: অন্তরে প্রশস্ততা, কিংবা দুনিয়া ও আখিরাতে প্রশস্ততা। মাআরিফুল কুরআন আগে আখিরাতের কথা বলে, তারপর যোগ করে, এই জীবনেও সে জায়গা মিলতে পারে। আয়াত কোনো জায়গার নাম নেয়নি, আর উত্তরগুলো ছড়িয়ে আছে কবর থেকে জান্নাত পর্যন্ত।"
          },
          {
            "en": "Ibn Kathir explains why the promise echoes the command: the reward is of the same kind as the deed. As-Sa'di says the same. Ibn Kathir also recalls the three men of Sahih al-Bukhari (66), who came while the Prophet ﷺ sat in the mosque with people around him. One found a gap in the circle and sat there, one sat behind, and the third went away. Of the first, the Prophet ﷺ said that he turned to Allah for shelter, and Allah gave him shelter.",
            "bn": "প্রতিশ্রুতিটা হুকুমের মতোই শোনায় কেন, ইবন কাসীর তা বুঝিয়ে দেন: কাজ যেমন, প্রতিদানও তেমন। সা'দীও তা-ই বলেন। ইবন কাসীর সহীহ বুখারীর (৬৬) সেই তিনজনের কথাও আনেন। নবী ﷺ মসজিদে লোকজন নিয়ে বসে ছিলেন, এমন সময় তাঁরা এলেন। একজন বৃত্তের ভেতরে একটু ফাঁক পেয়ে বসে পড়লেন, একজন বসলেন পেছনে, আর অন্যজন চলে গেলেন। প্রথমজন সম্পর্কে নবী ﷺ বললেন, সে আল্লাহর কাছে আশ্রয় নিয়েছে, আল্লাহও তাকে আশ্রয় দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Rise, but Rise to What",
          "bn": "উঠুন, কিন্তু কিসের দিকে"
        },
        "p": [
          {
            "en": "Wa-idha qila unshuzu fa-nshuzu: and when you are told to rise, then rise. Al-Qurtubi takes the word back to nashz, ground that stands up from what surrounds it; the verb is used of someone who lifts himself from his place and moves aside. Nafi', Ibn 'Amir and 'Asim recite unshuzu, with a u, and the rest inshizu, with an i. At-Tabari calls both well known, two forms of speech like ya'kufun and ya'kifun, and says that whichever of them a reciter reads, he is right.",
            "bn": "ওয়া ইযা কীলানশুযূ ফানশুযূ: আর যখন বলা হয় উঠে যাও, তখন উঠে যাও। কুরতুবী শব্দটির গোড়া খোঁজেন নাশয শব্দে, যার মানে আশপাশের চেয়ে উঁচু হয়ে থাকা জমি। কেউ নিজের জায়গা থেকে উঠে সরে গেলে এই ক্রিয়া ব্যবহার হয়। নাফি', ইবন আমির ও আসিম পড়েন উনশুযূ, শিন অক্ষরে পেশ দিয়ে; বাকিরা পড়েন ইনশিযূ, যের দিয়ে। তাবারী বলেন দুটিই সুপরিচিত, ইয়াকুফূন ও ইয়াকিফূনের মতো ভাষার দুই রূপ। পাঠক যেটিই পড়ুক, সে ঠিক।"
          },
          {
            "en": "Rise to what? To good and to prayer, says Ibn 'Abbas (RA) in at-Tabari. To every good, says Mujahid: fighting an enemy, enjoining what is right, or any other claim that is due. When you are called to good, answer, says Qatadah. Al-Hasan places all of it in battle, and ad-Dahhak ties this part to the call to prayer. Ibn Zayd keeps it in the Prophet's ﷺ house: each visitor wanted to be the last to leave him, but he had needs of his own, so when told to go they were to go. Ibn Kathir compares 24:28.",
            "bn": "উঠবে কিসের জন্য? তাবারীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, কল্যাণ আর নামাজের জন্য। মুজাহিদ বলেন, সব কল্যাণের জন্য: শত্রুর সঙ্গে লড়াই, সৎকাজের আদেশ, বা অন্য যেকোনো হক। কাতাদা বলেন, কল্যাণের দিকে ডাকা হলে সাড়া দাও। হাসান পুরোটাই নেন যুদ্ধের অর্থে, আর দাহহাক এ অংশ জোড়েন নামাজের আযানের সঙ্গে। ইবন যায়দ কথাটা রাখেন নবী ﷺ-এর ঘরে। প্রত্যেকে চাইত তাঁর কাছ থেকে সবার শেষে বের হতে, অথচ তাঁর নিজেরও প্রয়োজন ছিল। তাই যেতে বলা হলে যেন তারা চলে যায়। ইবন কাসীর এর সঙ্গে মেলান ২৪:২৮ আয়াত।"
          },
          {
            "en": "At-Tabari and al-Qurtubi both lean to the widest of these. The command is general, at-Tabari argues, so it takes in every rising to good unless something binding narrows it, and al-Qurtubi calls Qatadah's answer sound because it covers all. As-Sa'di describes the everyday form: when a need comes up, be quick to leave your place, so that the good in it is secured. Al-Baghawi passes on a sense closer still to the first half: rise from your places to make room for your brothers.",
            "bn": "তাবারী ও কুরতুবী দুজনেই সবচেয়ে প্রশস্ত অর্থটির দিকে ঝোঁকেন। তাবারীর যুক্তি, হুকুমটি সাধারণ। মানতেই হবে এমন কোনো দলিল একে সীমিত না করলে কল্যাণের জন্য সব ওঠাই এর ভেতরে পড়ে। কুরতুবী কাতাদার জবাবটিকে সঠিক বলেন, কারণ তাতে সবকিছু আসে। সা'দী বলেন রোজকার চেহারাটা: কোনো প্রয়োজন সামনে এলে চটপট জায়গা ছেড়ে ওঠো, যাতে সে কল্যাণটুকু হাতে আসে। বাগাভী আরেকটি অর্থ আনেন, যা আয়াতের প্রথম অংশের আরও কাছে: ভাইদের জায়গা দিতে নিজের জায়গা থেকে ওঠো।"
          }
        ]
      },
      {
        "h": {
          "en": "Raised by Getting Up",
          "bn": "উঠে গিয়েই উঁচু হওয়া"
        },
        "p": [
          {
            "en": "Yarfa'i Allah: Allah will raise. The person just told to get up learns that he is being lifted. Ibn Kathir speaks to the feeling directly: do not think, when one of you makes room for his brother, or leaves because he was told to, that this takes something from his due. It is a rise and a distinction with Allah, who does not let it go to waste but repays it in this world and the next. At-Tabari too names these acts as what the believers are raised for: making room, and rising when told.",
            "bn": "ইয়ারফাইল্লাহ: আল্লাহ উঁচু করবেন। এইমাত্র যাকে উঠে যেতে বলা হলো, সে জানল তাকেই উপরে তোলা হচ্ছে। ইবন কাসীর মনের খচখচানিটা ধরেই কথা বলেন। তোমাদের একজন যখন ভাইকে জায়গা দেয়, বা বেরিয়ে যেতে বলায় বেরিয়ে যায়, তখন যেন না ভাবে যে তার প্রাপ্য কমে গেল। আল্লাহর কাছে এ বরং উঁচু হওয়া, বাড়তি সম্মান। তিনি তা নষ্ট হতে দেন না, দুনিয়া ও আখিরাতে এর প্রতিদান দেন। মুমিনদের কেন উঁচু করা হবে, সে কারণ হিসেবে তাবারীও এ দুটি কাজের কথাই বলেন: জায়গা করে দেওয়া, আর বলা হলে উঠে যাওয়া।"
          },
          {
            "en": "Two groups are named: those who believe among you, and those given knowledge, by degrees. For at-Tabari the believers given knowledge stand above the believers who were not, through the merit of what they know, provided they act on what they were commanded. Al-Baghawi relays through al-Hasan that Ibn Mas'ud (RA) recited this verse and told people to understand it and let it make them want knowledge. Al-Qurtubi keeps the words general: a believer is raised first by his faith, then by his knowledge. The theme is followed further at 12:76 and 27:15.",
            "bn": "আয়াতে নাম আসে দুই দলের: তোমাদের মধ্যে যারা ঈমান এনেছে, আর যাদের জ্ঞান দেওয়া হয়েছে, মর্যাদার ধাপে ধাপে। তাবারীর মতে, জ্ঞান পাওয়া মুমিনরা জ্ঞানের ফযিলতে অন্য মুমিনদের উপরে থাকেন, তবে শর্ত হলো যা হুকুম করা হয়েছে তা আমলে আনতে হবে। বাগাভী হাসানের সূত্রে আনেন, ইবন মাসঊদ (রাঃ) আয়াতটি পড়ে লোকদের বললেন এটি বুঝতে, যেন এ আয়াত তাদের মনে জ্ঞানের আগ্রহ জাগায়। কুরতুবী কথাটিকে সাধারণ রাখেন: মুমিন উঁচু হয় আগে তার ঈমান দিয়ে, তারপর তার জ্ঞান দিয়ে। এ বিষয়ে আরও কথা আছে ১২:৭৬ ও ২৭:১৫ আয়াতের আলোচনায়।"
          },
          {
            "en": "Ibn Kathir and al-Qurtubi both bring a story from Sahih Muslim (817). 'Umar (RA) met Nafi' ibn 'Abd al-Harith, whom he had put in charge of Makkah, and asked whom he had left over the people of the valley. Ibn Abza, said Nafi', one of our freed clients. Asked about the choice, he said that the man was a reciter of Allah's Book and knew the laws of inheritance. 'Umar then recalled the Prophet's ﷺ words, that by this Book Allah raises some peoples and lowers others. Ibn Abza's seat came to him through what he had learned.",
            "bn": "ইবন কাসীর ও কুরতুবী দুজনেই সহীহ মুসলিমের (৮১৭) একটি ঘটনা আনেন। উমার (রাঃ)-এর সঙ্গে দেখা হলো নাফি' ইবন আবদুল হারিসের, যাঁকে তিনি মক্কার দায়িত্ব দিয়েছিলেন। জিজ্ঞেস করলেন, উপত্যকার লোকদের ভার কাকে দিয়ে এসেছেন? নাফি' বললেন, ইবন আবযাকে, আমাদের একজন মুক্ত করা গোলাম। উমার এ বাছাই নিয়ে প্রশ্ন করলে নাফি' বললেন, তিনি আল্লাহর কিতাবের কারী, উত্তরাধিকারের বিধানও জানেন। তখন উমার মনে করিয়ে দিলেন নবী ﷺ-এর কথা: এই কিতাব দিয়ে আল্লাহ কিছু জাতিকে উঁচু করেন, আর অন্যদের নিচু করেন। ইবন আবযা সে আসন পেয়েছিলেন যা শিখেছিলেন তার জোরে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Right Upon the Learned",
          "bn": "জ্ঞানীর কাঁধে যে হক"
        },
        "p": [
          {
            "en": "Knowledge has a merit for its people, says Qatadah in at-Tabari, and it has a right over them. As-Sa'di finds in the verse that the beauty and fruit of knowledge are in taking on its manners and acting by it. Al-Qurtubi says the verse shows that rank with Allah comes through knowledge and faith, and not through racing to the front of gatherings. The verse licenses nothing against any living person: not belittling someone who knows less, nor judging anyone's faith by where they sit.",
            "bn": "তাবারীর বর্ণনায় কাতাদা বলেন, জ্ঞান তার অধিকারীকে মর্যাদা দেয়, আবার তার উপর জ্ঞানের হকও আছে। সা'দী আয়াতে পান, জ্ঞানের সৌন্দর্য আর ফল হলো তার আদব নিজের করে নেওয়া, সে অনুযায়ী আমল করা। কুরতুবী বলেন, আয়াতটি দেখিয়ে দেয়, আল্লাহর কাছে উঁচু হওয়া যায় জ্ঞান আর ঈমান দিয়ে, মজলিসের সামনের সারিতে আগে পৌঁছে নয়। এ আয়াত কোনো জীবিত মানুষের বিরুদ্ধে কিছুর অনুমতি দেয় না: যে কম জানে তাকে তুচ্ছ করার নয়, কে কোথায় বসেছে তা দেখে কারও ঈমান মাপারও নয়।"
          },
          {
            "en": "The verse closes with wallahu bima ta'maluna khabir: and Allah is aware of what you do. Neither the obedient nor the disobedient is hidden from Him, at-Tabari says, and Ibn Kathir adds that He knows who deserves this raising and who does not. The test of a crowded room is small. Did I see the person at the door? Did I shift before I was asked? When I was asked to go, did I go without sulking? Perhaps nobody in the room will notice. The verse says Who does.",
            "bn": "আয়াত শেষ হয় ওয়াল্লাহু বিমা তা'মালূনা খাবীর দিয়ে: তোমরা যা কর, আল্লাহ তার খবর রাখেন। তাবারী বলেন, কে অনুগত আর কে অবাধ্য, তাঁর কাছে তা লুকানো নয়। ইবন কাসীর যোগ করেন, কে এই মর্যাদার যোগ্য আর কে নয়, তিনি জানেন। ভিড়ের ঘরের পরীক্ষাটা ছোট। দরজায় দাঁড়ানো মানুষটিকে কি দেখেছি? বলার আগেই কি একটু সরেছি? চলে যেতে বলা হলে কি মুখ ভার না করে গিয়েছি? ঘরের কেউ হয়তো খেয়ালও করবে না। কে খেয়াল রাখেন, আয়াতটি তা বলে দিয়েছে।"
          }
        ]
      }
    ]
  },
  "58:12": {
    "sections": [
      {
        "h": {
          "en": "A Charity Ahead of the Word",
          "bn": "কথার আগে সদাকা"
        },
        "p": [
          {
            "en": "Ya ayyuha alladhina amanu idha najaytumu ar-rasula fa-qaddimu bayna yaday najwakum sadaqah: O you who believe, when you speak privately with the Messenger, present a charity before your private talk. Al-Qurtubi glosses najaytum as sarartum, you confided in him. Ibn Kathir explains it as speaking to him in confidence, between oneself and him, and the Muyassar as talking with the Messenger of Allah ﷺ in secret, between you and him. Bayna yaday, literally between the two hands, means ahead of: at-Tabari and al-Baghawi both render it amama, in front of your consultation.",
            "bn": "ইয়া আইয়ুহাল্লাযীনা আমানূ ইযা নাজাইতুমুর রাসূলা ফাকাদ্দিমূ বাইনা ইয়াদাই নাজওয়াকুম সাদাকাহ: হে মুমিনগণ, তোমরা যখন রাসূলের সঙ্গে একান্তে কথা বলো, তখন সেই গোপন কথার আগে কিছু সদাকা দাও। কুরতুবী নাজাইতুম শব্দের অর্থ বলেন সারারতুম, অর্থাৎ তাঁকে চুপিচুপি মনের কথা বললে। ইবন কাসীরের ব্যাখ্যায় এর মানে তাঁর সঙ্গে নিজের আর তাঁর মাঝে গোপনে কথা বলা। মুয়াসসারও বলে, আল্লাহর রাসূল ﷺ-এর সঙ্গে তোমাদের আর তাঁর মাঝে গোপনে আলাপ। বাইনা ইয়াদাই শব্দের আক্ষরিক অর্থ দুই হাতের মাঝে, আসল মানে আগে। তাবারী ও বাগাভী দুজনেই একে বলেন আমামা, অর্থাৎ পরামর্শের সামনে।"
          },
          {
            "en": "The verse closes a passage about najwa, private talk. In 58:7 no three confer without Allah as their fourth; 58:8 condemns those who went back to the najwa they had been forbidden; 58:9 tells the believers what their own private talk should carry; and 58:10 calls najwa a work of Shaytan meant to grieve the believers. Then 58:11 turns to the gatherings themselves and the making of room in them. Here the private talk is with the Messenger ﷺ himself, the believers are the ones addressed, and the talk now has a cost set in front of it.",
            "bn": "আয়াতটি এসেছে নাজওয়া, মানে গোপন আলাপ নিয়ে একটি ধারাবাহিক আলোচনার শেষে। ৫৮:৭ বলে, তিনজন গোপনে কথা বললে আল্লাহ তাদের চতুর্থজন। ৫৮:৮ নিন্দা করে তাদের, যারা নিষেধের পরও আবার সেই নাজওয়ায় ফিরে গেছে। ৫৮:৯ মুমিনদের বলে দেয়, তাদের নিজেদের গোপন আলাপে কী থাকা উচিত। ৫৮:১০ নাজওয়াকে বলে শয়তানের কাজ, যার উদ্দেশ্য মুমিনদের দুঃখ দেওয়া। তারপর ৫৮:১১ আসে মজলিসের কথায়, সেখানে জায়গা করে দেওয়ার কথায়। আর এখানে গোপন আলাপটা স্বয়ং রাসূল ﷺ-এর সঙ্গে। সম্বোধন মুমিনদের প্রতি, আর সেই আলাপের সামনে এবার একটা দাম বসানো হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions Until He Tired",
          "bn": "প্রশ্নে প্রশ্নে ক্লান্তি"
        },
        "p": [
          {
            "en": "Why did the command come? The commentaries give several reports, each under its own name, and none is settled here. At-Tabari carries one from Qatadah: people kept asking the Messenger of Allah ﷺ until they wore him out with questions, and Allah admonished them with this verse. A man would have some need with the Prophet ﷺ and could not get it seen to until he had presented a charity before him. That became hard on them, Qatadah says, and Allah afterwards sent down the concession: if you find nothing, Allah is Forgiving, Merciful.",
            "bn": "হুকুমটা কেন এল? তাফসীরগুলো কয়েকটি বর্ণনা আনে, প্রতিটি আলাদা নামে। এখানে কোনোটিকে চূড়ান্ত ধরা হচ্ছে না। তাবারী কাতাদার একটি বর্ণনা আনেন। লোকেরা রাসূলুল্লাহ ﷺ-কে এত প্রশ্ন করত যে প্রশ্নে প্রশ্নে তাঁকে ক্লান্ত করে ফেলেছিল। আল্লাহ তখন এই আয়াত দিয়ে তাদের উপদেশ দিলেন। এরপর কারও নবী ﷺ-এর কাছে কোনো প্রয়োজন থাকলে, আগে সদাকা না দিয়ে সে তা মেটাতে পারত না। কাতাদা বলেন, ব্যাপারটা তাদের জন্য কঠিন হয়ে দাঁড়াল। তখন আল্লাহ ছাড় নাজিল করলেন: যদি কিছু না পাও, তবে আল্লাহ ক্ষমাশীল, দয়ালু।"
          },
          {
            "en": "Ibn Kathir has the same account through Sa'id ibn Abi 'Arubah, from Qatadah and Muqatil ibn Hayyan together: people questioned the Messenger ﷺ until they made things hard for him, and Allah used this verse to stop them. One of them would need to speak to the Prophet ﷺ about a real matter and could not until he gave in charity. In this report the relief lies in the verse's own last words. Ibn 'Abbas's report that the questions became burdensome on the Prophet ﷺ, through 'Ali ibn Abi Talhah, is given in the article on 58:13.",
            "bn": "ইবন কাসীর একই বিবরণ আনেন সাঈদ ইবন আবী আরূবার সূত্রে, কাতাদা ও মুকাতিল ইবন হাইয়ান দুজনের নামে একসঙ্গে। লোকেরা রাসূল ﷺ-কে প্রশ্ন করতে করতে তাঁর জন্য ব্যাপারটা কঠিন করে তুলেছিল, আর আল্লাহ এই আয়াত দিয়ে তাদের থামালেন। কারও হয়তো সত্যিকারের কোনো কাজে নবী ﷺ-এর সঙ্গে কথা বলা দরকার, অথচ সদাকা না দিয়ে সে তা পারত না। এই বর্ণনায় ছাড়টা আছে আয়াতের শেষ কথাগুলোতেই। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর বর্ণনা, যে প্রশ্নগুলো নবী ﷺ-এর জন্য কষ্টকর হয়ে উঠেছিল, তা ৫৮:১৩ আয়াতের প্রবন্ধে আনা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Crowded Sittings, Uneasy Onlookers",
          "bn": "ভিড়ের মজলিস, অস্বস্তির চোখ"
        },
        "p": [
          {
            "en": "Al-Baghawi gives a different picture from Muqatil ibn Hayyan: the verse came down about the wealthy. They would come to the Prophet ﷺ, speak with him privately at length, and crowd the poor out of the sittings, until the Prophet ﷺ came to dislike how long they sat and how long they confided. In this account the burden falls not only on the Messenger ﷺ: the poor, too, lost their place in the sittings to those who could afford to linger. What happened after the command came belongs with 58:13.",
            "bn": "বাগাভী মুকাতিল ইবন হাইয়ান থেকে ভিন্ন এক ছবি আনেন: আয়াতটি নাজিল হয়েছিল ধনীদের সম্পর্কে। তারা নবী ﷺ-এর কাছে এসে অনেকক্ষণ ধরে একান্তে কথা বলত, আর মজলিসে গরিবদের ঠেলে সরিয়ে জায়গা দখল করত। শেষে তাদের এই লম্বা বসা আর লম্বা গোপন আলাপ নবী ﷺ-এর অপছন্দ হতে লাগল। এই বর্ণনায় বোঝাটা শুধু রাসূল ﷺ-এর উপর পড়ে না। যারা বসে থাকার সামর্থ্য রাখত, তাদের কারণে গরিবেরাও মজলিসে নিজেদের জায়গা হারাত। হুকুম আসার পর কী ঘটেছিল, তা ৫৮:১৩ আয়াতের আলোচনার বিষয়।"
          },
          {
            "en": "Al-Qurtubi adds a report from al-Hasan that turns to those outside the conversation. Some Muslims used to seek the Prophet ﷺ alone and talk with him privately, and other Muslims suspected that they were disparaging them in that najwa. It weighed on them, so Allah commanded charity at the najwa, to cut the first group off from seeking him alone. In this account the trouble was suspicion between believers, born of private talk they could see but not hear. The commentators keep these reports side by side, and so does this article.",
            "bn": "কুরতুবী হাসানের একটি বর্ণনা আনেন, যার নজর আলাপের বাইরে থাকা মানুষদের দিকে। কিছু মুসলমান নবী ﷺ-কে একা পেতে চাইতেন, তাঁর সঙ্গে গোপনে কথা বলতেন। অন্য কিছু মুসলমানের মনে সন্দেহ জাগত, হয়তো সেই নাজওয়ায় তাদের নিন্দা করা হচ্ছে। এতে তারা কষ্ট পেতেন। তাই আল্লাহ নাজওয়ার সময় সদাকার হুকুম দিলেন, যাতে প্রথম দলের একান্ত সাক্ষাৎ খোঁজা বন্ধ হয়। এই বর্ণনায় সমস্যাটা ছিল মুমিনদের পরস্পরের প্রতি সন্দেহ, যার জন্ম এমন গোপন আলাপ থেকে, যা চোখে দেখা যায় কিন্তু কানে শোনা যায় না। তাফসীরকারেরা এই বর্ণনাগুলো পাশাপাশি রাখেন, এই প্রবন্ধও তাই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "When Falsehood Wanted an Audience",
          "bn": "বাতিলপন্থীদের একান্ত সাক্ষাৎ"
        },
        "p": [
          {
            "en": "At-Tabari carries a third reason from Ibn Zayd: the charity was set so that the people of falsehood would not confide in the Messenger of Allah ﷺ, which weighed on the people of truth. Ibn Zayd ties it to 4:114, there is no good in much of their private talk except for whoever enjoins charity, kindness or reconciliation between people. His gloss on that: whoever comes to confide in you about these, accept it, and whoever comes about anything else, cut it off. The hypocrites, he adds, sometimes conferred over things they had no need of.",
            "bn": "তাবারী ইবন যায়দ থেকে তৃতীয় এক কারণ আনেন। সদাকার শর্ত দেওয়া হয়েছিল, যাতে বাতিলপন্থীরা রাসূলুল্লাহ ﷺ-এর সঙ্গে গোপন আলাপ করতে না পারে, কারণ তাতে সত্যপন্থীদের কষ্ট হতো। ইবন যায়দ একে ৪:১১৪ আয়াতের সঙ্গে জুড়ে দেন: তাদের বেশিরভাগ গোপন আলাপে কোনো কল্যাণ নেই, তবে যে সদাকা, ভালো কাজ বা মানুষের মধ্যে মীমাংসার কথা বলে, তার কথা আলাদা। এর ব্যাখ্যায় তিনি বলেন, এসব নিয়ে কেউ গোপনে কথা বলতে এলে তা গ্রহণ করো, আর অন্য কিছু নিয়ে এলে নিজেই তা থামিয়ে দাও। তিনি আরও বলেন, মুনাফিকরা কখনো কখনো এমন বিষয়ে গোপন আলাপ করত, যার কোনো প্রয়োজনই তাদের ছিল না।"
          },
          {
            "en": "Al-Qurtubi gives a fuller version from Zayd ibn Aslam. Hypocrites and Jews would confide in the Prophet ﷺ, saying he is all ears, hearing everything said to him, and he turned no one away. This weighed on the Muslims, because Shaytan put it into their minds that those visitors were telling him armies had gathered to fight him. When 58:9 did not stop them, this verse came, and the people of falsehood gave up their najwa rather than pay. A remark al-Qurtubi quotes from Ibn al-'Arabi notes that the narrator from Zayd is his son 'Abd ar-Rahman, whom the scholars weakened.",
            "bn": "কুরতুবী যায়দ ইবন আসলাম থেকে আরও বিস্তারিত বর্ণনা আনেন। মুনাফিক আর ইহুদিরা নবী ﷺ-এর সঙ্গে গোপনে কথা বলত, আর বলত, তিনি তো কান-সর্বস্ব, তাঁকে যা বলা হয় সবই শোনেন। তিনিও কাউকে ফিরিয়ে দিতেন না। এতে মুসলমানদের কষ্ট হতো, কারণ শয়তান তাদের মনে ঢুকিয়ে দিত যে ওরা গিয়ে তাঁকে খবর দিচ্ছে, তাঁর সঙ্গে লড়তে বাহিনী জড়ো হয়েছে। ৫৮:৯ নাজিলের পরও তারা থামল না, তখন এই আয়াত এল। বাতিলপন্থীরা সদাকা না দিয়ে নাজওয়াই ছেড়ে দিল। তবে কুরতুবী ইবনুল আরাবী থেকে একটি মন্তব্য উদ্ধৃত করেন: যায়দ থেকে এর বর্ণনাকারী তাঁর ছেলে আব্দুর রহমান, যাঁকে আলিমরা দুর্বল বলেছেন।"
          },
          {
            "en": "Ma'arif al-Qur'an, discussing 58:12 and 58:13 together, adds that besides the hypocrites some unlettered Muslims also held private audiences longer than was normal or necessary, which made things difficult for the Prophet ﷺ. These reports describe particular people in Madinah in his lifetime, and the verse describes what the text describes. It licenses nothing against any living person or community, Jewish or otherwise. Al-Hasan's report is a reminder that suspicion was itself part of the trouble: no one gains leave from this verse to read a fellow believer's quiet word as a plot.",
            "bn": "মাআরিফুল কুরআন ৫৮:১২ ও ৫৮:১৩ একসঙ্গে আলোচনা করতে গিয়ে আরও বলে, মুনাফিকদের পাশাপাশি কিছু অশিক্ষিত মুসলমানও স্বাভাবিক বা প্রয়োজনের চেয়ে বেশি সময় ধরে একান্ত সাক্ষাৎ করতেন, আর এতে নবী ﷺ-এর কষ্ট হতো। এই বর্ণনাগুলো তাঁর জীবদ্দশায় মদীনার নির্দিষ্ট কিছু মানুষের কথা বলে। আয়াত শুধু ততটুকুই বর্ণনা করে, যতটুকু তার ভাষায় আছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে, ইহুদি হোক বা অন্য কেউ, এ আয়াত কোনো অনুমতি দেয় না। হাসানের বর্ণনা মনে করিয়ে দেয়, সন্দেহ নিজেই ছিল সমস্যার অংশ। তাই এ আয়াত দেখিয়ে কোনো মুমিন ভাইয়ের নিচু গলার কথাকে ষড়যন্ত্র ভাবার সুযোগ কারও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Better With Allah, Purer Within",
          "bn": "আল্লাহর কাছে উত্তম, ভেতরে পবিত্র"
        },
        "p": [
          {
            "en": "Dhalika khayrun lakum wa athar: that is better for you and purer. At-Tabari reads it as: your presenting the charity before consulting the Messenger ﷺ is better for you with Allah, and purer for your hearts from sins. The Muyassar gives the same pair with a reason for the first: better because of the reward in it, and cleaner for your hearts from sins. Al-Qurtubi makes the comparison explicit. Better, he says, than holding the charity back, and purer for your hearts from acts of disobedience.",
            "bn": "যালিকা খাইরুল লাকুম ওয়া আতহার: এটা তোমাদের জন্য উত্তম ও অধিক পবিত্র। তাবারীর ব্যাখ্যায়: রাসূল ﷺ-এর সঙ্গে পরামর্শের আগে তোমাদের সদাকা দেওয়া আল্লাহর কাছে তোমাদের জন্য উত্তম, আর তোমাদের অন্তরকে গুনাহ থেকে বেশি পবিত্র রাখে। মুয়াসসার একই জোড়া কথা বলে, প্রথমটির কারণসহ: উত্তম, কারণ এতে সওয়াব আছে। আর গুনাহ থেকে অন্তরের জন্য অধিক পরিচ্ছন্ন। কুরতুবী তুলনাটা স্পষ্ট করে দেন। তাঁর কথায়, সদাকা আটকে রাখার চেয়ে দিয়ে দেওয়াই উত্তম, আর নাফরমানি থেকে অন্তরের জন্য তা অধিক পবিত্র।"
          },
          {
            "en": "Ibn Kathir places the purity in the one who comes forward. The charity, he says, purifies him, cleanses him and makes him fit for that station, the place of confiding in the Messenger ﷺ; and that, he adds, is why Allah said: that is better for you and purer. For at-Tabari, the Muyassar and al-Qurtubi the cleansing is of the heart from its sins; for Ibn Kathir it is a readying of the person for the meeting itself. The two readings sit side by side, and neither needs to push the other out.",
            "bn": "ইবন কাসীর পবিত্রতাকে রাখেন সেই মানুষটির মধ্যে, যে এগিয়ে আসে। তাঁর কথায়, সদাকা তাকে পবিত্র করে, পরিশুদ্ধ করে, আর সেই মর্যাদার যোগ্য করে তোলে, মানে রাসূল ﷺ-এর সঙ্গে একান্তে কথা বলার মর্যাদা। তিনি বলেন, এ কারণেই আল্লাহ বলেছেন: এটা তোমাদের জন্য উত্তম ও অধিক পবিত্র। তাবারী, মুয়াসসার আর কুরতুবীর কাছে এই পরিশুদ্ধি অন্তরের, গুনাহ থেকে। ইবন কাসীরের কাছে তা মানুষটিকে সাক্ষাতের জন্য তৈরি করে নেওয়া। দুটি ব্যাখ্যা পাশাপাশি থাকে, একটি অন্যটিকে সরিয়ে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Measure of the Seeker",
          "bn": "যে চায়, তার মাপকাঠি"
        },
        "p": [
          {
            "en": "As-Sa'di reads the command as an education. Allah ordered the charity, he says, to train the believers in courtesy, to teach them, and to honour the Messenger ﷺ, and this honouring is what is better and purer. Through it their good and their reward increase, and they are cleansed of defilements. Among those defilements he names one directly: dropping respect and good manners with the Messenger ﷺ by a great deal of private talk that bears no fruit. The fault he names is not wanting to speak to the Prophet ﷺ, but speaking to him for nothing.",
            "bn": "সা'দী হুকুমটিকে দেখেন এক শিক্ষা হিসেবে। তাঁর কথায়, আল্লাহ সদাকার হুকুম দিয়েছেন মুমিনদের আদব শেখাতে, তাদের শিক্ষা দিতে, আর রাসূল ﷺ-কে সম্মান দেখাতে। এই সম্মানই উত্তম ও অধিক পবিত্র। এতে তাদের কল্যাণ ও সওয়াব বাড়ে, আর তারা নানা মলিনতা থেকে পবিত্র হয়। সেই মলিনতার একটির নাম তিনি সরাসরি বলেন: এমন অনেক গোপন আলাপ করা, যার ভেতরে কোনো ফল নেই, আর এভাবে রাসূল ﷺ-এর প্রতি সম্মান ও আদব ছেড়ে দেওয়া। তাঁর ধরা দোষটা নবী ﷺ-এর সঙ্গে কথা বলতে চাওয়া নয়, অকারণে কথা বলা।"
          },
          {
            "en": "Then he calls the charity a mizan, a scale. Once it was required before a private word, it sorted people. Whoever was eager for good and for knowledge would not mind the charity. Whoever had no such eagerness, and wanted only a great deal of talk, would hold back, and so the Messenger ﷺ was spared what burdened him. As-Sa'di limits this to whoever could find something to give; whoever could not is treated below. On 58:13 he adds that the courtesy behind the charity was never lifted; that article sets it out.",
            "bn": "এরপর তিনি সদাকাকে বলেন মীযান, এক দাঁড়িপাল্লা। গোপন কথার আগে সদাকা শর্ত হওয়ায় মানুষ আলাদা হয়ে গেল। যে কল্যাণ ও জ্ঞানের জন্য আগ্রহী, সদাকা নিয়ে সে মাথা ঘামায় না। আর যার এমন আগ্রহ নেই, শুধু বেশি কথা বলাই যার উদ্দেশ্য, সে পিছিয়ে যায়। এভাবে রাসূল ﷺ যে কষ্ট পাচ্ছিলেন, তা থেকে রেহাই পেলেন। সা'দী কথাটা সীমিত রাখেন তার জন্য, যার দেওয়ার মতো কিছু আছে। যার নেই, তার কথা নিচে আসছে। ৫৮:১৩ আয়াতে তিনি আরও বলেন, সদাকার পেছনের আদবটুকু কখনো তুলে নেওয়া হয়নি। সে প্রবন্ধে বিষয়টি বিস্তারিত আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Duty, or a Freewill Gift?",
          "bn": "ফরজ, নাকি স্বেচ্ছার দান?"
        },
        "p": [
          {
            "en": "Where did the charity go? At-Tabari says it was given to the people of poverty and need, and the Muyassar likewise says to those in need. How much? Ma'arif al-Qur'an notes that the Qur'an does not specify the amount or measure. So the same command that guarded the Messenger's ﷺ time also reached the needy, and it named no sum. Ibn Kathir frames it as a command to believers who wished to confide in the Messenger ﷺ, and adds a limit at the end of the verse: He commanded it only of those able to give.",
            "bn": "সদাকা যেত কোথায়? তাবারী বলেন, অভাবী ও দরিদ্র মানুষদের হাতে। মুয়াসসারও বলে, প্রয়োজনগ্রস্তদের জন্য। পরিমাণ কত? মাআরিফুল কুরআন বলে, কুরআন এর পরিমাণ বা মাপ নির্দিষ্ট করেনি। অর্থাৎ যে হুকুম রাসূল ﷺ-এর সময় রক্ষা করছিল, সেটাই আবার অভাবীদের কাছেও কিছু পৌঁছে দিচ্ছিল, আর কোনো অঙ্ক বেঁধে দেয়নি। ইবন কাসীর একে দেখেন মুমিনদের প্রতি হুকুম হিসেবে, যারা রাসূল ﷺ-এর সঙ্গে একান্তে কথা বলতে চায়। আয়াতের শেষে এসে তিনি একটি সীমাও বলে দেন: যারা দিতে সক্ষম, কেবল তাদেরই এ হুকুম দেওয়া হয়েছিল।"
          },
          {
            "en": "On the charity's standing the sources use different words. Mujahid, in at-Tabari, says they were forbidden to consult the Prophet ﷺ privately until they gave in charity, and through Layth from Mujahid, 'Ali says of this verse: furidat thumma nusikhat, it was made obligatory, then abrogated. Ma'arif al-Qur'an, by contrast, describes what the verse required as a freewill charity. The two descriptions are reported here as each source gives them, and this article does not decide between them.",
            "bn": "সদাকাটির মর্যাদা নিয়ে উৎসগুলোর ভাষা এক নয়। তাবারীতে মুজাহিদ বলেন, সদাকা না দেওয়া পর্যন্ত নবী ﷺ-এর সঙ্গে একান্তে কথা বলতে তাদের নিষেধ করা হয়েছিল। আর লাইসের সূত্রে মুজাহিদ থেকে আলী (রাঃ) এ আয়াত সম্পর্কে বলেন: ফুরিদাত সুম্মা নুসিখাত, ফরজ করা হয়েছিল, তারপর রহিত হলো। অন্যদিকে মাআরিফুল কুরআন আয়াতের দাবিটিকে বলে স্বেচ্ছার সদাকা। দুটি বিবরণ এখানে উৎস যেভাবে দিয়েছে সেভাবেই রাখা হলো, কোনোটির পক্ষে রায় দেওয়া হচ্ছে না।"
          },
          {
            "en": "Much else that the commentaries tell beside this verse is taken up on 58:13: who acted on the command, the dinar changed into ten dirhams, how long the rule stood and what lifted it. That is also where the one narration the commentaries attach here with a collector's grading, at-Tirmidhi's report from 'Ali, is quoted with that grading, hasan gharib. Ma'arif al-Qur'an says there that most of the Companions could not act on the verse for want of means, and 58:13 itself says that Allah turned to them.",
            "bn": "এ আয়াতের পাশে তাফসীরগুলো আরও যা বলে, তার অনেকটাই ৫৮:১৩ আয়াতের আলোচনায় আছে: হুকুমের উপর কে আমল করেছিলেন, দশটি দিরহামে ভাঙানো দীনারের কথা, বিধানটি কতদিন ছিল আর কিসে উঠে গেল। সংকলকের মানসহ যে একটি বর্ণনা তাফসীরগুলো এখানে আনে, আলী (রাঃ) থেকে তিরমিযীর সেই বর্ণনাও সেখানে তাঁর দেওয়া মান, হাসান গরীব, সহ উদ্ধৃত হয়েছে। মাআরিফুল কুরআন সেখানে বলে, অর্থাভাবে বেশিরভাগ সাহাবী এ আয়াতের উপর আমল করতে পারেননি। আর ৫৮:১৩ আয়াত নিজেই বলে, আল্লাহ তাদের দিকে ফিরেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing in Hand, No Door Shut",
          "bn": "হাত খালি, দরজা খোলা"
        },
        "p": [
          {
            "en": "Fa-in lam tajidu fa-inna Allaha ghafurun rahim: but if you find nothing, then Allah is Forgiving, Merciful. Al-Baghawi names those meant: the poor who find nothing to give are pardoned. The Muyassar says there is no blame on them. As-Sa'di puts it most warmly: for whoever could not find the charity, Allah did not make the matter narrow; He pardoned him, overlooked it, and permitted him to speak privately without presenting a charity he could not afford. Ibn Kathir reads the clause as an exception for whoever was unable because he lacked it.",
            "bn": "ফাইন লাম তাজিদূ ফাইন্নাল্লাহা গাফূরুর রাহীম: আর যদি কিছু না পাও, তবে আল্লাহ ক্ষমাশীল, দয়ালু। বাগাভী বলে দেন কাদের কথা হচ্ছে: যে গরিবদের দান করার মতো কিছু নেই, তাদের মাফ করা হয়েছে। মুয়াসসার বলে, তাদের কোনো দোষ নেই। সা'দী কথাটা বলেন সবচেয়ে কোমল ভাষায়। যে সদাকা জোগাড় করতে পারেনি, আল্লাহ তার জন্য ব্যাপারটা সংকীর্ণ করেননি। তাকে মাফ করেছেন, ছাড় দিয়েছেন, আর যে সদাকা দেওয়ার সামর্থ্য তার নেই, তা ছাড়াই তাকে একান্তে কথা বলার অনুমতি দিয়েছেন। ইবন কাসীর এই অংশকে পড়েন ব্যতিক্রম হিসেবে, তাদের জন্য যারা অভাবের কারণে দিতে অক্ষম।"
          },
          {
            "en": "At-Tabari reads the two divine names closely. Ghafur: He who pardons your sins when you repent of them. Rahim: merciful toward you, so that He does not punish you for them after repentance, and does not take you to task for speaking privately with the Messenger ﷺ before presenting a charity. On these readings the way to the Prophet ﷺ was not closed to the poor. The cost fell on those who could bear it, and the verse that set it also named the mercy for those who could not.",
            "bn": "তাবারী আল্লাহর দুটি নাম খুঁটিয়ে ব্যাখ্যা করেন। গাফূর: তোমরা তওবা করলে যিনি তোমাদের গুনাহ মাফ করেন। রাহীম: তোমাদের প্রতি দয়ালু, তাই তওবার পর সেই গুনাহর জন্য শাস্তি দেন না। আর সদাকা না দিয়ে রাসূল ﷺ-এর সঙ্গে একান্তে কথা বললে সে জন্য তোমাদের পাকড়াও করেন না। এসব ব্যাখ্যায় নবী ﷺ-এর কাছে যাওয়ার পথ গরিবদের জন্য বন্ধ হয়নি। খরচের ভার পড়েছিল তাদের উপর, যারা তা বইতে পারত। আর যে আয়াত দাম বেঁধে দিল, সেই আয়াতই যারা পারে না তাদের জন্য রহমতের কথাও বলে দিল।"
          },
          {
            "en": "The rule itself was lifted, as 58:13 shows, but the reasons the commentators give for it still read clearly: a teacher's time is a trust, a crowded room should not belong to those who can linger longest, and private talk can breed suspicion among those left outside. No charity is required today before a question to a scholar. The verse still asks whoever seeks counsel what he brings, how much he takes, and whether he remembers those who have nothing in hand.",
            "bn": "হুকুমটি নিজে উঠে গেছে, ৫৮:১৩ আয়াত তা দেখায়। কিন্তু তাফসীরকারেরা এর যে কারণগুলো বলেছেন, তা আজও পরিষ্কার পড়া যায়। শিক্ষকের সময় এক আমানত। ভিড়ের মজলিস তাদের দখলে যাওয়া উচিত নয়, যারা সবচেয়ে বেশিক্ষণ বসে থাকতে পারে। আর গোপন আলাপ বাইরে থাকা মানুষের মনে সন্দেহ জন্মাতে পারে। আজ কোনো আলিমকে প্রশ্ন করার আগে সদাকার শর্ত নেই। তবু আয়াতটি পরামর্শ চাইতে আসা মানুষকে জিজ্ঞেস করে: সে কী নিয়ে আসে, কতটা সময় নেয়, আর যাদের হাত খালি, তাদের কথা তার মনে থাকে কি না।"
          }
        ]
      }
    ]
  },
  "58:13": {
    "sections": [
      {
        "h": {
          "en": "A Question Where a Command Stood",
          "bn": "হুকুমের জায়গায় একটি প্রশ্ন"
        },
        "p": [
          {
            "en": "The verse before this one gave a command: when you consult the Messenger privately, present a charity before your consultation, and if you find nothing, Allah is Forgiving and Merciful (58:12). Then 58:13 opens with a question, a-ashfaqtum, were you afraid? Al-Qurtubi classes it as a question whose meaning is taqrir, a question that brings the listener to acknowledge something. Ibn Kathir states plainly what follows from the verse: Allah lifted the obligation of that charity from them. The word he uses is naskh, abrogation.",
            "bn": "আগের আয়াতে একটি হুকুম ছিল: রাসূলের সঙ্গে একান্তে পরামর্শ করতে চাইলে তার আগে সদাকা দাও, আর কিছু না পেলে আল্লাহ ক্ষমাশীল, দয়ালু (৫৮:১২)। এরপর ৫৮:১৩ শুরু হয় একটি প্রশ্ন দিয়ে: আ-আশফাকতুম, তোমরা কি ভয় পেয়ে গেলে? কুরতুবী একে এমন প্রশ্ন বলেন যার অর্থ তাকরীর, মানে শ্রোতাকে দিয়ে একটা কথা স্বীকার করিয়ে নেওয়া। ইবন কাসীর আয়াতের ফলটা সোজাসুজি বলে দেন: আল্লাহ তাদের উপর থেকে ওই সদাকার বাধ্যবাধকতা তুলে নিলেন। এর জন্য তিনি যে শব্দ ব্যবহার করেন তা নাসখ, অর্থাৎ রহিত করা।"
          },
          {
            "en": "Why the command had come is reported in the commentaries on the pair. Ibn Kathir carries a report from Ali ibn Abi Talhah from Ibn Abbas that the Muslims asked the Messenger so many questions that it became burdensome for him, and Allah wished to lighten the load on His Prophet. Ma'arif al-Qur'an, discussing 58:12 and 58:13 together, adds that some hypocrites sought private audiences in order to hurt the sincere Muslims.",
            "bn": "হুকুমটি কেন এসেছিল, দুই আয়াতের একসঙ্গে আলোচনায় তার বর্ণনা আছে। ইবন কাসীর আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন: মুসলমানেরা রাসূলুল্লাহ ﷺ-কে এত বেশি প্রশ্ন করতেন যে তাঁর জন্য তা কষ্টকর হয়ে উঠেছিল। আল্লাহ তখন তাঁর নবীর বোঝা হালকা করতে চাইলেন। মাআরিফুল কুরআন ৫৮:১২ ও ৫৮:১৩ একসঙ্গে আলোচনা করে আরও বলে, কিছু মুনাফিক একান্ত সাক্ষাৎ চাইত খাঁটি মুসলমানদের কষ্ট দেওয়ার উদ্দেশ্যে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear of Want, or of Permanence",
          "bn": "অভাবের ভয়, নাকি বিধান টিকে থাকার"
        },
        "p": [
          {
            "en": "At-Tabari begins with the word. The root meaning of ishfaq in the speech of the Arabs, he says, is fear and wariness, and here it means: did you fear that presenting the charity would bring want and poverty? The Muyassar gives the same sense in a line: did you fear poverty if you gave charity before consulting the Messenger of Allah?",
            "bn": "তাবারী শুরু করেন শব্দটি দিয়ে। তাঁর কথায়, আরবদের ভাষায় ইশফাকের মূল অর্থ ভয় ও সতর্কতা। এখানে এর মানে: সদাকা আগে দিলে অভাব আর দারিদ্র্য আসবে, তোমরা কি এই ভয় পেলে? মুয়াসসার একই অর্থ ছোট্ট করে বলে: আল্লাহর রাসূলের সঙ্গে একান্তে কথা বলার আগে সদাকা দিলে গরিব হয়ে যাবে, তোমরা কি এই ভয় করলে?"
          },
          {
            "en": "Ibn Abbas is reported with a sharper word. Al-Qurtubi and al-Baghawi both carry from him a-bakhiltum, were you miserly with the charity? Al-Baghawi glosses the meaning as fear of want and need if you gave. Al-Qurtubi sets beside it 'it was said: you feared', defines ishfaq as fear of something disliked, and joins all three senses: you feared, you were miserly, and it weighed on you. Ibn Kathir reads the fear differently: were you afraid that this duty of charity before consulting the Messenger would continue to bind you?",
            "bn": "ইবন আব্বাস (রাঃ)-এর নামে আরও তীক্ষ্ণ একটি শব্দ এসেছে। কুরতুবী ও বাগাভী দুজনেই তাঁর থেকে আনেন: আ-বাখিলতুম, তোমরা কি সদাকা দিতে কৃপণতা করলে? বাগাভী অর্থটা খুলে বলেন: দান করলে অভাব আর টানাটানিতে পড়বে, এই ভয়। কুরতুবী এর পাশে রাখেন 'বলা হয়েছে: তোমরা ভয় পেলে', আর ইশফাকের সংজ্ঞা দেন অপছন্দনীয় কিছুর ভয় হিসেবে। তারপর তিনটি অর্থ জুড়ে দেন: তোমরা ভয় পেলে, কৃপণতা করলে, আর কাজটা তোমাদের কাছে ভারী লাগল। ইবন কাসীর ভয়টাকে পড়েন অন্যভাবে: রাসূলের সঙ্গে কথা বলার আগে সদাকার এই বিধান তোমাদের উপর বহাল থেকে যাবে, তোমরা কি এই ভয় পেলে?"
          }
        ]
      },
      {
        "h": {
          "en": "Ten Nights or a Single Hour",
          "bn": "দশ রাত, নাকি এক ঘণ্টা"
        },
        "p": [
          {
            "en": "How long did the rule stand? The commentaries give several answers, each under a name. Al-Qurtubi and al-Baghawi both report Muqatil ibn Hayyan: it lasted ten nights and was then abrogated. Al-Kalbi appears in both books, but not in the same words: in al-Qurtubi he says it lasted only a single night, in al-Baghawi only an hour of the day. Al-Qurtubi then reports Ibn Abbas, that only an hour of the day remained before it was abrogated, and says Qatadah said the same.",
            "bn": "বিধানটি কতদিন বহাল ছিল? তাফসীরগুলো কয়েকটি উত্তর দেয়, প্রতিটি কারও না কারও নামে। কুরতুবী ও বাগাভী দুজনেই মুকাতিল ইবন হাইয়ানের কথা আনেন: এটি দশটি রাত বহাল ছিল, তারপর রহিত হয়। কালবীর নাম দুই কিতাবেই আছে, তবে একই কথায় নয়। কুরতুবীতে তিনি বলেন, এটি ছিল মাত্র এক রাত, আর বাগাভীতে বলেন, দিনের মাত্র এক ঘণ্টা। এরপর কুরতুবী ইবন আব্বাস (রাঃ)-এর কথা আনেন যে, রহিত হওয়ার আগে দিনের মাত্র এক ঘণ্টা বাকি ছিল। তিনি বলেন, কাতাদাও একই কথা বলেছেন।"
          },
          {
            "en": "Ibn Kathir has Qatadah too, through Ma'mar: the verse was abrogated, and it was nothing but an hour of a day. He also records, through Abd ar-Razzaq, that Mujahid said Ali said nobody acted on it but him until it was abrogated, with a narrator adding: 'and I reckon he said: it was only an hour.' Al-Qurtubi closes his list with wallahu a'lam, Allah knows best. The figures differ, and they are left differing here.",
            "bn": "ইবন কাসীরও মা'মারের সূত্রে কাতাদার কথা আনেন: আয়াতটি রহিত, আর তা ছিল দিনের এক ঘণ্টা মাত্র। আব্দুর রাযযাকের সূত্রে তিনি এটাও লিপিবদ্ধ করেন যে, মুজাহিদ বলেছেন, আলী (রাঃ) বলেছেন: রহিত হওয়া পর্যন্ত আমি ছাড়া কেউ এর উপর আমল করেনি। সঙ্গে একজন বর্ণনাকারী যোগ করেন, 'আমার ধারণা, তিনি এটাও বলেছেন: তা ছিল মাত্র এক ঘণ্টা।' কুরতুবী তাঁর তালিকা শেষ করেন ওয়াল্লাহু আ'লাম বলে, অর্থাৎ আল্লাহই ভালো জানেন। সংখ্যাগুলো আলাদা, এখানেও সেগুলো আলাদাই থাকছে।"
          },
          {
            "en": "The reports also differ on what lifted the rule. Ibn Kathir carries from Ikrimah and al-Hasan al-Basri that it was abrogated by the verse after it, namely this verse. From Ibn Abbas, through al-Awfi, he carries that the Muslims used to give charity before consulting, and when zakah was revealed this was abrogated; al-Qurtubi likewise says the obligation of zakah abrogated this charity. Qatadah and Muqatil ibn Hayyan, in Ibn Kathir's report, name the relief as the closing words of 58:12: if you find nothing.",
            "bn": "বিধানটি কিসে উঠে গেল, তা নিয়েও বর্ণনা ভিন্ন। ইবন কাসীর ইকরিমা ও হাসান বসরীর কথা আনেন: পরের আয়াত, মানে এই আয়াতটিই একে রহিত করেছে। আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে তিনি আনেন, মুসলমানেরা পরামর্শের আগে সদাকা দিতেন, তারপর যাকাতের হুকুম নাজিল হলে এটি রহিত হয়ে যায়। কুরতুবীও বলেন, যাকাত ফরজ হওয়ায় এই সদাকা রহিত হয়েছে। আর ইবন কাসীরের বর্ণনায় কাতাদা ও মুকাতিল ইবন হাইয়ান ছাড়ের কথাটি দেখান ৫৮:১২ আয়াতের শেষ অংশে: যদি তোমরা কিছু না পাও।"
          }
        ]
      },
      {
        "h": {
          "en": "What Is Reported of Ali",
          "bn": "আলী (রাঃ) সম্পর্কে বর্ণনা"
        },
        "p": [
          {
            "en": "Ibn Kathir introduces the best-known report with a cautious phrase, qad qila, it has been said: that nobody acted on this verse before its abrogation except Ali ibn Abi Talib. He then gives Mujahid's account through Ibn Abi Najih. They were forbidden to consult the Prophet privately until they gave charity, and only Ali consulted him; he presented a dinar in charity, consulted the Prophet and asked him about ten matters, and then the concession was revealed.",
            "bn": "সবচেয়ে পরিচিত বর্ণনাটি ইবন কাসীর শুরু করেন সাবধানী এক শব্দে: কাদ কীলা, বলা হয়েছে। কথাটা হলো, রহিত হওয়ার আগে আলী ইবন আবী তালিব (রাঃ) ছাড়া কেউ এ আয়াতের উপর আমল করেননি। তারপর তিনি ইবন আবী নাজীহের সূত্রে মুজাহিদের বর্ণনা দেন। সদাকা না দেওয়া পর্যন্ত নবী ﷺ-এর সঙ্গে একান্তে কথা বলতে তাদের নিষেধ করা হয়েছিল। তখন কেবল আলী (রাঃ) তাঁর সঙ্গে একান্তে কথা বলেন। তিনি একটি দীনার সদাকা দিলেন, তারপর নবী ﷺ-এর সঙ্গে কথা বলে তাঁকে দশটি বিষয়ে প্রশ্ন করলেন। এরপর ছাড়ের আয়াত নাজিল হলো।"
          },
          {
            "en": "Through Layth ibn Abi Sulaym, also from Mujahid, Ibn Kathir reports Ali saying: there is a verse in the Book of Allah that nobody acted on before me and nobody will act on after me. I had a dinar and changed it for ten dirhams, and whenever I consulted the Messenger of Allah privately I gave a dirham in charity. Ma'arif al-Qur'an, in its combined note, likewise says Ali was the first to act on it, with a dinar. These are reports the tafsirs carry; no grading is given for them here.",
            "bn": "লাইস ইবন আবী সুলাইমের সূত্রে, এটিও মুজাহিদ থেকে, ইবন কাসীর আলী (রাঃ)-এর এই উক্তি আনেন: আল্লাহর কিতাবে একটি আয়াত আছে, যার উপর আমার আগে কেউ আমল করেনি, আমার পরেও কেউ করবে না। আমার কাছে একটি দীনার ছিল, সেটা ভাঙিয়ে দশটি দিরহাম নিলাম। রাসূলুল্লাহ ﷺ-এর সঙ্গে যখনই একান্তে কথা বলতাম, এক দিরহাম সদাকা দিতাম। মাআরিফুল কুরআনও তার যৌথ আলোচনায় বলে, আলী (রাঃ)-ই প্রথম এর উপর আমল করেন, একটি দীনার দিয়ে। এগুলো তাফসীরে আনা বর্ণনা, এখানে এগুলোর কোনো মান উল্লেখ করা হচ্ছে না।"
          },
          {
            "en": "Ali, in at-Tirmidhi: \"When (the following) was revealed: 'O you who believe! When you consult the Messenger in private, spend something in charity before your private consultation.' The Prophet said to me: 'What do you think? A dinar?' I said: 'They will not be able to.' He said: 'Then half a Dinar?' I said: 'They will not be able.' He said: 'Then how much?' I said: 'A barley corn.' He said: 'You made it too little.'\" He said: \"So the Ayah was revealed: 'Are you afraid of spending in charity before your private consultation?'\" He said: \"It was about my case for which Allah lightened the burden upon this Ummah.\"",
            "bn": "তিরমিযীর বর্ণনায় আলী (রাঃ) বলেন: \"যখন নাজিল হলো, 'হে মুমিনগণ, তোমরা যখন রাসূলের সঙ্গে একান্তে পরামর্শ করো, তখন পরামর্শের আগে কিছু সদাকা দাও', নবী ﷺ আমাকে বললেন: 'তোমার কী মত? এক দীনার?' আমি বললাম: 'তারা তা পারবে না।' তিনি বললেন: 'তাহলে আধা দীনার?' আমি বললাম: 'তারা পারবে না।' তিনি বললেন: 'তাহলে কত?' আমি বললাম: 'একটি যব।' তিনি বললেন: 'তুমি তো খুব কম ধরলে।'\" আলী (রাঃ) বলেন: \"তখন নাজিল হলো: 'পরামর্শের আগে সদাকা দিতে কি তোমরা ভয় পেয়ে গেলে?'\" তিনি আরও বলেন: \"আমার ব্যাপারেই আল্লাহ এই উম্মতের বোঝা হালকা করেছেন।\""
          },
          {
            "en": "At-Tirmidhi (3300) grades it hasan gharib, adding that it is known only through this route, and explains sha'irah, the barley-corn, as the weight of a barley-grain of gold. Ibn Kathir cites that grading as at-Tirmidhi's and gives the same narration through Ibn Jarir and Abu Ya'la. The collector's verdict stands as he gave it: hasan, with the qualification gharib, and nothing stronger. The published English prints barely corn; it is corrected to barley here.",
            "bn": "তিরমিযী (৩৩০০) এর মান দিয়েছেন হাসান গরীব, সঙ্গে বলেছেন, কেবল এই সূত্রেই এটি জানা যায়। শা'ঈরা, অর্থাৎ যব, শব্দের অর্থও তিনি বলে দেন: সোনার একটি যবের দানার ওজন। ইবন কাসীর এই মানকে তিরমিযীর বলেই উল্লেখ করেন, আর একই বর্ণনা ইবন জারীর ও আবূ ইয়া'লার সূত্রেও আনেন। সংকলক যে রায় দিয়েছেন, তা সেভাবেই থাকবে: হাসান, সঙ্গে গরীব শর্ত, এর চেয়ে জোরালো কিছু নয়। প্রকাশিত ইংরেজিতে ‘barely corn’ ছাপা আছে; এখানে তা ‘barley’ করে নেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Qurtubi Weighs It Differently",
          "bn": "কুরতুবীর ভিন্ন বিচার"
        },
        "p": [
          {
            "en": "Al-Qurtubi mentions what is narrated from Ali only to set it aside. \"What is narrated from Ali is weak,\" he writes, \"because Allah the Exalted said fa-idh lam taf'alu, since you did not, and this indicates that nobody gave anything in charity.\" He also reads the address as aimed at those who had something to give, and draws a principle of law from the passage: it shows that a ruling may be abrogated before it has been acted upon.",
            "bn": "আলী (রাঃ) থেকে বর্ণিত কথাটি কুরতুবী উল্লেখ করেন কেবল তা নাকচ করার জন্য। তিনি লেখেন, \"আলী (রাঃ) থেকে যা বর্ণিত, তা দুর্বল, কারণ আল্লাহ তা'আলা বলেছেন ফা-ইয লাম তাফ'আলূ, যেহেতু তোমরা করোনি। এ থেকে বোঝা যায়, কেউ কোনো কিছুই সদাকা দেয়নি।\" তাঁর মতে সম্বোধনটা তাদের প্রতি, যাদের দেওয়ার মতো কিছু ছিল। এই অংশ থেকে তিনি ফিকহের একটি মূলনীতিও বের করেন: কোনো বিধানের উপর আমল হওয়ার আগেই তা রহিত হতে পারে।"
          },
          {
            "en": "Here the sources genuinely part. Ibn Kathir and Ma'arif al-Qur'an report that Ali acted on the verse; al-Qurtubi, on the strength of the verse's own wording, judges what is narrated from Ali weak. This article takes no side between them. One detail can be stated without taking a side: the at-Tirmidhi wording quoted above concerns the amount and the lightening of the burden, and does not itself say that Ali gave anything.",
            "bn": "এখানে উৎসগুলো সত্যিই আলাদা পথে গেছে। ইবন কাসীর ও মাআরিফুল কুরআন বর্ণনা করে যে আলী (রাঃ) আয়াতের উপর আমল করেছিলেন। কুরতুবী আয়াতের নিজের শব্দের ভিত্তিতে আলী (রাঃ) থেকে বর্ণিত কথাকে দুর্বল বলেন। এই লেখা তাদের মধ্যে কোনো পক্ষ নিচ্ছে না। তবে পক্ষ না নিয়েও একটা কথা বলা যায়: উপরে উদ্ধৃত তিরমিযীর বর্ণনাটি পরিমাণ আর বোঝা হালকা হওয়ার কথা বলে। আলী (রাঃ) কিছু দিয়েছিলেন, এমন কথা তার শব্দে নেই।"
          },
          {
            "en": "The reports also speak of the many who did not give. Ibn Abbas, in Ibn Kathir's report, says that many people held back and stopped asking, and that Allah then widened things for them and did not constrict. Ma'arif al-Qur'an says most of the Companions were unable to act on it because of financial constraints. The texts say this and no more. These verses describe a particular moment in the Prophet's community, and they license nothing against any Companion, nor against any living person or community.",
            "bn": "যারা দেয়নি, সেই অনেকের কথাও বর্ণনাগুলোতে আছে। ইবন কাসীরের বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, অনেক মানুষ বিরত থাকলেন আর প্রশ্ন করা বন্ধ করলেন, তারপর আল্লাহ তাদের জন্য প্রশস্ত করে দিলেন, সংকীর্ণ করলেন না। মাআরিফুল কুরআন বলে, আর্থিক টানাটানির কারণে অধিকাংশ সাহাবী এর উপর আমল করতে পারেননি। গ্রন্থগুলো এটুকুই বলে, এর বেশি নয়। এ আয়াতগুলো নবী ﷺ-এর সমাজের একটি বিশেষ মুহূর্তের কথা বলে। কোনো সাহাবীর বিরুদ্ধে, কিংবা আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো কিছুর অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading Wa-Taba Allahu Alaykum",
          "bn": "ওয়া তাবাল্লাহু আলাইকুমের ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Wa taba Allahu 'alaykum: and Allah has turned to you. The commentators say what this turning consisted of. For al-Qurtubi it means that Allah abrogated that ruling. Al-Baghawi explains it as: He overlooked it for you and did not punish you for leaving the charity. He records another reading in which the 'and' is merely connective, so that the sense becomes: if you do not, Allah has turned to you and abrogated the charity. The Muyassar joins two ideas: Allah turned to you, and granted you a concession not to do it.",
            "bn": "ওয়া তাবাল্লাহু আলাইকুম: আর আল্লাহ তোমাদের দিকে ফিরেছেন। এই ফেরার মানে কী, তাফসীরকারেরা তা বলে দেন। কুরতুবীর কাছে এর অর্থ, আল্লাহ ওই বিধান রহিত করলেন। বাগাভীর ব্যাখ্যা: তিনি তোমাদের বেলায় বিষয়টি উপেক্ষা করলেন, সদাকা না দেওয়ার জন্য তোমাদের শাস্তি দিলেন না। তিনি আরেকটি পাঠও উল্লেখ করেন, যেখানে 'ওয়া' অব্যয়টি কেবল সংযোগের কাজ করে। তখন অর্থ দাঁড়ায়: যদি তোমরা না করো, আল্লাহ তোমাদের দিকে ফিরেছেন এবং সদাকার বিধান রহিত করেছেন। মুয়াসসার দুটি ভাবকে জুড়ে দেয়: আল্লাহ তোমাদের দিকে ফিরলেন, আর না করার অনুমতি দিলেন।"
          },
          {
            "en": "As-Sa'di takes the clause step by step. 'Since you did not' means that presenting the charity did not come easily to you, and that alone, he says, would not suffice, because a command does not depend on being easy for the servant; this is why Allah qualified it with 'and Allah has turned to you', meaning He pardoned you for it. At-Tabari paraphrases the clause as Allah granting them tawbah for leaving the charity. The article adds no charge of its own.",
            "bn": "সা'দী বাক্যটিকে ধাপে ধাপে খোলেন। 'যেহেতু তোমরা করোনি' মানে, সদাকা আগে দেওয়া তোমাদের কাছে সহজ ঠেকেনি। তাঁর মতে শুধু এটুকু যথেষ্ট হতো না, কারণ কোনো হুকুম বান্দার কাছে সহজ হতেই হবে, এমন শর্ত নেই। তাই আল্লাহ এর সঙ্গে জুড়ে দিলেন 'আর আল্লাহ তোমাদের দিকে ফিরেছেন', অর্থাৎ তিনি তোমাদের তা মাফ করে দিলেন। তাবারী বাক্যটির ব্যাখ্যা দেন এভাবে: সদাকা ছেড়ে দেওয়ার ব্যাপারে আল্লাহ তোমাদের তওবা দান করলেন। এই লেখা নিজে থেকে কোনো অভিযোগ যোগ করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Prayer, Zakah and Obedience",
          "bn": "নামাজ, যাকাত আর আনুগত্য"
        },
        "p": [
          {
            "en": "Then come the commands, in the verse's order: fa-aqimu as-salah, so establish the prayer; wa atu az-zakah, and give the zakah; wa ati'u Allaha wa rasulah, and obey Allah and His Messenger. At-Tabari reads the first two as the obligations Allah had made binding on them and had not lifted, and obedience as obedience in what He commanded and what He forbade. Qatadah, in at-Tabari's chain, calls prayer and zakah two binding obligations in which nobody has any way back, and says this verse abrogated the earlier charity.",
            "bn": "তারপর আসে হুকুমগুলো, আয়াতের নিজের ক্রমে: ফা-আকীমুস সালাহ, তাই নামাজ কায়েম করো; ওয়া আতুয যাকাহ, আর যাকাত দাও; ওয়া আতী'উল্লাহা ওয়া রাসূলাহ, আর আল্লাহ ও তাঁর রাসূলের আনুগত্য করো। তাবারী প্রথম দুটিকে পড়েন সেই ফরজ হিসেবে, যা আল্লাহ তাদের উপর বাধ্যতামূলক করেছেন এবং তুলে নেননি। আর আনুগত্য মানে তাঁর আদেশ ও নিষেধ দুটোতেই আনুগত্য। তাবারীর সনদে কাতাদা নামাজ ও যাকাতকে বলেন দুটি অবশ্যপালনীয় ফরজ, যা থেকে কারও ফিরে যাওয়ার সুযোগ নেই। তিনি আরও বলেন, এই আয়াত আগের সদাকার বিধান রহিত করেছে।"
          },
          {
            "en": "As-Sa'di gives each command its weight: the prayer established with its pillars, conditions and limits, and the obligatory zakah paid from your wealth to those entitled to it. These two, he says, are the mothers of bodily and financial worship, and whoever performs them as the law requires has fulfilled the rights of Allah and of His servants. Obedience he calls the most comprehensive of commands: following what Allah and His Messenger order, avoiding what they forbid and believing what they told. Al-Qurtubi divides it: obey Allah in His obligations, and His Messenger in his sunnah.",
            "bn": "সা'দী প্রতিটি হুকুমকে তার ওজন দেন। নামাজ কায়েম হবে তার রুকন, শর্ত আর সব সীমাসহ। যাকাত হলো ফরজ যাকাত, যা সম্পদ থেকে হকদারদের কাছে পৌঁছে দিতে হয়। তাঁর মতে এ দুটি শারীরিক ও আর্থিক ইবাদতের মূল। যে এ দুটি শরীয়তের নিয়মমতো আদায় করে, সে আল্লাহর হক ও বান্দার হক দুটোই আদায় করল। আনুগত্যকে তিনি বলেন সবচেয়ে ব্যাপক হুকুম: আদেশ মানা, নিষেধ থেকে দূরে থাকা, আর আল্লাহ ও রাসূল যা জানিয়েছেন তা সত্য বলে মেনে নেওয়া। কুরতুবী আনুগত্যকে দুই ভাগে বলেন: আল্লাহর আনুগত্য তাঁর ফরজগুলোতে, রাসূলের আনুগত্য তাঁর সুন্নাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Courtesy That Was Never Lifted",
          "bn": "যে আদব রহিত হয়নি"
        },
        "p": [
          {
            "en": "As-Sa'di draws the clearest line between what changed and what did not. Allah, seeing the believers' apprehension and the hardship of the charities at every consultation, made the matter easy and did not take them to task for leaving it. But reverence and respect for the Messenger remained as they were, unabrogated, because the charity was legislated for the sake of something else and was not an aim in itself. The aim, he says, was courtesy towards the Messenger and honouring him.",
            "bn": "কী বদলাল আর কী বদলাল না, সা'দী তার মধ্যে সবচেয়ে স্পষ্ট রেখা টানেন। প্রতিটি পরামর্শের সময় সদাকার যে কষ্ট, আর মুমিনদের যে শঙ্কা, আল্লাহ তা দেখে বিষয়টি সহজ করে দিলেন, সদাকা না দেওয়ার জন্য তাদের পাকড়াও করলেন না। কিন্তু রাসূলের প্রতি সম্মান আর শ্রদ্ধা যেমন ছিল তেমনই রইল, তা রহিত হয়নি। কারণ সদাকার বিধানটি ছিল অন্য কিছুর জন্য, নিজেই লক্ষ্য ছিল না। তাঁর কথায়, আসল লক্ষ্য ছিল রাসূলের সঙ্গে আদব রক্ষা আর তাঁকে মর্যাদা দেওয়া।"
          },
          {
            "en": "Ma'arif al-Qur'an, in its combined note, makes a related point in its own way. The ordinance was repealed, it says, yet it achieved its basic purpose. The Muslims, out of sincere love, avoided protracted audiences with the Prophet so that he would not be inconvenienced, while the hypocrites avoided them for fear of being recognised and exposed.",
            "bn": "মাআরিফুল কুরআন তার যৌথ আলোচনায় নিজের ভঙ্গিতে কাছাকাছি একটি কথা বলে। বিধানটি রহিত হয়েছে, তবু তার মূল উদ্দেশ্য পূরণ হয়েছে। মুসলমানেরা খাঁটি ভালোবাসা থেকে নবী ﷺ-এর সঙ্গে দীর্ঘ একান্ত সাক্ষাৎ এড়িয়ে চলতেন, যাতে তাঁর কোনো কষ্ট না হয়। আর মুনাফিকরা তা এড়িয়ে চলত ধরা পড়ে যাওয়ার আর মুখোশ খুলে যাওয়ার ভয়ে।"
          },
          {
            "en": "The verse ends: wallahu khabirun bima ta'malun, and Allah is aware of what you do. At-Tabari explains that Allah has full knowledge of their deeds and counts them, in order to repay them; the Muyassar says He will recompense them. As-Sa'di adds that Allah knows not only the deeds but the manner in which they were done, and repays according to His knowledge of what is in their hearts, which is why the measure is sincerity and excellence. The duties that remain are weighed by Him who sees how they are done.",
            "bn": "আয়াতটি শেষ হয়: ওয়াল্লাহু খাবীরুম বিমা তা'মালূন, তোমরা যা করো আল্লাহ তার পূর্ণ খবর রাখেন। তাবারী ব্যাখ্যা করেন, আল্লাহ তাদের আমল সম্পর্কে পুরোপুরি জানেন এবং সেগুলো গুনে রাখেন, যাতে তার প্রতিদান দেন। মুয়াসসার বলে, তিনি সেগুলোর প্রতিদান দেবেন। সা'দী যোগ করেন, আল্লাহ শুধু আমল নয়, কীভাবে তা করা হয়েছে তাও জানেন, আর অন্তরে যা আছে সে জ্ঞান অনুযায়ী প্রতিদান দেন। তাই মাপকাঠি হলো ইখলাস আর ইহসান। যে দায়িত্বগুলো রয়ে গেল, সেগুলো যিনি মাপেন, তিনি দেখেন কীভাবে তা পালন করা হচ্ছে।"
          }
        ]
      }
    ]
  },
  "58:16": {
    "sections": [
      {
        "h": {
          "en": "Ten Words After a Warning",
          "bn": "সতর্কবাণীর পরে দশ শব্দ"
        },
        "p": [
          {
            "en": "Ittakhadhu aymanahum junnatan fa-saddu 'an sabil Allah fa-lahum 'adhabun muhin: they took their oaths as a shield, and so they barred from Allah's way, and theirs is a humiliating punishment. Ten Arabic words, and they come straight after a portrait. Verse 58:14 describes people who take as allies a people with whom Allah is angry, who are neither of the believers nor of them, and who swear to a lie while they know. Verse 58:15 answers that Allah has prepared for them a severe punishment. This verse says what the oath was for.",
            "bn": "ইত্তাখাযূ আইমানাহুম জুন্নাতান ফাসাদ্দূ আন সাবীলিল্লাহি ফালাহুম আযাবুম মুহীন: তারা নিজেদের শপথগুলোকে ঢাল বানিয়ে নিয়েছে, এভাবে আল্লাহর পথ থেকে বাধা দিয়েছে, তাই তাদের জন্য আছে অপমানজনক শাস্তি। আরবিতে মোট দশটি শব্দ, আর এগুলো আসে এক চিত্রের ঠিক পরেই। ৫৮:১৪ আয়াতে এমন লোকদের কথা, যারা আল্লাহর ক্রোধে পড়া এক সম্প্রদায়কে বন্ধু বানায়। তারা না মু'মিনদের দলে, না ওদের দলে, আর জেনেশুনে মিথ্যার উপর কসম খায়। ৫৮:১৫ আয়াত জানায়, আল্লাহ তাদের জন্য কঠিন শাস্তি তৈরি রেখেছেন। এ আয়াত বলে দেয়, সেই শপথ আসলে কোন কাজে লাগানো হতো।"
          },
          {
            "en": "The same opening appears in 63:2, and the article on that verse already covers the word junnah, the question of whose turning is meant, and a variant reading. What differs is the close. In al-Munafiqun the sentence ends on a verdict, that evil is what they used to do; here it ends on a punishment that humiliates. The middle clause is read differently too. At-Tabari is the clearest case: under 63:2 he explains fa-saddu as their own turning away from Allah's religion, while here he reads it as something done to the believers.",
            "bn": "একই শুরু আছে ৬৩:২ আয়াতে। জুন্নাহ শব্দের অর্থ, কে কাকে ফেরাল সেই প্রশ্ন, আর একটি ভিন্ন কিরাআত, এসব সেখানকার প্রবন্ধে আলোচিত হয়েছে। পার্থক্য শেষাংশে। সূরা মুনাফিকূনে বাক্যটি থামে এক রায়ে: তারা যা করত তা কতই না মন্দ। এখানে থামে অপমানজনক শাস্তিতে। মাঝের অংশটিও দুই জায়গায় দুইভাবে পড়া হয়েছে, আর তাবারী এর সবচেয়ে স্পষ্ট উদাহরণ। ৬৩:২ আয়াতে তিনি ফাসাদ্দূ-র অর্থ করেন তারা নিজেরাই আল্লাহর দ্বীন থেকে মুখ ফিরিয়ে নিল। অথচ এখানে তাঁর ব্যাখ্যায় এটা মু'মিনদের সঙ্গে করা এক কাজ।"
          }
        ]
      },
      {
        "h": {
          "en": "Safe From What, Exactly",
          "bn": "আসলে কিসের থেকে বাঁচা"
        },
        "p": [
          {
            "en": "At-Tabari names the danger in plain terms. They made their swearing a cover by which they shielded themselves from being killed and defended their lives, their wealth and their offspring; whenever their hypocrisy came to light, they swore by Allah to the believers that they were of them. Al-Baghawi repeats the line almost word for word and adds one adjective to aymanahum: their lying oaths. Al-Muyassar joins two purposes, protection from being killed because of their disbelief, and keeping the Muslims from fighting them and taking their wealth.",
            "bn": "তাবারী বিপদটার নাম সরাসরি বলেন। তারা কসমকে আড়াল বানিয়েছিল, যাতে নিহত হওয়া থেকে বাঁচে আর নিজেদের জান, মাল ও সন্তানদের রক্ষা করতে পারে। যখনই তাদের মুনাফিকি ধরা পড়ত, তারা মু'মিনদের সামনে আল্লাহর নামে কসম খেত যে তারা তাদেরই লোক। বাগাভী প্রায় হুবহু একই কথা বলেন, শুধু আইমানাহুম শব্দের সঙ্গে একটি বিশেষণ জুড়ে দেন: তাদের মিথ্যা শপথ। মুয়াসসার দুটি উদ্দেশ্য একসঙ্গে ধরেন। এক, কুফরির কারণে নিহত হওয়া থেকে রক্ষা। দুই, মুসলিমরা যেন তাদের সঙ্গে লড়াই না করে, তাদের সম্পদ না নেয়।"
          },
          {
            "en": "As-Sa'di names a different threat. The shield, he says, was a turs and a protection by which they guarded themselves from the blame of Allah, His Messenger and the believers. Under 63:2 he had named the charge of hypocrisy as what they feared; here it is reproach itself. The difference is small but telling. At-Tabari and al-Baghawi describe an oath raised against the sword, as-Sa'di an oath raised against censure. Either fear can make a person reach for words he does not mean.",
            "bn": "সা'দী অন্য এক বিপদের কথা বলেন। তাঁর ভাষায় এ ঢাল ছিল তুরস, এক প্রতিরক্ষা, যা দিয়ে তারা আল্লাহ, তাঁর রসূল ও মু'মিনদের তিরস্কার থেকে নিজেদের বাঁচাত। ৬৩:২ আয়াতে তিনি বলেছিলেন, তারা ভয় পেত মুনাফিক বলে চিহ্নিত হওয়াকে। এখানে ভয়টা খোদ তিরস্কারের। তফাতটা ছোট, তবু অর্থবহ। তাবারী ও বাগাভীর বর্ণনায় শপথ ওঠে তলোয়ারের সামনে, আর সা'দীর বর্ণনায় নিন্দার সামনে। দুই ভয়ের যেকোনোটিই মানুষকে এমন কথা বলিয়ে নিতে পারে, যা সে মনে মনে বিশ্বাস করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Ruling Their Oaths Blocked",
          "bn": "শপথে আটকে যাওয়া বিধান"
        },
        "p": [
          {
            "en": "At-Tabari's reading of fa-saddu here turns on one word he adds, fihim: Allah's way concerning them. Their oaths barred the believers from applying Allah's way to the hypocrites themselves. His reasoning runs like this. They were in truth among the deniers, and Allah's way had set out how the open deniers of that time were to be treated. By swearing that they were believers and were of them, the hypocrites shielded themselves from that treatment, so the believers could not apply it to them, and they claimed the protection that belongs to the people of faith.",
            "bn": "এখানে ফাসাদ্দূ-র ব্যাখ্যায় তাবারী একটি শব্দ যোগ করেন, ফীহিম: তাদের ব্যাপারে আল্লাহর পথ। অর্থাৎ শপথ দিয়ে তারা মু'মিনদের ঠেকিয়ে রেখেছিল, যাতে মুনাফিকদের উপর আল্লাহর বিধান প্রয়োগ না হয়। তাঁর যুক্তি এরকম। ভেতরে ভেতরে তারা ছিল অস্বীকারকারীদেরই দলে। সে যুগে যারা প্রকাশ্যে অস্বীকার করত, তাদের সঙ্গে কেমন আচরণ হবে, আল্লাহর পথ তা নির্ধারণ করে দিয়েছিল। মুনাফিকরা কসম খেয়ে বলত তারা মু'মিন, তারা মু'মিনদেরই লোক। এভাবে তারা সেই আচরণ থেকে নিজেদের আড়াল করল, ফলে মু'মিনরা তা তাদের উপর প্রয়োগ করতে পারল না। আর ঈমানদারদের যে নিরাপত্তা প্রাপ্য, তা তারা নিজেদের জন্য আদায় করে নিল।"
          },
          {
            "en": "Al-Baghawi says the same in fewer words: they barred the believers from striving against them by fighting and by taking their wealth. Al-Qurtubi lists it second among his readings, under 'it is said': that they barred the believers from killing them for the disbelief their hypocrisy had shown. On this reading the oath worked on its own terms. It held because, as the abridged Ibn Kathir puts it two verses later, people were obliged to treat them as the Muslims they claimed to be.",
            "bn": "বাগাভী একই কথা আরও সংক্ষেপে বলেন: তারা মু'মিনদেরকে তাদের বিরুদ্ধে জিহাদ থেকে, অর্থাৎ হত্যা ও সম্পদ নেওয়া থেকে বিরত রেখেছিল। কুরতুবী 'বলা হয়' শব্দে এ মতটিকে তাঁর তালিকার দ্বিতীয় স্থানে রাখেন: মুনাফিকি থেকে যে কুফর প্রকাশ পেয়েছিল, তার জন্য তাদের হত্যা করা থেকে তারা মু'মিনদের ঠেকিয়েছিল। এ ব্যাখ্যায় শপথ নিজের হিসাবে সফলই হয়েছিল। কারণ ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ দুই আয়াত পরে যেমন বলে, তারা নিজেদের যা দাবি করত, মানুষ তাদের সঙ্গে সেই মুসলিম হিসেবেই আচরণ করতে বাধ্য ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Turned Aside by Trust",
          "bn": "ভরসা করেই পথ হারানো"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the barring outward, onto the people around them. They showed faith and hid disbelief and protected themselves with lying oaths, so that many who did not know the truth of their affair thought them truthful and were deceived by them; through this, some people were barred from Allah's way. On this reading the harm lies in the trust. A sworn word from someone who prays in the same rows carries weight, and when it is false it misleads in a way an open denial could not.",
            "bn": "ইবন কাসীর বাধাটাকে দেখেন বাইরের দিকে, চারপাশের মানুষের উপর। তারা ঈমান দেখাত, কুফর লুকিয়ে রাখত, আর মিথ্যা কসম দিয়ে নিজেদের আগলে রাখত। ফলে যারা তাদের আসল অবস্থা জানত না, তাদের অনেকে ভাবল এরা সত্যবাদী, আর তাদের ধোঁকায় পড়ল। এভাবেই কিছু মানুষ আল্লাহর পথ থেকে বাধা পেল। এ পাঠে ক্ষতিটা ঘটে ভরসার ভেতর দিয়ে। একই কাতারে নামায পড়া লোকের কসমের ওজন আছে। সে কসম মিথ্যা হলে যে বিভ্রান্তি ছড়ায়, খোলাখুলি অস্বীকার তা পারত না।"
          },
          {
            "en": "Al-Muyassar and as-Sa'di hold both directions at once: they barred themselves and others. Al-Muyassar names the way as Islam. As-Sa'di describes it by where it ends: the path that brings whoever travels it to the Gardens of Bliss, so that whoever is turned from it has nothing left but the path that leads to Hellfire. Al-Qurtubi defines sadd as prevention and gives the way first as Islam, then two readings under 'it is said': the ruling of killing them, already met, and spreading alarming rumours, holding the Muslims back from jihad and frightening them.",
            "bn": "মুয়াসসার ও সা'দী দুই দিকই একসঙ্গে ধরেন: তারা নিজেরাও পথ থেকে সরেছে, অন্যদেরও সরিয়েছে। মুয়াসসার বলেন, সেই পথ ইসলাম। সা'দী পথটাকে চেনান তার শেষ মাথা দিয়ে। এ সেই পথ, যে তাতে চলে সে পৌঁছে যায় নিয়ামতে ভরা জান্নাতে। যে এ পথ থেকে বাধা পায়, তার সামনে জাহান্নামের পথ ছাড়া আর কিছু থাকে না। কুরতুবী সাদ্দ শব্দের অর্থ করেন বাধা দেওয়া, আর পথ বলতে প্রথমে বোঝান ইসলাম। তারপর 'বলা হয়' দিয়ে আরও দুটি মত আনেন। এক, তাদের হত্যার বিধান, যা আগেই এসেছে। দুই, ভয়ের গুজব ছড়ানো, মুসলিমদের জিহাদ থেকে পিছিয়ে দেওয়া আর তাদের মনে ভয় ঢোকানো।"
          },
          {
            "en": "These readings are not ranked here. One looks at the believers' hands, which the oath tied; another at the believers' hearts, which the oath deceived; a third at the hypocrites themselves, who left the road they claimed to walk. The single verb carries all of them, and each commentator named above chose where to put the weight. The disagreement is real, and it stays open in this article as it stands in the sources.",
            "bn": "এ মতগুলোর মধ্যে এখানে কোনো ক্রম টানা হচ্ছে না। একটি মত দেখে মু'মিনদের হাত, যা শপথে বাঁধা পড়েছিল। আরেকটি দেখে মু'মিনদের মন, যা শপথে প্রতারিত হয়েছিল। তৃতীয়টি দেখে মুনাফিকদের নিজেদের, যারা যে পথে চলার দাবি করত সে পথই ছেড়ে দিয়েছিল। একটিমাত্র ক্রিয়া এদের সবকটি অর্থ ধারণ করে। ওপরে যাঁদের নাম এসেছে, তাঁরা প্রত্যেকে নিজের মতো করে কোনো একটি দিকে জোর দিয়েছেন। মতভেদটা সত্যিকারের, আর উৎসে যেমন খোলা আছে, এ প্রবন্ধেও তেমনি খোলা থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Faith on the Tongue Alone",
          "bn": "ঈমান শুধু মুখে মুখে"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a reading of the first noun. Al-Hasan and Abu l-'Aliya, he says, read imanahum, with a kasra under the hamza, here and in al-Munafiqun: their faith, rather than aymanahum, their oaths. On that reading, he explains, it was their profession of faith that they took as a shield; their tongues believed out of fear of being killed, while their hearts disbelieved. The text of the mushaf reads aymanahum, and al-Qurtubi relays the other only as the reading of those two.",
            "bn": "প্রথম বিশেষ্যটির একটি ভিন্ন পাঠ কুরতুবী উল্লেখ করেন। তাঁর বর্ণনায় হাসান ও আবুল আলিয়া এখানে এবং সূরা মুনাফিকূনে পড়তেন ঈমানাহুম, হামযার নিচে যের দিয়ে। অর্থ দাঁড়ায় তাদের ঈমান, আইমানাহুম অর্থাৎ তাদের শপথ নয়। কুরতুবী ব্যাখ্যা করেন, এ পাঠে তাদের মুখের স্বীকৃতিটাকেই তারা ঢাল বানিয়েছিল। নিহত হওয়ার ভয়ে মুখ ঈমান আনল, অথচ অন্তর রয়ে গেল কাফির। মুসহাফে লেখা আছে আইমানাহুম, আর কুরতুবী অন্য পাঠটি কেবল ওই দুজনের পাঠ হিসেবেই উল্লেখ করেন।"
          },
          {
            "en": "The article on 63:2 gives the same reading to ad-Dahhak, through Ibn Kathir. Set beside the plain reading, it sharpens a point both share. An oath and a profession of faith are both words spoken in order to be believed, and either can be emptied of what it claims. On either reading, what the verse condemns is the gap between them and the heart: a tongue saying one thing so that the heart can go on holding another, and doing it safely.",
            "bn": "৬৩:২ আয়াতের প্রবন্ধে একই পাঠ এসেছে দাহহাকের নামে, ইবন কাসীরের সূত্রে। প্রচলিত পাঠের পাশে রাখলে এ পাঠ দুটির অভিন্ন কথাটাকে আরও ধারালো করে। শপথ আর ঈমানের ঘোষণা, দুটোই এমন কথা যা বলা হয় বিশ্বাস পাওয়ার জন্য। আর দুটোই ভেতর থেকে ফাঁপা হয়ে যেতে পারে। যে পাঠই ধরা হোক, আয়াত যার নিন্দা করে তা হলো মুখ আর অন্তরের ফারাক। মুখ এক কথা বলে, যাতে অন্তর নির্বিঘ্নে আরেক কথা আঁকড়ে থাকতে পারে।"
          },
          {
            "en": "The abridged English Ibn Kathir, commenting on the oath of 58:14 that this verse takes up, gives that oath a name. The hypocrites, it says, lie when they swear, knowing that they are lying, and this is called the vow of al-ghamus. It adds at once: we seek refuge with Allah from their ways. The term marks a particular kind of oath, one sworn knowingly on a falsehood, and the commentary applies it to exactly the swearing this verse turns into a shield.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৫৮:১৪ আয়াতের যে শপথ এ আয়াত আবার তুলে আনে, তার একটা নাম দেয়। সেখানে বলা হয়েছে, মুনাফিকরা কসম খাওয়ার সময় মিথ্যা বলে, আর জানে যে তারা মিথ্যা বলছে। একে বলা হয় গামূস কসম। সঙ্গে সঙ্গে যোগ করা হয়: তাদের এ চালচলন থেকে আমরা আল্লাহর আশ্রয় চাই। পরিভাষাটি নির্দিষ্ট এক ধরনের কসমকে বোঝায়, যা জেনেশুনে মিথ্যার উপর খাওয়া হয়। আর এ আয়াত যে কসমকে ঢাল বানানোর কথা বলে, তাফসীরটি শব্দটা ঠিক সেই কসমের বেলাতেই ব্যবহার করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Disgraced for Cheapening the Name",
          "bn": "নামের অবমাননা, বিনিময়ে লাঞ্ছনা"
        },
        "p": [
          {
            "en": "Fa-lahum 'adhabun muhin: and theirs is a humiliating punishment. Ibn Kathir explains the adjective by matching it to the offence. The punishment humiliates them in return for what they made cheap: swearing by the Mighty Name of Allah in lying, broken oaths. The abridged English renders it as recompense for belittling the significance of swearing by the Mighty Name of Allah. They used His Name as a tool for their own safety, and the answer lowers the very standing that the tool was meant to protect.",
            "bn": "ফালাহুম আযাবুম মুহীন: আর তাদের জন্য আছে অপমানজনক শাস্তি। ইবন কাসীর বিশেষণটির ব্যাখ্যা দেন অপরাধের সঙ্গে মিলিয়ে। তারা মহান আল্লাহর নামে মিথ্যা ও ভঙ্গ করা কসম খেয়ে সেই নামকে তুচ্ছ বানিয়েছিল, তারই বিনিময়ে এ শাস্তি তাদের লাঞ্ছিত করে। সংক্ষিপ্ত ইংরেজি সংস্করণও একই কথা বলে: আল্লাহর মহান নামে কসম খাওয়ার মর্যাদাকে খাটো করার প্রতিফল। তারা আল্লাহর নামকে নিজেদের নিরাপত্তার হাতিয়ার বানিয়েছিল। জবাবে সেই সম্মানই ধুলোয় মিশে যায়, যা রক্ষা করতে হাতিয়ারটি তোলা হয়েছিল।"
          },
          {
            "en": "The others say where the humiliation falls. At-Tabari: a punishment that abases them, in the Fire. Al-Muyassar says the same and gives a reason: because they were too proud to believe in Allah and His Messenger, and because they barred others from His way. Al-Qurtubi divides it: humiliating in this world by being killed, and in the next by the Fire. As-Sa'di ties it to pride: since they were too proud to believe in Allah and submit to His signs, He humiliated them with an everlasting punishment that does not ease for them for an hour, nor are they given respite.",
            "bn": "অন্যরা বলেন, লাঞ্ছনাটা কোথায় নামে। তাবারী: এমন শাস্তি, যা জাহান্নামে তাদের হীন করে। মুয়াসসারও তা-ই বলেন, সঙ্গে কারণ জুড়ে দেন। আল্লাহ ও তাঁর রসূলের প্রতি ঈমান আনতে তারা অহংকার করেছিল, আর অন্যদের আল্লাহর পথ থেকে ফিরিয়েছিল। কুরতুবী শাস্তিকে দুই ভাগে দেখেন: দুনিয়াতে হত্যার মাধ্যমে অপমান, আখিরাতে জাহান্নামের মাধ্যমে। সা'দী একে জোড়েন অহংকারের সঙ্গে। আল্লাহর প্রতি ঈমান আনতে আর তাঁর আয়াতের সামনে মাথা নোয়াতে তারা অহংকার করেছিল। তাই আল্লাহ তাদের লাঞ্ছিত করলেন চিরস্থায়ী শাস্তি দিয়ে, যা এক মুহূর্তের জন্যও হালকা হয় না, আর তাদের অবকাশও দেওয়া হয় না।"
          },
          {
            "en": "Two lines of difference stand here without a verdict. Al-Qurtubi places part of the humiliation in this world, where at-Tabari and al-Muyassar speak only of the Fire. And the reasons differ: Ibn Kathir names the misuse of Allah's Name, while al-Muyassar and as-Sa'di name pride toward faith. The verse holds both, and nothing in the sources fetched for it asks the reader to choose between them.",
            "bn": "এখানে মতভেদের দুটি রেখা রায় ছাড়াই পাশাপাশি থাকে। কুরতুবী লাঞ্ছনার একটা অংশ দুনিয়াতেই রাখেন, অথচ তাবারী ও মুয়াসসার কেবল জাহান্নামের কথা বলেন। কারণের ব্যাপারেও তফাত আছে। ইবন কাসীর বলেন আল্লাহর নামের অপব্যবহারের কথা, আর মুয়াসসার ও সা'দী বলেন ঈমানের প্রতি অহংকারের কথা। আয়াত দুটোকেই ধারণ করে। এ আয়াতের জন্য যেসব উৎস দেখা হয়েছে, তার কোথাও পাঠককে এর একটি বেছে নিতে বলা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Severe, and Then Degrading",
          "bn": "কঠিন, তারপর অপমানজনক"
        },
        "p": [
          {
            "en": "Read in sequence, verses 58:15 and 58:16 describe the punishment twice. First it is shadid, severe, prepared by Allah for those who swear to a lie knowingly; then it is muhin, humiliating, for those who made the lie a shield. The first word speaks of its weight, the second of what it does to the one who bears it. Earlier in the surah, 58:5 ends on the same two words, said of the disbelievers in a verse about those who oppose Allah and His Messenger.",
            "bn": "৫৮:১৫ আর ৫৮:১৬ পরপর পড়লে দেখা যায়, শাস্তির বর্ণনা এসেছে দুবার। প্রথমবার শাদীদ, কঠিন, যারা জেনেশুনে মিথ্যা কসম খায় তাদের জন্য আল্লাহর তৈরি রাখা। দ্বিতীয়বার মুহীন, অপমানজনক, যারা সেই মিথ্যাকে ঢাল বানিয়েছে তাদের জন্য। প্রথম শব্দটি বলে শাস্তির ভার কতটা, দ্বিতীয়টি বলে যে তা ভোগ করবে তার কী দশা করে। সূরার আগের দিকে ৫৮:৫ আয়াতও ঠিক একই দুই শব্দে শেষ হয়েছে। সেখানে কথাটা কাফিরদের সম্পর্কে, এমন এক আয়াতে যা আল্লাহ ও তাঁর রসূলের বিরোধীদের নিয়ে।"
          },
          {
            "en": "The passage then follows the oath beyond this world. In 58:17 wealth and children avail nothing, and in 58:18 they swear to Allah as they used to swear to the believers; those verses have their own articles. Ibn Kathir, opening this group, sets beside it 4:143: swaying between this and that, belonging neither to these nor to those. Verse 58:19, still ahead, names what lies beneath it all. None of the commentaries fetched for this verse attaches a hadith to it, and this article does not borrow one.",
            "bn": "এরপর আয়াতগুলো শপথকে দুনিয়ার বাইরেও অনুসরণ করে। ৫৮:১৭ আয়াতে ধন-সম্পদ ও সন্তান কোনো কাজে আসে না, আর ৫৮:১৮ আয়াতে তারা আল্লাহর সামনেও কসম খায়, যেমন মু'মিনদের সামনে খেত। এ দুই আয়াতের আলাদা প্রবন্ধ আছে। এ অংশের শুরুতে ইবন কাসীর পাশে রাখেন ৪:১৪৩ আয়াত: তারা দোদুল্যমান, না এদের দিকে, না ওদের দিকে। সামনের ৫৮:১৯ আয়াত বলবে এর গোড়ায় কী আছে। এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে কোনো হাদীস জোড়েনি, আর এ প্রবন্ধও বাইরে থেকে একটি হাদীসও টেনে আনেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Before I Swear Again",
          "bn": "আবার কসম খাওয়ার আগে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes the hypocrites of the Prophet's ﷺ time as the text describes them, people whose hearts Allah knew and whose state He disclosed. It licenses nothing against any living person or community, names no one today a hypocrite, and gives no reader the right to give a Muslim that name because he swears often or because his loyalty is doubted. What at-Tabari and al-Baghawi say about fighting explains that situation as they read it; it hands no reader a ruling to carry out.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নবী ﷺ-এর যুগের মুনাফিকদের বর্ণনা দেয়, ঠিক যেমন পাঠে আছে। তাদের অন্তর আল্লাহ জানতেন, আর তাদের অবস্থা তিনিই প্রকাশ করে দিয়েছিলেন। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের কাউকে এটি মুনাফিক বলে না। কোনো মুসলিম বেশি কসম খায় বলে, কিংবা তার আনুগত্য নিয়ে সন্দেহ আছে বলে, তাকে মুনাফিক বলার অধিকারও কোনো পাঠককে দেয় না। যুদ্ধ নিয়ে তাবারী ও বাগাভী যা বলেছেন, তা তাঁদের বোঝা সেই পরিস্থিতির ব্যাখ্যা। পাঠকের হাতে প্রয়োগ করার মতো কোনো বিধান তা তুলে দেয় না।"
          },
          {
            "en": "Turned inward, the verse is a mirror held to the reader's own speech. When do I say 'by Allah' to make a truth plain, and when to end a question I would rather not answer? As-Sa'di's reading asks what reproach I am hiding from. Al-Qurtubi's last reading asks whether my alarming news or discouraging talk holds anyone back from good. Ibn Kathir's asks how lightly the Name of Allah sits on my tongue. A true word needs no shield, and the safest word is the kind that would stand even if no oath were added.",
            "bn": "নিজের দিকে ফেরালে আয়াতটি পাঠকের নিজের কথার সামনে ধরা এক আয়না। কখন আমি 'আল্লাহর কসম' বলি সত্যকে স্পষ্ট করতে, আর কখন এমন প্রশ্ন থামাতে, যার জবাব দিতে চাই না? সা'দীর ব্যাখ্যা জানতে চায়, কোন তিরস্কার থেকে আমি লুকাচ্ছি। কুরতুবীর শেষ ব্যাখ্যা জানতে চায়, আমার ছড়ানো ভয়ের খবর বা হতাশার কথা কাউকে ভালো কাজ থেকে পিছিয়ে দিচ্ছে কি না। ইবন কাসীরের ব্যাখ্যা জানতে চায়, আল্লাহর নাম আমার মুখে কতটা হালকাভাবে আসে। সত্য কথার ঢাল লাগে না। সবচেয়ে নিরাপদ কথা সেটাই, যা কসম না জুড়লেও নিজের পায়ে দাঁড়িয়ে থাকে।"
          }
        ]
      }
    ]
  },
  "58:17": {
    "sections": [
      {
        "h": {
          "en": "What Could Stand Between",
          "bn": "মাঝখানে কী দাঁড়াতে পারত"
        },
        "p": [
          {
            "en": "The verse closes a short portrait that begins at 58:14. There Allah points to people who made allies of a people with whom He was angry, who belong neither to the believers nor to the others, and who swear to a lie while they know it. He has prepared a severe punishment for them (58:15); they took their oaths as a cover and turned people from His way, so theirs is a humiliating punishment (58:16). This verse then names what such people might set between themselves and that punishment, and sets it aside.",
            "bn": "৫৮:১৪ থেকে একটি ছোট্ট ছবি শুরু হয়েছে, এ আয়াতে এসে তা শেষ হয়। সেখানে আল্লাহ এমন কিছু লোকের দিকে ইশারা করেন, যারা এমন এক সম্প্রদায়কে বন্ধু বানিয়েছে যাদের উপর তিনি রাগান্বিত। তারা মুমিনদের দলেও নয়, ওদের দলেও নয়, আর জেনেশুনে মিথ্যা কসম খায়। তাদের জন্য তিনি কঠিন শাস্তি প্রস্তুত রেখেছেন (৫৮:১৫)। তারা কসমকে ঢাল বানিয়ে মানুষকে আল্লাহর পথ থেকে ফিরিয়েছে, তাই তাদের জন্য অপমানজনক শাস্তি (৫৮:১৬)। এবার এ আয়াত বলে দেয়, সেই শাস্তি আর নিজেদের মাঝখানে তারা কী দাঁড় করাতে চাইত, আর সেটাকে সরিয়ে রাখে।"
          },
          {
            "en": "Lan tughniya 'anhum amwaluhum wa la awladuhum mina-llahi shay'an: never will their wealth or their children avail them against Allah at all. The commentators fill in what min Allah leaves understood. Al-Qurtubi glosses it as from His punishment, anything at all; the Muyassar says their wealth and children will not repel anything of Allah's punishment from the hypocrites. Ibn Kathir: that will not repel any harm from them when it comes to them. At-Tabari and al-Baghawi both fix the moment: on the Day of Resurrection.",
            "bn": "লান তুগনিয়া আনহুম আমওয়ালুহুম ওয়া লা আওলাদুহুম মিনাল্লাহি শাইআ: তাদের ধন-সম্পদ আর সন্তান আল্লাহর মোকাবিলায় তাদের কোনোই কাজে আসবে না। মিনাল্লাহ, অর্থাৎ আল্লাহ থেকে, কথাটার ভেতরে যা না-বলা রয়ে গেছে, মুফাসসিররা তা খুলে দেন। কুরতুবীর ব্যাখ্যা: তাঁর শাস্তি থেকে, কিছুমাত্রও নয়। মুয়াসসার বলে, মুনাফিকদের ধন-সম্পদ ও সন্তান আল্লাহর শাস্তির কিছুই তাদের থেকে ঠেকাতে পারবে না। ইবন কাসীর বলেন, বিপদ যখন আসবে, এগুলো তাদের থেকে কোনো বিপদ সরাতে পারবে না। তাবারী আর বাগাভী দুজনেই সময়টা বেঁধে দেন: কিয়ামতের দিন।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Ransom Nor Rescue",
          "bn": "মুক্তিপণও নয়, উদ্ধারও নয়"
        },
        "p": [
          {
            "en": "At-Tabari gives each of the two a task and shows it failing. Their wealth will not avail them, so that they might ransom themselves with it from Allah's humiliating punishment; nor their children, so that they might come to their aid and pull them out from Allah when He punishes them. Wealth is imagined as a price, children as a rescue party. One buys a way out, the other fights a way out, and the verse closes both routes with a single lan.",
            "bn": "তাবারী দুটির প্রত্যেককে একটা করে কাজ দেন, তারপর দেখান কাজটা হচ্ছে না। তাদের ধন-সম্পদ কাজে আসবে না যে তা দিয়ে তারা আল্লাহর অপমানজনক শাস্তি থেকে নিজেদের ছাড়িয়ে নেবে। সন্তানরাও কাজে আসবে না যে আল্লাহ যখন শাস্তি দেবেন, তারা এসে সাহায্য করবে আর তাদের টেনে বের করে আনবে। সম্পদকে এখানে ভাবা হয়েছে মুক্তিপণ হিসেবে, সন্তানকে উদ্ধারকারী দল হিসেবে। একটা দিয়ে বেরোনোর পথ কেনা যায়, অন্যটা দিয়ে লড়ে বের হওয়া যায়। একটিমাত্র লান শব্দে আয়াত দুটি পথই বন্ধ করে দেয়।"
          },
          {
            "en": "The Qur'an pictures both attempts elsewhere. Of those who die in disbelief it says that an earth full of gold would not be accepted from one of them, even if he offered it as ransom (3:91). And on that Day the criminal will wish he could ransom himself with his sons, his wife, his brother, the kin who sheltered him, and everyone on earth, if only it would save him (70:11 to 70:14). There the children are offered as the price itself, and still nothing is accepted.",
            "bn": "কুরআনের অন্য জায়গায় দুটি চেষ্টারই ছবি আছে। যারা কুফরি অবস্থায় মারা যায়, তাদের একজনের কাছ থেকেও পৃথিবী-ভরা সোনা গ্রহণ করা হবে না, মুক্তিপণ হিসেবে দিলেও না (৩:৯১)। আর সেদিন অপরাধী চাইবে নিজের ছেলেদের, স্ত্রীকে, ভাইকে, যে গোষ্ঠী তাকে আশ্রয় দিত তাদের, এমনকি পৃথিবীর সবাইকে মুক্তিপণ দিয়ে হলেও বেঁচে যেতে (৭০:১১ থেকে ৭০:১৪)। সেখানে সন্তানরা আর সাহায্যকারী নয়, তারা নিজেরাই মুক্তিপণের দাম। তবু কিছুই কবুল হয় না।"
          },
          {
            "en": "As-Sa'di adds the other side of the loss. Their wealth and children will not repel anything of the punishment from them, he says, nor gain them any share of the reward. The verse is usually heard as a failed defence, but on his reading it is also a failed investment. What they gathered could neither shield them from what they feared nor earn them what they might have hoped for. Both columns of the account come up empty.",
            "bn": "সা'দী ক্ষতির অন্য দিকটাও যোগ করেন। তাঁর কথায়, তাদের ধন-সম্পদ আর সন্তান শাস্তির কিছুই তাদের থেকে ঠেকাবে না, আর সওয়াবের কোনো ভাগও তাদের এনে দেবে না। সাধারণত আয়াতটা শোনা হয় ব্যর্থ আত্মরক্ষা হিসেবে। তাঁর পাঠে এটা একটা ব্যর্থ বিনিয়োগও। যা তারা জমিয়েছিল, তা না পারল ভয়ের জিনিস থেকে বাঁচাতে, না পারল আশার জিনিস এনে দিতে। হিসাবের দুই দিকই শূন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Pronoun Carries",
          "bn": "সর্বনাম কাদের বহন করে"
        },
        "p": [
          {
            "en": "The verse never names its subject; the pronoun in 'anhum reaches back to the people of 58:14. At-Tabari says so directly when he reaches ula'ika: these are the ones who took as allies a people with whom Allah was angry, and they are the hypocrites. The Muyassar names them the same way. On 58:14 itself, at-Tabari and al-Qurtubi both report Qatadah: they are the hypocrites, who allied themselves with the Jews; at-Tabari's wording adds that they gave them sincere counsel.",
            "bn": "আয়াত নিজে কারও নাম নেয় না। আনহুম-এর সর্বনামটা পেছনে গিয়ে ৫৮:১৪-এর লোকদের ধরে। উলাইকা শব্দে পৌঁছে তাবারী সোজাসুজি বলে দেন: এরা তারাই, যারা আল্লাহর রোষে পড়া এক সম্প্রদায়কে বন্ধু বানিয়েছিল, আর এরা মুনাফিক। মুয়াসসারও তাদের এ নামেই চেনায়। ৫৮:১৪ আয়াতের আলোচনায় তাবারী ও কুরতুবী দুজনেই কাতাদার কথা আনেন: এরা মুনাফিক, যারা ইহুদিদের সঙ্গে মিত্রতা করেছিল। তাবারীর বর্ণনায় আরও আছে, তারা ওদের শুভাকাঙ্ক্ষী হয়ে পরামর্শ দিত।"
          },
          {
            "en": "Their position is what makes the verse bite. In al-Qurtubi's text, running on from Qatadah's gloss, neither of you nor of them is explained: they are not of the Jews and not of the Muslims, but wavering in between, and they used to carry the Muslims' news to the other side. Ibn Kathir, in the English abridgement, sets 4:143 beside it: swaying between this and that, belonging neither to these nor to those. People with no settled side lean hardest on what they hold, and on the oaths that 58:16 calls their cover, in words that recur at 63:2.",
            "bn": "তাদের অবস্থানটাই আয়াতকে এত তীক্ষ্ণ করে। কুরতুবীর পাঠে কাতাদার ব্যাখ্যার ধারাবাহিকতায় 'না তোমাদের, না ওদের' কথাটা এভাবে খোলা হয়েছে: তারা ইহুদিদেরও নয়, মুসলিমদেরও নয়। তারা মাঝখানে দোদুল্যমান, আর মুসলিমদের খবর ওপারে পৌঁছে দিত। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি রূপ এর পাশে রাখে ৪:১৪৩: এ দুইয়ের মাঝে দোলায়মান, না এদের দিকে, না ওদের দিকে। যার কোনো স্থির পক্ষ নেই, সে হাতের জিনিসের উপরই সবচেয়ে বেশি ভর দেয়। আর ভর দেয় কসমের উপর, যাকে ৫৮:১৬ তাদের ঢাল বলেছে। ঠিক এই শব্দগুলোই আবার এসেছে ৬৩:২ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Men in the Reports",
          "bn": "বর্ণনায় দুজন মানুষ"
        },
        "p": [
          {
            "en": "Al-Qurtubi, on 58:14, relays from as-Suddi and Muqatil that the passage came down about two hypocrites, 'Abd Allah ibn Ubayy and 'Abd Allah ibn Nabtal. One of them would sit with the Prophet ﷺ and then carry his talk to the Jews. While the Prophet ﷺ was in one of his rooms he said: a man will now come in to you whose heart is the heart of a tyrant and who looks with the eyes of a devil. Ibn Nabtal entered, and the Prophet ﷺ asked him why he and his companions reviled him.",
            "bn": "৫৮:১৪ আয়াতের আলোচনায় কুরতুবী সুদ্দী ও মুকাতিল থেকে বর্ণনা করেন, অংশটি দুজন মুনাফিককে নিয়ে নাযিল হয়েছিল: আবদুল্লাহ ইবন উবাই ও আবদুল্লাহ ইবন নাবতাল। তাদের একজন নবী ﷺ-এর মজলিসে বসত, তারপর তাঁর কথা ইহুদিদের কাছে পৌঁছে দিত। নবী ﷺ একবার তাঁর এক কামরায় ছিলেন। তিনি বললেন, এখনই তোমাদের কাছে এমন এক লোক ঢুকবে, যার অন্তর এক জালিমের অন্তর, আর যে শয়তানের চোখে তাকায়। ইবন নাবতাল ঢুকল। নবী ﷺ তাকে জিজ্ঞেস করলেন, সে আর তার সঙ্গীরা কেন তাঁকে গালি দেয়?"
          },
          {
            "en": "He swore by Allah he had not. The Prophet ﷺ said: you did. He went and brought his companions, and they swore by Allah they had not reviled him; then, the report says, the verse was revealed. Al-Qurtubi adds that Ibn 'Abbas said the like, through 'Ikrimah, in a version set in the shade of a tree, where all of them swore and Allah sent down 58:18 and 58:19. At-Tabari, opening with it has been mentioned, gives a chain through Sa'id ibn Jubayr from Ibn 'Abbas, ending with this verse in al-Mujadila and the other verse.",
            "bn": "সে আল্লাহর নামে কসম খেয়ে বলল, সে এমন করেনি। নবী ﷺ বললেন, তুমি করেছ। সে গিয়ে সঙ্গীদের নিয়ে এল, তারাও আল্লাহর নামে কসম খেল যে তাঁকে গালি দেয়নি। বর্ণনা অনুযায়ী তখনই আয়াতটি নাযিল হয়। কুরতুবী যোগ করেন, ইকরিমার সূত্রে ইবন আব্বাস (রাঃ)-ও একই রকম কথা বলেছেন। সেখানে ঘটনাটা এক গাছের ছায়ায়, সবাই মিলে কসম খায়, আর আল্লাহ নাযিল করেন ৫৮:১৮ ও ৫৮:১৯। তাবারী 'উল্লেখ করা হয়েছে' বলে শুরু করে সাঈদ ইবন জুবাইরের মাধ্যমে ইবন আব্বাস (রাঃ) পর্যন্ত একটি সনদ দেন। তাঁর বর্ণনা শেষ হয় এভাবে: মুজাদালার এই আয়াত আর অন্য আয়াতটি।"
          },
          {
            "en": "None of these texts gives a grading, and none names 58:17 itself; they disagree whether the oath scene produced 58:14 or 58:18. Ma'arif al-Qur'an relays the Ibn Nabtal story from al-Qurtubi under according to some reports. So the occasion is a setting, not a boundary. The Muyassar, on this very verse, draws the line wider: this recompense covers everyone who turns people away from the religion of Allah by word or by deed. The verse looks at the act, not only at two men in Madinah.",
            "bn": "এসব বর্ণনার কোনোটিতেই মান নির্ণয় নেই, আর কোনোটিই সরাসরি ৫৮:১৭-এর নাম নেয় না। কসমের ঘটনা থেকে ৫৮:১৪ নাযিল হয়েছিল নাকি ৫৮:১৮, তা নিয়েও বর্ণনাগুলো একমত নয়। মাআরিফুল কুরআন ইবন নাবতালের কাহিনিটা কুরতুবী থেকে আনে 'কিছু বর্ণনা অনুযায়ী' বলে। তাই নাযিলের প্রেক্ষাপট এখানে একটা পটভূমি, সীমারেখা নয়। এই আয়াতেই মুয়াসসার সীমা আরও বড় করে টানে: যে কেউ কথায় বা কাজে মানুষকে আল্লাহর দীন থেকে ফিরিয়ে রাখে, এ প্রতিফল তাকেও শামিল করে। আয়াতের নজর কাজের দিকে, মদীনার দুজন মানুষের মধ্যে আটকে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "If There Is a Resurrection",
          "bn": "যদি কিয়ামত হয়ই"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives one report on this verse itself, from Muqatil. The hypocrites said: Muhammad claims that he will be helped on the Day of Resurrection; then we would be wretched indeed. By Allah, we will be helped on the Day of Resurrection by ourselves, our children and our wealth, if there is a Resurrection. The boast carries its own doubt at the end. They named their defence for a Day they were not sure would come, as people insure against a storm they do not quite believe in.",
            "bn": "এ আয়াতের আলোচনায় কুরতুবী মুকাতিল থেকে একটি বর্ণনা আনেন। মুনাফিকরা বলেছিল, মুহাম্মাদ দাবি করে কিয়ামতের দিন তাকে সাহায্য করা হবে। তাহলে তো আমরা বড়ই হতভাগা! আল্লাহর কসম, কিয়ামতের দিন আমরাও সাহায্য পাব, নিজেদের দিয়ে, সন্তানদের দিয়ে, সম্পদ দিয়ে, যদি কিয়ামত হয়ই। দম্ভের শেষেই লুকিয়ে আছে সন্দেহ। যে দিনের আসা নিয়েই তারা নিশ্চিত নয়, সে দিনের জন্য তারা নিজেদের রক্ষাকবচের নাম ঘোষণা করে রেখেছিল। যেন এমন ঝড়ের জন্য বিমা করা, যে ঝড়ে মন থেকে বিশ্বাসই নেই।"
          },
          {
            "en": "On that report, the verse answers them clause by clause: wealth and children, the very two they named, avail nothing, and the Day they hedged with an if is the setting of 58:18. It also borrows a sentence the Qur'an had already spoken. Apart from its opening and one small wa, the verse matches 3:116 word for word. There the sentence is said of those who disbelieve; here it opens straight on lan, and ula'ika comes without the wa. The verdict once passed on open denial now falls on the hidden kind, unchanged.",
            "bn": "সেই বর্ণনা ধরে পড়লে আয়াত তাদের কথার এক এক অংশের জবাব দেয়। যে দুটি জিনিসের নাম তারা নিয়েছিল, সম্পদ আর সন্তান, সে দুটিই কোনো কাজে আসবে না। আর যে দিনকে তারা 'যদি' দিয়ে ঝুলিয়ে রেখেছিল, ৫৮:১৮ আয়াতে সেই দিনেরই দৃশ্য। আয়াতটি এমন এক বাক্যও বহন করে যা কুরআন আগেই বলেছে। শুরুটুকু আর ছোট্ট একটা ওয়া বাদ দিলে এটা হুবহু ৩:১১৬। সেখানে কথাটা কাফিরদের সম্পর্কে। এখানে আয়াত সরাসরি লান দিয়ে শুরু, আর উলাইকার আগে ওয়া নেই। প্রকাশ্য অস্বীকারের উপর যে রায় একবার দেওয়া হয়েছিল, গোপন অস্বীকারের উপরও তা একই ভাষায় এসে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Its People, Without End",
          "bn": "আগুনের বাসিন্দা, শেষহীন"
        },
        "p": [
          {
            "en": "Ula'ika ashabu-n-nar: those are the companions of the Fire. A sahib is one who keeps company, and the commentators read the word as belonging, not visiting. At-Tabari: its people, ahluha. As-Sa'di: those who cling to it, who do not come out of it. Then hum fiha khalidun, they abide therein. At-Tabari explains it as remaining in the Fire without any end, and the Muyassar spells out the same: they enter it and stay in it forever, and do not leave it.",
            "bn": "উলাইকা আসহাবুন নার: তারাই আগুনের সঙ্গী। সাহিব মানে যে সঙ্গ দেয়, সঙ্গে থাকে। মুফাসসিররা শব্দটাকে পড়েন স্থায়ী সম্পর্ক হিসেবে, ক্ষণিকের অতিথি হিসেবে নয়। তাবারী বলেন, এর বাসিন্দা, আহলুহা। সা'দী বলেন, যারা একে আঁকড়ে থাকে, যারা এখান থেকে বের হয় না। তারপর হুম ফীহা খালিদূন, তারা সেখানে চিরকাল থাকবে। তাবারীর ব্যাখ্যায়, তারা আগুনে অবস্থান করবে এমনভাবে যার কোনো শেষ নেই। মুয়াসসারও একই কথা খুলে বলে: তারা এতে প্রবেশ করবে, চিরকাল থাকবে, বের হবে না।"
          },
          {
            "en": "As-Sa'di closes his comment with a short maxim: whoever lives upon a thing dies upon it. The English abridgement of Ibn Kathir, at the next verse, says the like: those who live following a certain path will most likely die while on it, and so they are resurrected upon their path. Read beside khalidun, the maxim explains the permanence from the inside. What a person holds to in life becomes the ground he stands on at the end, and those who held to a cover meet the Day still holding it.",
            "bn": "সা'দী তাঁর ব্যাখ্যা শেষ করেন ছোট্ট একটা কথায়: যে যার উপর জীবন কাটায়, তার উপরই মারা যায়। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি রূপ পরের আয়াতে প্রায় একই কথা বলে: যে মানুষ একটা নির্দিষ্ট পথে চলে জীবন কাটায়, খুব সম্ভব সেই পথেই তার মৃত্যু হয়, আর সেই পথের উপরই সে পুনরুত্থিত হয়। খালিদূন শব্দের পাশে রাখলে কথাটা ভেতর থেকে স্থায়িত্বের ব্যাখ্যা দেয়। জীবনে মানুষ যা আঁকড়ে থাকে, শেষে সেটাই হয় তার দাঁড়ানোর জমি। যারা ঢাল আঁকড়ে ছিল, তারা সেই ঢাল হাতে নিয়েই সেই দিনের মুখোমুখি হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Oath Brought to Judgement",
          "bn": "বিচারের দিনে সেই কসম"
        },
        "p": [
          {
            "en": "The next verse shows exactly that. On the Day Allah raises them all, they will swear to Him as they swear to you, and think they stand on something (58:18). Ibn Kathir, in the English abridgement, explains: they will swear to Allah that they were on guidance and the right path, just as they used to swear to the believers, thinking their oaths would help them with Allah as they had helped them with people, who were obliged to treat them as what they pretended to be, Muslims.",
            "bn": "পরের আয়াত ঠিক সেটাই দেখায়। যেদিন আল্লাহ তাদের সবাইকে ওঠাবেন, সেদিন তারা তাঁর কাছেও কসম খাবে, যেমন তোমাদের কাছে খায়, আর ভাববে তারা কোনো ভিত্তির উপর আছে (৫৮:১৮)। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি রূপ ব্যাখ্যা করে: তারা আল্লাহর কাছে কসম খেয়ে বলবে যে তারা হিদায়াত আর সঠিক পথের উপর ছিল, ঠিক যেভাবে দুনিয়ায় মুমিনদের কাছে কসম খেত। তারা ভাববে, মানুষের কাছে যেমন কসম কাজে লেগেছিল, আল্লাহর কাছেও তেমনি লাগবে। মানুষ তো তাদের সঙ্গে আচরণ করতে বাধ্য ছিল তারা যা সেজেছিল সেভাবেই, মুসলিম হিসেবে।"
          },
          {
            "en": "Read in sequence, the passage takes away three supports one at a time. This verse removes the two that are held in the hand, wealth and children. The next removes the third, the oath, which had worked in this world because people must judge by what is said. Before the One who knows what is concealed, the oath is only one more thing that cannot avail. The verses do not say this in a single sentence; it is how their order reads, offered here as a reflection.",
            "bn": "পর পর পড়লে দেখা যায়, অংশটি একটা একটা করে তিনটি ভরসা কেড়ে নেয়। এ আয়াত সরিয়ে দেয় হাতের দুটি জিনিস, সম্পদ আর সন্তান। পরের আয়াত সরিয়ে দেয় তৃতীয়টা, কসম। দুনিয়ায় কসম কাজ করেছিল, কারণ মানুষকে মুখের কথা দেখেই বিচার করতে হয়। কিন্তু যিনি গোপন সব জানেন, তাঁর সামনে কসমও আরেকটা জিনিস মাত্র, যা কোনো কাজে আসে না। আয়াতগুলো এক বাক্যে এ কথা বলে না। এটা তাদের ক্রম থেকে পাওয়া একটা ভাবনা, সেভাবেই এখানে রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Turn Back, One Stays",
          "bn": "দুটি ফিরে যায়, একটা থাকে"
        },
        "p": [
          {
            "en": "None of the commentaries read for this verse attaches a hadith to it. A general narration, not tied to the verse by any of them, sets wealth and family side by side in the same way. It is in Sahih al-Bukhari (6514), from Anas ibn Malik (RA): three things follow a dead person to the grave, his family, his wealth and his deeds; the first two turn back, and only the deeds stay with him. The wording is quoted in the reflection on 19:95.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করে না। একটি সাধারণ বর্ণনা আছে, যা তাদের কেউ এ আয়াতের সঙ্গে জোড়েনি, কিন্তু সেখানেও সম্পদ আর পরিবার পাশাপাশি এসেছে। সেটি সহীহ বুখারীতে (৬৫১৪), আনাস ইবন মালিক (রাঃ) থেকে: তিনটি জিনিস মৃতের পেছনে কবর পর্যন্ত যায়, পরিবার, সম্পদ আর আমল। প্রথম দুটি ফিরে আসে, সঙ্গে থেকে যায় শুধু আমল। হাদীসটির ভাষ্য উদ্ধৃত আছে ১৯:৯৫ আয়াতের আলোচনায়।"
          },
          {
            "en": "Set beside the verse, the narration draws the same line from the other side. Wealth and family walk with a person as far as the grave and then turn back, and only deeds go on. The verse says those two cannot stand against Allah; the narration says they do not even stay. Neither text despises them. Elsewhere the Qur'an asks what brings a person near to Allah (34:37); this verse asks a narrower question, what can stand in a person's defence, and answers it with nothing.",
            "bn": "আয়াতের পাশে রাখলে বর্ণনাটা একই রেখা টানে অন্য দিক থেকে। সম্পদ আর পরিবার মানুষের সঙ্গে কবর পর্যন্ত যায়, তারপর ফিরে আসে। এগিয়ে যায় কেবল আমল। আয়াত বলে, ওই দুটি আল্লাহর মোকাবিলায় দাঁড়াতে পারে না। বর্ণনা বলে, তারা সঙ্গেই থাকে না। কোনোটিই এগুলোকে তুচ্ছ করে না। কুরআন অন্য জায়গায় প্রশ্ন করে, কিসে মানুষ আল্লাহর নিকটবর্তী হয় (৩৪:৩৭)। এ আয়াতের প্রশ্ন আরও সরু: মানুষের পক্ষে কী দাঁড়াতে পারে? আর তার জবাব: কিছুই না।"
          },
          {
            "en": "This needs saying plainly. The verse describes the hypocrites of the Prophet's ﷺ time as the text describes them, and it licenses nothing against any living person or community. It names no one today a hypocrite and gives no reader the right to. The abridged Ibn Kathir's remark that people were obliged to treat them as Muslims shows where the line ran even then. The question it leaves is for the reader alone: what am I counting on, and would it still stand if everything I hold had to turn back?",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নবী ﷺ-এর যুগের মুনাফিকদের বর্ণনা দেয়, ঠিক যেভাবে কুরআন তাদের বর্ণনা দিয়েছে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। আজ কাউকে মুনাফিক বলে চিহ্নিত করে না, কোনো পাঠককে সে অধিকারও দেয় না। ইবন কাসীরের সংক্ষিপ্ত রূপ বলে, মানুষ তখনও তাদের সঙ্গে মুসলিম হিসেবেই আচরণ করতে বাধ্য ছিল। সীমারেখাটা সেদিনও কোথায় ছিল, তা এখান থেকেই বোঝা যায়। আয়াত যে প্রশ্নটা রেখে যায়, তা কেবল পাঠকের নিজের জন্য: আমি কিসের উপর ভরসা করছি? হাতের সব কিছু ফিরে গেলেও কি তা টিকে থাকবে?"
          }
        ]
      }
    ]
  },
  "58:18": {
    "sections": [
      {
        "h": {
          "en": "Which Sentence the Day Completes",
          "bn": "কোন বাক্য পূর্ণ করে এই দিন"
        },
        "p": [
          {
            "en": "The verse begins with a day and no main clause in front of it: yawma yab'athuhumu-llahu jami'an, the day Allah will raise them all. So a listener asks what the day belongs to. The two verses before it offer two places. 58:16 ends with a humiliating punishment, and 58:17 ends with the companions of the Fire, who abide in it. Both are already told in the reflections on those verses. Here the question is only which of them this day completes.",
            "bn": "আয়াতটি শুরু হয় একটি দিনের কথা দিয়ে: ইয়াওমা ইয়াবআসুহুমুল্লাহু জামীআ, যেদিন আল্লাহ তাদের সবাইকে ওঠাবেন। এর আগে কোনো মূল বাক্য নেই। শ্রোতার মনে তাই প্রশ্ন জাগে, দিনটি কোন কথার সঙ্গে জোড়া? আগের দুটি আয়াতে দুটি জায়গা পাওয়া যায়। ৫৮:১৬ শেষ হয়েছে অপমানজনক শাস্তির কথায়। ৫৮:১৭ শেষ হয়েছে আগুনের অধিবাসীদের কথায়, যারা সেখানে থাকবে। এই দুই আয়াতের আলোচনা তাদের নিজেদের জায়গায় আছে। এখানে প্রশ্ন শুধু এটুকু: দিনটি দুটির মধ্যে কোনটিকে পূর্ণ করছে?"
          },
          {
            "en": "At-Tabari ties it to the nearer phrase. Those just mentioned are the companions of the Fire on the day Allah raises them all, and he says outright that the word day is connected to companions of the Fire. Al-Qurtubi reaches a verse further back: for them is a humiliating punishment on the day He raises them. The sense stays close either way. On the first, the day says when they are the Fire's people; on the second, when the humiliation meets them. Neither mentions the other's choice, and both are left standing here.",
            "bn": "তাবারী দিনটিকে জোড়েন কাছের কথাটির সঙ্গে। এইমাত্র যাদের কথা বলা হলো, তারা আগুনের অধিবাসী সেদিন, যেদিন আল্লাহ তাদের সবাইকে ওঠাবেন। তিনি স্পষ্ট বলেন, 'দিন' শব্দটি 'আগুনের অধিবাসী' কথার সঙ্গে যুক্ত। কুরতুবী যান আরও এক আয়াত পেছনে: যেদিন আল্লাহ তাদের ওঠাবেন, সেদিন তাদের জন্য আছে অপমানজনক শাস্তি। দুভাবেই অর্থ কাছাকাছি থাকে। প্রথমটিতে জানা যায় তারা কবে আগুনের অধিবাসী, দ্বিতীয়টিতে জানা যায় অপমান কবে তাদের সামনে আসবে। কেউ অন্যজনের মতের কথা তোলেননি। এখানেও দুটিই নিজ নিজ জায়গায় রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "All of Them, and Alive",
          "bn": "সবাই, আর জীবিত অবস্থায়"
        },
        "p": [
          {
            "en": "On yab'athuhum, He will raise them, at-Tabari gives the picture in a few words: from their graves, alive, in the form they had before they died. Al-Muyassar says the same more briefly, alive from their graves. On jami'an, all together, Ibn Kathir supplies the measure. Allah gathers them on the Day of Resurrection to the very last of them, and does not leave one out. As we read it, nobody slips past in the crowd.",
            "bn": "ইয়াবআসুহুম, তিনি তাদের ওঠাবেন, কথাটির ছবি তাবারী অল্প কথায় আঁকেন: কবর থেকে, জীবিত অবস্থায়, মৃত্যুর আগে যে চেহারায় ছিল ঠিক সেভাবে। মুয়াসসার আরও সংক্ষেপে একই কথা বলে, কবর থেকে জীবিত। জামীআ, মানে সবাইকে একসঙ্গে, এর মাপ জানান ইবন কাসীর। কিয়ামতের দিন আল্লাহ তাদের শেষ জনটি পর্যন্ত একত্র করবেন, একজনকেও বাদ রাখবেন না। আমরা এভাবে বুঝি: ভিড়ের ফাঁকে কেউ সরে পড়তে পারবে না।"
          },
          {
            "en": "Who are they? The verse gives only the pronoun, and it runs back to the people of 58:14, who swear to untruth while they know it. Al-Muyassar and as-Sa'di name them here as the hypocrites, and so does Qatada in both of the reports at-Tabari brings. At-Tabari himself says here only those whom He mentioned. The reflection on 58:17 follows that pronoun and tells what is reported about particular men. This article keeps to what the verse says they will do.",
            "bn": "কারা এরা? আয়াতে আছে শুধু সর্বনাম। সেটা ফিরে যায় ৫৮:১৪ আয়াতের লোকদের দিকে, যারা জেনেশুনে মিথ্যার উপর কসম খায়। মুয়াসসার আর সা'দী এখানে তাদের মুনাফিক বলে চিহ্নিত করেন। তাবারী কাতাদার যে দুটি বর্ণনা এনেছেন, সে দুটিতেও তা-ই আছে। তাবারী নিজে এখানে শুধু বলেন, যাদের কথা আল্লাহ উল্লেখ করেছেন। ৫৮:১৭ আয়াতের আলোচনায় এই সর্বনামের সূত্র ধরে নির্দিষ্ট কিছু লোকের ব্যাপারে যা বর্ণিত, তা বলা আছে। এ লেখা থাকছে শুধু সেই কাজে, যা আয়াত বলছে তারা করবে।"
          }
        ]
      },
      {
        "h": {
          "en": "What They Will Swear To",
          "bn": "কসমের ভেতরের কথাটা কী"
        },
        "p": [
          {
            "en": "Fa-yahlifuna lahu: and they will swear to Him. The verse reports the act and leaves out the content, so the commentators fill it in, and not all in the same words. Ibn Kathir: they will swear by Allah that they had been upon guidance and uprightness. Al-Muyassar: that they had been believers. As-Sa'di agrees with that in effect, since he says they swear to Allah as they swore to the believers, and what they swore to the believers was that they were believers themselves. In these three the oath is a claim to something good.",
            "bn": "ফাইয়াহলিফূনা লাহু: তখন তারা তাঁর কাছে কসম খাবে। আয়াত কাজটা জানায়, কসমের কথাটা জানায় না। মুফাসসিররা সেই জায়গা পূরণ করেন, তবে সবাই এক বাক্যে নয়। ইবন কাসীর বলেন, তারা আল্লাহর নামে কসম খাবে যে তারা হেদায়েত আর সরল পথের উপর ছিল। মুয়াসসার বলে, কসম খাবে যে তারা মুমিন ছিল। সা'দীর কথাও কার্যত তা-ই। তিনি বলেন, তারা আল্লাহর কাছে সেভাবেই কসম খাবে যেভাবে মুমিনদের কাছে খেয়েছিল, আর মুমিনদের কাছে তাদের কসম ছিল যে তারা নিজেরাও মুমিন। এই তিনজনের কথায় কসমটা ভালো কিছুর দাবি।"
          },
          {
            "en": "Al-Baghawi words it as a denial: they swear, lying, that they had not been associators. Al-Qurtubi reports the same direction from Ibn 'Abbas (RA), who said that this oath is their saying, by Allah, our Lord, we were not associators. Those are the words of 6:23, the reply of those asked in 6:22 about their partners. Ibn Kathir also brings 6:23 and 6:24 here, but as a comparison: the state of these people is like what Allah tells of the associators. Whether the two passages show one group or two is taken up in the reflection on 6:21.",
            "bn": "বাগাভী কথাটা সাজান অস্বীকার হিসেবে: তারা মিথ্যা কসম খাবে যে তারা মুশরিক ছিল না। কুরতুবী ইবন আব্বাস (রাঃ) থেকে একই দিকের কথা আনেন। তিনি বলেছেন, কসমটা হলো তাদের এই উক্তি: আমাদের রব আল্লাহর কসম, আমরা মুশরিক ছিলাম না। এগুলো ৬:২৩ আয়াতের শব্দ। ৬:২২ আয়াতে যাদের কাছে তাদের শরিকদের কথা জানতে চাওয়া হয়, এটা তাদেরই জবাব। ইবন কাসীরও এখানে ৬:২৩ ও ৬:২৪ আনেন, তবে তুলনা হিসেবে: এদের অবস্থা তেমনই, যেমন আল্লাহ মুশরিকদের ব্যাপারে জানিয়েছেন। দুই জায়গায় একই দলের কথা, নাকি দুই দলের, সে আলোচনা আছে ৬:২১ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Oath, Another Listener",
          "bn": "একই কসম, শুধু শ্রোতা আলাদা"
        },
        "p": [
          {
            "en": "The hinge of the verse is one small word, kama, as. They will swear lahu, to Him, as they swear lakum, to you. At-Tabari lets the likeness cover the falsehood too: they swear to Him as they swear to you, lying and speaking vainly in it. Al-Qurtubi adds the word today after to you, so that the two halves become a today and a tomorrow. The verb is the same in both halves. As we read it, only the one addressed has changed, and that changes everything about the oath.",
            "bn": "আয়াতের কব্জা ছোট্ট একটি শব্দ: কামা, মানে যেমন। তারা কসম খাবে লাহু, তাঁর কাছে, যেমন কসম খায় লাকুম, তোমাদের কাছে। তাবারীর ব্যাখ্যায় এই মিল মিথ্যার বেলায়ও খাটে: তোমাদের কাছে যেমন খায়, তাঁর কাছেও তেমনি খাবে, মিথ্যা বলে, বাতিল কথা বলে। কুরতুবী 'তোমাদের কাছে' কথার পরে যোগ করেন 'আজ' শব্দটি। ফলে দুই অংশ হয়ে যায় আজ আর আগামীকাল। দুই অংশেই ক্রিয়া একটাই। আমাদের চোখে, বদলেছে শুধু যাঁর সামনে বলা হচ্ছে, আর তাতেই কসমটার সবকিছু বদলে যায়।"
          },
          {
            "en": "To whom did they swear in this world? Al-Muyassar and as-Sa'di say the believers, and Ibn Kathir says people. Qatada, in at-Tabari's two reports, uses a word of his own: the hypocrite swears to his Lord on the Day of Resurrection as he swore to his awliya', his allies, in the world. One report opens with an oath from Qatada himself, by Allah. He does not say there whom he means by allies, and at-Tabari adds no note, so the word is left here as he spoke it.",
            "bn": "দুনিয়ায় তারা কাদের কাছে কসম খেত? মুয়াসসার আর সা'দী বলেন, মুমিনদের কাছে। ইবন কাসীর বলেন, মানুষের কাছে। তাবারীর আনা দুটি বর্ণনায় কাতাদার শব্দটা আলাদা: মুনাফিক কিয়ামতের দিন তার রবের কাছে কসম খাবে, যেমন দুনিয়ায় খেয়েছিল তার আউলিয়া, অর্থাৎ মিত্রদের কাছে। একটি বর্ণনায় কাতাদা নিজেই কথা শুরু করেন আল্লাহর কসম দিয়ে। মিত্র বলতে কাদের বোঝাচ্ছেন, সেখানে তা তিনি বলেননি, তাবারীও কোনো টীকা দেননি। তাই শব্দটা এখানে তাঁর মুখের কথা হিসেবেই রাখা হলো।"
          },
          {
            "en": "Ibn Kathir explains why they would expect it to work. In the world the oath had served them. People accepted it and applied to them the rulings that go by what is outward, and so they believe it will help them with Allah as it helped them with people. Nothing in this, as we read it, blames those who accepted it. A human being has only the outward to go by. The mistake is theirs, in taking a limit on human sight for a limit on His.",
            "bn": "তারা কেন ভাববে যে এতে কাজ হবে? ইবন কাসীর কারণটা বলেন। দুনিয়ায় কসম তাদের কাজে লেগেছিল। মানুষ তা মেনে নিত, আর বাইরে যা দেখা যায় সে অনুযায়ী তাদের উপর হুকুম প্রয়োগ করত। তাই তাদের বিশ্বাস, মানুষের কাছে যেমন কাজে লেগেছে, আল্লাহর কাছেও তেমনি লাগবে। আমরা যেভাবে পড়ি, যারা কসম মেনে নিয়েছিল, এখানে তাদের কোনো দোষ ধরা হয়নি। মানুষের হাতে তো বাইরের দিকটুকুই থাকে। ভুলটা ওদের। মানুষের দেখার সীমাকে তারা আল্লাহর দেখার সীমা ভেবে বসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Habit That Outlives Death",
          "bn": "যে অভ্যাস মৃত্যুতেও ছাড়ে না"
        },
        "p": [
          {
            "en": "Al-Qurtubi stops to call this an astonishing matter. Tomorrow they will try to mislead with an oath, he says, when what is known has by then become something no one can help knowing. The excuse of uncertainty is gone, and they swear all the same. Whether a lie can be told on that Day at all, and how, is a question the commentators argued over; the two sides are given at 6:21, and al-Qurtubi's use of this very verse in the argument is at 30:55.",
            "bn": "কুরতুবী এখানে থেমে বলেন, ব্যাপারটা আশ্চর্যের। আগামীকাল তারা কসম দিয়ে ধোঁকা দিতে চাইবে, অথচ ততক্ষণে জানার বিষয়গুলো এমন হয়ে গেছে যে না জেনে উপায় নেই। সন্দেহের অজুহাত আর নেই, তবু তারা কসম খাবে। সেদিন আদৌ মিথ্যা বলা যায় কি না, গেলে কীভাবে, তা নিয়ে মুফাসসিরদের মধ্যে মতভেদ আছে। দুই পক্ষের কথা আছে ৬:২১ আয়াতের লেখায়। আর সেই আলোচনায় কুরতুবী ঠিক এ আয়াতটিকেই কীভাবে দলিল করেছেন, তা আছে ৩০:৫৫ আয়াতের লেখায়।"
          },
          {
            "en": "Two commentators look for the reason inside the person. Ibn Kathir puts it as a rule: whoever lives upon a thing dies upon it and is raised upon it. As-Sa'di describes how the thing takes hold. Their disbelief, their hypocrisy and their false beliefs kept settling in their minds little by little, until these deceived them. On his account the deception did not stop with other people. What began as a front for others ended as something they relied on themselves.",
            "bn": "দুজন মুফাসসির কারণটা খোঁজেন মানুষের ভেতরে। ইবন কাসীর একে নিয়মের মতো করে বলেন: যে যার উপর জীবন কাটায়, তার উপরই তার মৃত্যু হয়, তার উপরই তাকে ওঠানো হয়। জিনিসটা কীভাবে চেপে বসে, সা'দী তা দেখান। তাদের কুফর, নিফাক আর বাতিল আকিদা একটু একটু করে মনে গেঁথে যেতে থাকে, শেষে সেগুলোই তাদের ধোঁকায় ফেলে। তাঁর বর্ণনা ধরলে দেখা যায়, ধোঁকাটা অন্যদের দিয়েই শেষ হয়নি। যা শুরু হয়েছিল লোক দেখানোর পর্দা হিসেবে, শেষে তারা নিজেরাই তার উপর ভর দিয়ে দাঁড়িয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Something They Stand On",
          "bn": "কিসের উপর তাদের এত ভরসা"
        },
        "p": [
          {
            "en": "Wa-yahsabuna annahum 'ala shay': and they think that they are on something. The verse does not say what the something is. At-Tabari takes it as truth: they suppose that in their oaths, sworn falsely by Allah, they are upon something of what is right. As-Sa'di hears a hope of payment in it, something that counts and to which reward is attached. Al-Baghawi ties it to their lying oaths. Al-Qurtubi quotes Ibn Zayd for benefit: they supposed it would help them in the Hereafter. Ibn Kathir and al-Muyassar also speak of help, as it had helped them before.",
            "bn": "ওয়া ইয়াহসাবূনা আন্নাহুম আলা শাই: আর তারা মনে করে, তারা কিছু একটার উপর আছে। সেই কিছুটা কী, আয়াত তা বলে না। তাবারীর কাছে তা হক: আল্লাহর নামে মিথ্যা কসম খেয়েও তারা ভাবে, এই কসমে তারা সত্যের কিছু একটার উপর আছে। সা'দী এতে প্রতিদানের আশা দেখেন, এমন কিছু যা গোনায় ধরা হয়, যার সঙ্গে সওয়াব জুড়ে থাকে। বাগাভী একে জোড়েন তাদের মিথ্যা কসমের সঙ্গে। কুরতুবী ইবন যায়দের কথা আনেন, সেখানে অর্থটা উপকার: তারা ভেবেছিল, আখিরাতে এটা তাদের কাজে আসবে। ইবন কাসীর আর মুয়াসসারও কাজে আসার কথাই বলেন, যেমন আগে এসেছিল।"
          },
          {
            "en": "There is a second difference, about when they think it. Al-Qurtubi's own gloss joins the thought to their denying and swearing, which is to say on that Day. Then he reports another view, introduced only with it is said: they think it in this world, because in the Hereafter they will know the truth and cannot help knowing it. He adds that the first is the more apparent. That is his preference, given as his. On the other view the clause describes the confidence they carry now, before the Day has come.",
            "bn": "আরেকটা মতভেদ আছে সময় নিয়ে: এই ভাবনাটা কখনকার? কুরতুবীর নিজের ব্যাখ্যায় ভাবনাটা জড়িয়ে আছে তাদের অস্বীকার আর কসমের সঙ্গে, অর্থাৎ সেই দিনের কথা। তারপর শুধু 'বলা হয়েছে' বলে তিনি আরেকটি মত আনেন: তারা এটা ভাবে দুনিয়ায়, কারণ আখিরাতে তারা সত্য জানবে, না জেনে উপায় থাকবে না। তিনি যোগ করেন, প্রথম মতটিই বেশি স্পষ্ট। এটা তাঁর নিজের পছন্দ, এখানে সেভাবেই জানানো হলো। অন্য মতে এ বাক্য তাদের আজকের আত্মবিশ্বাসের ছবি, সেই দিন আসার আগেকার।"
          },
          {
            "en": "The phrase has a counterpart. In 5:68 the People of the Book are told that they are not on anything until they uphold what was sent down to them, and the reflection on that verse gives the commentators' words for what is missing. That sentence carries a condition. Here a group imagines a footing for itself. Set side by side, the two verses suggest a plain test, which is ours and not a commentator's, and is for the reader, not against the People of the Book: what matters is not whether I feel something under my feet, but whether Allah says it is there.",
            "bn": "কথাটার জোড়া পাওয়া যায় আরেক জায়গায়। ৫:৬৮ আয়াতে আহলে কিতাবকে বলা হয়, তাদের প্রতি যা নাযিল হয়েছে তা প্রতিষ্ঠা না করা পর্যন্ত তারা কোনো কিছুর উপর নেই। সেখানে কী নেই, মুফাসসিরদের ভাষায় তা আছে ওই আয়াতের লেখায়। ওই কথার সঙ্গে একটা শর্ত আছে। এখানে একদল নিজেরাই পায়ের নিচে মাটি আছে বলে কল্পনা করে নেয়। দুটি আয়াত পাশাপাশি রাখলে সোজা একটা মাপকাঠি মেলে, যা কোনো মুফাসসিরের নয়, আমাদের। মাপকাঠিটা পাঠকের নিজের জন্য, আহলে কিতাবের বিরুদ্ধে নয়। পায়ের নিচে কিছু আছে বলে আমার মনে হচ্ছে কি না, সেটা বড় কথা নয়। বড় কথা হলো, আল্লাহ বলছেন কি না যে তা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Answer to the Supposing",
          "bn": "সেই ধারণার জবাব"
        },
        "p": [
          {
            "en": "Ala innahum humu-l-kadhibun: unquestionably, it is they who are the liars. Ibn Kathir says what this sentence is doing. Allah is rejecting what they supposed, and He stresses the report that they lie. So the closing words answer the thinking as well as the oath. At-Tabari fixes what the lie is about: they are liars in that which they swear to. Al-Muyassar hears a degree in it, that they have reached a limit in lying that no one else has reached.",
            "bn": "আলা ইন্নাহুম হুমুল কাযিবূন: জেনে রেখো, তারাই মিথ্যাবাদী। বাক্যটা কী কাজ করছে, ইবন কাসীর তা বলে দেন। তারা যা ভেবে বসেছিল, আল্লাহ তা নাকচ করছেন, আর তাদের মিথ্যা বলার খবরটা জোর দিয়ে জানাচ্ছেন। তাই শেষের এই কথা শুধু কসমের নয়, ভাবনারও জবাব। মিথ্যাটা কী নিয়ে, তাবারী তা নির্দিষ্ট করেন: যে বিষয়ে তারা কসম খায়, সে বিষয়েই তারা মিথ্যাবাদী। মুয়াসসার এতে একটা মাত্রাও শোনে: মিথ্যায় তারা এমন সীমায় পৌঁছেছে, যেখানে আর কেউ পৌঁছায়নি।"
          },
          {
            "en": "As-Sa'di closes on the One who hears the oath. It is well known, he says, that a lie does not pass with the Knower of the unseen and the seen. As we read it, everything the oath had going for it in this world depended on something hidden, and before Him nothing is. 58:14 had already called their swearing a lie told knowingly, when it was spoken to people. Here the same habit is judged again, in the presence of the One it could never have deceived.",
            "bn": "সা'দী শেষ করেন তাঁর কথা দিয়ে, যিনি কসমটা শুনছেন। তিনি বলেন, এ তো জানা কথা যে গায়েব ও প্রকাশ্য সবকিছু যিনি জানেন, তাঁর কাছে মিথ্যা চলে না। আমরা এভাবে বুঝি: দুনিয়ায় কসমের যতটুকু জোর ছিল, তার সবটাই দাঁড়িয়ে ছিল কিছু একটা গোপন থাকার উপর। তাঁর সামনে গোপন কিছুই নেই। মানুষের সামনে খাওয়া তাদের কসমকে ৫৮:১৪ আগেই জেনেশুনে বলা মিথ্যা বলেছে। এখানে সেই একই অভ্যাসের বিচার হচ্ছে আবার, এবার তাঁর সামনে, যাঁকে এই মিথ্যা কোনোদিনই ভোলাতে পারত না।"
          }
        ]
      },
      {
        "h": {
          "en": "An Occasion and a Likeness",
          "bn": "একটি উপলক্ষ, একটি মিল"
        },
        "p": [
          {
            "en": "At-Tabari and Ibn Kathir both bring an occasion for this verse, about men who swore to the Prophet ﷺ that they had not reviled him. At-Tabari's chain here stops at Sa'id ibn Jubayr and names no Companion; Ibn Kathir, citing Ibn Abi Hatim, has Sa'id take it from Ibn 'Abbas (RA). The story is told in the reflection on 58:17, along with the disagreement over which verse of this passage it belongs to. It is only named here, and nothing in this article rests on it.",
            "bn": "তাবারী আর ইবন কাসীর দুজনেই এ আয়াতের একটি উপলক্ষ আনেন। কিছু লোক নবী ﷺ-এর কাছে কসম খেয়েছিল যে তারা তাঁকে গালমন্দ করেনি। তাবারীর সনদ এখানে থামে সাঈদ ইবন জুবাইরে, কোনো সাহাবীর নাম আসে না। ইবন কাসীর ইবন আবী হাতিমের সূত্রে আনেন, সেখানে সাঈদ কথাটা নিয়েছেন ইবন আব্বাস (রাঃ) থেকে। ঘটনাটি বলা আছে ৫৮:১৭ আয়াতের লেখায়। এ অংশের কোন আয়াতের সঙ্গে এর সম্পর্ক, সেই মতভেদও সেখানে আছে। এখানে শুধু নামটুকু নেওয়া হলো, এ লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "A general narration, which none of the commentaries read here attaches to this verse, shows a scene close to it, though without an oath. In Sahih Muslim (2968), from Abu Hurayra (RA), the Prophet ﷺ describes a man who on that Day tells his Lord of his faith, his prayer, his fasting and his charity, and praises himself as far as he is able. Then his mouth is sealed, his own body speaks of what he did, and the hadith calls him a hypocrite. Its gist is given more fully at 75:14 and 6:21.",
            "bn": "একটি সাধারণ হাদীসে এর কাছাকাছি একটি দৃশ্য আছে, তবে সেখানে কসম নেই। এখানে পড়া কোনো তাফসীর সেটিকে এ আয়াতের সঙ্গে জুড়ে দেয়নি। সহীহ মুসলিমে (২৯৬৮) আবু হুরায়রা (রাঃ) থেকে বর্ণিত, নবী ﷺ জানান, সেদিন এক লোক তার রবকে নিজের ঈমান, নামায, রোজা আর সদকার কথা বলবে, আর যতটা পারে নিজের প্রশংসা করবে। তারপর তার মুখে মোহর পড়বে, তার নিজের শরীরই বলে দেবে সে কী করেছে। হাদীসটি তাকে মুনাফিক বলে। এর সারকথা আরও বিস্তারিত আছে ৭৫:১৪ ও ৬:২১ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Saying It Now, to Him",
          "bn": "আজই তাঁকে বলে ফেলা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes the people of this passage as the text describes them, and it licenses nothing against any living person or community. It does not let anyone call a present-day person a hypocrite, not even someone who breaks an oath or lies out of fear, or treat a sworn word as a sign of lying. Ibn Kathir's own explanation shows where people stood even then: they went by what was outward. What lay beneath was for Allah to disclose, and here it is He who discloses it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এ অংশের লোকদের আয়াত যেভাবে বর্ণনা করেছে, তা তাদেরই বর্ণনা। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার বা বলার অনুমতি এতে নেই। আজকের কাউকে মুনাফিক ডাকার অনুমতি এ আয়াত দেয় না, সে কসম ভাঙলেও না, ভয়ে মিথ্যা বললেও না। কেউ কসম খেলেই তাকে মিথ্যাবাদী ধরে নেওয়ারও অনুমতি নেই। তখনও মানুষের সীমা কোথায় ছিল, ইবন কাসীরের ব্যাখ্যাতেই তা আছে: তারা চলত বাইরেরটা দেখে। ভেতরের কথা প্রকাশ করা আল্লাহর কাজ, আর এখানে তিনিই তা প্রকাশ করছেন।"
          },
          {
            "en": "For the reader the verse leaves a smaller and harder task. As-Sa'di's little by little can also warn us, and this is our own reflection, about anything repeated without being checked: I meant well, I had no choice, I am not like that. Such a sentence may be true. The way to find out is to say it first where it cannot impress anyone, alone, to the One who knows. If it holds there, it can be said to people without an oath. If it does not, the door is still open: whoever does wrong or wrongs himself, then seeks Allah's forgiveness, will find Him Forgiving and Merciful (4:110).",
            "bn": "পাঠকের জন্য আয়াতটি রেখে যায় ছোট কিন্তু কঠিন একটা কাজ। সা'দীর 'একটু একটু করে' কথাটা আমাদেরও সতর্ক করতে পারে, আর এটা আমাদের নিজেদের ভাবনা, সেসব কথার ব্যাপারে, যা আমরা যাচাই না করে বারবার বলি: আমার নিয়ত ভালো ছিল, আমার উপায় ছিল না, আমি তো অমন মানুষ নই। কথাটা সত্যও হতে পারে। জানার উপায় হলো, আগে সেখানে বলা যেখানে কাউকে মুগ্ধ করার নেই: একা, তাঁর কাছে, যিনি জানেন। সেখানে টিকে গেলে মানুষের কাছে তা কসম ছাড়াই বলা যায়। না টিকলেও দরজা খোলা: যে মন্দ কাজ করে বা নিজের উপর জুলুম করে, তারপর আল্লাহর কাছে ক্ষমা চায়, সে আল্লাহকে পাবে ক্ষমাশীল, পরম দয়ালু (৪:১১০)।"
          }
        ]
      }
    ]
  },
  "58:19": {
    "sections": [
      {
        "h": {
          "en": "What Lay Beneath the Oaths",
          "bn": "শপথগুলোর নিচে যা ছিল"
        },
        "p": [
          {
            "en": "The verse closes a portrait that opens at 58:14. There Allah points to people who took as allies a people with whom He was angry; they belong neither to the believers nor to the others, and they swear to falsehood knowingly. 58:16 says they made their oaths a screen, 58:17 that their wealth and children will avail them nothing, and 58:18 that on the Day He raises them they will swear to Him as they swore to the believers, thinking they stand on something. Then the verdict: they are the liars.",
            "bn": "আয়াতটি এক ছবির শেষ টান, যে ছবি শুরু হয়েছে ৫৮:১৪ আয়াতে। সেখানে আল্লাহ দেখান এমন লোকদের, যারা বন্ধু বানিয়েছে এমন সম্প্রদায়কে যাদের উপর তিনি রাগান্বিত। তারা না মুমিনদের লোক, না ওদের লোক, আর জেনেশুনে মিথ্যা শপথ করে। ৫৮:১৬ বলে, তারা শপথকে ঢাল বানিয়েছে। ৫৮:১৭ বলে, তাদের ধনসম্পদ আর সন্তান কোনো কাজে আসবে না। ৫৮:১৮ বলে, যেদিন তিনি তাদের ওঠাবেন, সেদিন তারা তাঁর কাছেও শপথ করবে, যেমন মুমিনদের কাছে করত, আর ভাববে তারা কোনো ভিত্তির উপর আছে। তারপর রায়: তারাই মিথ্যাবাদী।"
          },
          {
            "en": "This verse names what lies beneath all of that. As-Sa'di opens his comment by tying it to what came before: what happened to them, he says, came from Satan's mastery over them, Satan who took hold of them, made their deeds seem fair to them and made them forget the remembrance of Allah. Ibn Kathir, in the abridged English, moves from the oath on the Day straight to this verse, having observed on 58:18 that whoever lives on a path will most likely die on it and be raised upon it.",
            "bn": "এ আয়াত বলে দেয়, এসবের নিচে কী আছে। সা'দী তাঁর ব্যাখ্যা শুরু করেন আগের কথার সঙ্গে জুড়ে দিয়ে। তিনি বলেন, তাদের যা ঘটেছে তা এসেছে তাদের উপর শয়তানের আধিপত্য থেকে। শয়তান তাদের দখল করে নিয়েছে, তাদের আমল তাদের চোখে সুন্দর করে দেখিয়েছে, আর আল্লাহর জিকির ভুলিয়ে দিয়েছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ কিয়ামতের দিনের শপথ থেকে সোজা এ আয়াতে চলে আসে। তার আগে ৫৮:১৮ প্রসঙ্গে তিনি বলেন, যে যে পথে জীবন কাটায়, খুব সম্ভব সে পথেই তার মৃত্যু হয়, আর সে পথেই তাকে ওঠানো হবে।"
          },
          {
            "en": "Read that way, the verse is an explanation as much as a sentence passed. The oaths, the divided loyalty and the confidence of thinking oneself on something are symptoms; the cause is a heart that has been mastered and has lost its remembrance. The verse does not begin with the label party of Satan. It begins with what happened to these people, and only afterwards gives the name that follows from it.",
            "bn": "এভাবে পড়লে আয়াতটি শুধু রায় নয়, কারণেরও ব্যাখ্যা। শপথ, দুই দিকে আনুগত্য, নিজেকে কোনো ভিত্তির উপর ভাবার আত্মতুষ্টি, এগুলো উপসর্গ মাত্র। আসল কারণ এমন এক অন্তর, যার উপর আধিপত্য চলছে আর যে জিকির হারিয়ে ফেলেছে। আয়াতটি 'শয়তানের দল' তকমা দিয়ে শুরু হয় না। শুরু হয় এই লোকদের সঙ্গে কী ঘটেছে তা দিয়ে। নামটা আসে তার পরে, সেই ঘটনারই ফল হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Overcome, Encompassed, Gathered In",
          "bn": "পরাভূত, পরিবেষ্টিত, একত্রিত"
        },
        "p": [
          {
            "en": "Istahwadha 'alayhim ash-shaytan. At-Tabari gives a single word for the verb: ghalaba, Satan overcame them. Al-Baghawi pairs two: he overcame and took control, ghalaba wa-istawla. The Muyassar uses the same pair and adds where it led: Satan overcame them and took control of them until they abandoned Allah's commands and acting in obedience to Him. Ibn Kathir locates the mastery: Satan took over their hearts, he says, until he made them forget to remember Allah, Mighty and Majestic.",
            "bn": "ইসতাহওয়াযা আলাইহিমুশ শাইতান। তাবারী ক্রিয়াটির অর্থ দেন এক শব্দে: গালাবা, শয়তান তাদের পরাভূত করেছে। বাগাভী দুটি শব্দ জোড়া দেন: গালাবা ওয়াসতাওলা, পরাভূত করেছে আর দখল নিয়েছে। মুয়াসসার একই জোড়া ব্যবহার করে, সঙ্গে বলে দেয় তা কোথায় গিয়ে ঠেকেছে। শয়তান তাদের পরাভূত করেছে, তাদের দখল নিয়েছে, শেষে তারা আল্লাহর আদেশ আর তাঁর আনুগত্যের আমল ছেড়ে দিয়েছে। ইবন কাসীর আধিপত্যের জায়গাটা নির্দিষ্ট করে দেন। তিনি বলেন, শয়তান তাদের অন্তর দখল করেছে, এমনকি মহিমান্বিত আল্লাহকে স্মরণ করার কথাই তাদের ভুলিয়ে দিয়েছে।"
          },
          {
            "en": "Al-Qurtubi lays out several readings. Satan overcame them and rose above them, he begins, and he names the means: by his whispering in this world. Then, introduced with it is said: he grew strong over them. Then al-Mufaddal's reading: he encompassed them, ahata bihim. Each gives the mastery a different shape: to overcome is to win a contest, to rise above is to stand over the beaten, to grow strong is to gain power, to encompass is to close every side.",
            "bn": "কুরতুবী একাধিক অর্থ সাজিয়ে দেন। শুরুতে তিনি বলেন: শয়তান তাদের পরাভূত করেছে, তাদের উপরে চড়ে বসেছে। মাধ্যমটাও তিনি বলে দেন: দুনিয়াতে তার ওয়াসওয়াসার মাধ্যমে। তারপর 'বলা হয়' কথাটি দিয়ে আনেন আরেক অর্থ: সে তাদের উপর শক্তিশালী হয়ে উঠেছে। তারপর মুফাদ্দালের অর্থ: সে তাদের ঘিরে ফেলেছে, আহাতা বিহিম। প্রতিটি অর্থ আধিপত্যকে আলাদা চেহারা দেয়। পরাভূত করা মানে লড়াইয়ে জেতা। উপরে চড়ে বসা মানে হেরে যাওয়া লোকের মাথার উপর দাঁড়ানো। শক্তিশালী হওয়া মানে ক্ষমতা জমানো। আর ঘিরে ফেলা মানে চারদিকের সব পথ বন্ধ করা।"
          },
          {
            "en": "Then al-Qurtubi offers a fourth possibility of his own: he gathered them and drew them together. He supports it from usage, since one says ahwadha ash-shay' for gathering a thing and joining part of it to part. And he closes the circle himself: if Satan has gathered them, he has overcome them, grown strong over them and encompassed them. On this reading the verb holds the other three inside it, and it sits naturally beside the next clause, where those gathered are given a single collective name.",
            "bn": "এরপর কুরতুবী নিজের পক্ষ থেকে চতুর্থ একটি সম্ভাবনা দেখান: শয়তান তাদের জড়ো করেছে, একসঙ্গে টেনে নিয়েছে। প্রমাণ হিসেবে তিনি ভাষার ব্যবহার আনেন। আরবরা বলে আহওয়াযাশ শাই, মানে জিনিসটা জড়ো করল, তার এক অংশ আরেক অংশের সঙ্গে মিলিয়ে দিল। তারপর তিনি নিজেই বৃত্তটা পূর্ণ করেন। শয়তান যদি তাদের জড়ো করে থাকে, তবে সে তাদের পরাভূতও করেছে, তাদের উপর শক্তিশালীও হয়েছে, তাদের ঘিরেও ফেলেছে। এই অর্থে ক্রিয়াটি বাকি তিনটিকে নিজের ভেতরে ধরে রাখে। পরের বাক্যের সঙ্গেও এটা সহজে মেলে, যেখানে জড়ো হওয়া লোকগুলো পায় একটিমাত্র সমষ্টিগত নাম।"
          }
        ]
      },
      {
        "h": {
          "en": "What Was Made to Slip",
          "bn": "যা ভুলিয়ে দেওয়া হলো"
        },
        "p": [
          {
            "en": "Fa-ansahum dhikra Allah: so he made them forget the remembrance of Allah. The forgetting follows from the mastery; in Ibn Kathir's wording, Satan's hold on their hearts went on until it produced it. Al-Qurtubi asks what exactly was forgotten. He answers with Allah's commands to act in obedience to Him, and then, introduced with it is said, with Allah's deterrents, the warnings that forbid disobeying Him. Read the first way, they lost sight of what they were told to do; read the second way, of what they were told to avoid.",
            "bn": "ফা আনসাহুম যিকরাল্লাহ: ফলে সে তাদের আল্লাহর জিকির ভুলিয়ে দিয়েছে। ভুলে যাওয়াটা এসেছে আধিপত্যের ফল হিসেবে। ইবন কাসীরের ভাষায়, তাদের অন্তরে শয়তানের দখল চলতে চলতে শেষে এই ভুলে যাওয়া ঘটিয়েছে। কুরতুবী প্রশ্ন তোলেন, ঠিক কী ভুলিয়ে দেওয়া হয়েছিল। তাঁর উত্তর: আল্লাহর আদেশ, যা তাঁর আনুগত্যের আমল করতে বলে। এরপর 'বলা হয়' দিয়ে আনেন আরেকটি উত্তর: আল্লাহর নিষেধ ও সতর্কবাণী, যা তাঁর নাফরমানি থেকে ফেরায়। এক অর্থে তারা ভুলেছে কী করতে বলা হয়েছিল। অন্য অর্থে ভুলেছে কী থেকে দূরে থাকতে বলা হয়েছিল।"
          },
          {
            "en": "He then turns to the word itself. Nisyan, he notes, can mean heedlessness, ghafla, and it can mean abandoning, tark, and both senses are possible here. He does not choose between them, and this page leaves both standing. On the first, the remembrance slipped away unnoticed. On the second, they knew it and set it aside. The Muyassar's paraphrase uses the verb of leaving: Satan took control of them until they left, taraku, Allah's commands and acting in obedience to Him.",
            "bn": "এরপর তিনি শব্দটির দিকেই নজর দেন। তিনি বলেন, নিসইয়ান মানে কখনো গাফিলতি, আবার কখনো ছেড়ে দেওয়া, তারক। এখানে দুটো অর্থই সম্ভব। তিনি কোনোটাকে বেছে নেন না, আমরাও দুটোকেই রেখে দিচ্ছি। প্রথম অর্থে জিকির তাদের অজান্তে সরে গেছে। দ্বিতীয় অর্থে তারা জানত, তবু সরিয়ে রেখেছে। মুয়াসসারের ব্যাখ্যায় আছে ছেড়ে দেওয়ার ক্রিয়াটিই: শয়তান তাদের দখল নিয়েছে, শেষে তারা আল্লাহর আদেশ আর তাঁর আনুগত্যের আমল ছেড়ে দিয়েছে, তারাকূ।"
          },
          {
            "en": "As-Sa'di sets the forgetting inside a wider account of Satan's work. Satan took hold of them, he says, made their deeds seem fair to them and made them forget the remembrance of Allah, and he is the clear enemy who wants nothing for them but harm. Ibn Kathir adds a sentence that widens the verse beyond its first subjects: and so he does with everyone over whom he gains mastery. The forgetting, on that sentence, is not peculiar to one group. It is what this mastery produces wherever it takes hold.",
            "bn": "সা'দী এই ভুলে যাওয়াকে শয়তানের কাজের বড় এক বিবরণের ভেতরে রাখেন। তিনি বলেন, শয়তান তাদের দখল করেছে, তাদের আমল তাদের চোখে সুন্দর করে দেখিয়েছে, আল্লাহর জিকির ভুলিয়ে দিয়েছে। আর সে প্রকাশ্য শত্রু, তাদের জন্য অমঙ্গল ছাড়া সে আর কিছুই চায় না। ইবন কাসীর এমন একটি বাক্য যোগ করেন, যা আয়াতটিকে তার প্রথম লক্ষ্যের বাইরেও ছড়িয়ে দেয়: যার উপরই সে আধিপত্য পায়, তার সঙ্গে সে এমনটাই করে। এই বাক্য অনুযায়ী ভুলে যাওয়াটা কোনো এক দলের বিশেষ ব্যাপার নয়। এই আধিপত্য যেখানেই জেঁকে বসে, সেখানেই এর ফল এমন।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Three Do Not Pray",
          "bn": "যেখানে তিনজন নামায কায়েম করে না"
        },
        "p": [
          {
            "en": "Ibn Kathir brings one hadith under this verse, and he brings it for the verb. He gives Abu Dawud's chain: Ahmad ibn Yunus, from Za'ida, from as-Sa'ib ibn Hubaysh, from Ma'dan ibn Abi Talha al-Ya'mari, from Abu ad-Darda'. The same chain stands in Abu Dawud's Sunan, number 547 in the Dar-us-Salam numbering, and in its Arabic the Prophet ﷺ uses the very wording of this verse: istahwadha 'alayhim ash-shaytan, Satan has gained the mastery over them.",
            "bn": "ইবন কাসীর এ আয়াতের অধীনে একটি হাদীস আনেন, আর আনেন ক্রিয়াটির জন্যই। তিনি আবু দাউদের সনদ উল্লেখ করেন: আহমাদ ইবন ইউনুস, যাইদা থেকে, তিনি আস-সাইব ইবন হুবাইশ থেকে, তিনি মা'দান ইবন আবী তালহা আল-ইয়া'মারী থেকে, তিনি আবুদ দারদা (রাঃ) থেকে। আবু দাউদের সুনানে এই একই সনদ আছে, দারুস সালাম নম্বর অনুযায়ী হাদীস ৫৪৭। এর আরবী পাঠে নবী ﷺ ঠিক এ আয়াতের শব্দগুলোই ব্যবহার করেছেন: ইসতাহওয়াযা আলাইহিমুশ শাইতান, শয়তান তাদের উপর আধিপত্য পেয়ে গেছে।"
          },
          {
            "en": "In the published English: \"Narrated AbudDarda': I heard the Messenger of Allah (ﷺ) say: If there are three men in a village or in the desert among whom prayer is not offered (in congregation), the devil has got the mastery over them. So observe (prayer) in congregation), for the wolf eats only the straggling animal. Sa'ib said: By the word Jama'ah he meant saying prayer in company or in congregation.\" Abu Dawud gives no grading alongside it.",
            "bn": "আবুদ দারদা (রাঃ) বলেন, আমি আল্লাহর রসূল ﷺ-কে বলতে শুনেছি: \"কোনো গ্রামে বা মরুভূমিতে তিনজন মানুষ থাকলে, আর তাদের মধ্যে নামায কায়েম না হলে, শয়তান অবশ্যই তাদের উপর আধিপত্য পেয়ে যায়। কাজেই তুমি জামাআত আঁকড়ে ধরো, কারণ নেকড়ে তো দলছুট পশুটাকেই খায়।\" যাইদা বলেন, সাইব বলেছেন: জামাআত বলতে তিনি জামাতে নামায বুঝিয়েছেন। (আমাদের অনুবাদ) এর সঙ্গে আবু দাউদ কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "The narration is not given as the verse's occasion. On that question, al-Qurtubi relays at 58:14, from Ibn 'Abbas and without a grading, a report of false oaths that ends with 58:18 and 58:19 coming down, while at-Tabari ties a like report to 58:14; the page for 58:17 sets out both. The hadith's link here is the shared verb. Where prayer is not established among a few people living together, Satan has the mastery. The remedy named is the congregation, and the wolf takes the straggler.",
            "bn": "এই বর্ণনা আয়াতটির নাযিলের উপলক্ষ হিসেবে আসেনি। উপলক্ষের প্রশ্নে কুরতুবী ৫৮:১৪ আয়াতের আলোচনায় ইবন আব্বাস (রাঃ) থেকে, কোনো মান উল্লেখ ছাড়াই, মিথ্যা শপথের একটি ঘটনা বর্ণনা করেন, যার শেষে ৫৮:১৮ ও ৫৮:১৯ নাযিল হয়। আর তাবারী এমনই এক বর্ণনাকে যুক্ত করেন ৫৮:১৪ আয়াতের সঙ্গে। দুটোই ৫৮:১৭ আয়াতের পাতায় আলোচিত হয়েছে। এখানে হাদীসটির সঙ্গে যোগসূত্র শুধু একই ক্রিয়া। একসঙ্গে থাকা কয়েকজন মানুষের মধ্যে যেখানে নামায কায়েম হয় না, সেখানে শয়তান আধিপত্য পায়। প্রতিকার হিসেবে এসেছে জামাআত, আর নেকড়ে ধরে দলছুট পশুটাকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Party Known by Its State",
          "bn": "অবস্থা দিয়ে চেনা এক দল"
        },
        "p": [
          {
            "en": "Ula'ika hizbu ash-shaytan: those are the party of Satan. At-Tabari glosses hizb as his troops and his followers. Al-Qurtubi gives his faction and his band, ta'ifatuhu wa-rahtuhu. The Muyassar: the party of Satan and his followers. Ibn Kathir defines the term by the verse's own first half: those over whom Satan has gained mastery, so that he made them forget the remembrance of Allah. On every gloss it is a body of people who follow; on Ibn Kathir's it is identified only by what has happened inside them.",
            "bn": "উলাইকা হিযবুশ শাইতান: এরাই শয়তানের দল। তাবারী হিযব শব্দের অর্থ করেন তার বাহিনী আর তার অনুসারী। কুরতুবী বলেন তার গোষ্ঠী আর তার দলবল, তাইফাতুহু ওয়া রাহতুহু। মুয়াসসারে আছে: শয়তানের দল ও তার অনুসারীরা। ইবন কাসীর শব্দটির সংজ্ঞা দেন আয়াতের প্রথম অর্ধেক দিয়েই: যাদের উপর শয়তান আধিপত্য পেয়েছে, ফলে তাদের আল্লাহর জিকির ভুলিয়ে দিয়েছে। প্রতিটি ব্যাখ্যায় এরা এমন এক দল, যারা কারও পেছনে চলে। আর ইবন কাসীরের ব্যাখ্যায় এদের চেনা যায় কেবল তাদের ভেতরে কী ঘটেছে তা দিয়ে।"
          },
          {
            "en": "That shapes how the name is read. No one in the verse signs up, swears loyalty or claims the title. Membership is described from within: a heart mastered and a remembrance lost. As-Sa'di, on this verse, quotes another passage about the same enemy: he only invites his party to be among the companions of the blaze (35:6). The call there is Satan's, and so is the end it leads to. The party is invited by him, gathered by him, and on al-Qurtubi's fourth reading of istahwadha, held together by him.",
            "bn": "নামটা কীভাবে পড়তে হবে, সেটা এখান থেকেই ঠিক হয়। আয়াতে কেউ নাম লেখায় না, আনুগত্যের শপথ করে না, উপাধিটাও দাবি করে না। সদস্যপদের বিবরণ দেওয়া হয়েছে ভেতর থেকে: দখল হয়ে যাওয়া অন্তর আর হারিয়ে যাওয়া জিকির। সা'দী এ আয়াতের ব্যাখ্যায় একই শত্রু সম্পর্কে আরেকটি আয়াত উদ্ধৃত করেন: সে তো তার দলকে ডাকে শুধু এজন্য যে তারা জ্বলন্ত আগুনের বাসিন্দা হবে (৩৫:৬)। ডাকটা শয়তানের, আর যে পরিণতির দিকে ডাকে সেটাও তারই ঠিক করা। দলটাকে সে-ই ডাকে, সে-ই জড়ো করে। আর কুরতুবীর চতুর্থ অর্থ ধরলে, সে-ই তাদের একসঙ্গে বেঁধে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sold at a Loss",
          "bn": "লোকসানে বিকিয়ে দেওয়া"
        },
        "p": [
          {
            "en": "Ala inna hizba ash-shaytani humu al-khasirun: unquestionably, the party of Satan, they are the losers. At-Tabari explains al-khasirun as al-halikun al-maghbunun fi safqatihim, the ruined, those cheated in their bargain. Al-Qurtubi takes up the same picture of trade and names the goods. They lost in their sale, he says, because they sold the Garden for Hell, and sold guidance for misguidance. Both hear in the word a deal in which what came back was worth far less.",
            "bn": "আলা ইন্না হিযবাশ শাইতানি হুমুল খাসিরূন: জেনে রাখো, শয়তানের দলই ক্ষতিগ্রস্ত। তাবারী আল-খাসিরূন শব্দের ব্যাখ্যা দেন আল-হালিকূন আল-মাগবূনূন ফী সাফকাতিহিম বলে: যারা ধ্বংস হয়েছে, যারা নিজেদের লেনদেনে ঠকেছে। কুরতুবী একই বাণিজ্যের ছবি ধরে রাখেন, আর পণ্যগুলোর নামও বলে দেন। তিনি বলেন, তারা তাদের বেচাকেনায় লোকসান করেছে, কারণ জান্নাতের বদলে জাহান্নাম কিনেছে, হিদায়াতের বদলে গোমরাহি। দুজনেই শব্দটার ভেতরে এমন এক সওদা দেখতে পান, যেখানে বদলে যা এসেছে তার দাম অনেক কম।"
          },
          {
            "en": "As-Sa'di counts what went: they lost their religion and their world, themselves and their families. The Muyassar gives the loss its span: they are the losers in this world and in the Hereafter. Read together, the glosses leave nothing outside the loss. It is not one poor trade; it is the whole account. And the verse delivers the verdict with ala, unquestionably, as the translation renders it, so that the listener is called to attention before the word is spoken.",
            "bn": "সা'দী গুনে দেখান কী কী গেছে: তারা হারিয়েছে নিজেদের দ্বীন ও দুনিয়া, নিজেদের সত্তা ও পরিবার। মুয়াসসার ক্ষতির পরিসর বলে দেয়: তারা দুনিয়া ও আখিরাত দুই জায়গাতেই ক্ষতিগ্রস্ত। ব্যাখ্যাগুলো একসঙ্গে পড়লে ক্ষতির বাইরে আর কিছু বাকি থাকে না। এটা একটা খারাপ সওদা নয়, পুরো হিসাবটাই লোকসানের। আর আয়াতটি রায় শোনায় 'আলা' দিয়ে, অনুবাদে যার অর্থ 'জেনে রাখো'। শব্দটা উচ্চারণের আগেই শ্রোতাকে সজাগ করে দেওয়া হয়।"
          },
          {
            "en": "The same frame recurs across the passage. 58:18 ended: ala innahum humu al-kadhibun, unquestionably, it is they who are the liars. This verse ends: ala inna hizba ash-shaytani humu al-khasirun. And 58:22 will end: ala inna hizba Allahi humu al-muflihun, unquestionably, the party of Allah, they are the successful. Three verdicts share one frame: the truth about their claim, what they became, and the party with the opposite end.",
            "bn": "একই কাঠামো গোটা অংশে বারবার ফিরে আসে। ৫৮:১৮ শেষ হয়েছিল এভাবে: আলা ইন্নাহুম হুমুল কাযিবূন, জেনে রেখো, তারাই মিথ্যাবাদী। এ আয়াত শেষ হয়: আলা ইন্না হিযবাশ শাইতানি হুমুল খাসিরূন। আর ৫৮:২২ শেষ হবে: আলা ইন্না হিযবাল্লাহি হুমুল মুফলিহূন, জেনে রেখো, আল্লাহর দলই সফল। একই কাঠামোয় তিনটি রায়: তাদের দাবির আসল সত্য, তারা কী হয়ে গেছে, আর বিপরীত পরিণতির সেই দল।"
          }
        ]
      },
      {
        "h": {
          "en": "Overcoming Belongs Elsewhere",
          "bn": "শেষ বিজয় অন্য কারও"
        },
        "p": [
          {
            "en": "The two verses in between give the frame its turn. In 58:20 those who oppose Allah and His Messenger will be among the most humbled, and in 58:21 Allah has written: I will surely overcome, I and My messengers. The verb there, la-aghlibanna, is from ghalaba, the very word at-Tabari, al-Baghawi and the Muyassar used to explain istahwadha. Satan's mastery over his party is real, but the passage does not leave overcoming with him. It assigns it to Allah and His messengers.",
            "bn": "মাঝের দুই আয়াত কাঠামোটাকে মোড় ঘুরিয়ে দেয়। ৫৮:২০ বলে, যারা আল্লাহ ও তাঁর রসূলের বিরোধিতা করে তারা সবচেয়ে লাঞ্ছিতদের মধ্যে থাকবে। ৫৮:২১ বলে, আল্লাহ লিখে দিয়েছেন: অবশ্যই আমি ও আমার রসূলগণ বিজয়ী হব। সেখানে ক্রিয়াটি লাআগলিবান্না, এসেছে গালাবা থেকে। এটাই সেই শব্দ, যা দিয়ে তাবারী, বাগাভী আর মুয়াসসার ইসতাহওয়াযার ব্যাখ্যা করেছেন। নিজের দলের উপর শয়তানের আধিপত্য সত্যি। কিন্তু এই অংশ বিজয়কে তার হাতে রেখে দেয় না। শেষ কথা হিসেবে বিজয়কে সঁপে দেয় আল্লাহ ও তাঁর রসূলদের হাতে।"
          },
          {
            "en": "Then 58:22 describes the other party: people who do not love those who oppose Allah and His Messenger, even their own kin, in whose hearts He has written faith, and it names them the party of Allah, the successful. Its glosses belong to its own page. It is enough to see the pairing. One party is defined by what was taken from it, the remembrance of Allah. The other is defined by what was written into it, faith.",
            "bn": "তারপর ৫৮:২২ অন্য দলটির বর্ণনা দেয়। তারা আল্লাহ ও তাঁর রসূলের বিরোধীদের ভালোবাসে না, সে বিরোধী নিজের আত্মীয় হলেও। আল্লাহ তাদের অন্তরে ঈমান লিখে দিয়েছেন। আয়াতটি তাদের নাম দেয় আল্লাহর দল, সফলকাম। সে আয়াতের ব্যাখ্যাগুলো তার নিজের পাতায় আছে। জোড়াটা চোখে পড়াই যথেষ্ট। একটি দলের পরিচয় তার কাছ থেকে কী কেড়ে নেওয়া হয়েছে তা দিয়ে: আল্লাহর জিকির। অন্য দলের পরিচয় তার ভেতরে কী লিখে দেওয়া হয়েছে তা দিয়ে: ঈমান।"
          }
        ]
      },
      {
        "h": {
          "en": "Held Up to One's Own Heart",
          "bn": "নিজের অন্তরের সামনে ধরা আয়না"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes the people of this passage as the text describes them: hypocrites whose hearts were mastered and whose oaths covered what they were. It licenses nothing against any living person or community. It does not let anyone call a present-day group, movement or neighbour the party of Satan, and none of the commentaries fetched for it puts it to such use. The name is given by a condition of the heart, and that is something no onlooker can see.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি এই অংশের লোকদের বর্ণনা দেয় ঠিক যেভাবে কুরআন তাদের বর্ণনা করেছে: এমন মুনাফিক, যাদের অন্তর দখল হয়ে গিয়েছিল আর শপথ দিয়ে যারা নিজেদের আসল চেহারা ঢেকে রাখত। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। আজকের কোনো দল, আন্দোলন বা প্রতিবেশীকে শয়তানের দল বলে ডাকার ছাড়পত্রও এতে নেই। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই একে এভাবে ব্যবহার করেনি। নামটা আসে অন্তরের এক অবস্থা থেকে, আর সে অবস্থা বাইরে থেকে কেউ দেখতে পায় না।"
          },
          {
            "en": "What the verse does invite is a look inward. Ibn Kathir's sentence, so he does with everyone he masters, makes the process general, and the hadith brings it down to three people in a village. The process is quiet: a mastery that grows, and a remembrance that slips, by heedlessness or by being set aside, as al-Qurtubi allows. The guard the verse points to is the very thing that was lost, the remembrance of Allah, and the hadith names one of its homes: prayer established together, so that no one is left at the edge.",
            "bn": "এ আয়াত যা চায় তা হলো নিজের ভেতরে তাকানো। ইবন কাসীরের বাক্যটি, যার উপরই সে আধিপত্য পায় তার সঙ্গে এমনটাই করে, ব্যাপারটিকে সবার জন্য সাধারণ করে দেয়। আর হাদীসটি একে নামিয়ে আনে এক গ্রামের তিনজন মানুষের স্তরে। পুরো ব্যাপারটা ঘটে নিঃশব্দে। আধিপত্য ধীরে বাড়ে, আর জিকির হাত থেকে ফসকে যায়, গাফিলতিতে হোক বা ছেড়ে দেওয়ায়, কুরতুবী দুটোই সম্ভব বলেছেন। আয়াত যে পাহারার দিকে ইঙ্গিত করে, তা ঠিক সেই জিনিস যা হারিয়ে গিয়েছিল: আল্লাহর জিকির। আর হাদীস তার একটি ঠিকানা বলে দেয়: একসঙ্গে কায়েম করা নামায, যাতে কেউ কিনারায় একা পড়ে না থাকে।"
          }
        ]
      }
    ]
  },
  "58:22": {
    "sections": [
      {
        "h": {
          "en": "Written a Second Time",
          "bn": "দ্বিতীয়বার লিখে দেওয়া"
        },
        "p": [
          {
            "en": "Kataba Allahu la-aghlibanna ana wa rusuli: Allah has written, I will surely prevail, I and My messengers. That is 58:21, and the next verse uses the same verb again: ula'ika kataba fi qulubihim al-iman, those are the ones in whose hearts He has written faith. Ibn Kathir, on the earlier verse, explains the first writing as a decree in the First Book that nothing can resist or change. The second writing is set down inside particular people. The surah closes by moving from a decree about victory to the hearts that carry it.",
            "bn": "কাতাবাল্লাহু লাআগলিবান্না আনা ওয়া রুসুলী: আল্লাহ লিখে দিয়েছেন, অবশ্যই আমি ও আমার রাসূলগণ বিজয়ী হব। এটি ৫৮:২১ আয়াত। ঠিক পরের আয়াতে একই ক্রিয়া আবার আসে: উলাইকা কাতাবা ফী কুলূবিহিমুল ঈমান, এরাই তারা, যাদের অন্তরে তিনি ঈমান লিখে দিয়েছেন। আগের আয়াতের ব্যাখ্যায় ইবন কাসীর প্রথম লেখাটিকে বলেন প্রথম কিতাবে লেখা এমন ফয়সালা, যা কেউ ঠেকাতে বা বদলাতে পারে না। দ্বিতীয় লেখাটি বসে নির্দিষ্ট কিছু মানুষের ভেতরে। বিজয়ের ফয়সালা থেকে সূরাটি শেষ হয় সেই অন্তরগুলোর কথায়, যারা এ বিজয় বহন করে।"
          },
          {
            "en": "The verses before it draw the other side. In 58:20 those who yuhadduna Allah and His Messenger will be among the most humbled, and 58:19 has already named a party of Satan. At-Tabari reads this verse as Allah telling His Prophet about the people of 58:14, those who took as allies a people with whom Allah is angry: they are not people of faith in Allah and the Last Day, and that is why they took such allies. Ma'arif al-Qur'an says the same in other words. The preceding verses dealt with hypocrites in close friendship with unbelievers, and this one describes sincere believers.",
            "bn": "আগের আয়াতগুলো অন্য পক্ষের ছবি আঁকে। ৫৮:২০ আয়াতে যারা আল্লাহ ও তাঁর রাসূলের বিরুদ্ধাচরণ করে, তারা সবচেয়ে লাঞ্ছিতদের দলে। ৫৮:১৯ আয়াত আগেই শয়তানের দলের নাম নিয়েছে। তাবারীর পাঠে আল্লাহ এ আয়াতে তাঁর নবীকে ৫৮:১৪ আয়াতের লোকদের কথা জানাচ্ছেন, যারা এমন সম্প্রদায়কে বন্ধু বানিয়েছিল যাদের উপর আল্লাহ ক্রুদ্ধ। তারা আল্লাহ ও আখিরাতে ঈমানদার নয়, তাই এমন বন্ধু বেছে নিয়েছে। মাআরিফুল কুরআনও অন্য ভাষায় একই কথা বলে। আগের আয়াতগুলো ছিল কাফিরদের সঙ্গে গভীর বন্ধুত্বে জড়ানো মুনাফিকদের নিয়ে, আর এ আয়াত আঁকে খাঁটি মুমিনদের ছবি।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Things That Do Not Meet",
          "bn": "যে দুটি জিনিস একসঙ্গে থাকে না"
        },
        "p": [
          {
            "en": "La tajidu qawman: you will not find a people. At-Tabari supplies the addressee: you will not find, O Muhammad, a people who affirm Allah and acknowledge the Last Day and who yet yuwadduna man hadda Allaha wa rasulahu. He glosses hadda as setting oneself against Allah and His Messenger, splitting from them, and going against Allah's command and prohibition. Qatada, in a chain at-Tabari gives, says more briefly: whoever shows enmity to Allah and His Messenger. It is the same verb that 58:20 used for those who will be among the most humbled.",
            "bn": "লা তাজিদু কাওমান: তুমি এমন কোনো সম্প্রদায় পাবে না। কাকে বলা হচ্ছে, তাবারী তা খুলে দেন: হে মুহাম্মাদ, তুমি এমন লোক পাবে না, যারা আল্লাহকে সত্য বলে মানে, আখিরাতকে স্বীকার করে, আবার ইউওয়াদ্দূনা মান হাদ্দাল্লাহা ওয়া রাসূলাহু। হাদ্দা শব্দের অর্থ তিনি করেন আল্লাহ ও তাঁর রাসূলের বিরুদ্ধে দাঁড়ানো, তাঁদের থেকে আলাদা পথ ধরা, আল্লাহর আদেশ-নিষেধ অমান্য করা। তাবারীর দেওয়া সনদে কাতাদা আরও ছোট করে বলেন: যে আল্লাহ ও তাঁর রাসূলের সঙ্গে শত্রুতা করে। ৫৮:২০ আয়াতে সবচেয়ে লাঞ্ছিতদের বেলায় এই ক্রিয়াই এসেছিল।"
          },
          {
            "en": "What is the muwaddah the verse rules out? Al-Qurtubi and the Muyassar both gloss yuwadduna as to love and to take as allies. Al-Baghawi says Allah is telling us that the believers' faith is spoiled by muwaddah towards those who disbelieve. As-Sa'di reads the sentence as saying that these two things do not come together: a servant is not truly a believer unless he acts on what faith requires, loving and siding with those who hold to it, and holding aversion and enmity towards those who do not, even the person closest to him. A faith that is only claimed, he adds, needs a proof to confirm it.",
            "bn": "আয়াত যে মুওয়াদ্দাহ নাকচ করে, তা আসলে কী? কুরতুবী ও মুয়াসসার দুজনেই ইউওয়াদ্দূনা-র অর্থ করেন ভালোবাসা আর বন্ধু ও সহায় হিসেবে গ্রহণ করা। বাগাভী বলেন, আল্লাহ জানিয়ে দিচ্ছেন, কুফরকারীদের প্রতি মুওয়াদ্দাহ মুমিনের ঈমান নষ্ট করে। সা'দীর পাঠে বাক্যটির কথা হলো, এ দুটি জিনিস একসঙ্গে থাকে না। বান্দা সত্যিকার মুমিন হয় তখনই, যখন সে ঈমানের দাবি মেনে চলে। যারা ঈমান ধরে রাখে, সে তাদের ভালোবাসে, তাদের পাশে থাকে। যারা ধরে রাখে না, তাদের প্রতি সে বিরাগ ও শত্রুতা রাখে, হোক সে তার সবচেয়ে কাছের মানুষ। তিনি যোগ করেন, শুধু মুখের দাবির ঈমানের জন্য তা সত্য প্রমাণ করার মতো দলিল লাগে।"
          }
        ]
      },
      {
        "h": {
          "en": "Names the Reports Attach",
          "bn": "বর্ণনাগুলো যাঁদের নাম জোড়ে"
        },
        "p": [
          {
            "en": "Ibn Kathir reports that Sa'id ibn 'Abd al-'Aziz and others said the verse came down about Abu 'Ubayda ibn al-Jarrah when he killed his father at Badr. He links to it 'Umar's remark, when he left the succession to consultation, that had Abu 'Ubayda been alive he would have appointed him. Then, under the words it was said, he maps the verse's list onto names: fathers for Abu 'Ubayda; sons for Abu Bakr, who meant to kill his son 'Abd al-Rahman that day; brothers for Mus'ab ibn 'Umayr; kin for 'Umar, Hamza, 'Ali and 'Ubayda ibn al-Harith.",
            "bn": "ইবন কাসীর জানান, সাঈদ ইবন আব্দুল আযীয ও অন্যরা বলেছেন, আয়াতটি নাজিল হয়েছিল আবু উবাইদা ইবনুল জাররাহ (রাঃ)-কে নিয়ে, যখন তিনি বদরের দিন নিজের বাবাকে হত্যা করেন। এর সঙ্গে তিনি জোড়েন উমর (রাঃ)-এর একটি কথা। খিলাফতের বিষয় পরামর্শসভার হাতে ছেড়ে যাওয়ার সময় তিনি বলেছিলেন, আবু উবাইদা বেঁচে থাকলে তাঁকেই খলীফা বানাতাম। এরপর 'বলা হয়' কথাটি দিয়ে ইবন কাসীর আয়াতের তালিকাটি নামের সঙ্গে মেলান। বাবার কথা আবু উবাইদা (রাঃ)-র বেলায়। ছেলের কথা আবু বকর (রাঃ)-এর বেলায়, যিনি সেদিন ছেলে আব্দুর রহমানকে হত্যা করতে চেয়েছিলেন। ভাইয়ের কথা মুসআব ইবন উমাইর (রাঃ)-এর বেলায়। আর গোষ্ঠীর কথা উমর, হামযা, আলী ও উবাইদা ইবনুল হারিস (রাঃ)-এর বেলায়।"
          },
          {
            "en": "In Ibn Kathir's list Mus'ab killed his brother 'Ubayd ibn 'Umayr, 'Umar killed a relative, and Hamza, 'Ali and 'Ubayda killed 'Utba, Shayba and al-Walid ibn 'Utba, all at Badr, and he ends with: Allah knows best. Al-Baghawi gives a version through Muqatil ibn Hayyan, from Murra al-Hamdani, from Ibn Mas'ud. In it Abu 'Ubayda killed his father 'Abdullah ibn al-Jarrah at Uhud, Mus'ab killed his brother at Uhud, and the relative 'Umar killed at Badr is named as his maternal uncle, al-'As ibn Hisham ibn al-Mughira.",
            "bn": "ইবন কাসীরের তালিকায় মুসআব (রাঃ) হত্যা করেন ভাই উবাইদ ইবন উমাইরকে, উমর (রাঃ) হত্যা করেন এক আত্মীয়কে, আর হামযা, আলী ও উবাইদা (রাঃ) হত্যা করেন উতবা, শাইবা ও ওয়ালীদ ইবন উতবাকে। সবই বদরের দিন। শেষে তিনি বলেন: আল্লাহই ভালো জানেন। বাগাভী একটি বর্ণনা আনেন মুকাতিল ইবন হাইয়ান থেকে, তিনি মুররা আল-হামদানী থেকে, তিনি ইবন মাসউদ (রাঃ) থেকে। এ বর্ণনায় আবু উবাইদা (রাঃ) বাবা আব্দুল্লাহ ইবনুল জাররাহকে হত্যা করেন উহুদের দিন। মুসআব (রাঃ)-ও ভাইকে হত্যা করেন উহুদে। আর উমর (রাঃ) বদরে যে আত্মীয়কে হত্যা করেন, তাঁর নাম আসে মামা আস ইবন হিশাম ইবনুল মুগীরা হিসেবে।"
          },
          {
            "en": "The same chain in al-Baghawi has Abu Bakr challenge his son to single combat at Badr and ask to be in the first wave, and has the Prophet ﷺ hold him back. No grading comes with it, so his words are not quoted here. Al-Qurtubi gives the Abu 'Ubayda account from Ibn Mas'ud at Uhud, noting that Badr is also said, and adds that al-Jarrah kept placing himself in his son's path while Abu 'Ubayda kept turning aside, until he went for him. Ma'arif al-Qur'an retells this from al-Qurtubi, placing it at Uhud and calling the turning aside a mark of respect.",
            "bn": "বাগাভীর একই সনদে আছে, আবু বকর (রাঃ) বদরের দিন ছেলেকে দ্বন্দ্বযুদ্ধে ডাকেন এবং প্রথম দলে থাকার অনুমতি চান। নবী ﷺ তাঁকে যেতে দেননি। বর্ণনাটির কোনো মান উল্লেখ করা হয়নি, তাই নবী ﷺ-এর কথাগুলো এখানে উদ্ধৃত হলো না। কুরতুবী আবু উবাইদা (রাঃ)-র ঘটনাটি আনেন ইবন মাসউদ (রাঃ) থেকে, উহুদের দিনের বলে, আর জানান যে বদরের কথাও বলা হয়। তিনি যোগ করেন, জাররাহ বারবার ছেলের সামনে এসে দাঁড়াত আর আবু উবাইদা (রাঃ) বারবার সরে যেতেন। শেষে তিনি তার দিকে এগিয়ে যান। মাআরিফুল কুরআন কুরতুবী থেকে ঘটনাটি নতুন করে বলে, উহুদে স্থাপন করে, আর সরে যাওয়াটিকে বলে সম্মানের প্রকাশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Uhud, Badr, or Neither",
          "bn": "উহুদ, বদর, নাকি কোনোটিই নয়"
        },
        "p": [
          {
            "en": "Set side by side, the reports do not agree. Abu 'Ubayda's father died at Badr for Sa'id ibn 'Abd al-'Aziz in Ibn Kathir, and at Uhud in the report from Ibn Mas'ud that al-Baghawi and al-Qurtubi give. Al-Qurtubi then quotes al-Waqidi: that is what the people of al-Sham say, but he asked men of Banu al-Harith ibn Fihr, and they said the father died before Islam. Abu Bakr's son is 'Abd al-Rahman in Ibn Kathir and 'Abdullah in al-Qurtubi. Mus'ab's brother falls at Badr in Ibn Kathir and al-Qurtubi, at Uhud in al-Baghawi.",
            "bn": "পাশাপাশি রাখলে বর্ণনাগুলো মেলে না। ইবন কাসীরে সাঈদ ইবন আব্দুল আযীযের মতে আবু উবাইদা (রাঃ)-র বাবা মারা যায় বদরে। বাগাভী ও কুরতুবী ইবন মাসউদ (রাঃ) থেকে যে বর্ণনা আনেন, তাতে মারা যায় উহুদে। এরপর কুরতুবী ওয়াকিদীর কথা উদ্ধৃত করেন: শামের লোকেরা এমনই বলে, কিন্তু তিনি বনু হারিস ইবন ফিহরের কয়েকজনকে জিজ্ঞেস করেছিলেন, তারা বলেছে ইসলামের আগেই তার বাবা মারা গিয়েছিল। আবু বকর (রাঃ)-এর ছেলের নাম ইবন কাসীরে আব্দুর রহমান, কুরতুবীতে আব্দুল্লাহ। মুসআব (রাঃ)-এর ভাই ইবন কাসীর ও কুরতুবীতে নিহত হয় বদরে, বাগাভীতে উহুদে।"
          },
          {
            "en": "A different occasion stands beside all of these. Al-Baghawi and al-Qurtubi both record, under it was said, that the verse came down about Hatib ibn Abi Balta'a when he wrote to the people of Makkah, al-Qurtubi adding that the letter concerned the Prophet's march in the year of the conquest; both defer the story to Surat al-Mumtahina. None of the tafsirs consulted here attaches to this verse a hadith with a collector's grading. What they give are attributions to early authorities, several under it was said, and this article reports them as the commentators' reports and nothing firmer.",
            "bn": "এসবের পাশে দাঁড়িয়ে আছে সম্পূর্ণ আলাদা এক উপলক্ষ। বাগাভী ও কুরতুবী দুজনেই 'বলা হয়' দিয়ে উল্লেখ করেন, আয়াতটি নাজিল হয়েছিল হাতিব ইবন আবী বালতাআ (রাঃ)-কে নিয়ে, যখন তিনি মক্কাবাসীর কাছে চিঠি লিখেছিলেন। কুরতুবী যোগ করেন, চিঠিটি ছিল মক্কা বিজয়ের বছর নবী ﷺ-এর অভিযানের খবর নিয়ে। দুজনেই ঘটনাটির বিস্তারিত রেখে দেন সূরা মুমতাহিনার জন্য। সংগৃহীত কোনো তাফসীর এ আয়াতের সঙ্গে সংকলকের মান-নির্ণয়সহ কোনো হাদিস জোড়েনি। তারা যা দেয় তা হলো প্রথম যুগের ব্যক্তিদের নামে বর্ণনা, যার কয়েকটি 'বলা হয়' দিয়ে। এ প্রবন্ধ সেগুলোকে তাফসীরকারদের বর্ণনা হিসেবেই উল্লেখ করে, এর চেয়ে বেশি দৃঢ় কিছু হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Anger at One's Own Father",
          "bn": "নিজের বাবার উপর রাগ"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens his list with a report from al-Suddi that the words even if they were their fathers came down about 'Abdullah, son of 'Abdullah ibn Ubayy. It tells how he took his father what was left of the Prophet's ﷺ drink, hoping it would purify his heart, how his father answered with a crude insult, and how the son came back angry and asked leave to kill him. Ma'arif al-Qur'an, retelling it, says simply that the Prophet ﷺ stopped him. Al-Qurtubi gives no chain above al-Suddi and neither commentary gives a grading, so the reply in the report is not quoted here.",
            "bn": "কুরতুবী তাঁর তালিকা শুরু করেন সুদ্দীর একটি বর্ণনা দিয়ে। তাতে আছে, 'যদিও তারা তাদের বাবা হয়' অংশটি নাজিল হয়েছিল আব্দুল্লাহ ইবন আব্দুল্লাহ ইবন উবাই (রাঃ)-কে নিয়ে। নবী ﷺ-এর পান করা পানির অবশিষ্টটুকু তিনি বাবার কাছে নিয়ে যান, এই আশায় যে এতে বাবার অন্তর পবিত্র হবে। বাবা জবাব দেয় কুৎসিত এক অপমান দিয়ে। ছেলে রেগে ফিরে আসেন আর বাবাকে হত্যার অনুমতি চান। মাআরিফুল কুরআন ঘটনাটি নতুন করে বলে শুধু এটুকু জানায় যে নবী ﷺ তাঁকে থামিয়ে দেন। কুরতুবী সুদ্দীর উপরে কোনো সনদ দেন না, আর দুই তাফসীরের কোনোটিই মান উল্লেখ করে না। তাই বর্ণনায় থাকা জবাবটি এখানে উদ্ধৃত হলো না।"
          },
          {
            "en": "Next comes Ibn Jurayj, who begins with I was told and does not say by whom. His report is that Abu Quhafa abused the Prophet ﷺ, and that his son Abu Bakr struck him so hard that he fell on his face. Ma'arif says that the Prophet ﷺ, when he heard of it, advised Abu Bakr not to do it again. It too comes without a grading, and the words it gives to the Prophet ﷺ and Abu Bakr are left out. Both reports are told here only for what they are about, a son's anger at his own father for the Prophet's sake, and nothing is built on them.",
            "bn": "এরপর আসে ইবন জুরাইজের বর্ণনা, যা তিনি শুরু করেন 'আমাকে জানানো হয়েছে' বলে। কে জানিয়েছে, তা বলেন না। বর্ণনাটি এই যে আবু কুহাফা নবী ﷺ-কে গালি দেন, আর তাঁর ছেলে আবু বকর (রাঃ) তাঁকে এমন জোরে আঘাত করেন যে তিনি মুখ থুবড়ে পড়ে যান। মাআরিফুল কুরআন জানায়, নবী ﷺ ঘটনাটি শুনে আবু বকর (রাঃ)-কে আবার এমন না করার উপদেশ দেন। এ বর্ণনারও কোনো মান উল্লেখ নেই, তাই এতে নবী ﷺ ও আবু বকর (রাঃ)-এর মুখে যে কথাগুলো আছে, সেগুলো বাদ রাখা হলো। দুটি বর্ণনাই এখানে আনা হলো শুধু তাদের বিষয়ের জন্য: নবী ﷺ-এর জন্য নিজের বাবার উপর ছেলের রাগ। এগুলোর উপর কিছু দাঁড় করানো হলো না।"
          },
          {
            "en": "This needs saying plainly. The verse describes believers in the Prophet's lifetime, and the commentators attach it to what they report some of them did on a battlefield or in his presence. It licenses nothing against any living person or community: no harm to a parent, no shunning of a relative, and no naming of any present-day group as those who oppose Allah and His Messenger. None of the tafsirs consulted here on this verse gives a ruling on how to treat relatives of another faith, and this article gives none either.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নবী ﷺ-এর জীবদ্দশার মুমিনদের বর্ণনা দেয়। তাফসীরকারেরা একে জোড়েন যুদ্ধের ময়দানে বা তাঁর সামনে কয়েকজন সাহাবীর কাজের বর্ণনার সঙ্গে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। বাবা-মায়ের ক্ষতি করার অনুমতি দেয় না, কোনো আত্মীয়কে বয়কট করার অনুমতি দেয় না, আজকের কোনো দলকে আল্লাহ ও তাঁর রাসূলের বিরোধী বলে চিহ্নিত করার অনুমতিও দেয় না। ভিন্ন ধর্মের আত্মীয়দের সঙ্গে আচরণ নিয়ে সংগৃহীত কোনো তাফসীর এ আয়াতের অধীনে বিধান দেয়নি, এ প্রবন্ধও কোনো বিধান দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "How Far They Carried It",
          "bn": "আলেমরা কত দূর টেনেছেন"
        },
        "p": [
          {
            "en": "Some early scholars read the verse beyond the battlefield. Ibn Kathir has Sufyan, and al-Qurtubi al-Thawri, saying that people held it came down about whoever keeps company with the ruler. Al-Qurtubi also tells of 'Abd al-'Aziz ibn Abi Dawud, who met al-Mansur in the circuit of the Ka'ba, fled once he recognised him, and recited this verse. Ibn Kathir sets 9:24 beside it, where the list of kin grows longer: fathers, sons, brothers, wives and clan, then wealth, trade and homes, and the question is whether any of these is dearer than Allah, His Messenger and striving in His cause.",
            "bn": "প্রথম যুগের কোনো কোনো আলেম আয়াতটিকে যুদ্ধের ময়দানের বাইরেও পড়েছেন। ইবন কাসীরে সুফইয়ান আর কুরতুবীতে সাওরী বলেন, লোকেরা মনে করত আয়াতটি নাজিল হয়েছে শাসকের সঙ্গে ওঠাবসা করা মানুষদের নিয়ে। কুরতুবী আরও বলেন, আব্দুল আযীয ইবন আবী দাউদ তাওয়াফের সময় মানসূরের দেখা পান। চিনতে পেরেই তিনি সরে পড়েন আর এ আয়াত তিলাওয়াত করেন। ইবন কাসীর এর পাশে রাখেন ৯:২৪ আয়াত, যেখানে আপনজনের তালিকা আরও লম্বা: পিতা, সন্তান, ভাই, স্ত্রী ও গোত্র, তারপর সম্পদ, ব্যবসা আর ঘরবাড়ি। প্রশ্ন হলো, এগুলোর কোনোটি কি আল্লাহ, তাঁর রাসূল আর তাঁর পথে জিহাদের চেয়ে বেশি প্রিয়?"
          },
          {
            "en": "Ma'arif al-Qur'an marks where the line sits. Many jurists, it says, apply the rule to Muslims who transgress the Shari'ah or turn from it in practice: no muwalah, intimate friendship, with them. But muwasah, sympathy, mu'amalat, dealings, and mudarah, cordiality, are a different matter, to the degree of necessity. The reason it gives is about the heart: such closeness is possible only where the seeds of the same transgression lie hidden in the befriender. Al-Qurtubi and Ma'arif also bring a prayer reported from the Prophet ﷺ, which Ibn Kathir has from al-Hasan, who names no Companion. None of them gives it a grading, so it is only mentioned here.",
            "bn": "সীমারেখাটা কোথায়, মাআরিফুল কুরআন তা দেখিয়ে দেয়। তার ভাষ্যে, অনেক ফকীহ এ বিধান সেই মুসলমানদের বেলায়ও খাটান, যারা শরীয়ত লঙ্ঘন করে বা বাস্তব জীবনে তা থেকে মুখ ফিরিয়ে নেয়: তাদের সঙ্গে মুওয়ালাত, অর্থাৎ অন্তরঙ্গ বন্ধুত্ব নয়। তবে মুওয়াসাত বা সহমর্মিতা, মুআমালাত বা লেনদেন, আর মুদারাত বা ভদ্র ব্যবহার আলাদা ব্যাপার, প্রয়োজনের মাত্রা পর্যন্ত। কারণ হিসেবে সেখানে অন্তরের কথা বলা হয়: যে বন্ধুত্ব করছে, তার নিজের ভেতরেও একই পাপাচারের বীজ লুকিয়ে থাকলে তবেই এমন অন্তরঙ্গতা সম্ভব। কুরতুবী ও মাআরিফুল কুরআন নবী ﷺ-এর নামে বর্ণিত একটি দোয়াও আনেন। ইবন কাসীর সেটি আনেন হাসান থেকে, আর হাসান কোনো সাহাবীর নাম নেন না। কেউ এর কোনো মান উল্লেখ করেননি, তাই এখানে শুধু উল্লেখটুকুই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Faith Inscribed, Strength Given",
          "bn": "অন্তরে গাঁথা ঈমান, পাশে শক্তি"
        },
        "p": [
          {
            "en": "Kataba fi qulubihim al-iman. At-Tabari takes it as He decreed faith for their hearts, with fi standing for li. As-Sa'di: He traced it, fixed it and planted it, so that it does not shake. Ibn Kathir: He wrote happiness for them and made faith beautiful to their inner sight. Al-Qurtubi lists created, fixed, from al-Rabi' ibn Anas, made, and gathered, from katiba, a massed troop, so that they are not people who believe in part and reject part. He prefers the common reading kataba to the passive kutiba of Abu al-'Aliya and Zirr ibn Hubaysh, since wa ayyadahum follows.",
            "bn": "কাতাবা ফী কুলূবিহিমুল ঈমান। তাবারী এর অর্থ নেন, তিনি তাদের অন্তরের জন্য ঈমানের ফয়সালা করে দিয়েছেন। এখানে 'ফী' বসেছে 'লি'-র অর্থে। সা'দী বলেন, তিনি ঈমানকে এঁকে দিয়েছেন, মজবুত করেছেন, রোপণ করেছেন, তাই তা টলে না। ইবন কাসীর বলেন, তিনি তাদের জন্য সৌভাগ্য লিখে দিয়েছেন এবং তাদের অন্তর্দৃষ্টিতে ঈমানকে সুন্দর করে তুলেছেন। কুরতুবী কয়েকটি অর্থ সাজান: সৃষ্টি করেছেন; মজবুত করেছেন, রবী' ইবন আনাস থেকে; বানিয়ে দিয়েছেন; আর জড়ো করেছেন, কাতীবা বা সংঘবদ্ধ বাহিনী শব্দ থেকে। অর্থাৎ তারা কিছু মানে আর কিছু অস্বীকার করে, এমন লোক নয়। আবুল আলিয়া ও যির ইবন হুবাইশ পড়েছেন কর্মবাচ্যে, কুতিবা। কুরতুবী সাধারণ পাঠ কাতাবা-কেই ভালো বলেন, কারণ পরেই আছে ওয়া আইয়াদাহুম।"
          },
          {
            "en": "Wa ayyadahum bi-ruhin minhu: and He supported them with a ruh from Him. The commentators do not settle on one meaning. At-Tabari: proof, light and guidance from Him. The Muyassar: His help and backing against their enemy in this world. As-Sa'di: His revelation, aid and supply. Ibn Kathir has Ibn 'Abbas: He strengthened them. Al-Baghawi gathers more: help, al-Hasan saying it is called ruh because their cause lives by it; faith, from al-Suddi; the Qur'an and its proof, from al-Rabi', citing 42:52; mercy; and Jibril (AS). Al-Qurtubi lists much the same. Ma'arif al-Qur'an gives a light entering the heart, or the Qur'an and its arguments.",
            "bn": "ওয়া আইয়াদাহুম বিরূহিম মিনহু: আর তিনি নিজের পক্ষ থেকে এক রূহ দিয়ে তাদের শক্তি জুগিয়েছেন। তাফসীরকারেরা একটি অর্থে স্থির হন না। তাবারীর মতে, তাঁর পক্ষ থেকে দলিল, নূর ও হিদায়াত। মুয়াসসারের মতে, দুনিয়ায় শত্রুর বিরুদ্ধে তাঁর সাহায্য ও সমর্থন। সা'দীর মতে, তাঁর ওহি, সহায়তা ও জোগান। ইবন কাসীর আনেন ইবন আব্বাস (রাঃ)-এর কথা: তিনি তাদের শক্তিশালী করেছেন। বাগাভী আরও অর্থ জড়ো করেন। এক অর্থ সাহায্য, আর হাসান বলেন, একে রূহ বলা হয়েছে কারণ এতেই তাদের কাজ প্রাণ পায়। আরেক অর্থ ঈমান, সুদ্দী থেকে। আরেক অর্থ কুরআন ও তার দলিল, রবী' থেকে, ৪২:৫২ আয়াতের উদ্ধৃতিসহ। আরও আছে রহমত, আর জিবরীল (আঃ)। কুরতুবীর তালিকাও প্রায় একই। মাআরিফুল কুরআন বলে, অন্তরে প্রবেশ করা এক নূর, অথবা কুরআন ও তার যুক্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "Pleasure That Runs Both Ways",
          "bn": "দুই দিক থেকে সন্তুষ্টি"
        },
        "p": [
          {
            "en": "Radiya Allahu 'anhum wa radu 'anhu. At-Tabari: Allah is pleased with them for their obedience to Him in this world, and they are pleased with Him in the next for His bringing them into the Garden. Al-Qurtubi: He accepted their deeds, and they rejoiced in what He gave them. As-Sa'di: His pleasure settles on them and He is never displeased with them again. Ibn Kathir calls the phrase a beautiful secret: because they grew angry with their kin and clans for Allah's sake, Allah gave them His pleasure in exchange, and made them pleased with Him.",
            "bn": "রাদিয়াল্লাহু আনহুম ওয়া রাদূ আনহু। তাবারী বলেন, দুনিয়ায় তারা আল্লাহর আনুগত্য করেছে বলে তিনি তাদের উপর সন্তুষ্ট। আর আখিরাতে তিনি তাদের জান্নাতে নিয়ে যাবেন বলে তারাও তাঁর উপর সন্তুষ্ট। কুরতুবীর মতে, তিনি তাদের আমল কবুল করেছেন, আর তিনি যা দিয়েছেন তাতে তারা খুশি হয়েছে। সা'দী বলেন, তাঁর সন্তুষ্টি তাদের উপর নেমে আসে, এরপর তিনি আর কখনো তাদের উপর অসন্তুষ্ট হন না। ইবন কাসীর বলেন, এ বাক্যে এক চমৎকার রহস্য আছে। আল্লাহর জন্য তারা নিজেদের আত্মীয় ও গোষ্ঠীর উপর রাগ করেছিল। বিনিময়ে আল্লাহ তাদের দিলেন নিজের সন্তুষ্টি, আর তাদেরও নিজের উপর সন্তুষ্ট করে দিলেন।"
          },
          {
            "en": "Ula'ika hizbu Allah. At-Tabari glosses it as Allah's troops and His allies, and al-muflihun as those who endure and succeed in reaching what they sought. Ibn Kathir: His servants and the people of His honour, set against the party of Satan in 58:19. The Muyassar: His allies. Al-Qurtubi closes with a report Sa'id ibn Abi Sa'id al-Jurjani gives from some of his teachers, in which Dawud (AS) is told who Allah's party are: lowered eyes, pure hearts, clean hands. The title is given by qualities. It is the name of no present-day party or movement, and it licenses nothing for or against any.",
            "bn": "উলাইকা হিযবুল্লাহ। তাবারী এর অর্থ করেন আল্লাহর বাহিনী ও তাঁর বন্ধু। আর আল-মুফলিহূন মানে যারা অবিচল থাকে এবং যা চেয়েছিল তা পেয়ে সফল হয়। ইবন কাসীর বলেন, এরা তাঁর বান্দা, তাঁর সম্মানের মানুষ। এদের বিপরীতে আছে ৫৮:১৯ আয়াতের শয়তানের দল। মুয়াসসারে আছে: তাঁর বন্ধুরা। কুরতুবী শেষ করেন সাঈদ ইবন আবী সাঈদ আল-জুরজানীর একটি বর্ণনা দিয়ে, যা তিনি তাঁর কয়েকজন শিক্ষক থেকে বর্ণনা করেছেন। তাতে দাউদ (আঃ)-কে জানানো হয় আল্লাহর দল কারা: যাদের চোখ নত, অন্তর পবিত্র, হাত পরিষ্কার। এ উপাধি মেলে গুণ দিয়ে। এটা আজকের কোনো দল বা আন্দোলনের নাম নয়। কারও পক্ষে বা বিপক্ষে কিছু করার ছাড়পত্রও এতে নেই।"
          }
        ]
      }
    ]
  }
});
