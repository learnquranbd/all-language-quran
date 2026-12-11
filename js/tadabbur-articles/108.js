/**
 * Tadabbur long-form articles — surah 108.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "108:1": {
    "sections": [
      {
        "h": {
          "en": "Three Words That Give",
          "bn": "দান দিয়ে শুরু তিন শব্দ"
        },
        "p": [
          {
            "en": "Inna a'taynaka al-Kawthar: indeed We have given you al-Kawthar. In Arabic the verse is three words, and al-Qurtubi notes that the surah it opens has three verses in all. The one addressed is the Prophet ﷺ. At-Tabari glosses the verse with a vocative: We have given you, O Muhammad, al-Kawthar. The Muyassar inserts O Prophet in the same place. As-Sa'di frames it as Allah speaking to His Prophet Muhammad ﷺ, reminding him of a favour He has done him.",
            "bn": "ইন্না আ'তাইনাকাল কাওসার: নিশ্চয় আমি তোমাকে কাওসার দান করেছি। আরবিতে আয়াতটি তিন শব্দের। কুরতুবী জানান, এ আয়াত দিয়ে যে সূরার শুরু, তাতে আয়াত মোট তিনটি। সম্বোধন নবী ﷺ-এর প্রতি। তাবারী আয়াতের ব্যাখ্যায় সরাসরি ডাক জুড়ে দেন: হে মুহাম্মাদ, আমি তোমাকে কাওসার দিয়েছি। মুয়াসসার একই জায়গায় বসায় 'হে নবী'। সা'দীর ভাষায়, আল্লাহ এখানে তাঁর নবী মুহাম্মাদ ﷺ-কে বলছেন, তাঁর প্রতি নিজের অনুগ্রহের কথা মনে করিয়ে দিয়ে।"
          },
          {
            "en": "Al-Qurtubi also records a second way of reading the verb. The general reading is a'taynaka, with the letter 'ayn. Al-Hasan and Talha ibn Musarrif read antaynaka, with a nun, and al-Qurtubi says Umm Salama narrated that reading from the Prophet ﷺ. It is, he explains, a dialect form of the same word for giving: antaytuhu means a'taytuhu. None of the commentaries read here comments on the verb's tense, so this article builds nothing on it.",
            "bn": "ক্রিয়াটির আরেকটি পাঠও কুরতুবী লিখে রেখেছেন। সাধারণ পাঠ আ'তাইনাকা, আইন অক্ষর দিয়ে। হাসান আর তালহা ইবন মুসাররিফ পড়েছেন আনতাইনাকা, নূন দিয়ে। কুরতুবী বলেন, এ পাঠ উম্মে সালামা (রাঃ) নবী ﷺ থেকে বর্ণনা করেছেন। তিনি বুঝিয়ে দেন, এটি 'দেওয়া' অর্থের সেই একই শব্দের আঞ্চলিক রূপ: আনতাইতুহু মানে আ'তাইতুহু। এখানে যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই ক্রিয়াটির কাল নিয়ে কিছু বলেনি। তাই এই লেখাও এর উপর কোনো কথা দাঁড় করায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name Built From Plenty",
          "bn": "প্রাচুর্য থেকে গড়া নাম"
        },
        "p": [
          {
            "en": "Al-Qurtubi begins with the word. Kawthar is on the pattern fawʿal from kathra, abundance, like nawfal from nafl and jawhar from jahr. The Arabs, he says, call anything a kawthar that is great in number, in worth or in importance. He reports from Sufyan that an old woman was asked what her son had come home with from a journey, and she answered: with a kawthar, meaning with a great deal of wealth.",
            "bn": "কুরতুবী শুরু করেন শব্দটি দিয়ে। কাওসার শব্দটি ফাওআল ওজনে, কাসরা অর্থাৎ প্রাচুর্য থেকে, যেমন নাফল থেকে নাওফাল আর জাহর থেকে জাওহার। তিনি বলেন, সংখ্যায়, মূল্যে বা মর্যাদায় যা-ই বিপুল, আরবরা তাকে কাওসার বলে। সুফইয়ান থেকে তিনি একটি ঘটনা আনেন। এক বৃদ্ধার ছেলে সফর থেকে ফিরেছে। তাঁকে জিজ্ঞেস করা হলো, ছেলে কী নিয়ে ফিরল? তিনি বললেন, কাওসার নিয়ে। অর্থাৎ অনেক ধনসম্পদ নিয়ে।"
          },
          {
            "en": "Among men, a kawthar is a chief abundant in good; the word also means a large number of companions and followers, and even a great cloud of dust. Al-Baghawi reports the same from the scholars of the language. The abridged English Ibn Kathir says the word comes from kathrah and linguistically means an abundance of goodness. At-Tabari, who holds that it names a river, says Allah described it with abundance because of the greatness of its standing.",
            "bn": "মানুষের মধ্যে কাওসার সেই নেতা, যার কল্যাণ অনেক। শব্দটি দিয়ে বোঝায় সঙ্গী ও অনুসারীদের বড় দলকেও, এমনকি ঘন ধুলোর মেঘকেও। বাগাভী ভাষাবিদদের থেকে একই কথা বর্ণনা করেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, শব্দটি এসেছে কাসরা থেকে, আর ভাষাগত অর্থ কল্যাণের প্রাচুর্য। তাবারীর মতে কাওসার একটি নহরের নাম। তিনি বলেন, এর মর্যাদা বিশাল বলেই আল্লাহ একে প্রাচুর্যের গুণে বর্ণনা করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Said a River",
          "bn": "যাঁরা বললেন, একটি নহর"
        },
        "p": [
          {
            "en": "At-Tabari opens plainly: the interpreters differed over the meaning of al-Kawthar. Some said it is a river in Paradise that Allah gave His Prophet Muhammad ﷺ. Under this view he lists reports from Ibn 'Umar; from Ibn 'Abbas, by way of Sa'id ibn Jubayr and by a second chain; from 'A'isha; from Anas; from Mujahid; and from Abu al-'Aliya. Ibn Kathir adds that the same is reported from Anas, Abu al-'Aliya, Mujahid and more than one of the early generations.",
            "bn": "তাবারী মতভেদটা সোজাসুজি সামনে আনেন: কাওসারের অর্থ নিয়ে তাফসীরবিদদের মধ্যে মতভেদ হয়েছে। কেউ বলেছেন, এটি জান্নাতের একটি নহর, যা আল্লাহ তাঁর নবী মুহাম্মাদ ﷺ-কে দিয়েছেন। এ মতের পক্ষে তিনি বর্ণনা আনেন ইবন উমর (রাঃ) থেকে, ইবন আব্বাস (রাঃ) থেকে সাঈদ ইবন জুবাইরের সূত্রে এবং আরেকটি সূত্রে, আয়েশা (রাঃ) থেকে, আনাস (রাঃ) থেকে, মুজাহিদ থেকে আর আবুল আলিয়া থেকে। ইবন কাসীর যোগ করেন, আনাস (রাঃ), আবুল আলিয়া, মুজাহিদ এবং পূর্বসূরিদের আরও অনেকের থেকে একই কথা বর্ণিত।"
          },
          {
            "en": "The descriptions are the narrators' own, and this article keeps to them. In at-Tabari's report from Ibn 'Umar, its banks are of gold and silver, it runs over pearls and rubies, and its water is whiter than milk and sweeter than honey. In 'A'isha's words as he gives them, it lies in the middle of Paradise, its banks are palaces of pearl and ruby, and its soil is musk. Mujahid's report gives its soil as fragrant musk. Al-Baghawi calls the river view the well-known view.",
            "bn": "বর্ণনাগুলো বর্ণনাকারীদের নিজেদের ভাষা, আর এই লেখা সে ভাষার বাইরে যায় না। তাবারীর আনা ইবন উমর (রাঃ)-এর বর্ণনায় এর দুই তীর সোনা ও রুপার, এটি বয়ে চলে মুক্তা আর ইয়াকুতের উপর দিয়ে, পানি দুধের চেয়ে সাদা আর মধুর চেয়ে মিষ্টি। তাবারীর উদ্ধৃত আয়েশা (রাঃ)-এর কথায়, এটি জান্নাতের মাঝখানে। দুই তীরে মুক্তা ও ইয়াকুতের প্রাসাদ, মাটি মিশকের। মুজাহিদের বর্ণনায় এর মাটি সুগন্ধি মিশক। বাগাভী নহরের মতটিকে বলেন সুপরিচিত মত।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Said All the Good",
          "bn": "যাঁরা বললেন, সমস্ত কল্যাণ"
        },
        "p": [
          {
            "en": "Others, at-Tabari continues, said al-Kawthar means abundant good. Here he names Ibn 'Abbas, by way of Sa'id ibn Jubayr; Sa'id himself; 'Ikrima; Mujahid; and Qatada. Their wordings vary. 'Ikrima is reported once as saying prophethood and the good Allah gave him, once as abundant good, the Qur'an and wisdom, and once as the good of prophethood and Islam. Mujahid is reported as saying all good, and also as saying the good of this world and the next.",
            "bn": "তাবারী আরও বলেন, অন্যরা বলেছেন কাওসার মানে অফুরন্ত কল্যাণ। এ মতে তিনি যাঁদের নাম আনেন: সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস (রাঃ), সাঈদ নিজে, ইকরিমা, মুজাহিদ আর কাতাদা। তাঁদের ভাষা এক নয়। ইকরিমা থেকে একবার বর্ণিত: নবুওয়াত আর আল্লাহ তাঁকে যে কল্যাণ দিয়েছেন। আরেকবার: অফুরন্ত কল্যাণ, কুরআন ও হিকমত। আরেকবার: নবুওয়াত ও ইসলামের কল্যাণ। মুজাহিদ থেকে বর্ণিত: সব কল্যাণ। আবার তাঁর কথায়: দুনিয়া ও আখিরাতের কল্যাণ।"
          },
          {
            "en": "The two shortest commentaries here take this second line and fold the river into it. The Muyassar reads: We have given you, O Prophet, abundant good in this world and the next, and among it the river of al-Kawthar in Paradise, whose banks are tents of hollow pearl and whose clay is musk. As-Sa'di reads abundant good and plentiful favour, and counts within it the river called al-Kawthar that Allah gives His Prophet ﷺ on the Day of Resurrection, together with the pool.",
            "bn": "এখানকার সবচেয়ে ছোট দুটি তাফসীর এই দ্বিতীয় মতটিই নেয়, আর নহরকে এর ভেতরেই ধরে। মুয়াসসারের ভাষ্য: হে নবী, আমি তোমাকে দুনিয়া ও আখিরাতের অফুরন্ত কল্যাণ দিয়েছি। তার মধ্যে আছে জান্নাতের কাওসার নহর, যার দুই তীরে ফাঁপা মুক্তার তাঁবু, আর যার মাটি মিশকের। সা'দীর ব্যাখ্যা: অফুরন্ত কল্যাণ আর প্রচুর অনুগ্রহ। এর মধ্যেই তিনি ধরেন কাওসার নামের নহরটি, যা কিয়ামতের দিন আল্লাহ তাঁর নবী ﷺ-কে দেবেন, আর সেই সঙ্গে হাওয।"
          },
          {
            "en": "Al-Qurtubi widens the list to sixteen sayings. Beside the river and the pool, he records prophethood and the Book, from 'Ikrima; the Qur'an, from al-Hasan; Islam; the easing of the Qur'an and the lightening of the laws; the great number of companions and followers, from Abu Bakr ibn 'Ayyash and Yaman ibn Ri'ab; preferring others over oneself; the raising of his mention, which he relays from al-Mawardi; intercession; the testimony of faith; understanding of the religion; and the five prayers.",
            "bn": "কুরতুবী তালিকাটা বাড়িয়ে ষোলোটি মতে নিয়ে যান। নহর আর হাওযের পাশাপাশি তিনি লিখেছেন: ইকরিমা থেকে নবুওয়াত ও কিতাব, হাসান থেকে কুরআন, ইসলাম, কুরআনকে সহজ করা ও শরীয়তের বিধান হালকা করা, আবু বাকর ইবন আইয়াশ ও ইয়ামান ইবন রিআব থেকে সাহাবি ও অনুসারীর আধিক্য। আরও আছে নিজের উপর অন্যকে প্রাধান্য দেওয়া, মাওয়ার্দীর সূত্রে তাঁর আলোচনাকে সমুন্নত করা, শাফাআত, কালিমায়ে তাওহিদ, দ্বীনের গভীর বুঝ আর পাঁচ ওয়াক্ত নামাজ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question Put to Sa'id",
          "bn": "সাঈদের কাছে এক প্রশ্ন"
        },
        "p": [
          {
            "en": "Where the two views meet is preserved in a short exchange. Ibn Kathir and al-Baghawi cite it from al-Bukhari's Sahih, number 4966. In the English of the quranx page: Narrated Abu Bishr: Sa`id bin Jubair said that Ibn `Abbas said about Al-Kauthar. \"That is the good which Allah has bestowed upon His Apostle.\" I said to Sa`id bin Jubair. \"But the people claim that it is a river in Paradise.\" Sa`id said, \"The river in Paradise is part of the good which Allah has bestowed on His Apostle.\"",
            "bn": "দুই মত কোথায় এসে মেলে, তা ধরা আছে ছোট্ট এক কথোপকথনে। ইবন কাসীর ও বাগাভী এটি বুখারীর সহীহ থেকে উদ্ধৃত করেন, নম্বর ৪৯৬৬। কুরানএক্স পাতার ইংরেজির অনুবাদ: আবু বিশর বর্ণনা করেন, সাঈদ ইবন জুবাইর বলেছেন যে ইবন আব্বাস (রাঃ) কাওসার সম্পর্কে বলেছেন: \"এটা সেই কল্যাণ, যা আল্লাহ তাঁর রাসূলকে দান করেছেন।\" আমি সাঈদ ইবন জুবাইরকে বললাম: \"কিন্তু লোকেরা বলে, এটা জান্নাতের একটি নহর।\" সাঈদ বললেন: \"জান্নাতের নহরটি সেই কল্যাণেরই অংশ, যা আল্লাহ তাঁর রাসূলকে দান করেছেন।\""
          },
          {
            "en": "So the words that join the two views belong to Sa'id ibn Jubayr, given in answer while he was reporting Ibn 'Abbas. At-Tabari has a second exchange with him. Hilal asked about the verse, and Sa'id said Allah gave him abundance of good; Hilal asked whether it was a river in Paradise, and Sa'id answered: a river, and more besides. Ibn Kathir adds that it is soundly reported from Ibn 'Abbas that he also explained al-Kawthar as the river, and gives the chain at-Tabari records for it.",
            "bn": "তাহলে দুই মতকে জোড়া দেওয়ার কথাটি সাঈদ ইবন জুবাইরের। ইবন আব্বাস (রাঃ)-এর কথা বর্ণনা করতে গিয়ে প্রশ্নের জবাবে তিনি তা বলেছেন। তাবারীতে তাঁর সঙ্গে আরেকটি কথোপকথন আছে। হিলাল আয়াতটি সম্পর্কে জিজ্ঞেস করলে সাঈদ বললেন, আল্লাহ তাঁকে প্রচুর কল্যাণ দিয়েছেন। হিলাল জানতে চাইলেন, এটা কি জান্নাতের একটি নহর? সাঈদের জবাব: নহরও, তার বাইরেও আরও। ইবন কাসীর যোগ করেন, ইবন আব্বাস (রাঃ) থেকে সহীহভাবে প্রমাণিত যে তিনিও কাওসারকে নহর বলে ব্যাখ্যা করেছেন। এর জন্য তাবারীর লিপিবদ্ধ সূত্রটিও তিনি উল্লেখ করেন।"
          },
          {
            "en": "The other side answered in the same spirit. At-Tabari and Ibn Kathir both record that Muharib ibn Dithar asked 'Ata' ibn as-Sa'ib what Sa'id ibn Jubayr said about al-Kawthar. Told that Sa'id reported Ibn 'Abbas as saying abundant good, Muharib replied: he spoke the truth, by Allah, it is abundant good. But Ibn 'Umar told us, he went on, that when the verse came down the Prophet ﷺ said al-Kawthar is a river in Paradise, its banks of gold, running over pearls and rubies.",
            "bn": "অপর পক্ষও জবাব দিয়েছে একই মেজাজে। তাবারী ও ইবন কাসীর দুজনেই লিপিবদ্ধ করেন, মুহারিব ইবন দিসার আতা ইবনুস সাইবকে জিজ্ঞেস করলেন, কাওসার সম্পর্কে সাঈদ ইবন জুবাইর কী বলেন? আতা জানালেন, সাঈদ ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন যে এর অর্থ অফুরন্ত কল্যাণ। মুহারিব বললেন: আল্লাহর কসম, তিনি সত্য বলেছেন, এটা অফুরন্ত কল্যাণই। তবে ইবন উমর (রাঃ) আমাদের বলেছেন, আয়াতটি নাজিল হলে নবী ﷺ বললেন, কাওসার জান্নাতের একটি নহর, যার দুই তীর সোনার, আর তা বয়ে চলে মুক্তা ও ইয়াকুতের উপর দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "How Each Commentator Weighs It",
          "bn": "কে কোন পাল্লায় মাপেন"
        },
        "p": [
          {
            "en": "At-Tabari records a third group too: 'Ata' said al-Kawthar is a pool given to the Prophet ﷺ in Paradise. Then he states his own view. The most correct of these sayings to him is that it is the name of the river given to the Prophet ﷺ in Paradise, which Allah described with abundance because of the greatness of its standing. His reason is that the reports from the Prophet ﷺ follow one after another saying so, and he then lists them, most of them from Anas.",
            "bn": "তাবারী তৃতীয় একটি দলের কথাও লিপিবদ্ধ করেন: আতা বলেছেন, কাওসার একটি হাওয, যা জান্নাতে নবী ﷺ-কে দেওয়া হয়েছে। এরপর তিনি নিজের মত জানান। তাঁর কাছে সবচেয়ে সঠিক কথা হলো, কাওসার সেই নহরের নাম, যা জান্নাতে নবী ﷺ-কে দেওয়া হয়েছে। এর মর্যাদা বিশাল বলে আল্লাহ একে প্রাচুর্যের গুণে বর্ণনা করেছেন। কারণ হিসেবে তিনি বলেন, নবী ﷺ থেকে একের পর এক বর্ণনা এ কথাই বলে। তারপর তিনি সেই বর্ণনাগুলো সাজিয়ে দেন, যার বেশির ভাগ আনাস (রাঃ) থেকে।"
          },
          {
            "en": "Ibn Kathir weighs it the other way. After citing Ibn 'Abbas's abundant good, he says this explanation takes in the river and other things as well, because al-Kawthar comes from kathra and is abundant good, and the river is part of it. He names Ibn 'Abbas, 'Ikrima, Sa'id ibn Jubayr, Mujahid, Muharib ibn Dithar and al-Hasan al-Basri for this line. He ends the verse with 'Ata''s saying that it is a pool in Paradise.",
            "bn": "ইবন কাসীর মাপেন উল্টো দিক থেকে। ইবন আব্বাস (রাঃ)-এর অফুরন্ত কল্যাণের ব্যাখ্যা উদ্ধৃত করে তিনি বলেন, এ ব্যাখ্যা নহরকেও ধরে, তার বাইরের জিনিসকেও। কারণ কাওসার এসেছে কাসরা থেকে, এর মানে অফুরন্ত কল্যাণ, আর নহর তারই অংশ। এ মতের পক্ষে তিনি নাম নেন ইবন আব্বাস (রাঃ), ইকরিমা, সাঈদ ইবন জুবাইর, মুজাহিদ, মুহারিব ইবন দিসার আর হাসান বসরীর। আয়াতের আলোচনা তিনি শেষ করেন আতার এ কথায় যে, এটি জান্নাতের একটি হাওয।"
          },
          {
            "en": "Al-Qurtubi judges that the soundest of his sixteen sayings are the first two, the river and the pool, because each is established from the Prophet ﷺ as a text on al-Kawthar. Everything else said about it, he adds, was given to the Prophet ﷺ in addition to his pool. Ma'arif al-Qur'an reads the river and the abundant good together, and places the river itself in Paradise and the fountain on the Plain of Gathering. This article sets the readings side by side and chooses none.",
            "bn": "কুরতুবীর রায়: তাঁর ষোলোটি মতের মধ্যে সবচেয়ে সঠিক প্রথম দুটি, নহর আর হাওয। কারণ দুটিই কাওসার সম্পর্কে নবী ﷺ থেকে স্পষ্ট বক্তব্য হিসেবে প্রমাণিত। তিনি যোগ করেন, এর বাইরে কাওসারের ব্যাখ্যায় যা কিছু বলা হয়েছে, সবই নবী ﷺ-কে তাঁর হাওযের অতিরিক্ত হিসেবে দেওয়া হয়েছে। মাআরিফুল কুরআন নহর আর অফুরন্ত কল্যাণকে একসঙ্গে পড়ে। তার বর্ণনায় আসল নহরটি জান্নাতে, আর হাওযটি হাশরের ময়দানে। এই লেখা মতগুলো পাশাপাশি রাখে, কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Given in Full",
          "bn": "পূর্ণরূপে উদ্ধৃত বর্ণনা"
        },
        "p": [
          {
            "en": "Ibn Kathir quotes al-Bukhari's wording of Anas's report from the ascension, and at-Tabari gives it by the same chain. In the quranx English of Sahih al-Bukhari 4964: Narrated Anas: When the Prophet (ﷺ) was made to ascend to the Heavens, he said (after his return), \"I came upon a river the banks of which were made of tents of hollow pearls. I asked Gabriel. What is this (river?) He replied, 'This is the Kauthar.'",
            "bn": "মি'রাজের ঘটনায় আনাস (রাঃ)-এর বর্ণনাটি ইবন কাসীর উদ্ধৃত করেন বুখারীর ভাষায়, আর তাবারী আনেন একই সূত্রে। সহীহ বুখারী ৪৯৬৪-এর কুরানএক্স ইংরেজির অনুবাদ: আনাস (রাঃ) বর্ণনা করেন, নবী ﷺ-কে যখন আসমানে আরোহণ করানো হলো, (ফিরে এসে) তিনি বললেন: \"আমি এমন এক নহরের কাছে এলাম, যার দুই তীর ফাঁপা মুক্তার তাঁবু দিয়ে তৈরি। আমি জিবরীলকে জিজ্ঞেস করলাম, এটা (কোন নহর)? তিনি জবাব দিলেন, 'এটাই কাওসার।'\""
          },
          {
            "en": "Ibn Kathir also cites 'A'isha's explanation from al-Bukhari's Sahih. It is her own word on the verse, not a saying she attributes to the Prophet ﷺ. In the quranx English of Sahih al-Bukhari 4965: Narrated Abu Ubaida: I asked `Aisha 'regarding the verse:--'Verily we have granted you the Kauthar.' She replied, \"The Kauthar is a river which has been given to your Prophet on the banks of which there are (tents of) hollow pearls and its utensils are as numberless as the stars.\"",
            "bn": "ইবন কাসীর বুখারীর সহীহ থেকে আয়েশা (রাঃ)-এর ব্যাখ্যাও আনেন। এটা আয়াত সম্পর্কে তাঁর নিজের কথা, নবী ﷺ-এর বাণী হিসেবে তিনি এটি বর্ণনা করেননি। সহীহ বুখারী ৪৯৬৫-এর কুরানএক্স ইংরেজির অনুবাদ: আবু উবাইদা বর্ণনা করেন, আমি আয়েশা (রাঃ)-কে 'নিশ্চয় আমি তোমাকে কাওসার দান করেছি' আয়াত সম্পর্কে জিজ্ঞেস করলাম। তিনি বললেন: \"কাওসার একটি নহর, যা তোমাদের নবীকে দেওয়া হয়েছে। এর দুই তীরে আছে ফাঁপা মুক্তার (তাঁবু), আর এর পাত্র আকাশের তারার মতো অগণিত।\""
          },
          {
            "en": "Ibn Kathir and al-Qurtubi both cite Ibn 'Umar's report as the Prophet's ﷺ own saying, and both note that at-Tirmidhi graded it hasan sahih; the Arabic on the quranx page carries that grading. In the page's English of Jami' at-Tirmidhi 3361: `Abdullah bin `Umar narrated that : the Messenger of Allah said: \"Al-Kauthar is a river in Paradise, whose banks are of gold, and it flows over pearls and corundum. Its dirt is purer than musk, and its water is sweeter than honey and whiter than milk.\"",
            "bn": "ইবন কাসীর ও কুরতুবী দুজনেই ইবন উমর (রাঃ)-এর বর্ণনাটি নবী ﷺ-এর নিজের বাণী হিসেবে উদ্ধৃত করেন। দুজনেই জানান, তিরমিযী একে হাসান সহীহ বলেছেন। কুরানএক্স পাতার আরবিতেও সেই মান লেখা আছে। জামে তিরমিযী ৩৩৬১-এর পাতার ইংরেজির অনুবাদ: আবদুল্লাহ ইবন উমর (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: \"কাওসার জান্নাতের একটি নহর। এর দুই তীর সোনার, আর তা বয়ে চলে মুক্তা ও ইয়াকুতের উপর দিয়ে। এর মাটি মিশকের চেয়েও পবিত্র, আর এর পানি মধুর চেয়ে মিষ্টি, দুধের চেয়ে সাদা।\""
          },
          {
            "en": "One report is left unquoted here. Ibn Kathir, al-Qurtubi, al-Baghawi and Ma'arif al-Qur'an all cite a narration in Sahih Muslim from Anas, in which the Prophet ﷺ dozed briefly among his companions, raised his head smiling, and told them a surah had just been revealed to him. Its English on the quranx page is too long to quote whole here, and it is not quoted in part. Ibn Kathir notes that many reciters took it as evidence that the surah is Madinan, and many jurists that the basmala belongs to the surah.",
            "bn": "একটি বর্ণনা এখানে উদ্ধৃত হয়নি। ইবন কাসীর, কুরতুবী, বাগাভী আর মাআরিফুল কুরআন সবাই সহীহ মুসলিম থেকে আনাস (রাঃ)-এর একটি বর্ণনা আনেন। তাতে নবী ﷺ সাহাবিদের মাঝে অল্পক্ষণের জন্য তন্দ্রাচ্ছন্ন হন, তারপর হাসিমুখে মাথা তুলে জানান, এইমাত্র তাঁর উপর একটি সূরা নাজিল হয়েছে। কুরানএক্স পাতায় এর ইংরেজি এত দীর্ঘ যে এখানে পুরোটা উদ্ধৃত করা যায় না, আর আংশিকভাবেও তা উদ্ধৃত করা হয়নি। ইবন কাসীর জানান, অনেক কারী একে সূরাটি মাদানী হওয়ার দলিল হিসেবে নিয়েছেন, আর অনেক ফকীহ দলিল নিয়েছেন যে বিসমিল্লাহ সূরারই অংশ।"
          },
          {
            "en": "Ibn Kathir also marks what is weak. A report through Haram ibn 'Uthman, in which a woman congratulates the Prophet ﷺ on being given a river called al-Kawthar, he calls weak on account of that narrator, while adding that the root of the matter is sound, and indeed mass-transmitted according to many hadith scholars, as are the reports of the pool.",
            "bn": "দুর্বল বর্ণনাকেও ইবন কাসীর চিহ্নিত করে দেন। হারাম ইবন উসমানের সূত্রে একটি বর্ণনায় এক নারী নবী ﷺ-কে কাওসার নামের নহর পাওয়ার জন্য অভিনন্দন জানান। ওই বর্ণনাকারীর কারণে তিনি একে দুর্বল বলেন। তবে সঙ্গে যোগ করেন, মূল বিষয়টি সহীহ, বরং অনেক মুহাদ্দিসের মতে তা মুতাওয়াতির, ঠিক হাওযের হাদিসগুলোর মতো।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Surah Stands",
          "bn": "সূরাটির প্রেক্ষাপট"
        },
        "p": [
          {
            "en": "They differ even on where the surah came down. Al-Qurtubi calls it Makkan on the word of Ibn 'Abbas, al-Kalbi and Muqatil, and al-Baghawi calls it Makkan; Ibn Kathir calls it Madinan, adding that it is also said to be Makkan. The reports on its occasion differ as well, and they concern the taunt answered in 108:3. Ibn Kathir's abridgement and Ma'arif al-Qur'an name al-'As ibn Wa'il, 'Uqba ibn Abi Mu'ayt, Ka'b ibn al-Ashraf with a group of Quraysh, and Abu Lahab. This article settles none of them.",
            "bn": "সূরাটি কোথায় নাজিল হয়েছে, তা নিয়েও মতভেদ আছে। কুরতুবী ইবন আব্বাস (রাঃ), কালবী ও মুকাতিলের কথার ভিত্তিতে একে মক্কী বলেন, বাগাভীও বলেন মক্কী। ইবন কাসীর বলেন মাদানী, সঙ্গে যোগ করেন যে মক্কী বলেও মত আছে। নাজিলের প্রেক্ষাপট নিয়েও বর্ণনা ভিন্ন ভিন্ন। সেগুলোর বিষয় এক বিদ্রূপ, যার জবাব এসেছে ১০৮:৩ আয়াতে। ইবন কাসীরের সংক্ষিপ্ত সংস্করণ আর মাআরিফুল কুরআন নাম নেয় আস ইবন ওয়াইল, উকবা ইবন আবী মুআইত, কুরাইশের একদল লোকসহ কা'ব ইবন আশরাফ এবং আবু লাহাবের। এই লেখা এর কোনোটির পক্ষে রায় দেয় না।"
          },
          {
            "en": "Those reports concern particular men of that time, and 108:3 has its own entry. What the verses say about the Prophet's opponents speaks only of what it names and licenses nothing against any living person or community. The rest of the surah is named here only as context: 108:2, so pray to your Lord and sacrifice, which the abridged Ibn Kathir reads as: just as We have given you abundant good, make your prayer and your sacrifice for your Lord alone; and 108:3, which calls the Prophet's enemy al-abtar, the cut off.",
            "bn": "ওই বর্ণনাগুলো সে যুগের নির্দিষ্ট কিছু মানুষের কথা বলে, আর ১০৮:৩ আয়াতের আলাদা আলোচনা আছে। নবী ﷺ-এর বিরোধীদের নিয়ে আয়াতগুলো যা বলে, তা শুধু আয়াতে যাদের কথা আছে তাদেরই বর্ণনা। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি তা দেয় না। সূরার বাকি অংশের উল্লেখ এখানে শুধু প্রসঙ্গ হিসেবে। ১০৮:২: কাজেই তোমার রবের উদ্দেশ্যে নামাজ পড়ো আর কুরবানী করো। ইবন কাসীরের সংক্ষিপ্ত সংস্করণ এর অর্থ করে: যেমন আমি তোমাকে অফুরন্ত কল্যাণ দিয়েছি, তেমনি তোমার নামাজ আর কুরবানী কেবল তোমার রবের জন্য করো। আর ১০৮:৩, যা নবী ﷺ-এর শত্রুকে বলে আল-আবতার, অর্থাৎ শিকড়কাটা।"
          }
        ]
      }
    ]
  },
  "108:3": {
    "sections": [
      {
        "h": {
          "en": "Four Words Turned Back",
          "bn": "চার শব্দের পাল্টা জবাব"
        },
        "p": [
          {
            "en": "Inna shani'aka huwa al-abtar: indeed, the one who hates you is the one cut off. The verse closes Surat al-Kawthar in four words, and its subject is not the Prophet ﷺ but his opponent. Ma'arif al-Qur'an derives shani' from sha'n and renders it as one who hates, a traducer, an insulter. At-Tabari glosses it as the one who hates you and your enemy, and in one report he gives, Ibn 'Abbas says simply: your enemy. Al-Baghawi joins the two: your enemy and the one who hates you.",
            "bn": "ইন্না শানিআকা হুওয়াল আবতার: নিশ্চয়ই তোমার প্রতি বিদ্বেষ পোষণকারীই কাটা পড়া। চারটি শব্দে সূরা কাওসার শেষ হয়, আর এ আয়াতের বিষয় নবী ﷺ নন, তাঁর বিরোধী। মাআরিফুল কুরআন শানি শব্দকে শান থেকে এনেছে, অর্থ করেছে: যে ঘৃণা করে, নিন্দা রটায়, অপমান করে। তাবারীর ব্যাখ্যায় শানি মানে যে তোমাকে ঘৃণা করে, তোমার শত্রু। তাঁর আনা একটি বর্ণনায় ইবন আব্বাস (রাঃ) শুধু বলেন: তোমার শত্রু। বাগাভী দুটিকে এক করেন: তোমার শত্রু আর তোমার প্রতি বিদ্বেষী।"
          },
          {
            "en": "As-Sa'di widens the word into three acts: hating you, blaming you and belittling you. Ibn Kathir and the Muyassar widen it in another direction. For both, the hater is whoever hates you and also what you brought. Ibn Kathir lists the guidance, the truth, the shining proof and the clear light, and the Muyassar names the guidance and the light. On their reading the verse is not about a private grudge between two men. It is about enmity towards the message itself.",
            "bn": "সা'দী শব্দটিকে তিনটি কাজে ছড়িয়ে দেন: যে তোমাকে ঘৃণা করে, যে তোমার নিন্দা করে, আর যে তোমাকে ছোট করে দেখায়। ইবন কাসীর ও মুয়াসসার শব্দটিকে বাড়ান আরেক দিকে। দুজনের কাছেই বিদ্বেষী সে, যে তোমাকে ঘৃণা করে, সঙ্গে তুমি যা এনেছ তাকেও। ইবন কাসীর গুনে বলেন: হিদায়াত, সত্য, ঝলমলে প্রমাণ আর স্পষ্ট আলো। মুয়াসসার বলে হিদায়াত আর আলোর কথা। তাঁদের পাঠে তাই এটি দুজন মানুষের ব্যক্তিগত রেষারেষির কথা নয়। কথাটা খোদ বার্তার প্রতি শত্রুতার।"
          }
        ]
      },
      {
        "h": {
          "en": "Docked, Severed, Left Unfinished",
          "bn": "লেজকাটা, ছিন্ন, অসমাপ্ত"
        },
        "p": [
          {
            "en": "Al-Qurtubi gathers the language from al-Jawhari. Among men, the abtar is a man with no son; among beasts, any beast without a tail. Every matter whose trace of good is cut off is abtar. Batr is cutting, and batartu al-shay' means I cut the thing before it was complete; al-batir is the sword that cuts. Al-Qurtubi adds that the Arabs called a man abtar when he had sons and daughters and the sons died, leaving only the daughters. The word, in that use, was aimed at lineage.",
            "bn": "কুরতুবী ভাষার দিকটা জড়ো করেন জাওহারী থেকে। মানুষের বেলায় আবতার সে, যার ছেলে নেই। পশুর বেলায় যার লেজ নেই। যে কাজের কল্যাণের রেশ কেটে গেছে, তাও আবতার। বাতর মানে কাটা। বাতারতুশ শাই মানে, জিনিসটা পূর্ণ হওয়ার আগেই আমি কেটে ফেলেছি। আল-বাতির হলো ধারালো তলোয়ার। কুরতুবী আরও জানান, আরবরা এমন লোককে আবতার বলত, যার ছেলে-মেয়ে দুই-ই ছিল, পরে ছেলেরা মারা গেছে আর শুধু মেয়েরা রয়ে গেছে। এই ব্যবহারে শব্দটির নিশানা ছিল বংশধারা।"
          },
          {
            "en": "The word reached further than lineage, and al-Qurtubi's examples show how. A sermon Ziyad gave was called al-batra', the docked sermon, because he did not glorify Allah in it or ask blessings on the Prophet ﷺ. Ibn as-Sikkit named two things 'the two abtars', the donkey and the slave, for how little good comes from them. A man who cuts his ties of kinship is called ubatir. 'Ikrima, as Ibn Kathir reports, glosses al-abtar with a single word: al-fard, the man left on his own.",
            "bn": "তবে শব্দটি বংশধারার চেয়ে দূরে গিয়েছে, কুরতুবীর উদাহরণগুলো তা দেখায়। যিয়াদের এক খুতবার নাম হয়েছিল আল-বাতরা, লেজকাটা খুতবা। কারণ তাতে তিনি আল্লাহর মহিমা বর্ণনা করেননি, নবী ﷺ-এর উপর দরুদও পড়েননি। ইবনুস সিক্কীত দুটি জিনিসকে বলেছেন দুই আবতার: গাধা আর গোলাম। কারণ, তাঁর ভাষায়, দুটির কাছ থেকেই কল্যাণ আসে কম। যে লোক আত্মীয়তার বাঁধন কাটে, তাকে বলা হয় উবাতির। আর ইবন কাসীর জানান, ইকরিমা আল-আবতারের অর্থ করেছেন এক শব্দে: আল-ফারদ, একা পড়ে থাকা লোক।"
          }
        ]
      },
      {
        "h": {
          "en": "Least, Lowest, Remembered by None",
          "bn": "তুচ্ছ, হীন, বিস্মৃত"
        },
        "p": [
          {
            "en": "The commentators then say what the word means in this verse. At-Tabari: the least, the most abased, whose last remnant is cut off, who has no posterity. Al-Baghawi gives the first three without the clause on posterity, and Ibn Kathir has the least, the most abased, whose remembrance is cut off. Qatada, in at-Tabari, calls the abtar paltry, slight and abased. Al-Qurtubi has: he whose remembrance is cut off from the good of this world and the next.",
            "bn": "এরপর তাফসীরকারেরা বলেন, এই আয়াতে শব্দটির মানে কী। তাবারী: সবচেয়ে তুচ্ছ, সবচেয়ে লাঞ্ছিত, যার শেষ চিহ্নটুকুও কাটা পড়েছে, যার কোনো উত্তরসূরি নেই। বাগাভী প্রথম তিনটিই বলেন, উত্তরসূরির কথাটা বাদ দিয়ে। ইবন কাসীর বলেন: সবচেয়ে তুচ্ছ, সবচেয়ে লাঞ্ছিত, যার স্মরণ মুছে গেছে। তাবারীর বর্ণনায় কাতাদা আবতারকে বলেন নগণ্য, ক্ষুদ্র, হীন। কুরতুবীর ভাষায় আবতার সে, যার নাম দুনিয়া ও আখিরাতের কল্যাণ থেকে কাটা পড়েছে।"
          },
          {
            "en": "The Muyassar and as-Sa'di move the weight from family to good. The Muyassar: he whose trace is cut off, severed from every good. As-Sa'di: cut off from every good, cut off in deed, cut off in remembrance. Ibn Kathir names the shift outright. Those who said it, he writes, imagined in their ignorance that when his sons died his remembrance would be cut off. Far from it: Allah kept his remembrance before every witness and made his law binding on the servants until the Day of Gathering.",
            "bn": "মুয়াসসার আর সা'দী ভারটা পরিবার থেকে সরিয়ে আনেন কল্যাণের দিকে। মুয়াসসার: যার চিহ্ন মুছে গেছে, যে সব কল্যাণ থেকে বিচ্ছিন্ন। সা'দী: সব কল্যাণ থেকে কাটা, আমলেও কাটা, স্মরণেও কাটা। ইবন কাসীর এই মোড় ঘোরানোটা সরাসরি বলে দেন। তিনি লেখেন, যারা কথাটা বলেছিল, তারা অজ্ঞতায় ভেবেছিল, তাঁর ছেলেরা মারা গেলে তাঁর স্মরণও মুছে যাবে। কখনোই নয়। আল্লাহ তাঁর স্মরণ সবার চোখের সামনে টিকিয়ে রেখেছেন। আর তাঁর শরীয়ত বান্দাদের উপর বাধ্যতামূলক করেছেন হাশরের দিন পর্যন্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hater by His Own Word",
          "bn": "নিজের মুখেই বিদ্বেষী"
        },
        "p": [
          {
            "en": "Who did the verse first mean? At-Tabari says the people of interpretation differed, and lists them. His first group name al-'As ibn Wa'il as-Sahmi: Ibn 'Abbas in one chain, Sa'id ibn Jubayr in two, Mujahid, and Qatada. Al-Qurtubi names al-'As at once, and Ma'arif al-Qur'an says most narratives identify him. Ibn Kathir and al-Baghawi add, from Muhammad ibn Ishaq on the authority of Yazid ibn Ruman, that whenever the Messenger ﷺ was mentioned, al-'As would say: leave him, he is a man cut off with no descendant; when he dies, his remembrance ends.",
            "bn": "আয়াতটি প্রথমে কাকে উদ্দেশ করেছিল? তাবারী বলেন, তাফসীরকারেরা এতে মতভেদ করেছেন, তারপর মতগুলো সাজান। প্রথম দলের বর্ণনায় নাম আসে আস ইবন ওয়াইল সাহমীর: একটি সনদে ইবন আব্বাস (রাঃ), দুটি সনদে সাঈদ ইবন জুবাইর, মুজাহিদ ও কাতাদা। কুরতুবী শুরুতেই আসের নাম বলেন। মাআরিফুল কুরআন বলে, বেশির ভাগ বর্ণনা তাকেই চিহ্নিত করে। ইবন কাসীর ও বাগাভী আরও আনেন মুহাম্মাদ ইবন ইসহাক থেকে, তিনি ইয়াযীদ ইবন রূমান থেকে। রাসূল ﷺ-এর কথা উঠলেই আস বলত: ওকে ছেড়ে দাও, সে তো শিকড়কাটা মানুষ, তার কোনো উত্তরসূরি নেই। মরলেই তার নাম মুছে যাবে।"
          },
          {
            "en": "Mujahid and Qatada keep a detail that gives the verse its edge. In Qatada's report al-'As said: I am a hater of Muhammad, and he is abtar, he has no posterity; and Allah said, indeed your hater is the abtar. Mujahid's report carries the same boast, I am a hater of Muhammad. The word shani' in the verse is the word al-'As used of himself. The man who called himself a hater, and called the Prophet ﷺ cut off, receives both words back in a single sentence.",
            "bn": "মুজাহিদ আর কাতাদা এমন এক খুঁটিনাটি ধরে রেখেছেন, যাতে আয়াতের ধার বোঝা যায়। কাতাদার বর্ণনায় আস বলেছিল: আমি মুহাম্মাদের বিদ্বেষী, আর সে আবতার, তার কোনো উত্তরসূরি নেই। তখন আল্লাহ বললেন: নিশ্চয়ই তোমার বিদ্বেষীই আবতার। মুজাহিদের বর্ণনাতেও একই দম্ভ: আমি মুহাম্মাদের বিদ্বেষী। অর্থাৎ আয়াতের শানি শব্দটি আস নিজের সম্পর্কেই ব্যবহার করেছিল। যে নিজেকে বিদ্বেষী বলেছিল আর নবী ﷺ-কে বলেছিল শিকড়কাটা, দুটো শব্দই এক বাক্যে তার দিকে ফিরে এল।"
          },
          {
            "en": "Al-Baghawi tells the scene. The Prophet ﷺ was leaving the mosque as al-'As was entering; they met at the gate of Banu Sahm and talked, while leading men of Quraysh sat in the mosque. When al-'As came in, they asked whom he had been talking to, and he said: that abtar. Al-Qurtubi gives a shorter version of the same exchange. Both note that a son of the Prophet ﷺ by Khadija had died before this, and al-Qurtubi names him: 'Abd Allah.",
            "bn": "বাগাভী দৃশ্যটা বর্ণনা করেন। নবী ﷺ মসজিদ থেকে বের হচ্ছিলেন, আস তখন ঢুকছিল। বনু সাহমের দরজার কাছে দুজনের দেখা হলো, কথা হলো। কুরাইশের কয়েকজন নেতা তখন মসজিদে বসা। আস ভেতরে এলে তারা জানতে চাইল, কার সঙ্গে কথা বলছিলে? সে বলল: ওই আবতারের সঙ্গে। কুরতুবী একই কথোপকথন আরও সংক্ষেপে দেন। দুজনেই উল্লেখ করেন, এর আগে খাদিজা (রাঃ)-এর গর্ভে জন্ম নেওয়া নবী ﷺ-এর এক পুত্র মারা গিয়েছিলেন। কুরতুবী তাঁর নামও বলেন: আবদুল্লাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Other Names, Other Sons",
          "bn": "অন্য নাম, অন্য পুত্র"
        },
        "p": [
          {
            "en": "Other reports name other men. Shamir ibn 'Atiyya, in at-Tabari, says 'Uqba ibn Abi Mu'ayt used to say that no son would survive the Prophet ﷺ and that he was abtar, and that Allah revealed these verses about him; Ibn Kathir and al-Qurtubi record the same name from Shamir. Ibn Kathir reports from 'Ata' that the verse concerned Abu Lahab: when a son of the Messenger ﷺ died, Abu Lahab went to the idolaters and said, Muhammad has been cut off tonight.",
            "bn": "অন্য বর্ণনায় আসে অন্য নাম। তাবারীর বর্ণনায় শামির ইবন আতিয়্যা বলেন, উকবা ইবন আবী মুআইত বলত, নবী ﷺ-এর কোনো ছেলে বেঁচে থাকবে না, তিনি আবতার। তখন আল্লাহ তার সম্পর্কে এ আয়াতগুলো নাজিল করেন। ইবন কাসীর ও কুরতুবীও শামির থেকে একই নাম আনেন। ইবন কাসীর আতা থেকে বর্ণনা করেন, আয়াতটি আবু লাহাবকে নিয়ে। রাসূল ﷺ-এর এক পুত্র মারা গেলে আবু লাহাব মুশরিকদের কাছে গিয়ে বলেছিল: আজ রাতে মুহাম্মাদের শিকড় কাটা পড়ল।"
          },
          {
            "en": "Al-Qurtubi gives a report from 'Ikrima from Ibn 'Abbas: in the Jahiliyya, when a man's son died, people said that he had been cut off. When Ibrahim, the Prophet's ﷺ son, died, Abu Jahl went out to his companions and said: Muhammad has been cut off. On this report, al-Qurtubi says, the verse means Abu Jahl. Ibn Kathir also relates from Ibn 'Abbas, briefly and without the story, that it came down about Abu Jahl.",
            "bn": "কুরতুবী ইকরিমার সূত্রে ইবন আব্বাস (রাঃ) থেকে এক বর্ণনা আনেন। জাহিলিয়াতের যুগে কারও ছেলে মারা গেলে লোকে বলত, অমুকের শিকড় কাটা পড়েছে। নবী ﷺ-এর পুত্র ইবরাহীম মারা গেলে আবু জাহল তার সঙ্গীদের কাছে গিয়ে বলল: মুহাম্মাদের শিকড় কাটা পড়েছে। কুরতুবী বলেন, এ বর্ণনা অনুযায়ী আয়াতের উদ্দেশ্য আবু জাহল। ইবন কাসীরও ইবন আব্বাস (রাঃ) থেকে সংক্ষেপে জানান, ঘটনার বিবরণ ছাড়া, যে আয়াতটি আবু জাহলকে নিয়ে নাজিল হয়েছে।"
          },
          {
            "en": "The reports differ, too, over which son had died. Al-Baghawi and al-Qurtubi speak of a son by Khadija, whom al-Qurtubi calls 'Abd Allah; the Abu Jahl report names Ibrahim. As-Suddi and Ibn Zayd, in al-Qurtubi, speak of al-Qasim dying in Makka and Ibrahim in Madina, after which Quraysh said Muhammad was cut off, with no one to carry on his cause. In at-Tabari, Ibn Zayd names no one and says only that 'the man' said it. These accounts are set side by side here, not reconciled.",
            "bn": "কোন পুত্রের মৃত্যুর পর কথাটা উঠেছিল, তা নিয়েও বর্ণনা ভিন্ন। বাগাভী ও কুরতুবী বলেন খাদিজা (রাঃ)-এর গর্ভের এক পুত্রের কথা, কুরতুবী যাঁর নাম বলেন আবদুল্লাহ। আবু জাহলের বর্ণনায় নাম ইবরাহীম। কুরতুবীতে সুদ্দী ও ইবন যায়দ বলেন, মক্কায় কাসিম আর মদীনায় ইবরাহীম মারা যাওয়ার পর কুরাইশ বলেছিল, মুহাম্মাদের শিকড় কাটা পড়েছে, তাঁর কাজ এগিয়ে নেওয়ার কেউ রইল না। তাবারীতে ইবন যায়দ কারও নাম নেন না, শুধু বলেন 'লোকটি' কথাটা বলত। বর্ণনাগুলো এখানে পাশাপাশি রাখা হলো, মেলানোর চেষ্টা করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Cut Off From His People",
          "bn": "গোত্র থেকে বিচ্ছিন্ন বলে খোঁটা"
        },
        "p": [
          {
            "en": "A third line of reports turns from family to tribe. In at-Tabari, 'Ikrima says that when Ka'b ibn al-Ashraf came to Makka, its people asked him: are we better, or this sunbur cut off from his people? We are the people of the pilgrimage, and the place where the camels are sacrificed is with us. He said: you are better. Allah then revealed 4:51 about Ka'b, and about those who had said what they said to the Prophet ﷺ He revealed 108:3.",
            "bn": "তৃতীয় এক ধারার বর্ণনা পরিবার ছেড়ে গোত্রের দিকে যায়। তাবারীর বর্ণনায় ইকরিমা বলেন, কা'ব ইবনুল আশরাফ মক্কায় এলে সেখানকার লোকেরা তাকে জিজ্ঞেস করল: আমরা ভালো, নাকি নিজের গোত্র থেকে ছিটকে পড়া এই সুনবূর? আমরা তো হজের লোক, উট কুরবানীর জায়গা আমাদের কাছে। সে বলল: তোমরাই ভালো। তখন আল্লাহ কা'বের ব্যাপারে নাজিল করেন ৪:৫১। আর যারা নবী ﷺ-কে ওসব কথা বলেছিল, তাদের ব্যাপারে নাজিল করেন ১০৮:৩।"
          },
          {
            "en": "The same story comes through 'Ikrima from Ibn 'Abbas, in at-Tabari and in al-Bazzar, whom Ibn Kathir quotes; there Quraysh add that the Prophet ﷺ claims to be better than them. Ibn Kathir says of al-Bazzar's report that its chain is sahih, and that judgement is Ibn Kathir's. The sources part on the target. Ibn Kathir, from Ibn 'Abbas and 'Ikrima, says the verse came down about Ka'b and a group of Quraysh; al-Baghawi and al-Qurtubi keep 4:51 for Ka'b and 108:3 for Quraysh.",
            "bn": "একই কাহিনি ইকরিমার সূত্রে ইবন আব্বাস (রাঃ) থেকেও এসেছে, তাবারীতে, আর বাযযারে, যাঁকে ইবন কাসীর উদ্ধৃত করেন। সেখানে কুরাইশ আরও বলে, লোকটা দাবি করে সে আমাদের চেয়ে ভালো। বাযযারের বর্ণনা সম্পর্কে ইবন কাসীর বলেন, এর সনদ সহীহ। এ রায় ইবন কাসীরের নিজের। আয়াতের নিশানা কে, এখানে সূত্রগুলো আলাদা হয়ে যায়। ইবন কাসীর ইবন আব্বাস (রাঃ) ও ইকরিমা থেকে বলেন, আয়াতটি নাজিল হয়েছে কা'ব আর কুরাইশের একদল লোককে নিয়ে। বাগাভী ও কুরতুবী ৪:৫১ রাখেন কা'বের জন্য, আর ১০৮:৩ কুরাইশের জন্য।"
          },
          {
            "en": "What is a sunbur? Al-Qurtubi, again from al-Jawhari, gives several senses: a palm left standing alone, its base thinning and peeling; a lone man with no son and no brother; the spout of a water basin, which he relays from Abu 'Ubayd. 'Ikrima, in at-Tabari, gives one more occasion: when revelation came to the Prophet ﷺ, Quraysh said, Muhammad is cut off from us. Al-Qurtubi has it from 'Ikrima and Shahr ibn Hawshab: when he called them to faith, they said he had broken away from them. 'Ikrima adds: the one who charged you with being cut off is himself the abtar.",
            "bn": "সুনবূর কী? কুরতুবী আবারও জাওহারী থেকে কয়েকটি অর্থ দেন। যে খেজুর গাছ একা দাঁড়িয়ে থাকে, যার গোড়া সরু হয়ে ছাল উঠে যায়। এমন একা মানুষ, যার ছেলে নেই, ভাইও নেই। আবু উবাইদ থেকে আরেক অর্থ: হাউজের পানি বেরোনোর নল। তাবারীতে ইকরিমা আরও একটি প্রেক্ষাপট দেন। নবী ﷺ-এর কাছে ওহী আসার পর কুরাইশ বলেছিল, মুহাম্মাদ আমাদের থেকে কাটা পড়েছে। কুরতুবী ইকরিমা ও শাহর ইবন হাওশাব থেকে একই কথা আনেন: তিনি ঈমানের দাওয়াত দিলে তারা বলেছিল, সে আমাদের ছেড়ে আলাদা হয়ে গেছে। ইকরিমা যোগ করেন: যে তোমাকে শিকড়কাটা বলে খোঁটা দিয়েছে, আবতার সে নিজেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Hater, Whoever He Was",
          "bn": "বিদ্বেষী যে-ই হোক"
        },
        "p": [
          {
            "en": "At-Tabari then weighs the lists. The most correct thing to say, in his judgement, is that Allah told that whoever hates His Messenger ﷺ is the least, the most abased, whose posterity is cut off; that is the description of every person who hated him, even if the verse came down about one particular man. Ibn Kathir, after his own list, says the same in a sentence: this covers everyone who bears that description, among those named and others. Neither uses this ruling to choose among the names.",
            "bn": "এরপর তাবারী বর্ণনাগুলো মেপে দেখেন। তাঁর মতে সবচেয়ে সঠিক কথা হলো: আল্লাহ জানিয়েছেন, যে তাঁর রাসূল ﷺ-কে ঘৃণা করে, সে-ই সবচেয়ে তুচ্ছ, সবচেয়ে লাঞ্ছিত, তার উত্তরসূরির ধারা কাটা। যে কেউ তাঁকে ঘৃণা করেছে, তার বেলায় এ-ই বর্ণনা, আয়াতটি কোনো নির্দিষ্ট একজনকে নিয়ে নাজিল হয়ে থাকলেও। ইবন কাসীর নিজের তালিকার শেষে এক বাক্যে একই কথা বলেন: যার মধ্যেই এ বৈশিষ্ট্য আছে, এ আয়াত তাকেই শামিল করে, উল্লিখিতরা হোক বা অন্য কেউ। এ রায় দিয়ে দুজনের কেউই নামগুলোর মধ্যে বাছাই করেন না।"
          },
          {
            "en": "As-Sa'di sets the other half of the picture beside it. As for Muhammad ﷺ, he writes, he is the one truly complete, with the completeness possible for a created being: raised remembrance, many helpers and many followers. Ma'arif al-Qur'an reads the surah's first verse into its last. The kawthar, the abundant good, includes a multitude of children, it says, and a prophet is the spiritual father of his whole Ummah, so the Prophet ﷺ will have more spiritual children than the communities of any earlier prophet.",
            "bn": "সা'দী ছবির অন্য অর্ধেকটা পাশে বসিয়ে দেন। তিনি লেখেন, আর মুহাম্মাদ ﷺ, তিনিই প্রকৃত পূর্ণ মানুষ। একজন সৃষ্টির পক্ষে যতটা পূর্ণতা সম্ভব, তা তাঁর আছে: উঁচু করা স্মরণ, অসংখ্য সাহায্যকারী, অগণিত অনুসারী। মাআরিফুল কুরআন সূরার প্রথম আয়াতকে শেষ আয়াতের সঙ্গে মিলিয়ে পড়ে। তার কথায়, কাওসার মানে অফুরন্ত কল্যাণ, তার মধ্যে বহু সন্তানও আছে। আর নবী তাঁর গোটা উম্মতের আত্মিক পিতা। তাই আগের নবীদের উম্মতের তুলনায় নবী ﷺ-এর আত্মিক সন্তান হবে সবচেয়ে বেশি।"
          },
          {
            "en": "Ma'arif adds a note on what became of the names. His name, it says, is recited with Allah's name five times a day from the minarets, while those who expected him to be forgotten are remembered only because the verses about them needed explaining. It closes with 59:2: so take warning, O people of insight. No sound hadith on the wording of this verse appears in the commentaries read for it. The occasion reports above are reports from early authorities, not sayings of the Prophet ﷺ, and the narrations on the surah's revelation are given under 108:1.",
            "bn": "নামগুলোর পরিণতি নিয়ে মাআরিফ আরও একটি কথা যোগ করে। তার ভাষায়, মিনার থেকে দিনে পাঁচবার আল্লাহর নামের সঙ্গে তাঁর নাম উচ্চারিত হয়। আর যারা ভেবেছিল তিনি হারিয়ে যাবেন, তাদের কথা মনে রাখা হয় শুধু এজন্য যে তাদের নিয়ে নাজিল হওয়া আয়াতগুলোর ব্যাখ্যা দরকার ছিল। শেষে মাআরিফ আনে ৫৯:২: অতএব হে চক্ষুষ্মানেরা, শিক্ষা নাও। এ আয়াতের শব্দ নিয়ে কোনো সহীহ হাদীস এখানে পড়া তাফসীরগুলোতে নেই। উপরের প্রেক্ষাপটের বর্ণনাগুলো প্রথম যুগের আলেমদের বর্ণনা, নবী ﷺ-এর বাণী নয়। সূরা নাজিলের বর্ণনাগুলো আছে ১০৮:১ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Named Men, No Living Target",
          "bn": "নির্দিষ্ট মানুষ, আজকের কেউ নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The reports name particular men who opposed the Prophet ﷺ in his lifetime: leaders of Quraysh, and Ka'b ibn al-Ashraf, whom the reports call the lord of the people of Madina. The verse describes what it describes, Allah's verdict on those who hated His Messenger, and at-Tabari and Ibn Kathir read it as covering whoever shares that hatred. It licenses nothing against any living person or community, and it gives no reader the standing to declare a particular person cut off.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। বর্ণনাগুলো নাম নেয় এমন কিছু নির্দিষ্ট মানুষের, যারা নবী ﷺ-এর জীবদ্দশায় তাঁর বিরোধিতা করেছিল: কুরাইশের নেতারা, আর কা'ব ইবনুল আশরাফ, বর্ণনায় যাকে মদীনাবাসীর সর্দার বলা হয়েছে। আয়াত যা বলে তা-ই বলে: আল্লাহর রাসূলকে যারা ঘৃণা করেছিল, তাদের ব্যাপারে আল্লাহর রায়। তাবারী ও ইবন কাসীর একে পড়েন সেই ঘৃণা যার মধ্যেই থাকুক, তার উপর প্রযোজ্য হিসেবে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে আয়াতটি কোনো কিছুর অনুমতি দেয় না। নির্দিষ্ট কাউকে শিকড়কাটা ঘোষণা করার অধিকারও কোনো পাঠককে দেয় না।"
          },
          {
            "en": "What the verse leaves the reader is a measure. Those who mocked counted continuance in sons, and by that count they thought him finished. The verse counts by another reckoning: whoever hates him and what he brought is the one cut off, from good, from remembrance, from what lasts. Read in order, the surah moves from a gift, to worship, to this verdict. The Prophet ﷺ is told in 108:2 to pray to his Lord and sacrifice, and the reckoning with the one who hates him is spoken by Allah.",
            "bn": "আয়াতটি পাঠকের হাতে একটা মাপকাঠি রেখে যায়। যারা ঠাট্টা করেছিল, তারা টিকে থাকা মাপত ছেলেসন্তান দিয়ে। সেই হিসাবে তারা ভেবেছিল, তাঁর দিন শেষ। আয়াত হিসাব করে অন্যভাবে: যে তাঁকে আর তাঁর আনা সত্যকে ঘৃণা করে, কাটা পড়েছে সে-ই। কল্যাণ থেকে, স্মরণ থেকে, যা টেকে তা থেকে। সূরাটি পরপর পড়লে দেখা যায়, আগে দান, তারপর ইবাদত, শেষে এই রায়। ১০৮:২ আয়াতে নবী ﷺ-কে বলা হয়েছে রবের জন্য নামাজ পড়তে আর কুরবানী করতে। আর তাঁর বিদ্বেষীর হিসাব নেওয়ার কথা বলেছেন আল্লাহ নিজে।"
          }
        ]
      }
    ]
  }
});
