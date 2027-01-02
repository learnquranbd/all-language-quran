/**
 * Tadabbur long-form articles — surah 55.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "55:1": {
    "sections": [
      {
        "h": {
          "en": "One Word, a Whole Verse",
          "bn": "এক শব্দে পূর্ণ আয়াত"
        },
        "p": [
          {
            "en": "Surah ar-Rahman begins with a verse of a single word: ar-Rahman, the Most Merciful. That verse says nothing about Him except His name. The next verse, 55:2, continues: 'allama l-Qur'an, He taught the Qur'an. Then 55:3 and 55:4 add that He created man and taught him al-bayan. Those three verses have their own place in this module and are only pointed to here. This article stays with the opening word, and with what the commentators say it is doing at the head of the surah.",
            "bn": "সূরা আর-রাহমানের প্রথম আয়াত মাত্র একটি শব্দ: আর-রাহমান, পরম দয়ালু। তাঁর নাম ছাড়া এ আয়াত আর কিছুই বলে না। পরের আয়াত, ৫৫:২, কথাটা এগিয়ে নেয়: আল্লামাল কুরআন, তিনি কুরআন শিখিয়েছেন। তারপর ৫৫:৩ ও ৫৫:৪ জানায়, তিনি মানুষ সৃষ্টি করেছেন আর তাকে আল-বায়ান শিখিয়েছেন। এই তিনটি আয়াতের আলোচনা এ মডিউলে আলাদা জায়গায় আছে, এখানে শুধু সেদিকে ইশারা করা হলো। এ লেখা থাকবে প্রথম শব্দটির কাছে। সূরার মাথায় বসে শব্দটি কী কাজ করছে, তাফসীরকারেরা সে বিষয়ে কী বলেন, সেটাই এখানে দেখার বিষয়।"
          },
          {
            "en": "As-Sa'di describes the design of the whole surah in a single sentence. Allah opened this noble surah with His name ar-Rahman, which points to the breadth of His mercy. Then He mentioned what shows that mercy and its effect: the favours He has brought to His servants in their religion, in their worldly life and in the Hereafter. After every kind of favour, as-Sa'di adds, the surah alerts the two weighty races, jinn and mankind, to give Him thanks, asking: which of the favours of your Lord will you two deny?",
            "bn": "সা'দী গোটা সূরার নকশা এক বাক্যে বলে দেন। আল্লাহ এই মহান সূরা শুরু করেছেন তাঁর আর-রাহমান নাম দিয়ে। এ নাম জানিয়ে দেয়, তাঁর রহমত কত প্রশস্ত। এরপর তিনি সেসব কথা বলেছেন, যাতে সেই রহমত আর তার ফল চোখে পড়ে: দ্বীন, দুনিয়া আর আখিরাতে বান্দাদের তিনি যত নিয়ামত দিয়েছেন। সা'দী আরও বলেন, প্রতিটি ধরনের নিয়ামতের পর সূরাটি জিন ও মানুষ, এই দুই ভারী জাতিকে শুকরিয়ার কথা মনে করিয়ে দেয় আর প্রশ্ন করে: তোমরা দুজন তোমাদের রবের কোন কোন নিয়ামত অস্বীকার করবে?"
          }
        ]
      },
      {
        "h": {
          "en": "Breadth of Mercy, Width of Bounty",
          "bn": "রহমতের প্রশস্ততা, দানের বিস্তার"
        },
        "p": [
          {
            "en": "The words as-Sa'di chooses for the name are worth reading slowly. Ar-Rahman, he writes, is the name that points to the breadth of His mercy, the generality of His ihsan, the abundance of His goodness and the width of His bounty. He sets the four phrases side by side: mercy that is broad, kindness that reaches all, goodness given in large measure, favour without narrow limits. Ma'arif al-Qur'an renders the name as the All-Merciful. On the word itself the commentaries consulted here say no more than this, and this article adds nothing to them.",
            "bn": "নামটির জন্য সা'দী যে শব্দগুলো বেছে নিয়েছেন, সেগুলো ধীরে পড়ার মতো। তিনি লেখেন, আর-রাহমান নামটি জানিয়ে দেয় তাঁর রহমত কত প্রশস্ত, তাঁর ইহসান কত ব্যাপক, তাঁর কল্যাণ কত অঢেল আর তাঁর অনুগ্রহ কত বিস্তৃত। চারটি কথা তিনি পাশাপাশি রাখেন: প্রশস্ত রহমত, সবার কাছে পৌঁছে যাওয়া দয়া, অঢেল পরিমাণে দেওয়া কল্যাণ, আর এমন অনুগ্রহ যার কোনো সংকীর্ণ সীমা নেই। মাআরিফুল কুরআন নামটির অনুবাদ করে সর্বদয়াময়। শব্দটি নিয়ে আনা তাফসীরগুলো এর বেশি কিছু বলে না, আর এ লেখাও নিজের থেকে কিছু যোগ করছে না।"
          },
          {
            "en": "At-Tabari explains the name by what it does in the passage, and his paraphrase speaks to the reader directly: ar-Rahman, O people, out of His mercy towards you, taught you the Qur'an. By that He favoured you, since through it He showed you what pleases your Lord and made known to you what angers Him, so that you would obey Him, earn His abundant reward and be saved from His painful punishment. Ibn Kathir opens his comment on the same note: here Allah tells of His favour and His mercy towards His creation.",
            "bn": "তাবারী নামটি বোঝান এ অংশে নামটি কী কাজ করছে তা দেখিয়ে। তাঁর ব্যাখ্যা সরাসরি পাঠকের সঙ্গে কথা বলে: হে মানুষ, আর-রাহমান তোমাদের প্রতি রহমত করে তোমাদের কুরআন শিখিয়েছেন। এভাবে তিনি তোমাদের উপর অনুগ্রহ করেছেন। কারণ কুরআন দিয়েই তিনি দেখিয়ে দিয়েছেন কিসে তোমাদের রব সন্তুষ্ট হন, আর জানিয়ে দিয়েছেন কিসে তিনি অসন্তুষ্ট হন, যাতে তোমরা তাঁর আনুগত্য করো, তাঁর বিপুল সওয়াব লাভ করো আর তাঁর যন্ত্রণাদায়ক শাস্তি থেকে বাঁচো। ইবন কাসীরও তাঁর আলোচনা শুরু করেন একই সুরে: এখানে আল্লাহ তাঁর সৃষ্টির প্রতি নিজের অনুগ্রহ আর রহমতের খবর দিচ্ছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Completed by the Next Verse",
          "bn": "পরের আয়াতে বাক্যটি পূর্ণ"
        },
        "p": [
          {
            "en": "Several commentators read the first verse straight into the second. At-Tabari's paraphrase, quoted above, makes ar-Rahman the one who taught. Al-Muyassar, which comments on 55:1 and 55:2 together, puts it in one line: ar-Rahman taught man the Qur'an, by making its recitation, its memorising and the understanding of its meanings easy. On this reading the name does not stand alone. It is the first word of a sentence that the next verse completes, and the mercy is named before the act that comes from it.",
            "bn": "কয়েকজন তাফসীরকার প্রথম আয়াতকে সরাসরি দ্বিতীয় আয়াতের সঙ্গে মিলিয়ে পড়েন। ওপরে তাবারীর যে ব্যাখ্যা এসেছে, তাতে আর-রাহমানই সেই সত্তা, যিনি শিখিয়েছেন। মুয়াসসার ৫৫:১ ও ৫৫:২ একসঙ্গে ব্যাখ্যা করে, আর কথাটা বলে এক লাইনে: আর-রাহমান মানুষকে কুরআন শিখিয়েছেন। কীভাবে? এর তিলাওয়াত, মুখস্থ করা আর অর্থ বোঝা সহজ করে দিয়ে। এভাবে পড়লে নামটি একা দাঁড়িয়ে থাকে না। এ যেন একটি বাক্যের প্রথম শব্দ, যা পরের আয়াতে গিয়ে পূর্ণ হয়। রহমতের নাম আগে আসে, তারপর আসে সেই কাজ, যা ওই রহমত থেকে জন্ম নেয়।"
          },
          {
            "en": "Ibn Kathir reads the passage the same way and quotes 55:1 to 55:4 as one unit. Allah, he says, sent down the Qur'an to His servants and made its memorising and understanding easy for those to whom He showed mercy. Ma'arif al-Qur'an makes a related point from the other end: of all the favours the surah goes on to list, the greatest is the knowledge of the Qur'an, because it is a comprehensive Book guiding people in the affairs of this world and the next. What that teaching covers belongs to the article on 55:2.",
            "bn": "ইবন কাসীরও অংশটি এভাবেই পড়েন, আর ৫৫:১ থেকে ৫৫:৪ একসঙ্গে উদ্ধৃত করেন। তিনি বলেন, আল্লাহ তাঁর বান্দাদের প্রতি কুরআন নাজিল করেছেন, আর যাদের প্রতি দয়া করেছেন তাদের জন্য তা মুখস্থ করা ও বোঝা সহজ করে দিয়েছেন। মাআরিফুল কুরআন একই কথার কাছে পৌঁছায় অন্য দিক থেকে। সূরাটি সামনে যত নিয়ামতের তালিকা দেয়, তার মধ্যে সবচেয়ে বড় হলো কুরআনের জ্ঞান। কারণ এ এমন এক পূর্ণাঙ্গ কিতাব, যা দুনিয়া ও আখিরাত দুই জগতের বিষয়ে মানুষকে পথ দেখায়। শেখানোর মধ্যে কী কী পড়ে, সে আলোচনা ৫৫:২ আয়াতের লেখার বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Reported as a Reply",
          "bn": "জবাব হিসেবে বর্ণিত"
        },
        "p": [
          {
            "en": "Al-Baghawi's note on the verse is short, and it records two reports, each introduced with qila, it is said. In the first, it was revealed when they said: and what is ar-Rahman? Those words are found in 25:60, where people told to prostrate to ar-Rahman answer with that very question. In the second, it is a reply to the people of Makkah when they said: it is only a human being who teaches him, words the Qur'an itself quotes in 16:103. Al-Baghawi gives both and does not choose between them.",
            "bn": "আয়াতটি নিয়ে বাগাভীর আলোচনা ছোট। তাতে তিনি দুটি বর্ণনা আনেন, দুটোরই শুরুতে আছে কীলা, অর্থাৎ বলা হয়। প্রথম বর্ণনা মতে, আয়াতটি নাজিল হয় যখন তারা বলেছিল: আর-রাহমান আবার কী? কথাটা আছে ২৫:৬০ আয়াতে। সেখানে লোকদের আর-রাহমানকে সিজদা করতে বলা হলে তারা ঠিক এই প্রশ্ন দিয়েই জবাব দেয়। দ্বিতীয় বর্ণনা মতে, আয়াতটি মক্কাবাসীর একটি কথার জবাব। তারা বলেছিল: তাকে তো একজন মানুষই শেখায়। কুরআন নিজেই কথাটা উদ্ধৃত করেছে ১৬:১০৩ আয়াতে। বাগাভী দুটোই উল্লেখ করেন, কোনোটিকে বেছে নেন না।"
          },
          {
            "en": "Set beside at-Tabari and al-Muyassar, these reports give the opening word a second shape. Read with those two, ar-Rahman begins a sentence that 55:2 completes. Read with al-Baghawi's reports, the name also stands as an answer: to a question about who ar-Rahman is, or to a claim about who was teaching the Prophet ﷺ. The sources place the two framings side by side without a verdict, and al-Baghawi marks both of his reports with it is said. This article leaves the matter where they leave it and chooses neither.",
            "bn": "তাবারী আর মুয়াসসারের পাশে রাখলে এই বর্ণনাগুলো প্রথম শব্দটিকে আরেকটি চেহারা দেয়। ওই দুজনের সঙ্গে পড়লে আর-রাহমান একটি বাক্যের শুরু, যা ৫৫:২ আয়াতে গিয়ে পূর্ণ হয়। বাগাভীর বর্ণনার সঙ্গে পড়লে নামটি একটি জবাবও বটে: হয় আর-রাহমান কে, সেই প্রশ্নের জবাব; নয়তো নবী ﷺ-কে কে শেখাচ্ছে, সে বিষয়ে তোলা দাবির জবাব। উৎসগুলো দুটি ব্যাখ্যা পাশাপাশি রাখে, কোনো রায় দেয় না। বাগাভী নিজেও দুটো বর্ণনার সঙ্গেই 'বলা হয়' কথাটি জুড়ে দিয়েছেন। তাঁরা বিষয়টা যেখানে রেখেছেন, এ লেখাও সেখানেই রাখছে, কোনোটিকে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name Opened for Them",
          "bn": "তাদের সামনে খুলে দেওয়া নাম"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an gives two reasons for opening the surah with this name, and marks the first with the word presumably. The disbelievers of Makkah, it says, were unaware of this name of Allah and used to ask what ar-Rahman is, as 25:60 records, so the name was chosen here to make it known to them. The second reason is that teaching the Qur'an, the act named in the next verse, was a pure gift flowing from His beneficence. It was not binding on Allah, nor something for which He could be held to account, nor done out of any need of His.",
            "bn": "এ নাম দিয়ে সূরা শুরু করার দুটি কারণ বলে মাআরিফুল কুরআন, আর প্রথমটির সঙ্গে জুড়ে দেয় সম্ভবত শব্দটি। সেখানে বলা হয়েছে, মক্কার কাফিররা আল্লাহর এই নাম জানত না। তারা জিজ্ঞেস করত, আর-রাহমান আবার কী, যেমনটা ২৫:৬০ আয়াতে আছে। তাই নামটি তাদের জানানোর জন্য এখানে বেছে নেওয়া হয়েছে। দ্বিতীয় কারণ হলো, পরের আয়াতে যে কাজের কথা আছে, সেই কুরআন শেখানো ছিল তাঁর দয়া থেকে আসা খাঁটি দান। এটা আল্লাহর উপর বাধ্যতামূলক কিছু ছিল না, এর জন্য তাঁকে জবাবদিহিও করতে হয় না, আর তাঁর কোনো প্রয়োজন থেকেও তা করা হয়নি।"
          },
          {
            "en": "Those who asked what ar-Rahman is, and those who said a human being was teaching the Prophet ﷺ, appear here only as the commentators report them. The verse answers what was said in Makkah at that time. It licenses nothing against any living person or community, and it hands no reader a label for anyone who questions the name or does not yet know it. The response the passage invites, on Ma'arif al-Qur'an's account, is to come to know the name, since it was placed here so that they would know it.",
            "bn": "যারা জিজ্ঞেস করেছিল আর-রাহমান কী, আর যারা বলেছিল একজন মানুষ নবী ﷺ-কে শেখাচ্ছে, তারা এখানে আসে শুধু তাফসীরকারদের বর্ণনা অনুযায়ী। আয়াতটি সেই সময়ে মক্কায় বলা কথার জবাব দেয়। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। যে নামটি নিয়ে প্রশ্ন তোলে বা এখনো নামটি জানে না, তার গায়ে লাগানোর মতো কোনো তকমাও এ আয়াত কোনো পাঠকের হাতে তুলে দেয় না। মাআরিফুল কুরআনের বর্ণনা অনুযায়ী, এ অংশ যে সাড়া চায় তা হলো নামটিকে চেনা। কারণ নামটি এখানে রাখাই হয়েছিল, যাতে তারা চিনতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Openings, One Name",
          "bn": "তিন সূচনা মিলে এক নাম"
        },
        "p": [
          {
            "en": "Al-Qurtubi records an unusual view from Sa'id ibn Jubayr and 'Amir ash-Sha'bi. Ar-Rahman, they said, is made up of the openings of three surahs which, when brought together, form one of the names of Allah: Alif-Lam-Ra, Ha-Mim and Nun, whose letters joined give ar-Rahman. Al-Qurtubi reports it as their saying and moves on to the next verse without weighing it. The article records it the same way, as the view of those two named early scholars, and adds nothing of its own about what the separate letters at the head of those surahs mean.",
            "bn": "কুরতুবী সাঈদ ইবন জুবাইর আর আমির আশ-শা'বীর একটি ব্যতিক্রমী মত উল্লেখ করেন। তাঁদের মতে, আর-রাহমান তিনটি সূরার সূচনা দিয়ে গঠিত। সেগুলো একত্র করলে আল্লাহর নামগুলোর একটি দাঁড়ায়: আলিফ-লাম-রা, হা-মীম আর নূন, যাদের অক্ষর মিলিয়ে হয় আর-রাহমান। কুরতুবী একে তাঁদের কথা হিসেবেই উদ্ধৃত করেন, যাচাই না করে পরের আয়াতে চলে যান। এ লেখাও একে সেভাবেই রাখছে, প্রথম যুগের ওই দুই আলিমের মত হিসেবে। ওই সূরাগুলোর শুরুতে থাকা বিচ্ছিন্ন অক্ষরগুলোর অর্থ কী, সে বিষয়ে এ লেখা নিজের থেকে কিছু যোগ করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Revealed in Makkah or Madinah",
          "bn": "মক্কায় না মদিনায় নাজিল"
        },
        "p": [
          {
            "en": "Al-Qurtubi also records a disagreement over where the surah was revealed. In the view of al-Hasan, 'Urwa ibn az-Zubayr, 'Ikrima, 'Ata and Jabir, it is Makkan in its entirety. Ibn 'Abbas held it Makkan except for one verse, the one that begins: all who are in the heavens and the earth ask of Him, which is 55:29. Ibn Mas'ud and Muqatil held it Madinan in its entirety. Al-Qurtubi judges the first view the sounder, and Ma'arif al-Qur'an, summarising him, notes that he concluded the surah is Makkan and preferred that view.",
            "bn": "সূরাটি কোথায় নাজিল হয়েছিল, তা নিয়েও কুরতুবী একটি মতভেদ উল্লেখ করেন। হাসান, উরওয়া ইবন যুবাইর, ইকরিমা, আতা আর জাবিরের মতে পুরো সূরাটিই মক্কি। ইবন আব্বাসের মতে একটি আয়াত ছাড়া বাকি সব মক্কি। সেই আয়াতটি শুরু হয় এভাবে: আসমান ও জমিনে যারা আছে, সবাই তাঁর কাছেই চায়, অর্থাৎ ৫৫:২৯। ইবন মাসঊদ আর মুকাতিলের মতে পুরো সূরাটিই মাদানি। কুরতুবী প্রথম মতকে বেশি সঠিক বলে রায় দেন। মাআরিফুল কুরআন তাঁর আলোচনার সারকথা টেনে জানায়, তিনি সূরাটিকে মক্কি বলে সিদ্ধান্তে পৌঁছেছেন আর এ মতকেই অগ্রাধিকার দিয়েছেন।"
          },
          {
            "en": "For his judgement al-Qurtubi gives a report he relates from 'Urwa ibn az-Zubayr, without a chain or a grading in the text consulted. The first man after the Prophet ﷺ to recite the Qur'an aloud in Makkah was Ibn Mas'ud. The Companions said Quraysh had never heard it recited openly, and asked who would make them hear it. Ibn Mas'ud said he would. They feared for him and wanted a man with a clan to protect him, but he refused. He stood at the Maqam and recited, after the basmala: ar-Rahman, 'allama l-Qur'an, raising his voice.",
            "bn": "নিজের রায়ের পক্ষে কুরতুবী উরওয়া ইবন যুবাইর থেকে একটি বর্ণনা আনেন। যে লেখাটি আনা হয়েছে, তাতে এর কোনো সনদ বা মান উল্লেখ নেই। নবী ﷺ-এর পরে মক্কায় প্রথম যিনি উঁচু গলায় কুরআন পড়েছিলেন, তিনি ইবন মাসঊদ। সাহাবিরা বলেছিলেন, কুরাইশ কখনো প্রকাশ্যে কুরআন পড়া শোনেনি, কে তাদের শোনাবে? ইবন মাসঊদ বললেন, আমি। তাঁরা তাঁর জন্য ভয় পেলেন। তাঁরা চাইছিলেন এমন কাউকে, যার গোত্র তাকে রক্ষা করবে। কিন্তু তিনি রাজি হলেন না। মাকামের কাছে দাঁড়িয়ে বিসমিল্লাহর পর তিনি গলা উঁচু করে পড়লেন: আর-রাহমান, আল্লামাল কুরআন।"
          },
          {
            "en": "He went on reciting while Quraysh sat in their gatherings. They listened, asked what Ibn Umm 'Abd was saying, and were told it was what Muhammad claims was revealed to him. Then they struck him until they left marks on his face. Those men appear here because the report describes them, and only as it describes them. The account tells what happened to one Companion at one moment in Makkah. It licenses nothing against any living person or community, and the disagreement over where the surah was revealed stays as al-Qurtubi records it.",
            "bn": "কুরাইশরা তখন নিজেদের মজলিসে বসে, আর তিনি পড়েই চললেন। তারা কান পেতে শুনল, জিজ্ঞেস করল ইবন উম্মি আবদ কী বলছে। জবাব এল, মুহাম্মাদ দাবি করে তাঁর উপর যা নাজিল হয়েছে, সেটাই সে পড়ছে। তারপর তারা তাঁকে এমন মারল যে তাঁর মুখে দাগ বসে গেল। ওই লোকেরা এখানে আসে শুধু এ কারণে যে বর্ণনায় তাদের কথা আছে, আর ঠিক ততটুকুই, যতটুকু বর্ণনা বলে। ঘটনাটি মক্কার এক মুহূর্তে একজন সাহাবির সঙ্গে যা ঘটেছিল তার বিবরণ। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। আর সূরাটি কোথায় নাজিল হয়েছে, সে মতভেদ কুরতুবী যেভাবে লিখেছেন সেভাবেই থাকছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Recited From Its First Word",
          "bn": "প্রথম শব্দ থেকে শেষ পর্যন্ত"
        },
        "p": [
          {
            "en": "Al-Qurtubi adds a hadith to the same argument, and Ibn Kathir and Ma'arif al-Qur'an cite it too. At-Tirmidhi records (3291) from Jabir (RA): The Messenger of Allah ﷺ came out to his Companions, and recited Surat ar-Rahman from its beginning to its end for them, and they were silent. So he said: I recited it to the jinn on the Night of the Jinn, and they had a better response to it than you did. Each time I came to Allah's saying, which of your Lord's favours do you deny, they said: We do not deny any of Your favours, our Lord, and Yours is praise.",
            "bn": "একই যুক্তির পক্ষে কুরতুবী একটি হাদিস আনেন, ইবন কাসীর আর মাআরিফুল কুরআনও হাদিসটি উল্লেখ করেছে। তিরমিযী (৩২৯১) জাবির (রাঃ) থেকে বর্ণনা করেন: রাসূলুল্লাহ ﷺ তাঁর সাহাবিদের কাছে বেরিয়ে এলেন এবং শুরু থেকে শেষ পর্যন্ত সূরা আর-রাহমান তাঁদের পড়ে শোনালেন। তাঁরা চুপ করে রইলেন। তখন তিনি বললেন: জিনদের রাতে আমি এটি জিনদের পড়ে শুনিয়েছিলাম, তারা তোমাদের চেয়ে সুন্দর সাড়া দিয়েছিল। যখনই আমি আল্লাহর এই বাণীতে পৌঁছাতাম, তোমাদের রবের কোন কোন নিয়ামত তোমরা অস্বীকার করবে, তারা বলত: হে আমাদের রব, আপনার কোনো নিয়ামতই আমরা অস্বীকার করি না, সব প্রশংসা আপনারই।"
          },
          {
            "en": "At-Tirmidhi calls the hadith gharib and says he knows it only through a single chain, from Zuhayr ibn Muhammad. He adds Ahmad ibn Hanbal's remark that the Zuhayr known in Syria seems not to be the one narrated from in Iraq, because of the munkar reports told from him, and al-Bukhari's that the people of Syria narrate munkar reports from Zuhayr. That is the collector's own grading, and it is not raised here. Al-Qurtubi uses the hadith as further sign that the surah is Makkan, and Ma'arif al-Qur'an explains why: the Night of the Jinn took place in Makkah.",
            "bn": "তিরমিযী হাদিসটিকে গরীব বলেছেন। তিনি জানান, এটি তিনি কেবল একটি সূত্রেই জানেন, যুহাইর ইবন মুহাম্মাদ থেকে। সঙ্গে আহমাদ ইবন হাম্বলের মন্তব্য আনেন: শামে যে যুহাইরকে চেনা যায়, মনে হয় তিনি সেই যুহাইর নন, ইরাকে যাঁর থেকে বর্ণনা নেওয়া হয়; কারণ তাঁর নামে মুনকার বর্ণনা পাওয়া যায়। বুখারীর মন্তব্যও আনেন: শামের লোকেরা যুহাইর থেকে মুনকার বর্ণনা করে। এটাই সংকলকের নিজের দেওয়া মান, এখানে তা বাড়িয়ে বলা হচ্ছে না। কুরতুবী হাদিসটিকে সূরাটি মক্কী হওয়ার আরেকটি ইঙ্গিত হিসেবে নেন। মাআরিফুল কুরআন কারণটা বলে দেয়: জিনদের রাতের ঘটনা ঘটেছিল মক্কায়।"
          },
          {
            "en": "The refrain the jinn answered, first heard in 55:13, has its own article, and this one does not repeat it. Al-Qurtubi also relates, with it is narrated and no source named, a saying through 'Ali that everything has a bride and the bride of the Qur'an is Surat ar-Rahman. Ibn Kathir gives a second report of the jinn's answer from Ibn 'Umar, through at-Tabari's chain. Neither was confirmed in a graded collection for this article, so neither is relied on here, and the article rests its one hadith on at-Tirmidhi alone.",
            "bn": "জিনেরা যে বারবার ফিরে আসা প্রশ্নের জবাব দিয়েছিল, তা প্রথম আসে ৫৫:১৩ আয়াতে। সে আয়াত নিয়ে আলাদা লেখা আছে, তাই এখানে আর বলা হচ্ছে না। কুরতুবী রুউইয়া, অর্থাৎ বর্ণিত আছে, বলে কোনো উৎসের নাম না নিয়ে আলী থেকে একটি কথা আনেন: প্রত্যেক জিনিসের একটি কনে আছে, আর কুরআনের কনে সূরা আর-রাহমান। ইবন কাসীর তাবারীর সনদে ইবন উমার থেকে জিনদের জবাব নিয়ে দ্বিতীয় একটি বর্ণনা আনেন। এ লেখার জন্য মান যাচাই করা কোনো হাদিস-সংকলনে এ দুটোর কোনোটিই মেলানো যায়নি। তাই এখানে এগুলোর উপর ভর করা হচ্ছে না। এ লেখার একমাত্র হাদিস তিরমিযীর বর্ণনাটিই।"
          }
        ]
      },
      {
        "h": {
          "en": "Starting From the Name",
          "bn": "নাম দিয়েই শুরু"
        },
        "p": [
          {
            "en": "What does the opening ask of a reader? As-Sa'di's description gives an order: the name first, then the favours that show it, then, after each kind of favour, the call to thank Him. At-Tabari's paraphrase turns the same order towards the hearer: the Qur'an was taught to you out of His mercy, so that you would know what pleases Him and act on it. Read that way, the first gift this surah sets before its hearers is guidance itself, and it is placed directly under the name of the Most Merciful.",
            "bn": "শুরুর এই আয়াত পাঠকের কাছে কী চায়? সা'দীর বর্ণনায় একটা ক্রম আছে। আগে নাম, তারপর সেই নিয়ামতগুলো যা নামটিকে দেখিয়ে দেয়, তারপর প্রতিটি ধরনের নিয়ামতের পর শুকরিয়ার ডাক। তাবারীর ব্যাখ্যা একই ক্রমকে শ্রোতার দিকে ঘুরিয়ে দেয়: তাঁর রহমতের কারণেই তোমাদের কুরআন শেখানো হয়েছে, যাতে তোমরা জানো কিসে তিনি খুশি হন আর সে অনুযায়ী আমল করো। এভাবে পড়লে এ সূরা শ্রোতাদের সামনে প্রথম যে দান রাখে, তা হিদায়াত নিজেই। আর সেটা বসানো হয়েছে ঠিক পরম দয়ালুর নামের নিচে।"
          },
          {
            "en": "The same order can shape an ordinary day. Before a reading, a day's work or a meal, the name can come first, as it does here, and the counting of gifts can follow it. Ma'arif al-Qur'an remarks that those who heeded the Qur'an and gave it its due, like the Companions, were raised by Allah in rank. Whoever has been taught even a little of the Qur'an holds the gift named straight after ar-Rahman, and has a place to begin: thanking Him for it, and passing it on.",
            "bn": "একই ক্রম দিয়ে সাধারণ একটা দিনও সাজানো যায়। পড়া, দিনের কাজ বা খাবারের আগে নামটি আগে আসতে পারে, যেমন এখানে এসেছে, আর নিয়ামতের হিসাব আসতে পারে তার পরে। মাআরিফুল কুরআন বলে, যারা কুরআনের কথা মেনেছে আর তার হক আদায় করেছে, যেমন সাহাবিরা, আল্লাহ তাদের মর্যাদা উঁচু করেছেন। যাকে কুরআনের সামান্যটুকুও শেখানো হয়েছে, তার হাতে আছে আর-রাহমানের ঠিক পরে উল্লেখ করা দানটি। শুরু করার জায়গাও তার আছে: এর জন্য তাঁর শুকরিয়া আদায় করা, আর অন্যকে তা পৌঁছে দেওয়া।"
          }
        ]
      }
    ]
  },
  "55:3": {
    "sections": [
      {
        "h": {
          "en": "Two Words, No Joining Letter",
          "bn": "দুটি শব্দ, মাঝে সংযোজক নেই"
        },
        "p": [
          {
            "en": "Khalaqa al-insan: He created man. The verse is two Arabic words, a verb and its object, and it stands between two verses built the same way. 'Allama al-Qur'an, He taught the Qur'an, comes before it, and 'allamahu al-bayan, He taught him clear expression, comes after it (55:2 and 55:4). No 'and' joins the three. Each arrives as its own short sentence, and the one who does all three is named only once, at the head of the surah: ar-Rahman, the Most Merciful.",
            "bn": "খালাকাল ইনসান: তিনি মানুষ সৃষ্টি করেছেন। আরবিতে আয়াতটি মাত্র দুটি শব্দ, একটি ক্রিয়া আর তার কর্ম। এর দুই পাশে আরও দুটি আয়াত, গঠন একই রকম। আগে আছে আল্লামাল কুরআন, তিনি কুরআন শিখিয়েছেন। পরে আছে আল্লামাহুল বায়ান, তিনি তাকে স্পষ্ট করে প্রকাশ করতে শিখিয়েছেন (৫৫:২ ও ৫৫:৪)। তিনটির মাঝে কোনো 'ওয়া', অর্থাৎ 'এবং', নেই। প্রতিটি আসে আলাদা ছোট বাক্য হয়ে। আর তিনটি কাজ যিনি করেছেন, তাঁর নাম এসেছে একবারই, সূরার একেবারে শুরুতে: আর-রাহমান, পরম দয়ালু।"
          },
          {
            "en": "Ibn Kathir opens the passage by saying what it is about. Allah, he writes, is telling of His favour and His mercy towards His creation: that He sent the Qur'an down to His servants and made it easy to memorise and to understand for those on whom He has mercy. Then he quotes the four verses as a single run, from ar-Rahman to al-bayan, before commenting on any of them. Read that way, the creation of man is not a new subject. It is one item in a list of gifts, set between two gifts of teaching.",
            "bn": "অংশটি কী নিয়ে, ইবন কাসীর শুরুতেই তা বলে দেন। তাঁর ভাষায়, আল্লাহ এখানে নিজের সৃষ্টির প্রতি তাঁর অনুগ্রহ আর রহমতের খবর দিচ্ছেন। তিনি বান্দাদের কাছে কুরআন নাজিল করেছেন, আর যাদের প্রতি তাঁর রহমত, তাদের জন্য তা মুখস্থ করা ও বোঝা সহজ করে দিয়েছেন। এরপর তিনি চারটি আয়াত একটানা উদ্ধৃত করেন, আর-রাহমান থেকে আল-বায়ান পর্যন্ত, তারপর কোনোটির ব্যাখ্যায় যান। এভাবে পড়লে মানুষের সৃষ্টি কোনো নতুন প্রসঙ্গ নয়। এটি দানের এক তালিকার একটি অংশ, যার দুই পাশে শিক্ষার দুটি দান।"
          }
        ]
      },
      {
        "h": {
          "en": "Named Before He Was Made",
          "bn": "বানানোর আগেই যার নাম"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an stops at the order of the verses. In the natural order of things, it says, man's creation comes first and foremost, so much so that teaching him the Qur'an can only take place after he has been created. That creation is itself a great boon of Allah. Yet the bounty of Qur'anic knowledge is mentioned first and the creation of man later, and Ma'arif gives the reason: the fundamental object of man's creation is that he be given the knowledge of the Qur'an and follow its guidance.",
            "bn": "মাআরিফুল কুরআন আয়াতগুলোর ক্রম নিয়ে থামে। তার কথা, স্বাভাবিক নিয়মে মানুষের সৃষ্টিই সবার আগে। এতটাই আগে যে তাকে কুরআন শেখানো সম্ভবই হয় তাকে সৃষ্টি করার পরে। মানুষকে সৃষ্টি করা নিজেই আল্লাহর এক বড় নিয়ামত। তবু কুরআনের জ্ঞানের নিয়ামতটি আগে এসেছে, মানুষের সৃষ্টির কথা পরে। কারণটাও মাআরিফ বলে দেয়: মানুষ সৃষ্টির মূল উদ্দেশ্যই হলো তাকে কুরআনের জ্ঞান দেওয়া, যাতে সে তার হিদায়াত মেনে চলে।"
          },
          {
            "en": "For that purpose Ma'arif points to 51:56, where Allah says He did not create the jinn and mankind except to worship Him. It then completes the argument in two short steps. Worship without divine guidance is not possible, and the source of that guidance is the Qur'an. So the Book is named ahead of the being it was sent to, because the purpose is named ahead of whoever is made for it. On this reading the list does not follow the sequence of events. It follows what each gift is for.",
            "bn": "এ উদ্দেশ্যের দলিল হিসেবে মাআরিফ ৫১:৫৬ আয়াতের দিকে ইঙ্গিত করে। সেখানে আল্লাহ বলেন, তিনি জিন ও মানুষকে কেবল তাঁর ইবাদতের জন্যই সৃষ্টি করেছেন। এরপর যুক্তিটা দুই ধাপে শেষ হয়। আল্লাহর দেওয়া হিদায়াত ছাড়া ইবাদত সম্ভব নয়। আর সেই হিদায়াতের উৎস কুরআন। তাই যার কাছে কিতাব পাঠানো হয়েছে, তার আগেই কিতাবের নাম এসেছে। কারণ যে উদ্দেশ্যে কাউকে বানানো, সেই উদ্দেশ্যের কথা আগে। এ পাঠে তালিকাটি ঘটনার ধারা মেনে সাজানো নয়, সাজানো প্রতিটি দানের উদ্দেশ্য মেনে।"
          },
          {
            "en": "That gives the verse a weight its two words do not show at first. A reader who meets khalaqa al-insan meets himself, but only after he has met the Qur'an. On Ma'arif's reading he is introduced to his own existence as the second item, after the reason for it. The order quietly corrects anyone who thinks of the Qur'an as something added to a life that was already complete. The verses present it the other way round: the life was made to receive the Book and to follow it.",
            "bn": "এতে দুই শব্দের আয়াতটির ওজন বেড়ে যায়, যা প্রথম দেখায় চোখে পড়ে না। খালাকাল ইনসান পড়তে গিয়ে পাঠক নিজের দেখা পান, তবে কুরআনের দেখা পাওয়ার পরে। মাআরিফের পাঠে নিজের অস্তিত্বের সঙ্গে তার পরিচয় হয় দ্বিতীয় স্থানে, সেই অস্তিত্বের কারণের পরে। কেউ যদি ভাবেন, জীবন তো আগেই পূর্ণ ছিল, কুরআন তাতে বাড়তি সংযোজন, এই ক্রম চুপচাপ তাঁর ভুল ধরিয়ে দেয়। আয়াতগুলো উল্টো কথা বলে: জীবনটাই বানানো হয়েছে কিতাব গ্রহণ করার আর তা মেনে চলার জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Adam in the Early Glosses",
          "bn": "প্রথম যুগের ব্যাখ্যায় আদম (আঃ)"
        },
        "p": [
          {
            "en": "Who is al-insan here? At-Tabari begins with one answer: He created Adam, and Adam is the man meant, in the view of some of them. He supports it with two chains to Qatadah, one through Bishr, Yazid and Sa'id, the other through Ibn Humayd, Mihran and Sa'id. Both end in the same short gloss on the words khalaqa al-insan: al-insan is Adam. At-Tabari presents it as one view among others, under the heading he uses for those who held a saying, and not yet as his own conclusion.",
            "bn": "এখানে আল-ইনসান কে? তাবারী শুরু করেন একটি উত্তর দিয়ে: তিনি আদমকে সৃষ্টি করেছেন, আর কারও কারও মতে এখানে মানুষ বলতে আদমই উদ্দেশ্য। এর পক্ষে তিনি কাতাদা পর্যন্ত দুটি সনদ আনেন। একটি বিশর, ইয়াযীদ ও সাঈদের মাধ্যমে, অন্যটি ইবন হুমাইদ, মিহরান ও সাঈদের মাধ্যমে। দুটিরই শেষে খালাকাল ইনসান কথাটির একই ছোট ব্যাখ্যা: আল-ইনসান হলেন আদম। তাবারী একে রাখেন অনেক মতের একটি হিসেবে, যাঁরা এ কথা বলেছেন তাঁদের উল্লেখের শিরোনামে। এটি তখনও তাঁর নিজের সিদ্ধান্ত নয়।"
          },
          {
            "en": "The two other classical commentaries fetched for this verse add names to the list. Al-Qurtubi gives the reading in a single line and attributes it to Ibn 'Abbas, Qatadah and al-Hasan: it means Adam (AS). Al-Baghawi has the same gloss, he means Adam (AS), and names Ibn 'Abbas and Qatadah for it. Qatadah is the one name all three carry. On this reading the verse looks back to a single act at the beginning of human history, the creation of the first man, and sets it among the mercies of ar-Rahman.",
            "bn": "এ আয়াতের জন্য দেখা আরও দুটি ক্লাসিক তাফসীর এ তালিকায় নতুন নাম যোগ করে। কুরতুবী মতটি এক লাইনে বলেন এবং ইবন আব্বাস (রাঃ), কাতাদা ও হাসানের নামে উল্লেখ করেন: এর অর্থ আদম (আঃ)। বাগাভীর ব্যাখ্যাও একই, উদ্দেশ্য আদম (আঃ), আর তিনি এর জন্য ইবন আব্বাস (রাঃ) ও কাতাদার নাম বলেন। তিনজনের কাছেই যে নামটি আছে, তা কাতাদা। এ পাঠে আয়াতটি ফিরে তাকায় মানব ইতিহাসের শুরুর একটিমাত্র ঘটনার দিকে, প্রথম মানুষের সৃষ্টি। আর সেটিকে রাখে আর-রাহমানের রহমতের তালিকায়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Singular for Everyone",
          "bn": "এক বচনে সব মানুষ"
        },
        "p": [
          {
            "en": "At-Tabari then gives the second view, from those he calls others: rather, Allah meant all people by it. The word is singular, he explains, only because it conveys its kind. A singular noun can stand for a whole species, and at-Tabari shows the usage with another verse: inna al-insana la-fi khusr, indeed mankind is in loss (103:2). There too a single word, al-insan, speaks of human beings at large. On this view the same word in Surat ar-Rahman does the same work.",
            "bn": "এরপর তাবারী দ্বিতীয় মতটি আনেন, যাঁদের তিনি বলেন 'অন্যরা'। তাঁদের কথা: বরং আল্লাহ এখানে সব মানুষকেই বুঝিয়েছেন। তাবারী ব্যাখ্যা করেন, শব্দটি একবচন শুধু এই কারণে যে তা নিজের গোটা জাতিকে বোঝায়। একবচনের একটি বিশেষ্য পুরো প্রজাতির নাম হতে পারে। এর নমুনা হিসেবে তাবারী আরেকটি আয়াত আনেন: ইন্নাল ইনসানা লাফী খুসর, নিশ্চয়ই মানুষ ক্ষতির মধ্যে আছে (১০৩:২)। সেখানেও আল-ইনসান একটিমাত্র শব্দ, অথচ কথা বলছে সাধারণভাবে সব মানুষ নিয়ে। এ মতে সূরা আর-রাহমানেও শব্দটি একই কাজ করে।"
          },
          {
            "en": "This reading brings the verse closer to the one reading it. On it, khalaqa al-insan is not only an event at the beginning but the fact behind every human life, including the reader's own. The same two words return later in the surah, at 55:14, where the verse goes on to name a material: He created man from clay like pottery. Here at 55:3 nothing is added after them. The verse states the creation by itself, with no account of how, and moves straight on to the gift of speech.",
            "bn": "এই পাঠ আয়াতটিকে পাঠকের আরও কাছে নিয়ে আসে। এ মতে খালাকাল ইনসান শুধু শুরুর দিনের এক ঘটনা নয়। প্রত্যেক মানুষের জীবনের পেছনে এই সত্যটাই দাঁড়িয়ে আছে, পাঠকের নিজের জীবনের পেছনেও। একই দুটি শব্দ সূরায় আবার আসে ৫৫:১৪ আয়াতে। সেখানে আয়াতটি উপাদানের নামও বলে: তিনি মানুষ সৃষ্টি করেছেন পোড়া মাটির মতো শুকনো ঠনঠনে মাটি থেকে। কিন্তু ৫৫:৩ আয়াতে শব্দ দুটির পরে আর কিছু যোগ হয়নি। কীভাবে, সে বর্ণনা ছাড়াই আয়াতটি শুধু সৃষ্টির কথা বলে, তারপর সোজা চলে যায় কথা বলার দানের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Reading Turned Away",
          "bn": "কোনো পাঠই ফেরানো হয়নি"
        },
        "p": [
          {
            "en": "At-Tabari does not choose between them. After setting out both views he writes that the two sayings are each not far from being right, because the apparent sense of the words can bear them both. That is a verdict, not a gap in his commentary, and he gives its reason in the same sentence: the wording itself. Two words that can name the first man or every human being have been left able to name either, and at-Tabari declines to close either of them off.",
            "bn": "তাবারী দুটির মধ্যে একটিকে বেছে নেন না। দুটি মত তুলে ধরার পর তিনি লেখেন, দুটি কথার কোনোটিই সঠিক থেকে দূরে নয়, কারণ শব্দের বাহ্যিক অর্থ দুটোকেই ধারণ করতে পারে। এটা তাঁর তাফসীরের কোনো ফাঁক নয়, বরং একটা রায়। কারণটাও তিনি একই বাক্যে বলে দেন: শব্দের গঠন নিজেই। যে দুটি শব্দ প্রথম মানুষকেও বোঝাতে পারে, সব মানুষকেও, সেগুলোকে দুই অর্থের জন্যই খোলা রাখা হয়েছে। তাবারী এর কোনোটির দরজাই বন্ধ করেন না।"
          },
          {
            "en": "The reader can hold both without ranking them. Read as Adam (AS), the verse looks to the first human being, created and then taught, honoured by being named in a list that opens with the Qur'an. Read as the kind, it speaks to each person directly: you too were created, and your creation is counted beside the Qur'an among the mercies of ar-Rahman. Neither reading cancels the other. At-Tabari's sentence leaves no room for treating either one as a mistake, and this article does not try to settle what he left open.",
            "bn": "পাঠক দুটি মতই ধরে রাখতে পারেন, একটিকে অন্যটির ওপরে না বসিয়ে। আদম (আঃ) অর্থে পড়লে আয়াতটি তাকায় প্রথম মানুষের দিকে, যাঁকে সৃষ্টি করা হয়েছে, তারপর শেখানো হয়েছে। কুরআন দিয়ে শুরু হওয়া এক তালিকায় তাঁর উল্লেখ নিজেই এক সম্মান। মানবজাতি অর্থে পড়লে আয়াতটি সরাসরি প্রত্যেকের সঙ্গে কথা বলে: আপনাকেও সৃষ্টি করা হয়েছে, আর আপনার সৃষ্টিও আর-রাহমানের রহমতের মধ্যে গোনা হয়েছে, কুরআনের পাশেই। এক পাঠ অন্য পাঠকে বাতিল করে না। তাবারীর বাক্য কোনোটিকে ভুল বলার সুযোগ রাখে না, আর তিনি যা খোলা রেখেছেন, এ লেখাও তার মীমাংসা করতে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Complete in Every Limb",
          "bn": "প্রতিটি অঙ্গে পরিপূর্ণ"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse for what the creation was like. He created man, he writes, in the best of stature: complete in his limbs, full in all his parts, firm in his build. Then he adds a line that turns description into praise: the Originator, exalted is He, perfected his creation, and what a perfecting it was. Nothing in the gloss takes a side on Adam or the kind. It is about the work itself and how well it was done, which holds on either reading.",
            "bn": "সা'দী আয়াতটি পড়েন সৃষ্টিটা কেমন হয়েছে সেই দিক থেকে। তিনি লেখেন, আল্লাহ মানুষকে সৃষ্টি করেছেন সর্বোত্তম গঠনে। তার অঙ্গপ্রত্যঙ্গ পূর্ণ, কোনো অংশ বাদ পড়েনি, তার কাঠামো মজবুত করে গাঁথা। তারপর তিনি এমন একটি বাক্য জুড়ে দেন, যা বর্ণনাকে প্রশংসায় বদলে দেয়: মহান স্রষ্টা নিজের এ সৃষ্টিকে নিখুঁত করেছেন, আর সে কী নিখুঁত করা! আদম (আঃ) নাকি গোটা মানবজাতি, সে প্রশ্নে তাঁর ব্যাখ্যা কোনো পক্ষ নেয় না। তাঁর কথা কাজটা নিয়ে, কাজটা কত সুন্দরভাবে হয়েছে তা নিয়ে, আর তা দুই পাঠেই খাটে।"
          },
          {
            "en": "His phrase fi ahsani taqwim, in the best of stature, is the wording of another verse: laqad khalaqna al-insana fi ahsani taqwim, We have certainly created man in the best of stature (95:4). The point for the reader is close to the skin. The hands that hold the mushaf, the eyes that follow its lines, the tongue that recites it and the bones that carry a person to prayer: on this reading each belongs to the creation the verse names, made complete by its Maker.",
            "bn": "তাঁর ব্যবহৃত কথা ফী আহসানি তাকবীম, অর্থাৎ সর্বোত্তম গঠনে, আরেকটি আয়াতের ভাষা: লাকাদ খালাকনাল ইনসানা ফী আহসানি তাকবীম, আমি মানুষকে সৃষ্টি করেছি সর্বোত্তম গঠনে (৯৫:৪)। পাঠকের জন্য কথাটা নিজের শরীরের মতোই কাছের। যে হাত মুসহাফ ধরে, যে চোখ তার লাইন ধরে এগোয়, যে জিহ্বা তা তিলাওয়াত করে, যে হাড় মানুষকে নামাজে দাঁড় করায়, এ পাঠে সবই আয়াতে বলা সেই সৃষ্টির অংশ। আর সবকিছুকে পূর্ণ করে গড়েছেন এর স্রষ্টা নিজেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Made, Then Given a Voice",
          "bn": "সৃষ্টি, তারপর মুখে ভাষা"
        },
        "p": [
          {
            "en": "Al-Muyassar does not pause between this verse and the next. It glosses 55:3 and 55:4 together: He created man, and taught him to make clear what is in himself, as a mark that sets him apart from others. Creation and expression come in one breath, and the second is what distinguishes the first. On this reading the verse leans forward into its neighbour. The creature it names is the one that can say what is inside it, and that ability is given, not earned.",
            "bn": "মুয়াসসার এ আয়াত আর পরের আয়াতের মাঝে থামে না। ৫৫:৩ ও ৫৫:৪ আয়াতের ব্যাখ্যা সে দেয় একসঙ্গে: তিনি মানুষ সৃষ্টি করেছেন, আর তাকে শিখিয়েছেন নিজের মনের কথা স্পষ্ট করে বলতে, যা তাকে অন্যদের থেকে আলাদা করে চেনায়। সৃষ্টি আর প্রকাশ একই নিঃশ্বাসে আসে। আর দ্বিতীয়টিই প্রথমটিকে আলাদা পরিচয় দেয়। এ পাঠে আয়াতটি সামনের আয়াতের দিকে ঝুঁকে থাকে। যে সৃষ্টির নাম এখানে এসেছে, সে নিজের ভেতরের কথা মুখে আনতে পারে। আর এ ক্ষমতা তার অর্জন নয়, তাকে দেওয়া হয়েছে।"
          },
          {
            "en": "Ma'arif al-Qur'an reaches the same pairing by another road. Once man has been created, it says, uncountable bounties are given to him, but most of them, his food and water, his protection from cold and heat, his dwelling, are bounties in which all creatures are equal partners. Among the gifts peculiar to human beings, the knowledge of the Qur'an is mentioned first and the knowledge of expression follows, because benefiting from the Qur'an and passing it on to others both depend on the ability to express.",
            "bn": "মাআরিফুল কুরআন অন্য পথে একই জোড়ায় পৌঁছায়। তার কথা, মানুষকে সৃষ্টি করার পর তাকে অগণিত নিয়ামত দেওয়া হয়েছে। তবে তার বেশির ভাগ, যেমন খাবার আর পানি, শীত-গরম থেকে বাঁচার ব্যবস্থা, থাকার জায়গা, এমন নিয়ামত যাতে সব প্রাণী সমান অংশীদার। যেসব দান শুধু মানুষের জন্য, তার মধ্যে কুরআনের জ্ঞানের কথা এসেছে প্রথমে, আর প্রকাশের জ্ঞান তার পরে। কারণ কুরআন থেকে উপকার নেওয়া আর অন্যের কাছে তা পৌঁছে দেওয়া, দুটোই নির্ভর করে মনের কথা প্রকাশ করতে পারার ওপর।"
          },
          {
            "en": "Ma'arif takes bayan broadly, as every means of communication Allah created, speech and writing among them, along with the many languages and dialects of the world's nations, which it calls the practical working out of 2:31, where Allah taught Adam (AS) the names, all of them. What exactly al-bayan means is argued at the next verse: al-Hasan says speech, ad-Dahhak and Qatadah say the knowledge of good and evil, and Ibn Kathir weighs the two. That question belongs to 55:4 and is left there.",
            "bn": "মাআরিফ বায়ান শব্দটিকে নেয় বিস্তৃত অর্থে: আল্লাহর সৃষ্টি করা ভাব বিনিময়ের সব মাধ্যম, যেমন মুখের কথা আর লেখা। সঙ্গে দুনিয়ার নানা জাতির নানা ভাষা আর উপভাষা। মাআরিফের মতে এসব ২:৩১ আয়াতেরই বাস্তব রূপ, যেখানে আল্লাহ আদম (আঃ)-কে সব কিছুর নাম শিখিয়েছিলেন। আল-বায়ান ঠিক কী, সে তর্ক পরের আয়াতের। হাসান বলেন কথা বলা, দাহহাক ও কাতাদা বলেন ভালো-মন্দের জ্ঞান, আর ইবন কাসীর দুটিকে মেপে দেখেন। প্রশ্নটি ৫৫:৪ আয়াতের, সেখানেই তা থাকুক।"
          }
        ]
      },
      {
        "h": {
          "en": "A List With Your Name",
          "bn": "তালিকায় আপনার নামও"
        },
        "p": [
          {
            "en": "No commentary fetched for this verse attaches a hadith to it. The narrations Ibn Kathir brings at the head of the surah concern the surah as a whole and its refrain, and they are taken up with 55:1 and 55:13. What the sources do give is enough to work with: a creation named among mercies, a question over who is meant that at-Tabari leaves open, a body built complete, and an order in which the Book comes before the people it was sent to.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। সূরার শুরুতে ইবন কাসীর যেসব বর্ণনা আনেন, সেগুলো গোটা সূরা আর তার বারবার ফিরে আসা প্রশ্নটি নিয়ে, আর সেগুলোর আলোচনা আছে ৫৫:১ ও ৫৫:১৩ আয়াতে। সূত্রগুলো যা দেয়, তা নিয়েই কাজ চলে। রহমতের তালিকায় নাম পাওয়া এক সৃষ্টি। কে উদ্দেশ্য, সে প্রশ্ন, যা তাবারী খোলা রেখেছেন। পূর্ণ করে গড়া এক দেহ। আর এমন এক ক্রম, যেখানে কিতাব আসে তাদের আগে, যাদের কাছে তা পাঠানো হয়েছে।"
          },
          {
            "en": "That order asks something of us. If the Qur'an is named first because it is the purpose of our creation, then a life that keeps the Qur'an at its edges has the list the wrong way round. Ma'arif ends its passage on these verses with the words of 23:14: so blessed is Allah, the best of creators. That is the fitting reply to khalaqa al-insan. Nobody argues with having been made. The right response is to praise the Maker and to ask what we were made for.",
            "bn": "এই ক্রম আমাদের কাছে কিছু দাবি করে। আমাদের সৃষ্টির উদ্দেশ্য বলেই যদি কুরআনের নাম আগে এসে থাকে, তবে যে জীবনে কুরআন পড়ে থাকে এক কোণে, সে জীবন তালিকাটা উল্টো করে রেখেছে। মাআরিফ এ আয়াতগুলোর আলোচনা শেষ করে ২৩:১৪ আয়াতের কথা দিয়ে: কাজেই সর্বোত্তম স্রষ্টা আল্লাহ কতই না বরকতময়! খালাকাল ইনসান শোনার পর এটাই মানানসই জবাব। আমাদের বানানো হয়েছে, এ নিয়ে তর্ক চলে না। সঠিক জবাব হলো স্রষ্টার প্রশংসা করা, আর নিজেদের জিজ্ঞেস করা, আমাদের কীসের জন্য বানানো হলো।"
          },
          {
            "en": "In practice the verse can be carried in small acts. Thank Allah, by name and limb by limb, for a body you did not design. Give the Qur'an a place in the day before other things fill it, since it stands first in the list. And when you speak, remember that the very next verse sets the gift of clear expression right after your creation. The Most Merciful made you, and made you to receive His Book: two words, read slowly, say no less than that.",
            "bn": "বাস্তব জীবনে আয়াতটি বহন করা যায় ছোট ছোট আমলে। যে শরীরের নকশা আপনি করেননি, তার জন্য আল্লাহর শোকর করুন, প্রতিটি অঙ্গের নাম ধরে। দিনের অন্য কাজ জায়গা দখল করার আগেই কুরআনকে তার জায়গা দিন, কারণ তালিকায় তার স্থান সবার আগে। আর কথা বলার সময় মনে রাখুন, ঠিক পরের আয়াতটিই আপনার সৃষ্টির পরপর স্পষ্ট করে বলার দানের কথা রেখেছে। পরম দয়ালু আপনাকে বানিয়েছেন, আর বানিয়েছেন তাঁর কিতাব গ্রহণ করার জন্য। দুটি শব্দ ধীরে পড়লে এর চেয়ে কম কিছু বলে না।"
          }
        ]
      }
    ]
  },
  "55:4": {
    "sections": [
      {
        "h": {
          "en": "The Second Thing He Taught",
          "bn": "দ্বিতীয় যে শিক্ষা"
        },
        "p": [
          {
            "en": "'Allamahu al-bayan: He taught him al-bayan. The verse is two Arabic words, and its verb has already been heard. At 55:2 the Most Merciful taught the Qur'an. Here the same verb returns, and this time a learner is attached to it: He taught him. That learner is man, named in the verse between, and why the Book is mentioned ahead of him belongs to the reflection on 55:3. What is left for this verse is its last word. Al-bayan is what was taught, and the commentators do not all hear the same thing in it.",
            "bn": "আল্লামাহুল বায়ান: তিনি তাকে বায়ান শিখিয়েছেন। আরবিতে আয়াতটি দুটি শব্দ, আর এর ক্রিয়াটি আমরা একটু আগেই শুনে এসেছি। ৫৫:২ আয়াতে পরম দয়ালু কুরআন শিখিয়েছেন। এখানে সেই একই ক্রিয়া ফিরে আসে, তবে এবার সঙ্গে আছে একজন শিক্ষার্থী: তিনি তাকে শিখিয়েছেন। শিক্ষার্থীটি মানুষ, মাঝের আয়াতে যার নাম এসেছে। তার আগে কেন কিতাবের কথা, সে আলোচনা ৫৫:৩ আয়াতের। এ আয়াতের জন্য থাকে শেষ শব্দটি। যা শেখানো হয়েছে তার নাম বায়ান, আর শব্দটিতে সব তাফসীরকার একই জিনিস শোনেন না।"
          },
          {
            "en": "The two shortest commentaries read here start from what the gift does. The Muyassar says Allah taught man to make clear what is in himself, which sets him apart from others. As-Sa'di says nearly the same: al-bayan is making clear what is in a person's inner mind, and by it Allah distinguished human beings from the other animals. He then adds a judgement of its size. This bayan, he writes, is among the most splendid and the greatest of Allah's favours upon the human being.",
            "bn": "এখানে পড়া সবচেয়ে ছোট দুটি তাফসীর শুরু করে এই দানের কাজ দিয়ে। মুয়াসসার বলে, মানুষের নিজের ভেতরে যা আছে তা খুলে বলতে আল্লাহ তাকে শিখিয়েছেন, আর এতেই সে অন্যদের থেকে আলাদা। সা'দীর কথাও প্রায় তা-ই। তাঁর কাছে বায়ান মানে মনের গভীরে যা আছে তা প্রকাশ করা, আর এ দিয়েই আল্লাহ মানুষকে অন্য সব প্রাণী থেকে আলাদা করেছেন। এরপর তিনি দানটির ওজনও বলে দেন: মানুষের উপর আল্লাহর সবচেয়ে মহান ও সবচেয়ে বড় নিয়ামতগুলোর মধ্যে এটি পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "What to Take, What to Leave",
          "bn": "কী নেব, কী ছাড়ব"
        },
        "p": [
          {
            "en": "At-Tabari reports the disagreement as two camps. The first took al-bayan to be the clarifying of what is lawful and what is unlawful, and he brings three reports for it, all from Qatada. In the fullest, Allah taught man the bayan of this world and the next, its lawful and its unlawful, so as to hold that as an argument over His creation. In the last of them the wording is plainer: good and evil became clear to him, and what he should do and what he should leave.",
            "bn": "তাবারী মতভেদটি দুই দলে ভাগ করে দেখান। প্রথম দলের কাছে বায়ান মানে হালাল-হারাম স্পষ্ট করে দেওয়া। এর পক্ষে তিনি তিনটি বর্ণনা আনেন, সবগুলোই কাতাদার। সবচেয়ে বিস্তারিত বর্ণনায় আছে, আল্লাহ মানুষকে দুনিয়া ও আখিরাতের বায়ান শিখিয়েছেন, তার হালাল ও তার হারাম, যাতে এ দিয়ে তিনি তাঁর সৃষ্টির উপর দলিল কায়েম করেন। শেষ বর্ণনার ভাষা আরও সোজা: ভালো আর মন্দ তার কাছে স্পষ্ট হয়ে গেছে, কী করবে আর কী ছাড়বে তা-ও।"
          },
          {
            "en": "Ibn Kathir attributes good and evil to ad-Dahhak, Qatada and others, and al-Qurtubi gives it under ad-Dahhak's name. Al-Qurtubi then adds a neighbouring answer from ar-Rabi' ibn Anas, that al-bayan is what benefits man and what harms him, and says Qatada held this as well. In all these wordings the gift is discernment before it is eloquence. Qatada's reason also gives it weight, because a person who has been shown the difference can be asked about it. To be taught, on this reading, is to become answerable.",
            "bn": "ভালো-মন্দের এই ব্যাখ্যা ইবন কাসীর এনেছেন দাহহাক, কাতাদা ও আরও অনেকের নামে, আর কুরতুবী এনেছেন দাহহাকের নামে। এরপর কুরতুবী রাবী' ইবন আনাসের কাছাকাছি একটি কথা যোগ করেন: মানুষের যাতে উপকার আর যাতে ক্ষতি, সেটাই বায়ান। তিনি জানান, কাতাদাও এ কথা বলেছেন। সব কটি ভাষ্যেই দানটি সুন্দর করে কথা বলার আগে ভালো-মন্দ চেনার ক্ষমতা। কাতাদার দেওয়া কারণটিও ভারী। যাকে পার্থক্যটা দেখিয়ে দেওয়া হয়েছে, তাকে সে বিষয়ে প্রশ্নও করা যায়। এই পাঠে শিক্ষা পাওয়া মানেই জবাবদিহির মধ্যে আসা।"
          }
        ]
      },
      {
        "h": {
          "en": "Speech, and Being Understood",
          "bn": "কথা বলা, কথা বোঝানো"
        },
        "p": [
          {
            "en": "The other camp in at-Tabari has a single spokesman. Ibn Zayd said: al-bayan is speech, al-kalam. Ibn Kathir quotes al-Hasan to the same effect with the word an-nutq, utterance. Al-Baghawi names both of them, along with Abu l-'Aliya, for a fuller version. Man here means all people, and what they were taught is speaking, writing, understanding and making others understand, until a person knows what he is saying and what is being said to him.",
            "bn": "তাবারীর বর্ণনায় অন্য দলের মুখপাত্র একজনই। ইবন যায়দ বলেছেন, বায়ান মানে কালাম, অর্থাৎ কথা। একই অর্থে ইবন কাসীর হাসানের উক্তি আনেন, সেখানে শব্দটি নুতক, মানে উচ্চারণ করে কথা বলা। বাগাভী এ দুজনের সঙ্গে আবুল আলিয়ার নামও নেন, আর তাঁদের কথাটা দেন আরও ভরাট করে। মানুষ বলতে এখানে সব মানুষ। তাদের শেখানো হয়েছে বলা, লেখা, বোঝা আর বোঝানো, যাতে মানুষ জানে সে নিজে কী বলছে আর তাকে কী বলা হচ্ছে।"
          },
          {
            "en": "That last phrase widens the gift from the mouth to the whole exchange. A sentence has done its work only when somebody else has taken it in, so the listener holds a share of al-bayan too. Al-Qurtubi's version, given without a name, pairs the same two sides. If man is the whole kind, he writes, then al-bayan is speech and understanding, and it is among the things by which human beings were favoured over the other animals. On this reading the verse has in view both the person who finds the words and the person who grasps them.",
            "bn": "শেষের ওই কথাটুকু দানটিকে মুখ থেকে টেনে গোটা আলাপ পর্যন্ত নিয়ে যায়। কেউ কথাটা বুঝে নিলে তবেই তো বলা সার্থক, তাই বায়ানে শ্রোতারও ভাগ আছে। কুরতুবী কারও নাম না নিয়ে যে ভাষ্য দেন, তাতেও এই দুই দিক পাশাপাশি। মানুষ বলতে গোটা মানবজাতি ধরলে বায়ান হলো কথা বলা ও বোঝা, আর যেসব জিনিস দিয়ে মানুষকে অন্য প্রাণীদের উপর মর্যাদা দেওয়া হয়েছে এটি তার মধ্যে পড়ে। এভাবে পড়লে আয়াতের নজরে দুজনেই আছেন: যিনি কথা খুঁজে পান, আর যিনি তা ধরতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Everything a Person Needs",
          "bn": "মানুষের যা কিছু দরকার"
        },
        "p": [
          {
            "en": "Having set out both camps, at-Tabari settles on neither by itself. The right thing to say, he writes, is that Allah taught man what he needs for his religion and his worldly life: the lawful and the unlawful, ways of earning a living, speech, and whatever else he has need of. Qatada's answer is in that list, and so is Ibn Zayd's. Livelihood is there as well, which none of the reports he has just quoted mentions by name.",
            "bn": "দুই দলের কথা সাজিয়ে তাবারী কোনো একটিতেই আটকে থাকেন না। তাঁর মতে সঠিক কথা হলো, দ্বীন ও দুনিয়ার কাজে মানুষের যা দরকার আল্লাহ তাকে তা শিখিয়েছেন: হালাল-হারাম, রুজি-রোজগারের উপায়, কথা বলা, আর এর বাইরেও যা কিছু তার লাগে। এই তালিকায় কাতাদার জবাব আছে, ইবন যায়দের জবাবও আছে। জীবিকার কথাও আছে, যার নাম তাঁর একটু আগে আনা কোনো বর্ণনাতেই নেই।"
          },
          {
            "en": "His reason is the wording. In telling us this, he says, Allah did not specify that He taught man some of al-bayan and not the rest. He made it general and said that He taught him al-bayan, so it is as general as He made it. The argument teaches restraint. Where the verse sets no limit, a reader should not supply a limit, even with a true example. Speech is a true example, and so is knowing right from wrong, yet neither may shut the other out.",
            "bn": "যুক্তিটা তিনি নেন শব্দ থেকেই। তিনি বলেন, এ খবর দেওয়ার সময় আল্লাহ এমন কোনো সীমা টানেননি যে বায়ানের কিছুটা শিখিয়েছেন, বাকিটা নয়। তিনি ব্যাপকভাবে বলেছেন, তাকে বায়ান শিখিয়েছেন। কাজেই তিনি যেমন ব্যাপক রেখেছেন, কথাটা তেমনই থাকবে। এ যুক্তি আমাদের সংযম শেখায়। আয়াত যেখানে সীমা দেয়নি, পাঠক সেখানে নিজের সীমা বসাবে না, উদাহরণটা সত্য হলেও না। কথা বলা সত্য উদাহরণ, ভালো-মন্দ চেনাও তা-ই। কিন্তু একটির জন্য অন্যটি বাদ পড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibn Kathir Listens for Recitation",
          "bn": "ইবন কাসীরের কানে তিলাওয়াত"
        },
        "p": [
          {
            "en": "Ibn Kathir reaches a different result by a different test. He sets al-Hasan's utterance beside the good and evil of ad-Dahhak and Qatada, and says al-Hasan's view is here the better and the stronger. His reason is the setting. The passage is about Allah teaching the Qur'an, and that means the performing of its recitation. Recitation, he says, comes about only when Allah makes utterance easy for people and lets the letters come out smoothly from their places in the throat, the tongue and the two lips, with all their different kinds.",
            "bn": "ইবন কাসীর অন্য মাপকাঠিতে মেপে অন্য ফলে পৌঁছান। একদিকে তিনি রাখেন হাসানের মত, কথা বলা। অন্যদিকে দাহহাক ও কাতাদার মত, ভালো-মন্দ। তারপর বলেন, এখানে হাসানের কথাই বেশি সুন্দর, বেশি শক্তিশালী। কারণ আগের-পরের কথা। আলোচনা চলছে আল্লাহর কুরআন শেখানো নিয়ে, আর তার মানে কুরআনের তিলাওয়াত আদায় করা। তিনি বলেন, তিলাওয়াত তখনই হয় যখন আল্লাহ মানুষের জন্য উচ্চারণ সহজ করে দেন। গলা, জিহ্বা আর দুই ঠোঁটের নিজ নিজ জায়গা থেকে নানা ধরনের হরফ তখন সহজে বেরিয়ে আসে।"
          },
          {
            "en": "So the two judges part here, and both verdicts stand. At-Tabari looks at the noun and finds nothing that limits it. Ibn Kathir looks at the verses around it and hears the tongue being made ready for the Book. On his reading 55:4 turns back towards 55:2: the Qur'an was taught, and the body was given the means to say it aloud. Whoever recites the opening of this surah is using, at that very moment, the gift the fourth verse names.",
            "bn": "দুই বিচারকের রায় এখানে আলাদা, আর দুটি রায়ই নিজের জায়গায় থাকে। তাবারী দেখেন শব্দটিকে, আর তাতে কোনো সীমা খুঁজে পান না। ইবন কাসীর দেখেন আশপাশের আয়াত, আর শুনতে পান জিহ্বাকে কিতাবের জন্য তৈরি করা হচ্ছে। তাঁর পাঠে ৫৫:৪ আবার ৫৫:২ আয়াতের দিকে মুখ ফেরায়। কুরআন শেখানো হলো, আর তা মুখে উচ্চারণ করার সামর্থ্যও শরীরকে দেওয়া হলো। যিনি এ সূরার শুরুটা তিলাওয়াত করছেন, চতুর্থ আয়াতে বলা দানটি তিনি ঠিক সেই মুহূর্তেই কাজে লাগাচ্ছেন।"
          },
          {
            "en": "None of the commentaries read here attaches a hadith to this verse; the narrations Ibn Kathir gives at the head of the surah concern the surah as a whole. A general narration, which none of them ties to these words, still belongs beside his point. Al-Bukhari (4937) and Muslim (798) both record from 'A'isha (RA) that the Prophet ﷺ spoke of a double reward for the person who recites the Qur'an though it is hard for him. The wording is given in the reflections on 54:22 and 80:15. A tongue that labours over the Book has not been left out of the promise.",
            "bn": "এখানে পড়া কোনো তাফসীরই এ আয়াতের সঙ্গে কোনো হাদীস জোড়ে না। সূরার শুরুতে ইবন কাসীর যেসব বর্ণনা আনেন, সেগুলো গোটা সূরা নিয়ে। তবে একটি সাধারণ হাদীস তাঁর কথাটির পাশে মানায়, যদিও এই আয়াতের সঙ্গে তাঁদের কেউ সেটি যুক্ত করেননি। বুখারী (৪৯৩৭) ও মুসলিম (৭৯৮) দুজনেই আয়েশা (রাঃ) থেকে বর্ণনা করেন, কুরআন পড়া যার জন্য কঠিন, তবু যে পড়ে, নবী ﷺ তার জন্য দ্বিগুণ সওয়াবের কথা বলেছেন। হাদীসের ভাষা আছে ৫৪:২২ ও ৮০:১৫ আয়াতের আলোচনায়। কিতাব পড়তে গিয়ে যে জিহ্বা হোঁচট খায়, সে এই সুসংবাদ থেকে বাদ পড়েনি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Answer Follows the Learner",
          "bn": "শিক্ষার্থী বদলালে জবাবও বদলায়"
        },
        "p": [
          {
            "en": "Much of the variety goes back to a question opened in the verse before: who is man here? In al-Baghawi each answer brings its own al-bayan. Where man is Adam (AS), he was taught the names of everything or, as is also said, all languages. Where man is everybody, it is speech, writing and understanding. And Ibn Kaysan took man to be Muhammad ﷺ. The reflection on 55:3 sets out Adam and mankind; the third answer is not told there, so it is given its place here.",
            "bn": "এত রকম মতের পেছনে অনেকটাই আছে আগের আয়াতের একটি প্রশ্ন: এখানে মানুষ বলতে কে? বাগাভীর আলোচনায় প্রতিটি জবাব নিজের বায়ান সঙ্গে করে আনে। মানুষ যদি আদম (আঃ) হন, তবে তাঁকে শেখানো হয়েছে সব কিছুর নাম, কিংবা যেমনটা আরও বলা হয়, সব ভাষা। মানুষ যদি সবাই হয়, তবে বায়ান হলো বলা, লেখা আর বোঝা। আর ইবন কায়সানের মতে এই মানুষ মুহাম্মাদ ﷺ। আদম (আঃ) ও সব মানুষ, এ দুই মত ৫৫:৩ আয়াতের আলোচনায় আছে। তৃতীয় মতটি সেখানে নেই, তাই তার জায়গা এখানে।"
          },
          {
            "en": "Al-Qurtubi relates that reading from Ibn 'Abbas as well as Ibn Kaysan, and in it al-bayan is making plain the lawful from the unlawful and guidance from misguidance. Al-Baghawi has Ibn Kaysan call it the bayan of what was and what will be, and explains the phrase: the Prophet ﷺ used to make plain the news of the first and the last peoples and of the Day of Judgement. Al-Qurtubi records that gloss too, without a name. Neither commentator ranks this answer above the others; it stands as one reading among them.",
            "bn": "কুরতুবী এ মতটি ইবন কায়সানের সঙ্গে ইবন আব্বাস (রাঃ) থেকেও আনেন। তাতে বায়ান মানে হারাম থেকে হালালকে আর গোমরাহি থেকে হেদায়েতকে আলাদা করে দেখানো। বাগাভীর বর্ণনায় ইবন কায়সান বলেন, এটি যা হয়েছে আর যা হবে তার বায়ান। কারণটাও সেখানে আছে: নবী ﷺ আগের ও পরের মানুষদের কথা এবং বিচার দিনের কথা স্পষ্ট করে জানাতেন। এ ব্যাখ্যা কুরতুবীও এনেছেন, তবে কারও নাম ছাড়া। দুজনের কেউই এ জবাবকে অন্যগুলোর উপরে রাখেননি। বাকি মতগুলোর পাশে এটিও একটি মত।"
          }
        ]
      },
      {
        "h": {
          "en": "Each People, Its Own Speech",
          "bn": "যার যার জাতির ভাষা"
        },
        "p": [
          {
            "en": "As-Suddi's answer looks at peoples where the others look at persons. Al-Qurtubi and al-Baghawi both quote it: He taught every people their tongue, the one they speak with. The sentence ranks no language above another, and it leaves none out. Whatever words a family uses at its own table are covered, on this reading, by the verb He taught. Parents who pray for their children in the speech of the village draw on the same teaching as scholars at their desks.",
            "bn": "অন্যরা যেখানে ব্যক্তির দিকে তাকান, সুদ্দী তাকান জাতির দিকে। কুরতুবী ও বাগাভী দুজনেই তাঁর কথাটি এনেছেন: প্রতিটি জাতিকে তিনি তাদের নিজেদের ভাষা শিখিয়েছেন, যে ভাষায় তারা কথা বলে। এ বাক্যে কোনো ভাষা অন্য ভাষার উপরে নয়, কোনো ভাষা বাদও নয়। ঘরের মানুষ খেতে বসে যে ভাষায় গল্প করে, এই পাঠে সেটিও আল্লাহর শেখানো। গ্রামের বুলিতে যিনি সন্তানের জন্য দোয়া করেন, আর টেবিলে বসে যে আলেম লেখেন, দুজনের পুঁজি একই শিক্ষা থেকে পাওয়া।"
          },
          {
            "en": "Ma'arif al-Qur'an makes room for this within a wider definition. The languages and dialects of the nations, in all the regions of the world, are in its words constituent parts of linguistic knowledge, and it links that knowledge to 2:31, where Allah taught Adam (AS) the names, all of them. What began as one man's lesson is still being worked out in the mouths of his descendants. The reflection on 30:22 tells how this variety is counted among Allah's signs. Here the same variety appears as something people were taught.",
            "bn": "মাআরিফুল কুরআন আরও বড় এক সংজ্ঞার ভেতরে এ কথার জায়গা করে দেয়। তার মতে, দুনিয়ার নানা অঞ্চলে নানা জাতির যত ভাষা ও উপভাষা, সবই ভাষাজ্ঞানের অংশ। এ জ্ঞানকে সে মেলায় ২:৩১ আয়াতের সঙ্গে, যেখানে আল্লাহ আদম (আঃ)-কে সব কিছুর নাম শিখিয়েছেন। একজন মানুষের সেই পাঠ আজও চলছে তাঁর সন্তানদের মুখে মুখে। ভাষার এই বৈচিত্র্য কীভাবে আল্লাহর নিদর্শন, সে কথা আছে ৩০:২২ আয়াতের আলোচনায়। এখানে সেই একই বৈচিত্র্য আসছে মানুষকে শেখানো জিনিস হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "From the Tongue to the Page",
          "bn": "জিহ্বা থেকে কাগজে"
        },
        "p": [
          {
            "en": "Al-Qurtubi ends his list with a reading from Yaman: al-bayan is writing, and script by the pen. The parallel is given at once, from 96:4 and 96:5: He taught by the pen, taught man what he did not know. The match is easy to hear, since there too the verb is taught and the learner is man. How the commentators read that pen is told in the reflection on 96:4. What Yaman's reading adds here is that a silent page can also be a way of making oneself clear.",
            "bn": "কুরতুবীর তালিকার শেষে আছে ইয়ামানের মত: বায়ান মানে লেখা, কলম দিয়ে হরফ আঁকা। সঙ্গে সঙ্গেই আসে এর জোড়া, ৯৬:৪ ও ৯৬:৫ আয়াত থেকে: তিনি কলম দিয়ে শিখিয়েছেন, মানুষকে শিখিয়েছেন যা সে জানত না। মিলটা কানে সহজেই ধরা পড়ে। সেখানেও শেখানোর কথা, সেখানেও শিক্ষার্থী মানুষ। ওই কলম নিয়ে তাফসীরকারেরা কী বলেছেন, তা আছে ৯৬:৪ আয়াতের আলোচনায়। ইয়ামানের মত এখানে যা যোগ করে তা হলো, নীরব একটা পাতাও মনের কথা স্পষ্ট করার উপায় হতে পারে।"
          },
          {
            "en": "Others decline to choose between mouth and hand. As-Sa'di says that making clear what is in the mind covers both the teaching of speech and the teaching of script. Ma'arif al-Qur'an says the word takes in all the means of communication Allah created, such as speech and writing. It adds why, among the gifts given to human beings alone, this one is named after the Qur'an: benefiting from the Book, and passing it on to others, both depend on the knowledge of expression. A verse said aloud reaches the people in the room. A verse written down can reach people the writer will never meet.",
            "bn": "মুখ আর হাতের মধ্যে অন্যরা কোনো একটিকে বেছে নেন না। সা'দী বলেন, মনের কথা প্রকাশ করার এই শিক্ষায় মুখে বলার শিক্ষাও আছে, লেখার শিক্ষাও আছে। মাআরিফুল কুরআনের মতে শব্দটির ভেতরে পড়ে আল্লাহর সৃষ্টি করা যোগাযোগের সব মাধ্যম, যেমন কথা ও লেখা। শুধু মানুষকে দেওয়া দানগুলোর মধ্যে কুরআনের পরে এটির উল্লেখ কেন, তা-ও সে বলে: কুরআন থেকে উপকার পাওয়া আর তা অন্যের কাছে পৌঁছানো, দুটোই নির্ভর করে প্রকাশের জ্ঞানের উপর। মুখে বলা আয়াত পৌঁছায় ঘরে বসা মানুষের কাছে। লেখা আয়াত পৌঁছাতে পারে এমন মানুষের কাছেও, লেখক যাদের কোনোদিন দেখবেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Room for Every Voice",
          "bn": "সবার জন্যই জায়গা আছে"
        },
        "p": [
          {
            "en": "Some people do not speak. Some sign, some stammer, some never learned to read, and some have lost the words they once had. No reader should use this verse to think less of any of them. When as-Sa'di and al-Qurtubi compare, they compare human beings with animals. They do not set a fluent person above a halting one, and nothing in the commentaries read here treats a person without speech as standing outside the favour.",
            "bn": "কেউ কেউ কথা বলতে পারেন না। কেউ ইশারায় বলেন, কারও কথা আটকে যায়, কেউ কোনোদিন পড়তে শেখেননি, কেউ আবার একসময়ের চেনা শব্দগুলো হারিয়ে ফেলেছেন। এ আয়াত দেখিয়ে তাঁদের কাউকে ছোট ভাবার সুযোগ কোনো পাঠকের নেই। সা'দী ও কুরতুবী তুলনা করেছেন মানুষের সঙ্গে অন্য প্রাণীর। সাবলীল বক্তাকে তাঁরা এমন একজনের উপরে বসাননি, যার কথা বলতে কষ্ট হয়। এখানে পড়া তাফসীরগুলোর কোথাও নেই যে কথা বলতে না পারা মানুষ এই নিয়ামতের বাইরে।"
          },
          {
            "en": "Two of them give good ground for saying the opposite, though the step from their words to this point is ours and not theirs. At-Tabari's reading covers whatever a person needs for religion and for life, without limiting it to sound. Ma'arif counts every means of communication that Allah created. A signing hand, a pointed finger, a slow sentence finished with effort while a listener waits: each makes clear what is inside, which is how as-Sa'di and the Muyassar describe al-bayan.",
            "bn": "বরং দুটি তাফসীর থেকে উল্টো কথাটাই বলার ভালো ভিত্তি মেলে। তবে তাঁদের কথা থেকে এই সিদ্ধান্তে আসাটা আমাদের, তাঁদের নয়। তাবারীর পাঠে পড়ে দ্বীন ও জীবনের জন্য মানুষের যা কিছু দরকার, শুধু আওয়াজ নয়। মাআরিফ গোনে আল্লাহর সৃষ্টি করা যোগাযোগের প্রতিটি মাধ্যম। ইশারায় কথা বলা হাত, দেখিয়ে দেওয়া আঙুল, আর শ্রোতার অপেক্ষার মধ্যে কষ্ট করে শেষ করা ধীর একটি বাক্য: সবই ভেতরের কথা স্পষ্ট করে। আর সা'দী ও মুয়াসসার তো বায়ানকে এভাবেই বর্ণনা করেন।"
          },
          {
            "en": "What is left is how to spend it. If al-bayan is good and evil made plain, spend it by acting on what is already clear. If it is speech, give the Qur'an the first share of the tongue, and keep the rest for what is true. If it is understanding, hear another person out before answering. The verse asks for nothing in return; it only says that He taught. A gift that came as teaching can be thanked in kind, with a verse taught to a child or a letter written for a neighbour who cannot write.",
            "bn": "বাকি থাকে খরচের প্রশ্ন। বায়ান যদি হয় ভালো-মন্দ স্পষ্ট হওয়া, তবে যা স্পষ্ট হয়ে গেছে সে অনুযায়ী আমল করুন। বায়ান যদি হয় কথা, তবে জিহ্বার প্রথম ভাগটা দিন কুরআনকে, বাকিটা রাখুন সত্য কথার জন্য। আর যদি হয় বোঝা, তবে জবাব দেওয়ার আগে মানুষটির কথা শেষ পর্যন্ত শুনুন। আয়াতটি বিনিময়ে কিছু চায় না, শুধু বলে তিনি শিখিয়েছেন। শিক্ষা হয়ে যে দান এসেছে, তার শুকরিয়াও হতে পারে শিক্ষা দিয়ে: কোনো শিশুকে একটা আয়াত শিখিয়ে, কিংবা যে প্রতিবেশী লিখতে জানেন না তাঁর চিঠিটা লিখে দিয়ে।"
          }
        ]
      }
    ]
  },
  "55:5": {
    "sections": [
      {
        "h": {
          "en": "After Speech, the Sky",
          "bn": "কথার পরে আকাশ"
        },
        "p": [
          {
            "en": "Surat ar-Rahman opens with four short verses about what Allah gave from His mercy: He taught the Qur'an, created man and taught him al-bayan, clear expression (55:1 to 55:4). Then the gaze lifts. Ash-shamsu wa-l-qamaru bi-husban: the sun and the moon, by reckoning. The verse is three Arabic words, and none of them is a verb. It opens a run of things placed above and around us that the next verses continue: the star and the tree, the raised sky and the balance (55:6 and 55:7).",
            "bn": "সূরা আর-রাহমান শুরু হয় চারটি ছোট আয়াতে, যেখানে আল্লাহ নিজের রহমত থেকে কী দিয়েছেন তার কথা: তিনি কুরআন শিখিয়েছেন, মানুষ সৃষ্টি করেছেন, আর তাকে শিখিয়েছেন আল-বায়ান, অর্থাৎ স্পষ্ট করে মনের কথা প্রকাশ (৫৫:১ থেকে ৫৫:৪)। তারপর দৃষ্টি ওপরে ওঠে। আশ-শামসু ওয়াল-কামারু বিহুসবান: সূর্য ও চাঁদ, হিসাব মেনে। আরবিতে আয়াতটি মাত্র তিনটি শব্দের, আর তার একটিও ক্রিয়াপদ নয়। এখান থেকে শুরু হয় আমাদের মাথার ওপরের আর চারপাশের জিনিসগুলোর একটি ধারা, পরের আয়াতগুলো যা এগিয়ে নেয়: তারকা ও গাছ, সমুন্নত আকাশ আর মানদণ্ড (৫৫:৬ ও ৫৫:৭)।"
          },
          {
            "en": "As-Sa'di supplies what the three words leave unsaid. Allah created the sun and the moon and subjected them, so that they run by a fixed reckoning and an appointed measure. He gives the reason in the same breath: as a mercy to His servants and a care for them, so that their interests may be served by it, and so that they may know the number of years and the reckoning. The sky is not a change of subject. The verse belongs to the same list of mercies the surah's first word announced.",
            "bn": "তিনটি শব্দে যা বলা হয়নি, সা'দী তা পূরণ করে দেন। আল্লাহ সূর্য ও চাঁদ সৃষ্টি করেছেন এবং তাদের কাজে লাগিয়েছেন, ফলে তারা চলে নির্ধারিত হিসাব আর মাপা পরিমাণ মেনে। কারণটাও তিনি একই সঙ্গে বলেন: বান্দাদের প্রতি রহমত আর যত্ন হিসেবে, যাতে এর মাধ্যমে তাদের প্রয়োজন মেটে, আর তারা বছরের সংখ্যা ও হিসাব জানতে পারে। তাই আকাশের কথা এখানে প্রসঙ্গ বদল নয়। সূরার প্রথম শব্দটি যে রহমতের তালিকা শুরু করেছিল, আয়াতটি সেই তালিকারই অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "One Word, Two Forms",
          "bn": "এক শব্দ, দুই গঠন"
        },
        "p": [
          {
            "en": "Husban comes from the root h-s-b, to count. At-Tabari takes it as a verbal noun: one says hasabtuhu, I counted it, hisaban and husbanan, just as one says kafartuhu kufranan and ghafartuhu ghufranan. He then records that it has also been said to be the plural of hisab, as shuhban is the plural of shihab. Al-Qurtubi gives the same two options and names al-Akhfash for the plural, and al-Baghawi sets rukban, riders, beside shuhban as a second pattern of the same kind.",
            "bn": "হুসবান এসেছে হ-স-ব ধাতু থেকে, যার অর্থ গোনা। তাবারী একে ক্রিয়াবাচক বিশেষ্য ধরেন। আরবিতে বলা হয় হাসাবতুহু, আমি তা গুনলাম, আর তার বিশেষ্য হিসাবান ও হুসবানান, যেমন কাফারতুহু থেকে কুফরান আর গাফারতুহু থেকে গুফরান। তারপর তিনি উল্লেখ করেন, কেউ কেউ একে হিসাব শব্দের বহুবচনও বলেছেন, যেমন শিহাবের বহুবচন শুহবান। কুরতুবী একই দুটি সম্ভাবনা দেন এবং বহুবচনের মতটি আখফাশের নামে বলেন। বাগাভী শুহবানের পাশে রুকবান, অর্থাৎ আরোহীরা, শব্দটিও রাখেন একই ধাঁচের আরেক উদাহরণ হিসেবে।"
          },
          {
            "en": "Ma'arif al-Qur'an follows both forms to their meaning. Read as the verbal noun, the verse says that the two bodies on which human life depends run on fixed courses and perform their tasks regularly and punctually: the alternation of night and day, the change of seasons, the fixing of years and months. Read as a plural, it says that the sun and the moon each have reckonings of their own, each its own calculated course. Either way the word names a count that is kept, and the grammar only decides whether it is one count or many.",
            "bn": "মাআরিফুল কুরআন দুটি গঠনকেই তাদের অর্থ পর্যন্ত টেনে নেয়। ক্রিয়াবাচক বিশেষ্য ধরলে কথাটা দাঁড়ায় এমন: মানুষের গোটা জীবন যে দুটি জিনিসের ওপর নির্ভরশীল, তারা চলে নির্ধারিত পথে, আর নিয়ম মেনে, সময়মতো নিজেদের দায়িত্ব পালন করে। রাত-দিনের পালাবদল, ঋতুর পরিবর্তন, বছর ও মাসের নির্ধারণ তারই ফল। বহুবচন ধরলে অর্থ হয়, সূর্য ও চাঁদ দুটিরই আলাদা আলাদা হিসাব আছে, প্রত্যেকের আছে নিজস্ব মাপা পথ। যেভাবেই পড়া হোক, শব্দটি এমন এক গণনার নাম যা রক্ষা করা হয়। ব্যাকরণ শুধু ঠিক করে, গণনা একটি না অনেক।"
          },
          {
            "en": "Al-Qurtubi also records the word's wider range. Husban, he notes, can mean punishment and short arrows, a sense he says was treated at Surat al-Kahf, where its singular is husbana; and a husbana is also a small cushion, so that ghayr muhsab in a line he quotes means unpillowed, which he glosses as neither honoured nor shrouded. He lists these to show what the word can carry. None of the commentaries fetched for this verse reads the sun and the moon by any of them.",
            "bn": "কুরতুবী শব্দটির আরও বিস্তৃত অর্থও লিখে রাখেন। তিনি বলেন, হুসবান মানে শাস্তি হতে পারে, ছোট তিরও হতে পারে। এ অর্থের আলোচনা সূরা আল-কাহফে হয়ে গেছে, সেখানে এর একবচন হুসবানা। আবার হুসবানা মানে ছোট বালিশও। তাই তাঁর উদ্ধৃত এক কবিতার পঙক্তিতে গায়র মুহসাব মানে বালিশহীন, আর তিনি এর ব্যাখ্যা দেন এভাবে: যাকে সম্মানও করা হয়নি, কাফনও দেওয়া হয়নি। শব্দটি কী কী অর্থ বহন করতে পারে, তা দেখাতেই তিনি এগুলো তালিকায় রাখেন। এ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই সূর্য ও চাঁদকে এসব অর্থে পড়েনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Stations, Measure and a Millstone",
          "bn": "মনজিল, পরিমাপ আর যাঁতা"
        },
        "p": [
          {
            "en": "At-Tabari opens with the words: the people of interpretation differed. The first group read husban as reckoning and stations. From Ibn 'Abbas, through 'Ikrima, he relays: by reckoning and stations they are sent on their way; and through a second chain: they run by number and reckoning. Abu Malik said: by reckoning and stations. Qatada said: by reckoning and a term, and in another report, they run within a reckoning. Al-Qurtubi gathers Ibn 'Abbas, Qatada and Abu Malik into one line: they run by reckoning in stations they neither pass beyond nor swerve from.",
            "bn": "তাবারী শুরু করেন এই কথায়: তাফসীরবিদরা এখানে মতভেদ করেছেন। প্রথম দলটি হুসবান পড়েছেন হিসাব ও মনজিল অর্থে। ইকরিমার সূত্রে তিনি ইবন আব্বাস (রাঃ) থেকে আনেন: হিসাব ও মনজিল মেনে তাদের চালানো হয়। আরেক সূত্রে: তারা চলে সংখ্যা ও হিসাব মেনে। আবু মালিক বলেছেন: হিসাব ও মনজিল মেনে। কাতাদা বলেছেন: হিসাব ও নির্ধারিত মেয়াদ মেনে, আর আরেক বর্ণনায়, তারা চলে এক হিসাবের ভেতরে। কুরতুবী ইবন আব্বাস, কাতাদা ও আবু মালিককে একটি বাক্যে মেলান: তারা হিসাব মেনে এমন মনজিলে চলে, যা তারা পেরিয়ে যায় না, যা থেকে সরেও যায় না।"
          },
          {
            "en": "Two other readings follow in at-Tabari, each introduced as the view of others. Ad-Dahhak said: they run by a measure, bi-qadar. Mujahid, by several chains through Ibn Abi Najih, said: like the husban of a millstone. Al-Qurtubi explains the image: he means its pivot, so that the two turn as if around such a pivot. Al-Baghawi places Mujahid's saying first and the reading of reckoning and stations after it. The image of the millstone also appears in the commentaries on 36:40, where it explains a different word, falak, and the article on that verse treats it.",
            "bn": "তাবারীর কাছে এরপর আরও দুটি মত আসে, প্রতিটিই অন্যদের মত হিসেবে। দাহহাক বলেছেন: তারা চলে নির্দিষ্ট পরিমাপে, বিকাদার। মুজাহিদ, ইবন আবী নাজীহের মাধ্যমে কয়েকটি সূত্রে, বলেছেন: যাঁতার হুসবানের মতো। কুরতুবী ছবিটা খুলে বলেন। মুজাহিদ বোঝাচ্ছেন যাঁতার কেন্দ্রের খুঁটি, অর্থাৎ সূর্য ও চাঁদ যেন তেমনই এক খুঁটির চারপাশে ঘোরে। বাগাভী মুজাহিদের কথাটি আগে রাখেন, হিসাব ও মনজিলের মতটি তার পরে। যাঁতার এই উপমা ৩৬:৪০ আয়াতের তাফসীরেও আসে, তবে সেখানে তা আরেকটি শব্দের ব্যাখ্যা, ফালাক। সে আলোচনা ওই আয়াতের প্রবন্ধে আছে।"
          },
          {
            "en": "At-Tabari then chooses. The most correct of these sayings, he writes, is that the sun and the moon run by reckoning and stations, because husban is a verbal noun from hasabtuhu, I counted it. His reason is the word's form, not a preference among the early authorities. Ibn Kathir and the Muyassar give a plain sense close to his: the two run in succession by a precisely fixed reckoning that neither varies nor falters. Mujahid's image is not refuted in any of these texts; it is simply not the reading at-Tabari chose.",
            "bn": "এরপর তাবারী নিজের মত বেছে নেন। তিনি লেখেন, এসব মতের মধ্যে সবচেয়ে সঠিক হলো, সূর্য ও চাঁদ হিসাব ও মনজিল মেনে চলে। কারণ হুসবান এসেছে হাসাবতুহু থেকে, অর্থাৎ আমি তা গুনলাম, এটি তারই ক্রিয়াবাচক বিশেষ্য। তাঁর যুক্তি শব্দের গঠন, পূর্বসূরিদের কাউকে বেশি পছন্দ করা নয়। ইবন কাসীর ও মুয়াসসার তাঁর কাছাকাছি সরল অর্থ দেন: দুটি একের পর এক চলে নিখুঁতভাবে নির্ধারিত এক হিসাবে, যা বদলায় না, টলেও না। এসব লেখার কোথাও মুজাহিদের উপমা খণ্ডন করা হয়নি। শুধু তাবারী সেটি বেছে নেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Count We Live By",
          "bn": "যে হিসাবে আমরা বাঁচি"
        },
        "p": [
          {
            "en": "A different reading turns the word towards us. Ibn Zayd, in at-Tabari, said that by the two of them time and the passing years are reckoned. Were it not for night and day, the sun and the moon, no one would grasp how to count anything: if all time were night, how would anyone count, or if it were all day, how would anyone count? Al-Qurtubi and al-Baghawi report this from Ibn Zayd and Ibn Kaysan together, and al-Qurtubi spells out what is counted: times, terms and lifespans.",
            "bn": "আরেকটি মত শব্দটিকে আমাদের দিকে ফিরিয়ে আনে। তাবারীর বর্ণনায় ইবন যায়দ বলেছেন, এ দুটির সাহায্যেই সময় আর বয়ে চলা যুগের হিসাব রাখা হয়। রাত-দিন আর সূর্য-চাঁদ না থাকলে কেউ বুঝতেই পারত না কীভাবে কিছু গুনতে হয়। সব সময় যদি রাত হতো, কী দিয়ে গুনত? আর সবটাই যদি দিন হতো, তবেই বা কী দিয়ে গুনত? কুরতুবী ও বাগাভী কথাটি ইবন যায়দ ও ইবন কাইসান দুজনের নামে একসঙ্গে আনেন। কুরতুবী আরও খুলে বলেন কী গোনা হয়: সময়, মেয়াদ আর মানুষের আয়ু।"
          },
          {
            "en": "On this reading the reckoning is not only something the sun and the moon keep, but something they give. Ibn Kathir sets beside the verse another in which Allah made the sun and the moon husban: He is the Cleaver of daybreak, who made the night for rest, and the sun and the moon for reckoning; that is the measuring of the Almighty, the All-Knowing (6:96). As-Sa'di's closing words point the same way: so that the servants may know the number of years and the reckoning. Every calendar a person has used was read off that sky.",
            "bn": "এ মত অনুযায়ী হিসাবটা শুধু সূর্য ও চাঁদ নিজেরাই মেনে চলে না, তারা তা আমাদের হাতেও তুলে দেয়। ইবন কাসীর আয়াতটির পাশে আরেকটি আয়াত রাখেন, যেখানে আল্লাহ সূর্য ও চাঁদকে বানিয়েছেন হুসবান: তিনিই ভোরের উন্মেষকারী, রাতকে করেছেন বিশ্রামের সময়, আর সূর্য ও চাঁদকে হিসাবের মাধ্যম। এ হলো মহাপরাক্রমশালী, সর্বজ্ঞের নির্ধারণ (৬:৯৬)। সা'দীর শেষ কথাও একই দিকে ইঙ্গিত করে: যাতে বান্দারা বছরের সংখ্যা ও হিসাব জানতে পারে। মানুষ যত পঞ্জিকা ব্যবহার করেছে, সবই পড়ে নেওয়া হয়েছে ওই আকাশ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Term Like Ours",
          "bn": "আমাদের মতোই এক মেয়াদ"
        },
        "p": [
          {
            "en": "A further reading, which al-Qurtubi relays from as-Suddi, hears in husban the measuring of the two lights' own terms. They run to appointed terms like the terms of people, he said, and when their term comes they perish. Al-Qurtubi gives its counterpart in the Qur'an's words: kullun yajri li-ajalin musamma, each runs for a term appointed, a phrase that stands, among other places, in 13:2 beside the sun and the moon. Qatada's wording in at-Tabari, by reckoning and a term, already joins the two ideas.",
            "bn": "আরেকটি মত কুরতুবী আনেন সুদ্দী থেকে। এ মতে হুসবান মানে দুই আলোর নিজেদের মেয়াদের হিসাব। সুদ্দী বলেছেন, মানুষের যেমন নির্ধারিত মেয়াদ আছে, তারাও তেমনই নির্ধারিত মেয়াদ পর্যন্ত চলে, আর মেয়াদ ফুরালে তারা ধ্বংস হয়। কুরতুবী কুরআনের ভাষাতেই এর সমার্থক দেখান: কুল্লুন ইয়াজরি লিআজালিম মুসাম্মা, প্রত্যেকে চলে এক নির্দিষ্ট মেয়াদ পর্যন্ত। অন্যান্য জায়গার মধ্যে ১৩:২ আয়াতে সূর্য ও চাঁদের পাশেই কথাটি আছে। তাবারীর বর্ণনায় কাতাদার শব্দ, হিসাব ও মেয়াদ মেনে, দুটি ধারণাকে আগেই একসঙ্গে বেঁধে দেয়।"
          },
          {
            "en": "This reading changes how the sun looks. The steadiest thing a person sees is itself counted down. It has risen every morning of every life, and still it has a last morning written for it, as each of us has a last breath written. The reckoning that keeps it exact is the same reckoning that will close its account. A heart that grasps this stops treating the world's regularity as permanence, and starts treating each day it brings as one of a number Allah has fixed.",
            "bn": "এ মত সূর্যের দিকে তাকানোর চোখটাই বদলে দেয়। মানুষ যা দেখে তার মধ্যে সবচেয়ে স্থির জিনিসটিরও দিন গোনা চলছে। প্রতিটি জীবনের প্রতিটি সকালে সে উঠেছে, তবু তার জন্যও একটি শেষ সকাল লেখা আছে, যেমন আমাদের প্রত্যেকের জন্য লেখা আছে শেষ নিঃশ্বাস। যে হিসাব তাকে নিখুঁত রাখে, সেই হিসাবই একদিন তার খাতা বন্ধ করবে। যে মন এটা বোঝে, সে দুনিয়ার নিয়মিত চলাকে চিরস্থায়িত্ব ভাবা ছেড়ে দেয়। প্রতিটি দিনকে সে দেখে আল্লাহর নির্ধারিত, গোনা দিনগুলোর একটি হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Verb Went",
          "bn": "ক্রিয়াপদটি কোথায় গেল"
        },
        "p": [
          {
            "en": "The missing verb divided the grammarians, and at-Tabari records the dispute without naming them. Some said the predicate is implied: the sense is, they run by reckoning. Al-Qurtubi reads it this way too, glossing the verse as they run by a known reckoning and adding that the predicate was left unstated. Others rejected this outright and called it a mistake. For them bi-husban is itself the predicate: the sun and the moon are by reckoning. A verb, they argued, is dropped and left to be supplied only rarely in speech.",
            "bn": "অনুপস্থিত ক্রিয়াপদ নিয়ে ব্যাকরণবিদরা ভাগ হয়ে গিয়েছিলেন। তাবারী বিতর্কটি লিখে রাখেন, তবে কারও নাম বলেন না। কেউ কেউ বলেছেন, বিধেয় এখানে উহ্য, অর্থাৎ মূল কথা: তারা চলে হিসাব মেনে। কুরতুবীও এভাবেই পড়েন। তাঁর ব্যাখ্যায় আয়াতের অর্থ, তারা চলে এক জানা হিসাবে, আর তিনি যোগ করেন যে বিধেয়টি উহ্য রাখা হয়েছে। অন্যরা এ মত সরাসরি নাকচ করে একে ভুল বলেছেন। তাঁদের মতে বিহুসবান নিজেই বিধেয়: সূর্য ও চাঁদ হিসাবের অধীন। তাঁদের যুক্তি, কথার মধ্যে ক্রিয়াপদ বাদ দিয়ে উহ্য রাখা হয় কেবল কালেভদ্রে।"
          },
          {
            "en": "The second group made a further connection. Al-bayan, they said, bears on this: He taught him al-bayan, that the sun and the moon are by reckoning. On that reading 55:5 is not only the next favour in the list but the content of the one before it: what the newly taught speaker learns to say. At-Tabari reports both positions and does not settle between them here. Either way the two verses sit side by side: a creature given words, and a sky that keeps count.",
            "bn": "দ্বিতীয় দলটি আরও একটি সংযোগ টানেন। তাঁরা বলেন, আল-বায়ানের সঙ্গে এর সম্পর্ক এমন: তিনি তাকে বায়ান শিখিয়েছেন যে সূর্য ও চাঁদ হিসাবের অধীন। এ পাঠে ৫৫:৫ তালিকার পরের নিয়ামত মাত্র নয়, আগের আয়াতের নিয়ামতের বিষয়বস্তুও। সদ্য কথা শেখা মানুষ যা বলতে শেখে, এটি সেই কথা। তাবারী দুটি মতই উল্লেখ করেন, এখানে কোনোটির পক্ষে রায় দেন না। যেভাবেই পড়া হোক, দুটি আয়াত পাশাপাশি দাঁড়িয়ে: এক সৃষ্টি, যাকে ভাষা দেওয়া হয়েছে, আর এক আকাশ, যে হিসাব রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Lights That Also Bow",
          "bn": "যে আলোরাও সিজদা করে"
        },
        "p": [
          {
            "en": "The next verse reads: wa-n-najmu wa-sh-shajaru yasjudan, the najm and the trees prostrate (55:6). Ibn Kathir, commenting on the passage, reports that the scholars differed over najm. Ibn 'Abbas, in one report, took it as plants that lie along the ground, and Ibn Jarir preferred this; Mujahid, al-Hasan and Qatada took it as the star in the sky. Ibn Kathir calls the star the more evident sense and cites 22:18, where the sun, the moon, the stars and the trees are all named among those that prostrate to Allah.",
            "bn": "পরের আয়াত: ওয়ান-নাজমু ওয়াশ-শাজারু ইয়াসজুদান, নাজম ও গাছপালা সিজদা করে (৫৫:৬)। ইবন কাসীর এ অংশের আলোচনায় জানান, নাজম শব্দ নিয়ে আলিমরা মতভেদ করেছেন। একটি বর্ণনায় ইবন আব্বাস (রাঃ) একে মাটির ওপর বিছিয়ে থাকা লতাগুল্ম ধরেছেন, আর ইবন জারীর এ মতকেই অগ্রাধিকার দিয়েছেন। মুজাহিদ, হাসান ও কাতাদা ধরেছেন আকাশের তারকা। ইবন কাসীর তারকার অর্থটিকে বেশি স্পষ্ট বলেন, আর দলিল দেন ২২:১৮ আয়াত থেকে, যেখানে আল্লাহকে সিজদাকারীদের মধ্যে সূর্য, চাঁদ, তারকারাজি ও গাছপালা সবার নাম আছে।"
          },
          {
            "en": "Read together, the two verses show the reckoning from the inside. The sun and the moon keep their count, and the same sun and moon are named among those that prostrate. Their exactness is their obedience. Ma'arif al-Qur'an adds a comparison of its own: human machines, however strong, break down and need servicing and repair, while this divine order needs none. Neither the sun overtakes the moon nor the moon outstrips the sun; each moves in its own course.",
            "bn": "দুটি আয়াত একসঙ্গে পড়লে হিসাবটাকে ভেতর থেকে দেখা যায়। সূর্য ও চাঁদ নিজেদের গণনা রক্ষা করে, আবার সেই সূর্য ও চাঁদের নামই আছে সিজদাকারীদের তালিকায়। তাদের নির্ভুলতাই তাদের আনুগত্য। মাআরিফুল কুরআন নিজের পক্ষ থেকে একটি তুলনা যোগ করে। মানুষের তৈরি যন্ত্র যত মজবুতই হোক, বিকল হয়, তার দেখভাল আর মেরামত লাগে। অথচ আল্লাহর এই ব্যবস্থার কোনো মেরামত লাগে না। সূর্য চাঁদকে ধরে ফেলে না, চাঁদও সূর্যকে ছাড়িয়ে যায় না। প্রত্যেকে চলে নিজের পথে।"
          }
        ]
      },
      {
        "h": {
          "en": "Signs, Never Omens",
          "bn": "নিদর্শন, অশুভ লক্ষণ নয়"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it. Ibn Kathir does relay, through Ibn Abi Hatim, a saying of 'Ikrima about the sun's light, but it is a Successor's words, not the Prophet's ﷺ, and it is left aside here. A general narration, not attached to this verse, speaks to the same sky. Al-Bukhari records in his Sahih (1042) from Ibn 'Umar (RA) that the Prophet ﷺ said: \"The sun and the moon do not eclipse because of the death or life (i.e. birth) of someone but they are two signs amongst the signs of Allah. When you see them offer the prayer.\"",
            "bn": "এ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। ইবন কাসীর ইবন আবী হাতিমের সূত্রে সূর্যের আলো নিয়ে ইকরিমার একটি উক্তি আনেন বটে, তবে তা একজন তাবেয়ীর কথা, নবী ﷺ-এর নয়, তাই এখানে তা রাখা হয়নি। একটি সাধারণ হাদীস, যা এ আয়াতের সঙ্গে যুক্ত নয়, একই আকাশের কথা বলে। বুখারী তাঁর সহীহ গ্রন্থে (১০৪২) ইবন উমর (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: \"সূর্য ও চাঁদের গ্রহণ কারও মৃত্যু বা জন্মের কারণে হয় না, বরং এ দুটি আল্লাহর নিদর্শনগুলোর মধ্যে দুটি নিদর্শন। যখন তোমরা তা দেখবে, নামাজ পড়বে।\""
          },
          {
            "en": "The narration sets the two lights where the verse sets them. Their movements answer to Allah's reckoning, not to the fortunes of any person, and the right response to them, ordinary or startling, is to turn to Him. A world run by reckoning leaves no room for omens read in the sky, and no reason to fear it. What it asks of the one watching is prayer and thanks.",
            "bn": "হাদীসটি দুই আলোকে ঠিক সেখানেই রাখে, যেখানে আয়াত তাদের রেখেছে। তাদের চলাফেরা আল্লাহর হিসাব মেনে চলে, কোনো মানুষের ভাগ্যের ওঠানামা মেনে নয়। তারা সাধারণ নিয়মে চলুক বা চমকে দিক, তাদের দেখে করণীয় একটাই: তাঁর দিকে ফেরা। যে জগৎ হিসাব মেনে চলে, সেখানে আকাশ দেখে অশুভ লক্ষণ পড়ার কোনো জায়গা নেই, তাকে ভয় পাওয়ারও কারণ নেই। যে তাকিয়ে দেখে, তার কাছে এ আকাশ চায় নামাজ আর শুকরিয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Keeping Hours, Giving Thanks",
          "bn": "সময় রক্ষা, শুকরিয়া আদায়"
        },
        "p": [
          {
            "en": "The verse's lesson runs in three steps. First, order: the sky we were born under keeps its count without a single lapse, and a believer's day, set by that same sun's rising, height and setting, is meant to have an order of its own. Second, time: if the sun and the moon run to a term, so do we, and the hours they hand out are counted. Third, gratitude: as-Sa'di called all this a mercy and a care for the servants, and a mercy is answered with thanks.",
            "bn": "আয়াতের শিক্ষা তিনটি ধাপে। প্রথম ধাপ শৃঙ্খলা। যে আকাশের নিচে আমরা জন্মেছি, তা একবারও এদিক-ওদিক না করে নিজের হিসাব রক্ষা করে। মুমিনের দিনও সেই সূর্যের উদয়, মধ্যগগন আর অস্তের সঙ্গে বাঁধা, তাই তার দিনেরও নিজস্ব শৃঙ্খলা থাকার কথা। দ্বিতীয় ধাপ সময়। সূর্য ও চাঁদ যদি নির্দিষ্ট মেয়াদ পর্যন্ত চলে, আমরাও তাই, আর তারা যে প্রহরগুলো দেয় তা গোনা। তৃতীয় ধাপ শুকরিয়া। সা'দী এসবকে বলেছেন বান্দাদের প্রতি রহমত ও যত্ন, আর রহমতের জবাব শুকরিয়া।"
          },
          {
            "en": "So the verse can be carried into an ordinary day. When the light changes at dawn, the prayer whose time it marks can be met on time. When a new month's crescent appears, its count can be begun with remembrance. And when a year is added to one's age, it can be weighed for what it held. The sun and the moon have kept their appointments for every life before ours. It remains for us to keep ours.",
            "bn": "তাই আয়াতটিকে সাধারণ একটি দিনের ভেতরেও বয়ে নেওয়া যায়। ভোরে আলো বদলালে, যে নামাজের ওয়াক্ত তা জানিয়ে দেয়, তা সময়মতো আদায় করা যায়। নতুন মাসের চাঁদ উঠলে তার গণনা শুরু করা যায় আল্লাহর জিকিরে। আর বয়সে একটি বছর যোগ হলে ভেবে দেখা যায়, বছরটিতে কী ছিল। আমাদের আগের প্রতিটি জীবনের জন্য সূর্য ও চাঁদ নিজেদের নির্ধারিত সময় রক্ষা করেছে। এখন বাকি আমাদের নিজেদের সময়গুলো রক্ষা করা।"
          }
        ]
      }
    ]
  },
  "55:6": {
    "sections": [
      {
        "h": {
          "en": "After the Reckoning, a Bowing",
          "bn": "হিসাবের পরে সিজদা"
        },
        "p": [
          {
            "en": "Wa-n-najmu wa-sh-shajaru yasjudan: and the najm and the trees prostrate. The verse is three Arabic words, and it follows three others, about the sun and the moon, that have no verb at all (55:5). Here there is a verb, and it comes last. The listener hears first who is meant and only then what they do. To whom they prostrate is left unsaid, and at-Tabari, as-Sa'di and the Muyassar all supply it: to Allah, their Lord.",
            "bn": "ওয়ান-নাজমু ওয়াশ-শাজারু ইয়াসজুদান: আর নাজম ও গাছপালা সিজদা করে। আরবিতে আয়াতটি তিন শব্দের। ঠিক আগের আয়াতেও তিন শব্দ, সূর্য ও চাঁদ নিয়ে, তবে সেখানে কোনো ক্রিয়াই নেই (৫৫:৫)। এখানে ক্রিয়া আছে, আর তা এসেছে সবার শেষে। শ্রোতা আগে শোনেন কাদের কথা হচ্ছে, তারপর শোনেন তারা কী করে। কাকে সিজদা করে, আয়াতে তা বলা নেই। তাবারী, সা'দী ও মুয়াসসার তিনজনই তা জানিয়ে দেন: আল্লাহকে, তাদের রবকে।"
          },
          {
            "en": "The surah is still counting what comes from the Most Merciful, and in the next verse it will raise the sky and set down the balance (55:7). Two questions meet a reader here. What is the najm? And how does such a thing, or a tree, prostrate? The commentators differ over both. This page gives their answers under the names of those who held them, and it adds no choice of its own.",
            "bn": "সূরাটি তখনো পরম দয়াময়ের দান গুনে চলেছে। পরের আয়াতেই আসবে উঁচু করা আকাশ আর স্থাপন করা মানদণ্ডের কথা (৫৫:৭)। এখানে পাঠকের সামনে দুটি প্রশ্ন দাঁড়ায়। নাজম কী? আর এমন কিছু, কিংবা একটা গাছ, সিজদা করে কীভাবে? দুই প্রশ্নেই তাফসীরকারদের মত আলাদা। যাঁর যে জবাব, এ পাতায় তা তাঁর নামেই থাকল। নিজের তরফ থেকে কোনো বাছাই এখানে যোগ করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Plant Without a Stem",
          "bn": "যে উদ্ভিদের কাণ্ড নেই"
        },
        "p": [
          {
            "en": "At-Tabari begins with what is agreed: shajar is whatever stands on a stem. The dispute is over najm. Some took it as a plant, whatever comes up from the earth and spreads over it without a stem, such as herbs. He brings Ibn 'Abbas (RA), what is spread over the earth; Sa'id, everything that goes along the ground as a covering; as-Suddi, the plants of the earth; and Sufyan, that which has no stem. Ibn Kathir has the same list with fuller names, Sa'id ibn Jubayr and Sufyan ath-Thawri.",
            "bn": "তাবারী শুরু করেন যেখানে সবাই একমত সেখান থেকে: যা কাণ্ডের ওপর দাঁড়ায় তা-ই শাজার। মতভেদ নাজম নিয়ে। একদল একে উদ্ভিদ ধরেছেন, যা মাটি ফুঁড়ে ওঠে আর কাণ্ড ছাড়াই মাটির ওপর ছড়িয়ে যায়, যেমন শাকপাতা। তিনি ইবন আব্বাস (রাঃ)-এর কথা আনেন: যা মাটির ওপর বিছানো থাকে। সাঈদ বলেন, যা কিছু বিছানার মতো মাটির সঙ্গে চলে। সুদ্দী বলেন, জমিনের উদ্ভিদ। সুফিয়ান বলেন, যার কাণ্ড নেই। ইবন কাসীরের তালিকাও এটাই, নামগুলো শুধু আরও পুরো: সাঈদ ইবন জুবাইর ও সুফিয়ান সাওরী।"
          },
          {
            "en": "Al-Qurtubi reports the same from Ibn 'Abbas (RA) and others, and derives the word from najama, yanjumu: a thing appeared and came up. He supports the plant with poetry. Ibn 'Abbas, he says, recited a line of Safwan ibn Asad at-Tamimi in which a kindred verb is used of a wide plain and its thorn trees. Then comes Zuhayr, describing water \"crowned with the roots of the najm\" (our translation) and woven by the south wind. A star has no roots, so in that line the word can only be something growing.",
            "bn": "কুরতুবীও ইবন আব্বাস (রাঃ) ও অন্যদের থেকে একই অর্থ আনেন। শব্দটির মূল তিনি দেখান নাজামা, ইয়ানজুমু ক্রিয়ায়: কোনো কিছু প্রকাশ পেল, উঠে এল। উদ্ভিদ অর্থের পক্ষে তিনি কবিতাও আনেন। তাঁর বর্ণনায় ইবন আব্বাস সাফওয়ান ইবন আসাদ তামীমীর একটি চরণ আবৃত্তি করেছিলেন, যেখানে একই মূলের এক ক্রিয়া এসেছে বিস্তীর্ণ এক প্রান্তর আর তার কাঁটাগাছ নিয়ে। এরপর আসেন যুহাইর। তিনি এমন পানির কথা বলেন যা \"নাজমের শিকড়ে মুকুট পরা\" (আমাদের অনুবাদ), যাকে বুনে দেয় দখিনা বাতাস। তারার তো শিকড় থাকে না। কাজেই ওই চরণে শব্দটির মানে মাটিতে জন্মানো কিছুই হতে পারে।"
          },
          {
            "en": "Al-Baghawi gives this meaning first: najm is a plant that has no stem, and shajar is what has a stem and remains through the winter. Ma'arif al-Qur'an mentions only this meaning. For it, najm is plants having no stem, and shajar is any tree with a trunk, twigs and branches. Read so, the verse looks down and then up a little: from what lies flat on the soil to what rises above it, with the whole green earth between the two words.",
            "bn": "বাগাভী এ অর্থটিই আগে দেন: নাজম হলো কাণ্ডহীন উদ্ভিদ, আর শাজার হলো যার কাণ্ড আছে এবং যা শীতেও টিকে থাকে। মাআরিফুল কুরআন শুধু এ অর্থটিরই উল্লেখ করে। তার কাছে নাজম মানে কাণ্ড ছাড়া উদ্ভিদ, আর শাজার মানে গুঁড়ি ও ডালপালাওয়ালা যেকোনো গাছ। এভাবে পড়লে আয়াতের দৃষ্টি প্রথমে নিচে, তারপর একটু ওপরে। মাটিতে লেপটে থাকা লতা থেকে মাথা তোলা গাছ, দুই শব্দের মাঝে জমিনের সবটুকু সবুজ।"
          }
        ]
      },
      {
        "h": {
          "en": "Or the Star Overhead",
          "bn": "নাকি মাথার ওপরের তারা"
        },
        "p": [
          {
            "en": "The second group looked up. At-Tabari gives Mujahid, through Ibn Abi Najih: the star of the sky. He gives the same from Qatada, and from al-Hasan through Qatada. Al-Qurtubi names al-Hasan and Mujahid for it, and al-Baghawi quotes Mujahid: the najm is the kawkab, the heavenly body. As-Sa'di mentions no other meaning. He writes simply, the stars of the sky and the trees of the earth, so that in his gloss the two words stand for the two places.",
            "bn": "দ্বিতীয় দলের চোখ আকাশে। তাবারী ইবন আবী নাজীহের সূত্রে মুজাহিদের কথা আনেন: আকাশের তারা। কাতাদা থেকেও তিনি এটাই আনেন, আর কাতাদার সূত্রে হাসান থেকেও। কুরতুবী এ মতে হাসান ও মুজাহিদের নাম নেন। বাগাভী মুজাহিদকে উদ্ধৃত করেন: নাজম হলো কাওকাব, মানে নক্ষত্র। সা'দী অন্য কোনো অর্থের কথা তোলেনই না। তিনি সোজা লেখেন, আকাশের তারাগুলো আর জমিনের গাছপালা। তাঁর ব্যাখ্যায় দুটি শব্দ তাই দুটি জায়গার হয়ে দাঁড়ায়।"
          },
          {
            "en": "The noun is singular, yet as-Sa'di and the Muyassar both write stars. Al-Qurtubi closes his note with a line of verse, quoted from Muhammad ibn Yazid, in which one najm stands for many. The reflection on 53:1 tells of a line about a night of counting stars, and explains how the same root, coming up, gave the star its name. So the word alone does not decide the matter. A shoot comes up, and a star comes up, and Arabic calls each of them najm.",
            "bn": "শব্দটি একবচন, অথচ সা'দী ও মুয়াসসার দুজনেই লেখেন তারাগুলো। কুরতুবী তাঁর আলোচনা শেষ করেন মুহাম্মাদ ইবন ইয়াযীদের আবৃত্তি করা এক চরণ দিয়ে, যেখানে এক নাজম মানে অনেক তারা। রাতভর তারা গোনার এক চরণের কথা আছে ৫৩:১ আয়াতের আলোচনায়। একই মূল, মানে উঠে আসা, কীভাবে তারার নাম হলো তা-ও সেখানে বলা আছে। তাই শুধু শব্দ দেখে ফয়সালা হয় না। অঙ্কুর উঠে আসে, তারাও উঠে আসে, আর আরবি দুটিকেই বলে নাজম।"
          }
        ]
      },
      {
        "h": {
          "en": "One Listens Near, One Far",
          "bn": "কেউ শোনেন কাছে, কেউ দূরে"
        },
        "p": [
          {
            "en": "At-Tabari chooses the plant, and his reason is the word standing next to it. The trees are joined to the najm, so the likelier sense is that what stands on a stem and what does not stand on a stem both prostrate to Allah. He then says what this amounts to: all things, in their different forms, prostrate to Him from among His creation. That, he judges, is closer to the meaning of the sentence than anything else.",
            "bn": "তাবারী বেছে নেন উদ্ভিদকে। তাঁর যুক্তি পাশের শব্দটি। নাজমের সঙ্গে জুড়ে দেওয়া হয়েছে গাছকে। কাজেই বেশি মানানসই অর্থ হলো, যা কাণ্ডে ভর দিয়ে দাঁড়ায় আর যা দাঁড়ায় না, দুটিই আল্লাহকে সিজদা করে। এতে কী দাঁড়াল, তা-ও তিনি বলে দেন: আল্লাহর সৃষ্টির সব জিনিস, যার গড়ন যেমনই হোক, তাঁকে সিজদা করে। তাঁর বিচারে বাক্যটির অর্থের সঙ্গে এটাই সবচেয়ে বেশি মেলে।"
          },
          {
            "en": "Ibn Kathir reports that choice, asks Allah's mercy on the one who made it, and then leans the other way. The star, he says, is the more evident sense, and Allah knows best. His witness is another verse, 22:18, where the stars and the trees are both named among those that prostrate. One scholar listens to the neighbouring word, the other to a parallel passage. The Muyassar keeps both doors open: the stars in the sky, or the stemless plant that comes up from the earth.",
            "bn": "ইবন কাসীর এ পছন্দের কথা জানান, যিনি বেছেছেন তাঁর জন্য রহমতের দোয়া করেন, তারপর নিজে ঝোঁকেন অন্য দিকে। তাঁর কথায়, তারার অর্থটিই বেশি স্পষ্ট, আর আল্লাহই ভালো জানেন। তাঁর সাক্ষী আরেকটি আয়াত, ২২:১৮, যেখানে সিজদাকারীদের মধ্যে তারা ও গাছ দুয়েরই নাম আছে। একজন কান পাতেন পাশের শব্দে, অন্যজন একই রকম আরেক আয়াতে। মুয়াসসার দুটি দরজাই খোলা রাখে: আকাশের তারা, অথবা মাটি থেকে ওঠা কাণ্ডহীন উদ্ভিদ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Shade That Turns With Them",
          "bn": "সঙ্গে সঙ্গে ঘোরে যে ছায়া"
        },
        "p": [
          {
            "en": "How, then, do they prostrate? At-Tabari answers that the prostration of their shadows is meant, and cites 13:15, where shadows bow in the mornings and the late afternoons. He brings Abu Razin and Sa'id, who both said that their shadow is their prostration. Al-Qurtubi gives this from ad-Dahhak, and az-Zajjaj in nearly the same terms: it is the turning of the shade along with them. Al-Baghawi agrees. He and az-Zajjaj both point to 16:48, on shadows that incline.",
            "bn": "তাহলে সিজদাটা হয় কীভাবে? তাবারীর জবাব, এখানে তাদের ছায়ার সিজদা বোঝানো হয়েছে। তিনি ১৩:১৫ আয়াত আনেন, যেখানে সকালে ও বিকেলে ছায়ারা নত হয়। সঙ্গে আনেন আবু রাযীন ও সাঈদের কথা। দুজনেই বলেছেন, তাদের ছায়াই তাদের সিজদা। কুরতুবী এ কথা আনেন দাহহাক থেকে, আর যাজ্জাজ থেকে প্রায় একই ভাষায়: সিজদা হলো তাদের সঙ্গে ছায়ার ঘুরে যাওয়া। বাগাভীও একমত। তিনি ও যাজ্জাজ দুজনেই ইশারা করেন ১৬:৪৮ আয়াতের দিকে, যেখানে ছায়ার হেলে পড়ার কথা আছে।"
          },
          {
            "en": "Al-Farra' puts the movement in the plants themselves. Their prostration, in al-Qurtubi's report, is that they face the sun when it rises and then lean with it until the shade breaks. Whether the shadow bows or the thing that casts it is an old question, and the reflections on 16:48 and 13:15 set out who said what. On this verse the two answers stand together in one passage of al-Qurtubi, and he does not rank them.",
            "bn": "ফাররা নড়াচড়াটা দেখেন খোদ উদ্ভিদের মধ্যে। কুরতুবীর বর্ণনায় তাঁর কথা হলো, তাদের সিজদা মানে সূর্য উঠলে গাছগুলো তার দিকে মুখ করে, তারপর তার সঙ্গে হেলতে থাকে, যতক্ষণ না ছায়া ভেঙে আসে। সিজদা করে ছায়া, নাকি ছায়া যার সে, প্রশ্নটা পুরোনো। কে কী বলেছেন, তা আছে ১৬:৪৮ ও ১৩:১৫ আয়াতের আলোচনায়। এ আয়াতে কুরতুবী দুটি জবাবই একই জায়গায় পাশাপাশি রাখেন, কোনোটিকে আগে-পিছে করেন না।"
          },
          {
            "en": "Mujahid's answer has come down in three forms. In at-Tabari he says that they prostrate morning and evening. In al-Qurtubi the star's prostration is the turning of its shadow, and al-Mahdawi is cited there for the statement that at-Tabari chose this. In al-Baghawi it is the star's rising. At-Tabari's own pages do choose the shadow, though for him the najm is a plant. None of the commentaries read here tries to fit the three together, and they are left here as they were handed down.",
            "bn": "মুজাহিদের জবাব পৌঁছেছে তিন রকমে। তাবারীতে তিনি বলেন, দুটিই সকালে ও সন্ধ্যায় সিজদা করে। কুরতুবীতে তারার সিজদা হলো তার ছায়ার ঘোরা, আর সেখানে মাহদাভীর বরাতে বলা আছে যে তাবারীর পছন্দও এটি। বাগাভীতে সিজদা মানে তারার উদয়। তাবারীর নিজের কিতাবে ছায়ার কথাই বেছে নেওয়া আছে, তবে তাঁর কাছে নাজম হলো উদ্ভিদ। এখানে পড়া কোনো তাফসীর তিনটি কথা মেলানোর চেষ্টা করেনি। যেভাবে এসেছে, সেভাবেই এখানে রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Surrender Is the Root Sense",
          "bn": "সিজদার গোড়ায় আত্মসমর্পণ"
        },
        "p": [
          {
            "en": "Other answers do not look for a movement. An-Nahhas, in al-Qurtubi, goes back to the language: sujud at its root is surrender and yielding to Allah. From everything lifeless it is surrender to His command; from living creatures it is that too, and it can also be the prostration of prayer. Al-Qurtubi relays from al-Qushayri that sujud is humility, and that what is meant here is the marks of having been brought into being. To be made, on that view, is already to be bowed.",
            "bn": "অন্য কিছু জবাব কোনো নড়াচড়া খোঁজে না। কুরতুবীর বর্ণনায় নাহহাস ফিরে যান ভাষার কাছে। সিজদার মূল অর্থ আল্লাহর কাছে আত্মসমর্পণ, তাঁকে মেনে নেওয়া। প্রাণহীন সবকিছুর সিজদা হলো তাঁর হুকুমের কাছে নিজেকে সঁপে দেওয়া। প্রাণীর বেলায়ও তা-ই, তবে তাদের ক্ষেত্রে নামাযের সিজদাও হতে পারে। কুশাইরী থেকে কুরতুবী আনেন, সিজদা মানে বিনয়, আর এখানে বোঝানো হয়েছে সৃষ্ট হওয়ার চিহ্নগুলো। এ মতে, যাকে সৃষ্টি করা হয়েছে সে তো নত হয়েই আছে।"
          },
          {
            "en": "As-Sa'di and the Muyassar use warmer verbs. Stars and trees know their Lord, they write, and prostrate to Him, and yield to the work He has given them for the good and the benefit of His servants. Ma'arif al-Qur'an describes that work: every tree, plant and creeper, with its leaves and fruits, has an assigned task for mankind and does not stray from it. It calls this an obedience without choice, unlike that of humans and jinn. The reflection on 22:18 sets out those two kinds.",
            "bn": "সা'দী ও মুয়াসসারের ভাষায় উষ্ণতা বেশি। তাঁরা লেখেন, তারা ও গাছপালা তাদের রবকে চেনে, তাঁকে সিজদা করে, আর তাঁর বান্দাদের কল্যাণ ও উপকারের জন্য যে কাজে তিনি তাদের লাগিয়েছেন তা মেনে নেয়। কাজটা কী, মাআরিফুল কুরআন তা বলে। প্রতিটি গাছ, চারা ও লতা, পাতা আর ফলসহ, মানুষের উপকারে একটি নির্দিষ্ট দায়িত্ব পেয়েছে, আর তা থেকে একটুও সরে না। মাআরিফ একে বলে এমন আনুগত্য যাতে বেছে নেওয়ার সুযোগ নেই। মানুষ ও জিনের আনুগত্য আলাদা। এই দুই রকমের কথা ২২:১৮ আয়াতের আলোচনায় আছে।"
          },
          {
            "en": "A further pair of answers comes through al-Mawardi, in al-Qurtubi, with no name attached: the star prostrates by setting, and the tree in that its fruit can be picked. Here the two bow in two different ways, and the tree's way is something people can taste. It sits well in a surah that is counting favours and will soon name fruit and date palms (55:11). That link is this page's own remark; al-Qurtubi only hands on the saying.",
            "bn": "আরেক জোড়া জবাব কুরতুবী আনেন মাওয়ার্দীর সূত্রে, কারও নাম ছাড়াই: তারার সিজদা তার অস্ত যাওয়া, আর গাছের সিজদা হলো, তার ফল পেড়ে নেওয়া যায়। এখানে দুজনের নত হওয়ার ধরন দুই রকম, আর গাছেরটা মানুষ মুখে দিয়ে স্বাদ নিতে পারে। যে সূরা নিয়ামত গুনছে আর একটু পরেই ফল ও খেজুরগাছের নাম নেবে (৫৫:১১), তার সঙ্গে কথাটা ভালোই মানায়। এ যোগসূত্র অবশ্য এ পাতার নিজের মন্তব্য। কুরতুবী শুধু উক্তিটি পৌঁছে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What Bows Cannot Be Worshipped",
          "bn": "যে নিজেই নত, সে উপাস্য নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a saying that draws a conclusion from the verse: all of this is subjected to Allah, so do not worship the star, as some people worshipped stars and many worshipped trees. What is itself prostrating cannot be the one prostrated to. The warning is about an act, and it is addressed to whoever hears it. The verse names no people, and it licenses no contempt or harm towards any living person or community.",
            "bn": "কুরতুবী একটি উক্তি এনেছেন, যা আয়াতটি থেকে একটি সিদ্ধান্ত টানে: এ সবই আল্লাহর অধীন, কাজেই তারার উপাসনা কোরো না, যেমন কিছু লোক তারার উপাসনা করেছে আর অনেকে করেছে গাছের। যে নিজেই সিজদায়, তাকে সিজদা করা চলে না। সতর্কবাণীটি একটি কাজ নিয়ে, আর যে শোনে তাকেই বলা। আয়াতে কোনো জাতির নাম নেই। জীবিত কোনো মানুষ বা সম্প্রদায়কে তুচ্ছ করার বা ক্ষতি করার কোনো অনুমতিও আয়াতটি দেয় না।"
          },
          {
            "en": "Qatada widens the point, in at-Tabari's report on this verse: whatever Allah has sent down from the sky of His creation, He has made it serve Him, willingly or unwillingly. At-Tabari gives the same from al-Hasan. Both men took the najm to be the star, yet the sentence reaches past any single star. Whichever meaning of the word a reader holds, the thing named is a servant, and looking at it with wonder should lead on to the One it serves.",
            "bn": "এ আয়াতে তাবারীর আনা বর্ণনায় কাতাদা কথাটা আরও বড় করেন: আল্লাহ তাঁর সৃষ্টির যা কিছু আকাশ থেকে নামিয়েছেন, তাকেই তাঁর বান্দা বানিয়েছেন, সে খুশিতে হোক বা অনিচ্ছায়। হাসান থেকেও তাবারী একই কথা আনেন। দুজনেই নাজম বলতে তারা বুঝেছেন, তবু কথাটা কোনো একটি তারায় আটকে থাকে না। পাঠক শব্দটির যে অর্থই নিন, যার নাম নেওয়া হলো সে একজন বান্দা। তাকে দেখে মুগ্ধ হলে সেই মুগ্ধতার পৌঁছানোর কথা তাঁর কাছে, যাঁর সে বান্দা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Dual Verb for Two Crowds",
          "bn": "দুই দলের জন্য দ্বিবচন"
        },
        "p": [
          {
            "en": "Yasjudan is dual: the two of them prostrate. At-Tabari passes on a note about this, since each noun stands for a whole crowd. Al-Farra' said that when the Arabs join two groups that are not people, such as lote trees and palms, they give them one singular verb, and that this is most of their speech, while the dual is allowed. The verse uses the dual. A little later the surah will turn to two listeners and ask them, in the dual, which favour they deny (55:13).",
            "bn": "ইয়াসজুদান দ্বিবচন: তারা দুজন সিজদা করে। অথচ দুটি শব্দের প্রতিটিই পুরো একটি দলকে বোঝায়। তাবারী তাই এ নিয়ে একটি কথা পৌঁছে দেন। ফাররা বলেছেন, মানুষ নয় এমন দুটি দলকে আরবরা যখন একসঙ্গে জোড়ে, যেমন কুলগাছ ও খেজুরগাছ, তখন দুটির জন্য একবচনের একটি ক্রিয়াই আনে। তাদের বেশির ভাগ কথা এ রকমই, তবে দ্বিবচনও চলে। আয়াতে এসেছে দ্বিবচন। একটু পরেই সূরাটি দুই শ্রোতার দিকে ফিরবে, আর দ্বিবচনেই জিজ্ঞেস করবে, কোন নিয়ামত তারা অস্বীকার করে (৫৫:১৩)।"
          }
        ]
      },
      {
        "h": {
          "en": "Trees That Answer a Pilgrim",
          "bn": "হাজীর ডাকে গাছের সাড়া"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a hadith of the Prophet ﷺ to this verse. A general narration, not spoken about it, also sets trees beside a worshipper. On the pilgrim's call of labbayk, Ibn Majah (2921) records from Sahl ibn Sa'd (RA) that the Messenger of Allah ﷺ said: \"There is no (pilgrim) who recites the Talbiyah but that which is to his right and left also recites it, rocks and trees and hills, to the farthest ends of the earth in each direction, from here and from there.\" Ibn Majah gives no grading with it.",
            "bn": "এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস জুড়ে দেয়নি। একটি সাধারণ বর্ণনা আছে, এ আয়াত নিয়ে বলা নয়, তবে সেখানেও ইবাদতকারীর পাশে গাছের কথা আসে। হাজীদের লাব্বাইক ডাক নিয়ে ইবন মাজাহ (২৯২১) সাহল ইবন সা'দ (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: \"যে কেউ তালবিয়া পাঠ করে, তার ডানে ও বাঁয়ে যত পাথর, গাছ ও মাটির ঢেলা আছে সবই তালবিয়া পাঠ করে, এদিকে ও ওদিকে জমিনের শেষ সীমা পর্যন্ত।\" (আমাদের অনুবাদ) ইবন মাজাহ এর সঙ্গে কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "Plants and trees, as Ma'arif al-Qur'an puts it, obey without a choice. A human being has been given that choice, and can use it today. At the next prayer, stay in sujud a little longer than habit allows, and remember that the forehead on the ground has company. The reflection on 96:19 carries the narration on how near a servant is in that posture. Then, on the way home, let the first tree you pass turn your tongue to praising the Lord you both serve.",
            "bn": "মাআরিফুল কুরআনের ভাষায়, গাছপালার আনুগত্যে বেছে নেওয়ার সুযোগ নেই। মানুষকে সে সুযোগ দেওয়া হয়েছে, আর তা আজই কাজে লাগানো যায়। পরের নামাযে সিজদায় অভ্যাসের চেয়ে একটু বেশি সময় থাকুন। মনে রাখুন, মাটিতে রাখা কপালটি একা নয়। ওই অবস্থায় বান্দা তার রবের কত কাছে থাকে, সে বর্ণনা আছে ৯৬:১৯ আয়াতের আলোচনায়। তারপর ঘরে ফেরার পথে প্রথম যে গাছটি চোখে পড়ে, তাকে দেখে জিহ্বায় আনুন সেই রবের প্রশংসা, যাঁর বান্দা আপনারা দুজনেই।"
          }
        ]
      }
    ]
  },
  "55:7": {
    "sections": [
      {
        "h": {
          "en": "Two Verbs in Four Words",
          "bn": "চার শব্দে দুটি কাজ"
        },
        "p": [
          {
            "en": "Surah ar-Rahman has been naming favours one after another: the Qur'an taught, the human being created, clear speech given to him, the sun and the moon running by a reckoning, an-najm and the trees bowing down. Then comes 55:7, four words in Arabic: wa-s-sama'a rafa'aha wa-wada'a l-mizan, and the sky He raised, and He set down the balance. There are two verbs and two acts, one reaching upward and one reaching down. The verse gives no reason of its own; the verses after it carry the purpose.",
            "bn": "সূরা আর-রহমান একের পর এক নিয়ামতের নাম নিয়ে চলেছে। কুরআন শেখানো হয়েছে, মানুষ সৃষ্টি হয়েছে, তাকে দেওয়া হয়েছে স্পষ্ট করে কথা বলার ক্ষমতা। সূর্য আর চাঁদ চলছে হিসাব মেনে, আন-নাজম আর গাছপালা সিজদায় নত। তারপর আসে ৫৫:৭, আরবিতে মাত্র চারটি শব্দ: ওয়াস-সামাআ রাফাআহা ওয়া ওয়াদাআল মীযান। আর আকাশ, তিনি তাকে উঁচু করেছেন, আর তিনি মানদণ্ড স্থাপন করেছেন। ক্রিয়া দুটি, কাজও দুটি। একটি উপরের দিকে, অন্যটি নিচের দিকে। আয়াতটি নিজে কোনো কারণ বলে না, সে কাজটা করে পরের আয়াতগুলো।"
          },
          {
            "en": "Its neighbours need only a pointer here. 55:8 says why the balance was set down, that you not overstep within it, and 55:9 turns that purpose into a command to keep the weight with justice; the commands and their readings belong to those verses. 55:10 then lays the earth out for the creatures, and after the fruit, the palms and the grain, 55:13 asks which of your Lord's favours you would deny. So the balance arrives inside a list of gifts, standing between a raised sky and a spread earth.",
            "bn": "প্রতিবেশী আয়াতগুলোর দিকে এখানে শুধু ইশারা করাই যথেষ্ট। ৫৫:৮ বলে মানদণ্ড কেন রাখা হলো: যাতে তোমরা তাতে সীমা না ছাড়াও। ৫৫:৯ সেই উদ্দেশ্যকে বানায় হুকুম, ন্যায়ের সঙ্গে ওজন ঠিক রাখো। হুকুমগুলো আর তাদের কিরাআতের আলোচনা ওই আয়াতগুলোর জায়গা। এরপর ৫৫:১০ সৃষ্টিকুলের জন্য জমিন বিছিয়ে দেয়। ফল, খেজুর গাছ আর শস্যের পরে ৫৫:১৩ প্রশ্ন করে, তোমাদের রবের কোন কোন নিয়ামত তোমরা অস্বীকার করবে? মানদণ্ড তাই এসেছে নিয়ামতের এক তালিকার ভেতরে, উঁচু আকাশ আর বিছানো জমিনের মাঝখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Roof for Those Below",
          "bn": "নিচের বাসিন্দাদের ছাদ"
        },
        "p": [
          {
            "en": "The first half is short in every commentary consulted here. At-Tabari explains it as: the sky He raised above the earth. Al-Baghawi's gloss is the same two words, above the earth, and the Muyassar says likewise that He raised the sky above the earth. As-Sa'di looks at it from underneath instead: He raised it as a roof for the creatures of the earth. Where the others measure the height against the ground, he looks at those who live beneath it, and the raising becomes a covering over them.",
            "bn": "এখানে যে তাফসীরগুলো দেখা হয়েছে, সবগুলোতেই আয়াতের প্রথম অংশের ব্যাখ্যা ছোট। তাবারী বলেন, আকাশকে তিনি জমিনের উপরে উঁচু করেছেন। বাগাভীও একই দুটি শব্দে ব্যাখ্যা সারেন: জমিনের উপরে। মুয়াসসারও বলে, তিনি আকাশকে জমিনের উপরে তুলেছেন। সা'দী তাকান নিচ থেকে। তাঁর ভাষায়, তিনি একে উঁচু করেছেন জমিনের সৃষ্টিকুলের জন্য ছাদ হিসেবে। অন্যরা উচ্চতা মাপেন মাটির সঙ্গে তুলনা করে। আর সা'দী দেখেন তার নিচে যারা বাস করে তাদের, ফলে উঁচু করাটাই হয়ে যায় তাদের মাথার উপরের আচ্ছাদন।"
          },
          {
            "en": "Ma'arif al-Qur'an notes that the raising can be read in two ways. It may carry its obvious, outer sense, the physical height of the sky, or a metaphorical sense, the high standing of the heaven, which occupies the higher position in relation to the earth. It adds that the earth is normally understood as the heaven's opposite, and that the Qur'an mentions the two throughout as a pair of opposites. The two senses do not cancel each other; the second simply stays with the word a little longer than the first.",
            "bn": "মাআরিফুল কুরআন জানায়, উঁচু করার কথাটা দুভাবে পড়া যায়। হতে পারে এর বাহ্যিক অর্থ, আকাশের প্রকৃত উচ্চতা। আবার হতে পারে রূপক অর্থ, অর্থাৎ আকাশের উঁচু মর্যাদা, কারণ জমিনের তুলনায় আকাশের অবস্থান উপরে। তাফসীরটি আরও বলে, সাধারণত জমিনকে আকাশের বিপরীত হিসেবেই বোঝা হয়, আর কুরআনও গোটা জুড়ে এ দুটিকে পরস্পরের বিপরীত জোড়া হিসেবে উল্লেখ করে। দুই অর্থ একে অন্যকে বাতিল করে না। দ্বিতীয়টি শুধু শব্দটার কাছে একটু বেশি সময় থামে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sky in Two Cases",
          "bn": "আস-সামা: পেশে, নাকি যবরে"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a variant in the verse's first word. Abu as-Sammal read was-sama'u, with the ending -u, as the subject of a fresh sentence. He chose it, al-Qurtubi explains, because the verse is joined to the sentence before it, wa-n-najmu wa-sh-shajaru yasjudan, and the stars and the trees bow down, which is itself built from a subject and a predicate. So he made the joined sentence the same shape as the one it was joined to. On his reading the sky stands as the topic of its own small sentence, like the stars and trees.",
            "bn": "কুরতুবী আয়াতের প্রথম শব্দে একটি ভিন্ন কিরাআত উল্লেখ করেন। আবুস সাম্মাল পড়েছেন ওয়াস-সামাউ, শেষে পেশ দিয়ে, নতুন একটি বাক্যের উদ্দেশ্য হিসেবে। কুরতুবী কারণ বলেন: আয়াতটি জুড়ে আছে আগের বাক্যের সঙ্গে, ওয়ান-নাজমু ওয়াশ-শাজারু ইয়াসজুদান, তারকা আর গাছপালা সিজদা করে। সেই বাক্যটি নিজেই উদ্দেশ্য আর বিধেয় দিয়ে গড়া। তাই তিনি পরের বাক্যটিকেও আগেরটির ছাঁচে গড়েছেন। এ কিরাআতে আকাশ নিজের ছোট্ট বাক্যের মূল বিষয় হয়ে দাঁড়ায়, ঠিক তারকা আর গাছপালার মতো।"
          },
          {
            "en": "The rest of the readers, al-Qurtubi says, read was-sama'a, with the ending -a, governed by an implied verb that the verb after it points to. The common reading therefore makes the sky something acted upon, while Abu as-Sammal's gives it the same build as the bowing stars and trees. Al-Qurtubi records both; in this passage he does not argue against either. At-Tabari reports a variant in the second half: it was mentioned that the reading of 'Abdullah, as at-Tabari names him, has khafada l-mizan, and khafd and wad', he says, are close in meaning in the speech of the Arabs.",
            "bn": "কুরতুবী বলেন, বাকি কারীরা পড়েছেন ওয়াস-সামাআ, শেষে যবর দিয়ে। এখানে একটি উহ্য ক্রিয়া শব্দটিকে নিয়ন্ত্রণ করছে, আর পরের ক্রিয়াটিই সেই উহ্য ক্রিয়ার দিকে ইশারা দেয়। প্রচলিত কিরাআতে আকাশ তাই কাজের লক্ষ্য। আর আবুস সাম্মালের কিরাআতে তার গড়ন সিজদারত তারকা ও গাছপালার মতো। কুরতুবী দুটিই উল্লেখ করেন, এ অংশে কোনোটির বিরুদ্ধে যুক্তি দেন না। দ্বিতীয় অংশে তাবারী একটি ভিন্ন কিরাআত জানান। বলা হয়ে থাকে, আবদুল্লাহর কিরাআতে আছে খাফাদাল মীযান। নামটি তাবারী এভাবেই লিখেছেন। তাবারীর মতে, আরবদের ভাষায় খাফদ আর ওয়াদ শব্দ দুটির অর্থ কাছাকাছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Laid Down Like a Law",
          "bn": "শরীআতের মতো করে রাখা"
        },
        "p": [
          {
            "en": "The second verb is wada'a, to set or lay down. At-Tabari glosses the clause: He set down justice among His creation on the earth. The Muyassar is fuller: He placed in the earth the justice that He commanded and legislated for His servants. Al-Qurtubi gives the usage behind the verb. It is said wada'a Allahu sh-shari'a, Allah laid down the Law; and it is said wada'a fulan kadha, someone set a thing down, meaning he cast it there. The verb that puts an object on the ground also lays a law among people.",
            "bn": "দ্বিতীয় ক্রিয়াটি ওয়াদাআ, অর্থাৎ রাখা বা নামিয়ে স্থাপন করা। তাবারী অংশটির ব্যাখ্যা দেন এভাবে: তিনি জমিনে তাঁর সৃষ্টির মাঝে ন্যায় স্থাপন করেছেন। মুয়াসসার আরেকটু খুলে বলে: তিনি জমিনে সেই ন্যায় রেখেছেন, যার হুকুম তিনি দিয়েছেন এবং বান্দাদের জন্য বিধান করেছেন। কুরতুবী শব্দটির ব্যবহার দেখান। বলা হয়, ওয়াদাআল্লাহুশ শারীআহ, আল্লাহ শরীআত স্থাপন করেছেন। আবার বলা হয়, অমুক এটা রেখেছে, মানে সেখানে ফেলে রেখেছে। যে ক্রিয়া কোনো জিনিস মাটিতে নামিয়ে রাখে, সেই ক্রিয়াই মানুষের মাঝে বিধান স্থাপন করে।"
          },
          {
            "en": "Al-Qurtubi also notes the word's form: the original of mizan is mawzan, and he refers the reader to his fuller discussion in al-A'raf. The word belongs with wazn, weight, the very noun the next verses use. Ma'arif al-Qur'an points out that rafa'a and wada'a are antonyms, the one meaning to raise up and the other to put down. Read side by side, the verse lifts one thing out of every hand's reach and lowers another into the world where people live, buy, sell and speak about one another.",
            "bn": "কুরতুবী শব্দটির গঠনের কথাও বলেন: মীযানের মূল রূপ মাওযান। এ নিয়ে বিস্তারিত আলোচনার জন্য তিনি পাঠককে সূরা আল-আরাফের দিকে পাঠান। শব্দটি তাই ওযন বা ওজনের পরিবারের, আর পরের আয়াতগুলোতে ঠিক এই শব্দটিই আসে। মাআরিফুল কুরআন দেখায়, রাফাআ আর ওয়াদাআ পরস্পরের বিপরীত শব্দ। একটির অর্থ উপরে তোলা, অন্যটির অর্থ নিচে রাখা। পাশাপাশি পড়লে দেখা যায়, আয়াতটি একটি জিনিসকে সব হাতের নাগালের বাইরে তুলে দেয়। আর আরেকটিকে নামিয়ে আনে মানুষের দুনিয়ায়, যেখানে তারা বাস করে, কেনাবেচা করে, একে অপরকে নিয়ে কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Justice, Pans, Book or Verdict",
          "bn": "ন্যায়, পাল্লা, কিতাব না ফয়সালা"
        },
        "p": [
          {
            "en": "What, then, is the mizan here? The widest group says justice. At-Tabari gives Mujahid's one-word answer, al-'adl, through his chain via Ibn Abi Najih, and al-Baghawi reports Mujahid too: by the balance He meant justice. Al-Qurtubi names Mujahid, Qatadah and as-Suddi; Ma'arif al-Qur'an names the same three and others, and gives the reason: justice is what a scale is for. Ibn Kathir reads it as justice and sets 57:25 beside it, where the messengers are sent with the Book and the balance so that people may uphold qist.",
            "bn": "তাহলে এখানে মীযান কী? সবচেয়ে বড় দলটির জবাব: ন্যায়। তাবারী ইবন আবী নাজীহের মাধ্যমে নিজের সনদে মুজাহিদের এক শব্দের উত্তর আনেন: আল-আদল। বাগাভীও মুজাহিদের কথা বর্ণনা করেন: মীযান বলে তিনি ন্যায় বুঝিয়েছেন। কুরতুবী নাম নেন মুজাহিদ, কাতাদা ও সুদ্দীর। মাআরিফুল কুরআনও এই তিনজনসহ আরও অনেকের নাম নেয় এবং কারণ বলে: দাঁড়িপাল্লার উদ্দেশ্যই তো ন্যায়। ইবন কাসীরও একে ন্যায় অর্থে পড়েন এবং পাশে রাখেন ৫৭:২৫ আয়াত, যেখানে রাসূলদের পাঠানো হয়েছে কিতাব ও মীযানসহ, যাতে মানুষ কিসত প্রতিষ্ঠা করে।"
          },
          {
            "en": "A second group keeps the word's plain sense. Al-Qurtubi reports al-Hasan, Qatadah as well, and ad-Dahhak: it is the scale with a tongue, by which things are weighed so that people obtain their fair share from each other. Ma'arif al-Qur'an describes this view as taking the word as equipment for finding the weight of people or things, whether a bar with a pan at each end or some modern device for measuring and weighing. Either way, it adds, the final sense of this reading is still keeping rights and establishing fair play.",
            "bn": "আরেক দল শব্দটির সরল অর্থই ধরে রাখেন। কুরতুবী বর্ণনা করেন হাসান, আবারও কাতাদা, এবং দাহহাকের মত: এটা কাঁটাওয়ালা সেই দাঁড়িপাল্লা, যা দিয়ে জিনিস ওজন করা হয়, যাতে মানুষ একে অপরের কাছ থেকে ন্যায্য পাওনা বুঝে পায়। মাআরিফুল কুরআন এ মতের ব্যাখ্যায় বলে, এখানে শব্দটি বোঝায় মানুষ বা জিনিসের ওজন বের করার যন্ত্র। সেটা হতে পারে দুই মাথায় দুই পাল্লা ঝোলানো দণ্ড, অথবা মাপা ও ওজন করার কোনো আধুনিক যন্ত্র। তাফসীরটি যোগ করে, যেভাবেই হোক, এ ব্যাখ্যারও শেষ কথা হক রক্ষা আর ন্যায্য আচরণ প্রতিষ্ঠা।"
          },
          {
            "en": "Al-Qurtubi gives three further readings. Al-Husayn ibn al-Fadl took the balance to be the Qur'an, because it sets out clearly what people need. Under the words it is said, al-Qurtubi adds that it means judgement, hukm, and again under it is said, that the verse means the balance set up in the Hereafter for weighing deeds. He sets them alongside the first two without ranking any of them. They are a genuine difference among the early readers, and this page leaves it so: Qatadah even appears on both of the first two lists, in al-Qurtubi's own report.",
            "bn": "কুরতুবী আরও তিনটি মত আনেন। হুসাইন ইবনুল ফাদলের মতে মীযান হলো কুরআন, কারণ মানুষের যা কিছু প্রয়োজন, কুরআন তা স্পষ্ট করে বলে দেয়। 'বলা হয়' কথাটি দিয়ে কুরতুবী যোগ করেন, এর অর্থ হুকুম বা ফয়সালা। আবার 'বলা হয়' দিয়েই আনেন আরেকটি মত: আয়াতে বোঝানো হয়েছে আখিরাতের সেই মীযান, যাতে আমল ওজন করা হবে। প্রথম দুটি মতের পাশাপাশি তিনি এগুলো রাখেন, কোনোটিকে উপরে-নিচে না করে। এটা প্রথম যুগের আলিমদের মধ্যে সত্যিকারের মতভেদ, আর এ লেখাও একে মতভেদ হিসেবেই রাখে। কুরতুবীর নিজের বর্ণনায় কাতাদার নাম তো প্রথম দুই তালিকাতেই আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Report Carrying a Command",
          "bn": "খবরের ভেতরে লুকানো হুকুম"
        },
        "p": [
          {
            "en": "In form the verse is a report: He raised, He set down. Two commentators hear an instruction inside it. Al-Qurtubi, after giving the scale reading, says that it is a statement with the meaning of a command to justice, and that 55:9 shows this, since it says establish the weight with qist, and qist is justice. Al-Baghawi says plainly that the meaning is that He commanded justice. The Muyassar's gloss leans the same way when it calls the balance the justice that Allah commanded and legislated, so that what was set down is also something asked of people.",
            "bn": "গঠনের দিক থেকে আয়াতটি একটি খবর: তিনি উঁচু করেছেন, তিনি স্থাপন করেছেন। দুজন মুফাসসির এর ভেতরে একটি নির্দেশ শুনতে পান। কুরতুবী দাঁড়িপাল্লার মতটি উল্লেখ করার পর বলেন, বাক্যটি খবর, কিন্তু এর অর্থ ন্যায়ের হুকুম। প্রমাণ ৫৫:৯ আয়াত, যেখানে বলা হয়েছে কিসতের সঙ্গে ওজন প্রতিষ্ঠা করো, আর কিসত মানে ন্যায়। বাগাভী সোজাসুজি বলেন, এর অর্থ তিনি ন্যায়ের হুকুম দিয়েছেন। মুয়াসসারের ব্যাখ্যাও একই দিকে ঝোঁকে, কারণ সেখানে মীযান হলো সেই ন্যায়, যার হুকুম আল্লাহ দিয়েছেন এবং যার বিধান তিনি করেছেন। যা স্থাপন করা হলো, তা মানুষের কাছে চাওয়াও হলো।"
          },
          {
            "en": "As-Sa'di makes the first reading as broad as he can. The balance, he says, is justice between the servants in their words and their deeds, and it does not mean the familiar scale alone. It takes in that scale, and also the mikyal, the vessel by which goods and quantities are measured; the surveys by which what is unknown is fixed; and the realities by which one created thing is told apart from another and justice is set up among them. His list runs from the market stall to the boundary of a field, and from there to every fact a fair decision depends on.",
            "bn": "সা'দী প্রথম মতটিকে যতটা সম্ভব প্রশস্ত করেন। তাঁর মতে মীযান হলো বান্দাদের মাঝে কথায় ও কাজে ন্যায়, শুধু পরিচিত দাঁড়িপাল্লা নয়। এর মধ্যে সেই দাঁড়িপাল্লা আছে, আছে মিকয়ালও, অর্থাৎ যে পাত্রে জিনিস আর পরিমাণ মাপা হয়। আছে জমি মাপার সেই পদ্ধতি, যা দিয়ে অজানা পরিমাণ নির্ধারণ করা হয়। আর আছে সেই সব বাস্তবতা, যা দিয়ে এক সৃষ্টিকে আরেক সৃষ্টি থেকে আলাদা করা যায় এবং তাদের মাঝে ন্যায় কায়েম হয়। তাঁর তালিকা বাজারের দোকান থেকে শুরু হয়ে যায় খেতের সীমানা পর্যন্ত, তারপর সেই সব তথ্য পর্যন্ত, যার উপর একটি ন্যায্য সিদ্ধান্ত নির্ভর করে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Third Thing Between Opposites",
          "bn": "দুই বিপরীতের মাঝে তৃতীয়টি"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an asks why the verse sets placing the scale against raising the sky, when by ordinary usage the two do not make a fitting pair. Its answer is that the real counterpart comes three verses later: wa-l-arda wada'aha li-l-anam, and the earth He placed for the creatures, 55:10, with the same verb wada'a. So the pair of opposites is still heaven and earth, and between them, it says, a third thing, the placing of the scale, has been inserted for a wise reason.",
            "bn": "মাআরিফুল কুরআন প্রশ্ন তোলে: আকাশ উঁচু করার বিপরীতে মানদণ্ড স্থাপনের কথা কেন, যখন ভাষার সাধারণ রীতিতে এ দুটি মানানসই জোড়া হয় না? তার জবাব, আসল জোড়াটি আসে তিনটি আয়াত পরে: ওয়াল-আরদা ওয়াদাআহা লিল-আনাম, আর জমিন, তিনি তাকে সৃষ্টিকুলের জন্য স্থাপন করেছেন, ৫৫:১০, সেই একই ক্রিয়া ওয়াদাআ দিয়ে। বিপরীত জোড়া তাই আকাশ আর জমিনই। তাফসীরটির ভাষায়, এ দুইয়ের মাঝখানে তৃতীয় একটি বিষয়, মানদণ্ড স্থাপন, ঢুকিয়ে দেওয়া হয়েছে এক প্রজ্ঞাপূর্ণ কারণে।"
          },
          {
            "en": "The reason it proposes is that the verses which follow stress justice and fairness and permit no violation of rights. This implies, it says, that the ultimate purpose of creating the heavens and the earth was to establish justice, peace and harmony, which cannot prevail on earth without justice; without it, disorder and corruption hold sway in the land. It introduces the point with seems and closes it with Allah knows best. It is Ma'arif's reflection on the arrangement of the verses, offered as a wisdom it perceives, and it is best read in that spirit.",
            "bn": "তাফসীরটি যে কারণ প্রস্তাব করে তা এই: পরের আয়াতগুলো ন্যায় ও ইনসাফের উপর জোর দেয়, কারও হক নষ্ট করার সুযোগ দেয় না। এ থেকে বোঝা যায়, তাফসীরটির মতে, আকাশ ও জমিন সৃষ্টির চূড়ান্ত উদ্দেশ্য ছিল ন্যায়, শান্তি ও সম্প্রীতি প্রতিষ্ঠা। আর ন্যায় ছাড়া জমিনে এগুলো টিকতে পারে না। ন্যায় না থাকলে দেশে বিশৃঙ্খলা আর ফাসাদই রাজত্ব করে। কথাটি তাফসীরটি শুরু করে 'মনে হয়' দিয়ে, আর শেষ করে 'আল্লাহই ভালো জানেন' বলে। এটা আয়াতগুলোর বিন্যাস নিয়ে মাআরিফুল কুরআনের নিজস্ব চিন্তা, এক প্রজ্ঞা যা সে দেখতে পায়। একে সেভাবেই পড়া উচিত।"
          },
          {
            "en": "No narration in the commentaries consulted for this verse is attached to it. None of the tafsirs brings a hadith of the Prophet ﷺ on 55:7, and the reports Ibn Kathir places at the head of the surah concern its recitation and the refrain of 55:13, not this verse. The parallels the commentators supply are Qur'anic: 57:25 beside the balance here, and, on the command two verses later, Ibn Kathir's 26:182, weigh with the straight balance. The verse is read from its own words and from the verses around it.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিতেই এর সঙ্গে কোনো বর্ণনা জুড়ে দেওয়া নেই। ৫৫:৭ আয়াতে কোনো তাফসীর নবী ﷺ-এর কোনো হাদীস আনেনি। সূরার শুরুতে ইবন কাসীর যে বর্ণনাগুলো আনেন, সেগুলো সূরাটির তিলাওয়াত আর ৫৫:১৩ আয়াতের ধুয়া নিয়ে, এ আয়াত নিয়ে নয়। মুফাসসিররা যে সমান্তরাল আয়াত দেখান, সেগুলো কুরআনেরই: এখানে মীযানের পাশে ৫৭:২৫, আর দুই আয়াত পরের হুকুমের আলোচনায় ইবন কাসীরের আনা ২৬:১৮২, সঠিক দাঁড়িপাল্লায় ওজন করো। আয়াতটিকে তাই পড়তে হয় তার নিজের শব্দ আর আশপাশের আয়াতগুলো দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Set Down Within Reach",
          "bn": "হাতের নাগালে নামিয়ে রাখা"
        },
        "p": [
          {
            "en": "The sky is the one thing in this verse nobody is asked to touch. It was raised, and it stays raised without any help from us. The balance is different. It was set down, and a thing set down is within reach. On the first reading, justice, it lies among people; on the second it sits in the hand of whoever weighs; for al-Husayn ibn al-Fadl it is a book that can be opened. Each reading the commentators give puts the gift near, where it can be used well or tipped.",
            "bn": "এ আয়াতে আকাশই একমাত্র জিনিস, যা কাউকে ছুঁতে বলা হয়নি। তাকে উঁচু করা হয়েছে, আর আমাদের কোনো সাহায্য ছাড়াই তা উঁচু হয়ে আছে। মানদণ্ডের ব্যাপারটা আলাদা। তাকে নামিয়ে রাখা হয়েছে, আর যা নামিয়ে রাখা হয়, তা থাকে হাতের নাগালে। প্রথম মতে, অর্থাৎ ন্যায় অর্থে, তা আছে মানুষের মাঝে। দ্বিতীয় মতে তা আছে যে ওজন করে তার হাতে। হুসাইন ইবনুল ফাদলের মতে তা এক কিতাব, যা খুলে পড়া যায়। মুফাসসিররা যে ব্যাখ্যাই দিন, প্রতিটিতে দানটা থাকে কাছেই, যেখানে তা ঠিকভাবে কাজে লাগানো যায়, আবার হেলিয়েও দেওয়া যায়।"
          },
          {
            "en": "And it is counted as a gift. The surah's first refrain comes at 55:13, and by then the balance stands among the things to be thanked for, beside fruit, palms and grain. Fairness is usually spoken of as a weight people carry; here it is listed among favours, set down before anyone was asked to keep it. A reader might look for the places in an ordinary day where such a balance lies within reach: hours owed to an employer, credit shared on joint work, the tone kept with a child, a price quoted to a stranger.",
            "bn": "আর একে গোনা হয়েছে নিয়ামত হিসেবে। সূরার প্রথম ধুয়া আসে ৫৫:১৩ আয়াতে, আর ততক্ষণে মানদণ্ড দাঁড়িয়ে গেছে শুকরিয়ার তালিকায়, ফল, খেজুর গাছ আর শস্যের পাশে। ন্যায্যতার কথা সাধারণত ওঠে বোঝা হিসেবে, মানুষকে যা বইতে হয়। এখানে তা নিয়ামতের তালিকায়, রক্ষা করার কথা কাউকে বলার আগেই নামিয়ে রাখা। পাঠক নিজের সাধারণ একটা দিনে খুঁজে দেখতে পারেন, কোথায় কোথায় এমন মানদণ্ড হাতের নাগালে পড়ে আছে। মালিকের কাছে পাওনা কাজের সময়, যৌথ কাজের কৃতিত্ব ভাগ করা, সন্তানের সঙ্গে কথার সুর, অচেনা খদ্দেরকে বলা দাম।"
          },
          {
            "en": "None of this is a ruling, and the verse itself names only the sky and the balance. But the order it keeps is worth holding on to. First the sky is raised, far beyond any hand; then the scale is lowered into the hands. The One who did the first did the second as well. Whoever keeps the needle level when no one is checking is handling something Allah set down Himself, and whoever tips it has bent a gift, not merely a rule. That is enough reason to thank Him for it, and to keep it straight.",
            "bn": "এর কোনোটিই ফতোয়া নয়, আয়াত নিজে শুধু আকাশ আর মানদণ্ডের কথাই বলে। তবু আয়াতটির ক্রমটা মনে রাখার মতো। আগে আকাশকে তোলা হলো, সব হাতের নাগালের অনেক উপরে। তারপর মানদণ্ড নামিয়ে দেওয়া হলো হাতের মধ্যে। যিনি প্রথম কাজটি করেছেন, দ্বিতীয়টিও তিনিই করেছেন। কেউ দেখছে না, তবু যে কাঁটা সোজা রাখে, সে এমন জিনিস সামলাচ্ছে, যা আল্লাহ নিজে স্থাপন করেছেন। আর যে তা হেলিয়ে দেয়, সে শুধু একটা নিয়ম ভাঙেনি, একটা দানকে বাঁকিয়েছে। তাঁর শুকরিয়া আদায়ের জন্য এটুকুই যথেষ্ট কারণ, আর মানদণ্ড সোজা রাখারও।"
          }
        ]
      }
    ]
  },
  "55:9": {
    "sections": [
      {
        "h": {
          "en": "A Scale Among the Favours",
          "bn": "নিয়ামতের সারিতে এক পাল্লা"
        },
        "p": [
          {
            "en": "Surah ar-Rahman opens by naming favours: the Qur'an taught, the human created, al-bayan, clear speech, given to him, the sun and the moon moving by a reckoning, an-najm and the trees bowing down. Then 55:7: the sky He raised high, and He set down the balance. 55:8 gives the purpose, that you not transgress within the balance, and 55:9 turns that purpose into a command. Only after it does 55:10 lay out the earth for the creatures. The balance stands between the raised sky and the spread earth.",
            "bn": "সূরা আর-রাহমান শুরু হয় নিয়ামতের নাম ধরে ধরে। কুরআন শেখানো, মানুষ সৃষ্টি, তাকে আল-বায়ান অর্থাৎ মনের কথা স্পষ্ট করে বলার ক্ষমতা দান, হিসাব মেনে সূর্য আর চাঁদের চলা, নাজম আর গাছপালার সাজদা। তারপর ৫৫:৭ বলে, আকাশকে তিনি উঁচু করেছেন আর স্থাপন করেছেন মানদণ্ড। ৫৫:৮ জানায় এর উদ্দেশ্য: যাতে তোমরা মানদণ্ডে সীমা না ছাড়াও। ৫৫:৯ সেই উদ্দেশ্যকেই হুকুমে বদলে দেয়। এর পরে গিয়ে ৫৫:১০ আয়াতে জমিনকে সৃষ্টিকুলের জন্য বিছিয়ে দেওয়ার কথা আসে। মানদণ্ডের জায়গা তাই উঁচু আকাশ আর বিছানো জমিনের মাঝখানে।"
          },
          {
            "en": "The verse is six words in Arabic: wa-aqimu al-wazna bil-qisti wa la tukhsiru al-mizan. Its first half commands and its second forbids. The verbs are plural, spoken to a group, while the refrain at 55:13 addresses its hearers in the dual, the Lord of the two of you. Ibn Kathir reads 55:8 as saying that Allah created the heavens and the earth in justice and truth, so that everything is founded on justice and truth and keeps to them. On that reading, honest weighing extends an order already built into creation.",
            "bn": "আরবিতে আয়াতটি মাত্র ছয়টি শব্দ: ওয়া আকীমুল ওয়াযনা বিল কিসতি ওয়া লা তুখসিরুল মীযান। প্রথম অংশে আদেশ, দ্বিতীয় অংশে নিষেধ। ক্রিয়াগুলো বহুবচনে, একটা দলকে সম্বোধন করা। অথচ ৫৫:১৩ আয়াতের বারবার ফিরে আসা প্রশ্নে শ্রোতাদের ডাকা হয় দ্বিবচনে, তোমাদের দুই দলের রব বলে। ইবন কাসীর ৫৫:৮ আয়াতের অর্থ করেন এভাবে: আল্লাহ আসমান ও জমিন সৃষ্টি করেছেন ন্যায় ও সত্যের সঙ্গে, যাতে সবকিছু ন্যায় ও সত্যের উপর দাঁড়িয়ে থাকে আর তা মেনে চলে। এই পাঠে সৎভাবে ওজন করা মানে সৃষ্টির ভেতরে আগে থেকেই গাঁথা নিয়মটাকে নিজের হাতে বহাল রাখা।"
          }
        ]
      },
      {
        "h": {
          "en": "Qist, Wazn and a Shortfall",
          "bn": "কিসত, ওয়াযন আর ঘাটতি"
        },
        "p": [
          {
            "en": "Al-Qurtubi glosses the command as: do it upright, with justice. As-Sa'di says: make it stand with justice, the justice that your capacity and your means can reach, a limit that keeps the demand within what a person can do. At-Tabari glosses bil-qist simply as bil-'adl, with justice. Ma'arif al-Qur'an says qist literally means justice and calls the meaning obvious: observe the weight with equity. Al-Qurtubi also reports from Mujahid that al-qist is the word for justice in ar-Rumiyyah, the language of the Romans.",
            "bn": "কুরতুবী হুকুমটির ব্যাখ্যা দেন এভাবে: কাজটা সোজা রেখে ন্যায়ের সঙ্গে করো। সা'দী বলেন: ওজনকে ন্যায়ের উপর দাঁড় করাও, সেই ন্যায়ের উপর যতদূর তোমাদের সামর্থ্য আর সুযোগ পৌঁছায়। এই সীমাটুকু দাবিকে মানুষের সাধ্যের ভেতরে রাখে। তাবারী বিল কিসত শব্দের অর্থ সোজাসুজি বলেন বিল আদল, অর্থাৎ ইনসাফের সঙ্গে। মাআরিফুল কুরআন জানায়, কিসত শব্দের আক্ষরিক অর্থ ন্যায়, আর আয়াতের অর্থ স্পষ্ট: ইনসাফের সঙ্গে ওজন ঠিক রাখো। কুরতুবী মুজাহিদ থেকে এটাও বর্ণনা করেন যে কিসত হলো রূমীদের ভাষায় ন্যায়ের প্রতিশব্দ।"
          },
          {
            "en": "The second half turns on tukhsiru. Ma'arif al-Qur'an explains khusr as to skimp or make deficient. At-Tabari reports Ibn Zayd: whoever diminishes it has made it suffer loss; its takhsir is its diminishing. At-Tabari's own gloss is: do not reduce the weight when you weigh for people, and so wrong them. As-Sa'di says: do not diminish it and act by its opposite, which is jawr, zulm and tughyan, injustice, wrongdoing and transgression. The last of his three words shares a root with the verb of 55:8.",
            "bn": "দ্বিতীয় অংশের ভার তুখসিরু শব্দের উপর। মাআরিফুল কুরআন খুসর শব্দের অর্থ করে: কম দেওয়া, ঘাটতি রাখা। তাবারী ইবন যায়দের কথা আনেন: যে এতে কমায়, সে এটাকে ক্ষতির মুখে ফেলে, এর তাখসীর মানেই কমিয়ে দেওয়া। তাবারীর নিজের ব্যাখ্যা: মানুষের জন্য ওজন করার সময় কম দিও না, তাতে তাদের উপর জুলুম হয়। সা'দী বলেন, একে কমিয়ো না, আর এর উল্টো কাজও কোরো না। সেই উল্টো কাজ হলো জাওর, জুলম আর তুগইয়ান, অর্থাৎ অবিচার, জুলুম আর সীমালঙ্ঘন। তাঁর তিনটি শব্দের শেষটি ৫৫:৮ আয়াতের ক্রিয়ার সঙ্গে একই ধাতু থেকে এসেছে।"
          },
          {
            "en": "Al-Qurtubi records a variant. The common reading is tukhsiru, with the ta' and sin voweled u and i. Bilal ibn Abi Burdah, and Aban from Uthman, read takhsaru, with fathah on both, and he says the two are dialect forms: akhsartu al-mizan and khasartuhu, like ajbartuhu and jabartuhu. Another view reads takhsaru with a preposition understood: do not lose in the balance. Ma'arif al-Qur'an draws the structure together: the first part is the positive side of the injunction, the second its negative side.",
            "bn": "কুরতুবী একটি ভিন্ন কিরাআতের কথাও লিখেছেন। প্রচলিত পাঠ তুখসিরু, যেখানে তা-তে পেশ আর সীনে যের। বিলাল ইবন আবী বুরদা এবং উসমান থেকে আবান পড়েছেন তাখসারু, দুটিতেই যবর দিয়ে। কুরতুবীর মতে দুটোই আরবদের ভিন্ন ভিন্ন বাকরীতি: আখসারতুল মীযান আর খাসারতুহু, যেমন আজবারতুহু আর জাবারতুহু। আরেক মতে তাখসারু পাঠে একটা অব্যয় উহ্য আছে, অর্থ দাঁড়ায়: মানদণ্ডে তোমরা ক্ষতিগ্রস্ত হয়ো না। মাআরিফুল কুরআন পুরো কাঠামোটা মিলিয়ে দেখায়: প্রথম অংশ হুকুমের ইতিবাচক দিক, দ্বিতীয় অংশ তার নেতিবাচক দিক।"
          }
        ]
      },
      {
        "h": {
          "en": "What Was Set Beside the Sky",
          "bn": "আকাশের পাশে যা রাখা হলো"
        },
        "p": [
          {
            "en": "Everything in 55:9 depends on what al-mizan meant two verses earlier. The largest group reads it as justice. At-Tabari explains 55:7 as: He set down justice among His creation on the earth, and gives Mujahid's word for it, al-'adl. Al-Baghawi cites Mujahid too. Al-Qurtubi names Mujahid, Qatadah and as-Suddi: He placed on earth the justice He commanded, as one says that Allah laid down the Shari'ah. The Muyassar agrees, and Ibn Kathir sets 57:25 beside it, where the Book and the balance are sent with the messengers so that people may uphold qist.",
            "bn": "৫৫:৯ আয়াতের পুরো অর্থ নির্ভর করে দুই আয়াত আগে আল-মীযান বলতে কী বোঝানো হয়েছে, তার উপর। সবচেয়ে বড় দলটি একে পড়ে ন্যায় হিসেবে। তাবারী ৫৫:৭ আয়াতের ব্যাখ্যায় বলেন, তিনি জমিনে তাঁর সৃষ্টির মাঝে ন্যায় স্থাপন করেছেন। প্রমাণ হিসেবে আনেন মুজাহিদের একটি শব্দ: আল-আদল। বাগাভীও মুজাহিদের কথা উদ্ধৃত করেন। কুরতুবী নাম নেন মুজাহিদ, কাতাদা ও সুদ্দীর। তাঁদের মতে আল্লাহ জমিনে সেই ন্যায় রেখেছেন যার হুকুম তিনি দিয়েছেন, যেমন বলা হয়, আল্লাহ শরীআত স্থাপন করেছেন। মুয়াসসারও এ মতের সঙ্গে একমত। ইবন কাসীর এর পাশে রাখেন ৫৭:২৫ আয়াত, যেখানে রাসূলদের সঙ্গে কিতাব ও মীযান পাঠানো হয়েছে, যাতে মানুষ কিসত প্রতিষ্ঠা করে।"
          },
          {
            "en": "Al-Qurtubi lists other readings without settling among them. Al-Husayn ibn al-Fadl took the balance to be the Qur'an, since it explains what people need. Al-Hasan, Qatadah again, and ad-Dahhak took it to be the actual scale with a tongue, by which people obtain their due from each other, and al-Qurtubi adds that this is a statement carrying the sense of a command to justice, shown by 55:9 itself. Under qila he adds that it means judgement, and that it means the balance set up in the Hereafter for weighing deeds.",
            "bn": "কুরতুবী আরও কয়েকটি মত উল্লেখ করেন, কোনোটিকে চূড়ান্ত না করেই। হুসাইন ইবনুল ফাদলের মতে মীযান হলো কুরআন, কারণ মানুষের যা দরকার তার ব্যাখ্যা এতে আছে। হাসান, আবারও কাতাদা, এবং যাহহাকের মতে এটা কাঁটাওয়ালা আসল দাঁড়িপাল্লা, যা দিয়ে মানুষ একে অপরের কাছ থেকে নিজের পাওনা বুঝে নেয়। কুরতুবী যোগ করেন, বাক্যটি খবরের আকারে এলেও এর অর্থ ন্যায়ের হুকুম, আর তার প্রমাণ ৫৫:৯ আয়াত নিজেই। 'বলা হয়' কথাটি দিয়ে তিনি আরও আনেন যে এর অর্থ বিচার-ফয়সালা, আবার এ-ও যে এটা আখিরাতের সেই মীযান, যাতে আমল ওজন করা হবে।"
          },
          {
            "en": "As-Sa'di widens the first reading rather than choosing against the others. The balance, he says, is justice between the servants in words and in deeds, and it does not mean the familiar scale alone. It takes in the scale, the measure by which things and quantities are measured, the surveys by which unknown quantities are fixed, and the realities by which created things are told apart and justice is set up among them. At-Tabari adds that in the reading of Abdullah it is khafada al-mizan, and that khafd and wad' are close in meaning.",
            "bn": "সা'দী প্রথম মতটিকেই প্রশস্ত করেন, অন্যগুলোর বিপক্ষে রায় দেন না। তাঁর মতে মীযান হলো বান্দাদের মাঝে কথা ও কাজে ন্যায়, শুধু পরিচিত দাঁড়িপাল্লা নয়। এর ভেতরে পড়ে দাঁড়িপাল্লা, যে পাত্রে জিনিস আর পরিমাণ মাপা হয়, মাপজোখের সেই পদ্ধতি যা দিয়ে অজানা পরিমাণ নির্ধারণ হয়, আর সেই সব বাস্তবতা যা দিয়ে সৃষ্টির এক জিনিসকে আরেকটি থেকে আলাদা করা যায় এবং তাদের মাঝে ন্যায় কায়েম হয়। তাবারী আরও জানান, আবদুল্লাহর কিরাআতে আছে খাফাদাল মীযান, আর খাফদ ও ওয়াদ শব্দ দুটির অর্থ কাছাকাছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Upright Needle, Steady Heart",
          "bn": "সোজা কাঁটা, স্থির অন্তর"
        },
        "p": [
          {
            "en": "Several early authorities read aqimu quite literally. At-Tabari glosses the clause as: set the tongue of the balance upright with justice. Lisan al-mizan is the pointer on the beam, the part that shows whether the two pans hang even. Al-Qurtubi attributes the same wording to Abu ad-Darda (RA), with qist and justice, and al-Baghawi attributes it to Abu ad-Darda and 'Ata. On this reading, to establish the weight is to make the needle stand straight, and the command reaches down to the small movement of a hand at the scale.",
            "bn": "প্রথম যুগের কয়েকজন আলিম আকীমু শব্দটিকে প্রায় আক্ষরিক অর্থে নিয়েছেন। তাবারী অংশটির ব্যাখ্যা দেন: ন্যায়ের সঙ্গে দাঁড়িপাল্লার জিহ্বা সোজা রাখো। লিসানুল মীযান হলো দাঁড়ির মাঝখানের কাঁটা, যা দেখিয়ে দেয় দুই পাল্লা সমান ঝুলছে কি না। কুরতুবী একই কথা আবুদ দারদা (রাঃ)-এর নামে আনেন, সঙ্গে কিসত ও আদল দুটি শব্দই। বাগাভী এটাকে আবুদ দারদা আর আতার কথা বলে উল্লেখ করেন। এই পাঠে ওজন প্রতিষ্ঠা করা মানে কাঁটাটাকে সোজা দাঁড় করানো। হুকুমটা তাই নেমে আসে দাঁড়িপাল্লার সামনে হাতের ছোট্ট নড়াচড়া পর্যন্ত।"
          },
          {
            "en": "Ibn 'Uyaynah, quoted by both al-Qurtubi and al-Baghawi, divides the verse between two organs: al-iqamah bil-yad, wal-qist bil-qalb. The establishing is by the hand, and the justice is by the heart. The hand can level a needle while the heart is already leaning, and the reverse also happens, an intention to be fair carried out with a careless hand. His sentence asks for both together. As-Sa'di's limit, justice as far as capacity reaches, keeps this from becoming a demand for a precision no human hand possesses.",
            "bn": "ইবন উয়াইনার কথা কুরতুবী ও বাগাভী দুজনেই এনেছেন। তিনি আয়াতটিকে দুটি অঙ্গের মাঝে ভাগ করে দেন: আল-ইকামাতু বিল ইয়াদ, ওয়াল কিসতু বিল কালব। প্রতিষ্ঠা হয় হাত দিয়ে, আর ইনসাফ হয় অন্তর দিয়ে। এমন হয় যে হাত কাঁটা সমান করে দিচ্ছে, অথচ অন্তর আগেই এক দিকে ঝুঁকে আছে। উল্টোটাও ঘটে: নিয়ত ইনসাফেরই, কিন্তু হাত অসাবধান। তাঁর বাক্য দুটোকেই একসঙ্গে চায়। সা'দীর বেঁধে দেওয়া সীমা, অর্থাৎ যতদূর সামর্থ্য পৌঁছায় ততদূর ন্যায়, এ দাবিকে মানুষের সাধ্যের বাইরে যেতে দেয় না। এমন নিখুঁত মাপ চাওয়া হচ্ছে না, যা কোনো মানুষের হাতে সম্ভব নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept Up Like a Prayer",
          "bn": "নামাজের মতো কায়েম রাখা"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a different sense of the verb under qila. Aqimu here would be like the phrase aqama as-salah, he established the prayer, meaning he performed it at its time, and like aqama an-nas aswaqahum, the people kept up their markets, meaning they came to them at their time. The command then means: do not abandon dealing by weight with justice. Where the tongue reading looks at the needle in a single transaction, this reading looks at a practice kept up over time, the way a prayer is kept up.",
            "bn": "কুরতুবী 'বলা হয়' কথাটি দিয়ে ক্রিয়াটির আরেকটি অর্থ লিখে রাখেন। এখানে আকীমু হতে পারে আকামাস সালাত বাক্যের মতো, যার অর্থ সে নামাজ কায়েম করল, অর্থাৎ সময়মতো আদায় করল। আবার আকামান নাসু আসওয়াকাহুম বাক্যের মতো, অর্থাৎ লোকেরা তাদের বাজার চালু রাখল, ঠিক সময়ে সেখানে হাজির হলো। তখন হুকুমের অর্থ দাঁড়ায়: ইনসাফের সঙ্গে ওজন করে লেনদেন করা কখনো ছেড়ে দিয়ো না। জিহ্বার ব্যাখ্যা তাকায় এক লেনদেনের কাঁটার দিকে। এই ব্যাখ্যা তাকায় সময় ধরে টিকিয়ে রাখা অভ্যাসের দিকে, যেমন নামাজ টিকিয়ে রাখা হয়।"
          },
          {
            "en": "Al-mizan occurs three times in 55:7, 55:8 and 55:9, and al-Qurtubi gives two explanations for the repetition: it was repeated for the sake of the verse endings, and, under qila, it was repeated to press the command to give full weight and to keep justice in it. He also reports, under qila, a reading of the second half that looks beyond the market altogether: do not make deficient the balance of your good deeds on the Day of Resurrection, so that it becomes a grief for you. He leaves these readings side by side.",
            "bn": "আল-মীযান শব্দটি তিনবার এসেছে: ৫৫:৭, ৫৫:৮ আর ৫৫:৯ আয়াতে। এই পুনরাবৃত্তির দুটি কারণ কুরতুবী উল্লেখ করেন। এক, আয়াতের শেষের মিল রাখার জন্য। দুই, 'বলা হয়' কথাটি দিয়ে, পূর্ণ ওজন দেওয়া আর তাতে ন্যায় বজায় রাখার হুকুমকে জোরালো করার জন্য। আয়াতের দ্বিতীয় অংশের এমন একটি অর্থও তিনি 'বলা হয়' দিয়ে আনেন, যা বাজার ছাড়িয়ে আরও দূরে তাকায়: কিয়ামতের দিন তোমাদের নেক আমলের পাল্লা হালকা করে ফেলো না, তাহলে সেটাই তোমাদের জন্য আফসোসের কারণ হবে। মতগুলো তিনি পাশাপাশি রেখে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Plural Reaches",
          "bn": "বহুবচন কাদের ছুঁয়ে যায়"
        },
        "p": [
          {
            "en": "The sources read the addressees in more than a single way, and they need not be forced into agreement. The Muyassar, explaining 55:8 and 55:9 together, speaks to whoever weighs for others: lest you transgress and betray the person you weighed for; establish weight with justice, and do not reduce the balance when you weigh for people. At-Tabari's gloss has the same shape, do not reduce the weight when you weigh for people. On this reading the plural gathers everyone who holds a scale on another's behalf.",
            "bn": "সম্বোধিত কারা, সে প্রশ্নে সূত্রগুলো একভাবে পড়ে না, আর তাদের জোর করে এক মতে আনার দরকারও নেই। মুয়াসসার ৫৫:৮ ও ৫৫:৯ আয়াত একসঙ্গে ব্যাখ্যা করে। সেখানে কথা বলা হয় তার সঙ্গে, যে অন্যের জন্য ওজন করে: যার জন্য ওজন করেছ, তার সঙ্গে সীমালঙ্ঘন আর খেয়ানত কোরো না। ইনসাফের সঙ্গে ওজন ঠিক রাখো, আর মানুষের জন্য মাপার সময় পাল্লায় কম দিও না। তাবারীর ব্যাখ্যার গড়নও একই: মানুষের জন্য ওজন করার সময় কম দিও না। এই পাঠে বহুবচনটি সেই সবাইকে ধরে, যারা অন্যের হয়ে পাল্লা হাতে নেয়।"
          },
          {
            "en": "Qatadah, as al-Qurtubi quotes him on this verse, speaks to every human being: be just, son of Adam, as you love to be dealt with justly, and give in full as you love to be given in full, for justice is the wellbeing of people. At-Tabari, with his chain through Qatadah, has Ibn Abbas (RA) address a particular group of his own day: O company of mawali, you have been put in charge of two matters by which those before you were destroyed. Let a man fear Allah at his scale; let a man fear Allah at his measure.",
            "bn": "কুরতুবী এ আয়াতের আলোচনায় কাতাদার যে কথা উদ্ধৃত করেন, তা প্রত্যেক মানুষের উদ্দেশে: হে আদম সন্তান, ইনসাফ করো, যেমন তুমি চাও তোমার প্রতি ইনসাফ করা হোক। পুরো মেপে দাও, যেমন তুমি চাও তোমাকে পুরো মেপে দেওয়া হোক, কারণ ইনসাফেই মানুষের কল্যাণ। তাবারী কাতাদার মাধ্যমে নিজের সনদে ইবন আব্বাস (রাঃ)-এর একটি কথা আনেন, যেখানে তিনি তাঁর সময়ের একটি নির্দিষ্ট দলকে সম্বোধন করছেন: হে মাওয়ালীর দল, তোমাদের হাতে এমন দুটি বিষয়ের দায়িত্ব এসেছে, যার কারণে তোমাদের আগের লোকেরা ধ্বংস হয়েছিল। মানুষ যেন তার দাঁড়িপাল্লার সামনে আল্লাহকে ভয় করে। মানুষ যেন তার মাপের পাত্রের সামনে আল্লাহকে ভয় করে।"
          },
          {
            "en": "Ibn Abbas goes on: only a small thing makes it even, and that does not lessen a man; rather Allah increases him, if Allah wills. These are a Companion's words of counsel, not a saying of the Prophet ﷺ, and at-Tabari reports them without a grading. None of the tafsirs consulted for this verse attaches a hadith of the Prophet ﷺ to it; the narrations Ibn Kathir brings at the opening of the surah concern its recitation and the refrain of 55:13. So the verse stands on its own words, and the readers above give its plural at least three different reaches.",
            "bn": "ইবন আব্বাস (রাঃ) আরও বলেন: সামান্য একটু হলেই মাপ সমান হয়ে যায়, আর তাতে মানুষের কিছু কমে না। বরং আল্লাহ চাইলে তাকে আরও বাড়িয়ে দেন। এগুলো একজন সাহাবীর নসীহত, নবী ﷺ-এর বাণী নয়, আর তাবারী এর মান সম্পর্কে কোনো মন্তব্য করেননি। এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলোর কোনোটিতেই আয়াতটির সঙ্গে নবী ﷺ-এর কোনো হাদিস যুক্ত নেই। সূরার শুরুতে ইবন কাসীর যে বর্ণনাগুলো আনেন, সেগুলো সূরাটির তিলাওয়াত আর ৫৫:১৩ আয়াতের বারবার ফিরে আসা প্রশ্ন নিয়ে। তাই আয়াতটি দাঁড়িয়ে আছে নিজের শব্দের উপর। আর উপরের ব্যাখ্যাকারেরা এর বহুবচনকে অন্তত তিনটি ভিন্ন পরিসরে পৌঁছে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Echoes the Mufassirun Heard",
          "bn": "মুফাসসিরদের কানে প্রতিধ্বনি"
        },
        "p": [
          {
            "en": "The commentators consulted here set the verse beside others. Ibn Kathir places 26:182 next to it: and weigh with the straight balance, al-qistas al-mustaqim, words of Shu'ayb (AS) to the people of the thicket. Al-Qurtubi, on the second half, cites do not diminish the measure and the balance, the wording of 11:84, said by Shu'ayb (AS) to Madyan. In both places the balance belongs to a prophet's call to a whole people. Ibn Kathir, on 55:7, adds 57:25, where the balance is sent down with the Book itself.",
            "bn": "এখানে সংগ্রহ করা তাফসীরগুলো আয়াতটিকে আরও কিছু আয়াতের পাশে রাখে। ইবন কাসীর এর পাশে রাখেন ২৬:১৮২ আয়াত: সঠিক দাঁড়িপাল্লায় ওজন করো, আল-কিসতাসুল মুসতাকীম। কথাটি আইকাবাসীর প্রতি শুআইব (আঃ)-এর। কুরতুবী দ্বিতীয় অংশের ব্যাখ্যায় আনেন: মাপে ও ওজনে কম দিও না। এটা ১১:৮৪ আয়াতের শব্দ, মাদইয়ানবাসীকে শুআইব (আঃ) বলেছিলেন। দুই জায়গাতেই দাঁড়িপাল্লার কথা এসেছে গোটা এক জাতির প্রতি একজন নবীর দাওয়াতের অংশ হিসেবে। ইবন কাসীর ৫৫:৭ আয়াতের আলোচনায় আরও আনেন ৫৭:২৫, যেখানে মীযান নাজিল হয়েছে কিতাবের সঙ্গেই।"
          },
          {
            "en": "The verse's nearest neighbours deserve only a pointer here, since each has its own weight. 55:8, that you not transgress within the balance, is the purpose that 55:9 turns into practice, and the root of its verb, tagha, is the overstepping of a bound. 55:10, the earth laid out for the creatures, resumes the list of favours once the command is given. Ibn Kathir reads al-anam there, through Ibn Abbas, Mujahid, Qatadah and Ibn Zayd, as the creatures. The command to weigh justly sits between the sky and the ground that feeds everyone.",
            "bn": "আয়াতটির সবচেয়ে কাছের প্রতিবেশীদের দিকে এখানে শুধু ইশারা করাই যথেষ্ট, কারণ প্রত্যেকটির নিজস্ব ভার আছে। ৫৫:৮ আয়াত বলে, যাতে তোমরা মানদণ্ডে সীমা না ছাড়াও। এটাই সেই উদ্দেশ্য, ৫৫:৯ আয়াত যাকে হাতে-কলমে কাজে নামিয়ে আনে। ওই আয়াতের ক্রিয়ার ধাতু তাগা, যার অর্থ সীমা ছাড়িয়ে যাওয়া। ৫৫:১০ আয়াতে আছে সৃষ্টিকুলের জন্য বিছানো জমিনের কথা। হুকুম দেওয়ার পর সেখানে আবার নিয়ামতের তালিকা শুরু হয়। ইবন কাসীর ইবন আব্বাস, মুজাহিদ, কাতাদা ও ইবন যায়দের সূত্রে সেখানে আল-আনাম শব্দের অর্থ বলেন সৃষ্টিকুল। ন্যায়ের সঙ্গে ওজনের হুকুম তাই দাঁড়িয়ে আছে আকাশ আর সেই জমিনের মাঝে, যা সবাইকে খাওয়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Scales Nobody Else Inspects",
          "bn": "যে পাল্লা কেউ পরখ করে না"
        },
        "p": [
          {
            "en": "Whoever follows as-Sa'di's wider reading, justice in words and in deeds, finds scales in places that have no pans. A reader might notice them in how a teacher marks two papers, in how a story about an absent person is retold, in how shared work is divided at home, in how a reference is written for someone you dislike. These are not rulings, and the verse itself names only weight and the balance. They are simply where the question of the needle comes up, again and again, in an ordinary week.",
            "bn": "যে সা'দীর প্রশস্ত ব্যাখ্যা গ্রহণ করে, অর্থাৎ কথা ও কাজ দুয়েতেই ন্যায়, সে এমন সব জায়গায় পাল্লা খুঁজে পায় যেখানে কোনো পাল্লার থালাই নেই। পাঠক হয়তো তা দেখবেন শিক্ষক কীভাবে দুটি খাতায় নম্বর দেন সেখানে। অনুপস্থিত কারও সম্পর্কে শোনা কথা কীভাবে আবার বলা হয়, সেখানে। ঘরের ভাগাভাগি কাজ কীভাবে বণ্টন হয়, সেখানে। অপছন্দের মানুষের জন্য সুপারিশপত্র কীভাবে লেখা হয়, সেখানেও। এগুলো কোনো ফতোয়া নয়, আর আয়াত নিজে শুধু ওজন ও দাঁড়িপাল্লার কথাই বলে। এগুলো কেবল সেই জায়গা, যেখানে সাধারণ একটা সপ্তাহে কাঁটার প্রশ্ন বারবার সামনে আসে।"
          },
          {
            "en": "The sources give the method in their own words. Ibn 'Uyayna puts the justice in the heart before it reaches the hand. Qatadah supplies the test: deal as you love to be dealt with. Ibn Abbas (RA) notes how little it usually takes, only a small thing to make the pans even, and that Allah, if He wills, gives more for it. As-Sa'di keeps the demand to what capacity can reach. Read together beside the raised sky, the verse asks for a needle held level where only Allah is watching it.",
            "bn": "পদ্ধতিটা সূত্রগুলো নিজেদের ভাষাতেই দিয়ে দেয়। ইবন উয়াইনা ইনসাফকে আগে রাখেন অন্তরে, তারপর তা হাতে পৌঁছায়। কাতাদা দেন পরীক্ষাটা: নিজের সঙ্গে যেমন আচরণ চান, অন্যের সঙ্গে তেমনই করুন। ইবন আব্বাস (রাঃ) মনে করিয়ে দেন, সাধারণত খুব অল্পতেই কাজ হয়ে যায়, সামান্য একটু দিলেই পাল্লা সমান হয়। আর আল্লাহ চাইলে এর বদলে আরও বেশি দেন। সা'দী দাবিটাকে সামর্থ্যের সীমার ভেতরে রাখেন। উঁচু আকাশের পাশে রেখে সব মিলিয়ে পড়লে আয়াতটি এমন কাঁটা চায়, যা সোজা থাকে সেখানেও, যেখানে কেবল আল্লাহই দেখছেন।"
          }
        ]
      }
    ]
  },
  "55:11": {
    "sections": [
      {
        "h": {
          "en": "Five Words About the Ground",
          "bn": "মাটি নিয়ে পাঁচটি শব্দ"
        },
        "p": [
          {
            "en": "Fiha fakihatun wa-n-nakhlu dhatu l-akmam: in it is fruit, and the palm trees possessing coverings. Five Arabic words, and they do not stand on their own. The sentence begins in 55:10, wa-l-arda wada'aha li-l-anam, and the earth He laid down for living creatures, and it runs on into 55:12, and grain with husks, and fragrant plants. Only after all three does 55:13 ask which of your Lord's favours you would deny. That verse's article treats the refrain; this article stays with what grows.",
            "bn": "ফীহা ফাকিহাতুন ওয়ান-নাখলু যাতুল আকমাম: তাতে আছে ফল, আর আছে আবরণওয়ালা খেজুর গাছ। আরবিতে পাঁচটি শব্দ, তবে এরা একা দাঁড়িয়ে নেই। বাক্যটা শুরু হয়েছে ৫৫:১০ আয়াতে: ওয়াল আরদা ওয়াদাআহা লিল আনাম, আর যমীন তিনি বিছিয়ে দিয়েছেন প্রাণীকুলের জন্য। চলেছে ৫৫:১২ পর্যন্ত, যেখানে আছে খোসাওয়ালা শস্য আর সুগন্ধি গাছ। তিনটি আয়াত শেষ হলে তবেই ৫৫:১৩ প্রশ্ন তোলে: তোমাদের রবের কোন নিয়ামত তোমরা অস্বীকার করবে? সেই প্রশ্নের আলোচনা ওই আয়াতের প্রবন্ধে আছে। এখানে কথা থাকবে যা মাটিতে জন্মায় তা নিয়ে।"
          },
          {
            "en": "At-Tabari settles the pronoun first: the ha and alif of fiha refer back to the earth, so the meaning is that in the earth there is fruit. The Muyassar reads the three verses as one picture. He laid the earth down and made it smooth so that creation could settle on it; in it is the palm's fruit, with the containers from which that fruit comes, and grain in its husk as provision for you and your livestock, and every plant of pleasant scent. Just before the earth is mentioned, 55:9 commanded an upright balance, and its own article covers it.",
            "bn": "তাবারী প্রথমে সর্বনামটা ঠিক করে নেন। ফীহা শব্দের হা আর আলিফ ফিরে যায় যমীনের দিকে, অর্থাৎ যমীনে আছে ফল। মুয়াসসার তিনটি আয়াতকে একটাই ছবি হিসেবে পড়ে। আল্লাহ যমীন বিছিয়ে সমান করে দিয়েছেন, যাতে সৃষ্টিকুল তার উপর স্থির হয়ে থাকতে পারে। তাতে আছে খেজুরের ফল, সঙ্গে সেই আধার যা থেকে ফলটা বের হয়। আছে খোসায় ঢাকা শস্য, তোমাদের আর তোমাদের পশুদের রিযিক হিসেবে। আর আছে সুগন্ধি সব উদ্ভিদ। যমীনের কথা আসার ঠিক আগে ৫৫:৯ আয়াত সঠিক দাঁড়িপাল্লার আদেশ দিয়েছে, তার আলোচনা সেই আয়াতের নিজের প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fruit Eaten for Delight",
          "bn": "মজা করে খাওয়ার ফল"
        },
        "p": [
          {
            "en": "Fakiha is the first gift named in the earth, and the commentators define it broadly. Al-Qurtubi: everything a person enjoys as fruit, of the many kinds of produce. Ibn Kathir: fruit differing in colour, taste and scent. Al-Baghawi: the kinds of fruit, and he relays a wider reading from Ibn Kaysan, that it means the blessings people delight in, which cannot be counted. Ma'arif al-Qur'an narrows it from the other side: the word refers to fruit normally eaten after a meal, for pleasure.",
            "bn": "যমীনে যে নিয়ামতের নাম প্রথম এসেছে, তা হলো ফাকিহা। তাফসীরকারেরা শব্দটার অর্থ ধরেছেন বেশ খোলামেলাভাবে। কুরতুবীর মতে, নানা রকম ফলের মধ্যে মানুষ যা কিছু মজা করে খায়, সবই ফাকিহা। ইবন কাসীর বলেন, রঙে, স্বাদে আর ঘ্রাণে আলাদা আলাদা ফল। বাগাভী বলেন, নানা জাতের ফল। সঙ্গে তিনি ইবন কায়সানের আরও প্রশস্ত একটি ব্যাখ্যা আনেন: মানুষ যেসব নিয়ামত উপভোগ করে, যা গুনে শেষ করা যায় না। মাআরিফুল কুরআন উল্টো দিক থেকে সীমা টানে। তার মতে শব্দটা সেই ফলকে বোঝায়, যা সাধারণত খাওয়ার পরে খাওয়া হয়, শুধু তৃপ্তির জন্য।"
          },
          {
            "en": "As-Sa'di frames the verse differently. He introduces it as Allah's mention of the necessary provisions the earth holds, then defines fakiha as all the trees that bear the fruits His servants enjoy, and he names some of them: grapes, figs, pomegranates and apples, among others. So the commentators hold both ideas together. Fruit is a pleasure, eaten beyond need, and it is also listed among the provisions that sustain life. The verse names it without drawing a line between the two, and the reader need not draw it either.",
            "bn": "সা'দী আয়াতটাকে দেখেন অন্য কাঠামোয়। তাঁর ভূমিকায় এ আয়াত হলো যমীনে রাখা জরুরি খাদ্যসামগ্রীর বর্ণনা। তারপর তিনি ফাকিহার সংজ্ঞা দেন: যেসব গাছে এমন ফল ধরে যা আল্লাহর বান্দারা মজা করে খায়। কয়েকটির নামও বলেন: আঙুর, ডুমুর, ডালিম, আপেল, এমন আরও অনেক। ফলে তাফসীরকারদের কথায় দুটি ভাবনা পাশাপাশি থাকে। ফল একদিকে আনন্দের জিনিস, প্রয়োজনের বাইরে খাওয়া হয়। আবার জীবন টিকিয়ে রাখার রসদের তালিকাতেও তার নাম আছে। আয়াত দুটোর মাঝে কোনো দেয়াল তোলেনি, পাঠকেরও তোলার দরকার নেই।"
          },
          {
            "en": "The word explains itself through its own verb. Al-Qurtubi, as-Sa'di and Ibn Kaysan in al-Baghawi all reach for tafakkaha, to take enjoyment in something, when they gloss it: fakiha is what people tafakkah with. Fruit, in this vocabulary, is defined by the pleasure it gives rather than by botany. That suits a surah that counts its gifts one by one. Beside the Qur'an taught in 55:2 and clear speech given in 55:4, it lists something whose whole purpose, as these definitions put it, is to be enjoyed.",
            "bn": "শব্দটার ব্যাখ্যা লুকিয়ে আছে তারই ক্রিয়ায়। কুরতুবী, সা'দী আর বাগাভীর উদ্ধৃতিতে ইবন কায়সান, সবাই অর্থ বোঝাতে গিয়ে একই ধাতুর ক্রিয়া তাফাক্কাহা ব্যবহার করেছেন, যার মানে কোনো কিছু উপভোগ করা। অর্থাৎ ফাকিহা হলো তা-ই, যা মানুষ উপভোগ করে খায়। এই শব্দভান্ডারে ফলের পরিচয় উদ্ভিদবিদ্যা দিয়ে নয়, তা যে আনন্দ দেয় তা দিয়ে। সূরাটি এক এক করে নিয়ামত গোনে, তার সঙ্গে এটা বেশ মানানসই। ৫৫:২ আয়াতে কুরআন শেখানো, ৫৫:৪ আয়াতে স্পষ্ট ভাষা দান, আর তার পাশেই এমন এক দান, সংজ্ঞাগুলো যেমন বলে, যার পুরো উদ্দেশ্যই উপভোগ।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Palm Stands Apart",
          "bn": "খেজুর গাছ কেন আলাদা"
        },
        "p": [
          {
            "en": "Fruit in general is named first, and then the palm by itself. Ibn Kathir gives the reason: Allah singled it out for mention because of its honour and its benefit, fresh and dried. As-Sa'di spells the benefit out. The palm's clusters, he says, come out little by little until they are complete, and they become a staple that is eaten and stored, from which the resident and the traveller alike take provision, and at the same time a delicious fruit, among the finest of fruits.",
            "bn": "প্রথমে সাধারণভাবে ফলের কথা, তারপর আলাদা করে খেজুর গাছের নাম। ইবন কাসীর কারণটা বলেন: এর মর্যাদা আর উপকারের জন্য আল্লাহ একে আলাদা করে উল্লেখ করেছেন, তাজা অবস্থায়ও, শুকনো অবস্থায়ও। সা'দী সেই উপকার খুলে বলেন। তাঁর বর্ণনায় খেজুরের কাঁদি একটু একটু করে বের হয়, শেষে পূর্ণ হয়ে ওঠে। তখন তা হয় এমন খাদ্য, যা খাওয়াও যায়, জমিয়েও রাখা যায়। ঘরে থাকা মানুষ আর মুসাফির, দুজনেই তা থেকে পাথেয় নেয়। আবার সেটাই এক সুস্বাদু ফল, ফলের মধ্যে সেরাগুলোর একটি।"
          },
          {
            "en": "Ibn Kathir's phrase, ratban wa-yabisan, fresh and dried, carries most of that benefit: the same fruit serves while it is soft and again after it has dried. As-Sa'di's resident and traveller describe it from the side of use, since stored food feeds the person who stays at home and travels with the person who sets out. In his reading the palm joins the two things the previous section held side by side: a fruit eaten for pleasure, and a provision kept against need.",
            "bn": "ইবন কাসীরের ছোট্ট কথাটা, রাতবান ওয়া ইয়াবিসান, তাজা ও শুকনো, এই উপকারের বড় অংশ ধরে রাখে। একই ফল কাজে লাগে নরম থাকতে, আবার শুকিয়ে যাওয়ার পরেও। সা'দীর ঘরের মানুষ আর মুসাফির একই কথা বলে ব্যবহারের দিক থেকে। জমানো খাবার ঘরে থাকা মানুষের পেট ভরায়, আর যে পথে বের হয় তার সঙ্গী হয়। তাঁর পাঠে খেজুর গাছ সেই দুটি জিনিসকে এক জায়গায় আনে, যা আগের অংশে পাশাপাশি রাখা ছিল: আনন্দের জন্য খাওয়া ফল, আর প্রয়োজনের দিনের জন্য রেখে দেওয়া রসদ।"
          }
        ]
      },
      {
        "h": {
          "en": "Kimm, Whatever Covers a Thing",
          "bn": "কিম্ম: যা কিছু ঢেকে রাখে"
        },
        "p": [
          {
            "en": "The verse describes the palm by a single feature: dhat al-akmam, possessing akmam. At-Tabari gives the grammar: akmam is the plural of kimm, which is whatever something is wrapped inside. Al-Baghawi agrees that the singular is kimm and widens it. Everything that covers a thing, he says, is a kimm or kimma; the word for a shirt's sleeve comes from it, and a cap is called kimma. Ma'arif al-Qur'an renders it as the cover that surrounds and protects dates and other fruits in the beginning.",
            "bn": "আয়াত খেজুর গাছের পরিচয় দেয় একটিমাত্র বৈশিষ্ট্য দিয়ে: যাতুল আকমাম, আকমামওয়ালা। তাবারী ব্যাকরণটা বলে দেন। আকমাম হলো কিম্ম শব্দের বহুবচন, আর কিম্ম মানে যার ভেতরে কোনো কিছু মোড়ানো থাকে। বাগাভীও বলেন একবচন কিম্ম, তবে তিনি অর্থটা আরও ছড়িয়ে দেন। তাঁর কথায়, যা কিছু অন্য জিনিসকে ঢেকে রাখে, তা-ই কিম্ম বা কিম্মা। জামার হাতার নামও এখান থেকে এসেছে, আর টুপিকে বলা হয় কিম্মা। মাআরিফুল কুরআনের ভাষায় এটি সেই আবরণ, যা শুরুর দিকে খেজুর ও অন্যান্য ফলকে ঘিরে রাখে আর রক্ষা করে।"
          },
          {
            "en": "Al-Qurtubi gives the fullest word study, much of it from the lexicographer al-Jawhari. Kimma and kimama are the container of the palm's spathe and the cover of the blossom. A palm akammat when it put out its sheaths. A weaned camel calf is covered over out of concern for it until it grows strong. The kimam is also what is tied over a camel's mouth so that it cannot bite. The sleeve, kumm, belongs to the same family, and so does the round cap, so called because it covers the head.",
            "bn": "শব্দটা নিয়ে সবচেয়ে বিস্তারিত আলোচনা কুরতুবীর, যার বড় অংশ তিনি নিয়েছেন অভিধানবিদ জাওহারী থেকে। কিম্মা আর কিমামা হলো খেজুরের মুকুলের খোল, ফুলের ঢাকনা। খেজুর গাছ যখন খোল বের করে, তখন বলা হয় আকাম্মাত। দুধ ছাড়ানো উটের বাচ্চার প্রতি মমতায় তাকে ঢেকে রাখা হয়, যতক্ষণ না সে শক্ত হয়ে ওঠে, সেটাও এই ধাতু থেকে। উট যাতে কামড়াতে না পারে, সেজন্য তার মুখে যা বাঁধা হয়, তাও কিমাম। জামার হাতা কুম্ম একই পরিবারের শব্দ। গোল টুপিও তাই, কারণ তা মাথা ঢেকে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fibre, Rufat or Sheath",
          "bn": "আঁশ, রুফাত, নাকি খোল"
        },
        "p": [
          {
            "en": "Here the commentators genuinely differ, and at-Tabari lays out three sayings. The first is that the palm is wrapped in its fibre, al-lif. Abu Raja' asked al-Hasan about the phrase, and he answered that it was a sa'afa of fibre bound around it. Through Ma'mar, Qatada and al-Hasan say its akmam are its fibre; through Sa'id, Qatada says it is the fibre that is on the palm. Al-Qurtubi relays al-Hasan the same way: a palm is wrapped in fibre, and its kimam is the fibre at its neck.",
            "bn": "এখানে তাফসীরকারদের মধ্যে সত্যিকারের মতভেদ আছে। তাবারী তিনটি মত সাজিয়ে দেন। প্রথম মত: খেজুর গাছ তার আঁশে মোড়ানো, আরবিতে লীফ। আবু রাজা হাসানকে এ বাক্যাংশ সম্পর্কে জিজ্ঞেস করেছিলেন। তিনি বললেন, আঁশের তৈরি এক সাআফা, যা দিয়ে গাছটাকে বেঁধে রাখা হয়েছে। মা'মারের সূত্রে কাতাদা ও হাসান বলেন, এর আকমাম হলো এর আঁশ। সাঈদের সূত্রে কাতাদা বলেন, গাছের গায়ে যে আঁশ থাকে, সেটাই। কুরতুবীও হাসানের কথা একইভাবে আনেন: খেজুর গাছ আঁশে মোড়ানো থাকে, আর তার কিমাম হলো গলার কাছের আঁশ।"
          },
          {
            "en": "The second saying, again from Qatada but by another chain, is that the palm's akmam are its rufat, and at-Tabari keeps this as a separate view. Ibn Kathir reports it with the words it was said, attributes it to al-Hasan and Qatada, and glosses rufat as the fibre on the palm's neck, which brings it close to the first. Al-Baghawi's text has al-Hasan say that its akmam are its lafif, its wrapping. 'Ikrima, in al-Qurtubi, gives a different gloss altogether: dhat al-ahmal, the palm that carries loads.",
            "bn": "দ্বিতীয় মতটাও কাতাদার, তবে ভিন্ন সূত্রে: খেজুর গাছের আকমাম হলো তার রুফাত। তাবারী একে আলাদা মত হিসেবেই রাখেন। ইবন কাসীর 'বলা হয়' কথাটি দিয়ে এটি উল্লেখ করেন, হাসান ও কাতাদার নামে আনেন, আর রুফাতের অর্থ বলেন গাছের গলায় জড়ানো আঁশ। তাতে এ মত প্রথমটার কাছাকাছি চলে আসে। বাগাভীর পাঠে হাসান বলেন, এর আকমাম হলো এর লাফীফ, অর্থাৎ মোড়ক। কুরতুবীর উদ্ধৃতিতে ইকরিমা একেবারে আলাদা অর্থ দেন: যাতুল আহমাল, বোঝা বহনকারী গাছ।"
          },
          {
            "en": "The third saying is the sheath of the tal', the palm's young flower cluster. Ibn Kathir opens his account with it: Ibn Jurayj reports from Ibn 'Abbas (RA) that the akmam are the containers of the tal', and Ibn Kathir adds that more than one mufassir said the same. At-Tabari gives it from Ibn Zayd. Asked whether it was the tal', he said yes, it sits in a kimm until it splits open, and grain too is in akmam; then he recited 41:47. Ad-Dahhak, in al-Baghawi, says the word means sheaths, ghulf.",
            "bn": "তৃতীয় মত হলো তাল'-এর খোল। তাল' মানে খেজুর গাছের নতুন মুকুল। ইবন কাসীর তাঁর আলোচনা এ মত দিয়েই শুরু করেন। ইবন জুরাইজ ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, আকমাম হলো তাল'-এর আধার। ইবন কাসীর যোগ করেন, একাধিক মুফাসসির এ কথাই বলেছেন। তাবারী মতটি আনেন ইবন যায়দ থেকে। তাঁকে জিজ্ঞেস করা হয়েছিল, এটা কি তাল'? তিনি বললেন, হ্যাঁ, ফেটে বের হওয়া পর্যন্ত তা একটি কিম্মের ভেতর থাকে, আর শস্যদানাও থাকে আকমামে। তারপর তিনি ৪১:৪৭ আয়াত তিলাওয়াত করেন। বাগাভীর উদ্ধৃতিতে দাহহাক বলেন, শব্দটার অর্থ খোলস, আরবিতে গুলুফ।"
          },
          {
            "en": "Al-Baghawi's own gloss follows this third line: the containers in which the fruit is held, because the palm's fruit stays inside a casing until it splits. As-Sa'di, the Muyassar and Ma'arif al-Qur'an read it in the same way, as the vessel that holds the fruit. Among the commentaries fetched for this verse, then, the later glosses lean towards the sheath, while the early reports from al-Hasan and Qatada point to the fibre, and 'Ikrima's reading stands apart from both. The sources here keep all of these in view.",
            "bn": "বাগাভীর নিজের ব্যাখ্যাও এই তৃতীয় পথে চলে। তাঁর মতে আকমাম হলো সেই আধার, যার ভেতরে ফল থাকে, কারণ খেজুরের ফল না ফাটা পর্যন্ত খোলের ভেতরেই থাকে। সা'দী, মুয়াসসার আর মাআরিফুল কুরআনও একইভাবে পড়েন: ফল ধরে রাখার পাত্র। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার মধ্যে পরের যুগের ব্যাখ্যাগুলো ঝুঁকেছে খোলের দিকে। হাসান ও কাতাদার প্রথম যুগের বর্ণনাগুলো ইঙ্গিত করে আঁশের দিকে। আর ইকরিমার মত এ দুয়ের কোনোটার সঙ্গেই মেলে না। এখানকার সূত্রগুলো সব কটি মতকেই সামনে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Declines to Narrow",
          "bn": "তাবারী দুই অর্থই রাখেন"
        },
        "p": [
          {
            "en": "At-Tabari then states which saying he finds most correct, and his answer declines to choose between them. Allah described the palm as possessing akmam. The palm is wrapped in its fibre, and its tal' is wrapped in its juff, the dry husk around it. Allah did not restrict the statement to the fibre, nor to the husk of the tal'; He made it general. So, at-Tabari concludes, the phrase means a palm that has fibre in which it is wrapped and a tal' wrapped in its husk, and the word stays as general as Allah made it.",
            "bn": "এরপর তাবারী জানান, তাঁর কাছে কোন মত সবচেয়ে সঠিক। তাঁর উত্তর কোনো একটি মত বেছে নেয় না। আল্লাহ খেজুর গাছকে বলেছেন আকমামওয়ালা। গাছটা তার আঁশে মোড়ানো, আর তার তাল' মোড়ানো তার জুফফে, মানে চারপাশের শুকনো খোসায়। আল্লাহ কথাটাকে শুধু আঁশের মধ্যে আটকে রাখেননি, শুধু তাল'-এর খোসার মধ্যেও না। তিনি কথাটা ব্যাপক রেখেছেন। তাই তাবারীর সিদ্ধান্ত: এর অর্থ এমন খেজুর গাছ, যা আঁশে মোড়ানো, আর যার তাল' খোসার ভেতরে মোড়ানো। আল্লাহ শব্দটাকে যতটা ব্যাপক রেখেছেন, ততটাই ব্যাপক থাকবে।"
          },
          {
            "en": "This is at-Tabari's preference, and it should be read as his. It is a method as much as a verdict: where the wording is wide and nothing in the verse narrows it, he does not narrow it either. The other commentators do not all follow him. Ibn Kathir leads with the sheath and lists the fibre under it was said; al-Qurtubi sets al-Hasan, Ibn Zayd and 'Ikrima side by side without deciding between them. The reader can leave the difference where the sources leave it.",
            "bn": "এটা তাবারীর নিজের পছন্দ, তাঁর মত হিসেবেই একে পড়তে হবে। এ যতটা রায়, ততটাই একটা পদ্ধতি। শব্দ যেখানে প্রশস্ত আর আয়াতের ভেতরে কিছুই তাকে সংকুচিত করে না, সেখানে তিনিও তাকে সংকুচিত করেন না। অন্য তাফসীরকারেরা সবাই তাঁর পথে চলেননি। ইবন কাসীর শুরু করেন খোল দিয়ে, আর আঁশের মতটা রাখেন 'বলা হয়' শিরোনামে। কুরতুবী হাসান, ইবন যায়দ আর ইকরিমার কথা পাশাপাশি রাখেন, কোনোটার পক্ষে রায় দেন না। সূত্রগুলো মতভেদটাকে যেখানে রেখেছে, পাঠকও সেখানেই রাখতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "From Sheath to Ripened Cluster",
          "bn": "খোল থেকে পাকা কাঁদি"
        },
        "p": [
          {
            "en": "Ibn Kathir describes what the sheath does. It is the container in which the bunch first appears; then it splits open around the cluster, which becomes busr, the unripe date, then rutab, the fresh ripe date, and then ripens until it reaches full maturity. As-Sa'di describes the same opening: a container that splits away from the clusters, which come out little by little until they are complete. On this reading the akmam are a stage in a sequence, a covering that holds the fruit until the time comes to release it.",
            "bn": "খোলের কাজটা কী, ইবন কাসীর তা বর্ণনা করেন। এটি সেই আধার, যার ভেতরে কাঁদি প্রথম দেখা দেয়। তারপর খোল ফেটে যায় আর থোকাটা বেরিয়ে আসে। প্রথমে তা হয় বুসর, মানে কাঁচা খেজুর। তারপর রুতাব, মানে তাজা পাকা খেজুর। তারপর পুরোপুরি পেকে পূর্ণতায় পৌঁছায়। সা'দীও একই ফাটার কথা বলেন: একটি আধার, যা ফেটে কাঁদিগুলো থেকে আলাদা হয়ে যায়, আর কাঁদিগুলো একটু একটু করে বের হয়ে পূর্ণ হয়। এই পাঠে আকমাম একটা ধারাবাহিকতার একটি ধাপ। এমন এক আবরণ, যা ফলকে ধরে রাখে, ছেড়ে দেওয়ার সময় না আসা পর্যন্ত।"
          },
          {
            "en": "At this point Ibn Kathir relays a report through Ibn Abi Hatim, who introduces it with dhukira 'an, it was mentioned from, giving no connected chain of his own. In it ash-Sha'bi says that Caesar wrote to 'Umar ibn al-Khattab (RA) about a tree his envoys had described, and that 'Umar replied that the tree was known to them, identified it with the one Allah made grow for Maryam (AS) when she gave birth to 'Isa (AS), and closed by citing 3:59 and 3:60. It is mentioned only, and nothing is built on it. None of the commentaries fetched for this verse attaches a hadith to it.",
            "bn": "এখানে ইবন কাসীর ইবন আবী হাতিমের মাধ্যমে একটি বর্ণনা আনেন। ইবন আবী হাতিম সেটি শুরু করেন যুকিরা আন, অর্থাৎ 'অমুকের থেকে উল্লেখ করা হয়েছে' বলে। মানে এর জন্য তাঁর নিজের কোনো অবিচ্ছিন্ন সনদ নেই। বর্ণনায় শা'বী বলেন, রোমের কায়সার উমার ইবনুল খাত্তাব (রাঃ)-কে চিঠি লিখে এমন এক গাছের কথা জানতে চান, যার বিবরণ তাঁর দূতেরা দিয়েছিল। উমার (রাঃ) উত্তরে জানান, গাছটা তাঁদের দেশেই আছে। ঈসা (আঃ)-এর জন্মের সময় আল্লাহ মারইয়াম (আঃ)-এর জন্য যে গাছ জন্মিয়েছিলেন, এটা সেটাই। চিঠির শেষে তিনি ৩:৫৯ ও ৩:৬০ আয়াত উদ্ধৃত করেন। সনদ অবিচ্ছিন্ন নয় বলে বর্ণনাটা শুধু উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হচ্ছে না। এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Sweetness That Arrives Wrapped",
          "bn": "মিষ্টি আসে মোড়কে ঢাকা"
        },
        "p": [
          {
            "en": "The commentators keep to the plant, and a reflection drawn from them should stay close to it. Still, the vocabulary al-Qurtubi gathers is a vocabulary of covering for a purpose: a sleeve over the arm, a cap over the head, a cover over a young camel until it grows strong, a sheath over the tal' until it splits. Whether the akmam are the fibre round the trunk or the casing round the cluster, the palm this verse describes is a wrapped tree. The fruit that ends up in the hand was first kept out of sight.",
            "bn": "তাফসীরকারেরা গাছের কথাতেই থেকেছেন, তাঁদের কথা থেকে নেওয়া ভাবনাও গাছের কাছাকাছি থাকা উচিত। তবু কুরতুবী যে শব্দগুলো জড়ো করেছেন, সবই উদ্দেশ্য নিয়ে ঢেকে রাখার শব্দ। হাতের উপর জামার হাতা, মাথার উপর টুপি, শক্ত না হওয়া পর্যন্ত উটের বাচ্চার উপর ঢাকনা, ফেটে না যাওয়া পর্যন্ত মুকুলের উপর খোল। আকমাম কাণ্ডের আঁশ হোক কিংবা কাঁদির খোল, এ আয়াত যে খেজুর গাছের ছবি আঁকে, তা মোড়কে ঢাকা এক গাছ। যে ফল শেষে আমাদের হাতে আসে, তা প্রথমে চোখের আড়ালেই রাখা ছিল।"
          },
          {
            "en": "That gives the reader something to notice at the next meal. Fakiha is food beyond need, and it is named among the gifts all the same. The date is food that keeps, carried by the person who stays and the person who travels. Both reach the table after a long, covered growth that nobody watched. The sentence goes on in 55:12 to grain in its husk and fragrant plants, and then 55:13 asks its question. An honest answer begins with naming, one by one, what is already in front of us.",
            "bn": "পরের বার খেতে বসলে পাঠক এখান থেকে একটা জিনিস খেয়াল করতে পারেন। ফাকিহা প্রয়োজনের বাইরের খাবার, তবু নিয়ামতের তালিকায় তার নাম আছে। খেজুর এমন খাবার, যা সহজে নষ্ট হয় না, ঘরে থাকা মানুষও রাখে, মুসাফিরও সঙ্গে নেয়। দুটোই দস্তরখানে পৌঁছায় লম্বা সময় ঢাকা অবস্থায় বেড়ে ওঠার পর, যা কেউ চেয়ে দেখেনি। বাক্যটা ৫৫:১২ আয়াতে এগিয়ে যায় খোসায় ঢাকা শস্য আর সুগন্ধি গাছের দিকে, তারপর ৫৫:১৩ তার প্রশ্নটা করে। সৎ উত্তরের শুরু হয় চোখের সামনে যা আছে, তার নাম এক এক করে বলা দিয়ে।"
          }
        ]
      }
    ]
  },
  "55:12": {
    "sections": [
      {
        "h": {
          "en": "A Field and a Fragrance",
          "bn": "এক মাঠ শস্য, একটু সুবাস"
        },
        "p": [
          {
            "en": "Wa-l-habbu dhu l-'asfi wa-r-rayhan: and grain, possessing 'asf, and rayhan. These four Arabic words finish a sentence that began in 55:10, where Allah laid the earth down for living creatures, and ran on through the fruit and the sheathed palm of 55:11. At-Tabari supplies the link: and in it, that is, in the earth, is grain. The reflection on 55:11 treats the fruit and the palm, and that on 55:13 the question that follows; here we keep to the grain and its companion.",
            "bn": "ওয়াল হাব্বু যুল আসফি ওয়ার রায়হান: আর আছে আসফওয়ালা শস্য, আর রায়হান। আরবিতে চারটি শব্দ। এরা যে বাক্যটা শেষ করছে, তার শুরু ৫৫:১০ আয়াতে, যেখানে আল্লাহ প্রাণীকুলের জন্য যমীন বিছিয়ে দিলেন। মাঝে ৫৫:১১ আয়াতে এসেছে ফল আর আবরণে ঢাকা খেজুর গাছ। যোগসূত্রটা তাবারী ধরিয়ে দেন: আর তাতে, মানে যমীনে, আছে শস্য। ফল আর খেজুরের কথা আছে ৫৫:১১ আয়াতের আলোচনায়, আর পরের প্রশ্নটির কথা ৫৫:১৩ আয়াতের আলোচনায়। এখানে তাই কথা হবে শুধু শস্য আর তার পাশে যার নাম এসেছে তা নিয়ে।"
          },
          {
            "en": "Two of the four words divided the early commentators: 'asf and rayhan. For each of them at-Tabari lists several explanations with their chains, and more than one goes back to the same Companion, Ibn 'Abbas (RA). Nearly all the answers stay among things that come up from the ground, yet the reader's picture changes. Taken one way, the verse is about food from beginning to end. Taken another, it starts with a meal and closes with a scent.",
            "bn": "চারটি শব্দের দুটি নিয়ে প্রথম যুগের মুফাসসিরদের মধ্যে মতভেদ হয়েছে: আসফ আর রায়হান। দুটিরই কয়েকটি করে ব্যাখ্যা তাবারী সনদসহ সাজিয়ে দেন। একাধিক ব্যাখ্যা পৌঁছায় একই সাহাবীর কাছে, তিনি ইবন আব্বাস (রাঃ)। প্রায় সব উত্তরই মাটি থেকে গজানো জিনিসের মধ্যে থাকে, তবু পাঠকের চোখের ছবিটা বদলে যায়। এক অর্থে আয়াতটি আগাগোড়া খাবারের কথা। আরেক অর্থে শুরুটা খাবার দিয়ে, শেষটা ঘ্রাণ দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wheat, Barley and the Rest",
          "bn": "গম, যব আর বাকি সব দানা"
        },
        "p": [
          {
            "en": "Habb is grain, and the commentators fill the word with names. At-Tabari says it is the grain of wheat and barley, and ad-Dahhak says the same in a report he carries. Al-Qurtubi gives wheat, barley and the like. Al-Baghawi opens it fully: all the grains that are sown in the earth. As-Sa'di counts wheat, barley, sorghum and millet among them, and Ma'arif al-Qur'an mentions wheat, gram, rice, a kind of vetch and lentils. Several of these lists end with 'and others', so they are left open.",
            "bn": "হাব্ব মানে শস্যদানা। মুফাসসিররা শব্দটাকে ভরে দেন নানা শস্যের নামে। তাবারী বলেন, এ হলো গম আর যবের দানা। তাঁর আনা এক বর্ণনায় দাহহাকও তা-ই বলেন। কুরতুবী বলেন গম, যব ও এ ধরনের শস্য। বাগাভী দরজাটা পুরো খুলে দেন: যমীনে যত শস্য বোনা হয়, সব। সা'দী এর মধ্যে গোনেন গম, যব, জোয়ার ও বাজরা। মাআরিফুল কুরআন নাম নেয় গম, ছোলা, চাল, এক জাতের কলাই আর মসুরের। কয়েকটি তালিকার শেষেই 'ইত্যাদি' ধরনের কথা আছে। কাজেই তালিকাগুলো খোলা।"
          },
          {
            "en": "Ma'arif al-Qur'an then slows down over a single grain. Each grain of the food a person eats several times a day, it says, was created by Allah out of soil and water, in ways that astonish when they are thought about. It reads the verse as a brief pointer to all the natural things a human body needs. Under 55:11 the same commentary explained fruit as something usually eaten after the meal, for pleasure. Here the surah has come to the meal itself.",
            "bn": "মাআরিফুল কুরআন এরপর একটিমাত্র দানার সামনে এসে থামে। মানুষ দিনে কয়েকবার যে খাবার খায়, তার প্রতিটি দানা আল্লাহ সৃষ্টি করেছেন মাটি আর পানি থেকে। কীভাবে, তা ভাবতে বসলে অবাক হতে হয়। এ তাফসীরের মতে, মানুষের শরীরের জন্য প্রকৃতির যা যা দরকার, আয়াতটি অল্প কথায় সেসবের দিকেই ইশারা করছে। ৫৫:১১ আয়াতে একই তাফসীর বলেছিল, ফল সাধারণত খাওয়া হয় খাবারের পরে, মজার জন্য। এখানে সূরাটি এসে পৌঁছেছে মূল খাবারে।"
          }
        ]
      },
      {
        "h": {
          "en": "'Asf: Straw, Leaf or Husk",
          "bn": "আসফ: খড়, পাতা, নাকি খোসা"
        },
        "p": [
          {
            "en": "The answer with the most names behind it is straw, tibn. At-Tabari relays it from Ibn 'Abbas (RA) through 'Ali ibn Abi Talha, and from Qatada and ad-Dahhak; al-Qurtubi adds al-Hasan. A second report from Ibn 'Abbas describes the green leaf of a crop whose heads have been cut, which is called 'asf once it dries. Al-Baghawi and al-Qurtubi set 105:5 beside it, where the word appears again: like eaten 'asf. At-Tabari's own wording makes room for both, since he calls 'asf the leaf that comes from the grain, and the straw when it has dried.",
            "bn": "এ কিতাবগুলোতে সবচেয়ে বেশি জনের নামে আসা উত্তর হলো তিবন, মানে খড়। তাবারী এটি আনেন আলী ইবন আবি তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে, আর কাতাদা ও দাহহাক থেকে। কুরতুবী যোগ করেন হাসানের নাম। ইবন আব্বাসের আরেক বর্ণনায় আছে সেই ফসলের সবুজ পাতার কথা, যার শীষ কেটে নেওয়া হয়েছে। শুকিয়ে গেলে তার নাম আসফ। বাগাভী ও কুরতুবী এর পাশে রাখেন ১০৫:৫ আয়াত, যেখানে শব্দটা আবার এসেছে: খেয়ে ফেলা আসফের মতো। তাবারীর নিজের কথায় দুটিরই জায়গা আছে। তাঁর মতে আসফ হলো শস্যগাছের পাতা, আর শুকালে খড়।"
          },
          {
            "en": "Mujahid, in at-Tabari, says 'asf is the leaf of anything. Sa'id calls it the young greens of the crop, and al-Qurtubi, who names him as Sa'id ibn Jubayr, explains this as its first growth. A third report from Ibn 'Abbas (RA) says simply: the crop. One chain from ad-Dahhak makes it the wheat and barley themselves, though other chains from him say straw. As-Sa'di thinks of the stalk that is threshed. The Muyassar and Ma'arif al-Qur'an take it as the covering of the grain, its husk.",
            "bn": "তাবারীতে মুজাহিদ বলেন, যেকোনো কিছুর পাতাই আসফ। সাঈদ বলেন, ফসলের কচি সবুজ অংশ। কুরতুবী তাঁর পুরো নাম বলেন সাঈদ ইবন জুবায়র, আর কথাটার ব্যাখ্যা দেন ফসলের প্রথম অঙ্কুর হিসেবে। ইবন আব্বাস (রাঃ) থেকে তৃতীয় এক বর্ণনায় আছে এক কথার উত্তর: ফসল। দাহহাকের একটি সূত্রে আসফ মানে খোদ গম আর যব, যদিও তাঁর অন্য সূত্রগুলো বলে খড়। সা'দীর চোখে এ হলো মাড়াই করা ডাঁটা। মুয়াসসার ও মাআরিফুল কুরআন একে ধরে দানার আবরণ, অর্থাৎ খোসা।"
          },
          {
            "en": "Al-Qurtubi also listens to how the Arabs used the word. They said, we went out to na'sif the crop, when they cut some of it before it was ripe. In his version of Ibn 'Abbas's gloss, 'asf is the straw and leaf that the winds blow about, ta'sifuhu. Heard together, these uses gather round the parts of a field that are cut early, scattered by wind or left when the grain is taken. The verse names that part too.",
            "bn": "আরবরা শব্দটা কীভাবে ব্যবহার করত, কুরতুবী সেদিকেও কান দেন। পাকার আগে ফসলের কিছুটা কেটে নিলে তারা বলত, আমরা ফসল 'আসফ' করতে বেরিয়েছিলাম। ইবন আব্বাসের (রাঃ) ব্যাখ্যা তাঁর কিতাবে এসেছে এভাবে: আসফ হলো ফসলের সেই খড় ও পাতা, বাতাস যা উড়িয়ে নেয়। সব মিলিয়ে শব্দটা ঘোরে মাঠের সেই অংশ ঘিরে, যা আগেভাগে কাটা পড়ে, বাতাসে ওড়ে, বা দানা তুলে নেওয়ার পর পড়ে থাকে। আয়াতটি সেই অংশেরও নাম নিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "From First Leaf to Ear",
          "bn": "প্রথম পাতা থেকে শীষ"
        },
        "p": [
          {
            "en": "Ibn Kaysan, whom al-Baghawi quotes, tells the word as a story of growth. 'Asf is the leaf of everything from which grain comes. The plant shows first as leaf, and that is the 'asf; then it becomes stalks; then Allah brings about sheaths in it; then, inside the sheaths, He brings about the grain. In this telling the 'asf is where the grain begins. The leaf that ends as straw was once the first sign of the harvest.",
            "bn": "বাগাভী ইবন কাইসানের যে কথা আনেন, তাতে শব্দটা হয়ে ওঠে বেড়ে ওঠার গল্প। যা কিছু থেকে শস্য বের হয়, তার পাতাই আসফ। গাছটা প্রথমে দেখা দেয় পাতা হয়ে, সেটাই আসফ। তারপর হয় ডাঁটা। তারপর আল্লাহ তাতে খোল তৈরি করেন, আর খোলের ভেতর তৈরি করেন দানা। এ বর্ণনায় দানার শুরুটাই আসফ। যে পাতা শেষে খড় হয়ে পড়ে থাকে, ফসলের প্রথম লক্ষণ ছিল সেটাই।"
          },
          {
            "en": "Ibn Kathir offers a picture of his own, adding that Allah knows best. Grain such as wheat and barley, while it is growing, has an 'asf, which is what is on the ear, and a rayhan, which is the leaf wrapped round its stem. Under 'it was said' he gives another order: 'asf is the leaf when the crop first comes up, and rayhan the leaf once the grain has set. He ends with a poem by Zayd ibn 'Amr ibn Nufayl that asks who makes the grain sprout in the soil; the reflection on 22:63 gives its lines.",
            "bn": "ইবন কাসীর নিজে একটা ছবি আঁকেন, সঙ্গে বলে দেন, আল্লাহই ভালো জানেন। গম বা যবের মতো শস্য যখন বাড়তে থাকে, তার আসফও থাকে, রায়হানও থাকে। শীষের গায়ে যা থাকে তা আসফ, আর কাণ্ড জড়িয়ে থাকা পাতা হলো রায়হান। 'বলা হয়' কথাটি দিয়ে তিনি আরেকটি ক্রম দেন: ফসল প্রথম গজালে যে পাতা, তা আসফ, আর দানা বাঁধার পরের পাতা রায়হান। শেষে আনেন যায়দ ইবন আমর ইবন নুফায়লের কবিতা, যেখানে প্রশ্ন করা হয়েছে মাটিতে শস্য গজান কে। চরণগুলো আছে ২২:৬৩ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Rayhan: Provision or Perfume",
          "bn": "রায়হান: রিযিক, নাকি সুগন্ধ"
        },
        "p": [
          {
            "en": "The last word is the most disputed. One group hears provision, rizq. 'Ikrima relays from Ibn 'Abbas (RA) that every rayhan in the Qur'an is provision, and at-Tabari gives the same meaning from Mujahid and ad-Dahhak. Al-Baghawi calls it the view of the majority. The usage was alive in speech: the Arabs said, we went out seeking Allah's rayhan and His provision, and, glory be to You and Your rayhan, meaning the provision You give. Al-Qurtubi reports from ad-Dahhak that this is the dialect of Himyar.",
            "bn": "সবচেয়ে বেশি মতভেদ শেষ শব্দটি নিয়ে। একদল এতে শোনেন রিযিকের কথা। ইকরিমা ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, কুরআনে যত রায়হান আছে, সবই রিযিক। তাবারী মুজাহিদ ও দাহহাক থেকেও একই অর্থ আনেন। বাগাভী বলেন, এটাই অধিকাংশের মত। মুখের ভাষায় ব্যবহারটা চালু ছিল। আরবরা বলত, আমরা আল্লাহর রায়হান আর তাঁর রিযিকের খোঁজে বের হলাম। আবার বলত, আপনি পবিত্র, আর আপনার রায়হান চাই, মানে আপনার দেওয়া রিযিক। কুরতুবী দাহহাক থেকে জানান, এটি হিময়ারের ভাষা।"
          },
          {
            "en": "Others hear the fragrant plant itself. Al-Hasan says: it is this rayhan of yours. Ibn Zayd says: the sweet herbs whose scent is noticed. Another report from Ibn 'Abbas (RA) says it is the rayhan that the earth grows. The Muyassar takes this side with every plant of pleasant smell. At-Tabari records smaller views as well: the green of the crop, from Ibn 'Abbas again; whatever stands on a stalk, from Sa'id; and, in one report through Sa'id ibn Jubayr from Ibn 'Abbas, the wind.",
            "bn": "অন্যরা শোনেন খোদ সুগন্ধি গাছটির কথা। হাসান বলেন, এ তো তোমাদের এই রায়হানই। ইবন যায়দ বলেন, সেই সব সুবাসিত লতাপাতা যার ঘ্রাণ পাওয়া যায়। ইবন আব্বাস (রাঃ) থেকে আরেক বর্ণনায় আছে, যমীন যে রায়হান গজায়, তা-ই। মুয়াসসারও এদিকে: সুন্দর ঘ্রাণের প্রতিটি উদ্ভিদ। তাবারী কয়েকটি ছোট মতও লিখে রাখেন। একটি ফসলের সবুজ অংশ, এটিও ইবন আব্বাসের নামে। একটি সাঈদের: যা কিছু ডাঁটার উপর দাঁড়ায়। আর সাঈদ ইবন জুবায়রের সূত্রে ইবন আব্বাস থেকে এক বর্ণনায় আছে বাতাস।"
          },
          {
            "en": "At-Tabari chooses provision here, and says why: Allah has just described the grain by its leaf and straw, so the fitting partner for that is the grain that is eaten, which comes from the same plant. Under 56:89, where the word meets a dying person, he chooses the fragrant plant instead, as the reflection there shows. As-Sa'di leaves two doors open. If rayhan is everything people eat, the verse moves from one staple to all provision. If it is the known plant, Allah is reminding His servants of scents that gladden the spirit.",
            "bn": "তাবারী এখানে রিযিক অর্থটি বেছে নেন, কারণও বলেন। আল্লাহ এইমাত্র শস্যের বর্ণনা দিলেন তার পাতা আর খড় দিয়ে। এর সঙ্গে তাই মানায় সেই দানা, যা খাওয়া হয় আর যা একই গাছ থেকে আসে। অথচ ৫৬:৮৯ আয়াতে, যেখানে শব্দটা এসেছে মৃত্যুপথযাত্রীর জন্য, তিনি বেছে নেন সুগন্ধি গাছ। সেই আয়াতের আলোচনায় তা আছে। সা'দী দুটি দরজাই খোলা রাখেন। রায়হান যদি মানুষের সব খাবার হয়, তবে আয়াতটি একটি প্রধান খাদ্য থেকে গেছে সব রিযিকের দিকে। আর পরিচিত গাছটি হলে আল্লাহ বান্দাদের মনে করিয়ে দিচ্ছেন সেই ঘ্রাণের কথা, যা প্রাণ জুড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Ending, Three Recitations",
          "bn": "এক শেষ, তিন কিরাআত"
        },
        "p": [
          {
            "en": "How the verse is recited bears on its meaning. Al-Qurtubi and al-Baghawi call it the common reading when all the nouns are raised: wa-l-habbu dhu l-'asfi wa-r-rayhanu. They join back to the fruit of 55:11, so the earth holds fruit, and palms, and grain, and rayhan as a gift of its own. At-Tabari ascribes this to the reciters of Madinah and Basra in general, with some from Makkah and Kufa. He supposes that those who chose it had the fragrant plant in mind.",
            "bn": "আয়াতটি কীভাবে পড়া হয়, তার ছাপ অর্থেও পড়ে। কুরতুবী ও বাগাভী সাধারণের কিরাআত বলেন সেটিকে, যেখানে সব কটি বিশেষ্য পেশ দিয়ে পড়া হয়: ওয়াল হাব্বু যুল আসফি ওয়ার রায়হানু। তখন এরা জুড়ে যায় ৫৫:১১ আয়াতের ফলের সঙ্গে। যমীনে আছে ফল, আছে খেজুর, আছে শস্য, আর আলাদা এক দান হিসেবে আছে রায়হান। তাবারীর হিসাবে এভাবে পড়েছেন মদীনা ও বসরার কারিরা সাধারণভাবে, সঙ্গে মক্কা ও কুফার কেউ কেউ। তাঁর ধারণা, যাঁরা এটি বেছে নিয়েছেন, তাঁদের মনে ছিল সুগন্ধি গাছটি।"
          },
          {
            "en": "Hamza and al-Kisa'i read the last word as wa-r-rayhani, joined to 'asf. Now the grain possesses two things, its 'asf and its rayhan. At-Tabari, who ascribes this to the Kufan reciters in general, finds it the better of the two readings he discusses, since it suits his view that rayhan is provision: grain that has leaf and straw, and has food to be eaten. That judgement is his own. Al-Qurtubi explains the same reading gently: the 'asf is provision for animals and the rayhan is provision for people.",
            "bn": "হামযা ও কিসাঈ শেষ শব্দটি পড়েন যের দিয়ে, ওয়ার রায়হানি, আসফের সঙ্গে জুড়ে। তখন শস্যের সঙ্গেই থাকে দুটি জিনিস: তার আসফ আর তার রায়হান। তাবারী এটিকে কুফার কারিদের সাধারণ কিরাআত বলেন। যে দুটি কিরাআত নিয়ে তিনি আলোচনা করেন, তার মধ্যে এটিই তাঁর কাছে বেশি মানানসই, কারণ রায়হান মানে রিযিক, তাঁর এ মতের সঙ্গে এটি মেলে। শস্যের আছে পাতা ও খড়, আবার আছে খাওয়ার দানা। এ বিচার তাঁর নিজের। একই কিরাআতের সহজ ব্যাখ্যা দেন কুরতুবী: আসফ পশুর রিযিক, রায়হান মানুষের রিযিক।"
          },
          {
            "en": "Ibn 'Amir gives the nouns an a-ending: wa-l-habba dha l-'asfi wa-r-rayhana. Al-Qurtubi offers two ways to hear it. They may follow on from the earth in 55:10, or a verb may be understood before them: and He created the grain. On the second, he says, it is good to pause at the end of 55:11 and begin afresh here. Al-Baghawi explains it in a similar way: He created man, and He created these things. All three recitations describe the same field.",
            "bn": "ইবন আমির বিশেষ্যগুলো পড়েন যবর দিয়ে: ওয়াল হাব্বা যাল আসফি ওয়ার রায়হানা। কুরতুবী এটি বোঝার দুটি পথ দেখান। হয় এরা ৫৫:১০ আয়াতের যমীনের সঙ্গে জুড়ে আছে, নয়তো আগে একটি ক্রিয়া ধরে নিতে হবে: আর তিনি সৃষ্টি করেছেন শস্য। দ্বিতীয় পথে, তিনি বলেন, ৫৫:১১ আয়াতের শেষে থেমে এখান থেকে নতুন করে শুরু করা সুন্দর। বাগাভীর ব্যাখ্যাও কাছাকাছি: তিনি মানুষ সৃষ্টি করেছেন, আর সৃষ্টি করেছেন এসব জিনিস। তিনটি কিরাআতই একই মাঠের কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Portion for the Animals",
          "bn": "পশুরও ভাগ আছে"
        },
        "p": [
          {
            "en": "Why mention the husk at all, when nobody sits down to eat it? Several of the commentators answer with the animals. As-Sa'di says the straw of the threshed stalk benefits livestock and others. The Muyassar reads grain in its husk as provision for you and for your livestock. Al-Baghawi sums up the passage briefly: He mentioned the food of people and of livestock, and then He addressed jinn and mankind.",
            "bn": "খোসা তো কেউ খেতে বসে না, তাহলে এর নাম নেওয়া কেন? কয়েকজন মুফাসসির উত্তর দেন পশুদের কথা বলে। সা'দী বলেন, মাড়াই করা ডাঁটার খড় গবাদি পশু ও অন্যদের কাজে লাগে। মুয়াসসার খোসাওয়ালা শস্যকে পড়ে তোমাদের ও তোমাদের পশুদের রিযিক হিসেবে। বাগাভী পুরো অংশটা অল্প কথায় গুছিয়ে দেন: তিনি মানুষ ও পশুর খাবারের কথা বললেন, তারপর সম্বোধন করলেন জিন ও মানুষকে।"
          },
          {
            "en": "Ma'arif al-Qur'an follows the husk further. It protected each grain from insects until the grain was ripe, and then it became fodder. Fodder keeps the animals, and the animals give people milk and carry them and their loads from place to place. So the commentary counts the husk as another bounty beside the grain. What people set aside returns to them by another road, and other creatures have had their share of Allah's provision on the way.",
            "bn": "মাআরিফুল কুরআন খোসার পিছু পিছু আরও কিছু দূর যায়। দানা পাকা পর্যন্ত খোসা তাকে পোকামাকড় থেকে বাঁচিয়েছে, তারপর নিজে হয়েছে পশুর খাবার। সেই খাবারে পশু বাঁচে। পশু মানুষকে দুধ দেয়, মানুষ আর তার বোঝা এক জায়গা থেকে আরেক জায়গায় বয়ে নেয়। এ তাফসীর তাই শস্যের পাশে খোসাকেও আরেকটি নিয়ামত হিসেবে গোনে। মানুষ যা সরিয়ে রাখে, তা অন্য পথ ঘুরে তার কাছেই ফেরে। মাঝপথে অন্য প্রাণীরাও আল্লাহর রিযিকে নিজেদের ভাগ পেয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Light to Carry, Sweet to Smell",
          "bn": "বইতে হালকা, ঘ্রাণে মিষ্টি"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a sound hadith to this verse. Al-Qurtubi cites one line about children while explaining the word, without a collection or a grading, so it is only mentioned. A general narration in Sahih Muslim (2253), not tied to this verse, does use the word rayhan, which the published English renders as flower: \"Abu Huraira reported Allah's Messenger (ﷺ) as saying: He who is presented with a flower should not reject it, for it is light to carry and pleasant in odour.\"",
            "bn": "এখানে যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি। শব্দটা বোঝাতে গিয়ে কুরতুবী সন্তান নিয়ে একটি কথা আনেন, তবে কোন কিতাবের আর কোন মানের তা বলেন না। তাই শুধু উল্লেখটুকুই থাকল। সহীহ মুসলিমে (২২৫৩) একটি সাধারণ হাদীস আছে, এ আয়াতের সঙ্গে বাঁধা নয়, তবে তাতে রায়হান শব্দটিই এসেছে। আবু হুরায়রা (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: \"যার সামনে রায়হান পেশ করা হয়, সে যেন তা ফিরিয়ে না দেয়। কারণ তা বইতে হালকা, ঘ্রাণে সুন্দর।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "On the reading that takes rayhan as the fragrant plant, the narration is a good companion to the verse. A sprig of it fills no stomach and costs the giver little, and still the Prophet ﷺ asked that it be accepted. As-Sa'di describes the scents Allah has made easy to find on the earth as things that gladden spirits and open hearts. A gift may be small in the hand and still deserve thanks.",
            "bn": "যাঁরা রায়হান বলতে সুগন্ধি গাছ বোঝেন, তাঁদের পাঠে হাদীসটি আয়াতের সুন্দর সঙ্গী। এর একটা ডালে পেট ভরে না, যে দেয় তারও তেমন খরচ হয় না। তবু নবী ﷺ বলেছেন তা যেন ফেরানো না হয়। যমীনে আল্লাহ যেসব ঘ্রাণ সহজ করে দিয়েছেন, সা'দী সেগুলোর কথা বলেন এভাবে: এতে প্রাণ আনন্দ পায়, মন খুলে যায়। দান হাতে ছোট হলেও শুকরিয়ার যোগ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Plate Is Empty",
          "bn": "থালা খালি হওয়ার আগে"
        },
        "p": [
          {
            "en": "What follows is our own reflection, drawn from the glosses above. Most of us meet grain at the very end of its journey, cooked and on a plate. The verse takes us back to the field, where the same plant is leaf, then stalk, then ear, and where the straw lies beside the harvest. All of it is given. A person could begin with one meal today: name the grain, think of the soil, the water and the workers behind it, and waste as little as possible.",
            "bn": "এবার আমাদের নিজেদের কিছু ভাবনা, উপরের ব্যাখ্যাগুলো থেকেই নেওয়া। শস্যের সঙ্গে আমাদের বেশির ভাগের দেখা হয় তার যাত্রার একেবারে শেষে, রান্না হয়ে থালায় ওঠার পর। আয়াতটি আমাদের ফিরিয়ে নেয় মাঠে। সেখানে একই গাছ প্রথমে পাতা, তারপর ডাঁটা, তারপর শীষ, আর ফসলের পাশেই পড়ে থাকে খড়। এর সবটুকুই দান। আজ একবেলার খাবার দিয়েই শুরু করা যায়। শস্যটার নাম নিন, ভাবুন এর পেছনের মাটি, পানি আর খেটে খাওয়া মানুষগুলোর কথা, আর যত কম পারেন নষ্ট করুন।"
          },
          {
            "en": "The field also teaches sharing. A general hadith in al-Bukhari (2320), quoted in the reflection on 2:267, counts as charity whatever a bird, a person or an animal eats from what a Muslim has sown. The husk and the scent belong to the same lesson: a crop does good beyond the one who owns it. Then 55:13 puts its question to jinn and mankind. Someone who has just named the bread, the fodder and the fragrance already has the beginning of an honest answer.",
            "bn": "মাঠ ভাগ করে নিতেও শেখায়। বুখারীতে (২৩২০) একটি সাধারণ হাদীস আছে, ২:২৬৭ আয়াতের আলোচনায় তা উদ্ধৃত হয়েছে। মুসলিম যা বোনে, তা থেকে পাখি, মানুষ বা পশু যা-ই খায়, তা তার জন্য সদকা হিসেবে গণ্য হয়। খোসা আর সুবাসও একই শিক্ষা দেয়: ফসলের উপকার মালিকের ঘরেই আটকে থাকে না। এরপর ৫৫:১৩ জিন ও মানুষের সামনে তার প্রশ্ন রাখে। যে এইমাত্র রুটি, পশুর খাবার আর সুগন্ধের নাম নিল, সৎ উত্তরের শুরুটা তার হাতে এসে গেছে।"
          }
        ]
      }
    ]
  },
  "55:13": {
    "sections": [
      {
        "h": {
          "en": "First of Thirty-One Askings",
          "bn": "একত্রিশ প্রশ্নের প্রথমটি"
        },
        "p": [
          {
            "en": "Fa-bi-ayyi ala'i rabbikuma tukadhdhiban: then which of the favours of your Lord will you two deny? Four Arabic words, and in Surah ar-Rahman they come back again and again. Counted in the Arabic text, the same four words stand as a whole verse thirty-one times, from here at 55:13 to 55:77, the verse before the surah's last. This is the first time the question is asked, and it is asked only after twelve verses have laid out what it will be asking about.",
            "bn": "ফাবিআইয়ি আলায়ি রাব্বিকুমা তুকাযযিবান: অতএব তোমরা দুজন তোমাদের রবের কোন নিয়ামতকে অস্বীকার করবে? আরবিতে মাত্র চারটি শব্দ, অথচ সূরা আর-রহমানে এরা ফিরে আসে বারবার। আরবি পাঠ গুনে দেখলে এই চার শব্দ পুরো একটি আয়াত হয়ে এসেছে একত্রিশবার, এখানে ৫৫:১৩ থেকে ৫৫:৭৭ পর্যন্ত। শেষেরটি সূরার শেষ আয়াতের ঠিক আগের আয়াত। প্রশ্নটা এখানে প্রথমবার উঠছে। তবে ওঠার আগে বারোটি আয়াত মেলে ধরেছে, প্রশ্নটা ঠিক কী নিয়ে।"
          },
          {
            "en": "Al-Qurtubi retraces those twelve verses in the words of Muhammad ibn Ali at-Tirmidhi, not Abu Isa at-Tirmidhi, whose hadith collection is cited below. The surah opens with the name ar-Rahman, he says, so that servants know all it then describes reaches them from His mercy: He taught the Qur'an, created man, set sun and moon to a reckoning, made star and tree prostrate, raised the sky, set down the balance, which is justice, and laid out the earth for the creatures. The name at 55:1 and the scale at 55:9 have articles of their own here.",
            "bn": "কুরতুবী এই বারোটি আয়াতের দিকে আবার ফিরে তাকান মুহাম্মাদ ইবন আলী তিরমিযীর কথায়। ইনি আবু ঈসা তিরমিযী নন, যাঁর হাদীসগ্রন্থের কথা সামনে আসবে। তাঁর মতে সূরাটি আর-রহমান নাম দিয়ে শুরু হয়েছে, যাতে বান্দারা জানে, এরপর যা কিছুর বর্ণনা আসছে সবই তাদের কাছে পৌঁছেছে তাঁর রহমত থেকে। তিনি কুরআন শিখিয়েছেন, মানুষ সৃষ্টি করেছেন, সূর্য ও চাঁদকে হিসাবে বেঁধেছেন, তারা ও গাছকে সিজদায় নত করেছেন, আকাশ উঁচু করেছেন, মানদণ্ড রেখেছেন, আর সেই মানদণ্ড হলো ন্যায়। জমিন বিছিয়েছেন সৃষ্টিকুলের জন্য। ৫৫:১ আয়াতের নাম আর ৫৫:৯ আয়াতের দাঁড়িপাল্লা নিয়ে এখানে আলাদা লেখা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ala': Gifts or Power",
          "bn": "আলা: নিয়ামত, না কুদরত"
        },
        "p": [
          {
            "en": "At-Tabari glosses the verse as: which of your Lord's favours, ni'am, from among these favours, O company of jinn and mankind, do you two deny? The reports he brings agree on the word. Al-Hasan says: which favour of your Lord do you deny. Ibn Abbas, in another report, says: which favour of Allah. Qatada says it is spoken to the jinn and mankind: which of Allah's favours. The Muyassar and as-Sa'di widen the scope in two adjectives: favours of religion and favours of this world, ad-diniyya wa-d-dunyawiyya.",
            "bn": "তাবারী আয়াতের অর্থ করেন এভাবে: হে জিন ও মানুষের দল, এই নিয়ামতগুলোর মধ্যে তোমাদের রবের কোন নিয়ামতকে তোমরা দুজন অস্বীকার করবে? তিনি যেসব বর্ণনা আনেন, শব্দটার অর্থে সবাই একমত। হাসান বলেন, তোমাদের রবের কোন নিয়ামত তোমরা অস্বীকার করবে। আরেক বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, আল্লাহর কোন নিয়ামত। কাতাদা বলেন, কথাটা জিন ও মানুষকে বলা হচ্ছে: আল্লাহর কোন কোন নিয়ামত? মুয়াসসার আর সা'দী দুটি বিশেষণে পরিধিটা বাড়িয়ে দেন: দ্বীনের নিয়ামত আর দুনিয়ার নিয়ামত।"
          },
          {
            "en": "Al-Qurtubi states that ala' means favours, an-ni'am, and calls this the saying of all the commentators. He adds that the singular comes in four forms, which an-Nahhas recorded from the dialects of the Arabs. Ma'arif al-Qur'an, writing in English, calls ala' a plural and spreads its meaning across a row of near-synonyms: benefits, benefaction, favour, boon, blessing or bounty. On this gloss the question asks about gifts, each of them received.",
            "bn": "কুরতুবী বলেন, আলা মানে নিয়ামত, আর এটাই সব মুফাসসিরের কথা। তিনি আরও জানান, শব্দটির একবচন চারটি রূপে আসে। নাহহাস আরবদের বিভিন্ন উপভাষা থেকে রূপগুলো লিখে রেখেছেন। মাআরিফুল কুরআনের ইংরেজি পাঠ আলাকে বহুবচন বলে, আর এর অর্থ ছড়িয়ে দেয় কাছাকাছি কয়েকটি শব্দে: উপকার, অনুগ্রহ, দান, বরকত, নিয়ামত। এই অর্থে প্রশ্নটা পাওয়া উপহার নিয়ে, যার প্রতিটি হাতে এসে পৌঁছেছে।"
          },
          {
            "en": "Yet al-Qurtubi then records a second gloss. Ibn Zayd said ala' here is al-qudra, power, so the question runs: which power of your Lord do you two deny? At-Tabari carries Ibn Zayd's words directly: your creation was thus and thus, so which of Allah's power do you deny, O two weighty kinds, jinn and mankind. Al-Qurtubi adds that al-Kalbi said the same, and that Muhammad ibn Ali at-Tirmidhi chose it. Both glosses sit in his text side by side, and the first is the one he calls universal.",
            "bn": "তবু কুরতুবী এরপর দ্বিতীয় একটি ব্যাখ্যাও লেখেন। ইবন যায়দ বলেছেন, এখানে আলা মানে কুদরত, অর্থাৎ ক্ষমতা। তখন প্রশ্ন দাঁড়ায়: তোমাদের রবের কোন কুদরতকে তোমরা দুজন অস্বীকার করবে? তাবারী ইবন যায়দের কথা সরাসরি উদ্ধৃত করেন: তোমাদের সৃষ্টি হয়েছে এভাবে এভাবে, তাহলে হে দুই ভারী জাতি, জিন ও মানুষ, আল্লাহর কোন কুদরতকে তোমরা অস্বীকার করবে? কুরতুবী যোগ করেন, কালবীও একই কথা বলেছেন, আর মুহাম্মাদ ইবন আলী তিরমিযী এটিই বেছে নিয়েছেন। দুটি ব্যাখ্যাই তাঁর লেখায় পাশাপাশি আছে। তবে সবার কথা বলে তিনি প্রথমটিকেই উল্লেখ করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Jinn and Mankind Addressed",
          "bn": "সম্বোধন জিন ও মানুষকে"
        },
        "p": [
          {
            "en": "Rabbikuma, your Lord, and tukadhdhiban, you two deny, are both dual. At-Tabari raises the objection himself: how can two be addressed when the surah had named only one, al-insan, man? His answer is that the address turns to man and the jinn, and he points to what follows: 55:14 and 55:15, man created from dry clay like pottery, the jinn from a smokeless flame of fire. Ibn Kathir reads it the same way, O company of the two weighty kinds, mankind and jinn, names Mujahid and others for it, and says the context after it shows this.",
            "bn": "রাব্বিকুমা, তোমাদের দুজনের রব, আর তুকাযযিবান, তোমরা দুজন অস্বীকার করবে, দুটোই দ্বিবচন। তাবারী নিজেই আপত্তিটা তোলেন: সূরার শুরুতে তো একজনেরই নাম এসেছে, আল-ইনসান, মানুষ। তাহলে দুজনকে ডাকা হলো কীভাবে? তাঁর জবাব, সম্বোধন এখানে ফিরে গেছে মানুষ ও জিনের দিকে। প্রমাণ হিসেবে তিনি দেখান পরের কথা: ৫৫:১৪ ও ৫৫:১৫, মানুষের সৃষ্টি পোড়ামাটির মতো শুকনো মাটি থেকে, জিনের সৃষ্টি ধোঁয়াহীন আগুনের শিখা থেকে। ইবন কাসীরও একইভাবে পড়েন: হে দুই ভারী জাতি, মানুষ ও জিন। তিনি এ মতের জন্য মুজাহিদ ও আরও অনেকের নাম নেন, আর বলেন, পরের প্রসঙ্গই এটা দেখিয়ে দেয়।"
          },
          {
            "en": "Al-Qurtubi calls this the saying of the majority, al-jumhur, and gathers its supports. Al-anam in 55:10, the creatures for whom the earth was laid, covers both kinds. The pairing of man's creation with the jinn's shows that what comes before and after concerns them both. The surah later says, we shall attend to you, O two weighty kinds, at 55:31, and calls out, O company of jinn and mankind, at 55:33, the verse Ma'arif al-Qur'an also points to. He also cites the hadith of Jabir, given below.",
            "bn": "কুরতুবী একে বলেন জুমহুর, অর্থাৎ অধিকাংশ আলেমের মত, আর এর পক্ষে প্রমাণ জড়ো করেন। ৫৫:১০ আয়াতের আল-আনাম, যাদের জন্য জমিন বিছানো হয়েছে, দুই জাতিকেই বোঝায়। মানুষ ও জিনের সৃষ্টির কথা পাশাপাশি আসায় বোঝা যায়, আগে-পরে যা বলা হয়েছে তা দুজনের জন্যই। সূরাটি পরে ৫৫:৩১ আয়াতে বলে, হে দুই ভারী জাতি, শিগগিরই আমি তোমাদের হিসাব নিতে মন দেব। আর ৫৫:৩৩ আয়াতে ডাকে, হে জিন ও মানুষের দল। মাআরিফুল কুরআনও এই আয়াতের দিকে ইশারা করে। জাবির (রাঃ)-এর হাদীসও তিনি প্রমাণ হিসেবে আনেন, যা নিচে আসছে।"
          },
          {
            "en": "One question remains: the jinn have not yet been mentioned when the refrain first falls. Al-Qurtubi gives al-Jurjani's answer. The Qur'an can speak of what it has not yet named, as in 38:32, until it was hidden behind the veil. The jinn had been mentioned in parts of the Qur'an revealed earlier, and the Qur'an is like a single surah. Once it is established that the jinn are charged with duties as mankind is, both kinds are addressed by these verses.",
            "bn": "তবু একটা প্রশ্ন থেকে যায়। প্রশ্নটা প্রথমবার যখন আসে, তখনো জিনের কোনো উল্লেখ হয়নি। কুরতুবী এর জবাব দেন জুরজানীর কথায়। কুরআন এমন জিনিসের কথাও বলে যার নাম তখনো আসেনি, যেমন ৩৮:৩২ আয়াতে: শেষে তা পর্দার আড়ালে চলে গেল। তা ছাড়া আগে নাযিল হওয়া কুরআনের অংশে জিনের কথা এসে গেছে, আর পুরো কুরআন যেন একটিই সূরা। জিনরাও মানুষের মতো শরীয়তের দায়িত্বপ্রাপ্ত, এটা যখন প্রতিষ্ঠিত, তখন এই আয়াতগুলোতে দুই জাতিকেই ডাকা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Listener, a Dual Verb",
          "bn": "শ্রোতা একজন, ক্রিয়া দ্বিবচন"
        },
        "p": [
          {
            "en": "At-Tabari records the second reading with the words, it has been said: the dual is used though the account began with one, because the Arabs address a single person with a verb for two, saying khalliyaha ya ghulam, leave her, young man, in the dual. Al-Baghawi records it too and cites 50:24, alqiya fi jahannam, throw into Hell, a dual command. Al-Qurtubi gives the same reading, the address being to mankind in the Arabs' habit, and cites the opening of Imru' al-Qays, qifa nabki, stop, you two, let us weep, as the same usage.",
            "bn": "তাবারী দ্বিতীয় মতটি আনেন 'বলা হয়েছে' কথাটি দিয়ে। এ মতে বর্ণনা একজনকে দিয়ে শুরু হলেও দ্বিবচন এসেছে, কারণ আরবরা একজনকে দুজনের ক্রিয়ায় ডাকে। তারা বলে খাল্লিয়াহা ইয়া গুলাম, ওহে ছেলে, ওকে ছেড়ে দাও, অথচ ক্রিয়াটা দ্বিবচনে। বাগাভীও মতটি উল্লেখ করেন এবং প্রমাণ দেন ৫০:২৪ আয়াত থেকে: আলকিয়া ফী জাহান্নাম, জাহান্নামে নিক্ষেপ করো, যেখানে আদেশটি দ্বিবচনে। কুরতুবীও একই মত আনেন, অর্থাৎ সম্বোধন শুধু মানুষকে, আরবদের রীতি অনুযায়ী। উদাহরণ হিসেবে তিনি ইমরুল কায়সের কবিতার শুরু উদ্ধৃত করেন: কিফা নাবকি, থামো তোমরা দুজন, একটু কাঁদি।"
          },
          {
            "en": "Even on that reading, al-Qurtubi notes, the refrains after the creation of man and jinn are addressed to both. Then he gives his own judgment: the correct view is the majority's, because of 55:10, and the earth He laid out for the creatures. At-Tabari sets the jinn-and-mankind answer first and the other after it, with no further ruling here. Both readings are held by named scholars, and this article leaves them as they stand.",
            "bn": "কুরতুবী মনে করিয়ে দেন, এই মত মানলেও মানুষ ও জিনের সৃষ্টির কথার পরে যত প্রশ্ন এসেছে, সেগুলো দুই জাতিকেই বলা। এরপর তিনি নিজের রায় দেন: ঠিক মত জুমহুরের, কারণ ৫৫:১০ আয়াত বলছে, তিনি জমিন বিছিয়েছেন সৃষ্টিকুলের জন্য। তাবারী জিন ও মানুষের জবাবটি আগে রাখেন, অন্যটি পরে, এখানে আর কোনো ফয়সালা দেন না। দুটি মতই নাম জানা আলেমদের, আর এই লেখা দুটিকে যেমন আছে তেমনই রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "How a Favour Is Denied",
          "bn": "নিয়ামত অস্বীকারের ধরন"
        },
        "p": [
          {
            "en": "Tukadhdhiban is from takdhib, to call something false. How is a favour called false? Al-Qurtubi's quotation of Muhammad ibn Ali at-Tirmidhi gives one answer. The two kinds saw what came forth from His power and dominion through the mercy He showed them, and they set up idols beside Him and every object of worship taken in His place, and denied the mercy through which these things had come to them. Their takdhib, he says, was this: they made Him a partner in these things, one who owns with Him and has power with Him.",
            "bn": "তুকাযযিবান এসেছে তাকযীব থেকে, যার মানে কোনো কিছুকে মিথ্যা বলা। নিয়ামতকে মিথ্যা বলা যায় কীভাবে? কুরতুবীর উদ্ধৃতিতে মুহাম্মাদ ইবন আলী তিরমিযী একটি জবাব দেন। দুই জাতি দেখেছে, তাঁর কুদরত ও রাজত্ব থেকে কত কিছু বেরিয়ে এসেছে সেই রহমতের পথে, যা তিনি তাদের দেখিয়েছেন। তবু তারা তাঁর সঙ্গে মূর্তি দাঁড় করিয়েছে, তাঁকে ছেড়ে নানা উপাস্য বানিয়েছে, আর যে রহমতের পথে এসব তাদের কাছে এসেছিল তা অস্বীকার করেছে। তাঁর মতে এটাই তাদের তাকযীব: এসব জিনিসে তারা তাঁর এক শরীক বানিয়েছে, যে তাঁর সঙ্গে মালিক, তাঁর সঙ্গে ক্ষমতাবান।"
          },
          {
            "en": "The other commentators frame it as ingratitude. Al-Baghawi likens the refrain to a man speaking to someone he has treated well, gift after gift, while the other denies the gifts and is ungrateful for them, yunkiruha wa-yakfuruha. Ibn Kathir describes listeners who cannot deny at all: the favours are plain upon you and you are immersed in them, unable to disown or reject them. As-Sa'di says Allah made them acknowledge His favours by asking, qarrarahum. On these readings the question is less an accusation than a call for an admission already due.",
            "bn": "অন্য মুফাসসিররা বিষয়টা দেখেন অকৃতজ্ঞতা হিসেবে। বাগাভী প্রশ্নটাকে তুলনা করেন এমন এক মানুষের কথার সঙ্গে, যে আরেকজনের প্রতি একের পর এক অনুগ্রহ করেছে, আর সে লোক সেই অনুগ্রহ অস্বীকার করে, তার নাশোকরি করে। ইবন কাসীরের বর্ণনায় শ্রোতা অস্বীকার করতেই পারে না: নিয়ামত তোমাদের উপর স্পষ্ট, তোমরা তাতে ডুবে আছ, তা না মানার বা উড়িয়ে দেওয়ার সাধ্য তোমাদের নেই। সা'দী বলেন, প্রশ্ন করে আল্লাহ তাদের দিয়ে নিয়ামতগুলো স্বীকার করিয়ে নিয়েছেন। এই পাঠে প্রশ্নটা অভিযোগের চেয়ে বেশি এক পাওনা স্বীকারোক্তির ডাক।"
          },
          {
            "en": "One thing should be said plainly. The verse questions the two kinds it addresses, and the commentators describe a denial that consists in giving Allah partners. It describes what the text describes and licenses nothing against any living person or community. It is not a label for a neighbour, and no reader is appointed to rule on another's gratitude. By the surah's own form, the question is turned on each listener, one refrain at a time.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। আয়াতটি যে দুই জাতিকে ডাকছে তাদেরকেই প্রশ্ন করছে, আর মুফাসসিররা যে অস্বীকারের কথা বলেন তা হলো আল্লাহর শরীক বানানো। আয়াত যা বর্ণনা করে কেবল তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এটি দেয় না। প্রতিবেশীর গায়ে লাগানোর তকমা এটা নয়, আর কারও কৃতজ্ঞতার বিচার করার দায়িত্ব কোনো পাঠককে দেওয়া হয়নি। সূরার গড়নই প্রশ্নটাকে ঘুরিয়ে দেয় প্রত্যেক শ্রোতার দিকে, এক এক করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked Again After Each Gift",
          "bn": "প্রতিটি দানের পর আবার প্রশ্ন"
        },
        "p": [
          {
            "en": "Why ask it thirty-one times? Al-Baghawi says the verse is repeated to establish the favour and press the reminder home, in the Arabs' way of saying a thing fully: He counts His favours to creation and between every two favours places what alerts them to it. Then comes his analogy, which al-Qurtubi also gives from al-Qutabi: were you not poor, and I made you rich; do you deny this? Were you not unclothed, and I clothed you; do you deny this? Such repetition, al-Baghawi says, is common in Arabic and good for establishing a point.",
            "bn": "প্রশ্নটা একত্রিশবার কেন? বাগাভী বলেন, নিয়ামতকে প্রতিষ্ঠিত করতে আর স্মরণটা জোরালো করতে আয়াতটি বারবার এসেছে। কথা পুরোপুরি পৌঁছে দেওয়ার এটাই ছিল আরবদের রীতি। আল্লাহ সৃষ্টির সামনে নিজের নিয়ামত গুনে দেখান, আর প্রতি দুটি নিয়ামতের মাঝে এমন কথা রাখেন যা তাদের সজাগ করে। তারপর তাঁর উপমা, যা কুরতুবীও কুতাবী থেকে আনেন: তুমি কি গরিব ছিলে না, আমি তোমাকে ধনী করিনি? এটা কি অস্বীকার করবে? তুমি কি বস্ত্রহীন ছিলে না, আমি তোমাকে কাপড় দিইনি? এটা কি অস্বীকার করবে? বাগাভী বলেন, আরবি ভাষায় এমন পুনরাবৃত্তি প্রচলিত, আর কথা পোক্ত করতে তা সুন্দর।"
          },
          {
            "en": "Al-Qurtubi adds lines of Arabic verse built on the same device, one of them: how many favours you had, how many, how many, and how many. He records two further explanations. Al-Husayn ibn al-Fadl said the repetition is to drive away heedlessness and to confirm the proof. Muhammad ibn Ali at-Tirmidhi said that in every creation after a creation there is a power after a power, so the repetition is for emphasis and for establishing the proof against them, stopping them at one created thing after another.",
            "bn": "কুরতুবী একই কৌশলে গাঁথা কয়েকটি আরবি কবিতার পঙক্তিও আনেন। একটিতে আছে: কত নিয়ামত ছিল তোমাদের, কত, কত, আর কত! তিনি আরও দুটি ব্যাখ্যা লেখেন। হুসাইন ইবনুল ফাদল বলেছেন, পুনরাবৃত্তি গাফলতি তাড়াতে আর প্রমাণ পাকা করতে। মুহাম্মাদ ইবন আলী তিরমিযী বলেছেন, প্রতিটি সৃষ্টির পর আরেক সৃষ্টিতে আছে কুদরতের পর আরেক কুদরত। তাই পুনরাবৃত্তি জোর দেওয়ার জন্য, তাদের উপর প্রমাণ কায়েম করার জন্য। একেকটি সৃষ্টির সামনে তাদের দাঁড় করিয়ে দেওয়া হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Jinn Replied",
          "bn": "যখন জিনেরা জবাব দিল"
        },
        "p": [
          {
            "en": "Al-Qurtubi supports the majority reading with the hadith of Jabir, which he says at-Tirmidhi recorded, and al-Baghawi gives it in his own wording. In Jami' at-Tirmidhi (3291), Jabir (RA) said: The Messenger of Allah ﷺ came out to his Companions and recited Surah ar-Rahman to them from its beginning to its end, and they were silent. He said: I recited it to the jinn on the Night of the Jinn, and they responded better than you. Whenever I came to His saying, then which of the favours of your Lord will you two deny, they said: Not any of Your favours, our Lord, do we deny; Yours is the praise.",
            "bn": "কুরতুবী জুমহুরের মতের পক্ষে জাবির (রাঃ)-এর হাদীস আনেন এবং বলেন, তিরমিযী এটি বর্ণনা করেছেন। বাগাভীও নিজের শব্দে হাদীসটি আনেন। জামি তিরমিযীতে (৩২৯১) জাবির (রাঃ) বলেন: রাসূলুল্লাহ ﷺ সাহাবীদের কাছে বেরিয়ে এলেন এবং তাদের সামনে সূরা আর-রহমান শুরু থেকে শেষ পর্যন্ত তিলাওয়াত করলেন। তাঁরা চুপ করে রইলেন। তিনি বললেন, আমি জিনের রাতে জিনদের সামনে এটি তিলাওয়াত করেছিলাম, তারা তোমাদের চেয়ে ভালো জবাব দিয়েছিল। যখনই আমি তাঁর এই বাণীতে পৌঁছাতাম, অতএব তোমরা দুজন তোমাদের রবের কোন নিয়ামতকে অস্বীকার করবে, তারা বলত: হে আমাদের রব, তোমার কোনো নিয়ামতকেই আমরা অস্বীকার করি না, সব প্রশংসা তোমারই।"
          },
          {
            "en": "At-Tirmidhi's own verdict follows the report: a gharib hadith, which he knows only through al-Walid ibn Muslim from Zuhayr ibn Muhammad. He adds Ahmad ibn Hanbal's remark that the Zuhayr reported from in Syria seems not to be the Zuhayr reported from in Iraq, because of the munkar reports carried from him, and al-Bukhari's remark that the people of Syria report munkar narrations from Zuhayr while the people of Iraq report from him narrations near to sound. The grading stays his: gharib, with those remarks attached.",
            "bn": "বর্ণনার পরেই তিরমিযী নিজের মত দেন: হাদীসটি গরীব। আল-ওয়ালীদ ইবন মুসলিম যুহাইর ইবন মুহাম্মাদ থেকে যে সূত্রে বর্ণনা করেছেন, সেটি ছাড়া অন্য কোনো সূত্রে তিনি এটি জানেন না। তিনি আহমাদ ইবন হাম্বলের মন্তব্যও যোগ করেন। আহমাদের মতে শামে যে যুহাইর থেকে বর্ণনা হয়েছে, তিনি সম্ভবত ইরাকের যুহাইর নন, কারণ তাঁর নামে মুনকার বর্ণনা চলে। বুখারীর মন্তব্যও আছে: শামের লোকেরা যুহাইর থেকে মুনকার বর্ণনা করে, আর ইরাকের লোকেরা তাঁর থেকে মোটামুটি গ্রহণযোগ্য বর্ণনা করে। মান নির্ধারণ তিরমিযীরই: গরীব, সঙ্গে এই মন্তব্যগুলো।"
          },
          {
            "en": "At-Tabari gives, with its chain and no grading, a report from Ibn Umar in which the Prophet ﷺ asks why he hears the jinn answering their Lord better than his listeners. Ibn Abbas, in reports at-Tabari carries through Mujahid and in Ibn Kathir's text, would say on reading the verse: la bi-ayyiha, not any of them, O Lord. Ibn Kathir says: we say as the believing jinn said.",
            "bn": "তাবারী সনদসহ, কোনো মান নির্ধারণ ছাড়া, ইবন উমর (রাঃ)-এর একটি বর্ণনা আনেন। তাতে নবী ﷺ জানতে চান, কেন তিনি শুনছেন জিনেরা তাদের রবকে শ্রোতাদের চেয়ে ভালো জবাব দিচ্ছে। তাবারী মুজাহিদের সূত্রে জানান, ইবন কাসীরও উল্লেখ করেন, ইবন আব্বাস (রাঃ) আয়াতটি পড়লে বলতেন: লা বিআইয়িহা, হে রব, কোনোটিকেই না। ইবন কাসীর বলেন, ঈমানদার জিনেরা যা বলেছিল, আমরাও তা-ই বলি।"
          }
        ]
      },
      {
        "h": {
          "en": "From Clay to the Two Gardens",
          "bn": "মাটির মানুষ থেকে দুই বাগান"
        },
        "p": [
          {
            "en": "The verses that follow turn at once to the two addressed. 55:14 and 55:15 tell of man made from dry clay like pottery and the jinn from a smokeless flame, and 55:16 asks the same question again. It will follow the two seas that meet at 55:19, and the passing of everyone on the earth while the Face of your Lord remains, at 55:26 and 55:27. It will follow the two gardens promised to whoever fears standing before his Lord at 55:46, and the reward of excellence at 55:60.",
            "bn": "এই আয়াতের পরেই কথা ফিরে যায় সেই দুই শ্রোতার দিকে। ৫৫:১৪ ও ৫৫:১৫ আয়াত জানায়, মানুষকে বানানো হয়েছে পোড়ামাটির মতো শুকনো মাটি থেকে, আর জিনকে ধোঁয়াহীন আগুনের শিখা থেকে। তারপর ৫৫:১৬ আয়াতে সেই প্রশ্ন আবার। প্রশ্নটা আসবে ৫৫:১৯ আয়াতে মিলিত দুই সাগরের পর, আর ৫৫:২৬ ও ৫৫:২৭ আয়াতের পর, যেখানে জমিনের সবকিছু ধ্বংস হয় আর থেকে যায় আপনার রবের চেহারা। আসবে ৫৫:৪৬ আয়াতের পর, যেখানে রবের সামনে দাঁড়ানোর ভয় যার আছে তার জন্য দুটি বাগানের ওয়াদা, আর ৫৫:৬০ আয়াতে ইহসানের প্রতিদানের পর।"
          },
          {
            "en": "The Muyassar and as-Sa'di close on what the servant should do. As-Sa'di says: this is what befits the servant when Allah's favours and gifts are recited to him, that he acknowledge them, give thanks, and praise Allah for them. The jinn's reply gives the words for it. Ibn Abbas's short form, not any of them, O Lord, gives a version that fits between refrains while the recitation runs on. Each refrain leaves a gift to name and a question to answer.",
            "bn": "মুয়াসসার ও সা'দী শেষ করেন বান্দার করণীয় দিয়ে। সা'দী বলেন, বান্দার সামনে যখন আল্লাহর নিয়ামত ও দানের কথা পড়া হয়, তখন তার উচিত সেগুলো স্বীকার করা, শোকর করা, আর এর জন্য আল্লাহর প্রশংসা করা। কী বলতে হবে, জিনদের জবাবে তা পাওয়া যায়। ইবন আব্বাস (রাঃ)-এর ছোট্ট কথাটি, হে রব, কোনোটিকেই না, তিলাওয়াত চলার মাঝেই দুই প্রশ্নের ফাঁকে বলা যায়। প্রতিটি প্রশ্ন রেখে যায় নাম ধরে বলার মতো একটি দান, আর জবাব দেওয়ার মতো একটি প্রশ্ন।"
          }
        ]
      }
    ]
  },
  "55:14": {
    "sections": [
      {
        "h": {
          "en": "Man, Named a Second Time",
          "bn": "মানুষের কথা আবার"
        },
        "p": [
          {
            "en": "Khalaqa al-insana min salsalin ka-l-fakhkhar: He created man from salsal like fakhkhar, dry clay like pottery. The opening two words have been heard already, at 55:3, where nothing followed them. Here the surah returns to them and names a material. Al-Qurtubi explains the placing. Once Allah had mentioned the creation of the great world, the heaven and the earth and the signs in them of His oneness and power, He mentioned the creation of the small world, man. The refrain of 55:13 has just been asked, and it will be asked again at 55:16.",
            "bn": "খালাকাল ইনসানা মিন সালসালিন কাল ফাখখার: তিনি মানুষকে সৃষ্টি করেছেন ফাখখারের মতো সালসাল থেকে, অর্থাৎ পোড়ামাটির পাত্রের মতো শুকনো মাটি থেকে। প্রথম দুটি শব্দ আগেও শোনা গেছে, ৫৫:৩ আয়াতে। সেখানে এর পরে আর কিছু ছিল না। এখানে সূরা সেই কথায় ফিরে এসে উপাদানের নাম বলে। এ কথা কেন এখানে এল, কুরতুবী তা বুঝিয়ে দেন। আল্লাহ আগে বলেছেন বড় জগতের সৃষ্টির কথা, আসমান-যমীন আর তাতে ছড়ানো তাঁর একত্ব ও কুদরতের নিদর্শনের কথা। তারপর বললেন ছোট জগৎ, মানে মানুষের সৃষ্টির কথা। ৫৫:১৩ আয়াতে প্রশ্নটি এইমাত্র করা হয়েছে, ৫৫:১৬ আয়াতে আবার করা হবে।"
          },
          {
            "en": "Who is al-insan here? At-Tabari, as-Sa'di and the Muyassar say Adam (AS). Al-Qurtubi says the people of interpretation agree on it, and Ma'arif al-Qur'an calls it unanimous. Al-Alusi words it more carefully: Adam according to the majority, while some said the whole human kind, which is allowable because their father was created from what the verse mentions. At 55:3, as the reflection there tells, at-Tabari left the same two answers open. They sit close together. On the first, the verse speaks of our father; on the second, it speaks of us through him.",
            "bn": "এখানে আল-ইনসান কে? তাবারী, সা'দী ও মুয়াসসার বলেন, আদম (আঃ)। কুরতুবীর কথায় তাফসীরবিদেরা এ ব্যাপারে একমত, আর মাআরিফুল কুরআনও একে সর্বসম্মত বলে। আলূসী কথাটা আরেকটু মেপে বলেন: অধিকাংশের মতে আদম, তবে কেউ কেউ বলেছেন গোটা মানবজাতি। সে কথাও চলে, কারণ আয়াতে যে উপাদানের কথা আছে, তাদের পিতাকে তো তা থেকেই সৃষ্টি করা হয়েছে। ৫৫:৩ আয়াতের আলোচনায় আছে, সেখানে তাবারী এই দুটি উত্তরই খোলা রেখেছিলেন। দুটি খুব কাছাকাছি। প্রথমটিতে আয়াত বলছে আমাদের পিতার কথা, দ্বিতীয়টিতে তাঁর সূত্রে আমাদেরই কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Like Pottery, Yet Never Fired",
          "bn": "পাত্রের মতো, তবু আগুনে পোড়েনি"
        },
        "p": [
          {
            "en": "At-Tabari builds his explanation on the difference between the two nouns. Salsal is dry clay that has not been cooked; from its dryness it has a salsala, a ringing, when it is moved or tapped. Fakhkhar is clay that has been cooked with fire. So the man was made from something which, though never baked, was like a thing baked, and it rang as pottery rings. Ibn al-Jawzi quotes the same distinction from Abu 'Ubayda. The small word ka, like, carries the point: the verse compares Adam's clay to pottery, and does not say that it went into a kiln.",
            "bn": "দুটি শব্দের তফাতের উপরেই তাবারী তাঁর ব্যাখ্যা দাঁড় করান। সালসাল হলো শুকনো মাটি, যা পোড়ানো হয়নি। এতই শুকনো যে নাড়লে বা টোকা দিলে সালসালা, মানে ঝনঝন আওয়াজ ওঠে। আর ফাখখার হলো আগুনে পোড়ানো মাটি। অর্থাৎ মানুষকে যা থেকে বানানো হলো তা কখনো পোড়ানো হয়নি, অথচ তা ছিল পোড়ানো জিনিসের মতো, আর বাজত পোড়ামাটির মতোই। ইবনুল জাওযী আবু উবাইদা থেকে একই পার্থক্য তুলে ধরেন। ছোট্ট 'কা', মানে 'মতো', আসল কথাটা বলে দেয়। আয়াত আদম (আঃ)-এর মাটিকে পোড়ামাটির সঙ্গে তুলনা করছে, ভাটায় দেওয়া হয়েছিল এমন কথা বলছে না।"
          },
          {
            "en": "As-Sa'di goes back a step, to the water. He describes moistened clay whose wetting was done thoroughly and well, until it dried and came to have a ring and a sound resembling the sound of pottery baked on the fire. He opens by counting this among Allah's favours to His servants, since He has shown them in it the traces of His power and the wonder of His making. As this article hears him, the ring is a mark of good workmanship: clay well prepared, then left to dry until it sounds.",
            "bn": "সা'দী এক ধাপ পেছনে যান, পানির কাছে। তাঁর বর্ণনায় এ হলো ভেজানো মাটি, যা খুব ভালো করে, নিপুণভাবে ভেজানো হয়েছিল। তারপর শুকিয়ে তাতে এমন ঝনঝনানি আর আওয়াজ এল, যা আগুনে পোড়ানো পাত্রের আওয়াজের মতো। কথার শুরুতেই তিনি একে বান্দাদের উপর আল্লাহর নিয়ামতের মধ্যে গোনেন, কারণ এতে আল্লাহ তাদের দেখিয়েছেন তাঁর কুদরতের চিহ্ন আর তাঁর অপূর্ব কারিগরি। এ লেখা তাঁর কথা থেকে যা বোঝে, আওয়াজটা যত্ন করে গড়ার চিহ্ন: মাটি ভালোভাবে তৈরি করা হয়েছে, তারপর শুকিয়ে বেজে উঠেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Early Voices Pictured",
          "bn": "প্রথম যুগের চোখে সেই মাটি"
        },
        "p": [
          {
            "en": "Under this verse at-Tabari sets out a row of early descriptions. Several go back to Ibn 'Abbas (RA) by different chains. In one, it is the clay left when rain has fallen and the ground has dried, as though it were thin potsherds. In others it is finely ground earth, or simply dry clay. In another it is what is squeezed and comes out between the fingers. 'Ikrima says clay mixed with sand, so that it was like pottery. Mujahid says dry earth whose ringing is heard, and Qatada says much the same.",
            "bn": "এ আয়াতের নিচে তাবারী প্রথম যুগের বেশ কিছু বর্ণনা পরপর সাজিয়ে দেন। কয়েকটি ভিন্ন ভিন্ন সনদে ইবন আব্বাস (রাঃ) পর্যন্ত পৌঁছেছে। একটিতে এ হলো সেই মাটি, বৃষ্টির পর জমিন শুকিয়ে গেলে যা পাতলা খোলামকুচির মতো হয়ে থাকে। অন্য বর্ণনায় মিহি গুঁড়া মাটি, কিংবা শুধুই শুকনো মাটি। আরেকটিতে সেই মাটি, যা চাপ দিলে আঙুলের ফাঁক গলে বেরিয়ে আসে। ইকরিমা বলেন, বালি মেশানো মাটি, তাই তা পোড়ামাটির মতো হয়েছিল। মুজাহিদ বলেন, শুকনো মাটি, যার ঝনঝনানি শোনা যায়। কাতাদার কথাও প্রায় একই।"
          },
          {
            "en": "Al-Mawardi sorts such reports into five views, and the names do not always fall where at-Tabari has them. He gives the mixture with sand to Ibn 'Abbas (RA), and to 'Ikrima the moist clay whose water comes out between the fingers when it is pressed. He adds hollow clay that sounds when struck, and lists foul-smelling clay under ad-Dahhak. So the pictures run from wet to dry. This article's own guess is that some of them describe the clay at different moments, but none of the commentators read here says so of these reports, and the difference stays as it is.",
            "bn": "মাওয়ার্দী এ ধরনের বর্ণনাগুলোকে পাঁচটি মতে ভাগ করেন। তবে কোন কথা কার, তা সব জায়গায় তাবারীর সঙ্গে মেলে না। বালি মেশানো মাটির কথা তিনি দেন ইবন আব্বাস (রাঃ)-এর নামে। আর যে ভেজা মাটি চাপলে আঙুলের ফাঁকে পানি বেরোয়, সে কথা দেন ইকরিমার নামে। তিনি যোগ করেন ফাঁপা মাটির কথা, যা আঘাত করলে বাজে। দুর্গন্ধময় মাটির মতটি লেখেন দাহহাকের নামে। ছবিগুলো তাই ভেজা থেকে শুকনো পর্যন্ত ছড়ানো। এ লেখার নিজের অনুমান, এর কয়েকটি হয়তো একই মাটির আলাদা আলাদা সময়ের বর্ণনা। কিন্তু এখানে পড়া কোনো তাফসীরকার এই বর্ণনাগুলো সম্পর্কে তা বলেননি। মতভেদটা তাই যেমন আছে তেমনই রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Sound or Smell, Weighed Here",
          "bn": "আওয়াজ না গন্ধ, এ আয়াতের বিচারে"
        },
        "p": [
          {
            "en": "Two roots compete for the word salsal. Ar-Razi lays them side by side: from salil, as iron is said to ring, or from sulul, as meat is said to turn. The dispute is told in full in the reflection on 15:26, where at-Tabari decides for the sound and calls this verse as his witness, because pottery does not stink. What he writes here, at 55:14 itself, is gentler. Having given the reports of dry and ringing clay, he adds that if someone took salsal from the meat that has gone off, that too would be a view and a way of reading.",
            "bn": "সালসাল শব্দের মূল নিয়ে দুটি দাবি আছে। রাযী দুটিকে পাশাপাশি রাখেন: হয় সালীল থেকে, যেমন লোহা বেজে উঠলে বলা হয়, নয়তো সুলূল থেকে, যেমন মাংস নষ্ট হলে বলা হয়। বিতর্কটা বিস্তারিত আছে ১৫:২৬ আয়াতের আলোচনায়। সেখানে তাবারী আওয়াজের পক্ষে রায় দেন, আর সাক্ষী মানেন এই আয়াতকেই, কারণ পোড়ামাটিতে দুর্গন্ধ হয় না। কিন্তু খোদ ৫৫:১৪ আয়াতে এসে তাঁর সুর নরম। শুকনো, বেজে ওঠা মাটির বর্ণনাগুলো দেওয়ার পর তিনি যোগ করেন, কেউ যদি শব্দটিকে নষ্ট মাংসের ওই কথা থেকে নেয়, তবে সেটাও একটা মত, একটা পথ।"
          },
          {
            "en": "Al-Alusi takes up the same question and leans on the last word of the verse. He reports the sense of foul-smelling clay with qila, it is said, and then remarks that Allah's saying ka-l-fakhkhar makes it unlikely. Al-Qurtubi simply lists it last, after the ringing clay and the clay mixed with sand. So on al-Alusi's reading one comparison, like pottery, does the work of a commentary. It tells the reader which quality of the clay to notice here, its dryness and its sound, while the darker mud of 15:26 keeps its own place in the story.",
            "bn": "আলূসী একই প্রশ্ন ধরেন আয়াতের শেষ শব্দটির উপর ভর করে। দুর্গন্ধময় মাটির অর্থটা তিনি আনেন 'কীলা', মানে 'বলা হয়েছে' কথাটি দিয়ে। তারপর বলেন, আল্লাহর কথা 'কাল ফাখখার' এই অর্থকে দূরে সরিয়ে দেয়। কুরতুবী ঝনঝনে মাটি আর বালি মেশানো মাটির পরে, সবার শেষে, এটিকে শুধু উল্লেখ করেন। আলূসীর পাঠে তাই একটিমাত্র তুলনা, 'পোড়ামাটির মতো', এখানে তাফসীরের কাজ করে দিচ্ছে। মাটির কোন গুণটা এখানে খেয়াল করতে হবে, পাঠককে তা বলে দিচ্ছে: তার শুষ্কতা আর তার আওয়াজ। ১৫:২৬ আয়াতের কালো কাদা কাহিনির নিজের জায়গাতেই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hollow When Struck",
          "bn": "টোকায় ধরা পড়ে ভেতরটা ফাঁপা"
        },
        "p": [
          {
            "en": "Some hear more than dryness in these words. Tantawi defines fakhkhar as hollow earthenware that has been through the fire, and the Jalalayn has dry hollow mud that echoes when tapped. One of the five views in al-Mawardi's list, with no name beside it, runs the same way: hollow clay that sounds when something strikes it. The verse itself does not say hollow. It names the clay and gives the likeness, and the hollowness is what these writers hear in its words.",
            "bn": "কেউ কেউ এই শব্দগুলোতে শুষ্কতার চেয়েও বেশি কিছু পান। তানতাবীর সংজ্ঞায় ফাখখার হলো আগুন পেরিয়ে আসা ফাঁপা মাটির পাত্র। জালালাইনে আছে শুকনো ফাঁপা মাটি, টোকা দিলে যা থেকে প্রতিধ্বনি ওঠে। মাওয়ার্দীর তালিকার পাঁচটি মতের একটিও এ রকম, তার পাশে কারও নাম নেই: ফাঁপা মাটি, কিছু দিয়ে আঘাত করলে যা বাজে। আয়াত নিজে ফাঁপা কথাটি বলেনি। আয়াত মাটির নাম বলেছে আর উপমাটি দিয়েছে। ফাঁপা হওয়ার কথাটা এই লেখকেরা তার শব্দে শুনেছেন।"
          },
          {
            "en": "Two reports speak of a time of waiting. Al-Mawardi gives, without a chain, a saying of 'Abdullah ibn Salam (RA) that counts three spans of forty years each. Ibn Zayd, in at-Tabari, says only that Adam (AS) dried in the Garden until he became like salsal. The verse gives no length of time, and nothing is built on these reports here. A general narration in Sahih Muslim (2611), which no commentary read here ties to this verse, comes from the Prophet ﷺ through Anas (RA). It tells of Iblis going round the shaped form and finding it hollow. Its wording is given in the reflection on 38:71.",
            "bn": "দুটি বর্ণনায় অপেক্ষার একটা সময়ের কথা আছে। মাওয়ার্দী সনদ ছাড়াই আবদুল্লাহ ইবন সালাম (রাঃ)-এর একটি কথা আনেন, তাতে আছে তিনটি পর্ব, একেকটি চল্লিশ বছরের। আর তাবারীর বর্ণনায় ইবন যায়দ শুধু বলেন, আদম (আঃ) জান্নাতে শুকাতে শুকাতে সালসালের মতো হয়ে গিয়েছিলেন। আয়াত কোনো সময়ের কথা বলেনি, এ লেখাও বর্ণনা দুটির উপর কিছু দাঁড় করায় না। সহীহ মুসলিমে (২৬১১) আনাস (রাঃ)-এর সূত্রে নবী ﷺ থেকে একটি সাধারণ বর্ণনা আছে। এখানে পড়া কোনো তাফসীর সেটিকে এ আয়াতের সঙ্গে জোড়েনি। তাতে আছে, ইবলীস গড়ে তোলা সেই অবয়বের চারপাশে ঘুরেছিল আর দেখেছিল তা ফাঁপা। হাদীসটির পাঠ আছে ৩৮:৭১ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Making, Several Verses",
          "bn": "এক সৃষ্টির কথা, নানা আয়াতে"
        },
        "p": [
          {
            "en": "The Qur'an says dust in 3:59, clay in 38:71, clinging clay in 37:11, dark altered mud in 15:26 and dry clay like pottery here. Az-Zamakhshari raises the question openly: the revelation has varied on this. He answers that it agrees in meaning. Allah created him from dust, made it clay, then altered mud, then salsal. Al-Qurtubi gives the same order and the same verdict. Ibn al-Jawzi calls the verses reports about the states of the origin of Adam (AS), and Tantawi writes that each verse speaks of one stage, so that none of them collides with another and each supports the rest.",
            "bn": "কুরআন ৩:৫৯ আয়াতে বলে ধুলামাটি, ৩৮:৭১ আয়াতে কাদা, ৩৭:১১ আয়াতে আঠালো কাদা, ১৫:২৬ আয়াতে বদলে যাওয়া কালো কাদা, আর এখানে পোড়ামাটির মতো শুকনো মাটি। যামাখশারী প্রশ্নটা খোলাখুলি তোলেন: এ ব্যাপারে তো একেক জায়গায় একেক কথা নাযিল হয়েছে। জবাবে বলেন, অর্থ একই। আল্লাহ তাঁকে সৃষ্টি করেছেন ধুলামাটি থেকে, তাকে করেছেন কাদা, তারপর বদলে যাওয়া কাদা, তারপর সালসাল। কুরতুবীও একই ক্রম দেন, একই কথা বলেন। ইবনুল জাওযীর ভাষায় এসব আয়াত আদম (আঃ)-এর মূলের বিভিন্ন অবস্থার খবর। তানতাবী লেখেন, প্রতিটি আয়াত একেকটি ধাপের কথা বলছে। তাই কোনোটির সঙ্গে কোনোটির সংঘাত নেই, বরং একটি আরেকটিকে জোরালো করে।"
          },
          {
            "en": "One word has no fixed seat in that order. Az-Zamakhshari and al-Qurtubi both cite the clinging clay of 37:11, yet neither gives it a step of its own. Ar-Razi does, and puts it after the altered mud. They agree that the verses fit together and differ a little on how. The sequence is told at more length in the reflection on 15:26. Tantawi also quotes scholars who matched the body's elements with the soil's, and then warns strongly against confining the Qur'an's words to a human finding that may be right or wrong and may be revised. This article follows that caution and makes no claim of science.",
            "bn": "এই ক্রমে একটি শব্দের জায়গা পাকা নয়। যামাখশারী ও কুরতুবী দুজনেই ৩৭:১১ আয়াতের আঠালো কাদার কথা আনেন, কিন্তু তাকে আলাদা কোনো ধাপ দেন না। রাযী দেন, আর রাখেন বদলে যাওয়া কাদার পরে। আয়াতগুলো যে পরস্পর মেলে, এতে তাঁরা একমত। কীভাবে মেলে, তাতে সামান্য তফাত। ধাপগুলোর কথা আরও বিস্তারিত আছে ১৫:২৬ আয়াতের আলোচনায়। তানতাবী এমন আলিমদের কথাও আনেন, যাঁরা মানবদেহের উপাদানের সঙ্গে মাটির উপাদান মিলিয়ে দেখেছেন। তারপর জোর দিয়ে সাবধান করেন: মানুষের আবিষ্কার ঠিকও হতে পারে, ভুলও হতে পারে, বদলেও যেতে পারে, কুরআনের কথাকে তার মধ্যে আটকে ফেলা চলবে না। এ লেখাও সেই সতর্কতা মানে, বিজ্ঞানের কোনো দাবি করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Loose Earth That Learns to Hold",
          "bn": "ঝুরঝুরে মাটি যখন পানি ধরে"
        },
        "p": [
          {
            "en": "Why is pottery called fakhkhar at all? Ar-Razi connects it with fakhir, a boaster, in an intensive form, as 'allam is to 'alim. Earth by nature crumbles. When it reaches a state where a vessel for water and other liquids can be made of it, and it neither crumbles nor soaks through, it is as though it boasts over the rest of its kind. Al-Alusi hears the boast in the noise instead: pottery was given the name for the sound it makes when tapped, as if it had taken on the shape of someone who boasts a great deal.",
            "bn": "পোড়ামাটির পাত্রের নাম ফাখখার কেন? রাযী একে মেলান ফাখির শব্দের সঙ্গে, যার মানে যে গর্ব করে। ফাখখার তারই জোরালো রূপ, যেমন আলিম থেকে আল্লাম। মাটির স্বভাব ঝুরঝুর করে ভেঙে পড়া। সেই মাটি যখন এমন অবস্থায় পৌঁছায় যে তা দিয়ে পানি আর তরল রাখার পাত্র বানানো যায়, ভাঙেও না, ভিজে গলেও যায় না, তখন সে যেন নিজের জাতের বাকি সবার উপর গর্ব করে। আলূসী গর্বটা শোনেন আওয়াজে। তাঁর কথায়, টোকা দিলে যে শব্দ হয় তার জন্যই এ নাম, যেন সে এমন কারও রূপ ধরেছে, যে খুব বড়াই করে।"
          },
          {
            "en": "These are notes about a word, not statements about Adam (AS), and neither writer turns them into a sermon. The reflection that follows is this article's own. A pot's two reasons to boast are not equal. One is that it can carry water to someone thirsty; the other is that it is loud when knocked. And it gave itself neither of them, since earth does not wet, shape or dry itself. Whatever firmness a person has come to, in knowledge, patience or skill, began as something loose to which the Maker gave form.",
            "bn": "এগুলো একটি শব্দ নিয়ে টীকা, আদম (আঃ) সম্পর্কে কোনো মন্তব্য নয়। দুজনের কেউ এ থেকে ওয়াজও বানাননি। এরপরের ভাবনাটুকু এ লেখার নিজের। পাত্রের গর্ব করার দুটি কারণ সমান নয়। একটি হলো, সে পিপাসার্তের কাছে পানি বয়ে নিতে পারে। অন্যটি হলো, টোকা দিলে সে জোরে বাজে। আর দুটির কোনোটিই তার নিজের দেওয়া নয়। মাটি তো নিজেকে ভেজায় না, গড়ে না, শুকায়ও না। ইলমে, সবরে বা দক্ষতায় মানুষ যতটুকু শক্ত হয়েছে, তার শুরু হয়েছিল ঝুরঝুরে কিছু একটা থেকে, স্রষ্টাই তাকে আকার দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Likeness Is Doing",
          "bn": "উপমাটি এখানে কী কাজে এল"
        },
        "p": [
          {
            "en": "Ibn 'Ashur makes a frank remark here. The commentators, as he reads them, take like pottery as describing the clay, and they did not pause over what the description adds. His own view is that it describes the man: He created him from salsal, and man came to be like pottery in having a particular form and a firmness. He keeps the likeness in bounds all the same, for the thing compared is not the thing it is compared to. He offers this as what appears to him, and the more common reading stands beside it.",
            "bn": "ইবন আশূর এখানে খোলাখুলি একটা কথা বলেন। তাঁর দেখামতে তাফসীরকারেরা 'পোড়ামাটির মতো' কথাটিকে মাটির বর্ণনা ধরেছেন, কিন্তু এ বর্ণনায় বাড়তি কী পাওয়া গেল, তা নিয়ে থামেননি। তাঁর নিজের মত, বর্ণনাটি মানুষের: আল্লাহ তাকে সালসাল থেকে সৃষ্টি করলেন, আর মানুষ হয়ে উঠল পোড়ামাটির পাত্রের মতো, বিশেষ এক আকারে আর দৃঢ়তায়। তবু উপমার সীমা তিনি মনে রাখেন, কারণ যাকে তুলনা করা হয় আর যার সঙ্গে তুলনা করা হয়, দুটি এক জিনিস নয়। কথাটি তিনি বলেছেন নিজের কাছে যা স্পষ্ট মনে হয়েছে সেই হিসেবে। বেশি প্রচলিত ব্যাখ্যাটিও এর পাশেই আছে।"
          },
          {
            "en": "On the purpose he is just as direct. The creation of man is the point, he says, as the refrain after it shows, and the jinn of 55:15 are mentioned alongside to bring out how complete the favour is: man was made from a soft material, open to refinement and completion, and able to be gentle with the creatures who share the earth with him. Abu as-Su'ud hears a sterner note. For him the verse prepares a rebuke to both kinds for falling short in the thanks they owe for their own making.",
            "bn": "উদ্দেশ্য নিয়েও তিনি সোজা কথা বলেন। মূল কথা মানুষের সৃষ্টি, পরের ধুয়া থেকেই তা বোঝা যায়। ৫৫:১৫ আয়াতের জিনের কথা পাশে এসেছে নিয়ামতটা কত পূর্ণ তা দেখাতে। মানুষকে বানানো হয়েছে এমন নরম উপাদান থেকে, যা পরিশীলিত হতে পারে, পূর্ণতা পেতে পারে, আর পৃথিবীতে তার সঙ্গে থাকা সৃষ্টির প্রতি কোমল হতে পারে। আবুস সুঊদ শোনেন আরেকটু কড়া সুর। তাঁর মতে এ আয়াত একটি তিরস্কারের ভূমিকা: নিজেদের সৃষ্টির জন্য যে শুকরিয়া পাওনা ছিল, মানুষ ও জিন দুই জাতিই তাতে কমতি করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Answering the Knock",
          "bn": "টোকার জবাবে"
        },
        "p": [
          {
            "en": "Ibn Kathir, in the English abridgement that treats 55:14 to 55:23 together, brings one hadith from Imam Ahmad, narrated by 'A'isha (RA), which Muslim also recorded (2996). It names what the angels and the jinn were created from, and for Adam (AS) it says only that he was created from what has been described to you. Its wording is given in the reflection on 55:15. This verse is one of the places where that description is found, and it is given in five words, with no praise of the clay and no scorn for it.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীরে ৫৫:১৪ থেকে ৫৫:২৩ একসঙ্গে আলোচিত হয়েছে। সেখানে ইমাম আহমাদের বরাতে আয়েশা (রাঃ)-এর একটি হাদীস আছে, মুসলিমও তা বর্ণনা করেছেন (২৯৯৬)। ফেরেশতা আর জিন কী থেকে সৃষ্ট, হাদীসটি তা নাম ধরে বলে। আদম (আঃ)-এর বেলায় শুধু বলে, তাঁর সৃষ্টি সেই জিনিস থেকে, যার বর্ণনা তোমাদের দেওয়া হয়েছে। হাদীসটির পাঠ আছে ৫৫:১৫ আয়াতের আলোচনায়। সেই বর্ণনা যেসব জায়গায় পাওয়া যায়, এ আয়াত তার একটি। মাত্র পাঁচ শব্দে বলা, তাতে মাটির প্রশংসা নেই, তাচ্ছিল্যও নেই।"
          },
          {
            "en": "To carry the verse into a day, this article suggests something small. When a small annoyance knocks against you, wait before you answer, and listen for the sound you are about to make. When you drink from a cup, remember that its clay and yours have a likeness Allah Himself drew, and thank Him for one thing He made you able to hold: a verse learned, a promise kept, a child's trust. This is for small knocks; whoever is being harmed may speak up and seek help. Then the refrain comes round at 55:16, which of your Lord's favours will you two deny, and you have an answer ready.",
            "bn": "আয়াতটিকে দিনের কাজে নিয়ে আসতে এ লেখার প্রস্তাব ছোট একটা অভ্যাস। ছোটখাটো কোনো বিরক্তি যখন আপনাকে টোকা দেয়, জবাবের আগে একটু থামুন। যে আওয়াজটা বের হতে যাচ্ছে, আগে নিজে শুনে নিন। পেয়ালায় চুমুক দেওয়ার সময় মনে করুন, তার মাটির সঙ্গে আপনার মাটির মিল আল্লাহ নিজেই টেনেছেন। তারপর এমন একটা জিনিসের জন্য শুকরিয়া জানান, যা ধরে রাখার ক্ষমতা তিনি আপনাকে দিয়েছেন: মুখস্থ করা একটি আয়াত, রক্ষা করা একটি কথা, একটি শিশুর ভরসা। এ কথা ছোট টোকার জন্য। যার উপর অন্যায় বা আঘাত আসছে, তিনি মুখ খুলতে পারেন, সাহায্যও চাইতে পারেন। এরপর ৫৫:১৬ আয়াতে ধুয়াটি ফিরে আসে, তোমরা দুজন তোমাদের রবের কোন নিয়ামতকে অস্বীকার করবে? তখন আপনার জবাব তৈরি।"
          }
        ]
      }
    ]
  },
  "55:15": {
    "sections": [
      {
        "h": {
          "en": "Six Words Beside the Clay",
          "bn": "মাটির পাশে ছয় শব্দ"
        },
        "p": [
          {
            "en": "Wa-khalaqa al-jann min marijin min nar: and He created al-jann from marij of fire. Its opening wa, and, ties it to 55:14, where man is created from dry clay like pottery, and the refrain of 55:16 then asks both listeners again which of their Lord's favours they deny. The Muyassar explains the pair in one sentence: He created the father of mankind, Adam, from dry clay like pottery, and created Iblis, who is of the jinn, from the flame of fire mixed one part with another.",
            "bn": "ওয়া খালাকাল জান্না মিন মারিজিম মিন নার: আর তিনি আল-জান্নকে সৃষ্টি করেছেন আগুনের মারিজ থেকে। শুরুর 'ওয়া', মানে 'আর', আয়াতটিকে জুড়ে দেয় ৫৫:১৪-এর সঙ্গে, যেখানে মানুষকে সৃষ্টি করা হয়েছে পোড়া মাটির মতো শুকনো কাদা থেকে। তারপর ৫৫:১৬-এর ধুয়া দুই শ্রোতাকে আবার জিজ্ঞেস করে, রবের কোন অনুগ্রহ তোমরা অস্বীকার করবে? মুয়াসসার জোড়াটিকে এক বাক্যে ব্যাখ্যা করে: তিনি মানুষের পিতা আদমকে সৃষ্টি করেছেন পোড়া মাটির মতো শুকনো কাদা থেকে, আর জিনদের একজন ইবলীসকে সৃষ্টি করেছেন আগুনের এমন শিখা থেকে, যার এক অংশ অন্য অংশে মিশে গেছে।"
          },
          {
            "en": "The refrain's dual, your Lord, of you two, is read as speaking to mankind and the jinn, and these two verses name both kinds together with their origins. So this verse is not a stray piece of information about an unseen people. It completes a statement about the two addressed kinds just before the question is put to them again. What follows looks at its two key words, al-jann and marij, and at the one sound hadith that repeats its wording.",
            "bn": "ধুয়ার দ্বিবচন, 'তোমাদের দুজনের রব', মানুষ ও জিন দুই জাতিকে সম্বোধন বলে পড়া হয়। আর এই দুটি আয়াতেই দুই জাতির নাম একসঙ্গে এসেছে, সঙ্গে তাদের উৎসও। তাই এ আয়াত অদৃশ্য এক জাতি সম্পর্কে বিচ্ছিন্ন কোনো তথ্য নয়। যাদের ডাকা হচ্ছে, প্রশ্নটা আবার তাদের সামনে রাখার ঠিক আগে এখানে সেই দুই জাতির পরিচয় পূর্ণ হয়। নিচে দেখা হবে আয়াতের দুটি মূল শব্দ, আল-জান্ন ও মারিজ, আর সেই একটি সহীহ হাদীস, যা আয়াতের শব্দগুলোই হুবহু উচ্চারণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Father, or the Kind",
          "bn": "এক পিতা, নাকি গোটা জাতি"
        },
        "p": [
          {
            "en": "Who is al-jann? The commentators fetched for this verse give three answers and do not settle between them. The first names one being. Al-Qurtubi reports al-Hasan: al-jann is Iblis, and he is the father of the jinn. Al-Baghawi reports ad-Dahhak: he is Iblis. As-Sa'di writes: that is, the father of the jinn, and he is Iblis the accursed. The Muyassar, quoted above, says Iblis, who is of the jinn, naming the same individual while placing him among them rather than over them.",
            "bn": "আল-জান্ন কে? এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, সেগুলো তিনটি উত্তর দেয়, আর কোনোটিকে চূড়ান্ত করে না। প্রথম উত্তরে একজন নির্দিষ্ট সত্তার নাম আসে। কুরতুবী হাসানের কথা উদ্ধৃত করেন: আল-জান্ন হলো ইবলীস, সে-ই জিনদের পিতা। বাগাভী দাহহাকের কথা আনেন: সে ইবলীস। সা'দী লেখেন: অর্থাৎ জিনদের পিতা, আর সে অভিশপ্ত ইবলীস। মুয়াসসারের কথা আগেই এসেছে: জিনদের একজন ইবলীস। এখানেও সেই একই সত্তার নাম, তবে তাকে জিনদের মাথার উপরে নয়, তাদেরই একজন হিসেবে রাখা হয়েছে।"
          },
          {
            "en": "The second answer keeps the fatherhood and leaves the name aside. Al-Baghawi opens with it, before he cites ad-Dahhak: al-jann is the father of the jinn. Ma'arif al-Qur'an, in its rendering of the verse, puts the same gloss in brackets: Jann, father of the Jinns. Read this way, the verse speaks of a first ancestor, as 55:14 does of man, and al-Qurtubi, in the same entry, says the people of interpretation agree that man there means Adam. The pairing is the Muyassar's too: Adam, father of mankind, beside one of the jinn.",
            "bn": "দ্বিতীয় উত্তর পিতৃত্বের কথা রাখে, কিন্তু নাম বলে না। বাগাভী দাহহাকের কথা আনার আগে এটি দিয়েই শুরু করেন: আল-জান্ন হলো জিনদের পিতা। মাআরিফুল কুরআন আয়াতের অনুবাদে বন্ধনীর ভেতরে একই ব্যাখ্যা বসিয়েছে: জান্ন, অর্থাৎ জিনদের পিতা। এভাবে পড়লে আয়াতটি এক আদি পূর্বপুরুষের কথা বলে, যেমন ৫৫:১৪ বলে মানুষের কথা। কুরতুবী একই আলোচনায় জানান, সেখানে মানুষ বলতে আদমকে বোঝানো হয়েছে, এ ব্যাপারে তাফসীরকারেরা একমত। মুয়াসসারও জোড়াটা এভাবেই সাজায়: মানুষের পিতা আদম, আর তাঁর পাশে জিনদের একজন।"
          },
          {
            "en": "The third answer takes the word as the kind itself. Al-Qurtubi gives it with qila, it is said: al-jann is the singular of jinn. Ma'arif al-Qur'an's commentary, despite its bracket, explains that the word refers to the class of beings called jinn, so one source holds two of the answers at once. None of the fetched commentators weighs the three against each other on this verse, and this article leaves them as they stand: a father named Iblis, a father left unnamed, or the whole kind.",
            "bn": "তৃতীয় উত্তরে শব্দটি পুরো জাতিকেই বোঝায়। কুরতুবী একে 'কীলা', মানে 'বলা হয়', দিয়ে আনেন: আল-জান্ন হলো জিন শব্দের একবচন। মাআরিফুল কুরআন বন্ধনীতে পিতার কথা বসালেও ব্যাখ্যায় বলেছে, শব্দটি জিন নামের সৃষ্টিশ্রেণিকে বোঝায়। ফলে একই উৎসে দুটি উত্তর একসঙ্গে পাওয়া যায়। দেখা তাফসীরগুলোর কেউ এ আয়াতে তিনটি মতকে পাল্লায় তুলে মাপেননি। এই লেখাও সেগুলোকে যেমন আছে তেমন রেখে দিচ্ছে: ইবলীস নামের এক পিতা, নাম না-বলা এক পিতা, অথবা গোটা জাতি।"
          }
        ]
      },
      {
        "h": {
          "en": "Mixed, Sent or Unrestrained",
          "bn": "মিশ্রিত, প্রেরিত, নাকি লাগামহীন"
        },
        "p": [
          {
            "en": "Marij comes from the root m-r-j. At-Tabari defines it first, in his own voice: what is mixed one part with another, between red, yellow and green. He takes the sense from a phrase of Arabic speech, maraja amr al-qawm, the people's affair became mixed, said when it falls into disorder. Al-Baghawi gives the same phrase as part of Mujahid's explanation. Al-Qurtubi has Abu 'Ubayda and al-Hasan say that al-marij is the mixture of fire, its origin being maraja, said of a thing when it is agitated and mixed.",
            "bn": "মারিজ শব্দটি এসেছে ম-র-জ ধাতু থেকে। তাবারী নিজের ভাষায় আগে এর সংজ্ঞা দেন: যার এক অংশ অন্য অংশে মিশে গেছে, লাল, হলুদ আর সবুজের মাঝামাঝি। অর্থটা তিনি নেন আরবদের একটি কথা থেকে, 'মারাজা আমরুল কাওম', অর্থাৎ লোকদের ব্যাপারটা মিশে গেল। কারও বিষয় এলোমেলো হয়ে পড়লে এ কথা বলা হয়। বাগাভীও এই কথাটি আনেন, মুজাহিদের ব্যাখ্যার অংশ হিসেবে। কুরতুবী আবু উবায়দা ও হাসানের মত দেন: আল-মারিজ হলো আগুনের মিশ্রণ। এর মূল 'মারাজা', কোনো কিছু অস্থির হয়ে মিশে গেলে যা বলা হয়।"
          },
          {
            "en": "At-Tabari adds a second witness for the word: a saying he attributes to the Prophet ﷺ, addressed to 'Abdullah ibn 'Amr, in which the same verb is used of people in a later time. He gives no chain and names no collection, so it is noted only as his evidence for the word's usage. Al-Qurtubi also records, under yurwa, it is narrated, a report about the fire from which Iblis was made, with no source or chain. Neither is relied on here.",
            "bn": "শব্দটির পক্ষে তাবারী আরেকটি সাক্ষ্য আনেন: আবদুল্লাহ ইবন আমর (রাঃ)-কে উদ্দেশ করে নবী ﷺ-এর নামে বলা একটি কথা, যেখানে পরবর্তী এক যুগের মানুষের প্রসঙ্গে একই ক্রিয়া এসেছে। তিনি কোনো সনদ দেননি, কোনো হাদীসগ্রন্থের নামও বলেননি। তাই এটি কেবল শব্দের ব্যবহার নিয়ে তাঁর প্রমাণ হিসেবে উল্লেখ করা হলো। কুরতুবীও 'ইউরওয়া', মানে 'বর্ণিত আছে', বলে ইবলীস যে আগুন থেকে তৈরি সে বিষয়ে একটি বর্ণনা আনেন, কোনো উৎস বা সনদ ছাড়াই। এখানে এ দুটির কোনোটির উপর ভর দেওয়া হচ্ছে না।"
          },
          {
            "en": "A different line takes marij as something sent out. Al-Qurtubi gives it with qila: al-marij is any matter let loose and not held back, and he cites al-Mubarrad: the fire sent forth that is not restrained. He then reports al-Qushayri: in the language, marij means sent or mixed, an active form with a passive sense, like ma' dafiq, gushing water, and 'isha radiya, a pleasing life; the meaning is possessed of marj. The same root returns in 55:19, where He maraja the two seas.",
            "bn": "আরেকটি ধারা মারিজকে দেখে ছেড়ে দেওয়া কিছু হিসেবে। কুরতুবী 'কীলা' দিয়ে আনেন: আল-মারিজ হলো এমন যেকোনো কিছু, যা ছেড়ে দেওয়া হয়েছে, আটকে রাখা হয়নি। মুবাররাদের কথাও তিনি উদ্ধৃত করেন: ছেড়ে দেওয়া আগুন, যাকে থামানো হয় না। তারপর কুশাইরীর মত দেন: ভাষায় মারিজ মানে প্রেরিত অথবা মিশ্রিত। শব্দটি কর্তৃবাচক রূপে, কিন্তু অর্থ কর্মবাচক, যেমন 'মা-উন দাফিক', উছলে পড়া পানি, আর 'ঈশাতুন রাদিয়া', সন্তোষের জীবন। অর্থাৎ মারজ-যুক্ত। একই ধাতু আবার আসে ৫৫:১৯-এ, যেখানে তিনি দুই সাগরকে 'মারাজা' করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Edge, Centre or Pure Fire",
          "bn": "কিনারা, মাঝখান, নাকি খাঁটি আগুন"
        },
        "p": [
          {
            "en": "Most of the glosses come back to flame. Ibn Kathir opens with ad-Dahhak's report from Ibn 'Abbas: marij is the edge of the fire's flame, and he says 'Ikrima, Mujahid, al-Hasan and Ibn Zayd hold the same. At-Tabari gives that report in fuller form: the jinn mentioned in the Qur'an were created from marij of fire, which is the tongue of fire at its edge when it is kindled. Al-Qurtubi has Ibn 'Abbas in similar words: from its tongue, which is at its tip when it blazes.",
            "bn": "বেশিরভাগ ব্যাখ্যা শেষ পর্যন্ত শিখাতেই ফিরে আসে। ইবন কাসীর শুরু করেন ইবন আব্বাস (রাঃ) থেকে দাহহাকের বর্ণনা দিয়ে: মারিজ হলো আগুনের শিখার কিনারা। তিনি জানান, ইকরিমা, মুজাহিদ, হাসান ও ইবন যায়দও এ কথাই বলেন। তাবারী বর্ণনাটি আরও পূর্ণ আকারে দেন: কুরআনে যে জিনদের কথা এসেছে, তাদের সৃষ্টি আগুনের মারিজ থেকে। আর মারিজ হলো আগুনের সেই জিভ, আগুন জ্বালালে যা তার কিনারায় দেখা দেয়। কুরতুবীও ইবন আব্বাস (রাঃ)-এর কাছাকাছি কথা আনেন: আগুনের জিভ থেকে, জ্বলে উঠলে যা তার ডগায় থাকে।"
          },
          {
            "en": "Other chains from Ibn 'Abbas point elsewhere. Through Mujahid, at-Tabari has him say: from its middle and its best part. Through al-'Awfi, in Ibn Kathir, with matching words in at-Tabari: from the flame of fire, from its best. Through 'Ali ibn Abi Talha: pure fire, khalis an-nar, which al-Qurtubi also carries from him, and which Ibn Kathir says 'Ikrima, Mujahid and ad-Dahhak said as well. So the same Companion is reported to place the origin of the jinn at the flame's edge, at its centre, and in fire with nothing else in it.",
            "bn": "ইবন আব্বাস (রাঃ) থেকে অন্য সনদগুলো ভিন্ন দিকে ইঙ্গিত করে। মুজাহিদের সূত্রে তাবারী তাঁর কথা আনেন: আগুনের মাঝখান আর তার সবচেয়ে ভালো অংশ থেকে। আওফীর সূত্রে, ইবন কাসীরের বর্ণনায়, আর তাবারীতেও একই শব্দে: আগুনের শিখা থেকে, তার সেরা অংশ থেকে। আলী ইবন আবী তালহার সূত্রে: খাঁটি আগুন, 'খালিসুন নার'। কুরতুবীও তাঁর থেকে এ কথা আনেন, আর ইবন কাসীর বলেন, ইকরিমা, মুজাহিদ ও দাহহাকও তাই বলেছেন। তাহলে একই সাহাবী থেকে জিনদের উৎস নিয়ে তিন রকম কথা পাওয়া যায়: শিখার কিনারা, তার মাঝখান, আর এমন আগুন যাতে অন্য কিছু মেশেনি।"
          },
          {
            "en": "The abridged English of Ibn Kathir renders two of these reports with the word smokeless: the tip of the flame of a smokeless fire, and the best part of the fire, from its smokeless flame. The Arabic of Ibn Kathir fetched for this verse has neither: tarf lahabiha, the edge of its flame, and min lahab an-nar min ahsaniha, from the fire's flame, from its best. The difference looks small, but it bears on whether marij is a flame free of smoke.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এর দুটি বর্ণনায় 'ধোঁয়াহীন' শব্দ জুড়ে দিয়েছে: ধোঁয়াহীন আগুনের শিখার ডগা, আর আগুনের সেরা অংশ, তার ধোঁয়াহীন শিখা থেকে। কিন্তু এ আয়াতের জন্য দেখা ইবন কাসীরের আরবি পাঠে এর কোনোটিই নেই। সেখানে আছে 'তারফু লাহাবিহা', তার শিখার কিনারা, আর 'মিন লাহাবিন নারি মিন আহসানিহা', আগুনের শিখা থেকে, তার সেরা অংশ থেকে। পার্থক্যটা ছোট মনে হয়, তবু মারিজ ধোঁয়ামুক্ত শিখা কি না, সে প্রশ্নে এর গুরুত্ব আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Colours Rising Over Kindling",
          "bn": "জ্বলন্ত আগুনের উপরে রঙ"
        },
        "p": [
          {
            "en": "Among the Successors, Mujahid gives the most vivid picture. In at-Tabari's chains he says: the yellow and green flame that rises above the fire when it is lit; in another chain the same, with red added; and in another, the red flame that breaks off. 'Ikrima and ad-Dahhak, in at-Tabari, say the best of the fire; ad-Dahhak elsewhere, Qatada and al-Hasan say its flame, and Ibn Zayd defines al-marij simply as al-lahab, the flame.",
            "bn": "তাবিঈদের মধ্যে সবচেয়ে জীবন্ত ছবি আঁকেন মুজাহিদ। তাবারীর সনদগুলোতে তিনি বলেন: আগুন জ্বালালে তার উপরে যে হলুদ আর সবুজ শিখা উঠে আসে। আরেক সনদে একই কথা, সঙ্গে লাল রঙও। আরেকটিতে: সেই লাল শিখা, যা আগুন থেকে বিচ্ছিন্ন হয়ে যায়। তাবারীর বর্ণনায় ইকরিমা ও দাহহাক বলেন, আগুনের সেরা অংশ। অন্য সনদে দাহহাক, আর কাতাদা ও হাসান বলেন, আগুনের শিখা। ইবন যায়দ সোজাসুজি সংজ্ঞা দেন: আল-মারিজ মানে আল-লাহাব, শিখা।"
          },
          {
            "en": "Al-Qurtubi gathers the colour report under Ibn 'Abbas as well: the flame that rises over the fire, its parts mingling, red, yellow and green, with similar words from Mujahid. He adds al-Layth: al-marij is the bright blaze with fierce flame. Then he gives his verdict on the whole set: kulluhu mutaqarib al-ma'na, all of it close in meaning. On his reading, the edge, the centre, the best part, the mingled colours and the loose blaze are not rival things. They describe one visible thing, the leaping part of a fire, from different sides.",
            "bn": "রঙের বর্ণনাটি কুরতুবী ইবন আব্বাস (রাঃ)-এর নামেও আনেন: আগুনের উপরে ওঠা শিখা, যার অংশগুলো মিশে যায়, লাল, হলুদ আর সবুজ। মুজাহিদ থেকেও কাছাকাছি কথা আনেন। লাইসের মতও যোগ করেন: আল-মারিজ হলো তীব্র শিখাওয়ালা উজ্জ্বল লেলিহান আগুন। তারপর পুরো তালিকার উপর তাঁর রায়: 'কুল্লুহু মুতাকারিবুল মা'না', সবগুলোর অর্থ কাছাকাছি। তাঁর পাঠে কিনারা, মাঝখান, সেরা অংশ, মেশানো রঙ আর লাগামহীন শিখা পরস্পরের প্রতিদ্বন্দ্বী নয়। সবাই একই দৃশ্যমান জিনিসের কথা বলছে, আগুনের লাফিয়ে ওঠা অংশ, শুধু ভিন্ন ভিন্ন দিক থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Was There Smoke in It?",
          "bn": "তাতে কি ধোঁয়া ছিল?"
        },
        "p": [
          {
            "en": "One question divides the glosses more sharply than the rest. Al-Baghawi defines marij as the pure part of the fire's flame, which has no smoke in it. Al-Qurtubi closes his entry with al-Jawhari's dictionary, as-Sihah: marij of fire is fire that has no smoke, from which the jann were created. Ma'arif al-Qur'an likewise renders marij as a smokeless flame of fire, and the English and Bengali translations printed with the verse follow the same line. This is the reading most readers meet first, and it has good company.",
            "bn": "একটি প্রশ্নে ব্যাখ্যাগুলো বাকিগুলোর চেয়ে স্পষ্টভাবে ভাগ হয়ে যায়। বাগাভী মারিজের সংজ্ঞা দেন: আগুনের শিখার খাঁটি অংশ, যাতে কোনো ধোঁয়া নেই। কুরতুবী তাঁর আলোচনা শেষ করেন জাওহারীর অভিধান 'আস-সিহাহ' দিয়ে: আগুনের মারিজ হলো এমন আগুন, যার ধোঁয়া নেই, আর তা থেকেই জান্নকে সৃষ্টি করা হয়েছে। মাআরিফুল কুরআনও মারিজের অর্থ করেছে ধোঁয়াহীন অগ্নিশিখা। আয়াতের সঙ্গে ছাপা ইংরেজি অনুবাদও একই পথে গেছে, বাংলা অনুবাদও বলছে ধোঁয়াবিহীন আগুন। বেশিরভাগ পাঠক প্রথমে এ অর্থটাই পান, আর এর পক্ষে ভালো সমর্থনও আছে।"
          },
          {
            "en": "As-Sa'di keeps both possibilities open in one clause: from the pure flame of fire, or the one that smoke has mixed with. At-Tabari's own gloss, mixed red, yellow and green, says nothing about smoke, and neither do the reports of Ibn 'Abbas in the Arabic fetched here. Shuwaz in 55:35 has its own entry, and its glosses are not carried over. On this verse, smokeless flame is one reading among several, not the agreed meaning.",
            "bn": "সা'দী এক বাক্যেই দুটি সম্ভাবনা খোলা রাখেন: আগুনের খাঁটি শিখা থেকে, অথবা সেই শিখা থেকে যাতে ধোঁয়া মিশেছে। তাবারীর নিজের ব্যাখ্যা, লাল, হলুদ আর সবুজের মিশ্রণ, ধোঁয়া নিয়ে কিছুই বলে না। এখানে দেখা আরবি পাঠে ইবন আব্বাস (রাঃ)-এর বর্ণনাগুলোও এ ব্যাপারে চুপ। ৫৫:৩৫-এর 'শুওয়ায' শব্দের আলোচনা তার নিজের জায়গায় হয়েছে, সেখানকার ব্যাখ্যা এখানে টানা হচ্ছে না। এ আয়াতের বেলায় ধোঁয়াহীন শিখা কয়েকটি পাঠের একটি, সবার স্বীকৃত অর্থ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Light, Flame and Clay",
          "bn": "নূর, শিখা আর মাটি"
        },
        "p": [
          {
            "en": "Ibn Kathir brings one hadith on the verse. He gives it from Imam Ahmad, by 'Abd ar-Razzaq from Ma'mar from az-Zuhri from 'Urwa from 'A'isha (RA), and says Muslim recorded it from Muhammad ibn Rafi' and 'Abd ibn Humayd, both from 'Abd ar-Razzaq. In Sahih Muslim (2996), 'A'isha reported that Allah's Messenger (ﷺ) said: The Angels were born out of light and the Jinns were born out of the spark of fire and Adam was born as he has been defined (in the Qur'an) for you (i. e. he is fashioned out of clay).",
            "bn": "এ আয়াতে ইবন কাসীর একটি হাদীস আনেন। তিনি এটি দেন ইমাম আহমাদ থেকে, আবদুর রাযযাক, মা'মার, যুহরী ও উরওয়ার সূত্রে আয়েশা (রাঃ) থেকে। আর জানান, মুসলিম এটি বর্ণনা করেছেন মুহাম্মাদ ইবন রাফি' ও আবদ ইবন হুমায়দ থেকে, দুজনেই আবদুর রাযযাকের সূত্রে। সহীহ মুসলিমে (২৯৯৬) আয়েশা (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: ফেরেশতাদের সৃষ্টি করা হয়েছে নূর থেকে, জিনকে সৃষ্টি করা হয়েছে আগুনের মারিজ থেকে, আর আদমকে সৃষ্টি করা হয়েছে সেই জিনিস থেকে, যার বর্ণনা তোমাদের দেওয়া হয়েছে (আমাদের অনুবাদ)।"
          },
          {
            "en": "The Arabic of the middle clause is the verse's own wording: wa-khuliqa al-jannu min marijin min nar. The English translator renders marij as spark, another choice beside those above; the Arabic adds no gloss of its own. The hadith sets angels, jinn and Adam side by side, and for Adam it sends the hearer back to what has already been described, which in this surah is the dry clay like pottery of 55:14.",
            "bn": "মাঝের অংশের আরবি হুবহু আয়াতেরই শব্দ: 'ওয়া খুলিকাল জান্নু মিন মারিজিম মিন নার'। ইংরেজি অনুবাদক মারিজের অর্থ করেছেন স্ফুলিঙ্গ, উপরের অর্থগুলোর পাশে আরেকটি পছন্দ। আরবি পাঠ নিজে থেকে কোনো ব্যাখ্যা জোড়ে না। হাদীসটি ফেরেশতা, জিন আর আদমকে পাশাপাশি রাখে। আদমের বেলায় শ্রোতাকে ফিরিয়ে দেয় আগে যা বর্ণনা করা হয়েছে তার দিকে, আর এ সূরায় সেই বর্ণনা ৫৫:১৪-এর পোড়া মাটির মতো শুকনো কাদা।"
          },
          {
            "en": "The hadith does not explain marij, and it adds nothing about the jinn beyond their origin. It answers the verse with the verse, adding the angels' light to complete the picture. That restraint is worth keeping. Whatever else is said about the jinn in homes and markets, the sound narration attached to this verse says where they came from, and stops there.",
            "bn": "হাদীসটি মারিজের ব্যাখ্যা দেয় না, জিনদের উৎসের বাইরে নতুন কিছুও জানায় না। আয়াতের জবাব দেয় আয়াত দিয়েই, আর ছবিটা পূর্ণ করতে যোগ করে ফেরেশতাদের নূর। এই সংযমটুকু ধরে রাখার মতো। ঘরে-বাজারে জিন নিয়ে আর যত কথাই চলুক, এ আয়াতের সঙ্গে জোড়া সহীহ বর্ণনাটি শুধু বলে তারা কোথা থেকে এসেছে, তারপর থেমে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Weight of Clay, Lightness of Fire",
          "bn": "মাটির ভার, আগুনের হালকামি"
        },
        "p": [
          {
            "en": "As-Sa'di draws one lesson from the pair. The verse, he says, points to the nobility of the human element, created from clay and earth, which is the seat of composure, weight and benefit, unlike the element of the jann, fire, which is the seat of lightness, rashness, evil and corruption. He makes this comparison right after identifying the jann as the father of the jinn, Iblis. Ma'arif al-Qur'an speaks of each creation's major element, flame for the jinn and dry sounding clay for man, and draws no ranking from it.",
            "bn": "জোড়া আয়াত থেকে সা'দী একটি শিক্ষা বের করেন। তাঁর মতে আয়াতটি মানুষের উপাদানের মর্যাদার দিকে ইঙ্গিত করে। মানুষ সৃষ্ট কাদা আর মাটি থেকে, যা স্থিরতা, ভারিক্কি আর উপকারের জায়গা। জান্নের উপাদান আগুন তেমন নয়। আগুন হালকামি, হঠকারিতা, অনিষ্ট আর বিপর্যয়ের জায়গা। এ তুলনা তিনি করেন জান্নকে জিনদের পিতা ইবলীস বলে চিহ্নিত করার ঠিক পরেই। মাআরিফুল কুরআন প্রতিটি সৃষ্টির প্রধান উপাদানের কথা বলে, জিনের জন্য শিখা আর মানুষের জন্য ঠনঠনে শুকনো মাটি, কিন্তু তা থেকে কোনো উঁচু-নিচু টানে না।"
          },
          {
            "en": "This is as-Sa'di's comparison, and it should not be pushed further than he takes it. The verse names an origin. It says nothing about the worth, faith or fate of any individual jinn, and the surah addresses both kinds with the same refrain. Where Iblis is named in these readings, the text describes him and what it describes. It licenses nothing against any living person or community, and gives no one grounds to call others his party.",
            "bn": "তুলনাটি সা'দীর, আর তিনি যতদূর নিয়েছেন, তার বেশি টানা ঠিক হবে না। আয়াতটি শুধু উৎসের নাম বলে। কোনো নির্দিষ্ট জিনের মূল্য, ঈমান বা পরিণতি নিয়ে কিছু বলে না, আর সূরাটিও দুই জাতিকে একই ধুয়ায় ডাকে। এসব ব্যাখ্যায় যেখানে ইবলীসের নাম এসেছে, পাঠ তার সম্পর্কে যা বলে, শুধু সেটুকুই বলে। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না, কাউকে তার দলের লোক বলে দাগানোর ভিত্তিও দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks for the Steady Ground",
          "bn": "স্থির মাটির জন্য শুকরিয়া"
        },
        "p": [
          {
            "en": "The refrain of 55:16 follows at once: so which of the favours of your Lord will you two deny? For a human reader the answer begins close to home. We were made from the ground we walk on, and we were not left to guess at what we cannot see: its origin is named by the One who made both, and it stands under His command. That knowledge is meant to steady the heart, not to feed its fears. The verse gives no story for the night and no ritual to practise, only a source, a pairing, a question, and room for thanks.",
            "bn": "সঙ্গে সঙ্গে আসে ৫৫:১৬-এর ধুয়া: তবে তোমরা দুজন তোমাদের রবের কোন অনুগ্রহ অস্বীকার করবে? মানুষ পাঠকের জন্য উত্তরের শুরু খুব কাছ থেকে। আমরা গড়া হয়েছি সেই মাটি দিয়ে, যার উপর হাঁটি। আর যা দেখতে পাই না, তা নিয়ে আমাদের আন্দাজ করতে ছেড়ে দেওয়া হয়নি। যিনি দুটিকেই বানিয়েছেন, তিনিই তার উৎস জানিয়ে দিয়েছেন, আর তা তাঁরই হুকুমের অধীন। এ জ্ঞান অন্তরকে স্থির করার জন্য, ভয় বাড়ানোর জন্য নয়। আয়াতটি রাতে শোনানোর মতো কোনো গল্প দেয় না, পালন করার মতো কোনো আচারও না। দেয় শুধু একটি উৎস, একটি জোড়া, একটি প্রশ্ন, আর শুকরিয়ার জায়গা।"
          }
        ]
      }
    ]
  },
  "55:17": {
    "sections": [
      {
        "h": {
          "en": "Four Words Between Two Refrains",
          "bn": "দুই প্রশ্নবাক্যের মাঝখানে"
        },
        "p": [
          {
            "en": "Rabbu l-mashriqayni wa-rabbu l-maghribayn: Lord of the two easts and Lord of the two wests. The verse is four Arabic words, and the word Lord, rabb, is two of them. It stands between two askings of the refrain. Before it, 55:14 and 55:15 tell of man made from dry clay like pottery and of the jinn made from a smokeless flame, and 55:16 asks the refrain. After it the refrain comes again in 55:18, and then the two seas of 55:19 and 55:20. The surah passes from the creation of the two it addresses to the edges of the sky, and then to the waters.",
            "bn": "রাব্বুল মাশরিকাইনি ওয়া রাব্বুল মাগরিবাইন: দুই পূর্বের রব এবং দুই পশ্চিমের রব। আরবিতে আয়াতটি মাত্র চারটি শব্দের, তার দুটিই রাব্ব। আয়াতটির দুই পাশে একই প্রশ্নবাক্য। আগে ৫৫:১৪ ও ৫৫:১৫ বলেছে, মানুষকে বানানো হয়েছে পোড়া মাটির মতো শুকনো কাদা থেকে, আর জ্বিনকে ধোঁয়াহীন আগুনের শিখা থেকে। তারপর ৫৫:১৬ আয়াতে সেই প্রশ্ন। এ আয়াতের পরে ৫৫:১৮-তে প্রশ্নটি আবার আসে, তারপর ৫৫:১৯ ও ৫৫:২০ আয়াতের দুই সমুদ্র। সূরাটি যাদের সম্বোধন করছে, তাদের সৃষ্টির কথা বলে সে চলে যায় আকাশের কিনারায়, সেখান থেকে পানির দিকে।"
          },
          {
            "en": "The verse has no verb and no stated subject, so the commentators supply it. Al-Qurtubi opens with ay huwa rabbu l-mashriqayn, that is, He is the Lord of the two easts, and the Muyassar likewise begins with huwa, He, glorified and exalted. At-Tabari supplies the subject differently: dhalikum ayyuha th-thaqalan, that, O you two weighty kinds, is the Lord of the two easts. His gloss keeps speaking to the jinn and mankind whose creation the two verses before it described.",
            "bn": "আয়াতে কোনো ক্রিয়া নেই, উদ্দেশ্যও উহ্য। তাফসীরকারেরা তাই উদ্দেশ্যটা জুড়ে দেন। কুরতুবী শুরু করেন এভাবে: আই হুওয়া রাব্বুল মাশরিকাইন, অর্থাৎ তিনিই দুই পূর্বের রব। মুয়াসসারও শুরু করে হুওয়া দিয়ে: তিনি, মহিমাময় ও সুউচ্চ। তাবারী উদ্দেশ্য বসান অন্যভাবে: যালিকুম আইয়ুহাস সাকালান। হে দুই ভারী সৃষ্টি, তিনিই দুই পূর্বের রব। তাঁর ব্যাখ্যায় কথা চলতে থাকে জ্বিন ও মানুষকে লক্ষ্য করেই, যাদের সৃষ্টির কথা ঠিক আগের দুই আয়াতে এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Winter and Summer Dawn",
          "bn": "শীতের ভোর, গ্রীষ্মের ভোর"
        },
        "p": [
          {
            "en": "At-Tabari's own gloss is brief. By the two easts he means the place where the sun rises in winter and the place where it rises in summer; by the two wests, where it sets in winter and where it sets in summer. Then he adds that the people of ta'wil, the interpreters, said the like of what he has said. Mujahid, by two chains through Ibn Abi Najih, said: the east of winter and its west, and the east of summer and its west. Qatada said the same by two chains; one names only the two risings, the other repeats Mujahid's words exactly.",
            "bn": "তাবারীর নিজের ব্যাখ্যা ছোট। দুই পূর্ব বলতে তিনি বোঝান শীতে সূর্য যেখান থেকে ওঠে আর গ্রীষ্মে যেখান থেকে ওঠে। দুই পশ্চিম মানে শীতে যেখানে ডোবে আর গ্রীষ্মে যেখানে ডোবে। এরপর তিনি জানান, আহলুত তাবীল, অর্থাৎ ব্যাখ্যাকারেরা, তাঁর কথার মতোই বলেছেন। মুজাহিদ, ইবন আবী নাজীহের মাধ্যমে দুই সনদে, বলেছেন: শীতের পূর্ব ও তার পশ্চিম, গ্রীষ্মের পূর্ব ও তার পশ্চিম। কাতাদাও দুই সনদে একই কথা বলেছেন। এক বর্ণনায় শুধু দুই উদয়ের উল্লেখ, অন্যটিতে হুবহু মুজাহিদের শব্দ।"
          },
          {
            "en": "The other commentaries fetched for this verse say the same in their own words. Al-Baghawi: the east of summer and the east of winter, the west of summer and the west of winter. The Muyassar: He is the Lord of the sun's two rising places in winter and summer, and of its two setting places in both. Ibn Kathir: the risings of summer and winter and the settings of summer and winter. Ma'arif al-Qur'an explains that the sun rises at different points in the east in winter and in summer, which gives the two easts, and sets at different points in the west, which gives the two wests.",
            "bn": "এ আয়াতের জন্য আনা বাকি তাফসীরগুলোও নিজ নিজ ভাষায় একই কথা বলে। বাগাভী বলেন: গ্রীষ্মের পূর্ব ও শীতের পূর্ব, গ্রীষ্মের পশ্চিম ও শীতের পশ্চিম। মুয়াসসার বলে: তিনি শীত ও গ্রীষ্মে সূর্যের দুই উদয়স্থলের রব, আর দুই ঋতুতে তার দুই অস্তস্থলেরও রব। ইবন কাসীর বলেন: গ্রীষ্ম ও শীতের উদয়, গ্রীষ্ম ও শীতের অস্ত। মাআরিফুল কুরআন বুঝিয়ে দেয়, শীতে আর গ্রীষ্মে সূর্য পূর্ব দিকের ভিন্ন ভিন্ন বিন্দু থেকে ওঠে, তাই দুই পূর্ব। পশ্চিমেও সে ডোবে ভিন্ন ভিন্ন বিন্দুতে, তাই দুই পশ্চিম।"
          },
          {
            "en": "Ibn Zayd, in a report at-Tabari gives through Ibn Wahb, words it differently. The two easts, he said, are the shortest rising in the year and the longest rising in the year, and the two wests are the shortest setting and the longest setting. At-Tabari places this report among those he lists under the heading of those who said what he said, so it is another way of putting the same reading, not a rival to it. The commentaries fetched here do not disagree on this verse.",
            "bn": "ইবন ওয়াহবের মাধ্যমে তাবারী ইবন যায়দের যে বর্ণনা আনেন, তার শব্দ আলাদা। ইবন যায়দ বলেছেন, দুই পূর্ব হলো বছরের সবচেয়ে ছোট উদয় আর বছরের সবচেয়ে দীর্ঘ উদয়। দুই পশ্চিম হলো সবচেয়ে ছোট অস্ত আর সবচেয়ে দীর্ঘ অস্ত। তাবারী এ বর্ণনাটিও রেখেছেন সেই তালিকায়, যার শিরোনাম: যাঁরা আমাদের মতো বলেছেন। কাজেই এটা একই ব্যাখ্যার ভিন্ন প্রকাশ, তার প্রতিদ্বন্দ্বী কোনো মত নয়। এখানে আনা তাফসীরগুলো এ আয়াতে পরস্পরের সঙ্গে দ্বিমত করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Hundred and Sixty Risings",
          "bn": "তিন শ ষাটটি উদয়স্থল"
        },
        "p": [
          {
            "en": "The fullest report in at-Tabari comes first in his list. Through Ibn Humayd, from Ya'qub al-Qummi, from Ja'far, he relays from Ibn Abza on this verse: the risings of summer and the settings of summer. Two easts in which the sun runs through 360, in 360 burj, and every burj has a place of rising; it does not rise two days from one place. And in the west there are 360 burj, every burj with a place of setting; it does not set two days in one burj.",
            "bn": "তাবারীর তালিকায় প্রথমে আসে সবচেয়ে বিস্তারিত বর্ণনাটি। ইবন হুমাইদ থেকে, তিনি ইয়াকুব আল-কুম্মী থেকে, তিনি জাফর থেকে, এই সূত্রে তাবারী এ আয়াত সম্পর্কে ইবন আবযার কথা আনেন: গ্রীষ্মের উদয়স্থলগুলো আর গ্রীষ্মের অস্তস্থলগুলো। দুই পূর্ব, যাতে সূর্য চলে ৩৬০টিতে, ৩৬০টি বুরূজে। প্রতিটি বুরূজের আছে একটি উদয়স্থল, সূর্য দুই দিন এক জায়গা থেকে ওঠে না। পশ্চিমেও আছে ৩৬০টি বুরূজ, প্রতিটির একটি অস্তস্থল। সূর্য দুই দিন এক বুরূজে ডোবে না।"
          },
          {
            "en": "At-Tabari gives the report with its chain and adds no comment and no grading of his own; he simply counts it among those who agree with his gloss. Burj is the report's word, and he does not explain it, so it is left untranslated here. Two things in its wording are plain. It keeps the verse's dual, two easts, while counting many rising places within them. And it says the sun does not rise from the same place on two days.",
            "bn": "তাবারী বর্ণনাটি সনদসহ আনেন, নিজে কোনো মন্তব্য বা মান নির্ণয় করেন না। শুধু তাঁর ব্যাখ্যার সমর্থকদের মধ্যে একে গণ্য করেন। বুরূজ শব্দটি বর্ণনারই, তাবারী এর কোনো ব্যাখ্যা দেননি, তাই এখানেও অনুবাদ না করে রাখা হলো। শব্দের ভেতর দুটি বিষয় স্পষ্ট। আয়াতের দ্বিবচন, দুই পূর্ব, বর্ণনায় বহাল আছে, আবার তার ভেতরে অনেক উদয়স্থল গোনা হয়েছে। আর বলা হয়েছে, সূর্য দুই দিন একই জায়গা থেকে ওঠে না।"
          }
        ]
      },
      {
        "h": {
          "en": "One, Two and Many",
          "bn": "এক, দুই, অনেক"
        },
        "p": [
          {
            "en": "The Qur'an names the east and the west in three numbers. Here they are dual. In 73:9 they are singular: rabbu l-mashriqi wa-l-maghribi la ilaha illa huwa fa-ttakhidhhu wakila, Lord of the east and the west, there is no god but He, so take Him as your trustee. In 70:40 they are plural: fa-la uqsimu bi-rabbi l-mashariqi wa-l-magharib, so I swear by the Lord of the easts and the wests. And 37:5 says wa-rabbu l-mashariq, and Lord of the easts. That last is the verse al-Qurtubi points to, saying the matter was discussed there in as-Saffat.",
            "bn": "কুরআন পূর্ব ও পশ্চিমের কথা বলেছে তিনটি বচনে। এখানে দ্বিবচন। ৭৩:৯ আয়াতে একবচন: রাব্বুল মাশরিকি ওয়াল মাগরিবি লা ইলাহা ইল্লা হুওয়া ফাত্তাখিযহু ওয়াকীলা। তিনি পূর্ব ও পশ্চিমের রব, তিনি ছাড়া কোনো ইলাহ নেই, অতএব তাঁকেই কর্মবিধায়ক বানাও। ৭০:৪০ আয়াতে বহুবচন: ফালা উকসিমু বিরাব্বিল মাশারিকি ওয়াল মাগারিব, আমি শপথ করছি পূর্বসমূহ ও পশ্চিমসমূহের রবের। আর ৩৭:৫ আয়াতে আছে ওয়া রাব্বুল মাশারিক, পূর্বসমূহের রব। কুরতুবী এখানে এই শেষ আয়াতটির দিকেই ইঙ্গিত করেন। তিনি বলেন, সূরা সাফফাতে এ নিয়ে আলোচনা আগেই হয়ে গেছে।"
          },
          {
            "en": "Ibn Kathir reads the three together. After glossing this verse as the risings and settings of summer and winter, he cites 70:40 and explains its plural by the difference in the sun's rising places, its moving on every day, and its coming out from them to people. He then cites 73:9 and says that what is meant there is the genus of the easts and the wests, the east and the west as a kind. On his account the three numbers do not compete: the singular names the kind, the dual the summer and winter pair, and the plural its daily change.",
            "bn": "ইবন কাসীর তিনটিকে একসঙ্গে পড়েন। এ আয়াতের অর্থ গ্রীষ্ম ও শীতের উদয় ও অস্ত বলে দেওয়ার পর তিনি ৭০:৪০ আয়াত আনেন। সেখানকার বহুবচনের কারণ হিসেবে বলেন, সূর্যের উদয়স্থল বদলায়, প্রতিদিন সে সরে যায়, আর সেখান থেকে মানুষের সামনে বেরিয়ে আসে। এরপর ৭৩:৯ আয়াত এনে বলেন, সেখানে উদ্দেশ্য পূর্ব ও পশ্চিমের জাত, অর্থাৎ শ্রেণি হিসেবে পূর্ব আর পশ্চিম। তাঁর ব্যাখ্যায় তিন বচনের মধ্যে কোনো বিরোধ নেই। একবচন বলে শ্রেণির কথা, দ্বিবচন গ্রীষ্ম ও শীতের জোড়ার কথা, আর বহুবচন প্রতিদিনের বদলের কথা।"
          },
          {
            "en": "The verse Ibn Kathir brings from al-Muzzammil does not stop at the horizon. It moves at once from Lordship to worship and reliance: there is no god but He, so take Him as your trustee, wakil. The line here makes the claim of Lordship and leaves the response to the refrain that follows it. Calling Allah the Lord of the sunrise, then, is more than a remark about the sky. In 73:9 the same title is made the ground for worshipping Him alone and handing one's affairs to Him.",
            "bn": "সূরা মুযযাম্মিল থেকে ইবন কাসীর যে আয়াত আনেন, তা দিগন্তে থেমে থাকে না। রুবূবিয়্যাত থেকে সে সঙ্গে সঙ্গে চলে যায় ইবাদত আর ভরসার দিকে: তিনি ছাড়া কোনো ইলাহ নেই, তাই তাঁকেই ওয়াকীল বানাও। আমাদের আয়াতটি শুধু রুবূবিয়্যাতের ঘোষণা দেয়, জবাবের ভার ছেড়ে দেয় পরের প্রশ্নবাক্যের উপর। কাজেই আল্লাহকে সূর্যোদয়ের রব বলা নিছক আকাশ নিয়ে কোনো মন্তব্য নয়। ৭৩:৯ আয়াতে এই একই পরিচয়কে ভিত্তি করা হয়েছে শুধু তাঁরই ইবাদত করা আর নিজের সব বিষয় তাঁর হাতে সঁপে দেওয়ার।"
          }
        ]
      },
      {
        "h": {
          "en": "All That the Light Touches",
          "bn": "আলো যার উপর পড়ে"
        },
        "p": [
          {
            "en": "As-Sa'di widens the verse beyond the sun. He is the Lord, he writes, of everything the sun and the moon and the shining stars rise upon, and of everything they set upon, all of it under His management, tadbir, and His lordship, rububiyya. Only then does he explain the number. The dual comes here, he says, li-iradat al-'umum, to convey generality, and he names the sun's two rising places in winter and summer and its two settings likewise. On his reading the pair does not confine the Lordship to two points; it is meant to take in the whole.",
            "bn": "সা'দী আয়াতটিকে সূর্যের বাইরেও ছড়িয়ে দেন। তিনি লেখেন, সূর্য, চাঁদ আর উজ্জ্বল তারকারা যা কিছুর উপর উদিত হয় আর যা কিছুর উপর অস্ত যায়, আল্লাহ সে সবকিছুর রব। সবই তাঁর তাদবীর, অর্থাৎ ব্যবস্থাপনা, আর তাঁর রুবূবিয়্যাতের অধীন। এরপরই তিনি বচনের ব্যাখ্যায় আসেন। তাঁর মতে এখানে দ্বিবচন এসেছে লি-ইরাদাতিল উমূম, ব্যাপকতা বোঝাতে। তারপর তিনি উল্লেখ করেন শীত ও গ্রীষ্মে সূর্যের দুই উদয়স্থল আর একইভাবে দুই অস্তস্থল। তাঁর পাঠে এই জোড়া রুবূবিয়্যাতকে দুটি বিন্দুতে আটকে দেয় না, বরং সবকিছুকে ধরে রাখে।"
          },
          {
            "en": "The Muyassar ends its single sentence on the same note: fa-l-jami'u tahta tadbirihi wa-rububiyyatih, and all of it is under His management and His lordship. Two commentaries thus arrive at the same pair of words. Tadbir is the ordering of a thing's affairs as they unfold; rububiyya is being its Lord, the very word the verse uses twice. The verse does not say that Allah set the two easts in place once and left them. It calls Him their Lord in a sentence with no tense at all, as true of this morning's sunrise as of the first one.",
            "bn": "মুয়াসসার তার একমাত্র বাক্যটি শেষ করে একই সুরে: ফাল জামীউ তাহতা তাদবীরিহী ওয়া রুবূবিয়্যাতিহ, সবকিছুই তাঁর ব্যবস্থাপনা ও রুবূবিয়্যাতের অধীনে। দুই তাফসীর এভাবে একই দুটি শব্দে এসে মেলে। তাদবীর মানে কোনো কিছুর কাজকর্ম ঘটতে ঘটতে তা সাজিয়ে চালানো। রুবূবিয়্যাত মানে তার রব হওয়া, আর আয়াতটি নিজেই রাব্ব শব্দটি দুবার বলেছে। আয়াত বলে না যে আল্লাহ একবার দুই পূর্ব বসিয়ে দিয়ে ছেড়ে দিয়েছেন। কালহীন এক বাক্যে তাঁকে তাদের রব বলা হয়েছে। প্রথম সূর্যোদয়ের বেলায় যেমন সত্য, আজ সকালের সূর্যোদয়ের বেলাতেও তেমনি সত্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Why a Horizon Counts as Favour",
          "bn": "দিগন্ত কেন নিয়ামত"
        },
        "p": [
          {
            "en": "Ibn Kathir explains why the refrain follows. His Arabic text gives the reason: since in the difference of these easts and wests there are benefits, masalih, for creation, jinn and mankind. The English abridgement puts it in full: the benefits that this variation brings to the created, mankind and jinn, followed at once by the refrain, then which of the blessings of your Lord will you both deny? He does not list those benefits, and this article does not invent a list. What he names as the favour is the variation itself.",
            "bn": "পরের প্রশ্নবাক্য কেন আসে, ইবন কাসীর তার কারণ বলেন। তাঁর আরবি পাঠে কারণটা শুরু হয় এভাবে: যেহেতু এই উদয়স্থল ও অস্তস্থলগুলোর ভিন্নতায় সৃষ্টির জন্য, জ্বিন ও মানুষের জন্য, মাসালিহ বা কল্যাণ রয়েছে। ইংরেজি সংক্ষিপ্ত সংস্করণ কথাটা পুরো করে বলে: এই ভিন্নতা সৃষ্টিকে, মানুষ ও জ্বিনকে, যে কল্যাণ এনে দেয়। তার পরপরই প্রশ্নবাক্য: তোমাদের রবের কোন নিয়ামত তোমরা দুজন অস্বীকার করবে? সেই কল্যাণগুলোর কোনো তালিকা তিনি দেননি, এ লেখাও কোনো তালিকা বানাবে না। তিনি নিয়ামত বলছেন খোদ এই ভিন্নতাকেই।"
          },
          {
            "en": "The refrain in 55:18 is the third asking in the surah, and the reflection on 55:13 has already discussed what it means and to whom it is spoken, so that is not repeated here. Verse 55:5 had already spoken of the sun and the moon running by reckoning, and that count is treated there. Here the sun returns, not as a keeper of time but at the far edges of the sky, and the verse names not the sun but the Lord of the places it reaches.",
            "bn": "৫৫:১৮ আয়াতের প্রশ্নবাক্য এ সূরায় তৃতীয়বারের মতো আসে। এর অর্থ কী আর কাকে বলা হচ্ছে, ৫৫:১৩ আয়াতের আলোচনায় তা বলা হয়ে গেছে, এখানে আর পুনরাবৃত্তি নয়। সূর্য ও চাঁদ হিসাব মেনে চলে, এ কথা ৫৫:৫ আয়াত আগেই বলেছে, আর সেই হিসাব নিয়ে আলোচনা সেখানেই আছে। এখানে সূর্য ফিরে আসে সময়ের হিসাবরক্ষক হয়ে নয়, আকাশের দূর কিনারায়। আর আয়াতটি নাম নেয় সূর্যের নয়, সূর্য যেসব জায়গায় পৌঁছায় তাদের রবের।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Glosses Leave Unsaid",
          "bn": "তাফসীর যেখানে নীরব"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it. The English abridgement of Ibn Kathir does carry a hadith of 'A'isha in the same grouped passage, but it concerns the creation of the jinn in 55:15, not the two easts, and it is not brought here. None of them gives an occasion of revelation for this verse either, and none is offered. The context the commentators give it is its place in the surah, between the creation of the two kinds it addresses and the two seas that follow.",
            "bn": "এ আয়াতের জন্য আনা কোনো তাফসীরই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণে একই দলবদ্ধ অংশে আয়েশা (রাঃ)-এর একটি হাদীস আছে ঠিকই, তবে তা ৫৫:১৫ আয়াতের জ্বিন সৃষ্টির প্রসঙ্গে, দুই পূর্বের সঙ্গে তার সম্পর্ক নেই। তাই এখানে তা আনা হলো না। তাফসীরগুলো এ আয়াতের কোনো শানে নুযূলও উল্লেখ করেনি, তাই সে বিষয়ে কিছু বলা হচ্ছে না। তাফসীরকারেরা আয়াতটিকে বোঝেন সূরার ভেতরে তার অবস্থান দিয়ে: সম্বোধিত দুই সৃষ্টির জন্মকথার পরে, আর সামনের দুই সমুদ্রের আগে।"
          },
          {
            "en": "Nor do the commentators turn the verse into a lesson in astronomy. Their glosses stay with what anyone who watches the sky through a year can see: the sun does not rise or set at a single point all year, and its winter place differs from its summer place. What the tafsirs fetched here claim for the verse is that plain observation and Allah's Lordship over it, and nothing in this article goes beyond that.",
            "bn": "তাফসীরকারেরা আয়াতটিকে জ্যোতির্বিজ্ঞানের পাঠও বানান না। সারা বছর আকাশের দিকে চোখ রাখলে যে কেউ যা দেখতে পায়, তাঁদের ব্যাখ্যা সেখানেই থাকে। সূর্য সারা বছর এক বিন্দু থেকে ওঠে না, এক বিন্দুতে ডোবেও না। শীতে তার জায়গা এক, গ্রীষ্মে আরেক। এখানে আনা তাফসীরগুলো আয়াতের জন্য দাবি করে শুধু এই সহজ পর্যবেক্ষণ আর তার উপর আল্লাহর রুবূবিয়্যাত। এ লেখাও তার বাইরে যায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Sunrise From an Eastern Window",
          "bn": "পূর্বমুখী জানালায় ভোর"
        },
        "p": [
          {
            "en": "A window that faces east, watched across a few months, is enough to see what the commentators describe. The sun's rising point moves, and a morning that feels the same as yesterday's is not quite the same. In the report at-Tabari relays from Ibn Abza, it does not rise two days from one place. Every one of those places has the same Lord, named twice in four words, and in the words of the Muyassar and as-Sa'di, all of it is under His management.",
            "bn": "পূর্বমুখী একটা জানালা, কয়েক মাস ধরে খেয়াল করে দেখলেই তাফসীরকারেরা যা বলেছেন তা চোখে পড়ে। সূর্যের ওঠার জায়গা সরে সরে যায়। যে সকালকে গতকালের মতোই মনে হয়, তা হুবহু এক নয়। তাবারী ইবন আবযা থেকে যে বর্ণনা এনেছেন, তাতে আছে, সূর্য দুই দিন এক জায়গা থেকে ওঠে না। আর সেই প্রতিটি জায়গার রব একজনই, চারটি শব্দের ভেতরে যাঁর নাম দুবার এসেছে। মুয়াসসার ও সা'দীর ভাষায়, সবকিছুই তাঁর ব্যবস্থাপনার অধীন।"
          },
          {
            "en": "That changes how a season can be met. Winter's short days and summer's long ones both sit inside this verse, and neither lies outside His Lordship; Ibn Kathir counts the variation itself among His favours to jinn and mankind. A season that brings hardship is still a season He manages, and the refrain that follows asks which of His favours we would call false. The answer the verse invites is to thank Him for the turning of the year, and to receive each change in it as coming from the Lord of both its ends.",
            "bn": "এতে ঋতুকে বরণ করার ধরনটাই বদলে যায়। শীতের ছোট দিন আর গ্রীষ্মের লম্বা দিন, দুটোই এ আয়াতের ভেতরে, কোনোটাই তাঁর রুবূবিয়্যাতের বাইরে নয়। ইবন কাসীর তো এই ভিন্নতাকেই জ্বিন ও মানুষের প্রতি তাঁর নিয়ামতের মধ্যে গণ্য করেন। যে ঋতু কষ্ট নিয়ে আসে, সেটাও তাঁরই চালানো ঋতু। আর পরের প্রশ্নবাক্য জানতে চায়, তাঁর কোন নিয়ামতকে আমরা মিথ্যা বলব। আয়াতটি যে জবাবের দিকে ডাকে তা হলো, বছরের এই পালাবদলের জন্য তাঁর শোকর করা। আর এর প্রতিটি বদলকে গ্রহণ করা দুই প্রান্তের রবের দান হিসেবে।"
          },
          {
            "en": "Ibn Kathir's other verse, 73:9, supplies the step after thanks. The Lord of the east and the west is the one besides whom there is no god, so take Him as your trustee. If He manages where the sun will rise tomorrow without help from anyone, the affairs of one person's day are not too much to entrust to Him. A believer can greet the dawn with that thought: the Lord of this sunrise is also the Lord of whatever this day brings.",
            "bn": "ইবন কাসীরের আনা অন্য আয়াত, ৭৩:৯, শোকরের পরের ধাপটা দেখিয়ে দেয়। পূর্ব ও পশ্চিমের রব তিনিই, যিনি ছাড়া কোনো ইলাহ নেই, তাই তাঁকেই ওয়াকীল বানাও। কাল সূর্য কোথায় উঠবে, তা যদি তিনি কারও সাহায্য ছাড়াই চালান, তবে একজন মানুষের একটা দিনের কাজকর্ম তাঁর হাতে সঁপে দেওয়া কোনো বড় ব্যাপার নয়। একজন মুমিন এই ভাবনা নিয়ে ভোরকে স্বাগত জানাতে পারেন: এই সূর্যোদয়ের রব আজকের দিনে যা কিছু আসবে তারও রব।"
          }
        ]
      }
    ]
  },
  "55:19": {
    "sections": [
      {
        "h": {
          "en": "From Horizons to Waters",
          "bn": "দিগন্ত থেকে পানির দিকে"
        },
        "p": [
          {
            "en": "In this stretch of Surah ar-Rahman the duals gather. Verse 55:17 named Allah Lord of the two places of sunrise and the two places of sunset, and the refrain followed in 55:18, asking the jinn and mankind together which of their Lord's favours they deny. Then comes 55:19, three Arabic words: maraja l-bahrayni yaltaqiyan, He let loose the two seas, meeting. At-Tabari reads it straight on from what precedes it: the Lord of the two easts and the Lord of the two wests released the two seas, which meet.",
            "bn": "সূরা আর-রহমানের এই অংশে দ্বিবচন একের পর এক আসছে। ৫৫:১৭ আয়াত আল্লাহকে বলেছে দুই উদয়স্থল ও দুই অস্তস্থলের রব। তারপর ৫৫:১৮ আয়াতে সেই পরিচিত প্রশ্ন জিন ও মানুষকে একসঙ্গে ডেকে জানতে চায়, তোমাদের রবের কোন নিয়ামত তোমরা অস্বীকার করবে? এরপর আসে ৫৫:১৯, আরবিতে মাত্র তিনটি শব্দ: মারাজাল বাহরাইনি ইয়ালতাকিয়ান। তিনি দুই সাগরকে ছেড়ে দিয়েছেন, তারা মিলিত হয়। তাবারী আয়াতটিকে আগের আয়াতের সঙ্গে জুড়ে পড়েন। তাঁর ভাষায়, দুই পূর্ব ও দুই পশ্চিমের রবই দুই সাগরকে ছেড়ে দিয়েছেন, আর তারা মিলিত হয়।"
          },
          {
            "en": "The verse is short, and it does not stand alone. The very next verse, 55:20, speaks of a barrier between the two seas, and after another refrain, 55:22 tells of pearl and coral coming out of them both. Those are separate verses with their own weight, and this article leaves them for their own place, touching them only where the commentators on 55:19 reach for them. The subject here is narrower: the letting loose, the identity of the two seas, and their meeting.",
            "bn": "আয়াতটি ছোট, তবে একা দাঁড়িয়ে নেই। ঠিক পরের আয়াত ৫৫:২০ দুই সাগরের মাঝখানের আড়ালের কথা বলে। আরেকবার সেই প্রশ্নের পর ৫৫:২২ আয়াত জানায়, দুটো থেকেই মুক্তা ও প্রবাল বের হয়। ওগুলো আলাদা আয়াত, ওজনও আলাদা। এই লেখা সেগুলোকে তাদের নিজের জায়গার জন্য রেখে দিচ্ছে। ৫৫:১৯-এর তাফসীরে মুফাসসিররা যেখানে সেগুলোর দিকে হাত বাড়িয়েছেন, শুধু সেখানেই ছুঁয়ে যাবে। এখানে আলোচনা আরও সরু: ছেড়ে দেওয়া, দুই সাগর আসলে কোনগুলো, আর তাদের মিলন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb from the Pasture",
          "bn": "চারণভূমির শব্দ মারাজা"
        },
        "p": [
          {
            "en": "Maraja is the verb that carries the verse. At-Tabari glosses it as arsala wa-khalla: He sent forth and left free. He takes it from the Arab saying maraja fulanun dabbatahu, said when a man has turned his riding animal loose and left it to itself. He adds that the people of interpretation said the same, and cites Ibn 'Abbas (RA) glossing maraja l-bahrayni with a single word, arsala, He sent forth. Ibn Kathir reports the same gloss from Ibn 'Abbas: He sent them forth.",
            "bn": "আয়াতের ভার বহন করছে মারাজা ক্রিয়াটি। তাবারী এর অর্থ করেন আরসালা ওয়া খাল্লা: পাঠিয়ে দিলেন, মুক্ত ছেড়ে দিলেন। শব্দটা তিনি নেন আরবদের এক কথা থেকে, মারাজা ফুলানুন দাব্বাতাহু। কেউ নিজের বাহনের পশুকে খুলে দিয়ে আপন মনে চরতে ছেড়ে দিলে এভাবে বলা হতো। তিনি জানান, তাফসীরের আলেমরাও একই কথা বলেছেন। তারপর ইবন আব্বাস (রাঃ)-এর বক্তব্য আনেন, যিনি মারাজাল বাহরাইনের ব্যাখ্যা দিয়েছেন একটিমাত্র শব্দে: আরসালা, পাঠিয়ে দিলেন। ইবন কাসীরও ইবন আব্বাস (রাঃ) থেকে একই ব্যাখ্যা উদ্ধৃত করেন: তিনি দুটোকে ছেড়ে দিলেন।"
          },
          {
            "en": "Al-Qurtubi gathers more. Maraja, he says, means khalla, arsala and ahmala: left free, sent forth, left untended. People say maraja s-sultanu n-nasa when a ruler has left people to themselves, and the root's first sense is ihmal, leaving alone, as a beast is left to roam in the marj, the pasture. He then gives a second sense: it is said that maraja means khalata, to mix. And he records from al-Akhfash that some people say amraja l-bahrayni, the af'ala form carrying the same meaning as fa'ala.",
            "bn": "কুরতুবী আরও কিছু জড়ো করেন। তাঁর মতে মারাজা মানে খাল্লা, আরসালা ও আহমালা: মুক্ত ছেড়ে দেওয়া, পাঠিয়ে দেওয়া, দেখভাল ছাড়া রেখে দেওয়া। শাসক যখন লোকদের নিজেদের হালে ছেড়ে দেয়, তখন বলা হয় মারাজাস সুলতানুন নাস। তিনি বলেন, এই ধাতুর মূল অর্থ ইহমাল, অর্থাৎ আপন অবস্থায় ছেড়ে রাখা। যেমন পশুকে মারজ বা চারণভূমিতে ঘুরে বেড়াতে ছেড়ে দেওয়া হয়। এরপর তিনি দ্বিতীয় অর্থ আনেন: বলা হয়, মারাজা মানে খালাতা, মিশিয়ে দেওয়া। আখফাশ থেকে তিনি আরও জানান, কেউ কেউ বলে আমরাজাল বাহরাইন। আফআলা রূপটির অর্থ এখানে ফাআলার মতোই।"
          },
          {
            "en": "The later works keep both senses in view. Al-Baghawi says He sent the fresh and the salt forth and left them free. The Muyassar takes the mixing sense: Allah mixed the water of the two seas, fresh and salt, so that they meet. Ma'arif al-Qur'an says that literally the verb means to let loose. So the word holds a picture and a result side by side: waters released from any pen that held them, and waters that, once released, come together. The sources give both, and the reader may hear both.",
            "bn": "পরের যুগের তাফসীরগুলোতেও দুটো অর্থই চোখে পড়ে। বাগাভী বলেন, তিনি মিঠা আর লোনা পানিকে পাঠিয়ে দিয়েছেন, মুক্ত ছেড়ে দিয়েছেন। মুয়াসসার নেয় মেশানোর অর্থটি: আল্লাহ দুই সাগরের পানি, মিঠা ও লোনা, মিশিয়ে দিয়েছেন, ফলে তারা একে অপরের সঙ্গে মেলে। মাআরিফুল কুরআন বলে, ক্রিয়াটির আক্ষরিক অর্থ ছেড়ে দেওয়া। তাই শব্দটায় পাশাপাশি আছে একটা ছবি আর তার ফল। এক দিকে পানি, যাকে আটকে রাখার কোনো খোঁয়াড় নেই। অন্য দিকে সেই পানি, যা ছাড়া পেয়ে এসে মেলে। সূত্রগুলো দুটোই দিয়েছে, পাঠকও দুটোই শুনতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Yaltaqiyan: The Pair That Meets",
          "bn": "ইয়ালতাকিয়ান: জোড়ার মিলন"
        },
        "p": [
          {
            "en": "Yaltaqiyan is a present-tense verb in the dual: the two of them meet. As-Sa'di describes the meeting as he understands it: the two both meet, the fresh pours into the salt, and they mix and blend. The Muyassar pictures them meeting with no divide between them that the eye can see. For both, the meeting belongs to the world the surah addresses. The Muyassar then turns at once to the barrier of the next verse, which this article leaves to 55:20 and to its own discussion there.",
            "bn": "ইয়ালতাকিয়ান বর্তমান কালের ক্রিয়া, দ্বিবচনে: তারা দুজন মিলিত হয়। সা'দী মিলনটা বোঝান নিজের বোঝা অনুযায়ী। তাঁর ভাষায়, দুটোই এসে মেলে, মিঠা পানি গিয়ে পড়ে লোনা সাগরে, আর দুটো মিশে একাকার হয়। মুয়াসসারের ছবিতে তারা এমনভাবে মেলে যে চোখে দেখা যায় এমন কোনো ভাগ তাদের মাঝে নেই। দুজনের কাছেই এ মিলন সেই জগতের ঘটনা, যাকে সূরাটি সম্বোধন করছে। এরপর মুয়াসসার সঙ্গে সঙ্গে পরের আয়াতের আড়ালের দিকে চলে যায়। সে আলোচনা এই লেখা ছেড়ে রাখছে ৫৫:২০ আয়াতের জন্য।"
          },
          {
            "en": "Others tie the meeting to their answer about which seas are meant. Al-Qurtubi, setting out the view that they are a sea of the sky and a sea of the earth, says they meet every year; at-Tabari carries a report from Ibn 'Abbas with the same picture, a sea in the sky and the earth that meet every year. Al-Qurtubi adds, under it is said, that their two ends meet. Ibn Kathir, commenting on yaltaqiyan itself, quotes Ibn Zayd reaching ahead to the next verse: He kept them from meeting by the dividing barrier He placed between them.",
            "bn": "কেউ কেউ মিলনের অর্থ বেঁধে দিয়েছেন কোন দুই সাগর, সেই প্রশ্নের উত্তরের সঙ্গে। কুরতুবী যেখানে মত আনেন যে এরা আকাশের এক সাগর আর পৃথিবীর এক সাগর, সেখানে বলেন, তারা প্রতি বছর মিলিত হয়। তাবারীও ইবন আব্বাস (রাঃ) থেকে একই ছবির একটি বর্ণনা আনেন: আকাশে ও পৃথিবীতে একটি সাগর, যারা প্রতি বছর মেলে। কুরতুবী 'বলা হয়' কথাটি জুড়ে আরও আনেন যে তাদের দুই প্রান্ত মিলিত হয়। ইবন কাসীর ইয়ালতাকিয়ান শব্দের ব্যাখ্যায় ইবন যায়দের কথা আনেন, যা পরের আয়াতের দিকে এগিয়ে যায়: তিনি দুটোর মাঝে যে বিভাজক আড়াল রেখেছেন, তা দিয়েই তাদের মিলিত হতে দেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Two Seas Are Meant",
          "bn": "কোন দুই সাগরের কথা"
        },
        "p": [
          {
            "en": "At-Tabari states plainly that the people of knowledge differed over which two seas Allah meant in this verse. One group said a sea in the sky and a sea on the earth. He gives it from Ibn Abza and from Sa'id, and a report from Ibn 'Abbas (RA). Al-Qurtubi gives the same view from Ibn 'Abbas and says Mujahid and Sa'id ibn Jubayr held it. Ibn Kathir lists it as narrated from Mujahid, Sa'id ibn Jubayr, 'Atiyya and Ibn Abza.",
            "bn": "তাবারী সোজাসুজি বলেন, এই আয়াতে আল্লাহ কোন দুই সাগরের কথা বলেছেন, তা নিয়ে আলেমদের মধ্যে মতভেদ হয়েছে। একটি দল বলেছে, আকাশে একটি সাগর আর পৃথিবীতে একটি সাগর। এ মত তিনি আনেন ইবন আবযা ও সাঈদ থেকে, সঙ্গে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা। কুরতুবীও এ মত ইবন আব্বাস (রাঃ) থেকে আনেন, আর বলেন মুজাহিদ ও সাঈদ ইবন জুবাইরেরও এই মত। ইবন কাসীরের তালিকায় মতটি বর্ণিত হয়েছে মুজাহিদ, সাঈদ ইবন জুবাইর, আতিয়্যা ও ইবন আবযা থেকে।"
          },
          {
            "en": "A second group named two seas of the known world. At-Tabari cites al-Hasan: the sea of the Romans, and the sea of Persia and Yemen. He cites Qatada by two chains: the two seas are the sea of Persia and the sea of the Romans. Al-Qurtubi gives this view from al-Hasan and Qatada together. These are the only named seas that the commentaries consulted for this verse give, and this article adds no others, nor does it try to match them to any modern map.",
            "bn": "দ্বিতীয় একটি দল চেনা দুনিয়ার দুটি সাগরের নাম নিয়েছে। তাবারী আল-হাসানের কথা আনেন: রোমের সাগর, আর পারস্য ও ইয়েমেনের সাগর। কাতাদার কথা তিনি আনেন দুই সনদে: দুই সাগর হলো পারস্যের সাগর ও রোমের সাগর। কুরতুবী এ মত আল-হাসান ও কাতাদা দুজনের নামেই আনেন। এই আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তাতে নাম ধরে বলা সাগর শুধু এগুলোই। এই লেখা এর বাইরে কোনো নাম যোগ করছে না, আধুনিক কোনো মানচিত্রের সঙ্গে মেলানোর চেষ্টাও করছে না।"
          },
          {
            "en": "A third answer, taken by most of the commentaries consulted here, is the fresh water and the salt. Al-Qurtubi gives it from Ibn Jurayj: the salt sea and the fresh rivers. Ibn Kathir states it as the meaning: the salt and the sweet, the sweet being these rivers that run among people. Al-Baghawi, as-Sa'di, the Muyassar and Ma'arif al-Qur'an all read it so. Al-Qurtubi then records two further views under it is said: the sea of the east and the sea of the west, whose ends meet, and the sea of pearl and coral.",
            "bn": "তৃতীয় উত্তরটি এখানে দেখা বেশির ভাগ তাফসীরের: মিঠা পানি আর লোনা পানি। কুরতুবী এটি আনেন ইবন জুরাইজ থেকে: লোনা সাগর আর মিঠা পানির নদীগুলো। ইবন কাসীর এটিকেই আয়াতের উদ্দেশ্য বলে জানান: লোনা আর মিঠা, আর মিঠা মানে মানুষের মাঝে বয়ে চলা এই নদীগুলো। বাগাভী, সা'দী, মুয়াসসার ও মাআরিফুল কুরআন সবাই এভাবেই পড়েছেন। এরপর কুরতুবী 'বলা হয়' বলে আরও দুটি মত লিখে রাখেন। একটি হলো পূর্বের সাগর আর পশ্চিমের সাগর, যাদের প্রান্ত গিয়ে মেলে। অন্যটি মুক্তা ও প্রবালের সাগর।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Argues, Ibn Kathir Demurs",
          "bn": "তাবারীর যুক্তি, ইবন কাসীরের আপত্তি"
        },
        "p": [
          {
            "en": "At-Tabari does not leave the question open for himself. The most correct of the views in his judgement is that the sea of the sky and the sea of the earth are meant. His reason comes from 55:22, which says that pearl and coral come out of them both. Pearl and coral, he says, come out only from the shells of the earth's sea, from the drops of the sky's water, so it is known that the two are the earth's sea and the sky's. That is his reasoning as he gives it; this article reports it and makes no claim of its own about how pearls form.",
            "bn": "তাবারী নিজের জন্য প্রশ্নটা খোলা রাখেন না। তাঁর বিচারে সবচেয়ে সঠিক মত হলো, এখানে আকাশের সাগর আর পৃথিবীর সাগর উদ্দেশ্য। যুক্তিটা তিনি নেন ৫৫:২২ আয়াত থেকে, যেখানে বলা হয়েছে, দুটো থেকেই মুক্তা ও প্রবাল বের হয়। তাঁর কথায়, মুক্তা ও প্রবাল বের হয় কেবল পৃথিবীর সাগরের ঝিনুক থেকে, আকাশের পানির ফোঁটা থেকে। তাই বোঝা যায়, দুই সাগর হলো পৃথিবীর সাগর আর আকাশের সাগর। এটি তাঁর নিজের দেওয়া যুক্তি। এই লেখা শুধু তা উদ্ধৃত করছে, মুক্তা কীভাবে তৈরি হয় সে বিষয়ে নিজে কোনো দাবি করছে না।"
          },
          {
            "en": "Ibn Kathir knew this choice and did not follow it. He reports that Ibn Jarir, that is at-Tabari, chose the sky and the earth here, that the view is narrated from Mujahid, Sa'id ibn Jubayr, 'Atiyya and Ibn Abza, and he repeats Ibn Jarir's reason about the pearl. Then he answers: even if that is so, it is not what is meant, for the wording does not support it. His own reading is the salt and the sweet, and he notes that he discussed the matter under 25:53 in Surat al-Furqan.",
            "bn": "ইবন কাসীর এই বাছাইয়ের কথা জানতেন, তবু তা মানেননি। তিনি জানান, ইবন জারীর, অর্থাৎ তাবারী, এখানে আকাশ ও পৃথিবীর মতটি বেছে নিয়েছেন। মতটি বর্ণিত হয়েছে মুজাহিদ, সাঈদ ইবন জুবাইর, আতিয়্যা ও ইবন আবযা থেকে। মুক্তা নিয়ে ইবন জারীরের যুক্তিও তিনি তুলে ধরেন। তারপর জবাব দেন: ব্যাপারটা তেমন হলেও আয়াতের উদ্দেশ্য সেটা নয়, কারণ শব্দ এ অর্থকে সমর্থন করে না। তাঁর নিজের পাঠ লোনা আর মিঠা পানি। তিনি এটাও জানান, সূরা আল-ফুরকানের ২৫:৫৩ আয়াতের আলোচনায় বিষয়টি তিনি আগেই বলেছেন।"
          },
          {
            "en": "Both men are reading the same three words with care, and they reach different answers. At-Tabari reasons from the verse's surroundings, from what the surah says next; Ibn Kathir reasons from what the wording of this verse will bear. This article does not settle between them. A reader may hold the sky-and-earth reading with at-Tabari, the fresh-and-salt reading with Ibn Kathir and the later works, or keep the list as at-Tabari himself first set it out: a difference among people of knowledge.",
            "bn": "দুজনেই একই তিনটি শব্দ যত্ন নিয়ে পড়ছেন, অথচ পৌঁছেছেন ভিন্ন উত্তরে। তাবারী যুক্তি টানেন আয়াতের আশপাশ থেকে, সূরা পরে কী বলছে তা থেকে। ইবন কাসীর যুক্তি টানেন এই আয়াতের শব্দ কতটুকু বহন করতে পারে তা থেকে। এই লেখা দুজনের মাঝে রায় দিচ্ছে না। পাঠক চাইলে তাবারীর সঙ্গে আকাশ ও পৃথিবীর পাঠ রাখতে পারেন। চাইলে ইবন কাসীর ও পরের তাফসীরগুলোর সঙ্গে মিঠা ও লোনা পানির পাঠ রাখতে পারেন। অথবা তালিকাটা সেভাবেই রাখতে পারেন, যেভাবে তাবারী নিজে প্রথমে সাজিয়েছিলেন: আলেমদের মধ্যে এক মতভেদ।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Commentators Bring Alongside",
          "bn": "তাফসীরকারেরা পাশে যা আনেন"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith of the Prophet ﷺ to it, so no hadith is quoted here. What they bring instead are the explanations of early authorities: Ibn 'Abbas (RA), Mujahid, Sa'id ibn Jubayr, al-Hasan, Qatada, Ibn Jurayj, Ibn Zayd and others. Those have been given above, each under its own name, as reports of how these men read the verse, and none of them is presented as a saying of the Prophet ﷺ.",
            "bn": "এই আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিতেই নবী ﷺ-এর কোনো হাদিস এ আয়াতের সঙ্গে যুক্ত করা হয়নি। তাই এখানে কোনো হাদিস উদ্ধৃত হচ্ছে না। তাঁরা বরং এনেছেন প্রথম যুগের আলেমদের ব্যাখ্যা: ইবন আব্বাস (রাঃ), মুজাহিদ, সাঈদ ইবন জুবাইর, আল-হাসান, কাতাদা, ইবন জুরাইজ, ইবন যায়দ প্রমুখ। এসব ব্যাখ্যা উপরে প্রত্যেকের নিজের নামেই এসেছে। সেগুলো এই মানুষেরা আয়াতটি কীভাবে পড়েছেন তার বর্ণনা, নবী ﷺ-এর বাণী হিসেবে কোনোটিকেই পেশ করা হয়নি।"
          },
          {
            "en": "Ibn Kathir sends the reader to 25:53, where the same verb opens a fuller description: it is He who let loose the two seas, one palatable and sweet, the other salt and bitter, and set between them a barrier and a complete partition. Within ar-Rahman itself, 55:20 names the barrier and 55:22 the pearl and coral on which at-Tabari's argument rests. The commentaries consulted for 55:19 cite no other verse on the two seas, so none is added here.",
            "bn": "ইবন কাসীর পাঠককে পাঠান ২৫:৫৩ আয়াতে। সেখানে একই ক্রিয়া দিয়ে শুরু হয় আরও খোলামেলা বর্ণনা: তিনিই দুই সাগরকে ছেড়ে দিয়েছেন, একটি সুস্বাদু মিঠা, অন্যটি লোনা ও তেতো, আর দুটোর মাঝে রেখেছেন এক আড়াল ও অলঙ্ঘ্য প্রাচীর। আর-রহমান সূরার ভেতরেই ৫৫:২০ আয়াত আড়ালের কথা বলে, আর ৫৫:২২ আয়াত বলে মুক্তা ও প্রবালের কথা, যার উপর তাবারীর যুক্তি দাঁড়িয়ে। ৫৫:১৯-এর জন্য দেখা তাফসীরগুলো দুই সাগর নিয়ে আর কোনো আয়াত আনেনি, তাই এখানে আর কিছু যোগ করা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks That Need Not Wait",
          "bn": "যে শুকরিয়া অপেক্ষা করে না"
        },
        "p": [
          {
            "en": "After this verse and the next, the refrain returns in 55:21: which, then, of your Lord's favours will you deny? The commentators differ on which seas are meant, yet whichever reading is taken, the verse still stands in the surah's line of favours, with the refrain after it. That suggests an order for the reader: first receive the favour the verse names, then weigh the details. Someone who postpones thanks until every scholarly question is settled has turned a difference among scholars into a reason for silence, and the verse gives no such reason.",
            "bn": "এই আয়াত আর পরের আয়াতের পর ৫৫:২১ আয়াতে আবার সেই প্রশ্ন ফিরে আসে: তোমাদের রবের কোন নিয়ামত তোমরা অস্বীকার করবে? কোন সাগরের কথা, তা নিয়ে মুফাসসিরদের মতভেদ আছে। তবু যে পাঠই নেওয়া হোক, আয়াতটি সূরার নিয়ামতের সারিতেই দাঁড়িয়ে থাকে, আর তার পরেই আসে সেই প্রশ্ন। পাঠকের জন্য এতে একটা ক্রম পাওয়া যায়। আগে আয়াতের দেখানো নিয়ামতটা গ্রহণ করুন, তারপর খুঁটিনাটি নিয়ে ভাবুন। যে লোক আলেমদের সব প্রশ্নের মীমাংসা না হওয়া পর্যন্ত শুকরিয়া পিছিয়ে রাখে, সে আলেমদের মতভেদকে চুপ থাকার অজুহাত বানিয়ে ফেলেছে। আয়াত এমন কোনো অজুহাত দেয় না।"
          },
          {
            "en": "Water enters a day many times: at wudu before prayer, in a glass at the table, in rain on the way to work, in a river crossed on a journey. The verse invites a believer to notice, at one of those moments, that waters are let loose by Allah and brought together by Him, and to say al-hamdu lillah with that in mind. It is a small habit, but the surah itself works by small repetitions, asking its question again after each favour it names.",
            "bn": "দিনে বহুবার পানি আমাদের সামনে আসে। নামাজের আগে অজুতে, খাবারের সময় গ্লাসে, কাজে যাওয়ার পথে বৃষ্টিতে, সফরে পার হওয়া নদীতে। আয়াতটি মুমিনকে ডাকে, এমন কোনো এক মুহূর্তে খেয়াল করতে যে পানিকে আল্লাহই ছেড়ে দেন, আর তিনিই মিলিয়ে দেন। সেটা মনে রেখে আলহামদুলিল্লাহ বলতে। অভ্যাসটা ছোট। কিন্তু সূরাটি নিজেও চলে ছোট ছোট পুনরাবৃত্তিতে। প্রতিটি নিয়ামতের নাম নেওয়ার পর সে আবার একই প্রশ্ন করে।"
          },
          {
            "en": "The difference among the commentators is also a lesson in adab. At-Tabari chose a view and gave his reason; Ibn Kathir declined it and gave his. Both books are still read side by side, centuries later, and both preserve the views they did not take. When a study circle meets two readings of a verse, it can do what these books do: name each view with those who held it, state the reason given for it, and leave the other reading standing with respect.",
            "bn": "মুফাসসিরদের এই মতভেদ আদবেরও একটা শিক্ষা। তাবারী একটি মত বেছে নিয়েছেন, কারণও বলেছেন। ইবন কাসীর তা গ্রহণ করেননি, তিনিও নিজের কারণ বলেছেন। শত শত বছর পরেও দুটো বই পাশাপাশি পড়া হয়। আর যে মত তাঁরা নেননি, দুটো বইয়েই সেগুলোও যত্ন করে রাখা আছে। কোনো পাঠচক্র যখন একটা আয়াতের দুই রকম পাঠের মুখোমুখি হয়, তখন এই বইগুলোর মতো করেই চলতে পারে: প্রতিটি মত যাঁরা ধরেছেন তাঁদের নামসহ বলা, তার পক্ষের যুক্তিটা বলা, আর অন্য পাঠটিকে সম্মানের সঙ্গে থাকতে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer Beside the Water",
          "bn": "পানির ধারে এক দোয়া"
        },
        "p": [
          {
            "en": "No Sunnah supplication is attached to this verse in the sources consulted. A short supplication in the verse's own vocabulary, offered as such and not as a narrated du'a, might be: O Lord of the two easts and the two wests, who let loose the two seas, make me count Your favours and never deny them, and let whatever You have released into my life run towards obedience to You.",
            "bn": "দেখা সূত্রগুলোতে এই আয়াতের সঙ্গে সুন্নাহর কোনো দোয়া যুক্ত নেই। আয়াতের নিজের শব্দ থেকে একটা ছোট দোয়া এভাবে হতে পারে। এটি বর্ণিত কোনো দোয়া নয়, শুধু আয়াতের ভাষা থেকে বানানো: হে দুই পূর্ব ও দুই পশ্চিমের রব, যিনি দুই সাগরকে ছেড়ে দিয়েছেন, আমাকে আপনার নিয়ামত গুনে রাখার তাওফীক দিন, কখনো অস্বীকার করতে দেবেন না। আর আমার জীবনে আপনি যা কিছু ছেড়ে দিয়েছেন, সবকিছু আপনার আনুগত্যের দিকে বইয়ে দিন।"
          },
          {
            "en": "With children, the verse can be taught through its three words and a simple picture: a cup of water poured into a bowl, and the question, who let this water go free? Older students can be shown the list of views, the sky and the earth, two named seas, the fresh and the salt, with the names of those who held each, and asked to explain at-Tabari's reason and Ibn Kathir's reply in their own words, without being asked to pick a winner.",
            "bn": "শিশুদের এই আয়াত শেখানো যায় তার তিনটি শব্দ আর একটা সহজ ছবি দিয়ে। এক কাপ পানি একটা বাটিতে ঢেলে জিজ্ঞেস করুন, এই পানিকে কে ছেড়ে দিল? বড়দের সামনে মতগুলোর তালিকা রাখা যায়: আকাশ ও পৃথিবী, নাম ধরে বলা দুই সাগর, মিঠা ও লোনা পানি, সঙ্গে প্রতিটি মতের ধারকদের নাম। তারপর তাদের বলুন তাবারীর যুক্তি আর ইবন কাসীরের জবাব নিজের ভাষায় বুঝিয়ে বলতে। কে জিতল, সেটা বাছতে বলবেন না।"
          }
        ]
      }
    ]
  },
  "55:20": {
    "sections": [
      {
        "h": {
          "en": "Four Words, Two Waters",
          "bn": "চার শব্দে দুই পানি"
        },
        "p": [
          {
            "en": "Verse 55:19 let loose the two seas and had them meet. Verse 55:20 tells what holds at the meeting, in four Arabic words: baynahuma barzakhun la yabghiyan, between the two of them is a barrier, and they do not transgress. The pronoun and the verb are both dual, so the verse keeps speaking of the same pair. Which pair that is, the commentators answer in several ways. The article on 55:19 sets those answers out, and this article does not repeat them, except where they change what the barrier is.",
            "bn": "৫৫:১৯ আয়াতে আল্লাহ দুই সমুদ্রকে ছেড়ে দিয়েছেন, আর তারা পরস্পর মিলেছে। মিলনের জায়গায় কী টিকে থাকে, ৫৫:২০ আয়াত তা বলে চারটি আরবি শব্দে: বাইনাহুমা বারযাখুল লা ইয়াবগিয়ান, তাদের দুজনের মাঝে এক আড়াল, তারা সীমা লঙ্ঘন করে না। সর্বনাম আর ক্রিয়া দুটোই দ্বিবচন, ফলে আয়াত আগের সেই জোড়ার কথাই বলে চলেছে। জোড়াটা কোন দুই সমুদ্র, তা নিয়ে তাফসীরকারদের কয়েক রকম জবাব আছে। ৫৫:১৯ আয়াতের প্রবন্ধে সেগুলো সাজিয়ে বলা হয়েছে। এখানে আর পুনরাবৃত্তি নেই, শুধু যেখানে সে জবাবের কারণে আড়ালের অর্থ বদলে যায়, সেখানটুকু ছাড়া।"
          },
          {
            "en": "The verse completes the favour named just before it. The Muyassar joins the two verses in a single run: Allah mixed the water of the two seas, the fresh and the salt, as they meet; between them is a barrier, so that neither overwhelms the other and takes away its properties, but the fresh stays fresh and the salt stays salt even as they meet. Then the refrain of 55:21 comes back, asking the jinn and mankind which of their Lord's favours they will deny.",
            "bn": "আগের আয়াতে যে নিয়ামতের কথা এসেছে, এ আয়াত তাকেই পূর্ণ করে। মুয়াসসার দুই আয়াতকে এক টানে পড়ে: আল্লাহ দুই সমুদ্রের পানি, মিঠা আর লোনা, মিলিয়ে দিয়েছেন, তারা পরস্পর মেলে। তাদের মাঝে আছে আড়াল, তাই কেউ অন্যকে ছাপিয়ে গিয়ে তার গুণ কেড়ে নেয় না। মিলে থাকার পরেও মিঠা মিঠাই থাকে, লোনা লোনাই থাকে। এরপর ৫৫:২১ আয়াতে আবার ফিরে আসে সেই প্রশ্ন: জিন ও মানুষ, তোমাদের রবের কোন কোন নিয়ামত তোমরা অস্বীকার করবে?"
          }
        ]
      },
      {
        "h": {
          "en": "What the Arabs Called Barzakh",
          "bn": "আরবের মুখে বারযাখ"
        },
        "p": [
          {
            "en": "At-Tabari glosses the phrase first: between the two is a hajiz wa bu'd, a barrier and a distance, so that neither spoils the other and so transgresses against it. Then he defines the word. Among the Arabs, he says, anything that lies between two things is a barzakh, and what lies between this world and the next is a barzakh. He adds that the people of interpretation said the same, and gives a report from Ibn 'Abbas (RA) explaining barzakh in a single word: hajiz, a barrier.",
            "bn": "তাবারী প্রথমে বাক্যটির অর্থ বলেন: দুইয়ের মাঝে আছে হাজিয ওয়া বু'দ, এক আড়াল আর এক দূরত্ব, যাতে একটি অন্যটিকে নষ্ট করে তার উপর সীমা না ছাড়ায়। তারপর শব্দটির সংজ্ঞা দেন। তাঁর ভাষায়, আরবদের কাছে দুই জিনিসের মাঝখানে যা থাকে তা-ই বারযাখ। দুনিয়া আর আখিরাতের মাঝে যা আছে, তাও বারযাখ। তিনি যোগ করেন, তাফসীরের আলেমরাও এ কথাই বলেছেন। সঙ্গে আনেন ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা, যেখানে বারযাখের ব্যাখ্যা মাত্র এক শব্দে: হাজিয, আড়াল।"
          },
          {
            "en": "The second use at-Tabari names is one the Qur'an itself carries. In 23:100 the same word stands for what follows death: wa min wara'ihim barzakhun ila yawmi yub'athun, and behind them is a barrier until the Day they are raised. The verse at hand uses it for something in the world of water and land, and 23:100 for something between two lives. Both fit his definition of a thing set between two others, and the reader should keep the two uses distinct rather than read one into the other.",
            "bn": "তাবারী শব্দটির যে দ্বিতীয় ব্যবহারের কথা বলেন, কুরআনেই তা আছে। ২৩:১০০ আয়াতে একই শব্দ এসেছে মৃত্যুর পরের অবস্থা বোঝাতে: ওয়া মিন ওয়ারাইহিম বারযাখুন ইলা ইয়াওমি ইউব'আসূন, আর তাদের সামনে এক আড়াল, পুনরুত্থানের দিন পর্যন্ত। আমাদের আয়াতে শব্দটি পানি আর মাটির জগতের কথা বলে, আর ২৩:১০০ বলে দুই জীবনের মাঝখানের কথা। দুটোই তাবারীর সংজ্ঞায় পড়ে: দুই জিনিসের মাঝে রাখা কিছু। তবে পাঠকের উচিত দুই ব্যবহারকে আলাদা রাখা, একটার অর্থ অন্যটায় টেনে না আনা।"
          },
          {
            "en": "Ibn Kathir sets a limit on the word. He reads the verse beside 25:53, where the same pair is given a barzakh and a hijr mahjur, a complete partition, and he says that what lies between the sky and the earth is called neither barzakh nor hijr mahjur. That remark weighs against the reading which takes the two seas as a sea above and a sea below. Al-Qurtubi, by contrast, records that reading's barrier from ad-Dahhak as what lies between the sky and the earth. The two books differ, and both are given here.",
            "bn": "ইবন কাসীর শব্দটির একটা সীমা টানেন। তিনি আয়াতটি পড়েন ২৫:৫৩ আয়াতের পাশে রেখে, যেখানে এই জোড়ার মাঝে আছে বারযাখ আর হিজর মাহজূর, এক অলঙ্ঘ্য প্রাচীর। তাঁর কথা: আকাশ আর পৃথিবীর মাঝে যা আছে, তাকে বারযাখও বলা হয় না, হিজর মাহজূরও না। এ মন্তব্য সেই ব্যাখ্যার বিপক্ষে যায়, যেখানে দুই সমুদ্র মানে ওপরের এক সমুদ্র আর নিচের এক সমুদ্র। অথচ কুরতুবী ঠিক সে ব্যাখ্যার আড়াল হিসেবে দাহহাকের কথা উদ্ধৃত করেন: আকাশ ও পৃথিবীর মাঝে যা আছে। দুই কিতাবের মত ভিন্ন, এখানে দুটোই রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Land, Islands or Power",
          "bn": "মাটি, দ্বীপ, না কুদরত"
        },
        "p": [
          {
            "en": "Several commentators find the barrier in land. Ibn Kathir says Allah placed a barrier of land between the two kinds of water, so that neither transgresses on the other and spoils it, removing it from the quality it was made for. As-Sa'di says the same: Allah set a barrier of land between them. At-Tabari gives Qatada by two chains, once calling the barzakh this jazira, this dry land, and once the land that lies between them. Ibn Zayd says Allah kept them from meeting by the land He set between them.",
            "bn": "কয়েকজন তাফসীরকার আড়ালটা খুঁজে পান মাটিতে। ইবন কাসীর বলেন, দুই ধরনের পানির মাঝে আল্লাহ রেখেছেন মাটির এক আড়াল, যাতে একটি অন্যটির উপর চড়াও হয়ে তাকে নষ্ট না করে, যে গুণের জন্য তাকে বানানো হয়েছে তা থেকে সরিয়ে না দেয়। সা'দীও একই কথা বলেন: আল্লাহ দুইয়ের মাঝে মাটির আড়াল রেখেছেন। তাবারী দুই সনদে কাতাদার কথা আনেন। একবার কাতাদা বারযাখকে বলেন এই জাযীরা, এই শুকনো ভূমি। আরেকবার বলেন, দুইয়ের মাঝখানের মাটি। ইবন যায়দ বলেন, মাঝখানে মাটি রেখে আল্লাহ তাদের মিলতে দেননি।"
          },
          {
            "en": "Where the two seas are taken as two named waters, the land gets a name too. Al-Qurtubi gives from al-Hasan and Qatada that the barrier is the land between them, which is al-Hijaz. Al-Baghawi gives from Qatada that they are the sea of Persia and the sea of the Romans, with the islands as the barzakh between them. He also records from al-Hasan the sea of the Romans and the sea of India, with a line spoken to the listeners: and you are the barrier between them. Al-Baghawi does not explain it further.",
            "bn": "দুই সমুদ্রকে যারা নির্দিষ্ট দুই জলরাশি ধরেছেন, তাদের কাছে মাটিটারও একটা নাম আছে। কুরতুবী হাসান ও কাতাদা থেকে আনেন: আড়াল হলো দুইয়ের মাঝখানের ভূমি, আর সেটা হিজায। বাগাভী কাতাদা থেকে আনেন: পারস্যের সমুদ্র আর রোমের সমুদ্র, তাদের মাঝের বারযাখ হলো দ্বীপগুলো। হাসান থেকে তিনি আরেকটি কথা আনেন: রোমের সমুদ্র আর হিন্দের সমুদ্র, আর সঙ্গে শ্রোতাদের উদ্দেশে এক বাক্য, তোমরাই তাদের মাঝের আড়াল। বাগাভী কথাটির আর কোনো ব্যাখ্যা দেননি।"
          },
          {
            "en": "Others do not tie the barrier to any strip of ground. At-Tabari gives Mujahid saying it is a barrier from Allah. Al-Baghawi opens his comment with a barrier from the power of Allah, and al-Qurtubi says that on the remaining views the barrier is the divine power, as he set out under Surat al-Furqan. These readings need not cancel the land readings. One names where the barrier lies, the other names who holds it there, and 25:53 says in so many words that it was He who set a barrier between them.",
            "bn": "কেউ কেউ আড়ালটাকে মাটির কোনো ফালির সঙ্গে বাঁধেন না। তাবারী মুজাহিদের কথা আনেন: এ আড়াল আল্লাহর পক্ষ থেকে। বাগাভী তাঁর ব্যাখ্যা শুরুই করেন এভাবে: আল্লাহর কুদরতের এক আড়াল। কুরতুবী বলেন, বাকি মতগুলো অনুযায়ী আড়ালটা হলো আল্লাহর কুদরত, যেমন তিনি সূরা ফুরকানে আলোচনা করেছেন। এ ব্যাখ্যা মাটির ব্যাখ্যাকে বাতিল করে না। একটি বলে আড়াল কোথায়, অন্যটি বলে কে তাকে সেখানে ধরে রেখেছেন। আর ২৫:৫৩ আয়াত পরিষ্কার বলে দেয়, দুইয়ের মাঝে আড়াল বসিয়েছেন তিনিই।"
          },
          {
            "en": "Ma'arif al-Qur'an describes the meeting in its own way. Where sweet and salt water meet, it says, there is a distinct barrier between them, and examples are found in every region; sometimes one water lies above the other, yet neither loses its character. That is Ma'arif al-Qur'an's description, and it is reported here as such. This article makes no claim of its own about how waters behave where they meet, and draws no proof from any modern study of the sea.",
            "bn": "মাআরিফুল কুরআন মিলনের ছবিটা আঁকে নিজের মতো করে। তার কথা: যেখানে মিঠা আর লোনা পানি মেলে, সেখানে দুইয়ের মাঝে স্পষ্ট এক আড়াল থাকে, আর এর নমুনা পৃথিবীর প্রতিটি অঞ্চলে পাওয়া যায়। কখনো একটা পানি থাকে অন্যটির ওপরে বা নিচে, তবু কেউ নিজের গুণ হারায় না। এটা মাআরিফুল কুরআনের বর্ণনা, এখানে তার নামেই রইল। পানি মিলনের জায়গায় কেমন আচরণ করে, সে বিষয়ে এ প্রবন্ধ নিজে কোনো দাবি করে না, আর সমুদ্র নিয়ে কোনো আধুনিক গবেষণা থেকে প্রমাণও টানে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Ways to Read Yabghiyan",
          "bn": "ইয়াবগিয়ান পড়ার চার পথ"
        },
        "p": [
          {
            "en": "At-Tabari states that the people of interpretation differed over la yabghiyan, and he sorts them into four groups. Some said it means that neither transgresses against the other; he gives this from Ibn Abza, from Mujahid and from Qatada. Others said it means that the two do not mix, and he gives this too from Mujahid, by the chain of Ibn Abi Najih. So Mujahid stands in two of the groups, which is how at-Tabari's chains record him, and the two glosses sit close together.",
            "bn": "তাবারী জানান, লা ইয়াবগিয়ান-এর অর্থ নিয়ে তাফসীরের আলেমদের মতভেদ আছে, আর তিনি তাদের চারটি দলে ভাগ করেন। কেউ বলেছেন, এর মানে একটি অন্যটির উপর সীমা ছাড়ায় না। এ মত তিনি আনেন ইবন আবযা, মুজাহিদ আর কাতাদা থেকে। কেউ বলেছেন, এর মানে দুটো মেশে না। এটাও তিনি আনেন মুজাহিদ থেকে, ইবন আবী নাজীহের সনদে। ফলে মুজাহিদের নাম দুই দলেই আছে, তাবারীর সনদগুলো তাঁকে এভাবেই ধরে রেখেছে। আর দুই ব্যাখ্যার মধ্যে দূরত্বও বেশি নয়।"
          },
          {
            "en": "A third group, through Qatada, said they do not transgress upon the dry land. Qatada adds that whatever one of them takes from the other is baghy, transgression, and so Allah held each back from the other by His power, His gentleness and His majesty. A fourth group, through Ibn Zayd, said it means that neither seeks to meet the other. His gloss hears the verb as wanting rather than overstepping, and it fits his comment on the barrier: Allah kept them from meeting by the land He placed between them.",
            "bn": "তৃতীয় দলের কথা আসে কাতাদা থেকে: তারা শুকনো ভূমির উপর চড়াও হয় না। কাতাদা যোগ করেন, একটি অন্যটির কাছ থেকে যা কিছু নিয়ে নেয় তা-ই বাগয়, সীমালঙ্ঘন। তাই আল্লাহ নিজের কুদরত, লুতফ আর জালাল দিয়ে একটিকে অন্যটি থেকে আটকে রেখেছেন। চতুর্থ দলের কথা আসে ইবন যায়দ থেকে: এর মানে, কেউ অন্যের সঙ্গে মিলতে চায় না। তাঁর ব্যাখ্যায় ক্রিয়াটির অর্থ সীমা ছাড়ানো নয়, চাওয়া। আড়াল নিয়ে তাঁর কথার সঙ্গেও এটা মেলে: মাঝখানে মাটি রেখে আল্লাহ তাদের মিলতে দেননি।"
          },
          {
            "en": "Al-Qurtubi adds a reading at-Tabari does not list here. He gives Qatada saying that the seas do not transgress upon people and drown them, since Allah set dry land between them and the people. He gives Qatada and Mujahid together for the first reading: neither transgresses upon the other and overpowers it. Al-Baghawi gathers several senses into one line: they do not mix, they do not change, and neither transgresses against the other. Then he too gives Qatada's line about not overwhelming people with drowning.",
            "bn": "কুরতুবী এমন একটি ব্যাখ্যা আনেন, যা তাবারী এখানে তালিকায় রাখেননি। কাতাদার কথা: সমুদ্র মানুষের উপর চড়াও হয়ে তাদের ডুবিয়ে দেয় না, কারণ আল্লাহ সমুদ্র আর মানুষের মাঝে শুকনো ভূমি রেখেছেন। প্রথম ব্যাখ্যাটি তিনি কাতাদা ও মুজাহিদ দুজনের নামে আনেন: একটি অন্যটির উপর চড়াও হয়ে তাকে হারিয়ে দেয় না। বাগাভী কয়েকটি অর্থ এক বাক্যে জড়ো করেন: তারা মেশে না, বদলায় না, একটি অন্যটির উপর সীমা ছাড়ায় না। তারপর তিনিও কাতাদার সেই কথা আনেন, ডুবিয়ে মানুষের উপর চড়াও না হওয়ার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "No Limit Crossed Anywhere",
          "bn": "কোথাও সীমা পেরোয় না"
        },
        "p": [
          {
            "en": "At-Tabari then gives his own judgement, and it does not pick one of the four. Allah, he says, described the two seas He mentioned in this verse as not transgressing, and did not limit that description to one thing rather than another; He made the statement general. So the right course is to keep it general, as He did, and to say: they transgress upon nothing, neither of them transgresses upon the other, and they do not pass beyond the limit Allah has set for them.",
            "bn": "এরপর তাবারী নিজের রায় দেন, আর তিনি চারটি মতের কোনো একটিকে বেছে নেন না। তাঁর যুক্তি: এ আয়াতে আল্লাহ যে দুই সমুদ্রের কথা বলেছেন, তাদের বিশেষণ দিয়েছেন যে তারা সীমা ছাড়ায় না। কোনো একটা বিষয়ে এ কথা সীমিত করেননি, বরং খবরটা দিয়েছেন ব্যাপকভাবে। তাই সঠিক পথ হলো, আল্লাহ যেমন ব্যাপক রেখেছেন তেমনই ব্যাপক রাখা। বলা উচিত: তারা কোনো কিছুর উপর সীমা ছাড়ায় না, একটি অন্যটির উপরও না, আর আল্লাহ তাদের জন্য যে সীমা বেঁধে দিয়েছেন তা পার হয় না।"
          },
          {
            "en": "Read that way, the verse protects several things at once. Ibn Kathir names what is kept safe between the waters: without the barrier each would spoil the other and lose the character it was made with. The Muyassar says the fresh stays fresh and the salt stays salt. Qatada, in al-Qurtubi and al-Baghawi, names what is kept safe on the shore: people are not drowned. At-Tabari's general reading gathers all of these under one phrase, the limit Allah set, and the verse names no exception to it.",
            "bn": "এভাবে পড়লে আয়াতটি একসঙ্গে কয়েকটি জিনিস রক্ষা করে। পানির ভেতরে কী রক্ষা পায়, ইবন কাসীর তা বলেন: আড়াল না থাকলে একটি অন্যটিকে নষ্ট করত, যে গুণ নিয়ে তাকে বানানো হয়েছে তা হারিয়ে যেত। মুয়াসসার বলে, মিঠা মিঠাই থাকে আর লোনা লোনাই থাকে। তীরে কী রক্ষা পায়, কুরতুবী ও বাগাভীতে কাতাদা তা বলেন: মানুষ ডুবে যায় না। তাবারীর ব্যাপক ব্যাখ্যা এই সবকিছুকে এক কথার নিচে জড়ো করে: আল্লাহর বেঁধে দেওয়া সীমা। আর আয়াত সে সীমার কোনো ব্যতিক্রমের কথা বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Readings Past the Shoreline",
          "bn": "তীরের ওপারের ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Al-Qurtubi records, under it is said, a reading that carries the barrier into time. The barzakh is what lies between this world and the next: a span Allah has measured out, the span of this world, during which the two seas do not transgress. When Allah gives leave for the world to end, the two seas become one, as in His words in 82:3, wa idha l-biharu fujjirat, and when the seas are made to burst forth. He names no one for it, and it stands beside the plainer readings rather than replacing them.",
            "bn": "কুরতুবী 'বলা হয়' কথাটি জুড়ে এমন এক ব্যাখ্যা আনেন, যা আড়ালটাকে সময়ের ভেতরে নিয়ে যায়। বারযাখ হলো দুনিয়া আর আখিরাতের মাঝখানের কাল। এ এক মেয়াদ, যা আল্লাহ মেপে দিয়েছেন, দুনিয়ার মেয়াদ। এ সময়টুকু দুই সমুদ্র সীমা ছাড়ায় না। আল্লাহ যখন দুনিয়া শেষ হওয়ার অনুমতি দেবেন, দুই সমুদ্র তখন মিলে একটাই হয়ে যাবে, যেমন ৮২:৩ আয়াতে তিনি বলেছেন: ওয়া ইযাল বিহারু ফুজ্জিরাত, আর যখন সমুদ্রগুলোকে উত্তাল করে ফাটিয়ে দেওয়া হবে। কুরতুবী এ মতের কোনো বক্তার নাম বলেননি। এটা সহজ ব্যাখ্যাগুলোর পাশে থাকে, তাদের জায়গা নেয় না।"
          },
          {
            "en": "He also records Sahl ibn 'Abd Allah: the two seas are the path of good and the path of evil, and the barzakh between them is tawfiq and 'isma, Allah's granting of success and His protection. This is a reading of the heart drawn from the verse's picture, given under Sahl's own name. Al-Qurtubi places it last, after the readings about water and land, and does not offer it as the verse's plain meaning. It is offered here in the same way, as one man's reflection that the books have kept.",
            "bn": "কুরতুবী সাহল ইবন আবদুল্লাহর কথাও আনেন: দুই সমুদ্র হলো কল্যাণের পথ আর অকল্যাণের পথ, আর তাদের মাঝের বারযাখ হলো তাওফীক ও ইসমাত, অর্থাৎ আল্লাহর দেওয়া সামর্থ্য আর তাঁর হেফাজত। আয়াতের ছবি থেকে অন্তরের জন্য টানা এক ব্যাখ্যা এটি, সাহলের নিজের নামে বর্ণিত। পানি আর মাটির ব্যাখ্যাগুলোর পরে, একেবারে শেষে কুরতুবী এটা রেখেছেন, আয়াতের সরল অর্থ হিসেবে পেশ করেননি। এখানেও তা সেভাবেই রইল: একজন মানুষের ভাবনা, যা কিতাবগুলো সংরক্ষণ করেছে।"
          },
          {
            "en": "Al-Qurtubi also records a long report traced through Abu Hurayra (RA) to the Prophet ﷺ, in which Allah addresses the western and eastern waters, after which one turned salt and the other stayed sweet with a barzakh between them. He cites it from al-Hakim at-Tirmidhi with its chain and gives it no grading. None of the other commentaries consulted for this verse carries it, and none attaches a sound hadith to 55:20. So it is not quoted here as a hadith, and no other narration is put in its place.",
            "bn": "কুরতুবী আরও একটি দীর্ঘ বর্ণনা আনেন, যা আবু হুরায়রা (রাঃ)-এর মাধ্যমে নবী ﷺ পর্যন্ত পৌঁছানো হয়েছে। সেখানে আল্লাহ পশ্চিম ও পূর্বের পানির সঙ্গে কথা বলেন, তারপর একটি হয়ে যায় লোনা, অন্যটি মিঠাই থেকে যায়, আর দুইয়ের মাঝে থাকে বারযাখ। কুরতুবী এটি হাকীম তিরমিযী থেকে সনদসহ উদ্ধৃত করেন, কিন্তু এর মান সম্পর্কে কিছু বলেন না। এ আয়াতের জন্য দেখা অন্য কোনো তাফসীরে বর্ণনাটি নেই, আর কোনো তাফসীরই ৫৫:২০ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। তাই এখানে একে হাদীস হিসেবে উদ্ধৃত করা হলো না, আর এর জায়গায় অন্য কোনো বর্ণনাও বসানো হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept Apart for Our Good",
          "bn": "আলাদা রাখা আমাদেরই কল্যাণে"
        },
        "p": [
          {
            "en": "As-Sa'di says why the barrier is a favour: so that benefit comes from each water. From the fresh, people drink, and their trees and crops drink. By the salt the air is made wholesome, fish are bred, pearls and coral come, and it is made a steady road for ships. The surah names two of these next, pearl and coral in 55:22 and the ships in 55:24. Between them, in 55:21, the refrain asks once more which of the Lord's favours the jinn and mankind will deny.",
            "bn": "আড়ালটা কেন নিয়ামত, সা'দী তা বলেন: যাতে প্রতিটি পানি থেকে উপকার পাওয়া যায়। মিঠা পানি মানুষ পান করে, তাদের গাছপালা আর ফসলও তা পান করে। লোনা পানি বাতাসকে নির্মল রাখে, তাতে মাছ জন্মায়, মুক্তা আর প্রবাল আসে, আর তা জাহাজ ও নৌযানের জন্য বশ করা এক স্থির পথ হয়ে থাকে। সূরাটি এর দুটো পরেই উল্লেখ করে: ৫৫:২২ আয়াতে মুক্তা ও প্রবাল, ৫৫:২৪ আয়াতে জাহাজ। এ দুইয়ের মাঝে ৫৫:২১ আয়াতে প্রশ্নটি আবার আসে: জিন ও মানুষ, রবের কোন কোন নিয়ামত তোমরা অস্বীকার করবে?"
          },
          {
            "en": "At-Tabari's phrase, the limit Allah set for them, can stay with a reader beyond the shore. The verse describes waters, not laws, yet the Lord who keeps the salt from the sweet has also set limits for His servants, in what they take and what they owe. A home where one person's anger floods every room, or a week where work swallows prayer, is a place where a barrier has been crossed. Noticing the waters that do not transgress can make it easier to notice our own.",
            "bn": "তাবারীর কথাটি, আল্লাহর বেঁধে দেওয়া সীমা, তীর পেরিয়েও পাঠকের মনে থেকে যেতে পারে। আয়াত বলছে পানির কথা, বিধানের কথা নয়। তবু যে রব লোনাকে মিঠা থেকে আলাদা রাখেন, তিনিই বান্দাদের জন্যও সীমা বেঁধে দিয়েছেন, কী নেবে আর কার কী হক আদায় করবে তাতে। যে ঘরে একজনের রাগ প্রতিটি কামরা ভাসিয়ে নেয়, কিংবা যে সপ্তাহে কাজ নামাজকে গিলে ফেলে, সেখানে কোনো আড়াল ডিঙানো হয়েছে। যে পানি সীমা ছাড়ায় না, তার দিকে চোখ রাখলে নিজের সীমা চোখে পড়াও সহজ হয়।"
          },
          {
            "en": "No Sunnah supplication is attached to this verse in the sources consulted. A supplication in its own vocabulary, offered as such and not as a narrated du'a, might be: O Lord who set a barrier between the two seas, set between me and what You have forbidden a barrier I do not cross, and keep each blessing You gave me from spoiling another. With children, the four words can be learned with one question: who keeps the sweet water sweet beside the salt sea?",
            "bn": "যেসব সূত্র দেখা হয়েছে, তাতে এ আয়াতের সঙ্গে সুন্নাহর কোনো দোয়া যুক্ত নেই। আয়াতের শব্দ থেকে একটি দোয়া বলা যায়, বর্ণিত দোয়া হিসেবে নয়, নিজের দোয়া হিসেবে: হে রব, যিনি দুই সমুদ্রের মাঝে আড়াল রেখেছেন, আমার আর আপনার নিষেধ করা জিনিসের মাঝে এমন আড়াল দিন যা আমি পার হব না, আর আপনার দেওয়া এক নিয়ামতকে আরেক নিয়ামত নষ্ট করতে দেবেন না। শিশুদের এ চারটি শব্দ শেখানো যায় একটি প্রশ্ন দিয়ে: লোনা সমুদ্রের পাশে মিঠা পানিকে মিঠা রাখেন কে?"
          }
        ]
      }
    ]
  },
  "55:22": {
    "sections": [
      {
        "h": {
          "en": "Out of the Water, a Gift",
          "bn": "পানির ভেতর থেকে উপহার"
        },
        "p": [
          {
            "en": "Yakhruju minhuma al-lu'lu'u wa-l-marjan: from the two of them come forth pearl and coral. Four Arabic words, placed after the verses on the two waters that meet with a barrier between them (55:19 and 55:20) and the refrain of 55:21, and followed at once by the same refrain in 55:23. The question of which two seas are meant, and what the barrier is, belongs to those earlier verses and is not retold here. This verse names what the waters give.",
            "bn": "ইয়াখরুজু মিনহুমাল লু'লু'উ ওয়াল মারজান: ওই দুটি থেকে বের হয় মুক্তা ও প্রবাল। আরবিতে মাত্র চারটি শব্দ। এর আগে আছে দুই পানির কথা, যারা মিলিত হয় অথচ মাঝে থাকে আড়াল (৫৫:১৯ ও ৫৫:২০), তারপর ৫৫:২১-এর প্রশ্ন। আর ঠিক পরে ৫৫:২৩-এ একই প্রশ্ন আবার ফিরে আসে। কোন দুই সাগরের কথা, আড়ালটাই বা কী, সে আলোচনা আগের আয়াতগুলোর, এখানে তা আর ফেরানো হচ্ছে না। এই আয়াত শুধু বলে, ওই পানি মানুষকে কী দেয়।"
          },
          {
            "en": "Al-Qurtubi opens with a comparison inside the surah itself: He brings out for you from the water pearl and coral, just as He brings out from the soil the grain, the husk and the fragrant plants, the gifts of 55:12. Land gives food; water gives food and adornment as well. The Muyassar keeps to one plain line: by the power of Allah, pearl and coral come out of the two seas. At-Tabari glosses the subject as the two seas that Allah let loose and set a barrier between.",
            "bn": "কুরতুবী শুরু করেন এই সূরার ভেতরেরই একটা তুলনা দিয়ে। মাটি থেকে তিনি যেমন বের করেন শস্য, ভুসি আর সুগন্ধি গাছ, যা ৫৫:১২-এর নিয়ামত, তেমনি পানি থেকে তোমাদের জন্য বের করেন মুক্তা ও প্রবাল। মাটি দেয় খাবার, পানি দেয় খাবারের সঙ্গে অলংকারও। মুয়াসসার একটি সোজা বাক্যেই থামে: আল্লাহর কুদরতে দুই সাগর থেকে মুক্তা ও প্রবাল বের হয়। তাবারী ব্যাখ্যা করেন, এখানে ওই দুই সাগরের কথা, যাদের আল্লাহ ছেড়ে দিয়েছেন আর মাঝে রেখেছেন আড়াল।"
          }
        ]
      },
      {
        "h": {
          "en": "Yukhraju and Yakhruju",
          "bn": "ইউখরাজু আর ইয়াখরুজু"
        },
        "p": [
          {
            "en": "The first word was read in two ways. At-Tabari reports that most readers of Madinah and Basrah read yukhraju, in the passive: pearl and coral are brought out. Most readers of Kufa and some of Makkah read yakhruju, in the active: pearl and coral come out. Al-Qurtubi names Nafi' and Abu 'Amr for the passive and says the rest read the active, with the pearl as the subject of the verb. Al-Baghawi gives the same division between Madinah and Basrah and the others.",
            "bn": "প্রথম শব্দটি দুইভাবে পড়া হয়েছে। তাবারী জানান, মদীনা ও বসরার বেশিরভাগ কারী পড়েছেন ইউখরাজু, কর্মবাচ্যে: মুক্তা ও প্রবাল বের করে আনা হয়। কুফার বেশিরভাগ কারী আর মক্কার কয়েকজন পড়েছেন ইয়াখরুজু, কর্তৃবাচ্যে: মুক্তা ও প্রবাল বেরিয়ে আসে। কুরতুবী কর্মবাচ্যের পাঠে নাফি' ও আবু আমরের নাম নেন। বাকিরা কর্তৃবাচ্যে পড়েছেন, তখন মুক্তা নিজেই ক্রিয়ার কর্তা। বাগাভীও একই ভাগ দেখান: মদীনা ও বসরা এক দিকে, অন্যরা আরেক দিকে।"
          },
          {
            "en": "At-Tabari does not choose between them. Both are well-known readings, he says, and whichever one a reciter reads, he is right, because their meanings are close. Read one way, the verse dwells on the gift rising out of the water; read the other, it hints at the hands that bring it out. Both end in the same place. What rises out of the sea, whoever lifts it, rises because Allah placed it there and made it reachable.",
            "bn": "তাবারী দুটির মধ্যে একটিকে বেছে নেন না। তাঁর কথায়, দুটিই সুপরিচিত পাঠ, কারী যেটাই পড়ুন ঠিকই পড়েছেন, কারণ দুটির অর্থ কাছাকাছি। এক পাঠে চোখ পড়ে পানি থেকে উঠে আসা উপহারের ওপর। অন্য পাঠে আভাস মেলে সেই হাতের, যা তা তুলে আনে। শেষে দুটি পৌঁছায় একই জায়গায়। সাগর থেকে যা ওঠে, যার হাতেই উঠুক, তা ওঠে কারণ আল্লাহ তা সেখানে রেখেছেন আর মানুষের নাগালে এনে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "From Both, Though From One",
          "bn": "দুটি থেকে, অথচ একটি থেকে"
        },
        "p": [
          {
            "en": "The verse says minhuma, from the two of them. Several commentators take it as known that pearls are taken from the salt sea and not from the fresh, and ask how both can be named. Al-Baghawi states the problem in those words: it comes out only from the salt water and not the fresh. Ibn Kathir reads minhuma as from the two taken together: if the thing is found in one of them, that is enough for the phrase to be true.",
            "bn": "আয়াত বলছে মিনহুমা, ওই দুটি থেকে। কয়েকজন তাফসীরকার ধরে নেন, মুক্তা তোলা হয় লোনা সাগর থেকে, মিঠা পানি থেকে নয়। তাহলে দুটির নাম একসঙ্গে কেন? বাগাভী সমস্যাটা সরাসরি বলেন: এগুলো বের হয় শুধু লোনা পানি থেকে, মিঠা থেকে নয়। ইবন কাসীর মিনহুমা পড়েন দুটিকে একসঙ্গে ধরে: দুটির যেকোনো একটিতে পাওয়া গেলেই কথাটা সত্য হয়ে যায়।"
          },
          {
            "en": "The proof both Ibn Kathir and al-Baghawi bring is 6:130, where Allah addresses the company of jinn and mankind and asks whether messengers did not come to them from among them. The messengers, both say, were from mankind only, not from the jinn; Ibn Kathir adds that this way of speaking is sound. Al-Qurtubi gives the same reasoning from al-Kalbi and others: the Arabs gather two kinds in one phrase and then report something that belongs to one of them.",
            "bn": "ইবন কাসীর ও বাগাভী দুজনেই দলিল আনেন ৬:১৩০ থেকে। সেখানে আল্লাহ জিন ও মানুষের দলকে সম্বোধন করে জিজ্ঞেস করেন, তোমাদের মধ্য থেকে কি রাসূলরা তোমাদের কাছে আসেননি? দুজনেই বলেন, রাসূলরা ছিলেন শুধু মানুষের মধ্য থেকে, জিনদের মধ্য থেকে নয়। ইবন কাসীর যোগ করেন, এভাবে বলা শুদ্ধ। কুরতুবী একই যুক্তি আনেন কালবী ও অন্যদের সূত্রে: আরবরা দুই জাতকে এক কথায় জড়ো করে, তারপর এমন খবর দেয় যা তাদের একটির বেলায় খাটে।"
          },
          {
            "en": "Al-Qurtubi adds two grammarians. Az-Zajjaj says that once Allah has mentioned the two, whatever comes out of one has come out of them both, and compares 71:15 and 71:16: seven heavens in layers, with the moon made a light in them, though the moon is in the lowest heaven alone. Abu 'Ali al-Farisi reads an elided word, from one of the two, as in 43:31, a man from the two towns, meaning from one of the two towns.",
            "bn": "কুরতুবী আরও দুজন ব্যাকরণবিদের কথা আনেন। যাজ্জাজ বলেন, আল্লাহ যখন দুটিরই উল্লেখ করেছেন, তখন একটি থেকে যা বের হলো তা দুটি থেকেই বের হলো। তিনি তুলনা দেন ৭১:১৫ ও ৭১:১৬-এর সঙ্গে: স্তরে স্তরে সাতটি আসমান, আর তাদের মধ্যে চাঁদকে করা হয়েছে আলো, অথচ চাঁদ আছে কেবল নিকটতম আসমানে। আবু আলী আল-ফারিসী এখানে একটা উহ্য শব্দ ধরেন, দুটির একটি থেকে, যেমন ৪৩:৩১-এ দুই জনপদের কোনো এক বড় লোক, মানে দুই জনপদের একটি থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Shells Open to the Rain",
          "bn": "বৃষ্টির জন্য খোলা ঝিনুক"
        },
        "p": [
          {
            "en": "At-Tabari does not take that road. He reports that some of the people of Arabic claimed pearl and coral come out of one of the two seas, and that the phrase joins them loosely, as one says, I ate bread and milk, or as in the verse of poetry, I saw your husband in battle girded with a sword and a spear, though no one girds a spear. That is not so, says at-Tabari. The pearl comes out of the shells of the sea from the drops of the sky, and that is why the verse says from both.",
            "bn": "তাবারী সে পথে যান না। তিনি জানান, আরবি ভাষার কিছু বিশেষজ্ঞ দাবি করেছেন, মুক্তা ও প্রবাল বের হয় দুই সাগরের একটি থেকে। শব্দটা দুটিকে আলগাভাবে জুড়েছে, যেমন কেউ বলে, আমি রুটি আর দুধ খেলাম, কিংবা যেমন কবিতার চরণে আছে, তোমার স্বামীকে দেখলাম যুদ্ধে, তলোয়ার আর বর্শা কাঁধে ঝুলিয়ে, অথচ বর্শা কেউ কাঁধে ঝোলায় না। তাবারীর জবাব: ব্যাপারটা তেমন নয়। মুক্তা বের হয় সাগরের ঝিনুক থেকে, আকাশের ফোঁটা থেকে, আর সে কারণেই আয়াত বলেছে দুটি থেকে।"
          },
          {
            "en": "His support is a saying of Ibn 'Abbas (RA), which he gives through several chains from Sa'id ibn Jubayr: when the sky rains, the shells open their mouths, and what falls into them becomes pearl. Ibn Kathir gives the same report through Ibn Abi Hatim and says of it, its chain is sahih. He adds a fuller wording from Ibn 'Abbas, that no drop falls from the sky into the sea and lands in a shell without becoming a pearl. On 55:19 at-Tabari used this same report to name the two seas; that article gives his reasoning.",
            "bn": "তাঁর ভিত্তি ইবন আব্বাস (রাঃ)-এর একটি উক্তি, যা তিনি সাঈদ ইবন জুবাইরের মাধ্যমে কয়েকটি সনদে আনেন: আকাশে বৃষ্টি হলে ঝিনুকগুলো মুখ খোলে, আর তাতে যা পড়ে তা মুক্তা হয়ে যায়। ইবন কাসীর একই বর্ণনা আনেন ইবন আবী হাতিমের সূত্রে, আর বলেন, এর সনদ সহীহ। তিনি ইবন আব্বাস থেকে আরেকটু বিস্তারিত ভাষ্যও আনেন: আকাশ থেকে সাগরে পড়া কোনো ফোঁটা ঝিনুকে পড়লে তা মুক্তা না হয়ে থাকে না। ৫৫:১৯-এ তাবারী এই বর্ণনা দিয়েই দুই সাগর চিনিয়েছিলেন, তাঁর যুক্তি সেই প্রবন্ধে আছে।"
          },
          {
            "en": "Others carry the same view. Al-Baghawi reports that some said it comes out of the water of the sky and the water of the sea, and gives Ibn Jurayj's wording: wherever a drop falls, it becomes a pearl. 'Ikrima, in at-Tabari and Ibn Kathir, adds ambergris: in Ibn Kathir's wording, a drop that does not fall into a shell grows into ambergris. These are sayings of a Companion and of those who came after him, not words of the Prophet ﷺ. This article reports them as given and makes no claim of its own about how pearls form.",
            "bn": "আরও কয়েকজন এই মত বহন করেন। বাগাভী জানান, কেউ কেউ বলেছেন, এগুলো বের হয় আকাশের পানি আর সাগরের পানি থেকে, এবং তিনি ইবন জুরাইজের ভাষ্য আনেন: যেখানেই ফোঁটা পড়ে, তা মুক্তা হয়ে যায়। তাবারী ও ইবন কাসীরের বর্ণনায় ইকরিমা আম্বরের কথা যোগ করেন। ইবন কাসীরের ভাষ্যে, যে ফোঁটা ঝিনুকে পড়ে না, তা থেকে আম্বর জন্মায়। এগুলো একজন সাহাবী ও তাঁর পরবর্তীদের উক্তি, নবী ﷺ-এর বাণী নয়। এই প্রবন্ধ এগুলো যেমন এসেছে তেমনই জানায়, মুক্তা কীভাবে তৈরি হয় সে বিষয়ে নিজের কোনো দাবি তোলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Fresh Meets Salt",
          "bn": "মিঠা পানি যখন লোনায় মেশে"
        },
        "p": [
          {
            "en": "Al-Qurtubi records further answers, each introduced with it is said. On one, the fresh water and the salt sometimes meet, and the fresh is like pollen to the salt, so the pearl is ascribed to both, as a child is ascribed to father and mother though the mother bears it; hence it is said, he adds, that pearls come only from a place where fresh and salt meet. On another, there are two seas, one yielding the pearl and the other the coral.",
            "bn": "কুরতুবী আরও কয়েকটি জবাব আনেন, প্রতিটির শুরুতে 'বলা হয়'। একটি মতে মিঠা আর লোনা পানি কখনো কখনো মেশে, আর মিঠা পানি লোনার জন্য পরাগের মতো। তাই মুক্তাকে দুটির দিকেই সম্পর্কিত করা হয়, যেমন সন্তানকে বাবা-মা দুজনের দিকে সম্পর্কিত করা হয়, যদিও জন্ম দেন মা। তিনি যোগ করেন, এ কারণেই বলা হয়, যেখানে মিঠা আর লোনা পানি মেশে, মুক্তা কেবল সেখান থেকেই বের হয়। আরেক মতে সাগর দুটি, একটি দেয় মুক্তা, অন্যটি প্রবাল।"
          },
          {
            "en": "Al-Qurtubi also quotes al-Akhfash Sa'id: some people claimed that pearls come out of fresh water. Ma'arif al-Qur'an, writing much later, notes that pearl and coral are generally known to be fished from salt water, and offers a way to reconcile this with the verse: both, it says, originate in sweet water, are carried into the salt seas and are brought out from there. These are the commentators' answers, given side by side. This article does not choose among them and adds no claim about where pearls or coral form.",
            "bn": "কুরতুবী আখফাশ সাঈদের কথাও আনেন: কিছু লোক দাবি করেছে, মুক্তা মিঠা পানি থেকেও বের হয়। অনেক পরের রচনা মাআরিফুল কুরআন লেখে, সাধারণভাবে জানা কথা হলো মুক্তা ও প্রবাল তোলা হয় লোনা পানি থেকে। আয়াতের সঙ্গে এর মিল ঘটাতে বইটি একটা পথ দেখায়: দুটিরই উৎপত্তি মিঠা পানিতে, তারপর স্রোতে বয়ে লোনা সাগরে পৌঁছায়, আর সেখান থেকে তোলা হয়। এগুলো তাফসীরকারদের জবাব, পাশাপাশি রাখা হলো। এই প্রবন্ধ এদের কোনোটি বেছে নেয় না, আর মুক্তা বা প্রবাল কোথায় জন্মায় সে বিষয়ে নিজের কোনো দাবি যোগ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Marjan, Small Pearls or Large",
          "bn": "মারজান: ছোট মুক্তা না বড়"
        },
        "p": [
          {
            "en": "Lu'lu', Ibn Kathir says, is well known. Marjan is where the commentators part. On one view it means the small pearls, beside lu'lu' for the large. Ibn Kathir gives this from Mujahid, Qatada, Abu Razin and ad-Dahhak, and says it is also reported from 'Ali (RA). At-Tabari gives it from Qatada by two chains, from ad-Dahhak, from Ibn Zayd, and from Ibn 'Abbas (RA) through two different routes. Al-Baghawi gives the same pairing from Ibn Jurayj: lu'lu' the large, marjan the small.",
            "bn": "ইবন কাসীর বলেন, লু'লু' সবার চেনা। মতভেদ মারজান নিয়ে। একটি মতে মারজান মানে ছোট মুক্তা, আর লু'লু' বড়গুলো। ইবন কাসীর এ মত আনেন মুজাহিদ, কাতাদা, আবু রাযীন ও যাহহাক থেকে, আর বলেন আলী (রাঃ) থেকেও তা বর্ণিত। তাবারী তা আনেন কাতাদা থেকে দুই সনদে, যাহহাক থেকে, ইবন যায়দ থেকে, আর ইবন আব্বাস (রাঃ) থেকে দুই ভিন্ন পথে। বাগাভীও ইবন জুরাইজ থেকে একই জোড় আনেন: লু'লু' বড়, মারজান ছোট।"
          },
          {
            "en": "The other view reverses the pair: marjan is the large pearls. At-Tabari gives it from Murra, from Mujahid through Ibn Abi Najih, and from 'Ali and Ibn 'Abbas through 'Ikrima; in another report Murra calls marjan the fine pearls. Ibn Kathir says Ibn Jarir related this from some of the Salaf, and that it is reported from 'Ali, Mujahid and Murra al-Hamdani. Al-Qurtubi gives both views from 'Ali and Ibn 'Abbas, and al-Baghawi says Muqatil and Mujahid held the opposite of Ibn Jurayj.",
            "bn": "অন্য মতে জোড়টা উল্টো: মারজান মানে বড় মুক্তা। তাবারী তা আনেন মুররা থেকে, ইবন আবী নাজীহের সূত্রে মুজাহিদ থেকে, আর ইকরিমার সূত্রে আলী ও ইবন আব্বাস থেকে। আরেক বর্ণনায় মুররা বলেন, মারজান হলো উৎকৃষ্ট মুক্তা। ইবন কাসীর বলেন, ইবন জারীর এ মত কিছু সালাফ থেকে বর্ণনা করেছেন, আর আলী, মুজাহিদ ও মুররা আল-হামদানী থেকেও তা বর্ণিত। কুরতুবী আলী ও ইবন আব্বাস থেকে দুটি মতই আনেন, আর বাগাভী বলেন, মুকাতিল ও মুজাহিদের মত ইবন জুরাইজের উল্টো।"
          },
          {
            "en": "So 'Ali, Ibn 'Abbas and Mujahid appear on both sides, depending on the chain. At-Tabari states his own preference with care. Lu'lu' is what people know, the grain that comes out of the sea's shells. As for marjan, he has seen that those who know the speech of the Arabs do not dispute that it is the plural of marjana and means the small pearls. Then he adds that he has set out the early scholars' difference, and that Allah knows best which is right.",
            "bn": "তাহলে সনদভেদে আলী, ইবন আব্বাস ও মুজাহিদ দুই দিকেই আছেন। তাবারী নিজের পছন্দ বলেন সাবধানে। লু'লু' তা-ই, যা মানুষ চেনে, সাগরের ঝিনুক থেকে বের হওয়া দানা। আর মারজান সম্পর্কে তিনি দেখেছেন, আরবদের ভাষা যাঁরা জানেন, তাঁরা এ নিয়ে আপত্তি করেন না যে শব্দটি মারজানার বহুবচন, আর এর মানে ছোট মুক্তা। তারপর তিনি যোগ করেন, পূর্বসূরি আলেমদের মতভেদ তিনি তুলে ধরেছেন, আর কোনটি সঠিক আল্লাহই ভালো জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Red Beads and Branches",
          "bn": "লাল পুঁতি আর শাখা"
        },
        "p": [
          {
            "en": "A third view takes marjan out of the pearl family altogether. Ibn Kathir gives it from 'Abdullah ibn Mas'ud (RA), through as-Suddi, Abu Malik and Masruq: marjan is the red beads. As-Suddi adds that it is what the Persians call bussadh. At-Tabari reports from Ibn Mas'ud, through 'Amr ibn Maymun, simply: marjan is a stone. Al-Qurtubi gives the red beads from Ibn Mas'ud and Abu Malik, and al-Baghawi records the red beads as one of the sayings.",
            "bn": "তৃতীয় একটি মত মারজানকে মুক্তার পরিবার থেকেই আলাদা করে। ইবন কাসীর তা আনেন আবদুল্লাহ ইবন মাসঊদ (রাঃ) থেকে, সুদ্দী, আবু মালিক ও মাসরূকের সূত্রে: মারজান হলো লাল পুঁতি। সুদ্দী যোগ করেন, ফারসিতে একে বলে বুস্সাদ। তাবারী ইবন মাসঊদ থেকে আমর ইবন মাইমূনের সূত্রে আনেন ছোট্ট একটা কথা: মারজান এক ধরনের পাথর। কুরতুবী লাল পুঁতির মতটি আনেন ইবন মাসঊদ ও আবু মালিক থেকে, আর বাগাভীও লাল পুঁতিকে একটি মত হিসেবে উল্লেখ করেন।"
          },
          {
            "en": "At-Tabari also relays, from an unnamed shaykh of Syria met in Makkah, that Ka'b al-Ahbar was asked about marjan and said it is bussadh. At-Tabari then describes bussadh in his own words: it has branches, and it is more beautiful than pearl. Ma'arif al-Qur'an likewise calls marjan a precious substance, hard, with branches like trees. None of the commentaries fetched for this verse brings a hadith of the Prophet ﷺ on it; every report here, on pearls, rain and coral, is the saying of a Companion or of those after him.",
            "bn": "তাবারী শামের এক অনামা শায়খের সূত্রেও একটি কথা আনেন, যাঁর সঙ্গে মক্কায় দেখা হয়েছিল: কা'ব আল-আহবারকে মারজান সম্পর্কে জিজ্ঞেস করা হলে তিনি বলেন, তা বুস্সাদ। তারপর তাবারী নিজের কথায় বুস্সাদের বর্ণনা দেন: এর শাখা আছে, আর তা মুক্তার চেয়েও সুন্দর। মাআরিফুল কুরআনও মারজানকে বলে এক মূল্যবান শক্ত বস্তু, যার গাছের মতো শাখা আছে। এই আয়াতের জন্য সংগ্রহ করা কোনো তাফসীরে নবী ﷺ-এর কোনো হাদীস আসেনি। মুক্তা, বৃষ্টি বা প্রবাল নিয়ে এখানে যত বর্ণনা, সবই সাহাবী বা তাঁদের পরবর্তীদের উক্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "Adornment Counted Among Favours",
          "bn": "নিয়ামতের হিসাবে অলংকার"
        },
        "p": [
          {
            "en": "Why does this verse earn the refrain? Ibn Kathir answers in one line: because taking this adornment is a favour to the people of the earth, Allah reminded them of it, and then said, so which of the favours of your Lord would you deny? Qatada, in at-Tabari, says that Allah has a treasury in the two seas to which He guided the children of Adam at large, and they brought out from it goods, benefit and adornment. Necessity is not the only thing counted.",
            "bn": "এই আয়াতের পরে প্রশ্নটা কেন? ইবন কাসীর একটি বাক্যে জবাব দেন: এই অলংকার গ্রহণ করতে পারা পৃথিবীর মানুষের ওপর এক নিয়ামত, তাই আল্লাহ তা মনে করিয়ে দিয়ে বলেন, অতএব তোমাদের রবের কোন নিয়ামতকে তোমরা অস্বীকার করবে? তাবারীর বর্ণনায় কাতাদা বলেন, দুই সাগরে আল্লাহর এক ভাণ্ডার আছে। তিনি আদমসন্তানদের সাধারণভাবে সেদিকে পথ দেখিয়েছেন, আর তারা তা থেকে বের করে এনেছে পণ্য, উপকার আর সাজের জিনিস। শুধু প্রয়োজনের জিনিসই হিসাবে ধরা হয়নি।"
          },
          {
            "en": "Ibn Kathir also brings 35:12, where Allah says that from each of the two waters you eat tender meat and bring out ornaments to wear. The meat, he says, comes from both the salt and the fresh, and the ornament from the salt alone. He states that and moves on; this article cites 35:12 only as he reads it. The next verse, 55:24, turns from what the sea gives to the ships that cross it, which belong to Him as well.",
            "bn": "ইবন কাসীর ৩৫:১২-ও আনেন। সেখানে আল্লাহ বলেন, দুই পানির প্রতিটি থেকে তোমরা তাজা গোশত খাও আর পরার অলংকার বের করে আনো। তাঁর ব্যাখ্যায় গোশত আসে লোনা ও মিঠা দুটি থেকেই, আর অলংকার শুধু লোনা থেকে। এটুকু বলেই তিনি এগিয়ে যান। এই প্রবন্ধ ৩৫:১২-কে কেবল তাঁর পড়া অনুযায়ীই উল্লেখ করছে। পরের আয়াত ৫৫:২৪ সাগরের দান থেকে চোখ ফেরায় সাগর পাড়ি দেওয়া জাহাজের দিকে, যেগুলোও তাঁরই।"
          },
          {
            "en": "There is a lesson for a reader in where the verse sits. In a surah that asks again and again which favours we deny, pearl and coral stand beside grain and fruit. Beauty is counted as a gift, not as an extra, so it is owed thanks like bread is. And it is given from the depths, closed in shells, brought up by labour. What a believer wears or gives that is lovely came from somewhere and from Someone, and is held best with gratitude and without pride.",
            "bn": "আয়াতটি কোথায় বসানো, তাতেও পাঠকের জন্য শিক্ষা আছে। যে সূরা বারবার জিজ্ঞেস করে আমরা কোন নিয়ামত অস্বীকার করি, সেখানে মুক্তা আর প্রবাল জায়গা পেয়েছে শস্য আর ফলের পাশে। সৌন্দর্যকে ধরা হয়েছে উপহার হিসেবে, বাড়তি কিছু হিসেবে নয়। তাই রুটির মতো এর জন্যও শুকরিয়া পাওনা। আর এ উপহার আসে গভীর থেকে, ঝিনুকের খোলে বন্ধ হয়ে, পরিশ্রমে তুলে আনা হয়। মুমিন যে সুন্দর জিনিস পরেন বা কাউকে দেন, তা কোথাও থেকে এসেছে, কারও দান হয়ে এসেছে। শুকরিয়ার সঙ্গে আর অহংকার ছাড়া তা ধরে রাখাই সবচেয়ে ভালো।"
          }
        ]
      }
    ]
  },
  "55:24": {
    "sections": [
      {
        "h": {
          "en": "Six Words Set on the Water",
          "bn": "পানির বুকে ছয়টি শব্দ"
        },
        "p": [
          {
            "en": "Wa-lahu al-jawari al-munsha'atu fi l-bahri ka-l-a'lam: and His are the running ships, raised up in the sea like mountains. The verse is six Arabic words long, and the written text keeps al-jawar without its final ya'. Until now the surah's gifts have mostly been things no one builds: the sun and moon, the sky, grain and fruit, two seas and what comes out of them. Here it sets on the water something people build and steer, and it opens with a possessive: lahu, His.",
            "bn": "ওয়া লাহুল জাওয়ারিল মুনশাআতু ফিল বাহরি কাল আ'লাম: আর তাঁরই চলমান জাহাজগুলো, যেগুলো সমুদ্রে উঁচু হয়ে থাকে পাহাড়ের মতো। আরবিতে আয়াতটি ছয়টি শব্দের। লিখিত পাঠে আল-জাওয়ার শব্দের শেষের ইয়া নেই। এ পর্যন্ত সূরার নিয়ামতগুলোর বেশিরভাগই এমন, যা কেউ বানায় না: সূর্য ও চাঁদ, আকাশ, শস্য ও ফল, দুই সমুদ্র আর তা থেকে যা বের হয়। এবার সূরাটি পানির উপর এমন জিনিস রাখে, যা মানুষ বানায় আর চালায়। আর শুরুতেই একটি মালিকানার শব্দ: লাহু, তাঁরই।"
          },
          {
            "en": "The verses around it have their own studies. The two seas that meet and the barrier between them are treated at 55:19 and 55:20, and the second of those already quotes as-Sa'di counting a road for ships among the gifts of the salt water. The pearl and coral of 55:22, and the refrain that answers this verse at 55:25, are only pointed to here. Right after that refrain, 55:26 turns to everyone upon the earth perishing, and its study notes that it follows these very ships. This study stays with the ships.",
            "bn": "আশপাশের আয়াতগুলোর আলাদা আলোচনা আছে। যে দুই সমুদ্র মিলিত হয় আর তাদের মাঝের আড়াল, সে কথা এসেছে ৫৫:১৯ ও ৫৫:২০ আয়াতের আলোচনায়। দ্বিতীয়টিতে সা'দীর কথাও আছে, যিনি লোনা পানির নিয়ামতের মধ্যে জাহাজের চলার পথকে গুনেছেন। ৫৫:২২ আয়াতের মুক্তা ও প্রবাল, আর এ আয়াতের পরে ৫৫:২৫ আয়াতে যে প্রশ্ন ফিরে আসে, এখানে শুধু সেগুলোর দিকে ইঙ্গিত করা হলো। সেই প্রশ্নের ঠিক পরে ৫৫:২৬ আয়াত বলে, পৃথিবীর উপর যা আছে সবই ধ্বংসশীল। তার আলোচনাও লক্ষ করেছে, আয়াতটি আসে এই জাহাজগুলোর পরেই। এ আলোচনা থাকবে শুধু জাহাজ নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Named for How They Run",
          "bn": "চলার গুণে যাদের নাম"
        },
        "p": [
          {
            "en": "Al-jawar is a plural, and the commentators agree on what it names. At-Tabari explains it as the ships that run in the seas. Al-Qurtubi says simply that it means the ships, and al-Baghawi that it means the great ships. Ma'arif al-Qur'an gives the singular, jariya, and says that ship is one of its meanings and the one used here. The word does not describe the vessel by its timber or its shape. It names it by what it does on the water: it runs.",
            "bn": "আল-জাওয়ার বহুবচন। শব্দটি কী বোঝায়, তাতে তাফসীরকারেরা একমত। তাবারী ব্যাখ্যা করেন: সমুদ্রে চলমান জাহাজ। কুরতুবী সোজা বলেন, এর অর্থ জাহাজ। বাগাভী বলেন, বড় বড় জাহাজ। মাআরিফুল কুরআন একবচনটি জানায়, জারিয়া, আর বলে যে এর কয়েকটি অর্থের একটি হলো জাহাজ, এখানে সেই অর্থই নেওয়া হয়েছে। শব্দটি জাহাজকে তার কাঠ বা গড়ন দিয়ে চেনায় না। চেনায় পানির উপর তার কাজ দিয়ে: সে চলে।"
          },
          {
            "en": "Al-Qurtubi records a small difference in recitation. Ya'qub reads al-jawari with the ya' sounded when pausing on the word, while the other readers drop it, as the written text does. The later commentators fill in the picture of that running. As-Sa'di describes the ships as cutting through the sea and splitting it by Allah's leave. Al-Muyassar speaks of huge ships that run in the sea carrying what benefits people. Both keep the movement in view, and both tie it to Allah. The ship moves, but the leave to move is His.",
            "bn": "কুরতুবী পাঠের একটি ছোট পার্থক্য উল্লেখ করেন। শব্দটির উপর থামলে ইয়াকূব ইয়া উচ্চারণ করে পড়েন আল-জাওয়ারী, আর অন্য কারীরা লিখিত পাঠের মতোই ইয়া বাদ দেন। পরের তাফসীরকারেরা এই চলার ছবিটা আরও ভরাট করেন। সা'দী বলেন, জাহাজগুলো আল্লাহর অনুমতিতে সমুদ্র চিরে চিরে এগোয়। মুয়াসসার বলে, বিশাল জাহাজ, যা মানুষের উপকারের জিনিস নিয়ে সমুদ্রে চলে। দুজনেই চলাটাকে চোখের সামনে রাখেন, আর দুজনেই তা জুড়ে দেন আল্লাহর সঙ্গে। জাহাজ চলে ঠিকই, তবে চলার অনুমতি তাঁর।"
          }
        ]
      },
      {
        "h": {
          "en": "Sail Up, Planks Raised",
          "bn": "পাল তোলা, তক্তার উপর তক্তা"
        },
        "p": [
          {
            "en": "At-Tabari reports that the readers differed over al-munsha'at. The general body of readers in Basra and Madina, with some Kufans, read it with a fatha on the shin, meaning the ships whose sails are raised, which are made to come and go. He then gives Mujahid's line with its chains: a ship whose sail has been raised is munsha'a, and when its sail is not raised it is not. Ibn Kathir and al-Qurtubi relay the same words from Mujahid.",
            "bn": "তাবারী জানান, আল-মুনশাআত শব্দের পাঠে কারীরা ভিন্ন ছিলেন। বসরা ও মদিনার অধিকাংশ কারী এবং কূফার কয়েকজন শীন অক্ষরে যবর দিয়ে পড়েছেন। তখন অর্থ দাঁড়ায়: যে জাহাজগুলোর পাল তোলা, যেগুলোকে আনা-নেওয়া করানো হয়। এরপর তিনি সনদসহ মুজাহিদের কথা আনেন: যে জাহাজের পাল তোলা হয়েছে, সেটা মুনশাআ, আর যার পাল তোলা হয়নি, সেটা মুনশাআ নয়। ইবন কাসীর ও কুরতুবীও মুজাহিদের এই একই কথা উদ্ধৃত করেন।"
          },
          {
            "en": "Al-Baghawi reads the same fatha another way. For him the munsha'at are the raised ones, those whose timbers have been raised one upon another: the ship as a built-up thing, plank laid on plank. Only after this does he bring the sail, under the words it is said. Ma'arif al-Qur'an traces the word to nasha'a, to rise up or be lofty, and takes al-munsha'at to refer to the ships' lofty sails. So the one reading already holds two pictures of height, the sail and the hull.",
            "bn": "বাগাভী একই যবরের পাঠকে আরেকভাবে বোঝেন। তাঁর মতে মুনশাআত মানে উঁচু করে তোলা জাহাজ, যার কাঠ একটার উপর আরেকটা বসিয়ে উপরে তোলা হয়েছে। অর্থাৎ তক্তার উপর তক্তা জুড়ে গড়ে তোলা জাহাজ। পালের কথা তিনি আনেন এর পরে, 'বলা হয়' কথাটি দিয়ে। মাআরিফুল কুরআন শব্দটিকে নিয়ে যায় নাশাআ ক্রিয়ায়, যার অর্থ উপরে ওঠা বা উঁচু হওয়া, আর বলে আল-মুনশাআত দিয়ে জাহাজের উঁচু পালের কথা বোঝানো হয়েছে। তাহলে একই পাঠের ভেতরে উচ্চতার দুটি ছবি আছে: পাল, আর জাহাজের দেহ।"
          },
          {
            "en": "A third picture comes from Qatada. Ibn Kathir reports him saying that al-munsha'at means the created ones, and al-Qurtubi gives his words as created for running, taken from insha', bringing into being. Al-Baghawi has a related line under it is said: the created, the subjected. Al-Qurtubi adds al-Akhfash's gloss, the ones made to run. In at-Tabari's own chain from Qatada, and again from Ibn Zayd, the whole verse is glossed with a single word, the ships. Three readings of one fatha, then: a raised sail, a hull built up high, a vessel brought into being, and none of these commentators calls the others wrong.",
            "bn": "তৃতীয় ছবিটি আসে কাতাদা থেকে। ইবন কাসীর তাঁর কথা জানান: আল-মুনশাআত মানে সৃষ্ট জিনিস। কুরতুবী তাঁর কথাটি দেন এভাবে: চলার জন্য সৃষ্ট, শব্দটি ইনশা থেকে নেওয়া, যার অর্থ অস্তিত্বে আনা। বাগাভীও 'বলা হয়' দিয়ে কাছাকাছি একটি মত আনেন: সৃষ্ট ও বশীভূত। কুরতুবী আখফাশের ব্যাখ্যাও যোগ করেন: যেগুলোকে চালানো হয়। তবে তাবারী কাতাদা থেকে নিজের সনদে যা আনেন, এবং ইবন যায়দ থেকেও, তাতে পুরো আয়াতের ব্যাখ্যা একটিমাত্র শব্দ: জাহাজ। তাহলে একই যবরের পাঠে তিনটি ছবি: তোলা পাল, উঁচু করে গড়া দেহ, আর অস্তিত্বে আনা জলযান। এই তাফসীরকারদের কেউ অন্যদের ভুল বলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ships That Set Out",
          "bn": "যে জাহাজ নিজেই যাত্রা ধরে"
        },
        "p": [
          {
            "en": "The other reading puts a kasra under the shin: al-munshi'at. At-Tabari attributes it to the general body of Kufan readers and explains it as the ships whose course is plain to see, coming forward and turning back. Al-Qurtubi and al-Baghawi name the readers: Hamza, and Abu Bakr from 'Asim, al-Qurtubi adding the words: with a difference in what is reported from him. Al-Qurtubi glosses it as those that set their course going, the act being assigned to the ships by a widening of language. Al-Baghawi has those that began and set out on their voyage.",
            "bn": "অন্য পাঠে শীনের নিচে যের: আল-মুনশিআত। তাবারী এই পাঠ কূফার অধিকাংশ কারীর বলে উল্লেখ করেন, আর এর ব্যাখ্যা দেন: যে জাহাজগুলোর চলা স্পষ্ট দেখা যায়, যেগুলো এগিয়ে আসে আবার ফিরে যায়। কুরতুবী ও বাগাভী কারীদের নাম বলেন: হামযা, আর আসিম থেকে আবু বকর। কুরতুবী সঙ্গে যোগ করেন: তাঁর থেকে বর্ণনায় ভিন্নতা আছে। তাঁর ব্যাখ্যা: যারা নিজেদের চলা শুরু করে। ভাষার প্রশস্ততায় কাজটিকে জাহাজের উপরই আরোপ করা হয়েছে। বাগাভীর ব্যাখ্যা: যারা যাত্রা আরম্ভ করেছে, পথে নেমেছে।"
          },
          {
            "en": "Ibn Kathir, quoting others, gives the kasra reading as al-badi'at, those that begin. Al-Qurtubi also lists, under it is said, those that raise their sails, and says that whoever reads with a fatha means the ones whose sails are raised. One reading tells what is done to the ship, the other what the ship does. At-Tabari settles the matter for himself: the two are known readings, both sound in meaning and close to each other, and whichever a reciter follows, he is right.",
            "bn": "ইবন কাসীর অন্যদের বরাতে যেরের পাঠের অর্থ দেন আল-বাদিআত, অর্থাৎ যারা শুরু করে। কুরতুবী 'বলা হয়' দিয়ে আরেকটি অর্থও আনেন: যারা নিজেদের পাল তোলে। আর বলেন, যিনি যবর দিয়ে পড়েন, তাঁর কাছে অর্থ হলো যেগুলোর পাল তুলে দেওয়া হয়েছে। একটি পাঠ বলে জাহাজের সঙ্গে কী করা হয়, অন্যটি বলে জাহাজ নিজে কী করে। তাবারী নিজের দিক থেকে বিষয়টির নিষ্পত্তি করেন: দুটি পাঠই পরিচিত, অর্থে দুটোই সঠিক এবং একে অপরের কাছাকাছি। যে কারী যেটাই পড়ুন, তিনি সঠিক।"
          }
        ]
      },
      {
        "h": {
          "en": "One Peak, Then Another",
          "bn": "এক চূড়া পেরোলে আরেক চূড়া"
        },
        "p": [
          {
            "en": "Ka-l-a'lam: like the a'lam. At-Tabari says it means like mountains: He likened the ships to mountains, and the Arabs call every tall mountain an 'alam. His witness is a half-line of Jarir's verse: whenever one 'alam is crossed, another 'alam comes into view. Al-Qurtubi gives the same definition, the 'alam being the tall mountain, and quotes the same half-line. In Jarir's picture the peaks rise one after another along a road, and the surah sets that picture on the sea.",
            "bn": "কাল আ'লাম: আ'লামের মতো। তাবারী বলেন, এর অর্থ পাহাড়ের মতো। আল্লাহ জাহাজকে পাহাড়ের সঙ্গে তুলনা করেছেন, আর আরবরা প্রতিটি উঁচু পাহাড়কে আলাম বলে। এর সাক্ষী হিসেবে তিনি জারীরের কবিতার আধখানা চরণ আনেন: একটি আলাম পেরোলেই চোখে পড়ে আরেকটি আলাম। কুরতুবীও একই সংজ্ঞা দেন, আলাম মানে উঁচু পাহাড়, আর একই আধখানা চরণ উদ্ধৃত করেন। জারীরের ছবিতে পথের ধারে একের পর এক চূড়া মাথা তোলে। সূরাটি সেই ছবি তুলে এনে বসায় সমুদ্রের বুকে।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both put the comparison in one phrase: the ships at sea are like the mountains on land. Ibn Kathir says they are like mountains in their size. As-Sa'di says that from their size and their greatness they are like the a'lam, which are the great mountains. Al-Muyassar sees the height above the hull, the ships raising their masts and sails like mountains. The commentators differ only in where they place the likeness: in the bulk of the vessel or in the height of its rigging.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই তুলনাটা একটি বাক্যে বলেন: সমুদ্রে জাহাজ যেমন, ডাঙায় পাহাড় তেমন। ইবন কাসীর বলেন, আকারে বড় হওয়ায় জাহাজগুলো পাহাড়ের মতো। সা'দী বলেন, বিশালতা আর বিরাটত্বের কারণে এরা আ'লামের মতো, আর আ'লাম মানে বড় বড় পাহাড়। মুয়াসসার উচ্চতাটা দেখে জাহাজের দেহের উপরে: জাহাজগুলো পাহাড়ের মতো মাস্তুল আর পাল উঁচিয়ে রাখে। মিলটা কোথায়, শুধু এতেই তাঁদের পার্থক্য। কারও কাছে তা জাহাজের বিপুল দেহে, কারও কাছে মাস্তুল আর পালের উচ্চতায়।"
          },
          {
            "en": "Al-Qurtubi closes his note by saying that he has already set out its explanation in ash-Shura. There, at 42:32, the same likeness stands as a sign: and among His signs are the ships in the sea like mountains. That verse is only pointed to here. The verse after it, 42:33, which has its own study, warns that if He willed He could still the wind and leave them motionless on the water's back. A mountain does not move, while these mountains run.",
            "bn": "কুরতুবী তাঁর আলোচনা শেষ করেন এই বলে যে, এর ব্যাখ্যা তিনি সূরা আশ-শূরায় আগেই দিয়েছেন। সেখানে ৪২:৩২ আয়াতে একই তুলনা এসেছে নিদর্শন হিসেবে: তাঁর নিদর্শনের মধ্যে আছে সমুদ্রে চলমান জাহাজ, পাহাড়ের মতো। এখানে শুধু সে আয়াতের দিকে ইঙ্গিত করা হলো। তার পরের আয়াত ৪২:৩৩, যার আলাদা আলোচনা আছে, সতর্ক করে: তিনি চাইলে বাতাস থামিয়ে দিতে পারেন, তখন জাহাজগুলো পানির পিঠে নিশ্চল পড়ে থাকবে। পাহাড় এক জায়গায় দাঁড়িয়ে থাকে, অথচ এই পাহাড়গুলো চলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Built by Us, Owned by Him",
          "bn": "গড়ে মানুষ, মালিক তিনি"
        },
        "p": [
          {
            "en": "The verse begins with wa-lahu, and to Him, placed before the ships themselves. At-Tabari fills in the pronoun: to the Lord of the two easts and the two wests belong the running ships. That title reaches back to 55:17, which is only pointed to here. Al-Muyassar explains the ownership as the dominion of subjection: to Him, exalted, belongs the subjecting of the huge ships that run in the sea. Either way, the ship belongs to Him who made it serviceable.",
            "bn": "আয়াতটি শুরু হয় ওয়া লাহু দিয়ে, আর তাঁরই, জাহাজের নাম আসার আগেই। তাবারী সর্বনামটির পরিচয় খুলে বলেন: দুই উদয়াচল ও দুই অস্তাচলের রবেরই এই চলমান জাহাজগুলো। এই পরিচয় ফিরে যায় ৫৫:১৭ আয়াতে, এখানে শুধু তার দিকে ইঙ্গিত করা হলো। মুয়াসসার মালিকানাটা বোঝায় বশীভূত করার মালিকানা হিসেবে: সমুদ্রে চলা বিশাল জাহাজগুলোকে বশে রাখার অধিকার মহান আল্লাহর। যেভাবেই বোঝা হোক, জাহাজ তাঁরই, যিনি তাকে কাজের উপযোগী করে দিয়েছেন।"
          },
          {
            "en": "As-Sa'di holds both hands in view. Allah, he says, subjected the running ships for His servants, ships that human beings build. His verb for their building, yunshi'uha, comes from the same root as the verse's munsha'at. Then he adds that the Keeper of the heavens and the earth has kept them safe, and calls this one of Allah's great favours. The builders are not erased from his account; they are placed. People make the ship, and Allah subjects the sea to it and guards it.",
            "bn": "সা'দী দুই হাতকেই চোখের সামনে রাখেন। তিনি বলেন, আল্লাহ তাঁর বান্দাদের জন্য চলমান জাহাজগুলোকে বশীভূত করে দিয়েছেন, যে জাহাজ মানুষ নিজেই তৈরি করে। তৈরি করার জন্য তিনি যে ক্রিয়াটি ব্যবহার করেন, ইউনশিউহা, তা আয়াতের মুনশাআত শব্দের একই ধাতু থেকে। এরপর তিনি যোগ করেন, আসমান ও জমিনের রক্ষক এগুলোকে রক্ষা করেছেন, আর একে বলেন আল্লাহর বড় নিয়ামতগুলোর একটি। তাঁর বর্ণনা থেকে নির্মাতারা মুছে যায় না, বরং নিজ জায়গা পায়। জাহাজ বানায় মানুষ, আর আল্লাহ তার জন্য সমুদ্রকে বশ করে দেন, তাকে রক্ষা করেন।"
          },
          {
            "en": "Ma'arif al-Qur'an says the verse describes the wisdom of making the ship and of its running on the surface of the water. The skill to make it is counted among the gifts, alongside the sea that carries it. Other verses take up the same subjection of ships, among them 14:32, 16:14 and 45:12, and 43:13 gives the rider words of praise for Him who subjected this to us. Each has its own study. Here the claim is short: what people make is still His.",
            "bn": "মাআরিফুল কুরআন বলে, আয়াতটি জাহাজ তৈরি আর পানির উপর তার চলার হিকমতের কথা বলছে। তাহলে যে দক্ষতায় জাহাজ বানানো হয়, সেটাও নিয়ামতের তালিকায় ঢুকে যায়, যে সমুদ্র তাকে বয়ে নেয় তার পাশেই। জাহাজকে বশীভূত করার কথা আরও কয়েকটি আয়াতে এসেছে, যেমন ১৪:৩২, ১৬:১৪ ও ৪৫:১২। আর ৪৩:১৩ আয়াত আরোহীকে শিখিয়ে দেয় সেই পবিত্র সত্তার প্রশংসার কথা, যিনি একে আমাদের বশীভূত করে দিয়েছেন। প্রতিটির আলাদা আলোচনা আছে। এখানে দাবিটা ছোট: মানুষ যা বানায়, তাও তাঁরই।"
          }
        ]
      },
      {
        "h": {
          "en": "Cargo From Clime to Clime",
          "bn": "এক অঞ্চল থেকে আরেক অঞ্চলে"
        },
        "p": [
          {
            "en": "Ibn Kathir finds the favour in what the ships hold as well as in their size. They are like mountains in their bulk, he says, and in the trade and earnings they carry from region to region and from clime to clime, which serve people's welfare by bringing them every kind of goods they need. Then he adds: and for this reason He said, so which of the favours of your Lord would you deny? On his reading the refrain at 55:25 answers that cargo.",
            "bn": "ইবন কাসীর নিয়ামত খোঁজেন জাহাজের আকারে, আবার তার ভেতরে যা আছে তাতেও। তিনি বলেন, বিশালতায় এরা পাহাড়ের মতো, আর এরা ব্যবসার মাল ও উপার্জনের জিনিস বয়ে নেয় এক এলাকা থেকে আরেক এলাকায়, এক অঞ্চল থেকে আরেক অঞ্চলে। এতে মানুষের কল্যাণ, কারণ তাদের দরকারি সব রকম পণ্য এভাবেই তাদের কাছে পৌঁছায়। তারপর তিনি বলেন, এ কারণেই আল্লাহ বলেছেন: অতএব তোমাদের রবের কোন কোন নিয়ামত তোমরা অস্বীকার করবে? তাঁর পাঠে ৫৫:২৫ আয়াতের প্রশ্নটি এই মালপত্রেরই জবাব।"
          },
          {
            "en": "As-Sa'di describes the same traffic: people ride the ships and load them with their belongings, their many kinds of trade and whatever else need and necessity call for. No hadith of the Prophet ﷺ on this verse appears in the commentaries read for it. Ibn Kathir, from Ibn Abi Hatim, and al-Qurtubi more briefly, relay that 'Ali (RA) recited it when a ship came by under sail. The report carries no grading and is mentioned here only.",
            "bn": "সা'দী একই আনাগোনার কথা বলেন: মানুষ জাহাজে চড়ে, তাতে তোলে নিজেদের মালামাল, নানা রকম ব্যবসার পণ্য, আর প্রয়োজন ও দায়ে পড়ে যা কিছু লাগে। যেসব তাফসীর দেখা হয়েছে, তাতে এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত নেই। ইবন কাসীর ইবন আবী হাতিমের সূত্রে, আর কুরতুবী সংক্ষেপে, জানান যে পাল তোলা একটি জাহাজ পাশ দিয়ে যাওয়ার সময় আলী (রাঃ) এ আয়াত পড়েছিলেন। বর্ণনাটির কোনো মান উল্লেখ নেই; এখানে শুধু উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks for What We Make",
          "bn": "নিজের হাতের কাজেও শুকরিয়া"
        },
        "p": [
          {
            "en": "The ships the commentators knew were timber and sail, and the verse names them by what they do and by whose they are. It is easy to feel awe at a mountain and to feel only pride at something we built. The surah closes that gap: the thing we build is given the same owner as everything else on its list. Whatever we build, and whatever reaches our homes from far away over water, came by skill, materials and a safe passage, and none of the three began with us. Pleasure in good work is not condemned here; it is simply given its proper owner.",
            "bn": "তাফসীরকারেরা যে জাহাজ চিনতেন, তা ছিল কাঠ আর পালের। আয়াতটি সেগুলোর নাম নেয় তাদের কাজ দিয়ে, আর বলে দেয় সেগুলো কার। পাহাড় দেখে বিস্ময় জাগা সহজ, আর নিজের বানানো জিনিস দেখে জাগে শুধু অহংকার। সূরাটি এই ফাঁক বন্ধ করে দেয়: মানুষের বানানো জিনিসেরও মালিক তিনিই, যিনি তালিকার বাকি সবকিছুর মালিক। আমরা যা বানাই, আর দূর দেশ থেকে পানি পেরিয়ে আমাদের ঘরে যা আসে, তা এসেছে দক্ষতা, উপকরণ আর নিরাপদ যাত্রার পথ ধরে। এই তিনটির কোনোটাই আমাদের দিয়ে শুরু হয়নি। ভালো কাজের জন্য খুশি হওয়া এখানে নিন্দিত নয়, শুধু তার আসল মালিককে চিনিয়ে দেওয়া হয়েছে।"
          },
          {
            "en": "One way to carry the verse is to let a vessel remind you of it: a boat on a river, a ferry at the ghat, a container on a lorry. Each time, say the refrain to yourself and name the favour. If a ship carried the rice or cloth in your home, it belongs on the list the surah keeps. When you board, the Qur'an has already taught what to say, in 43:13 and in Nuh's words at 11:41: in the name of Allah is its course and its anchorage. And when your own work is praised, remember wa-lahu, and to Him.",
            "bn": "আয়াতটি সঙ্গে রাখার একটি উপায়: কোনো জলযান চোখে পড়লেই আয়াতটি মনে করা। নদীতে নৌকা, ঘাটে ফেরি, ট্রাকে তোলা কোনো কনটেইনার। প্রতিবার মনে মনে প্রশ্নটি বলুন, আর নিয়ামতটির নাম নিন। আপনার ঘরের চাল বা কাপড় যদি কোনো জাহাজে চড়ে এসে থাকে, তবে সেটাও সূরার এই তালিকায় পড়ে। যানবাহনে ওঠার সময় কী বলতে হবে, কুরআন তা আগেই শিখিয়ে দিয়েছে, ৪৩:১৩ আয়াতে, আর ১১:৪১ আয়াতে নূহ (আঃ)-এর কথায়: আল্লাহর নামেই এর চলা আর এর থামা। আর যখন আপনার নিজের কাজের প্রশংসা হয়, মনে করুন ওয়া লাহু, আর তাঁরই।"
          }
        ]
      }
    ]
  },
  "55:26-27": {
    "sections": [
      {
        "h": {
          "en": "Everyone Upon It",
          "bn": "এর উপর যারা আছে"
        },
        "p": [
          {
            "en": "Kullu man alayha fan: everyone upon it is perishing. Four Arabic words long, it follows the ships raised on the sea like mountains at 55:24 and their refrain. The pronoun in alayha, upon it, has no noun beside it. Al-Qurtubi says it refers to the earth, already named near the surah's start at 55:10: and the earth He laid down for the creatures. He adds that it is said, he is the noblest of those upon it, meaning the earth, even when it has not been mentioned. Ma'arif al-Qur'an makes both points.",
            "bn": "কুল্লু মান আলাইহা ফান: এর উপর যারা আছে, সবাই বিলীন হয়ে চলেছে। আরবিতে মাত্র চারটি শব্দ। ঠিক আগে ৫৫:২৪ আয়াতে এসেছে সাগরে পাহাড়ের মতো উঁচু হয়ে চলা জাহাজের কথা, তারপর সেই চেনা প্রশ্ন। আলাইহা, অর্থাৎ এর উপর, শব্দের সর্বনামের পাশে কোনো বিশেষ্য নেই। কুরতুবী বলেন, এটি জমিনকে বোঝায়। সূরার শুরুর দিকে ৫৫:১০ আয়াতে জমিনের নাম এসে গেছে: আর জমিনকে তিনি সৃষ্টিকুলের জন্য বিছিয়ে দিয়েছেন। তিনি আরও জানান, আগে উল্লেখ না থাকলেও বলা হয়, সে এর উপর যারা আছে তাদের মধ্যে সবচেয়ে সম্মানিত, আর বোঝায় জমিনকেই। মাআরিফুল কুরআনও এ দুটি কথাই বলে।"
          },
          {
            "en": "The commentators draw the circle of everyone at different widths. At-Tabari says everyone on the back of the earth, of jinn and humans, is perishing. Al-Baghawi says whatever living creature is on the earth. As-Sa'di widens it to humans, jinn, beasts and all other creatures: each passes away, dies and is gone. Ibn Kathir goes past the earth: all its people will go and die, and so will the people of the heavens, except whom Allah wills. Ma'arif al-Qur'an says jinn and humans are singled out because the surah mainly addresses them, which does not make the heavens imperishable, and it points to 28:88.",
            "bn": "'সবাই' বলতে কারা? তাফসীরকারেরা বৃত্তটা আঁকেন ভিন্ন ভিন্ন মাপে। তাবারীর কথায়, জমিনের পিঠে জিন ও মানুষের যে-ই আছে, সে ধ্বংস হয়ে যাবে। বাগাভী বলেন, জমিনের উপর যত প্রাণী আছে। সা'দী পরিধি আরও বাড়ান: মানুষ, জিন, জীবজন্তু আর বাকি সব সৃষ্টি, প্রত্যেকেই ফুরিয়ে যায়, মারা যায়, নিশ্চিহ্ন হয়। ইবন কাসীর জমিন ছাড়িয়েও যান। জমিনের সব বাসিন্দা চলে যাবে, মারা যাবে, আকাশের বাসিন্দারাও, তবে আল্লাহ যাকে চান সে ছাড়া। মাআরিফুল কুরআন বলে, জিন ও মানুষের কথা আলাদা করে এসেছে, কারণ এ সূরা মূলত তাদেরই ডাকে। তাতে আকাশ আর আকাশবাসীরা অক্ষয় হয়ে যায় না। এ কথার সমর্থনে তা ২৮:৮৮ আয়াতের দিকে ইশারা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Perishing, or Bound to Perish",
          "bn": "বিলীন হচ্ছে, নাকি হবেই"
        },
        "p": [
          {
            "en": "Fan is an active participle from the root of fana', passing away. The commentators gloss it with harder words: at-Tabari and the Muyassar with halik, perishing; as-Sa'di with three verbs at once, it passes away, dies and is gone. Ma'arif al-Qur'an gives two possible meanings of fana' here. In the first, everything is subject to decay and death and destined to perish, with no capacity in itself for permanence. In the second, all things will actually pass away on the Day of Judgement. Ma'arif keeps both without choosing.",
            "bn": "ফান শব্দটি ইসমে ফায়েল, এসেছে ফানা ধাতু থেকে, যার মানে বিলীন হওয়া। তাফসীরকারেরা এর ব্যাখ্যায় আরও কড়া শব্দ আনেন। তাবারী ও মুয়াসসার বলেন হালিক, অর্থাৎ ধ্বংসশীল। সা'দী একসঙ্গে তিনটি ক্রিয়া আনেন: ফুরিয়ে যায়, মারা যায়, নিশ্চিহ্ন হয়। মাআরিফুল কুরআন এখানে ফানার দুটি সম্ভাব্য অর্থ দেয়। এক, সবকিছুই ক্ষয় ও মৃত্যুর অধীন, শেষ পর্যন্ত ধ্বংস হওয়াই তার নিয়তি, নিজের ভেতরে টিকে থাকার সামর্থ্য তার নেই। দুই, কিয়ামতের দিন সবকিছু সত্যিই বিলীন হয়ে যাবে। মাআরিফুল কুরআন দুটি অর্থই রাখে, কোনোটিকে বেছে নেয় না।"
          },
          {
            "en": "Two early voices quoted by Ibn Kathir frame the verse. Qatadah said that Allah first told of what He had created, then told that all of it would pass. The surah's first part names its gifts, sun and moon, sky and scale, grain and fruit, seas and ships; this verse folds them all into one ending. Ash-Sha'bi gives a rule for reciting it: when you read everyone upon it is perishing, do not stop until you read and the Face of your Lord remains, Owner of Majesty and Honour. By his rule, the perishing is never left standing alone.",
            "bn": "ইবন কাসীর দুজন পূর্বসূরির কথা আনেন, যা আয়াতটিকে দুদিক থেকে ঘিরে রাখে। কাতাদা বলেন, আল্লাহ আগে জানিয়েছেন তিনি কী কী সৃষ্টি করেছেন, তারপর জানিয়েছেন এর সবই চলে যাবে। সূরার প্রথম অংশ নিয়ামতগুলো একে একে গুনিয়েছে: সূর্য ও চাঁদ, আকাশ ও দাঁড়িপাল্লা, শস্য ও ফল, দুই সাগর আর জাহাজ। এই আয়াত সবগুলোকে এক সমাপ্তিতে এনে মেলায়। শা'বী তিলাওয়াতের একটি নিয়ম বলে দেন: কুল্লু মান আলাইহা ফান পড়লে থামবেন না, যতক্ষণ না পড়ছেন ওয়া ইয়াবকা ওয়াজহু রাব্বিকা যুল জালালি ওয়াল ইকরাম। তাঁর নিয়মে বিলীন হওয়ার কথাটি কখনো একা দাঁড়িয়ে থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Favour Inside the Ending",
          "bn": "সমাপ্তির ভেতরেও নিয়ামত"
        },
        "p": [
          {
            "en": "Al-Qurtubi records from Ibn Abbas (RA) that when this verse came down, the angels said: the people of the earth have perished. Then came everything is perishing except His Face, and the angels became certain that they too would perish. He adds that Muqatil said the same, and he gives the report without a chain. That verse is 28:88, which has its own article; Ibn Kathir calls it the like of this one.",
            "bn": "কুরতুবী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, এ আয়াত নাজিল হলে ফেরেশতারা বললেন: জমিনের বাসিন্দারা তো ধ্বংস হয়ে গেল। তারপর নাজিল হলো, তাঁর চেহারা ছাড়া সবকিছুই ধ্বংসশীল। তখন ফেরেশতারা নিশ্চিত হলেন, তাঁরাও ধ্বংস হবেন। কুরতুবী জানান, মুকাতিলও একই কথা বলেছেন। বর্ণনাটি তিনি কোনো সনদ ছাড়াই আনেন। পরের সেই আয়াতটি ২৮:৮৮, যার আলাদা প্রবন্ধ আছে। ইবন কাসীর একে এ আয়াতের সমতুল্য বলেন।"
          },
          {
            "en": "Then comes the refrain at 55:28: so which of the favours of your Lord would you deny? How can perishing be counted a favour? Al-Qurtubi gives two answers. The favour lies in the levelling death brings, for with death all feet stand equal. Or, as others said, death is the means of transfer to the abode of recompense and reward. Ibn Kathir reads the sequence the same way: having told that all the earth's people are equal in dying and will reach the next abode, where the Owner of Majesty and Honour judges them by His just ruling, He then asks which of His favours they deny.",
            "bn": "এরপর ৫৫:২৮ আয়াতে আসে সেই প্রশ্ন: অতএব তোমরা তোমাদের রবের কোন কোন নিয়ামত অস্বীকার করবে? বিলীন হয়ে যাওয়া আবার নিয়ামত হয় কী করে? কুরতুবী দুটি উত্তর দেন। নিয়ামতটা হলো মৃত্যুর আনা সমতা, কারণ মৃত্যুর সামনে সবার পা এক কাতারে দাঁড়ায়। অথবা, কারও কারও মতে, মৃত্যুই প্রতিদান ও সওয়াবের ঘরে পৌঁছানোর উপায়। ইবন কাসীরও ক্রমটা এভাবেই পড়েন। জমিনের সব মানুষ মৃত্যুতে সমান, সবাই পৌঁছাবে আখিরাতের ঘরে, সেখানে মহিমা ও সম্মানের অধিকারী ন্যায়ের সঙ্গে তাদের বিচার করবেন। এ কথা জানানোর পরই তিনি জিজ্ঞেস করেন, তাঁর কোন নিয়ামত তারা অস্বীকার করবে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Face in Each Commentary",
          "bn": "প্রতিটি তাফসীরে ওয়াজহ"
        },
        "p": [
          {
            "en": "Wa yabqa wajhu rabbika: and the Face of your Lord remains. The commentaries fetched for this verse word it differently; what follows reports each in its own terms. The Muyassar first glosses the verse plainly, then states that in it is the affirmation of the attribute of the Face for Allah, in the manner befitting Him, glorified is He, without likening it to anything and without asking how. Ibn Kathir writes of His Noble Face remaining when no one else remains, because the Lord does not die; He is the Living who never dies.",
            "bn": "ওয়া ইয়াবকা ওয়াজহু রাব্বিকা: আর থেকে যায় আপনার রবের চেহারা। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, সেগুলো কথাটা একই ভাষায় বলে না। তাই নিচে প্রত্যেকের বক্তব্য তার নিজের শব্দেই রইল। মুয়াসসার আগে আয়াতের সরল অর্থ দেয়, তারপর বলে: এ আয়াতে আল্লাহর জন্য চেহারা গুণটি সাব্যস্ত হয়েছে, তাঁর শানের উপযোগী ভাবে, কোনো সাদৃশ্য ছাড়া, কেমন তা নির্ধারণ ছাড়া। ইবন কাসীর লেখেন, আর কেউ থাকবে না, থাকবে কেবল তাঁর মহান চেহারা, কারণ রব মারা যান না। তিনি চিরঞ্জীব, তাঁর কখনো মৃত্যু নেই।"
          },
          {
            "en": "Al-Qurtubi glosses the clause as and Allah remains: the Face, he says, expresses His existence and His Essence. He calls this the view chosen by the verifying scholars among our scholars, as he puts it, naming Ibn Furak and Abu al-Ma'ali, and quotes Abu al-Ma'ali that most of their imams take the Face as the existence of the Creator. He cites Ibn Abbas (RA): the Face is an expression for Him. Through al-Qushayri he reports that some held it an attribute beyond the Essence, not given a how; the passage then calls existence and Essence the correct statement. He refers back to his discussion at 2:115.",
            "bn": "কুরতুবী বাক্যাংশটির অর্থ করেন: আর আল্লাহ থেকে যান। তাঁর মতে চেহারা এখানে তাঁর অস্তিত্ব ও সত্তা বোঝায়। তিনি বলেন, 'আমাদের আলেমদের' মধ্যে যাঁরা মুহাক্কিক, তাঁরা এ মতই গ্রহণ করেছেন, আর নাম নেন ইবন ফুরাক ও আবুল মাআলীর। আবুল মাআলীর কথা উদ্ধৃত করেন: তাঁদের অধিকাংশ ইমামের কাছে চেহারার অর্থ স্রষ্টার অস্তিত্ব। ইবন আব্বাস (রাঃ) থেকে আনেন: চেহারা দিয়ে তাঁকেই বোঝানো হয়। কুশাইরীর সূত্রে জানান, একদল বলেছেন, এটি সত্তার অতিরিক্ত এক গুণ, যার কেমনত্ব নির্ধারণ করা যায় না। এরপর বক্তব্যটি বলে, সঠিক কথা হলো তাঁর চেহারা মানে তাঁর অস্তিত্ব ও সত্তা। বিষয়টি নিয়ে ২:১১৫ আয়াতের আলোচনায় তিনি আগেই কথা বলেছেন বলে জানান।"
          },
          {
            "en": "Al-Qurtubi lists two more glosses under it is said: the Manifest, shown through His proofs as a person is known by his face; and the direction through which nearness to Allah is sought. Ma'arif al-Qur'an says most exegetes take wajh as the Being of Allah, then gives others' reading of it as His side: of all that exists, only what is on Allah's side lasts, His Being and Attributes and whatever creatures do for His pleasure. It cites 16:96: what is with you runs out, and what is with Allah remains. As-Sa'di simply writes: the Living who does not die remains.",
            "bn": "কুরতুবী 'বলা হয়' বলে আরও দুটি ব্যাখ্যা উল্লেখ করেন। এক, যিনি নিজের প্রমাণাদির মাধ্যমে প্রকাশ্য থাকেন, যেমন মানুষকে চেনা যায় তার চেহারায়। দুই, সেই দিক, যার মাধ্যমে আল্লাহর নৈকট্য খোঁজা হয়। মাআরিফুল কুরআন বলে, অধিকাংশ মুফাসসিরের কাছে ওয়াজহ মানে আল্লাহর সত্তা। তারপর অন্য একদলের মত আনে, যাঁরা এর অর্থ করেন তাঁর দিক। যা কিছু আছে, তার মধ্যে টিকে থাকবে শুধু আল্লাহর দিকে যা আছে: তাঁর সত্তা ও গুণাবলি, আর সৃষ্টি তাঁর সন্তুষ্টির জন্য যা কিছু করে। সমর্থনে আনে ১৬:৯৬ আয়াত: তোমাদের কাছে যা আছে তা ফুরিয়ে যায়, আর আল্লাহর কাছে যা আছে তা থেকে যায়। সা'দী শুধু লেখেন: থেকে যান সেই চিরঞ্জীব, যাঁর মৃত্যু নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Dhu, and a Reading With Dhi",
          "bn": "যু, আর যী দিয়ে এক কিরাত"
        },
        "p": [
          {
            "en": "One case ending carries a grammatical point. At-Tabari explains that dhu al-jalali wal-ikram describes the Face, and that is why dhu stands in the nominative. He then notes a report that in the reading of Abdullah it is dhi al-jalali wal-ikram, in the genitive, as a description of the Lord and His attribute. Ibn Kathir follows the received text: Allah, he says, has described His Noble Face in this verse as Owner of Majesty and Honour. The surah's last verse, 55:78, has the genitive dhi after your Lord; none of the commentaries fetched for this verse comments on that pairing.",
            "bn": "একটি শব্দের শেষ স্বরেই ব্যাকরণের একটা কথা লুকিয়ে আছে। তাবারী বলেন, যুল জালালি ওয়াল ইকরাম এখানে চেহারার বিশেষণ, তাই 'যু' শব্দে পেশ। তারপর তিনি একটি বর্ণনা উল্লেখ করেন: আবদুল্লাহর কিরাতে শব্দটি 'যী', যের দিয়ে, রবের বিশেষণ ও গুণ হিসেবে। ইবন কাসীর প্রচলিত পাঠই অনুসরণ করেন। তাঁর ভাষায়, আল্লাহ এ আয়াতে নিজের মহান চেহারাকে মহিমা ও সম্মানের অধিকারী বলে বর্ণনা করেছেন। সূরার শেষ আয়াত ৫৫:৭৮-এ 'আপনার রব' কথাটির পরে যের দিয়ে 'যী' এসেছে। এ আয়াতের জন্য দেখা তাফসীরগুলোর কোনোটিই এই জোড়া নিয়ে কিছু বলে না।"
          },
          {
            "en": "The pronoun in rabbika, your Lord, is singular, while the refrain on either side addresses two, rabbikuma. At-Tabari makes the address explicit: the Face of your Lord remains, O Muhammad. Ma'arif al-Qur'an says the singular you is the Messenger of Allah ﷺ and calls it a great honour for him. Allah, it says, mentions him in special ways, as in calling him His servant, and here declares a direct, special relationship with him by saying your Lord. In a surah addressed to jinn and humans together, this word turns to the Prophet ﷺ.",
            "bn": "রাব্বিকা, অর্থাৎ আপনার রব, শব্দের সর্বনামটি একবচন। অথচ দুপাশের প্রশ্নবাক্যে সম্বোধন দ্বিবচনে: রাব্বিকুমা, তোমাদের দুজনের রব। তাবারী সম্বোধনটি খুলে বলেন: হে মুহাম্মাদ, থেকে যায় আপনার রবের চেহারা। মাআরিফুল কুরআন বলে, এই একবচনের 'আপনি' হলেন আল্লাহর রাসূল ﷺ, আর এটি তাঁর জন্য বড় সম্মান। তার ভাষায়, আল্লাহ তাঁকে বিশেষভাবে স্মরণ করেন, যেমন তাঁকে বলেন 'তাঁর বান্দা'। এখানেও 'আপনার রব' বলে তাঁর সঙ্গে নিজের সরাসরি, বিশেষ সম্পর্কের ঘোষণা দেন। জিন ও মানুষকে একসঙ্গে ডাকা এই সূরার মাঝে এই শব্দটি ফেরে নবী ﷺ-এর দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Owner of Majesty and Honour",
          "bn": "মহিমা ও সম্মানের অধিকারী"
        },
        "p": [
          {
            "en": "What do jalal and ikram mean? Ibn Kathir quotes Ibn Abbas (RA): Owner of greatness and grandeur, al-'azama wal-kibriya'. Al-Baghawi gives the same two words for jalal, as-Sa'di adds glory, and the Muyassar adds bounty and generosity. Ibn Kathir explains it: He is worthy to be revered and so never defied, and obeyed and so never opposed. Beside it he sets two verses where the Face is the aim of an act: 18:28, those who call on their Lord morning and evening seeking His Face, and 76:9, we feed you only for the Face of Allah.",
            "bn": "জালাল আর ইকরাম মানে কী? ইবন কাসীর ইবন আব্বাস (রাঃ)-এর কথা আনেন: মহত্ত্ব ও বড়ত্বের অধিকারী, আল-আযামা ওয়াল কিবরিয়া। বাগাভী জালালের জন্য এই দুটি শব্দই দেন, সা'দী সঙ্গে যোগ করেন গৌরব, আর মুয়াসসার সঙ্গে যোগ করে অনুগ্রহ ও দানশীলতা। ইবন কাসীরের ব্যাখ্যায় তিনি সম্মান পাওয়ার যোগ্য, তাই তাঁর নাফরমানি চলে না; আনুগত্যের যোগ্য, তাই তাঁর বিরোধিতা চলে না। এর পাশে তিনি দুটি আয়াত রাখেন, যেখানে চেহারাই কাজের লক্ষ্য: ১৮:২৮, যারা সকাল-সন্ধ্যা রবকে ডাকে তাঁর চেহারা চেয়ে; আর ৭৬:৯, আমরা তোমাদের খাওয়াই কেবল আল্লাহর চেহারার জন্য।"
          },
          {
            "en": "Al-Qurtubi gives the language: jalal is Allah's greatness, His grandeur and His right to the attributes of praise, from jalla, to be great. Ikram means He is worthy to be held above what does not befit Him, such as partners; and from it too comes the honouring of prophets and awliya'. Al-Baghawi reads ikram as His honouring His prophets and awliya' with His kindness, along with His majesty and greatness. As-Sa'di holds both directions: His vast bounty honours His awliya' and the elect of His creation, and they in turn honour, revere and love Him, turning back to Him in worship.",
            "bn": "কুরতুবী ভাষার দিকটা খুলে দেন। জালাল হলো আল্লাহর মহত্ত্ব, তাঁর বড়ত্ব, আর প্রশংসার সব গুণে তাঁর হক; শব্দটি এসেছে জাল্লা থেকে, যার মানে মহান হওয়া। ইকরাম মানে, তাঁর সঙ্গে যা মানায় না, যেমন শিরক, তার ঊর্ধ্বে রাখার যোগ্য তিনিই। নবী ও ওলীদের সম্মান দেওয়াও এর মধ্যে পড়ে। বাগাভী ইকরামের অর্থ করেন এভাবে: নিজের মহিমা ও মহত্ত্ব নিয়েও তিনি দয়া দিয়ে নবী ও ওলীদের সম্মানিত করেন। সা'দী দুই দিকই একসঙ্গে ধরেন। তাঁর বিপুল অনুগ্রহ তাঁর ওলী ও বিশেষ বান্দাদের সম্মানিত করে। আর তারাও তাঁকে সম্মান করে, ভক্তি করে, ভালোবাসে, তাঁর দিকে ফিরে আসে, তাঁর ইবাদত করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Calling On Him by It",
          "bn": "এ নামে তাঁকে ডাকা"
        },
        "p": [
          {
            "en": "Two of the commentaries attach a saying of the Prophet ﷺ to the title. Al-Qurtubi reports from Anas that the Prophet ﷺ said: alizzu bi-ya dha-l-jalali wal-ikram, and adds that it is also reported as the words of Ibn Mas'ud. Its meaning, he says, is to keep to it in supplication; Abu Ubayd defines ilzaz as holding to a thing and persevering in it. Ma'arif al-Qur'an, citing al-Mazhari, says the saying is recorded by at-Tirmidhi, an-Nasa'i and Ahmad, names its narrator as Ibn 'Amir, and says that whoever invokes this attribute when asking is readily answered.",
            "bn": "দুটি তাফসীর উপাধিটির সঙ্গে নবী ﷺ-এর একটি বাণী জুড়ে দেয়। কুরতুবী আনাস (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: আলিজ্জু বি-ইয়া যাল জালালি ওয়াল ইকরাম। তিনি এ-ও জানান, কথাটি ইবন মাসউদ (রাঃ)-এর নিজের উক্তি হিসেবেও বর্ণিত। তাঁর ব্যাখ্যায় এর অর্থ, দোয়ায় এটি আঁকড়ে থাকো। আবু উবাইদ বলেন, ইলজায মানে কোনো কিছু ধরে থাকা এবং তাতে লেগে থাকা। মাআরিফুল কুরআন মাযহারীর বরাতে বলে, বাণীটি তিরমিযী, নাসাঈ ও আহমাদ সংকলন করেছেন, আর বর্ণনাকারীর নাম বলে ইবন আমির। তার ভাষায়, এই গুণের দোহাই দিয়ে যে চায়, তার দোয়া দ্রুত কবুল হয়।"
          },
          {
            "en": "At-Tirmidhi's own collection carries it from Anas at number 3525, in these words: Be constant with: O Possessor of Majesty and Honor (Ya Dhal-Jalali wal-Ikram). At-Tirmidhi grades it gharib and not preserved. He says it is narrated rather from Hammad, from Humayd, from al-Hasan, from the Prophet ﷺ, which he calls more correct, and that the narrator Mu'ammal erred in carrying it through Anas. At 3524 he gives the same words by another chain from Anas and calls that hadith gharib. Ibn Kathir quotes a transmitted supplication with the same call, naming no source.",
            "bn": "তিরমিযীর নিজের সংকলনে বাণীটি আনাস (রাঃ) থেকে এসেছে ৩৫২৫ নম্বরে, এই ভাষায়: তোমরা 'ইয়া যাল জালালি ওয়াল ইকরাম' (হে মহিমা ও সম্মানের অধিকারী) কথাটি আঁকড়ে থাকো। তিরমিযী নিজেই একে বলেন গরীব, এবং মাহফূজ নয়। তাঁর কথায়, বাণীটি আসলে বর্ণিত হাম্মাদ থেকে, তিনি হুমাইদ থেকে, তিনি হাসান থেকে, তিনি নবী ﷺ থেকে, আর এটিই বেশি সঠিক। আনাসের সূত্রে বর্ণনা করে মুআম্মাল ভুল করেছেন। ৩৫২৪ নম্বরে তিনি একই কথা আনাস থেকে অন্য সনদে আনেন, আর সে হাদীসকেও গরীব বলেন। ইবন কাসীর বর্ণিত একটি দোয়া উদ্ধৃত করেন, যাতে এই ডাকটিই আছে, তবে উৎসের নাম বলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked by All, Every Day",
          "bn": "সবাই চায়, প্রতিদিন"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an ties the title to the verse after the refrain. The Lord of majesty, it says, is not like worldly kings who ignore the needy; He grants their petition, as 55:29 bears out: whoever is in the heavens and the earth asks of Him; every day He is upon some affair. Ibn Kathir says it affirms that He needs no one while every creature needs Him in every state, asking of Him willingly or unwillingly. He reports from Ubayd ibn Umayr that among His affairs are answering the caller, giving the asker, removing hardship and curing those who seek a cure.",
            "bn": "মাআরিফুল কুরআন উপাধিটিকে প্রশ্নবাক্যের পরের আয়াতের সঙ্গে জুড়ে দেয়। তার ভাষায়, মহিমার এই রব দুনিয়ার রাজা-বাদশাহদের মতো নন, যারা অভাবীদের দিকে ফিরেও তাকায় না। তিনি তাদের আবেদন মঞ্জুর করেন, আর ৫৫:২৯ আয়াত এরই সাক্ষী: আকাশ ও জমিনে যারা আছে, সবাই তাঁর কাছেই চায়; প্রতিদিন তিনি কোনো না কোনো কাজে আছেন। ইবন কাসীর বলেন, এ আয়াত সাব্যস্ত করে, তিনি কারও মুখাপেক্ষী নন, অথচ প্রতিটি সৃষ্টি সব অবস্থায় তাঁর মুখাপেক্ষী, ইচ্ছায় হোক বা অনিচ্ছায় তাঁর কাছেই চায়। তিনি উবাইদ ইবন উমাইর থেকে বর্ণনা করেন: যে ডাকে তার ডাকে সাড়া দেওয়া, যে চায় তাকে দেওয়া, বিপদ দূর করা, আরোগ্যপ্রার্থীদের আরোগ্য দেওয়া, এসবই তাঁর কাজের অংশ।"
          },
          {
            "en": "Read together, these verses describe one movement. Everything on the earth is perishing, and in death, in al-Qurtubi's words, all feet stand equal. What remains is the Face of your Lord, which the commentaries above explain each in its own way, described as Owner of Majesty and Honour. And those who are perishing are, by 55:29, asking of Him in every condition. Before this passage the surah has shown the two seas meeting at 55:19; after it come the flame sent against jinn and humans at 55:35 and the splitting sky of 55:37.",
            "bn": "আয়াতগুলো একসঙ্গে পড়লে একটিই গতি চোখে পড়ে। জমিনের সবকিছু বিলীন হয়ে চলেছে, আর কুরতুবীর ভাষায়, মৃত্যুর সামনে সবার পা সমান। থেকে যায় আপনার রবের চেহারা, যার ব্যাখ্যা উপরের তাফসীরগুলো দিয়েছে যার যার মতো করে, আর তার বিশেষণ মহিমা ও সম্মানের অধিকারী। আর যারা বিলীন হয়ে চলেছে, ৫৫:২৯ অনুযায়ী তারা সব অবস্থায় তাঁরই কাছে চায়। এ অংশের আগে সূরাটি ৫৫:১৯ আয়াতে দেখিয়েছে দুই সাগরের মিলন। পরে আসবে ৫৫:৩৫ আয়াতে জিন ও মানুষের দিকে পাঠানো অগ্নিশিখা, আর ৫৫:৩৭ আয়াতে ফেটে যাওয়া আকাশ।"
          },
          {
            "en": "What the commentators draw out for the reader lies close to the surface. Ash-Sha'bi's rule asks that the perishing never be recited without what remains. Ma'arif al-Qur'an says that what is done for Allah's pleasure is kept with Him and does not perish, and reads 16:96 that way. Al-Qurtubi and Ma'arif both point to the title as a way of calling on Him, and Ibn Kathir's line from Ubayd ibn Umayr counts answering the caller among His affairs. Someone who has just heard that everyone upon the earth is perishing is still free to ask, and He who is asked is He who remains.",
            "bn": "তাফসীরকারেরা পাঠকের জন্য যা তুলে আনেন, তা খুব গভীরে লুকানো নয়। শা'বীর নিয়ম চায়, বিলীন হওয়ার কথা যেন কখনো থেকে যাওয়ার কথা ছাড়া পড়া না হয়। মাআরিফুল কুরআন বলে, আল্লাহর সন্তুষ্টির জন্য যা করা হয়, তা তাঁর কাছে সংরক্ষিত থাকে, বিলীন হয় না; ১৬:৯৬ আয়াতকে তা এভাবেই পড়ে। কুরতুবী আর মাআরিফুল কুরআন দুটিই উপাধিটিকে দেখায় তাঁকে ডাকার এক উপায় হিসেবে। আর ইবন কাসীর উবাইদ ইবন উমাইরের যে কথা আনেন, তাতে ডাকে সাড়া দেওয়া তাঁর কাজেরই অংশ। জমিনের সবাই বিলীন হয়ে চলেছে, এ কথা শোনার পরও চাওয়ার পথ খোলা থাকে। আর যাঁর কাছে চাওয়া, তিনিই থেকে যান।"
          }
        ]
      }
    ]
  },
  "55:29": {
    "sections": [
      {
        "h": {
          "en": "Every Hand Held Out",
          "bn": "সবার হাত তাঁর দিকে"
        },
        "p": [
          {
            "en": "Yas'aluhu man fi s-samawati wal-ard, kulla yawmin huwa fi sha'n: whoever is in the heavens and the earth asks of Him; every day He is about some matter. The verse is ten words in the Arabic, in two halves. In the first, everyone asks. In the second, He acts, every day. It comes after 55:26 and 55:27, where everyone on the earth is passing away and the Face of your Lord remains. Those who pass away are seen here doing what they do for as long as they last: asking Him who remains.",
            "bn": "ইয়াসআলুহু মান ফিস সামাওয়াতি ওয়াল আরদ, কুল্লা ইয়াওমিন হুয়া ফী শান: আসমান ও জমিনে যারা আছে সবাই তাঁর কাছে চায়, প্রতিদিন তিনি কোনো না কোনো কাজে আছেন। আরবিতে আয়াতটিতে ১০টি শব্দ, ভাগ দুটি। প্রথম ভাগে সবাই চাইছে। দ্বিতীয় ভাগে তিনি কাজ করছেন, প্রতিদিন। এর আগে ৫৫:২৬ ও ৫৫:২৭ আয়াতে বলা হয়েছে, জমিনের উপর যারা আছে সবাই শেষ হয়ে যাবে, থেকে যাবে আপনার রবের চেহারা। যারা শেষ হয়ে যাবে, যতদিন আছে ততদিন তারা কী করে, এখানে সেটাই দেখা যায়। যিনি থেকে যাবেন, তাঁর কাছেই তারা চায়।"
          },
          {
            "en": "At-Tabari explains the asking with a strong verb, yafza'u. It is to Him that everyone in the heavens and the earth runs with the needs they ask for, angel, human, jinn and others besides, since none of them can do without Him. The Muyassar says it in a line: they ask Him for their needs, and not one of them is free of need of Him. What the refrain makes of all this is told in the article on 55:30; this one stays with the ten words themselves.",
            "bn": "চাওয়ার কথাটা তাবারী বোঝান একটা জোরালো ক্রিয়া দিয়ে, ইয়াফযাউ। আসমান ও জমিনের সবাই নিজের প্রয়োজন নিয়ে তাঁর কাছেই ছুটে যায়, ফেরেশতা, মানুষ, জিন এবং আরও যারা আছে। কারণ তাঁকে ছাড়া তাদের কারোরই চলে না। মুয়াসসার এক লাইনে বলে দেয়, তারা তাঁর কাছে নিজেদের প্রয়োজন চায়, তাদের একজনও তাঁর মুখাপেক্ষী না হয়ে পারে না। এরপর ফিরে আসা প্রশ্নটি এ নিয়ে কী বলে, তা আছে ৫৫:৩০ আয়াতের প্রবন্ধে। এ প্রবন্ধ থাকছে এই ১০টি শব্দ নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking Without Words",
          "bn": "না বলেও চাওয়া"
        },
        "p": [
          {
            "en": "Does everyone really ask? Many people never pray, and some deny that there is anyone to ask. As-Sa'di answers with a pair of words that Ibn Kathir uses too: creatures ask by their state and by their speech. All of them are in need of Him, he says; they ask Him for all their needs in both ways, and cannot do without Him for the blink of an eye or less. To put it in our own terms, an empty stomach asks, and so does a sick body, whether or not the tongue ever says it.",
            "bn": "সত্যিই কি সবাই চায়? কত মানুষ কখনো দোয়া করে না, কেউ কেউ তো মানেই না যে চাওয়ার মতো কেউ আছেন। সা'দী এর জবাব দেন দুটি শব্দে, ইবন কাসীরও শব্দ দুটি ব্যবহার করেছেন: সৃষ্টি চায় নিজের অবস্থা দিয়ে, আর চায় মুখের কথায়। সা'দী বলেন, সবাই তাঁর মুখাপেক্ষী। প্রতিটি প্রয়োজন তারা এই দুই ভাবেই তাঁর কাছে চায়, চোখের এক পলক বা তার চেয়েও কম সময় তাঁকে ছাড়া তাদের চলে না। আমাদের ভাষায় বললে, খালি পেট চায়, অসুস্থ শরীরও চায়, মুখে কথাটা আসুক বা না আসুক।"
          },
          {
            "en": "As-Sa'di then turns to the One who is asked. Requests do not confuse Him, he writes. The persistence of those who press Him does not weary Him, nor does the length of what they ask. And two things do not hold back His giving: the disobedience of those who disobey, and the self-sufficiency of poor people who know neither Him nor His generosity. Anyone who has stayed away for years, and now feels too ashamed to ask, may find in that sentence a reason to begin.",
            "bn": "এরপর সা'দী বলেন তাঁর কথা, যাঁর কাছে চাওয়া হয়। এত চাওয়ার ভিড়ে তাঁর ভুল হয় না। যারা বারবার চেয়ে জোর করে, তাদের জোরাজুরিতে তিনি বিরক্ত হন না, চাওয়ার ফর্দ লম্বা হলেও না। দুটি জিনিস তাঁর দেওয়াকে আটকায় না। একটি নাফরমানদের নাফরমানি। অন্যটি সেই অভাবীদের বেপরোয়া ভাব, যারা তাঁকেও চেনে না, তাঁর দানশীলতাও চেনে না। বহু বছর দূরে থেকে যে এখন চাইতে লজ্জা পাচ্ছে, সে এ কথায় শুরু করার একটা কারণ খুঁজে পেতে পারে।"
          },
          {
            "en": "In at-Tabari, a report from Ibn 'Abbas (RA) joins the two halves of the verse. It means His servants' asking Him for provision, death and life, he says; every day He is in that. The asking and the daily matter become one subject seen from two sides. Death stands in his list between provision and life, and he does not explain why. At the least, creatures depend on Him for more than they would think to request.",
            "bn": "তাবারীর আনা ইবন আব্বাস (রাঃ)-এর এক বর্ণনা আয়াতের দুই ভাগকে জুড়ে দেয়। তিনি বলেন, এর মানে বান্দারা তাঁর কাছে রিযিক, মৃত্যু ও জীবন চায়, আর প্রতিদিন তিনি সেসবেই আছেন। তাহলে চাওয়া আর প্রতিদিনের কাজ একই বিষয়, দেখা হচ্ছে দুই দিক থেকে। তাঁর তালিকায় রিযিক আর জীবনের মাঝখানে আছে মৃত্যু, কেন আছে তা তিনি বলেননি। অন্তত এটুকু বোঝা যায়, সৃষ্টি যা চাওয়ার কথা ভাবে, তার চেয়ে অনেক বেশি কিছুর জন্য সে তাঁর উপর নির্ভর করে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Heavens Ask For",
          "bn": "আসমানবাসীরা কী চান"
        },
        "p": [
          {
            "en": "On the earth the needs are easy to name. What do those in the heavens ask for? Al-Qurtubi collects several answers. The first has no name attached: those in the heavens ask Him for mercy, and those on the earth for provision. The next is from Ibn 'Abbas and Abu Salih: the people of the heavens ask for forgiveness and not for provision, while the people of the earth ask for both. Al-Baghawi's wording from Ibn 'Abbas differs a little: the first ask for forgiveness, the second for mercy. And Ibn 'Ata', in al-Qurtubi, says they asked Him for strength to worship.",
            "bn": "জমিনের মানুষের কী দরকার, তা বলা সহজ। আসমানে যারা আছেন, তাঁরা কী চান? কুরতুবী কয়েকটি জবাব জড়ো করেছেন। প্রথমটির সঙ্গে কারও নাম নেই: আসমানবাসীরা তাঁর কাছে চান রহমত, আর জমিনবাসীরা রিযিক। পরেরটি ইবন আব্বাস ও আবু সালিহের: আসমানবাসীরা মাগফিরাত চান, রিযিক চান না, আর জমিনবাসীরা চায় দুটোই। বাগাভীর কিতাবে ইবন আব্বাসের কথাটা একটু অন্য রকম: প্রথম দল চান মাগফিরাত, দ্বিতীয় দল চায় রহমত। আর কুরতুবীর কিতাবে ইবন আতা বলেন, তারা তাঁর কাছে চেয়েছে ইবাদতের শক্তি।"
          },
          {
            "en": "Others hear the angels asking on our behalf. Ibn Jurayj, in al-Qurtubi, says that the angels ask for provision for the people of the earth, so both askings, from heaven and from earth, are for the earth's people. Muqatil, in al-Baghawi, adds forgiveness: the angels ask for provision and forgiveness for them, as they ask for themselves. The Qur'an speaks of the second in 42:5, where the angels ask forgiveness for those on the earth. Al-Qurtubi also cites a hadith about an angel's asking, with no chain and no grading, so it is only mentioned here.",
            "bn": "অন্যরা বলেন, ফেরেশতারা চান আমাদের জন্য। কুরতুবীর কিতাবে ইবন জুরাইজ বলেন, ফেরেশতারা জমিনবাসীদের জন্য রিযিক চান। ফলে আসমানের চাওয়া আর জমিনের চাওয়া, দুটোই জমিনের মানুষের জন্য। বাগাভীর কিতাবে মুকাতিল এর সঙ্গে মাগফিরাতও যোগ করেন: জমিনবাসীরা নিজেদের জন্য রিযিক ও মাগফিরাত চায়, ফেরেশতারাও তাদের জন্য এ দুটোই চান। মাগফিরাত চাওয়ার কথা কুরআনেই আছে, ৪২:৫ আয়াতে, সেখানে ফেরেশতারা জমিনে যারা আছে তাদের জন্য ক্ষমা চান। এক ফেরেশতার চাওয়া নিয়ে একটি হাদীসও কুরতুবী এনেছেন। তার সনদ বা মান কিছুই তিনি দেননি, তাই এখানে শুধু উল্লেখটুকু থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word for Weighty Matters",
          "bn": "শান শব্দের ওজন"
        },
        "p": [
          {
            "en": "The second half rests on the word sha'n. In the language, says al-Qurtubi, it is a great and weighty matter, and its plural is shu'un. The verse has the singular, but he takes it here in the sense of the plural, and compares the word for child in 40:67: then He brings you out as a child, said to all of you. So a matter here means matters.",
            "bn": "আয়াতের দ্বিতীয় ভাগ দাঁড়িয়ে আছে শান শব্দের উপর। কুরতুবী বলেন, ভাষায় এর মানে বড় ও ভারী কোনো ব্যাপার, বহুবচনে শুঊন। আয়াতে শব্দটি একবচন, তবে তিনি এখানে একে বহুবচনের অর্থে নেন। তুলনা দেন ৪০:৬৭ আয়াতের শিশু শব্দটির সঙ্গে: তারপর তিনি তোমাদের বের করে আনেন শিশু হিসেবে, অথচ কথাটা বলা হয়েছে সবাইকে। তাই শান মানে এখানে অনেক কাজ।"
          },
          {
            "en": "Where does every day belong? Al-Qurtubi allows two places for it. It may go with what follows: every day He is about some matter. Or it may go with the asking, they ask Him every day, and a new sentence then begins: He is about some matter. The article on 55:30 gives Ma'arif al-Qur'an's account of the same two constructions. Ma'arif also takes day here to mean time in general, not the day of common speech, so no hour of the night or day is left out.",
            "bn": "প্রতিদিন কথাটা বসবে কোথায়? কুরতুবী দুটি জায়গা দেখান। পরের অংশের সঙ্গে বসতে পারে: প্রতিদিন তিনি কোনো না কোনো কাজে আছেন। আবার চাওয়ার সঙ্গেও বসতে পারে: তারা প্রতিদিন তাঁর কাছে চায়। তখন নতুন বাক্য শুরু হয়: তিনি কোনো না কোনো কাজে আছেন। এ দুই গঠন নিয়ে মাআরিফুল কুরআন কী বলে, তা আছে ৫৫:৩০ আয়াতের প্রবন্ধে। মাআরিফ আরও বলে, দিন বলতে এখানে সাধারণভাবে সময় বোঝানো হয়েছে, মুখের কথায় আমরা যাকে দিন বলি তা নয়। তাই রাত বা দিনের একটি প্রহরও এর বাইরে থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Affairs Are",
          "bn": "কী সেই কাজগুলো"
        },
        "p": [
          {
            "en": "What are these matters? One answer is raised to the Prophet ﷺ. In Sunan Ibn Majah (202), Abu ad-Darda' (RA) narrates that the Prophet ﷺ said about the words every day He is about some matter: \"His affairs include forgiving sins, relieving distress, raising some people and bringing others low.\" Ibn Majah gives no grading of his own. The report speaks of this verse directly and explains its last word. Its Arabic opens with min sha'nihi, among His affairs, so the four it names are examples and not the whole.",
            "bn": "কী সেই কাজগুলো? একটি জবাব বর্ণিত হয়েছে নবী ﷺ থেকে। সুনান ইবন মাজাহতে (২০২) আবুদ দারদা (রাঃ) বর্ণনা করেন, প্রতিদিন তিনি কোনো না কোনো কাজে আছেন, এ কথা সম্পর্কে নবী ﷺ বলেছেন: \"তাঁর কাজের মধ্যে আছে গুনাহ মাফ করা, কষ্ট দূর করা, কিছু মানুষকে উপরে তোলা আর অন্যদের নিচে নামানো।\" ইবন মাজাহ নিজে এর কোনো মান উল্লেখ করেননি। বর্ণনাটি সরাসরি এ আয়াত নিয়েই, এর শেষ শব্দটির ব্যাখ্যা। আরবিতে কথাটা শুরু হয়েছে মিন শানিহী দিয়ে, মানে তাঁর কাজের মধ্য থেকে। তাই যে চারটির নাম এসেছে সেগুলো উদাহরণ, পুরো তালিকা নয়।"
          },
          {
            "en": "Ibn Kathir brings the same report from another source and adds a note. It has also been narrated as Abu ad-Darda's own words, he says, and al-Bukhari cites it in that form, without a full chain. Allah knows best, he writes, and leaves it there. At-Tabari has a similar report from Munib ibn 'Abdullah al-Azdi, from his father, and al-Qurtubi and Ibn Kathir mention one from Ibn 'Umar (RA). Neither comes with a grading, so they are only noted.",
            "bn": "ইবন কাসীর একই বর্ণনা আনেন অন্য এক উৎস থেকে, সঙ্গে একটা কথা যোগ করেন। এটি আবুদ দারদার নিজের কথা হিসেবেও বর্ণিত হয়েছে, আর বুখারী পূর্ণ সনদ ছাড়া সেভাবেই এটি উল্লেখ করেছেন। তারপর তিনি লেখেন, আল্লাহই ভালো জানেন, এবং সেখানেই থামেন। কাছাকাছি একটি বর্ণনা তাবারী এনেছেন মুনীব ইবন আবদুল্লাহ আল-আযদী থেকে, তাঁর পিতার সূত্রে। ইবন উমার (রাঃ) থেকে আরেকটির উল্লেখ করেছেন কুরতুবী ও ইবন কাসীর। কোনোটির সঙ্গেই মান বলা নেই, তাই শুধু উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Raised, Lowered, Born, Buried",
          "bn": "ওঠা, নামা, জন্ম, কবর"
        },
        "p": [
          {
            "en": "The lists of 'Ubayd ibn 'Umayr, Mujahid and Qatada are told in the articles on 55:26 and 55:30. Others can be added. 'Amr ibn Maymun, in al-Qurtubi, says He gives death to one who is living, settles in the wombs what He wills, honours one who was lowly and humbles one who was mighty. As-Sa'di's list begins with the poor made rich and the broken mended. Al-Baghawi passes on, without a name, a picture of three armies setting out every day and night: from fathers to wombs, from wombs to the world, and from the world to the graves. Then all travel on to Allah.",
            "bn": "উবাইদ ইবন উমাইর, মুজাহিদ ও কাতাদার তালিকা আছে ৫৫:২৬ ও ৫৫:৩০ আয়াতের প্রবন্ধে। আরও কিছু যোগ করা যায়। কুরতুবীর কিতাবে আমর ইবন মাইমুন বলেন, তিনি জীবিতকে মৃত্যু দেন, যা চান গর্ভে স্থির রাখেন, হীনকে সম্মান দেন, প্রতাপশালীকে নিচু করেন। সা'দীর তালিকা শুরু হয় গরিবকে সচ্ছল করা আর ভাঙা মানুষকে জোড়া লাগানো দিয়ে। বাগাভী কারও নাম না নিয়ে একটা ছবি আনেন। প্রতি দিনে-রাতে তিনটি বাহিনী রওনা হয়: একটি পিতাদের থেকে মায়েদের গর্ভে, একটি গর্ভ থেকে দুনিয়ায়, একটি দুনিয়া থেকে কবরে। তারপর সবাই মিলে চলে আল্লাহর দিকে।"
          },
          {
            "en": "Raising and lowering stand in several of these lists, and they are easily misused. The texts say what Allah does. They do not tell us why one particular person lost his health, his money or his post. A neighbour's fall is no proof that he is worthless, and our own rise is no proof that we are approved. The verse describes the One who is asked, and it licenses nothing against any living person or community.",
            "bn": "ওপরে তোলা আর নিচে নামানোর কথা এসব তালিকার কয়েকটিতে আছে, আর এর ভুল ব্যবহার খুব সহজ। আল্লাহ কী করেন, বর্ণনাগুলো সেটা বলে। নির্দিষ্ট একজন মানুষ কেন তার স্বাস্থ্য, টাকা বা পদ হারাল, তা বলে না। প্রতিবেশীর পড়ে যাওয়া প্রমাণ করে না যে সে তুচ্ছ। আমাদের উঠে যাওয়াও প্রমাণ করে না যে আল্লাহ আমাদের উপর খুশি। যাঁর কাছে সবাই চায়, আয়াতটি তাঁর কথা বলছে। জীবিত কোনো মানুষ বা সমাজের বিরুদ্ধে কিছু করার অনুমতি এতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Shown, Not Begun",
          "bn": "প্রকাশ করেন, শুরু নয়"
        },
        "p": [
          {
            "en": "If everything was decreed long ago, what is left to happen every day? Al-Qurtubi tells how 'Abdullah ibn Tahir put this to al-Husayn ibn al-Fadl, as one of three verses that puzzled him. Every day He is about some matter, he said, yet it is established that the Pen has dried with all that will be until the Day of Resurrection. The answer is one line, built on two verbs that sound alike, yubdiha and yabtadiha. They are matters He brings to light, not matters He begins.",
            "bn": "সবকিছু যদি বহু আগেই নির্ধারিত হয়ে থাকে, তাহলে প্রতিদিন নতুন করে কী ঘটে? কুরতুবী বলেন, আবদুল্লাহ ইবন তাহির প্রশ্নটা করেছিলেন হুসাইন ইবনুল ফাদলকে। তিনটি আয়াত তাঁকে ভাবনায় ফেলেছিল, এটি তার একটি। তিনি বললেন, প্রতিদিন তিনি কোনো না কোনো কাজে আছেন, অথচ এ কথা তো প্রতিষ্ঠিত যে কিয়ামত পর্যন্ত যা হবে তা লিখে কলম শুকিয়ে গেছে। জবাব এল এক লাইনে, কাছাকাছি উচ্চারণের দুটি ক্রিয়া দিয়ে, ইউবদীহা আর ইয়াবতাদীহা। এগুলো এমন কাজ যা তিনি প্রকাশ করেন, এমন নয় যা তিনি নতুন করে শুরু করেন।"
          },
          {
            "en": "As-Sa'di says it at more length. These matters are His decrees and His arranging, settled in eternity, and He goes on carrying them out at the times His wisdom requires. On this account the newness is on our side. Nothing is added to what He knows, and no matter, as-Sa'di writes, keeps Him from another; the article on 55:31 takes that up. A shorter phrase carries the same thought: His matter is driving what is decreed to its appointed times. Al-Qurtubi has it from al-Kalbi, al-Baghawi from al-Husayn ibn al-Fadl.",
            "bn": "সা'দী কথাটা আরও খুলে বলেন। এসব কাজ হলো তাঁর তাকদীর ও তাঁর ব্যবস্থাপনা, যা তিনি অনাদিকালেই স্থির করে রেখেছেন। তাঁর হিকমত যে সময়টা চায়, ঠিক সে সময়ে তিনি তা কার্যকর করে চলেছেন। এ হিসাবে নতুন যা, তা শুধু আমাদের কাছে নতুন। তাঁর জ্ঞানে কিছু যোগ হয় না। আর সা'দীর ভাষায়, এক কাজ তাঁকে আরেক কাজ থেকে ব্যস্ত রাখে না। সে কথা আছে ৫৫:৩১ আয়াতের প্রবন্ধে। একই ভাবনা আছে আরও ছোট এক কথায়: তাঁর কাজ হলো নির্ধারিত বিষয়গুলোকে তাদের নির্দিষ্ট সময়ের দিকে চালিয়ে নেওয়া। কুরতুবী কথাটা এনেছেন কালবীর নামে, বাগাভী হুসাইন ইবনুল ফাদলের নামে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Days, or Every Day",
          "bn": "দুই দিন, নাকি প্রতিদিন"
        },
        "p": [
          {
            "en": "How long is every day? Sufyan ibn 'Uyayna, in al-Baghawi, counts two: all of time, with Allah, is two days, the length of this world and the Day of Resurrection. His matter in the first is command and prohibition, giving life and death, giving and withholding; in the second it is recompense and reckoning, reward and punishment. Al-Qurtubi has nearly the same from Ibn Bahr, who adds that His matter in this world is trial and testing. Then he records another view, that the verse tells of His matter on each of the days of this world, and he calls that the apparent meaning.",
            "bn": "প্রতিদিন বলতে কতটা সময়? বাগাভীর কিতাবে সুফইয়ান ইবন উয়াইনা গোনেন দুই দিন। আল্লাহর কাছে পুরো কালটাই দুই দিন, একটি এই দুনিয়ার পুরো মেয়াদ, অন্যটি কিয়ামতের দিন। প্রথম দিনে তাঁর কাজ আদেশ ও নিষেধ, জীবন ও মৃত্যু দেওয়া, দান করা ও আটকে রাখা। দ্বিতীয় দিনে প্রতিদান ও হিসাব, সওয়াব ও শাস্তি। কুরতুবী প্রায় একই কথা আনেন ইবন বাহর থেকে, তিনি যোগ করেন, এই দুনিয়ায় তাঁর কাজ হলো পরীক্ষা করা ও যাচাই করা। এরপর কুরতুবী আরেকটি মত লেখেন: দুনিয়ার দিনগুলোর প্রতিটিতে তাঁর কাজের খবর দেওয়াই আয়াতের উদ্দেশ্য। এটিকেই তিনি বলেন প্রকাশ্য অর্থ।"
          },
          {
            "en": "Al-Baghawi also has a line from Muqatil that makes the verse a reply to people who said that Allah decrees nothing on Saturday. He gives no chain for it here, and none of the other commentaries read for this verse repeats it, so it is passed on only as a report. It settles no occasion of revelation, and it is no ground for holding anything against any community. The words stand without it: every day leaves no day out.",
            "bn": "বাগাভী মুকাতিলের একটি কথাও এনেছেন। সে কথামতো আয়াতটি এমন কিছু লোকের জবাব, যারা বলেছিল আল্লাহ শনিবারে কোনো ফয়সালা করেন না। এখানে তিনি এর কোনো সনদ দেননি, আর এ আয়াতের জন্য পড়া অন্য কোনো তাফসীরে কথাটা নেই। তাই এটি শুধু একটি বর্ণনা হিসেবেই থাকল। এ দিয়ে নাযিলের কারণ সাব্যস্ত হয় না, কোনো সম্প্রদায়ের বিরুদ্ধে কিছু ধরে রাখারও সুযোগ নেই। এটি ছাড়াই আয়াতের কথা পূর্ণ: প্রতিদিন মানে একটা দিনও বাদ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Vizier and the Servant",
          "bn": "উজির আর তাঁর খাদেম"
        },
        "p": [
          {
            "en": "Al-Qurtubi tells a story, with no names and no chain. A ruler asked his vizier what this verse means. The vizier did not know, asked for time until the next day and went home downcast. What is your matter? asked a servant of his, using the verse's own word, and he offered to explain it to the ruler himself. His matter, he told him, is that He makes the night enter the day and the day enter the night, brings the living out of the dead and the dead out of the living, heals the sick, and makes the rich poor and the poor rich.",
            "bn": "কুরতুবী একটা গল্প বলেন, কারও নাম নেই, সনদও নেই। এক শাসক তাঁর উজিরকে জিজ্ঞেস করলেন, এ আয়াতের মানে কী? উজির জানতেন না। পরদিন পর্যন্ত সময় চেয়ে মন খারাপ করে বাড়ি ফিরলেন। তাঁর এক খাদেম জিজ্ঞেস করল, আপনার শান কী? মানে, কী হয়েছে আপনার? আয়াতের শব্দটাই তার মুখে। শুনে সে বলল, শাসককে সে নিজেই বুঝিয়ে দেবে। সে গিয়ে বলল, তাঁর শান এই যে তিনি রাতকে দিনে ঢোকান আর দিনকে রাতে, মৃত থেকে জীবিতকে বের করেন আর জীবিত থেকে মৃতকে, অসুস্থকে সুস্থ করেন, ধনীকে গরিব করেন আর গরিবকে ধনী।"
          },
          {
            "en": "You have relieved me, said the ruler, may Allah relieve you. He ordered the vizier's robes to be taken off and put on the servant. And the servant said: my master, this is among Allah's matters. He had just finished describing how the low are raised, and now it was happening to him, and he named Him who did it while the robes were still new. A story proves nothing about the verse, but it can show what recognising it looks like.",
            "bn": "শাসক বললেন, তুমি আমার দুশ্চিন্তা দূর করলে, আল্লাহ তোমার দুশ্চিন্তা দূর করুন। তিনি হুকুম দিলেন, উজিরের পোশাক খুলে খাদেমকে পরানো হোক। খাদেম তখন বলল, হে আমার মনিব, এ তো আল্লাহরই শান। নিচের মানুষ কীভাবে উপরে ওঠে, এইমাত্র সে তা বলে শেষ করেছে, আর এখন সেটা ঘটছে তার নিজের জীবনে। নতুন পোশাক গায়ে উঠতেই সে তাঁর নাম নিল, যিনি আসলে এটা করলেন। এমন গল্প দিয়ে আয়াতের কোনো অর্থ প্রমাণ হয় না। তবে আয়াতটিকে জীবনে চিনতে পারা কেমন, তা দেখা যায়।"
          },
          {
            "en": "Al-Baghawi closes with Abu Sulayman ad-Darani's words on this verse: every day He has a new kindness for the servants. That suggests a small practice. In the morning, ask Him for one thing by name, with the tongue and not only by your state. In the evening, look for the kindness that came, whether or not it was the one you asked for. And if the day took something from you, bring Him that as well.",
            "bn": "বাগাভী শেষ করেন এ আয়াত নিয়ে আবু সুলাইমান দারানীর কথা দিয়ে: প্রতিদিন বান্দাদের জন্য তাঁর নতুন এক অনুগ্রহ আছে। এখান থেকে ছোট একটা অভ্যাস গড়া যায়। সকালে একটা জিনিস নাম ধরে তাঁর কাছে চান, শুধু অবস্থা দিয়ে নয়, মুখ ফুটে। সন্ধ্যায় খুঁজে দেখুন কোন অনুগ্রহটা এল, যা চেয়েছিলেন সেটাই হোক বা অন্য কিছু। আর দিনটা যদি আপনার কাছ থেকে কিছু নিয়ে গিয়ে থাকে, সেটাও তাঁর কাছেই নিয়ে যান।"
          }
        ]
      }
    ]
  },
  "55:30": {
    "sections": [
      {
        "h": {
          "en": "The Eighth Time of Asking",
          "bn": "অষ্টমবারের প্রশ্ন"
        },
        "p": [
          {
            "en": "Fa-bi-ayyi ala'i rabbikuma tukadhdhiban: so which of the favours of your Lord will you two deny? Counted in the Arabic text, these four words stand as a whole verse thirty-one times in Surah ar-Rahman, and this is the eighth. The first, at 55:13, has its own article, which sets out what ala' means, why the verb is dual and why jinn and mankind are the two addressed. None of that is repeated here. This article asks a narrower question: what has the eighth asking just been asked about?",
            "bn": "ফাবিআইয়ি আলা-ই রাব্বিকুমা তুকাযযিবান: তাহলে তোমাদের রবের কোন নিয়ামতকে তোমরা দুজন অস্বীকার করবে? আরবি পাঠে গুনলে দেখা যায়, এই চারটি শব্দ সূরা আর-রহমানে পুরো একটি আয়াত হয়ে এসেছে একত্রিশবার। এটি তার অষ্টম। প্রথমটি ৫৫:১৩ আয়াতে, তার আলাদা প্রবন্ধ আছে। আলা শব্দের অর্থ, ক্রিয়াটি কেন দ্বিবচন, আর কেন জিন ও মানুষ এখানে দুই শ্রোতা, সে আলোচনা সেখানেই হয়েছে। এখানে তার পুনরাবৃত্তি নেই। এ প্রবন্ধের প্রশ্ন আরও ছোট: অষ্টমবার প্রশ্নটা ঠিক কোন কথার পরে এল?"
          },
          {
            "en": "The answer is a short passage. At 55:26 and 55:27, everyone upon the earth is perishing, and the Face of your Lord remains, Owner of Majesty and Honour; the refrain follows at 55:28. At 55:29, whoever is in the heavens and the earth asks of Him, and every day He is about some affair; then comes this verse. At 55:31 the surah turns to a warning: We shall attend to you, O two weighty kinds. The eighth asking stands between what He does every day and the reckoning that is coming.",
            "bn": "জবাব আছে ছোট্ট একটি অংশে। ৫৫:২৬ ও ৫৫:২৭ আয়াতে বলা হয়েছে, পৃথিবীর উপরে যারা আছে সবাই মিটে যাবে, আর থেকে যাবে আপনার রবের চেহারা, যিনি মহিমা ও সম্মানের অধিকারী। তার পরেই ৫৫:২৮ আয়াতে এই প্রশ্ন। তারপর ৫৫:২৯ আয়াত: আসমান ও জমিনে যে-ই আছে, তাঁর কাছেই চায়, আর প্রতিদিন তিনি কোনো না কোনো কাজে আছেন। এর পরেই আমাদের আয়াত। ৫৫:৩১ আয়াতে সূরা মোড় নেয় সতর্কবাণীর দিকে: হে দুই ভারী জাতি, শিগগিরই আমি তোমাদের দিকে মন দেব। অষ্টম প্রশ্নটা তাই দাঁড়িয়ে আছে দুইয়ের মাঝখানে। একদিকে তিনি প্রতিদিন যা করছেন, অন্যদিকে সামনে আসা হিসাবের দিন।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Lengthens His Gloss",
          "bn": "তাবারীর ব্যাখ্যা এবার লম্বা"
        },
        "p": [
          {
            "en": "At-Tabari's gloss on most of these refrains is a single line. At 55:16 he writes: which favour of your Lord, O two weighty kinds, from among these favours, do you two deny? At 55:28, straight after the passing of everyone on the earth, his wording is almost the same, with favours in the plural. At this verse he lengthens it, and the words he adds point back to the verse just before, about the One who is asked by all and is about some affair every day.",
            "bn": "এই প্রশ্নের বেশিরভাগ জায়গায় তাবারীর ব্যাখ্যা এক লাইনের। ৫৫:১৬ আয়াতে তিনি লেখেন: হে দুই ভারী জাতি, এই নিয়ামতগুলোর মধ্যে তোমাদের রবের কোন নিয়ামতকে তোমরা দুজন অস্বীকার করবে? ৫৫:২৮ আয়াতে, পৃথিবীর সবার মিটে যাওয়ার কথার ঠিক পরে, তাঁর ভাষা প্রায় একই, শুধু নিয়ামত শব্দটা বহুবচনে। কিন্তু এই আয়াতে এসে তিনি ব্যাখ্যাটা লম্বা করেন। যে কথাগুলো তিনি যোগ করেন, সেগুলো ইশারা করে ঠিক আগের আয়াতের দিকে, যেখানে সবাই তাঁর কাছে চায় আর তিনি প্রতিদিন কোনো না কোনো কাজে থাকেন।"
          },
          {
            "en": "His gloss runs: which of your Lord's favours, O company of jinn and mankind, do you two deny, the favours He has bestowed on you in directing you to your interests, and in His turning you about, which He knows better than you do, in what is most beneficial for you? Two verbal nouns carry the sentence: sarf, a directing, and taqlib, a turning about. Both describe something Allah keeps doing to the listener over time, rather than something handed over once and left in the hand.",
            "bn": "তাঁর ব্যাখ্যাটা এরকম: হে জিন ও মানুষের দল, তোমাদের রবের কোন নিয়ামত তোমরা দুজন অস্বীকার করবে? সেই নিয়ামত, যা তিনি তোমাদের দিয়েছেন তোমাদেরকে তোমাদের কল্যাণের পথে চালিয়ে, আর তোমাদের ঘুরিয়ে-ফিরিয়ে সেদিকে নিয়ে, যা তোমাদের জন্য সবচেয়ে উপকারী, যে বিষয়ে তিনি তোমাদের চেয়ে বেশি জানেন। বাক্যটার ভার বহন করছে দুটি শব্দ: সারফ, অর্থাৎ কোনো দিকে চালিয়ে নেওয়া, আর তাকলীব, অর্থাৎ ঘুরিয়ে-ফিরিয়ে দেওয়া। দুটোই এমন কাজ, যা আল্লাহ সময় ধরে শ্রোতার সঙ্গে করেই চলেছেন। একবার হাতে তুলে দিয়ে রেখে দেওয়া কোনো জিনিস নয়।"
          },
          {
            "en": "At-Tabari does not list the turnings in this gloss. His own comment on 55:29, the verse before, does: every day He is about the affairs of His creation, relieving the distress of one in distress, raising some people and lowering others. Read beside that, the eighth refrain gathers the raising and the lowering alike into its question. The clause that holds them together is his: what He knows better than you do. On that reading, the listener is not asked to rule on each turning, only not to deny the One who turns it towards benefit.",
            "bn": "এই ব্যাখ্যায় তাবারী মোড়গুলোর তালিকা দেন না। তালিকা আছে আগের আয়াত ৫৫:২৯-এ তাঁর নিজের আলোচনায়: প্রতিদিন তিনি তাঁর সৃষ্টির নানা কাজে আছেন। বিপদগ্রস্তের বিপদ দূর করেন, এক দলকে উঁচুতে তোলেন, আরেক দলকে নিচে নামান। সে কথার পাশে রেখে পড়লে অষ্টম প্রশ্নটা তোলা আর নামানো দুটোকেই নিজের ভেতরে টেনে নেয়। দুটোকে এক সুতোয় বাঁধে তাবারীরই একটি কথা: যা তিনি তোমাদের চেয়ে বেশি জানেন। এই পাঠে শ্রোতাকে প্রতিটি মোড়ের বিচার করতে বলা হচ্ছে না। বলা হচ্ছে শুধু এটুকু, যিনি মোড় ঘুরিয়ে উপকারের দিকে নেন, তাঁকে অস্বীকার কোরো না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Affairs of Each Day",
          "bn": "প্রতিদিনের কাজগুলো"
        },
        "p": [
          {
            "en": "Ibn Kathir, whose commentary the abridged English groups from 55:26 to this verse, reads 55:29 as a statement that Allah has no need of anything besides Him, while creation needs Him at every moment; they ask of Him, he says, with the tongue of their state and the tongue of their speech. Ma'arif al-Qur'an, which groups 55:29 with this verse, spells out the need. Those on earth ask for provision, health and comfort here, and for forgiveness, mercy and Paradise hereafter. Those in the heavens neither eat nor drink, but they too need His mercy and grace.",
            "bn": "সংক্ষিপ্ত ইংরেজি সংস্করণ ইবন কাসীরের আলোচনাকে ৫৫:২৬ থেকে এই আয়াত পর্যন্ত এক দলে রেখেছে। তিনি ৫৫:২৯ আয়াতকে পড়েন এভাবে: আল্লাহর নিজের ছাড়া আর কিছুর প্রয়োজন নেই, অথচ সৃষ্টির প্রতিটি মুহূর্তে তাঁকে প্রয়োজন। তারা তাঁর কাছে চায়, তিনি বলেন, অবস্থার ভাষায় আর মুখের ভাষায়। মাআরিফুল কুরআন ৫৫:২৯ আয়াতকে এই আয়াতের সঙ্গে একসাথে রেখেছে, আর প্রয়োজনটা খুলে বলেছে। জমিনের বাসিন্দারা দুনিয়াতে চায় রিজিক, সুস্থতা, আরাম। আখিরাতে চায় মাগফিরাত, রহমত আর জান্নাত। আসমানের বাসিন্দারা খায় না, পানও করে না, তবু তাঁর রহমত আর অনুগ্রহ তাদেরও দরকার।"
          },
          {
            "en": "What are the affairs? Ibn Kathir gathers early answers. Qatada said the people of the heavens and the earth are never free of need of Him: He gives life to one and death to another, nurtures the small and frees the captive, and He is where the needs of the righteous end, their cry for help and the end of their complaint. From Mujahid, through Ibn Abi Najih: every day He answers a caller, removes a distress, answers one in dire need and forgives a sin. Ma'arif's own list adds that He makes some ill and cures others, and makes the grieving smile.",
            "bn": "সেই কাজগুলো কী? ইবন কাসীর আগের যুগের কয়েকটি জবাব একসাথে আনেন। কাতাদা বলেছেন, আসমান ও জমিনের কেউই তাঁর থেকে বেপরোয়া নয়। তিনি একজনকে জীবন দেন, আরেকজনকে মৃত্যু, ছোটকে লালন করেন, বন্দিকে মুক্ত করেন। নেক বান্দাদের সব প্রয়োজন গিয়ে শেষ হয় তাঁর কাছে, তিনিই তাদের ফরিয়াদ শোনার জায়গা, তাদের সব অভিযোগের শেষ ঠিকানা। ইবন আবী নাজীহের সূত্রে মুজাহিদ বলেছেন: প্রতিদিন তিনি কোনো ডাকে সাড়া দেন, কোনো বিপদ সরান, কোনো নিরুপায়ের ডাকে সাড়া দেন, কোনো গুনাহ মাফ করেন। মাআরিফুল কুরআনের নিজের তালিকায় আরও আছে: তিনি কাউকে অসুস্থ করেন, কাউকে সারিয়ে তোলেন, দুঃখী মুখে হাসি ফোটান।"
          },
          {
            "en": "Ma'arif notes that the grammar of 55:29 allows two readings. Every day may attach to the verb before it: they ask of Him every day. Others attach it to the clause after it: every day He is about some affair, and Ma'arif's translation, following Maulana Thanawi, takes this second reading. Day, it adds, means time in general rather than the day of the calendar. Then it asks a question of its own. Every creature has countless needs, so who besides the Absolutely Powerful Being, the Lord of Majesty, could answer them every moment?",
            "bn": "মাআরিফুল কুরআন জানায়, ৫৫:২৯ আয়াতের ব্যাকরণে দুটি পাঠ সম্ভব। প্রতিদিন কথাটা আগের ক্রিয়ার সঙ্গে যুক্ত হতে পারে: তারা প্রতিদিন তাঁর কাছে চায়। অন্য তাফসীরকারেরা একে যুক্ত করেছেন পরের বাক্যের সঙ্গে: প্রতিদিন তিনি কোনো না কোনো কাজে আছেন। মাআরিফের অনুবাদ মাওলানা থানভীর অনুসরণে এই দ্বিতীয় পাঠটাই নিয়েছে। আরও বলা হয়েছে, এখানে দিন মানে ক্যালেন্ডারের একটি দিন নয়, বরং সময় সাধারণভাবে। তারপর মাআরিফ নিজেই একটা প্রশ্ন তোলে। প্রত্যেক সৃষ্টির প্রয়োজন অগণিত। তাহলে মহাপরাক্রমশালী, মহিমার অধিপতি ছাড়া আর কে আছে, যে প্রতিটি মুহূর্তে সেসব প্রয়োজনে সাড়া দিতে পারে?"
          }
        ]
      },
      {
        "h": {
          "en": "Two Refrains, One Verse Apart",
          "bn": "এক আয়াতের ব্যবধানে দুই প্রশ্ন"
        },
        "p": [
          {
            "en": "The refrains at 55:28 and 55:30 stand only one verse apart, and from 55:28 the question returns at every second verse as far as 55:42. The first of this pair follows the passing of everyone on the earth and the remaining of the Face of your Lord. How an ending can be counted among the favours is taken up in the article on 55:26 and 55:27, with al-Qurtubi's answers and Ibn Kathir's reading of the sequence, and the Face is left there in the commentators' own terms. This article does not reopen either question.",
            "bn": "৫৫:২৮ আর ৫৫:৩০, দুটি প্রশ্নের মাঝে মাত্র একটি আয়াত। ৫৫:২৮ থেকে শুরু করে ৫৫:৪২ পর্যন্ত প্রশ্নটা ফিরে আসে প্রতি দ্বিতীয় আয়াতে। জোড়ার প্রথমটি আসে পৃথিবীর সবার মিটে যাওয়া আর আপনার রবের চেহারা থেকে যাওয়ার কথার পরে। মৃত্যু ও বিলয় কীভাবে নিয়ামতের হিসাবে আসে, সে আলোচনা আছে ৫৫:২৬ ও ৫৫:২৭ আয়াতের প্রবন্ধে, কুরতুবীর জবাব আর ইবন কাসীরের ক্রমবিন্যাসের পাঠসহ। চেহারার প্রসঙ্গও সেখানে তাফসীরকারদের নিজেদের ভাষাতেই রাখা হয়েছে। এ প্রবন্ধ সেই দুই প্রশ্ন আবার খোলে না।"
          },
          {
            "en": "The second of the pair follows a different kind of verse, and the abridged Ibn Kathir carries the reader from one to the other within a single comment. Only Allah's Honourable Face will remain, it says, because our Lord is the Ever Living who never dies; then, a few lines on, He is rich and free of all wants, and all creatures stand in need of Him in every condition, willingly or unwillingly. The One who remains is also the One who gives now. The refrain at 55:28 comes after the first of these, and the refrain here after the second.",
            "bn": "জোড়ার দ্বিতীয়টি আসে অন্য ধরনের এক আয়াতের পরে। ইবন কাসীরের সংক্ষিপ্ত সংস্করণ একই আলোচনার ভেতরে পাঠককে একটি থেকে অন্যটিতে নিয়ে যায়। সেখানে বলা হয়, শুধু আল্লাহর সম্মানিত চেহারা থেকে যাবে, কারণ আমাদের রব চিরঞ্জীব, তিনি কখনো মরেন না। কয়েক লাইন পরে বলা হয়, তিনি অভাবমুক্ত, কারও মুখাপেক্ষী নন, আর সব সৃষ্টি প্রতিটি অবস্থায় তাঁর মুখাপেক্ষী, ইচ্ছায় হোক বা অনিচ্ছায়। যিনি থেকে যান, তিনিই এখন দিয়ে চলেছেন। ৫৫:২৮ আয়াতের প্রশ্ন প্রথম কথাটির পরে, আর এখানকার প্রশ্ন দ্বিতীয়টির পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Favour or Power, Read Here",
          "bn": "নিয়ামত না কুদরত, এই আয়াতে"
        },
        "p": [
          {
            "en": "Al-Qurtubi's text under this verse is the general discussion he gives at the refrains, and it keeps two glosses of ala' side by side. Ala' means favours, an-ni'am, he says, and he calls this the saying of all the commentators. Then he records that Ibn Zayd took it as al-qudra, power, which al-Kalbi also said and Muhammad ibn Ali at-Tirmidhi chose: which power of your Lord do you two deny? The article on 55:13 sets out the two in full. Al-Qurtubi records both, and this article keeps both.",
            "bn": "এই আয়াতের নিচে কুরতুবীর যে লেখা, তা প্রশ্নটির জায়গাগুলোতে তাঁর সাধারণ আলোচনা। সেখানে আলা শব্দের দুটি ব্যাখ্যা তিনি পাশাপাশি রাখেন। আলা মানে নিয়ামত, তিনি বলেন, আর এটাকে বলেন সব মুফাসসিরের কথা। তারপর লেখেন, ইবন যায়দ এর অর্থ নিয়েছেন কুদরত, অর্থাৎ ক্ষমতা। কালবীও তা-ই বলেছেন, আর মুহাম্মাদ ইবন আলী তিরমিযী এটাই বেছে নিয়েছেন। তখন প্রশ্ন দাঁড়ায়: তোমাদের রবের কোন কুদরতকে তোমরা দুজন অস্বীকার করবে? দুটি মতের পুরো আলোচনা আছে ৫৫:১৩ আয়াতের প্রবন্ধে। কুরতুবী দুটোই লিখে রেখেছেন, এ প্রবন্ধও দুটোই রাখছে।"
          },
          {
            "en": "Placed after 55:29, either gloss has something to hold. As favours, the question asks about what at-Tabari names: the directing and the turning about towards what benefits. As power, it asks about Him who gives life and death, raises and lowers, every day. In al-Qurtubi's quotation, Muhammad ibn Ali at-Tirmidhi says that in every creation after a creation there is a power after a power. As-Sa'di, for his part, keeps to favours and names two kinds in a single line: favours of religion and favours of this world.",
            "bn": "৫৫:২৯ আয়াতের পরে রাখলে দুটি ব্যাখ্যারই ধরার মতো কিছু থাকে। নিয়ামত অর্থে প্রশ্নটা সেই জিনিস নিয়ে, যার নাম তাবারী নিয়েছেন: কল্যাণের পথে চালিয়ে নেওয়া আর ঘুরিয়ে-ফিরিয়ে উপকারের দিকে আনা। কুদরত অর্থে প্রশ্নটা তাঁকে নিয়ে, যিনি প্রতিদিন জীবন দেন, মৃত্যু দেন, তোলেন, নামান। কুরতুবীর উদ্ধৃতিতে মুহাম্মাদ ইবন আলী তিরমিযী বলেন, প্রতিটি সৃষ্টির পর আরেক সৃষ্টিতে থাকে কুদরতের পর আরেক কুদরত। সা'দী অবশ্য নিয়ামতের অর্থেই থাকেন, আর এক লাইনে দুই রকম নিয়ামতের নাম নেন: দ্বীনের নিয়ামত আর দুনিয়ার নিয়ামত।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Asked Puts a Question",
          "bn": "যাঁর কাছে চাওয়া, তাঁরই প্রশ্ন"
        },
        "p": [
          {
            "en": "Notice the order of the two verses. At 55:29, yas'aluhu: everyone in the heavens and the earth asks of Him. At 55:30, He whom they ask turns to two of those who ask and puts a question to them. The surah gives no pause between the asking and the question. Ma'arif's own question on 55:29, who besides Him could meet every need every moment, finds its partner here: if no one else could, which of His favours could be denied? The verses set the two side by side and leave the listener to answer.",
            "bn": "দুই আয়াতের ক্রমটা খেয়াল করুন। ৫৫:২৯ আয়াতে ইয়াসআলুহু: আসমান ও জমিনের সবাই তাঁর কাছে চায়। ৫৫:৩০ আয়াতে যাঁর কাছে সবাই চায়, তিনিই চাওয়াদের মধ্যে দুই জাতির দিকে ফিরে প্রশ্ন রাখেন। চাওয়া আর প্রশ্নের মাঝে সূরা কোনো বিরতি রাখে না। ৫৫:২৯ আয়াতে মাআরিফুল কুরআন যে প্রশ্ন তুলেছিল, প্রতিটি মুহূর্তে সব প্রয়োজন মেটানোর ক্ষমতা তিনি ছাড়া আর কার আছে, তার জোড়া মেলে এখানে। আর কারও যদি না থাকে, তবে তাঁর কোন নিয়ামত অস্বীকার করা যায়? আয়াত দুটি পাশাপাশি দাঁড়িয়ে জবাবটা শ্রোতার হাতে ছেড়ে দেয়।"
          },
          {
            "en": "What would denial look like after such a verse? In the explanation al-Qurtubi quotes from Muhammad ibn Ali at-Tirmidhi, the denial of the two kinds was that they set up, in these very things that came from His dominion and power, a partner who owns with Him and has power with Him. After 55:29 that reading comes close: a need is met, and the credit goes to someone or something else. The verse describes those it addresses and licenses nothing against any living person; each listener is asked it for himself.",
            "bn": "এমন আয়াতের পরে অস্বীকার দেখতে কেমন? কুরতুবী মুহাম্মাদ ইবন আলী তিরমিযীর যে ব্যাখ্যা উদ্ধৃত করেন, তাতে দুই জাতির অস্বীকার ছিল এই: তাঁর রাজত্ব ও কুদরত থেকে যা কিছু এসেছে, ঠিক সেসব জিনিসেই তারা তাঁর এমন শরিক দাঁড় করিয়েছিল, যে তাঁর সঙ্গে মালিক, তাঁর সঙ্গে ক্ষমতাবান। ৫৫:২৯ আয়াতের পরে এই পাঠটা খুব কাছে চলে আসে। প্রয়োজন মিটল, আর কৃতিত্ব গেল অন্য কারও বা অন্য কিছুর ঘরে। আয়াতটি যাদের সম্বোধন করছে তাদের বর্ণনা দেয় মাত্র। কোনো জীবিত মানুষের বিরুদ্ধে কিছু বলার অনুমতি দেয় না। প্রশ্নটা প্রত্যেক শ্রোতাকে করা হয় তার নিজের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Recited Within the Idolaters' Hearing",
          "bn": "মুশরিকদের কানের কাছে তিলাওয়াত"
        },
        "p": [
          {
            "en": "Ibn Kathir's comment under this refrain carries a report about the refrain itself. Imam Ahmad, he says, narrated it with a chain through Ibn Lahi'a, from Abu al-Aswad, from Urwa, that Asma' bint Abi Bakr (RA) said: I heard the Messenger of Allah ﷺ reciting while he prayed facing towards the Corner, before he proclaimed openly what he had been commanded, and the idolaters were listening: fa-bi-ayyi ala'i rabbikuma tukadhdhiban. Ibn Kathir attaches no grading to it, and it concerns the refrain in general, not this verse in particular.",
            "bn": "এই প্রশ্নের নিচে ইবন কাসীরের আলোচনায় প্রশ্নটি নিয়েই একটি বর্ণনা আছে। তিনি বলেন, ইমাম আহমাদ সনদসহ এটি বর্ণনা করেছেন ইবন লাহিআর সূত্রে, আবুল আসওয়াদ থেকে, তিনি উরওয়া থেকে। আসমা বিনত আবী বকর (রাঃ) বলেন: আমি রাসূলুল্লাহ ﷺ-কে রুকনের দিকে মুখ করে নামাযে তিলাওয়াত করতে শুনেছি। তখনো তিনি যা আদিষ্ট হয়েছিলেন তা প্রকাশ্যে ঘোষণা করেননি, আর মুশরিকরা কান পেতে শুনছিল: ফাবিআইয়ি আলা-ই রাব্বিকুমা তুকাযযিবান। ইবন কাসীর বর্ণনাটির কোনো মান উল্লেখ করেননি। আর এটি প্রশ্নটি নিয়ে সাধারণভাবে, বিশেষ করে এই আয়াত নিয়ে নয়।"
          },
          {
            "en": "Ibn Kathir closes the same comment with an answer to the refrain: we say as the jinn who believed said, O Allah, not any of Your favours, our Lord, do we deny; Yours is the praise. Ibn Abbas, he adds, would say: la bi-ayyiha ya rabb, not any of them, O Lord. The jinn's reply comes from the hadith of Jabir (RA) in Jami' at-Tirmidhi (3291), which at-Tirmidhi grades gharib; it is quoted in full in the article on 55:13. No commentary fetched for this verse attaches a sound hadith to 55:30 itself.",
            "bn": "একই আলোচনা ইবন কাসীর শেষ করেন প্রশ্নটির একটি জবাব দিয়ে: ঈমান আনা জিনরা যা বলেছিল, আমরাও তা-ই বলি। হে আল্লাহ, হে আমাদের রব, তোমার কোনো নিয়ামতকেই আমরা অস্বীকার করি না, সব প্রশংসা তোমারই। তিনি আরও জানান, ইবন আব্বাস (রাঃ) বলতেন: লা বিআইয়িহা ইয়া রব্ব, হে রব, কোনোটাকেই না। জিনদের এই জবাব এসেছে জামি তিরমিযীতে (৩২৯১) জাবির (রাঃ)-এর হাদীসে, যাকে তিরমিযী নিজে গারীব বলেছেন। হাদীসটির পুরো পাঠ আছে ৫৫:১৩ আয়াতের প্রবন্ধে। এই আয়াতের জন্য আনা কোনো তাফসীরে ৫৫:৩০ আয়াতের সঙ্গে নির্দিষ্টভাবে যুক্ত কোনো সহীহ হাদীস পাওয়া যায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Naming Yesterday's Turnings",
          "bn": "গতকালের মোড়গুলোর নাম"
        },
        "p": [
          {
            "en": "What the commentators draw out at this verse gives a way of listening to it. As-Sa'di's two kinds of favour, of religion and of this world, widen the count beyond money and health. At-Tabari's gloss adds the turnings, including those whose benefit the listener cannot yet see, since He knows better. The early lists in Ibn Kathir and Ma'arif supply the names: a caller answered, a distress removed, a sin forgiven, a sick person cured. A reader who reaches the refrain at 55:30 can stop on one such affair from the day just past and name it.",
            "bn": "এই আয়াতে তাফসীরকারেরা যা তুলে আনেন, তা আয়াতটা শোনার একটা পথ দেখায়। সা'দীর দুই রকম নিয়ামত, দ্বীনের আর দুনিয়ার, হিসাবটাকে টাকা-পয়সা আর সুস্থতার বাইরে নিয়ে যায়। তাবারীর ব্যাখ্যা এতে যোগ করে জীবনের মোড়গুলো, এমনকি সেগুলোও, যার উপকার শ্রোতা এখনো দেখতে পায় না, কারণ তিনিই ভালো জানেন। ইবন কাসীর ও মাআরিফুল কুরআনের তালিকা নামগুলো জুগিয়ে দেয়: কারও ডাকে সাড়া, কারও বিপদ দূর, কারও গুনাহ মাফ, কোনো রোগীর আরোগ্য। ৫৫:৩০ আয়াতে পৌঁছে পাঠক থামতে পারেন। পেরিয়ে আসা দিনটা থেকে এমন একটা কাজ বেছে নিয়ে তার নাম নিতে পারেন।"
          },
          {
            "en": "This is not a call to treat loss as if it were nothing, or to tell someone in grief that the grief is itself a gift; no commentary fetched for this verse says that. The claim is narrower. The verse before says He is about some affair every day, and this verse asks whether any of it will be denied. At-Tabari's clause, what He knows better than you do, leaves room for a turning that still hurts to be counted under His care, without pretending that it does not hurt.",
            "bn": "এর মানে এই নয় যে ক্ষতিকে কিছুই না বলে উড়িয়ে দিতে হবে। শোকে থাকা কাউকে এ কথা বলারও সুযোগ নেই যে তার শোকটাই একটা উপহার। এই আয়াতের জন্য আনা কোনো তাফসীর এমন কথা বলে না। দাবিটা এর চেয়ে ছোট। আগের আয়াত বলে, তিনি প্রতিদিন কোনো না কোনো কাজে আছেন, আর এই আয়াত জানতে চায়, তার কোনোটা কি অস্বীকার করা হবে? তাবারীর সেই কথা, যা তিনি তোমাদের চেয়ে বেশি জানেন, জায়গা রাখে এমন মোড়ের জন্যও, যা এখনো ব্যথা দেয়। সেটাকেও তাঁর তত্ত্বাবধানের হিসাবে ধরা যায়, ব্যথা নেই এমন ভান না করেই।"
          },
          {
            "en": "Then the surah moves on quickly. Two verses later, at 55:32, the same four words return, after a warning this time rather than a gift. The listener who has just named one of the day's affairs as a favour, and answered as the believing jinn answered, comes to that warning having already said what the surah asks to hear: not any of Your favours, our Lord, do we deny.",
            "bn": "তারপর সূরা দ্রুত এগিয়ে যায়। দুই আয়াত পরে, ৫৫:৩২ আয়াতে, একই চারটি শব্দ আবার ফিরে আসে, এবার কোনো দানের পরে নয়, এক সতর্কবাণীর পরে। যে শ্রোতা এইমাত্র দিনের একটি কাজকে নিয়ামত বলে চিনেছেন, আর ঈমান আনা জিনদের মতো জবাব দিয়েছেন, তিনি সেই সতর্কবাণীর কাছে পৌঁছান সূরা যে কথা শুনতে চায় তা আগেই বলে: হে আমাদের রব, তোমার কোনো নিয়ামতকেই আমরা অস্বীকার করি না।"
          }
        ]
      }
    ]
  },
  "55:31": {
    "sections": [
      {
        "h": {
          "en": "We Shall Attend to You",
          "bn": "এবার মন তোমাদের দিকে"
        },
        "p": [
          {
            "en": "Sa-nafrughu lakum ayyuha th-thaqalan: We shall attend to you, O two weighty kinds. The verse is four words in the Arabic, and this time the four words are not the refrain. The refrain stands on either side of it, at 55:30 and 55:32. In between, Allah speaks to jinn and mankind directly and tells them what lies ahead. At-Tabari and al-Qurtubi both call the verse a wa'id, a warning, and both add the word threat.",
            "bn": "সানাফরুগু লাকুম আইয়ুহাস সাকালান: হে দুই ভারী জাতি, আমি তোমাদের দিকে মন দেব। আরবিতে আয়াতে চারটি শব্দ, তবে এ চার শব্দ সূরার সেই ফিরে ফিরে আসা প্রশ্ন নয়। প্রশ্নটি আছে এর দুই পাশে, ৫৫:৩০ ও ৫৫:৩২ আয়াতে। মাঝখানে আল্লাহ জিন ও মানুষকে সরাসরি ডেকে জানিয়ে দিচ্ছেন সামনে কী আসছে। তাবারী ও কুরতুবী দুজনেই আয়াতটিকে বলেন ওয়াঈদ, অর্থাৎ সতর্কবাণী, আর দুজনেই এর সঙ্গে হুমকি শব্দটিও জুড়ে দেন।"
          },
          {
            "en": "Just before, at 55:29, everyone in the heavens and the earth asks of Him, and every day He is about some affair. There the creatures are spoken about; here they are spoken to. The dare of 55:33 and the flame of 55:35 follow, and each has its own article. This page stays with two words: the verb nafrughu, which raises a question the commentators take care to settle, and the name ath-thaqalan, for which they offer several reasons.",
            "bn": "একটু আগে, ৫৫:২৯ আয়াতে, আসমান ও জমিনের সবাই তাঁর কাছে চায়, আর প্রতিদিন তিনি কোনো না কোনো কাজে আছেন। সেখানে কথা সৃষ্টিকে নিয়ে, এখানে কথা সৃষ্টির সঙ্গে। এরপর আসবে ৫৫:৩৩ আয়াতের চ্যালেঞ্জ আর ৫৫:৩৫ আয়াতের আগুনের শিখা, সেগুলোর আলাদা প্রবন্ধ আছে। এ পাতা থাকবে দুটি শব্দ নিয়ে। একটি নাফরুগু ক্রিয়া, যা নিয়ে ওঠা একটা প্রশ্ন তাফসীরকারেরা যত্ন করে মিটিয়ে দেন। অন্যটি আস-সাকালান নামটি, যার কয়েকটি কারণ তাঁরা দেখান।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Keeps Him Busy",
          "bn": "কোনো কাজ তাঁকে আটকায় না"
        },
        "p": [
          {
            "en": "The verb belongs with faragh, being free of an occupation. Al-Qurtubi opens with its everyday use: I finished with the work, I made myself free for such a thing. Ma'arif al-Qur'an spells out what the word would tell us about a person: that something had been occupying him, and that he is now free of it. Neither, it says at once, applies to Allah, who is above both. Nothing occupies Him from attending to anything else, and He does not become free as human beings do.",
            "bn": "ক্রিয়াটির সম্পর্ক ফারাগ শব্দের সঙ্গে, যার মানে কাজ থেকে অবসর পাওয়া। কুরতুবী শুরু করেন রোজকার ব্যবহার দিয়ে: কাজটা শেষ করে অবসর পেলাম, অমুক কাজের জন্য নিজেকে খালি করলাম। মানুষের বেলায় শব্দটা কী বোঝায়, মাআরিফুল কুরআন তা খুলে বলে: এতক্ষণ সে কিছু একটা নিয়ে ব্যস্ত ছিল, এখন তা থেকে মুক্ত। সঙ্গে সঙ্গেই সে জানিয়ে দেয়, এর কোনোটাই আল্লাহর বেলায় খাটে না, তিনি দুটোরই ঊর্ধ্বে। কোনো কিছু তাঁকে অন্য কিছু থেকে ব্যস্ত রাখে না, আর মানুষের মতো তিনি অবসরও পান না।"
          },
          {
            "en": "None of the commentaries read here says otherwise. The report from Ibn 'Abbas (RA), through 'Ali ibn Abi Talha, in at-Tabari and Ibn Kathir, calls the verse a warning from Allah to the servants and adds that no occupation holds Allah. Al-Baghawi writes that freedom after work is not what is meant, since no affair distracts Allah from another. Al-Qurtubi says He has no work from which to become free. Ibn Kathir quotes al-Bukhari: nothing occupies Him from anything else. Whatever the verb means here, then, it does not mean that He was busy before.",
            "bn": "এখানে পড়া কোনো তাফসীরই এর উল্টো কিছু বলে না। আলী ইবন আবি তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর যে বর্ণনা তাবারী ও ইবন কাসীর আনেন, তাতে আয়াতটি বান্দাদের জন্য আল্লাহর সতর্কবাণী, আর আল্লাহর এমন কোনো ব্যস্ততা নেই যা তাঁকে ধরে রাখে। বাগাভী লেখেন, কাজ সেরে অবসর পাওয়া এখানে উদ্দেশ্য নয়, কারণ এক কাজ আল্লাহকে আরেক কাজ থেকে সরিয়ে রাখে না। কুরতুবী বলেন, তাঁর এমন কোনো কাজ নেই যা থেকে তাঁকে অবসর পেতে হবে। ইবন কাসীর বুখারীর কথা আনেন: কোনো কিছুই তাঁকে অন্য কিছু থেকে ব্যস্ত রাখে না। তাহলে ক্রিয়াটির মানে এখানে যা-ই হোক, তিনি আগে ব্যস্ত ছিলেন, এমন মানে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "I Will Find Time for You",
          "bn": "তোমার ব্যাপারটা দেখছি"
        },
        "p": [
          {
            "en": "What does it mean, then? The first answer is an idiom. At-Tabari compares it to the words of a man threatening another, when no work keeps him from the punishment: la-atafarraghanna laka, I will surely make time for you. The sense, he says, is: I will be in earnest about your case and punish you. Ibn Kathir's text calls the expression well known in the speech of the Arabs, said by someone who has nothing to occupy him, and explains it as: I will surely seize you while you are off your guard.",
            "bn": "তাহলে মানেটা কী? প্রথম জবাব, এটা আরবি বাগধারা। তাবারী তুলনা দেন এমন একজনের সঙ্গে, যে আরেকজনকে হুমকি দিচ্ছে, অথচ শাস্তি দিতে তাকে বাধা দেওয়ার মতো কোনো কাজ তার হাতে নেই। সে বলে, লাআতাফাররাগান্না লাকা, তোমার জন্য আমি সময় বের করবই। তাবারীর ভাষায় এর মানে: তোমার ব্যাপারে আমি এবার পুরোদমে লাগব, তোমাকে শাস্তি দেব। ইবন কাসীরের পাঠে আছে, আরবদের কথায় এ বাক্য পরিচিত। হাতে কোনো কাজ নেই, এমন লোকও এটা বলে, আর বোঝায়: তোমার অসতর্ক মুহূর্তেই তোমাকে ধরব।"
          },
          {
            "en": "Ibn 'Abbas and ad-Dahhak are the names given for this reading; ad-Dahhak's comment is the single word wa'id. At-Tabari adds another usage. People say to someone who had no work at all, you have freed yourself for me, meaning: you have taken this up and turned to it. So too the verse: We shall call you to account and take up your case, O mankind and jinn. Two short glosses sit beside his. Ibn Jurayj has: We shall give judgement for you. Al-Bukhari, in Ibn Kathir's Arabic, has: We shall call you to account.",
            "bn": "এ ব্যাখ্যার সঙ্গে নাম আসে ইবন আব্বাস ও দাহহাকের। দাহহাকের মন্তব্য একটিমাত্র শব্দ, ওয়াঈদ। তাবারী আরেকটা ব্যবহারও দেখান। যার হাতে আদৌ কোনো কাজ ছিল না, তাকেও লোকে বলে, তুমি দেখি আমার জন্য অবসর নিয়েছ। মানে, তুমি কাজটা ধরেছ, এদিকে মন দিয়েছ। আয়াতটিও তেমন: হে মানুষ ও জিন, আমি তোমাদের হিসাব নেব, তোমাদের ব্যাপার হাতে নেব। এর পাশে আছে দুটি ছোট ব্যাখ্যা। ইবন জুরাইজ বলেন, আমি তোমাদের ফয়সালা করে দেব। আর ইবন কাসীরের আরবি পাঠে বুখারীর কথা, আমি তোমাদের হিসাব নেব।"
          },
          {
            "en": "Qatada's words stand a little apart. On reciting the verse he said: dana mina llahi faraghun li-khalqih, a faragh from Allah for His creation has drawn near. At-Tabari and Ibn Kathir both report the saying, and neither unpacks it. It keeps the verse's own root and adds nearness. Whoever hears it is told that what the verse announces is on its way, and is left to think about how close it may be.",
            "bn": "কাতাদার কথাটা একটু আলাদা। আয়াতটি তিলাওয়াত করে তিনি বলেছিলেন, দানা মিনাল্লাহি ফারাগুন লিখালকিহ: আল্লাহর পক্ষ থেকে তাঁর সৃষ্টির জন্য এক ফারাগ কাছে এসে গেছে। তাবারী ও ইবন কাসীর দুজনেই কথাটা এনেছেন, কেউই ভেঙে বোঝাননি। আয়াতের মূল শব্দটা এতে থেকে গেছে, যোগ হয়েছে শুধু কাছে আসার কথা। যে শোনে সে জানতে পারে, আয়াতে যা বলা হচ্ছে তা আসছে। কত কাছে এসে গেছে, সে ভাবনা তার উপরেই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Left Alone, Then Turned To",
          "bn": "অবকাশের পর হিসাবের পালা"
        },
        "p": [
          {
            "en": "Al-Baghawi passes on a second view, from others he does not name: We shall turn to you after leaving you and granting you time, and take up your case. Al-Qurtubi comes close to it through the dictionary. Faragha, he says, can mean qasada, to make for something, so the sense is: We shall turn to repaying you, or to reckoning with you. He names al-Qutabi and al-Kisa'i among those who chose this. For him too it is a warning, like a man's threat: then I will make time for you.",
            "bn": "বাগাভী দ্বিতীয় একটি মত আনেন, যাঁদের মত তাঁদের নাম না নিয়ে: তোমাদের ছেড়ে রেখে, সময় দিয়ে, তারপর আমি তোমাদের দিকে ফিরব, তোমাদের ব্যাপার হাতে নেব। কুরতুবী এর কাছাকাছি পৌঁছান শব্দের অর্থ ধরে। তিনি বলেন, ফারাগা কখনো কাসাদা অর্থেও আসে, অর্থাৎ কোনো কিছুর দিকে এগোনো। তখন মানে দাঁড়ায়: আমি তোমাদের প্রতিদান দেওয়ার দিকে, কিংবা হিসাব নেওয়ার দিকে ফিরব। যাঁরা এ অর্থ বেছে নিয়েছেন, তাঁদের মধ্যে তিনি কুতাবী ও কিসাঈর নাম নেন। তাঁর কাছেও এটা সতর্কবাণী, যেমন কেউ হুমকি দিয়ে বলে, দাঁড়াও, তোমার জন্য সময় বের করছি।"
          },
          {
            "en": "A third view hears the verb as finishing something. Allah gave a promise to those who are mindful of Him and a threat to the wicked; then He said, in effect: We shall complete for you what We promised you, and bring each to it. Al-Qurtubi gives this from al-Hasan, Muqatil and Ibn Zayd. Al-Baghawi names the first two, and ends: so that is completed and finished with. At-Tabari closes his comment by allowing something like it as a possible sense, naming both the reward and the punishment that were promised.",
            "bn": "তৃতীয় মতে ক্রিয়াটির মানে কোনো কিছু শেষ করা। যারা আল্লাহকে ভয় করে চলে তাদের তিনি প্রতিশ্রুতি দিয়েছেন, আর পাপাচারীদের দিয়েছেন শাস্তির হুঁশিয়ারি। তারপর যেন বলছেন: তোমাদের যা বলেছিলাম তা পুরো করব, প্রত্যেককে তার পাওনায় পৌঁছে দেব। কুরতুবী এ মত আনেন হাসান, মুকাতিল ও ইবন যায়দ থেকে। বাগাভী প্রথম দুজনের নাম নেন, আর শেষে বলেন, এভাবে ব্যাপারটা পূর্ণ হবে, শেষ হবে। তাবারীও মন্তব্যের শেষে এর কাছাকাছি একটা অর্থকে সম্ভব বলে মেনে নেন, আর সেখানে প্রতিশ্রুত পুরস্কার ও শাস্তি দুটোরই উল্লেখ করেন।"
          },
          {
            "en": "These are not the same reading. One hears a threat in the form people use, one a turning after a time of being left alone, and one the completion of what was already promised. This page does not choose between them. Ma'arif al-Qur'an calls the verb a metaphor, of the kind used to show that a matter has someone's full attention; that description is its own, and is passed on here as its own. What waits at the end of each reading is the same: a reckoning, and what follows from it.",
            "bn": "তিনটি ব্যাখ্যা এক নয়। একটিতে শোনা যায় মানুষের চেনা ভাষায় হুমকি, একটিতে কিছুকাল ছেড়ে রাখার পর ফিরে তাকানো, আরেকটিতে আগের প্রতিশ্রুতি পূর্ণ হওয়া। এ পাতা কোনোটিকে বেছে নিচ্ছে না। মাআরিফুল কুরআন ক্রিয়াটিকে বলে রূপক, যেমন কথা দিয়ে মানুষ বোঝায় যে কোনো ব্যাপারে তার পুরো মনোযোগ আছে। এ বর্ণনা মাআরিফের নিজের, এখানে তার কথা হিসেবেই তুলে ধরা হলো। তবে প্রতিটি ব্যাখ্যার শেষে অপেক্ষা করছে একই জিনিস: হিসাব, আর হিসাবের ফল।"
          }
        ]
      },
      {
        "h": {
          "en": "Punishment and Reward Together",
          "bn": "শাস্তির পাশে পুরস্কারও"
        },
        "p": [
          {
            "en": "The warning has two ends. At-Tabari's paraphrase finishes with both: so We punish the people of disobedience and reward the people of obedience. The Muyassar closes on the same pair, after explaining the verb as attending to your reckoning and to your recompense for the deeds you did in the world. As-Sa'di, who takes this verse together with its refrain, has one line to the same effect about reckoning and recompense. None of the three keeps the verse for the guilty alone.",
            "bn": "সতর্কবাণীটির দুটি দিক আছে। তাবারী নিজের ভাষায় আয়াতটি বুঝিয়ে শেষ করেন দুটো দিয়েই: তাই আমি নাফরমানদের শাস্তি দেব, আর অনুগতদের পুরস্কার দেব। মুয়াসসারও থামে এই জোড়াতেই। তার আগে সে ক্রিয়াটির মানে করে, দুনিয়ায় তোমরা যা করেছ তার হিসাব ও প্রতিদানের দিকে মন দেওয়া। সা'দী এ আয়াত আর তার পরের প্রশ্নটিকে একসঙ্গে ধরেছেন। হিসাব ও প্রতিদান নিয়ে তাঁরও একটি লাইন, কথা একই। তিনজনের কেউই আয়াতটিকে শুধু অপরাধীদের জন্য তুলে রাখেননি।"
          },
          {
            "en": "At 55:32 the refrain asks its question again, and at-Tabari fits his gloss to the place. The favours he has in view there are Allah's reward for those who obey Him and His punishment of those who disobey Him. Why a warning can be counted a favour is told in the articles on 55:37 and 55:41. For 55:31 something smaller is enough. A person who did right when nobody noticed is hearing the same sentence as the one who did wrong, and for that person it is good news.",
            "bn": "৫৫:৩২ আয়াতে প্রশ্নটি আবার ফিরে আসে, আর তাবারী তাঁর ব্যাখ্যা মিলিয়ে নেন জায়গাটার সঙ্গে। সেখানে নিয়ামত বলতে তিনি ধরেন অনুগতদের জন্য আল্লাহর পুরস্কার, আর নাফরমানদের জন্য তাঁর শাস্তি। সতর্কবাণী কীভাবে নিয়ামত হয়, সে আলোচনা আছে ৫৫:৩৭ ও ৫৫:৪১ আয়াতের প্রবন্ধে। ৫৫:৩১ আয়াতের জন্য ছোট একটা কথাই যথেষ্ট। কেউ দেখেনি, তবু যে ঠিক কাজটা করেছে, সেও শুনছে একই বাক্য, যা শুনছে অন্যায়কারী। আর তার জন্য এটা সুখবর।"
          }
        ]
      },
      {
        "h": {
          "en": "The Day the Asking Ends",
          "bn": "চাওয়ার পালা যেদিন ফুরোবে"
        },
        "p": [
          {
            "en": "Why this verb, of all the words for judging? Al-Baghawi, after the view of Ibn 'Abbas and ad-Dahhak, remarks that speaking of faragh sits well here because sha'n, an affair, has just been mentioned, at 55:29. Every day He is about some affair; now He says He will attend to you. The earlier word prepares the ear for the later. What those daily affairs are is told in the article on 55:30 and is not repeated here.",
            "bn": "বিচার বোঝানোর এত শব্দ থাকতে এ ক্রিয়াটি কেন? ইবন আব্বাস ও দাহহাকের মত আনার পর বাগাভী বলেন, ফারাগের কথা এখানে মানিয়ে গেছে, কারণ একটু আগেই, ৫৫:২৯ আয়াতে, শা'ন অর্থাৎ কাজের কথা এসেছে। প্রতিদিন তিনি কোনো না কোনো কাজে আছেন, আর এখন বলছেন, তোমাদের দিকে মন দেবেন। আগের শব্দটা কানকে পরের শব্দের জন্য তৈরি করে রাখে। প্রতিদিনের সেই কাজগুলো কী, তা আছে ৫৫:৩০ আয়াতের প্রবন্ধে, এখানে আর বলা হলো না।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing Ruh, takes the link further. In 55:29 those on earth ask for provision, health, forgiveness and Paradise, and those in the heavens need His mercy. On the Day of Judgement, it says, all petitions, their acceptance and the acting on them will come to an end. One thing remains, the taking account of deeds and passing judgement with absolute justice. Read this way, 55:31 also tells the listener what time it is now. The asking of 55:29 has not ended yet.",
            "bn": "মাআরিফুল কুরআন রূহ-এর বরাতে যোগসূত্রটাকে আরও এগিয়ে নেয়। ৫৫:২৯ আয়াতে পৃথিবীর বাসিন্দারা চায় রিযিক, সুস্থতা, মাফ আর জান্নাত, আর আসমানের বাসিন্দাদের দরকার তাঁর রহমত। সে বলে, বিচারের দিনে সব আবেদন, আবেদন কবুল হওয়া আর সে অনুযায়ী দেওয়া, সবই শেষ হয়ে যাবে। থাকবে শুধু একটি কাজ: আমলের হিসাব নেওয়া আর পূর্ণ ইনসাফের সঙ্গে ফয়সালা করা। এভাবে পড়লে ৫৫:৩১ শ্রোতাকে এটাও বলে দেয় যে এখন কোন সময় চলছে। ৫৫:২৯ আয়াতের সেই চাওয়া এখনো শেষ হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "We Shall, or He Shall",
          "bn": "আমি, নাকি তিনি"
        },
        "p": [
          {
            "en": "Reciters differ on the opening letter. At-Tabari reports that most readers of Madina and Basra and some Makkans read sa-nafrughu with nun, We shall attend, while most readers of Kufa read sa-yafrughu with ya, He shall attend. Al-Baghawi and al-Qurtubi name Hamza and al-Kisa'i for the ya. Its reason is the run of the passage: 55:29 says they ask Him, not they ask Us, so one statement about Him follows another. Al-Baghawi adds two earlier examples, 55:24 and 55:27.",
            "bn": "প্রথম অক্ষরটি নিয়ে কারিদের পাঠে ভিন্নতা আছে। তাবারী জানান, মদীনা ও বসরার অধিকাংশ কারি আর মক্কার কেউ কেউ পড়েন নূন দিয়ে, সানাফরুগু, আমি মন দেব। কুফার অধিকাংশ কারি পড়েন ইয়া দিয়ে, সাইয়াফরুগু, তিনি মন দেবেন। ইয়া দিয়ে পড়ার ক্ষেত্রে বাগাভী ও কুরতুবী হামযা ও কিসাঈর নাম নেন। এর কারণ আগের কথার ধারা। ৫৫:২৯ আয়াতে আছে তারা তাঁর কাছে চায়, আমার কাছে চায় বলা হয়নি। তাই তাঁর সম্পর্কে একটি কথার পরে আসে আরেকটি কথা। বাগাভী আগের আরও দুটি উদাহরণ দেন, ৫৫:২৪ ও ৫৫:২৭।"
          },
          {
            "en": "At-Tabari does not rank them. Both, he says, are well-known readings, close in meaning, and whoever recites with either is right. A reader may still notice what each brings out, though this is a reader's remark and not the commentators'. With ya, the passage goes on describing Him whom all creatures ask. With nun, the description gives way and He speaks for Himself.",
            "bn": "তাবারী কোনোটিকে এগিয়ে রাখেন না। তিনি বলেন, দুটিই পরিচিত পাঠ, অর্থও কাছাকাছি, আর যে যেটিতেই পড়ুক, ঠিকই পড়ে। তবু কোন পাঠে কী ফুটে ওঠে, পাঠক তা খেয়াল করতে পারেন। এটুকু পাঠকের ভাবনা, তাফসীরকারদের কথা নয়। ইয়া দিয়ে পড়লে সেই সত্তার বর্ণনাই চলতে থাকে, যাঁর কাছে সবাই চায়। নূন দিয়ে পড়লে বর্ণনা থেমে যায়, আর তিনি নিজেই কথা বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Why They Are Called Weighty",
          "bn": "নামটা কেন ভারী"
        },
        "p": [
          {
            "en": "Ath-thaqalan is the dual of thaqal, a load or weight, and it means the jinn and mankind. Ibn Kathir supports this from hadith, where the word names the two kinds who do not hear a certain sound. It is used so in Sahih al-Bukhari (1338), in Anas's narration of the questioning in the grave, and the published English there has human beings and jinns. The scene is told in the article on 14:27, from the parallel narration in the same collection (1374). It is mentioned here for the meaning of the word only.",
            "bn": "আস-সাকালান হলো সাকাল শব্দের দ্বিবচন, সাকাল মানে বোঝা বা ভার। এখানে উদ্দেশ্য জিন ও মানুষ। ইবন কাসীর এর পক্ষে হাদীস থেকে প্রমাণ দেন, যেখানে শব্দটি এসেছে সেই দুই জাতির নাম হিসেবে যারা একটা বিশেষ আওয়াজ শুনতে পায় না। সহীহ বুখারীতে (১৩৩৮) কবরের প্রশ্ন নিয়ে আনাস (রাঃ)-এর বর্ণনায় শব্দটি এভাবেই আছে, আর প্রকাশিত ইংরেজি অনুবাদে সেখানে লেখা মানুষ ও জিন। দৃশ্যটি বলা আছে ১৪:২৭ আয়াতের প্রবন্ধে, একই সংকলনের কাছাকাছি আরেকটি বর্ণনা (১৩৭৪) থেকে। এখানে তার উল্লেখ শুধু শব্দের অর্থ বোঝাতে।"
          },
          {
            "en": "Why that name? Al-Qurtubi first says that their affair is great beside all else on the earth, because they are charged with duties. Next comes the reason al-Baghawi gives first: they are a weight upon the earth, alive and dead, as in 99:2, a thread followed in the article on 99:1. Some scholars of meanings, quoted by both, call anything of worth that people compete for a thaqal; al-Qurtubi's example is the ostrich egg, whose finder is glad of it. Ma'arif stands near this: the weightiest and most valuable beings on earth.",
            "bn": "এমন নাম কেন? কুরতুবীর প্রথম কথা, পৃথিবীর আর সবকিছুর তুলনায় এ দুইয়ের ব্যাপার অনেক বড়, কারণ তাদের উপর দায়িত্ব দেওয়া হয়েছে। এরপর যে কারণটি আসে, বাগাভী সেটিই আনেন সবার আগে: জীবিত হোক বা মৃত, তারা পৃথিবীর উপর ভার, যেমন আছে ৯৯:২ আয়াতে। সে আলোচনা ৯৯:১ আয়াতের প্রবন্ধে। দুজনেই আবার অর্থবিশারদদের কারও কারও কথা আনেন: যে দামি জিনিস পেতে মানুষ প্রতিযোগিতা করে, সেটাই সাকাল। কুরতুবীর উদাহরণ উটপাখির ডিম, যা পেলে মানুষ খুশি হয়। মাআরিফ এর কাছাকাছি: পৃথিবীর সবচেয়ে ওজনদার ও মূল্যবান সৃষ্টি তারাই।"
          },
          {
            "en": "Ja'far as-Sadiq's reason, carried by both al-Baghawi and al-Qurtubi, turns inward: the two are weighed down by sins. So the one name has been heard as rank, as pressure on the ground, as worth and as burden, and neither commentator argues for one against the rest. Al-Qurtubi also notices the grammar. Lakum, for you, is plural while ath-thaqalan is dual, because these are two groups and each of them is a multitude. He points to the plural verb of 55:33 for the same thing.",
            "bn": "জাফর আস-সাদিকের কারণটি বাগাভী ও কুরতুবী দুজনেই এনেছেন, আর সেটি তাকায় ভেতরের দিকে: এ দুই জাতি গুনাহের ভারে নুয়ে আছে। একই নামে তাহলে কেউ শুনেছেন মর্যাদা, কেউ মাটির উপর চাপ, কেউ মূল্য, কেউ বোঝা। চারটির মধ্যে কোনো একটির পক্ষে দুই তাফসীরকারের কেউ যুক্তি দাঁড় করাননি। কুরতুবী ব্যাকরণের একটা দিকও খেয়াল করেন। লাকুম, তোমাদের জন্য, বহুবচন, অথচ আস-সাকালান দ্বিবচন। কারণ দল দুটি, কিন্তু প্রতিটি দলে আছে অনেকে। একই ব্যাপার তিনি দেখান ৫৫:৩৩ আয়াতের বহুবচন ক্রিয়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Given Time Closes",
          "bn": "অবকাশ ফুরোনোর আগে"
        },
        "p": [
          {
            "en": "Al-Qurtubi ends by noting that this surah, with al-Ahqaf and al-Jinn, shows the jinn to be commanded and forbidden, rewarded and punished as humans are; the article on 72:28 has the like from as-Sa'di. So the verse addresses all jinn and all mankind. It singles out no people, licenses nothing against any living person or community, and leaves the reckoning with Allah, not with any reader. The hadith these commentaries quote here explain its words, not the verse as a whole, and they mention no occasion of revelation.",
            "bn": "কুরতুবী শেষে বলেন, এই সূরা, আল-আহকাফ আর আল-জিন মিলিয়ে দেখা যায়, মানুষের মতো জিনেরও আদেশ-নিষেধ আছে, পুরস্কার ও শাস্তি আছে। সা'দীর কাছ থেকে এমন কথা এসেছে ৭২:২৮ আয়াতের প্রবন্ধে। আয়াতটি তাই সব জিন আর সব মানুষকে ডাকে। কোনো জাতিকে আলাদা করে দেখায় না, জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতিও দেয় না। হিসাব নেওয়ার কাজ আল্লাহর, কোনো পাঠকের নয়। এ তাফসীরগুলো এখানে যে হাদীস আনে, তা আয়াতের শব্দ বোঝাতে, গোটা আয়াতের ব্যাখ্যা হিসেবে নয়। নাযিলের কোনো বিশেষ উপলক্ষের কথাও তারা বলে না।"
          },
          {
            "en": "The time al-Baghawi's second view speaks of, being left alone and given time, is the time we are living in. What will be looked at then can be put right now: something taken can be returned, a neglected prayer can be taken up again, and forgiveness can be asked for one particular wrong and not only for wrongs in general. The good that nobody saw needs no announcing. He has said that He will attend to it.",
            "bn": "বাগাভীর আনা দ্বিতীয় মতে যে সময়ের কথা আছে, ছেড়ে রাখা আর সুযোগ দেওয়ার সময়, আমরা এখন তার ভেতরেই আছি। সেদিন যা দেখা হবে, আজই তা শুধরে নেওয়া যায়। কারও জিনিস নিয়ে থাকলে ফিরিয়ে দেওয়া যায়, ছেড়ে দেওয়া নামায আবার ধরা যায়। শুধু সব গুনাহের জন্য নয়, নির্দিষ্ট একটা অন্যায়ের নাম করেও মাফ চাওয়া যায়। আর যে ভালো কাজ কেউ দেখেনি, তা কাউকে জানানোর দরকার নেই। তিনি তো বলেই দিয়েছেন, সেদিকে মন দেবেন।"
          }
        ]
      }
    ]
  },
  "55:33": {
    "sections": [
      {
        "h": {
          "en": "Sixteen Words and a Dare",
          "bn": "ষোলো শব্দের এক চ্যালেঞ্জ"
        },
        "p": [
          {
            "en": "Ya ma'shar al-jinni wal-insi in istata'tum an tanfudhu min aqtar as-samawati wal-ardi fa-nfudhu, la tanfudhuna illa bi-sultan: O company of jinn and humankind, if you are able to pass beyond the regions of the heavens and the earth, then pass; you will not pass except by authority. The verse is sixteen words in the Arabic. It comes after 55:31, where Allah says He will attend to the two weighty kinds, and after the refrain of 55:32. The refrain returns at once in 55:34, and the warning of 55:35 follows.",
            "bn": "ইয়া মা'শারাল জিন্নি ওয়াল ইনসি ইনিসতাতা'তুম আন তানফুযূ মিন আকতারিস সামাওয়াতি ওয়াল আরদি ফানফুযূ, লা তানফুযূনা ইল্লা বিসুলতান: হে জিন ও মানুষের দল! আকাশ ও পৃথিবীর সীমানা পেরিয়ে যেতে পারলে পেরিয়ে যাও। সুলতান ছাড়া তোমরা পেরোতে পারবে না। আরবিতে আয়াতটি ষোলো শব্দের। এর আগে আছে ৫৫:৩১, যেখানে আল্লাহ বলেন তিনি দুই ভারী সৃষ্টির দিকে মনোযোগ দেবেন, তারপর ৫৫:৩২-এর ধুয়া। ধুয়াটা আবার ফিরে আসে সঙ্গে সঙ্গে, ৫৫:৩৪-এ। তার পরেই ৫৫:৩৫-এর সতর্কবাণী।"
          },
          {
            "en": "Ma'arif al-Qur'an notices that 55:31 called the pair ath-thaqalan, while this verse spells them out as the company of jinn and humankind. It also offers a reason for naming the jinn first, and offers it with the word presumably: passing beyond the confines of heaven and earth would need great power, and Allah has given the jinn more power than humans in such matters. That suggestion is Ma'arif's alone. The flame and the nuhas belong to the article on 55:35; this one stays with the dare itself.",
            "bn": "মাআরিফুল কুরআন খেয়াল করেছে, ৫৫:৩১ আয়াতে দুই দলকে বলা হয়েছিল আস-সাকালান, আর এ আয়াতে নাম ধরে ডাকা হয়েছে জিন ও মানুষের দল বলে। জিনের নাম আগে কেন, তারও একটা কারণ সে দেখায়, তবে \"সম্ভবত\" শব্দ জুড়ে দিয়ে। আকাশ আর পৃথিবীর সীমা পেরোতে বিপুল শক্তি লাগবে, আর এ ধরনের ব্যাপারে আল্লাহ জিনকে মানুষের চেয়ে বেশি শক্তি দিয়েছেন। অনুমানটা কেবল মাআরিফের। আগুনের শিখা আর নুহাসের আলোচনা ৫৫:৩৫-এর প্রবন্ধে। এ প্রবন্ধ থাকবে চ্যালেঞ্জটা নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Edges, Exits and Incapacity",
          "bn": "কিনারা, বেরোনো আর অক্ষমতা"
        },
        "p": [
          {
            "en": "Tanfudhu is to go through and come out the other side. Al-Baghawi glosses it as to cross and to exit, and aqtar as the sides and edges of the heavens and the earth. At-Tabari says aqtar is the plural of qutr, the edges, and carries Sufyan's gloss on this verse: from its edges. He gives the same gloss for the word in 33:14, wa law dukhilat 'alayhim min aqtariha. The Muyassar's paraphrase adds the motive: escaping through those edges, in flight from Allah's command and His judgement.",
            "bn": "তানফুযূ মানে ভেদ করে ওপাশে বেরিয়ে যাওয়া। বাগাভী এর ব্যাখ্যা দেন অতিক্রম করা আর বেরিয়ে যাওয়া বলে, আর আকতার মানে আকাশ ও পৃথিবীর পাশ ও কিনারা। তাবারী বলেন, আকতার হলো কুতর শব্দের বহুবচন, অর্থ কিনারা। এ আয়াতে সুফিয়ানের ব্যাখ্যাও তিনি আনেন: এর কিনারাগুলো দিয়ে। ৩৩:১৪ আয়াতে, ওয়া লাও দুখিলাত আলাইহিম মিন আকতারিহা, একই শব্দের একই ব্যাখ্যা দেন তিনি। মুয়াসসার তার সরল বয়ানে উদ্দেশ্যটাও জুড়ে দেয়: আল্লাহর হুকুম আর ফয়সালা থেকে পালিয়ে ওই কিনারাগুলো দিয়ে বেরিয়ে যাওয়া।"
          },
          {
            "en": "Fa-nfudhu, then pass, is a command in form. Al-Qurtubi names its kind: amr ta'jiz, a command that exposes the one addressed as incapable. As-Sa'di frames the whole address the same way. Allah says it to them, in his words, mu'jizan lahum, showing them their inability, and he reads the passing as finding a route by which to leave Allah's dominion and His authority. Ma'arif al-Qur'an calls the proposition hypothetical: its purport is not to show that the passing is possible but to show the utter powerlessness of jinn and humans to achieve it.",
            "bn": "ফানফুযূ, তবে পেরিয়ে যাও, বাহ্যত একটা আদেশ। কুরতুবী এর ধরনটা চিনিয়ে দেন: আমর তা'জীয, এমন আদেশ যা সম্বোধিতের অক্ষমতা খুলে দেখায়। সা'দীও পুরো সম্বোধনটাকে এভাবেই দেখেন। তাঁর ভাষায় আল্লাহ কথাটা বলেন মু'জিযান লাহুম, তাদের অক্ষমতা তাদের সামনে তুলে ধরে। আর পেরোনো বলতে তিনি বোঝেন এমন পথ খুঁজে পাওয়া, যা দিয়ে আল্লাহর রাজত্ব ও কর্তৃত্বের বাইরে চলে যাওয়া যায়। মাআরিফুল কুরআন বলে, প্রস্তাবটা কাল্পনিক। পেরোনো যে সম্ভব, তা দেখানো এর উদ্দেশ্য নয়। উদ্দেশ্য হলো দেখানো যে জিন ও মানুষ এ কাজে পুরোপুরি অসহায়।"
          },
          {
            "en": "The verse answers its own condition. Before a listener can weigh the offer, its last clause closes it: la tanfudhuna illa bi-sultan, you will not pass except by authority. What sultan means divides the commentators, and is taken up below. The prior question is where and when the dare is spoken. There at-Tabari opens by stating plainly that the people of interpretation differed.",
            "bn": "আয়াত নিজের শর্তের জবাব নিজেই দিয়ে দেয়। শ্রোতা প্রস্তাবটা ভেবে দেখার আগেই শেষ বাক্যাংশ দরজা বন্ধ করে দেয়: লা তানফুযূনা ইল্লা বিসুলতান, সুলতান ছাড়া তোমরা পেরোতে পারবে না। সুলতান শব্দের মানে নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে, সে আলোচনা পরে আসছে। তার আগের প্রশ্ন, চ্যালেঞ্জটা কোথায় আর কখন বলা হচ্ছে। এখানে তাবারী শুরুতেই সোজাসুজি জানিয়ে দেন, ব্যাখ্যাকারেরা ভিন্ন মত দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Settings in At-Tabari",
          "bn": "তাবারীর কাছে তিন প্রেক্ষাপট"
        },
        "p": [
          {
            "en": "On the first view, at-Tabari reports, the meaning is: if you are able to cross the edges of the heavens and the earth, and so put yourselves out of your Lord's power over you, then cross; you will not cross except by a sultan from your Lord. Those who hold it say these words will be spoken to them on the Day of Resurrection. They read the passage as one sequence: We will attend to you, O thaqalan, and then it will be said to them, O company of jinn and humankind.",
            "bn": "তাবারী জানান, প্রথম মত অনুযায়ী অর্থ হলো: আকাশ ও পৃথিবীর কিনারা পেরিয়ে নিজেদেরকে তোমাদের রবের ক্ষমতার বাইরে নিয়ে যেতে পারলে পেরিয়ে যাও। তোমাদের রবের দেওয়া সুলতান ছাড়া তোমরা পেরোতে পারবে না। এ মতের লোকেরা বলেন, কথাগুলো তাদের বলা হবে কিয়ামতের দিন। পুরো অংশটা তাঁরা পড়েন একটানা: হে দুই ভারী সৃষ্টি, আমি শিগগিরই তোমাদের দিকে মনোযোগ দেব। তারপর তাদের বলা হবে, হে জিন ও মানুষের দল।"
          },
          {
            "en": "He supports it with a report from ad-Dahhak ibn Muzahim. When the Day of Resurrection comes, Allah commands the lowest heaven and it splits open with its inhabitants; its angels descend and surround the earth and all on it. Then come those of the second heaven, and so on to the seventh, rank behind rank, and the final descent brings Hell on its left flank. When the people of the earth see it they bolt, yet at every edge of the earth they find seven rows of angels, and go back to where they were. Ad-Dahhak ties this to 40:32 and 40:33, 89:22 and 89:23, and 69:16 and 69:17.",
            "bn": "এ মতের পক্ষে তিনি দাহহাক ইবন মুযাহিমের একটি বর্ণনা আনেন। কিয়ামতের দিন এলে আল্লাহ সবচেয়ে নিচের আসমানকে হুকুম দেবেন, আর তা তার বাসিন্দাদের নিয়ে ফেটে যাবে। সেখানকার ফেরেশতারা নেমে এসে পৃথিবী আর তার উপরের সবাইকে ঘিরে ফেলবেন। তারপর দ্বিতীয় আসমানের ফেরেশতারা, এভাবে সপ্তম পর্যন্ত, এক সারির পেছনে আরেক সারি। শেষ অবতরণের বাঁ পাশে থাকবে জাহান্নাম। তা দেখে পৃথিবীর মানুষ দিশেহারা হয়ে ছুটবে, কিন্তু যে কিনারাতেই যাক, সেখানে পাবে ফেরেশতাদের সাতটি সারি। শেষে ফিরে আসবে আগের জায়গায়। দাহহাক এর সঙ্গে জুড়ে দেন ৪০:৩২ ও ৪০:৩৩, ৮৯:২২ ও ৮৯:২৩, আর ৬৯:১৬ ও ৬৯:১৭।"
          },
          {
            "en": "Others, at-Tabari says, read it as: pass beyond, fleeing death, for death will overtake you and flight will not help. A second report from ad-Dahhak says no one can shelter them from death; even had they passed those regions they would still be within Allah's sultan, and He would take them by death. A third group read it as knowledge. Ibn 'Abbas, in the 'Awfi family chain, said: if you are able to know what is in the heavens and the earth, know it; you will not know it except by a sultan, meaning clear evidence from Allah.",
            "bn": "তাবারী বলেন, অন্যরা পড়েছেন এভাবে: মৃত্যু থেকে পালাতে চাইলে পেরিয়ে যাও, কারণ মৃত্যু তোমাদের ধরে ফেলবেই, পালিয়ে লাভ হবে না। দাহহাকের দ্বিতীয় এক বর্ণনা বলে, মৃত্যু থেকে কেউ তাদের আশ্রয় দিতে পারবে না। ওই সীমানা পেরিয়ে গেলেও তারা থাকত আল্লাহর সুলতানের ভেতরেই, আর তিনি মৃত্যু দিয়ে তাদের ধরতেন। তৃতীয় একটি দল আয়াতটিকে পড়েছেন জ্ঞানের প্রসঙ্গে। আওফী পরিবারের সূত্রে ইবন আব্বাস বলেন: আকাশ ও পৃথিবীতে কী আছে তা জানতে পারলে জেনে নাও। সুলতান ছাড়া তোমরা তা জানতে পারবে না, অর্থাৎ আল্লাহর পক্ষ থেকে স্পষ্ট প্রমাণ ছাড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "One Narrator, Two Worlds",
          "bn": "এক বর্ণনাকারী, দুই জগৎ"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives ad-Dahhak's scene in another transmission, which Ibn al-Mubarak reported through Juwaybir. Here the angels of the split heaven stand on its edges until their Lord commands them, and then descend and surround the earth and those in it; the angels of each heaven in turn form a rank behind the rank before. The people hear Hell's roaring and its drawn breath, and reach no edge without finding rows of angels. At the end of the report al-Qurtubi's text adds a gloss of the last word: the sultan is the excuse, al-'udhr.",
            "bn": "দাহহাকের এই দৃশ্য কুরতুবী আনেন আরেক সূত্রে, যা ইবনুল মুবারক জুওয়াইবিরের মাধ্যমে বর্ণনা করেছেন। এখানে ফেটে যাওয়া আসমানের ফেরেশতারা তার কিনারায় দাঁড়িয়ে থাকেন, যতক্ষণ না তাঁদের রব হুকুম দেন। তারপর নেমে এসে পৃথিবী আর তার ভেতরের সবাইকে ঘিরে ফেলেন। প্রতিটি আসমানের ফেরেশতারা পালাক্রমে আগের সারির পেছনে নতুন সারি বানান। মানুষ শুনতে পায় জাহান্নামের গর্জন আর তার শ্বাস টানার আওয়াজ। যে কিনারাতেই যায়, ফেরেশতাদের সারি সামনে পড়ে। বর্ণনার শেষে কুরতুবীর পাঠে শেষ শব্দটির একটি ব্যাখ্যা যুক্ত আছে: সুলতান মানে ওজর, আল-উযর।"
          },
          {
            "en": "Then a different picture, which al-Qurtubi says an-Nahhas mentions from ad-Dahhak: while people are in their markets the sky opens, the angels come down, jinn and humans flee, and the angels close round them. Al-Qurtubi comments that on this report the scene is in this world, while on Ibn al-Mubarak's it is in the hereafter. He then adds ad-Dahhak's death reading and Ibn 'Abbas's knowledge reading, and chooses none. So ad-Dahhak's name stands behind three of the settings. The article keeps al-Qurtubi's posture: the readings are reported side by side, and none is settled here.",
            "bn": "এরপর আরেকটি ছবি, যা কুরতুবীর ভাষ্যমতে নাহহাস দাহহাক থেকে উল্লেখ করেছেন। মানুষ বাজারে কেনাবেচায় ব্যস্ত, এমন সময় আকাশ খুলে যাবে, ফেরেশতারা নেমে আসবেন। জিন আর মানুষ পালাতে চাইবে, আর ফেরেশতারা তাদের চারদিক থেকে ঘিরে ধরবেন। কুরতুবী মন্তব্য করেন, এ বর্ণনা অনুযায়ী ঘটনাটা দুনিয়ায়, আর ইবনুল মুবারকের বর্ণনা অনুযায়ী আখিরাতে। তারপর তিনি দাহহাকের মৃত্যুর ব্যাখ্যা আর ইবন আব্বাসের জ্ঞানের ব্যাখ্যাও আনেন, কোনোটাকে বেছে নেন না। ফলে তিনটি প্রেক্ষাপটের পেছনেই দাহহাকের নাম। এ প্রবন্ধও কুরতুবীর পথ ধরে: মতগুলো পাশাপাশি থাকুক, এখানে কোনোটার মীমাংসা হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ringed at the Place of Gathering",
          "bn": "হাশরের ময়দানে চারদিক ঘেরা"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the verse as: you are not able to flee from Allah's command and His decree; it encompasses you, you cannot free yourselves from His judgement, and wherever you go you are surrounded. This, he says, is at maqam al-mahshar, the place of gathering, with the angels ringing the creatures in seven rows on every side, so that no one is able to go. Illa bi-sultan he reads as: except by Allah's command. He sets beside it 75:10 to 75:12, where man asks on that Day where the escape is and is told there is no refuge, and 10:27.",
            "bn": "ইবন কাসীর আয়াতটি পড়েন এভাবে: আল্লাহর হুকুম আর তাকদীর থেকে পালানোর সাধ্য তোমাদের নেই। তা তোমাদের ঘিরে আছে। তাঁর ফয়সালা থেকে নিজেদের ছাড়িয়ে নিতে পারবে না, যেখানেই যাও, ঘেরাও হয়ে থাকবে। তিনি বলেন, এটা মাকামুল মাহশারে, হাশরের ময়দানে, যখন ফেরেশতারা প্রতিটি দিক থেকে সাতটি সারিতে সৃষ্টিকুলকে ঘিরে রাখবেন। কেউ সরে যেতে পারবে না। ইল্লা বিসুলতানের মানে তাঁর কাছে: আল্লাহর আদেশ ছাড়া। এর পাশে তিনি রাখেন ৭৫:১০ থেকে ৭৫:১২, যেখানে সেদিন মানুষ জিজ্ঞেস করবে পালানোর জায়গা কোথায়, আর জবাব আসবে, কোনো আশ্রয় নেই। সঙ্গে রাখেন ১০:২৭ আয়াতও।"
          },
          {
            "en": "As-Sa'di places the words at the standing of the Resurrection, when Allah gathers them and tells them of their incapacity and weakness, and of the completeness of His authority and the reach of His will and power. They own for themselves no benefit or harm, no death, life or raising. At that standing, he says, no one speaks except by His leave, nothing is heard but a whisper, and kings and those they ruled, leaders and led, rich and poor stand equal. The Muyassar ends its paraphrase on the same note: how could you manage it, when you own neither benefit nor harm for yourselves?",
            "bn": "সা'দী কথাগুলো রাখেন কিয়ামতের অবস্থানস্থলে, যখন আল্লাহ সবাইকে একত্র করে তাদের অক্ষমতা আর দুর্বলতার কথা জানাবেন, আর জানাবেন নিজের কর্তৃত্বের পূর্ণতা, তাঁর ইচ্ছা ও ক্ষমতা কতটা কার্যকর। নিজেদের জন্য তারা কোনো উপকার বা ক্ষতির মালিক নয়, মৃত্যু, জীবন বা পুনরুত্থানেরও নয়। তিনি বলেন, সেই অবস্থানে তাঁর অনুমতি ছাড়া কেউ কথা বলবে না, ফিসফিসানি ছাড়া কিছু শোনা যাবে না। রাজা আর প্রজা, নেতা আর অনুসারী, ধনী আর গরিব সেখানে সমান। মুয়াসসারও তার বয়ান শেষ করে একই সুরে: যারা নিজেদের উপকার বা ক্ষতিরও মালিক নয়, তারা এ কাজ পারবে কী করে?"
          }
        ]
      },
      {
        "h": {
          "en": "What Sultan Means Here",
          "bn": "এখানে সুলতান মানে কী"
        },
        "p": [
          {
            "en": "At-Tabari gathers the readings of the closing clause. 'Ali ibn Abi Talha reports from Ibn 'Abbas that la tanfudhuna means you will not leave My sultan. On illa bi-sultan itself, some said it means by clear evidence, the report from Ibn 'Abbas already given. Others said by proof, hujja: 'Ikrima said that every sultan in the Qur'an is a proof, and Mujahid also said by proof. Others said by dominion. Qatada, in one chain: you will not pass except by dominion, and you have no dominion; in two others, except by a dominion from Allah.",
            "bn": "শেষ বাক্যাংশের ব্যাখ্যাগুলো তাবারী এক জায়গায় জড়ো করেন। আলী ইবন আবী তালহা ইবন আব্বাস থেকে বর্ণনা করেন, লা তানফুযূনা মানে তোমরা আমার সুলতান থেকে বেরোতে পারবে না। খোদ ইল্লা বিসুলতান নিয়ে কেউ বলেছেন, স্পষ্ট প্রমাণ ছাড়া। এটি ইবন আব্বাসের সেই বর্ণনা, যা আগে এসেছে। কেউ বলেছেন হুজ্জত বা দলিল ছাড়া। ইকরিমা বলেন, কুরআনে যেখানেই সুলতান, সেখানেই তার মানে দলিল। মুজাহিদও বলেন, দলিল ছাড়া। আবার কেউ বলেছেন রাজত্ব ছাড়া। কাতাদার একটি সূত্রে: রাজত্ব ছাড়া তোমরা পেরোতে পারবে না, আর তোমাদের কোনো রাজত্ব নেই। অন্য দুটি সূত্রে: আল্লাহর দেওয়া রাজত্ব ছাড়া।"
          },
          {
            "en": "Then at-Tabari states his preference. The most correct reading, he says, is by proof and clear evidence, because that is what sultan means in the speech of the Arabs; dominion may be included in it, since dominion is itself a proof. Al-Baghawi lists dominion first and proof second, and defines sultan as the power by which mastery over a matter is gained, so that dominion, power and proof are all sultan. His summary of the clause: wherever you turn, you are in My dominion and My authority. The Muyassar joins three of the senses: power, proof and a command from Allah.",
            "bn": "এরপর তাবারী নিজের পছন্দ জানান। তাঁর মতে সবচেয়ে সঠিক অর্থ দলিল ও স্পষ্ট প্রমাণ, কারণ আরবদের ভাষায় সুলতান বলতে এটাই বোঝায়। রাজত্বও এর ভেতরে পড়তে পারে, কারণ রাজত্বও এক রকম দলিল। বাগাভী প্রথমে বলেন রাজত্ব, তারপর দলিল। তাঁর সংজ্ঞায় সুলতান হলো সেই শক্তি, যা দিয়ে কোনো বিষয়ের উপর কর্তৃত্ব খাটানো যায়। তাই রাজত্ব, ক্ষমতা আর দলিল, সবই সুলতান। বাক্যাংশটির সারকথা তিনি দেন এভাবে: তোমরা যেদিকেই মুখ ফেরাও, থাকবে আমার রাজত্ব আর কর্তৃত্বের ভেতরে। মুয়াসসার তিনটি অর্থ একসঙ্গে রাখে: শক্তি, দলিল আর আল্লাহর আদেশ।"
          },
          {
            "en": "Two further readings come from al-Qurtubi. One is the gloss already met at the end of Ibn al-Mubarak's report: the sultan is the excuse. The other he introduces with it was said: illa bi-sultan means illa ila sultan, except to a sultan, with the particle bi standing for ila, as in 12:100, wa qad ahsana bi, he was good to me. He adds a line of verse as a witness. Al-Baghawi gives the same reading with the same verse of Surah Yusuf. At-Tabari ranks the readings; al-Baghawi and al-Qurtubi list them without ranking.",
            "bn": "আরও দুটি ব্যাখ্যা পাওয়া যায় কুরতুবীর কাছে। একটি ইবনুল মুবারকের বর্ণনার শেষে আগেই দেখা গেছে: সুলতান মানে ওজর। অন্যটি তিনি আনেন \"বলা হয়েছে\" বলে: ইল্লা বিসুলতান মানে ইল্লা ইলা সুলতান, সুলতানের দিকে ছাড়া। এখানে বি অব্যয়টি ইলার অর্থে, যেমন ১২:১০০ আয়াতে, ওয়া কাদ আহসানা বী, তিনি আমার প্রতি সদয় হয়েছেন। সাক্ষী হিসেবে তিনি একটি কবিতার চরণও আনেন। বাগাভীও সূরা ইউসুফের একই আয়াত দিয়ে একই ব্যাখ্যা দেন। তাবারী মতগুলোর মধ্যে একটাকে অগ্রাধিকার দেন। বাগাভী আর কুরতুবী সেগুলো তুলে ধরেন, কোনোটাকে এগিয়ে রাখেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Death and the Reckoning Together",
          "bn": "মৃত্যু আর হিসাব একসঙ্গে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an holds two of the settings together: no one will be able to hide from death, and no one will escape attendance and the account of deeds. If the passing means escaping death, it says, the verse refers to this world and is phrased according to human thinking, for no one is outside Allah's power even if he crossed those bounds. If it means escaping the reckoning, the verse shows that this is absolutely impossible: on that Day the heaven cracks open, the angels line the sides of the earth, and people are hemmed in on every side.",
            "bn": "মাআরিফুল কুরআন দুটি প্রেক্ষাপটকে একসঙ্গে ধরে রাখে: মৃত্যু থেকে কেউ লুকাতে পারবে না, আর হাজিরা ও আমলের হিসাব থেকেও কেউ রেহাই পাবে না। তার মতে পেরোনো বলতে যদি মৃত্যু এড়ানো বোঝায়, তবে আয়াতের প্রসঙ্গ এই দুনিয়া, আর কথাটা বলা হয়েছে মানুষের চিন্তার মাপে। নইলে ওই সীমা পেরিয়ে গেলেও কেউ আল্লাহর ক্ষমতার বাইরে নয়। আর যদি বোঝায় হিসাব এড়ানো, তবে আয়াত দেখায় যে তা একেবারেই অসম্ভব। সেদিন আসমান ফেটে যাবে, ফেরেশতারা পৃথিবীর চারপাশে সারি বাঁধবেন, আর মানুষ সব দিক থেকে ঘেরাও হয়ে পড়বে।"
          },
          {
            "en": "The address is to all jinn and all humankind, the whole of both kinds, with no group singled out. The verse describes their powerlessness before Allah; it licenses nothing against any living person or community, and lets no one name others as its target. No commentary read for this verse attaches a hadith to it or gives an occasion of revelation, so the article offers neither. The refrain of 55:34 follows at once, and how a warning sits among the favours in this stretch is taken up in the article on 55:37.",
            "bn": "সম্বোধনটা সব জিনের প্রতি, সব মানুষের প্রতি, দুই জাতির পুরোটার প্রতি। কোনো দলকে আলাদা করে বেছে নেওয়া হয়নি। আয়াতটি আল্লাহর সামনে তাদের অসহায়ত্বের বর্ণনা দেয়। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। অন্যদেরকে এর নিশানা বানানোর অধিকারও কাউকে দেয় না। এ আয়াতের জন্য পড়া কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, নাযিলের কোনো উপলক্ষও জানায়নি। তাই প্রবন্ধে এর কোনোটাই নেই। এরপরই ৫৫:৩৪-এর ধুয়া। সূরার এ অংশে নিয়ামতের মাঝে সতর্কবাণী কেন, সে আলোচনা ৫৫:৩৭-এর প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Edge That Is Not His",
          "bn": "সব কিনারাই তাঁর"
        },
        "p": [
          {
            "en": "The commentators differ on the setting, but every reading closes the same door. Whether the scene is a market that suddenly fills with angels, the flight from death, or the seven rows at the gathering, the one who runs finds no edge that lies outside Allah's dominion. Ibn 'Abbas's reading turns the same point inward, to knowledge: whatever is known of the heavens and the earth is known only by clear evidence from Allah. Each reaches the listener now, while the Qur'an is recited, before any of its settings arrives.",
            "bn": "প্রেক্ষাপট নিয়ে তাফসীরকারেরা একমত নন, কিন্তু প্রতিটি ব্যাখ্যা একই দরজা বন্ধ করে। দৃশ্যটা হঠাৎ ফেরেশতায় ভরে যাওয়া কোনো বাজার হোক, মৃত্যু থেকে পালানো হোক, কিংবা হাশরের সাতটি সারি, যে পালায় সে এমন কোনো কিনারা পায় না যা আল্লাহর রাজত্বের বাইরে। ইবন আব্বাসের ব্যাখ্যা একই কথাকে ভেতরের দিকে ফেরায়, জ্ঞানের দিকে। আকাশ ও পৃথিবীর যা কিছু জানা যায়, তা জানা যায় কেবল আল্লাহর দেওয়া স্পষ্ট প্রমাণে। এর সবই শ্রোতার কাছে পৌঁছায় এখনই, কুরআন তিলাওয়াতের মধ্য দিয়ে, কোনো প্রেক্ষাপট বাস্তবে আসার আগেই।"
          },
          {
            "en": "So the dare can be heard as a question put to the reader today. What am I hoping to outrun: a duty, a debt, a turning to my Lord that I keep postponing? As-Sa'di's picture of kings and subjects, rich and poor, standing equal is a fair test of what I lean on. Rank and wealth are not counted there. And when the surah asks straight afterwards which of your Lord's favours you would deny, one answer lies close by: being told, while there is still time, that there is nowhere to run except to Him.",
            "bn": "তাই চ্যালেঞ্জটাকে আজকের পাঠকের প্রতি এক প্রশ্ন হিসেবেও শোনা যায়। আমি কী এড়িয়ে যেতে চাইছি? কোনো দায়িত্ব, কোনো ঋণ, নাকি রবের দিকে ফেরা, যা কেবলই পিছিয়ে দিচ্ছি? সা'দী যে ছবি আঁকেন, রাজা আর প্রজা, ধনী আর গরিব সমান হয়ে দাঁড়িয়ে আছে, তা দিয়ে যাচাই করা যায় আমি কীসের উপর ভর দিয়ে আছি। সেখানে পদ আর সম্পদের কোনো হিসাব নেই। আর এর ঠিক পরেই সূরা যখন জিজ্ঞেস করে, তোমাদের রবের কোন নিয়ামত অস্বীকার করবে, তখন একটা জবাব হাতের কাছেই: সময় থাকতে জানিয়ে দেওয়া যে পালানোর একমাত্র জায়গা তিনি নিজেই।"
          }
        ]
      }
    ]
  },
  "55:35": {
    "sections": [
      {
        "h": {
          "en": "Eight Words After the Dare",
          "bn": "চ্যালেঞ্জের পরে আট শব্দ"
        },
        "p": [
          {
            "en": "Yursalu 'alaykuma shuwazun min narin wa-nuhasun fa-la tantasiran: there will be sent upon you both a shuwaz of fire, and nuhas, and you will not be helped. The verse is eight words in the Arabic. It stands between two of the surah's refrains, 55:34 and 55:36, and comes straight after 55:33, where jinn and humans are told to pass beyond the regions of the heavens and the earth if they are able, and are told that they will not pass except by authority. Its two key nouns, shuwaz and nuhas, are where the commentators linger.",
            "bn": "ইউরসালু আলাইকুমা শুওয়াযুম মিন নারিও ওয়া নুহাসুন ফালা তানতাসিরান: তোমাদের দুই দলের উপর পাঠানো হবে আগুনের শুওয়ায আর নুহাস, তখন তোমরা কোনো সাহায্য পাবে না। আরবীতে আয়াতটি মাত্র আটটি শব্দের। সূরার দুটি ধুয়ার মাঝখানে এর জায়গা, ৫৫:৩৪ আর ৫৫:৩৬। ঠিক আগেই আছে ৫৫:৩৩, যেখানে জ্বিন ও মানুষকে বলা হয়েছে: পারলে আকাশ ও পৃথিবীর সীমানা পেরিয়ে যাও, তবে অনুমতি ছাড়া তোমরা পেরোতে পারবে না। আয়াতের মূল দুটি শব্দ শুওয়ায আর নুহাস। তাফসীরকারেরা এখানেই সবচেয়ে বেশি সময় দিয়েছেন।"
          },
          {
            "en": "The address is dual: 'alaykuma, upon you two, and tantasiran, you two will not be helped. At-Tabari names the pair as the thaqalan, addressed on the Day of Resurrection, and he carries a report from Qatada that the two meant are the jinn and humankind. The surah's dual address as such is taken up in the article on 55:13 and is not repeated here. For this verse it is enough that both kinds of accountable creation hear the same warning, and neither is told that it will fare any differently from the other.",
            "bn": "সম্বোধনটি দ্বিবচনে: আলাইকুমা, তোমাদের দুজনের উপর, আর তানতাসিরান, তোমরা দুজন সাহায্য পাবে না। তাবারী এই জোড়াকে বলেছেন সাকালান, যাদের ডাকা হচ্ছে কিয়ামতের দিন। কাতাদার একটি বর্ণনাও তিনি এনেছেন: এ দুই দল মানে জ্বিন আর মানুষ। গোটা সূরায় এই দুই দলকে একসঙ্গে ডাকার আলোচনা ৫৫:১৩ আয়াতের প্রবন্ধে হয়ে গেছে, এখানে আর তা ফিরিয়ে আনা হলো না। এ আয়াতের জন্য এটুকুই যথেষ্ট: দায়বদ্ধ দুই সৃষ্টিই একই সতর্কবাণী শুনছে। কোনো দলকেই বলা হয়নি যে তার পরিণতি অন্যটির চেয়ে আলাদা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Flame With No Smoke",
          "bn": "ধোঁয়াহীন আগুনের জিভ"
        },
        "p": [
          {
            "en": "At-Tabari defines shuwaz as the flame of the fire where it blazes and is stoked, with no smoke in it, and cites the poet Ru'bah on a fire of war that stokes the shuwaz. He reports the gloss 'flame of fire' from Ibn 'Abbas by two chains, and in similar words from Mujahid, ad-Dahhak, Qatada and Ibn Zayd. Al-Baghawi calls the flame without smoke the view of most of the commentators. Al-Qurtubi gives it as the view of Ibn 'Abbas and others, and Ma'arif al-Qur'an reports the same from Ibn 'Abbas and other leading authorities.",
            "bn": "তাবারীর সংজ্ঞায় শুওয়ায হলো আগুনের সেই শিখা, যেখানে আগুন দাউ দাউ করে জ্বলে ওঠে, অথচ তাতে কোনো ধোঁয়া নেই। প্রমাণ হিসেবে তিনি কবি রু'বার একটি পঙক্তি আনেন, যেখানে যুদ্ধের আগুন শুওয়ায উসকে দেয়। আগুনের শিখা, এই ব্যাখ্যা তিনি ইবন আব্বাস (রাঃ) থেকে দুটি সূত্রে বর্ণনা করেন। মুজাহিদ, দাহহাক, কাতাদা ও ইবন যায়দ থেকেও কাছাকাছি কথা আনেন। বাগাভী বলেন, ধোঁয়াহীন শিখা, এটাই অধিকাংশ তাফসীরকারের মত। কুরতুবী একে ইবন আব্বাস (রাঃ) ও অন্যদের মত বলে উল্লেখ করেন। মাআরিফুল কুরআনও একই কথা আনে ইবন আব্বাস (রাঃ) ও অন্য শীর্ষ তাফসীরকারদের সূত্রে।"
          },
          {
            "en": "As-Sa'di puts it in two words: a pure flame. Ibn Kathir adds a report he takes from at-Tabarani, by way of Juwaybir from ad-Dahhak. Nafi' ibn al-Azraq asked Ibn 'Abbas about shuwaz, and he answered that it is the flame that has no smoke with it. Asked for a witness from the Arabs' speech, he recited lines that Ibn Kathir gives as Umayya ibn Abi as-Salt's, in which a smith works his bellows and keeps blowing the flame of the shuwaz. Ibn Kathir names the chain and gives no grading; it is reported here only as he gives it.",
            "bn": "সা'দী কথাটা সারেন দুই শব্দে: খাঁটি শিখা। ইবন কাসীর এর সঙ্গে একটি বর্ণনা যোগ করেন, যা তিনি নিয়েছেন তাবারানী থেকে, জুওয়াইবিরের মাধ্যমে দাহহাকের সূত্রে। নাফি' ইবনুল আযরাক ইবন আব্বাস (রাঃ)-কে শুওয়ায সম্পর্কে জিজ্ঞেস করেন। তিনি বলেন, এ হলো সেই শিখা যার সঙ্গে কোনো ধোঁয়া থাকে না। আরবদের ভাষা থেকে সাক্ষী চাইলে তিনি কয়েকটি পঙক্তি শোনান, ইবন কাসীর যেগুলোকে উমাইয়া ইবন আবিস সালতের বলে উল্লেখ করেন। তাতে এক কামার হাপর চেপে অবিরাম শুওয়াযের শিখায় ফুঁ দিয়ে চলে। ইবন কাসীর সনদের নাম বলেছেন, মান নিয়ে কিছু বলেননি। তাই বর্ণনাটি এখানে তাঁর ভাষ্য হিসেবেই রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Green Tongues and Smoke",
          "bn": "সবুজ শিখা, নাকি ধোঁয়া"
        },
        "p": [
          {
            "en": "Not every report fits that picture. Mujahid, in several of at-Tabari's chains, calls shuwaz the green flame that breaks off from the fire, and al-Qurtubi, al-Baghawi and Ibn Kathir all carry this. Abu Salih, in Ibn Kathir, places it as the flame above the fire and below the smoke. Ad-Dahhak is reported three ways: as simply the flame in one of at-Tabari's chains; as the smoke that comes out of the flame, not the smoke of firewood, in another; and as a torrent of fire in Ibn Kathir. Al-Qurtubi says Sa'id ibn Jubayr also held the smoke view.",
            "bn": "সব বর্ণনা অবশ্য এই ছবির সঙ্গে মেলে না। তাবারীর কয়েকটি সূত্রে মুজাহিদ বলেন, শুওয়ায হলো আগুন থেকে ছিটকে আলাদা হয়ে যাওয়া সবুজ শিখা। কুরতুবী, বাগাভী ও ইবন কাসীর সবাই এ কথা এনেছেন। ইবন কাসীরের বর্ণনায় আবু সালিহ একে রাখেন আগুনের উপরে আর ধোঁয়ার নিচে থাকা শিখা হিসেবে। দাহহাক থেকে এসেছে তিনটি ভিন্ন কথা। তাবারীর একটি সূত্রে শুধু শিখা। আরেক সূত্রে শিখা থেকে বের হওয়া ধোঁয়া, কাঠ পোড়ার ধোঁয়া নয়। আর ইবন কাসীরে আগুনের স্রোত। কুরতুবী জানান, সাঈদ ইবন জুবাইরও ধোঁয়ার মতটি দিয়েছেন।"
          },
          {
            "en": "Ibn Kathir also has Ibn 'Abbas, through Sa'id ibn Jubayr, gloss shuwaz as smoke, beside his other report from Ibn 'Abbas of flame. Al-Qurtubi records a further view, that shuwaz is the fire and the smoke together, from one 'Amr, and says al-Akhfash reported it from some of the Arabs. So the word is held between pure flame, flame carrying smoke, and smoke itself. At-Tabari states his own definition, flame without smoke, and lists the smoke view under 'others said'. The rest set the glosses out without ranking them, and this article leaves them there.",
            "bn": "ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে সাঈদ ইবন জুবাইরের সূত্রে আরেকটি বর্ণনাও এনেছেন, যেখানে শুওয়ায মানে ধোঁয়া। অথচ ইবন আব্বাস (রাঃ) থেকেই তাঁর অন্য বর্ণনায় এর অর্থ শিখা। কুরতুবী আরও একটি মত লিখেছেন: শুওয়ায মানে আগুন আর ধোঁয়া দুটোই একসঙ্গে। মতটি আমর নামের একজনের, আর আখফাশ এটি কিছু আরবের মুখ থেকে বর্ণনা করেছেন। ফলে শব্দটির অর্থ ঘোরে তিন জায়গায়: খাঁটি শিখা, ধোঁয়ামেশানো শিখা, আর খোদ ধোঁয়া। তাবারী নিজের সংজ্ঞা স্পষ্ট বলেছেন, ধোঁয়াহীন শিখা, আর ধোঁয়ার মতটি রেখেছেন 'অন্যরা বলেছেন' শিরোনামে। বাকিরা ব্যাখ্যাগুলো সাজিয়ে দিয়েছেন, কোনোটিকে এগিয়ে রাখেননি। এ প্রবন্ধও সেখানেই থামছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nuhas: Smoke or Brass",
          "bn": "নুহাস: ধোঁয়া, না পিতল"
        },
        "p": [
          {
            "en": "On nuhas, at-Tabari says plainly that the people of interpretation differed. One group took it as smoke: Ibn 'Abbas, in reports through Abu Salih and through 'Ali ibn Abi Talhah, and Sa'id ibn Jubayr. Another took it as sufr, brass: Ibn 'Abbas again, in a third chain, saying it is brass with which they are punished, and Mujahid, who says the brass is melted and poured down on their heads. Qatada says He threatened the two with brass, and in another report, that He frightens them with the fire and with nuhas.",
            "bn": "নুহাস নিয়ে তাবারী সোজাসুজি বলেন, তাফসীরকারদের মধ্যে মতভেদ আছে। একদল একে ধোঁয়া বলেছেন। তাঁদের মধ্যে আছেন ইবন আব্বাস (রাঃ), আবু সালিহ ও আলী ইবন আবী তালহার মাধ্যমে আসা বর্ণনায়, আর সাঈদ ইবন জুবাইর। আরেক দল বলেছেন সুফর, অর্থাৎ পিতল। এখানেও আছেন ইবন আব্বাস (রাঃ), তৃতীয় একটি সূত্রে: এটি সেই পিতল, যা দিয়ে তাদের আজাব দেওয়া হবে। মুজাহিদ বলেন, পিতল গলিয়ে তাদের মাথার উপর ঢেলে দেওয়া হবে। কাতাদা বলেন, আল্লাহ দুই দলকে পিতলের ভয় দেখিয়েছেন। তাঁর আরেক বর্ণনায় আছে, তিনি তাদের ভয় দেখাচ্ছেন আগুন আর নুহাস দিয়ে।"
          },
          {
            "en": "At-Tabari then states a preference and gives his reason. The more correct of the two views, he says, is smoke. Since the shuwaz already sent is pure fire with no smoke mixed in, the threat is best followed by its opposite within the same kind of punishment, which is smoke, rather than by something of another kind altogether. He adds that the Arabs call smoke nuhas, and quotes a line of an-Nabigha on a lamp that shines like the light of an oil lamp, in which God has put no nuhas, meaning no smoke.",
            "bn": "এরপর তাবারী নিজের পছন্দ জানান, কারণসহ। তাঁর মতে দুই মতের মধ্যে বেশি সঠিক হলো ধোঁয়া। কারণ, যে শুওয়ায পাঠানো হচ্ছে তা খাঁটি আগুন, তাতে ধোঁয়ার কোনো মিশেল নেই। তাই এই হুমকির পরে মানানসই হলো একই ধরনের আজাবের ভেতর থেকে তার উল্টোটা আনা, আর সেটা ধোঁয়া। সম্পূর্ণ ভিন্ন জাতের কিছু আনা ততটা মানায় না। তিনি আরও বলেন, আরবরা ধোঁয়াকে নুহাস বলে। সাক্ষী হিসেবে আনেন নাবিগার একটি পঙক্তি: সেটি জ্বলে তেলের প্রদীপের আলোর মতো, আল্লাহ তাতে কোনো নুহাস রাখেননি। মানে, কোনো ধোঁয়া নেই।"
          },
          {
            "en": "The others do not rank. Ibn Kathir lists smoke from Ibn 'Abbas, Abu Salih, Sa'id ibn Jubayr and Abu Sinan, then Mujahid and Qatada on molten brass poured on heads, and ad-Dahhak's torrent of nuhas. Al-Baghawi and al-Qurtubi carry the same two camps, and both add that Ibn Mas'ud called it al-muhl; al-Qurtubi adds ad-Dahhak's dregs of boiling oil and al-Kisa'i's fire with a fierce wind. The Muyassar reads molten copper poured on the heads. As-Sa'di reads a flame mixed with smoke, and Ma'arif al-Qur'an smoke with no flame.",
            "bn": "বাকিরা কোনো মতকে এগিয়ে রাখেননি। ইবন কাসীর ধোঁয়ার মত আনেন ইবন আব্বাস (রাঃ), আবু সালিহ, সাঈদ ইবন জুবাইর ও আবু সিনান থেকে। তারপর মুজাহিদ ও কাতাদা থেকে মাথায় ঢালা গলানো পিতলের কথা, আর দাহহাক থেকে নুহাসের স্রোত। বাগাভী ও কুরতুবীতেও এই দুই দল আছে। দুজনেই যোগ করেন, ইবন মাসউদ (রাঃ) একে বলেছেন আল-মুহল। কুরতুবী আরও আনেন দাহহাকের মত, ফুটন্ত তেলের তলানি, আর কিসাঈর মত, প্রচণ্ড ঝাপটাওয়ালা আগুন। মুয়াসসার বলে, মাথায় ঢালা গলানো তামা। সা'দীর কাছে এ হলো ধোঁয়ামেশানো শিখা, আর মাআরিফুল কুরআনের কাছে শিখাহীন ধোঁয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Reciters Read",
          "bn": "কারীদের পাঠের ভিন্নতা"
        },
        "p": [
          {
            "en": "The reciters differed over the first vowel of shuwaz. At-Tabari says the general reciters of Madinah, Kufah and Basrah read shuwaz, with damma, except Ibn Abi Ishaq, who with 'Abdullah ibn Kathir read shiwaz, with kasra. Both, he says, are dialect forms, like suwar and siwar for a herd of cattle, and he prefers the damma as the familiar form and the reading of the reciters of the cities. Al-Qurtubi and al-Baghawi give shiwaz to Ibn Kathir and shuwaz to the rest, and also call them two dialect forms.",
            "bn": "শুওয়ায শব্দের প্রথম স্বরধ্বনি নিয়ে কারীদের মধ্যে ভিন্নতা আছে। তাবারী বলেন, মদীনা, কুফা ও বসরার সাধারণ কারীরা পড়েছেন শুওয়ায, পেশ দিয়ে। ব্যতিক্রম ইবন আবী ইসহাক। তিনি এবং আবদুল্লাহ ইবন কাসীর পড়েছেন শিওয়ায, যের দিয়ে। তাবারীর মতে দুটোই আরবদের প্রচলিত উচ্চারণ, যেমন গরুর পালকে বলা হয় সুওয়ার ও সিওয়ার দুভাবেই। তিনি পেশকে পছন্দ করেন, কারণ এটাই পরিচিত রূপ এবং বড় বড় শহরের কারীদের পাঠ। কুরতুবী ও বাগাভী শিওয়ায পাঠ ইবন কাসীরের নামে রাখেন, বাকিদের নামে শুওয়ায, আর দুটোকেই বলেন আরবদের দুই উচ্চারণ।"
          },
          {
            "en": "On nuhas the difference is in the case ending. Al-Qurtubi says the general reading is nuhasun, nominative, joined to shuwaz, while Ibn Kathir, Ibn Muhaysin, Mujahid and Abu 'Amr read nuhasin, genitive, joined to nar. Al-Baghawi names Ibn Kathir and Abu 'Amr for the genitive. On the nominative, he says one may be sent at one time and the other at another, or both together without mixing. The genitive, he says, is weak, since a shuwaz cannot be made of nuhas, unless one understands 'and something of nuhas'. Al-Qurtubi, citing al-Mahdawi, reasons the same way.",
            "bn": "নুহাস শব্দে ভিন্নতা শেষ স্বরে। কুরতুবী বলেন, সাধারণ পাঠ নুহাসুন, পেশযুক্ত, যা শুওয়াযের সঙ্গে যুক্ত। আর ইবন কাসীর, ইবন মুহাইসিন, মুজাহিদ ও আবু আমর পড়েছেন নুহাসিন, যেরযুক্ত, যা নার শব্দের সঙ্গে যুক্ত। বাগাভী যেরের পাঠে ইবন কাসীর ও আবু আমরের নাম নেন। পেশের পাঠ সম্পর্কে তিনি বলেন, একবার এটা পাঠানো হবে, আরেকবার ওটা। আবার দুটো একসঙ্গেও পাঠানো হতে পারে, কোনোটা অন্যটার সঙ্গে না মিশে। যেরের পাঠকে তিনি দুর্বল বলেন, কারণ নুহাস দিয়ে শুওয়ায হয় না। তবে 'আর কিছু নুহাস' কথাটা উহ্য ধরলে চলে। কুরতুবীও মাহদাবীর বরাতে একই যুক্তি দেন।"
          },
          {
            "en": "Al-Qurtubi adds, from al-Mahdawi, that the genitive is clear for anyone who takes shuwaz as fire and smoke together. A further vowel is reported. At-Tabari says the Arabs say both nuhas and nihas for smoke, but that the reciters agree on the damma, nuhas. Al-Qurtubi reports nihas, with kasra, from Mujahid, Humayd, 'Ikrimah and Abu al-'Aliyah, and lists further rarer readings besides. Both statements are given here as each commentator gives them.",
            "bn": "কুরতুবী মাহদাবীর বরাতে আরও বলেন, যাঁরা শুওয়াযকে আগুন ও ধোঁয়া দুটোই মনে করেন, তাঁদের কাছে যেরের পাঠ একেবারে স্পষ্ট। আরেকটি স্বরের কথাও এসেছে। তাবারী বলেন, ধোঁয়া বোঝাতে আরবরা নুহাস ও নিহাস দুটোই বলে, তবে কারীরা সবাই পেশ দিয়ে নুহাস পড়েছেন। অন্যদিকে কুরতুবী মুজাহিদ, হুমাইদ, ইকরিমা ও আবুল আলিয়া থেকে যের দিয়ে নিহাস পাঠের কথা জানান, সঙ্গে আরও কিছু বিরল পাঠের তালিকা দেন। দুজনের কথাই এখানে রাখা হলো যেভাবে তাঁরা বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Turned Back, or the Fire",
          "bn": "ফিরিয়ে দেওয়া, নাকি জাহান্নাম"
        },
        "p": [
          {
            "en": "Where does this happen? Al-Qurtubi opens with one reading and then gives three more, each introduced by 'it was said'. The first ties the verse to the challenge before it: if you went out, a shuwaz of fire would be sent on you, and the punishment would hold you back from passing. The second says the verse is not tied to the passing at all: Allah is informing that He punishes the disobedient with fire. The third links it to the refrain: the flame and nuhas are sent as punishment for denying the favours of their Lord.",
            "bn": "ঘটনাটা ঘটবে কোথায়? কুরতুবী শুরু করেন একটি ব্যাখ্যা দিয়ে, তারপর আরও তিনটি আনেন, প্রতিটির আগে 'বলা হয়েছে'। প্রথমটি আয়াতকে আগের চ্যালেঞ্জের সঙ্গে বাঁধে: তোমরা বেরোতে চাইলে তোমাদের উপর আগুনের শুওয়ায পাঠানো হবে, আর সেই আজাবই তোমাদের পেরোতে দেবে না। দ্বিতীয় মতে, আয়াতটির সঙ্গে পেরোনোর কোনো সম্পর্কই নেই। আল্লাহ শুধু জানিয়ে দিচ্ছেন, নাফরমানদের তিনি আগুনের আজাব দেবেন। তৃতীয় মত একে ধুয়ার সঙ্গে জোড়ে: রবের নি'মাত অস্বীকার করার শাস্তি হিসেবেই শিখা আর নুহাস পাঠানো হবে।"
          },
          {
            "en": "In the fourth, the creatures are ringed round by angels and by a tongue of fire, and are then called, O company of jinn and humankind; that fire is the shuwaz of this verse. Ibn Kathir reads the challenge-link on every view of the words: if you went fleeing on the Day of Resurrection, the angels and the keepers of Hell would turn you back by sending flame and molten brass upon you. As-Sa'di places the verse in that tremendous standing, the two terrible things sent upon jinn and humans and closing round them.",
            "bn": "চতুর্থ মতে, সৃষ্টিকুলকে চারদিক থেকে ঘিরে রাখবে ফেরেশতারা আর আগুনের একটি জিভ। তারপর ডাক আসবে: হে জ্বিন ও মানুষের দল। সেই আগুনই এ আয়াতের শুওয়ায। ইবন কাসীর শব্দের যে ব্যাখ্যাই নেওয়া হোক, আয়াতকে চ্যালেঞ্জের সঙ্গেই যুক্ত করেন। তাঁর কথায়: কিয়ামতের দিন তোমরা পালাতে চাইলে ফেরেশতারা আর জাহান্নামের প্রহরীরা তোমাদের উপর শিখা আর গলানো পিতল ছুড়ে তোমাদের ফিরিয়ে দেবে। সা'দী আয়াতটিকে রাখেন সেই ভয়াবহ অবস্থানের দিনে। দুটি ভয়ংকর জিনিস জ্বিন ও মানুষের উপর পাঠানো হবে, আর চারদিক থেকে তাদের ঘিরে ফেলবে।"
          },
          {
            "en": "Ma'arif al-Qur'an gives both main framings. The verse could mean that after the reckoning, when the disbelievers are sent to Hell, they meet two kinds of punishment: in some places fire with no smoke, in others smoke with no flame. Other commentators, it says, read it as a supplement to the verse before: if you try to escape on the Day of Resurrection, the angels will bring you back by directing flame and smoke at you. At-Tabari sets the verse on the Day of Resurrection and, in the text read here, does not tie it to the challenge.",
            "bn": "মাআরিফুল কুরআন প্রধান দুটি ব্যাখ্যাই দেয়। এক, হিসাব শেষে কাফিরদের যখন জাহান্নামে পাঠানো হবে, তখন তারা দুই রকম আজাবের মুখোমুখি হবে। কোথাও থাকবে ধোঁয়াহীন আগুন, কোথাও শিখাহীন ধোঁয়া। দুই, অন্য তাফসীরকারেরা একে আগের আয়াতেরই পরিপূরক ধরেন। কিয়ামতের দিন তোমরা পালাতে চাইলে ফেরেশতারা শিখা আর ধোঁয়া ছুড়ে তোমাদের ফিরিয়ে আনবে। তাবারী আয়াতটিকে রাখেন কিয়ামতের দিনে। তবে এখানে পড়া তাঁর লেখায় তিনি একে চ্যালেঞ্জের সঙ্গে জুড়ে দেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "No One to Rescue",
          "bn": "উদ্ধার করার কেউ নেই"
        },
        "p": [
          {
            "en": "The verse closes on fa-la tantasiran. Ma'arif al-Qur'an derives the verb from intisar, getting help to defend oneself against a calamity. At-Tabari reads it as: you will not be helped against Him when He punishes you in this way, and you will not be rescued from Him. Al-Baghawi: you will not be able to hold yourselves back from Allah, and you will have no helper against Him. As-Sa'di: no help will come, neither from a helper among yourselves nor from anyone besides Allah. The three readings share one point: nothing stands between the two and what is sent.",
            "bn": "আয়াতের শেষ কথা ফালা তানতাসিরান। মাআরিফুল কুরআন ক্রিয়াটির মূল দেখায় ইনতিসার, অর্থাৎ বিপদ ঠেকাতে কারও সাহায্য পাওয়া। তাবারীর ব্যাখ্যায়: তিনি যখন এভাবে আজাব দেবেন, তখন তাঁর বিরুদ্ধে তোমরা কোনো সাহায্য পাবে না, তাঁর হাত থেকে তোমাদের কেউ ছাড়িয়েও আনতে পারবে না। বাগাভী বলেন: আল্লাহর হাত থেকে তোমরা নিজেদের বাঁচাতে পারবে না, তাঁর বিরুদ্ধে তোমাদের কোনো সাহায্যকারীও থাকবে না। সা'দী বলেন: সাহায্য আসবে না, না তোমাদের নিজেদের কোনো সাহায্যকারীর কাছ থেকে, না আল্লাহ ছাড়া অন্য কারও কাছ থেকে। তিনটি ব্যাখ্যার মিল একটি জায়গায়: পাঠানো আজাব আর এই দুই দলের মাঝখানে কিছুই দাঁড়াবে না।"
          },
          {
            "en": "Al-Qurtubi, the Muyassar and Ma'arif al-Qur'an turn the clause towards the pair themselves: jinn and humans will not be able to help each other, try as they might. Whatever alliances held between them before, the verse says they hold nothing here. No commentary read for this verse attaches a hadith to it, and none gives an occasion of revelation, so the article offers neither.",
            "bn": "কুরতুবী, মুয়াসসার ও মাআরিফুল কুরআন কথাটিকে ঘুরিয়ে দেন দুই দলের নিজেদের দিকে: জ্বিন আর মানুষ যত চেষ্টাই করুক, একে অপরকে সাহায্য করতে পারবে না। আগে তাদের মধ্যে যত জোট আর বন্ধুত্বই থাকুক, আয়াত বলছে এখানে তার কোনো দাম নেই। এ আয়াতের যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদিস জোড়েনি, নাজিলের কোনো প্রেক্ষাপটও বলেনি। তাই এ প্রবন্ধেও এর কোনোটি আনা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning Heard in Time",
          "bn": "সময় থাকতে শোনা সতর্কবাণী"
        },
        "p": [
          {
            "en": "The verse speaks only of what it names: a warning addressed to jinn and humankind about the Day, in the text's own terms. It names no person and no community, and it licenses nothing against any living person or community. It gives no one the right to assign another to the flame, or to use its words as a curse. What it does is speak to the reader before the Day arrives, and the surah follows it at 55:36 with the same question it asks after its favours.",
            "bn": "আয়াতটি যা বর্ণনা করে, ঠিক তা-ই বর্ণনা করে: কিয়ামতের দিন সম্পর্কে জ্বিন ও মানুষের প্রতি একটি সতর্কবাণী, কুরআনের নিজের ভাষায়। এতে কোনো ব্যক্তি বা সম্প্রদায়ের নাম নেই। আজ বেঁচে থাকা কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতিও এ আয়াত দেয় না। কাউকে আগুনের যোগ্য বলে রায় দেওয়ার, কিংবা এর শব্দগুলোকে অভিশাপ হিসেবে ব্যবহার করার অধিকার কারও নেই। আয়াতটি বরং পাঠকের সঙ্গে কথা বলে সেই দিন আসার আগেই। আর সূরাটি ৫৫:৩৬ আয়াতে এর পরে সেই প্রশ্নই আবার তোলে, যা সে প্রতিটি নি'মাতের পরে তোলে।"
          },
          {
            "en": "What the verse asks of a reader is plain. Every defence a person builds, wealth, people, standing, an excuse ready before anyone asks, is named here by its absence: you will not be helped. The one protection that remains is the one sought from Allah before that Day, by turning back to Him while turning is still possible. The flame and the nuhas are described now, in words, while the warning can still be heeded and the door of repentance is still open.",
            "bn": "পাঠকের কাছে আয়াতটির দাবি সোজা। মানুষ নিজেকে বাঁচাতে কত কিছুই না গড়ে তোলে: টাকা-পয়সা, লোকজন, পদমর্যাদা, কেউ জিজ্ঞেস করার আগেই সাজিয়ে রাখা অজুহাত। আয়াত এগুলোর একটিরও নাম নেয় না, শুধু বলে: তোমরা কোনো সাহায্য পাবে না। এতেই সবগুলোর কথা বলা হয়ে যায়। একটি আশ্রয়ই বাকি থাকে: সেই দিনের আগেই আল্লাহর কাছে আশ্রয় চাওয়া, ফেরার সুযোগ থাকতে থাকতেই তাঁর দিকে ফিরে আসা। শিখা আর নুহাসের কথা এখন শোনানো হচ্ছে কেবল কথায়, যখন সতর্ক হওয়ার সময় আছে, তওবার দরজাও খোলা।"
          }
        ]
      }
    ]
  },
  "55:37": {
    "sections": [
      {
        "h": {
          "en": "When the Sky Gives Way",
          "bn": "আকাশ যখন ফেটে পড়বে"
        },
        "p": [
          {
            "en": "The verses just before speak to jinn and mankind together. If you are able to pass beyond the regions of the heavens and the earth, then pass (55:33); then the refrain; then flame and smoke sent against them (55:35), which is studied on its own. Now comes fa-idha inshaqqat as-sama'u: and when the sky splits apart. At-Tabari, al-Qurtubi, Ibn Kathir, as-Sa'di and the Muyassar all place it on the Day of Resurrection. At-Tabari explains: when the sky splits and cracks open, and that is the Day of Resurrection. Al-Qurtubi glosses the verb as insada'at, it is rent.",
            "bn": "ঠিক আগের আয়াতগুলো জ্বিন ও মানুষকে একসঙ্গে ডাকছে। আকাশ ও পৃথিবীর সীমানা পেরোতে পারলে পেরিয়ে যাও (৫৫:৩৩)। তারপর সেই প্রশ্নবাক্য, তারপর আগুনের শিখা ও ধোঁয়া পাঠানোর কথা (৫৫:৩৫), যার আলোচনা আলাদা জায়গায়। এবার আসে ফা ইযান শাক্কাতিস সামা: আর যখন আকাশ ফেটে যাবে। তাবারী, কুরতুবী, ইবন কাসীর, সা'দী ও মুয়াসসার, সবাই একে কিয়ামতের দিনের ঘটনা বলেছেন। তাবারী ব্যাখ্যা করেন: আকাশ যখন ফাটবে, চৌচির হবে, আর সেটা কিয়ামতের দিন। কুরতুবী ক্রিয়াটির অর্থ করেন ইনসাদাআত, অর্থাৎ চিরে যাবে।"
          },
          {
            "en": "Ibn Kathir says this meaning is shown by the verse together with others like it, and he lists them: the sky will split, for that Day it is frail (69:16); the Day the sky splits open with clouds and the angels are sent down in a great descent (25:25); and when the sky splits and listens to its Lord, as it must (84:1 and 84:2). Al-Baghawi glosses the verb as infarajat, it parts, and adds that the sky becomes gates for the angels to come down. As-Sa'di fills in the scene: its sun and moon eclipsed, its stars scattered.",
            "bn": "ইবন কাসীর বলেন, এ অর্থ এ আয়াত থেকে যেমন বোঝা যায়, একই অর্থের অন্য আয়াতগুলো থেকেও তেমনি বোঝা যায়। তিনি সেগুলো তুলে ধরেন: আকাশ ফেটে যাবে, সেদিন তা হবে দুর্বল (৬৯:১৬)। যেদিন মেঘসহ আকাশ বিদীর্ণ হবে আর ফেরেশতাদের দলে দলে নামানো হবে (২৫:২৫)। আর যখন আকাশ ফেটে যাবে এবং তার রবের হুকুম শুনবে, তার তো এটাই করণীয় (৮৪:১ ও ৮৪:২)। বাগাভী ক্রিয়াটির অর্থ করেন ইনফারাজাত, ফাঁক হয়ে যাবে। সঙ্গে যোগ করেন, ফেরেশতাদের নামার জন্য আকাশ তখন দরজায় দরজায় ভরে যাবে। সা'দী দৃশ্যটা পূর্ণ করেন: সূর্য ও চাঁদ আলো হারাবে, তারাগুলো ছিটকে পড়বে।"
          }
        ]
      },
      {
        "h": {
          "en": "Warda: Rose or Roan",
          "bn": "ওয়ারদা: গোলাপ, না ঘোড়া"
        },
        "p": [
          {
            "en": "Then fa-kanat wardatan ka-d-dihan: and it becomes warda, like dihan. Both nouns carry real disagreement. For warda, the Muyassar takes the flower: the sky turns red, like the colour of the rose. Al-Qurtubi relates, as something said, that it takes on the redness of the rose and the flowing of oil. Sa'id ibn Jubayr and Qatada, in al-Qurtubi's report, say simply that it becomes red. At-Tabari carries Qatada's fuller words by several chains: today it is green, as you see, and that Day it will have another colour; one chain says its colour then is redness.",
            "bn": "তারপর ফা কানাত ওয়ারদাতান কাদ্দিহান: আর তা হয়ে যাবে ওয়ারদা, দিহানের মতো। দুটি শব্দ নিয়েই সত্যিকারের মতভেদ আছে। ওয়ারদা বলতে মুয়াসসার ফুলটাই বোঝে: আকাশ লাল হয়ে যাবে, গোলাপের রঙের মতো। কুরতুবী 'বলা হয়' বলে একটি মত আনেন: আকাশ ধরবে গোলাপের লালিমা আর তেলের মতো গড়িয়ে চলা। সাঈদ ইবন জুবাইর ও কাতাদা থেকে কুরতুবীর বর্ণনা ছোট: আকাশ লাল হয়ে যাবে। কাতাদার পুরো কথা তাবারী কয়েকটি সনদে আনেন: আজ তা সবুজ, যেমন তোমরা দেখছ, আর সেদিন তার রং হবে অন্য রকম। একটি সনদে আছে, সেদিন তার রং হবে লাল।"
          },
          {
            "en": "Others read warda as a horse. Ibn Abbas, by the chain of Abu Kudayna from Qabus from his father, says: like the ward horse; at-Tabari and Ibn Kathir both carry this. At-Tabari's own explanation follows it: its colour will be that of the red ward pack-horse, and he says the people of interpretation said the same. Abu Salih: like the colour of the ward pack-horse, then afterwards like dihan. Ad-Dahhak, in at-Tabari: the sky changes until its colour is that of a ward mount. As-Suddi, in Ibn Kathir: like the colour of the ward she-mule.",
            "bn": "অন্যরা ওয়ারদাকে ঘোড়া অর্থে নিয়েছেন। আবু কুদাইনা, কাবূস ও তাঁর পিতার সনদে ইবন আব্বাস (রাঃ) বলেন: ওয়ারদ ঘোড়ার মতো। তাবারী ও ইবন কাসীর দুজনেই এ বর্ণনা এনেছেন। তাবারী নিজেও এ অর্থেই ব্যাখ্যা করেন: আকাশের রং হবে লালচে ওয়ারদ মালবাহী ঘোড়ার রঙের মতো। তিনি বলেন, তাফসীরকারেরাও তা-ই বলেছেন। আবু সালিহ বলেন: ওয়ারদ মালবাহী ঘোড়ার রঙের মতো, তারপর দিহানের মতো। তাবারীর বর্ণনায় দাহহাক বলেন: আকাশ বদলে যাবে, তার রং হবে ওয়ারদ সওয়ারি পশুর মতো। ইবন কাসীরের বর্ণনায় সুদ্দী বলেন: ওয়ারদ মাদী খচ্চরের রঙের মতো।"
          },
          {
            "en": "Why a horse? Because its coat changes. Al-Qurtubi gives Ibn Abbas: the ward horse is a yellowish bay in spring, a red bay at the start of winter, and a dusky bay when winter grows harsh; a bay is called ward when it shifts through colours. Al-Farra', in al-Qurtubi, says the same and concludes that the sky's changing is likened to the changing of ward horses. Al-Baghawi defines the ward horse as white shading into red and yellow and relates the seasonal account; Ibn Kathir says al-Baghawi and others relate it. Al-Hasan, in Ibn Kathir: it becomes colours.",
            "bn": "ঘোড়া কেন? কারণ তার গায়ের রং বদলায়। কুরতুবী ইবন আব্বাস (রাঃ)-এর কথা আনেন: ওয়ারদ ঘোড়া বসন্তে হলদেটে বাদামি, শীতের শুরুতে লালচে বাদামি, আর শীত কড়া হলে ধূসর বাদামি। বাদামি ঘোড়া নানা রঙে বদলাতে থাকলে তাকে ওয়ারদ বলা হয়। কুরতুবীর বর্ণনায় ফাররাও একই কথা বলেন, আর শেষে বলেন, আকাশের রং বদলানোকে ওয়ারদ ঘোড়ার রং বদলানোর সঙ্গে তুলনা করা হয়েছে। বাগাভী ওয়ারদ ঘোড়ার পরিচয় দেন: সাদা, তাতে লাল আর হলুদের আভা। ঋতুবদলের বর্ণনাটাও তিনি আনেন। ইবন কাসীর বলেন, বাগাভী ও অন্যরা এটা বর্ণনা করেছেন। ইবন কাসীরের বর্ণনায় হাসান বসরী বলেন: আকাশ নানা রঙের হয়ে যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Dihan: Oil or Hide",
          "bn": "দিহান: তেল, না চামড়া"
        },
        "p": [
          {
            "en": "For dihan, most of the reports point to oil. Al-Qurtubi gives it from Mujahid, ad-Dahhak and others: dihan is oil, and the sense is that the sky takes on the clearness of oil, dihan being the plural of duhn. At-Tabari has Mujahid say simply: like oil; Ibn Kathir has him say: like the colours of dihan. Ad-Dahhak, in at-Tabari, glosses it as pure, and Ibn Zayd as shining. Al-Baghawi says the shifting colours of the ward are likened to oil and its shifting colours, and names ad-Dahhak, Mujahid, Qatada and ar-Rabi' for it.",
            "bn": "দিহান নিয়ে বেশির ভাগ বর্ণনা তেলের দিকে যায়। কুরতুবী মুজাহিদ, দাহহাক ও অন্যদের থেকে আনেন: দিহান মানে তেল। অর্থাৎ আকাশ তেলের মতো স্বচ্ছ হয়ে যাবে, আর দিহান হলো দুহন শব্দের বহুবচন। তাবারীর বর্ণনায় মুজাহিদের কথা ছোট: তেলের মতো। ইবন কাসীরের বর্ণনায় তিনি বলেন: দিহানের নানা রঙের মতো। তাবারীর বর্ণনায় দাহহাক এর অর্থ করেন খাঁটি, আর ইবন যায়দ করেন ঝলমলে। বাগাভী বলেন, ওয়ারদার বদলাতে থাকা রংকে তেল আর তেলের বদলাতে থাকা রঙের সঙ্গে তুলনা করা হয়েছে। এ মতের জন্য তিনি দাহহাক, মুজাহিদ, কাতাদা ও রাবী'র নাম নেন।"
          },
          {
            "en": "Within the oil reading the pictures still differ. Ata al-Khurasani, in Ibn Kathir: like the colour of rose oil in its yellowness. Muqatil, in al-Baghawi: like pure rose oil. Ata ibn Abi Rabah, in al-Baghawi: like pressed olive oil, which changes colour within the hour. Al-Hasan, in al-Qurtubi: like oil being poured, for when you pour it you see colours in it. Abu al-Jawza', in Ibn Kathir: in the clearness of oil. Zayd ibn Aslam, in al-Qurtubi: like the dregs of oil, and as-Suddi, in Ibn Kathir, likewise speaks of oil dregs.",
            "bn": "তেলের অর্থ নিলেও ছবিটা সবার কাছে এক নয়। ইবন কাসীরের বর্ণনায় আতা খুরাসানী বলেন: গোলাপ-তেলের হলদে রঙের মতো। বাগাভীর বর্ণনায় মুকাতিল বলেন: খাঁটি গোলাপ-তেলের মতো। বাগাভীর বর্ণনায় আতা ইবন আবী রাবাহ বলেন: নিংড়ানো জলপাই তেলের মতো, যা ঘণ্টার ভেতরে নানা রঙে বদলায়। কুরতুবীর বর্ণনায় হাসান বসরী বলেন: ঢালা তেলের মতো, ঢাললে তাতে নানা রং দেখা যায়। ইবন কাসীরের বর্ণনায় আবুল জাওযা বলেন: তেলের স্বচ্ছতার মতো। কুরতুবীর বর্ণনায় যায়দ ইবন আসলাম বলেন: তেলের তলানির মতো। ইবন কাসীরের বর্ণনায় সুদ্দীও তেলের তলানির কথা বলেন।"
          },
          {
            "en": "The other reading is leather. Ad-Dahhak relates from Ibn Abbas, in Ibn Kathir: it is red tanned hide. Al-Qurtubi relates, as something said, that dihan is pure red leather, citing Abu Ubayd and al-Farra': the sky turns red like hide from the fierce heat of the fire. Al-Kalbi, in al-Baghawi: like red hide. At-Tabari sets oil and hide side by side and ranks them: the sounder view is oil in the brightness of its colour, because that is the known usage of the Arabs. He alone ranks. The English translation used here follows the rose and oil; the Bengali follows red leather.",
            "bn": "আরেকটি মত চামড়া। ইবন কাসীরের বর্ণনায় দাহহাক ইবন আব্বাস (রাঃ) থেকে বলেন: এটা লাল পাকা চামড়া। কুরতুবী 'বলা হয়' বলে আনেন যে দিহান মানে খাঁটি লাল চামড়া, আর এর সূত্র দেন আবু উবায়দ ও ফাররা। অর্থাৎ আগুনের প্রচণ্ড তাপে আকাশ চামড়ার মতো লাল হয়ে যাবে। বাগাভীর বর্ণনায় কালবী বলেন: লাল চামড়ার মতো। তাবারী তেল আর চামড়া, দুই মতই পাশাপাশি রাখেন এবং একটিকে অগ্রাধিকার দেন: বেশি সঠিক হলো তেলের ঝলমলে রং, কারণ আরবদের ভাষায় এটাই পরিচিত। অগ্রাধিকার দেন কেবল তিনিই। এখানে ব্যবহৃত ইংরেজি অনুবাদ গোলাপ ও তেলের অর্থ নিয়েছে, আর বাংলা অনুবাদ নিয়েছে লাল চামড়ার অর্থ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sky That Melts",
          "bn": "যে আকাশ গলে যায়"
        },
        "p": [
          {
            "en": "Some commentators read the verse less as a single colour than as a state. Ibn Kathir's own explanation joins both: the sky melts as dregs and silver melt in the smelting, and it takes on colours as dyes used for painting do, now red, now yellow, blue or green. The Muyassar has it red like the rose, and like boiling oil and molten lead. As-Sa'di says it becomes, from the intensity of fear and alarm, like muhl and molten lead and the like. Each of these turns on heat, liquid and changing colour.",
            "bn": "কিছু তাফসীরকার আয়াতটিকে কোনো একক রঙের চেয়ে বরং আকাশের এক অবস্থা হিসেবে পড়েছেন। ইবন কাসীর নিজের ব্যাখ্যায় দুটো একসঙ্গে বলেন: চুল্লিতে তলানি আর রুপা যেমন গলে, আকাশও তেমনি গলবে। আর রং লাগানোর রঞ্জকের মতো তা নানা রং ধরবে, কখনো লাল, কখনো হলুদ, নীল বা সবুজ। মুয়াসসার বলে, আকাশ হবে গোলাপের মতো লাল, ফুটন্ত তেল আর গলা সিসার মতো। সা'দী বলেন, প্রচণ্ড ভয় ও অস্থিরতায় আকাশ হয়ে যাবে মুহলের মতো, গলা সিসা ও এ জাতীয় কিছুর মতো। এসব ব্যাখ্যার কেন্দ্রে আছে উত্তাপ, তরলতা আর রং বদল।"
          },
          {
            "en": "Some name the cause of the melting. Ibn Jurayj, in both Ibn Kathir and al-Baghawi, says the sky becomes like melted oil, and that is when the heat of Jahannam reaches it. Al-Qurtubi relates, as something said, that it melts with the splitting until it is red from the heat of the fire of Jahannam, and becomes like oil in its thinness and melting. And three of them, Ibn Kathir, the Muyassar and as-Sa'di, tie the picture to the same root: the severity of the matter and the terror of that Day. On that point these three agree.",
            "bn": "কেউ কেউ গলে যাওয়ার কারণও বলেন। ইবন কাসীর ও বাগাভী দুজনের বর্ণনাতেই ইবন জুরাইজ বলেন: আকাশ গলা তেলের মতো হয়ে যাবে, আর তা হবে যখন জাহান্নামের তাপ তাকে ছুঁয়ে যাবে। কুরতুবী 'বলা হয়' বলে আনেন: ফেটে যাওয়ার সঙ্গে সঙ্গে আকাশ গলতে থাকবে, জাহান্নামের আগুনের তাপে লাল হয়ে যাবে, আর পাতলা হয়ে গলে তেলের মতো হবে। তিনটি তাফসীর, ইবন কাসীর, মুয়াসসার ও সা'দী, ছবিটাকে একই মূলে বাঁধে: ব্যাপারের ভয়াবহতা আর সেই দিনের আতঙ্ক। এ জায়গায় তিনটি তাফসীরই একমত।"
          }
        ]
      },
      {
        "h": {
          "en": "A When Left Hanging",
          "bn": "উত্তরহীন 'যখন'"
        },
        "p": [
          {
            "en": "Fa-idha means and when, and a when normally waits for its then. Here the verse ends on the image, and what follows is the refrain at 55:38. None of the commentaries consulted for this verse says where the answer to that when falls, or whether it is left unstated, so this article supplies none. What they do say is that the colour belongs to the moment of splitting: al-Baghawi speaks of the sky's change of colour at its splitting, and al-Qurtubi's unnamed view has it melt with the splitting. The Muyassar runs straight from the image into the refrain.",
            "bn": "ফা ইযা মানে আর যখন। সাধারণত যখন বললে তারপর কী হবে, সেটা শোনার অপেক্ষা থাকে। এখানে আয়াতটি ছবিটা দেখিয়েই শেষ হয়, আর পরে আসে ৫৫:৩৮ আয়াতের প্রশ্নবাক্য। এ আয়াতের জন্য পড়া কোনো তাফসীরই বলেনি যখন-এর জবাব কোথায়, বা সেটা উহ্য রাখা হয়েছে কি না। তাই এ লেখাও কোনো জবাব বসিয়ে দিচ্ছে না। তাঁরা যা বলেন তা হলো, রং বদলানো ঘটবে ফেটে যাওয়ার মুহূর্তেই। বাগাভী ফেটে যাওয়ার সময় আকাশের রং বদলের কথা বলেন, আর কুরতুবীর আনা নামহীন মতে ফাটার সঙ্গে সঙ্গেই আকাশ গলতে থাকে। মুয়াসসার ছবির বর্ণনা থেকে সরাসরি প্রশ্নবাক্যে চলে যায়।"
          },
          {
            "en": "On narration, the record is short. No commentary consulted here attaches a hadith from the six major collections to this verse. Ibn Kathir cites a single narration through Imam Ahmad's chain, which could not be checked against a hadith collection for this article, so it is left out rather than quoted. No occasion of revelation is given for the verse by any of these sources. Ma'arif al-Qur'an treats this verse within a group, and its comment there speaks only to 55:35, so it is not used here.",
            "bn": "বর্ণনার দিক থেকে কথা অল্প। এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে ছয়টি প্রধান হাদিসগ্রন্থের কোনো হাদিস জুড়ে দেয়নি। ইবন কাসীর ইমাম আহমদের সনদে একটিমাত্র বর্ণনা আনেন। এ লেখার জন্য তা কোনো হাদিসগ্রন্থের সঙ্গে মিলিয়ে দেখা যায়নি, তাই উদ্ধৃত না করে বাদ রাখা হয়েছে। এসব সূত্রের কোনোটিই এ আয়াতের শানে নুযূল উল্লেখ করেনি। মাআরিফুল কুরআন আয়াতটিকে কয়েকটি আয়াতের দলের ভেতরে আলোচনা করেছে, তবে সেখানে তার মন্তব্য কেবল ৫৫:৩৫ আয়াত নিয়ে, তাই এখানে তা ব্যবহার হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Terror Followed by Favour",
          "bn": "ভয়ের পরেই নিয়ামতের প্রশ্ন"
        },
        "p": [
          {
            "en": "After the image, the refrain returns at 55:38: so which of the favours of your Lord will you deny? Its pattern and its address to jinn and mankind are studied at 55:13 and are not repeated here. The question in this place is narrower. Why ask about favours straight after a sky that splits, reddens and melts? A reader might expect the refrain after fruit or the creation of man, all named earlier in the surah, and not after a scene of terror.",
            "bn": "ছবির পরেই ৫৫:৩৮ আয়াতে প্রশ্নবাক্যটি ফিরে আসে: তোমরা তোমাদের রবের কোন কোন নিয়ামত অস্বীকার করবে? এর বারবার ফিরে আসা আর জ্বিন ও মানুষকে একসঙ্গে ডাকার আলোচনা ৫৫:১৩ আয়াতে হয়েছে, এখানে আর তা তোলা হচ্ছে না। এখানকার প্রশ্নটা আরও নির্দিষ্ট। আকাশ ফাটবে, লাল হবে, গলে যাবে, আর ঠিক তার পরেই নিয়ামতের কথা কেন? পাঠক হয়তো আশা করবেন, এ প্রশ্ন আসবে ফলমূল বা মানুষ সৃষ্টির মতো নিয়ামতের পরে, যেগুলোর কথা সূরার শুরুর দিকে এসেছে, ভয়ের দৃশ্যের পরে নয়।"
          },
          {
            "en": "Ibn Kathir's abridged English commentary, which treats 55:37 to 55:45 together, gives an answer for the whole group. Punishing the criminals and favouring the people of taqwa, it says, are both from Allah's grace, mercy, justice and kindness to His creatures. His warnings of punishment, such as those in these verses, should move every creature to leave shirk and disobedience, and that is why He reminds them of this favour. On this reading, being told plainly of the Day before it comes is itself among the gifts the refrain counts.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ৫৫:৩৭ থেকে ৫৫:৪৫ পর্যন্ত আয়াত একসঙ্গে আলোচনা করে, আর পুরো দলের জন্য একটি জবাব দেয়। সেখানে বলা হয়েছে, অপরাধীদের শাস্তি দেওয়া আর মুত্তাকীদের প্রতি অনুগ্রহ করা, দুটোই সৃষ্টির প্রতি আল্লাহর দয়া, রহমত, ন্যায় ও মমতা থেকে আসে। এসব আয়াতে যে শাস্তির সতর্কবাণী আছে, তা প্রত্যেক সৃষ্টিকে শিরক আর নাফরমানি ছেড়ে দিতে উদ্বুদ্ধ করার কথা। আর এ কারণেই আল্লাহ তাদের এ নিয়ামতের কথা মনে করিয়ে দেন। এ পাঠ অনুযায়ী, দিনটি আসার আগেই সে সম্পর্কে স্পষ্ট করে জানিয়ে দেওয়াও প্রশ্নবাক্যের গোনা নিয়ামতগুলোর একটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Many Colours, One Warning",
          "bn": "রং অনেক, সতর্কবাণী এক"
        },
        "p": [
          {
            "en": "It helps to see how wide the reports run. Ibn Abbas alone is quoted three ways by three chains: red tanned hide, through ad-Dahhak; the ward horse, through Qabus; and simply that its colour changes, through al-Awfi. Qatada is quoted with green giving way to redness. Rose, horse, oil, dregs, hide and molten lead all appear in the texts read for this verse. Except for at-Tabari's preference for oil, none of these commentators sets the readings in rank, and this article does not either. The two translations used here have each chosen from within that range.",
            "bn": "বর্ণনাগুলো কত দূর ছড়িয়ে আছে, সেটা দেখা কাজে দেয়। শুধু ইবন আব্বাস (রাঃ) থেকেই তিনটি সনদে তিন রকম কথা এসেছে। দাহহাকের সূত্রে লাল পাকা চামড়া, কাবূসের সূত্রে ওয়ারদ ঘোড়া, আর আওফীর সূত্রে শুধু এটুকু যে আকাশের রং বদলে যাবে। কাতাদা থেকে এসেছে সবুজ বদলে লাল হওয়ার কথা। গোলাপ, ঘোড়া, তেল, তলানি, চামড়া, গলা সিসা, সবই এ আয়াতের জন্য পড়া তাফসীরে পাওয়া যায়। তেলের পক্ষে তাবারীর অগ্রাধিকার ছাড়া এসব তাফসীরকারের কেউ মতগুলোকে ক্রমে সাজাননি, এ লেখাও সাজাচ্ছে না। এখানে ব্যবহৃত দুই অনুবাদ এই পরিসরের ভেতর থেকেই নিজ নিজ অর্থ বেছে নিয়েছে।"
          },
          {
            "en": "What the readings share is plainer than what divides them. The disagreement is about the picture: a flower, a coat, a liquid, a hide. It is not about the event. Each of these commentators has the sky that now stands over us split, change and lose its familiar face on that Day. A reader can carry the open question honestly and still receive the whole of the warning. Arguing over the shade while ignoring what it announces would miss their shared point.",
            "bn": "মতগুলো কোথায় আলাদা, তার চেয়ে কোথায় মেলে, সেটাই বেশি স্পষ্ট। মতভেদ ছবি নিয়ে: ফুল, ঘোড়ার গায়ের রং, তরল, নাকি চামড়া। ঘটনা নিয়ে কোনো মতভেদ নেই। এসব তাফসীরকারের প্রত্যেকের কাছেই আজ মাথার উপর যে আকাশ দাঁড়িয়ে আছে, সেদিন তা ফাটবে, বদলাবে, তার চেনা চেহারা হারাবে। খোলা প্রশ্নটা সততার সঙ্গে খোলা রেখেও পাঠক পুরো সতর্কবাণীটা গ্রহণ করতে পারেন। রঙের সূক্ষ্ম তফাত নিয়ে তর্কে মেতে রংটা কী ঘোষণা করছে তা ভুলে গেলে, সবার মিলিত কথাটাই হারিয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Under Tonight's Sky",
          "bn": "আজ রাতের আকাশের নিচে"
        },
        "p": [
          {
            "en": "Qatada's words in at-Tabari begin with the sky as you see it today. That is where the verse meets its reader. Few things feel more settled than the sky; it was there over our grandparents and will be there, we assume, over our grandchildren. The verse takes the most stable thing in ordinary sight and shows it giving way. If the sky can split and change colour, then health, wealth, position and the plans we treat as fixed are held far more loosely than they look. The verse invites honest stock-taking, not despair.",
            "bn": "তাবারীর বর্ণনায় কাতাদার কথা শুরু হয় আজকের আকাশ দিয়ে, যেমনটা তোমরা দেখছ। পাঠকের সঙ্গে আয়াতের যোগটা ঠিক এখানেই। আকাশের চেয়ে স্থির কিছু খুব কমই মনে হয়। দাদা-দাদির মাথার উপর ছিল, আমরা ধরে নিই নাতি-নাতনির মাথার উপরও থাকবে। চোখে দেখা সবচেয়ে স্থির জিনিসটাকেই আয়াতটি ভেঙে পড়তে দেখায়। আকাশই যদি ফাটতে আর রং বদলাতে পারে, তাহলে সুস্থতা, সম্পদ, পদমর্যাদা আর যেসব পরিকল্পনাকে আমরা পাকা ভেবে বসে আছি, সেগুলোর বাঁধন দেখতে যেমন, আসলে তার চেয়ে অনেক আলগা। এ আয়াত হতাশ হতে বলে না, বলে নিজের হিসাবটা সৎভাবে মিলিয়ে নিতে।"
          },
          {
            "en": "As-Sa'di ties the sky's change to intense fear and alarm, and Ibn Kathir to the severity of the matter and the terror of that Day. Fear is a fitting response here, so long as it turns the heart towards Allah and not away from Him. A practical answer is to name one sin to leave and one duty to restore, and to do it now, while the sky still keeps its familiar face. Repentance delayed until the scene arrives is repentance delayed too long; the time to act on the warning is before it comes true.",
            "bn": "সা'দী আকাশের এ পরিবর্তনকে প্রচণ্ড ভয় ও অস্থিরতার সঙ্গে জুড়েছেন, আর ইবন কাসীর জুড়েছেন ব্যাপারের ভয়াবহতা ও সেই দিনের আতঙ্কের সঙ্গে। এখানে ভয় পাওয়াটাই স্বাভাবিক, যদি সেই ভয় অন্তরকে আল্লাহর দিকে ফেরায়, তাঁর থেকে দূরে না সরায়। বাস্তবে এর জবাব হতে পারে এমন: একটা গুনাহ ঠিক করুন যা ছেড়ে দেবেন, আর একটা দায়িত্ব যা আবার শুরু করবেন। আর সেটা করুন এখনই, আকাশ তার চেনা চেহারায় থাকতে থাকতেই। দৃশ্যটা সামনে আসা পর্যন্ত তওবা ফেলে রাখলে অনেক দেরি হয়ে যায়। সতর্কবাণী সত্য হয়ে দেখা দেওয়ার আগেই তা মেনে আমল করার সময়।"
          },
          {
            "en": "Then let the refrain do its work. If a plain warning given in advance is a favour, as Ibn Kathir's English commentary on this group of verses says, the right answer to which favour will you deny is thanks, and thanks shows in obedience. Whatever colour the commentators pictured, the sky will not hold its shape forever, and He who warned of it is He whose mercy can still be sought.",
            "bn": "তারপর প্রশ্নবাক্যটিকে তার কাজ করতে দিন। এই আয়াতগুলোর দল নিয়ে ইবন কাসীরের ইংরেজি তাফসীর যেমন বলে, আগেভাগে স্পষ্ট সতর্ক করাও যদি নিয়ামত হয়, তবে কোন নিয়ামত অস্বীকার করবে, এ প্রশ্নের সঠিক জবাব হলো শোকর। আর শোকর দেখা যায় আনুগত্যে। তাফসীরকারেরা যে রঙের ছবিই আঁকুন, আকাশ চিরকাল এই আকারে থাকবে না। আর যিনি এ বিষয়ে সতর্ক করেছেন, তাঁর রহমত এখনো চাওয়া যায়।"
          }
        ]
      }
    ]
  },
  "55:41": {
    "sections": [
      {
        "h": {
          "en": "Six Words After a Silence",
          "bn": "নীরবতার পরে ছয় শব্দ"
        },
        "p": [
          {
            "en": "Ar-Rahman has reached the Day itself. In 55:37 the sky splits open; 55:39 says that on that Day no human or jinn will be asked about his sin; the refrain follows. Then come six Arabic words: yu'rafu al-mujrimuna bi-simahum fa-yu'khadhu bil-nawasi wal-aqdam, the criminals will be known by their marks and seized by the forelocks and the feet. 55:43 names where they are taken: this is Hell, which the criminals deny. 55:44 has them going round between it and scalding water.",
            "bn": "আর-রহমান এবার সেই দিনটির ভেতরে এসে দাঁড়িয়েছে। ৫৫:৩৭ আয়াতে আকাশ ফেটে যায়। ৫৫:৩৯ বলে, সেদিন কোনো মানুষ বা জ্বিনকে তার গুনাহ সম্পর্কে জিজ্ঞেস করা হবে না। তারপর ফিরে আসে সেই পুনরাবৃত্ত প্রশ্ন। এরপর আরবিতে ছয়টি শব্দ: ইউ'রাফুল মুজরিমূনা বিসীমাহুম ফাইউ'খাযু বিন্নাওয়াসী ওয়াল আকদাম। অপরাধীদের চেনা যাবে তাদের চিহ্ন দেখে, আর কপালের চুল ও পা ধরে পাকড়াও করা হবে। কোথায় নেওয়া হবে, ৫৫:৪৩ তা জানিয়ে দেয়: এই সেই জাহান্নাম, অপরাধীরা যাকে মিথ্যা বলত। ৫৫:৪৪ আয়াতে তারা ঘুরপাক খায় জাহান্নাম আর ফুটন্ত পানির মাঝে।"
          },
          {
            "en": "Two things stand out before any commentary. Both verbs are passive: yu'rafu, they will be known, and yu'khadhu, they will be seized. The verse does not say who does the knowing or who takes hold; the commentators supply that. And the particle fa joins the two, so that once they are known, they are taken. No hearing is described, no plea, no exchange of words. The verse just before has already said that no one there is asked about his sin.",
            "bn": "তাফসীরে যাওয়ার আগেই দুটি জিনিস চোখে পড়ে। দুটি ক্রিয়াই কর্মবাচ্য: ইউ'রাফু, তাদের চেনা যাবে, আর ইউ'খাযু, তাদের ধরা হবে। কে চিনবে আর কে ধরবে, আয়াত তা বলে না। সে কথা আসে তাফসীরকারদের কাছ থেকে। আর 'ফা' অব্যয়টি দুটো কাজকে জুড়ে দিয়েছে: চেনা হলো, অমনি ধরা হলো। মাঝখানে কোনো শুনানির কথা নেই, কোনো আবেদন নেই, কথা চালাচালিও নেই। ঠিক আগের আয়াতেই তো বলা হয়ে গেছে, সেখানে কাউকে তার গুনাহ নিয়ে প্রশ্ন করা হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Does the Knowing",
          "bn": "চিনবে কারা"
        },
        "p": [
          {
            "en": "Sima is a mark or a sign; Ma'arif al-Qur'an glosses the word simply as a sign. Ibn Kathir explains bi-simahum as marks that appear on them. At-Tabari says whose doing the marks are: the angels will know the criminals by their signs and their marks, the marks with which Allah marks them. On his reading the mark is set on them by Allah. The Muyassar, in a single line, also makes the angels the ones who recognise them.",
            "bn": "সীমা মানে চিহ্ন বা নিদর্শন। মাআরিফুল কুরআন শব্দটির অর্থ দেয় সোজা কথায়: নিদর্শন। ইবন কাসীর বিসীমাহুম-এর ব্যাখ্যা করেন এভাবে: এমন সব চিহ্ন, যা তাদের গায়ে ফুটে উঠবে। চিহ্নগুলো কার দেওয়া, তাবারী সেটাও বলে দেন। ফেরেশতারা অপরাধীদের চিনবে তাদের নিদর্শন আর চিহ্ন দেখে, যে চিহ্ন আল্লাহ তাদের গায়ে লাগিয়ে দেবেন। তাঁর ব্যাখ্যায় চিহ্নটা তারা নিজেরা বেছে নেয়নি, আল্লাহ তা বসিয়ে দিয়েছেন। মুয়াসসারও এক বাক্যে বলে, যারা চিনবে তারা ফেরেশতা।"
          },
          {
            "en": "Ma'arif al-Qur'an likewise says the angels will recognise the guilty by these signs and seize them. So the passive verbs leave no gap in the commentators' picture: those who know are those who take hold. Al-Qurtubi and the Muyassar make the angels the ones who seize, and at-Tabari and Ibn Kathir name them as the zabaniyah; the abridged English Ibn Kathir calls them the angels of punishment. This is the scene 55:39 prepared: recognition without inquiry.",
            "bn": "মাআরিফুল কুরআনও বলে, ফেরেশতারা এসব নিদর্শন দেখে অপরাধীদের চিনবে আর পাকড়াও করবে। ফলে কর্মবাচ্য ক্রিয়ার যে ফাঁকা জায়গা, তাফসীরকারদের ছবিতে তা আর ফাঁকা থাকে না। যারা চেনে, ধরে তারাই। কুরতুবী আর মুয়াসসার বলেন, ধরবে ফেরেশতারা। তাবারী ও ইবন কাসীর তাদের নাম দেন যাবানিয়া। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ তাদের বলে শাস্তির ফেরেশতা। ৫৫:৩৯ যে দৃশ্যের জন্য মন তৈরি করেছিল, এ সেই দৃশ্য: জেরা ছাড়াই চেনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Dark Faces, Blue Eyes",
          "bn": "কালো মুখ, নীল চোখ"
        },
        "p": [
          {
            "en": "What are the marks? At-Tabari answers in his own explanation and then supports it from two early authorities. From al-Hasan: they will be known by the blackening of their faces and the blueness of their eyes. From Qatadah: blue of eye, black of face. Ibn Kathir reports the same from al-Hasan and Qatadah together, al-Qurtubi from al-Hasan, and al-Baghawi gives it as the meaning without naming anyone. Ma'arif al-Qur'an, giving it from Hasan al-Basri, adds that their faces will turn pale with grief.",
            "bn": "চিহ্নগুলো কী? তাবারী প্রথমে নিজের ব্যাখ্যায় উত্তর দেন, তারপর দুজন প্রথম যুগের আলিমের বক্তব্য দিয়ে তা মজবুত করেন। হাসান বলেন, তাদের চেনা যাবে মুখের কালো রং আর চোখের নীল রং দেখে। কাতাদা বলেন, নীল চোখ, কালো মুখ। ইবন কাসীর একই কথা হাসান ও কাতাদা দুজনের কাছ থেকে আনেন, কুরতুবী আনেন হাসানের কাছ থেকে। বাগাভী কারও নাম না নিয়ে সরাসরি এটাকেই অর্থ হিসেবে দেন। মাআরিফুল কুরআন কথাটা হাসান বসরীর সূত্রে এনে যোগ করে, দুঃখে তাদের মুখ ফ্যাকাশে হয়ে যাবে।"
          },
          {
            "en": "The commentators tie the marks to other verses. Al-Qurtubi cites 20:102, where Allah says He will gather the criminals on that Day zurqa, blue-eyed, and 3:106, the Day when some faces turn white and some turn black. Al-Baghawi cites 3:106 as well. As these commentators read it, the Qur'an explains the Qur'an here. Neither of those verses, nor this verse, speaks of any colour of eye or skin in this world; each describes what Allah sets on the criminals on that Day.",
            "bn": "তাফসীরকারেরা এই চিহ্নগুলোকে অন্য আয়াতের সঙ্গে মিলিয়ে পড়েন। কুরতুবী আনেন ২০:১০২, যেখানে আল্লাহ বলেন, সেদিন তিনি অপরাধীদের একত্র করবেন যুরকা অবস্থায়, অর্থাৎ নীল চোখ নিয়ে। সঙ্গে আনেন ৩:১০৬, যেদিন কিছু মুখ উজ্জ্বল হবে আর কিছু মুখ কালো। বাগাভীও ৩:১০৬ উদ্ধৃত করেন। তাঁদের পাঠে এখানে কুরআনই কুরআনের ব্যাখ্যা দিচ্ছে। তবে ওই দুই আয়াত বা এই আয়াত, কোনোটিই দুনিয়ার কারও চোখ বা গায়ের রং নিয়ে কথা বলে না। প্রতিটি আয়াত বলে সেদিন আল্লাহ অপরাধীদের গায়ে কী বসিয়ে দেবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Asked, Yet Questioned",
          "bn": "প্রশ্ন নেই, তবু জবাবদিহি"
        },
        "p": [
          {
            "en": "If no human or jinn is asked about his sin, as 55:39 says, how does that sit with 15:92 and 15:93: by your Lord, We will surely question them all about what they used to do? Ibn Kathir, commenting on 55:39, sets out three answers. The first is that these are two states. Like 77:35 and 77:36, a Day on which they will not speak nor be permitted to excuse themselves, this is one state; in another, all creatures are asked about all their deeds.",
            "bn": "৫৫:৩৯ বলছে, কোনো মানুষ বা জ্বিনকে তার গুনাহ সম্পর্কে জিজ্ঞেস করা হবে না। অথচ ১৫:৯২ ও ১৫:৯৩ বলে: তোমার রবের শপথ, তারা যা করত সে সম্পর্কে আমি অবশ্যই তাদের সবাইকে জিজ্ঞেস করব। দুটো কথা মেলে কীভাবে? ৫৫:৩৯-এর তাফসীরে ইবন কাসীর তিনটি জবাব সাজান। প্রথম জবাব: এ দুটি আলাদা অবস্থা। ৭৭:৩৫ ও ৭৭:৩৬ আয়াতে এমন এক দিনের কথা আছে, যেদিন তারা কথা বলবে না, ওজর পেশ করার অনুমতিও পাবে না। এটা একটি অবস্থা। আরেক অবস্থায় সব সৃষ্টিকে তাদের সব আমল সম্পর্কে জিজ্ঞেস করা হবে।"
          },
          {
            "en": "For that first answer he cites Qatadah: there was a questioning, then their mouths were sealed and their hands and feet spoke of what they used to do. The second answer, from Ibn Abbas through Ali ibn Abi Talhah: He does not ask them whether they did this or that, since He knows it better than they do; He asks them why they did it. The third, from Mujahid: the angels do not ask about the criminal; they know them by their marks. That answer leads straight into 55:41.",
            "bn": "প্রথম জবাবের পক্ষে তিনি কাতাদার কথা আনেন: প্রশ্ন একবার হয়েছিল, তারপর তাদের মুখে মোহর মেরে দেওয়া হয়, আর তাদের হাত-পা বলে দেয় তারা কী করত। দ্বিতীয় জবাব আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে। আল্লাহ তাদের জিজ্ঞেস করবেন না, তোমরা কি অমুক কাজ করেছ? কারণ সেটা তিনি তাদের চেয়ে ভালো জানেন। তিনি জিজ্ঞেস করবেন, কেন করেছ? তৃতীয় জবাব মুজাহিদের: ফেরেশতারা অপরাধী সম্পর্কে কাউকে জিজ্ঞেস করবে না, চিহ্ন দেখেই তাদের চিনে নেবে। এই জবাব সোজা গিয়ে মেলে ৫৫:৪১-এর সঙ্গে।"
          },
          {
            "en": "Ibn Kathir adds that this third answer seems to describe the time after they have been ordered to the Fire: at that point they are not asked about their sins, but led to it and thrown in. At-Tabari reads 55:39 more simply. The angels do not ask the criminals about their sins, because Allah has kept those sins on record against them, and their Lord does not ask one of them about another's sins. He also reports Mujahid's line about the marks.",
            "bn": "ইবন কাসীর যোগ করেন, তৃতীয় জবাবটা যেন সেই সময়ের কথা, যখন তাদের জাহান্নামে নেওয়ার হুকুম হয়ে গেছে। তখন আর গুনাহ নিয়ে প্রশ্ন হয় না, তাদের টেনে নিয়ে গিয়ে সেখানে ফেলে দেওয়া হয়। তাবারী ৫৫:৩৯ পড়েন আরও সরলভাবে। ফেরেশতারা অপরাধীদের গুনাহ নিয়ে প্রশ্ন করবে না, কারণ আল্লাহ সেসব গুনাহ তাদের বিরুদ্ধে সংরক্ষণ করে রেখেছেন। আর একজনের গুনাহ নিয়ে তাদের রব আরেকজনকে প্রশ্ন করবেন না। চিহ্ন নিয়ে মুজাহিদের কথাটিও তিনি বর্ণনা করেন।"
          },
          {
            "en": "At-Tabari relays a report from Ibn Abbas that likens 55:39 to 28:78, the criminals will not be asked about their sins, and to 2:119, you will not be asked about the companions of Hellfire. As-Sa'di, in his comment here, says that when Allah does question them, it is a questioning of rebuke, making them own what they did. He knows it better than they do, but He wills that His conclusive proof and His great wisdom be plain to creation.",
            "bn": "তাবারী ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন, যেখানে ৫৫:৩৯-কে তুলনা করা হয়েছে ২৮:৭৮-এর সঙ্গে: অপরাধীদের তাদের গুনাহ সম্পর্কে জিজ্ঞেস করা হবে না। তুলনা করা হয়েছে ২:১১৯-এর সঙ্গেও: জাহান্নামীদের সম্পর্কে তোমাকে প্রশ্ন করা হবে না। সাদী এ আয়াতের আলোচনায় বলেন, আল্লাহ যখন তাদের প্রশ্ন করেন, তা ভর্ৎসনার প্রশ্ন, নিজের কাজ নিজের মুখে স্বীকার করিয়ে নেওয়ার প্রশ্ন। তিনি তাদের চেয়ে ভালোই জানেন। তবু তিনি চান, তাঁর অকাট্য প্রমাণ আর মহান প্রজ্ঞা গোটা সৃষ্টির সামনে স্পষ্ট হয়ে উঠুক।"
          }
        ]
      },
      {
        "h": {
          "en": "Hair Above the Brow",
          "bn": "কপালের ওপরের চুল"
        },
        "p": [
          {
            "en": "Nawasi is the plural of nasiyah. Al-Qurtubi defines it as the hair at the front of the head, and the Muyassar renders the phrase as the front part of their heads; Ma'arif al-Qur'an translates it forelock. At-Tabari's reading is the plainest: the zabaniyah take them by their forelocks and their feet, drag them to Jahannam and hurl them into it. As-Sa'di has them seized by forelocks and feet, thrown into the Fire and dragged in it.",
            "bn": "নাওয়াসী শব্দটি নাসিয়া-র বহুবচন। কুরতুবী এর অর্থ বলেন মাথার সামনের দিকের চুল। মুয়াসসার বাক্যটির অর্থ দেয় মাথার সামনের অংশ ধরে। মাআরিফুল কুরআন এর ইংরেজি করে ফোরলক, অর্থাৎ কপালের ওপরের চুলের গোছা। তাবারীর ব্যাখ্যা সবচেয়ে সাদামাটা: যাবানিয়া তাদের কপালের চুল আর পা ধরে টেনে নিয়ে যাবে জাহান্নামের দিকে, তারপর ছুড়ে ফেলবে তার ভেতরে। সাদী বলেন, তাদের কপালের চুল আর পা ধরে জাহান্নামে ফেলা হবে, আর সেখানেই টেনে-হিঁচড়ে নেওয়া হবে।"
          },
          {
            "en": "Others describe a binding. Al-Baghawi says the feet are drawn up to the forelocks from behind, and they are thrown into the Fire. Ibn Kathir explains that the zabaniyah gather the forelock with the feet and cast the person in that way. He and al-Qurtubi both report from ad-Dahhak that forelock and feet are joined in a chain behind the back. Ibn Kathir adds from as-Suddi that the forelock is tied to the foot and the back twisted, and, through al-A'mash, from Ibn Abbas: he is taken by forelock and foot and broken as firewood is broken in the oven.",
            "bn": "অন্যরা বর্ণনা করেন বেঁধে ফেলার ছবি। বাগাভী বলেন, পেছন দিক থেকে পা টেনে এনে কপালের চুলের সঙ্গে মেলানো হবে, তারপর জাহান্নামে ফেলা হবে। ইবন কাসীরের ব্যাখ্যায় যাবানিয়া কপালের চুল আর পা একসঙ্গে জড়ো করে সেই অবস্থাতেই তাকে ছুড়ে দেবে। ইবন কাসীর ও কুরতুবী দুজনেই দাহহাকের বক্তব্য আনেন: পিঠের পেছনে এক শিকলে কপালের চুল আর পা একসঙ্গে বাঁধা হবে। ইবন কাসীর সুদ্দীর কথাও আনেন: কপালের চুল পায়ের সঙ্গে বেঁধে পিঠ মুচড়ে দেওয়া হবে। আমাশের সূত্রে ইবন আব্বাস (রাঃ) থেকে তিনি আনেন: কপালের চুল আর পা ধরে তাকে ভাঙা হবে, যেমন চুলায় দেওয়ার জন্য লাকড়ি ভাঙা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Dragged, or Bent Double",
          "bn": "টেনে নেওয়া, না দুমড়ে ফেলা"
        },
        "p": [
          {
            "en": "Al-Qurtubi gathers further possibilities, each introduced with the words it was said. One: this is done to make the punishment more severe and the disfigurement greater. Another pictures something different: the angels drag them to the Fire, sometimes taking a person by the forelock and dragging him on his face, sometimes by the feet and dragging him on his head. He also reports a second form from ad-Dahhak, in which the feet are taken and joined to the forelock until the back breaks.",
            "bn": "কুরতুবী আরও কয়েকটি সম্ভাবনা জড়ো করেন, প্রতিটির শুরুতে বলেন 'বলা হয়েছে'। একটি হলো, শাস্তি আরও কঠিন করতে আর চেহারা আরও বিকৃত করতেই এমন করা হবে। আরেকটি অন্য রকম ছবি আঁকে। ফেরেশতারা তাদের টেনে নেবে জাহান্নামের দিকে। কখনো কপালের চুল ধরে মুখের ওপর দিয়ে হিঁচড়ে নেবে, কখনো পা ধরে মাথার ওপর দিয়ে। দাহহাক থেকে তিনি আরেকটি রূপও বর্ণনা করেন: দুই পা ধরে কপালের চুলের সঙ্গে জুড়ে দেওয়া হবে, যতক্ষণ না পিঠ ভেঙে যায়।"
          },
          {
            "en": "Ma'arif al-Qur'an sets out the range in three explanations: some will be dragged by the forelocks and others by the feet; or the same person sometimes by one and sometimes by the other; or the forelocks are tied to the feet and they are thrown in. It does not choose among them and closes with Allah knows best. The verse itself gives two words, forelocks and feet. The commentators agree that this is a seizing into the Fire, and differ on how the two are held.",
            "bn": "মাআরিফুল কুরআন তিনটি ব্যাখ্যায় পুরো পরিসরটা সাজায়। কাউকে টানা হবে কপালের চুল ধরে, কাউকে পা ধরে। অথবা একই মানুষকে কখনো চুল ধরে, কখনো পা ধরে। অথবা কপালের চুল পায়ের সঙ্গে বেঁধে জাহান্নামে ছুড়ে ফেলা হবে। এর কোনোটিকে সে বেছে নেয় না, শেষ করে 'আল্লাহই ভালো জানেন' বলে। আয়াত নিজে দিয়েছে দুটি শব্দ: কপালের চুল আর পা। তাফসীরকারেরা একমত যে এ হলো জাহান্নামের দিকে পাকড়াও। মতভেদ শুধু এ নিয়ে, দুটোকে ধরা হবে কীভাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Kinds of Marking",
          "bn": "দুই রকম চিহ্ন"
        },
        "p": [
          {
            "en": "Ibn Kathir does not leave the marks of the criminals standing alone. Commenting on 55:39, he says they are known by their marks just as the believers are known by the ghurrah and tahjil, the brightness of forehead and limbs, from the traces of ablution. The abridged English puts it as the light that will appear on the parts of the body they used to wash. He gives no chain there. A narration in al-Bukhari's Sahih uses those same words; it is not attached to this verse.",
            "bn": "ইবন কাসীর অপরাধীদের চিহ্নের কথা একা দাঁড় করিয়ে রাখেন না। ৫৫:৩৯-এর তাফসীরে তিনি বলেন, তাদের যেমন চিহ্ন দেখে চেনা যাবে, তেমনি মুমিনদের চেনা যাবে ওজুর চিহ্ন থেকে, কপাল আর হাত-পায়ের ঔজ্জ্বল্য দেখে। আরবিতে একে বলে গুররা ও তাহজীল। সংক্ষিপ্ত ইংরেজি সংস্করণে কথাটা এসেছে এভাবে: ওজুতে তারা শরীরের যে অংশ ধুত, সেখানে আলো ফুটে উঠবে। সেখানে তিনি কোনো সনদ দেননি। বুখারীর সহীহ গ্রন্থে একটি হাদিসে হুবহু এই শব্দগুলো আছে। তবে হাদিসটি এ আয়াতের সঙ্গে যুক্ত নয়।"
          },
          {
            "en": "Abu Hurayrah performed ablution on the roof of the mosque and said he had heard the Prophet ﷺ say: My community will be called on the Day of Resurrection ghurran muhajjalin, from the traces of ablution; so whoever of you is able to lengthen his radiance, let him do so (al-Bukhari 136). Set beside 55:41, as Ibn Kathir's remark invites, it shows the Day carrying two kinds of mark: a mark by which a person is called forward, and a mark by which he is seized.",
            "bn": "আবু হুরায়রা (রাঃ) মসজিদের ছাদে উঠে ওজু করলেন এবং বললেন, তিনি নবী ﷺ-কে বলতে শুনেছেন: কিয়ামতের দিন আমার উম্মতকে ডাকা হবে গুররান মুহাজ্জালীন নামে, ওজুর চিহ্নের কারণে। তাই তোমাদের মধ্যে যে নিজের ঔজ্জ্বল্য বাড়াতে পারে, সে যেন তা করে (বুখারী ১৩৬)। ইবন কাসীরের মন্তব্যের ইঙ্গিত মেনে এটিকে ৫৫:৪১-এর পাশে রাখলে দেখা যায়, সেদিন চিহ্নও দুই রকম। এক চিহ্ন দেখে মানুষকে সামনে ডেকে নেওয়া হবে, আরেক চিহ্ন দেখে পাকড়াও করা হবে।"
          },
          {
            "en": "As for narrations attached to this verse itself, Ibn Kathir brings one long report through Ibn Abi Hatim, from a man of Kindah who questioned A'ishah, and it ends with these very words. He judges it himself: very strange, with wordings whose attribution to the Prophet is objectionable, and a man in its chain who is not named; such a report, he says, is not used as proof. No sound hadith is attached to 55:41 in the commentaries consulted for it.",
            "bn": "আর এ আয়াতের সঙ্গেই যুক্ত বর্ণনার কথা যদি বলি, ইবন কাসীর ইবন আবী হাতিমের সূত্রে একটি দীর্ঘ বর্ণনা আনেন। কিনদা গোত্রের এক ব্যক্তি আয়েশা (রাঃ)-কে প্রশ্ন করেছিলেন, আর বর্ণনাটি শেষ হয় এ আয়াতের শব্দ দিয়েই। ইবন কাসীর নিজেই রায় দেন: এটি অত্যন্ত গরীব, এর কিছু শব্দকে নবী ﷺ-এর কথা বলে চালানো আপত্তিকর, আর সনদে এমন একজন আছেন যাঁর নাম বলা হয়নি। এমন বর্ণনা দলিল হিসেবে চলে না, বলেন তিনি। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তাতে ৫৫:৪১-এর সঙ্গে যুক্ত কোনো সহীহ হাদিস নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning Sent Ahead",
          "bn": "আগেভাগে পাঠানো সতর্কবাণী"
        },
        "p": [
          {
            "en": "This needs saying plainly. The criminals of 55:41 are a description of the Day, given by the text itself; the verse describes what it describes and licenses nothing against any living person or community. The dark faces and blue eyes the commentators report are marks Allah sets on that Day. They say nothing about anyone's complexion or eye colour in this world, and no reader may read them into a face in front of him. The refrain addresses the two who hear it, and the reader is one of them.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। ৫৫:৪১-এর অপরাধীরা কিয়ামতের দিনের এক বর্ণনা, যা আয়াত নিজেই দিয়েছে। আয়াতটি যা বর্ণনা করে শুধু তা-ই বর্ণনা করে, কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছুরই অনুমতি দেয় না। তাফসীরকারদের বর্ণিত কালো মুখ আর নীল চোখ সেদিন আল্লাহর বসানো চিহ্ন। দুনিয়ায় কারও গায়ের রং বা চোখের রং নিয়ে এগুলো কিছুই বলে না। সামনের কোনো মানুষের চেহারায় এসব চিহ্ন খুঁজে বসানোর অধিকার কোনো পাঠকের নেই। পুনরাবৃত্ত প্রশ্নটি যে দুই শ্রোতাকে ডাকে, পাঠক নিজেও তাদের একজন।"
          },
          {
            "en": "Closing his comment on this passage, Ibn Kathir says that punishing the criminals, like favouring the God-fearing, comes from Allah's grace, mercy and justice, and that warnings such as these should move every creature to abandon shirk and disobedience. That is why the refrain follows: which of the favours of your Lord would you deny? Read that way, 55:41 is a favour told in advance. The marks are not yet set. Between now and that Day, what a person will be known by is still being decided.",
            "bn": "এ অংশের আলোচনা শেষ করতে গিয়ে ইবন কাসীর বলেন, অপরাধীদের শাস্তি দেওয়া আর মুত্তাকীদের সম্মান দেওয়া, দুটোই আল্লাহর অনুগ্রহ, রহমত আর ইনসাফ থেকে আসে। এমন সতর্কবাণী শুনে প্রতিটি সৃষ্টির উচিত শিরক আর নাফরমানি ছেড়ে দেওয়া। সেজন্যই এরপর আসে সেই প্রশ্ন: তোমাদের রবের কোন কোন নিয়ামত তোমরা অস্বীকার করবে? এভাবে পড়লে ৫৫:৪১ আগেভাগে জানিয়ে দেওয়া এক নিয়ামত। চিহ্নগুলো এখনো বসানো হয়নি। আজ থেকে সেদিন পর্যন্ত, কী দেখে একজন মানুষকে চেনা হবে, তা এখনো ঠিক হচ্ছে।"
          }
        ]
      }
    ]
  },
  "55:43": {
    "sections": [
      {
        "h": {
          "en": "This, Said at the Edge",
          "bn": "কিনারায় উচ্চারিত 'এই'"
        },
        "p": [
          {
            "en": "Ar-Rahman has brought the criminals to the edge. In 55:41, already covered, they are known by their marks and seized by the forelocks and the feet; the refrain follows in 55:42. Then 55:43 speaks six Arabic words: hadhihi jahannamu allati yukadhdhibu biha al-mujrimun, this is Hell, which the criminals deny. The next verse, 55:44, has them going round between it and scalding water, and the refrain returns in 55:45. After that, from 55:46, the surah turns to the two gardens promised to whoever fears standing before his Lord.",
            "bn": "আর-রহমান অপরাধীদের এনে দাঁড় করিয়েছে একেবারে কিনারায়। ৫৫:৪১ আয়াতে, যার আলোচনা আগেই হয়েছে, তাদের চেনা যায় চিহ্ন দেখে, আর পাকড়াও করা হয় কপালের চুল ও পা ধরে। ৫৫:৪২ আয়াতে ফিরে আসে সেই পুনরাবৃত্ত প্রশ্ন। তারপর ৫৫:৪৩ আয়াতে আরবিতে ছয়টি শব্দ: হাযিহী জাহান্নামুল্লাতী ইউকাযযিবু বিহাল মুজরিমূন। এই সেই জাহান্নাম, অপরাধীরা যাকে মিথ্যা বলে। পরের আয়াত ৫৫:৪৪-এ তারা জাহান্নাম আর ফুটন্ত পানির মাঝে ঘুরপাক খায়, আর ৫৫:৪৫-এ প্রশ্নটি আবার আসে। এরপর ৫৫:৪৬ থেকে সূরা চলে যায় দুই বাগানের কথায়, যা রবের সামনে দাঁড়ানোর ভয় রাখে এমন মানুষের জন্য।"
          },
          {
            "en": "The verse opens with hadhihi, this, a word that points at something near and in view. It does not describe Hell, give its depth, or name its keepers. It points. Everything the surah has said about the Day so far has been heard; here something is presented as seen. Then a relative clause does the real work: the Hell which the criminals deny. What is being identified is not only a place but a place that had been spoken of before, and that some had refused to believe in.",
            "bn": "আয়াত শুরু হয় হাযিহী দিয়ে, মানে 'এই'। শব্দটি কাছের, চোখের সামনে থাকা কিছুর দিকে ইশারা করে। জাহান্নামের বর্ণনা এখানে নেই। কত গভীর, কারা পাহারায়, কিছুই বলা নেই। আছে শুধু আঙুল তুলে দেখিয়ে দেওয়া। দিনটি নিয়ে সূরা এ পর্যন্ত যা বলেছে, সবই ছিল শোনার জিনিস। এখানে কিছু একটা হাজির করা হচ্ছে দেখার জিনিস হিসেবে। এরপর একটি বাক্যাংশ আসল কাজটা করে: যে জাহান্নামকে অপরাধীরা মিথ্যা বলে। চিনিয়ে দেওয়া হচ্ছে শুধু একটি জায়গা নয়। এ এমন জায়গা, যার কথা আগেই বলা হয়েছিল, আর কিছু মানুষ তা বিশ্বাস করতে রাজি হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Words the Verse Leaves Out",
          "bn": "আয়াতে না-লেখা কথা"
        },
        "p": [
          {
            "en": "Who says this, and to whom? At-Tabari answers first with grammar. The verse means: it will be said to these criminals, the ones Allah has told us will be known on the Day of Resurrection by their marks when they are seized by forelocks and feet, this is Hell which the criminals deny. The word yuqal, it will be said, is left out, he explains, because the speech itself shows that it is meant. The verse does not say who speaks, and at-Tabari adds no name.",
            "bn": "কে বলছে, কাকে বলছে? তাবারী প্রথমে জবাব দেন ব্যাকরণ দিয়ে। আয়াতের অর্থ এই: অপরাধীদের বলা হবে, 'এই সেই জাহান্নাম, অপরাধীরা যাকে মিথ্যা বলে।' এরা সেই অপরাধী, যাদের সম্পর্কে আল্লাহ জানিয়েছেন, কিয়ামতের দিন কপালের চুল ও পা ধরে পাকড়াও করার সময় চিহ্ন দেখে তাদের চেনা যাবে। তাবারীর ব্যাখ্যায় 'ইউকাল', অর্থাৎ 'বলা হবে' শব্দটি বাদ দেওয়া হয়েছে, কারণ কথার ধরনই বুঝিয়ে দেয় যে সেটাই উদ্দেশ্য। কে বলবে, আয়াত তা জানায় না। তাবারীও কোনো নাম যোগ করেন না।"
          },
          {
            "en": "The other commentators supply the same word without stopping to argue for it. The Muyassar opens its gloss with it is said to these criminals; al-Qurtubi with it is said to them; as-Sa'di with it is said to those who deny the promise and the threat. Al-Baghawi writes thumma yuqalu lahum, then it is said to them, so that the words follow on from the seizing of 55:41. The Qur'an uses the full form elsewhere: in 83:17, thumma yuqalu hadha alladhi kuntum bihi tukadhdhibun, then it will be said, this is what you used to deny.",
            "bn": "অন্য তাফসীরকারেরা যুক্তি না দেখিয়েই একই শব্দ জুড়ে দেন। মুয়াসসার ব্যাখ্যা শুরু করে এভাবে: এই অপরাধীদের বলা হবে। কুরতুবী লেখেন: তাদের বলা হবে। সা'দী লেখেন: যারা প্রতিশ্রুতি আর হুঁশিয়ারিকে মিথ্যা বলেছে, তাদের বলা হবে। বাগাভী লেখেন সুম্মা ইউকালু লাহুম, তারপর তাদের বলা হবে। 'তারপর' শব্দটি কথাটিকে ৫৫:৪১-এর পাকড়াওয়ের পরে এনে বসায়। কুরআন অন্য জায়গায় পুরো রূপটাই ব্যবহার করেছে। ৮৩:১৭ আয়াতে আছে: সুম্মা ইউকালু হাযাল্লাযী কুনতুম বিহী তুকাযযিবূন। তারপর বলা হবে, এটাই সেই জিনিস, যাকে তোমরা মিথ্যা বলতে।"
          }
        ]
      },
      {
        "h": {
          "en": "From Report to Sight",
          "bn": "খবর থেকে চোখের দেখা"
        },
        "p": [
          {
            "en": "What exactly had been denied? Al-Qurtubi's one-line gloss frames it as news: this is the Fire you were told of, and you denied it. The denial he describes is a response to a report. Someone brought word of this Fire, and the word was rejected. Ibn Kathir names the object more sharply: this is the Fire whose very existence you used to deny. On his reading the criminals did not merely doubt how hot it would be or how long it would last; they refused to grant that it was there at all.",
            "bn": "ঠিক কী অস্বীকার করা হয়েছিল? কুরতুবীর এক লাইনের ব্যাখ্যা বিষয়টিকে খবরের ভাষায় বলে: এ সেই আগুন, যার খবর তোমাদের দেওয়া হয়েছিল, আর তোমরা তা মিথ্যা বলেছিলে। তাঁর বর্ণনায় অস্বীকার ছিল একটি সংবাদের জবাব। কেউ এই আগুনের খবর এনেছিল, আর সে খবর ফিরিয়ে দেওয়া হয়েছিল। ইবন কাসীর বিষয়টিকে আরও ধারালো করে বলেন: এ সেই আগুন, যার অস্তিত্বই তোমরা অস্বীকার করতে। তাঁর ব্যাখ্যায় অপরাধীরা শুধু এর তাপ কত বা এটা কত দিন থাকবে, তা নিয়ে সন্দেহ করেনি। এটা যে আদৌ আছে, সেটাই তারা মানতে রাজি ছিল না।"
          },
          {
            "en": "Ibn Kathir then completes the sentence: here it is, present, and you are watching it with your own eyes, 'iyanan. The abridged English gives it as: now you see it before your eyes. The weight of the verse sits in that change of state. What was once a report, open to being accepted or refused, is now a sight that allows neither. Belief was asked of them while it still meant trusting whoever told them; on that Day nothing is left to trust, only something to see.",
            "bn": "এরপর ইবন কাসীর বাক্যটি শেষ করেন: এই তো সেটা, হাজির, তোমরা নিজের চোখে তা দেখছ, 'ইয়ানান। সংক্ষিপ্ত ইংরেজি সংস্করণে কথাটি এভাবে আছে: এখন তোমরা তা চোখের সামনে দেখছ। আয়াতের পুরো ভার এই অবস্থা-বদলের ওপর। যা একদিন ছিল খবর, মানা বা না-মানা দুটোরই সুযোগ ছিল, তা এখন চোখের দেখা। সেখানে মানা বা না-মানার কোনো প্রশ্নই আর ওঠে না। তাদের কাছে ঈমান চাওয়া হয়েছিল তখন, যখন তার মানে ছিল খবরদাতার ওপর আস্থা রাখা। সেদিন আস্থা রাখার কিছু থাকবে না, থাকবে শুধু দেখা।"
          }
        ]
      },
      {
        "h": {
          "en": "Rebuke in Four Words",
          "bn": "চার শব্দে ভর্ৎসনা"
        },
        "p": [
          {
            "en": "Why say it at all, when they can see it? Ibn Kathir answers that the words are spoken to them as taqri' and tawbikh, reproach and rebuke, and as tasghir and tahqir, belittling and humiliation. The abridged English renders the four as chastised, criticised, disgraced and belittled. The Muyassar names two of them: it is said to the criminals in rebuke and humiliation. On this reading the sentence is not information. Nobody standing at the edge of Hell needs to be told where he is. It is a verdict on the denial itself.",
            "bn": "চোখের সামনেই যখন দেখছে, তখন কথাটা বলার দরকার কী? ইবন কাসীর জবাব দেন, কথাটি তাদের বলা হবে তাকরী' আর তাওবীখ হিসেবে, মানে ধমক আর তিরস্কার। সেই সঙ্গে তাসগীর আর তাহকীর হিসেবে, মানে ছোট করা আর লাঞ্ছিত করা। সংক্ষিপ্ত ইংরেজি সংস্করণ এই চারটিকে প্রকাশ করেছে শাসানো, নিন্দা, অপমান আর হেয় করা বলে। মুয়াসসার এর দুটির নাম নেয়: অপরাধীদের এ কথা বলা হবে তিরস্কার আর লাঞ্ছনার জন্য। এ ব্যাখ্যায় বাক্যটি কোনো তথ্য নয়। জাহান্নামের কিনারায় দাঁড়ানো কাউকে বলে দিতে হয় না সে কোথায়। কথাটি আসলে তাদের অস্বীকারের ওপর রায়।"
          },
          {
            "en": "As-Sa'di says when the words come: they are said to those who denied the promise and the threat at the moment Hell is set ablaze. Then he turns their own stance back on them, in a line of bitter irony: fa-l-yahna'hum takdhibuhum biha, so let their denial of it be a pleasure to them now. Let them taste, he continues, of its punishment, its exemplary torment, its blaze and its shackles, what is the recompense of their denial. The sentence they hear is the account of what they chose.",
            "bn": "কথাটি কখন বলা হবে, সা'দী তা জানান: যখন জাহান্নামকে দাউদাউ করে জ্বালানো হবে, তখন বলা হবে তাদের, যারা প্রতিশ্রুতি আর হুঁশিয়ারিকে মিথ্যা বলেছিল। তারপর তিনি তাদের নিজেদের অবস্থানই তাদের দিকে ফিরিয়ে দেন, তীব্র বিদ্রূপভরা এক লাইনে: ফালইয়াহনা'হুম তাকযীবুহুম বিহা। এখন তাদের সেই অস্বীকার তাদের জন্য সুখের হোক! তিনি আরও বলেন, এর শাস্তি, এর দৃষ্টান্তমূলক আজাব, এর লেলিহান আগুন আর এর শিকল থেকে তারা স্বাদ নিক, যা তাদের অস্বীকারের প্রতিদান। যে কথা তারা শোনে, তা আসলে তাদের নিজেদের বেছে নেওয়া পথের হিসাব।"
          },
          {
            "en": "Read together, the commentators see one sentence doing three things. It identifies the place, it recalls the old denial, and it lays the shame of that denial on those who made it. None of them treats this as a point of dispute; they differ only in what they bring forward. Al-Qurtubi foregrounds the report that was rejected, Ibn Kathir the existence that was denied and is now seen, as-Sa'di the recompense the denial has earned.",
            "bn": "সব মিলিয়ে পড়লে দেখা যায়, তাফসীরকারদের চোখে একটি বাক্য তিনটি কাজ করে। জায়গাটিকে চিনিয়ে দেয়, পুরোনো অস্বীকারের কথা মনে করিয়ে দেয়, আর সেই অস্বীকারের লজ্জা চাপিয়ে দেয় অস্বীকারকারীদের ঘাড়ে। কেউই এটাকে মতভেদের বিষয় বানাননি। পার্থক্য শুধু এটুকু, কে কোন দিকটা সামনে আনেন। কুরতুবী সামনে আনেন ফিরিয়ে দেওয়া খবরকে। ইবন কাসীর আনেন সেই অস্তিত্বকে, যা অস্বীকার করা হয়েছিল আর এখন চোখে দেখা যাচ্ছে। সা'দী আনেন সেই প্রতিদান, যা অস্বীকারের বিনিময়ে তাদের প্রাপ্য হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Naming the Mujrimun",
          "bn": "মুজরিমূন বলতে কারা"
        },
        "p": [
          {
            "en": "Al-mujrimun, the criminals, is the same word that opens the scene in 55:41, and the commentators fill it in from different sides. At-Tabari ties it straight back to that verse: these are the criminals whom Allah has said will be known by their marks and seized by forelock and foot. The article on 55:41 sets out what the marks are and how the seizing is pictured, and none of that is repeated here. For at-Tabari, the criminals of this verse are simply the criminals of that one.",
            "bn": "আল-মুজরিমূন, অপরাধীরা। ৫৫:৪১ আয়াতে দৃশ্যটি শুরু হয়েছিল এই শব্দ দিয়েই। তাফসীরকারেরা শব্দটির অর্থ খোলেন ভিন্ন ভিন্ন দিক থেকে। তাবারী একে সরাসরি ওই আয়াতের সঙ্গে জুড়ে দেন: এরা সেই অপরাধী, যাদের সম্পর্কে আল্লাহ বলেছেন, চিহ্ন দেখে তাদের চেনা যাবে আর কপালের চুল ও পা ধরে পাকড়াও করা হবে। চিহ্নগুলো কী, পাকড়াওয়ের ছবি কেমন, তা ৫৫:৪১-এর আলোচনায় আছে, এখানে আর বলা হচ্ছে না। তাবারীর কাছে এ আয়াতের অপরাধী আর ওই আয়াতের অপরাধী একই মানুষ।"
          },
          {
            "en": "Al-Baghawi gives the word a single gloss: al-mushrikun, those who associate partners with Allah. As-Sa'di describes them by what they did: those who denied al-wa'd wal-wa'id, the promise and the threat. The abridged English Ibn Kathir says these words will be said to the disbelievers. None of them argues against the others. Al-Baghawi names their belief, as-Sa'di their answer to the promise and the threat, at-Tabari their place in the scene. Ma'arif al-Qur'an's note on this passage discusses the marks and the seizing of 55:41, and adds nothing on 55:43.",
            "bn": "বাগাভী শব্দটির একটিমাত্র ব্যাখ্যা দেন: আল-মুশরিকূন, যারা আল্লাহর সঙ্গে শরিক করে। সা'দী তাদের চেনান কাজ দিয়ে: যারা আল-ওয়া'দ ওয়াল-ওয়াঈদ, অর্থাৎ প্রতিশ্রুতি আর হুঁশিয়ারিকে মিথ্যা বলেছে। সংক্ষিপ্ত ইংরেজি ইবন কাসীর বলে, কথাগুলো বলা হবে কাফিরদের। কেউ কারও বিরুদ্ধে যুক্তি দেননি। বাগাভী বলেন তাদের বিশ্বাসের কথা, সা'দী বলেন প্রতিশ্রুতি আর হুঁশিয়ারির প্রতি তাদের জবাবের কথা, তাবারী বলেন দৃশ্যে তাদের জায়গার কথা। মাআরিফুল কুরআনের এ অংশের টীকা ৫৫:৪১-এর চিহ্ন আর পাকড়াও নিয়ে কথা বলে, ৫৫:৪৩ নিয়ে নতুন কিছু যোগ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Present-Tense Denial",
          "bn": "চলমান কালের অস্বীকার"
        },
        "p": [
          {
            "en": "The verb is yukadhdhibu, an imperfect, the form Arabic uses for what is ongoing or habitual: the Hell which the criminals deny, not which they denied. The commentators place that denial in the life before. The Muyassar adds a phrase to the verse: which the criminals deny fid-dunya, in the world. Al-Qurtubi turns it into a simple past, fa-kadhdhabtum, and you denied it; Ibn Kathir into a past habit, kuntum tukadhdhibuna, you used to deny. All three read the denial as something done before this moment and now being named.",
            "bn": "ক্রিয়াটি ইউকাযযিবু। আরবিতে এই রূপ দিয়ে চলমান বা অভ্যাসগত কাজ বোঝানো হয়: যে জাহান্নামকে অপরাধীরা মিথ্যা বলে, 'বলেছিল' নয়। তাফসীরকারেরা এই অস্বীকারকে রাখেন আগের জীবনে। মুয়াসসার আয়াতের সঙ্গে একটি কথা যোগ করে: অপরাধীরা দুনিয়ায় যাকে মিথ্যা বলে, ফিদ-দুনইয়া। কুরতুবী একে করেন সাধারণ অতীত, ফাকাযযাবতুম, আর তোমরা তা মিথ্যা বলেছিলে। ইবন কাসীর করেন অতীতের অভ্যাস, কুনতুম তুকাযযিবূনা, তোমরা মিথ্যা বলতে। তিনজনই অস্বীকারকে দেখেন এ মুহূর্তের আগে করা কাজ হিসেবে, যার কথা এখন তুলে ধরা হচ্ছে।"
          },
          {
            "en": "Notice the person, too. The commentators speak to the criminals as you, and where the Qur'an addresses the deniers directly it does the same: in 52:14, hadhihi an-naru allati kuntum biha tukadhdhibun, this is the Fire which you used to deny, and in 34:42, already covered, taste the punishment of the Fire which you used to deny. This verse says neither you nor used to. It names them from outside, with a present-tense verb. Recited today, it describes a denial without saying when it ends, and the listener may ask whether it describes him.",
            "bn": "সম্বোধনের দিকেও খেয়াল করুন। তাফসীরকারেরা অপরাধীদের সঙ্গে কথা বলেন 'তোমরা' বলে। কুরআন যেখানে অস্বীকারকারীদের সরাসরি ডাকে, সেখানেও তাই। ৫২:১৪ আয়াতে আছে: হাযিহিন নারুল্লাতী কুনতুম বিহা তুকাযযিবূন, এ সেই আগুন, যাকে তোমরা মিথ্যা বলতে। ৩৪:৪২ আয়াতে, যার আলোচনা আগেই হয়েছে: আগুনের সেই শাস্তি আস্বাদন করো, যাকে তোমরা মিথ্যা বলতে। এ আয়াতে 'তোমরা'ও নেই, 'বলতে'ও নেই। তাদের কথা বলা হয় বাইরে থেকে, 'অপরাধীরা' বলে, আর ক্রিয়াটি চলমান কালের। আজ তিলাওয়াত করলে আয়াতটি এমন এক অস্বীকারের কথা বলে, যার শেষ কবে, তা বলা নেই। শ্রোতা নিজেকে জিজ্ঞেস করতে পারেন, কথাটা তাঁর বেলায়ও খাটে কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reading in the Dual",
          "bn": "দ্বিবচনে এক কিরাআত"
        },
        "p": [
          {
            "en": "At-Tabari adds a report introduced with dhukira, it has been mentioned: that in the reading of 'Abdullah, that is Ibn Mas'ud, the words run wa hadhihi jahannamu allati kuntuma biha tukadhdhibani, tasliyaniha, la tamutani fiha wa la tahyayan. This is Hell which you two used to deny; you two will burn in it, neither dying in it nor living. He gives no chain for it. The wording sits outside the canonical text and is not recited as Qur'an; the verse recited is the six words above. Here it serves only to explain the sense.",
            "bn": "তাবারী এরপর একটি বর্ণনা যোগ করেন 'যুকিরা' শব্দ দিয়ে, মানে 'উল্লেখ করা হয়েছে'। তা হলো, আবদুল্লাহ ইবন মাসঊদ (রাঃ)-এর কিরাআতে শব্দগুলো এরকম: ওয়া হাযিহী জাহান্নামুল্লাতী কুনতুমা বিহা তুকাযযিবান, তাসলাইয়ানিহা, লা তামূতানি ফীহা ওয়া লা তাহইয়ায়ান। এই সেই জাহান্নাম, যাকে তোমরা দুজন মিথ্যা বলতে। তোমরা দুজন এতে দগ্ধ হবে, এতে মরবেও না, বাঁচবেও না। তাবারী এর কোনো সনদ দেন না। এ শব্দরূপ কুরআনের স্বীকৃত পাঠের বাইরে, কুরআন হিসেবে তিলাওয়াত করা হয় না। তিলাওয়াতের আয়াত ওপরের ছয়টি শব্দই। এখানে এর কাজ শুধু অর্থ বুঝিয়ে দেওয়া।"
          },
          {
            "en": "Two things in this wording stand out. It speaks in the second person, the you the commentators supply. And it uses the dual, kuntuma and tukadhdhibani, the form of the refrain that surrounds the verse, fa-bi-ayyi ala'i rabbikuma tukadhdhiban, which of your Lord's favours will you two deny. An editor's note in the printed at-Tabari adds that al-Farra' records this reading with one more word after tahyayan: tatufan, you two will go round, the dual of the verb that opens the next verse. What 55:44 describes is left to that verse.",
            "bn": "এ শব্দরূপে দুটি জিনিস চোখে পড়ে। এটি সরাসরি সম্বোধন করে। তাফসীরকারেরা যে 'তোমরা' জুড়ে দেন, তা এখানে শব্দেই আছে। আর এতে আছে দ্বিবচন, কুনতুমা আর তুকাযযিবান। আয়াতের চারপাশে ফিরে ফিরে আসা প্রশ্নেও ঠিক এই রূপ: ফাবিআইয়ি আলা-ই রাব্বিকুমা তুকাযযিবান, তোমরা দুজন তোমাদের রবের কোন কোন অনুগ্রহ অস্বীকার করবে? তাবারীর মুদ্রিত সংস্করণে সম্পাদকের একটি টীকা জানায়, ফাররা এই কিরাআত উল্লেখ করেছেন তাহইয়ায়ান-এর পরে আরও একটি শব্দসহ: তাতূফান, তোমরা দুজন ঘুরপাক খাবে। পরের আয়াত যে ক্রিয়া দিয়ে শুরু, এটি তারই দ্বিবচন। ৫৫:৪৪ যা বর্ণনা করে, তা সেই আয়াতের আলোচনার জন্যই রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard Elsewhere in the Qur'an",
          "bn": "অন্য সূরায় একই বাক্য"
        },
        "p": [
          {
            "en": "The Qur'an speaks this sentence in other places too, almost word for word. 52:14 has been quoted above. In 36:63: hadhihi jahannamu allati kuntum tu'adun, this is Hell which you were promised, followed in 36:64 by the command to burn in it today for what you used to disbelieve. In 32:20 those who defiantly disobeyed are returned to the Fire each time they try to leave it, and told to taste the punishment of the Fire which they used to deny. In 77:29 the deniers are told to go on to what they used to deny.",
            "bn": "এই বাক্য কুরআনে অন্য জায়গায়ও এসেছে, প্রায় হুবহু। ৫২:১৪ আয়াত ওপরে উদ্ধৃত হয়েছে। ৩৬:৬৩ আয়াতে আছে: হাযিহী জাহান্নামুল্লাতী কুনতুম তূ'আদূন, এই সেই জাহান্নাম, যার ওয়াদা তোমাদের দেওয়া হয়েছিল। এর পরেই ৩৬:৬৪ আয়াতে হুকুম আসে: তোমরা যে কুফরি করতে, তার কারণে আজ এতে প্রবেশ করে দগ্ধ হও। ৩২:২০ আয়াতে নাফরমানেরা যতবার আগুন থেকে বের হতে চায়, ততবার তাদের সেখানেই ফিরিয়ে দেওয়া হয়। তাদের বলা হয়: সেই আগুনের শাস্তি আস্বাদন করো, যাকে তোমরা মিথ্যা বলতে। ৭৭:২৯ আয়াতে অস্বীকারকারীদের বলা হয়: চলো সেই জিনিসের দিকে, যাকে তোমরা মিথ্যা বলতে।"
          },
          {
            "en": "Set beside these, 55:43 is the plainest of them: no you, no used to, no command, only the pointing and the naming. Ibn Kathir, explaining 55:44 in the abridged English, cites 40:71 and 40:72, the collars and chains, then the boiling water and the Fire; that belongs to the next verse. No commentary consulted for this verse attaches a hadith to 55:43, and none gives an occasion of revelation for it. What the verse has to say, it says on its own.",
            "bn": "এগুলোর পাশে রাখলে ৫৫:৪৩ সবচেয়ে সাদামাটা। 'তোমরা' নেই, 'বলতে' নেই, কোনো হুকুমও নেই। আছে শুধু আঙুল তুলে দেখানো আর নাম বলা। সংক্ষিপ্ত ইংরেজি ইবন কাসীর ৫৫:৪৪-এর ব্যাখ্যায় ৪০:৭১ ও ৪০:৭২ উদ্ধৃত করেন: গলায় বেড়ি আর শিকল, তারপর ফুটন্ত পানি আর আগুন। সেটা পরের আয়াতের প্রসঙ্গ। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই ৫৫:৪৩-এর সঙ্গে কোনো হাদীস যুক্ত করেনি, নাজিলের কোনো প্রেক্ষাপটও উল্লেখ করেনি। আয়াতটির যা বলার, তা সে নিজেই বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "While It Is Still News",
          "bn": "যতক্ষণ তা শুধু খবর"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes a scene of the Day, and the criminals in it are the ones the text describes. It licenses nothing against any living person or community, and gives no reader a label to fix on a neighbour, a rival or a people today. The commentators gloss the word as those who associate partners with Allah, or those who denied the promise and the threat; who is finally found among them on that Day is known to Allah alone, and the verse hands that knowledge to no one else.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কিয়ামতের দিনের একটি দৃশ্য বর্ণনা করে, আর এর অপরাধীরা তারাই, যাদের কথা আয়াত নিজে বলেছে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে আয়াতটি কিছুরই অনুমতি দেয় না। আজ কোনো প্রতিবেশী, প্রতিপক্ষ বা কোনো জাতির গায়ে এই নাম সেঁটে দেওয়ার অধিকারও কোনো পাঠককে দেয় না। তাফসীরকারেরা শব্দটির ব্যাখ্যা দেন মুশরিক বলে, কিংবা যারা প্রতিশ্রুতি আর হুঁশিয়ারিকে মিথ্যা বলেছে, তারা বলে। সেদিন শেষ পর্যন্ত কারা তাদের মধ্যে থাকবে, তা কেবল আল্লাহ জানেন। আয়াতটি সে জ্ঞান আর কারও হাতে তুলে দেয় না।"
          },
          {
            "en": "For the reader, the lesson sits in the gap between hearing and seeing. On that Day the Fire is pointed at, and pointing ends the argument. Here it is only told, and telling still leaves room to choose. The article on 55:41 closes on Ibn Kathir's remark about warnings such as these and why the refrain follows them; it is enough to point back to it. The refrain of 55:45 will ask its question again. Until then the Fire is still news, and news asks to be believed before it has to be seen.",
            "bn": "পাঠকের শিক্ষা লুকিয়ে আছে শোনা আর দেখার মাঝখানের ফাঁকটুকুতে। সেদিন আগুনের দিকে আঙুল তোলা হবে, আর তাতেই সব তর্ক শেষ। এখানে তা শুধু বলা হচ্ছে, আর বলার মধ্যে এখনো বেছে নেওয়ার সুযোগ থাকে। ৫৫:৪১-এর আলোচনা শেষ হয়েছে এমন সতর্কবাণী নিয়ে ইবন কাসীরের মন্তব্যে, আর সেখানে আছে কেন এরপর প্রশ্নটি ফিরে আসে। সেদিকে ইশারা করাই এখানে যথেষ্ট। ৫৫:৪৫ আয়াতে প্রশ্নটি আবার আসবে। ততক্ষণ জাহান্নাম এখনো খবর। আর খবর চায়, চোখে দেখার আগেই তাকে বিশ্বাস করা হোক।"
          }
        ]
      }
    ]
  },
  "55:44": {
    "sections": [
      {
        "h": {
          "en": "Five Words, Nowhere to Stop",
          "bn": "পাঁচ শব্দ, থামার জায়গা নেই"
        },
        "p": [
          {
            "en": "Yatufuna baynaha wa bayna hamimin an: they go round between it and scalding water, heated to its limit. The verse has five Arabic words. The word it points back to 55:43, where Hell was named and shown, and the reflection on that verse deals with the naming and with the old denial. This verse adds what happens next. It gives one verb, two places and one short adjective, and the commentators spend nearly all their effort on the verb and the adjective.",
            "bn": "ইয়াতূফূনা বাইনাহা ওয়া বাইনা হামীমিন আন: তারা ঘুরতে থাকবে এর আর চূড়ান্ত গরম ফুটন্ত পানির মাঝখানে। আয়াতে আরবি শব্দ পাঁচটি। 'এর' বলতে ৫৫:৪৩ আয়াতের জাহান্নাম, যাকে সেখানে নাম ধরে দেখানো হয়েছে। সেই নাম আর পুরোনো অস্বীকারের কথা আছে ওই আয়াতের আলোচনায়। এ আয়াত বলে তার পরের কথা। এখানে আছে একটি ক্রিয়া, দুটি জায়গা আর ছোট্ট একটি বিশেষণ। তাফসীরকারদের প্রায় সব কথা ওই ক্রিয়া আর বিশেষণ নিয়েই।"
          },
          {
            "en": "At-Tabari first says who they are: these criminals, whose description Allah has just given. Then he opens up the two places. They go round in Jahannam, between its layers, and between water that has been heated and boiled until its heat reached its end. As-Sa'di also reads baynaha as between the layers of the Hellfire and its flames. So for both of them the first half of the verse is already a movement inside the Fire, from level to level, before the water is mentioned at all.",
            "bn": "তাবারী প্রথমে বলেন তারা কারা: সেই অপরাধীরা, যাদের বিবরণ আল্লাহ এইমাত্র দিয়েছেন। তারপর তিনি জায়গা দুটি খুলে দেখান। তারা ঘুরবে জাহান্নামে, তার স্তরগুলোর মাঝখানে, আর এমন পানির মাঝখানে যা গরম করতে করতে, ফোটাতে ফোটাতে তাপের শেষ সীমায় পৌঁছেছে। সা'দীও বাইনাহা কথাটির অর্থ করেন জাহান্নামের স্তর আর তার শিখার মাঝখানে। তাই দুজনের ব্যাখ্যাতেই আয়াতের প্রথম অংশে আগুনের ভেতরেই এক স্তর থেকে আরেক স্তরে চলাচল আছে। পানির কথা আসে তার পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb of Coming Back",
          "bn": "যে ক্রিয়ায় বারবার ফেরা"
        },
        "p": [
          {
            "en": "What kind of going round is this? Tantawi defines it in al-Wasit: tawaf here means going back and forth often, and returning to it time after time. Al-Baghawi chooses a quicker verb, yas'awna, they hurry between the Hellfire and the scalding water. Al-Qurtubi gives Qatada's words: they go round, once between the water and once between the Jahim, and the Jahim is the fire, and the hamim is the drink. In all three the movement repeats, and none of them gives it an end.",
            "bn": "এ কেমন ঘোরা? তানতাবী আল-ওয়াসীতে সংজ্ঞা দেন: এখানে তাওয়াফ মানে বারবার যাওয়া-আসা করা, সময়ে সময়ে তার কাছে ফিরে আসা। বাগাভী আরও দ্রুত একটি ক্রিয়া বেছে নেন, ইয়াসআউনা: তারা জাহান্নাম আর ফুটন্ত পানির মাঝখানে ছোটাছুটি করবে। কুরতুবী আনেন কাতাদার কথা: তারা ঘুরবে, একবার হামীমের মাঝে, একবার জাহীমের মাঝে। জাহীম হলো আগুন, আর হামীম হলো পানীয়। তিনজনের কথাতেই চলাটা বারবার ঘটে, আর কেউই এর কোনো শেষ উল্লেখ করেন না।"
          },
          {
            "en": "Ibn Kathir explains the circuit by what is done to them at each end of it: at times they are punished in the Hellfire, and at times they are given the hamim to drink. The Muyassar says the same, almost in his words. Read this way, going round is less a walk than an alternation. Al-Baghawi has them hurry and Ibn Kathir has them punished and given drink. The verse's own verb leaves room for both, and neither commentator argues against the other.",
            "bn": "ইবন কাসীর ঘোরাটাকে বোঝান দুই প্রান্তে তাদের সঙ্গে যা করা হবে তা দিয়ে: কখনো তাদের আগুনে শাস্তি দেওয়া হবে, কখনো হামীম পান করানো হবে। মুয়াসসারের কথাও প্রায় হুবহু তা-ই। এভাবে পড়লে ঘোরা মানে হাঁটার চেয়ে বেশি পালাবদল। বাগাভীর বর্ণনায় তারা নিজেরা ছোটে, ইবন কাসীরের বর্ণনায় তাদের শাস্তি দেওয়া হয়, পান করানো হয়। আয়াতের ক্রিয়ায় দুটোরই জায়গা আছে, আর দুজনের কেউ অন্যজনের কথা খণ্ডন করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verses Set Beside It",
          "bn": "এর পাশে রাখা আয়াতগুলো"
        },
        "p": [
          {
            "en": "Ibn Kathir supports his reading with 40:71 and 40:72, where collars and chains are on their necks and they are dragged in the boiling water, then burned in the Fire. The same two places appear there, and the same passing from one to the other. Whether the water lies inside Hell or at some distance from it is a question the commentators take up under other verses. The reflections on 37:68 and 40:72 set out the answers, with this verse among the evidence, and they need not be repeated here.",
            "bn": "ইবন কাসীর তাঁর ব্যাখ্যার পক্ষে আনেন ৪০:৭১ ও ৪০:৭২। সেখানে গলায় বেড়ি আর শিকল নিয়ে তাদের টেনে নেওয়া হয় ফুটন্ত পানিতে, তারপর আগুনে পোড়ানো হয়। সেখানেও সেই দুই জায়গা, একটি থেকে অন্যটিতে সেই একই যাওয়া। পানিটা জাহান্নামের ভেতরে, নাকি তার থেকে কিছু দূরে, সে প্রশ্ন তাফসীরকারেরা তুলেছেন অন্য আয়াতের নিচে। ৩৭:৬৮ আর ৪০:৭২-এর আলোচনায় উত্তরগুলো আছে, আর এ আয়াত সেখানে প্রমাণ হিসেবে এসেছে। এখানে তা আবার বলার দরকার নেই।"
          },
          {
            "en": "As-Sa'di adds something that no other commentary read here has under this verse. After the very hot water whose heat has reached its end, he names a zamharir whose cold and chill have grown severe. The verse itself mentions only heat, and he does not say where he takes the cold from. His addition is best kept as his own explanation. It widens the circuit from two kinds of heat to heat and cold together, so that a turn toward coolness would not help either.",
            "bn": "সা'দী এখানে একটি কথা যোগ করেন, যা এ আয়াতের নিচে এখানে পড়া আর কোনো তাফসীরে নেই। চূড়ান্ত তাপে পৌঁছানো খুব গরম পানির পরে তিনি বলেন যামহারীরের কথা, যার ঠান্ডা আর কনকনে ভাব তীব্র হয়ে উঠেছে। আয়াতে নিজে কেবল তাপের কথা আছে। ঠান্ডার কথা তিনি কোথা থেকে নিলেন, তা বলেন না। তাই কথাটিকে তাঁর নিজের ব্যাখ্যা হিসেবে রাখাই ভালো। এতে ঘোরার পরিধি বাড়ে: শুধু দুই রকম তাপ নয়, তাপের সঙ্গে ঠান্ডাও। ফলে শীতলতার দিকে ফিরেও লাভ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "An: Arrived at Its Limit",
          "bn": "আন: শেষ সীমায় পৌঁছে যাওয়া"
        },
        "p": [
          {
            "en": "The last word, an, describes the water. At-Tabari explains it by a rule of the language: everything that has come to its point and reached it has ana. His proof from the Qur'an is 33:53, ghayra nazirina inahu, where guests are told not to wait about for a meal to be ready, and where inahu means its coming to its point. So a word used there for food that is done is used here for water whose heat has nowhere further to go.",
            "bn": "শেষ শব্দ আন পানির বিবরণ দেয়। তাবারী একে বোঝান ভাষার একটি নিয়ম দিয়ে: যা কিছু নিজের সময়ে পৌঁছেছে, পূর্ণতা পেয়েছে, তার বেলায় বলা হয় আনা। কুরআন থেকে তাঁর প্রমাণ ৩৩:৫৩, গাইরা নাযিরীনা ইনাহু। সেখানে মেহমানদের বলা হয়েছে খাবার তৈরি হওয়ার অপেক্ষায় বসে না থাকতে, আর ইনাহু মানে তার পূর্ণতায় পৌঁছানো। রান্না হয়ে যাওয়া খাবারের জন্য যে শব্দ, এখানে তা এসেছে এমন পানির জন্য, যার তাপ আর বাড়ার জায়গা নেই।"
          },
          {
            "en": "Other commentators come to the same root. Al-Baghawi quotes az-Zajjaj: ana, ya'ni, and the thing is an, when it has reached the end of its cooking. Tantawi says it of the water directly, that its heat has gone to its furthest extent, and he too cites 33:53. At-Tabari and al-Qurtubi also bring a line of an-Nabigha of Dhubyan, where the word describes deep red blood, and at-Tabari glosses it there as mudrik, having come to its full. In none of these uses is the thing still on its way.",
            "bn": "অন্য তাফসীরকারেরাও একই মূলে পৌঁছান। বাগাভী যাজ্জাজের কথা আনেন: আনা, ইয়া'নী, আর জিনিসটি আন, যখন তার রান্না শেষ পর্যায়ে পৌঁছায়। তানতাবী কথাটা সরাসরি পানির বেলায় বলেন: তার তাপ শেষ সীমা পর্যন্ত গেছে। তিনিও ৩৩:৫৩ আনেন। তাবারী আর কুরতুবী যুবইয়ান গোত্রের কবি নাবিগার একটি পঙক্তিও আনেন, যেখানে শব্দটি এসেছে গাঢ় লাল রক্তের বিবরণে। তাবারী সেখানে এর অর্থ করেন মুদরিক, পূর্ণতায় পৌঁছানো। এর কোনো ব্যবহারেই জিনিসটি এখনো পথে নেই, পৌঁছে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Boiling Since the First Day",
          "bn": "প্রথম দিন থেকেই ফুটছে"
        },
        "p": [
          {
            "en": "At-Tabari then lists those who read it so. From Ibn 'Abbas (RA) he has three wordings: its heat has reached its end; it boiled until its boiling reached its end; and, through 'Ikrima, that whose boiling and cooking are intense. Mujahid says it has reached its point. Sa'id and Sufyan speak of its heat, ad-Dahhak of its boiling, and al-Hasan of the furthest limit of its heat. Ibn Kathir names nearly the same people and adds as-Suddi. The words vary a little, and the meaning stays where it was.",
            "bn": "এরপর তাবারী তাঁদের কথা আনেন, যাঁরা এভাবেই বুঝেছেন। ইবন আব্বাস (রাঃ) থেকে তিনি আনেন তিনটি বাক্য: এর তাপ শেষ সীমায় পৌঁছেছে; এটি ফুটেছে, যতক্ষণ না ফোটা চূড়ান্তে পৌঁছেছে; আর ইকরিমার সূত্রে, যার ফোটা আর রান্না তীব্র হয়েছে। মুজাহিদ বলেন, তা নিজের পূর্ণতায় পৌঁছেছে। সাঈদ আর সুফিয়ান বলেন তাপের কথা, দাহহাক ফোটার কথা, হাসান তাপের শেষ সীমার কথা। ইবন কাসীর প্রায় একই নামগুলো আনেন, সঙ্গে যোগ করেন সুদ্দীকে। শব্দ একটু বদলায়, অর্থ একই থাকে।"
          },
          {
            "en": "Qatada puts a length of time on it. At-Tabari has it from him by two routes, and Ibn Kathir and al-Qurtubi repeat it: its cooking has been going on since Allah created the heavens and the earth. These are the words of a scholar among the Successors, and none of the three raises them to the Prophet ﷺ. Al-Qurtubi also gives Mujahid's view in a fuller form, that the time for drinking it has come and it has reached its utmost. The reflection on 88:4 meets similar sayings about the boiling spring of 88:5.",
            "bn": "কাতাদা এর সঙ্গে সময়ের হিসাব জুড়ে দেন। তাবারী দুটি সূত্রে তাঁর কথা আনেন, ইবন কাসীর আর কুরতুবীও তা বলেন: আল্লাহ আসমান ও জমিন সৃষ্টি করার সময় থেকেই এর রান্না চলছে। এ একজন তাবিঈ আলেমের কথা। তিনজনের কেউই একে নবী ﷺ পর্যন্ত পৌঁছান না। কুরতুবী মুজাহিদের মতটিও আরেকটু বিস্তারে আনেন: এটি পান করার সময় এসে গেছে, আর এটি চূড়ান্তে পৌঁছেছে। ৮৮:৫ আয়াতের ফুটন্ত ঝরনা নিয়ে এমন কথা আছে ৮৮:৪-এর আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Hot, or Already at Hand",
          "bn": "গরম, নাকি হাতের কাছেই হাজির"
        },
        "p": [
          {
            "en": "A second meaning stands beside the first. At-Tabari introduces it with some of them said, and gives one name: Ibn Zayd, for whom an means hadir, present. They go round between it and a scalding water that is there, ready. Ibn Kathir reports the same from Muhammad ibn Ka'b al-Qurazi, in one of two reports from him, and then from Ibn Zayd. Al-Qurtubi gives it to Ka'b, without saying more about who he is. At-Tabari has already given his own reading, heat at its end, and he leaves this one after it without a reply.",
            "bn": "প্রথম অর্থের পাশে আছে দ্বিতীয় একটি অর্থ। তাবারী একে আনেন 'তাঁদের কেউ কেউ বলেছেন' বলে, আর নাম দেন একজনের: ইবন যায়দ। তাঁর কাছে আন মানে হাদির, উপস্থিত। অর্থাৎ তারা ঘুরবে জাহান্নাম আর এমন ফুটন্ত পানির মাঝখানে, যা সেখানে হাজির, তৈরি। ইবন কাসীর একই কথা আনেন মুহাম্মাদ ইবন কা'ব আল-কুরাযী থেকে, তাঁর দুটি বর্ণনার একটিতে, তারপর ইবন যায়দ থেকে। কুরতুবী একে দেন কা'ব নামে একজনকে, তাঁর পরিচয় আর খুলে বলেন না। তাবারী নিজের মত, অর্থাৎ শেষ সীমার তাপ, আগেই বলে এসেছেন। এ মতটি তিনি তার পরে রেখে দেন, কোনো জবাব দেন না।"
          },
          {
            "en": "Ibn Kathir does answer, and his answer is that the two do not clash. That the water is present, he says, does not rule out what was first related from al-Qurazi, that it is hot. He sets two verses beside it: 88:5, a spring that is aniya, which he explains as hot with a heat no one can bear, and 33:53, where the word is about food being cooked through. His conclusion returns to heat: hamim an is hamim that is very hot. Water kept ready can be at its hottest as well.",
            "bn": "ইবন কাসীর জবাব দেন, আর তাঁর জবাব হলো দুটি অর্থে বিরোধ নেই। তিনি বলেন, পানি উপস্থিত হওয়া আল-কুরাযী থেকে প্রথমে বর্ণিত কথাটিকে, অর্থাৎ পানি গরম হওয়াকে, বাতিল করে না। পাশে তিনি দুটি আয়াত রাখেন। ৮৮:৫, আনিয়া এক ঝরনা, যার ব্যাখ্যা তিনি দেন এমন তীব্র গরম, যা সহ্য করা যায় না। আর ৩৩:৫৩, যেখানে শব্দটি খাবার ভালোভাবে রান্না হওয়া নিয়ে। শেষে তিনি তাপের কথাতেই ফেরেন: হামীমিন আন মানে খুব গরম হামীম। তৈরি রাখা পানি তো একই সঙ্গে সবচেয়ে গরমও হতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Valley Called An",
          "bn": "আন নামের এক উপত্যকা"
        },
        "p": [
          {
            "en": "A third explanation makes the word a name. Al-Baghawi reports from Ka'b al-Ahbar, and al-Qurtubi from Ka'b, that An is one of the valleys of Jahannam. The report goes on to tell what happens there, and ends by quoting this verse. Neither commentator gives a chain for it here, and neither raises it to the Prophet ﷺ. It is mentioned so that the reader knows it exists, and its details are left out. So are those of al-Qurazi's longer report in Ibn Kathir, about a servant seized by the forelock in that water.",
            "bn": "তৃতীয় একটি ব্যাখ্যায় শব্দটি একটি নাম। বাগাভী কা'ব আল-আহবার থেকে, আর কুরতুবী কা'ব থেকে আনেন, আন হলো জাহান্নামের উপত্যকাগুলোর একটি। সেখানে কী ঘটে, বর্ণনাটি তা-ও বলে, আর শেষ হয় এ আয়াত দিয়ে। দুজনের কেউ এখানে এর কোনো সনদ দেন না, নবী ﷺ পর্যন্তও পৌঁছান না। বর্ণনাটি যে আছে, পাঠক যেন তা জানেন, সে জন্যই এর উল্লেখ। বিস্তারিত বাদ রাখা হলো। ইবন কাসীরে আল-কুরাযীর লম্বা বর্ণনাটির বিস্তারিতও বাদ রইল, যেখানে এক বান্দাকে কপালের চুল ধরে ওই পানিতে রাখার কথা আছে।"
          },
          {
            "en": "Al-Qurtubi says that the word carries three senses, and he numbers only the first, the water whose heat has ended. The sayings that follow give the valley and the thing that is present. He does not choose among them. At-Tabari records no valley under this verse, and neither do Ibn Kathir, as-Sa'di or the Muyassar. So the reading most widely shared is the plain sense, water at the end of its heat, and the other two are kept with the names of those who held them.",
            "bn": "কুরতুবী বলেন, শব্দটির তিনটি অর্থ আছে। তবে নম্বর দেন কেবল প্রথম অর্থটির: যে পানির তাপ শেষ সীমায় পৌঁছেছে। এর পরের উক্তিগুলোতে আসে উপত্যকা আর উপস্থিত থাকার অর্থ। এর মধ্যে কোনোটি তিনি বেছে নেন না। এ আয়াতের নিচে তাবারী কোনো উপত্যকার কথা লেখেন না, ইবন কাসীর, সা'দী বা মুয়াসসারও না। তাই সবচেয়ে বেশি মুফাসসিরের কথায় যে অর্থ পাওয়া যায়, তা সোজা অর্থটাই: শেষ সীমার গরম পানি। অন্য দুটি মত রইল যাঁদের মত, তাঁদের নামেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Crying for Relief, Finding Heat",
          "bn": "স্বস্তি চেয়ে মেলে তাপ"
        },
        "p": [
          {
            "en": "Why would anyone go toward such water? Al-Baghawi answers: when they cry for relief from the heat of the Fire, their punishment is made the hamim that is an, which has become like al-muhl. He then quotes 18:29, where those who cry for relief are given water like al-muhl, a word whose meanings are set out in the reflection on that verse. Al-Qurtubi has the same thought after Qatada's saying: when they seek relief from the Fire, that is made their relief.",
            "bn": "এমন পানির দিকে কেউ যাবে কেন? বাগাভী জবাব দেন: আগুনের তাপ থেকে বাঁচতে তারা যখন ফরিয়াদ করবে, তখন তাদের শাস্তি করা হবে সেই হামীম, যা চূড়ান্ত গরম, যা আল-মুহলের মতো হয়ে গেছে। এরপর তিনি আনেন ১৮:২৯, যেখানে ফরিয়াদকারীদের দেওয়া হয় আল-মুহলের মতো পানি। শব্দটির অর্থগুলো আছে ওই আয়াতের আলোচনায়। কাতাদার উক্তির পরে কুরতুবীতেও একই কথা: আগুন থেকে বাঁচতে তারা যখন সাহায্য চাইবে, তখন সেটাকেই করা হবে তাদের সাহায্য।"
          },
          {
            "en": "This explains the verb better than any picture could. They go from the Fire because it burns, and what they reach burns too, so they go back. Ibn Kathir and the Muyassar add only that the drink cuts what is inside them, and we need not go further than that. In the Gardens the same verb is used the other way: in 52:24 and 56:17 it is the youths who go round, bringing cups, while the people of the Garden rest. That comparison is a reader's own. None of the commentaries read here makes it under this verse.",
            "bn": "কোনো ছবির চেয়ে এ কথাটাই ক্রিয়াটিকে ভালো বোঝায়। আগুন পোড়ায় বলে তারা সেখান থেকে সরে, যেখানে পৌঁছায় সেটাও পোড়ায়, তাই আবার ফেরে। ইবন কাসীর আর মুয়াসসার শুধু এটুকু যোগ করেন যে সেই পানীয় ভেতরটা কেটে দেয়। এর বেশি বলার দরকার নেই। জান্নাতে একই ক্রিয়া আসে উল্টো দিক থেকে। ৫২:২৪ আর ৫৬:১৭ আয়াতে ঘোরে কিশোরেরা, পানপাত্র নিয়ে, আর জান্নাতবাসীরা থাকেন বিশ্রামে। এ তুলনা একজন পাঠকের নিজের। এখানে পড়া কোনো তাফসীর এ আয়াতের নিচে তা করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Told Before the First Round",
          "bn": "প্রথম চক্করের আগেই জানানো"
        },
        "p": [
          {
            "en": "Then 55:45 asks again which of your Lord's favours you two will deny. What favour is there here? Al-Qurtubi answers under this verse: the favour, in describing the terror of the Resurrection and the punishment of the criminals, is that it restrains from sins and encourages acts of obedience. Tantawi, on 55:45, says that punishing wrongdoers and rewarding the obedient shows the perfection of His justice, and His grace to whoever feared standing before his Lord. Ibn Kathir's similar remark is given in the reflection on 55:37.",
            "bn": "এরপর ৫৫:৪৫ আবার প্রশ্ন করে: তোমরা দুজন তোমাদের রবের কোন নিয়ামত অস্বীকার করবে? এখানে নিয়ামত কোথায়? কুরতুবী এ আয়াতের নিচেই জবাব দেন: কিয়ামতের ভয়াবহতা আর অপরাধীদের শাস্তির এই বর্ণনায় নিয়ামত হলো, তা গুনাহ থেকে ফেরায় আর আনুগত্যে উৎসাহ দেয়। ৫৫:৪৫-এর নিচে তানতাবী বলেন, গুনাহগারদের শাস্তি আর অনুগতদের প্রতিদান আল্লাহর পূর্ণ ন্যায়বিচার দেখায়। আর যে তার রবের সামনে দাঁড়ানোকে ভয় করেছে, তার উপর আল্লাহর অনুগ্রহও দেখায়। ইবন কাসীরের কাছাকাছি একটি মন্তব্য আছে ৫৫:৩৭-এর আলোচনায়।"
          },
          {
            "en": "No commentary read here attaches a graded hadith to this verse. Al-Qurtubi relays, with no chain or collector, a report about the Prophet ﷺ and a young man reciting 55:37 at night; it is only mentioned here. One thing needs saying plainly. The verse describes the criminals of that Day, and it licenses nothing against any living person or community. Who will be among them is known to Allah alone. No reader may place a neighbour, a relative or someone who has died in that circle.",
            "bn": "এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে মান উল্লেখ করা কোনো হাদীস আনে না। কুরতুবী সনদ বা সংকলকের নাম ছাড়াই একটি বর্ণনা আনেন, নবী ﷺ আর রাতে ৫৫:৩৭ তিলাওয়াত করা এক যুবককে নিয়ে। এখানে শুধু তার উল্লেখ রইল। একটি কথা সোজাসুজি বলা দরকার। আয়াতটি সেই দিনের অপরাধীদের বিবরণ দেয়। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। তাদের মধ্যে কে থাকবে, তা কেবল আল্লাহ জানেন। কোনো প্রতিবেশী, আত্মীয় বা মৃত মানুষকে সেই দলে বসানোর অধিকার কোনো পাঠকের নেই।"
          },
          {
            "en": "What a reader can do is take the warning personally, while it is still only words. In this life turning still works. A person who leaves a wrong today and asks Allah's forgiveness has not gone round to another fire. Two verses on, 55:46 speaks of the one who feared standing before his Lord, and promises him two gardens. The surah places that promise directly after this circle and its question, so whoever hears the one is already being shown the way to the other.",
            "bn": "পাঠক যা করতে পারেন তা হলো, কথাটা এখনো শুধু কথা থাকতেই সতর্কবাণীটা নিজের জন্য নেওয়া। এই জীবনে ফিরলে এখনো কাজ হয়। আজ যে একটি গুনাহ ছেড়ে আল্লাহর কাছে মাফ চায়, সে ঘুরে আরেক আগুনে গিয়ে পড়েনি। দুই আয়াত পরেই, ৫৫:৪৬ আয়াতে, আসে সেই মানুষের কথা যে তার রবের সামনে দাঁড়ানোকে ভয় করেছে, আর তার জন্য দুটি বাগানের প্রতিশ্রুতি। সূরাটি সেই প্রতিশ্রুতি রেখেছে এই চক্কর আর তার প্রশ্নের ঠিক পরেই। তাই যে এটি শোনে, তাকে ওই পথটাও দেখিয়ে দেওয়া হচ্ছে।"
          }
        ]
      }
    ]
  },
  "55:46-47": {
    "sections": [
      {
        "h": {
          "en": "From the Fire to the Gardens",
          "bn": "আগুন থেকে বাগানের দিকে"
        },
        "p": [
          {
            "en": "Ar-Rahman has just shown the other side of the Day. In 55:41 the criminals are known by their marks and seized by the forelocks and the feet; 55:43 says this is the Hell they used to deny; 55:44 has them going round between it and scalding water. Then come five Arabic words: wa li-man khafa maqama rabbihi jannatan, and for whoever feared the standing of his Lord there are two gardens. Al-Qurtubi marks the hinge: having mentioned the states of the people of the Fire, He mentioned what He prepared for the righteous.",
            "bn": "আর-রহমান সূরা এইমাত্র কিয়ামতের অন্য পিঠটা দেখিয়েছে। ৫৫:৪১ আয়াতে অপরাধীদের চেনা যায় তাদের চিহ্ন দেখে, আর তাদের ধরা হয় কপালের চুল ও পা ধরে। ৫৫:৪৩ বলে, এই সেই জাহান্নাম যাকে তারা মিথ্যা বলত। ৫৫:৪৪ আয়াতে তারা ঘুরপাক খায় জাহান্নাম আর ফুটন্ত পানির মাঝখানে। এরপর আরবিতে পাঁচটি শব্দ: ওয়া লিমান খাফা মাকামা রাব্বিহী জান্নাতান, আর যে তার রবের সামনে দাঁড়ানোর ভয় করেছে, তার জন্য আছে দুটি বাগান। মোড়টা কুরতুবী চিহ্নিত করেন এভাবে: জাহান্নামিদের অবস্থা বলার পর আল্লাহ বললেন নেককারদের জন্য কী প্রস্তুত রেখেছেন।"
          },
          {
            "en": "Two things should be said plainly. The criminals of 55:41 to 55:45 are a condemned description of the Day, given by the text itself; the verses describe what they describe and license nothing against any living person or community, and no reader may pin their marks on a neighbour. Earlier stops in the surah have their own pages: the refrain first sounds at 55:13; 55:26 and 55:27 set everyone on the earth, who perishes, against the Face of the Lord that remains; 55:35 sends a flame of fire and nuhas on the two addressees; and 55:37 has the sky split open.",
            "bn": "দুটি কথা সোজাসুজি বলে রাখা দরকার। ৫৫:৪১ থেকে ৫৫:৪৫ আয়াতের অপরাধীরা কিয়ামতের দিনের এক দণ্ডিত দলের বর্ণনা, যা আয়াত নিজেই দিয়েছে। আয়াতগুলো যা বর্ণনা করে শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এগুলো কিছুরই অনুমতি দেয় না, আর কোনো পাঠক এই চিহ্ন প্রতিবেশীর গায়ে লাগাতে পারেন না। দ্বিতীয় কথা, সূরার আগের থামাগুলো নিয়ে আলাদা লেখা আছে। প্রশ্নবাক্যটি প্রথম আসে ৫৫:১৩ আয়াতে। ৫৫:২৬ ও ৫৫:২৭ পৃথিবীর সবার বিলীন হওয়াকে দাঁড় করায় রবের চিরস্থায়ী চেহারার পাশে। ৫৫:৩৫ দুই সম্বোধিত দলের উপর পাঠায় আগুনের শিখা আর নুহাস। ৫৫:৩৭ আয়াতে আকাশ ফেটে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Standing Is Feared",
          "bn": "কার দাঁড়ানোর ভয়"
        },
        "p": [
          {
            "en": "Maqama rabbihi can be read in several ways, and the commentators keep the readings side by side. The first makes the standing the servant's own: he stands before his Lord for the reckoning. At-Tabari glosses the verse as whoever feared his standing before Him and so obeyed Him, performing His obligations and avoiding disobedience. The Muyassar, al-Baghawi, Ibn Kathir and al-Qurtubi's first gloss all say before his Lord, and Ma'arif al-Qur'an calls this the view of most exegetes: the standing on the Day of Resurrection to give account.",
            "bn": "মাকামা রাব্বিহী কথাটা একাধিকভাবে পড়া যায়, আর মুফাসসিরগণ পাঠগুলো পাশাপাশি রেখেছেন। প্রথম পাঠে দাঁড়ানোটা বান্দার নিজের: হিসাবের জন্য সে তার রবের সামনে দাঁড়াবে। তাবারীর ব্যাখ্যায় আয়াতের অর্থ, যে তাঁর সামনে নিজের দাঁড়ানোকে ভয় করেছে, ফলে ফরজগুলো আদায় করে আর নাফরমানি এড়িয়ে তাঁর আনুগত্য করেছে। মুয়াসসার, বাগাভী, ইবন কাসীর এবং কুরতুবীর প্রথম ব্যাখ্যাও বলে, রবের সামনে। মাআরিফুল কুরআন একে অধিকাংশ মুফাসসিরের মত বলে: কিয়ামতের দিন হিসাব দিতে দাঁড়ানো।"
          },
          {
            "en": "At-Tabari's report from Ibn Zayd fixes the time: His standing is when the servants stand on the Day of Resurrection, and Ibn Zayd recited 83:6, the day mankind will stand before the Lord of the worlds, and said: that is the standing of your Lord. The second reading turns the standing round. Al-Baghawi and al-Qurtubi both record, as something said, that it is his Lord's standing over him. Al-Qurtubi explains it as His overseeing and knowledge of the servant, and both cite 13:33: is He who stands over every soul for what it has earned...?",
            "bn": "ইবন যায়দ থেকে তাবারীর বর্ণনা সময়টা নির্দিষ্ট করে দেয়: তাঁর মাকাম হলো সেই সময়, যখন কিয়ামতের দিন বান্দারা দাঁড়াবে। ইবন যায়দ তিলাওয়াত করেন ৮৩:৬, যেদিন মানুষ বিশ্বজগতের রবের সামনে দাঁড়াবে, তারপর বলেন: এটাই তোমার রবের মাকাম। দ্বিতীয় পাঠ দাঁড়ানোটাকে উল্টো দিক থেকে দেখে। বাগাভী ও কুরতুবী দুজনেই 'বলা হয়েছে' বলে উল্লেখ করেন, এর মানে বান্দার উপর তার রবের দাঁড়িয়ে থাকা। কুরতুবী ব্যাখ্যা করেন, অর্থাৎ বান্দার উপর তাঁর নজর রাখা আর তার সব খবর জানা। দুজনেই প্রমাণ আনেন ১৩:৩৩ থেকে: যিনি প্রত্যেক প্রাণের উপর তার উপার্জনসহ দাঁড়িয়ে আছেন, তিনি কি...?"
          },
          {
            "en": "As-Sa'di's gloss holds both in one phrase: whoever feared his Lord and His standing over him. Qatada's line in at-Tabari, Allah has a standing which the believers have feared, can be heard either way. Al-Qurtubi adds a point of grammar: maqam may be a verbal noun meaning standing, or a noun of place; and the standing may be the servant's, annexed to Allah, just as a people's term in 7:34 is called the term of Allah in 71:4. Ma'arif al-Qur'an judges the two readings close in effect. This article does not choose between them.",
            "bn": "সা'দীর ব্যাখ্যা দুটোকে এক বাক্যে ধরে রাখে: যে তার রবকে ভয় করেছে এবং তার উপর রবের দাঁড়িয়ে থাকাকে। তাবারীতে কাতাদার কথা, আল্লাহর একটি মাকাম আছে যাকে মুমিনরা ভয় করেছে, দুই অর্থেই শোনা যায়। কুরতুবী একটি ব্যাকরণগত কথা যোগ করেন। মাকাম হতে পারে ক্রিয়াবাচক বিশেষ্য, অর্থ দাঁড়ানো, আবার হতে পারে স্থানবাচক শব্দ। দাঁড়ানোটা বান্দার হয়েও আল্লাহর দিকে সম্বন্ধিত হতে পারে, যেমন ৭:৩৪ আয়াতে যা একটি জাতির নির্ধারিত সময়, ৭১:৪ আয়াতে তাকেই বলা হয়েছে আল্লাহর নির্ধারিত সময়। মাআরিফুল কুরআনের বিচারে দুই পাঠের ফল কাছাকাছি। এই লেখা দুটোর কোনোটিকে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Remembering, Then Letting Go",
          "bn": "মনে পড়ল, ছেড়ে দিল"
        },
        "p": [
          {
            "en": "What does the fear look like? At-Tabari brings it down to one moment through Mujahid, by several chains in nearly the same words: it is the man who is about to commit a sin, remembers his standing before Allah, and leaves it. Another chain has simply: he remembers Allah and lets it go. Ibrahim, whom al-Qurtubi names an-Nakha'i, says: when he wanted to sin, he held back for fear of Allah. The fear here is not described as a mood. It is a thought that arrives at the point of a deed.",
            "bn": "এই ভয় দেখতে কেমন? তাবারী একে নামিয়ে আনেন একটি মুহূর্তে, মুজাহিদের সূত্রে, কয়েকটি সনদে প্রায় একই ভাষায়। সে এমন লোক, যে গুনাহ করতে উদ্যত হয়, তারপর আল্লাহর সামনে নিজের দাঁড়ানোর কথা মনে পড়ে, আর সে তা ছেড়ে দেয়। আরেক সনদে আছে শুধু এটুকু: সে আল্লাহকে মনে করে আর গুনাহটা ছেড়ে দেয়। ইবরাহীম, যাঁকে কুরতুবী নাখঈ বলে চিনিয়ে দেন, বলেন: সে গুনাহ করতে চাইলে আল্লাহর ভয়ে থেমে যায়। এখানে ভয়কে মনের কোনো অবস্থা হিসেবে আঁকা হয়নি। এ এমন এক চিন্তা, যা ঠিক কাজের মুহূর্তে এসে হাজির হয়।"
          },
          {
            "en": "Others widen it to a whole life. In at-Tabari, Ibn Abbas (RA) says the fearful one is he who takes up obedience to Allah and leaves disobedience to Him. Qatada says the believers feared that standing, so they worked for it and worshipped by night and day. Ad-Dahhak, in al-Baghawi, speaks of one who watched Allah in secret and in public, leaving what was forbidden out of awe and doing good without wanting anyone to see it. Ibn Kathir joins the verse to 79:40, which uses the same three words and adds: and restrained the soul from desire.",
            "bn": "অন্যরা একটি গুনাহ থেকে কথাটাকে ছড়িয়ে দেন গোটা জীবনে। তাবারীতে ইবন আব্বাস (রাঃ) বলেন, ভয়কারী সে, যে আল্লাহর আনুগত্য আঁকড়ে ধরে আর তাঁর নাফরমানি ছেড়ে দেয়। কাতাদা বলেন, মুমিনরা সেই মাকামকে ভয় করেছে, তাই তার জন্য আমল করেছে, দিনরাত ইবাদত করেছে। বাগাভীতে দাহহাক এমন মানুষের কথা বলেন, যে গোপনে ও প্রকাশ্যে আল্লাহকে খেয়াল রেখেছে। হারাম সামনে এলে সে আল্লাহর ভয়ে তা ছেড়েছে, আর নেক কাজ করেছে এমনভাবে যে কেউ জানুক তা সে চায়নি। ইবন কাসীর আয়াতটিকে জুড়ে দেন ৭৯:৪০ আয়াতের সঙ্গে, যেখানে এই তিনটি শব্দই আছে, তারপর যোগ হয়েছে: আর নফসকে খেয়ালখুশি থেকে বিরত রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Even If He Stole?",
          "bn": "চুরি করলেও কি?"
        },
        "p": [
          {
            "en": "At-Tabari, al-Baghawi and Ibn Kathir all carry a report from Abu ad-Darda (RA). In at-Tabari's wording through 'Ata' ibn Yasar, the Messenger of Allah ﷺ recited this verse one day, and Abu ad-Darda asked: even if he commits zina and steals, O Messenger of Allah? The Prophet ﷺ recited the verse again, and again at the second asking; at the third he said: even if he commits zina and even if he steals, in spite of Abu ad-Darda's nose. None of the three gives the report a grading.",
            "bn": "তাবারী, বাগাভী ও ইবন কাসীর তিনজনই আবুদ দারদা (রাঃ) থেকে একটি বর্ণনা এনেছেন। আতা ইবন ইয়াসারের সূত্রে তাবারীর ভাষায়: রাসূলুল্লাহ ﷺ একদিন এই আয়াত তিলাওয়াত করলেন। আবুদ দারদা জিজ্ঞেস করলেন, হে আল্লাহর রাসূল, সে যিনা করলেও আর চুরি করলেও? নবী ﷺ আবার আয়াতটি পড়লেন। দ্বিতীয়বার জিজ্ঞেস করলে আবারও পড়লেন। তৃতীয়বার বললেন: সে যিনা করলেও, চুরি করলেও, আবুদ দারদার নাক ধুলায় মলিন হলেও। তিনজনের কেউই বর্ণনাটির মান উল্লেখ করেননি।"
          },
          {
            "en": "Al-Baghawi's version sets the scene on the minbar, with the Prophet ﷺ reciting the verse as he preached. Ibn Kathir notes that an-Nasa'i narrated it by two chains, and that it was also narrated as Abu ad-Darda's own words. At-Tabari keeps that form through Sayyar: someone put the same question to Abu ad-Darda about this verse, and he answered, even if he commits zina and steals. Then he added: if he fears the standing of his Lord, he will not commit zina and will not steal.",
            "bn": "বাগাভীর বর্ণনায় দৃশ্যটা মিম্বরের: নবী ﷺ খুতবা দিতে দিতে আয়াতটি পড়ছিলেন। ইবন কাসীর জানান, নাসাঈ এটি দুটি সনদে বর্ণনা করেছেন, আর বর্ণনাটি আবুদ দারদার নিজের কথা হিসেবেও এসেছে। তাবারী সেই রূপটি রেখেছেন সাইয়ারের সূত্রে। কেউ এই আয়াত নিয়ে আবুদ দারদাকে একই প্রশ্ন করল, আর তিনি জবাব দিলেন, যিনা করলেও, চুরি করলেও। তারপর যোগ করলেন: সে যদি তার রবের মাকামকে ভয় করে, তবে যিনা করবে না, চুরিও করবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Gardens, but Which Two",
          "bn": "দুই বাগান, কিন্তু কোন দুটি"
        },
        "p": [
          {
            "en": "Jannatan is dual, and at-Tabari's gloss is plain: two orchards. Al-Qurtubi first asks whose they are, two for each one who fears or two shared by all who fear, and calls the first more apparent. He and al-Baghawi then report what the two might be. Muqatil names them the Garden of 'Adn and the Garden of Na'im. Muhammad ibn 'Ali at-Tirmidhi says one is for his fear of his Lord and one for his leaving his desire. As-Sa'di says one rewards leaving what is forbidden and the other doing what is commanded.",
            "bn": "জান্নাতান দ্বিবচন, আর তাবারীর ব্যাখ্যা সরল: দুটি বাগান। কুরতুবী প্রথমে প্রশ্ন তোলেন, বাগান দুটি কার। প্রত্যেক ভয়কারীর জন্য আলাদা দুটি, নাকি সব ভয়কারীর জন্য মিলিয়ে দুটি? তিনি প্রথমটিকে বেশি স্পষ্ট বলেন। এরপর তিনি ও বাগাভী জানান, দুটি বাগান কী কী হতে পারে। মুকাতিলের মতে জান্নাতে আদন আর জান্নাতে নাঈম। মুহাম্মাদ ইবন আলী তিরমিযী বলেন, একটি রবকে ভয় করার জন্য, অন্যটি খেয়ালখুশি ছেড়ে দেওয়ার জন্য। সা'দী বলেন, একটি নিষিদ্ধ কাজ ছাড়ার প্রতিদান, অন্যটি আদেশ পালনের।"
          },
          {
            "en": "Al-Qurtubi lists further views, each introduced as something said: one garden created for him and one inherited; one his own dwelling and one his wives'; one a home and one an orchard; one the lower storeys of the palaces and one the upper. Or there are two so that his joy is doubled as he moves from one to the other. The article does not rank them.",
            "bn": "কুরতুবী আরও কয়েকটি মত তুলে ধরেন, প্রতিটিই 'বলা হয়েছে' দিয়ে। একটি বাগান তার জন্য সৃষ্টি, অন্যটি উত্তরাধিকারে পাওয়া। একটি তার নিজের বাসস্থান, অন্যটি তার স্ত্রীদের। একটি ঘর, অন্যটি বাগিচা। একটি প্রাসাদের নিচের তলা, অন্যটি উপরের। অথবা বাগান দুটি, যাতে এক দিক থেকে আরেক দিকে ঘুরে বেড়িয়ে তার আনন্দ দ্বিগুণ হয়। এই লেখা এগুলোর মধ্যে কোনো ক্রম টানছে না।"
          },
          {
            "en": "One view denies the pair altogether. Al-Farra' said it is really a single garden, put in the dual to fit the verse endings. Al-Qurtubi records two answers. Al-Qutabi replied that no one may say the keepers of the Fire are 20 though Allah said 19 for the sake of rhyme, and that 55:48 calls them dhawata afnan, the two of them with branches. Abu Ja'far an-Nahhas called al-Farra's view one of the gravest errors against the Book, since Allah says two gardens and then describes them with fihima, in the two of them.",
            "bn": "একটি মত জোড়াটাকেই অস্বীকার করে। ফাররা বলেন, আসলে বাগান একটিই, আয়াতের শেষের মিল রাখতে দ্বিবচন করা হয়েছে। কুরতুবী এর দুটি জবাব উল্লেখ করেন। কুতাবীর জবাব: মিলের খাতিরে কেউ বলতে পারে না যে জাহান্নামের প্রহরী আসলে ২০ জন অথচ আল্লাহ বলেছেন ১৯ জন। তা ছাড়া ৫৫:৪৮ আয়াত বাগান দুটিকে বলেছে যাওয়াতা আফনান, শাখাপল্লবে ভরা দুটি। আবু জা'ফর নাহহাস ফাররার মতকে আল্লাহর কিতাবের উপর সবচেয়ে বড় ভুলগুলোর একটি বলেছেন, কারণ আল্লাহ বলেছেন দুটি বাগান, তারপর তাদের বর্ণনা দিয়েছেন ফীহিমা দিয়ে, অর্থাৎ ওই দুটির মধ্যে।"
          }
        ]
      },
      {
        "h": {
          "en": "Gold for the Foremost",
          "bn": "অগ্রগামীদের জন্য সোনা"
        },
        "p": [
          {
            "en": "Who receives this first pair? At-Tabari reports from Ibn Zayd that these are the gardens of the foremost: he recited on to 55:58, then turned to the companions of the right at 55:62. A report through Hammad ibn Salama from Abu Musa, which Hammad believed was raised to the Prophet ﷺ, says: two gardens of gold for those brought near, and two of silver for the companions of the right. Ma'arif al-Qur'an adopts this as the most plausible explanation, and as-Sa'di calls the gardens of 55:46 gold.",
            "bn": "প্রথম জোড়াটি কারা পাবে? ইবন যায়দ থেকে তাবারী বর্ণনা করেন, এগুলো অগ্রগামীদের বাগান। তিনি ৫৫:৫৮ পর্যন্ত পড়ে যান, তারপর ৫৫:৬২ আয়াতে ডানপন্থীদের দিকে ফেরেন। হাম্মাদ ইবন সালামার সূত্রে আবু মূসা থেকে একটি বর্ণনা আছে। হাম্মাদের ধারণা, এটি নবী ﷺ পর্যন্ত পৌঁছেছে। তাতে আছে: সোনার দুটি বাগান নৈকট্যপ্রাপ্তদের জন্য, রুপার দুটি ডানপন্থীদের জন্য। মাআরিফুল কুরআন একে সবচেয়ে গ্রহণযোগ্য ব্যাখ্যা হিসেবে নেয়। সা'দী ৫৫:৪৬ আয়াতের বাগান দুটিকে বলেন সোনার।"
          },
          {
            "en": "The firmest narration here is al-Bukhari's (4878), from 'Abdullah bin Qais (RA): Allah's Messenger ﷺ said, \"Two gardens, the utensils and the contents of which are of silver, and two other gardens, the utensils and contents of which are of gold. And nothing will prevent the people who will be in the Garden of Eden from seeing their Lord except the curtain of Majesty over His Face.\" It names the metals without saying which pair belongs to which verse. The second pair, 55:62, has its own article.",
            "bn": "এখানে সবচেয়ে মজবুত বর্ণনা বুখারীর (৪৮৭৮), আবদুল্লাহ ইবন কায়স (রাঃ) থেকে। রাসূলুল্লাহ ﷺ বলেছেন: \"দুটি বাগান, যার পাত্র ও ভেতরের সবকিছু রুপার। আর অন্য দুটি বাগান, যার পাত্র ও ভেতরের সবকিছু সোনার। জান্নাতে আদনের লোকদের আর তাদের রবকে দেখার মাঝে থাকবে শুধু তাঁর চেহারার উপর মহিমার চাদর।\" (আমাদের অনুবাদ) হাদীসটি ধাতুর নাম বলে, কিন্তু কোন জোড়া কোন আয়াতের, তা বলে না। দ্বিতীয় জোড়া, ৫৫:৬২, নিয়ে আলাদা লেখা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Abu Bakr, or Everyone",
          "bn": "আবু বকর, নাকি সবাই"
        },
        "p": [
          {
            "en": "Some named a man. Ibn Kathir and al-Qurtubi report from Ibn Shawdhab and 'Ata' al-Khurasani that the verse came down about Abu Bakr as-Siddiq (RA); al-Qurtubi adds that it was when he spoke one day of the Garden brought near and the Fire laid open. Ad-Dahhak, in al-Qurtubi, says instead that Abu Bakr drank milk, learned it was not lawfully gained and vomited it, and the Prophet ﷺ told him a verse had come down about him. Ibn Kathir also reports, from 'Atiyya ibn Qays, that it concerned the man who said burn me with fire, then repented a day and a night.",
            "bn": "কেউ কেউ নির্দিষ্ট একজনের নাম বলেছেন। ইবন কাসীর ও কুরতুবী ইবন শাওযাব ও আতা আল-খুরাসানী থেকে বর্ণনা করেন, আয়াতটি নাজিল হয়েছে আবু বকর সিদ্দীক (রাঃ) সম্পর্কে। কুরতুবী যোগ করেন, একদিন তিনি কাছে আনা জান্নাত আর উন্মুক্ত করা জাহান্নামের কথা বলছিলেন, তখন। কুরতুবীতে দাহহাক ভিন্ন ঘটনা বলেন। আবু বকর দুধ পান করেছিলেন, পরে জানলেন তা হালাল উপায়ে আসেনি, তখন বমি করে ফেলে দিলেন, আর নবী ﷺ বললেন, তাঁর সম্পর্কে একটি আয়াত নাজিল হয়েছে। ইবন কাসীর আতিয়্যা ইবন কায়স থেকেও আনেন, আয়াতটি সেই লোক সম্পর্কে, যে বলেছিল আমাকে আগুনে পুড়িয়ে দিও, তারপর এক দিন এক রাত তওবা করেছিল।"
          },
          {
            "en": "Ibn Kathir's own conclusion is that the correct view is that the verse is general, as Ibn Abbas and others said. He draws a second generality from the address: it covers humans and jinn, and is among the clearest proofs that jinn who believe and fear Allah enter the Garden, which is why both are reminded of this reward. 'Atiyya's report quotes no hadith about the man, and no fetched commentary attaches the narration about an eye that wept from fear of Allah, so neither is quoted here.",
            "bn": "ইবন কাসীরের নিজের সিদ্ধান্ত: সঠিক কথা হলো আয়াতটি ব্যাপক, যেমনটি ইবন আব্বাস ও অন্যরা বলেছেন। সম্বোধন থেকে তিনি আরেকটি ব্যাপকতা বের করেন। আয়াতটি মানুষ ও জিন দুই দলকেই শামিল করে, আর এটি সবচেয়ে স্পষ্ট প্রমাণগুলোর একটি যে জিনদের মধ্যে যারা ঈমান আনে ও তাকওয়া রাখে, তারাও জান্নাতে যাবে। সে কারণেই দুই দলকে এই প্রতিদানের কথা মনে করিয়ে দেওয়া হয়েছে। আতিয়্যার বর্ণনায় ওই লোক সম্পর্কে কোনো হাদীস উদ্ধৃত নেই। আল্লাহর ভয়ে কাঁদা চোখের বর্ণনাও এখানে পড়া কোনো তাফসীর আয়াতের সঙ্গে জোড়েনি। তাই এ দুটির কোনোটিই এখানে উদ্ধৃত হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Refrain After a Promise",
          "bn": "প্রতিশ্রুতির পরে সেই প্রশ্ন"
        },
        "p": [
          {
            "en": "Then 55:47: so which of the favours of your Lord will you two deny? At-Tabari ties it to the promise just made: which favours, O two weighty ones, given you by His rewarding the doer of good among you with what these verses describe? Al-Qurtubi says the address is to humans and jinn in the majority view, and that ala' means favours for all the commentators, though Ibn Zayd and al-Kalbi read it as power. As-Sa'di says favours of religion and of this world.",
            "bn": "এরপর ৫৫:৪৭: অতএব তোমরা দুই দল তোমাদের রবের কোন কোন নিয়ামত অস্বীকার করবে? তাবারী প্রশ্নটিকে এইমাত্র দেওয়া প্রতিশ্রুতির সঙ্গে বাঁধেন। হে জিন ও মানুষ, কোন নিয়ামত অস্বীকার করবে, যা তিনি দিয়েছেন তোমাদের মধ্যকার সৎকর্মশীলকে এসব আয়াতে বর্ণিত প্রতিদান দিয়ে? কুরতুবী বলেন, অধিকাংশের মতে সম্বোধন মানুষ ও জিনের প্রতি, আর সব মুফাসসিরের মতে আলা মানে নিয়ামত, যদিও ইবন যায়দ ও কালবী একে কুদরত অর্থে পড়েছেন। সা'দী বলেন, দীনের নিয়ামত আর দুনিয়ার নিয়ামত।"
          },
          {
            "en": "Al-Qurtubi explains the repetition through al-Qutabi: it is how you speak to someone who keeps denying a kindness, were you not poor and I enriched you, do you deny this? Al-Husayn ibn al-Fadl says it drives away heedlessness. Ibn Kathir supplies the answer: we say as the believing jinn said, not any of Your favours, our Lord, do we deny, and Yours is the praise. Then, al-Baghawi notes, He described the two gardens: spreading branches, flowing springs, every fruit in pairs.",
            "bn": "বারবার প্রশ্নটি আসার কারণ কুরতুবী ব্যাখ্যা করেন কুতাবীর কথা দিয়ে। যে লোক বারবার উপকার পেয়েও অস্বীকার করে, তাকে এভাবেই বলা হয়: তুমি কি গরিব ছিলে না, আমি তোমাকে সচ্ছল করিনি? এটাও কি অস্বীকার করবে? হুসাইন ইবন ফাদল বলেন, এই পুনরাবৃত্তি গাফিলতি দূর করে। ইবন কাসীর জবাবটা জুগিয়ে দেন: আমরা তা-ই বলি, যা মুমিন জিনেরা বলেছিল, হে আমাদের রব, তোমার কোনো নিয়ামতই আমরা অস্বীকার করি না, সব প্রশংসা তোমার। বাগাভী জানান, এরপর আল্লাহ বাগান দুটির বর্ণনা দিলেন: ছড়ানো শাখা, বহমান ঝরনা, প্রতিটি ফলের জোড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Setting Out Before Dawn",
          "bn": "রাত থাকতেই রওনা"
        },
        "p": [
          {
            "en": "Ibn Kathir places one more narration among what relates to the verse, and al-Baghawi quotes it under it. In at-Tirmidhi 2450, Abu Hurayra (RA) reports that the Messenger of Allah ﷺ said: whoever fears sets out at nightfall, and whoever sets out at nightfall reaches the halt; truly, Allah's merchandise is costly; truly, Allah's merchandise is the Garden. At-Tirmidhi grades it hasan gharib and says it is known only through Abu an-Nadr.",
            "bn": "ইবন কাসীর আরও একটি বর্ণনাকে আয়াতের সঙ্গে সম্পর্কিত বিষয়ের মধ্যে রাখেন, আর বাগাভী এটি আয়াতের অধীনে উদ্ধৃত করেন। তিরমিযী ২৪৫০-এ আবু হুরায়রা (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: যে ভয় করে, সে রাতের শুরুতেই রওনা দেয়, আর যে রাতের শুরুতে রওনা দেয়, সে মনজিলে পৌঁছে যায়। শোনো, আল্লাহর পণ্য দামি। শোনো, আল্লাহর পণ্য হলো জান্নাত। তিরমিযী একে হাসান গারীব বলেছেন এবং জানিয়েছেন, আবু নাদরের সূত্র ছাড়া এটি তাঁদের জানা নেই।"
          },
          {
            "en": "The sources leave a concrete test. Mujahid's man is alone with a sin he could commit, and a remembered standing stops him; ad-Dahhak's man does good where no one sees. Whichever reading of maqam a reader holds, the moment is the same one. And the refrain after the promise asks for a reply, which Ibn Abbas (RA) used to give: not any of them, Lord.",
            "bn": "উৎসগুলো শেষে একটা বাস্তব পরীক্ষা রেখে যায়। মুজাহিদের মানুষটি এমন এক গুনাহের সামনে একা, যা সে করতে পারত, আর মনে পড়া একটি দাঁড়ানো তাকে থামিয়ে দেয়। দাহহাকের মানুষটি নেক কাজ করে এমন জায়গায়, যেখানে কেউ দেখে না। মাকামের যে পাঠই আপনি নিন, মুহূর্তটা একই। আর প্রতিশ্রুতির পরের প্রশ্নটি একটা জবাব চায়। ইবন আব্বাস (রাঃ) সেই জবাব দিতেন: হে রব, কোনোটিই নয়।"
          }
        ]
      }
    ]
  },
  "55:48": {
    "sections": [
      {
        "h": {
          "en": "Two Words on Two Gardens",
          "bn": "দুই বাগান নিয়ে দুই শব্দ"
        },
        "p": [
          {
            "en": "Dhawata afnan. That is the whole verse, two Arabic words. At 55:46 two gardens were promised to whoever feared the standing before his Lord, and at 55:47 the refrain asked its question. Now, Ibn Kathir says, Allah describes those two gardens. The description comes in steps, with the refrain between them: afnan here, flowing springs at 55:50, fruit in pairs at 55:52. Who receives the gardens, and what the two might be, is discussed in the reflection on 55:46 and 55:47. This article stays with the first thing the surah says about them.",
            "bn": "যাওয়াতা আফনান। আরবিতে এই দুটি শব্দেই গোটা আয়াত। ৫৫:৪৬ আয়াতে দুটি বাগানের ওয়াদা এসেছে তার জন্য, যে তার রবের সামনে দাঁড়ানোকে ভয় করেছে। ৫৫:৪৭ আয়াতে এসেছে সেই বারবার ফিরে আসা প্রশ্ন। ইবন কাসীর বলেন, এবার আল্লাহ ওই দুই বাগানের বর্ণনা দিচ্ছেন। বর্ণনা এগোয় ধাপে ধাপে, মাঝে মাঝে প্রশ্নটি ফিরে আসে: এখানে আফনান, ৫৫:৫০ আয়াতে বয়ে চলা ঝরনা, ৫৫:৫২ আয়াতে জোড়ায় জোড়ায় ফল। বাগান দুটি কারা পাবে আর সেগুলো কী হতে পারে, সে আলোচনা আছে ৫৫:৪৬ ও ৫৫:৪৭ আয়াতের লেখায়। এখানে আমরা থাকছি বাগান দুটি সম্পর্কে সূরার প্রথম কথাটি নিয়ে।"
          },
          {
            "en": "The first word is simple: having, or possessing. The second carries the weight, and the early commentators did not all hear it in the same way. Some heard colours and kinds. Some heard branches. Others heard tips that touch, shade falling on a wall, open space, or merit above other gardens. In at-Tabari alone there are four answers, each under the names of those who gave it. A verse of two words has a longer discussion behind it than its length suggests, and nearly all of it turns on the single word afnan.",
            "bn": "প্রথম শব্দটি সহজ, মানে যার আছে। আসল ভার দ্বিতীয় শব্দে, আর প্রথম যুগের মুফাসসিরগণ সবাই সেটাকে একইভাবে শোনেননি। কেউ শুনেছেন রং আর রকমের কথা, কেউ ডালের কথা। অন্যরা শুনেছেন একে অন্যকে ছুঁয়ে থাকা ডগা, দেয়ালে পড়া ছায়া, খোলা জায়গা, কিংবা অন্য বাগানের উপর শ্রেষ্ঠত্ব। শুধু তাবারীতেই আছে চারটি উত্তর, প্রতিটির সঙ্গে যাঁরা তা বলেছেন তাঁদের নাম। দুই শব্দের আয়াত, অথচ পেছনের আলোচনা তার তুলনায় অনেক লম্বা। আর তার প্রায় সবটাই ঘোরে একটি শব্দকে ঘিরে: আফনান।"
          }
        ]
      },
      {
        "h": {
          "en": "One Plural, Two Singulars",
          "bn": "বহুবচন এক, একবচন দুই"
        },
        "p": [
          {
            "en": "The reason lies in the word itself. Afnan is a plural, and the commentators trace it to two different singulars. At-Tabari says its singular is fann, a kind or a sort. He explains it from how people speak: iftanna fulan fi hadithihi is said of a man who, in his talk, takes up several kinds and varieties of it. Al-Baghawi gives the same explanation in nearly the same words. On this path the gardens are described by their variety. What they hold is not of one sort but of many.",
            "bn": "কারণটা শব্দের ভেতরেই। আফনান বহুবচন, আর মুফাসসিরগণ এর একবচন দেখান দুটি আলাদা শব্দে। তাবারীর মতে একবচন হলো ফান্ন, মানে রকম বা প্রকার। মানুষের মুখের কথা দিয়ে তিনি তা বোঝান: কেউ কথা বলতে বলতে নানা রকম ও নানা ধরনের প্রসঙ্গে গেলে বলা হয়, ইফতান্না ফুলানুন ফী হাদীসিহী। বাগাভীও প্রায় একই ভাষায় এ ব্যাখ্যা দেন। এ পথে হাঁটলে বাগান দুটির পরিচয় তাদের বৈচিত্র্যে। সেখানে যা আছে তা এক রকমের নয়, বহু রকমের।"
          },
          {
            "en": "The other singular is fanan, a branch. Al-Qurtubi gives both side by side: for colours of fruit the singular is fann, and for branches, which is Mujahid's reading, it is fanan. Al-Baghawi is more exact about the shape, calling the fanan a branch that is straight along its length. Al-Qurtubi adds that a tree called fanna' is one that has such branches, and that afnan can be made plural once more, as afanin. One written word in the verse therefore answers to two singulars, and the verse does not stop to say which.",
            "bn": "অন্য একবচনটি হলো ফানান, মানে ডাল। কুরতুবী দুটোকে পাশাপাশি রাখেন। অর্থ ফলের নানা রং হলে একবচন ফান্ন। আর অর্থ ডাল হলে, যা মুজাহিদের মত, একবচন ফানান। ডালটা কেমন, বাগাভী তা আরও নির্দিষ্ট করে বলেন: লম্বালম্বি সোজা ডাল। কুরতুবী যোগ করেন, যে গাছের এমন ডাল আছে তাকে বলে ফান্না, আর আফনানকে আবার বহুবচন করলে হয় আফানীন। তাই আয়াতে লেখা শব্দ একটাই, কিন্তু তার একবচন দুটি। কোনটি উদ্দেশ্য, আয়াত থেমে তা বলে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Colours and Kinds of Delight",
          "bn": "নানা রং, নানা স্বাদের সুখ"
        },
        "p": [
          {
            "en": "At-Tabari puts his own choice first: dhawata alwan, having colours. He brings it from Ibn 'Abbas (RA) through Sa'id ibn Jubayr, from Mujahid, and from Abu Sinan. Ad-Dahhak makes it more particular: colours of fruit. Al-Qurtubi gives that fuller wording to Ibn 'Abbas (RA) and others, and al-Baghawi gives it to Sa'id ibn Jubayr and ad-Dahhak. Ibn Kathir adds further names who said the like, among them al-Hasan, as-Suddi and Khusayf. In the commentaries read here, no other reading has so long a list of early voices behind it.",
            "bn": "তাবারী নিজের পছন্দের অর্থটি আগে দেন: যাওয়াতা আলওয়ান, নানা রঙের। এ কথা তিনি আনেন সাঈদ ইবন জুবায়রের সূত্রে ইবন আব্বাস (রাঃ) থেকে, আর মুজাহিদ ও আবু সিনান থেকে। দাহহাক একে আরও নির্দিষ্ট করেন: ফলের নানা রং। কুরতুবী এই পূর্ণতর কথাটি দেন ইবন আব্বাস (রাঃ) ও অন্যদের নামে, আর বাগাভী দেন সাঈদ ইবন জুবায়র ও দাহহাকের নামে। একই কথা যাঁরা বলেছেন, ইবন কাসীর তাঁদের তালিকায় আরও নাম যোগ করেন, যেমন হাসান, সুদ্দী ও খুসাইফ। এখানে পড়া তাফসীরগুলোতে আর কোনো অর্থের পেছনে প্রথম যুগের এত মানুষের নাম নেই।"
          },
          {
            "en": "Because at-Tabari ties these colours to fann, a kind, the reading reaches beyond what the eye sees. Ibn Kathir explains it in that wider sense: the meaning of this saying is that the two gardens hold many sorts of pleasures, and he notes that at-Tabari chose it. As-Sa'di gives it as one of two possible meanings: having kinds and varieties from every class of delight. Heard this way, the two words can serve as a heading. The springs, the fruit and the couches of the coming verses are then some of the kinds already announced.",
            "bn": "তাবারী এই রংকে জুড়ে দেন ফান্ন, অর্থাৎ রকমের সঙ্গে। তাই অর্থটা চোখে দেখা রঙে আটকে থাকে না। ইবন কাসীর একে এই বড় অর্থেই বোঝান: এ কথার মানে, দুই বাগানে আছে নানা রকমের সুখ ও স্বাদ। তিনি এও জানান যে তাবারী এটিই বেছে নিয়েছেন। সা'দী একে রাখেন সম্ভাব্য দুই অর্থের একটি হিসেবে: সব শ্রেণির নিয়ামতের নানা প্রকার ও ধরন সেখানে আছে। এভাবে শুনলে শব্দ দুটিকে একটা শিরোনাম বলে ধরা যায়। সামনের আয়াতগুলোর ঝরনা, ফল আর শয্যা তখন সেই আগে বলে দেওয়া রকমগুলোরই কয়েকটি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Branch a Dove Sings On",
          "bn": "যে ডালে ঘুঘু গায়"
        },
        "p": [
          {
            "en": "The second reading is plainer: aghsan, branches. At-Tabari has it from Mujahid, by a chain that includes an unnamed man of Basra. Al-Baghawi gives it as the view of Mujahid, 'Ikrima and al-Kalbi. Ibn Kathir's own gloss begins here: fresh, beautiful branches that carry every ripe and excellent fruit. Al-Muyassar likewise speaks of fresh branches of fruits, and as-Sa'di of many flourishing trees with soft boughs, bearing ripe, plentiful and delicious fruit. These glosses praise the branches for their freshness and for what they bear.",
            "bn": "দ্বিতীয় অর্থটি আরও সাদামাটা: আগসান, মানে ডালপালা। তাবারী এটি এনেছেন মুজাহিদ থেকে, এমন সনদে যেখানে বসরার এক ব্যক্তির নাম বলা হয়নি। বাগাভীর কাছে এটি মুজাহিদ, ইকরিমা ও কালবীর মত। ইবন কাসীরের নিজের ব্যাখ্যাও এখান থেকেই শুরু: সতেজ সুন্দর ডাল, যা সব রকমের পাকা ও উৎকৃষ্ট ফল বহন করে। মুয়াসসারও বলে ফলফলাদির সতেজ ডালের কথা। সা'দী বলেন অনেক ঝলমলে গাছের কথা, যার শাখা কোমল, আর তাতে আছে পাকা, প্রচুর ও সুস্বাদু ফল। এসব ব্যাখ্যায় ডালের প্রশংসা দুই কারণে: তার সতেজতা আর তার ফল।"
          },
          {
            "en": "To show the word in use, al-Qurtubi turns to poetry. An-Nabigha has a dove weeping and singing upon a fanan. Another poet describes two birds that spent the night at the top of a fanan, repeating tunes dhat alwan, of many kinds. Al-Qurtubi explains that by tunes the poet meant languages. He does not remark on it, but the line happens to hold both sides of this discussion: a fanan for the birds to sit on, and alwan in what they sing. In these lines a fanan is the place where a bird settles and is heard.",
            "bn": "শব্দটির ব্যবহার দেখাতে কুরতুবী কবিতার কাছে যান। নাবিগার কবিতায় এক ঘুঘু ফানানের উপর বসে কাঁদে আর গায়। আরেক কবি বলেন দুটি পাখির কথা, যারা রাত কাটিয়েছে এক ফানানের চূড়ায়, আর বারবার গেয়েছে যাতা আলওয়ান, অর্থাৎ নানা রকমের সুর। কুরতুবী বুঝিয়ে দেন, সুর বলতে কবি বুঝিয়েছেন ভাষা। তিনি আলাদা করে বলেননি, তবে এই এক লাইনেই আলোচনার দুটো দিক এসে গেছে: পাখির বসার জন্য ফানান, আর তাদের গানে আলওয়ান। এসব কবিতায় ফানান সেই জায়গা, যেখানে পাখি এসে বসে আর তার ডাক শোনা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Tips Touch",
          "bn": "যেখানে ডগায় ডগা ছোঁয়"
        },
        "p": [
          {
            "en": "Some looked at what branches do together. In another report in at-Tabari, by a different chain, Ibn 'Abbas (RA) says: in what lies between the tips of their trees, meaning that they touch one another like trellised plants. Ibn Kathir records from 'Ata' al-Khurasani and a number of others that afnan are the branches of trees, touching one another. Ma'arif al-Qur'an draws out the result: trees abounding in branches, and so dense shade and abundant fruit. What is praised here is closeness, boughs grown so full that they meet.",
            "bn": "কেউ কেউ দেখেছেন, ডালগুলো একসঙ্গে মিলে কী করে। তাবারীতে ভিন্ন সনদে আরেকটি বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, কথাটা গাছগুলোর ডগার মাঝখানের জায়গা নিয়ে। মানে, মাচায় তোলা লতার মতো তারা একে অন্যকে ছুঁয়ে থাকে। ইবন কাসীর আতা আল-খুরাসানী ও আরও কয়েকজন থেকে আনেন, আফনান হলো গাছের এমন ডাল যা পরস্পরকে ছোঁয়। এর ফল কী, তা বলে মাআরিফুল কুরআন: গাছে ডালপালা প্রচুর, তাই ছায়া ঘন আর ফলও অঢেল। এখানে প্রশংসা ঘনিষ্ঠতার। ডালগুলো এত ভরা যে একটা গিয়ে আরেকটায় মেশে।"
          },
          {
            "en": "'Ikrima followed the branches to the wall. Afnan, he said, is the shade of the branches on the walls, and he cited a couplet about a dove calling from a branch. Al-Qurtubi reports the same meaning from Mujahid as well. Al-Hasan, in al-Baghawi, says simply: having shades. The shade of Paradise has a narration of its own, about a tree in whose shade a rider could travel for a hundred years. It points to 56:30 and is quoted in the reflection there; none of the commentaries read here brings it to this verse.",
            "bn": "ইকরিমা ডাল থেকে চোখ নিয়ে গেছেন দেয়ালে। তাঁর কথায় আফনান হলো দেয়ালের উপর ডালপালার ছায়া। প্রমাণ হিসেবে তিনি শোনান দুই লাইনের কবিতা, যেখানে ডালে বসে এক ঘুঘু ডাকছে। কুরতুবী একই অর্থ মুজাহিদ থেকেও বর্ণনা করেন। বাগাভীতে হাসানের কথা আরও ছোট: ছায়াময়। জান্নাতের ছায়া নিয়ে আলাদা একটি হাদীস আছে, এমন এক গাছের কথা যার ছায়ায় আরোহী একশ বছর চলতে পারে। সেটি ৫৬:৩০ আয়াতের দিকে ইশারা করে, আর সেখানকার লেখাতেই তা উদ্ধৃত হয়েছে। এখানে পড়া কোনো তাফসীর হাদীসটিকে এই আয়াতে আনেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Courtyards, Room and Merit",
          "bn": "আঙিনা, প্রশস্ততা ও মর্যাদা"
        },
        "p": [
          {
            "en": "Qatada took the word in another direction. At-Tabari has two reports from him: that it means the merit and spaciousness of the two gardens over whatever is besides them, and, more briefly, that they have merit over whatever is besides them. Al-Baghawi and al-Qurtubi carry his view too. Ar-Rabi' ibn Anas, in Ibn Kathir, says wasi'ata al-fina', wide in their courtyards. At-Tabari also passes on, without naming anyone, a saying that they have a surplus beyond everything. Here the word is heard as room and rank, not as leaf or fruit.",
            "bn": "কাতাদা শব্দটিকে নিয়ে গেছেন অন্য দিকে। তাবারীতে তাঁর দুটি বর্ণনা আছে। একটিতে অর্থ হলো, বাকি সব কিছুর উপর এই দুই বাগানের শ্রেষ্ঠত্ব ও প্রশস্ততা। অন্যটি আরও ছোট: বাকি সব কিছুর উপর এ দুটির শ্রেষ্ঠত্ব আছে। বাগাভী ও কুরতুবীও তাঁর মতটি এনেছেন। ইবন কাসীরে রাবী ইবন আনাস বলেন, ওয়াসিআতাল ফিনা, মানে যার আঙিনা প্রশস্ত। কারও নাম না নিয়ে তাবারী আরেকটি কথাও জানান: সব কিছুর চেয়ে বাড়তি কিছু এ দুটির আছে। এখানে শব্দটি পাতা বা ফলের কথা বলছে না, বলছে জায়গা আর মর্যাদার কথা।"
          },
          {
            "en": "Above which gardens, then? Ma'arif al-Qur'an points to the two described later in the surah. No such quality is mentioned for them, it says, and this may imply that they have less of it. The word may matters. The reflection on 55:64 sets out that comparison in full, with Ibn Kathir's argument for the higher grade of the first pair and the caution that silence about a quality does not prove it is missing. Qatada himself, in these reports, names no other pair. His words are wider than that: whatever is besides them.",
            "bn": "তাহলে কোন বাগানের উপর এই শ্রেষ্ঠত্ব? মাআরিফুল কুরআন সূরার পরের দিকে বর্ণিত দুটি বাগানের কথা তোলে। সেগুলোর বেলায় এমন গুণের উল্লেখ নেই, আর এ থেকে হয়তো বোঝা যায় যে গুণটি সেখানে কিছু কম। এখানে হয়তো শব্দটা খেয়াল করার মতো। পুরো তুলনাটি আছে ৫৫:৬৪ আয়াতের লেখায়। প্রথম জোড়ার মর্যাদা বেশি, ইবন কাসীরের এই যুক্তি সেখানে আছে। সঙ্গে আছে এই সতর্কতাও যে কোনো গুণের উল্লেখ না থাকলেই প্রমাণ হয় না গুণটি নেই। এসব বর্ণনায় কাতাদা নিজে অন্য কোনো জোড়ার নাম নেননি। তাঁর কথা আরও ব্যাপক: এ দুটি ছাড়া আর যা কিছু আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "'Ata' Joins the Two",
          "bn": "আতা মেলালেন দুই অর্থ"
        },
        "p": [
          {
            "en": "Must a reader choose? 'Ata' did not. Al-Baghawi says that he joined the two sayings: on every branch are kinds of fruit. Ibn Kathir has the same from him, every branch gathering kinds of fruit. The fanan is there and the fann is there, and the one carries the other. As-Sa'di sets down both meanings with a simple or between them. And Ibn Kathir, after reporting branches, shade, colours and wide courtyards, gives his own judgement: all these sayings are sound, and there is no contradiction between them, and Allah knows best.",
            "bn": "পাঠককে কি একটা বেছে নিতেই হবে? আতা তা করেননি। বাগাভী বলেন, তিনি দুটি মতকে এক করেছেন: প্রতিটি ডালে আছে নানা রকমের ফল। ইবন কাসীরও তাঁর থেকে একই কথা আনেন, প্রতিটি ডাল নানা রকমের ফল জড়ো করে রাখে। এতে ফানানও রইল, ফান্নও রইল, একটি বহন করছে অন্যটিকে। সা'দী দুটো অর্থই লেখেন, মাঝে শুধু একটা অথবা বসিয়ে। আর ডাল, ছায়া, রং ও প্রশস্ত আঙিনার কথা বর্ণনা করার পর ইবন কাসীর নিজের রায় দেন: এসব কথার সবই সঠিক, এগুলোর মধ্যে কোনো বিরোধ নেই, আর আল্লাহই ভালো জানেন।"
          },
          {
            "en": "At-Tabari works differently. He states one meaning as his own and places the rest under the words others said. That is a real difference in method, and it can be left standing. Yet the names themselves warn against drawing the lines too hard. Ibn 'Abbas (RA) is reported for colours and for tips that touch. Mujahid is reported for colours, for branches and for shade on the walls. 'Ikrima is reported for branches and for their shade. The same early teachers appear in more than one place, and Ibn Kathir's sentence leaves room for that.",
            "bn": "তাবারীর পদ্ধতি আলাদা। একটি অর্থ তিনি নিজের মত হিসেবে বলেন, বাকিগুলো রাখেন 'অন্যরা বলেছেন' কথাটির নিচে। পদ্ধতির এই ফারাক সত্যিই আছে, একে যেমন আছে তেমনই থাকতে দেওয়া যায়। তবে নামগুলোই সাবধান করে দেয়, দাগ যেন খুব শক্ত করে টানা না হয়। ইবন আব্বাস (রাঃ) থেকে রঙের কথাও এসেছে, ছুঁয়ে থাকা ডগার কথাও এসেছে। মুজাহিদ থেকে এসেছে রং, ডাল আর দেয়ালের ছায়া। ইকরিমা থেকে এসেছে ডাল আর ডালের ছায়া। প্রথম যুগের একই শিক্ষকের নাম একাধিক জায়গায় আছে, আর ইবন কাসীরের কথাটি তার জন্য জায়গা রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports That Share the Word",
          "bn": "যেসব বর্ণনায় শব্দটি আছে"
        },
        "p": [
          {
            "en": "No commentary read here brings a hadith that explains this verse, and none gives an occasion for its revelation. Two reports are mentioned because they contain the word. Ibn Kathir cites one from Asma' (RA) about the Lote Tree of the Utmost Boundary, in which fanan appears. At-Tirmidhi records it (2541) from Asma' bint Abi Bakr and grades it hasan gharib, so it is named here and not quoted. It speaks of that tree, not of these two gardens, and the tree has its own reflection at 53:14.",
            "bn": "এখানে পড়া কোনো তাফসীর এমন হাদীস আনেনি যা এই আয়াতের ব্যাখ্যা করে, আর নাযিলের কোনো উপলক্ষও কেউ উল্লেখ করেনি। দুটি বর্ণনার কথা এসেছে কেবল শব্দটি সেগুলোতে আছে বলে। ইবন কাসীর আসমা (রাঃ) থেকে সিদরাতুল মুনতাহা নিয়ে একটি বর্ণনা আনেন, যাতে ফানান শব্দটি আছে। তিরমিযী (২৫৪১) এটি আসমা বিনত আবী বকর থেকে এনেছেন এবং হাসান গরীব বলেছেন। তাই এখানে শুধু নামটুকু বলা হলো, উদ্ধৃত করা হলো না। বর্ণনাটি ওই গাছ নিয়ে, এই দুই বাগান নিয়ে নয়। গাছটির আলোচনা আছে ৫৩:১৪ আয়াতের লেখায়।"
          },
          {
            "en": "Al-Qurtubi mentions the other, in which afanin is used of hair. He explains that a lock of hair was likened to a branch, and says that al-Harawi mentioned it. He gives neither a chain nor a grading, so nothing is built on it here. It shows only how far the word could travel, from a tree to a lock of hair. What can be said about this verse rests on the language and on the early teachers, and none of their explanations should be passed on as words of the Prophet ﷺ.",
            "bn": "অন্য বর্ণনাটির কথা বলেন কুরতুবী, যেখানে আফানীন শব্দটি এসেছে চুলের বেলায়। তিনি বুঝিয়ে দেন, চুলের গোছাকে ডালের সঙ্গে তুলনা করা হয়েছে, আর জানান যে হারাবী এটি উল্লেখ করেছেন। সনদ বা মান কোনোটাই তিনি দেননি, তাই এর উপর এখানে কিছু দাঁড় করানো হচ্ছে না। এতে শুধু বোঝা যায় শব্দটি কত দূর যেতে পারে, গাছ থেকে চুলের গোছা পর্যন্ত। এই আয়াত নিয়ে যা বলা যায় তার ভিত্তি ভাষা আর প্রথম যুগের শিক্ষকদের কথা। তাঁদের কোনো ব্যাখ্যাকেই নবী ﷺ-এর কথা বলে চালানো উচিত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked After Two Words",
          "bn": "দুই শব্দের পরেই প্রশ্ন"
        },
        "p": [
          {
            "en": "Straight after these two words comes 55:49: so which of the favours of your Lord would you two deny? Ibn Kathir, too, moves from his gloss on the branches directly to the refrain. In this description the listener has not yet been told of a spring or a couch. He has one word, afnan, and already he is asked. Whatever he understands by it, variety, fruit, shade or room, the question covers it. He does not have to settle which reading is meant before he can answer that he denies none of it.",
            "bn": "এই দুই শব্দের ঠিক পরেই আসে ৫৫:৪৯: তাহলে তোমরা দুই দল তোমাদের রবের কোন নিয়ামত অস্বীকার করবে? ইবন কাসীরও ডালপালার ব্যাখ্যা দিয়েই সোজা চলে যান এই প্রশ্নে। এ বর্ণনায় শ্রোতা এখনো কোনো ঝরনার কথা শোনেনি, শয্যার কথাও নয়। তার হাতে আছে একটি শব্দ, আফনান, আর এরই মধ্যে প্রশ্ন এসে গেছে। সে শব্দটি থেকে যা-ই বুঝুক, বৈচিত্র্য, ফল, ছায়া কিংবা প্রশস্ততা, প্রশ্নটা সবগুলোকেই ধরে। কোন অর্থটি উদ্দেশ্য তা ঠিক না করেও সে জবাব দিতে পারে: এর কোনোটাই আমি অস্বীকার করি না।"
          },
          {
            "en": "The readings also suggest a way of giving thanks now. This world has its own kinds: different foods on one plate, a branch in leaf, shade across a wall in the afternoon, a room with space in it. They are not the Garden, and the verse does not say they are. But each can be thanked for by name. And the gardens were promised at 55:46 to the one who feared the standing before his Lord. The road to those branches is a duty kept today, or a wrong left alone today, because that standing will come.",
            "bn": "এসব অর্থ থেকে এখনই শুকরিয়া আদায়ের একটা পথও পাওয়া যায়। এই দুনিয়াতেও নানা রকম আছে: এক থালায় কয়েক পদের খাবার, পাতায় ভরা একটা ডাল, বিকেলে দেয়ালে পড়া ছায়া, হাত-পা ছড়ানোর মতো একটু জায়গা। এগুলো জান্নাত নয়, আয়াতও সে কথা বলে না। তবে প্রতিটির নাম ধরে শুকরিয়া আদায় করা যায়। আর ৫৫:৪৬ আয়াতে বাগান দুটির ওয়াদা এসেছে তার জন্য, যে রবের সামনে দাঁড়ানোকে ভয় করেছে। ওই ডালপালার কাছে পৌঁছানোর পথ হলো আজকের একটা ফরজ আদায় করা, কিংবা আজ একটা গুনাহ ছেড়ে দেওয়া, কারণ সেই দাঁড়ানোর দিন আসবেই।"
          }
        ]
      }
    ]
  },
  "55:50": {
    "sections": [
      {
        "h": {
          "en": "After the Branches, Water",
          "bn": "ডালপালার পরে পানি"
        },
        "p": [
          {
            "en": "Fihima aynani tajriyan: in both of them are two springs, flowing. The verse is three Arabic words long, and it belongs to the first description of gardens in Surah ar-Rahman. That description opened at 55:46 with a promise of two gardens for whoever fears the standing before his Lord; the article on that verse discusses who is meant and which gardens these are. At 55:48 the gardens were given their first quality, spreading branches. Here a second arrives: water. At 55:52 a third will follow, every fruit in two kinds.",
            "bn": "ফীহিমা আইনানি তাজরিয়ান: দুই বাগানেই আছে দুটি ঝরনা, বয়ে চলা। আরবিতে আয়াতটি মাত্র তিনটি শব্দের। সূরা আর-রহমানে বাগানের যে প্রথম বর্ণনা, এ আয়াত তারই অংশ। সে বর্ণনা শুরু হয়েছিল ৫৫:৪৬ আয়াতে, যেখানে রবের সামনে দাঁড়ানোর ভয় যে রাখে তাকে দুটি বাগানের প্রতিশ্রুতি দেওয়া হয়েছে। সে লোক কে আর বাগান দুটি কোনগুলো, তা ওই আয়াতের প্রবন্ধে আলোচিত হয়েছে। ৫৫:৪৮ আয়াতে বাগান দুটির প্রথম গুণ এসেছিল: ছড়ানো ডালপালা। এখানে এল দ্বিতীয় গুণ, পানি। ৫৫:৫২ আয়াতে আসবে তৃতীয়টি: প্রতিটি ফল দুই রকমের।"
          },
          {
            "en": "Between each of these gifts the refrain returns, at 55:49 and again at 55:51: so which of the favours of your Lord would you two deny? The pattern is worth noticing before any commentary is opened. The surah does not give a long description and then ask one question at the end. It names one feature, stops, and asks; names the next, stops, and asks again. Branches, then the question. Springs, then the question. Fruit, then the question. Each gift is held up by itself, and the listener is given room to take it in before the next one comes.",
            "bn": "প্রতিটি দানের মাঝখানে ফিরে আসে সেই প্রশ্ন, ৫৫:৪৯ আয়াতে, আবার ৫৫:৫১ আয়াতে: তোমরা দুই দল তোমাদের রবের কোন কোন নিয়ামত অস্বীকার করবে? কোনো তাফসীর খোলার আগেই ধরনটা চোখে পড়ার মতো। সূরাটি লম্বা একটা বর্ণনা দিয়ে শেষে একবার প্রশ্ন করে না। একটা গুণের কথা বলে থামে, তারপর প্রশ্ন করে। পরের গুণের কথা বলে আবার থামে, আবার প্রশ্ন। ডালপালা, তারপর প্রশ্ন। ঝরনা, তারপর প্রশ্ন। ফল, তারপর প্রশ্ন। প্রতিটি দানকে আলাদা করে সামনে রাখা হয়, যাতে পরেরটা আসার আগে শ্রোতা আগেরটা মনে গেঁথে নিতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Word a Dual",
          "bn": "প্রতিটি শব্দই দ্বিবচন"
        },
        "p": [
          {
            "en": "Each of the three words is in the dual. Fihima means in the two of them, and the two are the gardens of 55:46. Aynani is the dual of ayn, a spring. Tajriyan is a dual verb in the present tense, they flow, so the picture is of water in motion. Al-Muyassar gives the plainest gloss: in these two gardens are two springs of water running through them, khilalahuma. At-Tabari's comment uses almost the same words and then, like the verse itself, moves straight on to the refrain.",
            "bn": "তিনটি শব্দের প্রতিটিই দ্বিবচন। ফীহিমা মানে ওই দুটির মধ্যে, আর দুটি হলো ৫৫:৪৬ আয়াতের বাগান দুটি। আইনানি হলো আইন শব্দের দ্বিবচন, আইন মানে ঝরনা। তাজরিয়ান বর্তমান কালের দ্বিবচন ক্রিয়া: দুটি বয়ে চলে। ছবিটা তাই চলমান পানির। মুয়াসসার সবচেয়ে সরল ব্যাখ্যা দেয়: এই দুই বাগানে আছে পানির দুটি ঝরনা, যা বাগান দুটির ভেতর দিয়ে বয়ে যায়, খিলালাহুমা। তাবারীর মন্তব্যেও প্রায় একই শব্দ। তারপর তিনিও, আয়াতের মতোই, সোজা চলে যান সেই প্রশ্নে।"
          },
          {
            "en": "The two translations used here read the count differently. The English keeps the Arabic's own shape: in both of them are two springs. The Bengali says there are two springs in each garden, which would make four. The glosses of al-Muyassar and at-Tabari speak of two springs in the two gardens, and none of the commentaries fetched for this verse gives each garden two springs of its own. The Bengali has made a choice the Arabic words leave open, and a reader should know where the verse ends and the rendering begins.",
            "bn": "সংখ্যাটা এখানে ব্যবহৃত দুই অনুবাদ দুইভাবে পড়েছে। ইংরেজি অনুবাদ আরবির গড়নটাই রেখেছে: দুটির মধ্যেই আছে দুটি ঝরনা। বাংলা অনুবাদ বলছে, দু’বাগানেই আছে দু’টো করে ঝর্ণা, অর্থাৎ মোট চারটি। মুয়াসসার আর তাবারীর ব্যাখ্যায় আছে দুই বাগানে দুটি ঝরনার কথা। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই প্রতিটি বাগানকে আলাদা দুটি ঝরনা দেয়নি। আরবি শব্দ যে প্রশ্ন খোলা রেখেছে, বাংলা অনুবাদ সেখানে একটা দিক বেছে নিয়েছে। আয়াত কোথায় শেষ আর অনুবাদ কোথায় শুরু, পাঠকের তা জানা থাকা ভালো।"
          },
          {
            "en": "Much of what the commentators say on this verse has already been set out in the article on 55:66, which compares these flowing springs with the gushing springs of the second pair. Ibn Kathir's gloss, the names given to the two springs, a reading of one spring in each garden, a saying of Abu Bakr al-Warraq, and the question of which verb ranks higher are all discussed there and are not repeated here. This article turns to what remains in the commentaries: three further readings, and a set of reports that need careful handling.",
            "bn": "এ আয়াত নিয়ে তাফসীরকারদের অনেক কথা আগেই ৫৫:৬৬ আয়াতের প্রবন্ধে এসেছে। সেখানে এই বয়ে চলা ঝরনার সঙ্গে দ্বিতীয় জোড়া বাগানের উথলে ওঠা ঝরনার তুলনা করা হয়েছে। ইবন কাসীরের ব্যাখ্যা, ঝরনা দুটির নাম, প্রতিটি বাগানে একটি করে ঝরনা থাকার ব্যাখ্যা, আবু বকর ওয়াররাকের একটি কথা, আর কোন ক্রিয়াটি বেশি জোরালো সেই প্রশ্ন, সবই সেখানে আলোচিত। এখানে সেগুলোর পুনরাবৃত্তি হবে না। এ প্রবন্ধ তাফসীরের বাকি অংশের দিকে যাবে: আরও তিনটি ব্যাখ্যা, আর কিছু বর্ণনা যেগুলো সাবধানে ধরতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Water, or Water and Wine",
          "bn": "পানি, নাকি পানি ও শরাব"
        },
        "p": [
          {
            "en": "One report gives the two springs different contents. Ibn Kathir, al-Qurtubi and al-Baghawi all record it from a narrator they name only as Atiyya: one of them is of water ghayr asin, and the other of wine, ladhdhatin li-sh-sharibin, delicious to those who drink. The three give the saying in the same words and add nothing to it. Ghayr asin describes water that does not go stale; the abridged English Ibn Kathir renders it non-standing water. Both phrases are the Qur'an's own wording, found at 47:15.",
            "bn": "একটি বর্ণনা ঝরনা দুটিতে দুই রকম জিনিসের কথা বলে। ইবন কাসীর, কুরতুবী আর বাগাভী তিনজনই এটি এনেছেন এমন এক বর্ণনাকারী থেকে, যাঁকে তাঁরা শুধু আতিয়্যা নামে উল্লেখ করেন। তাঁর কথা: একটি ঝরনা গাইরি আসিন পানির, অন্যটি শরাবের, লাযযাতিল লিশ-শারিবীন, পানকারীদের জন্য সুস্বাদু। তিনজনই কথাটি একই শব্দে এনেছেন, নিজেরা কিছু যোগ করেননি। গাইরি আসিন মানে এমন পানি যা বাসি হয় না। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ একে বলেছে নন-স্ট্যান্ডিং ওয়াটার, অর্থাৎ যে পানি জমে থাকে না। দুটি কথাই কুরআনের নিজের শব্দ, পাওয়া যায় ৪৭:১৫ আয়াতে।"
          },
          {
            "en": "Beside this stand the glosses that speak only of water. At-Tabari calls them ayna ma', two springs of water, and al-Muyassar likewise says two springs min al-ma', of water. Neither mentions Atiyya's report, and none of the texts consulted weighs the two readings against each other. A reader is therefore left with both: two springs of water, and one spring of water beside one of wine. This article leaves them side by side. The verse itself names springs that flow, and says nothing of what they carry.",
            "bn": "এর পাশেই আছে সেই ব্যাখ্যাগুলো, যেখানে শুধু পানির কথা। তাবারী বলেন আইনা মা, পানির দুটি ঝরনা। মুয়াসসারও বলে মিনাল মা, পানির দুটি ঝরনা। এঁদের কেউ আতিয়্যার বর্ণনার উল্লেখ করেননি। আর যে লেখাগুলো দেখা হয়েছে, তার কোনোটিই দুই ব্যাখ্যাকে পাল্লায় তুলে মাপেনি। পাঠকের সামনে তাই দুটিই থাকে: দুটিই পানির ঝরনা, অথবা একটি পানির আর একটি শরাবের। এ প্রবন্ধ দুটিকে পাশাপাশিই রেখে দিচ্ছে। আয়াত নিজে শুধু বয়ে চলা ঝরনার কথা বলে, তাতে কী বয়ে যায় তা বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Flowing With Increase and Honour",
          "bn": "বাড়তি দান আর সম্মান নিয়ে"
        },
        "p": [
          {
            "en": "A second line of reports turns from what the springs contain to what their flowing means. Al-Qurtubi gives it from Ibn Abbas (RA): they flow with water, bi-z-ziyada wa-l-karama, with increase and honour from Allah the Exalted upon the people of the Garden. Al-Baghawi gives the same report from Ibn Abbas (RA) in a shorter form: with honour and increase upon the people of the Garden. His wording does not mention water, and it puts honour before increase. Neither commentator gives a chain for it.",
            "bn": "দ্বিতীয় এক ধারার বর্ণনা ঝরনার ভেতরে কী আছে সে প্রশ্ন ছেড়ে তাকায় তার বয়ে চলার অর্থের দিকে। কুরতুবী এটি এনেছেন ইবন আব্বাস (রাঃ) থেকে: ঝরনা দুটি পানি নিয়ে বয়ে চলে, বিয-যিয়াদাতি ওয়াল-কারামা, জান্নাতবাসীদের প্রতি মহান আল্লাহর পক্ষ থেকে বাড়তি দান আর সম্মান নিয়ে। বাগাভীও ইবন আব্বাস (রাঃ) থেকে একই কথা এনেছেন, তবে ছোট করে: জান্নাতবাসীদের প্রতি সম্মান আর বাড়তি দান নিয়ে। তাঁর ভাষ্যে পানির উল্লেখ নেই, আর সম্মানের কথা আগে, বাড়তির কথা পরে। দুজনের কেউই এর সনদ উল্লেখ করেননি।"
          },
          {
            "en": "On this reading the springs are more than a way of watering a garden. Their flowing is itself a sign of honour from Allah to those He has received. The report does not say what the increase consists of, and this article will not supply a meaning the report does not give. It is enough to see the direction of the reading: a Companion, as two commentators relay him, heard three words about water and understood them as speech about Allah's generosity towards the people of the Garden.",
            "bn": "এ ব্যাখ্যায় ঝরনা শুধু বাগানে পানি দেওয়ার উপায় নয়। যাঁদের আল্লাহ গ্রহণ করে নিয়েছেন, তাঁদের প্রতি তাঁর দেওয়া সম্মানের চিহ্নই হলো এই বয়ে চলা। বাড়তি দানটা কী, বর্ণনায় তা বলা নেই। বর্ণনা যে অর্থ দেয়নি, এ প্রবন্ধ নিজে থেকে তা জুড়ে দেবে না। ব্যাখ্যাটা কোন দিকে যাচ্ছে, সেটুকু দেখাই যথেষ্ট। দুই তাফসীরকারের বর্ণনামতে, একজন সাহাবী পানি নিয়ে তিনটি শব্দ শুনে তাতে বুঝেছেন জান্নাতবাসীদের প্রতি আল্লাহর উদারতার কথা।"
          },
          {
            "en": "Al-Qurtubi's short passage in fact carries three separate sayings from Ibn Abbas (RA). The first is this one, increase and honour. The second he gives from Ibn Abbas (RA) and al-Hasan together: the springs flow with al-ma' az-zulal, clear, sweet water, followed by the names of the two springs. Al-Baghawi has the same zulal wording from al-Hasan alone. The third saying is a longer description, taken up below. Al-Qurtubi sets the three side by side and does not choose among them.",
            "bn": "কুরতুবীর ছোট্ট আলোচনায় আসলে ইবন আব্বাস (রাঃ)-এর তিনটি আলাদা কথা আছে। প্রথমটি এই বাড়তি দান আর সম্মানের কথা। দ্বিতীয়টি তিনি এনেছেন ইবন আব্বাস (রাঃ) ও হাসান দুজনের নামে: ঝরনা দুটি বয়ে চলে আল-মাউয যুলাল নিয়ে, অর্থাৎ স্বচ্ছ মিঠা পানি নিয়ে। এরপর আসে ঝরনা দুটির নাম। বাগাভী যুলাল শব্দটি এনেছেন শুধু হাসানের নামে। তৃতীয় কথাটি একটি দীর্ঘ বর্ণনা, যা নিচে আসছে। কুরতুবী তিনটি কথাই পাশাপাশি রেখেছেন, কোনোটিকে বেছে নেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Sayings Left Without a Chain",
          "bn": "সনদহীন কিছু কথা"
        },
        "p": [
          {
            "en": "The third saying al-Qurtubi relays from Ibn Abbas (RA) is the longest. It compares the two springs with those of this world, many times over, and then describes their pebbles, their soil, their mud and their banks in terms of precious stones and perfumes. Al-Qurtubi gives no chain for it, and neither al-Baghawi nor Ibn Kathir has it in the passages consulted. After it he places Atiyya's report, and then an unnamed line, introduced with qila, it is said, about where the two springs flow from.",
            "bn": "কুরতুবী ইবন আব্বাস (রাঃ) থেকে যে তৃতীয় কথাটি এনেছেন, সেটাই সবচেয়ে লম্বা। তাতে ঝরনা দুটিকে দুনিয়ার ঝরনার সঙ্গে তুলনা করা হয়েছে, বহু গুণ বড় বলে। তারপর তাদের নুড়ি, মাটি, কাদা আর দুই পাড়ের বর্ণনা এসেছে দামি পাথর আর সুগন্ধির ভাষায়। কুরতুবী এর কোনো সনদ দেননি। যে অংশগুলো দেখা হয়েছে, তাতে বাগাভী বা ইবন কাসীরের কাছেও এটি নেই। এর পরে কুরতুবী রেখেছেন আতিয়্যার বর্ণনা। তারপর কায়লা, অর্থাৎ বলা হয়, শব্দ দিয়ে শুরু হওয়া একটি নামহীন কথা, ঝরনা দুটি কোথা থেকে বের হয় সে বিষয়ে।"
          },
          {
            "en": "This article records that these sayings exist and builds nothing on them. Without a chain a reader cannot see how the long description reached al-Qurtubi, and an unnamed qila gives even less to check. What the commentaries consulted share is much smaller: two springs, flowing, in the two gardens. Paradise is among the things Allah has kept unseen, and a description of it is safest where it keeps to what the sources actually say, without adding colour or measure of its own.",
            "bn": "এসব কথা যে আছে, এ প্রবন্ধ শুধু সেটুকু জানিয়ে রাখছে, এর উপর কিছু দাঁড় করাচ্ছে না। সনদ না থাকায় পাঠক দেখতে পান না দীর্ঘ বর্ণনাটি কুরতুবীর কাছে কীভাবে পৌঁছেছে। আর নামহীন কায়লা কথায় যাচাই করার মতো কিছু আরও কম। যে তাফসীরগুলো দেখা হয়েছে, সবগুলোতে যা মিলে, তা অনেক ছোট: দুই বাগানে দুটি ঝরনা, বয়ে চলা। জান্নাত সেই জিনিসগুলোর একটি, যা আল্লাহ অদৃশ্য রেখেছেন। তার বর্ণনা সবচেয়ে নিরাপদ থাকে যখন তা সূত্রের কথাতেই থেমে থাকে, নিজে থেকে কোনো রং বা মাপ জুড়ে দেয় না।"
          },
          {
            "en": "No commentary consulted here attaches a hadith of the Prophet ﷺ to this verse, and none gives a cause of revelation for it. Ibn Kathir does quote a narration about gardens of silver and of gold over this group of verses, but it is given on 55:46 and is discussed in the article on that verse. Every reading set out above is the saying of a Companion or of a later scholar, and none of it should be read as a saying of the Prophet ﷺ.",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি, আর কোনোটিই এর নাযিলের কোনো প্রেক্ষাপট দেয়নি। এই আয়াতগুচ্ছের আলোচনায় ইবন কাসীর রুপা আর সোনার বাগান নিয়ে একটি বর্ণনা এনেছেন ঠিকই, তবে তা ৫৫:৪৬ আয়াতের অধীনে, আর ওই আয়াতের প্রবন্ধে তা আলোচিত হয়েছে। ওপরে যত ব্যাখ্যা এসেছে, সবই কোনো সাহাবী বা পরবর্তী কোনো আলিমের কথা। এর কোনোটিকেই নবী ﷺ-এর কথা বলে পড়া ঠিক হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Made to Flow Where They Wish",
          "bn": "যেদিকে চান সেদিকে বয়"
        },
        "p": [
          {
            "en": "As-Sa'di's comment is a single clause, and it says something none of the others says. In those two gardens are two flowing springs, he writes, yufajjirunaha ala ma yuriduna wa-yashtahun: they make them burst forth according to what they want and desire. The subject of the verb is the people of the Garden. The springs are not only described as running; they run at the wish of those who live beside them. The verb he uses, yufajjirunaha, is the one the Qur'an uses of a spring at 76:6.",
            "bn": "সা’দীর মন্তব্য মাত্র এক বাক্যের, আর তাতে এমন একটা কথা আছে যা আর কেউ বলেননি। তিনি লেখেন, ওই দুই বাগানে আছে দুটি বয়ে চলা ঝরনা, ইউফাজ্জিরূনাহা আলা মা ইউরীদূনা ওয়া ইয়াশতাহূন: তারা যেমন চায় আর যেমন মন চায়, সেভাবে ঝরনাগুলোকে প্রবাহিত করে। ক্রিয়ার কর্তা জান্নাতবাসীরা। ঝরনা কেবল বয়েই চলে না, বয় পাশে যাঁরা থাকেন তাঁদের ইচ্ছা মেনে। তিনি যে ক্রিয়াটি ব্যবহার করেছেন, ইউফাজ্জিরূনাহা, কুরআন ঠিক এ শব্দটিই একটি ঝরনা সম্পর্কে ব্যবহার করেছে ৭৬:৬ আয়াতে।"
          },
          {
            "en": "Taken together, the glosses look at the springs from different sides. In al-Muyassar and at-Tabari the water runs through the gardens, and the attention rests on the place. In the report from Ibn Abbas (RA) the water comes as honour, and the attention rests on the Giver. In as-Sa'di it answers the wishes of the people, and the attention rests on those received. These three need not compete. Each fixes on a different part of the same three words, and none claims to say everything the verse holds.",
            "bn": "সবগুলো ব্যাখ্যা একসঙ্গে রাখলে দেখা যায়, প্রত্যেকে ঝরনাকে দেখছেন ভিন্ন ভিন্ন দিক থেকে। মুয়াসসার আর তাবারীর কাছে পানি বয়ে যায় বাগানের ভেতর দিয়ে, নজর সেখানে জায়গার দিকে। ইবন আব্বাস (রাঃ)-এর বর্ণনায় পানি আসে সম্মান হয়ে, নজর দাতার দিকে। সা’দীর কাছে পানি সাড়া দেয় জান্নাতবাসীদের ইচ্ছায়, নজর তাঁদের দিকে যাঁদের গ্রহণ করা হয়েছে। এই তিনটি ব্যাখ্যার মধ্যে বিরোধ থাকার দরকার নেই। প্রত্যেকটি একই তিন শব্দের আলাদা একটা দিক ধরে রেখেছে, আর কোনোটিই দাবি করে না যে আয়াতের সব কথা সে বলে ফেলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Assent Before Tasting",
          "bn": "স্বাদ পাওয়ার আগেই স্বীকার"
        },
        "p": [
          {
            "en": "The refrain at 55:51 is a sentence the listener has heard many times by now, but what it follows has changed. Earlier in the surah it came after gifts of this world, the earth and its grain, the two seas, and after warnings of the Fire. Here it comes after water in a garden no one has yet seen. The question asks the listener to deny none of it before he has tasted any of it. To accept the springs of the Garden is to accept a report, on trust in the One who gives it.",
            "bn": "৫৫:৫১ আয়াতের প্রশ্নটি শ্রোতা এতক্ষণে বহুবার শুনেছেন, তবে কীসের পরে তা আসছে, সেটা বদলে গেছে। সূরার শুরুর দিকে প্রশ্নটি এসেছিল দুনিয়ার দানের পরে, যেমন জমিন আর তার শস্য, দুই সাগর। এসেছিল জাহান্নামের সতর্কবাণীর পরেও। এখানে তা আসছে এমন এক বাগানের পানির পরে, যা আজও কেউ দেখেনি। প্রশ্নটি চায়, শ্রোতা এর কিছুই অস্বীকার করবেন না, যদিও এর কিছুরই স্বাদ তিনি এখনো পাননি। জান্নাতের ঝরনা মেনে নেওয়া মানে একটা খবর মেনে নেওয়া, খবরদাতার উপর ভরসা করে।"
          },
          {
            "en": "That trust is not asked of a stranger to water. The listener already lives by water he did not make. It rises in wells and falls from the sky, and he drinks it every day without asking where it came from. A person who has noticed the water of this world, and thanked Allah for it, already knows something of how to receive the promise of water in the next. The refrain joins the two: the One who gives this water is the One who promises those springs, and He asks the same question about both.",
            "bn": "এ ভরসা এমন কারও কাছে চাওয়া হচ্ছে না, যে পানি চেনে না। শ্রোতা তো এমনিতেই বেঁচে আছেন এমন পানিতে, যা তিনি নিজে বানাননি। সে পানি কুয়ায় উঠে আসে, আকাশ থেকে ঝরে, আর তিনি রোজ তা পান করেন, কোথা থেকে এল তা না ভেবেই। দুনিয়ার পানিকে যিনি খেয়াল করেছেন, আর তার জন্য আল্লাহর শুকরিয়া আদায় করেছেন, আখিরাতের পানির প্রতিশ্রুতি কীভাবে গ্রহণ করতে হয়, তা তিনি কিছুটা জানেন। প্রশ্নটি এই দুই পানিকে জুড়ে দেয়। যিনি এ পানি দেন, তিনিই ওই ঝরনার প্রতিশ্রুতি দেন, আর দুটো নিয়েই তিনি একই প্রশ্ন করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Way to Those Springs",
          "bn": "ওই ঝরনার পথ"
        },
        "p": [
          {
            "en": "The springs of 55:50 are not offered to everyone who hears of them. They belong to the gardens promised at 55:46 to the one who fears the standing before his Lord. The commentaries on this verse add no further condition, and they need not; the condition was set four verses earlier. Whatever a reader concludes about the springs, water alone or water and wine, honour and increase, flowing where their owners wish, the way to them is the same, and it begins in this life.",
            "bn": "৫৫:৫০ আয়াতের ঝরনা সবার জন্য নয়, যে-ই এর কথা শুনুক। এগুলো সেই বাগানের, যার প্রতিশ্রুতি ৫৫:৪৬ আয়াতে দেওয়া হয়েছে রবের সামনে দাঁড়ানোর ভয় যে রাখে তাকে। এ আয়াতের তাফসীরে নতুন কোনো শর্ত যোগ হয়নি, আর হওয়ার দরকারও নেই, শর্ত তো চারটি আয়াত আগেই বলা হয়ে গেছে। ঝরনা নিয়ে পাঠক যে ব্যাখ্যাই নিন, শুধু পানি হোক বা পানি আর শরাব, সম্মান আর বাড়তি দান হোক বা মালিকের ইচ্ছামতো বয়ে চলা, সেখানে পৌঁছানোর পথ একটাই। আর সে পথ শুরু হয় এই দুনিয়াতেই।"
          },
          {
            "en": "The verse also sets a limit on the reader. It describes what Allah has prepared; it does not say which living person will be given it, and it licenses no one to say of another Muslim that these springs are, or are not, his. What it gives each reader is a question about himself. Do I live as one who expects to stand before his Lord? And when water reaches me today, in a glass or in the rain, do I count it among the favours the refrain will not let me deny?",
            "bn": "আয়াতটি পাঠকের জন্য একটা সীমাও টেনে দেয়। আল্লাহ কী প্রস্তুত রেখেছেন, আয়াত তার বর্ণনা দেয়। কিন্তু কোন জীবিত মানুষ তা পাবে, সেটা বলে না। অন্য কোনো মুসলিম সম্পর্কে এ ঝরনা তার, বা তার নয়, এমন কথা বলার অনুমতিও কাউকে দেয় না। প্রত্যেক পাঠককে আয়াত দেয় নিজের সম্পর্কে একটা প্রশ্ন। রবের সামনে দাঁড়াতে হবে, এ কথা মাথায় রেখে কি আমি বাঁচি? আর আজ গ্লাসে বা বৃষ্টিতে যে পানি আমার কাছে পৌঁছাল, তাকে কি আমি সেই নিয়ামতগুলোর মধ্যে গুনি, যেগুলো অস্বীকার করার সুযোগ প্রশ্নটি আমাকে দেয় না?"
          }
        ]
      }
    ]
  },
  "55:52": {
    "sections": [
      {
        "h": {
          "en": "Fruit After Branches and Springs",
          "bn": "ডালপালা ও ঝর্ণার পরে ফল"
        },
        "p": [
          {
            "en": "Fihima min kulli fakihatin zawjan: in both of them, of every fruit, two kinds. It is five Arabic words, and the first and the last are duals, as the description of the first pair of gardens has been since 55:46. The verse follows the spreading branches of 55:48 and the two flowing springs of 55:50, and it comes before the couches and the low-hanging fruit of 55:54. Ibn Kathir, in the abridged English that treats 55:46 to 55:53 together, joins the steps into one picture: branches that bear every ripened fruit, springs that water those trees, then the fruit itself.",
            "bn": "ফীহিমা মিন কুল্লি ফাকিহাতিন যাওজান: দুই বাগানেই আছে প্রত্যেক ফলের দুই রকম। আরবিতে পাঁচটি শব্দ, প্রথম আর শেষ শব্দ দ্বিবচন। ৫৫:৪৬ থেকে প্রথম জোড়া বাগানের বর্ণনা এভাবেই চলছে। আয়াতটি আসে ৫৫:৪৮ আয়াতের ছড়ানো ডালপালা আর ৫৫:৫০ আয়াতের দুই প্রবহমান ঝর্ণার পরে, আর ৫৫:৫৪ আয়াতের শয্যা ও নুয়ে থাকা ফলের আগে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৫৫:৪৬ থেকে ৫৫:৫৩ একসঙ্গে আলোচনা করে, আর ধাপগুলো জুড়ে একটি ছবি বানায়। ডালপালায় ঝোলে সব রকম পাকা ফল, ঝর্ণা সেই গাছগুলোয় পানি দেয়, তারপর আসে ফল নিজেই।"
          },
          {
            "en": "Each commentator reads min kulli fakiha as the whole range of fruit. At-Tabari says: in both of them, of every kind of fruit, two sorts. Al-Muyassar says: in these two gardens, of every kind of fruits, two varieties. As-Sa'di says: of all the varieties of fruit. Ibn Kathir widens it in his own words: of all the kinds of fruit, those they know and better than those they know. The verse names no single fruit, no colour and no measure. It gives a scope, every fruit, and a count, two, and leaves the rest open. That open space is where the commentators begin.",
            "bn": "মিন কুল্লি ফাকিহা বলতে প্রত্যেক তাফসীরকার ফলের পুরো পরিসর বোঝেন। তাবারী বলেন: দুই বাগানেই প্রত্যেক জাতের ফলের দুই রকম। মুয়াসসার বলে: এই দুই বাগানে প্রত্যেক জাতের ফলের দুই প্রকার। সা'দী বলেন: সব প্রকারের ফল থেকে। ইবন কাসীর নিজের ভাষায় পরিসরটা আরও বাড়িয়ে দেন: সব জাতের ফল, যা তারা চেনে আর যা তাদের চেনা ফলের চেয়েও উত্তম। আয়াত কোনো একটি ফলের নাম বলে না, রং বা পরিমাণও না। শুধু একটা পরিসর দেয়, প্রত্যেক ফল, আর একটা সংখ্যা, দুই। বাকিটা খোলা থাকে, আর তাফসীরকারদের কাজ শুরু হয় সেখান থেকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Sorts, Each Its Own",
          "bn": "দুই জাত, প্রত্যেকটি আলাদা"
        },
        "p": [
          {
            "en": "The plainest reading takes zawjan as two kinds. At-Tabari's word for it is darban, two sorts, and al-Muyassar's is sinfan, two varieties. Al-Baghawi joins two words, sinfan wa naw'an, two varieties and two kinds. None of these three says how the two differ. They give the count and the category and stop, as the verse itself does, before the refrain. Both translations used here take the same line: the English has two kinds, and the Bengali likewise speaks of two types of every fruit. The other readings below are what the commentators add beyond that.",
            "bn": "সবচেয়ে সোজা পাঠে যাওজান মানে দুই রকম। তাবারীর শব্দ দারবান, দুই ধরন। মুয়াসসারের শব্দ সিনফান, দুই প্রকার। বাগাভী দুটি শব্দ পাশাপাশি রাখেন, সিনফান ওয়া নাও‘আন, দুই প্রকার ও দুই জাত। দুটির মধ্যে পার্থক্যটা কী, এ তিনজনের কেউ বলেন না। সংখ্যা আর শ্রেণি জানিয়েই তাঁরা থামেন, যেমন আয়াতও থেমে যায় পরের প্রশ্নের আগে। এখানে ব্যবহৃত দুই অনুবাদও একই পথে গেছে। ইংরেজিতে আছে দুই রকম, আর বাংলায় প্রত্যেক ফলের দু'টি প্রকার। নিচের অন্য পাঠগুলো এর বাইরে তাফসীরকারদের যোগ করা কথা।"
          },
          {
            "en": "As-Sa'di says what makes the two kinds two. Every kind, he writes, has a pleasure and a colour that the other kind does not have. On his reading the doubling is not repetition: the second kind is no spare copy of the first but a different delight. Al-Qurtubi adds a note of another sort. He glosses zawjan as two kinds and then says that both of them are sweet and give pleasure. As-Sa'di stresses what separates the pair; al-Qurtubi stresses what they share. The two remarks do not contradict each other, but they look at the pair from opposite sides.",
            "bn": "দুই রকমকে কোন জিনিস দুই বানায়, সা'দী তা বলে দেন। তাঁর ভাষায়, প্রত্যেক প্রকারের নিজস্ব স্বাদ আর রং আছে, যা অন্য প্রকারে নেই। তাঁর পাঠে দ্বিগুণ হওয়া মানে একই জিনিস আবার আসা নয়। দ্বিতীয় প্রকার প্রথমটির বাড়তি নকল নয়, বরং ভিন্ন এক আনন্দ। কুরতুবী অন্য ধরনের একটা কথা যোগ করেন। যাওজানের অর্থ দুই প্রকার বলে তিনি জানান, দুটিই মিষ্টি, দুটিই উপভোগ করা হয়। সা'দী জোর দেন দুটির পার্থক্যে, কুরতুবী জোর দেন দুটির মিলে। কথা দুটি পরস্পরবিরোধী নয়, তবে জোড়াটাকে দেখে দুই বিপরীত দিক থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fresh, Dried, or Unknown",
          "bn": "তাজা, শুকনো, না অচেনা"
        },
        "p": [
          {
            "en": "A second reading names the two. Al-Qurtubi reports it with qila, it is said: two sorts, fresh and dry, and this one does not fall short of that one in excellence and goodness. Al-Baghawi reports it with the same qila: in both gardens, of everything that is enjoyed as fruit, two sorts, fresh and dry. Neither names who held this view, and neither prefers it to the first. The clause in al-Qurtubi about neither falling short carries the point. On this reading the dried kind is not a leftover kept for when the fresh is gone; it stands level with the fresh.",
            "bn": "দ্বিতীয় এক পাঠে দুটির নাম বলা আছে। কুরতুবী কীলা, অর্থাৎ বলা হয়, দিয়ে মতটি আনেন: দুই ধরন, তাজা আর শুকনো, আর মর্যাদা ও উৎকর্ষে একটি অন্যটির চেয়ে কম নয়। বাগাভীও একই কীলা দিয়ে আনেন: দুই বাগানে ফল হিসেবে যা কিছু উপভোগ করা হয়, তার প্রত্যেকটির দুই ধরন, তাজা আর শুকনো। মতটা কার, দুজনের কেউ বলেন না। প্রথম পাঠের উপর একে প্রাধান্যও দেন না। কুরতুবীর 'কম নয়' কথাটাতেই আসল বক্তব্য। এ পাঠে শুকনো ফল তাজা ফুরিয়ে গেলে কাজে লাগার মতো উচ্ছিষ্ট নয়, সে তাজার সমান মর্যাদায় দাঁড়িয়ে।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing Mazhari, gives this reading too: one kind dried and the other fresh. Then it offers another: one kind will be of normal taste, and the other of some extraordinary flavour. Ma'arif sets the two side by side with may and could and does not choose between them. So the commentaries fetched for this verse carry three ways of naming the pair: two distinct kinds, fresh and dried, and familiar and extraordinary. Each of them fits the verse's words as these commentators read them, and this article leaves them as the commentators left them, open.",
            "bn": "মাআরিফুল কুরআন মাযহারীর বরাতে এ পাঠটিও দেয়: একটি প্রকার শুকনো, অন্যটি তাজা। তারপর আরেকটি সম্ভাবনা তোলে: এক প্রকার হবে চেনা স্বাদের, অন্যটি অসাধারণ কোনো স্বাদের। মাআরিফ দুটিকে 'হতে পারে' বলে পাশাপাশি রাখে, কোনোটি বেছে নেয় না। ফলে এ আয়াতের জন্য সংগ্রহ করা তাফসীরে জোড়াটির নাম দেওয়ার তিনটি পথ পাওয়া যায়: দুই আলাদা জাত, তাজা আর শুকনো, এবং চেনা আর অসাধারণ। এই তাফসীরকারদের পাঠে প্রতিটিই আয়াতের শব্দের সঙ্গে খাপ খায়। এই প্রবন্ধও সেগুলো খোলা রাখছে, যেমন তাঁরা রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "One Kind There, Two Here",
          "bn": "ওখানে এক প্রকার, এখানে দুই"
        },
        "p": [
          {
            "en": "Al-Qurtubi records one more view, again with qila, that reads the verse as a comparison. On this view the verse is meant to rank these two gardens above the two below them, the pair described from 55:62. Here the springs flow, tajriyan; there, in 55:66, they gush, and gushing is less than flowing. So it is as if the verse said: in those gardens, of every fruit, one kind; and in these, of every fruit, two kinds. The ranking is drawn from the difference in wording between the two descriptions, not from any report.",
            "bn": "কুরতুবী আরও একটি মত আনেন, এবারও কীলা দিয়ে, যা আয়াতটিকে তুলনা হিসেবে পড়ে। এ মতে আয়াতের উদ্দেশ্য এই দুই বাগানকে নিচের দুই বাগানের উপরে স্থান দেওয়া, যাদের বর্ণনা শুরু ৫৫:৬২ থেকে। এখানে ঝর্ণা প্রবাহিত, তাজরিয়ান। ওখানে, ৫৫:৬৬ আয়াতে, ঝর্ণা উথলে ওঠে, আর উথলে ওঠা প্রবাহিত হওয়ার চেয়ে নিচের স্তরের। তাই আয়াত যেন বলছে: ওই বাগানগুলোয় প্রত্যেক ফলের এক প্রকার, আর এগুলোয় প্রত্যেক ফলের দুই প্রকার। এই ক্রম টানা হয়েছে দুই বর্ণনার শব্দের পার্থক্য থেকে, কোনো বর্ণনা থেকে নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an makes a related observation from the other end. Here the verse says of every fruit, which it takes to mean that the first two gardens hold all kinds; verse 68, on the second pair, simply says fruit. The comparison of the two fruit verses is set out in the article on 55:68, and the comparison of the springs in the article on 55:66, so neither is retold here. It is enough to note that this reading treats zawjan as a measure of rank, while the others treat it as a description of variety. The commentators record it without deciding.",
            "bn": "মাআরিফুল কুরআন অন্য প্রান্ত থেকে কাছাকাছি একটা পর্যবেক্ষণ দেয়। এখানে আয়াত বলছে প্রত্যেক ফলের, যার অর্থ মাআরিফের মতে প্রথম দুই বাগানে সব রকম ফল আছে। আর দ্বিতীয় জোড়া নিয়ে ৬৮ নম্বর আয়াত শুধু বলে ফল। দুই ফলের আয়াতের তুলনা আছে ৫৫:৬৮ আয়াতের প্রবন্ধে, আর ঝর্ণার তুলনা ৫৫:৬৬ আয়াতের প্রবন্ধে। তাই এখানে সেগুলো আবার বলা হচ্ছে না। এটুকু খেয়াল রাখাই যথেষ্ট যে এ পাঠ যাওজানকে মর্যাদার মাপকাঠি হিসেবে দেখে, আর অন্য পাঠগুলো দেখে বৈচিত্র্যের বর্ণনা হিসেবে। তাফসীরকারেরা মতটি উল্লেখ করেন, তবে মীমাংসা করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Known Fruit, and Better",
          "bn": "চেনা ফল, আর তার চেয়ে উত্তম"
        },
        "p": [
          {
            "en": "Ibn Kathir's gloss goes further than the count. Of all kinds of fruit, he says, those they know and better than those they know, and of what no eye has seen, no ear has heard, nor has occurred to any human heart. He weaves the last phrase into his own sentence without naming a collection. It is the wording of a hadith qudsi that al-Bukhari records in his Sahih (3244), and its Arabic matches Ibn Kathir's clause word for word. The narration is general, about all that is prepared in Paradise, and not attached to 55:52; its text is quoted whole in the reflection on 4:67.",
            "bn": "ইবন কাসীরের ব্যাখ্যা সংখ্যার চেয়ে আরও দূরে যায়। তিনি বলেন: সব জাতের ফল, যা তারা চেনে আর যা তাদের চেনা ফলের চেয়ে উত্তম, আর এমন জিনিস যা কোনো চোখ দেখেনি, কোনো কান শোনেনি, কোনো মানুষের মনে কখনো উদয় হয়নি। শেষ বাক্যাংশটা তিনি নিজের বাক্যে বুনে দেন, কোনো হাদীসগ্রন্থের নাম না নিয়ে। এটি এক হাদীসে কুদসীর ভাষা, যা বুখারী তাঁর সহীহ গ্রন্থে এনেছেন (৩২৪৪), আর এর আরবি ইবন কাসীরের বাক্যাংশের সঙ্গে হুবহু মেলে। বর্ণনাটি সাধারণ, জান্নাতে প্রস্তুত সবকিছু নিয়ে, ৫৫:৫২ আয়াতের সঙ্গে বিশেষভাবে যুক্ত নয়। এর পুরো ভাষ্য উদ্ধৃত আছে ৪:৬৭ আয়াতের আলোচনায়।"
          },
          {
            "en": "Ibn Kathir's gloss and the narration he echoes point the same way: the fruit of the verse takes in what can be named and what cannot. That keeps the readings of zawjan in proportion. Whether the two kinds are distinct sorts, fresh and dried, or familiar and extraordinary, each reading describes the pair with words drawn from this world. Ibn Kathir's own phrase, better than those they know, is a reminder that the words reach only so far. The commentators use what they have, and the narration says plainly that the rest has not entered any heart.",
            "bn": "ইবন কাসীরের ব্যাখ্যা আর বর্ণনাটি একই দিকে ইঙ্গিত করে: আয়াতের ফলের মধ্যে আছে যার নাম বলা যায় তা, আর যার নাম বলা যায় না তা-ও। এতে যাওজানের পাঠগুলো নিজের মাপে থাকে। দুই প্রকার আলাদা জাত হোক, তাজা আর শুকনো হোক, কিংবা চেনা আর অসাধারণ হোক, প্রতিটি পাঠ জোড়াটিকে বর্ণনা করে দুনিয়ার শব্দ দিয়ে। ইবন কাসীরের নিজের কথা, 'চেনা ফলের চেয়ে উত্তম', মনে করিয়ে দেয় শব্দের নাগাল কতটুকু। তাফসীরকারেরা হাতে যা আছে তা-ই ব্যবহার করেন, আর বর্ণনাটি স্পষ্ট বলে দেয়, বাকিটা কোনো মনে উদয় হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Even the Bitter Colocynth",
          "bn": "তেতো মাকাল ফলও"
        },
        "p": [
          {
            "en": "Three of the commentators bring in a saying of Ibn Abbas (RA). Ibn Kathir gives it with its chain: Ibrahim ibn al-Hakam ibn Aban, from his father, from 'Ikrima, from Ibn Abbas, who said that there is no fruit in this world, sweet or bitter, but it is in the Garden, even the colocynth. The colocynth, hanzal, is the saying's own example of the bitter. Ibn Kathir gives no grading for the chain, and the words are Ibn Abbas's own. They are not presented as the Prophet's ﷺ, and they should not be read as his.",
            "bn": "তিনজন তাফসীরকার ইবন আব্বাস (রাঃ)-এর একটি উক্তি আনেন। ইবন কাসীর তা সনদসহ দেন: ইবরাহীম ইবনুল হাকাম ইবন আবান, তাঁর পিতা থেকে, তিনি ইকরিমা থেকে, তিনি ইবন আব্বাস থেকে। ইবন আব্বাস বলেন, দুনিয়ায় মিষ্টি বা তেতো এমন কোনো ফল নেই যা জান্নাতে নেই, এমনকি মাকাল ফলও। মাকাল, আরবিতে হানযাল, তেতোর উদাহরণ হিসেবে উক্তিটি নিজেই এর নাম নেয়। ইবন কাসীর সনদটির কোনো মান উল্লেখ করেন না। কথাগুলো ইবন আব্বাসের নিজের, নবী ﷺ-এর বাণী হিসেবে আসেনি, আর সেভাবে পড়াও ঠিক নয়।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi relay the saying without a chain, and their wording differs in two places. Al-Qurtubi has tree, shajara, where the other two have fruit, thamara. And both of them end with a clause that Ibn Kathir's version lacks: except that it is sweet. In their version the bitter of this world is found in the Garden, but not as bitter. In Ibn Kathir's version the point is the reach of the list, which leaves out nothing, not even the fruit people avoid. None of the three uses the saying to decide what zawjan means.",
            "bn": "কুরতুবী আর বাগাভী উক্তিটি সনদ ছাড়া আনেন, আর তাঁদের ভাষা দুই জায়গায় আলাদা। অন্য দুজন যেখানে বলেন ফল, সামারা, কুরতুবী সেখানে বলেন গাছ, শাজারা। আর দুজনেই শেষে একটা কথা জোড়েন যা ইবন কাসীরের সংস্করণে নেই: তবে তা মিষ্টি। তাঁদের সংস্করণে দুনিয়ার তেতো জিনিস জান্নাতে আছে, কিন্তু তেতো হয়ে নয়। ইবন কাসীরের সংস্করণে মূল কথা তালিকার বিস্তার, যেখান থেকে কিছুই বাদ পড়ে না, মানুষ যে ফল এড়িয়ে চলে সেটাও না। তিনজনের কেউই উক্তিটি দিয়ে যাওজানের অর্থ নির্ধারণ করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Shared but the Names",
          "bn": "মিল শুধু নামে"
        },
        "p": [
          {
            "en": "Ibn Kathir then gives a second saying of Ibn Abbas (RA), this time without a chain: there is nothing in this world of what is in the Hereafter except the names. He explains it at once. Between the two, he says, there is a great distance and a clear difference in excellence. On this saying, the fruits of the Garden may carry the names of fruits people know, but the name is where the likeness ends. Ibn Kathir gives no grading for this saying either, and it too is Ibn Abbas's own word, not a narration from the Prophet ﷺ.",
            "bn": "এরপর ইবন কাসীর ইবন আব্বাস (রাঃ)-এর দ্বিতীয় একটি উক্তি আনেন, এবার সনদ ছাড়া: আখিরাতে যা আছে, তার কিছুই দুনিয়ায় নেই, নামগুলো ছাড়া। সঙ্গে সঙ্গে তিনি এর ব্যাখ্যাও দেন। তাঁর ভাষায়, দুটির মাঝে বিরাট দূরত্ব আর উৎকর্ষে স্পষ্ট ফারাক। এ উক্তি অনুযায়ী জান্নাতের ফল হয়তো মানুষের চেনা ফলের নামই বহন করবে, কিন্তু মিল সেই নামেই শেষ। এ উক্তিরও কোনো মান ইবন কাসীর উল্লেখ করেন না। এটিও ইবন আব্বাসের নিজের কথা, নবী ﷺ থেকে বর্ণিত কিছু নয়।"
          },
          {
            "en": "Ibn Kathir sets the two sayings one after the other, and they pull in different directions. The first says every fruit of this world is found there. The second says nothing there is what it is here, except in name. Read together, they guard against two mistakes: imagining that the Garden lacks what is loved here, and imagining that it is only this world prolonged. The verse speaks of fruit with a word people know, fakiha, and Ibn Kathir's explanation of the second saying is a reminder that the word may be all that the two worlds share.",
            "bn": "ইবন কাসীর উক্তি দুটি পরপর রাখেন, আর দুটি দুই দিকে টানে। প্রথমটি বলে, দুনিয়ার প্রত্যেক ফল সেখানে আছে। দ্বিতীয়টি বলে, নাম ছাড়া সেখানকার কোনো কিছুই এখানকার মতো নয়। একসঙ্গে পড়লে দুটি দুই ভুল থেকে বাঁচায়। এক ভুল হলো ভাবা যে দুনিয়ার প্রিয় জিনিস জান্নাতে নেই। আরেক ভুল হলো ভাবা যে জান্নাত এই দুনিয়ারই দীর্ঘ রূপ। আয়াত ফলের কথা বলে মানুষের চেনা একটি শব্দে, ফাকিহা। আর দ্বিতীয় উক্তির ব্যাখ্যায় ইবন কাসীর মনে করিয়ে দেন, দুই জগতের মধ্যে হয়তো এই শব্দটুকুই অভিন্ন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Question Over the Fruit",
          "bn": "ফলের পরে সেই প্রশ্ন"
        },
        "p": [
          {
            "en": "Then comes 55:53: so which of the favours of your Lord would you deny? At-Tabari glosses the refrain here in a way tied to this verse: which of the favours of your Lord, which He bestowed on the people of His obedience from that, do you deny? From that points back to the fruit. The question is put to both addressees of the surah, and Ibn Kathir, in the abridged English on 55:46, says the promise of these gardens is general, covering humans and jinn alike, and that those among the jinn who believe and have taqwa will enter Paradise.",
            "bn": "তারপর আসে ৫৫:৫৩: অতএব তোমাদের রবের কোন কোন নি‘মাতকে অস্বীকার করবে? তাবারী এখানে প্রশ্নটির এমন ব্যাখ্যা দেন যা এ আয়াতের সঙ্গে বাঁধা: তোমাদের রবের যে নি‘মাতগুলো তিনি এর মধ্য থেকে তাঁর আনুগত্যকারীদের দান করেছেন, তার কোনটিকে অস্বীকার করবে? 'এর মধ্য থেকে' কথাটা ফলের দিকেই ফিরে যায়। প্রশ্নটি সূরার দুই শ্রোতাকেই করা হয়। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৫৫:৪৬ আয়াতের আলোচনায় বলে, এ বাগানের ওয়াদা সাধারণ, মানুষ ও জ্বিন দুইয়ের জন্যই। জ্বিনদের মধ্যে যারা ঈমান আনে আর তাকওয়া রাখে, তারাও জান্নাতে যাবে।"
          },
          {
            "en": "At-Tabari's phrase, the people of His obedience, names who the fruit is for, and 55:46 has already named the path: the gardens are for whoever fears the standing before his Lord. Ibn Kathir, in the abridged English, describes that person as one who knows that the Hereafter is better and more lasting, so he does what his Lord commands and keeps away from what He forbids. The variety of fruit is not offered as a picture to linger over for its own sake. It is given as a reason to take that path now, while the path is still open.",
            "bn": "তাবারীর কথা, 'তাঁর আনুগত্যকারীরা', বলে দেয় ফল কাদের জন্য। আর পথের কথা ৫৫:৪৬ আয়াত আগেই বলে দিয়েছে: বাগান তার জন্য, যে রবের সামনে দাঁড়ানোকে ভয় করে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এমন একজন মানুষের বর্ণনা দেয় এভাবে: সে জানে আখিরাত উত্তম ও স্থায়ী, তাই রবের হুকুম পালন করে আর তাঁর নিষেধ থেকে দূরে থাকে। ফলের বৈচিত্র্য কেবল মনে মনে ছবি আঁকার জন্য দেওয়া হয়নি। এটা দেওয়া হয়েছে সেই পথে এখনই হাঁটার কারণ হিসেবে, যতক্ষণ পথ খোলা আছে।"
          },
          {
            "en": "For a reader at a table in this world, the verse also turns the eye to what is already given. Fresh and dried, familiar and new, each with its own taste and colour: the readings of zawjan reach for the very differences a person meets in a day's food. If those differences are counted as favours in the description of the Garden, they are favours worth noticing here. The refrain's question can be asked over an ordinary meal as well as over the promise of the next life, and an honest answer begins with thanks for what is on the plate.",
            "bn": "দুনিয়ার দস্তরখানে বসা পাঠকের চোখও আয়াতটি ফিরিয়ে দেয় যা আগেই দেওয়া হয়েছে তার দিকে। তাজা আর শুকনো, চেনা আর নতুন, প্রত্যেকটির নিজস্ব স্বাদ আর রং: যাওজানের পাঠগুলো সেই পার্থক্যগুলোই টেনে আনে, যা মানুষ রোজকার খাবারে দেখে। জান্নাতের বর্ণনায় এ পার্থক্যগুলো যদি নি‘মাত হিসেবে গোনা হয়, তবে এখানেও এগুলো খেয়াল করার মতো নি‘মাত। প্রশ্নটি আখিরাতের ওয়াদার সামনে যেমন করা যায়, সাধারণ এক বেলার খাবারের সামনেও তেমনি করা যায়। আর সৎ উত্তরের শুরু থালায় যা আছে তার জন্য শোকর দিয়ে।"
          }
        ]
      }
    ]
  },
  "55:54": {
    "sections": [
      {
        "h": {
          "en": "The Residents Come Into View",
          "bn": "এবার দেখা দেন অধিবাসীরা"
        },
        "p": [
          {
            "en": "Since 55:46 the surah has described two gardens promised to whoever fears the standing before his Lord: their spreading branches in 55:48, two flowing springs in 55:50, two kinds of every fruit in 55:52, each followed by the refrain. From 55:48 on, the description has dwelt on the gardens alone. This verse is the first to show the people in them, and it shows them at rest: muttaki'ina, reclining, on couches whose linings are of brocade, with the fruit of the two gardens hanging near.",
            "bn": "৫৫:৪৬ থেকে সূরাটি সেই দুই বাগানের বর্ণনা দিয়ে আসছে, যার ওয়াদা রবের সামনে দাঁড়ানোকে ভয় করা মানুষের জন্য। ৫৫:৪৮ আয়াতে তাদের ছড়ানো ডালপালা, ৫৫:৫০ আয়াতে দুটি বহমান ঝর্ণা, ৫৫:৫২ আয়াতে প্রতিটি ফলের দুই প্রকার। প্রতিটির পরে এসেছে সেই প্রশ্নবাক্য। ৫৫:৪৮ থেকে বর্ণনা ছিল শুধু বাগানেরই। এই আয়াতেই প্রথম বাগানের মানুষগুলো সামনে আসেন, আর আসেন বিশ্রামের অবস্থায়: মুত্তাকিঈনা, হেলান দিয়ে বসা, এমন শয্যায় যার আস্তর পুরু রেশমের। আর দুই বাগানের ফল ঝুলে আছে হাতের কাছে।"
          },
          {
            "en": "Who are the ones reclining? At-Tabari answers through the grammar. Muttaki'in is in the accusative as a hal, a description of state, drawn from the meaning of what came before: the passage reports that whoever feared the standing before his Lord is in bliss, enjoying himself in the two gardens, and the verse goes on to describe how he enjoys it. Al-Qurtubi also reads the word as a hal. So the reclining belongs to the same people promised in 55:46, which is where that promise and its condition are discussed.",
            "bn": "হেলান দিয়ে কারা বসে আছেন? তাবারী উত্তর দেন ব্যাকরণ দিয়ে। মুত্তাকিঈন শব্দটি হাল, অর্থাৎ অবস্থার বিবরণ, তাই এর শেষে নসব। তাঁর মতে এই হাল এসেছে আগের কথার অর্থ থেকে। আগের অংশ জানাচ্ছিল, যে রবের সামনে দাঁড়ানোকে ভয় করে সে আছে নি‘মাত আর আনন্দে, দুই বাগানে সুখ ভোগ করছে। আয়াতটি এবার বলছে, সে সুখ কেমন। কুরতুবীও শব্দটিকে হাল হিসেবে পড়েন। তাই হেলান দিয়ে বসা মানুষগুলো তাঁরাই, যাঁদের ওয়াদা দেওয়া হয়েছে ৫৫:৪৬ আয়াতে। সেই ওয়াদা আর তার শর্তের আলোচনা সেখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Lying Back or Sitting Easy",
          "bn": "শুয়ে, নাকি আরাম করে বসে"
        },
        "p": [
          {
            "en": "What posture is ittika'? Ibn Kathir says that here it means lying down, al-idtija', and adds under the words it is said that it means sitting cross-legged. As-Sa'di describes it as sitting in ease, settled and at rest, like kings sitting on their thrones. The two descriptions are not far apart: both picture a body that has nothing left to do and nowhere it has to go. The Muyassar keeps to the plain wording: reclining on couches lined with thick brocade, and the fruit of the two gardens near them.",
            "bn": "ইত্তিকা মানে কোন ভঙ্গি? ইবন কাসীর বলেন, এখানে এর অর্থ শুয়ে থাকা, আল-ইদতিজা। তারপর 'বলা হয়' কথাটি জুড়ে আনেন আরেকটি অর্থ: আসন করে বসা। সা'দী এর বর্ণনা দেন এভাবে: স্থির হয়ে, নিশ্চিন্তে, আরামে বসা, যেমন বাদশাহরা সিংহাসনে বসেন। দুই বর্ণনার দূরত্ব বেশি নয়। দুটিতেই এমন একজনের ছবি, যার আর কোনো কাজ বাকি নেই, কোথাও যাওয়ার তাড়াও নেই। মুয়াসসার আয়াতের সাদা অর্থেই থামে: পুরু রেশমের আস্তর দেওয়া শয্যায় হেলান দিয়ে বসা, আর দুই বাগানের ফল তাদের কাছে।"
          },
          {
            "en": "Furush is the plural of firash, a bed or spread, as al-Qurtubi and al-Baghawi both note. Al-Qurtubi records that Abu Haywah read it fursh, with the middle letter silent. The word is general: it names what one lies or sits on without fixing its shape. The verse spends no words on the frame of these couches, their height or their number. Its one detail is a surprising one, because it describes the part of the couch that nobody sees.",
            "bn": "ফুরুশ শব্দটি ফিরাশের বহুবচন, অর্থাৎ বিছানা বা শয্যা। কুরতুবী আর বাগাভী দুজনেই কথাটি উল্লেখ করেন। কুরতুবী আরও জানান, আবূ হাইওয়া শব্দটি পড়েছেন ফুরশ, মাঝের অক্ষরে সাকিন দিয়ে। শব্দটি সাধারণ। যার উপর শোয়া বা বসা হয় তাকেই বোঝায়, আকার নির্দিষ্ট করে না। এই শয্যার কাঠামো, উচ্চতা বা সংখ্যা নিয়ে আয়াত একটি শব্দও খরচ করে না। এর একমাত্র বিবরণটি বরং চমকে দেওয়ার মতো। কারণ সে বিবরণ শয্যার এমন অংশের, যা কেউ দেখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Brocade Beneath",
          "bn": "নিচের দিকেও রেশম"
        },
        "p": [
          {
            "en": "Bata'in is the plural of bitana, the lining. Al-Qurtubi and al-Baghawi define it as what lies under the zihara, the outer face; al-Baghawi cites az-Zajjaj that it is the side next to the ground. Istabraq is thick brocade. Ibn Kathir gives this from Ikrimah, ad-Dahhak and Qatadah, and at-Tabari says that among the Arabs istabraq meant brocade that was thick and coarse. He reports that Salim ibn Abdullah asked Yahya ibn Abi Ishaq what istabraq was, and Yahya answered: what is thick and coarse of brocade.",
            "bn": "বাতাইন শব্দটি বিতানার বহুবচন, মানে আস্তর। কুরতুবী আর বাগাভী এর সংজ্ঞা দেন: যা যাহারা, অর্থাৎ বাইরের দিকের নিচে থাকে। বাগাভী যাজ্জাজের কথা আনেন যে বিতানা মাটির দিকের অংশ। ইসতাবরাক মানে পুরু রেশমি কাপড়। ইবন কাসীর এ অর্থ আনেন ইকরিমা, দাহহাক ও কাতাদা থেকে। তাবারী বলেন, আরবদের কাছে ইসতাবরাক ছিল মোটা আর খসখসে রেশমি কাপড়। তিনি বর্ণনা করেন, সালিম ইবন আবদুল্লাহ ইয়াহইয়া ইবন আবী ইসহাককে জিজ্ঞেস করেছিলেন ইসতাবরাক কী। ইয়াহইয়া উত্তর দিয়েছিলেন: রেশমি কাপড়ের মধ্যে যা মোটা আর খসখসে।"
          },
          {
            "en": "Other descriptions add colour. Ibn Kathir reports Abu Imran al-Jawni saying it is brocade worked with gold. At-Tabari mentions a Basran scholar of Arabic who called istabraq a fabric neither as dense as brocade nor as light as the cloth called al-'araqa. As-Sa'di calls it the finest and most splendid of silk. Whatever the exact weave, all of them are describing a costly cloth, and the verse has placed that cloth on the hidden side, the side al-Qurtubi and as-Sa'di both describe as facing the ground.",
            "bn": "অন্য বর্ণনায় আরও রং যোগ হয়। ইবন কাসীর আবূ ইমরান আল-জাওনীর কথা আনেন: সোনার কাজ করা রেশমি কাপড়। তাবারী বসরার এক আরবি ভাষাবিদের মত উল্লেখ করেন, যাঁর মতে ইসতাবরাক এমন কাপড়, যা রেশমি কাপড়ের মতো ঘন নয়, আবার 'আরাকা' নামের কাপড়ের মতো পাতলাও নয়। সা'দী একে বলেন রেশমের মধ্যে সবচেয়ে সুন্দর আর সবচেয়ে দামি। বুনন যেমনই হোক, সবাই দামি এক কাপড়ের কথাই বলছেন। আর আয়াত সেই কাপড় রেখেছে লুকানো দিকে। কুরতুবী আর সা'দী দুজনেই বলেন, সে দিকটা মাটির দিকে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Then What of the Outer Face?",
          "bn": "তবে উপরের দিকটা কেমন?"
        },
        "p": [
          {
            "en": "The early reaction to this detail is preserved with its chains. Ibn Kathir, citing Ibn Abi Hatim, gives it through Abu Ishaq from Hubayra ibn Yarim from Abdullah ibn Mas'ud (RA): these are the linings, so how would it be if you saw the outer sides? At-Tabari has it from Ibn Mas'ud in the form: you have been told of the linings, so how would it be if you were told of the outer sides? In another of his chains the remark stops at Hubayra: these are the linings, so what do you think of the outer sides?",
            "bn": "এই বিবরণ শুনে আগের যুগের মানুষ কী বলেছিলেন, তা সনদসহ সংরক্ষিত আছে। ইবন কাসীর ইবন আবী হাতিমের বরাতে আনেন: আবূ ইসহাক, হুবায়রা ইবন ইয়ারীম থেকে, তিনি আবদুল্লাহ ইবন মাসউদ (রাঃ) থেকে। তিনি বলেছেন, এ তো আস্তরের কথা, উপরের দিকগুলো দেখলে কেমন হতো? তাবারী ইবন মাসউদ (রাঃ) থেকে আনেন এই শব্দে: আস্তরের খবর তোমাদের দেওয়া হলো, উপরের দিকের খবর দেওয়া হলে কেমন হতো? তাবারীর আরেক সনদে কথাটি থেমে যায় হুবায়রার কাছে: এ তো আস্তর, তবে উপরের দিক সম্পর্কে তোমাদের কী ধারণা?"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi attribute the remark to Ibn Mas'ud and Abu Hurayra (RA) together, without giving chains. As-Sa'di makes the same inference in his own voice: the linings, the side next to the ground, are of the finest silk, so what of the outer sides that touch their skin? Ibn Kathir names the device at work. He calls it tanbih bil-adna 'ala al-a'la, drawing attention to the higher by mentioning the lower: the nobility of the outer face is signalled through the nobility of the lining.",
            "bn": "কুরতুবী আর বাগাভী কথাটি একসঙ্গে ইবন মাসউদ ও আবু হুরায়রা (রাঃ)-এর নামে আনেন, সনদ উল্লেখ না করে। সা'দী একই সিদ্ধান্ত টানেন নিজের ভাষায়। মাটির দিকের আস্তরই যদি সবচেয়ে সুন্দর রেশমের হয়, তবে উপরের যে দিক তাদের শরীর ছুঁয়ে থাকে, তা কেমন হবে? ইবন কাসীর এই কৌশলের একটা নামও দেন: তানবীহ বিল-আদনা আলাল-আ'লা। মানে নিচেরটা বলে উপরেরটার দিকে ইশারা করা। আস্তরের মর্যাদা দেখিয়ে বাইরের দিকের মর্যাদা বুঝিয়ে দেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Light, Mercy, or Unknown",
          "bn": "নূর, রহমত, নাকি অজানা"
        },
        "p": [
          {
            "en": "Some early figures ventured an answer. Ibn Kathir, again from Ibn Abi Hatim, reports Malik ibn Dinar: its linings are of brocade and its outer sides of light. Sufyan ath-Thawri or Sharik, the narrator was unsure which: its outer sides are of solid light. Al-Qasim ibn Muhammad: its outer sides are of mercy. Al-Qurtubi gives solid light from al-Hasan, and al-Baghawi from Sa'id ibn Jubayr. Ibn Kathir's last report, from Abu Abdullah ash-Shami, refuses to describe at all: Allah mentioned the linings and not the outer sides, and only Allah knows what lies beneath what covers them.",
            "bn": "আগের যুগের কেউ কেউ একটা উত্তর দেওয়ার চেষ্টা করেছেন। ইবন কাসীর আবারও ইবন আবী হাতিম থেকে আনেন মালিক ইবন দীনারের কথা: আস্তর রেশমের, আর উপরের দিক নূরের। সুফিয়ান সাওরী অথবা শারীক বলেছেন, উপরের দিক জমাট নূরের। কে বলেছেন, বর্ণনাকারী নিশ্চিত নন। কাসিম ইবন মুহাম্মাদ বলেছেন, উপরের দিক রহমতের। কুরতুবী জমাট নূরের কথা আনেন আল-হাসান থেকে, আর বাগাভী আনেন সাঈদ ইবন জুবাইর থেকে। ইবন কাসীরের শেষ বর্ণনাটি আবূ আবদুল্লাহ আশ-শামীর। তিনি কোনো বর্ণনাই দেন না। আল্লাহ আস্তরের কথা বলেছেন, উপরের দিকের কথা বলেননি। আর সেগুলো যা দিয়ে ঢাকা, তার নিচে কী আছে, আল্লাহ ছাড়া কেউ জানে না।"
          },
          {
            "en": "Sa'id ibn Jubayr was asked the question directly, at-Tabari, al-Qurtubi and al-Baghawi all report: the linings are of brocade, so what are the outer sides? He answered that this is among what Allah meant by no soul knows what has been hidden for them of delight of the eyes, 32:17. Al-Qurtubi reports Ibn Abbas (RA) saying the linings were described so that your hearts would be guided towards it, while the outer sides only Allah knows; al-Baghawi's version is that nobody on earth knows what they are.",
            "bn": "সাঈদ ইবন জুবাইরকে সরাসরি প্রশ্নটা করা হয়েছিল। তাবারী, কুরতুবী আর বাগাভী তিনজনেই তা বর্ণনা করেন: আস্তর তো রেশমের, তবে উপরের দিক কী? তিনি উত্তর দিলেন, এটা সেই জিনিসের অন্তর্ভুক্ত, যার কথা আল্লাহ বলেছেন: কেউ জানে না তাদের জন্য চোখ জুড়ানো কী লুকিয়ে রাখা হয়েছে (৩২:১৭)। কুরতুবী ইবন আব্বাস (রাঃ)-এর কথা আনেন: আস্তরের বর্ণনা দেওয়া হয়েছে যেন তোমাদের মন সেদিকে পথ পায়। আর উপরের দিক আল্লাহ ছাড়া কেউ জানে না। বাগাভীর বর্ণনায় কথাটি এমন: দুনিয়ার কেউ জানে না সেগুলো কী।"
          }
        ]
      },
      {
        "h": {
          "en": "Could the Lining Be the Face?",
          "bn": "আস্তরই কি বাইরের দিক?"
        },
        "p": [
          {
            "en": "Not everyone read bata'in as the hidden side. Al-Qurtubi reports from al-Hasan, as a second view from him, that the linings are the outer faces, and says this is the view of al-Farra' and has been narrated from Qatadah. The argument is linguistic: the Arabs can call the outside a batn, and say of the sky this is its back and this is its belly, both for the side we see. At-Tabari reports the same argument from the scholars of Arabic: a lining can be an outer face and an outer face a lining, since either can be a face.",
            "bn": "সবাই বাতাইনকে লুকানো দিক হিসেবে পড়েননি। কুরতুবী আল-হাসান থেকে তাঁর দ্বিতীয় একটি মত আনেন: আস্তরগুলোই বাইরের দিক। কুরতুবী বলেন, এটা ফাররারও মত, আর কাতাদা থেকেও এমন বর্ণিত হয়েছে। যুক্তিটা ভাষার। আরবরা বাইরের দিককেও বাতন বলতে পারে। আকাশের যে দিক আমরা দেখি, তাকে তারা বলে আকাশের পিঠ, আবার বলে আকাশের পেট। তাবারীও আরবি ভাষাবিদদের কাছ থেকে একই যুক্তি আনেন। তাঁদের দাবি, আস্তর কখনো বাইরের দিক হতে পারে, বাইরের দিকও আস্তর হতে পারে, কারণ দুটোর যে কোনোটাই সামনের দিক হতে পারে।"
          },
          {
            "en": "Al-Qurtubi then records the objection. Ibn Qutayba and others rejected the reading and said this usage holds only for two equal faces, each of which faces a different group of people, like a wall standing between you and another people; that, they said, is how the sky is spoken of. Al-Qurtubi sets the two positions side by side without settling between them, and this article leaves them there too. It is worth noting only that the remark of Ibn Mas'ud (RA) and the answer of Sa'id ibn Jubayr both rest on the first reading, lining as the underside.",
            "bn": "কুরতুবী এরপর আপত্তিটাও লিখে রাখেন। ইবন কুতায়বা ও অন্যরা এই ব্যাখ্যা মানেননি। তাঁদের মতে এমন ব্যবহার চলে শুধু এমন দুটি সমান দিকের বেলায়, যার একেকটি একেক দল মানুষের দিকে মুখ করে থাকে। যেমন আপনার আর আরেক দল মানুষের মাঝখানে দাঁড়ানো একটা দেয়াল। আকাশের কথাও তাঁদের মতে এভাবেই বলা হয়। কুরতুবী দুই মত পাশাপাশি রাখেন, কোনো ফয়সালা দেন না। এই লেখাও সেভাবেই রেখে দিচ্ছে। শুধু এটুকু খেয়াল রাখার মতো: ইবন মাসউদ (রাঃ)-এর মন্তব্য আর সাঈদ ইবন জুবাইরের উত্তর, দুটোই দাঁড়িয়ে আছে প্রথম পাঠের উপর, যেখানে আস্তর মানে নিচের দিক।"
          }
        ]
      },
      {
        "h": {
          "en": "Fruit That Bends Down",
          "bn": "যে ফল নিজেই নুয়ে আসে"
        },
        "p": [
          {
            "en": "Wa-jana al-jannatayni dan: and the jana of the two gardens is near. Al-Qurtubi and al-Baghawi define jana as whatever is gathered from trees, and al-Qurtubi notes a reading jina, with the first letter vowelled i. As-Sa'di specifies ripe fruit. Dan is the active participle of dana, to come near. At-Tabari explains the nearness by what it spares them: they do not tire themselves climbing the palms and trees to gather the fruit, but gather it sitting, without any toil.",
            "bn": "ওয়া জানাল জান্নাতাইনি দান: আর দুই বাগানের জানা কাছেই। কুরতুবী আর বাগাভী জানার সংজ্ঞা দেন: গাছ থেকে যা তোলা হয়। কুরতুবী জানান, শব্দটির আরেক পাঠ জিনা, প্রথম অক্ষরে যের দিয়ে। সা'দী নির্দিষ্ট করে বলেন, পাকা ফল। দান এসেছে দানা ক্রিয়া থেকে, যার অর্থ কাছে আসা। এই কাছে থাকার মানে তাবারী বোঝান, তারা কোন কষ্ট থেকে রেহাই পায় তা দেখিয়ে। খেজুর গাছে বা অন্য গাছে চড়ে ফল পাড়তে তাদের কষ্ট করতে হয় না। বসে বসেই ফল তুলে নেয়, কোনো খাটুনি ছাড়া।"
          },
          {
            "en": "The commentators then list the postures in which the fruit can be reached. Al-Qurtubi reports Ibn Abbas (RA): the tree comes down until the friend of Allah picks from it, standing if he wishes, sitting if he wishes, lying down if he wishes. Al-Baghawi's version of the same report names standing and sitting. As-Sa'di says the one standing, the one sitting and the one lying down all reach it, and al-Baghawi's own gloss has the one standing, sitting and sleeping. Qatadah, in at-Tabari and al-Baghawi, puts it negatively: neither distance nor thorns turn their hands back.",
            "bn": "এরপর তাফসীরকারেরা জানান, কোন কোন ভঙ্গিতে ফলের নাগাল পাওয়া যায়। কুরতুবী ইবন আব্বাস (রাঃ)-এর কথা আনেন: গাছ নিচে নেমে আসে, যতক্ষণ না আল্লাহর ওলী তা থেকে ফল তুলে নেন। চাইলে দাঁড়িয়ে, চাইলে বসে, চাইলে শুয়ে। একই বর্ণনা বাগাভী যেভাবে এনেছেন, তাতে আছে দাঁড়ানো আর বসার কথা। সা'দী বলেন, যে দাঁড়িয়ে আছে, যে বসে আছে, যে শুয়ে আছে, সবাই ফলের নাগাল পায়। বাগাভীর নিজের ব্যাখ্যায় আছে দাঁড়ানো, বসা আর ঘুমন্ত মানুষের কথা। তাবারী আর বাগাভীর বর্ণনায় কাতাদা কথাটি বলেন না-বাচক ভাষায়: দূরত্ব বা কাঁটা কোনোটাই তাদের হাত ফিরিয়ে দেয় না।"
          },
          {
            "en": "Ibn Kathir says the fruit is near them, so that whenever they wish they take it, in whatever state they are in, and he sets the verse beside two others. 69:23 says its clusters are near, and 76:14 says its shade is close over them and its clusters have been made to hang low. He explains that the fruit does not hold back from whoever reaches for it, but comes down to him from its branches. The verse's own word is enough: nothing stands between the hand and the fruit.",
            "bn": "ইবন কাসীর বলেন, ফল তাদের কাছেই। যখন খুশি, যে অবস্থাতেই থাকুক, তারা তা নিয়ে নেয়। এরপর তিনি আয়াতটিকে আরও দুটি আয়াতের পাশে রাখেন। ৬৯:২৩ বলছে, তার ফলের থোকা কাছে ঝুলে থাকবে। আর ৭৬:১৪ বলছে, তার ছায়া তাদের উপর ঝুঁকে থাকবে, আর ফলের থোকা একেবারে নাগালের মধ্যে নামিয়ে দেওয়া হবে। ইবন কাসীরের ব্যাখ্যা, যে হাত বাড়ায় তার কাছ থেকে ফল নিজেকে আটকে রাখে না, বরং ডাল থেকে নেমে আসে তার দিকে। আয়াতের নিজের শব্দটাই যথেষ্ট: হাত আর ফলের মাঝে কোনো কিছু দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "What Remains Hidden",
          "bn": "যা গোপন রাখা হয়েছে"
        },
        "p": [
          {
            "en": "None of the tafsir consulted for this verse attaches a sound, sourced hadith to the furnishings or the fruit; at-Tabari and al-Qurtubi each mention a report from the Prophet ﷺ without naming a collection, and this article does not use them. The verse that Sa'id ibn Jubayr reached for, 32:17, does have one, recorded by al-Bukhari in Sahih al-Bukhari (4779), from Abu Hurayra (RA), under that verse, not under ours. The reflection on 32:17 quotes it whole.",
            "bn": "এ আয়াতের যেসব তাফসীর সংগ্রহ করা হয়েছে, তার কোনোটিই শয্যা বা ফল নিয়ে সূত্রসহ কোনো সহীহ হাদিস আনেনি। তাবারী আর কুরতুবী দুজনেই নবী ﷺ থেকে একটি করে বর্ণনা উল্লেখ করেন, কিন্তু কোনো হাদিসগ্রন্থের নাম দেন না। এ প্রবন্ধে সেগুলো নেওয়া হয়নি। তবে সাঈদ ইবন জুবাইর যে আয়াতের দিকে ইশারা করেছিলেন, সেই ৩২:১৭ আয়াতের সঙ্গে একটি হাদিস আছে। ইমাম বুখারী তা এনেছেন সহীহ বুখারীতে (৪৭৭৯), ওই আয়াতের অধীনে, আমাদের আয়াতের অধীনে নয়। বর্ণনাটি আবু হুরায়রা (রাঃ) থেকে, আর ৩২:১৭ আয়াতের আলোচনায় তা পুরো উদ্ধৃত আছে।"
          },
          {
            "en": "In brief, the Prophet ﷺ relays from Allah that what is prepared for His pious servants is more than anyone has seen, heard of or thought of. Abu Hurayra (RA) then invites whoever wishes to read 32:17, about the joy kept hidden for them as a reward for what they used to do. The narration is general, about all that is prepared in Paradise, and it is not attached to 55:54. It does fit the restraint the early answers showed. A lining is described; the rest is left to that promise.",
            "bn": "সংক্ষেপে, নবী ﷺ আল্লাহর পক্ষ থেকে জানান, তাঁর নেক বান্দাদের জন্য যা তৈরি আছে, তা মানুষের সব দেখা, শোনা আর ভাবনার চেয়ে বেশি। এরপর আবু হুরায়রা (রাঃ) বলেন, কেউ চাইলে ৩২:১৭ আয়াতটি পড়তে পারে, যেখানে আছে আমলের প্রতিদান হিসেবে লুকিয়ে রাখা আনন্দের কথা। বর্ণনাটি সাধারণ, জান্নাতে যা কিছু প্রস্তুত আছে তার সবকিছু নিয়ে। ৫৫:৫৪ আয়াতের সঙ্গে এটি যুক্ত নয়। তবে আগের যুগের উত্তরগুলোতে যে সংযম ছিল, তার সঙ্গে এর মিল আছে। একটি আস্তরের বর্ণনা দেওয়া হলো, বাকিটা ছেড়ে দেওয়া হলো এই ওয়াদার হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Rest That Has Been Earned",
          "bn": "খাটুনির পরের বিশ্রাম"
        },
        "p": [
          {
            "en": "Everything in this verse is ease: a body leaning back, a cloth so fine it is wasted on the underside, fruit that comes down to the hand. The ease is not offered to everyone. It is the reward of the man described in 55:46, whose fear of the standing before his Lord cost him something in this life. The verse does not dwell on that cost, but its picture is the opposite of it: here there is climbing and thorns, there neither distance nor thorns turn the hand back.",
            "bn": "এই আয়াতের সবটাই আরাম। একটা শরীর হেলান দিয়ে আছে। কাপড় এত মিহি যে নিচের দিকে লাগানো যেন অপচয়। আর ফল নিজেই নেমে আসে হাতের কাছে। এ আরাম সবার জন্য নয়। এটা ৫৫:৪৬ আয়াতে বর্ণিত সেই মানুষের প্রতিদান, রবের সামনে দাঁড়ানোর ভয় যাকে দুনিয়াতে কিছু না কিছু ছাড়তে বাধ্য করেছে। সেই ত্যাগ নিয়ে আয়াত কিছু বলে না, কিন্তু আয়াতের ছবিটা সেই ত্যাগের ঠিক উল্টো। দুনিয়াতে গাছে চড়তে হয়, কাঁটা বিঁধে। সেখানে দূরত্ব বা কাঁটা কিছুই হাত ফিরিয়ে দেয় না।"
          },
          {
            "en": "Two practical lines follow. The first is to accept the half-told promise as the early readers did, with eagerness rather than with demands for detail: Ibn Abbas (RA), in al-Qurtubi's report, said the linings were described so that hearts would be guided towards it. The second is to choose where to spend effort. Rest here is real and lawful, but it does not last; the verse places lasting rest after the fear has done its work. The surah goes on to the people who share these couches and then to a second pair of gardens, each with its own verse.",
            "bn": "এ থেকে দুটি বাস্তব শিক্ষা পাওয়া যায়। প্রথমটি হলো, অর্ধেক বলা এই ওয়াদাকে সেভাবে গ্রহণ করা, যেভাবে আগের যুগের মানুষেরা করেছিলেন: আগ্রহ নিয়ে, খুঁটিনাটির দাবি না তুলে। কুরতুবীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেছেন, আস্তরের বর্ণনা দেওয়া হয়েছে, যাতে মন সেদিকে পথ খুঁজে পায়। দ্বিতীয়টি হলো, খাটুনি কোথায় খরচ করবেন তা বেছে নেওয়া। দুনিয়ার বিশ্রাম সত্যি, হালালও, কিন্তু তা টেকে না। আয়াতটি স্থায়ী বিশ্রাম রেখেছে ভয় তার কাজ শেষ করার পরে। সূরা এরপর বলবে এই শয্যার সঙ্গীদের কথা, তারপর আরও এক জোড়া বাগানের কথা, প্রতিটি নিজ নিজ আয়াতে।"
          }
        ]
      }
    ]
  },
  "55:56": {
    "sections": [
      {
        "h": {
          "en": "Companions After the Couches",
          "bn": "শয্যার পরে সঙ্গিনীরা"
        },
        "p": [
          {
            "en": "Fihinna qasiratu at-tarfi lam yatmith-hunna insun qablahum wa-la jann: in them are those who restrain their glances, untouched before them by man or jinn. The verse is nine Arabic words long and belongs to the first description of gardens in Surah ar-Rahman, the pair promised at 55:46 to whoever fears the standing before his Lord. At 55:54 the people of those gardens recline on furnishings lined with brocade, the fruit hanging low. The refrain follows at 55:55, and then this verse brings in their companions.",
            "bn": "ফীহিন্না কাসিরাতুত তারফি লাম ইয়াতমিসহুন্না ইনসুন কাবলাহুম ওয়া লা জান: তাদের মধ্যে আছে সংযত-নয়না সঙ্গিনীরা, যাদের আগে কোনো মানুষ বা জিন স্পর্শ করেনি। আরবিতে আয়াতটি ৯টি শব্দের। সূরা আর-রাহমানে বাগানের যে প্রথম বর্ণনা, এ আয়াত তারই অংশ। সেই বাগান-জোড়ার প্রতিশ্রুতি এসেছে ৫৫:৪৬ আয়াতে, যে নিজের রবের সামনে দাঁড়ানোর ভয় করে তার জন্য। ৫৫:৫৪ আয়াতে সেই বাগানের বাসিন্দারা হেলান দিয়ে বসে আছে ব্রোকেডের আস্তর দেওয়া শয্যায়, ফল ঝুলে আছে হাতের নাগালে। এরপর ৫৫:৫৫ আয়াতে ফিরে আসে সেই প্রশ্ন, আর তারপর এ আয়াত সামনে আনে তাদের সঙ্গিনীদের।"
          },
          {
            "en": "What follows frames the verse. At 55:58 the companions are likened to rubies and coral, and at 55:72, in the second pair of gardens, they are kept in pavilions; the articles on those verses take up each image. At 55:74 the second clause of this verse returns word for word for the second pair, and that verse has its own article. The work here is narrower: one pronoun, one phrase about the eyes, one verb about touch, and the question of who these companions are.",
            "bn": "পরের আয়াতগুলো এ আয়াতকে ঘিরে রাখে। ৫৫:৫৮ আয়াতে সঙ্গিনীদের তুলনা করা হয়েছে পদ্মরাগ আর প্রবালের সঙ্গে। আর ৫৫:৭২ আয়াতে, দ্বিতীয় বাগান-জোড়ায়, তারা থাকে তাঁবুর ভেতরে সংরক্ষিত। প্রতিটি ছবির আলোচনা আছে সেসব আয়াতের প্রবন্ধে। ৫৫:৭৪ আয়াতে দ্বিতীয় জোড়ার জন্য এ আয়াতের দ্বিতীয় অংশটি হুবহু ফিরে আসে, সে আয়াতের জন্যও আলাদা প্রবন্ধ আছে। এখানকার কাজ তাই সীমিত: একটি সর্বনাম, চোখ নিয়ে একটি বাক্যাংশ, স্পর্শ নিয়ে একটি ক্রিয়া, আর এই সঙ্গিনীরা কারা, সেই প্রশ্ন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Plural After Two Gardens",
          "bn": "দুই বাগানের পরে বহুবচন"
        },
        "p": [
          {
            "en": "The verse opens with fihinna, in them, a plural pronoun, though the verses before it speak of the gardens in the dual: fihima, in both of them, at 55:50 and 55:52. What does the plural point back to? At-Tabari answers at once: in these furnishings whose linings are of brocade. Ibn Kathir reads it the same way and gives the order of thought: having mentioned the furnishings and their grandeur, He then says, in them. Al-Muyassar agrees: in these furnishings are wives who keep their sight on their husbands.",
            "bn": "আয়াত শুরু হয় ফীহিন্না দিয়ে, অর্থাৎ সেগুলোর মধ্যে। সর্বনামটি বহুবচন, অথচ আগের আয়াতগুলো বাগানের কথা বলেছে দ্বিবচনে: ৫৫:৫০ ও ৫৫:৫২ আয়াতে ফীহিমা, দুটির মধ্যেই। তাহলে বহুবচনটি কোন দিকে ইশারা করছে? তাবারী সঙ্গে সঙ্গে উত্তর দেন: এই শয্যাগুলোতে, যার আস্তর পুরু রেশমের। ইবন কাসীরও তা-ই পড়েন, আর চিন্তার ক্রমটাও দেখিয়ে দেন: শয্যা আর তার মহিমার কথা বলার পরই আল্লাহ বলেছেন, সেগুলোর মধ্যে। মুয়াসসারও একমত: এই শয্যাগুলোতে আছে এমন স্ত্রীরা, যারা দৃষ্টি স্বামীর উপরেই রাখে।"
          },
          {
            "en": "Al-Qurtubi records two answers and opens each with qila, it has been said. One is that the pronoun refers to the two gardens already named. Here he quotes az-Zajjaj on why the plural was used and not the dual: because the two gardens were meant together with all the bliss prepared for their owner. The other answer is the brocade-lined furnishings. Al-Qurtubi does not choose between them, and the reader need not either; on both readings the companions belong to the same reward.",
            "bn": "কুরতুবী দুটি উত্তর উল্লেখ করেন, আর প্রতিটির শুরুতে বলেন কীলা, অর্থাৎ বলা হয়েছে। একটি হলো, সর্বনামটি আগে উল্লিখিত দুই বাগানের দিকে ফেরে। এখানে তিনি যাজ্জাজের কথা আনেন, কেন দ্বিবচন না বলে বহুবচন বলা হলো: কারণ উদ্দেশ্য ছিল দুই বাগান, সঙ্গে বাগানের মালিকের জন্য প্রস্তুত রাখা সব নিয়ামত। অন্য উত্তরটি হলো রেশমি আস্তরের সেই শয্যা। কুরতুবী এ দুয়ের কোনোটিকে বেছে নেন না, পাঠকেরও বাছাইয়ের দরকার নেই। যেভাবেই পড়া হোক, সঙ্গিনীরা একই প্রতিদানের অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Glances Kept for One",
          "bn": "একজনের জন্য রাখা দৃষ্টি"
        },
        "p": [
          {
            "en": "Qasiratu at-tarf has its own article at 37:48, and the article on 55:72 sets it beside maqsurat, so a short gloss serves here. At-Tabari explains it as women whose glances are restricted to their husbands, so that they look at no other men, and records this from Mujahid, Qatada and Ibn Zayd. Ibn Kathir gives the same sense, that they see nothing in the Garden fairer than their husbands, naming Ibn Abbas (RA), Qatada, 'Ata' al-Khurasani and Ibn Zayd. As-Sa'di adds that they also keep their husbands' glances on themselves.",
            "bn": "কাসিরাতুত তারফ নিয়ে ৩৭:৪৮ আয়াতের আলাদা প্রবন্ধ আছে, আর ৫৫:৭২ আয়াতের প্রবন্ধ একে মাকসূরাতের পাশে রেখে তুলনা করেছে। তাই এখানে সংক্ষিপ্ত ব্যাখ্যাই যথেষ্ট। তাবারী বলেন, এরা সেই নারী, যাদের দৃষ্টি স্বামীর উপর সীমিত, অন্য পুরুষের দিকে তারা তাকায় না। এ কথা তিনি বর্ণনা করেন মুজাহিদ, কাতাদা ও ইবন যায়দ থেকে। ইবন কাসীরও একই অর্থ দেন: জান্নাতে স্বামীর চেয়ে সুন্দর কিছু তারা দেখে না। তিনি নাম নেন ইবন আব্বাস (রাঃ), কাতাদা, আতা আল-খুরাসানী ও ইবন যায়দের। সা'দী যোগ করেন, স্বামীদের দৃষ্টিও তারা নিজেদের উপর ধরে রাখে।"
          },
          {
            "en": "Al-Qurtubi adds a point of grammar. At-tarf, the glance, stays singular though it is joined to a plural, because it carries the sense of a verbal noun, from tarafat 'aynuhu, his eye blinked. The eye itself later took that name, so the word serves for one or for many, as Arabs say qawmun 'adl, a just people, with the noun left singular. Al-Muyassar adds a word of feeling to the plain gloss: they look at no one but their husbands, and are attached to them.",
            "bn": "কুরতুবী একটি ব্যাকরণগত কথা যোগ করেন। আত-তারফ, মানে দৃষ্টি, বহুবচনের সঙ্গে যুক্ত হয়েও একবচন থেকে গেছে। কারণ শব্দটি ক্রিয়াবাচক বিশেষ্যের অর্থ বহন করে, তারাফাত আইনুহু থেকে, তার চোখ পলক ফেলল। পরে চোখকেই এ নামে ডাকা হয়েছে। তাই একজনের বেলায়ও শব্দটি চলে, অনেকের বেলায়ও। আরবরা যেমন বলে কাওমুন আদল, ন্যায়পরায়ণ এক সম্প্রদায়, বিশেষ্যটিকে একবচনে রেখেই। মুয়াসসার সাধারণ ব্যাখ্যার সঙ্গে একটু অনুভূতির কথা জুড়ে দেয়: স্বামী ছাড়া কারও দিকে তারা তাকায় না, তাদের সঙ্গেই তারা জড়িয়ে থাকে।"
          },
          {
            "en": "At-Tabari and al-Baghawi both relay from Ibn Zayd the words such a wife says to her husband: by the might of my Lord, I see nothing in the Garden fairer than you, so praise be to Allah who made you my husband and made me your wife. At-Tabari's wording adds His majesty and His beauty to the oath. Ibn Kathir carries a similar saying with a longer ending, introduced only by qad warada, it has been reported, with no source named. It is Ibn Zayd's report, and it is not offered here as a hadith.",
            "bn": "তাবারী ও বাগাভী দুজনেই ইবন যায়দ থেকে সেই কথাগুলো বর্ণনা করেন, যা এমন স্ত্রী তার স্বামীকে বলে: আমার রবের ইজ্জতের কসম, জান্নাতে তোমার চেয়ে সুন্দর কিছু আমি দেখি না। সব প্রশংসা আল্লাহর, যিনি তোমাকে আমার স্বামী আর আমাকে তোমার স্ত্রী বানিয়েছেন। তাবারীর বর্ণনায় কসমের মধ্যে আল্লাহর জালাল ও জামালের কথাও আছে। ইবন কাসীর এর কাছাকাছি একটি কথা আনেন, শেষটা আরও লম্বা, শুধু কাদ ওয়ারাদা, অর্থাৎ বর্ণিত হয়েছে বলে। কোনো সূত্রের নাম তিনি দেন না। কথাটি ইবন যায়দের বর্ণনা, এখানে একে হাদীস হিসেবে পেশ করা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Tamth: Blood or Union",
          "bn": "তামস: রক্ত, নাকি মিলন"
        },
        "p": [
          {
            "en": "Lam yatmith-hunna: they have not been touched. At-Tabari glosses the verb first as touch, and supports it with a saying of the Arabs: ma tamatha hadha al-ba'ira hablun qattu, no rope has ever touched this camel. Then he reports that some Kufan scholars of the Arabs' speech said tamth is union accompanied by bleeding, and that tamth is blood. His own conclusion is that the verse here means that no human before them, and no jinn, has had union with them.",
            "bn": "লাম ইয়াতমিসহুন্না: তাদের স্পর্শ করা হয়নি। তাবারী প্রথমে ক্রিয়াটির অর্থ বলেন স্পর্শ, আর প্রমাণ হিসেবে আনেন আরবদের একটি কথা: মা তামাসা হাযাল বাঈরা হাবলুন কাত্তু, এই উটকে কোনো দড়ি কখনো ছোঁয়নি। এরপর জানান, আরবি ভাষায় পণ্ডিত কূফার কিছু আলেম বলতেন, তামস হলো রক্তপাতসহ মিলন, আর তামস মানে রক্ত। তাবারীর নিজের সিদ্ধান্ত হলো, এখানে আয়াতের অর্থ: তাদের আগে কোনো মানুষ বা জিন এদের সঙ্গে মিলিত হয়নি।"
          },
          {
            "en": "Al-Qurtubi gives the same view under al-Farra's name: at-tamth is al-iftidad, the taking of virginity, union with bleeding, and from it a menstruating woman was called tamith. Others, he says, differ from al-Farra' and make it union of any kind, but al-Farra's view is the better known and more widespread. At-Tabari relays from Ibn Abbas (RA), through 'Ali ibn Abi Talha: lam yudmi-hinna, none has caused them to bleed. Al-Baghawi traces the word to blood in the same way, and Ma'arif al-Qur'an takes the sense of union with a virgin as the one meant here.",
            "bn": "কুরতুবী একই মত আনেন ফাররার নামে: তামস হলো ইফতিদাদ, অর্থাৎ কুমারীত্ব ভাঙা, রক্তপাতসহ মিলন। এ থেকেই ঋতুমতী নারীকে বলা হয় তামিস। কুরতুবী বলেন, অন্যরা ফাররার সঙ্গে দ্বিমত করে একে যেকোনো ধরনের মিলন বলেন, তবে ফাররার মতই বেশি পরিচিত ও বেশি প্রচলিত। তাবারী আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: লাম ইউদমিহিন্না, কেউ তাদের রক্ত ঝরায়নি। বাগাভীও শব্দটিকে একইভাবে রক্তের সঙ্গে যুক্ত করেন। আর মাআরিফুল কুরআন বলে, এখানে উদ্দেশ্য কুমারীর সঙ্গে মিলনের অর্থটি।"
          },
          {
            "en": "Two early voices in at-Tabari turn the word's usage the other way. 'Ikrima said: do not call a woman tamith, for tamth is intercourse; Allah says lam yatmith-hunna. And when a man told Abu al-'Aliya that tamith meant menstruating, he answered with a question: menstruating? Does Allah not say lam yatmith-hunna? Both took the word in this verse as union, and both used that reading to question calling a menstruating woman tamith, the very usage that al-Farra' and al-Baghawi give as the word's origin.",
            "bn": "তাবারীর বর্ণনায় প্রথম যুগের দুজন শব্দটির ব্যবহারকে উল্টো দিকে নিয়ে যান। ইকরিমা বলেছেন: কোনো নারীকে তামিস বোলো না, কারণ তামস হলো সহবাস, আল্লাহ তো বলেছেন লাম ইয়াতমিসহুন্না। আরেকবার এক ব্যক্তি আবুল আলিয়াকে বলল, তামিস মানে ঋতুমতী। তিনি প্রশ্ন দিয়েই উত্তর দিলেন: ঋতুমতী? আল্লাহ কি বলেননি লাম ইয়াতমিসহুন্না? দুজনেই এ আয়াতে শব্দটিকে মিলন অর্থে বুঝেছেন। আর সেই বোঝা থেকেই ঋতুমতী নারীকে তামিস বলার আপত্তি তুলেছেন। অথচ ফাররা ও বাগাভী ঠিক এই ব্যবহারকেই শব্দের মূল বলে দেখান।"
          }
        ]
      },
      {
        "h": {
          "en": "Any Touch at All",
          "bn": "যেকোনো ছোঁয়া"
        },
        "p": [
          {
            "en": "A second line of explanation makes the verb wider. Al-Qurtubi, opening with qila, gives it as lam yamsas-hunna, they have not been touched, and quotes Abu 'Amr: at-tamth is touch, said of anything that is touched. One says of a pasture, ma tamatha dhalika al-marta'a qablana ahad, no one grazed that pasture before us, and of a she-camel that no rope has touched her, meaning no hobble. At-Tabari relays the same plain sense from Mujahid: lam yamassa-hunna, none has touched them.",
            "bn": "ব্যাখ্যার আরেকটি ধারা ক্রিয়াটির অর্থ আরও বিস্তৃত করে। কুরতুবী কীলা বলে শুরু করে অর্থ দেন লাম ইয়ামসাসহুন্না, তাদের ছোঁয়া হয়নি। এরপর আবু আমরের কথা আনেন: তামস মানে স্পর্শ, যা কিছু ছোঁয়া হয় সবকিছুর বেলায় বলা হয়। চারণভূমি সম্পর্কে বলা হয়, মা তামাসা যালিকাল মারতাআ কাবলানা আহাদ, আমাদের আগে কেউ ওই চারণভূমিতে চরায়নি। উটনী সম্পর্কে বলা হয়, কোনো দড়ি তাকে ছোঁয়নি, মানে পায়ে বাঁধার রশি পড়েনি। তাবারী মুজাহিদ থেকে একই সরল অর্থ বর্ণনা করেন: লাম ইয়ামাসসাহুন্না, কেউ তাদের স্পর্শ করেনি।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari, goes furthest: nothing has touched them, human or anything else. Al-Mubarrad, in al-Qurtubi, takes another path: lam yudhallil-hunna, no human before them and no jinn has subdued them, for tamth, he says, is tadhlil, bringing into submission. At-Tabari also relays, through an unnamed man, a word from 'Ali (RA): since He created them. The explanations differ in how much the verb says, yet they meet in what it honours, a purity no one has entered upon, and the commentators keep its language modest.",
            "bn": "তাবারীর বর্ণনায় ইবন যায়দ সবচেয়ে দূর পর্যন্ত যান: মানুষ হোক বা অন্য কিছু, কোনো কিছুই তাদের ছোঁয়নি। কুরতুবীর বর্ণনায় মুবাররাদ ভিন্ন পথ ধরেন: লাম ইউযাল্লিলহুন্না, তাদের আগে কোনো মানুষ বা জিন তাদের বশ করেনি। তাঁর মতে তামস মানে তাযলীল, বশে আনা। তাবারী নাম না জানা এক ব্যক্তির মাধ্যমে আলী (রাঃ) থেকেও একটি কথা বর্ণনা করেন: যখন থেকে তিনি তাদের সৃষ্টি করেছেন। ক্রিয়াটি কতখানি বলে, সে বিষয়ে ব্যাখ্যাগুলো আলাদা। কিন্তু যে বিষয়কে আয়াত সম্মান দেয়, সেখানে তারা মেলে: এমন পবিত্রতা, যার কাছে কেউ আগে যায়নি। আর তাফসীরকারেরা এর ভাষাকে শালীন রাখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Damma, Kasra and a Hamza",
          "bn": "পেশ, যের আর হামযা"
        },
        "p": [
          {
            "en": "The verb is also read with two vowels. The printed text has yatmith-hunna, with kasra on the mim. Al-Qurtubi notes that al-Kisa'i read yatmuth-hunna, with damma, and notes that the verb has more than one form in Arabic usage, one of them a dialect form. He quotes a line of al-Farazdaq that uses the verb in this same sense. Al-Baghawi reports that Talha ibn Musarrif read damma in both places, here and at 55:74, where the same clause returns for the second pair of gardens.",
            "bn": "ক্রিয়াটি দুই রকম স্বরচিহ্নেও পড়া হয়। ছাপা মুসহাফে আছে ইয়াতমিসহুন্না, মীমের নিচে যের। কুরতুবী জানান, কিসাঈ পড়েছেন ইয়াতমুসহুন্না, মীমে পেশ দিয়ে। তিনি জানান, আরবি ব্যবহারে ক্রিয়াটির একাধিক রূপ আছে, তার একটি আঞ্চলিক রীতি। এই একই অর্থে ক্রিয়াটি ব্যবহার করা ফারাযদাকের একটি পঙক্তিও তিনি উদ্ধৃত করেন। বাগাভী জানান, তালহা ইবন মুসাররিফ দুই জায়গাতেই পেশ দিয়ে পড়েছেন: এখানে, আর ৫৫:৭৪ আয়াতে, যেখানে দ্বিতীয় বাগান-জোড়ার জন্য একই বাক্যাংশ ফিরে আসে।"
          },
          {
            "en": "Al-Kisa'i, al-Baghawi adds, read one of the two with damma and the other with kasra: if he gave kasra to the first, he gave damma to the second, and the reverse. The reason comes through Abu Ishaq as-Sabi'i, who said he prayed behind the companions of 'Ali (RA) and heard them read with damma, and behind the companions of 'Abdullah ibn Mas'ud (RA) and heard them read with kasra. Al-Kisa'i alternated so as not to leave either report. Al-Qurtubi also records that al-Hasan read ja'an, with a hamza.",
            "bn": "বাগাভী আরও জানান, কিসাঈ দুই জায়গার একটিতে পেশ আর অন্যটিতে যের দিয়ে পড়তেন। প্রথমটিতে যের দিলে দ্বিতীয়টিতে পেশ দিতেন, আর প্রথমটিতে পেশ দিলে দ্বিতীয়টিতে যের। কারণটা এসেছে আবু ইসহাক সাবিঈর সূত্রে। তিনি বলেছেন, আলী (রাঃ)-এর শিষ্যদের পেছনে নামায পড়ে শুনেছেন তারা পেশ দিয়ে পড়ছেন। আর আবদুল্লাহ ইবন মাসউদ (রাঃ)-এর শিষ্যদের পেছনে নামায পড়ে শুনেছেন যের দিয়ে। কোনো বর্ণনা থেকেই যেন সরে না যান, তাই কিসাঈ দুটোকে পালা করে পড়তেন। কুরতুবী আরও উল্লেখ করেন, হাসান পড়েছেন জাআন, হামযা দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Made There, or Made Anew",
          "bn": "সেখানেই সৃষ্টি, নাকি নতুন করে"
        },
        "p": [
          {
            "en": "Who are these companions? Al-Baghawi sets out two answers. Muqatil said of this verse: because they were created in the Garden; on his view, al-Baghawi explains, they are from the hur of Paradise. Ash-Sha'bi said they are women of this world who have not been touched since they were brought into being anew, and that is also the view of al-Kalbi: no human and no jinn has had union with them in the new creation in which they were formed. Al-Baghawi lists both and settles neither.",
            "bn": "এই সঙ্গিনীরা কারা? বাগাভী দুটি উত্তর সাজিয়ে দেন। মুকাতিল এ আয়াত সম্পর্কে বলেছেন: কারণ তাদের সৃষ্টি জান্নাতেই। বাগাভী ব্যাখ্যা করেন, তাঁর মতে এরা জান্নাতের হূরদের মধ্য থেকে। শা'বী বলেছেন, এরা দুনিয়ার নারী, নতুন করে সৃষ্টি হওয়ার পর থেকে যাদের কেউ স্পর্শ করেনি। কালবীরও একই মত: যে নতুন সৃষ্টিতে তাদের গড়া হয়েছে, সেখানে কোনো মানুষ বা জিন তাদের সঙ্গে মিলিত হয়নি। বাগাভী দুটো মতই উল্লেখ করেন, কোনোটির পক্ষে রায় দেন না।"
          },
          {
            "en": "The other commentators describe them without taking a side. Ibn Kathir says they are abkar 'urub atrab, virgins, loving, of equal age, whom no one approached before their husbands, of humans or jinn. As-Sa'di says much the same, adding that they win their husbands' love with every grace of companionship. The word qablahum, before them, at-Tabari ties to the people described at 55:46, those who feared the standing before their Lord: no one came to these companions before the people of that verse.",
            "bn": "অন্য তাফসীরকারেরা কোনো পক্ষ না নিয়েই তাদের বর্ণনা দেন। ইবন কাসীর বলেন, তারা আবকার উরুব আতরাব: কুমারী, প্রেমময়ী, সমবয়সী। স্বামীদের আগে মানুষ বা জিন কেউ তাদের কাছে যায়নি। সা'দীও প্রায় একই কথা বলেন, সঙ্গে যোগ করেন, সঙ্গ দেওয়ার সব রকম মাধুর্য দিয়ে তারা স্বামীর ভালোবাসা জয় করে। কাবলাহুম, অর্থাৎ তাদের আগে, এই শব্দকে তাবারী যুক্ত করেন ৫৫:৪৬ আয়াতে বর্ণিত মানুষদের সঙ্গে, যারা রবের সামনে দাঁড়ানোর ভয় করেছে। অর্থাৎ সেই আয়াতের মানুষদের আগে কেউ এই সঙ্গিনীদের কাছে আসেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Nor Jinn: The Reward Widens",
          "bn": "জিনও নয়: প্রতিদান আরও প্রশস্ত"
        },
        "p": [
          {
            "en": "The words wa-la jann, nor jinn, drew a further remark. Ibn Kathir calls the verse one of the proofs that the believers among the jinn enter Paradise. He quotes Artat ibn al-Mundhir: Damra ibn Habib was asked whether the jinn enter Paradise, and he said yes, and they marry, jinn women for the jinn and human women for humans, and he recited this verse. At-Tabari gives the report through his own chain, with the question put as, do the jinn have a reward? Damra said yes, and drew on this verse.",
            "bn": "ওয়া লা জান, জিনও নয়, এই শব্দগুলো থেকে আরেকটি কথা উঠে এসেছে। ইবন কাসীর আয়াতটিকে সেই প্রমাণগুলোর একটি বলেন, যা দেখায় মুমিন জিনেরা জান্নাতে প্রবেশ করবে। তিনি আরতাত ইবন মুনযিরের কথা আনেন: দামরা ইবন হাবীবকে জিজ্ঞেস করা হলো, জিনেরা কি জান্নাতে যাবে? তিনি বললেন, হ্যাঁ, আর তারা বিয়েও করবে। জিনদের জন্য জিন নারী, মানুষের জন্য মানুষ নারী। তারপর তিনি এ আয়াত পড়লেন। তাবারী নিজের সনদে বর্ণনাটি আনেন, সেখানে প্রশ্ন ছিল: জিনদের কি সওয়াব আছে? দামরা বললেন, হ্যাঁ, আর দলিল হিসেবে এ আয়াত আনলেন।"
          },
          {
            "en": "At-Tabari introduces that report by saying that some people of knowledge drew from this verse that the jinn enter Paradise. Al-Qurtubi makes it the third of his three questions on the verse: it shows that the jinn will enter Paradise and have spouses of their own kind there, and he too cites Damra. Al-Baghawi quotes az-Zajjaj that the verse shows the jinn are like humans in having marital union. These are the commentators' readings of the verse, reported as theirs; the article takes no creedal side.",
            "bn": "তাবারী বর্ণনাটির আগে বলেন, কিছু আলেম এ আয়াত থেকে সিদ্ধান্ত টেনেছেন যে জিনেরা জান্নাতে যাবে। কুরতুবী আয়াতটির উপর তাঁর ৩টি আলোচনার তৃতীয়টি এ নিয়েই করেন: আয়াতটি দেখায়, জিনেরা জান্নাতে যাবে, আর সেখানে নিজেদের জাতের সঙ্গী পাবে। তিনিও দামরার কথা উল্লেখ করেন। বাগাভী যাজ্জাজের কথা আনেন যে, দাম্পত্য মিলনের বেলায় জিনও মানুষের মতো, আয়াতটি তার প্রমাণ। এগুলো তাফসীরকারদের নিজস্ব ব্যাখ্যা, তাঁদের নামেই উল্লেখ করা হলো। এ প্রবন্ধ কোনো আকীদাগত পক্ষ নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Honour Promised, Nothing Ruled",
          "bn": "সম্মানের প্রতিশ্রুতি, কোনো বিধান নয়"
        },
        "p": [
          {
            "en": "One thing should be said plainly. The verse describes the companions given in Paradise to those who feared the standing before their Lord. It is a promise of honour inside a description of reward. It sets no worldly ruling, ranks no woman of this world, and says nothing against any woman today, married or unmarried, by what has or has not happened to her. Its commentators read it as a gift of the Hereafter. No commentary fetched for this verse attaches a hadith to it.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। আয়াতটি জান্নাতের সেই সঙ্গিনীদের বর্ণনা দেয়, যাদের দেওয়া হবে রবের সামনে দাঁড়ানোর ভয় যারা করেছে তাদের। প্রতিদানের বর্ণনার ভেতরে এটি সম্মানের এক প্রতিশ্রুতি। দুনিয়ার কোনো বিধান এ আয়াত থেকে আসে না। দুনিয়ার কোনো নারীর মর্যাদাও এ দিয়ে মাপা হয় না। বিবাহিত হোক বা অবিবাহিত, তার জীবনে কী ঘটেছে বা ঘটেনি, তা নিয়ে আজকের কোনো নারীর বিরুদ্ধে আয়াতটি কিছুই বলে না। তাফসীরকারেরা একে আখিরাতের দান হিসেবেই পড়েন। এ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          },
          {
            "en": "Then the refrain returns at 55:57: so which of the favours of your Lord would you deny? The verse holds two kinds of faithfulness together, eyes that rest on one and a purity no one has touched, and as-Sa'di's gloss runs both ways, each spouse's glance kept on the other. The verse does not command anything here, but a reader who hopes for such faithfulness in the next life has good reason to begin practising its first half now: keeping the eyes, and the heart behind them, for what is rightfully one's own.",
            "bn": "এরপর ৫৫:৫৭ আয়াতে ফিরে আসে সেই প্রশ্ন: অতএব তোমরা তোমাদের রবের কোন কোন নিয়ামত অস্বীকার করবে? আয়াতটি দুই রকম বিশ্বস্ততাকে একসঙ্গে ধরে রাখে: একজনের উপর থেমে থাকা চোখ, আর এমন পবিত্রতা যা কেউ ছোঁয়নি। সা'দীর ব্যাখ্যা দুই দিকেই যায়, স্বামী-স্ত্রী দুজনের দৃষ্টিই একে অপরের উপর রাখা। আয়াত এখানে কোনো আদেশ দেয় না। তবু আখিরাতে এমন বিশ্বস্ততার আশা যে রাখে, তার প্রথম অংশটির চর্চা এখনই শুরু করার যথেষ্ট কারণ তার আছে: নিজের চোখ, আর চোখের পেছনের হৃদয়, শুধু তার জন্য রাখা, যা ন্যায্যভাবে নিজের।"
          }
        ]
      }
    ]
  },
  "55:58": {
    "sections": [
      {
        "h": {
          "en": "Three Words, Two Gems",
          "bn": "তিন শব্দে দুই রত্ন"
        },
        "p": [
          {
            "en": "Ka-annahunna al-yaqutu wa-l-marjan: as if they were rubies and coral. The verse is three words long and has no verb of its own. Its pronoun reaches back past the refrain of 55:57 to 55:56, where women restraining their glances, untouched before by man or jinn, were placed in the gardens. At-Tabari's paraphrase makes the link plain: it is as if these qasirat at-tarf, who are in these two gardens, were the ruby in their clarity. The two gardens are those promised in 55:46 to whoever fears the standing before his Lord.",
            "bn": "কাআন্নাহুন্নাল ইয়াকূতু ওয়াল মারজান: তারা যেন পদ্মরাগ ও প্রবাল। আয়াতে শব্দ মোটে তিনটি, নিজস্ব কোনো ক্রিয়াও নেই। এর সর্বনাম ৫৫:৫৭-এর প্রশ্ন পেরিয়ে ফিরে যায় ৫৫:৫৬-তে। সেখানে বাগানে রাখা হয়েছে সংযত দৃষ্টির নারীদের, যাদের আগে কোনো মানুষ বা জিন স্পর্শ করেনি। তাবারীর ব্যাখ্যায় যোগসূত্রটা পরিষ্কার: দুই বাগানের এই কাসিরাতুত তারফ যেন স্বচ্ছতায় ইয়াকূত। আর এই দুই বাগান সেগুলোই, যার প্রতিশ্রুতি ৫৫:৪৬ দিয়েছে রবের সামনে দাঁড়ানোকে যে ভয় করে তাকে।"
          },
          {
            "en": "Ibn Kathir opens his note with a phrase about purpose: thumma qala yan'atuhunna li-l-khuttab, then He said, describing them for those who would seek them. The likeness, on his reading, is held out to people who still have time to ask for it, and the surah has already named the price at 55:46. Qasirat at-tarf itself, and what the commentators said of the restrained glance, has its own article at 37:48, where the phrase also occurs, and is not retold here. This article stays with the likeness, the reports attached to it, and the restraint the sources keep.",
            "bn": "ইবন কাসীর তাঁর আলোচনা শুরু করেন উদ্দেশ্য বলে দিয়ে: সুম্মা কালা ইয়ান‘আতুহুন্না লিল-খুত্তাব, অর্থাৎ যারা তাঁদের পেতে চায়, তাদের জন্য আল্লাহ তাঁদের গুণ বর্ণনা করলেন। তাঁর পড়া অনুযায়ী উপমাটি তাদের সামনে রাখা, যাদের হাতে চাওয়ার সময় এখনো আছে। দামটা কী, সূরা তা আগেই ৫৫:৪৬-এ বলে দিয়েছে। কাসিরাতুত তারফ শব্দবন্ধ এবং সংযত দৃষ্টি নিয়ে তাফসীরকারদের কথা ৩৭:৪৮-এর আলাদা প্রবন্ধে আছে, এখানে আর বলা হচ্ছে না। এ প্রবন্ধ থাকবে উপমাটির সঙ্গে, এর সঙ্গে জোড়া বর্ণনাগুলোর সঙ্গে, আর সূত্রগুলো যে সংযম ধরে রাখে তার সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Likeness Left Unexplained",
          "bn": "যে উপমার ব্যাখ্যা আয়াতে নেই"
        },
        "p": [
          {
            "en": "The verse names two precious things and does not say in what respect the women resemble them. The two shortest commentaries fill that gap in a line each. The Muyassar: these wives from among the hur are the ruby and the coral fi safa'ihinna wa jamalihinna, in their clarity and their beauty. As-Sa'di: that is li-safa'ihinna wa jamali manzarihinna wa baha'ihinna, for their clarity, the beauty of their appearance, and their splendour. Both put clarity first, and as-Sa'di adds a third quality, baha', which names splendour rather than prettiness alone.",
            "bn": "আয়াতটি দুটি দামি জিনিসের নাম নেয়, কিন্তু কোন দিক থেকে মিল, তা বলে না। সবচেয়ে ছোট দুটি তাফসীর এক লাইনেই সেই ফাঁক পূরণ করে। মুয়াসসার বলে: হুরদের মধ্য থেকে এই স্ত্রীরা ফী সাফাইহিন্না ওয়া জামালিহিন্না, অর্থাৎ স্বচ্ছতায় ও সৌন্দর্যে যেন ইয়াকূত ও মারজান। সা'দী বলেন: লিসাফাইহিন্না ওয়া জামালি মানযারিহিন্না ওয়া বাহাইহিন্না, তাঁদের স্বচ্ছতা, দেখতে সুন্দর হওয়া আর তাঁদের দীপ্তির কারণে। দুজনেই স্বচ্ছতাকে আগে রেখেছেন। সা'দী জুড়েছেন তৃতীয় একটি গুণ, বাহা, যা শুধু রূপ নয়, জাঁকালো দীপ্তির কথা বলে।"
          },
          {
            "en": "The longer commentaries do something more precise. They divide the likeness between the two gems, so that each lends one quality: the ruby its clarity, the marjan its whiteness. That division, and a small disagreement inside it about what marjan means here, is the subject of the next two sections. None of the commentaries consulted for this verse stops to discuss the particle ka-anna, as if, or why the comparison is left unexplained, so this article offers no theory of its own about the grammar and moves on to what they did say.",
            "bn": "বড় তাফসীরগুলো আরও সূক্ষ্ম কাজ করে। তারা উপমাটিকে দুই রত্নের মধ্যে ভাগ করে দেয়, যাতে প্রত্যেকে একটি করে গুণ দেয়। ইয়াকূত দেয় স্বচ্ছতা, মারজান দেয় শুভ্রতা। এই ভাগ, আর এখানে মারজান মানে কী, তা নিয়ে এর ভেতরের ছোট একটি মতভেদ, পরের দুই অংশের বিষয়। কাআন্না অর্থাৎ 'যেন' অব্যয়টি নিয়ে, কিংবা মিলের দিকটা কেন খুলে বলা হয়নি তা নিয়ে, এ আয়াতের জন্য দেখা কোনো তাফসীর থামেনি। তাই ব্যাকরণ নিয়ে এ প্রবন্ধ নিজের কোনো তত্ত্ব দাঁড় করাচ্ছে না। তাঁরা যা বলেছেন, সেদিকেই এগোনো যাক।"
          }
        ]
      },
      {
        "h": {
          "en": "The Thread Inside the Stone",
          "bn": "পাথরের ভেতরের সুতো"
        },
        "p": [
          {
            "en": "Ibn Kathir reports the common reading from a line of early authorities: Mujahid, al-Hasan, as-Suddi, Ibn Zayd and others said fi safa' al-yaqut wa bayad al-marjan, in the clarity of the ruby and the whiteness of the marjan. At-Tabari records the same pair from Sufyan, and in three chains from Qatada. One of Qatada's wordings makes the joining explicit: shubbiha bihinna safa' al-yaqut fi bayad al-marjan, the likeness drawn for them is the clarity of the ruby within the whiteness of the marjan. On this reading the two gems are not two pictures but one quality laid over another.",
            "bn": "ইবন কাসীর আগের যুগের একদল আলিমের সাধারণ পাঠটি জানান। মুজাহিদ, হাসান, সুদ্দী, ইবন যায়দ ও আরও অনেকে বলেছেন: ফী সাফাইল ইয়াকূত ওয়া বায়াদিল মারজান, ইয়াকূতের স্বচ্ছতায় আর মারজানের শুভ্রতায়। তাবারী একই জোড়া বর্ণনা করেন সুফইয়ান থেকে, আর তিনটি সনদে কাতাদা থেকে। কাতাদার একটি ভাষ্যে দুটিকে জুড়ে দেওয়ার কথা সরাসরি এসেছে: শুব্বিহা বিহিন্না সাফাআল ইয়াকূতি ফী বায়াদিল মারজান। অর্থাৎ মারজানের শুভ্রতার ভেতরে ইয়াকূতের স্বচ্ছতা, এই দিয়ে তাঁদের উপমা দেওয়া হয়েছে। এ পাঠে দুই রত্ন আলাদা দুটি ছবি নয়, একটি গুণের উপর আরেকটি গুণের প্রলেপ।"
          },
          {
            "en": "At-Tabari's own gloss goes further and gives the clarity a particular sense. They are, he writes, like the ruby in their clarity, al-yaqut alladhi yura al-silk alladhi fihi min wara'ih, the ruby whose thread inside is seen from behind it; so too the marrow of their shins is seen from behind their bodies; and in their beauty they are the ruby and the marjan. He adds that the people of interpretation said much the same. The image of the threaded stone is not his own invention: it comes from a narration through 'Abdullah ibn Mas'ud (RA), which needs a section to itself.",
            "bn": "তাবারীর নিজের ব্যাখ্যা আরও এক ধাপ এগিয়ে স্বচ্ছতাকে একটি নির্দিষ্ট অর্থ দেয়। তিনি লেখেন, স্বচ্ছতায় তাঁরা সেই ইয়াকূতের মতো, যার ভেতরে রাখা সুতো পেছন থেকে দেখা যায়। ঠিক তেমনি তাঁদের দেহের আড়াল থেকে পায়ের নলার মজ্জা দেখা যায়। আর সৌন্দর্যে তাঁরা ইয়াকূত ও মারজান। তিনি যোগ করেন, ব্যাখ্যাকারেরাও প্রায় একই কথা বলেছেন। সুতো-গলানো পাথরের ছবিটা তাঁর নিজের বানানো নয়। এটি এসেছে আবদুল্লাহ ইবন মাসঊদ (রাঃ)-এর সূত্রে আসা একটি বর্ণনা থেকে, যার জন্য আলাদা একটি অংশ দরকার।"
          }
        ]
      },
      {
        "h": {
          "en": "Coral, or the Whiteness of Pearl",
          "bn": "প্রবাল, নাকি মুক্তার শুভ্রতা"
        },
        "p": [
          {
            "en": "The English rendering used here says coral, and the Bengali says prabal. Yet the early reports speak of the whiteness of the marjan, and Ibn Kathir draws the consequence in a short clause: fa-ja'alu al-marjan hahuna al-lu'lu', so here they took marjan to be the pearl. At-Tabari's report from Ibn Zayd says it in so many words: like the ruby in clarity and the marjan in whiteness; the clarity is the clarity of the ruby, and the whiteness is bayad al-lu'lu', the whiteness of the pearl.",
            "bn": "এখানে ব্যবহৃত ইংরেজি অনুবাদে আছে কোরাল, বাংলায় প্রবাল। অথচ প্রাচীন বর্ণনাগুলো মারজানের শুভ্রতার কথা বলে। ইবন কাসীর ছোট্ট এক বাক্যে এর ফল টেনে আনেন: ফাজা‘আলুল মারজানা হাহুনাল লু'লু'। অর্থাৎ এখানে তাঁরা মারজানকে মুক্তা ধরেছেন। তাবারী ইবন যায়দ থেকে যে বর্ণনা আনেন, তাতে কথাটা একেবারে খোলাখুলি। স্বচ্ছতায় তাঁরা ইয়াকূতের মতো, শুভ্রতায় মারজানের মতো। স্বচ্ছতা মানে ইয়াকূতের স্বচ্ছতা, আর শুভ্রতা মানে বায়াদুল লু'লু', মুক্তার শুভ্রতা।"
          },
          {
            "en": "Not every report puts it that way. At-Tabari's report from as-Suddi reads safa' al-yaqut wa husn al-marjan, the clarity of the ruby and the beauty of the marjan, naming beauty rather than whiteness. Ibn Kathir, for his part, lists as-Suddi among those who said whiteness. At-Tabari's report from al-Hasan keeps to whiteness alone: fi bayad al-marjan. At-Tabari's own paraphrase, as the last section showed, ends with beauty too: in their beauty they are the ruby and the marjan. So the second gem lends whiteness in most of the reports and beauty in some, and the identification with pearl is stated by Ibn Zayd and drawn out by Ibn Kathir.",
            "bn": "সব বর্ণনা অবশ্য একভাবে বলে না। তাবারী সুদ্দী থেকে যা আনেন তাতে আছে সাফাউল ইয়াকূত ওয়া হুসনুল মারজান, ইয়াকূতের স্বচ্ছতা আর মারজানের সৌন্দর্য। এখানে শুভ্রতা নয়, সৌন্দর্যের কথা। অথচ ইবন কাসীর সুদ্দীকে গুনেছেন শুভ্রতার কথা বলা আলিমদের মধ্যে। হাসান থেকে তাবারীর বর্ণনায় শুধু শুভ্রতা: ফী বায়াদিল মারজান। আগের অংশে দেখা গেছে, তাবারীর নিজের ব্যাখ্যাও শেষ হয় সৌন্দর্য দিয়ে: সৌন্দর্যে তাঁরা ইয়াকূত ও মারজান। তাহলে দ্বিতীয় রত্নটি বেশির ভাগ বর্ণনায় দেয় শুভ্রতা, কয়েকটিতে সৌন্দর্য। আর মারজানকে মুক্তা বলে চিহ্নিত করার কথা স্পষ্ট বলেছেন ইবন যায়দ, তা থেকে সিদ্ধান্ত টেনেছেন ইবন কাসীর।"
          },
          {
            "en": "This is a small difference, and it is best kept as one. The translations give the word its common sense; the early authorities quoted here heard whiteness in it, and some of them pearl. None of the commentaries consulted for this verse argues the point out or calls the other view mistaken, so this article does not settle it either. On every reading the likeness praises the same thing: a beauty of colour joined to a clarity that nothing clouds, offered by Allah as part of what He has prepared.",
            "bn": "মতভেদটা ছোট, আর ছোট মতভেদ হিসেবেই একে রাখা ভালো। অনুবাদে শব্দটির প্রচলিত অর্থই এসেছে। এখানে উদ্ধৃত প্রাচীন আলিমেরা এতে শুভ্রতা শুনেছেন, তাঁদের কেউ কেউ মুক্তা। এ আয়াতের জন্য দেখা কোনো তাফসীর বিষয়টি নিয়ে বিতর্ক করেনি, অন্য মতকে ভুলও বলেনি। তাই এ প্রবন্ধও কোনো রায় দিচ্ছে না। যে পাঠই ধরা হোক, উপমাটি একই জিনিসের প্রশংসা করে। রঙের সৌন্দর্য, তার সঙ্গে এমন স্বচ্ছতা যাকে কিছুই ঘোলা করে না। আর এ সবই আল্লাহ তাঁর প্রস্তুত করা নিয়ামতের অংশ হিসেবে সামনে রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibn Mas'ud's Words, or the Prophet's",
          "bn": "ইবন মাসঊদের কথা, নাকি নবীর ﷺ"
        },
        "p": [
          {
            "en": "At-Tirmidhi records the narration in his Jami' (2533), and it is quoted here in the published English. 'Abdullah bin Mas'ud narrated that the Prophet ﷺ said: \"Indeed, a woman from the wives of the people of Paradise, the whiteness of her shin is visible through seventy garments until her marrow is seen, and that is because Allah, the Exalted, says: As if they are corundum and Marjan. So, as for the corundum, it is a stone that if you were to enter a wire through it, then you polished its cloudiness away, you would surely be able to see it through it.\" Corundum is the translator's word for yaqut.",
            "bn": "তিরমিযী তাঁর জামি‘-তে (২৫৩৩) বর্ণনাটি এনেছেন। এখানে তা প্রকাশিত ইংরেজি থেকে বাংলায় দেওয়া হলো। আবদুল্লাহ ইবন মাসঊদ (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: \"জান্নাতবাসীদের স্ত্রীদের মধ্যে একজন নারীর পায়ের নলার শুভ্রতা সত্তরটি পোশাকের ভেতর দিয়েও দেখা যায়, এমনকি তার মজ্জাও দেখা যায়। কারণ মহান আল্লাহ বলেন: তারা যেন ইয়াকূত ও মারজান। আর ইয়াকূত হলো এমন এক পাথর, যার ভেতর দিয়ে তুমি যদি সুতো ঢুকিয়ে দাও, তারপর তার ঘোলাটে ভাব ঘষে পরিষ্কার করো, তবে নিশ্চয়ই তার ভেতর দিয়ে সুতোটা দেখতে পাবে।\" ইংরেজি অনুবাদক ইয়াকূতের জায়গায় কোরান্ডাম শব্দ ব্যবহার করেছেন।"
          },
          {
            "en": "At-Tirmidhi does not leave the matter there. In the entry that follows (2534) he gives the same narration from Ibn Mas'ud through Abu al-Ahwas, similar in meaning, and notes that it was not raised to the Prophet ﷺ. Then he weighs the two: this is more correct than the narration of 'Abidah bin Humaid, and Jarir and more than one other reported it from 'Ata' bin as-Sa'ib without raising it. He closes: the companions of 'Ata' did not narrate it in marfu' form, wa hadha asahh, and this is more correct.",
            "bn": "তিরমিযী কথাটা এখানেই শেষ করেননি। পরের হাদীসে (২৫৩৪) তিনি একই বর্ণনা আনেন আবুল আহওয়াসের সূত্রে, ইবন মাসঊদ থেকে, অর্থে প্রায় একই। সঙ্গে জানান, এ সূত্রে কথাটি নবী ﷺ পর্যন্ত পৌঁছানো হয়নি। তারপর তিনি দুটিকে মেপে দেখেন। তাঁর মতে এটি আবীদা ইবন হুমাইদের বর্ণনার চেয়ে বেশি সঠিক। জারীর এবং আরও অনেকে আতা ইবনুস সাইব থেকে এটি বর্ণনা করেছেন নবী ﷺ পর্যন্ত না পৌঁছিয়ে। শেষে তিনি বলেন: আতার শিষ্যরা এটি মারফূ‘ আকারে বর্ণনা করেননি, ওয়া হাযা আসাহ্হ, আর এটিই বেশি সঠিক।"
          },
          {
            "en": "So by the collector's own judgement, the sounder form stops at Ibn Mas'ud (RA): the words are his, not the Prophet's ﷺ. Al-Qurtubi gives at-Tirmidhi's raised form and adds wa yurwa mawqufan, it is also reported as stopping at the Companion. Ibn Kathir notes that at-Tirmidhi recorded it, then recorded it stopped and said that was more correct. At-Tabari carries the raised chain once and the form stopped at Ibn Mas'ud twice, and in one of these Ibn Mas'ud asks: do you not see that the ruby is a stone, and if you put a thread in it you would see the thread from behind the stone?",
            "bn": "তাহলে সংকলকের নিজের বিচারে বেশি নির্ভরযোগ্য রূপটি থেমে যায় ইবন মাসঊদ (রাঃ)-এ। কথাগুলো তাঁর, নবী ﷺ-এর নয়। কুরতুবী তিরমিযীর মারফূ‘ রূপটি দিয়ে যোগ করেন: ওয়া ইউরওয়া মাওকূফান, এটি সাহাবী পর্যন্ত থেমে থাকা রূপেও বর্ণিত। ইবন কাসীর জানান, তিরমিযী এটি বর্ণনা করেছেন, তারপর মাওকূফ রূপেও এনেছেন এবং সেটিকে বেশি সঠিক বলেছেন। তাবারী মারফূ‘ সনদটি আনেন একবার, আর ইবন মাসঊদে থেমে যাওয়া রূপ দুবার। তার একটিতে ইবন মাসঊদ জিজ্ঞেস করেন: তুমি কি দেখো না, ইয়াকূত তো একটা পাথর, তাতে সুতো ঢোকালে পাথরের পেছন থেকে সুতোটা দেখা যায়?"
          }
        ]
      },
      {
        "h": {
          "en": "Red Drink in White Glass",
          "bn": "সাদা কাচে লাল পানীয়"
        },
        "p": [
          {
            "en": "A second image runs beside the first, and three of the commentaries carry it. At-Tabari, al-Qurtubi and al-Baghawi all record 'Amr ibn Maymun, the man through whom Ibn Mas'ud's report passes in every chain above, saying in his own words: a woman of the hur al-'in wears seventy garments, and the marrow of her shin is seen from behind them kama yura al-sharab al-ahmar fi al-zujaja al-bayda', as red drink is seen in a white glass. It is reported as his saying, not as a narration from the Prophet ﷺ.",
            "bn": "প্রথম ছবির পাশাপাশি আরেকটি ছবিও আছে, তিনটি তাফসীরে তা এসেছে। তাবারী, কুরতুবী ও বাগাভী সবাই আমর ইবন মাইমূনের কথা বর্ণনা করেন। ওপরের প্রতিটি সনদে ইবন মাসঊদের বর্ণনা তাঁর হাত দিয়েই এসেছে। তিনি নিজের ভাষায় বলেন: হুরুল ‘ঈনের একজন নারী সত্তরটি পোশাক পরে থাকে, আর সেগুলোর আড়াল থেকে তার পায়ের নলার মজ্জা দেখা যায়, কামা ইউরাশ শারাবুল আহমারু ফিয যুজাজাতিল বায়দা, যেমন সাদা কাচের পাত্রে লাল পানীয় দেখা যায়। এটি তাঁর নিজের উক্তি হিসেবেই বর্ণিত, নবী ﷺ-এর হাদীস হিসেবে নয়।"
          },
          {
            "en": "Set side by side, the thread in the stone and the drink in the glass say one thing. Each is something seen through something else, and in each the outer layer hides nothing because it is pure. That is how at-Tabari reads safa', and the Muyassar and as-Sa'di keep the same word without the picture. The texts say no more than this. They give no further detail of body or form, and this article does not supply any. What they praise is a purity so complete that the outward does not conceal the inward.",
            "bn": "পাথরের ভেতরের সুতো আর কাচের ভেতরের পানীয়, দুটিকে পাশাপাশি রাখলে একই কথা বলে। দুটিতেই একটা জিনিস আরেকটার ভেতর দিয়ে দেখা যায়। আর বাইরের আবরণ কিছুই লুকায় না, কারণ সে নিজেই নির্মল। তাবারী সাফা শব্দটি এভাবেই পড়েন। মুয়াসসার ও সা'দী ছবিটা না এনে একই শব্দ ধরে রাখেন। সূত্রগুলো এর বেশি কিছু বলে না। দেহ বা গড়ন নিয়ে আর কোনো খুঁটিনাটি তারা দেয় না, এ প্রবন্ধও দেবে না। তারা যার প্রশংসা করে, তা এমন পূর্ণ নির্মলতা, যেখানে বাইরেটা ভেতরটাকে ঢেকে রাখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sahih Report Set Alongside",
          "bn": "পাশে রাখা এক সহীহ বর্ণনা"
        },
        "p": [
          {
            "en": "Sahih Muslim (2834a) records that people argued, out of pride or in discussion, whether men or women would be more in Paradise. Abu Hurayrah (RA) answered with the Prophet's ﷺ words, quoted in the published English: \"The (members) of the first group to get into Paradise would have their faces as bright as full moon during the night, and the next to this group would have their faces as bright as the shining stars in the sky, and every person would have two wives and the marrow of their shanks would glimmer beneath the flesh and there would be none without a wife in Paradise.\"",
            "bn": "সহীহ মুসলিম (২৮৩৪ক) জানায়, লোকেরা গর্ব করে কিংবা আলোচনার ছলে তর্ক করছিল, জান্নাতে পুরুষ বেশি হবে নাকি নারী। আবু হুরায়রা (রাঃ) জবাবে নবী ﷺ-এর কথা শোনান, প্রকাশিত ইংরেজি থেকে: \"জান্নাতে প্রথম যে দল প্রবেশ করবে, তাদের চেহারা হবে পূর্ণিমার রাতের চাঁদের মতো উজ্জ্বল। তাদের পরের দলের চেহারা হবে আকাশের ঝলমলে তারার মতো। প্রত্যেকের দুজন স্ত্রী থাকবে, মাংসের নিচে তাদের পায়ের নলার মজ্জা ঝিলিক দেবে। আর জান্নাতে স্ত্রীহীন কেউ থাকবে না।\""
          },
          {
            "en": "Ibn Kathir cites it on this verse, and adds that the hadith is in both Sahihs through Hammam ibn Munabbih and Abu Zur'a; al-Baghawi quotes it with his own chain, by way of al-A'raj. The marrow clause is the link: the same transparency the commentators find in the ruby. Al-Bukhari's wording by Hammam's route is quoted in full at 19:62 and is not repeated here. The hadith is not tied to the words of this verse. Ibn Kathir places it beside the verse because it describes the same people; neither he nor Muslim says it explains ka-annahunna.",
            "bn": "ইবন কাসীর এ আয়াতের আলোচনায় এটি আনেন এবং যোগ করেন, হাম্মাম ইবন মুনাব্বিহ ও আবু যুর‘আর সূত্রে হাদীসটি দুই সহীহ গ্রন্থেই আছে। বাগাভী নিজের সনদে, আ‘রাজের সূত্র ধরে, এটি উদ্ধৃত করেন। যোগসূত্র হলো মজ্জার কথাটি, তাফসীরকারেরা ইয়াকূতের মধ্যে যে স্বচ্ছতা দেখেন, সেটিই। হাম্মামের সূত্রে বুখারীর পূর্ণ ভাষ্য ১৯:৬২-এর প্রবন্ধে আছে, এখানে আবার দেওয়া হলো না। হাদীসটি এ আয়াতের শব্দের সঙ্গে সরাসরি বাঁধা নয়। একই মানুষদের বর্ণনা দেয় বলে ইবন কাসীর এটি আয়াতের পাশে রেখেছেন। তিনি বা মুসলিম কেউই বলেননি যে এটি কাআন্নাহুন্নার ব্যাখ্যা।"
          }
        ]
      },
      {
        "h": {
          "en": "Clear All the Way Through",
          "bn": "ভেতর পর্যন্ত স্বচ্ছ"
        },
        "p": [
          {
            "en": "The refrain returns at once, at 55:59: so which of the favours of your Lord would you deny? Then 55:60 asks whether the reward for good is anything but good, and that verse has its own article. The placement matters. The likeness stands between a promise and a question, and the question treats it as a favour to be acknowledged. It is not offered as a picture to dwell on for its own sake, and the commentators' brevity on it, a line or two each beyond the reports, keeps to that.",
            "bn": "প্রশ্নটি সঙ্গে সঙ্গে ফিরে আসে ৫৫:৫৯-এ: অতএব তোমরা তোমাদের রবের কোন কোন নিয়ামত অস্বীকার করবে? তারপর ৫৫:৬০ জিজ্ঞেস করে, উত্তম কাজের প্রতিদান উত্তম ছাড়া আর কী হতে পারে। সে আয়াতের আলাদা প্রবন্ধ আছে। আয়াতের অবস্থানটা লক্ষ করার মতো। উপমাটি দাঁড়িয়ে আছে একটি প্রতিশ্রুতি আর একটি প্রশ্নের মাঝখানে, আর প্রশ্নটি একে গণ্য করে স্বীকার করার মতো এক নিয়ামত হিসেবে। নিছক কল্পনায় ডুবে থাকার ছবি হিসেবে একে সামনে রাখা হয়নি। বর্ণনাগুলোর বাইরে তাফসীরকারেরা এক-দুই লাইনের বেশি বলেননি, সেই সংযম এ কথাই মেনে চলে।"
          },
          {
            "en": "What follows is this article's own reading, not a commentator's. The quality the sources praise most is a clarity in which what is inside shows through what covers it. Nobody can make himself a ruby, but the image can still be held up as a mirror. Does what I carry inside match what I show? Would I be content for it to be seen through? And the longing the verse awakens has a direction the surah has already given at 55:46: not towards the imagination, but towards fearing the standing before the Lord, and living accordingly.",
            "bn": "এখান থেকে যা বলা হচ্ছে, তা এ প্রবন্ধের নিজের পাঠ, কোনো তাফসীরকারের নয়। সূত্রগুলো যে গুণের প্রশংসা সবচেয়ে বেশি করে, তা এমন স্বচ্ছতা যেখানে ঢাকনার ভেতর দিয়ে ভেতরটা দেখা যায়। কেউ নিজেকে ইয়াকূত বানাতে পারে না। তবু ছবিটা আয়নার মতো সামনে ধরা যায়। আমার ভেতরে যা আছে, বাইরে যা দেখাই তার সঙ্গে কি তা মেলে? কেউ ভেতর পর্যন্ত দেখে ফেললে কি আমি স্বস্তিতে থাকব? আর আয়াতটি যে আকুলতা জাগায়, তার দিক সূরা আগেই ৫৫:৪৬-এ ঠিক করে দিয়েছে। কল্পনার দিকে নয়, রবের সামনে দাঁড়ানোর ভয়ের দিকে, আর সেই ভয় অনুযায়ী জীবন গড়ার দিকে।"
          }
        ]
      }
    ]
  },
  "55:60": {
    "sections": [
      {
        "h": {
          "en": "Five Words Between Two Pairs",
          "bn": "দুই জোড়া বাগানের মাঝে পাঁচ শব্দ"
        },
        "p": [
          {
            "en": "Hal jaza'u al-ihsani illa al-ihsan: is the reward of ihsan anything but ihsan? The verse is five Arabic words, and it opens and closes on the same noun. It does not stand on its own. From 55:46 the surah has been describing two gardens for whoever fears the standing before his Lord; 55:54 showed their people reclining on couches lined with brocade, with the fruit of both gardens hanging low, and 55:56 and 55:58 described their wives. Then the description stops, and a question takes its place.",
            "bn": "হাল জাযাউল ইহসানি ইল্লাল ইহসান: ইহসানের প্রতিদান কি ইহসান ছাড়া আর কিছু? আরবিতে মাত্র পাঁচটি শব্দ। শুরু আর শেষ, দুই জায়গাতেই একই শব্দ। আয়াতটি একা দাঁড়িয়ে নেই। ৫৫:৪৬ থেকে সূরাটি দুটি বাগানের বর্ণনা দিয়ে আসছে, যা তার জন্য, যে রবের সামনে দাঁড়ানোর ভয় রাখে। ৫৫:৫৪ দেখিয়েছে, জান্নাতিরা রেশমি আস্তরের বিছানায় হেলান দিয়ে আছে, আর দুই বাগানের ফল ঝুলে আছে হাতের নাগালে। ৫৫:৫৬ ও ৫৫:৫৮ তাদের স্ত্রীদের কথা বলেছে। এরপর বর্ণনা থামে, আর সেখানে আসে একটি প্রশ্ন।"
          },
          {
            "en": "What follows is just as deliberate. The refrain comes at 55:61, so which of the favours of your Lord will you two deny, one of the thirty-one times the surah repeats it. Then 55:62 opens a second description: and besides these two are two other gardens, a pair that runs to 55:77. So the verse sits between the two pairs, closing the account of the first. As the fourth section shows, at-Tabari reads it as the summary of everything described from 55:46 to 55:58, which makes the gardens the answer to its question.",
            "bn": "পরের অংশও ভেবেচিন্তে সাজানো। ৫৫:৬১ আয়াতে আসে ধুয়া: অতএব তোমরা উভয়ে তোমাদের রবের কোন কোন নিয়ামত অস্বীকার করবে? সূরায় এই ধুয়া এসেছে একত্রিশবার, এটি তার একটি। তারপর ৫৫:৬২ শুরু করে নতুন বর্ণনা: এ দুটি ছাড়া আরও দুটি বাগান আছে। এই দ্বিতীয় জোড়ার বর্ণনা চলে ৫৫:৭৭ পর্যন্ত। তাহলে আয়াতটির জায়গা দুই জোড়ার ঠিক মাঝখানে, প্রথম জোড়ার বর্ণনার সমাপ্তি হিসেবে। চতুর্থ অংশে দেখা যাবে, তাবারী একে ৫৫:৪৬ থেকে ৫৫:৫৮ পর্যন্ত সব বর্ণনার সারকথা হিসেবে পড়েন। তাহলে বাগানগুলোই এ প্রশ্নের উত্তর।"
          }
        ]
      },
      {
        "h": {
          "en": "When Hal Means No",
          "bn": "‘হাল’ যখন অস্বীকারের সুর"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens his comment with the particle itself. Hal, he says, comes in speech in four senses. It can mean qad, indeed, as in hal ata 'ala al-insani hinun min ad-dahr (76:1). It can be a true question, as when the people of the Garden ask the people of the Fire, have you found what your Lord promised to be true (7:44). It can carry a command, as in fa-hal antum muntahun, so will you desist (5:91), said of wine and gambling.",
            "bn": "কুরতুবী আলোচনা শুরু করেন অব্যয়টি দিয়েই। তাঁর মতে, কথায় ‘হাল’ আসে চারটি অর্থে। কখনো এর মানে ‘কাদ’, অর্থাৎ নিশ্চয়ই, যেমন হাল আতা আলাল ইনসানি হীনুম মিনাদ দাহর (৭৬:১)। কখনো তা সত্যিকারের প্রশ্ন। যেমন জান্নাতিরা জাহান্নামিদের জিজ্ঞেস করবে: তোমাদের রব যে ওয়াদা দিয়েছিলেন, তা কি তোমরা সত্য পেয়েছ? (৭:৪৪)। কখনো তাতে থাকে আদেশ, যেমন মদ ও জুয়ার প্রসঙ্গে ফাহাল আনতুম মুনতাহূন: তবে কি তোমরা বিরত হবে? (৫:৯১)।"
          },
          {
            "en": "The fourth sense is that of ma, not, in a denial. His example is fa-hal 'ala ar-rusuli illa al-balagh, is anything laid on the messengers but the conveying (16:35), and he places this verse beside it. Al-Baghawi and Ibn Kathir gloss in the same way, opening their explanations with ma rather than hal. So the verse does not wait for an answer. It denies, in the form of a question, that the reward of ihsan could be anything other than ihsan, and the word illa, except, seals the denial.",
            "bn": "চতুর্থ অর্থে ‘হাল’ হয়ে যায় ‘মা’, অর্থাৎ ‘না’, অস্বীকারের সুরে। কুরতুবীর উদাহরণ ফাহাল আলার রুসুলি ইল্লাল বালাগ: রাসূলদের দায়িত্ব কি পৌঁছে দেওয়া ছাড়া আর কিছু? (১৬:৩৫)। এর পাশেই তিনি রাখেন আমাদের আয়াতটি। বাগাভী ও ইবন কাসীরও একইভাবে ব্যাখ্যা করেন। দুজনেরই ব্যাখ্যা শুরু হয় ‘হাল’ দিয়ে নয়, ‘মা’ দিয়ে। তাই এ প্রশ্ন কোনো উত্তরের অপেক্ষায় নেই। প্রশ্নের চেহারায় এটি অস্বীকার করে যে ইহসানের প্রতিদান ইহসান ছাড়া অন্য কিছু হতে পারে। আর ‘ইল্লা’, অর্থাৎ ‘ছাড়া’, সেই অস্বীকারকে পাকা করে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Good Done Here, Repaid There",
          "bn": "এখানে করা ভালো, ওখানে ফেরা ভালো"
        },
        "p": [
          {
            "en": "The plainest reading is shared across the commentaries. Ibn Kathir: there is nothing for whoever did good work in this world except that good is done to him in the abode of the Hereafter. Al-Baghawi says almost the same: the reward of whoever did good in this world is only that good be done to him in the Hereafter. The Muyassar names that good outright: being treated well with Paradise. Ma'arif al-Qur'an calls the verse a principle, that a good deed attracts a good reward.",
            "bn": "সবচেয়ে সরল পাঠটি প্রায় সব তাফসীরেই আছে। ইবন কাসীর বলেন: দুনিয়ায় যে ভালো আমল করেছে, আখিরাতে তার প্রতি ভালো আচরণ ছাড়া তার জন্য আর কিছু নেই। বাগাভীর কথাও প্রায় একই: দুনিয়ায় যে ভালো করেছে, তার প্রতিদান এটুকুই যে আখিরাতে তার প্রতি ভালো করা হবে। মুয়াসসার সেই ভালোটার নাম সরাসরি বলে দেয়: জান্নাত দিয়ে তাকে সম্মান করা। মাআরিফুল কুরআন আয়াতটিকে একটি নীতি বলে: ভালো কাজ ভালো প্রতিদান টেনে আনে।"
          },
          {
            "en": "Ibn Kathir sets the verse beside another. He cites 10:26: li-lladhina ahsanu al-husna wa-ziyadah, for those who did good is the best, and more. There the doers of good are named with the same root, and their reward is called by a word from it too. The abridged English Ibn Kathir puts his point this way: in the Hereafter, all that is good and righteous is the only fitting reward for those who did good in this life. In both verses the deed and its return are named from the same root.",
            "bn": "ইবন কাসীর আয়াতটির পাশে আরেকটি আয়াত রাখেন। তিনি উদ্ধৃত করেন ১০:২৬: লিল্লাযীনা আহসানুল হুসনা ওয়া যিয়াদাহ, যারা ভালো কাজ করেছে, তাদের জন্য আছে সর্বোত্তম প্রতিদান, আর আরও বেশি। সেখানে ভালো কাজের লোকদের পরিচয় এসেছে একই ধাতু থেকে, আর তাদের প্রতিদানের নামও সেই ধাতুরই শব্দ। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ কথাটা এভাবে বলে: দুনিয়ায় যারা ভালো করেছে, আখিরাতে সব ভালো ও কল্যাণই তাদের একমাত্র যোগ্য প্রতিদান। দুই আয়াতেই আমল আর তার প্রতিদান একই ধাতুর নামে।"
          },
          {
            "en": "At-Tabari carries the early voices behind this reading. Qatadah put it in four Arabic words: 'amilu khayran fa-juzu khayran, they did good and were repaid with good. Ibn Zayd spoke in the voice of the Giver: when they did good in this world, We did good to them; We admitted them into Paradise. Al-Qurtubi names Ibn Zayd for the general gloss as well. None of these voices adds a condition to the verse. They state the exchange in its simplest form: good from the servant, good from his Lord in return.",
            "bn": "এই পাঠের পেছনে প্রথম যুগের যাঁদের কথা, তাবারী তা সংরক্ষণ করেছেন। কাতাদা বলেছেন আরবির চারটি শব্দে: আমিলূ খাইরান ফাজূযূ খাইরা, তারা ভালো করেছে, তাই ভালো প্রতিদান পেয়েছে। ইবন যায়দ কথাটা বলেছেন দাতার জবানিতে: দুনিয়ায় তারা যখন ভালো করেছে, আমরাও তাদের প্রতি ভালো করেছি, তাদের জান্নাতে প্রবেশ করিয়েছি। কুরতুবীও সাধারণ ব্যাখ্যাটি ইবন যায়দের নামেই এনেছেন। এঁদের কেউ আয়াতের সঙ্গে নতুন কোনো শর্ত জোড়েননি। তাঁরা লেনদেনটা বলেছেন একেবারে সরল রূপে: বান্দার দিক থেকে ভালো, বিনিময়ে রবের দিক থেকে ভালো।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear of the Standing, Repaid",
          "bn": "দাঁড়ানোর ভয়, তার প্রতিদান"
        },
        "p": [
          {
            "en": "At-Tabari ties the verse back to where the passage began. He paraphrases: is the reward of fearing the standing before Allah, for whoever feared it and so did his work well in the world and obeyed his Lord, anything but that his Lord does good to him in the Hereafter? And that good, he says, is what these verses described, from wa-li-man khafa maqama rabbihi jannatan (55:46) to ka-annahunna al-yaqutu wa-l-marjan (55:58). He adds that the people of interpretation said the same, though their wording differed.",
            "bn": "তাবারী আয়াতটিকে বেঁধে দেন অংশটির শুরুর সঙ্গে। তাঁর ব্যাখ্যা: আল্লাহর সামনে দাঁড়ানোকে যে ভয় করেছে, সেই ভয়ে দুনিয়ায় নিজের আমল সুন্দর করেছে আর রবের আনুগত্য করেছে, তার প্রতিদান কি এ ছাড়া কিছু যে আখিরাতে তার রব তার প্রতি ইহসান করবেন? সেই ইহসান কী, তাও তিনি বলেন: ওয়া লিমান খাফা মাকামা রাব্বিহী জান্নাতান (৫৫:৪৬) থেকে কাআন্নাহুন্নাল ইয়াকূতু ওয়াল মারজান (৫৫:৫৮) পর্যন্ত আয়াতগুলোতে যা বর্ণনা করা হয়েছে। তিনি যোগ করেন, তাফসীরকারেরা ভিন্ন ভিন্ন শব্দে একই কথা বলেছেন।"
          },
          {
            "en": "One of the reports he gives makes the link plain. Ibn Zayd said: do you not see that He mentioned them, their dwellings, their wives and the rivers He prepared for them, and then said hal jaza'u al-ihsani illa al-ihsan? On this reading the reward has already been shown, item by item, before it is named. The meaning of 55:46 itself, the fear of standing before one's Lord, is being worked out in the article on 55:46 and 55:47; here it is enough that at-Tabari makes that fear the ihsan being repaid.",
            "bn": "তাঁর আনা একটি বর্ণনায় যোগসূত্রটা পরিষ্কার। ইবন যায়দ বলেছেন: তুমি কি দেখো না, আল্লাহ তাদের কথা বললেন, তাদের বাসস্থান, তাদের স্ত্রী আর তাদের জন্য তৈরি নদীগুলোর কথা বললেন, তারপর বললেন হাল জাযাউল ইহসানি ইল্লাল ইহসান? এই পাঠে প্রতিদানের নাম আসার আগেই তা একে একে দেখানো হয়ে গেছে। ৫৫:৪৬ আয়াতের অর্থ, অর্থাৎ রবের সামনে দাঁড়ানোর ভয়, আলাদা করে আলোচিত হচ্ছে ৫৫:৪৬ ও ৫৫:৪৭ আয়াতের প্রবন্ধে। এখানে এটুকুই যথেষ্ট যে তাবারী সেই ভয়কেই প্রতিদানযোগ্য ইহসান ধরেছেন।"
          },
          {
            "en": "As-Sa'di widens what counts as the ihsan. In his words it is ihsan in the worship of the Creator and in benefiting His servants, and its reward is abundant recompense, the great triumph, lasting bliss and a life free of harm. He ends: so these are the two high gardens, for those brought near. Ma'arif al-Qur'an likewise reads the principle after a description of two gardens for the intimate believers. Both set this first pair high; what min dunihima means for the second pair in 55:62 is taken up in that verse's article.",
            "bn": "সা'দী ইহসানের পরিধি আরও বড় করে দেখেন। তাঁর ভাষায়, ইহসান হলো স্রষ্টার ইবাদতে ইহসান, আর তাঁর বান্দাদের উপকার করা। এর প্রতিদান বিপুল সওয়াব, মহাসাফল্য, স্থায়ী নিয়ামত আর নিরাপদ জীবন। শেষে তিনি বলেন: এ দুটি উঁচু বাগান মুকাররাবীনের জন্য, অর্থাৎ যাঁদের আল্লাহর নিকটে আনা হয়েছে। মাআরিফুল কুরআনও নীতিটি পড়ে ঘনিষ্ঠ মুমিনদের জন্য দুটি বাগানের বর্ণনার পর। দুটি পাঠেই প্রথম জোড়ার স্থান উঁচুতে। ৫৫:৬২ আয়াতে দ্বিতীয় জোড়ার বেলায় ‘মিন দূনিহিমা’ কথাটির অর্থ কী, তা আলোচিত হয়েছে সেই আয়াতের প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "La Ilaha Illallah as the Ihsan",
          "bn": "লা ইলাহা ইল্লাল্লাহই যখন ইহসান"
        },
        "p": [
          {
            "en": "A second line of readings names the ihsan more narrowly. Al-Qurtubi gives it from 'Ikrimah: is the reward of the one who said la ilaha illallah anything but Paradise? He then gives Ibn 'Abbas (RA) with an addition: what is the reward of the one who said la ilaha illallah and acted on what Muhammad ﷺ brought, but Paradise? Al-Baghawi carries the same words from Ibn 'Abbas (RA). On these readings the first ihsan is the testimony of tawhid, joined in Ibn 'Abbas's wording to action, and the second is Paradise.",
            "bn": "আরেক ধারার পাঠে ইহসানের নাম আরও নির্দিষ্ট। কুরতুবী ইকরিমা থেকে আনেন: যে লা ইলাহা ইল্লাল্লাহ বলেছে, জান্নাত ছাড়া তার আর কী প্রতিদান? এরপর তিনি আনেন ইবন আব্বাস (রাঃ)-এর কথা, একটু বাড়তি সহ: যে লা ইলাহা ইল্লাল্লাহ বলেছে আর মুহাম্মাদ ﷺ যা এনেছেন সে অনুযায়ী আমল করেছে, জান্নাত ছাড়া তার প্রতিদান কী? বাগাভীও ইবন আব্বাস (রাঃ) থেকে একই কথা এনেছেন। এসব পাঠে প্রথম ইহসান হলো তাওহীদের সাক্ষ্য, ইবন আব্বাসের ভাষায় তার সঙ্গে আমলও। আর দ্বিতীয় ইহসান জান্নাত।"
          },
          {
            "en": "Muhammad ibn al-Munkadir, in at-Tabari, turns the sentence round. He reads it in Allah's voice: is the reward of the one I blessed with Islam anything but Paradise? Here the first ihsan is not the servant's deed at all; it is the favour of Islam that Allah gave him, and Paradise completes that favour. Al-Qurtubi records a still more inward version from one he names al-Sadiq: is the reward of the one to whom I did good in pre-eternity anything but keeping that good upon him for ever?",
            "bn": "তাবারীর বর্ণনায় মুহাম্মাদ ইবনুল মুনকাদির বাক্যটাকে উল্টো দিক থেকে পড়েন। তিনি পড়েন আল্লাহর জবানিতে: যাকে আমি ইসলাম দিয়ে অনুগ্রহ করেছি, জান্নাত ছাড়া তার প্রতিদান কী? এখানে প্রথম ইহসান বান্দার আমলই নয়। তা আল্লাহর দেওয়া ইসলামের নিয়ামত, আর জান্নাত সেই নিয়ামতকে পূর্ণ করে। কুরতুবী আরও গভীর একটি পাঠ আনেন এমন একজনের নামে, যাঁকে তিনি সাদিক বলে উল্লেখ করেন: অনাদিকালে যার প্রতি আমি ইহসান করেছি, অনন্তকাল তার ওপর সেই ইহসান ধরে রাখা ছাড়া তার প্রতিদান কী?"
          },
          {
            "en": "These readings disagree on a real point, and the article keeps the disagreement. For 'Ikrimah and Ibn 'Abbas (RA), as al-Qurtubi and al-Baghawi report them, the first ihsan belongs to the servant: he testified, and in Ibn 'Abbas's wording he acted. For Ibn al-Munkadir and al-Sadiq, the first ihsan belongs to Allah: He gave Islam, or did good before the servant existed, and the reward is His continuing it. The verse's wording leaves both ends unnamed, and the commentators have filled them differently.",
            "bn": "এই পাঠগুলোর মধ্যে সত্যিকারের একটি মতভেদ আছে, প্রবন্ধে তা মতভেদ হিসেবেই রাখা হলো। কুরতুবী ও বাগাভীর বর্ণনায় ইকরিমা ও ইবন আব্বাস (রাঃ)-এর মতে প্রথম ইহসান বান্দার। সে সাক্ষ্য দিয়েছে, আর ইবন আব্বাসের ভাষায় আমলও করেছে। ইবনুল মুনকাদির ও সাদিকের মতে প্রথম ইহসান আল্লাহর। তিনি ইসলাম দিয়েছেন, কিংবা বান্দার অস্তিত্বের আগেই তার প্রতি ইহসান করেছেন। প্রতিদান মানে সেই ইহসান তাঁর জারি রাখা। আয়াতের শব্দে দুই প্রান্তের কারও নাম নেই, আর তাফসীরকারেরা সেই শূন্যস্থান ভরেছেন ভিন্ন ভিন্নভাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Your Lord Said",
          "bn": "তোমাদের রব কী বললেন"
        },
        "p": [
          {
            "en": "The tawhid reading also reaches the tafsirs as a report from the Prophet ﷺ. Al-Baghawi gives it with his own chain, through Abu Ishaq ath-Tha'labi and az-Zubayr ibn 'Adi, from Anas ibn Malik (RA): the Messenger of Allah ﷺ recited hal jaza'u al-ihsani illa al-ihsan, then said, \"Do you know what your Lord said?\" They said, \"Allah and His Messenger know best.\" He said, \"He says: is the reward of the one I blessed with tawhid anything but Paradise?\" Ibn Kathir quotes it from al-Baghawi with the same chain.",
            "bn": "তাওহীদের পাঠটি তাফসীরগুলোতে নবী ﷺ-এর বর্ণনা হিসেবেও এসেছে। বাগাভী নিজের সনদে আবু ইসহাক সা'লাবী ও যুবাইর ইবন আদীর মাধ্যমে আনাস ইবন মালিক (রাঃ) থেকে বর্ণনা করেন: রাসূলুল্লাহ ﷺ হাল জাযাউল ইহসানি ইল্লাল ইহসান তিলাওয়াত করলেন, তারপর বললেন, \"তোমরা কি জানো তোমাদের রব কী বললেন?\" তাঁরা বললেন, \"আল্লাহ ও তাঁর রাসূলই ভালো জানেন।\" তিনি বললেন, \"তিনি বলছেন: যাকে আমি তাওহীদ দিয়ে অনুগ্রহ করেছি, জান্নাত ছাড়া তার প্রতিদান কী?\" ইবন কাসীর একই সনদে বাগাভী থেকে বর্ণনাটি উদ্ধৃত করেছেন।"
          },
          {
            "en": "Al-Qurtubi mentions the same report from Anas (RA) without a chain, and adds one from Ibn 'Abbas (RA), also without a chain, in which the Prophet ﷺ recited the verse and said that Allah says: is the reward of the one I blessed with knowledge of Me and My tawhid anything but that I settle him in My Garden and the precinct of My holiness, by My mercy? None of the texts fetched for this verse grades either report, so the article quotes them as the tafsirs carry them and gives them no grading.",
            "bn": "কুরতুবী আনাস (রাঃ)-এর একই বর্ণনা সনদ ছাড়া উল্লেখ করেন। সঙ্গে আনেন ইবন আব্বাস (রাঃ) থেকে আরেকটি বর্ণনা, সেটিও সনদ ছাড়া। তাতে আছে, নবী ﷺ আয়াতটি তিলাওয়াত করে বললেন, আল্লাহ বলেন: যাকে আমি আমার পরিচয় ও আমার তাওহীদ দিয়ে অনুগ্রহ করেছি, আমার রহমতে তাকে আমার জান্নাতে ও আমার পবিত্রতার আঙিনায় বসবাস করতে দেওয়া ছাড়া তার প্রতিদান কী? এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ দুটি বর্ণনার মান উল্লেখ করেনি। তাই প্রবন্ধে বর্ণনা দুটি তাফসীরে যেভাবে আছে সেভাবেই আনা হলো, কোনো মান বসানো হলো না।"
          },
          {
            "en": "Nor do these texts attach to this verse a hadith from al-Bukhari, Muslim or the Sunan collections. The narrations the abridged Ibn Kathir quotes from the Two Sahihs and from Imam Ahmad belong to the verses on the wives of Paradise just before, not to this line. So these two reports, al-Baghawi's from Anas (RA) and al-Qurtubi's from Ibn 'Abbas (RA), are the only prophetic wording the commentators connect to the verse itself. Both agree with the tawhid reading of 'Ikrimah and Ibn 'Abbas (RA), and with Ibn al-Munkadir in placing the first favour with Allah.",
            "bn": "এ তাফসীরগুলো বুখারী, মুসলিম বা সুনান গ্রন্থগুলোর কোনো হাদিসও এ আয়াতের সঙ্গে যুক্ত করেনি। সংক্ষিপ্ত ইংরেজি ইবন কাসীর দুই সহীহ ও ইমাম আহমাদ থেকে যে বর্ণনাগুলো আনে, সেগুলো ঠিক আগের আয়াতগুলোর, যেখানে জান্নাতের স্ত্রীদের কথা আছে। এ লাইনের নয়। তাই আনাস (রাঃ) থেকে বাগাভীর বর্ণনা আর ইবন আব্বাস (রাঃ) থেকে কুরতুবীর বর্ণনা, এ দুটিই একমাত্র নবীজির ভাষা, যা তাফসীরকারেরা সরাসরি এ আয়াতের সঙ্গে জুড়েছেন। দুটিই ইকরিমা ও ইবন আব্বাস (রাঃ)-এর তাওহীদ-পাঠের সঙ্গে মেলে, আর প্রথম অনুগ্রহ আল্লাহর বলে ইবনুল মুনকাদিরের সঙ্গেও মেলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Left Open for Righteous and Sinner",
          "bn": "নেককার ও বদকার, সবার জন্য খোলা"
        },
        "p": [
          {
            "en": "One more reading, carried by two commentators, widens the verse beyond the believer. At-Tabari reports Muhammad ibn al-Hanafiyyah: hiya musajjalah li-l-barri wa-l-fajir, it is musajjalah for the righteous and the sinner alike. Al-Qurtubi gives the same words from Ibn al-Hanafiyyah and from al-Hasan, and explains musajjalah as mursalah, sent out without restriction: it applies to the sinner in this world and to the righteous in the Hereafter. Good done by anyone is answered with good, though the time and place of the answer differ.",
            "bn": "আরেকটি পাঠ, যা দুজন তাফসীরকার এনেছেন, আয়াতটিকে মুমিনের গণ্ডির বাইরেও ছড়িয়ে দেয়। তাবারী মুহাম্মাদ ইবনুল হানাফিয়্যা থেকে বর্ণনা করেন: হিয়া মুসাজ্জালাতুন লিল বাররি ওয়াল ফাজির, এটি নেককার ও বদকার সবার জন্য মুসাজ্জালা। কুরতুবী একই কথা আনেন ইবনুল হানাফিয়্যা ও হাসান থেকে। মুসাজ্জালার অর্থ তিনি করেন মুরসালা, অর্থাৎ শর্তহীনভাবে ছেড়ে দেওয়া। বদকারের বেলায় তা খাটে দুনিয়ায়, আর নেককারের বেলায় আখিরাতে। যে-ই ভালো করুক, তার জবাব আসে ভালো দিয়ে, শুধু জবাবের সময় আর জায়গা আলাদা।"
          },
          {
            "en": "This sits beside the readings above as a difference, and the article does not settle it. At-Tabari, Ibn Kathir, al-Baghawi, the Muyassar and as-Sa'di tie the verse to the believer and his reward in the Garden; Ibn al-Hanafiyyah and al-Hasan make it a rule for everyone. As-Sa'di's mention of benefiting Allah's servants is as close as these texts come to dealings between people. None of them turns the verse into an instruction about how people must repay one another; that use belongs to the reader, not to them.",
            "bn": "উপরের পাঠগুলোর পাশে এটি একটি ভিন্ন মত, আর প্রবন্ধ এর মীমাংসা করছে না। তাবারী, ইবন কাসীর, বাগাভী, মুয়াসসার ও সা'দী আয়াতটিকে বেঁধেছেন মুমিন আর জান্নাতে তার প্রতিদানের সঙ্গে। ইবনুল হানাফিয়্যা ও হাসান একে করেছেন সবার জন্য এক নিয়ম। মানুষে মানুষে লেনদেনের সবচেয়ে কাছাকাছি কথা এসেছে সা'দীর লেখায়, যেখানে তিনি আল্লাহর বান্দাদের উপকারের কথা বলেন। কিন্তু তাঁদের কেউ আয়াতটিকে এই নির্দেশে পরিণত করেননি যে মানুষকে একে অপরের ভালোর বদলা কীভাবে দিতে হবে। সে প্রয়োগ পাঠকের, তাঁদের নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Repaid, Yet Still a Gift",
          "bn": "প্রতিদান, তবু অনুগ্রহ"
        },
        "p": [
          {
            "en": "Ibn Kathir explains why the refrain follows the word reward. What was described holds favours so great that no deed could match them; they are pure grace and generosity, so after it all He said, so which of the favours of your Lord will you deny (55:61). The abridged English puts it the same way: these blessings are not earned merely by good deeds, but by Allah's favour and bounty. Al-Qurtubi's report from Ibn 'Abbas (RA) ends on the same note: by My mercy.",
            "bn": "শব্দটি ‘প্রতিদান’ হলেও তার পরেই কেন ধুয়া আসে, ইবন কাসীর তা ব্যাখ্যা করেন। যা বর্ণনা করা হয়েছে, তাতে এমন বড় বড় নিয়ামত আছে, কোনো আমল যার সমান হতে পারে না। সেগুলো নিছক আল্লাহর দয়া আর অনুগ্রহ। তাই এত কিছুর পর তিনি বললেন: অতএব তোমরা উভয়ে তোমাদের রবের কোন কোন নিয়ামত অস্বীকার করবে? (৫৫:৬১)। সংক্ষিপ্ত ইংরেজি ইবন কাসীরও একই কথা বলে: শুধু ভালো আমল দিয়ে এ নিয়ামত অর্জন হয় না, হয় আল্লাহর অনুগ্রহে। ইবন আব্বাস (রাঃ) থেকে কুরতুবীর বর্ণনাও শেষ হয় একই সুরে: আমার রহমতে।"
          },
          {
            "en": "So the verse asks the servant for ihsan and calls what comes back a reward, while the commentators remind him that it is grace. Read with as-Sa'di, the ihsan reaches into worship and into the good a person does for others. Read with Ibn al-Munkadir, even the first good was given. The question is put to the listener, and the honest answer is the answer the verse expects: no, the reward of good is nothing but good, and whatever comes from Allah is more than was earned.",
            "bn": "তাহলে আয়াতটি বান্দার কাছে ইহসান চায়, আর যা ফিরে আসে তাকে বলে প্রতিদান। তাফসীরকারেরা মনে করিয়ে দেন, সেটাও অনুগ্রহ। সা'দীর পাঠে ইহসান ছড়িয়ে আছে ইবাদতে, আর মানুষের জন্য করা ভালো কাজে। ইবনুল মুনকাদিরের পাঠে প্রথম ভালোটুকুও আল্লাহরই দান। প্রশ্নটা রাখা হয়েছে শ্রোতার সামনে। সৎ উত্তর সেটাই, যা আয়াত আশা করে: না, ভালোর প্রতিদান ভালো ছাড়া আর কিছু নয়। আর আল্লাহর কাছ থেকে যা আসে, তা অর্জিত পাওনার চেয়ে বেশি।"
          }
        ]
      }
    ]
  },
  "55:62": {
    "sections": [
      {
        "h": {
          "en": "Three Words, a Second Pair",
          "bn": "তিন শব্দে দ্বিতীয় জোড়া"
        },
        "p": [
          {
            "en": "Wa-min dunihima jannatan: and, min dunihima, two gardens. The verse is three Arabic words, and the phrase of relation comes first while the noun waits until last, so the listener hears where before hearing what. From 55:46 the surah has described two gardens for whoever fears the standing before his Lord. At 55:60 it asked whether the reward of good is anything but good, and the refrain followed at 55:61. Now a second pair opens. The article on 55:60 has already looked at that hinge; here the focus is the small word that makes it.",
            "bn": "ওয়া মিন দূনিহিমা জান্নাতান: আর মিন দূনিহিমা, দুটি বাগান। আয়াতটি আরবিতে মাত্র তিনটি শব্দ। সম্পর্কের শব্দগুচ্ছটি আগে এসেছে, আর বিশেষ্যটি অপেক্ষা করেছে একেবারে শেষ পর্যন্ত। ফলে শ্রোতা কী আছে শোনার আগেই শোনেন কোথায় আছে। ৫৫:৪৬ থেকে সূরা বর্ণনা করে আসছে দুটি বাগান, সেই মানুষের জন্য যে তার রবের সামনে দাঁড়ানোকে ভয় করে। ৫৫:৬০ প্রশ্ন তুলেছে, উত্তম কাজের প্রতিদান কি উত্তম ছাড়া আর কিছু? ৫৫:৬১ আয়াতে এসেছে সেই চেনা প্রশ্ন। এবার খুলছে দ্বিতীয় জোড়া। জোড়া দুটির সংযোগস্থল নিয়ে ৫৫:৬০ আয়াতের প্রবন্ধে কথা হয়ে গেছে। এখানে আমরা থাকব সেই ছোট্ট শব্দটির কাছে, যা সংযোগটা তৈরি করে।"
          },
          {
            "en": "The translations used here take a side without announcing it. The English reads: and below them both [in excellence] are two [other] gardens. The words in square brackets belong to the translator. In excellence is an interpretation of min dun, not a word in the Arabic, and it adopts one of the readings set out below. The Bengali says that besides these two gardens there are more gardens, which stays nearer a neutral besides but loses the dual: jannatan is exactly two. Al-Muyassar says only that besides the two earlier gardens there are two other gardens.",
            "bn": "এখানে ব্যবহৃত অনুবাদ দুটি নিঃশব্দে একটি পক্ষ নিয়েছে। ইংরেজিতে আছে: and below them both [in excellence] are two [other] gardens, অর্থাৎ ওই দুটির নিচে [মর্যাদায়] আরও দুটি বাগান। বন্ধনীর শব্দগুলো অনুবাদকের নিজের। মর্যাদায় কথাটি মিন দূন-এর একটি ব্যাখ্যা, আরবিতে এমন কোনো শব্দ নেই। নিচে যে মতগুলো আসছে, তার একটিকে এ অনুবাদ আগেই বেছে নিয়েছে। বাংলা অনুবাদ বলছে, এ দুটো বাগান ছাড়াও আরো বাগান আছে। ছাড়াও কথাটি নিরপেক্ষতার কাছাকাছি থাকে, কিন্তু দ্বিবচন হারিয়ে যায়। জান্নাতান মানে ঠিক দুটি বাগান। তাফসীর মুয়াসসার শুধু এটুকু বলে: আগের দুটি বাগান ছাড়া আরও দুটি বাগান।"
          }
        ]
      },
      {
        "h": {
          "en": "Lower in Degree or Merit",
          "bn": "স্তরে নিচে, না মর্যাদায়"
        },
        "p": [
          {
            "en": "At-Tabari begins plainly: besides these two gardens, the ones Allah described as belonging to whoever fears the standing of his Lord, there are two gardens. Then he writes that the people of interpretation differed over the meaning of min dunihima in this place. One group said: below them in degrees, fi d-daraj. He files under it a report from Ibn Abbas (RA) by way of Sa'id ibn Jubayr, which this article returns to later. Another group said: below them in excellence, fi l-fadl. For this he gives Ibn Zayd's words whole: they are lower than these two, for the companions of the right.",
            "bn": "তাবারী শুরু করেন সোজা কথায়: যে দুটি বাগানের বর্ণনা আল্লাহ দিয়েছেন রবের সামনে দাঁড়ানোকে ভয় করা মানুষের জন্য, তার বাইরে আরও দুটি বাগান আছে। তারপর তিনি লেখেন, এখানে মিন দূনিহিমা শব্দের অর্থ নিয়ে তাফসীরকারদের মতভেদ হয়েছে। একদল বলেছেন: স্তরে নিচে, ফিদ-দারাজ। এ মতের অধীনে তিনি সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন, যার কথা এ প্রবন্ধে পরে আসবে। আরেক দল বলেছেন: মর্যাদায় নিচে, ফিল-ফাদল। এর পক্ষে তিনি ইবন যায়দের কথা পুরোটা তুলে দেন: এ দুটি ওই দুটির চেয়ে নিচু, ডান দিকের লোকদের জন্য।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi record the same pair in nearly the same words: Ibn Abbas said, below them in degrees; Ibn Zayd said, below them in excellence. Ibn Kathir cites both too. The two readings sit close together, yet they are not one claim. Degrees describe a ladder, a place higher or lower in Paradise; excellence describes worth, how fine the gift is. In the text consulted for this verse, at-Tabari lays out the disagreement and its narrations and does not state which of the two he prefers, so this article does not supply a preference for him.",
            "bn": "কুরতুবী আর বাগাভী প্রায় একই ভাষায় এ দুটি মত উল্লেখ করেন: ইবন আব্বাস (রাঃ) বলেছেন, স্তরে নিচে; ইবন যায়দ বলেছেন, মর্যাদায় নিচে। ইবন কাসীরও দুটিই উদ্ধৃত করেন। মত দুটি কাছাকাছি, তবু এক কথা নয়। স্তর বলতে বোঝায় সিঁড়ির ধাপ, জান্নাতে উঁচু বা নিচু অবস্থান। মর্যাদা বলতে বোঝায় দানের মান, উপহারটি কতটা উৎকৃষ্ট। এ আয়াতের জন্য তাবারীর যে লেখা সংগ্রহ করা হয়েছে, তাতে তিনি মতভেদ আর তার বর্ণনাগুলো সাজিয়ে দিয়েছেন, কিন্তু কোনটি তাঁর পছন্দ তা বলেননি। তাই এ প্রবন্ধও তাঁর পক্ষ থেকে কোনো পছন্দ বসিয়ে দেবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Comes First Is Honoured",
          "bn": "আগে আসার সম্মান"
        },
        "p": [
          {
            "en": "Ibn Kathir does not treat the lower reading as one option among several. These two gardens, he writes, are below the two before them in rank, excellence and station, bi-nass al-Qur'an, by the text of the Qur'an itself, and he quotes the verse as his evidence. He then says the superiority of the first pair rests on several grounds, and gives the first of them: Allah described the first pair before this one, and putting a thing first shows the care taken over it. Then He said wa-min dunihima. That, says Ibn Kathir, is plain in the honour of what comes first.",
            "bn": "ইবন কাসীর নিচের অর্থটিকে কয়েকটি সম্ভাবনার একটি হিসেবে দেখেন না। তিনি লেখেন, এ দুটি বাগান আগের দুটির চেয়ে স্তরে, মর্যাদায় ও অবস্থানে নিচে, আর তা বিনাস্সিল কুরআন, কুরআনের নিজের ভাষ্য দিয়েই প্রমাণিত। প্রমাণ হিসেবে তিনি এ আয়াতটিই উদ্ধৃত করেন। তারপর বলেন, প্রথম জোড়ার শ্রেষ্ঠত্বের পক্ষে কয়েকটি দিক আছে, এবং প্রথম দিকটি তুলে ধরেন। আল্লাহ প্রথম জোড়ার বর্ণনা দিয়েছেন এ জোড়ার আগে, আর কোনো কিছুকে আগে আনা তার প্রতি বিশেষ মনোযোগের লক্ষণ। এরপরই তিনি বলেছেন ওয়া মিন দূনিহিমা। ইবন কাসীরের ভাষায়, আগে আসার মর্যাদা আর দ্বিতীয়টির ওপর তার উচ্চতা এতে স্পষ্ট।"
          },
          {
            "en": "Al-Qurtubi argues the same way at length. He sets the descriptions of the two pairs side by side: springs that flow against springs that gush, every fruit in pairs against fruit, palms and pomegranates, the maidens likened to rubies and coral against good and beautiful ones. Of the springs he says that gushing falls short of flowing. He closes with this: perhaps the differences left unmentioned outnumber those mentioned. The second-pair verses, from 55:64 to 55:76, have their own articles to come. Here only the method matters: the rank is read from the description rather than announced.",
            "bn": "কুরতুবী একই পথে যুক্তি দেন, আরও বিস্তারিতভাবে। তিনি দুই জোড়ার বর্ণনা পাশাপাশি রাখেন। একদিকে বয়ে চলা ঝরনা, অন্যদিকে উথলে ওঠা ঝরনা। একদিকে প্রত্যেক ফল জোড়ায় জোড়ায়, অন্যদিকে ফল, খেজুর আর ডালিম। একদিকে পদ্মরাগ ও প্রবালের মতো হুর, অন্যদিকে সচ্চরিত্রা সুন্দরীরা। ঝরনা প্রসঙ্গে তিনি বলেন, উথলে ওঠা বয়ে চলার চেয়ে কম। শেষে তিনি বলেন: হয়তো যে পার্থক্যগুলো বলা হয়নি, সেগুলো বলা পার্থক্যের চেয়েও বেশি। দ্বিতীয় জোড়ার আয়াতগুলো, ৫৫:৬৪ থেকে ৫৫:৭৬ পর্যন্ত, আলোচিত হবে নিজ নিজ প্রবন্ধে। এখানে শুধু পদ্ধতিটুকু দেখার বিষয়: স্তরের ঘোষণা নেই, স্তর পড়ে নিতে হয় বর্ণনা থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "In Front, or Nearer the Throne",
          "bn": "সামনে, নাকি আরশের কাছে"
        },
        "p": [
          {
            "en": "Not every early reader heard below. Al-Baghawi reports al-Kisa'i: min dunihima means in front of them and before them, amamahuma wa qablahuma. He adds that the view of ad-Dahhak supports this: the first two gardens are of gold and silver, the other two of ruby. Al-Qurtubi gives ad-Dahhak's position more fully. The first pair are of gold and silver; the second pair are of ruby and emerald, and they are better than the first; and min dunihima means in front of them and before them. On this reading the verse moves forward, not down.",
            "bn": "প্রথম যুগের সবাই এখানে নিচে অর্থ বোঝেননি। বাগাভী কিসাঈর মত উল্লেখ করেন: মিন দূনিহিমা মানে ওই দুটির সামনে ও আগে, আমামাহুমা ওয়া কাবলাহুমা। তিনি আরও বলেন, দাহহাকের মত এর পক্ষে সাক্ষ্য দেয়। দাহহাকের মতে প্রথম দুটি বাগান সোনা ও রুপার, আর পরের দুটি ইয়াকূত পাথরের। কুরতুবী দাহহাকের মত আরও পূর্ণভাবে দেন। প্রথম জোড়া সোনা ও রুপার, দ্বিতীয় জোড়া ইয়াকূত ও যমররুদের, আর এ দুটিই প্রথম দুটির চেয়ে উত্তম। মিন দূনিহিমা মানে তাদের সামনে, তাদের আগে। এ পাঠে আয়াতটি নিচে নামে না, সামনে এগোয়।"
          },
          {
            "en": "Al-Qurtubi names one more scholar on this side: al-Hakim at-Tirmidhi, in Nawadir al-Usul, who explained min dunihima as dun hadha ila l-arsh, from these towards the Throne, that is, nearer and closer to the Throne, and then set about ranking this pair above the first. Al-Qurtubi also records Muqatil's names for the four: the first pair are the Garden of Adn and the Garden of Na'im, the second the Garden of Firdaus and the Garden of Ma'wa. Those names come without a ranking attached, and this article adds none. Where a source ranks, this article reports who ranks; it does not rank in its own voice.",
            "bn": "কুরতুবী এ পক্ষে আরও একজন আলিমের নাম বলেন: হাকীম তিরমিযী, তাঁর নাওয়াদিরুল উসূল গ্রন্থে। তাঁর ব্যাখ্যায় মিন দূনিহিমা মানে দূনা হাযা ইলাল আরশ, এখান থেকে আরশের দিকে, অর্থাৎ আরশের আরও কাছে, আরও নিকটে। এরপর তিনি এ জোড়াকে প্রথম জোড়ার ওপর শ্রেষ্ঠত্ব দিতে শুরু করেন। কুরতুবী মুকাতিলের দেওয়া চারটি নামও উল্লেখ করেন: প্রথম জোড়া জান্নাতুল আদন ও জান্নাতুন নাঈম, দ্বিতীয় জোড়া জান্নাতুল ফিরদাউস ও জান্নাতুল মাওয়া। সংগৃহীত অংশে নামগুলো এসেছে কোনো স্তরবিন্যাস ছাড়া, এ প্রবন্ধও কোনো বিন্যাস যোগ করবে না। কোনো উৎস যেখানে স্তর ঠিক করে, এ প্রবন্ধ জানায় কে তা করেছেন। নিজের কণ্ঠে এ প্রবন্ধ কোনো স্তর ঠিক করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Given the Second Pair",
          "bn": "দ্বিতীয় জোড়া কাদের জন্য"
        },
        "p": [
          {
            "en": "Those who read below then ask who lives there. Ibn Jurayj, reported by both al-Qurtubi and al-Baghawi, counts four gardens: two for the foremost, the ones brought near, with every fruit in pairs, and two for the companions of the right, with fruit, palms and pomegranates. Al-Baghawi adds a saying of Abu Musa al-Ash'ari (RA): two gardens of gold for those who went ahead and two of silver for those who followed. As-Sa'di is brief and specific: of silver are their buildings, their vessels, their ornaments and all that is in them, for the companions of the right.",
            "bn": "যাঁরা নিচে অর্থ নেন, তাঁদের সামনে পরের প্রশ্ন: সেখানে থাকবে কারা? কুরতুবী ও বাগাভী দুজনেই ইবন জুরাইজের মত উল্লেখ করেন। তাঁর হিসাবে বাগান চারটি। দুটি অগ্রগামী নৈকট্যপ্রাপ্তদের জন্য, যেখানে প্রত্যেক ফল জোড়ায় জোড়ায়। আর দুটি ডান দিকের লোকদের জন্য, যেখানে ফল, খেজুর আর ডালিম। বাগাভী আবূ মূসা আশআরী (রাঃ)-এর একটি উক্তি যোগ করেন: সোনার দুটি বাগান অগ্রগামীদের জন্য, রুপার দুটি অনুসারীদের জন্য। সা'দী সংক্ষেপে কিন্তু নির্দিষ্ট করে বলেন: এ দুটির দালান, পাত্র, অলংকার আর ভেতরের সবকিছু রুপার, ডান দিকের লোকদের জন্য।"
          },
          {
            "en": "Other answers appear beside these. Al-Qurtubi quotes al-Mawardi's possibility that the second pair belong to the believer's followers, because their station falls short of his: one garden for the maidens of Paradise and one for the immortal youths, so that male and female are kept apart. He also reports Ibn Abbas (RA) that all the gardens are for whoever fears the standing of his Lord, with palms and trees in the first pair and crops, plants and what spreads low in the second. Al-Mawardi offers his view as a possibility, and it should be read as one.",
            "bn": "এর পাশাপাশি আরও কিছু উত্তর আছে। কুরতুবী মাওয়ারদীর একটি সম্ভাবনার কথা উদ্ধৃত করেন। দ্বিতীয় জোড়া হতে পারে মুমিনের অনুসারীদের জন্য, কারণ তাদের অবস্থান তার চেয়ে নিচে। একটি বাগান হুরদের জন্য, আরেকটি চিরকিশোর সেবকদের জন্য, যাতে পুরুষ ও নারী আলাদা থাকে। কুরতুবী ইবন আব্বাস (রাঃ)-এর মতও আনেন: সবগুলো বাগানই রবের সামনে দাঁড়ানোকে ভয় করা মানুষের জন্য। প্রথম জোড়ায় খেজুরগাছ ও অন্যান্য বৃক্ষ, দ্বিতীয় জোড়ায় শস্য, লতাগুল্ম আর মাটিতে ছড়িয়ে থাকা গাছগাছালি। মাওয়ারদী নিজেই তাঁর কথাকে সম্ভাবনা বলেছেন, তাই সম্ভাবনা হিসেবেই তা পড়তে হবে।"
          },
          {
            "en": "Al-Qurtubi then asks the question a careful listener asks. The owner of the first pair was named at 55:46: whoever fears the standing of his Lord. Why are the owners of this pair not named? His answer: all four gardens are for whoever fears the standing of his Lord, but those who fear have ranks. The first pair are for the servants highest in rank in their fear of Allah, and the second for those whose state in fear fell short. The condition does not change between the pairs. What changes is how fully it was met.",
            "bn": "এরপর কুরতুবী সেই প্রশ্নটি তোলেন, যা একজন মনোযোগী শ্রোতার মনে আসে। প্রথম জোড়ার মালিকের পরিচয় ৫৫:৪৬ আয়াতে এসেছে: যে তার রবের সামনে দাঁড়ানোকে ভয় করে। তাহলে এ জোড়ার মালিকদের কথা বলা হলো না কেন? তাঁর উত্তর: চারটি বাগানই রবের সামনে দাঁড়ানোকে ভয় করা মানুষের জন্য, তবে ভয়কারীদের মধ্যেও স্তর আছে। আল্লাহকে ভয় করায় যে বান্দারা সবার ওপরে, প্রথম জোড়া তাদের। আর ভয়ের ক্ষেত্রে যাদের অবস্থা পিছিয়ে ছিল, দ্বিতীয় জোড়া তাদের। শর্ত দুই জোড়াতেই এক। বদলায় শুধু শর্তটি কতখানি পূর্ণ হয়েছে, সেটুকু।"
          }
        ]
      },
      {
        "h": {
          "en": "The Metals in the Hadith",
          "bn": "হাদিসে সোনা ও রুপা"
        },
        "p": [
          {
            "en": "The commentators on 55:62 lean on a hadith that the reflection on 55:46 and 55:47 quotes in full. Al-Bukhari records it in his Sahih (4878) from 'Abdullah ibn Qays (RA): the Prophet ﷺ spoke of two gardens in which everything is of silver and two in which everything is of gold, and then of the people of the Garden of 'Adn, between whom and the sight of their Lord nothing stands but the cloak of His majesty. Al-Baghawi cites the same narration through al-Bukhari's chain.",
            "bn": "৫৫:৬২ আয়াতের তাফসীরকারেরা যে হাদিসের ওপর ভর করেন, ৫৫:৪৬ ও ৫৫:৪৭ আয়াতের আলোচনায় তা পুরো উদ্ধৃত আছে। বুখারী তাঁর সহীহ গ্রন্থে (৪৮৭৮) আবদুল্লাহ ইবন কায়স (রাঃ) থেকে এটি বর্ণনা করেন। নবী ﷺ বলেছেন এমন দুটি বাগানের কথা, যেখানে সবকিছু রুপার, আর এমন দুটির কথা, যেখানে সবকিছু সোনার। এরপর বলেছেন জান্নাতে আদনের বাসিন্দাদের কথা, যাদের আর তাদের রবের দর্শনের মাঝে থাকবে শুধু তাঁর মহিমার চাদর। বাগাভীও বুখারীর সনদ ধরে একই বর্ণনা উদ্ধৃত করেন।"
          },
          {
            "en": "Notice what the wording itself says. It names two gardens of silver and two of gold, and it does not say which pair belongs to which verse. Ibn Kathir's Arabic quotes it with a closing clause, the first two for those brought near and the other two for the companions of the right, and then gives a saying of Abu Musa to the same effect. That allocation is how the hadith is joined to this verse. Ad-Dahhak's metals, gold and silver for the first pair and gems for the second, point the other way. No commentary consulted here gives a cause of revelation for this verse.",
            "bn": "হাদিসের শব্দ কী বলে আর কী বলে না, তা খেয়াল করার মতো। এতে রুপার দুটি আর সোনার দুটি বাগানের কথা আছে, কিন্তু কোন জোড়া কোন আয়াতের, তা বলা নেই। ইবন কাসীর আরবিতে হাদিসটি উদ্ধৃত করেন শেষে একটি বাক্যসহ: প্রথম দুটি নৈকট্যপ্রাপ্তদের, পরের দুটি ডান দিকের লোকদের। এরপর তিনি একই মর্মে আবূ মূসা (রাঃ)-এর একটি উক্তিও আনেন। এই বণ্টনের মাধ্যমেই হাদিসটি এ আয়াতের সঙ্গে যুক্ত হয়েছে। দাহহাকের মতে প্রথম জোড়া সোনা ও রুপার, দ্বিতীয় জোড়া রত্নের, যা উল্টো দিকে ইঙ্গিত করে। সংগৃহীত কোনো তাফসীরে এ আয়াতের শানে নুযূল নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Gardens No Creature Knows",
          "bn": "যে বাগানের খবর কেউ জানে না"
        },
        "p": [
          {
            "en": "The report from Ibn Abbas (RA) that at-Tabari placed under the reading in degrees is unusual. Through Sa'id ibn Jubayr, on the words His Throne was upon the water (11:7), Ibn Abbas is reported to have said: Allah's Throne was upon the water; then He took for Himself a garden, then below it another garden, then closed them both over with a single pearl. Then he recited wa-min dunihima jannatan and said that these are the ones about which no soul knows what comfort of the eyes has been hidden for them, as reward for what they used to do, the words of 32:17.",
            "bn": "ইবন আব্বাস (রাঃ)-এর যে বর্ণনাটি তাবারী স্তরে নিচে মতের অধীনে রেখেছেন, সেটি একটু ভিন্ন ধরনের। সাঈদ ইবন জুবাইরের সূত্রে, ওয়া কানা আরশুহু আলাল মা, তাঁর আরশ ছিল পানির ওপর (১১:৭), এ কথার ব্যাখ্যায় তিনি বলেছেন বলে বর্ণিত: আল্লাহর আরশ ছিল পানির ওপর। তারপর তিনি নিজের জন্য একটি বাগান বানালেন, এরপর তার নিচে আরেকটি বাগান, তারপর দুটিকেই একটিমাত্র মুক্তা দিয়ে ঢেকে দিলেন। এরপর তিনি পাঠ করলেন ওয়া মিন দূনিহিমা জান্নাতান, আর বললেন, এ দুটিই সেই বাগান যার সম্পর্কে ৩২:১৭ আয়াত বলে: কেউ জানে না তাদের আমলের প্রতিদান হিসেবে তাদের জন্য চোখজুড়ানো কী লুকিয়ে রাখা হয়েছে।"
          },
          {
            "en": "The report goes on: no creature knows what is in them, and a gift comes to their people from them every day. At-Tabari gives it with its chain and a second chain through Salim al-Aftas from Sa'id with similar wording; he attaches no grading in the passage consulted, and this article adds none. He files it under the reading in degrees and draws no further ranking from it, and neither does this article. What can be said is narrower: in this narration, the gardens of 55:62 are tied to a reward kept hidden, not to a reward kept small.",
            "bn": "বর্ণনাটি আরও বলে: সৃষ্টিজগতের কেউ জানে না এ দুটির ভেতরে কী আছে, আর প্রতিদিন সেখান থেকে তাদের কাছে একটি করে উপহার আসে। তাবারী এটি সনদসহ দিয়েছেন, সঙ্গে সালিম আফতাস থেকে সাঈদের সূত্রে আরেকটি সনদে কাছাকাছি ভাষায়। সংগৃহীত অংশে তিনি এর মান নিয়ে কিছু বলেননি, এ প্রবন্ধও কিছু যোগ করছে না। তিনি এটি স্তরে নিচে মতের অধীনে রেখেছেন, এর থেকে আর কোনো স্তরবিন্যাস টানেননি। এ প্রবন্ধও টানবে না। শুধু এটুকু বলা যায়: এ বর্ণনায় ৫৫:৬২ আয়াতের বাগান দুটিকে জোড়া হয়েছে লুকিয়ে রাখা প্রতিদানের সঙ্গে, ছোট করে রাখা প্রতিদানের সঙ্গে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Reaching for the Higher Pair",
          "bn": "উঁচু জোড়ার দিকে হাত বাড়ানো"
        },
        "p": [
          {
            "en": "Whichever way min dunihima is read, the refrain at 55:63 follows at once: so which of the favours of your Lord would you two deny? The second pair is counted among the favours before a single detail of it has been given. Read with Ibn Kathir and al-Qurtubi, this is striking: a garden described as lower is still described, still offered, and still made the ground of a question to jinn and humankind. Read with ad-Dahhak or al-Hakim at-Tirmidhi, the refrain lands on something better still. Either way, nothing here is a leftover.",
            "bn": "মিন দূনিহিমা যেভাবেই পড়া হোক, ৫৫:৬৩ আয়াতে সঙ্গে সঙ্গে ফিরে আসে সেই প্রশ্ন: তোমরা দুই দল তোমাদের রবের কোন কোন নিয়ামত অস্বীকার করবে? দ্বিতীয় জোড়ার একটি খুঁটিনাটিও বলার আগেই তাকে নিয়ামতের তালিকায় তোলা হয়েছে। ইবন কাসীর ও কুরতুবীর পাঠে এটি লক্ষ করার মতো। যে বাগানকে নিচের বলা হচ্ছে, তারও বর্ণনা আছে, সেটিও দান করা হচ্ছে, আর তার ভিত্তিতেই জিন ও মানুষকে প্রশ্ন করা হচ্ছে। দাহহাক বা হাকীম তিরমিযীর পাঠে প্রশ্নটি গিয়ে পড়ে আরও উত্তম কিছুর ওপর। যেভাবেই দেখুন, এ আয়াতে কোনো কিছুই উচ্ছিষ্ট নয়।"
          },
          {
            "en": "For the many who read below, the verse holds two lessons that pull against each other, and both are needed. The first is ambition. If the fearers have ranks, as al-Qurtubi says, then a believer should want the higher pair and work for it: in prayer, in honesty, in the private moments where fear of the standing before Allah is tested. The second is hope. A person who knows he has fallen short of the foremost has not fallen outside the promise. The gardens below are still gardens, and the surah does not hurry past them.",
            "bn": "যাঁরা নিচে অর্থ নেন, তাঁদের পাঠে আয়াতটি দুটি শিক্ষা দেয়। শিক্ষা দুটি দুই দিকে টানে, আর দুটিই দরকার। প্রথমটি উচ্চাকাঙ্ক্ষা। কুরতুবী যেমন বলেন, ভয়কারীদের মধ্যে যদি স্তর থাকে, তবে মুমিনের উচিত উঁচু জোড়াটি চাওয়া আর তার জন্য খাটা। নামাজে, সততায়, আর সেই একান্ত মুহূর্তগুলোতে, যেখানে আল্লাহর সামনে দাঁড়ানোর ভয় পরীক্ষায় পড়ে। দ্বিতীয়টি আশা। যে জানে সে অগ্রগামীদের সারিতে পৌঁছাতে পারেনি, সে প্রতিশ্রুতির বাইরে পড়ে যায়নি। নিচের বাগানও বাগান, আর সূরা সেগুলোর পাশ দিয়ে তাড়াহুড়ো করে চলে যায় না।"
          },
          {
            "en": "There is one misuse to refuse. The verse describes gardens and ranks among the people of Paradise; it does not tell anyone which rank another person will reach, and it licenses no one to sort living Muslims into first-pair and second-pair believers. The only placement it invites is one's own, and even that is a direction rather than a verdict. The question to carry away is the one the card asks: where am I aiming, and why so low, when the One who describes both pairs is the One who gives them?",
            "bn": "একটি অপব্যবহার থেকে দূরে থাকতে হবে। আয়াতটি জান্নাতবাসীদের বাগান আর স্তরের বর্ণনা দেয়। কে কোন স্তরে পৌঁছাবে, তা কাউকে জানায় না। জীবিত মুসলমানদের প্রথম জোড়া আর দ্বিতীয় জোড়ার দলে ভাগ করার কোনো অনুমতিও কাউকে দেয় না। আয়াতটি যে হিসাবের দিকে ডাকে, তা কেবল নিজের হিসাব। সেটিও রায় নয়, শুধু পথের দিকনির্দেশ। শেষে যে প্রশ্নটি সঙ্গে রাখার, তা কার্ডেও আছে: আমার লক্ষ্য কোথায়, আর তা এত নিচু কেন? দুই জোড়ার বর্ণনা যিনি দিয়েছেন, দান করবেন তো তিনিই।"
          }
        ]
      }
    ]
  },
  "55:64": {
    "sections": [
      {
        "h": {
          "en": "A Whole Verse in One Word",
          "bn": "একটি শব্দেই পুরো আয়াত"
        },
        "p": [
          {
            "en": "Mudhammatan: the two of them, dark green. In Arabic this verse is a single word. It stands in the second description of gardens in Surat ar-Rahman, which opened at 55:62 with wa-min dunihima jannatan, and below those two are two gardens. The refrain at 55:63 falls between that announcement and this one word, and the refrain at 55:65 follows it at once. Then 55:66 adds two gushing springs, and 55:68 fruit, palms and pomegranates.",
            "bn": "মুদহাম্মাতান: বাগান দুটি ঘন সবুজ। আরবিতে আয়াতটি একটিমাত্র শব্দ। সূরা আর-রাহমানে বাগানের দ্বিতীয় বর্ণনা শুরু হয়েছে ৫৫:৬২ আয়াতে: ওয়া মিন দূনিহিমা জান্নাতান, আর ওই দুটির নিচে আরও দুটি বাগান। ঘোষণা আর এই এক শব্দের মাঝে আসে ৫৫:৬৩ আয়াতের ধুয়া, আর শব্দটির ঠিক পরেই আবার ধুয়া, ৫৫:৬৫ আয়াতে। তারপর ৫৫:৬৬ যোগ করে উথলে ওঠা দুটি ঝরনা, আর ৫৫:৬৮ আনে ফলমূল, খেজুর আর ডালিম।"
          },
          {
            "en": "The word is dual, agreeing with jannatan, the two gardens of 55:62. Its subject is left unspoken, and as-Sa'di supplies it plainly: wa-tilka l-jannatani mudhammatan, and those two gardens are dark green. The surah has done this before, since it opens with a single word too, ar-Rahman, at 55:1. Ma'arif al-Qur'an simply notes that this is a one-word verse. The question this article follows is how much one word can carry: a colour, the cause behind the colour, and, for some commentators, a comparison with the first pair.",
            "bn": "শব্দটি দ্বিবচন, ৫৫:৬২ আয়াতের জান্নাতান, অর্থাৎ দুই বাগানের সঙ্গে মিল রেখে। কর্তা উহ্য রাখা হয়েছে। সা'দী তা সোজাসুজি বসিয়ে দেন: ওয়া তিলকাল জান্নাতানি মুদহাম্মাতান, আর ওই দুই বাগান ঘন সবুজ। সূরাটি এ কাজ আগেও করেছে। এর শুরুই একটি শব্দে, ৫৫:১ আয়াতে: আর-রাহমান। মাআরিফুল কুরআন শুধু এটুকু বলে যে এটি এক শব্দের আয়াত। এই প্রবন্ধ খুঁজবে, একটি শব্দ কতখানি বইতে পারে। একটি রং, রঙের পেছনের কারণ, আর কোনো কোনো তাফসীরকারের মতে প্রথম জোড়া বাগানের সঙ্গে একটি তুলনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Green So Deep It Darkens",
          "bn": "সবুজ যখন কালচে হয়ে আসে"
        },
        "p": [
          {
            "en": "At-Tabari glosses the word in one phrase: musawaddatani min shiddati khudratihima, turned towards black by the intensity of their green. He then writes that the people of interpretation said something similar to what he had said, and he lists their reports under that single heading. He opens no disagreement here. In his presentation the green and the dark are not rival readings. They are one colour seen at its fullest, a green so strong that it shades into black.",
            "bn": "তাবারী শব্দটির ব্যাখ্যা দেন এক বাক্যাংশে: মুসওয়াদ্দাতানি মিন শিদ্দাতি খুদরাতিহিমা, সবুজের তীব্রতায় কালোর দিকে চলে যাওয়া দুই বাগান। তারপর লেখেন, তাফসীরের আলেমরাও তাঁর কথার মতোই বলেছেন, আর তাঁদের বর্ণনাগুলো তিনি ওই এক শিরোনামের নিচেই সাজিয়ে দেন। এখানে তিনি কোনো মতভেদের কথা তোলেন না। তাঁর উপস্থাপনায় সবুজ আর কালো দুটি প্রতিদ্বন্দ্বী ব্যাখ্যা নয়। একই রং, পূর্ণতায় পৌঁছে, এত গাঢ় সবুজ যে কালোয় গিয়ে মেশে।"
          },
          {
            "en": "The shorter commentaries draw the same picture. The Muyassar says: these two gardens are green, their green has grown intense until it inclined towards black. As-Sa'di says: black from the intensity of green, which is the trace of watering. The abridged English Ibn Kathir has: dark, because of the intense irrigation. Ma'arif al-Qur'an renders the word dark green with foliage, and explains that it describes a meadow or garden taking on a dark green hue inclining to black through abundant moisture or irrigation.",
            "bn": "সংক্ষিপ্ত তাফসীরগুলোও একই ছবি আঁকে। মুয়াসসার বলে, এই দুই বাগান সবুজ, সবুজ এতটা গাঢ় হয়েছে যে কালোর দিকে ঝুঁকে পড়েছে। সা'দীর ভাষায়, সবুজের তীব্রতায় কালো, আর এই সবুজ পানি পাওয়ার ছাপ। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে আছে: প্রচুর সেচের কারণে গাঢ়। মাআরিফুল কুরআন শব্দটির অর্থ করে পাতায় ভরা ঘন সবুজ। ব্যাখ্যায় বলে, প্রচুর আর্দ্রতা বা সেচে কোনো মাঠ বা বাগান যখন কালোর দিকে ঝোঁকা গাঢ় সবুজ রং ধরে, তখন এ শব্দ বলা হয়।"
          },
          {
            "en": "So the translators who write dark green and the commentators who write black are describing the same thing from its two ends. The English rendering used here, dark green, and the Bengali one, ghana sabuj, deep green, both keep the green and let the darkness live in the adjective. The Arabic word holds both at once, and none of the commentators consulted lets either half go.",
            "bn": "তাই যে অনুবাদক লেখেন ঘন সবুজ, আর যে তাফসীরকার লেখেন কালো, তাঁরা একই জিনিসের দুই প্রান্ত থেকে বর্ণনা দিচ্ছেন। এখানে ব্যবহৃত ইংরেজি অনুবাদে আছে dark green, আর বাংলা অনুবাদে ঘন সবুজ। দুটোতেই সবুজ রয়ে গেছে, আর গাঢ়ত্বটা ধরা আছে বিশেষণে। আরবি শব্দটি দুটোকেই একসঙ্গে ধরে রাখে। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর কোনো অর্ধেক ছেড়ে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question From the Minbar",
          "bn": "মিম্বার থেকে একটি প্রশ্ন"
        },
        "p": [
          {
            "en": "The earliest glosses at-Tabari records are short. From Ibn Abbas (RA), by way of Ali ibn Abi Talha: khadrawani, two green ones. Through Sa'id ibn Jubayr the same single word comes from Ibn Abbas by more than one route. A third report from him, through Muhammad ibn Sa'd and his fathers and uncles, adds the cause: green from watering. As at-Tabari gives it, that report then continues with wa-yuqalu, and it is said: multaffatani, intertwined, a picture of thick, tangled branches.",
            "bn": "তাবারী যে প্রাচীনতম ব্যাখ্যাগুলো এনেছেন, সেগুলো খুব ছোট। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেন: খাদরাওয়ানি, দুটি সবুজ বাগান। সাঈদ ইবন জুবাইরের মাধ্যমে ইবন আব্বাস থেকে একই এক শব্দ এসেছে একাধিক পথে। মুহাম্মাদ ইবন সা'দ ও তাঁর পিতা-চাচাদের সূত্রে তাঁর তৃতীয় এক বর্ণনা কারণটাও জুড়ে দেয়: পানি পেয়ে সবুজ। তাবারীর উদ্ধৃতিতে এই বর্ণনা এরপর বলে, ওয়া ইউকালু, আর বলা হয়: মুলতাফফাতানি, জড়াজড়ি করা। এ আরেক ছবি, ঘন জট-পাকানো ডালপালার।"
          },
          {
            "en": "One scene in at-Tabari's list stands apart. Haritha ibn Sulayman as-Sulami said he heard Ibn az-Zubayr (RA) explaining this verse from the minbar, asking: do you know what mudhammatan is? Then he answered: green from watering. At-Tabari gives the report by three chains, all through Isma'il ibn Abi Khalid from Haritha. The scene is small, but it shows one word of the Qur'an being taught to a gathering: a question first, and then a plain answer.",
            "bn": "তাবারীর তালিকায় একটি দৃশ্য আলাদা করে চোখে পড়ে। হারিসা ইবন সুলাইমান আস-সুলামী বলেন, তিনি শুনেছেন ইবন যুবাইর (রাঃ) মিম্বারে দাঁড়িয়ে এই আয়াতের তাফসীর করছেন। তিনি জিজ্ঞেস করলেন: তোমরা কি জানো মুদহাম্মাতান কী? তারপর নিজেই উত্তর দিলেন: পানি পেয়ে সবুজ। তাবারী বর্ণনাটি এনেছেন তিনটি সনদে, তিনটিই ইসমাঈল ইবন আবী খালিদ হয়ে হারিসা থেকে। ছোট্ট দৃশ্য, তবু এতে দেখা যায় কুরআনের একটি শব্দ লোকজনকে কীভাবে শেখানো হচ্ছে। আগে প্রশ্ন, তারপর সোজা উত্তর।"
          },
          {
            "en": "Others in at-Tabari's list say the same in nearly the same words: Atiyya, green from watering, and Abu Salih, green from watering. Ibn Kathir, in the Arabic, gives the line from Ibn Abbas through Sa'id ibn Jubayr as Ibn Abi Hatim relays it, and then names those from whom something similar is reported: Abu Ayyub al-Ansari, Abdullah ibn az-Zubayr, Abdullah ibn Abi Awfa, Ikrima, Sa'id ibn Jubayr, Mujahid in one of his narrations, Ata, Atiyya al-Awfi, al-Hasan al-Basri, Yahya ibn Rafi and Sufyan ath-Thawri.",
            "bn": "তাবারীর তালিকার আরও কয়েকজন প্রায় একই ভাষায় একই কথা বলেন। আতিয়্যা বলেন, পানি পেয়ে সবুজ। আবূ সালিহও বলেন, পানি পেয়ে সবুজ। ইবন কাসীর তাঁর আরবি তাফসীরে ইবন আবী হাতিমের বর্ণনায় সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাসের কথাটি আনেন। তারপর তাঁদের নাম দেন, যাঁদের থেকে এ রকম কথা বর্ণিত হয়েছে: আবূ আইয়ূব আনসারী, আবদুল্লাহ ইবন যুবাইর, আবদুল্লাহ ইবন আবী আওফা, ইকরিমা, সাঈদ ইবন জুবাইর, এক বর্ণনায় মুজাহিদ, আতা, আতিয়্যা আল-আওফী, হাসান বাসরী, ইয়াহইয়া ইবন রাফি আর সুফইয়ান সাওরী।"
          }
        ]
      },
      {
        "h": {
          "en": "Darkened, Soft and Full",
          "bn": "কালচে, কোমল, ভরপুর"
        },
        "p": [
          {
            "en": "Some reports lean to the dark end. Mujahid, through Ibn Abi Najih, says musawaddatani, turned black. Abu Sinan says the same and adds: from watering. Sa'id ibn Jubayr, in a report through Salim al-Aftas, holds both colours in one sentence: the watering has risen over them, of black and of green. Ibn Zayd, in at-Tabari's report, says: from the green, from the intensity of their green, until they were almost black. And Ibn Kathir, as noted above, counts Mujahid in one narration among those who said green.",
            "bn": "কিছু বর্ণনা কালোর দিকে ঝোঁকে। ইবন আবী নাজীহের সূত্রে মুজাহিদ বলেন: মুসওয়াদ্দাতানি, কালো হয়ে যাওয়া। আবূ সিনানও তা-ই বলেন, সঙ্গে যোগ করেন: পানি পেয়ে। সালিম আল-আফতাসের সূত্রে সাঈদ ইবন জুবাইর এক বাক্যে দুটি রংই ধরেন: পানির প্রাচুর্য তাদের ছেয়ে ফেলেছে, কালো আর সবুজে। তাবারীর বর্ণনায় ইবন যায়দ বলেন: সবুজের কারণে, সবুজের তীব্রতায়, প্রায় কালো হয়ে যাওয়ার উপক্রম। আর আগেই বলা হয়েছে, ইবন কাসীর একটি বর্ণনায় মুজাহিদকেও সবুজ বলা দলের মধ্যে গুনেছেন।"
          },
          {
            "en": "Others describe how the gardens feel more than how they look. Al-Hasan al-Basri said na'imatani, soft and lush. Qatada, in one report, joins the two: green from watering, soft. In another report from him, through Ma'mar, he gives the reason that ties the whole list together: green from watering, and when the green grows intense it strikes towards black. Muhammad ibn Ka'b, quoted by Ibn Kathir, says mumtali'atani mina l-khudra, filled with greenery.",
            "bn": "কেউ কেউ বাগানের চেহারার চেয়ে তার স্পর্শের কথা বেশি বলেন। হাসান বাসরী বলেছেন: না'ইমাতানি, কোমল আর সতেজ। কাতাদা একটি বর্ণনায় দুটি মিলিয়ে বলেন: পানি পেয়ে সবুজ, কোমল। মা'মারের সূত্রে তাঁর আরেক বর্ণনা এমন কারণ দেখায়, যা পুরো তালিকাকে এক সুতোয় বাঁধে: পানি পেয়ে সবুজ, আর সবুজ যখন গাঢ় হয়, তখন কালোর দিকে যায়। ইবন কাসীরের উদ্ধৃতিতে মুহাম্মাদ ইবন কা'ব বলেন: মুমতালি'আতানি মিনাল খুদরা, সবুজে ভরপুর।"
          },
          {
            "en": "Set side by side, these are not competing claims. Green, darkened, soft, full, intertwined: each speaker picks out one shade of a single sight. At-Tabari counts them under one heading, as noted earlier, and al-Baghawi folds three of them into his own gloss: soft, black from their watering and the intensity of their green. This article keeps each saying with its own name, because the names are what the sources give, and sets none of them against another.",
            "bn": "পাশাপাশি রাখলে বোঝা যায়, এগুলো পরস্পরবিরোধী দাবি নয়। সবুজ, কালচে, কোমল, ভরপুর, জড়াজড়ি করা: প্রত্যেকে একই দৃশ্যের একেকটি রং তুলে ধরেছেন। আগেই বলা হয়েছে, তাবারী সবগুলোকে এক শিরোনামে রাখেন। বাগাভী নিজের ব্যাখ্যায় তিনটিকে একসঙ্গে গেঁথে দেন: কোমল, পানির প্রাচুর্য আর সবুজের তীব্রতায় কালো। এই প্রবন্ধ প্রতিটি কথা তার বক্তার নামসহ রেখেছে, কারণ উৎসে নামগুলো এভাবেই আছে। কোনোটিকে অন্যটির বিপরীতে দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "When Arabs Call Green Black",
          "bn": "আরবরা যখন সবুজকে কালো বলে"
        },
        "p": [
          {
            "en": "Al-Qurtubi supplies the word study. Ad-duhma in the language is blackness. A horse is called adham, a camel adham, and a she-camel dahma'. If the colour goes further, he says, until the blackness is intense, the word becomes jawn. He gives the verbs as well, for a horse that turns adham and for a thing that turns black, and then returns to the verse: mudhammatan, two black ones, from the intensity of the green that comes from watering.",
            "bn": "শব্দের আলোচনা পাওয়া যায় কুরতুবীর কাছে। ভাষায় আদ-দুহমা মানে কালো রং। কালো ঘোড়াকে বলে আদহাম, উটকেও আদহাম, আর উটনীকে দাহমা। তিনি বলেন, রং যদি আরও গাঢ় হয়, কালো যদি তীব্র হয়ে ওঠে, তখন শব্দটা হয় জাওন। ঘোড়া আদহাম হয়ে যাওয়া আর কোনো জিনিস কালো হয়ে যাওয়ার ক্রিয়াপদও তিনি দেন। তারপর ফিরে আসেন আয়াতে: মুদহাম্মাতান মানে দুটি কালো বাগান, পানি পেয়ে সবুজ যে তীব্রতা পায়, সেই তীব্রতায়।"
          },
          {
            "en": "Then comes the line that explains how a garden can be called black at all: wa-l-arabu taqulu li-kulli akhdara aswad, the Arabs call every green thing black. Al-Qurtubi gives examples. The villages of Iraq were named as-Sawad, the black land, for the abundance of their greenery. A dark night is called akhdar, green. And of the saying abada Allahu khadra'ahum, may Allah destroy their green, he says it means their sawad, their black. In this usage the two colour words cross over, each able to stand for the other.",
            "bn": "এরপর আসে সেই কথা, যা বোঝায় বাগানকে কালো বলা যায় কীভাবে: ওয়াল আরাবু তাকূলু লিকুল্লি আখদারা আসওয়াদ, আরবরা প্রতিটি সবুজ জিনিসকে কালো বলে। কুরতুবী উদাহরণ দেন। ইরাকের গ্রামগুলোর নাম হয়েছিল আস-সাওয়াদ, কালো ভূমি, সেখানকার প্রচুর সবুজের কারণে। অন্ধকার রাতকে বলা হয় আখদার, সবুজ। আর আবাদাল্লাহু খাদরা'আহুম, আল্লাহ তাদের সবুজকে ধ্বংস করুন, এই কথার অর্থ তিনি বলেন, তাদের সাওয়াদ, তাদের কালো। এ ব্যবহারে দুটি রঙের নাম জায়গা বদল করে, একটি অন্যটির হয়ে দাঁড়াতে পারে।"
          },
          {
            "en": "He also cites Labid lamenting the slain of Hawazin: they brought him in a howdah, and behind him were battalions green in the weave of sannawr. Sannawr, al-Qurtubi explains, is a garment of rawhide like a coat of mail. Read with that gloss, the battalions called green are troops dark in their armour. Al-Baghawi adds the farmer's word. Idhamma z-zar', the crop has darkened, is said when blackness rises over it from watering, and a crop so described is mudhamm, the same word the verse puts in the dual.",
            "bn": "কুরতুবী লাবীদের একটি পঙক্তিও আনেন, যেখানে তিনি হাওয়াযিনের নিহতদের জন্য শোক করছেন: তারা তাকে নিয়ে এল হাওদায়, আর তার পেছনে সান্নাওরের বুননে সবুজ বাহিনী। কুরতুবী বুঝিয়ে দেন, সান্নাওর হলো কাঁচা চামড়ার তৈরি বর্মের মতো পোশাক। এই ব্যাখ্যা ধরে পড়লে, যে বাহিনীকে সবুজ বলা হলো, তারা বর্মে ঢাকা কালচে সৈন্যদল। বাগাভী যোগ করেন কৃষকের মুখের শব্দ। পানি পেয়ে ফসলের উপর যখন কালচে ভাব ছড়িয়ে পড়ে, তখন বলা হয় ইদহাম্মাজ যার', ফসল কালচে হয়েছে। এমন ফসলকে বলে মুদহাম্ম। আয়াত এই শব্দটিকেই দ্বিবচনে এনেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Colour as the Mark of Water",
          "bn": "রঙে পানির চিহ্ন"
        },
        "p": [
          {
            "en": "Almost every gloss names a cause along with the colour: ar-riyy, being watered to the full. Ibn Abbas and Ibn az-Zubayr say green from watering, and Qatada, Abu Salih and Atiyya say the same. As-Sa'di calls the green athar ar-riyy, the trace of watering. Ma'arif al-Qur'an speaks of abundant moisture or irrigation. In Ibn Kathir's Arabic, the line from Ibn Abbas reads: they have turned black from greenness, from the intensity of being watered with water.",
            "bn": "প্রায় প্রতিটি ব্যাখ্যাই রঙের সঙ্গে একটি কারণও বলে: আর-রিয়্যি, তৃপ্তি ভরে পানি পাওয়া। ইবন আব্বাস ও ইবন যুবাইর বলেন, পানি পেয়ে সবুজ। কাতাদা, আবূ সালিহ আর আতিয়্যাও একই কথা বলেন। সা'দী এই সবুজকে বলেন আসারুর রিয়্যি, পানি পাওয়ার ছাপ। মাআরিফুল কুরআন বলে প্রচুর আর্দ্রতা বা সেচের কথা। আর ইবন কাসীরের আরবি তাফসীরে ইবন আব্বাসের কথাটি এমন: সবুজের কারণে তারা কালো হয়ে গেছে, পানির প্রাচুর্যের তীব্রতায়।"
          },
          {
            "en": "That makes the word more than a colour. A garden dark with green is a garden that has never gone thirsty. The verses that follow name the source, for 55:66 places two springs in these same gardens, and the article on that verse treats their gushing. Here the reader is shown the result before the cause is named, much as a dark line of trees seen from far off tells a traveller that water is near.",
            "bn": "তাই শব্দটি শুধু একটি রং নয়। যে বাগান সবুজে কালচে, সে বাগান কখনো তৃষ্ণার্ত হয়নি। পরের আয়াতগুলো উৎসের নামও বলে দেয়। ৫৫:৬৬ আয়াত এই বাগানগুলোতেই দুটি ঝরনা রাখে, আর তাদের উথলে ওঠার আলোচনা আছে ওই আয়াতের প্রবন্ধে। এখানে কারণের নাম আসার আগেই পাঠককে ফলটা দেখানো হয়। দূর থেকে গাছের কালচে সারি দেখে মুসাফির যেমন বোঝে কাছেই পানি আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Afnan Set Beside Mudhammatan",
          "bn": "আফনান আর মুদহাম্মাতান পাশাপাশি"
        },
        "p": [
          {
            "en": "Ibn Kathir puts this word to work in an argument. He holds that the first two gardens are higher in grade than these, and gives several proofs. One is the description itself. Of the first pair Allah said dhawata afnan at 55:48, having afnan, extending branches or kinds of delight; of these He said mudhammatan, dark because of intense irrigation. There is no doubt, Ibn Kathir writes, that the first two are better, their branches fresh, youthful and intermingling. He then makes the same kind of comparison for the springs and the fruit.",
            "bn": "ইবন কাসীর এই শব্দটিকে একটি যুক্তিতে কাজে লাগান। তাঁর মতে প্রথম দুই বাগান মর্যাদায় এগুলোর চেয়ে উঁচু, আর এর পক্ষে তিনি কয়েকটি প্রমাণ দেন। একটি প্রমাণ বর্ণনার ভাষা। প্রথম জোড়া সম্পর্কে আল্লাহ ৫৫:৪৮ আয়াতে বলেছেন যাওয়াতা আফনান, আফনানে ভরা, অর্থাৎ ছড়ানো ডালপালা কিংবা নানা রকম আনন্দ। আর এই জোড়া সম্পর্কে বলেছেন মুদহাম্মাতান, প্রচুর সেচে গাঢ়। ইবন কাসীর লেখেন, কোনো সন্দেহ নেই যে প্রথম দুটি উত্তম, তাদের ডালপালা সতেজ, নবীন, একটা আরেকটার সঙ্গে জড়ানো। ঝরনা আর ফলের বেলাতেও তিনি একই রকম তুলনা করেন।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari's report, also places this verse with the lower pair. He read the first gardens as those of the foremost, then said Allah returned to the companions of the right at 55:62, and gave his gloss of mudhammatan there. That report is quoted in the article on 55:46 and 55:47. Whether below in 55:62 means lower in degree or lower in excellence is a disagreement the article on 55:62 sets out, together with the report of gardens of gold and of silver, so it is not retold here.",
            "bn": "তাবারীর বর্ণনায় ইবন যায়দও এই আয়াতকে নিচের জোড়ার সঙ্গেই রাখেন। তিনি প্রথম বাগানগুলোকে অগ্রগামীদের বাগান বলে পড়েছেন। তারপর বলেছেন, ৫৫:৬২ আয়াতে আল্লাহ ফিরে এলেন ডান দিকের লোকদের কথায়, আর সেখানেই মুদহাম্মাতানের ব্যাখ্যা দিয়েছেন। বর্ণনাটি উদ্ধৃত আছে ৫৫:৪৬ ও ৫৫:৪৭ আয়াতের প্রবন্ধে। ৫৫:৬২ আয়াতের নিচে মানে মর্যাদায় নিচে নাকি শ্রেষ্ঠত্বে নিচে, এ নিয়ে মতভেদ আছে। ৫৫:৬২ আয়াতের প্রবন্ধ সেই মতভেদ আর সোনা ও রুপার বাগানের বর্ণনা তুলে ধরেছে, তাই এখানে আর বলা হলো না।"
          },
          {
            "en": "Ma'arif al-Qur'an adds a caution. This description is not assigned to the first two gardens, it says, but that does not necessarily imply that they lack it; the first pair is described as having many branches, and that comprehends the quality of dark green as well. The article on 55:66 carries the same caution over to the springs. Both views are given here as their authors give them: Ibn Kathir reads the difference in wording as a sign of rank, and Ma'arif al-Qur'an warns against reading an absence as a lack.",
            "bn": "মাআরিফুল কুরআন একটি সতর্কতা যোগ করে। সেখানে বলা হয়েছে, এ গুণ প্রথম দুই বাগানের বেলায় বলা হয়নি, তবে তাতে অবশ্যই বোঝায় না যে তাদের মধ্যে গুণটি নেই। প্রথম জোড়াকে বলা হয়েছে অনেক ডালপালাওয়ালা, আর ঘন সবুজের গুণ তার ভেতরেই ধরা আছে। ৫৫:৬৬ আয়াতের প্রবন্ধ একই সতর্কতা ঝরনার বেলায় টেনে নিয়েছে। দুটি মতই এখানে রাখা হলো যেভাবে লেখকেরা বলেছেন। ইবন কাসীর শব্দের পার্থক্যে মর্যাদার চিহ্ন দেখেন, আর মাআরিফুল কুরআন সতর্ক করে যে কোনো কিছুর উল্লেখ না থাকা মানেই তা না থাকা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Lower Pair, Still Deep Green",
          "bn": "নিচের জোড়া, তবু গাঢ় সবুজ"
        },
        "p": [
          {
            "en": "None of the tafsir texts consulted for this verse attaches a hadith to it, and none gives an occasion of revelation. The report of two gardens of gold and two of silver, which Ibn Kathir brings to this passage, belongs to the comparison of the two pairs and is discussed in the article on 55:62. This article builds nothing on it. What remains is the word itself, and what the commentators saw in it.",
            "bn": "এই আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, কোনোটিই নাযিলের প্রেক্ষাপটও বলেনি। সোনার দুই বাগান আর রুপার দুই বাগানের যে বর্ণনা ইবন কাসীর এই অংশে আনেন, তা দুই জোড়ার তুলনার সঙ্গে সম্পর্কিত, আর তার আলোচনা আছে ৫৫:৬২ আয়াতের প্রবন্ধে। এই প্রবন্ধ তার উপর কিছু দাঁড় করায়নি। বাকি থাকে শব্দটি নিজে, আর তাফসীরকারেরা তাতে যা দেখেছেন।"
          },
          {
            "en": "Even the second pair, the pair described as below, is so full of water that its green runs dark. If that is the lower gift, the refrain at 55:65 lands with weight: so which of the favours of your Lord would you two deny? In this description the lower gardens are no consolation prize. They are deep, watered and alive.",
            "bn": "দ্বিতীয় জোড়া, যাদের নিচে বলা হয়েছে, তারাও এত পানিতে ভরা যে তাদের সবুজ কালচে হয়ে এসেছে। নিচের উপহারই যদি এমন হয়, তবে ৫৫:৬৫ আয়াতের ধুয়া ভারী হয়ে নামে: অতএব তোমাদের রবের কোন নিয়ামতকে তোমরা দুজন অস্বীকার করবে? এ বর্ণনায় নিচের বাগান কোনো সান্ত্বনা পুরস্কার নয়। তা গাঢ়, পানিতে ভরা, জীবন্ত।"
          },
          {
            "en": "Two lessons sit in this one word. The first is to aim high, since the surah itself sets one pair above another, and it names the way to the first pair at 55:46: fear of the standing before one's Lord. The second is to thank Allah for gifts so constant that they no longer catch the eye, the way a garden's green stops catching the eye of someone who lives beside it. A heart kept watered with remembrance should grow deeper in thanks with time, not paler.",
            "bn": "এই একটি শব্দে দুটি শিক্ষা আছে। প্রথমটি হলো উঁচু লক্ষ্য রাখা। সূরা নিজেই এক জোড়াকে আরেক জোড়ার উপরে রেখেছে, আর প্রথম জোড়ায় পৌঁছানোর পথও বলে দিয়েছে ৫৫:৪৬ আয়াতে: রবের সামনে দাঁড়ানোর ভয়। দ্বিতীয়টি হলো এমন নিয়ামতের জন্য আল্লাহর শোকর আদায় করা, যা এত নিয়মিত আসে যে আর চোখে পড়ে না। বাগানের পাশে যে থাকে, বাগানের সবুজ যেমন তার চোখে আর পড়ে না। জিকিরে সতেজ রাখা অন্তরের শোকর সময়ের সঙ্গে ফিকে হওয়ার কথা নয়, আরও গাঢ় হওয়ার কথা।"
          }
        ]
      }
    ]
  },
  "55:66": {
    "sections": [
      {
        "h": {
          "en": "Springs for the Second Pair",
          "bn": "দ্বিতীয় জোড়ার দুই ঝরনা"
        },
        "p": [
          {
            "en": "Fihima aynani naddakhatan: in both of them are two springs, gushing. The verse is three Arabic words, and the word that carries its picture comes last. It belongs to the second description of gardens, which opened at 55:62 with wa-min dunihima jannatan and continued at 55:64 with a single word, mudhammatan, dark green. Now water enters that picture. The refrain at 55:67 follows at once, as it follows every gift named in this surah: so which of the favours of your Lord would you two deny?",
            "bn": "ফীহিমা আইনানি নাদ্দাখাতান: দুটি বাগানেই আছে দুটি ঝরনা, উথলে ওঠা। আয়াতটি আরবিতে মাত্র তিনটি শব্দের, আর যে শব্দে আসল ছবিটা ফোটে, সেটা আসে সবার শেষে। এ আয়াত বাগানের দ্বিতীয় বর্ণনার অংশ। সে বর্ণনা শুরু হয়েছিল ৫৫:৬২ আয়াতে, ওয়া মিন দূনিহিমা জান্নাতান দিয়ে। তারপর ৫৫:৬৪ আয়াতে এসেছিল একটিমাত্র শব্দ, মুদহাম্মাতান, গাঢ় সবুজ। এবার সেই ছবিতে যোগ হলো পানি। আর এ সূরায় প্রতিটি দানের পরে যেমন আসে, তেমনি ৫৫:৬৭ আয়াতে সঙ্গে সঙ্গে ফিরে আসে সেই প্রশ্ন: তোমরা দুই দল তোমাদের রবের কোন কোন নিয়ামত অস্বীকার করবে?"
          },
          {
            "en": "The two translations used here make different choices. The English gives two springs, spouting, a plain rendering of the Arabic participle. The Bengali says that in both gardens are two fountains, gushing up without pause and in great abundance. Without pause and in abundance are not separate words in the Arabic. They bring in one of the readings set out below, the one that says the springs are full and never stop. That is a respected reading, but it is a reading, and a reader should know where the word naddakhatan ends and its explanation begins.",
            "bn": "এখানে ব্যবহৃত দুই অনুবাদ দুই পথে গেছে। ইংরেজি অনুবাদ সোজাসুজি বলেছে: দুটি ঝরনা, উৎক্ষিপ্ত হচ্ছে। এটি আরবি শব্দেরই সরল রূপ। বাংলা অনুবাদ বলছে, দুটো বাগানেই আছে অবিরাম ও প্রচুর পরিমাণে উৎক্ষিপ্তমান দুটো ঝর্ণাধারা। অবিরাম আর প্রচুর, এ দুটি কথা আরবিতে আলাদা কোনো শব্দ হিসেবে নেই। নিচে যে ব্যাখ্যাগুলো আসছে, তার একটিকে অনুবাদ নিজের ভেতরে টেনে নিয়েছে: ঝরনা দুটি ভরপুর, কখনো থামে না। ব্যাখ্যাটি গ্রহণযোগ্য, তবে তা ব্যাখ্যাই। পাঠকের জানা দরকার, নাদ্দাখাতান শব্দ কোথায় শেষ আর তার ব্যাখ্যা কোথায় শুরু।"
          }
        ]
      },
      {
        "h": {
          "en": "The Force in Nadkh",
          "bn": "নাদখ শব্দের জোর"
        },
        "p": [
          {
            "en": "The commentators agree on the core of the word. At-Tabari glosses naddakhatan with a single word, fawwaratan, welling up. As-Sa'di says exactly the same and nothing more. Al-Muyassar puts it in a full sentence: in the two gardens are two springs welling up with water, which do not cease. Al-Baghawi defines the root itself: an-nadkh is the welling up of water from the spring, and he too adds that the two do not cease. The picture in every one of these is water rising from its source, pressed up from below.",
            "bn": "শব্দটির মূল অর্থে তাফসীরকারেরা একমত। তাবারী নাদ্দাখাতানের অর্থ দেন এক শব্দে: ফাওয়ারাতান, উথলে ওঠা। সা’দীও ঠিক এটুকুই বলেন, এর বেশি কিছু না। মুয়াসসার পুরো বাক্যে বলে: দুই বাগানে আছে পানিতে উথলে ওঠা দুটি ঝরনা, যা কখনো থামে না। বাগাভী ধাতুটিরই সংজ্ঞা দেন: নাদখ মানে ঝরনার মুখ থেকে পানির উথলে ওঠা। তিনিও যোগ করেন, ঝরনা দুটি কখনো বন্ধ হয় না। সবগুলো ব্যাখ্যায় ছবিটা একই: পানি উঠে আসছে উৎস থেকে, নিচ থেকে ঠেলে।"
          },
          {
            "en": "Al-Qurtubi adds a point of language. Nadkh, spelled with the letter kha, he writes, is more than nadh, spelled with the letter ha. The two words lie close in sound, and his remark marks the one used in this verse as the stronger of the pair. The form of the word itself is intensive, with its middle letter doubled: naddakha rather than a plain nadikha. Taken together, the gloss and the form describe springs that do not seep or trickle. They well up, and keep welling up.",
            "bn": "কুরতুবী এখানে ভাষার একটি সূক্ষ্ম কথা যোগ করেন। খা অক্ষর দিয়ে লেখা নাদখ, তাঁর ভাষায়, হা অক্ষর দিয়ে লেখা নাদহ-এর চেয়ে বেশি। উচ্চারণে শব্দ দুটি কাছাকাছি। তাঁর মন্তব্য অনুযায়ী এ আয়াতে যে শব্দ এসেছে, সেটাই দুটির মধ্যে বেশি জোরালো। শব্দের গঠনেও সেই জোর আছে। মাঝের অক্ষরটি দ্বিগুণ হয়ে এসেছে: সাধারণ নাদিখা নয়, নাদ্দাখা। অর্থ আর গঠন মিলিয়ে যে ঝরনার ছবি দাঁড়ায়, তা চুইয়ে পড়ে না, টিপটিপ করেও ঝরে না। তা উথলে ওঠে, আর উথলে উঠতেই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Welling Up, but With What?",
          "bn": "উথলে ওঠে, কিন্তু কী নিয়ে?"
        },
        "p": [
          {
            "en": "Once the meaning of the verb is settled, a question remains, and at-Tabari states it outright: the people of interpretation differed over what the two springs gush with. He gives five answers, each with its chain. The first is water. He reports it from Ikrima, from Ibn Zayd, and from Ibn Abbas (RA) by way of Ali ibn Abi Talha: they gush with water. The second is fullness. Ad-Dahhak said the two springs are full and do not cease, and that is the reading the Bengali translation has folded in.",
            "bn": "ক্রিয়াটির অর্থ ঠিক হওয়ার পরও একটি প্রশ্ন থেকে যায়, আর তাবারী তা খোলাখুলি বলেন: ঝরনা দুটি কী নিয়ে উথলে ওঠে, তা নিয়ে তাফসীরবিদদের মধ্যে মতভেদ হয়েছে। তিনি সনদসহ পাঁচটি জবাব উল্লেখ করেন। প্রথম জবাব পানি। এটি তিনি এনেছেন ইকরিমা থেকে, ইবন যায়দ থেকে, আর আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে: ঝরনা দুটি পানি নিয়ে উথলে ওঠে। দ্বিতীয় জবাব পূর্ণতা। দাহহাক বলেছেন, ঝরনা দুটি ভরপুর, কখনো বন্ধ হয় না। বাংলা অনুবাদ এ ব্যাখ্যাটিকেই নিজের ভেতরে নিয়েছে।"
          },
          {
            "en": "The third and fourth answers come from a narrator at-Tabari names only as Sa'id, through two chains that both pass through one Ja'far. In the first he says the springs gush with water and fruit; in the second, with colours of fruit. Al-Qurtubi gives the first of these from Sa'id ibn Jubayr: with kinds of fruit and water. The fifth answer is again from Ibn Abbas (RA), by a different chain through Muhammad ibn Sa'd and his family: they gush with goodness, bi-l-khayr. The same Companion therefore appears at two points in at-Tabari's list.",
            "bn": "তৃতীয় ও চতুর্থ জবাব এসেছে এমন এক বর্ণনাকারী থেকে, যাঁকে তাবারী শুধু সাঈদ নামে উল্লেখ করেছেন। দুটি সনদই জা‘ফর নামের একজনের মধ্য দিয়ে এসেছে। একটিতে তিনি বলেন, ঝরনা দুটি পানি আর ফল নিয়ে উথলে ওঠে। অন্যটিতে বলেন, নানা রঙের ফল নিয়ে। কুরতুবী প্রথম কথাটি এনেছেন সাঈদ ইবন জুবায়র থেকে: নানা রকম ফল আর পানি নিয়ে। পঞ্চম জবাবও ইবন আব্বাস (রাঃ)-এর, তবে ভিন্ন সনদে, মুহাম্মাদ ইবন সা‘দ ও তাঁর পরিবারের সূত্রে: ঝরনা দুটি উথলে ওঠে কল্যাণ নিয়ে, বিল-খাইর। ফলে তাবারীর তালিকায় একই সাহাবীর নাম দুই জায়গায় দেখা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What a Spring Is Known For",
          "bn": "ঝরনা বলতে যা বোঝায়"
        },
        "p": [
          {
            "en": "At-Tabari does not leave the list open. The most correct of these sayings, he writes, is that of those who said the springs gush with water, because that is what is known of springs, since they were springs of water. His reasoning is worth noticing. He does not call the other narrations false, and he does not judge their chains in this passage. He weighs them against the ordinary meaning of the word ayn, a spring, and he prefers the reading that asks the least of that word.",
            "bn": "তাবারী তালিকাটি খোলা রেখে দেননি। তিনি লেখেন, এসব মতের মধ্যে সবচেয়ে সঠিক তাঁদের কথা, যাঁরা বলেছেন ঝরনা দুটি পানি নিয়ে উথলে ওঠে। কারণ ঝরনা বলতে মানুষ এটাই বোঝে, ঝরনা তো পানিরই হয়। তাঁর যুক্তির ধরনটা লক্ষ করার মতো। অন্য বর্ণনাগুলোকে তিনি মিথ্যা বলেননি, এ আলোচনায় সেগুলোর সনদ নিয়েও কোনো রায় দেননি। তিনি সেগুলো মেপেছেন আইন শব্দের সাধারণ অর্থের সঙ্গে, যার মানে ঝরনা। আর যে ব্যাখ্যা শব্দটির উপর সবচেয়ে কম বোঝা চাপায়, সেটিকেই তিনি বেছে নিয়েছেন।"
          },
          {
            "en": "Ibn Kathir's Arabic gives the report from Ali ibn Abi Talha from Ibn Abbas (RA) with another gloss: fayyadatan, overflowing. That is the same route by which at-Tabari has Ibn Abbas say the springs gush with water, and the two wordings sit easily together: water that wells up until it brims over. Ibn Kathir then quotes ad-Dahhak as at-Tabari does: full, never ceasing. Al-Qurtubi opens his own comment with Ibn Abbas: welling up with water. On the plain sense, the commentaries consulted here speak with one voice.",
            "bn": "ইবন কাসীরের আরবি তাফসীরে আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর বর্ণনাটি এসেছে আরেকটি শব্দে: ফাইয়াদাতান, উপচে পড়া। তাবারী এই একই সূত্রে ইবন আব্বাসের কথা এনেছেন যে ঝরনা দুটি পানি নিয়ে উথলে ওঠে। দুই শব্দে কোনো বিরোধ নেই। পানি উথলে উঠতে উঠতে কানা ছাপিয়ে পড়ে। এরপর ইবন কাসীরও তাবারীর মতো দাহহাকের কথা আনেন: ভরপুর, কখনো থামে না। কুরতুবীও তাঁর আলোচনা শুরু করেন ইবন আব্বাসের কথা দিয়ে: পানি নিয়ে উথলে ওঠা। সাধারণ অর্থের প্রশ্নে এখানে দেখা সব তাফসীর এক সুরে কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Musk, Ambergris and Blessing",
          "bn": "মিশক, আম্বর আর বরকত"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi then record the wider readings. Al-Baghawi has Ibn Abbas (RA) say: they gush with goodness and blessing upon the people of Paradise. Al-Qurtubi gives the same from him and adds that al-Hasan and Mujahid said it too. Then come reports of fragrance. Al-Baghawi has Ibn Mas'ud (RA) say: they gush with musk and camphor upon the friends of Allah. From Anas ibn Malik (RA) he gives: with musk and ambergris in the homes of the people of Paradise, like a shower of rain.",
            "bn": "এরপর কুরতুবী ও বাগাভী আরও বিস্তৃত ব্যাখ্যাগুলো উল্লেখ করেন। বাগাভীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেন: ঝরনা দুটি জান্নাতবাসীদের উপর কল্যাণ ও বরকত নিয়ে উথলে ওঠে। কুরতুবীও তাঁর থেকে একই কথা এনেছেন এবং বলেছেন, হাসান ও মুজাহিদও এমনটাই বলেছেন। তারপর আসে সুগন্ধের বর্ণনা। বাগাভীর বর্ণনায় ইবন মাসঊদ (রাঃ) বলেন: আল্লাহর ওলীদের উপর ঝরনা দুটি মিশক ও কর্পূর নিয়ে উথলে ওঠে। আর আনাস ইবন মালিক (রাঃ) থেকে তিনি আনেন: জান্নাতবাসীদের ঘরে ঘরে মিশক ও আম্বর নিয়ে, ঝুম বৃষ্টির মতো।"
          },
          {
            "en": "Al-Qurtubi gathers these under three names, Ibn Mas'ud, Ibn Abbas and Anas: the springs gush upon the friends of Allah with musk, ambergris and camphor in the homes of the people of Paradise, as the spray of rain falls. He then quotes at-Tirmidhi, who lists still more: kinds of fruit and favours, adorned maidens, saddled mounts and coloured garments. These are sayings of Companions and later scholars, and both commentators give them without a chain. None of them is a saying of the Prophet ﷺ, and none should be read as one.",
            "bn": "কুরতুবী এগুলো একত্র করেছেন তিনজনের নামে, ইবন মাসঊদ, ইবন আব্বাস ও আনাস: জান্নাতবাসীদের ঘরে ঘরে আল্লাহর ওলীদের উপর ঝরনা দুটি মিশক, আম্বর ও কর্পূর ছিটিয়ে দেয়, যেমন বৃষ্টির ছাট এসে পড়ে। এরপর তিনি তিরমিযীর কথা উদ্ধৃত করেন, যিনি তালিকা আরও লম্বা করেছেন: নানা রকম ফল ও নিয়ামত, সুসজ্জিত তরুণী, জিন-লাগানো বাহন আর রঙিন পোশাক। এসব সাহাবী ও পরবর্তী আলিমদের কথা। দুই তাফসীরকারের কেউই এগুলোর সনদ দেননি। এর একটিও নবী ﷺ-এর বাণী নয়, আর নবীর বাণী হিসেবে পড়াও ঠিক হবে না।"
          },
          {
            "en": "No commentary consulted here attaches a hadith of the Prophet ﷺ to this verse, and none gives a cause of revelation for it. The narration of two gardens of gold and two of silver, which Ibn Kathir recalls over this group of verses, was quoted and discussed in the reflection on 55:46 and 55:47 and is not repeated here. What remains for 55:66 is a single word and the careful reports about it. That turns out to be enough to start a disagreement of its own.",
            "bn": "এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি, আর এর শানে নুযূলও কেউ উল্লেখ করেনি। সোনার দুটি আর রুপার দুটি বাগানের যে বর্ণনা ইবন কাসীর এ আয়াতগুচ্ছের আলোচনায় স্মরণ করিয়ে দেন, তা ৫৫:৪৬ ও ৫৫:৪৭ আয়াতের আলোচনায় উদ্ধৃত হয়েছে, এখানে আবার আনা হলো না। ৫৫:৬৬ আয়াতের জন্য থাকে শুধু একটি শব্দ আর তা নিয়ে সাবধানে বর্ণিত কথাগুলো। দেখা যাবে, নিজস্ব একটি মতভেদ শুরু হওয়ার জন্য এটুকুই যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Flowing Set Against Gushing",
          "bn": "বয়ে চলা বনাম উথলে ওঠা"
        },
        "p": [
          {
            "en": "Fihima aynani tajriyan: in both of them are two springs, flowing. That is 55:50, in the description of the first pair. At-Tabari explains it simply: springs of water running through the two gardens. Ibn Kathir says they run freely to water the trees and branches, so that these bear fruit of every colour, and he reports from al-Hasan al-Basri that one is called Tasnim and the other Salsabil. Al-Qurtubi gives the same names from Ibn Abbas (RA) and al-Hasan, and reads the dual as one flowing spring in each garden.",
            "bn": "ফীহিমা আইনানি তাজরিয়ান: দুটি বাগানেই আছে দুটি ঝরনা, বয়ে চলা। এটি ৫৫:৫০ আয়াত, প্রথম জোড়া বাগানের বর্ণনায়। তাবারীর ব্যাখ্যা সরল: পানির দুটি ঝরনা, যা বাগান দুটির ভেতর দিয়ে বয়ে যায়। ইবন কাসীর বলেন, ঝরনা দুটি অবাধে বয়ে গিয়ে গাছপালা আর ডালপালায় পানি দেয়, ফলে সেগুলোতে সব রঙের ফল ধরে। হাসান বসরী থেকে তিনি বর্ণনা করেন, একটির নাম তাসনীম, অন্যটির সালসাবীল। কুরতুবীও ইবন আব্বাস (রাঃ) ও হাসান থেকে এই দুটি নাম এনেছেন। আর দ্বিবচনটি তিনি বুঝেছেন এভাবে: প্রতিটি বাগানে একটি করে বয়ে চলা ঝরনা।"
          },
          {
            "en": "Set side by side, the two verses differ in one word: tajriyan, flowing, against naddakhatan, gushing. Ibn Kathir notes the change and adds directly: al-jary aqwa min an-nadkh, flowing is stronger than gushing. The abridged English edition places this sentence inside the report from Ibn Abbas (RA); the Arabic leaves it standing just after the report, without a name. Al-Qurtubi, writing on 55:62, says the same in his own voice: the springs of the second pair well up, but they are not like the two that flow, because gushing falls short of flowing.",
            "bn": "দুটি আয়াত পাশাপাশি রাখলে পার্থক্য শুধু একটি শব্দে: তাজরিয়ান, বয়ে চলা, আর নাদ্দাখাতান, উথলে ওঠা। ইবন কাসীর পরিবর্তনটি লক্ষ করেন এবং সঙ্গে সঙ্গে বলেন: আল-জারয়ু আকওয়া মিনান নাদখ, বয়ে চলা উথলে ওঠার চেয়ে শক্তিশালী। সংক্ষিপ্ত ইংরেজি সংস্করণে বাক্যটি ইবন আব্বাস (রাঃ)-এর বর্ণনার ভেতরে বসানো। আরবি মূল পাঠে বাক্যটি বর্ণনার ঠিক পরে আলাদা দাঁড়িয়ে আছে, কারও নাম ছাড়া। কুরতুবী ৫৫:৬২ আয়াতের আলোচনায় নিজের ভাষায় একই কথা বলেন: দ্বিতীয় জোড়ার ঝরনা উথলে ওঠে ঠিকই, কিন্তু বয়ে চলা দুটির মতো নয়, কারণ উথলে ওঠা বয়ে চলার চেয়ে কম।"
          },
          {
            "en": "Yet al-Qurtubi also records the opposite judgement, under 55:66 itself. After listing the many things the springs were said to gush with, he quotes at-Tirmidhi: this indicates that gushing is more than flowing. Al-Qurtubi's own remark that nadkh exceeds nadh compares two different words, not the two verses, and he does not use it to rank the gardens. A last view, introduced with qila, it is said, joins the two verbs: the springs well up and then flow. The sources give both judgements, and this article leaves them standing side by side.",
            "bn": "তবু কুরতুবী ৫৫:৬৬ আয়াতের আলোচনাতেই উল্টো রায়টিও লিখে রেখেছেন। ঝরনা দুটি কী কী নিয়ে উথলে ওঠে বলে বর্ণিত হয়েছে, তার লম্বা তালিকার পর তিনি তিরমিযীর কথা উদ্ধৃত করেন: এ থেকে বোঝা যায়, উথলে ওঠা বয়ে চলার চেয়ে বেশি। নাদখ যে নাদহ-এর চেয়ে বেশি, কুরতুবীর এ মন্তব্য দুটি ভিন্ন শব্দের তুলনা, দুই আয়াতের নয়। বাগানের স্তর ঠিক করতে তিনি এটি ব্যবহারও করেননি। সবশেষে 'বলা হয়' দিয়ে একটি মত আসে, যা দুই ক্রিয়াকে মিলিয়ে দেয়: ঝরনা প্রথমে উথলে ওঠে, তারপর বয়ে চলে। সূত্রগুলো দুই রায়ই দিয়েছে, আর এ প্রবন্ধ দুটিকে পাশাপাশিই রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ranking From Words Alone",
          "bn": "শুধু শব্দ দেখে স্তর মাপা"
        },
        "p": [
          {
            "en": "This small disagreement over two verbs sits inside a larger one, which the article on 55:62 sets out in full. In brief: Ibn Kathir holds that the first pair is higher by the text of the Qur'an, and the springs are among his proofs. Al-Qurtubi argues the same from the paired descriptions. Against them, ad-Dahhak and al-Hakim at-Tirmidhi, both as al-Qurtubi reports them, rank the second pair higher. On 55:62 al-Qurtubi says al-Hakim argued for it by what we shall mention from him. The remark under 55:66 fits that promise, though there he writes only the name at-Tirmidhi.",
            "bn": "দুই ক্রিয়া নিয়ে এই ছোট মতভেদটি আসলে একটি বড় মতভেদের অংশ, যা ৫৫:৬২ আয়াতের প্রবন্ধে বিস্তারিত এসেছে। সংক্ষেপে: ইবন কাসীরের মতে কুরআনের ভাষ্য অনুযায়ীই প্রথম জোড়া উঁচু স্তরের, আর ঝরনার তুলনা তাঁর দলিলগুলোর একটি। কুরতুবীও দুই জোড়ার বর্ণনা মিলিয়ে একই যুক্তি দেন। অপর দিকে দাহহাক ও হাকীম তিরমিযী, দুজনই কুরতুবীর বর্ণনা অনুযায়ী, দ্বিতীয় জোড়াকে উঁচু স্তরে রাখেন। ৫৫:৬২ আয়াতের আলোচনায় কুরতুবী বলেছেন, হাকীম তাঁর এ মতের পক্ষে যুক্তি দিয়েছেন, যা আমরা পরে তাঁর থেকে উল্লেখ করব। ৫৫:৬৬ আয়াতের নিচে আসা মন্তব্যটি সেই প্রতিশ্রুতির সঙ্গে মিলে যায়, যদিও সেখানে কুরতুবী শুধু তিরমিযী নামটিই লিখেছেন।"
          },
          {
            "en": "Ma'arif al-Qur'an, in the same group of verses, adds a caution worth carrying over. Writing on mudhammatan, dark green, at 55:64, it notes that this description is not given to the first two gardens, and that this does not necessarily mean they lack the quality. The same care fits here. That the first pair is said to flow and the second to gush does not by itself prove that either lacks what the other has. A comparison of words can suggest a ranking; on its own it cannot settle one.",
            "bn": "একই আয়াতগুচ্ছে মাআরিফুল কুরআন একটি সতর্কবাণী দিয়েছে, যা এখানেও খাটে। ৫৫:৬৪ আয়াতের মুদহাম্মাতান, অর্থাৎ গাঢ় সবুজ, শব্দটি নিয়ে বলতে গিয়ে সেখানে বলা হয়েছে: প্রথম দুই বাগানের বেলায় এ বিশেষণ আসেনি, তবে তার মানে এই নয় যে সেগুলোতে এ গুণ নেই। এখানেও একই সাবধানতা দরকার। প্রথম জোড়ার ঝরনা বয়ে চলে আর দ্বিতীয় জোড়ার ঝরনা উথলে ওঠে, শুধু এটুকু থেকে প্রমাণ হয় না যে একটিতে অন্যটির গুণ নেই। শব্দের তুলনা স্তরের দিকে ইঙ্গিত দিতে পারে, কিন্তু একা তা চূড়ান্ত রায় দিতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Gifts That Never Run Dry",
          "bn": "যে দান কখনো ফুরায় না"
        },
        "p": [
          {
            "en": "Whichever pair is higher, several readers of naddakhatan stress one thing: these springs do not fail. Ad-Dahhak says it outright, full and never ceasing, and al-Baghawi and al-Muyassar repeat it. In this world even a good spring has its seasons, and a well must be dug, kept clean and drawn from. In the garden the water rises of itself. The refrain at 55:67 then turns the picture into a question put to jinn and humankind: which of your Lord's favours would you deny? It is asked of a garden many read as the lower.",
            "bn": "কোন জোড়া উঁচু, সে প্রশ্ন যেভাবেই মীমাংসা হোক, নাদ্দাখাতানের কয়েকজন ব্যাখ্যাকার একটি কথায় জোর দেন: এ ঝরনা কখনো ফুরায় না। দাহহাক কথাটা সরাসরি বলেছেন, ভরপুর আর বিরামহীন। বাগাভী ও মুয়াসসারও তা-ই বলেছেন। দুনিয়ায় ভালো ঝরনারও মৌসুম আছে। কূপ খুঁড়তে হয়, পরিষ্কার রাখতে হয়, পানি টেনে তুলতে হয়। জান্নাতে পানি নিজে থেকেই উঠে আসে। তারপর ৫৫:৬৭ আয়াত ছবিটাকে জিন ও মানুষের প্রতি একটি প্রশ্নে বদলে দেয়: তোমাদের রবের কোন নিয়ামত তোমরা অস্বীকার করবে? অথচ প্রশ্নটা আসছে এমন এক বাগান প্রসঙ্গে, যাকে অনেকেই নিচের স্তরের বলে পড়েছেন।"
          },
          {
            "en": "Al-Qurtubi, on the flowing springs of 55:50, records a saying of Abu Bakr al-Warraq: two flowing springs for the one whose eyes flowed in this world from fear of Allah. It is a reflection, not a narration, and it is tied to the first pair, not to this one. Still, it suggests a way of holding both verses together. The springs of the gardens answer something that first flowed in a heart. A believer who wants the higher pair can begin with that fear and those tears; one who fears falling short should know the second pair has springs too.",
            "bn": "৫৫:৫০ আয়াতের বয়ে চলা ঝরনার আলোচনায় কুরতুবী আবু বকর ওয়াররাকের একটি কথা লিখেছেন: দুটি বয়ে চলা ঝরনা তার জন্য, দুনিয়াতে আল্লাহর ভয়ে যার দুই চোখ দিয়ে পানি বয়ে যেত। এটি একটি উপলব্ধি, কোনো বর্ণনা নয়। আর কথাটা প্রথম জোড়া বাগান নিয়ে, এ আয়াত নিয়ে নয়। তবু এতে দুই আয়াতকে একসঙ্গে দেখার একটা পথ মেলে। বাগানের ঝরনা যেন সেই কিছুর জবাব, যা আগে কোনো অন্তরে বয়ে গিয়েছিল। যে মুমিন উঁচু জোড়া চান, তিনি শুরু করতে পারেন সেই ভয় আর সেই চোখের পানি দিয়ে। আর যিনি পিছিয়ে পড়ার ভয় করেন, তাঁর জানা থাকুক, দ্বিতীয় জোড়াতেও ঝরনা আছে।"
          },
          {
            "en": "One limit must be kept. The verse describes gardens and their springs; it does not say which living person will be given which pair, and it licenses no one to rank another Muslim as a first-pair or a second-pair believer. What it offers each reader is an invitation about his own heart: to thank Allah for gifts that have never stopped, to aim higher than he has aimed so far, and to let some good well up from him without waiting to be pressed for it.",
            "bn": "একটি সীমা মেনে চলতেই হবে। আয়াতটি বাগান আর তার ঝরনার বর্ণনা দেয়। কোন জীবিত মানুষ কোন জোড়া পাবে, তা বলে না। আর অন্য কোনো মুসলিমকে প্রথম জোড়ার বা দ্বিতীয় জোড়ার মুমিন বলে ভাগ করার অনুমতিও কাউকে দেয় না। প্রত্যেক পাঠকের জন্য এখানে আছে নিজের অন্তর নিয়ে একটি আহ্বান। যে দান কখনো থামেনি, তার জন্য আল্লাহর শুকরিয়া আদায় করা। এতদিন যতটা লক্ষ্য ছিল, তার চেয়ে উঁচুতে চোখ রাখা। আর কেউ চাপ দেওয়ার অপেক্ষা না করে নিজের ভেতর থেকে কিছু কল্যাণ উথলে উঠতে দেওয়া।"
          }
        ]
      }
    ]
  },
  "55:68": {
    "sections": [
      {
        "h": {
          "en": "Fruit, Palms and Pomegranates",
          "bn": "ফল, খেজুর আর ডালিম"
        },
        "p": [
          {
            "en": "Fihima fakihatun wa nakhlun wa rummanun: in both of them are fruit, and palms, and pomegranates. The verse is four words long. It belongs to the second pair of gardens, the pair opened at 55:62, whose rank and residents are taken up in that verse's own article. Since then the surah has called these gardens dark green at 55:64 and given them two gushing springs at 55:66. Now it turns to what grows in them, and the refrain at 55:69 follows at once.",
            "bn": "ফীহিমা ফাকিহাতুঁও ওয়া নাখলুঁও ওয়া রুম্মান: দুটিতেই আছে ফল, আর খেজুর গাছ, আর ডালিম। আয়াতটি মোটে চারটি শব্দের। এটি দ্বিতীয় জোড়া বাগানের অংশ। সে জোড়ার শুরু ৫৫:৬২ আয়াতে, আর তার স্তর ও বাসিন্দাদের আলোচনা সেই আয়াতের নিজস্ব প্রবন্ধে। এর মধ্যে সূরা ৫৫:৬৪ আয়াতে বাগান দুটিকে গাঢ় সবুজ বলেছে, আর ৫৫:৬৬ আয়াতে দিয়েছে উথলে ওঠা দুটি ঝরনা। এবার কথা ঘোরে সেখানে কী জন্মায় তার দিকে। ঠিক পরেই ৫৫:৬৯ আয়াতে আসে ধুয়া।"
          },
          {
            "en": "The commentators start from plain glosses. At-Tabari paraphrases the verse as in these two dark-green gardens are fruit, palms and pomegranates, tying the pronoun back to the colour just described. Al-Muyassar renders fakiha as the kinds of fruit, and as-Sa'di as fruit of every sort. So far the verse reads as a list. The question that occupies the longer commentaries is why the list does not stop after its first word, when palms and pomegranates are themselves things that bear fruit.",
            "bn": "তাফসীরকারেরা শুরু করেন সরল ব্যাখ্যা দিয়ে। তাবারী আয়াতটির অর্থ বলেন এভাবে: এই গাঢ় সবুজ বাগান দুটিতে আছে ফল, খেজুর গাছ আর ডালিম। এতে 'দুটিতে' সর্বনামটি সদ্য বলা রঙের সঙ্গে জুড়ে যায়। মুয়াসসার ফাকিহা শব্দের অর্থ করে নানা জাতের ফল, আর সা'দী বলেন সব রকমের ফল। এ পর্যন্ত আয়াতটি একটা তালিকা মাত্র। বড় তাফসীরগুলো যে প্রশ্নে সময় দেয় তা হলো, প্রথম শব্দেই তালিকা থামল না কেন, যখন খেজুর আর ডালিমও তো ফলই দেয়?"
          }
        ]
      },
      {
        "h": {
          "en": "Why Name Them a Second Time",
          "bn": "দ্বিতীয়বার নাম কেন"
        },
        "p": [
          {
            "en": "At-Tabari states the problem directly. There has been disagreement, he says, over why palms and pomegranates were mentioned again, when it had already been said that fruit is in the two gardens. Some said they were mentioned because palms and pomegranates are not fruit. Others said they are fruit. Al-Baghawi reports the same split in fewer words, and al-Qurtubi treats the verse under two questions: whether the two belong to fruit at all, and a ruling on oaths that follows from the answer.",
            "bn": "তাবারী সমস্যাটি সরাসরি তুলে ধরেন। বাগান দুটিতে ফল আছে, এ কথা আগেই বলা হয়ে গেছে। তবু খেজুর আর ডালিমের নাম আবার কেন এল, তিনি বলেন, তা নিয়ে মতভেদ হয়েছে। কেউ বলেছেন, নাম এসেছে কারণ খেজুর আর ডালিম ফলের মধ্যে পড়ে না। অন্যরা বলেছেন, এ দুটিও ফল। বাগাভী অল্প কথায় একই বিভাজন জানান। আর কুরতুবী আয়াতটি আলোচনা করেন দুটি প্রশ্নের অধীনে: এ দুটি আদৌ ফলের মধ্যে পড়ে কি না, আর সেই উত্তর থেকে বেরিয়ে আসা কসমের একটি বিধান।"
          },
          {
            "en": "What is at stake is the small word wa, and. In ordinary speech a thing is joined by and to something other than itself. If palms and pomegranates are fruit, the and needs explaining. If they are not, the verse simply lists three different gifts. Both sides read the same words and accept the same gift; they differ on what the joining tells us. The sources keep that difference open, and so does this article, giving each side in the words of those who report it.",
            "bn": "মূল প্রশ্নটা ছোট্ট একটি শব্দ নিয়ে: ওয়া, অর্থাৎ আর। সাধারণ কথায় 'আর' দিয়ে কোনো জিনিসকে জোড়া হয় তার থেকে ভিন্ন কিছুর সঙ্গে। খেজুর আর ডালিম যদি ফলই হয়, তবে এই 'আর'-এর ব্যাখ্যা দরকার। যদি ফল না হয়, তবে আয়াতটি সোজা তিনটি আলাদা দানের তালিকা। দুই পক্ষই একই শব্দ পড়েন, একই দান মেনে নেন। তফাত শুধু এতে যে জোড়াটা আমাদের কী জানায়। উৎসগুলো মতভেদটা খোলা রেখেছে, এ প্রবন্ধও তাই রাখছে। প্রত্যেক পক্ষের কথা আসছে যাঁরা তা বর্ণনা করেছেন তাঁদের ভাষায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Outside the Word Fruit",
          "bn": "ফল শব্দের বাইরে"
        },
        "p": [
          {
            "en": "The first view, as al-Qurtubi gives it: some scholars said that palms and pomegranates are not fruit, because a thing is not joined to itself but only to something else, and he adds that this is the apparent sense of the words. At-Tabari reports the same position in a line, that the two were named again because they are not fruit, and al-Baghawi attributes it to some without naming them. On this reading the verse counts three separate things growing in the gardens.",
            "bn": "প্রথম মত, কুরতুবী যেভাবে বলেন: কিছু আলিম বলেছেন খেজুর আর ডালিম ফল নয়। কারণ কোনো জিনিসকে তার নিজের সঙ্গে জোড়া হয় না, জোড়া হয় অন্য কিছুর সঙ্গে। কুরতুবী যোগ করেন, বাক্যের বাহ্যিক অর্থ এটাই। তাবারী একই মত এক লাইনে জানান: দুটির নাম আবার এসেছে কারণ এরা ফল নয়। বাগাভী মতটি 'কেউ কেউ'-এর বলে উল্লেখ করেন, নাম বলেন না। এই পাঠে আয়াতটি বাগানে জন্মানো তিনটি আলাদা জিনিস গুনছে।"
          },
          {
            "en": "Al-Qurtubi then records a reason drawn from the first hearers, introduced with it is said. Palms and pomegranates were to them at that time what wheat is to us. The palm was their general staple, the pomegranate like everyday produce, and both were planted widely, from Madina to Makka and on to the land of Yemen, because people needed them. Fruit, by contrast, meant the kinds they enjoyed and admired. So the verse names fruit, then sets the two apart for being so common among them.",
            "bn": "এরপর কুরতুবী 'বলা হয়' বলে প্রথম শ্রোতাদের অবস্থা থেকে নেওয়া একটি কারণ উল্লেখ করেন। সে সময় তাদের কাছে খেজুর আর ডালিম ছিল আমাদের কাছে গমের মতো। খেজুর ছিল তাদের সাধারণ খাদ্য, আর ডালিম ছিল রোজকার ফলফসলের মতো। প্রয়োজনের কারণে দুটোই বেশি বেশি লাগানো হতো, মদীনা থেকে মক্কা হয়ে ইয়ামানের ভূমি পর্যন্ত। অন্যদিকে ফল বলতে বোঝাত সেসব জাত, যা খেয়ে তারা মজা পেত আর মুগ্ধ হতো। তাই আয়াতটি আগে ফলের কথা বলে, তারপর তাদের মধ্যে এত প্রচলিত বলে এ দুটিকে আলাদা করে।"
          },
          {
            "en": "A further reason, again under it is said: the two were named on their own because the fruit of the palm is both fruit and food, and the pomegranate both fruit and remedy, so neither is purely for tafakkuh, the eating of something for its pleasure. This is al-Qurtubi's report of a classification, not a claim about diet. Its point is linguistic: on this view the word fakiha covers what is eaten for enjoyment, and these two serve more than enjoyment.",
            "bn": "'বলা হয়' দিয়ে আরও একটি কারণ আসে। দুটির নাম আলাদা এসেছে, কারণ খেজুর গাছের ফল একসঙ্গে ফলও, খাবারও। আর ডালিম একসঙ্গে ফলও, ওষুধও। ফলে কোনোটিই নিছক তাফাক্কুহ, অর্থাৎ মজা করে খাওয়ার জন্য নয়। এটা কুরতুবীর বর্ণনা করা শ্রেণিবিভাগ, খাদ্য নিয়ে কোনো দাবি নয়। এর মূল কথাটা ভাষাগত। এই মতে ফাকিহা শব্দ বোঝায় যা আনন্দের জন্য খাওয়া হয়, আর এ দুটির কাজ শুধু আনন্দে সীমিত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "An Oath That Turns on Fakiha",
          "bn": "ফাকিহা শব্দে ঝুলে থাকা কসম"
        },
        "p": [
          {
            "en": "Al-Qurtubi's second question shows that the dispute was not idle. From the view that the two are not purely fruit, he says, comes the position of Abu Hanifa: if a man swears that he will not eat fruit, and then eats a pomegranate or fresh dates, he has not broken his oath. Al-Qurtubi then adds in the same breath that Abu Hanifa's two companions disagreed with him, and so did people in general.",
            "bn": "কুরতুবীর দ্বিতীয় প্রশ্ন দেখায়, মতভেদটা নিছক কথার কথা ছিল না। তিনি বলেন, এ দুটি খাঁটি ফল নয়, এই মত থেকেই আবু হানীফার অবস্থান এসেছে। কেউ যদি কসম খায় যে সে ফল খাবে না, তারপর ডালিম বা তাজা খেজুর খায়, তবে তার কসম ভাঙেনি। একই সঙ্গে কুরতুবী জানিয়ে দেন, আবু হানীফার দুই সাথী তাঁর সঙ্গে একমত হননি, সাধারণভাবে অন্যরাও হননি।"
          },
          {
            "en": "The ruling belongs to this world and the verse to the next; what links them is the meaning of a single word. An oath is judged by what its words mean, so a question about how fakiha is used in Arabic became a question about whether a vow was kept. The article reports the positions as al-Qurtubi gives them and settles nothing. Anyone actually bound by such an oath should ask a qualified scholar rather than lean on a summary of a commentary.",
            "bn": "বিধানটা দুনিয়ার, আয়াতটা আখিরাতের। দুটিকে জুড়েছে কেবল একটি শব্দের অর্থ। কসমের বিচার হয় তার শব্দের অর্থ দিয়ে। তাই আরবিতে ফাকিহা শব্দ কীভাবে ব্যবহৃত হয়, সে প্রশ্ন গিয়ে দাঁড়াল কসম রক্ষা হলো কি না, সেই প্রশ্নে। কুরতুবী যেভাবে দিয়েছেন, এ প্রবন্ধ মতগুলো সেভাবেই জানায়, কোনো মীমাংসা করে না। কেউ সত্যিই এমন কসমে বাঁধা পড়লে তাফসীরের সারসংক্ষেপের উপর ভর না করে একজন যোগ্য আলিমকে জিজ্ঞেস করুন।"
          }
        ]
      },
      {
        "h": {
          "en": "Named Again for Their Worth",
          "bn": "মর্যাদার কারণে আবার নাম"
        },
        "p": [
          {
            "en": "The second view, again in al-Qurtubi's words: the majority say the two are fruit, and the verse names them again for their merit and the fine place they hold among fruit. He gives two parallels. At 2:238 the believers are told to guard the prayers, and the middle prayer. At 2:98 the verse names Allah's angels and messengers, and then Jibril and Mika'il. Al-Baghawi reports the same, that most hold them to be fruit, named again to single them out and to give detail, citing 2:98.",
            "bn": "দ্বিতীয় মত, এটাও কুরতুবীর ভাষায়: অধিকাংশ আলিম বলেন এ দুটি ফলই। ফলের মধ্যে তাদের মর্যাদা আর সুন্দর অবস্থানের কারণে আয়াতটি আবার তাদের নাম নিয়েছে। তিনি দুটি দৃষ্টান্ত দেন। ২:২৩৮ আয়াতে মুমিনদের বলা হয়েছে সালাতগুলোর হেফাজত করতে, আর মধ্যবর্তী সালাতের। ২:৯৮ আয়াতে আল্লাহর ফেরেশতা ও রাসূলদের কথা বলার পর আলাদা করে নাম এসেছে জিবরীল আর মীকাঈলের। বাগাভীও একই কথা জানান: অধিকাংশের মতে এরা ফল, আলাদা করে চিহ্নিত করা আর বিস্তারিত বলার জন্য আবার নাম এসেছে। তিনিও ২:৯৮ উদ্ধৃত করেন।"
          },
          {
            "en": "At-Tabari gives the argument of this side at more length. They said the two are fruit because the Arabs count them as fruit. If asked why they are named again, they answered with 2:238: Allah commanded care for every prayer, then named one again to stress it, and at-Tabari's report identifies it as the afternoon prayer. In the same way palms and pomegranates were named again to make the people of Paradise long for them. Their second parallel is 22:18, where many of mankind are named after all in the heavens and the earth.",
            "bn": "এ পক্ষের যুক্তি তাবারী আরও বিস্তারে দেন। তাঁরা বলেছেন, এ দুটি ফল, কারণ আরবরা এদের ফলের মধ্যেই গণ্য করে। আবার নাম কেন এল, এ প্রশ্নের উত্তরে তাঁরা আনেন ২:২৩৮ আয়াত। আল্লাহ প্রতিটি সালাতের যত্ন নিতে বলেছেন, তারপর জোর দিতে একটির নাম আবার নিয়েছেন। তাবারীর বর্ণনায় সেটি আসরের সালাত। একইভাবে খেজুর আর ডালিমের নাম আবার এসেছে জান্নাতবাসীদের মনে আগ্রহ জাগাতে। তাঁদের দ্বিতীয় দৃষ্টান্ত ২২:১৮ আয়াত। সেখানে আসমান ও জমিনে যারা আছে সবার কথা বলার পর আবার আসে, আর মানুষের মধ্যে অনেকে।"
          },
          {
            "en": "Ibn Kathir names the device: the specific joined to the general, as al-Bukhari and others set it out, and he says the palm and the pomegranate were singled out for their nobility over other fruit. As-Sa'di folds the same reading into a sentence: fruit of every sort, and the most special of it the palm and the pomegranate, with the benefits they carry. Neither of these two mentions the opposing view in the text consulted for this verse; they simply read it this way.",
            "bn": "ইবন কাসীর কৌশলটির নাম বলেন: সাধারণের সঙ্গে বিশেষকে জোড়া, যেমন বুখারী ও অন্যরা তা সাব্যস্ত করেছেন। তিনি বলেন, অন্য ফলের উপর মর্যাদার কারণেই খেজুর আর ডালিমকে আলাদা করে নেওয়া হয়েছে। সা'দী একই পাঠ এক বাক্যে বলেন: সব রকমের ফল, আর তার মধ্যে বিশেষ হলো খেজুর আর ডালিম, যাদের মধ্যে আছে নানা উপকার। এ আয়াতে তাঁদের যে লেখা আনা হয়েছে, তাতে এ দুজনের কেউই বিপরীত মতের কথা তোলেন না। তাঁরা আয়াতটি সোজা এভাবেই পড়েন।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Fruit in Pairs, Then Fruit",
          "bn": "জোড়ায় জোড়ায় সব ফল, তারপর ফল"
        },
        "p": [
          {
            "en": "Ibn Kathir also reads the verse against its counterpart in the first pair of gardens. There, at 55:52, the surah said: in both of them, of every fruit, two kinds. Here it says: in both of them, fruit, and palms, and pomegranates. He judges the first without doubt the wider, richer in single items and in variety. His grammatical reason is that fakiha here is an indefinite noun in a positive statement, and such a noun does not by itself take in every kind.",
            "bn": "ইবন কাসীর আয়াতটি প্রথম জোড়া বাগানের সমতুল্য আয়াতের পাশে রেখেও পড়েন। সেখানে ৫৫:৫২ আয়াতে সূরা বলেছে: দুটিতেই আছে প্রত্যেক ফলের দুই রকম। এখানে বলছে: দুটিতেই আছে ফল, আর খেজুর গাছ, আর ডালিম। তাঁর বিচারে প্রথমটি নিঃসন্দেহে বেশি ব্যাপক, তাতে আলাদা আলাদা ফল আর বৈচিত্র্য দুটোই বেশি। তাঁর ব্যাকরণগত কারণ হলো, এখানে ফাকিহা শব্দটি হ্যাঁ-বাচক বাক্যে অনির্দিষ্ট বিশেষ্য। এমন বিশেষ্য নিজে থেকে সব জাতকে শামিল করে না।"
          },
          {
            "en": "The abridged English Ibn Kathir, which treats 55:62 to 55:71 together, sets the two lists side by side and says plainly that the first description is better and covers more variety and more kinds of fruit. That ranking is his, made by comparing the two descriptions, and it fits his reading of the second pair as lower in rank. The first pair has its own treatment in the article on 55:46 and 55:47. Here it is enough that even the lower list is followed by the same refrain.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৫৫:৬২ থেকে ৫৫:৭১ পর্যন্ত আয়াত একসঙ্গে আলোচনা করে। সেখানে দুটি তালিকা পাশাপাশি রেখে তিনি পরিষ্কার বলেন, প্রথম বর্ণনাটিই উত্তম, তাতে বৈচিত্র্য আর ফলের জাত বেশি। এই স্তরভেদ তাঁর নিজের, দুটি বর্ণনা মিলিয়ে দেখে করা। দ্বিতীয় জোড়াকে নিচের স্তর বলে তিনি যে পাঠ করেন, তার সঙ্গেও এটা মেলে। প্রথম জোড়ার আলোচনা আছে ৫৫:৪৬ ও ৫৫:৪৭ আয়াতের প্রবন্ধে। এখানে এটুকুই যথেষ্ট যে নিচের তালিকার পরেও আসে সেই একই ধুয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Left Unquoted Here",
          "bn": "যে বর্ণনাগুলো এখানে আসেনি"
        },
        "p": [
          {
            "en": "The commentaries attach several narrations to this verse. Ibn Kathir cites, through Abd ibn Humayd, a report from Umar (RA) of Jews asking the Prophet ﷺ whether Paradise has fruit, and, through Ibn Abi Hatim, a report from Abu Sa'id al-Khudri (RA) about the size of its pomegranates. The text consulted here gives no grading for either, and neither was confirmed in a consulted text with its collector's grading. So neither is quoted here. No tafsir consulted for this verse attaches a sound hadith to it.",
            "bn": "তাফসীরগুলো এ আয়াতের সঙ্গে কয়েকটি বর্ণনা জুড়ে দেয়। ইবন কাসীর আবদ ইবন হুমাইদের সূত্রে উমর (রাঃ)-এর একটি বর্ণনা আনেন। তাতে কয়েকজন ইহুদি নবী ﷺ-কে জিজ্ঞেস করে, জান্নাতে কি ফল আছে। আর ইবন আবী হাতিমের সূত্রে আনেন আবু সাঈদ খুদরী (রাঃ)-এর একটি বর্ণনা, জান্নাতের ডালিমের আকার নিয়ে। আনা লেখায় কোনোটিরই মান বলা নেই, আর সংকলকের নিজের দেওয়া মানসহ কোনো পাঠে কোনোটি যাচাই করা যায়নি। তাই এখানে কোনোটিই উদ্ধৃত হয়নি। এ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে সহীহ হাদিস জোড়েনি।"
          },
          {
            "en": "The rest are not words of the Prophet ﷺ at all but sayings of Companions and later figures: Ibn Abbas (RA), Sa'id ibn Jubayr, Wahb al-Dhimari and Abu Ubayda, describing the trunks, fronds and fruit of the palms of Paradise. At-Tabari, al-Qurtubi, al-Baghawi and Ibn Kathir all carry some of them, without grading. Because the verse itself says only palms, and the article's rule is to rest on what can be confirmed, their details are left aside rather than retold as if they were settled.",
            "bn": "বাকিগুলো নবী ﷺ-এর কথাই নয়, সাহাবী ও পরবর্তী মানুষদের উক্তি: ইবন আব্বাস (রাঃ), সাঈদ ইবন জুবাইর, ওয়াহব আয-যিমারী আর আবু উবাইদা। তাঁরা জান্নাতের খেজুর গাছের কাণ্ড, পাতা আর ফলের বর্ণনা দিয়েছেন। তাবারী, কুরতুবী, বাগাভী আর ইবন কাসীর সবাই এর কিছু কিছু এনেছেন, কিন্তু মান উল্লেখ করেননি। আয়াত নিজে শুধু খেজুর গাছের কথা বলে। আর এ প্রবন্ধের নিয়ম হলো যাচাই করা যায় এমন কিছুর উপর দাঁড়ানো। তাই সেসব খুঁটিনাটি নিশ্চিত কথা হিসেবে আবার বলা হয়নি, পাশে সরিয়ে রাখা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks That Names the Gift",
          "bn": "নাম ধরে শুকরিয়া"
        },
        "p": [
          {
            "en": "Set side by side, the two views share more than they divide. Both read the same four words, and both accept that the gardens hold fruit, palms and pomegranates. Al-Qurtubi calls the second view the majority's and the first the apparent sense of the words; at-Tabari, in the text consulted, sets out both without choosing. The difference is over what the and signals: a new kind, or a familiar kind lifted out of the group. This article leaves the matter where the sources leave it.",
            "bn": "দুটি মত পাশাপাশি রাখলে দেখা যায়, অমিলের চেয়ে মিলই বেশি। দুই পক্ষই একই চারটি শব্দ পড়েন। দুই পক্ষই মানেন যে বাগানে আছে ফল, খেজুর গাছ আর ডালিম। কুরতুবী দ্বিতীয় মতকে বলেন অধিকাংশের মত, আর প্রথমটিকে বাক্যের বাহ্যিক অর্থ। আনা লেখায় তাবারী দুটি মতই তুলে ধরেন, কোনোটি বেছে নেন না। তফাত কেবল 'আর' শব্দটির ইঙ্গিতে: নতুন কোনো জাত, নাকি চেনা জাতকেই দল থেকে তুলে আলাদা করা। উৎসগুলো বিষয়টি যেখানে রেখেছে, এ প্রবন্ধও সেখানেই রাখছে।"
          },
          {
            "en": "Whichever reading one holds, the verse does something visible: it does not let palms and pomegranates disappear into a general word. Then 55:69 asks, as it has asked throughout the surah, which of the favours of your Lord the two of you will deny. Earlier, 55:60 asked whether the reward of good could be anything but good. In this verse the answer comes as gifts with names, even in the gardens described as the lower pair.",
            "bn": "যে পাঠই গ্রহণ করুন, আয়াতটি একটা কাজ স্পষ্টভাবে করে। খেজুর আর ডালিমকে একটা সাধারণ শব্দের ভিড়ে হারিয়ে যেতে দেয় না। তারপর ৫৫:৬৯ আয়াত সেই প্রশ্নটাই আবার করে, যা গোটা সূরা জুড়ে চলছে: তোমরা দুজন তোমাদের রবের কোন কোন নিয়ামত অস্বীকার করবে? এর আগে ৫৫:৬০ আয়াত জিজ্ঞেস করেছিল, উত্তম কাজের প্রতিদান কি উত্তম ছাড়া অন্য কিছু হতে পারে? এ আয়াতে সেই উত্তর আসে নাম ধরে ধরে দেওয়া দানের আকারে, এমনকি নিচের জোড়া বলে বর্ণিত বাগানেও।"
          },
          {
            "en": "That suggests a habit for the reader. Thanks offered in general is easy and easily forgotten. Thanks that names the gift, this meal, this child, this hour of health, holds the mind on what was given. The verse does not command this; it shows it, and the refrain asks for an answer. It also teaches patience with honest scholarly difference over a single and. And it gives a reason to work for these gardens, and to aim higher than them.",
            "bn": "পাঠকের জন্য এখান থেকে একটা অভ্যাসের ইঙ্গিত মেলে। মোটা দাগে শুকরিয়া আদায় সহজ, ভুলে যাওয়াও সহজ। কিন্তু যে শুকরিয়া দানের নাম ধরে, যেমন এই খাবার, এই সন্তান, সুস্থ থাকার এই সময়টুকু, তা মনকে আটকে রাখে যা দেওয়া হয়েছে তার উপর। আয়াতটি এ নিয়ে হুকুম দেয় না, করে দেখায়। আর ধুয়া উত্তর চায়। একটিমাত্র 'আর' নিয়ে আলিমদের সৎ মতভেদের প্রতি ধৈর্যও এখান থেকে শেখা যায়। আর এ বাগানগুলোর জন্য আমল করার, এমনকি এর চেয়ে উঁচুতে লক্ষ্য রাখার কারণও এখানে আছে।"
          }
        ]
      }
    ]
  },
  "55:70": {
    "sections": [
      {
        "h": {
          "en": "Three Words, Four Gardens",
          "bn": "তিন শব্দ, চার বাগান"
        },
        "p": [
          {
            "en": "Fihinna khayratun hisan: in them are good ones, beautiful. Three Arabic words stand between two refrains, after 55:68 has named the fruit, palms and pomegranates of the second, lower pair of gardens. The fruit belongs to the land; now the verse turns to those who live in it. Its first word is a plural pronoun, fihinna, in them, although the verses around it speak of two gardens in the dual. The article on 55:56 sets out how that same plural was read there, and the answer given here is a different one.",
            "bn": "ফীহিন্না খাইরাতুন হিসান: তাতে আছে উত্তম, সুন্দরীরা। বারবার ফিরে আসা প্রশ্নের দুই উচ্চারণের মাঝখানে আরবি মাত্র তিনটি শব্দ। এর আগে ৫৫:৬৮ দ্বিতীয়, অপেক্ষাকৃত নিচের জোড়া বাগানের ফল, খেজুরগাছ আর ডালিমের নাম নিয়েছে। ফল তো জমিনের জিনিস। এবার আয়াতটি ফিরে তাকায় সেখানে যারা থাকে তাদের দিকে। প্রথম শব্দ ফীহিন্না, তাতে, বহুবচনের সর্বনাম। অথচ আশপাশের আয়াতগুলো দুই বাগানের কথা বলছে দ্বিবচনে। ৫৫:৫৬ আয়াতের প্রবন্ধে দেখানো হয়েছে, সেখানে এই একই বহুবচন কীভাবে বোঝা হয়েছিল। এখানে উত্তরটা আলাদা।"
          },
          {
            "en": "At-Tabari reads the pronoun as all four gardens: in these four gardens, two of them for the one who fears the standing before his Lord, and the other two below them, the dark green pair. Al-Baghawi and the Muyassar also say the four gardens, and as-Sa'di says the gardens, all of them. Ma'arif al-Qur'an makes the same point in its own words: these qualities are common to the women of both pairs of gardens mentioned in the verses before. The verse, on this reading, describes what all four gardens share.",
            "bn": "তাবারী সর্বনামটিকে চারটি বাগানের দিকেই ফেরান: এই চার বাগানে, যার দুটি সেই ব্যক্তির জন্য যে তার রবের সামনে দাঁড়ানোকে ভয় করে, আর বাকি দুটি সেগুলোর নিচে, ঘন সবুজ সেই জোড়া। বাগাভী আর মুয়াসসারও বলেন চার বাগান। সা'দী বলেন, সব কটি বাগানে। মাআরিফুল কুরআন নিজের ভাষায় একই কথা বলে: এ গুণগুলো আগের আয়াতে উল্লেখিত দুই জোড়া বাগানের নারীদের মধ্যে সমানভাবে থাকবে। এই পাঠে আয়াতটি বলছে চার বাগানের সবার ভাগে যা আছে তার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Good Things or Good Women",
          "bn": "উত্তম জিনিস, না উত্তম নারী"
        },
        "p": [
          {
            "en": "Ibn Kathir sets out two readings of khayrat, each under qila, it has been said. In the first, the word means many fine and good things in the Garden, and he names Qatada for it. In the second, khayrat is the plural of khayra, a righteous woman, good in character and good in face, and this, he says, is the view of the majority. On the first reading the verse widens to every good thing the gardens hold; on the second it introduces the companions described at 55:72 and 55:74.",
            "bn": "ইবন কাসীর খাইরাত শব্দের দুটি ব্যাখ্যা দেন, দুটিই 'বলা হয়' দিয়ে শুরু করে। প্রথমটিতে শব্দটির মানে জান্নাতের অনেক উত্তম ও সুন্দর জিনিস, আর এ মতের জন্য তিনি কাতাদার নাম নেন। দ্বিতীয়টিতে খাইরাত হলো খাইরা শব্দের বহুবচন, অর্থাৎ নেককার নারী, যার স্বভাব সুন্দর, চেহারাও সুন্দর। তাঁর ভাষায় এটিই অধিকাংশের মত। প্রথম পাঠে আয়াতটি ছড়িয়ে পড়ে বাগানের সব ভালো জিনিসের উপর। দ্বিতীয় পাঠে আয়াতটি পরিচয় করিয়ে দেয় সেই সঙ্গিনীদের, যাদের বর্ণনা আসছে ৫৫:৭২ ও ৫৫:৭৪ আয়াতে।"
          },
          {
            "en": "The name Qatada needs a second look. At-Tabari relays Qatada's gloss of this verse through three separate chains, from Sa'id, from Ma'mar and from Abu al-'Awwam, and all three give nearly the same words: good in character, beautiful in faces. Al-Qurtubi also names Qatada, together with az-Zuhri, for that gloss. Ibn Kathir's text attaches Qatada's name to the wider reading of many good things. The sources differ over what Qatada said, and this page leaves the two reports side by side.",
            "bn": "কাতাদার নামটা আরেকবার দেখা দরকার। তাবারী এ আয়াতে কাতাদার ব্যাখ্যা আনেন তিনটি আলাদা সনদে: সাঈদ, মা'মার আর আবুল আওয়ামের সূত্রে। তিনটিতেই কথাটা প্রায় হুবহু এক: স্বভাবে উত্তম, চেহারায় সুন্দর। কুরতুবীও এই ব্যাখ্যার জন্য কাতাদার নাম নেন, সঙ্গে যুহরীর। অথচ ইবন কাসীরের লেখায় কাতাদার নাম জুড়েছে অনেক উত্তম জিনিসের সেই প্রশস্ত অর্থের সঙ্গে। কাতাদা আসলে কী বলেছিলেন, তা নিয়ে সূত্রগুলো একমত নয়। এ লেখা দুটি বর্ণনাকে পাশাপাশিই রেখে দিচ্ছে।"
          },
          {
            "en": "Others name the companions outright. At-Tabari gives Ibn Zayd's short gloss: al-khayrat al-hisan, they are the hur al-'in, the wide-eyed companions. The Muyassar says zawjat, wives, good in character and beautiful in face. Al-Qurtubi opens his comment with a plain statement that the verse means women. The majority view still holds a smaller question inside it: are these the hur created in the Garden, or believing women of this world? Al-Qurtubi takes that question up later, and a section near the end of this page follows him.",
            "bn": "অন্যরা সঙ্গিনীদের কথা সরাসরি বলেন। তাবারী ইবন যায়দের ছোট্ট ব্যাখ্যা আনেন: আল-খাইরাতুল হিসান মানে হূরুল ঈন, ডাগর চোখের সঙ্গিনীরা। মুয়াসসার বলে যাওজাত, অর্থাৎ স্ত্রীগণ, যারা স্বভাবে উত্তম আর চেহারায় সুন্দর। কুরতুবী তাঁর আলোচনা শুরুই করেন এই সোজা কথায় যে আয়াতে নারীদের কথা বলা হয়েছে। তবু অধিকাংশের এই মতের ভেতরে একটা ছোট প্রশ্ন রয়ে যায়। এরা কি জান্নাতেই সৃষ্ট হূর, নাকি এ দুনিয়ার মুমিন নারী? কুরতুবী প্রশ্নটা পরে তোলেন, আর এ লেখার শেষের দিকের একটি অংশ তাঁকেই অনুসরণ করবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Character Named Before Face",
          "bn": "চেহারার আগে চরিত্র"
        },
        "p": [
          {
            "en": "Most of the glosses share one pattern with two halves: khayrat answers to character, hisan to face. At-Tabari puts it in his own voice: khayrat al-akhlaq, hisan al-wujuh, good in their manners, beautiful in their faces. The Muyassar uses the same pair with a near synonym, tayyibat al-akhlaq, pleasant in manners. Ma'arif al-Qur'an divides it the same way: the first word refers to the good character of these women, the second to their beautiful features. The two words are read as two distinct gifts, not one praise said twice.",
            "bn": "অধিকাংশ ব্যাখ্যা একই ছকে চলে, যার দুটি ভাগ: খাইরাত মানে চরিত্র, হিসান মানে চেহারা। তাবারী নিজের ভাষায় বলেন: খাইরাতুল আখলাক, হিসানুল উজূহ, আচরণে উত্তম, মুখে সুন্দর। মুয়াসসার একই জোড়া ব্যবহার করে কাছাকাছি একটি শব্দে, তায়্যিবাতুল আখলাক, আচরণে মধুর। মাআরিফুল কুরআনও একইভাবে ভাগ করে: প্রথম শব্দ এই নারীদের সুন্দর চরিত্রের দিকে ইঙ্গিত করে, দ্বিতীয়টি তাদের সুন্দর অবয়বের দিকে। তাই দুটি শব্দকে দুটি আলাদা দান হিসেবে পড়া হয়, একই প্রশংসা দুবার বলা হিসেবে নয়।"
          },
          {
            "en": "As-Sa'di draws the conclusion the others leave implicit. The women of this verse, he says, have joined the beauty of the outward and of the inward, husn al-khulq wa-l-khalq, beauty of character and beauty of form. The two Arabic words, khulq and khalq, share their letters and differ only in their vowels, so one sound carries both halves of the description. Al-Qurtubi, for his part, glosses hisan as beautiful of form, hisan al-khalq, and then adds a question: when Allah Himself says hisan, who could describe their beauty?",
            "bn": "অন্যরা যে সিদ্ধান্তটা মুখে আনেন না, সা'দী তা বলে দেন। এ আয়াতের নারীরা, তাঁর ভাষায়, বাইরের আর ভেতরের সৌন্দর্য একসঙ্গে ধারণ করেছে: হুসনুল খুলুকি ওয়াল খালক, চরিত্রের সৌন্দর্য আর গড়নের সৌন্দর্য। আরবিতে খুলুক আর খালক শব্দ দুটির হরফ এক, তফাত কেবল স্বরচিহ্নে। ফলে প্রায় একই উচ্চারণে বর্ণনার দুটি দিকই ধরা পড়ে। কুরতুবী তাঁর দিক থেকে হিসান শব্দের ব্যাখ্যা দেন গড়নে সুন্দর, হিসানুল খালক। তারপর একটি প্রশ্ন জুড়ে দেন: আল্লাহ নিজেই যখন হিসান বলেন, তখন তাদের সৌন্দর্যের বর্ণনা দেওয়ার সাধ্য কার?"
          }
        ]
      },
      {
        "h": {
          "en": "Lightened From Khayyira",
          "bn": "খাইয়িরা থেকে হালকা হয়ে"
        },
        "p": [
          {
            "en": "Al-Qurtubi turns to the form of the word. The singular, he says, is khayra, in the sense of dhawat khayr, women possessed of good. Then a second account under qila: khayrat stands for khayyirat and has been lightened, the way Arabic says hayyin and hin, layyin and lin, with and without the doubled letter, for easy and for soft. On that account the short form in the verse is the longer word with its doubling dropped.",
            "bn": "কুরতুবী এবার শব্দের গঠনের দিকে যান। তাঁর মতে একবচন খাইরা, অর্থাৎ যাতুল খাইর, কল্যাণের অধিকারিণী। তারপর 'বলা হয়' দিয়ে আরেকটি ব্যাখ্যা: খাইরাত আসলে খাইয়িরাত, শুধু হালকা করে বলা হয়েছে। আরবিতে যেমন হাইয়িন আর হাইন, লাইয়িন আর লাইন, দ্বিত্বসহ ও দ্বিত্ব ছাড়া, সহজ আর কোমল অর্থে দুই রূপেই চলে। এ ব্যাখ্যায় আয়াতের ছোট রূপটি আসলে বড় শব্দটিই, শুধু দ্বিত্ব বাদ পড়েছে।"
          },
          {
            "en": "Some read the doubled form itself. Al-Qurtubi names Qatada, Ibn as-Samayfa', Abu Raja' al-'Utaridi and Bakr ibn Habib as-Sahmi as reading khayyirat, with the shadda, on the original form. Ibn Kathir notes only that some read it with the shadda, and he links that reading to a report about the hur in Paradise, taken up two sections below. Both forms are named here as the sources give them, and neither is preferred.",
            "bn": "কেউ কেউ দ্বিত্বসহ রূপটিই পড়েছেন। কুরতুবী নাম নেন কাতাদা, ইবনুস সামাইফা', আবু রাজা আল-উতারিদী আর বকর ইবন হাবীব আস-সাহমীর। তাঁরা মূল রূপ অনুযায়ী তাশদীদ দিয়ে খাইয়িরাত পড়েছেন। ইবন কাসীর শুধু বলেন, কেউ কেউ তাশদীদ দিয়ে পড়েছেন। এই কিরাআতকে তিনি জান্নাতের হূরদের নিয়ে একটি বর্ণনার সঙ্গে যুক্ত করেন, যার কথা দুই অংশ পরে আসছে। দুটি রূপই এখানে উল্লেখ করা হলো সূত্রে যেভাবে আছে, কোনোটিকে প্রাধান্য না দিয়ে।"
          },
          {
            "en": "Al-Qurtubi records two further explanations, each again under qila. In one, khayrat is the plural of khayr, good, so that the sense is once more possessed of good. In the other, khayrat means mukhtarat, chosen. He also relays Abu Salih, who explains the word through a different quality: because they are maidens, virgins. The glosses thus run across goodness of character, goodness as such, being chosen and being untouched, and al-Qurtubi lists them one after another without choosing between them.",
            "bn": "কুরতুবী আরও দুটি ব্যাখ্যা আনেন, দুটিই আবার 'বলা হয়' দিয়ে। একটিতে খাইরাত হলো খাইর শব্দের বহুবচন, অর্থাৎ কল্যাণ। তাতে অর্থ আবারও দাঁড়ায় কল্যাণের অধিকারিণী। অন্যটিতে খাইরাত মানে মুখতারাত, বেছে নেওয়া। তিনি আবু সালিহের কথাও আনেন, যিনি শব্দটির ব্যাখ্যা দেন ভিন্ন এক গুণ দিয়ে: কারণ তারা কুমারী। এভাবে ব্যাখ্যাগুলো ছুঁয়ে যায় চরিত্রের ভালোত্ব, ভালোত্ব নিজে, বাছাই হওয়া আর অস্পৃষ্ট থাকা। কুরতুবী একটির পর একটি সাজিয়ে দেন, কোনোটিকে বেছে নেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Chosen With Allah's Choosing",
          "bn": "আল্লাহর বাছাইয়ে বাছাই করা"
        },
        "p": [
          {
            "en": "The meaning chosen leads al-Qurtubi to a passage he introduces with the name at-Tirmidhi. The khayrat, it says, are those whom Allah chose, and whose creation He made wondrous by His choosing; and Allah's choosing does not resemble the choosing of human beings. Then He said hisan, describing them with beauty; and when the Creator of beauty describes a thing as beautiful, consider what must be there. The argument turns on who is speaking: a word of praise weighs according to the one who gives it.",
            "bn": "বাছাই অর্থটি কুরতুবীকে নিয়ে যায় একটি উদ্ধৃতির দিকে, যা তিনি শুরু করেন তিরমিযীর নাম নিয়ে। সেখানে বলা হয়েছে, খাইরাত তারাই যাদের আল্লাহ বেছে নিয়েছেন, আর নিজের বাছাই দিয়ে যাদের সৃষ্টিকে করেছেন অনুপম। আল্লাহর বাছাই মানুষের বাছাইয়ের মতো নয়। তারপর তিনি বলেছেন হিসান, সৌন্দর্য দিয়ে তাদের বর্ণনা করেছেন। সৌন্দর্যের যিনি স্রষ্টা, তিনি যখন কোনো কিছুকে সুন্দর বলেন, তখন ভেবে দেখুন সেখানে কী আছে। যুক্তির ভরটা বক্তার উপর। প্রশংসার ওজন নির্ভর করে কে প্রশংসা করছেন তার উপর।"
          },
          {
            "en": "The same passage then looks back at the first pair of gardens. There, it notes, the companions were described as qasirat at-tarf, restraining their glances, and as like rubies and coral. So look, it says, how far it is between the khayra, she who is Allah's chosen one, and qasirat at-tarf. It reads the word in the lower gardens as a high praise in its own right. Ibn Kathir, by contrast, reads the second pair of gardens feature by feature as below the first, though at this verse itself he draws no comparison. As with the similar difference set out in the article on 55:72, both readings stand.",
            "bn": "একই উদ্ধৃতি এরপর প্রথম জোড়া বাগানের দিকে ফিরে তাকায়। সেখানে, এতে বলা হয়, সঙ্গিনীদের বর্ণনা ছিল কাসিরাতুত তারফ, দৃষ্টি সংযত রাখা নারী, আর ইয়াকুত ও মারজানের মতো। তাহলে দেখুন, এতে বলা হয়, খাইরা, অর্থাৎ আল্লাহর বেছে নেওয়া নারী, আর কাসিরাতুত তারফের মধ্যে ব্যবধান কতখানি। এ পাঠে নিচের বাগানের শব্দটি নিজেই এক উঁচু প্রশংসা। ইবন কাসীর অবশ্য দ্বিতীয় জোড়া বাগানকে একটির পর একটি বৈশিষ্ট্য ধরে প্রথম জোড়ার নিচে দেখান। তবে এই আয়াতে এসে তিনি কোনো তুলনা টানেন না। ৫৫:৭২ আয়াতের প্রবন্ধে তুলে ধরা এমনই এক মতভেদের মতো, এখানেও দুটি পাঠই থেকে যাচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Not Leaned On",
          "bn": "যে বর্ণনায় ভর রাখা হয়নি"
        },
        "p": [
          {
            "en": "Several reports touch this verse, and none of them can carry weight on this page. At-Tabari, with his own chain, relays from Umm Salama (RA) that she asked the Prophet ﷺ about this verse and was given an answer; al-Baghawi relays it with a chain of his own, and Ibn Kathir and al-Qurtubi say only that it is reported as the Prophet's words. None of the four names a hadith collection or gives a grading, and it could not be confirmed in a collection for this page, so its wording is not quoted here.",
            "bn": "কয়েকটি বর্ণনা এ আয়াতকে ছুঁয়ে যায়, কিন্তু এ লেখায় কোনোটির উপরই ভর দেওয়া যায় না। তাবারী নিজের সনদে উম্মে সালামা (রাঃ) থেকে বর্ণনা করেন যে তিনি নবী ﷺ-কে এ আয়াত সম্পর্কে জিজ্ঞেস করেছিলেন এবং উত্তর পেয়েছিলেন। বাগাভীও নিজের সনদে এটি আনেন। ইবন কাসীর আর কুরতুবী শুধু বলেন, এটি নবীর কথা হিসেবে বর্ণিত হয়েছে। চারজনের কেউই কোনো হাদীসগ্রন্থের নাম নেন না, মানও উল্লেখ করেন না। এ লেখার জন্য কোনো হাদীসগ্রন্থে এটি যাচাই করাও যায়নি। তাই এর ভাষা এখানে উদ্ধৃত হলো না।"
          },
          {
            "en": "A second report describes the hur al-'in singing in Paradise. Al-Qurtubi gives a long wording without a chain and says at-Tirmidhi transmitted it in meaning from 'Ali (RA); Ibn Kathir calls it another hadith, to be brought at Surat al-Waqi'a, and ties the doubled reading khayyirat to it. At-Tirmidhi's own entry (Jami' at-Tirmidhi 2564) was checked for this page: its wording does not contain the phrase khayrat hisan, and at-Tirmidhi himself grades it gharib. It is mentioned here, not quoted, and nothing in this article rests on it.",
            "bn": "দ্বিতীয় বর্ণনাটি জান্নাতে হূরুল ঈনের গান গাওয়া নিয়ে। কুরতুবী সনদ ছাড়া এর দীর্ঘ একটি ভাষ্য আনেন এবং বলেন, তিরমিযী আলী (রাঃ) থেকে এটি অর্থগতভাবে বর্ণনা করেছেন। ইবন কাসীর একে বলেন আরেকটি হাদীস, যা তিনি সূরা ওয়াকিআয় আনবেন, আর তাশদীদসহ খাইয়িরাত কিরাআতকে এর সঙ্গে যুক্ত করেন। এ লেখার জন্য তিরমিযীর নিজের বর্ণনাটি (জামি' আত-তিরমিযী ২৫৬৪) মিলিয়ে দেখা হয়েছে। তার ভাষায় খাইরাতুন হিসান কথাটি নেই, আর তিরমিযী নিজেই একে গরীব বলেছেন। তাই এখানে কেবল উল্লেখ করা হলো, উদ্ধৃত নয়। এ প্রবন্ধের কোনো কথা এর উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "Three more statements reach this verse without a confirmed source. Al-Qurtubi reports words of 'A'isha (RA) about the believing women of this world answering the hur, and gives no source for them. He also relays, through Ibn al-Mubarak, a saying of Sa'id ibn 'Amir about the radiance of a single khayra. At-Tabari relays from 'Abdullah ibn Mas'ud (RA) a short remark that connects the verse with the tents of 55:72. Each is noted here by its topic only. No tafsir fetched for this verse attaches a sound hadith to it.",
            "bn": "আরও তিনটি কথা এ আয়াতের সঙ্গে আসে, যার সূত্র নিশ্চিত করা যায়নি। কুরতুবী আয়েশা (রাঃ)-এর একটি কথা আনেন, যেখানে এ দুনিয়ার মুমিন নারীরা হূরদের জবাব দিচ্ছে। এর কোনো সূত্র তিনি দেন না। তিনি ইবনুল মুবারকের মাধ্যমে সাঈদ ইবন আমিরের একটি কথাও আনেন, একজন খাইরার দীপ্তি নিয়ে। তাবারী আবদুল্লাহ ইবন মাসউদ (রাঃ) থেকে ছোট একটি মন্তব্য আনেন, যা আয়াতটিকে ৫৫:৭২ আয়াতের তাঁবুর সঙ্গে জুড়ে দেয়। এখানে প্রতিটির শুধু বিষয়টুকু উল্লেখ করা হলো। এ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hur and This World's Women",
          "bn": "হূর আর এ দুনিয়ার নারী"
        },
        "p": [
          {
            "en": "Al-Qurtubi's second question is which are greater in beauty, the hur or the women of this world, and he records a difference without settling it. One view says the hur, because of how the Qur'an and the Sunnah describe them, and because of a line in the Prophet's ﷺ funeral supplication. Muslim records that supplication from 'Awf ibn Malik (RA) (Sahih Muslim 963), and among its requests for the one who has died is a mate better than his mate. Al-Qurtubi cites only the line; the inference is the reading of those who hold the view.",
            "bn": "কুরতুবীর দ্বিতীয় প্রশ্ন: সৌন্দর্যে কারা বেশি, হূর নাকি এ দুনিয়ার নারীরা? তিনি মতভেদটা তুলে ধরেন, মীমাংসা করেন না। এক মত বলে হূর, কারণ কুরআন ও সুন্নাহ তাদের এভাবেই বর্ণনা করেছে, আর জানাযায় নবী ﷺ-এর দোয়ার একটি বাক্যও এর পক্ষে আনা হয়। দোয়াটি মুসলিম বর্ণনা করেছেন আওফ ইবন মালিক (রাঃ) থেকে (সহীহ মুসলিম ৯৬৩)। মৃত ব্যক্তির জন্য যা যা চাওয়া হয়েছে, তার একটি হলো তার সঙ্গীর চেয়ে উত্তম সঙ্গী। কুরতুবী কেবল বাক্যটি আনেন। এ থেকে সিদ্ধান্ত টানা ওই মতের লোকদের নিজস্ব পাঠ।"
          },
          {
            "en": "The other view says the believing women of this world surpass the hur. Al-Qurtubi notes that this was reported as the Prophet's words, but he names no source, so that report is not repeated here. He then relays, through Ibn al-Mubarak, a saying of Hibban ibn Abi Jabala: the women of this world who enter Paradise are preferred over the hur al-'in by what they did in the world. On this view the excellence is earned.",
            "bn": "অন্য মত বলে, এ দুনিয়ার মুমিন নারীরা হূরদের ছাড়িয়ে যায়। কুরতুবী জানান, কথাটি নবীর বাণী হিসেবেও বর্ণিত হয়েছে, কিন্তু কোনো সূত্রের নাম দেন না। তাই সেই বর্ণনা এখানে আনা হলো না। এরপর তিনি ইবনুল মুবারকের মাধ্যমে হিব্বান ইবন আবী জাবালার একটি কথা আনেন: এ দুনিয়ার যে নারীরা জান্নাতে প্রবেশ করবে, দুনিয়াতে তারা যে আমল করেছে তার কারণে তাদের হূরুল ঈনের উপর মর্যাদা দেওয়া হবে। এ মতে শ্রেষ্ঠত্বটা অর্জিত।"
          },
          {
            "en": "A further thread concerns who the hur are. Al-Qurtubi relays from al-Hasan al-Basri that the hur named in the Qur'an are the believing wives of the prophets and of the believers, created in the Hereafter in the best of forms; he calls the other position, that the hur are created in the Garden and are not women of this world, the well-known one. The article on 55:56 sets out the same pair of answers from al-Baghawi. Al-Qurtubi gives both sides of each question, and this page decides neither of them.",
            "bn": "আরেকটি সুতো হূর কারা, তা নিয়ে। কুরতুবী হাসান বসরী থেকে বর্ণনা করেন, কুরআনে যে হূরের কথা এসেছে, তারা নবীগণ ও মুমিনদের মুমিন স্ত্রীরা, যাদের আখিরাতে সবচেয়ে সুন্দর গড়নে নতুন করে সৃষ্টি করা হবে। আর অন্য মতটিকে, অর্থাৎ হূরেরা জান্নাতেই সৃষ্ট, এ দুনিয়ার নারী নয়, তিনি বলেন প্রসিদ্ধ মত। ৫৫:৫৬ আয়াতের প্রবন্ধে বাগাভী থেকে এই একই দুটি উত্তর তুলে ধরা হয়েছে। কুরতুবী প্রতিটি প্রশ্নের দুই দিকই দেন, আর এ লেখা কোনোটিরই মীমাংসা করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Promise That Ranks No One",
          "bn": "যে প্রতিশ্রুতি কাউকে ছোট করে না"
        },
        "p": [
          {
            "en": "This should be said plainly. The verse describes companions promised in Paradise to its people. It sets no ruling for this world, ranks no woman living now below anyone, and gives no licence to measure, compare or belittle any wife, daughter or sister by the descriptions of Paradise. The question al-Qurtubi records is about the next world, and even there he leaves it open. The Qur'an promises forgiveness and a great reward to believing women as it does to believing men (33:35), and nothing in this verse takes from that.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি জান্নাতবাসীদের জন্য প্রতিশ্রুত সঙ্গিনীদের বর্ণনা দেয়, এর বেশি কিছু নয়। এ দুনিয়ার জন্য এতে কোনো বিধান নেই। আজ বেঁচে থাকা কোনো নারীকে এ আয়াত কারও নিচে রাখে না। জান্নাতের বর্ণনা দিয়ে কোনো স্ত্রী, কন্যা বা বোনকে মাপার, তুলনা করার বা ছোট করার কোনো অনুমতিও এ দেয় না। কুরতুবী যে প্রশ্নটি তুলে ধরেছেন, তা আখিরাত নিয়ে, আর সেখানেও তিনি প্রশ্নটা খোলা রেখেছেন। কুরআন মুমিন পুরুষদের মতো মুমিন নারীদেরও মাগফিরাত আর মহা প্রতিদানের প্রতিশ্রুতি দিয়েছে (৩৩:৩৫)। এ আয়াতের কিছুই তা থেকে কমায় না।"
          },
          {
            "en": "Then the refrain returns at 55:71: so which of the favours of your Lord would you deny? The commentators read the verse's two words as two gifts, goodness of character first and beauty of face second. No one chooses the face they were given, but anyone can work on the first gift every day. A verse that promises the good and the beautiful in the next life leaves a quiet instruction for this one: become, and look for in others, the goodness that the verse names before beauty.",
            "bn": "এরপর ৫৫:৭১ আয়াতে আবার সেই প্রশ্ন: তোমাদের রবের কোন কোন নি'মাতকে অস্বীকার করবে? তাফসীরকারেরা আয়াতের দুটি শব্দকে পড়েছেন দুটি দান হিসেবে: আগে চরিত্রের ভালোত্ব, পরে চেহারার সৌন্দর্য। নিজের চেহারা কেউ বেছে নেয় না। কিন্তু প্রথম দানটির জন্য মেহনত যে কেউ প্রতিদিন করতে পারে। যে আয়াত আখিরাতে উত্তম ও সুন্দরের প্রতিশ্রুতি দেয়, সে এ জীবনের জন্য চুপচাপ একটি নির্দেশ রেখে যায়: সৌন্দর্যের আগে যে ভালোত্বের নাম আয়াতটি নিয়েছে, নিজে তেমন হোন, আর অন্যের মধ্যেও সেটাই খুঁজুন।"
          }
        ]
      }
    ]
  },
  "55:72": {
    "sections": [
      {
        "h": {
          "en": "Four Words Between Refrains",
          "bn": "দুই প্রশ্নের মাঝে চার শব্দ"
        },
        "p": [
          {
            "en": "Hurun maqsuratun fil-khiyam: hur, kept in the pavilions. Four Arabic words, set between two returns of the refrain, so which of the favours of your Lord would you deny? The verse belongs to the second pair of gardens, introduced at 55:62, and it follows straight on from 55:70: in them are good and beautiful ones. At-Tabari makes the link explicit. Allah, he says, is here giving news about those same good and beautiful ones. The verse does not open a new subject; it describes them further.",
            "bn": "হূরুম মাকসুরাতুন ফিল খিয়াম: হূর, তাঁবুর ভেতরে সংরক্ষিত। আরবিতে মাত্র চারটি শব্দ, দুই দিকে একই প্রশ্নের পুনরাবৃত্তি: তোমাদের রবের কোন কোন নি'মাতকে অস্বীকার করবে? আয়াতটি দ্বিতীয় জোড়া বাগানের বর্ণনার অংশ, যার শুরু ৫৫:৬২ আয়াতে। ঠিক আগের ৫৫:৭০ আয়াতে বলা হয়েছে, সেখানে আছে উত্তম ও সুন্দরীরা। তাবারী দুই আয়াতের যোগসূত্র খুলে বলেন। তাঁর মতে আল্লাহ এখানে সেই উত্তম ও সুন্দরীদের সম্পর্কেই আরও খবর দিচ্ছেন। নতুন কোনো প্রসঙ্গ শুরু হচ্ছে না, আগের বর্ণনাই আরেকটু এগোচ্ছে।"
          },
          {
            "en": "Al-Muyassar compresses the whole verse into a few words of its own: hur, veiled and protected, in the pavilions. Two features carry the description, then, and the commentators below spend most of their effort on them. The first is the word maqsurat, from a root that means holding back, and the question of who is held and how. The second is the khiyam, the pavilions, and what they are made of. The word hur itself is discussed in other articles, so here it gets only a short look.",
            "bn": "মুয়াসসার পুরো আয়াতটি নিজের কয়েকটি শব্দে গুটিয়ে আনেন: হূর, পর্দার আড়ালে, সুরক্ষিত, তাঁবুর ভেতরে। তাহলে বর্ণনার ভার দুটি জিনিসের উপর, আর নিচের তাফসীরকারেরা বেশির ভাগ কথা বলেছেন এ দুটি নিয়েই। প্রথমটি মাকসুরাত শব্দ। এর মূলে আছে আটকে রাখার অর্থ, আর প্রশ্ন হলো কে আটকানো, কীভাবে। দ্বিতীয়টি খিয়াম, অর্থাৎ তাঁবু, আর সেগুলো কী দিয়ে তৈরি। হূর শব্দটি নিয়ে অন্য প্রবন্ধে আলোচনা হয়েছে, তাই এখানে তাকে শুধু সংক্ষেপে দেখা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "White in Heart and Eye",
          "bn": "মনে ও চোখে শুভ্র"
        },
        "p": [
          {
            "en": "At-Tabari glosses hur as white, and explains it as the plural of hawra', the white one. He has set out the word's evidence earlier in his commentary, he says, and does not repeat it. He then lists early readers who said the same. Mujahid, through several chains, says simply: white. Through another chain Mujahid says only: the women. Ad-Dahhak describes the hawra' as the wide-eyed, beautiful one, and Sufyan as black within white. Al-Qurtubi's definition is close to Sufyan's: the white of the eye intensely white, and its black intensely black.",
            "bn": "তাবারী হূর শব্দের অর্থ বলেন শুভ্র। এটি হাওরা-র বহুবচন, আর হাওরা মানে শুভ্র নারী। শব্দটির প্রমাণ তিনি তাফসীরের আগের অংশে দিয়েছেন বলে এখানে আর পুনরাবৃত্তি করেন না। তারপর তিনি সেই প্রথম যুগের ব্যাখ্যাকারদের নাম আনেন, যারা একই কথা বলেছেন। মুজাহিদ কয়েকটি সূত্রে শুধু বলেন: শুভ্র। আরেক সূত্রে মুজাহিদের কথা কেবল এটুকু: নারীরা। দাহহাকের কাছে হাওরা হলো বড় চোখের সুন্দরী, আর সুফইয়ানের কাছে সাদার মধ্যে কালো। কুরতুবীর সংজ্ঞাও সুফইয়ানের কাছাকাছি: চোখের সাদা অংশ গভীর সাদা, কালো অংশ গভীর কালো।"
          },
          {
            "en": "One report in at-Tabari reaches beyond the eye. Through Jarir, from Mansur, Mujahid says of this verse: al-hur, white in their hearts, their selves and their eyes. Whiteness here becomes a word for purity, inward as well as outward. It sits well beside the next word, which in Mujahid's own reading is about hearts and eyes kept for one person. What they share is that hur is a word of beauty, and that the clarity of the eye is the first thing it names.",
            "bn": "তাবারীর একটি বর্ণনা চোখের সীমা ছাড়িয়ে যায়। জারীর মানসূর থেকে, তিনি মুজাহিদ থেকে এ আয়াত সম্পর্কে বর্ণনা করেন: হূর মানে যাদের মন, প্রাণ আর চোখ শুভ্র। শুভ্রতা এখানে পবিত্রতার নাম হয়ে দাঁড়ায়, ভেতরের ও বাইরের দুটোরই। পরের শব্দটির সঙ্গে কথাটি বেশ মানিয়ে যায়, কারণ মুজাহিদের নিজের ব্যাখ্যায় সে শব্দ এমন মন আর চোখের কথা বলে, যা একজনের জন্যই রাখা। তাদের সবার মিল এখানে যে হূর সৌন্দর্যের শব্দ, আর তার প্রথম পরিচয় চোখের স্বচ্ছতা।"
          }
        ]
      },
      {
        "h": {
          "en": "Qasr, the Holding Back",
          "bn": "কাসর মানে আটকে রাখা"
        },
        "p": [
          {
            "en": "Al-Qurtubi turns to the dictionary for maqsurat. He quotes al-Sihah: qasartu ash-shay', I held the thing back, and from it comes the maqsura of the congregational mosque, the enclosed space within it. Qasartu ash-shay' 'ala kadha means that I kept a thing to one object and did not let it pass to another. And a woman is called qasira or qasura when she is maqsura in the house, not left to go out. So the root holds two ideas: enclosure in a place, and keeping something to one object alone.",
            "bn": "মাকসুরাত শব্দের জন্য কুরতুবী অভিধানের কাছে যান। তিনি আস-সিহাহ থেকে উদ্ধৃত করেন: কাসারতুশ শাই মানে আমি জিনিসটি আটকে রাখলাম। জামে মসজিদের মাকসুরা, অর্থাৎ ভেতরের ঘেরা অংশটির নামও এখান থেকেই। কাসারতুশ শাই আলা কাযা মানে, আমি জিনিসটিকে একটি কিছুর মধ্যেই সীমিত রাখলাম, অন্য দিকে যেতে দিলাম না। আর কোনো নারীকে কাসীরা বা কাসূরা বলা হয়, যখন তাকে ঘরে আগলে রাখা হয়, বাইরে বের হতে ছাড়া হয় না। তাহলে এ ধাতুর ভেতরে দুটি ভাব: কোনো জায়গায় ঘেরা থাকা, আর কোনো কিছুকে একটি লক্ষ্যেই সীমিত রাখা।"
          },
          {
            "en": "He adds a line of the poet Kuthayyir, who speaks of women he calls qasira, and then explains himself: he meant women kept within the curtained chambers, qasirat al-hijal, and not short-stepped women. Al-Baghawi gives the same usage in a sentence: a woman is called maqsura and qasira when she is mukhaddara, kept behind the curtain, covered, and does not go out. Both commentators, then, first read the word as a description of where she is, sheltered and guarded, before any question of her own choosing arises.",
            "bn": "এরপর তিনি কবি কুসাইয়্যিরের একটি পঙ্‌ক্তি আনেন। কবি কিছু নারীকে কাসীরা বলেছেন, তারপর নিজেই ব্যাখ্যা দিয়েছেন: আমি বুঝিয়েছি পর্দাঘেরা কক্ষে রাখা নারী, কাসীরাতুল হিজাল, ছোট ছোট পা ফেলা নারী নয়। বাগাভীও এক বাক্যে একই ব্যবহার দেখান: কোনো নারীকে মাকসুরা ও কাসীরা বলা হয়, যখন সে মুখাদ্দারা, অর্থাৎ পর্দার আড়ালে, ঢাকা, বাইরে বের হয় না। দুজন তাফসীরকারই তাই শব্দটিকে প্রথমে পড়েন সে কোথায় আছে তার বর্ণনা হিসেবে: আশ্রয়ে, সুরক্ষায়। তার নিজের ইচ্ছার প্রশ্ন আসে এরপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept, or Keeping to Them",
          "bn": "সংরক্ষিত, নাকি তাদেরই জন্য"
        },
        "p": [
          {
            "en": "At-Tabari reports that the people of interpretation differed over maqsurat, and he records both sides by name. The first group says they are restricted to their spouses: they seek no replacement for them and do not lift their eyes to other men. This is Mujahid, through many chains: their glances and their selves were kept to their spouses. In one wording he says their selves, their hearts and their eyes, so that they want no one else. Ar-Rabi' says the same: they restricted their glances to their spouses.",
            "bn": "তাবারী জানান, মাকসুরাত শব্দের ব্যাখ্যায় তাফসীরকারদের মধ্যে মতভেদ আছে, আর তিনি দুই পক্ষকেই নামসহ উল্লেখ করেন। প্রথম দলের মতে তারা স্বামীদের জন্যই সীমিত। তারা স্বামীর বদলে আর কাউকে চায় না, অন্য পুরুষের দিকে চোখ তোলে না। অনেকগুলো সূত্রে এটি মুজাহিদের মত: তাদের দৃষ্টি আর তাদের মন স্বামীদের জন্যই আটকে রাখা। এক বর্ণনায় তিনি বলেন, তাদের প্রাণ, তাদের হৃদয় আর তাদের চোখ, ফলে তারা আর কাউকে চায় না। রাবী'ও একই কথা বলেন: তারা দৃষ্টি স্বামীদের উপর সীমিত রেখেছে।"
          },
          {
            "en": "The second group says the word means they are kept in the curtained chambers. Abu al-'Aliya: kept in the pavilions. Ibn Abbas (RA), through Mujahid: kept. Muhammad ibn Ka'b: kept in the curtained chambers. Mujahid, through Ibn Abi Najih: they do not leave the pavilions. Ad-Dahhak: kept in the pavilions, they do not go out of them. Al-Hasan: kept, not roaming about the streets. Mujahid's name, then, stands on both sides, through different students. Abu Salih gives a gloss of another kind: the virgins of Paradise. Al-Qurtubi records the second reading as well, from Ibn Abbas.",
            "bn": "দ্বিতীয় দলের মতে শব্দটির অর্থ, তাদের পর্দাঘেরা কক্ষে রাখা হয়েছে। আবুল আলিয়া বলেন: তাঁবুর ভেতরে রাখা। মুজাহিদের সূত্রে ইবন আব্বাস (রাঃ) বলেন: আগলে রাখা। মুহাম্মাদ ইবন কা'ব বলেন: পর্দাঘেরা কক্ষে রাখা। ইবন আবী নাজীহের সূত্রে মুজাহিদ বলেন: তারা তাঁবু ছেড়ে যায় না। দাহহাক বলেন: তাঁবুর ভেতরে রাখা, সেখান থেকে বের হয় না। হাসান বলেন: আগলে রাখা, পথে পথে ঘুরে বেড়ায় না। দেখা যাচ্ছে, ভিন্ন ভিন্ন ছাত্রের সূত্রে মুজাহিদের নাম দুই পক্ষেই আছে। আবূ সালিহের ব্যাখ্যা অন্য রকম: জান্নাতের কুমারীরা। কুরতুবীও ইবন আব্বাস থেকে দ্বিতীয় ব্যাখ্যাটি উল্লেখ করেন।"
          },
          {
            "en": "At-Tabari then gives his own judgement. Al-qasr, he says, is confinement, al-habs. Allah described them as maqsurat in the pavilions and did not limit the description to one of the two meanings rather than the other; He made it general. So the right course is to keep the statement general as He did: they are kept in the pavilions, and kept to their spouses, wanting no one else. Al-Baghawi likewise sets the two side by side, kept and veiled in the chambers, then Mujahid's reading, and chooses neither.",
            "bn": "এরপর তাবারী নিজের সিদ্ধান্ত জানান। তাঁর মতে কাসর মানে হাবস, অর্থাৎ আটকে রাখা। আল্লাহ তাদের বর্ণনা দিয়েছেন তাঁবুতে মাকসুরাত বলে, দুই অর্থের কোনো একটিতে বর্ণনাটি সীমিত করেননি, বরং ব্যাপক রেখেছেন। তাই সঠিক পথ হলো, তিনি যেমন ব্যাপক রেখেছেন, আমরাও তেমনি রাখব। তারা তাঁবুতে সংরক্ষিত, আবার স্বামীদের জন্যই নিবেদিত, আর কাউকে চায় না। বাগাভীও দুটি মত পাশাপাশি রাখেন। প্রথমে বলেন, পর্দাঘেরা কক্ষে রাখা ও ঢাকা। তারপর আনেন মুজাহিদের ব্যাখ্যা। কোনোটিকে তিনি বেছে নেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Description Ranks Higher",
          "bn": "কোন বর্ণনার মর্যাদা বেশি"
        },
        "p": [
          {
            "en": "Both al-Qurtubi and Ibn Kathir compare this verse with the first pair of gardens, where 55:56 says that in them are those who restrain their glances, qasirat at-tarf. They reach opposite conclusions. The article on 37:48 noted that al-Qurtubi deferred the word maqsurat to its own place; here is what he says of it. In the first two gardens, he observes, Allah said the women had restricted their glances to their spouses and did not say they were maqsurat. That, he says, shows that the maqsurat are higher and better.",
            "bn": "কুরতুবী আর ইবন কাসীর দুজনেই এ আয়াতকে প্রথম জোড়া বাগানের সঙ্গে মিলিয়ে দেখেন। সেখানে ৫৫:৫৬ আয়াতে আছে, তাতে থাকবে দৃষ্টি সংযতকারিণীরা, কাসিরাতুত তারফ। কিন্তু দুজনের সিদ্ধান্ত একেবারে উল্টো। ৩৭:৪৮ আয়াতের প্রবন্ধে বলা হয়েছিল, কুরতুবী মাকসুরাত শব্দের আলোচনা তার নিজের জায়গার জন্য রেখে দিয়েছিলেন। এখানে সেই আলোচনা। তিনি লক্ষ করেন, প্রথম দুই বাগানে আল্লাহ বলেছেন, নারীরা নিজেদের দৃষ্টি স্বামীদের উপর সীমিত রেখেছে। সেখানে তাদের মাকসুরাত বলা হয়নি। কুরতুবীর মতে এতে বোঝা যায়, মাকসুরাতরাই উচ্চতর ও শ্রেষ্ঠ।"
          },
          {
            "en": "Ibn Kathir reads it the other way. There, he says, the verse said fihinna qasiratu at-tarf, and here hurun maqsurat; and there is no doubt that she who has restricted her own glance is better than she who has been restricted, even though all of them are kept behind the curtain. His point turns on who acts. Al-Qurtubi's point turns on what is added: the second description carries a word the first does not. Both views are on record, and the sources consulted do not settle between them.",
            "bn": "ইবন কাসীর পড়েন উল্টো দিক থেকে। তিনি বলেন, সেখানে আয়াতে আছে ফীহিন্না কাসিরাতুত তারফ, আর এখানে হূরুম মাকসুরাত। এতে কোনো সন্দেহ নেই যে, যে নারী নিজেই নিজের দৃষ্টি সংযত রেখেছে, সে তার চেয়ে উত্তম, যার দৃষ্টি সংযত রাখা হয়েছে। যদিও তারা সবাই পর্দার আড়ালে থাকা নারী। তাঁর যুক্তির কেন্দ্র হলো কাজটা কে করছে। কুরতুবীর যুক্তির কেন্দ্র অন্য জায়গায়: দ্বিতীয় বর্ণনায় এমন একটি শব্দ আছে, যা প্রথমটিতে নেই। দুটি মতই লিপিবদ্ধ, আর সংগৃহীত উৎসগুলো এর মীমাংসা করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Dwellings of Hollow Pearl",
          "bn": "ফাঁপা মুক্তার আবাস"
        },
        "p": [
          {
            "en": "Then fil-khiyam, in the pavilions. At-Tabari says the khiyam here are houses. The Arabs, he notes, also call the litters that women ride in khiyam, and he quotes a line of Labid on the tribe's women setting out, their khiyam creaking; but in this verse, he says, houses are meant. As-Sa'di says the hur are kept in pavilions of pearl. Most of the early reports at-Tabari gathers go straight to one question: what are the pavilions made of?",
            "bn": "এরপর ফিল খিয়াম, তাঁবুর ভেতরে। তাবারী বলেন, এখানে খিয়াম মানে ঘর। তিনি জানান, আরবরা নারীদের বাহন-হাওদাকেও খিয়াম বলে। এর সাক্ষী হিসেবে তিনি লাবীদের একটি পঙ্‌ক্তি আনেন, যেখানে গোত্রের নারীরা যাত্রা শুরু করে আর তাদের খিয়াম ক্যাঁচক্যাঁচ করে। তবে এ আয়াতে, তাঁর মতে, ঘরই উদ্দেশ্য। সা'দী বলেন, হূরদের রাখা হয়েছে মুক্তার তাঁবুতে। তাবারী যে প্রাচীন বর্ণনাগুলো জড়ো করেছেন, তার বেশির ভাগ সরাসরি একটি প্রশ্নে যায়: তাঁবুগুলো কী দিয়ে তৈরি?"
          },
          {
            "en": "Their answer comes almost in one voice: hollow pearl. At-Tabari relays that Umar ibn al-Khattab (RA) asked, do you know what hurun maqsuratun fil-khiyam is? The pavilions are hollow pearl. Sa'id ibn Jubayr, Mujahid, ad-Dahhak, 'Amr ibn Maymun and al-Hasan say the same. From Ibn Abbas (RA), through several chains, comes a measure: the pavilion is a hollow pearl, a farsakh by a farsakh, with four thousand doors of gold; in one chain, four farsakhs by four. Through Mujahid, Ibn Abbas says simply: houses of pearl.",
            "bn": "তাঁদের উত্তর প্রায় এক সুরে: ফাঁপা মুক্তা। তাবারী বর্ণনা করেন, উমর ইবনুল খাত্তাব (রাঃ) জিজ্ঞেস করেছিলেন, তোমরা কি জানো হূরুম মাকসুরাতুন ফিল খিয়াম কী? তারপর বলেন, খিয়াম হলো ফাঁপা মুক্তা। সাঈদ ইবন জুবাইর, মুজাহিদ, দাহহাক, আমর ইবন মাইমূন আর হাসানও একই কথা বলেন। কয়েকটি সূত্রে ইবন আব্বাস (রাঃ) থেকে একটি মাপও এসেছে: তাঁবুটি এক ফাঁপা মুক্তা, দৈর্ঘ্যে-প্রস্থে এক ফারসাখ করে, তাতে সোনার চার হাজার দরজা। এক সূত্রে মাপটি দৈর্ঘ্যে-প্রস্থে চারটি করে ফারসাখ। মুজাহিদের সূত্রে ইবন আব্বাসের কথা আরও সংক্ষিপ্ত: মুক্তার ঘর।"
          },
          {
            "en": "Ibn Kathir adds a saying of Abu ad-Darda' (RA), through Ibn Abi Hatim: the pavilion is a single pearl, with seventy doors of pearl. Mujahid, through one chain, widens the materials: the pavilions are pearl and silver, as it is said, and Allah knows best. Qatada relays something said in his day, that the believer's dwelling in Paradise takes a rider on a fine horse three nights to cross. These are words of Companions and of those who came after them. The Prophet's own words on the pavilion come next.",
            "bn": "ইবন কাসীর ইবন আবী হাতিমের সূত্রে আবুদ দারদা (রাঃ)-এর একটি উক্তি যোগ করেন: তাঁবুটি একটিমাত্র মুক্তা, তাতে মুক্তার সত্তরটি দরজা। এক সূত্রে মুজাহিদ উপাদানের তালিকা আরেকটু বাড়ান: তাঁবুগুলো মুক্তা আর রুপার, এমনটাই বলা হয়, আল্লাহই ভালো জানেন। কাতাদা তাঁর সময়ে প্রচলিত একটি কথা বর্ণনা করেন: জান্নাতে মুমিনের আবাস এত বড় যে উৎকৃষ্ট ঘোড়ার আরোহীর তা পার হতে পুরো তিনটি রাত লাগে। এগুলো সাহাবি ও তাঁদের পরবর্তীদের কথা। তাঁবু সম্পর্কে নবী ﷺ-এর নিজের বাণী আসছে পরের অংশে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sixty Miles of One Pearl",
          "bn": "একটি মুক্তা, ষাট মাইল"
        },
        "p": [
          {
            "en": "Muslim records in his Sahih (no. 2838) from Abdullah ibn Qais, Abu Musa (RA), that the Prophet ﷺ said: \"Indeed, for the believer in Paradise there is a tent of a single hollow pearl, its length sixty miles. The believer has family in it, whom he visits, and they do not see one another.\" Muslim includes it in his Sahih, the collection he gathered from reports he judged sound. Ibn Kathir quotes this wording under the verse, and al-Baghawi brings the same report through al-Bukhari's chain, beside the word khiyam.",
            "bn": "ইমাম মুসলিম তাঁর সহীহ গ্রন্থে (হাদিস ২৮৩৮) আবদুল্লাহ ইবন কাইস, অর্থাৎ আবূ মূসা (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: \"নিশ্চয়ই জান্নাতে মুমিনের জন্য রয়েছে একটিমাত্র ফাঁপা মুক্তার তাঁবু, যার দৈর্ঘ্য ষাট মাইল। তাতে মুমিনের পরিবার-পরিজন থাকবে, সে তাদের কাছে যাতায়াত করবে, আর তারা একে অন্যকে দেখতে পাবে না।\" মুসলিম এটি তাঁর সহীহ গ্রন্থে রেখেছেন, যে গ্রন্থ তিনি সাজিয়েছেন নিজের বিচারে বিশুদ্ধ বর্ণনা দিয়ে। ইবন কাসীর আয়াতের আলোচনায় এই শব্দেই হাদিসটি উদ্ধৃত করেন। বাগাভী খিয়াম শব্দের পাশে একই বর্ণনা আনেন বুখারীর সনদ ধরে।"
          },
          {
            "en": "Al-Bukhari also records it from the same Companion (no. 4879). In his narration the pearl is sixty miles wide, there is family in each of its corners who do not see the others, and the believers visit them; the narration then goes on to the two gardens of silver and two of gold, quoted in the reflection on 55:46 and 55:47. Muslim's own chains differ in one word. In the first the sixty miles are the pearl's length, in the second its breadth, and in the third its height into the sky.",
            "bn": "ইমাম বুখারীও একই সাহাবি থেকে হাদিসটি বর্ণনা করেছেন (হাদিস ৪৮৭৯)। তাঁর বর্ণনায় মুক্তাটি প্রস্থে ষাট মাইল। এর প্রতিটি কোণে পরিবার থাকবে, তারা অন্যদের দেখবে না, আর মুমিনরা তাদের কাছে যাতায়াত করবে। এরপর বর্ণনাটি রুপার দুটি আর সোনার দুটি বাগানের কথায় যায়, যা ৫৫:৪৬ ও ৫৫:৪৭ আয়াতের আলোচনায় উদ্ধৃত হয়েছে। মুসলিমের নিজের সনদগুলোতেও একটি শব্দে পার্থক্য আছে। প্রথম বর্ণনায় ষাট মাইল মুক্তাটির দৈর্ঘ্য, দ্বিতীয়টিতে প্রস্থ, আর তৃতীয়টিতে আকাশের দিকে উচ্চতা।"
          },
          {
            "en": "The hadith does not name the verse. It is the commentators who set it here, beside the word khiyam, and what it adds is the pearl itself, its size, and the privacy of those within it. Some other narrations that al-Qurtubi and al-Baghawi bring under this verse come without a named collection or grading in the text consulted, and they are left out of this page. None of the commentaries consulted gives a cause of revelation for the verse; its place is simply the run of descriptions in the second pair of gardens.",
            "bn": "হাদিসে আয়াতটির নাম নেই। তাফসীরকারেরাই একে এখানে, খিয়াম শব্দের পাশে বসিয়েছেন। হাদিসটি যা যোগ করে তা হলো মুক্তাটি নিজে, তার বিশালতা, আর ভেতরের মানুষদের আড়াল। কুরতুবী ও বাগাভী এ আয়াতের আলোচনায় আরও কিছু বর্ণনা এনেছেন, কিন্তু যে পাঠ দেখা হয়েছে তাতে সেগুলোর কোনো সংকলনের নাম বা মান উল্লেখ নেই। তাই এ পাতায় সেগুলো রাখা হয়নি। সংগৃহীত কোনো তাফসীরে এ আয়াতের শানে নুযূল নেই। আয়াতটির জায়গা কেবল দ্বিতীয় জোড়া বাগানের ধারাবাহিক বর্ণনার ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sheltered, Not Shut In",
          "bn": "আগলে রাখা, বন্দি নয়"
        },
        "p": [
          {
            "en": "As-Sa'di adds two things the other glosses leave unsaid. The hur are kept in the pavilions of pearl, he says, having readied and prepared themselves for their spouses. And their being kept does not rule out their going out into the gardens and meadows of Paradise, as is the custom of the daughters of kings and their like, women kept behind the curtain and modest. Being maqsura, in his reading, is a mark of rank and shelter. It is not a description of a prison.",
            "bn": "সা'দী এমন দুটি কথা যোগ করেন, যা অন্যদের ব্যাখ্যায় নেই। তিনি বলেন, হূররা মুক্তার তাঁবুতে রয়েছে, স্বামীদের জন্য নিজেদের প্রস্তুত করে, সাজিয়ে। আর এভাবে রাখা হওয়ার মানে এই নয় যে তারা জান্নাতের বাগান আর উদ্যানে বের হয় না। রাজকন্যা ও তাদের মতো পর্দানশীন, লাজুক নারীদের বেলায় এটাই চিরাচরিত রীতি। তাঁর ব্যাখ্যায় মাকসুরা হওয়া মর্যাদা আর আশ্রয়ের চিহ্ন। এটি কোনো কারাগারের বর্ণনা নয়।"
          },
          {
            "en": "Al-Qurtubi's own gloss points the same way: kept with the keeping of protection and honour, habs siyana wa-takrima. Set beside at-Tabari's judgement that both readings stand, the verse gives a picture of honour twice over. They are sheltered in a dwelling of pearl, and they themselves have kept their eyes and hearts for one person. The verse describes what Paradise holds for its people. This page draws no ruling for this world from it.",
            "bn": "কুরতুবীর নিজের ব্যাখ্যাও একই দিকে ইঙ্গিত করে: হাবসু সিয়ানাতিন ওয়া তাকরিমাহ, অর্থাৎ হেফাজত আর সম্মানের জন্য আগলে রাখা। তাবারীর সিদ্ধান্তের সঙ্গে মিলিয়ে পড়লে, যেখানে দুটি ব্যাখ্যাই টিকে থাকে, আয়াতটি দুইভাবে সম্মানের ছবি আঁকে। তারা মুক্তার আবাসে সুরক্ষিত, আবার নিজেরাই নিজেদের চোখ আর মন একজনের জন্য রেখে দিয়েছে। আয়াতটি জান্নাতবাসীদের জন্য জান্নাতে কী আছে, তার বর্ণনা। এ পাতা এখান থেকে দুনিয়ার কোনো বিধান বের করছে না।"
          },
          {
            "en": "Then the refrain returns at 55:73: so which of the favours of your Lord would you deny? What the verse leaves with its reader is a question about what one guards. Paradise keeps what is precious sheltered, and keeps hearts faithful. In this life a believer is asked for the same two things in his own measure: to guard what is his to guard, and to keep his eyes and heart for what Allah has made lawful to him.",
            "bn": "এরপর ৫৫:৭৩ আয়াতে আবার সেই প্রশ্ন: তোমাদের রবের কোন কোন নি'মাতকে অস্বীকার করবে? পাঠকের হাতে আয়াতটি একটি প্রশ্ন রেখে যায়: আমি কী আগলে রাখি? জান্নাত মূল্যবান জিনিসকে আশ্রয়ে রাখে, আর হৃদয়কে রাখে বিশ্বস্ত। এ দুনিয়াতেও মুমিনের কাছে নিজের সাধ্যমতো এ দুটিই চাওয়া হয়। যা তার আগলে রাখার, তা সে আগলে রাখবে। আর নিজের চোখ ও মন রাখবে আল্লাহ যা তার জন্য হালাল করেছেন, তার মধ্যেই।"
          }
        ]
      }
    ]
  },
  "55:74": {
    "sections": [
      {
        "h": {
          "en": "Six Words After the Pavilions",
          "bn": "তাঁবুর পরে ছয় শব্দ"
        },
        "p": [
          {
            "en": "Lam yatmith-hunna insun qablahum wa la jann: untouched before them by man or jinn. Six Arabic words, set between the refrain at 55:73 and its return at 55:75. The verse belongs to the second pair of gardens, the pair introduced at 55:62 with wa min dunihima jannatan, and besides those two are two gardens. Its feminine pronoun, -hunna, reaches back to the women just described: the good and beautiful ones of 55:70 and the hur kept in pavilions of 55:72. Al-Muyassar names them outright: these hur.",
            "bn": "লাম ইয়াতমিসহুন্না ইনসুন কাবলাহুম ওয়ালা জান্ন: তাদের আগে কোনো মানুষ বা জিন তাদের স্পর্শ করেনি। আরবিতে ছয়টি শব্দ। এর আগে ৫৫:৭৩ আয়াতে প্রশ্নটি এসেছে, পরে ৫৫:৭৫ আয়াতে আবার ফিরে আসে। আয়াতটি দ্বিতীয় দুই জান্নাতের অংশ, যাদের কথা শুরু হয়েছে ৫৫:৬২ আয়াতে: ওয়া মিন দূনিহিমা জান্নাতান, ওই দুটির নিচে আরও দুটি জান্নাত। স্ত্রীবাচক সর্বনাম -হুন্না ফিরে যায় সদ্য বর্ণিত নারীদের দিকে। ৫৫:৭০ আয়াতের উত্তম ও সুন্দরীরা, আর ৫৫:৭২ আয়াতের তাঁবুতে সুরক্ষিত হূরেরা। মুয়াসসার সরাসরি নাম ধরে বলেন: এই হূরেরা।"
          },
          {
            "en": "The words are not new to the surah. In 55:56, describing the first pair of gardens, the Qur'an said fihinna qasirat at-tarf, in them are those who restrain their glances, and then these same six words. Here they return unchanged, after a different description. That verse has its own reflection, so only the point is made here: the clause is shared by both pairs. What follows looks at the verb, its pronoun, the repetition and the reading.",
            "bn": "শব্দগুলো সূরায় নতুন নয়। প্রথম দুই জান্নাতের বর্ণনায় ৫৫:৫৬ আয়াতে কুরআন বলেছে ফীহিন্না কাসিরাতুত তারফ, সেখানে আছে আনতনয়না নারীরা, তারপর হুবহু এই ছয়টি শব্দ। এখানে ভিন্ন এক বর্ণনার পরে শব্দগুলো অপরিবর্তিত ফিরে এসেছে। ওই আয়াতের আলোচনা আলাদা পাতায় আছে। এখানে শুধু এটুকু বলা যথেষ্ট যে বাক্যাংশটি দুই জোড়া জান্নাতেই আছে। সামনে দেখা হবে ক্রিয়াটি, তার সর্বনাম, পুনরাবৃত্তি আর পাঠরীতি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb Said With Restraint",
          "bn": "সংযত ভাষার এক ক্রিয়া"
        },
        "p": [
          {
            "en": "At-Tabari glosses the verse in one line. Allah, he says, is telling us that no human and no jinn before them has touched them in marriage so as to make them bleed: lam yamassahunna bi-nikahin fa-yudmihinna. The gloss names the bodily sense of tamth plainly and briefly, and then moves straight on to the question of how the word is read. He adds no story, no description and no further detail. What the verb means, he treats as settled; how it is voiced is where he spends the rest of his comment.",
            "bn": "তাবারী আয়াতটির ব্যাখ্যা দেন একটিমাত্র লাইনে। তিনি বলেন, আল্লাহ জানাচ্ছেন, তাদের আগে কোনো মানুষ বা জিন বিবাহের মাধ্যমে তাদের স্পর্শ করে রক্তপাত ঘটায়নি: লাম ইয়ামাসসাহুন্না বিনিকাহিন ফাইউদমীহিন্না। তামস শব্দের শারীরিক অর্থটা তিনি সোজাসুজি অল্প কথায় বলে দেন। তারপর সরাসরি চলে যান শব্দটি কীভাবে পড়া হয়, সেই প্রশ্নে। কোনো কাহিনি, কোনো বর্ণনা, বাড়তি কোনো খুঁটিনাটি তিনি যোগ করেন না। অর্থের প্রশ্ন তাঁর কাছে মীমাংসিত। মন্তব্যের বাকিটা তিনি খরচ করেন উচ্চারণের প্রশ্নে।"
          },
          {
            "en": "Al-Muyassar puts it in a single sentence of its own: lam yata' ha'ula'i al-hur insun qabla azwajihinna wa la jann, no human has been with these hur before their husbands, nor any jinn. Al-Qurtubi is shorter still: lam yamsas-hunna, has not touched them, ala ma taqaddama qablu, as was said earlier, pointing back to his comment on the first occurrence. Al-Baghawi's entry at this place repeats the words of the verse and adds nothing, so he is not named again below.",
            "bn": "মুয়াসসার নিজের ভাষায় পুরো কথা এক বাক্যে বলেন: লাম ইয়াতা' হাউলাইল হূর ইনসুন কাবলা আযওয়াজিহিন্না ওয়ালা জান্ন। অর্থাৎ স্বামীদের আগে কোনো মানুষ এই হূরদের সঙ্গে মিলিত হয়নি, কোনো জিনও না। কুরতুবী আরও সংক্ষিপ্ত: লাম ইয়ামসাসহুন্না, তাদের স্পর্শ করেনি। সঙ্গে বলেন আলা মা তাকাদ্দামা কাবলু, যেমন আগে বলা হয়েছে। অর্থাৎ শব্দটি প্রথম যেখানে এসেছে, সেখানকার আলোচনার দিকে তিনি ইঙ্গিত করছেন। বাগাভী এ জায়গায় শুধু আয়াতের শব্দগুলো উদ্ধৃত করেছেন, কিছু যোগ করেননি। তাই সামনে তাঁর নাম আর আসবে না।"
          },
          {
            "en": "So three commentators, in three wordings, say one thing: untouched. None of them lingers. The Qur'an speaks of intimate matters in words that name without describing, and the commentators kept to that register here. This page keeps to it as well. The English rendering used here, untouched, carries the sense well; the Bengali, sparsha kareni, has not touched, does the same. The sources fetched for the verse offer nothing more on the word's meaning.",
            "bn": "তিনজন তাফসীরকার, তিন রকম শব্দে, একই কথা বলেন: অস্পৃষ্ট। কেউই এখানে থামেন না। একান্ত বিষয়ে কুরআন এমন শব্দে কথা বলে, যা নাম নেয় কিন্তু বর্ণনায় যায় না। এ আয়াতে তাফসীরকারেরাও সেই সংযম ধরে রেখেছেন। এ পাতাও তা-ই করবে। এখানে ব্যবহৃত ইংরেজি অনুবাদের শব্দ untouched অর্থটা ভালোভাবেই বহন করে। বাংলা অনুবাদের 'স্পর্শ করেনি' কথাটিও তাই। এ আয়াতের জন্য সংগ্রহ করা উৎসগুলোও শব্দের অর্থ নিয়ে এর বেশি কিছু বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Before Them Means the Husbands",
          "bn": "তাদের আগে মানে স্বামীদের আগে"
        },
        "p": [
          {
            "en": "Qablahum, before them, carries a masculine plural pronoun, while the women of the verse are spoken of in the feminine. So the them is not the women but others. Al-Muyassar names who they are: qabla azwajihinna, before their husbands. At-Tabari keeps the Qur'an's own word, qablahum, inside his gloss without expanding it. The same masculine plural returns two verses later, where 55:76 describes the people of these gardens as muttaki'in, reclining on green cushions. The husbands are the gardens' own people, and these women were kept for them.",
            "bn": "কাবলাহুম, তাদের আগে। এখানে সর্বনামটি পুরুষবাচক বহুবচন, অথচ আয়াতের নারীদের কথা এসেছে স্ত্রীবাচকে। তাই এই 'তাদের' নারীরা নয়, অন্য কেউ। মুয়াসসার বলে দেন তারা কারা: কাবলা আযওয়াজিহিন্না, তাদের স্বামীদের আগে। তাবারী ব্যাখ্যার ভেতরে কুরআনের নিজের শব্দ কাবলাহুম রেখে দেন, আর খুলে বলেন না। দুই আয়াত পরে একই পুরুষবাচক বহুবচন ফিরে আসে। ৫৫:৭৬ আয়াত এই জান্নাতের বাসিন্দাদের বলে মুত্তাকিঈন, সবুজ তাকিয়ায় হেলান দেওয়া। স্বামীরাই এই বাগানের বাসিন্দা, আর এই নারীদের তাদের জন্যই রাখা হয়েছে।"
          },
          {
            "en": "Insun wa la jann, a human or a jinn. A reader can notice that the surah has kept these two together all along. Its refrain speaks to two, rabbikuma, the Lord of you both. In 55:31 it calls them ath-thaqalan, the two weighty ones, and in 55:33 it addresses the company of jinn and humans. In 55:39 the very same pair, ins and jann, appears in the line about the day when neither will be asked about his sin. The pairing here belongs to that pattern. The commentaries fetched for this verse say nothing further about the jinn, and this page adds nothing to them.",
            "bn": "ইনসুন ওয়ালা জান্ন, মানুষ বা জিন। পাঠক খেয়াল করলে দেখবেন, পুরো সূরা জুড়ে এই দুটিকে একসঙ্গে রাখা হয়েছে। সূরার প্রশ্নটি দুজনকে উদ্দেশ করে: রাব্বিকুমা, তোমাদের দুজনের রব। ৫৫:৩১ আয়াতে তাদের ডাকা হয়েছে আস-সাকালান, দুই ভারী দল বলে। ৫৫:৩৩ আয়াতে সম্বোধন জিন ও মানুষের দলকে। ৫৫:৩৯ আয়াতে হুবহু এই জোড়া, ইনস ও জান্ন, এসেছে সেই দিনের বর্ণনায়, যেদিন কাউকে তার গুনাহ সম্পর্কে জিজ্ঞেস করা হবে না। এখানকার জোড়াটি সেই ধারারই অংশ। এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলো জিন নিয়ে আর কিছু বলে না, এ পাতাও কিছু যোগ করবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Clause in Two Gardens",
          "bn": "দুই জোড়া বাগানে একই বাক্য"
        },
        "p": [
          {
            "en": "Ibn Kathir's comment is brief. Of lam yatmith-hunna insun qablahum wa la jann he says: qad taqaddama mithluhu sawa'an, its like has come before, exactly. Then he names the one difference: illa annahu zada fi wasf al-awa'il, except that in describing the first ones He added ka-annahunna al-yaqutu wal-marjan, as if they were rubies and coral, the likeness of 55:58. For him the clause itself is identical in both places. What differs is what surrounds it: the women of the first pair receive a likeness of gems that this passage does not give.",
            "bn": "ইবন কাসীরের মন্তব্য সংক্ষিপ্ত। লাম ইয়াতমিসহুন্না ইনসুন কাবলাহুম ওয়ালা জান্ন সম্পর্কে তিনি বলেন: কাদ তাকাদ্দামা মিসলুহু সাওয়াআন, এর মতো কথা আগে হুবহু এসেছে। তারপর একটিমাত্র পার্থক্যের কথা বলেন: ইল্লা আন্নাহু যাদা ফী ওয়াসফিল আওয়াইল। অর্থাৎ প্রথমদের বর্ণনায় আল্লাহ বাড়তি বলেছেন কাআন্নাহুন্নাল ইয়াকূতু ওয়াল মারজান, তারা যেন ইয়াকুত ও প্রবাল, ৫৫:৫৮ আয়াতের উপমা। তাঁর মতে বাক্যটি দুই জায়গায় অভিন্ন। পার্থক্য তার চারপাশে। প্রথম জোড়ার নারীরা রত্নের যে উপমা পেয়েছেন, এই অংশে তা নেই।"
          },
          {
            "en": "Al-Qurtubi gives a reason for the repetition. Wa innama a'ada qawlahu lam yatmith-hunna li-yubayyina anna sifat al-hur al-maqsurat fil-khiyam ka-sifat al-hur al-qasirat at-tarf: the clause is said again, he writes, to show that the description of the hur kept in pavilions is like the description of the hur who restrain their glances. Then he adds a line on the pavilions: when they are kept, the pavilions are theirs in that state. Being untouched, in his reading, is what binds the two descriptions together.",
            "bn": "কথাটা আবার বলার একটি কারণ দেখান কুরতুবী: ওয়া ইন্নামা আআদা কাওলাহু লাম ইয়াতমিসহুন্না লিইউবাইয়িনা আন্না সিফাতাল হূরিল মাকসূরাতি ফিল খিয়াম কাসিফাতিল হূরিল কাসিরাতিত তারফ। তিনি লেখেন, বাক্যটি ফিরিয়ে আনা হয়েছে এটা দেখাতে যে তাঁবুতে সুরক্ষিত হূরদের গুণ আনতনয়না হূরদের গুণেরই মতো। তারপর তাঁবু নিয়ে এক লাইন যোগ করেন: যখন তারা সুরক্ষিত থাকে, তখন সেই অবস্থায় তাঁবুগুলো তাদেরই। তাঁর পাঠে অস্পৃষ্টতাই দুই বর্ণনাকে এক সুতোয় বাঁধে।"
          },
          {
            "en": "The two observations do not pull against each other. Ibn Kathir notes what the second passage lacks, the gem likeness; al-Qurtubi notes what it shares, the untouched state. Which pair's women ranks higher is a separate question, and the article on 55:72 sets out the opposing views on it, so it is not retold here. This verse simply repeats, word for word, one honour the first gardens already had.",
            "bn": "দুই পর্যবেক্ষণ পরস্পরবিরোধী নয়। ইবন কাসীর দেখান দ্বিতীয় অংশে কী নেই, রত্নের উপমা। কুরতুবী দেখান কী আছে দুই জায়গাতেই, অস্পৃষ্টতা। কোন জোড়ার নারীদের মর্যাদা বেশি, সেটা আলাদা প্রশ্ন। ৫৫:৭২ আয়াতের প্রবন্ধে এ নিয়ে বিপরীত মতগুলো তুলে ধরা হয়েছে, তাই এখানে আবার বলা হবে না। এ আয়াত শুধু প্রথম দুই জান্নাতের একটি সম্মান হুবহু আবার উল্লেখ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Kasra or Damma on the Mim",
          "bn": "মীমে যের, নাকি পেশ"
        },
        "p": [
          {
            "en": "At-Tabari turns to the reading. Qurra' al-amsar, the readers of the great cities, read lam yatmith-hunna with a kasra on the mim, both here and in the earlier place. Al-Kisa'i, he reports, used to read one of the two with a kasra and the other with a damma. Al-Qurtubi gives the same main picture: the reading of the generality, qira'at al-amma, is yatmith-hunna with a kasra. Then he names others who read differently, and here his account carries more names than at-Tabari's.",
            "bn": "এরপর তাবারী আসেন পাঠরীতির প্রশ্নে। কুররাউল আমসার, অর্থাৎ বড় শহরগুলোর কারীরা, লাম ইয়াতমিসহুন্না পড়তেন মীমে যের দিয়ে, এখানে এবং আগের জায়গাতেও। তিনি জানান, কিসাঈ দুটির একটি যের দিয়ে আর অন্যটি পেশ দিয়ে পড়তেন। কুরতুবীর বর্ণনাতেও মূল ছবি একই: সাধারণের পাঠ, কিরাআতুল আম্মাহ, হলো যের দিয়ে ইয়াতমিসহুন্না। তারপর তিনি তাদের নাম বলেন যারা ভিন্নভাবে পড়েছেন। এখানে তাঁর বর্ণনায় তাবারীর চেয়ে বেশি নাম আছে।"
          },
          {
            "en": "Abu Haywah ash-Shami, Talhah ibn Musarrif, al-A'raj, and ash-Shirazi reporting from al-Kisa'i, al-Qurtubi says, read it with a damma in both places: yatmuth-hunna. Al-Kisa'i himself, in al-Qurtubi's main account, would read one with a kasra and the other with a damma, and leave the choice open: when he read the first with a damma he read the second with a kasra, and when he read the first with a kasra he read the second with a damma. So two reports stand under al-Kisa'i's name, and al-Qurtubi gives both.",
            "bn": "কুরতুবী বলেন, আবু হাইওয়াহ আশ-শামী, তালহা ইবন মুসাররিফ, আল-আ'রাজ, আর কিসাঈ থেকে শীরাযীর বর্ণনা অনুযায়ী, দুই জায়গাতেই পেশ দিয়ে পড়া হয়েছে: ইয়াতমুসহুন্না। আর কুরতুবীর মূল বর্ণনায় কিসাঈ নিজে একটি যের দিয়ে, অন্যটি পেশ দিয়ে পড়তেন, এবং বেছে নেওয়ার সুযোগ রাখতেন। প্রথমটি পেশ দিয়ে পড়লে দ্বিতীয়টি পড়তেন যের দিয়ে। প্রথমটি যের দিয়ে পড়লে দ্বিতীয়টি পড়তেন পেশ দিয়ে। ফলে কিসাঈর নামে দুটি বর্ণনা দাঁড়ায়, আর কুরতুবী দুটিই উল্লেখ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Behind 'Ali's Companions, Behind 'Abdullah's",
          "bn": "আলী ও আবদুল্লাহর সঙ্গীদের পেছনে"
        },
        "p": [
          {
            "en": "Al-Qurtubi adds that the alternating reading was that of Abu Ishaq as-Sabi'i, and he quotes Abu Ishaq's explanation of it. Kuntu usalli khalfa ashabi Aliyyin fa-yarfa'una al-mim, wa kuntu usalli khalfa ashabi Abdillahi fa-yaksirunaha: I used to pray behind the companions of 'Ali (RA), and they read the mim with a damma, and I used to pray behind the companions of 'Abdullah, and they read it with a kasra. Fa-sta'mala al-Kisa'i al-atharayn, al-Qurtubi concludes: so al-Kisa'i used both reports.",
            "bn": "কুরতুবী আরও জানান, পালাক্রমে পড়ার এই রীতি ছিল আবু ইসহাক আস-সাবিঈরও, আর তিনি আবু ইসহাকের নিজের ব্যাখ্যা উদ্ধৃত করেন: কুনতু উসাল্লী খালফা আসহাবি আলিয়্যিন ফাইয়ারফাঊনাল মীম, ওয়া কুনতু উসাল্লী খালফা আসহাবি আবদিল্লাহি ফাইয়াকসিরূনাহা। আমি আলী (রাঃ)-এর সঙ্গীদের পেছনে নামায পড়তাম, তারা মীমে পেশ দিয়ে পড়তেন। আবার আবদুল্লাহর সঙ্গীদের পেছনে নামায পড়তাম, তারা যের দিয়ে পড়তেন। কুরতুবী উপসংহার টানেন: ফাসতা'মালাল কিসাঈ আল-আসারাইন, তাই কিসাঈ দুটি বর্ণনাই কাজে লাগিয়েছেন।"
          },
          {
            "en": "Wa huma lughatani, al-Qurtubi goes on: they are two dialects, tamatha and tamutha, like other verbs read both ways, such as ya'rishun and ya'kifun. Whoever reads with a damma, he says, does so to bring the two dialects together; whoever reads with a kasra does so because it is al-lugha as-sa'ira, the form in common use. In his account, then, the difference lies in the voicing of one vowel within one word, a difference between the speech of two groups of Arabs, and the word means the same either way.",
            "bn": "কুরতুবী আরও বলেন: ওয়া হুমা লুগাতান, এ দুটি দুই আঞ্চলিক রূপ, তামাসা ও তামুসা। যেমন আরও কিছু ক্রিয়া দুইভাবেই পড়া হয়, ইয়া'রিশূন ও ইয়া'কিফূন তার উদাহরণ। তাঁর ভাষায়, যে পেশ দিয়ে পড়ে, সে দুই রূপকে এক জায়গায় আনতে চায়। আর যে যের দিয়ে পড়ে, সে তা করে কারণ এটাই আল-লুগাতুস সাইরা, প্রচলিত রূপ। তাঁর বর্ণনায় পার্থক্যটা তাই একটি শব্দের ভেতরের একটি স্বরের উচ্চারণে, আরবদের দুই দলের ভাষার পার্থক্য। অর্থ দুইভাবেই এক।"
          },
          {
            "en": "At-Tabari takes a position. Wa as-sawab min al-qira'ati fi dhalika ma alayhi qurra' al-amsar, the correct reading here is the one the city readers follow, li-annaha al-lugha al-fasiha, wal-kalam al-mashhur min kalam al-Arab: because it is the eloquent dialect and the well-known speech of the Arabs. That preference is his. Al-Qurtubi, for his part, records the damma readers and al-Kisa'i's alternation without calling them wrong, and calls the kasra the form in common use. Both men agree on which reading is the common one.",
            "bn": "তাবারী একটি অবস্থান নেন: ওয়াস সাওয়াবু মিনাল কিরাআতি ফী যালিকা মা আলাইহি কুররাউল আমসার। অর্থাৎ এখানে সঠিক পাঠ সেটাই, যা শহরের কারীরা অনুসরণ করেন, লিআন্নাহাল লুগাতুল ফাসীহা ওয়াল কালামুল মাশহূর মিন কালামিল আরব: কারণ এটাই বিশুদ্ধ রূপ, আরবদের সুপরিচিত ভাষা। এটা তাবারীর নিজস্ব পছন্দ। কুরতুবী অন্যদিকে পেশ দিয়ে পড়া কারীদের আর কিসাঈর পালাক্রমের কথা উল্লেখ করেন, ভুল বলেন না, শুধু যেরকে প্রচলিত রূপ বলেন। কোন পাঠটি সাধারণ, সে বিষয়ে দুজনেই একমত।"
          }
        ]
      },
      {
        "h": {
          "en": "Silent on Hadith and Occasion",
          "bn": "হাদীস ও প্রেক্ষাপটে নীরব"
        },
        "p": [
          {
            "en": "None of the tafsirs consulted for this verse attaches a hadith to it, so this page quotes none, and none reports an occasion of revelation for it. As-Sa'di quotes the verse together with the refrain, then goes straight on to the cushions and carpets of 55:76 and to how the two pairs of gardens compare. The others are nearly as brief on the meaning: the Muyassar gives it one sentence, and al-Qurtubi and Ibn Kathir point back to where the words first came, in 55:56. A clause explained once was not explained at length again.",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি। তাই এ পাতায় কোনো হাদীস উদ্ধৃত হয়নি, আর কোনোটিতে আয়াতটি নাযিলের প্রেক্ষাপটও বর্ণিত হয়নি। সা'দী এই আয়াত ও প্রশ্নটি একসঙ্গে উদ্ধৃত করেন, তারপর সোজা চলে যান ৫৫:৭৬ আয়াতের তাকিয়া ও গালিচায়, আর দুই জোড়া জান্নাতের তুলনায়। অর্থ নিয়ে বাকিরাও প্রায় ততটাই সংক্ষিপ্ত। মুয়াসসার বলে এক বাক্যে। কুরতুবী আর ইবন কাসীর ফিরিয়ে দেন সেখানে, যেখানে কথাগুলো প্রথম এসেছিল, ৫৫:৫৬ আয়াতে। যে বাক্যের ব্যাখ্যা একবার হয়ে গেছে, তা আবার লম্বা করে বলা হয়নি।"
          },
          {
            "en": "Something else needs saying plainly. The verse describes the women of Paradise, as the text describes them, and it is a promise about the next world. It is not a measure for this world. It licenses no judgement of any living woman by her past, no ranking of a wife, a divorcee or a widow by whether she married before, and no contempt for anyone at all. Whoever turns this verse into a yardstick for people has taken a gift Allah describes for the Hereafter and made it a tool for wounding others here.",
            "bn": "আরেকটি কথা সোজাসুজি বলা দরকার। আয়াতটি জান্নাতের নারীদের বর্ণনা দেয়, ঠিক যেভাবে কুরআন তাদের বর্ণনা করেছে। এটা পরকালের প্রতিশ্রুতি, এ দুনিয়ার মাপকাঠি নয়। কোনো জীবিত নারীকে তার অতীত দিয়ে বিচার করার অনুমতি এ আয়াত দেয় না। আগে বিয়ে হয়েছিল কি না, সেই হিসাবে কোনো স্ত্রী, তালাকপ্রাপ্তা বা বিধবাকে ছোট-বড় করার অনুমতিও দেয় না। কাউকে তুচ্ছ করার অনুমতি তো নয়ই। যে এ আয়াতকে মানুষ মাপার গজ বানায়, সে আল্লাহর বর্ণিত পরকালের এক নিয়ামতকে দুনিয়ায় অন্যকে আঘাত করার হাতিয়ার বানিয়ে ফেলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept Whole, and Keeping Whole",
          "bn": "অক্ষত রাখা, অক্ষত থাকা"
        },
        "p": [
          {
            "en": "Then the refrain comes back at 55:75: so which of the favours of your Lord would you deny? The favour named in this verse is that what the people of Paradise receive is kept for them and given whole. The second pair of gardens is the lower one, yet at this point the surah does not lower its description at all. It repeats, without changing a letter, what it said of the first pair at 55:56. Even below the highest rank, the gift is complete.",
            "bn": "তারপর ৫৫:৭৫ আয়াতে প্রশ্নটি ফিরে আসে: অতএব তোমরা তোমাদের রবের কোন কোন নিয়ামত অস্বীকার করবে? এ আয়াতে যে নিয়ামতের কথা, তা হলো জান্নাতবাসীরা যা পান তা তাদের জন্যই রাখা, আর তা আসে অক্ষত অবস্থায়। দ্বিতীয় দুই জান্নাত নিচের স্তরের। তবু এখানে এসে সূরাটি বর্ণনা একটুও নামায় না। প্রথম জোড়া সম্পর্কে ৫৫:৫৬ আয়াতে যা বলেছিল, একটি হরফও না বদলে তা-ই আবার বলে। সর্বোচ্চ স্তরের নিচেও দান পূর্ণ।"
          },
          {
            "en": "The commentators stop at the meaning and the reading, and this page draws no ruling from the verse. But a reader may still hear a question in it. In this life Allah tells believing men, in 24:30, to lower their gaze and guard their chastity, and in 24:31 tells believing women the same. What is kept whole for the believer there is matched by what the believer is asked to keep whole here. That is a reflection, not a claim that the verse makes one the price of the other.",
            "bn": "তাফসীরকারেরা অর্থ আর পাঠরীতিতেই থেমেছেন, আর এ পাতাও আয়াত থেকে কোনো বিধান বের করছে না। তবু পাঠক এর ভেতরে একটি প্রশ্ন শুনতে পারেন। এ দুনিয়ায় আল্লাহ ২৪:৩০ আয়াতে মুমিন পুরুষদের বলেছেন দৃষ্টি নিচু রাখতে আর লজ্জাস্থান হেফাজত করতে। ২৪:৩১ আয়াতে মুমিন নারীদেরও একই কথা বলেছেন। সেখানে মুমিনের জন্য যা অক্ষত রাখা, তার পাশে আছে এখানে মুমিনকে যা অক্ষত রাখতে বলা হয়েছে। এটা একটি ভাবনা মাত্র। আয়াতটি একটিকে অন্যটির দাম বলে ঘোষণা করছে, এমন দাবি এখানে নেই।"
          },
          {
            "en": "So the verse leaves two things with its reader. The first is gratitude for a promise repeated word for word, as if to say the honour given to the first gardens has not been forgotten in the second. The second is a quiet look at oneself: at the gaze, the private life, the loyalties a person has been trusted with, and at whether they are being guarded or spent. Neither requires a story beyond the six words. The surah has already said them twice, and the refrain asks once more which favour could be denied.",
            "bn": "আয়াতটি তাই পাঠকের কাছে দুটি জিনিস রেখে যায়। প্রথমটি কৃতজ্ঞতা, হুবহু দুবার বলা এক প্রতিশ্রুতির জন্য। যেন বলা হচ্ছে, প্রথম জান্নাতগুলোকে যে সম্মান দেওয়া হয়েছিল, দ্বিতীয়গুলোতে তা ভোলা হয়নি। দ্বিতীয়টি নিজের দিকে এক নীরব দৃষ্টি। নিজের চোখ, একান্ত জীবন, যে আনুগত্যের আমানত আমাকে দেওয়া হয়েছে, সেগুলো আমি আগলে রাখছি, নাকি খরচ করে ফেলছি? এর কোনোটির জন্যই ছয়টি শব্দের বাইরে কোনো কাহিনি লাগে না। সূরাটি কথাগুলো দুবার বলেছে, আর প্রশ্নটি আরেকবার জানতে চায়, কোন নিয়ামত অস্বীকার করা যায়।"
          }
        ]
      }
    ]
  },
  "55:76": {
    "sections": [
      {
        "h": {
          "en": "The Residents of the Second Pair",
          "bn": "দ্বিতীয় জোড়ার বাসিন্দারা"
        },
        "p": [
          {
            "en": "Muttaki'ina 'ala rafrafin khudrin wa-'abqariyyin hisan: reclining on green rafraf and beautiful 'abqari. Six Arabic words, and two of them are the puzzle of the verse. The setting is the second pair of gardens, introduced in 55:62. Since then the surah has described their colour, their springs, their fruit, palms and pomegranates, and then the good and beautiful companions of 55:70 to 55:74. Now, as it did for the first pair, it turns to the people who live there and shows them at ease.",
            "bn": "মুত্তাকিঈনা আলা রফরফিন খুদরিন ওয়া আবকারিয়্যিন হিসান: তারা হেলান দিয়ে থাকবে সবুজ রফরফ আর সুন্দর আবকারীর উপর। আরবিতে মাত্র ছয়টি শব্দ, তার দুটিই এ আয়াতের ধাঁধা। পটভূমি দ্বিতীয় জোড়া বাগান, যার শুরু ৫৫:৬২ আয়াতে। এরপর সূরা একে একে বলেছে সেগুলোর রং, ঝরনা, ফল, খেজুর আর ডালিমের কথা। তারপর ৫৫:৭০ থেকে ৫৫:৭৪ আয়াতে এসেছে উত্তম স্বভাবের সুন্দরী সঙ্গিনীদের প্রসঙ্গ। প্রথম জোড়ার বেলায় যেমন হয়েছিল, এবারও সূরা ফেরে সেখানকার বাসিন্দাদের দিকে, আর তাদের দেখায় নিশ্চিন্ত আরামে।"
          },
          {
            "en": "At-Tabari's paraphrase sets the scene: those whom Allah has honoured with the honour described in these verses enjoy themselves in the two gardens, reclining on green rafraf and beautiful 'abqari. The Muyassar renders the verse plainly: reclining on cushions with green covers and on wondrous furnishings of surpassing workmanship and utmost beauty. What ittika', reclining, means as a posture was discussed under 55:54, where the residents of the first pair recline on beds lined with brocade. This verse adds nothing about the posture. All its new detail lies in what is beneath them.",
            "bn": "তাবারীর ব্যাখ্যায় ছবিটা এমন: এই আয়াতগুলোতে যে সম্মানের কথা এসেছে, আল্লাহ যাদের তা দিয়েছেন, তারা দুই বাগানে সুখে আছে, হেলান দিয়ে আছে সবুজ রফরফ আর সুন্দর আবকারীর উপর। মুয়াসসার পুরো আয়াতটা সহজ কথায় বলে: সবুজ ঢাকনাওয়ালা বালিশে আর অসাধারণ কারুকাজের অপরূপ বিছানায় তারা হেলান দিয়ে থাকবে। ইত্তিকা বা হেলান দেওয়া ঠিক কোন ভঙ্গি, সে আলোচনা হয়েছে ৫৫:৫৪ আয়াতে, যেখানে প্রথম জোড়ার বাসিন্দারা রেশমের আস্তর দেওয়া বিছানায় হেলান দিয়ে আছে। ভঙ্গি নিয়ে এ আয়াত নতুন কিছু বলে না। নতুন যা কিছু, সবই তাদের নিচে বিছানো জিনিস নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Meadows, Coverings or Cushions",
          "bn": "বাগিচা, ঢাকনা নাকি বালিশ"
        },
        "p": [
          {
            "en": "At-Tabari begins with a plain statement: the people of interpretation differed over the meaning of rafraf. He then sets out three positions, each with its chains. The first is that rafraf means riyad al-jannah, the meadows or gardens of Paradise, with rafrafa as its singular. He gives this from Sa'id ibn Jubayr by several routes, one through Shu'bah from Abu Bishr. Ibn Kathir gives the same report through Abu Dawud at-Tayalisi, and al-Baghawi records it from Sa'id ibn Jubayr and says it is also narrated from Ibn Abbas (RA).",
            "bn": "তাবারী শুরুতেই সোজা কথা বলেন: রফরফের অর্থ নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। তারপর তিনি সনদসহ তিনটি মত সাজান। প্রথম মত, রফরফ মানে রিয়াদুল জান্নাহ, জান্নাতের বাগিচা বা উদ্যান। এর একবচন রফরফা। এ মত তিনি সাঈদ ইবন জুবায়র থেকে একাধিক সূত্রে আনেন, তার একটি শু'বা হয়ে আবু বিশর থেকে। ইবন কাসীর একই বর্ণনা আনেন আবু দাউদ তায়ালিসীর সূত্রে। বাগাভী এটি সাঈদ ইবন জুবায়র থেকে উল্লেখ করে বলেন, ইবন আব্বাস (রাঃ) থেকেও এমন বর্ণিত আছে।"
          },
          {
            "en": "The second position is that rafraf means al-mahabis, coverings. At-Tabari gives it from Ibn Abbas (RA) through Ali ibn Abi Talhah, and from Qatadah, ad-Dahhak and Ibn Zayd; one of Qatadah's chains has green mahabis. In another chain Ibn Abbas says the rafraf is the fudul, the extra lengths, of the mahabis and the spreads. A man named Ghazwan, and one Marwan, say the extra lengths of the mahabis; 'Antarah's father says of the beds and the mahabis. Al-Hasan says they are spreads, and the report adds that the people of Madinah say so.",
            "bn": "দ্বিতীয় মত, রফরফ মানে মাহাবিস, অর্থাৎ ঢাকনা বা আবরণ। তাবারী এটি এনেছেন আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে, আর কাতাদা, দাহহাক ও ইবন যায়দ থেকে। কাতাদার একটি সূত্রে আছে সবুজ মাহাবিস। আরেক সূত্রে ইবন আব্বাস বলেন, রফরফ হলো মাহাবিস আর বিছানার ফুদূল, মানে বাড়তি অংশ। গাযওয়ান নামের এক ব্যক্তি আর মারওয়ান বলেন মাহাবিসের বাড়তি অংশ। আনতারার পিতা বলেন বিছানা আর মাহাবিসের বাড়তি অংশ। হাসানের মতে এগুলো বিছানা বা গালিচা। বর্ণনায় এ কথাও আছে যে মদিনার লোকেরাও তা-ই বলে।"
          },
          {
            "en": "The third position is that rafraf means marafiq, cushions to lean on. At-Tabari reports through Qatadah that al-Hasan said: the rafraf are green marafiq. So al-Hasan stands in two camps, and that is how the reports reach us. At-Tabari sets the views side by side and, in the text consulted for this verse, does not say which he prefers. The site's translations take one path: green cushions in English, and green taqiyah, bolsters, in Bengali. That is one of the readings the early scholars held, not the only one.",
            "bn": "তৃতীয় মত, রফরফ মানে মারাফিক, অর্থাৎ ঠেস দেওয়ার বালিশ। তাবারী কাতাদার সূত্রে বর্ণনা করেন, হাসান বলেছেন: রফরফ হলো সবুজ মারাফিক। তাহলে হাসানকে দুই দলেই পাওয়া যায়। বর্ণনাগুলো আমাদের কাছে এভাবেই পৌঁছেছে। তাবারী মতগুলো পাশাপাশি রাখেন। এ আয়াতের যে পাঠ আনা হয়েছে, তাতে তিনি কোনটিকে প্রাধান্য দেন তা বলেন না। এ সাইটের অনুবাদ একটি পথ বেছে নিয়েছে: ইংরেজিতে সবুজ কুশন, বাংলায় সবুজ তাকীয়াহ্। এটি পূর্বসূরিদের একটি মত, একমাত্র মত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Near Neighbours in Meaning",
          "bn": "কাছাকাছি অর্থের সারি"
        },
        "p": [
          {
            "en": "The other commentators widen the list. Ibn Kathir names Mujahid, Ikrimah, al-Hasan, Qatadah and ad-Dahhak for mahabis, and reports al-'Ala' ibn Badr: the rafraf on the couch is like mahabis hanging down. He gives 'Asim al-Jahdari for wasa'id, pillows, and says this is also reported as al-Hasan al-Basri's view. Al-Baghawi has al-Hasan, Muqatil and al-Qurazi for spreads, ad-Dahhak and Qatadah for green majalis, seat coverings, above the beds, Ibn Kaysan for marafiq, and Ibn 'Uyaynah for zarabi, carpets.",
            "bn": "অন্য তাফসীরকারেরা তালিকাটা আরও বড় করেন। ইবন কাসীর মাহাবিসের মতের পক্ষে মুজাহিদ, ইকরিমা, হাসান, কাতাদা ও দাহহাকের নাম দেন। আলা ইবন বদরের কথাও আনেন: খাটের উপর রফরফ ঝুলে থাকা মাহাবিসের মতো। আসিম জাহদারীর মতে রফরফ মানে ওয়াসাইদ, বালিশ, আর ইবন কাসীর বলেন, হাসান বসরী থেকেও এ মত বর্ণিত আছে। বাগাভীর কাছে বিছানার মত হাসান, মুকাতিল ও কুরাযীর। দাহহাক ও কাতাদার মতে এগুলো বিছানার উপরে সবুজ মাজালিস, বসার আসন। ইবন কায়সানের মতে মারাফিক, আর ইবন উয়ায়নার মতে যারাবী, গালিচা।"
          },
          {
            "en": "Al-Qurtubi brings in the scholars of language. Abu 'Ubaydah says it is the border of a garment. Al-Layth says it is a kind of green cloth that is spread out. Some say raised beds; others say the Arabs call any broad cloth a rafraf, and al-Qurtubi quotes a line of the poet Ibn Muqbil to show the usage. Then he gives his judgement on the whole list: these are views close to one another. Apart from the meadows, nearly every gloss describes something of cloth, laid or hung where one reclines.",
            "bn": "কুরতুবী ভাষাবিদদের মত যোগ করেন। আবু উবায়দার মতে রফরফ কাপড়ের কিনারা। লায়সের মতে এক ধরনের সবুজ কাপড়, যা বিছিয়ে দেওয়া হয়। কেউ বলেছেন উঁচু বিছানা। আবার কেউ বলেছেন, আরবরা যেকোনো চওড়া কাপড়কেই রফরফ বলে। এ ব্যবহার দেখাতে কুরতুবী কবি ইবন মুকবিলের একটি পঙ্‌ক্তি উদ্ধৃত করেন। তারপর পুরো তালিকা নিয়ে তাঁর রায়: মতগুলো একটি আরেকটির কাছাকাছি। বাগিচার মতটি বাদ দিলে প্রায় সব ব্যাখ্যাই কাপড়ের কোনো জিনিসের কথা বলে, যা হেলান দেওয়ার জায়গায় বিছানো থাকে বা ঝুলে থাকে।"
          },
          {
            "en": "Al-Qurtubi also traces the root. Rafraf, he says, comes from raffa, said of something that rises; from it comes the rafrafa of a bird beating its wings in the air. The rafraf is also the lower edge of a tent and what hangs from a garment's sides. A view he relays from ath-Tha'labi ties it instead to a plant grown fresh and lush. He quotes the dictionary as-Sihah: green cloth from which mahabis are made. Ma'arif al-Qur'an cites the Qamus for greenish silk used for carpets, pillows and cushions, and the Sihah for patterns of trees and flowers.",
            "bn": "কুরতুবী শব্দটির মূলেও যান। তিনি বলেন, রফরফ এসেছে রাফ্‌ফা থেকে, যা বলা হয় কোনো কিছু উপরে উঠলে। সেখান থেকেই পাখির রফরফা, মানে বাতাসে ডানা ঝাপটানো। তাঁবুর নিচের কিনারা আর জামার পাশ থেকে যা ঝুলে থাকে, তাকেও রফরফ বলে। সা'লাবীর বরাতে তিনি আরেকটি মত আনেন, যা শব্দটিকে যুক্ত করে সতেজ হয়ে ওঠা সবুজ চারাগাছের সঙ্গে। অভিধান আস-সিহাহ থেকে তিনি উদ্ধৃত করেন: রফরফ সবুজ কাপড়, যা দিয়ে মাহাবিস বানানো হয়। মাআরিফুল কুরআন কামূসের বরাতে বলে, এটি সবুজাভ রেশমি কাপড়, যা দিয়ে গালিচা, বালিশ ও কুশন তৈরি হয়। আর সিহাহর বরাতে বলে, তাতে থাকে গাছ ও ফুলের নকশা।"
          }
        ]
      },
      {
        "h": {
          "en": "Carpets, Brocade and Fine Pile",
          "bn": "গালিচা, দীবাজ আর মিহি রোঁয়া"
        },
        "p": [
          {
            "en": "The second word, 'abqari, gathers its own list. Ibn Kathir reports that Ibn Abbas (RA), Qatadah, ad-Dahhak and as-Suddi said it means zarabi, carpets; in one of at-Tabari's chains Ibn Abbas says beautiful zarabi. Sa'id ibn Jubayr said 'itaq az-zarabi, which Ibn Kathir explains as the finest of them, and al-Baghawi gives that wording from Qatadah. Mujahid said dibaj, brocade. Ibn Zayd, in at-Tabari, said tanafis, a kind of rug. Abu al-'Aliyah, in Ibn Kathir and al-Baghawi, said tanafis with a pile, tending to fineness.",
            "bn": "দ্বিতীয় শব্দ আবকারী নিয়েও আলাদা একটা তালিকা আছে। ইবন কাসীর জানান, ইবন আব্বাস (রাঃ), কাতাদা, দাহহাক ও সুদ্দী বলেছেন এর অর্থ যারাবী, গালিচা। তাবারীর এক সূত্রে ইবন আব্বাস বলেন, সুন্দর গালিচা। সাঈদ ইবন জুবায়র বলেছেন ইতাকুয যারাবী, ইবন কাসীরের ব্যাখ্যায় গালিচার সেরাগুলো। বাগাভী এ কথাটি এনেছেন কাতাদা থেকে। মুজাহিদের মতে দীবাজ, মানে রেশমি কিংখাব। তাবারীতে ইবন যায়দের মত তানাফিস, এক ধরনের কার্পেট। ইবন কাসীর ও বাগাভী আবুল আলিয়ার মত আনেন: রোঁয়াওয়ালা তানাফিস, যার রোঁয়া মিহি।"
          },
          {
            "en": "At-Tabari's text, straight after al-Hasan's words on rafraf, says that 'abqari is the thick tanafis, a plural whose singular is 'abqariyya, and that it has been mentioned that the Arabs call every kind of spread 'abqari. Then comes the line: the people of interpretation said something like what we have said. Mujahid's brocade follows as the other view. Al-Baghawi defines it as zarabi and thick tanafis; al-Qurtubi gives the thick tanafis from al-Farra'. Ma'arif al-Qur'an keeps it broad: every fine, beautiful fabric, with hisan, beautiful, describing it.",
            "bn": "তাবারীর পাঠে রফরফ নিয়ে হাসানের কথার ঠিক পরেই আছে: আবকারী হলো পুরু তানাফিস। শব্দটি বহুবচন, একবচন আবকারিয়্যা। সেখানে আরও আছে, বলা হয় আরবরা সব ধরনের বিছানাকেই আবকারী বলে। এরপর আসে এই বাক্য: আমরা যা বলেছি, তাফসীরকারেরাও তার কাছাকাছি কথা বলেছেন। তারপর ভিন্ন মত হিসেবে আসে মুজাহিদের দীবাজ। বাগাভীর সংজ্ঞায় এটি গালিচা আর পুরু তানাফিস। কুরতুবী পুরু তানাফিসের মতটি আনেন ফাররা থেকে। মাআরিফুল কুরআন অর্থটা খোলা রাখে: যেকোনো মিহি, সুন্দর কাপড়। আর হিসান, অর্থাৎ সুন্দর, শব্দটি তারই গুণ বলে।"
          },
          {
            "en": "Some reports keep a sense of the unknown. Al-Hasan al-Basri, asked about the phrase, said: they are the spreads of the people of Paradise, la aba lakum, an Arabic cry of urging, so seek them. Another report from him says marafiq. Zayd ibn Aslam said: red, yellow and green. Al-'Ala' ibn Zayd, asked about 'abqari, said: the spreads are lower than that. And Abu Hazra Ya'qub ibn Mujahid said it is among the garments of the people of Paradise, which nobody knows. All of these come from Ibn Kathir.",
            "bn": "কিছু বর্ণনায় অজানার একটা ছোঁয়া থেকে যায়। হাসান বসরীকে এ শব্দ নিয়ে জিজ্ঞেস করা হলে তিনি বলেন: এগুলো জান্নাতবাসীদের বিছানা, লা আবা লাকুম, অতএব এগুলো পাওয়ার চেষ্টা করো। লা আবা লাকুম আরবদের এক ধরনের তাগিদের ডাক। তাঁর থেকে আরেক বর্ণনায় আছে মারাফিক। যায়দ ইবন আসলাম বলেন: লাল, হলুদ আর সবুজ। আলা ইবন যায়দকে আবকারী সম্পর্কে জিজ্ঞেস করা হলে তিনি বলেন: বিছানা তো এর চেয়ে নিচু জিনিস। আর আবু হাযরা ইয়াকুব ইবন মুজাহিদ বলেন, এটি জান্নাতবাসীদের এমন কাপড়, যা কেউ চেনে না। এসব বর্ণনা ইবন কাসীরের।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Arabs Used Abqari",
          "bn": "আরবদের মুখে আবকারী"
        },
        "p": [
          {
            "en": "Why this word? The lexical notes explain how the Arabs used it. Al-Qutaybi said every embroidered garment is 'abqari among the Arabs; Abu 'Ubaydah, that it is attributed to a land where embroidery was made. Al-Qurtubi adds, under it is said, that 'Abqar was a village in the region of Yemen where patterned spreads were woven. He reports Ibn al-Anbari: 'Abqar was originally a village inhabited by jinn, to which everything excellent was attributed; and al-Jawhari: a place that the Arabs claim, taz'umu, is of the land of the jinn.",
            "bn": "এই শব্দটিই কেন? ভাষার আলোচনাগুলো জানায়, আরবরা শব্দটি কীভাবে ব্যবহার করত। কুতায়বী বলেন, আরবদের কাছে যেকোনো নকশাদার কাপড়ই আবকারী। আবু উবায়দার মতে শব্দটি এমন এক ভূমির দিকে সম্পর্কিত, যেখানে নকশার কাজ হতো। কুরতুবী 'বলা হয়' বলে যোগ করেন, আবকার ছিল ইয়ামানের দিকে একটি গ্রাম, যেখানে নকশাদার বিছানা বোনা হতো। তিনি ইবনুল আনবারীর কথা আনেন: মূলে আবকার ছিল জিনদের বসতির এক গ্রাম, সব অসাধারণ জিনিসকে তার দিকে সম্পর্কিত করা হতো। আর জাওহারীর কথা: আবকার এমন এক জায়গা, যাকে আরবরা জিনদের এলাকা বলে ধারণা করত।"
          },
          {
            "en": "Then, al-Qurtubi says, they attributed to it anything whose skill, fine work and strength amazed them. The sources report this as the Arabs' belief and manner of speech, not as a fact about jinn or geography, and it is given here the same way. Al-Khalil widens it: whatever is grand and excellent, in people or things, the Arabs call 'abqari. Al-Qurtubi's conclusion is that Allah addressed them with what they were familiar with. And he asks: if the Creator of every pattern calls them beautiful, what do you imagine those carpets to be?",
            "bn": "কুরতুবী বলেন, এরপর যে জিনিসের দক্ষতা, সূক্ষ্ম কারিগরি আর শক্তি দেখে তারা অবাক হতো, সেটাকেই তারা আবকারের সঙ্গে জুড়ে দিত। উৎসগুলোতে এটা এসেছে আরবদের বিশ্বাস আর কথার ধরন হিসেবে, জিন বা ভূগোল সম্পর্কে কোনো তথ্য হিসেবে নয়। এখানেও কথাটা সেভাবেই রাখা হলো। খলীল অর্থটা আরও ব্যাপক করেন: মানুষ হোক বা জিনিস, যা কিছু মহৎ আর উৎকৃষ্ট, আরবরা তাকে আবকারী বলে। কুরতুবীর সিদ্ধান্ত, আল্লাহ তাদের সঙ্গে কথা বলেছেন তাদের চেনা ভাষায়। তারপর তিনি প্রশ্ন রাখেন: সব নকশার স্রষ্টা নিজেই যখন এগুলোকে সুন্দর বলছেন, ভেবে দেখুন তো, সেই গালিচাগুলো তবে কেমন হবে?"
          }
        ]
      },
      {
        "h": {
          "en": "The Word in a Prophetic Dream",
          "bn": "নবীজির ﷺ স্বপ্নে শব্দটি"
        },
        "p": [
          {
            "en": "Ibn Kathir, al-Baghawi and al-Qurtubi all cite, after al-Khalil, the Prophet's words about Umar (RA): I have not seen an 'abqari doing his work as he did it. The full hadith is in Sahih al-Bukhari, number 3682, from Abdullah ibn Umar (RA). It is not attached to this verse; it shows how the word was used. Al-Bukhari's text also adds Ibn Jubayr's gloss, al-'abqari is the finest of carpets, and Yahya's, that zarabi are tanafis with a fine pile. Hadith and tafsir meet on one word.",
            "bn": "ইবন কাসীর, বাগাভী ও কুরতুবী তিনজনই খলীলের কথার পর উমর (রাঃ) সম্পর্কে নবীজি ﷺ-এর বাণীটি আনেন: তাঁর মতো করে কাজটা করতে পারে, এমন কোনো আবকারী আমি দেখিনি। পূর্ণ হাদিসটি আবদুল্লাহ ইবন উমর (রাঃ) থেকে সহীহ বুখারীতে আছে, নম্বর ৩৬৮২। হাদিসটি এ আয়াতের সঙ্গে যুক্ত নয়; শব্দটা তখন কীভাবে বলা হতো, শুধু সেটুকুই দেখায়। একই জায়গায় বুখারীর পাঠে ইবন জুবায়রের ব্যাখ্যাও আছে: আবকারী মানে সেরা গালিচা। আর ইয়াহইয়ার কথা: যারাবী হলো মিহি রোঁয়াওয়ালা তানাফিস। হাদিস আর তাফসীর এখানে একই শব্দে এসে মেলে।"
          },
          {
            "en": "The Darussalam English reads: \"In a dream I saw myself drawing water from a well with a bucket. Abu Bakr came and drew a bucket or two weakly. May Allah forgive him. Then 'Umar bin Al-Khattab came and the bucket turned into a very large one in his hands. I had never seen such a mighty person as he in doing such hard work till all the people drank to their satisfaction and watered their camels that knelt down there.\" The Arabic behind such a mighty person is 'abqari.",
            "bn": "দারুসসালামের ইংরেজি অনুবাদে হাদিসটি এরকম: স্বপ্নে দেখলাম, আমি একটা কূপ থেকে বালতি দিয়ে পানি তুলছি। আবু বকর এসে দুর্বলভাবে এক-দুই বালতি তুললেন। আল্লাহ তাঁকে ক্ষমা করুন। তারপর এলেন উমর ইবনুল খাত্তাব, আর তাঁর হাতে বালতিটা বিশাল বড় হয়ে গেল। এমন কঠিন কাজ তাঁর মতো করে করতে পারে, এমন শক্তিমান কাউকে আমি দেখিনি। শেষে সব মানুষ তৃপ্ত হয়ে পান করল, আর উটগুলোকে পানি খাইয়ে সেখানে বসিয়ে রাখল। এখানে যাকে শক্তিমান বলা হলো, আরবিতে সে শব্দটি আবকারী।"
          }
        ]
      },
      {
        "h": {
          "en": "Rafarif, Abaqiri: Rare Readings",
          "bn": "রাফারিফ ও আবাকিরী: বিরল পাঠ"
        },
        "p": [
          {
            "en": "No sound hadith is attached to 55:76 itself in the commentaries consulted. At-Tabari mentions a report from the Prophet ﷺ that the words were read rafarifa khudrin wa-'abaqiriyya, with an alif in both, and calls it not preserved and not sound in its chain. He notes that the reciters of every city read both words without the alif. He reports that Zuhayr al-Furqubi read both with the alif, and judges that rafarif could carry a correct sense, while 'abaqiri has none according to the grammarians of Arabic.",
            "bn": "যেসব তাফসীর দেখা হয়েছে, তাতে ৫৫:৭৬ আয়াতের সঙ্গে সরাসরি যুক্ত কোনো সহীহ হাদিস নেই। তাবারী নবীজি ﷺ থেকে একটি বর্ণনার কথা বলেন, যাতে শব্দ দুটি আলিফসহ পড়া হয়েছে: রাফারিফা খুদরিন ওয়া আবাকিরিয়্যা। তিনি বলেন, বর্ণনাটি সংরক্ষিত নয়, সনদও সহীহ নয়। সব শহরের কারীরা দুটি শব্দই আলিফ ছাড়া পড়েন। তাবারী জানান, যুহায়র ফুরকুবী দুটিই আলিফসহ পড়তেন। তাঁর বিচারে রাফারিফ পাঠের একটা শুদ্ধ অর্থ হতে পারে, কিন্তু আরবি ব্যাকরণবিদদের মতে আবাকিরী পাঠের কোনো শুদ্ধ অর্থ নেই।"
          },
          {
            "en": "Al-Qurtubi reports that Uthman (RA), al-Jahdari, al-Hasan and others read rafarif, a plural, and likewise 'abaqiri. Further on he says that some read 'abaqiri and calls it a mistake, because a word formed by attribution is not pluralised on that pattern; Qutrub disagreed, comparing it to kursi and karasi. Al-Qurtubi also mentions, through ath-Tha'labi, a report from one Abu Bakr that the Prophet ﷺ recited rafarifa khudrin wa-'abaqira hisan, and attaches no grading to it. The reading of the cities stands as recited.",
            "bn": "কুরতুবী জানান, উসমান (রাঃ), জাহদারী, হাসান ও আরও কয়েকজন বহুবচনে রাফারিফ পড়েছেন, আবাকিরীও তেমনি। কিছু পরে তিনি বলেন, কেউ কেউ আবাকিরী পড়েছেন, আর তিনি একে ভুল বলেন। কারণ, সম্বন্ধবাচক শব্দের বহুবচন এই ছাঁচে হয় না। কুতরুব এ মত মানেননি; তাঁর উদাহরণ কুরসী থেকে কারাসী। কুরতুবী সা'লাবীর সূত্রে আবু বকর নামের এক ব্যক্তির একটি বর্ণনাও আনেন: নবীজি ﷺ পড়েছেন রাফারিফা খুদরিন ওয়া আবাকিরা হিসান। এর মান সম্পর্কে তিনি কিছু বলেন না। তিলাওয়াতে চালু আছে শহরগুলোর পাঠই।"
          }
        ]
      },
      {
        "h": {
          "en": "Lower Pair, Still Beyond Telling",
          "bn": "নিচের জোড়াও বর্ণনার অতীত"
        },
        "p": [
          {
            "en": "Ibn Kathir closes his comment on this verse with a comparison he draws himself. However rafraf and 'abqari are explained, he says, the furnishings of the first two gardens are higher, for there Allah said reclining on beds whose linings are of istabraq, 55:54, praising the linings and leaving the outer faces unsaid. He adds that the first pair ends with is the reward of ihsan anything but ihsan, 55:60, which names its people as people of ihsan, and he asks Allah to make us among the people of the first pair.",
            "bn": "এ আয়াতের আলোচনা ইবন কাসীর শেষ করেন নিজের একটা তুলনা দিয়ে। তিনি বলেন, রফরফ আর আবকারীর ব্যাখ্যা যা-ই হোক, প্রথম দুই বাগানের বিছানার মর্যাদা বেশি। কারণ সেখানে আল্লাহ বলেছেন, তারা হেলান দেবে এমন বিছানায়, যার আস্তর ইস্তাবরাকের (৫৫:৫৪)। আল্লাহ আস্তরের প্রশংসা করেছেন, উপরের দিকের কথা আর বলেননি। তিনি আরও বলেন, প্রথম জোড়ার বর্ণনা শেষ হয়েছে ৫৫:৬০ আয়াতে: ইহসানের প্রতিদান ইহসান ছাড়া আর কী? এ আয়াত সেখানকার বাসিন্দাদের ইহসানের লোক বলে পরিচয় দেয়। তারপর তিনি দোয়া করেন, আল্লাহ যেন আমাদের প্রথম জোড়ার বাসিন্দা বানান।"
          },
          {
            "en": "As-Sa'di also sets the two verses side by side, with the companions of each pair, and says the difference between them is known. He holds the first pair for the near ones, the prophets, the truthful and the elect, and the second for believers in general. Yet he insists that each of these gardens holds what no eye has seen, no ear has heard and no heart has imagined, and that each resident sees nobody better off than himself. The refrain of 55:77 follows, asking once more which of these favours could be denied.",
            "bn": "সা'দীও দুই আয়াত পাশাপাশি রাখেন, সঙ্গে দুই জোড়ার সঙ্গিনীদের কথাও, আর বলেন: দুইয়ের পার্থক্য তো জানা কথা। তাঁর মতে প্রথম জোড়া আল্লাহর নৈকট্যপ্রাপ্তদের জন্য: নবী, সিদ্দীক আর বিশেষ নেক বান্দারা। দ্বিতীয় জোড়া সাধারণ মুমিনদের জন্য। তবু তিনি জোর দিয়ে বলেন, এর প্রতিটি বাগানেই আছে এমন কিছু, যা কোনো চোখ দেখেনি, কোনো কান শোনেনি, কোনো মানুষের মনে কল্পনাও আসেনি। আর সেখানকার প্রত্যেকেই ভাববে, তার চেয়ে ভালো অবস্থায় কেউ নেই। তারপর আসে ৫৫:৭৭ আয়াতের সেই প্রশ্ন: তোমাদের রবের কোন কোন নি'মাতকে অস্বীকার করবে?"
          }
        ]
      }
    ]
  },
  "55:78": {
    "sections": [
      {
        "h": {
          "en": "Six Words to Close Ar-Rahman",
          "bn": "ছয় শব্দে আর-রাহমানের ইতি"
        },
        "p": [
          {
            "en": "Tabaraka smu rabbika dhi l-jalali wa l-ikram: blessed is the name of your Lord, Owner of Majesty and Honour. In Arabic it is six words, and it is the last verse of Surat ar-Rahman. It comes straight after the refrain at 55:77, which closes the description of the second pair of gardens, with their residents reclining on green cushions and fine carpets in 55:76. The surah has asked its question, which of the favours of your Lord would you deny, for the last time. What follows is not another question but praise.",
            "bn": "তাবারাকাসমু রাব্বিকা যিল জালালি ওয়াল ইকরাম: মহিমা ও সম্মানের অধিকারী আপনার রবের নাম বরকতময়। আরবিতে মাত্র ছয়টি শব্দ, আর এটিই সূরা আর-রাহমানের শেষ আয়াত। ঠিক আগে ৫৫:৭৭-এর ধুয়া, যেখানে দ্বিতীয় জোড়া বাগানের বর্ণনা শেষ হয়েছে। ৫৫:৭৬-এ সেখানকার বাসিন্দারা সবুজ তাকিয়া আর সুন্দর গালিচায় হেলান দিয়ে আছে। তোমাদের রবের কোন নিয়ামত অস্বীকার করবে, এই প্রশ্ন সূরাটি শেষবারের মতো করে ফেলেছে। এরপর আর প্রশ্ন আসে না। আসে প্রশংসা।"
          },
          {
            "en": "As-Sa'di marks the turn in a single clause: when He had mentioned the breadth of His bounty and His kindness, He said, blessed is the name of your Lord. He reads the verse as a response to all that came before it. At-Tabari, Ibn Kathir and as-Sa'di each end their comment here by noting that the commentary on the surah is complete, and Ma'arif al-Qur'an calls the verse a synopsis, appended in conclusion to a surah replete with Allah's blessings and His favours upon man.",
            "bn": "সা'দী মোড়টা ধরিয়ে দেন এক বাক্যে: নিজের অনুগ্রহ আর দয়ার বিশালতার কথা বলার পর তিনি বললেন, আপনার রবের নাম বরকতময়। অর্থাৎ আয়াতটিকে তিনি পড়েন আগের সব বর্ণনার জবাব হিসেবে। তাবারী, ইবন কাসীর আর সা'দী তিনজনই এখানে নিজের আলোচনা শেষ করেন এ কথা বলে যে সূরার তাফসীর সম্পন্ন হলো। মাআরিফুল কুরআন আয়াতটিকে বলে পুরো সূরার সারকথা। গোটা সূরা ভরে আছে মানুষের প্রতি আল্লাহর নিয়ামত আর অনুগ্রহের কথায়, আর শেষে এ আয়াত জুড়ে দেওয়া হয়েছে তার সারাংশ হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Tabaraka, Blessing Made Abundant",
          "bn": "তাবারাকা: উপচে পড়া বরকত"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the form first: tabaraka is the tafa'ul pattern of baraka, blessing. The two shorter commentaries unpack what the form carries. Al-Muyassar: the blessing of your Lord's name has multiplied, and its good has abounded. As-Sa'di uses nearly the same words: it has grown great, and its good has abounded. Both read the verb as a description of the name as it already is, a blessing that is vast and keeps increasing, rather than as a prayer that it be blessed.",
            "bn": "কুরতুবী আগে শব্দের গড়নটা বলেন: তাবারাকা হলো বারাকা, অর্থাৎ বরকত থেকে তাফাউল ওজনের রূপ। ছোট দুটি তাফসীর খুলে বলে এই গড়নে কী আছে। মুয়াসসার বলে: আপনার রবের নামের বরকত বহুগুণ হয়েছে, তাঁর কল্যাণ প্রচুর হয়েছে। সা'দীর ভাষাও প্রায় এক: তা মহান হয়েছে, আর তাঁর কল্যাণ অঢেল। দুজনের কাছেই ক্রিয়াটি নামের বর্তমান অবস্থার বর্ণনা। বরকত সেখানে আগে থেকেই বিশাল, আর বেড়েই চলেছে। এটা নামের জন্য বরকতের দোয়া নয়।"
          },
          {
            "en": "At-Tabari takes the word ism, name, in a direction of his own. Blessed is the name of your Lord, he paraphrases, means blessed is the dhikr of your Lord, the mention of Him, and he adds a vocative, O Muhammad, to show who is addressed. On that reading the praise reaches the mention of Allah as well as the name itself. Ma'arif al-Qur'an renders the verb in English as glorious and asks what can be said about the Pure Being, when even His Name is glorious.",
            "bn": "ইসম, অর্থাৎ নাম শব্দটিকে তাবারী নিয়ে যান নিজের পথে। তাঁর ব্যাখ্যায়, আপনার রবের নাম বরকতময় মানে আপনার রবের জিকির বরকতময়, অর্থাৎ তাঁর উল্লেখ। সঙ্গে তিনি সম্বোধন জুড়ে দেন, হে মুহাম্মাদ, যাতে বোঝা যায় কাকে বলা হচ্ছে। এ পাঠে প্রশংসা শুধু নামে থামে না, আল্লাহর উল্লেখ পর্যন্ত পৌঁছে যায়। মাআরিফুল কুরআন ইংরেজিতে ক্রিয়াটির অর্থ করেছে মহিমাময়। তার প্রশ্ন: সেই পবিত্র সত্তার ব্যাপারে আর কী বলা যায়, যাঁর নামটিই এত মহিমাময়?"
          },
          {
            "en": "Ma'arif adds a sentence that ties the verse to the whole surah: all divine boons and bounties subsist by virtue of His Name. The surah has been a long list of those boons, and the last verse names where they come from. The singular rabbika, your Lord, where the refrain says rabbikuma, your Lord addressed to two, was taken up in this collection at 55:26 and 55:27, where the same word appears, and is not retold here.",
            "bn": "মাআরিফ আরেকটি বাক্য যোগ করে, যা আয়াতটিকে গোটা সূরার সঙ্গে বেঁধে দেয়: আল্লাহর সব নিয়ামত আর দান টিকে আছে তাঁর নামের বরকতেই। সূরাটি এতক্ষণ সেই নিয়ামতেরই দীর্ঘ তালিকা দিয়েছে। শেষ আয়াত বলে দিল সেগুলোর উৎস কোথায়। ধুয়ায় আছে রাব্বিকুমা, দুজনকে সম্বোধন করে তোমাদের রব। এখানে একবচনে রাব্বিকা, আপনার রব। এই শব্দ ৫৫:২৬ ও ৫৫:২৭ আয়াতেও এসেছে, আর সেখানকার প্রবন্ধে বিষয়টি আলোচিত হয়েছে, তাই এখানে আর নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Name That Began It",
          "bn": "যে নামে সূরার শুরু"
        },
        "p": [
          {
            "en": "Which name is meant? Al-Qurtubi offers an answer, introduced with ka-annahu, as though: He means the name with which He opened the surah, ar-Rahman. He then retraces the surah in a sentence. Having opened with that name, Allah described the creation of humans and jinn, the creation of the heavens and the earth and His making of them, that every day He is about some matter, and His management of His creatures; then the Day of Resurrection and its terrors, the description of the Fire, and last of all the gardens.",
            "bn": "কোন নামের কথা বলা হচ্ছে? কুরতুবী একটি উত্তর দেন, তবে শুরু করেন কাআন্নাহু দিয়ে, অর্থাৎ যেন। তাঁর মতে উদ্দেশ্য সেই নাম, যা দিয়ে সূরাটি শুরু হয়েছিল: আর-রাহমান। তারপর এক বাক্যে তিনি গোটা সূরাটা আবার ঘুরে আসেন। এই নাম দিয়ে শুরু করে আল্লাহ বর্ণনা দিলেন মানুষ ও জিনের সৃষ্টির, আসমান-জমিনের সৃষ্টি ও নির্মাণের। বললেন, তিনি প্রতিদিন কোনো না কোনো কাজে আছেন, আর সৃষ্টিকে তিনি কীভাবে পরিচালনা করেন। তারপর কিয়ামত ও তার বিভীষিকা, জাহান্নামের বর্ণনা, আর সবশেষে জান্নাতের বাগান।"
          },
          {
            "en": "Then, al-Qurtubi says, at the end of the surah He said: blessed is the name of your Lord, meaning this name with which He opened it. It is as if He were teaching them that all of this came out for them from His mercy: from My mercy I created you, and created for you the sky and the earth, the creation and the creatures, the Garden and the Fire; all of this is yours from the name ar-Rahman. So He praised His name. What 55:1 opens, on al-Qurtubi's reading, 55:78 seals.",
            "bn": "তারপর, কুরতুবী বলেন, সূরার শেষে তিনি বললেন: আপনার রবের নাম বরকতময়, অর্থাৎ সেই নাম, যা দিয়ে সূরা শুরু হয়েছিল। যেন তিনি তাদের শেখাচ্ছেন, এসবই তোমাদের জন্য এসেছে আমার রহমত থেকে। আমার রহমত থেকেই তোমাদের সৃষ্টি করেছি। তোমাদের জন্য সৃষ্টি করেছি আসমান ও জমিন, সৃষ্টিজগৎ ও সৃষ্টিকুল, জান্নাত ও জাহান্নাম। এর সবই তোমাদের জন্য, আর-রাহমান নাম থেকে। তাই তিনি নিজের নামের প্রশংসা করলেন। কুরতুবীর এই পাঠে ৫৫:১ যা খুলেছিল, ৫৫:৭৮ তাতে মোহর মেরে দিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Dhu or Dhi: Name or Lord",
          "bn": "যু না যী: নাম নাকি রব"
        },
        "p": [
          {
            "en": "One letter changes what the title describes. Al-Qurtubi records that 'Amir, as his text gives the name, read dhu l-jalal with a waw, in the nominative, making it a description of the name itself. The rest of the readers, he says, read dhi l-jalal, in the genitive, and made dhi a description of rabbika: blessed is the name of your Lord, the Owner of Majesty. Al-Baghawi attributes the dhu reading to the people of Sham, and adds that it is written that way in their copies of the mushaf, applied to the name.",
            "bn": "একটিমাত্র হরফ বদলে দেয় উপাধিটি কার বর্ণনা। কুরতুবী জানান, আমির (তাঁর লেখায় নামটি এভাবেই আছে) পড়েছেন যুল জালাল, ওয়াও দিয়ে, পেশ দিয়ে। তাতে বিশেষণটি গিয়ে বসে নামের উপর। বাকি কারীরা, তিনি বলেন, পড়েছেন যিল জালাল, যের দিয়ে। তাঁরা যী শব্দটিকে রাব্বিকা, অর্থাৎ আপনার রবের বিশেষণ করেছেন: মহিমার অধিকারী আপনার রবের নাম বরকতময়। বাগাভী যু দেওয়া কিরাতটি শামের অধিবাসীদের বলে উল্লেখ করেন। তিনি যোগ করেন, তাদের মুসহাফেও এভাবেই লেখা আছে, নামের বিশেষণ হিসেবে।"
          },
          {
            "en": "Al-Qurtubi draws a creedal point from the nominative reading: it strengthens, he says, the view that the name is the named, that the ism is the musamma. If majesty and honour are said of the name, the name is spoken of as He Himself is spoken of. This is al-Qurtubi's inference, and some theologians have taken other positions on the question of name and named; this article reports his use of the reading and settles nothing. On either reading the praise rests on Allah, whether the title attaches to His name or to Him.",
            "bn": "পেশ দেওয়া পাঠ থেকে কুরতুবী আকিদার একটি কথা টানেন। তাঁর মতে, এ পাঠ এই মতকে জোরালো করে যে নাম আর নামধারী অভিন্ন, ইসমই মুসাম্মা। মহিমা ও সম্মান যদি নামের বিশেষণ হয়, তবে নামের কথা বলা হচ্ছে ঠিক তাঁর মতো করেই। এটা কুরতুবীর নিজের অনুমান। নাম ও নামধারীর প্রশ্নে কোনো কোনো ধর্মতাত্ত্বিক ভিন্ন অবস্থান নিয়েছেন। এ প্রবন্ধ শুধু জানাচ্ছে তিনি কিরাতটিকে কীভাবে কাজে লাগিয়েছেন, কোনো মীমাংসা করছে না। যে পাঠই ধরা হোক, প্রশংসা গিয়ে পৌঁছায় আল্লাহরই কাছে, উপাধি তাঁর নামের হোক বা তাঁর নিজের।"
          },
          {
            "en": "He then sets this verse beside 55:27, where the title first appears. There, he says, the readers did not differ in giving the description in the nominative to the Face, and that shows the Face of Allah is meant, which the believers will meet when they look upon Him, rejoicing at the goodness of the reward, the beauty of the meeting and the goodness of the gift. The article on 55:26 and 55:27 noted that its commentaries did not remark on the dhi of 55:78. Here al-Qurtubi makes the pairing himself.",
            "bn": "এরপর তিনি এ আয়াতকে পাশে রাখেন ৫৫:২৭-এর, যেখানে উপাধিটি প্রথম এসেছে। তিনি বলেন, সেখানে বিশেষণটিকে পেশ দিয়ে ওয়াজহ, অর্থাৎ চেহারার সঙ্গে যুক্ত করায় কারীদের মধ্যে কোনো মতভেদ হয়নি। এতে বোঝা যায়, সেখানে উদ্দেশ্য আল্লাহর সেই চেহারা, যার দিকে তাকিয়ে মুমিনরা তাঁর সাক্ষাৎ পাবে। তারা খুশি হবে উত্তম প্রতিদান, সুন্দর সাক্ষাৎ আর উত্তম দানে। ৫৫:২৬ ও ৫৫:২৭ আয়াতের প্রবন্ধে বলা হয়েছিল, সেখানকার তাফসীরগুলো ৫৫:৭৮-এর যী নিয়ে কিছু বলেনি। এখানে কুরতুবী নিজেই দুটিকে মিলিয়ে দেখিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Great in Himself, Generous in Acts",
          "bn": "সত্তায় মহান, কাজে দানশীল"
        },
        "p": [
          {
            "en": "The meanings of jalal and ikram were set out at 55:26 and 55:27, and the commentaries here add a few new turns of phrase rather than a new account. Ibn 'Abbas (RA), quoted by both at-Tabari and Ibn Kathir, gives greatness and grandeur, al-'azama wal-kibriya'. Al-Qurtubi compresses the pair into four Arabic words: jalil fi dhatihi, karim fi af'alihi, majestic in His essence and generous in His acts. On that gloss, majesty describes who He is, and honour describes what He does.",
            "bn": "জালাল আর ইকরামের অর্থ ৫৫:২৬ ও ৫৫:২৭ আয়াতের আলোচনায় এসে গেছে। এখানকার তাফসীরগুলো নতুন ব্যাখ্যা দেয় না, দেয় কয়েকটি নতুন শব্দবন্ধ। তাবারী ও ইবন কাসীর দুজনেই ইবন আব্বাস (রাঃ)-এর কথা উদ্ধৃত করেন: শ্রেষ্ঠত্ব ও গৌরবের অধিকারী, আল-আজামা ওয়াল কিবরিয়া। কুরতুবী পুরো জোড়াটাকে চারটি শব্দে বেঁধে দেন: জালীলুন ফী যাতিহী, কারীমুন ফী আফআলিহী। সত্তায় তিনি মহান, কাজে তিনি দানশীল। এ ব্যাখ্যায় মহিমা বলে তিনি কে, আর সম্মান বলে তিনি কী করেন।"
          },
          {
            "en": "On ikram the commentaries face two directions. At-Tabari reads it as the honour that is His from all His creation: every creature honours Him. Al-Muyassar and as-Sa'di read it the other way, as His honouring of His awliya', set beside a dazzling majesty and a perfect glory. The difference is real. On the first, honour rises from the creatures to Him; on the second, it comes down from Him to those who are close to Him. The commentators state their readings without weighing them, and this article leaves both standing.",
            "bn": "ইকরাম নিয়ে তাফসীরগুলো দুই দিকে তাকায়। তাবারীর কাছে এর অর্থ সেই সম্মান, যা তাঁর প্রাপ্য গোটা সৃষ্টির কাছ থেকে: প্রতিটি সৃষ্টি তাঁকেই সম্মান করে। মুয়াসসার আর সা'দী পড়েন উল্টো দিক থেকে। তাঁদের কাছে ইকরাম মানে তাঁর আওলিয়াকে তিনি যে সম্মান দেন, আর তার পাশে আছে তাঁর উজ্জ্বল মহিমা ও পূর্ণ গৌরব। পার্থক্যটা সত্যিকারের। এক পাঠে সম্মান সৃষ্টির কাছ থেকে উঠে যায় তাঁর দিকে। অন্য পাঠে তা নেমে আসে তাঁর কাছ থেকে তাঁর প্রিয়জনদের দিকে। তাফসীরকারেরা কোনোটিকে প্রাধান্য দেননি, এ প্রবন্ধও দুটিকেই রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Revered and Never Defied",
          "bn": "সমীহের যোগ্য, নাফরমানির নয়"
        },
        "p": [
          {
            "en": "Ibn Kathir explains the title as a set of claims on whoever hears it. He is worthy, he says, to be revered and so not disobeyed, to be honoured and so worshipped, to be thanked and not denied, and to be remembered and not forgotten. Each pair turns a word about Allah into something asked of the listener: majesty into obedience, honour into worship, and the blessing of His name into thanks and remembrance. The surah's last verse hands back to its hearers, as a duty, the question its refrain kept asking.",
            "bn": "ইবন কাসীর উপাধিটিকে ব্যাখ্যা করেন শ্রোতার উপর কয়েকটি দাবি হিসেবে। তিনি বলেন, আল্লাহ এর যোগ্য যে তাঁকে সমীহ করা হবে, তাই তাঁর নাফরমানি হবে না। তাঁকে সম্মান করা হবে, তাই তাঁর ইবাদত হবে। তাঁর শোকর করা হবে, অকৃতজ্ঞতা নয়। তাঁকে স্মরণ করা হবে, ভুলে যাওয়া নয়। প্রতিটি জোড়া আল্লাহ সম্পর্কে একটি কথাকে শ্রোতার কাছে এক দাবিতে পরিণত করে। মহিমা চায় আনুগত্য, সম্মান চায় ইবাদত, আর নামের বরকত চায় শোকর ও জিকির। ধুয়া বারবার যে প্রশ্ন করেছে, শেষ আয়াত সেটাই কর্তব্য হিসেবে শ্রোতার হাতে ফিরিয়ে দেয়।"
          },
          {
            "en": "Ibn Kathir then adds, as another hadith and without naming a collection, words about honouring people as part of revering Allah. The report is in the Sunan of Abu Dawud, number 4843, from Abu Musa al-Ash'ari: \"The Prophet (ﷺ) said: Glorifying Allah involves showing honour to a grey-haired Muslim and to one who can expound the Qur'an, but not to one who acts extravagantly regarding it, or turns away from it, and showing honour to a just ruler.\" Abu Dawud gives no grading on it. Ibn Kathir's wording is close, but has the ruler without the word just. The report is general and is not attached to this verse.",
            "bn": "এরপর ইবন কাসীর 'আরেক হাদিসে' বলে, কোনো সংকলনের নাম না নিয়ে, এমন কিছু কথা আনেন যেখানে মানুষকে সম্মান করা আল্লাহকে সমীহ করারই অংশ। বর্ণনাটি আছে সুনানে আবু দাউদে, ৪৮৪৩ নম্বরে, আবু মূসা আশআরী (রাঃ) থেকে। রাসূলুল্লাহ ﷺ বলেছেন: \"আল্লাহকে সমীহ করার মধ্যেই আছে পাকা চুলের মুসলিমকে সম্মান করা, আর কুরআনের বাহককে, যে তাতে বাড়াবাড়িও করে না, তা থেকে দূরেও সরে যায় না, আর ন্যায়পরায়ণ শাসককে সম্মান করা।\" আবু দাউদ এর কোনো মান উল্লেখ করেননি। ইবন কাসীরের পাঠ প্রায় একই, শুধু শাসকের সঙ্গে ন্যায়পরায়ণ শব্দটি নেই। বর্ণনাটি সাধারণ, এ আয়াতের সঙ্গে যুক্ত নয়।"
          },
          {
            "en": "Ibn Kathir also relays, through Imam Ahmad, a short saying from Abu d-Darda' raised to the Prophet ﷺ; it comes there with a chain and no grading, and is only mentioned here. He then gives a report about calling on Allah by this title, from Anas through Abu Ya'la and at-Tirmidhi, and from Rabi'a ibn 'Amir through Ahmad and an-Nasa'i. At-Tirmidhi, at 3525, says a narrator erred in the chain through Anas and grades it gharib and not preserved. That report was set out at 55:26 and 55:27; here it is only pointed to, and nothing in this article is built on it.",
            "bn": "ইবন কাসীর ইমাম আহমাদের সূত্রে আবুদ দারদা (রাঃ) থেকে নবী ﷺ পর্যন্ত পৌঁছানো একটি ছোট বাণীও আনেন। সেখানে তা আছে শুধু সনদসহ, কোনো মান ছাড়া, তাই এখানে কেবল উল্লেখ করা হলো। এরপর তিনি আনেন এই উপাধি ধরে আল্লাহকে ডাকা নিয়ে একটি বর্ণনা, আনাস (রাঃ) থেকে আবু ইয়ালা ও তিরমিযীর সূত্রে, আর রাবীআ ইবন আমির (রাঃ) থেকে আহমাদ ও নাসাঈর সূত্রে। তিরমিযী ৩৫২৫ নম্বরে বলেন, আনাসের সনদে এক বর্ণনাকারী ভুল করেছেন, আর হাদিসটিকে গরীব ও অসংরক্ষিত বলেন। বর্ণনাটি ৫৫:২৬ ও ৫৫:২৭ আয়াতের প্রবন্ধে এসেছে। এখানে শুধু ইঙ্গিত, এ প্রবন্ধের কোনো কথা এর উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Said Before Rising From Prayer",
          "bn": "নামাজ থেকে ওঠার আগের বাক্য"
        },
        "p": [
          {
            "en": "The words of this verse return in a supplication the Prophet ﷺ said as his prayer ended. Ibn Kathir notes that it is in Sahih Muslim and the four Sunan through 'Abdullah ibn al-Harith from 'A'isha (RA), and al-Baghawi gives it with his own chain to her. Muslim records it at number 592, from 'A'isha: \"When the Prophet ﷺ gave the salam, he did not remain seated except for as long as it takes to say: O Allah, You are as-Salam and from You is peace; blessed are You, Owner of Majesty and Honour\" (our translation).",
            "bn": "এ আয়াতের শব্দগুলো ফিরে আসে একটি দোয়ায়, যা নবী ﷺ নামাজ শেষে বলতেন। ইবন কাসীর জানান, এটি সহীহ মুসলিম ও চারটি সুনানে আছে, আবদুল্লাহ ইবনুল হারিসের সূত্রে আয়েশা (রাঃ) থেকে। বাগাভীও নিজের সনদে আয়েশা (রাঃ) পর্যন্ত পৌঁছে বর্ণনাটি আনেন। মুসলিম এটি এনেছেন ৫৯২ নম্বরে, আয়েশা (রাঃ) থেকে: \"নবী ﷺ সালাম ফেরানোর পর শুধু এতটুকু সময় বসতেন, যতক্ষণে বলা যায়: হে আল্লাহ, তুমিই আস-সালাম, তোমার কাছ থেকেই শান্তি; তুমি বরকতময়, হে মহিমা ও সম্মানের অধিকারী।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "Muslim adds that in Ibn Numair's narration the words are ya dha l-jalali wal-ikram, O Owner of Majesty and Honour, with the vocative, and al-Baghawi's chain has the same ya. Muslim also records, at 591, from Thawban, that when the Messenger of Allah ﷺ finished his prayer he sought forgiveness three times and then said these same words. The verse says tabaraka, blessed is the name of your Lord; the supplication turns the same verb into direct address, tabarakta, blessed are You.",
            "bn": "মুসলিম আরও জানান, ইবন নুমাইরের বর্ণনায় শব্দটি ইয়া যাল জালালি ওয়াল ইকরাম, হে মহিমা ও সম্মানের অধিকারী, সম্বোধনসহ। বাগাভীর সনদেও আছে এই ইয়া। মুসলিম ৫৯১ নম্বরে সাওবান (রাঃ) থেকেও আনেন যে রাসূলুল্লাহ ﷺ নামাজ শেষ করে তিনবার ইস্তিগফার করতেন, তারপর এই কথাগুলোই বলতেন। আয়াত বলে তাবারাকা, আপনার রবের নাম বরকতময়। দোয়ায় একই ক্রিয়া এসেছে সরাসরি সম্বোধনে, তাবারাকতা, তুমি বরকতময়।"
          },
          {
            "en": "Ibn Kathir and al-Baghawi draw the link simply by placing the hadith on this verse; neither reports it as an occasion of revelation, and none of the commentaries fetched for this verse gives an asbab for it. What the pairing shows is a practice. The surah ends on His name, and each prayer ended on it too, in a sentence short enough that, as 'A'isha (RA) describes it, the Prophet ﷺ remained seated only for the time it took to say it.",
            "bn": "ইবন কাসীর আর বাগাভী এ আয়াতের আলোচনায় হাদিসটি রেখেই সম্পর্কটা দেখিয়েছেন। কেউই একে নাজিলের প্রেক্ষাপট বলেননি, আর এ আয়াতের জন্য আনা কোনো তাফসীরে এর শানে নুজুল নেই। এই জোড়া যা দেখায়, তা একটি অভ্যাস। সূরা শেষ হয় তাঁর নাম দিয়ে, প্রতিটি নামাজও শেষ হতো তাঁর নাম দিয়ে। বাক্যটি এত ছোট যে আয়েশা (রাঃ)-এর বর্ণনামতে নবী ﷺ শুধু সেটুকু বলার সময়ই বসে থাকতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Closing on the Name of Mercy",
          "bn": "রহমানের নামে সমাপ্তি"
        },
        "p": [
          {
            "en": "Read in its place, the verse completes a frame. Al-Qurtubi reads its end as a return to the name the surah began with; as-Sa'di reads it as the response to all that the surah has shown of His bounty; Ibn Kathir reads it as a claim on the listener to revere, worship, thank and remember. On each account the praise is not a new topic added after Paradise. It gathers the whole surah, from its first word to the gardens at its close.",
            "bn": "নিজের জায়গায় রেখে পড়লে আয়াতটি একটি ফ্রেম পূর্ণ করে। কুরতুবীর কাছে এ সমাপ্তি সেই নামে ফিরে আসা, যা দিয়ে সূরার শুরু। সা'দীর কাছে এটি সূরায় দেখানো তাঁর সব অনুগ্রহের জবাব। ইবন কাসীরের কাছে এটি শ্রোতার উপর দাবি: সমীহ করো, ইবাদত করো, শোকর করো, স্মরণ করো। কোনো ব্যাখ্যাতেই প্রশংসাটা জান্নাতের পরে জুড়ে দেওয়া নতুন প্রসঙ্গ নয়। এটি গোটা সূরাকে এক জায়গায় জড়ো করে, প্রথম শব্দ থেকে শেষের বাগান পর্যন্ত।"
          },
          {
            "en": "For the reader the verse offers a habit. The refrain asked, over and over, which favours we would deny; the last verse gives the answer in a form anyone can say. To bless His name at the end of a prayer, a task or a day, as the Prophet ﷺ did after the salam, is to close as ar-Rahman closes: not with a list of what we have received, but with the One whose name it all came from, the Owner of Majesty and Honour.",
            "bn": "পাঠকের জন্য আয়াতটি রেখে যায় একটি অভ্যাস। ধুয়া বারবার জিজ্ঞেস করেছে, কোন নিয়ামত আমরা অস্বীকার করব। শেষ আয়াত তার জবাব দেয় এমন ভাষায়, যা যে কেউ মুখে বলতে পারে। নামাজ, কোনো কাজ বা একটা দিনের শেষে তাঁর নামের বরকত ঘোষণা করা, যেমন নবী ﷺ সালামের পর করতেন, মানে আর-রাহমান যেভাবে শেষ হয় সেভাবে শেষ করা। পাওয়া জিনিসের তালিকা দিয়ে নয়। বরং সেই সত্তার নাম দিয়ে, যাঁর নাম থেকে সবকিছু এসেছে: মহিমা ও সম্মানের অধিকারী।"
          }
        ]
      }
    ]
  }
});
