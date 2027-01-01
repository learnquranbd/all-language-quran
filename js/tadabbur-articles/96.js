/**
 * Tadabbur long-form articles — surah 96.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "96:1": {
    "sections": [
      {
        "h": {
          "en": "The Surah That Came First",
          "bn": "সবার আগে নামা সূরা"
        },
        "p": [
          {
            "en": "Iqra' bismi rabbika-lladhi khalaq: read, in the name of your Lord who created. Al-Qurtubi opens the surah by saying that it is Makkan by consensus, and that it was the first of the Qur'an to come down in the view of Abu Musa and A'isha (RA), and in the view of most of the commentators. He then pictures the scene in a single line: Jibril brought it down to the Prophet ﷺ while he was standing on Hira', and taught him five verses of this surah.",
            "bn": "ইকরা বিসমি রব্বিকাল্লাযী খালাক: পাঠ করো তোমার রবের নামে, যিনি সৃষ্টি করেছেন। কুরতুবী সূরাটির আলোচনা শুরু করেন এ কথা দিয়ে যে, সবার ঐকমত্যে এটি মাক্কী সূরা। আবূ মূসা ও আয়েশা (রাঃ)-এর মতে, আর অধিকাংশ মুফাসসিরের মতেও, কুরআনের সবার আগে নাযিল হওয়া অংশ এটিই। তারপর এক বাক্যে তিনি দৃশ্যটা এঁকে দেন। নবী ﷺ হেরায় দাঁড়িয়ে ছিলেন, তখন জিবরীল এ সূরা নিয়ে নামলেন এবং তাঁকে এর পাঁচটি আয়াত শিখিয়ে দিলেন।"
          },
          {
            "en": "Al-Baghawi states the same majority position and marks its boundary: most commentators hold that this surah was the first revealed, and that the first to come down were five verses from its opening up to the words ma lam ya'lam, what he knew not, in 96:5. Ibn Kathir heads his commentary with the plain claim that the surah is the first thing revealed of the Qur'an, and he closes it with a line of praise: these verses were the first mercy with which Allah showed mercy to His servants, and the first blessing He bestowed on them.",
            "bn": "বাগাভীও সংখ্যাগরিষ্ঠের এই মতই বলেন, সঙ্গে সীমাটাও চিহ্নিত করে দেন। অধিকাংশ মুফাসসিরের মতে এ সূরাই প্রথম নাযিল হয়েছে, আর প্রথমে নেমেছিল এর শুরুর পাঁচ আয়াত, ৯৬:৫-এর মা লাম ইয়া'লাম, অর্থাৎ যা সে জানত না, পর্যন্ত। ইবন কাসীর তাঁর তাফসীরের শিরোনামেই সোজা কথা বলে দেন: কুরআনের সবার আগে নাযিল হওয়া অংশ এই সূরা। শেষ করেন প্রশংসার এক বাক্যে। এই আয়াতগুলোই প্রথম রহমত, যা দিয়ে আল্লাহ তাঁর বান্দাদের প্রতি দয়া করেছেন, আর প্রথম নিয়ামত, যা তিনি তাদের দান করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What A'isha Narrated of Hira'",
          "bn": "হেরার ঘটনা, আয়েশা (রাঃ)-এর মুখে"
        },
        "p": [
          {
            "en": "In al-Bukhari's wording (no. 3), A'isha (RA) said: The first of revelation with which the Messenger of Allah ﷺ was begun was the true dream in sleep; he saw no dream but it came like the break of dawn. Then seclusion was made beloved to him. He would withdraw to the cave of Hira' and devote himself there, that is, worship, for a number of nights before returning to his family, taking provision for it; then he would go back to Khadija and take provision for the like, until the truth came to him while he was in the cave of Hira'.",
            "bn": "সহীহ বুখারীর শব্দে (নং ৩) আয়েশা (রাঃ) বলেন: রাসূলুল্লাহ ﷺ-এর কাছে ওহীর সূচনা হয়েছিল ঘুমের মধ্যে সত্য স্বপ্ন দিয়ে। যে স্বপ্নই তিনি দেখতেন, তা ভোরের আলোর মতো স্পষ্ট হয়ে ফলে যেত। তারপর নির্জনতা তাঁর প্রিয় হয়ে উঠল। পরিবারের কাছে ফেরার আগে কয়েক রাত তিনি হেরা গুহায় একা কাটাতেন, সেখানে তাহান্নুস করতেন, মানে ইবাদত। এর জন্য সঙ্গে খাবার নিয়ে যেতেন। তারপর খাদিজার কাছে ফিরে আবার তেমন কদিনের খাবার নিয়ে যেতেন। এভাবেই চলছিল, শেষে হেরা গুহায় থাকা অবস্থায় তাঁর কাছে সত্য এসে পৌঁছাল।"
          },
          {
            "en": "The angel came to him and said: Read. He said: I am no reader. He said: He took me and pressed me until it strained me to the utmost, then released me and said: Read. I said: I am no reader. He took me and pressed me a second time until it strained me to the utmost, then released me and said: Read. I said: I am no reader. He took me and pressed me a third time, then released me and said: Read in the name of your Lord who created; created man from a clinging thing; read, and your Lord is the Most Generous.",
            "bn": "ফেরেশতা এসে বললেন: পড়ো। তিনি বললেন: আমি তো পড়তে জানি না। তিনি বলেন: তখন ফেরেশতা আমাকে ধরে এমন চাপ দিলেন যে আমার সহ্যের শেষ সীমা এসে গেল। তারপর ছেড়ে দিয়ে বললেন: পড়ো। আমি বললাম: আমি তো পড়তে জানি না। দ্বিতীয়বার তিনি আমাকে ধরে চাপ দিলেন, সহ্যের শেষ সীমা পর্যন্ত। তারপর ছেড়ে দিয়ে বললেন: পড়ো। আমি বললাম: আমি তো পড়তে জানি না। তৃতীয়বার তিনি আমাকে ধরে চাপ দিলেন, তারপর ছেড়ে দিয়ে বললেন: পড়ো তোমার রবের নামে, যিনি সৃষ্টি করেছেন। সৃষ্টি করেছেন মানুষকে আলাক থেকে। পড়ো, আর তোমার রব মহাদয়ালু।"
          },
          {
            "en": "The Messenger of Allah ﷺ returned with it, his heart trembling, went in to Khadija bint Khuwaylid (RA) and said: Wrap me, wrap me. They wrapped him until the fear left him. The hadith runs on to Khadija's answer and to her cousin Waraqa ibn Nawfal, and al-Bukhari's inclusion of it in his Sahih is its grading. His wording stops at 96:3; the version Ibn Kathir gives from Imam Ahmad, and al-Baghawi's second route, run on to what he knew not. Al-Baghawi cites it with al-Bukhari's own chain, and Ibn Kathir notes that it is in the two Sahihs by way of az-Zuhri.",
            "bn": "রাসূলুল্লাহ ﷺ আয়াতগুলো নিয়ে ফিরলেন, তাঁর হৃদয় তখন কাঁপছিল। খাদিজা বিনতে খুওয়াইলিদ (রাঃ)-এর কাছে গিয়ে বললেন: আমাকে চাদরে ঢেকে দাও, ঢেকে দাও। তাঁরা তাঁকে ঢেকে রাখলেন, শেষে ভয় কেটে গেল। হাদীসটি এরপর খাদিজা (রাঃ)-এর জবাব আর তাঁর চাচাতো ভাই ওয়ারাকা ইবন নাওফালের প্রসঙ্গে যায়। বুখারী একে নিজের সহীহ গ্রন্থে রেখেছেন, এটাই এর মান। তাঁর শব্দে বর্ণনা থেমেছে ৯৬:৩-এ। ইবন কাসীর ইমাম আহমাদ থেকে যে বর্ণনা আনেন, আর বাগাভীর দ্বিতীয় সূত্রের বর্ণনা, দুটোই যা সে জানত না পর্যন্ত পৌঁছায়। বাগাভী হাদীসটি বুখারীর নিজের সনদেই উদ্ধৃত করেন। ইবন কাসীর জানান, যুহরীর সূত্রে এটি দুই সহীহতেই আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Statement, Not a Refusal",
          "bn": "অস্বীকার নয়, সোজা সত্য কথা"
        },
        "p": [
          {
            "en": "Ma ana bi-qari' is a statement of fact: I am no reader. Ma'arif al-Qur'an explains it from the situation. The Prophet ﷺ understood the angel to be directing him to read a written document, and since he could not read or write, he answered accordingly. As-Sa'di places the moment at the very outset of prophethood, when he did not yet know what the Book was, nor faith. Jibril came with the message and commanded him to read, and kept at him until he read; then Allah sent down iqra' bismi rabbika-lladhi khalaq.",
            "bn": "মা আনা বিকারি একটি তথ্যের কথা: আমি পড়তে জানা মানুষ নই। মাআরিফুল কুরআন পরিস্থিতি থেকেই এর ব্যাখ্যা দেয়। নবী ﷺ ভেবেছিলেন, ফেরেশতা তাঁকে লেখা কোনো কিছু পড়তে বলছেন। তিনি লিখতে-পড়তে জানতেন না, তাই সে অনুযায়ীই জবাব দিয়েছিলেন। সা'দী মুহূর্তটিকে রাখেন নবুওয়াতের একেবারে শুরুতে। তখনো তিনি জানতেন না কিতাব কী, ঈমান কী। জিবরীল রিসালাত নিয়ে এলেন, তাঁকে পড়তে বললেন, আর পড়া না পর্যন্ত লেগে রইলেন। তারপর আল্লাহ নাযিল করলেন: ইকরা বিসমি রব্বিকাল্লাযী খালাক।"
          },
          {
            "en": "Fear followed, and Ma'arif names its cause: the great responsibility being placed on him, and the unusual event of seeing an angel. When he told Khadija (RA) what had happened and said, I feared for myself, her answer in al-Bukhari's wording was: Never, by Allah, Allah will never disgrace you. You keep the ties of kinship, carry the burden of the weak, earn for whoever has nothing, honour the guest, and help people through the calamities that truly befall them. She reasoned from the life he had lived to the care of his Lord.",
            "bn": "এরপর এল ভয়। মাআরিফ এর কারণ বলে দেয়: তাঁর কাঁধে যে বিশাল দায়িত্ব আসছিল, আর ফেরেশতা দেখার মতো অস্বাভাবিক ঘটনা। খাদিজা (রাঃ)-কে সব খুলে বলে তিনি বললেন, আমি নিজেকে নিয়ে ভয় পেয়েছি। বুখারীর শব্দে খাদিজা (রাঃ)-এর জবাব ছিল: কখনো না, আল্লাহর কসম, আল্লাহ আপনাকে কখনো লাঞ্ছিত করবেন না। আপনি আত্মীয়তার সম্পর্ক রক্ষা করেন, দুর্বলের বোঝা বহন করেন, নিঃস্বের জন্য উপার্জন করেন, মেহমানের আপ্যায়ন করেন, আর সত্যিকারের বিপদে মানুষের পাশে দাঁড়ান। তাঁর জীবন কেমন কেটেছে, সেখান থেকেই খাদিজা (রাঃ) রবের যত্নের কথা টেনে আনলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Other Reports of the First",
          "bn": "প্রথম নাযিল নিয়ে অন্য বর্ণনা"
        },
        "p": [
          {
            "en": "Al-Qurtubi does not leave the majority view standing alone; he lists the other reports by name. It is said that the first revealed was Ya ayyuha-l-muddaththir, 74:1, the word of Jabir ibn 'Abd Allah. It is said that the Fatiha came first, the word of Abu Maysara al-Hamdani. And 'Ali ibn Abi Talib (RA) said that the first revealed was Qul ta'alaw atlu ma harrama rabbukum 'alaykum, say: come, I will recite what your Lord has forbidden you, in 6:151. Having listed them, al-Qurtubi gives his own judgment: the correct view is the first.",
            "bn": "কুরতুবী সংখ্যাগরিষ্ঠের মতটিকে একা দাঁড় করিয়ে রাখেন না। অন্য বর্ণনাগুলোও তিনি নাম ধরে উল্লেখ করেন। বলা হয়, প্রথম নাযিল হয়েছিল ইয়া আইয়ুহাল মুদ্দাসসির, ৭৪:১। এ কথা জাবির ইবন আবদুল্লাহর। আরও বলা হয়, সূরা ফাতিহা প্রথম এসেছিল। এ কথা আবূ মায়সারা আল-হামদানীর। আর আলী ইবন আবী তালিব (রাঃ) বলেছেন, প্রথম নাযিল হয়েছিল কুল তাআলাও আতলু মা হাররামা রব্বুকুম আলাইকুম, অর্থাৎ বলো: এসো, তোমাদের রব তোমাদের জন্য যা হারাম করেছেন তা পড়ে শোনাই, ৬:১৫১। সবগুলো তুলে ধরে কুরতুবী নিজের রায় দেন: প্রথম মতটিই সঠিক।"
          },
          {
            "en": "He also records two orderings. From al-Mawardi, that A'isha (RA) narrated this surah was the first revealed, then Nun wa-l-qalam, surah 68, then al-Muddaththir, then ad-Duha. From az-Zuhri, that the first to come down was this surah up to what he knew not; the Prophet ﷺ was grieved, Jibril came to him and said, you are the Prophet of Allah, and he returned to Khadija saying, cover me and pour cold water on me; and then Ya ayyuha-l-muddaththir came down.",
            "bn": "দুটি ক্রমও তিনি লিখে রাখেন। মাওয়ার্দীর সূত্রে: আয়েশা (রাঃ) বর্ণনা করেছেন, এই সূরাই প্রথম নাযিল হয়েছে, তারপর নূন ওয়াল কলাম, অর্থাৎ সূরা ৬৮, তারপর আল-মুদ্দাসসির, তারপর আদ-দুহা। যুহরীর সূত্রে: প্রথম নেমেছিল এ সূরা, যা সে জানত না পর্যন্ত। নবী ﷺ দুঃখ পেলেন। জিবরীল তাঁর কাছে এসে বললেন, আপনি আল্লাহর নবী। তিনি খাদিজার কাছে ফিরে বললেন, আমাকে কম্বলে ঢেকে দাও, আমার গায়ে ঠান্ডা পানি ঢালো। তারপর নাযিল হলো ইয়া আইয়ুহাল মুদ্দাসসির।"
          },
          {
            "en": "Ma'arif al-Qur'an takes the path of reconciliation, drawing on al-Mazhari. After the first five verses of this surah there was a pause in revelation, and when Jibril came again he brought the opening of al-Muddaththir, so that surah may be called the first after the pause. Those who named the Fatiha probably meant the first surah revealed complete, all seven verses at once. These are positions held by named scholars, and the reader can keep them side by side, exactly as al-Qurtubi and Ma'arif lay them out.",
            "bn": "মাআরিফুল কুরআন মাযহারীর সূত্র ধরে মিলিয়ে দেওয়ার পথ নেয়। এ সূরার প্রথম পাঁচ আয়াতের পর ওহী কিছুদিন বন্ধ ছিল। জিবরীল আবার যখন এলেন, নিয়ে এলেন আল-মুদ্দাসসিরের শুরুর অংশ। তাই বিরতির পর প্রথম নাযিল হওয়া সূরা বলা যায় সেটিকে। যাঁরা ফাতিহার কথা বলেছেন, তাঁরা সম্ভবত বুঝিয়েছেন পূর্ণাঙ্গ অবস্থায় প্রথম নাযিল হওয়া সূরা, যার সাতটি আয়াত একসঙ্গে নেমেছিল। এগুলো নির্দিষ্ট আলেমদের মত। কুরতুবী আর মাআরিফ যেভাবে সাজিয়েছেন, পাঠক সেভাবেই এগুলো পাশাপাশি রাখতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Little Ba' Holds",
          "bn": "ছোট্ট বা অক্ষরের ভেতরে"
        },
        "p": [
          {
            "en": "Bismi rabbika has drawn more grammatical comment than its length suggests. At-Tabari reads it simply: read, O Muhammad, with the mention of your Lord. Al-Qurtubi gives the fuller first reading: read what has been sent down to you of the Qur'an, opening with the name of your Lord, which means saying the basmala at the start of every surah. On this reading the ba' stands in the place of a circumstantial phrase: read, beginning with His name. The Muyassar paraphrases in the same way, muftatihan, opening with the name of your Lord.",
            "bn": "বিসমি রব্বিকা শব্দ দুটো ছোট, কিন্তু ব্যাকরণের আলোচনা টেনেছে অনেক। তাবারী সহজভাবে পড়েন: হে মুহাম্মাদ, তোমার রবের জিকির সহকারে পড়ো। কুরতুবীর প্রথম ব্যাখ্যা আরও খোলা। তোমার প্রতি কুরআনের যা নাযিল হয়েছে তা পড়ো, তোমার রবের নাম দিয়ে শুরু করে। এর মানে প্রতিটি সূরার শুরুতে বিসমিল্লাহ বলা। এ পাঠে বা অক্ষরটি হাল-এর জায়গায় বসেছে, অর্থাৎ অবস্থা বোঝাচ্ছে: তাঁর নাম দিয়ে শুরু করে পড়ো। মুয়াসসারও একইভাবে ব্যাখ্যা করে, মুফতাতিহান, অর্থাৎ তোমার রবের নামে শুরু করে।"
          },
          {
            "en": "Al-Qurtubi then lists the alternatives. Some take the ba' in the sense of 'ala, upon: read upon the name of your Lord, as people say a thing was done in Allah's name or upon Allah's name; on this view the thing to be read is left unstated, read the Qur'an and open it with Allah's name. Others say that the name of your Lord is the Qur'an itself and the ba' is extra, as in tunbitu bi-d-duhn in 23:20, and as in a line of verse where women who do not read with the surahs means women who do not read the surahs.",
            "bn": "তারপর কুরতুবী বিকল্প ব্যাখ্যাগুলো আনেন। কেউ বা অক্ষরটিকে আলা অর্থে নেন: তোমার রবের নামের উপর পড়ো। যেমন বলা হয়, অমুক কাজ আল্লাহর নামে করা হয়েছে, বা আল্লাহর নামের উপর। এ মতে কী পড়তে হবে তা উহ্য: কুরআন পড়ো, আর আল্লাহর নামে শুরু করো। আরেক দলের মতে, তোমার রবের নাম মানে খোদ কুরআন, আর বা অক্ষরটি অতিরিক্ত। যেমন ২৩:২০-এ তুমবিতু বিদ্দুহন। যেমন এক কবিতার পঙক্তিতে আছে, তারা সূরাগুলো দিয়ে পড়ে না, যার মানে তারা সূরাগুলো পড়ে না।"
          },
          {
            "en": "Al-Baghawi credits the extra-ba' reading to Abu 'Ubayda: its sense is read the name of your Lord, that is, mention His name. Both he and al-Qurtubi then arrive at the practical meaning: the Prophet ﷺ was commanded to begin reading with the name of Allah, and al-Baghawi adds the word ta'diban, as a discipline taught to him. However the grammar is parsed, most of these readings meet in one practice. His name comes first, and the reading follows.",
            "bn": "অতিরিক্ত বা-এর ব্যাখ্যাটি বাগাভী আবূ উবাইদার নামে উল্লেখ করেন। তাঁর মতে অর্থ দাঁড়ায়: তোমার রবের নাম পড়ো, অর্থাৎ তাঁর নাম উচ্চারণ করো। এরপর বাগাভী ও কুরতুবী দুজনেই কাজের অর্থে এসে পৌঁছান। নবী ﷺ-কে আদেশ দেওয়া হয়েছিল আল্লাহর নাম দিয়ে পড়া শুরু করতে। বাগাভী এর সঙ্গে জুড়ে দেন তা'দীবান শব্দটি, মানে আদব শেখানোর জন্য। ব্যাকরণ যেভাবেই বিশ্লেষণ হোক, এসব ব্যাখ্যার বেশিরভাগ একটি আমলে এসে মেলে। আগে তাঁর নাম, তারপর পাঠ।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Lord, and Why Creator",
          "bn": "কেন রব, কেন স্রষ্টা"
        },
        "p": [
          {
            "en": "Why this name, and this description? Ma'arif al-Qur'an, citing al-Mazhari, reads the word ismi as an answer to the cave: the Prophet ﷺ might be unlettered for the present, but Allah had the power to grant him the highest level of knowledge and the most eloquent speech. Of Allah's many names, Ma'arif adds, rabb was probably chosen because it carries the sense of nurturing him through every stage of his growth until he is complete. The Lord who raises him can make him read, unlettered as he is.",
            "bn": "কেন এই নাম, কেন এই গুণ? মাআরিফুল কুরআন মাযহারীর বরাতে ইসমি শব্দটিকে গুহার ঘটনার জবাব হিসেবে পড়ে। নবী ﷺ এ মুহূর্তে উম্মী, লেখাপড়া জানেন না। কিন্তু আল্লাহ তাঁকে জ্ঞানের সর্বোচ্চ স্তর আর সবচেয়ে অলংকারপূর্ণ বাণী দান করতে সক্ষম। মাআরিফ আরও বলে, আল্লাহর অনেক সুন্দর নামের মধ্যে রব নামটি সম্ভবত এজন্য বেছে নেওয়া হয়েছে যে এতে লালন-পালনের অর্থ আছে। জীবনের প্রতিটি ধাপে তিনি নবীকে গড়ে তোলেন, পূর্ণতায় না পৌঁছানো পর্যন্ত। যে রব তাঁকে লালন করেন, উম্মী হলেও তিনি তাঁকে পড়াতে পারেন।"
          },
          {
            "en": "Then alladhi khalaq. Ma'arif suggests that creation is named because existence is the first of Allah's favours, drawing beings out of non-existence, and every other favour follows from it. The verb is transitive yet has no object, which Ma'arif takes to mean it is used absolutely: He created the whole universe and everything in it. Al-Baghawi reports from al-Kalbi that it means the creatures. As-Sa'di says the verse names creation in general and the next verse singles out man, while the Muyassar describes Him as alone in creating.",
            "bn": "এরপর আল্লাযী খালাক। মাআরিফের মতে সৃষ্টির কথা আনা হয়েছে, কারণ অস্তিত্বই আল্লাহর প্রথম অনুগ্রহ। তিনি সবকিছুকে অনস্তিত্ব থেকে অস্তিত্বে এনেছেন, আর বাকি সব অনুগ্রহ এর পরে আসে। ক্রিয়াটি সকর্মক, অথচ এর কোনো কর্ম উল্লেখ নেই। মাআরিফ এ থেকে বোঝে, এটি শর্তহীনভাবে এসেছে: তিনি গোটা বিশ্বজগৎ আর এর ভেতরের সবকিছু সৃষ্টি করেছেন। বাগাভী কালবী থেকে বর্ণনা করেন, এর মানে সৃষ্টিকুল। সা'দী বলেন, এ আয়াত সৃষ্টির কথা বলে সাধারণভাবে, আর পরের আয়াত আলাদা করে মানুষকে। মুয়াসসার তাঁকে বলে সৃষ্টিতে একক।"
          }
        ]
      },
      {
        "h": {
          "en": "From Clinging Thing to Pen",
          "bn": "আলাক থেকে কলম পর্যন্ত"
        },
        "p": [
          {
            "en": "This verse opens a passage that continues: created man from 'alaq; read, and your Lord is the Most Generous, who taught by the pen, taught man what he knew not. The Muyassar glosses 'alaq as a piece of thick red blood, al-Akram as abundant in goodness and wide in generosity, and the teaching by the pen as His teaching His creation to write. He taught man what he did not know, the Muyassar says, and moved him from the darkness of ignorance to the light of knowledge.",
            "bn": "এ আয়াত দিয়ে শুরু হওয়া অংশটি এগিয়ে চলে: সৃষ্টি করেছেন মানুষকে আলাক থেকে। পড়ো, আর তোমার রব মহাদয়ালু, যিনি কলম দিয়ে শিখিয়েছেন, মানুষকে শিখিয়েছেন যা সে জানত না। মুয়াসসার আলাকের অর্থ করে গাঢ় লাল রক্তের টুকরা। আল-আকরাম মানে যাঁর দয়া অঢেল আর দান প্রশস্ত। কলম দিয়ে শেখানো মানে, তিনি তাঁর সৃষ্টিকে লিখতে শিখিয়েছেন। মুয়াসসার বলে, মানুষ যা জানত না তিনি তা শিখিয়েছেন, আর তাকে অজ্ঞতার অন্ধকার থেকে জ্ঞানের আলোয় নিয়ে এসেছেন।"
          },
          {
            "en": "Ibn Kathir draws the lesson. These verses tell of the beginning of man's creation from a clot, and that out of His generosity Allah taught man what he did not know; by knowledge He raised and honoured him, and it is the distinction by which Adam (AS), the father of humanity, was preferred over the angels. Knowledge, he adds, lives in the mind, on the tongue, and in writing; the written kind presupposes the other two, and not the reverse. That, he says, is why the verses name the pen.",
            "bn": "ইবন কাসীর এখান থেকে শিক্ষাটা বের করে আনেন। এই আয়াতগুলো জানায়, মানুষের সৃষ্টির শুরু জমাট রক্ত থেকে, আর আল্লাহ নিজের দয়ায় মানুষকে শিখিয়েছেন যা সে জানত না। জ্ঞান দিয়েই তিনি তাকে উঁচু করেছেন, সম্মান দিয়েছেন। মানবজাতির পিতা আদম (আঃ)-কে ফেরেশতাদের উপর এই জ্ঞান দিয়েই শ্রেষ্ঠত্ব দেওয়া হয়েছিল। তিনি আরও বলেন, জ্ঞান থাকে কখনো মনে, কখনো জিহ্বায়, কখনো লেখায়। লেখার জ্ঞানের জন্য বাকি দুটি লাগে, কিন্তু উল্টোটা নয়। তাঁর মতে এ কারণেই আয়াতে কলমের কথা এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Beginning Where He Began",
          "bn": "যেভাবে শুরু, সেভাবেই শুরু"
        },
        "p": [
          {
            "en": "The surah does not stay with the pen. In 96:6 and 96:7 it warns that man oversteps when he sees himself as self-sufficient, and later it pictures a man who forbids a servant from praying, closing in 96:19 with an order not to obey him, but to prostrate and draw near. That passage describes what the text describes and licenses nothing against any living person or community. Its answer is turned inward: the servant's own prostration.",
            "bn": "সূরাটি কলমের কথায় থেমে থাকে না। ৯৬:৬ ও ৯৬:৭ সতর্ক করে, মানুষ নিজেকে অভাবমুক্ত মনে করলেই সীমা ছাড়িয়ে যায়। পরে সূরাটি এমন এক লোকের ছবি আঁকে, যে আল্লাহর এক বান্দাকে নামায পড়তে বাধা দেয়। শেষে ৯৬:১৯ আদেশ দেয়, তার কথা মেনো না, বরং সিজদা করো, কাছে এসো। এ অংশ কেবল সেটুকুই বর্ণনা করে যা পাঠে আছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এটি দেয় না। এর জবাব ভেতরের দিকে ফেরানো: বান্দার নিজের সিজদা।"
          },
          {
            "en": "The first word, then, came with its manner attached. The practical reading of bismi rabbika, in al-Qurtubi and al-Baghawi alike, is that reading begins with Allah's name, and al-Qurtubi applies it to the basmala at the head of every surah. Whoever opens a lesson, a page or a recitation with His name repeats in small what happened at Hira': a servant who did not read was taught by his Lord, the Most Generous, who taught by the pen.",
            "bn": "প্রথম শব্দটি তাই এসেছিল তার আদবসহ। কুরতুবী ও বাগাভী দুজনের কাছেই বিসমি রব্বিকার কাজের অর্থ হলো, পড়া শুরু হবে আল্লাহর নামে। কুরতুবী একে প্রতিটি সূরার শুরুর বিসমিল্লাহর সঙ্গে মিলিয়েছেন। কেউ যখন পাঠ, পাতা বা তিলাওয়াত শুরু করেন তাঁর নাম নিয়ে, তিনি ছোট পরিসরে হেরার ঘটনারই পুনরাবৃত্তি করেন। সেখানে যে বান্দা পড়তে জানতেন না, তাঁকে শিখিয়েছিলেন তাঁর রব, সেই মহাদয়ালু, যিনি কলম দিয়ে শিখিয়েছেন।"
          }
        ]
      }
    ]
  },
  "96:2": {
    "sections": [
      {
        "h": {
          "en": "The Verb Given Its Object",
          "bn": "ক্রিয়া পেল তার কর্ম"
        },
        "p": [
          {
            "en": "Khalaqa al-insana min 'alaq: He created man from 'alaq. In Arabic the verse is four words, and its first word repeats the last word of the verse before it. 96:1 commanded, read in the name of your Lord who created, and stopped there, with the verb left without an object. This verse takes the verb up again and supplies what was missing: man. It is the second line of the passage that, by the report Ibn Kathir's abridgement opens with, was the first of the Qur'an to come down.",
            "bn": "খালাকাল ইনসানা মিন আলাক: তিনি মানুষকে সৃষ্টি করেছেন আলাক থেকে। আরবিতে আয়াতটিতে চারটি শব্দ। এর প্রথম শব্দটি আগের আয়াতের শেষ শব্দেরই পুনরাবৃত্তি। ৯৬:১ আয়াতে হুকুম ছিল, পড়ুন আপনার রবের নামে, যিনি সৃষ্টি করেছেন। কথা সেখানেই থেমেছিল, ক্রিয়ার কোনো কর্ম বলা হয়নি। এ আয়াত সেই ক্রিয়াটিই আবার তুলে নিয়ে তার কর্ম জানিয়ে দেয়: মানুষ। ইবন কাসীরের সংক্ষিপ্ত তাফসীর যে বর্ণনা দিয়ে শুরু হয়, সে অনুযায়ী কুরআনের সবার আগে নাযিল হওয়া অংশ এটাই, আর এ আয়াত তার দ্বিতীয় লাইন।"
          },
          {
            "en": "The commentators describe the link in almost the same words. At-Tabari opens with thumma bayyana alladhi khalaq: then He made clear the words who created, and said, created man from 'alaq. Al-Baghawi writes thumma fassarahu, then He explained it. On both readings the verse is an explanation of how 96:1 ended, not a fresh topic. Ibn Kathir's Arabic commentary gives the verse a single line: at-tanbih 'ala khalq al-insan min 'alaqa, drawing attention to man's creation from an 'alaqa.",
            "bn": "এই যোগসূত্রের কথা তাফসীরকারেরা প্রায় একই ভাষায় বলেন। তাবারী শুরু করেন সুম্মা বাইয়ানাল্লাযী খালাক বলে। অর্থাৎ 'যিনি সৃষ্টি করেছেন' কথাটা আল্লাহ এবার খুলে বললেন: মানুষকে সৃষ্টি করেছেন আলাক থেকে। বাগাভী লেখেন সুম্মা ফাসসারাহু, তারপর তিনি এর ব্যাখ্যা দিলেন। দুজনের মতেই আয়াতটি নতুন কোনো প্রসঙ্গ নয়, ৯৬:১ যেখানে থেমেছিল তারই ব্যাখ্যা। ইবন কাসীরের আরবি তাফসীর এ আয়াতকে দেয় মাত্র এক লাইন: আত-তানবীহু আলা খালকিল ইনসানি মিন আলাকা, মানুষ যে আলাকা থেকে সৃষ্ট, সেদিকে দৃষ্টি আকর্ষণ।"
          },
          {
            "en": "This article stays with those four words. Around them sit 96:1 before and 96:3, 96:4 and 96:5 after: a second command to read, the Lord described as the Most Generous, the teaching by the pen and the teaching of what man did not know. The cave and the pen have their own articles, at 96:1 and 96:4. None of the commentaries fetched for this verse attaches a hadith to it, and none names an occasion of revelation for it beyond the passage's place at the start.",
            "bn": "এ লেখা ওই চারটি শব্দের ভেতরেই থাকবে। আগে ৯৬:১, আর পরে ৯৬:৩, ৯৬:৪ ও ৯৬:৫ এর প্রেক্ষাপট। সেখানে আছে পড়ার দ্বিতীয় হুকুম, সবচেয়ে মহানুভব রবের কথা, কলম দিয়ে শেখানো আর মানুষ যা জানত না তা শেখানো। হেরা গুহার ঘটনা আর কলমের আলোচনা আলাদা লেখায় আছে, ৯৬:১ ও ৯৬:৪ আয়াতে। এ আয়াতের জন্য যে তাফসীরগুলো সংগ্রহ করা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। পুরো অংশটি যে ওহির একেবারে শুরুতে এসেছে, এর বাইরে আলাদা কোনো শানে নুযূলের কথাও কেউ বলেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Blood That Has Stopped Flowing",
          "bn": "যে রক্ত আর বয়ে যায় না"
        },
        "p": [
          {
            "en": "At-Tabari glosses 'alaq in two words: min ad-dam, from blood. Al-Qurtubi gives the same gloss and then narrows it. The 'alaqa, he says, is ad-dam al-jamid, blood that has set; once blood runs, it is called masfuh, poured out. So the word does not name blood in general but blood that has stopped flowing. The Muyassar, already quoted in the 96:1 article, calls it a piece of thick red blood, and Ma'arif al-Qur'an renders it congealed blood.",
            "bn": "তাবারী আলাকের অর্থ দেন দুই শব্দে: মিনাদ দাম, রক্ত থেকে। কুরতুবীও একই অর্থ দেন, তারপর তা আরও সরু করে আনেন। তাঁর ভাষায় আলাকা হলো আদ-দামুল জামিদ, জমে যাওয়া রক্ত। রক্ত যখন বয়ে যায়, তখন তার নাম মাসফূহ, প্রবাহিত রক্ত। অর্থাৎ শব্দটি যেকোনো রক্ত বোঝায় না, বোঝায় সেই রক্ত যার প্রবাহ থেমে গেছে। ৯৬:১ আয়াতের লেখায় মুয়াসসারের কথা আগেই এসেছে: গাঢ় লাল রক্তের এক টুকরো। মাআরিফুল কুরআন এর অনুবাদ করে জমাট রক্ত।"
          },
          {
            "en": "Al-Qurtubi then explains the name. The 'alaqa is qit'a min dam ratb, a piece of moist blood, called so because, being moist, it clings, ta'laqu, to whatever it passes over. Once it dries, he adds, it is no longer an 'alaqa. The name therefore carries both a state and a property: still wet, and sticking to what it touches. His definition is a matter of the word's meaning, and he builds no further description on it.",
            "bn": "এরপর কুরতুবী নামটির ব্যাখ্যা দেন। আলাকা হলো কিত'আতুন মিন দামিন রাতব, ভেজা রক্তের এক টুকরো। ভেজা বলে যার উপর দিয়ে যায় তাতেই সে লেগে থাকে, আরবিতে তা'লাকু। এজন্যই এমন নাম। তিনি এ-ও বলেন, শুকিয়ে গেলে সেটি আর আলাকা থাকে না। তাহলে নামটির মধ্যে একসঙ্গে দুটি কথা আছে: জিনিসটি এখনো ভেজা, আর যা ছোঁয় তাতে আটকে যায়। কুরতুবীর এ সংজ্ঞা শব্দের অর্থ নিয়ে। এর উপর তিনি আর কোনো বিবরণ দাঁড় করাননি।"
          },
          {
            "en": "For the usage he quotes a line of poetry: tarakna-hu yakhirru 'ala yadayhi, yamujju 'alayhima 'alaq al-watini. We left him falling forward on his hands, spitting upon them the 'alaq of al-watin (our translation). The line is his evidence that the Arabs spoke of blood as 'alaq. He does not gloss al-watin, and this article leaves it as he does. What matters for the verse is the plain sense he establishes: 'alaq is blood, set and clinging.",
            "bn": "শব্দটির ব্যবহার দেখাতে তিনি একটি কবিতার লাইন উদ্ধৃত করেন: তারাকনাহু ইয়াখিররু আলা ইয়াদাইহি, ইয়ামুজ্জু আলাইহিমা আলাকাল ওয়াতীনি। আমরা তাকে রেখে এলাম, সে দুই হাতের উপর উপুড় হয়ে পড়ছে, আর হাত দুটোর উপর থুথুর মতো ফেলছে আল-ওয়াতীনের আলাক (আমাদের অনুবাদ)। আরবরা যে রক্তকে আলাক বলত, এ লাইন তারই প্রমাণ হিসেবে তিনি এনেছেন। আল-ওয়াতীন শব্দের ব্যাখ্যা তিনি দেননি, এ লেখাও তাই দিচ্ছে না। আয়াতের জন্য দরকারি কথা তিনি সোজাসুজি প্রতিষ্ঠা করেছেন: আলাক মানে রক্ত, জমাট আর আটকে থাকা।"
          }
        ]
      },
      {
        "h": {
          "en": "Plural Clots, Singular Man",
          "bn": "মানুষ এক বচনে, আলাক বহুবচনে"
        },
        "p": [
          {
            "en": "A small question of grammar sits inside the verse. Al-insan, man, is singular in form, yet 'alaq is a plural. At-Tabari says the word meant is 'alaqa, a single clot, but the verse goes to the plural, as one says shajara and shajar, a tree and trees, or qasaba and qasab, a reed and reeds; in the same way 'alaqa and 'alaq. Al-Baghawi, al-Qurtubi and Ma'arif al-Qur'an each say the same in a phrase: 'alaq is the plural of 'alaqa.",
            "bn": "আয়াতের ভেতরে ব্যাকরণের একটা ছোট প্রশ্ন আছে। আল-ইনসান, অর্থাৎ মানুষ, শব্দটি দেখতে একবচন, অথচ আলাক বহুবচন। তাবারী বলেন, উদ্দেশ্য আলাকা, মানে এক টুকরো জমাট রক্ত। তবে আয়াত বহুবচনের দিকে গেছে, যেমন বলা হয় শাজারা ও শাজার, একটি গাছ আর অনেক গাছ, কিংবা কাসাবা ও কাসাব, একটি নল আর অনেক নল। আলাকা ও আলাকও ঠিক তেমন। বাগাভী, কুরতুবী আর মাআরিফুল কুরআন, প্রত্যেকেই সংক্ষেপে একই কথা বলেন: আলাক হলো আলাকার বহুবচন।"
          },
          {
            "en": "Why the plural beside a singular? At-Tabari answers that al-insan, though one word in form, carries the meaning of a plural, and so 'alaq follows the meaning. Al-Qurtubi gives the same reason in his own terms: by al-insan He meant the collective, and kulluhum khuliqu min 'alaq ba'd an-nutfa, all of them were created from 'alaq after the nutfa, the drop. On both readings the singular noun stands for the human kind, and the plural reminds the reader that every member of it passed this way.",
            "bn": "একবচনের পাশে বহুবচন কেন? তাবারীর জবাব: আল-ইনসান শব্দে এক হলেও অর্থে বহু, তাই আলাক অর্থের অনুসরণ করেছে। কুরতুবী নিজের ভাষায় একই কারণ বলেন। আল-ইনসান বলে আল্লাহ বুঝিয়েছেন সমষ্টিকে, আর কুল্লুহুম খুলিকূ মিন আলাকিন বা'দান নুতফা: তাদের সবাইকে সৃষ্টি করা হয়েছে আলাক থেকে, নুতফা অর্থাৎ বীর্যবিন্দুর পরে। দুই ব্যাখ্যাতেই একবচন শব্দটি গোটা মানবজাতির প্রতিনিধি। আর বহুবচন পাঠককে মনে করিয়ে দেয়, এ জাতির প্রত্যেকেই এই পথ পেরিয়ে এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Child of Adam",
          "bn": "আদমের প্রত্যেক সন্তান"
        },
        "p": [
          {
            "en": "Who, then, is the man of this verse? Al-Qurtubi and al-Baghawi give the same two words: ya'ni ibn Adam, meaning the son of Adam. The Muyassar widens it to kull insan, every human being, whom the Lord who alone creates has created from a piece of thick blood. The readings fit together. The verse speaks of Adam's descendants, and of each of them in turn, the reader included. Nothing in the fetched commentaries narrows it to one person or one people.",
            "bn": "তাহলে এ আয়াতের মানুষটি কে? কুরতুবী ও বাগাভী একই দুই শব্দে উত্তর দেন: ইয়া'নী ইবনা আদম, অর্থাৎ আদমের সন্তান। মুয়াসসার পরিধিটা বাড়িয়ে বলে কুল্লু ইনসান, প্রত্যেক মানুষ। সৃষ্টিতে যিনি একক, সেই রব তাদের প্রত্যেককে গাঢ় রক্তের এক টুকরো থেকে সৃষ্টি করেছেন। ব্যাখ্যাগুলো একে অন্যের সঙ্গে মিলে যায়। আয়াত কথা বলছে আদমের বংশধরদের নিয়ে, আর তাদের প্রত্যেকের কথা আলাদা করে, পাঠকও তার বাইরে নন। সংগৃহীত কোনো তাফসীরই একে একজন মানুষ বা একটি গোষ্ঠীর মধ্যে সীমিত করেনি।"
          },
          {
            "en": "Ma'arif al-Qur'an draws a distinction that helps place the verse. Man's primordial creation, it says, is from the four major elements: earth, water, fire and air. His procreation is from an insignificant and humble state, the sperm, which then transforms into congealed blood. The 'alaq of this verse belongs to the second of the two, the one every child of Adam shares. Al-Qurtubi's phrase after the nutfa sets the same order, the drop first and the clot after it.",
            "bn": "মাআরিফুল কুরআন একটি পার্থক্য দেখায়, যা থেকে আয়াতটির অবস্থান বোঝা সহজ হয়। মাআরিফ বলে, মানুষের আদি সৃষ্টি চারটি মৌলিক উপাদান থেকে: মাটি, পানি, আগুন ও বাতাস। আর বংশধারায় তার জন্ম অতি তুচ্ছ, নগণ্য এক অবস্থা থেকে, অর্থাৎ শুক্রবিন্দু, যা পরে জমাট রক্তে রূপ নেয়। দুইয়ের মধ্যে এ আয়াতের আলাক দ্বিতীয় ধারার অংশ, যা আদমের প্রত্যেক সন্তানের বেলায় এক। কুরতুবীর 'নুতফার পরে' কথাটিও একই ক্রম দেখায়: আগে বিন্দু, তারপর জমাট রক্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Naming the Middle Stage",
          "bn": "মাঝের ধাপের নাম"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an then sets the word within a sequence. The creation of man, it says, has passed and passes through various phases. The sperm transforms into congealed blood, which it calls the primary state of the embryo, coming after conception. Then it takes the shape of a lump of flesh, and then the skeletal structure is created. That is the whole of the description it gives, and this article adds nothing to it. The fetched commentaries cite no parallel verse here.",
            "bn": "এরপর মাআরিফুল কুরআন শব্দটিকে একটি ধারাবাহিকতার মধ্যে বসায়। তার ভাষায়, মানুষের সৃষ্টি নানা ধাপ পেরিয়ে এসেছে, এখনো পেরোয়। শুক্রবিন্দু রূপ নেয় জমাট রক্তে। মাআরিফ একে বলে গর্ভধারণের পরে ভ্রূণের প্রাথমিক অবস্থা। তারপর তা মাংসপিণ্ডের আকার নেয়, তারপর তৈরি হয় হাড়ের কাঠামো। মাআরিফ এর বেশি বিবরণ দেয়নি, এ লেখাও তার সঙ্গে কিছু যোগ করছে না। সংগৃহীত তাফসীরগুলো এখানে অন্য কোনো আয়াতের উদ্ধৃতিও দেয়নি।"
          },
          {
            "en": "The point Ma'arif draws from the sequence concerns the choice of word. 'Alaqa, it says, is the middle phase in the whole process of creation, and its specific mention covers the initial stage and the final stage. On this reading the verse names one point on the way and lets it stand for all of it: the humble drop behind it and the finished human ahead of it. Al-Qurtubi's ba'd an-nutfa, after the drop, likewise gives the 'alaqa a place second in line.",
            "bn": "এ ধারাবাহিকতা থেকে মাআরিফ যে কথাটি বের করে, তা শব্দ বাছাই নিয়ে। তার মতে, সৃষ্টির গোটা ধারায় আলাকা হলো মাঝের ধাপ। তাই বিশেষ করে এর উল্লেখ শুরুর ধাপ আর শেষের ধাপ দুটোকেই ধরে রাখে। এ পাঠ অনুযায়ী আয়াত পথের একটি জায়গার নাম নিয়ে গোটা পথটাকেই বুঝিয়ে দেয়। পেছনে থাকে নগণ্য বিন্দু, সামনে থাকে পূর্ণ মানুষ। কুরতুবীর 'বা'দান নুতফা', অর্থাৎ বিন্দুর পরে, কথাটিও আলাকাকে দ্বিতীয় স্থানে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Honoured, or Shown the Distance",
          "bn": "সম্মান, নাকি দূরত্বের হিসাব"
        },
        "p": [
          {
            "en": "96:1 spoke of the One who created, without limit. Why does this verse then single out man? Al-Qurtubi's first answer is his own: wa khassa al-insana bidh-dhikr tashrifan lahu, He singled out man by name to honour him. Of everything created, one creature is named in the first lines of revelation, and the naming is itself a distinction. On this view the verse looks at man from above, as the one chosen to be mentioned.",
            "bn": "৯৬:১ আয়াতে কথা ছিল সেই সত্তার, যিনি সৃষ্টি করেছেন, কোনো সীমা ছাড়াই। তাহলে এ আয়াত আলাদা করে মানুষের কথা বলল কেন? কুরতুবীর প্রথম উত্তরটি তাঁর নিজের: ওয়া খাসসাল ইনসানা বিয যিকরি তাশরীফান লাহু, মানুষকে আল্লাহ নাম ধরে উল্লেখ করেছেন তাকে সম্মান দিতে। এত সৃষ্টির মধ্যে ওহির প্রথম কয়েকটি লাইনে নাম এসেছে কেবল একটির, আর এই উল্লেখটাই এক মর্যাদা। এ দৃষ্টিতে আয়াত মানুষকে দেখে উঁচু জায়গা থেকে, যাকে উল্লেখের জন্য বেছে নেওয়া হয়েছে।"
          },
          {
            "en": "He then records a second answer, introduced with qila, it was said: arada an yubayyina qadra ni'matihi 'alayhi, He meant to show the measure of His favour upon him, by creating him from an 'alaqa mahina, a lowly clot, until he became basharan sawiyyan, a well-formed human, 'aqilan mumayyizan, reasoning and discerning. Here the stress falls on the distance travelled. The lower the starting point, the larger the gift that carried him from it, and the clot is named so that the gift can be measured.",
            "bn": "এরপর তিনি আরেকটি উত্তর উল্লেখ করেন, শুরু করেন কীলা, অর্থাৎ 'বলা হয়েছে' দিয়ে: আরাদা আন ইউবাইয়িনা কাদরা নি'মাতিহী আলাইহি। আল্লাহ তার উপর নিজের অনুগ্রহের মাপ দেখাতে চেয়েছেন। তাকে সৃষ্টি করেছেন আলাকাতিন মাহীনা থেকে, তুচ্ছ এক রক্তপিণ্ড থেকে। শেষে সে হয়েছে বাশারান সাওয়িয়্যান, সুগঠিত মানুষ, আর আকিলান মুমাইয়িযান, বুদ্ধিমান ও ভালো-মন্দ চিনতে সক্ষম। এখানে জোর পড়েছে পেরিয়ে আসা দূরত্বে। শুরুটা যত নিচে, সেখান থেকে তুলে আনার দান তত বড়। দানটা মাপা যায় বলেই রক্তপিণ্ডের নাম নেওয়া হয়েছে।"
          },
          {
            "en": "Ma'arif al-Qur'an approaches the same question from the scale of the cosmos. The previous verse, it says, referred to the creation of the macrocosm, the universe in general, and this verse to the microcosm, man, whom it calls the best, noblest or most honourable creation. Looked at carefully, it adds, man is the epitome of the large universe, a small-scale representation of it. Al-Qurtubi states the first in his own voice, records the second as something said and does not argue between them. Ma'arif's answer sits nearer the first.",
            "bn": "মাআরিফুল কুরআন একই প্রশ্নের কাছে যায় মহাবিশ্বের মাপ থেকে। তার ভাষায়, আগের আয়াতে বলা হয়েছে বৃহৎ জগতের সৃষ্টির কথা, অর্থাৎ সাধারণভাবে গোটা মহাবিশ্বের। আর এ আয়াতে ক্ষুদ্র জগতের কথা, মানুষের, যাকে মাআরিফ বলে সেরা, সবচেয়ে মহৎ ও সবচেয়ে সম্মানিত সৃষ্টি। মাআরিফ আরও বলে, ভালো করে দেখলে মানুষ বৃহৎ জগতেরই সারসংক্ষেপ, তার এক ছোট আকারের প্রতিরূপ। কুরতুবী প্রথম উত্তরটি দেন নিজের ভাষায়, দ্বিতীয়টি আনেন অন্যের কথা হিসেবে, আর দুটির মধ্যে কোনো তর্কে যান না। মাআরিফের উত্তরটি প্রথমটির কাছাকাছি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Creator Also Directs",
          "bn": "যিনি সৃষ্টি করেন, তিনিই পরিচালনা করেন"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse as an argument. Allah mentioned the beginning of man's creation, min 'alaq, and fa-lladhi khalaqa al-insana wa'tana bi-tadbirihi, the One who created man and took care to direct his affairs, la budda an yudabbirahu bil-amri wan-nahy: must direct him by command and prohibition as well. That direction comes, he says, by sending the Messenger to people and sending down the Books upon them. The creation that made man obliges the guidance that shapes him.",
            "bn": "সা'দী আয়াতটিকে পড়েন একটি যুক্তি হিসেবে। আল্লাহ মানুষের সৃষ্টির শুরুর কথা বলেছেন, মিন আলাক। তারপর সা'দী বলেন: ফাল্লাযী খালাকাল ইনসানা ওয়া'তানা বিতাদবীরিহী, যিনি মানুষকে সৃষ্টি করেছেন এবং যত্ন নিয়ে তার সব ব্যাপার সামলেছেন, লা বুদ্দা আন ইউদাব্বিরাহু বিল আমরি ওয়ান নাহি, তিনি আদেশ-নিষেধ দিয়েও তাকে পরিচালনা করবেন, এ ছাড়া উপায় নেই। সা'দীর ভাষায়, সে পরিচালনা আসে মানুষের কাছে রাসূল পাঠিয়ে আর তাদের উপর কিতাব নাযিল করে। যে সৃষ্টি মানুষকে বানিয়েছে, তা-ই দাবি করে সেই হিদায়াত, যা তাকে গড়ে তোলে।"
          },
          {
            "en": "That, as-Sa'di concludes, is why the creation of man is mentioned after the command to read. The order of the surah becomes the order of the argument: read, because the One in whose name you read is the One who made you, and what you read is His direction of what He made. Ma'arif al-Qur'an gives a second reason for naming man that reaches the same place by another road. The purpose of prophethood and revelation, it says, is the implementation of divine law, and that is mankind's essential peculiarity.",
            "bn": "সা'দীর উপসংহার: এ কারণেই পড়ার হুকুমের পরে মানুষের সৃষ্টির কথা এসেছে। সূরার ক্রমটাই হয়ে যায় যুক্তির ক্রম। পড়ুন, কেননা যাঁর নামে পড়ছেন, তিনিই আপনাকে বানিয়েছেন। আর যা পড়ছেন, তা নিজের সৃষ্টিকে দেওয়া তাঁরই দিকনির্দেশনা। মানুষের নাম আলাদা করে নেওয়ার আরেকটি কারণ দেয় মাআরিফুল কুরআন, যা ভিন্ন পথ ধরে একই জায়গায় পৌঁছায়। তার মতে, নবুওয়াত আর ওহির উদ্দেশ্য আল্লাহর বিধান কার্যকর করা ও সে অনুযায়ী আমল করা, আর এটাই মানবজাতির মূল বৈশিষ্ট্য।"
          },
          {
            "en": "So the man named in this verse is, on these two readings, the person to whom the command is addressed. The surah goes on to show what happens when he forgets it. At 96:6 and 96:7 it says man oversteps when he sees himself as needing no one, and the 96:7 article sets the clot against that self-sufficiency. Then 96:8 answers: to your Lord is the return. The beginning named here and the return named there frame everything in between.",
            "bn": "তাহলে এ দুই পাঠ অনুযায়ী, এ আয়াতে যে মানুষের নাম এসেছে, হুকুম তাকেই উদ্দেশ করে। সে যখন তা ভুলে যায় তখন কী ঘটে, সূরা সামনে গিয়ে তা দেখায়। ৯৬:৬ ও ৯৬:৭ আয়াতে বলা হয়েছে, মানুষ যখন নিজেকে কারও মুখাপেক্ষী নয় বলে মনে করে, তখন সীমা ছাড়িয়ে যায়। ৯৬:৭ আয়াতের লেখায় জমাট রক্তের কথাটি ওই অমুখাপেক্ষিতার বিপরীতে রাখা হয়েছে। তারপর ৯৬:৮ জবাব দেয়: আপনার রবের দিকেই ফিরে যাওয়া। এখানে বলা শুরু আর সেখানে বলা ফেরা, মাঝখানের সবকিছুকে দুই দিক থেকে ঘিরে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Keeping the Clot in View",
          "bn": "শুরুর রক্তপিণ্ড চোখের সামনে"
        },
        "p": [
          {
            "en": "Al-Qurtubi's two answers need not compete in the reader's own life. The first says the mention honours me; the second says it measures how far I have been carried. Held together, they give a steady picture. Being singled out does not erase the lowliness of the beginning, and the lowliness of the beginning does not cancel the honour. The danger the surah goes on to name at 96:7 grows when only the first half is remembered.",
            "bn": "কুরতুবীর দুটি উত্তর পাঠকের নিজের জীবনে একে অন্যের প্রতিদ্বন্দ্বী হওয়ার দরকার নেই। প্রথমটি বলে, এই উল্লেখ আমাকে সম্মান দেয়। দ্বিতীয়টি বলে, আমাকে কত দূর বয়ে আনা হয়েছে, এতে তারই মাপ। দুটো একসঙ্গে ধরলে ছবিটা স্থির থাকে। আলাদা করে নাম পাওয়া শুরুর সামান্যতাকে মুছে দেয় না। আবার শুরুর সামান্যতাও সম্মানকে বাতিল করে না। শুধু প্রথম অর্ধেকটা মনে থাকলেই সেই বিপদ বাড়ে, যার কথা সূরা সামনে ৯৬:৭ আয়াতে বলেছে।"
          },
          {
            "en": "As-Sa'di's argument turns the verse into a question about obedience. If He who formed me from a clinging thing has the right to direct me, then His command is not an intrusion into a life I made for myself. It is the next step in a care that began before I could ask for it. Reading His Book, on this view, continues the creation the verse describes: first the making, then the guidance that the Maker sends.",
            "bn": "সা'দীর যুক্তি আয়াতটিকে আনুগত্যের প্রশ্নে পরিণত করে। আটকে থাকা এক জিনিস থেকে যিনি আমাকে গড়েছেন, তাঁর যদি আমাকে পরিচালনার হক থাকে, তবে তাঁর হুকুম আমার নিজের বানানো জীবনে কোনো অনধিকার প্রবেশ নয়। বরং তা সেই যত্নেরই পরের ধাপ, যা শুরু হয়েছিল আমি চাওয়ার আগেই। এ দৃষ্টিতে তাঁর কিতাব পড়া আয়াতে বলা সৃষ্টিরই ধারাবাহিকতা: আগে গড়া, তারপর স্রষ্টার পাঠানো হিদায়াত।"
          },
          {
            "en": "And the verse sits inside a command to read. Ma'arif al-Qur'an says the mention of the 'alaqa covers the first stage and the last; the reader stands somewhere past both, reasoning and discerning, in al-Qurtubi's words, able to take up a book. Whatever learning one gains after this, the surah has already said where the learner began. Beginning each reading in the name of the Lord who created, as 96:1 commands, is a way of keeping that beginning in view.",
            "bn": "আর আয়াতটি বসে আছে পড়ার হুকুমের ভেতরে। মাআরিফুল কুরআন বলে, আলাকার উল্লেখ প্রথম আর শেষ দুই ধাপকেই ধরে রাখে। পাঠক আজ দুটোকেই পেরিয়ে এসেছেন। কুরতুবীর ভাষায় তিনি বুদ্ধিমান, ভালো-মন্দ চিনতে সক্ষম, বই হাতে নিতে পারেন। এরপর যত জ্ঞানই অর্জিত হোক, শিক্ষার্থী কোথা থেকে শুরু করেছিল, সূরা তা আগেই বলে দিয়েছে। ৯৬:১ আয়াতের হুকুম মেনে প্রতিটি পড়া সেই রবের নামে শুরু করা, যিনি সৃষ্টি করেছেন, সেই শুরুটাকে চোখের সামনে রাখারই একটি উপায়।"
          }
        ]
      }
    ]
  },
  "96:4": {
    "sections": [
      {
        "h": {
          "en": "Generosity Shown as Teaching",
          "bn": "শিক্ষাদানেই দানশীলতার পরিচয়"
        },
        "p": [
          {
            "en": "Al-ladhi 'allama bi-l-qalam: who taught by the pen. The verse is three Arabic words, and the first is a relative pronoun reaching back to the verse before it, where the Lord is called al-Akram, the Most Generous. The sentence therefore says what kind of generosity is meant. As-Sa'di's whole comment is a single line: it is of His generosity that He taught knowledge, and taught by the pen. In these opening verses the generosity named is neither wealth nor rain but teaching, and one particular instrument of it.",
            "bn": "আল্লাযী আল্লামা বিল-কালাম: যিনি কলম দিয়ে শিখিয়েছেন। আরবিতে আয়াতটি মাত্র তিনটি শব্দের। প্রথম শব্দটি সম্বন্ধবাচক সর্বনাম, যা ফিরে যায় আগের আয়াতে, যেখানে রবকে বলা হয়েছে আল-আকরাম, সবচেয়ে দানশীল। ফলে এ বাক্যই জানিয়ে দেয়, কোন দানশীলতার কথা হচ্ছে। সা'দীর পুরো ব্যাখ্যা এক লাইনের: তাঁর দানশীলতারই অংশ যে তিনি জ্ঞান শিখিয়েছেন, আর শিখিয়েছেন কলম দিয়ে। সূরার শুরুর এ আয়াতগুলোতে দানশীলতার যে রূপ সামনে আসে, তা ধনসম্পদ বা বৃষ্টি নয়। তা হলো শেখানো, আর শেখানোর একটি নির্দিষ্ট উপকরণ।"
          },
          {
            "en": "The verb 'allama, taught, has no stated object here; the next verse supplies one, teaching man what he did not know, and that verse is left for its own page. Ma'arif al-Qur'an draws a contrast inside the passage. Knowledge passes by two means, it says: by word of mouth and by the pen. The command iqra', read or recite, at the head of the surah points to the spoken way; this verse, which speaks of teaching more explicitly, names the written way, by which knowledge is recorded and handed from one generation to the next.",
            "bn": "আল্লামা, শিখিয়েছেন, ক্রিয়াটির কর্ম এখানে উল্লেখ নেই। পরের আয়াত তা জানিয়ে দেয়: মানুষকে শিখিয়েছেন যা সে জানত না। সে আয়াতের আলোচনা তার নিজের জায়গায় হবে। মাআরিফুল কুরআন এ অংশের ভেতরেই একটা তুলনা দেখায়। তার মতে জ্ঞান পৌঁছায় দুই পথে, মুখের কথায় আর কলমে। সূরার শুরুতে ইকরা, পড়ো বা তিলাওয়াত করো, এই আদেশ ইঙ্গিত করে মৌখিক পথের দিকে। আর এ আয়াত, যেখানে শেখানোর কথা আরও স্পষ্ট, নাম নেয় লিখিত পথের, যার মাধ্যমে জ্ঞান লিখে রাখা হয় এবং এক প্রজন্ম থেকে আরেক প্রজন্মে পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Script, Writing and the Pared Reed",
          "bn": "হরফ, লেখা আর ছাঁটা কলম"
        },
        "p": [
          {
            "en": "On what the teaching consists of, the commentators speak with one voice. At-Tabari: He taught His creation writing and script. Al-Baghawi: the verse means script and writing. Al-Qurtubi: it means script and writing, that is, He taught man to form letters with the pen. The Muyassar, glossing the whole opening passage at once, says the Most Generous taught His creation writing by the pen. For all of them the pen of this verse is the instrument people write with, and the teaching is the craft of putting words into letters.",
            "bn": "শেখানোটা আসলে কী, এ নিয়ে তাফসীরকারেরা একই কথা বলেন। তাবারী বলেন, তিনি তাঁর সৃষ্টিকে লেখা ও হরফ আঁকা শিখিয়েছেন। বাগাভী বলেন, আয়াতের অর্থ হরফ ও লেখা। কুরতুবীও বলেন, এর মানে হরফ ও লেখা, অর্থাৎ মানুষকে তিনি কলম দিয়ে অক্ষর গড়তে শিখিয়েছেন। মুয়াসসার শুরুর পুরো অংশটির ব্যাখ্যা একসঙ্গে দিয়ে বলে, সবচেয়ে দানশীল রব তাঁর সৃষ্টিকে কলম দিয়ে লেখা শিখিয়েছেন। তাঁদের সবার কাছে এ আয়াতের কলম সেই জিনিস, যা দিয়ে মানুষ লেখে। আর শেখানো মানে কথাকে অক্ষরে বাঁধার বিদ্যা।"
          },
          {
            "en": "Al-Qurtubi adds a note on the word itself. The pen is called qalam, he says, because it is pared, yuqlam, the same root as taqlim al-zufr, the trimming of a fingernail. He follows it with two lines by a later poet, who pictures the pen with its head dyed by the ink as an old man dyeing his hair to win a young bride, and then asks why he should not look upon it with reverence, when by it the written pages are raised to Allah. The lines are al-Qurtubi's ornament, not his argument.",
            "bn": "শব্দটা নিয়েও কুরতুবী একটা কথা যোগ করেন। কলমকে কালাম বলা হয় কারণ একে ছাঁটা হয়, ইউকলামু। একই ধাতু থেকে আসে তাকলীমুয যুফর, নখ কাটা। এরপর তিনি পরবর্তী যুগের এক কবির দুটি পঙক্তি আনেন। কবি কলমকে দেখেন এমন এক বুড়োর মতো, কালি যার মাথা রাঙিয়ে দিয়েছে, যেন তরুণী বধূর মন পেতে চুলে খেজাব দিয়েছে। তারপর তিনি প্রশ্ন করেন, একে আমি শ্রদ্ধার চোখে দেখব না কেন, যখন এর মাধ্যমেই লেখা পাতাগুলো আল্লাহর কাছে উঠে যায়? পঙক্তিগুলো কুরতুবীর অলংকার, তাঁর যুক্তি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Adam, Idris, or Every Writer",
          "bn": "আদম, ইদরীস, নাকি প্রত্যেক লেখক"
        },
        "p": [
          {
            "en": "Whom did Allah teach by the pen? Al-Qurtubi records three answers. Ka'b al-Ahbar said it was Adam (AS), because he was the first to write. Ad-Dahhak said it was Idris (AS), and that he was the first to write. The third answer, which al-Qurtubi gives without a name, takes in everyone who has ever written with a pen, because none of them learned it except by Allah's teaching; in this way, it says, Allah joined His favour on man in creating him to His favour in teaching him, and so completed the favour.",
            "bn": "আল্লাহ কলম দিয়ে কাকে শিখিয়েছেন? কুরতুবী তিনটি জবাব উল্লেখ করেন। কা'ব আল-আহবার বলেছেন, তিনি আদম (আঃ), কারণ তিনিই প্রথম লিখেছিলেন। দাহহাক বলেছেন, তিনি ইদরীস (আঃ), আর তিনিই প্রথম লেখক। তৃতীয় জবাবটি কুরতুবী কারও নামে দেন না। এ মত অনুযায়ী কলম দিয়ে যে-ই কখনো লিখেছে, সবাই এর আওতায় পড়ে, কারণ আল্লাহ না শেখালে কেউ তা শিখত না। এভাবে আল্লাহ মানুষকে সৃষ্টি করার নিয়ামতের সঙ্গে তাকে শেখানোর নিয়ামত জুড়ে দিয়েছেন, আর নিয়ামতকে পূর্ণ করেছেন।"
          },
          {
            "en": "Ma'arif al-Qur'an reports the same disagreement, naming Ka'b al-Ahbar for Adam (AS) and ad-Dahhak for Idris (AS), and gives the third view as the skill of writing being a gift Allah grants to whomever He wills. Neither commentator weighs the first two against each other, and neither will be weighed here. What the three answers share matters more to a reader: whoever first wrote did not invent the craft. He was taught it, and so was everyone who learned it after him.",
            "bn": "মাআরিফুল কুরআনেও একই মতভেদ এসেছে। আদম (আঃ)-এর পক্ষে কা'ব আল-আহবারের নাম, ইদরীস (আঃ)-এর পক্ষে দাহহাকের নাম। তৃতীয় মতটি সেখানে এভাবে এসেছে: লেখার বিদ্যা আল্লাহর এক দান, যাকে ইচ্ছা তিনি তা দেন। প্রথম দুই মতের মধ্যে কোনটি অগ্রগণ্য, দুই তাফসীরের কোনোটিই তা বলেনি, এখানেও বলা হবে না। পাঠকের কাছে বড় কথা হলো তিনটি জবাবের মিলটুকু। প্রথম যিনি লিখেছেন, বিদ্যাটা তিনি আবিষ্কার করেননি। তাঁকে শেখানো হয়েছিল, আর তাঁর পরে যারা শিখেছে, তাদেরও।"
          }
        ]
      },
      {
        "h": {
          "en": "Without It, Nothing Would Stand",
          "bn": "কলম না থাকলে কিছুই টিকত না"
        },
        "p": [
          {
            "en": "Qatada's comment is the one early saying that both at-Tabari and al-Qurtubi bring for this verse. At-Tabari gives it with his chain, from Bishr, from Yazid, from Sa'id, from Qatada, who recited the surah's opening as far as taught by the pen and said: the pen is a great favour from Allah; without it, there would be no standing, and no living would be set right. In at-Tabari's printed text the subject of would not stand is missing. Al-Qurtubi's version, from Sa'id from Qatada, supplies it: no religion would stand.",
            "bn": "কাতাদার একটি মন্তব্যই এমন প্রাচীন বক্তব্য, যা তাবারী ও কুরতুবী দুজনেই এ আয়াতের অধীনে আনেন। তাবারী তা আনেন নিজের সনদে: বিশর, ইয়াযীদ, সাঈদ হয়ে কাতাদা। কাতাদা সূরার শুরু থেকে কলম দিয়ে শিখিয়েছেন পর্যন্ত তিলাওয়াত করে বলেন, কলম আল্লাহর এক মহা নিয়ামত। এটা না থাকলে কিছু টিকে থাকত না, জীবনযাত্রাও ঠিকঠাক চলত না। তাবারীর ছাপা পাঠে কী টিকত না, সেই শব্দটি নেই। কুরতুবী সাঈদ থেকে কাতাদার যে পাঠ আনেন, সেখানে শব্দটি আছে: দীন টিকে থাকত না।"
          },
          {
            "en": "Al-Qurtubi then spells out why. By this, he says, Allah showed the fullness of His generosity: He taught His servants what they did not know, moved them from the darkness of ignorance to the light of knowledge, and drew attention to the merit of writing, whose benefits only He can encompass. The sciences were not compiled, wisdom was not bound, the reports and sayings of earlier peoples were not kept, nor were Allah's revealed books, except by writing; and without it the affairs of religion and of the world would not be upright.",
            "bn": "কুরতুবী এরপর কারণটা খুলে বলেন। তাঁর ভাষায়, এর মাধ্যমে আল্লাহ তাঁর দানশীলতার পূর্ণতা দেখিয়েছেন। বান্দারা যা জানত না, তা তিনি তাদের শিখিয়েছেন, অজ্ঞতার অন্ধকার থেকে জ্ঞানের আলোয় নিয়ে এসেছেন। আর লেখার মর্যাদার দিকে দৃষ্টি ফিরিয়েছেন, যার উপকার তিনি ছাড়া কেউ গুনে শেষ করতে পারে না। বিদ্যাগুলো সংকলিত হয়েছে লেখার মাধ্যমেই। প্রজ্ঞার কথা বাঁধা পড়েছে, আগের জাতিগুলোর খবর ও কথা সংরক্ষিত হয়েছে, আল্লাহর নাযিল করা কিতাবগুলোও লেখা হয়েছে এরই মাধ্যমে। লেখা না থাকলে দীন ও দুনিয়ার কোনো কাজই সোজা থাকত না।"
          },
          {
            "en": "Ma'arif al-Qur'an carries the same thought into its own century and turns it into a complaint. Scholars of every age, it says, understood the pen's role in keeping and passing on knowledge and left behind a vast legacy of books, while in its own day students and scholars had neglected the skill, so that only a few among millions had mastered it. The complaint is Ma'arif's, made of its own time. The question beneath it reaches every reader who can write: what has the skill been used for?",
            "bn": "মাআরিফুল কুরআন একই চিন্তাকে নিজের যুগে টেনে আনে, আর তা হয়ে ওঠে আক্ষেপ। তার বক্তব্য, প্রতি যুগের আলেমরা জ্ঞান রক্ষা ও পৌঁছে দেওয়ায় কলমের ভূমিকা বুঝেছিলেন, তাই বইপত্রের বিশাল ভাণ্ডার রেখে গেছেন। অথচ তার নিজের সময়ে ছাত্র ও আলেমরা এ বিদ্যাকে অবহেলা করেছেন, ফলে লাখো মানুষের মধ্যে হাতেগোনা কয়েকজনই তাতে দক্ষ। আক্ষেপটা মাআরিফের, তার নিজের সময়কে নিয়ে। কিন্তু এর নিচে যে প্রশ্ন, তা লিখতে জানা প্রত্যেক পাঠকের কাছে পৌঁছায়: এ বিদ্যা আমি কোন কাজে লাগিয়েছি?"
          }
        ]
      },
      {
        "h": {
          "en": "Three Pens in Order",
          "bn": "পরপর তিনটি কলম"
        },
        "p": [
          {
            "en": "In a second discussion al-Qurtubi passes on, under the words our scholars said, a division of pens into three. The first is the pen Allah created by His hand and commanded to write. The second is the pens of the angels, placed in their hands, with which they write the decrees, the things that come to be, and people's deeds. The third is the pens of people, placed in their hands, with which they write their speech and reach their aims. Writing, he adds, belongs to bayan, clear expression, and bayan is particular to the children of Adam.",
            "bn": "দ্বিতীয় আলোচনায় কুরতুবী 'আমাদের আলেমরা বলেছেন' বলে কলমের তিনটি ভাগ তুলে ধরেন। প্রথমটি সেই কলম, যা আল্লাহ নিজ হাতে সৃষ্টি করে লেখার আদেশ দিয়েছেন। দ্বিতীয়টি ফেরেশতাদের কলম, যা তাঁদের হাতে দেওয়া হয়েছে। এ দিয়ে তাঁরা তাকদীর, ঘটে চলা বিষয় আর মানুষের আমল লেখেন। তৃতীয়টি মানুষের কলম, তাদের হাতে দেওয়া হয়েছে, যা দিয়ে তারা নিজেদের কথা লেখে আর প্রয়োজন মেটায়। কুরতুবী যোগ করেন, লেখা বায়ান বা স্পষ্ট প্রকাশেরই অংশ, আর বায়ান আদমসন্তানের বিশেষ বৈশিষ্ট্য।"
          },
          {
            "en": "Ma'arif al-Qur'an reproduces the three pens from al-Qurtubi. Both also mention a report from Mujahid, relayed from Abu 'Umar (Ma'arif reads Abu 'Amr), that counts the pen among four things created by Allah's hand; neither gives it a source or a grading, so it is only noted here. The pen gives its name to a later surah as well: 68:1 opens with an oath by the pen and what they inscribe, and a report at-Tabari gives from Mujahid names Nun wa-l-qalam as the next to come down.",
            "bn": "মাআরিফুল কুরআন কুরতুবী থেকেই তিনটি কলমের কথা এনেছে। দুটিতেই মুজাহিদের একটি বর্ণনা আছে, আবু উমর থেকে (মাআরিফে আবু আমর), যাতে আল্লাহর নিজ হাতে সৃষ্ট চারটি জিনিসের মধ্যে কলমকে গোনা হয়েছে। কেউই এর সূত্র বা মান উল্লেখ করেনি, তাই এখানে কেবল উল্লেখটুকুই থাকল। কলমের নামে একটি সূরাও আছে। ৬৮:১ শুরু হয় কলম আর তারা যা লেখে তার শপথ দিয়ে। আর তাবারী মুজাহিদ থেকে যে বর্ণনা আনেন, তাতে নূন ওয়াল-কালামকে বলা হয়েছে এর পরে নাযিল হওয়া সূরা।"
          }
        ]
      },
      {
        "h": {
          "en": "Written Above the Throne",
          "bn": "আরশের উপরে লেখা কথা"
        },
        "p": [
          {
            "en": "Al-Qurtubi then brings narrations about divine writing. The first is from Abu Hurayra (RA), and Muslim records it (2751) in the same Arabic wording al-Qurtubi uses. In it, when Allah created the creation, He wrote in His Book, which is with Him above the Throne: 'Verily, My mercy predominates My wrath.' Al-Bukhari has it as well (3194), opening with when Allah had completed the creation. Under a verse about the pen, the narration recalls what Allah wrote concerning Himself: that His mercy predominates.",
            "bn": "এরপর কুরতুবী আল্লাহর লেখা নিয়ে কয়েকটি বর্ণনা আনেন। প্রথমটি আবু হুরায়রা (রাঃ) থেকে। মুসলিম তা বর্ণনা করেছেন (২৭৫১), আর কুরতুবীর আরবি শব্দও হুবহু একই। তাতে আছে, আল্লাহ যখন সৃষ্টিকে সৃষ্টি করলেন, তখন তিনি তাঁর কিতাবে লিখলেন, যা আরশের উপরে তাঁর কাছে আছে: “নিশ্চয়ই আমার রহমত আমার ক্রোধের উপর প্রবল।” বুখারীতেও আছে (৩১৯৪), শুরুটা সেখানে এমন: আল্লাহ যখন সৃষ্টির কাজ সম্পন্ন করলেন। কলমের আয়াতের নিচে বর্ণনাটি মনে করিয়ে দেয়, আল্লাহ নিজের সম্পর্কে কী লিখে রেখেছেন: তাঁর রহমতই প্রবল।"
          },
          {
            "en": "Of the second al-Qurtubi says it is established, naming no collection: the first thing Allah created was the pen, and He told it to write. Abu Dawud records it (4700) from 'Ubada ibn as-Samit (RA), who told his son that he heard the Messenger of Allah ﷺ say: 'The first thing Allah created was the pen. He said to it: Write. It asked: What should I write, my Lord? He said: Write what was decreed about everything till the Last Hour comes.' Abu Dawud gives it no grading. At-Tirmidhi brings it by another route (2155) and calls it gharib from that route.",
            "bn": "দ্বিতীয়টি সম্পর্কে কুরতুবী বলেন, এটি প্রমাণিত, তবে কোনো গ্রন্থের নাম নেন না: আল্লাহ প্রথম কলম সৃষ্টি করেন এবং তাকে লিখতে বলেন। আবু দাউদ এটি বর্ণনা করেছেন (৪৭০০) উবাদা ইবনুস সামিত (রাঃ) থেকে। তিনি ছেলেকে বলেছিলেন, তিনি রাসূলুল্লাহ ﷺ-কে বলতে শুনেছেন: “আল্লাহ সর্বপ্রথম যা সৃষ্টি করেন তা কলম। তিনি তাকে বললেন: লেখো। সে বলল: হে আমার রব, কী লিখব? তিনি বললেন: কিয়ামত কায়েম হওয়া পর্যন্ত প্রতিটি জিনিসের তাকদীর লেখো।” আবু দাউদ এর কোনো মান উল্লেখ করেননি। তিরমিযী অন্য এক সূত্রে এটি এনেছেন (২১৫৫) এবং বলেছেন, এ সূত্রে হাদিসটি গরীব।"
          },
          {
            "en": "The third al-Qurtubi gives as Ibn Mas'ud's (RA), from the Sahih. It is in Muslim (2645), but there the words from the Prophet ﷺ are narrated by Hudhayfa ibn Asid al-Ghifari (RA); Ibn Mas'ud's part is his own saying that the wretched one is wretched in his mother's womb. In Hudhayfa's narration, after forty-two nights an angel is sent who asks his Lord about the child's sex, term and provision, writes what is decreed, and leaves with the scroll in his hand, adding nothing and taking nothing away. Al-Qurtubi adds 82:10 and 82:11, on the noble scribes.",
            "bn": "তৃতীয়টি কুরতুবী আনেন ইবন মাসঊদ (রাঃ)-এর বর্ণনা হিসেবে, সহীহ থেকে। বর্ণনাটি মুসলিমে আছে (২৬৪৫), কিন্তু সেখানে নবী ﷺ-এর কথাগুলো বর্ণনা করেছেন হুযায়ফা ইবন আসীদ আল-গিফারী (রাঃ)। ইবন মাসঊদ (রাঃ)-এর অংশ তাঁর নিজের উক্তি: হতভাগা সে, যে মায়ের পেটেই হতভাগা। হুযায়ফার বর্ণনায় বিয়াল্লিশ রাত পেরোলে একজন ফেরেশতা পাঠানো হয়। তিনি রবের কাছে জানতে চান সন্তান ছেলে না মেয়ে, তার আয়ু কত, রিযিক কী। যা ফয়সালা হয় তা লিখে নেন, তারপর খাতা হাতে বেরিয়ে যান, তাতে কিছু বাড়ানো হয় না, কমানোও হয় না। কুরতুবী সঙ্গে আনেন ৮২:১০ ও ৮২:১১, সম্মানিত লেখক ফেরেশতাদের কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Messenger Who Did Not Write",
          "bn": "যে রাসূল লিখতেন না"
        },
        "p": [
          {
            "en": "Al-Qurtubi's third discussion turns to the Messenger receiving these verses. Our scholars said, he writes, that the Arabs knew less of writing than any other people, and that among the Arabs al-Mustafa ﷺ, the Chosen, knew least of it; he was turned away from learning it so that his miracle would be more firmly established and his proof stronger. Al-Qurtubi refers back to his fuller treatment in al-'Ankabut; compare 29:48. In his reading, the Prophet's ﷺ not writing is a safeguard around the message, not a lack in the messenger.",
            "bn": "কুরতুবীর তৃতীয় আলোচনা সেই মানুষটিকে নিয়ে, যাঁর উপর এ আয়াতগুলো নাযিল হলো। তিনি লেখেন, আমাদের আলেমরা বলেছেন, আরবরা লেখা সম্পর্কে অন্য সব জাতির চেয়ে কম জানত। আর আরবদের মধ্যে সবচেয়ে কম জানতেন আল-মুস্তফা ﷺ। লেখা শেখা থেকে তাঁকে ফিরিয়ে রাখা হয়েছিল, যাতে তাঁর মুজিযা আরও দৃঢ় হয়, তাঁর দলিল আরও মজবুত হয়। এ বিষয়ে বিস্তারিত আলোচনার জন্য কুরতুবী সূরা আনকাবূতের দিকে ইঙ্গিত করেন; দেখুন ২৯:৪৮। তাঁর ব্যাখ্যায় নবী ﷺ-এর না লেখা রাসূলের কোনো ঘাটতি নয়, বরং বার্তাকে ঘিরে রাখা এক সুরক্ষা।"
          },
          {
            "en": "Ma'arif al-Qur'an, adapting al-Qurtubi, finds it significant that the pen should be praised in a Book revealed to a man who did not himself read or write. He was raised among people with little access to learning, it says, and was never given the chance to become literate; then prophethood came to him with a flow of knowledge and wisdom that the finest poets and orators of Arabia could not match. Any open-minded observer, Ma'arif argues, can see that such attainments were not acquired by his own effort but granted.",
            "bn": "মাআরিফুল কুরআন কুরতুবীর কথা ধরে বলে, তাৎপর্যপূর্ণ ব্যাপার হলো, কলমের প্রশংসা এসেছে এমন এক কিতাবে, যা নাযিল হয়েছে এমন মানুষের উপর যিনি নিজে পড়তে বা লিখতে জানতেন না। তিনি বড় হয়েছেন এমন লোকদের মধ্যে, যাদের কাছে বিদ্যার সুযোগ ছিল সামান্য। লেখাপড়া শেখার সুযোগ তিনি কখনো পাননি। তারপর নবুওয়াত এলো জ্ঞান ও প্রজ্ঞার এমন ধারা নিয়ে, আরবের সেরা কবি ও বক্তারাও যার সমকক্ষ হতে পারেনি। মাআরিফের যুক্তি, খোলা মনের যে কেউ দেখবে, এ অর্জন তাঁর নিজের চেষ্টার ফল নয়, এ ছিল দান।"
          },
          {
            "en": "Writing among his Companions is another matter. Abu Dawud records (3646) from 'Abd Allah ibn 'Amr (RA) that he used to write everything he heard from the Messenger of Allah ﷺ until Quraysh objected; when he mentioned it, the Prophet ﷺ pointed to his mouth and said: 'Write, by Him in Whose hand my soul lies, only right comes out from it.' Abu Dawud gives no grading, and the narration is general, not attached to this verse. Al-Qurtubi links a different report on writing to this verse, but names no source for it, so it is only mentioned.",
            "bn": "সাহাবিদের লেখার প্রসঙ্গ অবশ্য আলাদা। আবু দাউদ বর্ণনা করেছেন (৩৬৪৬), আবদুল্লাহ ইবন আমর (রাঃ) রাসূলুল্লাহ ﷺ থেকে যা শুনতেন সবই লিখে রাখতেন। কুরাইশরা আপত্তি করলে তিনি থেমে যান এবং বিষয়টি নবী ﷺ-কে জানান। তিনি আঙুল দিয়ে নিজের মুখের দিকে ইশারা করে বললেন: “লেখো। যাঁর হাতে আমার প্রাণ, তাঁর কসম, এ থেকে হক ছাড়া কিছু বের হয় না।” আবু দাউদ এর মান উল্লেখ করেননি, আর বর্ণনাটি সাধারণ, এ আয়াতের সঙ্গে যুক্ত নয়। কুরতুবী লেখা নিয়ে ভিন্ন একটি বর্ণনা এ আয়াতের সঙ্গে জোড়েন, কিন্তু তার কোনো সূত্র দেন না, তাই কেবল উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "The Pen Placed in My Hand",
          "bn": "আমার হাতে তুলে দেওয়া কলম"
        },
        "p": [
          {
            "en": "The verse names a tool and credits its use to Allah. Whatever I can read or write, and whoever taught me, the third answer in al-Qurtubi counts me among those taught by the pen, since none learns it except by His teaching. His list of what writing has preserved, from the sciences to the revealed books, is also a list of what reached me only because someone once wrote it down. Before I take pride in what I know, the verse asks a quieter question: who placed the pen in my hand?",
            "bn": "আয়াতটি একটি উপকরণের নাম নেয়, আর তার ব্যবহার শেখানোর কৃতিত্ব দেয় আল্লাহকে। আমি যতটুকুই পড়তে বা লিখতে পারি, যিনিই আমাকে শিখিয়ে থাকুন, কুরতুবীর উল্লেখ করা তৃতীয় জবাব আমাকেও কলম দিয়ে শেখানো মানুষের মধ্যে গোনে। কারণ তাঁর শেখানো ছাড়া কেউ তা শেখে না। লেখা যা কিছু রক্ষা করেছে বলে কুরতুবী তালিকা দেন, বিদ্যা থেকে নাযিল হওয়া কিতাব পর্যন্ত, সেটা আমার কাছে পৌঁছানো জিনিসেরও তালিকা। কেউ লিখে রেখেছিল বলেই তা পৌঁছেছে। নিজের জ্ঞান নিয়ে গর্ব করার আগে আয়াতটি নিচু স্বরে জিজ্ঞেস করে: কলমটা আমার হাতে কে তুলে দিল?"
          },
          {
            "en": "Al-Qurtubi's three pens also leave an order worth keeping in mind. The pen of decree wrote first; the angels' pens record what I do; my own pen comes last, and it writes on a page that is itself being written. Ibn Kathir ends his comment on the passage with two sayings he labels athar, one on recording knowledge and one on acting on what one knows, giving no source for either; they are noted here and nothing is built on them. What the verse itself asks is simpler: write what is true, and give thanks for having been taught to write at all.",
            "bn": "কুরতুবীর তিনটি কলম একটা ক্রমও মনে করিয়ে দেয়। তাকদীরের কলম লিখেছে সবার আগে। ফেরেশতাদের কলম লিখে রাখছে আমি যা করি। আমার নিজের কলম আসে সবার শেষে, আর সে যে পাতায় লেখে, সেই পাতাটাও লেখা হচ্ছে। ইবন কাসীর এ অংশের আলোচনা শেষ করেন দুটি উক্তি দিয়ে, যাকে তিনি আসার বলেন। একটি জ্ঞান লিখে রাখা নিয়ে, অন্যটি জানা অনুযায়ী আমল করা নিয়ে। কোনোটিরই সূত্র তিনি দেননি, তাই এখানে কেবল উল্লেখ থাকল, এর উপর কিছু দাঁড় করানো হলো না। আয়াত নিজে যা চায় তা আরও সহজ: সত্য লিখুন, আর লিখতে শেখানো হয়েছে বলে শুকরিয়া আদায় করুন।"
          }
        ]
      }
    ]
  },
  "96:5": {
    "sections": [
      {
        "h": {
          "en": "Two Verbs, Each Said Twice",
          "bn": "দুটি ক্রিয়া, দুবার করে"
        },
        "p": [
          {
            "en": "'Allama al-insana ma lam ya'lam: He taught man what he did not know. The verse is five Arabic words, and it steps forward from the one before it. 96:4 says that He taught by the pen. 96:5 takes up the same verb and says whom: taught man. The surah has already made this move once, with the word created, as the reflection on 96:2 shows. So its opening names two acts of the Lord, creating and teaching, and each time the second mention sets a human being beside the verb.",
            "bn": "আল্লামাল ইনসানা মা লাম ইয়া'লাম: তিনি মানুষকে শিখিয়েছেন, যা সে জানত না। আরবিতে আয়াতটি পাঁচ শব্দের, আর এটি এগোয় ঠিক আগের আয়াত থেকে। ৯৬:৪ বলে, তিনি কলম দিয়ে শিখিয়েছেন। ৯৬:৫ সেই একই ক্রিয়া আবার তুলে নিয়ে জানায়, কাকে: মানুষকে শিখিয়েছেন। 'সৃষ্টি করেছেন' কথাটি নিয়ে সূরায় একবার এমন হয়ে গেছে, ৯৬:২ আয়াতের আলোচনায় তা আছে। সূরার শুরুতে তাই রবের দুটি কাজের কথা পাই, সৃষ্টি করা আর শেখানো। দুবারই দ্বিতীয় উল্লেখে ক্রিয়ার পাশে এসে দাঁড়ায় মানুষ।"
          },
          {
            "en": "The two teaching verses also divide the work between them. 96:4 has an instrument, the pen, and leaves the learner unnamed. This verse names the learner and drops the instrument. As for the lesson, it is described only from the pupil's side, as what he did not know. That leaves two questions, and the commentators take up both: which man is this, and what was he taught? How the passage first came down is told in the reflection on 96:1, and the story of the pen in that on 96:4. Here the five words are enough.",
            "bn": "শেখানোর আয়াত দুটি নিজেদের মধ্যে কাজও ভাগ করে নিয়েছে। ৯৬:৪ আয়াতে উপকরণ আছে, কলম; কিন্তু কে শিখল তা বলা নেই। এ আয়াতে শিক্ষার্থীর নাম আছে, উপকরণটি নেই। আর পাঠটা কী, তা বলা হয়েছে কেবল ছাত্রের দিক থেকে: যা সে জানত না। তাতে দুটি প্রশ্ন থেকে যায়, আর তাফসীরকারেরা দুটিই তোলেন। এ মানুষ কে? তাকে কী শেখানো হয়েছিল? এ আয়াতগুলো প্রথম কীভাবে নাযিল হলো, তা আছে ৯৬:১ আয়াতের আলোচনায়। কলমের কথা আছে ৯৬:৪ আয়াতের আলোচনায়। এখানে এই পাঁচটি শব্দই যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "A Lesson With No Limit Set",
          "bn": "যে পাঠের সীমা টানা হয়নি"
        },
        "p": [
          {
            "en": "At-Tabari reads the verse through the one before it. Allah taught man script by the pen, he writes, when man had no knowledge of it, along with other things that He taught him and he had not known. He then brings one early voice in support, Ibn Zayd, who keeps to the first half: He taught man to write with the pen. At-Tabari's own sentence is the wider of the two. Writing is the example nearest to hand, because 96:4 has just named it, and the words along with other things leave room for the rest.",
            "bn": "তাবারী আয়াতটি পড়েন আগের আয়াতের সঙ্গে মিলিয়ে। তিনি লেখেন, আল্লাহ মানুষকে কলম দিয়ে লিখতে শিখিয়েছেন, যা সে জানত না। সেই সঙ্গে শিখিয়েছেন আরও অনেক কিছু, যা-ও তার জানা ছিল না। এর সমর্থনে তিনি প্রথম যুগের একজনের কথা আনেন, ইবন যায়দ। তিনি শুধু প্রথম অংশটুকুই বলেন: মানুষকে কলম দিয়ে লেখা শিখিয়েছেন। দুজনের মধ্যে তাবারীর নিজের বাক্যটিই বেশি প্রশস্ত। লেখা হলো সবচেয়ে কাছের উদাহরণ, কারণ ৯৬:৪ এইমাত্র কলমের নাম নিয়েছে। আর 'সেই সঙ্গে আরও অনেক কিছু' কথাটি বাকি সবকিছুর জন্য জায়গা রেখে দেয়।"
          },
          {
            "en": "Others name other contents. Al-Baghawi says the teaching was of the kinds of guidance and clear expression. As-Sa'di puts it in order. Allah brought man out of his mother's womb knowing nothing, gave him hearing, sight and a heart, and made the means of knowledge easy for him; then He taught him the Qur'an, taught him wisdom, and taught him by the pen. The Muyassar's line on this verse, about darkness and light, is given in the reflection on 96:1.",
            "bn": "অন্যেরা অন্য বিষয়ের নাম করেন। বাগাভী বলেন, শেখানো হয়েছে নানা রকমের হেদায়েত আর স্পষ্ট করে বলার ক্ষমতা। সা'দী ব্যাপারটা ধাপে ধাপে সাজান। আল্লাহ মানুষকে মায়ের পেট থেকে বের করেছেন এমন অবস্থায় যে সে কিছুই জানে না। তাকে দিয়েছেন কান, চোখ আর অন্তর, আর জ্ঞানের পথগুলো তার জন্য সহজ করেছেন। তারপর তাকে কুরআন শিখিয়েছেন, হিকমত শিখিয়েছেন, কলম দিয়ে শিখিয়েছেন। এ আয়াত নিয়ে মুয়াসসারের কথাটি অন্ধকার আর আলো নিয়ে, তা আছে ৯৬:১ আয়াতের আলোচনায়।"
          },
          {
            "en": "These answers do not push one another out. Script, guidance, clear speech, the Qur'an and wisdom can all stand under what he did not know, and the verse gives no list that would close the matter. At 55:4 at-Tabari argues openly that a gift stated without a limit should not be given one, and the reflection there sets out his reasoning. He does not repeat the argument here. Still, his added phrase does the same work, and a reader may place under it whatever he has truly been taught.",
            "bn": "এই জবাবগুলো একটি আরেকটিকে সরিয়ে দেয় না। লেখা, হেদায়েত, স্পষ্ট ভাষা, কুরআন, হিকমত: সবই 'যা সে জানত না' কথাটির নিচে জায়গা পায়। আয়াতে এমন কোনো তালিকা নেই যা বিষয়টা ওখানেই শেষ করে দেবে। ৫৫:৪ আয়াতে তাবারী খোলাখুলি যুক্তি দেন, যে দানের সীমা বলা হয়নি তাতে সীমা বসানো ঠিক নয়। সে আলোচনায় তাঁর যুক্তিটি বিস্তারিত আছে। এখানে তিনি যুক্তিটা আবার বলেননি। তবু তাঁর বাড়তি কথাটুকু একই কাজ করে। পাঠক সত্যিই যা কিছু শিখেছেন, তার সবই এর নিচে রাখতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What Adam Handed On",
          "bn": "আদম (আঃ) যা দিয়ে গেলেন"
        },
        "p": [
          {
            "en": "Who, then, is the man of this verse? Al-Qurtubi records three answers and introduces each with the words it is said. The first is Adam (AS), whom Allah taught the names of all things, as 2:31 tells. Al-Baghawi passes on the same answer, also as something said. Ma'arif al-Qur'an gives it from some scholars together with a reason: he was the first human being to whom knowledge was imparted. Ibn Kathir does not say that the word man here means Adam, though he too brings him in, and the reflection on 96:1 gives his remark.",
            "bn": "তাহলে এ আয়াতের মানুষটি কে? কুরতুবী তিনটি জবাব লিখেছেন, আর প্রতিটির আগে বলেছেন 'বলা হয়'। প্রথম জবাব আদম (আঃ), যাঁকে আল্লাহ সবকিছুর নাম শিখিয়েছিলেন, যেমনটা আছে ২:৩১ আয়াতে। বাগাভীও এই জবাব এনেছেন, সেটিও 'বলা হয়' বলে। মাআরিফুল কুরআন কয়েকজন আলেমের বরাতে কথাটি দেয়, সঙ্গে কারণও: তিনিই প্রথম মানুষ, যাঁকে জ্ঞান দেওয়া হয়েছিল। ইবন কাসীর বলেননি যে এখানে মানুষ মানে আদম (আঃ)। তবে তাঁর প্রসঙ্গ তিনিও এনেছেন, আর সে কথাটি আছে ৯৬:১ আয়াতের আলোচনায়।"
          },
          {
            "en": "Al-Qurtubi stays with this first answer longest. Allah taught Adam (AS), he writes, the name of every single thing in every language, and by this his merit appeared and his rank became clear. The scene with the angels belongs to the reflection that covers 2:31. What al-Qurtubi adds after it is the part that touches this verse most closely. Then his descendants inherited that knowledge, generation after generation, and people passed it on to people.",
            "bn": "এই প্রথম জবাবের কাছেই কুরতুবী সবচেয়ে বেশি সময় থামেন। তিনি লেখেন, আল্লাহ আদম (আঃ)-কে প্রতিটি জিনিসের নাম প্রতিটি ভাষায় শিখিয়েছিলেন। এতে তাঁর শ্রেষ্ঠত্ব প্রকাশ পায়, তাঁর মর্যাদা স্পষ্ট হয়। ফেরেশতাদের সঙ্গে সেই ঘটনার কথা আছে ২:৩১ আয়াতের আলোচনায়। এর পরে কুরতুবী যা যোগ করেন, এ আয়াতের সবচেয়ে কাছের কথা সেটাই। তারপর তাঁর সন্তানেরা এক প্রজন্মের পর আরেক প্রজন্ম সেই জ্ঞানের উত্তরাধিকার পেয়েছে, মানুষ তা তুলে দিয়েছে মানুষের হাতে।"
          },
          {
            "en": "On that reading the lesson was given once and is still being delivered. A child who learns the word for water from her grandmother stands at the near end of a very long line, and the grandmother once stood where the child stands now. The picture is ours, but the inheritance is al-Qurtubi's. It means that a verse about one man, far back at the beginning, does not leave the rest of us outside. We received what he was taught, and we received it by being taught.",
            "bn": "এই পাঠ অনুযায়ী শিক্ষাটা দেওয়া হয়েছিল একবার, কিন্তু আজও তা পৌঁছে চলেছে। যে শিশু দাদির মুখে শুনে পানি শব্দটা শেখে, সে দাঁড়িয়ে আছে বহু লম্বা এক সারির এ মাথায়। দাদিও একদিন ঠিক ওই জায়গাতেই দাঁড়িয়ে ছিলেন। ছবিটা আমাদের আঁকা, তবে উত্তরাধিকারের কথাটা কুরতুবীর। তাই আয়াতটি যদি একেবারে শুরুর একজন মানুষের কথাও বলে, আমরা কেউ বাইরে পড়ে থাকি না। তাঁকে যা শেখানো হয়েছিল আমরা তা পেয়েছি, আর পেয়েছি শেখার মধ্য দিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Teaching Still on Its Way",
          "bn": "যে শিক্ষা তখনো আসার পথে"
        },
        "p": [
          {
            "en": "The second answer brings the verse to its first hearer: man here is the Messenger Muhammad ﷺ. Al-Qurtubi and al-Baghawi both relate it, and both support it from 4:113, and He taught you what you did not know. Ma'arif al-Qur'an reports the view as well. The likeness is easy to hear in Arabic, 'allamaka ma lam takun ta'lam there and 'allama al-insana ma lam ya'lam here. What is said there to him directly would, on this reading, be said here about him.",
            "bn": "দ্বিতীয় জবাব আয়াতটিকে নিয়ে আসে তাঁর কাছে, যিনি এটি সবার আগে শুনেছিলেন: এখানে মানুষ মানে রাসূল মুহাম্মদ ﷺ। কুরতুবী ও বাগাভী দুজনেই কথাটি এনেছেন, আর দুজনেরই দলিল ৪:১১৩ আয়াত: আর তিনি আপনাকে শিখিয়েছেন, যা আপনি জানতেন না। মাআরিফুল কুরআনেও মতটির উল্লেখ আছে। আরবিতে মিলটা কানে ধরা পড়ে। ওখানে আল্লামাকা মা লাম তাকুন তা'লাম, এখানে আল্লামাল ইনসানা মা লাম ইয়া'লাম। এই পাঠ অনুযায়ী ওখানে যা সরাসরি তাঁকে বলা হয়েছে, এখানে তা বলা হচ্ছে তাঁর সম্পর্কে।"
          },
          {
            "en": "Al-Qurtubi then notices the timing. On this view, he says, what is meant by He taught you is the future, because this is among the first of what was revealed. The verb looks back, while the teaching it speaks of was still ahead. He says no more than that. To hear in the line a promise given at the threshold is our own step, not his. Almost all of the Qur'an had yet to come down when it was spoken, and a listener who knows the whole Book can hear in these five words how much was about to be taught.",
            "bn": "এরপর কুরতুবী সময়টার দিকে নজর দেন। তিনি বলেন, এই মত অনুযায়ী 'তিনি আপনাকে শিখিয়েছেন' কথাটির উদ্দেশ্য ভবিষ্যৎ, কারণ এটি একেবারে প্রথম দিকে নাযিল হওয়া অংশের মধ্যে পড়ে। ক্রিয়াটি পেছনের দিকে তাকায়, অথচ যে শিক্ষার কথা বলছে তা তখনো সামনে। তিনি এটুকুই বলেছেন। বাক্যটিকে দোরগোড়ায় দাঁড়িয়ে দেওয়া এক প্রতিশ্রুতি হিসেবে শোনা আমাদের নিজেদের ভাবনা, তাঁর নয়। কথাটি যখন বলা হয়, কুরআনের প্রায় সবটুকুই তখনো নাযিল হওয়া বাকি। পুরো কিতাব যিনি জানেন, তিনি এই পাঁচ শব্দে শুনতে পান কত কিছু শেখানো হতে চলেছে।"
          },
          {
            "en": "Nothing in this reading lowers him. 4:113 names the teaching beside the Book and the wisdom, and closes by saying that Allah's favour upon him has been great. To be taught by Allah is the honour itself. The reflection on 96:4 tells what the commentators say about his not writing, and that on 20:114 tells of the prayer he was given, my Lord, increase me in knowledge. The best of teachers among people was himself taught, and he was told to keep asking for more.",
            "bn": "এই পাঠে তাঁর মর্যাদা একটুও কমে না। ৪:১১৩ আয়াতে এই শেখানোর কথা এসেছে কিতাব আর হিকমতের পাশে। আয়াতটি শেষ হয় এই বলে যে তাঁর উপর আল্লাহর অনুগ্রহ অনেক বড়। আল্লাহর কাছ থেকে শেখা, এটাই তো সম্মান। তাঁর না লেখা নিয়ে তাফসীরকারেরা কী বলেন, তা আছে ৯৬:৪ আয়াতের আলোচনায়। আর তাঁকে যে দোয়া শেখানো হয়েছে, 'হে আমার রব, আমার জ্ঞান বাড়িয়ে দিন', তা আছে ২০:১১৪ আয়াতের আলোচনায়। মানুষের মধ্যে সেরা শিক্ষক যিনি, তাঁকেও শেখানো হয়েছে, আর আরও চাইতে বলা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Everyone Who Was Once Newborn",
          "bn": "একদিন যারা নবজাতক ছিল"
        },
        "p": [
          {
            "en": "The third answer in al-Qurtubi is the widest: the word is general, because of 16:78, Allah brought you out of the wombs of your mothers knowing nothing. As-Sa'di opens his comment with the same thought, and Ma'arif al-Qur'an quotes the same verse. On this reading the proof is every birth. No one has arrived already knowing, whatever they later became. The hearing, sight and hearts that 16:78 goes on to name have their own reflection there, and so does the newborn whom no person taught to cry or to feed.",
            "bn": "কুরতুবীর তৃতীয় জবাবটি সবচেয়ে ব্যাপক: শব্দটি সবার জন্য। দলিল ১৬:৭৮ আয়াত, আল্লাহ তোমাদের মায়েদের পেট থেকে বের করেছেন এমন অবস্থায় যে তোমরা কিছুই জানতে না। সা'দী তাঁর আলোচনা শুরু করেন এই একই ভাবনা দিয়ে, মাআরিফুল কুরআনও এ আয়াতটি উদ্ধৃত করে। এই পাঠে প্রতিটি জন্মই প্রমাণ। পরে যে যত বড়ই হোক, জেনে-শুনে কেউ দুনিয়ায় আসেনি। ১৬:৭৮ আয়াতে এরপর যে কান, চোখ আর অন্তরের কথা আছে, তার আলোচনা সেখানেই। যে নবজাতক কোনো মানুষের কাছে না শিখেই কাঁদে আর দুধ খায়, তার কথাও সেখানে।"
          },
          {
            "en": "Al-Qurtubi gives no verdict among the three, and al-Baghawi, who begins with the general wording, adds Adam (AS) and the Prophet ﷺ as things that are said. Each answer leans on a verse of its own: 2:31 for the first man, 4:113 for the last Messenger ﷺ, 16:78 for everybody. This page does not choose either. In all three the order of events is the same. First there is someone who does not know, then Allah teaches, and only after that is there anyone who knows.",
            "bn": "তিনটির মধ্যে কোনটি ঠিক, কুরতুবী সে রায় দেননি। বাগাভী শুরু করেন সাধারণ অর্থ দিয়ে, তারপর আদম (আঃ) আর নবী ﷺ-এর কথা যোগ করেন 'বলা হয়' বলে। প্রতিটি জবাবের পেছনে নিজস্ব আয়াত আছে: প্রথম মানুষের জন্য ২:৩১, শেষ রাসূল ﷺ-এর জন্য ৪:১১৩, আর সবার জন্য ১৬:৭৮। এ লেখাও কোনো একটিকে বেছে নিচ্ছে না। তিনটিতেই ঘটনার ধারা এক। আগে এমন কেউ, যে জানে না। তারপর আল্লাহ শেখান। জানা মানুষের দেখা মেলে কেবল এরও পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Instrument Is Mentioned",
          "bn": "কোনো মাধ্যমের নাম নেই"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an stops at what the verse leaves out. The verse before it named a particular means of teaching, the pen; this verse names none. The reason it gives is that the real teacher is Allah, whose ways of teaching are beyond counting, and that man is being taught from the very start of his life. It mentions the intellect, which it calls the greatest means of receiving knowledge, then the world around us with its signs of Allah's power, then revelation and inspiration, and then what a person knows by intuition, with no need of tongue or pen.",
            "bn": "আয়াতটি কী বলেনি, মাআরিফুল কুরআন সেখানে থামে। আগের আয়াতে শেখানোর নির্দিষ্ট এক মাধ্যমের নাম ছিল, কলম। এ আয়াতে কোনোটির নাম নেই। কারণ হিসেবে সেখানে বলা হয়, আসল শিক্ষক আল্লাহ, তাঁর শেখানোর পথ গুনে শেষ করা যায় না, আর মানুষ শিখছে জীবনের একেবারে শুরু থেকে। এরপর আসে কয়েকটি পথের কথা। আছে বুদ্ধি, যাকে বলা হয়েছে জ্ঞান পাওয়ার সবচেয়ে বড় মাধ্যম। আছে চারপাশের জগৎ, যেখানে আল্লাহর কুদরতের নিদর্শন ছড়ানো। আছে ওহী ও ইলহাম। আর আছে সহজাত জ্ঞান, যার জন্য মুখও লাগে না, কলমও লাগে না।"
          },
          {
            "en": "That silence is kind to many people. If 96:4 stood alone, someone who never learned to read might feel that the favour had passed them by. The next line does not mention the pen. The farmer who can tell from the soil when to sow, the midwife whose hands know what to do, the old man who has the Fatiha by ear and no letters at all: each was taught what they did not know. This step is ours and not Ma'arif's, but its list of means leaves ample room for it.",
            "bn": "এই না-বলাটুকু অনেক মানুষের জন্য মমতার। শুধু ৯৬:৪ আয়াতটি থাকলে যিনি কোনোদিন পড়তে শেখেননি, তাঁর মনে হতে পারত অনুগ্রহটা তাঁকে পাশ কাটিয়ে গেল। কিন্তু পরের আয়াতে কলমের কথা নেই। যে কৃষক মাটি দেখেই বোঝেন কখন বীজ বুনতে হবে, যে দাইয়ের হাত জানে কী করতে হবে, যে বৃদ্ধ একটি অক্ষরও চেনেন না অথচ শুনে শুনে সূরা ফাতিহা মুখস্থ করেছেন: তাঁরা প্রত্যেকেই শিখেছেন যা জানতেন না। এ কথাটুকু আমাদের, মাআরিফের নয়। তবে সেখানে মাধ্যমের যে তালিকা আছে, তাতে এর জন্য যথেষ্ট জায়গা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Add What He Knew Not?",
          "bn": "না জানার কথাটা কেন বলা"
        },
        "p": [
          {
            "en": "Only what is unknown can be taught, so the last three words of the verse seem to say nothing new. Ma'arif al-Qur'an raises the point itself and answers it, drawing on Mazhari. The words are there, probably, so that man will not suppose that the knowledge and skills Allah gave him came from his own effort. They make him recall a time when he knew nothing. Knowledge, it concludes, is not an excellence rooted in the person. It is the gift of the Creator and Master.",
            "bn": "যা অজানা, কেবল সেটাই তো শেখানো যায়। তাহলে আয়াতের শেষ তিনটি শব্দে নতুন কিছু বলা হলো কি? মাআরিফুল কুরআন নিজেই প্রশ্নটা তোলে, আর মাযহারীর সূত্রে জবাব দেয়। সম্ভবত কথাটা বলা হয়েছে এজন্য যে, আল্লাহর দেওয়া জ্ঞান আর দক্ষতাকে মানুষ যেন নিজের চেষ্টার ফল মনে না করে। শব্দগুলো তাকে সেই সময়টা মনে করিয়ে দেয়, যখন সে কিছুই জানত না। শেষ কথা হলো, জ্ঞান মানুষের ভেতরে গেঁথে থাকা নিজস্ব কোনো গুণ নয়। এ হলো স্রষ্টা ও মালিকের দান।"
          },
          {
            "en": "None of the commentaries read here ties a hadith to these words themselves, and the two unsourced sayings Ibn Kathir closes with are noted in the reflection on 96:4. A general narration, not attached to the verse, shows how far its point reaches. In al-Bukhari (122), Ubayy ibn Ka'b (RA) relates from the Prophet ﷺ that al-Khidr told Musa (AS) that each of them held knowledge Allah had taught him which the other did not know. The reflection on 18:68 gives the words, as another of al-Bukhari's routes (3401) has them. Even there, between two such servants, what each knew had been taught.",
            "bn": "এখানে পড়া কোনো তাফসীরই ঠিক এই শব্দগুলোর সঙ্গে কোনো হাদীস জুড়ে দেয়নি। ইবন কাসীর শেষে সূত্র ছাড়া যে দুটি কথা আনেন, তার উল্লেখ আছে ৯৬:৪ আয়াতের আলোচনায়। সাধারণ এক বর্ণনা, যা এ আয়াতের সঙ্গে যুক্ত নয়, দেখায় কথাটা কত দূর পৌঁছায়। বুখারীতে (১২২) উবাই ইবন কা'ব (রাঃ) নবী ﷺ থেকে বর্ণনা করেন, খিযির মূসা (আঃ)-কে বলেছিলেন, তাঁদের দুজনের কাছেই আল্লাহর শেখানো এমন জ্ঞান আছে যা অন্যজন জানেন না। কথাগুলো আছে ১৮:৬৮ আয়াতের আলোচনায়, বুখারীর আরেকটি সূত্রে (৩৪০১) যেভাবে এসেছে। এমন দুই বান্দার মধ্যেও, যে যা জানতেন তা শেখানো হয়েছিল বলেই জানতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "More Than Thanks Can Cover",
          "bn": "যে নিয়ামতের শোকর ফুরায় না"
        },
        "p": [
          {
            "en": "As-Sa'di ends with what the pen does for ordinary life. By it the sciences are preserved and rights are recorded, and what it writes goes to people as a messenger, standing in for speech. Then he turns to praise: to Allah belong praise and favour, for giving His servants blessings they can neither repay nor thank Him for enough. After these, he adds, Allah favoured them with sufficiency and ample provision. The surah itself turns next, at 96:6 and 96:7, to man overstepping when he thinks himself in need of nothing.",
            "bn": "সা'দী শেষ করেন সাধারণ জীবনে কলম কী কাজে লাগে তা দিয়ে। কলমে জ্ঞান সংরক্ষিত থাকে, মানুষের হক লেখা থাকে। কলমের লেখা মানুষের কাছে দূত হয়ে যায়, মুখের কথার জায়গা নেয়। তারপর তিনি প্রশংসায় ফেরেন: সব প্রশংসা ও অনুগ্রহ আল্লাহর, যিনি বান্দাদের এমন সব নিয়ামত দিয়েছেন যার প্রতিদান দেওয়ার সাধ্য তাদের নেই, শোকর করে শেষ করার সাধ্যও নেই। তিনি আরও বলেন, এর পরে আল্লাহ তাদের দিয়েছেন সচ্ছলতা আর প্রশস্ত রিযিক। সূরাটিও এরপর, ৯৬:৬ ও ৯৬:৭ আয়াতে, সেই মানুষের কথায় যায় যে নিজেকে অভাবমুক্ত ভেবে সীমা ছাড়ায়।"
          },
          {
            "en": "So the verse can be kept close at two moments. The first is when we are praised for what we know. Someone who remembers not knowing can accept a kind word and pass the credit upward. The second is when we teach. The slow pupil, the parent who cannot work the new telephone, the friend who has only begun to pray: each stands where we stood. Allah taught us from there. To explain a thing again, without a sigh, is a small way of thanking Him for having been taught.",
            "bn": "দুটি মুহূর্তে আয়াতটি কাছে রাখা যায়। প্রথমটি, যখন জ্ঞানের জন্য কেউ আমাদের প্রশংসা করে। না জানার দিনগুলো যার মনে আছে, সে ভালো কথাটুকু হাসিমুখে নেয়, আর কৃতিত্বটা ফিরিয়ে দেয় আল্লাহর দিকে। দ্বিতীয়টি, যখন আমরা কাউকে শেখাই। যে ছাত্রের বুঝতে সময় লাগে, যে মা-বাবা নতুন ফোনটা চালাতে পারেন না, যে বন্ধু সবে নামায ধরেছে: প্রত্যেকে দাঁড়িয়ে আছে ঠিক সেখানে, যেখানে একদিন আমরা ছিলাম। আল্লাহ আমাদের সেখান থেকেই শিখিয়েছেন। বিরক্ত না হয়ে আরেকবার বুঝিয়ে বলা, শেখার সুযোগ পাওয়ার জন্য এ-ও তাঁর এক ছোট্ট শোকর।"
          }
        ]
      }
    ]
  },
  "96:7": {
    "sections": [
      {
        "h": {
          "en": "A Reason in Three Words",
          "bn": "তিন শব্দে একটি কারণ"
        },
        "p": [
          {
            "en": "The verse is three Arabic words, an ra'ahu istaghna, and it cannot stand on its own. It hangs on the verse before it, 96:6: kalla, inna al-insana la-yatgha, no indeed, man transgresses. This verse supplies the reason, because he sees himself self-sufficient, and 96:8 answers at once: to your Lord is the return. The three read as one movement, a charge, its cause and the reply to it. This article stays with the middle verse and names the other two only as its setting.",
            "bn": "আয়াতটি আরবিতে মাত্র তিনটি শব্দ: আন রাআহুস তাগনা। একা এটি দাঁড়াতে পারে না, ঝুলে থাকে আগের আয়াতের উপর। ৯৬:৬ বলেছে, কাল্লা ইন্নাল ইনসানা লা-ইয়াতগা: না, মানুষ অবশ্যই সীমালঙ্ঘন করে। এ আয়াত দেয় তার কারণ: কারণ সে নিজেকে অভাবমুক্ত মনে করে। আর ৯৬:৮ সঙ্গে সঙ্গে জবাব দেয়: তোমার রবের কাছেই ফিরে যেতে হবে। তিনটি আয়াত মিলে একটিই চলন। অভিযোগ, তার কারণ, তারপর জবাব। এ লেখা থাকবে মাঝের আয়াতটির সঙ্গে, বাকি দুটি আসবে শুধু প্রেক্ষাপট হিসেবে।"
          },
          {
            "en": "The placement matters. The surah's first verses spoke of a Lord who created man from a clinging substance and taught him by the pen what he did not know. At-Tabari, commenting on the kalla of 96:6, reads it against exactly that background. This is not how man ought to be, he says: that his Lord should bless him by fashioning his creation and teaching him what he did not know, and then he disbelieves in the Lord who did this for him and transgresses against Him, an ra'ahu istaghna.",
            "bn": "আয়াতটি কোথায় বসেছে, সেটা গুরুত্বপূর্ণ। সূরার শুরুর আয়াতগুলো বলেছে এমন এক রবের কথা, যিনি মানুষকে সৃষ্টি করেছেন লেগে থাকা এক পিণ্ড থেকে, আর কলম দিয়ে শিখিয়েছেন যা সে জানত না। ৯৬:৬-এর কাল্লা শব্দের ব্যাখ্যায় তাবারী ঠিক এই পটভূমিতেই কথাটা পড়েন। তিনি বলেন, মানুষের এমন হওয়া সাজে না। তার রব তাকে সুন্দর গড়ন দিয়ে আর অজানা জিনিস শিখিয়ে অনুগ্রহ করলেন, অথচ সে সেই রবকেই অস্বীকার করে, তাঁর বিরুদ্ধেই সীমা ছাড়ায়, আন রাআহুস তাগনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Because He Sees, or When",
          "bn": "কারণ, নাকি যখন"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens with the grammar: an ra'ahu means li-an ra'a nafsahu, because he saw himself. Al-Baghawi says the same in a word, glossing an as li-an, because. Al-Qurtubi adds that the lam has been dropped from the phrase, and gives a parallel from ordinary speech: as one says, you will surely transgress if you see your wealth. On this reading the verse states the cause of the transgression named in 96:6, and the small word an carries the weight of that because.",
            "bn": "কুরতুবী শুরু করেন ব্যাকরণ দিয়ে। আন রাআহু মানে লি-আন রাআ নাফসাহু, অর্থাৎ যেহেতু সে নিজেকে দেখেছে। বাগাভী একই কথা বলেন এক শব্দে: আন মানে লি-আন, কারণ। কুরতুবী আরও জানান, বাক্যটি থেকে লাম অক্ষরটি বাদ পড়েছে। নজির দেন রোজকার কথা থেকে: যেমন বলা হয়, তোমরা নিজেদের সম্পদ দেখলে অবশ্যই সীমা ছাড়াবে। এ পাঠে আয়াতটি ৯৬:৬-এ বলা সীমালঙ্ঘনের কারণ জানায়। ছোট্ট শব্দ আন বহন করে সেই 'কারণ'-এর পুরো ভার।"
          },
          {
            "en": "Others phrase the link as a moment rather than a cause. Ibn Kathir's Arabic comment reads: idha ra'a nafsahu qad istaghna wa kathura maluhu, when he sees himself to have become self-sufficient and his wealth has grown. As-Sa'di also uses idha, when. The Muyassar says that man oversteps the bounds of Allah when wealth makes him insolent. Ma'arif al-Qur'an translates with because; the abridged English Ibn Kathir uses when. The two framings sit close together, and this article records both without choosing between them.",
            "bn": "অন্যরা যোগসূত্রটা বলেন সময় দিয়ে, কারণ দিয়ে নয়। ইবন কাসীরের আরবি ব্যাখ্যা: ইযা রাআ নাফসাহু কাদিস তাগনা ওয়া কাসুরা মালুহু, যখন সে দেখে যে সে অভাবমুক্ত হয়ে গেছে আর তার সম্পদ বেড়েছে। সা'দীও লেখেন ইযা, অর্থাৎ যখন। মুয়াসসার বলে, সম্পদ যখন মানুষকে উদ্ধত করে তোলে, তখন সে আল্লাহর বেঁধে দেওয়া সীমা পেরিয়ে যায়। মাআরিফুল কুরআনের ইংরেজি অনুবাদে আছে 'কারণ', আর ইবন কাসীরের সংক্ষিপ্ত ইংরেজিতে 'যখন'। দুটি ধরন খুব কাছাকাছি। এ লেখা দুটোই উল্লেখ করে, কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "He Saw Himself",
          "bn": "সে নিজেকে দেখল"
        },
        "p": [
          {
            "en": "Ra'ahu is literally he saw him, and the pronoun turns back on the one who sees. Al-Qurtubi and al-Baghawi both gloss it as ra'a nafsahu, he saw himself. Al-Qurtubi then relays the grammarian al-Farra' on why the verse did not say ra'a nafsahu, as one says qatala nafsahu, he killed himself. Ra'a here, al-Farra' explains, is one of the verbs that take both a noun and a predicate, like zann, supposing, and hisban, reckoning, so it does not stop at a single object.",
            "bn": "রাআহু শব্দের আক্ষরিক অর্থ 'সে তাকে দেখল', আর সর্বনামটি ফিরে যায় যে দেখছে তার দিকেই। কুরতুবী ও বাগাভী দুজনেই এর ব্যাখ্যা দেন রাআ নাফসাহু, সে নিজেকে দেখল। এরপর কুরতুবী ব্যাকরণবিদ ফাররার ব্যাখ্যা আনেন: আয়াতে কেন রাআ নাফসাহু বলা হলো না, যেমন বলা হয় কাতালা নাফসাহু, সে আত্মহত্যা করল? ফাররা বলেন, এখানে রাআ সেই ক্রিয়াগুলোর একটি যার লাগে একটি বিশেষ্য আর একটি বিধেয়। যেমন যান্ন, ধারণা করা, আর হিসবান, গণ্য করা। তাই একটিমাত্র কর্মে এসে এটি থেমে যায় না।"
          },
          {
            "en": "In this class of verbs, al-Farra' goes on, the Arabs drop the word nafs and say ra'aytuni and hasibtuni, I saw myself, I reckoned myself, or mata taraka kharijan, when do you see yourself going out. For the reader, the upshot is that the seeing in this verse is a judgment, not sight with the eyes: he regards himself as needless. The English commentaries carry the same sense in their verbs. Ibn Kathir's abridgement has considers himself, and Ma'arif al-Qur'an has deems himself.",
            "bn": "ফাররা আরও বলেন, এই জাতের ক্রিয়ায় আরবরা নাফস শব্দটা ফেলে দেয়। তারা বলে রাআইতুনী, হাসিবতুনী: আমি নিজেকে দেখলাম, নিজেকে গণ্য করলাম। কিংবা বলে, মাতা তারাকা খারিজান, কখন তুমি নিজেকে বের হতে দেখছ? পাঠকের জন্য এর সারকথা হলো, এ আয়াতের দেখা চোখের দেখা নয়, মনের রায়। সে নিজেকে অভাবহীন বলে গণ্য করে। ইংরেজি তাফসীরগুলোও তাদের ক্রিয়াপদে এই অর্থ ধরে রেখেছে। ইবন কাসীরের সংক্ষিপ্ত সংস্করণে আছে 'নিজেকে গণ্য করে', আর মাআরিফুল কুরআনে আছে 'নিজেকে মনে করে'।"
          },
          {
            "en": "Al-Qurtubi also records a difference in recitation. Mujahid, Humayd, and Qunbul transmitting from Ibn Kathir read ra'ahu with the hamza shortened, without its long vowel. The rest of the readers recite it with the hamza lengthened, as it is printed today, and al-Qurtubi calls that the preferred reading. He records the difference as one of pronunciation and draws no separate meaning from it, so the picture stays the same: a man who looks at himself and concludes that he needs nothing.",
            "bn": "কুরতুবী তিলাওয়াতের একটি পার্থক্যও উল্লেখ করেন। মুজাহিদ, হুমাইদ, আর ইবন কাসীরের সূত্রে কুনবুল রাআহু পড়েছেন হামযা খাটো করে, দীর্ঘ স্বর ছাড়া। বাকি কারীরা পড়েন হামযা টেনে, যেভাবে আজ ছাপা হয়। কুরতুবী এই পাঠকেই অগ্রগণ্য বলেছেন। তিনি পার্থক্যটা লিখেছেন উচ্চারণের পার্থক্য হিসেবে, এ থেকে আলাদা কোনো অর্থ বের করেননি। তাই ছবিটা একই থাকে: এক মানুষ নিজের দিকে তাকায়, আর সিদ্ধান্তে পৌঁছে যায় যে তার কিছুই দরকার নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Needless Through What?",
          "bn": "কীসের জোরে অভাবহীন?"
        },
        "p": [
          {
            "en": "Istaghna shares its letters with ghina, the word al-Qurtubi's own example uses for wealth. His first gloss is concrete: istaghna, that is, he became a possessor of wealth and riches, sara dha malin wa tharwa. Ibn Kathir's Arabic adds that his wealth grew, wa kathura maluhu. The Muyassar names the turn in a single verb: when wealth makes him insolent, abtarahu al-ghina. On these readings the means of the self-sufficiency is property, and the danger lies in what it does to the person holding it.",
            "bn": "ইসতাগনা শব্দের অক্ষরগুলো গিনা শব্দেও আছে, আর কুরতুবীর নিজের নজিরে গিনা মানে সম্পদ। তাঁর প্রথম ব্যাখ্যা একেবারে বাস্তব: ইসতাগনা মানে সে সম্পদ ও বিত্তের মালিক হলো, সারা যা মালিন ওয়া সারওয়া। ইবন কাসীরের আরবি ব্যাখ্যায় যোগ হয়েছে, তার সম্পদ বেড়ে গেল, ওয়া কাসুরা মালুহু। মুয়াসসার মোড় ঘোরার মুহূর্তটা ধরে এক ক্রিয়ায়: আবতারাহুল গিনা, সম্পদ তাকে উদ্ধত করে তুলল। এসব পাঠে স্বনির্ভরতার উপকরণ হলো ধনসম্পদ। আর বিপদটা সম্পদ হাতে পাওয়া মানুষটির ভেতরে তা যা ঘটায়, সেখানে।"
          },
          {
            "en": "Al-Qurtubi then gives a second reading, introduced with qila, it is said: he saw himself self-sufficient through his clan, his supporters and his helpers, bil-'ashira wal-ansar wal-a'wan. On this view the needlessness rests not on money but on people at his back. Ma'arif al-Qur'an widens the frame in its own words: so long as man is in need of others he walks straight, but when he thinks that he does not need anyone, he tends towards transgression, wrongdoing, tyranny and oppression.",
            "bn": "এরপর কুরতুবী আরেকটি ব্যাখ্যা আনেন 'কীলা', অর্থাৎ 'বলা হয়' কথাটি দিয়ে। সে নিজেকে অভাবমুক্ত দেখল তার গোত্র, সমর্থক আর সহযোগীদের জোরে, বিল-আশীরাতি ওয়াল-আনসারি ওয়াল-আ'ওয়ান। এ মতে অভাবহীনতার ভিত্তি টাকা নয়, পেছনে দাঁড়ানো মানুষ। মাআরিফুল কুরআন নিজের ভাষায় পরিসরটা আরও বড় করে। যতক্ষণ মানুষ অন্যের মুখাপেক্ষী থাকে, সে সোজা পথে চলে। কিন্তু যখন ভাবে যে তার কাউকে দরকার নেই, তখন সে ঝুঁকে পড়ে সীমালঙ্ঘন, অন্যায়, স্বেচ্ছাচার আর জুলুমের দিকে।"
          },
          {
            "en": "As-Sa'di places the stress on the person rather than the possession. It is man, li-jahlihi wa zulmihi, out of his ignorance and his wrongdoing, who on seeing himself rich transgresses, oversteps and turns haughtily away from guidance, tajabbara 'an al-huda. Whatever the means each commentator names, the verse's own verb keeps the fault in one place. It does not say he became rich and so transgressed. It says ra'ahu, he saw himself so, and the transgression follows the seeing.",
            "bn": "সা'দী জোর দেন সম্পদের উপর নয়, মানুষটির উপর। মানুষ নিজের অজ্ঞতা আর জুলুমের কারণে, লি-জাহলিহী ওয়া যুলমিহী, নিজেকে ধনী দেখলেই সীমা ছাড়ায়, বাড়াবাড়ি করে, আর অহংকারে হিদায়াত থেকে মুখ ফিরিয়ে নেয়, তাজাব্বারা আনিল হুদা। প্রত্যেক মুফাসসির যে উপকরণের কথাই বলুন, আয়াতের নিজের ক্রিয়াপদ দোষটাকে রাখে একটিমাত্র জায়গায়। আয়াত বলে না যে সে ধনী হলো, তাই সীমা ছাড়াল। বলে রাআহু, সে নিজেকে তেমন দেখল। সীমালঙ্ঘন আসে সেই দেখার পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Overstepping Looked Like",
          "bn": "সীমালঙ্ঘনের চেহারা"
        },
        "p": [
          {
            "en": "Al-Baghawi brings two early voices that make the transgression visible. Al-Kalbi says that he rises from one rank to the next in clothing, food and the like. Muqatil says that the verse was revealed about Abu Jahl: whenever he came by wealth he added to his clothes, his mount and his food, and that was his tughyan, his transgression. Both describe a life lifted a level each time the means allowed, and both report what the person did, not a judgment on the means themselves.",
            "bn": "বাগাভী দুজন প্রাচীন ব্যাখ্যাকারের কথা আনেন, যাঁদের কথায় সীমালঙ্ঘন চোখে দেখা যায়। কালবী বলেন, পোশাক, খাবার আর এমন সব জিনিসে সে একটা ধাপ থেকে আরেক ধাপে ওঠে। মুকাতিল বলেন, আয়াতটি নাজিল হয়েছে আবু জাহল সম্পর্কে। যখনই সে সম্পদ পেত, পোশাক, বাহন আর খাবারে বাড়িয়ে দিত। এটাই ছিল তার তুগইয়ান, তার সীমালঙ্ঘন। দুজনেই বর্ণনা দেন এমন জীবনের, যা উপায় হাতে এলেই এক ধাপ উঁচুতে উঠে যায়। দুজনেই বলেন মানুষটি কী করেছে, উপায়গুলো সম্পর্কে কোনো রায় দেন না।"
          },
          {
            "en": "Ibn Kathir's abridged English names the inner state: Allah informs that man is very pleased, most evil, scornful and transgressive when he considers himself self-sufficient and having an abundance of wealth. On the next verse, which this article only names, he says that Allah threatens and admonishes him: He will hold you accountable for your wealth, as to where you obtained it from and how you spent it. The Muyassar, which treats 96:7 and 96:8 together, draws the same line: let every tyrant know that the destination is to Allah.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ভেতরের অবস্থাটার নাম দেয়। আল্লাহ জানাচ্ছেন, মানুষ যখন নিজেকে স্বয়ংসম্পূর্ণ আর প্রচুর সম্পদের মালিক মনে করে, তখন সে হয়ে ওঠে আত্মতুষ্ট, নিকৃষ্ট, অবজ্ঞাপরায়ণ আর সীমালঙ্ঘনকারী। পরের আয়াত, যার শুধু নাম নেয় এ লেখা, সেখানে তিনি বলেন আল্লাহ তাকে হুমকি দেন, সতর্ক করেন: তিনি তোমার সম্পদের হিসাব নেবেন, কোথা থেকে এনেছ আর কীভাবে খরচ করেছ। মুয়াসসার ৯৬:৭ ও ৯৬:৮ একসঙ্গে ব্যাখ্যা করে একই রেখা টানে: প্রত্যেক সীমালঙ্ঘনকারী জেনে রাখুক, শেষ গন্তব্য আল্লাহর কাছেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Mankind, or One Makkan?",
          "bn": "সব মানুষ, নাকি একজন মক্কাবাসী?"
        },
        "p": [
          {
            "en": "Whom does the verse describe? Most of the commentators consulted here keep the subject general. At-Tabari, as-Sa'di and the Muyassar all speak of al-insan, man, and Ibn Kathir's abridgement turns to Abu Jahl only at 96:9, under a heading of its own. Muqatil, as al-Baghawi reports him, says the verse came down about Abu Jahl. Ma'arif al-Qur'an holds the two together: the verse immediately refers to a particular person, Abu Jahl, yet the statement is general and draws man's attention to one of his weaknesses.",
            "bn": "আয়াতটি কার ছবি আঁকে? যেসব তাফসীর আনা হয়েছে, তার বেশিরভাগ বিষয়টাকে সাধারণ রাখে। তাবারী, সা'দী আর মুয়াসসার সবাই বলেন আল-ইনসান, মানুষ। ইবন কাসীরের সংক্ষিপ্ত সংস্করণ আবু জাহলের প্রসঙ্গে যায় কেবল ৯৬:৯-এ এসে, আলাদা শিরোনামে। বাগাভীর বর্ণনায় মুকাতিল বলেন, আয়াতটি নাজিল হয়েছে আবু জাহল সম্পর্কে। মাআরিফুল কুরআন দুটি মতই একসঙ্গে ধরে। আয়াতের তাৎক্ষণিক লক্ষ্য একজন নির্দিষ্ট ব্যক্তি, আবু জাহল। কিন্তু বক্তব্যটা সাধারণ, মানুষের একটি দুর্বলতার দিকে তা সবার দৃষ্টি ফেরায়।"
          },
          {
            "en": "Ibn Kathir also cites a report of Abu Hurayrah, which he notes Muslim recorded, about Abu Jahl's threat against the Prophet ﷺ while he prayed. At its end the narrator says that Allah then revealed the passage from 96:6 to near the surah's close, adding that they did not know whether this was part of Abu Hurayrah's report or something conveyed to him from another source. Muslim 2797 confirms it. It is long and concerns mostly the later verses, so this article names it rather than quote a clipped version.",
            "bn": "ইবন কাসীর আবু হুরায়রা (রাঃ)-এর একটি বর্ণনাও আনেন, আর জানান যে মুসলিমও এটি সংকলন করেছেন। তাতে আছে নবী ﷺ নামাজে থাকা অবস্থায় আবু জাহলের হুমকির কথা। বর্ণনার শেষে বর্ণনাকারী বলেন, তখন আল্লাহ ৯৬:৬ থেকে সূরার প্রায় শেষ পর্যন্ত অংশটি নাজিল করলেন। সঙ্গে এটাও বলেন, তাঁরা জানেন না কথাটা আবু হুরায়রার বর্ণনারই অংশ, নাকি অন্য কোনো সূত্রে তাঁর কাছে পৌঁছেছে। মুসলিম ২৭৯৭-এ বর্ণনাটি মিলেছে। কিন্তু এটি দীর্ঘ, আর এর বেশিরভাগ পরের আয়াতগুলো নিয়ে। তাই এ লেখা কাটছাঁট করে উদ্ধৃতি না দিয়ে শুধু উল্লেখ করে।"
          },
          {
            "en": "The narration the sources bring in this passage belongs mainly to 96:9 onward, and nothing here rests on it. What the sources give, then, is a verse about man in general that Muqatil tied to one man of Makkah, and that Ma'arif al-Qur'an reads as both at once. The article does not settle between them; each reading is reported under its own name.",
            "bn": "এই অংশে সূত্রগুলো যে বর্ণনা আনে, তা মূলত ৯৬:৯ ও তার পরের আয়াতের, আর এখানে কিছুই তার উপর দাঁড়িয়ে নেই। সূত্রগুলো যা দেয় তা হলো: সাধারণভাবে মানুষ সম্পর্কে একটি আয়াত, যাকে মুকাতিল মক্কার একজন মানুষের সঙ্গে জুড়েছেন, আর মাআরিফুল কুরআন যাকে দুইভাবেই একসঙ্গে পড়ে। এ লেখা তাদের মাঝে মীমাংসা করে না। প্রতিটি মত তার নিজের নামেই উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Verse Hands No One",
          "bn": "যে অধিকার আয়াত কাউকে দেয় না"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks only of what it names: a human being who, on seeing himself in no need, oversteps. Where the sources connect it with Abu Jahl, they speak of one man in the Prophet's ﷺ own lifetime. The verse licenses nothing against any living person or community. It gives no one a warrant to point at a wealthy neighbour, a powerful family or a class of people and announce that they are the man of 96:7. Judgment belongs to the Lord to whom, as 96:8 says, is the return.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি ঠিক ততটুকুই বর্ণনা করে, যতটুকু এর পাঠে আছে: এমন এক মানুষ, যে নিজেকে অভাবহীন দেখে সীমা ছাড়ায়। সূত্রগুলো যেখানে একে আবু জাহলের সঙ্গে জোড়ে, সেখানে কথা নবী ﷺ-এর জীবদ্দশার একজন মানুষকে নিয়ে। কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। ধনী প্রতিবেশী, প্রভাবশালী পরিবার বা কোনো শ্রেণির মানুষের দিকে আঙুল তুলে 'এরাই ৯৬:৭-এর সেই লোক' বলার অধিকার এটি কাউকে দেয় না। বিচার তো সেই রবের, ৯৬:৮ যেমন বলে, যাঁর কাছেই ফিরে যেতে হবে।"
          },
          {
            "en": "Nor does this article pass a verdict on anyone's wealth or independence. The commentators quoted here describe what happens when the seeing goes wrong. Ma'arif al-Qur'an remarks that this is generally the behaviour of the affluent, of officials and of people with many children, friends or servants; that is its observation, reported as such. The verse's own words fix the fault in one inward act, ra'ahu, he saw himself. That act is open to anyone, with much or with little, and the next section turns to it only as this article's own reading.",
            "bn": "কারও সম্পদ বা স্বাধীনতা নিয়েও এ লেখা কোনো রায় দেয় না। এখানে উদ্ধৃত মুফাসসিররা বর্ণনা করেন, দেখাটা ভুল দিকে গেলে কী ঘটে। মাআরিফুল কুরআন মন্তব্য করে, সাধারণত সচ্ছল লোক, সরকারি কর্মকর্তা, আর যাদের সন্তান, বন্ধু বা চাকর-বাকর বেশি, তাদের আচরণ এমন হয়। এটা মাআরিফের পর্যবেক্ষণ, এখানে সেভাবেই উল্লেখ করা হলো। আয়াতের নিজের শব্দ দোষটাকে বেঁধে রাখে ভেতরের একটিমাত্র কাজে: রাআহু, সে নিজেকে দেখল। বেশি থাকুক বা কম, এ কাজ যে কারও দ্বারা হতে পারে। পরের অংশ এ নিয়ে কথা বলে কেবল এ লেখার নিজস্ব পাঠ হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning the Mirror Inward",
          "bn": "আয়না ঘুরুক নিজের দিকে"
        },
        "p": [
          {
            "en": "What follows is this article's own reading, not a claim of the commentators. The verse does not ask me whether I am rich. It asks how I see myself once something has been given: a salary, a degree, a following, a family that stands behind me. Al-Qurtubi's two glosses, wealth and supporters, between them cover much of what people lean on. The test, as I read it, is whether that leaning slowly hardens into a belief that I no longer need Him who created me and taught me.",
            "bn": "এর পরের কথাগুলো এ লেখার নিজস্ব পাঠ, মুফাসসিরদের দাবি নয়। আয়াত আমাকে জিজ্ঞেস করে না আমি ধনী কি না। জিজ্ঞেস করে, কিছু হাতে আসার পর আমি নিজেকে কীভাবে দেখি। হতে পারে বেতন, ডিগ্রি, অনুসারী, কিংবা পেছনে দাঁড়ানো পরিবার। কুরতুবীর দুই ব্যাখ্যা, সম্পদ আর সমর্থক, মিলে মানুষ যার উপর ভর দেয় তার অনেকটাই ধরে ফেলে। আমার পাঠে পরীক্ষাটা হলো, সেই ভর দেওয়া কি ধীরে ধীরে এই বিশ্বাসে জমে যাচ্ছে যে, যিনি আমাকে সৃষ্টি করেছেন আর শিখিয়েছেন, তাঁকে আমার আর দরকার নেই?"
          },
          {
            "en": "Still on this article's own reading, two habits seem to guard against that belief. One is to keep asking Allah for the things I could, on paper, manage myself, so that the asking does not shrink as the means grow. The other is to keep the next verse close: to your Lord is the return. Ibn Kathir's gloss on it, that one will be asked where the wealth came from and how it was spent, turns a feeling of independence back into a question that will one day need an answer.",
            "bn": "এটাও এ লেখার নিজস্ব পাঠ: দুটি অভ্যাস সেই বিশ্বাস থেকে আগলে রাখতে পারে বলে মনে হয়। একটি হলো, কাগজে-কলমে যা নিজেই সামলাতে পারি, সেগুলোর জন্যও আল্লাহর কাছে চাইতে থাকা। তাহলে উপায় যত বাড়ুক, চাওয়া ছোট হয়ে আসবে না। দ্বিতীয়টি হলো পরের আয়াতটা কাছে রাখা: তোমার রবের কাছেই ফিরে যেতে হবে। ইবন কাসীর এর ব্যাখ্যায় বলেন, সম্পদ কোথা থেকে এল আর কীভাবে খরচ হলো, সে প্রশ্ন করা হবে। এ কথা স্বনির্ভরতার অনুভূতিকে আবার এমন এক প্রশ্নে ফিরিয়ে দেয়, যার উত্তর একদিন দিতেই হবে।"
          }
        ]
      }
    ]
  },
  "96:8": {
    "sections": [
      {
        "h": {
          "en": "The Reply After the Charge",
          "bn": "অভিযোগের পরে জবাব"
        },
        "p": [
          {
            "en": "Inna ila rabbika ar-ruj'a: indeed, to your Lord is the return. The verse is four Arabic words, and it comes straight after two verses that make a charge. 96:6 says that man oversteps, and 96:7 gives the reason: because he sees himself self-sufficient. This verse adds no third accusation. It names a destination. The article on 96:7 has already followed the commentators through the charge, so this one stays with the reply and names its neighbours only as its setting.",
            "bn": "ইন্না ইলা রব্বিকার রুজআ: নিশ্চয়ই আপনার রবের দিকেই ফিরে যাওয়া। আরবিতে আয়াতটি চারটি শব্দের। ঠিক আগের দুই আয়াতে একটা অভিযোগ উঠেছে। ৯৬:৬ বলেছে, মানুষ সীমা ছাড়িয়ে যায়। ৯৬:৭ তার কারণ দেখিয়েছে: সে নিজেকে অভাবমুক্ত মনে করে। এ আয়াত তৃতীয় কোনো অভিযোগ যোগ করে না, বরং একটা গন্তব্যের নাম বলে। অভিযোগের দিকটা তাফসীরকারদের সঙ্গে মিলিয়ে ৯৬:৭-এর লেখায় আগেই দেখা হয়েছে। তাই এ লেখা থাকবে জবাবটির সঙ্গে, আশপাশের আয়াত আসবে শুধু প্রেক্ষাপট হয়ে।"
          },
          {
            "en": "The surah opened by telling the Prophet ﷺ to read in the name of a Lord who created and who taught by the pen. Then 96:6 turned to a man who takes the gifts and forgets the Giver. Here the word Lord comes back, rabbika, your Lord, and in the Arabic order it is heard before the return itself. The ending, ar-ruj'a, carries the same long final vowel as yatgha and istaghna before it and yanha and salla after it, so the reply sounds in the same key as the charge.",
            "bn": "সূরার শুরুতে নবী ﷺ-কে বলা হয়েছিল সেই রবের নামে পড়তে, যিনি সৃষ্টি করেছেন, যিনি কলম দিয়ে শিখিয়েছেন। তারপর ৯৬:৬ ফিরল এমন এক মানুষের দিকে, যে দান নেয় কিন্তু দাতাকে ভুলে যায়। এ আয়াতে রব শব্দটা আবার ফিরে এসেছে: রব্বিকা, আপনার রব। আরবি বাক্যে ফিরে যাওয়ার কথা আসার আগেই কানে পৌঁছায় আপনার রবের দিকে। শেষ শব্দ আর-রুজআ শেষ হয়েছে সেই দীর্ঘ স্বরে, যা আগে ইয়াতগা ও ইসতাগনা-য় আর পরে ইয়ানহা ও সাল্লা-য় শোনা যায়। জবাবটা তাই অভিযোগের সুরেই বাজে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Noun Made for Returning",
          "bn": "ফেরার নামেই এক শব্দ"
        },
        "p": [
          {
            "en": "The commentators who stop on the word itself agree on what it is. Al-Qurtubi writes that ar-ruj'a, al-marji' and ar-ruju' are all masdars, verbal nouns, and that one says raja'a ilayhi ruju'an, marji'an and ruj'a, the last on the pattern fu'la. Al-Baghawi says the same in a bracketed line: ar-ruj'a is a masdar on the pattern fu'la. Ma'arif al-Qur'an gives a parallel a reader may know, calling it a verbal noun like bushra, good news, and draws from it that all will be returning to their Lord.",
            "bn": "যাঁরা শব্দটার উপর থেমেছেন, তাঁরা এর পরিচয়ে একমত। কুরতুবী লেখেন, আর-রুজআ, আল-মারজি আর আর-রুজূ, তিনটিই মাসদার, অর্থাৎ ক্রিয়াবাচক বিশেষ্য। আরবিতে বলা হয় রাজাআ ইলাইহি রুজূআন, মারজিআন, রুজআ। শেষেরটি ফুলা ওজনে। বাগাভীও বন্ধনীর ভেতরে এক লাইনে একই কথা বলেন: আর-রুজআ ফুলা ওজনের মাসদার। মাআরিফুল কুরআন পাঠকের চেনা একটা তুলনা টানে: শব্দটা বুশরা, মানে সুসংবাদ, শব্দের মতোই ক্রিয়াবাচক বিশেষ্য। এখান থেকে সে টানে এই অর্থ, সবাইকেই তাদের রবের কাছে ফিরে যেতে হবে।"
          },
          {
            "en": "The verse, as worded, names the act and not the actor. It does not say he will return, or you will return; it says the returning belongs to your Lord. On where and when, the commentators are brief. Al-Baghawi glosses the word as al-marji' fil-akhira, the return in the Hereafter. Ibn Kathir's Arabic pairs two words, al-masir wal-marji', the destination and the return, and places both with Allah. Neither gloss lingers on the moment of death; both look to what waits after it.",
            "bn": "আয়াতের শব্দে আছে কাজটার নাম, কে করছে তার নাম নেই। বলা হয়নি সে ফিরবে, বা আপনি ফিরবেন। বলা হয়েছে, ফিরে যাওয়াটা আপনার রবের দিকেই। কোথায় আর কখন, এ নিয়ে তাফসীরকারেরা অল্প কথায় সারেন। বাগাভী অর্থ করেন আল-মারজিউ ফিল আখিরাহ, আখিরাতে ফিরে যাওয়া। ইবন কাসীর আরবিতে দুটি শব্দ পাশাপাশি রাখেন, আল-মাসীর ওয়াল-মারজি, গন্তব্য আর প্রত্যাবর্তন, আর দুটিকেই রাখেন আল্লাহর কাছে। মৃত্যুর মুহূর্তে কেউই থামেন না। দুজনেরই চোখ তার পরে যা অপেক্ষা করছে সেদিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Lord, Whose Return",
          "bn": "কার রব, কার ফেরা"
        },
        "p": [
          {
            "en": "Who is addressed by your Lord, and who is returning? At-Tabari answers both in one line: inna ila rabbika ya Muhammad marji'ahu, to your Lord, O Muhammad, is his return. On this reading the verse is spoken to the Prophet ﷺ about the man of the previous verses, and the one returning is that man. Al-Qurtubi reads it the same way: marji'u man hadha wasfuhu, the return of the one so described. He then adds, in Allah's own voice, fa-nujazihi, and We will recompense him.",
            "bn": "আপনার রব বলে কাকে সম্বোধন করা হচ্ছে, আর ফিরছে কে? তাবারী এক লাইনে দুটোরই জবাব দেন: ইন্না ইলা রব্বিকা ইয়া মুহাম্মাদু মারজিআহু, হে মুহাম্মাদ, আপনার রবের দিকেই তার ফিরে যাওয়া। এ পাঠে কথাটা নবী ﷺ-কে বলা হচ্ছে আগের আয়াতের সেই লোকটির ব্যাপারে, আর ফিরবে সেই লোকটিই। কুরতুবীও একইভাবে পড়েন: মারজিউ মান হাযা ওয়াসফুহু, এমন বৈশিষ্ট্যের লোকের ফিরে যাওয়া। তারপর আল্লাহর নিজের ভাষায় যোগ করেন: ফা-নুজাযীহি, আর আমি তাকে প্রতিফল দেব।"
          },
          {
            "en": "Ibn Kathir frames it differently. Allah, he writes, threatened the man, warned him and admonished him, and his gloss then turns to that man directly: to Allah is the destination and the return, wa sa-yuhasibuka 'ala malika, and He will call you to account for your wealth. The Muyassar, which treats 96:7 and 96:8 together, widens the audience: let every tyrant know that the destination is to Allah. Ma'arif al-Qur'an widens it further still, to everyone, since all will be returning to their Lord.",
            "bn": "ইবন কাসীরের উপস্থাপন আলাদা। তিনি লেখেন, আল্লাহ লোকটিকে হুমকি দিলেন, সতর্ক করলেন, উপদেশ দিলেন। তারপর তাঁর ব্যাখ্যা সরাসরি সেই লোকটির দিকে ফেরে: আল্লাহর কাছেই গন্তব্য, তাঁর কাছেই ফেরা, ওয়া সা-ইউহাসিবুকা আলা মালিকা, আর তিনি তোমার সম্পদের হিসাব নেবেন। মুয়াসসার ৯৬:৭ ও ৯৬:৮ একসঙ্গে ব্যাখ্যা করে শ্রোতার পরিধি বাড়িয়ে দেয়: প্রত্যেক সীমালঙ্ঘনকারী জেনে রাখুক, শেষ গন্তব্য আল্লাহর কাছে। মাআরিফুল কুরআন পরিধি আরও বাড়ায়, সবার কাছে, কারণ সবাইকেই রবের কাছে ফিরতে হবে।"
          },
          {
            "en": "The readings differ in whom the sentence faces: the Prophet ﷺ, told about his opponent; the transgressor himself, warned to his face; or every person who will ever live. The commentators do not argue the point with each other, and this article records each reading under its own name without choosing between them. On any of them, the man of 96:7, who saw himself in need of no one, learns that he does not even decide where his own road ends.",
            "bn": "পাঠগুলোর পার্থক্য হলো বাক্যটা কার দিকে মুখ করে আছে। নবী ﷺ-এর দিকে, তাঁকে প্রতিপক্ষের খবর দিতে? সীমালঙ্ঘনকারীর দিকে, তাকে সরাসরি সতর্ক করতে? নাকি দুনিয়ার প্রতিটি মানুষের দিকে? তাফসীরকারেরা এ নিয়ে পরস্পরের সঙ্গে তর্ক করেননি। এ লেখাও প্রতিটি পাঠ তার বক্তার নামে রেখে দেয়, কোনোটাকে বেছে নেয় না। যেটাই ধরা হোক, ৯৬:৭-এর সেই লোক, যে ভেবেছিল তার কাউকে লাগে না, জেনে যায় যে নিজের পথ কোথায় শেষ হবে, সেটাও তার হাতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Threat, Warning and Counsel",
          "bn": "হুমকি, সতর্কতা আর নসিহত"
        },
        "p": [
          {
            "en": "Ibn Kathir names what the verse does with three verbs: tahaddadahu wa tawa''adahu wa wa'azahu, He threatened him, warned him and admonished him. As this article reads the three, the first two look at what is coming, while the third is counsel, and counsel is only given while there is still time to take it. At-Tabari spells out the threat: whoever returns will taste of His painful punishment ma la qibala lahu bihi, what he has no power to bear.",
            "bn": "আয়াতটি কী করে, ইবন কাসীর তা তিনটি ক্রিয়ায় বলেন: তাহাদ্দাদাহু ওয়া তাওয়াআদাহু ওয়া ওয়াআযাহু, তিনি তাকে হুমকি দিলেন, সতর্ক করলেন, নসিহত করলেন। এ লেখার পাঠে প্রথম দুটি তাকিয়ে আছে সামনে কী আসছে তার দিকে। তৃতীয়টি নসিহত, আর নসিহত করা হয় তখনই, যখন তা মেনে নেওয়ার সময় এখনো বাকি। হুমকিটা খুলে বলেন তাবারী: যে ফিরবে, সে তাঁর যন্ত্রণাদায়ক শাস্তির এমন স্বাদ নেবে, মা লা কিবালা লাহু বিহি, যা সইবার কোনো ক্ষমতা তার নেই।"
          },
          {
            "en": "Al-Qurtubi and the Muyassar speak of recompense rather than of punishment alone. Al-Qurtubi's fa-nujazihi, We will recompense him, and the Muyassar's fa-yujazi kulla insanin bi-'amalihi, He repays every person according to his deed, frame the return as a reckoning that weighs what was done. For the wealth the man of 96:7 leaned on, Ibn Kathir's gloss supplies what will be asked, as the article on that verse noted: where it was gathered from, and on what it was spent.",
            "bn": "কুরতুবী আর মুয়াসসার শুধু শাস্তির কথা বলেন না, বলেন প্রতিফলের কথা। কুরতুবীর ফা-নুজাযীহি, আমি তাকে প্রতিফল দেব, আর মুয়াসসারের ফা-ইউজাযী কুল্লা ইনসানিন বি-আমালিহি, তিনি প্রত্যেক মানুষকে তার আমল অনুযায়ী প্রতিদান দেবেন। দুটো কথাই ফিরে যাওয়াকে দেখায় এমন এক হিসাব হিসেবে, যেখানে করা কাজ মাপা হবে। ৯৬:৭-এর লোকটি যে সম্পদে ভর দিয়েছিল, তা নিয়ে কী জিজ্ঞাসা হবে, ইবন কাসীরের ব্যাখ্যা তা বলে দেয়, যেমন সে আয়াতের লেখায় আগেই এসেছে: কোথা থেকে জমিয়েছে, আর কিসে খরচ করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Who Are Never Full",
          "bn": "দুই ক্ষুধার্ত, যাদের পেট ভরে না"
        },
        "p": [
          {
            "en": "Ibn Kathir follows this verse with a saying of 'Abdullah, through a chain he gives from Ibn Abi Hatim. 'Abdullah said: 'Two hungry ones are never sated, the one with knowledge and the one with the world, and they are not alike. As for the one with knowledge, he grows in the good pleasure of the Most Merciful; as for the one with the world, he goes ever further in transgression' (our translation). Then he recited 96:6 and 96:7, and for the other he recited 35:28.",
            "bn": "এ আয়াতের পরে ইবন কাসীর আবদুল্লাহর একটি উক্তি আনেন, ইবন আবী হাতিমের সনদে। আবদুল্লাহ বলেন: 'দুই ক্ষুধার্তের পেট কখনো ভরে না, জ্ঞানের অধিকারী আর দুনিয়ার অধিকারী। তারা দুজন সমান নয়। জ্ঞানের অধিকারী দয়াময়ের সন্তুষ্টিতে বাড়তেই থাকে। আর দুনিয়ার অধিকারী সীমালঙ্ঘনে আরও এগিয়ে যেতে থাকে' (আমাদের অনুবাদ)। তারপর তিনি ৯৬:৬ ও ৯৬:৭ তিলাওয়াত করেন, আর অন্যজনের জন্য তিলাওয়াত করেন ৩৫:২৮।"
          },
          {
            "en": "Ibn Kathir adds that the saying has also been narrated raised to the Messenger of Allah ﷺ, and he names no source and no grading for that form. This article therefore gives the words as 'Abdullah's own, as Ibn Abi Hatim's chain presents them, and builds nothing on the raised form. Placed beside this verse, the saying sets two hungers side by side. Both keep wanting more. One ends nearer the pleasure of the Most Merciful; the other runs on into the tughyan that 96:6 named.",
            "bn": "ইবন কাসীর যোগ করেন, কথাটি আল্লাহর রাসূল ﷺ পর্যন্ত মারফূ সূত্রেও বর্ণিত হয়েছে। তবে সে রূপের কোনো উৎস বা মান তিনি উল্লেখ করেননি। তাই এ লেখা কথাগুলোকে আবদুল্লাহর নিজের কথা হিসেবেই রাখে, ইবন আবী হাতিমের সনদ যেভাবে এনেছে, আর মারফূ রূপের উপর কিছুই দাঁড় করায় না। এ আয়াতের পাশে রাখলে উক্তিটি দুই ক্ষুধাকে মুখোমুখি দাঁড় করায়। দুটোই আরও চায়। একটা শেষ হয় দয়াময়ের সন্তুষ্টির কাছাকাছি গিয়ে, অন্যটা গড়িয়ে যায় সেই তুগইয়ানের দিকে, যার কথা ৯৬:৬ বলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked Before the Feet Move",
          "bn": "পা নড়ার আগেই প্রশ্ন"
        },
        "p": [
          {
            "en": "None of the commentators fetched for this verse attaches a sound hadith of the Prophet ﷺ to 96:8 itself. The report of Abu Hurayrah that Ibn Kathir brings in this passage, about Abu Jahl's threat against the Prophet ﷺ at prayer, belongs to the verses from 96:9 onward, and the article on 96:7 has already named it. One general narration, which is not tied to this verse and which no tafsir here cites, speaks to the same questioning that Ibn Kathir's gloss describes.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই ৯৬:৮-এর সঙ্গে নবী ﷺ-এর কোনো সহীহ হাদীস যুক্ত করেনি। এ অংশে ইবন কাসীর আবু হুরায়রা (রাঃ)-এর যে বর্ণনা আনেন, নামাযরত নবী ﷺ-কে আবু জাহলের হুমকি নিয়ে, তা ৯৬:৯ থেকে পরের আয়াতগুলোর বিষয়, আর ৯৬:৭-এর লেখায় তার উল্লেখ হয়ে গেছে। তবে একটি সাধারণ বর্ণনা আছে, এ আয়াতের সঙ্গে যুক্ত নয়, এখানকার কোনো তাফসীরও তা আনেনি। ইবন কাসীরের ব্যাখ্যায় যে জিজ্ঞাসার কথা, সেটির কথাই বলে এ বর্ণনা।"
          },
          {
            "en": "At-Tirmidhi (2417) records from Abu Barzah al-Aslami (RA) that the Prophet ﷺ said a servant's feet will not move on the Day of Resurrection until he is asked about his life, his knowledge, his body, and his wealth, how he earned it and where he spent it. At-Tirmidhi grades it hasan sahih. Its full wording is quoted in the article on 15:92. The verse names the return; the narration names some of what is asked on arrival, and its clause on wealth runs close to Ibn Kathir's gloss here.",
            "bn": "তিরমিযী (২৪১৭) আবু বারযা আসলামী (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন, কিয়ামতের দিন বান্দার পা নড়বে না যতক্ষণ না তাকে জিজ্ঞেস করা হবে তার আয়ু, তার জ্ঞান, তার দেহ আর তার সম্পদ সম্পর্কে: কীভাবে উপার্জন করেছে, কোথায় খরচ করেছে। তিরমিযী একে হাসান সহীহ বলেছেন। এর পূর্ণ ভাষ্য উদ্ধৃত হয়েছে ১৫:৯২-এর লেখায়। আয়াতটি বলে ফিরে যাওয়ার কথা। বর্ণনাটি বলে পৌঁছানোর পর কী কী জিজ্ঞেস করা হবে, আর সম্পদ নিয়ে তার কথাটা এখানে ইবন কাসীরের ব্যাখ্যার খুব কাছাকাছি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Morsel and the Bazaar",
          "bn": "এক লোকমা আর প্রয়োজনের বাজার"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an reads the verse on two levels and says so. The apparent meaning, it writes, is returning to the Lord after death, giving account of good and bad deeds, and seeing with one's own eyes the evil consequences of arrogance. The profounder meaning is that man, though endowed with great powers and created in the best make, errs grievously if he thinks he can do without Allah's help and guidance, since his capacities, alone or together with others, are at best limited.",
            "bn": "মাআরিফুল কুরআন আয়াতটি দুই স্তরে পড়ে, আর তা খোলাখুলিই বলে। বাহ্যিক অর্থ, সে লেখে, মৃত্যুর পর রবের কাছে ফিরে যাওয়া, ভালো-মন্দ আমলের হিসাব দেওয়া, আর অহংকারের মন্দ পরিণাম নিজের চোখে দেখা। গভীরতর অর্থ হলো, মানুষকে বিরাট ক্ষমতা দেওয়া হয়েছে, সবচেয়ে সুন্দর গড়নে সৃষ্টি করা হয়েছে, তবু সে মারাত্মক ভুল করে যদি ভাবে আল্লাহর সাহায্য আর হিদায়াত ছাড়াই তার চলবে। কারণ একা হোক বা দল বেঁধে, তার সামর্থ্যের একটা সীমা আছেই।"
          },
          {
            "en": "From there Ma'arif turns to people's need of each other. Allah made man a social being, it says, and a fresh morsel that we swallow without a thought is the work of thousands of people and animals over a long time, none of them our servants. It was Allah who inspired someone to farm, someone else to work wood or iron, others to trade, and so set up a bazaar of human needs that no government or individual could build. Careful thought along this line, Ma'arif concludes, leads back to the verse.",
            "bn": "এরপর মাআরিফুল কুরআন আসে মানুষের পরস্পরের প্রয়োজনের কথায়। আল্লাহ মানুষকে সামাজিক জীব বানিয়েছেন। যে তাজা লোকমাটা আমরা না ভেবেই গিলে ফেলি, তার পেছনে দীর্ঘ সময় খেটেছে হাজারো মানুষ আর পশু, তাদের কেউই আমাদের চাকর নয়। আল্লাহই কারও মনে চাষি হওয়ার ইচ্ছা দিয়েছেন, কারও মনে কাঠ বা লোহার কাজ, কারও মনে ব্যবসা। এভাবেই তিনি মানুষের প্রয়োজনের এমন এক বাজার বসিয়েছেন, যা কোনো সরকার বা কোনো ব্যক্তি বসাতে পারত না। মাআরিফুল কুরআনের উপসংহার: এ পথে মন দিয়ে ভাবলে শেষে এ আয়াতেই ফিরে আসতে হয়।"
          },
          {
            "en": "Set beside 96:7, this second reading meets the man who saw himself self-sufficient on his own ground. In Ma'arif's words, if he thinks deeply he will find that he needs Allah for every movement and pause, and its closing line reads the verse as a witness that ultimately all things are under Divine power and wisdom. Both levels belong to Ma'arif, and this article keeps them in the order it gives them.",
            "bn": "৯৬:৭-এর পাশে রাখলে এই দ্বিতীয় পাঠ নিজেকে অভাবমুক্ত ভাবা লোকটিকে তার নিজের মাঠেই ধরে ফেলে। মাআরিফুল কুরআনের কথায়, গভীরভাবে ভাবলে সে দেখবে, প্রতিটি নড়াচড়া আর প্রতিটি থেমে থাকার জন্য তার আল্লাহকে দরকার। শেষ লাইনে সে আয়াতটিকে পড়ে এই সাক্ষ্য হিসেবে যে, শেষ পর্যন্ত সবকিছুই আল্লাহর কুদরত আর হিকমতের অধীন। দুটি স্তরই মাআরিফুল কুরআনের, আর এ লেখা সেগুলো তার দেওয়া ক্রমেই রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Forgetting Where the Road Ends",
          "bn": "পথের শেষটা ভুলে যাওয়া"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse as the very thing the transgressor has lost sight of. Wa nasiya, he forgot, that to his Lord is the return, and he did not fear the recompense. Then as-Sa'di traces where that forgetting can lead. Rubbama, it may be, his state reaches the point where he leaves guidance himself and calls others to leave it too, and forbids the prayer, which as-Sa'di calls the best of the deeds of faith.",
            "bn": "সা'দী আয়াতটিকে পড়েন ঠিক সেই জিনিস হিসেবে, যা সীমালঙ্ঘনকারী চোখের আড়াল করে ফেলেছে। ওয়া নাসিয়া, সে ভুলে গেছে যে তার রবের কাছেই ফিরে যাওয়া, আর প্রতিফলের ভয় করেনি। তারপর সা'দী দেখান, এ ভুলে যাওয়া কোথায় গিয়ে ঠেকতে পারে। রুব্বামা, হতে পারে, তার অবস্থা এমন জায়গায় পৌঁছায় যে সে নিজে হিদায়াত ছেড়ে দেয়, অন্যদেরও ছাড়তে ডাকে, আর নামাযে বাধা দেয়। সেই নামায, যাকে সা'দী বলেন ঈমানের আমলগুলোর মধ্যে শ্রেষ্ঠ।"
          },
          {
            "en": "That last clause is a bridge. The next verses, 96:9 and 96:10, ask: have you seen the one who forbids a servant when he prays? Taken with 96:7, the sequence runs from seeing oneself as needing nothing, through forgetting the return, to standing in the way of someone else's worship; as-Sa'di's line on this verse supplies the last two steps. This article only points to those verses and goes no further into them. What it takes from as-Sa'di is that the forgetting comes first.",
            "bn": "শেষ কথাটা একটা সেতু। পরের দুই আয়াত, ৯৬:৯ ও ৯৬:১০, প্রশ্ন করে: তুমি কি তাকে দেখেছ, যে এক বান্দাকে নামায পড়তে নিষেধ করে? ৯৬:৭ সঙ্গে নিলে ধাপগুলো দাঁড়ায় এমন: প্রথমে নিজেকে কারও মুখাপেক্ষী না ভাবা, তারপর ফিরে যাওয়ার কথা ভুলে যাওয়া, শেষে অন্যের ইবাদতের পথে বাধা হয়ে দাঁড়ানো। শেষ দুটি ধাপ এসেছে এ আয়াতে সা'দীর কথা থেকে। এ লেখা ওই আয়াতগুলোর দিকে শুধু ইশারা করে, ভেতরে ঢোকে না। সা'দীর কাছ থেকে সে নেয় একটাই কথা: ভুলে যাওয়াটা আসে সবার আগে।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken to the One Reading",
          "bn": "কথাটা পাঠকের উদ্দেশে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse answers the man described in 96:6 and 96:7, and some reports in this passage name Abu Jahl, one man in the Prophet's ﷺ own lifetime. The verse describes what its text describes and licenses nothing against any living person or community. It gives no one a warrant to point at a rich or powerful person and announce that this is the one whose return will go badly. The return is to the Lord, and so is the judgment; the person this verse reaches today is the reader.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি জবাব দিচ্ছে ৯৬:৬ ও ৯৬:৭-এ বর্ণিত লোকটিকে, আর এ অংশের কিছু বর্ণনায় আবু জাহলের নাম এসেছে, যিনি নবী ﷺ-এর জীবদ্দশার একজন মানুষ। আয়াতটি তার শব্দে যা বলে, শুধু সেটুকুই বলে। জীবিত কোনো মানুষ বা কোনো গোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি এটা দেয় না। কোনো ধনী বা ক্ষমতাবান লোকের দিকে আঙুল তুলে কাউকে বলার অধিকার দেয় না যে, এরই ফিরে যাওয়াটা খারাপ হবে। ফিরে যাওয়া রবের কাছে, বিচারও তাঁরই। আজ এ আয়াত যার কাছে পৌঁছায়, সে হলো পাঠক নিজে।"
          },
          {
            "en": "What follows is this article's own reading, not a claim of the commentators. The man of 96:7 forgot the return because his hands were full. The verse, read this way, asks me to keep the end in view while my own hands are still full: a salary, a skill, a family behind me. It asks me to put to myself, before I am asked, the question Ibn Kathir gives: where did this come from, and where is it going? A question answered in advance is lighter to carry back.",
            "bn": "এখান থেকে যা বলা হচ্ছে, তা এ লেখার নিজের পাঠ, তাফসীরকারদের দাবি নয়। ৯৬:৭-এর লোকটি ফিরে যাওয়ার কথা ভুলেছিল, কারণ তার হাত ভরা ছিল। এভাবে পড়লে আয়াতটি আমাকে বলে, আমার হাতও যখন ভরা, বেতন, দক্ষতা, পেছনে দাঁড়ানো পরিবার, তখনই শেষটা চোখের সামনে রাখতে। জিজ্ঞাসা আসার আগে নিজেকেই সেই প্রশ্ন করতে, যা ইবন কাসীর বলেছেন: এটা কোথা থেকে এল, আর কোথায় যাচ্ছে? যে প্রশ্নের জবাব আগে থেকে তৈরি, তা বয়ে নিয়ে ফেরা হালকা।"
          },
          {
            "en": "Still on this article's own reading, 'Abdullah's two hungers offer a test. Hunger does not switch off, so the question is what it is fed. A hunger for knowledge that draws one nearer the pleasure of the Most Merciful, and a hunger for the world that runs on into transgression, can live in one person on the same day. The return in 96:8 is the same for both of them. What differs is what each one brings back to the Lord.",
            "bn": "এ লেখার নিজের পাঠেই বলি, আবদুল্লাহর দুই ক্ষুধা একটা পরীক্ষা হয়ে দাঁড়ায়। ক্ষুধা তো বন্ধ হয় না, প্রশ্ন হলো তাকে কী খাওয়ানো হচ্ছে। যে জ্ঞানের ক্ষুধা দয়াময়ের সন্তুষ্টির কাছে টেনে নেয়, আর যে দুনিয়ার ক্ষুধা গড়িয়ে যায় সীমালঙ্ঘনের দিকে, দুটোই একই মানুষের ভেতরে একই দিনে বাস করতে পারে। ৯৬:৮-এর ফিরে যাওয়া দুজনের জন্যই এক। পার্থক্য শুধু, কে রবের কাছে কী নিয়ে ফেরে।"
          }
        ]
      }
    ]
  },
  "96:11-12": {
    "sections": [
      {
        "h": {
          "en": "The Second Have You Seen",
          "bn": "দ্বিতীয় আরাআইতা"
        },
        "p": [
          {
            "en": "Ara'ayta in kana 'ala l-huda, aw amara bi-t-taqwa: have you seen, if he is upon guidance, or enjoins mindfulness of Allah? The first verse has five Arabic words and the second only three, and between them they hold a condition with no answer attached. This is the second ara'ayta of the passage. The first, in 96:9, points at the one who forbids a servant when he prays. The third, in 96:13, turns to one who denies and turns away. These two verses stand in the middle.",
            "bn": "আরাআইতা ইন কানা আলাল হুদা, আও আমারা বিত-তাকওয়া: তুমি কি ভেবে দেখেছ, সে যদি হিদায়াতের উপর থাকে, কিংবা তাকওয়ার আদেশ দেয়? প্রথম আয়াতে আরবি শব্দ পাঁচটি, দ্বিতীয়টিতে মাত্র তিনটি। দুটি মিলে একটি শর্ত দাঁড়ায়, অথচ তার জবাব কোথাও বলা নেই। এই অংশে আরাআইতা এসেছে তিনবার, এটি তার দ্বিতীয়টি। প্রথমটি ৯৬:৯ আয়াতে, সেখানে ইশারা সেই লোকের দিকে যে নামাযরত বান্দাকে নিষেধ করে। তৃতীয়টি ৯৬:১৩ আয়াতে, সেখানে কথা ঘোরে তার দিকে যে মিথ্যা বলে আর মুখ ফিরিয়ে নেয়। এ দুটি আয়াত ঠিক মাঝখানে।"
          },
          {
            "en": "Al-Baghawi notices the repetition and names its purpose: the word is repeated for emphasis. On 96:10 he explains what ara'ayta does in this passage: it is ta'jib, a call to the person addressed to wonder. Al-Tafsir al-Wasit of Tantawi points to the missing half of the sentence. The condition if he is upon guidance has no stated answer, and he says the answer is omitted because it is already known. The reader supplies it; the conclusion needs no words.",
            "bn": "শব্দটির বারবার আসা বাগাভীর চোখ এড়ায়নি। তিনি এর উদ্দেশ্যও বলে দেন: জোর দেওয়ার জন্যই শব্দটি ফিরে ফিরে এসেছে। ৯৬:১০ আয়াতের আলোচনায় তিনি বোঝান, এখানে আরাআইতা মানে তা'জীব, অর্থাৎ যাকে বলা হচ্ছে তাকে বিস্ময়ে থমকে দাঁড় করানো। তানতাবীর আত-তাফসীরুল ওয়াসীত নজর দেয় বাক্যের হারানো অর্ধেকের দিকে। 'সে যদি হিদায়াতের উপর থাকে' শর্তটির কোনো জবাব বলা হয়নি। তাঁর মতে জবাবটা বাদ রাখা হয়েছে, কারণ তা সবার জানা। পাঠক নিজেই সেটা পূরণ করে নেন। সিদ্ধান্তটা মুখে বলার দরকার পড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Threat Beside the Ka'ba",
          "bn": "কাবার পাশে এক হুমকি"
        },
        "p": [
          {
            "en": "Ibn Kathir opens the passage at 96:9 with its occasion: it came down about Abu Jahl, who threatened the Prophet ﷺ over his prayer at the House, and Allah first admonished him with what is better. At-Tabari introduces the same with the words it is mentioned, and gives reports naming Abu Jahl from Mujahid and Qatada. One comes through 'Ikrima from Ibn 'Abbas: the Messenger ﷺ was praying, Abu Jahl came and forbade him to pray, and Allah revealed the verses from 96:9 to the lying, sinning forelock of 96:16.",
            "bn": "৯৬:৯ আয়াত থেকে শুরু হওয়া অংশটির প্রেক্ষাপট দিয়েই ইবন কাসীর আলোচনা খোলেন। আয়াতগুলো নাযিল হয়েছে আবু জাহল সম্পর্কে। বাইতুল্লাহর কাছে নবী ﷺ-এর নামায নিয়ে সে তাঁকে হুমকি দিয়েছিল, আর আল্লাহ প্রথমে তাকে উত্তম পন্থায় নসিহত করেন। তাবারী একই কথা আনেন 'উল্লেখ করা হয়' বলে, আর মুজাহিদ ও কাতাদা থেকে বর্ণনা দেন, যেগুলোতে আবু জাহলের নাম আছে। একটি বর্ণনা ইকরিমার সূত্রে ইবন আব্বাস (রাঃ) থেকে: রাসূল ﷺ নামায পড়ছিলেন, আবু জাহল এসে তাঁকে নামায পড়তে নিষেধ করল। তখন আল্লাহ ৯৬:৯ থেকে ৯৬:১৬ আয়াতের মিথ্যাবাদী, পাপী কপাল পর্যন্ত আয়াতগুলো নাযিল করেন।"
          },
          {
            "en": "Al-Bukhari's Sahih carries the threat itself, in a report of Ibn 'Abbas confirmed there as Hadith 4958: \"Abu Jahl said, 'If I see Muhammad praying at the Ka'ba, I will tread on his neck.' When the Prophet (ﷺ) heard of that, he said, 'If he does so, the Angels will snatch him away.'\" Al-Bukhari places it in his Sahih and adds no separate grading. The report records the threat and the Prophet's answer. It does not itself name a verse.",
            "bn": "হুমকির কথাটা সরাসরি এসেছে সহীহ বুখারীতে, ইবন আব্বাস (রাঃ)-এর বর্ণনায়। হাদীস ৪৯৫৮ হিসেবে তা মিলিয়ে দেখা হয়েছে। তিনি বলেন: আবু জাহল বলল, আমি যদি মুহাম্মাদকে কাবার কাছে নামায পড়তে দেখি, তবে অবশ্যই তার ঘাড় পায়ে মাড়িয়ে দেব। কথাটা নবী ﷺ-এর কানে পৌঁছালে তিনি বললেন, সে যদি তা করত, তাহলে ফেরেশতারা তাকে ধরে নিয়ে যেত। বুখারী বর্ণনাটি তাঁর সহীহ গ্রন্থে এনেছেন, আলাদা কোনো মান উল্লেখ করেননি। বর্ণনায় আছে হুমকি আর নবী ﷺ-এর জবাব, কোনো আয়াতের নাম নেই।"
          },
          {
            "en": "A longer report of Abu Hurayrah in Sahih Muslim, number 2797, which al-Baghawi cites with Muslim's own chain on 96:10, ends with the passage from 96:6 onward recited as revealed, these two verses among them. The narrator adds that they did not know whether that part belonged to Abu Hurayrah's report or reached him from elsewhere. In Muslim's Arabic, the gloss meaning Abu Jahl falls after 96:13, not after these two verses. The occasion is reported, then, but for the passage as a whole.",
            "bn": "সহীহ মুসলিমে আবু হুরাইরা (রাঃ)-এর একটি দীর্ঘ বর্ণনা আছে, তার নম্বর ২৭৯৭। বাগাভী ৯৬:১০ আয়াতে মুসলিমের নিজস্ব সনদসহ সেটি এনেছেন। বর্ণনার শেষে ৯৬:৬ থেকে পরের আয়াতগুলো নাযিল হওয়ার কথা আছে, এ দুটি আয়াতও তার ভেতরে। তবে বর্ণনাকারী নিজেই বলেন, অংশটুকু আবু হুরাইরা (রাঃ)-এর বর্ণনারই, নাকি অন্য কোথাও থেকে তাঁর কাছে পৌঁছেছে, তা তাঁরা জানেন না। মুসলিমের আরবি পাঠে 'অর্থাৎ আবু জাহল' কথাটা বসেছে ৯৬:১৩ আয়াতের পরে, এ দুটি আয়াতের পরে নয়। প্রেক্ষাপটের বর্ণনা তাই আছে, কিন্তু তা গোটা অংশটির জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Guidance Is Meant?",
          "bn": "কার হিদায়াতের কথা?"
        },
        "p": [
          {
            "en": "Who is the he of if he is upon guidance? Most of the commentators consulted here take him to be the servant at prayer. At-Tabari reads: if Muhammad is upon guidance, that is, upon uprightness and soundness in his prayer to his Lord. Al-Baghawi says it means the servant who is forbidden, and he is Muhammad ﷺ. Ibn Kathir has it addressed to the forbidder: what do you think, if this man whom you forbid is on the straight path in his deed? As-Sa'di names him the praying servant.",
            "bn": "'সে যদি হিদায়াতের উপর থাকে', এখানে 'সে' কে? এখানে যাঁদের তাফসীর দেখা হয়েছে, তাঁদের বেশিরভাগের মতে তিনি নামাযরত সেই বান্দা। তাবারীর ব্যাখ্যা: যদি মুহাম্মাদ হিদায়াতের উপর থাকেন, অর্থাৎ রবের উদ্দেশে তাঁর নামাযে তিনি যদি সোজা ও সঠিক পথে থাকেন। বাগাভী বলেন, এখানে উদ্দেশ্য সেই বান্দা যাকে নিষেধ করা হচ্ছে, আর তিনি মুহাম্মাদ ﷺ। ইবন কাসীর কথাটা নিষেধকারীর দিকে ফিরিয়ে বলেন: যাকে তুমি বাধা দিচ্ছ, সে যদি তার কাজে সরল পথের উপর থাকে, তবে তোমার কী ধারণা? সা'দীও তাঁকে বলেন নামাযরত বান্দা।"
          },
          {
            "en": "The Muyassar says the same in its own words: if the one forbidden to pray is upon guidance, how then does he forbid him? Al-Qurtubi likewise speaks of Muhammad being of this description. Al-Tafsir al-Wasit reads the pronoun the other way. Addressing the Messenger ﷺ, it asks: what if this man, the transgressor and disbeliever, had come to be upon guidance, followed the truth and called to righteousness and piety? Would that not have been better for him than persisting in disbelief, and than his forbidding you to pray?",
            "bn": "মুয়াসসার নিজের ভাষায় একই কথা বলে: নামায থেকে যাকে নিষেধ করা হচ্ছে, সে যদি হিদায়াতের উপর থাকে, তবে তাকে নিষেধ করা হয় কোন যুক্তিতে? কুরতুবীও এই গুণের অধিকারী বলেছেন মুহাম্মাদ ﷺ-কেই। আত-তাফসীরুল ওয়াসীত সর্বনামটি পড়ে উল্টো দিক থেকে। রাসূল ﷺ-কে সম্বোধন করে সে প্রশ্ন রাখে: সীমালঙ্ঘনকারী এই কাফের লোকটি নিজেই যদি হিদায়াতে আসত, সত্যের অনুসরণ করত আর নেকি ও তাকওয়ার দিকে ডাকত, তাহলে কেমন হতো? কুফরে অটল থাকার চেয়ে, আর আপনাকে নামায থেকে নিষেধ করার চেয়ে, সেটা কি তার জন্য অনেক ভালো হতো না?"
          },
          {
            "en": "The two readings give the question different work. On the first, it exposes the forbidding by showing whom it targets: a man at prayer, upright in it, calling to taqwa. On the second, it sets beside the forbidder the life he could have chosen and did not. At-Tabari says on 96:12 that the people of interpretation said as he did, and cites Qatada; al-Wasit gives its reading without discussing the other. This article reports each under its own name and does not choose. Either way, it is the forbidding that stands questioned.",
            "bn": "দুই পাঠে প্রশ্নটা দুই রকম কাজ করে। প্রথম পাঠে প্রশ্নটা নিষেধের আসল চেহারা খুলে দেয়, কারণ দেখা যায় নিষেধটা কার উপর: নামাযে দাঁড়ানো এক মানুষ, যিনি তাতে সোজা পথে আছেন আর তাকওয়ার দিকে ডাকছেন। দ্বিতীয় পাঠে প্রশ্নটা নিষেধকারীর পাশে রেখে দেয় সেই জীবন, যা সে বেছে নিতে পারত অথচ নেয়নি। তাবারী ৯৬:১২ আয়াতে বলেন, তাফসীরের আলেমরাও তাঁর মতোই বলেছেন, আর প্রমাণ হিসেবে কাতাদার কথা আনেন। ওয়াসীত নিজের পাঠটি দেয়, অন্য মত নিয়ে কোনো আলোচনা করে না। এ লেখা প্রত্যেকটি মত তার নিজের নামে জানায়, কোনোটি বেছে নেয় না। যেভাবেই পড়া হোক, প্রশ্নের মুখে দাঁড়ায় নিষেধটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Upright Deed, Counselling Word",
          "bn": "সোজা আমল, তাকওয়ার ডাক"
        },
        "p": [
          {
            "en": "What is the guidance meant here? At-Tabari, as quoted, places it in the prayer itself: uprightness and soundness in praying to his Lord. As-Sa'di defines al-huda as knowledge of the truth and acting upon it. Al-Wasit glosses it as being guided to the straight path. Ibn Kathir divides the two verses neatly between action and speech: the man is upon the straight path in his deed, or enjoins taqwa in his words, and still the forbidder rebukes him and threatens him over his prayer.",
            "bn": "এখানে হিদায়াত বলতে কী বোঝানো হয়েছে? তাবারী, আগেই যেমন বলা হয়েছে, একে রাখেন নামাযের ভেতরেই: রবের উদ্দেশে নামায পড়ায় সোজা ও সঠিক থাকা। সা'দীর সংজ্ঞায় হুদা মানে সত্যকে জানা এবং সে অনুযায়ী আমল করা। ওয়াসীতের ব্যাখ্যায় এর অর্থ সরল পথের দিশা পাওয়া। ইবন কাসীর দুই আয়াতকে সুন্দরভাবে ভাগ করেন কাজ আর কথায়। লোকটি তার কাজে সরল পথে আছে, কিংবা মুখে তাকওয়ার আদেশ দিচ্ছে। তবু নিষেধকারী তাকে ধমকায়, তার নামাযের জন্য তাকে হুমকি দেয়।"
          },
          {
            "en": "Amara bi-t-taqwa raises a second question: whom does he command? At-Tabari answers sharply: or Muhammad commanded this man who forbids prayer to be mindful of Allah and to fear His punishment. He adds that the people of interpretation said the same, and cites Qatada: Muhammad was upon guidance and enjoined taqwa. As-Sa'di says he commands others to it. Al-Baghawi defines the taqwa here as sincerity and tawhid. Al-Wasit makes it guarding oneself from all that angers Allah, and commanding others to do the same.",
            "bn": "আমারা বিত-তাকওয়া থেকে দ্বিতীয় প্রশ্ন ওঠে: তিনি আদেশ দেন কাকে? তাবারীর জবাব বেশ তীক্ষ্ণ: কিংবা মুহাম্মাদ আদেশ দিয়েছেন এই নামাযে নিষেধকারীকেই, যেন সে আল্লাহকে ভয় করে আর তাঁর শাস্তিকে ডরায়। তিনি যোগ করেন, তাফসীরের আলেমরাও এ কথা বলেছেন, আর কাতাদার উক্তি আনেন: মুহাম্মাদ হিদায়াতের উপর ছিলেন এবং তাকওয়ার আদেশ দিয়েছেন। সা'দী বলেন, তিনি অন্যদের তাকওয়ার আদেশ দেন। বাগাভীর মতে এখানে তাকওয়া মানে ইখলাস আর তাওহীদ। ওয়াসীতের কাছে এর অর্থ আল্লাহর অসন্তুষ্টির সব কাজ থেকে নিজেকে বাঁচানো, আর অন্যকেও সেই আদেশ দেওয়া।"
          },
          {
            "en": "At-Tabari's reading leaves a striking picture. The man being silenced was the one telling his silencer to fear Allah. The counsel ran from the praying servant towards the one standing over him, and the threat ran back the other way. Ibn Kathir's division points the same direction: nothing in the servant's deed or his word gave cause for rebuke. Whatever is wrong in the scene, the verses place none of it on the side of the one at prayer.",
            "bn": "তাবারীর পাঠে একটা চমকে দেওয়ার মতো ছবি ফুটে ওঠে। যাঁকে চুপ করানো হচ্ছিল, তিনিই চুপ করাতে আসা লোকটিকে আল্লাহকে ভয় করতে বলছিলেন। নসিহত যাচ্ছিল নামাযরত বান্দার কাছ থেকে তাঁর সামনে দাঁড়ানো লোকটির দিকে, আর হুমকি ফিরে আসছিল উল্টো পথে। ইবন কাসীরের ভাগও একই দিকে ইশারা করে। বান্দার কাজে বা কথায় ধমক খাওয়ার মতো কিছুই ছিল না। দৃশ্যটিতে যা কিছু অন্যায়, আয়াতগুলো তার কোনোটাই নামাযে দাঁড়ানো মানুষটির ঘাড়ে রাখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Supplying What Is Unsaid",
          "bn": "না-বলা জবাবটুকু"
        },
        "p": [
          {
            "en": "Since the answer is left out, each commentator supplies it. Al-Qurtubi turns to Abu Jahl: have you considered, O Abu Jahl, if Muhammad is of this description, is not the man who forbids him piety and prayer ruined? The Muyassar asks how he can forbid him, and whether he would forbid him that. As-Sa'di asks whether it is fitting to forbid a man so described, and answers with another question: is his forbidding not among the gravest opposition to Allah and warring against the truth?",
            "bn": "জবাব যেহেতু বলা নেই, প্রত্যেক তাফসীরকার নিজের মতো করে তা পূরণ করেন। কুরতুবী সম্বোধন করেন আবু জাহলকে: হে আবু জাহল, ভেবে দেখেছ কি, মুহাম্মাদ যদি এমন গুণের অধিকারী হন, তবে যে তাঁকে তাকওয়া আর নামায থেকে নিষেধ করে, সে কি ধ্বংস হয়ে যায় না? মুয়াসসার প্রশ্ন তোলে, সে তাঁকে নিষেধ করে কোন মুখে, এই কাজ থেকেও কি সে তাঁকে আটকাবে? সা'দী জানতে চান, এমন গুণের মানুষকে নিষেধ করা কি শোভা পায়? তারপর আরেক প্রশ্নেই জবাব দেন: তার এই নিষেধ কি আল্লাহর সঙ্গে সবচেয়ে বড় শত্রুতা আর সত্যের বিরুদ্ধে যুদ্ধ নয়?"
          },
          {
            "en": "As-Sa'di then gives the principle behind his answer. Forbidding, he says, is rightly aimed only at someone who is himself not upon guidance, or who commands others to the opposite of taqwa. A prohibition needs a wrong to land on, and here there is none. Ibn Kathir notes the order of the passage: Allah first admonished the man with what is better. Before the warnings of the closing verses comes a question to weigh.",
            "bn": "এরপর সা'দী তাঁর জবাবের পেছনের মূলনীতিটা বলে দেন। তাঁর কথায়, নিষেধ ন্যায্যভাবে কেবল তার দিকেই যায়, যে নিজে হিদায়াতের উপর নেই, কিংবা অন্যকে তাকওয়ার উল্টো কাজের আদেশ দেয়। নিষেধ করতে হলে কোনো অন্যায় থাকা চাই, আর এখানে তেমন কিছুই নেই। ইবন কাসীর অংশটির ধারাবাহিকতার দিকে দৃষ্টি দেন: আল্লাহ প্রথমে লোকটিকে উত্তম পন্থায় নসিহত করেছেন। শেষের আয়াতগুলোর সতর্কবাণীর আগে আসে ভেবে দেখার মতো একটি প্রশ্ন।"
          },
          {
            "en": "Some read the whole passage as one sentence. Al-Qurtubi relays al-Farra', and al-Baghawi gives nearly the same arrangement: have you seen the one who forbids a servant when he prays, while the one forbidden is upon guidance and enjoins piety, and the forbidder denies and turns away? How astonishing this is! At-Tabari and al-Qurtubi also relay, as something said, that each ara'ayta stands in place of the first, and al-Qurtubi adds that does he not know that Allah sees completes the statement.",
            "bn": "কেউ কেউ গোটা অংশটাকে একটি বাক্য হিসেবে পড়েন। কুরতুবী ফাররার মত তুলে ধরেন, আর বাগাভীর সাজানোও প্রায় একই রকম: তুমি কি দেখেছ সেই লোককে, যে নামাযরত বান্দাকে নিষেধ করে, অথচ যাকে নিষেধ করা হচ্ছে সে হিদায়াতের উপর আছে আর তাকওয়ার আদেশ দেয়, আর নিষেধকারী নিজে মিথ্যা বলে ও মুখ ফিরিয়ে নেয়? এর চেয়ে আশ্চর্য আর কী হতে পারে! তাবারী ও কুরতুবী 'বলা হয়' বলে আরেকটি মতও আনেন: প্রতিটি আরাআইতা প্রথমটির স্থলাভিষিক্ত। কুরতুবী যোগ করেন, 'সে কি জানে না যে আল্লাহ দেখেন' কথাটিই বাক্যটিকে পূর্ণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "To Whom the Question Turns",
          "bn": "প্রশ্নটা কার দিকে"
        },
        "p": [
          {
            "en": "The commentators also differ over who is asked. At-Tabari, at the head of the passage, reads: have you seen, O Muhammad, Abu Jahl, who forbids you to pray at the Maqam, as Allah makes His Prophet and the believers wonder at Abu Jahl's ignorance. Al-Wasit calls 96:11 another address to the Prophet ﷺ. Al-Qurtubi, as above, has it spoken to Abu Jahl himself, and Ibn Kathir to the forbidder. As-Sa'di, on 96:9, addresses this defiant tyrant: O you who forbid the servant when he prays.",
            "bn": "প্রশ্নটা কাকে করা হচ্ছে, তা নিয়েও তাফসীরকারদের মধ্যে ভিন্নতা আছে। অংশটির শুরুতে তাবারীর পাঠ: হে মুহাম্মাদ, তুমি কি দেখেছ আবু জাহলকে, যে তোমাকে মাকামের কাছে নামায পড়তে নিষেধ করে? এভাবে আল্লাহ তাঁর নবী আর মুমিনদের অবাক করে দেন আবু জাহলের মূর্খতায়। ওয়াসীত ৯৬:১১ আয়াতকে বলে নবী ﷺ-এর প্রতি আরেকটি সম্বোধন। কুরতুবী, আগেই যেমন দেখা গেছে, কথাটা বলান খোদ আবু জাহলকে, আর ইবন কাসীর নিষেধকারীকে। সা'দী ৯৬:৯ আয়াতে সম্বোধন করেন এই উদ্ধত সীমালঙ্ঘনকারীকে: হে বান্দাকে নামায থেকে নিষেধকারী!"
          },
          {
            "en": "Maududi takes a third line: the audience is apparently every just man, asked what he makes of the act if the servant is rightly guided and the forbidder denies the truth. So the one question is heard three ways. To the Prophet ﷺ it is, in al-Wasit's word on 96:13, a consolation. To the forbidder it is a rebuke. To every fair listener it is a case laid out for judgement. None of the three needs the answer spelled out.",
            "bn": "এই আয়াতের ব্যাখ্যায় মওদূদী তৃতীয় একটি পথ নেন। তাঁর মতে শ্রোতা সম্ভবত প্রত্যেক ন্যায়পরায়ণ মানুষ। তাকে জিজ্ঞেস করা হচ্ছে: বান্দা যদি সঠিক পথে থাকে আর নিষেধকারী সত্যকে অস্বীকার করে, তবে এই কাজকে সে কী বলবে? এভাবে একটিই প্রশ্ন তিনভাবে কানে পৌঁছায়। নবী ﷺ-এর কাছে তা সান্ত্বনা, ৯৬:১৩ আয়াতে ওয়াসীত ঠিক এই শব্দই ব্যবহার করে। নিষেধকারীর কাছে তা তিরস্কার। আর প্রত্যেক ন্যায়নিষ্ঠ শ্রোতার কাছে তা বিচারের জন্য সাজিয়ে রাখা এক মামলা। তিনজনের কারও জন্যই জবাব খুলে বলার দরকার পড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Seen From Both Sides",
          "bn": "দুই দিকই তাঁর চোখে"
        },
        "p": [
          {
            "en": "Two verses on, 96:14 asks: does he not know that Allah sees? Ibn Kathir glosses it: does this man who forbids this rightly guided man not know that Allah sees him, hears his words, and will repay him in full for what he did? At-Tabari reads it of Abu Jahl forbidding Muhammad to worship and pray: does he not know that Allah sees him, and so fear His might and punishment? Al-Qurtubi calls it a confirmation and a rebuke.",
            "bn": "দুই আয়াত পরে ৯৬:১৪ জিজ্ঞেস করে: সে কি জানে না যে আল্লাহ দেখেন? ইবন কাসীরের ব্যাখ্যা: এই হিদায়াতপ্রাপ্ত মানুষটিকে যে নিষেধ করছে, সে কি জানে না যে আল্লাহ তাকে দেখছেন, তার কথা শুনছেন, আর তার কাজের পুরো প্রতিদান তাকে দেবেন? তাবারী আয়াতটি পড়েন আবু জাহলের বেলায়, যে মুহাম্মাদকে রবের ইবাদত আর নামায থেকে নিষেধ করছিল: সে কি জানে না, আল্লাহ তাকে দেখছেন? জানলে তো সে তাঁর পাকড়াও আর শাস্তিকে ভয় করত। কুরতুবী একে বলেন স্বীকারোক্তি আদায় আর তিরস্কার।"
          },
          {
            "en": "Ma'arif al-Qur'an observes that the verse does not say whom Allah is watching. It is of general application, it says: He watches the pious one performing the prayer, and the wretched one obstructing it. Maududi's note makes the same point, that Allah watches both the oppressor and the one wronged. As-Sa'di keeps the object open as well: He sees what he does and carries out. The guided servant and his forbidder stand in the same sight, and there the unspoken answer of 96:11 and 96:12 is finally heard.",
            "bn": "মাআরিফুল কুরআন লক্ষ করে, আল্লাহ কাকে দেখছেন, আয়াতটি তা বলেনি। এর মতে কথাটা সবার বেলায় খাটে। নামাযে দাঁড়ানো মুত্তাকী মানুষটিকেও তিনি দেখেন, আর নামাযে বাধা দেওয়া হতভাগাকেও দেখেন। মওদূদীর টীকাও একই কথা বলে: আল্লাহ জালিমকেও দেখেন, মজলুমকেও দেখেন। সা'দীও দেখার বিষয়টি খোলা রাখেন: সে যা করে আর ঘটায়, তিনি সবই দেখেন। হিদায়াতপ্রাপ্ত বান্দা আর তার নিষেধকারী, দুজনই একই দৃষ্টির সামনে। ৯৬:১১ ও ৯৬:১২ আয়াতের না-বলা জবাবটা শেষমেশ শোনা যায় এখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question Kept for Oneself",
          "bn": "প্রশ্নটা নিজের জন্য"
        },
        "p": [
          {
            "en": "This needs saying plainly. The forbidder in these verses is the man the reports name, in a single episode at Makkah, threatening a servant at prayer beside the Ka'ba. The verses describe what they describe and license nothing against any living person or community. They give no one a warrant to cast a neighbour, a relative, a rival or a ruler as that man. This article passes no verdict on anyone's faith or fate, and the reader should not borrow the verses to pass any.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এ আয়াতগুলোর নিষেধকারী হলো সেই লোক, বর্ণনাগুলো যার নাম বলে। মক্কায় ঘটে যাওয়া একটিমাত্র ঘটনায় কাবার পাশে সে নামাযরত এক বান্দাকে হুমকি দিয়েছিল। আয়াতগুলো যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি দেয় না। প্রতিবেশী, আত্মীয়, প্রতিপক্ষ বা শাসক, কাউকেই সেই লোকের জায়গায় বসানোর অধিকার কারও নেই। এ লেখা কারও ঈমান বা পরিণতি নিয়ে কোনো রায় দেয় না, আর পাঠকেরও উচিত নয় এ আয়াত ধার করে কোনো রায় দেওয়া।"
          },
          {
            "en": "What the verses hand the reader is a question to ask of himself. As-Sa'di's principle travels well: forbidding is rightly aimed only at someone not upon guidance. A word of mockery about a colleague's prayer break, a sigh at a relative's new fast, a joke that talks a friend out of a good habit: each is a small forbidding. Before any of them, the question of 96:11 waits. If this person is upon guidance, or enjoins mindfulness of Allah, what exactly am I stopping?",
            "bn": "আয়াতগুলো পাঠকের হাতে তুলে দেয় নিজেকে করার মতো একটা প্রশ্ন। সা'দীর মূলনীতিটা আমাদের জীবনেও খাটে: নিষেধ ন্যায্যভাবে কেবল তার দিকেই যায়, যে হিদায়াতের উপর নেই। সহকর্মী নামাযের জন্য উঠলে তা নিয়ে একটু বাঁকা কথা, আত্মীয় নতুন করে রোযা রাখা শুরু করলে বিরক্তির দীর্ঘশ্বাস, কিংবা এমন ঠাট্টা যা বন্ধুকে কোনো ভালো অভ্যাস থেকে সরিয়ে আনে। প্রতিটিই ছোট্ট এক নিষেধ। এর যেকোনোটির আগে ৯৬:১১ আয়াতের প্রশ্নটা অপেক্ষা করে আছে। মানুষটি যদি হিদায়াতের উপর থাকে, কিংবা তাকওয়ার কথা বলে, তবে আমি আসলে কী থামাচ্ছি?"
          },
          {
            "en": "The second reading speaks inward too. Al-Wasit hears in the verse a question about what the forbidder himself might have been: guided, following the truth, calling others to piety. Anyone who has ever stood in the way of good can hear that question addressed to his own past, and find in it a road not yet closed. The servant in these verses kept praying, as the surah's close will tell. The reader is asked which of the two he resembles, and which he would rather become.",
            "bn": "দ্বিতীয় পাঠটিও মনের ভেতরে কথা বলে। ওয়াসীত আয়াতে শুনতে পায় এমন এক প্রশ্ন, যা নিষেধকারীর সম্ভাব্য অন্য জীবনের কথা বলে: হিদায়াতপ্রাপ্ত, সত্যের অনুসারী, অন্যকে তাকওয়ার দিকে ডাকা এক জীবন। যে কখনো ভালো কাজের পথে বাধা হয়ে দাঁড়িয়েছে, সে নিজের অতীতের উদ্দেশেও প্রশ্নটা শুনতে পারে। আর তাতে খুঁজে পেতে পারে এমন এক পথ, যা এখনো বন্ধ হয়নি। এ আয়াতগুলোর বান্দা নামায থামাননি, সূরার শেষ আয়াত সে কথা বলবে। পাঠকের কাছে প্রশ্ন: সে দুজনের কার মতো, আর কার মতো হতে চায়?"
          }
        ]
      }
    ]
  },
  "96:15": {
    "sections": [
      {
        "h": {
          "en": "From Question to Warning",
          "bn": "প্রশ্ন থেকে সতর্কবাণীতে"
        },
        "p": [
          {
            "en": "Al-'Alaq 96:14 ends on a question that answers itself: does he not know that Allah sees? The next verse is six words long, and it turns the voice from questioning to warning. Kalla, la-in lam yantahi, la-nasfa'an bi-n-nasiya: No! If he does not desist, We will surely seize him by the forelock. Ibn Kathir introduces it in two words, saying that Allah speaks here threatening and warning. As-Sa'di frames it the same way: then He threatened him, if he persisted in his state.",
            "bn": "৯৬:১৪ আয়াত শেষ হয় এমন এক প্রশ্নে, যার জবাব প্রশ্নের ভেতরেই আছে: সে কি জানে না যে আল্লাহ দেখেন? পরের আয়াতটি মাত্র ছয়টি শব্দের। এখানে এসে কথার সুর প্রশ্ন থেকে সতর্কবাণীতে বদলে যায়। কাল্লা, লাইন লাম ইয়ানতাহি, লানাসফাআন বিন-নাসিয়াহ: না! সে যদি বিরত না হয়, আমি অবশ্যই তার কপালের চুল ধরে টানব। ইবন কাসীর দুই শব্দে আয়াতটির পরিচয় দেন: আল্লাহ এখানে কথা বলছেন হুমকি আর সতর্ক করার সুরে। সা'দীও একইভাবে শুরু করেন: তারপর তিনি তাকে হুমকি দিলেন, যদি সে নিজের অবস্থায় অটল থাকে।"
          },
          {
            "en": "The verse has three parts, and each draws its own discussion. There is the word of rebuttal, kalla, which the commentators tie to different things. There is the condition, which leaves the threat waiting on what the man does next. And there is the answer, a verb from the root s-f-' that the commentators read in four ways. The scene behind it, from 96:9 on, has its own articles.",
            "bn": "আয়াতটির তিনটি অংশ, আর প্রতিটি অংশ নিয়ে আলাদা আলোচনা আছে। প্রথমে খণ্ডনের শব্দ কাল্লা। তাফসীরকারেরা একে ভিন্ন ভিন্ন কথার সঙ্গে জোড়েন। তারপর শর্ত, যা হুমকিটাকে ঝুলিয়ে রাখে লোকটির পরের পদক্ষেপের উপর। শেষে জবাব, স-ফ-আ ধাতুর একটি ক্রিয়া, যার চারটি ব্যাখ্যা তাঁরা দিয়েছেন। এর পেছনের ঘটনা, ৯৬:৯ থেকে শুরু, আলাদা প্রবন্ধে আলোচিত হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "No, Not as He Boasted",
          "bn": "বড়াইয়ের জবাবে না"
        },
        "p": [
          {
            "en": "At-Tabari reads kalla as a reply to a boast. It is not as he said, that he would tread on the neck of Muhammad ﷺ; he is not able to do that, and he will not reach him. Al-Muyassar, in a summary that runs across 96:14 to 96:19, puts it in nearly the same words: the matter is not as Abu Jahl claims.",
            "bn": "তাবারী কাল্লাকে পড়েন একটা বড়াইয়ের জবাব হিসেবে। সে যা বলেছে, মুহাম্মাদ ﷺ-এর ঘাড় সে পায়ে মাড়াবে, ব্যাপারটা তেমন নয়। সে তা করতে পারবে না, তাঁর কাছ পর্যন্ত পৌঁছাতেই পারবে না। মুয়াসসার ৯৬:১৪ থেকে ৯৬:১৯ পর্যন্ত এক টানা সারসংক্ষেপে প্রায় একই কথা বলে: আবু জাহল যা দাবি করে, ব্যাপার তেমন নয়।"
          },
          {
            "en": "Al-Baghawi ties the word to the verse before it instead. His whole gloss on kalla is a short clause: he does not know that. Read this way, kalla closes the question of 96:14. Does he not know that Allah sees? No, he does not know it, or he would not act as he does. The two readings point the word in different directions: at-Tabari and al-Muyassar aim it at the man's boast, al-Baghawi at his ignorance. This article leaves both standing.",
            "bn": "বাগাভী শব্দটিকে জোড়েন আগের আয়াতের সঙ্গে। কাল্লা নিয়ে তাঁর পুরো ব্যাখ্যা ছোট্ট একটা কথা: সে তা জানে না। এভাবে পড়লে কাল্লা ৯৬:১৪ আয়াতের প্রশ্নটার ইতি টানে। সে কি জানে না যে আল্লাহ দেখেন? না, সে জানে না। জানলে এমন আচরণ করত না। দুই ব্যাখ্যা শব্দটিকে দুই দিকে তাক করে। তাবারী আর মুয়াসসার তা ছোড়েন লোকটির বড়াইয়ের দিকে, বাগাভী তার অজ্ঞতার দিকে। এ প্রবন্ধ দুটোকেই নিজের জায়গায় রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What He Must Turn Back From",
          "bn": "যা থেকে তাকে ফিরতে হবে"
        },
        "p": [
          {
            "en": "La-in lam yantahi: if he does not desist. The verse leaves the object unsaid, and the commentators fill it in differently. At-Tabari: if Abu Jahl does not stop from Muhammad. Al-Qurtubi: from harming you, O Muhammad. Al-Baghawi: from harming His Prophet ﷺ and denying him. Ibn Kathir: if he does not turn back from what he is in, of discord and obstinacy. As-Sa'di keeps it widest, from what he says and does. Al-Muyassar names two things together, his hostility and the harm he causes.",
            "bn": "লাইন লাম ইয়ানতাহি: সে যদি বিরত না হয়। কী থেকে বিরত, আয়াত তা বলে না। তাফসীরকারেরা ফাঁকটা ভরেছেন ভিন্ন ভিন্নভাবে। তাবারী: আবু জাহল যদি মুহাম্মাদ ﷺ থেকে বিরত না হয়। কুরতুবী: হে মুহাম্মাদ, তোমাকে কষ্ট দেওয়া থেকে। বাগাভী: তাঁর নবী ﷺ-কে কষ্ট দেওয়া আর তাঁকে মিথ্যাবাদী বলা থেকে। ইবন কাসীর: সে যে বিরোধিতা আর একগুঁয়েমিতে ডুবে আছে, তা থেকে যদি না ফেরে। সা'দী রাখেন সবচেয়ে প্রশস্ত করে: সে যা বলে আর যা করে, তা থেকে। মুয়াসসার একসঙ্গে দুটি জিনিসের নাম নেয়, তার শত্রুতা আর তার দেওয়া কষ্ট।"
          },
          {
            "en": "At-Tabari's and al-Qurtubi's wording points at harm done to one person; Ibn Kathir's points at the obstinacy behind it; as-Sa'di's covers speech and deed alike. What all of them share is the shape of the sentence. The threat that follows is conditional. It hangs on a man not stopping, which means that, as the verse is phrased, stopping was still open to him. The Qur'an names the punishment and, in the same breath, the one thing that would keep it away.",
            "bn": "তাবারী আর কুরতুবীর কথা একজন মানুষকে দেওয়া কষ্টের দিকে ইঙ্গিত করে। ইবন কাসীরের কথা তার পেছনের একগুঁয়েমির দিকে। সা'দীর কথায় কথা ও কাজ দুটোই ঢুকে যায়। তবে সবার মধ্যে মিল বাক্যের গড়নে। পরের হুমকিটা শর্তের উপর দাঁড়িয়ে। তা নির্ভর করছে লোকটির না থামার উপর। মানে আয়াতের ভাষা অনুযায়ী থেমে যাওয়ার পথ তখনো তার সামনে খোলা ছিল। কুরআন শাস্তির কথা বলে, আর একই নিঃশ্বাসে বলে দেয় কোন একটি জিনিস তা ঠেকিয়ে রাখত।"
          }
        ]
      },
      {
        "h": {
          "en": "One Verb, Four Pictures",
          "bn": "এক ক্রিয়া, চার ছবি"
        },
        "p": [
          {
            "en": "La-nasfa'an bi-n-nasiya. At-Tabari's first gloss is plain: We will surely take him by the front of his head, and abase him. Al-Qurtubi opens with the same sense, We will take him by the forelock and humble him. As-Sa'di adds an adverb, a violent seizing. Ma'arif al-Qur'an says the verb means to seize and drag, and notes that a man whose forelock is seized becomes helpless in the hands of the one who holds it.",
            "bn": "লানাসফাআন বিন-নাসিয়াহ। তাবারীর প্রথম ব্যাখ্যা সোজা: আমি অবশ্যই তার মাথার সামনের অংশ ধরব আর তাকে লাঞ্ছিত করব। কুরতুবীও শুরু করেন একই অর্থে: আমি তাকে কপালের চুল ধরে অপদস্থ করব। সা'দী যোগ করেন একটি বিশেষণ, কঠোরভাবে ধরা। মাআরিফুল কুরআন বলে, ক্রিয়াটির অর্থ ধরে হেঁচড়ে টানা। সেখানে আরও বলা হয়েছে, কারও কপালের চুল মুঠোয় ধরা পড়লে সে ধরে রাখা লোকটির হাতে অসহায় হয়ে যায়।"
          },
          {
            "en": "A second reading changes the picture from seizing to scorching. At-Tabari reports it with the words it is said: the meaning is We will blacken his face, and the forelock alone is named for the whole face because it sits at the front of it. Ibn Kathir takes this as his only gloss: We will brand it with blackness on the Day of Resurrection. Al-Qurtubi gives the root behind it: one says that fire or sun has safa'a someone when it has darkened his face.",
            "bn": "দ্বিতীয় ব্যাখ্যায় ছবিটা ধরা থেকে বদলে যায় পোড়ানোতে। তাবারী এটি আনেন 'বলা হয়' কথাটি দিয়ে: অর্থ হলো, আমি তার মুখ কালো করে দেব। গোটা মুখের বদলে শুধু কপালের চুলের নাম এসেছে, কারণ তা মুখের একেবারে সামনে থাকে। ইবন কাসীর এটিকেই তাঁর একমাত্র ব্যাখ্যা হিসেবে নেন: কিয়ামতের দিন আমি তাতে কালো দাগ লাগিয়ে দেব। কুরতুবী এর পেছনের ধাতুটা দেখান: আগুন বা রোদ কারও মুখের রং বদলে কালচে করে দিলে আরবরা বলে, তাকে সাফা'আ করেছে।"
          },
          {
            "en": "A third reading carries the seizing into the Fire. At-Tabari gives it as a further it is said: We will take him by his forelock to the Fire, as Allah says in 55:41 that the guilty are seized by the forelocks and the feet. Al-Baghawi makes this his reading, We will drag him by it to the Fire, and al-Muyassar says he will be seized violently and thrown into the Fire. Al-Qurtubi relays al-Mubarrad, for whom safa' is a hard pull. A fourth reading, which al-Qurtubi gives as it is said, makes safa' a blow: We will slap his face.",
            "bn": "তৃতীয় ব্যাখ্যা ধরাটাকে টেনে নিয়ে যায় জাহান্নাম পর্যন্ত। তাবারী এটিও আনেন 'বলা হয়' বলে: আমি তার কপালের চুল ধরে তাকে আগুনে নিয়ে যাব, যেমন আল্লাহ ৫৫:৪১ আয়াতে বলেছেন, অপরাধীদের ধরা হবে কপালের চুল আর পা ধরে। বাগাভী এটিকেই নিজের ব্যাখ্যা করেছেন: আমি তাকে তা ধরে আগুনের দিকে হেঁচড়ে নিয়ে যাব। মুয়াসসার বলে, তাকে কঠোরভাবে ধরে আগুনে ছুড়ে ফেলা হবে। কুরতুবী মুবাররাদের মত উদ্ধৃত করেন, তাঁর কাছে সাফ' মানে জোরে টান। চতুর্থ ব্যাখ্যা, যা কুরতুবী 'বলা হয়' দিয়ে আনেন, সাফ'কে বলে আঘাত: আমি তার মুখে চড় মারব।"
          },
          {
            "en": "Al-Qurtubi does not choose between these. He says that all of it is close in meaning, and then joins the pictures into one: the blow is gathered on him at the seizing, and then he is dragged to Hell. The commentators agree on humiliation and differ on its image: a hand in the hair, a face darkened, a body dragged, a face struck. This article settles none of them.",
            "bn": "কুরতুবী এগুলোর কোনো একটি বেছে নেন না। তিনি বলেন, সবগুলোর অর্থ কাছাকাছি। তারপর ছবিগুলো জুড়ে দেন এক জায়গায়: ধরার মুহূর্তে তার উপর আঘাতও এসে পড়বে, তারপর তাকে টেনে নেওয়া হবে জাহান্নামে। লাঞ্ছনার কথায় সবাই একমত। মতভেদ শুধু তার ছবিতে: চুলে মুঠো, কালো হয়ে যাওয়া মুখ, হেঁচড়ে টানা দেহ, চড় খাওয়া মুখ। এ প্রবন্ধ কোনোটির পক্ষে রায় দিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hair Above the Brow",
          "bn": "কপালের উপরের চুলগুচ্ছ"
        },
        "p": [
          {
            "en": "Al-Baghawi and al-Qurtubi define an-nasiya the same way: the hair at the front of the head. Al-Qurtubi then widens it. The word can stand for the whole person, as when one says this is a blessed nasiya, meaning the man himself. And he explains why the forelock is named at all: it was the custom of the Arabs, when they meant to abase and humiliate someone, to take him by his forelock.",
            "bn": "বাগাভী আর কুরতুবী নাসিয়ার সংজ্ঞা দেন একইভাবে: মাথার সামনের দিকের চুল। কুরতুবী এরপর অর্থটা আরও বিস্তৃত করেন। শব্দটি পুরো মানুষটিকেও বোঝাতে পারে। যেমন বলা হয়, এ এক বরকতময় নাসিয়া, মানে মানুষটি নিজেই। কপালের চুলের কথাই কেন এল, তাও তিনি ব্যাখ্যা করেন। আরবদের রীতি ছিল, কাউকে অপদস্থ ও হেয় করতে চাইলে তারা তার কপালের চুল ধরত।"
          },
          {
            "en": "He grounds the verb in the speech of the Arabs as well. The philologists, he says, use safa'tu bi-sh-shay' when one grips a thing and pulls it hard, and one says that a rider safa'a the forelock of his horse. He cites a line of poetry about men who, when the shouting rises, are seen either bridling their colts or gripping them. For the scorching reading he cites a second line, on hearthstones left blackened, suf', at an old camp.",
            "bn": "ক্রিয়াটির শিকড়ও তিনি খোঁজেন আরবদের মুখের ভাষায়। তিনি বলেন, ভাষাবিদেরা কোনো জিনিস শক্ত করে ধরে জোরে টানলে বলেন, সাফা'তু বিশ-শাই'। ঘোড়সওয়ার তার ঘোড়ার কপালের চুল ধরলেও বলা হয়, সে সাফা'আ করেছে। এর প্রমাণে তিনি একটি কবিতার চরণ আনেন: এমন এক দল, শোরগোল বাড়লে দেখা যায় তাদের কেউ নিজের বাচ্চা ঘোড়ায় লাগাম পরাচ্ছে, কেউ তাকে মুঠোয় ধরছে। পোড়ানোর অর্থের জন্য আনেন আরেকটি চরণ, পুরনো এক তাঁবুর জায়গায় পড়ে থাকা কালো হয়ে যাওয়া চুলার পাথর নিয়ে।"
          },
          {
            "en": "A small matter of script sits in the same word. The mushaf writes it with an alif and tanwin at the end, la-nasfa'an. As-Sa'di and al-Baghawi, in the texts fetched for this verse, print it with a written nun, which sounds the same; both record the light nun of emphasis. As-Sa'di ends his gloss with a short clause about the forelock: and it is worthy of that. Why it is worthy, the next verse, 96:16, says with two adjectives of its own, and that verse is left to its own article.",
            "bn": "একই শব্দে লেখার একটা ছোট্ট বিষয়ও আছে। মুসহাফে শব্দটির শেষে লেখা হয় আলিফ আর তানবীন দিয়ে, লানাসফাআন। এ আয়াতের জন্য সংগৃহীত সা'দী আর বাগাভীর লেখায় তা ছাপা হয়েছে লিখিত নূন দিয়ে, উচ্চারণ একই। দুটোই জোর বোঝানোর হালকা নূনের দুই লিখনরূপ। সা'দী কপালের চুল নিয়ে তাঁর ব্যাখ্যা শেষ করেন ছোট্ট এক বাক্যে: আর তা এরই যোগ্য। কেন যোগ্য, তা পরের আয়াত ৯৬:১৬ নিজের দুটি বিশেষণে বলে দেয়। সে আয়াতের আলোচনা তার নিজের প্রবন্ধের জন্য রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Trench of Fire Between",
          "bn": "মাঝখানে আগুনের খন্দক"
        },
        "p": [
          {
            "en": "No tafsir read for this verse attaches a sound hadith to its words alone. Ibn Kathir, in his comment on this passage, cites a report of Abu Hurayrah and says that Ahmad, Muslim, an-Nasa'i and Ibn Abi Hatim recorded it. Sahih Muslim (2797) confirms it. It has been named, though not quoted, in the articles on 96:7 and on 96:11 and 96:12. It is given whole here, translated from Muslim's Arabic.",
            "bn": "এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর শুধু এর শব্দগুলোর সঙ্গে কোনো সহীহ হাদীস জোড়েনি। ইবন কাসীর এ অংশের ব্যাখ্যায় আবু হুরায়রা (রাঃ)-এর একটি বর্ণনা আনেন। তিনি বলেন, আহমাদ, মুসলিম, নাসাঈ ও ইবন আবী হাতিম এটি বর্ণনা করেছেন। সহীহ মুসলিমের ২৭৯৭ নম্বরে তা পাওয়া গেছে। ৯৬:৭ ও ৯৬:১১ ও ৯৬:১২ আয়াতের প্রবন্ধে এর নাম এসেছে, উদ্ধৃতি আসেনি। এখানে পুরোটা দেওয়া হলো, মুসলিমের আরবি থেকে অনুবাদ করে।"
          },
          {
            "en": "Abu Hurayrah (RA) said: Abu Jahl said, \"Does Muhammad cover his face with dust among you?\" He was told yes. He said, \"By al-Lat and al-'Uzza, if I see him doing that, I will tread on his neck, or I will rub his face in the dust.\" He came to the Messenger of Allah ﷺ as he prayed, meaning to tread on his neck. Nothing startled them but that he was falling back on his heels, shielding himself with his hands. He was asked, \"What is wrong with you?\" He said, \"Between me and him is a trench of fire, and terror, and wings.\"",
            "bn": "আবু হুরায়রা (রাঃ) বলেন: আবু জাহল বলল, \"মুহাম্মাদ কি তোমাদের সামনে মাটিতে মুখ লাগায়?\" তাকে বলা হলো, হ্যাঁ। সে বলল, \"লাত আর উযযার কসম, আমি যদি তাকে এমন করতে দেখি, তার ঘাড়ে পা দিয়ে মাড়াব, নয়তো তার মুখ মাটিতে ঘষে দেব।\" রাসূলুল্লাহ ﷺ তখন নামায পড়ছিলেন, সে এল তাঁর ঘাড়ে পা দেওয়ার মতলবে। হঠাৎ লোকেরা অবাক হয়ে দেখল, সে পেছনের দিকে পিছু হটছে আর দুই হাত দিয়ে নিজেকে আড়াল করছে। তাকে জিজ্ঞেস করা হলো, \"তোমার কী হলো?\" সে বলল, \"আমার আর তাঁর মাঝখানে আগুনের একটা খন্দক, আর ভয়ংকর কিছু, আর অনেক ডানা।\""
          },
          {
            "en": "The Messenger of Allah ﷺ said, \"Had he come near me, the angels would have snatched him away limb by limb.\" Then Allah revealed, and the narrator says, we do not know whether it is in Abu Hurayrah's report or something that reached him, the passage from No, man surely transgresses to No, do not obey him, 96:6 to 96:19, with a gloss after 96:13 naming Abu Jahl. 'Ubaydullah adds in his narration: and He commanded him what He commanded him. Ibn 'Abd al-A'la adds: let him call his nadiyah, meaning his people.",
            "bn": "রাসূলুল্লাহ ﷺ বললেন, \"সে যদি আমার কাছে আসত, ফেরেশতারা তাকে এক এক অঙ্গ করে ছিনিয়ে নিত।\" এরপর আল্লাহ নাযিল করলেন, \"না, মানুষ অবশ্যই সীমা ছাড়িয়ে যায়\" থেকে \"না, তুমি তার কথা মেনো না\" পর্যন্ত, অর্থাৎ ৯৬:৬ থেকে ৯৬:১৯। ৯৬:১৩ আয়াতের পরে একটি টীকা বলে দেয়, এখানে আবু জাহলের কথা। বর্ণনাকারী বলেন, এ অংশ আবু হুরায়রার বর্ণনারই, নাকি অন্য কোথাও থেকে তাঁর কাছে পৌঁছেছে, আমরা জানি না। উবাইদুল্লাহ তাঁর বর্ণনায় যোগ করেন: আর তিনি তাঁকে যা আদেশ করার করলেন। ইবন আব্দিল আ'লা যোগ করেন: সে তার নাদিয়াকে ডাকুক, মানে তার গোত্রকে।"
          },
          {
            "en": "Muslim placed the report in his Sahih, and the published text adds no further grading. The narrator's doubt belongs to the wording and is kept with it: the scene is reported firmly, its link to the revelation with hesitation. The shorter report of Ibn 'Abbas in al-Bukhari, on the same threat to tread on the Prophet's neck, is quoted in the article on 96:11 and 96:12 and is not repeated. Ibn Kathir's report of Abu Jahl boasting of his kinsmen at the Maqam belongs to 96:17 and 96:18.",
            "bn": "মুসলিম বর্ণনাটি তাঁর সহীহ গ্রন্থে রেখেছেন। পাঠে এর বাইরে আর কোনো মান নির্ণয় নেই। বর্ণনাকারীর সংশয়টুকু বর্ণনারই অংশ, তাই এখানেও তা রাখা হলো। ঘটনাটি এসেছে দৃঢ়ভাবে, কিন্তু নাযিলের সঙ্গে তার সম্পর্কের কথা এসেছে দ্বিধা নিয়ে। ঘাড়ে পা দেওয়ার একই হুমকি নিয়ে বুখারীতে ইবন আব্বাস (রাঃ)-এর ছোট বর্ণনাটি ৯৬:১১ ও ৯৬:১২ আয়াতের প্রবন্ধে উদ্ধৃত হয়েছে, এখানে আর আনা হলো না। মাকামের কাছে আবু জাহলের নিজের আত্মীয়স্বজনের বড়াইয়ের যে বর্ণনা ইবন কাসীর আনেন, তা ৯৬:১৭ ও ৯৬:১৮ আয়াতের বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Threat Turned Outward",
          "bn": "সতর্কবাণী সবার দিকে"
        },
        "p": [
          {
            "en": "Al-Qurtubi adds a sentence that widens the verse without lifting it off its man. The verse, even if it concerns Abu Jahl, is an admonition to people and a threat to whoever refrains from obedience or bars another from it. Two acts are named: holding back from obedience oneself, and standing in another's way. The second is what the man of 96:9 and 96:10 did, forbidding a servant when he prays. The first is quieter and more common, and al-Qurtubi places it under the same warning.",
            "bn": "কুরতুবী একটি বাক্য যোগ করেন, যা আয়াতটিকে তার নির্দিষ্ট মানুষটি থেকে আলাদা না করেই প্রশস্ত করে দেয়। আয়াতটি আবু জাহলকে নিয়ে হলেও তা মানুষের জন্য উপদেশ, আর হুমকি তাদের জন্য, যারা নিজে আনুগত্য থেকে বিরত থাকে বা অন্যকে বিরত রাখে। দুটি কাজের নাম এখানে আছে। একটি নিজে আনুগত্য থেকে সরে থাকা, অন্যটি কারও পথে বাধা হয়ে দাঁড়ানো। দ্বিতীয়টিই করেছিল ৯৬:৯ ও ৯৬:১০ আয়াতের লোকটি, নামাযরত বান্দাকে নিষেধ করে। প্রথমটি নিঃশব্দ, অনেক বেশি চোখে পড়ে না, অথচ কুরতুবী সেটিকেও একই সতর্কবাণীর নিচে রেখেছেন।"
          },
          {
            "en": "This needs saying plainly. The verse describes what one man in Makkah did and what was threatened if he did not stop. It licenses nothing against any living person or community: it hands no one the forelock of anyone, and it makes no reader the hand that seizes. In every reading the seizing is Allah's own, We will seize, and where a commentator places it, it is on the Day of Resurrection or in the Fire. The warning al-Qurtubi turns outward lands first on the reader who holds back from obedience or holds another back.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি মক্কার একজন লোকের কাজের বর্ণনা দেয়, আর সে না থামলে কী হবে তার হুমকি। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। কারও হাতে অন্য কারও কপালের চুল তুলে দেয় না, কোনো পাঠককে ধরার হাত বানায় না। সব ব্যাখ্যাতেই ধরবেন আল্লাহ নিজে: আমি ধরব। আর কোনো তাফসীরকার এর সময় বা স্থান বললে তা কিয়ামতের দিন বা জাহান্নাম। কুরতুবী যে সতর্কবাণী সবার দিকে ফিরিয়ে দেন, তা প্রথমে এসে পড়ে সেই পাঠকের উপর, যে নিজে আনুগত্য থেকে পিছিয়ে থাকে বা অন্যকে পিছিয়ে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "While the If Still Stands",
          "bn": "যতক্ষণ যদি টিকে আছে"
        },
        "p": [
          {
            "en": "The verse holds its threat behind one small word, la-in, if. Whichever picture of the verb a reader follows, the grip, the darkening, the dragging or the blow, it is promised to a man who does not desist, and to no one else. The commentators fetched here say what he was to desist from; the sentence itself says that desisting was possible. A warning that names its condition is also a warning that leaves time, and the time is given so that it may be used.",
            "bn": "আয়াতটি তার হুমকি আটকে রেখেছে ছোট্ট একটি শব্দের পেছনে, লাইন, যদি। পাঠক ক্রিয়াটির যে ছবিই নিন, চুলে মুঠো, মুখ কালো হওয়া, হেঁচড়ে টানা বা চড়, সবই প্রতিশ্রুত সেই লোকের জন্য, যে বিরত হয় না, আর কারও জন্য নয়। এখানে সংগৃহীত তাফসীরকারেরা বলে দেন কী থেকে তাকে বিরত হতে হতো। আর বাক্যটি নিজেই বলে, বিরত হওয়া সম্ভব ছিল। যে সতর্কবাণী নিজের শর্তের কথা বলে, তা সময়ও দেয়। আর সময় দেওয়া হয় কাজে লাগানোর জন্য।"
          },
          {
            "en": "For the reader the question is practical. What have I been told, by the Qur'an or by my own conscience, to stop, and still not stopped? Whom have I discouraged from a prayer, a fast or a good habit, with a joke, a look or a word? The forelock is the part of a person that goes first, the part pride lifts. The surah's last verse, 96:19, shows where the same brow can go instead: down to the ground in prostration, freely, before any hand takes hold of it.",
            "bn": "পাঠকের জন্য প্রশ্নটা একেবারে কাজের। কুরআন বা আমার নিজের বিবেক আমাকে কোন জিনিস ছাড়তে বলেছে, অথচ আমি এখনো ছাড়িনি? ঠাট্টা করে, চোখের ইশারায় বা একটা কথায় কাকে আমি নামায, রোযা বা কোনো ভালো অভ্যাস থেকে নিরুৎসাহিত করেছি? কপালের চুল মানুষের সেই অংশ, যা সবার আগে এগিয়ে থাকে, অহংকার যাকে উঁচু করে রাখে। সূরার শেষ আয়াত ৯৬:১৯ দেখিয়ে দেয়, সেই একই কপাল এর বদলে কোথায় যেতে পারে: মাটিতে, সিজদায়, নিজের ইচ্ছায়, কোনো হাত তাকে ধরার আগেই।"
          }
        ]
      }
    ]
  },
  "96:17": {
    "sections": [
      {
        "h": {
          "en": "Go and Fetch Them",
          "bn": "যারা আছে, ডেকে আনুক"
        },
        "p": [
          {
            "en": "Fa-l-yad'u nadiyah: then let him call his gathering. Since 96:9 the surah has been speaking of one who forbids a servant when he prays. In 96:15 he is told what follows if he does not stop, and 96:16 describes the forelock he would be seized by. Then, for two words, the speech turns to the people around him. He is not argued with, and he is not described any further. He is told to go and fetch whoever he has.",
            "bn": "ফাল-ইয়াদউ নাদিয়াহ: তাহলে সে তার আসরের লোকদের ডাকুক। ৯৬:৯ থেকে সূরাটি এমন একজনের কথা বলছে, যে এক বান্দাকে নামাজ পড়তে বাধা দেয়। সে না থামলে কী হবে, ৯৬:১৫ তা জানিয়ে দেয়। যে কপালের চুল ধরে তাকে টানা হবে, ৯৬:১৬ তার পরিচয় দেয়। এরপর দুটি শব্দের জন্য কথা ঘুরে যায় তার চারপাশের মানুষের দিকে। তার সঙ্গে আর তর্ক নেই, তার আর কোনো বর্ণনাও নেই। শুধু বলা হলো, যারা তার আছে, গিয়ে তাদের ডেকে আনুক।"
          },
          {
            "en": "In al-Baghawi's commentary the verse arrives as a reply. He sets down the man's boast first and then writes: Allah said, then let him call his nadi. So there are three things to follow here: the boast these words answer, the noun they turn on, and the odd kind of command they give. The wider scene, with the threat to tread on the Prophet's ﷺ neck, is told in the reflections on 96:11, 96:12 and 96:15 and is not retold.",
            "bn": "বাগাভীর তাফসীরে আয়াতটি আসে জবাব হয়ে। তিনি আগে লোকটির বড়াই তুলে ধরেন, তারপর লেখেন: আল্লাহ বললেন, তাহলে সে তার নাদী ডাকুক। তাই এখানে দেখার বিষয় তিনটি। কোন বড়াইয়ের জবাবে কথাটা এল, নাদী বলতে কাদের বোঝায়, আর এ আদেশ আসলে কেমন আদেশ। পেছনের বড় ঘটনাটা, নবী ﷺ-এর ঘাড় মাড়ানোর হুমকিসহ, ৯৬:১১ ও ৯৬:১২ আর ৯৬:১৫ আয়াতের আলোচনায় বলা আছে। এখানে তা আর বলা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Largest Gathering in the Valley",
          "bn": "উপত্যকার সবচেয়ে বড় আসর"
        },
        "p": [
          {
            "en": "At-Tabari says why the words were spoken, and marks it as something that has reached him. Abu Jahl had forbidden the Prophet ﷺ to pray at the Maqam. The Messenger of Allah ﷺ rebuked him and spoke sternly to him. Abu Jahl then asked on what strength Muhammad was threatening him, when he had the largest nadi of all the people of the valley. So, at-Tabari continues, Allah spoke the warning about the forelock, and after it: let him then call that nadi of his.",
            "bn": "কথাটা কেন বলা হলো, তাবারী তা জানান, আর বলে রাখেন যে এটা তাঁর কাছে এভাবে পৌঁছেছে। আবু জাহল নবী ﷺ-কে মাকামের কাছে নামাজ পড়তে নিষেধ করেছিল। রাসূলুল্লাহ ﷺ তাকে ধমক দিলেন, কড়া কথা শোনালেন। তখন আবু জাহল জানতে চাইল, মুহাম্মাদ কিসের জোরে তাকে হুমকি দিচ্ছেন, এ উপত্যকার মানুষের মধ্যে তার নাদীই তো সবচেয়ে বড়। তাবারী বলেন, এরপর আল্লাহ কপালের চুল ধরার সেই সতর্কবাণী শোনালেন, আর তারপর বললেন: তাহলে সে এবার তার সেই নাদী ডাকুক।"
          },
          {
            "en": "Read in that setting, the verse picks up the man's own word. He had put his nadi forward as the reason nobody could threaten him, and the reply hands the same word back. The stern answer at the Maqam is told here as at-Tabari tells it. It was given to someone who was trying to stop a prayer, and nothing in his account finds any fault in it. The fault in the scene lies with the one who forbade.",
            "bn": "এ পটভূমিতে পড়লে দেখা যায়, আয়াতটি লোকটির নিজের শব্দই তুলে নিয়েছে। কেউ তাকে হুমকি দিতে পারে না, এর প্রমাণ হিসেবে সে হাজির করেছিল তার নাদী। জবাবে সেই শব্দটাই তাকে ফিরিয়ে দেওয়া হলো। মাকামের কাছে দেওয়া কড়া জবাবটা এখানে তাবারী যেভাবে বলেছেন সেভাবেই বলা হলো। তা ছিল এমন একজনের জন্য, যে নামাজ বন্ধ করতে চাইছিল। তাবারীর বর্ণনায় এতে কোনো দোষের ইঙ্গিত নেই। দোষ ছিল তার, যে নিষেধ করেছিল।"
          },
          {
            "en": "Al-Baghawi, on the verse before this one, relays the boast from Ibn 'Abbas (RA) in a louder form, without giving a chain there. Told off for forbidding the prayer, Abu Jahl asks whether he is really being rebuked, and swears to fill the valley with horses and young men. In both tellings he says nothing in defence of what he did. He counts who would come.",
            "bn": "আগের আয়াতের ব্যাখ্যায় বাগাভী ইবন আব্বাস (রাঃ) থেকে এ বড়াই আনেন আরও চড়া সুরে, সেখানে কোনো সনদ তিনি দেননি। নামাজে বাধা দেওয়ায় ধমক খেয়ে আবু জাহল বলে ওঠে, আমাকে ধমক দেওয়া হচ্ছে? তারপর কসম খেয়ে বলে, ঘোড়া আর জোয়ান ছেলে দিয়ে সে গোটা উপত্যকা ভরে ফেলবে। দুই বর্ণনার কোনোটিতেই সে নিজের কাজের পক্ষে একটা যুক্তিও দেয় না। সে শুধু গোনে, কতজন আসবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Line the Narrator Lost",
          "bn": "বর্ণনাকারীর হারানো একটি কথা"
        },
        "p": [
          {
            "en": "At-Tabari then brings the reports he is leaning on. Two of them run through Dawud ibn Abi Hind from 'Ikrima to Ibn 'Abbas (RA), and they do not tell it in the same order. In the first, the man passes by the Maqam, words are exchanged, and this verse and the next come down. In the second, 96:9 to 96:16 come down first, because he had forbidden the prayer. Only then does he boast of his nadi, and 96:17 and 96:18 come down in reply.",
            "bn": "এরপর তাবারী সেই বর্ণনাগুলো আনেন, যার উপর তিনি ভর করেছেন। এর দুটি এসেছে দাউদ ইবন আবী হিন্দ থেকে, তিনি ইকরিমা থেকে, তিনি ইবন আব্বাস (রাঃ) থেকে। দুটিতে ঘটনার ক্রম এক নয়। প্রথমটিতে লোকটি মাকামের পাশ দিয়ে যায়, কথা কাটাকাটি হয়, তারপর এ আয়াত আর পরের আয়াত নাযিল হয়। দ্বিতীয়টিতে নামাজে বাধা দেওয়ার কারণে আগে নাযিল হয় ৯৬:৯ থেকে ৯৬:১৬। এরপর সে তার নাদী নিয়ে বড়াই করে, আর তার জবাবে নাযিল হয় ৯৬:১৭ ও ৯৬:১৮।"
          },
          {
            "en": "The second version has a small, honest gap. After the boast the Prophet ﷺ said something, and Dawud, who passes the report on, adds: I did not retain it. He does not guess at the words, and at-Tabari leaves the gap where it is. So does this page. Nor does at-Tabari comment on the difference in order, whether 96:17 came in the same breath as the verses before it or followed them as a separate answer. He sets the reports side by side.",
            "bn": "দ্বিতীয় বর্ণনায় ছোট্ট একটা ফাঁক আছে, আর তা সততার ফাঁক। বড়াইটা শুনে নবী ﷺ কিছু একটা বলেছিলেন। বর্ণনাকারী দাউদ সেখানে জানিয়ে দেন: কথাটা আমি মনে রাখতে পারিনি। তিনি আন্দাজে কিছু বসাননি, তাবারীও ফাঁকটা যেমন ছিল তেমনই রেখেছেন। এ পাতাও তা-ই করছে। ক্রমের পার্থক্য নিয়েও তাবারী কিছু বলেন না। ৯৬:১৭ কি আগের আয়াতগুলোর সঙ্গে একই সময়ে এসেছিল, নাকি পরে আলাদা জবাব হয়ে, সে প্রশ্ন তিনি তোলেননি। বর্ণনাগুলো তিনি পাশাপাশি রেখে দেন।"
          },
          {
            "en": "At-Tirmidhi (3349) also records a report of Ibn 'Abbas (RA) through the same Dawud, naming this verse and the next as what was revealed. His own grading is hasan gharib sahih. Because the collector himself includes the word gharib, his report is only mentioned and its wording is not quoted. What is told above is at-Tabari's account, from his own prose and from the two reports he relays, and he sets no grading beside them.",
            "bn": "তিরমিযীও (৩৩৪৯) একই দাউদের সূত্রে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা এনেছেন, আর তাতে নাযিল হওয়া আয়াত হিসেবে এ আয়াত ও পরেরটির কথাই আছে। তাঁর নিজের দেওয়া মান হাসান গরীব সহীহ। সংকলক নিজেই গরীব শব্দটি রেখেছেন, তাই তাঁর বর্ণনার শুধু উল্লেখ করা হলো, ভাষা উদ্ধৃত করা হলো না। উপরে যা বলা হয়েছে, তা তাবারীর বিবরণ, তাঁর নিজের কথা আর তাঁর আনা দুটি বর্ণনা থেকে। সেগুলোর পাশে তিনি কোনো মান উল্লেখ করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Room and Its People",
          "bn": "আসর, নাকি আসরের মানুষ"
        },
        "p": [
          {
            "en": "What is a nadi? At-Tabari answers in one line: the nadi is the majlis, the sitting. Al-Qurtubi, on the next verse, says that in the speech of the Arabs it is the sitting where people gather, and that what is meant here is the people of the nadi. He brings a line of Zuhayr about gatherings visited by word and by deed. A room cannot come when it is called, so the word stands for those who fill it.",
            "bn": "নাদী কী? তাবারী এক কথায় জবাব দেন: নাদী হলো মজলিস, বসার আসর। পরের আয়াতের ব্যাখ্যায় কুরতুবী বলেন, আরবদের ভাষায় নাদী সেই মজলিস, যেখানে লোকজন এসে জড়ো হয়। আর এখানে উদ্দেশ্য সেই আসরের মানুষ। তিনি যুহায়রের একটি চরণ আনেন, এমন সব আসর নিয়ে যেখানে কথা আর কাজ দুটোরই আনাগোনা। ঘরকে ডাকলে ঘর তো আর হেঁটে আসে না। তাই শব্দটি দাঁড়িয়েছে তাদের জায়গায়, যারা ঘরটা ভরে রাখে।"
          },
          {
            "en": "On who those people are, the commentators draw the circle in different sizes. At-Tabari: the people of his sitting and his helpers, from his clan and his people. Al-Qurtubi: the people of his sitting and his clan. Al-Baghawi and Ibn Kathir leave the sitting out and say his people and his clan. As-Sa'di leaves the clan out and says the people of his sitting, his companions and those around him. The Muyassar, summarising 96:14 to 96:19, knows them by their use: the people of his nadi whose help he seeks.",
            "bn": "এ মানুষগুলো কারা, তা বলতে গিয়ে তাফসীরকারেরা বৃত্তটা একেকজন একেক মাপে আঁকেন। তাবারী: তার আসরের লোক আর তার সাহায্যকারীরা, তার গোত্র ও কওমের মধ্য থেকে। কুরতুবী: তার আসরের লোক ও তার গোত্র। বাগাভী ও ইবন কাসীর আসরের কথা না এনে বলেন, তার কওম ও তার গোত্র। সা'দী গোত্রের কথা না এনে বলেন, তার আসরের লোক, তার সঙ্গীসাথি আর তার চারপাশের মানুষ। মুয়াসসার ৯৬:১৪ থেকে ৯৬:১৯ পর্যন্ত এক সারসংক্ষেপে তাদের চেনায় কাজ দিয়ে: তার নাদীর সেই লোকেরা, যাদের কাছে সে সাহায্য চায়।"
          },
          {
            "en": "The shortest gloss closes at-Tabari's discussion, and it comes from Ibn 'Abbas (RA): then let him call his helper. The sitting and the clan have both dropped out, and only the job he wants done is left. The sister word nadiyy, with the boast of a finer gathering and the note that it lasts only while people are in it, is followed at 19:73. The nadi where a people did wrong together is at 29:29.",
            "bn": "সবচেয়ে ছোট ব্যাখ্যাটি আসে তাবারীর আলোচনার একেবারে শেষে, ইবন আব্বাস (রাঃ) থেকে: তাহলে সে তার সাহায্যকারীকে ডাকুক। এখানে আসরও নেই, গোত্রও নেই। আছে শুধু সেই কাজটা, যার জন্য তাদের দরকার। এর কাছাকাছি শব্দ নাদিয়্য, কার আসর বেশি জমকালো তা নিয়ে বড়াই, আর মানুষ উঠে গেলে আসর যে আর আসর থাকে না, এসব কথা আছে ১৯:৭৩ আয়াতের আলোচনায়। যে নাদীতে বসে একটা কওম একসঙ্গে মন্দ কাজ করত, তার কথা আছে ২৯:২৯ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Order That Permits Nothing",
          "bn": "যে আদেশে অনুমতি নেই"
        },
        "p": [
          {
            "en": "Let him call sounds like leave to do something. The commentators explain it as a call for help. Al-Baghawi and al-Qurtubi explain it with the same short phrase: let him seek help from them. Ibn Kathir has it too: let him call them, looking to them for support. As-Sa'di says who is being spoken of, this man on whom punishment has come due, and what the help would be for: to aid him against what has come down on him. The Muyassar writes: let this transgressor bring the people of his nadi.",
            "bn": "সে ডাকুক, কথাটা শুনতে অনুমতির মতো। তাফসীরকারেরা এর ব্যাখ্যা করেন সাহায্যের জন্য ডাকা হিসেবে। বাগাভী ও কুরতুবী একই ছোট্ট কথায় ব্যাখ্যা করেন: সে তাদের কাছে সাহায্য চাক। ইবন কাসীরেও তা-ই আছে: সে তাদের ডাকুক, তাদের সহায়তা নিক। কার কথা হচ্ছে, সা'দী তা বলে দেন: এই লোক, যার উপর শাস্তি অবধারিত হয়ে গেছে। সাহায্যটা কিসের জন্য, তাও বলেন: তার উপর যা নেমে এসেছে, তার বিরুদ্ধে তারা যেন তার পাশে দাঁড়ায়। মুয়াসসার লেখে: এই সীমালঙ্ঘনকারী তার নাদীর লোকদের হাজির করুক।"
          },
          {
            "en": "Why tell him to do it at all? Ibn Kathir gives the purpose on the next verse: so that he may know who will win, Our party or his. As-Sa'di ends the same place in much the same way: let him look, which of the two sides is stronger and more able? On these readings the command is a trial of strength, put to a man who had already announced how strong he was. He is told to try the thing he boasted of, and told beforehand what would answer it.",
            "bn": "তাহলে তাকে ডাকতে বলা কেন? পরের আয়াতের ব্যাখ্যায় ইবন কাসীর উদ্দেশ্যটা জানান: যাতে সে জানতে পারে কে জেতে, আমার দল না তার দল। একই জায়গায় সা'দীর শেষ কথাও প্রায় একই রকম: সে দেখুক, দুই পক্ষের মধ্যে কার শক্তি বেশি, কার ক্ষমতা বেশি। এভাবে পড়লে আদেশটা আসলে শক্তির পরীক্ষা। আর তা দেওয়া হলো এমন একজনকে, যে নিজের শক্তির কথা আগেই জোর গলায় শুনিয়ে রেখেছে। যা নিয়ে তার বড়াই, তা-ই সে করে দেখাক। জবাবে কী আসবে, সেটাও আগেভাগে জানিয়ে দেওয়া হলো।"
          },
          {
            "en": "So the words are not approval of what he wanted. The passage has just warned him against not stopping, in 96:15, and it will end by telling the Prophet ﷺ not to obey him, in 96:19. Between those two, let him call cannot mean that he may carry on. It is closer to what is said to someone who keeps naming the people he will bring: go on, then, bring them.",
            "bn": "কাজেই সে যা চাইছিল, এ কথায় তার অনুমোদন নেই। একটু আগেই ৯৬:১৫ তাকে সতর্ক করেছে, না থামলে কী হবে। আর শেষে ৯৬:১৯ নবী ﷺ-কে বলবে, তার কথা মানবেন না। এই দুইয়ের মাঝখানে 'সে ডাকুক' কথার মানে এটা হতে পারে না যে সে নিজের কাজ চালিয়ে যাক। কেউ যখন বারবার শোনায় কাকে কাকে ডেকে আনবে, তখন তাকে যেমন বলা হয়: বেশ তো, আনো দেখি। কথাটা অনেকটা সে রকম।"
          }
        ]
      },
      {
        "h": {
          "en": "His Call and Allah's",
          "bn": "তার ডাক, আর আল্লাহর ডাক"
        },
        "p": [
          {
            "en": "The thought is not finished at the end of 96:17. The next verse takes up the same verb, again in two words: sa-nad'u z-zabaniya, We shall call the zabaniya. At-Tabari joins the two into one condition: if he calls his nadi, We call the zabaniya. One verb, then, and two calls. On one side is a man who would have to shout for his clan and hope they came. On the other is Allah, and those He calls are, in the Muyassar's words, the angels of punishment.",
            "bn": "৯৬:১৭ শেষ হলেও কথাটা শেষ হয় না। পরের আয়াত একই ক্রিয়া আবার তুলে নেয়, এবারও দুটি শব্দে: সানাদউয যাবানিয়াহ, আমিও যাবানিয়াকে ডাকব। তাবারী দুটোকে এক শর্তে বাঁধেন: সে যদি তার নাদী ডাকে, আমি ডাকব যাবানিয়াকে। ক্রিয়া একটাই, কিন্তু ডাক দুটি। একদিকে এক মানুষ, যাকে গলা ছেড়ে নিজের গোত্রকে ডাকতে হবে, তারপর আশায় থাকতে হবে তারা আসে কি না। অন্যদিকে আল্লাহ। তিনি যাদের ডাকবেন, মুয়াসসারের ভাষায় তারা আযাবের ফেরেশতা।"
          },
          {
            "en": "Who the zabaniya are and why they carry that name belongs to 96:18, and much of it is told already at 66:6 and 74:30. For this verse only the balance matters. The man had measured himself against the other men of the valley, and nobody in the reports disputes his count. What the two verses change is the other side of the scale. His gathering was large beside other gatherings, and it was now being set beside something else.",
            "bn": "যাবানিয়া কারা, এ নামই বা কেন, তা ৯৬:১৮ আয়াতের বিষয়। এর অনেকটা ৬৬:৬ ও ৭৪:৩০ আয়াতের আলোচনায় আগেই বলা আছে। এ আয়াতের জন্য দরকার শুধু পাল্লার হিসাবটা। লোকটি নিজেকে মেপেছিল উপত্যকার আর দশজনের সঙ্গে, আর তার গোনা যে ভুল, বর্ণনাগুলোতে সে কথা কেউ বলেনি। আয়াত দুটি বদলে দেয় পাল্লার অন্য দিকটা। অন্যদের আসরের পাশে তার আসর বড়ই ছিল। কিন্তু এবার তা রাখা হলো একেবারে অন্য কিছুর পাশে।"
          }
        ]
      },
      {
        "h": {
          "en": "Had He Called Them",
          "bn": "সে যদি তাদের ডাকত"
        },
        "p": [
          {
            "en": "Did he call them? Two of at-Tabari's reports end with a sentence of Ibn 'Abbas (RA) himself. In the first: had he called his nadi, the zabaniya of punishment would have seized him that very hour. In the second, with an oath: had he done it, the angels would have seized him from where he stood. Both speak of what would have happened. That he did not call is this article's own inference from that wording. Neither report says it outright, or tells what he did next, and nothing is added here to fill that in.",
            "bn": "সে কি তাদের ডেকেছিল? তাবারীর দুটি বর্ণনা শেষ হয় ইবন আব্বাস (রাঃ)-এর নিজের একটি কথায়। প্রথমটিতে আছে: সে যদি তার নাদী ডাকত, আযাবের যাবানিয়া সেই মুহূর্তেই তাকে ধরে ফেলত। দ্বিতীয়টিতে কসমসহ: সে যদি তা করত, ফেরেশতারা তাকে তার জায়গা থেকেই ধরে ফেলত। দুটো কথাই 'করলে কী হতো' ধরনের। সে যে ডাকেনি, তা কথার এই ধরন থেকে এ লেখার নিজের অনুমান। কোনো বর্ণনাই তা সরাসরি বলে না, এরপর সে কী করেছিল তাও জানায় না। এখানেও কিছু বানিয়ে সেই ফাঁক ভরা হচ্ছে না।"
          },
          {
            "en": "These are a Companion's own words about the verse. Other reports beside them tell of the threat to tread on the Prophet's ﷺ neck and of what stopped the man. Al-Bukhari's wording (4958) is given at 96:11 and 96:12, and Muslim's (2797) at 96:15; one of Muslim's narrators glosses the nadi of our verse as his people. At-Tabari has a further report, about ranks standing between the man and the Prophet ﷺ, with no grading beside it, so it is only mentioned.",
            "bn": "এগুলো আয়াতটি নিয়ে একজন সাহাবীর নিজের কথা। এর পাশের অন্য বর্ণনাগুলোতে আছে নবী ﷺ-এর ঘাড় মাড়ানোর হুমকি, আর লোকটিকে কী থামিয়েছিল সেই কথা। বুখারীর বর্ণনা (৪৯৫৮) আছে ৯৬:১১ ও ৯৬:১২ আয়াতের আলোচনায়, মুসলিমেরটি (২৭৯৭) ৯৬:১৫ আয়াতে। মুসলিমের একজন বর্ণনাকারী আমাদের আয়াতের নাদীর অর্থ করেছেন তার কওম। লোকটি আর নবী ﷺ-এর মাঝখানে সারি সারি বাহিনী নিয়ে আরেকটি বর্ণনা তাবারী এনেছেন। তার পাশে কোনো মান বলা নেই, তাই শুধু উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "One Man, One Valley",
          "bn": "এক উপত্যকার একজন মানুষ"
        },
        "p": [
          {
            "en": "This has to be said plainly. The verse speaks of one man in Makkah who tried to stop a prayer, and the reports name him. It licenses nothing against any living person or community. Nobody alive is to be cast as him: not a relative who scoffs, not a rival, not a group one happens to dislike. Nor is the next verse handed to the reader for use. We shall call is Allah's to say, and the words give no one leave to call the guards of Hell down on another human being.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি মক্কার একজন মানুষকে নিয়ে, যে একজনের নামাজ বন্ধ করতে চেয়েছিল। বর্ণনাগুলো তার নামও বলে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। আজকের কাউকে সেই লোকের জায়গায় বসানো চলবে না। বিদ্রূপ করা আত্মীয়কে নয়, প্রতিপক্ষকে নয়, অপছন্দের কোনো দলকেও নয়। পরের আয়াতটিও পাঠকের হাতে তুলে দেওয়া হয়নি। 'আমি ডাকব' বলার অধিকার শুধু আল্লাহর। অন্য কোনো মানুষের উপর জাহান্নামের প্রহরী ডাকার অনুমতি এ কথা কাউকে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Counting My Own Side",
          "bn": "নিজের পক্ষের মাথা গোনা"
        },
        "p": [
          {
            "en": "What is left for the reader is the habit the verse lays bare, and it is very common. Before saying something unfair, we look round to see who will back it. A family that will nod along, a group chat that will laugh, an office where most people agree: each is a small nadi. None of them is wrong in itself. The trouble starts when the number of filled seats is offered in place of a reason, or used to make somebody else's prayer harder.",
            "bn": "পাঠকের জন্য থেকে যায় সেই অভ্যাসটা, যা আয়াতটি খুলে দেখায়। অভ্যাসটা খুবই চেনা। অন্যায় কিছু বলার আগে আমরা চারপাশে তাকিয়ে নিই, কে কে সায় দেবে। পরিবার মাথা নাড়বে, গ্রুপ চ্যাটে হাসির রোল উঠবে, অফিসের বেশির ভাগ লোক একমত হবে। এর প্রতিটিই ছোটখাটো এক নাদী। এগুলোর কোনোটিই এমনিতে মন্দ নয়। গোলমাল শুরু হয় তখন, যখন যুক্তির জায়গায় দেখানো হয় ভরা আসনের সংখ্যা। অথবা সেই সংখ্যা দিয়ে কঠিন করে তোলা হয় অন্য কারও নামাজ।"
          },
          {
            "en": "There is comfort here as well, for whoever stands on the other side. He who prays is called only a servant, in 96:10, and no gathering of his is mentioned. The surah does not tell him to raise a larger crowd. Its last verse tells him to prostrate and draw near. So two questions are worth keeping. When I feel sure of myself, is it because of what is true, or because of who is with me? And when I am alone in something right, do I still know whom to call?",
            "bn": "যে মানুষটি উল্টো দিকে দাঁড়িয়ে, তার জন্য এখানে সান্ত্বনাও আছে। নামাজ পড়ছিলেন যিনি, ৯৬:১০ তাঁকে বলেছে শুধু এক বান্দা। তাঁর কোনো আসরের কথা আসেনি। সূরাটি তাঁকে আরও বড় দল গড়তেও বলে না। শেষ আয়াত তাঁকে বলে সিজদা করতে আর কাছে আসতে। তাই দুটি প্রশ্ন মনে রাখার মতো। নিজেকে যখন ঠিক মনে হয়, তা কি কথাটা সত্য বলে, নাকি কারা আমার সঙ্গে আছে তা দেখে? আর ঠিক কাজে যখন আমি একা, তখন কাকে ডাকতে হয়, তা কি আমার মনে থাকে?"
          }
        ]
      }
    ]
  },
  "96:18": {
    "sections": [
      {
        "h": {
          "en": "Two Words Against a Crowd",
          "bn": "ভিড়ের জবাবে দুটি শব্দ"
        },
        "p": [
          {
            "en": "Sanad'u z-zabaniya: We will call the zabaniya. The verse has two Arabic words, and it takes up the verb of the verse before it. In 96:17 a man who tried to stop a prayer is told: then let him call his gathering. Here comes the answer, and the One who calls is Allah. No description follows, no number, no account of what they will do. A name is given, and in 96:19 the surah has already turned to the servant who was praying.",
            "bn": "সানাদউয যাবানিয়াহ: আমিও যাবানিয়াকে ডাকব। আয়াতটিতে আরবি শব্দ দুটি, আর আগের আয়াতের ক্রিয়াটাই এখানে ফিরে এসেছে। নামাজ বন্ধ করতে চাওয়া এক লোককে ৯৬:১৭ বলেছিল, তাহলে সে তার আসরের লোকদের ডাকুক। এবার এল জবাব, আর এখানে যিনি ডাকবেন তিনি আল্লাহ। এরপর কোনো বর্ণনা নেই, সংখ্যা নেই, তারা কী করবে সে কথাও নেই। শুধু একটা নাম বলা হলো। ৯৬:১৯ আয়াতে পৌঁছেই সূরাটি ফিরে গেছে সেই বান্দার দিকে, যিনি নামাজ পড়ছিলেন।"
          },
          {
            "en": "What the man had boasted of, and how his call is weighed against Allah's, is told in the reflection on 96:17. The threat he made and what stopped him are told at 96:11, 96:12 and 96:15. This page stays with the name. Where does the word come from? What did the Arabs use it for? Whom do the commentators say it means here? And what follows from the fact that this call belongs to Allah and to nobody else?",
            "bn": "লোকটি কী নিয়ে বড়াই করেছিল, আর তার ডাকের পাশে এ ডাকের ওজন কত, তা বলা আছে ৯৬:১৭ আয়াতের আলোচনায়। সে কী হুমকি দিয়েছিল আর কিসে থেমেছিল, তা আছে ৯৬:১১, ৯৬:১২ ও ৯৬:১৫ আয়াতে। এ লেখা থাকবে নামটা নিয়ে। শব্দটা এল কোথা থেকে? আরবেরা কাদের বেলায় এটা বলত? তাফসীরকারদের মতে এখানে কারা উদ্দেশ্য? আর এ ডাক যে শুধু আল্লাহর, অন্য কারও নয়, তা থেকে আমরা কী বুঝব?"
          }
        ]
      },
      {
        "h": {
          "en": "A Name Built on Pushing",
          "bn": "ধাক্কা থেকে আসা নাম"
        },
        "p": [
          {
            "en": "Al-Baghawi and al-Qurtubi give the same root. The word is taken from zabn, they say, and zabn is daf', pushing or thrusting away. Al-Qurtubi adds that muzabana, the name of a kind of sale, comes from it too. Al-Baghawi then gives the reason for the name from Ibn 'Abbas (RA), without a chain: the zabaniya of Jahannam are meant, and they were called this because they push the people of the Fire towards it.",
            "bn": "বাগাভী ও কুরতুবী একই মূলের কথা বলেন। শব্দটি এসেছে যাবন থেকে, আর যাবন মানে দাফ', অর্থাৎ ধাক্কা দেওয়া, ঠেলে সরানো। কুরতুবী যোগ করেন, মুযাবানা নামে যে এক ধরনের বেচাকেনা আছে, সে নামও এখান থেকেই। এরপর নামের কারণটা বাগাভী আনেন ইবন আব্বাস (রাঃ) থেকে, কোনো সনদ ছাড়া: এখানে জাহান্নামের যাবানিয়া উদ্দেশ্য। জাহান্নামের অধিবাসীদের তারা সেদিকে ঠেলে নিয়ে যায়, তাই তাদের এ নাম।"
          },
          {
            "en": "Al-Qurtubi records a second reason as well, with the words it is said: they were named zabaniya because they work with their feet as they work with their hands. He credits it to Abu al-Layth as-Samarqandi and does not say how it fits the root, so it is left here as he left it. The first reason has an echo in 52:13, which speaks of a day when people are thrust into the fire of Jahannam with a thrust. That verse uses a different verb. The comparison is this article's own.",
            "bn": "কুরতুবী আরেকটি কারণও লিখে রাখেন, শুরুতে 'বলা হয়' কথাটি জুড়ে: হাত দিয়ে তারা যেমন কাজ করে, পা দিয়েও তেমনি করে, তাই তারা যাবানিয়া। কথাটা তিনি আনেন আবুল লাইস সামারকান্দীর নামে। মূল শব্দের সঙ্গে এটা কীভাবে মেলে, তা তিনি বলেননি। এখানেও তাই সেভাবেই রইল। প্রথম কারণটির সুর শোনা যায় ৫২:১৩ আয়াতে, যেখানে আছে সেই দিনের কথা, যেদিন মানুষকে ধাক্কা দিয়ে দিয়ে জাহান্নামের আগুনে নেওয়া হবে। সেখানকার ক্রিয়াটি অবশ্য আলাদা। তুলনাটা এ লেখার নিজের।"
          }
        ]
      },
      {
        "h": {
          "en": "Looking for a Singular",
          "bn": "একজনকে কী বলা হবে"
        },
        "p": [
          {
            "en": "What would one of them be called? Al-Qurtubi gathers the answers of the language scholars. Al-Kisa'i said zibni, al-Akhfash said zabin, Abu 'Ubayda said zibniya, and zabani has also been said. Others held that there is no singular to look for, because the word is a name for the whole group, like ababil and 'abadid. Al-Baghawi gives only zibni. The same kind of search, over the flocks called ababil, is told in the reflection on 105:3.",
            "bn": "তাদের একজনকে কী নামে ডাকা হবে? ভাষাবিদদের জবাবগুলো কুরতুবী এক জায়গায় জড়ো করেন। কিসাঈ বলেছেন যিবনী, আখফাশ বলেছেন যাবিন, আবু উবাইদা বলেছেন যিবনিয়াহ। যাবানী কথাটাও বলা হয়েছে। অন্যদের মতে একবচন খোঁজার দরকারই নেই, কারণ শব্দটি গোটা দলের নাম, যেমন আবাবীল ও আবাদীদ। বাগাভী শুধু যিবনী কথাটাই দেন। আবাবীল নামের ঝাঁকগুলোর একবচন নিয়ে এমনই এক খোঁজের কথা আছে ১০৫:৩ আয়াতের আলোচনায়।"
          },
          {
            "en": "Nothing in the meaning of the verse hangs on which of these is right, and al-Qurtubi does not choose. It may help to know, though, that the Qur'an uses this word only here. Elsewhere it speaks of those set over the Fire in other terms: its keepers in 39:71, angels harsh and severe in 66:6, angels again in 74:31. In this verse alone they carry the name that comes from pushing.",
            "bn": "এর কোনটি ঠিক, তার উপর আয়াতের অর্থ নির্ভর করে না। কুরতুবীও কোনোটি বেছে নেননি। তবে একটা কথা জেনে রাখা ভালো, গোটা কুরআনে এ শব্দ এসেছে শুধু এখানেই। আগুনের দায়িত্বে যারা আছে, অন্য জায়গায় তাদের কথা এসেছে অন্যভাবে। ৩৯:৭১ বলে তার প্রহরীরা, ৬৬:৬ বলে কঠোর ও শক্তিশালী ফেরেশতারা, ৭৪:৩১ আয়াতেও বলা হয়েছে ফেরেশতা। ধাক্কা দেওয়া থেকে আসা নামটি তাদের জন্য এসেছে কেবল এ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Qatada's Word for Guards",
          "bn": "কাতাদার চোখে পাহারাদার"
        },
        "p": [
          {
            "en": "Al-Qurtubi also passes on how the word was used outside the Qur'an. Qatada said that in the speech of the Arabs the zabaniya are the shurat, a ruler's guards. Al-Qurtubi adds that the Arabs give this name to anyone whose grip is severe, and he quotes a line of poetry as proof. It praises men who feed others and fight hard in battle, and it calls them zabaniya. So the name could be given to human beings, and even in praise.",
            "bn": "কুরআনের বাইরে শব্দটি কীভাবে চলত, কুরতুবী তাও জানান। কাতাদা বলেছেন, আরবদের ভাষায় যাবানিয়া মানে শুরাত, শাসকের পাহারাদার বাহিনী। কুরতুবী যোগ করেন, যার পাকড়াও কঠিন, আরবেরা তাকেই এ নাম দেয়। প্রমাণ হিসেবে তিনি কবিতার একটি চরণ আনেন। সেখানে এমন লোকদের প্রশংসা, যারা মানুষকে খাওয়ায় আর যুদ্ধের মাঠে প্রাণপণে লড়ে। কবি তাদের বলেছেন যাবানিয়া। মানে নামটা মানুষকেও দেওয়া যেত, এমনকি প্রশংসা করেও।"
          },
          {
            "en": "Set beside 96:17, Qatada's remark sharpens the contrast. This is our own reading, and no commentator here spells it out. The people of a gathering come because they are kin, or friends, or because they hope for something. They may also stay at home. Guards come because they have been ordered to. The man spoke of supporters, and he was answered with the name of those who carry out a command.",
            "bn": "৯৬:১৭ আয়াতের পাশে রাখলে কাতাদার কথাটা দুই পক্ষের তফাত আরও স্পষ্ট করে। এটা আমাদের নিজেদের পাঠ, এখানকার কোনো তাফসীরকার কথাটা এভাবে বলেননি। আসরের মানুষ আসে আত্মীয় বলে, বন্ধু বলে, কিংবা কিছু পাওয়ার আশায়। আবার ঘরে বসেও থাকতে পারে। পাহারাদার আসে হুকুম পেয়ে। লোকটি শুনিয়েছিল সমর্থকদের কথা। জবাবে সে শুনল তাদের নাম, যারা হুকুম তামিল করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Angels Before Anything Else",
          "bn": "সবার আগে তারা ফেরেশতা"
        },
        "p": [
          {
            "en": "On whom the word means here, the commentaries that explain it are of one mind. At-Tabari has no gloss of his own at this verse; he reports from Mujahid, Qatada and ad-Dahhak, and each says the same thing: the angels. Al-Qurtubi has the harsh and severe angels, from Ibn 'Abbas (RA) and others, and al-Baghawi brings the same words from az-Zajjaj. Ibn Kathir and the Muyassar say the angels of punishment. As-Sa'di says the keepers of Jahannam, called to seize the man and punish him.",
            "bn": "শব্দটি দিয়ে এখানে কারা উদ্দেশ্য, তা নিয়ে যেসব তাফসীর এর ব্যাখ্যা করেছে তাদের মধ্যে মতভেদ নেই। এ আয়াতে তাবারী নিজের কোনো ব্যাখ্যা দেন না। তিনি মুজাহিদ, কাতাদা ও দাহহাকের কথা আনেন, আর তিনজনই বলেন একই কথা: ফেরেশতারা। কুরতুবী ইবন আব্বাস (রাঃ) ও অন্যদের থেকে আনেন, এরা কঠোর ও শক্তিশালী ফেরেশতা। বাগাভী একই কথা আনেন যাজ্জাজের কাছ থেকে। ইবন কাসীর ও মুয়াসসার বলেন আযাবের ফেরেশতা। সা'দী বলেন জাহান্নামের প্রহরী, যাদের ডাকা হবে লোকটিকে ধরতে আর শাস্তি দিতে।"
          },
          {
            "en": "These answers fit together. One says what they are, another how they are, another what work they have been given. Harsh and severe is the wording of 66:6, and that verse goes on at once to say that they do not disobey Allah in what He commands them, and that they do what they are commanded. The reflection on 66:6 follows those clauses closely. They matter here too, because they keep the name from sounding like rage let loose. What the zabaniya do, they do under orders.",
            "bn": "জবাবগুলো একটা আরেকটার সঙ্গে মিলে যায়। কেউ বলেন তারা কী, কেউ বলেন তারা কেমন, কেউ বলেন কী কাজ তাদের দেওয়া হয়েছে। কঠোর ও শক্তিশালী কথাটা ৬৬:৬ আয়াতের। সে আয়াত সঙ্গে সঙ্গেই জানায়, আল্লাহ যা আদেশ করেন তাতে তারা অবাধ্য হয় না, যা আদেশ পায় তা-ই করে। ৬৬:৬ আয়াতের আলোচনায় এ কথাগুলো খুঁটিয়ে দেখা হয়েছে। এখানেও তা মনে রাখা দরকার, নইলে নামটা শুনে মনে হতে পারে এ বুঝি লাগামছাড়া রাগ। যাবানিয়া যা করে, হুকুম পেয়েই করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Feet on Earth, Heads Above",
          "bn": "পা মাটিতে, মাথা আকাশে"
        },
        "p": [
          {
            "en": "How large are they? At-Tabari carries, with a chain, a saying of 'Abdullah ibn Abi al-Hudhayl: the zabaniya have their feet on the earth and their heads in the sky. Al-Qurtubi has the same description as something found in the reports, and adds that they push the disbelievers into Jahannam. Then, with it is said, he adds that they are the greatest of the angels in build and the strongest in grip. At-Tabari's chain stops at 'Abdullah, and al-Qurtubi names no one.",
            "bn": "তারা কত বড়? তাবারী সনদসহ আবদুল্লাহ ইবন আবুল হুযাইলের একটি কথা আনেন: যাবানিয়ার পা মাটিতে, আর মাথা আকাশে। কুরতুবীতেও একই বর্ণনা আছে। তিনি বলেন, এটা নানা বর্ণনায় পাওয়া যায়, আর তারা কাফেরদের ঠেলে জাহান্নামে ফেলে। এরপর 'বলা হয়' কথাটি দিয়ে যোগ করেন, গড়নে তারা সবচেয়ে বড় ফেরেশতা, পাকড়াওয়ে সবচেয়ে কঠিন। তাবারীর সনদ আবদুল্লাহ পর্যন্ত গিয়েই থামে। কুরতুবী কারও নাম বলেন না।"
          },
          {
            "en": "So these are told as what the two commentators relay, and nothing is built on them. Al-Qurtubi also passes on, from Abu al-Layth, a report of how Abu Jahl reacted when he heard the word zabaniya. It has no chain there and no grading, so it is only mentioned. The verse gives none of these details. It says who is called and leaves their shape unsaid, and a reader can believe in them without drawing them.",
            "bn": "তাই এগুলো এখানে রইল দুই তাফসীরকারের আনা কথা হিসেবে। এর উপর কিছু দাঁড় করানো হচ্ছে না। যাবানিয়া শব্দটি শুনে আবু জাহল কী করেছিল, তা নিয়ে একটি বর্ণনাও কুরতুবী আনেন আবুল লাইসের কাছ থেকে। সেখানে তার সনদ নেই, মানও বলা নেই, তাই শুধু উল্লেখ করা হলো। আয়াত নিজে এসব খুঁটিনাটির কিছুই জানায় না। কাদের ডাকা হবে তা বলে, দেখতে তারা কেমন তা বলে না। মনে মনে ছবি না এঁকেও তাদের উপর ঈমান রাখা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Verb Is Enough",
          "bn": "একটি ক্রিয়াই যথেষ্ট"
        },
        "p": [
          {
            "en": "Ibn Kathir and as-Sa'di both end this verse on a test of strength, and their words are given at 96:17. What 96:18 adds is how little the stronger side needs to say. There is no roll of names and no hint that anyone might fail to come. In 74:31 it is said that none knows the soldiers of your Lord except Him. The man could count his supporters. Nobody in the valley could count what stood on the other side.",
            "bn": "ইবন কাসীর ও সা'দী দুজনই এ আয়াতের কথা শেষ করেন শক্তির পরীক্ষায়। তাঁদের কথাগুলো ৯৬:১৭ আয়াতে বলা আছে। ৯৬:১৮ যা যোগ করে তা হলো, যে পক্ষ শক্তিশালী তাকে কত অল্প কথা বলতে হয়। এখানে নামের কোনো তালিকা নেই। কেউ যে না-ও আসতে পারে, তার আভাসও নেই। ৭৪:৩১ আয়াতে আছে, আপনার রবের বাহিনীকে তিনি ছাড়া কেউ জানে না। লোকটি নিজের সমর্থক গুনতে পারত। অন্য পাশে কারা আছে, উপত্যকার কারও সাধ্য ছিল না তা গোনার।"
          },
          {
            "en": "Even the spelling is brief. The verb sanad'u is written here without its final waw. Al-Baghawi and al-Qurtubi mention it on 17:11, where the same thing happens: the waw is not heard, because an unvowelled lam follows it, and it is left out of the script as well, while the meaning keeps it. The reflection on 17:11 explains this. It is a point of writing, and neither of them draws a lesson from it.",
            "bn": "বানানেও শব্দটি ছোট। সানাদউ ক্রিয়াটি এখানে লেখা হয়েছে শেষের ওয়াও ছাড়া। বাগাভী ও কুরতুবী কথাটা বলেন ১৭:১১ আয়াতে, যেখানে একই ব্যাপার ঘটেছে। ওয়াওয়ের পরেই আসে সাকিন লাম, তাই ওয়াও উচ্চারণে শোনা যায় না। লেখাতেও তা বাদ পড়েছে, কিন্তু অর্থে রয়ে গেছে। ১৭:১১ আয়াতের আলোচনায় এর ব্যাখ্যা আছে। এটা লেখার নিয়মের কথা। দুজনের কেউই এখান থেকে কোনো শিক্ষা টানেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "That Very Hour",
          "bn": "ইবন আব্বাসের কথায় সেই মুহূর্ত"
        },
        "p": [
          {
            "en": "When would the call have been answered? The reason for the name, as al-Baghawi has it, looks to the people of the Fire being pushed into it. But he, Ibn Kathir and al-Qurtubi also bring here a sentence of Ibn 'Abbas (RA): had the man called his gathering, those angels would have seized him. Ibn Kathir and al-Qurtubi have it with the words at that very hour. The commentators set down both and do not treat them as rivals.",
            "bn": "এ ডাকের সাড়া আসত কখন? বাগাভী নামের যে কারণ দেন, তার দৃষ্টি জাহান্নামের অধিবাসীদের সেখানে ঠেলে নেওয়ার দিকে। আবার তিনি, ইবন কাসীর ও কুরতুবী তিনজনই এখানে ইবন আব্বাস (রাঃ)-এর একটি কথা আনেন: লোকটি তার আসরের লোকদের ডাকলে সেই ফেরেশতারা তাকে ধরে ফেলত। ইবন কাসীর ও কুরতুবীর বর্ণনায় আছে, সেই মুহূর্তেই। তাফসীরকারেরা দুটো কথাই লেখেন, একটাকে আরেকটার বিপরীতে দাঁড় করান না।"
          },
          {
            "en": "On this verse Ibn Kathir also cites al-Bukhari's report (4958) of the threat to tread on the Prophet's ﷺ neck, and of his answer that the angels would have taken the man. Its wording is given in the reflection on 96:11 and 96:12. Muslim's longer report (2797) is given at 96:15. In both, the Prophet's ﷺ own words speak of the angels and do not use the name zabaniya. Both tell of what would have happened had the man gone further.",
            "bn": "এ আয়াতে ইবন কাসীর বুখারীর একটি বর্ণনাও (৪৯৫৮) আনেন। তাতে আছে নবী ﷺ-এর ঘাড় মাড়ানোর হুমকি, আর তাঁর জবাব যে ফেরেশতারা লোকটিকে ধরে ফেলত। এর ভাষ্য দেওয়া আছে ৯৬:১১ ও ৯৬:১২ আয়াতের আলোচনায়। মুসলিমের লম্বা বর্ণনাটি (২৭৯৭) আছে ৯৬:১৫ আয়াতে। দুটিতেই নবী ﷺ-এর নিজের কথায় এসেছে ফেরেশতা শব্দটি, যাবানিয়া নামটি নয়। লোকটি আরও এগোলে কী ঘটত, দুটি বর্ণনাই সে কথা বলে।"
          },
          {
            "en": "At-Tirmidhi has two reports from Ibn 'Abbas (RA) that name this verse (3348 and 3349). He grades the first hasan sahih gharib and the second hasan gharib sahih. Since the collector himself calls both gharib, they are mentioned and not quoted. At-Tabari also relays from Qatada words raised to the Prophet ﷺ on the same subject, with no Companion named and no grading beside them. That too is only mentioned.",
            "bn": "তিরমিযীতে ইবন আব্বাস (রাঃ) থেকে দুটি বর্ণনা আছে, যেখানে এ আয়াতের উল্লেখ আছে (৩৩৪৮ ও ৩৩৪৯)। প্রথমটিকে তিনি বলেন হাসান সহীহ গরীব, দ্বিতীয়টিকে হাসান গরীব সহীহ। সংকলক নিজেই দুটিকে গরীব বলেছেন, তাই এখানে শুধু উল্লেখ করা হলো, উদ্ধৃত করা হলো না। একই বিষয়ে তাবারী কাতাদার সূত্রে নবী ﷺ-এর নামে আরেকটি কথা আনেন। সেখানে কোনো সাহাবীর নাম নেই, মানও বলা নেই। সেটিও কেবল উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Call That Is Not Ours",
          "bn": "এ ডাক আমাদের নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse gives Allah's answer to one man in Makkah who tried to stop a servant's prayer. It licenses nothing against any living person or community. Nobody alive is to be cast as that man, and nobody may threaten another with these angels or wish them on him in anger. We will call has one speaker. A believer who repeats the words recites them; he does not take them over.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। মক্কার একজন মানুষ এক বান্দার নামাজ বন্ধ করতে চেয়েছিল, আয়াতটি তাকে দেওয়া আল্লাহর জবাব। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। আজকের কাউকে সেই লোকের জায়গায় বসানো চলবে না। এই ফেরেশতাদের নাম করে কাউকে ভয় দেখানো, কিংবা রাগের মাথায় কারও জন্য তাদের কামনা করাও চলবে না। 'আমি ডাকব' কথাটা একজনেরই। মুমিন তা তিলাওয়াত করে, নিজের কথা বানিয়ে নেয় না।"
          },
          {
            "en": "For someone whose prayer is mocked or made difficult, there is comfort in the order of the verses. The servant is not told to answer threat with threat. Once 96:18 has been said, 96:19 asks him not to obey, to prostrate and to draw near. The Muyassar, summarising 96:14 to 96:19, adds an assurance to the Prophet ﷺ that the man will not reach him with harm. Asking people for help against real harm is not ruled out by any of this. What is lifted from the worshipper is the need to win.",
            "bn": "যার নামাজ নিয়ে হাসাহাসি হয়, কিংবা নামাজ পড়াই কঠিন করে দেওয়া হয়, আয়াতগুলোর ক্রমে তার জন্য সান্ত্বনা আছে। হুমকির জবাবে হুমকি দিতে বান্দাকে বলা হয়নি। ৯৬:১৮ বলা হয়ে গেলে ৯৬:১৯ তাঁর কাছে চায়, ওই লোকের কথা মানবেন না, সিজদা করুন, কাছে আসুন। ৯৬:১৪ থেকে ৯৬:১৯ পর্যন্ত সারসংক্ষেপে মুয়াসসার নবী ﷺ-কে দেওয়া এ আশ্বাসও জানায় যে লোকটি তাঁর কোনো ক্ষতি করতে পারবে না। সত্যিকারের ক্ষতি থেকে বাঁচতে মানুষের সাহায্য চাওয়া এতে নিষেধ হয়ে যায় না। শুধু জেতার ভারটা নামাজি মানুষের কাঁধ থেকে নেমে যায়।"
          },
          {
            "en": "And angels do other work too. In 40:7 those who carry the Throne ask Allah to forgive those who have repented and to protect them from the punishment of the Fire. The warning in this passage began with an if, in 96:15: if he does not stop. So a reader can take the verse home as a question about himself. Is there something I have been asked to stop, and could I stop it today, while there are angels praying for those who turn back?",
            "bn": "ফেরেশতাদের অন্য কাজও আছে। ৪০:৭ আয়াতে আরশ বহনকারীরা আল্লাহর কাছে চান, যারা তওবা করেছে তাদের তিনি যেন মাফ করেন, আগুনের শাস্তি থেকে বাঁচান। এখানকার সতর্কবাণীও ৯৬:১৫ আয়াতে শুরু হয়েছিল একটা 'যদি' দিয়ে: সে যদি না থামে। তাই পাঠক আয়াতটি নিয়ে ফিরতে পারেন নিজেকে করা একটা প্রশ্ন হিসেবে। এমন কিছু কি আছে, যা আমাকে থামাতে বলা হয়েছে? যারা ফিরে আসে তাদের জন্য যখন ফেরেশতারা দোয়া করছেন, তখন আজই কি তা থামাতে পারি?"
          }
        ]
      }
    ]
  },
  "96:19": {
    "sections": [
      {
        "h": {
          "en": "Three Commands at the Close",
          "bn": "শেষ আয়াতে তিন আদেশ"
        },
        "p": [
          {
            "en": "Kalla, la tuti'hu wa-sjud wa-qtarib: no! Do not obey him, and prostrate, and draw near. The verse has 5 Arabic words: kalla; la, the particle of prohibition; tuti'hu, obey him; wa-sjud, and prostrate; wa-qtarib, and draw near. It is the last verse of Surat al-'Alaq, and in the text it carries the sign of prostration, the mark the mushaf sets at the places of sajdah. The surah that opened in 96:1 with the command to read in the name of your Lord closes here with a command to put the forehead down before Him.",
            "bn": "কাল্লা, লা তুতি'হু ওয়াসজুদ ওয়াকতারিব: কক্ষনো না! তার কথা মেনো না, সিজদা করো আর কাছে এসো। আয়াতে আরবি শব্দ ৫টি। কাল্লা; লা, নিষেধের অব্যয়; তুতি'হু, তার আনুগত্য করো; ওয়াসজুদ, আর সিজদা করো; ওয়াকতারিব, আর কাছে এসো। এটি সূরা আলাকের শেষ আয়াত। পাঠে এর গায়ে আছে সিজদার চিহ্ন, মুসহাফে সিজদার জায়গাগুলোতে যে চিহ্ন বসানো থাকে। যে সূরা ৯৬:১-এ শুরু হয়েছিল রবের নামে পড়ার আদেশ দিয়ে, তা এখানে শেষ হচ্ছে তাঁর সামনে কপাল মাটিতে রাখার আদেশে।"
          },
          {
            "en": "The verses before it build a scene. In 96:9 and 96:10 the Qur'an asks about the one who forbids a servant when he prays. Al-Muyassar, on 96:14 to 96:18, says that this forbidder will be seized by the forelock if he does not turn back, that he may summon the people of his gathering, and that the angels of punishment will be called. As-Sa'di marks the turn that 96:19 makes: having described the forbidder, the verse now speaks to the one who was forbidden, and commands him not to listen to that man or yield to his prohibition.",
            "bn": "আগের আয়াতগুলো একটা দৃশ্য গড়ে তোলে। ৯৬:৯ ও ৯৬:১০-এ কুরআন প্রশ্ন তোলে সেই লোককে নিয়ে, যে এক বান্দাকে নামাজ পড়তে বাধা দেয়। মুয়াসসার ৯৬:১৪ থেকে ৯৬:১৮ প্রসঙ্গে বলে, এই বাধাদানকারী ফিরে না এলে তার কপালের চুল ধরে টানা হবে। সে চাইলে তার মজলিসের লোকদের ডাকুক, আর ডাকা হবে আজাবের ফেরেশতাদের। সা'দী দেখিয়ে দেন ৯৬:১৯ কোথায় মোড় নেয়। বাধাদানকারীর অবস্থা বলা শেষ। এবার আয়াত কথা বলছে যাঁকে বাধা দেওয়া হয়েছিল তাঁর সঙ্গে, আর আদেশ দিচ্ছে যেন তিনি ওই লোকের কথায় কান না দেন, তার নিষেধের কাছে মাথা না নোয়ান।"
          }
        ]
      },
      {
        "h": {
          "en": "The Man at the Prayer Place",
          "bn": "নামাজের জায়গায় দাঁড়ানো লোকটি"
        },
        "p": [
          {
            "en": "Who is it that must not be obeyed? At-Tabari, al-Qurtubi, al-Baghawi and al-Muyassar each name Abu Jahl, and Ma'arif al-Qur'an says the Prophet ﷺ is told to ignore and disobey Abu Jahl when he stops him from praying. Ibn Kathir, on this verse, does not name him; he simply turns the address to the Prophet: O Muhammad, do not obey him. As-Sa'di names him too, saying the verse came down concerning Abu Jahl when he forbade the Messenger of Allah ﷺ to pray, toyed with him and harmed him.",
            "bn": "যার কথা মানা যাবে না, সে কে? তাবারী, কুরতুবী, বাগাভী আর মুয়াসসার সবাই আবু জাহলের নাম বলেন। মাআরিফুল কুরআন বলে, আবু জাহল যখন নবী ﷺ-কে নামাজে বাধা দেয়, তখন তাকে উপেক্ষা করতে আর তার কথা অমান্য করতে তাঁকে বলা হয়েছে। ইবন কাসীর এ আয়াতে নাম বলেন না, শুধু সম্বোধনটা নবী ﷺ-এর দিকে ঘুরিয়ে দেন: হে মুহাম্মাদ, তার কথা মেনো না। সা'দীও নাম বলেন। তাঁর কথায় আয়াতটি নাজিল হয়েছিল আবু জাহলকে ঘিরে, যখন সে রাসূলুল্লাহ ﷺ-কে নামাজে বাধা দিয়েছিল, তাঁকে নিয়ে তামাশা করেছিল আর কষ্ট দিয়েছিল।"
          },
          {
            "en": "At-Tabari adds a report through Qatada, introduced with the words it was mentioned to us: that the verse came down about Abu Jahl, who said that if he saw Muhammad praying he would tread on his neck. When what he said reached the Prophet ﷺ, he said that had Abu Jahl done it, the zabaniyah of 96:18 would have snatched him. The report comes as Qatada gives it, without a Companion named in the text consulted here, so this article records it as at-Tabari's report and not as an established cause of revelation.",
            "bn": "তাবারী কাতাদার সূত্রে একটি বর্ণনা যোগ করেন, শুরুতে বলা হয়েছে: আমাদের কাছে উল্লেখ করা হয়েছে। বর্ণনাটি বলে, আয়াতটি নাজিল হয়েছিল আবু জাহলকে নিয়ে। সে বলেছিল, মুহাম্মাদকে নামাজ পড়তে দেখলে সে তাঁর ঘাড় পায়ে মাড়াবে। কথাটা নবী ﷺ-এর কানে পৌঁছালে তিনি বললেন, সে তা করলে ৯৬:১৮-এর যাবানিয়া তাকে ছোঁ মেরে নিয়ে যেত। এখানে যে লেখাটি আনা হয়েছে, তাতে বর্ণনাটি কাতাদার ভাষ্য হিসেবেই আছে, কোনো সাহাবির নাম নেই। তাই এ প্রবন্ধ একে তাবারীর আনা বর্ণনা হিসেবেই রাখছে, নাজিলের প্রতিষ্ঠিত কারণ হিসেবে নয়।"
          },
          {
            "en": "As-Sa'di then widens the frame: the command is general, for everyone who forbids good and everyone who is forbidden it, even though it came down about Abu Jahl. The verse speaks only of what it names, one man who tried to stop one servant's prayer, and it licenses nothing against any living person or community. It gives no one a warrant to cast a neighbour as that man, and this article passes no verdict on anyone's fate.",
            "bn": "সা'দী এরপর পরিসরটা বড় করেন। তাঁর মতে আদেশটি সবার জন্য: যে-ই ভালো কাজে বাধা দেয় আর যাকেই বাধা দেওয়া হয়, যদিও আয়াত নাজিল হয়েছিল আবু জাহলকে ঘিরে। আয়াতটি শুধু তা-ই বর্ণনা করে যা পাঠে আছে: একজন লোক একজন বান্দার নামাজ থামাতে চেয়েছিল। কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিবেশীকে সেই লোকের জায়গায় বসানোর অধিকারও কাউকে দেয় না। এ প্রবন্ধ কারও পরিণাম নিয়ে কোনো রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Not as He Supposed",
          "bn": "সে যা ভেবেছিল তা নয়"
        },
        "p": [
          {
            "en": "Kalla opens the verse, and the commentators gloss it as a rejection aimed at the forbidder's position, each in a slightly different word. At-Tabari: the matter is not as Abu Jahl says, when he forbids Muhammad to worship his Lord and to pray to Him. Al-Qurtubi: the matter is not as Abu Jahl supposes. Al-Baghawi: it is not as Abu Jahl is upon. Al-Muyassar: it is not as Abu Jahl thinks. Ma'arif al-Qur'an carries it as no, never obey him. The commentators give these side by side, and none is preferred here.",
            "bn": "আয়াত খোলে কাল্লা দিয়ে। তাফসীরকারেরা একে বাধাদানকারীর অবস্থানের প্রত্যাখ্যান হিসেবে ব্যাখ্যা করেন, প্রত্যেকে একটু ভিন্ন শব্দে। তাবারী বলেন: ব্যাপারটা তেমন নয়, যেমন আবু জাহল বলে, যখন সে মুহাম্মাদকে তাঁর রবের ইবাদত আর তাঁর উদ্দেশে নামাজ থেকে বাধা দেয়। কুরতুবী বলেন: ব্যাপারটা তেমন নয়, যেমন আবু জাহল ধারণা করে। বাগাভীর ভাষায়: আবু জাহল যে অবস্থানে আছে, ব্যাপারটা তেমন নয়। মুয়াসসার বলে: আবু জাহল যেমন মনে করে, তেমন নয়। মাআরিফুল কুরআন একে নেয় এভাবে: না, কক্ষনো তার কথা মেনো না। ব্যাখ্যাগুলো পাশাপাশি রাখা হলো, এখানে কোনোটাকে এগিয়ে রাখা হচ্ছে না।"
          },
          {
            "en": "Several of the glosses pair the rejection with a promise of safety. At-Tabari, after rejecting what Abu Jahl says, closes the verse with: Abu Jahl will never be able to harm you, and We will shield you from him. Al-Muyassar says: he will not reach you, O Messenger, with any harm. Ibn Kathir, explaining la tuti'hu, adds: pray wherever you wish and pay him no heed, for Allah is your guardian and your helper, and He protects you from the people. In these readings the no is spoken to the forbidder and the safety is spoken to the man at prayer.",
            "bn": "কয়েকটি ব্যাখ্যায় প্রত্যাখ্যানের সঙ্গে নিরাপত্তার প্রতিশ্রুতিও আছে। আবু জাহলের কথা নাকচ করার পর তাবারী আয়াতের ব্যাখ্যা শেষ করেন এই বলে: আবু জাহল কখনো তোমার ক্ষতি করতে পারবে না, আমরা তোমাকে তার থেকে রক্ষা করব। মুয়াসসার বলে: হে রাসূল, সে তোমার কোনো অনিষ্ট করতে পারবে না। ইবন কাসীর লা তুতি'হু-র ব্যাখ্যায় যোগ করেন: যেখানে ইচ্ছা নামাজ পড়ো, তাকে পরোয়া কোরো না। আল্লাহই তোমার হেফাজতকারী ও সাহায্যকারী, তিনিই তোমাকে মানুষের হাত থেকে রক্ষা করেন। এই পাঠে 'না' কথাটা বাধাদানকারীর জন্য, আর অভয়টা নামাজে দাঁড়ানো মানুষটির জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "An Order Not to Follow",
          "bn": "যে হুকুম মানা যাবে না"
        },
        "p": [
          {
            "en": "Then the prohibition itself, la tuti'hu: do not obey him. Here the commentators differ on what exactly the forbidder demanded. At-Tabari: do not obey Abu Jahl in what he ordered you, to leave prayer to your Lord. Al-Qurtubi and al-Muyassar: in what he called you to, leaving the prayer. Al-Baghawi: in leaving the prayer. Ibn Kathir frames it more broadly: do not obey him in what he forbids you, keeping up worship constantly and doing much of it.",
            "bn": "এবার নিষেধটি নিজে, লা তুতি'হু: তার কথা মেনো না। বাধাদানকারী ঠিক কী চেয়েছিল, তা নিয়ে তাফসীরকারদের ভাষা আলাদা। তাবারী বলেন: আবু জাহল তোমাকে রবের উদ্দেশে নামাজ ছেড়ে দিতে যে আদেশ দিয়েছে, তাতে তার আনুগত্য কোরো না। কুরতুবী আর মুয়াসসার বলে: নামাজ ছেড়ে দেওয়ার যে ডাক সে দিয়েছে, তাতে। বাগাভী বলেন সংক্ষেপে: নামাজ ছাড়ার ব্যাপারে। ইবন কাসীর আরও বড় করে দেখেন: সে তোমাকে যা থেকে বাধা দেয়, অর্থাৎ নিয়মিত ইবাদত চালিয়ে যাওয়া আর বেশি বেশি ইবাদত করা, তাতে তার কথা মেনো না।"
          },
          {
            "en": "As-Sa'di gives the reason behind the prohibition rather than its content: do not listen to him or yield to him, for he commands nothing but what brings loss in both worlds. Ma'arif al-Qur'an adds a note of constancy: the Prophet ﷺ is asked to be steadfast in prayer and prostration. The glosses agree that the order was about prayer; they differ on whether it touched the prayer itself or its constancy and abundance, and the article leaves each as its author gave it.",
            "bn": "সা'দী নিষেধের বিষয় নয়, কারণটা বলেন: তার কথায় কান দিয়ো না, তার কাছে মাথা নুইয়ো না, কারণ সে এমন কিছুরই আদেশ দেয় যাতে দুই জগতেই ক্ষতি। মাআরিফুল কুরআন যোগ করে অবিচলতার কথা: নবী ﷺ-কে বলা হয়েছে নামাজ আর সিজদায় অটল থাকতে। ব্যাখ্যাগুলো একমত যে আদেশটা ছিল নামাজ নিয়ে। পার্থক্য হলো, বাধাটা কি নামাজের ওপরই ছিল, নাকি তার নিয়মিততা আর আধিক্যের ওপর। প্রবন্ধটি প্রত্যেকের কথা তাঁর নিজের ভাষাতেই রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Pray, or Fall Prostrate?",
          "bn": "নামাজ, নাকি সিজদা?"
        },
        "p": [
          {
            "en": "Wa-sjud: and prostrate. Some commentators take the word as the whole prayer, others as the act of prostration. Al-Qurtubi and al-Baghawi both gloss it: pray to Allah. At-Tabari, as-Sa'di and al-Muyassar keep the literal verb with its object: prostrate to your Lord. Ma'arif al-Qur'an renders it bow down in sajdah, and then speaks of steadfastness in prayer and prostration together. The difference is real but narrow, since prostration is part of prayer and the scene the verse answers, in 96:10, is a servant forbidden while he prays.",
            "bn": "ওয়াসজুদ: আর সিজদা করো। কোনো কোনো তাফসীরকার শব্দটিকে পুরো নামাজ ধরে নেন, কেউ ধরেন সিজদার কাজটিকেই। কুরতুবী আর বাগাভী দুজনেই বলেন: আল্লাহর উদ্দেশে নামাজ পড়ো। তাবারী, সা'দী আর মুয়াসসার ক্রিয়াটিকে আক্ষরিক অর্থেই রাখেন, সঙ্গে কর্ম জুড়ে: তোমার রবকে সিজদা করো। মাআরিফুল কুরআন অনুবাদে বলে সিজদায় নত হও, তারপর নামাজ আর সিজদা দুটোতেই অটল থাকার কথা বলে। পার্থক্যটা আছে, তবে খুবই সামান্য। সিজদা তো নামাজেরই অংশ, আর আয়াতটি যে দৃশ্যের জবাব দিচ্ছে, ৯৬:১০-এ, সেখানে এক বান্দাকে নামাজের মধ্যেই বাধা দেওয়া হচ্ছে।"
          },
          {
            "en": "Al-Qurtubi then raises a second question about the same word. It may mean the prostration within the prayer, or it may mean the prostration of recitation at this place in the surah. He relays Ibn al-'Arabi as saying that the apparent sense is the prostration of prayer, because of the passage from 96:9 to this verse, were it not for a report established in the Sahih from Abu Hurayrah (RA) that he prostrated with the Messenger of Allah ﷺ in two surahs, idha as-sama'u inshaqqat and iqra' bismi rabbik. He calls that report a text showing that the prostration of recitation is meant.",
            "bn": "কুরতুবী এরপর একই শব্দ নিয়ে দ্বিতীয় প্রশ্ন তোলেন। এর অর্থ হতে পারে নামাজের ভেতরের সিজদা, আবার হতে পারে সূরার এই জায়গায় তিলাওয়াতের সিজদা। তিনি ইবনুল আরাবীর কথা আনেন: ৯৬:৯ থেকে এ আয়াত পর্যন্ত অংশটির কারণে বাহ্যিক অর্থ নামাজের সিজদাই হতো। কিন্তু সহীহ গ্রন্থে আবু হুরায়রা (রাঃ) থেকে প্রমাণিত একটি বর্ণনা আছে। তিনি রাসূলুল্লাহ ﷺ-এর সঙ্গে দুটি সূরায় সিজদা করেছিলেন: ইযাস সামাউন শাক্কাত আর ইকরা বিসমি রাব্বিক। তিনি এই বর্ণনাকে স্পষ্ট দলিল বলেন যে এখানে তিলাওয়াতের সিজদাই উদ্দেশ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Nearness Found by Going Low",
          "bn": "নিচু হয়ে কাছে যাওয়া"
        },
        "p": [
          {
            "en": "Wa-qtarib: and draw near. At-Tabari reads it as draw near to Him by seeking His love through obedience to Him, and al-Muyassar uses the same words. Al-Qurtubi: draw near to Allah through obedience and worship. As-Sa'di: draw near to Him in prostration and in every other kind of obedience and act of nearness, for all of them bring you closer to His pleasure. Al-Baghawi keeps it bare: draw near to Allah. Al-Qurtubi also records a narrower reading, introduced as it has been said: when you prostrate, draw near to Allah by supplication.",
            "bn": "ওয়াকতারিব: আর কাছে এসো। তাবারী একে পড়েন এভাবে: তাঁর আনুগত্যের মাধ্যমে তাঁর ভালোবাসা চেয়ে তাঁর কাছে এসো। মুয়াসসারও একই শব্দ ব্যবহার করে। কুরতুবী বলেন: আনুগত্য আর ইবাদতের মাধ্যমে আল্লাহর কাছে এসো। সা'দীর কথায়: সিজদায় এবং অন্য সব রকম আনুগত্য ও নৈকট্যের আমলে তাঁর কাছে এসো, কারণ এগুলোর সবই তাঁর সন্তুষ্টির কাছে নিয়ে যায়। বাগাভী রাখেন সাদামাটা: আল্লাহর কাছে এসো। কুরতুবী আরও সীমিত একটি ব্যাখ্যাও আনেন, 'বলা হয়েছে' কথাটি দিয়ে: যখন সিজদা করো, দোয়ার মাধ্যমে আল্লাহর কাছে এসো।"
          },
          {
            "en": "Al-Qurtubi relays one reading that splits the verse between two addressees. Zayd ibn Aslam said: prostrate, you, O Muhammad, in prayer; and draw near, you, O Abu Jahl, to the Fire. It stands in his tafsir beside the others, and none of the other commentators consulted here gives it. The article records it as Zayd ibn Aslam's reading, reported by al-Qurtubi, and takes no side.",
            "bn": "কুরতুবী এমন একটি পাঠও আনেন, যা আয়াতটিকে দুজন সম্বোধিতের মধ্যে ভাগ করে দেয়। যায়দ ইবন আসলাম বলেছেন: হে মুহাম্মাদ, তুমি নামাজ পড়ে সিজদা করো। আর হে আবু জাহল, তুমি আগুনের কাছে এগিয়ে যাও। তাঁর তাফসীরে এটি অন্য পাঠগুলোর পাশেই আছে। এখানে আনা অন্য কোনো তাফসীরকার এ কথা বলেননি। প্রবন্ধটি একে কুরতুবীর বর্ণিত যায়দ ইবন আসলামের পাঠ হিসেবেই রাখছে, কোনো পক্ষ নিচ্ছে না।"
          },
          {
            "en": "Why should the lowest posture be the nearest? Al-Qurtubi answers in the name of our scholars: prostration is the utmost of servitude and lowliness, while to Allah belongs the utmost might, a might without measure. So the further you move from His attribute, the nearer you come to His Garden and to His neighbourhood in His abode. He then quotes a line of verse: when necks are humbled in lowliness before You, their glory lies in that lowliness. The thought is his and his scholars'; the article only carries it.",
            "bn": "সবচেয়ে নিচু ভঙ্গিটাই কেন সবচেয়ে কাছের? কুরতুবী জবাব দেন 'আমাদের আলেমগণ' বলে। সিজদা হলো দাসত্ব আর বিনয়ের শেষ সীমা, আর আল্লাহর জন্য মর্যাদার শেষ সীমা, এমন মর্যাদা যার কোনো পরিমাপ নেই। তাই তাঁর গুণ থেকে যত দূরে সরবেন, তাঁর জান্নাতের তত কাছে আসবেন, তাঁর ঘরে তাঁর প্রতিবেশের তত কাছে। এরপর তিনি একটি কবিতার চরণ উদ্ধৃত করেন: তোমার সামনে বিনয়ে যখন গর্দানগুলো নত হয়, সেই নত হওয়াতেই তাদের মর্যাদা। ভাবনাটি তাঁর আর তাঁর আলেমদের, প্রবন্ধ শুধু তা বয়ে আনছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Closest When Prostrating",
          "bn": "সিজদায় সবচেয়ে কাছে"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches a narration to wa-sjud wa-qtarib, saying it is established in the Sahih of Muslim through 'Abdullah ibn Wahb, with its chain to Abu Salih and Abu Hurayrah (RA). In Sahih Muslim (482), in the published English, the Messenger of Allah ﷺ said: \"The nearest a servant comes to his Lord is when he is prostrating himself, so make supplication (in this state).\" Muslim placed it in his Sahih. It is a general teaching about prostration, which Ibn Kathir links to this verse with the words just as.",
            "bn": "ইবন কাসীর ওয়াসজুদ ওয়াকতারিব-এর সঙ্গে একটি বর্ণনা জুড়ে দেন। তিনি বলেন, এটি সহীহ মুসলিমে প্রমাণিত, আব্দুল্লাহ ইবন ওয়াহবের সূত্রে, আবু সালিহ হয়ে আবু হুরায়রা (রাঃ) পর্যন্ত। সহীহ মুসলিমে (৪৮২) রাসূলুল্লাহ ﷺ বলেছেন: \"বান্দা তার রবের সবচেয়ে কাছে থাকে যখন সে সিজদায় থাকে, তাই (এ অবস্থায়) দোয়া করো।\" ইমাম মুসলিম হাদিসটি তাঁর সহীহ গ্রন্থে রেখেছেন। এটি সিজদা নিয়ে সাধারণ একটি শিক্ষা। ইবন কাসীর 'যেমন' শব্দটি দিয়ে একে এ আয়াতের সঙ্গে জুড়েছেন।"
          },
          {
            "en": "Al-Baghawi cites the same words with his own chain through Abu Dawud, running through Ibn Wahb to Abu Hurayrah (RA), and Ma'arif al-Qur'an also says it is recorded in Abu Dawud. Sunan Abu Dawud (875) has that chain, and its English reads in full: \"Abu Hurairah reported the Messenger of Allah ﷺ as saying: The nearest a servant come to his Lord is when he is prostrating himself, so make supplication often.\" No grading of Abu Dawud's own appears, and none is added here.",
            "bn": "বাগাভী একই কথা নিজের সনদে আবু দাউদের সূত্রে আনেন, যা ইবন ওয়াহব হয়ে আবু হুরায়রা (রাঃ) পর্যন্ত পৌঁছায়। মাআরিফুল কুরআনও বলে, এটি আবু দাউদে আছে। সুনান আবু দাউদে (৮৭৫) সেই সনদই আছে, আর এর ইংরেজি পুরোটা এই: \"আবু হুরায়রা (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: বান্দা তার রবের সবচেয়ে কাছে থাকে যখন সে সিজদায় থাকে, তাই বেশি বেশি দোয়া করো।\" পাঠে ইমাম আবু দাউদের নিজের কোনো মান নির্ণয় নেই, এখানেও কিছু যোগ করা হচ্ছে না।"
          },
          {
            "en": "Al-Qurtubi and Ma'arif al-Qur'an add a second narration: in prostration, strive in supplication, for it is fitting that you be answered. In Sahih Muslim (479) these words sit inside a longer report from Ibn 'Abbas (RA) that covers other matters, so the article does not clip it into a quotation. Ma'arif then gives rulings of its own: supplicating in the prostration of a voluntary prayer is valid, the Prophet's ﷺ transmitted words are better, and there is no proof of such supplications in the obligatory prayer, which is to be kept short.",
            "bn": "কুরতুবী আর মাআরিফুল কুরআন আরেকটি বর্ণনা যোগ করে: সিজদায় দোয়ায় খুব চেষ্টা করো, কারণ তখনই দোয়া কবুল হওয়ার উপযুক্ত সময়। সহীহ মুসলিমে (৪৭৯) কথাগুলো ইবন আব্বাস (রাঃ)-এর একটি দীর্ঘ বর্ণনার ভেতরে আছে, যাতে আরও কয়েকটি বিষয় এসেছে। তাই প্রবন্ধটি সেখান থেকে টুকরো কেটে উদ্ধৃতি বানাচ্ছে না। মাআরিফুল কুরআন এরপর নিজের কিছু মাসআলা দেয়। নফল নামাজের সিজদায় দোয়া করা জায়েজ। নবী ﷺ থেকে বর্ণিত শব্দগুলো পড়াই উত্তম। আর ফরজ নামাজে এমন দোয়ার কোনো প্রমাণ নেই, ফরজ নামাজ সংক্ষিপ্ত রাখাই নিয়ম।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Reciter Bows Down",
          "bn": "যেখানে পাঠক মাথা নোয়ান"
        },
        "p": [
          {
            "en": "Ibn Kathir says it was mentioned earlier that the Messenger of Allah ﷺ used to prostrate in idha as-sama'u inshaqqat and in iqra' bismi rabbika alladhi khalaq. Al-Qurtubi gives Abu Hurayrah's report from the Sahih, as above. The report as Muslim records it (578), with the related report of Abu Rafi' in al-Bukhari, is quoted whole in the article on 84:21 and is not repeated here. Ma'arif al-Qur'an says a prostration is compulsory for anyone who recites this verse and listens to it, citing Abu Hurayrah's report.",
            "bn": "ইবন কাসীর বলেন, আগেই উল্লেখ হয়েছে যে রাসূলুল্লাহ ﷺ ইযাস সামাউন শাক্কাত আর ইকরা বিসমি রাব্বিকাল্লাযী খালাক-এ সিজদা করতেন। কুরতুবী সহীহ গ্রন্থ থেকে আবু হুরায়রা (রাঃ)-এর বর্ণনা আনেন, যা আগে বলা হয়েছে। মুসলিম যেভাবে বর্ণনাটি রেখেছেন (৫৭৮), সঙ্গে বুখারীতে আবু রাফির বর্ণনা, পুরোটা উদ্ধৃত আছে ৮৪:২১-এর প্রবন্ধে, এখানে আবার আনা হচ্ছে না। মাআরিফুল কুরআন বলে, যে এ আয়াত পড়ে ও শোনে, তার জন্য সিজদা আবশ্যক। দলিল হিসেবে আনে আবু হুরায়রা (রাঃ)-এর বর্ণনা।"
          },
          {
            "en": "Al-Qurtubi adds a report from Ibn Wahb, through Hammad ibn Zayd, 'Asim ibn Bahdalah and Zirr ibn Hubaysh, from 'Ali ibn Abi Talib (RA): the 'aza'im, the emphasised prostrations, are four: Alif Lam Mim Tanzil, Ha Mim Tanzil min ar-Rahman ar-Rahim, an-Najm, and iqra' bismi rabbik. Ibn al-'Arabi comments, as al-Qurtubi relays him: if this is sound, it would also require the second prostration of Surat al-Hajj, even though it comes joined with bowing, its sense being bow where bowing belongs and prostrate where prostration belongs.",
            "bn": "কুরতুবী ইবন ওয়াহবের একটি বর্ণনা যোগ করেন, হাম্মাদ ইবন যায়দ, আসিম ইবন বাহদালা আর যির ইবন হুবাইশের সূত্রে, আলী ইবন আবী তালিব (রাঃ) থেকে: আযাইম, অর্থাৎ জোর দেওয়া সিজদা, ৪টি। আলিফ লাম মীম তানযীল, হা মীম তানযীলুম মিনার রাহমানির রাহীম, আন-নাজম আর ইকরা বিসমি রাব্বিক। কুরতুবীর বর্ণনায় ইবনুল আরাবী এর ওপর মন্তব্য করেন: এটি সহীহ হলে সূরা হজের দ্বিতীয় সিজদাও আবশ্যক হয়ে পড়ে, যদিও তা রুকুর সঙ্গে জুড়ে এসেছে। তখন এর অর্থ দাঁড়ায়: রুকুর জায়গায় রুকু করো, সিজদার জায়গায় সিজদা।"
          },
          {
            "en": "Al-Qurtubi then reports that Ibn Nafi' and Mutarrif said Malik used to prostrate, in his own private practice, at the close of this surah, and that Ibn Wahb held it to be among the 'aza'im. These are the positions as al-Qurtubi and Ma'arif al-Qur'an give them, under the names they give. The article adds no ruling of its own; how a reader acts at this sign belongs to the reader's own scholars.",
            "bn": "কুরতুবী এরপর জানান, ইবন নাফি আর মুতাররিফ বলেছেন, ইমাম মালিক নিজের ব্যক্তিগত আমলে এ সূরার শেষে সিজদা করতেন, আর ইবন ওয়াহব একে আযাইমের মধ্যে গণ্য করতেন। এগুলো কুরতুবী আর মাআরিফুল কুরআন যেভাবে দিয়েছে, যাঁদের নামে দিয়েছে, ঠিক সেভাবেই রাখা হলো। প্রবন্ধটি নিজের কোনো মাসআলা যোগ করছে না। এই চিহ্নে পৌঁছে পাঠক কী করবেন, সে প্রশ্ন তাঁর নিজের আলেমদের কাছে।"
          }
        ]
      }
    ]
  }
});
