/**
 * Tadabbur long-form articles — surah 46.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "46:2": {
    "sections": [
      {
        "h": {
          "en": "Heard Twice Already",
          "bn": "আগেও দুবার শোনা"
        },
        "p": [
          {
            "en": "Surat al-Ahqaf opens with the letters Ha Mim and then six Arabic words: tanzilu-l-kitabi mina-llahi-l-'azizi-l-hakim, the sending down of the Book is from Allah, the Mighty, the Wise. The letters open every surah from 40 to 46, and they are discussed at 42:1, 43:1 and 44:1. The sentence after them is not new either. Word for word, it opened az-Zumar at 39:1 and al-Jathiyah at 45:2, the surah just before al-Ahqaf. A reader of the mushaf in order meets it here for the third time.",
            "bn": "সূরা আহকাফ শুরু হয় হা-মীম অক্ষর দুটি দিয়ে, তারপর আরবি ছয়টি শব্দ: তানযীলুল কিতাবি মিনাল্লাহিল আযীযিল হাকীম, কিতাব নাযিল হয়েছে মহাপরাক্রমশালী, প্রজ্ঞাময় আল্লাহর কাছ থেকে। ৪০ থেকে ৪৬ পর্যন্ত প্রতিটি সূরা এই অক্ষর দিয়ে শুরু। এগুলোর আলোচনা আছে ৪২:১, ৪৩:১ ও ৪৪:১ আয়াতে। পরের বাক্যটিও নতুন নয়। হুবহু এই কথা দিয়েই শুরু হয়েছিল সূরা যুমার, ৩৯:১ আয়াতে, আর সূরা জাসিয়া, ৪৫:২ আয়াতে। জাসিয়া এ সূরার ঠিক আগের সূরা। মুসহাফ ক্রমানুসারে পড়লে পাঠক এখানে এসে বাক্যটি শুনছেন তৃতীয়বার।"
          },
          {
            "en": "Ghafir at 40:2 has the same opening words but closes on another name, al-'alim, the Knowing, in place of the Wise. What the sentence means as al-Jathiyah's opening, how al-Qurtubi parses it and what as-Sa'di draws from it there, is set out at 45:2. Al-Qurtubi gives the same two parsings again here, and they are not rehearsed a second time. This article asks a different question: when al-Ahqaf reuses the sentence, what does it build on it in the verses that follow?",
            "bn": "সূরা গাফিরের ৪০:২ আয়াতের শুরুর শব্দগুলো একই, তবে শেষ নামটি আলাদা: প্রজ্ঞাময়ের জায়গায় সেখানে আছে আল-আলীম, সর্বজ্ঞ। জাসিয়ার শুরুতে বাক্যটির অর্থ কী, কুরতুবী তার ব্যাকরণ কীভাবে বিশ্লেষণ করেন, সা'দী সেখানে কী শিক্ষা বের করেন, তা ৪৫:২ আয়াতের আলোচনায় আছে। কুরতুবী এখানেও সেই একই দুই বিশ্লেষণ দিয়েছেন, তাই সেগুলো আর দোহরানো হলো না। এ লেখার প্রশ্ন অন্য। আহকাফ যখন বাক্যটি আবার আনে, তখন পরের আয়াতগুলোতে এর উপর কী গড়ে তোলে?"
          }
        ]
      },
      {
        "h": {
          "en": "Explained Once, Not Again",
          "bn": "একবার বলা, আর নয়"
        },
        "p": [
          {
            "en": "At-Tabari, reaching this verse, writes a single sentence: qad taqaddama bayanuna fi ma'na qawlihi ha mim tanzilu-l-kitab bima aghna 'an i'adatihi fi hadha-l-mawdi'. Our explanation of the meaning of His words Ha Mim, tanzil al-kitab, has already been given, in a way that spares repeating it in this place. Al-Baghawi sets the words of the verse as a heading and adds nothing beneath them. For these two commentators the sentence is already known by the time a reader reaches al-Ahqaf.",
            "bn": "এ আয়াতে এসে তাবারী লেখেন মাত্র একটি বাক্য: কাদ তাকাদ্দামা বায়ানুনা ফী মা'না কাওলিহী হা-মীম তানযীলুল কিতাব। অর্থাৎ হা-মীম, তানযীলুল কিতাব, এ কথার অর্থ আমরা আগেই ব্যাখ্যা করেছি, আর সেই ব্যাখ্যা এতটাই যথেষ্ট যে এখানে আবার বলার দরকার নেই। বাগাভী আয়াতের শব্দগুলো শিরোনাম হিসেবে বসিয়ে দেন, নিচে কিছুই যোগ করেন না। এই দুই তাফসীরকারের কাছে পাঠক আহকাফে পৌঁছানোর আগেই বাক্যটি পরিচিত হয়ে গেছে।"
          },
          {
            "en": "The others say briefly what the sentence reports. Ibn Kathir: yukhbiru ta'ala annahu nazzala-l-kitaba 'ala 'abdihi wa rasulihi Muhammad, the Exalted informs that He sent the Book down upon His servant and messenger Muhammad ﷺ, and he adds a prayer of blessing on him always, until the Day of Judgement. The Muyassar names the Book: hadha-l-qur'anu tanzilun mina-llah, this Qur'an is a sending down from Allah. Al-Qurtubi says it in two words: al-kitabu-l-qur'an, the Book is the Qur'an. They agree on what the Book is and on who received it.",
            "bn": "বাকিরা সংক্ষেপে বলেন বাক্যটি কী খবর দেয়। ইবন কাসীর লেখেন, মহান আল্লাহ জানাচ্ছেন যে তিনি তাঁর বান্দা ও রাসূল মুহাম্মাদ ﷺ-এর উপর কিতাব নাযিল করেছেন। সঙ্গে তিনি দুআ জুড়ে দেন, কিয়ামত পর্যন্ত সবসময় তাঁর উপর আল্লাহর রহমত ও শান্তি বর্ষিত হোক। মুয়াসসার কিতাবটির নাম বলে দেয়: হাযাল কুরআনু তানযীলুম মিনাল্লাহ, এই কুরআন আল্লাহর কাছ থেকে নাযিল। কুরতুবী একই কথা বলেন দুই শব্দে: আল-কিতাবুল কুরআন, কিতাব মানে কুরআন। কিতাব কোনটি আর কে তা পেয়েছেন, এ নিয়ে তাঁরা একমত।"
          }
        ]
      },
      {
        "h": {
          "en": "Might No One Can Reach For",
          "bn": "যে ক্ষমতার নাগাল মেলে না"
        },
        "p": [
          {
            "en": "Ibn Kathir glosses the two names in a single clause: wa wasafa nafsahu bil-'izzati allati la turam, wal-hikmati fil-aqwali wal-af'al. He described Himself with a might that is not to be reached for, and with wisdom in words and in deeds. The verb rama means to seek or aim at; might that la turam is might no one can hope to attain or assail. The English abridgement renders it unimaginable glory, but the Arabic speaks of a might beyond anyone's reach.",
            "bn": "ইবন কাসীর নাম দুটির ব্যাখ্যা দেন এক বাক্যে: ওয়া ওয়াসাফা নাফসাহূ বিল ইযযাতিল্লাতী লা তুরাম, ওয়াল হিকমাতি ফিল আকওয়ালি ওয়াল আফআল। অর্থাৎ তিনি নিজেকে এমন ক্ষমতার গুণে গুণান্বিত করেছেন যার দিকে কেউ হাত বাড়াতে পারে না, আর কথায় ও কাজে প্রজ্ঞার গুণে। রামা ক্রিয়ার অর্থ কিছু চাওয়া বা কিছুর দিকে লক্ষ্য করা। লা তুরাম মানে এমন ক্ষমতা, যা পাওয়ার আশা বা যার উপর আঘাত হানার চেষ্টা কেউ করতে পারে না। ইংরেজি সংক্ষিপ্ত সংস্করণে কথাটির অনুবাদ কল্পনাতীত মহিমা, কিন্তু আরবিতে কথা হচ্ছে সবার নাগালের বাইরের ক্ষমতা নিয়ে।"
          },
          {
            "en": "Al-Qurtubi gives a single word for each name: al-'azizu-l-mani', the Impregnable; al-hakimu fi fi'lihi, Wise in what He does. The Muyassar: al-'azizu-lladhi la yughalab, the Mighty who is not overcome; al-hakimu fi tadbirihi wa sun'ihi, Wise in His ordering of affairs and in His making. The three agree on 'izza: a might no one breaches or defeats. They place the wisdom differently. Ibn Kathir finds it in His words and His deeds, al-Qurtubi in His doing, the Muyassar in His ordering and His making.",
            "bn": "কুরতুবী প্রতিটি নামের জন্য একটি করে শব্দ দেন: আল-আযীয মানে আল-মানী, দুর্ভেদ্য। আল-হাকীম মানে নিজের কাজে প্রজ্ঞাময়। মুয়াসসার বলে, আযীয তিনি, যাঁকে কেউ পরাজিত করতে পারে না। হাকীম তিনি, যিনি তাঁর ব্যবস্থাপনায় ও সৃষ্টিকর্মে প্রজ্ঞাময়। ইযযাহর অর্থে তিনজনই একমত: এমন ক্ষমতা, যা কেউ ভাঙতে বা হারাতে পারে না। কিন্তু প্রজ্ঞার জায়গা তাঁরা দেখান ভিন্ন ভিন্ন। ইবন কাসীরের কাছে তা তাঁর কথায় ও কাজে, কুরতুবীর কাছে তাঁর কাজে, মুয়াসসারের কাছে তাঁর ব্যবস্থাপনায় ও সৃষ্টিকর্মে।"
          },
          {
            "en": "The difference is small, but it touches a verse about a Book. On Ibn Kathir's wording, the wisdom named in 46:2 covers the speech being sent down as well as the world being run. On the Muyassar's, it points to tadbir and sun', the ordering and the making, and the very next verse is about making: the heavens and the earth created with truth. The texts do not argue the point. Each wording opens onto a different part of the passage, and the reader can hold both.",
            "bn": "পার্থক্যটা ছোট, তবে আয়াতটি যেহেতু একটি কিতাব নিয়ে, তাই তা গুরুত্ব পায়। ইবন কাসীরের ভাষায়, ৪৬:২ আয়াতে যে প্রজ্ঞার কথা, তা নাযিল হওয়া কালামকেও ছোঁয়, জগতের পরিচালনাকেও। মুয়াসসারের ভাষায় তা ইশারা করে তাদবীর আর সুন, অর্থাৎ ব্যবস্থাপনা আর সৃষ্টিকর্মের দিকে। আর ঠিক পরের আয়াতই সৃষ্টি নিয়ে: আকাশ ও পৃথিবী বানানো হয়েছে যথাযথ উদ্দেশ্যে। এ নিয়ে তাফসীরগুলোতে কোনো বিতর্ক নেই। প্রতিটি ভাষ্য অংশটির একেকটি দিক খুলে দেয়, আর পাঠক দুটিই ধরে রাখতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Light, Pondering, Then Treasure",
          "bn": "আলো, ভাবনা, তারপর গুপ্তধন"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse first as praise: hadha thana'un minhu ta'ala 'ala kitabihi-l-'azizi wa ta'zimun lahu, this is praise from the Exalted for His mighty Book, and a magnifying of it. He calls the Book itself al-'aziz, the word the verse uses of Allah. Then he names what lies folded inside the praise: wa fi dimni dhalika irshadu-l-'ibad, and within that is guidance for the servants. The guidance, in his sentence, is towards three things, and their order is worth reading slowly.",
            "bn": "সা'দী আয়াতটিকে প্রথমে পড়েন প্রশংসা হিসেবে: হাযা সানাউন মিনহু তাআলা আলা কিতাবিহিল আযীয ওয়া তা'যীমুন লাহু। অর্থাৎ এ হলো মহান আল্লাহর পক্ষ থেকে তাঁর মহিমান্বিত কিতাবের প্রশংসা আর তার মর্যাদার ঘোষণা। লক্ষ করার মতো, কিতাবকে তিনি নিজেই আযীয বলছেন, অথচ আয়াতে শব্দটি এসেছে আল্লাহর গুণ হিসেবে। এরপর তিনি বলেন প্রশংসার ভাঁজে কী লুকানো আছে: ওয়া ফী দিমনি যালিকা ইরশাদুল ইবাদ, এর ভেতরেই আছে বান্দাদের জন্য পথনির্দেশ। তাঁর বাক্যে সেই নির্দেশ তিনটি জিনিসের দিকে, আর সেগুলোর ক্রমটা ধীরে পড়ার মতো।"
          },
          {
            "en": "The first is al-ihtida'u bi-nurihi, to be guided by its light. The second is al-iqbalu 'ala tadabburi ayatihi, to turn towards pondering its verses. The third is istikhraju kunuzihi, drawing out its treasures. In that order the list moves from receiving to labour. Light reaches open eyes. Pondering asks the reader to turn and face the text. A treasure has to be dug out. Tadabbur, the word that names this whole module, is as-Sa'di's word for the middle step.",
            "bn": "প্রথমটি আল-ইহতিদাউ বিনূরিহী, এর আলোয় পথ পাওয়া। দ্বিতীয়টি আল-ইকবালু আলা তাদাব্বুরি আয়াতিহী, এর আয়াতগুলো নিয়ে গভীর ভাবনার দিকে এগিয়ে আসা। তৃতীয়টি ইসতিখরাজু কুনূযিহী, এর গুপ্তধন বের করে আনা। এই ক্রমে তালিকাটা গ্রহণ থেকে পরিশ্রমের দিকে এগোয়। খোলা চোখে আলো এমনিই পৌঁছায়। ভাবনার জন্য পাঠককে লেখার দিকে ফিরে মুখোমুখি বসতে হয়। আর গুপ্তধন খুঁড়ে তুলতে হয়। এই পুরো বিভাগের নাম যে তাদাব্বুর, সা'দীর তালিকায় সেটি মাঝের ধাপের নাম।"
          },
          {
            "en": "As-Sa'di does not say here how the treasures are drawn out, and no method is supplied on his behalf. What his sentence does settle is that, in his reading, praise of the Book is not complete when the Book has been admired. The praise carries an invitation, and the invitation is to work. A Book from the Mighty, the Wise that is only ever skimmed has been honoured with the tongue and left, in the sense that matters, unopened.",
            "bn": "গুপ্তধন কীভাবে বের করতে হয়, সা'দী এখানে তা বলেননি, আর তাঁর নামে কোনো পদ্ধতি এখানে জুড়ে দেওয়া হচ্ছে না। তবে তাঁর বাক্য একটা কথা পরিষ্কার করে দেয়। তাঁর পাঠে কিতাবের প্রশংসা কেবল মুগ্ধ হলেই শেষ হয় না। প্রশংসার ভেতরে একটা ডাক আছে, আর সেই ডাক কাজের দিকে। মহাপরাক্রমশালী, প্রজ্ঞাময় আল্লাহর পাঠানো কিতাব যদি কেবল উপর দিয়ে পড়া হয়, তবে মুখে তার সম্মান দেওয়া হলো ঠিকই, কিন্তু আসল অর্থে কিতাবটি খোলাই হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Command Set Beside Creation",
          "bn": "সৃষ্টির পাশে হুকুম"
        },
        "p": [
          {
            "en": "As-Sa'di then explains why 46:3 follows. Lamma bayyana inzala kitabihi-l-mutadammini lil-amri wan-nahy, dhakara khalqahu-s-samawati wal-ard: having made clear the sending down of His Book, which contains command and prohibition, He mentioned His creating of the heavens and the earth. Fa-jama'a bayna-l-khalqi wal-amr, so He joined creation and command. What the creation verse itself says, and what the commentators make of its truth and its named term, is studied at 46:3. What concerns 46:2 is the pairing.",
            "bn": "এরপর সা'দী ব্যাখ্যা করেন, ৪৬:৩ আয়াত কেন এর পরেই এল। তিনি লেখেন: আদেশ ও নিষেধ ধারণ করা কিতাব নাযিলের কথা স্পষ্ট করার পর আল্লাহ উল্লেখ করলেন আকাশ ও পৃথিবী সৃষ্টির কথা। ফাজামাআ বাইনাল খালকি ওয়াল আমর, এভাবে তিনি সৃষ্টি ও হুকুমকে এক জায়গায় আনলেন। সৃষ্টির আয়াতটি নিজে কী বলে, আর তার যথাযথ উদ্দেশ্য ও নির্ধারিত মেয়াদ নিয়ে তাফসীরকারেরা কী বলেন, তার আলোচনা ৪৬:৩ আয়াতে। ৪৬:২ আয়াতের জন্য প্রাসঙ্গিক হলো এই জোড়াটুকু।"
          },
          {
            "en": "To support the pairing, as-Sa'di quotes three passages. The first is from 7:54: ala lahu-l-khalqu wal-amr, His are the creation and the command. The second is 65:12: Allah created seven heavens and of the earth their like, and the command descends among them. The third joins 16:2 and 16:3. He sends down the angels with the Spirit of His command upon whom He wills, to warn that there is no god but He; and then, He created the heavens and the earth with truth.",
            "bn": "এই জোড়ার পক্ষে সা'দী তিনটি অংশ উদ্ধৃত করেন। প্রথমটি ৭:৫৪ থেকে: আলা লাহুল খালকু ওয়াল আমর, জেনে রাখো, সৃষ্টি তাঁর, হুকুমও তাঁর। দ্বিতীয়টি ৬৫:১২: আল্লাহ সাতটি আসমান বানিয়েছেন, আর পৃথিবী থেকেও সেগুলোর মতো, আর এগুলোর মাঝে তাঁর হুকুম নেমে আসে। তৃতীয়টিতে তিনি ১৬:২ ও ১৬:৩ একসঙ্গে আনেন। আল্লাহ তাঁর হুকুমে ফেরেশতাদের ওহীসহ পাঠান যার কাছে চান, এই বার্তা দিয়ে যে সতর্ক করো, তিনি ছাড়া কোনো ইলাহ নেই। আর তার ঠিক পরেই: তিনি আকাশ ও পৃথিবী সৃষ্টি করেছেন যথাযথ উদ্দেশ্যে।"
          },
          {
            "en": "In each passage, sending down and making sit side by side, as 46:2 and 46:3 do. A reader can take one plain thought from the pattern without putting it in as-Sa'di's mouth. The Book does not come to the world as a stranger. The One whose command it carries is the One who made the people it addresses and the ground they stand on. A command from that source is not an outside demand laid on a world that belongs to someone else.",
            "bn": "প্রতিটি অংশেই নাযিল করা আর সৃষ্টি করা পাশাপাশি বসে আছে, যেমন বসে আছে ৪৬:২ ও ৪৬:৩ আয়াত। এই ধরন থেকে পাঠক একটি সোজা কথা নিতে পারেন, সা'দীর মুখে না বসিয়েই। কিতাব এ জগতে অচেনা কেউ হয়ে আসে না। যাঁর হুকুম এ কিতাব বয়ে আনে, তিনিই বানিয়েছেন সেই মানুষদের, যাদের উদ্দেশে কিতাবের কথা, আর বানিয়েছেন যে মাটিতে তারা দাঁড়িয়ে আছে। এমন উৎস থেকে আসা হুকুম বাইরের কোনো দাবি নয়, যা অন্য কারও মালিকানার জগতের উপর চাপিয়ে দেওয়া হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Passage, Not a Residence",
          "bn": "পথ, থাকার ঘর নয়"
        },
        "p": [
          {
            "en": "As-Sa'di carries the pairing into a short account of the human situation. Allah, he writes, is the One who created al-mukallafin, those held to account, and created their dwellings, and made what is in the heavens and the earth subservient to them. Then He sent them His messengers, sent down His books upon them, commanded them and forbade them. The order runs from making, to provision, to revelation, and the Book of 46:2 arrives at the last step.",
            "bn": "সা'দী এই জোড়াকে টেনে নিয়ে যান মানুষের অবস্থার একটি সংক্ষিপ্ত বিবরণে। তিনি লেখেন, আল্লাহই সৃষ্টি করেছেন মুকাল্লাফদের, অর্থাৎ যাদের উপর দায়িত্ব অর্পিত, আর সৃষ্টি করেছেন তাদের বাসস্থান। আকাশ ও পৃথিবীতে যা আছে, সবকিছু তাদের কাজে লাগিয়ে দিয়েছেন। তারপর তাদের কাছে রাসূল পাঠিয়েছেন, তাদের উপর কিতাব নাযিল করেছেন, আদেশ দিয়েছেন, নিষেধ করেছেন। ক্রমটা এরকম: আগে সৃষ্টি, তারপর জীবনের উপকরণ, তারপর ওহী। ৪৬:২ আয়াতের কিতাব আসে শেষ ধাপে।"
          },
          {
            "en": "And He told them, as-Sa'di continues, anna hadhihi-d-dara daru a'malin wa mamarrun lil-'ummal, that this abode is a house of deeds and a passage for those who work, la daru iqamatin la yarhalu 'anha ahluha, not a house of residence whose people never leave it. They will move from it to the abode of residence and settledness, the home of everlasting and permanence. And the deeds they did in this abode they will find rewarded there, kamilan muwaffaran, complete and in full measure.",
            "bn": "সা'দী আরও বলেন, আল্লাহ তাদের জানিয়ে দিয়েছেন: হাযিহিদ দারু দারু আ'মালিন ওয়া মামাররুন লিল উম্মাল। এই ঘর আমলের ঘর, কাজের মানুষদের পার হয়ে যাওয়ার পথ। এমন থাকার ঘর নয়, যার বাসিন্দারা কখনো এখান থেকে চলে যায় না। এখান থেকে তারা যাবে স্থায়ী বসবাসের ঘরে, চিরকাল থাকার ঠিকানায়। আর এই ঘরে তারা যে আমল করেছে, ওখানে তার প্রতিদান পাবে কামিলান মুওয়াফফারান, পুরোপুরি, এক বিন্দুও কম না করে।"
          },
          {
            "en": "Set beside the verse, as-Sa'di's account gives the Book's arrival its setting: it reaches people who are passing through, and tells them so. The news that something has been sent down carries the news that the one reading it is on a road. The surah turns to that road at once. Its next verse speaks of ajalin musamma, a named term set with the creation of the heavens and the earth, and of those who turn away from what they were warned of.",
            "bn": "আয়াতের পাশে রাখলে সা'দীর এই বিবরণ কিতাবের আগমনকে তার প্রেক্ষাপটে বসিয়ে দেয়। কিতাব পৌঁছায় এমন মানুষদের কাছে, যারা পথ চলছে, আর তাদের সে কথাই জানিয়ে দেয়। কিছু একটা নাযিল হয়েছে, এই খবরের সঙ্গেই আসে আরেক খবর: যে পড়ছে, সে পথে আছে। সূরাটি সঙ্গে সঙ্গে সেই পথের দিকে ফেরে। এর পরের আয়াতেই আছে আজালিম মুসাম্মা, নির্ধারিত মেয়াদ, যা আকাশ ও পৃথিবীর সৃষ্টির সঙ্গেই বেঁধে দেওয়া। সেখানে আছে তাদের কথাও, যারা সতর্কবাণী শুনে মুখ ফিরিয়ে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Word Kitab Returns",
          "bn": "কিতাব শব্দ যেখানে ফিরে আসে"
        },
        "p": [
          {
            "en": "Al-Ahqaf does not leave its opening claim alone. The word kitab, book, occurs five times in the surah, in four verses: 46:2, 46:4, 46:12, where it comes twice, and 46:30. In 46:4 the idol-worshippers are challenged: i'tuni bi-kitabin min qabli hadha, bring me a book from before this, or some trace of knowledge. Ibn Kathir's English abridgement, in its comment on 46:1 to 46:6, reads this as a book from among those Allah revealed to the prophets, commanding the worship of idols. The opening named this Book's source; 46:4 asks for theirs, and none comes.",
            "bn": "আহকাফ তার শুরুর দাবিটিকে একা দাঁড় করিয়ে রাখে না। কিতাব শব্দটি এ সূরায় এসেছে পাঁচবার, চারটি আয়াতে: ৪৬:২, ৪৬:৪, ৪৬:১২, যেখানে শব্দটি আছে দুবার, আর ৪৬:৩০। ৪৬:৪ আয়াতে চ্যালেঞ্জটা ঘুরে যায় তাদের দিকে, যারা আল্লাহ ছাড়া অন্যদের ডাকে: ই'তূনী বিকিতাবিম মিন কাবলি হাযা, এর আগের কোনো কিতাব আনো, কিংবা জ্ঞানের কোনো চিহ্ন। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ ৪৬:১ থেকে ৪৬:৬ পর্যন্ত অংশের আলোচনায় একে বোঝায় নবীদের উপর নাযিল হওয়া আল্লাহর কিতাবগুলোর এমন কোনোটি, যা মূর্তিপূজার হুকুম দেয়। শুরুর আয়াত এই কিতাবের উৎসের নাম বলেছে। ৪৬:৪ আয়াত তাদের কিতাবের উৎস জানতে চায়, আর কিছুই আসে না।"
          },
          {
            "en": "Then the charges come. In 46:7, when the clear verses are recited, those who disbelieve say of the truth: this is plain magic. In 46:8: or do they say he invented it? Both answer the opening sentence head-on, since magic and invention are two ways of saying the Book did not come from Allah. In 46:11 the deniers add that, had it been good, the believers would not have reached it before them, and they call it an old falsehood.",
            "bn": "এরপর আসে অভিযোগ। ৪৬:৭ আয়াতে, স্পষ্ট আয়াতগুলো যখন তাদের সামনে পড়া হয়, কাফিররা সত্য সম্পর্কে বলে: এ তো স্পষ্ট জাদু। ৪৬:৮ আয়াতে: নাকি তারা বলে, সে নিজেই এটা বানিয়েছে? দুটি কথাই সরাসরি শুরুর বাক্যের জবাব, কারণ জাদু বলা আর বানানো বলা, দুটোরই মানে হলো কিতাবটি আল্লাহর কাছ থেকে আসেনি। ৪৬:১১ আয়াতে অস্বীকারকারীরা আরও বলে, এটা ভালো হলে মুমিনরা আমাদের আগে সেখানে পৌঁছাতে পারত না। আর তারা একে বলে পুরনো মিথ্যা।"
          },
          {
            "en": "Then the surah gives the Book its lineage. In 46:12: before it was the Book of Musa (AS), a guide and a mercy, and this is a confirming Book in an Arabic tongue. Near the close, in 46:30, a company of jinn tell their people they have heard a Book sent down after Musa (AS), guiding to the truth. The witness of 46:10 and the jinn of 46:29 are treated at those verses. Here the point is simpler: the opening sentence becomes the question the surah argues, and hearers beyond its first audience testify to it.",
            "bn": "এরপর সূরাটি কিতাবের বংশধারা জানিয়ে দেয়। ৪৬:১২ আয়াতে: এর আগে ছিল মূসা (আঃ)-এর কিতাব, পথপ্রদর্শক ও রহমত হিসেবে। আর এ কিতাব তার সত্যায়নকারী, আরবি ভাষায়। সূরার শেষ দিকে, ৪৬:৩০ আয়াতে, জিনদের একটি দল নিজেদের সম্প্রদায়কে জানায়, তারা মূসা (আঃ)-এর পরে নাযিল হওয়া এমন এক কিতাব শুনেছে, যা সত্যের দিকে পথ দেখায়। ৪৬:১০ আয়াতের সাক্ষী আর ৪৬:২৯ আয়াতের জিনদের কথা সেই আয়াতগুলোর আলোচনায় আছে। এখানে কথাটা সহজ। শুরুর বাক্যটি হয়ে ওঠে সেই প্রশ্ন, যা নিয়ে গোটা সূরা যুক্তি দেয়, আর প্রথম শ্রোতাদের বাইরের শ্রোতারাও এর পক্ষে সাক্ষ্য দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "News Heard for the Third Time",
          "bn": "তৃতীয়বার শোনা খবর"
        },
        "p": [
          {
            "en": "Ibn Kathir's English abridgement heads the surah as revealed in Makkah, and on 46:4 it names those addressed by Say as the idolaters who worship others besides Allah. The charges of magic and invention in 46:7 and 46:8 are theirs. The surah describes those people and their answer as the text describes them, and it licenses nothing against any living person or community. None of the commentaries fetched for this verse attaches a hadith or an occasion of revelation to it, and none is supplied here.",
            "bn": "ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ সূরাটিকে মক্কায় নাযিল হওয়া সূরা বলে উল্লেখ করে। ৪৬:৪ আয়াতের আলোচনায় তা বলে, বলো কথাটি যাদের উদ্দেশে, তারা আল্লাহ ছাড়া অন্যদের পূজা করা মুশরিক। ৪৬:৭ ও ৪৬:৮ আয়াতের জাদু আর বানানোর অভিযোগ তাদেরই। সূরাটি সেই লোকদের আর তাদের জবাবের বর্ণনা দেয় ঠিক যেভাবে পাঠে আছে, এর বেশি নয়। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস বা নাযিলের প্রেক্ষাপট যুক্ত করেনি, তাই এখানেও কিছু যোগ করা হয়নি।"
          },
          {
            "en": "What remains is the reader. The sentence was already met at 39:1 and 45:2, and familiar words slide past. As-Sa'di's reading gives it back its weight: the Book is praised so that its reader is guided by its light, ponders it and digs for what it holds, on a passage towards an abode that lasts. A sentence met three times in the mushaf can be heard each time as news, or passed over as a formula. The surah that follows shows what hangs on the difference.",
            "bn": "বাকি থাকেন পাঠক নিজে। বাক্যটি আগেই দেখা হয়েছে ৩৯:১ ও ৪৫:২ আয়াতে, আর চেনা কথা সহজেই কানের পাশ দিয়ে চলে যায়। সা'দীর পাঠ বাক্যটির ভার ফিরিয়ে দেয়। কিতাবের প্রশংসা করা হয়েছে, যাতে পাঠক এর আলোয় পথ পায়, এ নিয়ে ভাবে আর এর ভেতরে যা আছে তা খুঁড়ে বের করে, স্থায়ী ঠিকানার দিকে পথ চলতে চলতে। মুসহাফে তিনবার পাওয়া একটি বাক্য প্রতিবার নতুন খবর হিসেবে শোনা যায়, আবার চেনা বুলি ভেবে পাশ কাটিয়েও যাওয়া যায়। এই পার্থক্যের উপর কী নির্ভর করে, তা দেখায় সূরার বাকি অংশ।"
          }
        ]
      }
    ]
  },
  "46:3": {
    "sections": [
      {
        "h": {
          "en": "From the Page to the Sky",
          "bn": "কিতাবের পাতা থেকে আকাশে"
        },
        "p": [
          {
            "en": "Surat al-Ahqaf opens with Ha Mim and then a sentence about its own source: the revelation of the Book is from Allah, the Exalted in Might, the Wise (46:2). The very next sentence lifts the eyes from the page to the sky. Ma khalaqna as-samawati wal-arda wa ma baynahuma illa bil-haqqi wa ajalin musamma: We did not create the heavens and the earth and what is between them except with truth and a named term. Then the verse names a response: and those who disbelieve are turning away from what they were warned of.",
            "bn": "সূরা আল-আহকাফ শুরু হয় হা-মীম দিয়ে। তারপর আসে কিতাবের উৎস নিয়ে একটি বাক্য: এ কিতাব নাজিল হয়েছে মহা পরাক্রমশালী, প্রজ্ঞাময় আল্লাহর কাছ থেকে (৪৬:২)। ঠিক পরের বাক্যেই দৃষ্টি পাতা ছেড়ে আকাশে ওঠে। মা খালাকনাস সামাওয়াতি ওয়াল আরদা ওয়া মা বাইনাহুমা ইল্লা বিল-হাক্কি ওয়া আজালিম মুসাম্মা: আমি আকাশমণ্ডলী, পৃথিবী আর এ দুয়ের মাঝে যা আছে, তা হক আর এক নির্ধারিত মেয়াদ ছাড়া সৃষ্টি করিনি। আয়াত এরপর একটি প্রতিক্রিয়ার কথা বলে: আর যারা কুফরি করেছে, তাদের যে বিষয়ে সতর্ক করা হয়েছে, তা থেকে তারা মুখ ফিরিয়ে আছে।"
          },
          {
            "en": "Ibn Kathir, in the English abridgement, notes that the surah was revealed in Makkah and reads its opening as a single movement. He heads the passage The Qur'an is a Revelation from Allah and the Universe is His True Creation, and on 46:2 he says Allah describes Himself as possessing ultimate wisdom in His statements and actions. Read that way, the Book stands for what He says and the heavens for what He does, and the verse sets them side by side. The texts consulted here give no occasion of revelation.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ জানায়, সূরাটি মক্কায় নাজিল হয়েছে। সূরার শুরুটা তিনি পড়েন এক টানা ধারায়। অংশটির শিরোনাম তিনি দেন: কুরআন আল্লাহর নাজিল করা, আর বিশ্বজগৎ তাঁর সত্য সৃষ্টি। ৪৬:২ আয়াতে তিনি বলেন, আল্লাহ নিজের পরিচয় দিচ্ছেন এমনভাবে যে তাঁর কথায় ও কাজে রয়েছে চূড়ান্ত প্রজ্ঞা। এভাবে পড়লে কিতাব হলো তাঁর কথা, আকাশ হলো তাঁর কাজ, আর আয়াত দুটোকে পাশাপাশি রাখে। সংগৃহীত তাফসীরগুলোতে নাজিলের কোনো উপলক্ষ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "One Preposition, Two Objects",
          "bn": "এক অব্যয়ে দুই জিনিস"
        },
        "p": [
          {
            "en": "The translation printed with this verse reads in truth and [for] a specified term, and the brackets admit that the word for has been supplied. The Arabic has one preposition doing both jobs. In bil-haqqi wa ajalin, the genitive ending on ajalin shows that it hangs on the same bi as al-haqq. Creation is with truth and with a named term. At-Tabari makes the link plain when he restates the clause as wa illa bi-ajalin, and except with a term.",
            "bn": "এ আয়াতের সঙ্গে ছাপা ইংরেজি অনুবাদে আছে: in truth and [for] a specified term। বন্ধনী নিজেই স্বীকার করে, for শব্দটা বাইরে থেকে যোগ করা। আরবিতে একটিমাত্র অব্যয় দুটি কাজই করছে। বিল-হাক্কি ওয়া আজালিন অংশে আজালিন শব্দের যের-চিহ্ন দেখায়, শব্দটি আল-হাক্কের মতোই একই বি-এর অধীনে। অর্থাৎ সৃষ্টি হয়েছে হক দিয়ে, আবার এক নির্ধারিত মেয়াদ দিয়েও। তাবারী বাক্যটি নতুন করে বলার সময় সংযোগটা স্পষ্ট করে দেন: ওয়া ইল্লা বি-আজালিন, আর এক মেয়াদ ছাড়া নয়।"
          },
          {
            "en": "The glosses on illa bil-haqq are set out at 45:22. What 46:3 adds is the second object. A world made only with truth might, as far as that phrase goes, run on for ever; this one was made with its end already named. Musamma is a passive participle: named, specified. The commentators differ on what the name points to, and that comes below. Here it is enough that the term belongs to the making itself.",
            "bn": "ইল্লা বিল-হাক্ক কথাটির ব্যাখ্যাগুলো ৪৫:২২ আয়াতে আলোচিত। ৪৬:৩ আয়াত নতুন করে আনে দ্বিতীয় জিনিসটি। শুধু ওই শব্দটুকু ধরলে, কেবল হক দিয়ে বানানো জগৎ হয়তো চিরকালই চলতে পারত। কিন্তু এ জগতের শেষটা তার বানানোর সময়েই ঠিক হয়ে আছে। মুসাম্মা কর্মবাচ্য বিশেষণ, মানে নাম-দেওয়া, ঠিক-করে-রাখা। নামটা ঠিক কীসের দিকে ইশারা করে, তা নিয়ে তাফসীরকারদের মতভেদ আছে, সে আলোচনা নিচে আসছে। এখানে এটুকুই যথেষ্ট যে মেয়াদটা সৃষ্টিরই অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Idle, Not Left Neglected",
          "bn": "অনর্থক নয়, অবহেলায় ফেলে রাখা নয়"
        },
        "p": [
          {
            "en": "On the first object the texts speak in several voices. Ibn Kathir says: la 'ala wajhi'l-'abathi wal-batil, not by way of idle play and falsehood. The Muyassar and as-Sa'di share a pair of denials, la 'abathan wa la suda, not in vain and not left neglected. The Muyassar's purpose is that servants know the greatness of their Creator and worship Him alone. As-Sa'di's is that they know that greatness and draw inference to His perfection. Both add that they should know He is able to bring them back after death, and as-Sa'di adds: for recompense.",
            "bn": "প্রথম জিনিসটি নিয়ে তাফসীরগুলো কয়েক রকম কথা বলে। ইবন কাসীর বলেন: লা আলা ওয়াজহিল আবাসি ওয়াল বাতিল, খেলার ছলে নয়, বাতিলভাবেও নয়। মুয়াসসার আর সা'দী দুজনেই একই জোড়া \"না\" বলেন: লা আবাসান ওয়া লা সুদা, অনর্থক নয়, অবহেলায় ফেলে রাখাও নয়। মুয়াসসারের মতে উদ্দেশ্য হলো, বান্দারা তাদের স্রষ্টার মহত্ত্ব চিনবে আর একমাত্র তাঁরই ইবাদত করবে। সা'দীর মতে, তারা সেই মহত্ত্ব চিনবে আর তা থেকে তাঁর পূর্ণতার প্রমাণ নেবে। দুজনেই যোগ করেন, তারা যেন জানে, মৃত্যুর পর তাদের আবার ফিরিয়ে আনতে তিনি সক্ষম। সা'দী আরও বলেন: প্রতিদান দেওয়ার জন্য।"
          },
          {
            "en": "At-Tabari glosses the phrase as illa li-iqamati'l-haqqi wal-'adli fi'l-khalq: only for the establishing of truth and justice among creation. The Muyassar has a near twin, wa li-yuqimu'l-haqqa wal-'adla fima baynahum, and so that they establish truth and justice among themselves. The two are close but not the same. At-Tabari's phrase names no one doing the establishing, while the Muyassar puts the task in the servants' own hands. The difference stands: one reads justice as built into creation, the other as work creation's people are given to do.",
            "bn": "তাবারী কথাটির ব্যাখ্যা দেন এভাবে: ইল্লা লি-ইকামাতিল হাক্কি ওয়াল আদলি ফিল খালক, অর্থাৎ শুধু সৃষ্টির মাঝে হক ও ইনসাফ কায়েমের জন্য। মুয়াসসারের কথাও প্রায় একই: ওয়া লি-য়ুকীমুল হাক্কা ওয়াল আদলা ফীমা বাইনাহুম, আর যাতে তারা নিজেদের মধ্যে হক ও ইনসাফ কায়েম করে। দুটি ব্যাখ্যা কাছাকাছি, তবে এক নয়। তাবারীর বাক্যে কায়েম কে করবে, তার নাম নেই। মুয়াসসার দায়িত্বটা তুলে দেয় বান্দাদের নিজেদের হাতে। পার্থক্যটা থেকেই যায়: এক পাঠে ইনসাফ সৃষ্টির ভেতরেই গাঁথা, অন্য পাঠে তা সৃষ্টির মানুষদের হাতে তুলে দেওয়া কাজ।"
          },
          {
            "en": "Al-Qurtubi gives two readings and does not choose between them. The first is brief and unexpected: illa bil-haqq, ay lil-zawali wal-fana', for passing away and perishing. The second he introduces with wa qila, and it is said: so that I may recompense the doer of good and the doer of evil. For this he cites 53:31: and to Allah belongs whatever is in the heavens and whatever is on the earth, so that He may recompense those who do evil for what they have done and recompense those who do good with the best. His first reading already reaches toward the clause that follows.",
            "bn": "কুরতুবী দুটি ব্যাখ্যা দেন, কোনোটিকে বেছে নেন না। প্রথমটি ছোট, আর অপ্রত্যাশিত: ইল্লা বিল-হাক্ক, আই লিয-যাওয়ালি ওয়াল ফানা, অর্থাৎ বিলীন হওয়া আর ধ্বংস হওয়ার জন্য। দ্বিতীয়টির শুরুতে তিনি বলেন ওয়া কীলা, অর্থাৎ \"বলা হয়\": যাতে আমি সৎকর্মশীল আর অসৎকর্মশীল দুজনকেই প্রতিদান দিই। এর সমর্থনে তিনি ৫৩:৩১ উদ্ধৃত করেন: আকাশমণ্ডলী ও পৃথিবীতে যা কিছু আছে সবই আল্লাহর, যাতে যারা মন্দ করেছে তাদের তিনি কাজ অনুযায়ী প্রতিফল দেন, আর যারা সৎকাজ করেছে তাদের দেন উত্তম প্রতিদান। তাঁর প্রথম ব্যাখ্যাটি আগেভাগেই পরের অংশের দিকে হাত বাড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Term Is Named",
          "bn": "কার মেয়াদ নির্ধারিত"
        },
        "p": [
          {
            "en": "On wa ajalin musamma the texts divide more sharply. Al-Qurtubi says: ya'ni al-qiyamah, fi qawli Ibn 'Abbas wa ghayrihi, it means the Resurrection, in the saying of Ibn Abbas and others, and he adds that it is the term at which the heavens and the earth come to their end. Al-Baghawi says the same without naming Ibn Abbas: it means the Day of Resurrection, the term at which the heavens and the earth end, and he calls the phrase an isharah ila fana'ihima, a pointer to their passing away.",
            "bn": "ওয়া আজালিম মুসাম্মা নিয়ে তাফসীরগুলোর মতভেদ আরও স্পষ্ট। কুরতুবী বলেন: ইয়া'নিল কিয়ামাহ, ফী কাওলি ইবন আব্বাস ওয়া গাইরিহি। অর্থাৎ এর মানে কিয়ামত, ইবন আব্বাস (রাঃ) ও অন্যদের মতে। তিনি যোগ করেন, এ সেই মেয়াদ যেখানে গিয়ে আকাশমণ্ডলী আর পৃথিবী শেষ হয়ে যাবে। বাগাভী ইবন আব্বাসের নাম না নিয়ে একই কথা বলেন: এর মানে কিয়ামতের দিন, সেই মেয়াদ যেখানে আকাশ আর পৃথিবী শেষ হবে। শব্দটিকে তিনি বলেন ইশারাতুন ইলা ফানাইহিমা, অর্থাৎ এ দুটোর বিলীন হওয়ার দিকে ইঙ্গিত।"
          },
          {
            "en": "Al-Qurtubi then gives a second reading, again with wa qila: it is the decreed term of every created thing, al-ajal al-maqdur li-kulli makhluq. On this reading there is an ending for each thing made. At-Tabari's wording sits between the two. He speaks of a term for all of that, known to Him, at which He brings it to nothing when it reaches it, and makes it cease to exist after it had existed by His bringing it into being. He neither names the Day nor divides the term thing by thing.",
            "bn": "এরপর কুরতুবী আবারও ওয়া কীলা দিয়ে দ্বিতীয় একটি ব্যাখ্যা আনেন: আল-আজালুল মাকদূরু লি-কুল্লি মাখলূক, প্রত্যেক সৃষ্টির জন্য নির্ধারিত মেয়াদ। এ পাঠে যা কিছু সৃষ্টি হয়েছে, তার প্রত্যেকটির আলাদা শেষ আছে। তাবারীর ভাষা এ দুইয়ের মাঝামাঝি। তিনি বলেন, এসবের জন্য একটা মেয়াদ আছে, যা আল্লাহ জানেন। সে মেয়াদে পৌঁছালে তিনি এগুলো বিলীন করে দেন। তিনিই অস্তিত্ব দিয়েছিলেন বলে এগুলো ছিল, আর সেই অস্তিত্বের পর তিনিই এগুলোকে অস্তিত্বহীন করেন। তিনি কিয়ামতের দিনের নাম নেন না, আবার মেয়াদকে বস্তু ধরে ধরে ভাগও করেন না।"
          },
          {
            "en": "The rest stress the fixing rather than the identity. Ibn Kathir says: ila muddatin mu'ayyanatin madrubatin la tazidu wa la tanqus, to a set, appointed duration that neither increases nor decreases. As-Sa'di says that the creation of the heavens and the earth, and their remaining, are decreed to a named term. The Muyassar says only: to a term known to Him. So the texts hold two identifications, the Day that ends the heavens and the term of each created thing, while the rest insist only that the term is fixed and known. No position is taken here between them.",
            "bn": "বাকিদের জোর মেয়াদটা কী, তার ওপর নয়; মেয়াদটা যে বাঁধা, তার ওপর। ইবন কাসীর বলেন: ইলা মুদ্দাতিন মু'আইয়ানাতিন মাদরূবাতিন লা তাযীদু ওয়া লা তানকুস। অর্থাৎ এক নির্দিষ্ট, বেঁধে দেওয়া সময় পর্যন্ত, যা বাড়েও না, কমেও না। সা'দী বলেন, আকাশ ও পৃথিবীর সৃষ্টি আর টিকে থাকা দুটোই এক নির্ধারিত মেয়াদ পর্যন্ত বাঁধা। মুয়াসসার শুধু বলে: তাঁর জানা এক মেয়াদ পর্যন্ত। তাহলে মেয়াদটা কী, তা নিয়ে তাফসীরগুলোতে দুটি মত পাওয়া যায়: যেদিন আকাশ শেষ হবে সেই দিন, আর প্রতিটি সৃষ্টির নিজস্ব মেয়াদ। বাকিরা শুধু এটুকু জোর দিয়ে বলেন যে মেয়াদটা নির্ধারিত, আর আল্লাহর জানা। এ লেখা এদের কোনোটির পক্ষ নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Truth That Includes an Ending",
          "bn": "যে হকের ভেতরে সমাপ্তি আছে"
        },
        "p": [
          {
            "en": "Set the two halves together. Al-Qurtubi's first gloss reads bil-haqq itself as for passing away, and al-Baghawi reads the named term as a pointer to that passing. In these texts the truth of creation and its end are not two separate facts but one fact seen from two sides. As-Sa'di opens his comment by saying that Allah set up proofs for that abode, and gave His servants a sample of reward and punishment in the near term, to draw them to seek what is loved and flee what is feared. And for this reason, he says, He said here: We did not create.",
            "bn": "এবার আয়াতের দুই অংশ পাশাপাশি রাখুন। কুরতুবীর প্রথম ব্যাখ্যায় বিল-হাক্ক মানেই বিলীন হওয়ার জন্য। আর বাগাভীর কাছে নির্ধারিত মেয়াদ সেই বিলীন হওয়ারই ইঙ্গিত। এই তাফসীরগুলোতে সৃষ্টির হক আর তার সমাপ্তি দুটি আলাদা সত্য নয়। একই সত্য, দুই দিক থেকে দেখা। সা'দী তাঁর আলোচনার শুরুতেই বলেন, আল্লাহ সেই ঘর, অর্থাৎ আখিরাতের পক্ষে প্রমাণ দাঁড় করিয়েছেন। বান্দাদের তিনি দুনিয়াতেই পুরস্কার ও শাস্তির কিছু নমুনা চাখিয়েছেন, যাতে তারা প্রিয় জিনিস খোঁজে আর ভয়ের জিনিস থেকে পালায়। সা'দী বলেন, এ কারণেই এখানে আল্লাহ বললেন: আমি সৃষ্টি করিনি।"
          },
          {
            "en": "So for as-Sa'di the verse is evidence offered for the abode to come: whoever made the heavens and the earth in all their vastness is able to bring the servants back. The reader's own life then has a place in the sentence. If al-Qurtubi's second reading holds, a person's lifespan is one of the terms the verse names. If the first holds, that lifespan sits inside the single term that ends the heavens. A named term was set for the heavens, and a named term is set for the one reading about them.",
            "bn": "তাই সা'দীর কাছে আয়াতটি আখিরাতের পক্ষে পেশ করা প্রমাণ। যিনি এত বিশাল আকাশ আর পৃথিবী বানিয়েছেন, বান্দাদের আবার ফিরিয়ে আনতেও তিনি সক্ষম। এখানে পাঠকের নিজের জীবনও বাক্যের ভেতরে জায়গা পায়। কুরতুবীর দ্বিতীয় ব্যাখ্যা ধরলে মানুষের আয়ুও আয়াতে বলা মেয়াদগুলোর একটি। প্রথম ব্যাখ্যা ধরলে সেই আয়ু পড়ে আকাশ শেষ হওয়ার একটিমাত্র মেয়াদের ভেতরেই। আকাশের জন্য যেমন মেয়াদ ঠিক করা আছে, আকাশ নিয়ে যিনি পড়ছেন, তাঁর জন্যও তেমনি এক মেয়াদ ঠিক করা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Content of the Warning",
          "bn": "সতর্কবাণীতে কী ছিল"
        },
        "p": [
          {
            "en": "The last clause turns from the sky to people: walladhina kafaru 'amma undhiru mu'ridun. The verb undhiru is passive, they were warned, and the verse does not stop to name the warner. Al-Qurtubi glosses it with khuwwifuhu, what they were made to fear. He adds that the ma in 'amma may be masdariyyah, so that the sense is from their being warned of that Day. The clause can therefore be read as turning away from the thing they were warned of, or as turning away from the act of warning itself.",
            "bn": "শেষ অংশে আয়াত আকাশ থেকে মানুষের দিকে ফেরে: ওয়াল্লাযীনা কাফারূ আম্মা উনযিরূ মু'রিদূন। উনযিরূ ক্রিয়াটি কর্মবাচ্য: তাদের সতর্ক করা হয়েছে। সতর্ককারী কে, আয়াত তা থেমে বলে না। কুরতুবী এর ব্যাখ্যায় বলেন খুউয়িফূহু, অর্থাৎ যে জিনিসের ভয় তাদের দেখানো হয়েছে। তিনি আরও বলেন, আম্মা শব্দের মা হতে পারে মাসদারিয়্যাহ। তখন অর্থ দাঁড়ায়: সেই দিন সম্পর্কে তাদের সতর্ক করা থেকে। তাই বাক্যটি দুইভাবে পড়া যায়। যে বিষয়ে সতর্ক করা হয়েছে তা থেকে মুখ ফেরানো, অথবা খোদ সতর্ক করার কাজটি থেকেই মুখ ফেরানো।"
          },
          {
            "en": "The commentators fill in what the warning carried. Al-Baghawi: what they were made to fear in the Qur'an, of the resurrection and the reckoning. The Muyassar: what the Qur'an warned them of. At-Tabari: Allah's warning to them. Ibn Kathir names the means rather than the content: He sent down to them a Book and sent to them a Messenger, and they turn away from all of that. That last gloss reaches back to 46:2, where the Book was said to come from the Mighty, the Wise.",
            "bn": "সতর্কবাণীতে কী ছিল, তাফসীরকারেরা তা খুলে বলেন। বাগাভীর মতে, কুরআনে পুনরুত্থান আর হিসাব-নিকাশের যে ভয় তাদের দেখানো হয়েছে। মুয়াসসারের মতে, কুরআন যে বিষয়ে তাদের সতর্ক করেছে। তাবারীর মতে, তাদের প্রতি আল্লাহর সতর্কবাণী। ইবন কাসীর বিষয়বস্তুর বদলে মাধ্যমের কথা বলেন: আল্লাহ তাদের কাছে কিতাব নাজিল করেছেন, রাসূল পাঠিয়েছেন, আর তারা এসব কিছু থেকেই মুখ ফিরিয়ে আছে। শেষ ব্যাখ্যাটি ৪৬:২ আয়াতে ফিরে যায়, যেখানে বলা হয়েছে কিতাব এসেছে পরাক্রমশালী, প্রজ্ঞাময়ের কাছ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Distracted, Not Uninformed",
          "bn": "অজানা নয়, অমনোযোগ"
        },
        "p": [
          {
            "en": "Who are those who disbelieve here? At-Tabari: those who denied the oneness of Allah. The Muyassar: those who denied that Allah is the true God. And how do they turn away? Ibn Kathir: lahuna 'amma yuradu bihim, distracted from what is intended for them. Al-Qurtubi gives three words: muwallun, lahun, ghayru musta'iddina lahu, turning their backs, distracted, not preparing for it. Both use lahun, a word of amusement and distraction. Beside Ibn Kathir's gloss on the first half: the heavens were not made in play, and the ones who turn away are the ones at play.",
            "bn": "এখানে কুফরিকারী কারা? তাবারীর মতে, যারা আল্লাহর একত্ব অস্বীকার করেছে। মুয়াসসারের মতে, যারা অস্বীকার করেছে যে আল্লাহই সত্য ইলাহ। আর তারা মুখ ফেরায় কীভাবে? ইবন কাসীর বলেন: লাহূনা আম্মা য়ুরাদু বিহিম, তাদের কাছে যা চাওয়া হয়েছে, তা থেকে তারা উদাসীন হয়ে মেতে আছে। কুরতুবী তিনটি শব্দ দেন: মুওয়াল্লূন, লাহূন, গাইরু মুসতা'ইদ্দীনা লাহু। অর্থাৎ পিঠ ফিরিয়ে আছে, মেতে আছে, সেদিনের জন্য কোনো প্রস্তুতি নিচ্ছে না। দুজনেই লাহূন শব্দটি ব্যবহার করেন, যার মধ্যে খেলা আর অন্যমনস্কতার ভাব আছে। প্রথম অংশে ইবন কাসীরের নিজের ব্যাখ্যার পাশে রাখলে দাঁড়ায়: আকাশ খেলাচ্ছলে বানানো হয়নি, অথচ যারা মুখ ফেরায় তারাই খেলায় মেতে আছে।"
          },
          {
            "en": "At-Tabari names what the turning away consists of: la yatta'izuna bihi wa la yatafakkaruna fa ya'tabirun, they take no admonition from it, and they do not reflect so as to draw the lesson. The Muyassar repeats the first two verbs. As-Sa'di: once Allah had given the news, set up the proof and lit the way, a party of creation refused anything but turning from the truth and turning aside from the call of the messengers. In none of these texts is the problem a lack of information. The warning arrived; the attention did not.",
            "bn": "মুখ ফেরানো বলতে আসলে কী বোঝায়, তাবারী তা বলে দেন: লা ইয়াত্তাইযূনা বিহি ওয়া লা ইয়াতাফাক্কারূনা ফা ইয়া'তাবিরূন। অর্থাৎ তারা এ থেকে নসিহত নেয় না, আর এমনভাবে ভাবে না যাতে শিক্ষা নিতে পারে। মুয়াসসার প্রথম দুটি ক্রিয়াই আবার বলে। সা'দীর কথায়, আল্লাহ খবর দিলেন, প্রমাণ দাঁড় করালেন, পথ আলোকিত করলেন। তারপরও সৃষ্টির একটি দল হক থেকে মুখ ফেরানো আর রাসূলদের দাওয়াত থেকে সরে যাওয়া ছাড়া আর কিছুতেই রাজি হলো না। এ তাফসীরগুলোর কোনোটিতেই সমস্যাটা তথ্যের অভাব নয়। সতর্কবাণী পৌঁছেছিল, মনোযোগ পৌঁছায়নি।"
          },
          {
            "en": "As-Sa'di then sets the other party beside them. Those who believed, when they knew the reality of the matter, received their Lord's counsels with acceptance and surrender, met them with compliance and reverence, and so won every good and had every harm turned from them. Ibn Kathir ends his comment on the deniers in a single clause: wa saya'lamuna ghibba dhalik, and they will come to know the outcome of that. The verse itself closes on mu'ridun, a participle that describes them rather than narrating one act.",
            "bn": "এরপর সা'দী তাদের পাশে অন্য দলটিকে রাখেন। যারা ঈমান এনেছিল, তারা আসল অবস্থা জানার পর রবের নসিহত কবুল করেছে মেনে নিয়ে, আত্মসমর্পণ করে। আনুগত্য আর সম্মান দিয়ে সেগুলো গ্রহণ করেছে। ফলে তারা সব কল্যাণ পেয়েছে, আর সব অনিষ্ট তাদের থেকে সরে গেছে। মুখ ফেরানো লোকদের নিয়ে ইবন কাসীর আলোচনা শেষ করেন একটিমাত্র বাক্যে: ওয়া সাইয়া'লামূনা গিব্বা যালিক, আর এর পরিণাম তারা শিগগিরই জানবে। আয়াত নিজে শেষ হয় মু'রিদূন শব্দে। শব্দটি কর্তৃবাচক বিশেষ্য, একবারের কোনো ঘটনা বলে না, তাদের অবস্থার বর্ণনা দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Mirror Faces the Reader",
          "bn": "আয়না পাঠকের দিকে ফেরানো"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes those who disbelieve and turn away from the warning, and the commentators identify them by what they denied, the oneness of Allah. It speaks only of what it names and licenses nothing against any living person or community. No tafsir consulted for this verse attaches a hadith to it, so none is quoted here. The next verse turns to what such people invoke besides Allah and asks for their proof, and that belongs to its own reading.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত বর্ণনা দিচ্ছে তাদের, যারা কুফরি করেছে আর সতর্কবাণী থেকে মুখ ফিরিয়েছে। তারা কী অস্বীকার করেছিল, তা দিয়েই তাফসীরকারেরা তাদের চিনিয়েছেন: আল্লাহর একত্ব। আয়াত শুধু তা-ই বর্ণনা করে, যা তার ভাষায় আছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে একে দলিল বানানো যায় না। এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদিস জুড়ে দেয়নি, তাই আমরাও এখানে কোনো হাদিস আনছি না। পরের আয়াত আল্লাহকে ছেড়ে তারা যাদের ডাকে সেদিকে ফেরে আর তাদের প্রমাণ চায়। সে আলোচনা সেই আয়াতের।"
          },
          {
            "en": "The mirror the verse holds up is for the reader. At-Tabari and the Muyassar name the opposite of turning away in two verbs: taking admonition and reflecting. The first half of the verse is the material for that reflection, laid out overhead every day: a sky made with truth and running to a named term. The question is not whether the warning has reached us; for anyone reading this, it has. The question is whether we are attending to it, or whether we have found something else to be busy with until the term arrives.",
            "bn": "আয়াত যে আয়না তুলে ধরে, তা পাঠকের নিজের জন্য। মুখ ফেরানোর বিপরীত কী, তাবারী আর মুয়াসসার দুটি ক্রিয়ায় তা বলে দেন: নসিহত নেওয়া আর চিন্তা করা। সেই চিন্তার উপকরণ আয়াতের প্রথম অংশেই আছে, প্রতিদিন মাথার উপর মেলে রাখা। এমন এক আকাশ, যা বানানো হয়েছে হক দিয়ে আর যা চলছে নির্ধারিত মেয়াদের দিকে। সতর্কবাণী আমাদের কাছে পৌঁছেছে কি না, প্রশ্ন সেটা নয়। যিনি এ লেখা পড়ছেন, তাঁর কাছে তো পৌঁছেছেই। প্রশ্ন হলো, আমরা কি সেদিকে মন দিচ্ছি? নাকি মেয়াদ আসা পর্যন্ত ব্যস্ত থাকার মতো অন্য কিছু খুঁজে নিয়েছি?"
          }
        ]
      }
    ]
  },
  "46:4": {
    "sections": [
      {
        "h": {
          "en": "First, a Fair Question",
          "bn": "আগে একটা ন্যায্য প্রশ্ন"
        },
        "p": [
          {
            "en": "Qul a-ra'aytum ma tad'una min duni Allah: say, have you considered what you call on besides Allah? Al-Qurtubi explains the calling as worship: what you worship, of idols and rivals, besides Allah. At-Tabari names the listeners as the idolaters among the Prophet's own people ﷺ, and has him address them as ayyuha al-qawm, O people. The verse does not open by passing sentence on them. It asks them to look again at the thing they call on, and to say what they see.",
            "bn": "কুল আরাআইতুম মা তাদ'ঊনা মিন দূনিল্লাহ: বলুন, আল্লাহকে ছেড়ে তোমরা যাদের ডাকো, তাদের কথা কি ভেবে দেখেছ? কুরতুবীর ব্যাখ্যায় এই ডাকা মানে ইবাদত: আল্লাহকে ছেড়ে যেসব মূর্তি ও সমকক্ষের ইবাদত তোমরা করো। শ্রোতা কারা, তাবারী তা বলে দেন: নবী ﷺ-এর নিজের কওমের মুশরিকরা। তাঁর ব্যাখ্যায় নবী ﷺ তাদের ডাকেন 'আইয়ুহাল কাওম' বলে, অর্থাৎ হে লোকসকল। আয়াত শুরুতেই তাদের রায় শুনিয়ে দেয় না। যাকে তারা ডাকে, তার দিকে আরেকবার তাকাতে বলে। তারপর জানতে চায়, কী দেখলে?"
          },
          {
            "en": "Ma'arif al-Qur'an, whose comment here covers 46:4 to 46:8, states the rule behind the question. No claim can be accepted, by reason or by the principles of religion, unless concrete evidence supports it. Here the claim is that other gods exist, and the verse refutes it by asking for the proof. That gives the people being asked a fair hearing. They may bring anything that would count: something made, something revealed, something handed down.",
            "bn": "মাআরিফুল কুরআনের আলোচনা এখানে ৪৬:৪ থেকে ৪৬:৮ পর্যন্ত একসঙ্গে। প্রশ্নটার পেছনের নিয়ম সেখানে বলা আছে: শক্ত প্রমাণ ছাড়া কোনো দাবিই মেনে নেওয়া যায় না, যুক্তির বিচারেও না, দ্বীনের মূলনীতিতেও না। এখানে দাবিটা হলো, আরও উপাস্য আছে। আয়াত তা খণ্ডন করে প্রমাণ চেয়ে। যাদের জিজ্ঞেস করা হচ্ছে, তারা এতে নিজেদের কথা বলার ন্যায্য সুযোগ পায়। গোনায় ধরার মতো যেকোনো কিছু তারা আনতে পারে: কোনো সৃষ্টি, কোনো ওহী, কিংবা আগের মানুষদের কাছ থেকে পাওয়া কোনো কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Of the Earth, Show Me",
          "bn": "পৃথিবীর কোন অংশ, দেখাও"
        },
        "p": [
          {
            "en": "Aruni madha khalaqu mina al-ard: show me what they have created of the earth. At-Tabari lets the Prophet ﷺ put his own side to the same test. My Lord created the whole earth, he has him say; if your gods had made some part of it, and you called on them for that, you would have an argument for worshipping them. Part of my own argument for worshipping my God, and for giving godhood to Him alone, is that He created the earth and originated it from nothing before it.",
            "bn": "আরূনী মাযা খালাকূ মিনাল আরদ: আমাকে দেখাও, পৃথিবীর কী তারা সৃষ্টি করেছে। তাবারীর ব্যাখ্যায় নবী ﷺ নিজের কথাটাও একই কষ্টিপাথরে রাখেন। তিনি যেন বলছেন: গোটা পৃথিবী আমার রবের সৃষ্টি। তোমাদের উপাস্যরা এর কোনো অংশ সৃষ্টি করে থাকলে, আর সে কারণে তোমরা তাদের ডাকলে, তাদের ইবাদতের পক্ষে তোমাদের একটা যুক্তি থাকত। আমি যে আমার ইলাহের ইবাদত করি, একমাত্র তাঁকেই ইলাহ মানি, তার একটা প্রমাণ এই যে তিনি পৃথিবী সৃষ্টি করেছেন আগের কোনো কিছু থেকে নয়, একেবারে নতুন করে।"
          },
          {
            "en": "Ibn Kathir reads show me as a request for directions: guide me to the place on the earth that they created on their own. As-Sa'di breaks the one question into several. Did they create mountains? Did they make rivers run? Did they spread living creatures abroad, or make trees grow? Did they help with any of it? None of it, he answers, and they admit this themselves, before anyone else says so. The same demand returns in 35:40, and 31:11 has a close one; the reflection on 34:27 sets the three side by side.",
            "bn": "ইবন কাসীরের কাছে 'দেখাও' মানে পথ দেখিয়ে নিয়ে যাওয়া: পৃথিবীর সেই জায়গাটা আমাকে চিনিয়ে দাও, যা তারা নিজেরাই সৃষ্টি করেছে। সা'দী এক প্রশ্নকে ভেঙে কয়েকটা করেন। তারা কি পাহাড় সৃষ্টি করেছে? নদী বইয়ে দিয়েছে? প্রাণী ছড়িয়ে দিয়েছে, গাছ গজিয়েছে? এর কোনোটায় কি হাত লাগিয়েছে? তিনি নিজেই উত্তর দেন, কিছুই না। আর এ কথা অন্য কেউ বলার আগে তারা নিজেরাই মানে। একই দাবি ফিরে আসে ৩৫:৪০ আয়াতে, কাছাকাছি কথা আছে ৩১:১১ আয়াতেও। ৩৪:২৭ আয়াতের আলোচনায় তিনটিকে পাশাপাশি রাখা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Any Share in the Heavens",
          "bn": "আসমানে কোনো অংশ আছে?"
        },
        "p": [
          {
            "en": "Am lahum shirkun fi as-samawat: or have they a share in the heavens? The first question asked about something made alone; this one allows even for a partnership. Al-Qurtubi and the Muyassar explain shirk here as a nasib, a portion, in creating the heavens with Allah. At-Tabari again gives the other side of the argument: part of my proof for worshipping my Lord alone is that He has no partner in creating them. Ibn Kathir answers outright. They have no share in the heavens or in the earth, and they do not own even a qitmir, the thin skin on a date stone.",
            "bn": "আম লাহুম শিরকুন ফিস সামাওয়াত: নাকি আসমানে তাদের কোনো অংশ আছে? প্রথম প্রশ্নটা ছিল একা কিছু সৃষ্টি করা নিয়ে। এবারের প্রশ্ন ভাগীদার হওয়ার সুযোগটুকুও রাখে। কুরতুবী ও মুয়াসসার এখানে শিরক শব্দের অর্থ করেন নাসীব, অর্থাৎ আল্লাহর সঙ্গে আসমান সৃষ্টিতে কোনো অংশ। তাবারী আবারও যুক্তির অন্য দিকটা রাখেন: আমি যে একমাত্র আমার রবের ইবাদত করি, তার একটা প্রমাণ, আসমান সৃষ্টিতে তাঁর কোনো শরিক নেই। ইবন কাসীর সরাসরি জবাব দেন। আসমানে বা যমীনে তাদের কোনো অংশ নেই। খেজুরের আঁটির গায়ের পাতলা পর্দা, আরবিতে যাকে কিতমীর বলে, তারা সেটুকুরও মালিক নয়।"
          },
          {
            "en": "Why should creating settle who is worshipped? At-Tabari supplies the link. If it were true that these gods had made any of this, he says, they would have a share in the blessings you live among; you would owe them thanks, and they would have earned your service, because only Allah is able to create such things. Ibn Kathir then turns to the worshippers with plain questions. Who guided you to this? Who called you to it? Did He command it, or did you come up with it yourselves?",
            "bn": "সৃষ্টি করার সঙ্গে ইবাদতের সম্পর্ক কী? তাবারী যোগসূত্রটা ধরিয়ে দেন। তিনি বলেন, এই উপাস্যরা এসবের কিছু সৃষ্টি করেছে, এ কথা সত্য হলে তোমরা যেসব নিয়ামতে ডুবে আছ তাতে তাদেরও ভাগ থাকত। তখন তাদের শোকর করা তোমাদের উপর ওয়াজিব হতো, তোমাদের খেদমতও তাদের পাওনা হতো। কারণ এমন কিছু সৃষ্টি করার ক্ষমতা আল্লাহ ছাড়া কারও নেই। ইবন কাসীর এরপর যারা ইবাদত করে তাদেরই সোজা কয়েকটা প্রশ্ন করেন। কে তোমাদের এ পথ দেখাল? কে এর দিকে ডাকল? তিনি কি এর আদেশ দিয়েছেন, নাকি তোমরা নিজেরাই এটা বানিয়ে নিয়েছ?"
          }
        ]
      },
      {
        "h": {
          "en": "A Scripture Older Than This",
          "bn": "এর আগের কোনো কিতাব"
        },
        "p": [
          {
            "en": "I'tuni bi-kitabin min qabli hadha: bring me a book from before this, that is, before the Qur'an. At-Tabari says what such a book would have to state: that your gods created something of the earth, or that they have a partnership with Allah in the heavens. For Ibn Kathir it would be a book Allah sent down to the prophets, commanding you to worship these idols. The proof need not come from the Qur'an, which they did not accept; any earlier scripture from Allah would do.",
            "bn": "ই'তূনী বিকিতাবিম মিন কাবলি হাযা: এর আগের কোনো কিতাব আমার কাছে নিয়ে এসো, অর্থাৎ কুরআনের আগের। তেমন কিতাবে কী লেখা থাকতে হতো, তাবারী তা বলেন: তোমাদের উপাস্যরা পৃথিবীর কিছু সৃষ্টি করেছে, কিংবা আসমানে আল্লাহর সঙ্গে তাদের অংশ আছে। ইবন কাসীরের ব্যাখ্যায় সেটি হতে হতো নবীদের উপর আল্লাহর নাযিল করা কোনো কিতাব, যা এই মূর্তিগুলোর ইবাদতের আদেশ দেয়। কুরআন তারা মানত না, তাই প্রমাণ কুরআন থেকেই আনতে হবে এমন শর্ত নেই। আল্লাহর দেওয়া আগের যেকোনো কিতাব হলেই চলত।"
          },
          {
            "en": "As-Sa'di explains why no such book appears. They cannot bring a proof for this from any messenger, he says, because every messenger called people to worship their Lord alone and forbade setting up partners with Him. He quotes 16:36, on a messenger sent to every community, and the sentence each of them told his people, worship Allah, you have no god other than Him, the words of Nuh (AS) in 7:59. That call, as-Sa'di writes, is the greatest knowledge handed down from them. The trace exists, then, and it points the other way.",
            "bn": "এমন কোনো কিতাব কেন সামনে আসে না, সা'দী তা বুঝিয়ে দেন। তিনি বলেন, কোনো রাসূলের কাছ থেকেই তারা এর পক্ষে দলিল আনতে পারবে না। কারণ সব রাসূল মানুষকে একমাত্র রবের ইবাদতের দিকে ডেকেছেন, তাঁর সঙ্গে শরিক করতে নিষেধ করেছেন। তিনি ১৬:৩৬ আয়াত উদ্ধৃত করেন, যেখানে প্রতিটি উম্মতের কাছে রাসূল পাঠানোর কথা আছে। আর আনেন সেই বাক্য, যা প্রত্যেক রাসূল নিজের কওমকে বলেছেন: আল্লাহর ইবাদত করো, তিনি ছাড়া তোমাদের কোনো ইলাহ নেই। ৭:৫৯ আয়াতে এটি নূহ (আঃ)-এর মুখের কথা। সা'দী লেখেন, রাসূলদের কাছ থেকে যত জ্ঞান এসেছে, তার মধ্যে এটিই সবচেয়ে বড়। জ্ঞানের চিহ্ন তাহলে আছে, তবে তা উল্টো দিক দেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Trace Could Be",
          "bn": "জ্ঞানের সেই চিহ্ন কী"
        },
        "p": [
          {
            "en": "Aw atharatin min 'ilm: or a trace of knowledge. The early commentators explain atharah in different ways. Abu Bakr ibn 'Ayyash said it is a remnant of knowledge, and at-Tabari judges this the soundest, as the meaning known in the speech of the Arabs. He cites a line by the poet ar-Ra'i in which atharah is a remnant of fat. Al-Qurtubi has the everyday phrase, camels that fattened on an atharah, on fat left from before. Al-Baghawi gives the same reading from al-Kalbi, and the Muyassar also says a remnant of knowledge.",
            "bn": "আও আসারাতিম মিন ইলম: অথবা জ্ঞানের কোনো চিহ্ন। আসারাহ শব্দটির ব্যাখ্যা প্রথম যুগের মুফাসসিররা একেকজন একেকভাবে করেছেন। আবু বকর ইবন আইয়াশ বলেন, এর মানে জ্ঞানের অবশিষ্ট অংশ। তাবারীর মতে এটিই সবচেয়ে সঠিক, কারণ আরবদের কথায় শব্দটির এ অর্থই পরিচিত। তিনি কবি রাঈর একটি পঙ্‌ক্তি আনেন, যেখানে আসারাহ মানে অবশিষ্ট চর্বি। কুরতুবী আনেন মুখের চলতি কথা: উট মোটা হয়েছে আসারাহর উপর, অর্থাৎ আগে থেকে রয়ে যাওয়া চর্বির উপর। বাগাভী একই অর্থ বর্ণনা করেন কালবী থেকে। মুয়াসসারও বলে, জ্ঞানের অবশিষ্ট কিছু।"
          },
          {
            "en": "Others heard something else in the word. Qatadah: khassah min 'ilm, some knowledge special to them. Al-Hasan, as Ibn Kathir reports him: something a person draws out and so stirs up. Mujahid: someone who passes on knowledge, or, in al-Qurtubi's wording, a report you pass on from those before you. 'Ikrimah and Muqatil: a report from the prophets, which Ma'arif al-Qur'an adopts, adding that most exegetes accept it. Ibn 'Abbas (RA), through al-'Awfi: a clear proof of the matter. Az-Zajjaj: a sign.",
            "bn": "অন্যরা শব্দটিতে অন্য অর্থ পেয়েছেন। কাতাদা বলেন, খাসসাতুম মিন ইলম, অর্থাৎ বিশেষ কোনো জ্ঞান, যা কেবল তাদেরই আছে। ইবন কাসীরের বর্ণনায় হাসান বসরী বলেন, এমন কিছু যা মানুষ বের করে এনে নাড়াচাড়া করে। মুজাহিদ বলেন, এমন কেউ যে জ্ঞান বর্ণনা করে। কুরতুবীর ভাষায় তাঁর কথাটা এরকম: আগের লোকদের কাছ থেকে তোমাদের বর্ণনা করা কোনো কথা। ইকরিমা ও মুকাতিল বলেন, নবীদের কাছ থেকে আসা বর্ণনা। মাআরিফুল কুরআন এ মতটিই নেয়, আর বলে, বেশিরভাগ মুফাসসির এটি গ্রহণ করেছেন। আওফীর সূত্রে ইবন আব্বাস (রাঃ) বলেন, বিষয়টির স্পষ্ট প্রমাণ। যাজ্জাজ বলেন, আলামত।"
          },
          {
            "en": "How far apart are these? Ibn Kathir, whose own gloss is a clear proof for the path you have taken, lists them and says they all stand close together. At-Tabari adds that a remnant could take in several of the rest: knowledge from the drawing of lines, knowledge stirred up from the books of earlier peoples, or a special knowledge they had been favoured with. Ma'arif al-Qur'an is stricter, and says the views other than its own are neither well established nor in full harmony with the text. We leave the readings side by side.",
            "bn": "মতগুলোর দূরত্ব কতটা? ইবন কাসীরের নিজের ব্যাখ্যা হলো, তোমরা যে পথ ধরেছ তার পক্ষে স্পষ্ট কোনো দলিল। সব মত উল্লেখ করে তিনি বলেন, এগুলো পরস্পরের কাছাকাছি। তাবারী যোগ করেন, 'অবশিষ্ট জ্ঞান' কথাটার ভেতরে অন্য কয়েকটি মতও ধরে যায়: রেখা টানার জ্ঞান, আগের লোকদের কিতাব ঘেঁটে বের করা জ্ঞান, কিংবা বিশেষ কোনো জ্ঞান যা তাদেরই দেওয়া হয়েছিল। মাআরিফুল কুরআন এখানে বেশি কড়া। তার মতে, নিজের গ্রহণ করা মতের বাইরের ব্যাখ্যাগুলো সুপ্রতিষ্ঠিত নয়, আয়াতের গাঁথুনির সঙ্গেও পুরোপুরি মেলে না। আমরা মতগুলো পাশাপাশিই রেখে দিচ্ছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Lines Drawn on the Ground",
          "bn": "মাটিতে টানা রেখা"
        },
        "p": [
          {
            "en": "One reading needs more care. At-Tabari carries from Ibn 'Abbas (RA), through Abu Salamah, that the trace means lines the Arabs used to draw on the ground. Explaining this view, at-Tabari places the practice beside their omens and soothsaying, and words the demand accordingly: bring some knowledge, even from those lines, that your gods created anything of the earth. Read this way, the verse takes up a custom its listeners knew and asks what it ever told them about their gods. That is a challenge, not an approval, and at-Tabari himself prefers the remnant.",
            "bn": "একটি ব্যাখ্যায় একটু বেশি সতর্কতা দরকার। আবু সালামার সূত্রে তাবারী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, এই চিহ্ন মানে মাটিতে টানা সেই রেখা, যা আরবরা টানত। মতটি বোঝাতে গিয়ে তাবারী এই প্রথাকে রাখেন তাদের শুভ-অশুভ লক্ষণ দেখা আর গণকগিরির পাশে। দাবিটাও তিনি সেভাবে সাজান: তোমাদের উপাস্যরা পৃথিবীর কিছু সৃষ্টি করেছে, এমন কোনো জ্ঞান আনো, ওই রেখা থেকে হলেও। এভাবে পড়লে আয়াত শ্রোতাদের চেনা একটা প্রথাকেই সামনে এনে জিজ্ঞেস করে, উপাস্যদের ব্যাপারে এটা তোমাদের কবে কী জানিয়েছে? এ হলো চ্যালেঞ্জ, অনুমোদন নয়। আর তাবারী নিজে 'অবশিষ্ট জ্ঞান' অর্থটিকেই এগিয়ে রাখেন।"
          },
          {
            "en": "None of this encourages fortune-telling. Al-Qurtubi, who discusses such lines at length and records that scholars differed over them, quotes Ibn al-'Arabi that the law has forbidden the practice, and that Allah has kept knowledge of the unseen for Himself and cut it off from creation. He also quotes al-Qadi 'Iyad that the law bars guesswork and every claim to the unseen. In a narration in Sahih Muslim (537) that is not about this verse, Mu'awiyah ibn al-Hakam (RA) mentions men among his people who go to soothsayers, and the Prophet ﷺ tells him not to go to them.",
            "bn": "এর কোনোটাই ভাগ্যগণনায় উৎসাহ দেয় না। কুরতুবী এমন রেখা নিয়ে লম্বা আলোচনা করেন, আর জানান যে এ নিয়ে আলেমদের মতভেদ ছিল। তিনি ইবনুল আরাবীর কথা উদ্ধৃত করেন: শরীয়ত এ কাজ নিষেধ করেছে, আর গায়েবের জ্ঞান আল্লাহ নিজের জন্যই রেখেছেন, সৃষ্টির নাগালে রাখেননি। কাযী ইয়াযের কথাও আনেন: শরীয়ত আন্দাজে বলা আর গায়েব জানার যেকোনো দাবি নিষেধ করেছে। সহীহ মুসলিমের (৫৩৭) একটি বর্ণনায়, যা এ আয়াত নিয়ে নয়, মুআবিয়া ইবনুল হাকাম (রাঃ) নিজের কওমের এমন লোকদের কথা বলেন যারা গণকের কাছে যায়। নবী ﷺ তাঁকে গণকের কাছে যেতে নিষেধ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge That Has a Lineage",
          "bn": "যে জ্ঞানের সূত্র আছে"
        },
        "p": [
          {
            "en": "The word belongs to a family. Al-Baghawi and al-Qurtubi both trace it to athar, which they explain as riwayah, the passing on of a report. Athartu al-haditha, says al-Qurtubi, is what you say when you mention something from someone other than yourself, and a hadith is called ma'thur when later people carried it from earlier ones. In al-Baghawi's wording, even al-Kalbi's remnant is knowledge handed down from the first peoples and traced back to them.",
            "bn": "শব্দটির একটা পরিবার আছে। বাগাভী ও কুরতুবী দুজনেই এর মূল খুঁজে পান 'আসার' শব্দে, আর তার অর্থ করেন রিওয়ায়াত, অর্থাৎ শোনা কথা অন্যের কাছে পৌঁছে দেওয়া। কুরতুবী বলেন, 'আসারতুল হাদীস' তখনই বলা হয় যখন কথাটা নিজের নয়, অন্যের কাছ থেকে বর্ণনা করা। যে হাদীস পরের লোকেরা আগের লোকদের কাছ থেকে বয়ে এনেছে, তাকে এ কারণেই মা'সূর বলে। কালবীর 'অবশিষ্ট জ্ঞান'ও বাগাভীর ভাষায় সেই জ্ঞান, যা আগের লোকদের থেকে বর্ণিত হয়ে আসে, যার সূত্র তাদের পর্যন্ত পৌঁছায়।"
          },
          {
            "en": "Al-Qurazi, in al-Qurtubi's report, says the trace is the isnad, the chain of people a report came through. That makes the demand precise: who do you have this from, and who did they have it from? Ma'arif al-Qur'an says why this matters in belief. On anything concerning Allah, no one is an authority except Allah Himself, and His word is known through the revealed books or the sayings of the prophets He sent.",
            "bn": "কুরতুবীর বর্ণনায় কুরাযী বলেন, এই চিহ্ন হলো ইসনাদ, অর্থাৎ যে মানুষদের হাত ঘুরে কোনো বর্ণনা এসেছে তাদের ধারা। দাবিটা তখন খুব নির্দিষ্ট হয়ে যায়: কথাটা কার কাছ থেকে পেয়েছ, আর তিনি পেয়েছেন কার কাছ থেকে? আকীদার বেলায় এটা কেন জরুরি, মাআরিফুল কুরআন তা বলে দেয়। আল্লাহ সম্পর্কে কোনো বিষয়ে আল্লাহ নিজে ছাড়া আর কারও কথা দলিল হতে পারে না। আর তাঁর কথা জানা যায় তাঁর নাযিল করা কিতাব থেকে, কিংবা তাঁর পাঠানো নবীদের বাণী থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Road of Proof",
          "bn": "প্রমাণের সব পথ"
        },
        "p": [
          {
            "en": "Al-Qurtubi ends by stepping back from single words. This verse, he says, sets out the roads of proof, all of them. The first is reason, in show me what they have created: an argument that a lifeless thing cannot rightly be called on besides Allah, since it neither harms nor helps. Then, in bring me a book from before this, or a trace of knowledge, comes the proof that is heard and handed down.",
            "bn": "আলোচনার শেষে কুরতুবী আলাদা আলাদা শব্দ ছেড়ে গোটা আয়াতের দিকে তাকান। তিনি বলেন, প্রমাণের যত পথ আছে, এ আয়াতে তার সবই এসে গেছে। প্রথমটি বুদ্ধি বা যুক্তির পথ: দেখাও, তারা কী সৃষ্টি করেছে। প্রাণহীন জিনিস কারও উপকার করতে পারে না, ক্ষতিও না। তাই আল্লাহকে ছেড়ে তাকে ডাকা যুক্তিতে টেকে না। এরপর আসে শুনে ও বর্ণনার মাধ্যমে পাওয়া প্রমাণ: এর আগের কোনো কিতাব আনো, কিংবা জ্ঞানের কোনো চিহ্ন।"
          },
          {
            "en": "As-Sa'di divides the verse the same way: a decisive proof from reason, then the absence of any proof from revelation. Ma'arif al-Qur'an counts three kinds, a rational argument, a revealed book and an authentic saying of a prophet, each asked for and none produced. Ibn Kathir puts it in one line: you have no proof for this, neither transmitted nor rational. What follows when nothing is brought is the subject of 46:5.",
            "bn": "সা'দীও আয়াতটিকে এভাবেই ভাগ করেন: প্রথমে যুক্তির অকাট্য প্রমাণ, তারপর দেখানো যে ওহীর কোনো দলিলও তাদের হাতে নেই। মাআরিফুল কুরআন প্রমাণ গোনে তিনটি: যুক্তি, নাযিল হওয়া কিতাব, আর কোনো নবীর নির্ভরযোগ্য বাণী। প্রতিটিই চাওয়া হয়েছে, একটিও আসেনি। ইবন কাসীর এক বাক্যে বলেন, এর পক্ষে তোমাদের কোনো দলিল নেই, বর্ণনার দিক থেকেও না, যুক্তির দিক থেকেও না। কোনো প্রমাণই যখন আসে না, তখন কী দাঁড়ায়, সে কথা ৪৬:৫ আয়াতের।"
          }
        ]
      },
      {
        "h": {
          "en": "Truthful Means Able to Show",
          "bn": "সত্যবাদী হলে দেখাও"
        },
        "p": [
          {
            "en": "In kuntum sadiqin: if you are truthful. At-Tabari closes on a sentence that reaches past this one dispute: a claim, when no proof comes with it, is of no use to the one who makes it. The same words end 27:64, after a question about who begins creation and repeats it: bring your proof, if you are truthful. The pairing is ours.",
            "bn": "ইন কুনতুম সাদিকীন: যদি তোমরা সত্যবাদী হও। তাবারী শেষ করেন এমন এক কথায়, যা এই একটি বিতর্কের বাইরেও খাটে: দাবির সঙ্গে প্রমাণ না থাকলে সে দাবি দাবিদারের কোনো কাজে আসে না। ২৭:৬৪ আয়াতও শেষ হয় একই শব্দে। সেখানে আগে প্রশ্ন আসে, কে সৃষ্টির সূচনা করেন, তারপর আবার তা ফিরিয়ে আনেন? এরপর বলা হয়, তোমাদের প্রমাণ আনো, যদি সত্যবাদী হও। আয়াত দুটিকে পাশাপাশি আমরাই রেখেছি।"
          },
          {
            "en": "None of the commentaries read here gives an occasion for the verse. At-Tabari names those it addressed, the idolaters of the Prophet's own people ﷺ, and Ibn Kathir's abridged English heads the surah as revealed in Makkah. It describes their practice and answers it. It licenses nothing against any living person or community, and it is no ground for contempt towards people of another faith. Its own manner is to ask, and to let the other side reply.",
            "bn": "এখানে পড়া কোনো তাফসীরই আয়াতটি নাযিলের বিশেষ কোনো উপলক্ষ জানায় না। কাদের উদ্দেশে বলা, তাবারী তা বলেছেন: নবী ﷺ-এর নিজের কওমের মুশরিকরা। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ শুরুতেই জানায়, সূরাটি মক্কায় নাযিল। আয়াত তাদের কাজের কথা বলে, তার জবাবও দেয়। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি এতে নেই। অন্য ধর্মের মানুষকে তুচ্ছ করার অজুহাতও এটি নয়। আয়াতের নিজের রীতি হলো জিজ্ঞেস করা, আর অন্য পক্ষকে জবাব দিতে দেওয়া।"
          },
          {
            "en": "The question also comes home. Someone who worships Allah alone still says many things about Him: what He wants, what pleases Him, why something happened. Each can be held up to this verse. Is it in His Book? Is it handed down, and from whom? Or is it only a habit of speech? Where I have no answer, the honest reply is that I do not know, and the next step is to ask someone who does.",
            "bn": "প্রশ্নটা আমাদের নিজেদের ঘরেও আসে। যে একমাত্র আল্লাহর ইবাদত করে, সেও তাঁর সম্পর্কে কত কথা বলে: তিনি কী চান, কিসে খুশি হন, কোন ঘটনা কেন ঘটল। এর প্রতিটিই এ আয়াতের সামনে ধরা যায়। কথাটা কি তাঁর কিতাবে আছে? কারও কাছ থেকে বর্ণিত হয়ে এসেছে কি, এলে কার কাছ থেকে? নাকি শুধু মুখের অভ্যাস? যেখানে জবাব নেই, সেখানে সৎ উত্তর হলো 'আমি জানি না'। তারপরের কাজ, যিনি জানেন তাঁকে জিজ্ঞেস করা।"
          }
        ]
      }
    ]
  },
  "46:5": {
    "sections": [
      {
        "h": {
          "en": "Furthest From the Road",
          "bn": "পথ থেকে সবচেয়ে দূরে"
        },
        "p": [
          {
            "en": "Wa man adallu mimman yad'u min duni Allah: and who is more astray than one who calls, besides Allah, on what will not answer him until the Day of Resurrection? The question is not asked for information. Al-Qurtubi turns it straight into a statement: no one is more astray or more ignorant than such a person. The Muyassar gives the same sentence in nearly the same words. The comparative adallu, more astray, sets this error beyond every other, so that whatever else a person gets wrong, this is the furthest point from the road.",
            "bn": "ওয়া মান আদাল্লু মিম্মান ইয়াদ'ঊ মিন দূনিল্লাহ: আর তার চেয়ে বেশি পথহারা কে, যে আল্লাহকে বাদ দিয়ে এমন কিছুকে ডাকে যা কিয়ামত পর্যন্ত তার ডাকে সাড়া দেবে না? প্রশ্নটা কিছু জানার জন্য করা হয়নি। কুরতুবী একে সরাসরি একটি ঘোষণায় রূপ দেন: এমন মানুষের চেয়ে বেশি পথহারা ও বেশি অজ্ঞ আর কেউ নেই। মুয়াসসারও প্রায় একই শব্দে একই কথা বলে। আদাল্লু শব্দটি তুলনাবাচক, অর্থাৎ আরও বেশি পথহারা। এই ভুলকে তা অন্য সব ভুলের ওপারে বসিয়ে দেয়। মানুষ আর যা-ই ভুল করুক, পথ থেকে সবচেয়ে দূরের জায়গা এটাই।"
          },
          {
            "en": "The verse closes an argument that opened in the verse before it. In 46:4 the Prophet ﷺ is told to say: show me what those you call on have created of the earth, or what share they have in the heavens, and bring a scripture from before this or a trace of knowledge, if you are truthful. Ma'arif al-Qur'an reads that verse as shutting every kind of proof in turn: reason, a revealed book, and a saying of a prophet. If they can bring none of these, it says, their words and deeds are misguided. With no proof standing, 46:5 names the result.",
            "bn": "আয়াতটি এমন এক যুক্তির উপসংহার, যার শুরু ঠিক আগের আয়াতে। ৪৬:৪ আয়াতে নবী ﷺ-কে বলতে বলা হয়েছে: তোমরা যাদের ডাকো, তারা পৃথিবীর কী সৃষ্টি করেছে দেখাও, কিংবা আকাশে তাদের কী অংশ আছে। এর আগের কোনো কিতাব বা জ্ঞানের কোনো চিহ্ন নিয়ে এসো, যদি সত্যবাদী হও। মাআরিফুল কুরআন সে আয়াতে দেখে, প্রমাণের প্রতিটি দরজা একে একে বন্ধ হচ্ছে: যুক্তি, অবতীর্ণ কিতাব, আর কোনো নবীর বাণী। এর কোনোটাই আনতে না পারলে, মাআরিফ বলে, তাদের কথা ও কাজ দুটোই পথভ্রষ্ট। কোনো প্রমাণ যখন দাঁড়াল না, ৪৬:৫ তখন ফলাফলটা জানিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Stone, Wood, or the Dead",
          "bn": "পাথর, কাঠ, নাকি মৃত"
        },
        "p": [
          {
            "en": "Who are the ones being called? Most of the commentators fetched for this verse give a single answer: idols. Ibn Kathir says no one is more astray than whoever calls on idols and asks of them what they cannot do, while they are unaware of what he says; they neither hear nor see nor seize anything, being lifeless stones. At-Tabari says they will never answer his call because they are stone or wood or the like. Al-Baghawi names the idols, which give their worshippers nothing they ask. Al-Qurtubi names them too: these are the awthan.",
            "bn": "যাদের ডাকা হচ্ছে, তারা কারা? এ আয়াতের জন্য সংগৃহীত তাফসীরগুলোর বেশিরভাগ এক কথায় উত্তর দেয়: মূর্তি। ইবন কাসীর বলেন, যে মূর্তিকে ডাকে আর তাদের কাছে এমন কিছু চায় যা তাদের সাধ্যের বাইরে, তার চেয়ে বেশি পথহারা কেউ নেই। সে কী বলছে, মূর্তিগুলো তা জানেই না। তারা শোনে না, দেখে না, কিছু ধরতেও পারে না, কারণ তারা প্রাণহীন পাথর। তাবারী বলেন, তারা কখনো তার ডাকে সাড়া দেবে না, কেননা তারা পাথর, কাঠ বা এ জাতীয় কিছু। বাগাভীও মূর্তির কথা বলেন, যারা পূজারির কোনো চাওয়াই পূরণ করে না। কুরতুবীর ভাষায় এরা আওসান, অর্থাৎ প্রতিমা।"
          },
          {
            "en": "Two of the sources draw the circle differently. The Muyassar says these gods never answer because they are of the dead, or stones and trees and the like; they are unaware of the call of whoever worships them and can bring him neither benefit nor harm. Its word is simply the dead, with no one named. As-Sa'di names no object at all. He describes only their state: they hear no call from those who call them and answer no cry. That is their condition in this world, he says, and on the Day of Resurrection they will reject the partnership that was given to them.",
            "bn": "দুটি সূত্র বৃত্তটা ভিন্নভাবে আঁকে। মুয়াসসার বলে, এই উপাস্যরা কখনো সাড়া দেয় না, কারণ তারা মৃতদের অন্তর্ভুক্ত, অথবা পাথর, গাছ বা এ ধরনের কিছু। যে তাদের ইবাদত করে, তার ডাক সম্পর্কে তারা বেখবর, তার উপকার বা ক্ষতি কোনোটারই ক্ষমতা তাদের নেই। মুয়াসসারের শব্দটা শুধু 'মৃত', কারও নাম সেখানে নেই। সা'দী কোনো বস্তুর নামই নেন না। তিনি কেবল তাদের অবস্থা বর্ণনা করেন: যারা ডাকে, তাদের কোনো ডাক এরা শোনে না, কোনো আহ্বানে সাড়াও দেয় না। দুনিয়ায় এই তাদের হাল, আর কিয়ামতের দিন তাদের সঙ্গে যে শরিক করা হয়েছিল, তা তারা অস্বীকার করবে।"
          },
          {
            "en": "Al-Qurtubi, on the very next verse, widens the list further. Among those who will be enemies of their worshippers on the Day, he names the angels, and the jinn and devils who will disown those who worshipped them; the idols may be enemies as well, he adds, if life is created in them. So the sources span a range: idols of stone and wood in most of them, the dead in the Muyassar, and angels and jinn in al-Qurtubi's comment on 46:6. Each says what it says, and none of these commentaries names any particular person.",
            "bn": "ঠিক পরের আয়াতের আলোচনায় কুরতুবী তালিকাটা আরও বড় করেন। কিয়ামতের দিন যারা নিজেদের পূজারিদের শত্রু হবে, তাদের মধ্যে তিনি ফেরেশতাদের নাম নেন। নাম নেন জিন ও শয়তানদেরও, যারা নিজেদের পূজারিদের থেকে দায়মুক্তি ঘোষণা করবে। তিনি যোগ করেন, মূর্তিগুলোর মধ্যে প্রাণ সৃষ্টি করা হলে তারাও শত্রু হতে পারে। তাহলে সূত্রগুলোর পরিধি এরকম: বেশিরভাগের কাছে পাথর ও কাঠের মূর্তি, মুয়াসসারের কাছে মৃতরাও, আর ৪৬:৬ নিয়ে কুরতুবীর আলোচনায় ফেরেশতা ও জিন। প্রত্যেকে যা বলেছে তা-ই এখানে রাখা হলো, আর এই তাফসীরগুলোর কোথাও নির্দিষ্ট কোনো ব্যক্তির নাম নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken Of Like Kings",
          "bn": "রাজার মতো করে বলা"
        },
        "p": [
          {
            "en": "The grammar holds a small surprise. The verse refers to what is called with man, who, rather than ma, what, and closes with hum, they, a plural used for beings that think: wa hum 'an du'a'ihim ghafilun. At-Tabari reports an explanation, introduced with the words it was said: the gods, though lifeless, are spoken of as beings with choice and discernment are spoken of, because their worshippers had likened them to kings and princes who are waited upon, and so the speech followed the way they themselves talked. Al-Qurtubi gives the same reason in fewer words.",
            "bn": "ব্যাকরণে এখানে ছোট্ট একটা চমক আছে। যাদের ডাকা হচ্ছে, আয়াত তাদের বোঝাতে 'মা' (যা) না বলে বলেছে 'মান' (যে)। শেষে বলেছে 'হুম' (তারা), যে বহুবচন সাধারণত বুদ্ধিসম্পন্নদের জন্য: ওয়া হুম আন দু'আ-ইহিম গাফিলূন। তাবারী 'বলা হয়েছে' কথাটি দিয়ে একটি ব্যাখ্যা আনেন। উপাস্যগুলো প্রাণহীন হলেও তাদের কথা বলা হয়েছে বিচারবুদ্ধিসম্পন্ন মানুষের মতো করে। কারণ পূজারিরা তাদের তুলনা করত রাজা-আমিরদের সঙ্গে, যাদের সেবা করা হয়। তাই কথাও চলেছে তাদের নিজেদের বলার ধরন মেনে। কুরতুবীও অল্প কথায় একই কারণ বলেন।"
          },
          {
            "en": "At-Tabari treats ghafilun, unaware, the same way. Calling the idols heedless, he says, likens them to a man who is not paying attention to what is said to him: they understand nothing said to them, just as the heedless person does not take in what he is heedless of. Then he states the verse's purpose: it is a rebuke from Allah to these idolaters for their poor judgement and the ugliness of their choice, worshipping what neither reasons nor understands. The language borrows the worshippers' own picture of a royal court, and lets the listener see that the throne is empty.",
            "bn": "গাফিলূন, অর্থাৎ বেখবর, শব্দটিকেও তাবারী একইভাবে দেখেন। মূর্তিকে উদাসীন বলা মানে তাকে এমন মানুষের সঙ্গে তুলনা করা, যাকে কিছু বলা হলে সে খেয়ালই করে না। তাদের যা বলা হয় তার কিছুই তারা বোঝে না, যেমন উদাসীন মানুষ যে বিষয়ে উদাসীন তা বুঝতে পারে না। এরপর তাবারী আয়াতের উদ্দেশ্য বলে দেন: এটি ওই মুশরিকদের প্রতি আল্লাহর তিরস্কার। তাদের বিচারবুদ্ধি মন্দ, বাছাইও কুৎসিত, কারণ তারা এমন কিছুর ইবাদত করে যা বোঝে না, বুদ্ধিও রাখে না। ভাষাটা পূজারিদের নিজেদের কল্পনার রাজদরবারকেই ধার নেয়, তারপর শ্রোতাকে দেখিয়ে দেয় যে সিংহাসনটা খালি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Limit That Means Never",
          "bn": "যে সীমার মানে কখনোই না"
        },
        "p": [
          {
            "en": "Ila yawmi al-qiyamah: until the Day of Resurrection. A phrase with an end point invites a question: will they answer once that Day arrives? The commentators close that door. At-Tabari glosses it as they will never answer his call. Al-Baghawi says forever, as long as the world lasts. The Muyassar also says never. The limit is named not because an answer waits beyond it, but because it is the longest span a human being can imagine waiting. Every day of the caller's life, and every day after it until the world ends, the reply does not come.",
            "bn": "ইলা ইয়াওমিল কিয়ামাহ: কিয়ামতের দিন পর্যন্ত। শেষ সীমা আছে এমন কথা শুনলে প্রশ্ন জাগে: সেদিন এলে কি তারা সাড়া দেবে? তাফসীরকারেরা সে সম্ভাবনা নাকচ করে দেন। তাবারীর ব্যাখ্যায় এর মানে, তারা কখনোই তার ডাকে সাড়া দেবে না। বাগাভী বলেন, চিরকাল, যতদিন দুনিয়া টিকে থাকে। মুয়াসসারও বলে, কখনো না। সীমাটার উল্লেখ এ জন্য নয় যে তার ওপারে কোনো জবাব অপেক্ষা করছে। এ জন্য যে, মানুষ যত দীর্ঘ অপেক্ষা কল্পনা করতে পারে, এটাই তার শেষ মাথা। যে ডাকে, তার জীবনের প্রতিটি দিন, তারপর দুনিয়া শেষ হওয়া পর্যন্ত প্রতিটি দিন, জবাব আসে না।"
          },
          {
            "en": "As-Sa'di measures the span from the caller's side: for the whole of his stay in this world, he gains from what he calls not so much as an atom's weight of benefit. And the end point is not where answers begin. On that Day, as-Sa'di says, the called-upon will reject the partnership given to them, and 46:6 says they will become enemies. Surah Fatir puts the same sequence into a single verse, 35:14: if you call them, they do not hear your call; if they heard, they would not answer you; and on the Day of Resurrection they will deny your association.",
            "bn": "সা'দী সময়টা মাপেন যে ডাকে তার দিক থেকে: দুনিয়ায় তার পুরো অবস্থানকালে, যাকে সে ডাকে তার কাছ থেকে অণু পরিমাণ উপকারও সে পায় না। আর সীমার শেষ বিন্দুতে জবাবের শুরু হয় না। সা'দী বলেন, সেদিন যাদের ডাকা হতো তারা নিজেদের উপর আরোপিত শরিকানা অস্বীকার করবে। ৪৬:৬ আয়াত বলে, তারা শত্রু হয়ে দাঁড়াবে। সূরা ফাতিরের ৩৫:১৪ আয়াত এই পুরো ধারাটা এক আয়াতে বলে দেয়: তোমরা তাদের ডাকলে তারা তোমাদের ডাক শোনে না। শুনলেও তোমাদের সাড়া দিত না। আর কিয়ামতের দিন তোমরা যে তাদের শরিক বানিয়েছিলে, তা তারা অস্বীকার করবে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Called Become Enemies",
          "bn": "যাদের ডাকা হতো, তারাই শত্রু"
        },
        "p": [
          {
            "en": "The next verse completes the picture: and when people are gathered, they will be enemies to them and will deny their worship. At-Tabari explains: when people are gathered on the Day of Resurrection for the reckoning, the gods they used to call in this world will be their enemies, because they disown them. They will deny their worship, he says, by saying on that Day: we never commanded them to worship us, nor were we aware of their worship of us; we declare ourselves free of them before You, our Lord. The unawareness named in 46:5 is here spoken aloud.",
            "bn": "পরের আয়াত ছবিটা পূর্ণ করে: আর যখন মানুষকে একত্র করা হবে, তখন তারা হবে তাদের শত্রু, আর তাদের ইবাদতকে অস্বীকার করবে। তাবারী ব্যাখ্যা করেন: কিয়ামতের দিন হিসাবের জন্য মানুষকে যখন জড়ো করা হবে, দুনিয়ায় যে উপাস্যদের তারা ডাকত, সেগুলোই হবে তাদের শত্রু, কারণ তারা পূজারিদের থেকে দায়মুক্তি ঘোষণা করবে। ইবাদত অস্বীকার করার ধরনটাও তিনি বলেন। সেদিন তারা বলবে: আমরা তাদের আমাদের ইবাদত করতে বলিনি, তাদের ইবাদতের কথা আমরা টেরও পাইনি। হে আমাদের রব, তোমার সামনে আমরা তাদের থেকে মুক্ত। ৪৬:৫ আয়াতে যে বেখবরির কথা, এখানে তা মুখ ফুটে বলা হলো।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi both point to 28:63 to show what that denial sounds like: we declare our disassociation to You; it was not us they worshipped. Al-Qurtubi also records a second reading, introduced with it was said: the worshippers will turn hostile to what they worshipped, because it was the cause of their ruin. The Muyassar has the gods curse their worshippers, disown them, and deny any knowledge of being worshipped. As-Sa'di keeps it brief and mutual: they will curse each other and disown each other.",
            "bn": "সে অস্বীকৃতি শুনতে কেমন, তা দেখাতে বাগাভী ও কুরতুবী দুজনেই ২৮:৬৩ আয়াতের দিকে ইশারা করেন: তোমার কাছে আমরা দায়মুক্তি ঘোষণা করছি, তারা তো আমাদের ইবাদত করত না। কুরতুবী 'বলা হয়েছে' দিয়ে আরেকটি পাঠও উল্লেখ করেন: পূজারিরাই নিজেদের উপাস্যদের শত্রু হয়ে যাবে, কারণ ওরাই ছিল তাদের ধ্বংসের কারণ। মুয়াসসারের বর্ণনায় উপাস্যরা পূজারিদের অভিশাপ দেবে, তাদের থেকে মুক্ত থাকার ঘোষণা দেবে, আর তাদের ইবাদতের কোনো খবর জানার কথা অস্বীকার করবে। সা'দী সংক্ষেপে বলেন, দুই পক্ষই: তারা একে অপরকে অভিশাপ দেবে, একে অপরের থেকে মুক্ত হতে চাইবে।"
          },
          {
            "en": "Ibn Kathir sets 46:6 beside 19:81 and 19:82, where people took gods besides Allah to be a source of honour for them, and are told: no, they will deny their worship and be opponents against them. He comments that they will betray them when they need them most. He adds the words of Ibrahim (AS) in 29:25: on the Day of Resurrection you will deny each other and curse each other. The hope placed in the called-upon is not only left unanswered. On the Day it turns around and faces whoever hoped.",
            "bn": "ইবন কাসীর ৪৬:৬ আয়াতকে রাখেন ১৯:৮১ ও ১৯:৮২ আয়াতের পাশে। সেখানে মানুষ আল্লাহকে বাদ দিয়ে উপাস্য গ্রহণ করেছিল, যাতে তারা তাদের সম্মানের উৎস হয়। জবাব আসে: কখনো না, তারা তাদের ইবাদত অস্বীকার করবে আর তাদের বিরোধী হয়ে দাঁড়াবে। ইবন কাসীর মন্তব্য করেন, যখন তাদের সবচেয়ে বেশি দরকার, তখনই তারা বিশ্বাসঘাতকতা করবে। তিনি ২৯:২৫ আয়াত থেকে ইবরাহীম (আঃ)-এর কথাও আনেন: কিয়ামতের দিন তোমরা একে অপরকে অস্বীকার করবে, একে অপরকে অভিশাপ দেবে। যাদের ডাকা হতো, তাদের উপর রাখা আশা শুধু অপূর্ণই থাকে না। সেদিন তা ঘুরে দাঁড়ায় আশাকারীর বিরুদ্ধেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Calling, Then Called Worship",
          "bn": "ডাকার আরেক নাম ইবাদত"
        },
        "p": [
          {
            "en": "Read the two verses together and a change of word stands out. 46:5 speaks of du'a'ihim, their calling. 46:6, about the same people and the same act, speaks of 'ibadatihim, their worship. What the caller did in this world is described as calling; what the called-upon deny on the Day is described as worship. The commentators move between the two words in the same way. At-Tabari moves from one who calls on gods besides Allah to a rebuke for what they chose in their worship. The Muyassar speaks of the call of whoever worships them.",
            "bn": "দুটি আয়াত একসঙ্গে পড়লে একটি শব্দবদল চোখে পড়ে। ৪৬:৫ আয়াত বলে দু'আ-ইহিম, তাদের ডাকা। ৪৬:৬ আয়াত সেই একই মানুষ আর একই কাজের কথা বলে 'ইবাদাতিহিম' শব্দে, অর্থাৎ তাদের ইবাদত। দুনিয়ায় যে কাজকে বলা হয়েছে ডাকা, কিয়ামতের দিন উপাস্যরা সেটাকেই অস্বীকার করে ইবাদত বলে। তাফসীরকারেরাও এভাবে এক শব্দ থেকে অন্য শব্দে যান। তাবারী শুরু করেন আল্লাহকে বাদ দিয়ে উপাস্যদের ডাকার কথা দিয়ে, তারপর তিরস্কার করেন তাদের ইবাদতের বাছাইকে। মুয়াসসার বলে, যে তাদের ইবাদত করে তার ডাকের কথা।"
          },
          {
            "en": "A hadith names the same link outright. At-Tirmidhi records from an-Nu'man ibn Bashir that the Prophet ﷺ, on the words Your Lord said: call on Me, I will answer you, said: \"Supplication is worship,\" and recited the verse up to its word humbled. At-Tirmidhi grades it hasan sahih (Tirmidhi 2969). It is narrated on 40:60, not on this verse, and none of the commentaries read here attaches a hadith or an occasion of revelation to 46:5. It is quoted here only because it states the link that 46:5 and 46:6 show.",
            "bn": "একটি হাদীস এই সম্পর্কটা সরাসরি বলে দেয়। তিরমিযী নু'মান ইবন বাশীর (রাঃ) থেকে বর্ণনা করেন: 'তোমাদের রব বলেছেন, আমাকে ডাকো, আমি সাড়া দেব', এই আয়াত প্রসঙ্গে নবী ﷺ বলেছেন: \"দোয়াই ইবাদত।\" তারপর তিনি আয়াতটি 'লাঞ্ছিত হয়ে' শব্দ পর্যন্ত তিলাওয়াত করেন। তিরমিযী একে হাসান সহীহ বলেছেন (তিরমিযী ২৯৬৯)। হাদীসটি ৪০:৬০ আয়াত প্রসঙ্গে বর্ণিত, এই আয়াত প্রসঙ্গে নয়। এখানে পড়া কোনো তাফসীর ৪৬:৫ আয়াতের সঙ্গে কোনো হাদীস বা শানে নুযূল যুক্ত করেনি। হাদীসটি এখানে আনা হলো কেবল এ কারণে যে, ৪৬:৫ ও ৪৬:৬ আয়াত যে সম্পর্ক দেখায়, এটি সে কথাই স্পষ্ট করে বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken to Makkah's Idolaters",
          "bn": "মক্কার মূর্তিপূজকদের উদ্দেশে"
        },
        "p": [
          {
            "en": "Whom did the verse first address? Ibn Kathir notes that the surah was revealed in Makkah, and he places 46:4 to 46:6 under the heading refuting the idolaters, reading the command Say as spoken to these idolaters who worship others besides Allah. At-Tabari calls the verse a rebuke from Allah to these idolaters. In the sources, then, the verse speaks to the idol worshippers of the Prophet's own time ﷺ, people who had taken gods besides Allah, likened them to kings, and could bring no scripture and no trace of knowledge for doing so.",
            "bn": "আয়াতটি প্রথমে কাদের উদ্দেশে বলা? ইবন কাসীর উল্লেখ করেন, সূরাটি মক্কায় অবতীর্ণ। ৪৬:৪ থেকে ৪৬:৬ আয়াতকে তিনি রাখেন 'মূর্তিপূজকদের খণ্ডন' শিরোনামের নিচে, আর 'বলো' আদেশটিকে পড়েন আল্লাহকে বাদ দিয়ে অন্যের ইবাদতকারী ওই মূর্তিপূজকদের প্রতি বলা কথা হিসেবে। তাবারী আয়াতটিকে বলেন ওই মুশরিকদের প্রতি আল্লাহর তিরস্কার। সূত্রগুলো অনুযায়ী তাই আয়াতটি কথা বলছে নবী ﷺ-এর সময়ের মূর্তিপূজকদের সঙ্গে। তারা আল্লাহকে বাদ দিয়ে উপাস্য গ্রহণ করেছিল, তাদের তুলনা করত রাজাদের সঙ্গে, অথচ এর পক্ষে কোনো কিতাব বা জ্ঞানের কোনো চিহ্ন আনতে পারেনি।"
          },
          {
            "en": "That needs saying plainly. The verse describes what it describes, and it licenses nothing against any living person or community. It is not a verdict on any present-day Muslim group or practice, and this article applies it to none; no suspicion, insult or charge of unbelief against anyone can be drawn from it here. The Muyassar's mention of the dead is reported as its description of what was called on, and is carried no further. What the verse asks of each reader is to search his own heart, not his neighbour's.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত যা বর্ণনা করে, তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। এটি আজকের কোনো মুসলিম দল বা কোনো আমলের উপর রায় নয়, আর এই লেখাও একে কারও উপর প্রয়োগ করছে না। এখান থেকে কারও প্রতি সন্দেহ, কটূক্তি বা কুফরের অভিযোগ টানার সুযোগ নেই। মুয়াসসার যে মৃতদের কথা বলেছে, তা এখানে আনা হয়েছে কেবল যাদের ডাকা হতো তাদের বর্ণনা হিসেবে, এর বেশি নয়। আয়াত প্রত্যেক পাঠকের কাছে চায় নিজের অন্তর খুঁজে দেখতে, প্রতিবেশীর অন্তর নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Who Hears",
          "bn": "যিনি শোনেন"
        },
        "p": [
          {
            "en": "At-Tabari's rebuke has a second half that is easy to miss. The idolaters chose what understands nothing, he says, and left the worship of the One from whom come all the blessings they enjoy, and to whom they cry for help when needs and calamities come down on them. The verse's dark picture outlines its opposite. Everything the idols lack, hearing, awareness, the power to answer, belongs to Allah. Elsewhere the Qur'an says it outright: your Lord says, call on Me, I will answer you (40:60); and I am near, I answer the call of the caller when he calls on Me (2:186).",
            "bn": "তাবারীর তিরস্কারের দ্বিতীয় একটা অংশ আছে, যা সহজেই চোখ এড়িয়ে যায়। তিনি বলেন, মুশরিকরা বেছে নিয়েছিল এমন কিছু যা কিছুই বোঝে না। আর ছেড়ে দিয়েছিল তাঁর ইবাদত, যাঁর কাছ থেকে আসে তাদের ভোগ করা সব নিয়ামত, আর প্রয়োজন ও বিপদ নেমে এলে যাঁর কাছে তারা ফরিয়াদ করে। আয়াতের অন্ধকার ছবিটাই তার উল্টো দিকের রেখা এঁকে দেয়। মূর্তির যা কিছু নেই, শোনা, খবর রাখা, সাড়া দেওয়ার ক্ষমতা, সবই আল্লাহর আছে। কুরআন অন্যত্র সরাসরি বলে: তোমাদের রব বলেন, আমাকে ডাকো, আমি সাড়া দেব (৪০:৬০)। আর বলে: আমি কাছেই আছি, ডাকনেওয়ালা যখন আমাকে ডাকে, আমি তার ডাকে সাড়া দিই (২:১৮৬)।"
          },
          {
            "en": "So the verse holds a question even for a reader who has never bowed to a stone. Ibn Kathir's phrase, that the false gods betray their worshippers when they need them most, is a test every hope can be put to: will this still be there on the Day I need it most? A person can call on Allah with the tongue while the heart leans elsewhere. The verse invites the opposite: to call on the One who is never unaware of a call, and to call as one who expects to be heard.",
            "bn": "তাই যে পাঠক কখনো পাথরের সামনে মাথা নত করেননি, তাঁর জন্যও আয়াতে একটা প্রশ্ন রয়ে গেছে। ইবন কাসীর বলেছেন, মিথ্যা উপাস্যরা পূজারিদের সঙ্গে বিশ্বাসঘাতকতা করে ঠিক তখন, যখন তাদের সবচেয়ে বেশি দরকার। প্রতিটি আশাকে এই কষ্টিপাথরে যাচাই করা যায়: যেদিন আমার সবচেয়ে বেশি প্রয়োজন হবে, সেদিন কি এটা পাশে থাকবে? মুখে আল্লাহকে ডেকেও মানুষের মন অন্য কোথাও ভর দিয়ে থাকতে পারে। আয়াতের আহ্বান উল্টোটা: তাঁকে ডাকুন, যিনি কোনো ডাক থেকে কখনো বেখবর নন। আর ডাকুন এমনভাবে, যেন জানেন যে তিনি শুনছেন।"
          }
        ]
      }
    ]
  },
  "46:6": {
    "sections": [
      {
        "h": {
          "en": "Nine Words, Two Parties",
          "bn": "নয় শব্দ, দুই পক্ষ"
        },
        "p": [
          {
            "en": "Wa idha hushira an-nasu kanu lahum a'da'an wa kanu bi-'ibadatihim kafirin: and when the people are gathered, they will be enemies to them, and they will be deniers of their worship. Nine Arabic words, and none of them names who is meant by they or by them. The commentators set the scene first. At-Tabari: when people are gathered on the Day of Resurrection for the standing of the reckoning. The Muyassar: gathered for the reckoning and the recompense. Al-Qurtubi says only that the Day of Resurrection is meant.",
            "bn": "ওয়া ইযা হুশিরান নাসু কানূ লাহুম আ'দাআন ওয়া কানূ বি'ইবাদাতিহিম কাফিরীন: আর যখন মানুষকে একত্র করা হবে, তারা হবে তাদের শত্রু, আর তারা তাদের ইবাদত অস্বীকার করবে। আরবিতে মাত্র নয়টি শব্দ। অথচ 'তারা' কারা আর 'তাদের' বলতে কাদের বোঝানো হচ্ছে, কোনো শব্দেই তার নাম নেই। তাফসীরকারেরা আগে দৃশ্যটা সাজিয়ে দেন। তাবারী বলেন, কিয়ামতের দিন হিসাবের জন্য দাঁড়ানোর জায়গায় যখন মানুষকে জড়ো করা হবে। মুয়াসসার বলে, হিসাব আর প্রতিদানের জন্য জড়ো করা হবে। কুরতুবী শুধু এটুকু বলেন যে এখানে কিয়ামতের দিন উদ্দেশ্য।"
          },
          {
            "en": "The verse carries on from 46:5, which asked who could be more astray than one who calls, besides Allah, on what will not answer him until the Day of Resurrection, and which closed: and they are unaware of their calling. That verse left two parties on the stage, the callers and the called. 46:6 then speaks of both with the same plural, twice. This article follows one narrow question through the commentaries fetched for this verse: on that Day, who turns against whom, and what exactly is denied?",
            "bn": "আয়াতটি ৪৬:৫-এর ধারাবাহিকতা। সেখানে প্রশ্ন ছিল: যে আল্লাহকে ছেড়ে এমন কাউকে ডাকে যে কিয়ামত পর্যন্তও তার ডাকে সাড়া দেবে না, তার চেয়ে বড় পথভ্রষ্ট আর কে? আয়াতটি শেষ হয়েছিল এই কথায়: আর তারা তাদের ডাক সম্পর্কে বেখবর। মঞ্চে তখন দুই পক্ষ, যারা ডাকে আর যাদের ডাকা হয়। ৪৬:৬ দুই পক্ষের কথাই বলে একই বহুবচন দিয়ে, দুবার। এ লেখা এই আয়াতের জন্য সংগৃহীত তাফসীরগুলোর ভেতর দিয়ে একটিমাত্র প্রশ্ন অনুসরণ করবে: সেদিন কে কার বিরুদ্ধে দাঁড়াবে, আর ঠিক কী অস্বীকার করা হবে?"
          }
        ]
      },
      {
        "h": {
          "en": "A Pronoun Read Three Ways",
          "bn": "এক সর্বনাম, তিন রকম পাঠ"
        },
        "p": [
          {
            "en": "Most of the sources read the first clause one way. For at-Tabari, the gods they used to call on in this world will be enemies to them, because they disown them. The Muyassar says the same: the gods they used to call on will be their enemies, cursing them and disowning them. Al-Qurtubi opens with it too: these worshipped ones will be enemies of the disbelievers on the Day of Resurrection. On this reading, they means the called and them means the callers, and both clauses share one subject.",
            "bn": "বেশির ভাগ উৎস প্রথম অংশটি একইভাবে পড়ে। তাবারীর মতে, দুনিয়ায় যেসব উপাস্যকে তারা ডাকত, সেগুলোই হবে তাদের শত্রু, কারণ সেগুলো তাদের থেকে সম্পর্ক ছিন্ন করবে। মুয়াসসারও তাই বলে: যাদের তারা ডাকত, তারা হবে তাদের শত্রু, তাদের অভিশাপ দেবে আর তাদের সঙ্গে সম্পর্ক অস্বীকার করবে। কুরতুবীও শুরু করেন এ ব্যাখ্যা দিয়ে: এই উপাস্যরা কিয়ামতের দিন কাফিরদের শত্রু হবে। এ পাঠে 'তারা' মানে যাদের ডাকা হত, আর 'তাদের' মানে যারা ডাকত। দুই অংশেরই কর্তা তখন একই।"
          },
          {
            "en": "Al-Qurtubi then records a second reading, introduced with the words it was said: the worshippers will turn hostile to what they worshipped, because those objects were the cause of their ruin. The direction is now reversed. They becomes the callers, and them the called. Yet in the same sentence al-Qurtubi gives the second clause to the worshipped: the worshipped denied their worship. On this reading the enmity of the first half comes from the worshippers, the denial of the second half from the worshipped, and the hostility runs both ways.",
            "bn": "এরপর কুরতুবী 'বলা হয়েছে' কথাটি দিয়ে আরেকটি পাঠ উল্লেখ করেন: ইবাদতকারীরাই তাদের উপাস্যদের শত্রু হয়ে যাবে, কারণ এগুলোই ছিল তাদের ধ্বংসের কারণ। এখানে দিক উল্টে গেল। 'তারা' এখন যারা ডাকত, আর 'তাদের' মানে যাদের ডাকা হত। তবু একই বাক্যে কুরতুবী দ্বিতীয় অংশটি উপাস্যদের দিকেই রাখেন: উপাস্যরা তাদের ইবাদত অস্বীকার করেছে। এ পাঠে প্রথম অংশের শত্রুতা আসে ইবাদতকারীদের দিক থেকে, আর দ্বিতীয় অংশের অস্বীকার আসে উপাস্যদের দিক থেকে। বৈরিতা তখন দুই দিকেই।"
          },
          {
            "en": "As-Sa'di does not pick a direction at all. His whole gloss on the first clause is that they will curse each other and disown each other, a hostility with no side singled out; on the second clause he adds nothing to the verse's own words. So three readings stand side by side in these commentaries: the called turn on the callers, the callers turn on the called, and each turns on the other. The sources record them without a verdict, and this article leaves them that way.",
            "bn": "সা'দী কোনো দিকই বেছে নেন না। প্রথম অংশের ব্যাখ্যায় তাঁর পুরো কথা এটুকু: তারা একে অপরকে অভিশাপ দেবে, একে অপরের সঙ্গে সম্পর্ক অস্বীকার করবে। কোনো এক পক্ষকে আলাদা করে দোষী করা হয়নি। দ্বিতীয় অংশে তিনি আয়াতের নিজের শব্দের বাইরে কিছু যোগ করেননি। ফলে সংগৃহীত তাফসীরে তিনটি পাঠ পাশাপাশি দাঁড়িয়ে আছে: উপাস্যরা ইবাদতকারীদের বিরুদ্ধে, ইবাদতকারীরা উপাস্যদের বিরুদ্ধে, আর প্রত্যেকে প্রত্যেকের বিরুদ্ধে। উৎসগুলো কোনো রায় না দিয়েই এগুলো উল্লেখ করেছে, এ লেখাও সেভাবেই রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Enmity Made of Words",
          "bn": "কথায় গড়া শত্রুতা"
        },
        "p": [
          {
            "en": "What does the enmity consist of? None of the commentaries fetched describes a fight. At-Tabari gives a single reason for it: they disown them. The Muyassar names three acts: the gods curse their worshippers, disown them, and deny any knowledge of being worshipped. As-Sa'di names two, cursing and disowning, done by each side to the other. Al-Qurtubi assigns the acts by group: the jinn and the devils will disown, tomorrow, those who worshipped them, and they will curse one another.",
            "bn": "শত্রুতাটা আসলে কী? সংগৃহীত কোনো তাফসীরেই লড়াইয়ের বর্ণনা নেই। তাবারী এর একটাই কারণ বলেন: তারা তাদের থেকে সম্পর্ক ছিন্ন করবে। মুয়াসসার তিনটি কাজের কথা বলে: উপাস্যরা তাদের ইবাদতকারীদের অভিশাপ দেবে, তাদের সঙ্গে সম্পর্ক অস্বীকার করবে, আর তাদের ইবাদত সম্পর্কে কিছু জানার কথাই অস্বীকার করবে। সা'দী বলেন দুটি কাজের কথা, অভিশাপ আর সম্পর্ক ছিন্ন করা, যা দুই পক্ষ একে অপরের প্রতি করবে। কুরতুবী কাজগুলো দল ধরে ভাগ করেন: জিন আর শয়তানরা আগামীকাল তাদের ইবাদতকারীদের থেকে সম্পর্ক ছিন্ন করবে, আর তারা একে অপরকে অভিশাপ দেবে।"
          },
          {
            "en": "In these commentaries, then, the enmity is spoken. It is a declaration of distance, made at the place of reckoning, the reverse of the closeness the worshipper had imagined. One root, b-r-', runs through nearly every gloss: yatabarra'una in at-Tabari, tatabarra'u in the Muyassar, yatabarra'u in as-Sa'di, yatabarra'una again in al-Qurtubi. The worshipper had treated the called as a patron who would claim him as his own. On the Day, the word the sources keep returning to is a word of release: we are clear of them.",
            "bn": "তাহলে এসব তাফসীরে শত্রুতা প্রকাশ পায় কথায়। হিসাবের জায়গায় দাঁড়িয়ে দূরত্বের ঘোষণা, ইবাদতকারী যে ঘনিষ্ঠতার কল্পনা করেছিল তার ঠিক উল্টো। প্রায় প্রতিটি ব্যাখ্যায় একটি ধাতু ঘুরে ফিরে আসে, ব-র-আ: তাবারীতে ইয়াতাবাররাঊন, মুয়াসসারে তাতাবাররাউ, সা'দীতে ইয়াতাবাররাউ, কুরতুবীতে আবার ইয়াতাবাররাঊন। ইবাদতকারী ভেবেছিল, যাদের সে ডাকছে তারা তার অভিভাবক, সময় এলে তাকে আপন বলে দাবি করবে। অথচ সেদিনের জন্য উৎসগুলো বারবার যে কথায় ফিরে আসে, তা দায়মুক্তির কথা: তাদের সঙ্গে আমাদের কোনো সম্পর্ক নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Angels, Jinn and Stone",
          "bn": "ফেরেশতা, জিন আর পাথর"
        },
        "p": [
          {
            "en": "Al-Qurtubi is the only source fetched here that sorts the worshipped into kinds. The angels, he says, will be enemies of the disbelievers. The jinn and the devils will disown those who worshipped them, and they will curse one another. The idols, he allows, may also be enemies of the disbelievers who worshipped them, on the supposition that life is created in them, and he gives a verse as his evidence: we declare our disassociation to You; it was not us they worshipped (28:63).",
            "bn": "সংগৃহীত উৎসগুলোর মধ্যে কেবল কুরতুবীই উপাস্যদের ধরন অনুযায়ী ভাগ করেন। তিনি বলেন, ফেরেশতারা হবে কাফিরদের শত্রু। জিন আর শয়তানরা তাদের ইবাদতকারীদের থেকে সম্পর্ক ছিন্ন করবে, আর একে অপরকে অভিশাপ দেবে। মূর্তিগুলোর ব্যাপারে তিনি সম্ভাবনা রাখেন যে সেগুলোও তাদের পূজারি কাফিরদের শত্রু হতে পারে, যদি ধরে নেওয়া হয় যে সেগুলোর মধ্যে প্রাণ সৃষ্টি করা হবে। প্রমাণ হিসেবে তিনি একটি আয়াত আনেন: আমরা আপনার কাছে তাদের থেকে দায়মুক্তি ঘোষণা করছি, তারা আমাদের ইবাদত করত না (২৮:৬৩)।"
          },
          {
            "en": "This list needs a careful reading. The angels never asked anyone to worship them and did nothing wrong. Their enmity in al-Qurtubi's sentence is best read as a stand against what was done in their name, not as a share in its fault. The same holds for any righteous person who was made an object of worship without his consent. The fault the verse exposes lies in the worship itself, and the blame stays there, not on those to whom it was wrongly directed.",
            "bn": "এ তালিকা সাবধানে পড়া দরকার। ফেরেশতারা কখনো কাউকে তাদের ইবাদত করতে বলেননি, কোনো অন্যায়ও করেননি। কুরতুবীর বাক্যে তাদের শত্রুতাকে তাই বোঝা উচিত তাদের নামে যা করা হয়েছে তার বিরুদ্ধে অবস্থান হিসেবে। সেই দোষে তাদের কোনো ভাগ নেই। যে নেককার মানুষকে তার সম্মতি ছাড়া উপাস্য বানানো হয়েছে, তার বেলায়ও একই কথা। আয়াত যে দোষ সামনে আনে, তা ইবাদতের দোষ। দায় সেখানেই থাকে, যাদের দিকে অন্যায়ভাবে ইবাদত ফেরানো হয়েছিল তাদের উপর নয়।"
          },
          {
            "en": "The idols are the hardest case, since stone does not speak. Ibn Kathir's abridged commentary, in its passage grouping 46:1 to 46:6, calls them inanimate, senseless stones that can neither hear nor see. Al-Qurtubi meets the difficulty with his condition, 'ala taqdir khalq al-hayah laha: on the supposition that life is created in them. He does not say that it will happen. He says the verse may be read that way, and offers 28:63 to show what such speech would sound like.",
            "bn": "সবচেয়ে কঠিন প্রশ্ন মূর্তিগুলো নিয়ে, কারণ পাথর কথা বলে না। ইবন কাসীরের সংক্ষিপ্ত তাফসীর, ৪৬:১ থেকে ৪৬:৬ একসঙ্গে আলোচনার অংশে, এগুলোকে বলে প্রাণহীন, বোধহীন পাথর, যা শুনতেও পায় না, দেখতেও পায় না। কুরতুবী সমস্যাটির মুখোমুখি হন একটি শর্ত দিয়ে: আলা তাকদীরি খালকিল হায়াতি লাহা, অর্থাৎ এগুলোর মধ্যে প্রাণ সৃষ্টি করা হবে ধরে নিলে। তিনি বলেন না যে তা ঘটবেই। তিনি বলেন, আয়াতটিকে এভাবেও পড়া যায়। আর এমন কথা শুনতে কেমন হবে, তা দেখাতে তিনি ২৮:৬৩ আয়াত আনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Shapes of Denial",
          "bn": "অস্বীকারের তিন রূপ"
        },
        "p": [
          {
            "en": "The second clause ends on kafirin. A reader who knows the word mainly as disbelievers may stumble here, and the commentators steady the meaning. At-Tabari glosses it as jahidin, deniers, and al-Baghawi gives the same single word. Al-Qurtubi writes that the worshipped jahada, denied, their worship. So the called are not said to disbelieve in anything. They are said to deny, to refuse to own, the worship that had been aimed at them. In the sources, what they deny takes three shapes.",
            "bn": "দ্বিতীয় অংশ শেষ হয় কাফিরীন শব্দে। যিনি শব্দটিকে মূলত 'অবিশ্বাসী' অর্থে চেনেন, তিনি এখানে থমকে যেতে পারেন। তাফসীরকারেরা অর্থটা স্থির করে দেন। তাবারী এর ব্যাখ্যা দেন জাহিদীন দিয়ে, অর্থাৎ অস্বীকারকারী। বাগাভীও ঠিক এই একটি শব্দই দেন। কুরতুবী লেখেন, উপাস্যরা তাদের ইবাদত জাহাদা, অর্থাৎ অস্বীকার করেছে। তাই উপাস্যদের সম্পর্কে বলা হচ্ছে না যে তারা কোনো কিছুতে অবিশ্বাস করবে। বলা হচ্ছে, তাদের দিকে যে ইবাদত ফেরানো হয়েছিল, তারা তার দায় নিতে অস্বীকার করবে। উৎসগুলোতে এই অস্বীকারের তিনটি রূপ পাওয়া যায়।"
          },
          {
            "en": "The first is a denial of command. In at-Tabari's account the gods will say on that Day: we never ordered them to worship us. The second is a denial of knowledge: nor were we aware of their worship of us, in at-Tabari's words, while the Muyassar has them deny any knowledge of being worshipped. The two do different work. The first clears the called of having wanted the worship; the second clears them of having even known of it, which recalls the unawareness named at the close of 46:5.",
            "bn": "প্রথমটি হুকুমের অস্বীকার। তাবারীর বর্ণনায় সেদিন উপাস্যরা বলবে: আমরা তাদের আমাদের ইবাদত করতে বলিনি। দ্বিতীয়টি জানার অস্বীকার। তাবারীর ভাষায়: তারা যে আমাদের ইবাদত করত, তা আমরা টেরও পাইনি। মুয়াসসারেও উপাস্যরা ইবাদতের কোনো খবর জানার কথা অস্বীকার করে। দুটির কাজ আলাদা। প্রথমটি দেখায়, উপাস্যরা এ ইবাদত চায়নি। দ্বিতীয়টি দেখায়, তারা এর কথা জানতই না। এটি মনে করিয়ে দেয় ৪৬:৫-এর শেষে বলা সেই বেখবর থাকার কথা।"
          },
          {
            "en": "The third shape comes through the verse that al-Baghawi and al-Qurtubi both cite, 28:63: it was not us they worshipped. That reaches further than command or knowledge. Read plainly, it disowns not only the worship but the claim that they were ever its object. Al-Baghawi offers the verse as bayanuhu, the plain statement of what the denial means. Al-Qurtubi offers it as evidence for his reading about the idols. One verse thus serves two commentators for two purposes.",
            "bn": "তৃতীয় রূপটি আসে সেই আয়াতের মাধ্যমে, যা বাগাভী ও কুরতুবী দুজনেই উল্লেখ করেন, ২৮:৬৩: তারা আমাদের ইবাদত করত না। এ কথা হুকুম বা জানার চেয়েও গভীরে যায়। সোজা করে পড়লে এখানে শুধু ইবাদতকেই অস্বীকার করা হচ্ছে না, তারাই যে সেই ইবাদতের লক্ষ্য ছিল, সে দাবিটাও নাকচ করা হচ্ছে। বাগাভী আয়াতটিকে আনেন বায়ানুহু হিসেবে, অর্থাৎ অস্বীকারের মানে কী, তার স্পষ্ট বিবরণ। কুরতুবী আনেন মূর্তি সম্পর্কে তাঁর ব্যাখ্যার প্রমাণ হিসেবে। এভাবে একই আয়াত দুই তাফসীরকারের দুই কাজে লাগে।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken to Their Lord",
          "bn": "কথা তাদের রবের উদ্দেশে"
        },
        "p": [
          {
            "en": "One small word in these glosses changes the scene. At-Tabari's gods do not turn to their worshippers and say: we are clear of you. They say: tabarra'na ilayka minhum ya rabbana, we declare ourselves free of them before You, our Lord. The verse that al-Baghawi and al-Qurtubi cite turns the same way: tabarra'na ilayka, we declare our disassociation to You. In both, the disowning is addressed to Allah. The worshippers hear it, but they are not the ones spoken to.",
            "bn": "এসব ব্যাখ্যার একটি ছোট্ট শব্দ পুরো দৃশ্যটা বদলে দেয়। তাবারীর বর্ণনায় উপাস্যরা ইবাদতকারীদের দিকে ফিরে বলে না: তোমাদের সঙ্গে আমাদের সম্পর্ক নেই। তারা বলে: তাবাররা'না ইলাইকা মিনহুম ইয়া রাব্বানা, হে আমাদের রব, আপনার কাছে আমরা তাদের থেকে দায়মুক্তি ঘোষণা করছি। বাগাভী ও কুরতুবী যে আয়াত উল্লেখ করেন, তাতেও একই দিক: তাবাররা'না ইলাইকা, আপনার কাছে আমরা দায়মুক্তি ঘোষণা করছি। দুই জায়গাতেই সম্পর্ক ছিন্ন করার কথাটা বলা হচ্ছে আল্লাহকে। ইবাদতকারীরা তা শোনে ঠিকই, কিন্তু তাদের উদ্দেশে কেউ কিছু বলছে না।"
          },
          {
            "en": "That fits the moment the sources describe. People are gathered, in at-Tabari's phrase, for the standing of the reckoning. Whatever the worshipper had imagined the called to be, they now stand as servants answering to their Lord, and the only words given to them are words spoken to Him. The worshipper had placed them between himself and Allah. On the Day they step out of that place, and he is left facing the reckoning with nothing standing in between.",
            "bn": "উৎসগুলো যে মুহূর্তের বর্ণনা দেয়, তার সঙ্গে এটা মিলে যায়। তাবারীর ভাষায়, মানুষকে জড়ো করা হয় হিসাবের জন্য দাঁড়ানোর জায়গায়। ইবাদতকারী তার উপাস্যদের যা-ই ভেবে থাকুক, সেদিন তারা দাঁড়িয়ে আছে বান্দা হিসেবে, নিজেদের রবের কাছে জবাবদিহি করতে। তাদের মুখে যে কথা দেওয়া হয়েছে, তা কেবল তাঁরই উদ্দেশে বলা। ইবাদতকারী তাদের বসিয়েছিল নিজের আর আল্লাহর মাঝখানে। সেদিন তারা সেই জায়গা ছেড়ে সরে দাঁড়ায়। আর সে হিসাবের মুখোমুখি হয় একা, মাঝখানে আর কেউ থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Dignity Turned to Opposition",
          "bn": "মর্যাদার আশা, প্রতিপক্ষের পরিণাম"
        },
        "p": [
          {
            "en": "Ibn Kathir explains 46:6 almost wholly through other verses. The first is 19:81 and 19:82: they have taken gods besides Allah, that they might give them dignity; no, they will deny their worship of them and will be opponents to them. The second of these uses the same root and the same object as 46:6, sayakfuruna bi-'ibadatihim, and names the same reversal. His own comment fills a single line: they will betray them when they need them the most.",
            "bn": "ইবন কাসীর ৪৬:৬-এর ব্যাখ্যা দেন প্রায় পুরোটাই অন্য আয়াত দিয়ে। প্রথমটি ১৯:৮১ ও ১৯:৮২: তারা আল্লাহকে ছেড়ে উপাস্য গ্রহণ করেছে, যাতে সেগুলো তাদের মর্যাদা দেয়। কখনো নয়, সেগুলো তাদের ইবাদত অস্বীকার করবে আর তাদের প্রতিপক্ষ হয়ে দাঁড়াবে। দ্বিতীয় আয়াতে ৪৬:৬-এর মতোই একই ধাতু আর একই কর্ম আছে, সাইয়াকফুরূনা বি'ইবাদাতিহিম, আর একই উল্টে যাওয়ার কথা আছে। তাঁর নিজের মন্তব্য মাত্র এক লাইনের: যখন তাদের সবচেয়ে বেশি প্রয়োজন হবে, তখনই সেগুলো তাদের সঙ্গে বিশ্বাসঘাতকতা করবে।"
          },
          {
            "en": "Set the two passages side by side, and the small word lahum, for them, carries the point. In 19:81 the gods were taken li-yakunu lahum 'izzan, to be dignity for them. In 46:6 they become lahum a'da'an, enemies to them. One preposition holds both the hope and the outcome. Ibn Kathir's word betrayal names the gap between them: what was taken on as strength turns against its owner, and it turns at the hour of greatest need, when no time is left to look for another support.",
            "bn": "দুটি জায়গা পাশাপাশি রাখলে ছোট্ট শব্দ লাহুম, অর্থাৎ 'তাদের জন্য', আসল কথাটা ধরিয়ে দেয়। ১৯:৮১-তে উপাস্য গ্রহণ করা হয়েছিল লিয়াকূনূ লাহুম 'ইয্যান, যাতে সেগুলো তাদের জন্য মর্যাদা হয়। ৪৬:৬-এ সেগুলোই হয়ে যায় লাহুম আ'দাআন, তাদের জন্য শত্রু। একই অব্যয়ের মধ্যে আশা আর পরিণাম দুটোই ধরা আছে। ইবন কাসীরের 'বিশ্বাসঘাতকতা' শব্দটি এই দুইয়ের ফারাকের নাম। যাকে শক্তি ভেবে আঁকড়ে ধরা হয়েছিল, সে-ই মালিকের বিরুদ্ধে দাঁড়ায়। আর তা ঘটে প্রয়োজনের চরম মুহূর্তে, যখন অন্য কোনো আশ্রয় খোঁজার সময় আর থাকে না।"
          },
          {
            "en": "His second verse moves the enmity sideways. Ibrahim (AS) tells his people in 29:25: you have taken only idols besides Allah; the love between you is only in the life of this world; on the Day of Resurrection you shall disown each other and curse each other, and your abode will be the Fire, and you shall have no helpers. Here the idols are the bond that holds a community together, and on the Day that bond comes apart among the worshippers themselves. As-Sa'di's gloss shares its mutual cursing.",
            "bn": "তাঁর দ্বিতীয় আয়াতটি শত্রুতাকে পাশের দিকে সরিয়ে নেয়। ইবরাহীম (আঃ) ২৯:২৫ আয়াতে তাঁর কওমকে বলেন: তোমরা আল্লাহকে ছেড়ে কেবল মূর্তিগুলোকে গ্রহণ করেছ। তোমাদের পারস্পরিক ভালোবাসা শুধু দুনিয়ার জীবন পর্যন্ত। কিয়ামতের দিন তোমরা একে অপরকে অস্বীকার করবে, একে অপরকে অভিশাপ দেবে। তোমাদের ঠিকানা হবে আগুন, আর তোমাদের কোনো সাহায্যকারী থাকবে না। এখানে মূর্তিগুলো একটি সমাজকে বেঁধে রাখার বন্ধন। সেদিন সেই বন্ধন ছিঁড়ে যায় ইবাদতকারীদের নিজেদের মধ্যেই। সা'দীর ব্যাখ্যাতেও আছে এই পারস্পরিক অভিশাপ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Test Before the Day",
          "bn": "সেদিনের আগেই পরীক্ষা"
        },
        "p": [
          {
            "en": "Whom does the verse describe? In the sources, those who worshipped gods besides Allah, standing at the gathering, and Ibn Kathir's abridged commentary places the passage under the heading refuting the idolaters. The verse describes what it describes, and it licenses nothing against any living person or community: no insult, suspicion or charge of unbelief against anyone can be drawn from it here. None of the commentaries fetched for this verse attaches a hadith or an occasion of revelation to it, and none is offered here.",
            "bn": "আয়াতটি কাদের বর্ণনা দেয়? উৎসগুলোর মতে, যারা আল্লাহকে ছেড়ে অন্য উপাস্যের ইবাদত করেছে, হাশরের ময়দানে দাঁড়ানো সেই মানুষদের। ইবন কাসীরের সংক্ষিপ্ত তাফসীর অংশটিকে রেখেছে মুশরিকদের খণ্ডন শিরোনামের নিচে। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। এখান থেকে কারও প্রতি অপমান, সন্দেহ বা কুফরের অভিযোগ টানা যায় না। এই আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদীস বা শানে নুযূল যুক্ত করেনি, তাই এখানেও কিছু আনা হয়নি।"
          },
          {
            "en": "What the verse gives a reader is a test to run on himself before that Day. Ibn Kathir's phrase supplies the measure: will this betray me when I need it most? It can be put to every hope a person carries: someone whose approval he lives for, a status he guards, a cause he serves for something other than Allah. The test is not whether these things are good in themselves. It is whether they have been given a place that only Allah can fill.",
            "bn": "পাঠকের জন্য আয়াতটি রেখে যায় একটি পরীক্ষা, যা সেদিনের আগেই নিজের উপর চালিয়ে দেখা যায়। মাপকাঠিটা ইবন কাসীরের কথাতেই আছে: যখন সবচেয়ে বেশি দরকার হবে, তখন কি এটা আমার সঙ্গে বিশ্বাসঘাতকতা করবে? মানুষ যত আশা বয়ে বেড়ায়, সবকটির উপর এ প্রশ্ন রাখা যায়। এমন কেউ, যার সন্তুষ্টির জন্যই সে বাঁচে। এমন মর্যাদা, যা সে আগলে রাখে। এমন কোনো লক্ষ্য, যার জন্য সে খাটে আল্লাহ ছাড়া অন্য কিছুর খাতিরে। প্রশ্নটা এই নয় যে এগুলো নিজেরা ভালো কি না। প্রশ্ন হলো, এগুলোকে কি এমন জায়গা দেওয়া হয়েছে, যা কেবল আল্লাহরই প্রাপ্য?"
          },
          {
            "en": "The words of Ibrahim (AS) in 29:25 add a second test, for the bonds between people. Some friendships are built around Allah, and some around something that has quietly taken His place. The verse shows where the second kind ends: in disowning and cursing, friends turned accusers. The remedy is open now, while bonds can still be rebuilt: to set worship, hope and friendship around Allah, who hears every call, so that nothing has to come apart on the Day of gathering.",
            "bn": "২৯:২৫ আয়াতে ইবরাহীম (আঃ)-এর কথা মানুষে মানুষে সম্পর্কের জন্য দ্বিতীয় একটি পরীক্ষা যোগ করে। কিছু বন্ধুত্ব গড়ে ওঠে আল্লাহকে ঘিরে। আর কিছু গড়ে ওঠে এমন কিছুকে ঘিরে, যা নীরবে তাঁর জায়গা দখল করে নিয়েছে। দ্বিতীয় ধরনের বন্ধুত্বের শেষ কোথায়, আয়াতটি তা দেখিয়ে দেয়: পরস্পরকে অস্বীকার আর অভিশাপ, বন্ধুরা পরিণত হয় অভিযোগকারীতে। প্রতিকারের পথ এখনো খোলা, সম্পর্ক এখনো নতুন করে গড়া যায়। ইবাদত, আশা আর বন্ধুত্বকে সাজাতে হবে আল্লাহকে ঘিরে, যিনি প্রতিটি ডাক শোনেন, যাতে হাশরের দিন কিছুই ভেঙে পড়তে না হয়।"
          }
        ]
      }
    ]
  },
  "46:8": {
    "sections": [
      {
        "h": {
          "en": "From Magic to Forgery",
          "bn": "যাদুর অভিযোগ থেকে জালিয়াতির অভিযোগে"
        },
        "p": [
          {
            "en": "Am yaquluna iftarahu: or do they say, he invented it? The verse before has just reported a first verdict on the recited verses: when the truth came to them, the deniers called it plain magic (46:7). Now a second charge follows. Al-Qurtubi reads the opening as a turn away from that saying, and paraphrases it: leave this aside, and hear their objectionable claim, the kind that leaves you marvelling. The question, he says, carries rejection and astonishment. The Muyassar renders the opening simply as: rather, do they say?",
            "bn": "আম ইয়াকূলূনাফতারাহু: নাকি তারা বলে, সে এটা বানিয়েছে? ঠিক আগের আয়াতে তিলাওয়াত করা আয়াতগুলো নিয়ে তাদের প্রথম রায়টা এসেছে। সত্য যখন তাদের কাছে এল, অস্বীকারকারীরা বলল, এ তো স্পষ্ট যাদু (৪৬:৭)। এবার আসছে দ্বিতীয় অভিযোগ। কুরতুবীর মতে শুরুর শব্দটা আগের কথা থেকে মুখ ফিরিয়ে নেয়। তাঁর ভাষায় কথাটা যেন এমন: ওটা থাক, এবার তাদের সেই আপত্তিকর দাবিটা শোনো, যা শুনে অবাক হতে হয়। তিনি বলেন, প্রশ্নটার ভেতরে আছে প্রত্যাখ্যান আর বিস্ময়। মুয়াসসার শুরুটা সোজা কথায় বলে: বরং তারা কি বলে?"
          },
          {
            "en": "Who said it, and about what? At-Tabari names the speakers as the idolaters of Quraysh, and the charge as this: that Muhammad ﷺ invented this Qur'an, fabricated it and made it up as a lie. Al-Qurtubi takes the pronoun in iftarahu back to al-haqq, the truth named in 46:7, meaning the verses. The same opening question recurs elsewhere with other answers: a challenge to bring a surah like it in 10:38, or ten surahs like it in 11:13. Here the answer takes another road.",
            "bn": "কথাটা কারা বলেছিল, আর কী নিয়ে? তাবারী বক্তাদের চিহ্নিত করেন কুরাইশের মুশরিক হিসেবে। অভিযোগটা ছিল এই: মুহাম্মাদ ﷺ এ কুরআন নিজে বানিয়েছেন, মনগড়া করে মিথ্যা হিসেবে রচনা করেছেন। কুরতুবী ইফতারাহু শব্দের সর্বনামটিকে ফিরিয়ে নেন ৪৬:৭ আয়াতের আল-হাক্ক, অর্থাৎ সত্যের দিকে, যার মানে আয়াতগুলো। একই প্রশ্ন দিয়ে কুরআনের আরও জায়গা শুরু হয়, তবে জবাব সেখানে ভিন্ন। ১০:৩৮ আয়াতে চ্যালেঞ্জ আসে এর মতো একটি সূরা নিয়ে আসার, আর ১১:১৩ আয়াতে এর মতো দশটি সূরা। এখানে জবাব চলে অন্য পথে।"
          }
        ]
      },
      {
        "h": {
          "en": "Granted Only for Argument",
          "bn": "তর্কের খাতিরে মেনে নেওয়া"
        },
        "p": [
          {
            "en": "Qul in iftaraytuhu: say, if I have invented it. Al-Qurtubi marks the condition as spoken by way of supposition, ala sabil al-fard. The Prophet ﷺ concedes nothing; he grants his opponents' premise for a moment to show where it leads. Then comes fa-la tamlikuna li mina Allahi shay'a: you would not possess anything for me against Allah. At-Tabari glosses it: you would be of no use to me against Allah if He punished me for inventing it, and you could not push away any harm from me if He struck me with it.",
            "bn": "কুল ইনিফতারাইতুহু: বলুন, যদি আমি এটা বানিয়ে থাকি। কুরতুবী শর্তটাকে চিহ্নিত করেন ধরে নেওয়ার ভঙ্গিতে বলা কথা হিসেবে, আলা সাবীলিল ফারদ। নবী ﷺ এখানে কিছুই স্বীকার করছেন না। বিরোধীদের ধারণাটা মুহূর্তের জন্য মেনে নিয়ে দেখাচ্ছেন, তা কোথায় গিয়ে ঠেকে। তারপর আসে ফালা তামলিকূনা লী মিনাল্লাহি শাইআ: আল্লাহর বিরুদ্ধে আমার জন্য তোমরা কিছুই করতে পারবে না। তাবারীর ব্যাখ্যা: বানানোর জন্য আল্লাহ যদি আমাকে শাস্তি দেন, তাঁর সামনে তোমরা আমার কোনো কাজে আসবে না। আর তিনি কোনো বিপদ দিলে তার কিছুই তোমরা আমার উপর থেকে সরাতে পারবে না।"
          },
          {
            "en": "The Muyassar keeps to the same line: if I had made it up against Allah, you could not ward off any of His punishment from me, were He to punish me for it. Al-Baghawi and al-Qurtubi both add a question that turns the supposition into an argument: so how would I invent against Allah for your sake? Whatever a man might hope to gain from such listeners, they could not shield him from the Lord he had lied against. The motive the charge needs falls away.",
            "bn": "মুয়াসসারও একই পথে চলে: আমি যদি আল্লাহর নামে এটা বানিয়ে থাকি, আর তিনি এর জন্য আমাকে শাস্তি দেন, তবে তাঁর শাস্তির কিছুই তোমরা আমার থেকে ঠেকাতে পারবে না। বাগাভী ও কুরতুবী দুজনেই এর সঙ্গে একটা প্রশ্ন জুড়ে দেন, যাতে ধরে নেওয়া কথাটা যুক্তি হয়ে ওঠে: তাহলে তোমাদের খাতিরে আমি আল্লাহর নামে মিথ্যা বানাব কেন? এমন শ্রোতাদের কাছ থেকে কেউ যা-ই পাওয়ার আশা করুক, যে রবের নামে সে মিথ্যা বলেছে, তাঁর হাত থেকে তারা তাকে বাঁচাতে পারবে না। অভিযোগটা টিকতে হলে যে উদ্দেশ্য লাগে, সেটাই আর থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Shield Against Him",
          "bn": "তাঁর বিরুদ্ধে কোনো ঢাল নেই"
        },
        "p": [
          {
            "en": "Ibn Kathir spells out the supposition: if I lied against Him and claimed that He sent me when He had not, He would punish me with the severest punishment, and no one on earth, neither you nor anyone else, could protect me from Him. He sets two passages beside it. In 72:22 and 72:23 the Prophet ﷺ is told to say that none will protect him from Allah and he will find no refuge besides Him. In 69:44 to 69:47, had he made up sayings about Us, We would have seized him by the right hand and cut his aorta, and none of you could have held Us back.",
            "bn": "ইবন কাসীর ধরে নেওয়া কথাটা খুলে বলেন: আমি যদি তাঁর নামে মিথ্যা বলতাম, দাবি করতাম তিনি আমাকে পাঠিয়েছেন অথচ তিনি পাঠাননি, তবে তিনি আমাকে কঠিনতম শাস্তি দিতেন। পৃথিবীর কেউ, তোমরা হও বা অন্য কেউ, তাঁর হাত থেকে আমাকে রক্ষা করতে পারত না। এর পাশে তিনি দুটি জায়গা রাখেন। ৭২:২২ ও ৭২:২৩ আয়াতে নবীকে ﷺ বলতে বলা হয়েছে, আল্লাহর হাত থেকে কেউ তাঁকে রক্ষা করবে না, আর তাঁকে ছাড়া তিনি কোনো আশ্রয়ও পাবেন না। ৬৯:৪৪ থেকে ৬৯:৪৭ আয়াতে আছে: সে যদি আমার নামে কোনো কথা বানাত, আমি তার ডান হাত ধরে ফেলতাম, তারপর কেটে দিতাম তার হৃৎপিণ্ডের ধমনী। তোমাদের কেউ আমাকে তা থেকে ঠেকাতে পারত না।"
          },
          {
            "en": "As-Sa'di turns the same thought into a proof drawn from events. If I invented it, he paraphrases, then Allah has power over me and knows what you pour forth about it, so why has He not punished me for the forgery you allege? On kafa bihi shahidan he continues: had I been putting words in His mouth, He would have seized me by the right hand and punished me with a punishment everyone could see, because this would be the gravest kind of forgery. In his reading, the absence of that punishment is part of the witness.",
            "bn": "সা'দী একই চিন্তাকে ঘটনার ভেতর থেকে প্রমাণ বানান। তাঁর ব্যাখ্যায় কথাটা এমন: আমি যদি বানিয়েই থাকি, আল্লাহ তো আমার উপর ক্ষমতাবান, আর তোমরা যা বলে বেড়াও তাও তিনি জানেন। তাহলে তোমাদের দাবি করা এই জালিয়াতির জন্য তিনি আমাকে শাস্তি দিলেন না কেন? কাফা বিহী শাহীদা প্রসঙ্গে তিনি আরও বলেন, আমি যদি তাঁর নামে কথা বানাতাম, তিনি আমার ডান হাত ধরে ফেলতেন আর এমন শাস্তি দিতেন যা সবাই দেখত। কারণ এটা হতো সবচেয়ে বড় জালিয়াতি। তাঁর পাঠে সেই শাস্তি না আসাটাও সাক্ষ্যের অংশ।"
          },
          {
            "en": "As-Sa'di also reads the middle clause as reaching beyond punishment: could you do anything for me against Allah, whether He intended harm for me or intended mercy for me? Either way the matter rests with Him alone. Ibn Kathir, for his part, classes the whole reply, from in iftaraytuhu to the witness clause, as a threat to them, an emphatic warning and a severe deterrent. The deniers are told plainly what they are dealing with.",
            "bn": "সা'দী মাঝের অংশটাকে শাস্তির চেয়েও বড় পরিসরে পড়েন: আল্লাহ যদি আমার ক্ষতি চান, কিংবা আমার উপর রহমত করতে চান, তোমরা কি তাঁর বিরুদ্ধে আমার জন্য কিছু করতে পারবে? দুই অবস্থাতেই বিষয়টা শুধু তাঁর হাতে। অন্যদিকে ইবন কাসীর ইনিফতারাইতুহু থেকে সাক্ষীর অংশ পর্যন্ত পুরো জবাবটাকে বলেন তাদের প্রতি হুমকি, জোরালো সতর্কবাণী আর কঠিন ভীতিপ্রদর্শন। অস্বীকারকারীদের সাফ জানিয়ে দেওয়া হচ্ছে, তারা কার সঙ্গে লড়ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Beyond Him, or a Sign",
          "bn": "হয় সাধ্যের বাইরে, নয়তো নিদর্শন"
        },
        "p": [
          {
            "en": "Al-Qurtubi explains why the charge deserves astonishment in a compact chain of reasoning. Muhammad ﷺ was not able to produce it, so as to say it himself and attribute it falsely to Allah. Had he been able to, while the whole nation of the Arabs could not, that ability would itself have been a miracle, because it breaks the ordinary course of things. A miracle is Allah's confirmation of the person who brings it, and the Wise does not confirm a liar. So, he concludes, he cannot be a forger.",
            "bn": "অভিযোগটা কেন বিস্ময়কর, কুরতুবী তা দেখান ছোট একটা যুক্তির শিকলে। মুহাম্মাদ ﷺ এটা রচনা করার সামর্থ্য রাখতেন না যে নিজে বলে আল্লাহর নামে চালিয়ে দেবেন। আর গোটা আরব জাতি যা পারেনি, তা যদি তিনি একা পারতেন, তবে সেই সামর্থ্যই হতো মুজিযা, কারণ তা স্বাভাবিক নিয়মকে ভেঙে দেয়। মুজিযা মানে যে তা নিয়ে আসে, তার পক্ষে আল্লাহর সত্যায়ন। আর প্রজ্ঞাময় কখনো মিথ্যাবাদীকে সত্যায়ন করেন না। তাই তাঁর সিদ্ধান্ত, তিনি জালিয়াত হতে পারেন না।"
          },
          {
            "en": "The argument closes both exits. Either the Qur'an is beyond him, in which case he did not compose it; or it is within his power alone among his people, in which case that singular power is a sign from Allah, who would not lend His sign to a lie. The challenge verses already mentioned, 10:38 and 11:13, put the same claim into the opponents' hands as a test they could run themselves: if a man composed it, let men produce its like.",
            "bn": "যুক্তিটা বের হওয়ার দুটি পথই বন্ধ করে দেয়। কুরআন যদি তাঁর সাধ্যের বাইরে হয়, তবে তিনি এটা রচনা করেননি। আর যদি গোটা জাতির মধ্যে কেবল তাঁরই সাধ্যে থাকে, তবে সেই অনন্য সামর্থ্য আল্লাহর নিদর্শন। আর আল্লাহ তাঁর নিদর্শন কোনো মিথ্যার পক্ষে দেন না। আগে উল্লেখ করা চ্যালেঞ্জের আয়াত দুটি, ১০:৩৮ ও ১১:১৩, একই দাবিকে বিরোধীদের হাতেই তুলে দেয় এমন এক পরীক্ষা হিসেবে, যা তারা নিজেরাই করে দেখতে পারত: কোনো মানুষ যদি এটা রচনা করে থাকে, তবে মানুষই এর মতো কিছু নিয়ে আসুক।"
          }
        ]
      },
      {
        "h": {
          "en": "Talk That Pours Forth",
          "bn": "উপচে পড়া কথার স্রোত"
        },
        "p": [
          {
            "en": "Huwa a'lamu bima tufiduna fihi: He knows best what you pour forth about it. The verb comes from ifada. Al-Qurtubi explains ifada in a matter as plunging into it and pushing on: afadu fi al-hadith, they launched into the talk. He gives two more uses. A camel afada when it pushed its cud up from its stomach and brought it out, and people afadu from Arafat when they surged out together. Every push, he says, is an ifada. The same verb gives afidu, depart, in 2:199.",
            "bn": "হুয়া আ'লামু বিমা তুফীদূনা ফীহ: তোমরা এ নিয়ে যা কিছু বলে বেড়াও, তিনি তা সবচেয়ে ভালো জানেন। ক্রিয়াটি এসেছে ইফাদা থেকে। কুরতুবী বলেন, কোনো বিষয়ে ইফাদা মানে তাতে ঝাঁপিয়ে পড়া আর সামনে এগিয়ে যাওয়া। আফাদূ ফিল হাদীস মানে তারা কথায় মেতে উঠল। তিনি আরও দুটি ব্যবহার দেখান। উট যখন পেট থেকে জাবর ঠেলে ওপরে তুলে আনে, তাকেও বলে আফাদা। আর মানুষ যখন দলে দলে আরাফাত থেকে বেরিয়ে আসে, তাকেও বলে আফাদূ। তাঁর কথায়, প্রতিটি ধাক্কাই ইফাদা। ২:১৯৯ আয়াতে আফীদূ, অর্থাৎ রওনা হও, এই একই ক্রিয়া থেকে।"
          },
          {
            "en": "What exactly were they pouring out? Al-Qurtubi cites Mujahid: you say it. At-Tabari reads the clause the same way: my Lord knows better than anything besides Him what you say among yourselves about this Qur'an. He notes that the pronoun in fihi refers to the Qur'an, adds that the people of interpretation said the like, and cites Mujahid with a chain for the gloss: you say. On this reading the verse sets every remark they trade in their gatherings before the One who hears it.",
            "bn": "ঠিক কী উপচে পড়ছিল তাদের মুখ থেকে? কুরতুবী মুজাহিদের ব্যাখ্যা উদ্ধৃত করেন: যা তোমরা বলো। তাবারীও আয়াতটা এভাবেই পড়েন: এ কুরআন নিয়ে তোমরা নিজেদের মধ্যে যা বলাবলি করো, আমার রব তা অন্য সবকিছুর চেয়ে বেশি জানেন। তিনি জানান, ফীহি শব্দের সর্বনাম কুরআনকে বোঝায়। তিনি আরও বলেন, ব্যাখ্যাকারেরা একই কথা বলেছেন, আর সনদসহ মুজাহিদের ব্যাখ্যা আনেন: তোমরা বলো। এই পাঠে তাদের মজলিসে চালাচালি হওয়া প্রতিটি মন্তব্যই আয়াত তুলে ধরে সেই সত্তার সামনে, যিনি সব শোনেন।"
          },
          {
            "en": "Al-Qurtubi records a second view, introduced with qila, it is said: you wade into it with denial. Al-Baghawi adopts this view and fills it in: you plunge into denying the Qur'an and saying of it that it is magic, which ties the clause back to 46:7. The two glosses differ in tone. The first is plain speech, what you say; the second is speech already rushing somewhere, a headlong slide into rejection. On either gloss, nothing of it is hidden from the Judge.",
            "bn": "কুরতুবী 'কীলা', অর্থাৎ 'বলা হয়' দিয়ে আরেকটা মত আনেন: তোমরা অস্বীকারের মধ্যে ডুবে থাকো। বাগাভী এই মতটাই নেন এবং আরেকটু খুলে বলেন: তোমরা কুরআনকে অস্বীকার করায় মেতে আছ, আর বলছ এটা যাদু। এতে আয়াতটা আবার ৪৬:৭ আয়াতের সঙ্গে জুড়ে যায়। দুটি ব্যাখ্যার সুর আলাদা। প্রথমটা শুধু কথা, যা তোমরা বলো। দ্বিতীয়টা এমন কথা, যা আগেই একদিকে ছুটছে, প্রত্যাখ্যানের দিকে হুড়মুড় করে গড়িয়ে পড়ছে। যে ব্যাখ্যাই নিন, এর কিছুই বিচারকের কাছে গোপন নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "He Suffices Between Us",
          "bn": "দুই পক্ষের উপর এক সাক্ষী"
        },
        "p": [
          {
            "en": "Kafa bihi shahidan bayni wa baynakum: sufficient is He as witness between me and you. Al-Qurtubi notes that shahidan stands in the accusative as a specification, tamyiz, so the sense is: sufficient is He, as a witness. The commentators then differ over what He witnesses. At-Tabari: Allah suffices as witness against me and against you, concerning what you say in denying me over what I brought you from Him. Al-Qurtubi: He knows that I am truthful and that you are in falsehood.",
            "bn": "কাফা বিহী শাহীদান বাইনী ওয়া বাইনাকুম: আমার আর তোমাদের মাঝে সাক্ষী হিসেবে তিনিই যথেষ্ট। কুরতুবী জানান, শাহীদান শব্দটি তাময়ীয হিসেবে নসবযুক্ত, অর্থাৎ কোন দিক থেকে যথেষ্ট তা স্পষ্ট করছে: সাক্ষী হিসেবে তিনিই যথেষ্ট। তিনি কিসের সাক্ষী, সে প্রশ্নে তাফসীরকারদের কথা ভিন্ন। তাবারী বলেন, আল্লাহর কাছ থেকে যা এনেছি, তা নিয়ে তোমরা আমাকে মিথ্যাবাদী বলে যা বলছ, তার ব্যাপারে আমার আর তোমাদের উপর সাক্ষী হিসেবে আল্লাহই যথেষ্ট। কুরতুবী বলেন, তিনি জানেন আমি সত্যবাদী আর তোমরা বাতিলের উপর।"
          },
          {
            "en": "Al-Baghawi names the object as the Qur'an's origin: He witnesses that it came from Him. As-Sa'di, as seen above, locates the testimony in what Allah did not do, since a forger would have been seized. These readings sit beside each other rather than against each other. The dispute has two parties and no human judge whom both would accept, so the Prophet ﷺ refers it to the Witness who saw all of it and whose verdict no one can appeal.",
            "bn": "বাগাভী সাক্ষ্যের বিষয় বলেন কুরআনের উৎস: এটা যে তাঁর কাছ থেকেই এসেছে, তিনি তার সাক্ষী। সা'দী, আগেই যেমন দেখা গেছে, সাক্ষ্যটা খোঁজেন আল্লাহ যা করেননি তার মধ্যে, কেননা জালিয়াত হলে তাঁকে পাকড়াও করা হতো। এই পাঠগুলো একটা আরেকটার বিপরীতে নয়, পাশাপাশি দাঁড়ায়। বিবাদের দুই পক্ষ, আর এমন কোনো মানুষ বিচারক নেই যাকে দুই পক্ষই মেনে নেবে। তাই নবী ﷺ বিষয়টা সঁপে দেন সেই সাক্ষীর হাতে, যিনি সবটাই দেখেছেন, আর যাঁর রায়ের বিরুদ্ধে কোনো আপিল নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Threat That Ends Mercifully",
          "bn": "হুমকির শেষে রহমতের ডাক"
        },
        "p": [
          {
            "en": "Then the verse closes: wa huwa al-ghafur al-rahim, and He is the Forgiving, the Merciful. After so much warning, why these two names? Ibn Kathir answers that the threat comes first and then an invitation. He calls the closing an encouragement to repentance and return, and paraphrases: with all of this, if you come back and repent, He will turn to you, pardon you, forgive you and have mercy on you. The people just told that Allah knows what they pour forth are offered forgiveness in the same breath.",
            "bn": "তারপর আয়াতের শেষ কথা: ওয়া হুয়াল গাফূরুর রাহীম, আর তিনি ক্ষমাশীল, পরম দয়ালু। এত সতর্কবাণীর পর এই দুটি নাম কেন? ইবন কাসীরের জবাব, আগে হুমকি, তারপর আহ্বান। শেষ অংশটাকে তিনি বলেন তওবা আর ফিরে আসার প্রতি উৎসাহ। তাঁর ব্যাখ্যায় কথাটা এমন: এত কিছুর পরও তোমরা যদি ফিরে আসো আর তওবা করো, তিনি তোমাদের তওবা কবুল করবেন, তোমাদের মাফ করবেন, ক্ষমা করবেন, রহম করবেন। যাদের এইমাত্র বলা হলো, তোমরা যা বলে বেড়াও আল্লাহ তা জানেন, একই নিঃশ্বাসে তাদের সামনে মাগফিরাতের প্রস্তাব রাখা হলো।"
          },
          {
            "en": "As-Sa'di frames it the same way and stresses whom the invitation reaches: Allah called them to repentance despite their obstinate resistance to the truth and their quarrel with it. His paraphrase runs: so repent to Him and give up what you are in; He will forgive your sins, have mercy on you, grant you success in good and reward you abundantly. At-Tabari ties the two names to the same door: Forgiving and Merciful to them, in that He will not punish them for it once they have repented of it.",
            "bn": "সা'দীও একইভাবে দেখেন, আর জোর দেন আহ্বানটা কাদের কাছে পৌঁছাচ্ছে তার উপর। সত্যের বিরুদ্ধে তাদের একগুঁয়ে বিরোধিতা আর ঝগড়া সত্ত্বেও আল্লাহ তাদের তওবার দিকে ডেকেছেন। তাঁর ব্যাখ্যা: তাই তাঁর কাছে তওবা করো, যাতে আছ তা ছেড়ে দাও। তিনি তোমাদের গুনাহ মাফ করবেন, রহম করবেন, ভালো কাজের তাওফীক দেবেন আর বিপুল প্রতিদান দেবেন। তাবারী দুটি নামকে একই দরজার সঙ্গে বাঁধেন: তাদের প্রতি তিনি ক্ষমাশীল ও দয়ালু এই অর্থে যে, তওবা করার পর এর জন্য তিনি তাদের শাস্তি দেবেন না।"
          },
          {
            "en": "Al-Baghawi gives two readings. His own is that He is forgiving and merciful in delaying the punishment from you. Then he relays az-Zajjaj: this is a call to them to repent, meaning that Allah forgives whoever of you repents and is merciful to him. The Muyassar and al-Qurtubi divide the names between two groups: forgiving to whoever repents to Him, merciful to His believing servants. Ibn Kathir points to 25:5 and 25:6, where another charge about the Qur'an's origin is answered and closes: He is ever Forgiving and Merciful.",
            "bn": "বাগাভী দুটি পাঠ দেন। তাঁর নিজের কথা, তোমাদের থেকে শাস্তি পিছিয়ে দেওয়ায় তিনি ক্ষমাশীল ও দয়ালু। তারপর তিনি যাজ্জাজের কথা আনেন: এটা তাদের প্রতি তওবার ডাক। অর্থাৎ তোমাদের মধ্যে যে তওবা করবে, আল্লাহ তাকে ক্ষমা করেন, তার প্রতি দয়া করেন। মুয়াসসার ও কুরতুবী নাম দুটিকে দুটি দলের মধ্যে ভাগ করেন: যে তাঁর কাছে তওবা করে তার প্রতি ক্ষমাশীল, আর তাঁর মুমিন বান্দাদের প্রতি দয়ালু। ইবন কাসীর দেখিয়ে দেন ২৫:৫ ও ২৫:৬ আয়াত। সেখানেও কুরআনের উৎস নিয়ে আরেক অভিযোগের জবাব শেষ হয়েছে এভাবে: নিশ্চয়ই তিনি ক্ষমাশীল, পরম দয়ালু।"
          }
        ]
      },
      {
        "h": {
          "en": "Answering Without Rancour",
          "bn": "তিক্ততা ছাড়াই জবাব"
        },
        "p": [
          {
            "en": "The next verse carries the same reply further: say, I am nothing new among the messengers, and I follow only what is revealed to me (46:9). Across this verse the Prophet ﷺ answers the forgery charge without a single counter-insult. He offers a supposition, a witness and an open door. None of the tafsirs fetched for this verse attaches a hadith to it, and none of them gives an occasion of revelation for it.",
            "bn": "পরের আয়াত একই জবাবকে আরও এগিয়ে নেয়: বলুন, আমি রাসূলদের মধ্যে নতুন কেউ নই, আমার কাছে যা ওহী আসে আমি শুধু তারই অনুসরণ করি (৪৬:৯)। এই আয়াতে জালিয়াতির অভিযোগের জবাবে নবী ﷺ পাল্টা একটি কটু কথাও বলেননি। তিনি দিয়েছেন ধরে নেওয়া একটা যুক্তি, একজন সাক্ষী, আর খোলা একটা দরজা। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, আর কোনোটিই এর নাযিলের কোনো প্রেক্ষাপট দেয়নি।"
          },
          {
            "en": "The verse describes what the idolaters of Quraysh, as at-Tabari names them, said about the Qur'an, and how the Prophet ﷺ was told to reply. It describes them and licenses nothing against any living person or community. Nor does it give anyone the right to treat a critic of Islam today as shut out from the forgiveness its last words hold out. It shows the opposite: the reply to the harshest charge still ends by naming Allah as Forgiving and Merciful.",
            "bn": "আয়াতটি বর্ণনা করে, তাবারীর ভাষায় কুরাইশের মুশরিকরা কুরআন নিয়ে কী বলেছিল, আর নবীকে ﷺ কীভাবে জবাব দিতে বলা হয়েছিল। আয়াত তাদের কথাই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। আজ যে ইসলামের সমালোচনা করে, তাকে এ আয়াতের শেষ কথায় খুলে দেওয়া মাগফিরাতের বাইরে ধরে নেওয়ার অধিকারও কাউকে দেয় না। বরং আয়াত দেখায় উল্টোটা: সবচেয়ে কঠিন অভিযোগের জবাবও শেষ হয় আল্লাহকে ক্ষমাশীল ও পরম দয়ালু বলে।"
          },
          {
            "en": "For a reader the verse offers a manner as well as an argument. When what we carry is questioned or twisted, we can lay out the reasoning plainly, refuse to trade the truth for anyone's approval, and leave the verdict with the Witness who knows what is said. And we can end, as this verse ends, by leaving the way back open, even for the person who has been doing the accusing.",
            "bn": "পাঠকের জন্য আয়াতটি যুক্তির পাশাপাশি একটা আচরণও শেখায়। আমরা যে সত্য বহন করি, তা নিয়ে প্রশ্ন উঠলে বা কেউ তা বিকৃত করলে, আমরা যুক্তিটা পরিষ্কারভাবে সামনে রাখতে পারি। কারও খুশির বিনিময়ে সত্য বিকিয়ে দিতে অস্বীকার করতে পারি। আর রায় ছেড়ে দিতে পারি সেই সাক্ষীর হাতে, যিনি সব কথা জানেন। শেষে, এই আয়াতের মতোই, ফেরার পথটা খোলা রাখতে পারি, এমনকি যে এতক্ষণ অভিযোগ করে যাচ্ছিল তার জন্যও।"
          }
        ]
      }
    ]
  },
  "46:9": {
    "sections": [
      {
        "h": {
          "en": "Many Came Before Him",
          "bn": "তাঁর আগে এসেছেন অনেকে"
        },
        "p": [
          {
            "en": "Qul ma kuntu bid'an mina r-rusul: say, I am not something new among the messengers. In 46:8 the deniers said he had invented the Qur'an, and the reply goes on here. At-Tabari names the listeners as the idolaters of Quraysh and gives the sense: I was not the first messenger Allah sent to His creation; before me He had many, sent to communities before you. The word bid', he explains, is used of someone who is first in a matter. He carries this meaning from Ibn 'Abbas (RA), Mujahid and Qatadah.",
            "bn": "কুল মা কুনতু বিদআম মিনার রুসুল: বলুন, রাসূলদের মধ্যে আমি নতুন কেউ নই। ৪৬:৮ আয়াতে অস্বীকারকারীরা বলেছিল, কুরআন তিনি নিজে বানিয়েছেন। সেই কথার জবাবই এখানে এগিয়ে চলেছে। তাবারী জানান, শ্রোতারা কুরাইশের মুশরিক। তিনি অর্থ করেন: আল্লাহ তাঁর সৃষ্টির কাছে যত রাসূল পাঠিয়েছেন, আমি তাঁদের প্রথম নই। আমার আগে তাঁর বহু রাসূল ছিলেন, তোমাদের আগের জাতিগুলোর কাছে তাঁরা এসেছেন। তাঁর ব্যাখ্যায় বিদ' বলা হয় তাকে, যে কোনো বিষয়ে প্রথম। এ অর্থ তিনি আনেন ইবন আব্বাস (রাঃ), মুজাহিদ ও কাতাদা থেকে।"
          },
          {
            "en": "Ibn Kathir notes that at-Tabari and Ibn Abi Hatim relate no other meaning for the phrase, and he draws out its argument: I am not a thing without parallel, that you should find me strange and think it far-fetched that I was sent to you. As-Sa'di turns it into a question. Prophets and messengers have come before whose call agreed with mine, so on what ground do you reject my message? The reflection on 46:12 follows the line of messengers back to the Book of Musa (AS).",
            "bn": "ইবন কাসীর বলেন, তাবারী ও ইবন আবী হাতিম এ কথার অন্য কোনো অর্থ বর্ণনা করেননি। তারপর তিনি যুক্তিটা খুলে দেখান: আমি এমন নজিরবিহীন কিছু নই যে আমাকে অচেনা মনে করবে, আর তোমাদের কাছে আমার আসাটাকে অসম্ভব ভাববে। সা'দী একে প্রশ্ন বানিয়ে দেন। আগেও নবী-রাসূল এসেছেন, তাঁদের দাওয়াত আর আমার দাওয়াত একই, তাহলে কোন যুক্তিতে আমার রিসালাত অস্বীকার করছ? ৪৬:১২-এর আলোচনা রাসূলদের এই ধারা ধরে পৌঁছে যায় মূসা (আঃ)-এর কিতাব পর্যন্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the News Came",
          "bn": "সংবাদ আসার আগে"
        },
        "p": [
          {
            "en": "Wa ma adri ma yuf'alu bi wa la bikum: nor do I know what will be done with me or with you. At-Tabari says the interpreters differed here, and he sets out four answers. The first places the words in the Hereafter, before he ﷺ was informed: he was told to say this to those who believed in him, and then Allah made clear to him and to them their state there. Under it at-Tabari reports from Ibn 'Abbas (RA) that Allah sent down 48:2 after this, and from Qatadah that the Messenger ﷺ afterwards came to know what would be done with him.",
            "bn": "ওয়া মা আদরী মা ইউফআলু বী ওয়া লা বিকুম: আর আমার সঙ্গে ও তোমাদের সঙ্গে কী করা হবে, আমি জানি না। তাবারী বলেন, এখানে ব্যাখ্যাকারীদের মতভেদ আছে, তারপর চারটি উত্তর সাজান। প্রথম উত্তরে কথাটা আখিরাত নিয়ে, আর তা নবী ﷺ-কে জানানোর আগের। যাঁরা তাঁর উপর ঈমান এনেছেন, তাঁদের এ কথা বলতে তাঁকে আদেশ করা হয়েছিল, পরে আল্লাহ সেখানে তাঁর ও তাঁদের অবস্থা স্পষ্ট করে দেন। এ মতের নিচে তাবারী ইবন আব্বাস (রাঃ) থেকে আনেন যে এরপর আল্লাহ ৪৮:২ নাযিল করেন, আর কাতাদা থেকে আনেন যে রাসূল ﷺ পরে জেনেছিলেন তাঁর সঙ্গে কী করা হবে।"
          },
          {
            "en": "He adds a joint report from 'Ikrimah and al-Hasan al-Basri. Al-Baghawi's list of holders is Anas (RA), Qatadah, al-Hasan and 'Ikrimah; al-Qurtubi's also has Ibn 'Abbas (RA) and ad-Dahhak. Some of them say that 48:2 abrogated the sentence, while al-Qurtubi holds that it is not abrogated, since it is a report. In the joint report the believers congratulate the Prophet ﷺ and ask what there is for them. The reflection on 48:4 tells of that question, and the one on 48:2 of the gift.",
            "bn": "এর সঙ্গে তিনি যোগ করেন ইকরিমা ও হাসান বসরীর যৌথ বর্ণনা। বাগাভীর তালিকায় এ মতের লোক আনাস (রাঃ), কাতাদা, হাসান ও ইকরিমা। কুরতুবীর তালিকায় আরও আছেন ইবন আব্বাস (রাঃ) ও দাহহাক। তাঁদের কেউ কেউ বলেন, ৪৮:২ এ কথাকে মানসূখ করেছে, আর কুরতুবীর মতে এটি মানসূখ নয়, কারণ এটি একটি খবর। যৌথ বর্ণনাটিতে মুমিনরা নবী ﷺ-কে মোবারকবাদ জানিয়ে জিজ্ঞেস করেন, তাঁদের জন্য কী আছে। সেই প্রশ্নের কথা আছে ৪৮:৪-এর আলোচনায়, আর দানটির কথা ৪৮:২-এর আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What This World Might Bring",
          "bn": "দুনিয়ায় সামনে কী আছে"
        },
        "p": [
          {
            "en": "The second answer keeps the words inside this life. At-Tabari reports it from al-Hasan through Abu Bakr al-Hudhali, so al-Hasan's name stands in reports of both views. He begins with emphasis: as for the Hereafter, Allah forbid! He knew that he was in the Garden when his covenant was taken among the messengers. The words speak, al-Hasan says, of this world: would he be driven out as prophets before him were driven out, or killed as prophets before him were killed?",
            "bn": "দ্বিতীয় উত্তরে কথাটা এই দুনিয়া নিয়ে। তাবারী এটি আনেন আবু বকর হুযালীর সূত্রে হাসান থেকে। তাই দুই মতের বর্ণনাতেই হাসানের নাম আছে। তিনি শুরু করেন জোর দিয়ে: আখিরাতের কথা যদি বলো, আল্লাহর পানাহ! রাসূলদের মধ্যে যখন তাঁর অঙ্গীকার নেওয়া হয়, তখন থেকেই তিনি জানতেন যে তিনি জান্নাতে। হাসান বলেন, কথাটা দুনিয়ার ব্যাপারে: আগের নবীদের যেমন দেশছাড়া করা হয়েছে, তাঁকেও কি তেমনি বের করে দেওয়া হবে? নাকি আগের নবীদের মতো তাঁকেও হত্যা করা হবে?"
          },
          {
            "en": "Or with you: al-Hasan fills that in too. Would they be a community that denied or believed, pelted with stones from the sky or swallowed by the earth? Then, he says, answers came. 17:60 told him that his Lord had encompassed the people, and he knew he would not be killed. 48:28 told him that his religion would be made to prevail. 8:33 told him that Allah would not punish them while he was among them, nor while they sought forgiveness.",
            "bn": "'তোমাদের সঙ্গে' কথাটাও হাসান খুলে বলেন। তারা কি অস্বীকারকারী উম্মত হবে, নাকি বিশ্বাসী? আকাশ থেকে তাদের উপর পাথর পড়বে, নাকি মাটি তাদের গিলে নেবে? তারপর, তিনি বলেন, একে একে জবাব এলো। ১৭:৬০ আয়াতে জানলেন, তাঁর রব মানুষকে ঘিরে রেখেছেন, তখন তিনি বুঝলেন তাঁকে হত্যা করা হবে না। ৪৮:২৮ জানাল, তাঁর দ্বীনকে বিজয়ী করা হবে। ৮:৩৩ জানাল, তিনি তাদের মাঝে থাকতে আল্লাহ তাদের আযাব দেবেন না, আর তারা ইস্তিগফার করতে থাকলেও দেবেন না।"
          },
          {
            "en": "Al-Baghawi gives a similar reading from as-Suddi. The Muyassar settles on it in two words, fi ad-dunya, in this world. Al-Qurtubi quotes an-Nahhas, who calls al-Hasan's view the soundest and best and brings it down to ordinary days: sickness and health, cheap prices and dear, wealth and poverty. An-Nahhas sets 7:188 beside it, and that verse has a reflection of its own.",
            "bn": "বাগাভী সুদ্দী থেকে কাছাকাছি একটি ব্যাখ্যা আনেন। মুয়াসসার মাত্র দুটি শব্দে এ মত নেয়: ফিদ দুনিয়া, দুনিয়ায়। কুরতুবী নাহহাসের কথা আনেন। তাঁর চোখে হাসানের মতই সবচেয়ে সঠিক ও সুন্দর। নাহহাস একে নামিয়ে আনেন রোজকার জীবনে: অসুখ ও সুস্থতা, সস্তা ও চড়া দাম, সচ্ছলতা ও অভাব। এর পাশে তিনি রাখেন ৭:১৮৮ আয়াত, যার আলাদা আলোচনা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighed by Who Is Addressed",
          "bn": "কাকে বলা, সেই বিচারে"
        },
        "p": [
          {
            "en": "At-Tabari states his own preference openly: the view nearest to being right, and most like what the revelation points to, is al-Hasan's. His reason is the company the sentence keeps. From the opening of the surah to this verse, he says, the speech addresses the idolaters, tells about them, rebukes them and argues against them for the Prophet ﷺ. Had he told them that he did not know his state in the Hereafter, they would have asked why they should follow him at all.",
            "bn": "তাবারী নিজের পছন্দ খোলাখুলি বলেন: সবচেয়ে সঠিক মত, আর ওহীর ইঙ্গিতের সঙ্গে যা সবচেয়ে বেশি মেলে, তা হাসানের এই মতটিই। তাঁর যুক্তি কথাটার আশপাশ দেখে। সূরার শুরু থেকে এ আয়াত পর্যন্ত কথা চলছে মুশরিকদের সঙ্গে বা তাদের নিয়ে। তাতে আছে তাদের প্রতি তিরস্কার, আর নবী ﷺ-এর পক্ষে তাদের বিরুদ্ধে যুক্তি। তিনি যদি তাদের বলতেন যে আখিরাতে নিজের অবস্থা তাঁর জানা নেই, তারা বলত, তাহলে আপনার পেছনে চলব কেন?"
          },
          {
            "en": "Ibn Kathir reports that Ibn Jarir relied on this view and allowed no other. He adds that it is without doubt what befits the Prophet ﷺ, who was certain about the Hereafter: he and those who followed him would go to the Garden. Al-Qurtubi likewise calls al-Hasan's reading sound. The first view keeps its own named holders, and at-Tabari sets them down with their chains. These judgements are theirs; this article adds none.",
            "bn": "ইবন কাসীর জানান, ইবন জারীর এ মতের উপরই ভর করেছেন, অন্য কোনো মত জায়েয মনে করেননি। তিনি যোগ করেন, নিঃসন্দেহে এটাই নবী ﷺ-এর শানের উপযুক্ত। কারণ আখিরাত নিয়ে তিনি নিশ্চিত ছিলেন, তিনি আর তাঁর অনুসারীরা জান্নাতে যাবেন। কুরতুবীও হাসানের ব্যাখ্যাকে সঠিক বলেন। তবে প্রথম মতেরও নিজস্ব লোক আছেন, আর তাবারী সনদসহ তাঁদের কথা লিখে রেখেছেন। এই বিচারগুলো তাঁদেরই। এ লেখা নিজে থেকে কোনো রায় যোগ করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Commands Not Yet Sent Down",
          "bn": "যে হুকুম তখনো নামেনি"
        },
        "p": [
          {
            "en": "The third answer in at-Tabari's list carries no name. It moves from events to duties: I do not know what will be made obligatory for me and for you, or what ruling will come down. Ibn Kathir supplies a holder. Ad-Dahhak explained the words as: I do not know what I shall be commanded and what I shall be forbidden after this. The fourth, also unnamed, is that he ﷺ was told to say this about a matter he was awaiting from Allah, something other than reward and punishment.",
            "bn": "তাবারীর তালিকায় তৃতীয় উত্তরের সঙ্গে কোনো নাম নেই। এখানে কথাটা ঘটনা থেকে সরে আসে দায়িত্বে: আমার আর তোমাদের উপর কী ফরয করা হবে, কোন বিধান নামবে, আমি জানি না। ইবন কাসীর এ মতের একজনের নাম দেন। দাহহাকের ব্যাখ্যা ছিল: এরপর আমাকে কী আদেশ করা হবে আর কী নিষেধ করা হবে, তা আমি জানি না। চতুর্থ উত্তরও নামহীন: নবী ﷺ-কে এ কথা বলতে বলা হয়েছিল এমন এক বিষয়ে, যার জন্য তিনি আল্লাহর দিকে চেয়ে অপেক্ষা করছিলেন, আর তা সওয়াব বা শাস্তির বিষয় নয়।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi also relay, in the name of Ibn 'Abbas (RA) and without any grading, a report about a dream of a land to migrate to; it is only mentioned here. As-Sa'di enters none of these questions. He hears in the sentence the voice of a servant: I am only a human being, nothing of the matter is in my hand; Allah disposes of me and of you, and He judges over me and over you.",
            "bn": "বাগাভী ও কুরতুবী ইবন আব্বাস (রাঃ)-এর নামে আরও একটি বর্ণনা আনেন: হিজরতের এক ভূমি নিয়ে দেখা স্বপ্ন। তাঁরা এর কোনো মান উল্লেখ করেননি, তাই এখানে শুধু উল্লেখটুকুই থাকল। সা'দী এসব প্রশ্নে যান না। তিনি এ কথায় শোনেন এক বান্দার কণ্ঠ: আমি তো কেবল একজন মানুষ, কোনো কিছুই আমার হাতে নেই। আমার আর তোমাদের সব ব্যাপার চালান আল্লাহ, আমার আর তোমাদের উপর ফয়সালাও তাঁরই।"
          }
        ]
      },
      {
        "h": {
          "en": "Umm al-'Ala's Testimony",
          "bn": "উম্মুল আলার সাক্ষ্য"
        },
        "p": [
          {
            "en": "Al-Baghawi, al-Qurtubi and Ibn Kathir bring one narration to this verse; none of them says the verse came down about it. 'Uthman ibn Maz'un (RA), an emigrant, was lodged with the family of Umm al-'Ala' (RA), a woman of the Ansar, and there he fell ill and died. She testified over him that Allah had honoured him. The Prophet ﷺ asked her how she knew, hoped for good for him, and said that even as Allah's Messenger he did not know what would be done. The reflection on 15:99 gives the words from Sahih al-Bukhari (1243).",
            "bn": "বাগাভী, কুরতুবী আর ইবন কাসীর এ আয়াতে একটি হাদীস আনেন। তবে আয়াতটি সে ঘটনায় নাযিল হয়েছে, এমন কথা তাঁদের কেউ বলেন না। মুহাজির উসমান ইবন মাযঊন (রাঃ)-এর থাকার ব্যবস্থা হয়েছিল আনসারদের একজন নারী উম্মুল আলা (রাঃ)-এর পরিবারে। সেখানেই তিনি অসুস্থ হয়ে ইন্তেকাল করেন। উম্মুল আলা তাঁর জন্য সাক্ষ্য দিলেন, আল্লাহ তাঁকে সম্মানিত করেছেন। নবী ﷺ জানতে চাইলেন, তিনি কী করে জানলেন। তারপর উসমানের জন্য কল্যাণের আশা করলেন, আর বললেন, আল্লাহর রাসূল হয়েও তিনি জানেন না কী করা হবে। সহীহ বুখারী (১২৪৩) থেকে কথাগুলো উদ্ধৃত আছে ১৫:৯৯-এর আলোচনায়।"
          },
          {
            "en": "His closing words come down in more than one form, some with me, some with him, meaning 'Uthman, and al-Qurtubi and Ibn Kathir prefer the second. In another narration of al-Bukhari (7018), Umm al-'Ala' later saw in a dream a flowing spring for 'Uthman, and the Prophet ﷺ told her that it was his deeds. So nothing here lowers 'Uthman (RA). What was stopped was a verdict given on Allah's behalf, however loving. Ibn Kathir draws the rule that no particular person is declared to be in the Garden except those the Lawgiver has named, among whom he counts the ten, Ibn Salam, Bilal and Ja'far.",
            "bn": "তাঁর শেষ কথাটি একাধিক রূপে এসেছে, কোথাও 'আমার সঙ্গে', কোথাও 'তাঁর সঙ্গে', মানে উসমানের সঙ্গে, আর কুরতুবী ও ইবন কাসীর দ্বিতীয়টিকেই অগ্রাধিকার দেন। বুখারীর আরেক বর্ণনায় (৭০১৮) উম্মুল আলা পরে স্বপ্নে দেখেন, উসমানের জন্য একটি ঝরনা বয়ে চলেছে। নবী ﷺ তাঁকে বলেন, ওটা তাঁর আমল। তাই এতে উসমান (রাঃ)-এর মর্যাদা একটুও কমে না। থামানো হয়েছে কেবল আল্লাহর হয়ে রায় দেওয়াকে, তা ভালোবাসা থেকে হলেও। ইবন কাসীর এখান থেকে নিয়ম বের করেন: শরীয়ত যাঁদের নাম বলে দিয়েছে, তাঁরা ছাড়া নির্দিষ্ট কাউকে জান্নাতি বলে ঘোষণা করা যায় না। সেই নামের মধ্যে তিনি গোনেন দশজন সাহাবী, ইবন সালাম, বিলাল ও জাফরকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Told, Not Guessed",
          "bn": "অনুমান নয়, ওহী"
        },
        "p": [
          {
            "en": "In attabi'u illa ma yuha ilayya: I only follow what is revealed to me. At-Tabari reads it broadly: in what I command you and in whatever I do, I follow nothing but Allah's revelation to me. The Muyassar says the same. Al-Baghawi puts it as: I follow nothing but the Qur'an, and I invent nothing from myself. He ﷺ delivers what he is given and says openly where it stops.",
            "bn": "ইন আত্তাবিউ ইল্লা মা ইউহা ইলাইয়্যা: আমার কাছে যা ওহী করা হয়, আমি শুধু তারই অনুসরণ করি। তাবারী একে ব্যাপক অর্থে নেন: তোমাদের যা আদেশ করি আর নিজে যা-ই করি, সবকিছুতে আমি কেবল আমার কাছে আসা আল্লাহর ওহী মেনে চলি। মুয়াসসারও তাই বলে। বাগাভীর ভাষায়: আমি কুরআন ছাড়া কিছুর অনুসরণ করি না, নিজের থেকে কিছু বানাই না। তিনি ﷺ যা পেয়েছেন তা পৌঁছে দেন, আর কোথায় গিয়ে তা থামে, সেটাও খোলাখুলি বলেন।"
          },
          {
            "en": "Ma'arif al-Qur'an joins this clause to the previous sentence as an exception: I do not know anything except what is revealed to me. It takes the gist from ad-Dahhak and lets it cover this world and the Hereafter, himself, the believers and the deniers. For the unseen news that revelation did bring him it cites 11:49. Those who limit the sentence to this world, it suggests, have probably not taken the clause as an exception.",
            "bn": "মাআরিফুল কুরআন এ অংশকে আগের কথার ব্যতিক্রম হিসেবে জোড়ে: আমার কাছে যা ওহী করা হয়, তা ছাড়া আমি কিছু জানি না। মূল কথাটা সে নেয় দাহহাক থেকে। তাতে দুনিয়া ও আখিরাত, তিনি নিজে, মুমিন ও অস্বীকারকারী, সবই পড়ে। ওহী গায়েবের যে খবর তাঁকে এনে দিয়েছে, তার জন্য সে আনে ১১:৪৯ আয়াত। যাঁরা কথাটাকে শুধু দুনিয়ায় সীমিত রাখেন, তার মতে তাঁরা সম্ভবত অংশটিকে ব্যতিক্রম হিসেবে ধরেননি।"
          },
          {
            "en": "The same commentary adds a point of manners. Respect for him ﷺ asks us to say, rather than that he did not know the unseen, that Allah gave him a vast knowledge of unseen matters such as no other prophet was given. How he laid no claim to the unseen is treated at length in the reflections on 6:50 and 7:188; claiming no more than he was given is part of his truthfulness.",
            "bn": "একই তাফসীর এখানে আদবের একটা কথা যোগ করে। নবী ﷺ-এর সম্মানের দাবি, আমরা এভাবে বলব না যে তিনি গায়েব জানতেন না। বরং বলব, আল্লাহ তাঁকে গায়েবের বিষয়ে এত বিপুল জ্ঞান দিয়েছেন, যা আর কোনো নবীকে দেননি। গায়েব জানার দাবি না করার প্রসঙ্গটি বিস্তারিত আছে ৬:৫০ ও ৭:১৮৮-এর আলোচনায়। যতটুকু পেয়েছেন তার বেশি দাবি না করাটা তাঁর সত্যবাদিতারই অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "His Share of the Work",
          "bn": "তাঁর কাজ কতটুকু"
        },
        "p": [
          {
            "en": "Wa ma ana illa nadhirun mubin: and I am only a clear warner. At-Tabari paraphrases: I warn you of Allah's punishment for your disbelief in Him, and I have made that warning plain and shown you openly a call that holds your own good. As-Sa'di finishes the thought: accept my message, and that is your good fortune in this world and the next; turn it back, and your reckoning is with Allah. Whoever has warned has discharged his duty.",
            "bn": "ওয়া মা আনা ইল্লা নাযীরুম মুবীন: আর আমি তো কেবল এক স্পষ্ট সতর্ককারী। তাবারী অর্থ করেন: আল্লাহকে অস্বীকার করার শাস্তি নিয়ে আমি তোমাদের সতর্ক করছি। সেই সতর্কবাণী আমি পরিষ্কার করে দিয়েছি, আর যে ডাকে তোমাদেরই কল্যাণ তা খোলাখুলি দেখিয়েছি। সা'দী কথাটা শেষ করেন: আমার বার্তা মেনে নিলে দুনিয়া ও আখিরাতে সেটা তোমাদেরই সৌভাগ্য। আর ফিরিয়ে দিলে তোমাদের হিসাব আল্লাহর কাছে। যে সতর্ক করেছে, সে তার দায়িত্ব আদায় করেছে।"
          },
          {
            "en": "He was told to say this to the idolaters of Quraysh, as at-Tabari names them, in the argument this surah holds with them. The verse describes that exchange and licenses nothing against any living person or community. He ﷺ, with the best claim of all to be heard, left his listeners' end with Allah. The next verse, 46:10, turns to the same listeners and asks them to consider a witness.",
            "bn": "তাবারীর ভাষায় কুরাইশের মুশরিকদের এ কথা বলতে তাঁকে আদেশ করা হয়েছিল, এই সূরায় তাদের সঙ্গে চলা যুক্তিতর্কের ভেতরে। আয়াতটি সেই কথোপকথনের বর্ণনা দেয়। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। তাঁর ﷺ কথা শোনার দাবি ছিল সবচেয়ে বেশি, তবু শ্রোতাদের পরিণতি তিনি আল্লাহর হাতেই ছেড়ে দিয়েছেন। পরের আয়াত ৪৬:১০ একই শ্রোতাদের এক সাক্ষীর কথা ভেবে দেখতে বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Walking Without a Forecast",
          "bn": "আগাম খবর ছাড়া পথচলা"
        },
        "p": [
          {
            "en": "For a reader the verse is a relief and a restraint. We do not know what this year will do with us, and nobody has asked us to know. It leaves no room for fortune-tellers, horoscopes or confident announcements about someone else's end; the reflection on 31:34 treats that closed door. Beside I do not know stands I follow, and that half can be done today: the next prayer, the next honest word, the debt that is due.",
            "bn": "পাঠকের জন্য আয়াতটি একদিকে স্বস্তি, অন্যদিকে লাগাম। এ বছর আমাদের সঙ্গে কী হবে, আমরা জানি না, আর তা জানতে কেউ আমাদের বলেওনি। গণক, রাশিফল কিংবা অন্যের পরিণতি নিয়ে জোর গলার ঘোষণা, কিছুরই জায়গা এখানে নেই। সেই বন্ধ দরজার কথা আছে ৩১:৩৪-এর আলোচনায়। 'আমি জানি না' কথাটার পাশেই আছে 'আমি অনুসরণ করি', আর এই অংশটা আজই করা যায়: সামনের নামায, একটা সত্য কথা, যে ঋণ শোধ করার সময় হয়েছে।"
          },
          {
            "en": "The verse can be carried into a hard week. Others have stood where I stand. I do not know how this will turn out, and I can say so without shame, because the most honoured of messengers ﷺ was taught to say it. I will follow what has been made clear to me. And over those we have lost, we can do what he did at 'Uthman's side: hope for all good from Allah, and leave the rest with Him.",
            "bn": "কঠিন একটা সপ্তাহেও আয়াতটি সঙ্গে রাখা যায়। আমি যেখানে দাঁড়িয়ে, সেখানে আগেও মানুষ দাঁড়িয়েছে। এর শেষ কী হবে আমি জানি না, আর তা বলতে লজ্জা নেই, কারণ সবচেয়ে সম্মানিত রাসূলকেই ﷺ এ কথা বলতে শেখানো হয়েছে। যা আমার কাছে স্পষ্ট, আমি তা মেনে চলব। আর যাঁদের আমরা হারিয়েছি, তাঁদের বেলায় করতে পারি তা-ই, যা তিনি করেছিলেন উসমান (রাঃ)-এর পাশে: আল্লাহর কাছে সব কল্যাণের আশা রাখা, বাকিটা তাঁর হাতে ছেড়ে দেওয়া।"
          }
        ]
      }
    ]
  },
  "46:10": {
    "sections": [
      {
        "h": {
          "en": "Say, Have You Considered",
          "bn": "বলো, ভেবে দেখেছ কি"
        },
        "p": [
          {
            "en": "The verse closes an exchange. In 46:7 those who disbelieve call the recited verses obvious magic. In 46:8 they say he has invented it. In 46:9 the Prophet ﷺ is told to say that he is nothing new among the messengers and follows only what is revealed to him. Now comes the next instruction, qul ara'aytum: say, have you considered. At-Tabari names the addressees as the idolaters who said of this Qur'an, when it reached them, this is obvious magic.",
            "bn": "আয়াতটি একটা কথোপকথনের শেষ ধাপ। ৪৬:৭ আয়াতে অস্বীকারকারীরা তিলাওয়াত করা আয়াতগুলোকে বলে প্রকাশ্য জাদু। ৪৬:৮ আয়াতে তারা বলে, তিনি নিজেই এটা বানিয়েছেন। ৪৬:৯ আয়াতে নবী ﷺ-কে বলতে বলা হয়, রাসূলদের মধ্যে তিনি নতুন কেউ নন, আর তিনি কেবল ওহিরই অনুসরণ করেন। এবার আসে পরের নির্দেশ, কুল আরাআইতুম: বলো, তোমরা কি ভেবে দেখেছ? তাবারী জানান, কথাটা সেই মুশরিকদের উদ্দেশে, কুরআন যখন তাদের কাছে পৌঁছাল, তারা বলেছিল এ তো প্রকাশ্য জাদু।"
          },
          {
            "en": "Al-Baghawi glosses ara'aytum as tell me, what do you say. Al-Qurtubi notes that the word is set for asking and questioning, which is why it takes no object. Ibn Kathir turns the question into a warning: what do you suppose Allah will do with you, if this Book I have brought was sent down to me to convey to you, and you have disbelieved in it and called it a lie? Al-Muyassar addresses the whole verse to the idolaters of the Prophet's ﷺ own people.",
            "bn": "বাগাভী আরাআইতুম শব্দের অর্থ করেন: আমাকে বলো, তোমরা কী বলো? কুরতুবী লক্ষ করেন, শব্দটা প্রশ্ন করার জন্যই তৈরি, তাই এর কোনো কর্ম লাগে না। ইবনে কাসীর প্রশ্নটাকে সতর্কবাণীতে বদলে দেন। তাঁর ভাষায়: যে কিতাব আমি এনেছি, তা যদি তোমাদের কাছে পৌঁছে দেওয়ার জন্য সত্যিই আমার উপর নাজিল হয়ে থাকে, আর তোমরা তা অস্বীকার করে মিথ্যা বলে থাকো, তবে আল্লাহ তোমাদের সঙ্গে কী করবেন বলে মনে করো? মুয়াসসার পুরো আয়াতটিকে নবী ﷺ-এর নিজের কওমের মুশরিকদের উদ্দেশে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Answer Left Unsaid",
          "bn": "যে জবাব মুখে আসেনি"
        },
        "p": [
          {
            "en": "The sentence opens with a condition, in kana min 'indi Allah, if it is from Allah, and never states what follows from it. Al-Baghawi says the answer is omitted and stands for: have you not done wrong? He finds the evidence in the verse's own close, indeed Allah does not guide the wrongdoing people. He also reports a different completion from al-Hasan: then who is further astray than you, as in the surah he calls as-Sajda.",
            "bn": "বাক্যটা শুরু হয় একটা শর্ত দিয়ে, ইন কানা মিন ইনদিল্লাহ: যদি এটা আল্লাহর কাছ থেকে হয়। কিন্তু তাতে কী দাঁড়ায়, সে কথা আর বলা হয় না। বাগাভী বলেন, জবাবটা উহ্য, আর উহ্য কথাটা হলো: তোমরা কি জুলুম করোনি? এর প্রমাণ তিনি পান আয়াতের শেষ কথায়: নিশ্চয়ই আল্লাহ জালিম সম্প্রদায়কে হিদায়াত দেন না। হাসান থেকে তিনি বাক্যটার আরেক রকম সমাপ্তিও আনেন: তাহলে তোমাদের চেয়ে বেশি পথভ্রষ্ট আর কে? যেমনটা আছে সেই সূরায়, যাকে তিনি সূরা সাজদা বলেন।"
          },
          {
            "en": "Al-Qurtubi gathers more. From az-Zajjaj: he believed, so will you believe? From others: have you not done wrong, which the ending makes plain; or, do you then feel safe from Allah's punishment? He also reports from an-Naqqash and others that the verse moves a clause out of order, and should be read: if it is from Allah, and a witness from the Children of Israel testified and believed, and you disbelieved. Al-Muyassar and as-Sa'di close the thought with the same question: is this anything but the greatest wrong and the most severe disbelief?",
            "bn": "কুরতুবী আরও কয়েকটি মত জড়ো করেন। যাজ্জাজের মতে: সে তো ঈমান আনল, তোমরা কি ঈমান আনবে? অন্যদের মতে: তোমরা কি জুলুম করোনি, যা আয়াতের শেষাংশ পরিষ্কার করে দেয়। কিংবা: তবে কি তোমরা আল্লাহর আযাব থেকে নিশ্চিন্ত? নাক্কাশ ও অন্যদের সূত্রে তিনি আরও জানান, আয়াতে একটা অংশ আগে-পরে বসেছে। সাজিয়ে পড়লে দাঁড়ায়: যদি এটা আল্লাহর কাছ থেকে হয়, আর বনী ইসরাঈলের এক সাক্ষী সাক্ষ্য দিয়ে ঈমান আনে, অথচ তোমরা অস্বীকার করো। মুয়াসসার আর সা'দী দুজনেই চিন্তাটা শেষ করেন একই প্রশ্নে: এটা কি সবচেয়ে বড় জুলুম আর সবচেয়ে কঠিন কুফর ছাড়া আর কিছু?"
          }
        ]
      },
      {
        "h": {
          "en": "Testifying to Its Like",
          "bn": "তার অনুরূপের পক্ষে সাক্ষ্য"
        },
        "p": [
          {
            "en": "'Ala mithlihi: to the like of it. At-Tabari reports both camps agreeing on what the like is. Those who name Musa (AS) say the like of the Qur'an, to which Musa testified by confirming it, is the Torah. Those who name 'Abdullah ibn Salam (RA) say he testified to the like of this Qur'an by confirming it, and that the like of the Qur'an is the Torah. Masruq, in at-Tabari's chains, sets it out as a pair: the Torah is like the Qur'an, and Musa is like Muhammad ﷺ.",
            "bn": "আলা মিসলিহি: তার অনুরূপের উপর। তাবারীর বর্ণনায় দেখা যায়, এই 'অনুরূপ' কী, তা নিয়ে দুই দলই একমত। যাঁরা মূসা (আঃ)-এর নাম বলেন, তাঁদের মতে কুরআনের অনুরূপ হলো তাওরাত, যার সত্যতার পক্ষে মূসা (আঃ) সাক্ষ্য দিয়েছেন। যাঁরা আবদুল্লাহ ইবনে সালাম (রাঃ)-এর নাম বলেন, তাঁরাও বলেন, তিনি এই কুরআনের অনুরূপকে সত্য বলে সাক্ষ্য দিয়েছেন, আর কুরআনের অনুরূপ হলো তাওরাত। তাবারীর সনদগুলোতে মাসরূক কথাটা জোড়া বেঁধে বলেন: তাওরাত কুরআনের মতো, আর মূসা মুহাম্মাদ ﷺ-এর মতো।"
          },
          {
            "en": "Ibn Kathir reads the phrase more broadly: the earlier scriptures sent down on the prophets testified to its truth and soundness, gave good news of it, and told of the like of what this Qur'an tells. Al-Muyassar names what is in the Torah confirming the prophethood of Muhammad ﷺ. Al-Qurtubi glosses it as the like of what I have brought you, with Musa testifying to the Torah and Muhammad ﷺ to the Qur'an.",
            "bn": "ইবনে কাসীর কথাটা আরও প্রশস্ত করে পড়েন। তাঁর মতে, আগের নবীদের উপর নাজিল হওয়া কিতাবগুলো এর সত্যতা ও বিশুদ্ধতার সাক্ষ্য দিয়েছে, এর সুসংবাদ দিয়েছে, আর এই কুরআন যা জানায় তার অনুরূপ খবরই দিয়েছে। মুয়াসসার নির্দিষ্ট করে বলে: তাওরাতে মুহাম্মাদ ﷺ-এর নবুওয়াতের যে সমর্থন আছে, সেটাই। কুরতুবীর ব্যাখ্যা: আমি তোমাদের কাছে যা এনেছি তার অনুরূপ। মূসা সাক্ষ্য দিয়েছেন তাওরাতের পক্ষে, আর মুহাম্মাদ ﷺ কুরআনের পক্ষে।"
          },
          {
            "en": "A third reading gives the word mithl no weight of its own. Al-Qurtubi reports from al-Jurjani that it is a connective, and al-Baghawi states the same himself: the witness testified to it, that is, that it is from Allah. On that reading the clause says simply that a witness affirmed the Qur'an's origin. On the others, the witness affirmed something parallel to it, an earlier revelation in agreement with the new.",
            "bn": "তৃতীয় এক পাঠে মিসল শব্দটার আলাদা কোনো ভার নেই। কুরতুবী জুরজানী থেকে আনেন, এটা নিছক সংযোগের শব্দ। বাগাভীও নিজে একই কথা বলেন: সাক্ষী এরই পক্ষে সাক্ষ্য দিয়েছেন, অর্থাৎ এটা আল্লাহর কাছ থেকে এসেছে। এ পাঠে বাক্যটার সোজা অর্থ: একজন সাক্ষী কুরআনের উৎস সম্পর্কে সাক্ষ্য দিয়েছেন। অন্য পাঠগুলোতে সাক্ষী সাক্ষ্য দিয়েছেন এর সমান্তরাল কিছুর পক্ষে, আগের এমন এক ওহির পক্ষে, যা নতুনটার সঙ্গে মিলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Name Most Reports Give",
          "bn": "অধিকাংশ বর্ণনায় যাঁর নাম"
        },
        "p": [
          {
            "en": "Who is the witness? At-Tabari opens by saying the interpreters differed. The larger group names 'Abdullah ibn Salam (RA). At-Tabari carries this through chains from Sa'd ibn Abi Waqqas (RA); from 'Abdullah ibn Salam (RA) himself, reported as saying the verse was revealed about him; and from Ibn Abbas (RA), Mujahid, Qatadah, ad-Dahhak, al-Hasan, Ibn Zayd and 'Awf ibn Malik (RA). In Qatadah's wording, Ibn Salam believed in the Book of Allah, His Messenger and Islam, and was one of the rabbis of the Jews.",
            "bn": "সাক্ষী কে? তাবারী শুরুতেই বলেন, ব্যাখ্যাকারীরা এ নিয়ে মতভেদ করেছেন। বড় দলটি নাম বলে আবদুল্লাহ ইবনে সালাম (রাঃ)-এর। তাবারী এ মত আনেন বিভিন্ন সনদে: সা'দ ইবনে আবী ওয়াক্কাস (রাঃ) থেকে, স্বয়ং আবদুল্লাহ ইবনে সালাম (রাঃ) থেকে, যিনি বলেছেন বলে বর্ণিত যে আয়াতটি তাঁকে নিয়েই নাজিল হয়েছে, আর ইবনে আব্বাস (রাঃ), মুজাহিদ, কাতাদা, দাহহাক, হাসান, ইবনে যায়দ ও আওফ ইবনে মালিক (রাঃ) থেকে। কাতাদার ভাষায়, ইবনে সালাম আল্লাহর কিতাব, তাঁর রাসূল ও ইসলামের উপর ঈমান এনেছিলেন, আর তিনি ছিলেন ইহুদিদের আহবার, অর্থাৎ বড় আলিমদের একজন।"
          },
          {
            "en": "Ibn Kathir lists those who said it is 'Abdullah ibn Salam: Ibn Abbas, Mujahid, ad-Dahhak, Qatadah, 'Ikrimah, Yusuf ibn 'Abdullah ibn Salam, Hilal ibn Yasaf, as-Suddi, ath-Thawri, Malik ibn Anas and Ibn Zayd. Al-Qurtubi names Ibn Abbas, al-Hasan, 'Ikrimah, Qatadah and Mujahid, and says Ibn Salam testified that the Messenger ﷺ is mentioned in the Torah and is a prophet from Allah. Al-Baghawi names Qatadah and ad-Dahhak. Al-Muyassar offers him as an example: a witness such as 'Abdullah ibn Salam.",
            "bn": "ইবনে কাসীর তালিকা দেন, কারা বলেছেন সাক্ষী আবদুল্লাহ ইবনে সালাম: ইবনে আব্বাস, মুজাহিদ, দাহহাক, কাতাদা, ইকরিমা, ইউসুফ ইবনে আবদুল্লাহ ইবনে সালাম, হিলাল ইবনে ইয়াসাফ, সুদ্দী, সাওরী, মালিক ইবনে আনাস ও ইবনে যায়দ। কুরতুবী নাম করেন ইবনে আব্বাস, হাসান, ইকরিমা, কাতাদা ও মুজাহিদের। তিনি বলেন, ইবনে সালাম সাক্ষ্য দিয়েছিলেন যে তাওরাতে রাসূল ﷺ-এর উল্লেখ আছে, আর তিনি আল্লাহর পক্ষ থেকে নবী। বাগাভী নাম করেন কাতাদা ও দাহহাকের। মুয়াসসার তাঁকে দৃষ্টান্ত হিসেবে আনে: আবদুল্লাহ ইবনে সালামের মতো কোনো সাক্ষী।"
          }
        ]
      },
      {
        "h": {
          "en": "A Makkan Surah, a Madinan Convert",
          "bn": "মক্কার সূরা, মদীনায় ইসলাম"
        },
        "p": [
          {
            "en": "Against this stands a reading held by Masruq and reported through ash-Sha'bi. At-Tabari gives it in several chains. In one, Masruq swears: by Allah, it was not revealed about 'Abdullah ibn Salam; it was revealed only in Makkah, and 'Abdullah accepted Islam only in Madinah. It was rather an argument Muhammad ﷺ held with his own people. The Torah is like the Qur'an and Musa is like Muhammad; they believed in the Torah and in their messenger, and you disbelieved.",
            "bn": "এর বিপরীতে আছে মাসরূকের মত, যা এসেছে শা'বীর মাধ্যমে। তাবারী এটা আনেন কয়েকটি সনদে। একটি বর্ণনায় মাসরূক কসম খেয়ে বলেন: আল্লাহর কসম, এটা আবদুল্লাহ ইবনে সালামকে নিয়ে নাজিল হয়নি। এটা নাজিল হয়েছে মক্কায়, আর আবদুল্লাহ ইসলাম গ্রহণ করেছেন মদীনায়। এটা ছিল নিজের কওমের সঙ্গে মুহাম্মাদ ﷺ-এর এক বিতর্ক। তাওরাত কুরআনের মতো, মূসা মুহাম্মাদের মতো। তারা তাওরাত ও তাদের রাসূলের উপর ঈমান এনেছিল, আর তোমরা অস্বীকার করলে।"
          },
          {
            "en": "Ash-Sha'bi, in at-Tabari's report, puts it sharply: people claim the witness is 'Abdullah ibn Salam, and I know better than that; 'Abdullah accepted Islam in Madinah, and Masruq told me that the Ha-Mim surahs came down in Makkah. On this view the witness is Musa ibn 'Imran (AS) and the like of the Qur'an is the Torah. Al-Baghawi gives the same from ash-Sha'bi quoting Masruq, adding that each of the two confirms the other.",
            "bn": "তাবারীর বর্ণনায় শা'বী কথাটা বলেন ধারালোভাবে: লোকে দাবি করে, সাক্ষী হলেন আবদুল্লাহ ইবনে সালাম, অথচ আমি এ বিষয়ে ভালো জানি। আবদুল্লাহ ইসলাম গ্রহণ করেছেন মদীনায়, আর মাসরূক আমাকে জানিয়েছেন, হা-মীম সূরাগুলো নাজিল হয়েছে মক্কায়। এ মতে সাক্ষী হলেন মূসা ইবনে ইমরান (আঃ), আর কুরআনের অনুরূপ হলো তাওরাত। বাগাভীও শা'বীর মাধ্যমে মাসরূক থেকে একই কথা আনেন, সঙ্গে যোগ করেন, দুটির প্রত্যেকটি অপরটিকে সত্য বলে।"
          },
          {
            "en": "Al-Qurtubi records the variations. From Masruq: it is Musa and the Torah, not Ibn Salam, because he became Muslim in Madinah and the surah is Makkan, and the words you disbelieved in it address Quraysh. From ash-Sha'bi: it is whoever of the Children of Israel believed in Musa and the Torah, since Ibn Salam, as al-Qurtubi gives his words, became Muslim two years before the Prophet's ﷺ death. Al-Baghawi adds two unnamed views: the witness is Musa ibn 'Imran, or a prophet of the Children of Israel.",
            "bn": "কুরতুবী মতগুলোর রকমফের লিখে রাখেন। মাসরূকের মতে: সাক্ষী মূসা ও তাওরাত, ইবনে সালাম নন। কারণ তিনি মুসলিম হয়েছেন মদীনায়, আর সূরাটি মক্কী। আর 'তোমরা তা অস্বীকার করলে' কথাটা কুরাইশকে লক্ষ করে। শা'বীর মতে: সাক্ষী বনী ইসরাঈলের সেই ব্যক্তি, যে মূসা ও তাওরাতের উপর ঈমান এনেছে। কারণ কুরতুবীর উদ্ধৃত ভাষায়, ইবনে সালাম মুসলিম হয়েছেন নবী ﷺ-এর ইন্তিকালের দুই বছর আগে। বাগাভী নাম ছাড়া আরও দুটি মত আনেন: সাক্ষী মূসা ইবনে ইমরান, অথবা বনী ইসরাঈলের কোনো এক নবী।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighing the Two Readings",
          "bn": "দুই ব্যাখ্যার ওজন"
        },
        "p": [
          {
            "en": "At-Tabari's conclusion has two halves. He says Masruq's reading is closer to the outward wording: the verse comes in the course of Allah rebuking the idolaters of Quraysh and arguing against them for His Prophet ﷺ, it matches the verses before it, and no mention of the People of the Book has come before it. But, he continues, reports have come from a group of the Companions that it means 'Abdullah ibn Salam, most interpreters hold this, and they knew better the Qur'an's meanings and the occasion of its revelation.",
            "bn": "তাবারীর সিদ্ধান্তের দুটি অংশ। তিনি বলেন, আয়াতের বাহ্যিক শব্দের সঙ্গে মাসরূকের ব্যাখ্যাই বেশি মেলে। কারণ আয়াতটি এসেছে কুরাইশের মুশরিকদের তিরস্কার করে তাদের বিরুদ্ধে আল্লাহর নবী ﷺ-এর পক্ষে যুক্তি তোলার ধারায়। আগের আয়াতগুলোর সঙ্গে এর মিল আছে, আর এর আগে আহলে কিতাবের কোনো উল্লেখ আসেনি। তবে তিনি আরও বলেন, সাহাবীদের একটি দল থেকে বর্ণনা এসেছে যে এখানে আবদুল্লাহ ইবনে সালামকেই বোঝানো হয়েছে। অধিকাংশ ব্যাখ্যাকারও এ মতে, আর তাঁরাই কুরআনের অর্থ ও নাজিলের প্রেক্ষাপট বেশি জানতেন।"
          },
          {
            "en": "So his own gloss, as the text consulted here runs, reads the verse with Ibn Salam: he is the witness, the like of the Qur'an is the Torah, and his testimony is that Muhammad ﷺ is written in the Torah as a prophet. Ibn Kathir, after quoting the Masruq and ash-Sha'bi line, says Ibn Jarir chose it; the reader can set that beside at-Tabari's own wording. Ibn Kathir's own view is that the witness is a generic term covering 'Abdullah ibn Salam and others, since the verse is Makkan and came before his Islam.",
            "bn": "তাই সংগৃহীত পাঠ অনুযায়ী তাবারী নিজে আয়াতটি ব্যাখ্যা করেন ইবনে সালামকে ধরেই: তিনিই সাক্ষী, কুরআনের অনুরূপ তাওরাত, আর তাঁর সাক্ষ্য হলো, তাওরাতে মুহাম্মাদ ﷺ-কে নবী হিসেবে লেখা আছে। ইবনে কাসীর মাসরূক ও শা'বীর মত উদ্ধৃত করে বলেন, ইবনে জারীর এ মতই গ্রহণ করেছেন। পাঠক কথাটা তাবারীর নিজের ভাষার পাশে রেখে মিলিয়ে নিতে পারেন। ইবনে কাসীরের নিজের মত হলো, এখানে সাক্ষী শব্দটা ব্যাপক, আবদুল্লাহ ইবনে সালাম ও অন্যদের সবাইকেই ধরে। কারণ আয়াতটি মক্কী, তাঁর ইসলাম গ্রহণের আগেই নাজিল হয়েছে।"
          },
          {
            "en": "Two others offer ways to hold both. Al-Qurtubi, straight after quoting al-Qushayri on the Musa view, allows that a verse could come down in Madinah and be placed in a Makkan surah, since a verse would be revealed and the Prophet ﷺ would say, put it in such-and-such a surah. Ma'arif al-Qur'an says the verse names no particular scholar and does not say whether the testimony came before it or after, so understanding it does not hang on fixing the witness. This article leaves the question where they leave it.",
            "bn": "আরও দুজন দুই মতকেই একসঙ্গে ধরে রাখার পথ দেখান। মূসা (আঃ)-এর পক্ষের মত নিয়ে কুশাইরীর কথা উদ্ধৃত করার ঠিক পরেই কুরতুবী সম্ভাবনাটা মেনে নেন যে কোনো আয়াত মদীনায় নাজিল হয়ে মক্কী সূরায় জায়গা পেতে পারে। কারণ আয়াত নাজিল হলে নবী ﷺ বলতেন, এটা অমুক সূরায় রাখো। মাআরিফুল কুরআন বলে, আয়াতটি কোনো নির্দিষ্ট আলিমের নাম বলে না, সাক্ষ্যটা আগে হয়েছে না পরে, তাও বলে না। তাই সাক্ষী কে, তা ঠিক না করেও আয়াতটি বোঝা যায়। এ লেখাও প্রশ্নটা সেখানেই রেখে দিচ্ছে, যেখানে তাঁরা রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What Sa'd Never Heard Elsewhere",
          "bn": "সা'দ যা আর কারও বেলায় শোনেননি"
        },
        "p": [
          {
            "en": "The report most often cited is in Sahih al-Bukhari, number 3812, through Malik from 'Amir ibn Sa'd from his father, Sa'd ibn Abi Waqqas (RA): I never heard the Prophet ﷺ say of anyone walking on the earth that he is of the people of Paradise, except 'Abdullah ibn Salam. He said: and about him this verse was revealed, And a witness from the Children of Israel testified, the verse. He said: I do not know whether Malik said the verse, or whether it is in the hadith.",
            "bn": "সবচেয়ে বেশি উদ্ধৃত বর্ণনাটি সহীহ বুখারীতে, নম্বর ৩৮১২, মালিক থেকে, তিনি আমির ইবনে সা'দ থেকে, তিনি তাঁর পিতা সা'দ ইবনে আবী ওয়াক্কাস (রাঃ) থেকে: পৃথিবীর বুকে চলাফেরা করা কারও সম্পর্কে নবী ﷺ-কে আমি বলতে শুনিনি যে সে জান্নাতবাসী, আবদুল্লাহ ইবনে সালাম ছাড়া। তিনি বলেন: আর তাঁকে নিয়েই এই আয়াত নাজিল হয়েছে, 'আর বনী ইসরাঈলের এক সাক্ষী সাক্ষ্য দিল', পুরো আয়াত। তিনি বলেন: আমি জানি না, 'আয়াত'-এর কথাটা মালিক বলেছেন, নাকি তা হাদিসেরই অংশ।"
          },
          {
            "en": "That last line matters for this verse. A narrator in the chain could not say whether the clause about the verse belonged to the hadith itself or was something Malik said while narrating it. The published Arabic carries the line; the published English stops before it. Al-Baghawi quotes the report through al-Bukhari with the same doubt. Ibn Kathir cites it as recorded by al-Bukhari, Muslim and an-Nasa'i, and Ma'arif al-Qur'an follows him; neither repeats the narrator's note.",
            "bn": "শেষ লাইনটা এই আয়াতের জন্য গুরুত্বপূর্ণ। সনদের একজন বর্ণনাকারী নিশ্চিত হতে পারেননি, আয়াতের কথাটা হাদিসেরই অংশ, নাকি বর্ণনা করতে গিয়ে মালিক নিজে তা বলেছেন। প্রকাশিত আরবী পাঠে লাইনটা আছে, কিন্তু প্রকাশিত ইংরেজি অনুবাদ তার আগেই থেমে গেছে। বাগাভী বুখারীর সূত্রে বর্ণনাটা আনেন একই সংশয়সহ। ইবনে কাসীর জানান, এটা বুখারী, মুসলিম ও নাসাঈ বর্ণনা করেছেন, আর মাআরিফুল কুরআন তাঁকেই অনুসরণ করে। বর্ণনাকারীর ওই মন্তব্য দুজনের কেউই উল্লেখ করেননি।"
          },
          {
            "en": "At-Tirmidhi records a longer report from the nephew of 'Abdullah ibn Salam, set when 'Uthman (RA) was besieged, in which Ibn Salam tells the crowd that verses were revealed about him, naming this one and 13:43. At-Tirmidhi grades it hasan gharib at number 3256 and gharib where it appears again at number 3803. At-Tabari also carries longer accounts of Ibn Salam's testimony from Ibn Abbas, ad-Dahhak, al-Hasan, who says only that it reached him, and 'Awf ibn Malik, with chains and no grading.",
            "bn": "তিরমিযী আবদুল্লাহ ইবনে সালামের ভাতিজার সূত্রে একটা দীর্ঘ বর্ণনা আনেন। ঘটনা উসমান (রাঃ) যখন অবরুদ্ধ, তখনকার। সেখানে ইবনে সালাম লোকদের বলেন, তাঁকে নিয়ে কয়েকটি আয়াত নাজিল হয়েছে, আর নাম করেন এই আয়াত ও ১৩:৪৩ আয়াতের। তিরমিযী নম্বর ৩২৫৬-এ একে হাসান গরীব বলেছেন, আর নম্বর ৩৮০৩-এ একই বর্ণনা আবার এনে বলেছেন গরীব। তাবারীও ইবনে সালামের সাক্ষ্য নিয়ে দীর্ঘ কিছু বর্ণনা আনেন ইবনে আব্বাস, দাহহাক, হাসান ও আওফ ইবনে মালিক থেকে। হাসান শুধু বলেন, খবরটা তাঁর কাছে পৌঁছেছে। তাবারী সনদ দেন, কোনো মান নির্ণয় করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Belief Beside Proud Refusal",
          "bn": "ঈমানের পাশে অহংকারী অস্বীকার"
        },
        "p": [
          {
            "en": "Fa-amana wa-stakbartum: so he believed, and you were arrogant. Ibn Kathir explains that the witness believed because he recognised it was the truth, while you arrogantly refused to follow it. He quotes Masruq: this witness believed in his prophet and his book, and you disbelieved in your prophet and your book. On that wording the contrast is between someone faithful to the scripture he already held and hearers who turned from the messenger sent to them.",
            "bn": "ফাআমানা ওয়াসতাকবারতুম: সে ঈমান আনল, আর তোমরা অহংকার করলে। ইবনে কাসীর ব্যাখ্যা করেন, সাক্ষী ঈমান এনেছিলেন কারণ তিনি চিনেছিলেন এটাই সত্য, আর তোমরা অহংকার করে এর অনুসরণ থেকে বিরত থাকলে। তিনি মাসরূকের কথা আনেন: এই সাক্ষী তার নবী ও তার কিতাবের উপর ঈমান আনল, আর তোমরা অস্বীকার করলে তোমাদের নবী ও তোমাদের কিতাবকে। এই ভাষ্যে তুলনাটা দাঁড়ায় দুই পক্ষের মধ্যে। একদিকে এমন একজন, যিনি নিজের হাতে থাকা কিতাবের প্রতি বিশ্বস্ত থেকেছেন। অন্যদিকে শ্রোতারা, যারা তাদের কাছে পাঠানো রাসূল থেকে মুখ ফিরিয়ে নিল।"
          },
          {
            "en": "The closing words, inna Allaha la yahdi al-qawma az-zalimin, at-Tabari glosses this way: Allah does not grant success in reaching the truth and the straight path to those who wronged themselves by drawing His displeasure on themselves through disbelief. As-Sa'di adds the line that carries furthest: part of wrongdoing is arrogance towards the truth after one has been able to reach it. Al-Muyassar speaks of Allah not granting success to Islam and to reaching the truth for those who wronged themselves.",
            "bn": "শেষ কথা, ইন্নাল্লাহা লা ইয়াহদিল কাওমায জালিমীন। তাবারীর ব্যাখ্যা: যারা কুফরি করে নিজেদের ওপর আল্লাহর অসন্তোষ ডেকে এনেছে, আর এভাবে নিজেদের প্রতি জুলুম করেছে, আল্লাহ তাদের সত্যে পৌঁছানোর আর সরল পথ পাওয়ার তাওফীক দেন না। সবচেয়ে সুদূরপ্রসারী কথাটা যোগ করেন সা'দী: সত্যে পৌঁছানোর সুযোগ পাওয়ার পরও তার সামনে অহংকার করা জুলুমেরই অংশ। মুয়াসসার বলে, যারা নিজেদের প্রতি জুলুম করেছে, আল্লাহ তাদের ইসলাম গ্রহণের আর সত্যে পৌঁছানোর তাওফীক দেন না।"
          },
          {
            "en": "This needs saying plainly. The verse names a believer from the Children of Israel and addresses deniers in the setting the commentators describe. It speaks only of what it names and licenses nothing against any living person or community, and it supports no verdict, favourable or hostile, on any present-day people, religion or state. What it leaves with the reader is a question about himself: when the proof is in front of me, is it the evidence I am weighing, or my standing?",
            "bn": "কথাটা সোজাসুজি বলা দরকার। তাফসীরকারেরা যে প্রেক্ষাপট বর্ণনা করেছেন, সেখানে আয়াতটি বনী ইসরাঈলের এক ঈমানদারের কথা বলে, আর অস্বীকারকারীদের সম্বোধন করে। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে একে দলিল বানানো যায় না। আজকের কোনো জাতি, ধর্ম বা রাষ্ট্র সম্পর্কে ভালো বা মন্দ কোনো রায়ও এ থেকে টানা যায় না। পাঠকের হাতে আয়াতটি রেখে যায় নিজের সম্পর্কে একটি প্রশ্ন: প্রমাণ যখন চোখের সামনে, তখন আমি কি প্রমাণটাকে মাপছি, নাকি নিজের মান-মর্যাদাকে?"
          }
        ]
      }
    ]
  },
  "46:11": {
    "sections": [
      {
        "h": {
          "en": "The Newcomers Become the Argument",
          "bn": "আগে আসা মানুষেরাই যখন আপত্তি"
        },
        "p": [
          {
            "en": "Law kana khayran ma sabaquna ilayh: had it been good, they would not have gone ahead of us to it. The previous verse asked the deniers to consider where they would stand if the Qur'an were from Allah; the reflection on 46:10 follows that question and the dispute over its witness. Here they speak. Their answer does not touch the question. It offers no flaw in the recited verses. It looks at the people who have already believed, and treats their early arrival as proof against what they believed in.",
            "bn": "লাও কানা খাইরান মা সাবাকূনা ইলাইহ: এটা ভালো কিছু হলে তারা আমাদের আগে এর দিকে পৌঁছাতে পারত না। ঠিক আগের আয়াতে অস্বীকারকারীদের ভেবে দেখতে বলা হয়েছিল, কুরআন আল্লাহর কাছ থেকে এসে থাকলে তাদের অবস্থা কী হবে। সেই প্রশ্ন আর তার সাক্ষীকে নিয়ে মতভেদ আছে ৪৬:১০ আয়াতের আলোচনায়। এবার তারা মুখ খুলল। কিন্তু প্রশ্নটার ধারেকাছেও গেল না। তিলাওয়াত করা আয়াতের কোনো ভুল তারা দেখাল না। তারা তাকাল যাঁরা আগেই ঈমান এনেছেন তাঁদের দিকে, আর তাঁদের আগে পৌঁছানোকেই দাঁড় করাল সেই ঈমানের বিপক্ষে প্রমাণ হিসেবে।"
          },
          {
            "en": "To whom are they talking? The words are lilladhina amanu, to or of those who believed, yet the verb says they preceded us, not you. Ibn Kathir takes it as something said about the believers. Al-Qurtubi records two explanations: the disbelievers may have been speaking to some of the believers about others, or the sentence may pass from direct address to the third person, as 10:22 does when it turns from you to them in the middle of a sea voyage. Al-Muyassar simply restores the address: you would not have preceded us to believing it.",
            "bn": "কথাটা তারা বলছে কাকে? আরবি শব্দ লিল্লাযীনা আমানূ, মানে মুমিনদের উদ্দেশে অথবা মুমিনদের সম্পর্কে। অথচ ক্রিয়াটি বলছে 'তারা আমাদের আগে গেছে', 'তোমরা' নয়। ইবন কাসীর একে ধরেন মুমিনদের সম্পর্কে বলা কথা হিসেবে। কুরতুবী দুটি ব্যাখ্যা লেখেন। হতে পারে, কাফিররা কিছু মুমিনের সঙ্গে অন্য মুমিনদের নিয়ে কথা বলছিল। আবার হতে পারে, বাক্যটি সরাসরি সম্বোধন ছেড়ে দূরের কারও কথা বলার ভঙ্গিতে চলে গেছে, যেমন ১০:২২ আয়াতে সমুদ্রযাত্রার মাঝখানে 'তোমরা' হয়ে যায় 'তারা'। মুয়াসসার সোজাসুজি সম্বোধনটাই ফিরিয়ে আনে: তোমরা আমাদের আগে এটা সত্য বলে মেনে নিতে পারতে না।"
          }
        ]
      },
      {
        "h": {
          "en": "We Are Mightier, and We",
          "bn": "আমরা বেশি সম্মানী, আর আমরা"
        },
        "p": [
          {
            "en": "At-Tabari carries two chains to Qatada, who heard in this the voice of the idolaters. In the first, some of them said: we are mightier, and we, and we; had it been good, so-and-so and so-and-so would not have gone ahead of us to it. Each we is left unfinished. In the second they were people who had been mightier than the believers before Islam, and they swore by Allah that the sons of so-and-so could not have beaten them to anything good.",
            "bn": "তাবারী কাতাদা পর্যন্ত দুটি সনদ আনেন। কাতাদা এ কথায় শুনেছেন মুশরিকদের গলা। প্রথম বর্ণনায় তাদের কিছু লোক বলেছিল: আমরা বেশি সম্মানী, আর আমরা, আর আমরা। এটা ভালো হলে অমুক আর অমুক আমাদের আগে এর কাছে পৌঁছাত না। প্রতিটি 'আমরা'র পর কথাটা অসমাপ্ত থেকে যায়। দ্বিতীয় বর্ণনায় তারা এমন লোক, জাহিলিয়াতের যুগে যাদের প্রতাপ মুমিনদের চেয়ে বেশি ছিল। আল্লাহর কসম খেয়ে তারা বলেছিল, ভালো কিছু হলে অমুকের সন্তানেরা তাদের আগে তা পেত না।"
          },
          {
            "en": "Ibn Kathir puts names to the so-and-sos: Bilal, 'Ammar, Suhayb and Khabbab (RA), and others like them among the weak, the male slaves and the female slaves. Then he explains what lay under the remark. The speakers believed that they themselves had standing with Allah and that He took special care of them. That, he says, was a gross mistake and a plain error, and he sets 6:53 beside it, where such people ask in wonder whether these are the ones Allah has favoured. The reflection on 6:53 stays with that question.",
            "bn": "সেই 'অমুক আর অমুক' কারা, ইবন কাসীর তাঁদের নাম বলেন: বিলাল, আম্মার, সুহাইব ও খাব্বাব (রাঃ), আর তাঁদের মতো দুর্বল মানুষ, দাস ও দাসীরা। তারপর তিনি দেখান, মন্তব্যটার তলায় কী ছিল। বক্তারা বিশ্বাস করত, আল্লাহর কাছে তাদের আলাদা মর্যাদা আছে, তাদের প্রতি তাঁর বিশেষ নজর আছে। তিনি বলেন, এটা ছিল মারাত্মক ভুল, স্পষ্ট ভ্রান্তি। এর পাশে তিনি রাখেন ৬:৫৩ আয়াত, যেখানে এমন লোকেরাই অবাক হয়ে জিজ্ঞেস করে, আল্লাহ কি এদেরই অনুগ্রহ করলেন? সেই প্রশ্ন নিয়ে বিস্তারিত আছে ৬:৫৩ আয়াতের আলোচনায়।"
          },
          {
            "en": "Qatada answers them briefly, and at-Tabari gives the answer in both reports: Allah singles out for His mercy whom He wills. The second adds that Allah honours with His mercy whom He wills. It does not say that the weak were chosen for being weak, or that the strong were shut out for being strong. It moves the whole matter away from rank. Guidance was never an honour handed down by seniority, so nobody's place in Makkah could show who ought to have received it before others.",
            "bn": "কাতাদা তাদের জবাব দেন এক কথায়, তাবারীর দুই বর্ণনাতেই তা আছে: আল্লাহ যাকে চান, তাকে নিজের রহমতের জন্য বেছে নেন। দ্বিতীয় বর্ণনায় আরও আছে, আল্লাহ যাকে চান নিজের রহমত দিয়ে সম্মানিত করেন। জবাবে বলা হয়নি যে দুর্বলেরা দুর্বল বলেই বাছাই হয়েছেন, বা শক্তিমানেরা শক্তিমান বলেই বাদ পড়েছে। কথাটা গোটা বিষয়কে পদমর্যাদার হিসাব থেকেই সরিয়ে আনে। হেদায়েত কোনোদিন বংশ বা বয়সের ক্রম ধরে বিলি হওয়া সম্মান ছিল না। তাই মক্কায় কার আসন কোথায়, তা দেখে বলা যেত না কার আগে পাওয়ার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "One Sentence, Several Reported Speakers",
          "bn": "এক কথা, বক্তা নিয়ে নানা বর্ণনা"
        },
        "p": [
          {
            "en": "Who said it is disputed. At-Tabari's first gloss gives the words to those Jews of the Children of Israel who denied the Prophet ﷺ, and he says openly that this follows from taking the witness of 46:10 to be 'Abdullah ibn Salam (RA). If 46:10 is about the idolaters of Quraysh, he continues, then this verse should be read of them too. Qatada did read it so, and at-Tabari remarks that in doing so he left his own explanation of 46:10. Al-Baghawi opens with the first view, and al-Qurtubi relays from ath-Tha'labi that most commentators held it.",
            "bn": "কথাটা কে বলেছিল, তা নিয়ে মতভেদ আছে। তাবারীর প্রথম ব্যাখ্যায় বক্তা বনী ইসরাঈলের সেই ইহুদিরা, যারা নবী ﷺ-কে অস্বীকার করেছিল। তিনি খোলাখুলি বলেন, ৪৬:১০ আয়াতের সাক্ষী আবদুল্লাহ ইবন সালাম (রাঃ) হলে তবেই এ ব্যাখ্যা দাঁড়ায়। আর ৪৬:১০ যদি কুরাইশের মুশরিকদের নিয়ে হয়, তবে এ আয়াতও তাদের নিয়েই পড়তে হবে। কাতাদা সেভাবেই পড়েছেন। তাবারীর মন্তব্য, এতে কাতাদা ৪৬:১০ নিয়ে নিজেরই ব্যাখ্যা ছেড়ে দিয়েছেন। বাগাভী শুরু করেন প্রথম মতটি দিয়ে। কুরতুবী সা'লাবী থেকে জানান, অধিকাংশ মুফাসসির এ মতই নিয়েছেন।"
          },
          {
            "en": "Al-Qurtubi announces six opinions on the occasion. Abu al-Mutawakkil tied it to Abu Dharr (RA), whose people of Ghifar accepted Islam, after which Quraysh made the remark about them. 'Urwa ibn az-Zubayr tied it to Zinnira (RA), a woman whose early Islam the chiefs of Quraysh held up in the same way; Ma'arif al-Qur'an also relays a report naming her, from Ibn al-Mundhir. Al-Kalbi and others heard stronger tribes speaking of smaller ones as mere herders of lambs. Masruq has the disbelievers say that the Jews would not have reached it before them.",
            "bn": "কুরতুবী বলেন, নাযিলের কারণ নিয়ে মত আছে ছয়টি। আবুল মুতাওয়াক্কিল একে যুক্ত করেন আবু যার (রাঃ)-এর সঙ্গে। তাঁর গোত্র গিফার ইসলাম গ্রহণ করলে কুরাইশ তাদের নিয়ে এ মন্তব্য করে। উরওয়া ইবনুয যুবাইর যুক্ত করেন যিন্নীরা (রাঃ)-এর সঙ্গে। এই নারীর আগেভাগে ইসলাম গ্রহণ নিয়েও কুরাইশের নেতারা একই কথা তুলেছিল। মাআরিফুল কুরআনও ইবনুল মুনযির থেকে তাঁর নামে একটি বর্ণনা আনে। কালবী ও আরও কেউ কেউ এতে শোনেন বড় গোত্রের কথা, যারা ছোট গোত্রকে বলেছিল নিছক ভেড়ার ছানার রাখাল। মাসরূকের বর্ণনায় কাফিররা বলে, ভালো হলে ইহুদিরা আমাদের আগে এতে পৌঁছাত না।"
          },
          {
            "en": "None of the commentaries read here grades any of these reports, so none is given here as settled fact. They do share one shape. Whether the speakers were chiefs in Makkah, tribesmen in the desert or people of an earlier scripture, each account has someone look at who came first and conclude that the thing itself cannot be good. The Qur'an gives the sentence without a name. It says only those who disbelieved, and so leaves the reader with the reasoning, which can be examined whoever first spoke it.",
            "bn": "এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এসব বর্ণনার মান জানায় না। তাই কোনোটিকে এখানে প্রমাণিত ঘটনা হিসেবে বলা হচ্ছে না। তবে সবগুলোর গড়ন এক। বক্তা মক্কার নেতা হোক, মরুভূমির গোত্রের লোক হোক, বা আগের কোনো কিতাবের অনুসারী হোক, প্রতিটি বর্ণনায় কেউ একজন দেখছে কে আগে এসেছে, আর তা থেকে ধরে নিচ্ছে জিনিসটাই ভালো হতে পারে না। কুরআন কথাটা এনেছে নাম ছাড়া। শুধু বলেছে, যারা কুফর করেছে। পাঠকের সামনে তাই থাকে যুক্তিটা, আর প্রথমে যে-ই বলে থাকুক, যুক্তিকে যাচাই করা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Stood There at First",
          "bn": "শুরুতে পাশে ছিলেন যাঁরা"
        },
        "p": [
          {
            "en": "No commentary read here attaches a graded hadith to the occasion of this verse. A general narration, not tied to it, shows who the first arrivals were. Al-Bukhari (3660) records in his Sahih that 'Ammar (RA), one of the men Ibn Kathir names, said: \"I saw the Messenger of Allah ﷺ, and there was no one with him but five slaves, two women, and Abu Bakr.\" (our translation) The narration lists them in that order and adds no comment.",
            "bn": "এখানে দেখা কোনো তাফসীর এ আয়াতের প্রেক্ষাপটে মান-জানানো কোনো হাদীস আনে না। একটি সাধারণ বর্ণনা আছে, আয়াতের সঙ্গে যুক্ত নয়, তবে তাতে দেখা যায় প্রথমে কারা এসেছিলেন। বুখারী তাঁর সহীহ গ্রন্থে (৩৬৬০) আম্মার (রাঃ) থেকে বর্ণনা করেন, ইবন কাসীর যাঁদের নাম বলেছেন তিনি তাঁদেরই একজন। তিনি বলেন: \"আমি রাসূলুল্লাহ ﷺ-কে দেখেছি, তখন তাঁর সঙ্গে পাঁচজন দাস, দুজন নারী আর আবু বকর ছাড়া কেউ ছিল না।\" (আমাদের অনুবাদ) বর্ণনাটি এই ক্রমেই তাঁদের কথা বলে, কোনো মন্তব্য জোড়ে না।"
          },
          {
            "en": "Yet Abu Bakr (RA) is in the same sentence, a free man standing with people who were owned. Another report in al-Bukhari (3754) shows how that company came to be spoken of later: 'Umar (RA) used to give Abu Bakr and Bilal (RA) one and the same title of honour, and to say that the first had set the second free. Those whose presence had been used as an argument against the message were now named with respect.",
            "bn": "অথচ একই বাক্যে আছেন আবু বকর (রাঃ)-ও, এক স্বাধীন মানুষ, দাঁড়িয়ে আছেন এমন মানুষদের পাশে যাঁদের মালিক ছিল অন্য কেউ। পরে এই সঙ্গীদের কথা কীভাবে বলা হতো, বুখারীর আরেকটি বর্ণনায় (৩৭৫৪) তা দেখা যায়। উমর (রাঃ) আবু বকর আর বিলাল (রাঃ) দুজনকেই একই সম্মানের উপাধিতে ডাকতেন, আর বলতেন, প্রথমজন দ্বিতীয়জনকে মুক্ত করেছেন। যাঁদের উপস্থিতিকে একদিন এই বার্তার বিরুদ্ধে যুক্তি বানানো হয়েছিল, এখন তাঁদের নাম উচ্চারিত হচ্ছে শ্রদ্ধার সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Questions Left Unanswered",
          "bn": "যে তিন প্রশ্নের জবাব নেই"
        },
        "p": [
          {
            "en": "As-Sa'di calls the remark bahraja, glitter with nothing behind it, and takes it apart by asking for its proof. What evidence shows that the mark of truth is for its deniers to reach it before the believers? Then he puts three questions. Are they purer in soul? Are they more complete in mind? Or is guidance in their hands? The remark only works if one of these is granted. Once they are said aloud, the sentence that sounded like an argument turns out to be a claim about the people making it.",
            "bn": "সা'দী এ কথাকে বলেন বাহরাজা, মানে এমন চাকচিক্য যার ভেতরে কিছু নেই। তারপর প্রমাণ চেয়ে একে খুলে ফেলেন। কোন দলিল বলে যে সত্যের চিহ্ন হলো, অস্বীকারকারীরা মুমিনদের আগে সেখানে পৌঁছাবে? এরপর তিনি তিনটি প্রশ্ন রাখেন। তাদের অন্তর কি বেশি পবিত্র? তাদের বুদ্ধি কি বেশি পূর্ণ? নাকি হেদায়েত তাদেরই হাতে? এর কোনো একটা মেনে নিলে তবেই কথাটা টেকে। প্রশ্নগুলো মুখে উচ্চারণ করলেই বোঝা যায়, যা যুক্তি বলে শোনাচ্ছিল, তা আসলে বক্তাদের নিজেদের সম্পর্কেই এক দাবি।"
          },
          {
            "en": "Ma'arif al-Qur'an describes the habit from inside. Pride bends the intellect as well, it says: an arrogant person takes his own opinions and deeds as the criterion for right and wrong, good and bad, and if he does not like a thing he counts everyone who does as foolish. Ibn Kathir closes his comment with the Prophet's ﷺ definition of pride, which has two halves, refusing the truth and looking down on people. The full narration is in the reflection on 7:48. This one remark manages both halves at once.",
            "bn": "মাআরিফুল কুরআন অভ্যাসটাকে দেখায় ভেতর থেকে। অহংকার বুদ্ধিকেও বাঁকিয়ে দেয়। অহংকারী মানুষ নিজের মত আর নিজের কাজকেই বানায় ঠিক-বেঠিক, ভালো-মন্দের মাপকাঠি। কোনো কিছু তার পছন্দ না হলে, যারা সেটা পছন্দ করে তাদের সবাইকে সে বোকা ভাবে। ইবন কাসীর আলোচনা শেষ করেন নবী ﷺ-এর দেওয়া অহংকারের সংজ্ঞা দিয়ে। তার দুটি ভাগ: সত্যকে মানতে না চাওয়া, আর মানুষকে ছোট করে দেখা। পুরো হাদীসটি আছে ৭:৪৮ আয়াতের আলোচনায়। এই একটা মন্তব্যে দুটো ভাগই একসঙ্গে ধরা পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Argument That Turns Around",
          "bn": "যে যুক্তি নিজের দিকেই ফেরে"
        },
        "p": [
          {
            "en": "Al-Qurtubi passes on from al-Mawardi that this objection rebounds on those who make it. Anyone who differs with them can say it back: if what you follow were good, we would not have turned away from it; and if your denial of the Messenger were good, you would not have been ahead of us in it. An argument that serves both sides equally well proves nothing for either. It shows only that two groups arrived at different times.",
            "bn": "কুরতুবী মাওয়ার্দী থেকে জানান, এ আপত্তি উল্টে গিয়ে আপত্তিকারীদের উপরেই পড়ে। তাদের সঙ্গে যার মতের মিল নেই, সে-ই কথাটা ফিরিয়ে দিতে পারে: তোমরা যা মানো তা ভালো হলে আমরা তা থেকে মুখ ফেরাতাম না। আর রাসূলকে তোমাদের অস্বীকার করাটা ভালো হলে তোমরা তাতে আমাদের আগে থাকতে না। যে যুক্তি দুই পক্ষের কাজেই সমান লাগে, তা কারও পক্ষেই কিছু প্রমাণ করে না। তাতে শুধু এটুকু জানা যায় যে দুই দল দুই সময়ে পৌঁছেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Running Down What They Missed",
          "bn": "না পেয়ে তার নিন্দা"
        },
        "p": [
          {
            "en": "Wa-idh lam yahtadu bihi: and since they were not guided by it. By what? Al-Qurtubi lists faith, the Qur'an, and Muhammad ﷺ. Ibn Kathir, al-Baghawi and al-Muyassar say the Qur'an, and al-Baghawi adds, as the people of faith were guided by it. At-Tabari joins the Messenger to the message: they did not see, through Muhammad ﷺ and the guidance he brought from Allah, the way to the straight road. The same Book was recited to both groups, and one of them found its way by it.",
            "bn": "ওয়া ইয লাম ইয়াহতাদূ বিহী: আর যেহেতু তারা এর দ্বারা পথ পেল না। কীসের দ্বারা? কুরতুবী তিনটি মত লেখেন: ঈমান, কুরআন, মুহাম্মাদ ﷺ। ইবন কাসীর, বাগাভী ও মুয়াসসার বলেন কুরআন। বাগাভী সঙ্গে জোড়েন, যেমন করে ঈমানদারেরা এর দ্বারা পথ পেয়েছে। তাবারী বার্তাবাহক আর বার্তাকে একসঙ্গে ধরেন: মুহাম্মাদ ﷺ আর আল্লাহর কাছ থেকে তিনি যে হেদায়েত এনেছেন, তা দিয়ে তারা সোজা পথটা দেখতে পেল না। একই কিতাব দুই দলকেই শোনানো হয়েছিল, এক দল তা দিয়ে পথ খুঁজে নিল।"
          },
          {
            "en": "As-Sa'di reads the clause as the cause of everything that follows. They were consoling themselves, he says, like a person who could not get hold of a thing and then set about disparaging it. The greatest of gifts had passed them by, so they attacked it as a lie, when it is the truth in which there is no doubt. Al-Qurtubi likewise says that when they did not find guidance they turned hostile to it, and he relates an exchange about being the enemy of what one does not know; the reflection on 10:39 tells it.",
            "bn": "সা'দীর কাছে পরের সবকিছুর কারণ এই অংশেই। তিনি বলেন, তারা নিজেদের সান্ত্বনা দিচ্ছিল, ঠিক সেই লোকের মতো যে কোনো জিনিস হাতে পায়নি, তারপর তার নিন্দা শুরু করেছে। সবচেয়ে বড় দান তাদের হাতছাড়া হয়ে গেল, তাই তারা তাকে মিথ্যা বলে আঘাত করল। অথচ এ সেই সত্য যাতে কোনো সন্দেহ নেই। কুরতুবীও বলেন, হেদায়েত না পেয়ে তারা এর শত্রু হয়ে উঠল। মানুষ যা জানে না তার শত্রু হয়, এ নিয়ে একটা কথোপকথনও তিনি আনেন। সেটি আছে ১০:৩৯ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "When Old Is an Insult",
          "bn": "পুরনো বলা যখন কটাক্ষ"
        },
        "p": [
          {
            "en": "Fa-sa-yaquluna hadha ifkun qadim: so they will say, this is an ancient falsehood. Ibn Kathir glosses ifk as a lie and qadim as handed down from people of old, and says that they belittle the Qur'an and its people by it. At-Tabari explains: lies out of the reports of the ancients. He supports this with 25:5, where they call it tales of the former peoples that he has had written down, and al-Baghawi and al-Qurtubi recall the same phrase. The charge of outside help is answered in the reflection on 25:4.",
            "bn": "ফাসাইয়াকূলূনা হাযা ইফকুন কাদীম: তাই তারা বলবে, এ তো এক পুরনো মিথ্যা। ইবন কাসীর ইফকের অর্থ করেন মিথ্যা, আর কাদীমের অর্থ করেন আগের যুগের মানুষের কাছ থেকে চলে আসা। তিনি বলেন, এ কথায় তারা কুরআন আর কুরআনের অনুসারীদের ছোট করে। তাবারীর ব্যাখ্যা: আগের লোকদের খবর থেকে নেওয়া মিথ্যা। সমর্থনে তিনি আনেন ২৫:৫ আয়াত, যেখানে তারা একে বলে আগের লোকদের কাহিনী, যা তিনি লিখিয়ে নিয়েছেন। বাগাভী ও কুরতুবীও একই কথা মনে করিয়ে দেন। বাইরের সাহায্য নেওয়ার অভিযোগের জবাব আছে ২৫:৪ আয়াতের আলোচনায়।"
          },
          {
            "en": "Set the two halves of the verse side by side. This is our own observation, not the commentators'. In the first half the message is refused because of the people who have newly come to it. In the second it is refused for being too old. The followers are wrong and the age is wrong, and in neither half has anyone said what in the message is untrue. The next verse takes up the word ancient and answers it by naming the Book of Musa (AS); the reflection on 46:12 follows that reply.",
            "bn": "আয়াতের দুই অংশ পাশাপাশি রাখা যাক। কথাটা আমাদের নিজেদের লক্ষ করা, মুফাসসিরদের নয়। প্রথম অংশে বার্তাটা নাকচ হচ্ছে তার নতুন অনুসারীদের দেখে। দ্বিতীয় অংশে নাকচ হচ্ছে বেশি পুরনো বলে। অনুসারী ঠিক নেই, বয়সও ঠিক নেই, অথচ বার্তার কোন কথাটা অসত্য, দুই অংশের কোথাও কেউ তা বলল না। পরের আয়াত 'পুরনো' শব্দটাই তুলে নেয়, আর মূসা (আঃ)-এর কিতাবের নাম নিয়ে তার জবাব দেয়। সেই জবাব নিয়ে কথা আছে ৪৬:১২ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Arriving After Someone Else",
          "bn": "অন্যের পরে পৌঁছালেও ক্ষতি নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse reports what certain deniers said, and the commentators differ over who they were. It describes their reasoning and licenses nothing against any living person or community, whether Jewish, Arab or any other. Nor does it turn the scale over and make poverty a proof of being right or wealth a proof of being wrong; Abu Bakr (RA) stood in that first small company too. What it takes away is the use of anyone's rank, high or low, as evidence about the truth.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কিছু অস্বীকারকারীর কথা জানায়, আর তারা কারা ছিল তা নিয়ে মুফাসসিরদের মতভেদ আছে। আয়াত তাদের যুক্তির বর্ণনা দেয়। জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এটা কোনো কিছুর অনুমতি দেয় না, সে ইহুদি হোক, আরব হোক বা অন্য কেউ। দাঁড়িপাল্লাটা উল্টে দিয়ে আয়াত এও বলে না যে গরিব হলেই ঠিক, ধনী হলেই ভুল। প্রথম দিনের সেই ছোট দলে আবু বকর (রাঃ)-ও ছিলেন। আয়াত যা কেড়ে নেয় তা হলো, উঁচু বা নিচু কারও পদমর্যাদাকে সত্যের প্রমাণ বানানোর সুযোগ।"
          },
          {
            "en": "The remark is easy to recognise in smaller things. A younger colleague starts praying on time, a cousin with little schooling learns to recite well, a neighbour we never took seriously gives up a bad habit, and something in us looks for the flaw. As-Sa'di's picture of a man disparaging what he could not reach is worth keeping for that moment. We can say instead: they got there before me, and it is good. Being second costs nothing but a little pride, and the way they took is open to us.",
            "bn": "ছোট ছোট ব্যাপারে এ কথাটা সহজেই চেনা যায়। বয়সে ছোট সহকর্মী সময়মতো নামায ধরেছে, অল্প পড়াশোনা জানা চাচাতো ভাই সুন্দর তিলাওয়াত শিখে ফেলেছে, যে প্রতিবেশীকে কোনোদিন গুরুত্ব দিইনি সে একটা খারাপ অভ্যাস ছেড়েছে। আর আমাদের ভেতরে কেউ একজন খুঁত খুঁজতে শুরু করে। যা নাগালে আসেনি তার নিন্দা করা মানুষ, সা'দীর আঁকা এই ছবিটা ঠিক তখনই মনে রাখার মতো। এর বদলে আমরা বলতে পারি: সে আমার আগে পৌঁছেছে, আর জিনিসটা ভালো। দ্বিতীয় হতে একটু অহংকার ছাড়া আর কিছু খরচ হয় না। যে পথে সে গেছে, তা আমাদের জন্যও খোলা।"
          }
        ]
      }
    ]
  },
  "46:12": {
    "sections": [
      {
        "h": {
          "en": "Older Than the Charge",
          "bn": "অভিযোগের চেয়েও পুরনো"
        },
        "p": [
          {
            "en": "The verse answers a sneer. In 46:11 those who disbelieve say of the believers that had this been any good, they would not have reached it before us, and when they are not guided by it they say, this is an ancient falsehood. Ibn Kathir explains the charge: they meant that the Qur'an had been copied and taken from ancient peoples. The next words, wa-min qablihi kitabu Musa, take up the deniers' word ancient and answer it.",
            "bn": "আয়াতটি এক বিদ্রূপের জবাব। ৪৬:১১ আয়াতে কাফিররা মু'মিনদের সম্পর্কে বলে, এটা ভালো কিছু হলে ওরা আমাদের আগে সেখানে পৌঁছাতে পারত না। আর এর দ্বারা যখন তারা পথ পায় না, তখন বলে, এ তো এক পুরনো মিথ্যা। ইবন কাসীর অভিযোগটা খুলে বলেন: তাদের দাবি ছিল, কুরআন প্রাচীন লোকদের কাছ থেকে নকল করে নেওয়া। পরের কথাগুলো, ওয়া মিন কাবলিহী কিতাবু মূসা, অস্বীকারকারীদের মুখের সেই 'পুরনো' শব্দটাই তুলে নিয়ে তার জবাব দেয়।"
          },
          {
            "en": "Before it, the verse says, was the Book of Musa. Every commentator consulted here names that book as the Torah: at-Tabari, Ibn Kathir, al-Qurtubi, al-Baghawi and al-Muyassar say so in plain words, and as-Sa'di speaks of the Torah that Allah sent down to Musa (AS). So the Qur'an is old in a sense the deniers did not intend. It stands in a line. And what came before it, the verse calls a guide and a mercy.",
            "bn": "আয়াত বলছে, এর আগে ছিল মূসার কিতাব। এখানে যত তাফসীর দেখা হয়েছে, সবগুলোতেই সেই কিতাব তাওরাত। তাবারী, ইবন কাসীর, কুরতুবী, বাগাভী আর মুয়াসসার সোজাসুজি তা-ই বলেন। সা'দী বলেন সেই তাওরাতের কথা, যা আল্লাহ মূসা (আঃ)-এর উপর নাযিল করেছিলেন। তাহলে কুরআন পুরনো ঠিকই, তবে অস্বীকারকারীরা যে অর্থে বলেছিল সে অর্থে নয়। কুরআন দাঁড়িয়ে আছে এক ধারাবাহিকতার ভেতরে। আর এর আগে যা এসেছিল, আয়াত নিজেই তাকে বলছে পথপ্রদর্শক ও রহমত।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the verse as doing two jobs in its passage. It proves what 46:9 had the Prophet ﷺ say, that he is no unprecedented messenger and the Qur'an no singular book to raise doubts: Musa (AS) came before him as a messenger, and the Torah was revealed to him. It also supports 46:10, because Musa (AS) and the Torah are themselves witnesses that Muhammad ﷺ is Allah's messenger and the Qur'an is Allah's Book.",
            "bn": "মাআরিফুল কুরআনের মতে আয়াতটি এই অংশে দুটি কাজ করছে। প্রথমত, ৪৬:৯ আয়াতে নবী ﷺ-কে যা বলতে বলা হয়েছিল, তার প্রমাণ দেয়। তিনি রসূলদের মধ্যে নতুন কেউ নন, আর কুরআনও এমন অভূতপূর্ব কিতাব নয় যা নিয়ে মনে সন্দেহ জাগবে। তাঁর আগে মূসা (আঃ) রসূল হয়ে এসেছিলেন, আর তাঁর উপর তাওরাত নাযিল হয়েছিল। দ্বিতীয়ত, এটা ৪৬:১০ আয়াতকে সমর্থন করে। কারণ মুহাম্মাদ ﷺ যে আল্লাহর রসূল আর কুরআন যে আল্লাহর কিতাব, তার সাক্ষী স্বয়ং মূসা (আঃ) ও তাওরাত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Book Walked Behind",
          "bn": "যে কিতাবের পেছনে চলা হয়"
        },
        "p": [
          {
            "en": "Imaman: as an imam. The commentators gloss the word by what an imam is for, which is being followed. At-Tabari says an imam for the Children of Isra'il, ya'tammuna bihi, which they take as their lead. Al-Baghawi writes yuqtada bihi, something followed as a model, and al-Qurtubi writes yuqtada bima fihi, followed in what it contains. Al-Muyassar joins the two strands: an imam for the Children of Isra'il, whom they would follow.",
            "bn": "ইমামান: ইমাম হিসেবে। তাফসীরকারেরা শব্দটার ব্যাখ্যা দেন ইমামের কাজ দিয়ে, আর সে কাজ হলো অনুসৃত হওয়া। তাবারী বলেন, বানী ইসরাঈলের জন্য ইমাম, ইয়া'তাম্মূনা বিহী, যাকে তারা নেতা মেনে চলবে। বাগাভী লেখেন ইউকতাদা বিহী, অর্থাৎ যাকে আদর্শ ধরে অনুসরণ করা হয়। কুরতুবী লেখেন ইউকতাদা বিমা ফীহি, অর্থাৎ তাতে যা আছে তার অনুসরণ করা হয়। মুয়াসসার দুই ব্যাখ্যাকে একসঙ্গে বাঁধে: বানী ইসরাঈলের জন্য ইমাম, যার অনুসরণ তারা করবে।"
          },
          {
            "en": "As-Sa'di calls the Torah that Allah sent down to Musa the most complete and the best of the heavenly books after the Qur'an. The Children of Isra'il, he says, were to follow it and be guided by it, and so gain the good of this world and the next. None of these five reads imam as a title of honour alone. Each makes it a book whose worth is realised when people walk behind it.",
            "bn": "সা'দী মূসার উপর নাযিল হওয়া তাওরাতকে বলেন কুরআনের পর আসমানি কিতাবগুলোর মধ্যে সবচেয়ে পূর্ণাঙ্গ ও সবচেয়ে উত্তম। তাঁর ভাষায়, বানী ইসরাঈল এর অনুসরণ করবে আর এর মাধ্যমে পথ পাবে, ফলে দুনিয়া ও আখিরাতের কল্যাণ লাভ করবে। এই পাঁচজনের কেউই ইমাম শব্দটাকে শুধু সম্মানের উপাধি হিসেবে পড়েন না। প্রত্যেকের কাছে এটা এমন কিতাব, যার মূল্য ফুটে ওঠে তখনই যখন মানুষ তার পেছনে চলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy That Reached the Doers",
          "bn": "আমলকারীর কাছে পৌঁছানো রহমত"
        },
        "p": [
          {
            "en": "Wa-rahmatan: and a mercy. At-Tabari says a mercy for them, which We sent down upon them. Al-Baghawi says a mercy from Allah for whoever believed in it. Al-Muyassar widens it by a clause: a mercy for whoever believed in it and acted on what is in it. The three agree that the mercy was real and that it reached people through the book. The last two tie it to belief, and al-Muyassar adds the doing as well.",
            "bn": "ওয়া রাহমাতান: আর রহমত হিসেবে। তাবারী বলেন, তাদের জন্য রহমত, যা আমি তাদের উপর নাযিল করেছি। বাগাভী বলেন, যে এর উপর ঈমান এনেছে তার জন্য আল্লাহর পক্ষ থেকে রহমত। মুয়াসসার আরেকটু যোগ করে: যে এর উপর ঈমান এনেছে আর এতে যা আছে সে অনুযায়ী আমল করেছে, তার জন্য রহমত। তিনজনই একমত যে রহমতটা ছিল সত্যিকারের, আর তা মানুষের কাছে পৌঁছেছিল কিতাবের মাধ্যমে। শেষ দুজন একে ঈমানের সঙ্গে জুড়ে দেন, আর মুয়াসসার জুড়ে দেয় আমলকেও।"
          },
          {
            "en": "That gives the verse a quiet edge for its first listeners. Those who called the Qur'an an ancient lie were pointed to an older scripture as its precedent, and that scripture is described by what it gave to those who followed it. A book is honoured in this verse by being followed. To hold it in respect while leaving its guidance unused is to keep the imam and refuse to walk behind.",
            "bn": "প্রথম শ্রোতাদের জন্য এখানে একটা নীরব খোঁচা আছে। যারা কুরআনকে পুরনো মিথ্যা বলেছিল, তাদের সামনে তুলে ধরা হলো তার চেয়েও পুরনো এক কিতাব। আর সেই কিতাবের পরিচয় দেওয়া হলো, যারা তার অনুসরণ করেছিল তাদের সে কী দিয়েছিল তা দিয়ে। এ আয়াতে কিতাবের সম্মান তার অনুসরণে। কুরআনকে সম্মান করলাম অথচ তার হিদায়াত কাজে লাগালাম না, তাহলে ইমামকে রেখে দিলাম ঠিকই, কিন্তু তার পেছনে চলতে রাজি হলাম না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Clause the Reader Supplies",
          "bn": "যে অংশ পাঠক পূরণ করে"
        },
        "p": [
          {
            "en": "The Arabic is compressed. At-Tabari notes that the statement about the Book of Musa comes without its completion, because the context shows what completes it. Spelled out, he says, it runs: before it was the Book of Musa, as an imam and a mercy, which We sent down to him, and this is a Book We sent down in an Arabic tongue. Al-Qurtubi reads imaman as describing a state, the sense being that the Book of Musa went before it as an imam.",
            "bn": "আরবি বাক্যটা সংক্ষিপ্ত। তাবারী লক্ষ করেন, মূসার কিতাব সম্পর্কে কথাটা পুরো না করেই রাখা হয়েছে, কারণ প্রসঙ্গ থেকেই বোঝা যায় কী দিয়ে তা পূর্ণ হবে। তাঁর মতে খুলে বললে বাক্যটা দাঁড়ায় এমন: এর আগে ছিল মূসার কিতাব, ইমাম ও রহমত হিসেবে, যা আমি তাঁর উপর নাযিল করেছিলাম। আর এ এমন কিতাব, যা আমি নাযিল করেছি আরবি ভাষায়। কুরতুবী ইমামান শব্দটিকে অবস্থাবাচক হিসেবে পড়েন। তাঁর মতে অর্থ হলো: মূসার কিতাব ইমাম হয়ে এর আগে আগে এসেছিল।"
          },
          {
            "en": "Al-Baghawi reports from Abu 'Ubayda an implied verb: We made it an imam and a mercy. Then he supplies a different missing clause: the Book of Musa went before it as an imam, and they were not guided by it, as Allah said in the previous verse, and when they are not guided by it. On al-Baghawi's reading, the refusal named in 46:11 echoes into 46:12. A guide had gone ahead of the Qur'an, and the deniers of 46:11 were not guided by that one either.",
            "bn": "বাগাভী আবু উবায়দা থেকে একটা উহ্য ক্রিয়ার কথা আনেন: আমি একে বানিয়েছি ইমাম ও রহমত। এরপর তিনি অন্য একটা বাদ পড়া অংশ পূরণ করেন: মূসার কিতাব ইমাম হয়ে এর আগে এসেছিল, আর তারা এর দ্বারা পথ পায়নি। এর সমর্থনে তিনি আগের আয়াতের কথা টানেন: আর যখন তারা এর দ্বারা পথ পায় না। বাগাভীর পাঠে ৪৬:১১ আয়াতের প্রত্যাখ্যানের প্রতিধ্বনি শোনা যায় ৪৬:১২ আয়াতে। কুরআনের আগেও এক পথপ্রদর্শক এসেছিল, আর ৪৬:১১ আয়াতের অস্বীকারকারীরা সেটা থেকেও পথ নেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Witness, Not a Copy",
          "bn": "নকল নয়, সাক্ষী"
        },
        "p": [
          {
            "en": "Wa-hadha kitabun musaddiqun: and this is a confirming Book. Ibn Kathir says confirming what came before it of the earlier books. Al-Baghawi says the Qur'an confirms the books that were before it. Al-Qurtubi says confirming the Torah and what came before it of the books, then records a second view, introduced with it is said: confirming the Prophet ﷺ. As-Sa'di explains how: the Qur'an bore witness to the truth of the earlier books, and confirmed them by agreeing with them.",
            "bn": "ওয়া হাযা কিতাবুম মুসাদ্দিকুন: আর এ এক সত্যায়নকারী কিতাব। ইবন কাসীর বলেন, আগে যে কিতাবগুলো এসেছে সেগুলোর সত্যায়নকারী। বাগাভী বলেন, কুরআন তার আগের কিতাবগুলোকে সত্য বলে ঘোষণা করে। কুরতুবীর ব্যাখ্যা: তাওরাত আর তার আগের কিতাবগুলোর সত্যায়নকারী। এরপর 'বলা হয়' কথাটা দিয়ে তিনি আরেকটা মত আনেন: নবী ﷺ-এর সত্যায়নকারী। সত্যায়নটা কীভাবে হয়, সা'দী তা খুলে বলেন: কুরআন আগের কিতাবগুলোর সত্যতার সাক্ষ্য দিয়েছে, আর তাদের সঙ্গে মিলে গিয়ে তাদের সত্য প্রমাণ করেছে।"
          },
          {
            "en": "At-Tabari words the confirmation with a content. In one place he gives it as an Arabic Book confirming the Torah, the Book of Musa, in this: that Muhammad is Allah's messenger and that what he brought is truth from Allah. On the construction he prefers, the sense is that this Qur'an confirms the Book of Musa, that Muhammad is a prophet sent, in an Arabic tongue. Ma'arif al-Qur'an's remark, that Musa (AS) and the Torah are witnesses to the Prophet ﷺ, points the same way.",
            "bn": "তাবারী সত্যায়নের একটা বিষয়বস্তুও উল্লেখ করেন। এক জায়গায় তিনি বলেন, আরবি ভাষার এ কিতাব মূসার কিতাব তাওরাতকে সত্যায়ন করে এই কথায় যে, মুহাম্মাদ আল্লাহর রসূল, আর তিনি যা এনেছেন তা আল্লাহর পক্ষ থেকে আসা সত্য। তিনি যে ব্যাকরণগত গঠন পছন্দ করেন, সে অনুযায়ী অর্থ দাঁড়ায়: এ কুরআন আরবি ভাষায় মূসার কিতাবকে সত্যায়ন করে এই কথায় যে, মুহাম্মাদ প্রেরিত নবী। মাআরিফুল কুরআনের কথাও একই দিকে ইঙ্গিত করে: মূসা (আঃ) আর তাওরাত নবী ﷺ-এর পক্ষে সাক্ষী।"
          },
          {
            "en": "Set beside the charge of 46:11, the word does quiet work. The deniers said the Qur'an was taken from ancient peoples. The verse calls it musaddiq, and as-Sa'di's gloss is bearing witness to the truth of what came before. A copy repeats its source and adds nothing to it. A witness stands beside an earlier witness and says the same thing is true. The verse places the Qur'an in the second role.",
            "bn": "৪৬:১১ আয়াতের অভিযোগের পাশে রাখলে শব্দটা নিঃশব্দে অনেক কাজ করে। অস্বীকারকারীরা বলেছিল, কুরআন প্রাচীন লোকদের কাছ থেকে নেওয়া। আয়াত একে বলছে মুসাদ্দিক, আর সা'দীর ব্যাখ্যায় তার মানে আগে যা এসেছে তার সত্যতার সাক্ষ্য দেওয়া। নকল তার উৎসেরই পুনরাবৃত্তি, নিজে কিছু যোগ করে না। সাক্ষী কিন্তু আগের সাক্ষীর পাশে দাঁড়িয়ে বলে, একই কথা সত্য। আয়াত কুরআনকে রাখছে এই দ্বিতীয় ভূমিকায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Plain to Take In",
          "bn": "সহজে গ্রহণযোগ্য ভাষা"
        },
        "p": [
          {
            "en": "Lisanan 'arabiyyan: in an Arabic tongue. Ibn Kathir glosses it in three words: eloquent, plain and clear. As-Sa'di gives the reason Allah made it so: that it be easy to take up and easy to remember. The language is chosen for access. A warning that cannot be understood warns no one, and good news that cannot be kept in mind is soon forgotten.",
            "bn": "লিসানান আরাবিয়্যান: আরবি ভাষায়। ইবন কাসীর এর ব্যাখ্যা দেন তিনটি শব্দে: বিশুদ্ধ, সুস্পষ্ট, পরিষ্কার। সা'দী বলেন আল্লাহ কেন একে এমন করেছেন: যাতে তা গ্রহণ করা সহজ হয় আর মনে রাখা সহজ হয়। ভাষা বাছাই করা হয়েছে যাতে মানুষ সহজে কাছে পৌঁছাতে পারে। যে সতর্কবাণী বোঝা যায় না, তা কাউকে সতর্ক করে না। আর যে সুসংবাদ মনে রাখা যায় না, তা দ্রুত হারিয়ে যায়।"
          },
          {
            "en": "The grammarians, at-Tabari reports, differed over what governs the accusative lisanan. Some Basrans made it a description of the Book in the form of a state, or the object of an implied verb, I mean. Others made it the object of musaddiq itself. At-Tabari rejects that as meaningless, since the Arabic tongue is this Book, which would then confirm itself, unless the Arabic tongue is taken as Muhammad ﷺ, a line he allows as possible.",
            "bn": "তাবারী জানান, লিসানান শব্দটি কর্মকারকে কেন এল, তা নিয়ে ব্যাকরণবিদেরা একমত ছিলেন না। বসরার কয়েকজন একে কিতাবের অবস্থাবাচক বিশেষণ ধরেছেন, অথবা উহ্য ক্রিয়া 'আমি বোঝাচ্ছি'-এর কর্ম। আরেক দল একে মুসাদ্দিক শব্দেরই কর্ম ধরেছেন। তাবারী এ মতকে অর্থহীন বলে নাকচ করেন। কারণ আরবি ভাষা মানে তো এ কিতাবই, তাহলে কিতাব নিজেকেই সত্যায়ন করছে দাঁড়ায়। তবে আরবি ভাষা বলতে যদি মুহাম্মাদ ﷺ-কে বোঝানো হয়, সেটাকে তিনি সম্ভাব্য ব্যাখ্যা হিসেবে মেনে নেন।"
          },
          {
            "en": "At-Tabari's own choice is a state of the Book implied within musaddiq: this Qur'an confirms the Book of Musa, in an Arabic tongue. He notes that the reading of Ibn Mas'ud (RA) is reported as and this is a Book confirming what was before it, an Arabic tongue. Al-Qurtubi lists the same options, records the view that the tongue is the Prophet ﷺ, and judges it unlikely that the tongue is the Qur'an, for then it would confirm itself.",
            "bn": "তাবারীর নিজের পছন্দ: মুসাদ্দিক শব্দের ভেতরে যে কিতাবের উল্লেখ লুকিয়ে আছে, লিসানান তারই অবস্থা বোঝায়। অর্থাৎ এ কুরআন আরবি ভাষায় মূসার কিতাবকে সত্যায়ন করে। তিনি আরও উল্লেখ করেন, ইবন মাসউদ (রাঃ)-এর কিরাআত বর্ণিত আছে এভাবে: আর এ কিতাব তার আগে যা আছে তার সত্যায়নকারী, আরবি ভাষায়। কুরতুবীও একই মতগুলো তুলে ধরেন। ভাষা বলতে নবী ﷺ, এ মতটিও তিনি উল্লেখ করেন। আর ভাষা মানে কুরআন, এ ব্যাখ্যাকে তিনি দূরবর্তী মনে করেন, কারণ তাহলে কিতাব নিজেকেই সত্যায়ন করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Delivers the Warning",
          "bn": "সতর্কবাণী কার মুখে"
        },
        "p": [
          {
            "en": "Li-yundhira: that it may warn. The readers divided over the first letter. At-Tabari says most readers of the Hijaz recite li-tundhira, that you may warn, addressed to Muhammad ﷺ, and most readers of Iraq recite li-yundhira, that it may warn, with the Book as subject. Whichever of the two a reciter follows, he says, he is right. Al-Qurtubi names those who read with ta': Nafi', Ibn 'Amir and al-Bazzi, the choice of Abu 'Ubayd and Abu Hatim, and cites in support you are only a warner (13:7).",
            "bn": "লিয়ুনযিরা: যাতে তা সতর্ক করে। প্রথম অক্ষরটি নিয়ে কারীদের মধ্যে ভিন্নতা আছে। তাবারী বলেন, হিজাযের অধিকাংশ কারী পড়েন লিতুনযিরা, যাতে তুমি সতর্ক কর, সম্বোধন মুহাম্মাদ ﷺ-এর প্রতি। আর ইরাকের অধিকাংশ কারী পড়েন লিয়ুনযিরা, যাতে তা সতর্ক করে, অর্থাৎ কিতাব সতর্ক করে। তাঁর মতে এই দুই পাঠের যেকোনোটা যে পড়বে, সে সঠিক। কুরতুবী তা দিয়ে পড়া কারীদের নাম দেন: নাফে', ইবন আমির ও বাযযী। আবু উবাইদ ও আবু হাতিম এটাই বেছে নিয়েছেন। সমর্থনে তিনি আনেন: তুমি তো কেবল সতর্ককারী (১৩:৭)।"
          },
          {
            "en": "Al-Baghawi's list differs a little: the people of the Hijaz and Sham, and Ya'qub. Al-Qurtubi also records that the reading with ya' has been taken as speaking of the Messenger rather than of the Book. At-Tabari's verdict that both readings are right lets them stand together. The Book warns by what it says, and the Messenger ﷺ warns by reciting it and living by it. Two verses earlier, 46:9 had already had him say that he is nothing but a clear warner.",
            "bn": "বাগাভীর তালিকা একটু আলাদা: হিজায ও শামের লোকেরা, আর ইয়াকুব। কুরতুবী আরও উল্লেখ করেন, ইয়া দিয়ে পড়ার বেলাতেও কেউ কেউ একে কিতাবের বদলে রসূলের কথা হিসেবে বুঝেছেন। তাবারী যখন বলেন দুটো পাঠই সঠিক, তখন দুটোকে পাশাপাশি রাখা যায়। কিতাব সতর্ক করে তার বাণী দিয়ে, আর রসূল ﷺ সতর্ক করেন তা তিলাওয়াত করে আর সে অনুযায়ী জীবন যাপন করে। দুই আয়াত আগে ৪৬:৯ আয়াতেই তাঁকে দিয়ে বলানো হয়েছে, তিনি স্পষ্ট সতর্ককারী ছাড়া আর কিছু নন।"
          },
          {
            "en": "Alladhina zalamu: those who did wrong. At-Tabari says those who wronged themselves by disbelieving in Allah through worshipping others besides Him. Al-Qurtubi and al-Muyassar say wronged themselves through disbelief and disobedience. As-Sa'di widens it to disbelief, open sin and disobedience, and puts a condition on the warning: if they persist in their wrong, it warns them of a grievous punishment. Al-Baghawi names the immediate audience as the idolaters of Makkah, and Ibn Kathir says it carries a warning to the disbelievers.",
            "bn": "আল্লাযীনা যালামূ: যারা জুলুম করেছে। তাবারী বলেন, যারা আল্লাহকে অস্বীকার করে আর তাঁকে ছেড়ে অন্যের ইবাদত করে নিজেদের উপর জুলুম করেছে। কুরতুবী ও মুয়াসসার বলেন, কুফর আর নাফরমানি দিয়ে যারা নিজেদের উপর জুলুম করেছে। সা'দী এর পরিধি বাড়িয়ে আনেন কুফর, ফিসক ও নাফরমানি পর্যন্ত। সঙ্গে সতর্কবাণীতে একটা শর্ত জুড়ে দেন: তারা যদি জুলুমে অটল থাকে, তবে তা তাদের কঠিন শাস্তির ভয় দেখায়। বাগাভী প্রথম শ্রোতাদের চিহ্নিত করেন মক্কার মুশরিক হিসেবে। আর ইবন কাসীর বলেন, এতে কাফিরদের জন্য সতর্কবাণী আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Glad News for Those Who Excel",
          "bn": "যারা উত্তম কাজ করে তাদের সুখবর"
        },
        "p": [
          {
            "en": "Wa-bushra lil-muhsinin: and good news for the doers of good. At-Tabari says good news for those who obeyed Allah and did well in their faith and their obedience to Him in this world, and so a good reward from Allah in the Hereafter. As-Sa'di defines the doing of good along two lines, in the worship of the Creator and in benefit to creation, with abundant reward in this world and the next. Ibn Kathir says glad tidings for the believers.",
            "bn": "ওয়া বুশরা লিল মুহসিনীন: আর সৎকর্মশীলদের জন্য সুসংবাদ। তাবারী বলেন, যারা আল্লাহর আনুগত্য করেছে আর দুনিয়ায় ঈমান ও আনুগত্যে উত্তম আচরণ করেছে, তাদের জন্য সুসংবাদ। ফলে আখিরাতে আল্লাহর কাছ থেকে তাদের আনুগত্যের উত্তম প্রতিদান। সা'দী ইহসানের সংজ্ঞা দেন দুই দিক থেকে: স্রষ্টার ইবাদতে, আর সৃষ্টির উপকারে। এর জন্য আছে দুনিয়া ও আখিরাতে বিপুল প্রতিদান। ইবন কাসীর বলেন, মু'মিনদের জন্য সুসংবাদ।"
          },
          {
            "en": "The grammar again allows a pair of readings. At-Tabari and al-Qurtubi give bushra in the nominative, joined to the Book: this is a confirming Book and good news. Or in the accusative, as if the verse said to warn and to give good news, the noun standing in for the verb. As-Sa'di adds the practical side: the Book names the deeds it warns against and the deeds it brings good news of. Its warning and its good news come with instructions.",
            "bn": "ব্যাকরণ এখানেও দুই ধরনের পাঠের সুযোগ দেয়। তাবারী ও কুরতুবী বলেন, বুশরা কর্তৃকারকে, কিতাবের সঙ্গে যুক্ত: এ এক সত্যায়নকারী কিতাব এবং সুসংবাদ। অথবা কর্মকারকে, যেন আয়াত বলছে সতর্ক করার জন্য আর সুসংবাদ দেওয়ার জন্য, যেখানে ক্রিয়ার জায়গায় বসেছে বিশেষ্য। সা'দী এর বাস্তব দিকটা যোগ করেন। কিতাব সেই আমলগুলোর নাম বলে দেয়, যেগুলোর বিরুদ্ধে সে সতর্ক করে, আর সেগুলোরও, যেগুলোর জন্য সুসংবাদ দেয়। তার সতর্কবাণী আর সুসংবাদ, দুটোর সঙ্গেই আছে করণীয়ের নির্দেশ।"
          },
          {
            "en": "The next verse names who receives the good news: those who say our Lord is Allah and then stand firm, on whom there is no fear and who will not grieve (46:13). None of the commentaries consulted here attaches a hadith or an occasion of revelation to this verse. Its meaning rests on its own words and its place in the passage.",
            "bn": "পরের আয়াতই বলে দেয় সুসংবাদ কারা পাবে: যারা বলে আমাদের রব আল্লাহ, তারপর তাতে অটল থাকে, তাদের কোনো ভয় নেই, আর তারা দুঃখও পাবে না (৪৬:১৩)। এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস বা শানে নুযূল যুক্ত করেনি। এর অর্থ তাই দাঁড়ায় তার নিজের শব্দ আর এই অংশে তার অবস্থানের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Honour Without Hostility",
          "bn": "বিদ্বেষহীন সম্মান"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse calls the Book of Musa a guide and a mercy, and the clause al-Baghawi supplies about those who were not guided is tied by him to the deniers' words in 46:11. The verse describes scriptures and what they were sent to do. It licenses nothing against any living Jewish person or community, and no contempt for any people given an earlier scripture. Whoever turns it into a weapon has made a verse that honours a book into an insult to its people.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি মূসার কিতাবকে বলছে পথপ্রদর্শক ও রহমত। আর যারা পথ পায়নি, তাদের নিয়ে বাগাভী যে অংশ পূরণ করেন, তা তিনি নিজেই জুড়ে দেন ৪৬:১১ আয়াতের অস্বীকারকারীদের কথার সঙ্গে। আয়াত বর্ণনা করছে কিতাবগুলো আর সেগুলো কী কাজের জন্য এসেছিল। বর্তমানের কোনো ইহুদি ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আগের কোনো কিতাব যারা পেয়েছে, তাদের কাউকে তুচ্ছ করারও অনুমতি দেয় না। যে একে অস্ত্র বানায়, সে এমন আয়াতকে অপমানে পরিণত করে, যা একটা কিতাবকে সম্মান দিয়েছে।"
          },
          {
            "en": "What the verse asks of its reader is simpler and harder. A guide guides only the one who follows it, and a mercy, as al-Muyassar puts it of the Torah, reaches those who believe and act. The question it leaves is not whether the Book is honoured, but whether its warning has reached me while there is time, and whether I am among the doers of good who can hear its good news as meant for me.",
            "bn": "আয়াতটি পাঠকের কাছে যা চায়, তা সহজও, কঠিনও। পথপ্রদর্শক শুধু তাকেই পথ দেখায়, যে তার পেছনে চলে। আর তাওরাত প্রসঙ্গে মুয়াসসার যেমন বলে, রহমত পৌঁছায় তাদের কাছে, যারা ঈমান আনে আর আমল করে। তাই প্রশ্নটা এই নয় যে কিতাবকে সম্মান করা হচ্ছে কি না। প্রশ্ন হলো, সময় থাকতে তার সতর্কবাণী আমার কাছে পৌঁছেছে কি না। আর আমি কি সেই সৎকর্মশীলদের একজন, যারা তার সুসংবাদকে নিজের জন্য বলে শুনতে পায়?"
          }
        ]
      }
    ]
  },
  "46:15": {
    "sections": [
      {
        "h": {
          "en": "Worship First, Then Parents",
          "bn": "আগে ইবাদত, তারপর পিতামাতা"
        },
        "p": [
          {
            "en": "Wa wassayna al-insana bi-walidayhi ihsanan: and We have enjoined upon man goodness to his parents. Ibn Kathir explains why the charge comes here. Verse 46:13 has just spoken of those who affirm Allah's oneness and stay upright, and the Qur'an, he observes, pairs sincere worship with duty to parents in many places, among them 17:23 and 31:14. Here, he says, the meaning is: We commanded him to treat them well and to be tender towards them.",
            "bn": "ওয়া ওয়াস্সাইনাল ইনসানা বিওয়ালিদাইহি ইহসানা: আর আমি মানুষকে তার পিতামাতার প্রতি সদাচরণের নির্দেশ দিয়েছি। আদেশটা ঠিক এখানে কেন এল, ইবন কাসীর তা বুঝিয়ে দেন। ঠিক আগে ৪৬:১৩ আয়াতে এসেছে তাদের কথা, যারা আল্লাহর একত্ব মেনে নিয়ে তাতে অবিচল থাকে। তিনি মনে করিয়ে দেন, কুরআন বহু জায়গায় খাঁটি ইবাদতের পাশেই পিতামাতার হক রেখেছে, যেমন ১৭:২৩ ও ৩১:১৪ আয়াতে। এখানে অর্থ, তাঁর ভাষায়: আমি তাকে আদেশ করেছি তাদের সঙ্গে ভালো ব্যবহার করতে আর তাদের প্রতি মমতা দেখাতে।"
          },
          {
            "en": "What that goodness contains, the commentators spell out. At-Tabari glosses it as good companionship with the parents for as long as they live, and dutifulness to them in their lifetime and after their death; the Muyassar keeps both horizons. As-Sa'di lists gentle words, soft speech, spending on them and every other way of doing good, and calls the charge a kindness from Allah to His servants. Ma'arif al-Qur'an reads wasiyya as an emphatic order, and ihsan as including service, obedience, respect and reverence.",
            "bn": "এই সদাচরণের ভেতরে কী কী আছে, মুফাসসিরগণ খুলে বলেন। তাবারীর ব্যাখ্যায় এর মানে, পিতামাতা যতদিন বেঁচে থাকেন ততদিন তাদের সঙ্গে সুন্দরভাবে থাকা, আর জীবদ্দশায় ও মৃত্যুর পরে দুই সময়েই তাদের প্রতি সদ্ব্যবহার। মুয়াসসারও দুটো সময়ই ধরে রাখে। সা'দী তালিকা দেন: নরম কথা, কোমল ভাষা, তাদের জন্য খরচ, আর সদাচরণের বাকি সব পথ। তাঁর কাছে এই আদেশ বান্দাদের প্রতি আল্লাহর এক অনুগ্রহ। মাআরিফুল কুরআন বলে, ওসিয়্যাত মানে জোরালো আদেশ, আর ইহসানের মধ্যে পড়ে খেদমত, আনুগত্য, সম্মান ও শ্রদ্ধা।"
          }
        ]
      },
      {
        "h": {
          "en": "Husnan or Ihsanan",
          "bn": "হুসনান নাকি ইহসানান"
        },
        "p": [
          {
            "en": "The word for goodness has two established readings. At-Tabari reports that most reciters of Madinah and Basrah read husnan, a good thing, and most of Kufah ihsanan, doing good; whichever a reciter follows, he says, he is right, since the meanings are close and both are widely transmitted. Al-Qurtubi adds that Ibn 'Abbas read ihsanan, and that each side has a parallel: 17:23 has ihsanan, while 29:8 has husnan, with no difference over it.",
            "bn": "সদাচরণ বোঝাতে যে শব্দ, তার দুটো প্রতিষ্ঠিত পাঠ আছে। তাবারী জানান, মদীনা ও বসরার অধিকাংশ কারী পড়েন হুসনান, মানে ভালো কিছু। কূফার অধিকাংশ পড়েন ইহসানান, মানে ভালো করা। তাঁর মতে কারী যেটাই পড়ুন, ঠিকই পড়েছেন, কারণ অর্থ কাছাকাছি আর দুটো পাঠই ব্যাপকভাবে প্রচলিত। কুরতুবী যোগ করেন, ইবন আব্বাস (রাঃ) পড়তেন ইহসানান। দুই পক্ষেরই সমর্থনে আয়াত আছে। ১৭:২৩ আয়াতে আছে ইহসানান, আর ২৯:৮ আয়াতে হুসনান, যেখানে পাঠ নিয়ে কোনো মতভেদ নেই।"
          },
          {
            "en": "The same split runs through kurhan. At-Tabari has Madinah and Basrah reading karhan, with an open first vowel, and Kufah kurhan, and again calls both known readings, close in meaning. Al-Qurtubi gives two analyses: al-Kisa'i treats them as two forms of one word, while al-Kisa'i and al-Farra' also distinguish kurh, hardship one takes on oneself, from karh, hardship forced on one by another. Ma'arif al-Qur'an keeps that distinction. At-Tabari rejects al-Hasan's fasluhu for fisaluhu as an isolated reading; al-Baghawi credits it to Ya'qub.",
            "bn": "কুরহান শব্দেও একই রকম ভাগ। তাবারীর বর্ণনায় মদীনা ও বসরা পড়ে কারহান, প্রথম অক্ষরে যবর দিয়ে, আর কূফা পড়ে কুরহান। এখানেও তিনি দুটোকেই পরিচিত পাঠ বলেন, অর্থও কাছাকাছি। কুরতুবী দুই রকম বিশ্লেষণ আনেন। কিসাঈর মতে এ একই শব্দের দুই রূপ। আবার কিসাঈ ও ফাররা দুটোর মধ্যে পার্থক্যও করেন: কুরহ সেই কষ্ট যা মানুষ নিজে কাঁধে নেয়, আর কারহ সেই কষ্ট যা অন্য কেউ চাপিয়ে দেয়। মাআরিফুল কুরআনও এই পার্থক্য রাখে। ফিসালুহু-র জায়গায় হাসান বসরীর পাঠ ফাসলুহু-কে তাবারী বিচ্ছিন্ন পাঠ বলে বাদ দেন, আর বাগাভী একে ইয়াকুবের পাঠ বলে উল্লেখ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Her Hardship, Named Twice",
          "bn": "মায়ের কষ্ট, দুবার উচ্চারিত"
        },
        "p": [
          {
            "en": "Hamalathu ummuhu kurhan wa wada'athu kurhan: his mother carried him with hardship and delivered him with hardship. At-Tabari, with Qatada, al-Hasan and Mujahid, glosses kurh simply as toil. Ibn Kathir fills it in: the cravings, nausea, heaviness and distress of pregnancy, then the pains of labour and their severity. At-Tabari adds the purpose: Allah describes what the mother endured in carrying and bearing him to alert the son to the dutifulness he owes her, and to the honour and fine companionship she has earned from him.",
            "bn": "হামালাতহু উম্মুহু কুরহান ওয়া ওয়াদাআতহু কুরহা: তার মা তাকে কষ্ট করে গর্ভে ধরেছে, আর কষ্ট করেই জন্ম দিয়েছে। তাবারী কাতাদা, হাসান ও মুজাহিদের সূত্রে কুরহের সরল অর্থ দেন: কষ্ট। ইবন কাসীর ছবিটা ভরে তোলেন। গর্ভকালের অদ্ভুত খাবারের ইচ্ছা, বমিভাব, ভারী শরীর আর অস্থিরতা, তারপর প্রসববেদনা ও তার তীব্রতা। উদ্দেশ্যটাও তাবারী বলে দেন। গর্ভধারণ ও প্রসবে মা যা সয়েছেন, আল্লাহ তা বর্ণনা করেছেন ছেলেকে সজাগ করতে। মায়ের প্রতি তার কর্তব্য আছে, আর মা তার কাছে সম্মান ও সুন্দর আচরণের হকদার।"
          },
          {
            "en": "Two commentators draw a conclusion from whom the verse names. The Muyassar observes that these are hardships the mother bears and the father does not, and finds in their mention a sign that her right over her child is greater than his. Ma'arif al-Qur'an reasons the same way: a father may pay others to raise and teach a child, but no child is born without a mother's pregnancy and labour. As-Sa'di carries the list past birth, to nursing and care, and stresses that none of it lasts an hour or two.",
            "bn": "আয়াত কার নাম নিল, তা থেকে দুজন মুফাসসির একটা সিদ্ধান্ত টানেন। মুয়াসসার লক্ষ করে, এই কষ্টগুলো মা বহন করেন, বাবা নন। এগুলোর উল্লেখেই সে প্রমাণ পায় যে সন্তানের উপর মায়ের হক বাবার চেয়ে বড়। মাআরিফুল কুরআনের যুক্তিও একই। বাবা চাইলে টাকা দিয়ে অন্যকে দিয়ে সন্তানের লালন ও শিক্ষার কাজ করাতে পারেন, কিন্তু মায়ের গর্ভধারণ আর প্রসববেদনা ছাড়া কোনো সন্তান জন্মায় না। সা'দী তালিকাটা জন্মের পরেও টেনে নেন, দুধ খাওয়ানো আর দেখাশোনা পর্যন্ত। তিনি জোর দিয়ে বলেন, এর কোনোটাই এক-দুই ঘণ্টার ব্যাপার নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Thirty Months, Two Verses",
          "bn": "ত্রিশ মাস, দুই আয়াত"
        },
        "p": [
          {
            "en": "Wa hamluhu wa fisaluhu thalathuna shahran: his carrying and his weaning are thirty months. As-Sa'di reads the usual case, about nine months of pregnancy and the rest for nursing. Ibn 'Abbas, in a report Ibn Kathir gives through Ibn Abi Hatim, lets the two parts trade against each other: a child born at nine months needs twenty-one months of nursing, one born at seven needs twenty-three, and one born at six needs two full years. Al-Qurtubi notes an implied word: the term of his carrying and the term of his weaning.",
            "bn": "ওয়া হামলুহু ওয়া ফিসালুহু সালাসূনা শাহরা: তাকে গর্ভে ধারণ আর দুধ ছাড়ানো মিলিয়ে ত্রিশ মাস। সা'দী সাধারণ অবস্থাটা ধরেন: মোটামুটি ৯ মাস গর্ভ, বাকিটা দুধপান। ইবন কাসীর ইবন আবী হাতিমের সূত্রে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন, যেখানে দুই অংশ একটা আরেকটার সঙ্গে কমে-বাড়ে। ৯ মাসে জন্মালে দুধপানে লাগে ২১ মাস, ৭ মাসে জন্মালে ২৩ মাস, আর ৬ মাসে জন্মালে পুরো দুই বছর। কুরতুবী এখানে একটা উহ্য শব্দ দেখান। আসল বাক্যটা এমন: তার গর্ভধারণের মেয়াদ আর দুধ ছাড়ানোর মেয়াদ মিলিয়ে ত্রিশ মাস।"
          },
          {
            "en": "Ibn Kathir then records the deduction of 'Ali (RA). Read with 31:14, his weaning is in two years, and 2:233, mothers nurse their children two full years, the thirty months leave six as the shortest pregnancy. Ibn Kathir calls it a strong and sound inference, agreed to by 'Uthman (RA) and a group of Companions. As-Sa'di and al-Baghawi give the same arithmetic, and Ma'arif al-Qur'an reports the jurists agreed on the minimum while differing on the maximum. This is their reasoning as they give it, not a ruling of this article's own.",
            "bn": "এরপর ইবন কাসীর আলী (রাঃ)-এর সিদ্ধান্তটি উল্লেখ করেন। ৩১:১৪ আয়াতে আছে, তার দুধ ছাড়ানো দুই বছরে। ২:২৩৩ আয়াতে আছে, মায়েরা সন্তানকে পূর্ণ দুই বছর দুধ পান করাবে। এ দুটোর সঙ্গে এই আয়াতের ত্রিশ মাস মেলালে গর্ভের সর্বনিম্ন মেয়াদ দাঁড়ায় ৬ মাস। ইবন কাসীর একে বলেন শক্তিশালী ও সঠিক সিদ্ধান্ত, যাতে উসমান (রাঃ) ও সাহাবিদের একটি দল একমত হয়েছিলেন। সা'দী ও বাগাভীও একই হিসাব দেন। মাআরিফুল কুরআন জানায়, সর্বনিম্ন মেয়াদে ফকীহগণ একমত, সর্বোচ্চ মেয়াদে মতভেদ আছে। এ তাদের যুক্তি, তাদের ভাষাতেই। এ লেখা নিজের পক্ষ থেকে কোনো ফতোয়া দিচ্ছে না।"
          },
          {
            "en": "The deduction is tied to a case in 'Uthman's caliphate, and the sources end it differently. In Ibn Kathir's report, through Ba'ja ibn 'Abdullah al-Juhani, a woman gave birth six months after marrying, 'Uthman ordered her stoned, and when 'Ali's argument changed his mind she had already been put to death. In al-Qurtubi, opening with it is related, 'Uthman withdrew and did not punish her, and Ma'arif al-Qur'an follows al-Qurtubi. Both are reports; the article picks neither.",
            "bn": "সিদ্ধান্তটির সঙ্গে জুড়ে আছে উসমান (রাঃ)-এর খিলাফতকালের একটি মামলা, আর বর্ণনাগুলো তার শেষটা বলে আলাদাভাবে। ইবন কাসীরের বর্ণনায়, বাজা ইবন আবদুল্লাহ জুহানীর সূত্রে, এক নারী বিয়ের ৬ মাসের মাথায় সন্তান প্রসব করেন। উসমান (রাঃ) তাকে রজমের আদেশ দেন। আলী (রাঃ)-এর যুক্তি শুনে তিনি মত বদলান, কিন্তু ততক্ষণে দণ্ড কার্যকর হয়ে গিয়েছিল। কুরতুবীর বর্ণনা শুরু হয় 'বর্ণিত আছে' দিয়ে, আর সেখানে উসমান (রাঃ) রায় ফিরিয়ে নেন, শাস্তি দেননি। মাআরিফুল কুরআন কুরতুবীকে অনুসরণ করে। দুটোই বর্ণনা, এখানে কোনোটিকে বেছে নেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Strength First, Then Forty",
          "bn": "আগে পূর্ণ শক্তি, তারপর চল্লিশ"
        },
        "p": [
          {
            "en": "Hatta idha balagha ashuddahu: until, when he reaches his full strength. At-Tabari reports a difference over the age. Ibn 'Abbas, through Mujahid, says thirty-three, with full maturity at forty; Qatada also says thirty-three. Al-Sha'bi says puberty. At-Tabari prefers thirty-three, since ashudd is the peak of strength, which no one has at puberty, and Arabic pairs two times in one breath only when they lie close. Al-Qurtubi records eighteen from Ibn 'Abbas and forty from al-Hasan; al-Baghawi spans eighteen to forty. The disagreement stands.",
            "bn": "হাত্তা ইযা বালাগা আশুদ্দাহু: অবশেষে যখন সে পূর্ণ শক্তিতে পৌঁছায়। বয়সটা কত, তা নিয়ে মতভেদের কথা তাবারী জানান। মুজাহিদের সূত্রে ইবন আব্বাস (রাঃ) বলেন তেত্রিশ, আর পূর্ণ পরিপক্বতা চল্লিশে। কাতাদাও বলেন তেত্রিশ। শা'বী বলেন বালেগ হওয়া। তাবারী তেত্রিশকেই প্রাধান্য দেন। আশুদ্দ মানে শক্তির চূড়া, বালেগ হওয়ার সময় যা কারও থাকে না। তা ছাড়া আরবিতে দুটি সময় একই নিঃশ্বাসে জোড়া হয় কেবল তখন, যখন সেগুলো কাছাকাছি। কুরতুবী ইবন আব্বাস (রাঃ) থেকে আঠারো আর হাসান থেকে চল্লিশ উল্লেখ করেন। বাগাভী বলেন আঠারো থেকে চল্লিশের মধ্যে। মতভেদটা মতভেদ হিসেবেই থাকল।"
          },
          {
            "en": "Wa balagha arba'ina sanatan: and reaches forty years. At-Tabari: that is when Allah's proof against him is complete, the ignorance of his youth has left him, and he knows what he owes Allah in dutifulness to his parents. Ibn Kathir says his mind reaches its full measure, and it is said a person seldom changes from how he is at forty; he cites Masruq: when you reach forty, take care. Ibn Kathir's ungraded Abu Ya'la report on forty and later ages is not used here; and no commentary here attaches the narration about one whose good at forty does not outweigh his evil.",
            "bn": "ওয়া বালাগা আরবাঈনা সানাহ: আর চল্লিশ বছরে পৌঁছায়। তাবারীর মতে, তখন তার উপর আল্লাহর হুজ্জত পূর্ণ হয়ে যায়। যৌবনের অজ্ঞতা কেটে যায়, আর সে বোঝে, পিতামাতার প্রতি সদাচরণে আল্লাহর কী হক তার উপর। ইবন কাসীর বলেন, তখন তার বুদ্ধি পূর্ণতা পায়। বলা হয়, চল্লিশে মানুষ যেমন থাকে, সাধারণত তা থেকে আর বদলায় না। তিনি মাসরূকের কথা আনেন: চল্লিশে পৌঁছালে সাবধান হও। আবু ইয়ালার সূত্রে চল্লিশ ও তার পরের বয়স নিয়ে একটি বর্ণনাও ইবন কাসীর আনেন, মান উল্লেখ না করে। এ লেখা সেটি ব্যবহার করছে না। আর চল্লিশে যার নেকি গুনাহকে ছাড়িয়ে যায় না, তাকে নিয়ে যে বর্ণনা প্রচলিত, এখানকার কোনো তাফসীর তা এ আয়াতের সঙ্গে জোড়েনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom It First Described",
          "bn": "প্রথমে কার কথা বলা হয়েছিল"
        },
        "p": [
          {
            "en": "On whom the verse first came down, the commentators give three answers. Al-Baghawi and al-Qurtubi report 'Ali (RA) saying it came down about Abu Bakr as-Siddiq (RA): both his parents accepted Islam, which no other emigrant could say, so Allah charged him with them. At-Tabari mentions the same with it is mentioned. As-Suddi and ad-Dahhak, in both, name Sa'd ibn Abi Waqqas (RA), whose story Ibn Kathir's Arabic places under 29:8. Al-Hasan, in al-Qurtubi, says it was sent in general terms.",
            "bn": "আয়াতটি প্রথমে কার ব্যাপারে নাযিল হয়েছিল, এ প্রশ্নে মুফাসসিরদের তিনটি উত্তর। বাগাভী ও কুরতুবী আলী (রাঃ)-এর বক্তব্য আনেন: আয়াতটি নাযিল হয়েছে আবু বকর সিদ্দীক (রাঃ)-এর ব্যাপারে। তাঁর বাবা-মা দুজনেই ইসলাম গ্রহণ করেছিলেন, মুহাজিরদের আর কারও বেলায় যা ঘটেনি। তাই আল্লাহ তাঁকে তাদের ব্যাপারে ওসিয়্যাত করেন। তাবারীও কথাটা আনেন, 'উল্লেখ করা হয়' বলে। ওই দুজনের বর্ণনায় সুদ্দী ও দাহহাক নাম নেন সা'দ ইবন আবী ওয়াক্কাস (রাঃ)-এর। তাঁর ঘটনাটি অবশ্য ইবন কাসীরের আরবি পাঠে এসেছে ২৯:৮ আয়াতের অধীনে। কুরতুবীর বর্ণনায় হাসান বলেন, আয়াতটি সাধারণভাবে নাযিল হয়েছে।"
          },
          {
            "en": "Al-Qurtubi carries a fuller report from Ibn 'Abbas through 'Ata': Abu Bakr travelled with the Prophet ﷺ towards Syria for trade at eighteen, the Prophet ﷺ being twenty; when the Prophet ﷺ was sent at forty, Abu Bakr, then thirty-eight, believed him, and at forty he prayed this prayer. Ma'arif al-Qur'an notes a difficulty: the surah is Makkan, yet his father Abu Quhafa accepted Islam only after the conquest of Makkah. It answers that some count these verses Madinan, or that naming his parents was a prayer for their guidance.",
            "bn": "কুরতুবী আতার সূত্রে ইবন আব্বাস (রাঃ) থেকে আরও বিস্তারিত একটি বর্ণনা আনেন। আঠারো বছর বয়সে আবু বকর (রাঃ) ব্যবসার জন্য নবী ﷺ-এর সঙ্গে শামের পথে সফর করেন, নবী ﷺ-এর বয়স তখন ২০। চল্লিশে নবী ﷺ নবুওয়াত পেলে আটত্রিশ বছরের আবু বকর (রাঃ) তাঁকে সত্য বলে মেনে নেন। আর নিজে চল্লিশে পৌঁছে তিনি এই দোয়া করেন। মাআরিফুল কুরআন একটা জটিলতা তোলে। সূরাটি মক্কী, অথচ তাঁর বাবা আবু কুহাফা ইসলাম গ্রহণ করেন মক্কা বিজয়ের পরে। এর জবাবে সে বলে, কেউ কেউ এ আয়াতগুলোকে মাদানী ধরেন। নয়তো পিতামাতার উল্লেখ ছিল তাদের হিদায়াতের জন্য দোয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Urge Me On to Gratitude",
          "bn": "শোকরের দিকে আমাকে এগিয়ে দাও"
        },
        "p": [
          {
            "en": "Qala rabbi awzi'ni an ashkura ni'mataka: he says, my Lord, awzi'ni, that I may give thanks for Your favour. Ibn Kathir, al-Baghawi, al-Qurtubi and the Muyassar gloss awzi'ni as inspire me; as-Sa'di adds, and grant me success. At-Tabari goes to the root: one says waza'tu a man to something when one pushed him towards it, so the plea is urge me on to gratitude. Ibn Zayd's make me grateful, he judges, reaches the meaning but not the word's exact sense. The same opening is Sulayman's (AS) prayer in 27:19.",
            "bn": "কালা রাব্বি আওযি'নী আন আশকুরা নি'মাতাকা: সে বলে, হে আমার রব, আওযি'নী, যাতে আমি তোমার নিয়ামতের শোকর আদায় করি। ইবন কাসীর, বাগাভী, কুরতুবী ও মুয়াসসার আওযি'নীর অর্থ করেন: আমার অন্তরে ঢেলে দাও। সা'দী যোগ করেন: আর আমাকে তাওফীক দাও। তাবারী যান শব্দের মূলে। কাউকে কোনো দিকে ঠেলে দিলে আরবরা বলে ওয়াযা'তুহু, তাই প্রার্থনাটির মানে: শোকরের দিকে আমাকে এগিয়ে দাও। ইবন যায়দের ব্যাখ্যা, আমাকে শোকরগুজার বানাও, সম্পর্কে তাঁর রায়: অর্থ সেদিকে গেলেও শব্দের যথার্থ মানে এটা নয়। একই কথা দিয়ে শুরু হয় সুলাইমান (আঃ)-এর দোয়া, ২৭:১৯ আয়াতে।"
          },
          {
            "en": "Which favour? At-Tabari: Allah's making His oneness known to the speaker and guiding him to affirm it and act in obedience, and His favour on his parents before him. Al-Qurtubi gives guidance for the son and, for the parents, the tenderness with which they raised him; another view he records has health for the son and wealth for the parents. As-Sa'di counts favours of religion and the world, adding that favours on parents are favours on their children, above all in religion, since parents' soundness in knowledge and deed is among the greatest causes of their children's.",
            "bn": "কোন নিয়ামত? তাবারীর মতে, আল্লাহ তাকে নিজের একত্বের পরিচয় দিয়েছেন, তা স্বীকার করার আর তাঁর আনুগত্যে আমল করার হিদায়াত দিয়েছেন। আর তার আগে তার পিতামাতাকেও নিয়ামত দিয়েছেন। কুরতুবী বলেন, সন্তানের বেলায় হিদায়াত, আর পিতামাতার বেলায় সেই মমতা, যা দিয়ে তারা তাকে লালন করেছেন। তাঁর উল্লেখ করা আরেক মতে, সন্তানের জন্য সুস্থতা আর পিতামাতার জন্য সচ্ছলতা। সা'দী একে দ্বীন ও দুনিয়া দুয়েরই নিয়ামত ধরেন। তিনি যোগ করেন, পিতামাতার নিয়ামত সন্তানেরও নিয়ামত, বিশেষ করে দ্বীনের নিয়ামত। কারণ ইলম ও আমলে পিতামাতার সংশোধন সন্তানের সংশোধনের সবচেয়ে বড় কারণগুলোর একটি।"
          },
          {
            "en": "Wa an a'mala salihan tardahu: and that I do righteous work You are pleased with. Ibn Kathir reads it as looking to the future; as-Sa'di as work that gathers what makes it sound and is free of what spoils it; at-Tabari as obedience to Allah and His Messenger ﷺ. Al-Qurtubi, on the Abu Bakr reading, reports from Ibn 'Abbas that the prayer was answered: he freed nine believers who were tortured for Allah's sake, among them Bilal and 'Amir ibn Fuhayra, and Allah helped him to every good he sought.",
            "bn": "ওয়া আন আ'মালা সালিহান তারদাহু: আর যেন এমন নেক আমল করি, যাতে তুমি সন্তুষ্ট। ইবন কাসীরের মতে এ ভবিষ্যতের দিকে তাকিয়ে চাওয়া। সা'দীর মতে এমন আমল, যাতে আমলকে ঠিক রাখার সবকিছু আছে, আর নষ্ট করার কিছু নেই। তাবারীর মতে আল্লাহ ও তাঁর রাসূল ﷺ-এর আনুগত্য। আবু বকর (রাঃ)-এর প্রসঙ্গ ধরে কুরতুবী ইবন আব্বাস (রাঃ) থেকে আনেন, দোয়াটি কবুল হয়েছিল। আল্লাহর পথে নির্যাতিত ৯ জন মুমিনকে তিনি মুক্ত করেন, তাদের মধ্যে বিলাল ও আমির ইবন ফুহাইরা। আর যে কল্যাণই তিনি চেয়েছেন, আল্লাহ তাতে তাঁকে সাহায্য করেছেন।"
          },
          {
            "en": "Al-Qurtubi then cites a hadith from the Sahih; Muslim records it (1028), and it does not mention the verse. Abu Huraira reported that Allah's Messenger ﷺ said: Who amongst you is fasting today? Abu Bakr said: I am. He (again) said: Who amongst you followed a funeral procession today? Abu Bakr said: I did. He (the Prophet) again said: Who amongst you served food to the needy? Abu Bakr said: I did. He (again) said: Who amongst you has today visited the sick? Abu Bakr said: I did. Thereupon Allah's Messenger ﷺ said: Anyone in whom (these good deeds) are combined will certainly enter paradise.",
            "bn": "এরপর কুরতুবী সহীহ থেকে একটি হাদীস আনেন। মুসলিম এটি বর্ণনা করেছেন (১০২৮), আর হাদীসটিতে আয়াতের উল্লেখ নেই। আবু হুরাইরা (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ বললেন: আজ তোমাদের মধ্যে কে রোযা রেখেছে? আবু বকর (রাঃ) বললেন: আমি। তিনি আবার বললেন: আজ তোমাদের মধ্যে কে জানাযার সঙ্গে গিয়েছে? আবু বকর (রাঃ) বললেন: আমি। তিনি আবার বললেন: আজ তোমাদের মধ্যে কে অভাবীকে খাবার দিয়েছে? আবু বকর (রাঃ) বললেন: আমি। তিনি আবার বললেন: আজ তোমাদের মধ্যে কে রোগী দেখতে গিয়েছে? আবু বকর (রাঃ) বললেন: আমি। তখন আল্লাহর রাসূল ﷺ বললেন: যার মধ্যে এগুলো একত্র হয়, সে অবশ্যই জান্নাতে প্রবেশ করবে।"
          }
        ]
      },
      {
        "h": {
          "en": "For Me, Within My Offspring",
          "bn": "আমার জন্য, আমার সন্তানদের মাঝে"
        },
        "p": [
          {
            "en": "Wa aslih li fi dhurriyyati: and set things right for me in my offspring. At-Tabari: set my affairs right in the children You have given me, by making them guides to faith in You and doers of Your obedience. As-Sa'di notices the small word li, for me: having prayed for his own soundness he prays for theirs, because their soundness brings its benefit back to their parents. Al-Qurtubi tells of Abu Ma'shar complaining of his son to Talha ibn Musarrif, who told him to seek help against him with this verse, and recited it.",
            "bn": "ওয়া আসলিহ লী ফী যুররিয়্যাতী: আর আমার জন্য আমার সন্তানদের মধ্যে কল্যাণ দাও। তাবারীর ব্যাখ্যা: তুমি আমাকে যে সন্তান দিয়েছ, তাদের মধ্যে আমার কাজকর্ম ঠিক করে দাও। তাদের বানাও তোমার প্রতি ঈমানের পথপ্রদর্শক, তোমার আনুগত্যে আমলকারী। সা'দী ছোট্ট শব্দ লী-র দিকে নজর দেন, যার মানে আমার জন্য। নিজের সংশোধনের দোয়া করার পর সে সন্তানদের সংশোধনের দোয়া করে, কারণ তাদের ভালো হওয়ার উপকার ফিরে আসে পিতামাতার কাছেই। কুরতুবী বর্ণনা করেন, আবু মা'শার তালহা ইবন মুসাররিফের কাছে নিজের ছেলের ব্যাপারে অভিযোগ করেন। তালহা বলেন, এই আয়াত দিয়ে তার ব্যাপারে সাহায্য চাও, তারপর আয়াতটি তিলাওয়াত করেন।"
          },
          {
            "en": "Inni tubtu ilayka wa inni mina al-muslimin: I have turned to You in repentance, and I am of those who submit. At-Tabari: from the sins of my earlier days, and among those who yield to Your command; Ibn 'Abbas, in al-Qurtubi: I have turned back from what I used to be on. Ibn Kathir sees guidance here for whoever reaches forty to renew repentance and resolve on it, and cites a supplication Abu Dawud records (969), taught, he says, for the tashahhud, asking blessing in our offspring, that Allah relent towards us, and that He make us grateful for His favour.",
            "bn": "ইন্নী তুবতু ইলাইকা ওয়া ইন্নী মিনাল মুসলিমীন: আমি তোমার দিকে তওবা করে ফিরে এসেছি, আর আমি আত্মসমর্পণকারীদের একজন। তাবারীর মতে, অতীত দিনের গুনাহ থেকে তওবা, আর তোমার আদেশের সামনে মাথা নত করাদের দলে থাকা। কুরতুবীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেন: আগে যে অবস্থায় ছিলাম, তা থেকে ফিরে এসেছি। ইবন কাসীর এখানে দিকনির্দেশনা দেখেন: চল্লিশে পৌঁছালে নতুন করে তওবা করা আর তাতে দৃঢ় থাকার সংকল্প। তিনি আবু দাউদের বর্ণিত (৯৬৯) একটি দোয়া আনেন, যা তাঁর ভাষায় তাশাহহুদে পড়ার জন্য শেখানো হতো। তাতে সন্তানদের মধ্যে বরকত চাওয়া আছে, আল্লাহ যেন আমাদের তওবা কবুল করেন, আর আমাদের তাঁর নিয়ামতের শোকরগুজার বানান।"
          },
          {
            "en": "The next verse names the reward: 46:16, those are the ones from whom We accept the best of what they did and pass over their misdeeds. Ibn Kathir explains it of those who repent, turn back and mend their shortcomings by seeking forgiveness. Then 46:17 turns to a son who answers his believing parents with uff; the commentaries fetched for this verse do not discuss who he was, and the article leaves him there.",
            "bn": "পরের আয়াত পুরস্কারের কথা বলে। ৪৬:১৬: এরাই তারা, যাদের সর্বোত্তম আমল আমি কবুল করি আর যাদের মন্দ কাজ ক্ষমা করে দিই। ইবন কাসীর এর ব্যাখ্যা করেন তাদের দিয়ে, যারা তওবা করে, ফিরে আসে, আর ইস্তিগফার দিয়ে নিজেদের ঘাটতি পূরণ করে। তারপর ৪৬:১৭ আয়াত আসে এমন এক ছেলের কথায়, যে ঈমানদার পিতামাতাকে উফ বলে জবাব দেয়। এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলো সে কে ছিল, তা নিয়ে আলোচনা করেনি, তাই এ লেখাও সেখানেই থামছে।"
          }
        ]
      }
    ]
  },
  "46:16": {
    "sections": [
      {
        "h": {
          "en": "Described, Not Named",
          "bn": "নাম নয়, পরিচয়"
        },
        "p": [
          {
            "en": "Ula'ika alladhina: those are the ones. The verse before, 46:15, described one man: his mother's hardship, his forty years, his prayer to be grateful, and his closing words, I have turned to You in repentance. Its own article tells that prayer and the occasions reported for it. Here the one man gives way to those, a plural. At-Tabari reads it simply: these, whose description is this description. As-Sa'di has almost the same, those whose qualities have been mentioned. The word points at the qualities, and at whoever carries them.",
            "bn": "উলাইকাল্লাযীনা: ওরাই তারা। আগের আয়াত ৪৬:১৫ বলেছিল একজন মানুষের কথা। তার মায়ের কষ্ট, তার চল্লিশ বছর, শোকরগুজার হওয়ার দোয়া, আর শেষে তার কথা, আমি তোমার দিকে তওবা করে ফিরে এসেছি। সেই দোয়া আর নাযিলের বর্ণিত উপলক্ষগুলোর কথা আছে ওই আয়াতের নিজের লেখায়। এখানে একজনের জায়গায় এলো ওরা, বহুবচন। তাবারী সহজভাবে পড়েন: এরা, যাদের পরিচয় এই। সা'দীও প্রায় একই কথা বলেন, যাদের গুণের কথা বলা হলো। শব্দটির ইশারা গুণগুলোর দিকে, আর যার মধ্যে সেগুলো আছে তার দিকে।"
          },
          {
            "en": "Al-Qurtubi draws a conclusion backwards from this. The verse, he says, shows that the one before it was sent down in general terms, and he names al-Hasan as holding that view. He does not spell out his reason, but the plural is there to be seen. Ma'arif al-Qur'an calls this verse a general rule too. If it was revealed about Abu Bakr (RA), it adds, then he would be the first to be included in its generality.",
            "bn": "কুরতুবী এখান থেকে পেছনের দিকে একটা সিদ্ধান্ত টানেন। তিনি বলেন, এ আয়াত দেখিয়ে দেয় যে আগের আয়াতটি সাধারণভাবে নাযিল হয়েছে। এ মত যে হাসানের, তাও তিনি জানান। কারণটা তিনি খুলে বলেন না, তবে বহুবচনটা তো চোখের সামনেই। মাআরিফুল কুরআনও আয়াতটিকে সাধারণ নিয়ম বলে। সেখানে যোগ করা হয়েছে, আয়াতটি যদি আবু বকর (রাঃ)-এর ব্যাপারে নাযিল হয়ে থাকে, তবে এই ব্যাপকতার ভেতরে সবার আগে পড়বেন তিনি।"
          },
          {
            "en": "Ibn Kathir says which qualities count here. They are people who repent to Allah and turn back to Him, and who make up what slipped past them through repentance and asking forgiveness. His word is al-mustadrikun, those who go after a thing they missed. So the verse is not a picture of people with nothing to regret. It names their misdeeds in its own words, sayyi'atihim. It describes people who had something to put right, and who went back for it.",
            "bn": "কোন গুণগুলো এখানে আসল, ইবন কাসীর তা বলে দেন। তারা আল্লাহর কাছে তওবা করে, তাঁর দিকে ফিরে আসে, আর যা হাতছাড়া হয়েছে তা তওবা ও ইস্তিগফার দিয়ে পুষিয়ে নেয়। তাঁর ব্যবহৃত শব্দ আল-মুসতাদরিকূন, অর্থাৎ যারা ছুটে যাওয়া জিনিসের পেছনে গিয়ে তা ধরে আনে। তাই এ আয়াত এমন মানুষের ছবি নয়, যাদের আফসোস করার কিছুই নেই। আয়াত নিজের ভাষাতেই তাদের মন্দ কাজের কথা বলছে, সায়্যিআতিহিম। এরা সেই মানুষ, যাদের শুধরে নেওয়ার মতো কিছু ছিল, আর তারা ফিরে গিয়ে তা শুধরে নিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Enjoined by Him, Accepted by Him",
          "bn": "যিনি আদেশ দিলেন, কবুলও তাঁরই"
        },
        "p": [
          {
            "en": "Nataqabbalu 'anhum: We accept from them. The two verbs of the verse are recited in two well-known ways. At-Tabari reports that most reciters of Kufah read We accept and We pass over, while those of Madinah and Basrah, and some of Kufah, read is accepted and is passed over. Al-Baghawi names Hamzah, al-Kisa'i and Hafs for the first and gives the second to the others. At-Tabari calls both known readings, sound in meaning, and says that whichever of them a reciter follows, he is right.",
            "bn": "নাতাকাব্বালু আনহুম: আমি তাদের কাছ থেকে কবুল করি। আয়াতের ক্রিয়া দুটির দুই রকম কিরাআত সুপরিচিত। তাবারী জানান, কুফার বেশির ভাগ কারী পড়েন, আমি কবুল করি, আমি ক্ষমা করে দিই। মদীনা ও বসরার কারীরা আর কুফার কেউ কেউ পড়েন, কবুল করা হয়, ক্ষমা করা হয়। বাগাভী প্রথম কিরাআতে নাম নেন হামযা, কিসাঈ ও হাফসের, দ্বিতীয়টি দেন বাকিদের। তাবারীর মতে দুটোই পরিচিত কিরাআত, দুটোরই অর্থ সঠিক। কারী যেটাই পড়ুন, তিনি ঠিক পড়ছেন।"
          },
          {
            "en": "On the reading with We he adds a detail worth keeping. In it, he says, Allah is telling about Himself that He does this for them, and the word goes back to 46:15, wa wassayna al-insan, and We enjoined upon man. So the One who gave the charge about parents is the One who receives what was done with it. Al-Qurtubi and the Muyassar add a small gloss on 'anhum: it means minhum, from them.",
            "bn": "আমি কবুল করি, এই কিরাআত নিয়ে তাবারী মনে রাখার মতো একটা কথা যোগ করেন। এতে আল্লাহ নিজের সম্পর্কে জানাচ্ছেন যে, তিনিই তাদের সঙ্গে এমন করেন। আর কথাটি ফিরে যায় ৪৬:১৫ আয়াতের দিকে, ওয়া ওয়াসসাইনাল ইনসান, আমি মানুষকে নির্দেশ দিয়েছি। বাবা-মায়ের ব্যাপারে আদেশ যিনি দিয়েছেন, সে আদেশ মেনে যা করা হলো তা গ্রহণও করছেন তিনিই। আনহুম শব্দের ছোট একটা ব্যাখ্যা আছে কুরতুবী ও মুয়াসসারে: এর মানে মিনহুম, তাদের কাছ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Best, and What It Covers",
          "bn": "সেরা বলতে কোনটুকু"
        },
        "p": [
          {
            "en": "Ahsana ma 'amilu: the best of what they did. Does best leave out the deeds that were only good? Al-Baghawi says it does not. He takes the phrase to mean the righteous deeds they did in the world, and all of them, he says, are good; best here has the sense of good, and Allah rewards them for these. At-Tabari's paraphrase runs the same way: the best of what they did in the world, of righteous deeds, for which He repays and rewards them.",
            "bn": "আহসানা মা আমিলূ: তারা যা করেছে তার সেরাটা। তবে কি যে আমল শুধু ভালো, সেরা নয়, তা বাদ পড়ে গেল? বাগাভী বলেন, না। তাঁর মতে কথাটির মানে দুনিয়ায় করা তাদের নেক আমলগুলো, আর সেগুলোর সবই ভালো। এখানে সেরা শব্দটি ভালো অর্থেই এসেছে, আর আল্লাহ এসবের সওয়াব দেন। তাবারীর ব্যাখ্যাও একই দিকে যায়: দুনিয়ায় তারা যে নেক আমল করেছে তার সেরাটা, যার প্রতিদান ও সওয়াব তিনি তাদের দেন।"
          },
          {
            "en": "As-Sa'di hears a sorting in the word. The best means the acts of obedience, he says, because these people do other things as well. Al-Qurtubi records a finer form of this, related by Ibn 'Isa: the best is the obedience that calls for reward, while the good that is merely allowed carries neither reward nor punishment. So for al-Baghawi best covers everything righteous, and in these two readings it separates what was done as obedience from the rest of an ordinary day.",
            "bn": "সা'দী শব্দটিতে একটা বাছাই দেখেন। তিনি বলেন, সেরা মানে আনুগত্যের কাজগুলো, কারণ এ মানুষেরা তো অন্য কাজও করে। কুরতুবী এ কথার আরও সূক্ষ্ম একটি রূপ আনেন, যা ইবন ঈসা বর্ণনা করেছেন: সেরা হলো সেই আনুগত্য, যার জন্য সওয়াব আছে। আর যে ভালো কাজ কেবল জায়েয, তাতে সওয়াবও নেই, শাস্তিও নেই। তাহলে বাগাভীর কাছে সেরা মানে সব নেক আমল, আর এই দুই ব্যাখ্যায় সাধারণ দিনের নানা কাজের মধ্য থেকে আনুগত্যটুকু।"
          },
          {
            "en": "The wording has near relatives in 9:121, 16:97, 29:7 and 39:35, where the best of what people did describes how they will be repaid. The articles on 9:121 and on 16:96 and 16:97 follow that. In 46:16 the phrase does a different job. No wage is mentioned in this clause. The best of what they did is the thing accepted, taken from them by Allah, before a word is said about what He gives in return.",
            "bn": "কাছাকাছি কথা আছে ৯:১২১, ১৬:৯৭, ২৯:৭ ও ৩৯:৩৫ আয়াতে। সেখানে সেরা আমলের কথা আসে প্রতিদান কেমন হবে তা বোঝাতে। ৯:১২১ আয়াতের লেখায় আর ১৬:৯৬ ও ১৬:৯৭ আয়াতের লেখায় সে আলোচনা আছে। ৪৬:১৬ আয়াতে কথাটির কাজ আলাদা। এ বাক্যাংশে মজুরির উল্লেখ নেই। তাদের সেরা আমলটাই এখানে কবুল হওয়া জিনিস, আল্লাহ তা তাদের কাছ থেকে গ্রহণ করছেন। বিনিময়ে তিনি কী দেবেন, সে কথা তখনো বলা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Passed By Without a Halt",
          "bn": "না থেমে পেরিয়ে যাওয়া"
        },
        "p": [
          {
            "en": "Wa natajawazu 'an sayyi'atihim: and We pass over their misdeeds. Al-Qurtubi goes to the origin of the verb. Tajawuz, he says, comes from juztu ash-shay', I went past the thing, said when you did not stop at it. He explains the clause as forgiving the misdeeds and pardoning them. The word keeps a picture inside it: a traveller sees something on the road and does not halt there. The misdeed was real, and it is not made the place where the journey ends.",
            "bn": "ওয়া নাতাজাওয়াযু আন সায়্যিআতিহিম: আর আমি তাদের মন্দ কাজ পেরিয়ে যাই। কুরতুবী যান ক্রিয়াটির মূলে। তিনি বলেন, তাজাওউয এসেছে জুযতুশ শাই থেকে, আমি জিনিসটা পেরিয়ে গেলাম। কোনো কিছুর কাছে না থামলে এভাবে বলা হয়। বাক্যাংশটির ব্যাখ্যা তিনি করেন মন্দ কাজ মাফ করা ও ছেড়ে দেওয়া দিয়ে। শব্দটির ভেতরে একটা ছবি রয়ে গেছে। পথিক রাস্তায় কিছু একটা দেখল, কিন্তু সেখানে দাঁড়াল না। মন্দ কাজটা সত্যিই ঘটেছিল, তবু সফর সেখানে এসে শেষ হয়ে যায়নি।"
          },
          {
            "en": "At-Tabari and al-Baghawi say what this means for the person who did them. Allah pardons them the bad deeds they did in the world, at-Tabari writes, and does not punish them for these; al-Baghawi has the same in a few words. Ibn Kathir weighs the two halves of the verse against each other. He forgives them much slipping, al-kathir min az-zalal, and accepts from them little work, al-yasir min al-'amal. Much on the side of the faults, little on the side of the deeds, and generosity towards both.",
            "bn": "যে মানুষ কাজগুলো করেছিল, তার জন্য এর মানে কী, তাবারী ও বাগাভী তা বলেন। তাবারী লেখেন, দুনিয়ায় করা মন্দ কাজগুলো আল্লাহ তাদের মাফ করে দেন, এর জন্য শাস্তি দেন না। বাগাভীও অল্প কথায় তা-ই বলেন। ইবন কাসীর আয়াতের দুই অংশকে পাশাপাশি রেখে ওজন করেন। আল্লাহ তাদের অনেক পদস্খলন মাফ করেন, আল-কাসীর মিনায যালাল। আর কবুল করেন অল্প আমল, আল-ইয়াসীর মিনাল আমাল। ভুলের দিকটা ভারী, আমলের দিকটা হালকা, আর দুদিকেই তিনি উদার।"
          }
        ]
      },
      {
        "h": {
          "en": "A Merchant and His Debtors",
          "bn": "ব্যবসায়ী ও তাঁর দেনাদারেরা"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a hadith from the well-known collections to this verse. One narration in al-Bukhari (2078) does not mention the verse, yet it uses the same verb between people, and al-Bukhari placed it in his Sahih: Narrated Abu Huraira: The Prophet (ﷺ) said, \"There was a merchant who used to lend the people, and whenever his debtor was in straitened circumstances, he would say to his employees, 'Forgive him so that Allah may forgive us.' So, Allah forgave him.\"",
            "bn": "এখানে পড়া তাফসীরগুলোর কোনোটিই সুপরিচিত হাদীস সংকলনের কোনো হাদীস এ আয়াতের সঙ্গে জোড়েনি। বুখারীর একটি বর্ণনায় (২০৭৮) আয়াতটির উল্লেখ নেই, তবে মানুষে মানুষে সম্পর্কের কথায় সেখানে একই ক্রিয়া এসেছে। বুখারী এটি তাঁর সহীহ গ্রন্থে রেখেছেন। আবু হুরাইরা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: এক ব্যবসায়ী মানুষকে ধার দিতেন। দেনাদার অভাবে পড়লে তিনি তাঁর কর্মচারীদের বলতেন, 'ওকে মাফ করে দাও, যাতে আল্লাহ আমাদের মাফ করেন।' তাই আল্লাহ তাঁকে মাফ করে দিলেন।"
          },
          {
            "en": "The published English says forgive. The merchant's Arabic is tajawazu 'anhu, pass over him; his hope is an yatajawaza 'anna, that He pass over us; and the end is fa-tajawaza Allahu 'anhu, so Allah passed over him (our translation). One verb, three times, and it is the verb of 46:16. The narration is about debts and does not explain the verse. It does show what passing over looks like between two people: the claim is real, the debtor cannot meet it, and the creditor chooses not to stop there.",
            "bn": "প্রকাশিত ইংরেজি অনুবাদে আছে মাফ করার কথা। আরবীতে ব্যবসায়ীর কথাটা হলো তাজাওয়াযূ আনহু, ওকে পেরিয়ে যাও। তাঁর আশা, আন ইয়াতাজাওয়াযা আন্না, আল্লাহ যেন আমাদের পেরিয়ে যান। আর পরিণতি, ফাতাজাওয়াযাল্লাহু আনহু, তাই আল্লাহ তাঁকে পেরিয়ে গেলেন (আমাদের অনুবাদ)। একই ক্রিয়া তিনবার, আর ৪৬:১৬ আয়াতের ক্রিয়াও এটাই। বর্ণনাটি দেনা নিয়ে, আয়াতের ব্যাখ্যা নয়। তবে দুজন মানুষের মাঝে পেরিয়ে যাওয়া কেমন, তা এতে দেখা যায়। পাওনাটা সত্যি, দেনাদারের শোধ করার সাধ্য নেই, আর পাওনাদার ঠিক করলেন এখানে তিনি আটকে থাকবেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Abu Bakr Told 'Umar",
          "bn": "উমরকে আবু বকরের উপদেশ"
        },
        "p": [
          {
            "en": "Under this verse at-Tabari sets a counsel that Mujahid relates: Abu Bakr (RA) called 'Umar (RA) and told him he was giving him advice to keep. These are a Companion's words, not a hadith of the Prophet ﷺ, and at-Tabari passes no judgement on the report. The counsel speaks first of duties owed to Allah by night and by day, of the obligatory before the voluntary, and of what makes the scales heavy or light. The article on 101:11 notes a saying of his about the scales, so that part is left there.",
            "bn": "এ আয়াতের নিচে তাবারী একটি উপদেশ আনেন, যা মুজাহিদ বর্ণনা করেছেন। আবু বকর (রাঃ) উমর (রাঃ)-কে ডেকে বললেন, তোমাকে একটা উপদেশ দিচ্ছি, মনে রেখো। এ একজন সাহাবীর কথা, নবী ﷺ-এর হাদীস নয়। বর্ণনাটির মান নিয়ে তাবারী কিছু বলেন না। উপদেশের শুরুতে আছে রাত ও দিনে আল্লাহর পাওনা হকের কথা, নফলের আগে ফরযের কথা, আর পাল্লা কিসে ভারী বা হালকা হয় সে কথা। পাল্লা নিয়ে তাঁর একটি কথা ১০১:১১ আয়াতের লেখায় এসেছে, তাই ওই অংশ সেখানেই থাক।"
          },
          {
            "en": "Then comes the part that opens our verse. Allah, he says, mentioned the people of Paradise by the best of their deeds, so that a person asks: how could my deeds reach the deeds of these? That is because Allah passed over the worst of what they did and did not bring it into view. He sets the opposite case beside it. The people of the Fire are mentioned by the worst of their deeds, so that a person says: I do better than these. That is because their best deeds were turned back to them.",
            "bn": "এরপর আসে সেই অংশ, যা আমাদের আয়াতটি খুলে দেয়। তিনি বলেন, আল্লাহ জান্নাতবাসীদের কথা বলেছেন তাদের সেরা আমল দিয়ে। শুনে মানুষ বলে, এদের আমলের কাছে আমার আমল পৌঁছাবে কী করে? এর কারণ, আল্লাহ তাদের সবচেয়ে মন্দ কাজগুলো পেরিয়ে গেছেন, সামনে আনেননি। উল্টো দিকটাও তিনি পাশে রাখেন। জাহান্নামবাসীদের কথা বলা হয়েছে তাদের সবচেয়ে মন্দ কাজ দিয়ে। শুনে মানুষ বলে, আমি তো এদের চেয়ে ভালো। এর কারণ, তাদের সেরা কাজগুলো তাদের দিকেই ফিরিয়ে দেওয়া হয়েছে।"
          },
          {
            "en": "Either thought can mislead: the first pulls towards despair, the second towards self-satisfaction. So, the counsel goes on, Allah sent down the verse of severity beside the verse of ease, and the verse of ease beside the verse of severity. The purpose is that the believer hopes and fears together, neither throwing himself into ruin with his own hand nor wishing from Allah for what is not right. Read this way, the high company of 46:16 is no longer a reason to give up. Its people too had a worst, and it was passed over.",
            "bn": "দুটো ভাবনাই ভুল পথে নিতে পারে। প্রথমটা টানে নিরাশার দিকে, দ্বিতীয়টা আত্মতুষ্টির দিকে। তাই উপদেশে এরপর বলা হয়, আল্লাহ কঠোরতার আয়াত নাযিল করেছেন সহজতার আয়াতের পাশে, আর সহজতার আয়াত কঠোরতার আয়াতের পাশে। উদ্দেশ্য, মুমিন যেন একসঙ্গে আশাও রাখে, ভয়ও করে। সে যেন নিজের হাতে নিজেকে ধ্বংসে না ফেলে, আবার আল্লাহর কাছে অন্যায্য কিছুর আশাও না করে। এভাবে পড়লে ৪৬:১৬ আয়াতের উঁচু মানুষগুলোকে দেখে হাল ছেড়ে দেওয়ার কারণ থাকে না। সবচেয়ে মন্দ কাজ বলে কিছু তাদেরও ছিল, আর আল্লাহ তা পেরিয়ে গেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Counted in Their Company",
          "bn": "জান্নাতবাসীদের কাতারে"
        },
        "p": [
          {
            "en": "Fi ashabi l-jannah: among the companions of Paradise. Al-Baghawi and al-Qurtubi read fi as with, and al-Qurtubi offers an everyday sentence: I honour you and do good to you among all the people of the town, meaning along with all of them. Ibn Kathir, as-Sa'di and the Muyassar read it as membership, in the number of the people of Paradise. At-Tabari ties it to the act: We do this with them as We did with the people of Paradise.",
            "bn": "ফী আসহাবিল জান্নাহ: জান্নাতবাসীদের মধ্যে। বাগাভী ও কুরতুবী ফী শব্দটি পড়েন সঙ্গে অর্থে। কুরতুবী রোজকার একটা বাক্য দিয়ে বোঝান: শহরের সব মানুষের মধ্যে আমি তোমাকে সম্মান করি, তোমার উপকার করি, অর্থাৎ তাদের সবার সঙ্গে তোমাকেও। ইবন কাসীর, সা'দী ও মুয়াসসার একে দেখেন দলভুক্ত হওয়া হিসেবে, তারা জান্নাতবাসীদের দলেরই মানুষ। তাবারী কথাটি জোড়েন কাজের সঙ্গে: জান্নাতবাসীদের সঙ্গে যেমন করেছি, এদের সঙ্গেও তা-ই করি।"
          },
          {
            "en": "Ibn Kathir adds that this is their standing with Allah, as He promised those who repent and turn to Him. As-Sa'di counts what the two halves of the verse have done for them: the good and the beloved has come to them, and the evil and the disliked has left them. The article on 46:18 follows the same small word, fi, into the other company, and the comparison is left there.",
            "bn": "ইবন কাসীর যোগ করেন, আল্লাহর কাছে এটাই তাদের অবস্থান, যেমন তিনি ওয়াদা করেছেন তাদের জন্য যারা তওবা করে তাঁর দিকে ফেরে। আয়াতের দুই অংশ মিলে তাদের কী দিল, সা'দী তার হিসাব দেন: কল্যাণ আর প্রিয় জিনিস তাদের হাতে এসেছে, অকল্যাণ আর অপ্রিয় জিনিস তাদের কাছ থেকে সরে গেছে। একই ছোট শব্দ ফী অন্য দলটির বেলায় কী বলে, তা ৪৬:১৮ আয়াতের লেখায় আছে। তুলনাটা সেখানেই থাক।"
          }
        ]
      },
      {
        "h": {
          "en": "True Before They Saw It",
          "bn": "দেখার আগেই যা সত্য"
        },
        "p": [
          {
            "en": "Wa'da s-sidqi alladhi kanu yu'adun: the promise of truth which they used to be promised. At-Tabari explains the wording: accepting and passing over are themselves a promise from Allah, so the sentence goes on to call them that, a true promise which He will fulfil without doubt. As-Sa'di calls it a promise from the truest of speakers, who does not break His promise. Al-Qurtubi hears both kinds of believer in it: Allah accepts from those who do good and passes over those who do wrong.",
            "bn": "ওয়া'দাস সিদকিল্লাযী কানূ ইউআদূন: সেই সত্য ওয়াদা, যা তাদের দেওয়া হতো। কথাটির গড়ন তাবারী এভাবে বোঝান: কবুল করা আর ক্ষমা করে দেওয়া নিজেই আল্লাহর পক্ষ থেকে ওয়াদা। তাই বাক্যটি এগিয়ে গিয়ে তাকে ওয়াদা বলেই ডাকে, এমন সত্য ওয়াদা যা তিনি পূর্ণ করবেনই, এতে সন্দেহ নেই। সা'দী বলেন, এ ওয়াদা সবচেয়ে সত্যবাদীর, যিনি ওয়াদার খেলাপ করেন না। কুরতুবী এতে দুই রকম মুমিনকেই দেখেন: যে ভালো করে, আল্লাহ তার থেকে কবুল করেন, আর যে মন্দ করে, তাকে ক্ষমা করে দেন।"
          },
          {
            "en": "When were they promised? In the world, says at-Tabari; on the tongues of the messengers, adds al-Qurtubi, and the thing promised is Paradise. Al-Baghawi points to 9:72, where Allah promises the believing men and women gardens beneath which rivers flow. Kanu yu'adun, they used to be promised, looks back over a whole life lived on a word not yet seen. In the next verse, 46:17, another son hears that the promise of Allah is true, and calls it legends.",
            "bn": "ওয়াদাটা কখন দেওয়া হয়েছিল? তাবারী বলেন, দুনিয়ায়। কুরতুবী যোগ করেন, রাসূলদের মুখে, আর যে জিনিসের ওয়াদা তা হলো জান্নাত। বাগাভী দেখিয়ে দেন ৯:৭২ আয়াত, যেখানে আল্লাহ মুমিন পুরুষ ও মুমিন নারীদের ওয়াদা দিয়েছেন এমন বাগানের, যার নিচ দিয়ে নদী বয়ে যায়। কানূ ইউআদূন, তাদের ওয়াদা দেওয়া হতো। কথাটা পেছন ফিরে দেখে গোটা একটা জীবন, যা কেটেছে না-দেখা এক কথার ভরসায়। পরের আয়াত ৪৬:১৭-তে আরেক ছেলে শোনে আল্লাহর ওয়াদা সত্য, আর তাকে বলে উপকথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Acceptance Is Not Ours to Announce",
          "bn": "কবুলের ঘোষণা আমাদের হাতে নেই"
        },
        "p": [
          {
            "en": "Ibn Kathir relays, with no judgement on the report, that 'Ali (RA) named 'Uthman (RA) among those this verse speaks of, and swore it of 'Uthman and his companions three times. The wording places him among them; it does not make him the only one meant. Ma'arif al-Qur'an cites the same words to show that the verse is general. So Abu Bakr (RA), named earlier, and 'Uthman and his companions stand inside a description that stays open to others. The article on 21:101 has a similar word from 'Ali about another verse.",
            "bn": "ইবন কাসীর বর্ণনা করেন, আলী (রাঃ) উসমান (রাঃ)-কে এ আয়াতের মানুষদের একজন বলেছেন, আর উসমান ও তাঁর সঙ্গীদের ব্যাপারে তিনবার কসম করে তা বলেছেন। বর্ণনাটির মান নিয়ে ইবন কাসীর কিছু বলেন না। কথাটা তাঁকে এ দলের একজন বলে, একমাত্র জন বলে না। মাআরিফুল কুরআন একই কথা এনে দেখায় যে আয়াতটির অর্থ সাধারণ। তাহলে আগে যাঁর কথা এসেছে সেই আবু বকর (রাঃ), আর উসমান ও তাঁর সঙ্গীরা এমন এক বর্ণনার ভেতরে পড়েন, যা অন্যদের জন্যও খোলা। অন্য এক আয়াত নিয়ে আলী (রাঃ)-এর কাছাকাছি একটি কথা আছে ২১:১০১ আয়াতের লেখায়।"
          },
          {
            "en": "That was a Companion speaking of a Companion. The verse gives no names, and it licenses no one to say that a living person's deeds are accepted or refused, his own or anyone else's; that knowledge is with Allah. Nor does it give leave to sin, for the pardon is promised to people who turned back. What it leaves us is work: the obedience within reach, however little, repentance for what slipped, and someone who cannot repay us, whom we could pass over in the merchant's hope.",
            "bn": "সে ছিল এক সাহাবীর ব্যাপারে আরেক সাহাবীর কথা। আয়াতটি কারও নাম নেয় না। জীবিত কোনো মানুষের আমল কবুল হয়েছে বা হয়নি, নিজের হোক বা অন্যের, এমন কথা বলার অনুমতিও কাউকে দেয় না। সে জ্ঞান আল্লাহর কাছে। গুনাহের অনুমতিও এতে নেই, কারণ ক্ষমার ওয়াদা তাদের জন্য, যারা ফিরে এসেছে। আমাদের জন্য থাকে কাজ: নাগালের ভেতরের আনুগত্যটুকু, যত অল্পই হোক। যা পিছলে গেছে তার জন্য তওবা। আর শোধ করতে পারছে না এমন কোনো দেনাদার, সেই ব্যবসায়ীর আশা বুকে নিয়ে যাকে আমরা ছেড়ে দিতে পারি।"
          }
        ]
      }
    ]
  },
  "46:17": {
    "sections": [
      {
        "h": {
          "en": "Set Beside the Dutiful Son",
          "bn": "কৃতজ্ঞ সন্তানের পাশে রাখা ছবি"
        },
        "p": [
          {
            "en": "The verse opens wa-lladhi qala li-walidayhi: and the one who said to his parents. The conjunction ties it to the passage just before it. Ibn Kathir names the link: having described those who pray for their parents and are dutiful to them, and the success and safety that await them with Allah, He sets beside them the state of the wretched who are undutiful to their parents. As-Sa'di frames it the same way, and adds that the undutiful one's state is the worst of states.",
            "bn": "আয়াতটি শুরু হয় ওয়াল্লাযী কালা লিওয়ালিদাইহি দিয়ে: আর যে তার মা-বাবাকে বলল। শুরুর ওয়া অক্ষরটি একে ঠিক আগের অংশের সঙ্গে জুড়ে দেয়। যোগসূত্রটা ইবন কাসীর স্পষ্ট করে বলেন। যারা মা-বাবার জন্য দোয়া করে, তাঁদের সঙ্গে সদ্ব্যবহার করে, আর আল্লাহর কাছে যাদের জন্য সাফল্য ও মুক্তি অপেক্ষা করছে, তাদের কথা বলার পর আল্লাহ তাদের পাশে রাখলেন হতভাগাদের অবস্থা, যারা মা-বাবার অবাধ্য। সা'দীও একইভাবে সাজান, আর যোগ করেন: অবাধ্য সন্তানের অবস্থাই সবচেয়ে মন্দ অবস্থা।"
          },
          {
            "en": "Ma'arif al-Qur'an gives a reason for the weight of the charge. The son is rude to his parents at the very moment they are calling him to Islam and to good deeds, so rejecting their call is, in its words, a double sin. The next verse, 46:18, judges those who speak like this; it comes in here only where the commentators use it to settle who is meant.",
            "bn": "অভিযোগটা কেন এত ভারী, মাআরিফুল কুরআন তার একটা কারণ দেখায়। ছেলেটি ঠিক সেই মুহূর্তে মা-বাবার সঙ্গে বেয়াদবি করছে, যখন তাঁরা তাকে ইসলাম আর নেক আমলের দিকে ডাকছেন। তাই তাঁদের ডাক ফিরিয়ে দেওয়া, তার ভাষায়, দ্বিগুণ গুনাহ। পরের আয়াত ৪৬:১৮ এমন কথা যারা বলে তাদের বিচার জানায়। এখানে সেটা আসবে কেবল যেখানে তাফসীরকারেরা কাকে বোঝানো হয়েছে তা মীমাংসায় এর আশ্রয় নেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Uff, Aimed at Both",
          "bn": "উফ, দুজনের দিকেই ছোড়া"
        },
        "p": [
          {
            "en": "Uffin lakuma: uff to you both. The commentators each render the sense in their own words. At-Tabari gives qadharan lakuma wa-natnan, filth and stench to you. The Muyassar has qubhan lakuma, ugliness to you. As-Sa'di has tabban lakuma wa-li-ma ji'tuma bihi, ruin to you and to what you have brought, which aims the word at the message as well as at the parents. Al-Baghawi calls it simply a word of dislike. Al-Qurtubi records three vocalisations, uffin, uffa and uffi, and says all are dialect forms.",
            "bn": "উফফিন লাকুমা: উফ, তোমাদের দুজনের জন্য। তাফসীরকারেরা প্রত্যেকে নিজের ভাষায় অর্থটা বুঝিয়েছেন। তাবারীর ভাষায় কাযারান লাকুমা ওয়া নাতনান, অর্থাৎ তোমাদের জন্য নোংরা আর দুর্গন্ধ। মুয়াসসার বলে কুবহান লাকুমা, তোমাদের জন্য কদর্যতা। সা'দীর ভাষায় তাব্বান লাকুমা ওয়া লিমা জি'তুমা বিহি, ধ্বংস তোমাদের জন্য, আর তোমরা যা নিয়ে এসেছ তার জন্যও। এতে শব্দটা মা-বাবাকে ছাড়িয়ে তাঁদের আনা বার্তাকেও আঘাত করে। বাগাভী একে সোজা অপছন্দের শব্দ বলেন। কুরতুবী শব্দটির তিনটি উচ্চারণ উল্লেখ করেন, উফফিন, উফফা ও উফফি, আর বলেন সবগুলোই আরবদের বিভিন্ন গোত্রের ভাষা।"
          },
          {
            "en": "As-Sa'di sets the word against what the parents were doing. They had called him to faith in Allah and the Last Day and warned him of the recompense. This, he says, is the greatest kindness that can come from parents to their child: to call him to what holds his lasting happiness and his endless success. He met it with the ugliest of answers. The weight of uff lies there. It is rudeness to two people, and it is also rudeness to the best thing those two people had to give him.",
            "bn": "মা-বাবা তখন কী করছিলেন, সা'দী শব্দটাকে তার পাশে রেখে দেখান। তাঁরা তাকে আল্লাহ ও আখিরাতের প্রতি ঈমানের দিকে ডেকেছিলেন, প্রতিফলের ভয় দেখিয়েছিলেন। তাঁর মতে, সন্তানের প্রতি মা-বাবার পক্ষ থেকে এর চেয়ে বড় ইহসান আর হয় না: তাকে এমন জিনিসের দিকে ডাকা, যাতে আছে তার চিরস্থায়ী সৌভাগ্য আর অফুরন্ত সাফল্য। সে এর জবাব দিল সবচেয়ে কুৎসিতভাবে। উফ শব্দের ভার এখানেই। এটা দুজন মানুষের সঙ্গে বেয়াদবি তো বটেই, সেই সঙ্গে তাঁদের দেওয়ার মতো সবচেয়ে দামি জিনিসটার প্রতিও বেয়াদবি।"
          }
        ]
      },
      {
        "h": {
          "en": "Generations Who Never Returned",
          "bn": "যে প্রজন্মেরা আর ফেরেনি"
        },
        "p": [
          {
            "en": "His objection comes as a question: a-ta'idanini an ukhraja, do you promise me that I will be brought out? Qatada, as at-Tabari relays him, says it means being raised after death, and at-Tabari spells it out: brought out of my grave alive, after I have perished and decayed in it. Then the support for his doubt: wa-qad khalati l-quruna min qabli, when generations have passed before me. At-Tabari draws out the reasoning. Those generations perished and none was raised; had raising been real, they would have been raised already.",
            "bn": "তার আপত্তিটা আসে প্রশ্নের আকারে: আতা'য়িদানিনী আন উখরাজা, তোমরা কি আমাকে কথা দিচ্ছ যে আমাকে বের করে আনা হবে? তাবারী কাতাদার উক্তি এনে বলেন, এর মানে মৃত্যুর পর পুনরুত্থান। তাবারী নিজে খুলে বলেন: কবরে মিশে গিয়ে, পচে যাওয়ার পর আমাকে কি জীবিত বের করা হবে? এরপর আসে তার সন্দেহের ভিত্তি: ওয়া কাদ খালাতিল কুরূনু মিন কাবলী, অথচ আমার আগে বহু প্রজন্ম গত হয়ে গেছে। তাবারী যুক্তিটা খুলে দেখান। সেই প্রজন্মগুলো ধ্বংস হয়ে গেছে, তাদের কাউকে ওঠানো হয়নি। পুনরুত্থান যদি সত্যিই হতো, তারা তো এতদিনে উঠে আসত।"
          },
          {
            "en": "Ibn Kathir puts it in a line: people have passed on, and not one of them has come back to tell. As-Sa'di reads the clause another way. For him the generations passed on denial and went before on disbelief, and they are the leaders whom every ungrateful, ignorant and stubborn person follows. On the first reading the son cites the dead as proof that no one rises; on as-Sa'di's he cites them as precedent, people who said what he says. The texts fetched do not weigh one against the other.",
            "bn": "ইবন কাসীর এক কথায় বলেন: মানুষ চলে গেছে, তাদের একজনও ফিরে এসে খবর দেয়নি। সা'দী অংশটা পড়েন অন্যভাবে। তাঁর মতে প্রজন্মগুলো গত হয়েছে অস্বীকারের উপর, কুফরির উপর থেকেই বিদায় নিয়েছে। আর প্রত্যেক অকৃতজ্ঞ, অজ্ঞ ও হঠকারী মানুষ তাদেরকেই নেতা মেনে অনুসরণ করে। প্রথম পাঠে ছেলেটি মৃতদের দেখাচ্ছে প্রমাণ হিসেবে যে কেউ ওঠে না। সা'দীর পাঠে সে তাদের দেখাচ্ছে নজির হিসেবে, যারা তার মতোই কথা বলেছিল। হাতের তাফসীরগুলো এই দুই পাঠের মধ্যে কোনোটিকে অন্যটির উপর প্রাধান্য দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Drowning Man's Cry",
          "bn": "ডুবন্ত মানুষের আর্তনাদ"
        },
        "p": [
          {
            "en": "Wa-huma yastaghithani llah: and the two of them cry to Allah for help. At-Tabari explains it as calling out loudly to Allah about him, seeking His help that he may believe in Allah and accept the resurrection. Ibn Kathir gives the plainest sense: they ask Allah to guide him, and the Muyassar agrees. Al-Qurtubi sets out two readings: they pray to Allah for his guidance, or they seek Allah's help against his disbelief, with the preposition dropped.",
            "bn": "ওয়া হুমা ইয়াসতাগীসানিল্লাহ: আর তাঁরা দুজন আল্লাহর কাছে সাহায্যের জন্য আর্তনাদ করেন। তাবারী বলেন, তাঁরা ছেলের ব্যাপারে আল্লাহকে উচ্চস্বরে ডাকেন, তাঁর সাহায্য চান যেন সে আল্লাহর উপর ঈমান আনে আর পুনরুত্থান মেনে নেয়। ইবন কাসীর সবচেয়ে সহজ অর্থটা দেন: তাঁরা আল্লাহর কাছে তার হিদায়াত চান। মুয়াসসারও তাই বলে। কুরতুবী দুটি ব্যাখ্যা রাখেন। হয় তাঁরা আল্লাহর কাছে তার হিদায়াতের জন্য দোয়া করেন, নয়তো তার কুফরির বিরুদ্ধে আল্লাহর সাহায্য চান, আর এখানে একটি অব্যয় উহ্য আছে।"
          },
          {
            "en": "As-Sa'di gives the verb its full force. The parents spend the utmost of their effort and strive as hard as they can for his guidance, so that, out of their care for him, they cry to Allah for him as a drowning man cries out, and ask Him as one choking asks. Alongside the prayer they reproach their son, grieve over him, make the truth clear to him and bring him what proofs they can.",
            "bn": "সা'দী ক্রিয়াটিকে তার পুরো ভার দিয়ে পড়েন। মা-বাবা তাঁদের সর্বশক্তি ঢেলে দেন, ছেলের হিদায়াতের জন্য প্রাণপণ চেষ্টা করেন। তার প্রতি দরদের টানে তাঁরা আল্লাহর কাছে এমনভাবে ফরিয়াদ করেন, যেভাবে ডুবন্ত মানুষ চিৎকার করে বাঁচার জন্য। চান এমনভাবে, যেভাবে গলায় কিছু আটকে যাওয়া একজন মানুষ চায়। দোয়ার পাশাপাশি তাঁরা ছেলেকে তিরস্কার করেন, তার জন্য কষ্ট পান, তাকে সত্যটা বুঝিয়ে বলেন, যত দলিল পারেন তুলে ধরেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Woe to You, Believe",
          "bn": "দুর্ভোগ তোমার, ঈমান আনো"
        },
        "p": [
          {
            "en": "Their words to him are short: waylaka amin, inna wa'da llahi haqq, woe to you, believe, the promise of Allah is true. At-Tabari explains amin as: affirm Allah's promise, and accept that you will be raised after your death. The promise, he says, is His word to His creation that He will raise them from their graves and bring them out to the place of reckoning, to repay them for their deeds, and it is true beyond doubt.",
            "bn": "ছেলের প্রতি তাঁদের কথা অল্প কয়েকটি: ওয়াইলাকা আমিন, ইন্না ওয়া'দাল্লাহি হাক্ক, দুর্ভোগ তোমার, ঈমান আনো, আল্লাহর ওয়াদা সত্য। তাবারী আমিন শব্দের ব্যাখ্যা দেন এভাবে: আল্লাহর ওয়াদাকে সত্য বলে মেনে নাও, স্বীকার করো যে মৃত্যুর পর তোমাকে ওঠানো হবে। তাঁর মতে ওয়াদাটি হলো সৃষ্টির প্রতি আল্লাহর কথা: তিনি তাদের কবর থেকে উঠিয়ে হিসাবের জায়গায় হাজির করবেন, আমলের প্রতিফল দেবেন। এ ওয়াদা সত্য, এতে কোনো সন্দেহ নেই।"
          },
          {
            "en": "Then fa-yaqulu, and he says: ma hadha illa asatiru l-awwalin, this is nothing but the tales of the ancients. At-Tabari reads it as what earlier people wrote down of falsehoods, which the parents came upon and believed; al-Qurtubi as their stories and writings that have no basis. As-Sa'di answers the charge: everyone knows that Muhammad ﷺ was unlettered, neither writing nor reading, and learned from no one, so where would he have learned it? Both at-Tabari and as-Sa'di say the counsel only increased the son in insolence.",
            "bn": "তারপর ফা-ইয়াকূলু, সে বলে: মা হাযা ইল্লা আসাতীরুল আওয়ালীন, এ তো আগের লোকদের গল্প ছাড়া কিছু নয়। তাবারীর ব্যাখ্যায় এর মানে, পূর্ববর্তী লোকেরা যেসব মিথ্যা কথা লিখে রেখে গেছে, মা-বাবা সেগুলো হাতে পেয়ে বিশ্বাস করে বসেছেন। কুরতুবীর মতে, তাদের এমন সব কাহিনি আর লেখা, যার কোনো ভিত্তি নেই। সা'দী অভিযোগটার জবাব দেন। সবাই জানে, মুহাম্মাদ ﷺ ছিলেন উম্মী। তিনি লিখতে বা পড়তে জানতেন না, কারও কাছে শেখেননি। তাহলে এ কথা তিনি শিখলেন কোথা থেকে? তাবারী ও সা'দী দুজনেই বলেন, এত উপদেশ ছেলেটির ঔদ্ধত্য কেবল বাড়িয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Names Given, Names Doubted",
          "bn": "নাম এল, নাম নিয়ে সংশয়ও"
        },
        "p": [
          {
            "en": "Some early reports tie the verse to a particular person, and they disagree among themselves. At-Tabari relays from Ibn 'Abbas that the one who said this was a son of Abu Bakr (RA). Ibn Kathir cites that report through al-'Awfi and comments that its soundness is open to question. Mujahid, by Ibn Jurayj's report, named 'Abd Allah ibn Abi Bakr, and al-Qurtubi lists Ibn 'Abbas, as-Suddi and Abu al-'Aliya with him for that name. Qatada and as-Suddi, in al-Qurtubi's list, named 'Abd ar-Rahman ibn Abi Bakr, before his Islam.",
            "bn": "প্রথম যুগের কিছু বর্ণনা আয়াতটিকে নির্দিষ্ট একজন মানুষের সঙ্গে জুড়ে দেয়, আর সেগুলো নিজেরাই একে অন্যের সঙ্গে মেলে না। তাবারী ইবন আব্বাস (রাঃ) থেকে বর্ণনা আনেন যে এ কথা বলেছিল আবু বকর (রাঃ)-এর এক ছেলে। ইবন কাসীর বর্ণনাটি আওফীর সূত্রে উল্লেখ করে মন্তব্য করেন, এর বিশুদ্ধতা প্রশ্নসাপেক্ষ। ইবন জুরাইজের বর্ণনায় মুজাহিদ নাম নিয়েছেন আবদুল্লাহ ইবন আবী বকরের। কুরতুবী এই নামের পক্ষে মুজাহিদের সঙ্গে ইবন আব্বাস, সুদ্দী ও আবুল আলিয়াকেও গণ্য করেন। আবার কুরতুবীর তালিকায় কাতাদা ও সুদ্দী নাম নিয়েছেন আবদুর রহমান ইবন আবী বকরের, তাঁর ইসলাম গ্রহণের আগের সময়ের কথা বলে।"
          },
          {
            "en": "Against these stands a reading of the verse as a description, not a name. Al-Hasan, in at-Tabari's report, says it is the disbelieving, sinful one, undutiful to his parents, who denies the resurrection; Qatada says Allah here describes an evil servant, undutiful and sinful. At-Tabari's own opening takes it the same way. Ibn Kathir says the verse is general, covering anyone who says this, and calls the claim about 'Abd ar-Rahman weak, because he later accepted Islam, his Islam was excellent, and he was among the best people of his time.",
            "bn": "এর বিপরীতে আছে আয়াতটিকে নাম হিসেবে নয়, একটি বৈশিষ্ট্যের বর্ণনা হিসেবে পড়ার মত। তাবারীর বর্ণনায় হাসান বলেন, এ হলো সেই কাফির, পাপাচারী, মা-বাবার অবাধ্য লোক, যে পুনরুত্থান অস্বীকার করে। কাতাদা বলেন, আল্লাহ এখানে এক মন্দ বান্দার পরিচয় দিচ্ছেন, যে মা-বাবার অবাধ্য ও পাপাচারী। তাবারীর নিজের শুরুর বাক্যও একই পথে যায়। ইবন কাসীর বলেন, আয়াতটি ব্যাপক, যে-ই এ কথা বলবে তার উপরই খাটে। আবদুর রহমান (রাঃ) সম্পর্কে দাবিটিকে তিনি দুর্বল বলেন, কারণ পরে তিনি ইসলাম গ্রহণ করেন, তাঁর ইসলাম ছিল সুন্দর, আর তিনি ছিলেন তাঁর যুগের শ্রেষ্ঠ মানুষদের একজন।"
          },
          {
            "en": "Al-Baghawi lists the same names and then states that the sound view is that the verse came down about a disbeliever undutiful to his parents, the view of al-Hasan and Qatada. Ma'arif al-Qur'an, citing Ibn Kathir, says the verse is general in sense, and adds that no correct narration ties it to a particular person. As-Sa'di and the Muyassar name no one at all. Most of the commentators fetched for this verse, then, read it as a description of a type; the naming survives in their pages as a report they relay, not as a fact they assert.",
            "bn": "বাগাভী একই নামগুলো উল্লেখ করে তারপর বলেন, সঠিক মত হলো আয়াতটি নাযিল হয়েছে মা-বাবার অবাধ্য এক কাফির সম্পর্কে, আর এ মত হাসান ও কাতাদার। মাআরিফুল কুরআন ইবন কাসীরের বরাতে বলে, আয়াতটির অর্থ ব্যাপক, আর যোগ করে যে কোনো সহীহ বর্ণনা একে নির্দিষ্ট কারও সঙ্গে জোড়ে না। সা'দী ও মুয়াসসার কারও নামই নেন না। তাই এ আয়াতের জন্য সংগৃহীত তাফসীরকারদের বেশির ভাগ একে একটি ধরনের মানুষের বর্ণনা হিসেবে পড়েন। নামের কথাটা তাঁদের লেখায় টিকে আছে বর্ণনা হিসেবে, যা তাঁরা উদ্ধৃত করেন, তাঁদের নিজেদের দাবি হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "From Behind the Screen",
          "bn": "পর্দার আড়াল থেকে জবাব"
        },
        "p": [
          {
            "en": "The report on this naming checked here against a hadith collection is in Sahih al-Bukhari, number 4827, and it records the claim being made in public and answered at once. Its published English begins: Narrated Yusuf bin Mahak: Marwan had been appointed as the governor of Hijaz by Muawiya. He delivered a sermon and mentioned Yazid bin Muawiya so that the people might take the oath of allegiance to him as the successor of his father (Muawiya). Then `Abdur Rahman bin Abu Bakr told him something whereupon Marwan ordered that he be arrested.",
            "bn": "এই নাম জুড়ে দেওয়া নিয়ে যে বর্ণনাটি এখানে মূল হাদীসগ্রন্থের সঙ্গে মিলিয়ে দেখা হয়েছে, সেটি আছে সহীহ বুখারীতে, নম্বর ৪৮২৭। তাতে দেখা যায়, দাবিটা প্রকাশ্যে তোলা হয়েছিল, আর সঙ্গে সঙ্গেই তার জবাবও এসেছিল। ইউসুফ ইবন মাহাক বর্ণনা করেন: মুয়াবিয়া (রাঃ) মারওয়ানকে হিজাযের গভর্নর নিযুক্ত করেছিলেন। মারওয়ান খুতবা দিলেন, তাতে ইয়াযীদ ইবন মুয়াবিয়ার কথা তুললেন, যাতে লোকেরা তাকে পিতার উত্তরসূরি হিসেবে বাইআত দেয়। তখন আবদুর রহমান ইবন আবী বকর (রাঃ) তাঁকে কিছু একটা বললেন। এতে মারওয়ান তাঁকে গ্রেপ্তারের হুকুম দিলেন।"
          },
          {
            "en": "The narration continues: But `Abdur-Rahman entered `Aisha's house and they could not arrest him. Marwan said, \"It is he (`AbdurRahman) about whom Allah revealed this Verse:-- 'And the one who says to his parents: 'Fie on you! Do you hold out the promise to me..?'\" On that, `Aisha said from behind a screen, \"Allah did not reveal anything from the Qur'an about us except what was connected with the declaration of my innocence (of the slander).\" Al-Bukhari placed it in his Sahih, his collection of sound reports.",
            "bn": "বর্ণনা এগিয়ে চলে: কিন্তু আবদুর রহমান (রাঃ) আয়েশা (রাঃ)-এর ঘরে ঢুকে পড়লেন, তারা তাঁকে ধরতে পারল না। মারওয়ান বললেন, এ-ই সেই একজন, যার সম্পর্কে আল্লাহ এ আয়াত নাযিল করেছেন: আর যে তার মা-বাবাকে বলে, উফ তোমাদের জন্য! তোমরা কি আমাকে প্রতিশ্রুতি দাও...? তখন আয়েশা (রাঃ) পর্দার আড়াল থেকে বললেন, আল্লাহ আমাদের সম্পর্কে কুরআনের কিছুই নাযিল করেননি, কেবল অপবাদ থেকে আমার নির্দোষ হওয়ার ঘোষণাটুকু ছাড়া। বুখারী এটি রেখেছেন তাঁর সহীহ গ্রন্থে, যা বিশুদ্ধ বর্ণনার সংকলন।"
          },
          {
            "en": "Read the report for what it holds. It records Marwan's claim, made in a political quarrel, and 'Aishah's (RA) denial of it, spoken from behind a screen in her own house. It records nothing from the Prophet ﷺ about whom the verse concerns. Ibn Kathir relays the same quarrel by two further routes, one through Ibn Abi Hatim and one through an-Nasa'i, and in each she rejects Marwan's claim; those wordings are not quoted here, because they were not checked against the collections themselves.",
            "bn": "বর্ণনাটি ঠিক যা বলে, ততটুকুই পড়া দরকার। এতে আছে মারওয়ানের দাবি, যা তোলা হয়েছিল এক রাজনৈতিক বিবাদের মাঝে, আর আছে নিজের ঘরে পর্দার আড়াল থেকে আয়েশা (রাঃ)-এর অস্বীকার। আয়াতটি কার সম্পর্কে, সে বিষয়ে নবী ﷺ-এর কোনো কথা এতে নেই। ইবন কাসীর একই বিবাদ আরও দুটি সূত্রে আনেন, একটি ইবন আবী হাতিমের মাধ্যমে, অন্যটি নাসায়ীর মাধ্যমে। প্রতিটিতেই আয়েশা (রাঃ) মারওয়ানের দাবি নাকচ করেন। সেসব বর্ণনার ভাষা এখানে উদ্ধৃত হলো না, কারণ মূল হাদীসগ্রন্থের সঙ্গে সেগুলো মিলিয়ে দেখা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Plural That Follows",
          "bn": "পরের আয়াতের বহুবচন"
        },
        "p": [
          {
            "en": "The commentators also argue from the next verse. Al-Qurtubi relays az-Zajjaj: how can it be said that this came down about 'Abd ar-Rahman before his Islam, when Allah says in 46:18 that the word has come due upon those people, meaning punishment, which requires that they never believe, and 'Abd ar-Rahman was among the most excellent believers? So the correct view, he concludes, is a disbelieving servant undutiful to his parents. Al-Baghawi cites az-Zajjaj too. Ibn Kathir adds that 'those', a plural, following 'the one who', shows a description of a type.",
            "bn": "তাফসীরকারেরা পরের আয়াত থেকেও যুক্তি টানেন। কুরতুবী যাজ্জাজের কথা আনেন: কীভাবে বলা যায় যে এটি আবদুর রহমান (রাঃ)-এর ইসলাম গ্রহণের আগে তাঁর সম্পর্কে নাযিল হয়েছে? অথচ ৪৬:১৮ আয়াতে আল্লাহ বলছেন, ওই লোকদের উপর কথা অবধারিত হয়ে গেছে, মানে শাস্তি। এর অনিবার্য দাবি হলো তারা কখনো ঈমান আনবে না। আর আবদুর রহমান ছিলেন শ্রেষ্ঠ মুমিনদের একজন। তাই যাজ্জাজের সিদ্ধান্ত, সঠিক মত হলো এটি মা-বাবার অবাধ্য এক কাফির বান্দার কথা। বাগাভীও যাজ্জাজের এ যুক্তি উল্লেখ করেন। ইবন কাসীর যোগ করেন, শুরুতে একবচনে 'যে লোক' বলার পর পরের আয়াতে বহুবচনে 'ওরা' আসায় বোঝা যায়, এটা একটা ধরনের মানুষের বর্ণনা।"
          },
          {
            "en": "Not everyone drew that conclusion. Al-Qurtubi relays al-Mahdawi: whoever applies the verse to one person takes the words of 46:18 to mean whoever held the belief described, so that the start of the passage is specific and its end general. Al-Qurtubi's own note, opened with qultu, I say, leans this way too, though he holds it settled that 46:18 does not mean that person, whose later Islam and merit are known. The disagreement is real, and it is kept here as one. It takes nothing from the answer 'Aishah (RA) gave from behind the screen.",
            "bn": "সবাই অবশ্য এই সিদ্ধান্তে পৌঁছাননি। কুরতুবী মাহদাভীর কথা আনেন: যাঁরা আয়াতটিকে নির্দিষ্ট একজনের উপর প্রয়োগ করেন, তাঁরা ৪৬:১৮ আয়াতের কথাকে ধরেন সেই সব লোকের ব্যাপারে, যারা উল্লিখিত বিশ্বাস পোষণ করত। ফলে অংশটির শুরু নির্দিষ্ট, শেষ ব্যাপক। কুরতুবী কুলতু, আমি বলি, দিয়ে যে নিজস্ব মন্তব্য করেন, তাও এদিকেই ঝোঁকে। তবে তাঁর কাছেও এ কথা স্থির যে ৪৬:১৮ সেই মানুষটিকে বোঝায় না, কারণ পরে তাঁর ইসলাম ও মর্যাদা সবার জানা। মতভেদটা তাই বাস্তব, আর এখানে তা মতভেদ হিসেবেই রাখা হলো। পর্দার আড়াল থেকে আয়েশা (রাঃ) যে জবাব দিয়েছিলেন, তার ওজন এতে কমে না।"
          }
        ]
      },
      {
        "h": {
          "en": "For Parents Still Praying",
          "bn": "যে মা-বাবা এখনো দোয়া করেন"
        },
        "p": [
          {
            "en": "The verse does not fault these parents. At-Tabari describes them as striving in their counsel and their call. What it records is a son who would not answer. Ibn Kathir and as-Sa'di set the passage beside 46:15, where a son grown to maturity thanks Allah for His favour on him and on his parents; here a son meets his parents with uff. For a parent whose child has turned away, the verse shows what these two kept doing: plain words to the child, and a cry to Allah.",
            "bn": "আয়াতটি এই মা-বাবাকে দোষ দেয় না। তাবারী বলেন, তাঁরা উপদেশ আর দাওয়াতে প্রাণপণ চেষ্টা করছিলেন। আয়াত যা ধরে রাখে, তা হলো এমন এক ছেলে, যে সাড়া দেয়নি। ইবন কাসীর ও সা'দী অংশটিকে ৪৬:১৫ আয়াতের পাশে রাখেন। সেখানে পূর্ণ বয়সে পৌঁছে এক ছেলে নিজের ও মা-বাবার উপর আল্লাহর নিয়ামতের শোকর আদায় করে। আর এখানে এক ছেলে মা-বাবাকে বলে উফ। যে মা-বাবার সন্তান মুখ ফিরিয়ে নিয়েছে, তাঁদের জন্য আয়াতটি দেখায় এই দুজন কী করে যাচ্ছিলেন: সন্তানকে সোজা কথা বলা, আর আল্লাহর কাছে ফরিয়াদ।"
          },
          {
            "en": "This needs saying plainly. The verse describes what it describes: a son who mocks his parents' call and denies the resurrection. It licenses nothing against any living person. It gives no one the right to point at a particular child, a family, or a Companion of the Prophet ﷺ whose name was once attached to it and say the verse is about them, and it casts no blame on parents whose child has not yet believed. Its use is as a mirror: for the child, the first word; for the parent, the prayer that does not stop.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে: এমন এক ছেলে, যে মা-বাবার দাওয়াত নিয়ে ঠাট্টা করে আর পুনরুত্থান অস্বীকার করে। জীবিত কোনো মানুষের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। নির্দিষ্ট কোনো সন্তান, কোনো পরিবার, কিংবা নবী ﷺ-এর কোনো সাহাবী, যাঁর নাম একসময় এর সঙ্গে জুড়ে দেওয়া হয়েছিল, কারও দিকে আঙুল তুলে বলার অধিকার এটি কাউকে দেয় না যে আয়াতটি তাঁকে নিয়েই। যে মা-বাবার সন্তান এখনো ঈমান আনেনি, তাঁদের উপরও এ আয়াত কোনো দোষ চাপায় না। এর কাজ আয়নার মতো। সন্তানের জন্য প্রশ্ন, মুখের প্রথম শব্দটা কী। মা-বাবার জন্য সেই দোয়া, যা থামে না।"
          }
        ]
      }
    ]
  },
  "46:18": {
    "sections": [
      {
        "h": {
          "en": "Those, Spoken Twice Over",
          "bn": "দুবার উচ্চারিত উলাইকা"
        },
        "p": [
          {
            "en": "Two verses apart, the same pointing word opens two verdicts. In 46:16, after the son who reached forty and asked for the strength to be grateful, comes ula'ika alladhina nataqabbalu 'anhum: those are the ones from whom We accept the best of what they did and pass over their misdeeds, fi ashabi l-jannah, among the companions of the Garden. In 46:18, after the son who said uff to his parents, comes ula'ika alladhina haqqa 'alayhimu l-qawl: those are the ones upon whom the word has come due, fi umamin, among nations gone before.",
            "bn": "দুই আয়াতের ব্যবধানে একই ইঙ্গিতবাচক শব্দ দিয়ে শুরু হয়েছে দুটি রায়। ৪৬:১৬ আয়াত আসে সেই সন্তানের পরে, যে চল্লিশে পৌঁছে শুকরিয়া আদায়ের তাওফীক চেয়েছিল। সেখানে বলা হয়েছে, উলাইকাল্লাযীনা নাতাকাব্বালু আনহুম: ওরাই তারা, যাদের সেরা আমলগুলো আমি কবুল করি আর যাদের মন্দ কাজ ক্ষমা করে দিই, ফী আসহাবিল জান্নাহ, জান্নাতবাসীদের মধ্যে। আর ৪৬:১৮ আয়াত আসে সেই ছেলের পরে, যে বাবা-মাকে উফ বলেছিল। এখানে বলা হয়েছে, উলাইকাল্লাযীনা হাক্কা আলাইহিমুল কাওল: ওরাই তারা, যাদের উপর কথাটি অবধারিত হয়ে গেছে, ফী উমামিন, আগে চলে যাওয়া জাতিগুলোর মধ্যে।"
          },
          {
            "en": "The two sentences are built to be read together. Each begins with those and a relative clause, and each ends by placing its people inside a larger company with the preposition fi. One company is the people of the Garden; the other is nations of jinn and men who passed away before. Ibn Kathir, in the English abridgement that treats 46:17 to 46:20 together, describes the turn: after the dutiful offspring and the success prepared for them, Allah connects to that discussion the case of the wretched offspring who are undutiful to their parents.",
            "bn": "বাক্য দুটি পাশাপাশি পড়ার মতো করেই গড়া। দুটোরই শুরু উলাইকা আর একটি সম্বন্ধবাচক বাক্যাংশে, আর দুটোই শেষ হয় ফী অব্যয় দিয়ে মানুষগুলোকে একটা বড় দলের ভেতরে বসিয়ে। একটি দল জান্নাতবাসী। অন্যটি জিন ও মানুষের সেই জাতিগুলো, যারা আগে বিদায় নিয়েছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৪৬:১৭ থেকে ৪৬:২০ আয়াত একসঙ্গে আলোচনা করে, আর সেখানে এই মোড়টা ধরা আছে। কর্তব্যপরায়ণ সন্তান আর তাদের জন্য প্রস্তুত সাফল্যের কথা বলার পর আল্লাহ সেই আলোচনার সঙ্গে জুড়ে দেন হতভাগা সন্তানদের অবস্থা, যারা বাবা-মায়ের অবাধ্য।"
          },
          {
            "en": "So 46:18 answers 46:17, as 46:16 answered 46:15. The son in 46:17 did three things: he met his parents with uff, he asked whether he would really be brought out when generations had gone before him, and he called the promise of Allah legends of the ancients. This verse offers him no counter-argument. It gives a placement and an outcome, and then, in its closing clause, a single word for what such a life amounts to in the end.",
            "bn": "তাই ৪৬:১৮ হলো ৪৬:১৭-এর জবাব, যেমন ৪৬:১৬ ছিল ৪৬:১৫-এর জবাব। ৪৬:১৭ আয়াতের ছেলেটি তিনটি কাজ করেছিল। বাবা-মাকে সে উফ বলেছিল। প্রশ্ন তুলেছিল, এত প্রজন্ম চলে যাওয়ার পর সত্যিই কি তাকে বের করে আনা হবে? আর আল্লাহর ওয়াদাকে বলেছিল আগের লোকদের উপকথা। এ আয়াত তার সঙ্গে তর্কে নামে না। সে দেয় একটা জায়গা আর একটা পরিণতি, তারপর শেষ বাক্যাংশে একটিমাত্র শব্দে বলে দেয়, এমন জীবনের হিসাব শেষ পর্যন্ত কোথায় দাঁড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Man, Then a Type",
          "bn": "ইঙ্গিত যাদের জড়ো করে"
        },
        "p": [
          {
            "en": "Who are those? The commentators on this verse answer in one direction. At-Tabari opens with: these, whose description is this description. Al-Muyassar repeats the phrase. As-Sa'di reads ula'ika as those in this blameworthy state. Ibn Kathir, in the Arabic, argues from grammar: those, coming after and the one who said, is evidence for what he had already stated, that the one who said is a genus covering everyone who is like that. A singular has been followed by a plural, and the plural points past one man to a type.",
            "bn": "ওরা কারা? এ আয়াতের তাফসীরকারেরা একই দিকে উত্তর দেন। তাবারী শুরু করেন এভাবে: এরা তারা, যাদের পরিচয় এই। মুয়াসসারও একই কথা বলে। সা'দী উলাইকা পড়েন এই নিন্দনীয় অবস্থার লোক হিসেবে। ইবন কাসীর আরবী মূলে ব্যাকরণ থেকে যুক্তি দেন। ওয়াল্লাযী কালা, অর্থাৎ যে বলল, তার পরে উলাইকা আসায় প্রমাণ মেলে তাঁর আগের কথার: যে বলল বলতে একটা শ্রেণি বোঝানো হয়েছে, এমন সবাই যার মধ্যে পড়ে। একবচনের পরে এসেছে বহুবচন, আর বহুবচন একজন মানুষকে ছাড়িয়ে একটা ধরনের দিকে ইশারা করে।"
          },
          {
            "en": "Ibn Kathir then relays al-Hasan and Qatada: it is the disbeliever, the sinner, undutiful to his parents, who denies the raising. The English abridgement adds his summary of the verse: all such people will be among their likes and their peers among the disbelievers, who will lose themselves and their families on the Day of Resurrection. The article on 46:17 sets out the names that some early reports attached to that verse, and the arguments over them. This article leaves them where they are.",
            "bn": "এরপর ইবন কাসীর হাসান ও কাতাদার কথা আনেন: এ হলো সেই কাফির, পাপাচারী, বাবা-মায়ের অবাধ্য লোক, যে পুনরুত্থান অস্বীকার করে। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে আয়াতটির সারকথাও আছে। এমন সব মানুষ কাফিরদের মধ্যে নিজেদের মতো লোক আর সমগোত্রীয়দের সঙ্গে থাকবে, যারা কিয়ামতের দিন নিজেদের আর নিজেদের পরিবারকে হারাবে। কিছু প্রাচীন বর্ণনা ৪৬:১৭ আয়াতের সঙ্গে যে নামগুলো জুড়েছিল, আর সেগুলো নিয়ে যে বিতর্ক, তা ওই আয়াতের প্রবন্ধে আলোচিত হয়েছে। এ প্রবন্ধ সেগুলো সেখানেই রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Elders the Doubter Pointed To",
          "bn": "সংশয়ী যে মুরুব্বিদের দেখিয়েছিল"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives those a narrower first reference. In his reading the verse means the people the son pointed to in words reported from him: revive for me the elders of Quraysh. They, he says, are the ones intended by the son's own phrase, generations have passed before me. On this reading the plural is first of all the dead elders themselves, the men the doubter held up as proof that nobody comes back, now named as people upon whom the word has come due.",
            "bn": "কুরতুবী উলাইকা শব্দের প্রথম লক্ষ্যকে আরও সরু করে দেখেন। তাঁর পাঠে আয়াতটি বোঝায় তাদের, ছেলেটির নামে বর্ণিত এক কথায় সে যাদের দিকে ইশারা করেছিল: কুরাইশের মুরুব্বিদের আমার জন্য জীবিত করে আনো। তিনি বলেন, ছেলেটির নিজের কথা, আমার আগে বহু প্রজন্ম চলে গেছে, এর লক্ষ্যও এরাই। এ পাঠে বহুবচনটি সবার আগে সেই মৃত মুরুব্বিরা। কেউ যে ফিরে আসে না, তার প্রমাণ হিসেবে সংশয়ী ছেলেটি এদেরই সামনে এনেছিল। এখন আয়াত এদেরই বলছে সেই লোক, যাদের উপর কথাটি অবধারিত হয়ে গেছে।"
          },
          {
            "en": "Al-Qurtubi adds a line about the son named in those reports: his father's prayer in 46:15, make righteous for me my offspring, was answered in him. Al-Baghawi argues to the same end from this verse. Allah has told us that the word of punishment is due upon these, and the man whose name some attached to 46:17 was a believer among the best of the Muslims, so he cannot be one of those upon whom it is due. Each in his own way keeps the verse from falling on a believer.",
            "bn": "ওই বর্ণনাগুলোতে যে ছেলের নাম এসেছে, তার সম্পর্কে কুরতুবী একটি কথা যোগ করেন। ৪৬:১৫ আয়াতে বাবার দোয়া ছিল, আমার সন্তানদের নেককার বানিয়ে দাও। আল্লাহ সে দোয়া তার ব্যাপারে কবুল করেছেন। বাগাভীও এ আয়াত থেকেই একই সিদ্ধান্তে পৌঁছান। আল্লাহ জানিয়ে দিয়েছেন, এদের উপর শাস্তির কথা অবধারিত। আর কেউ কেউ ৪৬:১৭-এর সঙ্গে যাঁর নাম জুড়েছিল, তিনি ছিলেন মুমিন, শ্রেষ্ঠ মুসলিমদের একজন। কাজেই যাদের উপর শাস্তির কথা অবধারিত, তিনি তাদের একজন হতে পারেন না। দুজনেই নিজের নিজের পথে আয়াতটিকে কোনো মুমিনের উপর পড়তে দেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word That Came Due",
          "bn": "যে কথা অবধারিত হলো"
        },
        "p": [
          {
            "en": "Haqqa 'alayhimu l-qawl. The verb haqqa means to become due, binding, fixed in place. At-Tabari glosses: those on whom the punishment of Allah became binding, and on whom His penalty and His displeasure descended. Al-Muyassar keeps his wording almost exactly. Al-Baghawi and al-Qurtubi give the plain equation, wajaba 'alayhimu l-'adhab: punishment became binding on them. Al-Baghawi and as-Sa'di both name the word itself as kalimat al-'adhab, the word of punishment.",
            "bn": "হাক্কা আলাইহিমুল কাওল। হাক্কা ক্রিয়ার অর্থ পাওনা হয়ে যাওয়া, বাধ্যতামূলক হয়ে পড়া, স্থির হয়ে যাওয়া। তাবারী ব্যাখ্যা করেন: এরা তারা, যাদের উপর আল্লাহর শাস্তি অবধারিত হয়েছে, আর যাদের উপর নেমেছে তাঁর শাস্তি ও অসন্তোষ। মুয়াসসার প্রায় হুবহু তাঁর কথাই রাখে। বাগাভী ও কুরতুবী সরল সমীকরণ দেন, ওয়াজাবা আলাইহিমুল আযাব: তাদের উপর শাস্তি অবধারিত হয়েছে। আর বাগাভী ও সা'দী দুজনেই কথাটির নাম বলে দেন, কালিমাতুল আযাব, শাস্তির কথা।"
          },
          {
            "en": "That phrase is the Qur'an's own. In 39:71, when those who disbelieved are driven to Hell in groups and its keepers ask whether messengers from among them did not come reciting their Lord's verses and warning them of this Day, they answer: yes, but the word of punishment, kalimatu l-'adhab, has come due upon the disbelievers. In that scene the warning comes first and the admission afterwards, as the son in 46:17 was warned first, by his own father and mother.",
            "bn": "শব্দবন্ধটি কুরআনেরই। ৩৯:৭১ আয়াতে কাফিরদের দলে দলে জাহান্নামের দিকে হাঁকিয়ে নেওয়া হয়। তার রক্ষীরা জিজ্ঞেস করে, তোমাদের মধ্য থেকে কি রাসূলেরা আসেননি, যাঁরা তোমাদের রবের আয়াত পড়ে শোনাতেন আর এই দিনের সাক্ষাৎ সম্পর্কে সতর্ক করতেন? তারা বলে, হ্যাঁ, কিন্তু কাফিরদের উপর শাস্তির কথা, কালিমাতুল আযাব, অবধারিত হয়ে গেছে। সে দৃশ্যে সতর্কবাণী আগে, স্বীকারোক্তি পরে। ৪৬:১৭ আয়াতের ছেলেটিকেও আগে সতর্ক করা হয়েছিল, তার নিজের বাবা আর মা।"
          },
          {
            "en": "Al-Qurtubi links the word to a statement that he cites as Allah's own, about the people of the Garden and the people of the Fire. He gives it no source or chain, so it is only mentioned here and not quoted. The questions of decree that such a statement can raise are not this verse's subject, and the other commentators fetched on it do not take them up. What they explain is the outcome: a punishment become due, and the company it falls among.",
            "bn": "কুরতুবী এই কথাকে জুড়ে দেন এমন এক বাণীর সঙ্গে, যা তিনি আল্লাহর বাণী হিসেবে উল্লেখ করেন, জান্নাতবাসী ও জাহান্নামবাসী সম্পর্কে। তিনি এর কোনো উৎস বা সনদ দেন না। তাই এখানে কেবল উল্লেখ করা হলো, উদ্ধৃত করা হলো না। এমন বাণী তাকদীর নিয়ে যেসব প্রশ্ন তুলতে পারে, সেগুলো এ আয়াতের বিষয় নয়। এ আয়াতের জন্য সংগৃহীত অন্য তাফসীরকারেরাও সে প্রসঙ্গে যান না। তাঁরা ব্যাখ্যা করেন পরিণতিটা: শাস্তি অবধারিত হয়েছে, আর তা কোন দলের মধ্যে পড়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "His Own Argument, Returned",
          "bn": "তার যুক্তি তার দিকেই ফিরল"
        },
        "p": [
          {
            "en": "Fi umamin qad khalat min qablihim: among nations that had passed on before them. Al-Baghawi and al-Qurtubi gloss fi as ma'a, with: they are with nations gone before. At-Tabari reads it as among those on whom the punishment of Allah fell as it fell on these, nations that passed before them of jinn and men, who denied the messengers of Allah and were insolent towards their Lord's command. Al-Muyassar says in the company of nations that passed before them on disbelief and denial.",
            "bn": "ফী উমামিন কাদ খালাত মিন কাবলিহিম: তাদের আগে চলে যাওয়া জাতিগুলোর মধ্যে। বাগাভী ও কুরতুবী ফী-এর অর্থ করেন মাআ, সঙ্গে: তারা আগে বিদায় নেওয়া জাতিগুলোর সঙ্গে। তাবারী পড়েন এভাবে: যাদের উপর আল্লাহর শাস্তি নেমেছিল, যেমন নেমেছে এদের উপর, তাদের মধ্যে। তারা এদের আগে গত হওয়া জিন ও মানুষের জাতি, যারা আল্লাহর রাসূলদের মিথ্যা বলেছিল আর রবের আদেশের বিরুদ্ধে ঔদ্ধত্য দেখিয়েছিল। মুয়াসসার বলে, কুফর আর মিথ্যারোপের উপর যারা আগে গত হয়েছে, সেই জাতিগুলোর দলে।"
          },
          {
            "en": "As-Sa'di turns the clause into a picture: these will enter into the mass of those nations and drown in their current. Then listen to the verb. The son of 46:17 had said wa qad khalati l-qurunu min qabli, when generations have passed before me. The verse answers with umamin qad khalat min qablihim, nations that have passed before them: the same verb, khalat, the same min qabl. He cited the departed as proof that no one returns. The reply grants that they departed, and adds where he will stand with them.",
            "bn": "সা'দী বাক্যাংশটিকে একটা ছবিতে রূপ দেন: এরা ওই জাতিগুলোর ভিড়ে ঢুকে পড়বে, আর তাদের স্রোতে ডুবে যাবে। এবার ক্রিয়াপদটা খেয়াল করুন। ৪৬:১৭ আয়াতের ছেলেটি বলেছিল, ওয়া কাদ খালাতিল কুরূনু মিন কাবলী, অথচ আমার আগে বহু প্রজন্ম চলে গেছে। আয়াতের জবাব, উমামিন কাদ খালাত মিন কাবলিহিম, তাদের আগে চলে যাওয়া জাতিগুলো। একই ক্রিয়া খালাত, একই মিন কাবল। কেউ যে ফেরে না, তার প্রমাণ হিসেবে সে বিদায় নেওয়া মানুষদের দেখিয়েছিল। জবাবটা মেনে নেয় যে তারা চলে গেছে, তারপর জানিয়ে দেয় তাদের সঙ্গে তার জায়গা কোথায়।"
          },
          {
            "en": "The same closing words occur once more in the Qur'an. In 41:25, of people given companions who made attractive to them what was before them and what was behind them, comes wa haqqa 'alayhimu l-qawlu fi umamin qad khalat min qablihim mina l-jinni wa l-ins, innahum kanu khasirin, word for word the end of this verse. Two different roads, a son who scorned his parents and people who trusted flattering companions, arrive at a single sentence.",
            "bn": "এই শেষাংশটি কুরআনে আরও একবার এসেছে। ৪১:২৫ আয়াতে এমন লোকদের কথা, যাদের জন্য সঙ্গী নিযুক্ত করা হয়েছিল, আর সেই সঙ্গীরা তাদের সামনের ও পেছনের সব কিছু তাদের চোখে সুন্দর করে দেখিয়েছিল। তারপরই আসে, ওয়া হাক্কা আলাইহিমুল কাওলু ফী উমামিন কাদ খালাত মিন কাবলিহিম মিনাল জিন্নি ওয়াল ইনস, ইন্নাহুম কানূ খাসিরীন। এ আয়াতের শেষাংশের সঙ্গে হুবহু এক। পথ দুটো আলাদা: একদিকে বাবা-মাকে তুচ্ছ করা এক ছেলে, অন্যদিকে তোষামুদে সঙ্গীদের উপর ভরসা করা লোকজন। কিন্তু দুই পথই এসে থামে একই বাক্যে।"
          }
        ]
      },
      {
        "h": {
          "en": "Of Jinn and of Men",
          "bn": "জিনের দল, মানুষের দল"
        },
        "p": [
          {
            "en": "The nations in the verse are of two kinds, mina l-jinni wa l-ins. The Qur'an speaks of the jinn as beings who hear the message and answer it or refuse it. Later in this same surah, from 46:29, a band of jinn listen to the Qur'an, tell each other to be silent, and go back to their people as warners, calling them in 46:31 to answer the caller of Allah. In 7:38 the people of the Fire are told: enter among nations that passed before you, of jinn and men, into the Fire.",
            "bn": "আয়াতে জাতিগুলো দুই রকম, মিনাল জিন্নি ওয়াল ইনস, জিন আর মানুষ। কুরআন জিনদের কথা বলে এমন সৃষ্টি হিসেবে, যারা বার্তা শোনে, তারপর তাতে সাড়া দেয় কিংবা ফিরিয়ে দেয়। এই সূরারই পরের দিকে, ৪৬:২৯ আয়াত থেকে, একদল জিন কুরআন শোনে, একে অন্যকে চুপ থাকতে বলে, তারপর সতর্ককারী হয়ে নিজেদের লোকের কাছে ফিরে যায়। ৪৬:৩১ আয়াতে তারা নিজেদের লোককে ডাকে আল্লাহর দিকে আহ্বানকারীর ডাকে সাড়া দিতে। আর ৭:৩৮ আয়াতে জাহান্নামীদের বলা হয়: তোমাদের আগে গত হওয়া জিন ও মানুষের জাতিগুলোর সঙ্গে আগুনে প্রবেশ করো।"
          },
          {
            "en": "At-Tabari relays a short exchange through Qatada. Al-Hasan said that the jinn do not die, and Qatada answered him by reciting this verse, which speaks of nations of jinn that have passed on. At-Tabari records it without a word of judgement, and nothing further is drawn from it here. What the verse itself makes plain is enough: the line of those who refused runs back through both kinds of creation, and the son of 46:17 takes his place in it.",
            "bn": "তাবারী কাতাদার সূত্রে ছোট্ট একটি কথোপকথন বর্ণনা করেন। হাসান বলেছিলেন, জিনেরা মরে না। জবাবে কাতাদা তাঁকে এই আয়াতটি পড়ে শোনান, যেখানে গত হয়ে যাওয়া জিন জাতিগুলোর কথা আছে। তাবারী কোনো মন্তব্য ছাড়াই ঘটনাটি লিখে রাখেন, আর এখানেও এ থেকে আর কিছু টানা হচ্ছে না। আয়াত নিজে যা পরিষ্কার করে, সেটুকুই যথেষ্ট। যারা প্রত্যাখ্যান করেছে, তাদের সারি পেছনের দিকে চলে গেছে দুই সৃষ্টির ভেতর দিয়েই। ৪৬:১৭ আয়াতের ছেলেটি সেই সারিতেই নিজের জায়গা নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Capital Lost, Profit Too",
          "bn": "মূলধন গেল, লাভও গেল"
        },
        "p": [
          {
            "en": "Innahum kanu khasirin: indeed, they were losers. At-Tabari explains the loss as a bad bargain. They were maghbunin, cheated in a sale, because they sold guidance for error and bliss for punishment. Al-Muyassar uses the same picture in the same words. The trade fits the son of 46:17 closely. Guidance was offered to him at home, by the two people who loved him most, and he gave it up for the comfort of a doubt about the raising.",
            "bn": "ইন্নাহুম কানূ খাসিরীন: নিশ্চয়ই তারা ছিল ক্ষতিগ্রস্ত। তাবারী এ ক্ষতিকে বোঝান এক খারাপ সওদা দিয়ে। তারা ছিল মাগবূন, বেচাকেনায় ঠকে যাওয়া লোক, কারণ তারা হিদায়াত বেচে কিনেছে গোমরাহি, আর নিয়ামত বেচে কিনেছে শাস্তি। মুয়াসসারও একই ছবি আঁকে, একই শব্দে। এ সওদার ছবি ৪৬:১৭ আয়াতের ছেলেটির সঙ্গে খুব মেলে। হিদায়াত তার কাছে এসেছিল ঘরের ভেতরেই, তাকে সবচেয়ে ভালোবাসে এমন দুজন মানুষের হাত দিয়ে। আর সে তা ছেড়ে দিয়েছিল পুনরুত্থান নিয়ে একটা সংশয়ের আরামে।"
          },
          {
            "en": "As-Sa'di defines the word itself. Khusran is the loss of a person's capital, and when the capital is gone, the profits are gone all the more. Faith has escaped them, he says; they gained nothing of the bliss and were not kept safe from the punishment of Hell. The picture is of a trader who staked his whole stock and came away not merely without a gain, but without the stock itself.",
            "bn": "সা'দী শব্দটিরই সংজ্ঞা দেন। খুসরান মানে মানুষের মূলধন হাতছাড়া হওয়া। আর মূলধনই যখন গেল, লাভ যে যাবে তা তো আরও স্বাভাবিক। তিনি বলেন, ঈমান তাদের হাতছাড়া হয়েছে। নিয়ামতের কিছুই তারা পায়নি, আবার জাহান্নামের শাস্তি থেকেও রেহাই পায়নি। ছবিটা এমন এক ব্যবসায়ীর, যে তার সব পুঁজি বাজি ধরেছিল। দিন শেষে সে শুধু লাভই হারায়নি, পুঁজিটাও খুইয়ে বসেছে।"
          },
          {
            "en": "Al-Qurtubi takes innahum as those disbelieving nations, losers of their deeds: their striving was wasted and they lost the Garden. Ibn Kathir, in the English abridgement, speaks of such people losing themselves and their families on the Day of Resurrection. The verb kanu, they were, sets the verdict in the past, as a sum already totalled. Whether innahum looks only to the nations, as al-Qurtubi takes it, or to the son's type with them, the word names the end of a road chosen while the call was still being made.",
            "bn": "কুরতুবী ইন্নাহুম বলতে বোঝেন সেই কাফির জাতিগুলোকে, যারা নিজেদের আমল হারিয়েছে: তাদের চেষ্টা বৃথা গেছে, আর জান্নাত তারা হারিয়েছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, এমন লোকেরা কিয়ামতের দিন নিজেদের আর পরিবারকে হারাবে। কানূ, অর্থাৎ ছিল, ক্রিয়াটি রায়টাকে অতীত কালে বসিয়ে দেয়, যেন হিসাবের যোগফল আগেই কষা হয়ে গেছে। ইন্নাহুম কেবল ওই জাতিগুলোকে বোঝাক, যেমন কুরতুবী ধরেন, কিংবা তাদের সঙ্গে ছেলেটির শ্রেণিকেও, শব্দটি নাম দেয় এমন এক পথের শেষের, যে পথ বেছে নেওয়া হয়েছিল ডাক চলতে থাকা অবস্থাতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verdict Kept With Allah",
          "bn": "রায় আল্লাহর হাতেই"
        },
        "p": [
          {
            "en": "No sound hadith is attached to this verse in the commentaries fetched for it. Ibn Kathir relays, from Ibn 'Asakir's biographical history, a report through Abu Umama raised to the Prophet ﷺ about people under a curse, one of them a child harsh to his parents, and he himself calls it very strange, gharib jiddan. It is mentioned here only so that it is not mistaken for support. Nothing in this article rests on it.",
            "bn": "এ আয়াতের জন্য সংগৃহীত তাফসীরগুলোতে আয়াতটির সঙ্গে কোনো সহীহ হাদীস যুক্ত নেই। ইবন কাসীর ইবন আসাকিরের জীবনীগ্রন্থ থেকে আবু উমামা (রাঃ)-এর সূত্রে নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনা আনেন। বিষয় অভিশপ্ত কিছু মানুষ, যাদের একজন বাবা-মায়ের প্রতি নিষ্ঠুর সন্তান। ইবন কাসীর নিজেই একে বলেন খুবই গরীব, গারীবুন জিদ্দান। এটি এখানে উল্লেখ করা হলো শুধু এ জন্য, যাতে কেউ একে আয়াতের সমর্থন মনে না করে। এ প্রবন্ধের কোনো কথা এর উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "This needs saying plainly. The verse describes a type, the one who answers his parents' call to faith with contempt and denies the raising, and it places that type among past nations of jinn and men who refused. It licenses nothing against any living person or community. It gives no one the right to name a particular child, family or people as those upon whom the word has come due, and least of all a Companion of the Prophet ﷺ whose name was once attached to the verse before it. That verdict is Allah's to give.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি একটা ধরনের মানুষের বর্ণনা দেয়: যে বাবা-মায়ের ঈমানের ডাকে তাচ্ছিল্য দিয়ে জবাব দেয় আর পুনরুত্থান অস্বীকার করে। আর সেই ধরনটিকে বসায় প্রত্যাখ্যানকারী অতীত জিন ও মানুষের জাতিগুলোর মধ্যে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। নির্দিষ্ট কোনো সন্তান, পরিবার বা জাতির নাম ধরে বলার অধিকার এটি কাউকে দেয় না যে, এদের উপরই কথাটি অবধারিত হয়েছে। সবচেয়ে বেশি নিষেধ নবী ﷺ-এর সেই সাহাবীর বেলায়, যাঁর নাম একসময় আগের আয়াতের সঙ্গে জুড়ে দেওয়া হয়েছিল। এ রায় দেওয়ার মালিক আল্লাহ।"
          },
          {
            "en": "What the verse leaves the reader is a mirror held beside 46:16. Two sons, two answers to the same call, two companies at the end. While a person lives, the call of 46:17, woe to you, believe, is still being made, by parents and by the Book itself. The question this verse puts is not who else is among the losers, but which company my own answers are leading me towards.",
            "bn": "আয়াতটি পাঠকের হাতে দেয় একটা আয়না, যা রাখা আছে ৪৬:১৬ আয়াতের পাশে। দুই সন্তান, একই ডাকে দুই রকম জবাব, আর শেষে দুটি দল। মানুষ যতদিন বেঁচে থাকে, ৪৬:১৭ আয়াতের সেই ডাক, দুর্ভোগ তোমার, ঈমান আনো, ততদিন চলতেই থাকে: বাবা-মায়ের মুখে, কিতাবের পাতায়। এ আয়াতের প্রশ্ন তাই এটা নয় যে আর কারা ক্ষতিগ্রস্তদের দলে। প্রশ্ন হলো, আমার নিজের জবাবগুলো আমাকে কোন দলের দিকে নিয়ে যাচ্ছে।"
          }
        ]
      }
    ]
  },
  "46:20": {
    "sections": [
      {
        "h": {
          "en": "Brought Up to the Fire",
          "bn": "আগুনের সামনে হাজির"
        },
        "p": [
          {
            "en": "Wa yawma yu'radu alladhina kafaru 'ala an-nar: and the Day those who disbelieved are brought before the Fire. The verse follows 46:19, which promised everyone degrees according to what they did, and it shows one of those degrees being met. Al-Qurtubi reads the opening as a call to the Prophet ﷺ to remind them of that Day, and he pictures the exposure: the covering is lifted, they are brought close to the Fire, and they look at it.",
            "bn": "ওয়া ইয়াওমা ইউ'রাদুল্লাযীনা কাফারূ 'আলান নার: আর যেদিন কাফিরদের আগুনের সামনে হাজির করা হবে। ঠিক আগের আয়াত ৪৬:১৯ বলেছে, প্রত্যেকের জন্য তার আমল অনুযায়ী স্তর আছে। এ আয়াতে সেই স্তরগুলোর একটির মুখোমুখি হওয়ার ছবি। কুরতুবীর মতে শুরুর কথাটা নবী ﷺ-এর প্রতি আহ্বান, তিনি যেন তাদের সেই দিনের কথা মনে করিয়ে দেন। হাজির করার দৃশ্যটাও তিনি এঁকে দেন: পর্দা সরিয়ে নেওয়া হবে, তাদের আগুনের কাছে আনা হবে, আর তারা নিজের চোখে সেটা দেখবে।"
          },
          {
            "en": "No speaker is named before the words that follow. At-Tabari and al-Baghawi supply 'it will be said to them', and al-Qurtubi states that the saying is implied. Ibn Kathir and the Muyassar add the tone: the words come as reproach and rebuke. The next verse, 46:21, turns to the brother of 'Ad warning his people of the punishment of a terrible day.",
            "bn": "পরের কথাগুলো কে বলবে, আয়াতে তা উল্লেখ নেই। তাবারী ও বাগাভী সেখানে জুড়ে দেন 'তাদের বলা হবে'। কুরতুবী সরাসরি বলেন, কথাটা এখানে উহ্য। ইবন কাসীর আর মুয়াসসার জানান কথার সুর: এ হলো তিরস্কার আর ভর্ৎসনা। পরের আয়াত ৪৬:২১ চলে যায় 'আদ জাতির ভাইয়ের কাহিনিতে, যিনি নিজের কওমকে এক ভয়াবহ দিনের শাস্তি সম্পর্কে সতর্ক করেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked, or Simply Told",
          "bn": "প্রশ্ন, নাকি সোজা ঘোষণা"
        },
        "p": [
          {
            "en": "The first word, adhhabtum, you used up, was read in two ways. At-Tabari reports that the general body of readers in the main cities read it as a statement, except Abu Ja'far the reader, who read it as a question: a-adhhabtum, did you use up? Arabs, he explains, rebuke both with a question and without it. He prefers the statement, because the authoritative readers agree on it and because it is the more eloquent of the two usages.",
            "bn": "প্রথম শব্দ আযহাবতুম, অর্থাৎ তোমরা শেষ করে ফেলেছ, দুইভাবে পড়া হয়েছে। তাবারী জানান, বড় শহরগুলোর অধিকাংশ কারী এটি পড়েছেন সংবাদ হিসেবে। ব্যতিক্রম কারী আবু জা'ফর, তিনি পড়েছেন প্রশ্ন হিসেবে: আ-আযহাবতুম, তোমরা কি শেষ করে ফেলেছ? তাবারী ব্যাখ্যা দেন, আরবরা তিরস্কার করে প্রশ্ন দিয়েও, প্রশ্ন ছাড়াও। তবু তিনি সংবাদের পাঠটাই বেছে নেন। কারণ নির্ভরযোগ্য কারীরা এতে একমত, আর দুই রীতির মধ্যে এটাই বেশি বিশুদ্ধ।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi give longer lists. Al-Baghawi names Ibn Kathir, Ibn 'Amir, Abu Ja'far and Ya'qub for the question; al-Qurtubi names al-Hasan, Ya'qub and Ibn Kathir among others, and records that Abu 'Ubayd chose the statement as the reading of most of the seven readers. Al-Qurtubi calls every form sound Arabic with the same meaning, rebuke, but finds the statement better: a question can suggest the deed never happened, as when someone asks 'did I wrong you?' meaning he did not. Either way, no one is being asked for information.",
            "bn": "বাগাভী ও কুরতুবী আরও লম্বা তালিকা দেন। বাগাভীর হিসাবে প্রশ্নের পাঠ ইবন কাসীর, ইবন 'আমির, আবু জা'ফর ও ইয়া'কূবের। কুরতুবী অন্যদের সাথে হাসান, ইয়া'কূব ও ইবন কাসীরের নাম নেন, আর জানান যে আবু উবায়দ সংবাদের পাঠ বেছে নিয়েছিলেন, কারণ সাতজন কারীর অধিকাংশ এভাবেই পড়েছেন। কুরতুবীর মতে সব পাঠই বিশুদ্ধ আরবি, অর্থও এক: তিরস্কার। তবু সংবাদের পাঠ তাঁর কাছে উত্তম। প্রশ্ন শুনে মনে হতে পারে কাজটা ঘটেইনি, যেমন কেউ বলে 'আমি কি তোমার উপর জুলুম করেছি?' আর বোঝায় যে করেনি। যে পাঠই ধরুন, এখানে কেউ কিছু জানতে চাইছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Good Things Spent Early",
          "bn": "আগেভাগে খরচ হওয়া নিয়ামত"
        },
        "p": [
          {
            "en": "What were the tayyibat, the good things? Al-Qurtubi's first answer: they enjoyed good things in the world and followed desires and pleasures, by which, he says, the sins are meant. He then records a second reading, that the good things are youth and strength, from the Arab saying that a man's two best things have gone, meaning his youth and vigour. He relays it from Ibn Bahr, and from al-Mawardi, who found ad-Dahhak saying it too. Al-Qurtubi judges the first reading the more evident.",
            "bn": "তাইয়িবাত, অর্থাৎ ভালো জিনিসগুলো কী ছিল? কুরতুবীর প্রথম উত্তর: দুনিয়াতে তারা ভালো জিনিস ভোগ করেছে, প্রবৃত্তি আর মজার পেছনে ছুটেছে। তাঁর ভাষায়, এর দ্বারা উদ্দেশ্য গুনাহ। এরপর তিনি দ্বিতীয় একটি ব্যাখ্যা আনেন। ভালো জিনিস মানে যৌবন আর শক্তি। আরবরা বলে, লোকটার দুই সেরা জিনিস চলে গেছে, মানে তার যৌবন আর বল। এ মত তিনি নেন ইবন বাহর থেকে, আর মাওয়ার্দী থেকে, যিনি দাহহাকের কাছেও একই কথা পেয়েছেন। কুরতুবীর বিচারে প্রথম ব্যাখ্যাটাই বেশি স্পষ্ট।"
          },
          {
            "en": "As-Sa'di describes the inner state behind the spending. They felt at ease with the world, were deceived by its pleasures and content with its appetites, and its good things distracted them from striving for their Hereafter. They enjoyed themselves as grazing cattle do, he writes, and that became their share in place of the Hereafter. Ibn Zayd, in at-Tabari, recited 11:15, 42:20 and 17:18 beside this verse, verses on those who want the present world and are given of it, and said: these are the ones who used up their good things.",
            "bn": "খরচের পেছনে মনের অবস্থাটা কেমন ছিল, সা'দী তা দেখান। দুনিয়া নিয়ে তারা নিশ্চিন্ত হয়ে গিয়েছিল। তার মজায় ধোঁকা খেয়েছিল, তার কামনাতেই খুশি ছিল। দুনিয়ার ভালো জিনিসগুলো তাদের আখিরাতের চেষ্টা থেকে ভুলিয়ে রেখেছিল। তাঁর ভাষায়, চরে বেড়ানো পশুর মতো তারা ভোগ করেছে, আর সেটাই হয়ে গেছে আখিরাতের বদলে তাদের অংশ। তাবারীতে ইবন যায়দ এ আয়াতের পাশে পড়েন ১১:১৫, ৪২:২০ ও ১৭:১৮। এ আয়াতগুলো তাদের নিয়ে, যারা দুনিয়া চায় আর দুনিয়া থেকেই পায়। তারপর তিনি বলেন: এরাই সেই লোক, যারা নিজেদের ভালো জিনিস দুনিয়াতে শেষ করে ফেলেছে।"
          },
          {
            "en": "Ma'arif al-Qur'an adds a further point. Disbelievers have their good deeds repaid in this world with comfort, wealth and honour, so nothing is left for them in the Hereafter, where without faith those deeds carry no weight. It adds at once that this rule does not apply to believers: a believer given comfort here is not thereby deprived of his right in the Hereafter. Ibn Kathir quotes Abu Mijlaz: some people will go looking for good deeds they had in the world, and will be told these very words.",
            "bn": "মাআরিফুল কুরআন আরেকটি দিক যোগ করে। কাফিরদের ভালো কাজের প্রতিদান দুনিয়াতেই দিয়ে দেওয়া হয় আরাম, সম্পদ আর সম্মানের রূপে। ফলে আখিরাতে তাদের জন্য কিছুই বাকি থাকে না, কারণ ঈমান ছাড়া সেখানে ওসব আমলের কোনো ওজন নেই। সাথে সাথেই সে স্পষ্ট করে, এ নিয়ম মুমিনদের বেলায় খাটে না। দুনিয়াতে আরাম পেলে মুমিন আখিরাতে তার হক থেকে বঞ্চিত হয় না। ইবন কাসীর আবু মিজলাযের কথা আনেন: কিছু লোক দুনিয়ার করা নেকিগুলো খুঁজে ফিরবে, আর তাদের শোনানো হবে ঠিক এই কথাগুলোই।"
          }
        ]
      },
      {
        "h": {
          "en": "Abasement Cut to Fit Pride",
          "bn": "অহংকারের মাপে লাঞ্ছনা"
        },
        "p": [
          {
            "en": "Fal-yawma tujzawna 'adhaba al-hun: so today you are repaid with the punishment of humiliation. Mujahid glossed al-hun as al-hawan, abasement; at-Tabari and al-Qurtubi both carry his gloss, and al-Qurtubi adds from Qatada that the word belongs to the dialect of Quraysh. At-Tabari calls it the punishment of the Fire that humiliates them; al-Baghawi, a punishment holding abasement and disgrace; as-Sa'di, a severe punishment that humiliates them and lays them bare.",
            "bn": "ফালইয়াওমা তুজযাওনা 'আযাবাল হূন: তাই আজ তোমাদের প্রতিদান দেওয়া হবে অপমানের শাস্তি দিয়ে। মুজাহিদ আল-হূন শব্দের অর্থ করেছেন আল-হাওয়ান, অর্থাৎ লাঞ্ছনা। তাবারী ও কুরতুবী দুজনেই তাঁর এ ব্যাখ্যা এনেছেন। কুরতুবী কাতাদা থেকে যোগ করেন, শব্দটি কুরাইশের ভাষার। তাবারীর কাছে এ হলো জাহান্নামের সেই শাস্তি, যা তাদের হীন করে দেয়। বাগাভী বলেন, এমন শাস্তি যাতে আছে লাঞ্ছনা আর অপদস্থতা। সা'দীর ভাষায়, কঠিন শাস্তি, যা তাদের অপমান করবে আর সবার সামনে তাদের মুখোশ খুলে দেবে।"
          },
          {
            "en": "Ibn Kathir sees the fit between deed and recompense: they were repaid in kind. As they pampered themselves, were too proud to follow the truth, and gave themselves to defiance and sins, Allah repaid them with a punishment of abasement. He lists what that abasement holds: disgrace, painful torment, sorrow upon sorrow, and places in the dreadful depths. He closes by asking Allah's protection from it all.",
            "bn": "আমল আর প্রতিদানের মিলটা ইবন কাসীর ধরিয়ে দেন: তাদের প্রতিদান হয়েছে তাদের কাজের জাতের। তারা নিজেদের আয়েশে ডুবিয়ে রেখেছিল, সত্য মেনে নিতে অহংকার করেছিল, ফাসিকি আর গুনাহে মেতে ছিল। তাই আল্লাহ তাদের প্রতিদান দিলেন লাঞ্ছনার শাস্তি দিয়ে। সেই লাঞ্ছনায় কী আছে, তিনি গুনে বলেন: অপমান, যন্ত্রণাদায়ক কষ্ট, একের পর এক আফসোস, আর ভয়ংকর গভীর স্তরে ঠাঁই। শেষে তিনি দোয়া করেন, আল্লাহ যেন আমাদের এসব থেকে রক্ষা করেন।"
          },
          {
            "en": "The verse names two causes, and each has its gloss. On pride on the earth without right, at-Tabari reads pride against their Lord: refusing to make worship sincere to Him or to yield to His command, without right, meaning without anything their Lord had permitted. Al-Qurtubi reads it first as lording it over the earth's people without entitlement, and later as holding themselves above obedience to Allah and above His servants. For tafsuqun, at-Tabari has disobeying Him, al-Qurtubi transgression and wrong in their deeds, the Muyassar leaving obedience to Allah.",
            "bn": "আয়াত দুটি কারণ বলেছে, আর দুটোরই ব্যাখ্যা আছে। জমিনে অন্যায়ভাবে অহংকার, এর অর্থ তাবারীর কাছে রবের বিরুদ্ধে অহংকার। তারা খাঁটিভাবে তাঁর ইবাদত করতে আর তাঁর আদেশ-নিষেধ মানতে রাজি হয়নি। আর অন্যায়ভাবে মানে, রব যার অনুমতি দেননি তেমন কিছুর ভিত্তিতে। কুরতুবী প্রথমে বলেন, হক ছাড়াই জমিনের মানুষের উপর নিজেদের বড় করে দেখানো। পরে বলেন, আল্লাহর আনুগত্য আর তাঁর বান্দাদের উপর নিজেদের বড় ভাবা। তাফসুকূন শব্দের অর্থ তাবারীর কাছে তাঁর নাফরমানি, কুরতুবীর কাছে কাজে বাড়াবাড়ি আর জুলুম, মুয়াসসারের কাছে আল্লাহর আনুগত্য থেকে বেরিয়ে যাওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "What 'Umar Was Afraid Of",
          "bn": "উমর (রাঃ) যে ভয় পেতেন"
        },
        "p": [
          {
            "en": "The verse speaks of those who disbelieved, yet Companions heard it as a warning to themselves. Ibn Kathir writes, without a chain, that 'Umar ibn al-Khattab (RA) kept away from many fine foods and drinks, saying he feared being like those Allah rebuked with these words. Al-Qurtubi gives a report from al-Hasan from al-Ahnaf ibn Qays, with no grading, that 'Umar said: if I wished I could have roasts and sauces and thin bread, but I keep my good deeds in reserve, for Allah described a people and said, you used up your good things.",
            "bn": "আয়াতটি কাফিরদের নিয়ে, তবু সাহাবিরা একে নিজেদের জন্য সতর্কবাণী হিসেবে শুনেছেন। ইবন কাসীর কোনো সনদ ছাড়া লেখেন, উমর ইবনুল খাত্তাব (রাঃ) অনেক উৎকৃষ্ট খাবার-পানীয় থেকে দূরে থাকতেন। তিনি বলতেন, ভয় হয় আমি না আবার তাদের মতো হয়ে যাই, যাদের আল্লাহ এই কথা বলে ধমক দিয়েছেন। কুরতুবী হাসান থেকে, তিনি আহনাফ ইবন কাইস থেকে একটি বর্ণনা আনেন, কোনো মান উল্লেখ না করে। উমর (রাঃ) বলেছিলেন: চাইলে আমি ভুনা মাংস, চাটনি আর পাতলা রুটি আনাতে পারতাম। কিন্তু আমি আমার নেকিগুলো জমিয়ে রাখছি। কারণ আল্লাহ এক দল লোকের কথা বলেছেন: তোমরা তোমাদের ভালো জিনিসগুলো শেষ করে ফেলেছ।"
          },
          {
            "en": "At-Tabari and al-Qurtubi both carry a report from Qatada, introduced only with 'it was mentioned to us'. When 'Umar came to Syria, a meal was made for him like none he had seen. He said: this is for us, so what of the poor Muslims who died without their fill of barley bread? Khalid ibn al-Walid (RA) replied: theirs is Paradise. 'Umar's eyes filled with tears, and he said that if our share is this crumbling stuff and they have gone off with Paradise, they have left us far behind.",
            "bn": "তাবারী ও কুরতুবী দুজনেই কাতাদার একটি বর্ণনা আনেন, শুরু শুধু এটুকু দিয়ে: আমাদের কাছে বলা হয়েছে। উমর (রাঃ) শামে এলে তাঁর জন্য এমন খাবার তৈরি হলো, যা তিনি আগে কখনো দেখেননি। তিনি বললেন, এ তো আমাদের জন্য। তাহলে সেই গরিব মুসলিমদের কী হবে, যারা যবের রুটিও পেট ভরে না খেয়েই মারা গেছে? খালিদ ইবনুল ওয়ালীদ (রাঃ) বললেন, তাদের জন্য জান্নাত। উমর (রাঃ)-এর চোখ পানিতে ভরে গেল। তিনি বললেন, আমাদের ভাগে যদি এই ভাঙাচোরা দুনিয়াটুকু পড়ে, আর তারা জান্নাত নিয়ে চলে যায়, তবে তারা আমাদের অনেক পেছনে ফেলে গেছে।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi add, again without a chain, that 'Umar saw Jabir with meat bought on a craving and asked whether he bought everything he craved, and whether he did not fear this verse. Al-Baghawi sets beside these a report in Sahih al-Bukhari (1275). 'Abd ar-Rahman ibn 'Awf (RA), fasting, was brought food and remembered Mus'ab ibn 'Umayr, a better man than he, shrouded in a cloak too short to cover him, and, the narrator thought he added, Hamza, also better than he. Then the world was spread out for us, he said, and we fear our good deeds were hastened to us. He wept until he left the food.",
            "bn": "কুরতুবী ও বাগাভী এটাও যোগ করেন, এবারও সনদ ছাড়া, যে উমর (রাঃ) একবার জাবির (রাঃ)-এর হাতে মাংস দেখলেন, যা কেনা হয়েছিল খেতে মন চাওয়ায়। উমর (রাঃ) জিজ্ঞেস করলেন, যা মন চায় তা-ই কি কিনে ফেলো? এই আয়াতকে কি ভয় করো না? এর পাশে বাগাভী রাখেন সহীহ বুখারীর (১২৭৫) একটি বর্ণনা। আবদুর রহমান ইবন আওফ (রাঃ) রোজা অবস্থায় ছিলেন, তাঁর সামনে খাবার আনা হলো। তাঁর মনে পড়ল মুস'আব ইবন উমাইর (রাঃ)-এর কথা। তিনি তাঁর চেয়ে উত্তম ছিলেন, অথচ তাঁকে কাফন দেওয়া হয়েছিল এমন ছোট এক চাদরে, যা পুরো শরীর ঢাকত না। বর্ণনাকারীর ধারণা, তিনি হামযা (রাঃ)-এর কথাও বলেছিলেন, তিনিও তাঁর চেয়ে উত্তম। তিনি বললেন, তারপর আমাদের জন্য দুনিয়া বিছিয়ে দেওয়া হলো, ভয় হয় আমাদের নেকির প্রতিদান আগেই দিয়ে দেওয়া হয়েছে কি না। তারপর কাঁদতে কাঁদতে খাবার ছেড়ে উঠে গেলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Hides in the Room",
          "bn": "ঘরে শুধু তিনটি চামড়া"
        },
        "p": [
          {
            "en": "The sound narration the commentators bring here is in Sahih al-Bukhari (5191), inside 'Umar's long answer to Ibn 'Abbas about 66:4. 'Umar looked around the Prophet's ﷺ room and saw nothing to catch the eye but three hides. He asked him to pray that his community be given plenty, since the Persians and Romans had been given the world while not worshipping Allah. The Prophet ﷺ, who had been reclining, sat up and said: 'Is that where you stand, son of al-Khattab? Those are a people whose good things have been hastened to them in the life of this world.'",
            "bn": "সহীহ বুখারীতে (৫১৯১) যে সহীহ বর্ণনা আছে, তাফসীরকারেরা এখানে সেটাই আনেন। বর্ণনাটি ৬৬:৪ আয়াত নিয়ে ইবন আব্বাস (রাঃ)-এর প্রশ্নের জবাবে উমর (রাঃ)-এর দীর্ঘ বিবরণের ভেতরে। উমর (রাঃ) নবী ﷺ-এর ঘরে চারদিকে তাকালেন। চোখে পড়ার মতো কিছুই নেই, শুধু তিনটি চামড়া। তিনি অনুরোধ করলেন, নবী ﷺ যেন দোয়া করেন আল্লাহ তাঁর উম্মতকে সচ্ছলতা দেন। পারস্য আর রোমকে তো দুনিয়া দেওয়া হয়েছে, অথচ তারা আল্লাহর ইবাদত করে না। নবী ﷺ হেলান দিয়ে ছিলেন, উঠে বসলেন। বললেন: 'ইবনুল খাত্তাব, তুমি কি এই ভাবনায় আছ? ওরা এমন জাতি, যাদের ভালো জিনিসগুলো দুনিয়ার জীবনেই আগেভাগে দিয়ে দেওয়া হয়েছে।'"
          },
          {
            "en": "Two cautions keep it in its place. Al-Bukhari does not narrate it as commentary on this verse; al-Qurtubi, citing Sahih Muslim, and al-Baghawi set it here because its words, good things hastened in this world, echo the verse. It is said of Persians and Romans who did not worship Allah, which matches the verse's subject, those who disbelieved. At-Tabari also relays from Qatada, again as 'mentioned to us', a report about the Prophet ﷺ and the poor of the Suffa. It reaches him with no chain and no grading, so it is noted here and nothing is built on it.",
            "bn": "দুটি সতর্কতা বর্ণনাটিকে তার জায়গায় রাখে। বুখারী এটি এ আয়াতের ব্যাখ্যা হিসেবে বর্ণনা করেননি। কুরতুবী সহীহ মুসলিমের বরাতে, আর বাগাভী, এটি এখানে এনেছেন, কারণ এর শব্দ আয়াতের প্রতিধ্বনি: দুনিয়াতেই আগেভাগে দেওয়া ভালো জিনিস। আর কথাটা বলা হয়েছে পারস্য আর রোম সম্পর্কে, যারা আল্লাহর ইবাদত করত না। আয়াতের বিষয়ও তো কাফিররাই। তাবারী কাতাদা থেকে, আবারও 'আমাদের কাছে বলা হয়েছে' বলে, নবী ﷺ আর সুফফার গরিব সাহাবিদের নিয়ে একটি বর্ণনা আনেন। তাতে নবী ﷺ পর্যন্ত কোনো সনদ নেই, কোনো মানও বলা হয়নি। তাই শুধু উল্লেখ রইল, এর উপর কিছু দাঁড় করানো হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Lawful Food, Thankfully Eaten",
          "bn": "হালাল খাবার, শোকরের সাথে"
        },
        "p": [
          {
            "en": "None of this makes lawful good food suspect. Al-Qurtubi quotes Ibn al-'Arabi on 'Umar's words to Jabir: it was a reproach for widening his spending, because lawful luxuries grow into a habit, and when they are missing a person grows lax about getting them by doubtful means, until habit and desire carry him into what is plainly forbidden. 'Umar guarded the matter from its start. The rule, in Ibn al-'Arabi's words: eat what you find, fine or plain, and do not strain after the fine or make it a habit.",
            "bn": "এসব কথা হালাল ভালো খাবারকে সন্দেহের তালিকায় তোলে না। জাবির (রাঃ)-কে বলা উমর (রাঃ)-এর কথা নিয়ে কুরতুবী ইবনুল আরাবীর ব্যাখ্যা উদ্ধৃত করেন। ওটা ছিল খরচ বাড়িয়ে দেওয়ার জন্য মৃদু তিরস্কার। কারণ হালাল আয়েশও ধীরে ধীরে অভ্যাস হয়ে যায়। অভ্যাসের জিনিস হাতে না থাকলে মানুষ সন্দেহজনক পথে তা জোগাড় করতে ঢিলে হয়ে পড়ে। শেষে অভ্যাস আর প্রবৃত্তি তাকে খাঁটি হারামে নিয়ে ফেলে। উমর (রাঃ) ব্যাপারটা গোড়াতেই আটকে দিয়েছিলেন। ইবনুল আরাবীর ভাষায় মূলনীতি হলো: যা পাও খাও, উৎকৃষ্ট হোক বা সাদামাটা। উৎকৃষ্টের পেছনে কষ্ট করে ছুটো না, তাকে অভ্যাসও বানিয়ো না।"
          },
          {
            "en": "Ibn al-'Arabi ties this to the Prophet's ﷺ own way as he describes it: he ate his fill when food was there and was patient when it was not; he ate sweets when he could, drank honey when it came his way, and ate meat when it was easy, without relying on it or making it his custom. Al-Qurtubi then records a view introduced with 'it is said': the rebuke falls on abandoning gratitude, not on taking lawful good things. He calls it good. Taking them is permitted; whoever leaves off thanks and uses them for the unlawful has used them up.",
            "bn": "ইবনুল আরাবী এ কথাকে মিলিয়ে দেন নবী ﷺ-এর জীবনধারার সাথে, যেমন তিনি তা বর্ণনা করেন। খাবার থাকলে নবী ﷺ পেট ভরে খেতেন, না থাকলে সবর করতেন। সামর্থ্য হলে মিষ্টি খেতেন, মধু জুটলে পান করতেন, সহজে পেলে মাংস খেতেন। তবে এগুলোর উপর ভর দিতেন না, নিয়মও বানাতেন না। এরপর কুরতুবী 'বলা হয়' বলে একটি মত আনেন: তিরস্কার শোকর ছেড়ে দেওয়ার জন্য, হালাল ভালো জিনিস গ্রহণের জন্য নয়। তিনি মতটিকে উত্তম বলেন। হালাল ভালো জিনিস গ্রহণের অনুমতি আছে। কিন্তু কেউ শোকর ছেড়ে দিলে আর তা হারাম কাজে লাগালে, সে-ই তা শেষ করে ফেলল।"
          },
          {
            "en": "Ma'arif al-Qur'an says the Prophet ﷺ, his Companions and their successors made a habit of avoiding worldly luxuries, and al-Baghawi says the righteous preferred to forgo pleasures hoping for the Hereafter's reward. That restraint was their choice, praised in them. It does not turn this verse, spoken to those who disbelieved, into a ruling against eating well. Set it beside 7:32, which asks who has forbidden the adornment of Allah that He brought out for His servants, and the good things of provision.",
            "bn": "মাআরিফুল কুরআন বলে, নবী ﷺ, তাঁর সাহাবিরা আর তাঁদের পরের প্রজন্ম দুনিয়ার আয়েশ এড়িয়ে চলাকে অভ্যাস বানিয়েছিলেন। বাগাভী বলেন, নেককাররা আখিরাতের সওয়াবের আশায় দুনিয়ার মজা ছেড়ে থাকাকেই বেছে নিয়েছিলেন। এ সংযম ছিল তাঁদের নিজেদের পছন্দ, আর সেজন্য তাঁরা প্রশংসার যোগ্য। কিন্তু এতে কাফিরদের উদ্দেশে বলা এ আয়াত ভালো খাওয়ার বিরুদ্ধে কোনো বিধান হয়ে যায় না। পাশে রাখুন ৭:৩২ আয়াত। সেখানে প্রশ্ন: আল্লাহ তাঁর বান্দাদের জন্য যে সাজসজ্জা বের করেছেন, আর পবিত্র রিজিক, কে তা হারাম করেছে?"
          }
        ]
      },
      {
        "h": {
          "en": "No Licence to Point Fingers",
          "bn": "আঙুল তোলার অনুমতি নেই"
        },
        "p": [
          {
            "en": "This needs saying firmly. The verse describes what will be said, on a coming Day, to those who disbelieved as they are brought before the Fire. It licenses nothing against any living person or community. It gives no one the right to look at a neighbour's full table or a nation's wealth and declare that their good things are used up, or that humiliation awaits them. That sentence belongs to Allah alone, and in the verse it is pronounced at the edge of the Fire, not by onlookers in this world.",
            "bn": "কথাটা জোর দিয়ে বলা দরকার। আয়াতটি বর্ণনা করছে আগামী এক দিনে কাফিরদের আগুনের সামনে হাজির করার সময় তাদের কী বলা হবে। জীবিত কোনো মানুষ বা কোনো জাতির বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। প্রতিবেশীর ভরা দস্তরখান বা কোনো দেশের সম্পদ দেখে কেউ ঘোষণা দিতে পারে না যে তাদের ভালো জিনিস ফুরিয়ে গেছে, কিংবা তাদের জন্য অপমান অপেক্ষা করছে। এ রায় দেওয়ার অধিকার কেবল আল্লাহর। আর আয়াতে সে রায় শোনানো হয় আগুনের কিনারে, দুনিয়ার দর্শকদের মুখে নয়।"
          },
          {
            "en": "What the verse hands the reader is a question about the self. The causes it names are pride on the earth without right and stepping outside obedience, and neither needs wealth to take root. 'Umar turned the verse on himself, and 'Abd ar-Rahman ibn 'Awf voiced the same fear about his own deeds; neither aimed it at others. The fitting response is the same today: take the lawful good things given, thank Allah for them, use them in obeying Him, and keep the heart from treating them as its whole share.",
            "bn": "পাঠকের হাতে আয়াতটি তুলে দেয় নিজেকে নিয়ে একটি প্রশ্ন। যে দুটি কারণ আয়াত বলেছে, জমিনে অন্যায় অহংকার আর আনুগত্যের সীমা ছেড়ে বেরিয়ে যাওয়া, তার কোনোটির জন্যই সম্পদ লাগে না। উমর (রাঃ) আয়াতটি তাক করেছিলেন নিজের দিকে। আবদুর রহমান ইবন আওফ (রাঃ) একই ভয় প্রকাশ করেছিলেন নিজের আমল নিয়ে। কেউই তা অন্যের দিকে ছোড়েননি। আজও সঠিক জবাব সেটাই। যে হালাল ভালো জিনিস দেওয়া হয়েছে তা গ্রহণ করুন, তার জন্য আল্লাহর শোকর করুন, তাঁর আনুগত্যে তা কাজে লাগান। আর অন্তরকে সামলে রাখুন, যেন সে এগুলোকেই নিজের পুরো অংশ না ভাবে।"
          }
        ]
      }
    ]
  },
  "46:21": {
    "sections": [
      {
        "h": {
          "en": "Told to Remember a Brother",
          "bn": "এক ভাইকে মনে করার আদেশ"
        },
        "p": [
          {
            "en": "Wa-dhkur akha 'Ad: and remember the brother of 'Ad. The surah has just shown, in 46:20, the deniers brought before the Fire, and now it turns to a story. At-Tabari reads the command as addressed to the Prophet Muhammad ﷺ: mention Hud to your people who reject the truth you brought, for Allah sent you to them as He sent Hud to 'Ad, and warn them that what came down on 'Ad for their disbelief could come down on them.",
            "bn": "ওয়াযকুর আখা ‘আদ: আর ‘আদের ভাইয়ের কথা স্মরণ করো। ঠিক আগে ৪৬:২০ আয়াতে সূরাটি দেখিয়েছে, অস্বীকারকারীদের জাহান্নামের সামনে হাজির করা হচ্ছে। এবার সে একটি কাহিনির দিকে ফেরে। তাবারীর পাঠে আদেশটা নবী মুহাম্মাদ ﷺ-এর প্রতি: যে সত্য আপনি এনেছেন তা যারা ফিরিয়ে দিচ্ছে, সেই কওমকে হূদের কথা শোনান। আল্লাহ যেমন হূদকে ‘আদের কাছে পাঠিয়েছিলেন, তেমনি আপনাকে পাঠিয়েছেন এদের কাছে। কুফরির কারণে ‘আদের ওপর যা নেমেছিল, এদের ওপরও তা নামতে পারে, এ কথা বলে তাদের সাবধান করুন।"
          },
          {
            "en": "Ibn Kathir puts the weight elsewhere: Allah speaks here consoling His Prophet over those of his people who denied him. Al-Qurtubi holds both. First, the Prophet ﷺ is to remind the idolaters of the story of 'Ad so that they take a lesson; then, introduced with 'it is said', he is to recall Hud's story within himself, to follow his example and to have his people's denial weigh less on him. As-Sa'di adds a third note: remember him with fine praise, for Hud (AS) was among the noble messengers Allah honoured with calling people to His religion.",
            "bn": "ইবন কাসীরের জোর অন্য জায়গায়। তাঁর মতে আল্লাহ এখানে নিজের নবীকে সান্ত্বনা দিচ্ছেন, কারণ তাঁর কওমের অনেকে তাঁকে মিথ্যাবাদী বলেছিল। কুরতুবী দুটো দিকই রাখেন। প্রথমত, নবী ﷺ মুশরিকদের ‘আদের কাহিনি মনে করিয়ে দেবেন, যাতে তারা শিক্ষা নেয়। তারপর 'বলা হয়' কথাটি দিয়ে আনেন দ্বিতীয় মত: তিনি নিজে মনে মনে হূদের কাহিনি স্মরণ করবেন, তাঁর পথ অনুসরণ করবেন, আর এতে নিজের কওমের অস্বীকার তাঁর কাছে হালকা হয়ে আসবে। সা'দী তৃতীয় একটি সুর যোগ করেন: তাঁকে স্মরণ করো সুন্দর প্রশংসার সঙ্গে। কেননা হূদ (আঃ) ছিলেন সেই সম্মানিত রাসূলদের একজন, যাঁদের আল্লাহ নিজের দ্বীনের দিকে ডাকার মর্যাদা দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Kin by Lineage, Not Creed",
          "bn": "বংশে ভাই, দ্বীনে নয়"
        },
        "p": [
          {
            "en": "The verse does not name the brother of 'Ad; the commentators do. At-Tabari, al-Baghawi, as-Sa'di and Ibn Kathir all say he is Hud (AS), and at-Tabari also carries the identification from Ibn Zayd. Ibn Kathir adds that Allah sent him to 'Ad al-ula, the first 'Ad, and al-Qurtubi gives his lineage as Hud ibn 'Abd Allah ibn Rabah. Ma'arif al-Qur'an, in its note on 46:21 to 46:28, refers the reader to the fuller account at 11:50, which itself calls him their brother: wa ila 'Adin akhahum Huda.",
            "bn": "আয়াতে ‘আদের ভাইয়ের নাম নেই, নাম দেন তাফসীরকারেরা। তাবারী, বাগাভী, সা'দী ও ইবন কাসীর সবাই বলেন, তিনি হূদ (আঃ)। তাবারী ইবন যায়দের সূত্রেও একই পরিচয় আনেন। ইবন কাসীর যোগ করেন, আল্লাহ তাঁকে পাঠিয়েছিলেন ‘আদুল উলা, অর্থাৎ প্রথম ‘আদের কাছে। কুরতুবী তাঁর বংশধারা দেন এভাবে: হূদ ইবন আবদুল্লাহ ইবন রাবাহ। মাআরিফুল কুরআন ৪৬:২১ থেকে ৪৬:২৮ আয়াতের আলোচনায় পাঠককে পাঠায় ১১:৫০ আয়াতের বিস্তারিত বর্ণনায়। সেখানেও তাঁকে বলা হয়েছে তাদের ভাই: ওয়া ইলা ‘আদিন আখাহুম হূদা।"
          },
          {
            "en": "What kind of brother? Al-Muyassar and al-Qurtubi answer in the same words: their brother in lineage, not in religion, fi n-nasab la fi d-din. Ma'arif al-Qur'an gives two reasons for the word: he belonged to their tribe, and he was their well-wisher as a brother is. The first is a fact of birth, the second a matter of manner. A warning from inside the family cannot be waved off as a stranger's meddling, and it carries the concern of someone whose own people they are.",
            "bn": "কেমন ভাই? মুয়াসসার আর কুরতুবী একই কথায় উত্তর দেন: বংশে তাদের ভাই, দ্বীনে নয়, ফিন নাসাবি লা ফিদ দ্বীন। মাআরিফুল কুরআন এ শব্দের দুই কারণ বলে। তিনি ছিলেন তাদেরই গোত্রের লোক, আর ভাইয়ের মতোই তাদের কল্যাণ চাইতেন। প্রথমটা জন্মের সূত্র, দ্বিতীয়টা আচরণের। পরিবারের ভেতর থেকে আসা সতর্কবাণীকে বাইরের লোকের নাক গলানো বলে উড়িয়ে দেওয়া যায় না। তাতে থাকে এমন মানুষের দরদ, যার নিজের লোক তারা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer That Includes Him",
          "bn": "যে দোয়ায় তিনিও শামিল"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches one narration here. He cites Ibn Majah, under the chapter 'Whoever supplicates should begin with himself', from Ibn 'Abbas, that the Messenger of Allah ﷺ said: yarhamuna Allahu wa akha 'Ad, 'May Allah have mercy on us and on the brother of 'Ad.' Checked against Ibn Majah's Sunan, number 3852, that short line is the whole of the Prophet's words. Ibn Majah records it without grading it, and this article adds no grading of its own.",
            "bn": "ইবন কাসীর এখানে একটি বর্ণনা জুড়ে দেন। ইবন মাজাহ থেকে তিনি উদ্ধৃত করেন, 'যে দোয়া করে সে যেন নিজেকে দিয়ে শুরু করে' শিরোনামের অধ্যায় থেকে। ইবন আব্বাস (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: ইয়ারহামুনাল্লাহু ওয়া আখা ‘আদ, 'আল্লাহ আমাদের প্রতি রহম করুন, আর ‘আদের ভাইয়ের প্রতিও।' ইবন মাজাহর সুনানে, হাদিস নম্বর ৩৮৫২, মিলিয়ে দেখা হয়েছে। নবীজির কথা বলতে এই ছোট্ট বাক্যটুকুই। ইবন মাজাহ এর কোনো মান নির্ধারণ করেননি, আর এ লেখাও নিজে থেকে কোনো মান যোগ করছে না।"
          },
          {
            "en": "Two points bear on the verse. The Prophet ﷺ uses the Qur'an's own phrase, akha 'Ad, rather than the name, so the title the verse gives Hud (AS) is the title he carries in prayer. And Ibn Majah places it in the chapter on beginning a supplication with oneself: mercy is asked for 'us' first, then for the brother of 'Ad. The messenger who once warned his own people is prayed for by a later messenger who was warning his.",
            "bn": "এতে আয়াতের সঙ্গে সম্পর্কিত দুটি বিষয় আছে। নবী ﷺ নাম না বলে কুরআনের নিজের শব্দটাই ব্যবহার করেছেন, আখা ‘আদ। অর্থাৎ আয়াত হূদ (আঃ)-কে যে পরিচয়ে ডেকেছে, দোয়াতেও তিনি সেই পরিচয়েই স্মরণীয়। আর ইবন মাজাহ বর্ণনাটি রেখেছেন নিজেকে দিয়ে দোয়া শুরু করার অধ্যায়ে: রহমত চাওয়া হয়েছে আগে 'আমাদের' জন্য, তারপর ‘আদের ভাইয়ের জন্য। যে রাসূল একদিন নিজের কওমকে সতর্ক করেছিলেন, তাঁর জন্য দোয়া করছেন পরের এক রাসূল, যিনি তখন সতর্ক করছিলেন নিজের কওমকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Long Curved Hills of Sand",
          "bn": "বাঁকা লম্বা বালির ঢিবি"
        },
        "p": [
          {
            "en": "Idh andhara qawmahu bil-Ahqaf: when he warned his people at al-Ahqaf. The word is a plural of hiqf, and the commentators define it from the language. At-Tabari: sand that stretches long without reaching the size of a mountain. Al-Qurtubi: great sand that stretches long and bends, short of a mountain. Al-Baghawi: the long, curved part of the sands, and from al-Kisa'i, sand that curves round. Ibn Kathir reports from Ibn Zayd a mountain of sand, and from 'Ikrimah the mountain and the cave.",
            "bn": "ইয আনযারা কাওমাহু বিল আহকাফ: যখন তিনি আহকাফে নিজের কওমকে সতর্ক করেছিলেন। শব্দটি হিকফের বহুবচন, আর তাফসীরকারেরা অর্থ নেন ভাষা থেকে। তাবারী বলেন, লম্বা হয়ে ছড়ানো বালি, যা পাহাড়ের সমান উঁচু হয় না। কুরতুবীর মতে বিশাল বালির স্তূপ, যা লম্বা হয়ে বেঁকে যায়, তবু পাহাড় হয়ে ওঠে না। বাগাভী বলেন বালির লম্বা বাঁকা অংশ, আর কিসাঈ থেকে আনেন গোল হয়ে ঘোরা বালি। ইবন কাসীর ইবন যায়দ থেকে বর্ণনা করেন বালির পাহাড়, আর ইকরিমা থেকে পাহাড় ও গুহা।"
          },
          {
            "en": "Where were these dunes? At-Tabari says the people of interpretation differed, and lists them. From Ibn 'Abbas, a mountain in ash-Sham, and from ad-Dahhak, a mountain called al-Ahqaf; from Ibn 'Abbas again, a valley between 'Uman and Mahra; from Ibn Ishaq, the sands from 'Uman to Hadramawt, and all of Yemen; from Mujahid, a land, and in another report a place in Hisma; and from Qatadah, that 'Ad were a tribe in Yemen, people of the sands overlooking the sea in a land called ash-Shihr.",
            "bn": "এই বালিয়াড়ি ছিল কোথায়? তাবারী বলেন, তাফসীরবিদদের মধ্যে মতভেদ আছে, তারপর মতগুলো সাজিয়ে দেন। ইবন আব্বাস (রাঃ) থেকে: শামের একটি পাহাড়। দাহহাক থেকে: আহকাফ নামের একটি পাহাড়। ইবন আব্বাস (রাঃ) থেকে আবার: উমান ও মাহরার মাঝের একটি উপত্যকা। ইবন ইসহাক থেকে: উমান থেকে হাদরামাওত পর্যন্ত বালি, আর গোটা ইয়েমেন। মুজাহিদ থেকে: একটি ভূমি, আর অন্য বর্ণনায় হিসমার একটি জায়গা। কাতাদা থেকে: ‘আদ ছিল ইয়েমেনের একটি গোত্র, সাগরের দিকে মুখ করা বালির মানুষ, শিহর নামের এক ভূমিতে।"
          },
          {
            "en": "The other works keep to a general description. Al-Muyassar: the abundant sands in the south of the Arabian Peninsula. As-Sa'di: the abundant sands in the land of Yemen. Al-Baghawi and al-Qurtubi relay Muqatil: the dwellings of 'Ad were in Yemen, in Hadramawt, at a place called Mahra, and they lived in tents and moved about in spring. Ma'arif al-Qur'an speaks of valleys surrounded by long, curved sand dunes. This article does not choose among these places, and adds none of its own.",
            "bn": "অন্য তাফসীরগুলো সাধারণ বর্ণনাতেই থাকে। মুয়াসসার বলে, আরব উপদ্বীপের দক্ষিণের বিস্তীর্ণ বালুকাভূমি। সা'দী বলেন, ইয়েমেনের বিস্তীর্ণ বালুকাভূমি। বাগাভী ও কুরতুবী মুকাতিলের কথা আনেন: ‘আদের বসতি ছিল ইয়েমেনে, হাদরামাওতে, মাহরা নামের এক জায়গায়। তারা তাঁবুতে থাকত, বসন্তে ঘুরে বেড়াত। মাআরিফুল কুরআন বলে লম্বা বাঁকা বালিয়াড়িতে ঘেরা উপত্যকার কথা। এর কোনো একটিকে এ লেখা বেছে নিচ্ছে না, নিজের থেকে নতুন কোনো জায়গাও যোগ করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge That Changes Nothing",
          "bn": "যে জ্ঞানে কিছুই বদলায় না"
        },
        "p": [
          {
            "en": "At-Tabari's own verdict is worth reading slowly. The soundest thing to say, he writes, is that Allah has told us that 'Ad were warned by their brother Hud at al-Ahqaf, and that al-Ahqaf are the long, raised sands he has described. It may be a mountain in ash-Sham, a valley between 'Uman and Hadramawt, or ash-Shihr. Then the sentence that settles it: no obligation is fulfilled by knowing it, and no duty is lost by not knowing it.",
            "bn": "তাবারীর নিজের রায়টা ধীরে পড়ার মতো। তিনি লেখেন, সবচেয়ে সঠিক কথা এই: আল্লাহ জানিয়েছেন, ‘আদকে তাদের ভাই হূদ আহকাফে সতর্ক করেছিলেন। আর আহকাফ হলো তাঁর বর্ণিত সেই লম্বা উঁচু বালিয়াড়ি। হতে পারে তা শামের কোনো পাহাড়, হতে পারে উমান ও হাদরামাওতের মাঝের উপত্যকা, হতে পারে শিহর। তারপর আসে তাঁর মীমাংসার বাক্য: এটা জানলে কোনো ফরজ আদায় হয় না, আর না জানলে কোনো ওয়াজিব নষ্ট হয় না।"
          },
          {
            "en": "Wherever it was, he goes on, its description stands: a people whose homes were on high, stretching sands. That is a useful discipline for reading the Qur'an's stories. Ma'arif al-Qur'an gives a reason the dunes are named at all: so that someone travelling in that region could find their places if he wished. Both keep the place in service of the lesson. The name locates the story, and the story is about a warning and a people's answer to it.",
            "bn": "জায়গাটা যেখানেই হোক, তিনি বলে চলেন, পরিচয় একই থাকে: এমন এক জাতি, যাদের ঘরবাড়ি ছিল উঁচু, লম্বা বালিয়াড়ির ওপর। কুরআনের কাহিনি পড়ার সময় এ নিয়মটা মনে রাখা কাজের। মাআরিফুল কুরআন বালিয়াড়ির উল্লেখের একটা কারণও দেয়: ওই অঞ্চলে কেউ সফর করলে চাইলে যেন তাদের জায়গাগুলো খুঁজে পায়। দুজনের কাছেই জায়গার আলোচনা শিক্ষার জন্য। নামটা কাহিনিকে ঠিকানা দেয়, আর কাহিনিটা এক সতর্কবাণী আর তার জবাবে এক জাতির সাড়া নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Warners Before and Behind",
          "bn": "সামনে-পেছনে সতর্ককারী"
        },
        "p": [
          {
            "en": "Wa qad khalati n-nudhuru min bayni yadayhi wa min khalfihi: and warners had passed on before him and after him. Al-Qurtubi and al-Baghawi both gloss the opening as the messengers having passed on. At-Tabari reads the two phrases in time: min bayni yadayhi, before Hud, and min khalfihi, after Hud, messengers who went with warnings to their nations. Al-Qurtubi gives the same from al-Farra', and al-Muyassar agrees. At-Tabari also reports that the reading of 'Abd Allah has wa min ba'dihi, 'and after him'; al-Qurtubi names him as Ibn Mas'ud.",
            "bn": "ওয়া কাদ খালাতিন নুযুরু মিম বাইনি ইয়াদাইহি ওয়া মিন খালফিহি: আর তাঁর আগে ও পরে সতর্ককারীরা গত হয়েছেন। কুরতুবী ও বাগাভী দুজনেই প্রথম অংশের অর্থ করেন, রাসূলগণ গত হয়ে গেছেন। তাবারী দুটি শব্দগুচ্ছকে পড়েন সময়ের হিসেবে। মিম বাইনি ইয়াদাইহি মানে হূদের আগে, মিন খালফিহি মানে হূদের পরে। এঁরা সেই রাসূল, যাঁরা নিজ নিজ উম্মতের কাছে সতর্কবাণী নিয়ে গেছেন। কুরতুবী ফাররা থেকে একই অর্থ আনেন, মুয়াসসারও তা-ই বলে। তাবারী আরও জানান, আবদুল্লাহর কিরাআতে আছে ওয়া মিম বা‘দিহি, অর্থাৎ 'আর তাঁর পরে'। কুরতুবী তাঁকে চিহ্নিত করেন ইবন মাসউদ (রাঃ) হিসেবে।"
          },
          {
            "en": "Ibn Kathir reads the same words in space rather than time. Allah, he explains, had sent messengers and warners to the towns around the land of 'Ad. He compares 2:66, where a punishment was made an example li-ma bayna yadayha wa ma khalfaha, and 41:13 and 41:14, where messengers came to 'Ad and Thamud min bayni aydihim wa min khalfihim, saying: worship none but Allah. So one phrase carries two readings in these commentaries, before and after in time, and around in place. The article sets both down and chooses neither.",
            "bn": "ইবন কাসীর একই শব্দ পড়েন সময়ের বদলে স্থানের হিসেবে। তিনি বুঝিয়ে বলেন, ‘আদের দেশের আশপাশের জনপদগুলোতে আল্লাহ রাসূল ও সতর্ককারী পাঠিয়েছিলেন। তুলনার জন্য তিনি আনেন ২:৬৬ আয়াত, যেখানে এক শাস্তিকে দৃষ্টান্ত বানানো হয়েছে লিমা বাইনা ইয়াদাইহা ওয়ামা খালফাহা। আর আনেন ৪১:১৩ ও ৪১:১৪ আয়াত, যেখানে ‘আদ ও সামূদের কাছে রাসূলরা এসেছিলেন মিম বাইনি আইদীহিম ওয়া মিন খালফিহিম, এ কথা নিয়ে যে আল্লাহ ছাড়া কারও ইবাদত করো না। ফলে এই তাফসীরগুলোতে একটি বাক্যাংশের দুই পাঠ: সময়ের হিসেবে আগে-পরে, আর স্থানের হিসেবে চারপাশে। এ লেখা দুটোই তুলে রাখছে, কোনোটিকে বেছে নিচ্ছে না।"
          },
          {
            "en": "As-Sa'di draws out what the clause says about Hud himself. Because warners had gone before him and came after him, he says, Hud was not a novelty among them and did not depart from them. Al-Baghawi, after glossing the first phrase as before Hud, adds to the second only the words 'to their peoples'. On either reading the clause places Hud (AS) inside a long line of messengers sharing a single message, and that is part of why his story could be told to a later messenger as comfort.",
            "bn": "এ বাক্য হূদের নিজের অবস্থান সম্পর্কে কী বলে, সা'দী তা খুলে দেখান। তাঁর আগেও সতর্ককারীরা গেছেন, পরেও এসেছেন, তাই হূদ তাঁদের মধ্যে নতুন কিছু ছিলেন না, তাঁদের থেকে আলাদাও ছিলেন না। বাগাভী প্রথম অংশকে হূদের আগে বলে ব্যাখ্যা করার পর দ্বিতীয় অংশের সঙ্গে জুড়ে দেন শুধু 'তাদের কওমের কাছে' কথাটুকু। যে পাঠই ধরা হোক, বাক্যটি হূদ (আঃ)-কে বসায় একই বার্তা বহনকারী রাসূলদের দীর্ঘ সারিতে। এ কারণেও পরের এক রাসূলকে সান্ত্বনা দিতে তাঁর কাহিনি শোনানো যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Sentence Is It",
          "bn": "বাক্যটা কার মুখের"
        },
        "p": [
          {
            "en": "Then comes alla ta'budu illa-llah: that you worship none but Allah. Whose words are these? Al-Qurtubi poses the question outright. In his first reading the clause is a kalam mu'tarid, a parenthesis, and only after it does Hud speak: 'Then Hud said: Indeed, I fear for you the punishment of a mighty day.' Then, introduced with 'it is said', he gives the other reading: that alla ta'budu illa-llah is itself Hud's speech. He closes with wa-llahu a'lam, and Allah knows best.",
            "bn": "এরপর আসে আল্লা তা‘বুদূ ইল্লাল্লাহ: যেন তোমরা আল্লাহ ছাড়া কারও ইবাদত না করো। এ কথা কার? কুরতুবী প্রশ্নটা সরাসরি তোলেন। তাঁর প্রথম পাঠে এই অংশ কালাম মু‘তারিদ, মাঝখানে ঢুকে পড়া একটি বাক্য। এর পরেই কেবল হূদ কথা বলেন: 'তারপর হূদ বললেন, আমি তোমাদের ওপর এক মহাদিনের শাস্তির ভয় করছি।' এরপর 'বলা হয়' কথাটি দিয়ে তিনি আনেন অন্য পাঠ: আল্লা তা‘বুদূ ইল্লাল্লাহ কথাটিও হূদেরই মুখের। শেষে তিনি বলেন ওয়াল্লাহু আ‘লাম, আল্লাহই ভালো জানেন।"
          },
          {
            "en": "At-Tabari glosses the clause straight after the warners: do not associate anything with Allah in your worship of Him, make your worship His alone and single Him out as God, for there is no god but Him. He notes that 'Ad, as reported, worshipped idols. The report he cites from ad-Dahhak makes the words the message of every messenger: Allah never sent a messenger except with this, that Allah be worshipped. Al-Muyassar likewise makes it the warning the messengers brought before Hud and after him.",
            "bn": "তাবারী সতর্ককারীদের কথার পরপরই এ অংশের ব্যাখ্যা দেন: আল্লাহর ইবাদতে তাঁর সঙ্গে কিছুই শরীক কোরো না, ইবাদত খাঁটিভাবে তাঁর জন্যই রাখো, ইলাহ হিসেবে কেবল তাঁকেই মানো, কারণ তিনি ছাড়া কোনো ইলাহ নেই। তিনি জানান, বর্ণনা অনুযায়ী ‘আদ ছিল মূর্তিপূজারী। দাহহাক থেকে তিনি যে বর্ণনা আনেন, তাতে কথাটা হয়ে যায় প্রত্যেক রাসূলের বার্তা: আল্লাহ এমন কোনো রাসূল পাঠাননি, যিনি এই বার্তা নিয়ে আসেননি যে আল্লাহর ইবাদত করা হোক। মুয়াসসারও একে সেই সতর্কবাণী বলে, যা হূদের আগে ও পরে রাসূলগণ নিয়ে এসেছিলেন।"
          },
          {
            "en": "As-Sa'di reads it as Hud speaking. He runs the sentence on: Hud was not a novelty among the warners, saying to them, alla ta'budu illa-llah. He commanded them to worship Allah, which gathers every right word and praiseworthy deed, forbade them shirk and setting up rivals, and warned them of severe punishment if they did not obey. Ibn Kathir, after citing 41:13 and 41:14, adds: Hud said that to them. The readings differ on who speaks, not on what is said.",
            "bn": "সা'দী এটিকে হূদের কথা হিসেবে পড়েন। তিনি বাক্যটা টেনে নিয়ে যান: সতর্ককারীদের মধ্যে হূদ নতুন কেউ ছিলেন না, তিনি তাদের বলছিলেন, আল্লা তা‘বুদূ ইল্লাল্লাহ। তিনি তাদের আল্লাহর ইবাদতের আদেশ দেন, যার মধ্যে আছে প্রতিটি সঠিক কথা আর প্রশংসনীয় আমল। শিরক আর আল্লাহর সমকক্ষ দাঁড় করানো থেকে নিষেধ করেন, আর না মানলে কঠিন শাস্তির ভয় দেখান। ইবন কাসীর ৪১:১৩ ও ৪১:১৪ আয়াত উদ্ধৃত করার পর বলেন: হূদ তাদের এ কথা বলেছিলেন। পাঠগুলোর মতভেদ বক্তা নিয়ে, বক্তব্য নিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Day He Feared For Them",
          "bn": "যে দিনের ভয় তিনি করতেন"
        },
        "p": [
          {
            "en": "Inni akhafu 'alaykum 'adhaba yawmin 'azim: indeed, I fear for you the punishment of a mighty day. At-Tabari reports it as Hud's speech to his people: I fear for you, my people, because of your worship of other than Allah, the punishment of Allah on a mighty day, a day whose terror is great, and that is the Day of Resurrection. Al-Muyassar gives the same gloss in nearly the same words: the punishment of Allah on a day whose terror is great, the Day of Resurrection.",
            "bn": "ইন্নী আখাফু আলাইকুম আযাবা ইয়াওমিন আযীম: আমি তোমাদের ওপর এক মহাদিনের শাস্তির ভয় করছি। তাবারী একে হূদের কথা হিসেবেই উদ্ধৃত করেন, নিজের কওমকে বলা: হে আমার কওম, আল্লাহ ছাড়া অন্যের ইবাদতের কারণে আমি তোমাদের ওপর এক মহাদিনে আল্লাহর শাস্তির ভয় করছি। সে দিনের বিভীষিকা হবে বিশাল, আর সেটি কিয়ামতের দিন। মুয়াসসার প্রায় একই ভাষায় একই ব্যাখ্যা দেয়: এমন দিনে আল্লাহর শাস্তি, যার বিভীষিকা বিশাল, অর্থাৎ কিয়ামতের দিন।"
          },
          {
            "en": "As-Sa'di does not name the day. He says Hud warned them of severe punishment if they did not obey, and closes with a short line: that call did not benefit them. What 'Ad answered, and what reached them, belongs to the verses that follow. Here the sentence stops at fear. Hud does not taunt or threaten; he says akhafu, I fear, and the fear is 'alaykum, for you. That is how a brother speaks.",
            "bn": "সা'দী দিনটির নাম বলেন না। তিনি বলেন, না মানলে কঠিন শাস্তির ব্যাপারে হূদ তাদের সাবধান করেছিলেন। শেষে ছোট্ট একটি বাক্য: সেই দাওয়াত তাদের কোনো কাজে আসেনি। ‘আদ কী জবাব দিয়েছিল আর তাদের ওপর কী নেমেছিল, তা পরের আয়াতগুলোর বিষয়। এখানে বাক্যটা থেমে যায় ভয়ের কথায়। হূদ বিদ্রূপ করেন না, হুমকিও দেন না। তিনি বলেন আখাফু, আমি ভয় করছি, আর সে ভয় আলাইকুম, তোমাদের জন্য। ভাই এভাবেই কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Story, Not an Accusation",
          "bn": "কাহিনি, অভিযোগ নয়"
        },
        "p": [
          {
            "en": "One thing needs saying plainly. 'Ad, in the Qur'an's telling, are a people of the past who were warned and turned the warning away. This verse speaks only of what it names: a brother's warning to his own people at al-Ahqaf. It licenses nothing against any living person or community. No commentary consulted here identifies 'Ad with any people living today, nor does this article. The dunes are no charge against whoever lives near them now.",
            "bn": "একটি কথা সোজাসুজি বলা দরকার। কুরআনের বর্ণনায় ‘আদ অতীতের এক জাতি, যাদের সতর্ক করা হয়েছিল আর তারা সে সতর্কবাণী ফিরিয়ে দিয়েছিল। আয়াতে যা আছে, আয়াত শুধু সেটুকুই বলে: আহকাফে নিজের কওমকে এক ভাইয়ের সাবধান করা। আজ বেঁচে থাকা কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার ছাড়পত্র এ আয়াত দেয় না। এ লেখায় যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই ‘আদকে আজকের কোনো জাতির সঙ্গে এক করেনি। এ লেখাও তা করছে না। ওই বালিয়াড়ির আশপাশে আজ যারা থাকে, তাদের বিরুদ্ধে এ কোনো অভিযোগ নয়।"
          },
          {
            "en": "The verse does give the reader places to stand. The commentaries read it as a warning to those who reject, comfort for the rejected messenger, and praise for the messenger remembered. When a truth I hold is waved away, I am not the first. When someone close to me warns me out of care, the kinship is a reason to listen, not to dismiss. And the heart of the warning does not change from messenger to messenger: worship none but Allah.",
            "bn": "তবে পাঠকের জন্য এ আয়াতে ভর দেওয়ার মতো কয়েকটি জায়গা আছে। তাফসীরগুলো একে পড়ে প্রত্যাখ্যানকারীদের প্রতি সতর্কবাণী হিসেবে, প্রত্যাখ্যাত রাসূলের জন্য সান্ত্বনা হিসেবে, আর যাঁকে স্মরণ করা হচ্ছে তাঁর প্রশংসা হিসেবে। আমার আঁকড়ে ধরা কোনো সত্যকে কেউ উড়িয়ে দিলে মনে রাখি, আমিই প্রথম নই। কাছের কেউ মমতা থেকে সাবধান করলে আত্মীয়তাটা শোনার কারণ, উড়িয়ে দেওয়ার নয়। আর রাসূল বদলালেও সতর্কবাণীর মূল কথা বদলায় না: আল্লাহ ছাড়া কারও ইবাদত কোরো না।"
          }
        ]
      }
    ]
  },
  "46:23": {
    "sections": [
      {
        "h": {
          "en": "Three Clauses Against a Dare",
          "bn": "এক চ্যালেঞ্জের জবাবে তিন কথা"
        },
        "p": [
          {
            "en": "The verse before this one ended in a dare. Hud's (AS) people asked in 46:22 whether he had come to turn them away from their gods, and then said: bring us what you promise us, if you are of the truthful. Ma'arif al-Qur'an notes that they themselves demanded Allah's punishment, and Ibn Kathir says they sought to hasten it believing it would never happen. Verse 23 is his whole reply: thirteen Arabic words, opening with a plain qala, he said.",
            "bn": "আগের আয়াতটি শেষ হয়েছে একটা চ্যালেঞ্জ দিয়ে। ৪৬:২২ আয়াতে হূদ (আঃ)-এর সম্প্রদায় জিজ্ঞেস করেছিল, তিনি কি তাদেরকে তাদের উপাস্যদের থেকে ফিরিয়ে নিতে এসেছেন। তারপর বলেছিল: সত্যবাদী হলে যার ভয় দেখাচ্ছ তা এনে দেখাও। মাআরিফুল কুরআন বলে, আল্লাহর শাস্তি তারা নিজেরাই চেয়ে নিয়েছিল। ইবন কাসীর বলেন, তারা সেটা তাড়াতাড়ি চেয়েছিল এই বিশ্বাসে যে তা কখনো আসবে না। ২৩ নম্বর আয়াত তাঁর পুরো জবাব: আরবিতে তেরোটি শব্দ, শুরু সাদামাটা একটি কালা দিয়ে, অর্থাৎ তিনি বললেন।"
          },
          {
            "en": "The reply has three clauses. Innama al-'ilmu 'inda Allah: the knowledge is only with Allah. Wa-uballighukum ma ursiltu bihi: and I convey to you what I was sent with. Wa-lakinni arakum qawman tajhalun: but I see you a people behaving ignorantly. Set beside the dare, they line up with it. The first meets the demand for the punishment now; the second keeps to his task; the third names what lay behind the challenge. None of them accepts the terms his people had set.",
            "bn": "জবাবটির তিনটি অংশ। ইন্নামাল ইলমু ইনদাল্লাহ: জ্ঞান কেবল আল্লাহর কাছে। ওয়া উবাল্লিগুকুম মা উরসিলতু বিহী: আর আমাকে যা দিয়ে পাঠানো হয়েছে, তা আমি তোমাদের কাছে পৌঁছে দিই। ওয়া লাকিন্নী আরাকুম কাওমান তাজহালূন: কিন্তু আমি দেখছি তোমরা এমন এক জাতি, যারা মূর্খের মতো আচরণ করছ। চ্যালেঞ্জের পাশে রাখলে তিনটি অংশ তার সঙ্গে মিলে যায়। প্রথমটি এখনই শাস্তি আনার দাবির জবাব। দ্বিতীয়টিতে তিনি নিজের কাজে অটল। তৃতীয়টি চ্যালেঞ্জের পেছনের আসল কারণটা ধরিয়ে দেয়। তারা যে শর্ত বেঁধে দিয়েছিল, কোনো অংশই তা মেনে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Not His Hour to Name",
          "bn": "দিনক্ষণ বলা তাঁর কাজ নয়"
        },
        "p": [
          {
            "en": "Knowledge of what? The verse says only al-'ilm, the knowledge, and names no object. Four of the commentaries consulted here supply the same one. At-Tabari has Hud tell 'Ad that the knowledge of the time when Allah's punishment, which he had promised them for their disbelief, would come is with Allah. The Muyassar says the same in nearly the same words. Al-Qurtubi adds a short phrase that sharpens it: with Allah, la 'indi, not with me. Al-Baghawi: He knows when the punishment will come to you.",
            "bn": "কিসের জ্ঞান? আয়াতে শুধু আল-ইলম, অর্থাৎ জ্ঞান, কিসের জ্ঞান তা বলা নেই। এখানে দেখা চারটি তাফসীর একই জিনিস বসিয়ে দেয়। তাবারীর ব্যাখ্যায় হূদ (আঃ) 'আদকে বলছেন: কুফরির কারণে আল্লাহর যে শাস্তির কথা আমি তোমাদের বলেছি, তা কখন আসবে সে জ্ঞান আল্লাহর কাছে। মুয়াসসারও প্রায় একই ভাষায় একই কথা বলে। কুরতুবী ছোট্ট একটি কথা যোগ করে বিষয়টা আরও ধারালো করেন: আল্লাহর কাছে, লা ইনদী, আমার কাছে নয়। বাগাভী বলেন: শাস্তি কখন তোমাদের উপর আসবে, তিনিই জানেন।"
          },
          {
            "en": "At-Tabari then gives Hud a sentence the verse leaves unspoken: I know of it only what He has taught me. That sentence marks out a prophet's knowledge precisely. Hud knew the punishment was real, because he had been told; he did not know its hour, because he had not been told. The warning and its timing are two separate pieces of knowledge. The dare of 46:22 treated them as one, as though a warner who cannot give the date must be lying about the threat itself.",
            "bn": "এরপর তাবারী হূদ (আঃ)-এর মুখে এমন একটি বাক্য দেন, যা আয়াতে উহ্য: তিনি আমাকে যতটুকু শিখিয়েছেন, এর বাইরে আমি কিছু জানি না। এই বাক্য নবীর জ্ঞানের সীমানা ঠিকঠাক এঁকে দেয়। শাস্তি যে সত্যি আসবে, হূদ (আঃ) তা জানতেন, কারণ তাঁকে জানানো হয়েছিল। কখন আসবে তা জানতেন না, কারণ সেটা জানানো হয়নি। সতর্কবাণী আর তার সময়, এ দুটি আলাদা জ্ঞান। ৪৬:২২ আয়াতের চ্যালেঞ্জ দুটোকে এক করে ফেলেছিল। যেন যে সতর্ককারী তারিখ বলতে পারে না, তার পুরো সতর্কবাণীটাই মিথ্যা।"
          }
        ]
      },
      {
        "h": {
          "en": "Reins Held by Another Hand",
          "bn": "লাগাম অন্য হাতে"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the clause differently. His gloss does not mention a time at all: Allah knows best about you; if you deserve to have the punishment hastened, He will do that to you, and as for me, my concern is to convey to you what I was sent with. On this reading the knowledge in question is knowledge of the people themselves, of whether they deserve to have the punishment hastened, rather than of a date on which it is fixed.",
            "bn": "ইবন কাসীর অংশটি পড়েন অন্যভাবে। তাঁর ব্যাখ্যায় সময়ের কোনো উল্লেখই নেই। তিনি বলেন: তোমাদের ব্যাপারে আল্লাহই ভালো জানেন। তোমরা যদি তাড়াতাড়ি শাস্তি পাওয়ার যোগ্য হও, তিনি তোমাদের সঙ্গে তা-ই করবেন। আর আমার কাজ হলো, আমাকে যা দিয়ে পাঠানো হয়েছে তা তোমাদের কাছে পৌঁছে দেওয়া। এই পাঠে জ্ঞানটা খোদ লোকগুলোকে নিয়ে: তারা তাড়াতাড়ি শাস্তি পাওয়ার যোগ্য কি না। শাস্তির জন্য বাঁধা কোনো তারিখের কথা এখানে নেই।"
          },
          {
            "en": "As-Sa'di moves from knowing to governing. It is He, he writes, in whose hand are the reins of affairs and their keys, and it is He who brings the punishment upon you if He wills. The wording is close to what Nuh (AS) told his people in 11:33, after they too had said bring us what you promise us: Allah will only bring it to you if He wills. Hud's people had addressed their demand to the wrong door.",
            "bn": "সা'দী জানা থেকে চালানোর দিকে যান। তিনি লেখেন: তিনিই সেই সত্তা, যাঁর হাতে সব বিষয়ের লাগাম আর চাবি। আর তিনিই চাইলে তোমাদের উপর শাস্তি নিয়ে আসবেন। কথাটা ১১:৩৩ আয়াতে নূহ (আঃ)-এর জবাবের খুব কাছাকাছি। তাঁর সম্প্রদায়ও বলেছিল, যার ভয় দেখাচ্ছ তা এনে দেখাও। তিনি বলেছিলেন: আল্লাহই তা তোমাদের কাছে আনবেন, যদি তিনি চান। হূদ (আঃ)-এর সম্প্রদায় দাবিটা ভুল দরজায় পেশ করেছিল।"
          },
          {
            "en": "These readings do not cancel each other. The time of the punishment, whether these people deserved it hastened, and the power to bring it at all are three things that belong to Allah, and the verse's short al-'ilm can hold all three. The commentators each draw out one: at-Tabari, the Muyassar, al-Qurtubi and al-Baghawi the time; Ibn Kathir the deserving; as-Sa'di the command. This article sets them side by side and chooses none. On every reading, the matter was out of the messenger's hands.",
            "bn": "এই পাঠগুলো একটি অন্যটিকে বাতিল করে না। শাস্তির সময়, এই লোকেরা তাড়াতাড়ি তা পাওয়ার যোগ্য কি না, আর আদৌ তা নিয়ে আসার ক্ষমতা, তিনটিই আল্লাহর হাতে। আয়াতের ছোট্ট আল-ইলম শব্দটি তিনটিকেই ধারণ করতে পারে। তাফসীরকারেরা একেকজন একেকটি দিক সামনে আনেন। তাবারী, মুয়াসসার, কুরতুবী ও বাগাভী আনেন সময়। ইবন কাসীর আনেন যোগ্যতার প্রশ্ন। সা'দী আনেন হুকুমের কথা। এই লেখা পাঠগুলো পাশাপাশি রাখে, কোনোটিকে বেছে নেয় না। যে পাঠই ধরুন, বিষয়টি রাসূলের হাতে ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "An Edge Honestly Drawn",
          "bn": "সীমার সৎ স্বীকারোক্তি"
        },
        "p": [
          {
            "en": "A messenger who says he does not know when could be heard as admitting a weakness. The Qur'an treats it as the opposite. It gives almost the same sentence to the Prophet ﷺ in 67:26: say, the knowledge is only with Allah, and I am only a clear warner. Of the Hour, it tells him to answer that its knowledge is only with his Lord (7:187) and only with Allah (33:63), and in 72:25 to say that he does not know whether what they are promised is near.",
            "bn": "যে রাসূল বলেন, কখন তা আসবে আমি জানি না, তাঁর কথা দুর্বলতার স্বীকারোক্তি বলে শোনাতে পারে। কুরআন বিষয়টিকে দেখে ঠিক উল্টোভাবে। ৬৭:২৬ আয়াতে প্রায় একই বাক্য নবী ﷺ-কে দেওয়া হয়েছে: বলো, জ্ঞান কেবল আল্লাহর কাছে, আর আমি শুধু একজন স্পষ্ট সতর্ককারী। কিয়ামত নিয়ে প্রশ্নের জবাবে তাঁকে বলতে বলা হয়েছে, তার জ্ঞান কেবল আমার রবের কাছে (৭:১৮৭), কেবল আল্লাহর কাছে (৩৩:৬৩)। আর ৭২:২৫ আয়াতে বলতে বলা হয়েছে, তোমাদের যার প্রতিশ্রুতি দেওয়া হয়েছে, তা কাছে না দূরে, আমি জানি না।"
          },
          {
            "en": "The same surah has already put it in the Prophet's ﷺ mouth. In 46:9 he is told to say that he is no novelty among the messengers, that he does not know what will be done with him or with them, and that he only follows what is revealed to him. Ibn Kathir opens the story of 'Ad by saying that Allah tells it to console His Prophet over those of his people who rejected him. Hud's answer is the answer the Prophet ﷺ himself was given.",
            "bn": "এই সূরাতেই আগে নবী ﷺ-এর মুখে কথাটা এসেছে। ৪৬:৯ আয়াতে তাঁকে বলতে বলা হয়েছে: আমি রাসূলদের মধ্যে নতুন কেউ নই। আমি জানি না আমার সঙ্গে কী করা হবে, তোমাদের সঙ্গেই বা কী করা হবে। আমার কাছে যে ওহী আসে, আমি শুধু তারই অনুসরণ করি। ইবন কাসীর 'আদের কাহিনি শুরু করেন এই কথা বলে যে, নবী ﷺ-এর সম্প্রদায়ের যারা তাঁকে প্রত্যাখ্যান করেছিল, তাদের ব্যাপারে তাঁকে সান্ত্বনা দিতেই আল্লাহ কাহিনিটি বলছেন। হূদ (আঃ)-এর জবাব আর নবী ﷺ-কে শেখানো জবাব একই।"
          },
          {
            "en": "So the edge Hud (AS) draws is no gap in him. It is the honesty that makes a messenger trustworthy. Nothing in the commentaries treats it as a fault, and at-Tabari's phrase, only what He has taught me, describes the ordinary condition of every messenger. A warner who named a day to win an argument would be claiming what Allah has kept for Himself. Hud would not buy his people's belief with a claim he could not make.",
            "bn": "কাজেই হূদ (আঃ) যে সীমা টানেন, তা তাঁর কোনো ঘাটতি নয়। এটাই সেই সততা, যা একজন রাসূলকে বিশ্বাসযোগ্য করে। তাফসীরগুলোর কোথাও একে দোষ হিসেবে দেখা হয়নি। তাবারীর কথাটি, তিনি যতটুকু শিখিয়েছেন ততটুকুই, আসলে প্রত্যেক রাসূলের স্বাভাবিক অবস্থার বর্ণনা। তর্কে জিততে যে সতর্ককারী একটা দিন বলে দেয়, সে এমন জিনিসের দাবি করে, যা আল্লাহ নিজের জন্য রেখে দিয়েছেন। যে দাবি তিনি করতে পারেন না, তা দিয়ে হূদ (আঃ) নিজের সম্প্রদায়ের ঈমান কিনতে চাননি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Courier Still at Work",
          "bn": "বার্তাবাহক এখনো কাজে"
        },
        "p": [
          {
            "en": "Wa-uballighukum: and I convey to you. The verb is in the present tense, so the conveying is not a past errand: he is doing it even now, in the very act of answering their dare. Ma ursiltu bihi: what I was sent with, with the sender left unnamed because no one needs telling. At-Tabari: I am only a messenger to you from Allah, conveying from Him the message He sent me with. Al-Baghawi specifies it as revelation; al-Qurtubi adds, from your Lord.",
            "bn": "ওয়া উবাল্লিগুকুম: আর আমি তোমাদের কাছে পৌঁছে দিই। ক্রিয়াটি বর্তমান কালের। পৌঁছে দেওয়ার কাজটা তাই অতীতের কোনো দায় নয়। তাদের চ্যালেঞ্জের জবাব দিতে দিতেও তিনি সে কাজই করে যাচ্ছেন। মা উরসিলতু বিহী: যা দিয়ে আমাকে পাঠানো হয়েছে। কে পাঠিয়েছেন তা বলা নেই, কারণ বলার দরকার নেই। তাবারী বলেন: আমি তো তোমাদের কাছে আল্লাহর পক্ষ থেকে একজন রাসূল মাত্র, তিনি আমাকে যে বার্তা দিয়ে পাঠিয়েছেন তা তাঁর পক্ষ থেকে পৌঁছে দিই। বাগাভী স্পষ্ট করেন, সেটা ওহী। কুরতুবী যোগ করেন, তোমাদের রবের পক্ষ থেকে।"
          },
          {
            "en": "As-Sa'di glosses the clause as nothing is upon me except al-balagh al-mubin, the clear conveying. That is the Qur'an's own phrase for the messengers' task, in 36:17, 24:54 and 29:18. Hud says much the same elsewhere: in 7:68, I convey to you the messages of my Lord, and I am to you a trustworthy adviser; in 11:57, if you turn away, I have already conveyed to you what I was sent with. Here the task is still under way; there it stands completed.",
            "bn": "সা'দী অংশটির ব্যাখ্যা দেন এভাবে: আমার উপর স্পষ্টভাবে পৌঁছে দেওয়া ছাড়া আর কোনো দায় নেই, আল-বালাগুল মুবীন। রাসূলদের দায়িত্ব বোঝাতে কুরআন নিজেই এ কথা বলেছে ৩৬:১৭, ২৪:৫৪ ও ২৯:১৮ আয়াতে। অন্য জায়গায় হূদ (আঃ) প্রায় একই কথা বলেছেন। ৭:৬৮ আয়াতে: আমি তোমাদের কাছে আমার রবের বাণী পৌঁছে দিই, আর আমি তোমাদের বিশ্বস্ত হিতাকাঙ্ক্ষী। ১১:৫৭ আয়াতে: তোমরা মুখ ফিরিয়ে নিলেও, যা দিয়ে আমাকে পাঠানো হয়েছে তা আমি তোমাদের কাছে পৌঁছে দিয়েছি। এখানে কাজটা চলমান, সেখানে সম্পন্ন।"
          }
        ]
      },
      {
        "h": {
          "en": "Blind to Their Own Good",
          "bn": "নিজের ভালোই চেনে না"
        },
        "p": [
          {
            "en": "Wa-lakinni arakum: but I see you. Then qawman tajhalun, a people who are ignorant, where the ignorance is a verb in the present tense: something they are doing, not a fixed label. Ibn Kathir's gloss is brief: you do not reason and you do not understand. The abridged English of his tafsir gives it as you have no comprehension or understanding. On his reading the fault lies in their minds: the warning had reached them, and they would not reason about it or grasp it.",
            "bn": "ওয়া লাকিন্নী আরাকুম: কিন্তু আমি তোমাদের দেখছি। তারপর কাওমান তাজহালূন, অজ্ঞ আচরণ করা এক জাতি। এখানে অজ্ঞতাটা বর্তমান কালের ক্রিয়া, অর্থাৎ তারা এখন যা করছে। স্থায়ী কোনো তকমা নয়। ইবন কাসীরের ব্যাখ্যা সংক্ষিপ্ত: তোমরা বুদ্ধি খাটাও না, বোঝোও না। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণেও একই কথা: তোমাদের বোধ নেই, বুঝও নেই। তাঁর পাঠে দোষটা বুদ্ধির জায়গায়: সতর্কবাণী তাদের কাছে পৌঁছেছিল, কিন্তু তারা তা নিয়ে ভাবেনি, বোঝেওনি।"
          },
          {
            "en": "At-Tabari makes it more specific. You are ignorant, he has Hud say, of mawadi' huzuz anfusikum, the places where your own good fortune lies, so you do not recognise the harm that comes upon you from worshipping other than Allah and from hastening His punishment. On this reading the ignorance is not a lack of information, since they had heard the warning in full. It is not seeing their own interest, and wishing for the very thing that would ruin them.",
            "bn": "তাবারী বিষয়টা আরও নির্দিষ্ট করেন। তাঁর ব্যাখ্যায় হূদ (আঃ) বলছেন: তোমরা জানো না তোমাদের নিজেদের সৌভাগ্য কোথায়, মাওয়াদি'উ হুজূজি আনফুসিকুম। তাই আল্লাহ ছাড়া অন্যের ইবাদত আর তাঁর শাস্তি তাড়াতাড়ি চাওয়ার মধ্যে তোমাদের কী ক্ষতি, তা তোমরা চিনতে পারো না। এই পাঠে অজ্ঞতা মানে তথ্যের অভাব নয়, কারণ সতর্কবাণী তারা পুরোটাই শুনেছিল। অজ্ঞতা মানে নিজের ভালো না চেনা, আর ঠিক সেই জিনিসটাই কামনা করা, যা তাদের সর্বনাশ ডেকে আনবে।"
          },
          {
            "en": "Al-Qurtubi and the Muyassar place the ignorance in the dare itself. Al-Qurtubi: ignorant in your asking that the punishment be hastened. The Muyassar adds a second phrase: in your hastening the punishment, and your daring against Allah. As-Sa'di draws the consequence: that is why this severe boldness came out of you. He then completes the story in one line, that Allah sent upon them the great punishment, the wind that destroyed them. The next verse, 46:24, shows how it first appeared.",
            "bn": "কুরতুবী ও মুয়াসসার অজ্ঞতাটা খোঁজেন খোদ চ্যালেঞ্জের ভেতরেই। কুরতুবী বলেন: শাস্তি তাড়াতাড়ি চাওয়ার আবদারে তোমরা অজ্ঞ। মুয়াসসার আরেকটি কথা জোড়েন: শাস্তি তাড়াতাড়ি চাওয়ায়, আর আল্লাহর বিরুদ্ধে তোমাদের দুঃসাহসে। সা'দী এর পরিণতি টানেন: এ কারণেই তোমাদের কাছ থেকে এমন কঠিন দুঃসাহস বেরিয়ে এসেছে। তারপর একটিমাত্র বাক্যে কাহিনিটা শেষ করেন: আল্লাহ তাদের উপর মহাশাস্তি পাঠালেন, সেই বাতাস, যা তাদের ধ্বংস করে দিল। প্রথমে তা কী রূপে দেখা দিয়েছিল, তা দেখায় পরের আয়াত, ৪৬:২৪।"
          }
        ]
      },
      {
        "h": {
          "en": "Words Nuh and Musa Used",
          "bn": "নূহ ও মূসার মুখেও এ কথা"
        },
        "p": [
          {
            "en": "The clause wa-lakinni arakum qawman tajhalun appears word for word in the speech of Nuh (AS) to his people in 11:29, where he refuses to drive away those who believed. Musa (AS) uses the same verb when his people, just brought across the sea, ask him for a god like the idols they had come upon: innakum qawmun tajhalun, you are a people behaving ignorantly (7:138). Lut (AS) says bal antum qawmun tajhalun in 27:55. Each time a prophet says it of his own people.",
            "bn": "ওয়া লাকিন্নী আরাকুম কাওমান তাজহালূন বাক্যটি হুবহু এসেছে ১১:২৯ আয়াতে, নিজের সম্প্রদায়ের প্রতি নূহ (আঃ)-এর কথায়, যেখানে তিনি ঈমানদারদের তাড়িয়ে দিতে অস্বীকার করেন। মূসা (আঃ)-ও একই ক্রিয়া ব্যবহার করেন, যখন সদ্য সাগর পার হওয়া তাঁর সম্প্রদায় মূর্তিপূজারী এক জাতিকে দেখে তাদের মতো একটা উপাস্য চেয়ে বসে: ইন্নাকুম কাওমুন তাজহালূন, তোমরা মূর্খের মতো আচরণ করা এক জাতি (৭:১৩৮)। ২৭:৫৫ আয়াতে লূত (আঃ) বলেন: বাল আনতুম কাওমুন তাজহালূন। প্রতিবারই একজন নবী কথাটা বলেন নিজের সম্প্রদায়কেই।"
          },
          {
            "en": "In al-A'raf the chiefs of Hud's people had said to him, inna la-naraka fi safahatin, we see you in foolishness (7:66). He answered in 7:67 that there was no foolishness in him, wa-lakinni rasulun, but I am a messenger from the Lord of the worlds. Read beside that exchange, this verse turns their verb of seeing back on them, after the same lakinni. For the fuller story Ibn Kathir points to al-A'raf and Surah Hud, and Ma'arif al-Qur'an to Surah Hud; this article does not retell it.",
            "bn": "সূরা আ'রাফে হূদ (আঃ)-এর সম্প্রদায়ের নেতারা তাঁকে বলেছিল: ইন্না লানারাকা ফী সাফাহাহ, আমরা তো তোমাকে নির্বুদ্ধিতায় দেখছি (৭:৬৬)। ৭:৬৭ আয়াতে তিনি জবাব দেন: আমার মধ্যে কোনো নির্বুদ্ধিতা নেই, ওয়া লাকিন্নী রাসূলুন, বরং আমি জগৎসমূহের রবের রাসূল। সেই কথোপকথনের পাশে পড়লে দেখা যায়, এই আয়াত একই লাকিন্নীর পর তাদের দেখার ক্রিয়াটাই তাদের দিকে ফিরিয়ে দেয়। পুরো কাহিনির জন্য ইবন কাসীর ইঙ্গিত করেন সূরা আ'রাফ ও সূরা হূদের দিকে, আর মাআরিফুল কুরআন সূরা হূদের দিকে। এই লেখা কাহিনিটা আবার বলছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Answering Without Taking the Bait",
          "bn": "ফাঁদে পা না দিয়ে জবাব"
        },
        "p": [
          {
            "en": "This needs saying plainly. 'Ad, in the Qur'an's telling, are a people of the past who were warned and dared the warning to come. The verse describes what the text describes: a messenger's reply to his own people. It licenses nothing against any living person or community, and it gives no one leave to call others ignorant; that verdict was spoken by a prophet with revelation behind it. None of the commentaries consulted on this verse attaches a hadith to it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। কুরআনের বর্ণনায় 'আদ অতীতের এক জাতি, যাদের সতর্ক করা হয়েছিল, আর তারা সতর্কবাণীকে সত্য হয়ে দেখাতে চ্যালেঞ্জ দিয়েছিল। আয়াতটি শুধু তা-ই বর্ণনা করে, যা এর পাঠে আছে: নিজের সম্প্রদায়ের প্রতি একজন রাসূলের জবাব। এটি কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুর অনুমতি দেয় না। অন্যকে অজ্ঞ বলারও অনুমতি দেয় না। সে রায় দিয়েছিলেন একজন নবী, যাঁর পেছনে ছিল ওহী। এই আয়াতের আলোচনায় দেখা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          },
          {
            "en": "What the verse does give is a way of answering a challenge without accepting its terms. Say that Allah knows when the matter is His to know, and do not invent a date or a detail to win the point. Keep doing the part that is yours. And notice the moment when impatience for proof becomes a dare. Ibn Kathir sets beside the dare 42:18, where those who do not believe in the Hour seek to hasten it, while those who believe are fearful of it.",
            "bn": "আয়াতটি যা দেয়, তা হলো শর্ত না মেনে চ্যালেঞ্জের জবাব দেওয়ার পথ। বিষয়টা যখন আল্লাহর জানার, তখন বলুন আল্লাহই জানেন। তর্কে জিততে কোনো তারিখ বা খুঁটিনাটি বানিয়ে বলবেন না। নিজের ভাগের কাজটুকু করে যান। আর খেয়াল রাখুন, প্রমাণের জন্য অধৈর্য কখন চ্যালেঞ্জে পরিণত হয়। ইবন কাসীর এই চ্যালেঞ্জের পাশে রাখেন ৪২:১৮ আয়াত: যারা কিয়ামতে বিশ্বাস করে না, তারাই তা তাড়াতাড়ি চায়, আর যারা বিশ্বাস করে, তারা তাকে ভয় পায়।"
          },
          {
            "en": "The two attitudes run through this passage. Hud's people wanted the punishment now because they did not believe it would come. In this verse Hud, who did believe it, neither asks for it sooner nor claims to know its hour. Later in the surah, 46:26 will say that their hearing, sight and hearts availed them nothing. Here, before the cloud appears, the reader is left with a messenger who knew exactly where his knowledge stopped, and kept to the duty he had been given.",
            "bn": "পুরো অংশ জুড়ে এই দুই মনোভাব পাশাপাশি চলে। হূদ (আঃ)-এর সম্প্রদায় শাস্তি এখনই চেয়েছিল, কারণ তারা বিশ্বাস করত না যে তা আসবে। আর এই আয়াতে হূদ (আঃ), যিনি তা বিশ্বাস করতেন, না তাড়াতাড়ি চান, না সময় জানার দাবি করেন। সূরার সামনে ৪৬:২৬ আয়াত বলবে, তাদের কান, চোখ আর হৃদয় তাদের কোনো কাজে আসেনি। এখানে, মেঘ দেখা দেওয়ার আগে, পাঠকের সামনে থাকেন এমন একজন রাসূল, যিনি জানতেন তাঁর জ্ঞান ঠিক কোথায় থামে, আর যে দায়িত্ব তাঁকে দেওয়া হয়েছিল তাতেই অটল ছিলেন।"
          }
        ]
      }
    ]
  },
  "46:24": {
    "sections": [
      {
        "h": {
          "en": "From the Dare to the Sky",
          "bn": "চ্যালেঞ্জ থেকে আকাশে"
        },
        "p": [
          {
            "en": "The exchange before this verse ended in a dare. Hud's (AS) people told him in 46:22 to bring what he was promising them, if he was truthful, and in 46:23 he answered that the knowledge of it was with Allah alone. The Qur'an does not say how long they waited. Its next words are fa-lamma ra'awhu, then when they saw it. The story moves straight from the challenge to the thing challenged, with nothing in between, as though the reply to their words had appeared in the sky.",
            "bn": "আগের আয়াতগুলোর কথোপকথন থেমেছিল একটা চ্যালেঞ্জে। ৪৬:২২ আয়াতে হূদ (আঃ)-এর সম্প্রদায় তাঁকে বলেছিল, সত্যবাদী হলে যার ভয় দেখাচ্ছ তা নিয়ে এসো। ৪৬:২৩ আয়াতে তিনি জবাব দিয়েছিলেন, এর জ্ঞান কেবল আল্লাহর কাছে। কতদিন তারা অপেক্ষা করেছিল, কুরআন তা জানায় না। পরের শব্দগুলোই হল ফালাম্মা রাআওহু: অতঃপর যখন তারা তা দেখল। চ্যালেঞ্জ থেকে কাহিনি সোজা চলে যায় চ্যালেঞ্জের বিষয়ে, মাঝখানে আর কিছু নেই। যেন তাদের কথার জবাব ভেসে উঠল আকাশেই।"
          },
          {
            "en": "What did they see? The pronoun in ra'awhu, they saw it, has no noun before it in the verse. Al-Qurtubi reports al-Mubarrad's view that it points to something not yet named, which the next word, 'aridan, makes clear: they saw the cloud spread across the sky. He also reports a second view, that the pronoun reaches back to what you promise us in 46:22. At-Tabari, Ibn Kathir, al-Baghawi, as-Sa'di and the Muyassar all name the hidden object outright: it was the punishment they had been promised and had hurried.",
            "bn": "তারা কী দেখল? রাআওহু শব্দের সর্বনামটির আগে আয়াতে কোনো বিশেষ্য নেই। কুরতুবী মুবাররাদের মত উল্লেখ করেন: সর্বনামটি এমন কিছুর দিকে ইঙ্গিত করছে যার নাম এখনো আসেনি, আর পরের শব্দ 'আরিদান তা খুলে দেয়। অর্থাৎ তারা আকাশ জুড়ে ছড়ানো মেঘ দেখল। কুরতুবী আরেকটি মতও আনেন: সর্বনামটি ফিরে যায় ৪৬:২২ আয়াতের 'যার ভয় দেখাচ্ছ' কথাটির দিকে। তাবারী, ইবন কাসীর, বাগাভী, সা'দী ও মুয়াসসার সরাসরি নাম বলে দেন: তারা দেখেছিল সেই শাস্তি, যার প্রতিশ্রুতি তাদের দেওয়া হয়েছিল আর যা তারা তাড়াতাড়ি চেয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Cloud Lying Across the Horizon",
          "bn": "দিগন্তে আড়াআড়ি মেঘ"
        },
        "p": [
          {
            "en": "'Aridan is the word for what they saw, and at-Tabari explains how the Arabs used it. A cloud seen in some quarter of the sky towards evening, which by the next morning has evened out and drawn together, is called 'arid, because of its breadth, its 'ard, across part of the sky as it forms. He supports this with a line of al-A'sha about a man who spent the night watching such a cloud, the lightning at its edges like flames.",
            "bn": "তারা যা দেখেছিল তার নাম 'আরিদ। আরবরা শব্দটা কীভাবে ব্যবহার করত, তাবারী তা বুঝিয়ে দেন। সন্ধ্যার দিকে আকাশের কোনো এক কোণে মেঘ দেখা দিল, পরদিন সকালে তা সমান হয়ে ছড়িয়ে গেল, এক অংশ আরেক অংশের সঙ্গে মিশে গেল। এমন মেঘকে বলে 'আরিদ। কারণ জন্মের সময় আকাশের একাংশে তা চওড়া হয়ে থাকে, আর চওড়াকে আরবিতে বলে 'আরদ। প্রমাণ হিসেবে তাবারী আ'শার একটি পঙক্তি আনেন। সেখানে একজন সারা রাত জেগে এমন মেঘের দিকে চেয়ে থাকে, তার কিনারায় বিদ্যুৎ যেন আগুনের শিখা।"
          },
          {
            "en": "Al-Qurtubi gives the same root sense: the cloud is so named because it appears in the breadth of the sky, and he quotes al-Jawhari that the 'arid is the cloud stretching across the horizon. Al-Baghawi adds movement: a cloud that shows itself on a side of the sky and then covers the whole of it. As-Sa'di calls it something lying across the sky like a cloud. At-Tabari also reports a briefer gloss from Ibn Abbas: it is the wind when it has stirred up clouds.",
            "bn": "কুরতুবীও একই ধাতুগত অর্থ দেন: আকাশের প্রশস্ত অংশে দেখা দেয় বলে মেঘটির এই নাম। তিনি জাওহারীর কথা উদ্ধৃত করেন, 'আরিদ হল সেই মেঘ যা দিগন্ত জুড়ে আড়াআড়ি পড়ে থাকে। বাগাভী এতে গতি যোগ করেন। তাঁর ভাষায় এ এমন মেঘ যা আকাশের এক পাশে দেখা দেয়, তারপর গোটা আকাশ ঢেকে ফেলে। সা'দী বলেন, মেঘের মতো আকাশে আড়াআড়ি পড়ে থাকা কিছু। তাবারী ইবন আব্বাস (রাঃ) থেকে আরও ছোট একটি ব্যাখ্যা আনেন: এ হল সেই বাতাস, যা মেঘ উড়িয়ে তুলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Valleys That Had Waited",
          "bn": "অপেক্ষায় থাকা উপত্যকা"
        },
        "p": [
          {
            "en": "Mustaqbila awdiyatihim: heading towards their valleys. Awdiya is the plural of wadi, and as-Sa'di says what these valleys were to them: valleys that ran with water and watered their crops, with wells and pools from which they drank. Ibn Kathir says they had been in drought and were in need of rain. Al-Qurtubi says rain had been slow to reach them, and Qatada, in at-Tabari, that it had been withheld from them for a time. At-Tabari reads their hope as rain by which they would live.",
            "bn": "মুস্তাকবিলা আওদিয়াতিহিম: তাদের উপত্যকাগুলোর দিকে এগিয়ে আসছে। আওদিয়া হল ওয়াদি শব্দের বহুবচন। এই উপত্যকাগুলো তাদের কাছে কী ছিল, সা'দী তা বলেন: পানি বয়ে যেত, ফসলে সেচ হত, আর এখানকার কূপ ও জলাশয় থেকে তারা পান করত। ইবন কাসীর বলেন, তারা খরায় ভুগছিল, বৃষ্টির খুব প্রয়োজন ছিল। কুরতুবী বলেন, বৃষ্টি আসতে দেরি হচ্ছিল। তাবারীর বর্ণনায় কাতাদা বলেন, কিছুকাল ধরে তাদের বৃষ্টি বন্ধ ছিল। তাবারী তাদের আশাটা এভাবে পড়েন: এমন বৃষ্টি এসেছে, যাতে তারা প্রাণ ফিরে পাবে।"
          },
          {
            "en": "The commentators also say where the cloud came from. Al-Qurtubi reports from Ibn Abbas and others that it came from a valley out of which, by settled custom, whatever came was rain. Ibn Ishaq, in at-Tabari, says Allah drove the black cloud to 'Ad until it came out upon them from a valley of theirs called al-Mughith, and al-Baghawi gives the same name. Ma'arif al-Qur'an says the punishment came as a cloud that looked benign. They were not careless watchers; it came from exactly where rain had always come.",
            "bn": "মেঘটা কোন দিক থেকে এসেছিল, তাফসীরকারেরা তাও বলেন। কুরতুবী ইবন আব্বাস (রাঃ) ও অন্যদের সূত্রে আনেন, মেঘটা এসেছিল এমন এক উপত্যকা থেকে, যেদিক থেকে বরাবর বৃষ্টিই আসত। তাবারীর বর্ণনায় ইবন ইসহাক বলেন, আল্লাহ কালো মেঘটিকে 'আদের দিকে হাঁকিয়ে নিলেন। শেষে মেঘটা তাদেরই মুগীস নামের এক উপত্যকা দিয়ে বেরিয়ে তাদের মাথার উপর এসে পড়ল। বাগাভীও একই নাম বলেন। মাআরিফুল কুরআন বলে, শাস্তি এসেছিল এমন মেঘের রূপে, যা দেখতে নিরীহ। তারা আকাশ চিনত না, এমন নয়। মেঘটা ঠিক সেখান থেকেই এসেছিল, যেখান থেকে বৃষ্টি সবসময় আসত।"
          }
        ]
      },
      {
        "h": {
          "en": "Words Spoken in Welcome",
          "bn": "স্বাগত জানানোর কথা"
        },
        "p": [
          {
            "en": "Qalu hadha 'aridun mumtiruna: they said, this is a cloud that will rain on us. Ibn Kathir and al-Baghawi describe their mood with istabsharu, they rejoiced as at good news, and as-Sa'di says they spoke the words gladdened. Qatada, in at-Tabari, adds a harsher line, introduced with it was mentioned to us: they said, Hud has lied, Hud has lied. Then the prophet of Allah went out and looked the cloud over, and said: rather, it is what you sought to hurry.",
            "bn": "কালূ হাযা 'আরিদুম মুমতিরুনা: তারা বলল, এ তো মেঘ, আমাদের বৃষ্টি দেবে। ইবন কাসীর ও বাগাভী তাদের মনের অবস্থা বোঝাতে ইসতাবশারূ শব্দ ব্যবহার করেন, অর্থাৎ সুসংবাদ পাওয়ার মতো খুশি হল। সা'দী বলেন, কথাটা তারা বলেছিল আনন্দে। তাবারীর বর্ণনায় কাতাদা আরও কড়া একটি কথা যোগ করেন। শুরুতে বলেন, 'আমাদের জানানো হয়েছে'। তারা বলেছিল, হূদ মিথ্যা বলেছে, হূদ মিথ্যা বলেছে। তখন আল্লাহর নবী বেরিয়ে এসে মেঘটা ভালো করে দেখলেন এবং বললেন: বরং এ হল তা-ই, যা তোমরা তাড়াতাড়ি চেয়েছিলে।"
          },
          {
            "en": "Al-Qurtubi pauses on the grammar of mumtiruna, raining on us. It carries a pronoun, which normally makes a word definite, yet it describes an indefinite noun, 'aridun. He quotes al-Jawhari glossing it as mumtirun lana and saying that, being definite, it cannot describe the indefinite 'arid. Al-Qurtubi disagrees: that, he says, goes against the grammarians, for this kind of annexation is verbal and not real, so the word stays indefinite and can describe an indefinite noun. The disagreement is kept as he reports it.",
            "bn": "মুমতিরুনা, অর্থাৎ আমাদের উপর বর্ষণকারী, শব্দটির ব্যাকরণ নিয়ে কুরতুবী একটু থামেন। শব্দটির সঙ্গে সর্বনাম যুক্ত, আর তাতে সাধারণত শব্দ নির্দিষ্ট হয়ে যায়। অথচ এটি বিশেষণ হয়ে বসেছে অনির্দিষ্ট বিশেষ্য 'আরিদুন-এর। কুরতুবী জাওহারীর কথা আনেন। জাওহারী এর অর্থ করেন মুমতিরুন লানা, আর বলেন, নির্দিষ্ট বলে এটি অনির্দিষ্ট 'আরিদের বিশেষণ হতে পারে না। কুরতুবী এতে একমত নন। তাঁর মতে কথাটা নাহুবিদদের মতের বিরোধী। এ ধরনের সম্বন্ধ কেবল শব্দগত, প্রকৃত নয়। তাই শব্দটি অনির্দিষ্টই থাকে এবং অনির্দিষ্ট বিশেষ্যের বিশেষণ হতে পারে। মতভেদটা যেমন তিনি জানিয়েছেন, তেমনই রাখা হল।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Voice Says Rather",
          "bn": "'বরং' বলছেন কে"
        },
        "p": [
          {
            "en": "Then comes bal: no, rather. The verse does not name who speaks it, and the commentators divide. Some hear Hud (AS) answering his people. The Muyassar spells it out: Hud said to them, it is not a cloud of rain and mercy as you supposed, but a cloud of the punishment you hurried. At-Tabari reads it the same way, as Allah reporting what His prophet Hud said to his people, and the reports he gathers from Qatada, 'Amr ibn Maymun and Ibn Abbas all put the answer in the prophet's mouth.",
            "bn": "এরপর আসে বাল: না, বরং। কথাটা কে বলছেন, আয়াত তা বলে না, আর এখানে তাফসীরকারেরা দুই ভাগ। কেউ কেউ শোনেন হূদ (আঃ)-এর কণ্ঠ, তিনি সম্প্রদায়কে জবাব দিচ্ছেন। মুয়াসসার কথাটা খুলে লেখে: হূদ তাদের বললেন, তোমরা যেমন ভেবেছ, এ বৃষ্টি ও রহমতের মেঘ নয়। এ সেই শাস্তির মেঘ, যা তোমরা তাড়াতাড়ি চেয়েছিলে। তাবারীও একইভাবে পড়েন: আল্লাহ এখানে জানাচ্ছেন, তাঁর নবী হূদ তাঁর সম্প্রদায়কে কী বলেছিলেন। কাতাদা, আমর ইবন মাইমূন ও ইবন আব্বাস (রাঃ) থেকে তিনি যে বর্ণনাগুলো আনেন, সবগুলোতেই জবাবটা নবীর মুখে।"
          },
          {
            "en": "Al-Qurtubi also takes Hud as the speaker and offers textual evidence: some read the verse as qala Hudun bal huwa, Hud said, rather it is. He reports a further reading, qul bal, say: rather, which makes it Allah telling the prophet what to say. Others introduce the words as Allah's own. Ibn Kathir sets qala Allahu ta'ala, Allah the Exalted said, before them; as-Sa'di writes qala ta'ala, and al-Baghawi yaqulu Allahu ta'ala. Within at-Tabari's own collection, Ibn Ishaq's report also presents them as Allah's speech.",
            "bn": "কুরতুবীও হূদকেই বক্তা ধরেন, আর এর পক্ষে পাঠের প্রমাণ দেন। কেউ কেউ আয়াতটি পড়েছেন কালা হূদুন বাল হুয়া, অর্থাৎ হূদ বললেন, বরং এ হল। তিনি আরেকটি পাঠও উল্লেখ করেন, কুল বাল: বলো, বরং। সে পাঠে কথাটা দাঁড়ায় নবীকে আল্লাহর শিখিয়ে দেওয়া জবাব। অন্যরা কথাগুলোর আগেই জানিয়ে দেন, এ আল্লাহর নিজের বাণী। ইবন কাসীর এর আগে লেখেন কালাল্লাহু তা'আলা, মহান আল্লাহ বললেন। সা'দী লেখেন কালা তা'আলা, আর বাগাভী লেখেন ইয়াকূলুল্লাহু তা'আলা। তাবারীর নিজের সংকলনেই ইবন ইসহাকের বর্ণনা কথাগুলোকে আল্লাহর বাণী হিসেবে আনে।"
          },
          {
            "en": "This article does not choose between them. Each reading has its basis in what the commentators report, and on either reading the answer to their joy is the same correction. What the difference brings out is how closely the verse joins the two voices. On the first reading, the messenger who said in 46:23 that he only conveys what he was sent with is now the one who names what is coming. On the second, Allah Himself answers directly the people who had defied His messenger.",
            "bn": "এ লেখা দুই মতের কোনোটিকে বেছে নিচ্ছে না। তাফসীরকারদের বর্ণনায় দুটিরই ভিত্তি আছে, আর যেভাবেই পড়া হোক, তাদের খুশির জবাবে ভুলটা একইভাবে শুধরে দেওয়া হয়। মতভেদটা বরং দেখায়, আয়াত দুই কণ্ঠকে কত কাছাকাছি বেঁধে রেখেছে। প্রথম পাঠে, যে রাসূল ৪৬:২৩ আয়াতে বলেছিলেন তিনি শুধু প্রেরিত বার্তা পৌঁছে দেন, তিনিই এখন জানিয়ে দিচ্ছেন কী আসছে। দ্বিতীয় পাঠে, যারা তাঁর রাসূলকে অমান্য করেছিল, আল্লাহ নিজেই সরাসরি তাদের কথার জবাব দিচ্ছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Thing They Hurried",
          "bn": "যা তারা তাড়াতাড়ি চেয়েছিল"
        },
        "p": [
          {
            "en": "Ma ista'jaltum bihi: that which you sought to hasten. Ibn Kathir, as-Sa'di and at-Tabari each tie it to the dare of 46:22: this is the punishment of which you said, bring us what you promise us, if you are of the truthful. As-Sa'di puts it more sharply: this is what you brought upon yourselves when you said that. Ibn Kathir, on 46:22, says they sought to hasten the punishment believing it would never come, and compares 42:18, where those who do not believe in the Hour seek to hasten it.",
            "bn": "মাসতা'জালতুম বিহী: যা তোমরা তাড়াতাড়ি চেয়েছিলে। ইবন কাসীর, সা'দী ও তাবারী প্রত্যেকে একে ৪৬:২২ আয়াতের চ্যালেঞ্জের সঙ্গে জুড়ে দেন। এ সেই শাস্তি, যার ব্যাপারে তোমরা বলেছিলে, সত্যবাদী হলে যার ভয় দেখাচ্ছ তা নিয়ে এসো। সা'দী আরও ধারালোভাবে বলেন, ওই কথা বলে তোমরা নিজেরাই নিজেদের উপর এটা ডেকে এনেছ। ইবন কাসীর ৪৬:২২ আয়াতের আলোচনায় বলেন, শাস্তি কখনো আসবে না ভেবেই তারা তা তাড়াতাড়ি চেয়েছিল। এর তুলনায় তিনি আনেন ৪২:১৮ আয়াত, যেখানে কিয়ামতে অবিশ্বাসীরা তা তাড়াতাড়ি আনতে চায়।"
          },
          {
            "en": "Then the verse names it: rihun fiha 'adhabun alim, a wind in which is a painful punishment. At-Tabari explains that wind restates what came before it, as though the verse said, rather it is a wind with a painful punishment in it. Al-Qurtubi says the wind by which they were punished arose out of the very cloud they had seen, and that Hud left from among them. The welcome and the ruin were the same thing seen twice: first as they hoped it was, then as it was.",
            "bn": "এরপর আয়াত জিনিসটার নাম বলে দেয়: রীহুন ফীহা 'আযাবুন আলীম, এমন বাতাস, যার ভেতরে যন্ত্রণাদায়ক শাস্তি। তাবারী ব্যাখ্যা করেন, 'বাতাস' শব্দটি আগের কথাটিকেই নতুন করে বলছে। যেন আয়াত বলছে, বরং এ এমন বাতাস, যার মধ্যে যন্ত্রণাদায়ক শাস্তি। কুরতুবী বলেন, যে বাতাসে তাদের শাস্তি হয়েছিল, তা উঠেছিল ঠিক সেই মেঘ থেকেই, যা তারা দেখেছিল। আর হূদ (আঃ) তাদের মাঝখান থেকে বেরিয়ে গিয়েছিলেন। যাকে তারা স্বাগত জানাল আর যা তাদের ধ্বংস করল, দুটো একই জিনিস। প্রথমবার দেখা গেল তাদের আশার চেহারায়, পরেরবার আসল চেহারায়।"
          },
          {
            "en": "Of the wind itself the commentators on this verse give only glimpses, since its work is the subject of the next verse. 'Amr ibn Maymun, in at-Tabari, says it began flinging down the tents and bringing a man who was away and throwing him down, and that it would lift a woman's camel-litter until it looked like a locust. Al-Baghawi and al-Qurtubi give the same image of the litter. The fuller account, of what the wind destroyed and what it left standing, belongs to 46:25.",
            "bn": "বাতাসটা নিজে কেমন ছিল, এ আয়াতের তাফসীরে তার কেবল ঝলক মেলে। কারণ বাতাসের কাজ পরের আয়াতের বিষয়। তাবারীর বর্ণনায় আমর ইবন মাইমূন বলেন, বাতাস তাঁবুগুলো ছুড়ে ফেলতে লাগল। যে লোক দূরে ছিল, তাকে উড়িয়ে এনে আছড়ে ফেলল। উটের পিঠের হাওদা শূন্যে তুলে নিত, শেষে সেটাকে পঙ্গপালের মতো দেখাত। বাগাভী ও কুরতুবীও হাওদার এই একই ছবি দেন। বাতাস কী ধ্বংস করল আর কী দাঁড়িয়ে রইল, সেই পূর্ণ বিবরণ ৪৬:২৫ আয়াতের।"
          }
        ]
      },
      {
        "h": {
          "en": "A Face That Changed at Clouds",
          "bn": "মেঘ দেখলে বদলে যাওয়া মুখ"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches to this verse a report from 'A'ishah (RA), citing it from Imam Ahmad and noting that al-Bukhari and Muslim also record it. In al-Bukhari's wording (4828) she said: I never saw the Messenger of Allah ﷺ laughing so fully that I could see his uvula; he used only to smile. And whenever he saw clouds or wind, it could be seen in his face. She said: O Messenger of Allah, when people see clouds they rejoice, hoping there will be rain in them, yet when you see them I see displeasure in your face.",
            "bn": "ইবন কাসীর এ আয়াতের সঙ্গে আয়েশা (রাঃ)-এর একটি বর্ণনা জুড়ে দেন। তিনি তা আনেন ইমাম আহমদ থেকে, আর জানান যে বুখারী ও মুসলিমও এটি বর্ণনা করেছেন। বুখারীর ভাষায় (৪৮২৮) তিনি বলেন: আমি কখনো রাসূলুল্লাহ ﷺ-কে এমনভাবে হাসতে দেখিনি যে তাঁর আলজিভ দেখা যায়। তিনি শুধু মুচকি হাসতেন। আর যখনই তিনি মেঘ বা বাতাস দেখতেন, তাঁর চেহারায় তা ফুটে উঠত। আয়েশা (রাঃ) বললেন: হে আল্লাহর রাসূল, লোকেরা মেঘ দেখলে খুশি হয়, এই আশায় যে তাতে বৃষ্টি আছে। অথচ আমি দেখি, আপনি মেঘ দেখলে আপনার চেহারায় অপছন্দের ছাপ পড়ে।"
          },
          {
            "en": "He said: O 'A'ishah, what assures me that there is no punishment in it? A people were punished with the wind, and a people saw the punishment and said, This is a cloud that will rain on us. The report is in al-Bukhari's Sahih, and Muslim records the same exchange from 'A'ishah (899). The Prophet ﷺ did not take the sight of a cloud as a promise. He remembered this verse, and the memory kept his hope in Allah's mercy from hardening into the presumption that a cloud could only mean good.",
            "bn": "তিনি বললেন: হে আয়েশা, এর ভেতরে যে শাস্তি নেই, তার নিশ্চয়তা আমাকে কে দেবে? এক জাতিকে বাতাস দিয়ে শাস্তি দেওয়া হয়েছিল। আর এক জাতি শাস্তি দেখে বলেছিল, এ তো মেঘ, আমাদের বৃষ্টি দেবে। বর্ণনাটি বুখারীর সহীহ গ্রন্থে আছে, আর মুসলিমও আয়েশা (রাঃ) থেকে একই কথোপকথন বর্ণনা করেছেন (৮৯৯)। নবী ﷺ মেঘ দেখাকেই প্রতিশ্রুতি ধরে নেননি। এ আয়াত তাঁর মনে ছিল। আল্লাহর রহমতের আশা তাঁর ছিল ঠিকই, কিন্তু সেই স্মৃতি আশাকে এমন নিশ্চিন্ততায় গড়াতে দেয়নি যে মেঘ মানেই কেবল কল্যাণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading Our Own Weather",
          "bn": "নিজের আকাশ পড়া"
        },
        "p": [
          {
            "en": "This needs saying plainly. 'Ad are a people the Qur'an describes as destroyed, and this verse speaks only of what it names: their dare, their reading of a cloud, and the punishment inside it. It licenses nothing against any living person or community. It names no present-day people as their heirs, and it gives no reader the right to point at a storm, a flood or a drought that strikes others and pronounce it their punishment. Hud (AS) himself said, in 46:23, that the knowledge is with Allah.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। 'আদ এমন এক জাতি, কুরআন যাদের ধ্বংসপ্রাপ্ত বলে বর্ণনা করে। এ আয়াত কেবল তা-ই বর্ণনা করে, যা পাঠে আছে: তাদের চ্যালেঞ্জ, মেঘ নিয়ে তাদের ভুল পাঠ, আর তার ভেতরের শাস্তি। আজ বেঁচে থাকা কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার ছাড়পত্র এ আয়াত দেয় না। আজকের কোনো জাতিকে এ আয়াত তাদের উত্তরসূরি বলে চিহ্নিত করে না। অন্যদের উপর আসা ঝড়, বন্যা বা খরার দিকে আঙুল তুলে সেটাকে তাদের শাস্তি বলে ঘোষণা করার অধিকারও কোনো পাঠককে দেয় না। হূদ (আঃ) নিজেই ৪৬:২৩ আয়াতে বলেছিলেন, এর জ্ঞান আল্লাহর কাছে।"
          },
          {
            "en": "What the verse does give is a mirror. The people of 'Ad knew their valleys and where rain came from, and the cloud came from exactly there. Their error lay further back than the cloud. They had already decided the warning was empty, so when something arrived they could read it only as good news. Wanting rain was not the fault; their valleys needed it. The fault was a reading of events that had quietly ruled out Allah's warning before anything had happened.",
            "bn": "তবে আয়াতটি আমাদের সামনে একটা আয়না ধরে। 'আদ জাতি নিজেদের উপত্যকা চিনত, জানত বৃষ্টি কোন দিক থেকে আসে, আর মেঘও এসেছিল ঠিক সেদিক থেকেই। তাদের ভুলের শুরু মেঘের অনেক আগে। সতর্কবাণী যে ফাঁকা, এ সিদ্ধান্ত তারা আগেই নিয়ে রেখেছিল। তাই কিছু এলে তারা সেটাকে কেবল সুসংবাদ হিসেবেই পড়তে পারত। বৃষ্টি চাওয়া দোষের ছিল না, তাদের উপত্যকার তা দরকারও ছিল। দোষ ছিল ঘটনা বোঝার সেই ধরনে, যা কিছু ঘটার আগেই আল্লাহর সতর্কবাণীকে চুপচাপ হিসাব থেকে বাদ দিয়ে রেখেছিল।"
          },
          {
            "en": "For a reader today the verse turns into a few plain habits. Meet ease and good fortune with gratitude rather than the assumption that they prove Allah is pleased. Meet a warning, from the Qur'an or from a sincere person, with seriousness rather than a dare to prove itself. Never ask for proof in the form of punishment. And when the sky darkens, in weather or in life, remember what the Prophet ﷺ remembered: that a people once saw punishment coming and called it rain.",
            "bn": "আজকের পাঠকের জন্য আয়াতটি কয়েকটি সহজ অভ্যাসে রূপ নেয়। আরাম আর সৌভাগ্য এলে শুকরিয়া আদায় করুন, এটাকে আল্লাহর সন্তুষ্টির প্রমাণ ধরে নেবেন না। কুরআন থেকে হোক বা কোনো আন্তরিক মানুষের মুখ থেকে, সতর্কবাণী এলে গুরুত্ব দিন, প্রমাণ দেখানোর চ্যালেঞ্জ ছুড়বেন না। শাস্তির রূপে প্রমাণ কখনো চাইবেন না। আর আকাশ অন্ধকার হলে, আবহাওয়ায় হোক বা জীবনে, নবী ﷺ যা মনে রাখতেন তা মনে রাখুন: এক জাতি শাস্তি আসতে দেখে তাকে বৃষ্টি বলে ডেকেছিল।"
          }
        ]
      }
    ]
  },
  "46:25": {
    "sections": [
      {
        "h": {
          "en": "The Wind at Its Work",
          "bn": "কাজে নেমেছে বাতাস"
        },
        "p": [
          {
            "en": "The previous verse ended on a wind with a painful punishment in it. This verse says what that wind did. Tudammiru kulla shay'in: it destroys every thing. The verb is in the present tense, so the listener meets the ruin while it is still going on, and only then does the past tense arrive, fa-asbahu, and they became. How the cloud was first welcomed is told in the reflection on 46:24, and the cold, the roar and the counted nights in those on 41:16 and 69:7. Here there are only fourteen words: the wind's work, whose command it was, what was left to see, and whom Allah repays.",
            "bn": "আগের আয়াত শেষ হয়েছিল এমন এক বাতাসের কথায়, যার ভেতরে যন্ত্রণাদায়ক শাস্তি। সেই বাতাস কী করল, তা বলে এই আয়াত। তুদাম্মিরু কুল্লা শাইয়িন: তা সবকিছু ধ্বংস করে দেয়। ক্রিয়াটি বর্তমান কালের, তাই ধ্বংস যখন চলছে, শ্রোতা ঠিক তখনই এসে দাঁড়ান। তারপর আসে অতীত কাল, ফা-আসবাহূ: আর তারা হয়ে গেল। মেঘটা প্রথমে কীভাবে দেখা দিল আর কীভাবে তাকে স্বাগত জানানো হলো, সে কথা আছে ৪৬:২৪ আয়াতের আলোচনায়। ঠান্ডা, গর্জন আর গোনা রাতগুলোর কথা আছে ৪১:১৬ ও ৬৯:৭ আয়াতের আলোচনায়। এখানে শব্দ মাত্র চৌদ্দটি। তাতেই বলা হয়ে যায় বাতাসের কাজ, হুকুমটা কার, শেষে কী চোখে পড়ল, আর আল্লাহ কাদের প্রতিফল দেন।"
          },
          {
            "en": "What does the verb mean? At-Tabari gives it two motions: the wind lays every thing waste, and it throws one part of it upon another and so destroys it. Ibn Kathir keeps to the first of these. Al-Qurtubi gives the plain sense, that tadmir is destruction, and damar is the same. The verb returns in the next surah, at 47:10, and there its subject is Allah Himself: Allah destroyed upon them. Here the wind stands as the doer, but only for three words, because the very next phrase names the One it answers to.",
            "bn": "ক্রিয়াটির মানে কী? তাবারী এতে দুটি কাজ দেখান: বাতাস সবকিছু বিধ্বস্ত করে, আর একটাকে আরেকটার উপর ছুড়ে ফেলে শেষ করে দেয়। ইবন কাসীর এর প্রথমটুকুতেই থামেন। কুরতুবী সোজা অর্থটা দেন: তাদমীর মানে ধ্বংস, দামারও তা-ই। পরের সূরাতেই, ৪৭:১০ আয়াতে, ক্রিয়াটি আবার আসে। সেখানে কর্তা স্বয়ং আল্লাহ: আল্লাহ তাদের উপর ধ্বংস নামিয়ে দিয়েছেন। এখানে কাজটা বাতাসের নামে, তবে মাত্র তিনটি শব্দ পর্যন্ত। ঠিক তার পরেই বলা হয়, বাতাস কার হুকুমে চলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Every Thing Stops",
          "bn": "'সবকিছু' কোথায় গিয়ে থামে"
        },
        "p": [
          {
            "en": "Every thing sounds as though it has no edge. Five of the commentaries read here give it one, and not all in the same place. At-Tabari sets it by purpose: every thing means what the wind was sent to destroy, because it did not destroy Hud (AS) and those who had believed in him. Ibn Kathir sets it by place and by nature: every thing in their land, of the kind that is open to ruin. Al-Baghawi sets it by path: what the wind passed over, of the men of 'Ad and their wealth.",
            "bn": "'সবকিছু' শুনলে মনে হয় এর কোনো কিনারা নেই। এখানে পড়া তাফসীরগুলোর মধ্যে পাঁচটি একটা কিনারা টেনে দেয়, তবে সবাই এক জায়গায় নয়। তাবারী সীমা টানেন উদ্দেশ্য দিয়ে: সবকিছু মানে, যা ধ্বংস করতে বাতাসকে পাঠানো হয়েছিল। কারণ তা হূদ (আঃ) আর তাঁর উপর যারা ঈমান এনেছিল, তাদের ধ্বংস করেনি। ইবন কাসীর সীমা টানেন জায়গা আর স্বভাব দিয়ে: তাদের দেশের এমন সবকিছু, যা ধ্বংস হওয়ার মতো। বাগাভী সীমা টানেন পথ দিয়ে: 'আদের মানুষ আর তাদের সম্পদের মধ্যে যা কিছুর উপর দিয়ে বাতাস বয়ে গেছে।"
          },
          {
            "en": "As-Sa'di also speaks of what it passed over, and says why nothing on that path held: the wind's severity and the misfortune it carried. Al-Muyassar joins two of these limits in one line: every thing it passed over, of what it was sent to destroy. The limits do not quarrel. One looks at the errand, one at the land, one at the path. All of them keep the reader from imagining a force let loose upon the world without aim.",
            "bn": "সা'দীও বলেন যা কিছুর উপর দিয়ে তা গেছে তার কথা। সে পথে কিছুই টিকল না কেন, তা-ও বলেন: বাতাসের তীব্রতা আর তার বয়ে আনা অকল্যাণের কারণে। মুয়াসসার দুটি সীমা এক বাক্যে মেলায়: যা কিছুর উপর দিয়ে তা গেছে, আর যা ধ্বংস করতে তাকে পাঠানো হয়েছিল। সীমাগুলোর মধ্যে ঝগড়া নেই। একটা তাকায় দায়িত্বের দিকে, একটা দেশের দিকে, একটা পথের দিকে। লক্ষ্য ছাড়া এক শক্তিকে দুনিয়ার উপর ছেড়ে দেওয়া হয়েছে, পাঠককে এমন ভাবনা থেকে সবগুলোই ফিরিয়ে রাখে।"
          },
          {
            "en": "This makes the verse a small lesson in how the Qur'an uses the word every. Al-Qurtubi reaches for it when he explains 6:101, where every thing means the created world: the wording is general and the meaning particular, he says, just as this wind destroyed every thing and did not destroy the heavens and the earth. The reflections on 6:101, 7:145 and 21:30 all touch this verse for that reason. Another verse about the same wind states its limit aloud, 51:42: it left nothing that it came upon. A word takes its measure from its sentence.",
            "bn": "কুরআন 'সব' শব্দটা কীভাবে ব্যবহার করে, এ আয়াত তার ছোট্ট এক পাঠ। ৬:১০১ আয়াতের ব্যাখ্যায় কুরতুবী এ আয়াতটাকেই টেনে আনেন। সেখানে সবকিছু মানে সৃষ্টিজগৎ। তিনি বলেন, শব্দটা ব্যাপক, অর্থটা নির্দিষ্ট। যেমন এই বাতাস সবকিছু ধ্বংস করেছে, অথচ আসমান-জমিন ধ্বংস করেনি। ৬:১০১, ৭:১৪৫ ও ২১:৩০ আয়াতের আলোচনায় এ আয়াতের কথা এসেছে এ কারণেই। একই বাতাস নিয়ে আরেকটি আয়াত, ৫১:৪২, সীমাটা মুখেই বলে দেয়: যার উপর দিয়ে তা গেছে, তার কিছুই ছাড়েনি। শব্দের মাপ ঠিক হয় তার বাক্য থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wind That Has a Lord",
          "bn": "বাতাসেরও রব আছেন"
        },
        "p": [
          {
            "en": "Bi-amri rabbiha: by the command of its Lord. Ibn Kathir explains the command as leave, by Allah's permission to it in that. Al-Qurtubi says the same, by its Lord's permission, and al-Muyassar writes by the command of its Lord and His will. So the phrase takes back what the first three words might have seemed to hand over. The wind is strong enough to end a people, and yet it is not a power standing by itself. It does what it has been given leave to do.",
            "bn": "বিআমরি রাব্বিহা: তার রবের হুকুমে। ইবন কাসীর হুকুমকে ব্যাখ্যা করেন অনুমতি দিয়ে: এ কাজে বাতাসকে আল্লাহ অনুমতি দিয়েছেন। কুরতুবীও একই কথা বলেন, তার রবের অনুমতিতে। মুয়াসসার লেখে, তার রবের হুকুমে ও তাঁর ইচ্ছায়। প্রথম তিনটি শব্দে মনে হতে পারত ক্ষমতাটা বাতাসের হাতে। এই কথাটুকু তা ফিরিয়ে নেয়। একটা জাতিকে শেষ করে দেওয়ার মতো জোর বাতাসের আছে, তবু সে নিজে নিজে দাঁড়ানো কোনো শক্তি নয়। যেটুকুর অনুমতি পেয়েছে, সেটুকুই করে।"
          },
          {
            "en": "Ibn Kathir then sets 51:42 beside the phrase: it left nothing that it came upon without making it like ar-ramim, which he explains as the thing that is worn out. The reflection on 51:41 follows that word. What this verse adds is one small ending, the -ha of rabbiha, its. The wind has a Lord. A reader may notice who He is in this passage: the same Lord whose messenger had been told, in 46:22, bring us what you promise us. The wind obeyed Him, and the people it was sent to had not.",
            "bn": "এরপর ইবন কাসীর পাশে রাখেন ৫১:৪২ আয়াত: যার উপর দিয়ে তা গেছে, তাকেই রামীমের মতো করে ছেড়েছে। রামীমের অর্থ তিনি বলেন জীর্ণ জিনিস। ৫১:৪১ আয়াতের আলোচনায় শব্দটির কথা আছে। এ আয়াত বাড়তি যা দেয়, তা ছোট্ট একটা অংশ: রাব্বিহা শব্দের শেষের 'হা', মানে 'তার'। বাতাসের একজন রব আছেন। এ অংশে তিনি কে, পাঠক তা খেয়াল করতে পারেন। তাঁরই রাসূলকে ৪৬:২২ আয়াতে বলা হয়েছিল, যার ভয় দেখাচ্ছ তা নিয়ে এসো। বাতাস তাঁর কথা মেনেছে। যাদের কাছে বাতাস গেল, তারা মানেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "No More Than a Ring",
          "bn": "একটা আংটির মাপের বেশি নয়"
        },
        "p": [
          {
            "en": "How much wind was it? At-Tabari relays one report, by a chain that runs through Sa'id ibn Jubayr to Ibn 'Abbas (RA): Allah sent upon 'Ad no more of the wind than the measure of this ring of mine, and he drew off his ring. These are Ibn 'Abbas's words, and at-Tabari passes them on without comment. Ibn Kathir relays, from at-Tabarani, a longer report on the same subject that is raised to the Prophet ﷺ. He gives it no grading here, so it is only mentioned.",
            "bn": "বাতাস ছিল কতটুকু? তাবারী একটি বর্ণনা আনেন, যার সনদ সাঈদ ইবন জুবাইর হয়ে ইবন আব্বাস (রাঃ) পর্যন্ত পৌঁছায়: আল্লাহ 'আদের উপর আমার এই আংটির মাপের বেশি বাতাস পাঠাননি। বলে তিনি নিজের আংটি খুলে নিলেন। কথাটা ইবন আব্বাসের নিজের, আর তাবারী কোনো মন্তব্য ছাড়াই তা পৌঁছে দেন। একই বিষয়ে তাবারানী থেকে আরও লম্বা এক বর্ণনা আনেন ইবন কাসীর, যা নবী ﷺ পর্যন্ত পৌঁছানো। এখানে তিনি তার কোনো মান বলেননি। তাই শুধু উল্লেখ করা হলো।"
          },
          {
            "en": "Two more accounts stand in the commentaries, and they are passed on here only as accounts. Al-Qurtubi quotes Ibn Ishaq that Hud (AS) and the believers with him withdrew into an enclosure, where nothing of the wind reached them but what was soft on their clothes and pleasant to them. Al-Baghawi tells, naming no source for it, that the people went into their houses and shut their doors, and the wind tore the doors away. The verse mentions neither enclosure nor door. The rescue itself is in the Qur'an, at 11:58: Hud and those who believed with him were saved by a mercy from Allah.",
            "bn": "তাফসীরে আরও দুটি বিবরণ আছে, এখানে সেগুলো শুধু বিবরণ হিসেবেই বলা হচ্ছে। কুরতুবী ইবন ইসহাকের কথা আনেন: হূদ (আঃ) আর তাঁর সঙ্গের মুমিনরা একটা ঘেরা জায়গায় সরে গিয়েছিলেন। সেখানে বাতাসের যেটুকু পৌঁছাত, তা ছিল কাপড়ে কোমল আর মনে আরামের। বাগাভী কোনো সূত্রের নাম না নিয়ে বলেন, লোকেরা ঘরে ঢুকে দরজা বন্ধ করেছিল, আর বাতাস সে দরজা উপড়ে ফেলেছিল। আয়াতে ঘেরা জায়গার কথাও নেই, দরজার কথাও নেই। তবে উদ্ধারের কথাটা কুরআনেই আছে, ১১:৫৮ আয়াতে: হূদ আর তাঁর সঙ্গে যারা ঈমান এনেছিল, আল্লাহর রহমতে তারা রক্ষা পেয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Is Seen, or You See",
          "bn": "'দেখা যায়', নাকি 'আপনি দেখেন'"
        },
        "p": [
          {
            "en": "Then the storm is over, and the verse looks at what is left: fa-asbahu la yura illa masakinuhum, and they became such that nothing was seen but their dwellings. That, al-Baghawi says, is how 'Asim, Hamza and Ya'qub recited it, with yura, is seen. The others recited la tara illa masakinahum, you do not see anything but their dwellings. At-Tabari, al-Qurtubi and al-Baghawi each spell out who is being addressed in that second recitation: you, O Muhammad, would see nothing but their dwellings.",
            "bn": "ঝড় থেমে গেছে। আয়াত এবার তাকায়, কী পড়ে রইল: ফা-আসবাহূ লা ইউরা ইল্লা মাসাকিনুহুম, তাদের এমন দশা হলো যে বসতি ছাড়া আর কিছু দেখা যায় না। বাগাভী বলেন, এভাবে পড়েছেন আসিম, হামযা ও ইয়াকুব, ইউরা দিয়ে, মানে 'দেখা যায়'। বাকিরা পড়েছেন লা তারা ইল্লা মাসাকিনাহুম: আপনি তাদের বসতি ছাড়া আর কিছু দেখেন না। দ্বিতীয় কিরাআতে কথাটা কাকে বলা হচ্ছে, তাবারী, কুরতুবী ও বাগাভী তিনজনই তা খুলে বলেন: হে মুহাম্মাদ, আপনি তাদের বসতি ছাড়া আর কিছু দেখতেন না।"
          },
          {
            "en": "At-Tabari gives the first to most reciters of Kufa and the second to most of Madinah and Basra, and says that whichever of the two a reciter follows, he is correct. Al-Qurtubi notes that Abu 'Ubayd and Abu Hatim chose the first. He also passes on two explanations that draw the pair together: al-Kisa'i's, that no thing is seen but their dwellings, and Sibawayh's, that you do not see their persons, only their dwellings. The first recitation reports an emptied view. The second stands the Prophet ﷺ before it, as at-Tabari has him stand at 69:7, where the people lie fallen.",
            "bn": "তাবারীর মতে প্রথমটি কুফার বেশির ভাগ কারীর পাঠ, দ্বিতীয়টি মদীনা ও বসরার বেশির ভাগ কারীর। তিনি বলেন, দুটির যেটাই কেউ পড়ুক, সে ঠিক পড়েছে। কুরতুবী জানান, আবু উবাইদ ও আবু হাতিম বেছে নিয়েছেন প্রথমটি। দুটিকে কাছাকাছি আনে এমন দুটি ব্যাখ্যাও তিনি তুলে ধরেন। কিসাঈ বলেন, তাদের বসতি ছাড়া কোনো কিছুই দেখা যায় না। সীবাওয়াইহ বলেন, আপনি তাদের মানুষগুলোকে দেখেন না, দেখেন শুধু বসতি। প্রথম কিরাআত খালি হয়ে যাওয়া দৃশ্যের খবর দেয়। দ্বিতীয়টি নবী ﷺ-কে সেই দৃশ্যের সামনে দাঁড় করায়, যেমন ৬৯:৭ আয়াতে, তাবারীর ব্যাখ্যায়, তাঁকেই বলা হয় লুটিয়ে পড়া মানুষগুলোর কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Walls Without Anyone Inside",
          "bn": "দেয়াল আছে, মানুষ নেই"
        },
        "p": [
          {
            "en": "Why should the houses be all there was to see? Ibn Kathir answers from the people: they had perished to the last of them, and nothing of them remained. Al-Baghawi widens it: the inhabitants and the livestock were gone with the wind, and none was left but Hud (AS) and those who believed with him. As-Sa'di counts three losses, their livestock, their wealth and their lives. At-Tabari writes that nothing was seen in their land but the dwellings they used to dwell in. The words used to carry the whole change.",
            "bn": "দেখার মতো শুধু ঘরগুলোই রইল কেন? ইবন কাসীর উত্তর দেন মানুষের দিক থেকে: তারা শেষ জন পর্যন্ত ধ্বংস হয়ে গিয়েছিল, তাদের কিছুই আর বাকি ছিল না। বাগাভী কথাটা আরও ছড়িয়ে দেন: বাসিন্দা আর গবাদি পশু বাতাসে শেষ হয়ে গিয়েছিল, রয়ে গিয়েছিলেন কেবল হূদ (আঃ) আর তাঁর সঙ্গে যারা ঈমান এনেছিল। সা'দী গোনেন তিনটি ক্ষতি: তাদের পশু, তাদের সম্পদ, তাদের প্রাণ। তাবারী লেখেন, তাদের দেশে দেখা যাচ্ছিল না কিছুই, শুধু সেই ঘরগুলো ছাড়া যেখানে তারা থাকত। পুরো বদলটা ধরা আছে ওই 'থাকত' শব্দে।"
          },
          {
            "en": "Al-Farra', quoted by al-Qurtubi, gives another answer: the people were not seen because they were under the sand, and their dwellings were seen because they were still standing. Ibn Kathir's words speak of a people gone, al-Farra''s of a people covered, and the two are left side by side here. Ma'arif al-Qur'an, on 46:21 to 46:28 together, says the empty homes remained as a sign for those who might learn a lesson. The Qur'an itself points that way in 29:38, naming 'Ad and Thamud: it has become clear to you from their dwellings.",
            "bn": "কুরতুবী ফাররার আরেকটি উত্তর তুলে ধরেন: মানুষ দেখা যাচ্ছিল না, কারণ তারা ছিল বালুর নিচে। ঘর দেখা যাচ্ছিল, কারণ সেগুলো তখনো দাঁড়িয়ে। ইবন কাসীরের কথায় মানুষগুলো নিশ্চিহ্ন, ফাররার কথায় তারা চাপা পড়া। দুটি কথাই এখানে পাশাপাশি রাখা হলো। মাআরিফুল কুরআন ৪৬:২১ থেকে ৪৬:২৮ পর্যন্ত অংশের আলোচনায় বলে, খালি ঘরগুলো রয়ে গিয়েছিল নিদর্শন হয়ে, যাতে কেউ চাইলে শিক্ষা নিতে পারে। কুরআনও ২৯:৩৮ আয়াতে 'আদ ও সামূদের নাম নিয়ে সেদিকেই চোখ ফেরায়: তাদের বসতি থেকেই তোমাদের কাছে তা স্পষ্ট হয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Thus, and for Whom",
          "bn": "'এভাবেই', তবে কাদের জন্য"
        },
        "p": [
          {
            "en": "Kadhalika najzi al-qawma al-mujrimin: thus We recompense the criminal people. Thus points back at what has just been told, and the commentators say where the likeness lies. At-Tabari: as We repaid 'Ad for their disbelief in Allah with a punishment in this nearer life, so We repay those who disbelieve in Allah, when they persist in their error and transgress against their Lord. Ibn Kathir: this is Our ruling on whoever denies Our messengers and goes against Our command.",
            "bn": "কাযালিকা নাজযিল কাওমাল মুজরিমীন: অপরাধী জাতিকে আমি এভাবেই প্রতিফল দিই। 'এভাবেই' ইশারা করে এইমাত্র বলা কথার দিকে। মিলটা কোথায়, তাফসীরকারেরা তা বলেন। তাবারীর ব্যাখ্যা: আল্লাহর সঙ্গে কুফরির কারণে 'আদকে যেমন এই দুনিয়াতেই শাস্তি দিয়ে প্রতিফল দিয়েছি, তেমনি প্রতিফল দিই তাদের, যারা আল্লাহকে অস্বীকার করে, যখন তারা ভ্রষ্টতায় গোঁ ধরে থাকে আর রবের বিরুদ্ধে সীমা ছাড়ায়। ইবন কাসীরের ব্যাখ্যা: যে আমার রাসূলদের অস্বীকার করে আর আমার হুকুম অমান্য করে, তার ব্যাপারে এটাই আমার ফয়সালা।"
          },
          {
            "en": "As-Sa'di and al-Muyassar give the cause in a phrase: because of their crime and their wrongdoing, says the first, and because of their crime and their tyranny, says the second. Al-Qurtubi says it is the idolaters who are punished with the like of this. None of them makes it a matter of who 'Ad were by descent. The closing words do not even repeat the name 'Ad; they name what was done. And He who repays is the speaker of the verse, We. The recompense is Allah's to give, and nobody else is handed a share in it.",
            "bn": "সা'দী ও মুয়াসসার কারণটা এক কথায় বলেন। প্রথমজনের ভাষায়, তাদের অপরাধ আর জুলুমের কারণে। দ্বিতীয়টির ভাষায়, তাদের অপরাধ আর সীমালঙ্ঘনের কারণে। কুরতুবী বলেন, এমন শাস্তি দেওয়া হয় মুশরিকদের। 'আদ বংশে কারা ছিল, সেটাকে কেউই কারণ বানাননি। আয়াতের শেষ কথায় 'আদের নামটাও আর আসে না, আসে তারা যা করেছিল তার কথা। আর প্রতিফল যিনি দেন, তিনি এ আয়াতের বক্তা নিজে: 'আমি'। প্রতিফল দেওয়া আল্লাহর কাজ, এতে আর কারও হাতে কোনো ভাগ তুলে দেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "He Would Stop His Work",
          "bn": "হাতের কাজ থামিয়ে দিতেন তিনি"
        },
        "p": [
          {
            "en": "Among the reports Ibn Kathir sets beside this passage is one from 'A'ishah (RA), which he takes from Imam Ahmad. Abu Dawud records it as well (5099), and gives no grading of his own, so only its gist is given here. When a cloud began to form in the sky, the Prophet ﷺ would leave what he was doing, even if he was in prayer, and ask Allah for refuge from its evil. If it rained, he would ask that the rain bring good.",
            "bn": "এ অংশের পাশে ইবন কাসীর যেসব বর্ণনা রাখেন, তার একটি আয়িশা (রাঃ) থেকে, যা তিনি নিয়েছেন ইমাম আহমাদের সূত্রে। আবু দাউদও এটি বর্ণনা করেছেন (৫০৯৯), তবে নিজে কোনো মান বলেননি। তাই এখানে শুধু সারকথাটুকু বলা হলো। আকাশে মেঘ জমতে শুরু করলে নবী ﷺ হাতের কাজ ছেড়ে দিতেন, নামাযে থাকলেও, আর তার অনিষ্ট থেকে আল্লাহর আশ্রয় চাইতেন। বৃষ্টি নামলে চাইতেন, তা যেন কল্যাণ নিয়ে আসে।"
          },
          {
            "en": "The report is about his habit; it does not explain the words of this verse. His ﷺ own answer about a people punished by wind is quoted in the reflection on 46:24, and the short prayer for rain has its place at 6:99. What stands out is the order of things. A cloud forms, he leaves his work, he asks for refuge. Rain falls, and he asks that it do good. He knew from the Qur'an what a wind had once carried, and what he did with that knowledge was to turn to Allah about the cloud over his own head.",
            "bn": "বর্ণনাটি তাঁর অভ্যাসের কথা বলে, এ আয়াতের শব্দের ব্যাখ্যা দেয় না। বাতাসে শাস্তি পাওয়া এক জাতিকে নিয়ে নবী ﷺ নিজে যা বলেছিলেন, তা উদ্ধৃত আছে ৪৬:২৪ আয়াতের আলোচনায়। বৃষ্টির ছোট্ট দোয়াটির কথা আছে ৬:৯৯ আয়াতের আলোচনায়। এখানে চোখে পড়ে কাজের ধারাটা। মেঘ জমে, তিনি কাজ ছাড়েন, আশ্রয় চান। বৃষ্টি নামে, তিনি চান তা যেন উপকার করে। একদিন এক বাতাস কী বয়ে এনেছিল, কুরআন থেকে তিনি তা জানতেন। সে জানা নিয়ে তিনি যা করতেন তা হলো, নিজের মাথার উপরের মেঘটার জন্য আল্লাহর দিকে ফিরতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Owed Help, Not a Verdict",
          "bn": "পাওনা সাহায্য, রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes the end of 'Ad, a people of the past, and it licenses nothing against any living person or community. No storm, flood or disaster of today is explained by it, and nobody caught in such a thing may be called guilty on the strength of it. We know why this wind was sent only because Allah has told us. Where He has not told us, we do not know. People who have lost their homes are owed help and prayer, not a verdict.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি অতীতের এক জাতি 'আদের পরিণতির বর্ণনা দেয়। আজ বেঁচে থাকা কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার ছাড়পত্র দেয় না। আজকের কোনো ঝড়, বন্যা বা দুর্যোগের ব্যাখ্যা এ আয়াতে নেই, আর এর জোরে দুর্যোগে পড়া কাউকে অপরাধী বলা যায় না। এই বাতাস কেন পাঠানো হয়েছিল আমরা জানি শুধু এ জন্য যে আল্লাহ তা জানিয়েছেন। যেখানে তিনি জানাননি, সেখানে আমরা জানি না। যারা ঘর হারিয়েছে, তাদের পাওনা সাহায্য আর দোয়া, রায় নয়।"
          },
          {
            "en": "What the verse leaves each reader is nearer home. Nothing in it blames the houses; the crime, in the commentators' words, was disbelief held on to and commands defied. But the houses are what remained, and they could say nothing for the people who had lived in them. A wall can outlast its owner and be no use to him. The wind, for its part, did what its Lord commanded. The question left for me is quiet: while I am still here to be found at home, what has He commanded me that I have not yet done?",
            "bn": "প্রত্যেক পাঠকের জন্য আয়াতটি যা রেখে যায়, তা আরও কাছের। এতে ঘরবাড়ির কোনো দোষ ধরা হয়নি। তাফসীরকারদের কথায় অপরাধ ছিল কুফরিতে গোঁ ধরে থাকা আর হুকুম অমান্য করা। তবু রয়ে গেল ঘরগুলোই, আর সেখানে যারা থাকত তাদের হয়ে সেগুলো কিছুই বলতে পারল না। দেয়াল মালিকের চেয়ে বেশি দিন টিকতে পারে, তাতে মালিকের কোনো লাভ হয় না। বাতাস কিন্তু তার রবের হুকুম পালন করেছে। আমার জন্য প্রশ্নটা তাই নীরব: আমি তো এখনো ঘরেই আছি, তাঁর কোন হুকুমটা আমার এখনো পালন করা হয়নি?"
          }
        ]
      }
    ]
  },
  "46:26": {
    "sections": [
      {
        "h": {
          "en": "From Empty Houses to Makkah",
          "bn": "খালি ঘর থেকে মক্কার দিকে"
        },
        "p": [
          {
            "en": "Wa-laqad makkannahum fima in makkannakum fihi: and We had certainly established them in what We have not established you. The verse follows straight on from 46:25, where the wind destroyed everything by its Lord's command and nothing of 'Ad could be seen but their dwellings. Now the speech turns. The them is 'Ad, and the you is a new audience. At-Tabari opens his comment by naming both: Allah is speaking here to the disbelievers of Quraysh, and the them are 'Ad, whom He destroyed for their disbelief.",
            "bn": "ওয়া লাকাদ মাক্কান্নাহুম ফীমা ইন মাক্কান্নাকুম ফীহি: আর আমি তাদের এমন কিছুতে প্রতিষ্ঠিত করেছিলাম, যাতে তোমাদের প্রতিষ্ঠিত করিনি। আয়াতটি আসে ৪৬:২৫-এর ঠিক পরে। সেখানে ঝড় রবের হুকুমে সবকিছু ধ্বংস করে দিয়েছিল, 'আদের বসতি ছাড়া আর কিছুই চোখে পড়ছিল না। এবার কথার মোড় ঘোরে। 'তাদের' মানে 'আদ, আর 'তোমাদের' মানে নতুন এক শ্রোতাদল। তাবারী ব্যাখ্যার শুরুতেই দুই পক্ষের নাম বলে দেন। আল্লাহ এখানে কথা বলছেন কুরাইশের কাফিরদের সঙ্গে, আর 'তাদের' হলো 'আদ, যাদের তিনি কুফরির কারণে ধ্বংস করেছেন।"
          },
          {
            "en": "Al-Muyassar names the same two parties: 'Ad, and the company of the disbelievers of Quraysh. Ma'arif al-Qur'an reads the passage from 46:21 to 46:28 as one unit, calls its mention of 'Ad a brief reference, and says that in this verse the disbelievers of Makkah are reminded that those nations were far more powerful and better established than they were, and that their power and strength were of no use against Allah's punishment. The story itself is not retold here; this verse is the story turned round to face its listeners.",
            "bn": "মুয়াসসারও একই দুই পক্ষের নাম নেয়: 'আদ, আর কুরাইশের কাফির সমাজ। মাআরিফুল কুরআন ৪৬:২১ থেকে ৪৬:২৮ পর্যন্ত অংশটিকে একসঙ্গে পড়ে। তার মতে এখানে 'আদের কথা এসেছে সংক্ষিপ্ত ইঙ্গিত হিসেবে। এ আয়াতে মক্কার কাফিরদের মনে করিয়ে দেওয়া হচ্ছে, ওই জাতিগুলো তাদের চেয়ে অনেক বেশি শক্তিশালী আর অনেক মজবুতভাবে প্রতিষ্ঠিত ছিল। তবু আল্লাহর শাস্তির সামনে সেই শক্তি কোনো কাজে আসেনি। কাহিনিটা এখানে নতুন করে বলা হয় না। এ আয়াত বরং সেই কাহিনিকেই ঘুরিয়ে শ্রোতার মুখোমুখি দাঁড় করায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Letters, Three Readings",
          "bn": "দুই হরফ, তিন রকম পাঠ"
        },
        "p": [
          {
            "en": "The difficulty sits in two letters: in, inside fima in makkannakum. Al-Qurtubi sets out three ways of reading it. On the first, which both he and al-Baghawi give from al-Mubarrad, the ma in fima means that which and the in means not, so the clause runs: We established them in that in which We did not establish you. This is how the English rendering printed with the verse takes it, and it ranks 'Ad above the Makkans: they had been given more.",
            "bn": "সমস্যাটা দুই হরফের একটি শব্দে: ফীমা ইন মাক্কান্নাকুম-এর 'ইন'। কুরতুবী একে পড়ার তিনটি পথ সাজিয়ে দেখান। প্রথমটি তিনি আর বাগাভী দুজনেই মুবাররাদের নামে আনেন। এ পাঠে ফীমা-র 'মা' মানে 'যা', আর 'ইন' মানে 'না'। তখন অর্থ দাঁড়ায়: যাতে তোমাদের প্রতিষ্ঠা দিইনি, তাতে তাদের প্রতিষ্ঠা দিয়েছিলাম। আয়াতের সঙ্গে ছাপা ইংরেজি অনুবাদও এভাবেই নিয়েছে, আর এ পাঠে 'আদ মক্কাবাসীর চেয়ে এক ধাপ উপরে। তারা বেশি পেয়েছিল।"
          },
          {
            "en": "A second reading, which al-Qurtubi attributes to al-Qutabi, treats in as an extra particle that adds nothing to the sense, so the clause says: We established them in what We established you in. Al-Qurtubi supports it with a line of verse recited by al-Akhfash, and a second line from another poet, in each of which in follows ma without negating anything. On this reading 'Ad and the Makkans were given the same kind of footing, and the comparison is one of likeness rather than rank.",
            "bn": "দ্বিতীয় পাঠটি কুরতুবী কুতাবীর নামে আনেন। এখানে 'ইন' বাড়তি শব্দ, অর্থে কিছু যোগ করে না। তখন বাক্যের মানে: তোমাদের যাতে প্রতিষ্ঠা দিয়েছি, তাদেরও তাতেই প্রতিষ্ঠা দিয়েছিলাম। এর সমর্থনে কুরতুবী আখফাশের আবৃত্তি করা একটি কবিতার চরণ আনেন, সঙ্গে আরেক কবির আরেকটি চরণ। দুটোতেই 'মা'-র পরে 'ইন' এসেছে, কিন্তু কোনো কিছু নাকচ করেনি। এ পাঠে 'আদ আর মক্কাবাসী একই ধরনের অবস্থান পেয়েছিল। তুলনাটা তখন কে উপরে কে নিচে তা নিয়ে নয়, দুই পক্ষের মিল নিয়ে।"
          },
          {
            "en": "The third reading, which al-Qurtubi introduces only with it is said, makes in conditional, with its answer left unspoken: We established them in that which, had We established you in it, your transgression would have been greater and your obstinacy harsher. The sentence ends there, and al-Qurtubi says the next clause makes a fresh start. He sets the three readings side by side and does not say which he prefers, so the difference is left here as he leaves it.",
            "bn": "তৃতীয় পাঠটি কুরতুবী আনেন শুধু 'বলা হয়' বলে, কারও নাম ছাড়া। এতে 'ইন' শর্তবাচক, আর শর্তের জবাব উহ্য। অর্থ দাঁড়ায়: তাদের এমন কিছুতে প্রতিষ্ঠা দিয়েছিলাম, যা তোমাদের দিলে তোমাদের সীমালঙ্ঘন আরও বেড়ে যেত, জেদ আরও কঠিন হতো। বাক্য সেখানেই শেষ। কুরতুবী বলেন, পরের অংশ থেকে নতুন কথা শুরু। তিনটি পাঠ তিনি পাশাপাশি রাখেন, কোনটি তাঁর পছন্দ তা বলেন না। তাই মতভেদটা এখানেও সেভাবেই রইল, যেভাবে তিনি রেখে গেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "More Than Makkah Was Given",
          "bn": "মক্কার চেয়ে বেশি পাওয়া"
        },
        "p": [
          {
            "en": "Most of the commentators fetched for this verse take the negative. At-Tabari glosses the clause as in what We did not establish you in, of this world, and supports it with two early reports. From Ibn 'Abbas, in a chain that reaches him through 'Ali, he relays a short gloss: We did not establish you. From Qatada he relays: He informed you that He gave the people what He did not give you. At-Tabari adds that the people of interpretation said much the same as he did.",
            "bn": "এ আয়াতের যেসব তাফসীর দেখা হয়েছে, তার বেশির ভাগই 'না' অর্থটি নেয়। তাবারী বাক্যটির ব্যাখ্যা দেন এভাবে: দুনিয়ার যেসব জিনিসে তোমাদের প্রতিষ্ঠা দিইনি, তাতে। এর পক্ষে তিনি দুটি প্রাচীন বর্ণনা আনেন। আলীর সূত্রে ইবন আব্বাস (রাঃ) থেকে একটি ছোট ব্যাখ্যা: তোমাদের প্রতিষ্ঠা দিইনি। কাতাদা থেকে: তিনি তোমাদের জানিয়ে দিলেন, ওই জাতিকে তিনি এমন কিছু দিয়েছিলেন যা তোমাদের দেননি। তাবারী যোগ করেন, ব্যাখ্যাকারেরা মোটামুটি তাঁর কথার মতোই বলেছেন।"
          },
          {
            "en": "Ibn Kathir reads it the same way and widens the subject to the past nations: We established them in this world with wealth and children, and gave them of it what We have not given you the like of, nor anything near it. Al-Baghawi and al-Muyassar also read the negative. As-Sa'di's wording runs differently. He glosses the clause as We established 'Ad as We established you, then warns the listeners not to think that what they were given is theirs alone or will ward off anything of Allah's punishment, since others were greater than them in establishment.",
            "bn": "ইবন কাসীরও একইভাবে পড়েন, তবে বিষয়টা ছড়িয়ে দেন অতীতের সব জাতির উপর: দুনিয়াতে আমি তাদের ধনসম্পদ আর সন্তানসন্ততিতে প্রতিষ্ঠা দিয়েছিলাম, এমন পরিমাণে দিয়েছিলাম যার মতো তো দূরের কথা, তার কাছাকাছিও তোমাদের দিইনি। বাগাভী আর মুয়াসসারও 'না' অর্থ নেন। সা'দীর ভাষা অবশ্য অন্যদিকে যায়। তিনি ব্যাখ্যা করেন: তোমাদের যেমন প্রতিষ্ঠা দিয়েছি, 'আদকেও তেমন দিয়েছিলাম। তারপর শ্রোতাদের সাবধান করেন, তোমরা যা পেয়েছ তা শুধু তোমাদের জন্য, কিংবা তা আল্লাহর শাস্তি থেকে কিছু ঠেকাবে, এমন ভেবো না। কারণ প্রতিষ্ঠায় অন্যরা তোমাদের চেয়ে বড় ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Strength, Wealth and Long Years",
          "bn": "শক্তি, সম্পদ আর দীর্ঘ আয়ু"
        },
        "p": [
          {
            "en": "What did the establishment consist of? The verse leaves it unlisted, and the commentators fill it in from different angles. At-Tabari names abundance of wealth, breadth of body and strength of frame. Al-Baghawi names strength of body, length of life and much wealth. Ibn Kathir names wealth and children. Al-Muyassar speaks more generally: Allah made easy for 'Ad the means of establishment in this world. The lists overlap more than they compete, and together they describe the things a people tends to count on as its security.",
            "bn": "প্রতিষ্ঠাটা আসলে কী ছিল? আয়াত তার তালিকা দেয় না, তাফসীরকারেরা নানা দিক থেকে তা পূরণ করেন। তাবারীর তালিকায় আছে প্রচুর ধনসম্পদ, বিশাল দেহ আর মজবুত গড়ন। বাগাভীর তালিকায় দেহের শক্তি, দীর্ঘ আয়ু আর অঢেল সম্পদ। ইবন কাসীর বলেন ধনসম্পদ আর সন্তানসন্ততির কথা। মুয়াসসার কথাটা আরও সাধারণভাবে বলে: দুনিয়াতে প্রতিষ্ঠার সব উপকরণ আল্লাহ 'আদের জন্য সহজ করে দিয়েছিলেন। তালিকাগুলো একে অন্যের বিরোধী নয়, বরং অনেকটাই মিলে যায়। সব মিলিয়ে এগুলো সেই জিনিস, যাকে একটা জাতি নিজের নিরাপত্তা বলে ধরে নেয়।"
          },
          {
            "en": "As-Sa'di frames it as blessing. Allah, he says, had poured great favours upon them, and they neither thanked Him nor remembered Him. He explains the establishment as being settled in the land, taking of its good things and enjoying its pleasures, and being given a lifespan in which whoever would take heed could take heed and the rightly guided could take admonition. That wording echoes 35:37, where those in the Fire are asked whether they were not given life long enough for this. Their wealth, children and troops, he adds, availed them nothing against Allah.",
            "bn": "সা'দী বিষয়টিকে দেখেন নিয়ামত হিসেবে। তিনি বলেন, আল্লাহ তাদের উপর বড় বড় নিয়ামত ঢেলে দিয়েছিলেন, অথচ তারা তাঁর শোকরও করেনি, তাঁকে স্মরণও করেনি। তাঁর ব্যাখ্যায় প্রতিষ্ঠা মানে জমিনে থিতু হওয়া, তার ভালো জিনিস ভোগ করা, তার আনন্দ উপভোগ করা। আর এতটা আয়ু পাওয়া, যাতে উপদেশ নিতে চাইলে যে কেউ নিতে পারে, হেদায়াতপ্রাপ্ত ব্যক্তি শিক্ষা নিতে পারে। এ ভাষা ৩৫:৩৭ আয়াতের প্রতিধ্বনি। সেখানে জাহান্নামবাসীদের জিজ্ঞেস করা হয়, এর জন্য যথেষ্ট আয়ু কি তোমাদের দেওয়া হয়নি? সা'দী যোগ করেন, তাদের সম্পদ, সন্তান আর সৈন্যবাহিনী আল্লাহর মোকাবিলায় তাদের কোনো কাজে আসেনি।"
          },
          {
            "en": "His phrase about the land's good things sits close to 46:20, a few verses earlier, where those brought before the Fire are told they used up their good things in their worldly life; that verse has its own reflection. Here the point is narrower. The gifts were real, and on as-Sa'di's reading they came with time enough to reflect. What he says was missing is thanks and remembrance, not the gifts themselves.",
            "bn": "জমিনের ভালো জিনিস নিয়ে সা'দীর কথাটা কয়েক আয়াত আগের ৪৬:২০-এর খুব কাছাকাছি। সেখানে জাহান্নামের সামনে হাজির করা লোকদের বলা হয়, তোমরা দুনিয়ার জীবনেই নিজেদের ভালো জিনিসগুলো শেষ করে ফেলেছ। সে আয়াতের আলোচনা আলাদা। এখানে কথাটা আরও সরু। নিয়ামতগুলো সত্যিই ছিল, আর সা'দীর পাঠে সেগুলোর সঙ্গে ভেবে দেখার মতো সময়ও দেওয়া হয়েছিল। তাঁর কথায় যা অনুপস্থিত ছিল তা নিয়ামত নয়, শোকর আর আল্লাহর স্মরণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Lacking in Their Senses",
          "bn": "ইন্দ্রিয়ে কোনো কমতি ছিল না"
        },
        "p": [
          {
            "en": "Wa-ja'alna lahum sam'an wa-absaran wa-af'idatan: and We made for them hearing, sight and hearts. At-Tabari gives each its purpose. Hearing was for listening to the admonitions of their Lord, sight for seeing the proofs of Allah, and hearts for understanding what would gladden and benefit them. Al-Muyassar keeps the same three: hearing with which they hear, sight with which they see, hearts with which they understand. Al-Qurtubi glosses af'ida as hearts with which they comprehend. The three are named as gifts before they are named as failures.",
            "bn": "ওয়া জাআলনা লাহুম সাম'আন ওয়া আবসারান ওয়া আফইদাহ: আর আমি তাদের দিয়েছিলাম শ্রবণশক্তি, দৃষ্টিশক্তি ও হৃদয়। তাবারী প্রতিটির কাজ বলে দেন। কান ছিল রবের উপদেশ শোনার জন্য, চোখ আল্লাহর প্রমাণগুলো দেখার জন্য, আর হৃদয় বোঝার জন্য, কিসে তাদের খুশি আর কিসে তাদের উপকার। মুয়াসসারও একই তিনটি রাখে: কান, যা দিয়ে তারা শোনে; চোখ, যা দিয়ে দেখে; হৃদয়, যা দিয়ে বোঝে। কুরতুবী আফইদার ব্যাখ্যা দেন: এমন হৃদয়, যা দিয়ে তারা উপলব্ধি করে। ব্যর্থতার কথা আসার আগে তিনটিকেই আগে নিয়ামত হিসেবে গোনা হয়েছে।"
          },
          {
            "en": "As-Sa'di draws the sharpest conclusion from the gift. There was, he says, no shortfall in their hearing, their sight or their minds, such that it could be said they left the truth out of ignorance or because they were unable to know it, and no flaw in their intellects. Then he adds one short line: but success (tawfiq) is in Allah's hand. He sets the two statements side by side and leaves them there. The verse itself goes on to name what they did with what they had: they kept rejecting Allah's signs.",
            "bn": "এ নিয়ামত থেকে সবচেয়ে ধারালো সিদ্ধান্তটা টানেন সা'দী। তিনি বলেন, তাদের কান, চোখ বা মেধায় কোনো ঘাটতি ছিল না। তাই বলা যায় না যে তারা না জেনে, বা জানার সামর্থ্য না থাকায় সত্য ছেড়েছিল। তাদের বুদ্ধিতেও কোনো ত্রুটি ছিল না। তারপর তিনি ছোট্ট একটি বাক্য জুড়ে দেন: কিন্তু তাওফীক আল্লাহর হাতে। দুটি কথা তিনি পাশাপাশি রেখে দেন, এর বেশি কিছু বলেন না। আর আয়াত নিজেই এরপর জানায়, যা তারা পেয়েছিল তা দিয়ে তারা কী করেছে: আল্লাহর নিদর্শন তারা অস্বীকার করেই চলেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Gifts Turned Against Their Owners",
          "bn": "মালিকের বিরুদ্ধেই খাটানো নিয়ামত"
        },
        "p": [
          {
            "en": "Fa-ma aghna 'anhum: yet their hearing, their sight and their hearts availed them nothing. At-Tabari explains why. What they were given did not benefit them, he says, because they did not use it for the purpose for which it was given, and did not put it to work in what would save them from Allah's punishment; instead they used it in what drew them nearer to His displeasure. Al-Muyassar says the same in fewer words: they used them in what angers Allah against them, so they availed them nothing.",
            "bn": "ফামা আগনা আনহুম: তবু তাদের কান, চোখ আর হৃদয় তাদের কোনো কাজে আসেনি। কেন আসেনি, তাবারী তা খুলে বলেন। যা দেওয়া হয়েছিল, তা যে কাজের জন্য দেওয়া, সে কাজে তারা লাগায়নি। আল্লাহর শাস্তি থেকে বাঁচাতে পারে এমন কাজেও খাটায়নি। বরং খাটিয়েছে এমন কাজে, যা তাদের আল্লাহর অসন্তুষ্টির আরও কাছে নিয়ে গেছে। তাই এগুলো তাদের কোনো উপকার করেনি। মুয়াসসার একই কথা বলে আরও অল্পে: আল্লাহ যাতে তাদের উপর রুষ্ট হন, এগুলো তারা সে কাজেই ব্যবহার করেছে, ফলে এগুলো তাদের কিছুই রক্ষা করতে পারেনি।"
          },
          {
            "en": "The phrase min shay', of anything, is pressed hard. As-Sa'di reads it as neither little nor much. Al-Qurtubi supplies what the faculties could not avert: anything of Allah's punishment. Then comes the reason, idh kanu yajhaduna bi-ayatillah, since they used to reject the signs of Allah. Kanu with the present-tense verb describes a habit, a settled way rather than a single lapse. At-Tabari reads the signs as Allah's proofs, namely His messengers, and says they denied their prophethood; al-Qurtubi glosses yajhaduna simply as they disbelieve.",
            "bn": "মিন শাইয়িন, অর্থাৎ কিছুই না, কথাটার উপর জোর পড়েছে। সা'দী এর মানে করেন: অল্পও না, বেশিও না। কুরতুবী বলে দেন, কী থেকে এগুলো রক্ষা করতে পারেনি: আল্লাহর শাস্তির কোনো কিছু থেকেই। তারপর আসে কারণ: ইয কানূ ইয়াজহাদূনা বিআয়াতিল্লাহ, যেহেতু তারা আল্লাহর নিদর্শন অস্বীকার করত। কানূ-র পরে বর্তমানকালের ক্রিয়া এলে তা অভ্যাস বোঝায়। একবারের ভুল নয়, স্থায়ী স্বভাব। তাবারীর ব্যাখ্যায় নিদর্শন মানে আল্লাহর প্রমাণ, অর্থাৎ তাঁর রাসূলগণ, আর তারা তাঁদের নবুওয়াত অস্বীকার করত। কুরতুবী ইয়াজহাদূনা-র সোজা অর্থ দেন: তারা কুফরি করত।"
          },
          {
            "en": "As-Sa'di says the signs they rejected were those that point to Allah's oneness and to His being singled out in worship. The two glosses meet: the messengers came with signs, and the signs pointed to one Lord to be worshipped alone. 46:21 has already given Hud's message to his people in exactly those terms: do not worship except Allah.",
            "bn": "সা'দী বলেন, যে নিদর্শনগুলো তারা অস্বীকার করেছিল, সেগুলো আল্লাহর একত্ব আর একমাত্র তাঁরই ইবাদতের দিকে ইঙ্গিত করে। দুই ব্যাখ্যা এখানে এসে মেলে। রাসূলগণ নিদর্শন নিয়ে এসেছিলেন, আর সেই নিদর্শন দেখিয়ে দিত এক রবকে, যাঁর ইবাদত হবে একা তাঁরই। হূদ (আঃ) তাঁর সম্প্রদায়কে ঠিক এই কথাই বলেছিলেন, ৪৬:২১ আয়াতে তা আগেই এসেছে: আল্লাহ ছাড়া আর কারও ইবাদত কোরো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Encircled by Their Own Jest",
          "bn": "নিজেদের ঠাট্টাই হলো বেষ্টনী"
        },
        "p": [
          {
            "en": "Wa-haqa bihim ma kanu bihi yastahzi'un: and they were surrounded by what they used to mock. Al-Qurtubi glosses haqa as ahata, encompassed. Ibn Kathir names the thing: the punishment and exemplary penalty which they used to deny and whose coming they thought far-fetched. At-Tabari reads the clause as a return: what they mocked came back upon them, and the punishment they ridiculed and hastened came down on them. As-Sa'di adds who was mocked: the punishment fell that they had denied would ever happen, while they mocked the messengers who warned them of it.",
            "bn": "ওয়া হাকা বিহিম মা কানূ বিহি ইয়াসতাহযিঊন: আর যা নিয়ে তারা ঠাট্টা করত, তা-ই তাদের ঘিরে ফেলল। কুরতুবী হাকা-র অর্থ দেন আহাতা, অর্থাৎ চারদিক থেকে বেষ্টন করল। ইবন কাসীর জিনিসটার নাম বলেন: সেই শাস্তি আর দৃষ্টান্তমূলক সাজা, যা তারা মিথ্যা বলত আর যার আসাকে অসম্ভব মনে করত। তাবারী বাক্যটিকে পড়েন ফিরে আসা হিসেবে। যা নিয়ে তারা বিদ্রূপ করত, তা তাদের উপরই ফিরে এল। যে শাস্তি নিয়ে তারা হাসাহাসি করত আর তাড়াতাড়ি চাইত, তা-ই তাদের উপর নেমে এল। সা'দী যোগ করেন কাকে নিয়ে ঠাট্টা হতো। যে শাস্তি কখনো আসবে না বলে তারা দাবি করত, তা-ই নেমে এল, আর যে রাসূলগণ তাদের সতর্ক করেছিলেন, তাঁদের নিয়েই তারা বিদ্রূপ করত।"
          },
          {
            "en": "The hastening is the dare of 46:22, bring us what you promise us, and the cloud of 46:24 is where that dare was answered; both are told in their own places. This verse adds the shape of the ending. What they had kept at arm's length with jokes did not simply arrive. On al-Qurtubi's gloss it closed in on every side, and nothing named in the first clause of the verse, neither strength nor wealth nor years, stood between them and it.",
            "bn": "তাড়াতাড়ি চাওয়ার কথাটা ৪৬:২২-এর সেই চ্যালেঞ্জ: তুমি যার ভয় দেখাচ্ছ তা নিয়ে এসো। আর ৪৬:২৪-এর মেঘে সেই চ্যালেঞ্জের জবাব এসেছিল। দুটোই নিজ নিজ জায়গায় বলা হয়েছে। এ আয়াত যোগ করে পরিণতির চেহারা। ঠাট্টা দিয়ে যে জিনিসকে তারা দূরে ঠেলে রেখেছিল, তা কেবল এসে হাজির হয়নি। কুরতুবীর ব্যাখ্যা অনুযায়ী তা চারপাশ থেকে তাদের ঘিরে ফেলেছিল। আয়াতের শুরুতে যা যা ছিল, শক্তি, সম্পদ, আয়ু, তার কোনোটাই তাদের আর শাস্তির মাঝখানে দাঁড়াতে পারেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Hasten to Repentance First",
          "bn": "আগেভাগে তওবার দিকে ছুটুন"
        },
        "p": [
          {
            "en": "At-Tabari calls the verse a threat from Allah to Quraysh: beware lest there come upon you, for your disbelief in Allah and your denial of His messengers, what came upon 'Ad, and hasten to repentance before the retribution. Ibn Kathir turns it to every listener: beware, you who are addressed, of being like them, lest a punishment like theirs strike you in this world and the Hereafter. Al-Muyassar calls it a threat from Allah and a warning to the disbelievers. The next verse, 46:27, points to the destroyed towns around Makkah, and has its own place.",
            "bn": "তাবারী আয়াতটিকে বলেন কুরাইশের প্রতি আল্লাহর হুঁশিয়ারি: সাবধান! আল্লাহর সঙ্গে কুফরি আর তাঁর রাসূলদের মিথ্যা বলার কারণে 'আদের উপর যা নেমেছিল, তা যেন তোমাদের উপরও না নামে। শাস্তি আসার আগেই তওবার দিকে ছুটে এসো। ইবন কাসীর কথাটা প্রত্যেক শ্রোতার দিকে ফেরান: হে সম্বোধিত লোকেরা, তাদের মতো হয়ে যেয়ো না, পাছে দুনিয়া ও আখিরাতে তাদের মতো শাস্তি তোমাদেরও পেয়ে বসে। মুয়াসসার একে বলে আল্লাহর হুঁশিয়ারি আর কাফিরদের প্রতি সতর্কবাণী। পরের আয়াত ৪৬:২৭ মক্কার চারপাশের ধ্বংস হওয়া জনপদের দিকে ইঙ্গিত করে, তার আলোচনা সেখানেই।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and no occasion of revelation is used here; its setting is its place in the passage on 'Ad. This also needs saying plainly. The verse describes 'Ad, a people the Qur'an says were destroyed, and it addresses the disbelievers of Quraysh who first heard it. It licenses nothing against any living person or community, and it gives no one the right to point at a strong nation's fall and pronounce it a punishment.",
            "bn": "এ আয়াতের যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। শানে নুযূলের কোনো বর্ণনাও এখানে নেওয়া হয়নি। আয়াতের প্রেক্ষাপট হলো 'আদ নিয়ে আলোচনার ভেতরে তার অবস্থান। আরেকটি কথা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে 'আদকে, কুরআন যাদের ধ্বংসপ্রাপ্ত জাতি বলেছে। আর সম্বোধন করে কুরাইশের সেই কাফিরদের, যারা প্রথম এটি শুনেছিল। আজ বেঁচে থাকা কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার ছাড়পত্র এ আয়াত দেয় না। কোনো শক্তিশালী জাতির পতনের দিকে আঙুল তুলে সেটাকে শাস্তি বলে ঘোষণা করার অধিকারও কাউকে দেয় না।"
          },
          {
            "en": "What the verse leaves with the reader is a question about use. Hearing, sight and a working mind are the means by which a person meets the truth, and at-Tabari's three purposes, admonition heard, proofs seen, benefit understood, make a fair test for any day. Health, money and years are given too, and as-Sa'di's point stands: none of them is a shield against Allah. The step at-Tabari names is still open to every reader who hears the verse today: hasten to repentance before the retribution.",
            "bn": "পাঠকের হাতে আয়াতটি রেখে যায় ব্যবহারের প্রশ্ন। কান, চোখ আর সচল বুদ্ধি দিয়েই মানুষ সত্যের মুখোমুখি হয়। তাবারীর বলা তিনটি কাজ, উপদেশ শোনা, প্রমাণ দেখা, উপকার বোঝা, যেকোনো দিনের জন্য ভালো একটা মাপকাঠি। স্বাস্থ্য, টাকা আর আয়ুও দেওয়া হয়েছে, আর সা'দীর কথাটা এখানে খাটে: এর কোনোটাই আল্লাহর বিরুদ্ধে ঢাল নয়। তাবারী যে পদক্ষেপের কথা বলেছেন, আজ যে পাঠক আয়াতটি শুনছেন, তাঁর জন্যও তা খোলা: শাস্তি আসার আগেই তওবার দিকে ছুটে আসুন।"
          }
        ]
      }
    ]
  },
  "46:28": {
    "sections": [
      {
        "h": {
          "en": "A Question Asked of Ruins",
          "bn": "ধ্বংসের পরে তোলা প্রশ্ন"
        },
        "p": [
          {
            "en": "Fa-lawla nasarahumu lladhina ttakhadhu min duni llahi qurbanan alihah: then why did they not help them, those they had taken besides Allah as gods, as a means of nearness? Al-Qurtubi and al-Baghawi both explain lawla here as halla, why did they not. Ibn Kathir puts the hour into his paraphrase: why did they not help them when they were in need of them? No god answers. The verse replies in its own words: rather, they strayed from them.",
            "bn": "ফালাওলা নাসারাহুমুল্লাযীনাত তাখাযূ মিন দূনিল্লাহি কুরবানান আলিহাহ: আল্লাহকে ছেড়ে নৈকট্যের উপায় হিসেবে যাদের তারা ইলাহ বানিয়েছিল, তারা এদের সাহায্য করল না কেন? কুরতুবী ও বাগাভী দুজনেই বলেন, এখানে লাওলা মানে হাল্লা, অর্থাৎ 'কেন করল না'। ইবন কাসীর সময়টাও বলে দেন: যখন এদের ওদেরকে দরকার ছিল, তখন ওরা সাহায্য করল না কেন? কোনো উপাস্য জবাব দেয় না। আয়াত নিজেই বলে দেয়: বরং ওরা এদের কাছ থেকে হারিয়ে গেল।"
          },
          {
            "en": "Who are the people left without help? Al-Muyassar says: the past nations whom We destroyed. The verse closes a passage that began with the brother of 'Ad in 46:21, and the verse before it has just told Makkah that the towns around it were destroyed. As-Sa'di ties the two together: when they did not believe, Allah seized them, and the gods they called on were of no use to them. So the question is asked after the event, about people who are gone, for people who can still hear.",
            "bn": "সাহায্য না পাওয়া এই মানুষগুলো কারা? মুয়াসসার বলে, আগের যুগের সেই জাতিগুলো, যাদের আমি ধ্বংস করেছি। ৪৬:২১ আয়াতে আদ জাতির ভাইকে দিয়ে যে আলোচনা শুরু হয়েছিল, এ আয়াতে তা শেষ হচ্ছে। ঠিক আগের আয়াতে মক্কাকে জানানো হয়েছে, তাদের চারপাশের জনপদগুলো ধ্বংস হয়ে গেছে। সা'দী দুই আয়াতকে জুড়ে দেন: তারা যখন ঈমান আনল না, আল্লাহ তাদের পাকড়াও করলেন, আর যে উপাস্যদের তারা ডাকত, তারা কোনো কাজে এল না। প্রশ্নটা তাই উঠছে সব শেষ হওয়ার পরে। যারা নেই তাদের নিয়ে প্রশ্ন, শুনবে তারা যারা এখনো আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Word Qurban Holds",
          "bn": "কুরবান শব্দে যা ধরে"
        },
        "p": [
          {
            "en": "Qurban belongs to the root of nearness. Al-Qurtubi quotes al-Kisa'i: it is everything by which one draws near to Allah, of obedience and sacrifice. Al-Baghawi gives the same sense, everything by which one draws near to Allah, and both note the plural, qarabin. The word carries no blame of its own. The Qur'an uses it in only two other verses, for the offering of Adam's two sons in 5:27 and for the offering consumed by fire in 3:183, and each has its own reflection.",
            "bn": "কুরবান শব্দের মূলে আছে নৈকট্য। কুরতুবী কিসাঈর কথা আনেন: আনুগত্য হোক বা পশু উৎসর্গ, যা কিছু দিয়ে আল্লাহর কাছে যাওয়া যায়, সবই কুরবান। বাগাভীও একই অর্থ দেন, যা দিয়ে আল্লাহর নৈকট্য খোঁজা হয়। দুজনেই এর বহুবচন জানান: কারাবীন। শব্দটার নিজের কোনো দোষ নেই। কুরআনে এটি এসেছে আর মাত্র দুটি আয়াতে: ৫:২৭ আয়াতে আদমের দুই ছেলের কুরবানী, আর ৩:১৮৩ আয়াতে সেই কুরবানী যাকে আগুন খেয়ে ফেলে। দুটির আলোচনা আলাদা করে আছে।"
          },
          {
            "en": "Here the word has moved. In those two verses something is offered; in this one, what is called a qurban is the gods. That comparison is this article's own. The commentators put the matter simply. Al-Baghawi: they took the idols as gods by which they drew near to Allah. Al-Muyassar: they took the worship of them as an offering to draw near to their Lord. Al-Qurtubi adds a word of distance, bi-za'mihim, by their own claim. The verse lets us hear what they said they wanted, nearness. What it faults is the route, named in the same breath: besides Allah.",
            "bn": "এ আয়াতে এসে শব্দটা জায়গা বদলেছে। ওই দুই আয়াতে কিছু একটা পেশ করা হয়, আর এখানে কুরবান বলা হচ্ছে স্বয়ং উপাস্যদের। তুলনাটা এ লেখার নিজের। তাফসীরকারেরা কথাটা সহজ করে বলেন। বাগাভী: তারা মূর্তিগুলোকে ইলাহ বানিয়েছিল, ওদের দিয়ে আল্লাহর কাছে যাবে বলে। মুয়াসসার: ওদের ইবাদতকেই তারা রবের নৈকট্য পাওয়ার কুরবানী ধরে নিয়েছিল। কুরতুবী জুড়ে দেন একটু দূরত্বের কথা, বিযা'মিহিম, অর্থাৎ তাদের নিজেদের দাবি অনুযায়ী। তারা কী চায় বলত, আয়াত তা শোনায়: নৈকট্য। দোষটা ধরে পথের, যার নাম এক নিঃশ্বাসেই এসেছে: আল্লাহকে ছেড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Taken On to Plead for Them",
          "bn": "সুপারিশ করবে, এই ভরসায়"
        },
        "p": [
          {
            "en": "What did they expect in return? Al-Qurtubi and al-Muyassar answer: intercession, that the gods would plead for them with Allah. Al-Qurtubi hears behind the question their own saying, these are our intercessors with Allah, words that stand in 10:18, and he extends the question itself: why did the gods not shield them from the destruction that fell on them? As-Sa'di's phrase is plainer. They drew near to these gods and worshipped them in the hope of benefit from them. In his wording even the nearness has changed its address, for it is the gods they are drawing near to.",
            "bn": "বিনিময়ে তারা কী আশা করত? কুরতুবী ও মুয়াসসারের জবাব: শাফাআত, উপাস্যরা আল্লাহর কাছে তাদের হয়ে সুপারিশ করবে। প্রশ্নটার পেছনে কুরতুবী তাদেরই মুখের কথা শুনতে পান: এরা আল্লাহর কাছে আমাদের সুপারিশকারী। কথাটা আছে ১০:১৮ আয়াতে। প্রশ্নটাকে তিনি আরেকটু এগিয়ে নেন: যে ধ্বংস তাদের উপর নেমে এল, উপাস্যরা তা থেকে তাদের বাঁচাল না কেন? সা'দীর কথা আরও সাদামাটা। উপকারের আশায় তারা এই উপাস্যদের কাছে যেত, ওদের ইবাদত করত। তাঁর ভাষায় নৈকট্যের ঠিকানাও বদলে গেছে, তারা কাছে যাচ্ছে উপাস্যদেরই।"
          },
          {
            "en": "On the grammar one line is enough: al-Qurtubi relays that alihatan, gods, is what they took them as, and qurbanan describes the state in which they did so. The claim that such gods only bring people near is weighed in the reflection on 39:3, and the hope of being helped in the one on 36:74. Here both are set beside the outcome. Nearness had been claimed and help had been hoped for, and when the punishment came, neither arrived.",
            "bn": "ব্যাকরণ নিয়ে এক কথাই যথেষ্ট: কুরতুবী উদ্ধৃত করেন, তারা ওদের যা বানিয়েছিল তা হলো আলিহাহ, ইলাহ, আর কুরবানান শব্দটি জানায় কোন অবস্থায় তা করেছিল। এমন উপাস্য শুধু কাছে পৌঁছে দেয়, এ দাবির বিচার আছে ৩৯:৩ আয়াতের আলোচনায়। আর সাহায্য পাওয়ার আশার কথা আছে ৩৬:৭৪ আয়াতের আলোচনায়। এখানে দুটোকেই রাখা হয়েছে ফলাফলের পাশে। দাবি ছিল নৈকট্যের, আশা ছিল সাহায্যের। শাস্তি যখন এল, দুটোর একটাও এল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Stone and Copper, Untouched",
          "bn": "পাথর আর তামা অক্ষতই রইল"
        },
        "p": [
          {
            "en": "Bal dallu 'anhum: rather, they strayed from them. The verb ordinarily means to lose the road, and at-Tabari keeps the picture. Their gods left them, he writes, and took a road other than theirs. He gives the reason. The worshippers perished. The gods were stone or copper, and what struck the people did not strike them. The people called on them, and they neither answered nor came to their rescue. That, he says, is their straying from them.",
            "bn": "বাল দাল্লূ আনহুম: বরং ওরা এদের কাছ থেকে হারিয়ে গেল। পথ হারানো বোঝাতে সাধারণত যে ক্রিয়া আসে, এখানেও সেটাই। তাবারী পথের ছবিটা ধরে রাখেন। তিনি লেখেন, উপাস্যরা তাদের ছেড়ে গেল, তাদের পথ বাদ দিয়ে অন্য পথ ধরল। কারণটাও তিনি দেন। যারা ইবাদত করত, তারা ধ্বংস হলো। উপাস্যরা ছিল পাথর বা তামা, মানুষের উপর যা নেমে এল তা ওদের ছুঁল না। মানুষ ওদের ডাকল, ওরা না দিল সাড়া, না করল উদ্ধার। তাবারীর কথায়, এটাই ওদের হারিয়ে যাওয়া।"
          },
          {
            "en": "On this account the idols were never defeated in anyone's defence; they were simply not part of what happened. Al-Qurtubi records the same reason among his readings: the gods were lost to them because what struck the people did not strike the gods, since they are lifeless matter. A protector is expected to stand where the danger is. These stood outside it altogether.",
            "bn": "এই ব্যাখ্যায় মূর্তিগুলো কাউকে বাঁচাতে গিয়ে হেরে যায়নি। যা ঘটছিল, তার মধ্যে ওরা ছিলই না। কুরতুবীও তাঁর আনা মতগুলোর একটিতে একই কারণ দেন: উপাস্যরা হারিয়ে গেল, কারণ মানুষের উপর যা নেমে এল তা ওদের ছোঁয়নি, ওরা তো জড় পদার্থ। যে রক্ষা করবে, বিপদের জায়গায় তার দাঁড়ানোর কথা। এরা ছিল বিপদের পুরোপুরি বাইরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Walked Away From Whom",
          "bn": "কে কাকে ছেড়ে গেল"
        },
        "p": [
          {
            "en": "Other commentators hear the loss from the side of need. Ibn Kathir: they went away from them when they were most in need of them. Al-Baghawi quotes Muqatil: the gods were lost to them and did not benefit them when the punishment came down. As-Sa'di and al-Muyassar both say that they did not answer them and did not defend them. None of this contradicts at-Tabari. He explains why the gods were of no use, and these glosses fix the hour at which it was found out. The reflection on 7:37 hears the same verb from the mouths of the people themselves.",
            "bn": "অন্য তাফসীরকারেরা এই হারানোটা দেখেন প্রয়োজনের দিক থেকে। ইবন কাসীর: ওদেরকে যখন সবচেয়ে বেশি দরকার, তখনই ওরা চলে গেল। বাগাভী মুকাতিলের কথা আনেন: উপাস্যরা হারিয়ে গেল, আযাব নামার সময় কোনো উপকারে এল না। সা'দী ও মুয়াসসার দুজনেই বলেন, ওরা সাড়া দেয়নি, তাদের হয়ে কিছু ঠেকায়ওনি। তাবারীর সঙ্গে এসবের কোনো বিরোধ নেই। উপাস্যরা কেন কাজে এল না, তিনি তা বোঝান। আর এঁরা দেখান, সেটা ধরা পড়ল ঠিক কোন মুহূর্তে। একই ক্রিয়া মানুষগুলোর নিজের মুখে শোনা যায় ৭:৩৭ আয়াতে, তার আলোচনা সেখানেই।"
          },
          {
            "en": "Al-Qurtubi records three senses for the phrase. He begins with halaku 'anhum, they perished away from them. Next, under it was said, comes the reading above, that the gods were lost to them. Then, again under it was said: they abandoned the idols and disowned them. On that reading it is the worshippers who turn away. He sets them side by side without arguing for any of them, and this article does the same. Whichever way the verb runs, the bond they had counted on does not hold.",
            "bn": "কুরতুবী কথাটার তিনটি অর্থ আনেন। প্রথমে বলেন হালাকূ আনহুম, ওরা তাদের কাছ থেকে ধ্বংস হয়ে গেল। এরপর 'বলা হয়েছে' দিয়ে আনেন উপরের মতটি, উপাস্যরা তাদের কাছ থেকে হারিয়ে গেল। তারপর আবার 'বলা হয়েছে' দিয়ে: তারাই মূর্তিগুলোকে ছেড়ে দিল, ওদের সঙ্গে সম্পর্ক অস্বীকার করল। এই পাঠে মুখ ফিরিয়ে নিচ্ছে ইবাদতকারীরা। তিনি এগুলো পাশাপাশি রাখেন, কোনোটির পক্ষে যুক্তি দেন না। এ লেখাও তা-ই করে। ক্রিয়াটা যেদিকেই চলুক, যে বাঁধনের উপর ভরসা ছিল তা টেকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Word 'That' Names",
          "bn": "'ওটাই' বলে কাকে বোঝানো"
        },
        "p": [
          {
            "en": "Wa dhalika ifkuhum: and that was their ifk, their lie. What does that point to? At-Tabari answers: the gods. Those that strayed from them when Allah's punishment came down, and failed them while they still hoped for rescue, are themselves the lie. He explains the wording. A noun for the act, lying, stands where the thing lied about is meant, since the gods do not lie; they are what the lie was about. Al-Qurtubi reads it the same way: the gods that were lost to them are their lie, in their saying that they bring them near to Allah.",
            "bn": "ওয়া যালিকা ইফকুহুম: আর ওটাই ছিল তাদের ইফক, তাদের মিথ্যা। 'ওটা' বলতে কোনটা? তাবারীর জবাব, উপাস্যরা। আল্লাহর শাস্তি নেমে আসার সময় যারা হারিয়ে গেল, উদ্ধারের আশা থাকতেই যারা তাদের অসহায় ফেলে রাখল, তারা নিজেরাই সেই মিথ্যা। ভাষাটাও তিনি বুঝিয়ে দেন। শব্দটা মিথ্যা বলার কাজকে বোঝায়, কিন্তু উদ্দেশ্য সেই জিনিস, যার নামে মিথ্যা বলা হয়েছে। উপাস্যরা তো মিথ্যা বলে না, মিথ্যাটা তাদের নিয়ে। কুরতুবীও এভাবেই পড়েন: যে উপাস্যরা হারিয়ে গেল, তারাই এদের মিথ্যা, কারণ এরা বলত, ওরা আমাদের আল্লাহর কাছে পৌঁছে দেয়।"
          },
          {
            "en": "Others look at the claim rather than the idols. For al-Baghawi the ifk is what they used to say, that the gods bring them near to Allah and intercede for them, and what they were inventing is that these are gods. At-Tabari puts that same claim of nearness and intercession under the last words, what they were inventing. Ibn Kathir reads those words as their invention in taking them as gods, and al-Muyassar ends the same way. How strong a word ifk is, and how gods can be called a lie, is set out in the reflection on 37:86.",
            "bn": "অন্যরা মূর্তির চেয়ে দাবিটার দিকে তাকান। বাগাভীর কাছে ইফক হলো তাদের মুখের সেই মিথ্যা যে উপাস্যরা আল্লাহর কাছে পৌঁছে দেয়, তাদের হয়ে সুপারিশ করে। আর তারা যা রচনা করত তা হলো, এরা ইলাহ। নৈকট্য আর সুপারিশের ওই একই দাবিকে তাবারী রাখেন আয়াতের শেষ কথাটার নিচে, তারা যা রচনা করত। ইবন কাসীর কথাটা পড়েন এভাবে: ওদের ইলাহ বানানোটাই ছিল তাদের মনগড়া রচনা। মুয়াসসারও এখানেই শেষ করে। ইফক কত কঠিন শব্দ, আর উপাস্যকে কীভাবে মিথ্যা বলা যায়, তা আছে ৩৭:৮৬ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Words Heard Before",
          "bn": "আগেও শোনা দুটি শব্দ"
        },
        "p": [
          {
            "en": "Two words at the close of this verse, ifk and yaftarun, come from roots heard earlier in the surah, from the other side. In 46:8 the deniers say of the Qur'an iftarahu, he has invented it, and in 46:22 the people of 'Ad ask Hud (AS) whether he has come li-ta'fikana, to delude them away from their gods. There the words are charges. Here they are said of those gods and of the claim made for them. No commentary read here draws that line. It is this article's own, and the reflection on 37:151 follows the word ifk through the rest of the Qur'an.",
            "bn": "আয়াতের শেষ দিকের দুটি শব্দ, ইফক আর ইয়াফতারূন। দুটির মূলই এ সূরায় আগেও শোনা গেছে, তবে উল্টো পক্ষের মুখে। ৪৬:৮ আয়াতে অস্বীকারকারীরা কুরআন নিয়ে বলে ইফতারাহু, সে এটা বানিয়েছে। ৪৬:২২ আয়াতে আদ জাতি হূদ (আঃ)-কে জিজ্ঞেস করে, তুমি কি এসেছ লিতা'ফিকানা, মিথ্যা বলে আমাদের উপাস্যদের কাছ থেকে সরাতে? সেখানে শব্দগুলো অভিযোগ। এখানে তা বলা হচ্ছে সেই উপাস্যদের আর তাদের নিয়ে করা দাবির বেলায়। এখানে পড়া কোনো তাফসীর এই যোগসূত্র টানে না। এটা এ লেখার নিজের। বাকি কুরআনে ইফক শব্দটা কোথায় কীভাবে এসেছে, তা আছে ৩৭:১৫১ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Lie the Teller Believes",
          "bn": "যে মিথ্যা নিজেকেই শোনানো"
        },
        "p": [
          {
            "en": "As-Sa'di carries the lie inward. What they were inventing, he says, was part of the lie with which they fed their own hopes, yumannuna bihi anfusahum: they claimed that they were upon the truth and that their deeds would benefit them, and it was lost and came to nothing. In his reading the speaker is also the person deceived. Ma'arif al-Qur'an, in its note on 46:21 to 46:28, says that the false gods could not save them from the torment because they were coined only by their false imagination and had no real existence at all.",
            "bn": "সা'দী মিথ্যাটাকে ভেতরের দিকে নিয়ে যান। তাঁর কথায়, তারা যা রচনা করত তা সেই মিথ্যারই অংশ, যা দিয়ে তারা নিজেদের আশা দিত, ইউমান্নূনা বিহী আনফুসাহুম। তারা দাবি করত, তারা হকের উপর আছে, তাদের আমল তাদের কাজে আসবে। সবই হারিয়ে গেল, বাতিল হয়ে গেল। এ পাঠে যে বলছে, ঠকছেও সে-ই। মাআরিফুল কুরআন ৪৬:২১ থেকে ৪৬:২৮ পর্যন্ত আয়াতের আলোচনায় বলে, মিথ্যা উপাস্যরা তাদের আযাব থেকে বাঁচাতে পারেনি, কারণ ওরা ছিল শুধু তাদের ভুল কল্পনার বানানো, বাস্তবে যাদের কোনো অস্তিত্বই নেই।"
          },
          {
            "en": "This needs saying plainly. The verse speaks of nations the Qur'an says were destroyed, in a surah that was addressing the idolaters of Makkah. It describes what it describes, and it licenses nothing against any living person or community, of any faith. It is no verdict on any Muslim, group or practice of today, and it lets no one look at a people struck by disaster and announce that their hopes were false. None of the commentaries read here attaches a hadith to this verse or reports an occasion of revelation for it, so none is given.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। আয়াতটি বলছে সেই জাতিগুলোর কথা, কুরআন যাদের ধ্বংস হওয়ার খবর দিয়েছে, আর সূরাটি কথা বলছিল মক্কার মূর্তিপূজকদের সঙ্গে। আয়াত যা বর্ণনা করে, তা-ই বর্ণনা করে। কোনো ধর্মের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। আজকের কোনো মুসলিম, দল বা আমলের উপর এটি রায় নয়। দুর্যোগে পড়া কোনো জাতিকে দেখিয়ে তাদের আশা মিথ্যা ছিল বলার সুযোগও এখানে নেই। এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে হাদীস বা নাযিলের বিশেষ ঘটনা যুক্ত করে না, তাই এ লেখাতেও কিছু আনা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking the Question Early",
          "bn": "প্রশ্নটা আগেভাগে করা"
        },
        "p": [
          {
            "en": "Ibn Kathir's closing words name two things that failed: their worship of these gods, and their reliance on them, i'timadihim 'alayha. Worship is the verse's subject, and ordinary trust in a friend, a doctor or a wage is not what it condemns. But every life leans on something. Savings, a good name, the friend who always answers the phone: each is a real help, and each can be out of reach on the day it is needed most. Why did they not help? is a question best asked early, while the heart can still move its weight.",
            "bn": "ইবন কাসীরের শেষ কথায় ব্যর্থ হওয়া দুটি জিনিসের নাম আছে: এই উপাস্যদের ইবাদত, আর ওদের উপর ভরসা, ই'তিমাদিহিম আলাইহা। আয়াতের বিষয় ইবাদত। বন্ধু, ডাক্তার বা বেতনের উপর সাধারণ ভরসাকে এ আয়াত দোষ দেয় না। তবে সবার জীবনই কিছু একটার উপর ভর দিয়ে থাকে। জমানো টাকা, সুনাম, ফোন করলেই যাকে পাওয়া যায় সেই বন্ধু: প্রতিটিই সত্যিকারের সাহায্য, আবার প্রতিটিই সবচেয়ে দরকারের দিনে নাগালের বাইরে চলে যেতে পারে। সাহায্য করল না কেন, এ প্রশ্ন আগেভাগে করাই ভালো, মনের ভর সরানোর সময় যখন এখনো আছে।"
          },
          {
            "en": "The next verse, 46:29, turns to a band of jinn who fall silent before the Qur'an and carry it home, and its reflection tells that story. Nearness to Allah was, in itself, a good thing to want. The Qur'an speaks of it from His side in 2:186: when My servants ask about Me, I am near, and I answer the caller when he calls on Me. So call on Him today, in ease and in your own words, before the day comes when every other call goes unanswered.",
            "bn": "পরের আয়াত ৪৬:২৯ ঘুরে যায় একদল জিনের দিকে, যারা কুরআনের সামনে চুপ হয়ে যায় আর তা নিজেদের ঘরে বয়ে নিয়ে যায়। সে কাহিনি আছে ওই আয়াতের আলোচনায়। আল্লাহর নৈকট্য চাওয়া নিজে তো ভালো চাওয়া। কুরআন ২:১৮৬ আয়াতে সেই নৈকট্যের কথা বলে তাঁর দিক থেকে: বান্দারা আমার কথা জিজ্ঞেস করলে, আমি তো কাছেই; যে ডাকে, তার ডাকে আমি সাড়া দিই। তাই আজই তাঁকে ডাকুন, সহজ সময়ে, নিজের ভাষায়, সেই দিন আসার আগে যেদিন আর কোনো ডাকের জবাব মিলবে না।"
          }
        ]
      }
    ]
  },
  "46:29": {
    "sections": [
      {
        "h": {
          "en": "A Rebuke Framed as Memory",
          "bn": "স্মরণের মোড়কে ভর্ৎসনা"
        },
        "p": [
          {
            "en": "Wa-idh sarafna ilayka: and when We turned toward you. The verse opens with the Qur'an's familiar call to remember, and at-Tabari reads it as a reproach: Allah is upbraiding the disbelievers of Quraysh for rejecting what the jinn believed in. Al-Qurtubi uses the word tawbikh, rebuke, and spells it out. The jinn heard the Qur'an, believed in it and knew it was from Allah, while you turn away and persist. The placement sharpens the point, since the verses just before speak of 'Ad, whose hearing, sight and hearts availed them nothing.",
            "bn": "ওয়া ইয সারাফনা ইলাইকা: আর যখন আমি তোমার দিকে ফিরিয়ে দিলাম। কুরআনের চেনা ভঙ্গিতে আয়াতটি শুরু হয় স্মরণ করার ডাক দিয়ে। তাবারী একে পড়েন তিরস্কার হিসেবে। জিনেরা যার উপর ঈমান এনেছে, কুরাইশের কাফিরেরা তা অস্বীকার করেছে, আর আল্লাহ সেজন্য তাদের ভর্ৎসনা করছেন। কুরতুবী শব্দটিই বলে দেন: তাওবীখ, ধমক। জিনেরা কুরআন শুনল, ঈমান আনল, জানল যে এ আল্লাহর কাছ থেকে এসেছে, আর তোমরা মুখ ফিরিয়ে কুফরিতে অটল থাকলে। আয়াতের অবস্থানও কথাটাকে ধারালো করে। ঠিক আগের আয়াতগুলো আদ জাতির কথা বলে, যাদের কান, চোখ আর অন্তর কোনো কাজে আসেনি।"
          },
          {
            "en": "Ma'arif al-Qur'an draws the contrast for the people of Makkah: even the jinn, more proud than you, had their hearts softened on hearing the Qur'an, while you, given more sense, still refuse. As-Sa'di adds why the jinn had to hear at all. The Prophet ﷺ was sent to all creation, humans and jinn alike. Humans he could invite and warn himself; the jinn Allah turned to him by His own power. The reproach is aimed at those who rejected him then, and it licenses nothing against any person or community living now.",
            "bn": "মাআরিফুল কুরআন মক্কাবাসীর সামনে তুলনাটা দাঁড় করায়। তোমাদের চেয়েও অহংকারী জিনদের অন্তর কুরআন শুনে নরম হয়ে গেল, অথচ বেশি বুদ্ধি পেয়েও তোমরা মানছ না। জিনদের শোনার দরকার কেন ছিল, সা'দী সে কথা যোগ করেন। নবী ﷺ প্রেরিত হয়েছিলেন সমস্ত সৃষ্টির কাছে, মানুষ ও জিন দুয়ের কাছেই। মানুষকে তিনি নিজেই দাওয়াত দিতে ও সতর্ক করতে পারতেন। আর জিনদের আল্লাহ নিজ কুদরতে তাঁর দিকে ফিরিয়ে আনলেন। এ তিরস্কার তখনকার অস্বীকারকারীদের প্রতি। আজকের কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুর অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Small Band, Turned Aside",
          "bn": "ফিরিয়ে আনা ছোট্ট দল"
        },
        "p": [
          {
            "en": "Al-Qurtubi glosses sarafna as We directed and We sent, and links the word to another turning: the jinn had been turned away from stealing the news of the sky by shooting stars, which had not happened since 'Isa (AS) until the Prophet ﷺ was sent. At-Tabari reports from Sa'id ibn Jubayr that they were turned toward the Prophet ﷺ by that very event. They reasoned that what had happened in the sky was for something on earth, and went looking. The guarded sky itself is the subject of 72:8.",
            "bn": "কুরতুবী সারাফনার অর্থ করেন: আমি অভিমুখী করলাম, পাঠালাম। শব্দটিকে তিনি জুড়ে দেন আরেকটি ফেরানোর সঙ্গে। উল্কার আঘাতে জিনদের আকাশের খবর চুরি করা থেকে ফিরিয়ে দেওয়া হয়েছিল। ঈসা (আঃ)-এর পর থেকে নবী ﷺ-এর আগমন পর্যন্ত এমনটা আর ঘটেনি। তাবারী সাঈদ ইবন জুবাইর থেকে বর্ণনা করেন, ঠিক এই ঘটনাই তাদের নবী ﷺ-এর দিকে নিয়ে আসে। তারা ভাবল, আকাশে যা ঘটেছে তার কারণ নিশ্চয়ই পৃথিবীতে ঘটা কিছু, তাই খুঁজতে বের হলো। পাহারা দেওয়া আকাশের প্রসঙ্গটি ৭২:৮ আয়াতের আলোচ্য বিষয়।"
          },
          {
            "en": "Nafaran min al-jinn: a small band of the jinn. How many, the verse does not say, and at-Tabari records the difference. Ibn 'Abbas, through 'Ikrima, says seven, from the people of Nasibin, whom the Prophet ﷺ made messengers to their people; Zirr ibn Hubaysh says nine, one of them called Zawba'a. Al-Qurtubi adds views on where they came from: Qatada says Nineveh, Mujahid Harran, 'Ikrima the island of Mosul. Ibn Kathir, after listing counts from seven to twelve thousand, suggests the spread itself may show they came to him more than once.",
            "bn": "নাফারাম মিনাল জিন: জিনদের ছোট একটি দল। সংখ্যা কত, আয়াত বলে না, আর তাবারী মতভেদটা লিখে রাখেন। ইকরিমার সূত্রে ইবন আব্বাস বলেন, তারা ছিল ৭ জন, নাসীবীনের অধিবাসী, নবী ﷺ তাদের নিজ সম্প্রদায়ের কাছে দূত বানিয়ে পাঠান। যির ইবন হুবাইশ বলেন ৯ জন, যাদের একজনের নাম যাওবাআ। তারা কোথা থেকে এসেছিল, সে নিয়ে কুরতুবী আরও কয়েকটি মত যোগ করেন। কাতাদা বলেন নিনেভা, মুজাহিদ বলেন হাররান, ইকরিমা বলেন মসুলের জাযীরা। ইবন কাসীর ৭ জন থেকে ১২ হাজার পর্যন্ত নানা সংখ্যা তুলে ধরে বলেন, এই ভিন্নতাই হয়তো প্রমাণ যে তারা একাধিকবার তাঁর কাছে এসেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Valley of Nakhlah",
          "bn": "নাখলা উপত্যকার রাত"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi both open with what they call the commentators' account, and al-Qurtubi names Ibn 'Abbas, Sa'id ibn Jubayr and Mujahid among them. After Abu Talib died, the Prophet ﷺ went alone to at-Ta'if to ask Thaqif for support, and was refused and mocked. On the way back to Makkah, at Batn Nakhlah, he stood in the night to pray, and a band of the jinn of Nasibin passed and listened. Al-Baghawi gives the Ta'if episode at length, through Ibn Ishaq from Muhammad ibn Ka'b al-Qurazi.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই শুরু করেন যাকে তাঁরা মুফাসসিরদের বর্ণনা বলেন, আর কুরতুবী তাঁদের মধ্যে ইবন আব্বাস, সাঈদ ইবন জুবাইর ও মুজাহিদের নাম নেন। আবু তালিবের মৃত্যুর পর নবী ﷺ একা তাইফে যান সাকীফ গোত্রের সাহায্য চাইতে। তারা ফিরিয়ে দেয়, উপহাসও করে। মক্কায় ফেরার পথে বাতনে নাখলায় তিনি রাতে নামাজে দাঁড়ান। তখন নাসীবীনের জিনদের একটি দল পাশ দিয়ে যাচ্ছিল, তারা থেমে শুনতে লাগল। তাইফের ঘটনা বাগাভী বিস্তারিত আনেন, ইবন ইসহাকের সূত্রে মুহাম্মাদ ইবন কা'ব আল-কুরাযী থেকে।"
          },
          {
            "en": "Ibn Kathir accepts the report that the Prophet ﷺ spent that night at Nakhlah reciting, but finds the claim that the jinn listened on that night open to question. Their listening, he argues, came at the very beginning of revelation, as Ibn 'Abbas's report shows, while the Ta'if journey followed his uncle's death, a year or two before the Hijra. So the commentators place the event differently: al-Qurtubi and al-Baghawi on the road back from at-Ta'if, Ibn Kathir near the start of the mission. Both placements are left standing here.",
            "bn": "ইবন কাসীর মেনে নেন যে নবী ﷺ সেই রাত নাখলায় কাটিয়েছিলেন এবং কুরআন পড়েছিলেন। কিন্তু জিনেরা যে সেই রাতেই শুনেছিল, এ দাবিকে তিনি প্রশ্নসাপেক্ষ বলেন। তাঁর যুক্তি, ইবন আব্বাসের বর্ণনা দেখায় জিনদের শোনা ছিল ওহীর একেবারে শুরুর দিকে। আর তাইফ সফর হয়েছিল চাচার মৃত্যুর পর, হিজরতের এক-দুই বছর আগে। তাই ঘটনার সময় নিয়ে মুফাসসিরদের মত আলাদা। কুরতুবী ও বাগাভী একে রাখেন তাইফ থেকে ফেরার পথে, ইবন কাসীর রাখেন নবুওয়াতের শুরুর কাছাকাছি। দুটি মতই এখানে পাশাপাশি রইল।"
          },
          {
            "en": "Even the prayer differs. Ibn 'Abbas's report in Sahih Muslim has the Prophet ﷺ heading with some companions toward the market of 'Ukaz and leading them in the dawn prayer at Nakhl, on the way. Ibn Kathir also records, from Imam Ahmad, a report of az-Zubayr placing it at Nakhlah during the 'Isha prayer, and notes that Ahmad alone recorded it. Al-Qurtubi's own entry first speaks of a night prayer and later of the Fajr. What these accounts share is the valley of Nakhlah and a Prophet standing in prayer, reciting.",
            "bn": "নামাজটা কোন ওয়াক্তের, তা নিয়েও ভিন্নতা আছে। সহীহ মুসলিমে ইবন আব্বাসের বর্ণনায় নবী ﷺ কয়েকজন সাহাবিকে নিয়ে উকাযের বাজারের দিকে যাচ্ছিলেন, আর পথে নাখলে তাঁদের নিয়ে ফজরের নামাজ পড়ছিলেন। ইবন কাসীর ইমাম আহমাদ থেকে যুবাইরের একটি বর্ণনাও আনেন, যাতে ঘটনাটি নাখলায় ইশার নামাজের সময়। তিনি জানিয়ে দেন, এটি শুধু আহমাদই বর্ণনা করেছেন। কুরতুবীর নিজের আলোচনায় প্রথমে রাতের নামাজের কথা, পরে ফজরের। এসব বর্ণনার মিল দুই জায়গায়: নাখলা উপত্যকা, আর নামাজে দাঁড়িয়ে কুরআন পড়তে থাকা নবী ﷺ।"
          }
        ]
      },
      {
        "h": {
          "en": "He Neither Recited Nor Saw",
          "bn": "তিনি পড়েও শোনাননি, দেখেনওনি"
        },
        "p": [
          {
            "en": "Sahih Muslim 449 opens with a sentence from Ibn 'Abbas (RA) that bears directly on this verse: “The Messenger of Allah (ﷺ) neither recited the Qur'an to the Jinn nor did he see them.” The report then tells of the sky barred to the devils and their search east and west, the story already quoted in full from al-Bukhari under 72:8 and not retold here. Muslim placed it in his Sahih, and that placement is his grading. For this verse its weight lies in that first line.",
            "bn": "সহীহ মুসলিম ৪৪৯ শুরু হয় ইবন আব্বাস (রাঃ)-এর এমন একটি বাক্য দিয়ে, যা সরাসরি এ আয়াতের সঙ্গে যুক্ত: “রাসূলুল্লাহ ﷺ জিনদের কুরআন পড়ে শোনাননি, তাদের দেখেনওনি।” এরপর বর্ণনাটি বলে শয়তানদের জন্য আকাশ বন্ধ হয়ে যাওয়া আর পূর্ব-পশ্চিমে তাদের খোঁজাখুঁজির কথা। সে কাহিনি বুখারী থেকে পুরোটা ৭২:৮ আয়াতের আলোচনায় এসেছে, এখানে আর বলা হলো না। মুসলিম একে নিজের সহীহ গ্রন্থে রেখেছেন, সেটাই তাঁর মূল্যায়ন। এ আয়াতের জন্য বর্ণনাটির ওজন ওই প্রথম বাক্যেই।"
          },
          {
            "en": "At-Tabari carries the same point from Ibn 'Abbas by another chain: the Prophet ﷺ did not know they had listened to him as he recited. Ibn Kathir adds al-Hasan al-Basri: he was not aware of their affair until Allah sent down to him the news of them. On this reading the listening ran one way. The jinn heard a man at prayer who did not know they were there, and he learned of them by revelation, which is how Surat al-Jinn opens in 72:1: say, it has been revealed to me that a band of the jinn listened.",
            "bn": "তাবারী ভিন্ন সনদে ইবন আব্বাস থেকে একই কথা আনেন: নবী ﷺ কুরআন পড়ার সময় জানতেন না যে তারা শুনছে। ইবন কাসীর যোগ করেন হাসান বাসরীর কথা: আল্লাহ তাদের খবর নাজিল করার আগ পর্যন্ত তিনি তাদের ব্যাপারে টের পাননি। এই পাঠে শোনাটা ছিল একতরফা। নামাজরত এক ব্যক্তির তিলাওয়াত জিনেরা শুনল, তিনি জানতেনও না তারা আছে। পরে ওহীর মাধ্যমে তিনি তাদের কথা জানলেন। সূরা জিন ৭২:১ আয়াতে ঠিক এভাবেই শুরু হয়: বলো, আমার কাছে ওহী এসেছে যে জিনদের একটি দল মনোযোগ দিয়ে শুনেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Night He Was Missed",
          "bn": "যে রাতে তাঁকে পাওয়া যায়নি"
        },
        "p": [
          {
            "en": "A second report in Sahih Muslim, 450, comes from Ibn Mas'ud (RA), and it is quoted here whole: “Dawud reported from 'Amir who said: I asked 'Alqama if Ibn Mas'ud was present with the Messenger of Allah (ﷺ) on the night of the Jinn (the night when the Prophet met them). He (Ibn Mas'ud) said: No, but we were in the company of the Messenger of Allah (ﷺ) one night and we missed him. We searched for him in the valleys and the hills and said: He has either been taken away (by jinn) or has been secretly killed.",
            "bn": "সহীহ মুসলিমের দ্বিতীয় একটি বর্ণনা, ৪৫০, এসেছে ইবন মাসঊদ (রাঃ) থেকে। এখানে তার পুরোটা দেওয়া হলো: “দাউদ আমির থেকে বর্ণনা করেন, তিনি বলেন: আমি আলকামাকে জিজ্ঞেস করলাম, জিনের রাতে (যে রাতে নবী ﷺ তাদের সঙ্গে সাক্ষাৎ করেন) ইবন মাসঊদ কি রাসূলুল্লাহ ﷺ-এর সঙ্গে ছিলেন? তিনি (ইবন মাসঊদ) বললেন: না। তবে এক রাতে আমরা রাসূলুল্লাহ ﷺ-এর সঙ্গে ছিলাম, হঠাৎ তাঁকে আর পেলাম না। উপত্যকায় আর পাহাড়ি গিরিপথে তাঁকে খুঁজলাম। বললাম: হয় (জিনেরা) তাঁকে উড়িয়ে নিয়ে গেছে, নয়তো গোপনে হত্যা করা হয়েছে।"
          },
          {
            "en": "“We spent the worst night which people could ever spend. When it was dawn we saw him coming from the side of Hira'. We said: Messenger of Allah, we missed you and searched for you, but we could not find you and we spent the worst night which people could ever spend. He (the Holy Prophet) said: There came to me an inviter on behalf of the Jinn and I went along with him and recited to them the Qur'an. He then went along with us and showed us their traces and traces of their embers.",
            "bn": "“মানুষ যত খারাপ রাত কাটাতে পারে, আমরা তার মধ্যে সবচেয়ে খারাপ রাতটি কাটালাম। ভোর হলে দেখি তিনি হেরার দিক থেকে আসছেন। আমরা বললাম: হে আল্লাহর রাসূল, আপনাকে না পেয়ে আমরা খুঁজেছি, কিন্তু পাইনি, আর মানুষ যত খারাপ রাত কাটাতে পারে, তার মধ্যে সবচেয়ে খারাপ রাতটি কাটিয়েছি। তিনি বললেন: জিনদের পক্ষ থেকে এক আহ্বানকারী আমার কাছে এসেছিল। আমি তার সঙ্গে গেলাম এবং তাদের কুরআন পড়ে শোনালাম। এরপর তিনি আমাদের সঙ্গে নিয়ে গিয়ে তাদের চিহ্ন আর তাদের আগুনের চিহ্ন দেখালেন।"
          },
          {
            "en": "“They (the Jinn) asked him (the Holy Prophet) about their provision and he said: Every bone on which the name of Allah is recited is your provision. The time it will fall in your hand it would be covered with flesh, and the dung of (the camels) is fodder for your animals. The Messenger of Allah (ﷺ) said: Don't perform istinja with these (things) for these are the food of your brothers (Jinn).” Muslim placed it in his Sahih. Here, the Prophet ﷺ went deliberately, at an inviter's call, and recited.",
            "bn": "“তারা (জিনেরা) তাঁর কাছে নিজেদের খাবারের কথা জিজ্ঞেস করল। তিনি বললেন: যে হাড়ের উপর আল্লাহর নাম নেওয়া হয়েছে, তা তোমাদের খাবার। তোমাদের হাতে পড়ামাত্র তা গোশতে ভরে যাবে। আর (উটের) গোবর তোমাদের পশুর খাদ্য। রাসূলুল্লাহ ﷺ বললেন: এগুলো দিয়ে ইসতিনজা কোরো না, কারণ এ তোমাদের (জিন) ভাইদের খাবার।” মুসলিম একে তাঁর সহীহ গ্রন্থে রেখেছেন। এখানে নবী ﷺ এক আহ্বানকারীর ডাকে জেনে-বুঝে গিয়েছিলেন এবং কুরআন পড়ে শুনিয়েছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Occasions, Not One",
          "bn": "একটি নয়, দুটি ঘটনা"
        },
        "p": [
          {
            "en": "At-Tabari sets out the disagreement without settling it. On how they came, some said they came to learn what had changed in the sky, the Prophet ﷺ unaware of them, as from Ibn 'Abbas and al-Hasan; others said he was commanded to recite to them and they were gathered for him, as Qatada reports. On where, Ibn Mas'ud said al-Hajun in Makkah, others Nakhlah. He also notes that Ibn 'Abbas's report of the Prophet ﷺ making the seven messengers cannot sit with his report that he did not know of them, unless he learned of them before they left, and that is not in the report.",
            "bn": "তাবারী মতভেদটা সাজিয়ে দেন, মীমাংসা করেন না। তারা কীভাবে এসেছিল? কেউ বলেন, আকাশে কী বদলাল তা জানতে এসেছিল, নবী ﷺ টেরও পাননি, যেমন ইবন আব্বাস ও হাসান থেকে বর্ণিত। অন্যরা বলেন, তাঁকে তাদের কুরআন শোনানোর আদেশ দেওয়া হয়েছিল এবং তাদের তাঁর জন্য জড়ো করা হয়েছিল, যেমন কাতাদা বর্ণনা করেন। কোথায়? ইবন মাসঊদ বলেন মক্কার হাজূনে, অন্যরা বলেন নাখলায়। তাবারী আরও দেখান, নবী ﷺ ৭ জনকে দূত বানিয়েছিলেন, ইবন আব্বাসের এ বর্ণনা তাঁরই আরেক বর্ণনার সঙ্গে মেলে না, যেখানে নবী ﷺ তাদের কথা জানতেন না। মেলে কেবল যদি তারা ফিরে যাওয়ার আগে তিনি জেনে থাকেন, কিন্তু বর্ণনাটিতে সে কথা নেই।"
          },
          {
            "en": "Ibn Kathir reads that pair as Ibn 'Abbas narrating both stories, and offers the reconciliation: perhaps the first time they heard him without his perceiving them, as Ibn 'Abbas said, and afterwards came to him, as Ibn Mas'ud narrated. He also allows that the Prophet ﷺ went out alone the first time and with Ibn Mas'ud on a later night. Al-Qurtubi concludes that, on this reckoning, the night of the jinn was two nights. Ma'arif al-Qur'an says the narrations describe different incidents at different times, so they do not contradict each other.",
            "bn": "ইবন কাসীর এই দুই বর্ণনাকে দেখেন এভাবে যে ইবন আব্বাস দুটি ঘটনাই বর্ণনা করেছেন। তিনি সমন্বয়ের পথও দেখান: হয়তো প্রথমবার জিনেরা তাঁর অজান্তে তাঁর তিলাওয়াত শুনেছিল, যেমন ইবন আব্বাস বলেন। পরে তারা দল বেঁধে তাঁর কাছে এসেছিল, যেমন ইবন মাসঊদ বর্ণনা করেন। তিনি এ সম্ভাবনাও রাখেন যে প্রথমবার নবী ﷺ একাই গিয়েছিলেন, আর পরের কোনো রাতে ইবন মাসঊদ সঙ্গে ছিলেন। কুরতুবীর সিদ্ধান্ত, এ হিসাবে জিনের রাত ছিল দুটি। মাআরিফুল কুরআন বলে, বর্ণনাগুলো ভিন্ন ভিন্ন সময়ের ভিন্ন ঘটনার, তাই এগুলোর মধ্যে কোনো বিরোধ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Hush, They Told One Another",
          "bn": "একে অন্যকে বলল: চুপ"
        },
        "p": [
          {
            "en": "Fa-lamma hadaruhu: and when they attended it. Al-Qurtubi gives two readings of the pronoun: they came into the Prophet's presence, or they came to the Qur'an and the hearing of it. Qalu ansitu: they said, be silent. At-Tabari and the Muyassar take it as one saying to another, be quiet so that we may hear the Qur'an. Zirr ibn Hubaysh, in at-Tabari, gives the word they used: sah, hush. Ibn Kathir records the same word from Ibn Mas'ud.",
            "bn": "ফালাম্মা হাদারূহু: যখন তারা সেখানে উপস্থিত হলো। সর্বনামটির দুটি অর্থ কুরতুবী উল্লেখ করেন। তারা নবী ﷺ-এর কাছে উপস্থিত হলো, অথবা কুরআন আর তা শোনার কাছে উপস্থিত হলো। কালূ আনসিতূ: তারা বলল, চুপ করো। তাবারী ও মুয়াসসার বলেন, তারা একে অন্যকে বলল: চুপ থাকো, যাতে আমরা কুরআন শুনতে পারি। তাবারীর বর্ণনায় যির ইবন হুবাইশ তাদের মুখের শব্দটাই জানিয়ে দেন: সাহ, অর্থাৎ চুপ! ইবন কাসীর একই শব্দ ইবন মাসঊদ থেকে আনেন।"
          },
          {
            "en": "At-Tabari quotes Qatada's comment: the group knew they would not understand until they fell silent. Al-Baghawi has them say, be quiet, so that nothing comes between us and the listening; they were so eager, he adds, that they nearly fell on top of each other. The verse records no question put to the reciter and no objection raised. The first word it reports from these listeners is an instruction they gave themselves.",
            "bn": "তাবারী কাতাদার মন্তব্য উদ্ধৃত করেন: দলটি জানত, চুপ না করলে তারা কিছুই বুঝবে না। বাগাভীর বর্ণনায় তারা বলে, চুপ করো, যাতে আমাদের আর শোনার মাঝে কিছুই আড়াল না হয়। তিনি যোগ করেন, আগ্রহের চোটে তারা প্রায় একে অন্যের উপর পড়ে যাচ্ছিল। তিলাওয়াতকারীর কাছে কোনো প্রশ্ন, কোনো আপত্তি, আয়াতে কিছুই নেই। এই শ্রোতাদের মুখ থেকে আয়াত প্রথম যে কথা জানায়, তা নিজেদের প্রতি নিজেদেরই নির্দেশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Finished, Then Homeward",
          "bn": "পড়া শেষে ঘরের পথে"
        },
        "p": [
          {
            "en": "Fa-lamma qudiya: and when it was finished. At-Tabari explains it as the Prophet ﷺ finishing his reading and recitation, and records from Ibn 'Abbas, by another chain, that it means when he finished the prayer. Al-Qurtubi notes a reading qada, in the active voice, with the Prophet ﷺ as its subject. Wallaw ila qawmihim mundhirin: they turned back to their people as warners. At-Tabari explains it as warning them of Allah's punishment for disbelieving in Him.",
            "bn": "ফালাম্মা কুদিয়া: যখন শেষ হলো। তাবারী এর ব্যাখ্যা দেন, নবী ﷺ যখন পড়া ও তিলাওয়াত শেষ করলেন। ভিন্ন সনদে ইবন আব্বাস থেকে তিনি আনেন, এর অর্থ যখন তিনি নামাজ শেষ করলেন। কুরতুবী একটি কিরাআতের কথা জানান, কাদা, কর্তৃবাচ্যে, যার কর্তা নবী ﷺ। ওয়াল্লাও ইলা কাওমিহিম মুনযিরীন: তারা নিজেদের সম্প্রদায়ের কাছে সতর্ককারী হয়ে ফিরে গেল। তাবারীর ব্যাখ্যায়, আল্লাহকে অস্বীকার করলে তাঁর আযাব আসবে, এই বলে তারা সতর্ক করছিল।"
          },
          {
            "en": "As-Sa'di says they had taken it in and it had marked them, so they went out of sincere counsel for their people and to establish Allah's proof over them, and Allah appointed them as a help to His Messenger in spreading his call among the jinn. Al-Baghawi has them warning by the Messenger's command. Al-Qurtubi reads 46:31, respond to the caller of Allah and believe in him, as proof that they believed, for otherwise they would not have warned. What they said fills 46:30 to 46:32.",
            "bn": "সা'দী বলেন, তারা কথাগুলো আত্মস্থ করেছিল, আর তা তাদের মনে দাগ কেটেছিল। তাই নিজেদের লোকদের প্রতি আন্তরিক কল্যাণকামনা থেকে এবং তাদের উপর আল্লাহর হুজ্জত কায়েম করতে তারা ফিরে গেল। আল্লাহ তাদের নিযুক্ত করলেন জিনদের মধ্যে রাসূলের দাওয়াত ছড়ানোর কাজে তাঁর সহায়ক হিসেবে। বাগাভীর মতে তারা সতর্ক করছিল রাসূলের নির্দেশে। কুরতুবী ৪৬:৩১ আয়াতকে প্রমাণ হিসেবে নেন যে তারা ঈমান এনেছিল: আল্লাহর আহ্বানকারীর ডাকে সাড়া দাও, তাঁর প্রতি ঈমান আনো। ঈমান না আনলে তারা সতর্ক করত না। তারা কী বলেছিল, তা আছে ৪৬:৩০ থেকে ৪৬:৩২ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Silence Before Understanding",
          "bn": "বোঝার আগে নীরবতা"
        },
        "p": [
          {
            "en": "The lesson here rests on what the verse says, not on what is unknown about the jinn. Listeners who had come for another reason heard the Qur'an, and the first thing they did was quiet each other. Qatada's line gives the reason: there was no understanding until there was silence. Listening in this verse is chosen and kept, even enforced among companions. It is not a sound passing somewhere in the background while the mind is elsewhere.",
            "bn": "এখানকার শিক্ষা দাঁড়িয়ে আছে আয়াতে যা বলা আছে তার উপর, জিনদের সম্পর্কে যা অজানা তার উপর নয়। অন্য কারণে আসা কিছু শ্রোতা কুরআন শুনল, আর প্রথমেই তারা একে অন্যকে চুপ করাল। কারণটা কাতাদার কথায় আছে: চুপ না হওয়া পর্যন্ত বোঝা আসে না। এ আয়াতে শোনা মানে বেছে নেওয়া আর ধরে রাখা মনোযোগ, সঙ্গীদের মধ্যে একে অন্যকে মনে করিয়ে দিয়ে। মন অন্য কোথাও রেখে পেছনে বাজতে থাকা কোনো আওয়াজ এ শোনা নয়।"
          },
          {
            "en": "Recitation surrounds many of us now, in prayer, in cars, from phones left playing. The verse's order is plain: come near, fall quiet, hear it through to the end, then carry it home as sincere counsel and not as a weapon. The passage before it shows the other path, with hearing, sight and hearts given and left unused. What separated the two was what each listener did with a moment of silence.",
            "bn": "তিলাওয়াত এখন আমাদের অনেকের চারপাশেই বাজে: নামাজে, গাড়িতে, চালু রেখে দেওয়া ফোনে। আয়াতের ধাপগুলো সহজ। কাছে আসুন, চুপ হোন, শেষ পর্যন্ত শুনুন। তারপর যা শুনলেন তা আন্তরিক নসিহত হিসেবে ঘরে নিয়ে যান, অস্ত্র হিসেবে নয়। আগের আয়াতগুলো অন্য পথটাও দেখায়: কান, চোখ আর অন্তর পেয়েও কাজে না লাগানো। দুই পথের তফাত গড়ে দিল একটিই জিনিস, নীরবতার এক মুহূর্তকে কে কীভাবে কাজে লাগাল।"
          }
        ]
      }
    ]
  },
  "46:30": {
    "sections": [
      {
        "h": {
          "en": "The Warners Find Their Words",
          "bn": "সতর্ককারীদের মুখে প্রথম কথা"
        },
        "p": [
          {
            "en": "Qalu ya qawmana: they said, O our people. The previous verse ended with a small band of jinn turning back to their people as warners, and this one gives the warning its words. Ibn Kathir opens his comment on exactly that note: Allah now explains how the jinn warned their people, and tells it in their own voice. At-Tabari frames it the same way. This is what those who had been turned toward the Messenger ﷺ said to their people when they went back to them from his presence.",
            "bn": "কালূ ইয়া কাওমানা: তারা বলল, হে আমাদের সম্প্রদায়। আগের আয়াত শেষ হয়েছিল এই কথায় যে জিনদের ছোট দলটি সতর্ককারী হয়ে নিজেদের লোকদের কাছে ফিরে গেল। এ আয়াত সেই সতর্কবাণীকে ভাষা দেয়। ইবন কাসীর তাঁর ব্যাখ্যা শুরুই করেন এ কথা দিয়ে: জিনেরা নিজেদের লোকদের কীভাবে সতর্ক করেছিল, আল্লাহ এখানে তা খুলে বলছেন, তাদেরই মুখের কথায়। তাবারীও একইভাবে দেখেন। রাসূলুল্লাহ ﷺ-এর দিকে যাদের ফেরানো হয়েছিল, তাঁর কাছ থেকে নিজেদের লোকদের কাছে ফিরে গিয়ে তারা এ কথাগুলো বলেছিল।"
          },
          {
            "en": "The speech runs on beyond this verse. In 46:31 the same speakers call their people to answer Allah's caller and believe in him, and 46:32 closes their words with a warning against refusing him. Here the jinn do something more basic first. Before they ask anything of their people, they describe what they heard. Four things are said about it: it is a book, it was sent down after Musa (AS), it confirms what came before it, and it guides to the truth and to a straight path.",
            "bn": "কথা এই আয়াতেই থামেনি। ৪৬:৩১ আয়াতে একই বক্তারা নিজেদের লোকদের ডাকে আল্লাহর আহ্বানকারীর ডাকে সাড়া দিতে আর তাঁর উপর ঈমান আনতে। ৪৬:৩২ আয়াতে তাদের কথা শেষ হয় তাঁকে প্রত্যাখ্যান করার বিরুদ্ধে সতর্কবাণী দিয়ে। এখানে জিনেরা তার আগে আরও গোড়ার একটা কাজ করে। লোকদের কাছে কিছু চাওয়ার আগে তারা জানায়, কী শুনে এসেছে। তার সম্পর্কে চারটি কথা: সেটা কিতাব; মূসা (আঃ)-এর পরে নাজিল হয়েছে; আগে যা এসেছে তার সত্যতা স্বীকার করে; আর সত্যের দিকে ও সরল পথের দিকে পথ দেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Recitation Called a Book",
          "bn": "তিলাওয়াত শুনে কিতাবের নাম"
        },
        "p": [
          {
            "en": "Inna sami'na kitaban: we have heard a book. What they heard was a voice reciting, and the reports of how they came to hear it are gathered under the verse before. Yet they call it kitab, the word for revealed scripture, and say it was unzila, sent down. Al-Qurtubi identifies the book plainly as the Qur'an. The Muyassar restates the verse in nearly its own words, adding only that what came before it means the books of Allah which He sent down upon His messengers.",
            "bn": "ইন্না সামি'না কিতাবান: আমরা একটি কিতাব শুনেছি। তারা শুনেছিল একটি কণ্ঠের তিলাওয়াত। কীভাবে তারা শুনতে এল, সেসব বর্ণনা আগের আয়াতের আলোচনায় এসেছে। তবু তারা একে বলছে কিতাব, যে শব্দ আসমানি গ্রন্থের জন্য বলা হয়। আর বলছে উনযিলা, নাজিল করা হয়েছে। কুরতুবী সোজাসুজি বলেন, কিতাব মানে কুরআন। মুয়াসসার আয়াতটিকে প্রায় তার নিজের শব্দেই আবার বলে। শুধু এটুকু যোগ করে: আগে যা এসেছে মানে আল্লাহর সেই কিতাবগুলো, যা তিনি তাঁর রাসূলদের উপর নাজিল করেছিলেন।"
          },
          {
            "en": "At-Tabari closes his comment with a remark from Qatada on how quickly these listeners understood what they heard, together with something Qatada says he was told about where they had come from. It is a successor's remark, not a report from the Prophet ﷺ, and nothing here rests on it. The verse shows the point without it. One hearing was enough for them to name what they had heard, place it in the line of revelation, and say what it does.",
            "bn": "তাবারী তাঁর ব্যাখ্যা শেষ করেন কাতাদার একটি মন্তব্য দিয়ে। মন্তব্যটি এই শ্রোতারা কত দ্রুত বুঝে ফেলেছিল তা নিয়ে। সঙ্গে আছে তারা কোথা থেকে এসেছিল, সে বিষয়ে কাতাদা যা শুনেছেন বলে জানান। এটি একজন তাবিঈর মন্তব্য, নবী ﷺ থেকে আসা বর্ণনা নয়, আর এখানকার কোনো কথা এর উপর দাঁড়িয়ে নেই। মন্তব্য ছাড়াও আয়াতেই বিষয়টা দেখা যায়। একবার শুনেই তারা যা শুনেছে তার নাম দিতে পেরেছে, ওহির ধারায় তার জায়গা চিনেছে, আর সে কী করে তাও বলতে পেরেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "After Musa, Not After 'Isa",
          "bn": "মূসার পরে, ঈসার নাম নেই"
        },
        "p": [
          {
            "en": "Min ba'di Musa: after Musa. A reader expects a gap here, since the Injil was given to 'Isa (AS) between Musa (AS) and the Qur'an. Ibn Kathir takes up the question directly. They did not mention 'Isa, he says, because the Injil sent down to him contained admonitions and the softening of hearts, with only a little declaring things lawful and unlawful. In truth it was like a completion of the law of the Torah, so the Torah was the reference point, and for this reason they said, sent down after Musa.",
            "bn": "মিন বা'দি মূসা: মূসার পরে। পাঠক এখানে একটা ফাঁক টের পান। মূসা (আঃ) আর কুরআনের মাঝখানে তো ঈসা (আঃ)-কে ইনজীল দেওয়া হয়েছিল। ইবন কাসীর প্রশ্নটি সরাসরি তোলেন। তাঁর ব্যাখ্যা: তারা ঈসার কথা বলেনি, কারণ তাঁর উপর নাজিল হওয়া ইনজীলে ছিল উপদেশ আর হৃদয় নরম করার কথা, হালাল-হারামের বিধান ছিল অল্প। আসলে তা ছিল তাওরাতের শরিয়তের পরিপূরকের মতো। মূল ভিত্তি তাই তাওরাত, আর এ কারণেই তারা বলেছে, মূসার পরে নাজিল হয়েছে।"
          },
          {
            "en": "As-Sa'di gives the same reason in his own terms. The book of Musa, he writes, is the root of the Injil and the reference for the Children of Isra'il in the rulings of the law; the Injil completes and supplements it and changes some of its rulings. On this reading the jinn are not passing over 'Isa (AS). They name the scripture that served as the reference for the law, the root on which, in as-Sa'di's words, the Injil itself was built as a completion.",
            "bn": "সা'দী একই কারণ দেন নিজের ভাষায়। তিনি লেখেন, মূসার কিতাব ইনজীলের মূল, আর শরিয়তের বিধানে বনী ইসরাঈলের নির্ভরযোগ্য ভিত্তি। ইনজীল তাকে পূর্ণ করে, তার সঙ্গে যোগ করে, আর কিছু বিধান বদলায়। এ ব্যাখ্যায় জিনেরা ঈসা (আঃ)-কে এড়িয়ে যাচ্ছে না। তারা সেই কিতাবের নাম নিচ্ছে, যা ছিল বিধানের মূল ভিত্তি। সা'দীর ভাষায় ইনজীলও সেই মূলের উপরেই তার পরিপূরক হয়ে এসেছে।"
          },
          {
            "en": "Neither commentator says anything slighting about the Injil. Both describe it by what it carried: exhortation and the softening of hearts for Ibn Kathir, completion and amendment of the law for as-Sa'di. The words that follow, confirming what came before it, cover it as well. The only question these two commentators answer is why one name is spoken here and the other is left unsaid.",
            "bn": "দুজনের কেউই ইনজীল নিয়ে তুচ্ছ করার মতো কিছু বলেননি। দুজনেই ইনজীলের পরিচয় দেন তাতে যা ছিল তা দিয়ে। ইবন কাসীরের কাছে তা উপদেশ আর হৃদয় নরম করার বাণী, সা'দীর কাছে বিধানের পূর্ণতা আর সংশোধন। আয়াতের পরের কথা, আগে যা এসেছে তার সত্যতা স্বীকার, ইনজীলকেও ধরে। এ দুই মুফাসসির শুধু একটা প্রশ্নেরই জবাব দেন: এখানে একটি নাম কেন উচ্চারিত হলো, আর অন্যটি কেন হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Who the Listeners Were",
          "bn": "শ্রোতারা কারা ছিল"
        },
        "p": [
          {
            "en": "Other commentators answer the same question from the side of the listeners. Al-Qurtubi notes that they were believers in Musa (AS), then records from 'Ata' that they were Jews who then accepted Islam, and that this is why they said, sent down after Musa. Al-Baghawi carries the same from 'Ata' in a single line: their religion was Judaism, and so they spoke as they did. Al-Qurtubi then adds a different explanation from Ibn 'Abbas: the jinn had not heard about 'Isa (AS), and so they said, after Musa.",
            "bn": "অন্য মুফাসসিরেরা একই প্রশ্নের জবাব খোঁজেন শ্রোতাদের দিক থেকে। কুরতুবী বলেন, তারা মূসা (আঃ)-এর উপর ঈমান রাখত। তারপর আতা থেকে বর্ণনা করেন: তারা ছিল ইহুদি, পরে ইসলাম গ্রহণ করে, আর সে কারণেই বলেছে, মূসার পরে নাজিল হয়েছে। বাগাভী আতা থেকে একই কথা আনেন এক লাইনে: তাদের ধর্ম ছিল ইহুদি ধর্ম, তাই তারা এভাবে বলেছে। এরপর কুরতুবী ইবন আব্বাস (রাঃ) থেকে ভিন্ন একটি ব্যাখ্যা যোগ করেন: ঈসা (আঃ)-এর খবর জিনদের কানে পৌঁছায়নি, তাই তারা বলেছে, মূসার পরে।"
          },
          {
            "en": "Ma'arif al-Qur'an weighs the first of these and does not accept it. Some exegetes, it says, have taken the words after Musa to mean that these jinn were Jews, because the Injil is not mentioned; but no clear narration supports this inference, and leaving out the Injil is not sufficient proof. It offers another reason. The Injil follows the Torah in most of its commandments, while the Qur'an, like the Torah, is an independent book with its own commands, rules and regulations. The point, it suggests, was to say that the Qur'an stands on its own as the Torah does.",
            "bn": "মাআরিফুল কুরআন প্রথম ব্যাখ্যাটি যাচাই করে, এবং মেনে নেয় না। সেখানে বলা হয়েছে, কিছু মুফাসসির 'মূসার পরে' কথা থেকে ধরে নিয়েছেন এই জিনেরা ইহুদি ছিল, কারণ ইনজীলের নাম আসেনি। কিন্তু এ অনুমানের পক্ষে কোনো স্পষ্ট বর্ণনা নেই। ইনজীলের নাম না আসা তাদের ইহুদি হওয়ার যথেষ্ট প্রমাণ নয়। মাআরিফুল কুরআন অন্য একটি কারণ দেখায়। ইনজীল বেশির ভাগ বিধানে তাওরাতের অনুসারী। আর কুরআন তাওরাতের মতোই স্বতন্ত্র কিতাব, যার নিজস্ব হুকুম, নিয়ম আর বিধান আছে। সম্ভবত বলার উদ্দেশ্য ছিল এটাই: তাওরাতের মতো কুরআনও নিজ ভিত্তিতে দাঁড়ানো কিতাব।"
          },
          {
            "en": "So four answers stand side by side. Ibn Kathir and as-Sa'di say the Torah was the reference for the law. 'Ata', in al-Qurtubi and al-Baghawi, says the listeners were Jews. Ibn 'Abbas, in al-Qurtubi, says they had not heard of 'Isa. Ma'arif al-Qur'an rejects the second and reads the phrase as setting the Qur'an beside the Torah as an independent book. The verse does not choose among them, and they are left here as the commentators left them.",
            "bn": "তাহলে পাশাপাশি চারটি জবাব দাঁড়াল। ইবন কাসীর আর সা'দী বলেন, বিধানের মূল ভিত্তি ছিল তাওরাত। কুরতুবী ও বাগাভীতে আতার কথা: শ্রোতারা ছিল ইহুদি। কুরতুবীতে ইবন আব্বাস (রাঃ)-এর কথা: তারা ঈসার খবর শোনেনি। মাআরিফুল কুরআন দ্বিতীয় জবাবটি নাকচ করে, আর কথাটিকে পড়ে এভাবে যে কুরআনকে তাওরাতের পাশে স্বতন্ত্র কিতাব হিসেবে রাখা হচ্ছে। আয়াত নিজে এগুলোর কোনোটিকে বেছে নেয় না। মুফাসসিরেরা যেভাবে রেখে গেছেন, এখানেও সেভাবেই রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Who Kept the Secrets",
          "bn": "গোপন বার্তার সেই বাহক"
        },
        "p": [
          {
            "en": "Ibn Kathir supports his reading with a parallel. Waraqa ibn Nawfal, he says, spoke the same way when the Prophet ﷺ told him how Jibril had first come down to him, naming the Namus that used to come to Musa; Ibn Kathir gives no collection for it. The meeting is recorded in Sahih al-Bukhari, number 3, in the long report from 'A'isha (RA) on how revelation began, and there Waraqa's words are: “This is the same one who keeps the secrets (angel Gabriel) whom Allah had sent to Moses.”",
            "bn": "ইবন কাসীর নিজের ব্যাখ্যার পক্ষে একটি মিল দেখান। তিনি বলেন, ওয়ারাকা ইবন নাওফালও এভাবেই কথা বলেছিলেন, যখন নবী ﷺ তাঁকে জানালেন জিবরীল প্রথমবার কীভাবে তাঁর কাছে নেমে এসেছিলেন। ওয়ারাকা বলেছিলেন সেই নামূসের কথা, যিনি মূসার কাছে আসতেন। ইবন কাসীর এর কোনো সংকলনের নাম দেননি। সাক্ষাতের ঘটনাটি আছে সহীহ বুখারীর ৩ নম্বর হাদীসে, ওহির সূচনা নিয়ে আয়েশা (রাঃ)-এর দীর্ঘ বর্ণনায়। সেখানে ওয়ারাকার কথা: “ইনিই সেই নামূস, যাঁকে আল্লাহ মূসা (আঃ)-এর উপর নাজিল করেছিলেন।” (আমাদের অনুবাদ)"
          },
          {
            "en": "The same report describes Waraqa. In the time before Islam he had become a Christian; he wrote in Hebrew script and copied from the Gospel in Hebrew as much as Allah willed. A man who wrote from the Injil still reached for Musa (AS) when he wanted to name what had come to the Prophet ﷺ, and that is the likeness Ibn Kathir draws. Al-Bukhari places the report at the head of his Sahih, but it concerns the first revelation in the cave of Hira, not this verse, and no commentator here gives it as the verse's occasion.",
            "bn": "একই বর্ণনায় ওয়ারাকার পরিচয়ও আছে। জাহিলি যুগে তিনি খ্রিস্টান হয়েছিলেন। হিব্রু হরফে লিখতেন, আর আল্লাহ যতটা চেয়েছেন, ইনজীল থেকে হিব্রুতে লিখে রাখতেন। ইনজীল থেকে লেখা মানুষটিও নবী ﷺ-এর কাছে যা এসেছে তার নাম দিতে গিয়ে মূসা (আঃ)-এর কথাই তুললেন। ইবন কাসীর এই মিলটাই দেখান। বুখারী বর্ণনাটি রেখেছেন তাঁর সহীহের একেবারে শুরুতে। তবে এর বিষয় হেরা গুহায় প্রথম ওহি, এই আয়াত নয়, আর কোনো মুফাসসির একে এ আয়াতের শানে নুযূল বলেননি।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a sound hadith to it directly. The reports of the jinn's listening, from Ibn 'Abbas and Ibn Mas'ud (RA), belong to the verse before, and the call to answer Allah's caller follows in the next. This verse is the jinn's own description of the book, and its weight rests on the words themselves.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই সরাসরি এ আয়াতের সঙ্গে কোনো সহীহ হাদীস জোড়েনি। জিনদের কুরআন শোনার বর্ণনাগুলো, ইবন আব্বাস ও ইবন মাসউদ (রাঃ) থেকে, আগের আয়াতের সঙ্গে যুক্ত। আল্লাহর আহ্বানকারীর ডাকে সাড়া দেওয়ার কথা আসে পরের আয়াতে। এ আয়াত কিতাব সম্পর্কে জিনদের নিজেদের বর্ণনা। এর ভার তাই শব্দগুলোর উপরেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Between Its Hands",
          "bn": "তার সামনে যা ছিল"
        },
        "p": [
          {
            "en": "Musaddiqan lima bayna yadayhi: confirming what was before it, literally what lies between its hands. At-Tabari explains it as confirming what came before it of Allah's books, which He sent down upon His messengers. Ibn Kathir says the same of the scriptures sent down before it upon the prophets, and the Muyassar keeps that wording. Al-Qurtubi, keeping to the phrase just before it, names a single book: it confirms what came before it of the Torah.",
            "bn": "মুসাদ্দিকাল লিমা বাইনা ইয়াদাইহি: আগে যা এসেছে তার সত্যায়নকারী। শাব্দিক অর্থে, যা তার দুই হাতের সামনে আছে। তাবারীর ব্যাখ্যা: আল্লাহ তাঁর রাসূলদের উপর আগে যে কিতাবগুলো নাজিল করেছেন, এটি সেগুলোর সত্যতা স্বীকার করে। ইবন কাসীরও বলেন, আগের নবীদের উপর নাজিল হওয়া কিতাবগুলোর কথা, আর মুয়াসসার সেই একই ভাষা রাখে। কুরতুবী পড়েন ঠিক আগের কথাটির সঙ্গে মিলিয়ে, আর একটি কিতাবের নাম নেন: এটি এর আগে আসা তাওরাতের সত্যতা স্বীকার করে।"
          },
          {
            "en": "The two glosses sit together without strain. The jinn had just named Musa (AS), so al-Qurtubi reads what was before it as the book they had just mentioned, while the others widen it to every revealed book. Either way, the Qur'an is presented here not as a rival to what came before but as its confirmation. The first claim the jinn make about the new book's content is that it agrees with the revelation that preceded it.",
            "bn": "দুই ব্যাখ্যা একসঙ্গে চলতে কোনো অসুবিধা নেই। জিনেরা এইমাত্র মূসা (আঃ)-এর নাম নিয়েছে। তাই কুরতুবী 'আগে যা এসেছে' বলতে সেই কিতাবটিকেই বোঝেন, যার কথা এইমাত্র এল। অন্যরা একে ছড়িয়ে দেন সব আসমানি কিতাবে। যেভাবেই পড়া হোক, কুরআন এখানে আগের কিতাবের প্রতিদ্বন্দ্বী হয়ে আসেনি, এসেছে তার সত্যায়ন হয়ে। নতুন কিতাবের বিষয়বস্তু নিয়ে জিনদের প্রথম দাবি এটাই: আগের ওহির সঙ্গে এর মিল আছে।"
          },
          {
            "en": "That shapes how the earlier scriptures are spoken of. In these commentaries the Torah and the Injil are named with respect, as books Allah sent down upon His messengers. The verse gives no ground for mocking those books or the communities that hold them. It describes listeners who measured a new recitation against the revelation they already knew, and found that it confirmed it.",
            "bn": "আগের কিতাবগুলো নিয়ে কীভাবে কথা বলা উচিত, এখান থেকে তার একটা ধারা মেলে। এই তাফসীরগুলোতে তাওরাত আর ইনজীলের নাম আসে সম্মানের সঙ্গে, আল্লাহ তাঁর রাসূলদের উপর যে কিতাব নাজিল করেছেন সেভাবে। ওই কিতাবগুলোকে বা সেগুলোর অনুসারী সম্প্রদায়কে উপহাস করার কোনো ভিত্তি এ আয়াত দেয় না। আয়াতটি এমন শ্রোতাদের কথা বলে, যারা নতুন তিলাওয়াতকে আগে জানা ওহির সঙ্গে মিলিয়ে দেখেছে, আর দেখেছে যে তা সেই ওহিরই সত্যায়ন করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Truth in Belief, Straightness in Deed",
          "bn": "বিশ্বাসে সত্য, আমলে সোজা পথ"
        },
        "p": [
          {
            "en": "Yahdi ila al-haqqi wa-ila tariqin mustaqim: it guides to the truth and to a straight path. Why two objects? Ibn Kathir divides them. To the truth means in belief and in what is reported; to a straight path means in deeds. The Qur'an, he says, holds two kinds of content, report and demand: its reports are true and its demands are just. He cites 6:115 for this, and 9:33, explaining guidance there as beneficial knowledge and the religion of truth as righteous action.",
            "bn": "ইয়াহদী ইলাল হাক্কি ওয়া ইলা তারীকিম মুস্তাকীম: সত্যের দিকে আর সরল পথের দিকে পথ দেখায়। দুটি গন্তব্য কেন? ইবন কাসীর দুটোকে ভাগ করে দেখান। সত্যের দিকে মানে বিশ্বাসে আর সংবাদে, সরল পথের দিকে মানে আমলে। তাঁর মতে কুরআনে দুই ধরনের কথা আছে: খবর আর হুকুম। তার খবর সত্য, তার হুকুম ন্যায়। এর প্রমাণে তিনি ৬:১১৫ উল্লেখ করেন, আর ৯:৩৩। সেখানে হিদায়াত মানে উপকারী জ্ঞান, আর সত্য দীন মানে নেক আমল।"
          },
          {
            "en": "At-Tabari reads the pair a little differently. To the truth means it directs to what is right and points to whatever holds Allah's pleasure; to a straight path means a road with no crookedness in it, and that, he says, is Islam. Al-Qurtubi glosses the first as the religion of truth and the second as the upright religion of Allah. The Muyassar pairs the truth with what is right and calls the path sound as well as straight.",
            "bn": "তাবারী জোড়াটা একটু অন্যভাবে পড়েন। সত্যের দিকে মানে, সঠিক জিনিসের দিকে পথ দেখায়, আর যাতে আল্লাহর সন্তুষ্টি আছে সেদিকে নির্দেশ করে। সরল পথ মানে এমন পথ যাতে কোনো বাঁক নেই, আর তাঁর কথায় সেটা ইসলাম। কুরতুবী প্রথমটির ব্যাখ্যা দেন সত্য দীন, দ্বিতীয়টির আল্লাহর সুদৃঢ় দীন। মুয়াসসার সত্যের পাশে রাখে সঠিকতাকে, আর পথকে বলে সরল তো বটেই, নির্ভুলও।"
          },
          {
            "en": "As-Sa'di joins both halves to their end. The truth, for him, is what is right in every matter, whether something asked of us or something told to us. The straight path is the road that brings a person to Allah and to His Garden, through knowledge of Allah, of His rulings in religion and of His rulings of recompense. The commentators differ here in emphasis rather than in substance: belief and deed for Ibn Kathir, the right and Islam for at-Tabari, a road that arrives for as-Sa'di.",
            "bn": "সা'দী দুটো অংশকে জুড়ে দেন তাদের শেষ গন্তব্যের সঙ্গে। তাঁর কাছে সত্য মানে প্রতিটি বিষয়ে যা সঠিক, আমাদের কাছে যা চাওয়া হয়েছে তাতেও, যা জানানো হয়েছে তাতেও। আর সরল পথ সেটাই, যা মানুষকে আল্লাহর কাছে আর তাঁর জান্নাতে পৌঁছে দেয়। সেই পথ চলে আল্লাহকে জানার ভেতর দিয়ে, তাঁর দীনের বিধান আর প্রতিদানের বিধান জানার ভেতর দিয়ে। মুফাসসিরদের পার্থক্য এখানে মূল কথায় নয়, জোর দেওয়ার জায়গায়। ইবন কাসীরের কাছে বিশ্বাস আর আমল, তাবারীর কাছে সঠিকতা আর ইসলাম, সা'দীর কাছে এমন পথ যা গন্তব্যে পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Carrying the Recitation Home",
          "bn": "শোনা কথা ঘরে নিয়ে যাওয়া"
        },
        "p": [
          {
            "en": "Ibn Kathir brings Surat al-Jinn into his comment on this passage, at 72:1, 72:2 and 72:19. The account in this verse has its own shape. The jinn name the book, place it after Musa (AS), say that it confirms, and say where it leads. Only then, in 46:31, do they ask their people to answer and believe. The description comes before the request.",
            "bn": "এই অংশের ব্যাখ্যায় ইবন কাসীর সূরা জিন টেনে আনেন, ৭২:১, ৭২:২ ও ৭২:১৯ আয়াত। এ আয়াতের বর্ণনার নিজস্ব একটা গড়ন আছে। জিনেরা কিতাবের নাম বলে, মূসা (আঃ)-এর পরে তার জায়গা দেখায়, বলে যে তা সত্যায়ন করে, আর বলে কোথায় পৌঁছে দেয়। তারপরেই কেবল, ৪৬:৩১ আয়াতে, তারা নিজেদের লোকদের সাড়া দিতে আর ঈমান আনতে বলে। চাওয়ার আগে আসে পরিচয়।"
          },
          {
            "en": "That order carries a lesson that needs no report behind it. These listeners did not come home with a story about themselves or an argument about the reciter. They came back able to say what the book is and what it does. Many of us hear the Qur'an every day. The verse asks whether we could do what they did: say, in a few honest sentences, what we heard, which belief it set right and which deed it straightened.",
            "bn": "এই ক্রমের ভেতরেই একটা শিক্ষা আছে, যার জন্য আলাদা কোনো বর্ণনা লাগে না। এই শ্রোতারা ঘরে ফিরে নিজেদের নিয়ে গল্প শোনায়নি, তিলাওয়াতকারীকে নিয়ে তর্কও তোলেনি। ফিরেছে এটুকু বলতে পারার মতো হয়ে: কিতাবটা কী, আর সে কী করে। আমাদের অনেকেই প্রতিদিন কুরআন শুনি। আয়াতটি প্রশ্ন রাখে, আমরা কি তাদের মতো পারি? কয়েকটা সৎ বাক্যে বলতে পারি, কী শুনলাম, কোন বিশ্বাসটা তাতে ঠিক হলো, কোন আমলটা সোজা হলো?"
          },
          {
            "en": "Their report also begins with respect for what came before. A listener who meets the Qur'an this way has no need to diminish Musa (AS) or 'Isa (AS) in order to honour it, because the verse's own claim is that it confirms. What it asks of whoever hears it is simpler and harder: the truth in what we hold, and the straight road in what we do, carried home to the people we live among.",
            "bn": "তাদের খবরের শুরুতেও আছে আগে যা এসেছে তার প্রতি সম্মান। এভাবে যে শ্রোতা কুরআনের মুখোমুখি হয়, কুরআনকে সম্মান করতে তার মূসা (আঃ) বা ঈসা (আঃ)-কে ছোট করার দরকার পড়ে না। কারণ আয়াতের নিজের দাবিই হলো, কুরআন সত্যায়ন করে। শ্রোতার কাছে সে যা চায় তা সহজও, কঠিনও। বিশ্বাসে সত্য, আমলে সরল পথ। আর সেটা নিয়ে ফিরে যাওয়া যাদের মাঝে আমরা থাকি, তাদের কাছে।"
          }
        ]
      }
    ]
  },
  "46:31": {
    "sections": [
      {
        "h": {
          "en": "The Request After the Reason",
          "bn": "আগে কারণ, তারপর অনুরোধ"
        },
        "p": [
          {
            "en": "Ya qawmana ajibu da'iya Allahi wa aminu bihi: O our people, answer the caller of Allah and believe in him. The listeners of 46:29 are still speaking, and they open with the same address they used in 46:30. At-Tabari introduces the words as Allah's report of what this band of jinn said to their own kind. Two things are asked, to answer and to believe. Two things are promised in return, forgiveness of sins and shelter from a painful punishment.",
            "bn": "ইয়া কাওমানা আজীবূ দাঈয়াল্লাহি ওয়া আমিনূ বিহী: হে আমাদের সম্প্রদায়, আল্লাহর দিকে যিনি ডাকেন তাঁর ডাকে সাড়া দাও, আর তাঁর প্রতি ঈমান আনো। ৪৬:২৯ আয়াতের সেই শ্রোতারাই এখনো কথা বলছে। ৪৬:৩০ আয়াতে যে সম্বোধনে তারা শুরু করেছিল, এখানেও সেই একই সম্বোধন। তাবারী কথাগুলোর পরিচয় দেন এভাবে: জিনদের এই দলটি নিজেদের জাতিকে যা বলেছিল, আল্লাহ তা জানাচ্ছেন। চাওয়া হয়েছে দুটি জিনিস: সাড়া দেওয়া আর ঈমান আনা। বিনিময়ে কথা দেওয়া হয়েছে দুটি: গুনাহ মাফ, আর যন্ত্রণাদায়ক আযাব থেকে আশ্রয়।"
          },
          {
            "en": "As-Sa'di notices where the request falls. When they had praised the Qur'an and made clear its place and its rank, he says, they called their people to faith in it. The reflection on 46:30 follows that description of the Book. Here the speech turns from what the Book is to what its hearers should do about it. It comes from their own, after a reason has been given, and it says straight away what whoever accepts will receive.",
            "bn": "অনুরোধটা কোন জায়গায় এসেছে, সা'দী তা খেয়াল করেন। তিনি বলেন, কুরআনের প্রশংসা করে, তার স্থান আর মর্যাদা বুঝিয়ে দিয়ে তবেই তারা সম্প্রদায়কে এর প্রতি ঈমান আনতে ডাকল। কিতাবের সেই বর্ণনা আছে ৪৬:৩০ আয়াতের আলোচনায়। এখানে কথা মোড় নেয়। কিতাবটি কী, তা বলা হয়ে গেছে, এবার শুনে কী করতে হবে। এ ডাক দিচ্ছে আপনজনেরা, কারণটা আগে জানিয়ে। আর যে সাড়া দেবে সে কী পাবে, সেটাও সঙ্গে সঙ্গে বলে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "He Calls Only to His Lord",
          "bn": "যিনি ডাকেন শুধু রবের দিকে"
        },
        "p": [
          {
            "en": "Who is da'iya Allah, the caller of Allah? Al-Qurtubi and al-Baghawi answer with a name: Muhammad ﷺ. At-Tabari gives the command in full: answer the Messenger of Allah, Muhammad ﷺ, in what he calls you to of obedience to Allah. The Muyassar words it almost the same way. So the answer asked for is more than a polite reply to a speaker; it is taking up what he calls to. The title returns in the warning of 46:32, where more is said about the call.",
            "bn": "দাঈয়াল্লাহ, আল্লাহর দিকে আহ্বানকারী, তিনি কে? কুরতুবী আর বাগাভী নাম ধরেই জবাব দেন: মুহাম্মাদ ﷺ। তাবারী নির্দেশটি পুরো খুলে বলেন: আল্লাহর রাসূল মুহাম্মাদ ﷺ আল্লাহর আনুগত্যের যে ডাক দিচ্ছেন, তাতে সাড়া দাও। মুয়াসসারের ভাষাও প্রায় একই। তাই যে সাড়া চাওয়া হচ্ছে, তা বক্তার কথায় ভদ্রতা করে মাথা নাড়া নয়। তিনি যেদিকে ডাকছেন, সেদিকে এগিয়ে যাওয়াই সাড়া। ৪৬:৩২ আয়াতের সতর্কবাণীতে একই উপাধি আবার আসে, এই ডাকের কথা সেখানে আরও আছে।"
          },
          {
            "en": "As-Sa'di hears something in the title itself. The caller of Allah, he explains, is the one who calls only to his Lord. He does not call you to some aim of his own, nor to a desire. He calls you to your Lord, so that He may reward you and remove from you every evil and every hateful thing. This, as-Sa'di continues, is why they went on to speak of forgiveness and protection. Read this way, the promises say something about the caller too: all the gain he speaks of belongs to the one who answers.",
            "bn": "উপাধিটির ভেতরেই সা'দী একটা কথা শুনতে পান। তাঁর ব্যাখ্যায় আল্লাহর আহ্বানকারী তিনি, যিনি শুধু নিজের রবের দিকেই ডাকেন। নিজের কোনো মতলবের দিকে তিনি তোমাদের ডাকেন না, খেয়ালখুশির দিকেও না। ডাকেন তোমাদের রবের দিকে, যেন তিনি তোমাদের সওয়াব দেন আর সব অকল্যাণ ও অপছন্দের জিনিস তোমাদের থেকে সরিয়ে দেন। সা'দী বলেন, এ কারণেই তারা এরপর ক্ষমা আর আশ্রয়ের কথা তুলেছে। এভাবে পড়লে প্রতিশ্রুতি দুটি আহ্বানকারী সম্পর্কেও কিছু বলে: যে লাভের কথা তিনি শোনান, তার সবটাই তার, যে সাড়া দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Messenger, Two Kinds",
          "bn": "দুই জাতির এক রাসূল"
        },
        "p": [
          {
            "en": "If jinn tell jinn to answer Muhammad ﷺ, then he was sent to them as well. Al-Qurtubi and Ibn Kathir draw this from the verse, and al-Baghawi says the same. Ibn Kathir gives the grounds: he called both kinds to Allah, and he recited to the jinn the surah that addresses the two together, with their duties, the promise made to them and the threat, and that is Surat ar-Rahman. Al-Qurtubi and al-Baghawi add a remark of Muqatil, that Allah sent no prophet to jinn and humans together before him.",
            "bn": "জিনেরা যখন জিনদের বলে মুহাম্মাদ ﷺ-এর ডাকে সাড়া দিতে, তখন বোঝা যায় তিনি তাদের কাছেও প্রেরিত। কুরতুবী ও ইবন কাসীর আয়াত থেকেই এ কথা বের করেন, বাগাভীও একই কথা বলেন। ইবন কাসীর ভিত্তিটাও বলেন। নবী ﷺ দুই জাতিকেই আল্লাহর দিকে ডেকেছেন। আর জিনদের সামনে পড়েছেন সেই সূরা, যেখানে দুই দলকে একসঙ্গে সম্বোধন করা হয়েছে, আছে তাদের দায়িত্ব, তাদের জন্য ওয়াদা আর হুঁশিয়ারি। সেটি সূরা আর-রহমান। কুরতুবী ও বাগাভী মুকাতিলের একটি কথাও আনেন: তাঁর আগে আল্লাহ কোনো নবীকে জিন ও মানুষ দুই জাতির কাছে পাঠাননি।"
          },
          {
            "en": "Al-Qurtubi supports Muqatil with a hadith of Jabir (RA) in Sahih Muslim (521), on five things given to the Prophet ﷺ and to no one before him. One of the five is that each prophet was sent to his own people, and he to every red and black, which Mujahid explains as jinn and humans. Its full wording is in the reflection on 72:13. Al-Qurtubi and al-Baghawi also relay from Ibn 'Abbas (RA), naming no collection, that some seventy of their people answered, which is only mentioned here.",
            "bn": "মুকাতিলের কথার পক্ষে কুরতুবী সহীহ মুসলিমের (৫২১) একটি হাদীস আনেন, জাবির (রাঃ) থেকে। তাতে আছে নবী ﷺ-কে দেওয়া পাঁচটি জিনিসের কথা, যা তাঁর আগে কেউ পাননি। পাঁচটির একটি হলো, অন্য নবীরা প্রেরিত হতেন নিজ নিজ জাতির কাছে, আর তিনি প্রত্যেক লাল ও কালোর কাছে। মুজাহিদ এর অর্থ করেন জিন ও মানুষ। হাদীসের পুরো ভাষ্য আছে ৭২:১৩ আয়াতের আলোচনায়। কুরতুবী ও বাগাভী ইবন আব্বাস (রাঃ) থেকে আরেকটি বর্ণনাও আনেন, কোনো সংকলনের নাম ছাড়া: তাদের সম্প্রদায়ের জনা সত্তর সাড়া দিয়েছিল। সেটি এখানে শুধু উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Believe in Him: In Whom?",
          "bn": "তাঁর প্রতি ঈমান, কার প্রতি?"
        },
        "p": [
          {
            "en": "Wa aminu bihi: and believe in him. Al-Qurtubi gives two readings of the pronoun. The first, which he states as his own explanation, is the caller, Muhammad ﷺ. The second he passes on with the words it is said: the pronoun means Allah, because the words that follow are He will forgive you of your sins. Forgiving belongs to Allah, so on this view the believing is directed to Him too. At-Tabari and the Muyassar follow the first reading.",
            "bn": "ওয়া আমিনূ বিহী: আর তাঁর প্রতি ঈমান আনো। এই 'তাঁর' বলতে কাকে বোঝায়, কুরতুবী দুটি পাঠ দেন। প্রথমটি তিনি নিজের ব্যাখ্যা হিসেবেই বলেন: আহ্বানকারীর প্রতি, অর্থাৎ মুহাম্মাদ ﷺ-এর প্রতি। দ্বিতীয়টি আনেন 'বলা হয়' কথাটি দিয়ে: আল্লাহর প্রতি, কারণ ঠিক এরপরই আছে, তিনি তোমাদের গুনাহ মাফ করবেন। মাফ করার মালিক আল্লাহ, তাই এ মতে ঈমানের কথাটাও তাঁর দিকেই ফেরে। তাবারী ও মুয়াসসার চলেন প্রথম পাঠে।"
          },
          {
            "en": "At-Tabari gives that belief its content. Believe him, he writes, in what he has brought to you and to his own people of Allah's command and prohibition, and in whatever else he has called you to hold true. The Muyassar joins the deed to the belief: believe him, and act on what he brought you. At the end of his comment at-Tabari names the two together, faith in Allah and in His caller. In those closing words the two readings meet. Whoever believes the caller has believed Allah, to whom he calls.",
            "bn": "সেই ঈমানে কী কী থাকবে, তাবারী তা বলে দেন। তিনি তোমাদের কাছে আর নিজের জাতির কাছে আল্লাহর যে আদেশ ও নিষেধ এনেছেন, তাতে তাঁকে বিশ্বাস করো। আর যা কিছু সত্য বলে মানতে তিনি ডেকেছেন, তাতেও। মুয়াসসার ঈমানের সঙ্গে আমলও জুড়ে দেয়: তাঁকে সত্য বলে মানো, আর তিনি যা এনেছেন সে অনুযায়ী আমল করো। মন্তব্যের শেষে তাবারী দুটিকে একসঙ্গে বলেন: আল্লাহর প্রতি আর তাঁর আহ্বানকারীর প্রতি ঈমান। তাঁর এই শেষ কথায় দুই পাঠ এসে মেলে। আহ্বানকারীকে যে বিশ্বাস করল, সে আল্লাহকেও বিশ্বাস করল, যাঁর দিকে তিনি ডাকেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Sins Covered, Not Exposed",
          "bn": "গুনাহ ঢাকা থাকবে, ফাঁস নয়"
        },
        "p": [
          {
            "en": "Yaghfir lakum min dhunubikum: He will forgive you of your sins. At-Tabari does not leave forgiveness as a bare word. Your Lord will cover your sins, he says; He will screen them for you, and will not disgrace you by them in the Hereafter by punishing you for them. Two fears are answered together, the fear of being punished and the fear of being exposed. Anyone who carries something they would hate to hear read aloud knows the weight of the second.",
            "bn": "ইয়াগফির লাকুম মিন যুনূবিকুম: তিনি তোমাদের গুনাহ মাফ করবেন। মাফ কথাটাকে তাবারী খালি রেখে দেন না। তিনি বলেন, তোমাদের রব তোমাদের গুনাহ ঢেকে দেবেন, আড়াল করে রাখবেন। আখিরাতে সেই গুনাহের শাস্তি দিয়ে তোমাদের অপদস্থ করবেন না। এক কথায় দুটি ভয়ের জবাব মেলে: সাজা পাওয়ার ভয়, আর সব ফাঁস হয়ে যাওয়ার ভয়। যে এমন কিছু বয়ে বেড়ায়, যা সবার সামনে পড়ে শোনানো হলে মুখ দেখানো যেত না, সে জানে দ্বিতীয় ভয়টার ওজন কত।"
          },
          {
            "en": "Wa yujirkum min 'adhabin alim: and protect you from a painful punishment. At-Tabari says He will rescue you from a punishment that hurts, and he states the condition: when you repent of your sins and turn from your disbelief to faith in Allah and in His caller. Ibn Kathir says He will guard you from His painful punishment. The promise, then, is made to someone who turns. What these jinn set before their people was a way back, not a pardon handed out regardless.",
            "bn": "ওয়া ইউজিরকুম মিন আযাবিন আলীম: আর তোমাদের বাঁচাবেন যন্ত্রণাদায়ক আযাব থেকে। তাবারী বলেন, কষ্টদায়ক আযাব থেকে তিনি তোমাদের উদ্ধার করবেন। সঙ্গে শর্তটাও জানিয়ে দেন: যখন তোমরা গুনাহ থেকে তওবা করবে, আর কুফর ছেড়ে ফিরে আসবে আল্লাহ ও তাঁর আহ্বানকারীর প্রতি ঈমানে। ইবন কাসীরের ভাষায়, তিনি তোমাদের তাঁর যন্ত্রণাদায়ক আযাব থেকে আগলে রাখবেন। কাজেই কথাটা দেওয়া হয়েছে তাকে, যে ফেরে। জিনেরা নিজেদের লোকদের সামনে বিনা শর্তের ছাড়পত্র রাখেনি। রেখেছিল ফেরার একটা পথ।"
          },
          {
            "en": "The small word min, of, before your sins raises the question it raises in the words of Nuh (AS) at 71:4. Al-Baghawi reads it as adding nothing: your sins. Ibn Kathir finds that open to question, since min is seldom added in an affirmative sentence, and reports the other view, some of your sins. Ma'arif al-Qur'an explains what some would mean: sins against the rights of Allah are forgiven by embracing Islam, but not the rights of people. The reflection on 71:4 sets out the whole discussion, and 71:10 takes up what we owe each other.",
            "bn": "গুনাহর আগে ছোট্ট মিন শব্দটি সেই প্রশ্নই তোলে, যা ৭১:৪ আয়াতে নূহ (আঃ)-এর কথায় ওঠে। বাগাভীর মতে শব্দটি আলাদা কোনো অর্থ যোগ করে না, মানে তোমাদের গুনাহ। ইবন কাসীর বলেন, এতে আপত্তির জায়গা আছে, কারণ হ্যাঁ-বাচক বাক্যে মিন এভাবে বাড়তি হয়ে আসে কমই। অন্য মতটিও তিনি জানান: কিছু গুনাহ। কিছু বললে কোনগুলো, মাআরিফুল কুরআন তা বোঝায়: ইসলাম গ্রহণে আল্লাহর হকের গুনাহ মাফ হবে, মানুষের হক নয়। পুরো আলোচনা আছে ৭১:৪ আয়াতের পাতায়, আর একে অন্যের কাছে আমাদের দেনার কথা ৭১:১০ আয়াতের পাতায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Safety From the Fire Alone",
          "bn": "শুধু আগুন থেকে বাঁচা"
        },
        "p": [
          {
            "en": "The jinn named two rewards, forgiveness and shelter, and said nothing of the Garden. An old question grew from that: what do believing jinn receive? A group of scholars answers, what this verse says and no more. Al-Qurtubi names al-Hasan: the believers among the jinn have no reward except their escape from the Fire, and this verse points to it. He and al-Baghawi both place Abu Hanifa with this view, and al-Baghawi says its holders rested it on the two promises made here.",
            "bn": "জিনেরা দুটি প্রতিদানের নাম নিল, ক্ষমা আর আশ্রয়। জান্নাতের কথা মুখে আনল না। সেখান থেকেই পুরনো এক প্রশ্ন: মুমিন জিনেরা কী পাবে? একদল আলেমের জবাব, আয়াতে যেটুকু আছে সেটুকুই। কুরতুবী হাসানের নাম নেন। তাঁর মতে আগুন থেকে রেহাই ছাড়া মুমিন জিনদের আর কোনো সওয়াব নেই, আর এ আয়াতই সেদিকে ইঙ্গিত করে। কুরতুবী ও বাগাভী দুজনেই আবু হানীফাকে এ মতের সঙ্গে রাখেন। বাগাভী বলেন, এ মতের লোকেরা এখানকার প্রতিশ্রুতি দুটিকেই নিজেদের ভিত্তি করেছেন।"
          },
          {
            "en": "Ibn Kathir disagrees with them, yet he first sets out their argument. These jinn, it runs, were speaking at a moment for exulting and for strong words. Had faith earned them anything higher than this, they would very likely have mentioned it. He also relays a saying of Ibn 'Abbas (RA) on this side, but its chain as he gives it has an unnamed link, so it is only mentioned here. Some on this side held that the jinn are then told to become dust, which is taken up at 78:40.",
            "bn": "ইবন কাসীর এ মতের সঙ্গে একমত নন, তবু আগে তাঁদের যুক্তিটা তুলে ধরেন। যুক্তিটা এই: জিনেরা কথাগুলো বলছিল আনন্দ আর গর্বের জায়গায়, জোর দিয়ে বলার জায়গায়। ঈমানের বদলে এর চেয়ে বড় কিছু পাওয়ার থাকলে তারা খুব সম্ভব সেটাও বলত। এ পক্ষে ইবন আব্বাস (রাঃ)-এর একটি কথাও তিনি আনেন। তবে তাঁর দেওয়া সনদে একজনের নাম নেই, তাই এখানে শুধু উল্লেখ করা হলো। এ পক্ষের কেউ কেউ বলেছেন, এরপর জিনদের মাটি হয়ে যেতে বলা হবে। সে কথার আলোচনা আছে ৭৮:৪০ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Rewarded as Humans Are",
          "bn": "ভালোর বদলা মানুষের মতোই"
        },
        "p": [
          {
            "en": "Others hold that the jinn are rewarded for good just as they are punished for evil, in the same way as humans. Al-Qurtubi names Malik, ash-Shafi'i and Ibn Abi Layla for this, and al-Baghawi names Malik and Ibn Abi Layla. Both also give the words of ad-Dahhak: the jinn enter the Garden, and they eat and drink. Al-Qurtubi opens the whole question with a summary of his own: these verses show that the jinn are like humans in command and prohibition, and in reward and punishment.",
            "bn": "অন্যদের মত, জিনেরা মন্দের জন্য যেমন শাস্তি পায়, ভালোর জন্যও তেমনি প্রতিদান পায়, ঠিক মানুষের মতো। কুরতুবী এ মতে মালিক, শাফিঈ আর ইবন আবী লায়লার নাম নেন। বাগাভী নেন মালিক আর ইবন আবী লায়লার নাম। দুজনেই দাহহাকের কথা আনেন: জিনেরা জান্নাতে ঢুকবে, খাবে, পান করবে। পুরো প্রসঙ্গটা কুরতুবী শুরু করেন নিজের একটি সারকথা দিয়ে: এ আয়াতগুলো দেখায়, আদেশ ও নিষেধে, সওয়াব ও শাস্তিতে জিনেরা মানুষেরই মতো।"
          },
          {
            "en": "Ibn Kathir argues for this side. His own position is that believing jinn enter the Garden as believing humans do, which he calls the view of a group of the early generations. He points to 55:46 and 55:47, where two gardens are promised to whoever feared standing before his Lord and both kinds are asked which favour they would deny, and to the general promise of 18:107. If their disbeliever is repaid with the Fire, which is justice, he reasons, the Garden for their believer, which is favour, is more fitting. And whoever is sheltered from the Fire, he adds, enters the Garden, since the Hereafter holds only the two.",
            "bn": "এ পক্ষে যুক্তি দেন ইবন কাসীর। তাঁর নিজের মত হলো, মুমিন জিনেরা মুমিন মানুষের মতোই জান্নাতে যাবে। তিনি একে বলেন সালাফের একদলের মত। দলিল হিসেবে আনেন ৫৫:৪৬ ও ৫৫:৪৭। রবের সামনে দাঁড়ানোকে যে ভয় করেছে, সেখানে তার জন্য দুটি বাগানের ওয়াদা, তারপরই দুই জাতিকে প্রশ্ন: কোন নিয়ামত অস্বীকার করবে? আনেন ১৮:১০৭ আয়াতের ব্যাপক ওয়াদাও। তাঁর যুক্তি, তাদের কাফির যদি আগুনে শাস্তি পায়, যা ইনসাফ, তবে মুমিনের জান্নাত পাওয়া, যা অনুগ্রহ, আরও বেশি মানানসই। তিনি আরও বলেন, আগুন থেকে যে আশ্রয় পেল, সে জান্নাতে যাবে, কারণ আখিরাতে আছে হয় জান্নাত নয় আগুন।"
          }
        ]
      },
      {
        "h": {
          "en": "What Al-Qushayri Left Open",
          "bn": "কুশাইরী যা খোলা রাখলেন"
        },
        "p": [
          {
            "en": "As-Sa'di does not mention the dispute, but he reasons much as Ibn Kathir does. Once Allah has sheltered them from the painful punishment, nothing is left after it but bliss, and this is the reward of whoever answers the caller of Allah. Al-Qurtubi leans toward the Garden as well, from 6:132, for each there are degrees from what they did, which follows an address to jinn and humans together. Yet before giving that view he quotes al-Qushayri: the sound position is that nothing has been settled here with certainty, and the knowledge is with Allah.",
            "bn": "সা'দী মতভেদের কথা তোলেন না, তবে তাঁর যুক্তি অনেকটা ইবন কাসীরের মতোই। যন্ত্রণাদায়ক আযাব থেকে আল্লাহ যখন তাদের আশ্রয় দিলেন, তারপর তো নিয়ামত ছাড়া আর কিছু বাকি থাকে না। আল্লাহর আহ্বানকারীর ডাকে যে সাড়া দেয়, এটাই তার প্রতিদান। কুরতুবীও জান্নাতের দিকে ঝোঁকেন, ৬:১৩২ আয়াত ধরে: প্রত্যেকের জন্য রয়েছে স্তর, তাদের আমল থেকে। কথাটা এসেছে জিন ও মানুষকে একসঙ্গে সম্বোধনের পরে। তবু নিজের মত দেওয়ার আগে তিনি কুশাইরীর কথা উদ্ধৃত করেন: সঠিক কথা হলো, এ বিষয়ে নিশ্চিত করে কিছু ফয়সালা হয়নি, জ্ঞান আল্লাহর কাছে।"
          },
          {
            "en": "Other opinions are recorded too. 'Umar ibn 'Abd al-'Aziz is reported to have said that believing jinn stay around the Garden, in its outskirts. Some said that in the Garden they are inspired with glorifying Allah in place of food and drink. Ibn Kathir finds all of these open to question and says there is no proof for them. Nothing here chooses between the two main views. Both rest on what the verse says outright: the jinn are called to believe, and whoever among them does so is forgiven and kept from the Fire.",
            "bn": "আরও কিছু মত লেখা আছে। উমর ইবন আবদুল আযীয থেকে বর্ণিত, মুমিন জিনেরা থাকবে জান্নাতের আশেপাশে, তার প্রান্তে। কেউ বলেছেন, জান্নাতে খাবার আর পানীয়ের বদলে তাদের অন্তরে ঢেলে দেওয়া হবে আল্লাহর তাসবীহ। ইবন কাসীরের মতে এসব কথার সবগুলোতেই আপত্তি আছে, আর এগুলোর কোনো দলিল নেই। মূল দুই মতের কোনোটি এখানে বেছে নেওয়া হলো না। দুটিই দাঁড়িয়ে আছে আয়াতের স্পষ্ট কথাটুকুর উপর: জিনদেরও ঈমানের দিকে ডাকা হয়েছে, আর তাদের যে ঈমান আনে, সে ক্ষমা পায়, আগুন থেকে বাঁচে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Invitation, Never a Verdict",
          "bn": "এ দাওয়াত, কারও উপর রায় নয়"
        },
        "p": [
          {
            "en": "The verse describes what it describes: a band of jinn inviting their own people to the Messenger ﷺ, with hope placed first. It licenses nothing against any living person or community. No one may draw from it a right to announce whose sins are forgiven and whose are not; even on the final home of the believing jinn, scholars argued from texts, and some left the matter with Allah. Nor is it a call to go searching into the unseen.",
            "bn": "আয়াতটি যা বর্ণনা করে, সেটুকুই বর্ণনা করে: জিনদের একটি দল নিজেদের লোকদের রাসূল ﷺ-এর দিকে ডাকছে, আর আশার কথাটা রাখছে সবার আগে। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কার গুনাহ মাফ হয়েছে আর কার হয়নি, তা ঘোষণা করার অধিকারও এ থেকে কেউ পায় না। মুমিন জিনদের শেষ ঠিকানা নিয়েও আলেমেরা দলিল ধরে কথা বলেছেন, কেউ আবার বিষয়টা আল্লাহর কাছে ছেড়ে দিয়েছেন। অদেখা জগৎ খুঁজতে বেরোনোর ডাকও এটি নয়।"
          },
          {
            "en": "What remains is the invitation, and it reaches us too. It asks for two things we can begin today: to take up what the Messenger ﷺ called to, and to trust him in it. It also shows how to invite. Speak to people as your own, give the reason before the request, lead with forgiveness, and want nothing for yourself, as as-Sa'di says of the caller. Someone hiding a fault they could not bear to have known may need at-Tabari's words before any others: turn back, and He will cover it and not put you to shame.",
            "bn": "হাতে থাকে দাওয়াতটুকু, আর তা আমাদের কাছেও পৌঁছায়। দুটি কাজ সে চায়, যা আজই শুরু করা যায়: রাসূল ﷺ যেদিকে ডেকেছেন সেদিকে পা বাড়ানো, আর তাতে তাঁকে বিশ্বাস করা। কীভাবে ডাকতে হয়, সেটাও শেখায়। মানুষকে আপন ভেবে কথা বলুন। অনুরোধের আগে কারণটা বলুন। ক্ষমার কথা আগে রাখুন। আর নিজের জন্য কিছু চাইবেন না, আহ্বানকারী সম্পর্কে সা'দী যেমন বলেছেন। কেউ হয়তো এমন দোষ লুকিয়ে বেড়াচ্ছে, যা জানাজানি হলে সে সইতে পারবে না। তাবারীর কথাটা সবার আগে তারই শোনা দরকার: ফিরে এসো, আল্লাহ তা ঢেকে দেবেন, অপদস্থ করবেন না।"
          }
        ]
      }
    ]
  },
  "46:32": {
    "sections": [
      {
        "h": {
          "en": "The Warning That Closed Their Speech",
          "bn": "যে সতর্কবাণীতে কথার ইতি"
        },
        "p": [
          {
            "en": "Wa man la yujib da'iya Allahi falaysa bi-mu'jizin fi al-ard: and whoever does not answer the caller of Allah cannot escape in the earth. This is the last sentence of the speech that the band of jinn carried home in 46:29 to 46:32. At-Tabari reads it as Allah reporting what those listeners said to their people, and Ibn Kathir introduces it the same way, as words He relates from them. The quotation that opened with 'O our people' in 46:30 closes here, on 'those are in manifest error.'",
            "bn": "ওয়া মান লা ইউজিব দাঈয়াল্লাহি ফালাইসা বিমু'জিযিন ফিল আরদ: আর যে আল্লাহর দিকে আহ্বানকারীর ডাকে সাড়া দেয় না, সে পৃথিবীতে পালিয়ে বাঁচতে পারবে না। ৪৬:২৯ থেকে ৪৬:৩২ পর্যন্ত জ্বিনদের যে দলটি কথাগুলো ঘরে বয়ে নিয়ে গিয়েছিল, এটি তাদের বক্তব্যের শেষ বাক্য। তাবারী একে পড়েন এভাবে: সেই শ্রোতারা নিজের সম্প্রদায়কে যা বলেছিল, আল্লাহ তা-ই জানাচ্ছেন। ইবন কাসীরও আয়াতটি শুরু করেন একই কথায়, আল্লাহ তাদের মুখের কথা জানাচ্ছেন। ৪৬:৩০-এ 'হে আমাদের সম্প্রদায়' দিয়ে যে উদ্ধৃতি শুরু, তা এখানে শেষ হয় 'তারা সুস্পষ্ট গোমরাহিতে আছে' কথাটিতে।"
          },
          {
            "en": "The two verses before it prepare what this one completes, and their details belong to their own pages. 46:30 describes the Book the jinn heard, sent down after Musa (AS) and confirming what came before it. 46:31 tells their people to answer the caller of Allah and believe in him, and promises forgiveness and protection from a painful punishment in return. 46:32 takes the same phrase, da'iya Allah, and turns it round. The command ajibu, answer, becomes la yujib, does not answer, and the promise becomes its absence.",
            "bn": "আগের দুটি আয়াত এ আয়াতের পটভূমি তৈরি করে, তবে সেগুলোর খুঁটিনাটি তাদের নিজ নিজ পাতার বিষয়। ৪৬:৩০ বলে জ্বিনেরা কোন কিতাব শুনেছিল: যা মূসা (আঃ)-এর পরে নাজিল হয়েছে, আর আগের কিতাবগুলোর সত্যতা স্বীকার করে। ৪৬:৩১-এ তারা সম্প্রদায়কে বলে, আল্লাহর দিকে আহ্বানকারীর ডাকে সাড়া দাও, তাঁর উপর ঈমান আনো। বিনিময়ে ক্ষমা আর যন্ত্রণাদায়ক শাস্তি থেকে রক্ষার প্রতিশ্রুতি। ৪৬:৩২ একই শব্দবন্ধ, দাঈয়াল্লাহ, তুলে নিয়ে কথাটা উল্টো দিক থেকে বলে। 'আজীবূ', সাড়া দাও, এখানে হয়ে যায় 'লা ইউজিব', সাড়া দেয় না। আর প্রতিশ্রুতির জায়গায় আসে তার অনুপস্থিতি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Caller and His Call",
          "bn": "আহ্বানকারী ও তাঁর আহ্বান"
        },
        "p": [
          {
            "en": "Who is the caller? At-Tabari names him outright. In his paraphrase the jinn say: whoever does not answer, O people, the Messenger of Allah, Muhammad ﷺ, the one who calls to what Allah sent him to call to, namely His oneness and acting in obedience to Him. The Muyassar gives the same identification in fewer words: whoever does not answer the Messenger of Allah in what he called to. On this reading the call has a content as well as a caller, and turning from one is turning from the other.",
            "bn": "আহ্বানকারী কে? তাবারী সরাসরি নাম বলেন। তাঁর ব্যাখ্যায় জ্বিনেরা বলছে: হে সম্প্রদায়, যে আল্লাহর রাসূল মুহাম্মাদ ﷺ-এর ডাকে সাড়া দেয় না। তিনি সেই আহ্বানকারী, যাঁকে আল্লাহ পাঠিয়েছেন তাঁর একত্বের দিকে আর তাঁর আনুগত্যে আমল করার দিকে ডাকতে। মুয়াসসার কম কথায় একই পরিচয় দেয়: যে আল্লাহর রাসূলের ডাকে সাড়া দেয় না, তিনি যেদিকে ডেকেছেন সেদিকে। এ পাঠে ডাকের একজন আহ্বানকারী আছেন, আবার ডাকের একটা বিষয়ও আছে। একটা থেকে মুখ ফেরানো মানে অন্যটা থেকেও মুখ ফেরানো।"
          },
          {
            "en": "Ibn Kathir draws a further point from the command in the verse before: the jinn's being told to answer this caller is proof, he says, that Muhammad ﷺ was sent to the jinn as well as to human beings. That inference rests on 46:31 and is only noted here. What 46:32 adds is the other face of the same mission. If the caller was sent to both, then refusing him is a choice open to both, and the warning these jinn gave their own people reads just as plainly to ours.",
            "bn": "আগের আয়াতের নির্দেশ থেকে ইবন কাসীর আরও একটি কথা বের করেন। জ্বিনদের যে এই আহ্বানকারীর ডাকে সাড়া দিতে বলা হলো, তাঁর মতে এটাই প্রমাণ যে মুহাম্মাদ ﷺ মানুষের মতো জ্বিনদের কাছেও প্রেরিত। সেই সিদ্ধান্ত ৪৬:৩১-এর উপর দাঁড়িয়ে, তাই এখানে শুধু উল্লেখ করে রাখা হলো। ৪৬:৩২ যোগ করে একই দায়িত্বের অন্য পিঠ। আহ্বানকারী যদি দুই জাতির কাছেই প্রেরিত হন, তবে তাঁকে ফিরিয়ে দেওয়ার পথও দুই জাতির সামনেই খোলা। জ্বিনেরা নিজেদের সম্প্রদায়কে যে সতর্ক করেছিল, আমাদের কানেও তা ঠিক ততটাই স্পষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "No Running Beyond His Reach",
          "bn": "তাঁর নাগাল ছাড়িয়ে পালানো নেই"
        },
        "p": [
          {
            "en": "Falaysa bi-mu'jizin fi al-ard. Mu'jiz comes from the root '-j-z, the root of inability: to make someone unable to catch you is to get away from him. Al-Qurtubi glosses it as he does not slip past Allah nor get ahead of Him, and al-Baghawi in almost the same words: he does not leave Allah unable, so as to escape Him. The phrase fi al-ard, in the earth, names the widest field a creature can run across, and the verse says that even the whole of it is not enough.",
            "bn": "ফালাইসা বিমু'জিযিন ফিল আরদ। মু'জিয শব্দের ধাতু আইন-জীম-যা, যার মূল অর্থ অক্ষমতা। কাউকে ধরতে অক্ষম করে দেওয়া মানে তার হাত ফসকে বেরিয়ে যাওয়া। কুরতুবীর ব্যাখ্যা: সে আল্লাহর নাগাল এড়িয়ে যেতে পারে না, তাঁকে পেছনে ফেলে এগিয়েও যেতে পারে না। বাগাভী প্রায় একই কথা বলেন: সে আল্লাহকে অক্ষম করে পালিয়ে যেতে পারে না। ফিল আরদ, পৃথিবীতে। কোনো সৃষ্টি দৌড়ে বেড়াতে পারে এমন সবচেয়ে বড় ময়দান এটাই। আয়াত বলছে, পুরো পৃথিবীও তার জন্য যথেষ্ট নয়।"
          },
          {
            "en": "At-Tabari spells out the scene behind the words. Such a person cannot escape his Lord by flight when Allah wills to punish him for denying His caller and refusing to believe him, even if he goes off through the earth as a runaway, because wherever he is, he is within Allah's authority and His grasp. The Muyassar ties it the same way to the moment Allah wills punishment. Ibn Kathir states it as a standing truth: Allah's power takes him in and surrounds him. As-Sa'di grounds it in Allah's power over all things: no fugitive gets away from Him, and no contender overpowers Him.",
            "bn": "শব্দগুলোর পেছনের দৃশ্যটা তাবারী খুলে দেখান। আল্লাহ যখন তাঁর আহ্বানকারীকে মিথ্যা বলা আর তাঁকে বিশ্বাস না করার শাস্তি দিতে চাইবেন, তখন এমন মানুষ পালিয়ে তার রবকে এড়াতে পারবে না। পলাতক হয়ে পৃথিবীর যেখানেই যাক, সে যেখানেই থাকুক, আল্লাহর কর্তৃত্ব আর মুঠোর ভেতরেই আছে। মুয়াসসারও কথাটা একইভাবে বাঁধে আল্লাহর শাস্তি দিতে চাওয়ার মুহূর্তের সঙ্গে। ইবন কাসীর বলেন চিরন্তন সত্য হিসেবে: আল্লাহর কুদরত তাকে ঘিরে রেখেছে, চারদিক থেকে বেষ্টন করে আছে। সা'দী এর ভিত্তি রাখেন সবকিছুর উপর আল্লাহর ক্ষমতায়। কোনো পলাতক তাঁর হাত ফসকায় না, কোনো প্রতিদ্বন্দ্বী তাঁকে হারাতে পারে না।"
          },
          {
            "en": "The jinn of Surat al-Jinn say something very close about themselves. In 72:12 they confess that they knew they could never make Allah unable in the earth, nor escape Him by flight, with the same verb from the same root and the same fi al-ard. That passage, 72:1 to 72:15, is a parallel account of jinn hearing the Qur'an, and it is cited here only for this echo. In both places the speakers are jinn, and in both they arrive at one conclusion: there is nowhere to go.",
            "bn": "সূরা জ্বিনে জ্বিনেরা নিজেদের সম্পর্কে প্রায় একই কথা বলে। ৭২:১২-এ তারা স্বীকার করে, তারা বুঝে গিয়েছিল পৃথিবীতে আল্লাহকে অক্ষম করা তাদের পক্ষে কখনো সম্ভব নয়, পালিয়েও তাঁকে এড়ানো যাবে না। সেখানেও একই ধাতুর একই ক্রিয়া, একই 'ফিল আরদ'। ৭২:১ থেকে ৭২:১৫ অংশটি জ্বিনদের কুরআন শোনার আরেকটি সমান্তরাল বিবরণ। এখানে শুধু এই প্রতিধ্বনিটুকুর জন্য তার উল্লেখ। দুই জায়গাতেই বক্তা জ্বিন, আর দুই জায়গাতেই তারা পৌঁছায় একই সিদ্ধান্তে: যাওয়ার মতো কোনো জায়গা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "No Shelter but His",
          "bn": "তাঁর আশ্রয় ছাড়া আশ্রয় নেই"
        },
        "p": [
          {
            "en": "Wa laysa lahu min dunihi awliya': and he has no protectors besides Him. At-Tabari reads awliya' as helpers who would come to his aid against Allah when his Lord punishes him for his disbelief and his denial of the caller. Al-Qurtubi, al-Baghawi and the Muyassar all gloss the word as helpers who would hold Allah's punishment back from him. Ibn Kathir reaches for a different verb: no one will grant them protection from Him, la yujiruhum minhu ahad.",
            "bn": "ওয়া লাইসা লাহু মিন দূনিহী আওলিয়া: আর তিনি ছাড়া তার কোনো রক্ষক নেই। তাবারী আওলিয়া পড়েন এমন সাহায্যকারী হিসেবে, যারা তার পক্ষে আল্লাহর বিরুদ্ধে দাঁড়াত, যখন তার রব তাকে কুফর আর আহ্বানকারীকে মিথ্যা বলার শাস্তি দেন। কুরতুবী, বাগাভী আর মুয়াসসার, তিনজনই শব্দটির অর্থ করেন এমন সাহায্যকারী, যারা আল্লাহর শাস্তি তার কাছ থেকে ঠেকিয়ে রাখত। ইবন কাসীর বেছে নেন ভিন্ন একটি ক্রিয়া: লা ইউজীরুহুম মিনহু আহাদ, তাঁর হাত থেকে কেউ তাদের আশ্রয় দেবে না।"
          },
          {
            "en": "That verb is worth noticing. In 46:31 the jinn promised their people that if they answered, Allah would yujirkum, protect you, from a painful punishment. Ibn Kathir's gloss on 46:32 uses the same verb, so the two verses read as a pair. The protection was offered by the One who alone can give it. For whoever turns the offer down there is no second protector to run to, because the only one who could have granted it is the One being refused.",
            "bn": "ক্রিয়াটি খেয়াল করার মতো। ৪৬:৩১-এ জ্বিনেরা সম্প্রদায়কে কথা দিয়েছিল, সাড়া দিলে আল্লাহ 'ইউজিরকুম', তোমাদের রক্ষা করবেন যন্ত্রণাদায়ক শাস্তি থেকে। ৪৬:৩২-এর ব্যাখ্যায় ইবন কাসীর ঠিক সেই ক্রিয়াই ব্যবহার করেন। ফলে দুটি আয়াত পড়া যায় জোড়া হিসেবে। আশ্রয়ের প্রস্তাব দিয়েছিলেন তিনিই, যিনি একমাত্র আশ্রয় দিতে পারেন। যে সেই প্রস্তাব ফিরিয়ে দেয়, তার ছুটে যাওয়ার মতো দ্বিতীয় কোনো রক্ষক নেই। কারণ যিনি আশ্রয় দিতে পারতেন, তাঁকেই তো সে ফিরিয়ে দিচ্ছে।"
          },
          {
            "en": "Earlier in the same passage, 46:28 asked why the gods that people had taken besides Allah, min duni Allah, did not help them when destruction came; instead they had vanished from them. The verb there is nasarahum, helped them, and at-Tabari's gloss on awliya' here uses the same root: nusara' yansurunahu, helpers to help him. A reader moving through the surah meets the lesson twice within a few lines. Nothing taken besides Allah, whether an idol, a patron or a people, can stand between a person and Him.",
            "bn": "এর আগে একই অংশে ৪৬:২৮ প্রশ্ন তুলেছিল: আল্লাহকে বাদ দিয়ে, মিন দূনিল্লাহ, যাদের তারা ইলাহ বানিয়েছিল, ধ্বংস নেমে আসার সময় তারা সাহায্য করল না কেন? বরং তারা উধাও হয়ে গেল। সেখানে ক্রিয়াটি 'নাসারাহুম', তাদের সাহায্য করল। এখানে আওলিয়া শব্দের ব্যাখ্যায় তাবারী ব্যবহার করেন একই ধাতু: নুসারা ইয়ানসুরূনাহু, এমন সাহায্যকারী যারা তাকে সাহায্য করত। সূরা পড়তে পড়তে পাঠক কয়েক লাইনের মধ্যেই শিক্ষাটা দুবার পান। আল্লাহকে বাদ দিয়ে যা-ই ধরা হোক, মূর্তি হোক, পৃষ্ঠপোষক হোক বা দলবল, কেউ মানুষ আর তাঁর মাঝখানে দাঁড়াতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Swerving From the Road",
          "bn": "সোজা পথ ছেড়ে বাঁকে"
        },
        "p": [
          {
            "en": "Ula'ika fi dalalin mubin: those are in manifest error. At-Tabari describes the error as a swerving from the straight course of the road, a taking of a path without uprightness, and he explains mubin as plain to anyone who reflects on it that it is error. The Muyassar renders the phrase as a clear going-away from the truth. Neither speaks of the error as hidden or subtle. On at-Tabari's reading, mubin does not describe how the person feels; it says that anyone who thinks it over can see the turning.",
            "bn": "উলাইকা ফী দালালিম মুবীন: তারা সুস্পষ্ট গোমরাহিতে আছে। তাবারীর বর্ণনায় এই গোমরাহি হলো পথের সোজা লক্ষ্য থেকে বেঁকে যাওয়া, এমন রাস্তা ধরা যাতে কোনো সরলতা নেই। আর মুবীনের ব্যাখ্যায় তিনি বলেন: যে একটু ভেবে দেখবে, তার কাছেই এটা যে গোমরাহি তা স্পষ্ট। মুয়াসসার কথাটির অর্থ করে সত্য থেকে স্পষ্টভাবে সরে যাওয়া। কেউই এই ভুলকে গোপন বা সূক্ষ্ম বলেননি। তাবারীর পাঠে মুবীন শব্দ বলে না মানুষটি নিজে কী অনুভব করে। বলে, যে-ই ভেবে দেখে, সে বাঁকটা দেখতে পায়।"
          },
          {
            "en": "As-Sa'di asks a question instead of giving a gloss: what error could reach further than that of one whom the messengers called, to whom the warnings came with clear signs and proofs following one after another, and who turned away and grew proud? On his reading the error is measured by what was offered. Missing a call that never arrived would be one thing. Turning from one that came with clear signs, again and again, is what makes this error manifest.",
            "bn": "সা'দী ব্যাখ্যা না দিয়ে একটা প্রশ্ন রাখেন: এর চেয়ে গভীর গোমরাহি আর কী হতে পারে, যাকে রাসূলগণ ডেকেছেন, স্পষ্ট নিদর্শন আর একের পর এক প্রমাণ নিয়ে যার কাছে সতর্কবাণী পৌঁছেছে, তারপরও সে মুখ ফিরিয়ে নিয়েছে আর অহংকার করেছে? তাঁর পাঠে গোমরাহির মাপ ঠিক হয় কী দেওয়া হয়েছিল তা দিয়ে। যে ডাক কখনো পৌঁছায়নি, তা না শোনা এক কথা। স্পষ্ট নিদর্শনসহ বারবার আসা ডাক থেকে মুখ ফেরানো আরেক কথা। এটাই এই গোমরাহিকে সুস্পষ্ট করে তোলে।"
          },
          {
            "en": "One feature of the wording passes without comment in the commentaries fetched for this verse. The sentence begins in the singular, man la yujib, whoever does not answer, and lahu, he has no protectors, then closes in the plural, ula'ika, those. At-Tabari's paraphrase follows the text into the plural, ha'ula'i alladhina lam yujibu, these who did not answer, and so does Ibn Kathir's la yujiruhum. No reason is given in these texts and none is supplied here; the reader simply sees each separate refusal gathered at the end under a single word.",
            "bn": "শব্দবিন্যাসের একটি দিক নিয়ে এ আয়াতের জন্য সংগৃহীত তাফসীরগুলো কিছু বলে না। বাক্য শুরু হয় একবচনে: মান লা ইউজিব, যে সাড়া দেয় না, আর লাহু, তার কোনো রক্ষক নেই। শেষ হয় বহুবচনে: উলাইকা, তারা। তাবারীর ব্যাখ্যাও মূল পাঠের সঙ্গে বহুবচনে চলে যায়, হাউলাইল্লাযীনা লাম ইউজীবূ, যারা সাড়া দেয়নি। ইবন কাসীরের 'লা ইউজীরুহুম'-ও তাই। এর কারণ এই লেখাগুলোতে নেই, এখানেও কোনো কারণ বানানো হচ্ছে না। পাঠক শুধু দেখেন, আলাদা আলাদা প্রত্যাখ্যান শেষে এসে এক শব্দের নিচে জড়ো হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hope First, Then Warning",
          "bn": "প্রথমে আশা, শেষে সাবধানবাণী"
        },
        "p": [
          {
            "en": "Ibn Kathir names the register of this verse: it is a station of threat and warning, maqam tahdid wa tarhib. He then looks back over the whole speech. The jinn called their people with both targhib and tarhib, encouragement and warning; forgiveness and protection came first in 46:31, and the outcome of refusal came last. Because of this, he says, the call took effect in many of them, and they came to the Messenger of Allah ﷺ in delegation after delegation, as he had described earlier.",
            "bn": "ইবন কাসীর এ আয়াতের সুরটা চিনিয়ে দেন: এটি হুমকি আর ভয় দেখানোর জায়গা, মাকামু তাহদীদিন ওয়া তারহীব। তারপর তিনি পুরো বক্তব্যের দিকে ফিরে তাকান। জ্বিনেরা সম্প্রদায়কে ডেকেছিল তারগীব আর তারহীব দুটো দিয়েই, উৎসাহ আর সতর্কতা। ৪৬:৩১-এ আগে এসেছে ক্ষমা আর রক্ষার কথা, প্রত্যাখ্যানের পরিণতি এসেছে শেষে। তিনি বলেন, এ কারণেই তাদের অনেকের মধ্যে ডাকটা কাজ করেছিল। তারা দলে দলে আল্লাহর রাসূল ﷺ-এর কাছে এসেছিল, যেমনটা তিনি আগে বর্ণনা করেছেন।"
          },
          {
            "en": "The order matters for anyone who carries a message home. The jinn did not open with the threat. They first described what they had heard, then named the reward of answering, and only then said what refusal leaves a person with. The questions that belong to 46:31, such as what the min before 'your sins' means, which Ma'arif al-Qur'an and Ibn Kathir both discuss, and whether believing jinn are rewarded with Paradise, are taken up with that verse. None of the commentaries fetched for this verse attaches a hadith to it.",
            "bn": "যে-ই কোনো বার্তা নিয়ে ঘরে ফেরে, তার জন্য এই ক্রমটা গুরুত্বপূর্ণ। জ্বিনেরা হুমকি দিয়ে কথা শুরু করেনি। আগে বলেছে কী শুনেছে, তারপর সাড়া দেওয়ার প্রতিদান, আর সবশেষে প্রত্যাখ্যান করলে মানুষের হাতে কী থাকে। ৪৬:৩১-এর নিজস্ব প্রশ্নগুলো সে আয়াতের আলোচনাতেই আসবে। যেমন 'তোমাদের গুনাহ'-র আগের 'মিন' শব্দের অর্থ কী, যা নিয়ে মাআরিফুল কুরআন আর ইবন কাসীর দুজনেই কথা বলেছেন। আর ঈমানদার জ্বিনেরা জান্নাতের প্রতিদান পাবে কি না, সে প্রশ্নও। এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning, Never a Sentence",
          "bn": "সতর্কবাণী, কারও উপর রায় নয়"
        },
        "p": [
          {
            "en": "This verse describes what it describes: words of warning that a band of jinn spoke to their own people about refusing the caller of Allah, with the judgement and the punishment left wholly in Allah's hands. It licenses nothing against any living person or community. It gives no one the right to label a neighbour, a family or a nation as 'in manifest error' and then treat them as beyond protection, and no warrant for harm, contempt or the denial of any right. 'No protectors besides Him' speaks of Allah's reach, not of ours.",
            "bn": "এ আয়াত শুধু তা-ই বর্ণনা করে যা এতে আছে: আল্লাহর আহ্বানকারীকে ফিরিয়ে দেওয়া নিয়ে জ্বিনদের একটি দল নিজের সম্প্রদায়কে যে সতর্কবাণী দিয়েছিল। বিচার আর শাস্তির ভার পুরোটাই আল্লাহর হাতে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। প্রতিবেশী, কোনো পরিবার বা কোনো জাতিকে 'সুস্পষ্ট গোমরাহিতে' বলে দেগে দিয়ে তাদের আশ্রয়ের বাইরে গণ্য করার অধিকার কাউকে দেয় না। ক্ষতি করা, তুচ্ছ করা বা কারও কোনো হক কেড়ে নেওয়ারও কোনো ভিত্তি এতে নেই। 'তিনি ছাড়া কোনো রক্ষক নেই' কথাটি আল্লাহর নাগালের কথা, আমাদের নাগালের নয়।"
          },
          {
            "en": "Notice also who speaks and to whom. The jinn addressed their own people, ya qawmana, O our people, as warners who had themselves only just listened. The warning came from inside the household, with the offer of forgiveness spoken first. A reader who takes the verse as a description of others has read it from the wrong side. Its first hearer is whoever it reaches, and its first question is whether that hearer has answered.",
            "bn": "কে কাকে বলছে, সেটাও খেয়াল করুন। জ্বিনেরা কথা বলেছিল নিজের সম্প্রদায়কে, ইয়া কাওমানা, হে আমাদের সম্প্রদায়। তারা নিজেরাও তখন সবে শুনে এসেছে, আর ফিরেছে সতর্ককারী হয়ে। সতর্কবাণী এসেছিল ঘরের ভেতর থেকে, আর ক্ষমার প্রস্তাব বলা হয়েছিল আগে। যে পাঠক আয়াতটিকে অন্যদের বিবরণ বলে ধরে নেন, তিনি একে উল্টো দিক থেকে পড়েছেন। আয়াতের প্রথম শ্রোতা সে-ই, যার কাছে এটি পৌঁছায়। আর এর প্রথম প্রশ্ন: সেই শ্রোতা নিজে সাড়া দিয়েছেন কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Call Reaches Us",
          "bn": "ডাক যখন আমাদের দরজায়"
        },
        "p": [
          {
            "en": "The call of da'iya Allah did not end with those first listeners. At-Tabari describes it as a call to Allah's oneness and to acting in obedience to Him, and that call is still recited, so the verse's question is still open. Answering it is less a single moment of agreement than a direction for a life: belief first, then the prayer, the honesty and the restraint that belief asks for. Each postponement carries a small share of the runaway's hope that some place or some hour lies outside Allah's grasp.",
            "bn": "দাঈয়াল্লাহর ডাক সেই প্রথম শ্রোতাদের সঙ্গেই থেমে যায়নি। তাবারীর ভাষায় এটি আল্লাহর একত্ব আর তাঁর আনুগত্যে আমলের দিকে ডাক। সেই ডাক আজও তিলাওয়াত হয়, তাই আয়াতের প্রশ্নও আজও খোলা। এতে সাড়া দেওয়া এক মুহূর্তের সম্মতির চেয়ে বেশি, গোটা জীবনের একটা দিক ঠিক করে নেওয়া। আগে ঈমান, তারপর নামায, সততা আর সংযম, যা ঈমান দাবি করে। প্রতিটি 'পরে করব'-র ভেতরে লুকিয়ে থাকে সেই পলাতকের আশার একটুখানি, যেন কোনো জায়গা বা কোনো সময় আল্লাহর মুঠোর বাইরে।"
          },
          {
            "en": "The same verse also steadies the one who has answered. If no place on earth lies outside Allah's power, then neither does any place where a believer is wronged, forgotten or alone. If no one protects besides Him, then the protection promised in 46:31 to whoever answers needs no other ally to make it good. The truth that closes every road of escape leaves one road open: back toward the caller, while the call is still being made.",
            "bn": "যে সাড়া দিয়েছে, একই আয়াত তাকে ভরসাও দেয়। পৃথিবীর কোনো জায়গা যদি আল্লাহর কুদরতের বাইরে না থাকে, তবে যেখানে কোনো মুমিন জুলুমের শিকার, বিস্মৃত বা একা, সে জায়গাও তাঁর বাইরে নয়। তিনি ছাড়া যদি কোনো রক্ষক না থাকে, তবে ৪৬:৩১-এ সাড়াদানকারীকে যে রক্ষার প্রতিশ্রুতি দেওয়া হয়েছে, তা পূরণ করতে আর কোনো মিত্রের দরকার নেই। যে সত্য পালানোর সব পথ বন্ধ করে দেয়, সেটাই একটা পথ খোলা রাখে: আহ্বানকারীর দিকে ফিরে আসার পথ, ডাক যতক্ষণ চলছে ততক্ষণ।"
          }
        ]
      }
    ]
  },
  "46:33": {
    "sections": [
      {
        "h": {
          "en": "An Old Doubt Called Back",
          "bn": "পুরোনো সংশয়ের কাছে ফেরা"
        },
        "p": [
          {
            "en": "A-wa-lam yaraw: do they not see? The speech of the jinn ended with 46:32, and the surah now turns to people nearer at hand. Ibn Kathir says they are those who deny the rising on the Day of Resurrection and think it far-fetched that bodies should stand again on the Day of Return. At-Tabari describes them in the same way: people who deny that Allah will give His creatures life after their death and send them out of their graves after they have decayed.",
            "bn": "আওয়ালাম ইয়ারাও: তারা কি দেখে না? জিনদের কথা শেষ হয়েছে ৪৬:৩২ আয়াতে। সূরা এবার ফিরছে কাছের মানুষদের দিকে। ইবন কাসীর বলেন, এরা সেই লোক, যারা কিয়ামতের দিনের পুনরুত্থান মানে না, দেহ আবার উঠে দাঁড়াবে একথা যাদের কাছে সুদূরের ব্যাপার। তাবারীর বর্ণনাও একই: মৃত্যুর পর আল্লাহ তাঁর সৃষ্টিকে আবার জীবন দেবেন, পচে-গলে যাওয়ার পরও কবর থেকে বের করে আনবেন, এ কথা তারা অস্বীকার করে।"
          },
          {
            "en": "At-Tabari then does something useful for a reader of the whole surah. He identifies these deniers by a sentence already heard in 46:17, where a son says uff to his parents and asks whether they promise him that he will be brought out, when generations have passed away before him. The article on 46:17 tells that scene. There the parents could only plead with him and say that the promise of Allah is true. Here, sixteen verses later, the doubt he voiced is met with a reason.",
            "bn": "এরপর তাবারী এমন একটা কাজ করেন, যা পুরো সূরার পাঠকের কাজে লাগে। এই অস্বীকারকারীদের তিনি চেনান ৪৬:১৭ আয়াতে শোনা একটি কথা দিয়ে। সেখানে এক ছেলে বাবা-মাকে উফ বলে, আর জানতে চায়, তাকে আবার বের করে আনা হবে, এ ওয়াদাই কি তাঁরা দিচ্ছেন, অথচ তার আগে কত প্রজন্ম চলে গেছে। সে দৃশ্যের কথা আছে ৪৬:১৭ আয়াতের প্রবন্ধে। বাবা-মা সেখানে শুধু মিনতি করতে পেরেছিলেন আর বলেছিলেন, আল্লাহর ওয়াদা সত্য। ষোলো আয়াত পরে এসে তার তোলা সেই সংশয়ের জবাবে এবার যুক্তি এল।"
          }
        ]
      },
      {
        "h": {
          "en": "Seen by the Heart's Eyes",
          "bn": "অন্তর দিয়ে তাকানো"
        },
        "p": [
          {
            "en": "Nobody watched the heavens being made, so what sort of seeing is meant? Al-Qurtubi answers in a few words: seeing here has the meaning of knowing. He supports it from the grammar. A verb of knowing in Arabic looks for two objects, and here the whole clause that begins with anna, that Allah, fills the place of both. What they are asked to see is therefore a truth about Allah, and the sky and the ground are what lead to it.",
            "bn": "আসমান তৈরি হতে তো কেউ দেখেনি, তাহলে এখানে কোন দেখার কথা? কুরতুবী অল্প কথায় জবাব দেন: এখানে দেখা মানে জানা। ব্যাকরণ থেকেও তিনি এর সমর্থন দেখান। আরবিতে জানা অর্থের ক্রিয়া দুটি কর্ম চায়, আর এখানে 'আন্না' দিয়ে শুরু হওয়া গোটা বাক্যাংশ একাই সেই দুটির জায়গা পূরণ করেছে। তাদের তাই দেখতে বলা হচ্ছে আল্লাহ সম্পর্কে এক সত্য, আর আসমান-যমীন সেই সত্যে পৌঁছানোর পথ।"
          },
          {
            "en": "At-Tabari keeps the image of sight but moves it inward. Did they not look with the eyes of their hearts, he paraphrases, so as to see and know? The Muyassar puts the same rebuke as a matter of attention: were they heedless, and did they not know? Between them the commentators describe people who have the evidence over their heads and under their feet every day, and have never asked what it says about the promise they reject. The article on 21:30 takes up another verse that asks for this kind of seeing.",
            "bn": "তাবারী দেখার ছবিটা রাখেন, তবে তাকে নিয়ে যান ভেতরে। তাঁর ব্যাখ্যায় কথাটা এমন: তারা কি অন্তরের চোখ দিয়ে তাকায়নি, যাতে দেখতে পেত আর জানতে পারত? একই তিরস্কার মুয়াসসার আনে মনোযোগের প্রশ্ন হিসেবে: তারা কি গাফেল ছিল, তারা কি জানেনি? মুফাসসিরদের কথা মেলালে এমন মানুষের ছবি পাওয়া যায়, প্রতিদিন যাদের মাথার উপরে আর পায়ের নিচে প্রমাণ হাজির। অথচ যে ওয়াদা তারা মানে না, সে ব্যাপারে এ প্রমাণ কী বলছে, তা কখনো জিজ্ঞেস করেনি। এমন দেখার ডাক আছে আরেকটি আয়াতেও, ২১:৩০, তার কথা সেই প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Unable nor Burdened",
          "bn": "অক্ষমও নন, ভারাক্রান্তও নন"
        },
        "p": [
          {
            "en": "Wa lam ya'ya bi-khalqihinna: and He was not wearied by creating them. Most of the glosses go to ability. Al-Baghawi says He was not unable to originate them, and the Muyassar says the same of creating them. Al-Qurtubi uses two verbs, to be unable and to be weak. At-Tabari spells out the consequence: He was not worn out by bringing them into being, such that He would then be incapable of inventing them. In this line of comment, weariness matters because it ends in failure.",
            "bn": "ওয়ালাম ইয়া'ইয়া বিখালকিহিন্না: আর এগুলো সৃষ্টি করতে গিয়ে তিনি ক্লান্ত হননি। বেশির ভাগ ব্যাখ্যা যায় সক্ষমতার দিকে। বাগাভী বলেন, এগুলোর সূচনা করতে তিনি অক্ষম হননি। সৃষ্টির কথা বলতে গিয়ে মুয়াসসারও তা-ই বলে। কুরতুবী আনেন দুটি ক্রিয়া: অক্ষম হওয়া আর দুর্বল হওয়া। ফল কী দাঁড়ায়, তা খুলে বলেন তাবারী: এগুলোকে অস্তিত্বে আনতে গিয়ে তিনি এমন ক্লান্ত হননি যে উদ্ভাবন করতেই অপারগ হয়ে পড়বেন। এই ধারার ব্যাখ্যায় ক্লান্তির কথা আসে এজন্য যে ক্লান্তি শেষ হয় ব্যর্থতায়।"
          },
          {
            "en": "Two commentators hear something gentler in the phrase. Ibn Kathir says that creating them did not weigh on Him, and as-Sa'di says He made them without being troubled by it. Al-Qurtubi adds a third shade from ordinary Arabic use: a man is said to be 'ayy in his affair when he cannot find the way to go about it. He quotes a line of poetry on people at a loss over their business, as the dove is at a loss over her egg. None of this, the verse says, touched the Maker of the heavens.",
            "bn": "দুজন মুফাসসির এ কথায় আরও কোমল একটা সুর শোনেন। ইবন কাসীর বলেন, এগুলোর সৃষ্টি তাঁর উপর ভারী হয়নি। সা'দী বলেন, এতে কোনো কষ্ট বোধ না করেই তিনি এগুলো বানিয়েছেন। কুরতুবী সাধারণ আরবি ব্যবহার থেকে তৃতীয় একটি অর্থ যোগ করেন: কেউ নিজের কাজের কূলকিনারা খুঁজে না পেলে তার বেলায় এ শব্দ বলা হয়। তিনি কবিতার এক পঙ্‌ক্তি আনেন, যেখানে কিছু লোক নিজেদের ব্যাপারে তেমনই দিশেহারা, যেমন কবুতর দিশেহারা তার ডিম নিয়ে। আয়াত বলছে, আসমানের স্রষ্টাকে এর কিছুই ছোঁয়নি।"
          },
          {
            "en": "The root of this verb occurs in only one other place in the Qur'an, and the subject there is the same. In 50:15 Allah asks: were We wearied by the first creation? Yet they are in doubt about a new creation. Other verses say it in other words. In 50:38 no weariness touched Him when He created the heavens, the earth and what lies between them, and in 2:255 keeping them does not burden Him, a phrase the article on 2:255 explains. The making did not tire Him, and the keeping does not either.",
            "bn": "এ ক্রিয়ার মূল ধাতু কুরআনে আর মাত্র এক জায়গায় এসেছে, আর সেখানেও প্রসঙ্গ একই। ৫০:১৫ আয়াতে আল্লাহ প্রশ্ন করেন: প্রথম সৃষ্টিতে কি আমি ক্লান্ত হয়ে পড়েছিলাম? অথচ নতুন সৃষ্টি নিয়ে তারা সন্দেহে পড়ে আছে। একই কথা অন্য শব্দেও আছে। ৫০:৩৮ আয়াতে বলা হয়েছে, আসমান, যমীন আর এ দুয়ের মাঝের সবকিছু সৃষ্টি করতে কোনো ক্লান্তি তাঁকে স্পর্শ করেনি। ২:২৫৫ আয়াতে আছে, এগুলোর হেফাজত তাঁর উপর বোঝা হয় না, যার ব্যাখ্যা সেই আয়াতের প্রবন্ধে। গড়তে তিনি ক্লান্ত হননি, ধরে রাখতেও হন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Made Without a Pattern",
          "bn": "কোনো নমুনা ছাড়াই গড়া"
        },
        "p": [
          {
            "en": "The commentators also say what kind of making this was. At-Tabari writes that Allah originated the seven heavens and the earth from nothing. The Muyassar adds that He created them on no earlier model. A craftsman begins with material and usually with something to copy; here there was neither. Ibn Kathir describes how it happened: He said to them, be, and they were, with no holding back and no opposition, obedient and responsive, in fear and awe. The willing answer of sky and earth is the subject of 41:11 and is told in the article there.",
            "bn": "এ সৃষ্টি কেমন ছিল, মুফাসসিররা তা-ও বলেন। তাবারী লেখেন, সাতটি আসমান ও যমীনকে আল্লাহ শূন্য থেকে শুরু করেছেন। মুয়াসসার যোগ করে, আগের কোনো নমুনা ছাড়াই তিনি এগুলো সৃষ্টি করেছেন। কারিগর কাজে নামে উপকরণ নিয়ে, সাধারণত অনুকরণের মতো কিছু একটাও তার সামনে থাকে। এখানে দুটোর কোনোটিই ছিল না। কীভাবে হলো, তা বলেন ইবন কাসীর: তিনি এগুলোকে বললেন, হও, আর হয়ে গেল। কোনো বাধা ছিল না, বিরোধিতাও না। ছিল আনুগত্য, সাড়া, ভয় আর সমীহ। আসমান-যমীনের সেই স্বেচ্ছায় সাড়া দেওয়ার কথা ৪১:১১ আয়াতের, বিস্তারিত সেখানকার প্রবন্ধে।"
          },
          {
            "en": "Set the dead beside that. The Muyassar describes them with one quiet phrase: the dead, whom He created at first. The heavens had no earlier pattern, but each person who will be raised has already been made once by the same Maker. At-Tabari says what the raising will be like: He will bring them out, after their decay in their graves, alive and in the form they had before they died. What is promised, then, is the return of someone He has already made and already knows.",
            "bn": "এবার এর পাশে মৃতদের রাখুন। মুয়াসসার তাদের পরিচয় দেয় ছোট্ট এক কথায়: সেই মৃতরা, যাদের তিনি প্রথমে সৃষ্টি করেছিলেন। আসমানের আগের কোনো নমুনা ছিল না। কিন্তু যে মানুষকে আবার ওঠানো হবে, তাকে একই স্রষ্টা আগেই একবার গড়েছেন। সেই ওঠানো কেমন হবে, তাবারী তা বলেন: কবরে ক্ষয়ে যাওয়ার পর তিনি তাদের বের করে আনবেন জীবিত, মৃত্যুর আগে যে আকৃতিতে ছিল সেই আকৃতিতে। তাহলে ওয়াদাটা এমন একজনকে ফিরিয়ে আনার, যাকে তিনি আগেই গড়েছেন, আগে থেকেই চেনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Small Ba in Bi-Qadirin",
          "bn": "বিকাদিরিন-এর ছোট্ট বা"
        },
        "p": [
          {
            "en": "Bi-qadirin: able. The word carries a prefixed ba that the sense does not seem to need, and the grammarians asked why it is there. Al-Qurtubi and al-Baghawi name the two sides. Abu 'Ubaydah and al-Akhfash said it is extra and serves to emphasise, like the ba of 23:20, where a tree grows with oil; al-Qurtubi also cites kafa bi-llahi shahidan, Allah is enough as witness, as in 4:79. Al-Kisa'i and al-Farra', and az-Zajjaj in al-Qurtubi, tied it to the question and the negation with which the sentence opens.",
            "bn": "বিকাদিরিন: সক্ষম। শব্দটির আগে একটি 'বা' বসেছে, অর্থের দিক থেকে যার দরকার ছিল বলে মনে হয় না। সেটা কেন এল, ভাষাবিদেরা সে প্রশ্ন তুলেছেন। দুই পক্ষের নাম দেন কুরতুবী ও বাগাভী। আবু উবাইদা ও আখফাশ বলেন, এটি অতিরিক্ত, এসেছে জোর দিতে, যেমন ২৩:২০ আয়াতের 'বা', যেখানে এক গাছ তেল নিয়ে জন্মায়। কুরতুবী 'কাফা বিল্লাহি শাহীদা', সাক্ষী হিসেবে আল্লাহই যথেষ্ট, কথাটিও আনেন, যেমন আছে ৪:৭৯ আয়াতে। কিসাঈ ও ফাররা, আর কুরতুবীর বর্ণনায় যাজ্জাজও, একে জুড়ে দেন বাক্যের শুরুর প্রশ্ন ও না-বোধকের সঙ্গে।"
          },
          {
            "en": "Az-Zajjaj gave the test: Arabs put this ba into a sentence that begins 'I did not think that Zayd', and never into one that begins 'I thought that Zayd'. So the verse, he said, amounts to: is not Allah able? At-Tabari sets out the same dispute between grammarians of Basra and of Kufa, and judges the view that the ba came in for the negation closest to being right. On either account the letter adds force. One side hears it pressing the word able, the other hears it answering the 'do they not' at the start.",
            "bn": "যাচাইয়ের উপায়টা দেন যাজ্জাজ। 'আমি ভাবিনি যে যায়দ' দিয়ে শুরু হওয়া বাক্যে আরবরা এই 'বা' বসায়, 'আমি ভেবেছি যে যায়দ' দিয়ে শুরু হলে বসায় না। তাঁর মতে আয়াতের কথাটা তাই দাঁড়ায়: আল্লাহ কি সক্ষম নন? বসরা ও কুফার ভাষাবিদদের মধ্যে একই মতভেদ তাবারীও তুলে ধরেন। না-বোধকের কারণেই 'বা' এসেছে, এ মতকেই তিনি সঠিকের সবচেয়ে কাছাকাছি মনে করেন। যে ব্যাখ্যাই ধরা হোক, অক্ষরটি কথায় জোর আনে। এক পক্ষ শোনে 'সক্ষম' শব্দের উপর চাপ, অন্য পক্ষ শোনে শুরুর 'তারা কি দেখে না'-র প্রতিধ্বনি।"
          },
          {
            "en": "There is a difference of recitation here too. Al-Baghawi and al-Qurtubi report that Ya'qub read yaqdiru, a verb, He has the power, where most reciters read bi-qadirin, able. Al-Qurtubi notes that Abu Hatim preferred the verb and Abu 'Ubayd the reading of the majority; at-Tabari also holds to the majority reading, because the reciters of the cities agreed on it. The two forms come from one root and say one thing about Allah. The form with ba, bi-qadirin 'ala, is found in three verses, 36:81, 46:33 and 75:40, each time about making people again or giving life to the dead.",
            "bn": "এখানে কিরাআতেরও পার্থক্য আছে। বাগাভী ও কুরতুবী জানান, ইয়াকুব পড়েছেন ক্রিয়া দিয়ে, ইয়াকদিরু, তিনি ক্ষমতা রাখেন। অধিকাংশ কারী পড়েন বিকাদিরিন, সক্ষম। কুরতুবী উল্লেখ করেন, আবু হাতিমের পছন্দ ছিল ক্রিয়ার রূপটি, আর আবু উবাইদের পছন্দ অধিকাংশের পাঠ। তাবারীও অধিকাংশের পাঠই ধরেন, কারণ বিভিন্ন শহরের কারীরা এতে একমত। দুটি রূপই এক ধাতুর, আল্লাহ সম্পর্কে দুটিই বলে একই কথা। 'বা' সহ 'বিকাদিরিন আলা' কথাটি পাওয়া যায় তিনটি আয়াতে: ৩৬:৮১, ৪৬:৩৩ আর ৭৫:৪০। প্রতিবারই প্রসঙ্গ মানুষকে আবার সৃষ্টি করা কিংবা মৃতকে জীবন দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Proof by the Larger Work",
          "bn": "বড় কাজটাই যখন প্রমাণ"
        },
        "p": [
          {
            "en": "As-Sa'di names the method in his first line: Allah is proving the return after death by something that reaches further than it. He created the heavens and the earth, for all their greatness, their breadth and the perfection of their making, without being troubled by it. So how, as-Sa'di asks, could bringing you back after your death be beyond Him, when He has power over everything? He speaks to the reader directly, your return, your death, and the argument about some deniers long ago becomes an argument about us.",
            "bn": "পদ্ধতিটা সা'দী প্রথম লাইনেই বলে দেন: মৃত্যুর পর ফিরিয়ে আনার প্রমাণ আল্লাহ দিচ্ছেন এমন কিছু দিয়ে, যা তার চেয়েও বড়। আসমান ও যমীন এত বিশাল, এত বিস্তৃত, এত নিখুঁত, অথচ কোনো কষ্ট বোধ না করেই তিনি এগুলো সৃষ্টি করেছেন। তাহলে, সা'দীর প্রশ্ন, তোমাদের মৃত্যুর পর তোমাদের ফিরিয়ে আনতে তিনি অপারগ হবেন কীভাবে, যখন সবকিছুর উপর তাঁর ক্ষমতা? তিনি সরাসরি পাঠককে বলেন, তোমাদের ফেরা, তোমাদের মৃত্যু। ফলে বহু আগের কিছু অস্বীকারকারীকে নিয়ে যে যুক্তি, তা হয়ে ওঠে আমাদের নিয়ে।"
          },
          {
            "en": "Ibn Kathir sets one verse beside this one, 40:57, where the creation of the heavens and the earth is greater than the creation of people. The article on 40:57 follows that comparison through its several readings. What 46:33 adds is the phrase about weariness. Someone might grant that Allah made the sky and still picture a strength that was spent in the making. The verse closes that gap before anyone can raise it. The power that made the heavens was not used up by them, so nothing is lacking when the dead are to be raised.",
            "bn": "এ আয়াতের পাশে ইবন কাসীর একটি আয়াত রাখেন, ৪০:৫৭, যেখানে বলা হয়েছে মানুষ সৃষ্টির চেয়ে আসমান ও যমীনের সৃষ্টি বড়। সেই তুলনার নানা ব্যাখ্যা আছে ৪০:৫৭ আয়াতের প্রবন্ধে। ৪৬:৩৩ এর সঙ্গে যোগ করে ক্লান্তির কথাটুকু। কেউ হয়তো মেনে নেবে যে আসমান আল্লাহই বানিয়েছেন, তবু মনে মনে ভাববে, বানাতে গিয়েই সে শক্তি খরচ হয়ে গেছে। কেউ এ কথা তোলার আগেই আয়াত সেই ফাঁক বন্ধ করে দেয়। যে কুদরত আসমান গড়েছে, তা গড়তে গিয়ে ফুরায়নি। মৃতদের ওঠানোর সময়ও তাই কোনো কিছুর কমতি পড়বে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Yes, Said in Time",
          "bn": "সময় থাকতে বলা হ্যাঁ"
        },
        "p": [
          {
            "en": "Bala: yes indeed. The question does not wait for its hearers to reply. At-Tabari fills out the one word: yes, He who created the heavens and the earth has the power to give life to the dead. Then innahu 'ala kulli shay'in qadir, He has power over all things, which he explains as whatever He wills to create and intends to do; nothing He wants is beyond Him or wearies Him. The Muyassar says simply that this is an easy matter for Allah. The answer starts with the dead and widens to everything.",
            "bn": "বালা: হ্যাঁ, অবশ্যই। শ্রোতারা কী বলবে, প্রশ্নটি তার অপেক্ষায় থাকে না। এই একটি শব্দকে তাবারী পুরো করে বলেন: হ্যাঁ, যিনি আসমান ও যমীন সৃষ্টি করেছেন, মৃতকে জীবন দেওয়ার ক্ষমতা তাঁর আছে। তারপর ইন্নাহু আলা কুল্লি শাইয়িন কাদীর, সবকিছুর উপর তিনি ক্ষমতাবান। তাবারীর ব্যাখ্যায় এর মানে, তিনি যা সৃষ্টি করতে চান, যা করার ইচ্ছা করেন। তিনি চেয়েছেন এমন কিছুই তাঁর সাধ্যের বাইরে নয়, তাঁকে ক্লান্তও করে না। মুয়াসসার সোজা কথায় বলে, আল্লাহর জন্য এ কাজ সহজ। জবাব শুরু হয় মৃতদের দিয়ে, তারপর ছড়িয়ে যায় সবকিছুতে।"
          },
          {
            "en": "At-Tabari ends with a reason that goes deeper than the resurrection. Whoever is unable to do this is weak, he says, and anyone too weak for what he intends ought not to be a god. To deny the raising, on his reasoning, is to picture a god who wants and cannot, and that is no god at all. A few verses earlier, 46:28 asked why the gods people had taken besides Allah did not help them. Read together, the two verses set helpless gods beside Him whom nothing tires. That pairing is ours, not at-Tabari's.",
            "bn": "শেষে তাবারী যে কারণ দেন, তা পুনরুত্থানের প্রসঙ্গ ছাড়িয়ে আরও গভীরে যায়। তিনি বলেন, যে এ কাজে অক্ষম সে দুর্বল, আর যে নিজের ইচ্ছার কাজটাই করতে পারে না, এমন দুর্বল কারও ইলাহ হওয়া সাজে না। তাঁর যুক্তিতে পুনরুত্থান অস্বীকার করা মানে এমন এক উপাস্য কল্পনা করা, যে চায় কিন্তু পারে না। আর সে তো উপাস্যই নয়। কয়েক আয়াত আগে, ৪৬:২৮ আয়াতে, প্রশ্ন ছিল, আল্লাহ ছাড়া যাদের ইলাহ বানানো হয়েছিল, তারা সাহায্য করল না কেন? দুটি আয়াত একসঙ্গে পড়লে একদিকে দেখা যায় অসহায় উপাস্য, অন্যদিকে তিনি, যাঁকে কিছুই ক্লান্ত করে না। এই মিলিয়ে পড়াটা আমাদের, তাবারীর নয়।"
          },
          {
            "en": "The same small word returns in the very next verse. In 46:34 those who disbelieved are set before the Fire and asked, is this not the truth? They say: bala, yes, by our Lord. It is the answer 46:33 had already supplied, and they give it when it can no longer help them. The commentaries read here do not remark on the echo, but a reader going from this verse to the next can hear it. The yes is offered first as an argument, while there is time to weigh it and live by it.",
            "bn": "ছোট্ট এই শব্দটি ফিরে আসে ঠিক পরের আয়াতেই। ৪৬:৩৪ আয়াতে কাফিরদের আগুনের সামনে এনে জিজ্ঞেস করা হয়, এটা কি সত্য নয়? তারা বলে: বালা, হ্যাঁ, আমাদের রবের কসম। এ জবাব ৪৬:৩৩ আগেই হাতে তুলে দিয়েছিল। তারা তা মুখে আনল এমন সময়ে, যখন আর কোনো কাজে আসে না। এখানে পড়া তাফসীরগুলো এই প্রতিধ্বনি নিয়ে কিছু বলে না, তবে এক আয়াত থেকে পরের আয়াতে গেলে পাঠকের কানে তা ধরা পড়ে। হ্যাঁ কথাটা আগে আসে যুক্তি হয়ে, যখন ভেবে দেখার আর সেই অনুযায়ী চলার সময় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Under the Cemetery Sky",
          "bn": "কবরস্থানের আকাশের নিচে"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a hadith or an occasion of revelation to this verse. A hadith of al-Bukhari on the same theme, in which Allah answers the claim that He will not create people again, is quoted in the article on 30:27. The verse itself describes people who denied the raising and gives them a reason to think again. It licenses nothing against any living person or community, and it is no tool for shaming someone who is honestly struggling with doubt. Its own way with doubt is to ask a question and give a reason.",
            "bn": "এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস বা নাযিলের উপলক্ষ যুক্ত করেনি। একই বিষয়ে বুখারীর একটি হাদীস আছে। মানুষকে তিনি আবার সৃষ্টি করবেন না, এ দাবির জবাব আল্লাহ সেখানে দেন। হাদীসটি উদ্ধৃত হয়েছে ৩০:২৭ আয়াতের প্রবন্ধে। আয়াতটি এমন লোকদের কথা বলে, যারা পুনরুত্থান মানত না, আর নতুন করে ভাবার একটা কারণ তাদের সামনে রাখে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। যে মানুষ সত্যিই সংশয় নিয়ে লড়ছে, তাকে লজ্জা দেওয়ার হাতিয়ারও এটি নয়। সংশয়ের সঙ্গে আয়াতের নিজের আচরণ হলো প্রশ্ন করা আর যুক্তি দেওয়া।"
          },
          {
            "en": "For a believer the verse may matter most beside a grave. Grief has its own way of making death look final, and nothing in this verse blames the one who weeps. It gives the mourner somewhere to look. The sky over the cemetery was made by the One who promised to bring the dead to life, and making it cost Him nothing. So pray for the one you have buried, put right what you still can, and call on Allah as the One who is able, because that is the word He chose for Himself here.",
            "bn": "মুমিনের কাছে এ আয়াতের দরকার হয়তো সবচেয়ে বেশি পড়ে কবরের পাশে। শোক এমন জিনিস, মৃত্যুকে চূড়ান্ত বলে মনে করিয়ে ছাড়ে। যে কাঁদছে, তাকে এ আয়াতের কোথাও দোষ দেওয়া হয়নি। আয়াত বরং শোকার্ত মানুষকে তাকানোর একটা জায়গা দেয়। কবরস্থানের উপরের আসমান তাঁরই বানানো, যিনি মৃতকে জীবন দেওয়ার ওয়াদা করেছেন, আর তা বানাতে তাঁর কিছুই খরচ হয়নি। তাই যাঁকে কবরে রেখে এসেছেন তাঁর জন্য দোয়া করুন, যা শুধরে নেওয়ার সুযোগ এখনো আছে তা শুধরে নিন। আর আল্লাহকে ডাকুন সক্ষম জেনে, কারণ এখানে নিজের জন্য তিনি এ শব্দটিই বেছে নিয়েছেন।"
          }
        ]
      }
    ]
  },
  "46:35": {
    "sections": [
      {
        "h": {
          "en": "Patience After the Fire Scene",
          "bn": "আগুনের দৃশ্যের পরে সবর"
        },
        "p": [
          {
            "en": "Fa-sbir: so be patient. This is the last verse of al-Ahqaf, and it comes directly after 46:34, where those who disbelieved are set before the Fire and asked whether this is not the truth, and answer, yes, by our Lord. With that scene still in view, the Prophet ﷺ is told to endure. At-Tabari says God was steadying him to go on carrying the burden of the message and the weight of prophethood, and telling him to take as his model the messengers of resolve who came before him.",
            "bn": "ফাসবির: অতএব সবর করুন। এটি সূরা আহকাফের শেষ আয়াত। ঠিক আগে ৪৬:৩৪ আয়াতে কাফিরদের আগুনের সামনে দাঁড় করিয়ে জিজ্ঞেস করা হয়, এটা কি সত্য নয়? তারা বলে, হ্যাঁ, আমাদের রবের কসম। সেই দৃশ্য চোখের সামনে রেখেই নবী ﷺ-কে সবরের আদেশ দেওয়া হলো। তাবারী বলেন, রিসালাতের বোঝা আর নবুওয়াতের ভার বহন করে এগিয়ে যেতে আল্লাহ তাঁকে দৃঢ় রাখছিলেন। সেই সঙ্গে আদেশ দিচ্ছিলেন, আগের দৃঢ় সংকল্পের রাসূলদের তিনি যেন আদর্শ হিসেবে ধরেন।"
          },
          {
            "en": "Patient over what? The commentators agree. Ibn Kathir says over his people's denial of him. At-Tabari says over the harm he met for God's sake from those of his people who called him a liar. The Muyassar says the same in brief. As-Sa'di adds a second strand to the command: that he should keep calling them to God, not only bear what they did. He then says the Prophet ﷺ obeyed, and endured as no prophet before him had endured, until God gave his religion the upper hand.",
            "bn": "সবর কিসের উপর? এ প্রশ্নে তাফসীরকারেরা একমত। ইবন কাসীর বলেন, কওম যে তাঁকে মিথ্যা প্রতিপন্ন করেছে, তার উপর। তাবারী বলেন, কওমের যারা তাঁকে মিথ্যাবাদী বলেছে, আল্লাহর জন্য তাদের হাতে তিনি যে কষ্ট পেয়েছেন, তার উপর। মুয়াসসার সংক্ষেপে একই কথা বলে। সা'দী আদেশের সঙ্গে আরেকটি দিক জোড়েন: শুধু তাদের আচরণ সয়ে যাওয়া নয়, তাদের আল্লাহর দিকে ডেকে যেতে থাকা। তারপর তিনি বলেন, নবী ﷺ রবের আদেশ মেনেছিলেন। এমন সবর করেছিলেন যা আগের কোনো নবী করেননি, শেষে আল্লাহ তাঁর দ্বীনকে বিজয়ী করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Weight of 'Azm",
          "bn": "‘আযম শব্দের ভার"
        },
        "p": [
          {
            "en": "Ulu-l-'azm: the possessors of 'azm. First, what the word means. Al-Baghawi reports from Ibn 'Abbas that they were dhawu al-hazm, people of firm decision, and al-Qurtubi gives Ibn 'Abbas as saying people of firmness and patience. Al-Baghawi adds from ad-Dahhak: people of earnestness and patience. At-Tabari reports from Sa'id ibn Jubayr that God named it 'azm because of its intensity. Between them, the glosses join a settled will to the patience that keeps that will standing.",
            "bn": "উলুল ‘আযম: ‘আযমের অধিকারী। আগে দেখা যাক শব্দটার মানে। বাগাভী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, তাঁরা ছিলেন যাওয়ুল হাযম, অর্থাৎ দৃঢ় সিদ্ধান্তের মানুষ। কুরতুবী ইবন আব্বাস (রাঃ)-এর কথা আনেন এভাবে: দৃঢ়তা ও সবরের মানুষ। বাগাভী দাহহাক থেকে যোগ করেন: নিষ্ঠা ও সবরের মানুষ। তাবারী সাঈদ ইবন জুবাইর থেকে বর্ণনা করেন, এর তীব্রতার কারণেই আল্লাহ একে ‘আযম নাম দিয়েছেন। সব মিলিয়ে ব্যাখ্যাগুলো স্থির সংকল্পকে জুড়ে দেয় সেই সবরের সঙ্গে, যা সংকল্পটাকে দাঁড় করিয়ে রাখে।"
          },
          {
            "en": "Other descriptions frame them by what they bore. At-Tabari records a view that they were the ones tested for God's sake with trials in this world, whose trials only made them more earnest in God's command, such as Nuh, Ibrahim and Musa and those like them. As-Sa'di calls them the masters of creation, people of high resolve and lofty aims, whose patience was great and whose certainty was complete, and so the most worthy of being followed.",
            "bn": "অন্য বর্ণনায় তাঁদের চেনানো হয় তাঁরা কী সয়েছেন তা দিয়ে। তাবারী একটি মত উল্লেখ করেন: দুনিয়ায় আল্লাহর জন্য যাঁদের নানা বিপদে পরীক্ষা করা হয়েছে, আর বিপদ তাঁদের আল্লাহর কাজে আরও নিষ্ঠাবান করেছে, যেমন নূহ, ইবরাহীম ও মূসা (আঃ) এবং তাঁদের মতো আরও যাঁরা। সা'দী তাঁদের বলেন সৃষ্টির নেতা, উঁচু সংকল্প আর মহৎ লক্ষ্যের মানুষ। তাঁদের সবর ছিল বিশাল, ইয়াকীন ছিল পূর্ণ, তাই অনুসরণের সবচেয়ে বেশি হকদার তাঁরাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Messenger, or a Few",
          "bn": "সব রাসূল, নাকি কয়েকজন"
        },
        "p": [
          {
            "en": "The next question turns on a small word, min, in min ar-rusul. If it takes a part, the resolute are some of the messengers. If it names the kind, all the messengers are meant. At-Tabari reports Ibn Zayd: every messenger was of resolve, for God took no messenger who was not. Al-Baghawi gives the same from Ibn Zayd and explains the grammar: min names the kind here, as in cloaks of silk. Al-Qurtubi records this reading from Ibn 'Abbas as well, and says 'Ali ibn Mahdi at-Tabari chose it.",
            "bn": "পরের প্রশ্নের উত্তর নির্ভর করে ছোট্ট একটি শব্দের উপর: মিনার রুসুল কথাটির মিন। মিন যদি অংশ বোঝায়, তবে দৃঢ় সংকল্পের মানুষেরা রাসূলদের মধ্যে কয়েকজন। আর যদি শ্রেণি বোঝায়, তবে সব রাসূলই উদ্দেশ্য। তাবারী ইবন যায়দের কথা আনেন: প্রত্যেক রাসূলই ছিলেন ‘আযমের অধিকারী। আল্লাহ এমন কাউকে রাসূল বানাননি যাঁর ‘আযম ছিল না। বাগাভীও ইবন যায়দ থেকে একই কথা দেন এবং ব্যাকরণটা খুলে বলেন: এখানে মিন শ্রেণি বোঝায়, যেমন বলা হয় রেশমের চাদর। কুরতুবী এই মত ইবন আব্বাস (রাঃ) থেকেও উল্লেখ করেন, আর বলেন আলী ইবন মাহদী তাবারী এটিই গ্রহণ করেছেন।"
          },
          {
            "en": "Ibn Kathir gives the five as the best-known view, then allows that all the messengers may be meant, with min naming the kind, and closes, God knows best. Ma'arif al-Qur'an goes further: according to the authentic exegetes min is not partitive here, so all messengers are resolute. It then notes that the Qur'an itself sets some messengers above others, citing 2:253, so those who excel in resolve carry the title in a special way. The many lists that follow treat the phrase as naming a group within the messengers, and disagree over its members.",
            "bn": "ইবন কাসীর পাঁচজনের নামকে সবচেয়ে প্রসিদ্ধ মত হিসেবে দেন। তারপর সম্ভাবনা রাখেন যে সব রাসূলই উদ্দেশ্য হতে পারেন, মিন তখন শ্রেণি বোঝাবে। শেষে বলেন, আল্লাহই ভালো জানেন। মাআরিফুল কুরআন আরও এগিয়ে যায়: নির্ভরযোগ্য মুফাসসিরদের মতে এখানে মিন অংশ বোঝায় না, তাই সব রাসূলই দৃঢ় সংকল্পের। এরপর বলে, কুরআন নিজেই কিছু রাসূলকে অন্যদের উপর মর্যাদা দিয়েছে, প্রমাণ হিসেবে আনে ২:২৫৩। তাই সংকল্পে যাঁরা অগ্রগণ্য, উপাধিটা বিশেষভাবে তাঁদের। সামনে যেসব তালিকা আসছে, সেগুলো কথাটিকে রাসূলদের ভেতরের একটি দল হিসেবে পড়ে, আর দলে কারা, তা নিয়ে মতভেদ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Names on the Commentators' Lists",
          "bn": "তাফসীরকারদের তালিকায় যাঁরা"
        },
        "p": [
          {
            "en": "The best-known list has five names. At-Tabari reports it from 'Ata' al-Khurasani: Nuh, Ibrahim, Musa, 'Isa and Muhammad ﷺ. Al-Qurtubi gives it from Mujahid and calls them the bearers of the law-codes, and al-Baghawi gives the four from Ibn 'Abbas and Qatadah, five with the Prophet ﷺ. The Muyassar calls it the well-known view and tells the Prophet ﷺ, you are among them. Ibn Kathir and al-Baghawi point to 33:7 and 42:13, where the five are named together. Why they are singled out is taken up in the 42:13 article and not repeated here.",
            "bn": "সবচেয়ে প্রসিদ্ধ তালিকায় পাঁচজনের নাম। তাবারী এটি আতা আল-খুরাসানী থেকে বর্ণনা করেন: নূহ, ইবরাহীম, মূসা, ঈসা (আঃ) ও মুহাম্মাদ ﷺ। কুরতুবী একই তালিকা মুজাহিদ থেকে দেন এবং তাঁদের বলেন শরীয়তের বাহক। বাগাভী ইবন আব্বাস (রাঃ) ও কাতাদা থেকে চারজনের নাম দেন, নবী ﷺ-কে নিয়ে পাঁচজন। মুয়াসসার একে প্রসিদ্ধ মত বলে, আর নবী ﷺ-কে বলে, আপনিও তাঁদের একজন। ইবন কাসীর ও বাগাভী দেখান ৩৩:৭ আর ৪২:১৩ আয়াত, যেখানে এই পাঁচজনের নাম একসঙ্গে এসেছে। কেন তাঁদের আলাদা করে বলা হলো, সে আলোচনা ৪২:১৩ আয়াতের প্রবন্ধে আছে, এখানে আর তোলা হলো না।"
          },
          {
            "en": "Abu al-'Aliyah, in al-Qurtubi, named Nuh, Hud and Ibrahim, and said the Prophet ﷺ was commanded to be the fourth. As-Suddi counted six: Ibrahim, Musa, Dawud, Sulayman, 'Isa and Muhammad ﷺ. Muqatil, in both al-Qurtubi and al-Baghawi, also counted six, pairing each with what he endured: Nuh, Ibrahim, Ishaq, Ya'qub, Yusuf and Ayyub. A view both report without a name gives Nuh, Hud, Salih, Lut, Shu'ayb and Musa, told in sequence in al-A'raf and ash-Shu'ara'. Al-Hasan, in al-Qurtubi, made them four: Ibrahim, Musa, Dawud and 'Isa.",
            "bn": "কুরতুবীর বর্ণনায় আবুল আলিয়া নাম নেন নূহ, হূদ ও ইবরাহীম (আঃ)-এর। তিনি বলেন, নবী ﷺ-কে আদেশ দেওয়া হয়েছিল তাঁদের চতুর্থজন হতে। সুদ্দী গোনেন ছয়টি নাম: ইবরাহীম, মূসা, দাঊদ, সুলাইমান, ঈসা (আঃ) ও মুহাম্মাদ ﷺ। মুকাতিলও কুরতুবী ও বাগাভী দুজনের বর্ণনায় ছয়টি নাম দেন, প্রত্যেকের পাশে তিনি কী সয়েছেন তা জুড়ে: নূহ, ইবরাহীম, ইসহাক, ইয়াকূব, ইউসুফ ও আইয়ূব (আঃ)। দুজনেই আরেকটি মত আনেন, যার বক্তার নাম নেই: নূহ, হূদ, সালিহ, লূত, শুআইব ও মূসা (আঃ)। সূরা আ'রাফ ও শুআরায় তাঁদের কাহিনি পরপর এসেছে। কুরতুবীর বর্ণনায় হাসান গোনেন চারজন: ইবরাহীম, মূসা, দাঊদ ও ঈসা (আঃ)।"
          },
          {
            "en": "Still other readings start from a role or a passage. Al-Kalbi, and in al-Qurtubi also ash-Sha'bi and Mujahid in a second report, said they were those commanded to fight, who confronted the enemies of the religion openly. Another view takes the eighteen prophets named in al-An'am, because 6:90 follows their names with: those are the ones God guided, so follow their guidance. Al-Qurtubi says al-Hasan ibn al-Fadl chose it, and he lists all eighteen, from Ibrahim to Lut.",
            "bn": "আরও কিছু মত শুরু হয় কোনো দায়িত্ব বা কোনো আয়াতাংশ থেকে। কালবী বলেন, আর কুরতুবীর বর্ণনায় শা'বী এবং আরেক বর্ণনায় মুজাহিদও বলেন, তাঁরা হলেন সেই রাসূলরা যাঁদের লড়াইয়ের আদেশ দেওয়া হয়েছিল, যাঁরা দ্বীনের শত্রুদের সামনে খোলাখুলি দাঁড়িয়েছিলেন। আরেক মত ধরে সূরা আন‘আমে নাম আসা ১৮ জন নবীকে, কারণ ৬:৯০ আয়াত তাঁদের নামের পরেই বলে: এঁরাই তাঁরা যাঁদের আল্লাহ হিদায়াত দিয়েছেন, অতএব তাঁদের হিদায়াতের অনুসরণ করুন। কুরতুবী বলেন, হাসান ইবনুল ফাদল এই মত গ্রহণ করেছেন। তিনি ইবরাহীম থেকে লূত (আঃ) পর্যন্ত ১৮ জনের নামই উল্লেখ করেন।"
          },
          {
            "en": "A few views are framed by who is left out. Ibn Jurayj, in al-Qurtubi, counted Isma'il, Ya'qub and Ayyub among them, and not Yunus, Sulayman or Adam (peace be upon them). Al-Qurtubi and al-Baghawi both record an unnamed view that counts every prophet except Yunus (AS), citing 68:48, be not like the companion of the fish. Al-Qurtubi also reports from some scholars a story of twelve prophets sent to the Children of Israel, ending it with God knows best. This article reports these views and judges no prophet, and it chooses none of the lists.",
            "bn": "কয়েকটি মত সাজানো হয়েছে কাকে বাদ রাখা হলো, তা দিয়ে। কুরতুবীর বর্ণনায় ইবন জুরাইজ ইসমাঈল, ইয়াকূব ও আইয়ূব (আঃ)-কে তাঁদের মধ্যে গণ্য করেন, ইউনুস, সুলাইমান ও আদম (আঃ)-কে নয়। কুরতুবী ও বাগাভী দুজনেই নামহীন এক মত উল্লেখ করেন, যা ইউনুস (আঃ) ছাড়া সব নবীকে গণ্য করে, দলিল হিসেবে আনে ৬৮:৪৮: মাছওয়ালার মতো হবেন না। কুরতুবী কিছু আলিম থেকে ১২ জন নবীর এক কাহিনিও বর্ণনা করেন, যাঁদের বনী ইসরাঈলের কাছে পাঠানো হয়েছিল, শেষে লেখেন, আল্লাহই ভালো জানেন। এ প্রবন্ধ মতগুলো শুধু তুলে ধরে। কোনো নবীর ব্যাপারে রায় দেয় না, কোনো তালিকাও বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Asking for It Sooner",
          "bn": "আগেভাগে চাওয়া নয়"
        },
        "p": [
          {
            "en": "Wa la tasta'jil lahum: and do not seek to hasten it for them. Al-Qurtubi notes that the object is left unsaid, and that it is the punishment. Ibn Kathir reads: do not hasten its arrival upon them, and sets beside it 73:11, leave Me with the deniers and give them respite a little, and 86:17, allow time for the disbelievers. At-Tabari says: do not hurry by asking your Lord for it on their account, for it will descend on them without fail.",
            "bn": "ওয়া লা তাসতা‘জিল লাহুম: আর তাদের জন্য তাড়াহুড়া করবেন না। কুরতুবী লক্ষ করেন, কিসের জন্য তাড়াহুড়া, আয়াত তা খুলে বলেনি। সেটা হলো আযাব। ইবন কাসীর পড়েন: তাদের উপর আযাব নেমে আসা ত্বরান্বিত করতে চাইবেন না। পাশে রাখেন ৭৩:১১, মিথ্যাবাদীদের ব্যাপারটা আমার উপর ছেড়ে দিন, আর তাদের কিছুটা অবকাশ দিন। আর ৮৬:১৭, কাফিরদের সময় দিন। তাবারী বলেন, রবের কাছে তাদের জন্য সেটা চেয়ে তাড়াহুড়া করবেন না, কারণ তা তাদের উপর নামবেই।"
          },
          {
            "en": "On what lay behind the command, the sources say little, and this article says no more. Al-Baghawi writes, with his own as though, that the Prophet ﷺ had grown somewhat weary and wished the punishment to fall on those who refused, so he was told to be patient and not hasten it. Muqatil, in al-Qurtubi, says the hastening meant praying against them. As-Sa'di turns it round: the deniers demanded the punishment out of ignorance, and he is told not to let that move him to pray against them, since all that is coming is near.",
            "bn": "আদেশটির পেছনে কী ছিল, সে বিষয়ে সূত্রগুলো অল্পই বলে, এ প্রবন্ধও তার বেশি বলবে না। বাগাভী নিজেই 'যেন' শব্দ দিয়ে সংশয় রেখে লেখেন, নবী ﷺ যেন কিছুটা ক্লান্ত হয়ে পড়েছিলেন। তিনি চাইছিলেন, যারা অস্বীকার করেছে তাদের উপর আযাব নামুক। তাই তাঁকে সবর করতে আর তাড়াহুড়া ছাড়তে বলা হলো। কুরতুবীর বর্ণনায় মুকাতিল বলেন, তাড়াহুড়া মানে তাদের বিরুদ্ধে বদদোয়া করা। সা'দী বিষয়টা উল্টো দিক থেকে দেখেন: আযাব চেয়ে তাড়া দিচ্ছিল মিথ্যাবাদীরাই, নিজেদের মূর্খতায়। নবী ﷺ-কে বলা হলো, তাদের এই আচরণ যেন তাঁকে বদদোয়ায় না টানে, কারণ যা আসছে তা কাছেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Lifetime Shrunk to an Hour",
          "bn": "দিনের এক প্রহরে গোটা জীবন"
        },
        "p": [
          {
            "en": "Ka'annahum yawma yarawna ma yu'adun: on the day they see what they are promised, it will be as though they had stayed only an hour of a day. Stayed where? At-Tabari, as-Sa'di and the Muyassar say in this world. Al-Baghawi and Ibn Kathir say in this world and in the barzakh, the interval after death. Al-Qurtubi gives two names: Yahya takes what they are promised as the punishment, so the stay is this world; an-Naqqash takes it as the Hereafter, so the stay is in their graves until they are raised.",
            "bn": "কাআন্নাহুম ইয়াওমা ইয়ারাওনা মা ইউ‘আদূন: যেদিন তারা দেখবে যার ওয়াদা তাদের দেওয়া হচ্ছে, সেদিন মনে হবে তারা দিনের এক প্রহরের বেশি থাকেনি। কোথায় থাকেনি? তাবারী, সা'দী ও মুয়াসসার বলেন, দুনিয়ায়। বাগাভী ও ইবন কাসীর বলেন, দুনিয়ায় এবং বারযাখে, মৃত্যুর পরের অন্তর্বর্তী জগতে। কুরতুবী দুটি নাম আনেন। ইয়াহইয়ার মতে ওয়াদার জিনিসটা আযাব, তাই অবস্থান মানে দুনিয়ার জীবন। নাক্কাশের মতে সেটা আখিরাত, তাই অবস্থান মানে পুনরুত্থান পর্যন্ত কবরে থাকা।"
          },
          {
            "en": "Why it feels so short is answered in several ways. At-Tabari says the severity of what falls on them makes them forget how many years and months they spent, and cites 23:112 and 23:113, where those asked reply, a day or part of a day. Al-Baghawi says what has passed, however long, becomes as though it never was. Al-Qurtubi adds: compared with the Day of Resurrection. Ibn Kathir cites 79:46 and 10:45. As-Sa'di draws the consolation: let their brief enjoyment not grieve you.",
            "bn": "এত ছোট কেন মনে হবে, তার জবাব আসে কয়েকভাবে। তাবারী বলেন, যে আযাব তাদের উপর নামবে তার কঠোরতা ভুলিয়ে দেবে কত বছর আর কত মাস তারা কাটিয়েছে। তিনি আনেন ২৩:১১২ ও ২৩:১১৩, যেখানে জিজ্ঞাসার জবাবে তারা বলে, এক দিন বা দিনের কিছু অংশ। বাগাভী বলেন, যা পেরিয়ে গেছে তা যত দীর্ঘই হোক, যেন কখনো ছিলই না। কুরতুবী যোগ করেন: কিয়ামতের দিনের তুলনায়। ইবন কাসীর আনেন ৭৯:৪৬ আর ১০:৪৫। সা'দী এখান থেকে সান্ত্বনা টানেন: তাদের সামান্য ভোগবিলাস যেন আপনাকে দুঃখ না দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Word Standing Alone",
          "bn": "একা দাঁড়ানো এক শব্দ"
        },
        "p": [
          {
            "en": "Then a single word stands on its own: balagh. At-Tabari reads it two ways, and Ibn Kathir passes both on from him. Either that brief stay was a balagh, a span that carried them through this world to their term, or this Qur'an and its reminder are a balagh, enough for them if they reflect. As-Sa'di also gives two: this world's pleasures are only a scant and troubled provision for a short present, or this Qur'an is a balagh and provision for the abode to come.",
            "bn": "তারপর একটি শব্দ আলাদা হয়ে দাঁড়ায়: বালাগ। তাবারী একে দুইভাবে পড়েন, আর ইবন কাসীর দুটি পাঠই তাঁর কাছ থেকে উদ্ধৃত করেন। প্রথম পাঠে, ওই সংক্ষিপ্ত অবস্থানটাই বালাগ, এমন এক সময় যা তাদের দুনিয়ার ভেতর দিয়ে নির্ধারিত মেয়াদ পর্যন্ত পৌঁছে দিয়েছে। দ্বিতীয় পাঠে, এই কুরআন আর তার উপদেশ তাদের জন্য বালাগ, যদি তারা ভাবে তবে এটুকুই যথেষ্ট। সা'দীও দুটি অর্থ দেন। দুনিয়ার ভোগ আর মজা কেবল অল্প সময় পার করার সামান্য, তিক্ততা মেশানো সম্বল। অথবা এই কুরআন বালাগ, আখিরাতের পথের পাথেয়।"
          },
          {
            "en": "Others keep to the Qur'an reading. Al-Baghawi says this Qur'an and its clear exposition are a balagh from God to you, balagh meaning tabligh, the conveying of a message. Al-Qurtubi gives that reading from al-Hasan and cites 14:52 and 21:106, where the same word describes revelation; he gives the other from Ibn 'Isa: that stay was a balagh. The Muyassar says: this is a balagh for them and for others.",
            "bn": "অন্যরা কুরআনের অর্থটাই ধরে রাখেন। বাগাভী বলেন, এই কুরআন আর এর সুস্পষ্ট বর্ণনা আল্লাহর পক্ষ থেকে তোমাদের কাছে বালাগ। বালাগ মানে তাবলীগ, বার্তা পৌঁছে দেওয়া। কুরতুবী এই অর্থ হাসান থেকে উল্লেখ করেন এবং আনেন ১৪:৫২ ও ২১:১০৬, যেখানে একই শব্দ ওহির পরিচয় দেয়। অন্য অর্থটা তিনি দেন ইবন ঈসা থেকে: ওই অবস্থানটাই বালাগ। মুয়াসসার বলে, এটা তাদের জন্য এবং অন্যদের জন্যও বালাগ।"
          }
        ]
      },
      {
        "h": {
          "en": "None Perishes but the Perisher",
          "bn": "ধ্বংসের পথিকই ধ্বংস হয়"
        },
        "p": [
          {
            "en": "Fa-hal yuhlaku illa-l-qawmu-l-fasiqun: will any be destroyed except the defiantly disobedient people? At-Tabari reads the question as a denial, God destroys none but them, those who opposed His command, left His obedience and disbelieved in Him. Al-Qurtubi gives Ibn 'Abbas: those who went out from God's command. As-Sa'di adds that they refused the truth the messengers brought, after God had warned them and left them no excuse. Ibn Kathir calls this His justice: He punishes only whoever deserves it.",
            "bn": "ফাহাল ইউহলাকু ইল্লাল কওমুল ফাসিকূন: নাফরমান সম্প্রদায় ছাড়া আর কাউকে কি ধ্বংস করা হবে? তাবারী প্রশ্নটাকে পড়েন অস্বীকার হিসেবে: আল্লাহ তাদের ছাড়া কাউকে ধ্বংস করেন না। তারা সেই লোক, যারা তাঁর আদেশের বিরোধিতা করেছে, আনুগত্য ছেড়ে বেরিয়ে গেছে, তাঁকে অস্বীকার করেছে। কুরতুবী ইবন আব্বাস (রাঃ) থেকে আনেন: যারা আল্লাহর আদেশের বাইরে চলে গেছে। সা'দী যোগ করেন, আল্লাহ তাদের সতর্ক করেছেন, অজুহাতের পথ বন্ধ করেছেন, তারপরও তারা রাসূলদের আনা সত্য ফিরিয়ে দিয়েছে। ইবন কাসীর একে বলেন আল্লাহর ইনসাফ: যে শাস্তির যোগ্য, তিনি কেবল তাকেই শাস্তি দেন।"
          },
          {
            "en": "The people the verse names heard the message and refused it, and the commentators define them by that refusal. The verse speaks only of what it names. It licenses nothing against any living person or community, and the destiny of no person is judged by this article or by its reader. The verse itself opens the other way: with patience, with continued calling to God, and with the outcome left to Him.",
            "bn": "আয়াত যাদের কথা বলছে, তারা বার্তা শুনেছিল এবং ফিরিয়ে দিয়েছিল। তাফসীরকারেরা তাদের চেনান ওই প্রত্যাখ্যান দিয়েই। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। আজ বেঁচে থাকা কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এটি দেয় না। এই প্রবন্ধ বা এর পাঠক কারও পরিণতির রায় দিতে পারে না। আয়াতটি নিজেই শুরু হয়েছে অন্য দিক থেকে: সবর দিয়ে, আল্লাহর দিকে ডেকে যাওয়া দিয়ে, আর ফয়সালা তাঁর হাতে ছেড়ে দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hope at the Very Edge",
          "bn": "একেবারে কিনারায় আশা"
        },
        "p": [
          {
            "en": "At-Tabari reports Qatadah on this clause: know that none perishes before God except a perisher, one who turned his back on Islam, or a hypocrite who affirmed with his tongue and contradicted with his deeds. Qatadah then adds, as something told to him, a saying of the Prophet ﷺ on intending good and evil that ends with the same phrase. Sahih Muslim (131) has it from Ibn 'Abbas, the Prophet ﷺ relating from his Lord:",
            "bn": "তাবারী এই অংশের ব্যাখ্যায় কাতাদার কথা আনেন: জেনে রাখুন, আল্লাহর কাছে ধ্বংস হয় কেবল সে-ই, যে ধ্বংসের পথ ধরেছে। যে ইসলামের দিকে পিঠ ফিরিয়েছে, অথবা যে মুনাফিক মুখে সত্য বলেছে আর কাজে উল্টোটা করেছে। এরপর কাতাদা, তাঁকে যেমন জানানো হয়েছিল, নবী ﷺ-এর একটি বাণী জোড়েন। ভালো ও মন্দের নিয়ত নিয়ে সেই বাণী শেষ হয় ঠিক এই কথায়। সহীহ মুসলিমে (১৩১) এটি আছে ইবন আব্বাস (রাঃ) থেকে, যেখানে নবী ﷺ তাঁর রবের কথা বর্ণনা করছেন:"
          },
          {
            "en": "\"Verily Allah recorded the good and the evil and then made it clear that he who intended good but did not do it, Allah recorded one complete good in his favour, but if he intended it and also did it, the Glorious and Great Allah recorded ten to seven hundred virtues and even more to his credit. But [if] he intended evil, but did not commit it, Allah wrote down full one good in his favour. If he intended that and also committed it, Allah made an entry of one evil against him.\"",
            "bn": "\"নিশ্চয়ই আল্লাহ নেকি ও গুনাহ লিখে রেখেছেন, তারপর তা স্পষ্ট করে দিয়েছেন। যে কোনো নেক কাজের ইচ্ছা করল কিন্তু করল না, আল্লাহ তার জন্য একটি পূর্ণ নেকি লেখেন। আর যদি ইচ্ছা করে কাজটাও করে, মহান আল্লাহ তার জন্য ১০ থেকে ৭০০ গুণ, এমনকি আরও বহু গুণ নেকি লেখেন। আর যদি কোনো মন্দ কাজের ইচ্ছা করে কিন্তু না করে, আল্লাহ তার জন্য একটি পূর্ণ নেকি লেখেন। আর যদি ইচ্ছা করে কাজটাও করে ফেলে, আল্লাহ তার বিরুদ্ধে একটিমাত্র গুনাহ লেখেন।\""
          },
          {
            "en": "Muslim then gives a second chain with the same meaning, which adds: \"Allah would even wipe out (the evil committed by a man) and Allah does not put to destruction anyone except he who is doomed to destruction.\" Muslim includes both chains in his Sahih. Al-Baghawi reports az-Zajjaj: with God's mercy and favour, none is destroyed except the fasiqun, and for this reason, he says, some held that no verse holds stronger hope. Al-Qurtubi records the same.",
            "bn": "মুসলিম এরপর একই অর্থে আরেকটি সনদ দেন, তাতে যোগ আছে: \"আল্লাহ (মানুষের করা গুনাহ) মুছেও দেন, আর আল্লাহর কাছে ধ্বংস হয় না কেউ, কেবল সে ছাড়া যে ধ্বংসের জন্যই নির্ধারিত।\" মুসলিম দুটি সনদই তাঁর সহীহ গ্রন্থে এনেছেন। বাগাভী যাজ্জাজের কথা আনেন: আল্লাহর রহমত ও অনুগ্রহ থাকতে নাফরমানরা ছাড়া কেউ ধ্বংস হয় না। এ কারণেই, তিনি বলেন, কেউ কেউ মনে করেছেন, আশার ব্যাপারে এর চেয়ে শক্তিশালী আয়াত আর নেই। কুরতুবীও একই কথা উল্লেখ করেন।"
          }
        ]
      }
    ]
  }
});
