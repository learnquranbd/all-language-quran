/**
 * Tadabbur long-form articles — surah 39.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "39:1": {
    "sections": [
      {
        "h": {
          "en": "Groups and Upper Rooms",
          "bn": "দলে দলে, আর উঁচু কক্ষ"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens the surah with its name, Surat az-Zumar, and adds that it is also called Surat al-Ghuraf. Neither name is explained in the text fetched for this verse, but both words stand in the surah itself. Ghuraf, upper chambers, comes twice in 39:20, where those who feared their Lord are promised chambers with further chambers built above them. Zumaran, in companies or groups, comes in 39:71 and 39:73, where those who disbelieved are driven to Hell in groups, and those who feared their Lord to the Garden in groups.",
            "bn": "কুরতুবী সূরাটির শুরুতে এর নাম বলেন সূরা যুমার, আর জানান যে একে সূরা গুরাফও বলা হয়। এই আয়াতের জন্য আনা তাফসীরে কোনো নামেরই ব্যাখ্যা নেই। তবে দুটি শব্দই সূরার ভেতরে আছে। গুরাফ মানে উঁচু কক্ষ। ৩৯:২০ আয়াতে শব্দটি দুবার আসে: যারা তাদের রবকে ভয় করেছে, তাদের জন্য কক্ষ, যার উপরে আরও কক্ষ নির্মিত। যুমার মানে দল। ৩৯:৭১ ও ৩৯:৭৩ আয়াতে কাফিরদের দলে দলে জাহান্নামের দিকে হাঁকিয়ে নেওয়া হয়, আর যারা রবকে ভয় করেছে তাদের নেওয়া হয় দলে দলে জান্নাতের দিকে।"
          },
          {
            "en": "Al-Qurtubi also relays a saying of Wahb ibn Munabbih that commends reading the surah under this second name. It is Wahb's own statement, not a hadith, and it is only mentioned here. On length he gives two counts: seventy-five verses, and, by a view he introduces with 'it is said', seventy-two. Against that length the first verse is short, six Arabic words: tanzilu-l-kitabi mina-llahi-l-'azizi-l-hakim, the sending down of the Book is from Allah, the Mighty, the Wise.",
            "bn": "কুরতুবী ওয়াহব ইবন মুনাব্বিহের একটি কথাও আনেন, যাতে দ্বিতীয় নামটি ধরে সূরাটি পড়ার উৎসাহ আছে। কথাটা ওয়াহবের নিজের, কোনো হাদীস নয়, তাই এখানে শুধু উল্লেখ করা হলো। আয়াতসংখ্যা নিয়ে কুরতুবী দুটি হিসাব দেন: পঁচাত্তর, আর 'বলা হয়' দিয়ে শুরু করা আরেক মতে বাহাত্তর। এত দীর্ঘ সূরার প্রথম আয়াতটি ছোট, মাত্র ছয়টি আরবি শব্দ: তানযীলুল কিতাবি মিনাল্লাহিল আযীযিল হাকীম। কিতাবের নাযিল হওয়া আল্লাহর পক্ষ থেকে, যিনি মহাপরাক্রমশালী, প্রজ্ঞাময়।"
          }
        ]
      },
      {
        "h": {
          "en": "Makkan, Save Disputed Verses",
          "bn": "মাক্কী, কয়েকটি আয়াতে মতভেদ"
        },
        "p": [
          {
            "en": "On where the surah came down, al-Qurtubi records that it is Makkan in the view of al-Hasan, 'Ikrima, 'Ata' and Jabir ibn Zayd. He then gives two narrower positions. Ibn 'Abbas (RA) excepts two verses that came down in Madinah: Allahu nazzala ahsana-l-hadith, Allah has sent down the best statement (39:23), and qul ya 'ibadiya-lladhina asrafu, say, O My servants who have transgressed (39:53). Others except seven verses, from 39:53 on, which they say came down concerning Wahshi (RA) and his companions.",
            "bn": "সূরাটি কোথায় নাযিল হয়েছে, এ নিয়ে কুরতুবী জানান: হাসান, ইকরিমা, আতা ও জাবির ইবন যায়দের মতে এটি মাক্কী। এরপর তিনি আরও সংকীর্ণ দুটি মত আনেন। ইবন আব্বাস (রাঃ) দুটি আয়াত আলাদা রাখেন, যেগুলো তাঁর মতে মদীনায় নাযিল হয়েছে। একটি আল্লাহু নাযযালা আহসানাল হাদীস, আল্লাহ নাযিল করেছেন সর্বোত্তম বাণী (৩৯:২৩)। অন্যটি কুল ইয়া ইবাদিয়াল্লাযীনা আসরাফূ, বলুন, হে আমার বান্দারা, যারা নিজেদের উপর বাড়াবাড়ি করেছ (৩৯:৫৩)। আরেকদল আলাদা রাখেন ৩৯:৫৩ থেকে সাতটি আয়াত। তাদের মতে এগুলো নাযিল হয়েছে ওয়াহশী (রাঃ) ও তাঁর সঙ্গীদের ব্যাপারে।"
          },
          {
            "en": "Al-Baghawi's heading is shorter: Makkan, except 39:53. Ibn Kathir simply calls the surah Makkan. Nothing in the fetched commentaries decides between these positions, so they are left side by side. The reports about Wahshi belong to 39:53 and are told in that verse's article, and 39:23 has an article of its own. For the present verse the point is narrower: on every view given, the opening of the surah falls within its Makkan part.",
            "bn": "বাগাভীর শিরোনাম আরও ছোট: মাক্কী, তবে ৩৯:৫৩ বাদে। ইবন কাসীর শুধু বলেন, সূরাটি মাক্কী। আমাদের আনা তাফসীরগুলোর কোনোটি এসব মতের মধ্যে ফয়সালা করে না, তাই মতগুলো পাশাপাশিই রাখা হলো। ওয়াহশীর বর্ণনাগুলো ৩৯:৫৩ আয়াতের বিষয়, সেখানকার প্রবন্ধেই তা বলা আছে। ৩৯:২৩ আয়াতেরও আলাদা প্রবন্ধ আছে। এই আয়াতের বেলায় কথাটা আরও ছোট: যে মতই ধরা হোক, সূরার শুরুটা পড়ে মাক্কী অংশের ভেতরেই।"
          },
          {
            "en": "Al-Qurtubi and Ibn Kathir both relay a report from 'A'isha (RA) about the Prophet's ﷺ recitation of this surah and of Bani Isra'il, that is al-Isra', at night: al-Qurtubi through at-Tirmidhi, Ibn Kathir through an-Nasa'i. At-Tirmidhi's entry (2920) was read, and he grades it hasan gharib. The an-Nasa'i wording was not confirmed in a text read here. So the report is only mentioned, and nothing here is built on it. No commentary read here attaches another hadith to this verse or gives an occasion for its revelation.",
            "bn": "কুরতুবী ও ইবন কাসীর দুজনেই আয়েশা (রাঃ) থেকে একটি বর্ণনা আনেন। এর বিষয় রাতে নবী ﷺ-এর এই সূরা আর বনী ইসরাঈল, অর্থাৎ সূরা ইসরা, তিলাওয়াত। কুরতুবী এনেছেন তিরমিযীর সূত্রে, ইবন কাসীর নাসাঈর সূত্রে। তিরমিযীর বর্ণনাটি (২৯২০) আমরা খুলে দেখেছি, তিনি একে হাসান গরীব বলেছেন। নাসাঈর শব্দ কোনো খোলা পাঠে যাচাই করা যায়নি। তাই বর্ণনাটি এখানে শুধু উল্লেখ করা হলো, এর উপর কিছুই দাঁড় করানো হয়নি। আমাদের আনা কোনো তাফসীর এ আয়াতের সঙ্গে অন্য কোনো হাদীস জোড়েনি, নাযিলের প্রেক্ষাপটও বলেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Sentence Puts Its News",
          "bn": "বাক্যের খবরটা কোথায়"
        },
        "p": [
          {
            "en": "The commentators parse the opening in two ways, and the choice changes what the sentence reports. On the first, tanzil, sending down, is the subject, the mubtada', and its predicate, the khabar, is mina-llahi-l-'azizi-l-hakim. Al-Qurtubi gives this analysis first. At-Tabari makes it his own, and his paraphrase turns the sentence round to show it: from Allah, the Mighty, the Wise, is the sending down of the Book. Al-Baghawi records it as a second view, introduced with qila, it is said.",
            "bn": "আয়াতের শুরুটা তাফসীরকারেরা দুইভাবে বিশ্লেষণ করেন। কোনটা ধরা হলো, তার উপর নির্ভর করে বাক্যটা আসলে কী খবর দিচ্ছে। প্রথম বিশ্লেষণে তানযীল, অর্থাৎ নাযিল করা, হলো উদ্দেশ্য (মুবতাদা)। আর তার বিধেয় (খাবার) হলো মিনাল্লাহিল আযীযিল হাকীম। কুরতুবী এটি আগে বলেন। তাবারী এটিকেই নিজের মত হিসেবে নেন, আর বাক্যটা উল্টে দিয়ে অর্থ দেখিয়ে দেন: মহাপরাক্রমশালী, প্রজ্ঞাময় আল্লাহর পক্ষ থেকেই কিতাবের নাযিল। বাগাভী এটিকে দ্বিতীয় মত হিসেবে আনেন, কীলা অর্থাৎ 'বলা হয়' দিয়ে।"
          },
          {
            "en": "On the second analysis a subject is understood but not spoken: hadha, this. The sentence then runs, this is the sending down of the Book from Allah. Al-Qurtubi gives this view in the name of al-Farra'. Al-Baghawi puts it first, glossing the verse as hadha tanzilu-l-kitabi mina-llah. At-Tabari allows it as well. The difference lies in weight. On the first parsing, the news the sentence delivers is the Book's source. On the second, the sentence first points at the Book and then names it as something sent down.",
            "bn": "দ্বিতীয় বিশ্লেষণে উদ্দেশ্যটা উহ্য থাকে, মুখে বলা হয় না: হাযা, অর্থাৎ এটি। তখন বাক্যটা দাঁড়ায়: এটি আল্লাহর পক্ষ থেকে কিতাবের নাযিল। কুরতুবী এ মত আনেন ফাররার নামে। বাগাভী এটিকেই প্রথমে রাখেন, আর আয়াতের ব্যাখ্যা দেন হাযা তানযীলুল কিতাবি মিনাল্লাহ বলে। তাবারীও একে জায়েয বলেন। পার্থক্যটা ভারের। প্রথম বিশ্লেষণে বাক্যের আসল খবর হলো কিতাবের উৎস। দ্বিতীয়টিতে বাক্য আগে কিতাবের দিকে ইশারা করে, তারপর জানায়, এ জিনিস নাযিল হয়ে এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Annexed to a Definite Noun",
          "bn": "নির্দিষ্ট শব্দের সঙ্গে জোড়া"
        },
        "p": [
          {
            "en": "At-Tabari explains why he prefers the first parsing here. He cites suratun anzalnaha, a surah which We have sent down (24:1), as an example of a noun raised by an unspoken 'this'. Then he compares the two openings. Tanzil, though it names an act, comes close to being definite, because it is annexed to a definite noun, al-kitab; so it reads well as a subject with what follows as its predicate. Surah is indefinite, and the same construction does not read well there.",
            "bn": "এখানে প্রথম বিশ্লেষণটি কেন ভালো, তাবারী তার কারণ বলেন। তিনি উদাহরণ আনেন সূরাতুন আনযালনাহা, একটি সূরা যা আমি নাযিল করেছি (২৪:১)। সেখানে উহ্য 'এটি' ধরে শব্দটি পড়া হয়। তারপর তিনি দুই সূচনা পাশাপাশি রাখেন। তানযীল একটা কাজের নাম হলেও নির্দিষ্ট বিশেষ্যের কাছাকাছি, কারণ এটি জুড়ে আছে একটি নির্দিষ্ট শব্দ, আল-কিতাবের সঙ্গে। তাই একে উদ্দেশ্য আর পরের অংশকে তার বিধেয় ধরা সুন্দর হয়। সূরা শব্দটি অনির্দিষ্ট, সেখানে এমন গঠন সুন্দর হয় না।"
          },
          {
            "en": "Al-Qurtubi adds a further possibility from the grammarians. Al-Kisa'i and al-Farra' both allowed tanzila, with an accusative ending, as the object of an unstated verb. Al-Kisa'i supplies the verb as follow and read: follow and read the sending down of the Book. Al-Farra' takes it as ighra', urging, like kitaba-llahi 'alaykum, the decree of Allah upon you (4:24), meaning hold to it. This is a grammarians' allowance. The text does not call it a recited reading, and it is not offered as such here.",
            "bn": "কুরতুবী ব্যাকরণবিদদের আরেকটি সম্ভাবনার কথাও আনেন। কিসাঈ ও ফাররা দুজনেই তানযীলা পড়াকে, অর্থাৎ যবর দিয়ে, জায়েয ধরেছেন। তখন এটি উহ্য কোনো ক্রিয়ার কর্ম। কিসাঈ ক্রিয়াটি ধরেন অনুসরণ করো ও পড়ো: কিতাবের নাযিল অনুসরণ করো, পড়ো। ফাররা একে ধরেন ইগরা হিসেবে, মানে উৎসাহ দিয়ে আঁকড়ে ধরতে বলা। যেমন কিতাবাল্লাহি আলাইকুম, তোমাদের উপর আল্লাহর বিধান (৪:২৪), অর্থাৎ একে ধরে থাকো। এটা ব্যাকরণবিদদের দেওয়া অবকাশ মাত্র। পাঠে একে তিলাওয়াতের কোনো কিরাআত বলা হয়নি, এখানেও তা বলা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Written, and From No Other",
          "bn": "লিখিত, আর অন্য কারও নয়"
        },
        "p": [
          {
            "en": "What al-kitab names here is not left open. Al-Qurtubi says the Book is the Qur'an, and gives the reason for the word: it is so called because it is maktub, written. Ibn Kathir opens the same way: Allah informs that the sending down of this Book, the mighty Qur'an, is from Him. At-Tabari's paraphrase turns the verse towards its first hearer: the Book which We have sent down to you, O Muhammad ﷺ, is from Allah, the Mighty, the Wise.",
            "bn": "আল-কিতাব বলতে এখানে কী বোঝানো হয়েছে, তা খোলা রাখা হয়নি। কুরতুবী বলেন, কিতাব মানে কুরআন। শব্দটির কারণও তিনি বলেন: একে কিতাব বলা হয়, কারণ তা মাকতূব, লিখিত। ইবন কাসীরও শুরু করেন একইভাবে: আল্লাহ জানাচ্ছেন, এই কিতাব, অর্থাৎ মহান কুরআনের নাযিল তাঁরই পক্ষ থেকে। তাবারীর ব্যাখ্যা আয়াতটিকে ফিরিয়ে দেয় তার প্রথম শ্রোতার দিকে: হে মুহাম্মাদ ﷺ, যে কিতাব আমি তোমার উপর নাযিল করেছি, তা মহাপরাক্রমশালী, প্রজ্ঞাময় আল্লাহর পক্ষ থেকে।"
          },
          {
            "en": "Several of them then draw the same consequence. At-Tabari adds la min ghayrihi, not from anyone else, and then fa-la takunanna fi shakkin min dhalik, so do not be in any doubt of that. Al-Baghawi closes with the same three words: from Allah, not from anyone else. Ibn Kathir says it is the truth in which there is no uncertainty and no doubt. The Muyassar builds the point into its wording with innama: the sending down of the Qur'an is only from Allah.",
            "bn": "এরপর তাঁদের কয়েকজন একই সিদ্ধান্ত টানেন। তাবারী যোগ করেন লা মিন গাইরিহী, অন্য কারও কাছ থেকে নয়। তারপর বলেন ফালা তাকূনান্না ফী শাক্কিম মিন যালিক, কাজেই এ ব্যাপারে কোনো সন্দেহে থেকো না। বাগাভীও শেষ করেন সেই তিনটি শব্দ দিয়ে: আল্লাহর পক্ষ থেকে, অন্য কারও কাছ থেকে নয়। ইবন কাসীর বলেন, এটি সেই সত্য, যাতে কোনো সংশয় নেই, কোনো সন্দেহ নেই। মুয়াসসার কথাটা বসিয়ে দেয় নিজের বাক্যের গঠনেই, ইন্নামা শব্দ দিয়ে: কুরআনের নাযিল কেবল আল্লাহরই পক্ষ থেকে।"
          },
          {
            "en": "Put together, the glosses agree on what the verse is doing. Before the surah asks anything of its hearers, it says whose words these are, and denies them any other source. The command in 39:2, so worship Allah, sincere to Him in religion, reaches a hearer who has already been told where it comes from, and the doubt that at-Tabari's paraphrase rules out is doubt about that very source.",
            "bn": "সব মিলিয়ে ব্যাখ্যাগুলো একটা বিষয়ে একমত: আয়াতটি আসলে কী করছে। শ্রোতার কাছে কিছু চাওয়ার আগেই সূরা জানিয়ে দেয়, কথাগুলো কার। অন্য কোনো উৎসের সম্ভাবনাও নাকচ করে দেয়। ৩৯:২ আয়াতের হুকুম, অতএব দ্বীনকে তাঁর জন্য খাঁটি রেখে আল্লাহর ইবাদত করো, এমন শ্রোতার কাছে পৌঁছায়, যাকে আগেই বলে দেওয়া হয়েছে হুকুমটা কোথা থেকে আসছে। তাবারীর ব্যাখ্যা যে সন্দেহ দূর করে, তা ঠিক এই উৎস নিয়েই সন্দেহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Glosses on Two Closing Names",
          "bn": "শেষের দুই নামের ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Each commentator glosses the closing names in his own words. For al-'Aziz, the Mighty, at-Tabari says mighty in His vengeance on His enemies. Ibn Kathir says al-mani'u-l-janab, whose side cannot be breached. The Muyassar joins two ideas: mighty in His power and His vengeance. As-Sa'di speaks of al-'izza allati qahara biha kulla makhluq, the might by which He has subdued every created thing, and before which everything is humbled.",
            "bn": "শেষের নাম দুটির ব্যাখ্যা প্রত্যেকে দেন নিজের ভাষায়। আল-আযীয, মহাপরাক্রমশালী: তাবারী বলেন, শত্রুদের কাছ থেকে প্রতিশোধ নেওয়ায় পরাক্রমশালী। ইবন কাসীর বলেন আল-মানীউল জানাব, যাঁর সীমানা কেউ ভেদ করতে পারে না। মুয়াসসার দুটি ভাব এক করে: নিজের ক্ষমতায় ও প্রতিশোধে পরাক্রমশালী। সা'দী বলেন আল-ইযযাতুল্লাতী কাহারা বিহা কুল্লা মাখলূক, সেই পরাক্রম যা দিয়ে তিনি প্রতিটি সৃষ্টিকে বশ করেছেন, যার সামনে সবকিছু নত।"
          },
          {
            "en": "For al-Hakim, the Wise, at-Tabari says wise in His tadbir, His management of His creation. The Muyassar says wise in His management and His rulings. Ibn Kathir widens the field: wise in His sayings and His acts, His law and His decree. As-Sa'di says wise in His creation and His command. None of them sets his gloss against another's; they differ in reach, not substance. The same two names close 45:2 and 46:2, whose articles weigh these glosses at more length.",
            "bn": "আল-হাকীম, প্রজ্ঞাময়: তাবারী বলেন, সৃষ্টির তদবীরে, অর্থাৎ ব্যবস্থাপনায় প্রজ্ঞাময়। মুয়াসসার বলে, তাঁর ব্যবস্থাপনায় ও বিধানে প্রজ্ঞাময়। ইবন কাসীর পরিসর বাড়িয়ে দেন: তাঁর কথায় ও কাজে, তাঁর শরীয়তে ও তাকদীরে প্রজ্ঞাময়। সা'দী বলেন, সৃষ্টিতে ও আদেশে প্রজ্ঞাময়। কেউ নিজের ব্যাখ্যাকে অন্যের বিপরীতে দাঁড় করান না। পার্থক্য পরিসরে, মূল কথায় নয়। এই দুটি নাম দিয়েই ৪৫:২ ও ৪৬:২ আয়াত শেষ হয়। সেখানকার প্রবন্ধে এসব ব্যাখ্যা আরও বিস্তারে ওজন করা হয়েছে।"
          },
          {
            "en": "At-Tabari's word 'enemies' needs one plain sentence. It describes an attribute of Allah; the verse names no people, and the gloss is not a label for any reader to place on anyone living. Who opposes Allah, and what becomes of them, is His to judge. What the name gives the reader is narrower and nearer: the One who sent the Book cannot be overpowered, so nothing in it can be overruled by anyone.",
            "bn": "তাবারীর 'শত্রু' শব্দটি নিয়ে একটা কথা সোজাসুজি বলা দরকার। শব্দটি আল্লাহর একটি গুণের বর্ণনা। আয়াতে কোনো জাতির নাম নেই, আর এ ব্যাখ্যা কোনো জীবিত মানুষের গায়ে লাগানোর তকমা নয়। কে আল্লাহর বিরোধিতা করে আর তার কী পরিণতি, সে বিচার তাঁর। পাঠকের জন্য নামটির শিক্ষা বরং আরও কাছের: যিনি কিতাব পাঠিয়েছেন, তাঁকে কেউ পরাস্ত করতে পারে না। তাই কিতাবের কোনো কথা কেউ বাতিল করে দিতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Speech Follows the Speaker",
          "bn": "কথা চলে বক্তার পিছু"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse as Allah informing about the greatness of the Qur'an and the majesty of the One who spoke it and from whom it came down. He glosses the name Allah as the One whose attribute is divinity over creation, by reason of His greatness and perfection. Then he gives a short argument of his own. The Qur'an comes down from One so described, and wa-l-kalamu wasfun li-l-mutakallim, wa-l-wasfu yatba'u-l-mawsuf: speech is an attribute of the one who speaks, and an attribute follows what it describes.",
            "bn": "সা'দী আয়াতটিকে পড়েন এভাবে: আল্লাহ জানাচ্ছেন কুরআনের মহত্ত্বের কথা, আর তাঁর মহিমার কথা, যিনি এ কালাম বলেছেন এবং যাঁর কাছ থেকে তা নাযিল হয়েছে। আল্লাহ নামের ব্যাখ্যায় তিনি বলেন, তিনিই সেই সত্তা, সৃষ্টির উপর উলূহিয়্যাত যাঁর গুণ, তাঁর মহত্ত্ব ও পূর্ণতার কারণে। তারপর তিনি নিজের একটি ছোট যুক্তি দেন। কুরআন এসেছে এমন গুণের অধিকারীর কাছ থেকে। ওয়াল কালামু ওয়াসফুন লিল মুতাকাল্লিম, ওয়াল ওয়াসফু ইয়াতবাউল মাওসূফ: কথা বক্তার গুণ, আর গুণ চলে যার গুণ তার অনুসরণে।"
          },
          {
            "en": "So, he goes on, just as Allah is perfect in every respect, with nothing like Him, His speech too is perfect in every respect, with nothing like it. This alone, he says, is enough to describe the Qur'an, and it shows its rank. It is given here as his reasoning on this verse. Read beside the verse, it suggests why the sender is named before anything else is said about the Book; that link is drawn here, not by him.",
            "bn": "তিনি বলে চলেন, আল্লাহ যেমন সব দিক থেকে পূর্ণ, যাঁর কোনো তুলনা নেই, তেমনি তাঁর কালামও সব দিক থেকে পূর্ণ, তারও কোনো তুলনা নেই। তাঁর মতে কুরআনের পরিচয়ের জন্য এটুকুই যথেষ্ট, আর এটাই তার মর্যাদা দেখিয়ে দেয়। এখানে তা রাখা হলো এ আয়াতের উপর তাঁর নিজের যুক্তি হিসেবে। আয়াতের পাশে রেখে পড়লে এখান থেকে একটা কারণ আন্দাজ করা যায়, কেন কিতাব নিয়ে আর কিছু বলার আগে প্রেরকের নাম আসে। তবে এ সংযোগ আমাদের টানা, তাঁর নয়।"
          },
          {
            "en": "He then adds two further marks of the Book's perfection, and both lean on the next verse. One is the one it was sent down upon, Muhammad ﷺ, whom he calls the noblest of creation, from which he concludes that it is the noblest of books. The other is what it was sent down with: al-haqq, the truth, which 39:2 names outright. Those points belong to 39:2 and are only pointed to here.",
            "bn": "এরপর তিনি কিতাবের পূর্ণতার আরও দুটি চিহ্ন যোগ করেন, আর দুটিই পরের আয়াতের উপর ভর দেয়। একটি হলো, কার উপর তা নাযিল হয়েছে: মুহাম্মাদ ﷺ, যাঁকে তিনি সৃষ্টির শ্রেষ্ঠ বলেন। এ থেকে তিনি সিদ্ধান্ত টানেন, এটিও সব কিতাবের মধ্যে শ্রেষ্ঠ। অন্যটি হলো, কী নিয়ে তা নাযিল হয়েছে: আল-হাক, অর্থাৎ সত্য, যা ৩৯:২ আয়াত স্পষ্ট ভাষায় বলে। এ কথাগুলো ৩৯:২ আয়াতের বিষয়, এখানে কেবল সেদিকে ইশারা করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "One Opening, Heard Again",
          "bn": "একই সূচনা, বারবার"
        },
        "p": [
          {
            "en": "Ibn Kathir sets the verse beside two passages that speak of the Qur'an in similar terms. In 26:192 to 26:195 it is the sending down of the Lord of the worlds, brought by the trustworthy Spirit upon the Prophet's ﷺ heart in a clear Arabic tongue. In 41:41 and 41:42 it is a mighty Book, kitabun 'aziz, that falsehood cannot reach from before it or behind it, a sending down from the Wise, the Praiseworthy. He cites both without comment, and so does this article.",
            "bn": "ইবন কাসীর আয়াতটির পাশে এমন দুটি অংশ রাখেন, যেগুলো কুরআনের কথা বলে কাছাকাছি ভাষায়। ২৬:১৯২ থেকে ২৬:১৯৫ আয়াতে তা জগতসমূহের রবের নাযিল করা বাণী, যা বিশ্বস্ত রূহ নিয়ে এসেছেন নবী ﷺ-এর অন্তরে, স্পষ্ট আরবি ভাষায়। ৪১:৪১ ও ৪১:৪২ আয়াতে তা এক মহিমান্বিত কিতাব, কিতাবুন আযীয। মিথ্যা তার কাছে আসতে পারে না, সামনে থেকেও না, পেছন থেকেও না। তা প্রজ্ঞাময়, প্রশংসিত সত্তার পক্ষ থেকে নাযিল। তিনি আয়াতগুলো শুধু উদ্ধৃত করেন, এ প্রবন্ধও তা-ই করে।"
          },
          {
            "en": "The Qur'an itself repeats the opening. The same six words begin 45:2 and 46:2, each after the letters Ha Mim, and 40:2 begins the same way but closes on al-'alim, the Knowing. In mushaf order az-Zumar is the first place the sentence stands. It also follows directly on the close of Sad, where the Qur'an is called a reminder to the worlds (38:87). One surah ends by saying what the Book is for; the next begins by saying where it comes from.",
            "bn": "কুরআন নিজেই এই সূচনাটি ফিরিয়ে আনে। হুবহু এই ছয়টি শব্দ দিয়ে শুরু হয় ৪৫:২ ও ৪৬:২ আয়াত, দুই জায়গাতেই হা-মীম হরফের পরে। ৪০:২ আয়াতও একইভাবে শুরু হয়, তবে শেষ হয় আল-আলীম, সর্বজ্ঞ নামে। মুসহাফের ক্রমে বাক্যটি প্রথম আসে সূরা যুমারে। এর ঠিক আগে সূরা সোয়াদ শেষ হয়েছে কুরআনকে জগতবাসীর জন্য উপদেশ বলে (৩৮:৮৭)। একটি সূরা শেষ হয় কিতাব কীসের জন্য তা বলে, পরেরটি শুরু হয় কিতাব কোথা থেকে এসেছে তা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Pause Before the Page",
          "bn": "পাতা খোলার আগে একটু থামা"
        },
        "p": [
          {
            "en": "The verse asks nothing of its hearer in so many words; its work is to settle standing. What follows in az-Zumar is demanding: sincere worship in 39:2 and 39:3, the case against taking protectors besides Allah, and later the call to servants who have wronged themselves in 39:53. Each of these lands differently on a reader who has first accepted the sentence about the source.",
            "bn": "আয়াতটি সরাসরি শ্রোতার কাছে কিছু চায় না। এর কাজ মর্যাদাটা আগে ঠিক করে দেওয়া। সূরা যুমারে এর পরে যা আসে, তা ভারী দাবি: ৩৯:২ ও ৩৯:৩ আয়াতে খাঁটি ইবাদত, আল্লাহকে বাদ দিয়ে অভিভাবক ধরার বিরুদ্ধে যুক্তি, আর পরে ৩৯:৫৩ আয়াতে নিজের উপর জুলুম করা বান্দাদের প্রতি ডাক। যে পাঠক আগে উৎসের কথাটা মেনে নিয়েছে, তার কাছে এর প্রতিটি কথা অন্যভাবে পৌঁছায়।"
          },
          {
            "en": "In practice this can be as small as a pause before reading: these words are from Allah, the Mighty, so nothing in them can be overruled; and from the Wise, so nothing in them is misplaced. The commentators' glosses give the two names that content, might whose side cannot be breached, and wisdom in what He says and does, ordains and decrees. A reader who carries those two thoughts onto a page will find it harder to treat a command as a suggestion, or a warning as noise.",
            "bn": "বাস্তবে এটা হতে পারে পড়ার আগে ছোট্ট একটা বিরতি: এ কথাগুলো মহাপরাক্রমশালী আল্লাহর, তাই এর কোনো কিছু কেউ বাতিল করতে পারে না। আর প্রজ্ঞাময়ের কথা, তাই এর কোনো কিছুই বেজায়গায় নেই। তাফসীরকারদের ব্যাখ্যা নাম দুটিকে এই অর্থই দেয়: এমন পরাক্রম যার সীমানা ভেদ করা যায় না, আর এমন প্রজ্ঞা যা আছে তাঁর কথায়, কাজে, বিধানে ও তাকদীরে। এই দুটি ভাবনা নিয়ে যে পাতায় চোখ রাখে, তার পক্ষে হুকুমকে নিছক পরামর্শ, কিংবা সতর্কবাণীকে নিছক আওয়াজ ভাবা কঠিন হয়ে যায়।"
          }
        ]
      }
    ]
  },
  "39:3": {
    "sections": [
      {
        "h": {
          "en": "Alā After the Command",
          "bn": "আদেশের পরে 'আলা'"
        },
        "p": [
          {
            "en": "Surah az-Zumar opens with two statements and a command. 39:1 says the Book is sent down from Allah, the Mighty, the Wise. 39:2 tells the Prophet ﷺ that it came down with the truth, so worship Allah, making religion sincerely His. 39:3 then begins with alā, a particle that calls the hearer to attend, and states as a fact what 39:2 had given as an order: to Allah belongs the pure religion. As-Sa'di calls the sentence a confirmation of the command to sincerity.",
            "bn": "সূরা যুমার শুরু হয় দুটি ঘোষণা আর একটি আদেশ দিয়ে। ৩৯:১ বলে, এ কিতাব নাযিল হয়েছে মহাপরাক্রমশালী, প্রজ্ঞাময় আল্লাহর কাছ থেকে। ৩৯:২ নবী ﷺ-কে জানায়, কিতাবটি সত্যসহ নেমেছে, অতএব দ্বীনকে তাঁর জন্য খাঁটি করে আল্লাহর ইবাদত করো। এরপর ৩৯:৩ শুরু হয় 'আলা' দিয়ে। এ অব্যয় শ্রোতাকে সজাগ হতে ডাকে। ৩৯:২ যা আদেশ আকারে দিয়েছিল, এখানে তা-ই বলা হচ্ছে সত্য হিসেবে: খাঁটি দ্বীন আল্লাহরই। সা'দী এ বাক্যকে বলেন ইখলাসের আদেশের পাকাপোক্ত সমর্থন।"
          },
          {
            "en": "The rest of the verse turns to those who ignored the command. It quotes them, answers them with a promise of judgment, and closes by describing the person Allah does not guide. As-Sa'di traces this order: having commanded tawhid and sincerity, Allah forbade associating others with Him and told of the blame that falls on whoever does so.",
            "bn": "আয়াতের বাকি অংশ ফেরে তাদের দিকে, যারা আদেশটি মানেনি। তাদের কথা উদ্ধৃত করে, জবাবে ফয়সালার প্রতিশ্রুতি দেয়, আর শেষ করে এমন মানুষের বর্ণনায়, যাকে আল্লাহ পথ দেখান না। সা'দী এ ক্রমটাই দেখান। তাওহীদ ও ইখলাসের আদেশ দেওয়ার পর আল্লাহ শিরক নিষেধ করেছেন, আর যে শিরক করে তার নিন্দার কথা জানিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Religion With Nothing Mixed In",
          "bn": "যে দ্বীনে কিছু মেশানো নেই"
        },
        "p": [
          {
            "en": "Ad-dīn here is taken by at-Tabari as worship and obedience: to Allah alone they belong, pure, with no share in them for anyone else. His reason is ownership. Everything besides Allah is His property, and the one owned owes obedience to its owner, not to one who owns nothing of it. Al-Muyassar says the same in fewer words: complete obedience, free of shirk. Al-Qurtubi defines al-khāliṣ simply as that which nothing mixes with.",
            "bn": "তাবারী এখানে দ্বীন অর্থ নেন ইবাদত ও আনুগত্য। এ দুটো কেবল আল্লাহর, খাঁটিভাবে, তাতে আর কারও কোনো অংশ নেই। তাঁর যুক্তি মালিকানা। আল্লাহ ছাড়া যা কিছু আছে সবই তাঁর মালিকানায়। আর যে মালিকানাধীন, তার আনুগত্য পাওনা মালিকের, এমন কারও নয় যে তার কিছুরই মালিক নয়। মুয়াসসার একই কথা বলে আরও অল্পে: শিরকমুক্ত পূর্ণ আনুগত্য। কুরতুবী আল-খালিসের সংজ্ঞা দেন সাদামাটাভাবে: যাতে কিছু মেশে না।"
          },
          {
            "en": "Ibn Kathir reads the phrase from the side of acceptance: Allah accepts no deed unless its doer made it sincerely for Him alone, with no partner. Qatada gave a shorter gloss, which at-Tabari reports with his chain and Ibn Kathir and al-Baghawi repeat: the pure religion is the testimony that there is no god but Allah. Al-Baghawi adds two readings, each under it is said: that none but Allah is entitled to the pure religion, and that the religion pure of shirk is Allah's.",
            "bn": "ইবন কাসীর বাক্যটি পড়েন কবুলের দিক থেকে। যে আমল কেবল আল্লাহর জন্য, শরিক ছাড়া, খাঁটি করে করা হয়নি, আল্লাহ তা কবুল করেন না। কাতাদা আরও সংক্ষেপে অর্থ বলেছেন। তাবারী নিজের সনদে তা বর্ণনা করেন, ইবন কাসীর ও বাগাভীও তা আনেন: খাঁটি দ্বীন হলো এ সাক্ষ্য যে আল্লাহ ছাড়া কোনো ইলাহ নেই। বাগাভী 'বলা হয়' দিয়ে আরও দুটি অর্থ যোগ করেন। একটি: খাঁটি দ্বীন পাওয়ার হকদার আল্লাহ ছাড়া কেউ নয়। অন্যটি: শিরক থেকে মুক্ত দ্বীনই আল্লাহর।"
          }
        ]
      },
      {
        "h": {
          "en": "Love, Fear and Hope Unshared",
          "bn": "ভালোবাসা, ভয়, আশা অবিভক্ত"
        },
        "p": [
          {
            "en": "As-Sa'di looks inward. The pure religion, he says, is the religion Allah approved for Himself and for the best of His creation, because it contains devotion to Allah in loving Him, fearing Him and hoping in Him, and turning to Him both in worship and in seeking what His servants need. That, he writes, is what sets hearts right, purifies and cleanses them. Shirk in any act of worship does the opposite: it corrupts hearts, souls, this world and the next.",
            "bn": "সা'দী দৃষ্টি ফেরান ভেতরের দিকে। তাঁর মতে খাঁটি দ্বীন সেটাই, যা আল্লাহ নিজের জন্য আর তাঁর শ্রেষ্ঠ বান্দাদের জন্য পছন্দ করেছেন। কারণ এতে আছে আল্লাহর প্রতি একনিষ্ঠ ভক্তি: তাঁকে ভালোবাসা, তাঁকে ভয় করা, তাঁর কাছে আশা রাখা। আরও আছে তাঁর দিকে ফেরা, ইবাদতেও, বান্দার প্রয়োজন চাওয়াতেও। সা'দী লেখেন, এটাই অন্তরকে ঠিক করে, পবিত্র ও পরিচ্ছন্ন করে। ইবাদতের যেকোনো অংশে শিরক করে এর উল্টো কাজ। তা অন্তর, রূহ, দুনিয়া ও আখিরাত সবই নষ্ট করে।"
          },
          {
            "en": "He adds that Allah is free of any such shirk and has no part in it, and that He is the most self-sufficient of partners from partnership. The wording echoes a narration in Sahih Muslim, 2985, which is general and not tied to this verse by any fetched tafsir. Abu Hurayra reports that the Messenger of Allah ﷺ said that Allah said: I am the most self-sufficient of partners from partnership; whoever does a deed in which he associates another with Me, I leave him and his partnership.",
            "bn": "সা'দী আরও বলেন, আল্লাহ এমন শিরক থেকে মুক্ত, এতে তাঁর কোনো অংশ নেই। শরিকদের মধ্যে শিরক থেকে তিনিই সবচেয়ে বেশি অমুখাপেক্ষী। কথাটি সহীহ মুসলিমের ২৯৮৫ নম্বর বর্ণনার প্রতিধ্বনি। বর্ণনাটি সাধারণ, যেসব তাফসীর দেখা হয়েছে তার কোনোটি একে এ আয়াতের সঙ্গে জোড়েনি। আবু হুরায়রা (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন, আল্লাহ বলেন: শরিকদের মধ্যে শিরক থেকে আমিই সবচেয়ে অমুখাপেক্ষী। কেউ যদি এমন আমল করে, যাতে আমার সঙ্গে অন্য কাউকে শরিক করে, আমি তাকে ও তার শিরককে ছেড়ে দিই।"
          },
          {
            "en": "Al-Qurtubi relays, from al-Hasan from Abu Hurayra, a report in which the Prophet ﷺ recites this verse to a man who gave for Allah's sake and for people's praise. He names no collector and gives no grading, so this article does not lean on it. He also reports Ibn al-'Arabi taking the verse as proof that intention is required in every act, ablution above all, against Abu Hanifa and al-Walid ibn Muslim from Malik, who held that ablution is valid without it.",
            "bn": "কুরতুবী হাসান থেকে, তিনি আবু হুরায়রা (রাঃ) থেকে একটি বর্ণনা আনেন। তাতে নবী ﷺ এমন এক ব্যক্তিকে এ আয়াত পড়ে শোনান, যে দান করত আল্লাহর জন্যও, মানুষের প্রশংসার জন্যও। কুরতুবী কোনো সংকলকের নাম বা মান উল্লেখ করেননি, তাই এ লেখা ওই বর্ণনার উপর ভর দেয় না। তিনি ইবনুল আরাবীর মতও আনেন। তাঁর মতে আয়াতটি প্রমাণ করে যে প্রতিটি আমলে নিয়ত জরুরি, আর এর মধ্যে সবচেয়ে বড় হলো অজু। এ মতের বিপক্ষে আছেন আবু হানিফা, আর মালিক থেকে ওয়ালীদ ইবন মুসলিমের বর্ণনাও। তাঁদের মতে নিয়ত ছাড়াও অজু হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Unspoken 'They Say'",
          "bn": "না-বলা 'তারা বলে'"
        },
        "p": [
          {
            "en": "The verse quotes the idolaters without a verb of saying. Al-Qurtubi notes that the predicate is left out, meaning they said: we worship them only to bring us near. Al-Baghawi gives the same sense, and both report that Ibn Mas'ud and Ibn 'Abbas recited it with the verb present, qālū mā na'buduhum; al-Qurtubi adds Mujahid to them. At-Tabari, through as-Suddi, also records qālū in Abdullah's reading. The standard text leaves the verb implied.",
            "bn": "মুশরিকদের কথা আয়াত উদ্ধৃত করে, কিন্তু 'বলে' ক্রিয়াটা উল্লেখ না করেই। কুরতুবী বলেন, এখানে খবর উহ্য আছে, অর্থাৎ তারা বলেছিল: আমরা এদের ইবাদত করি শুধু এজন্য যে এরা আমাদের কাছে পৌঁছে দেবে। বাগাভীও একই অর্থ দেন। দুজনেই জানান, ইবন মাসঊদ ও ইবন আব্বাস ক্রিয়াসহ পড়তেন: কালূ মা না'বুদুহুম। কুরতুবী তাঁদের সঙ্গে মুজাহিদের নামও যোগ করেন। তাবারীও সুদ্দীর সূত্রে আবদুল্লাহর কিরাআতে 'কালূ' থাকার কথা লেখেন। প্রচলিত পাঠে ক্রিয়াটা উহ্য।"
          },
          {
            "en": "Ubayy's reading, reported by at-Tabari and by al-Qurtubi from an-Nahhas, turns the quotation into direct address: we worship you only so that you bring us near. At-Tabari explains that in reported speech the absent party is sometimes treated as addressed and sometimes left absent. On zulfā, at-Tabari glosses nearness and rank, as-Suddi says rank, and Ibn Zayd says nearness. Al-Qurtubi and al-Baghawi describe it as a noun standing in for the verbal noun, as if it read li-yuqarribūnā taqrīban, to bring us near with a nearing.",
            "bn": "উবাই-এর কিরাআত তাবারী জানান, কুরতুবীও নাহহাসের বরাতে আনেন। সেখানে উদ্ধৃতিটা সরাসরি সম্বোধন: আমরা তোমাদের ইবাদত করি শুধু এজন্য যে তোমরা আমাদের কাছে পৌঁছে দেবে। তাবারী ব্যাখ্যা করেন, কারও কথা বর্ণনা করার সময় অনুপস্থিতকে কখনো সম্বোধিতের মতো ধরা হয়, কখনো অনুপস্থিতই রাখা হয়। যুলফা শব্দের অর্থ তাবারী করেন নৈকট্য ও মর্যাদা, সুদ্দী বলেন মর্যাদা, ইবন যায়দ বলেন নৈকট্য। কুরতুবী ও বাগাভী বলেন, শব্দটি বিশেষ্য, বসেছে ক্রিয়াবাচক বিশেষ্যের জায়গায়। যেন বলা হয়েছে: লি-ইউকাররিবূনা তাকরীবা, অর্থাৎ আমাদের নৈকট্যে পৌঁছে দেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Images Made for Angels",
          "bn": "ফেরেশতাদের নামে গড়া মূর্তি"
        },
        "p": [
          {
            "en": "Who were the awliyā', the patrons taken besides Him? Al-Qurtubi and al-Baghawi say the idols. At-Tabari reports Mujahid with a wider frame: Quraysh said this of their idols, and those before them said it of the angels, of 'Isa son of Maryam (AS) and of 'Uzayr. Ibn Kathir explains the link between idol and angel. By their own claim, they had made idols in the image of the angels brought near, and worshipped those images as if worshipping the angels themselves.",
            "bn": "আল্লাহকে ছেড়ে যাদের আউলিয়া, অর্থাৎ অভিভাবক বানানো হয়েছিল, তারা কারা? কুরতুবী ও বাগাভী বলেন, মূর্তিগুলো। তাবারী মুজাহিদের একটি বক্তব্য আনেন, যার পরিসর আরও বড়। কুরাইশ এ কথা বলত তাদের মূর্তি সম্পর্কে, আর তাদের আগের লোকেরা বলত ফেরেশতাদের, মারইয়াম-পুত্র ঈসা (আঃ) ও উযাইর সম্পর্কে। মূর্তি আর ফেরেশতার সম্পর্কটা ইবন কাসীর খুলে বলেন। তাদের নিজেদের দাবি অনুযায়ী তারা নৈকট্যপ্রাপ্ত ফেরেশতাদের আকৃতিতে মূর্তি গড়েছিল। সেই মূর্তির পূজাকে তারা ফেরেশতাদেরই ইবাদতের জায়গায় বসিয়েছিল।"
          },
          {
            "en": "What did they want from it? Ibn Kathir says intercession with Allah for victory, provision and the worldly matters that befell them; the return after death they denied outright. Qatada, as-Suddi, Malik from Zayd ibn Aslam, and Ibn Zayd, as he reports, gloss the phrase as: so that they intercede for us and bring us near to Him in rank. Ma'arif al-Qur'an adds that they knew the idols had no awareness or power, yet hoped the angels would be pleased with the reverence shown to their images.",
            "bn": "এর বিনিময়ে তারা কী চাইত? ইবন কাসীর বলেন, আল্লাহর কাছে সুপারিশ, বিজয়ের জন্য, রিজিকের জন্য, দুনিয়ার যেসব বিপদ-আপদ আসত তার জন্য। মৃত্যুর পর ফিরে যাওয়াকে তারা সরাসরি অস্বীকার করত। তাঁর বর্ণনায় কাতাদা, সুদ্দী, যায়দ ইবন আসলাম থেকে মালিক, আর ইবন যায়দ বাক্যটির অর্থ করেন: যাতে তারা আমাদের জন্য সুপারিশ করে আর তাঁর কাছে আমাদের মর্যাদায় নিকটবর্তী করে। মাআরিফুল কুরআন যোগ করে, তারা জানত মূর্তির কোনো চেতনা বা ক্ষমতা নেই। তবু আশা করত, মূর্তিকে দেখানো সম্মানে সেই ফেরেশতারা খুশি হবে, যাদের আকৃতিতে মূর্তি গড়া।"
          },
          {
            "en": "Their own words show they did not deny Allah. Qatada, in al-Qurtubi and al-Baghawi, describes the exchange: asked who their Lord was, who created them and the heavens and the earth, they answered Allah; asked then what their worship of the idols meant, they said it was to bring them near. Ibn Kathir cites their pilgrimage talbiya before Islam: at Your service, You have no partner, except a partner who is Yours; You own him and what he owns.",
            "bn": "তাদের নিজেদের কথাতেই বোঝা যায়, তারা আল্লাহকে অস্বীকার করত না। কুরতুবী ও বাগাভীতে কাতাদা কথোপকথনটা তুলে ধরেন। তাদের জিজ্ঞেস করা হতো, তোমাদের রব কে, কে তোমাদের সৃষ্টি করেছেন, কে আসমান ও জমিন সৃষ্টি করেছেন? তারা বলত, আল্লাহ। তখন জিজ্ঞেস করা হতো, তাহলে মূর্তিপূজার মানে কী? তারা বলত, এরা আমাদের কাছে পৌঁছে দেবে। ইবন কাসীর ইসলামের আগে তাদের হজের তালবিয়া উদ্ধৃত করেন: আমি হাজির, তোমার কোনো শরিক নেই, শুধু সেই শরিক ছাড়া যে তোমারই। তুমি তার মালিক, আর সে যা কিছুর মালিক তারও।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Like a Royal Court",
          "bn": "রাজদরবারের মতো নয়"
        },
        "p": [
          {
            "en": "As-Sa'di names the reasoning behind the excuse: they measured Allah, who has no likeness, against kings. A king can only be reached through notables, intercessors and ministers who carry the subjects' needs to him and soften him toward them. He calls this among the most corrupt of analogies, because it equates Creator and creature despite the vast difference between them, known by reason, by revelation and by the natural disposition alike.",
            "bn": "অজুহাতের পেছনের যুক্তিটা সা'দী ধরিয়ে দেন। যাঁর কোনো সদৃশ নেই, সেই আল্লাহকে তারা মেপেছিল রাজাদের মাপে। রাজার কাছে পৌঁছাতে হয় গণ্যমান্য লোক, সুপারিশকারী আর মন্ত্রীদের মাধ্যমে। তারাই প্রজাদের প্রয়োজন রাজার কাছে তোলে, রাজার মন নরম করে। সা'দী একে বলেন সবচেয়ে বিকৃত তুলনাগুলোর একটি। কারণ এতে স্রষ্টা আর সৃষ্টিকে সমান করা হয়, অথচ দুয়ের মধ্যে বিশাল ফারাক। বিবেক, ওহি আর স্বভাবজাত বোধ, তিনটিই সে ফারাক চেনে।"
          },
          {
            "en": "Kings, he writes, do not know their subjects' conditions and need someone to inform them; they may feel no mercy for the needy and need someone to move them; they fear their ministers and grant requests to keep them content; and they are poor, and may refuse for fear of want. Allah's knowledge encompasses the outward and inward of every matter. He is the Most Merciful of those who show mercy, more merciful to His servants than they are to themselves or their parents are to them.",
            "bn": "সা'দী লেখেন, রাজারা প্রজাদের অবস্থা জানেন না, তাই জানানোর লোক লাগে। অভাবী মানুষের প্রতি তাঁদের মনে হয়তো দয়াই নেই, তাই দয়া জাগানোর লোক লাগে। তাঁরা মন্ত্রীদের ভয় পান, তাদের মন রাখতে আবদার পূরণ করেন। আর তাঁরা নিজেরাও অভাবী, অভাবের ভয়ে হয়তো ফিরিয়ে দেন। আল্লাহর জ্ঞান প্রতিটি বিষয়ের বাইরে-ভেতরে সবকিছু ঘিরে আছে। তিনি দয়ালুদের মধ্যে সবচেয়ে দয়ালু। বান্দারা নিজেদের প্রতি যতটা দয়ালু, তাদের বাবা-মা তাদের প্রতি যতটা দয়ালু, তিনি তার চেয়েও বেশি।"
          },
          {
            "en": "His wealth is complete: if all creation, first to last, gathered on one plain and asked, and He gave each what they asked, it would lessen what He has no more than a needle dipped in the sea lessens it. Every intercessor fears Him, none intercedes without His leave, and all intercession is His. Ibn Kathir makes the same point of the angels: all are servants who intercede only by His leave, for one He is pleased with, unlike princes at a king's court. Ma'arif al-Qur'an cites 53:26.",
            "bn": "তাঁর ঐশ্বর্য পরিপূর্ণ। প্রথম থেকে শেষ পর্যন্ত সব সৃষ্টি যদি এক ময়দানে জড়ো হয়ে চায়, আর তিনি প্রত্যেককে তার চাওয়া দিয়ে দেন, তবু তাঁর ভান্ডার কমবে না, সাগরে সুঁই ডুবিয়ে তুললে সাগর যতটুকু কমে, তার বেশি নয়। প্রত্যেক সুপারিশকারী তাঁকে ভয় করে, তাঁর অনুমতি ছাড়া কেউ সুপারিশ করে না, আর সব সুপারিশ তাঁরই হাতে। ইবন কাসীর ফেরেশতাদের সম্পর্কে একই কথা বলেন। তারা সবাই বান্দা, সুপারিশ করে কেবল তাঁর অনুমতিতে, যার প্রতি তিনি সন্তুষ্ট তার জন্য। রাজদরবারের আমির-উমারার মতো নয়। মাআরিফুল কুরআন উদ্ধৃত করে ৫৩:২৬।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Judged Between",
          "bn": "কাদের মধ্যে ফয়সালা"
        },
        "p": [
          {
            "en": "Inna Allāha yaḥkumu baynahum: Allah will judge between them in what they differ over. The commentators agree the judgment is on the Day of Resurrection, but they draw the circle differently. At-Tabari has Allah decide between these factions who took patrons besides Him in this world, over their differing worship, by sending them all to Hell, except whoever made religion sincerely Allah's, affirmed His oneness and associated nothing with Him. Al-Qurtubi widens it to the people of the religions, each recompensed as deserved.",
            "bn": "ইন্নাল্লাহা ইয়াহকুমু বাইনাহুম: তারা যে বিষয়ে মতভেদ করছে, আল্লাহ তাদের মধ্যে তার ফয়সালা করবেন। তাফসীরকারেরা একমত, এ ফয়সালা কিয়ামতের দিন। কিন্তু গণ্ডিটা তাঁরা আঁকেন ভিন্নভাবে। তাবারীর মতে দুনিয়াতে যেসব দল আল্লাহকে ছেড়ে অভিভাবক ধরেছিল, তাদের নানা রকম ইবাদত নিয়ে মতভেদের ফয়সালা আল্লাহ করবেন সবাইকে জাহান্নামে দিয়ে। বাদ থাকবে কেবল সে, যে দ্বীনকে আল্লাহর জন্য খাঁটি করেছে, তাঁকে এক বলে মেনেছে, তাঁর সঙ্গে কিছু শরিক করেনি। কুরতুবী গণ্ডিটা বড় করেন সব ধর্মের অনুসারী পর্যন্ত। প্রত্যেকে পাবে যা তার প্রাপ্য।"
          },
          {
            "en": "Al-Muyassar and as-Sa'di read the two sides as the sincere believers and those who associate others with Allah; as-Sa'di adds that the sentence carries a warning to the latter, and that His verdict is already known: the sincere in gardens of bliss, and Paradise forbidden to whoever associates partners with Him. Ibn Kathir keeps it to all creatures, each repaid for his deeds, and cites 34:40 and 34:41, where the angels, asked whether these people worshipped them, disown them.",
            "bn": "মুয়াসসার ও সা'দী দুই পক্ষকে পড়েন এভাবে: একদিকে খাঁটি মুমিনেরা, অন্যদিকে যারা আল্লাহর সঙ্গে অন্যকে শরিক করে। সা'দী যোগ করেন, বাক্যটির ভেতরে দ্বিতীয় দলের জন্য হুঁশিয়ারি আছে, আর তাঁর রায় আগেই জানা। খাঁটি মুমিনেরা থাকবে নিয়ামতের জান্নাতে, আর যে শিরক করে তার জন্য জান্নাত হারাম। ইবন কাসীর ফয়সালাকে রাখেন সব সৃষ্টির উপর, প্রত্যেকে পাবে নিজের আমলের প্রতিদান। তিনি উদ্ধৃত করেন ৩৪:৪০ ও ৩৪:৪১। সেখানে ফেরেশতাদের জিজ্ঞেস করা হয়, এরা কি তোমাদের ইবাদত করত? তারা এদের সঙ্গে সম্পর্ক অস্বীকার করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Lying and Refusing Gifts",
          "bn": "মিথ্যা আর নিয়ামত অস্বীকার"
        },
        "p": [
          {
            "en": "The verse closes: Allah does not guide whoever is kādhib kaffār. At-Tabari reads kādhib as a person who fabricates against Allah, says what is false about Him and ascribes to Him what is not His attribute, such as claiming He has a child; kaffār as someone ungrateful for His blessings, denying His lordship. Al-Baghawi ties the lie to this verse's excuse: whoever says the gods intercede has lied, and taking gods besides Him is enough as a lie and as disbelief.",
            "bn": "আয়াতের শেষ কথা: যে কাযিব ও কাফফার, আল্লাহ তাকে পথ দেখান না। তাবারীর মতে কাযিব সে, যে আল্লাহর নামে মিথ্যা রচনা করে, তাঁর সম্পর্কে বাতিল কথা বলে, তাঁর প্রতি এমন কিছু আরোপ করে যা তাঁর গুণ নয়, যেমন তাঁর সন্তান আছে বলে দাবি করা। আর কাফফার সে, যে তাঁর নিয়ামতের নাশোকরি করে, তাঁর রুবূবিয়্যাত অস্বীকার করে। বাগাভী মিথ্যাটাকে জোড়েন এ আয়াতের অজুহাতের সঙ্গে। যে বলে উপাস্যরা সুপারিশ করবে, সে মিথ্যা বলেছে। আল্লাহকে ছেড়ে উপাস্য ধরাটাই মিথ্যা ও কুফর হিসেবে যথেষ্ট।"
          },
          {
            "en": "Ibn Kathir describes a person whose intent is lying and fabrication against Allah, and whose heart rejects His signs and proofs. As-Sa'di dwells on why guidance does not reach such a person: lying or disbelief has become his settled description, so that admonitions and signs come to him and it does not leave him. He denies them, and so he has shut the door on himself, and is punished by a seal on his heart. Al-Muyassar puts it as not being granted success toward the straight path.",
            "bn": "ইবন কাসীর এমন মানুষের কথা বলেন, যার উদ্দেশ্যই আল্লাহর নামে মিথ্যা ও অপবাদ রচনা, আর যার অন্তর তাঁর নিদর্শন ও প্রমাণ অস্বীকার করে। এমন মানুষের কাছে হেদায়েত পৌঁছায় না কেন, সা'দী তা নিয়ে থামেন। মিথ্যা বা কুফর তার স্থায়ী পরিচয় হয়ে গেছে। উপদেশ আসে, নিদর্শন আসে, তবু সে স্বভাব যায় না। সে এগুলো অস্বীকার করে। এভাবে নিজের দরজা সে নিজেই বন্ধ করেছে, আর শাস্তি হিসেবে তার অন্তরে মোহর পড়েছে। মুয়াসসার কথাটা বলে এভাবে: সরল পথের হেদায়েতের তাওফীক সে পায় না।"
          },
          {
            "en": "Al-Qurtubi gives a different emphasis: whoever the decree has preceded with disbelief does not come to guidance, meaning the religion Allah approved, Islam, as in 5:3. He presents this as a reply to some theologians on the question of decree. As-Sa'di's account dwells on the person's own repeated refusal; al-Qurtubi's on what was decreed beforehand. The two are stated here as each wrote them, without choosing between them.",
            "bn": "কুরতুবীর জোর অন্য জায়গায়। যার ব্যাপারে কুফরের ফয়সালা আগেই হয়ে আছে, সে হেদায়েত পায় না, অর্থাৎ আল্লাহর পছন্দের দ্বীন ইসলামের দিশা পায় না, যেমন ৫:৩ আয়াতে আছে। তিনি এটাকে তাকদীর প্রশ্নে কিছু কালামশাস্ত্রবিদের জবাব হিসেবে পেশ করেন। সা'দীর বর্ণনার জোর মানুষটির নিজের বারবার ফিরিয়ে দেওয়ায়। কুরতুবীর জোর আগে থেকে নির্ধারিত বিষয়ে। দুজনের কথা এখানে রাখা হলো যেভাবে তাঁরা লিখেছেন, কোনোটিকে বেছে না নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighing One's Own Intention",
          "bn": "নিজের নিয়ত মেপে দেখা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse quotes the idolaters in the time of the Prophet ﷺ, who served idols and images in the hope of being brought near, and it describes what the text describes. It names no living person or community, and it gives no licence to apply its words to any present-day Muslim, practice or group, or to settle current disputes among Muslims with it. Its own closing sentence leaves the judgment of what people differ over to Allah on the Day of Resurrection.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নবী ﷺ-এর যুগের মুশরিকদের কথা উদ্ধৃত করে, যারা নৈকট্যের আশায় মূর্তি ও প্রতিমার পূজা করত। আয়াতে যা আছে, আয়াত তা-ই বর্ণনা করে। এতে কোনো জীবিত মানুষ বা সম্প্রদায়ের নাম নেই। আজকের কোনো মুসলিম, কোনো আমল বা কোনো দলের উপর এর কথা চাপিয়ে দেওয়ার অনুমতি এ আয়াত দেয় না, মুসলিমদের বর্তমান বিতর্কের মীমাংসাও এ দিয়ে করার নয়। আয়াতের নিজের বাক্যই মানুষের মতভেদের ফয়সালা ছেড়ে দিয়েছে কিয়ামতের দিন আল্লাহর হাতে।"
          },
          {
            "en": "What the verse asks of its reader points inward. Its first sentence is a standard to measure oneself against: is my religion pure, with nothing mixed in? Ibn Kathir makes that a question of acceptance, and as-Sa'di a question of the heart's love, fear and hope. The excuse it quotes shows how a person can believe in Allah and still hand part of his worship elsewhere. Its honest use is to check one's own intention before each deed.",
            "bn": "আয়াত পাঠকের কাছে যা চায়, তা ভেতরের দিকে ফেরানো। এর প্রথম বাক্যটা নিজেকে মাপার মানদণ্ড: আমার দ্বীন কি খাঁটি, তাতে কি কিছু মেশানো নেই? ইবন কাসীরের ব্যাখ্যায় এটা কবুল হওয়ার প্রশ্ন, সা'দীর ব্যাখ্যায় অন্তরের ভালোবাসা, ভয় আর আশার প্রশ্ন। আয়াত যে অজুহাত উদ্ধৃত করে, তা দেখায় মানুষ আল্লাহকে বিশ্বাস করেও কীভাবে ইবাদতের একটা অংশ অন্যত্র দিয়ে ফেলতে পারে। আয়াতের সৎ ব্যবহার তাই একটাই: প্রতিটি আমলের আগে নিজের নিয়ত যাচাই করা।"
          }
        ]
      }
    ]
  },
  "39:5": {
    "sections": [
      {
        "h": {
          "en": "From Claims to the Sky",
          "bn": "দাবির কথা ছেড়ে আকাশের দিকে"
        },
        "p": [
          {
            "en": "Surah az-Zumar opens with a Book sent down in truth, bil-haqq, and a command to worship Allah with religion made sincere for Him (39:2). It then quotes people who took protectors besides Him and said they worshipped them only to be brought near (39:3), and it answers the notion of a son by naming Him al-Wahid, al-Qahhar (39:4). With 39:5 the register changes. The surah stops quoting claims and points upward, at the heavens and the earth, the night and the day, the sun and the moon.",
            "bn": "সূরা যুমার শুরু হয় এমন কিতাবের কথা দিয়ে, যা নাজিল হয়েছে সত্যসহ, বিল-হাক্ক। সঙ্গে আদেশ: দ্বীনকে তাঁর জন্য খাঁটি করে আল্লাহর ইবাদত করো (৩৯:২)। এরপর উদ্ধৃত হয় তাদের কথা, যারা তাঁকে ছেড়ে অন্যদের অভিভাবক বানিয়েছে আর বলেছে, ওদের ইবাদত করি শুধু নৈকট্য পাওয়ার জন্য (৩৯:৩)। সন্তানের ধারণার জবাবে সূরা তাঁকে ডাকে আল-ওয়াহিদ, আল-কাহহার নামে (৩৯:৪)। ৩৯:৫ আয়াতে এসে সুর বদলে যায়। দাবি উদ্ধৃত করা থামে, আঙুল ওঠে উপরের দিকে: আসমান-জমিন, রাত-দিন, সূর্য-চাঁদ।"
          },
          {
            "en": "Al-Qurtubi reads the opening clause inside exactly this setting. He takes He created the heavens and the earth in truth to mean that Allah is able to bring things to completion and has no need of a consort or a child, and that whoever is like this has the right to be singled out for worship rather than have partners set beside Him. Ibn Kathir begins from ownership instead: Allah is the Creator of what is in the heavens and the earth and between them, the Owner of dominion who disposes of it, turning its night and its day.",
            "bn": "প্রথম বাক্যটি কুরতুবী পড়েন ঠিক এই প্রসঙ্গের ভেতরে রেখে। তাঁর ব্যাখ্যায়, সত্যসহ আসমান ও জমিন সৃষ্টির মানে: আল্লাহ সবকিছুকে পূর্ণতায় পৌঁছাতে সক্ষম, স্ত্রী বা সন্তানের কোনো প্রয়োজন তাঁর নেই। আর যিনি এমন, ইবাদত কেবল তাঁরই হক, তাঁর সঙ্গে শরিক দাঁড় করানো চলে না। ইবন কাসীর শুরু করেন মালিকানার কথা দিয়ে। আসমান-জমিনে আর এ দুয়ের মাঝে যা কিছু আছে, আল্লাহ তার স্রষ্টা। রাজত্বের মালিক তিনিই, তিনিই তা পরিচালনা করেন, এর রাত আর দিনকে পালাক্রমে ঘোরান।"
          },
          {
            "en": "The argument does not end with this verse. 39:6 moves from the sky to the womb and then concludes, That is Allah, your Lord; to Him belongs the dominion. 35:13 draws the same conclusion in the same words after the same pairing of night, day, sun and moon. Notice too that bil-haqq, used of the Book in 39:2, is now used of the universe. The text that commands sincerity and the world it asks us to look at are made with the same truth.",
            "bn": "যুক্তি এ আয়াতে থামে না। ৩৯:৬ আয়াত আকাশ থেকে নেমে আসে মায়ের গর্ভে, তারপর উপসংহার টানে: তিনিই আল্লাহ, তোমাদের রব, রাজত্ব তাঁরই। ৩৫:১৩ আয়াতেও রাত-দিন আর সূর্য-চাঁদের একই জুটির পর হুবহু একই কথায় এই উপসংহার আসে। আরেকটি বিষয় লক্ষ করার মতো। ৩৯:২ আয়াতে কিতাবের বেলায় যে বিল-হাক্ক, এখানে তা বলা হচ্ছে গোটা সৃষ্টিজগতের বেলায়। যে কিতাব খাঁটি ইবাদতের আদেশ দেয় আর যে জগতের দিকে সে তাকাতে বলে, দুটোই একই সত্যে গড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Creation Built for Command",
          "bn": "আদেশের জন্য গড়া জগৎ"
        },
        "p": [
          {
            "en": "What does in truth add to He created? As-Sa'di gives the fullest answer among the commentaries consulted for this verse. He glosses bil-haqq as with wisdom and benefit, and then names the purpose: so that Allah may command His servants and forbid them, and reward them and punish them. On this reading creation is the setting in which obligation is laid down. The Muyassar keeps the phrase but widens its object: Allah created the heavens and the earth, and what is in them, with truth.",
            "bn": "সৃষ্টি করেছেন কথার সঙ্গে সত্যসহ জুড়ে কী যোগ হলো? এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার মধ্যে সবচেয়ে বিস্তারিত জবাব দেন সা'দী। তাঁর মতে বিল-হাক্ক মানে হিকমত ও কল্যাণসহ। উদ্দেশ্যও তিনি বলে দেন: যাতে আল্লাহ বান্দাদের আদেশ দেন, নিষেধ করেন, পুরস্কার দেন, শাস্তি দেন। এভাবে পড়লে সৃষ্টিজগৎ হলো সেই মঞ্চ, যেখানে দায়িত্ব চাপানো হয়। মুয়াসসার শব্দটি রাখে, তবে পরিধি বাড়ায়: আল্লাহ আসমান-জমিন আর এ দুয়ের ভেতরের সবকিছু সৃষ্টি করেছেন সত্যসহ।"
          },
          {
            "en": "Al-Qurtubi adds a sentence that ties the clause to the surah's demand for worship. By this, he says, Allah draws attention to the fact that He may bind His servants to worship Him in whatever way He wills, and He has done so. The heavens are not offered here as scenery but as the grounds of a claim. The denial of an idle creation is taken up at 10:5 and 44:38; this verse uses it as the first step of an argument that closes in 39:6.",
            "bn": "কুরতুবী একটি বাক্য যোগ করেন, যা এ অংশকে ইবাদতের দাবির সঙ্গে বেঁধে দেয়। তাঁর ভাষায়, এর মাধ্যমে আল্লাহ জানিয়ে দেন যে তিনি যেভাবে চান বান্দাদের ইবাদতে বাঁধতে পারেন, আর তা তিনি করেছেনও। আসমানকে এখানে দৃশ্য হিসেবে সামনে আনা হয়নি, এসেছে একটি দাবির ভিত্তি হয়ে। সৃষ্টি যে অনর্থক নয়, সে আলোচনা আছে ১০:৫ ও ৪৪:৩৮ আয়াতে। এ আয়াত কথাটিকে ব্যবহার করে একটি যুক্তির প্রথম ধাপ হিসেবে, যার শেষ টানা হয় ৩৯:৬ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wound Like a Turban",
          "bn": "পাগড়ির মতো পেঁচানো"
        },
        "p": [
          {
            "en": "Then comes the verb that gives the verse its character: yukawwiru al-layla 'ala an-nahar, He winds the night over the day, and the day over the night. The root k-w-r occurs in the Quran in only two places, twice in this verse and once at 81:1, where the sun itself is wound up. Al-Qurtubi gives the root sense. Takwir in the language, he says, is throwing a thing so that part of it lies upon part, as goods are piled on one another, and from it comes kawr al-'imama, the winding of a turban.",
            "bn": "এরপর আসে সেই ক্রিয়া, যা আয়াতটিকে আলাদা রং দেয়: ইউকাওউইরুল লাইলা আলান নাহার, তিনি রাতকে দিনের উপর পেঁচিয়ে দেন, দিনকেও রাতের উপর। কুরআনে ক-ও-র ধাতু এসেছে মাত্র দুই জায়গায়: এ আয়াতে দুবার, আর ৮১:১ আয়াতে একবার, যেখানে খোদ সূর্যকে গুটিয়ে নেওয়া হবে। কুরতুবী ধাতুর মূল অর্থ বলেন। ভাষায় তাকভীর মানে কোনো জিনিসের এক অংশ আরেক অংশের উপর ফেলা, যেমন মালপত্র একটার উপর আরেকটা চাপানো হয়। পাগড়ির প্যাঁচকে যে কাওরুল ইমামা বলা হয়, তা-ও এখান থেকেই।"
          },
          {
            "en": "Al-Baghawi keeps the image with a different stress. The root of takwir, he says, is wrapping and gathering, al-laff wal-jam', and he too names the turban. Ma'arif al-Qur'an defines takwir as throwing one thing on top of another and so hiding it, and explains the choice of word: the Quran describes the alternation as ordinary perception sees it. When night comes it is as if a curtain had been thrown over the light of day, and when day comes the darkness of night goes behind the curtain.",
            "bn": "বাগাভীও একই ছবি রাখেন, তবে জোর দেন অন্য জায়গায়। তাঁর মতে তাকভীরের মূল হলো পেঁচানো আর জড়ো করা, আল-লাফফ ওয়াল-জাম। তিনিও পাগড়ির উদাহরণ টানেন। মাআরিফুল কুরআন তাকভীরের অর্থ করে: একটা জিনিসের উপর আরেকটা ফেলে তাকে ঢেকে দেওয়া। শব্দটি কেন বাছা হলো, তা-ও বুঝিয়ে দেয়। সাধারণ চোখে রাত-দিনের পালাবদল যেমন দেখায়, কুরআন সেভাবেই বলেছে। রাত এলে মনে হয় দিনের আলোর উপর যেন পর্দা টেনে দেওয়া হলো। দিন এলে রাতের অন্ধকার চলে যায় সেই পর্দার আড়ালে।"
          }
        ]
      },
      {
        "h": {
          "en": "Covering, Carrying, Rolling",
          "bn": "ঢাকা, বয়ে আনা, গড়িয়ে দেওয়া"
        },
        "p": [
          {
            "en": "At-Tabari's own gloss is brief: He makes this cover that, and that cover this. Beside it he sets the verse He causes the night to enter the day and the day to enter the night. Then he lists the early readings with their chains. From Ibn Abbas (RA), through 'Ali, he reports: He carries the night onto the day. From Mujahid: yudahwiruhu, He rolls it on. From Qatada: this covers this, and this covers this.",
            "bn": "তাবারীর নিজের ব্যাখ্যা ছোট: তিনি এটাকে দিয়ে ওটাকে ঢাকেন, ওটাকে দিয়ে এটাকে। পাশে তিনি রাখেন আরেক আয়াত: তিনি রাতকে দিনের ভেতর প্রবেশ করান, দিনকে রাতের ভেতর। এরপর সনদসহ পূর্বসূরিদের ব্যাখ্যা সাজান। আলীর সূত্রে ইবন আব্বাস (রাঃ) থেকে: তিনি রাতকে দিনের উপর বয়ে আনেন। মুজাহিদ থেকে: ইউদাহউইরুহু, তিনি তাকে গড়িয়ে দেন। কাতাদা থেকে: এটা ওটাকে ঢাকে, ওটা এটাকে ঢাকে।"
          },
          {
            "en": "From as-Suddi: He brings the day and takes the night away, then brings the night and takes the day away. From Ibn Zayd: when He takes the night away He winds the day over it, and when He takes the day away He winds the night over it. The Muyassar adopts as-Suddi's wording almost word for word. At-Tabari introduces all of these with the phrase and in the same sense as what we have said, so he presents them as variations on his own gloss rather than as a dispute.",
            "bn": "সুদ্দী থেকে: তিনি দিন আনেন আর রাত সরিয়ে নেন, আবার রাত আনেন আর দিন সরিয়ে নেন। ইবন যায়দ থেকে: রাতকে সরিয়ে নেওয়ার সময় তিনি দিনকে তার উপর পেঁচিয়ে দেন, দিনকে সরিয়ে নেওয়ার সময় রাতকে তার উপর পেঁচিয়ে দেন। মুয়াসসার প্রায় হুবহু সুদ্দীর কথাই নিয়েছে। তাবারী এ সবগুলো ব্যাখ্যা শুরু করেন এই বলে যে আমরা যা বললাম, ব্যাখ্যাকারেরাও সেই অর্থেই বলেছেন। অর্থাৎ তিনি এগুলোকে মতবিরোধ হিসেবে নয়, নিজের ব্যাখ্যারই নানা রূপ হিসেবে সামনে আনেন।"
          },
          {
            "en": "Al-Qurtubi gives Qatada's reading in fuller form: the night is wound over the day by covering it until its light is gone, and the day over the night until its darkness is gone, and he links it to 7:54, He covers the day with the night, which pursues it swiftly. He also cites ad-Dahhak: He lays this upon this. Ibn Kathir folds the early reports into one sense, that the two are made to run in succession without rest, each seeking the other, and says this is the meaning narrated from Ibn Abbas, Mujahid, Qatada, as-Suddi and others.",
            "bn": "কুরতুবী কাতাদার ব্যাখ্যা আরেকটু খুলে বলেন। রাতকে দিনের উপর পেঁচানো মানে দিনকে এমনভাবে ঢেকে ফেলা যে তার আলো চলে যায়। দিনকে রাতের উপর পেঁচানো মানে রাতকে ঢেকে ফেলা, যাতে তার অন্ধকার দূর হয়। এর সঙ্গে তিনি মেলান ৭:৫৪ আয়াত: তিনি রাত দিয়ে দিনকে ঢেকে দেন, রাত দ্রুত তার পিছু নেয়। দাহহাকের কথাও তিনি আনেন: তিনি এটাকে ওটার উপর ফেলেন। ইবন কাসীর পূর্বসূরিদের বর্ণনাগুলোকে এক অর্থে গুটিয়ে আনেন। রাত আর দিন, এ দুটিকে বিরামহীন পালাক্রমে চালানো হয়, একটা আরেকটাকে খুঁজে ফেরে। তাঁর ভাষায়, ইবন আব্বাস (রাঃ), মুজাহিদ, কাতাদা, সুদ্দী প্রমুখ থেকে এ অর্থই বর্ণিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Hours That Change Hands",
          "bn": "যে ঘণ্টাগুলো হাতবদল হয়"
        },
        "p": [
          {
            "en": "A second line reads the winding as a matter of length rather than of light. Al-Qurtubi reports from Ibn Abbas (RA) that what is taken from the night enters the day, and what is taken from the day enters the night, and he equates this with He causes the night to enter the day. Al-Baghawi gives the same reading from al-Hasan and al-Kalbi: He shortens the night and lengthens the day, then shortens the day and lengthens the night. In his account the shortest reaches 9 hours and the longest 15.",
            "bn": "আরেক ধারা পেঁচানোকে দেখে আলোর নয়, দৈর্ঘ্যের ব্যাপার হিসেবে। কুরতুবী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: রাত থেকে যা কমে, তা দিনে ঢোকে, আর দিন থেকে যা কমে, তা রাতে ঢোকে। একে তিনি মেলান রাতকে দিনের ভেতর প্রবেশ করানোর আয়াতের সঙ্গে। বাগাভী একই ব্যাখ্যা আনেন হাসান ও কালবী থেকে: তিনি রাত ছোট করে দিন বড় করেন, আবার দিন ছোট করে রাত বড় করেন। বাগাভীর বর্ণনায় সবচেয়ে ছোটটি নামে ৯ ঘণ্টায়, সবচেয়ে বড়টি ওঠে ১৫ ঘণ্টায়।"
          },
          {
            "en": "So Ibn Abbas (RA) is reported by at-Tabari with the image of carrying and by al-Qurtubi with the image of exchange; each wording stays with its collector. Al-Baghawi places the length reading beside Qatada's covering and an unnamed view that each enters the other, citing 22:61, and does not choose among them. As-Sa'di joins the ideas: Allah brings each in upon the other and sets it in the other's place, so the two never meet, and when one arrives the other is removed from its rule.",
            "bn": "তাহলে দেখা যাচ্ছে, তাবারী ইবন আব্বাস (রাঃ)-এর কথা আনেন বয়ে আনার ছবিতে, আর কুরতুবী আনেন অদলবদলের ছবিতে। প্রতিটি ভাষ্য যার সংকলন, তার নামেই থাকুক। বাগাভী দৈর্ঘ্যের ব্যাখ্যাটি রাখেন কাতাদার ঢেকে দেওয়ার ব্যাখ্যার পাশে, সঙ্গে নাম ছাড়া আরেকটি মত: একটা আরেকটার ভেতর ঢোকে। প্রমাণ হিসেবে আনেন ২২:৬১ আয়াত। কোনোটিকে তিনি বেছে নেন না। সা'দী ধারণাগুলো মিলিয়ে দেন। আল্লাহ একটাকে আরেকটার উপর এনে তার জায়গায় বসান, ফলে দুটি কখনো একসঙ্গে থাকে না। একটা এলে অন্যটা তার রাজত্ব থেকে সরে যায়।"
          },
          {
            "en": "That last phrase is worth holding on to. Night and day never share power, and the hours each holds are lent to it and taken back by Someone other than it. The pursuit between them, and the limit that keeps it from ever ending, were traced in the article on 7:54. Here the point is narrower and closer to home: the length of the evening you are about to live through was measured out before you reached it.",
            "bn": "শেষ কথাটা মনে রাখার মতো। রাত আর দিন কখনো ক্ষমতা ভাগাভাগি করে না। প্রত্যেকের হাতে যে ঘণ্টাগুলো থাকে, তা তাকে ধার দেওয়া হয়, আবার ফিরিয়েও নেন অন্য কেউ। দুয়ের মধ্যে ধাওয়া আর সেই ধাওয়া কখনো শেষ না হওয়ার সীমা নিয়ে আলোচনা আছে ৭:৫৪ আয়াতের প্রবন্ধে। এখানে কথাটা আরও ছোট, আরও কাছের। আপনি যে সন্ধ্যাটা পার করতে যাচ্ছেন, তার দৈর্ঘ্য মাপা হয়ে গেছে আপনি সেখানে পৌঁছানোর আগেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Pressed Into Service for People",
          "bn": "মানুষের কাজে খাটানো আলো"
        },
        "p": [
          {
            "en": "Wa-sakhkhara ash-shamsa wal-qamar: and He has subjected the sun and the moon. At-Tabari says for whom. He subjected them to His servants, so that by them they might know the number of years and the reckoning, and tell night from day for the good of their livelihood. Al-Qurtubi names the means, their rising and setting, for the benefit of the servants. The Muyassar says they were made submissive in an ordered way for people's benefit, and as-Sa'di calls it an ordered subjection and a regulated course.",
            "bn": "ওয়া সাখখারাশ শামসা ওয়াল কামার: আর তিনি সূর্য ও চাঁদকে বশ করে কাজে লাগিয়েছেন। কার জন্য, তাবারী তা বলেন। তিনি এ দুটিকে বান্দাদের কাজে লাগিয়েছেন, যাতে এদের দিয়ে তারা বছরের সংখ্যা আর হিসাব জানতে পারে, আর জীবিকার সুবিধার জন্য রাতকে দিন থেকে আলাদা করে চিনতে পারে। কুরতুবী উপায়টির নাম বলেন: উদয় আর অস্ত, বান্দাদের উপকারের জন্য। মুয়াসসার বলে, এদের নিয়মমাফিক বশ করা হয়েছে মানুষের কল্যাণে। সা'দী একে বলেন সুশৃঙ্খল বশ্যতা আর মাপা পথে চলা।"
          },
          {
            "en": "Ma'arif al-Qur'an draws from each running the conclusion that both the sun and the moon move, and then marks the limits of that conclusion. Astronomy is not the subject of the Quran or of any scripture, it says; scientific findings keep changing, while the Quran's statements do not. Whether sunrise and sunset come from the earth's motion or from the sun's, the Quran neither confirms nor rejects, so there is no difficulty in accepting what experience establishes. It is a useful caution against making the verse prove more, or less, than it says.",
            "bn": "প্রত্যেকে ছুটছে কথাটি থেকে মাআরিফুল কুরআন এই সিদ্ধান্ত টানে যে সূর্য ও চাঁদ দুটিই চলমান। তারপর সিদ্ধান্তটির সীমাও টেনে দেয়। জ্যোতির্বিদ্যা কুরআন বা অন্য কোনো আসমানি কিতাবের বিষয় নয়। বিজ্ঞানের সিদ্ধান্ত বদলাতে থাকে, কুরআনের কথা বদলায় না। সূর্যোদয় আর সূর্যাস্ত পৃথিবীর ঘোরার ফল, নাকি সূর্যের চলার, কুরআন তা স্বীকারও করে না, নাকচও করে না। তাই অভিজ্ঞতায় যা প্রমাণিত হয়, তা মেনে নিতে বাধা নেই। আয়াত যা বলে, তার চেয়ে বেশি বা কম প্রমাণ করাতে চাওয়ার বিরুদ্ধে এ এক দরকারি সতর্কতা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Term Already Named",
          "bn": "নাম দেওয়া মেয়াদ"
        },
        "p": [
          {
            "en": "Kullun yajri li-ajalin musamma: each runs for a named term. Most of the commentaries consulted here read the term as the end of this world. At-Tabari says each runs until the Hour is established, until the sun is wound up and the stars fall dim, in the wording of 81:1 and 81:2. On his reading the verb that winds the night over the day returns at the end as the winding of the sun itself. Ibn Kathir calls it a period known to Allah that runs out on the Day of Resurrection.",
            "bn": "কুল্লুই ইয়াজরী লি-আজালিম মুসাম্মা: প্রত্যেকে ছুটছে এক নির্ধারিত মেয়াদের জন্য। এখানে আনা তাফসীরগুলোর বেশিরভাগ এই মেয়াদকে দুনিয়ার শেষ হিসেবে পড়ে। তাবারী বলেন, প্রত্যেকে চলবে কিয়ামত কায়েম হওয়া পর্যন্ত, যখন সূর্যকে গুটিয়ে নেওয়া হবে আর তারাগুলো নিষ্প্রভ হয়ে পড়বে। কথাগুলো ৮১:১ ও ৮১:২ আয়াতের। তাঁর পড়ায়, যে ক্রিয়া রাতকে দিনের উপর পেঁচায়, শেষে সেটিই ফিরে আসে সূর্যকে গুটিয়ে নেওয়ার রূপে। ইবন কাসীরের ভাষায়, এ মেয়াদ আল্লাহর জানা একটি সময়, যা শেষ হবে কিয়ামতের দিন।"
          },
          {
            "en": "Al-Qurtubi says each runs in its orbit until the world is cut off, which is the Day of Resurrection, when the sky splits and the stars are scattered, the wording of 82:1 and 82:2. As-Sa'di takes it furthest: the term is the ending of this abode and its ruin, when Allah dismantles its instruments, its sun and its moon, and brings creation into a new making, to settle in the abode of permanence, the Garden or the Fire. The Muyassar says simply: in its orbit until the Hour.",
            "bn": "কুরতুবী বলেন, প্রত্যেকে নিজ কক্ষপথে চলবে দুনিয়া ফুরিয়ে যাওয়া পর্যন্ত, অর্থাৎ কিয়ামতের দিন পর্যন্ত, যখন আকাশ ফেটে যাবে আর নক্ষত্রগুলো ঝরে পড়বে। এ শব্দগুলো ৮২:১ ও ৮২:২ আয়াতের। সা'দী কথাটিকে সবচেয়ে দূর পর্যন্ত নিয়ে যান। তাঁর মতে মেয়াদ হলো এই দুনিয়ার অবসান আর ধ্বংস। আল্লাহ তখন এর সরঞ্জাম, এর সূর্য আর চাঁদ ভেঙে দেবেন, আর সৃষ্টিকে নতুন করে গড়বেন, যাতে তারা স্থায়ী ঠিকানায় থিতু হয়: জান্নাত অথবা জাহান্নাম। মুয়াসসার সোজাসুজি বলে: নিজ কক্ষপথে, কিয়ামত পর্যন্ত।"
          },
          {
            "en": "A second reading finds the term inside each cycle. At-Tabari records it with it is said: each has stations it neither passes nor falls short of. Al-Qurtubi reports, also as it is said, that the term is the time at which the course of the sun and moon reaches the stations fixed for their setting and rising, and gives al-Kalbi's words: they travel to their farthest stations, then return to their nearest, never passing beyond. 13:2 and 35:13 repeat the clause; 31:29 has ila ajal, towards a term.",
            "bn": "আরেকটি ব্যাখ্যা মেয়াদকে খোঁজে প্রতিটি আবর্তনের ভেতরে। তাবারী এটি আনেন বলা হয় দিয়ে: প্রত্যেকের নির্দিষ্ট মনজিল আছে, যা সে ছাড়িয়েও যায় না, তার আগে থেমেও যায় না। কুরতুবীও বলা হয় দিয়ে আনেন যে মেয়াদ হলো সেই সময়, যখন সূর্য-চাঁদের চলা পৌঁছায় অস্ত ও উদয়ের জন্য ঠিক করা মনজিলে। সঙ্গে কালবীর কথা: এরা চলে সবচেয়ে দূরের মনজিল পর্যন্ত, তারপর ফেরে সবচেয়ে কাছেরটায়, সীমা পেরোয় না। ১৩:২ ও ৩৫:১৩ আয়াতে বাক্যটি ফিরে আসে। ৩১:২৯ আয়াতে আছে ইলা আজাল, মেয়াদের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Might That Still Forgives",
          "bn": "পরাক্রম, তবু ক্ষমা"
        },
        "p": [
          {
            "en": "The verse closes with ala, which al-Qurtubi calls a summons to attention, then al-'Aziz al-Ghaffar. At-Tabari explains al-'Aziz as mighty in His retribution on those who set themselves against Him, and al-Ghaffar as He who pardons the sins of His servants who repent. Ibn Kathir joins the names: alongside His might, greatness and majesty, He forgives whoever disobeyed Him and then repented and turned back. Al-Qurtubi defines al-Ghaffar as He who covers the sins of His creation by His mercy.",
            "bn": "আয়াত শেষ হয় আলা দিয়ে। কুরতুবীর মতে এটি মনোযোগ টানার ডাক: খেয়াল করো। তারপর আল-আযীয, আল-গাফফার। তাবারীর ব্যাখ্যায় আল-আযীয মানে যারা তাঁর সঙ্গে শত্রুতা করে, তাদের শাস্তি দিতে তিনি পরাক্রমশালী। আল-গাফফার মানে তওবাকারী বান্দাদের গুনাহ তিনি মাফ করেন। ইবন কাসীর নাম দুটিকে জুড়ে দেন: এত পরাক্রম, মহত্ত্ব আর বড়ত্ব সত্ত্বেও যে নাফরমানি করে তারপর তওবা করে ফিরে আসে, তিনি তাকে ক্ষমা করেন। কুরতুবী আল-গাফফারের অর্থ করেন: যিনি নিজ রহমতে সৃষ্টির গুনাহ ঢেকে রাখেন।"
          },
          {
            "en": "As-Sa'di ties might to the verse's own picture: by His might He brought these vast creations into being and set them running at His command. For al-Ghaffar he cites 20:82, then adds a line that answers 39:3: He forgives even whoever set up partners after seeing His great signs, and then repented and turned back. The surah that began by quoting the idolaters leaves the door open to them. None of the commentaries consulted for this verse attaches a hadith to it, so none is cited here.",
            "bn": "সা'দী পরাক্রমকে জুড়ে দেন আয়াতের নিজের ছবির সঙ্গে: নিজ পরাক্রমেই তিনি এই বিশাল সৃষ্টিগুলো অস্তিত্বে এনেছেন, আর নিজ আদেশে এদের চালু রেখেছেন। আল-গাফফারের ব্যাখ্যায় তিনি আনেন ২০:৮২ আয়াত। তারপর যোগ করেন এমন এক কথা, যা ৩৯:৩ আয়াতের জবাব হয়ে দাঁড়ায়: তাঁর মহান নিদর্শন দেখার পরও যে শিরক করেছে, তারপর তওবা করে ফিরে এসেছে, তিনি তাকেও ক্ষমা করেন। যে সূরা মুশরিকদের কথা উদ্ধৃত করে শুরু হয়েছিল, সে তাদের জন্যও দরজা খোলা রাখে। এ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে কোনো হাদিস যুক্ত করেনি, তাই এখানে কোনো হাদিস উদ্ধৃত হয়নি।"
          }
        ]
      }
    ]
  },
  "39:6": {
    "sections": [
      {
        "h": {
          "en": "From the Sky to the Self",
          "bn": "আকাশ ছেড়ে নিজের কাছে"
        },
        "p": [
          {
            "en": "Khalaqakum min nafsin wahidatin: He created you from one soul. The verse before, 39:5, set out the heavens and the earth, night wound over day, and the sun and moon running to a named term. Now the same Creator is seen at closer range. As-Sa'di begins his comment with the words and of His might is that He created you, tying this verse to al-'Aziz, the Mighty, the name on which 39:5 closed. The argument has come down from the sky to the one who hears it.",
            "bn": "খালাকাকুম মিন নাফসিন ওয়াহিদাহ: তিনি তোমাদের সৃষ্টি করেছেন একটিমাত্র প্রাণ থেকে। আগের আয়াত ৩৯:৫ সামনে এনেছিল আকাশ আর পৃথিবী, দিনের উপর পেঁচিয়ে দেওয়া রাত, আর নির্ধারিত মেয়াদের দিকে ছুটে চলা সূর্য ও চাঁদ। এবার সেই একই স্রষ্টাকে দেখা যায় আরও কাছ থেকে। সা'দী তাঁর ব্যাখ্যা শুরু করেন এ কথায়: তাঁর পরাক্রমেরই অংশ যে তিনি তোমাদের সৃষ্টি করেছেন। এভাবে তিনি আয়াতটিকে জুড়ে দেন আল-আযীয নামের সঙ্গে, যে নামে ৩৯:৫ শেষ হয়েছিল। যুক্তি এবার আকাশ থেকে নেমে এসেছে শ্রোতার নিজের কাছে।"
          },
          {
            "en": "The verse moves in five steps: one soul; its mate made from it; eight mates of livestock sent down for you; your own making in your mothers' wombs, creation after creation, in three darknesses; and the conclusion, that is Allah, your Lord, His is the kingdom, there is no god but He. Then comes a question, fa-anna tusrafun, so how are you turned away? The Muyassar keeps that order and ends on the same question: how do you swerve from His worship to the worship of others from among His creation?",
            "bn": "আয়াতটি এগোয় পাঁচটি ধাপে। প্রথমে একটিমাত্র প্রাণ। তারপর তার থেকে বানানো তার জোড়া। তারপর তোমাদের জন্য নাযিল করা আটটি গবাদিপশু, জোড়ায় জোড়ায়। তারপর মায়ের পেটে তোমাদের নিজেদের গড়ে ওঠা, সৃষ্টির পর সৃষ্টি, তিনটি অন্ধকারের ভেতরে। শেষে সিদ্ধান্ত: তিনিই আল্লাহ, তোমাদের রব, রাজত্ব তাঁরই, তিনি ছাড়া কোনো ইলাহ নেই। এরপর আসে একটি প্রশ্ন, ফাআন্না তুসরাফূন: তাহলে কোথায় তোমাদের ফিরিয়ে নেওয়া হচ্ছে? মুয়াসসার এই ক্রমই ধরে রাখে, আর শেষ করে সেই প্রশ্নেই: তাঁর ইবাদত ছেড়ে তাঁরই সৃষ্টির অন্য কারও ইবাদতের দিকে তোমরা কীভাবে সরে যাও?"
          }
        ]
      },
      {
        "h": {
          "en": "One Soul, Every Colour",
          "bn": "এক প্রাণ, সব রঙের মানুষ"
        },
        "p": [
          {
            "en": "At-Tabari, al-Qurtubi, al-Baghawi, Ibn Kathir and the Muyassar all take the one soul to be Adam (AS); at-Tabari, al-Baghawi and Ibn Kathir name the mate as Hawwa. Ibn Kathir spells out what the phrase gathers in: He created you, with all your different races, kinds, tongues and colours, from one soul. As-Sa'di puts it as number and spread: for all your multitude and your scattering across the earth. Ibn Kathir sets 4:1 beside it, where the same pair is the root of many men and women.",
            "bn": "তাবারী, কুরতুবী, বাগাভী, ইবন কাসীর ও মুয়াসসার সবাই একটিমাত্র প্রাণ বলতে বোঝেন আদম (আঃ)-কে। তাবারী, বাগাভী ও ইবন কাসীর জোড়াটির নাম বলেন হাওয়া। কথাটা নিজের ভেতরে কত কিছু ধরে রেখেছে, ইবন কাসীর তা খুলে বলেন: জাতি, ধরন, ভাষা আর গায়ের রঙের এত ভিন্নতা সত্ত্বেও তিনি তোমাদের সবাইকে সৃষ্টি করেছেন একটিমাত্র প্রাণ থেকে। সা'দী দেখান সংখ্যা আর বিস্তারের দিকটা: তোমরা এত অসংখ্য, পৃথিবীর নানা প্রান্তে ছড়িয়ে আছ, তবু তোমাদের শুরু এক জায়গা থেকে। ইবন কাসীর পাশে রাখেন ৪:১, যেখানে এই জোড়া থেকেই ছড়িয়ে পড়ে বহু পুরুষ ও নারী।"
          },
          {
            "en": "At-Tabari, citing Qatada, says Hawwa was made from one of Adam's ribs. The notes on 4:1, 7:189 and 30:21 already discuss that report, and this article draws from it no ranking of men and women. On this verse the commentators stress purpose. Al-Qurtubi gives it in a phrase: so that procreation might come about. As-Sa'di gives another: so that he might find rest in her and she in him, and the favour be made complete. One reason looks to the generations to come, the other to the two themselves.",
            "bn": "কাতাদার বর্ণনা এনে তাবারী বলেন, হাওয়াকে বানানো হয়েছিল আদমের পাঁজরের একটি হাড় থেকে। ৪:১, ৭:১৮৯ ও ৩০:২১-এর আলোচনায় এ বর্ণনার কথা আগেই এসেছে। নারী-পুরুষের মধ্যে কোনো উঁচু-নিচু এ প্রবন্ধ এ থেকে টানে না। এ আয়াতে তাফসীরকারেরা জোর দেন উদ্দেশ্যের উপর। কুরতুবী এক কথায় বলেন: যাতে বংশধারা চলে। সা'দী বলেন আরেক কারণ: যাতে সে তার কাছে প্রশান্তি পায় আর সেও তার কাছে, আর এভাবে নিয়ামত পূর্ণ হয়। প্রথম কারণটির চোখ আগামী প্রজন্মের দিকে, দ্বিতীয়টির চোখ সেই দুজনের দিকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Then That Runs Backward",
          "bn": "উল্টো দিকে চলা এক 'তারপর'"
        },
        "p": [
          {
            "en": "At-Tabari raises the obvious objection himself. How can it be said, He created you from one soul, then made from it its mate, when Adam's children were born of Adam and his wife, and parents without doubt come before the child? The word thumma, then, usually marks what comes later, yet here the making of the mate is placed after the making of you. He sets out three answers and says which he holds nearer to the truth.",
            "bn": "আপত্তিটা তাবারী নিজেই তোলেন। আয়াত বলছে, তিনি তোমাদের সৃষ্টি করেছেন একটিমাত্র প্রাণ থেকে, তারপর তা থেকে বানিয়েছেন তার জোড়া। অথচ আদমের সন্তানেরা জন্মেছে আদম ও তাঁর স্ত্রী থেকে, আর বাবা-মা যে সন্তানের আগে, তাতে কোনো সন্দেহ নেই। তাহলে কথাটা খাটে কীভাবে? সুম্মা, অর্থাৎ তারপর, সাধারণত পরে ঘটা জিনিস বোঝায়। অথচ এখানে জোড়া বানানোর কথা এসেছে তোমাদের সৃষ্টির পরে। তাবারী তিনটি উত্তর সাজান, আর জানিয়ে দেন কোনটিকে তিনি সঠিকের বেশি কাছাকাছি মনে করেন।"
          },
          {
            "en": "The first rests on the drawing-out of Adam's offspring. At-Tabari opens it with a report he relays from the Prophet ﷺ with no chain, collection or grading, so this article names its subject and does not quote it. In his own words, the view of the people of knowledge is that Allah brought Adam's descendants out of his loins before He created Hawwa, a view he says was reported from a group of the Companions. You were brought out first; the mate was made after. The drawing-out itself belongs to 7:172.",
            "bn": "প্রথম উত্তরের ভিত্তি আদমের বংশধরদের বের করে আনার ঘটনা। তাবারী উত্তরটি শুরু করেন নবী ﷺ থেকে বর্ণিত বলে একটি রিওয়ায়াত দিয়ে, কিন্তু তার সনদ, সংকলন বা মান কিছুই উল্লেখ করেন না। তাই এ প্রবন্ধ শুধু তার বিষয়টুকু জানাচ্ছে, উদ্ধৃতি দিচ্ছে না। তাবারীর নিজের ভাষায়, আহলে ইলমের মত হলো, হাওয়াকে সৃষ্টির আগেই আল্লাহ আদমের বংশধরদের তাঁর পিঠ থেকে বের করে এনেছিলেন। তিনি বলেন, সাহাবিদের একটি দল থেকে এ মর্মে বর্ণনা এসেছে। তাহলে তোমাদের বের করা হয়েছে আগে, জোড়া বানানো হয়েছে পরে। বের করে আনার ঘটনাটির আলোচনা ৭:১৭২-এ।"
          },
          {
            "en": "The other two answers, at-Tabari says, follow the grammarians. In one, thumma orders the speaker's telling, not the events, as one might say: what you did today has reached me, then what you did yesterday is more remarkable. In the other, wahida carries the sense of alone: He created you from a soul on its own, then made from it its mate; a rajaz couplet is his witness. A note in the printed edition finds both in al-Farra's Ma'ani al-Qur'an. At-Tabari prefers the first; this article leaves all three standing.",
            "bn": "বাকি দুটি উত্তর, তাবারীর ভাষায়, আরবি ব্যাকরণবিদদের পথ ধরে। একটিতে সুম্মা ঘটনার ক্রম বোঝায় না, বোঝায় বক্তার বলার ক্রম। যেমন কেউ বলতে পারে: আজ তুমি যা করেছ তার খবর আমি পেয়েছি, তারপর গতকাল যা করেছ তা আরও আশ্চর্যের। অন্যটিতে ওয়াহিদাহ শব্দে আছে 'একা' অর্থ: তিনি তোমাদের সৃষ্টি করেছেন এমন এক প্রাণ থেকে, যাকে তিনি একা বানিয়েছিলেন, তারপর তা থেকে বানালেন তার জোড়া। এর সাক্ষী হিসেবে তিনি আনেন রাজায ছন্দের দুটি চরণ। ছাপা সংস্করণের একটি টীকা দুটি উত্তরই খুঁজে পায় ফাররার মাআনিল কুরআনে। তাবারী প্রথমটিকেই অগ্রাধিকার দেন। এ প্রবন্ধ তিনটিকেই যার যার জায়গায় রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Herds Sent Down as Provision",
          "bn": "রিযিক হয়ে নেমে আসা পশুর পাল"
        },
        "p": [
          {
            "en": "Wa-anzala lakum mina l-an'ami thamaniyata azwaj: and He sent down for you eight mates of the livestock. How sent down is read of clothing and iron is set out at 7:26 and 57:25, both of which cite this verse, and is not repeated here. At-Tabari glosses anzala as ja'ala, He made for you. Al-Baghawi takes it as bringing into being, as in 7:26, and also reports that He made them for you a nuzul and provision, the fare set out for a guest.",
            "bn": "ওয়া আনযালা লাকুম মিনাল আনআমি সামানিয়াতা আযওয়াজ: আর তিনি তোমাদের জন্য গবাদিপশু থেকে নাযিল করেছেন আটটি, জোড়ায় জোড়ায়। পোশাক আর লোহার বেলায় নাযিল শব্দ কীভাবে পড়া হয়, তা ৭:২৬ ও ৫৭:২৫-এর আলোচনায় এসেছে, আর সেখানে এ আয়াতেরও উল্লেখ আছে। তাই এখানে তার পুনরাবৃত্তি নয়। তাবারী আনযালার অর্থ করেন জাআলা: তিনি তোমাদের জন্য বানিয়েছেন। বাগাভী একে বোঝেন অস্তিত্বে আনা অর্থে, যেমন ৭:২৬-এ। তিনি আরেকটি মতও জানান: তিনি এগুলোকে তোমাদের জন্য করেছেন নুযুল ও রিযিক, অর্থাৎ মেহমানের সামনে সাজিয়ে দেওয়া আপ্যায়ন।"
          },
          {
            "en": "Al-Qurtubi also reports, without names, two readings worth adding. One takes anzala as a'takum, He gave you. The other explains why creating is called sending down at all: creation comes about by a command that descends from the sky. As-Sa'di reads in a similar direction: He created them by a measure sent down from Him, out of mercy to you. Ma'arif al-Qur'an says the wording stresses that these were made by Allah's power and given to people as His blessings.",
            "bn": "কুরতুবী নাম ছাড়া আরও দুটি মত জানান, যা এখানে যোগ করার মতো। একটি মতে আনযালা মানে আ'তাকুম: তিনি তোমাদের দিয়েছেন। অন্যটি ব্যাখ্যা করে, সৃষ্টি করাকে নাযিল করা বলা হলো কেন। সৃষ্টি তো ঘটে আকাশ থেকে নেমে আসা হুকুমে। সা'দীর পাঠও কাছাকাছি: তিনি এগুলো সৃষ্টি করেছেন তাঁর কাছ থেকে নেমে আসা এক পরিমাপ অনুযায়ী, তোমাদের প্রতি রহমত হিসেবে। মাআরিফুল কুরআন বলে, শব্দটি জোর দিয়ে জানায় যে এগুলো আল্লাহর কুদরতে সৃষ্টি, আর মানুষকে দেওয়া হয়েছে তাঁর নিয়ামত হিসেবে।"
          },
          {
            "en": "The eight are named in 6:143 and 6:144: a male and a female each of sheep, goats, camels and cattle. Mujahid, Qatada and ad-Dahhak give that list in at-Tabari. As-Sa'di asks why these four are named when Allah sent down other beasts for His servants' good. He answers: their great benefit, the breadth of their use, their nobility, and duties no other animal can fill: the udhiya sacrifice, the offering sent to the Sanctuary, the 'aqiqa for a newborn, the zakat due on them, and blood money paid in them.",
            "bn": "আটটির নাম এসেছে ৬:১৪৩ ও ৬:১৪৪-এ: ভেড়া, ছাগল, উট আর গরু, প্রত্যেকটির একটি নর ও একটি মাদি। তাবারীর বর্ণনায় মুজাহিদ, কাতাদা ও দাহহাক এই তালিকাই দেন। সা'দী প্রশ্ন তোলেন, বান্দাদের কল্যাণে আল্লাহ তো আরও অনেক পশু নাযিল করেছেন, তবু এই চারটির নাম আলাদা করে এল কেন? তাঁর উত্তর: এদের উপকার অনেক, এদের কাজে লাগে সবাই, এদের মর্যাদা আছে, আর কিছু দায়িত্ব আছে যা অন্য কোনো পশু দিয়ে পালন হয় না। যেমন কুরবানি, হারামে পাঠানো হাদী, নবজাতকের আকীকা, এদের উপর যাকাত ফরয হওয়া, আর এদের দিয়ে দিয়াত বা রক্তপণ আদায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Phase After Phase Inside",
          "bn": "ভেতরে পর্বের পর পর্ব"
        },
        "p": [
          {
            "en": "Yakhluqukum fi butuni ummahatikum khalqan min ba'di khalq: He creates you in your mothers' wombs, creation after creation. As-Sa'di marks the turn: having mentioned the creation of our father and mother, He mentions the beginning of our own. Most of those at-Tabari cites read stages in the womb. 'Ikrima lists nutfa, 'alaqa and mudgha; Mujahid, a nutfa and what follows until the creation is complete; Qatada adds bones, flesh and the growing of hair, the phases of creation; as-Suddi ends with the breathing in of the spirit.",
            "bn": "ইয়াখলুকুকুম ফী বুতূনি উম্মাহাতিকুম খালকাম মিম বা'দি খালক: তিনি তোমাদের সৃষ্টি করেন তোমাদের মায়েদের পেটে, সৃষ্টির পর সৃষ্টি। সা'দী মোড়টা চিনিয়ে দেন: আমাদের বাবা-মায়ের সৃষ্টির কথা বলার পর আল্লাহ বলছেন আমাদের নিজেদের সৃষ্টির শুরুর কথা। তাবারী যাঁদের উদ্ধৃত করেন, তাঁদের বেশির ভাগ এখানে গর্ভের ভেতরের ধাপ দেখেন। ইকরিমা বলেন নুতফা, আলাকা, মুদগা। মুজাহিদ বলেন, নুতফা আর তার পরে যা আসে, সৃষ্টি পূর্ণ হওয়া পর্যন্ত। কাতাদা যোগ করেন হাড়, মাংস আর চুল গজানো, এগুলোই সৃষ্টির পর্ব। সুদ্দী শেষ করেন রূহ ফুঁকে দেওয়ায়।"
          },
          {
            "en": "Ibn Zayd read it otherwise: a creation in the wombs after the first creation in Adam's back. Al-Qurtubi reports him, and a view al-Mawardi records: a creation in the father's loins, then in the mother's womb, then after birth. At-Tabari prefers 'Ikrima and Mujahid, because Allah said He creates us creation after creation in our mothers' wombs, in three darknesses, and did not say after creating us in Adam's back. He cites 23:12 to 23:14 as its like; al-Baghawi cites 71:14, while He created you in stages.",
            "bn": "ইবন যায়দ পড়েছেন অন্যভাবে: আদমের পিঠে প্রথম সৃষ্টির পর গর্ভে আরেক সৃষ্টি। কুরতুবী তাঁর মত আনেন, সঙ্গে আনেন মাওয়ার্দীর উল্লেখ করা আরেকটি মত: প্রথমে বাবার পিঠে এক সৃষ্টি, তারপর মায়ের পেটে, তারপর জন্মের পরে। তাবারী ইকরিমা ও মুজাহিদের মতকেই অগ্রাধিকার দেন। কারণ আল্লাহ বলেছেন, তিনি মায়েদের পেটে তিনটি অন্ধকারে আমাদের সৃষ্টি করেন সৃষ্টির পর সৃষ্টি। আদমের পিঠে সৃষ্টির পরে মায়ের পেটে সৃষ্টির কথা তিনি বলেননি। তাবারী এর সমতুল্য হিসেবে ২৩:১২ থেকে ২৩:১৪ উদ্ধৃত করেন। বাগাভী আনেন ৭১:১৪: অথচ তিনি তোমাদের সৃষ্টি করেছেন স্তরে স্তরে।"
          },
          {
            "en": "The stages themselves are discussed at 23:14, 22:5 and 40:67 and are not retold here. Al-Qurtubi records how the word for mothers is read: Hamza reads immihatikum, with kasra on both the hamza and the mim; al-Kisa'i reads immahatikum, with kasra on the hamza alone; the rest read ummahatikum. Ma'arif al-Qur'an finds two wisdoms in the phrase. Allah could have formed the child whole in a single instant, it says, but chose a gradual course so that the mother would grow used to the burden.",
            "bn": "ধাপগুলোর বিস্তারিত আলোচনা আছে ২৩:১৪, ২২:৫ ও ৪০:৬৭-এ, তাই এখানে আবার বলা হলো না। মা অর্থের শব্দটি কীভাবে পড়া হয়, কুরতুবী তা জানান। কারী হামযা পড়েন ইম্মিহাতিকুম, শুরুর হামযা আর মীম দুটিতেই যের দিয়ে। কিসাঈ পড়েন ইম্মাহাতিকুম, শুধু হামযায় যের দিয়ে। বাকিরা পড়েন উম্মাহাতিকুম। মাআরিফুল কুরআন এ কথার মধ্যে দুটি হিকমত দেখে। সেখানে বলা হয়েছে, আল্লাহ চাইলে এক নিমেষে শিশুকে পূর্ণাঙ্গ গড়ে দিতে পারতেন। কিন্তু তিনি বেছে নিয়েছেন ধীরে ধীরে গড়ার পথ, যাতে মা অল্প অল্প করে সেই বোঝা বইতে অভ্যস্ত হয়ে ওঠেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Belly, Womb and Afterbirth",
          "bn": "পেট, জরায়ু আর গর্ভফুল"
        },
        "p": [
          {
            "en": "Fi zulumatin thalath: in three darknesses. The reading most commentators give is the belly, the womb and the placenta. At-Tabari gives it with chains from Ibn 'Abbas, 'Ikrima, Mujahid, Qatada, as-Suddi, Ibn Zayd and ad-Dahhak; Ibn Kathir names the same authorities and adds Abu Malik. Ibn Zayd describes the three as nested: the placenta in the womb, the womb in the belly. Ad-Dahhak explains the placenta as what is on the child when it comes out, called sala in animals, and Ibn Kathir calls it a covering and a guard over the child.",
            "bn": "ফী যুলুমাতিন সালাস: তিনটি অন্ধকারের ভেতরে। বেশির ভাগ তাফসীরকারের ব্যাখ্যায় এ তিনটি হলো পেট, জরায়ু আর গর্ভফুল। তাবারী এ মত সনদসহ আনেন ইবন আব্বাস, ইকরিমা, মুজাহিদ, কাতাদা, সুদ্দী, ইবন যায়দ ও দাহহাক থেকে। ইবন কাসীর একই নামগুলো বলেন, আর যোগ করেন আবু মালিককে। ইবন যায়দ তিনটিকে দেখান একটির ভেতরে আরেকটি হিসেবে: গর্ভফুল জরায়ুর ভেতরে, জরায়ু পেটের ভেতরে। দাহহাক বলেন, গর্ভফুল হলো জন্মের সময় শিশুর গায়ে যা জড়িয়ে থাকে, পশুর বেলায় যার নাম সালা। ইবন কাসীর একে বলেন শিশুর উপর এক আবরণ ও রক্ষাকবচ।"
          },
          {
            "en": "Two other readings are reported in al-Qurtubi. Sa'id ibn Jubayr counts the placenta, the womb and the night, and al-Qurtubi calls the first view sounder. Abu 'Ubayda counts the man's loins, the woman's belly and the womb. Al-Qurtubi then gives the point in a clause: darkness does not bar Him as it bars His creatures. As-Sa'di gives it from the child's side: you were where no created hand touched you and no eye looked at you, and He nurtured you in that narrow place.",
            "bn": "কুরতুবীতে আরও দুটি মত বর্ণিত আছে। সাঈদ ইবন জুবাইর গোনেন গর্ভফুল, জরায়ু আর রাত। কুরতুবী বলেন, প্রথম মতটিই বেশি সঠিক। আবু উবাইদা গোনেন পুরুষের পিঠ, নারীর পেট আর জরায়ু। এরপর কুরতুবী এক বাক্যে মর্মটা বলে দেন: অন্ধকার সৃষ্টিকে যেভাবে আটকায়, তাঁকে সেভাবে আটকায় না। সা'দী একই কথা বলেন শিশুর দিক থেকে: তোমরা ছিলে এমন জায়গায়, যেখানে কোনো সৃষ্টির হাত তোমাদের ছোঁয়নি, কোনো চোখ তোমাদের দিকে তাকায়নি। আর সেই সংকীর্ণ জায়গায় তিনিই তোমাদের লালন করেছেন।"
          },
          {
            "en": "Ma'arif al-Qur'an's second wisdom concerns the place. This marvel of creation, it says, was not made the way common manufacturers make things, in spacious factories under glowing lights; it reached completion in a place shielded by three layers of darkness. It closes with 23:14: so blessed is Allah, the best of creators. The commentaries consulted describe the darknesses in the terms set out above, and this article adds no claims of its own about the body or its development.",
            "bn": "মাআরিফুল কুরআনের দ্বিতীয় হিকমতটি জায়গা নিয়ে। সেখানে বলা হয়েছে, এই বিস্ময়কর সৃষ্টি সাধারণ কারখানাদারের পণ্যের মতো আলো-ঝলমলে বিশাল কারখানায় তৈরি হয়নি। এর গড়ন পূর্ণ হয়েছে তিনটি অন্ধকার স্তরে ঘেরা এক জায়গায়। শেষে মাআরিফুল কুরআন আনে ২৩:১৪: অতএব মহিমাময় আল্লাহ, সর্বোত্তম স্রষ্টা। এখানে দেখা তাফসীরগুলো অন্ধকারগুলোর বর্ণনা দেয় উপরের ভাষাতেই। শরীর বা তার বেড়ে ওঠা নিয়ে এ প্রবন্ধ নিজের পক্ষ থেকে কোনো দাবি যোগ করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Kings Who Own a Share",
          "bn": "আংশিক মালিকানার রাজারা"
        },
        "p": [
          {
            "en": "Dhalikumu llahu rabbukum: that is Allah, your Lord. At-Tabari explains: the one who did these things, O people, is your Lord, not those of your idols and gods who cannot bring themselves benefit or ward off harm, and cannot bring you good or keep evil from you. Ibn Kathir widens the reference to the One who created the heavens, the earth and what lies between, and created you and your forefathers. As-Sa'di glosses Allah here as the One who is worshipped, who nurtured you and ordered your affairs.",
            "bn": "যালিকুমুল্লাহু রাব্বুকুম: তিনিই আল্লাহ, তোমাদের রব। তাবারী ব্যাখ্যা করেন: হে লোকেরা, যিনি এসব কাজ করেছেন তিনিই তোমাদের রব। তোমাদের সেই মূর্তি আর উপাস্যরা নয়, যারা নিজেদের কোনো উপকার করতে পারে না, নিজেদের থেকে ক্ষতি ঠেকাতে পারে না, তোমাদের কাছে কল্যাণ এনে দিতে পারে না, তোমাদের থেকে অনিষ্টও সরাতে পারে না। ইবন কাসীর ইশারাটিকে আরও বড় করেন: রব তিনিই, সেই একজন, যিনি আকাশ, পৃথিবী আর এ দুয়ের মাঝের সবকিছু সৃষ্টি করেছেন, আর সৃষ্টি করেছেন তোমাদের ও তোমাদের পূর্বপুরুষদের। সা'দী এখানে আল্লাহ নামের ব্যাখ্যা করেন: যাঁর ইবাদত করা হয়, যিনি তোমাদের লালন করেছেন আর তোমাদের সব বিষয় পরিচালনা করেছেন।"
          },
          {
            "en": "Lahu l-mulk: His is the kingdom. At-Tabari draws the contrast. The kingdom meant is that of this world and the next, belonging to no one else. Each king of this world owns one thing and not another, and holds only a particular share; the complete kingship, kingship without qualification, belongs to Allah, the One, the Overpowering. Then la ilaha illa huwa: there is no god but He. As-Sa'di gives the logic: just as He is alone in creating and nurturing, with no partner, He is alone in being worshipped.",
            "bn": "লাহুল মুলক: রাজত্ব তাঁরই। তাবারী পার্থক্যটা স্পষ্ট করে দেন। এখানে রাজত্ব মানে দুনিয়া ও আখিরাত দুয়েরই রাজত্ব, যা আর কারও নয়। দুনিয়ার প্রত্যেক রাজা একটি জিনিসের মালিক হলে আরেকটির মালিক নয়, রাজত্বের একটা নির্দিষ্ট অংশই কেবল তার হাতে। পূর্ণ রাজত্ব, কোনো শর্ত ছাড়া রাজত্ব, একমাত্র আল্লাহর, যিনি এক, মহাপরাক্রান্ত। তারপর লা ইলাহা ইল্লা হু: তিনি ছাড়া কোনো ইলাহ নেই। সা'দী যুক্তিটা সাজিয়ে দেন: সৃষ্টি আর লালনে তিনি যেমন একা, তাঁর কোনো শরিক নেই, তেমনি ইবাদত পাওয়ার অধিকারেও তিনি একা।"
          }
        ]
      },
      {
        "h": {
          "en": "Turned Away by What?",
          "bn": "মুখ ফেরায় কোন জিনিস?"
        },
        "p": [
          {
            "en": "Fa-anna tusrafun: so how are you turned away? Qatada, in at-Tabari, likens it to tu'fakun, how are you deluded. As-Suddi says it was said to the idolaters: how are your minds turned from this? Ibn Kathir asks how they can worship others with Him, and where their minds are being taken. Al-Baghawi reads it as turning from the path of truth after this clear exposition. As-Sa'di names what they turned to: idols that manage nothing and have no share in the matter.",
            "bn": "ফাআন্না তুসরাফূন: তাহলে কোথায় তোমাদের ফিরিয়ে নেওয়া হচ্ছে? তাবারীর বর্ণনায় কাতাদা একে তুলনা করেন তু'ফাকূন শব্দের সঙ্গে: কীভাবে তোমাদের বিভ্রান্ত করা হচ্ছে। সুদ্দী বলেন, কথাটা বলা হয়েছে মুশরিকদের: তোমাদের বুদ্ধি এ থেকে কোথায় ফিরিয়ে নেওয়া হচ্ছে? ইবন কাসীরের প্রশ্ন: তাঁর সঙ্গে অন্যের ইবাদত তোমরা কীভাবে করো, তোমাদের বুদ্ধি কোথায় নিয়ে যাওয়া হচ্ছে? বাগাভীর ব্যাখ্যায় এর মানে এত স্পষ্ট বর্ণনার পরও সত্যের পথ থেকে ফিরে যাওয়া। তারা কিসের দিকে ফিরেছিল, সা'দী তা বলে দেন: এমন মূর্তি, যারা কিছুই পরিচালনা করে না, কোনো বিষয়ে যাদের কোনো হাত নেই।"
          },
          {
            "en": "As-Suddi names the audience as the idolaters, and the verse describes them as the text describes them. It licenses nothing against any person or community living now; it hands the question to each reader to ask of himself. None of the commentaries consulted attaches a hadith from a named collection to this verse; the only narration is the report at-Tabari relays in his first answer, mentioned above without quotation. 39:7 follows with what comes if they disbelieve. Made unseen by Him, the reader is left to ask what turns him from Him.",
            "bn": "সুদ্দী প্রশ্নটির শ্রোতা হিসেবে মুশরিকদের কথা বলেন, আর আয়াত তাদের বর্ণনা দেয় ঠিক ততটুকুই, যতটুকু পাঠে আছে। আজ বেঁচে থাকা কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। প্রশ্নটা বরং প্রত্যেক পাঠকের হাতে তুলে দেয়, নিজেকে জিজ্ঞেস করার জন্য। এখানে দেখা কোনো তাফসীর কোনো নির্দিষ্ট সংকলনের হাদীস এ আয়াতের সঙ্গে জোড়েনি। একমাত্র বর্ণনা তাবারীর প্রথম উত্তরের সেই রিওয়ায়াত, যার কথা উপরে এসেছে উদ্ধৃতি ছাড়াই। পরের আয়াত ৩৯:৭ বলে, তারা কুফরি করলে কী হয়। যিনি লোকচক্ষুর আড়ালে তাকে গড়েছেন, তাঁর দিক থেকে কোন জিনিস তাকে ফিরিয়ে নেয়, সে প্রশ্ন পাঠকের কাছেই থেকে যায়।"
          }
        ]
      }
    ]
  },
  "39:7": {
    "sections": [
      {
        "h": {
          "en": "What Follows the Question",
          "bn": "প্রশ্নটার পর যা এল"
        },
        "p": [
          {
            "en": "The previous verse ends on a question: there is no god but He, so how are you turned away? (39:6). This verse takes up both answers a listener can give. Its thirty-one words begin with two conditions. In takfuru: if you disbelieve. Wa in tashkuru: and if you are grateful. After them come statements that hold for every listener: no one bears another's burden, the return is to your Lord, and He will tell you what you used to do. The closing words give the ground for that telling: He knows well what the breasts hold.",
            "bn": "আগের আয়াত শেষ হয়েছে এক প্রশ্নে: তিনি ছাড়া কোনো ইলাহ নেই, তাহলে তোমাদের কোথায় ফিরিয়ে নেওয়া হচ্ছে? (৩৯:৬)। শ্রোতা এর যে দুই রকম জবাব দিতে পারে, এ আয়াত দুটোই হাতে নেয়। ৩১ শব্দের আয়াতটির শুরুতে দুটি শর্ত। ইন তাকফুরূ: যদি তোমরা কুফরি করো। ওয়া ইন তাশকুরূ: আর যদি শোকর করো। এরপর এমন কিছু কথা, যা প্রত্যেক শ্রোতার বেলায় খাটে। কেউ অন্যের বোঝা বইবে না, ফিরতে হবে রবের কাছেই, আর তোমরা কী করতে তা তিনি জানিয়ে দেবেন। কীভাবে জানাবেন, শেষ কথাটিতে তার ভিত্তি আছে: বুকের ভেতরে যা আছে তিনি তা ভালো করেই জানেন।"
          },
          {
            "en": "Who is being spoken to? At-Tabari hears the opening as addressed to those who reject Him: if you disbelieve in Allah, O you who disbelieve in Him. The Muyassar hears it more widely, as a word to people at large who might disbelieve in their Lord and not follow His messengers. Notice, too, what stands opposite disbelief. The verse does not say, and if you believe; it says, and if you are grateful. The choice is between refusing the Giver and thanking Him, and at-Tabari and al-Baghawi both read that thanks as faith and obedience.",
            "bn": "কথাটা কাকে বলা হচ্ছে? তাবারীর মতে শুরুর কথাটি তাদের উদ্দেশে, যারা তাঁকে অস্বীকার করে: আল্লাহকে অস্বীকারকারীরা, তোমরা যদি তাঁর প্রতি কুফরি করো। মুয়াসসার আরও প্রশস্ত করে শোনে। সেখানে ডাকা হচ্ছে সাধারণভাবে মানুষকে, যারা হয়তো রবকে অস্বীকার করবে, তাঁর রাসূলদের অনুসরণ করবে না। কুফরির বিপরীতে কোন শব্দ বসেছে, সেটাও খেয়াল করার মতো। আয়াত বলেনি, আর যদি ঈমান আনো। বলেছে, আর যদি শোকর করো। বাছাইটা তাহলে এমন: যিনি দিয়েছেন তাঁকে ফিরিয়ে দেওয়া, নাকি তাঁর শোকর করা। আর তাবারী ও বাগাভী দুজনেই এই শোকরকে পড়েছেন ঈমান আর আনুগত্য হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Taken, Nothing Added",
          "bn": "কমেও না, বাড়েও না"
        },
        "p": [
          {
            "en": "Fa-inna llaha ghaniyyun 'ankum: then Allah is free of need of you. At-Tabari names what it is that He does not need: your faith and your worship of Him. Ibn Kathir makes it general, free of need of everything besides Him among created things, and sets beside it the words of Musa (AS) in 14:8: if you disbelieve, you and all who are on the earth together, Allah is free of need, worthy of praise. The Muyassar turns the sentence over to show its other side. He has no need of you, and you are the ones in need of Him.",
            "bn": "ফাইন্নাল্লাহা গানিয়্যুন আনকুম: তবে আল্লাহ তোমাদের মুখাপেক্ষী নন। ঠিক কোন জিনিসের প্রয়োজন তাঁর নেই, তাবারী তা বলে দেন: তোমাদের ঈমান, তোমাদের ইবাদত। ইবন কাসীর কথাটিকে সাধারণ করেন। তিনি ছাড়া যত সৃষ্টি আছে, কারও কাছেই তাঁর কোনো প্রয়োজন নেই। পাশে তিনি রাখেন মূসা (আঃ)-এর কথা, ১৪:৮ আয়াত থেকে: তোমরা আর পৃথিবীর সবাই মিলেও যদি কুফরি করো, তবু আল্লাহ অমুখাপেক্ষী, প্রশংসিত। মুয়াসসার বাক্যটির উল্টো পিঠও দেখিয়ে দেয়। তোমাদের কাছে তাঁর কোনো প্রয়োজন নেই, বরং তোমরাই তাঁর মুখাপেক্ষী।"
          },
          {
            "en": "As-Sa'di puts it in two short halves: your disbelief does not harm Him, just as He gains no benefit from your obedience. Then he writes 'but', and the sentence changes its sound. His commanding and forbidding you, he says, is purely His favour and His kindness to you. So being free of need is not being indifferent. If obedience adds nothing to Him, then what He asked of people was asked for their own good. Two small words that follow say the same: li-'ibadihi, for His servants, and lakum, for you.",
            "bn": "সা'দী কথাটা বলেন ছোট দুই টুকরোয়: তোমাদের কুফরি তাঁর কোনো ক্ষতি করে না, তোমাদের আনুগত্যেও তাঁর কোনো লাভ হয় না। এরপর তিনি লেখেন 'কিন্তু', আর বাক্যের সুর বদলে যায়। তিনি যে তোমাদের আদেশ দেন, নিষেধ করেন, তা তোমাদের প্রতি তাঁর নিছক অনুগ্রহ আর দয়া। কাজেই অমুখাপেক্ষী হওয়া মানে উদাসীন হওয়া নয়। আনুগত্যে যখন তাঁর কিছুই বাড়ে না, তখন মানুষের কাছে তিনি যা চেয়েছেন, চেয়েছেন মানুষেরই ভালোর জন্য। পরের ছোট দুটি শব্দে আয়াত এ কথাই বলে চলে: লি-ইবাদিহি, তাঁর বান্দাদের জন্য, আর লাকুম, তোমাদের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "If Every Heart Were the Worst",
          "bn": "সব হৃদয় সবচেয়ে মন্দ হলেও"
        },
        "p": [
          {
            "en": "Ibn Kathir and Ma'arif al-Qur'an both bring a hadith from Sahih Muslim here. It is number 2577, from Abu Dharr (RA), from the Prophet ﷺ, relating from his Lord. The narration is long; the sentence brought here reads, in Muslim's wording: \"O My servants, were the first of you and the last of you, the human of you and the jinn of you to be as wicked as the most wicked heart of any one man of you, that would not decrease My dominion in anything.\"",
            "bn": "ইবন কাসীর আর মাআরিফুল কুরআন দুই জায়গাতেই এখানে সহীহ মুসলিমের একটি হাদীস এসেছে। নম্বর ২৫৭৭, আবু যর (রাঃ) থেকে, নবী ﷺ তা বর্ণনা করেছেন তাঁর রবের পক্ষ থেকে। বর্ণনাটি দীর্ঘ। এখানে তার যে বাক্যটি আনা হয়েছে, মুসলিমের ভাষায় তা এই: \"হে আমার বান্দারা, তোমাদের প্রথম ও শেষ, তোমাদের মানুষ ও জিন সবাই যদি তোমাদের মধ্যকার সবচেয়ে পাপাচারী একজন মানুষের হৃদয়ের মতো হয়ে যায়, তাতে আমার রাজত্বের কিছুই কমবে না।\""
          },
          {
            "en": "The sentence before it in the same hadith, about the most pious heart, is quoted in the reflection on 27:40; there the whole creation's piety adds nothing. Ibn Kathir brings the other half to a verse that opens with disbelief. The picture takes in the first and the last, human and jinn, all with the worst heart found among them. Even then nothing is missing from what He owns. If refusing Him causes a loss, it is not there; as-Sa'di, below, says where.",
            "bn": "একই হাদীসের ঠিক আগের বাক্যটি সবচেয়ে মুত্তাকী হৃদয় নিয়ে। সেটি উদ্ধৃত আছে ২৭:৪০ আয়াতের আলোচনায়, যেখানে গোটা সৃষ্টির তাকওয়াও তাঁর রাজত্বে কিছু বাড়ায় না। যে আয়াত কুফরির কথা দিয়ে শুরু, তার পাশে ইবন কাসীর রাখেন অন্য অর্ধেকটা। ছবিটায় আছে প্রথম থেকে শেষ, মানুষ ও জিন সবাই। সবার বুকে তাদের ভেতরের সবচেয়ে মন্দ হৃদয়টি। তবু তাঁর মালিকানা থেকে কিছুই কমে না। তাঁকে অস্বীকার করলে ক্ষতি যদি কোথাও হয়, তা খুঁজতে হবে অন্য কোথাও। কোথায়, একটু পরে সা'দী তা বলবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Servants: Some, or All?",
          "bn": "বান্দা বলতে কারা"
        },
        "p": [
          {
            "en": "Wa la yarda li-'ibadihi l-kufr: and He is not pleased with disbelief for His servants. At-Tabari reports that the commentators differed over who is meant. Some said particular people. In the report from Ibn 'Abbas (RA), they are His sincere servants, of whom He said in 15:42, over My servants you have no authority; He made them hold to the testimony that there is no god but Allah, and made it dear to them. As-Suddi says it in a line: He is not pleased that His believing servants should disbelieve.",
            "bn": "ওয়ালা ইয়ারদা লি-ইবাদিহিল কুফর: আর তাঁর বান্দাদের জন্য কুফরি তিনি পছন্দ করেন না। তাবারী জানান, এখানে বান্দা বলতে কাদের বোঝানো হয়েছে, তা নিয়ে তাফসীরকারদের মতভেদ আছে। কারও কারও মতে বিশেষ কিছু মানুষ। ইবন আব্বাস (রাঃ)-এর বর্ণনায় তাঁরা আল্লাহর একনিষ্ঠ বান্দা, যাঁদের কথা ১৫:৪২ আয়াতে আছে: আমার বান্দাদের উপর তোমার কোনো কর্তৃত্ব নেই। আল্লাহ ছাড়া কোনো ইলাহ নেই, এ সাক্ষ্যে তিনি তাঁদের অটল রেখেছেন, আর তা তাঁদের কাছে প্রিয় করে দিয়েছেন। সুদ্দী এক কথায় বলেন: তাঁর মুমিন বান্দারা কুফরি করুক, তা তিনি পছন্দ করেন না।"
          },
          {
            "en": "Al-Baghawi explains how the words can carry that sense: general in expression, particular in meaning, like 76:6, a spring from which the servants of Allah drink, where some of the servants are intended. Others kept the words general, and he reports this from Qatada and calls it the view of the Salaf: He is not pleased with disbelief for any of His servants. At-Tabari, having set out both, holds that the right course is to say what Allah said: He is not pleased that His servants should disbelieve in Him.",
            "bn": "শব্দগুলো এমন অর্থ কীভাবে নিতে পারে, বাগাভী তা বুঝিয়ে দেন। কথাটা বলার ধরনে সাধারণ, অর্থে বিশেষ। যেমন ৭৬:৬ আয়াতে আছে এক ঝরনার কথা, যা থেকে আল্লাহর বান্দারা পান করবে, আর সেখানে উদ্দেশ্য কিছু বান্দা। অন্যরা কথাটাকে সাধারণই রেখেছেন। বাগাভী এ মত আনেন কাতাদা থেকে, আর একে বলেন সালাফের মত: কোনো বান্দার জন্যই তিনি কুফরি পছন্দ করেন না। তাবারী দুই মত তুলে ধরার পর বলেন, সঠিক কথা সেটাই যা আল্লাহ বলেছেন: তাঁর বান্দারা তাঁর প্রতি কুফরি করুক, তা তিনি পছন্দ করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "What 'Not Pleased' Says",
          "bn": "অপছন্দ কথাটার মানে"
        },
        "p": [
          {
            "en": "Ibn Kathir explains the phrase with two verbs: He does not love it and does not command it. The Muyassar agrees that He does not command them to it, and adds that what He is pleased with for them is thanks for His favours. Ma'arif al-Qur'an works on the word rida itself: love and liking, or intending something without objecting to it. Its opposite, it says, is sakhat, to detest a thing or to find it objectionable.",
            "bn": "ইবন কাসীর কথাটা বোঝান দুটি ক্রিয়া দিয়ে: তিনি তা ভালোবাসেন না, তার আদেশও দেন না। মুয়াসসারও বলে, তিনি বান্দাদের এর আদেশ দেন না। সঙ্গে যোগ করে, তাদের জন্য তিনি পছন্দ করেন তাঁর নিয়ামতের শোকর। মাআরিফুল কুরআন রিদা শব্দটি খুলে দেখায়। এর মানে ভালোবাসা, পছন্দ করা, অথবা কোনো আপত্তি না রেখে কোনো কিছুর ইচ্ছা করা। এর বিপরীত শব্দ সাখাত: কোনো কিছুকে ঘৃণা করা বা আপত্তিকর মনে করা।"
          },
          {
            "en": "Al-Baghawi, al-Qurtubi and Ma'arif al-Qur'an add a point here: disbelief happens by Allah's will, and yet He is not pleased with it. In al-Qurtubi's words, willing is other than being pleased. That is as far as this reflection takes the matter; 10:99, 11:118 and 16:36 have reflections of their own on it. What this verse sets before its reader is what his Lord likes for him, disbelief or thanks, and it answers in plain words.",
            "bn": "বাগাভী, কুরতুবী আর মাআরিফুল কুরআন এখানে আরেকটি কথা বলেন: কুফরি ঘটে আল্লাহর ইচ্ছাতেই, তবু তিনি তাতে সন্তুষ্ট নন। কুরতুবীর ভাষায়, ইচ্ছা আর সন্তুষ্টি আলাদা। এ আলোচনা প্রসঙ্গটিকে এর বেশি এগিয়ে নেয় না। ১০:৯৯, ১১:১১৮ ও ১৬:৩৬ আয়াতের নিজস্ব আলোচনায় তা আছে। এ আয়াত পাঠকের সামনে রাখে অন্য কথা: কুফরি আর শোকর, এ দুয়ের মধ্যে তার রব তার জন্য কোনটা পছন্দ করেন। আর জবাবটাও দেয় সোজা ভাষায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Displeased for Your Sake",
          "bn": "অপছন্দ, তবে আপনারই জন্য"
        },
        "p": [
          {
            "en": "As-Sa'di gives the reasons, and none of them is a loss to Allah. He is not pleased with disbelief, first, because His kindness to His servants is complete. Second, because He knows that disbelief makes them wretched, with a wretchedness after which they will not be happy. Third, because He created them to worship Him. That is the end for which creation was made, as-Sa'di says, and He is not pleased that they should leave what He created them for.",
            "bn": "কারণগুলো বলেন সা'দী, আর তার কোনোটিই আল্লাহর কোনো ক্ষতির কথা নয়। কুফরি তিনি অপছন্দ করেন, প্রথমত, কারণ বান্দাদের প্রতি তাঁর দয়া পরিপূর্ণ। দ্বিতীয়ত, তিনি জানেন কুফরি তাদের এমন দুর্ভাগা করে, যার পরে তারা আর সুখী হবে না। তৃতীয়ত, তিনি তাদের সৃষ্টি করেছেন তাঁর ইবাদতের জন্য। সা'দী বলেন, এ উদ্দেশ্যেই গোটা সৃষ্টি। যে জন্য তিনি তাদের সৃষ্টি করেছেন, তা তারা ছেড়ে দিক, এটা তিনি পছন্দ করেন না।"
          },
          {
            "en": "So this is where the loss falls. It does not reach Him who is free of need; it stays with the person who refuses. Someone who has no need of us may see us going wrong and not mind. In as-Sa'di's reading, He who needs nobody is displeased at it, and out of kindness. A command I find heavy brings Him no gain. By this reading it guards me from a misery that He knows and I may not yet see.",
            "bn": "ক্ষতিটা তাহলে এখানেই। যিনি অমুখাপেক্ষী, তাঁর কাছে তা পৌঁছায় না। তা থেকে যায় যে অস্বীকার করে, তারই কাছে। আমাদের যার দরকার নেই, আমাদের ভুল পথে যেতে দেখেও সে হয়তো কিছু মনে করে না। সা'দীর ব্যাখ্যায় যাঁর কাউকেই দরকার নেই, তিনি তা অপছন্দ করেন, আর করেন দয়া থেকেই। যে আদেশ আমার কাছে ভারী লাগে, তাতে তাঁর কোনো লাভ নেই। এ ব্যাখ্যায় তা আমাকেই আগলে রাখে এমন এক দুর্ভাগ্য থেকে, যা তিনি জানেন, আমি হয়তো এখনো দেখছি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks That Returns to the Thankful",
          "bn": "শোকরের কল্যাণ ফেরে শোকরকারীর কাছে"
        },
        "p": [
          {
            "en": "Wa in tashkuru yardahu lakum: and if you are grateful, He is pleased with it for you. At-Tabari explains thanks here as believing in your Lord and obeying Him; that faith and obedience are the thanks. As-Suddi says simply, if you obey. Al-Baghawi has the same pair, and as-Sa'di says it is thanking Allah by affirming His oneness and keeping religion purely for Him. The Muyassar stays nearest to the everyday sense: thanks for His favours to them.",
            "bn": "ওয়া ইন তাশকুরূ ইয়ারদাহু লাকুম: আর যদি শোকর করো, তোমাদের জন্য তিনি তাতে খুশি হন। তাবারী এখানে শোকরের ব্যাখ্যা করেন রবের প্রতি ঈমান আনা আর তাঁর আনুগত্য করা দিয়ে। সেই ঈমান আর আনুগত্যই শোকর। সুদ্দী সোজা বলেন, যদি তোমরা আনুগত্য করো। বাগাভীও বলেন ওই ঈমান আর আনুগত্যের কথা। সা'দীর কাছে এর মানে আল্লাহকে এক বলে মেনে, দ্বীনকে শুধু তাঁর জন্য খাঁটি রেখে তাঁর শোকর করা। রোজকার অর্থের সবচেয়ে কাছে থাকে মুয়াসসার: তাদের প্রতি তাঁর নিয়ামতের শোকর।"
          },
          {
            "en": "The little hu in yardahu, 'it', points to something not named. At-Tabari says it is the thanks: only the verb that leads to it has been spoken. He compares 3:173, where people said, 'the people have gathered against you, so fear them', and it increased them in faith, meaning that this saying increased them. Al-Qurtubi explains it the same way. Reciters read its last vowel in three ways, stopped, shortened or drawn out, and al-Baghawi and al-Qurtubi do not list the same readers for each.",
            "bn": "ইয়ারদাহু শব্দের শেষের ছোট্ট 'হু', মানে 'তা', এমন কিছুর দিকে ইশারা করে যার নাম আয়াতে আসেনি। তাবারী বলেন, তা হলো শোকর। উচ্চারিত হয়েছে শুধু সেই ক্রিয়াটি, যা শোকরের দিকে নিয়ে যায়। তিনি তুলনা করেন ৩:১৭৩ আয়াতের সঙ্গে। সেখানে লোকেরা বলেছিল, 'তোমাদের বিরুদ্ধে মানুষ জড়ো হয়েছে, তাদের ভয় করো', আর তা তাদের ঈমান বাড়িয়ে দিল। অর্থাৎ ওই কথাটাই বাড়িয়ে দিল। কুরতুবীর ব্যাখ্যাও একই। কারীদের পাঠে এর শেষ স্বরের তিনটি রূপ আছে: থামানো, ছোট করা আর টানা। কে কোনটি পড়েছেন, বাগাভী আর কুরতুবীর তালিকায় তা এক নয়।"
          },
          {
            "en": "What comes of His being pleased? Al-Baghawi: He rewards you for it. Ibn Kathir: He loves it from you and gives you more of His favour. Al-Qurtubi says that being pleased here carries the sense of rewarding and praising, and quotes 14:7, if you give thanks, I will surely give you more. As-Sa'di again gives the reason, and it matches what he said of the displeasure: His mercy to you, His love of doing good to you, and your doing what He created you for. In both halves of the verse, the good is ours.",
            "bn": "তিনি খুশি হলে কী হয়? বাগাভী বলেন, এর জন্য তিনি তোমাদের সওয়াব দেন। ইবন কাসীর বলেন, তোমাদের কাছ থেকে তিনি এটা ভালোবাসেন, আর নিজের অনুগ্রহ থেকে তোমাদের আরও বাড়িয়ে দেন। কুরতুবী বলেন, এখানে খুশি হওয়ার মধ্যে আছে প্রতিদান দেওয়া আর প্রশংসা করার অর্থ। তিনি ১৪:৭ আনেন: তোমরা শোকর করলে আমি অবশ্যই তোমাদের বাড়িয়ে দেব। সা'দী আবার কারণ খোঁজেন, আর তা মিলে যায় অপছন্দের কারণের সঙ্গে: তোমাদের প্রতি তাঁর রহমত, তোমাদের ভালো করতে তাঁর ভালোবাসা, আর যে জন্য তিনি তোমাদের সৃষ্টি করেছেন তা তোমরা করছ বলে। আয়াতের দুই অর্ধেকেই কল্যাণটা আমাদের।"
          }
        ]
      },
      {
        "h": {
          "en": "Each With Their Own Work",
          "bn": "যার আমল তারই"
        },
        "p": [
          {
            "en": "Wa la taziru waziratun wizra ukhra: no bearer bears the burden of another. The reflections on 6:164, 17:15, 35:18 and 53:38 work through this sentence. Here as-Sa'di ties it to what came before: just as He is not harmed by your shirk and gains nothing from your deeds, so each of you has his own work, good and bad. At-Tabari says a soul is held to account only for its own sin, and Ibn Kathir that each is asked about his own affair.",
            "bn": "ওয়ালা তাযিরু ওয়াযিরাতুন উইযরা উখরা: কোনো বহনকারী অন্যের বোঝা বইবে না। এ বাক্যটি নিয়ে বিস্তারিত আছে ৬:১৬৪, ১৭:১৫, ৩৫:১৮ ও ৫৩:৩৮ আয়াতের আলোচনায়। এখানে সা'দী একে জুড়ে দেন আগের কথার সঙ্গে। তোমাদের শিরকে যেমন তাঁর ক্ষতি হয় না, তোমাদের আমলে যেমন তাঁর লাভ হয় না, তেমনি তোমাদের প্রত্যেকের জন্য আছে তার নিজের আমল, ভালো হোক বা মন্দ। তাবারী বলেন, কোনো মানুষকে ধরা হয় শুধু তার নিজের গুনাহের জন্য। ইবন কাসীর বলেন, প্রত্যেককে জিজ্ঞেস করা হবে তার নিজের ব্যাপারে।"
          },
          {
            "en": "Then to your Lord is your return, and He will tell you what you used to do. For at-Tabari the telling leads to repayment: He informs you of the good and evil you did in this world and repays you for all of it. At-Tabari then hears in it an address from Allah to His servants: beware of meeting your Lord having done in this world what does not please Him from you. The verse's own verb, to be pleased, comes back in his closing advice.",
            "bn": "এরপর তোমাদের রবের কাছেই তোমাদের ফেরা, আর তোমরা কী করতে তিনি তা তোমাদের জানিয়ে দেবেন। তাবারীর কাছে এই জানানো গিয়ে থামে প্রতিদানে। দুনিয়ায় তোমরা ভালো-মন্দ যা করেছ, তিনি তা জানাবেন, তারপর সবকিছুর প্রতিদান দেবেন। এতে তাবারী বান্দাদের প্রতি আল্লাহর এক সতর্কবাণীও শোনেন: দুনিয়ায় এমন কাজ করে রবের সামনে দাঁড়ানো থেকে সাবধান থাকো, যাতে তিনি তোমাদের উপর সন্তুষ্ট নন। আয়াতের সেই সন্তুষ্টির শব্দটিই ফিরে আসে তাঁর উপদেশে।"
          }
        ]
      },
      {
        "h": {
          "en": "He Knows What the Chest Hides",
          "bn": "বুকের গোপন কথাও তাঁর জানা"
        },
        "p": [
          {
            "en": "As-Sa'di lists what stands behind that telling: His knowledge has encompassed it, His pen has run over it, the noble recording angels have written it down, and the limbs have borne witness to it. Then innahu 'alimun bi-dhati s-sudur, He knows well what is in the breasts, whatever goodness or wickedness is there. At-Tabari reasons from the hidden to the plain. What your breasts conceal and your eyes cannot reach is not hidden from Him, so how about what eyes have seen? He says this is told so that people will be mindful of Him in secret and in the open.",
            "bn": "এই জানানোর পেছনে কী কী আছে, সা'দী তা গুনে দেখান। তাঁর জ্ঞান তা ঘিরে রেখেছে, তাঁর কলম তা লিখেছে, সম্মানিত লেখক ফেরেশতারা তা লিখে রেখেছেন, আর অঙ্গপ্রত্যঙ্গ তার সাক্ষ্য দিয়েছে। এরপর ইন্নাহু আলীমুন বিযাতিস সুদূর: বুকের ভেতরে যা আছে তিনি তা ভালো করেই জানেন, সেখানে নেকি থাক বা পাপাচার। তাবারী যুক্তি টানেন গোপন থেকে প্রকাশ্যের দিকে। তোমাদের বুক যা লুকিয়ে রাখে, চোখ যার নাগাল পায় না, তা-ও তাঁর কাছে গোপন নয়। তাহলে চোখ যা দেখে ফেলেছে, তার কী হবে? তাঁর মতে এ কথা জানানো হয়েছে, যাতে মানুষ গোপনে ও প্রকাশ্যে তাঁকে ভয় করে চলে।"
          },
          {
            "en": "That knowledge is His, and the verse hands no share of it to anyone else. It licenses no one to announce which living person or community pleases Allah and which does not, and it licenses nothing against any of them. None of the commentaries read here gives an occasion for its revelation. The next verse, 39:8, turns to a man who calls on his Lord in hardship and forgets Him in ease, and 39:9 sets beside him someone who stands before Allah through the night.",
            "bn": "এ জ্ঞান শুধু তাঁর। আয়াত এর কোনো ভাগ আর কারও হাতে দেয় না। আজকের কোন মানুষ বা কোন সম্প্রদায়ের উপর আল্লাহ সন্তুষ্ট, কার উপর নন, সে ঘোষণা দেওয়ার অনুমতি এ আয়াত কাউকে দেয় না। কারও বিরুদ্ধে কোনো কিছুর অনুমতিও দেয় না। এখানে পড়া কোনো তাফসীর এ আয়াত নাযিলের কোনো উপলক্ষ জানায় না। পরের আয়াত ৩৯:৮ বলে এমন মানুষের কথা, যে কষ্টে পড়ে রবকে ডাকে, আর স্বস্তি পেলে তাঁকে ভুলে যায়। ৩৯:৯ তার পাশে দাঁড় করায় এমন একজনকে, যে রাতের প্রহরে প্রহরে আল্লাহর সামনে দাঁড়িয়ে থাকে।"
          },
          {
            "en": "Read for oneself, the verse corrects two feelings. When I pray and feel I have given Allah something, it tells me He is free of need of it. When I am slow to thank Him and suppose that nothing much has been lost, it tells me what I have kept away from myself, for the thanks would have pleased Him for me. And since at-Tabari and al-Baghawi read thanks as faith and obedience, it can begin today: a favour I name, and an act of obedience I do because of it, known to Him even if nobody else sees.",
            "bn": "নিজের জন্য পড়লে আয়াতটি মনের দুটি ভুল শুধরে দেয়। নামাজ পড়ে যখন মনে হয় আল্লাহকে কিছু দিলাম, আয়াত বলে, এর কোনো প্রয়োজন তাঁর নেই। শোকরে গড়িমসি করে যখন ভাবি তেমন কিছু তো হারাইনি, আয়াত বলে দেয় নিজেকে আমি কী থেকে বঞ্চিত করলাম। কারণ সে শোকরে তিনি খুশি হতেন আমারই জন্য। আর তাবারী ও বাগাভী যেহেতু শোকরকে ঈমান ও আনুগত্য বলে পড়েছেন, আজই তা শুরু হতে পারে একটি কাজ দিয়ে। একটি নিয়ামতের নাম নিই, আর তার জন্য আনুগত্যের একটি কাজ করি। কেউ না দেখলেও তিনি তা জানেন।"
          }
        ]
      }
    ]
  },
  "39:9": {
    "sections": [
      {
        "h": {
          "en": "Set Beside the Forgetful Man",
          "bn": "ভুলে যাওয়া মানুষটির পাশে"
        },
        "p": [
          {
            "en": "Amman huwa qanitun ana'a-l-layli sajidan wa qa'iman: is he who is devoutly obedient through the hours of the night, prostrating and standing...? The second half of the question is not spoken. The commentators supply it from 39:8, where a man calls on his Lord in harm, forgets Him once favoured, and sets up rivals to Him. Ibn Kathir reads: is the man so described like him who associated partners with Allah and set up rivals to Him? They are not equal before Allah, he says.",
            "bn": "আম্মান হুয়া কানিতুন আনাআল লাইলি সাজিদান ওয়া কাইমান: যে মানুষ রাতের প্রহরগুলোতে কখনো সিজদায়, কখনো দাঁড়িয়ে একান্ত অনুগত থাকে, সে কি...? প্রশ্নের বাকি অর্ধেক মুখে বলা হয়নি। তাফসীরকারেরা তা পূরণ করেন ৩৯:৮ আয়াত থেকে। সেখানে এক মানুষ বিপদে পড়লে রবকে ডাকে, নিয়ামত পেলেই তাঁকে ভুলে যায়, আর তাঁর সমকক্ষ দাঁড় করায়। ইবন কাসীর পড়েন এভাবে: যার এই গুণ, সে কি তার মতো, যে আল্লাহর সঙ্গে শরিক করেছে আর তাঁর সমকক্ষ বানিয়েছে? তাঁর কথায়, আল্লাহর কাছে এরা সমান নয়।"
          },
          {
            "en": "The Muyassar puts it from the other side: is this disbeliever, enjoying his disbelief, better, or he who worships and obeys his Lord through the hours of the night, standing and prostrating? As-Sa'di calls the verse a double contrast, between the doer of obedience and the rest, and between the knower and the ignorant, a difference that minds grasp with certainty. The verse before describes a pattern in a human being; it licenses no one to point at a living person or community as that man.",
            "bn": "মুয়াসসার একই তুলনা দেখায় উল্টো দিক থেকে। কুফরি উপভোগ করা এই কাফির ভালো, নাকি সেই মানুষ, যে রাতের ঘণ্টাগুলোতে দাঁড়িয়ে আর সিজদায় রবের ইবাদত ও আনুগত্য করে? সা'দীর মতে আয়াতে তুলনা দুই স্তরে। একদিকে আনুগত্যে আমলকারী আর বাকিরা, অন্যদিকে জ্ঞানী আর অজ্ঞ। এমন পার্থক্য বুদ্ধি নিশ্চিতভাবেই ধরে ফেলে। আগের আয়াত মানুষের ভেতরের একটা ধরন বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়কে সেই লোক বলে চিহ্নিত করার অনুমতি এ আয়াত কাউকে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Mim or Two",
          "bn": "এক মীম, না দুই মীম"
        },
        "p": [
          {
            "en": "At-Tabari records that the readers differed over the first word: some read aman, with a light mim, others amman, with the mim doubled. Al-Qurtubi names them: Nafi', Ibn Kathir, Yahya ibn Waththab, al-A'mash and Hamza for the light form; al-Hasan, Abu 'Amr, 'Asim and al-Kisa'i for the doubled. At-Tabari's verdict: both were recited by scholars of reading, each is sound in meaning and in grammar, and whoever reads either is right.",
            "bn": "প্রথম শব্দটির পাঠ নিয়ে কারীদের মধ্যে মতভেদ ছিল, তাবারী তা লিখে রেখেছেন। কেউ পড়েছেন আমান, হালকা মীমে; কেউ আম্মান, মীমে তাশদীদ দিয়ে। কুরতুবী নাম ধরে বলেন: হালকা পাঠে নাফে', ইবন কাসীর, ইয়াহইয়া ইবন ওয়াসসাব, আ'মাশ ও হামযা; তাশদীদের পাঠে হাসান, আবু আমর, আসিম ও কিসাঈ। তাবারীর রায়: দুটোই কারী আলেমদের পড়া পাঠ, অর্থে ও ব্যাকরণে দুটোই শুদ্ধ। যে যেটাই পড়ুক, ঠিকই পড়েছে।"
          },
          {
            "en": "On the light reading at-Tabari allows two senses. The alif may be a call, O you who are devout, since the Arabs call with alif as they call with ya; he cites a line of Aws ibn Hajar. The sense then runs: enjoy your disbelief a little, you are of the Fire; and you who stand devout through the night, you are of Paradise, the second left unsaid because the first implies it. Al-Baghawi gives this sense from Ibn 'Abbas. Or the alif asks a question: is this man like him who set up rivals?",
            "bn": "হালকা পাঠে তাবারী দুটি অর্থের সুযোগ রাখেন। আলিফটি হতে পারে ডাকের আলিফ: হে অনুগত মানুষ। আরবরা ইয়া দিয়ে যেমন ডাকে, আলিফ দিয়েও তেমনি ডাকে; প্রমাণ হিসেবে তিনি আওস ইবন হাজারের একটি পঙক্তি আনেন। তখন কথাটা দাঁড়ায়: কুফরি নিয়ে কিছুদিন ভোগ করে নাও, তুমি জাহান্নামী; আর হে রাতভর অনুগত মানুষ, তুমি জান্নাতী। দ্বিতীয় কথাটা বলা হয়নি, কারণ প্রথমটাই তা বুঝিয়ে দেয়। বাগাভী এ অর্থটি আনেন ইবন আব্বাস (রাঃ)-এর বরাতে। অথবা আলিফটি প্রশ্নের: এ কি সমকক্ষ বানানো সেই লোকের মতো?"
          },
          {
            "en": "On the doubled reading the word is am joined to man: a question put after earlier speech, at-Tabari says, its answer left to the hearer, is this man better or that? Al-Baghawi construes it two ways: is he who is devout like him who is not, comparable to 39:22; or, completing an implied first half, is he who set up rivals better, or he who is devout? Ma'arif al-Qur'an reads the ellipsis alike. Al-Qurtubi adds that those who read the call do not pause at rahmata rabbih.",
            "bn": "তাশদীদের পাঠে শব্দটি আম আর মান মিলে তৈরি। তাবারীর মতে এটি আগের কথার পর আসা এক প্রশ্ন, জবাবটা শ্রোতার উপর ছেড়ে দেওয়া: এ ভালো, না ও? বাগাভী এর দুটি গঠন দেখান। এক, যে অনুগত সে কি অনুগত নয় এমন লোকের মতো? এর তুলনা ৩৯:২২ আয়াত। দুই, না-বলা প্রথম অংশের পর দ্বিতীয় অংশ: সমকক্ষ বানানো লোকটি ভালো, নাকি যে অনুগত? মাআরিফুল কুরআনও বাদ পড়া অংশটি এভাবেই পড়ে। কুরতুবী যোগ করেন, যারা ডাকের অর্থে পড়েন, তারা রাহমাতা রাব্বিহ-তে থামেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Meanings of Qanit",
          "bn": "কানিত শব্দের চার অর্থ"
        },
        "p": [
          {
            "en": "Al-Qurtubi counts four senses of qanit: the obedient, said by Ibn Mas'ud; the humble in prayer, said by Ibn Shihab; the standing in prayer, said by Yahya ibn Sallam; and he who calls on his Lord. Ibn Mas'ud's saying, he adds, gathers them all. Ibn Kathir gives its fuller wording: the qanit is he who obeys Allah and His Messenger. Ma'arif al-Qur'an, following al-Qurtubi, likewise takes devoted obedience as the meaning that comprehends the rest.",
            "bn": "কুরতুবী কানিত শব্দের চারটি অর্থ গোনেন। অনুগত, বলেছেন ইবন মাসউদ (রাঃ)। নামাযে বিনয়ী, বলেছেন ইবন শিহাব। নামাযে দাঁড়িয়ে থাকা, বলেছেন ইয়াহইয়া ইবন সাল্লাম। আর রবকে ডাকে যে। তাঁর মতে ইবন মাসউদের কথাটাই সব অর্থকে ধরে রাখে। ইবন কাসীর সে কথার পুরো রূপ আনেন: কানিত সে, যে আল্লাহ ও তাঁর রাসূলের আনুগত্য করে। মাআরিফুল কুরআনও কুরতুবীর অনুসরণে নিবেদিত আনুগত্যকেই সব অর্থের সমষ্টি বলে নেয়।"
          },
          {
            "en": "Ibn 'Umar read the word narrowly. At-Tabari reports through Nafi' that, asked about qunut, he would say: I know of no qunut except reciting the Qur'an and standing long, and then recite this verse; al-Qurtubi and al-Baghawi carry the saying too. Others read obedience. At-Tabari reports it from Ibn 'Abbas, who explained qanitun in 30:26 as obedient, and from as-Suddi, for whom the qanit is simply the obedient. Al-Baghawi defines him as constant in obedience.",
            "bn": "ইবন উমর (রাঃ) শব্দটি সংকীর্ণ অর্থে নিতেন। নাফে'র সূত্রে তাবারী বর্ণনা করেন, কুনূত সম্পর্কে জিজ্ঞেস করা হলে তিনি বলতেন: কুরআন তিলাওয়াত আর দীর্ঘ কিয়াম ছাড়া কুনূত বলে আর কিছু আমি জানি না। তারপর এ আয়াত পড়তেন। কুরতুবী ও বাগাভীতেও কথাটি আছে। অন্যেরা অর্থ নিয়েছেন আনুগত্য। তাবারী এটি আনেন ইবন আব্বাস (রাঃ) থেকে, যিনি ৩০:২৬ আয়াতের কানিতূন শব্দের ব্যাখ্যা দেন অনুগত। সুদ্দীর কাছেও কানিত মানে সোজা অনুগত। বাগাভীর সংজ্ঞায় কানিত সে, যে আনুগত্যে অবিচল।"
          },
          {
            "en": "At-Tabari states his own position and ties it to the grammar. Qunut is obedience, which is why sajidan wa qa'iman are in the accusative: they describe the state of the qanit, who obeys now prostrating, now standing. Ibn Kathir notes that some took this verse as proof that qunut is humility in prayer, not standing alone, as others held. An-Nahhas, quoted by al-Qurtubi, settles the root: qunut is obedience, so everything said about it falls within obedience, and more besides.",
            "bn": "তাবারী নিজের অবস্থান জানান, আর তা দাঁড় করান ব্যাকরণ দিয়ে। কুনূত মানে আনুগত্য। এজন্যই সাজিদান ওয়া কাইমান নসবের রূপে এসেছে, এরা কানিতের অবস্থা বোঝায়: সে আনুগত্য করে কখনো সিজদায়, কখনো দাঁড়িয়ে। ইবন কাসীর জানান, কেউ কেউ এ আয়াতকে প্রমাণ ধরেছেন যে কুনূত মানে নামাযে খুশু, শুধু দাঁড়িয়ে থাকা নয়, যদিও অন্যেরা দাঁড়ানোর অর্থই নিয়েছেন। কুরতুবীর উদ্ধৃতিতে নাহহাস মূলটা স্থির করে দেন: কুনূতের মূল অর্থ আনুগত্য। তাই এ নিয়ে যা-ই বলা হয়েছে, সবই আনুগত্যের ভেতরে পড়ে, তার চেয়ে বেশিও।"
          }
        ]
      },
      {
        "h": {
          "en": "Long Standing, Lowered Gaze",
          "bn": "দীর্ঘ কিয়াম, নত দৃষ্টি"
        },
        "p": [
          {
            "en": "Al-Qurtubi brings a narration from Jabir on qunut, which a group of scholars understood as long standing. It is in Sahih Muslim (756), in this wording: Jabir reported: The Messenger of Allah ﷺ was asked about the prayer which was most excellent. He said: That in which the standing is longer. The Arabic is tulu-l-qunut, the length of the qunut. Muslim gives no separate grading. It is a general narration about prayer, cited to explain the word, and is not reported as connected with this verse.",
            "bn": "কুনূত প্রসঙ্গে কুরতুবী জাবির (রাঃ)-এর একটি বর্ণনা আনেন, আলেমদের একদল যার অর্থ নিয়েছেন দীর্ঘ কিয়াম। হাদীসটি সহীহ মুসলিমে (৭৫৬) আছে, এই ভাষায়: জাবির (রাঃ) বলেন, রাসূলুল্লাহ ﷺ-কে জিজ্ঞেস করা হলো, কোন নামায সবচেয়ে উত্তম? তিনি বললেন: যাতে কিয়াম দীর্ঘ হয়। আরবিতে কথাটি তূলুল কুনূত, অর্থাৎ কুনূতের দৈর্ঘ্য। মুসলিম আলাদা কোনো মান উল্লেখ করেননি। এটি নামায সম্পর্কে সাধারণ বর্ণনা, শব্দের অর্থ বোঝাতে আনা। এ আয়াতের সঙ্গে যুক্ত হিসেবে এটি বর্ণিত নয়।"
          },
          {
            "en": "Mujahid, in al-Qurtubi, counts long bowing and lowering the gaze as part of qunut, and al-Qurtubi describes scholars who, standing in prayer, lowered their eyes, did not turn or fidget, and recalled nothing worldly unless by forgetting. Ma'arif al-Qur'an applies this to qumu lillahi qanitin in 2:238: the qanit does not look right and left, play with his body or clothes, or deliberately call up worldly thoughts, and a passing lapse of attention does not count against him.",
            "bn": "কুরতুবীতে মুজাহিদ দীর্ঘ রুকু আর দৃষ্টি নত রাখাকেও কুনূতের অংশ গোনেন। কুরতুবী সেই আলেমদের কথা বলেন, যারা নামাযে দাঁড়ালে চোখ নামিয়ে রাখতেন। এদিক-ওদিক তাকাতেন না, অকারণে কিছু নাড়াচাড়া করতেন না, দুনিয়ার কোনো কথা মনে আনতেন না, ভুলে মনে পড়লে ভিন্ন কথা। মাআরিফুল কুরআন এটি খাটায় ২:২৩৮ আয়াতের কূমূ লিল্লাহি কানিতীন-এর উপর। নামাযে কানিত ডানে-বাঁয়ে তাকায় না, শরীর বা কাপড় নিয়ে খেলে না, ইচ্ছে করে দুনিয়ার চিন্তা ডেকে আনে না। অনিচ্ছায় মন সরে গেলে তা তার বিরুদ্ধে গোনা হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Beginning, Middle or Depth",
          "bn": "শুরু, মাঝ, না গভীর রাত"
        },
        "p": [
          {
            "en": "Ana'a-l-layl, at-Tabari says, means the hours of the night, a gloss he gives from as-Suddi; Qatada specifies its beginning, middle and end. Ibn Kathir reports from Ibn 'Abbas, al-Hasan, as-Suddi and Ibn Zayd: the depths of the night; and from ath-Thawri, via Mansur: it has reached us that this is between Maghrib and 'Isha. Al-Qurtubi lists all three views and calls al-Hasan's view, beginning, middle and end, the general reading.",
            "bn": "তাবারী বলেন, আনাআল লাইল মানে রাতের ঘণ্টাগুলো; এ ব্যাখ্যা তিনি আনেন সুদ্দী থেকে। কাতাদা খুলে বলেন: রাতের শুরু, মাঝ আর শেষ। ইবন কাসীর ইবন আব্বাস (রাঃ), হাসান, সুদ্দী ও ইবন যায়দ থেকে আনেন: গভীর রাত। আর মানসূরের সূত্রে সাওরী থেকে: আমাদের কাছে পৌঁছেছে যে এটি মাগরিব ও ইশার মাঝের সময়। কুরতুবী তিনটি মতই উল্লেখ করেন, তারপর বলেন, হাসানের ব্যাখ্যা, অর্থাৎ শুরু, মাঝ ও শেষ, সবচেয়ে ব্যাপক।"
          },
          {
            "en": "As-Sa'di sees praise in the timing: the best worship, prayer, at the best time, the hours of night. Al-Qurtubi, and Ma'arif after him, report Ibn 'Abbas: whoever loves Allah to ease for him the standing on the Day of Resurrection, let Allah see him in the darkness of night, prostrating and standing, wary of the Hereafter and hoping for his Lord's mercy. Ibn Kathir sets 3:113 beside the verse, where some of the People of the Book recite Allah's verses through the night, prostrating. Night prayer also anchors 25:64 and 32:16, each with its own article.",
            "bn": "সা'দী সময় বেছে নেওয়াতেও প্রশংসা দেখেন: সেরা ইবাদত নামায, সেরা সময়ে, অর্থাৎ রাতের প্রহরে। কুরতুবী, আর তাঁর পরে মাআরিফ, ইবন আব্বাস (রাঃ)-এর কথা আনেন: কিয়ামতের দিনের দাঁড়ানো যে নিজের জন্য সহজ দেখতে চায়, আল্লাহ যেন তাকে রাতের অন্ধকারে সিজদায় ও দাঁড়ানো অবস্থায় দেখেন, আখিরাতকে ভয় করতে আর রবের রহমতের আশা করতে। ইবন কাসীর পাশে রাখেন ৩:১১৩ আয়াত, যেখানে আহলে কিতাবের একদল রাতের প্রহরে আল্লাহর আয়াত তিলাওয়াত করে, সিজদায় থাকে। রাতের নামায ২৫:৬৪ ও ৩২:১৬ আয়াতেরও কেন্দ্রে, দুটির আলাদা প্রবন্ধ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wary, Yet Still Hoping",
          "bn": "সতর্ক, তবু আশায় ভরা"
        },
        "p": [
          {
            "en": "Yahdharu-l-akhirata wa yarju rahmata rabbih: he is wary of the Hereafter and hopes for his Lord's mercy. At-Tabari reports from Sa'id ibn Jubayr, from Ibn 'Abbas: he is wary of the Hereafter's punishment and hopes that Allah will have mercy on him and admit him to Paradise. Al-Qurtubi glosses the mercy as the bliss of Paradise. As-Sa'di ties the fear to punishment for sins already committed and the hope to Allah's mercy, so the verse sets an inward deed beside the outward.",
            "bn": "ইয়াহযারুল আখিরাতা ওয়া ইয়ারজূ রাহমাতা রাব্বিহ: সে আখিরাতকে ভয় করে, আর রবের রহমতের আশা রাখে। সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস (রাঃ) থেকে তাবারী আনেন: সে আখিরাতের শাস্তিকে ভয় করে, আর আশা করে আল্লাহ তার উপর রহম করবেন, তাকে জান্নাতে দাখিল করবেন। কুরতুবী রহমতের ব্যাখ্যা দেন জান্নাতের নিয়ামত। সা'দীর মতে ভয়ের বিষয় আগে করা গুনাহর শাস্তি, আর আশার বিষয় আল্লাহর রহমত। ফলে বাইরের আমলের পাশে আয়াতটি ভেতরের আমলও রাখে।"
          },
          {
            "en": "Ibn Kathir draws a rule: both are indispensable in worship; through life fear should be the stronger, and at death hope should prevail. For the second he cites a report of Anas, which at-Tirmidhi records (983): The Prophet ﷺ entered upon a young man while he was dying and said: How do you feel? He said: By Allah, O Messenger of Allah, I hope in Allah and I fear my sins. The Messenger of Allah ﷺ said: These two do not gather in a servant's heart at a moment like this except that Allah gives him what he hopes for and makes him safe from what he fears.",
            "bn": "ইবন কাসীর এখান থেকে একটি নিয়ম বের করেন। ইবাদতে ভয় আর আশা দুটোই অপরিহার্য। জীবদ্দশায় ভয় প্রবল থাকা উচিত, আর মৃত্যুর সময় আশা। দ্বিতীয় কথার সমর্থনে তিনি আনাস (রাঃ)-এর বর্ণনা আনেন, তিরমিযী (৯৮৩) যা রেখেছেন এ ভাষায়: নবী ﷺ এক যুবকের কাছে গেলেন, তখন সে মৃত্যুশয্যায়। তিনি বললেন: কেমন বোধ করছ? সে বলল: আল্লাহর কসম, হে আল্লাহর রাসূল, আমি আল্লাহর কাছে আশা রাখি, আর আমার গুনাহগুলোকে ভয় করি। রাসূলুল্লাহ ﷺ বললেন: এমন মুহূর্তে কোনো বান্দার অন্তরে এ দুটি একসঙ্গে জমা হলে আল্লাহ তাকে তার আশার জিনিস দেন, আর যার ভয় করে তা থেকে নিরাপদ রাখেন।"
          },
          {
            "en": "At-Tirmidhi grades it gharib, noting that some narrated it from Thabit from the Prophet ﷺ as mursal, without Anas; Ibn Majah also records it (4261). It concerns a dying man and is not narrated about this verse; Ibn Kathir brings it for the balance the verse names. Al-Qurtubi closes off a cheap hope: asked about a man who persists in sins and still hopes, al-Hasan said that he is merely wishing. Here, hope stands beside wariness and a night of prostration.",
            "bn": "তিরমিযী হাদীসটিকে গরীব বলেছেন। তিনি জানান, কেউ কেউ এটি সাবিত থেকে সরাসরি নবী ﷺ পর্যন্ত বর্ণনা করেছেন, আনাস (রাঃ)-কে বাদ দিয়ে, মুরসাল হিসেবে। ইবন মাজাহও (৪২৬১) এটি এনেছেন। বর্ণনাটি এক মৃত্যুপথযাত্রীকে নিয়ে, এ আয়াত সম্পর্কে নয়; আয়াতের ভারসাম্য বোঝাতেই ইবন কাসীর এটি এনেছেন। আশাকে সস্তা করে পড়ার পথ কুরতুবী বন্ধ করে দেন। যে গুনাহ করেই চলে আর আশাও রাখে, তার কথা জিজ্ঞেস করা হলে হাসান বলেছিলেন: সে শুধু মনের খায়েশ পুষছে। এখানে আশা দাঁড়িয়ে আছে ভয় আর সিজদার রাতের পাশে।"
          }
        ]
      },
      {
        "h": {
          "en": "Names the Reports Give",
          "bn": "বর্ণনাগুলো যাদের নাম নেয়"
        },
        "p": [
          {
            "en": "Reports naming the qanit differ. Ibn Kathir, through Ibn Abi Hatim, has Ibn 'Umar recite the verse and say: that is 'Uthman ibn 'Affan; al-Baghawi and al-Qurtubi carry it too. Al-Baghawi adds Abu Bakr, from Ibn 'Abbas in 'Ata's narration; Abu Bakr and 'Umar, from ad-Dahhak; and Ibn Mas'ud, 'Ammar and Salman, from al-Kalbi. Al-Qurtubi gives the Prophet ﷺ himself, from Yahya ibn Sallam; 'Ammar ibn Yasir, from Muqatil; and Suhayb, Abu Dharr and Ibn Mas'ud, from al-Kalbi.",
            "bn": "কানিত কে, তা নিয়ে বর্ণনাগুলো একমত নয়। ইবন কাসীর ইবন আবী হাতিমের সূত্রে আনেন, ইবন উমর (রাঃ) আয়াতটি পড়ে বললেন: তিনি উসমান ইবন আফফান (রাঃ)। বাগাভী ও কুরতুবীতেও এ বর্ণনা আছে। বাগাভী আরও আনেন: আতার বর্ণনায় ইবন আব্বাস (রাঃ) থেকে আবু বকর (রাঃ); যাহহাক থেকে আবু বকর ও উমর (রাঃ); কালবী থেকে ইবন মাসউদ, আম্মার ও সালমান (রাঃ)। কুরতুবী আনেন: ইয়াহইয়া ইবন সাল্লাম থেকে স্বয়ং নবী ﷺ; মুকাতিল থেকে আম্মার ইবন ইয়াসির (রাঃ); কালবী থেকে সুহাইব, আবু যর ও ইবন মাসউদ (রাঃ)।"
          },
          {
            "en": "Ibn Kathir explains Ibn 'Umar's choice by how much 'Uthman prayed and recited at night, at times the whole Qur'an in a single rak'ah. Al-Qurtubi also reports from al-Kalbi that the verse concerns whoever is in this state. These are the commentators' reports, and this article picks none of them; as-Sa'di and the Muyassar explain the verse without naming anyone.",
            "bn": "ইবন উমর কেন উসমানের নাম নিলেন, ইবন কাসীর তার কারণ বলেন: তিনি রাতে প্রচুর নামায পড়তেন আর তিলাওয়াত করতেন, কখনো কখনো এক রাকাতেই পুরো কুরআন। কুরতুবী কালবী থেকে এ কথাও আনেন যে আয়াতটি এমন অবস্থায় থাকা যে-কারও ব্যাপারে। এগুলো তাফসীরকারদের আনা বর্ণনা, এ প্রবন্ধ এর কোনোটিকে বেছে নেয় না। সা'দী ও মুয়াসসার কারও নাম না নিয়েই আয়াতটি ব্যাখ্যা করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing What, Exactly",
          "bn": "ঠিক কী জানার কথা"
        },
        "p": [
          {
            "en": "Qul hal yastawi-lladhina ya'lamuna walladhina la ya'lamun: say, are those who know equal to those who do not know? At-Tabari reads: ask your people, are those who know the reward of obeying their Lord and the consequences of disobeying Him equal to those who know none of it, groping in the dark, hoping for no good from their good deeds and fearing no harm from their bad ones? These two, he says, are not equal.",
            "bn": "কুল হাল ইয়াসতাউইল্লাযীনা ইয়া'লামূনা ওয়াল্লাযীনা লা ইয়া'লামূন: বলো, যারা জানে আর যারা জানে না, তারা কি সমান? তাবারীর পাঠে নবী ﷺ নিজের কওমকে জিজ্ঞেস করবেন: রবের আনুগত্যে কী সওয়াব আর নাফরমানিতে কী পরিণাম, যারা তা জানে, তারা কি সমান তাদের, যারা এর কিছুই জানে না? এরা অন্ধকারে হাতড়ে বেড়ায়। ভালো আমল থেকে কল্যাণের আশা করে না, মন্দ আমল থেকে ক্ষতির ভয়ও করে না। তাবারী বলেন, এ দুই দল সমান নয়।"
          },
          {
            "en": "The Muyassar names the object: those who know their Lord and their true religion. As-Sa'di widens it: they know their Lord, His religion of law and His religion of recompense, and the wisdom within them, and the two groups are as unequal as night and day, light and darkness, water and fire. Ibn Kathir ties the question to its neighbour: is this man equal to him who set up rivals to Allah to lead others astray from His path?",
            "bn": "মুয়াসসার জানার বিষয়টা স্পষ্ট করে: যারা নিজেদের রব আর সত্য দ্বীনকে জানে। সা'দী পরিধিটা বড় করেন। তারা রবকে জানে, জানে তাঁর শরীয়তের দ্বীন আর প্রতিদানের দ্বীন, আর এর ভেতরের হিকমত। তাঁর কথায়, এ দুই দল তেমনই অসমান, যেমন রাত আর দিন, আলো আর অন্ধকার, পানি আর আগুন। ইবন কাসীর প্রশ্নটিকে আগের আয়াতের সঙ্গে বেঁধে রাখেন: এই মানুষ কি তার সমান, যে আল্লাহর সমকক্ষ দাঁড় করিয়েছে তাঁর পথ থেকে অন্যদের বিভ্রান্ত করতে?"
          },
          {
            "en": "Al-Qurtubi reports two further readings that work differently. Az-Zajjaj takes the question as a likeness: as those who know and those who do not are unequal, so are the obedient and the disobedient. Others define the knowers as those who benefit from their knowledge and act on it; whoever knows without benefit or action stands in the place of him who does not know. The first compares two pairs; the second sets a condition on knowledge itself.",
            "bn": "কুরতুবী আরও দুটি ব্যাখ্যা আনেন, দুটির কাজের ধরন আলাদা। যাজ্জাজ প্রশ্নটিকে উপমা হিসেবে নেন: যারা জানে আর যারা জানে না তারা যেমন সমান নয়, আনুগত্যকারী আর নাফরমানও তেমনি সমান নয়। অন্যেরা জ্ঞানীর সংজ্ঞা দেন: জ্ঞানী তারাই, যারা জ্ঞান থেকে উপকার নেয় আর সে অনুযায়ী আমল করে। যে জেনেও উপকার নেয় না, আমলও করে না, সে না-জানা লোকের জায়গাতেই দাঁড়িয়ে। প্রথম ব্যাখ্যা দুই জোড়ার তুলনা টানে, দ্বিতীয়টি জ্ঞানের উপরই শর্ত বসায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Minds That Take Heed",
          "bn": "যে বুদ্ধি উপদেশ নেয়"
        },
        "p": [
          {
            "en": "Innama yatadhakkaru ulu-l-albab: only the people of understanding take heed. Ibn Kathir: only he who has a lubb, which is the intellect, knows the difference between this man and that. At-Tabari: only people of minds take Allah's proofs as a lesson, are admonished by them, reflect and ponder, not people of ignorance and deficient minds. Al-Qurtubi specifies people of minds from among the believers; the Muyassar, people of sound minds who recognise the difference.",
            "bn": "ইন্নামা ইয়াতাযাক্কারু উলুল আলবাব: কেবল বোধসম্পন্ন মানুষেরাই উপদেশ নেয়। ইবন কাসীরের ব্যাখ্যা: এই মানুষ আর ওই মানুষের পার্থক্য বোঝে কেবল সে, যার লুব্ব আছে, আর লুব্ব মানে বুদ্ধি। তাবারীর ব্যাখ্যা: আল্লাহর দলিল থেকে শিক্ষা নেয়, উপদেশ পায়, তা নিয়ে ভাবে ও গভীরে চিন্তা করে বুদ্ধির মানুষেরা, অজ্ঞ আর অপূর্ণ বুদ্ধির লোকেরা নয়। কুরতুবী বলেন, মুমিনদের মধ্যকার বুদ্ধিমানেরা। মুয়াসসার বলে, সুস্থ বুদ্ধির মানুষেরা, যারা পার্থক্যটা চিনতে পারে।"
          },
          {
            "en": "As-Sa'di describes such minds as pure and keen: they prefer the higher to the lower, knowledge to ignorance and obedience to Allah to defiance of Him, because their minds lead them to consider where things end, while he who lacks such a mind takes his desire as his god. The next verse, 39:10, turns to the believers: fear your Lord, and the patient are paid without measure. Later, 39:23 shows the skins of those who fear their Lord shivering at the Book, then softening to the remembrance of Allah.",
            "bn": "সা'দীর মতে এমন বুদ্ধি পবিত্র ও তীক্ষ্ণ। তাই তারা নিচুর বদলে উঁচুকে বেছে নেয়: অজ্ঞতার বদলে জ্ঞান, আল্লাহর অবাধ্যতার বদলে তাঁর আনুগত্য। কারণ তাদের বুদ্ধি তাদের পরিণামের দিকে তাকাতে শেখায়। যার এমন বুদ্ধি নেই, সে নিজের খেয়ালখুশিকেই ইলাহ বানিয়ে নেয়। পরের আয়াত, ৩৯:১০, মুমিনদের দিকে ফেরে: তোমাদের রবকে ভয় করো, আর ধৈর্যশীলদের প্রতিদান দেওয়া হবে হিসাব ছাড়া। আরও পরে ৩৯:২৩ দেখায়, যারা রবকে ভয় করে, কিতাব শুনে তাদের গায়ের চামড়া শিউরে ওঠে, তারপর তা নরম হয়ে আসে আল্লাহর জিকিরের দিকে।"
          }
        ]
      }
    ]
  },
  "39:10": {
    "sections": [
      {
        "h": {
          "en": "Called by the Noblest Name",
          "bn": "সবচেয়ে সম্মানের নামে ডাক"
        },
        "p": [
          {
            "en": "39:9 has just set the one who stands in prayer through the night, fearing the Hereafter and hoping for his Lord's mercy, against the one who does not, and asked whether those who know equal those who do not. Now the Prophet ﷺ is given words to say: qul ya 'ibadi alladhina amanu, say: O My servants who have believed. At-Tabari paraphrases it as say, O Muhammad, to My servants who believed in Allah and affirmed His Messenger. The one command is ittaqu rabbakum, be mindful of your Lord.",
            "bn": "আগের আয়াত, ৩৯:৯, সবে দেখিয়েছে সেই মানুষকে, যে রাতভর নামাজে দাঁড়ায়, আখিরাতকে ভয় করে আর রবের রহমতের আশা রাখে। তার পাশে রেখেছে যে এমন করে না তাকে, আর প্রশ্ন করেছে: যারা জানে আর যারা জানে না, তারা কি সমান? এবার নবী ﷺ-কে বলার কথা দেওয়া হয়: কুল ইয়া 'ইবাদিল্লাযীনা আমানূ, বলুন: হে আমার মুমিন বান্দারা। তাবারী এর ব্যাখ্যা দেন এভাবে: হে মুহাম্মাদ, আমার সেই বান্দাদের বলুন, যারা আল্লাহর উপর ঈমান এনেছে আর তাঁর রাসূলকে সত্য বলে মেনেছে। আদেশ একটাই: ইত্তাকূ রাব্বাকুম, তোমাদের রবকে ভয় করো।"
          },
          {
            "en": "At-Tabari and al-Baghawi gloss the taqwa asked for as obeying Him and avoiding disobedience to Him; al-Qurtubi puts it as guarding against His disobedience. Ibn Kathir reads the address as a command to keep on in obedience and taqwa. As-Sa'di notices the order: they are called by the noblest description, then given the best of commands, and the reason sits in rabbakum, His lordship over them and His favours, faith among them. It is, he says, like saying: O generous one, give; O brave one, fight.",
            "bn": "তাবারী ও বাগাভী এখানে তাকওয়ার মানে বলেন: তাঁর আনুগত্য করা আর তাঁর নাফরমানি থেকে দূরে থাকা। কুরতুবীর ভাষায়: তাঁর নাফরমানি থেকে বেঁচে থাকা। ইবন কাসীর পুরো ডাকটিকে পড়েন আনুগত্য ও তাকওয়ায় অটল থাকার আদেশ হিসেবে। সা'দী খেয়াল করেন ক্রমটা। প্রথমে তাদের ডাকা হলো সবচেয়ে সম্মানের পরিচয়ে, তারপর দেওয়া হলো সবচেয়ে উত্তম আদেশ। আর কারণটা লুকিয়ে আছে রাব্বাকুম শব্দে: তাদের উপর তাঁর রুবূবিয়্যাত আর তাঁর নিয়ামত, যার মধ্যে ঈমানও একটি। তিনি বলেন, ব্যাপারটা যেন এরকম: হে দানশীল, দান করো; হে বীর, লড়াই করো।"
          }
        ]
      },
      {
        "h": {
          "en": "Where 'In This World' Belongs",
          "bn": "'এই দুনিয়ায়' কোন শব্দের সঙ্গী"
        },
        "p": [
          {
            "en": "Then the promise: lilladhina ahsanu fi hadhihi ad-dunya hasanah, for those who do good in this world, good. The phrase in this world sits between two words, and at-Tabari records that the people of interpretation differed over it. One group made it belong to hasanah: the good itself comes in this world, and for those who obeyed Allah it means health and wellbeing. He gives this from as-Suddi, who said: wellbeing and health. Others made the phrase belong to ahsanu: the doing of good happens in this world, and the good promised is Paradise.",
            "bn": "এরপর প্রতিশ্রুতি: লিল্লাযীনা আহসানূ ফী হাযিহিদ-দুনইয়া হাসানাহ, যারা এই দুনিয়ায় ভালো কাজ করে, তাদের জন্য কল্যাণ। 'এই দুনিয়ায়' কথাটি বসেছে দুটি শব্দের মাঝখানে। তাবারী জানান, এ নিয়ে মুফাসসিরদের মধ্যে মতভেদ হয়েছে। একটি দল কথাটিকে জুড়েছেন হাসানাহ-র সঙ্গে। তখন কল্যাণটাই আসে এই দুনিয়ায়, আর যারা আল্লাহর আনুগত্য করেছে, তাদের বেলায় তার মানে সুস্থতা ও নিরাপত্তা। এ মত তিনি আনেন সুদ্দী থেকে, যিনি বলেছেন: আফিয়াত আর সুস্থতা। অন্যরা কথাটিকে জুড়েছেন আহসানূ-র সঙ্গে। তখন ভালো কাজটা হয় এই দুনিয়ায়, আর প্রতিশ্রুত কল্যাণ হলো জান্নাত।"
          },
          {
            "en": "Al-Baghawi lays out the same split under other names. On his report Muqatil said the hasanah is Paradise, while as-Suddi said that in this world the good means health and wellbeing. At-Tabari gives the two views in this passage without choosing between them, and al-Baghawi does the same, so both readings stand here as the commentators left them. The grammar carries either: a reward received here for good done here, or a reward waiting beyond death for good done here.",
            "bn": "বাগাভী একই বিভাজন দেখান অন্য নামে। তাঁর বর্ণনায় মুকাতিল বলেছেন, হাসানাহ মানে জান্নাত। আর সুদ্দী বলেছেন, এই দুনিয়ায় কল্যাণ মানে সুস্থতা ও আফিয়াত। তাবারী এ অংশে দুটি মতই উল্লেখ করেন, কোনোটিকে বেছে নেন না। বাগাভীও তাই করেন। কাজেই দুটি পাঠই এখানে থাকছে, মুফাসসিররা যেভাবে রেখে গেছেন সেভাবে। ব্যাকরণ দুটোই বহন করে। এক অর্থে দুনিয়ায় করা ভালো কাজের প্রতিদান মেলে দুনিয়াতেই। অন্য অর্থে দুনিয়ায় করা ভালো কাজের প্রতিদান অপেক্ষা করে মৃত্যুর ওপারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Both Worlds in One Word",
          "bn": "এক শব্দে দুই জগত"
        },
        "p": [
          {
            "en": "Al-Qurtubi finds two goods in the clause: the first, ahsanu, is obedience, and the second, hasanah, is the reward in Paradise. Then, under it is said, he gives the other view: good in this world as well, over and above the Hereafter's reward, namely health, wellbeing, victory and spoils. He reports al-Qushayri's judgement that the first is sounder, since the disbeliever too obtains the blessings of the world. Al-Qurtubi answers in his own voice: the believer obtains them alongside him, and is given Paradise besides if he is grateful for them.",
            "bn": "কুরতুবী বাক্যটিতে দুটি কল্যাণ দেখেন। প্রথমটি, আহসানূ, হলো আনুগত্য। দ্বিতীয়টি, হাসানাহ, হলো জান্নাতের সওয়াব। তারপর 'বলা হয়' কথাটি দিয়ে তিনি অন্য মতটি আনেন: আখিরাতের সওয়াবের উপর বাড়তি হিসেবে এই দুনিয়াতেও কল্যাণ, অর্থাৎ সুস্থতা, আফিয়াত, বিজয় আর গনীমত। তিনি কুশাইরীর রায় উল্লেখ করেন যে প্রথম মতটিই বেশি সঠিক, কারণ দুনিয়ার নিয়ামত তো কাফেরও পায়। কুরতুবী নিজে এর জবাব দেন: মুমিনও তার সঙ্গে সেসব পায়, আর সেই নিয়ামতের শোকর করলে তাকে বাড়তি দেওয়া হয় জান্নাত।"
          },
          {
            "en": "He adds that the good in this world may be fair praise, and in the Hereafter the recompense. Ibn Kathir reads the clause as covering both: whoever does good deeds in this world has good in their world and their Hereafter, and the Muyassar names Paradise there and health, provision and victory here. As-Sa'di dwells on this world and lists ample provision, a tranquil soul and an expanded heart, citing 16:97: whoever does righteousness, male or female, while a believer, We will surely cause him to live a good life.",
            "bn": "তিনি আরও বলেন, দুনিয়ার কল্যাণ হতে পারে মানুষের মুখে সুনাম, আর আখিরাতের কল্যাণ প্রতিদান। ইবন কাসীর বাক্যটিকে দুই জগতেই ছড়িয়ে পড়েন: দুনিয়ায় যে ভালো আমল করে, তার জন্য কল্যাণ আছে তার দুনিয়ায়ও, আখিরাতেও। মুয়াসসারও সেখানে জান্নাতের কথা বলে, আর এখানে সুস্থতা, রিযিক ও বিজয়ের কথা। সা'দী থামেন দুনিয়ার দিকটায়। তাঁর তালিকায় আছে প্রশস্ত রিযিক, প্রশান্ত মন আর খোলা হৃদয়। সঙ্গে তিনি আনেন ১৬:৯৭: পুরুষ হোক বা নারী, মুমিন অবস্থায় যে নেক আমল করে, আমি তাকে অবশ্যই পবিত্র জীবন দান করব।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Promise Seems Withheld",
          "bn": "প্রতিশ্রুতি যখন অধরা মনে হয়"
        },
        "p": [
          {
            "en": "As-Sa'di then raises the question the clause invites. The text is general: everyone who does good has good in this world. What, then, of the believer in a land where he is persecuted and humiliated, who does not obtain it? The verse, he says, pushes the thought away with its next words, wa ardu Allahi wasi'ah, and the earth of Allah is spacious: if you are prevented from worshipping Him in one land, emigrate to another, where you can worship your Lord and establish your religion. The Muyassar gives the same sense.",
            "bn": "এরপর সা'দী সেই প্রশ্নটি তোলেন, যা বাক্যটি শুনলে মনে জাগে। কথাটা তো সাধারণ: যে-ই ভালো কাজ করে, সে-ই দুনিয়ায় কল্যাণ পায়। তাহলে সেই মুমিনের কী হবে, যে এমন দেশে থাকে যেখানে তাকে নির্যাতন আর অপমান সইতে হয়, আর সে সেই কল্যাণ পায় না? তিনি বলেন, আয়াত নিজেই পরের কথায় এই ধারণা সরিয়ে দেয়: ওয়া আরদুল্লাহি ওয়াসি'আহ, আর আল্লাহর যমীন প্রশস্ত। এক দেশে তাঁর ইবাদত করতে বাধা পেলে অন্য দেশে হিজরত করো, যেখানে রবের ইবাদত করতে পারবে আর দ্বীন কায়েম রাখতে পারবে। মুয়াসসারও একই অর্থ দেয়।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the link from the other side. The sentence before had enjoined good deeds, which might prompt the excuse that one's city, country or social milieu stops one from doing them. The spacious earth answers the excuse: if keeping the injunctions of Islam is hard in some place or setting, leave it for one that helps obedience. As-Sa'di adds that this holds in every time and place, so that every emigrant must have a refuge among the Muslims and a place where he can establish his religion.",
            "bn": "মাআরিফুল কুরআন যোগসূত্রটা দেখে উল্টো দিক থেকে। আগের বাক্যে ভালো কাজের আদেশ এসেছে। তা শুনে কেউ অজুহাত দাঁড় করাতে পারে: আমার শহর, আমার দেশ বা চারপাশের সমাজ আমাকে ভালো কাজ করতে দেয় না। প্রশস্ত যমীনের কথা এই অজুহাতের জবাব। কোনো জায়গায় বা কোনো পরিবেশে ইসলামের বিধান মেনে চলা কঠিন হলে সেটা ছেড়ে এমন জায়গায় যান, যেখানে আনুগত্য সহজ হয়। সা'দী যোগ করেন, এ কথা সব যুগে আর সব জায়গায় খাটে। তাই প্রত্যেক মুহাজিরের জন্য মুসলিমদের মধ্যে একটা আশ্রয় আর দ্বীন কায়েম রাখার মতো একটা জায়গা থাকতেই হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Depart From Makkah",
          "bn": "মক্কা ছেড়ে চলে যাও"
        },
        "p": [
          {
            "en": "Who first heard this call? Al-Baghawi reports Ibn Abbas (RA): it means, depart from Makkah. Al-Qurtubi calls the command to emigrate the more apparent sense: travel from Makkah to where you will be safe. At-Tabari has it as emigrating from the land of shirk to the abode of Islam, and quotes Mujahid: so emigrate, and keep away from idols. Ibn Kathir's wording of Mujahid adds a verb, emigrate in it, strive, and keep away from idols, and al-Qurtubi's own gloss is: do not stay among those who commit sins.",
            "bn": "এ ডাক প্রথম শুনেছিল কারা? বাগাভী ইবন আব্বাস (রাঃ)-এর কথা আনেন: এর মানে, মক্কা ছেড়ে চলে যাও। কুরতুবী হিজরতের আদেশকেই বেশি স্পষ্ট অর্থ বলেন: মক্কা থেকে এমন জায়গায় চলে যাও, যেখানে নিরাপদ থাকবে। তাবারীর ভাষায়: শিরকের দেশ ছেড়ে ইসলামের দেশে হিজরত করো। তিনি মুজাহিদকে উদ্ধৃত করেন: অতএব হিজরত করো আর মূর্তি থেকে দূরে থাকো। ইবন কাসীরের বর্ণনায় মুজাহিদের কথায় আরেকটি ক্রিয়া আছে: তাতে হিজরত করো, জিহাদ করো, মূর্তি থেকে দূরে থাকো। কুরতুবীর নিজের ব্যাখ্যা: যারা গুনাহ করে, তাদের মধ্যে পড়ে থেকো না।"
          },
          {
            "en": "Ibn Kathir reports from 'Ata: when you are called to disobedience, flee; then 'Ata recited 4:97, where the angels ask those who died wronging themselves: was not the earth of Allah spacious, so that you might emigrate in it? Al-Baghawi gives Sa'id ibn Jubayr in the same vein: whoever is ordered to commit sins, let him flee, and he draws from the verse an urging to emigrate from a town where sins are open. As 'Ata and Sa'id word it, the clause reaches any place where one is ordered to disobey.",
            "bn": "ইবন কাসীর আতা থেকে বর্ণনা করেন: তোমাদের যখন নাফরমানির দিকে ডাকা হয়, তখন পালাও। তারপর আতা পড়েন ৪:৯৭, যেখানে ফেরেশতারা নিজেদের উপর জুলুম করে মারা যাওয়া লোকদের জিজ্ঞেস করেন: আল্লাহর যমীন কি প্রশস্ত ছিল না যে তোমরা তাতে হিজরত করতে? বাগাভী একই সুরে আনেন সাঈদ ইবন জুবায়রের কথা: যাকে গুনাহ করার হুকুম দেওয়া হয়, সে যেন পালায়। বাগাভী নিজে আয়াত থেকে বের করেন, যে শহরে গুনাহ প্রকাশ্যে চলে, সেখান থেকে হিজরতের তাগিদ। আতা আর সাঈদ যেভাবে বলেছেন, তাতে কথাটা পৌঁছে যায় এমন যেকোনো জায়গায়, যেখানে নাফরমানির হুকুম দেওয়া হয়।"
          },
          {
            "en": "Two reports tie the verse to the Abyssinian emigrants. Al-Qurtubi gives Ibn Abbas (RA) on the opening words: he means Ja'far ibn Abi Talib (RA) and those who went out with him to Abyssinia. Al-Baghawi gives two sayings introduced with it is said: that it came down about the emigrants to Abyssinia, and about Ja'far and his companions, who did not leave their religion when trial grew severe, but were patient and emigrated. Neither gives a chain, so they are carried here as reports, not as an established occasion of revelation.",
            "bn": "দুটি বর্ণনা আয়াতটিকে হাবশার মুহাজিরদের সঙ্গে জোড়ে। কুরতুবী শুরুর কথাগুলোর ব্যাখ্যায় ইবন আব্বাস (রাঃ)-এর কথা আনেন: এখানে উদ্দেশ্য জা'ফর ইবন আবী তালিব (রাঃ) আর যারা তাঁর সঙ্গে হাবশায় গিয়েছিলেন। বাগাভী 'বলা হয়' দিয়ে দুটি কথা আনেন। একটি হলো, আয়াতটি নাযিল হয়েছে হাবশার মুহাজিরদের ব্যাপারে। অন্যটি হলো, জা'ফর ও তাঁর সঙ্গীদের ব্যাপারে, যারা বিপদ কঠিন হলেও দ্বীন ছাড়েননি, সবর করেছেন আর হিজরত করেছেন। কেউই সনদ দেননি। তাই এখানে এগুলো বর্ণনা হিসেবেই থাকছে, প্রতিষ্ঠিত শানে নুযূল হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Garden, or Wide Provision",
          "bn": "জান্নাতের যমীন, নাকি প্রশস্ত রিযিক"
        },
        "p": [
          {
            "en": "Al-Qurtubi records two other readings of the spacious earth. Under it is said, the earth meant is the land of Paradise: He encourages them with its breadth and the breadth of its bliss, as in 3:133, a garden as wide as the heavens and the earth. Paradise can be called earth, he notes, citing 39:74, where its people praise Allah who made us inherit the earth, settling in Paradise wherever we will. He then judges the first reading, the command to emigrate, the more apparent.",
            "bn": "প্রশস্ত যমীনের আরও দুটি ব্যাখ্যা কুরতুবী উল্লেখ করেন। 'বলা হয়' দিয়ে আনা মতে এখানে যমীন মানে জান্নাতের যমীন। তার প্রশস্ততা আর তার নিয়ামতের প্রশস্ততা দেখিয়ে আল্লাহ তাদের উৎসাহ দিচ্ছেন, যেমন ৩:১৩৩ আয়াতে: এমন জান্নাত, যার প্রশস্ততা আকাশ ও পৃথিবীর সমান। তিনি দেখান, জান্নাতকেও যমীন বলা হয়। প্রমাণ ৩৯:৭৪, যেখানে জান্নাতবাসীরা আল্লাহর প্রশংসা করে বলে: তিনি আমাদের যমীনের উত্তরাধিকারী করেছেন, জান্নাতে যেখানে চাই সেখানে থাকি। তারপর তিনি রায় দেন, প্রথম অর্থটি, অর্থাৎ হিজরতের আদেশ, বেশি স্পষ্ট।"
          },
          {
            "en": "He also reports al-Mawardi, who allows that the spaciousness of the earth may mean the spaciousness of provision, since Allah provides for them from the earth, and who thinks this closer because the clause is phrased as a favour recalled. Al-Qurtubi draws a practical point from it: the verse is then evidence for moving from a land of high prices to a land of plenty, and he quotes Sufyan ath-Thawri: be in a place where you can fill your bag with bread for a dirham.",
            "bn": "তিনি মাওয়ার্দীর মতও আনেন। মাওয়ার্দীর মতে যমীনের প্রশস্ততা বলতে রিযিকের প্রশস্ততা বোঝানো হতে পারে, কারণ আল্লাহ তাদের রিযিক দেন যমীন থেকেই। তাঁর কাছে এ অর্থই বেশি কাছাকাছি, কারণ কথাটা এসেছে অনুগ্রহ মনে করিয়ে দেওয়ার ভঙ্গিতে। কুরতুবী এখান থেকে একটা বাস্তব শিক্ষা টানেন: তাহলে আয়াতটি প্রমাণ হয় যে দুর্মূল্যের দেশ ছেড়ে সস্তা ও সচ্ছল দেশে চলে যাওয়া যায়। সঙ্গে তিনি সুফিয়ান সাওরীর কথা উদ্ধৃত করেন: এমন জায়গায় থাকো, যেখানে এক দিরহামে তোমার থলে রুটিতে ভরে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Scooped, Not Weighed",
          "bn": "মাপা নয়, আঁজলা ভরে"
        },
        "p": [
          {
            "en": "The verse ends: innama yuwaffa as-sabiruna ajrahum bi-ghayri hisab, the patient will only be paid their reward in full without account. At-Tabari explains that Allah gives the people of patience over what they met in the world their reward in the Hereafter without account. He quotes Qatada swearing: no, by Allah, there is no measure and no scale there. Ibn Kathir quotes al-Awza'i: it is not weighed for them nor measured out; it is only scooped for them. As-Suddi, in both commentaries, said: in Paradise.",
            "bn": "আয়াত শেষ হয় এ কথায়: ইন্নামা ইউওয়াফফাস-সাবিরূনা আজরাহুম বিগাইরি হিসাব, সবরকারীদেরকেই তাদের প্রতিদান পুরোপুরি দেওয়া হবে, বিনা হিসাবে। তাবারী ব্যাখ্যা করেন, দুনিয়ায় যা কিছু তাদের উপর এসেছে তাতে যারা সবর করেছে, আল্লাহ আখিরাতে তাদের প্রতিদান দেবেন হিসাব ছাড়াই। তিনি কাতাদার কসম উদ্ধৃত করেন: না, আল্লাহর কসম, সেখানে কোনো মাপার পাত্র নেই, কোনো দাঁড়িপাল্লাও নেই। ইবন কাসীর আওযাঈর কথা আনেন: তাদের জন্য ওজন করা হয় না, মাপাও হয় না, শুধু আঁজলা ভরে তুলে দেওয়া হয়। দুজনের কিতাবেই সুদ্দীর কথা আছে: অর্থাৎ জান্নাতে।"
          },
          {
            "en": "Ibn Jurayj, in Ibn Kathir, said: it has reached me that the reward of their deeds is never reckoned, but they are given more. Al-Qurtubi gathers three glosses: without estimate; given beyond the reward, since a reward matched to the deed would be by account; and without any pursuit or demand, as demand is made over this world's blessings. The Muyassar: without limit, count or measure. Ma'arif al-Qur'an adds the sense of claim: here a person must press for what is owed him, but there the reward comes unasked.",
            "bn": "ইবন কাসীরের বর্ণনায় ইবন জুরাইজ বলেছেন: আমার কাছে খবর পৌঁছেছে, তাদের আমলের সওয়াব কখনো গুনে দেওয়া হয় না, বরং তার চেয়ে বাড়িয়ে দেওয়া হয়। কুরতুবী তিনটি ব্যাখ্যা একসঙ্গে আনেন। এক, পরিমাপ ছাড়া। দুই, সওয়াবের চেয়ে বাড়তি, কারণ আমলের মাপে দিলে তো সেটা হিসাব করেই দেওয়া হতো। তিন, কোনো জবাবদিহি বা দাবি ছাড়া, যেমন দুনিয়ার নিয়ামতের বেলায় দাবি তোলা হয়। মুয়াসসারের ভাষায়: সীমা, গণনা ও পরিমাণ ছাড়া। মাআরিফুল কুরআন দাবির অর্থটি যোগ করে। দুনিয়ায় পাওনা আদায় করতে মানুষকে নিজেই দাবি তুলতে হয়, কিন্তু সেখানে প্রতিদান আসবে না চাইতেই।"
          },
          {
            "en": "Al-Baghawi reports 'Ali (RA): every obedient person is measured out and weighed for, except the patient, for whom it is poured in handfuls. This is a Companion's saying as al-Baghawi carries it, not a word of the Prophet ﷺ; al-Qurtubi gives the scholars' version, which he says is related from 'Ali too, with fasting in place of the patient. Al-Qurtubi and Ma'arif al-Qur'an also carry a longer report, from Qatada through Anas, of scales set up for charity, prayer and Hajj but not for the people of affliction. No collection is named for it, so it is not quoted here.",
            "bn": "বাগাভী আলী (রাঃ)-এর কথা আনেন: প্রত্যেক অনুগত বান্দাকে মেপে আর ওজন করে দেওয়া হবে, শুধু সবরকারীরা ছাড়া। তাদের দেওয়া হবে আঁজলা ভরে ঢেলে। বাগাভী যেভাবে এনেছেন, তাতে এটি একজন সাহাবীর কথা, নবী ﷺ-এর বাণী নয়। কুরতুবী আনেন আলিমদের ভাষ্য, যা তাঁর কথায় আলী থেকেও বর্ণিত। সেখানে সবরকারীদের জায়গায় আছে রোজা। কুরতুবী ও মাআরিফুল কুরআন আরেকটি দীর্ঘ বর্ণনাও আনে, কাতাদা থেকে আনাস (রাঃ)-এর সূত্রে: সদকা, নামাজ আর হজের জন্য দাঁড়িপাল্লা বসানো হবে, কিন্তু বিপদগ্রস্তদের জন্য নয়। এর জন্য কোনো হাদিসগ্রন্থের নাম দেওয়া হয়নি, তাই এখানে তা উদ্ধৃত করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Patient Ones Are Meant",
          "bn": "কোন সবরকারীদের কথা"
        },
        "p": [
          {
            "en": "Who are the patient here? Al-Qurtubi states one answer flatly: as-sabirun in this verse are those who fast. His evidence is the Prophet's ﷺ report from Allah, fasting is Mine and I shall reward it, together with the scholars' saying that every reward is measured except fasting. The fuller wording of that report, with the multiplication from which fasting is excepted, is in Sahih Muslim, quoted whole below since al-Qurtubi attaches it here.",
            "bn": "এখানে সবরকারী কারা? কুরতুবী একটি উত্তর সরাসরি দেন: এ আয়াতে আস-সাবিরূন মানে রোজাদাররা। তাঁর দলিল আল্লাহর পক্ষ থেকে নবী ﷺ-এর জানানো বাণী: রোজা আমার, আর আমিই এর প্রতিদান দেব। সঙ্গে আলিমদের সেই কথা যে, সব প্রতিদান মাপা হয়, রোজা ছাড়া। এ বাণীর পূর্ণ ভাষ্য আছে সহীহ মুসলিমে, যেখানে বহুগুণ বাড়ানোর কথা আছে আর রোজাকে তার বাইরে রাখা হয়েছে। কুরতুবী একে এই আয়াতের সঙ্গে জুড়েছেন বলে নিচে তা পুরোটা উদ্ধৃত হলো।"
          },
          {
            "en": "In Muslim (1151), from Abu Hurayrah (RA), the Messenger of Allah ﷺ said: \"Every (good) deed of the son of Adam would be multiplied, a good deed receiving a tenfold to seven-hundredfold reward. Allah, the Exalted and Majestic, has said: With the exception of fasting, for it is done for Me and I will give a reward for it, for one abandons his passion and food for My sake. There are two occasions of joy for one who fasts, joy when he breaks it, and joy when he meets his Lord, and the breath (of an observer of fast) is sweeter to Allah than the fragrance of musk.\"",
            "bn": "মুসলিমে (১১৫১) আবু হুরাইরা (রাঃ) থেকে বর্ণিত, আল্লাহর রাসূল ﷺ বলেছেন: \"আদম সন্তানের প্রতিটি (নেক) আমল বহুগুণ বাড়ানো হয়। একটি নেকির প্রতিদান দশ গুণ থেকে সাতশো গুণ পর্যন্ত। মহান ও পরাক্রমশালী আল্লাহ বলেছেন: তবে রোজা ছাড়া। কারণ রোজা আমার জন্য, আর আমিই এর প্রতিদান দেব। সে তো আমার জন্যই তার কামনা আর খাবার ছেড়ে দেয়। রোজাদারের জন্য আছে দুটি আনন্দ: একটি ইফতারের সময়, আরেকটি যখন সে তার রবের সাক্ষাৎ পাবে। আর রোজাদারের মুখের গন্ধ আল্লাহর কাছে মিশকের সুবাসের চেয়েও উত্তম।\""
          },
          {
            "en": "Others read the word wider. Al-Qurtubi reports Malik ibn Anas: it is patience over the calamities and griefs of the world. Al-Baghawi: those who stayed patient on their religion and did not leave it under harm. As-Sa'di makes it general in every kind: patience with Allah's painful decrees without resenting them, patience away from His disobedience, and patience upon His obedience until it is done. Al-Qurtubi also quotes an-Nahhas: sabir on its own is praise for whoever is patient against sins; for a calamity the phrase is sabir 'ala, patient over it.",
            "bn": "অন্যরা শব্দটিকে আরও বড় করে পড়েন। কুরতুবী মালিক ইবন আনাসের কথা আনেন: এ হলো দুনিয়ার বিপদ আর দুঃখে সবর। বাগাভীর মতে: যারা দ্বীনের উপর সবর করেছে আর কষ্টের কারণে তা ছাড়েনি। সা'দী একে সব রকম সবরে ছড়িয়ে দেন। আল্লাহর কষ্টদায়ক তাকদীরে সবর, যাতে অসন্তোষ না আসে। তাঁর নাফরমানি থেকে সবর, যাতে তা করা না হয়। আর তাঁর আনুগত্যে সবর, যতক্ষণ না তা আদায় হয়। কুরতুবী নাহহাসের কথাও উদ্ধৃত করেন: শুধু 'সাবির' বললে তা প্রশংসা, যে গুনাহ থেকে নিজেকে সামলে রাখে তার জন্য। বিপদের বেলায় বলা হয় 'সাবির আলা', অমুক বিষয়ে সবরকারী।"
          }
        ]
      },
      {
        "h": {
          "en": "From a Name to a Wage",
          "bn": "পরিচয় থেকে পারিশ্রমিক পর্যন্ত"
        },
        "p": [
          {
            "en": "Read in order, the verse moves from a name to a wage: My servants and taqwa; good promised to those who do good, in whichever world it arrives; an answer for the place where good cannot be done; and the patience that leaving, or holding on, will cost. The next verses, 39:11 and 39:12, turn to the Prophet ﷺ himself: he is commanded to worship Allah with sincere devotion, and to be the first of those who submit.",
            "bn": "ক্রম ধরে পড়লে দেখা যায়, আয়াতটি একটি পরিচয় দিয়ে শুরু হয়ে শেষ হয় পারিশ্রমিকে। মুমিনদের ডাকে 'আমার বান্দারা' বলে, চায় তাকওয়া। যারা ভালো করে, তাদের কল্যাণের কথা দেয়, তা যে জগতেই আসুক। যেখানে থেকে ভালো কাজ করা যায় না, সেই অবস্থার জবাব দেয়। আর থামে সেই সবরে, যা চলে যেতে বা টিকে থাকতে লাগবে। পরের দুই আয়াত, ৩৯:১১ ও ৩৯:১২, ফেরে নবী ﷺ-এর নিজের দিকে: তাঁকে আদেশ করা হয়েছে একনিষ্ঠভাবে আল্লাহর ইবাদত করতে, আর আত্মসমর্পণকারীদের মধ্যে প্রথম হতে।"
          }
        ]
      }
    ]
  },
  "39:12": {
    "sections": [
      {
        "h": {
          "en": "The Command Said Twice",
          "bn": "দুবার বলা আদেশ"
        },
        "p": [
          {
            "en": "Wa-umirtu li-an akuna awwala al-muslimin: and I have been commanded to be the first of those who submit. The verse is five words long and cannot stand on its own. It opens with wa, and, and it repeats the verb of the verse before it. In 39:11 the Prophet ﷺ was told to say, qul inni umirtu, say: I have been commanded to worship Allah, making the religion sincerely His. The same command-word now returns, and the same instruction to say it governs both.",
            "bn": "ওয়া উমিরতু লি-আন আকূনা আওওয়ালাল মুসলিমীন: আর আমাকে আদেশ করা হয়েছে, আমি যেন আত্মসমর্পণকারীদের মধ্যে প্রথম হই। আয়াতটি মাত্র পাঁচ শব্দের, একা দাঁড়াতে পারে না। শুরু হয়েছে ওয়া দিয়ে, মানে 'আর', আর আগের আয়াতের ক্রিয়াটাই ফিরিয়ে এনেছে। ৩৯:১১ আয়াতে নবী ﷺ-কে বলতে বলা হয়েছিল, কুল ইন্নী উমিরতু: বলুন, আমাকে আদেশ করা হয়েছে আল্লাহর ইবাদত করতে, দ্বীনকে তাঁর জন্য খাঁটি করে। সেই আদেশের শব্দই এখানে আবার এসেছে, আর 'বলুন' নির্দেশটা দুটো আয়াতের উপরই খাটে।"
          },
          {
            "en": "So the pair reads as a single statement in two steps. The first step names what was commanded: worship, with nothing in it shared out to another. The second names where the speaker stands in relation to it: at the front. Al-Muyassar explains the verses together in that way. Allah, it says, commanded me and whoever follows me to make worship sincere for Him alone and for none besides Him, and He commanded me to be the first of my Ummah to submit.",
            "bn": "তাই আয়াত দুটো মিলে একটাই কথা, দুই ধাপে বলা। প্রথম ধাপে বলা হচ্ছে কী আদেশ এসেছে: ইবাদত, যার কোনো অংশ আর কারও ভাগে যাবে না। দ্বিতীয় ধাপে বলা হচ্ছে সেই আদেশের সামনে বক্তার অবস্থান কোথায়: একেবারে সামনে। মুয়াসসার আয়াত দুটোর ব্যাখ্যা একসঙ্গে এভাবেই দেয়। আল্লাহ আমাকে এবং আমার অনুসারীদের আদেশ করেছেন, ইবাদত যেন একমাত্র তাঁর জন্যই খাঁটি হয়, আর কারও জন্য নয়। আর তিনি আমাকে আদেশ করেছেন, আমার উম্মতের মধ্যে আমি যেন সবার আগে আত্মসমর্পণ করি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Letter Before An",
          "bn": "আন-এর আগের লাম"
        },
        "p": [
          {
            "en": "The wording has a detail worth slowing down for. A near-identical command in 6:14 reads umirtu an akuna awwala man aslama, I have been commanded to be the first who submits, with the verb joined straight to an. Here a small lam sits between them: umirtu li-an akuna. Al-Qurtubi stops on that letter and records two views of it. He does not settle between them, and the difference changes how the two verses of this passage are joined to each other.",
            "bn": "শব্দবিন্যাসে একটা সূক্ষ্ম জিনিস আছে, যেখানে একটু থামা দরকার। প্রায় একই আদেশ ৬:১৪ আয়াতে এসেছে এভাবে: উমিরতু আন আকূনা আওওয়ালা মান আসলামা, আমাকে আদেশ করা হয়েছে প্রথম আত্মসমর্পণকারী হতে। সেখানে ক্রিয়াটি সরাসরি আন-এর সঙ্গে যুক্ত। এখানে মাঝখানে বসেছে ছোট একটি লাম: উমিরতু লি-আন আকূনা। কুরতুবী এই অক্ষরে থেমে দুটি মত উল্লেখ করেন, কোনোটির পক্ষে রায় দেন না। আর এই পার্থক্যে বদলে যায় এ অংশের আয়াত দুটো পরস্পরের সঙ্গে কীভাবে জোড়া লাগে।"
          },
          {
            "en": "On the first view, which al-Qurtubi gives from al-Jurjani and others, the lam is a sila za'ida, an added connective that carries no meaning of its own; the sense is simply, I was commanded to be first. On the second, introduced with wa-qila, it is said, it is a lam of purpose, and a word has been left unspoken: I was commanded to worship so that I may be the first of the Muslims. Ibn Kathir's abridged English rendering leans the same way: I am commanded this in order that I may be the first.",
            "bn": "প্রথম মতটি কুরতুবী আনেন জুরজানী ও অন্যদের সূত্রে: লামটি সিলা যায়িদা, অর্থাৎ বাড়তি সংযোজক, যার নিজস্ব কোনো অর্থ নেই। তখন মানে দাঁড়ায় সোজা: আমাকে প্রথম হতে আদেশ করা হয়েছে। দ্বিতীয় মতটি তিনি আনেন 'বলা হয়' কথাটি দিয়ে: এটি উদ্দেশ্যবাচক লাম, আর বাক্যে একটা শব্দ উহ্য আছে। অর্থাৎ, আমাকে ইবাদতের আদেশ করা হয়েছে, যাতে আমি প্রথম মুসলিম হতে পারি। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি অনুবাদও একই দিকে ঝোঁকে: আমাকে এর আদেশ করা হয়েছে, যাতে আমি প্রথম মুসলিম হতে পারি।"
          },
          {
            "en": "The two readings are not far apart, yet they frame the passage differently. On the first, the Prophet ﷺ reports two commands side by side, sincere worship and being first. On the second, the second command is the aim of the first: the worship of 39:11 is ordered so that its result is a man at the head of the line of those who submit. Al-Qurtubi keeps both, and so does this article.",
            "bn": "দুটি পাঠ খুব দূরের নয়, তবু পুরো অংশটাকে দুইভাবে সাজায়। প্রথম পাঠে নবী ﷺ পাশাপাশি দুটি আদেশের কথা জানাচ্ছেন: খাঁটি ইবাদত, আর প্রথম হওয়া। দ্বিতীয় পাঠে দ্বিতীয় আদেশটি প্রথমটির লক্ষ্য। ৩৯:১১ আয়াতের ইবাদত আদেশ করা হয়েছে এই ফল সামনে রেখে, যেন আত্মসমর্পণকারীদের সারির মাথায় একজন মানুষ দাঁড়ান। কুরতুবী দুটো মতই রেখে দেন, এ লেখাও তাই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "First Among Whom?",
          "bn": "কাদের মধ্যে প্রথম?"
        },
        "p": [
          {
            "en": "Awwal al-muslimin, the first of the Muslims, invites a question: first in which company? Most of the commentators consulted for this verse answer it with a short qualifier. Al-Baghawi's entire note on the verse is two words, min hadhihi al-umma, of this Ummah. Al-Qurtubi opens with the same phrase. Al-Jalalayn gives it as from this community. Ibn Kathir's Arabic text carries a single line from as-Suddi, that it means of his Ummah, and al-Muyassar has the Prophet ﷺ say, the first of my Ummah to submit.",
            "bn": "আওওয়ালুল মুসলিমীন, মুসলিমদের মধ্যে প্রথম। কথাটা শুনেই প্রশ্ন জাগে: কোন দলের মধ্যে প্রথম? এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার বেশিরভাগ ছোট একটা শর্ত জুড়ে উত্তর দেয়। আয়াতটির উপর বাগাভীর পুরো টীকা দুই শব্দের: মিন হাযিহিল উম্মাহ, এই উম্মতের মধ্যে। কুরতুবীও শুরু করেন একই কথায়। জালালাইনেও আছে: এই উম্মতের মধ্যে। ইবন কাসীরের আরবি পাঠে আছে সুদ্দীর একটিমাত্র লাইন: অর্থাৎ তাঁর উম্মতের মধ্যে। আর মুয়াসসারে নবী ﷺ বলছেন, আমার উম্মতের মধ্যে আমি যেন সবার আগে আত্মসমর্পণ করি।"
          },
          {
            "en": "At-Tabari words the circle as the listeners themselves. Allah, he paraphrases, commanded me to do this so that, by doing it, I would be awwala man aslama minkum, the first of you to submit. The Sahih International translation that sits under this verse makes the same choice with a bracket: the first [among you] of the Muslims. Tanwir al-Miqbas, the commentary attributed to Ibn Abbas, is the exception among the texts consulted; it glosses the phrase as the first of those who accept Islam, with no qualifier at all.",
            "bn": "তাবারী গণ্ডিটা বাঁধেন শ্রোতাদের দিয়েই। তাঁর ব্যাখ্যায় আল্লাহ বলছেন, আমাকে এর আদেশ করা হয়েছে, যাতে এ কাজ করে আমি হই আওওয়ালা মান আসলামা মিনকুম, তোমাদের মধ্যে প্রথম আত্মসমর্পণকারী। এ আয়াতের নিচে থাকা সহীহ ইন্টারন্যাশনাল ইংরেজি অনুবাদও বন্ধনী দিয়ে একই পথ নেয়: [তোমাদের মধ্যে] প্রথম মুসলিম। দেখা তাফসীরগুলোর মধ্যে ব্যতিক্রম তানবীরুল মিকবাস, যে তাফসীর ইবন আব্বাসের নামে প্রচলিত। সেখানে কথাটির ব্যাখ্যা শুধু এটুকু: যারা ইসলাম গ্রহণ করে, তাদের মধ্যে প্রথম। কোনো শর্ত জোড়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Submitters Who Came Before",
          "bn": "আগের যুগের আত্মসমর্পণকারীরা"
        },
        "p": [
          {
            "en": "The qualifier matters because the Qur'an does not treat islam as something that began in Makkah. In 10:72 Nuh (AS) tells his people that his reward rests with Allah alone, and adds, wa-umirtu an akuna min al-muslimin: I have been commanded to be among those who submit. In 2:131 Ibrahim (AS) is told by his Lord, aslim, submit, and he answers, aslamtu li-rabbi al-'alamin: I have submitted to the Lord of the worlds. The word the Qur'an uses for them is the word used here.",
            "bn": "শর্তটা গুরুত্বপূর্ণ, কারণ কুরআন ইসলামকে মক্কায় শুরু হওয়া কোনো জিনিস হিসেবে দেখায় না। ১০:৭২ আয়াতে নূহ (আঃ) নিজের কওমকে বলেন, তাঁর প্রতিদান কেবল আল্লাহর কাছে। তারপর যোগ করেন, ওয়া উমিরতু আন আকূনা মিনাল মুসলিমীন: আমাকে আদেশ করা হয়েছে আত্মসমর্পণকারীদের অন্তর্ভুক্ত হতে। ২:১৩১ আয়াতে ইবরাহীম (আঃ)-কে তাঁর রব বলেন, আসলিম, আত্মসমর্পণ করো। তিনি জবাব দেন, আসলামতু লিরাব্বিল আলামীন: আমি জগৎসমূহের রবের কাছে আত্মসমর্পণ করলাম। তাঁদের বেলায় কুরআন যে শব্দ ব্যবহার করে, এখানেও সেই শব্দ।"
          },
          {
            "en": "None of the commentators consulted explains why they add of this Ummah, and this article will not put a reason in their mouths. What can be said is that their reading leaves those earlier prophets where the Qur'an places them. It is also worth noticing that the Prophet ﷺ himself, in 27:91, says umirtu an akuna min al-muslimin, to be among those who submit, while 6:163 has him say wa ana awwalu al-muslimin, and I am the first of those who submit. The Qur'an uses both forms of him.",
            "bn": "এই উম্মতের মধ্যে কথাটা তাঁরা কেন জোড়েন, দেখা তাফসীরগুলোর কেউ তার কারণ বলেননি। এ লেখাও তাঁদের মুখে কোনো কারণ বসাবে না। এটুকু বলা যায় যে তাঁদের ব্যাখ্যায় আগের নবীরা সেখানেই থাকেন, যেখানে কুরআন তাঁদের রেখেছে। আরেকটা জিনিস লক্ষ করার মতো। ২৭:৯১ আয়াতে নবী ﷺ নিজেই বলেন, উমিরতু আন আকূনা মিনাল মুসলিমীন, আত্মসমর্পণকারীদের অন্তর্ভুক্ত হতে। আবার ৬:১৬৩ আয়াতে তাঁর মুখে আছে, ওয়া আনা আওওয়ালুল মুসলিমীন, আর আমিই প্রথম আত্মসমর্পণকারী। তাঁর বেলায় কুরআন দুটো রূপই ব্যবহার করে।"
          }
        ]
      },
      {
        "h": {
          "en": "First in Time, First in Example",
          "bn": "সময়ে প্রথম, আদর্শে প্রথম"
        },
        "p": [
          {
            "en": "What kind of firstness is meant? The commentators read the word along two lines. The first is order in time. Al-Qurtubi, after saying of this Ummah, adds wa-kadhalika kana, and so it was: he was the first to depart from the religion of his forefathers, to cast off the idols and break them, to submit to Allah and believe in Him, and to call to Him. At-Tabari's first of you to submit points the same way, as do al-Muyassar, al-Baghawi and as-Suddi.",
            "bn": "কোন অর্থে প্রথম? তাফসীরকারেরা শব্দটা দুই ধারায় পড়েন। প্রথম ধারা সময়ের ক্রম। কুরতুবী এই উম্মতের মধ্যে বলার পর যোগ করেন, ওয়া কাযালিকা কানা, আর বাস্তবে তাই হয়েছে। বাপ-দাদার ধর্ম ছেড়ে আসায় তিনিই ছিলেন প্রথম। মূর্তিগুলো ছুড়ে ফেলা আর ভেঙে ফেলায়, আল্লাহর কাছে আত্মসমর্পণ ও তাঁর উপর ঈমান আনায়, আর তাঁর দিকে মানুষকে ডাকায়ও তিনিই প্রথম। তাবারীর 'তোমাদের মধ্যে প্রথম আত্মসমর্পণকারী' কথাটাও এ দিকেই ইঙ্গিত করে। মুয়াসসার, বাগাভী ও সুদ্দীর ব্যাখ্যাও একই দিকে।"
          },
          {
            "en": "The second line is precedence of example. As-Sa'di gives the reason for the command in the Prophet's own voice: because I am the caller who guides creation to their Lord, it follows that I am the first to carry out what I command, and the first to submit. Maududi in Tafhim al-Qur'an reads it the same way: his mission is not only to exhort others but to practise himself what he preaches, following first the way he calls others to follow.",
            "bn": "দ্বিতীয় ধারা আদর্শের অগ্রগামিতা। সা'দী আদেশের কারণটা বলেন নবীর নিজের জবানিতে: যেহেতু আমিই সৃষ্টিকে তাদের রবের দিকে ডেকে পথ দেখাই, তাই আমি যা আদেশ করি, তা পালনে আমাকেই প্রথম হতে হবে, আত্মসমর্পণেও প্রথম। তাফহীমুল কুরআনে মওদূদীও একইভাবে পড়েন। তাঁর মতে নবীর দায়িত্ব কেবল অন্যদের উপদেশ দেওয়া নয়, যা প্রচার করেন তা নিজেও পালন করা। যে পথে তিনি অন্যদের ডাকেন, সে পথে তিনি নিজেই আগে চলেন।"
          },
          {
            "en": "The two lines can live together, and none of these commentators sets one against the other, so this article does not choose between them. Al-Qurtubi's account is a statement about history: in this community, the Prophet ﷺ was in fact the first. As-Sa'di's is a statement about the logic of a mission: whoever calls must go first. None of the texts consulted for this verse reads awwal as rank or merit above other submitters, so no such reading is attributed here.",
            "bn": "দুই ধারা পাশাপাশি চলতে পারে। এ তাফসীরকারদের কেউ একটাকে অন্যটার বিপক্ষে দাঁড় করাননি, তাই এ লেখাও কোনোটা বেছে নিচ্ছে না। কুরতুবীর কথা ইতিহাসের বিবরণ: এ উম্মতে নবী ﷺ বাস্তবেই প্রথম ছিলেন। সা'দীর কথা দাওয়াতের যুক্তি: যিনি ডাকেন, তাঁকেই আগে চলতে হয়। এ আয়াতের জন্য আনা কোনো পাঠে আওওয়াল শব্দকে অন্য আত্মসমর্পণকারীদের উপর মর্যাদা বা শ্রেষ্ঠত্ব অর্থে পড়া হয়নি। তাই এমন কোনো ব্যাখ্যা এখানে কারও নামে দেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Submitting Involved",
          "bn": "আত্মসমর্পণের ভেতরের কথা"
        },
        "p": [
          {
            "en": "At-Tabari does not leave al-muslimin as a label. He unpacks what being the first to submit consisted of, in three clauses. Fa-khada'a lahu bi-t-tawhid: he humbled himself before Allah by affirming His oneness. Wa-akhlasa lahu al-'ibada: he made worship sincere for Him. Wa-bari'a min kulli ma dunahu min al-aliha: and he declared himself free of every god besides Him. Al-Muyassar repeats these three clauses almost word for word, so the definition has travelled from the early commentary into the modern one.",
            "bn": "তাবারী আল-মুসলিমীন শব্দটাকে শুধু একটা পরিচয় হিসেবে ছেড়ে দেন না। প্রথম আত্মসমর্পণকারী হওয়ার ভেতরে কী ছিল, তা তিনি তিনটি বাক্যাংশে খুলে বলেন। ফাখাদাআ লাহু বিত-তাওহিদ: তাওহিদের স্বীকৃতি দিয়ে তিনি আল্লাহর সামনে নত হলেন। ওয়া আখলাসা লাহুল ইবাদাহ: ইবাদতকে তাঁর জন্য খাঁটি করলেন। ওয়া বারিআ মিন কুল্লি মা দূনাহু মিনাল আলিহাহ: আর তিনি ছাড়া অন্য সব উপাস্য থেকে নিজেকে মুক্ত ঘোষণা করলেন। মুয়াসসার প্রায় হুবহু এই তিনটি বাক্যাংশই আবার বলে। অর্থাৎ সংজ্ঞাটা প্রাচীন তাফসীর থেকে আধুনিক তাফসীরে পৌঁছে গেছে।"
          },
          {
            "en": "Read this way, the three clauses gather up the passage. The middle clause, sincere worship, is the very command of 39:11, mukhlisan lahu ad-din. The first and third frame it: an inward bowing to the oneness of Allah, and an open break from whatever else is worshipped. Submission in this sense is not only a change of belief. It is a stance taken openly, against the religion of his own forefathers in al-Qurtubi's words, and taken before anyone else around him.",
            "bn": "এভাবে পড়লে তিনটি বাক্যাংশ পুরো অংশটাকে এক জায়গায় জড়ো করে। মাঝেরটি, খাঁটি ইবাদত, হুবহু ৩৯:১১ আয়াতের আদেশ: মুখলিসান লাহুদ দ্বীন। প্রথম আর তৃতীয়টি একে দুই দিক থেকে ঘিরে রাখে। একদিকে আল্লাহর একত্বের সামনে ভেতরের নত হওয়া, অন্যদিকে আর যা কিছুর পূজা হয় তা থেকে প্রকাশ্য বিচ্ছেদ। এ অর্থে আত্মসমর্পণ কেবল বিশ্বাস বদলানো নয়। এ এক প্রকাশ্য অবস্থান, কুরতুবীর ভাষায় নিজের বাপ-দাদার ধর্মের বিপরীতে দাঁড়ানো। আর সে অবস্থান তিনি নিয়েছেন আশপাশের আর কারও আগে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hands and Heart Together",
          "bn": "হাতের কাজ, মনের নিয়ত"
        },
        "p": [
          {
            "en": "As-Sa'di does not let the command stay with the Prophet ﷺ alone. This command, he writes, must be carried out by Muhammad ﷺ and by whoever claims to be among his followers. He then says what carrying it out requires, and his sentence mirrors the two verses neatly. There must be islam in the outward deeds, and ikhlas, sincerity for Allah, in the deeds both outward and inward. Submission is what others can see; sincerity reaches what only Allah sees.",
            "bn": "সা'দী আদেশটাকে শুধু নবী ﷺ-এর মধ্যে আটকে রাখেন না। তিনি লেখেন, এ আদেশ পালন করতে হবে মুহাম্মাদ ﷺ-কে, আর যে নিজেকে তাঁর অনুসারী বলে দাবি করে তাকেও। তারপর বলেন পালন করার মানে কী, আর তাঁর বাক্যটা আয়াত দুটির সঙ্গে সুন্দর মিলে যায়। বাইরের আমলে থাকতে হবে ইসলাম, অর্থাৎ আত্মসমর্পণ। আর বাইরের ও ভেতরের সব আমলে থাকতে হবে আল্লাহর জন্য ইখলাস। আত্মসমর্পণ মানুষ দেখতে পায়, ইখলাস পৌঁছে যায় সেখানে, যা কেবল আল্লাহ দেখেন।"
          },
          {
            "en": "That division maps onto the pair of verses without strain. The verse before asks for ikhlas, the verse here for islam, and as-Sa'di's la budda, it is necessary, falls on both alike. A life of correct outward practice with a divided heart falls short of 39:11; a heart that claims sincerity while the limbs refuse the command falls short of 39:12. The phrase man za'ama annahu min atba'ihi, whoever claims to be his follower, puts the follower's claim under the same test as the leader.",
            "bn": "এ ভাগটা আয়াত দুটোর সঙ্গে অনায়াসে মিলে যায়। আগের আয়াত চায় ইখলাস, এ আয়াত চায় ইসলাম। আর সা'দীর 'লা বুদ্দা', অর্থাৎ অবশ্যই থাকতে হবে, কথাটা দুটোর উপরই সমানভাবে খাটে। বাইরের আমল ঠিকঠাক অথচ মন ভাগ হয়ে আছে, এমন জীবন ৩৯:১১ আয়াতের মাপে পৌঁছায় না। আবার মুখে ইখলাসের দাবি, অথচ হাত-পা আদেশ মানে না, এমন জীবন ৩৯:১২ আয়াতের মাপে পৌঁছায় না। মান যাআমা আন্নাহু মিন আতবাইহি, যে নিজেকে তাঁর অনুসারী বলে দাবি করে, এ কথাটা অনুসারীর দাবিকেও নেতার মতো একই পরীক্ষায় দাঁড় করায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Caller Goes First",
          "bn": "যিনি ডাকেন, তিনি আগে চলেন"
        },
        "p": [
          {
            "en": "The grammar of the verse carries its own lesson. Umirtu is passive: I have been commanded. The Prophet ﷺ does not present himself as the source of the instruction he gives, but as its first recipient, standing under it before anyone he addresses. None of the commentaries consulted for this verse attaches a hadith to it or reports an occasion of revelation, so the article offers neither. The verse is left to speak in its place, as the second half of the declaration that 39:11 began.",
            "bn": "আয়াতের ব্যাকরণেই একটা শিক্ষা আছে। উমিরতু কর্মবাচ্য: আমাকে আদেশ করা হয়েছে। নবী ﷺ নিজেকে তাঁর দেওয়া নির্দেশের উৎস হিসেবে দেখান না। দেখান সেই নির্দেশের প্রথম প্রাপক হিসেবে, যিনি যাদের সম্বোধন করছেন তাদের সবার আগে নিজেই তার অধীনে দাঁড়িয়ে। এ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে কোনো হাদিস যুক্ত করেনি, নাজিলের কোনো উপলক্ষও বলেনি। তাই এ লেখাতেও দুটোর কোনোটা নেই। আয়াতটি নিজের জায়গা থেকেই কথা বলে, ৩৯:১১ আয়াতে শুরু হওয়া ঘোষণার দ্বিতীয় অর্ধেক হয়ে।"
          },
          {
            "en": "For a reader, the second line of the commentators, precedence of example, is the easiest to carry home. Most people are, in some circle, the one who calls: a parent asking children to pray, a teacher urging honesty, a friend advising patience. The verse sets an order for that calling. The speaker is first under the command, and only then its messenger. A call that the caller has not yet answered tends to be heard as pressure rather than invitation.",
            "bn": "তাফসীরকারদের দ্বিতীয় ধারাটি, আদর্শে আগে থাকা, পাঠকের নিজের জীবনে কাজে লাগানো সবচেয়ে সহজ। বেশিরভাগ মানুষই কোনো না কোনো গণ্ডিতে অন্যকে ডাকেন। বাবা-মা সন্তানকে নামাজে ডাকেন, শিক্ষক সততার তাগিদ দেন, বন্ধু সবরের পরামর্শ দেন। আয়াতটি এই ডাকার একটা ক্রম ঠিক করে দেয়। যিনি বলছেন, তিনি আগে নিজে আদেশের অধীন, তারপর তার বাহক। যিনি ডাকছেন, তিনি নিজেই যদি সে ডাকে সাড়া না দিয়ে থাকেন, তাঁর ডাক সাধারণত দাওয়াত হয়ে নয়, চাপ হয়ে কানে পৌঁছায়।"
          },
          {
            "en": "At-Tabari's gloss also gives the measure of that answer: not a single dramatic act, but the three things at-Tabari listed, kept up over time. Affirming Allah's oneness, keeping worship for Him alone, and stepping away from whatever competes with Him can each be begun today, inside a home, before anyone else in it has begun. Being first in that small company does not require being first in history. It requires only not waiting for someone else to go ahead.",
            "bn": "উত্তরটা কেমন হবে, তার মাপও তাবারীর ব্যাখ্যায় আছে। কোনো একটিমাত্র নাটকীয় কাজ নয়, বরং তাবারীর বলা তিনটি জিনিস, দিনের পর দিন ধরে রাখা। আল্লাহর একত্বের স্বীকৃতি, ইবাদত কেবল তাঁর জন্য রাখা, আর তাঁর সঙ্গে পাল্লা দেয় এমন সবকিছু থেকে সরে আসা। এর প্রতিটাই আজ শুরু করা যায়, নিজের ঘরে, ঘরের আর কেউ শুরু করার আগেই। সেই ছোট্ট গণ্ডিতে প্রথম হতে ইতিহাসে প্রথম হওয়ার দরকার নেই। দরকার শুধু এটুকু: অন্য কেউ আগে যাবে, সেই অপেক্ষায় না থাকা।"
          }
        ]
      }
    ]
  },
  "39:13": {
    "sections": [
      {
        "h": {
          "en": "Third in a Run of Sayings",
          "bn": "পরপর তিনটি বলার তৃতীয়টি"
        },
        "p": [
          {
            "en": "Qul inni akhafu in 'asaytu rabbi 'adhaba yawmin 'azim: say, I fear, if I disobey my Lord, the punishment of a tremendous Day. The verse is nine words long, the third in a run of things the Prophet ﷺ is told to say. In 39:11 he was told to say that he had been commanded to worship Allah, making the religion sincerely His. In 39:12 he was told to say that he had been commanded to be the first of those who submit. Two statements of what he was ordered to do are now followed by what he fears.",
            "bn": "কুল ইন্নী আখাফু ইন আসাইতু রাব্বী আযাবা ইয়াওমিন আযীম: বলুন, আমি যদি আমার রবের নাফরমানি করি, তবে এক মহা দিবসের আযাবের ভয় করি। আয়াতটিতে শব্দ নয়টি। নবী ﷺ-কে পরপর যে কথাগুলো বলতে বলা হচ্ছে, এটি তার তৃতীয়টি। ৩৯:১১ আয়াতে তাঁকে বলতে বলা হয়েছিল, দ্বীনকে আল্লাহর জন্য খাঁটি রেখে তাঁর ইবাদত করার আদেশ তিনি পেয়েছেন। ৩৯:১২ আয়াতে বলতে বলা হয়েছিল, সর্বপ্রথম মুসলিম হওয়ার আদেশও তিনি পেয়েছেন। কী করার আদেশ এসেছে, এমন দুটি কথার পর এবার এল তিনি কিসের ভয় করেন, সেই কথা।"
          },
          {
            "en": "After it the passage turns outward. In 39:14 he says, Allah alone do I worship, sincere to Him in my religion, and 39:15 tells the listeners to worship what they will besides Him, then names the losers as those who lose themselves and their families on the Day of Resurrection. Ibn Kathir's abridged English, treating 39:13 to 39:16 together, calls that permission in 39:15 a threat and a disowning of them. So the fear in this verse sits at a hinge: commands before it, a declaration and a warning after it.",
            "bn": "এরপর আলোচনা বাইরের দিকে ঘোরে। ৩৯:১৪ আয়াতে তিনি বলেন, আমি আল্লাহরই ইবাদত করি, আমার দ্বীনকে তাঁর জন্য খাঁটি রেখে। ৩৯:১৫ আয়াত শ্রোতাদের বলে, তাঁকে ছেড়ে তোমাদের যার খুশি ইবাদত কর। তারপর জানিয়ে দেয়, ক্ষতিগ্রস্ত তারাই যারা কিয়ামতের দিন নিজেদের আর পরিবার-পরিজনকে হারায়। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৩৯:১৩ থেকে ৩৯:১৬ পর্যন্ত এক অংশ ধরে পড়ে। সেখানে ৩৯:১৫ আয়াতের ওই অনুমতিকে বলা হয়েছে হুমকি, আর তাদের থেকে সম্পর্কচ্ছেদ। তাই এ আয়াতের ভয় দাঁড়িয়ে আছে একটা সন্ধিস্থলে। আগে আদেশ, পরে ঘোষণা আর সতর্কবাণী।"
          }
        ]
      },
      {
        "h": {
          "en": "Nine Words, Each Doing Work",
          "bn": "নয় শব্দ, প্রতিটির আলাদা কাজ"
        },
        "p": [
          {
            "en": "Each word carries part of the point. Qul, say, puts the sentence in the Prophet's mouth by command: it is given to him to speak, not reported about him. Inni, indeed I, is emphatic, and akhafu, I fear, is the present form of the verb, a fear held rather than felt once. Then comes the condition, in 'asaytu rabbi, if I disobey my Lord. A condition supposes a case; it does not report that the case has happened. Ibn Kathir's Arabic text says so in two words: wa-hadha shart, and this is a condition.",
            "bn": "প্রতিটি শব্দ কথার একটা অংশ বহন করে। কুল, বলুন: বাক্যটা আদেশের সূত্রে নবী ﷺ-এর মুখে তুলে দেওয়া হয়েছে। এটা তাঁকে বলতে দেওয়া কথা, তাঁর সম্পর্কে কারও বর্ণনা নয়। ইন্নী, নিশ্চয়ই আমি: এতে জোর আছে। আখাফু, আমি ভয় করি: ক্রিয়াটি বর্তমান কালের, অর্থাৎ ভয়টা একবার জেগে মিলিয়ে যায়নি, মনে ধরে রাখা আছে। তারপর শর্ত: ইন আসাইতু রাব্বী, যদি আমি আমার রবের নাফরমানি করি। শর্ত একটা অবস্থা ধরে নেয়, ঘটে গেছে বলে খবর দেয় না। ইবন কাসীরের আরবি পাঠ কথাটা বলে দুই শব্দে: ওয়া হাযা শার্ত, এটি একটি শর্ত।"
          },
          {
            "en": "The object of the fear is 'adhaba yawmin 'azim, the punishment of a tremendous Day. The adjective 'azim agrees with yawm, so it is the Day that is called tremendous. At-Tabari, al-Muyassar and Ibn Kathir all identify it as the Day of Resurrection, and at-Tabari, followed almost word for word by al-Muyassar, explains the adjective: dhalika huwa al-yawm alladhi ya'zumu hawluhu, that is the Day whose terror is great. The punishment takes its weight from the Day on which it falls, and the Lord whose disobedience is supposed is named rabbi, my own Lord.",
            "bn": "ভয়ের বিষয় আযাবা ইয়াওমিন আযীম, এক মহা দিবসের আযাব। আযীম বিশেষণটি ইয়াওম শব্দের সঙ্গে মিলে আছে, তাই মহা বলা হয়েছে দিনটিকেই। তাবারী, মুয়াসসার আর ইবন কাসীর তিনজনই বলেন, এ দিন কিয়ামতের দিন। বিশেষণের অর্থও তাবারী খুলে বলেন, আর মুয়াসসার প্রায় হুবহু তাঁর কথাই নেয়: যালিকা হুয়াল ইয়াওমুল্লাযী ইয়াযুমু হাওলুহু, এটি সেই দিন যার বিভীষিকা ভয়ংকর। আযাবের ভার আসে সেই দিন থেকে, যেদিন তা নেমে আসবে। আর যাঁর নাফরমানির কথা ধরে নেওয়া হচ্ছে, তাঁকে ডাকা হয়েছে রাব্বী বলে, আমার নিজের রব।"
          },
          {
            "en": "The clause is not unique to this surah. 6:15 is the same verse word for word, and in 10:15 the same words close the answer to those who asked for a different Qur'an; both are treated in their own places. Here the sentence is read where Surah az-Zumar sets it, straight after the commands to sincere worship and to being first in submission.",
            "bn": "বাক্যটি শুধু এ সূরাতেই নেই। ৬:১৫ আয়াত হুবহু এই আয়াতই। আর ১০:১৫ আয়াতে, যারা অন্য রকম একটা কুরআন চেয়েছিল তাদের যে জবাব দেওয়া হয়েছে, তার শেষে এই কথাগুলোই এসেছে। সেগুলোর আলোচনা নিজ নিজ জায়গায়। এখানে বাক্যটি পড়া হচ্ছে সূরা যুমার যেখানে এটি রেখেছে, সেখানেই: খাঁটি ইবাদত আর সর্বপ্রথম আত্মসমর্পণের আদেশের ঠিক পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Disobeying in Which Matter?",
          "bn": "নাফরমানি কোন ব্যাপারে?"
        },
        "p": [
          {
            "en": "The verse says only, if I disobey my Lord. The commentators do not leave the disobedience open. At-Tabari supplies the missing object: if I disobey my Lord fima amarani bihi min 'ibadatihi, in what He commanded me of worshipping Him, mukhlisan lahu at-ta'a, making obedience sincere for Him, and mufridahu bi-r-rububiyya, singling Him out in lordship. Al-Muyassar gives the same reading in plainer words: if I disobey my Lord in what He commanded me of worshipping Him and of sincerity in obeying Him. On both readings the feared disobedience is defined by the verse just before.",
            "bn": "আয়াতে শুধু আছে: যদি আমি আমার রবের নাফরমানি করি। তাফসীরকারেরা নাফরমানির বিষয়টা খোলা রাখেননি। তাবারী বাদ পড়া অংশটুকু জুড়ে দেন: যদি আমি নাফরমানি করি ফীমা আমারানী বিহী মিন ইবাদাতিহী, তাঁর ইবাদতের যে আদেশ তিনি আমাকে দিয়েছেন তাতে। মুখলিসান লাহুত তাআ, আনুগত্য কেবল তাঁর জন্য খাঁটি রেখে। মুফরিদাহু বির রুবূবিয়্যা, রব হিসেবে কেবল তাঁকেই এক বলে মেনে। মুয়াসসার সহজ কথায় একই পাঠ দেয়: তাঁর ইবাদত আর তাঁর আনুগত্যে ইখলাসের যে আদেশ তিনি দিয়েছেন, তাতে যদি নাফরমানি করি। দুই পাঠেই যে নাফরমানির ভয়, তার সংজ্ঞা আসে ঠিক আগের আয়াত থেকে।"
          },
          {
            "en": "As-Sa'di ties it to both earlier commands at once: if I disobey my Lord fima amarani bihi min al-ikhlas wa-l-islam, in what He commanded me of sincerity and submission. Ikhlas is the command of 39:11 and islam the command of 39:12, so his gloss reads the three verses as one unit. Al-Baghawi narrows it further. His whole note on the condition is two words added to the verse: wa-'abadtu ghayrahu, and I worshipped other than Him. For him the disobedience in view is not any slip but the worship of something besides Allah.",
            "bn": "সা'দী একসঙ্গে আগের দুই আদেশের সঙ্গেই একে বাঁধেন: যদি নাফরমানি করি ফীমা আমারানী বিহী মিনাল ইখলাসি ওয়াল ইসলাম, ইখলাস আর ইসলামের যে আদেশ তিনি আমাকে দিয়েছেন তাতে। ইখলাস হলো ৩৯:১১ আয়াতের আদেশ, ইসলাম ৩৯:১২ আয়াতের। তাই তাঁর ব্যাখ্যায় তিনটি আয়াত মিলে একটিই কথা। বাগাভী বিষয়টা আরও সরু করে আনেন। শর্তের উপর তাঁর পুরো টীকা আয়াতের সঙ্গে জোড়া দুটি শব্দ: ওয়া আবাদতু গাইরাহু, আর আমি যদি তাঁকে ছাড়া অন্যের ইবাদত করি। তাঁর কাছে এখানে যে নাফরমানির কথা, তা যেকোনো ভুলচুক নয়। তা হলো আল্লাহ ছাড়া অন্য কিছুর ইবাদত।"
          }
        ]
      },
      {
        "h": {
          "en": "Called Back to the Fathers' Way",
          "bn": "বাপ-দাদার ধর্মে ফেরার ডাক"
        },
        "p": [
          {
            "en": "Al-Qurtubi names the setting in which the words were said. Wa-qala hina da'ahu qawmuhu ila dini aba'ihi: he said it when his people called him to the religion of his forefathers. He adds that this is what most of the people of tafsir say. Al-Baghawi gives the same setting in almost the same words: wa-hadha hina du'iya ila dini aba'ihi, and this was when he was called to the religion of his forefathers. Neither attaches a chain or a named narrator to it, and no report of an occasion of revelation was found for this verse.",
            "bn": "কথাগুলো কোন পরিস্থিতিতে বলা হয়েছিল, কুরতুবী তা জানান: ওয়া কালা হীনা দাআহু কাওমুহু ইলা দীনি আবাইহী, যখন তাঁর কওম তাঁকে বাপ-দাদার ধর্মের দিকে ডেকেছিল, তখন তিনি এ কথা বলেছিলেন। তিনি যোগ করেন, অধিকাংশ তাফসীরবিদ এ কথাই বলেন। বাগাভীও প্রায় একই ভাষায় একই পরিস্থিতির কথা বলেন: ওয়া হাযা হীনা দুইয়া ইলা দীনি আবাইহী, এটা তখনকার কথা, যখন তাঁকে বাপ-দাদার ধর্মের দিকে ডাকা হয়েছিল। দুজনের কেউই এর সঙ্গে কোনো সনদ বা নির্দিষ্ট বর্ণনাকারীর নাম জোড়েননি। এ আয়াতের শানে নুযূল নিয়ে কোনো বর্ণনাও পাওয়া যায়নি।"
          },
          {
            "en": "Tanwir al-Miqbas, the commentary attributed to Ibn Abbas, reads the condition in the same light. Say to them, O Muhammad, if I should disobey my Lord, and it glosses the disobedience as if I revert to your religion. The pressure, on this reading, was not toward some private lapse but toward going back to what his people worshipped. The verse then gives him words for the moment of that invitation. He does not argue about their gods here; he states what he fears, and 39:14 follows with his answer.",
            "bn": "ইবন আব্বাসের নামে প্রচলিত তাফসীর তানবীরুল মিকবাস শর্তটাকে একই আলোয় পড়ে: হে মুহাম্মাদ, তাদের বলুন, আমি যদি আমার রবের নাফরমানি করি। নাফরমানির ব্যাখ্যায় সেখানে আছে: যদি আমি তোমাদের ধর্মে ফিরে যাই। এ পাঠে চাপটা কোনো গোপন পদস্খলনের দিকে ছিল না। চাপ ছিল তাঁর কওম যার ইবাদত করত, সেদিকে ফিরে যাওয়ার। আয়াত তাঁকে সেই দাওয়াতের মুহূর্তে বলার মতো কথা দিয়ে দেয়। এখানে তিনি তাদের উপাস্যদের নিয়ে তর্কে যান না, শুধু নিজে কিসের ভয় করেন তা বলে দেন। তাঁর জবাব আসে পরের আয়াতে, ৩৯:১৪-তে।"
          },
          {
            "en": "Tanwir al-Miqbas also glosses akhafu, I fear, as I know I will face, and so reads the fear as certainty about the consequence rather than doubt about it. No other commentary consulted has this gloss, so it is recorded as Tanwir's alone. It fits the verse's logic: only the condition is supposed, while the Day and its punishment are spoken of as real.",
            "bn": "তানবীরুল মিকবাস আখাফু, আমি ভয় করি, শব্দটির ব্যাখ্যাও দেয়: আমি জানি যে আমাকে এর মুখোমুখি হতে হবে। অর্থাৎ ভয়টা পরিণতি নিয়ে সংশয় নয়, পরিণতি সম্পর্কে নিশ্চিত জ্ঞান। অন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিতে এ ব্যাখ্যা নেই, তাই এটা কেবল তানবীরের বলেই রাখা হলো। আয়াতের যুক্তির সঙ্গে অবশ্য মেলে। ধরে নেওয়া হয়েছে শুধু শর্তটুকু, আর দিন ও তার আযাবের কথা এসেছে বাস্তব হিসেবেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken to Be Overheard",
          "bn": "অন্যের কানে পৌঁছানোর কথা"
        },
        "p": [
          {
            "en": "Ibn Kathir begins by naming who is speaking: say, O Muhammad, wa-anta rasulu Allah, and you are the Messenger of Allah. The command to voice this fear is given to the one person in his community whose standing was not in question. Then Ibn Kathir explains why: wa-ma'nahu at-ta'rid bi-ghayrihi bi-tariq al-awla wa-l-ahra. Its meaning is an indirect allusion to others, by way of what is more fitting and more deserving. His abridged English puts it simply: if it applies to the Prophet ﷺ, it applies even more so to others.",
            "bn": "ইবন কাসীর শুরুতেই বলে দেন কে বলছেন: হে মুহাম্মাদ, বলুন, ওয়া আনতা রাসূলুল্লাহ, অথচ আপনি আল্লাহর রাসূল। এ ভয় মুখে বলার আদেশ পেয়েছেন এমন একজন, যাঁর মর্যাদা নিয়ে তাঁর সমাজে কোনো প্রশ্নই ছিল না। তারপর ইবন কাসীর কারণটা বলেন: ওয়া মানাহুত তা'রীদু বিগাইরিহী বিতারীকিল আওলা ওয়াল আহরা। এর অর্থ অন্যদের প্রতি পরোক্ষ ইঙ্গিত, আর সে ইঙ্গিত তাদের ক্ষেত্রে আরও বেশি প্রযোজ্য। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণ সোজা কথায় বলে: কথাটা যদি নবী ﷺ-এর বেলায় খাটে, তবে অন্যদের বেলায় খাটে আরও বেশি।"
          },
          {
            "en": "At-Tabari and al-Muyassar make the same point through the addressee. At-Tabari has qul ya Muhammad lahum, say to them, O Muhammad, and al-Muyassar has qul ayyuha ar-rasul li-n-nas, say, O Messenger, to the people. The sentence is in the first person, but it is aimed at listeners. None of these commentators reads it as a report that the Prophet ﷺ disobeyed, or came near it. The condition supposes the case so that its cost can be shown, and Ibn Kathir's lesson runs outward, to everyone who hears.",
            "bn": "তাবারী আর মুয়াসসার একই কথা বলেন শ্রোতার দিক থেকে। তাবারীর ভাষ্যে: কুল ইয়া মুহাম্মাদু লাহুম, হে মুহাম্মাদ, তাদের বলুন। মুয়াসসারে: কুল আইয়্যুহার রাসূলু লিন্নাস, হে রাসূল, মানুষকে বলুন। কথাটা তিনি বলছেন নিজেকে নিয়ে, কিন্তু তার লক্ষ্য শ্রোতারা। এই তাফসীরকারদের কেউ এটাকে এমন খবর হিসেবে পড়েননি যে নবী ﷺ নাফরমানি করেছেন বা তার কাছাকাছি গিয়েছেন। শর্তটা একটা অবস্থা ধরে নেয়, যাতে তার মূল্য দেখানো যায়। আর ইবন কাসীরের শিক্ষা যায় বাইরের দিকে, যে-ই শোনে তার দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A View That It Was Abrogated",
          "bn": "রহিত হওয়ার একটি মত"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a second, quite different view. Abu Hamza ath-Thumali and Ibn al-Musayyab, he reports, said that this verse is mansukha, abrogated, by the opening of Surah al-Fath, 48:2, in which Allah tells the Prophet ﷺ that He forgives him what came before and what comes after. On their view the verse belongs to the period before that forgiveness was announced. Al-Qurtubi relays the view without arguing with it.",
            "bn": "কুরতুবী সম্পূর্ণ ভিন্ন আরেকটি মতও উল্লেখ করেন। তিনি জানান, আবু হামযা আস-সুমালী আর ইবনুল মুসাইয়িব বলেছেন, এ আয়াত মানসূখ, অর্থাৎ রহিত। রহিত করেছে সূরা ফাতহের শুরুর আয়াত ৪৮:২, যেখানে আল্লাহ নবী ﷺ-কে জানান যে আগের ও পরের সবকিছু তিনি ক্ষমা করে দিচ্ছেন। তাঁদের মতে আয়াতটি সেই ক্ষমার ঘোষণার আগের সময়ের। কুরতুবী মতটি বর্ণনা করেন, এর সঙ্গে তর্কে যান না।"
          },
          {
            "en": "Ibn Kathir's reading sits differently beside it. He does not discuss abrogation in his note on this verse; he treats the sentence as a lesson that reaches others with greater force. The two readings answer different questions, one about the verse's place in time and one about what it teaches its hearers, and this article sets them side by side without deciding between them. Neither treats the condition as having come true.",
            "bn": "ইবন কাসীরের পাঠ এর পাশে একটু অন্যভাবে দাঁড়ায়। এ আয়াতের আলোচনায় তিনি রহিত হওয়ার প্রসঙ্গই তোলেন না। বাক্যটাকে তিনি দেখেন এমন শিক্ষা হিসেবে, যা অন্যদের কাছে আরও জোর নিয়ে পৌঁছায়। দুই পাঠ দুটি আলাদা প্রশ্নের জবাব দেয়। একটি প্রশ্ন সময়ের দিক থেকে আয়াতের অবস্থান নিয়ে, অন্যটি শ্রোতাদের জন্য তার শিক্ষা নিয়ে। এ লেখা দুটিকে পাশাপাশি রাখছে, কোনোটির পক্ষে রায় দিচ্ছে না। তবে দুই পাঠের কোনোটিই শর্তটাকে বাস্তবে ঘটে যাওয়া বলে ধরে না।"
          },
          {
            "en": "None of the commentaries consulted attaches a hadith to this verse. One narration not attached to it bears on what the abrogation view raises. Sahih al-Bukhari records from al-Mughira (RA): the Prophet ﷺ used to offer night prayers till his feet became swollen. Somebody said to him, Allah has forgiven you your faults of the past and those to follow. On that he said: Shouldn't I be a thankful slave of Allah? The forgiveness of 48:2, in his own practice, brought more worship and not less.",
            "bn": "যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। তবে এ আয়াতের সঙ্গে যুক্ত নয় এমন একটি বর্ণনা রহিত হওয়ার মতটি যে প্রশ্ন তোলে, তার সঙ্গে সম্পর্ক রাখে। সহীহ বুখারীতে মুগীরা (রাঃ) থেকে বর্ণিত: নবী ﷺ রাতে এত দীর্ঘ নামায পড়তেন যে তাঁর পা ফুলে যেত। কেউ তাঁকে বলল, আল্লাহ তো আপনার আগের ও পরের সব ত্রুটি ক্ষমা করে দিয়েছেন। তিনি বললেন: আমি কি আল্লাহর কৃতজ্ঞ বান্দা হব না? ৪৮:২ আয়াতের ক্ষমা তাঁর নিজের জীবনে ইবাদত কমায়নি, বাড়িয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Day Holds for Whom",
          "bn": "সেদিন কার জন্য কী"
        },
        "p": [
          {
            "en": "As-Sa'di explains the tremendous Day by what happens on it, and his sentence draws a line. Yukhallad fihi man ashraka, on it whoever associated partners with Allah abides forever, wa-yu'aqab fihi man 'asa, and on it whoever disobeyed is punished. He does not equate the two. Associating partners carries abiding; disobedience carries punishment. Read with his gloss on the condition, the verse sets the gravest case, leaving sincere worship, against the gravest outcome, while his wording also places other disobedience on that same Day, under punishment rather than abiding.",
            "bn": "সা'দী মহা দিবসের ব্যাখ্যা দেন সেদিন যা ঘটবে তা দিয়ে, আর তাঁর বাক্যে একটা সীমারেখা টানা আছে। ইউখাল্লাদু ফীহি মান আশরাকা, সেদিন যে আল্লাহর সঙ্গে শরীক করেছে সে চিরকাল থাকবে। ওয়া ইউআকাবু ফীহি মান আসা, আর সেদিন যে নাফরমানি করেছে সে শাস্তি পাবে। দুটিকে তিনি এক করেন না। শিরকের পরিণাম চিরস্থায়ী থাকা, নাফরমানির পরিণাম শাস্তি। শর্ত নিয়ে তাঁর ব্যাখ্যার সঙ্গে মিলিয়ে পড়লে আয়াত সবচেয়ে গুরুতর অবস্থাকে, অর্থাৎ খাঁটি ইবাদত ছেড়ে দেওয়াকে, রাখে সবচেয়ে গুরুতর পরিণামের মুখোমুখি। আবার তাঁর ভাষায় অন্য নাফরমানিও সেই দিনের হিসাবের বাইরে নয়, তবে তার পরিণাম শাস্তি, চিরকাল থাকা নয়।"
          },
          {
            "en": "Ibn Kathir's abridged English carries the warning on through the next verses. Those who lose themselves and their families are separated and never meet again, and of 39:16 he says that Allah tells of this to frighten His servants, so that they keep away from unlawful things and from sin. The passage describes what the text describes: the outcome on the Day of Resurrection for those it names. It licenses nothing against any living person or community, and it gives no one the right to decide who will be among the losers. That judgment is Allah's, on that Day.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ সতর্কবাণীটাকে পরের আয়াতগুলো পর্যন্ত টেনে নেয়। যারা নিজেদের আর পরিবারকে হারায়, তারা বিচ্ছিন্ন হয়ে যায়, আর কখনো মিলিত হয় না। ৩৯:১৬ আয়াত সম্পর্কে তিনি বলেন, আল্লাহ এ খবর দেন বান্দাদের ভয় দেখাতে, যাতে তারা হারাম আর গুনাহ থেকে দূরে থাকে। আলোচনাটি কেবল তা-ই বর্ণনা করে, যা এর ভাষ্যে আছে: কিয়ামতের দিন যাদের কথা বলা হয়েছে তাদের পরিণাম। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। ক্ষতিগ্রস্তদের দলে কে থাকবে, তা ঠিক করার অধিকারও কাউকে দেয় না। সে ফয়সালা আল্লাহর, সেই দিনে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Rank Buys Safety",
          "bn": "কোনো মর্যাদাই নিরাপত্তা কেনে না"
        },
        "p": [
          {
            "en": "Ibn Kathir's a fortiori is where the verse reaches its reader. If the Messenger who carried the message was told to say, I fear, then no rank below his carries a guarantee: not learning, not leading prayer, not years of practice, not being the person in a family or circle who reminds others. The surah has already drawn the believer this way in 39:9, standing in the night, wary of the Hereafter and hoping for the mercy of his Lord. Fear here is not the opposite of hope; it is what keeps hope from turning into assumption.",
            "bn": "ইবন কাসীরের ওই 'আরও বেশি প্রযোজ্য' কথাটাতেই আয়াত পাঠকের কাছে এসে পৌঁছায়। যিনি বার্তা বয়ে এনেছেন, তাঁকেই যদি বলতে বলা হয় 'আমি ভয় করি', তবে তাঁর নিচের কোনো মর্যাদাই নিশ্চয়তা দেয় না। না জ্ঞান, না ইমামতি, না বহু বছরের আমল, না পরিবারে বা বন্ধুমহলে সবাইকে মনে করিয়ে দেওয়ার দায়িত্ব। সূরাটি ৩৯:৯ আয়াতেই মুমিনের ছবি এঁকেছে এভাবে: রাতে দাঁড়িয়ে থাকে, আখিরাতকে ভয় করে, আর রবের রহমতের আশা রাখে। এখানে ভয় আশার বিপরীত নয়। ভয়ই আশাকে নিছক ধরে নেওয়ায় পরিণত হতে দেয় না।"
          },
          {
            "en": "The commentators also make the fear specific, and that makes it usable. If the disobedience in view is leaving sincere worship, the daily test is intention: for whom is this prayer, this gift, this piece of advice? And if the setting was an invitation back to the religion of the forefathers, many readers know a smaller version of that pull, a custom, a circle or an old habit that asks them to return to what they left for Allah's sake. The verse does not hand them an argument for that moment. It hands them a sentence to say.",
            "bn": "তাফসীরকারেরা ভয়টাকে নির্দিষ্টও করে দেন, আর তাতেই তা কাজে লাগানো যায়। যে নাফরমানির কথা ধরা হয়েছে তা যদি খাঁটি ইবাদত ছেড়ে দেওয়া হয়, তবে রোজকার পরীক্ষা হলো নিয়ত: এই নামায, এই দান, এই উপদেশ কার জন্য? আর প্রেক্ষাপট যদি হয় বাপ-দাদার ধর্মে ফেরার ডাক, তবে অনেক পাঠকই সেই টানের একটা ছোট রূপ চেনেন। কোনো রেওয়াজ, কোনো মহল, কোনো পুরোনো অভ্যাস, যা ডাকে সেখানে ফিরে যেতে, যা তিনি আল্লাহর জন্য ছেড়ে এসেছিলেন। সেই মুহূর্তের জন্য আয়াত তর্কের যুক্তি দেয় না। দেয় মুখে বলার মতো একটা বাক্য।"
          },
          {
            "en": "Fear of this kind is not meant to leave a person frozen. The narration from al-Mughira, though not about this verse, shows the man who was told to say these words meeting forgiveness with longer nights of prayer and with thankfulness. The verse asks for the same pairing in a reader's life: a clear sense of what disobedience would cost, held alongside steady worship kept sincere for Allah alone. Whoever says, I fear, if I disobey my Lord, and then guards the very thing the verse names, has heard the sentence as it was given.",
            "bn": "এ ধরনের ভয় মানুষকে অসাড় করে রাখার জন্য নয়। মুগীরা (রাঃ)-এর বর্ণনাটি এ আয়াত নিয়ে নয়, তবু তাতে দেখা যায়, যাঁকে এ কথা বলতে বলা হয়েছিল তিনি ক্ষমার জবাব দিয়েছেন আরও দীর্ঘ রাতের নামায আর কৃতজ্ঞতা দিয়ে। পাঠকের জীবনেও আয়াত এই জোড়টাই চায়। নাফরমানির মূল্য কত, তার স্পষ্ট বোধ, আর তার পাশাপাশি কেবল আল্লাহর জন্য খাঁটি রাখা নিয়মিত ইবাদত। যে বলে 'আমি যদি রবের নাফরমানি করি, তবে ভয় করি', তারপর আয়াত যে জিনিসের কথা বলেছে ঠিক সেটাই আগলে রাখে, সে বাক্যটা শুনেছে যেভাবে তা দেওয়া হয়েছিল।"
          }
        ]
      }
    ]
  },
  "39:15": {
    "sections": [
      {
        "h": {
          "en": "From My Worship to Yours",
          "bn": "আমার ইবাদত, তোমাদের ইবাদত"
        },
        "p": [
          {
            "en": "Fa'budu ma shi'tum min dunih: so worship what you will besides Him. The verse opens on the letter fa, so, and leans on the sentence before it. In 39:14 the Prophet ﷺ was told to say, Allah alone do I worship, sincere to Him in my religion. As-Sa'di quotes the two clauses as one passage, and al-Muyassar paraphrases them as one movement: say, O Messenger, I worship Allah alone, with no partner, making my worship and obedience sincere for Him; so you, O polytheists, worship what you will besides Allah.",
            "bn": "ফা'বুদূ মা শি'তুম মিন দূনিহ: অতএব তাঁকে ছাড়া তোমরা যার ইচ্ছা ইবাদত করো। আয়াতের শুরু ফা অক্ষর দিয়ে, যার অর্থ 'অতএব'। ফলে বাক্যটি ভর দিয়ে আছে আগের আয়াতের উপর। ৩৯:১৪ আয়াতে নবী ﷺ-কে বলতে বলা হয়েছিল: আমি একমাত্র আল্লাহরই ইবাদত করি, আমার দ্বীনকে তাঁর জন্য খাঁটি রেখে। সা'দী দুটি বাক্যকে একটি অংশ হিসেবে উদ্ধৃত করেন। মুয়াসসারও দুটিকে এক টানে ব্যাখ্যা করে: হে রাসূল, বলুন, আমি এক আল্লাহর ইবাদত করি, যাঁর কোনো শরিক নেই, আমার ইবাদত ও আনুগত্য তাঁর জন্যই খাঁটি। অতএব হে মুশরিকরা, তোমরা আল্লাহকে ছাড়া যার ইচ্ছা ইবাদত করো।"
          },
          {
            "en": "In nineteen Arabic words the verse moves in three steps. It turns to the listeners with fa'budu; it tells the Prophet ﷺ, with a fresh qul, say, who the losers are; and it closes with ala, unquestionably, on a verdict about that loss. One root, kh-s-r, to lose, runs through the last two steps: al-khasirin, the losers; khasiru, they lost; al-khusran, the loss. Three forms of a single word in so short a verse hold the reader on one subject. The imperative comes first, and then its price is named.",
            "bn": "আরবিতে উনিশ শব্দের আয়াতটি তিনটি ধাপে এগোয়। প্রথমে শ্রোতাদের দিকে ফিরে বলে, ফা'বুদূ। তারপর নতুন করে কুল, বলুন, দিয়ে নবী ﷺ-কে জানাতে বলে ক্ষতিগ্রস্ত কারা। শেষে আলা, জেনে রাখো, দিয়ে সেই ক্ষতির উপর রায় দেয়। শেষ দুই ধাপ জুড়ে আছে একটিই ধাতু, খ-স-র, যার অর্থ হারানো: আল-খাসিরীন, ক্ষতিগ্রস্তরা; খাসিরূ, তারা হারাল; আল-খুসরান, ক্ষতি। এত ছোট আয়াতে একই শব্দের তিন রূপ পাঠককে একটি বিষয়েই আটকে রাখে। আদেশটা আসে আগে, তার দাম জানানো হয় পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Command That Warns",
          "bn": "যে আদেশে লুকানো হুঁশিয়ারি"
        },
        "p": [
          {
            "en": "On its face, fa'budu is an imperative: worship. None of the commentators who discuss the clause reads it as permission. Al-Qurtubi calls it amru tahdidin wa wa'idin wa tawbikh, a command of threat, warning and rebuke, and sets it beside the words i'malu ma shi'tum, do what you will. Al-Baghawi names two of the same three, rebuke and threat, and gives the place of the parallel: Fussilat, 41:40. In both verses the listener is told to go on as he likes, and the telling is itself the warning.",
            "bn": "বাহ্যত ফা'বুদূ একটি আদেশ: ইবাদত করো। কিন্তু যেসব মুফাসসির বাক্যাংশটি নিয়ে কথা বলেন, তাঁদের কেউই একে অনুমতি হিসেবে পড়েন না। কুরতুবী একে বলেন আমরু তাহদীদিন ওয়া ওয়া'ঈদিন ওয়া তাওবীখ: হুমকি, সতর্কবাণী আর তিরস্কারের আদেশ। পাশে রাখেন ই'মালূ মা শি'তুম, যা ইচ্ছা করো, কথাটি। বাগাভী এই তিনটির দুটি উল্লেখ করেন, তিরস্কার আর হুমকি, আর জানিয়ে দেন মিলটা কোথায়: সূরা ফুসসিলাত, ৪১:৪০। দুই জায়গাতেই শ্রোতাকে বলা হয় নিজের মতো চলতে থাকো, আর এই বলাটাই সতর্কবাণী।"
          },
          {
            "en": "Al-Muyassar names what the listeners might worship, idols, images and other things Allah created, and then continues the words given to the Prophet ﷺ: fa-la yadurruni dhalika shay'a, that harms me not at all. Only then does it give the verdict: this is a threat and a warning to whoever worships other than Allah and associates another with Him. Ibn Kathir's abridged English, already read at 39:13, calls the clause a threat and a disowning. The surah uses the same form again at 39:39.",
            "bn": "মুয়াসসার জানিয়ে দেয় শ্রোতারা কিসের ইবাদত করতে পারে: মূর্তি, প্রতিমা আর আল্লাহর সৃষ্টি অন্য নানা কিছু। তারপর নবী ﷺ-এর মুখের কথাই এগিয়ে নেয়: ফালা ইয়াদুররুনী যালিকা শাই'আ, এতে আমার কোনো ক্ষতি হয় না। এরপরই রায়: যে আল্লাহ ছাড়া অন্যের ইবাদত করে আর তাঁর সঙ্গে অন্যকে শরিক করে, এটা তার জন্য হুমকি ও সতর্কবাণী। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর, যা ৩৯:১৩ আয়াতে আগেই এসেছে, একে বলে হুমকি এবং তাদের থেকে সম্পর্কচ্ছেদ। ৩৯:৩৯ আয়াতে সূরাটি আবার একই ধরনের কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Beside Surat al-Kafirun",
          "bn": "সূরা কাফিরূনের পাশে রেখে"
        },
        "p": [
          {
            "en": "As-Sa'di adds no gloss of his own to this clause. Instead he sets a whole surah beside it, quoting Surat al-Kafirun from its first verse to its last, from say, O disbelievers, to for you is your religion, and for me is mine (109:1 to 109:6). In both passages the Prophet ﷺ is told to speak, and in both he names his own worship and theirs as two separate things, neither blended into the other.",
            "bn": "এই বাক্যাংশে সা'দী নিজের কোনো ব্যাখ্যা যোগ করেন না। তার বদলে পাশে রাখেন একটি পুরো সূরা। সূরা কাফিরূন তিনি উদ্ধৃত করেন প্রথম আয়াত থেকে শেষ আয়াত পর্যন্ত, 'বলুন, হে কাফিররা' থেকে 'তোমাদের দ্বীন তোমাদের, আমার দ্বীন আমার' পর্যন্ত (১০৯:১ থেকে ১০৯:৬)। দুই জায়গাতেই নবী ﷺ-কে বলতে বলা হয়েছে। আর দুই জায়গাতেই তিনি নিজের ইবাদত আর তাদের ইবাদতকে আলাদা দুটি জিনিস হিসেবে নাম ধরে বলেন, একটিকে অন্যটির সঙ্গে মেশান না।"
          },
          {
            "en": "Al-Qurtubi records one more view in a single line, opened with wa qila, it has been said: that the clause is mansukha bi-ayat as-sayf, abrogated by the verse of the sword. He names no one who held it and gives no argument for or against it, and none of the other commentaries fetched here raises abrogation for this verse. It is a different view from the one al-Qurtubi gives at 39:13, which links that verse to 48:2. This article records the view as an unnamed one, does not settle it, and draws no rule from it for anyone today.",
            "bn": "কুরতুবী আরেকটি মত এক লাইনে উল্লেখ করেন, শুরু করেন ওয়া কীলা, বলা হয়েছে, দিয়ে: বাক্যাংশটি মানসুখা বি-আয়াতিস সাইফ, অর্থাৎ তরবারির আয়াত দ্বারা রহিত। মতটি কার, তিনি বলেন না। পক্ষে বা বিপক্ষে কোনো যুক্তিও দেন না। এখানে আনা অন্য কোনো তাফসীর এ আয়াতে রহিত হওয়ার প্রসঙ্গ তোলেই না। ৩৯:১৩ আয়াতে কুরতুবী যে মত আনেন, যা সে আয়াতকে ৪৮:২-এর সঙ্গে যুক্ত করে, এটি তা থেকে আলাদা। এ লেখা মতটিকে নামহীন একটি মত হিসেবেই রেখে দিচ্ছে, এর মীমাংসা করছে না, আর আজকের কারও জন্য এ থেকে কোনো বিধান টানছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Losers in Every Sense",
          "bn": "সব অর্থেই ক্ষতিগ্রস্ত"
        },
        "p": [
          {
            "en": "Qul inna l-khasirin: say, the losers are those... Three commentators each add a word of emphasis. Ibn Kathir glosses it innama al-khasiruna kulla l-khusran: the losers, with loss in full, are only these. Al-Muyassar inserts haqqan, truly, and as-Sa'di haqiqatan, in reality. A reader may draw the contrast that the glosses leave unspoken. The losses counted every day, a failed trade, a lost position, a plan that came to nothing, are not the loss this verse names.",
            "bn": "কুল ইন্নাল খাসিরীন: বলুন, ক্ষতিগ্রস্ত তো তারাই... তিনজন মুফাসসির জোর দেওয়ার জন্য একটি করে শব্দ জুড়ে দেন। ইবন কাসীরের ব্যাখ্যা: ইন্নামাল খাসিরূনা কুল্লাল খুসরান, পূর্ণ অর্থে ক্ষতিগ্রস্ত কেবল এরাই। মুয়াসসার যোগ করে হাক্কান, সত্যিই; সা'দী যোগ করেন হাকীকাতান, বাস্তবে। এই ব্যাখ্যাগুলো যে তুলনাটা মুখে বলে না, পাঠক নিজেই তা টেনে নিতে পারেন। প্রতিদিন যেসব ক্ষতির হিসাব রাখা হয়, ব্যবসায় লোকসান, পদ হারানো, ভেস্তে যাওয়া পরিকল্পনা, এ আয়াত যে ক্ষতির কথা বলে তা ওগুলো নয়।"
          },
          {
            "en": "At-Tabari uses a stronger word. Say to them, O Muhammad, he paraphrases: al-halikin, those who perish, are the ones who ghabanu anfusahum, who cheated their own selves. In his wording the one who cheats and the one who is cheated are the same person. The same sentence, almost word for word, comes again in 42:45, where the believers say it on the Day itself. Here the Prophet ﷺ is told to say it to the people in front of him: at-Tabari's lahum, to them.",
            "bn": "তাবারী আরও কঠিন শব্দ বেছে নেন। তাঁর ব্যাখ্যায়: হে মুহাম্মাদ, তাদের বলুন, আল-হালিকীন, ধ্বংসপ্রাপ্তরা হলো তারা, যারা গাবানূ আনফুসাহুম, নিজেরাই নিজেদের ঠকিয়েছে। তাঁর ভাষায় যে ঠকায় আর যে ঠকে, দুজন একই মানুষ। প্রায় হুবহু একই বাক্য আবার এসেছে ৪২:৪৫ আয়াতে, সেখানে কিয়ামতের দিন কথাটি বলবে মু'মিনরা। আর এখানে নবী ﷺ-কে বলা হয়েছে সামনের মানুষদের তা শুনিয়ে দিতে, তাবারীর ভাষায় লাহুম, তাদের।"
          }
        ]
      },
      {
        "h": {
          "en": "Dead While They Live",
          "bn": "জীবিত থেকেও মৃত"
        },
        "p": [
          {
            "en": "What does it mean to lose oneself? As-Sa'di answers with two clauses. They lost themselves, he says, haythu haramuha th-thawab, in that they denied their own selves the reward, wa-stahaqqat bi-sababihim wakhima l-'iqab, and because of them those selves came to deserve a grievous punishment. In his phrasing the person and the self part ways. The person withholds and is the cause; the self goes without the reward and bears the punishment.",
            "bn": "নিজেকে হারানো মানে কী? সা'দী উত্তর দেন দুটি বাক্যাংশে। তারা নিজেদের হারিয়েছে, তিনি বলেন, হাইসু হারামূহাস সাওয়াব, কারণ তারা নিজেদের সত্তাকে সওয়াব থেকে বঞ্চিত করেছে; ওয়াসতাহাক্কাত বি-সাবাবিহিম ওয়াখীমাল ইকাব, আর তাদেরই কারণে সেই সত্তা কঠিন শাস্তির উপযুক্ত হয়েছে। তাঁর বাক্যে মানুষ আর তার সত্তা আলাদা হয়ে যায়। মানুষটি বঞ্চিত করে, কারণও সে। আর সত্তাটি সওয়াব পায় না, শাস্তি বয়ে বেড়ায়।"
          },
          {
            "en": "At-Tabari relays two earlier readings. Ibn Zayd, in a report that reaches at-Tabari through Yunus and Ibn Wahb, said: these are the people of the Fire; they lost themselves fi d-dunya, in this world, and they lost their families. The verse names the loss on the Day of Resurrection; on Ibn Zayd's wording it was incurred here. Mujahid's report reaches at-Tabari through a chain he opens with huddithtu, I was told, without naming his informant. In it Mujahid says they lose themselves and perish in the Fire, fa-yamutuna wa hum ahya', and they die while they are alive.",
            "bn": "তাবারী পূর্ববর্তীদের দুটি ব্যাখ্যা আনেন। ইউনুস ও ইবন ওয়াহবের সূত্রে ইবন যায়দ বলেন: এরা জাহান্নামের অধিবাসী। তারা নিজেদের হারিয়েছে ফিদ-দুনইয়া, এই দুনিয়াতেই, আর হারিয়েছে নিজেদের পরিবার। আয়াত ক্ষতির নাম নেয় কিয়ামতের দিনের সঙ্গে, অথচ ইবন যায়দের কথায় ক্ষতিটা ঘটেছে এখানেই। মুজাহিদের বর্ণনা তাবারীর কাছে পৌঁছেছে এমন সূত্রে, যা তিনি শুরু করেন হুদ্দিসতু, আমাকে জানানো হয়েছে, বলে। কে জানিয়েছেন, তার নাম দেন না। সেখানে মুজাহিদ বলেন, তারা নিজেদের হারায়, জাহান্নামে ধ্বংস হয়, ফা-ইয়ামূতূনা ওয়া হুম আহইয়া, জীবিত থেকেও মরে যায়।"
          },
          {
            "en": "A third report, from Ibn 'Abbas (RA) through a chain at-Tabari gives in full, names who is meant: they are the disbelievers whom Allah created for the Fire and created the Fire for them; the world passed away from them, and the Garden was made forbidden to them. The report closes with Allah's words khasira d-dunya wa-l-akhira, he has lost this world and the next, from 22:11. At-Tabari places all three reports under his remark that the people of interpretation said something like his own reading, and he does not weigh one against another.",
            "bn": "তৃতীয় বর্ণনাটি ইবন আব্বাস (রাঃ)-এর, তাবারী এর পুরো সনদ উল্লেখ করেন। এতে বলা হয়েছে এরা কারা: এরা সেই কাফির, যাদের আল্লাহ জাহান্নামের জন্য সৃষ্টি করেছেন আর জাহান্নাম সৃষ্টি করেছেন তাদের জন্য; দুনিয়া তাদের হাত থেকে চলে গেছে, আর জান্নাত তাদের জন্য হারাম করা হয়েছে। বর্ণনাটি শেষ হয় আল্লাহর বাণী দিয়ে: খাসিরাদ দুনইয়া ওয়াল আখিরাহ, সে দুনিয়া ও আখিরাত দুটোই হারাল (২২:১১)। তিনটি বর্ণনাই তাবারী রাখেন তাঁর এই মন্তব্যের নিচে যে মুফাসসিররা তাঁর ব্যাখ্যার কাছাকাছি কথাই বলেছেন। একটিকে অন্যটির উপর প্রাধান্য দেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Family Waiting There",
          "bn": "সেখানে কোনো আপনজন নেই"
        },
        "p": [
          {
            "en": "Then the families. At-Tabari's own paraphrase is concrete: their families perished along with their own selves through Allah's punishment, so that when they entered the Fire they had no family there, though in this world they had had families. Ibn Zayd says much the same in his own words: they found no family in the Fire, though they had a family in the world. Mujahid's report puts it as an absence: they lose their families, so that there is no family for them to go back to. On these readings the loss is that those who were theirs are not theirs there.",
            "bn": "এবার পরিবারের প্রসঙ্গ। তাবারীর নিজের ব্যাখ্যা খুব স্পষ্ট: আল্লাহর শাস্তিতে তাদের নিজেদের সঙ্গে তাদের পরিবারও ধ্বংস হয়েছে। ফলে জাহান্নামে ঢোকার পর সেখানে তাদের কোনো পরিবার থাকে না, অথচ দুনিয়ায় তাদের পরিবার ছিল। ইবন যায়দ নিজের ভাষায় প্রায় একই কথা বলেন: জাহান্নামে তারা কোনো পরিবার পায়নি, যদিও দুনিয়ায় তাদের পরিবার ছিল। মুজাহিদের বর্ণনায় বিষয়টা এসেছে শূন্যতা হিসেবে: তারা পরিবার হারায়, ফিরে যাওয়ার মতো কোনো আপনজন তাদের থাকে না। এসব ব্যাখ্যায় ক্ষতিটা এই যে, যারা এখানে তাদের ছিল, সেখানে তারা আর তাদের নয়।"
          },
          {
            "en": "Al-Baghawi defines the word itself: ahlihim means azwajuhum wa khadamuhum, their spouses and their servants. Al-Muyassar places the cause of the loss in this world. They lost themselves and their families, it says, wa dhalika bi-ighwa'ihim fi d-dunya wa idlalihim 'ani l-iman: and that is through misleading in the world and leading away from faith. The Arabic of the clause can be read two ways, with the losers as those who misled their families, or as those who were themselves misled, and al-Muyassar does not say which it means.",
            "bn": "বাগাভী শব্দটির সংজ্ঞাই দেন: আহলিহিম মানে আযওয়াজুহুম ওয়া খাদামুহুম, তাদের জীবনসঙ্গী আর তাদের খাদেমরা। মুয়াসসার ক্ষতির কারণ খুঁজে পায় এই দুনিয়াতেই। তারা নিজেদের ও পরিবারকে হারিয়েছে, আর তা হয়েছে বি-ইগওয়াইহিম ফিদ-দুনইয়া ওয়া ইদলালিহিম আনিল ঈমান: দুনিয়ায় বিপথে নেওয়া আর ঈমান থেকে দূরে সরানোর মধ্য দিয়ে। আরবি বাক্যাংশটি দুইভাবে পড়া যায়। হয়তো ক্ষতিগ্রস্তরাই তাদের পরিবারকে বিপথে নিয়েছে, অথবা তারা নিজেরাই বিপথে গেছে। মুয়াসসার কোনটি বোঝাচ্ছে, তা বলে না।"
          },
          {
            "en": "Al-Baghawi also relays, with wa qila, a reading that divides the verse in two: the self is lost by entering the Fire, and the family by being parted from it. That reading of separation, which Ibn Kathir and as-Sa'di both give, has been set out at 42:45 and 39:16 and is not retold here. As-Sa'di's note on this verse adds to it only that grief presses hard on them and the loss grows great.",
            "bn": "বাগাভী ওয়া কীলা দিয়ে আরেকটি ব্যাখ্যাও আনেন, যা আয়াতকে দুই ভাগে ভাগ করে: জাহান্নামে ঢোকার মধ্য দিয়ে নিজেকে হারানো, আর পরিবার থেকে বিচ্ছিন্ন হওয়ার মধ্য দিয়ে পরিবারকে হারানো। বিচ্ছেদের এ ব্যাখ্যা ইবন কাসীর ও সা'দী দুজনেই দেন। ৪২:৪৫ ও ৩৯:১৬ আয়াতে তা বিস্তারিত এসেছে, তাই এখানে আর বলা হচ্ছে না। এ আয়াতে সা'দী তার সঙ্গে শুধু এটুকু যোগ করেন যে, তাদের দুঃখ তীব্র হয়ে ওঠে আর ক্ষতি বিশাল হয়ে দাঁড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Household Kept in the Garden",
          "bn": "জান্নাতে রাখা এক সংসার"
        },
        "p": [
          {
            "en": "Another line of reading looks past the family of this world to one prepared in the next. Al-Qurtubi relays from Ibn 'Abbas, through Maymun ibn Mihran, a report on a wife created in the Garden for everyone, which the one who enters the Fire loses along with himself. He relays a second report from Ibn 'Abbas, which al-Baghawi gives at greater length, on a dwelling and a family in the Garden set aside for every person: kept by the one who obeys Allah, and passed to someone who obeyed when its owner disobeys and enters the Fire.",
            "bn": "আরেক ধারার ব্যাখ্যা দুনিয়ার পরিবার ছাড়িয়ে তাকায় আখিরাতে প্রস্তুত রাখা পরিবারের দিকে। কুরতুবী মায়মূন ইবন মিহরানের সূত্রে ইবন আব্বাস (রাঃ) থেকে একটি বর্ণনা আনেন। বিষয়: জান্নাতে প্রত্যেকের জন্য সৃষ্টি করা এক স্ত্রী, যাকে জাহান্নামে প্রবেশকারী নিজের সঙ্গে সঙ্গে হারায়। ইবন আব্বাস থেকে তিনি দ্বিতীয় একটি বর্ণনাও আনেন, যা বাগাভী আরও বিস্তারিত দেন। বিষয়: জান্নাতে প্রত্যেকের জন্য রাখা এক বাসস্থান ও পরিবার। আল্লাহর আনুগত্যকারী তা পায়, আর মালিক নাফরমানি করে জাহান্নামে গেলে তা চলে যায় অন্য এক আনুগত্যকারীর কাছে।"
          },
          {
            "en": "Neither commentator names a collection for these reports or gives a grading, so they are mentioned here as what al-Qurtubi and al-Baghawi relay, and nothing is built on them. Al-Qurtubi ties the second report to the words ula'ika humu l-warithun, those are the inheritors, from 23:10. No commentary fetched for this verse attaches a hadith to it. Neither reconciles them with the earlier readings. In one, a family known in this world is missing in the Fire; in the other, a family prepared in the Garden is never reached. This article leaves them side by side.",
            "bn": "এই বর্ণনাগুলোর জন্য দুজনের কেউই কোনো হাদীসগ্রন্থের নাম বা মান উল্লেখ করেননি। তাই এগুলো এখানে কুরতুবী ও বাগাভীর বর্ণনা হিসেবেই উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হচ্ছে না। দ্বিতীয় বর্ণনাটিকে কুরতুবী যুক্ত করেন উলাইকা হুমুল ওয়ারিসূন, তারাই উত্তরাধিকারী, কথাটির সঙ্গে (২৩:১০)। এ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি। আগের ব্যাখ্যাগুলোর সঙ্গে এগুলোর মিল দুজনের কেউই ঘটান না। একটি ব্যাখ্যায় দুনিয়ার চেনা পরিবার জাহান্নামে অনুপস্থিত; অন্যটিতে জান্নাতে প্রস্তুত পরিবারের কাছে আর পৌঁছানো হয় না। এ লেখা দুটিকে পাশাপাশিই রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Loss With No Profit After",
          "bn": "যে ক্ষতির পরে লাভ নেই"
        },
        "p": [
          {
            "en": "Ala dhalika huwa l-khusranu l-mubin: unquestionably, that is the manifest loss. At-Tabari names whose loss it is, these polytheists' loss of themselves and their families on the Day of Resurrection, and calls it their halak, their perishing. Then he explains mubin: it is the perishing that makes plain, to whoever sees it and knows it, that it is loss. Ibn Kathir glosses it with three words, al-bayyin az-zahir al-wadih, plain, apparent and clear, and al-Muyassar uses two of the same three.",
            "bn": "আলা যালিকা হুওয়াল খুসরানুল মুবীন: জেনে রাখো, এটাই স্পষ্ট ক্ষতি। তাবারী বলে দেন ক্ষতিটা কার: এই মুশরিকরা কিয়ামতের দিন নিজেদের ও পরিবারকে হারাবে, আর তিনি একে বলেন তাদের হালাক, ধ্বংস। তারপর মুবীন শব্দের ব্যাখ্যা দেন: এটা এমন ধ্বংস, যে তা চোখে দেখে ও জানে, তার কাছে পরিষ্কার হয়ে যায় যে এটাই ক্ষতি। ইবন কাসীর শব্দটির ব্যাখ্যায় তিনটি শব্দ আনেন: আল-বাইয়িন, আয-যাহির, আল-ওয়াদিহ, অর্থাৎ পরিষ্কার, প্রকাশ্য, সুস্পষ্ট। মুয়াসসার ব্যবহার করে এই তিনটির দুটি।"
          },
          {
            "en": "As-Sa'di measures it against every other loss. It is the loss alladhi laysa mithlahu khusran, like which there is no loss; it is a loss that continues, la ribha ba'dah, with no profit after it, bal wa la salama, and not even safety. His words come from the language of trade. A trader who loses can still hope to make it back, or at least to lose nothing more; this loss, as he describes it, leaves neither hope. The next verse, 39:16, shows that loss from inside.",
            "bn": "সা'দী একে অন্য সব ক্ষতির সঙ্গে মেপে দেখেন। এটা সেই ক্ষতি, আল্লাযী লাইসা মিসলাহু খুসরান, যার মতো আর কোনো ক্ষতি নেই। এ ক্ষতি চলতেই থাকে, লা রিবহা বা'দাহ, এর পরে কোনো লাভ নেই, বাল ওয়া লা সালামাহ, এমনকি নিরাপদে বেঁচে যাওয়াও নেই। তাঁর শব্দগুলো ব্যবসার ভাষা থেকে নেওয়া। লোকসান খাওয়া ব্যবসায়ী আশা করতে পারে আবার পুষিয়ে নেবে, অন্তত আর কিছু হারাবে না। তাঁর বর্ণনায় এ ক্ষতিতে দুই আশার কোনোটিই থাকে না। পরের আয়াত, ৩৯:১৬, দেখায় ভেতর থেকে এ ক্ষতি দেখতে কেমন।"
          }
        ]
      },
      {
        "h": {
          "en": "Named on That Day Alone",
          "bn": "নাম ঠিক হবে সেদিনই"
        },
        "p": [
          {
            "en": "This must be said plainly. The verse was addressed to the polytheists who heard the Prophet ﷺ, and al-Muyassar and at-Tabari both name them so. It describes the losers as the text describes them, by what the Day of Resurrection will show. It licenses nothing against any living person or community. No reader may place a relative, a neighbour or a whole people among those who lost themselves and their families. The verse names the losers by the Day's outcome, not by any reader's verdict on the living, and that outcome belongs to Allah.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বলা হয়েছিল সেই মুশরিকদের উদ্দেশে, যারা নবী ﷺ-এর কথা শুনছিল। মুয়াসসার ও তাবারী দুজনেই তাদের এ নামেই চিহ্নিত করেন। আয়াত ক্ষতিগ্রস্তদের যেভাবে বর্ণনা করে, এখানে সেভাবেই বলা হলো: কিয়ামতের দিন যা প্রকাশ পাবে তা দিয়ে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কোনো আত্মীয়, প্রতিবেশী বা পুরো কোনো জাতিকে নিজেদের ও পরিবার হারানো লোকদের দলে ফেলার অধিকার কোনো পাঠকের নেই। আয়াত ক্ষতিগ্রস্তদের চেনায় সেদিনের পরিণতি দিয়ে, জীবিতদের সম্পর্কে কোনো পাঠকের রায় দিয়ে নয়। সে পরিণতির মালিক আল্লাহ।"
          },
          {
            "en": "What the verse leaves its reader is a measure. The imperative at its start is a warning given before the Day, while the listener can still choose again, and two verses later 39:17 gives good tidings to those who avoid false gods and turn back to Allah. The measure can be applied only to oneself. Whatever a person is spending himself on, and wherever he is leading the people of his house, the question the verse leaves is where he and they will stand when the plain loss is shown.",
            "bn": "আয়াতটি পাঠকের হাতে তুলে দেয় একটি মাপকাঠি। শুরুর আদেশটি আসলে সেদিনের আগেই দেওয়া সতর্কবাণী, যখন শ্রোতা এখনো নতুন করে বেছে নিতে পারে। দুই আয়াত পরে ৩৯:১৭ সুসংবাদ দেয় তাদের, যারা তাগূত থেকে দূরে থাকে আর আল্লাহর দিকে ফিরে আসে। এ মাপকাঠি শুধু নিজের উপরই চালানো যায়। মানুষ নিজেকে যাতেই খরচ করুক, ঘরের মানুষদের যেদিকেই নিয়ে যাক, আয়াতের রেখে যাওয়া প্রশ্ন একটাই: স্পষ্ট ক্ষতি যেদিন সামনে আসবে, সে আর তার পরিবার সেদিন কোথায় দাঁড়াবে?"
          }
        ]
      }
    ]
  },
  "39:16": {
    "sections": [
      {
        "h": {
          "en": "Inside the Manifest Loss",
          "bn": "স্পষ্ট ক্ষতির ভেতরের ছবি"
        },
        "p": [
          {
            "en": "Verse 39:15 ended on a verdict: the losers are those who lose themselves and their families on the Day of Resurrection, and that is the manifest loss. Verse 39:16 does not change the subject. It shows what that loss looks like from the inside. Ibn Kathir opens his comment with a single clause: then He describes their state in the Fire. At-Tabari reads the whole verse as spoken about these losers on the Day of Resurrection, in Jahannam, and al-Muyassar begins its gloss the same way: those losers will have, on that Day and in that place, what the verse goes on to name.",
            "bn": "৩৯:১৫ আয়াত শেষ হয়েছিল এক রায় দিয়ে: ক্ষতিগ্রস্ত তারাই, যারা কিয়ামতের দিন নিজেদের আর নিজেদের পরিবারকে হারিয়ে ফেলে। এটাই স্পষ্ট ক্ষতি। ৩৯:১৬ আয়াত প্রসঙ্গ বদলায় না। সেই ক্ষতির ভেতরটা কেমন, এবার তা দেখায়। ইবন কাসীর তাঁর ব্যাখ্যা শুরু করেন ছোট্ট এক বাক্যে: এরপর আল্লাহ জাহান্নামে তাদের অবস্থার বর্ণনা দিলেন। তাবারীর পাঠে গোটা আয়াতটাই কিয়ামতের দিন জাহান্নামে থাকা এই ক্ষতিগ্রস্তদের নিয়ে। মুয়াসসারও শুরু করে একইভাবে: ওই ক্ষতিগ্রস্তদের জন্য সেদিন সেখানে থাকবে আয়াতে যা বলা হচ্ছে।"
          },
          {
            "en": "The abridged English Ibn Kathir treats 39:13 to 39:16 as one passage, and that framing matters. It explains the loss of families in 39:15 as separation: they will never meet again or feel happiness again, whether the families went to Paradise while they went to Hell, or all of them went to Hell. The passage opens with the fear the Prophet ﷺ was told to voice in 39:13, I fear, if I disobey my Lord, the punishment of a tremendous Day. Ibn Kathir calls it a conditional sentence and draws the inference: if it applies to the Prophet, it applies even more so to others.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৩৯:১৩ থেকে ৩৯:১৬ পর্যন্ত আয়াতগুলোকে একটি অংশ ধরে আলোচনা করে, আর এই কাঠামোটা গুরুত্বপূর্ণ। ৩৯:১৫ আয়াতে পরিবার হারানোর মানে সেখানে বিচ্ছেদ। তারা আর কখনো মিলিত হবে না, কখনো আনন্দ পাবে না। পরিবার জান্নাতে গিয়ে তারা জাহান্নামে গেলেও, কিংবা সবাই জাহান্নামে গেলেও। অংশটির শুরু ৩৯:১৩ আয়াতের সেই ভয় দিয়ে, যা নবী ﷺ-কে মুখে বলতে আদেশ করা হয়েছিল: আমি যদি আমার রবের নাফরমানি করি, তবে এক মহাদিবসের শাস্তির ভয় করি। ইবন কাসীর একে শর্তযুক্ত বাক্য বলেন এবং সিদ্ধান্ত টানেন: নবীর বেলায় কথাটা খাটলে অন্যদের বেলায় তো আরও বেশি খাটে।"
          }
        ]
      },
      {
        "h": {
          "en": "Shelter Made of Fire",
          "bn": "আগুনে গড়া ছাউনি"
        },
        "p": [
          {
            "en": "Lahum min fawqihim zulalun min al-nar: they will have, above them, canopies of fire. The commentators reach for different pictures to render the word. At-Tabari says they will have the shape of canopies built out of fire, ka-hay'at al-zulal al-mabniyya. Al-Muyassar keeps his phrase and names the substance: pieces of punishment from the Fire, shaped like built canopies. As-Sa'di keeps the pieces of punishment and changes the image to a vast cloud. Al-Baghawi gives the fullest description: layers of pavilions made of fire and of its smoke.",
            "bn": "লাহুম মিন ফাওকিহিম যুলালুম মিনান নার: তাদের মাথার উপরে থাকবে আগুনের ছাউনি। শব্দটা বোঝাতে তাফসীরকারেরা ভিন্ন ভিন্ন ছবি বেছে নেন। তাবারী বলেন, এগুলো হবে আগুন দিয়ে বানানো ছাউনির মতো। মুয়াসসার তাঁর কথাটাই রাখে, সঙ্গে জানিয়ে দেয় ছাউনি কিসের: আগুনের শাস্তির টুকরো, দেখতে গড়ে তোলা ছাউনির মতো। সা'দীও শাস্তির টুকরোর কথা বলেন, তবে ছবিটা বদলে দেন বিশাল মেঘে। সবচেয়ে পূর্ণ বর্ণনা বাগাভীর: আগুন আর তার ধোঁয়ায় তৈরি তাঁবুর স্তরের পর স্তর।"
          },
          {
            "en": "Each picture keeps one side of the word. A built canopy is a solid roof. A cloud is something that spreads overhead and shuts out the sky. A pavilion is a tent raised over the people inside it. What the pictures share is that the covering is made of the very thing a covering is meant to keep off. In this world a person steps under an awning to get out of the heat. In the verse the awning is the heat itself, and there is nowhere further in to step.",
            "bn": "প্রতিটি ছবি শব্দটার একেকটা দিক ধরে রাখে। গড়ে তোলা ছাউনি মানে শক্ত ছাদ। মেঘ মাথার উপর ছড়িয়ে আকাশ ঢেকে দেয়। তাঁবু খাটানো হয় ভেতরের মানুষের উপর। সব ছবিতে মিল একটাই: যা থেকে বাঁচাতে আড়াল থাকে, আড়ালটাই সেই জিনিসে তৈরি। দুনিয়ায় মানুষ রোদের তাপ থেকে বাঁচতে চালার নিচে গিয়ে দাঁড়ায়। আয়াতে চালাটাই আগুন, আর তার চেয়ে ভেতরে সরে যাওয়ার কোনো জায়গা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Canopy Beneath the Feet",
          "bn": "পায়ের নিচেও ছাউনি"
        },
        "p": [
          {
            "en": "Then the verse says something stranger: wa min tahtihim zulal, and below them, canopies. A canopy belongs overhead, so how can what lies underneath carry the same name? Al-Qurtubi meets the question directly. What is beneath them was called zulal, he says, because it shades those who are beneath them. Al-Baghawi says the same in nearly the same words: the lower part was named zulal because it is a canopy for whoever is under them.",
            "bn": "এরপর আয়াত আরও অদ্ভুত একটা কথা বলে: ওয়া মিন তাহতিহিম যুলাল, আর তাদের নিচেও ছাউনি। ছাউনি তো থাকে মাথার উপরে। তাহলে নিচে যা আছে, তার নাম ছাউনি হয় কী করে? কুরতুবী প্রশ্নটার সরাসরি জবাব দেন। তাদের নিচে যা আছে তাকে যুলাল বলা হয়েছে, কারণ সেটা তাদের নিচের লোকদের উপর ছায়া ফেলে। বাগাভীও প্রায় একই ভাষায় বলেন: নিচের অংশকে যুলাল নাম দেওয়া হয়েছে, কারণ যারা তাদের নিচে আছে, তাদের জন্য সেটাই ছাউনি।"
          },
          {
            "en": "On this reading the Fire is pictured in tiers. The floor of one tier is the roof of the tier below, so a single layer is a bed for the people lying on it and a canopy for the people under it. Al-Baghawi fills in the downward direction: beneath them is a spread and a bedding of fire, continuing until it reaches the very bottom. The word is not being stretched. It is used from the point of view of someone further down, for whom that floor is overhead.",
            "bn": "এ ব্যাখ্যায় জাহান্নামের ছবিটা স্তরে স্তরে সাজানো। এক স্তরের মেঝে তার নিচের স্তরের ছাদ। ফলে একই স্তর উপরে শুয়ে থাকা মানুষের জন্য বিছানা, আর নিচের মানুষের জন্য ছাউনি। বাগাভী নিচের দিকটা আরও খুলে বলেন: তাদের নিচে আগুনের বিছানা আর শয্যা, একেবারে তলদেশ পর্যন্ত। এখানে শব্দের অর্থ টেনে লম্বা করা হচ্ছে না। আরও নিচে যে আছে, তার চোখ দিয়ে দেখা হচ্ছে। তার কাছে ওই মেঝেটাই মাথার উপরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fire Rising From Underneath",
          "bn": "নিচ থেকে উঠে আসা আগুন"
        },
        "p": [
          {
            "en": "At-Tabari explains the same phrase another way, and the difference is worth keeping. On wa min tahtihim zulal he writes that beneath them there is, of the Fire, what rises up over them, until what rises over them from beneath becomes canopies. On his reading the lower covering does not belong to someone else's tier. It is the fire under these same people, climbing until it closes over them. What began underneath ends up overhead, and so earns the name of a canopy.",
            "bn": "তাবারী একই অংশের ব্যাখ্যা দেন অন্যভাবে, আর এই পার্থক্যটা মনে রাখার মতো। ওয়া মিন তাহতিহিম যুলাল প্রসঙ্গে তিনি লেখেন: তাদের নিচে আগুনের এমন অংশ আছে যা উপরে উঠে তাদের ঢেকে ফেলে। শেষে নিচ থেকে উঠে আসা সেই আগুনই হয়ে যায় ছাউনি। তাঁর পাঠে নিচের আড়ালটা অন্য কোনো স্তরের লোকদের নয়। এ সেই একই মানুষদের পায়ের নিচের আগুন, যা উঠতে উঠতে তাদের উপর বন্ধ হয়ে আসে। যা শুরু হয়েছিল নিচে, তা গিয়ে পৌঁছায় মাথার উপরে। তাই তার নাম ছাউনি।"
          },
          {
            "en": "He supports it with 7:41: lahum min jahannama mihadun wa min fawqihim ghawash, theirs is a bed of Hell and over them coverings. At-Tabari glosses the ghawash as coverings that envelop them from what lies beneath them there, in that bed. So for him the bed and the covering are one fire seen from two sides. Al-Qurtubi and al-Baghawi place the lower canopy over other people; at-Tabari places it over the same people, rising from below. Both explanations stand in the sources, and this article does not choose between them.",
            "bn": "নিজের ব্যাখ্যার পক্ষে তিনি আনেন ৭:৪১ আয়াত: লাহুম মিন জাহান্নামা মিহাদুন ওয়া মিন ফাওকিহিম গাওয়াশ, তাদের জন্য জাহান্নামের বিছানা, আর উপরে আচ্ছাদন। তাবারীর ব্যাখ্যায় এই আচ্ছাদন সেই বিছানা থেকেই উঠে এসে তাদের ঢেকে ফেলে। অর্থাৎ তাঁর কাছে বিছানা আর আচ্ছাদন একই আগুন, দুই দিক থেকে দেখা। কুরতুবী ও বাগাভী নিচের ছাউনিটা রাখেন অন্য মানুষদের মাথার উপর। তাবারী রাখেন একই মানুষদের উপর, নিচ থেকে উঠে আসা অবস্থায়। দুটো ব্যাখ্যাই তাফসীরে আছে, এ লেখা কোনোটিকে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Above and Under the Feet",
          "bn": "মাথার উপরে, পায়ের তলায়"
        },
        "p": [
          {
            "en": "Four of the commentators point to the same neighbouring verses. Ibn Kathir sets the verse beside two others. One is 7:41, the bed of Hell beneath and the coverings above. The other is 29:55: on the Day the punishment covers them from above them and from beneath their feet, and it is said, taste what you used to do. Al-Qurtubi cites the same two verses as parallels, al-Baghawi cites 7:41, and at-Tabari, as seen, builds his reading on it.",
            "bn": "চারজন তাফসীরকার একই আয়াতগুলোর দিকে ইঙ্গিত করেন। ইবন কাসীর আয়াতটিকে আরও দুটি আয়াতের পাশে রাখেন। একটি ৭:৪১, নিচে জাহান্নামের বিছানা আর উপরে আচ্ছাদন। অন্যটি ২৯:৫৫: সেদিন শাস্তি তাদের ঢেকে ফেলবে মাথার উপর থেকে আর পায়ের নিচ থেকে, আর বলা হবে, তোমরা যা করতে তার স্বাদ নাও। কুরতুবী সমার্থক আয়াত হিসেবে এ দুটিই উল্লেখ করেন। বাগাভী আনেন ৭:৪১, আর তাবারী তো আগেই দেখা গেল, নিজের ব্যাখ্যাই দাঁড় করান এর উপর।"
          },
          {
            "en": "Read together, the verses name the same two directions, above and below, and 29:55 brings the second one right down to the feet. No side is left open. The surah itself adds a contrast a few verses on, though none of the commentaries fetched for 39:16 draws it. In 39:20 those mindful of their Lord are promised ghuraf, chambers, with chambers built above them and rivers flowing beneath. Layer upon layer appears twice in the passage, once as fire and once as rooms.",
            "bn": "একসঙ্গে পড়লে আয়াতগুলো একই দুই দিকের নাম নেয়, উপর আর নিচ। ২৯:৫৫ নিচের দিকটাকে নামিয়ে আনে একেবারে পায়ের তলায়। কোনো দিক খোলা থাকে না। সূরাটি নিজেই কয়েক আয়াত পরে একটা বৈপরীত্য দেখায়, যদিও ৩৯:১৬ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটিই তা তুলে ধরেনি। ৩৯:২০ আয়াতে রবকে ভয় করা মানুষদের প্রতিশ্রুতি দেওয়া হয়েছে গুরাফের, অর্থাৎ প্রাসাদের। সেগুলোর উপরে আরও প্রাসাদ, নিচ দিয়ে বয়ে চলে নদী। স্তরের উপর স্তর এ অংশে আসে দুবার: একবার আগুন হয়ে, একবার বাসঘর হয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Told So That They Stop",
          "bn": "থামানোর জন্যই এ বর্ণনা"
        },
        "p": [
          {
            "en": "Then the verse explains itself: dhalika yukhawwifu Allahu bihi 'ibadah, that is what Allah frightens His servants with. Ibn Kathir reads it as a statement of purpose. Allah relates the report of this thing, which will come to pass without any doubt, only in order to frighten His servants by it, so that they hold back from what is forbidden and from sins. The description is not offered for its own sake. It is told so that someone listening will stop.",
            "bn": "এরপর আয়াত নিজের উদ্দেশ্য নিজেই বলে দেয়: যালিকা ইউখাওউইফুল্লাহু বিহী 'ইবাদাহ, এ দিয়েই আল্লাহ তাঁর বান্দাদের ভয় দেখান। ইবন কাসীর একে উদ্দেশ্যের ঘোষণা হিসেবে পড়েন। যা নিশ্চিতভাবে ঘটবেই, আল্লাহ তার খবর শোনান কেবল এ জন্য যে এর মাধ্যমে বান্দারা ভয় পাবে, আর হারাম কাজ ও গুনাহ থেকে বিরত থাকবে। বর্ণনাটা বর্ণনার জন্য নয়। শোনানো হয়েছে, যাতে শ্রোতা থেমে যায়।"
          },
          {
            "en": "At-Tabari turns the sentence into direct speech. This that I have told you, O people, of the punishment the losers will have on the Day of Resurrection, is a warning from your Lord to you. He frightens you with it so that you beware of it, avoid disobeying Him, and turn from your disbelief to faith in Him, to affirming His Messenger and to following His command and prohibition, and so be saved from His punishment in the Hereafter. Al-Muyassar puts it in one line: that described punishment is what Allah frightens His servants with, so that they guard against it.",
            "bn": "তাবারী বাক্যটিকে সরাসরি সম্বোধনে রূপ দেন। হে মানুষ, কিয়ামতের দিন ক্ষতিগ্রস্তদের জন্য যে শাস্তির কথা তোমাদের জানালাম, তা তোমাদের রবের পক্ষ থেকে তোমাদের প্রতি সতর্কবাণী। এ দিয়ে তিনি তোমাদের ভয় দেখান, যাতে তোমরা সাবধান হও, তাঁর নাফরমানি এড়িয়ে চলো, কুফর ছেড়ে তাঁর উপর ঈমানের দিকে ফেরো, তাঁর রাসূলকে সত্য বলে মানো, তাঁর আদেশ-নিষেধ মেনে চলো। তাহলেই আখিরাতে তাঁর শাস্তি থেকে বাঁচবে। মুয়াসসার কথাটা বলে একটি বাক্যেই: বর্ণিত ওই শাস্তি দিয়েই আল্লাহ বান্দাদের ভয় দেখান, যাতে তারা তা থেকে সাবধান থাকে।"
          },
          {
            "en": "As-Sa'di supplies the image that stays with the reader. That description, he says, is a whip with which Allah drives His servants towards His mercy: sawtun yasuqu Allahu bihi 'ibadahu ila rahmatih. He made what He prepared for the wretched into a caller summoning His servants to taqwa, and a deterrent from whatever brings on the punishment. The direction of his whip is the point. It does not drive anyone away from mercy. It drives them towards it.",
            "bn": "পাঠকের মনে থেকে যাওয়ার মতো ছবিটা দেন সা'দী। তিনি বলেন, ওই বর্ণনা এক চাবুক, যা দিয়ে আল্লাহ তাঁর বান্দাদের হাঁকিয়ে নিয়ে যান নিজের রহমতের দিকে। হতভাগাদের জন্য যে শাস্তি তিনি তৈরি রেখেছেন, তাকে তিনি বানিয়েছেন এক আহ্বানকারী, যে বান্দাদের তাকওয়ার দিকে ডাকে। আবার শাস্তি ডেকে আনে এমন সব কাজ থেকে ফেরানোর উপায়ও সেটাই। সা'দীর চাবুক কোন দিকে হাঁকায়, আসল কথা সেখানেই। কাউকে রহমত থেকে দূরে সরায় না, রহমতের দিকেই নিয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Servants Are Called",
          "bn": "কোন বান্দাদের ডাকা হলো"
        },
        "p": [
          {
            "en": "The verse names the servants twice: Allah frightens 'ibadahu, His servants, and then calls out ya 'ibadi, O My servants. Who are they? Al-Qurtubi records three answers. Ibn 'Abbas said they are His awliya', those close to Him, and on that reading ya 'ibadi means O My friends, so fear Me. It was said: the word is general, covering the believer and the disbeliever. And it was said: it is specific to the disbelievers. Al-Qurtubi gives the later two with the formula it was said and rules between none of them, and they are left here as he leaves them.",
            "bn": "আয়াতে বান্দাদের নাম আসে দুবার। আল্লাহ ভয় দেখান 'ইবাদাহু, তাঁর বান্দাদের। তারপর ডাক দেন ইয়া 'ইবাদি, হে আমার বান্দারা। এরা কারা? কুরতুবী তিনটি উত্তর উল্লেখ করেন। ইবন আব্বাস (রাঃ) বলেছেন, এরা আল্লাহর আওলিয়া, তাঁর ঘনিষ্ঠজন। সে হিসেবে ইয়া 'ইবাদি মানে হে আমার বন্ধুরা, আমাকে ভয় করো। কেউ বলেছেন, শব্দটা ব্যাপক, মুমিন ও কাফির দুজনকেই শামিল করে। আবার কেউ বলেছেন, এটা শুধু কাফিরদের জন্য। শেষ দুটি মত কুরতুবী আনেন 'বলা হয়েছে' কথাটি দিয়ে, আর কোনোটির পক্ষেই রায় দেন না। এখানেও মতগুলো সেভাবেই রইল।"
          },
          {
            "en": "Each answer changes how the verse sounds. If the servants are His friends, the warning is given to those who already obey, so that they keep obeying. If the word covers everyone, the one picture speaks to the believer as caution and to the disbeliever as a call to turn. At-Tabari does not raise the question by name, but his paraphrase is spoken to you, O people, and asks for a turning from disbelief to faith. Verse 39:10 called out ya 'ibadi alladhina amanu, O My servants who have believed. Here the call carries no such qualifier.",
            "bn": "প্রতিটি উত্তরে আয়াতের সুর বদলে যায়। বান্দারা যদি তাঁর বন্ধু হন, তবে সতর্কবাণী যাঁরা আগে থেকেই আনুগত্য করছেন তাঁদের জন্য, যাতে তাঁরা আনুগত্যে অটল থাকেন। শব্দটা যদি সবাইকে শামিল করে, তবে একই ছবি মুমিনের কাছে সাবধানবাণী, আর কাফিরের কাছে ফিরে আসার ডাক। তাবারী প্রশ্নটা নাম ধরে তোলেন না। তবে তাঁর ব্যাখ্যা 'হে মানুষ' বলে সম্বোধন করে, আর কুফর ছেড়ে ঈমানের দিকে ফিরতে বলে। ৩৯:১০ আয়াতে ডাক ছিল ইয়া 'ইবাদিয়াল্লাযীনা আমানু, হে আমার মুমিন বান্দারা। এখানে ডাকের সঙ্গে তেমন কোনো বিশেষণ নেই।"
          },
          {
            "en": "Whichever reading is taken, one thing in the wording holds. The call is possessive: My servants. As-Sa'di closes his comment on this verse with praise rather than threat. Glory be to the One who has shown mercy to His servants in everything, he writes, who made easy for them the roads that lead to Him and urged them to travel them. He drew them with every incentive that souls long for and hearts rest in, warned them with the utmost warning against working for other than Him, and named for them what holds them back from leaving that road.",
            "bn": "যে ব্যাখ্যাই নেওয়া হোক, শব্দের একটা জিনিস বদলায় না। ডাকটা মালিকানার: আমার বান্দারা। সা'দী এ আয়াতের আলোচনা শেষ করেন হুমকি দিয়ে নয়, প্রশংসা দিয়ে। তিনি লেখেন, পবিত্র সেই সত্তা, যিনি সব কিছুতে বান্দাদের উপর রহম করেছেন। তাঁর কাছে পৌঁছানোর পথ তিনি সহজ করেছেন, সে পথে চলতে উৎসাহ দিয়েছেন। মন যা চায় আর হৃদয় যাতে প্রশান্তি পায়, এমন সব আকর্ষণ দিয়ে তাদের টেনেছেন। অন্য কারও জন্য আমল করা থেকে চূড়ান্তভাবে সাবধান করেছেন। আর সে পথ ছেড়ে দেওয়া থেকে যা ফিরিয়ে রাখে, তাও তাদের জানিয়ে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear That Turns Into Deeds",
          "bn": "যে ভয় আমলে রূপ নেয়"
        },
        "p": [
          {
            "en": "The last word is fa-ttaqun, so fear Me, and the commentators here define it by what it makes a person do. At-Tabari: fear Me by carrying out the obligations I have laid on you and avoiding disobedience to Me, so that you are saved from My punishment and My displeasure. Al-Muyassar: by complying with My commands and avoiding disobedience to Me. Ibn Kathir names what is to be feared: My might and My assault, My punishment and My vengeance. None of them leaves the fear as a feeling only.",
            "bn": "আয়াতের শেষ শব্দ ফাত্তাকূন, তবে আমাকে ভয় করো। তাফসীরকারেরা এর অর্থ বোঝান এই ভয় মানুষকে দিয়ে কী করায় তা দিয়ে। তাবারী বলেন: আমি তোমাদের উপর যা ফরজ করেছি তা আদায় করে আর আমার নাফরমানি এড়িয়ে আমাকে ভয় করো, যাতে আমার শাস্তি ও অসন্তোষ থেকে বাঁচতে পারো। মুয়াসসার বলে: আমার আদেশ মেনে আর নাফরমানি ছেড়ে। ইবন কাসীর জানিয়ে দেন কিসের ভয়: আমার পরাক্রম ও আক্রমণ, আমার শাস্তি ও প্রতিশোধ। কেউই ভয়টাকে নিছক অনুভূতি হিসেবে রেখে দেন না।"
          },
          {
            "en": "That is the lesson the verse leaves with a reader. The measure of this fear is not how strongly it is felt while the verse is being read. It is what changes afterwards: a forbidden thing left alone, an obligation done on time, a return made after a lapse. A fear that produces only distress has not yet done what at-Tabari and as-Sa'di say it was given for. In their reading the warning is a road, and it runs towards obedience and towards mercy.",
            "bn": "পাঠকের জন্য আয়াতের শিক্ষা এটাই। আয়াত পড়ার সময় ভয়টা কত জোরে লাগল, সেটা তার মাপকাঠি নয়। মাপকাঠি হলো পরে কী বদলাল। একটা হারাম কাজ ছেড়ে দেওয়া, একটা ফরজ সময়মতো আদায় করা, ভুল হওয়ার পর আবার ফিরে আসা। যে ভয় কেবল অস্থিরতা তৈরি করে, তাবারী আর সা'দীর কথা অনুযায়ী যে কাজের জন্য তা দেওয়া হয়েছে, সে কাজ তখনো হয়নি। তাঁদের পাঠে সতর্কবাণী এক পথ, যা গিয়ে মেশে আনুগত্যে আর রহমতে।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and none is brought here. One caution also belongs with it. The verse describes what the text describes: the punishment of those whom 39:15 calls the losers, on the Day of Resurrection. It licenses nothing against any living person or community, and gives no one the right to decide who those losers will be. By its own words the warning is addressed to the servants, and the first reader it is meant to move is the one reading it.",
            "bn": "এ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানেও কোনো হাদীস আনা হয়নি। সঙ্গে একটা সতর্কতাও জরুরি। আয়াত কেবল তা-ই বর্ণনা করে, যা এর ভাষ্যে আছে: কিয়ামতের দিন তাদের শাস্তি, ৩৯:১৫ আয়াত যাদের ক্ষতিগ্রস্ত বলেছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। ক্ষতিগ্রস্ত কারা হবে, তা ঠিক করে দেওয়ার অধিকারও কাউকে দেয় না। আয়াতের নিজের ভাষায় সতর্কবাণী বান্দাদের উদ্দেশে। আর এটা সবার আগে নাড়া দিতে চায় সেই পাঠককে, যিনি এখন এটা পড়ছেন।"
          }
        ]
      }
    ]
  },
  "39:17": {
    "sections": [
      {
        "h": {
          "en": "Good News Beside the Fire",
          "bn": "আগুনের পাশেই সুখবর"
        },
        "p": [
          {
            "en": "Wa-lladhina jtanabu t-taghuta an ya'buduha wa-anabu ila Allah, lahumu l-bushra, fa-bashshir 'ibad: those who kept away from taghut, lest they worship it, and turned back to Allah, for them is the good news; so give good news to My servants. As-Sa'di explains why the words come here. When Allah had mentioned the state of the guilty, he says, He mentioned the state of those who turn back, al-munibin, and their reward. The turning is therefore a turn in the surah as well: from the losers of 39:15 to people who chose otherwise.",
            "bn": "ওয়াল্লাযীনাজ তানাবুত তাগূতা আন ইয়াবুদূহা ওয়া আনাবূ ইলাল্লাহ, লাহুমুল বুশরা, ফাবাশশির ইবাদ: যারা তাগূতের ইবাদত থেকে বাঁচতে দূরে থেকেছে আর আল্লাহর দিকে ফিরেছে, সুসংবাদ তাদেরই জন্য। কাজেই আমার বান্দাদের সুসংবাদ দাও। কথাটা ঠিক এখানে কেন, সা'দী তা বুঝিয়ে দেন। অপরাধীদের অবস্থা বলার পর আল্লাহ বললেন মুনীবীনের, মানে ফিরে আসা মানুষদের অবস্থা আর তাদের প্রতিদানের কথা। তাই মোড়টা সূরার ভেতরেও ঘোরে: ৩৯:১৫ আয়াতের ক্ষতিগ্রস্তদের থেকে এমন মানুষদের দিকে, যারা অন্য পথ বেছে নিয়েছে।"
          },
          {
            "en": "The two groups are set down in matching words. Verse 39:16 begins lahum, for them, and what follows is canopies of fire. Here the same lahum is followed by al-bushra, the good news. In 39:15 the idolaters were told, as a warning, to worship what they wished besides Him; this verse describes people who wished for nothing besides Him. It is short, twelve Arabic words, and its second half needs 39:18 to finish it, since the servants who are to be told are described only there.",
            "bn": "দুই দলের কথা বলা হয়েছে মিলিয়ে মিলিয়ে। ৩৯:১৬ আয়াতের শুরু লাহুম দিয়ে, তাদের জন্য, আর তারপরেই আগুনের ছাউনি। এখানেও সেই একই লাহুম, কিন্তু তারপরে আল-বুশরা, সুসংবাদ। ৩৯:১৫ আয়াতে মুশরিকদের সতর্ক করে বলা হয়েছিল, তাঁকে বাদ দিয়ে যার ইচ্ছা ইবাদত করো। এ আয়াতে আছে সেই মানুষেরা, যারা তাঁকে ছাড়া আর কাউকেই চায়নি। আয়াতটি ছোট, আরবিতে বারোটি শব্দ। শেষের অংশটা পূর্ণ হয় ৩৯:১৮ আয়াতে গিয়ে, কারণ যে বান্দাদের সুসংবাদ দিতে হবে তাদের পরিচয় সেখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Satan, Idols or the Soothsayer",
          "bn": "শয়তান, মূর্তি, নাকি গণক"
        },
        "p": [
          {
            "en": "What exactly did they keep away from? At-Tabari begins wide: they avoided the worship of everything that is worshipped besides Allah, whatever it may be. Then he narrows it. In this place, he says, taghut is Satan, and he adds that here and elsewhere the word has one meaning in his view. He brings three early voices who say the same of this verse: Mujahid, as-Suddi and Ibn Zayd. How the interpreters differed over the word he had already set out earlier in his book.",
            "bn": "তারা ঠিক কী থেকে দূরে থেকেছে? তাবারী শুরু করেন চওড়া অর্থ দিয়ে: আল্লাহ ছাড়া যা কিছুর ইবাদত করা হয়, তা যা-ই হোক, তার ইবাদত থেকে তারা দূরে থেকেছে। তারপর অর্থটা গুটিয়ে আনেন। তিনি বলেন, এ জায়গায় তাগূত মানে শয়তান। সঙ্গে জানিয়ে দেন, তাঁর মতে এখানে আর অন্যখানে শব্দটার অর্থ একই। এই আয়াতের ব্যাপারে একই কথা বলেছেন এমন তিনজনের বর্ণনাও তিনি আনেন: মুজাহিদ, সুদ্দী ও ইবন যায়দ। শব্দটা নিয়ে তাফসীরকারদের মতভেদ তিনি নিজের কিতাবে আগেই সাজিয়ে দিয়েছেন।"
          },
          {
            "en": "Al-Qurtubi lays out a longer list. Mujahid and Ibn Zayd say Satan; ad-Dahhak and as-Suddi say the idols; and it is said to be the soothsayer. So as-Suddi appears under Satan in at-Tabari and under the idols in al-Qurtubi, and both reports are left as they are. Al-Baghawi writes simply: the idols. Al-Muyassar joins obedience to Satan with the worship of other than Allah, and as-Sa'di says that what is meant here is the worship of other than Allah. The command to avoid taghut, given through every messenger, is treated in the reflection on 16:36.",
            "bn": "কুরতুবীর তালিকা আরেকটু লম্বা। মুজাহিদ ও ইবন যায়দ বলেন, শয়তান। দাহহাক ও সুদ্দী বলেন, মূর্তি। আর কারও কথা হিসেবে এসেছে, গণক। লক্ষ করার মতো, সুদ্দীর নাম তাবারীর কাছে শয়তান অর্থের নিচে, কুরতুবীর কাছে মূর্তি অর্থের নিচে। দুটো বর্ণনাই এখানে যেমন আছে তেমন রইল। বাগাভী এক কথায় লেখেন: মূর্তি। মুয়াসসার শয়তানের আনুগত্যের সঙ্গে আল্লাহ ছাড়া অন্যের ইবাদতকেও জোড়ে। সা'দীর মতে এখানে উদ্দেশ্য আল্লাহ ছাড়া অন্যের ইবাদত। প্রত্যেক রাসূলের মাধ্যমে তাগূত বর্জনের যে আদেশ এসেছে, তার আলোচনা আছে ১৬:৩৬ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Verse Says 'Her'",
          "bn": "সর্বনামটি কেন স্ত্রীবাচক"
        },
        "p": [
          {
            "en": "The verse says an ya'buduha, that they should worship it, and the pronoun -ha is feminine. If taghut is Satan, why not a masculine one? At-Tabari meets the question through Ibn Zayd's comment: Satan, who is one here, while the word is a group. On Ibn Zayd's view, at-Tabari explains, taghut is a feminine singular, and that is why the verse says ya'buduha. He then records another answer: it was made feminine only because it carries the sense of a group. Al-Qurtubi gives al-Akhfash's view, which allows both: taghut is a plural, and it may also be a feminine singular.",
            "bn": "আয়াতে আছে আন ইয়াবুদূহা, 'তার ইবাদত করা', আর শেষের 'হা' সর্বনামটি স্ত্রীবাচক। তাগূত যদি শয়তান হয়, তবে পুরুষবাচক সর্বনাম এল না কেন? তাবারী উত্তর খোঁজেন ইবন যায়দের কথায়: শয়তান, এখানে সে একজন, অথচ শব্দটা একটা দলের। তাবারী বুঝিয়ে দেন, ইবন যায়দের মতে তাগূত একবচন ও স্ত্রীবাচক, সেজন্যই ইয়াবুদূহা। এরপর আরেকটা উত্তরও লিখে রাখেন: শব্দটার ভেতরে দলের অর্থ আছে বলেই সর্বনামটা স্ত্রীবাচক। কুরতুবী আনেন আখফাশের মত, যেখানে দুটোরই জায়গা আছে: তাগূত বহুবচন, আবার স্ত্রীবাচক একবচনও হতে পারে।"
          },
          {
            "en": "Where the word comes from is also left open. Al-Qurtubi reports two views without choosing. The first makes it a foreign name, like Talut, Jalut, Harut and Marut. The second makes it Arabic, derived from tughyan, going beyond the limit. That view lets the name describe the thing: whatever is worshipped in Allah's place has been carried past the limit of what it is. That last step is this reflection's own and not al-Qurtubi's.",
            "bn": "শব্দটা কোথা থেকে এল, সে প্রশ্নও খোলা থেকে যায়। কুরতুবী দুটি মত জানান, কোনোটি বেছে নেন না। প্রথম মতে এটি অনারব নাম, যেমন তালূত, জালূত, হারূত ও মারূত। দ্বিতীয় মতে শব্দটা আরবি, এসেছে তুগইয়ান থেকে, যার অর্থ সীমা ছাড়িয়ে যাওয়া। এ মতে নামটাই জিনিসটার পরিচয় দেয়: আল্লাহর জায়গায় যার ইবাদত হয়, তাকে তার নিজের সীমার বাইরে তুলে নেওয়া হয়েছে। শেষের এই কথাটুকু এ লেখার নিজের, কুরতুবীর নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Keeping to the Far Side",
          "bn": "অনেকটা দূরে সরে থাকা"
        },
        "p": [
          {
            "en": "Ijtanabu is stronger than not doing something. Al-Qurtubi explains it with a picture: they put distance between themselves and taghut, and were off to one side of it, so they did not worship it. The distance comes first and the not worshipping follows from it. He then parses the phrase an ya'buduha as standing in place of the word taghut, so that the sense is: those who avoided the worship of taghut. The object is named, and then the verse says which dealing with it is meant.",
            "bn": "ইজতানাবূ মানে শুধু কাজটা না করা নয়, কথাটা তার চেয়ে জোরালো। কুরতুবী বোঝান একটা ছবি দিয়ে: তারা তাগূত থেকে নিজেদের দূরে সরিয়ে নিয়েছে, থেকেছে তার থেকে আলাদা এক পাশে, ফলে তার ইবাদত করেনি। আগে দূরত্ব, আর ইবাদত না করাটা এসেছে সেই দূরত্ব থেকে। এরপর তিনি দেখান, আন ইয়াবুদূহা অংশটি বসেছে তাগূত শব্দেরই বদলে। তাহলে অর্থ দাঁড়ায়: যারা তাগূতের ইবাদত থেকে দূরে থেকেছে। আগে জিনিসটার নাম এল, তারপর আয়াত বলে দিল তার সঙ্গে কোন আচরণের কথা হচ্ছে।"
          },
          {
            "en": "As-Sa'di admires exactly that phrase. He calls it one of the finest of careful qualifications, ihtiraz, from the All-Wise, the All-Knowing, because the praise reaches only the one who avoids these things in the matter of worshipping them. What is praised is a refusal to give worship to anyone but Allah. A person might stay away from an idol out of mere indifference. The words lest they worship it leave that kind of distance outside the praise, and ask about the reason a person keeps away.",
            "bn": "সা'দী মুগ্ধ হন ঠিক এই অংশটুকুতেই। তিনি একে বলেন মহাপ্রজ্ঞাময়, সর্বজ্ঞ আল্লাহর পক্ষ থেকে ইহতিরাযের, মানে কথা মেপে সীমা টেনে দেওয়ার, সবচেয়ে সুন্দর নমুনাগুলোর একটি। কারণ প্রশংসা পৌঁছায় কেবল তার কাছে, যে এগুলোর ইবাদত করা থেকে দূরে থাকে। প্রশংসার বিষয় হলো আল্লাহ ছাড়া কাউকে ইবাদত দিতে রাজি না হওয়া। কেউ মূর্তি থেকে দূরে থাকতে পারে স্রেফ আগ্রহ নেই বলে। 'তার ইবাদত থেকে বাঁচতে' কথাটা সেই দূরত্বকে প্রশংসার বাইরে রাখে। প্রশ্ন ওঠে, মানুষটা দূরে থাকছে কেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Turning That Has Direction",
          "bn": "যে ফেরার একটা দিক আছে"
        },
        "p": [
          {
            "en": "The second verb is anabu, they turned back, and the verse gives it a direction: ila Allah, to Allah. At-Tabari unfolds it as repenting to Allah and returning to the affirmation of His oneness, to acting in obedience to Him, and to disowning every god and rival besides Him. He adds two short glosses from earlier voices. Qatada says: they came forward to Allah. As-Suddi says: they answered Him. Al-Qurtubi has them returning to His worship and obedience, and al-Baghawi to His worship.",
            "bn": "দ্বিতীয় ক্রিয়াটি আনাবূ, তারা ফিরে এসেছে। আয়াত এই ফেরার দিকটাও বলে দেয়: ইলাল্লাহ, আল্লাহর দিকে। তাবারী কথাটা খুলে বলেন: তারা আল্লাহর কাছে তওবা করেছে, ফিরে এসেছে তাঁর একত্বের স্বীকৃতিতে, তাঁর আনুগত্যের আমলে, আর তাঁকে ছাড়া যত উপাস্য ও শরিক আছে সব থেকে নিজেদের আলাদা করে নিয়েছে। আগের যুগের দুজনের ছোট দুটি ব্যাখ্যাও তিনি জুড়ে দেন। কাতাদা বলেন: তারা আল্লাহর দিকে এগিয়ে এসেছে। সুদ্দী বলেন: তারা তাঁর ডাকে সাড়া দিয়েছে। কুরতুবীর কথায় তারা ফিরেছে তাঁর ইবাদত ও আনুগত্যে, বাগাভীর কথায় তাঁর ইবাদতে।"
          },
          {
            "en": "As-Sa'di describes the same turning from the inside. They turned to Allah by worshipping Him and making the religion sincerely His, so the things that used to draw them moved, he says, from the worship of idols to the worship of the King, the All-Knowing, and from shirk and sins to tawhid and acts of obedience. In his account the pull is given a new object. The two verbs need each other. Leaving with no turning leaves a person nowhere, and turning with no leaving keeps a hand on what was meant to be let go.",
            "bn": "একই ফেরাকে সা'দী দেখেন মানুষের ভেতর থেকে। তারা আল্লাহর দিকে ফিরেছে তাঁর ইবাদত করে, দ্বীনকে খাঁটিভাবে তাঁর জন্য রেখে। ফলে ভেতরের যে টান তাদের চালাত, তা সরে এসেছে মূর্তির ইবাদত থেকে সর্বজ্ঞ বাদশাহর ইবাদতে, শিরক আর গুনাহ থেকে তাওহীদ আর নেক আমলে। তাঁর বর্ণনায় টানের লক্ষ্যটা বদলে গেছে। ক্রিয়া দুটির একটির অন্যটিকে দরকার। শুধু ছেড়ে এলে, কোনো দিকে না ফিরলে, মানুষ কোথাও পৌঁছায় না। আবার না ছেড়ে ফিরতে চাইলে এক হাত রয়ে যায় সেই জিনিসের উপরেই, যা ছেড়ে দেওয়ার কথা ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Names Offered for the Verse",
          "bn": "যাঁদের নাম আসে এ আয়াতে"
        },
        "p": [
          {
            "en": "Who were they? Ibn Kathir relays from 'Abd ar-Rahman ibn Zayd ibn Aslam, from his father, that it came down about Zayd ibn 'Amr ibn Nufayl, Abu Dharr and Salman al-Farisi. At-Tabari, under 39:18, has Ibn Zayd's fuller version from his father: three men who in the time of ignorance used to say there is no god but Allah. Al-Qurtubi relates another account: 'Uthman, 'Abd ar-Rahman ibn 'Awf, Sa'd, Sa'id, Talha and az-Zubayr asked Abu Bakr, he told them of his faith, and they believed. Al-Baghawi, under 39:18, gives that account from 'Ata', from Ibn 'Abbas.",
            "bn": "কারা ছিলেন তাঁরা? ইবন কাসীর আবদুর রহমান ইবন যায়দ ইবন আসলামের সূত্রে তাঁর বাবার কথা আনেন: আয়াতটি নাযিল হয়েছে যায়দ ইবন আমর ইবন নুফাইল, আবু যার (রাঃ) ও সালমান ফারসী (রাঃ)-এর ব্যাপারে। তাবারী ৩৯:১৮ আয়াতের আলোচনায় ইবন যায়দ থেকে তাঁর বাবার কথাটা আরও পূর্ণভাবে দেন: এই তিনজন জাহিলিয়াতের যুগেও বলতেন, আল্লাহ ছাড়া কোনো ইলাহ নেই। কুরতুবী আরেকটি বর্ণনা আনেন। উসমান, আবদুর রহমান ইবন আওফ, সাদ, সাঈদ, তালহা ও যুবাইর (রাঃ) আবু বকর (রাঃ)-কে জিজ্ঞেস করলেন, তিনি নিজের ঈমানের কথা জানালেন, আর তাঁরাও ঈমান আনলেন। বাগাভী এটি ৩৯:১৮ আয়াতের আলোচনায় দেন আতার সূত্রে, ইবন আব্বাস (রাঃ) থেকে।"
          },
          {
            "en": "None of these commentaries grades the chain of either account, so both stand here as ungraded reports. Ibn Kathir's own conclusion does not rest on choosing between names. What is correct, he says, is that the verse covers them and others too: whoever avoided the worship of idols and turned to the worship of the Most Merciful. The names then serve as examples, and the description stays open. Anyone who does the two things the verse names, in any age, is inside it.",
            "bn": "এই তাফসীরগুলোর কোনোটিই বর্ণনা দুটির সনদের মান বলে দেয় না। তাই দুটোই এখানে মান-না-বলা বর্ণনা হিসেবেই রইল। ইবন কাসীরের নিজের সিদ্ধান্ত কোনো একটা নামের তালিকা বেছে নেওয়ার উপর দাঁড়িয়ে নেই। তাঁর মতে সঠিক কথা হলো, আয়াতটি তাঁদেরও ধরে, অন্যদেরও ধরে: যে-ই মূর্তির ইবাদত থেকে দূরে থেকেছে আর দয়াময়ের ইবাদতে ফিরে এসেছে। নামগুলো তখন উদাহরণ, আর পরিচয়টা সবার জন্য খোলা। আয়াতে বলা কাজ দুটি যে করবে, যে যুগেই হোক, সে এর ভেতরে আছে।"
          },
          {
            "en": "One narration shows what such distance looked like in Zayd's life. It is general, and no commentary read here attaches it to this verse. Al-Bukhari (3826) records it from 'Abdullah ibn 'Umar and adds no grading. Before revelation came, a meal was presented to the Prophet ﷺ and he refused to eat. Zayd then said (one part of a longer report): \"I do not eat anything which you slaughter in the name of your stone idols. I eat none but those things on which Allah's Name has been mentioned at the time of slaughtering.\" His care for daughters others would have killed is told in the reflection on 2:62.",
            "bn": "এমন দূরত্ব যায়দের জীবনে কেমন ছিল, একটি বর্ণনায় তার ছবি আছে। বর্ণনাটি সাধারণ, এখানে পড়া কোনো তাফসীর একে এ আয়াতের সঙ্গে জোড়েনি। বুখারী (৩৮২৬) এটি এনেছেন আবদুল্লাহ ইবন উমর (রাঃ) থেকে, আলাদা করে মান বলেননি। তখনো ওহী আসেনি। নবী ﷺ-এর সামনে খাবার দেওয়া হলো, তিনি তা খেতে রাজি হলেন না। এরপর যায়দ যা বললেন, তা লম্বা একটি বর্ণনার একটা অংশ: \"তোমরা তোমাদের পাথরের মূর্তির নামে যা জবাই করো, আমি তা খাই না। যার উপর আল্লাহর নাম নেওয়া হয়েছে, আমি কেবল তা-ই খাই\" (আমাদের অনুবাদ)। অন্যেরা যে মেয়েদের মেরে ফেলতে চাইত, তাদের প্রতি তাঁর যত্নের কথা আছে ২:৬২ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Good News Arrives",
          "bn": "সুসংবাদ কোথায় কোথায় পৌঁছায়"
        },
        "p": [
          {
            "en": "Lahumu l-bushra: the verse does not say what the news is, or when it comes. At-Tabari and al-Qurtubi read it as good news given in this world, and its content is the Garden in the next. Al-Baghawi divides it: good news in this world, and the Garden at the end. Ibn Kathir says they have good news in the life of this world and in the Hereafter. Al-Muyassar fills both halves: here, good praise and Allah's enabling them to do right; there, His pleasure and lasting bliss in the Garden.",
            "bn": "লাহুমুল বুশরা: খবরটা কী, কখন আসবে, আয়াত তা খুলে বলে না। তাবারী ও কুরতুবীর পাঠে সুসংবাদটা দেওয়া হয় দুনিয়াতেই, আর খবরের বিষয় আখিরাতের জান্নাত। বাগাভী দুই ভাগ করেন: দুনিয়ায় সুসংবাদ, আর শেষে জান্নাত। ইবন কাসীর বলেন, সুসংবাদ তাদের জন্য দুনিয়ার জীবনেও, আখিরাতেও। মুয়াসসার দুটো ভাগই ভরে দেয়: এখানে মানুষের মুখে সুনাম আর আল্লাহর দেওয়া তাওফীক, ওখানে আল্লাহর সন্তুষ্টি আর জান্নাতের চিরস্থায়ী নিয়ামত।"
          },
          {
            "en": "As-Sa'di says its measure cannot be reckoned and only those honoured with it know what it is like. Then he traces it along a whole life. In this world it is good praise, the righteous dream, and a care from Allah in which they see that He wants to honour them. After that it comes at death, in the grave and at the Resurrection. The last of it is what the generous Lord Himself tells them: that His pleasure, kindness and goodness will last, and that His safety has settled on them in the Garden.",
            "bn": "সা'দী বলেন, এ সুসংবাদের পরিমাপ করা যায় না। কেমন তা জানে কেবল তারাই, আল্লাহ যাদের এ দিয়ে সম্মানিত করেছেন। এরপর গোটা জীবন ধরে তিনি এর পথটা দেখান। দুনিয়ায় এর রূপ মানুষের মুখে সুনাম, নেক স্বপ্ন, আর আল্লাহর এমন যত্ন যার ভেতরে তারা টের পায়, তিনি তাদের সম্মান দিতে চান। এরপর তা আসে মৃত্যুর সময়, কবরে, কিয়ামতে। আর সবশেষের সুসংবাদ শোনাবেন দয়াময় রব নিজে: তাঁর সন্তুষ্টি, দয়া আর অনুগ্রহ চিরকাল থাকবে, জান্নাতে তাদের উপর নেমে এসেছে তাঁর নিরাপত্তা।"
          },
          {
            "en": "As-Sa'di names these stages without quoting a hadith, and the other commentaries read here attach none to the good news of this verse. Narrations on some of them are given elsewhere: the good dream and people's praise in the reflection on 10:62 to 10:64, where the same word bushra stands, and the glad tidings a believer is given at the time of death in the reflection on 56:89. What belongs to 39:17 is the order. The news is promised to people already described by what they left and by whom they turned to.",
            "bn": "ধাপগুলোর নাম সা'দী বলেন কোনো হাদীস উদ্ধৃত না করেই। এখানে পড়া অন্য তাফসীরগুলোও এ আয়াতের সুসংবাদের সঙ্গে কোনো হাদীস জোড়ে না। এর কয়েকটি নিয়ে যে বর্ণনা আছে, তা পাওয়া যাবে অন্য লেখায়। নেক স্বপ্ন আর মানুষের প্রশংসার কথা আছে ১০:৬২ থেকে ১০:৬৪ আয়াতের লেখায়, সেখানেও শব্দটা বুশরা। মৃত্যুর সময় মুমিন যে সুসংবাদ পায়, তা আছে ৫৬:৮৯ আয়াতের লেখায়। ৩৯:১৭ আয়াতের নিজের কথা হলো ক্রমটা। খবরটা যাদের জন্য, তাদের পরিচয় আগেই দেওয়া হয়ে গেছে: তারা কী ছেড়েছে, আর কার দিকে ফিরেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Told, and Told to Tell",
          "bn": "খবরটি পৌঁছে দেওয়ার আদেশ"
        },
        "p": [
          {
            "en": "The verse could have ended at lahumu l-bushra. It goes on: fa-bashshir 'ibad, so give good news to My servants. As-Sa'di marks the step. When Allah had informed that the good news is theirs, He commanded that they be given it, and mentioned the quality by which they came to deserve it. At-Tabari spells out who is addressed: Allah says to His Prophet Muhammad ﷺ, give good news, O Muhammad, to My servants who listen to what is said. A promise that already stood was also to be carried to their ears.",
            "bn": "লাহুমুল বুশরা বলেই আয়াতটি থামতে পারত। থামেনি। এরপর আছে ফাবাশশির ইবাদ, কাজেই আমার বান্দাদের সুসংবাদ দাও। সা'দী এই ধাপটা ধরিয়ে দেন। সুসংবাদ যে তাদের জন্য, সে কথা জানানোর পর আল্লাহ আদেশ দিলেন তা তাদের শোনাতে, আর বলে দিলেন কোন গুণে তারা এর যোগ্য হলো। আদেশটা কাকে, তাবারী তা স্পষ্ট করেন: আল্লাহ তাঁর নবী মুহাম্মাদ ﷺ-কে বলছেন, হে মুহাম্মাদ, আমার যে বান্দারা কথা শোনে তাদের সুসংবাদ দাও। প্রতিশ্রুতি আগে থেকেই ছিল, এবার তা তাদের কানে পৌঁছে দেওয়ারও আদেশ এল।"
          },
          {
            "en": "The wording around it is worth noticing. In 39:13 and 39:15 the Prophet ﷺ was told to say words of fear and of loss. At the end of 39:16 Allah called out, O My servants, so fear Me. Now He again says My servants, and what He sends them is good news. The same possessive stands beside the warning and beside the comfort. Someone who has only ever been told what to be afraid of has heard half of this passage.",
            "bn": "আশপাশের শব্দগুলোও খেয়াল করার মতো। ৩৯:১৩ আর ৩৯:১৫ আয়াতে নবী ﷺ-কে বলতে বলা হয়েছিল ভয় আর ক্ষতির কথা। ৩৯:১৬ আয়াতের শেষে আল্লাহ ডেকে বললেন, হে আমার বান্দারা, আমাকে ভয় করো। এবার আবার তিনি বলছেন, আমার বান্দারা, আর তাদের জন্য পাঠাচ্ছেন সুসংবাদ। 'আমার' কথাটা আছে সতর্কবাণীর পাশে, আছে সান্ত্বনার পাশেও। যে মানুষ সারা জীবন শুধু ভয়ের কথাই শুনে এসেছে, এই অংশের অর্ধেকটা তার শোনা বাকি।"
          }
        ]
      },
      {
        "h": {
          "en": "What Do I Stand Away From",
          "bn": "আমি কী থেকে দূরে থাকি"
        },
        "p": [
          {
            "en": "A limit first. The verse praises people for what they themselves kept away from. It describes certain people, and it licenses nothing against any living person or community: no name-calling, no contempt, no harm. A reader who takes up taghut as a label for a neighbour has left the verse, because its question was about his own worship.",
            "bn": "আগে একটা সীমার কথা। আয়াতটি মানুষের প্রশংসা করে তারা নিজেরা কী থেকে দূরে থেকেছে তার জন্য। যাদের কথা বলা হয়েছে, বর্ণনাটা তাদেরই। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না: গালি নয়, অবজ্ঞা নয়, ক্ষতি নয়। কেউ যদি তাগূত শব্দটাকে প্রতিবেশীর গায়ে সেঁটে দেওয়ার তকমা বানায়, সে আয়াত থেকেই সরে গেল। কারণ প্রশ্নটা ছিল তার নিজের ইবাদত নিয়ে।"
          },
          {
            "en": "So the use of the verse is close to home. Al-Qurtubi's picture of standing off to one side asks how near I live to what I say I have given up. As-Sa'di's picture of the pull changing its object asks where my longing goes once the old thing is gone. An hour freed from a wrong can be handed to prayer, to the Qur'an, to someone who needs help. And when the turning feels small and nobody has noticed it, the verse has already said that there is good news in it, and that Allah ordered it to be told.",
            "bn": "আয়াতটা তাই কাজে লাগে একেবারে ঘরের ভেতরে। এক পাশে সরে থাকার যে ছবি কুরতুবী আঁকেন, তা জিজ্ঞেস করে: যা ছেড়ে দিয়েছি বলে বলি, তার কতটা কাছে আমার বসবাস? টানের লক্ষ্য বদলে যাওয়ার যে কথা সা'দী বলেন, তা জিজ্ঞেস করে: পুরোনো জিনিসটা চলে যাওয়ার পর আমার মন এখন কোন দিকে ছোটে? অন্যায় থেকে বাঁচানো একটা ঘণ্টা দেওয়া যায় নামাযে, কুরআনে, কিংবা সাহায্য দরকার এমন কাউকে। আর ফেরাটা যখন খুব ছোট মনে হয়, কেউ খেয়ালও করে না, তখন মনে রাখা যায়: এর জন্য সুসংবাদ আছে, আর আল্লাহ নিজেই তা শোনাতে আদেশ দিয়েছেন।"
          }
        ]
      }
    ]
  },
  "39:19": {
    "sections": [
      {
        "h": {
          "en": "Between the Guided and the Rewarded",
          "bn": "পথপ্রাপ্ত আর পুরস্কৃতদের মাঝখানে"
        },
        "p": [
          {
            "en": "Afa-man haqqa 'alayhi kalimatu l-'adhab, a-fa-anta tunqidhu man fi n-nar: is one on whom the word of punishment has come due...? Can you, then, save one who is in the Fire? Ten Arabic words, carrying two questions. The verse comes straight after 39:17 and 39:18, which give good news to those who kept away from false gods and turned to Allah, who listen to what is said and follow the best of it, the ones Allah has guided. Then 39:20 opens with lakin, but: those who feared their Lord have chambers built above chambers.",
            "bn": "আফামান হাক্কা আলাইহি কালিমাতুল আযাব, আফাআনতা তুনকিযু মান ফিন নার: শাস্তির বাণী যার উপর অবধারিত হয়ে গেছে, সে কি...? তবে কি তুমি এমন একজনকে বাঁচাতে পারবে, যে আগুনে আছে? আরবিতে মাত্র দশটি শব্দ, অথচ তাতে দুটি প্রশ্ন। আয়াতটি এসেছে ৩৯:১৭ ও ৩৯:১৮ আয়াতের ঠিক পরে। সেখানে সুসংবাদ দেওয়া হয়েছে তাদের, যারা তাগূত থেকে দূরে থেকেছে আর আল্লাহর দিকে ফিরেছে, যারা কথা মন দিয়ে শোনে আর তার উত্তমটি মেনে চলে। আল্লাহ তাদেরই পথ দেখিয়েছেন। এরপর ৩৯:২০ আয়াত শুরু হয় লাকিন দিয়ে, মানে কিন্তু: যারা রবকে ভয় করেছে, তাদের জন্য আছে প্রাসাদের উপর নির্মিত প্রাসাদ।"
          },
          {
            "en": "The verse therefore stands between the guided and the rewarded, and turns to the man who belongs to neither. The question shape afa-man, is one who..., returns twice more in this passage, at 39:22 and 39:24, and in both the second half of the comparison is left unsaid, so translators supply it in brackets. Here too the first question has no stated answer; the English rendering adds '[to be guided]'. And 39:16 has just pictured layers of fire above people and below them, so the words 'one who is in the Fire' arrive straight after that image.",
            "bn": "তাহলে আয়াতটির জায়গা পথপ্রাপ্ত আর পুরস্কৃতদের মাঝখানে, আর তার দৃষ্টি সেই মানুষটির দিকে, যে এ দুই দলের কোনোটিতেই নেই। আফামান, অর্থাৎ 'যে ব্যক্তি... সে কি', প্রশ্নের এই ছাঁচ এই অংশে আরও দুবার ফিরে আসে, ৩৯:২২ ও ৩৯:২৪ আয়াতে। দুই জায়গাতেই তুলনার দ্বিতীয় অর্ধেক উহ্য, তাই অনুবাদকেরা তা বন্ধনীতে জুড়ে দেন। এখানেও প্রথম প্রশ্নের উত্তর মুখে বলা হয়নি, ইংরেজি অনুবাদ বন্ধনীতে যোগ করেছে '[হিদায়াত পাবে]'। তার আগে ৩৯:১৬ আয়াত মানুষের উপরে আর নিচে আগুনের স্তরের ছবি এঁকেছে। তাই 'আগুনে আছে এমন একজন' কথাটি আসে ঠিক সেই ছবির পরেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question Sent Ahead",
          "bn": "আগেভাগে চলে আসা প্রশ্ন"
        },
        "p": [
          {
            "en": "At-Tabari first glosses haqqa as wajabat, became binding, and then shows the second question completing the first. Allah, he says, is telling His Prophet ﷺ: will you, Muhammad, save the one who is in the Fire, the one on whom the word of punishment has come due, and so you save him? Spelled out, the sentence needs fa-anta tunqidhuhu, so you save him; the words tunqidhu man fi n-nar, save one who is in the Fire, made that unnecessary. In his reading, the man of the first half and the one in the Fire are a single person.",
            "bn": "তাবারী প্রথমে হাক্কা শব্দের অর্থ করেন ওয়াজাবাত, অর্থাৎ বাধ্যতামূলক হয়ে গেল। তারপর দেখান, প্রথম প্রশ্নের অসমাপ্ত কথাটা দ্বিতীয় প্রশ্নই পূরণ করে দিয়েছে। তাঁর ব্যাখ্যায় আল্লাহ তাঁর নবী ﷺ-কে বলছেন: হে মুহাম্মাদ, যে আগুনে আছে, যার উপর শাস্তির বাণী অবধারিত হয়ে গেছে, তুমি কি তাকে বাঁচাবে? পুরো বাক্য খুলে বললে লাগত ফাআনতা তুনকিযুহু, 'তবে তুমি তাকে বাঁচাবে'। কিন্তু তুনকিযু মান ফিন নার, 'আগুনে থাকা কাউকে বাঁচাবে', এটুকুতেই সে কাজ হয়ে গেছে। তাঁর পাঠে আয়াতের প্রথম অর্ধেকের মানুষ আর আগুনে থাকা মানুষ আসলে একজনই।"
          },
          {
            "en": "He then reports a Kufan grammarian who explained it as a single question: the interrogative ran ahead of its place and was then brought back to where it belongs. The meaning, and Allah knows best, is: can you save one in the Fire on whom the word of punishment has come due? He found the same pattern, with a word that is not a question, in 23:35, where annakum is said twice: does he promise you that when you have died and become dust and bones, that you will be brought out? The sense, he said, is: does he promise you that you will be brought out when you die?",
            "bn": "এরপর তিনি কূফার এক ব্যাকরণবিদের মত আনেন। তাঁর মতে এখানে প্রশ্ন একটিই। প্রশ্নবোধক শব্দটি নিজের জায়গার আগে চলে এসেছিল, পরে তাকে আবার আসল জায়গায় ফিরিয়ে আনা হয়েছে। অর্থ দাঁড়ায়, আর আল্লাহই ভালো জানেন: যার উপর শাস্তির বাণী অবধারিত হয়ে গেছে, আগুনে থাকা সেই একজনকে কি তুমি বাঁচাতে পারবে? এই ব্যাকরণবিদ একই ধরন দেখান এমন একটি শব্দে, যা প্রশ্নবোধক নয়। ২৩:৩৫ আয়াতে আন্নাকুম, 'যে তোমরা', দুবার এসেছে: সে কি তোমাদের প্রতিশ্রুতি দেয় যে তোমরা মরে মাটি আর হাড় হয়ে গেলে, যে তোমরা আবার বের হবে? তাঁর মতে অর্থ হলো: সে কি প্রতিশ্রুতি দেয় যে মরার পর তোমাদের বের করা হবে?"
          },
          {
            "en": "His second example is 3:188, where 'do not think', la tahsabanna, comes at the start and returns as fa-la tahsabannahum: do not think that those who rejoice in what they have brought about and love to be praised for what they did not do, do not think them safe from the punishment. In both verses a word is said twice while the sentence means it once. Whichever of the two accounts is followed, both halves of 39:19 describe the same man, and the question put to the Prophet ﷺ is about him.",
            "bn": "তাঁর দ্বিতীয় দৃষ্টান্ত ৩:১৮৮ আয়াত। সেখানে লা তাহসাবান্না, 'মনে কোরো না', শুরুতে একবার আসে, তারপর আবার আসে ফালা তাহসাবান্নাহুম রূপে: যারা নিজেদের কাজে উল্লসিত হয় আর যা করেনি তার জন্য প্রশংসা পেতে ভালোবাসে, তাদের মনে কোরো না, তাদের শাস্তি থেকে নিরাপদ মনে কোরো না। দুই আয়াতেই শব্দ দুবার বলা হয়েছে, অথচ বাক্যের অর্থে তা একবারই। দুই ব্যাখ্যার যেটিই ধরা হোক, ৩৯:১৯ আয়াতের দুই অর্ধেক একই মানুষের কথা বলে, আর নবী ﷺ-কে করা প্রশ্নটি তাকে নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Repeated Because the Sentence Runs Long",
          "bn": "দীর্ঘ বাক্যে প্রশ্নের পুনরাবৃত্তি"
        },
        "p": [
          {
            "en": "Al-Qurtubi accounts for the doubled question another way. The question is repeated in afa-anta, he says, for emphasis, because the speech is long, and Sibawayh said the same of 23:35. The meaning: is one on whom the word of punishment has come due, are you then to save him? The sentence, he adds, is a condition and its answer, and the question form was brought in to signal tawqif and taqrir: making the hearer stop at the matter and confirm it. Read that way, the question seeks the hearer's assent, not information.",
            "bn": "কুরতুবী দ্বিগুণ প্রশ্নের ব্যাখ্যা দেন অন্যভাবে। তাঁর মতে আফাআনতা অংশে প্রশ্ন আবার আনা হয়েছে জোর দেওয়ার জন্য, কারণ বাক্যটি দীর্ঘ। ২৩:৩৫ আয়াত সম্পর্কে সীবাওয়াইহও একই কথা বলেছেন। অর্থ: যার উপর শাস্তির বাণী অবধারিত হয়ে গেছে, তবে কি তুমি তাকে বাঁচাবে? কুরতুবী আরও বলেন, বাক্যটি শর্ত আর তার জবাব। প্রশ্নের রূপ এখানে এসেছে তাওকীফ আর তাকরীর বোঝাতে: শ্রোতাকে বিষয়টির সামনে থামিয়ে দেওয়া, আর তাকে দিয়েই তা স্বীকার করিয়ে নেওয়া। এভাবে পড়লে প্রশ্নটি তথ্য চায় না, চায় শ্রোতার সম্মতি।"
          },
          {
            "en": "He then quotes al-Farra': the meaning is, can you save one on whom the word of punishment has come due? And he adds that the meaning is the same. That paraphrase is close to the one at-Tabari reports from his unnamed Kufan grammarian. A last view al-Qurtubi gives under 'it is said': there is an ellipsis, and the sentence runs, is one on whom the word of punishment has come due going to escape it?, with what follows a fresh sentence. On that reading the verse holds two separate questions, the first ending on an unspoken 'will he escape it?'",
            "bn": "এরপর তিনি ফাররার কথা আনেন: অর্থ হলো, যার উপর শাস্তির বাণী অবধারিত হয়ে গেছে, তুমি কি তাকে বাঁচাতে পারবে? আর কুরতুবী যোগ করেন, অর্থ একই। ফাররার এই ব্যাখ্যা তাবারীর উদ্ধৃত নামহীন কূফী ব্যাকরণবিদের ব্যাখ্যার কাছাকাছি। শেষে কুরতুবী 'বলা হয়' দিয়ে আরেকটি মত দেন: এখানে কিছু কথা উহ্য আছে। বাক্যটি আসলে এমন: যার উপর শাস্তির বাণী অবধারিত হয়ে গেছে, সে কি তা থেকে রেহাই পাবে? এর পরের অংশ নতুন বাক্য। এ পাঠে আয়াতে দুটি আলাদা প্রশ্ন, আর প্রথমটি শেষ হয় না-বলা 'সে কি রেহাই পাবে?' কথায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Haqqa Where Haqqat Might Stand",
          "bn": "হাক্কাত নয়, হাক্কা কেন"
        },
        "p": [
          {
            "en": "Haqqa is glossed by at-Tabari, al-Muyassar and as-Sa'di with one verb, wajabat: the word became binding on him. Al-Qurtubi looks at the verb's form. Here it is haqqa, masculine, while elsewhere, he notes, the Qur'an says haqqat kalimatu l-'adhab with the feminine; that wording stands at 39:71, later in this surah. Both are allowed, he explains, when the verb comes first and something separates it from its subject, as 'alayhi, on him, does here. Besides, kalima is not truly feminine: it means speech, qawl, so the verse amounts to: is one on whom the saying of punishment has come due?",
            "bn": "তাবারী, মুয়াসসার আর সা'দী তিনজনই হাক্কা শব্দের অর্থ করেন একই ক্রিয়া দিয়ে, ওয়াজাবাত: বাণীটি তার উপর বাধ্যতামূলক হয়ে গেল। কুরতুবী নজর দেন ক্রিয়ার রূপের দিকে। এখানে আছে হাক্কা, পুংলিঙ্গে। অথচ অন্য জায়গায়, তিনি বলেন, কুরআনে আছে হাক্কাত কালিমাতুল আযাব, স্ত্রীলিঙ্গে। সে শব্দগুলো আছে এই সূরারই ৩৯:৭১ আয়াতে। তাঁর ব্যাখ্যা: ক্রিয়া আগে এলে আর ক্রিয়া ও কর্তার মাঝে কিছু ব্যবধান থাকলে দুই রূপই চলে। এখানে মাঝখানে আছে আলাইহি, 'তার উপর'। তা ছাড়া কালিমা শব্দের স্ত্রীলিঙ্গ প্রকৃত নয়, এর মানে কথা, কাওল। তাই আয়াতের অর্থ দাঁড়ায়: শাস্তির কথা যার উপর অবধারিত হয়ে গেছে, সে কি...?"
          },
          {
            "en": "Which word is meant? Al-Baghawi gives Ibn 'Abbas's answer first, taken up below, and then two views under 'it is said'. In one, the word of punishment is Allah's saying la-amla'anna jahannam, I will surely fill Hell. In the other, it is a different saying ascribed to Allah about the people of the Fire, which al-Baghawi records with no source and no grading; it is mentioned here and not quoted. The articles on 39:71 and 32:13 already discuss the word of punishment and that saying about filling Hell, so they are pointed to here rather than repeated.",
            "bn": "কোন বাণীর কথা বলা হচ্ছে? বাগাভী প্রথমে ইবন আব্বাস (রাঃ)-এর জবাব দেন, যা নিচে আসছে। তারপর 'বলা হয়' দিয়ে দুটি মত আনেন। একটি মতে শাস্তির বাণী হলো আল্লাহর এই কথা: লাআমলাআন্না জাহান্নাম, আমি অবশ্যই জাহান্নাম পূর্ণ করব। অন্য মতে তা আল্লাহর দিকে সম্পর্কিত ভিন্ন একটি কথা, জাহান্নামবাসীদের নিয়ে। বাগাভী সেটি এনেছেন কোনো সূত্র বা মান উল্লেখ না করে, তাই এখানে কেবল তার উল্লেখ থাকল, উদ্ধৃতি নয়। শাস্তির বাণী আর জাহান্নাম পূর্ণ করার সেই কথা নিয়ে ৩৯:৭১ ও ৩২:১৩ আয়াতের প্রবন্ধে আগেই আলোচনা আছে। তাই এখানে সেদিকে শুধু ইঙ্গিত করা হলো, পুনরাবৃত্তি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Foreknowledge Beside His Persisting",
          "bn": "পূর্বজ্ঞানের পাশে তার অটলতা"
        },
        "p": [
          {
            "en": "Al-Baghawi's first answer is from Ibn 'Abbas: the one on whom the word has come due is the one of whom it went before in Allah's knowledge that he is of the people of the Fire. At-Tabari puts two things into one line: the word of punishment became binding on him in the prior knowledge of your Lord, O Muhammad, bi-kufrihi bihi, because of his disbelief in Him. His report from Qatada, through Bishr, Yazid and Sa'id, gives only that last part: bi-kufrihi, by his disbelief. Ibn Kathir says it differently again: one of whom Allah wrote that he is wretched.",
            "bn": "বাগাভীর প্রথম জবাব ইবন আব্বাস (রাঃ) থেকে: যার উপর বাণী অবধারিত হয়েছে, সে সেই ব্যক্তি, যার সম্পর্কে আল্লাহর জ্ঞানে আগে থেকেই ছিল যে সে জাহান্নামবাসী। তাবারী দুটি কথা একটি বাক্যে রাখেন: হে মুহাম্মাদ, তোমার রবের পূর্বজ্ঞানে তার উপর শাস্তির বাণী বাধ্যতামূলক হয়ে গেছে, বিকুফরিহি বিহি, তাঁকে অস্বীকার করার কারণে। বিশর, ইয়াযীদ ও সাঈদের সূত্রে কাতাদা থেকে তিনি যা আনেন, তাতে আছে কেবল শেষ অংশটুকু: বিকুফরিহি, তার কুফরের কারণে। ইবন কাসীর কথাটা বলেন আরেকভাবে: যার সম্পর্কে আল্লাহ লিখে রেখেছেন যে সে হতভাগা।"
          },
          {
            "en": "Al-Muyassar names the cause in the man himself: the word became binding on him by his persisting in his error and his obstinacy. As-Sa'di uses the same words and adds a third, his disbelief. So at-Tabari, Qatada, al-Muyassar and as-Sa'di all name the man's own conduct, while Ibn 'Abbas and Ibn Kathir speak only of what Allah knew and wrote. None of them plays one against the other, and this article does not settle how the two meet. The persisting that two of them name is something any reader can recognise, and fear, in himself.",
            "bn": "মুয়াসসার কারণটা দেখান মানুষটির নিজের মধ্যেই: নিজের ভ্রান্তি আর হঠকারিতায় অটল থাকার কারণে বাণীটি তার উপর বাধ্যতামূলক হয়ে গেছে। সা'দী একই শব্দ ব্যবহার করেন, আর তৃতীয় একটি যোগ করেন: তার কুফর। অর্থাৎ তাবারী, কাতাদা, মুয়াসসার ও সা'দী সবাই মানুষটির নিজের আচরণের কথা বলেন, আর ইবন আব্বাস (রাঃ) ও ইবন কাসীর বলেন কেবল আল্লাহর জ্ঞান আর লিখে রাখার কথা। তাঁদের কেউ একটিকে অন্যটির বিপরীতে দাঁড় করান না, আর দুটি কীভাবে মেলে, এ প্রবন্ধ তার মীমাংসায় যায় না। তবে দুজন যে অটল থাকার কথা বলেছেন, যেকোনো পাঠক নিজের মধ্যে তা চিনে নিতে পারেন, আর তাকে ভয়ও করতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Saved Only by Being Guided",
          "bn": "উদ্ধার মানে হিদায়াত"
        },
        "p": [
          {
            "en": "At-Tabari then gives what he takes the phrase to mean: can you, Muhammad, guide to faith one of whom it has already gone before in Allah's knowledge that he is of the people of the Fire, and so save him from the Fire by faith? You are not able to do that. In his reading, saving is guiding: the only rescue on offer is faith, and the Fire is where the man is headed. The verse calls him one who is in the Fire, yet the question is about guiding him while he still lives.",
            "bn": "এরপর তাবারী বলেন, তাঁর মতে কথাটির অর্থ কী: হে মুহাম্মাদ, আল্লাহর জ্ঞানে যার সম্পর্কে আগে থেকেই আছে যে সে জাহান্নামবাসী, তাকে কি তুমি ঈমানের পথ দেখিয়ে ঈমানের মাধ্যমে আগুন থেকে বাঁচাতে পারবে? তুমি তা পারবে না। তাঁর পাঠে উদ্ধার মানেই হিদায়াত। বাঁচার একমাত্র পথ ঈমান, আর আগুন হলো সেই গন্তব্য, যেদিকে মানুষটি চলেছে। আয়াত তাকে বলছে আগুনে থাকা একজন, অথচ প্রশ্নটা তাকে জীবিত অবস্থায় পথ দেখানো নিয়েই।"
          },
          {
            "en": "Ibn Kathir reads the same words with another emphasis. Can you save one of whom Allah wrote that he is wretched, he asks, from what he is in, of misguidance and ruin? Here what the man would be saved from is his present state. Ibn Kathir then gives the reason: none guides him after Allah, because whomever Allah sends astray has no guide, and whomever He guides has none to lead him astray. The two readings sit side by side: at-Tabari looks to where the road ends, Ibn Kathir to where the man now stands, and both leave the guiding with Allah.",
            "bn": "ইবন কাসীর একই শব্দ পড়েন ভিন্ন দিকে জোর দিয়ে। তাঁর প্রশ্ন: আল্লাহ যার সম্পর্কে লিখে রেখেছেন যে সে হতভাগা, সে যে গোমরাহি আর ধ্বংসের মধ্যে আছে, তা থেকে কি তুমি তাকে বাঁচাতে পারবে? এখানে মানুষটিকে বাঁচানোর কথা তার বর্তমান অবস্থা থেকে। তারপর ইবন কাসীর কারণ বলেন: আল্লাহর পরে কেউ তাকে পথ দেখাতে পারে না, কারণ আল্লাহ যাকে পথহারা করেন তার কোনো পথপ্রদর্শক নেই, আর তিনি যাকে পথ দেখান তাকে পথহারা করার কেউ নেই। দুটি পাঠ পাশাপাশি থাকে। তাবারীর দৃষ্টি পথের শেষে, ইবন কাসীরের দৃষ্টি মানুষটি এখন যেখানে দাঁড়িয়ে সেখানে, আর দুজনেই হিদায়াতের ভার রাখেন আল্লাহর হাতে।"
          },
          {
            "en": "Al-Muyassar turns to the Messenger directly: there is no stratagem for you, O Messenger, in guiding him. Can you save one who is in the Fire? You are not able to do that. That last clause is almost word for word at-Tabari's. As-Sa'di keeps 'no stratagem for you in guiding him' and ends more firmly: you cannot save one who is in the Fire, la mahala, without question. Hila is a means or a contrivance, and the word rules out any device by which the Messenger ﷺ could bring a man to faith on his own.",
            "bn": "মুয়াসসার সরাসরি রাসূল ﷺ-কে সম্বোধন করেন: হে রাসূল, তার হিদায়াতের ব্যাপারে তোমার কোনো কৌশল নেই। আগুনে থাকা কাউকে কি তুমি বাঁচাতে পারবে? তুমি তা পারবে না। শেষ বাক্যটি প্রায় হুবহু তাবারীর কথা। সা'দীও বলেন, তার হিদায়াতে তোমার কোনো কৌশল নেই, তবে শেষ করেন আরও জোর দিয়ে: আগুনে থাকা একজনকে তুমি কিছুতেই বাঁচাতে পারবে না, লা মাহালা। হীলা মানে উপায় বা কৌশল। শব্দটি এমন সব উপায়ের সম্ভাবনা নাকচ করে দেয়, যা দিয়ে রাসূল ﷺ নিজের ক্ষমতায় কাউকে ঈমানে আনতে পারতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Eagerness It Answered",
          "bn": "যে আকুলতার জবাবে"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens his comment with the occasion: the Prophet ﷺ was eager for the faith of a people for whom wretchedness had already gone before from Allah, and this verse came down. He gives no chain and names no collection, so it stands here as his report. Ibn 'Abbas, as both al-Qurtubi and al-Baghawi relay him, said the verse means Abu Lahab and his offspring; al-Qurtubi's version adds those of the Prophet's clan who held back from faith. Neither gives a chain for this either. No hadith on 39:19 appears in any of the commentaries fetched for it.",
            "bn": "কুরতুবী তাঁর আলোচনা শুরু করেন নাযিলের প্রেক্ষাপট দিয়ে: নবী ﷺ এমন কিছু মানুষের ঈমানের জন্য আকুল ছিলেন, যাদের বেলায় আল্লাহর পক্ষ থেকে দুর্ভাগ্যের কথা আগেই স্থির হয়ে ছিল। তখন এ আয়াত নাযিল হয়। তিনি এর কোনো সনদ দেন না, কোনো হাদীসগ্রন্থের নামও নেন না, তাই এটি এখানে তাঁর বর্ণনা হিসেবেই থাকল। কুরতুবী ও বাগাভী দুজনেই ইবন আব্বাস (রাঃ) থেকে আনেন যে আয়াতের উদ্দেশ্য আবু লাহাব আর তার সন্তান। কুরতুবীর বর্ণনায় আরও আছে: নবী ﷺ-এর গোত্রের যারা ঈমান থেকে পিছিয়ে ছিল তারাও। এরও কোনো সনদ তাঁরা দেননি। এ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটিতে ৩৯:১৯ আয়াতের সঙ্গে যুক্ত কোনো হাদীস নেই।"
          },
          {
            "en": "Read with that occasion, the question is not a rebuke. The eagerness it answers was eagerness for people's guidance, and the verse does not fault it. It tells the Prophet ﷺ where the outcome lies, so that his care for them need not become a burden of results he was never given. Al-Muyassar's words, there is no stratagem for you, O Messenger, read in that light as relief. Calling people remained his task; whether anyone came to believe was never placed on him. The verse lifts a weight from him without lessening his care.",
            "bn": "এই প্রেক্ষাপটে পড়লে প্রশ্নটি তিরস্কার নয়। যে আকুলতার জবাবে এটি এসেছে, তা ছিল মানুষের হিদায়াতের জন্য আকুলতা, আর আয়াত তাতে কোনো দোষ ধরে না। আয়াত নবী ﷺ-কে জানিয়ে দেয় ফলাফল কার হাতে, যাতে মানুষের জন্য তাঁর মমতা এমন কোনো ফলাফলের বোঝা হয়ে না দাঁড়ায়, যা তাঁকে দেওয়াই হয়নি। মুয়াসসারের কথা, 'হে রাসূল, তোমার কোনো কৌশল নেই', এ আলোয় শোনায় সান্ত্বনার মতো। মানুষকে ডাকা তাঁর কাজ হিসেবেই থাকল, কে ঈমান আনবে তার দায় তাঁর উপর রাখা হয়নি। আয়াত তাঁর বোঝা হালকা করে, মমতা কমায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Verdict on the Living",
          "bn": "জীবিত মানুষের পরিণতি ঘোষণা নয়"
        },
        "p": [
          {
            "en": "Two limits follow. The reports name Abu Lahab and his offspring; that naming is theirs, and it is not this article's verdict on any family, clan or people. And since the commentators place the matter in the prior knowledge of Allah, no reader has access to it, so no reader may say of anyone alive that the word of punishment has come due on him. The verse describes what it describes, those the reports name and whoever fits its words in Allah's knowledge, and it licenses nothing against any living person or community.",
            "bn": "এখান থেকে দুটি সীমা বেরিয়ে আসে। বর্ণনাগুলো আবু লাহাব ও তার সন্তানের নাম নেয়। নামটা বর্ণনাগুলোর, কোনো পরিবার, গোত্র বা জনগোষ্ঠী সম্পর্কে এ প্রবন্ধের রায় নয়। আর তাফসীরকারেরা বিষয়টিকে রেখেছেন আল্লাহর পূর্বজ্ঞানে, যেখানে কোনো পাঠকের প্রবেশ নেই। তাই কোনো জীবিত মানুষ সম্পর্কে কোনো পাঠক বলতে পারেন না যে তার উপর শাস্তির বাণী অবধারিত হয়ে গেছে। আয়াত যা বর্ণনা করে তা-ই বর্ণনা করে: বর্ণনায় যাদের নাম এসেছে তাদের, আর আল্লাহর জ্ঞানে যারা এর কথার সঙ্গে মেলে তাদের। কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না।"
          },
          {
            "en": "What the verse gives a reader comes from where it stands. Just before it are those who listen and follow the best of what they hear; just after it, those who fear their Lord. Between them is a man on whom the word came due, in two of the glosses through persisting in error. A reader cannot see anyone else's end, but can notice what he himself keeps persisting in. And whoever calls others to the good can take the consolation given to the Prophet ﷺ: calling is his part, and guiding belongs to Allah.",
            "bn": "পাঠকের জন্য আয়াতের শিক্ষা আসে তার অবস্থান থেকে। ঠিক আগে আছে তারা, যারা কথা শোনে আর তার উত্তমটি মেনে চলে। ঠিক পরে আছে তারা, যারা রবকে ভয় করে। মাঝখানে এমন এক মানুষ, যার উপর বাণী অবধারিত হয়েছে, আর দুটি ব্যাখ্যায় তা হয়েছে ভ্রান্তিতে অটল থাকার কারণে। অন্য কারও পরিণতি আপনি দেখতে পান না, কিন্তু নিজে কিসের উপর অটল হয়ে আছেন, তা খেয়াল করতে পারেন। আর যিনি মানুষকে ভালোর দিকে ডাকেন, তিনি নবী ﷺ-কে দেওয়া সান্ত্বনাটুকু নিজের করে নিতে পারেন: ডাকা তাঁর কাজ, হিদায়াত আল্লাহর হাতে।"
          }
        ]
      }
    ]
  },
  "39:21": {
    "sections": [
      {
        "h": {
          "en": "From Promised Rivers to Rain",
          "bn": "প্রতিশ্রুত নহর থেকে বৃষ্টিতে"
        },
        "p": [
          {
            "en": "A-lam tara anna Allaha anzala min as-sama'i ma'an: do you not see that Allah sends down water from the sky? The verse comes straight after 39:20, which promised those who fear their Lord chambers built above chambers, with rivers flowing beneath them, and closed with the words: Allah does not fail in His promise. At-Tabari reads the question as spoken to the Prophet ﷺ: do you not see, O Muhammad. What it points to is already in view of anyone who has watched one season pass.",
            "bn": "আলাম তারা আন্নাল্লাহা আনযালা মিনাস সামায়ি মাআন: আপনি কি দেখেন না, আল্লাহ আকাশ থেকে পানি বর্ষণ করেন? আয়াতটি এসেছে ঠিক ৩৯:২০-এর পরে। সেখানে যারা তাদের রবকে ভয় করে, তাদের প্রতিশ্রুতি দেওয়া হয়েছে প্রাসাদের উপর নির্মিত প্রাসাদের, যার নিচ দিয়ে নহর বয়ে যায়। আয়াতটি শেষ হয়েছে এই কথায়: আল্লাহ প্রতিশ্রুতি ভঙ্গ করেন না। তাবারী প্রশ্নটিকে পড়েন নবী ﷺ-এর প্রতি সম্বোধন হিসেবে: হে মুহাম্মাদ, আপনি কি দেখেন না? যে জিনিসের দিকে প্রশ্নটি ইশারা করে, তা এমন যে-কারও চোখের সামনেই আছে, যে একটি মৌসুম পার হতে দেখেছে।"
          },
          {
            "en": "Al-Qurtubi makes the link to that promise explicit. Allah, he says, does not fail in His appointment to bring creation back to life and to separate the believer from the disbeliever, and He is able to do that just as He is able to send water down from the sky. On this reading the rain is brought in as evidence for the promise just made. Al-Qurtubi and al-Muyassar both gloss min as-sama' as from the clouds, and at-Tabari and al-Qurtubi both gloss the water as rain.",
            "bn": "কুরতুবী আগের আয়াতের প্রতিশ্রুতির সঙ্গে সম্পর্কটা খোলাখুলি দেখান। তিনি বলেন, সৃষ্টিকে আবার জীবিত করা আর মুমিন ও কাফিরকে আলাদা করার যে ওয়াদা, আল্লাহ তা ভঙ্গ করেন না। আকাশ থেকে পানি নামাতে তিনি যেমন সক্ষম, তেমনি সক্ষম এ কাজেও। এ পাঠে বৃষ্টির কথা আনা হয়েছে সদ্য দেওয়া প্রতিশ্রুতির প্রমাণ হিসেবে। কুরতুবী ও মুয়াসসার দুজনেই মিনাস সামা-র ব্যাখ্যা দেন মেঘ থেকে। আর তাবারী ও কুরতুবী দুজনেই বলেন, এখানে পানি মানে বৃষ্টি।"
          }
        ]
      },
      {
        "h": {
          "en": "Threaded Into the Ground",
          "bn": "মাটির ভেতরে চালিয়ে দেওয়া পানি"
        },
        "p": [
          {
            "en": "Fa-salakahu yanabi'a fi al-ard: and He threads it through the earth as springs. The commentators gloss the verb from two sides. At-Tabari has fa-ajrahu 'uyunan, He made it run as springs in the earth. Al-Muyassar and al-Baghawi have adkhalahu, He made it enter the earth, and al-Muyassar adds that He made it welling springs and running water. Al-Qurtubi joins the two: He made it enter the earth and settle there, and he cites the words of 23:18, fa-askannahu fi al-ard, and We lodged it in the earth.",
            "bn": "ফাসালাকাহু ইয়ানাবীআ ফিল আরদ: অতঃপর তিনি তা মাটির ভেতর দিয়ে ঝর্ণা করে চালিয়ে দেন। ক্রিয়াটির ব্যাখ্যা তাফসীরকারেরা দেন দুই দিক থেকে। তাবারী বলেন ফাআজরাহু উয়ূনান, অর্থাৎ তিনি তা মাটিতে ঝর্ণা হিসেবে প্রবাহিত করলেন। মুয়াসসার ও বাগাভী বলেন আদখালাহু, অর্থাৎ তিনি তা মাটির ভেতরে ঢুকিয়ে দিলেন। মুয়াসসার এর সঙ্গে যোগ করেন, তিনি তা বানালেন উৎসারিত ঝর্ণা আর বহমান পানি। কুরতুবী দুটোকে মিলিয়ে বলেন, তিনি তা মাটিতে ঢুকিয়ে সেখানে থিতু করে রাখলেন। সঙ্গে তিনি উদ্ধৃত করেন ২৩:১৮-এর শব্দ: ফাআসকান্নাহু ফিল আরদ, আর আমি তা মাটিতে স্থির করে রাখলাম।"
          },
          {
            "en": "As-Sa'di uses a third word, awda'ahu: He deposited it in the earth as a spring that is drawn out with ease. Yanabi' is the plural of yanbu'. At-Tabari defines it as what wells up from the earth; al-Qurtubi calls it a yaf'ul form from naba'a, to flow out, meaning a spring of water. Al-Baghawi glosses the plural as springs and wells. Read side by side, the glosses hold both movements of the water: it goes down and is kept, and it comes up again where people can reach it.",
            "bn": "সা'দী ব্যবহার করেন তৃতীয় একটি শব্দ, আওদাআহু: তিনি তা মাটিতে আমানতের মতো জমা রাখলেন, এমন ঝর্ণা হিসেবে যা সহজে তুলে আনা যায়। ইয়ানাবী শব্দটি ইয়ামবূ-এর বহুবচন। তাবারীর সংজ্ঞায় ইয়ামবূ হলো মাটি থেকে যা উথলে বের হয়। কুরতুবী বলেন, শব্দটি নাবাআ ধাতু থেকে ইয়াফঊল ওজনে গঠিত, যার অর্থ বেরিয়ে আসা, আর ইয়ামবূ মানে পানির ঝর্ণা। বাগাভী বহুবচনটির ব্যাখ্যা দেন ঝর্ণা ও কূপ বলে। ব্যাখ্যাগুলো পাশাপাশি রাখলে পানির দুটো চলাই ধরা পড়ে। পানি নিচে নামে আর জমা থাকে, তারপর আবার উঠে আসে সেখানে, যেখানে মানুষ তার নাগাল পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Spring Began as Rain",
          "bn": "প্রতিটি ঝর্ণার শুরু বৃষ্টিতে"
        },
        "p": [
          {
            "en": "Several of the early authorities said the same thing about the earth's water. At-Tabari reports ash-Sha'bi on this verse: every dampness and water in the earth came down from the sky. Al-Baghawi gives ash-Sha'bi's words without the dampness. Al-Qurtubi gives them from ash-Sha'bi and ad-Dahhak together, with an addition: it comes down from the sky to the rock, and from there the springs and wells are divided. Ibn Kathir gives the same statement from Sa'id ibn Jubayr and 'Amir ash-Sha'bi, and he cites 25:48: and We send down from the sky pure water.",
            "bn": "পৃথিবীর পানি নিয়ে প্রথম যুগের কয়েকজন আলেম একই কথা বলেছেন। এ আয়াতের আলোচনায় তাবারী শা'বী থেকে বর্ণনা করেন: মাটিতে যত আর্দ্রতা আর যত পানি আছে, সবই আকাশ থেকে নেমেছে। বাগাভী শা'বীর কথাটি আনেন আর্দ্রতার উল্লেখ ছাড়া। কুরতুবী কথাটি আনেন শা'বী ও দাহহাক দুজনের নামে, সঙ্গে একটি সংযোজন: পানি আকাশ থেকে নেমে পাথর পর্যন্ত পৌঁছায়, তারপর সেখান থেকে ঝর্ণা আর কূপগুলোতে ভাগ হয়ে যায়। ইবন কাসীর একই কথা আনেন সাঈদ ইবন জুবাইর ও আমির শা'বী থেকে, আর উদ্ধৃত করেন ২৫:৪৮: আর আমি আকাশ থেকে পবিত্র পানি বর্ষণ করি।"
          },
          {
            "en": "Ibn Kathir also relays, through a chain of Ibn Abi Hatim ending with 'Ikrima, a statement of Ibn 'Abbas: there is no water in the earth except what came down from the sky, but veins in the earth change it. From Sa'id ibn Jubayr he adds that its origin is snow, which piles up on the mountains, settles at their base, and the springs flow out from below them. In his own words, the water lies hidden in the earth once it comes down; Allah then directs it through the earth as He wills and brings it out as springs, small and large, according to the need for them.",
            "bn": "ইবন কাসীর ইবন আবী হাতিমের একটি সনদে, যা ইকরিমা হয়ে পৌঁছেছে, ইবন আব্বাস (রাঃ)-এর একটি উক্তিও আনেন: মাটিতে এমন কোনো পানি নেই যা আকাশ থেকে নামেনি, তবে মাটির ভেতরের শিরাগুলো তাকে বদলে দেয়। সাঈদ ইবন জুবাইর থেকে তিনি আরও আনেন, এ পানির মূল হলো বরফ। বরফ পাহাড়ের উপর জমে, পাহাড়ের তলায় গিয়ে থিতু হয়, আর তার নিচ থেকে ঝর্ণা বেরিয়ে আসে। ইবন কাসীরের নিজের ভাষায়, পানি নামার পর মাটির ভেতরে লুকিয়ে থাকে। তারপর আল্লাহ যেভাবে চান মাটির নানা অংশে তা চালিয়ে দেন, আর প্রয়োজন অনুযায়ী ছোট-বড় ঝর্ণা হিসেবে বের করে আনেন।"
          },
          {
            "en": "Ma'arif al-Qur'an dwells on the storing. Sending water down is a great blessing, it says, but the arrangement to keep it underground matters as much; without it people would benefit only while it rained or a few days after. It describes water gathering in ponds and reservoirs, held as ice on mountain peaks, travelling through veins in the mountains to emerge as streams, and flowing on underground where a well can reach it. These are the commentators' own descriptions; this article adds no claim of its own about how water moves beneath the ground.",
            "bn": "মাআরিফুল কুরআন জমিয়ে রাখার দিকটায় বেশি সময় দেয়। সেখানে বলা হয়েছে, আকাশ থেকে পানি নামানো বড় নিয়ামত, কিন্তু সে পানি মাটির নিচে ধরে রাখার ব্যবস্থাও সমান জরুরি। তা না হলে মানুষ পানির উপকার পেত কেবল বৃষ্টির সময়টুকু, কিংবা তার পরের কয়েক দিন। মাআরিফুল কুরআন বর্ণনা করে, কিছু পানি জমে পুকুর আর জলাধারে, কিছু বরফ হয়ে থাকে পাহাড়ের চূড়ায়, পাহাড়ের শিরা বেয়ে নেমে আসে ঝরনাধারা হয়ে, আর বাকিটা বয়ে চলে মাটির নিচে, যেখানে কূপ খুঁড়ে নাগাল পাওয়া যায়। এগুলো তাফসীরকারদের নিজেদের বর্ণনা। মাটির নিচে পানি কীভাবে চলে, সে বিষয়ে এ লেখা নিজের পক্ষ থেকে কোনো দাবি যোগ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Water, Many Colours",
          "bn": "এক পানি, বহু রং"
        },
        "p": [
          {
            "en": "Thumma yukhriju bihi zar'an mukhtalifan alwanuhu: then He brings out by it crops of differing colours. Ibn Kathir specifies the water as both what came down from the sky and what welled up from the earth. On the colours the commentators read in different directions. At-Tabari takes them as kinds: wheat, barley, sesame, rice and the like; as-Sa'di's list is wheat, maize, barley and rice. Al-Qurtubi and al-Baghawi take them as actual colours, red, yellow and green, with al-Qurtubi adding blue and blossom.",
            "bn": "সুম্মা ইউখরিজু বিহী যারআন মুখতালিফান আলওয়ানুহু: তারপর তিনি তা দিয়ে বের করেন নানা রঙের ফসল। ইবন কাসীর বলে দেন, এখানে পানি মানে আকাশ থেকে যা নেমেছে আর মাটি থেকে যা উথলে উঠেছে, দুটোই। রং নিয়ে তাফসীরকারেরা ভিন্ন ভিন্ন দিকে গেছেন। তাবারী রংকে পড়েন প্রকার হিসেবে: গম, যব, তিল, ধান আর এ জাতীয় ফসল। সা'দীর তালিকায় আছে গম, ভুট্টা, যব আর ধান। কুরতুবী ও বাগাভী রংকে পড়েন আসল রং হিসেবে: লাল, হলুদ, সবুজ। কুরতুবী এর সঙ্গে যোগ করেন নীল রং আর ফুল।"
          },
          {
            "en": "Ibn Kathir widens the word further: their shapes, tastes, smells and uses. Al-Qurtubi adds that zar' here is a generic noun, meaning many crops of many sorts. Ma'arif al-Qur'an makes a grammatical point of its own. Mukhtalifan stands as a hal, a word describing a state, and it says this denotes change: as the crops grow and ripen, their colours keep turning from one to the next. So the colours are read as kinds side by side, as hues across a field, and as one field's changing colour through its season.",
            "bn": "ইবন কাসীর শব্দটিকে আরও প্রশস্ত করেন: ফসলের আকার, স্বাদ, গন্ধ আর উপকারিতা, সবই এর মধ্যে পড়ে। কুরতুবী বলেন, এখানে যার শব্দটি জাতিবাচক, অর্থাৎ নানা ধরনের অনেক ফসল। মাআরিফুল কুরআন নিজের দিক থেকে একটি ব্যাকরণের কথা তোলে। মুখতালিফান শব্দটি এসেছে হাল হিসেবে, অর্থাৎ অবস্থা বোঝানো শব্দ হিসেবে, আর মাআরিফুল কুরআনের মতে এটি পরিবর্তন বোঝায়। ফসল যত বাড়ে আর পাকে, তার রং এক রং থেকে আরেক রঙে বদলাতে থাকে। তাহলে রংকে পড়া হয়েছে তিনভাবে: পাশাপাশি নানা প্রকার, মাঠজুড়ে নানা রং, আর একই মাঠের মৌসুমজুড়ে বদলে যাওয়া রং।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verb Shared With Anger",
          "bn": "রাগের সঙ্গে ভাগ করা ক্রিয়া"
        },
        "p": [
          {
            "en": "Thumma yahiju fa-tarahu musfarran: then it dries and you see it turned yellow. At-Tabari explains the verb from usage: when the green in a land dries and withers, it is said hajat al-ard, and of a crop, haja az-zar'. Al-Qurtubi gives al-Asma'i, through al-Mubarrad, saying hajat al-ard when its plants turn back and depart, and al-Jawhari saying haja an-nabt, the plant dried. Al-Jawhari's entry goes on: the same verb gives haja ha'ijuhu, his anger flared up, and hada'a ha'ijuhu, his fury settled.",
            "bn": "সুম্মা ইয়াহীজু ফাতারাহু মুসফাররা: তারপর তা শুকিয়ে যায়, আর আপনি দেখেন তা হলুদ হয়ে গেছে। তাবারী ক্রিয়াটির ব্যাখ্যা দেন আরবদের ব্যবহার থেকে। কোনো জমির সবুজ শুকিয়ে নেতিয়ে পড়লে বলা হয় হাজাতিল আরদ, আর ফসলের বেলায় হাজায যার। কুরতুবী মুবাররাদের সূত্রে আসমাঈর কথা আনেন: জমির গাছপালা যখন মুখ ফিরিয়ে বিদায় নেয়, তখন বলা হয় হাজাতিল আরদ। জাওহারীর কথাও আনেন: হাজান নাবত, অর্থাৎ গাছ শুকিয়ে গেল। জাওহারী আরও বলেন, একই ক্রিয়া থেকে আসে হাজা হায়িজুহু, অর্থাৎ তার রাগ জ্বলে উঠল, আর হাদাআ হায়িজুহু, অর্থাৎ তার উত্তেজনা থিতিয়ে গেল।"
          },
          {
            "en": "Ibn Kathir describes the stage as the crop passing from its freshness and youth into middle age, and the yellow as the colour of a plant that dryness has mixed with. As-Sa'di names two occasions for it: when the crop reaches its completion, or when some blight strikes it. Between the verb and the colour comes fa-tarahu, and you see it. The verse opened by asking about seeing, and here it sets the listener before the field again.",
            "bn": "ইবন কাসীর এ পর্যায়টিকে বর্ণনা করেন এভাবে: ফসল তার সতেজতা আর যৌবন পেরিয়ে মাঝবয়সে পৌঁছায়। আর হলুদ রং হলো সেই গাছের রং, যার ভেতরে শুষ্কতা মিশে গেছে। সা'দী এর দুটি উপলক্ষের কথা বলেন: ফসল যখন পূর্ণতায় পৌঁছায়, অথবা যখন কোনো রোগবালাই তাকে আক্রমণ করে। ক্রিয়া আর রঙের মাঝখানে আসে ফাতারাহু, অর্থাৎ আপনি তা দেখেন। আয়াতটি শুরু হয়েছিল দেখা নিয়ে প্রশ্ন দিয়ে। এখানে এসে আয়াত শ্রোতাকে আবার মাঠের সামনে দাঁড় করিয়ে দেয়।"
          },
          {
            "en": "Thumma yaj'aluhu hutaman: then He makes it debris. At-Tabari defines hutam as the crumbled fragments of straw and dry grass: once the crop has dried, Allah makes it broken bits. Al-Qurtubi derives it from tahattama al-'ud, said of wood that crumbles from dryness. Ibn Kathir says it returns to dryness and breaks apart. The verb is active, with Allah as its subject. He who sent the rain down is He who brings the crop to its end.",
            "bn": "সুম্মা ইয়াজআলুহু হুতামা: তারপর তিনি তাকে খড়কুটো বানিয়ে দেন। তাবারীর সংজ্ঞায় হুতাম হলো খড় আর শুকনো ঘাসের গুঁড়ো টুকরো। ফসল শুকিয়ে যাওয়ার পর আল্লাহ তাকে ভাঙা টুকরোয় পরিণত করেন। কুরতুবী শব্দটিকে টেনে আনেন তাহাত্তামাল ঊদ থেকে, যা বলা হয় শুষ্কতায় গুঁড়িয়ে যাওয়া কাঠের বেলায়। ইবন কাসীর বলেন, ফসল আবার শুকিয়ে ভেঙে পড়ে। এখানে কাজটি করছেন আল্লাহ নিজে। যিনি বৃষ্টি নামিয়েছিলেন, ফসলকে শেষ পরিণতিতে পৌঁছান তিনিই।"
          }
        ]
      },
      {
        "h": {
          "en": "Readings Drawn From the Field",
          "bn": "মাঠের ছবির তিন অর্থ"
        },
        "p": [
          {
            "en": "The commentators draw the picture towards more than one meaning. Al-Qurtubi's own summary is that whoever is able to do this is able to bring creation back. At-Tabari says the people of intellect learn from it that He who did this will not find it hard to bring about whatever He wills, and to give life to those of His creation who perished after their death, restoring them as they were, just as He did with the earth after its death when He sent water on it. As-Sa'di says the same: He revives the dead as He revived the earth.",
            "bn": "মাঠের এ ছবিকে তাফসীরকারেরা একাধিক অর্থের দিকে টেনে নেন। কুরতুবীর নিজের সারকথা: যিনি এ কাজ করতে পারেন, তিনি সৃষ্টিকে আবার ফিরিয়ে আনতেও পারেন। তাবারী বলেন, বোধসম্পন্ন মানুষ এ থেকে শেখে যে, যিনি এ কাজ করেছেন, তাঁর পক্ষে যা ইচ্ছা তা সৃষ্টি করা কঠিন নয়। তাঁর সৃষ্টির যারা মারা গেছে, মৃত্যুর পর তাদের আগের মতো করে জীবিত করাও কঠিন নয়, ঠিক যেমন মরে যাওয়া জমিতে তিনি পানি পাঠিয়ে তাকে জীবিত করেছেন। সা'দীও একই কথা বলেন: তিনি মৃতকে জীবিত করেন, যেমন জীবিত করেছেন মরা মাটিকে।"
          },
          {
            "en": "Al-Qurtubi then gives two further readings, each introduced with qila, it has been said, and without naming who said them. In the first, the verse is a likeness for the Qur'an and hearts: Allah sends the Qur'an down from the sky and threads it into the hearts of the believers, bringing out a religion of differing colours, some of it better than the rest. The believer increases in faith and certainty, while whoever has a sickness in his heart withers, as the crop withers. In the second, it is a likeness for this world, which yellows after its splendour as a green plant does.",
            "bn": "এরপর কুরতুবী আরও দুটি পাঠ আনেন। দুটোই শুরু করেন কীলা, অর্থাৎ 'বলা হয়েছে' দিয়ে, কে বলেছেন তা উল্লেখ করেন না। প্রথম পাঠে আয়াতটি কুরআন আর হৃদয়ের উপমা। আল্লাহ আকাশ থেকে কুরআন নাযিল করেন আর মুমিনদের হৃদয়ে তা প্রবেশ করিয়ে দেন। তা থেকে বের হয় নানা রঙের দ্বীন, যার কিছু অংশ অন্য অংশের চেয়ে উত্তম। মুমিনের ঈমান ও ইয়াকীন বাড়তে থাকে। আর যার অন্তরে রোগ আছে, সে শুকিয়ে যায় যেমন ফসল শুকিয়ে যায়। দ্বিতীয় পাঠে আয়াতটি দুনিয়ার উপমা: সবুজ গাছ যেমন হলুদ হয়ে যায়, দুনিয়াও তেমনি তার জৌলুসের পর ম্লান হয়ে যায়।"
          },
          {
            "en": "The first of those readings sorts hearts into those that grow and those that wither. That is a description the commentary offers of a likeness; it licenses no reader to name any living person or community as a withered heart. The verse opened with a question about seeing, and the likeness is best turned the same way: towards the state of one's own heart, and what the Qur'an has been bringing out in it.",
            "bn": "প্রথম পাঠটি হৃদয়কে দুই ভাগে ভাগ করে: যে হৃদয় বেড়ে ওঠে, আর যে হৃদয় শুকিয়ে যায়। এটা একটি উপমার ব্যাখ্যায় তাফসীরের দেওয়া বর্ণনা মাত্র। কোনো জীবিত মানুষ বা সম্প্রদায়কে শুকিয়ে যাওয়া হৃদয় বলে দাগিয়ে দেওয়ার অনুমতি এটি কোনো পাঠককে দেয় না। আয়াতটি শুরু হয়েছিল দেখা নিয়ে একটি প্রশ্ন দিয়ে। উপমাটিকেও তাই একইভাবে ফেরানো ভালো: নিজের হৃদয়ের অবস্থার দিকে, আর কুরআন সেখানে কী ফলাচ্ছে তার দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Green Youth, Yellow Age",
          "bn": "সবুজ যৌবন, হলুদ বার্ধক্য"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the closing words through the second of those likenesses. The people of understanding, he says, are those who take the reminder and learn from it that this world is like this: green, fresh and lovely, then it turns into a withered old woman; the young man becomes a frail, aged old man; and after all of that comes death. Fortunate, he says, is whoever finds his state after it turning to good. The abridged English edition of his commentary heads the passage The Parable of the Life of this World.",
            "bn": "ইবন কাসীর আয়াতের শেষ কথাগুলো পড়েন দ্বিতীয় উপমাটির আলোয়। তিনি বলেন, বোধসম্পন্ন মানুষ তারাই, যারা এ থেকে উপদেশ নেয় আর শেখে যে দুনিয়া এমনই। আজ সবুজ, সতেজ, সুন্দর, কাল হয়ে যায় জীর্ণ এক বৃদ্ধা। যুবক হয়ে যায় দুর্বল, ন্যুব্জ বুড়ো। আর এ সবের পরে আসে মৃত্যু। তাঁর কথায়, সৌভাগ্যবান সে-ই, মৃত্যুর পর যার অবস্থা কল্যাণের দিকে যায়। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এ অংশের শিরোনাম দিয়েছে দুনিয়ার জীবনের উপমা।"
          },
          {
            "en": "He adds that Allah often likens the life of this world to the water He sends from the sky, by which crops and fruits grow before becoming debris, and he cites 18:45. The same three stages, with the same words yahij, musfarran and hutaman, recur in 57:20. In 39:21 the likeness is told without its label: the verse never says this world is meant. It shows a field from rain to chaff and leaves its listener, if he has understanding, to make the comparison himself.",
            "bn": "তিনি আরও বলেন, আল্লাহ প্রায়ই দুনিয়ার জীবনকে তুলনা করেন আকাশ থেকে নামানো পানির সঙ্গে, যা দিয়ে ফসল আর ফলমূল জন্মায়, তারপর তা খড়কুটো হয়ে যায়। এর প্রমাণে তিনি উদ্ধৃত করেন ১৮:৪৫। একই তিনটি ধাপ, একই শব্দে, ইয়াহীজু, মুসফাররা আর হুতামা, আবার এসেছে ৫৭:২০-এ। কিন্তু ৩৯:২১-এ উপমাটি এসেছে কোনো নাম ছাড়া। আয়াত কোথাও বলে না যে এখানে দুনিয়ার কথা বোঝানো হচ্ছে। আয়াত শুধু বৃষ্টি থেকে খড়কুটো পর্যন্ত একটি মাঠ দেখায়, আর তুলনাটা টানার ভার ছেড়ে দেয় শ্রোতার উপর, যদি তার বোধ থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Shown the Field",
          "bn": "যাদের সামনে মাঠ রাখা হলো"
        },
        "p": [
          {
            "en": "Inna fi dhalika la-dhikra li-uli al-albab: indeed in that is a reminder for people of understanding. At-Tabari glosses it as a reminder and an admonition for people of intellect and good sense, who reflect on it; al-Muyassar says for people of sound minds. The phrase uli al-albab closed 39:18 as well, describing those who listen to speech and follow the best of it. Three verses on, the same people are shown a field.",
            "bn": "ইন্না ফী যালিকা লাযিকরা লিউলিল আলবাব: নিশ্চয়ই এতে বোধসম্পন্ন মানুষের জন্য উপদেশ আছে। তাবারী এর ব্যাখ্যা দেন এভাবে: বুদ্ধি ও বিবেচনার অধিকারী মানুষের জন্য স্মরণ আর নসীহত, যারা এ নিয়ে চিন্তা করে। মুয়াসসার বলেন, সুস্থ বিবেকের অধিকারীদের জন্য। উলুল আলবাব শব্দবন্ধটি দিয়ে ৩৯:১৮-ও শেষ হয়েছিল। সেখানে বলা হয়েছিল তাদের কথা, যারা কথা মন দিয়ে শোনে আর তার মধ্যে যা উত্তম তা মেনে চলে। এর তিনটি আয়াত পরে সেই একই মানুষদের সামনে রাখা হলো একটি ফসলের মাঠ।"
          },
          {
            "en": "As-Sa'di lists what they are reminded of: their Lord's care and mercy towards His servants, in making this water easy for them and storing it in the earth's storehouses as their needs require; the completeness of His power, in reviving the dead as He revived the earth; and that He who does this is He who deserves worship. He closes with a prayer: O Allah, make us among the people of understanding. Ma'arif al-Qur'an calls these visible signs that can lead a person to the reality behind his own creation and to recognise his Creator and Master.",
            "bn": "সা'দী গুনে দেখান, তাদের কী কী মনে করিয়ে দেওয়া হয়। প্রথমত, বান্দাদের প্রতি তাদের রবের যত্ন আর রহমত: তিনি এ পানি তাদের জন্য সহজলভ্য করেছেন, আর তাদের প্রয়োজন অনুযায়ী মাটির ভাণ্ডারে জমা করে রেখেছেন। দ্বিতীয়ত, তাঁর পরিপূর্ণ কুদরত: তিনি মৃতকে জীবিত করেন, যেমন জীবিত করেছেন মাটিকে। তৃতীয়ত, যিনি এ কাজ করেন, ইবাদতের হকদার কেবল তিনিই। সা'দী শেষ করেন একটি দোয়া দিয়ে: হে আল্লাহ, আমাদের বোধসম্পন্ন মানুষদের অন্তর্ভুক্ত করুন। মাআরিফুল কুরআন এগুলোকে বলে চোখে দেখা নিদর্শন, যা মানুষকে তার নিজের সৃষ্টির পেছনের সত্যের দিকে নিয়ে যেতে পারে, আর চিনিয়ে দিতে পারে তার স্রষ্টা ও মালিককে।"
          },
          {
            "en": "The next verse, 39:22, sets the one whose breast Allah has opened to Islam, walking on a light from his Lord, against those whose hearts are hardened against the remembrance of Allah. None of the commentaries fetched for this verse attaches a hadith to it, and none gives an occasion of revelation. The verse asks only that the reader look at the next rain, the next spring and the next yellow field, and remember.",
            "bn": "পরের আয়াত ৩৯:২২ মুখোমুখি দাঁড় করায় দুই ধরনের মানুষকে। একজনের বুক আল্লাহ ইসলামের জন্য খুলে দিয়েছেন, সে চলে তার রবের দেওয়া আলোয়। অন্যদের হৃদয় আল্লাহর জিকিরের ব্যাপারে কঠিন হয়ে গেছে। এ আয়াতের জন্য সংগৃহীত তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, আর কোনোটিই নাযিলের কোনো প্রেক্ষাপট দেয়নি। আয়াত শুধু চায়, পাঠক পরের বৃষ্টি, পরের ঝর্ণা আর পরের হলুদ মাঠের দিকে তাকাক, আর মনে রাখুক।"
          }
        ]
      }
    ]
  },
  "39:22": {
    "sections": [
      {
        "h": {
          "en": "Ten Words to Each Side",
          "bn": "দুই পক্ষের জন্য দশ শব্দ"
        },
        "p": [
          {
            "en": "Afa-man sharaha llahu sadrahu lil-islam fa-huwa 'ala nurin min rabbihi: is he, then, whose breast Allah has opened to Islam, so that he is upon a light from his Lord...? The verse before it, 39:21, showed rain, springs and a field turning yellow, and called them a reminder for people of understanding. This verse asks about the heart that such a reminder has to enter. Ma'arif al-Qur'an explains the opened breast in the same terms: a heart able to take lessons from Allah's signs in the heavens, the earth and a person's own creation, and from what He revealed as scripture and injunctions.",
            "bn": "আফামান শারাহাল্লাহু সাদরাহু লিল-ইসলাম ফাহুয়া আলা নূরিম মির রাব্বিহী: আল্লাহ যার বুক ইসলামের জন্য খুলে দিয়েছেন, ফলে সে তার রবের দেওয়া এক আলোর উপর আছে, সে কি...? ঠিক আগের আয়াত ৩৯:২১ দেখিয়েছে বৃষ্টি, ঝর্ণা আর হলুদ হয়ে আসা ফসলের মাঠ, আর বলেছে এতে বোধসম্পন্ন মানুষের জন্য উপদেশ আছে। এ আয়াত প্রশ্ন তোলে সেই অন্তর নিয়ে, যেখানে এমন উপদেশকে ঢুকতে হয়। মাআরিফুল কুরআনও খোলা বুকের অর্থ করে এভাবেই: এমন অন্তর, যা আসমানে, যমীনে আর মানুষের নিজের সৃষ্টিতে আল্লাহর নিদর্শন দেখে শিক্ষা নিতে পারে। শিক্ষা নিতে পারে তাঁর নাযিল করা কিতাব ও বিধান থেকেও।"
          },
          {
            "en": "In Arabic the verse has twenty words, and they divide evenly. Ten belong to the man whose breast was opened; ten belong to the hardened hearts and the straying they are in. The first side is one man, with his breast and his Lord; the second is plural, their hearts. Al-Qurtubi relays several names for that first man: 'Ali and Hamza, 'Umar, 'Ammar ibn Yasir (RA), or the Prophet ﷺ himself. Then he says the verse is general, for everyone whose breast Allah has opened by creating faith in him.",
            "bn": "আরবিতে আয়াতটি বিশ শব্দের, আর শব্দগুলো সমান দুই ভাগে পড়ে। দশটি তার জন্য, যার বুক খুলে দেওয়া হয়েছে। বাকি দশটি কঠিন অন্তরগুলো আর তাদের বিভ্রান্তির জন্য। প্রথম পক্ষে মাত্র একজন মানুষ: তার বুক, তার রব। দ্বিতীয় পক্ষে অনেকে: তাদের অন্তর। প্রথম মানুষটি কে, তা নিয়ে কুরতুবী কয়েকটি নাম আনেন: আলী ও হামযা (রাঃ), উমর (রাঃ), আম্মার ইবন ইয়াসির (রাঃ), অথবা স্বয়ং নবী ﷺ। তারপর তিনি বলেন, আয়াতটি সবার বেলায় খাটে। ঈমান সৃষ্টি করে আল্লাহ যারই বুক খুলে দিয়েছেন, সে এর মধ্যে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Opening Lets In",
          "bn": "খোলা বুকে যা জায়গা পায়"
        },
        "p": [
          {
            "en": "The word sharh, opening and widening, is worked through in the reflections on 6:125 and 94:1. What belongs to this verse is what its commentators say the breast was opened for. At-Tabari names four things: knowing Allah, acknowledging His oneness, yielding to His lordship, and submitting in obedience to Him. Al-Baghawi says it was widened to accept the truth. The Muyassar says Allah widened the man's breast, and so he was happy in accepting Islam, submitting to it and believing in it.",
            "bn": "শারহ মানে খোলা, প্রশস্ত করা। শব্দটির বিস্তারিত আলোচনা আছে ৬:১২৫ ও ৯৪:১ আয়াতের লেখায়। এ আয়াতের নিজের কথা হলো, তাফসীরকারেরা এখানে বলেছেন বুকটা খোলা হয়েছে কিসের জন্য। তাবারী চারটি জিনিসের নাম নেন: আল্লাহকে চেনা, তিনি এক বলে স্বীকার করা, তাঁর রুবুবিয়্যাতের সামনে নত হওয়া, আর বিনয়ের সঙ্গে তাঁর আনুগত্য করা। বাগাভী বলেন, বুক প্রশস্ত হয়েছে সত্য কবুল করার জন্য। মুয়াসসারের কথায়, আল্লাহ তার বুক প্রশস্ত করেছেন, তাই ইসলাম কবুল করে, তা মেনে নিয়ে আর তার উপর ঈমান এনে সে সুখী হয়েছে।"
          },
          {
            "en": "As-Sa'di looks at what the wide breast does. It has grown roomy enough to receive Allah's rulings and to act on them, and its owner is open-hearted, content, and clear about his own affair. In his description the room and the contentment come together with the acting. So a person need not wait for a feeling to know how wide his breast is. A command of Allah arrives, about money, or speech, or an hour of sleep given up for prayer. Does it find a place ready, or does it have to push its way in?",
            "bn": "সা'দী দেখেন, প্রশস্ত বুক কী করে। আল্লাহর বিধান গ্রহণ করার আর তার উপর আমল করার জায়গা সেখানে হয়েছে। মানুষটির মন খোলা, চোখ জুড়ানো, নিজের ব্যাপারে তার দৃষ্টি পরিষ্কার। তাঁর বর্ণনায় প্রশস্ততা আর তৃপ্তির সঙ্গে আমলও আছে। তাই বুক কতটা খুলেছে, তা বুঝতে বিশেষ কোনো অনুভূতির জন্য বসে থাকতে হয় না। আল্লাহর একটি হুকুম এল, টাকাপয়সা নিয়ে, কথা বলা নিয়ে, কিংবা নামাজের জন্য এক ঘণ্টা ঘুম ছেড়ে দেওয়া নিয়ে। সে হুকুম কি এসে তৈরি জায়গা পায়, নাকি তাকে ঠেলে ঢুকতে হয়?"
          }
        ]
      },
      {
        "h": {
          "en": "Before Islam, or After It",
          "bn": "ইসলামের আগে, নাকি পরে"
        },
        "p": [
          {
            "en": "When does the opening happen? Al-Qurtubi sets two early explanations side by side. Ibn 'Abbas (RA) said that Allah widened the man's breast for Islam until it took firm hold there. As-Suddi said that He widened it by Islam, for joy in it and rest in it. From this al-Qurtubi draws a consequence. On as-Suddi's wording, the opening can only come after Islam. On that of Ibn 'Abbas, it may come before. He reports both and does not choose between them.",
            "bn": "বুক খোলে কখন? কুরতুবী আগের যুগের দুটি ব্যাখ্যা পাশাপাশি রাখেন। ইবন আব্বাস (রাঃ) বলেছেন, আল্লাহ ইসলামের জন্য তার বুক প্রশস্ত করেছেন, শেষে ইসলাম সেখানে দৃঢ় হয়ে বসেছে। সুদ্দী বলেছেন, আল্লাহ ইসলাম দিয়েই তার বুক প্রশস্ত করেছেন, যাতে সে তাতে আনন্দ পায়, প্রশান্তি পায়। এখান থেকে কুরতুবী একটা ফল বের করেন। সুদ্দীর কথা ধরলে বুক খোলে কেবল ইসলামের পরে। ইবন আব্বাস (রাঃ)-এর কথা ধরলে তা ইসলামের আগেও হতে পারে। কুরতুবী দুটিই বর্ণনা করেন, কোনোটি বেছে নেন না।"
          },
          {
            "en": "The difference rests on one small word: for Islam, or by Islam. The verse itself has lil-islam, for Islam. At-Tabari also carries as-Suddi's explanation, through a chain, and there it says only that He widened his breast for Islam, with nothing about joy and rest; so the view that it comes only after rests on the wording al-Qurtubi relays. Read together, which is this article's own step, the two sayings can speak to people at different points: someone still on the way in, for whom room is being made, and someone already inside, who has found Islam itself the wider place.",
            "bn": "পার্থক্যটা দাঁড়িয়ে আছে ছোট একটি শব্দের উপর: ইসলামের জন্য, নাকি ইসলাম দিয়ে। আয়াতের নিজের শব্দ লিল-ইসলাম, ইসলামের জন্য। সুদ্দীর ব্যাখ্যা তাবারীও সনদসহ এনেছেন। সেখানে আছে শুধু এটুকু: আল্লাহ ইসলামের জন্য তার বুক প্রশস্ত করেছেন। আনন্দ আর প্রশান্তির কথা সেখানে নেই। তাই 'কেবল ইসলামের পরে' মতটি দাঁড়ায় কুরতুবীর আনা শব্দের উপর। একসঙ্গে পড়লে, আর এভাবে পড়া এ লেখার নিজের কাজ, কথা দুটি পথের দুই জায়গার মানুষকে কিছু বলতে পারে। একজন এখনো আসছে, তার ভেতরে জায়গা তৈরি হচ্ছে। আরেকজন এসে গেছে, আর ইসলামকেই সে পেয়েছে আরও প্রশস্ত জায়গা হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Upon a Light From His Lord",
          "bn": "রবের দেওয়া আলোর উপর"
        },
        "p": [
          {
            "en": "Fa-huwa 'ala nurin min rabbihi: so he is upon a light from his Lord. The light is explained in several ways. At-Tabari: he has clear sight and certainty about what he is upon, because the truth has lit up his heart. Qatada: it is the Book of Allah. As-Suddi says guidance, and al-Qurtubi's own gloss is guidance from his Lord; the Muyassar has both, clear sight of his affair and guidance. As-Sa'di says that clear sight of his own affair is what the words mean. None of them argues against another.",
            "bn": "ফাহুয়া আলা নূরিম মির রাব্বিহী: তাই সে তার রবের দেওয়া এক আলোর উপর। এই আলোর ব্যাখ্যা একাধিক। তাবারী বলেন, সত্য তার অন্তরকে আলোকিত করেছে, তাই যে পথে সে আছে তা নিয়ে তার স্পষ্ট দৃষ্টি আর ইয়াকীন আছে। কাতাদা বলেন, এ হলো আল্লাহর কিতাব। সুদ্দী বলেন হিদায়াত, আর কুরতুবীর নিজের ব্যাখ্যাও রবের দেওয়া হিদায়াত। মুয়াসসার দুটিই রাখে: নিজের ব্যাপারে স্পষ্ট দৃষ্টি আর হিদায়াত। সা'দীর মতে, নিজের ব্যাপারে এই স্পষ্ট দৃষ্টিই কথাটির উদ্দেশ্য। তাঁদের কেউ অন্যের মত খণ্ডন করেন না।"
          },
          {
            "en": "They also say how the light shows. For at-Tabari, it is why the man follows Allah's command and stops at what He has forbidden, in what pleases Him. Qatada says of the Book that the believer takes from it and ends at it. Ibn Kathir sets 6:122 beside the verse, where a man who was dead is given life and a light by which he walks among people. Both times the light is Allah's gift, and here it shows in where a person goes and where he stops.",
            "bn": "আলোটা কীভাবে প্রকাশ পায়, সে কথাও তাঁরা বলেন। তাবারীর ভাষায়, এ আলোর কারণেই মানুষটি আল্লাহর হুকুম মেনে চলে, তাঁর নিষেধের সামনে থেমে যায়, আর তাঁর সন্তুষ্টির পথে থাকে। কাতাদা আল্লাহর কিতাব সম্পর্কে বলেন, মুমিন তা থেকেই নেয়, আর তার কাছে গিয়েই থামে। ইবন কাসীর আয়াতটির পাশে রাখেন ৬:১২২, যেখানে মৃত এক মানুষ জীবন পায়, আর পায় এমন আলো যা নিয়ে সে মানুষের মাঝে চলে। দুই জায়গাতেই আলো আল্লাহর দান। আর এখানে তা চেনা যায় মানুষ কোন দিকে যায় আর কোথায় থামে, তা দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Woe in the Answer's Place",
          "bn": "জবাবের জায়গায় ধ্বংসের কথা"
        },
        "p": [
          {
            "en": "The question breaks off before its second half, as it does at 39:19 and 39:24, where the form is discussed. At-Tabari gives two reasons for the silence here: the listeners know what is meant, and the woe on the hardened stands where the other man would have been named. His own completion runs: like a man whose heart Allah has hardened, emptied of His remembrance, and made too narrow to hear the truth, follow guidance or do what is right. Mujahid's answer is shorter: a man whose breast is opened is not like a man whose heart is hard.",
            "bn": "প্রশ্নটি দ্বিতীয় অর্ধেকে পৌঁছানোর আগেই থেমে যায়। ৩৯:১৯ ও ৩৯:২৪ আয়াতেও তা-ই হয়, আর এই ধরনটির আলোচনা সেখানেই আছে। এখানকার নীরবতার দুটি কারণ দেখান তাবারী। শ্রোতারা জানেন কী বোঝানো হচ্ছে, আর দ্বিতীয় মানুষটির কথা যেখানে আসার ছিল, সেখানে এসেছে কঠিন অন্তরের জন্য ধ্বংসের কথা। বাকি অর্ধেক তিনি নিজে পূরণ করেন এভাবে: সে কি ওই ব্যক্তির মতো, যার অন্তর আল্লাহ কঠিন করে দিয়েছেন, তাঁর জিকির থেকে খালি করে দিয়েছেন, আর এত সংকীর্ণ করেছেন যে তা সত্য শোনে না, হিদায়াত মানে না, ঠিক কাজ করে না? মুজাহিদের জবাব ছোট: যার বুক খোলা, সে কঠিন অন্তরের মানুষের মতো নয়।"
          },
          {
            "en": "Who did the hardening? The verse says that Allah opened the breast; of the other hearts it says only that they are hard. At-Tabari, al-Baghawi and al-Qurtubi complete the sense by saying that Allah hardened them. As-Sa'di and the Muyassar speak of what those hearts do: they turn away, in as-Sa'di's words from their Lord and towards something other than Him. Both are reported here, and neither is argued for. The woe itself, wayl, the Muyassar glosses as destruction.",
            "bn": "অন্তর কঠিন করল কে? বুক খোলার বেলায় আয়াত আল্লাহর নাম নেয়। অন্য অন্তরগুলো সম্পর্কে শুধু বলে, সেগুলো কঠিন। তাবারী, বাগাভী ও কুরতুবী কথাটা পূর্ণ করেন এভাবে যে আল্লাহই তা কঠিন করেছেন। সা'দী ও মুয়াসসার বলেন, অন্তরগুলো নিজেরা কী করে: মুখ ফিরিয়ে নেয়। সা'দীর ভাষায়, নিজের রব থেকে মুখ ফিরিয়ে তারা তাকায় অন্য কিছুর দিকে। দুই কথাই এখানে বর্ণনা হিসেবে থাকল, কোনোটির পক্ষে যুক্তি দেওয়া হলো না। ওয়াইল শব্দের অর্থ মুয়াসসার করে ধ্বংস।"
          }
        ]
      },
      {
        "h": {
          "en": "Solid, Neither Tender Nor Soft",
          "bn": "শক্ত অন্তর, যা গলে না"
        },
        "p": [
          {
            "en": "Al-qasiyati qulubuhum: those whose hearts are hard. Al-Qurtubi takes the word from al-Mubarrad: the heart is said to harden, qasa al-qalb, when it becomes solid, and a hard heart is solid, neither tender nor soft. Ma'arif al-Qur'an finds two things in the word: having no mercy for anyone, and being left entirely unmoved by the need to remember Allah and follow what He enjoins. The first faces people, the second faces Allah. The likeness of such hearts to stones belongs to 2:74; this verse gives none.",
            "bn": "আল-কাসিয়াতি কুলূবুহুম: যাদের অন্তর কঠিন। কুরতুবী শব্দটির অর্থ আনেন মুবাররাদের কাছ থেকে। অন্তর যখন শক্ত হয়ে যায়, তখন বলা হয় কাসাল কালব। আর কঠিন অন্তর মানে শক্ত অন্তর, যা গলে না, নরমও হয় না। মাআরিফুল কুরআন শব্দটির মধ্যে দুটি জিনিস দেখে: কারও প্রতি দয়া না থাকা, আর আল্লাহকে স্মরণ করা ও তাঁর বিধান মানার ডাকে একটুও সাড়া না দেওয়া। প্রথমটির মুখ মানুষের দিকে, দ্বিতীয়টির আল্লাহর দিকে। পাথরের সঙ্গে এমন অন্তরের তুলনা আছে ২:৭৪ আয়াতে, এ আয়াতে কোনো তুলনা নেই।"
          },
          {
            "en": "The commentators then say what a hard heart does not do. For Ibn Kathir, it does not soften when Allah is mentioned, nor humble itself, nor take in, nor understand. As-Sa'di lists three things: it does not soften to His Book, does not take heed of His verses, and does not find rest in His remembrance. Each describes something that should happen in a heart when Allah's words are heard, and does not. The next verse, 39:23, pictures what should: skins that shiver, then skins and hearts that soften.",
            "bn": "কঠিন অন্তর কী করে না, তাফসীরকারেরা এবার তা বলেন। ইবন কাসীরের কথায়, আল্লাহর জিকিরে তা নরম হয় না, বিনীত হয় না, কিছু ধরে রাখে না, বোঝেও না। সা'দী তিনটি জিনিস বলেন: আল্লাহর কিতাবের সামনে তা নরম হয় না, তাঁর আয়াত থেকে উপদেশ নেয় না, আর তাঁর জিকিরে শান্তি পায় না। আল্লাহর কালাম কানে এলে অন্তরে যা ঘটার কথা, এগুলো তারই না ঘটার বিবরণ। যা ঘটার কথা, তার ছবি আছে পরের আয়াত ৩৯:২৩-এ: গা শিউরে ওঠে, তারপর দেহ আর অন্তর দুটোই কোমল হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Away From It, or By It",
          "bn": "জিকির থেকে দূরে, নাকি জিকিরেই"
        },
        "p": [
          {
            "en": "Min dhikri llah: the small word min is read in two ways. At-Tabari explains it as standing in the place of 'an, away from, and compares everyday speech, where a man can use either word to say that food he ate gave him indigestion, with one meaning. His gloss of the clause points the same way: hearts that moved far from the remembrance of Allah and turned aside. Al-Qurtubi words this reading as hearts too hard to accept the remembrance of Allah, and says it is at-Tabari's choice.",
            "bn": "মিন যিকরিল্লাহ: ছোট্ট শব্দ মিন এখানে দুভাবে পড়া হয়েছে। তাবারীর ব্যাখ্যায় মিন বসেছে আন শব্দের জায়গায়, যার মানে 'থেকে দূরে'। তিনি মুখের কথার উদাহরণ দেন: কোনো খাবার খেয়ে বদহজম হলে আরবিতে দুটি শব্দের যেকোনোটি দিয়েই তা বলা চলে, অর্থ একই থাকে। বাক্যটির যে অর্থ তিনি করেন, তার দিকও এটাই: সেসব অন্তর আল্লাহর জিকির থেকে দূরে সরে গেছে, মুখ ফিরিয়ে নিয়েছে। কুরতুবী এ পাঠের কথা বলেন এভাবে: তাদের অন্তর আল্লাহর জিকির কবুল করার বেলায় কঠিন হয়ে গেছে। তিনি জানান, এটিই তাবারীর পছন্দ।"
          },
          {
            "en": "Al-Qurtubi's other reading, which he gives first, is more unsettling: their hearts grow harder from hearing Him remembered. Later in this surah, 39:45 speaks of hearts like that: when Allah alone is mentioned, the hearts of those who do not believe in the Hereafter shrink with aversion. Setting the two verses together is this article's own step, not al-Qurtubi's. He gives both readings under the words it is said.",
            "bn": "কুরতুবী আগে যে পাঠটি আনেন, তা আরও অস্বস্তিকর: আল্লাহর জিকির শুনে তাদের অন্তরের কঠোরতা আরও বেড়ে যায়। এ সূরারই পরের এক আয়াত ৩৯:৪৫ এমন অন্তরের কথা বলে: যখন শুধু আল্লাহর কথা বলা হয়, আখিরাতে যারা বিশ্বাস করে না তাদের অন্তর বিতৃষ্ণায় সংকুচিত হয়ে যায়। দুই আয়াতকে এভাবে পাশাপাশি রাখা এ লেখার নিজের কাজ, কুরতুবীর নয়। তিনি দুটি পাঠই আনেন 'বলা হয়' কথাটি দিয়ে।"
          },
          {
            "en": "What is the remembrance itself? At-Tabari says it is the Qur'an, which Allah sent down to remind His servants, and which the hard heart neither believed in nor accepted as true. As-Sa'di mentions the Book of Allah, His verses and His remembrance in turn. The phrase returns in the next verse: here hearts are hard min dhikri llah, there they soften ila dhikri llah, towards the remembrance of Allah. The same words, dhikr Allah, stand in both verses. What differs is the heart that meets them.",
            "bn": "জিকির বলতে এখানে কী? তাবারী বলেন কুরআন, যা আল্লাহ নাযিল করেছেন তাঁর বান্দাদের স্মরণ করিয়ে দিতে। কঠিন অন্তর তাতে ঈমান আনেনি, তাতে যা আছে তা সত্য বলে মানেনি। সা'দী একে একে বলেন আল্লাহর কিতাব, তাঁর আয়াত আর তাঁর জিকিরের কথা। শব্দটি পরের আয়াতেও ফিরে আসে। এখানে অন্তর কঠিন মিন যিকরিল্লাহ, সেখানে অন্তর কোমল হয় ইলা যিকরিল্লাহ, আল্লাহর জিকিরের দিকে। দুই আয়াতেই শব্দ দুটি এক: যিকরুল্লাহ। তফাত সেই অন্তরে, যে তার সামনে এসে দাঁড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sight Behind the Care",
          "bn": "সতর্কতার পেছনের দৃষ্টি"
        },
        "p": [
          {
            "en": "Several commentators bring here a report, raised to the Prophet ﷺ, in which he is asked how a breast is opened and by what sign it is known. The reflection on 6:125 names it and leaves it unquoted, because no grading was found for it. Nor is it graded in the commentaries read here: al-Baghawi gives a chain, al-Qurtubi relays it in two versions, and Ma'arif al-Qur'an names al-Hakim and al-Bayhaqi for it. They attach no graded hadith to this verse, so none is quoted.",
            "bn": "এ আয়াতে কয়েকজন তাফসীরকার নবী ﷺ-এর দিকে সম্পর্কিত একটি বর্ণনা আনেন। তাতে তাঁকে জিজ্ঞেস করা হয়, বুক কীভাবে খোলে আর কোন আলামতে তা চেনা যায়। ৬:১২৫ আয়াতের লেখায় বর্ণনাটির উল্লেখ আছে, উদ্ধৃতি নেই, কারণ তার মান পাওয়া যায়নি। এখানে পড়া তাফসীরগুলোতেও একই অবস্থা। বাগাভী তা আনেন সনদসহ, কুরতুবী আনেন দুটি বর্ণনায়, আর মাআরিফুল কুরআন হাকিম ও বাইহাকীর নাম নেয়। কিন্তু কেউই মান বলেন না। মান উল্লেখ করা কোনো হাদীসই তাঁরা এ আয়াতের সঙ্গে আনেন না। তাই এখানে কোনো হাদীস উদ্ধৃত হলো না।"
          },
          {
            "en": "After relaying the report, al-Qurtubi unfolds it in his own words, and that part can be taken as a commentator's advice, not as the words of the Prophet ﷺ. He pictures a person who throws himself into good deeds, whose greed for this world has died down, who is content with what is enough for him, and who looks into every matter before acting: pausing, checking, wary, keeping away from what is doubtful. Behind this care, he says, lies a way of seeing: they keep death and the Hereafter in view, and so they know this world for what it is.",
            "bn": "তবে বর্ণনাটি আনার পর কুরতুবী নিজের ভাষায় তার ব্যাখ্যা করেন। এ অংশটি একজন তাফসীরকারের উপদেশ হিসেবে নেওয়া যায়, নবী ﷺ-এর কথা হিসেবে নয়। তিনি এমন মানুষের ছবি আঁকেন, যে নেক আমলে নিজেকে ঢেলে দেয়। দুনিয়ার লোভ তার নিভে এসেছে, যতটুকুতে চলে ততটুকুতেই সে তুষ্ট। প্রতিটি কাজের আগে সে দেখে নেয়, থামে, যাচাই করে, সাবধান থাকে, সন্দেহের জিনিস এড়িয়ে চলে। কুরতুবী বলেন, এই সতর্কতার পেছনে আছে দেখার একটা ধরন। মৃত্যু আর আখিরাত তাদের চোখের সামনে থাকে, তাই দুনিয়া আসলে কী, তা তারা চেনে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Only Heart I Can Search",
          "bn": "যে অন্তর আমি খুঁজতে পারি"
        },
        "p": [
          {
            "en": "Ula'ika fi dalalin mubin: those are in plain straying. Plain to whom? At-Tabari answers: to whoever reflects on it and considers it with understanding. As-Sa'di asks what straying could be greater than that of someone who turns away from his Guardian, when all happiness lies in turning to Him, whose heart is hard to His remembrance, and who goes towards everything that harms him. Malik ibn Dinar, quoted by al-Baghawi and al-Qurtubi, said that no servant is struck with a punishment greater than hardness of heart.",
            "bn": "উলাইকা ফী দালালিম মুবীন: তারা আছে স্পষ্ট বিভ্রান্তিতে। স্পষ্ট কার কাছে? তাবারীর জবাব: যে বুঝে-শুনে তা নিয়ে ভাবে, তার কাছে। সা'দীর প্রশ্ন, এর চেয়ে বড় বিভ্রান্তি আর কী হতে পারে? মানুষ তার অভিভাবক থেকে মুখ ফিরিয়ে নেয়, অথচ সব সুখ তাঁরই দিকে ফেরায়। তাঁর জিকিরের ব্যাপারে তার অন্তর কঠিন হয়ে থাকে, আর সে এগোয় এমন সবকিছুর দিকে, যা তার ক্ষতি করে। বাগাভী ও কুরতুবী মালিক ইবন দীনারের একটি কথা আনেন: অন্তর কঠিন হয়ে যাওয়ার চেয়ে বড় কোনো শাস্তি কোনো বান্দাকে দেওয়া হয়নি।"
          },
          {
            "en": "This needs saying plainly. The verse describes what the text describes, hearts that Allah alone sees into, and it licenses nothing against any living person or community. No reader can look at a neighbour, a relative or an opponent and pronounce that heart hard or that breast closed. Nor is grief this hardness, or a dry season when recitation brings no tears; the reflection on 6:125 says more about a heavy chest. To be troubled by the dryness is itself a kind of response.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত যা বর্ণনা করে তা-ই বর্ণনা করে: এমন অন্তর, যার ভেতর কেবল আল্লাহ দেখেন। কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। প্রতিবেশী, আত্মীয় বা বিরোধী কারও দিকে তাকিয়ে কোনো পাঠক রায় দিতে পারেন না যে তার অন্তর কঠিন, তার বুক বন্ধ। দুঃখও এই কঠোরতা নয়। তিলাওয়াতে চোখে পানি আসে না, এমন শুকনো সময়ও নয়। ভারী বুক নিয়ে আরও কথা আছে ৬:১২৫ আয়াতের লেখায়। অন্তর শুকিয়ে গেছে বলে যে কষ্ট পায়, তার সেই কষ্টও একরকম সাড়া।"
          },
          {
            "en": "What is left is my own heart, and I can ask two things about it. When a verse reaches me, does anything in my day move because of it? And has hearing the Qur'an made me gentler with people, since hardness shows on that side too? The opening is Allah's act, so it is asked of Him. The words of this verse can shape the asking, offered here as that and not as a transmitted du'a: O Allah, open my breast to Islam, keep me upon a light from You, and do not let my heart grow hard towards Your remembrance.",
            "bn": "থাকে আমার নিজের অন্তর, আর তাকে নিয়ে দুটি প্রশ্ন করা যায়। কোনো আয়াত আমার কাছে পৌঁছালে আমার দিনের কিছু কি তাতে বদলায়? কুরআন শুনতে শুনতে আমি কি মানুষের প্রতি আরও নরম হয়েছি? কঠোরতা তো সেদিকেও ধরা পড়ে। বুক খোলা আল্লাহর কাজ, তাই তা চাইতে হয় তাঁরই কাছে। এ আয়াতের শব্দ দিয়ে চাওয়াটা সাজানো যায়। এটা সেভাবেই দেওয়া হলো, বর্ণিত কোনো দোয়া হিসেবে নয়। হে আল্লাহ, ইসলামের জন্য আমার বুক খুলে দাও, আমাকে তোমার দেওয়া আলোর উপর রাখো, আর তোমার জিকিরের ব্যাপারে আমার অন্তরকে কঠিন হতে দিয়ো না।"
          }
        ]
      }
    ]
  },
  "39:23": {
    "sections": [
      {
        "h": {
          "en": "After the Hardened Hearts",
          "bn": "কঠিন হৃদয়ের পরেই"
        },
        "p": [
          {
            "en": "Allahu nazzala ahsana al-hadith: Allah has sent down the best of speech. Just before it, 39:22 set the man whose breast Allah opened to Islam, walking on a light from his Lord, against those whose hearts are hardened against the remembrance of Allah. 39:23 then names what the open heart receives and the hardened heart turns from: a Book, and what that Book does to those who fear their Lord.",
            "bn": "আল্লাহু নাযযালা আহসানাল হাদীস: আল্লাহ নাযিল করেছেন সর্বোত্তম বাণী। ঠিক আগের আয়াত ৩৯:২২ দুই ধরনের মানুষকে মুখোমুখি দাঁড় করিয়েছে। একজনের বুক আল্লাহ ইসলামের জন্য খুলে দিয়েছেন, সে চলে তার রবের দেওয়া আলোয়। অন্যদের হৃদয় আল্লাহর জিকিরের ব্যাপারে কঠিন হয়ে গেছে। ৩৯:২৩ এবার বলে দেয়, খোলা হৃদয় কী গ্রহণ করে আর কঠিন হৃদয় কী থেকে মুখ ফিরিয়ে নেয়: একটি কিতাব। সঙ্গে বলে, যারা তাদের রবকে ভয় করে, সে কিতাব তাদের ভেতরে কী ঘটায়।"
          },
          {
            "en": "Al-Qurtubi ties the opening to 39:18, where Allah praised those who listen to speech and follow the best of it. Here, he says, Allah makes clear that the best of what is heard is what He sent down, the Qur'an. Ma'arif al-Qur'an draws the same line. The hardened hearts of 39:22 are a description the Qur'an gives; they license no reader to call any living person or community hardened. The verse turns each reader towards his own hearing.",
            "bn": "কুরতুবী আয়াতটির শুরুকে জুড়ে দেন ৩৯:১৮-এর সঙ্গে। সেখানে আল্লাহ প্রশংসা করেছেন তাদের, যারা কথা মন দিয়ে শোনে আর তার মধ্যে যা উত্তম তা মেনে চলে। কুরতুবী বলেন, এখানে আল্লাহ পরিষ্কার করে দিলেন, শোনার মতো সবচেয়ে উত্তম জিনিস তা-ই যা তিনি নাযিল করেছেন, অর্থাৎ কুরআন। মাআরিফুল কুরআনও একই সূত্র টানে। ৩৯:২২-এর কঠিন হৃদয় কুরআনের দেওয়া একটি বর্ণনা মাত্র। কোনো জীবিত মানুষ বা সম্প্রদায়কে কঠিন-হৃদয় বলে দাগিয়ে দেওয়ার অনুমতি এটি কোনো পাঠককে দেয় না। আয়াতটি বরং প্রত্যেক পাঠকের নজর ফেরায় তার নিজের শোনার দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "When They Asked for Talk",
          "bn": "যখন তাঁরা কথা শুনতে চাইলেন"
        },
        "p": [
          {
            "en": "At-Tabari notes that the verse is said to have come down because the Companions asked the Prophet ﷺ for hadith, for talk. He gives a report from Ibn 'Abbas: they said, O Messenger of Allah, if only you would tell us something, and the verse came down. A second chain, ending at 'Amr ibn Qays, carries the same words. Al-Qurtubi adds a report from Ibn Mas'ud that the Companions had grown weary and said, tell us something, and the verse came down.",
            "bn": "তাবারী জানান, বলা হয়ে থাকে যে আয়াতটি নাযিল হয়েছিল সাহাবিরা নবী ﷺ-এর কাছে হাদীস, অর্থাৎ কিছু কথা শুনতে চেয়েছিলেন বলে। তিনি ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন: তাঁরা বললেন, হে আল্লাহর রাসূল, যদি আমাদের কিছু শোনাতেন! তখন আয়াতটি নাযিল হলো। আরেকটি সনদ, যা আমর ইবন কায়স পর্যন্ত গিয়ে থেমেছে, একই কথা বহন করে। কুরতুবী যোগ করেন ইবন মাসউদ (রাঃ)-এর বর্ণনা: সাহাবিরা একবার ক্লান্ত হয়ে পড়েছিলেন, তাঁরা বললেন, আমাদের কিছু শোনান। তখন আয়াতটি নাযিল হয়।"
          },
          {
            "en": "Al-Qurtubi also carries a report from Sa'd ibn Abi Waqqas in three steps. The Companions asked to be told something, and 39:23 came down. They asked for stories, and 12:3 came down: We relate to you the best of stories. They asked to be reminded, and 57:16 came down: has the time not come for the believers' hearts to humble themselves to the remembrance of Allah? Neither commentator grades these reports, so they stand here as reports.",
            "bn": "কুরতুবী সা'দ ইবন আবী ওয়াক্কাস (রাঃ)-এর একটি বর্ণনাও আনেন, যাতে ঘটনা এগোয় তিনটি ধাপে। সাহাবিরা কিছু শুনতে চাইলেন, নাযিল হলো ৩৯:২৩। তাঁরা কাহিনি শুনতে চাইলেন, নাযিল হলো ১২:৩: আমি তোমার কাছে সবচেয়ে সুন্দর কাহিনি বর্ণনা করছি। তাঁরা উপদেশ চাইলেন, নাযিল হলো ৫৭:১৬: মুমিনদের জন্য কি এখনও সময় আসেনি যে আল্লাহর জিকিরে তাদের হৃদয় বিনীত হবে? দুই তাফসীরকারের কেউই এ বর্ণনাগুলোর মান নির্ধারণ করেননি, তাই এগুলো এখানে বর্ণনা হিসেবেই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Part Confirming the Rest",
          "bn": "এক অংশ আরেক অংশের সাক্ষী"
        },
        "p": [
          {
            "en": "Kitaban mutashabihan: a Book whose parts resemble each other. At-Tabari explains that nothing in it differs from or opposes anything else, and gives Qatada's words: verse resembles verse, and letter resembles letter. Sa'id ibn Jubayr, in at-Tabari's chain, adds that its parts resemble each other, confirm each other and point to each other. Al-Baghawi and al-Qurtubi gather this into a single gloss: alike in beauty, each part confirming the rest, with no contradiction and no discrepancy in it.",
            "bn": "কিতাবান মুতাশাবিহান: এমন কিতাব, যার অংশগুলো পরস্পরের মতো। তাবারী ব্যাখ্যা করেন, এর কোনো কথা অন্য কথার সঙ্গে অমিল বা বিরোধী নয়। তিনি কাতাদার কথা আনেন: আয়াত আয়াতের মতো, হরফ হরফের মতো। তাবারীর সনদে সাঈদ ইবন জুবাইর যোগ করেন, এর অংশগুলো পরস্পরের মতো, একটি আরেকটিকে সত্য বলে, একটি আরেকটির দিকে পথ দেখায়। বাগাভী ও কুরতুবী সবটা মিলিয়ে একটি ব্যাখ্যায় আনেন: সৌন্দর্যে সব অংশ এক রকম, প্রতিটি অংশ বাকিগুলোকে সত্যায়ন করে, এতে কোনো স্ববিরোধ নেই, কোনো গরমিল নেই।"
          },
          {
            "en": "As-Sa'di dwells on the harmony. The more a reader ponders it, he says, the more agreement he sees, even in its subtle meanings, until he is certain it could only come from the All-Wise, the All-Knowing. He separates this from the mutashabihat of 3:7, which are unclear to many people until referred back to the clear verses: there only part of the Book is so described, while here the whole of it is, in its beauty. Ibn Kathir also says the sense in 3:7 is another matter.",
            "bn": "সা'দী এই সামঞ্জস্যের কথা বিস্তারে বলেন। তাঁর ভাষায়, পাঠক যত বেশি তাদাব্বুর করে, ততই এর ভেতরের মিল তার চোখে পড়ে, এমনকি সূক্ষ্ম অর্থগুলোতেও। শেষে সে নিশ্চিত হয় যে এ কালাম প্রজ্ঞাময়, সর্বজ্ঞ সত্তা ছাড়া আর কারও কাছ থেকে আসতে পারে না। তিনি একে আলাদা করেন ৩:৭ আয়াতের মুতাশাবিহাত থেকে। সেগুলো অনেকের বুঝে আসে না, যতক্ষণ না সুস্পষ্ট আয়াতের দিকে ফিরিয়ে দেখা হয়। সেখানে কিতাবের একটি অংশকে এ নাম দেওয়া হয়েছে, আর এখানে সৌন্দর্যের বিচারে গোটা কিতাবকে। ইবন কাসীরও বলেন, ৩:৭-এর অর্থ সম্পূর্ণ আলাদা বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Mathani, Read Three Ways",
          "bn": "মাসানী শব্দের তিন পাঠ"
        },
        "p": [
          {
            "en": "Mathani has three readings in these commentaries. The widest is repetition. At-Tabari: news, reports, judgements, rulings and proofs recur in it. From Ibn 'Abbas, in at-Tabari's chain: the Book of Allah is mathani, the matter repeated in it many times; as-Suddi says the same. Qatada names obligations, judgements and legal limits; Ibn Zayd names Musa, Salih, Hud and the prophets (AS), told in many places. Al-Hasan, with 'Ikrima, says Allah repeated judgement in it, so that a verse in a surah has its like in another surah.",
            "bn": "এই তাফসীরগুলোতে মাসানী শব্দের তিনটি পাঠ পাওয়া যায়। সবচেয়ে ব্যাপকটি হলো পুনরাবৃত্তি। তাবারী বলেন, এতে সংবাদ, ঘটনা, ফয়সালা, বিধান আর দলিল ঘুরে ঘুরে আসে। তাবারীর সনদে ইবন আব্বাস (রাঃ) থেকে: আল্লাহর কিতাব মাসানী, এতে একই বিষয় বহুবার বলা হয়েছে। সুদ্দীও তা-ই বলেন। কাতাদা উল্লেখ করেন ফরজ বিধান, ফয়সালা ও হদ্দের কথা। ইবন যায়দ উল্লেখ করেন মূসা, সালিহ, হূদ ও অন্য নবীদের (আঃ), যাঁদের কথা এসেছে বহু জায়গায়। হাসান, ইকরিমার সঙ্গে, বলেন: আল্লাহ এতে ফয়সালা বারবার এনেছেন, ফলে কোনো সূরার একটি আয়াতের মতো আয়াত আরেক সূরায় মেলে।"
          },
          {
            "en": "A second reading takes mathani as pairs. Ibn Kathir reports it from Sufyan ibn 'Uyayna: where a passage keeps to a single meaning, its parts alike, that is mutashabih; where it mentions a thing and then its opposite, believers then disbelievers, Paradise then Hell, that is mathani, a passage in two meanings. Among his examples are 82:13 and 82:14, the righteous in bliss and the wicked in a blaze, and 83:7 set against 83:18, the record of the wicked in Sijjin and that of the righteous in 'Illiyyin.",
            "bn": "দ্বিতীয় পাঠে মাসানী মানে জোড়ায় জোড়ায়। ইবন কাসীর এটি বর্ণনা করেন সুফিয়ান ইবন উয়াইনা থেকে। কোনো অংশ যখন একই অর্থে থাকে আর তার টুকরোগুলো পরস্পরের মতো, তা মুতাশাবিহ। আর যখন কোনো জিনিসের পর তার বিপরীতটি আসে, যেমন মুমিনদের পর কাফিররা, জান্নাতের পর জাহান্নাম, তা মাসানী, অর্থাৎ দুটি অর্থ পাশাপাশি। তাঁর উদাহরণের মধ্যে আছে ৮২:১৩ ও ৮২:১৪, যেখানে নেককাররা নিয়ামতে আর পাপাচারীরা জ্বলন্ত আগুনে। আরও আছে ৮৩:৭-এর মুখোমুখি ৮৩:১৮: পাপাচারীদের আমলনামা সিজ্জীনে, নেককারদের ইল্লিয়্যীনে।"
          },
          {
            "en": "A third reading turns to recitation. After naming repeated stories and rulings, al-Qurtubi adds that it is repeated in recitation and does not weary; the Muyassar says its recitation returns and it does not tire however often it is gone over. Ad-Dahhak, in Ibn Kathir, gives the purpose: the speech is repeated so that people understand from their Lord. Ibn 'Abbas, in Sa'id ibn Jubayr's report in Ibn Kathir, joins the two words: its parts resemble each other and refer back to each other. This article prefers none of these readings.",
            "bn": "তৃতীয় পাঠ তাকায় তিলাওয়াতের দিকে। কুরতুবী আগে বলেন, এতে কাহিনি, উপদেশ ও বিধান বারবার এসেছে, তারপর যোগ করেন: তিলাওয়াতে এটি বারবার পড়া হয়, তবু মন ক্লান্ত হয় না। মুয়াসসারও বলে, এর তিলাওয়াত ফিরে ফিরে আসে, যত বেশিই পড়া হোক, বিরক্তি আসে না। ইবন কাসীরে দাহহাক এর উদ্দেশ্য বলেন: কথাটা বারবার বলা হয়, যাতে মানুষ তাদের রবের কথা বুঝতে পারে। ইবন কাসীরে সাঈদ ইবন জুবাইরের বর্ণনায় ইবন আব্বাস (রাঃ) দুটি শব্দকে মিলিয়ে দেখেন: এর অংশগুলো পরস্পরের মতো, আর একটি আরেকটির দিকে ফিরে যায়। এ লেখা কোনো পাঠকে অন্যটির ওপর প্রাধান্য দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Water for the Heart",
          "bn": "হৃদয়ের জন্য পানি"
        },
        "p": [
          {
            "en": "As-Sa'di explains why a Book would repeat itself. Stories and rulings, promise and threat, the traits of the good and of the evil, and the names and attributes of Allah all recur in it, and he counts this part of its majesty. Allah knew that His creatures need its meanings, which purify hearts and complete character. Those meanings, he says, are to the heart what water is to trees: the longer a tree goes unwatered the more it withers, and the more often it is watered the better it bears fruit.",
            "bn": "একটি কিতাব কেন নিজের কথা বারবার বলে, সা'দী তা ব্যাখ্যা করেন। কাহিনি ও বিধান, প্রতিশ্রুতি ও সতর্কবাণী, ভালো মানুষ আর মন্দ মানুষের বৈশিষ্ট্য, আল্লাহর নাম ও গুণাবলি, সবই এতে ঘুরে ঘুরে আসে। তাঁর মতে এটা এ কিতাবের মহিমারই অংশ। আল্লাহ জানতেন, তাঁর সৃষ্টির প্রয়োজন এর অর্থগুলো, যা হৃদয়কে পবিত্র করে আর চরিত্রকে পূর্ণতা দেয়। সা'দী বলেন, হৃদয়ের কাছে এ অর্থগুলো গাছের কাছে পানির মতো। গাছ যত দিন পানি না পায়, তত শুকিয়ে যায়। যত বেশি পানি পায়, তত ভালো ফল দেয়।"
          },
          {
            "en": "So the heart, he argues, always needs these meanings to come back to it; said once in the whole Qur'an, a meaning would not settle or bear its result. He drew a rule for his own commentary from this, explaining every place in full rather than sending the reader back to an earlier passage, and a rule for every reader: do not skip pondering any of its places, for much good comes of it. Ma'arif al-Qur'an says it briefly: a subject returns so that it settles in the mind.",
            "bn": "তাই সা'দীর যুক্তি, হৃদয়ের সবসময় দরকার এ অর্থগুলো বারবার তার কাছে ফিরে আসুক। গোটা কুরআনে কোনো অর্থ মাত্র একবার এলে তা মনে বসত না, তার ফলও মিলত না। এখান থেকে তিনি নিজের তাফসীরের জন্য একটি নিয়ম নেন: প্রতিটি জায়গার ব্যাখ্যা তিনি পূর্ণ করে দেন, পাঠককে আগের কোনো জায়গায় ফেরত পাঠান না। আর প্রত্যেক পাঠকের জন্য নিয়ম দেন: কুরআনের কোনো জায়গাতেই তাদাব্বুর বাদ দেবেন না, কারণ এতে অনেক কল্যাণ। মাআরিফুল কুরআন কথাটা সংক্ষেপে বলে: একটি বিষয় বারবার আসে, যাতে তা মনে গেঁথে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Shiver, Then Softness",
          "bn": "আগে শিহরন, তারপর কোমলতা"
        },
        "p": [
          {
            "en": "Taqsha'irru minhu juludu alladhina yakhshawna rabbahum: the skins of those who fear their Lord shiver from it. Al-Baghawi defines the shiver as a change in a person's skin at dread and fear; al-Qurtubi glosses it as a quivering and stirring from fear of the threat in it. Ibn Kathir calls this the trait of the righteous on hearing the speech of the Compeller: they understand its promise and threat, so the warnings make their skin shiver, and then hope of His mercy softens them.",
            "bn": "তাকশাইররু মিনহু জুলূদুল্লাযীনা ইয়াখশাওনা রাব্বাহুম: যারা তাদের রবকে ভয় করে, এতে তাদের গা শিউরে ওঠে। বাগাভী শিহরনের সংজ্ঞা দেন এভাবে: ভয় ও আতঙ্কের মুহূর্তে মানুষের চামড়ায় যে পরিবর্তন আসে। কুরতুবী বলেন, এতে যে শাস্তির হুমকি আছে, তার ভয়ে চামড়া কেঁপে ওঠে, নড়ে ওঠে। ইবন কাসীর একে বলেন নেককারদের বৈশিষ্ট্য, যখন তারা মহাপরাক্রমশালীর কালাম শোনে। তারা এর প্রতিশ্রুতি ও হুমকি বোঝে, তাই সতর্কবাণী তাদের গা শিউরে দেয়, তারপর তাঁর রহমতের আশা তাদের কোমল করে।"
          },
          {
            "en": "Most commentators read the two movements as answers to two kinds of verse. Al-Baghawi: when verses of punishment are mentioned the skins of those who fear Allah shiver, and when verses of mercy are mentioned their hearts soften and settle, as in 13:28, by the remembrance of Allah hearts find rest. As-Sa'di and the Muyassar say the same of warning and encouragement. Al-Baghawi also records the view that skins here means hearts. Al-Qurtubi notes another: the shiver was awe at an eloquence no one could match, comparable to the mountain humbled and split in 59:21.",
            "bn": "বেশির ভাগ তাফসীরকার এ দুটি অবস্থাকে দুই রকম আয়াতের জবাব হিসেবে পড়েন। বাগাভী বলেন, আযাবের আয়াত এলে আল্লাহকে যারা ভয় করে তাদের গা শিউরে ওঠে, আর রহমতের আয়াত এলে তাদের হৃদয় নরম হয়, স্থির হয়। যেমন ১৩:২৮: জেনে রাখো, আল্লাহর জিকিরেই হৃদয় প্রশান্ত হয়। সা'দী ও মুয়াসসার ভয় দেখানো আর আশা জাগানোর কথা বলে একই অর্থ দেন। বাগাভী এ মতও উল্লেখ করেন যে এখানে চামড়া বলতে হৃদয় বোঝানো হয়েছে। কুরতুবী আরেকটি মত আনেন: যে ভাষাশৈলীর মোকাবিলা কেউ করতে পারেনি, তার প্রতি সম্ভ্রমে গা শিউরে উঠত। তিনি তুলনা টানেন ৫৯:২১-এর সঙ্গে, যেখানে পাহাড় বিনীত হয়ে ফেটে যায়।"
          },
          {
            "en": "What the softening turns towards, ila dhikri-llah, is read differently. At-Tabari: towards acting on what is in the Book of Allah and affirming it. As-Suddi, in Ibn Kathir: towards the promise of Allah. Al-Qurtubi gives at a verse of mercy first, then at-Tabari's sense as a reported view, then a third: the remembrance of Allah means Islam. He defines the softening of the heart as its tenderness, its calm and its stillness.",
            "bn": "ইলা যিকরিল্লাহ: এই কোমলতা কোন দিকে ফেরে, তা নিয়ে পাঠ ভিন্ন ভিন্ন। তাবারী বলেন, আল্লাহর কিতাবে যা আছে তার ওপর আমল আর তা সত্য বলে মেনে নেওয়ার দিকে। ইবন কাসীরে সুদ্দী বলেন, আল্লাহর প্রতিশ্রুতির দিকে। কুরতুবী প্রথমে বলেন, রহমতের আয়াত শুনলে। তারপর তাবারীর অর্থটি আনেন একটি মত হিসেবে, তারপর তৃতীয় আরেকটি: আল্লাহর জিকির মানে ইসলাম। হৃদয়ের কোমলতার সংজ্ঞাও তিনি দেন: তার নরম হওয়া, প্রশান্তি আর স্থিরতা।"
          }
        ]
      },
      {
        "h": {
          "en": "Tears Rather Than Swooning",
          "bn": "চোখে পানি, বেহুঁশ হওয়া নয়"
        },
        "p": [
          {
            "en": "Qatada, in the wording Ibn Kathir reports, recited the verse and said: this is the description of the friends of Allah. Allah described them as people whose skins shiver, whose eyes weep and whose hearts find rest in His remembrance; He did not describe them as losing their minds or falling unconscious. That, Qatada said, belongs to people of innovation and comes from Satan. His words judge a practice; they license no one to brand any living person who weeps or faints at the Qur'an.",
            "bn": "ইবন কাসীরের বর্ণনায় কাতাদা আয়াতটি তিলাওয়াত করে বলেন: এ হলো আল্লাহর ওলিদের পরিচয়। আল্লাহ তাঁদের বর্ণনা দিয়েছেন এভাবে: তাঁদের গা শিউরে ওঠে, চোখ কাঁদে, আর আল্লাহর জিকিরে হৃদয় প্রশান্তি পায়। তিনি তাঁদের এমন বর্ণনা দেননি যে তাঁরা বুদ্ধি হারান বা বেহুঁশ হয়ে পড়েন। কাতাদা বলেন, ওটা বিদআতপন্থীদের স্বভাব, আর তা শয়তানের পক্ষ থেকে। তাঁর কথা একটি আচরণের মূল্যায়ন। কুরআন শুনে কাঁদে বা অজ্ঞান হয়ে যায় এমন কোনো জীবিত মানুষকে দাগিয়ে দেওয়ার অনুমতি এ কথা কাউকে দেয় না।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi give a report from Asma' bint Abi Bakr (RA). Asked how the Companions behaved when the Qur'an was recited to them, she said they were as Allah described them: their eyes shed tears and their skins shivered. Told that some people of the day fell down unconscious on hearing it, she said: I seek refuge in Allah from Satan the accursed. Ibn 'Umar (RA), passing a man who had collapsed and told that he fell whenever he heard the Qur'an, said: we fear Allah, and we do not fall.",
            "bn": "কুরতুবী ও বাগাভী আসমা বিনতে আবু বকর (রাঃ)-এর একটি বর্ণনা আনেন। তাঁকে জিজ্ঞেস করা হলো, কুরআন পড়ে শোনানো হলে সাহাবিরা কেমন করতেন। তিনি বললেন, আল্লাহ যেমন বর্ণনা দিয়েছেন তাঁরা তেমনই ছিলেন: তাঁদের চোখ দিয়ে পানি ঝরত, গা শিউরে উঠত। তাঁকে বলা হলো, এখন কিছু লোক কুরআন শুনলে বেহুঁশ হয়ে পড়ে যায়। তিনি বললেন: আউযু বিল্লাহি মিনাশ শাইতানির রাজীম। ইবন উমর (রাঃ) একবার পড়ে থাকা এক লোকের পাশ দিয়ে যাচ্ছিলেন। তাঁকে বলা হলো, কুরআন শুনলেই লোকটি পড়ে যায়। তিনি বললেন: আমরা আল্লাহকে ভয় করি, অথচ পড়ে যাই না।"
          },
          {
            "en": "Both add Ibn Sirin's test for those who collapse: let such a man sit on the edge of a roof, legs hanging down, and have the whole Qur'an recited to him; if he throws himself off, he is truthful. Ibn Kathir sets out three marks of the righteous listener: he listens to recitation, not song; he falls prostrate weeping, with fear, hope, love and understanding, as in 8:2 to 8:4 and 25:73; and he keeps his composure, as the Companions did, neither shouting nor affecting what was not in them.",
            "bn": "দুজনেই ইবন সীরীনের একটি পরীক্ষার কথা যোগ করেন, যারা তিলাওয়াত শুনে পড়ে যায় তাদের জন্য। এমন লোক ছাদের কিনারায় পা ঝুলিয়ে বসুক, তারপর তাকে শুরু থেকে শেষ পর্যন্ত গোটা কুরআন পড়ে শোনানো হোক। তখন যদি সে নিচে ঝাঁপ দেয়, তবে সে সত্যবাদী। ইবন কাসীর নেককার শ্রোতার তিনটি চিহ্ন বলেন। সে গান নয়, তিলাওয়াত শোনে। সে কাঁদতে কাঁদতে সিজদায় লুটিয়ে পড়ে, ভয়, আশা, ভালোবাসা ও বুঝ নিয়ে, যেমন ৮:২ থেকে ৮:৪ এবং ২৫:৭৩ আয়াতে। আর সে আদব ধরে রাখে, সাহাবিদের মতো: চিৎকার করে না, নিজের মধ্যে যা নেই তার ভান করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Guidance Is Meant",
          "bn": "কোন হিদায়াতের কথা"
        },
        "p": [
          {
            "en": "Dhalika huda-llahi yahdi bihi man yasha': that is the guidance of Allah, by which He guides whom He wills. At-Tabari reads that as pointing back to what was just described: the shivering of these people's skins at the Qur'an, then the softening of their skins and hearts, is Allah's granting of success to them. He allows a second sense, that it means the Qur'an, the clear word of Allah by which He brings whom He wills to believe. As-Sa'di holds both readings, in that order.",
            "bn": "যালিকা হুদাল্লাহি ইয়াহদী বিহী মান ইয়াশা: এ হলো আল্লাহর হিদায়াত, যা দিয়ে তিনি যাকে চান পথ দেখান। তাবারীর পাঠে 'এ' ফিরে যায় এইমাত্র বলা অবস্থার দিকে। কুরআন শুনে এদের গা শিউরে ওঠা, তারপর চামড়া আর হৃদয় নরম হওয়া, এ হলো তাদের প্রতি আল্লাহর তাওফীক। তিনি আরেকটি অর্থের সুযোগও রাখেন: 'এ' মানে কুরআন, আল্লাহর সুস্পষ্ট বাণী, যা দিয়ে তিনি যাকে চান ঈমানের তাওফীক দেন। সা'দী দুটি পাঠই রাখেন, একই ক্রমে।"
          },
          {
            "en": "Al-Qurtubi puts the Qur'an reading first; al-Baghawi takes that as the best of speech, and Ibn Kathir as the description of those whom Allah has guided. Then, wa man yudlili-llahu fa-ma lahu min had: whoever Allah sends astray has no guide. At-Tabari: whoever Allah forsakes from believing in this Qur'an has no one to grant him success. The Muyassar names the cause as his disbelief and obstinacy. As-Sa'di: no path reaches Allah except His granting of success to turn to His Book.",
            "bn": "কুরতুবী কুরআনের অর্থটি আগে রাখেন। বাগাভী 'এ' বলতে বোঝেন সর্বোত্তম বাণী, আর ইবন কাসীর বোঝেন আল্লাহ যাদের হিদায়াত দিয়েছেন তাদের বৈশিষ্ট্য। তারপর: ওয়া মান ইউদলিলিল্লাহু ফামা লাহু মিন হাদ, আল্লাহ যাকে পথহারা করেন, তার কোনো পথপ্রদর্শক নেই। তাবারী বলেন, এই কুরআনে ঈমান আনা থেকে আল্লাহ যাকে সাহায্যহীন ছেড়ে দেন, তাকে তাওফীক দেওয়ার কেউ নেই। মুয়াসসার কারণটাও বলে: তার কুফর আর হঠকারিতা। সা'দী বলেন, আল্লাহর তাওফীক, তাঁর কিতাবের দিকে মুখ ফেরানোর তাওফীক ছাড়া তাঁর কাছে পৌঁছানোর কোনো পথ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Skin Stirs",
          "bn": "গা যখন শিউরে ওঠে"
        },
        "p": [
          {
            "en": "No hadith attached to this verse could be confirmed with a grading: al-Baghawi, with his chain, and al-Qurtubi cite a narration from al-'Abbas on the shivering skin, but neither grades it, so it is left aside. Al-Qurtubi does give, as a report, the advice of Umm ad-Darda': when you feel that shiver, ask Allah, for supplication at that moment is answered.",
            "bn": "এ আয়াতের সঙ্গে যুক্ত কোনো হাদীস মানসহ নিশ্চিত করা যায়নি। বাগাভী নিজের সনদে আর কুরতুবী সনদ ছাড়া গা শিউরে ওঠা নিয়ে আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন, কিন্তু কেউই তার মান উল্লেখ করেননি, তাই তা এখানে রাখা হলো না। তবে কুরতুবী একটি বর্ণনা হিসেবে উম্মুদ দারদার উপদেশ আনেন: গা শিউরে উঠলে আল্লাহর কাছে চাও, কারণ সে মুহূর্তের দোয়া কবুল হয়।"
          },
          {
            "en": "The verse ends in softness, not trembling: the shiver is given to the skins alone, while the softening reaches skins and hearts together. The reports above set the measure: tears, a quickened skin and a settled heart are the response the verse names, while collapse and outcry are not what the Companions showed. And since the guidance is Allah's to give, ask Him for it at the moment the skin stirs.",
            "bn": "আয়াতটি শেষ হয় কোমলতায়, কাঁপুনিতে নয়। শিহরনের কথা এসেছে শুধু চামড়ার বেলায়, আর কোমলতা পৌঁছেছে চামড়া ও হৃদয় দুটিতেই। ওপরের বর্ণনাগুলো মাপকাঠি ঠিক করে দেয়: চোখে পানি, শিউরে ওঠা গা আর স্থির হৃদয়, আয়াত এই সাড়ার কথাই বলে। বেহুঁশ হয়ে পড়া বা চিৎকার সাহাবিদের আচরণ ছিল না। আর হিদায়াত যেহেতু আল্লাহরই দান, গা যখন শিউরে ওঠে, ঠিক তখনই তাঁর কাছে তা চেয়ে নিন।"
          }
        ]
      }
    ]
  },
  "39:24": {
    "sections": [
      {
        "h": {
          "en": "After the Man Without a Guide",
          "bn": "পথপ্রদর্শকহীন মানুষটির পরে"
        },
        "p": [
          {
            "en": "Afa-man yattaqi bi-wajhihi su'a l-'adhabi yawma l-qiyamah: is he, then, who shields himself with his face from the worst of the punishment on the Day of Resurrection? Wa-qila li-z-zalimina dhuqu ma kuntum taksibun: and it will be said to the wrongdoers, taste what you used to earn. In Arabic the verse is thirteen words, and it does not stand alone. The verse just before it, 39:23, closed on a hard sentence: whoever Allah sends astray has no guide.",
            "bn": "আফামান ইয়াত্তাকী বিওয়াজহিহী সূআল আযাবি ইয়াওমাল কিয়ামাহ: কিয়ামতের দিন যে লোক নিজের মুখ দিয়ে ভয়াবহ শাস্তি ঠেকাতে চাইবে, সে কি...? ওয়া কীলা লিয-যালিমীনা যূকূ মা কুনতুম তাকসিবূন: আর যালিমদের বলা হবে, তোমরা যা উপার্জন করতে, এবার তার স্বাদ নাও। আরবিতে আয়াতটি মাত্র তেরো শব্দের, কিন্তু আলাদা হয়ে দাঁড়িয়ে নেই। ঠিক আগের আয়াত ৩৯:২৩ শেষ হয়েছে কঠিন এক বাক্যে: আল্লাহ যাকে পথভ্রষ্ট করেন, তার কোনো পথপ্রদর্শক নেই।"
          },
          {
            "en": "Opening the dispute over how the shielding happens, at-Tabari calls the man of the verse hadha d-dall, this man gone astray. The word comes from the root of the closing clause of 39:23, wa man yudlili llah, whoever Allah sends astray, and his wording keeps the two verses joined. Before that, 39:22 set two kinds of people side by side: the man whose breast Allah opened to Islam, and those whose hearts are hardened against His remembrance. This verse follows the second kind to the Day of Resurrection.",
            "bn": "মুখ দিয়ে ঠেকানোটা কীভাবে ঘটে, এ নিয়ে মতভেদের আলোচনা শুরু করতে গিয়ে তাবারী আয়াতের মানুষটিকে ডাকেন 'হাযাদ-দাল্ল' বলে, মানে এই পথভ্রষ্ট লোকটি। শব্দটি সেই ধাতুরই, যা থেকে এসেছে ৩৯:২৩-এর শেষ বাক্য 'ওয়া মান ইউদলিলিল্লাহ', আল্লাহ যাকে পথভ্রষ্ট করেন। তাঁর শব্দচয়নেই দুই আয়াত জোড়া লেগে থাকে। তারও আগে ৩৯:২২ দুই ধরনের মানুষকে পাশাপাশি দাঁড় করিয়েছে। একদিকে সে, ইসলামের জন্য আল্লাহ যার বুক খুলে দিয়েছেন। অন্যদিকে তারা, আল্লাহর জিকির থেকে যাদের অন্তর শক্ত হয়ে গেছে। এ আয়াত দ্বিতীয় দলের পিছু নিয়ে কিয়ামতের দিন পর্যন্ত পৌঁছে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question With No Second Half",
          "bn": "যে প্রশ্নের অর্ধেক উহ্য"
        },
        "p": [
          {
            "en": "The verse opens with afa-man, is he then who, and the passage has already opened two questions this way in the five verses before it: afa-man haqqa 'alayhi kalimatu l-'adhab at 39:19, and afa-man sharaha llahu sadrahu lil-islam at 39:22. Here the second term of the comparison never arrives. Al-Qurtubi names this in two words, wa-l-khabaru mahdhuf: the predicate has been dropped. At-Tabari counts the verse among the sentences whose answer is left unspoken, because what is said already points to it.",
            "bn": "আয়াতটি শুরু হয়েছে 'আফামান' দিয়ে, মানে 'তবে কি সে, যে...'। আগের পাঁচ আয়াতের ভেতরেই এ অংশ দুটি প্রশ্ন এভাবে শুরু করেছে: ৩৯:১৯-এ 'আফামান হাক্কা আলাইহি কালিমাতুল আযাব', আর ৩৯:২২-এ 'আফামান শারাহাল্লাহু সাদরাহু লিল-ইসলাম'। এখানে তুলনার দ্বিতীয় পক্ষ আর আসেই না। কুরতুবী ব্যাপারটা দুই শব্দে সেরে ফেলেন: 'ওয়াল-খাবারু মাহযূফ', অর্থাৎ বিধেয় অংশটি উহ্য। তাবারী আয়াতটিকে সেই বাক্যগুলোর দলে রাখেন, যাদের জবাব মুখে আনা হয়নি, কারণ যা বলা হয়েছে তা-ই জবাবের দিকে ইশারা করে।"
          },
          {
            "en": "The commentators fill the gap differently. At-Tabari supplies a contest of outcomes: is he better, or he who enjoys the Gardens? Al-Qurtubi records al-Akhfash supplying a near twin, afdal am man sa'ida, is he better, or he who found happiness, and in his text the gloss is followed by 41:40, where both halves are spoken: is he who is cast into the Fire better, or he who comes safe on the Day of Resurrection? Al-Baghawi supplies a likeness instead of a ranking: is he like the man who is safe from the punishment?",
            "bn": "তাফসীরকারেরা ফাঁকটা ভরেন ভিন্ন ভিন্নভাবে। তাবারী ভরেন পরিণতির তুলনা দিয়ে: সে কি উত্তম, নাকি সে, যে জান্নাতে নিয়ামত ভোগ করে? কুরতুবী আখফাশের মত উদ্ধৃত করেন, যা প্রায় একই রকম: 'আফদালু আম মান সাইদা', সে কি উত্তম, নাকি যে সৌভাগ্য পেল? কুরতুবীর লেখায় এর পরেই আসে ৪১:৪০ আয়াত, যেখানে দুই পক্ষই উচ্চারিত: যাকে আগুনে নিক্ষেপ করা হবে সে উত্তম, নাকি যে কিয়ামতের দিন নিরাপদে আসবে? বাগাভী শ্রেষ্ঠত্বের বদলে সাদৃশ্যের প্রশ্ন বসান: সে কি তার মতো, যে আযাব থেকে নিরাপদ?"
          },
          {
            "en": "Ibn Kathir fills it the same way: like the man who comes safe on the Day of Resurrection. The Muyassar writes the whole comparison out, with a reason on each side. Is he who is cast into the Fire shackled, unable to guard against it except with his face, because of his disbelief and his straying, better, or he who enjoys the Garden because Allah guided him? Its two causes, straying and Allah's guidance, are the two outcomes 39:23 has just named.",
            "bn": "ইবন কাসীরও একইভাবে ভরেন: সে কি তার মতো, যে কিয়ামতের দিন নিরাপদে আসে? মুয়াসসার পুরো তুলনাটাই লিখে ফেলে, আর দুই দিকেই একটা করে কারণ জুড়ে দেয়। যাকে শিকলে বেঁধে আগুনে ফেলা হয়, মুখ ছাড়া আর কিছু দিয়ে যে আগুন ঠেকাতে পারে না, তার কুফর আর পথভ্রষ্টতার কারণে, সে কি উত্তম? নাকি সে, আল্লাহ হিদায়াত দিয়েছেন বলে যে জান্নাতে নিয়ামত ভোগ করে? মুয়াসসারের দুই কারণ, পথভ্রষ্টতা আর আল্লাহর হিদায়াত, ঠিক সেই দুই পরিণতি, যা ৩৯:২৩ এইমাত্র উল্লেখ করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Half Named for Both",
          "bn": "এক পক্ষের নামেই দুই পক্ষ"
        },
        "p": [
          {
            "en": "Ibn Kathir names the device. In this verse, he says, one of the two parts was made to suffice for the other, citing a line of poetry: fa-ma adri idha yammamtu ardan, uridu l-khayra, ayyuhuma yalini. I do not know, when I set out for a land seeking good, which of the two will fall to me (our translation). The poet names only the good, yet asks about both, and Ibn Kathir glosses the pair: the good or the evil. The hearer supplies the missing half, as the hearer of the verse does.",
            "bn": "ইবন কাসীর কৌশলটির নাম বলে দেন। তাঁর ভাষায়, এ আয়াতে দুই অংশের একটিকেই অন্যটির জন্য যথেষ্ট ধরা হয়েছে। প্রমাণ হিসেবে তিনি কবিতার একটি চরণ আনেন: 'ফামা আদরী ইযা ইয়াম্মামতু আরদান, উরীদুল খাইরা, আইয়ুহুমা ইয়ালীনী'। অর্থাৎ, কল্যাণের খোঁজে কোনো দেশের দিকে রওনা হলে আমি জানি না, দুইয়ের কোনটি আমার ভাগে পড়বে (আমাদের অনুবাদ)। কবি নাম নিয়েছেন শুধু কল্যাণের, অথচ প্রশ্ন করছেন দুটিকে নিয়েই। ইবন কাসীর জোড়াটা খুলে বলেন: কল্যাণ, নাকি অকল্যাণ। বাকি অর্ধেকটা শ্রোতা নিজেই বসিয়ে নেয়, আয়াতের শ্রোতাও তা-ই করে।"
          },
          {
            "en": "He sets the verse beside others that centre on the face. Verse 67:22 asks whether he who walks fallen on his face is better guided than he who walks upright on a straight path, and 54:48 speaks of the Day they are dragged into the Fire on their faces. Verse 17:97, which he does not cite here, says they will be gathered on their faces. In each, the face is where the end of a life shows.",
            "bn": "আয়াতটিকে তিনি রাখেন সেইসব আয়াতের পাশে, যার কেন্দ্রে আছে মুখ। ৬৭:২২ প্রশ্ন করে, যে উপুড় হয়ে মুখের ভরে চলে সে বেশি সঠিক পথে, নাকি যে সোজা হয়ে সরল পথে চলে? ৫৪:৪৮ বলে সেই দিনের কথা, যেদিন তাদের মুখের ভরে আগুনে টেনে নেওয়া হবে। ইবন কাসীর এখানে ১৭:৯৭ আনেননি, তবে সেখানে আছে, তাদের মুখের ভরে একত্র করা হবে। প্রতিটি জায়গায় জীবনের পরিণতি ফুটে ওঠে মুখেই।"
          },
          {
            "en": "As-Sa'di fills the comparison from the other end. He opens with the absent man: is he whom Allah guided, and enabled to walk the road that leads to the abode of His honour, equal to him who stayed in misguidance and held to his stubbornness until he came to the Resurrection? On his reading the missing half is a man guided along the road, not merely safe at its end; that guidance is what 39:23 names as Allah's, discussed under that verse. The punishment is the end of a road kept to.",
            "bn": "সা'দী তুলনাটা ভরেন উল্টো দিক থেকে। তিনি শুরু করেন অনুপস্থিত মানুষটিকে দিয়ে: আল্লাহ যাকে হিদায়াত দিয়েছেন আর তাঁর সম্মানের আবাসে পৌঁছানোর পথে চলার তাওফীক দিয়েছেন, সে কি তার সমান, যে গোমরাহিতে রয়ে গেছে আর কিয়ামত এসে পড়া পর্যন্ত জেদ আঁকড়ে থেকেছে? তাঁর পাঠে উহ্য অংশটি এমন মানুষ, যে পথ চলতে চলতে হিদায়াত পেয়েছে, শুধু শেষ মাথায় নিরাপদ নয়। এ সেই হিদায়াত, যাকে ৩৯:২৩ আল্লাহর হিদায়াত বলেছে। ওই আয়াতের আলোচনায় এ নিয়ে কথা হয়েছে। শাস্তিটা আসলে আঁকড়ে রাখা এক পথের শেষ মাথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Falling, Dragged or Thrown Bound",
          "bn": "পড়া, টানা, নাকি বেঁধে ছোড়া"
        },
        "p": [
          {
            "en": "How does a man shield himself with his face? At-Tabari says plainly that the people of interpretation differed. The first group says he is thrown into Jahannam face down, mukbuban 'ala wajhihi, and that is his shielding. Under it he gives Mujahid, through Ibn Abi Najih: yakhirru 'ala wajhihi fi n-nar, he falls on his face in the Fire. In the same report the verse is likened to 41:40.",
            "bn": "মুখ দিয়ে কেউ নিজেকে বাঁচায় কীভাবে? তাবারী সোজাসুজি জানান, তাফসীরবিদদের মধ্যে এ নিয়ে মতভেদ আছে। একদল বলেন, তাকে উপুড় করে জাহান্নামে ছুড়ে ফেলা হবে, 'মাকবূবান আলা ওয়াজহিহী', আর এটাই তার ঠেকানো। এ মতের পক্ষে তিনি ইবন আবী নাজীহের সূত্রে মুজাহিদের কথা আনেন: 'ইয়াখিররু আলা ওয়াজহিহী ফিন-নার', সে আগুনের মধ্যে মুখ থুবড়ে পড়বে। একই বর্ণনায় আয়াতটিকে মেলানো হয়েছে ৪১:৪০-এর সঙ্গে।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi report Mujahid with a different verb, yujarru 'ala wajhihi, he is dragged on his face in the Fire. The second view at-Tabari records is that he is led to the Fire with his arms bound, maktufan, then thrown in, so that the first thing of him the Fire touches is his face. He adds that this view is mentioned from Ibn 'Abbas by a route he disliked to mention because its chain is weak. Al-Qurtubi gives the same bound-and-thrown reading from 'Ata' and Ibn Zayd.",
            "bn": "কুরতুবী ও বাগাভী মুজাহিদের কথা আনেন ভিন্ন ক্রিয়ায়: 'ইউজাররু আলা ওয়াজহিহী', তাকে মুখের ভরে আগুনের মধ্যে টেনে নেওয়া হবে। তাবারীর লেখা দ্বিতীয় মতটি হল, হাত বাঁধা অবস্থায়, 'মাকতূফান', তাকে আগুনের দিকে নিয়ে গিয়ে ছুড়ে ফেলা হবে, ফলে আগুন সবার আগে ছোঁবে তার মুখ। তিনি এটাও জানান, মতটি ইবন আব্বাস (রাঃ) থেকে এমন এক সূত্রে উল্লেখ করা হয়, যার সনদ দুর্বল বলে তিনি তা উল্লেখ করা পছন্দ করেননি। বাঁধা অবস্থায় ছুড়ে ফেলার এই ব্যাখ্যাই কুরতুবী আনেন আতা ও ইবন যায়দ থেকে।"
          },
          {
            "en": "Al-Baghawi's report from 'Ata' has another posture: he is thrown into the Fire upside down, mankusan, and the first part of him it touches is his face. Al-Qurtubi and al-Baghawi also record a longer picture from Muqatil, of hands chained to the neck and a burning rock hung there whose heat he cannot push from his face; it is Muqatil's alone, given without a chain. For all their differences the readings meet at a single point: the face, which a person protects before anything else, takes the blow.",
            "bn": "বাগাভীর বর্ণনায় আতার কথায় ভঙ্গিটা আবার আলাদা: তাকে মাথা নিচে দিয়ে উল্টো করে, 'মানকূসান', আগুনে ফেলা হবে, আর আগুন প্রথম ছোঁবে তার মুখ। কুরতুবী ও বাগাভী মুকাতিল থেকে আরও দীর্ঘ এক ছবিও উদ্ধৃত করেন। সেখানে হাত গলার সঙ্গে শিকলে বাঁধা, গলায় ঝুলছে জ্বলন্ত এক পাথর, যার তাপ সে মুখ থেকে সরাতে পারে না। কথাটা কেবল মুকাতিলের, কোনো সনদ ছাড়া আনা। এত পার্থক্য সত্ত্বেও ব্যাখ্যাগুলো এক জায়গায় এসে মেলে: মানুষ সবার আগে যে মুখকে আগলে রাখে, আঘাতটা পড়ে সেখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Hands Cannot Help",
          "bn": "হাত যখন কাজে আসে না"
        },
        "p": [
          {
            "en": "Several commentators explain why it is the face, of all things. The Muyassar says he is cast in shackled, so he can guard against the Fire only with his face. As-Sa'di gives the same reason in his own words: he shields himself with his face because his hands and his feet have been shackled. Ma'arif al-Qur'an makes the contrast with this life explicit. Here, when something harmful comes, a person fends it off with hands and feet to protect the face; there, with hands and feet tied, the face itself becomes the shield.",
            "bn": "এত কিছু থাকতে মুখই কেন, তার ব্যাখ্যা কয়েকজন তাফসীরকার দিয়েছেন। মুয়াসসার বলে, তাকে শিকলে বেঁধে ফেলা হবে, তাই মুখ ছাড়া আর কিছু দিয়ে সে আগুন ঠেকাতে পারবে না। সা'দীও নিজের ভাষায় একই কারণ বলেন: তার হাত-পা শিকলে বাঁধা, তাই সে মুখ দিয়ে ঠেকায়। মাআরিফুল কুরআন এ জীবনের সঙ্গে তুলনাটা খুলে দেখায়। এখানে ক্ষতিকর কিছু এলে মানুষ হাত-পা দিয়ে তা সরিয়ে মুখ বাঁচায়। সেখানে হাত-পা বাঁধা, তাই মুখটাই হয়ে ওঠে ঢাল।"
          },
          {
            "en": "As-Sa'di adds what makes this so severe: the face is the noblest of the limbs, and the least of the punishment leaves its mark on it. The same remark of his is discussed under 54:48, where the faces are dragged. Al-Baghawi glosses su' al-'adhab, the worst of the punishment, with a single word, shiddatuhu, its severity. So the verse does not picture a man escaping by some cleverness. It pictures him meeting the hardest part of the punishment with the part of himself he would most want to spare.",
            "bn": "ব্যাপারটা এত কঠিন কেন, সা'দী তাও বলেন: অঙ্গগুলোর মধ্যে মুখ সবচেয়ে সম্মানিত, আর শাস্তির সামান্যতম অংশও তাতে দাগ ফেলে। তাঁর এই কথা ৫৪:৪৮-এর আলোচনায়ও এসেছে, যেখানে মুখের ভরে টেনে নেওয়ার কথা। বাগাভী 'সূউল আযাব', মানে ভয়াবহ শাস্তি, কথাটার ব্যাখ্যা দেন মাত্র এক শব্দে: 'শিদ্দাতুহূ', তার তীব্রতা। তাই আয়াতটি এমন কারও ছবি আঁকে না, যে কোনো কৌশলে পার পেয়ে যায়। ছবিটা বরং এমন মানুষের, যে শাস্তির সবচেয়ে কঠিন অংশের মুখোমুখি হয় নিজের সেই অঙ্গ দিয়ে, যাকে সে সবচেয়ে বেশি বাঁচিয়ে রাখতে চাইত।"
          }
        ]
      },
      {
        "h": {
          "en": "Taqwa's Verb in Two Places",
          "bn": "দুই জায়গায় তাকওয়ার ক্রিয়া"
        },
        "p": [
          {
            "en": "The wording itself shows something that none of the commentaries read for this verse remarks on. Yattaqi, he shields himself, is the verb of taqwa. Shortly before, 39:20 used it for the other party: lakini lladhina ttaqaw rabbahum, but those who feared their Lord have chambers built above chambers. And 39:28 says the Qur'an came la'allahum yattaqun, so that they may be mindful. The passage uses the same verb for the believer's choice in this life and for the condemned man's reflex on that Day.",
            "bn": "শব্দচয়নের একটা দিক আয়াতের ভাষাতেই চোখে পড়ে, যদিও এ আয়াতের জন্য পড়া কোনো তাফসীর তা নিয়ে কিছু বলেনি। 'ইয়াত্তাকী', সে নিজেকে বাঁচায়, এটি তাকওয়ারই ক্রিয়া। একটু আগেই ৩৯:২০ ক্রিয়াটি এনেছে অন্য দলের জন্য: 'লাকিনিল্লাযীনাত্তাকাও রাব্বাহুম', কিন্তু যারা তাদের রবকে ভয় করেছে, তাদের জন্য প্রাসাদের উপর প্রাসাদ। আর ৩৯:২৮ বলে, কুরআন এসেছে 'লাআল্লাহুম ইয়াত্তাকূন', যাতে তারা সাবধান হয়। দুনিয়াতে মুমিনের বেছে নেওয়া পথ, আর সেদিন দণ্ডিত মানুষের আত্মরক্ষার মরিয়া চেষ্টা, দুটোর জন্যই এখানে একই ক্রিয়া।"
          },
          {
            "en": "Read together, the verses set out a choice about timing. Taqwa in this world is a guarding done with the whole of a life: with hands that give and hold back, feet that walk towards some places and away from others, a heart that fears its Lord. On as-Sa'di's and Ma'arif al-Qur'an's reading, this verse shows what is left when it was never done: bound hands and feet, and a face lifted against the worst of the punishment. Everyone guards himself with something. The question is when.",
            "bn": "পাশাপাশি পড়লে আয়াতগুলো সময় বেছে নেওয়ার প্রশ্ন সামনে আনে। দুনিয়ার তাকওয়া মানে গোটা জীবন দিয়ে নিজেকে বাঁচানো। হাত দান করে, আবার দরকারে থেমেও যায়। পা কোনো জায়গার দিকে যায়, কোনো জায়গা এড়িয়ে চলে। অন্তর তার রবকে ভয় করে। সা'দী ও মাআরিফুল কুরআনের ব্যাখ্যায় এ আয়াত দেখায়, সেই বাঁচানো কখনো না ঘটলে শেষে কী পড়ে থাকে: বাঁধা হাত-পা, আর ভয়াবহ শাস্তির সামনে তুলে ধরা একটা মুখ। প্রত্যেকেই কিছু না কিছু দিয়ে নিজেকে বাঁচায়। প্রশ্ন শুধু কখন।"
          }
        ]
      },
      {
        "h": {
          "en": "Told to Taste Their Earnings",
          "bn": "নিজের উপার্জনের স্বাদ"
        },
        "p": [
          {
            "en": "Wa-qila li-z-zalimin: and it will be said to the wrongdoers. The verb names no speaker, and at-Tabari keeps it that way: it will be said on that Day. Al-Qurtubi and al-Baghawi name the speakers as the keepers of the Fire, al-khazana. Ibn Kathir and as-Sa'di describe the tone instead. He is rebuked, says Ibn Kathir, and as-Sa'di calls the words tawbikh and taqri', reproach and rebuke. Ibn Kathir also accounts for the turn from the single man to the plural: it is said to him and to those like him among the wrongdoers.",
            "bn": "ওয়া কীলা লিয-যালিমীন: আর যালিমদের বলা হবে। ক্রিয়াটিতে বক্তার নাম নেই, তাবারীও নাম আনেন না: সেদিন বলা হবে। কুরতুবী ও বাগাভী বক্তার নাম বলে দেন: জাহান্নামের প্রহরীরা, 'আল-খাযানা'। ইবন কাসীর ও সা'দী বক্তার বদলে কথার সুরটা ধরিয়ে দেন। ইবন কাসীর বলেন, তাকে ধমক দেওয়া হবে, আর সা'দী কথাগুলোকে বলেন 'তাওবীখ' ও 'তাকরী', ভর্ৎসনা আর তিরস্কার। শুরুতে একজন মানুষের কথা, শেষে অনেকের উদ্দেশে কথা। এই বদলের ব্যাখ্যাও ইবন কাসীর দেন: কথাটা বলা হবে তাকে, আর যালিমদের মধ্যে তার মতো সবাইকে।"
          },
          {
            "en": "Who are the wrongdoers? For at-Tabari they are those who wronged themselves by earning Allah's displeasure for themselves; for as-Sa'di, those who wronged themselves through disbelief and sins. Al-Qurtubi has the keepers speak simply to the disbelievers. Then dhuqu ma kuntum taksibun, taste what you used to earn. At-Tabari, the Muyassar and al-Baghawi read it as tasting the wabal, the evil consequence, of what was earned, and at-Tabari and the Muyassar specify the sins against Allah earned in the world. Al-Qurtubi reads it as the recompense of what they earned of sins.",
            "bn": "যালিম কারা? তাবারীর মতে তারা, যারা নিজেদের জন্য আল্লাহর অসন্তুষ্টি কামাই করে নিজেদের উপর যুলুম করেছে। সা'দীর মতে তারা, যারা কুফর ও গুনাহ দিয়ে নিজেদের উপর যুলুম করেছে। কুরতুবীর বর্ণনায় প্রহরীরা কথাটা বলে সরাসরি কাফিরদের। তারপর 'যূকূ মা কুনতুম তাকসিবূন', তোমরা যা উপার্জন করতে, তার স্বাদ নাও। তাবারী, মুয়াসসার ও বাগাভী এর অর্থ করেন উপার্জনের 'ওয়াবাল', মানে মন্দ পরিণাম চেখে দেখা। তাবারী ও মুয়াসসার আরও খুলে বলেন, দুনিয়াতে আল্লাহর নাফরমানি করে যা কামানো হয়েছে। কুরতুবীর মতে এ হল গুনাহ থেকে কামানো জিনিসের প্রতিফল।"
          },
          {
            "en": "Al-Qurtubi sets a verse beside it without giving its place: hadha ma kanaztum li-anfusikum fa-dhuqu ma kuntum taknizun. It is 9:35, said over those who hoarded: this is what you hoarded for yourselves, so taste what you used to hoard. Both endings share a shape: taste, then what you used to do, in the form Arabic uses for a settled habit, so what is tasted is named by what was gathered. None of the commentaries read for this verse attaches a hadith to it, and none gives an occasion of revelation.",
            "bn": "কুরতুবী এর পাশে আরেকটি আয়াত রাখেন, কোথাকার আয়াত তা না বলেই: 'হাযা মা কানাযতুম লিআনফুসিকুম ফাযূকূ মা কুনতুম তাকনিযূন'। এটি ৯:৩৫, যারা সম্পদ জমিয়ে রাখত তাদের বলা হবে: এ হল তা, যা তোমরা নিজেদের জন্য জমিয়েছিলে, কাজেই যা জমাতে তার স্বাদ নাও। দুই সমাপ্তির গড়ন একই: স্বাদ নাও, তারপর তোমরা যা করতে, আরবির সেই গঠনে, যা লেগে থাকা অভ্যাস বোঝায়। ফলে যা চাখতে হয়, তার নাম রাখা হয়েছে জমানো জিনিসেরই নামে। এ আয়াতের জন্য পড়া কোনো তাফসীর এর সঙ্গে কোনো হাদীস জোড়েনি, নাযিলের কোনো উপলক্ষও বলেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "No Living Face Is Meant",
          "bn": "জীবিত কারও মুখ নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: the wrongdoers it names, on the Day of Resurrection, under Allah's judgement. It licenses nothing against any living person or community. No reader may picture a neighbour, a relative or an opponent with his face lifted against the Fire. As-Sa'di identifies the man of the verse by his end, someone who held to misguidance until he came to the Resurrection, and no one alive has reached that end. The verses that follow, 39:25 and 39:26, turn to earlier peoples who denied.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: কিয়ামতের দিন আল্লাহর বিচারের সামনে সেই যালিমদের কথা, যাদের কথা সে বলেছে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিবেশী, আত্মীয় বা প্রতিপক্ষ কাউকে আগুনের সামনে মুখ তুলে ধরা অবস্থায় কল্পনা করার অধিকার কোনো পাঠকের নেই। সা'দী আয়াতের মানুষটিকে চিনিয়েছেন তার পরিণতি দিয়ে: কিয়ামত আসা পর্যন্ত যে গোমরাহিতে লেগে ছিল। জীবিত কেউ সেই পরিণতিতে পৌঁছায়নি। পরের দুই আয়াত, ৩৯:২৫ ও ৩৯:২৬, ফিরে যায় আগের সেই জাতিগুলোর দিকে, যারা অস্বীকার করেছিল।"
          },
          {
            "en": "What the verse hands the reader is a mirror, and the mirror shows a reflex. When something comes at the face in this life, the hands go up before thought. Ma'arif al-Qur'an, describing its loss on that Day, stops to seek refuge with Allah from such a fate, the right response here too. The hands that can still rise today can be raised in du'a, opened in charity and held back from harm. The face that would have to shield its owner then can be lowered in sajdah now.",
            "bn": "আয়াতটি পাঠকের হাতে তুলে দেয় একটা আয়না, আর আয়নায় দেখা যায় এক সহজাত ভঙ্গি। এ জীবনে মুখের দিকে কিছু ছুটে এলে ভাবার আগেই হাত উঠে যায়। মাআরিফুল কুরআন সেদিন সেই ভঙ্গি হারিয়ে যাওয়ার বর্ণনা দিয়ে থেমে যায়, আর এমন পরিণতি থেকে আল্লাহর কাছে আশ্রয় চায়। এখানেও সেটাই সঠিক জবাব। যে হাত আজও উঠতে পারে, তা দোয়ায় তোলা যায়, দানে খোলা যায়, অন্যায় থেকে গুটিয়ে রাখা যায়। যে মুখকে সেদিন মালিককে বাঁচানোর ঢাল হতে হবে, আজ তা সিজদায় নামিয়ে রাখা যায়।"
          }
        ]
      }
    ]
  },
  "39:27": {
    "sections": [
      {
        "h": {
          "en": "A Pause After the Disgrace",
          "bn": "লাঞ্ছনার পর একটু থামা"
        },
        "p": [
          {
            "en": "Wa-laqad darabna li-n-nasi fi hadha al-Qur'ani min kulli mathalin la'allahum yatadhakkarun: and We have certainly set out for people in this Qur'an every kind of example, that they might remember. It comes straight after a hard passage. In 39:24 a man tries to shield his face from the punishment on the Day of Resurrection. In 39:25 those before them denied, and punishment came from where they did not perceive. In 39:26 Allah made them taste disgrace in this life, and the Hereafter's punishment is greater.",
            "bn": "ওয়া লাকাদ দারাবনা লিন-নাসি ফী হাযাল কুরআনি মিন কুল্লি মাসালিন লা'আল্লাহুম ইয়াতাযাক্কারূন: আমি এ কুরআনে মানুষের জন্য সব রকমের দৃষ্টান্ত তুলে ধরেছি, যাতে তারা উপদেশ গ্রহণ করে। এর ঠিক আগে আছে কয়েকটি কঠিন আয়াত। ৩৯:২৪ আয়াতে ক্বিয়ামতের দিন এক ব্যক্তি মুখ দিয়ে শাস্তি ঠেকাতে চাইছে। ৩৯:২৫ আয়াত জানায়, তাদের আগের লোকেরাও অস্বীকার করেছিল, আর শাস্তি এসেছিল এমন দিক থেকে যা তারা টেরও পায়নি। ৩৯:২৬ আয়াতে আল্লাহ তাদের দুনিয়াতেই লাঞ্ছনার স্বাদ দিলেন, আর আখিরাতের শাস্তি এর চেয়েও বড়।"
          },
          {
            "en": "Then the voice changes. Allah speaks in the plural of majesty, and He speaks about the Book itself: what it has done for people, and why. Read in its place, the verse turns the listener from the scenes just passed to the practice behind them. Those scenes were not stories told for their own sake. They belong to a way of speaking that runs through the whole Qur'an, the setting out of examples, and the verse names that practice's single stated aim: remembering.",
            "bn": "এরপর কথার সুর বদলে যায়। আল্লাহ সম্মানসূচক বহুবচনে কথা বলছেন, আর বলছেন কিতাবটি নিয়েই: মানুষের জন্য এ কিতাব কী করেছে, এবং কেন। নিজের জায়গায় রেখে পড়লে বোঝা যায়, আয়াতটি শ্রোতাকে সদ্য পেরিয়ে আসা দৃশ্যগুলো থেকে সরিয়ে সেগুলোর পেছনের রীতির দিকে নিয়ে যায়। ওই দৃশ্যগুলো শুধু গল্প বলার জন্য বলা হয়নি। পুরো কুরআনজুড়ে কথা বলার যে ধরন চলে, দৃষ্টান্ত তুলে ধরা, এগুলো তারই অংশ। আর আয়াতটি সেই রীতির একমাত্র ঘোষিত লক্ষ্যের নাম বলে দেয়: উপদেশ গ্রহণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Set Out for People",
          "bn": "মানুষের সামনে তুলে ধরা"
        },
        "p": [
          {
            "en": "Darabna comes from daraba, whose everyday sense is to strike, and which with mathal means to set out or put forth an example. The commentators restate the verb in their own words. Ibn Kathir writes bayyanna li-n-nasi fihi bi-darbi al-amthal: We have made things clear to people in it by setting out examples. At-Tabari writes maththalna, We have given examples. In both the stress falls on making something plain. The verb is in the past tense: the setting out is described as already done.",
            "bn": "দারাবনা এসেছে দারাবা থেকে। এর সাধারণ অর্থ আঘাত করা, তবে মাসাল শব্দের সঙ্গে বসলে অর্থ হয় দৃষ্টান্ত পেশ করা। তাফসীরকারেরা ক্রিয়াটিকে নিজেদের ভাষায় খুলে বলেন। ইবন কাসীর লেখেন, বাইয়ান্না লিন-নাসি ফীহি বিদারবিল আমসাল: দৃষ্টান্ত পেশ করে আমি মানুষের জন্য এতে সবকিছু স্পষ্ট করেছি। তাবারী লেখেন মাসসালনা, অর্থাৎ আমি উদাহরণ দিয়েছি। দুজনের কথাতেই জোরটা পড়ে কোনো কিছু পরিষ্কার করে দেওয়ার উপর। ক্রিয়াটি অতীত কালের। দৃষ্টান্ত পেশ করার কাজটা ইতিমধ্যে হয়ে গেছে।"
          },
          {
            "en": "Li-n-nas, for people. The wording is wide, and as-Sa'di keeps it wide: he says only that Allah informs us He has set out in the Qur'an examples of every kind, naming no particular audience. At-Tabari narrows the address. In his reading the examples were set out li-ha'ula'i al-mushrikina bi-llah, for these who associated partners with Allah, the people of the surrounding verses, and the Muyassar uses the same words. The two readings stand side by side here: one keeps the verse's own generality, the other ties it to its first setting.",
            "bn": "লিন-নাস, মানুষের জন্য। শব্দটা ব্যাপক, আর সা'দী সেটাকে ব্যাপকই রাখেন। তিনি শুধু বলেন, আল্লাহ জানাচ্ছেন যে তিনি কুরআনে সব ধরনের দৃষ্টান্ত পেশ করেছেন। আলাদা করে কোনো শ্রোতাগোষ্ঠীর নাম তিনি নেন না। তাবারী সম্বোধনটা সংকুচিত করেন। তাঁর ব্যাখ্যায় দৃষ্টান্তগুলো পেশ করা হয়েছিল লি-হা-উলাইল মুশরিকীনা বিল্লাহ, অর্থাৎ আল্লাহর সঙ্গে শরিক করা এই লোকদের জন্য, যাদের কথা আশপাশের আয়াতে এসেছে। মুয়াসসারও একই শব্দ ব্যবহার করে। দুটি ব্যাখ্যা এখানে পাশাপাশি থাকছে। একটি আয়াতের নিজস্ব ব্যাপকতা ধরে রাখে, অন্যটি আয়াতকে তার প্রথম প্রেক্ষাপটের সঙ্গে বেঁধে দেয়।"
          },
          {
            "en": "Fi hadha al-Qur'an, in this Qur'an. The demonstrative points at the very recitation being heard. The examples are not kept somewhere else, in another book or a later explanation; they are inside what is being recited now. Within this surah alone the listener has just passed a field that greens and then turns yellow and becomes debris in 39:21, and earlier peoples who denied in 39:25 and 39:26. No search outside is needed, only attention enough to notice an example being made.",
            "bn": "ফী হাযাল কুরআন, এই কুরআনে। 'এই' শব্দটা ইঙ্গিত করে ঠিক সেই তিলাওয়াতের দিকে, যা এখন শোনা হচ্ছে। দৃষ্টান্তগুলো অন্য কোনো বইয়ে বা পরের কোনো ব্যাখ্যায় তোলা নেই, যা পড়া হচ্ছে তার ভেতরেই আছে। শুধু এই সূরাতেই শ্রোতা একটু আগে পেরিয়ে এসেছেন ৩৯:২১ আয়াতের সেই ফসল, যা সবুজ হয়ে ওঠে, তারপর হলুদ হয়, শেষে খড়কুটো হয়ে যায়। পেরিয়ে এসেছেন ৩৯:২৫ ও ৩৯:২৬ আয়াতের অস্বীকারকারী পূর্ববর্তী জাতিগুলোকেও। বাইরে খোঁজার দরকার নেই, দরকার শুধু এতটুকু মনোযোগ, যাতে টের পাওয়া যায় কখন একটা দৃষ্টান্ত তৈরি হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Glosses on Every Example",
          "bn": "সব রকমের দৃষ্টান্ত: চার ব্যাখ্যা"
        },
        "p": [
          {
            "en": "What does min kulli mathal, of every example, take in? The commentaries consulted here do not answer in one voice. At-Tabari reads it as examples min amthali al-quruni li-l-umami al-khaliya: examples from the generations, the nations that have passed away, set out takhwifan minna lahum wa tahdhiran, to make them fear and to warn them. The Muyassar repeats this almost word for word. On this reading every example points mainly to the record of earlier peoples, which the two verses before had just touched.",
            "bn": "মিন কুল্লি মাসাল, সব রকমের দৃষ্টান্ত, এর ভেতরে কী কী পড়ে? যে তাফসীরগুলো সামনে আছে, সেগুলো এক সুরে উত্তর দেয় না। তাবারীর মতে এগুলো মিন আমসালিল কুরূনি লিল-উমামিল খালিয়া, অর্থাৎ বিগত প্রজন্ম ও বিলুপ্ত জাতিগুলোর দৃষ্টান্ত। এগুলো পেশ করা হয়েছে তাখবীফান মিন্না লাহুম ওয়া তাহযীরান, তাদের ভয় দেখাতে ও সতর্ক করতে। মুয়াসসার প্রায় হুবহু একই কথা বলে। এই ব্যাখ্যায় 'সব রকমের দৃষ্টান্ত' মূলত পূর্ববর্তী জাতিগুলোর ইতিহাসের দিকে ইঙ্গিত করে, যার কথা আগের দুই আয়াতে সবে এসেছে।"
          },
          {
            "en": "Al-Qurtubi gives two readings. His opening reading is min kulli mathalin yahtajuna ilayh: of every example they have need of. He supports it with 6:38, ma farratna fi al-kitabi min shay', We have not neglected anything in the Book. The other he introduces with qila, it has been said: ma dhakarnahu min ihlaki al-umami al-salifa mathalun li-ha'ula'i, what We mentioned of the destruction of past nations is an example for these people. So al-Qurtubi holds both a wide reading and a narrow reading, and he places the wide reading ahead.",
            "bn": "কুরতুবী দুটি ব্যাখ্যা দেন। প্রথমটি হলো মিন কুল্লি মাসালিন ইয়াহতাজূনা ইলাইহ: যত দৃষ্টান্তের তাদের প্রয়োজন, তার সবই। এর সমর্থনে তিনি ৬:৩৮ আয়াত আনেন, মা ফাররাতনা ফিল কিতাবি মিন শাই, আমি কিতাবে কোনো কিছুই বাদ রাখিনি। দ্বিতীয়টি তিনি আনেন 'কীলা', অর্থাৎ 'বলা হয়েছে' দিয়ে: পূর্ববর্তী জাতিগুলোর ধ্বংসের যে বিবরণ আমি দিয়েছি, তা-ই এদের জন্য দৃষ্টান্ত। কুরতুবী তাই ব্যাপক ও সংকীর্ণ দুই ব্যাখ্যাই রাখেন, আর ব্যাপকটিকে রাখেন আগে।"
          },
          {
            "en": "As-Sa'di reads the phrase widest of all. Allah, he says, set out in the Qur'an min jami' al-amthal, from all the examples: amthal ahl al-khayr wa amthal ahl al-sharr, examples of the people of good and of the people of evil; amthal al-tawhid wa al-shirk, examples of worshipping Allah alone and of associating partners with Him; and every example that brings the realities of things near. Ibn Kathir speaks of examples in general and does not list them. The article keeps all four glosses side by side and chooses none.",
            "bn": "সা'দী কথাটিকে সবচেয়ে ব্যাপক অর্থে পড়েন। তাঁর ভাষায় আল্লাহ কুরআনে পেশ করেছেন মিন জামী'ইল আমসাল, সব ধরনের দৃষ্টান্ত। ভালো মানুষদের দৃষ্টান্ত, মন্দ মানুষদের দৃষ্টান্ত। তাওহিদের দৃষ্টান্ত, শিরকের দৃষ্টান্ত। আর এমন প্রতিটি দৃষ্টান্ত, যা বস্তুর আসল রূপকে কাছে এনে দেয়। ইবন কাসীর সাধারণভাবে দৃষ্টান্তের কথা বলেন, কোনো তালিকা দেন না। এ লেখা চারটি ব্যাখ্যাকেই পাশাপাশি রাখছে, কোনোটিকে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Bringing the Meaning Near",
          "bn": "অর্থকে কাছে টেনে আনা"
        },
        "p": [
          {
            "en": "Ibn Kathir gives the reason the method works in a single clause: fa-inna al-mathala yuqarribu al-ma'na ila al-adhhan, for an example brings the meaning close to minds. A truth stated in the abstract can be accepted and still be left at a distance. Set out in an example, the same truth arrives inside something the listener already knows how to picture. As-Sa'di's phrase, every example that brings near the realities of things, makes the same point from the other side: the reality was always there, and the example closes the gap.",
            "bn": "পদ্ধতিটা কেন কাজ করে, ইবন কাসীর তা এক বাক্যে বলে দেন: ফা-ইন্নাল মাসালা ইউকাররিবুল মা'না ইলাল আযহান, কেননা দৃষ্টান্ত অর্থকে মনের কাছে নিয়ে আসে। বিমূর্তভাবে বলা সত্য মানুষ মেনে নিতে পারে, তবু তা দূরেই পড়ে থাকে। দৃষ্টান্তে বললে সেই একই সত্য এমন কিছুর ভেতর দিয়ে আসে, যার ছবি শ্রোতা আগে থেকেই মনে আঁকতে পারেন। সা'দীর কথাটাও একই দিকে যায়, তবে অন্য পাশ থেকে: দৃষ্টান্ত বস্তুর আসল রূপকে কাছে আনে। আসল সত্যটা সব সময়ই ছিল, দৃষ্টান্ত শুধু তার আর মনের মাঝখানের দূরত্বটা মুছে দেয়।"
          },
          {
            "en": "He then cites 30:28: daraba lakum mathalan min anfusikum, He has set out for you an example from yourselves. His gloss is short: ta'lamunahu min anfusikum, you know it from yourselves. That verse asks whether those whom people own share as equals in what they have been given, so that the owners fear them as they fear one another. The listener answers from experience before any argument is made. The example stands on ground the listener already occupies, and the meaning is built on it.",
            "bn": "এরপর তিনি ৩০:২৮ আয়াত উদ্ধৃত করেন: দারাবা লাকুম মাসালাম মিন আনফুসিকুম, তিনি তোমাদের জন্য তোমাদের নিজেদের মধ্য থেকেই একটি দৃষ্টান্ত পেশ করেছেন। তাঁর ব্যাখ্যা ছোট: তা'লামূনাহু মিন আনফুসিকুম, তোমরা নিজেদের থেকেই তা জানো। সে আয়াতে প্রশ্ন করা হয়েছে, মানুষ যাদের মালিক, তারা কি মালিককে দেওয়া রিযিকে সমান অংশীদার, যাতে মালিকেরা তাদের তেমনই ভয় করে যেমন একে অপরকে করে? কোনো যুক্তি শুরু হওয়ার আগেই শ্রোতা নিজের অভিজ্ঞতা থেকে উত্তর দিয়ে দেন। দৃষ্টান্তটা দাঁড়ায় এমন জমিতে, যেখানে শ্রোতা আগে থেকেই আছেন, আর অর্থটা গড়ে ওঠে তার উপর।"
          },
          {
            "en": "The second verse Ibn Kathir cites is 29:43: wa tilka al-amthalu nadribuha li-n-nasi wa ma ya'qiluha illa al-'alimun, and these examples We set out for people, and none grasp them except those who know. The pairing is instructive. An example brings the meaning near, yet bringing it near does not force it in. Both verses say the examples are set out for people. Taking hold of them is a further step, and 29:43 names those who take it: the ones who know.",
            "bn": "ইবন কাসীরের উদ্ধৃত দ্বিতীয় আয়াতটি ২৯:৪৩: ওয়া তিলকাল আমসালু নাদরিবুহা লিন-নাস, ওয়া মা ইয়া'কিলুহা ইল্লাল 'আলিমূন, এসব দৃষ্টান্ত আমি মানুষের জন্য পেশ করি, কিন্তু জ্ঞানীরা ছাড়া কেউ তা বোঝে না। দুটো আয়াত একসঙ্গে রাখলে একটা শিক্ষা পাওয়া যায়। দৃষ্টান্ত অর্থকে কাছে আনে ঠিকই, কিন্তু কাছে আনা মানে জোর করে ভেতরে ঢুকিয়ে দেওয়া নয়। দুই আয়াতই বলে, দৃষ্টান্ত পেশ করা হয় মানুষের জন্য। সেটা আঁকড়ে ধরা আরেক ধাপের কাজ, আর ২৯:৪৩ আয়াত বলে দেয় কারা সেই ধাপ পেরোয়: যারা জানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Remembering That Holds Back",
          "bn": "যে উপদেশ লাগাম টানে"
        },
        "p": [
          {
            "en": "La'allahum yatadhakkarun, that they might remember. The verb is from the root dh-k-r, and the surah has used that root just before. 39:21 closed on la-dhikra li-uli al-albab, a reminder for those of understanding, and 39:22 and 39:23 spoke of dhikr Allah, the remembrance of Allah. Here the root returns as something asked of the listener: the verse does not stop at saying a reminder exists, it hopes that people will take it.",
            "bn": "লা'আল্লাহুম ইয়াতাযাক্কারূন, যাতে তারা উপদেশ গ্রহণ করে। ক্রিয়াটি এসেছে যা-কাফ-রা ধাতু থেকে, আর সূরাটি একটু আগেই এই ধাতু ব্যবহার করেছে। ৩৯:২১ আয়াত শেষ হয়েছে লা-যিকরা লি-উলিল আলবাব দিয়ে, বোধসম্পন্ন লোকদের জন্য নসীহত। ৩৯:২২ ও ৩৯:২৩ আয়াতে এসেছে যিকরুল্লাহ, আল্লাহর স্মরণ। এখানে ধাতুটি ফিরে এসেছে শ্রোতার কাছে একটা দাবি হয়ে। নসীহত যে আছে, শুধু এটুকু বলে আয়াত থামে না। আয়াতের আশা, মানুষ সেই নসীহত গ্রহণ করবে।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi gloss the verb with a single word, yatta'izun: they take admonition, they let the warning work on them. At-Tabari adds a result: li-yatadhakkaru fa-yanzajiru 'amma hum 'alayhi muqimuna min al-kufri bi-llah, so that they remember and are thereby restrained from the disbelief in Allah in which they persist. In his reading, remembering is not complete until it stops something. The Muyassar again follows him closely, keeping both the remembering and the being held back.",
            "bn": "কুরতুবী ও বাগাভী ক্রিয়াটির ব্যাখ্যা দেন এক শব্দে: ইয়াত্তা'ইযূন, তারা নসীহত গ্রহণ করে, সতর্কবাণীকে নিজেদের উপর কাজ করতে দেয়। তাবারী এর সঙ্গে একটা ফলও জুড়ে দেন: লি-ইয়াতাযাক্কারূ ফা-ইয়ানযাজিরূ 'আম্মা হুম 'আলাইহি মুকীমূনা মিনাল কুফরি বিল্লাহ। অর্থাৎ যাতে তারা উপদেশ নেয়, আর তার ফলে আল্লাহর প্রতি যে কুফরিতে তারা অটল হয়ে আছে, তা থেকে বিরত হয়। তাঁর ব্যাখ্যায় উপদেশ গ্রহণ পূর্ণ হয় না, যতক্ষণ না তা কিছু একটা থামিয়ে দেয়। মুয়াসসার এখানেও তাঁকে কাছ থেকে অনুসরণ করে, উপদেশ নেওয়া আর বিরত থাকা দুটোই রাখে।"
          },
          {
            "en": "As-Sa'di frames it as the wisdom behind the whole practice. The point of the examples, he says, is that they might remember 'indama nuwaddihu lahum al-haqqa fa-ya'lamuna wa ya'malun: when We make the truth clear to them, so that they know and they act. His two verbs make a pair. Knowing is the first fruit of an example, and acting is the second. The readings differ in emphasis, admonition for al-Qurtubi and al-Baghawi, restraint for at-Tabari, action for as-Sa'di, but none of them stops at information.",
            "bn": "সা'দী একে দেখেন পুরো রীতিটার পেছনের হিকমত হিসেবে। তাঁর ভাষায়, দৃষ্টান্তের উদ্দেশ্য হলো তারা যেন উপদেশ নেয়, 'ইনদামা নুওয়াদ্দিহু লাহুমুল হাক্কা ফা-ইয়া'লামূনা ওয়া ইয়া'মালূন: আমি যখন তাদের সামনে সত্য স্পষ্ট করে দিই, তখন তারা জানে এবং আমল করে। তাঁর দুটি ক্রিয়া জোড়া বেঁধে আছে। জানা হলো দৃষ্টান্তের প্রথম ফল, আমল দ্বিতীয়। ব্যাখ্যাগুলোর জোর ভিন্ন জায়গায়। কুরতুবী ও বাগাভীর কাছে নসীহত গ্রহণ, তাবারীর কাছে বিরত থাকা, সা'দীর কাছে আমল। তবে কেউই শুধু তথ্য জানাতে গিয়ে থেমে যান না।"
          }
        ]
      },
      {
        "h": {
          "en": "Earlier Peoples Held Up",
          "bn": "পূর্ববর্তীদের ছবি সামনে রাখা"
        },
        "p": [
          {
            "en": "At-Tabari's reading, and al-Qurtubi's second one, tie the verse closely to what precedes it. The examples are the generations that went before, and 39:25 has just said kadhdhaba alladhina min qablihim: those before them denied, and the punishment came to them from where they did not perceive. On this reading a people's story is held up so that its hearers can see the shape of their own choice in someone else's outcome, while there is still time for that outcome not to become theirs. At-Tabari's word for the purpose is tahdhir, warning.",
            "bn": "তাবারীর ব্যাখ্যা আর কুরতুবীর দ্বিতীয় ব্যাখ্যা আয়াতটিকে আগের আয়াতগুলোর সঙ্গে শক্ত করে বেঁধে দেয়। এখানে দৃষ্টান্ত মানে বিগত প্রজন্মগুলো। ৩৯:২৫ আয়াত সবে বলেছে, কাযযাবাল্লাযীনা মিন কাবলিহিম: তাদের আগের লোকেরা অস্বীকার করেছিল, আর শাস্তি এসেছিল এমন দিক থেকে যা তারা টের পায়নি। এ ব্যাখ্যায় একটা জাতির কাহিনি সামনে তুলে ধরা হয়, যাতে শ্রোতারা অন্যের পরিণতির মধ্যে নিজেদের বেছে নেওয়া পথের চেহারা দেখতে পান। দেখতে পান এমন সময়ে, যখন সেই পরিণতি এড়ানোর সুযোগ এখনো আছে। উদ্দেশ্য বোঝাতে তাবারীর শব্দ তাহযীর, সতর্ক করা।"
          },
          {
            "en": "This needs saying plainly. These verses speak only of what they name: earlier peoples who denied, and what came to them. They license nothing against any living person or community. Reading a past people as an example is a warning addressed to the reader's own heart, not a verdict to pass on a neighbour, a rival group or another faith. At-Tabari's gloss names those whom the warning first addressed, but the verse's own words are for people, and an example only does its work when the reader lets it turn back on themselves.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এই আয়াতগুলো শুধু সেটুকুই বর্ণনা করে, যা কুরআনের ভাষ্যে আছে: পূর্ববর্তী কিছু জাতি অস্বীকার করেছিল, আর তাদের উপর যা আসার এসেছিল। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। অতীতের কোনো জাতিকে দৃষ্টান্ত হিসেবে পড়া মানে পাঠকের নিজের অন্তরকে সতর্ক করা। প্রতিবেশী, প্রতিপক্ষ কোনো দল বা অন্য ধর্মের মানুষের উপর রায় দেওয়া নয়। তাবারীর ব্যাখ্যা বলে, সতর্কবাণী প্রথমে কাদের উদ্দেশে ছিল। কিন্তু আয়াতের নিজের শব্দ 'মানুষের জন্য'। আর দৃষ্টান্ত তখনই কাজ করে, যখন পাঠক সেটাকে নিজের দিকে ফিরতে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Book Naming Its Method",
          "bn": "কিতাব নিজের রীতির কথা বলে"
        },
        "p": [
          {
            "en": "The verse is the Qur'an speaking about its own way of speaking, and the description does not end with it. The next verse, 39:28, continues: an Arabic Qur'an, without any deviance, that they might become righteous. Both verses close on la'allahum, that they might. In 39:27 the hoped-for result is remembering; in 39:28 it is being mindful of Allah. The examples, in other words, are not set out to be admired as craft. Each description of the Book ends by pointing past the Book to the people who hear it.",
            "bn": "আয়াতটিতে কুরআন নিজের বলার ধরন নিয়ে কথা বলছে, আর বর্ণনাটা এখানেই শেষ হয় না। পরের আয়াত, ৩৯:২৮, বলে চলে: আরবি ভাষার কুরআন, যাতে কোনো বক্রতা নেই, যাতে তারা তাকওয়া অবলম্বন করে। দুটো আয়াতই শেষ হয়েছে লা'আল্লাহুম দিয়ে, যাতে তারা। ৩৯:২৭ আয়াতে কাঙ্ক্ষিত ফল উপদেশ গ্রহণ, ৩৯:২৮ আয়াতে আল্লাহকে ভয় করে চলা। অর্থাৎ দৃষ্টান্তগুলো কারুকাজ হিসেবে প্রশংসা কুড়ানোর জন্য পেশ করা হয়নি। কিতাবের প্রতিটি বর্ণনা শেষে কিতাব ছাড়িয়ে আঙুল তোলে তাদের দিকে, যারা তা শোনে।"
          },
          {
            "en": "None of the commentaries consulted here attaches a hadith to this verse, and none gives an occasion of revelation for it, so the article cites neither. The commentators do agree that the examples have a purpose beyond themselves, and they place that purpose in the listener: in the mind to which the meaning is brought near, in the heart that takes admonition, and in the life that is held back from wrong or moved to act.",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদিস যুক্ত করেনি, কোনো শানে নুযূলও উল্লেখ করেনি। তাই এ লেখায় দুটোর কোনোটিই আনা হয়নি। তবে তাফসীরকারেরা একমত যে দৃষ্টান্তের উদ্দেশ্য দৃষ্টান্তের বাইরে। আর সেই উদ্দেশ্যকে তাঁরা রাখেন শ্রোতার ভেতরে: সেই মনে, যার কাছে অর্থটা টেনে আনা হয়। সেই অন্তরে, যা নসীহত গ্রহণ করে। আর সেই জীবনে, যা অন্যায় থেকে থেমে যায় বা আমলের দিকে এগিয়ে যায়।"
          },
          {
            "en": "As-Sa'di's list also suggests how such examples are meant to be read. His first examples come in pairs: the people of good beside the people of evil, worship of Allah alone beside the association of partners with Him. A pair asks the listener to compare. Two outcomes, two loyalties, two kinds of people are laid side by side, and the listener is left to see which one their own path resembles.",
            "bn": "সা'দীর তালিকা থেকে এমন দৃষ্টান্ত পড়ার একটা ধরনও আন্দাজ করা যায়। তাঁর প্রথম দৃষ্টান্তগুলো আসে জোড়ায় জোড়ায়: ভালো মানুষদের পাশে মন্দ মানুষেরা, তাওহিদের পাশে শিরক। জোড়া দেখলে শ্রোতা তুলনা না করে পারেন না। দুই পরিণতি, দুই আনুগত্য, দুই ধরনের মানুষকে পাশাপাশি রাখা হয়। এরপর শ্রোতার উপর ছেড়ে দেওয়া হয়, নিজের পথটা কোনটার মতো, তা দেখে নেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading for the Example",
          "bn": "দৃষ্টান্ত খুঁজে পড়া"
        },
        "p": [
          {
            "en": "For a reader today the verse suggests a simple habit. When a passage turns into a picture, a field, a ruined people, a person in some condition, it is worth stopping to ask what familiar thing the picture is using and what unfamiliar thing it is bringing near. Ibn Kathir's gloss on 30:28, you know it from yourselves, gives the test: an example has done its work when the reader recognises something of their own life in it, and not only something about other people.",
            "bn": "আজকের পাঠকের জন্য আয়াতটি একটা সহজ অভ্যাসের কথা মনে করিয়ে দেয়। কোনো অংশ যখন ছবি হয়ে ওঠে, হোক তা ফসলের মাঠ, ধ্বংস হওয়া কোনো জাতি বা বিশেষ অবস্থায় থাকা কোনো মানুষ, তখন একটু থেমে প্রশ্ন করা ভালো। ছবিটা কোন চেনা জিনিস ব্যবহার করছে, আর কোন অচেনা কথাকে কাছে নিয়ে আসছে? ৩০:২৮ আয়াতের উপর ইবন কাসীরের কথা, তোমরা নিজেদের থেকেই তা জানো, এখানে মাপকাঠি হতে পারে। দৃষ্টান্ত তখনই কাজ করেছে, যখন পাঠক তাতে শুধু অন্যদের কথা নয়, নিজের জীবনের কিছু একটাও চিনতে পারেন।"
          },
          {
            "en": "The second habit is to ask what the remembering should change. At-Tabari's restraint and as-Sa'di's knowing and acting are two answers, and a reader can carry both. Some examples should stop something already under way; others should start something long postponed. The verse ends on la'allahum yatadhakkarun, that they might remember, and does not say that they did. Whether they are remembered, and what that remembering then does, is left with the people for whom they were set out.",
            "bn": "দ্বিতীয় অভ্যাস হলো জিজ্ঞেস করা, এই উপদেশ আমার কী বদলাবে। তাবারীর বিরত থাকা আর সা'দীর জানা ও আমল করা, এ দুটো দুই রকম উত্তর, আর পাঠক দুটোই সঙ্গে রাখতে পারেন। কিছু দৃষ্টান্ত এমন কিছু থামিয়ে দেবে, যা ইতিমধ্যে চলছে। কিছু দৃষ্টান্ত এমন কিছু শুরু করাবে, যা অনেক দিন ধরে ফেলে রাখা। আয়াত শেষ হয় লা'আল্লাহুম ইয়াতাযাক্কারূন দিয়ে, যাতে তারা উপদেশ নেয়। তারা নিয়েছে, এমন কথা আয়াত বলে না। সেগুলো থেকে উপদেশ নেওয়া হবে কি না, আর নিলে তা কী বদলাবে, সে দায় রয়ে গেছে তাদের কাছে, যাদের জন্য দৃষ্টান্তগুলো পেশ করা হয়েছিল।"
          }
        ]
      }
    ]
  },
  "39:29": {
    "sections": [
      {
        "h": {
          "en": "Two Men, One Question",
          "bn": "দুই লোক, এক প্রশ্ন"
        },
        "p": [
          {
            "en": "Daraba Allahu mathalan: Allah strikes a parable. Two verses earlier the surah said that every kind of example had been set out in this Qur'an (39:27); this is one of them, drawn in a single line. Rajulan fihi shuraka'u mutashakisun: a man in whom partners share, partners at odds with one another. Wa rajulan salaman li-rajul: and a man belonging wholly to one man. Then comes the only question the verse asks, hal yastawiyani mathalan, are the two alike? It leaves the answer to the listener.",
            "bn": "দারাবাল্লাহু মাসালান: আল্লাহ একটি দৃষ্টান্ত দিচ্ছেন। দুই আয়াত আগে সূরা বলেছে, এ কুরআনে সব রকমের দৃষ্টান্ত দেওয়া হয়েছে (৩৯:২৭)। এটি তারই একটি, আঁকা হয়েছে এক লাইনে। রাজুলান ফীহি শুরাকাউ মুতাশাকিসূন: এক লোক, যার ভেতরে অংশীদার অনেক, আর তারা একে অপরের সঙ্গে ঝগড়ায় লিপ্ত। ওয়া রাজুলান সালামান লিরাজুল: আর এক লোক, যে পুরোপুরি একজনের। তারপর আয়াতের একমাত্র প্রশ্ন, হাল ইয়াসতাওয়িয়ানি মাসালা: এ দুজন কি সমান? উত্তরটা আয়াত শ্রোতার হাতেই ছেড়ে দেয়।"
          },
          {
            "en": "The grammar keeps the picture tight. Al-Baghawi and al-Qurtubi both report al-Kisa'i's view that rajulan is in the accusative because it explains the parable: the man is the mathal. Al-Qurtubi allows a second parsing, with a preposition understood, so that Allah struck a parable by means of a man. At-Tabari notices that the verse says mathalan, one parable, not two, and explains that both men together were struck as a single example, much as Maryam's son and his mother are called one sign in 23:50.",
            "bn": "ব্যাকরণও ছবিটাকে আঁটসাঁট রাখে। বাগাভী ও কুরতুবী দুজনেই কিসাঈর মত উল্লেখ করেন: রাজুলান শব্দে যবর এসেছে, কারণ শব্দটি দৃষ্টান্তেরই ব্যাখ্যা। অর্থাৎ লোকটিই দৃষ্টান্ত। কুরতুবী আরেকটি বিশ্লেষণও মেনে নেন, যেখানে একটি অব্যয় উহ্য। তখন অর্থ দাঁড়ায়, আল্লাহ এক লোককে দিয়ে দৃষ্টান্ত দিলেন। তাবারী খেয়াল করেন, আয়াত বলছে মাসালান, একটি দৃষ্টান্ত, দুটি নয়। তাঁর ব্যাখ্যা: দুই লোক মিলে একটিই উদাহরণ। ঠিক যেমন ২৩:৫০ আয়াতে মারইয়ামের পুত্র ও তাঁর মাকে একটিমাত্র নিদর্শন বলা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Owners Who Never Agree",
          "bn": "যে মালিকেরা কখনো একমত হয় না"
        },
        "p": [
          {
            "en": "Everything turns on mutashakisun. Al-Qurtubi gathers the lexicographers: al-Farra' glosses it as differing, al-Mubarrad as being difficult with each other, and al-Jawhari explains a shakis man as a man hard in character. Al-Baghawi and at-Tabari both cite the Arab expression rajulun shakis for a man of bad temper, and al-Baghawi adds that such a man opposes people and is not content with fairness. So the partners are not merely many. They are ill-natured, at odds, and each unwilling to yield.",
            "bn": "সব কিছু ঘোরে মুতাশাকিসূন শব্দটিকে ঘিরে। কুরতুবী ভাষাবিদদের মত একসঙ্গে এনেছেন। ফাররা বলেন, এর মানে পরস্পরবিরোধী। মুবাররাদ বলেন, যারা একে অপরের সঙ্গে কঠিন আচরণ করে। জাওহারীর ব্যাখ্যায় শাকিস লোক মানে রূঢ় স্বভাবের মানুষ। বাগাভী ও তাবারী দুজনেই আরবদের প্রবাদ রাজুলুন শাকিস উল্লেখ করেন, অর্থাৎ বদমেজাজি লোক। বাগাভী যোগ করেন, এমন লোক মানুষের বিরোধিতা করে, আর ন্যায্য মীমাংসাতেও রাজি হয় না। তাহলে অংশীদারেরা শুধু সংখ্যায় বেশি নয়। তারা রুক্ষ, পরস্পরবিরোধী, আর কেউ কাউকে ছাড় দিতে নারাজ।"
          },
          {
            "en": "At-Tabari draws the practical result: each of them puts the man to work in proportion to his share and his stake in him. As-Sa'di makes the strain vivid. The owners are many, he says, and they agree on nothing, in no matter and no situation, so the man can never find rest. Each has a demand he wants carried out while another wants something else. Then as-Sa'di simply asks the reader: what do you suppose this man's state is, among these quarrelling partners?",
            "bn": "তাবারী এর বাস্তব ফলটা দেখান: প্রত্যেক মালিক তাকে খাটায় নিজের ভাগ আর মালিকানার হিসেবে। সা'দী টানাপোড়েনটা চোখের সামনে এনে দেন। মালিক অনেক, তিনি বলেন, আর কোনো বিষয়ে, কোনো অবস্থায় তারা একমত নয়। ফলে লোকটির বিশ্রামের সুযোগই হয় না। প্রত্যেকের নিজের একটা দাবি আছে, যা সে পূরণ করাতে চায়, অথচ আরেকজন চায় অন্য কিছু। তারপর সা'দী সরাসরি পাঠককে জিজ্ঞেস করেন: এই ঝগড়াটে অংশীদারদের মাঝে লোকটির হাল কেমন, আপনার কী ধারণা?"
          }
        ]
      },
      {
        "h": {
          "en": "Salaman, Saliman, Silman",
          "bn": "সালামান, সালিমান, সিলমান"
        },
        "p": [
          {
            "en": "The second man's word is read more than one way. Al-Baghawi reports that the people of Makkah and Basrah read saliman, with an alif, meaning wholly his with no partner or rival in him, while the others read salaman, one over whom no one disputes. At-Tabari records Ibn Abbas reading saliman and explaining that no one else has any share in him. He judges both to be known readings, close in meaning, so that whichever a reciter uses he is correct.",
            "bn": "দ্বিতীয় লোকটির শব্দ একাধিকভাবে পড়া হয়েছে। বাগাভী জানান, মক্কা ও বসরার কারীরা আলিফসহ পড়েছেন সালিমান, যার মানে পুরোপুরি একজনের, তাতে কোনো অংশীদার বা দাবিদার নেই। বাকিরা পড়েছেন সালামান, অর্থাৎ যাকে নিয়ে কেউ বিবাদ করে না। তাবারী বর্ণনা করেন, ইবন আব্বাস (রাঃ) পড়তেন সালিমান, আর ব্যাখ্যা দিতেন: তাতে অন্য কারও কোনো ভাগ নেই। তাবারীর রায়, দুটিই প্রসিদ্ধ কিরাআত, অর্থ কাছাকাছি। যে কারী যেটা পড়ুন, ঠিকই পড়েছেন।"
          },
          {
            "en": "One point stays disputed. At-Tabari rejects taking salaman as reconciliation, since the verse speaks of shared ownership and nothing of war or peace. Al-Qurtubi reports that Abu Ubayd preferred saliman for the same reason, then quotes an-Nahhas answering that the argument does not hold, because a place can be shared and then become salam, wholly yours. Al-Qurtubi calls both readings good, read by the imams. He also names a third, silman, from Sa'id ibn Jubayr, Ikrimah and others.",
            "bn": "একটা বিষয়ে মতভেদ থেকে যায়। সালামান শব্দকে সন্ধি অর্থে নেওয়া তাবারী মানেন না। তাঁর যুক্তি, আয়াত কথা বলছে যৌথ মালিকানা নিয়ে, যুদ্ধ বা সন্ধি নিয়ে নয়। কুরতুবী জানান, আবূ উবাইদ ঠিক এই কারণেই সালিমান পছন্দ করেছেন। তারপর তিনি নাহহাসের জবাব উদ্ধৃত করেন: এ যুক্তি টেকে না, কারণ কোনো ঘরে প্রথমে অংশীদার থাকতে পারে, পরে তা পুরোপুরি আপনার হয়ে সালাম হয়ে যায়। কুরতুবীর মতে দুটি কিরাআতই সুন্দর, ইমামরা দুটিই পড়েছেন। তৃতীয় একটি পাঠ সিলমানের কথাও তিনি বলেন, সাঈদ ইবন জুবাইর, ইকরিমা প্রমুখের সূত্রে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Two Men Represent",
          "bn": "দুই লোক কাদের প্রতিচ্ছবি"
        },
        "p": [
          {
            "en": "The commentators agree on the broad reading and differ in the details. Ibn Kathir says the mushrik who worships gods alongside Allah is not equal to the sincere believer who worships Allah alone, and cites Ibn Abbas, Mujahid and others: this verse is a parable for the mushrik and the mukhlis. As-Sa'di is the one who names the pair outright as the mushrik and the muwahhid, opening his comment with the words: then He struck a parable for shirk and tawhid. Al-Baghawi and the Muyassar read it the same way.",
            "bn": "মূল পাঠে তাফসীরকারেরা একমত, খুঁটিনাটিতে ভিন্ন। ইবন কাসীর বলেন, যে মুশরিক আল্লাহর সঙ্গে অন্য উপাস্যের ইবাদত করে, সে ওই মুখলিস মুমিনের সমান নয়, যে কেবল আল্লাহর ইবাদত করে। তিনি ইবন আব্বাস (রাঃ), মুজাহিদ প্রমুখের কথা উদ্ধৃত করেন: এ আয়াত মুশরিক ও মুখলিসের দৃষ্টান্ত। জোড়াটির নাম সরাসরি মুশরিক ও মুওয়াহহিদ বলে দেন সা'দী। তাঁর আলোচনা শুরুই হয় এ কথায়: তারপর তিনি শিরক ও তাওহিদের দৃষ্টান্ত দিলেন। বাগাভী ও মুয়াসসারও একই পথে পড়েন।"
          },
          {
            "en": "At-Tabari's reports show what the partners stand for, and here the early voices differ. Mujahid calls it the parable of the false god and the true God. Qatadah says the first man is the mushrik whom the devils contend over, the second the believer who made his worship sincere. As-Suddi says it is a parable for the idols they used to worship. In a report from Ibn Abbas, each people worships a god it is pleased with and rejects the others. At-Tabari himself joins both strands: worshipping many gods, obeying a band of devils.",
            "bn": "অংশীদারেরা আসলে কী, তাবারীর বর্ণনাগুলো তা দেখায়, আর এখানে প্রথম যুগের মত ভিন্ন। মুজাহিদ বলেন, এটি মিথ্যা উপাস্য ও সত্য ইলাহের দৃষ্টান্ত। কাতাদার মতে প্রথম লোকটি সেই মুশরিক, যাকে নিয়ে শয়তানেরা টানাটানি করে। দ্বিতীয়জন মুমিন, যে নিজের ইবাদত খাঁটি করেছে। সুদ্দী বলেন, এটি তাদের পূজিত মূর্তিগুলোর দৃষ্টান্ত। ইবন আব্বাস (রাঃ)-এর এক বর্ণনায় আছে, প্রত্যেক গোষ্ঠী নিজের পছন্দের এক ইলাহের পূজা করে আর বাকিগুলোকে অস্বীকার করে। তাবারী নিজে দুটি ধারাই মেলান: বহু উপাস্যের পূজা, আর শয়তানদের এক দলের আনুগত্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Commentators Say Slave",
          "bn": "তাফসীরে কেন গোলামের কথা"
        },
        "p": [
          {
            "en": "The verse says rajul, a man. The commentators read him as a slave, because the parable turns on ownership: as-Sa'di glosses rajulan with the single word 'abdan, the Muyassar speaks of a slave owned by quarrelling partners, and Ibn Kathir describes the partners disputing over the slave they share. That is their framing, built from a social arrangement the first hearers knew at first hand. The image is borrowed to make a point about worship. It is not offered as a model for how people should hold one another.",
            "bn": "আয়াতের শব্দ রাজুল, অর্থাৎ এক লোক। তাফসীরকারেরা তাকে গোলাম হিসেবে পড়েন, কারণ দৃষ্টান্তটি দাঁড়িয়ে আছে মালিকানার উপর। সা'দী রাজুলান শব্দের ব্যাখ্যা দেন এক শব্দে, আবদান। মুয়াসসার বলে এমন গোলামের কথা, যার মালিক ঝগড়াটে কয়েকজন অংশীদার। ইবন কাসীর বর্ণনা করেন, অংশীদারেরা তাদের যৌথ গোলামকে নিয়ে বিবাদ করছে। এটা তাফসীরকারদের উপস্থাপনা। প্রথম শ্রোতারা যে সামাজিক ব্যবস্থা নিজের চোখে দেখতেন, ছবিটা সেখান থেকেই নেওয়া। উদ্দেশ্য ইবাদত নিয়ে একটি কথা বোঝানো। মানুষ মানুষকে কীভাবে মালিকানায় রাখবে, তার কোনো আদর্শ এখানে দেখানো হচ্ছে না।"
          },
          {
            "en": "Within that frame, al-Qurtubi and at-Tabari spell out the two lives. One serves a group of partners whose characters differ and whose aims diverge; whichever of them meets him drags him off to work, so he suffers toil and great weariness, and with all that he satisfies none of them. The other serves one master whom nobody contests. When he obeys, that obedience is recognised, and at-Tabari adds that he is honoured; when he errs, his error is pardoned. Ibn Zayd, in at-Tabari, pictures each ill-tempered partner seizing his portion to put him to work.",
            "bn": "এই কাঠামোর ভেতরে কুরতুবী ও তাবারী দুটি জীবনের ছবি খুলে দেখান। প্রথমজন একদল অংশীদারের খেদমত করে, যাদের স্বভাব আলাদা, উদ্দেশ্যও আলাদা। তাদের যে-ই তাকে পায়, টেনে নিয়ে কাজে লাগায়। ফলে কষ্ট আর ক্লান্তি তার নিত্যসঙ্গী, অথচ এত কিছুর পরও কাউকেই সে খুশি করতে পারে না। দ্বিতীয়জন খেদমত করে একজন মনিবের, যাকে নিয়ে কারও দাবি নেই। সে আনুগত্য করলে তার কদর হয়, তাবারী যোগ করেন, তাকে সম্মানও করা হয়। ভুল করলে তা মাফ করা হয়। তাবারীর বর্ণনায় ইবন যায়দের ছবিতে প্রত্যেক বদমেজাজি অংশীদার নিজের ভাগটুকু আঁকড়ে ধরে তাকে খাটাতে চায়।"
          },
          {
            "en": "Ibn Zayd then says plainly whom the image is for. It is a parable Allah struck for those who worship many gods and have placed obligations to them around their own necks, and for the one who worships Him alone. The phrase is telling. In his reading nobody forced those debts on the first man; he took them on himself. Of the second man Ibn Zayd says only that there is no partnership in him. The single owner is not one more burden but the end of the others.",
            "bn": "এরপর ইবন যায়দ খোলাখুলি বলেন ছবিটা কাদের জন্য। এটি আল্লাহর দেওয়া দৃষ্টান্ত তাদের জন্য, যারা বহু উপাস্যের পূজা করে আর নিজেদের গলায় সেগুলোর হক ঝুলিয়ে নিয়েছে। আর তার জন্য, যে কেবল তাঁরই ইবাদত করে। কথাটা অর্থবহ। তাঁর পাঠে প্রথম লোকটির ঘাড়ে এই দেনা কেউ জোর করে চাপায়নি, সে নিজেই তুলে নিয়েছে। দ্বিতীয়জন সম্পর্কে ইবন যায়দ শুধু বলেন, তার মধ্যে কোনো অংশীদারিত্ব নেই। একজন মালিক তাই নতুন কোনো বোঝা নয়, বরং বাকি সব বোঝার অবসান।"
          }
        ]
      },
      {
        "h": {
          "en": "A Heart With No Settled Place",
          "bn": "যে হৃদয়ের কোনো ঠিকানা নেই"
        },
        "p": [
          {
            "en": "As-Sa'di carries the picture inward. The mushrik has quarrelling partners in him: he calls on this one, then on that one, so you see him with no settled place, his heart at rest nowhere. The muwahhid is sincere to his Lord, whom Allah has freed from being shared with any other, so he lives in the most complete rest and the fullest calm. The Muyassar says the same in fewer words. The first man is bewildered over how to please his owners, the second knows what his master wants and what pleases him.",
            "bn": "সা'দী ছবিটাকে মানুষের ভেতরে নিয়ে যান। মুশরিকের ভেতরে ঝগড়াটে অংশীদারেরা বাস করে। সে একবার একে ডাকে, তারপর ওকে। তাই দেখবেন তার কোনো স্থির ঠিকানা নেই, কোথাও গিয়ে তার মন শান্ত হয় না। মুওয়াহহিদ তার রবের প্রতি খাঁটি। আল্লাহ তাকে অন্য কারও অংশীদারিত্ব থেকে মুক্ত করেছেন, তাই সে থাকে পূর্ণ স্বস্তি আর গভীর প্রশান্তিতে। মুয়াসসার কম কথায় একই কথা বলে। প্রথম লোকটি দিশেহারা, মালিকদের কীভাবে খুশি করবে বুঝে পায় না। দ্বিতীয়জন জানে তার মনিব কী চান, কিসে তিনি খুশি হন।"
          },
          {
            "en": "The Muyassar then names the inner states: the mushrik lives in bewilderment and doubt, the believer in ease and tranquillity. At-Tabari asks the question the way a listener would weigh it: which of the two is better off, lighter in body, less worn with toil? He cites Ibn Abbas putting it even more simply: who is better, the one others quarrel over, or the one no one quarrels over? The verse never says the answer aloud, and it does not need to. Its question is phrased so that only one reply is possible.",
            "bn": "মুয়াসসার এরপর ভেতরের অবস্থার নাম দেয়: মুশরিক থাকে দিশেহারা ও সন্দেহে, মুমিন থাকে স্বস্তি আর প্রশান্তিতে। তাবারী প্রশ্নটা তোলেন যেভাবে একজন শ্রোতা ওজন করে দেখবে: দুজনের কার অবস্থা ভালো, কার শরীর হালকা, কার ক্লান্তি কম? তিনি ইবন আব্বাস (রাঃ)-এর আরও সরল প্রশ্নটি উদ্ধৃত করেন: কে ভালো, যাকে নিয়ে অন্যরা ঝগড়া করে, নাকি যাকে নিয়ে কেউ ঝগড়া করে না? আয়াত উত্তরটা মুখে বলে না, বলার দরকারও পড়ে না। প্রশ্নটাই এমনভাবে সাজানো যে জবাব একটাই হতে পারে।"
          },
          {
            "en": "Notice what the parable chooses to compare. It does not set a hard life against an easy life, or a poor man against a rich man. Both men serve; both have work to do. The difference lies entirely in how many claims sit on them and whether those claims agree. That is why the image reaches past its first audience. Restlessness, in this picture, does not come from labour itself. It comes from serving several masters at once, none of whom will ever be fully satisfied.",
            "bn": "লক্ষ করুন, দৃষ্টান্তটি কিসের সঙ্গে কিসের তুলনা করছে। কঠিন জীবনের পাশে সহজ জীবন রাখেনি, গরিবের পাশে ধনীকেও নয়। দুজনেই খেদমত করে, দুজনেরই কাজ আছে। পার্থক্য পুরোটাই এখানে: তার উপর দাবি কয়টা, আর সেই দাবিগুলো একে অপরের সঙ্গে মেলে কি না। এ কারণেই ছবিটা প্রথম শ্রোতাদের ছাড়িয়ে আরও দূরে পৌঁছায়। এই ছবিতে অস্থিরতা পরিশ্রম থেকে আসে না। আসে একসঙ্গে বহু মনিবের খেদমত থেকে, যাদের কাউকেই কখনো পুরোপুরি খুশি করা যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Praise at the Turning Point",
          "bn": "দৃষ্টান্তের মাঝখানে হামদ"
        },
        "p": [
          {
            "en": "Then, before the closing clause, al-hamdu lillah: praise belongs to Allah. Why praise here? Ibn Kathir explains that the parable is so plain and clear that Allah follows it with praise, meaning praise for establishing the proof against them. As-Sa'di reads it as praise for making truth distinct from falsehood and for guiding the ignorant. On both readings the praise answers what has just happened: a question has been asked whose answer nobody can dodge, and the matter is now settled in plain view.",
            "bn": "তারপর শেষ বাক্যের আগে আসে আলহামদু লিল্লাহ: সব প্রশংসা আল্লাহর। এখানে প্রশংসা কেন? ইবন কাসীর ব্যাখ্যা করেন, দৃষ্টান্তটি এতই স্পষ্ট আর পরিষ্কার যে আল্লাহ এর পরেই হামদ এনেছেন। অর্থাৎ তাদের বিরুদ্ধে প্রমাণ প্রতিষ্ঠা করার জন্য প্রশংসা। সা'দী একে পড়েন সত্যকে মিথ্যা থেকে আলাদা করে দেখানো আর অজ্ঞদের পথ দেখানোর জন্য প্রশংসা হিসেবে। দুই পাঠেই প্রশংসা সাড়া দিচ্ছে এইমাত্র যা ঘটল তাতে। এমন প্রশ্ন করা হয়েছে, যার উত্তর এড়ানোর উপায় কারও নেই, আর বিষয়টা এখন সবার চোখের সামনে মীমাংসিত।"
          },
          {
            "en": "Others read the phrase by what it excludes. At-Tabari explains it as complete thanks and perfect praise to Allah alone, apart from every other object of worship. Al-Baghawi says the same: all praise is Allah's, and none of it belongs to the other gods men worship. The Muyassar renders it as complete and perfect praise to Allah alone. On this reading the praise mirrors the parable itself. The second man belongs undivided to one master, and the praise, too, is gathered to One and not shared out among partners.",
            "bn": "অন্যরা দেখেন, বাক্যটি কাকে বাদ রাখে। তাবারীর ব্যাখ্যায় এর মানে, পূর্ণ শোকর আর পরিপূর্ণ প্রশংসা কেবল আল্লাহর, অন্য সব উপাস্য বাদে। বাগাভীও একই কথা বলেন: সব প্রশংসা আল্লাহর, মানুষ যাদের পূজা করে তাদের কারও জন্য এর কিছুই নয়। মুয়াসসার অর্থ করে, পূর্ণাঙ্গ ও নিখুঁত প্রশংসা কেবল এক আল্লাহর। এই পাঠে প্রশংসা যেন দৃষ্টান্তেরই প্রতিচ্ছবি। দ্বিতীয় লোকটি অবিভক্তভাবে এক মনিবের। প্রশংসাও তেমনি একজনের কাছেই জমা হয়, অংশীদারদের মধ্যে ভাগ হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Knowing, and Its Cost",
          "bn": "না জানার মাশুল"
        },
        "p": [
          {
            "en": "Bal aktharuhum la ya'lamun: but most of them do not know. At-Tabari explains that most of these mushrikun do not know the two men are unequal, and in their ignorance of it they worship many gods besides Allah. Ibn Kathir reads the clause as the reason they associate partners with Allah. Al-Qurtubi and the Muyassar say they do not know the truth so as to follow it. Al-Baghawi reads it as not knowing what they are heading towards, and adds that 'most' here means all of them.",
            "bn": "বাল আকসারুহুম লা ইয়ালামূন: বরং তাদের অধিকাংশই জানে না। তাবারীর ব্যাখ্যায়, এই মুশরিকদের অধিকাংশ জানে না যে ওই দুই লোক সমান নয়। এই অজ্ঞতার কারণেই তারা আল্লাহকে ছেড়ে বহু উপাস্যের পূজা করে। ইবন কাসীর এ অংশকে তাদের শিরকের কারণ হিসেবে পড়েন। কুরতুবী ও মুয়াসসার বলেন, তারা সত্যটা জানে না, যাতে তা মেনে চলতে পারত। বাগাভীর পাঠে তারা জানে না নিজেরা কোন পরিণতির দিকে যাচ্ছে। তিনি যোগ করেন, এখানে অধিকাংশ বলতে সবাইকে বোঝানো হয়েছে।"
          },
          {
            "en": "The verse describes the polytheists to whom this parable was first put, as its commentators explain it, and it licenses nothing against any living person or community. It hands no one a label to pin on a neighbour. None of the tafsirs consulted for this verse attaches a hadith to it, so none is cited here. What the verse does hand every reader is a mirror. A person can affirm one God with the tongue and still live like the first man, pulled between the praise of people, private appetites and the fear of loss.",
            "bn": "তাফসীরকারদের ব্যাখ্যা অনুযায়ী, আয়াতটি সেই মুশরিকদের কথা বলছে, যাদের সামনে দৃষ্টান্তটি প্রথম পেশ করা হয়েছিল। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। প্রতিবেশীর গায়ে লাগানোর মতো কোনো তকমাও কারও হাতে তুলে দেয় না। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটি এর সঙ্গে কোনো হাদিস যুক্ত করেনি, তাই এখানে কোনো হাদিস উদ্ধৃত হলো না। আয়াত বরং প্রত্যেক পাঠকের হাতে একটি আয়না তুলে দেয়। মুখে এক আল্লাহর কথা বলেও মানুষ প্রথম লোকটির মতো বাঁচতে পারে, টানাটানির মধ্যে: মানুষের বাহবা, নিজের লোভ, আর হারানোর ভয়।"
          },
          {
            "en": "The cure the verse offers is the second man's condition: to know what one's Master wants and to make that the single measure. That does not end all effort. The second man still works, and still slips. But his work has one direction, his mistakes have one door to return through, and his praise has one address. The question hal yastawiyan, are they alike, is therefore asked of each reader too, about the master he actually obeys when two demands collide.",
            "bn": "আয়াত যে প্রতিকার দেখায়, তা দ্বিতীয় লোকটির অবস্থা: মনিব কী চান তা জানা, আর সেটাকেই একমাত্র মাপকাঠি বানানো। এতে সব পরিশ্রম শেষ হয়ে যায় না। দ্বিতীয় লোকটিও কাজ করে, তারও ভুল হয়। কিন্তু তার কাজের দিক একটাই, ভুলের পর ফেরার দরজাও একটা, আর প্রশংসার ঠিকানাও একটাই। তাই হাল ইয়াসতাওয়িয়ান, এরা কি সমান, প্রশ্নটা প্রত্যেক পাঠকের কাছেও পৌঁছায়। দুই দাবি যখন মুখোমুখি হয়, তখন সে আসলে কোন মনিবের কথা মানে?"
          }
        ]
      }
    ]
  },
  "39:31": {
    "sections": [
      {
        "h": {
          "en": "From Innaka to Innakum",
          "bn": "ইন্নাকা থেকে ইন্নাকুম"
        },
        "p": [
          {
            "en": "Thumma innakum yawma al-qiyamati 'inda rabbikum takhtasimun: then indeed you, on the Day of Resurrection, before your Lord, will dispute. The verse is seven Arabic words, and its first word, thumma, then, hangs it on the verse before. There, 39:30 spoke in two halves: innaka mayyitun, you will die, said to the Prophet ﷺ, and innahum mayyitun, they too will die. Here both halves are gathered into a single plural, innakum, all of you. Each dies alone; the hearing is held together.",
            "bn": "ছুম্মা ইন্নাকুম ইয়াওমাল কিয়ামাতি ইনদা রাব্বিকুম তাখতাসিমূন: তারপর কিয়ামতের দিন তোমরা তোমাদের রবের সামনে বাদানুবাদ করবে। আয়াতটি সাতটি আরবি শব্দের। প্রথম শব্দ ছুম্মা, অর্থাৎ তারপর, একে আগের আয়াতের সঙ্গে বেঁধে দেয়। ৩৯:৩০ আয়াতে কথা এসেছিল দুই ভাগে: ইন্নাকা মাইয়িতুন, আপনি মারা যাবেন, এ কথা নবী ﷺ-কে বলা; আর ইন্নাহুম মাইয়িতূন, তারাও মারা যাবে। এখানে দুই ভাগ মিলে গেছে এক বহুবচনে, ইন্নাকুম, তোমরা সবাই। মৃত্যু আসে যার যার একা, কিন্তু শুনানি হবে সবার একসঙ্গে।"
          },
          {
            "en": "Ibn Kathir records that 39:30 was among the verses Abu Bakr (RA) recited when the Messenger of Allah ﷺ died, so that people would realise he had truly died; another he recited was 3:144. Al-Qurtubi says the announcement of death admits five purposes. The last is to teach that Allah made His creatures equal in death though they differ in other things, so that consolation grows and grief lessens. Qatada, as al-Qurtubi reports him, put it this way: the Prophet's own death was announced to him, and yours to you.",
            "bn": "ইবন কাসীর জানান, রাসূলুল্লাহ ﷺ-এর ইন্তেকালের দিন আবু বকর (রাঃ) যে আয়াতগুলো পাঠ করেছিলেন, ৩৯:৩০ তার একটি, যাতে মানুষ বুঝতে পারে তিনি সত্যিই চলে গেছেন। আরেকটি ছিল ৩:১৪৪। কুরতুবী বলেন, মৃত্যুর এ ঘোষণার পেছনে পাঁচটি উদ্দেশ্য থাকতে পারে। শেষটি হলো এই শিক্ষা যে, অন্য বিষয়ে সৃষ্টির মধ্যে যত পার্থক্যই থাকুক, মৃত্যুতে আল্লাহ সবাইকে সমান করেছেন, যাতে সান্ত্বনা বাড়ে আর আফসোস কমে। কুরতুবীর উদ্ধৃতিতে কাতাদা কথাটা এভাবে বলেছেন: নবী ﷺ-কে তাঁর নিজের মৃত্যুর খবর দেওয়া হয়েছে, আর তোমাদের দেওয়া হয়েছে তোমাদের নিজেদের মৃত্যুর খবর।"
          },
          {
            "en": "Al-Qurtubi also notes a reading of 39:30 as ma'itun and ma'ituna, which he calls a good reading and says 'Abdullah ibn az-Zubayr (RA) followed. On the familiar reading he cites al-Hasan, al-Farra' and al-Kisa'i: mayyit, with the doubled ya, is someone who has not died yet and will, while mayt is someone whose soul has already left. That, the passage concludes, is why the word is not lightened here.",
            "bn": "কুরতুবী ৩৯:৩০-এর আরেকটি কিরাআতও উল্লেখ করেন: মা'ইতুন ও মা'ইতূন। তিনি একে ভালো কিরাআত বলেছেন, আর জানিয়েছেন যে আবদুল্লাহ ইবন যুবাইর (রাঃ) এভাবেই পড়তেন। প্রচলিত কিরাআত সম্পর্কে তিনি হাসান, ফাররা ও কিসাঈর ব্যাখ্যা আনেন: তাশদীদসহ মাইয়িত মানে যে এখনো মারা যায়নি, তবে মারা যাবে। আর তাশদীদ ছাড়া মাইত মানে যার রূহ ইতিমধ্যে বেরিয়ে গেছে। আলোচনার উপসংহার: এ কারণেই এখানে শব্দটি হালকা করে পড়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Stands on Each Side",
          "bn": "কে কোন পক্ষে দাঁড়াবে"
        },
        "p": [
          {
            "en": "Who exactly will dispute with whom? At-Tabari reports that the people of interpretation differed. Some said the verse means believers against disbelievers, and the wronged against the wrongdoer. For this he cites Ibn 'Abbas, through 'Ali ibn Abi Talha: the truthful will dispute with the liar, the wronged with the wrongdoer, the guided with the astray, and the weak with the arrogant. Ibn Zayd said it more briefly: the people of Islam and the people of disbelief. Ibn Kathir carries the same two reports.",
            "bn": "কে কার সঙ্গে বিবাদ করবে? তাবারী জানান, তাফসীরকারদের মধ্যে এ নিয়ে মতভেদ আছে। কেউ কেউ বলেছেন, এর অর্থ মুমিন বনাম কাফির, আর মজলুম বনাম জালিম। এ মতের পক্ষে তিনি আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর কথা আনেন: সত্যবাদী বিবাদ করবে মিথ্যাবাদীর সঙ্গে, মজলুম জালিমের সঙ্গে, হিদায়াতপ্রাপ্ত পথভ্রষ্টের সঙ্গে, আর দুর্বল অহংকারীর সঙ্গে। ইবন যায়দ আরও সংক্ষেপে বলেছেন: ইসলামের অনুসারী আর কুফরের অনুসারী। ইবন কাসীরও এই দুই বর্ণনা এনেছেন।"
          },
          {
            "en": "Others, at-Tabari continues, took it as a dispute among the people of Islam themselves, and Abu l-'Aliya said simply: they are the people of the qibla. The remaining commentators give the Ibn 'Abbas line in their own words. Al-Baghawi has him say: the party in the right and the party in the wrong, the wrongdoer and the wronged. Al-Qurtubi reports it from Ibn 'Abbas and others as the disbeliever against the believer, the wrongdoer against the wronged. Ma'arif al-Qur'an has Ibn 'Abbas include everyone in innakum, believers and disbelievers, oppressor and oppressed alike.",
            "bn": "তাবারী আরও জানান, অন্যরা একে ইসলামের অনুসারীদের নিজেদের মধ্যকার বিবাদ বলে বুঝেছেন। আবুল আলিয়া সোজা বলেছেন: তারা কিবলার অনুসারীরা। বাকি তাফসীরকারেরা ইবন আব্বাস (রাঃ)-এর কথাটা নিজেদের ভাষায় এনেছেন। বাগাভীর বর্ণনায় তিনি বলেন: হকের পক্ষ আর বাতিলের পক্ষ, জালিম আর মজলুম। কুরতুবী ইবন আব্বাস (রাঃ) ও অন্যদের থেকে আনেন: কাফির বনাম মুমিন, জালিম বনাম মজলুম। মাআরিফুল কুরআনে ইবন আব্বাস (রাঃ)-এর মতে ইন্নাকুম শব্দে সবাই শামিল: মুমিন, কাফির, জালিম, মজলুম, কেউ বাদ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Party, No Exceptions",
          "bn": "সব পক্ষ, কেউ বাদ নয়"
        },
        "p": [
          {
            "en": "At-Tabari then states the view he holds most correct. You, Muhammad, will die, and you people will die; then all of you will dispute before your Lord, believer and disbeliever, those in the right and those in the wrong, wrongdoer and wronged, until each is given the right owed him by whoever holds it. His reason: Allah addressed all His servants here and singled out none of them, so the verse stays as general as He made it. A verse may come down about a particular matter, he adds, and then everything of that kind falls under its ruling.",
            "bn": "এরপর তাবারী জানান, তাঁর মতে কোন ব্যাখ্যাটি সবচেয়ে সঠিক। হে মুহাম্মাদ, আপনি মারা যাবেন, হে মানুষ, তোমরাও মারা যাবে। তারপর তোমরা সবাই রবের সামনে বিবাদ করবে: মুমিন ও কাফির, হকপন্থী ও বাতিলপন্থী, জালিম ও মজলুম। শেষে প্রত্যেকের পাওনা হক আদায় করে দেওয়া হবে তার কাছ থেকে, যার কাছে তা আটকে আছে। কারণ হিসেবে তিনি বলেন, আল্লাহ এখানে তাঁর সব বান্দাকে সম্বোধন করেছেন, কাউকে আলাদা করেননি। তাই আয়াতটি ততটাই ব্যাপক, যতটা তিনি রেখেছেন। তিনি আরও বলেন, আয়াত কোনো বিশেষ প্রসঙ্গে নাজিল হতে পারে, কিন্তু সে ধরনের সব বিষয়ই তখন তার বিধানের আওতায় আসে।"
          },
          {
            "en": "Ibn Kathir arrives at the same place. In the English abridgement he first reads the verse as the dispute over tawhid and shirk, in which Allah saves the sincere believers and punishes those who set up partners with Him, and then adds that it also covers all disputants in this world, whose quarrels will come back to them in the Hereafter. In the Arabic he closes his comment on the verse with a sentence: we have already stated that the correct view is that it is general.",
            "bn": "ইবন কাসীরও একই জায়গায় পৌঁছান। ইংরেজি সংক্ষিপ্ত সংস্করণে তিনি আয়াতটিকে প্রথমে তাওহীদ ও শিরক নিয়ে বিবাদ হিসেবে পড়েন। সেখানে আল্লাহ একনিষ্ঠ মুমিনদের রক্ষা করবেন, আর যারা তাঁর সঙ্গে শরিক করে তাদের শাস্তি দেবেন। তারপর যোগ করেন, দুনিয়ার সব বিবাদকারীও এর আওতায়, কারণ তাদের ঝগড়া আখিরাতে তাদের কাছে ফিরে আসবে। আরবি মূলে আয়াতের আলোচনা তিনি শেষ করেন এক বাক্যে: আমরা আগেই বলেছি, সঠিক মত হলো আয়াতটি ব্যাপক।"
          },
          {
            "en": "The shorter commentaries take the general reading without arguing for it. The Muyassar addresses all people: you will contend with one another before your Lord, and He will judge between you with justice and fairness. As-Sa'di says the dispute is over whatever you differed about, that Allah will settle it by His just judgement and repay each person for what he did, and he closes with a phrase from 58:6: Allah has kept count of it, while they forgot it.",
            "bn": "সংক্ষিপ্ত তাফসীরগুলো কোনো যুক্তিতর্ক ছাড়াই ব্যাপক অর্থটা নেয়। মুয়াসসার সব মানুষকে সম্বোধন করে বলে: তোমরা রবের সামনে পরস্পর ঝগড়া করবে, আর তিনি ন্যায় ও ইনসাফের সঙ্গে তোমাদের মধ্যে ফয়সালা করবেন। সা'দী বলেন, বিবাদ হবে সেসব বিষয়ে, যা নিয়ে তোমরা মতভেদ করেছিলে। আল্লাহ তাঁর ন্যায়ভিত্তিক হুকুমে তা মীমাংসা করবেন, আর প্রত্যেককে তার আমলের প্রতিদান দেবেন। শেষে তিনি ৫৮:৬ আয়াতের একটি অংশ আনেন: আল্লাহ তা গুনে রেখেছেন, অথচ তারা তা ভুলে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Will Our Quarrels Return?",
          "bn": "আমাদের বিবাদ কি ফিরবে?"
        },
        "p": [
          {
            "en": "At-Tirmidhi (3236) records the question a Companion asked when the verse came down. The published English reads: Narrated 'Abdullah bin Az-Zubair: from his father who said: \"When (the following) was revealed: 'Then, on the Day of Resurrection, you will be disputing before your Lord (39:31).' Az-Zubair said \"O Messenger of Allah! We will repeat our disputes after what happened between us in the world?\" He said: \"Yes.\" So he said: \"Indeed this is a very serious matter.\" At-Tirmidhi grades it hasan sahih.",
            "bn": "আয়াতটি নাজিল হলে একজন সাহাবি যে প্রশ্ন করেছিলেন, তিরমিযী (৩২৩৬) তা বর্ণনা করেছেন। আবদুল্লাহ ইবন যুবাইর (রাঃ) তাঁর পিতা থেকে বর্ণনা করেন: যখন নাজিল হলো, 'তারপর কিয়ামতের দিন তোমরা তোমাদের রবের সামনে বিবাদ করবে' (৩৯:৩১), তখন যুবাইর (রাঃ) বললেন, 'হে আল্লাহর রাসূল, দুনিয়ায় আমাদের মধ্যে যা ঘটে গেছে, তারপরও কি আমাদের সামনে বিবাদ আবার তোলা হবে?' তিনি বললেন, 'হ্যাঁ।' যুবাইর (রাঃ) বললেন, 'তাহলে তো ব্যাপারটা খুবই কঠিন।' (আমাদের অনুবাদ) তিরমিযী একে হাসান সহীহ বলেছেন।"
          },
          {
            "en": "Ahmad records a longer version of the same report, which Ibn Kathir relays and al-Baghawi gives through Ahmad's chain; at-Tabari has it by a route of his own. There az-Zubayr asks whether what passed between them in this world will be gone over again along with their particular sins, and the reply runs past a single word to the settling of rights. That reply is not in any text read here, so it is not quoted. Ibn Kathir adds that Ahmad's version carries a second question from az-Zubayr, about 102:8.",
            "bn": "আহমাদ একই বর্ণনার একটি দীর্ঘ রূপ এনেছেন। ইবন কাসীর সেটি উদ্ধৃত করেছেন, বাগাভী এনেছেন আহমাদেরই সনদে, আর তাবারীর কাছে আছে তাঁর নিজস্ব আরেক সূত্রে। সেখানে যুবাইর (রাঃ) জানতে চান, দুনিয়ায় তাঁদের মধ্যে যা ঘটেছে, বিশেষ বিশেষ গুনাহসহ, তা কি আবার তোলা হবে। উত্তরটা এক শব্দে থামেনি, হক আদায়ের প্রসঙ্গ পর্যন্ত গেছে। এ উত্তর এখানে দেখা কোনো পাঠে নিশ্চিত করা যায়নি, তাই উদ্ধৃত করা হলো না। ইবন কাসীর আরও জানান, আহমাদের বর্ণনায় যুবাইর (রাঃ)-এর দ্বিতীয় একটি প্রশ্নও আছে, ১০২:৮ আয়াত নিয়ে।"
          },
          {
            "en": "His reaction is worth holding on to. Az-Zubayr did not ask whether the deniers would be answered for. He asked about what had passed between us, among those who had believed together, and his answer to the Yes was not relief but weight. The question turns the verse inward before it turns it outward. A believer's first thought, on hearing of that Day's hearing, is the case he may have to answer, before the case he hopes to win.",
            "bn": "তাঁর প্রতিক্রিয়াটা মনে রাখার মতো। যুবাইর (রাঃ) জানতে চাননি অস্বীকারকারীদের জবাবদিহি হবে কি না। তিনি জিজ্ঞেস করেছেন আমাদের নিজেদের মধ্যে যা ঘটেছে তা নিয়ে, অর্থাৎ যারা একসঙ্গে ঈমান এনেছিল তাদের কথা। আর হ্যাঁ শুনে তিনি স্বস্তি পাননি, ভার অনুভব করেছেন। প্রশ্নটা আয়াতকে বাইরে ফেরানোর আগে ভেতরে ফেরায়। সেদিনের শুনানির কথা শুনে মুমিনের প্রথম ভাবনা হওয়ার কথা সেই মামলা, যার জবাব তাকে দিতে হতে পারে। যে মামলা জেতার আশা করে, সেটা পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Paid in Deeds, Not Coin",
          "bn": "দিরহাম নয়, আমলে শোধ"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a further view, introduced with it is said: their disputing means bringing their cases to Allah, who takes from the wrongdoer's good deeds by the measure of his wrong and adds them to the good deeds of the person owed. This holds, al-Qurtubi says, for every kind of wrong. He cites the hadith of the bankrupt, which al-Baghawi also gives with his own chain and Ma'arif al-Qur'an retells. Muslim (2581) records it from Abu Hurayra, and it opens with a question about who is truly poor.",
            "bn": "কুরতুবী 'বলা হয়' কথাটি দিয়ে আরেকটি মত আনেন: তাদের বিবাদ মানে আল্লাহর কাছে বিচার নিয়ে যাওয়া। তিনি জালিমের নেকি থেকে জুলুমের পরিমাণ অনুযায়ী কেটে নেবেন, আর যার পাওনা, তার নেকির সঙ্গে জুড়ে দেবেন। কুরতুবী বলেন, সব ধরনের জুলুমেই এ কথা খাটে। প্রমাণ হিসেবে তিনি দেউলিয়া ব্যক্তির হাদীস আনেন, যা বাগাভী নিজের সনদে এনেছেন আর মাআরিফুল কুরআন নিজের ভাষায় বলেছে। মুসলিম (২৫৮১) এটি আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেছেন। হাদীসটি শুরু হয় একটি প্রশ্ন দিয়ে: আসলে গরিব কে?"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi also give a hadith that al-Bukhari records from Abu Hurayra, and Ma'arif al-Qur'an cites it from Sahih al-Bukhari. In the published English of al-Bukhari 2449: Allah's Messenger (ﷺ) said, \"Whoever has oppressed another person concerning his reputation or anything else, he should beg him to forgive him before the Day of Resurrection when there will be no money (to compensate for wrong deeds), but if he has good deeds, those good deeds will be taken from him according to his oppression which he has done, and if he has no good deeds, the sins of the oppressed person will be loaded on him.\"",
            "bn": "কুরতুবী ও বাগাভী আরেকটি হাদীসও আনেন, যা বুখারী আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেছেন। মাআরিফুল কুরআনও এটি সহীহ বুখারী থেকে উদ্ধৃত করেছে। বুখারী ২৪৪৯-এ আছে, রাসূলুল্লাহ ﷺ বলেছেন: 'কারও সম্মান বা অন্য কোনো বিষয়ে কারও প্রতি যার জুলুম রয়ে গেছে, সে যেন আজই তার কাছ থেকে দায়মুক্ত হয়ে নেয়, সেদিন আসার আগে, যেদিন দিনারও থাকবে না, দিরহামও না। তার নেক আমল থাকলে জুলুমের পরিমাণ অনুযায়ী তা থেকে নেওয়া হবে। আর নেকি না থাকলে তার প্রতিপক্ষের গুনাহ থেকে নিয়ে তার উপর চাপিয়ে দেওয়া হবে।' (আমাদের অনুবাদ)"
          },
          {
            "en": "Ma'arif al-Qur'an, in its comment on 39:32 to 39:35, adds a limit it takes from Tafsir Mazhari. The deeds handed over in settlement are deeds other than faith, it says, because wrongs are sins and not disbelief, and faith will not be taken from the wrongdoer by force; instead the sins of those he wronged are laid on him, and after undergoing the punishment of his sins he finally enters the Garden. The author of Mazhari adds that al-Baihaqi said the same. The position is reported here as theirs, and the question is left where they leave it.",
            "bn": "৩৯:৩২ থেকে ৩৯:৩৫ আয়াতের আলোচনায় মাআরিফুল কুরআন তাফসীরে মাযহারী থেকে একটি সীমারেখা আনে। বিনিময়ে যে আমল দেওয়া হবে, তা ঈমান ছাড়া অন্য আমল। কারণ জুলুম গুনাহ, কুফর নয়। জালিমের কাছ থেকে তার ঈমান জোর করে কেড়ে নেওয়া হবে না। তার বদলে মজলুমদের গুনাহ তার উপর চাপানো হবে, আর গুনাহের শাস্তি ভোগ করার পর শেষে সে জান্নাতে যাবে। মাযহারীর লেখক বলেন, বায়হাকীও একই কথা বলেছেন। মতটি এখানে তাঁদের মত হিসেবেই জানানো হলো। প্রশ্নটি তাঁরা যেখানে রেখেছেন, সেখানেই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Named Here, Not Quoted",
          "bn": "উল্লেখ আছে, উদ্ধৃতি নেই"
        },
        "p": [
          {
            "en": "Ibn Kathir gathers more reports under the verse, and here they are only named. From Ahmad's Musnad he relays a report from 'Uqba ibn 'Amir about which disputants come first on that Day, and another from Abu Sa'id about two butting sheep, noting of each that Ahmad alone narrates it. He adds a report from Abu Dharr, also in the Musnad, about two sheep. He gives these no grading, so none of them is quoted here or built upon.",
            "bn": "ইবন কাসীর এ আয়াতের অধীনে আরও কিছু বর্ণনা এনেছেন। এখানে সেগুলোর শুধু নাম নেওয়া হচ্ছে। মুসনাদে আহমাদ থেকে তিনি উকবা ইবন আমির (রাঃ)-এর একটি বর্ণনা আনেন, সেদিন সবার আগে কোন বিবাদকারীদের মামলা উঠবে সে বিষয়ে। আবু সাঈদ (রাঃ) থেকে আরেকটি আনেন, গুঁতোগুঁতি করা দুটি ছাগল নিয়ে। দুটির ব্যাপারেই তিনি জানান, কেবল আহমাদ এগুলো বর্ণনা করেছেন। মুসনাদ থেকে আবু যার (রাঃ)-এর একটি বর্ণনাও তিনি যোগ করেন, সেটিও দুটি ছাগল নিয়ে। এগুলোর কোনো মান তিনি উল্লেখ করেননি, তাই কোনোটিই এখানে উদ্ধৃত হয়নি, কোনোটির উপর কিছু দাঁড় করানো হয়নি।"
          },
          {
            "en": "Three more are set aside likewise. Ibn Kathir relays from al-Bazzar a report from Anas about a treacherous ruler and the people under him. Ma'arif al-Qur'an cites at-Tabarani for a report from Abu Ayyub about the first case to be heard, between husband and wife. And Ibn Kathir relays from Ibn Mandah's Kitab ar-Ruh a saying of Ibn 'Abbas, with a parable, that the dispute will reach even the soul and the body; al-Qurtubi mentions the same theme from an unnamed long report.",
            "bn": "আরও তিনটি বর্ণনা একইভাবে শুধু উল্লেখ করে রেখে দেওয়া হলো। ইবন কাসীর বাযযার থেকে আনাস (রাঃ)-এর একটি বর্ণনা আনেন, এক বিশ্বাসঘাতক শাসক ও তার অধীন লোকদের নিয়ে। মাআরিফুল কুরআন তাবারানীর বরাতে আবু আইয়ুব (রাঃ)-এর একটি বর্ণনা আনে, প্রথম যে মামলার শুনানি হবে, স্বামী-স্ত্রীর মধ্যে, সে বিষয়ে। আর ইবন কাসীর ইবন মানদাহর কিতাবুর রূহ থেকে ইবন আব্বাস (রাঃ)-এর একটি উক্তি আনেন, একটি উপমাসহ: বিবাদ পৌঁছাবে রূহ আর দেহ পর্যন্ত। কুরতুবীও নাম উল্লেখ না করে একটি দীর্ঘ বর্ণনা থেকে একই প্রসঙ্গ আনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Recognised Among Themselves",
          "bn": "নিজেদের মধ্যেই চেনা গেল"
        },
        "p": [
          {
            "en": "Several commentators preserve how the Companions first heard the verse. At-Tabari reports Ibn 'Umar saying it came down to them and they did not know its meaning until the fitna occurred; then they said, this is what our Lord promised us we would dispute over. In Ibn Kathir's version they had wondered whom they could dispute with, having no quarrel with the People of the Book, and he notes that an-Nasa'i also records it. In al-Qurtubi and al-Baghawi, Ibn 'Umar says he then saw some of them striking the faces of others with the sword.",
            "bn": "সাহাবিরা আয়াতটি প্রথম শুনে কীভাবে বুঝেছিলেন, কয়েকজন তাফসীরকার তা ধরে রেখেছেন। তাবারী ইবন উমর (রাঃ)-এর কথা আনেন: আয়াতটি আমাদের উপর নাজিল হলো, অথচ ফিতনা ঘটার আগ পর্যন্ত আমরা এর ব্যাখ্যা জানতাম না। তখন আমরা বললাম, এটাই সেই বিবাদ, যার ওয়াদা আমাদের রব আমাদের দিয়েছিলেন। ইবন কাসীরের বর্ণনায় তাঁরা ভেবেছিলেন, আহলে কিতাবের সঙ্গে তো আমাদের কোনো বিবাদ নেই, তাহলে কার সঙ্গে বিবাদ করব? তিনি জানান, নাসাঈও এটি বর্ণনা করেছেন। কুরতুবী ও বাগাভীর বর্ণনায় ইবন উমর (রাঃ) বলেন, পরে তিনি দেখলেন তাঁদেরই কেউ কেউ তরবারি দিয়ে অন্যদের মুখে আঘাত করছে।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi also report Abu Sa'id al-Khudri: we used to say our Lord is one, our religion one, our Prophet one, so what is this dispute? On the day of Siffin, when some fell on others with swords, they said: yes, this is it. At-Tabari, al-Qurtubi and al-Baghawi report Ibrahim an-Nakha'i that the Companions asked how they could dispute when they were brothers, and when 'Uthman (RA) was killed they said: this is our dispute among ourselves. These are their reflections. They name no wrongdoer, and this article takes no side among the Companions.",
            "bn": "কুরতুবী ও বাগাভী আবু সাঈদ খুদরী (রাঃ)-এর কথাও আনেন: আমরা বলতাম, আমাদের রব একই, দ্বীন একই, নবীও একই, তাহলে এ বিবাদ কিসের? তারপর সিফফীনের দিন যখন আমাদের কেউ কেউ অন্যদের উপর তরবারি নিয়ে ঝাঁপিয়ে পড়ল, তখন আমরা বললাম: হ্যাঁ, এটাই সেই বিবাদ। তাবারী, কুরতুবী ও বাগাভী ইবরাহীম নাখঈ থেকে বর্ণনা করেন: সাহাবিরা বলতেন, আমরা তো ভাই ভাই, আমাদের মধ্যে বিবাদ হবে কীভাবে? উসমান (রাঃ) নিহত হলে তাঁরা বললেন: এটাই আমাদের নিজেদের মধ্যকার বিবাদ। এগুলো তাঁদের উপলব্ধি। এতে কাউকে জালিম বলা হয়নি, আর সাহাবিদের মধ্যে এ লেখা কারও পক্ষ নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Case Is Called",
          "bn": "মামলা ডাকার আগেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes a hearing Allah holds on the Day of Resurrection, where He settles every claim between the truthful and the liar, the wronged and the wrongdoer, the believer and the disbeliever, the weak and the arrogant. The verdict is His alone. The verse licenses nothing against any living person or community: it gives no one the right to name another as the wrongdoer of that Day, or to act as though the judgement were already in human hands.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি এমন এক শুনানির বর্ণনা দেয়, যা আল্লাহ কিয়ামতের দিন নেবেন। সেখানে তিনি সত্যবাদী ও মিথ্যাবাদী, মজলুম ও জালিম, মুমিন ও কাফির, দুর্বল ও অহংকারীর মধ্যকার প্রতিটি দাবির মীমাংসা করবেন। রায় দেওয়ার অধিকার শুধু তাঁর। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে আয়াতটি কিছুরই অনুমতি দেয় না। সেদিনের জালিম কে, তা ঘোষণা করার অধিকার এখানে কাউকে দেওয়া হয়নি। বিচার যেন মানুষের হাতে চলে এসেছে, এমন আচরণেরও কোনো সুযোগ নেই।"
          },
          {
            "en": "What the verse asks of a listener is closer to home. A quarrel left open, a right withheld, a wrong never mentioned again: none of it is finished, only adjourned. Al-Bukhari's hadith gives both the remedy and the deadline, seeking release before the Day when there is no money. Hearing it now has this advantage: today a return, an apology or a plea for pardon can still settle what is owed. The surah then turns, in 39:33 and 39:34, to those who brought the truth and believed it.",
            "bn": "শ্রোতার কাছে আয়াতটির দাবি আরও কাছের। যে ঝগড়া খোলা রেখে এসেছি, যে হক আটকে রেখেছি, যে অন্যায় আর কখনো মুখে আনিনি, তার কোনোটাই শেষ হয়নি, শুধু মুলতবি আছে। বুখারীর হাদীস প্রতিকারও বলে দেয়, সময়সীমাও: যেদিন টাকাপয়সা থাকবে না, তার আগেই দায়মুক্ত হয়ে নেওয়া। এখন শোনার সুবিধা এই যে, আজ কিছু ফেরত দিয়ে, দুঃখ প্রকাশ করে বা মাফ চেয়ে পাওনা মিটিয়ে ফেলা যায়। এরপর ৩৯:৩৩ ও ৩৯:৩৪ আয়াতে সূরাটি ফেরে তাঁদের দিকে, যাঁরা সত্য নিয়ে এসেছেন ও তা সত্য বলে মেনেছেন।"
          }
        ]
      }
    ]
  },
  "39:32": {
    "sections": [
      {
        "h": {
          "en": "Fifteen Words After the Dispute",
          "bn": "বাদানুবাদের পরের পনেরো শব্দ"
        },
        "p": [
          {
            "en": "Two verses earlier the surah turns to death and judgement: you will die and they will die, and then on the Day of Resurrection you will dispute before your Lord (39:30, 39:31). Then comes fa-man azlamu, so who does greater wrong. Ibn Kathir reads the verse as Allah addressing the idolaters who fabricated lies about Him and set up other gods beside Him.",
            "bn": "দুই আয়াত আগে সূরাটি মৃত্যু আর বিচারের দিকে মোড় নেয়: তুমিও মরবে, তারাও মরবে, তারপর কিয়ামতের দিন তোমরা তোমাদের রবের সামনে বাদানুবাদ করবে (৩৯:৩০ ও ৩৯:৩১)। এরপর আসে ফামান আযলামু: তাহলে তার চেয়ে বড় যালিম কে? ইবন কাসীরের মতে এখানে আল্লাহ সম্বোধন করছেন সেই মুশরিকদের, যারা তাঁর নামে মিথ্যা রটিয়েছিল আর তাঁর পাশে অন্য উপাস্য দাঁড় করিয়েছিল।"
          },
          {
            "en": "The verse is fifteen Arabic words, and its shape is easy to see. It opens with a question and closes with a question. Between them stand two acts, built on one root: kadhaba 'ala Allah, he lied about Allah, and kadhdhaba bi-s-sidq, he denied the truth. The first verb is the plain form, to say what is false; the second is the intensive form, to call something false. The observation on the two forms is this article's own.",
            "bn": "আয়াতটি আরবিতে পনেরো শব্দের, আর গড়নটা সহজেই চোখে পড়ে। শুরু প্রশ্নে, শেষও প্রশ্নে। মাঝখানে দুটি কাজ, দুটিই একই ধাতু থেকে: কাযাবা আলাল্লাহ, সে আল্লাহর নামে মিথ্যা বলল, আর কাযযাবা বিস-সিদক, সে সত্যকে মিথ্যা বলল। প্রথম ক্রিয়াটি সাধারণ রূপ, অর্থ অসত্য বলা। দ্বিতীয়টি জোরালো রূপ, অর্থ কোনো কিছুকে মিথ্যা সাব্যস্ত করা। ক্রিয়ার এ দুই রূপের কথাটা এই প্রবন্ধের নিজের পর্যবেক্ষণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked So That None Answers",
          "bn": "যে প্রশ্নের উত্তরদাতা নেই"
        },
        "p": [
          {
            "en": "Most of the commentators turn the question straight into a statement. Ibn Kathir: no one does greater wrong than this. Al-Qurtubi opens with the same words, no one does greater wrong. Al-Muyassar says it twice, once for each act: no one does greater wrong than the one who fabricated a lie about Allah, and no one does greater wrong than the one who denied the truth sent down to Muhammad ﷺ. As-Sa'di reads the verse as a warning, and says there is none more unjust or harsher in wrong.",
            "bn": "বেশির ভাগ তাফসীরকার প্রশ্নটিকে সোজা একটি ঘোষণায় রূপ দেন। ইবন কাসীর বলেন, এর চেয়ে বড় যালিম কেউ নেই। কুরতুবীও শুরু করেন একই কথায়: কেউ এর চেয়ে বড় যালিম নয়। মুয়াসসার কথাটা দুবার বলে, প্রতিটি কাজের জন্য একবার। যে আল্লাহর নামে মিথ্যা রটায়, তার চেয়ে বড় যালিম কেউ নেই। আর মুহাম্মাদ ﷺ-এর উপর নাযিল হওয়া সত্যকে যে মিথ্যা বলে, তার চেয়ে বড় যালিমও কেউ নেই। সা'দী আয়াতটিকে পড়েন সতর্কবাণী হিসেবে। তাঁর ভাষায়, এর চেয়ে বড় যালিম বা এর চেয়ে কঠিন জুলুমকারী আর কেউ নেই।"
          },
          {
            "en": "At-Tabari takes a different word for the comparison. He paraphrases: who among Allah's creation is greater in fabrication, a'zamu firyatan, than the one who lied about Allah? Where the others measure the wrong, he measures the lie itself, its size. The two readings sit together without strain, since in this verse the lie is the wrong. What all of them share is the force of the question. It is asked so that the listener searches and finds no one worse.",
            "bn": "তাবারী তুলনার জন্য বেছে নেন অন্য একটি শব্দ। তাঁর ব্যাখ্যায় প্রশ্নটা দাঁড়ায় এমন: আল্লাহর সৃষ্টির মধ্যে কে বেশি বড় মিথ্যা রচনাকারী, আ'যামু ফিরইয়াতান, সেই লোকের চেয়ে, যে আল্লাহর নামে মিথ্যা বলল? অন্যরা মাপেন জুলুমটা। তাবারী মাপেন খোদ মিথ্যাটা, তার আকার। দুই পাঠে কোনো টানাপোড়েন নেই, কারণ এ আয়াতে মিথ্যাটাই জুলুম। সবার মধ্যে মিল প্রশ্নের জোরে। প্রশ্নটা করা হয়েছে, যাতে শ্রোতা খুঁজে দেখে এবং এর চেয়ে খারাপ কাউকে না পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Partners, a Child, False Rulings",
          "bn": "শরিক, সন্তান, বানানো বিধান"
        },
        "p": [
          {
            "en": "What does it mean to lie about Allah? The first answer in every commentary is the same. Ibn Kathir names the idolaters who set up other gods with Him, claimed that the angels were Allah's daughters and ascribed a child to Him, exalted is Allah far above what they say. Al-Qurtubi and al-Baghawi each give it in one line: he claimed that Allah has a child and a partner. Al-Muyassar puts it as attributing to Him what does not befit Him, such as a partner and a child.",
            "bn": "আল্লাহর নামে মিথ্যা বলার মানে কী? প্রতিটি তাফসীরে প্রথম উত্তর একই। ইবন কাসীর সেই মুশরিকদের কথা বলেন, যারা তাঁর সঙ্গে অন্য উপাস্য বানিয়েছিল, দাবি করেছিল ফেরেশতারা আল্লাহর কন্যা, আর আল্লাহর প্রতি সন্তান আরোপ করেছিল। তারা যা বলে, আল্লাহ তার বহু ঊর্ধ্বে। কুরতুবী আর বাগাভী দুজনেই কথাটা এক লাইনে বলেন: সে দাবি করল, আল্লাহর সন্তান আছে, শরিক আছে। মুয়াসসারের ভাষায়, এর মানে আল্লাহর প্রতি এমন কিছু আরোপ করা যা তাঁর শানে মানায় না, যেমন শরিক ও সন্তান।"
          },
          {
            "en": "Then the circle widens. At-Tabari adds a consort beside the child, and a second kind of lie: claiming that Allah forbade foods He never forbade. Al-Muyassar adds the man who says it was revealed to me when nothing was revealed to him. As-Sa'di gathers the most: ascribing to Allah what does not befit His majesty, claiming prophethood, or reporting that Allah said this, or told of this, or ruled this, while the speaker is lying. Lying about Allah, in these lists, is also a matter of rulings.",
            "bn": "এরপর পরিধি বাড়তে থাকে। তাবারী সন্তানের পাশে স্ত্রীর কথাও আনেন, আর যোগ করেন আরেক ধরনের মিথ্যা: আল্লাহ যে খাবার হারাম করেননি, তা তিনি হারাম করেছেন বলে দাবি করা। মুয়াসসার যোগ করে সেই লোককে, যে বলে আমার কাছে ওহি এসেছে, অথচ তার কাছে কিছুই আসেনি। সবচেয়ে বেশি জড়ো করেন সা'দী। আল্লাহর মহিমার সঙ্গে যা মানায় না তা তাঁর প্রতি আরোপ করা, নবুওয়াতের দাবি করা, কিংবা মিথ্যা জেনেও বলা যে আল্লাহ এমন বলেছেন, এমন সংবাদ দিয়েছেন, এমন বিধান দিয়েছেন। এসব তালিকায় আল্লাহর নামে মিথ্যা শুধু আকিদার ব্যাপার নয়, বিধানেরও ব্যাপার।"
          },
          {
            "en": "As-Sa'di then draws a line that matters for every reader. If the one who speaks this way is ignorant, he says, it falls under another verse: and that you say about Allah what you do not know (7:33), which names it among the things Allah has forbidden. If he is not ignorant, it is more hideous still. So the first half of the verse is not only about idols. It reaches anyone who speaks for Allah, whether from ignorance or against what he knows, and at-Tabari's example of forbidden foods shows how ordinary that speech can be.",
            "bn": "সা'দী এরপর এমন একটি সীমারেখা টানেন, যা প্রত্যেক পাঠকের জন্য জরুরি। তিনি বলেন, এভাবে যে কথা বলে সে যদি অজ্ঞ হয়, তাহলে তা পড়ে আরেক আয়াতের আওতায়: আর আল্লাহ সম্পর্কে এমন কথা বলা যা তোমরা জানো না (৭:৩৩)। আল্লাহ যা হারাম করেছেন, সে আয়াত এটাকে তার মধ্যে গণ্য করে। আর যদি অজ্ঞ না হয়, তাহলে তা আরও জঘন্য। তাই আয়াতের প্রথম অর্ধেক শুধু মূর্তিপূজার কথা নয়। যে-ই আল্লাহর পক্ষ হয়ে কথা বলে, অজ্ঞতা থেকে হোক বা জেনেশুনে, তার কাছেই এ আয়াত পৌঁছায়। তাবারীর হারাম খাবারের উদাহরণ দেখায়, এমন কথা কত সাধারণ হতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Truth That Reached Them",
          "bn": "যে সত্য তাদের কাছে পৌঁছেছিল"
        },
        "p": [
          {
            "en": "The second charge is kadhdhaba bi-s-sidq, he called the truth a lie. What is the truth here? At-Tabari reports from Qatada: the Qur'an. Al-Qurtubi and al-Baghawi give the same gloss. At-Tabari's own paraphrase is fuller: he denied the Book of Allah when Allah sent it down to Muhammad and sent him with it as a messenger, and he rejected the saying la ilaha illa Allah. Al-Muyassar has the truth that was sent down to Muhammad ﷺ. For these, the truth is the revelation that came in the Prophet's ﷺ time.",
            "bn": "দ্বিতীয় অভিযোগ কাযযাবা বিস-সিদক: সে সত্যকে মিথ্যা বলল। এখানে সত্যটা কী? তাবারী কাতাদা থেকে বর্ণনা করেন: কুরআন। কুরতুবী আর বাগাভীও একই ব্যাখ্যা দেন। তাবারীর নিজের ব্যাখ্যা আরও বিস্তৃত। আল্লাহ যখন মুহাম্মাদ ﷺ-এর উপর তাঁর কিতাব নাযিল করলেন এবং সেটা দিয়ে তাঁকে রাসূল করে পাঠালেন, সে সেই কিতাবকে মিথ্যা বলল, আর লা ইলাহা ইল্লাল্লাহ কথাটিকে অস্বীকার করল। মুয়াসসারের ভাষায়, সত্য হলো যা মুহাম্মাদ ﷺ-এর উপর নাযিল হয়েছে। এঁদের কাছে সত্য মানে নবী ﷺ-এর যুগে আসা ওহি।"
          },
          {
            "en": "Two commentaries set the word wider. Ibn Kathir says the idolaters denied the truth when it came to them on the tongues of Allah's messengers, in the plural, and then speaks of denying the Messenger of Allah ﷺ. Ma'arif al-Qur'an says that as-sidq, both here and in the next verse, means the teachings the Prophet ﷺ brought, whether the Qur'an or the teachings of the hadith beside it. These are differences of breadth rather than disagreement: the Qur'an sits at the centre of every reading.",
            "bn": "দুটি তাফসীর শব্দটিকে আরও প্রশস্ত করে ধরে। ইবন কাসীর বলেন, আল্লাহর রাসূলদের মুখে, বহুবচনে, যখন সত্য মুশরিকদের কাছে এল, তারা তা মিথ্যা বলল। তারপর তিনি আল্লাহর রাসূল ﷺ-কে মিথ্যা বলার কথা আনেন। মাআরিফুল কুরআন বলে, এ আয়াতে এবং পরের আয়াতেও আস-সিদক মানে নবী ﷺ যে শিক্ষা নিয়ে এসেছেন, তা কুরআন হোক বা কুরআনের পাশাপাশি হাদীসের শিক্ষা। এগুলো মতবিরোধ নয়, পরিধির পার্থক্য। প্রতিটি পাঠের কেন্দ্রেই আছে কুরআন।"
          },
          {
            "en": "Then the time clause: idh ja'ahu, when it came to him. The charge is not against someone who never heard. It is against the man who had the truth in front of him. As-Sa'di makes the point directly: none is more unjust than he to whom the truth came, backed by clear proofs, and who called it a lie, for he rejected the truth after it had become plain to him. The weight of the denial, on his reading, comes from the clarity of what was denied.",
            "bn": "তারপর সময়ের শর্ত: ইয জাআহু, যখন তা তার কাছে এল। অভিযোগটা এমন কারও বিরুদ্ধে নয়, যে কখনো শোনেনি। অভিযোগ তার বিরুদ্ধে, যার সামনে সত্য উপস্থিত ছিল। সা'দী কথাটা সরাসরি বলেন: যার কাছে স্পষ্ট দলিলে সমর্থিত সত্য এল আর সে তা মিথ্যা বলল, তার চেয়ে বড় যালিম কেউ নেই। কারণ সত্য পরিষ্কার হয়ে যাওয়ার পরেই সে তা ফিরিয়ে দিয়েছে। তাঁর পাঠে অস্বীকারের ভার আসে, যা অস্বীকার করা হলো তার স্পষ্টতা থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Both Ends of Falsehood",
          "bn": "বাতিলের দুই প্রান্ত"
        },
        "p": [
          {
            "en": "Why is this the worst wrong? Ibn Kathir answers in one phrase: because he combined the two ends of falsehood, jama'a bayna tarafay al-batil. He lied about Allah and he belied the Messenger of Allah; they said what was false and turned back what was true. As-Sa'di reaches the same point by addition. Lying about Allah is a wrong, denying the truth is a wrong, and whoever joins the two has committed wrong upon wrong, zulm 'ala zulm. He closes his note with 31:13: shirk is a tremendous wrong.",
            "bn": "কেন এটাই সবচেয়ে বড় জুলুম? ইবন কাসীর জবাব দেন এক বাক্যাংশে: কারণ সে বাতিলের দুই প্রান্তকে একত্র করেছে, জামাআ বাইনা তারাফাইল বাতিল। সে আল্লাহর নামে মিথ্যা বলেছে, আবার আল্লাহর রাসূলকেও মিথ্যাবাদী বলেছে। তারা মিথ্যাটা বলেছে, সত্যটা ফিরিয়ে দিয়েছে। সা'দী একই জায়গায় পৌঁছান যোগ করে। আল্লাহর নামে মিথ্যা বলা এক জুলুম, সত্যকে অস্বীকার করা আরেক জুলুম। যে দুটোকে মেলায়, সে করেছে জুলুমের উপর জুলুম। তাঁর আলোচনা শেষ হয় ৩১:১৩ দিয়ে: নিশ্চয়ই শিরক মহা জুলুম।"
          },
          {
            "en": "One way to picture the two ends, offered here as this article's reflection rather than a commentator's: the first adds to religion what Allah never said, and the second removes from it what He did say. Someone who does only one has left a door half open. Someone who does both has closed it from either side, which is why the question finds no one worse.",
            "bn": "দুই প্রান্তকে এভাবে ভাবা যায়। এটা কোনো তাফসীরকারের কথা নয়, এই প্রবন্ধের নিজের ভাবনা। প্রথমটি দ্বীনে এমন কিছু জুড়ে দেয়, যা আল্লাহ কখনো বলেননি। দ্বিতীয়টি দ্বীন থেকে সরিয়ে দেয়, যা তিনি সত্যিই বলেছেন। যে শুধু একটি করে, সে দরজা আধখোলা রাখে। যে দুটোই করে, সে দুই দিক থেকেই দরজা বন্ধ করে দেয়। তাই প্রশ্নটা এর চেয়ে খারাপ কাউকে খুঁজে পায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Report Not Tied Here",
          "bn": "আয়াতের সঙ্গে যুক্ত নয় যে বর্ণনা"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and none gives an occasion of revelation. There is, though, a narration that names the same two things, and it has to be marked plainly as general: it is not reported about this verse. Al-Bukhari records it (4974) from Abu Hurayra (RA), from the Prophet ﷺ, as words of Allah. Its wording is in the reflection on 30:27.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে কোনো হাদীস জুড়ে দেয়নি, কোনো শানে নুযূলও উল্লেখ করেনি। তবে একটি বর্ণনা আছে, যা ঠিক এই দুটি জিনিসের কথা বলে। পরিষ্কার করে বলা দরকার, এটা সাধারণ বর্ণনা, এ আয়াত সম্পর্কে বর্ণিত নয়। বুখারী (৪৯৭৪) এটি আবূ হুরায়রা (রাঃ) থেকে বর্ণনা করেছেন, নবী ﷺ আল্লাহর কথা হিসেবে এটি বলেছেন। এর পুরো ভাষ্য আছে ৩০:২৭ আয়াতের আলোচনায়।"
          },
          {
            "en": "The two things are a denial and a claim. The son of Adam denies that Allah will bring him back as He began him, though the first creation was no easier for Allah than bringing it back. And he claims that Allah has taken a child, though Allah is al-Ahad, as-Samad, who did not beget, was not begotten and has no equal. Of each of the two, the narration says that he had no right to it.",
            "bn": "জিনিস দুটির একটি অস্বীকার, অন্যটি দাবি। আদমসন্তান অস্বীকার করে যে আল্লাহ তাকে প্রথমবারের মতো আবার ফিরিয়ে আনবেন, অথচ আল্লাহর কাছে প্রথম সৃষ্টি পুনরায় সৃষ্টির চেয়ে সহজ ছিল না। আর সে দাবি করে, আল্লাহ সন্তান গ্রহণ করেছেন, অথচ আল্লাহ আল-আহাদ, আস-সামাদ। তিনি কাউকে জন্ম দেননি, তাঁকেও কেউ জন্ম দেয়নি, আর তাঁর সমকক্ষ কেউ নেই। দুটির প্রতিটি নিয়েই বর্ণনাটি বলে, তার সে অধিকার ছিল না।"
          },
          {
            "en": "Set beside the verse, the narration echoes both of its charges, and the link is this article's observation, not a link any commentator draws. The claim of a son, which every tafsir above places under lying about Allah, is here called reviling Him. Denying the resurrection, a truth the messengers brought, is here called calling Him a liar, from the same root as kadhdhaba in the verse. The hadith adds no detail to the verse's meaning; it shows how heavily both acts weigh with Allah.",
            "bn": "আয়াতের পাশে রাখলে বর্ণনাটিতে আয়াতের দুই অভিযোগেরই প্রতিধ্বনি শোনা যায়। তবে এই যোগসূত্র প্রবন্ধের নিজের পর্যবেক্ষণ, কোনো তাফসীরকার তা টানেননি। সন্তানের দাবি, যাকে উপরের প্রতিটি তাফসীর আল্লাহর নামে মিথ্যা বলার মধ্যে গণ্য করে, হাদীসে তাকে বলা হয়েছে আল্লাহকে গালি দেওয়া। আর পুনরুত্থান অস্বীকার করা, যা রাসূলরা সত্য হিসেবে নিয়ে এসেছেন, হাদীসে তাকে বলা হয়েছে আল্লাহকে মিথ্যাবাদী বলা। শব্দটি আয়াতের কাযযাবা-র ধাতু থেকেই। আয়াতের অর্থে হাদীসটি নতুন কিছু যোগ করে না। দেখায়, দুটি কাজ আল্লাহর কাছে কত ভারী।"
          }
        ]
      },
      {
        "h": {
          "en": "Mathwa, a Place of Staying",
          "bn": "মাসওয়া: থেকে যাওয়ার জায়গা"
        },
        "p": [
          {
            "en": "The verse ends: a-laysa fi jahannama mathwan li-l-kafirin, is there not in Hell a dwelling for the disbelievers? Al-Qurtubi and al-Baghawi both call this an istifham taqrir, a question of affirmation: it is asked so that the hearer grants what it implies, not so that he may answer either way. Al-Muyassar writes the answer into its paraphrase in a single word, bala, yes indeed. Ibn Kathir calls the sentence a threat, which is how the opening question is meant to land.",
            "bn": "আয়াতের শেষ: আলাইসা ফী জাহান্নামা মাসওয়াল লিল-কাফিরীন, কাফিরদের ঠিকানা কি জাহান্নামে নেই? কুরতুবী আর বাগাভী দুজনেই একে বলেন ইসতিফহাম তাকরীর, অর্থাৎ স্বীকারোক্তি আদায়ের প্রশ্ন। প্রশ্নটা করা হয় শ্রোতার মুখ থেকে স্বীকৃতি আদায়ের জন্য, হ্যাঁ বা না যেকোনো জবাবের সুযোগ দিতে নয়। মুয়াসসার তার ব্যাখ্যায় জবাবটা এক শব্দে লিখে দেয়: বালা, হ্যাঁ, অবশ্যই। ইবন কাসীর বাক্যটিকে বলেন হুঁশিয়ারি। শুরুর প্রশ্নটা শেষ পর্যন্ত এখানেই এসে থামে।"
          },
          {
            "en": "Mathwa is a place where one stays. Al-Qurtubi derives it from thawa bi-l-makan, to remain in a place, and glosses it maqam, a station. Al-Baghawi has manzil wa maqam, a lodging and a station; at-Tabari has ma'wa wa maskan, a shelter and a dwelling. Al-Qurtubi adds a note of language: the word comes from thawa, not athwa, which shows thawa to be the eloquent usage. Abu 'Ubayd recorded athwa as well and cited a line of al-A'sha, while al-Asma'i knew only thawa and read that line as a question.",
            "bn": "মাসওয়া মানে এমন জায়গা, যেখানে মানুষ থেকে যায়। কুরতুবী শব্দটির উৎস দেখান সাওয়া বিল-মাকান থেকে, অর্থ কোনো জায়গায় অবস্থান করা, আর অর্থ করেন মাকাম, অবস্থানস্থল। বাগাভী বলেন মানযিল ওয়া মাকাম, নিবাস ও অবস্থানস্থল। তাবারী বলেন মা'ওয়া ওয়া মাসকান, আশ্রয় ও বাসস্থান। কুরতুবী ভাষা নিয়েও একটি কথা যোগ করেন। শব্দটি এসেছে সাওয়া থেকে, আসওয়া থেকে নয়, আর এতে বোঝা যায় সাওয়াই বিশুদ্ধ রূপ। আবূ উবাইদ আসওয়া রূপটিও উল্লেখ করেছেন এবং আ'শার একটি পঙ্‌ক্তি এনেছেন। আর আসমাঈ শুধু সাওয়াই চিনতেন, সেই পঙ্‌ক্তিকে তিনি পড়েছেন প্রশ্ন হিসেবে।"
          },
          {
            "en": "Who are al-kafirin here? Ibn Kathir: the deniers and the beliers, al-jahidun al-mukadhdhibun, and al-Qurtubi likewise has the deniers. At-Tabari spells it out: whoever disbelieved in Allah and refused to believe Muhammad ﷺ and follow him in what he called to from Allah, of tawhid and the rule of the Qur'an. So the word gathers up the two charges of the verse. As-Sa'di adds what the dwelling achieves: through it, Allah's right is taken from every wrongdoer and disbeliever.",
            "bn": "এখানে কাফির কারা? ইবন কাসীরের ভাষায়, অস্বীকারকারী ও মিথ্যা সাব্যস্তকারীরা, আল-জাহিদূন আল-মুকাযযিবূন। কুরতুবীও বলেন অস্বীকারকারীরা। তাবারী খুলে বলেন: যে আল্লাহকে অস্বীকার করল, মুহাম্মাদ ﷺ-কে সত্য বলে মানতে রাজি হলো না, আর আল্লাহর পক্ষ থেকে তিনি যে তাওহীদ ও কুরআনের বিধানের দিকে ডেকেছেন, তাতে তাঁর অনুসরণ করল না। ফলে শব্দটির মধ্যে আয়াতের দুই অভিযোগই এসে জমা হয়। সা'দী যোগ করেন, এই ঠিকানা দিয়ে কী অর্জিত হয়: এর মাধ্যমে প্রত্যেক যালিম ও কাফিরের কাছ থেকে আল্লাহর হক আদায় করা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Licence to Pass Sentence",
          "bn": "অন্যের উপর রায় দেওয়ার সনদ নয়"
        },
        "p": [
          {
            "en": "The next verse names the opposite figure: he who brought the truth and confirmed it, and they are the God-fearing (39:33). The word sidq returns, as Ma'arif al-Qur'an notes, and the two verses are meant to be read as a pair. Who exactly is meant there is disputed. At-Tabari records several views, among them a report from 'Ali (RA) naming the Prophet ﷺ as its bringer and Abu Bakr (RA) as its confirmer, and Qatada and Ibn Zayd naming the believers.",
            "bn": "পরের আয়াতে আসে বিপরীত মানুষটির কথা: যে সত্য নিয়ে এসেছে এবং সত্যকে সত্য বলে মেনেছে, তারাই মুত্তাকী (৩৯:৩৩)। মাআরিফুল কুরআন যেমন লক্ষ করে, সিদক শব্দটি আবার ফিরে আসে, আর দুই আয়াত পড়তে হয় জোড়া হিসেবে। সেখানে ঠিক কারা উদ্দেশ্য, তা নিয়ে মতভেদ আছে। তাবারী কয়েকটি মত উল্লেখ করেন। তার মধ্যে আলী (রাঃ) থেকে এক বর্ণনায় সত্য নিয়ে আসা ব্যক্তি নবী ﷺ, আর তা সত্য বলে মেনে নেওয়া ব্যক্তি আবূ বকর (রাঃ)। আবার কাতাদা ও ইবন যায়দের মতে মেনে নেওয়া লোকেরা হলেন মুমিনরা।"
          },
          {
            "en": "The verse describes what it describes: people who lied about Allah and called the truth a lie when it reached them, whom the commentators identify as the idolaters who opposed the Prophet ﷺ. It licenses nothing against any living person or community. It gives no reader the right to name a neighbour among the people of Hell, to wrong anyone, or to treat anyone as beyond return. The verse puts its question to the listener, and the dwelling it names is Allah's to assign, at the hearing 39:31 has just described.",
            "bn": "আয়াতটি ঠিক যা বর্ণনা করে, তা-ই বর্ণনা করে: যারা আল্লাহর নামে মিথ্যা বলেছিল আর সত্য তাদের কাছে পৌঁছানোর পর তা মিথ্যা বলেছিল। তাফসীরকারেরা তাদের চিহ্নিত করেন নবী ﷺ-এর বিরোধী মুশরিক হিসেবে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কোনো পাঠককে সে এই অধিকার দেয় না যে প্রতিবেশীকে জাহান্নামী বলে ঘোষণা করবে, কারও উপর জুলুম করবে, কিংবা কাউকে ফেরার পথের বাইরে ধরে নেবে। প্রশ্নটা আয়াত রাখে শ্রোতার সামনে। আর যে ঠিকানার কথা সে বলে, তা নির্ধারণ করবেন আল্লাহ, ৩৯:৩১ আয়াতে বর্ণিত সেই বিচারসভায়।"
          },
          {
            "en": "What the verse does hand the reader is a check on his own tongue and heart. At-Tabari's forbidden foods and as-Sa'di's list, from saying Allah ruled this to speaking without knowledge under 7:33, sit in its first half; any believer can step there by declaring halal or haram what he has not learned. Its second half waits for anyone who meets a truth with its proof and looks for a way around it. The question who does greater wrong is answered once, and then it is the reader's turn.",
            "bn": "আয়াতটি পাঠকের হাতে যা তুলে দেয়, তা হলো নিজের জিহ্বা আর অন্তরের পাহারা। তাবারীর হারাম খাবারের উদাহরণ আর সা'দীর তালিকা, আল্লাহ এমন বিধান দিয়েছেন বলা থেকে শুরু করে ৭:৩৩ অনুযায়ী না জেনে কথা বলা পর্যন্ত, সবই পড়ে আয়াতের প্রথম অর্ধেকে। যা শেখেনি তাকে হালাল বা হারাম ঘোষণা করে যেকোনো মুমিনও সেখানে পা রাখতে পারে। দ্বিতীয় অর্ধেক অপেক্ষা করে তার জন্য, যে দলিলসহ সত্যের মুখোমুখি হয়েও পাশ কাটানোর পথ খোঁজে। কে বড় যালিম, প্রশ্নটার উত্তর একবারই দেওয়া হয়। তারপর পালা পাঠকের নিজের।"
          }
        ]
      }
    ]
  },
  "39:34": {
    "sections": [
      {
        "h": {
          "en": "The Pronoun Reaching Back",
          "bn": "সর্বনাম যাদের দিকে ফেরে"
        },
        "p": [
          {
            "en": "Lahum, for them, is the verse's first word, and it points backwards. The passage had said in 39:31 that people will dispute before their Lord on the Day of Resurrection. Then 39:32 asked who is more unjust than whoever lies about Allah and denies the truth when it comes to him, and 39:33 set the opposite figure beside him: he who brought the truth and believed in it, those are the muttaqun, the mindful. Lahum means them. The reward of 39:34 belongs to the people of 39:33.",
            "bn": "আয়াতের প্রথম শব্দ লাহুম, অর্থাৎ তাদের জন্য। শব্দটা পেছনের দিকে ইশারা করে। ৩৯:৩১ আয়াতে বলা হয়েছিল, কিয়ামতের দিন মানুষ তাদের রবের সামনে বিবাদ করবে। তারপর ৩৯:৩২ প্রশ্ন তোলে, যে আল্লাহর নামে মিথ্যা বলে আর সত্য আসার পর তা অস্বীকার করে, তার চেয়ে বড় যালিম কে? ৩৯:৩৩ তার পাশে দাঁড় করায় ঠিক বিপরীত মানুষটিকে: যিনি সত্য নিয়ে এসেছেন আর যারা তা সত্য বলে মেনেছে, তারাই মুত্তাকী। লাহুম বলতে এদেরকেই বোঝানো হয়েছে। ৩৯:৩৪ আয়াতের প্রতিদান ৩৯:৩৩ আয়াতের মানুষদের জন্য।"
          },
          {
            "en": "Ibn Kathir, in the abridged English of his commentary on this group of verses, reports that Mujahid, Qatadah, ar-Rabi' ibn Anas and Ibn Zayd said that he who brought the truth was the Messenger ﷺ, and that Ibn Zayd took those who believed in it to be the Muslims. He relays from Ibn Abbas (RA) that the muttaqun are those who fear and shun shirk. Ma'arif al-Qur'an reads as-sidq, the truth, as the teachings the Prophet ﷺ brought, the Qur'an and the hadith besides it, and says believing in it includes all believers who testified to it.",
            "bn": "এই আয়াতগুচ্ছের তাফসীরে ইবন কাসীর (সংক্ষিপ্ত ইংরেজি সংস্করণ) জানান, মুজাহিদ, কাতাদা, রাবী ইবন আনাস ও ইবন যায়দের মতে সত্য নিয়ে আগমনকারী হলেন রাসূলুল্লাহ ﷺ। ইবন যায়দ আরও বলেছেন, যারা তা সত্য বলে মেনেছে, তারা হলো মুসলিমরা। ইবন আব্বাস (রাঃ) থেকে তিনি বর্ণনা করেন, মুত্তাকী তারা, যারা শিরককে ভয় করে এবং তা থেকে দূরে থাকে। মাআরিফুল কুরআনের ব্যাখ্যায় আস-সিদক, অর্থাৎ সত্য, হলো নবী ﷺ যে শিক্ষা নিয়ে এসেছেন: কুরআন, এবং কুরআনের পাশাপাশি হাদীস। আর তা সত্য বলে মেনে নেওয়ার মধ্যে পড়ে সেই সব মুমিন, যারা এর সাক্ষ্য দিয়েছে।"
          },
          {
            "en": "So the verse is not a free-standing promise. It is the second half of a contrast between two responses to revelation: one lies about Allah and turns the truth away when it arrives, the other brings it or accepts it. The contrast describes what the text describes. It licenses no one to sort living people into either column, or to treat any community as the liar of 39:32. What it does ask is that the reader look at his own record: when the truth reached me, which of the two did I do?",
            "bn": "অতএব আয়াতটি আলাদা কোনো প্রতিশ্রুতি নয়। ওহীর প্রতি দুই রকম সাড়ার যে তুলনা চলছে, এটি তার দ্বিতীয় অংশ। একজন আল্লাহর নামে মিথ্যা বলে, আর সত্য এলে তা ফিরিয়ে দেয়। অন্যজন সত্য নিয়ে আসে, কিংবা তা মেনে নেয়। আয়াত যা বর্ণনা করে, তুলনাটা ঠিক ততটুকুই। জীবিত মানুষদের এই দুই দলে ভাগ করার, কিংবা কোনো সম্প্রদায়কে ৩৯:৩২ আয়াতের মিথ্যাবাদী ধরে নেওয়ার অনুমতি এতে কাউকে দেওয়া হয়নি। আয়াত বরং পাঠককে নিজের দিকে তাকাতে বলে: সত্য যখন আমার কাছে এসেছিল, দুটোর কোনটা আমি করেছিলাম?"
          }
        ]
      },
      {
        "h": {
          "en": "Eight Words, Two Clauses",
          "bn": "আট শব্দের দুই অংশ"
        },
        "p": [
          {
            "en": "In Arabic the verse is eight words long and falls into two clauses. The first, lahum ma yasha'una 'inda rabbihim, states what they have: whatever they wish, with their Lord. The second, dhalika jaza'u l-muhsinin, gives it a name: that is the reward of the doers of good. Ma, whatever, is left open and lists nothing. Yasha'un, they wish, is an imperfect verb, the form Arabic uses for what is ongoing or still to come.",
            "bn": "আরবিতে আয়াতটিতে আটটি শব্দ, আর তা দুই ভাগে বিভক্ত। প্রথম ভাগ লাহুম মা ইয়াশাউনা ইনদা রাব্বিহিম জানায় তারা কী পাবে: রবের কাছে তারা যা চাইবে, তা-ই। দ্বিতীয় ভাগ যালিকা জাযাউল মুহসিনীন একে একটা নাম দেয়: এটাই সৎকর্মশীলদের প্রতিদান। মা শব্দটির অর্থ যা কিছু। এটি খোলা রাখা হয়েছে, কোনো তালিকা দেওয়া হয়নি। ইয়াশাউন, অর্থাৎ তারা চায়। ক্রিয়াটি এসেছে এমন রূপে, যা দিয়ে আরবি ভাষা চলমান বা আগামী কোনো কিছু বোঝায়।"
          },
          {
            "en": "Almost the same words come in 42:22, said of those who believed and did righteous deeds, in the meadows of the gardens: lahum ma yasha'una 'inda rabbihim. The first six words match exactly. Then the two verses part. There the clause closes with dhalika huwa l-fadlu l-kabir, that is the great bounty. Here it closes with dhalika jaza'u l-muhsinin, that is the reward of the doers of good. One verse calls the gift a bounty and the other calls it a recompense, and a reader does well to keep both words in view.",
            "bn": "প্রায় হুবহু একই কথা এসেছে ৪২:২২ আয়াতে। সেখানে বলা হচ্ছে তাদের কথা, যারা ঈমান এনেছে আর সৎকাজ করেছে, যারা থাকবে জান্নাতের বাগিচায়: লাহুম মা ইয়াশাউনা ইনদা রাব্বিহিম। প্রথম ছয়টি শব্দ হুবহু এক। এরপর দুই আয়াত দুই দিকে যায়। সেখানে বাক্য শেষ হয় যালিকা হুয়াল ফাদলুল কাবীর দিয়ে, অর্থাৎ এটাই মহা অনুগ্রহ। আর এখানে শেষ হয় যালিকা জাযাউল মুহসিনীন দিয়ে, অর্থাৎ এটাই সৎকর্মশীলদের প্রতিদান। এক আয়াত এই দানকে বলছে অনুগ্রহ, আরেক আয়াত বলছে প্রতিদান। পাঠকের উচিত দুটো শব্দই মনে রাখা।"
          },
          {
            "en": "Other verses give the promise with a change of place. In 16:31 and 50:35 it is tied to fiha, in it, meaning the gardens; 50:35 adds wa-ladayna mazid, and with Us there is more. 16:31 closes with kadhalika yajzi llahu l-muttaqin, thus does Allah reward the mindful, the very title 39:33 gave these people. In 39:34 there is no fiha. The promise is set 'inda rabbihim, with their Lord, and it is over that phrase that the commentators take different paths.",
            "bn": "অন্য কয়েকটি আয়াতে একই প্রতিশ্রুতি এসেছে স্থানের সামান্য বদল নিয়ে। ১৬:৩১ ও ৫০:৩৫ আয়াতে তা বাঁধা ফীহা শব্দের সঙ্গে, অর্থাৎ সেখানে, মানে জান্নাতে। ৫০:৩৫ এর সঙ্গে যোগ করে ওয়া লাদাইনা মাযীদ: আর আমার কাছে আছে আরও বেশি। ১৬:৩১ শেষ হয় কাযালিকা ইয়াজযিল্লাহুল মুত্তাকীন দিয়ে, অর্থাৎ আল্লাহ মুত্তাকীদের এভাবেই প্রতিদান দেন। ৩৯:৩৩ আয়াত এই মানুষদের ঠিক এই উপাধিই দিয়েছে। ৩৯:৩৪ আয়াতে ফীহা নেই। প্রতিশ্রুতিটা রাখা হয়েছে ইনদা রাব্বিহিম, অর্থাৎ তাদের রবের কাছে। আর এই শব্দবন্ধেই তাফসীরকারেরা ভিন্ন ভিন্ন পথে গেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Place, or a Mark of Honour",
          "bn": "স্থান, নাকি সম্মানের ইঙ্গিত"
        },
        "p": [
          {
            "en": "Three commentators fill 'inda rabbihim in three ways. Ibn Kathir reads it as Paradise: whatever they ask for there, they find. At-Tabari reads it through time: they will have it with their Lord on the Day of Resurrection. Al-Qurtubi also places the bliss in Paradise, but he explains 'inda from ordinary speech: as it is said, laka ikramun 'indi, you have honour with me, meaning that it will reach you from me. On his explanation, 'inda tells from whom the gift comes; it is a word of honour rather than of place.",
            "bn": "ইনদা রাব্বিহিম শব্দবন্ধকে তিনজন তাফসীরকার তিনভাবে ব্যাখ্যা করেছেন। ইবন কাসীরের মতে এর অর্থ জান্নাত: সেখানে তারা যা চাইবে, তা-ই পাবে। তাবারী একে দেখেন সময়ের দিক থেকে: কিয়ামতের দিন রবের কাছে তারা এসব পাবে। কুরতুবীও নিয়ামতকে জান্নাতেই রাখেন, তবে ইনদা শব্দের ব্যাখ্যা দেন মানুষের রোজকার কথা থেকে। যেমন কেউ বলে, লাকা ইকরামুন ইনদী, আমার কাছে তোমার সম্মান আছে, অর্থাৎ আমার কাছ থেকে তা তোমার কাছে পৌঁছাবে। তাঁর ব্যাখ্যায় ইনদা জানায় দানটা কার কাছ থেকে আসছে। শব্দটি এখানে স্থানের নয়, সম্মানের।"
          },
          {
            "en": "The three answers sit side by side, and this article does not rank them. Ibn Kathir and at-Tabari say where and when; al-Qurtubi says from whom. The reader can also notice that this verse says 'inda rabbihim where 16:31 and 50:35 say fiha. A place can be pictured and measured. A gift that comes from their own Lord, as honour comes from its giver, speaks of a relationship as much as of a reward.",
            "bn": "তিনটি উত্তর পাশাপাশি থাকে। এ লেখা এদের কোনোটিকে অন্যটির উপরে রাখছে না। ইবন কাসীর ও তাবারী বলেন কোথায় এবং কখন, আর কুরতুবী বলেন কার কাছ থেকে। পাঠক আরও খেয়াল করতে পারেন, ১৬:৩১ ও ৫০:৩৫ আয়াত যেখানে ফীহা বলেছে, এই আয়াত সেখানে বলেছে ইনদা রাব্বিহিম। কোনো স্থানের প্রতিশ্রুতি হলে তার ছবি আঁকা যায়, মাপজোখ করা যায়। কিন্তু দানটা যখন আসে তাদের নিজের রবের কাছ থেকে, যেমন সম্মান আসে সম্মানদাতার কাছ থেকে, তখন তা শুধু প্রতিদানের কথা বলে না, সম্পর্কের কথাও বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked For, Then Found",
          "bn": "চাইলেই হাতে আসে"
        },
        "p": [
          {
            "en": "On what the open word ma holds, each commentator gives a gloss of his own. Ibn Kathir's is the shortest: mahma talabu wajadu, whatever they seek, they find. At-Tabari's has two parts: what their souls desire and what their eyes delight in. His wording follows 43:71, where Paradise holds ma tashtahihi l-anfusu wa-taladhdhu l-a'yun, whatever souls desire and what delights the eyes, though he does not cite that verse here. The Muyassar's gloss is a single phrase: of the kinds of pleasures and of things desired.",
            "bn": "খোলা শব্দ মা-র ভেতরে কী আছে, প্রত্যেক তাফসীরকার নিজের মতো করে তা বলেছেন। সবচেয়ে ছোট ব্যাখ্যা ইবন কাসীরের: মাহমা তালাবূ ওয়াজাদূ, যা-ই তারা চাইবে, তা-ই পাবে। তাবারীর ব্যাখ্যার দুটি অংশ: তাদের মন যা কামনা করবে, আর তাদের চোখ যাতে তৃপ্তি পাবে। তাঁর শব্দগুলো ৪৩:৭১ আয়াতের সঙ্গে মিলে যায়, যেখানে জান্নাত সম্পর্কে বলা হয়েছে মা তাশতাহীহিল আনফুসু ওয়া তালাযযুল আ'ইউন: মন যা চায় আর চোখ যাতে তৃপ্ত হয়। যদিও এখানে তিনি সেই আয়াতের উল্লেখ করেননি। মুয়াসসারের ব্যাখ্যা এক বাক্যাংশের: নানা রকম আনন্দ আর কামনার জিনিস থেকে।"
          },
          {
            "en": "As-Sa'di's gloss is the fullest. He begins: of the reward, what no eye has seen, no ear has heard, and has not occurred to a human heart. Then he spells out the whatever: everything their will and their wish attaches to, of the kinds of pleasures and desired things, is theirs, mu'add muhayya', made ready and prepared. Al-Qurtubi's gloss is: of the bliss in Paradise. Read together, the glosses keep the open word inside a frame of reward and of Paradise, and none of them takes it outside.",
            "bn": "সবচেয়ে বিস্তারিত ব্যাখ্যা সা'দীর। তিনি শুরু করেন এভাবে: সওয়াবের মধ্য থেকে এমন কিছু, যা কোনো চোখ দেখেনি, কোনো কান শোনেনি, কোনো মানুষের মনে কখনো উদয়ও হয়নি। এরপর তিনি যা কিছু কথাটা খুলে বলেন: নানা রকম আনন্দ আর কামনার জিনিসের মধ্যে যেখানেই তাদের ইচ্ছা ও চাওয়া গিয়ে ঠেকবে, তা তাদের জন্য হাজির থাকবে, মুআদ্দ মুহাইয়া, আগে থেকেই তৈরি ও সাজানো। কুরতুবীর ব্যাখ্যা: জান্নাতের নিয়ামতের মধ্য থেকে। সব ব্যাখ্যা একসঙ্গে পড়লে দেখা যায়, খোলা শব্দটি থাকে সওয়াব আর জান্নাতের কাঠামোর ভেতরে। কোনো ব্যাখ্যাই একে তার বাইরে নিয়ে যায় না।"
          },
          {
            "en": "As-Sa'di's two words, made ready and prepared, add something the shorter glosses leave implicit: the reward is not assembled when the wish is spoken. It is waiting. At-Tabari's gloss adds a second thing: the wish is described from inside the person, as what the soul desires and what gives the eye pleasure. Between them the commentators picture people whose wishes meet no refusal, set against a passage in which, two verses earlier, others met the truth with refusal.",
            "bn": "সা'দীর দুটি শব্দ, তৈরি ও সাজানো, এমন একটা কথা যোগ করে যা ছোট ব্যাখ্যাগুলোতে স্পষ্ট নয়। চাওয়ার মুহূর্তে প্রতিদান জোগাড় করা হয় না, তা আগে থেকেই অপেক্ষায় থাকে। তাবারীর ব্যাখ্যা আরেকটি দিক যোগ করে। চাওয়াটাকে তিনি দেখান মানুষের ভেতর থেকে: মন যা কামনা করে, চোখ যাতে আনন্দ পায়। দুটো মিলিয়ে তাফসীরকারেরা এমন মানুষদের ছবি আঁকেন, যাদের কোনো চাওয়া ফিরিয়ে দেওয়া হয় না। অথচ দুই আয়াত আগেই আরেক দল সত্যকে ফিরিয়ে দিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Wording Borrowed From Two Reports",
          "bn": "দুটি বর্ণনা থেকে নেওয়া ভাষা"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it or gives an occasion for its revelation. As-Sa'di's gloss, though, uses the wording of a hadith qudsi that is not attached to this verse, without naming it. Al-Bukhari records it in his Sahih (3244) from Abu Hurayrah (RA), and the reflection on 4:67 quotes it whole. In brief, Allah says that what He has prepared for His righteous servants is beyond anything people have seen, heard or imagined. The report then points to 32:17, whose own article treats it.",
            "bn": "এই আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেয়নি। আয়াতটি নাযিলের কোনো উপলক্ষও তারা উল্লেখ করেনি। তবে সা'দীর ব্যাখ্যায় এক হাদীসে কুদসীর ভাষা এসেছে, যদিও তিনি হাদীসটির নাম নেননি। হাদীসটি এই আয়াতের সঙ্গে যুক্ত নয়। বুখারী তাঁর সহীহ গ্রন্থে (৩২৪৪) আবু হুরায়রা (রাঃ) থেকে তা বর্ণনা করেছেন, আর ৪:৬৭ আয়াতের আলোচনায় তা পুরোটা উদ্ধৃত হয়েছে। সংক্ষেপে, আল্লাহ জানান, নেক বান্দাদের জন্য তিনি যা প্রস্তুত রেখেছেন, তা মানুষের সব দেখা, শোনা আর কল্পনার বাইরে। বর্ণনাটি এরপর ৩২:১৭ আয়াতের দিকে ইশারা করে। সেই আয়াতের নিজস্ব প্রবন্ধে এ নিয়ে আলোচনা আছে।"
          },
          {
            "en": "His definition of the muhsinun borrows from another hadith, also not attached to this verse: the long report in which Jibril (AS) questions the Prophet ﷺ about faith, Islam and ihsan. In al-Bukhari's wording, from Abu Hurayrah (RA), when asked what ihsan is, Allah's Messenger (ﷺ) replied, \"To worship Allah as if you see Him, and if you cannot achieve this state of devotion then you must consider that He is looking at you.\" (Sahih al-Bukhari 50) As-Sa'di's Arabic follows the Arabic of this answer closely.",
            "bn": "মুহসিনদের সংজ্ঞাতেও সা'দী আরেকটি হাদীসের ভাষা নিয়েছেন। এটিও এই আয়াতের সঙ্গে যুক্ত নয়। সেটি সেই দীর্ঘ বর্ণনা, যেখানে জিবরীল (আঃ) নবী ﷺ-কে ঈমান, ইসলাম ও ইহসান সম্পর্কে প্রশ্ন করেন। বুখারীর বর্ণনায় আবু হুরায়রা (রাঃ) জানান, ইহসান কী, এ প্রশ্নের উত্তরে রাসূলুল্লাহ ﷺ বলেন: \"তুমি আল্লাহর ইবাদত করবে এমনভাবে, যেন তাঁকে দেখছ। আর যদি তাঁকে না-ও দেখো, তবে তিনি তো তোমাকে দেখছেন।\" (আমাদের অনুবাদ) (সহীহ বুখারী ৫০) সা'দীর আরবি বাক্যটি এই উত্তরের আরবিকেই কাছ থেকে অনুসরণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Muhsin, Defined More Than Once",
          "bn": "মুহসিনের একাধিক সংজ্ঞা"
        },
        "p": [
          {
            "en": "The verse closes on a title, al-muhsinun, and the commentators fill it differently. At-Tabari: whoever did good in this world, obeyed Allah in it, carried out His command, and refrained from what He forbade there. The Muyassar: whoever obeyed his Lord with the obedience truly due to Him, and worshipped Him with the worship truly due to Him. Both definitions turn on obedience. At-Tabari spells it out as a command done and a prohibition left, and the Muyassar adds a measure: as is His due.",
            "bn": "আয়াতের শেষ শব্দ একটি উপাধি, আল-মুহসিনূন। তাফসীরকারেরা এর ব্যাখ্যা দিয়েছেন ভিন্ন ভিন্নভাবে। তাবারীর মতে মুহসিন সে, যে দুনিয়াতে সৎকাজ করেছে, সেখানে আল্লাহর আনুগত্য করেছে, তাঁর হুকুম পালন করেছে, আর তিনি যা নিষেধ করেছেন তা থেকে বিরত থেকেছে। মুয়াসসারের মতে মুহসিন সে, যে রবের আনুগত্য করেছে যেমন আনুগত্য তাঁর প্রাপ্য, আর তাঁর ইবাদত করেছে যেমন ইবাদত তাঁর প্রাপ্য। দুটো সংজ্ঞারই কেন্দ্রে আনুগত্য। তাবারী তা ভেঙে বলেন: হুকুম পালন আর নিষেধ বর্জন। মুয়াসসার যোগ করে একটা মাপকাঠি: যেমনটা তাঁর হক।"
          },
          {
            "en": "As-Sa'di gives two layers. The muhsinun are those who worship Allah as though they see Him, and if they do not see Him, He sees them; then, repeating the word, they are al-muhsinun ila 'ibadi llah, those who do good to the servants of Allah. His first layer looks to the quality of worship, the second to dealings with people. Al-Qurtubi does not define the word. He names what it earns: the reward of the muhsinun is praise in this world and reward in the next.",
            "bn": "সা'দী দুটি স্তরের কথা বলেন। প্রথমত, মুহসিন তারা, যারা আল্লাহর ইবাদত করে যেন তাঁকে দেখছে, আর তারা তাঁকে না দেখলেও তিনি তো তাদের দেখছেন। তারপর শব্দটা আবার উল্লেখ করে তিনি বলেন, তারা আল-মুহসিনূনা ইলা ইবাদিল্লাহ, অর্থাৎ আল্লাহর বান্দাদের প্রতি সদাচরণকারী। প্রথম স্তরের নজর ইবাদতের মানের দিকে, দ্বিতীয়টির নজর মানুষের সঙ্গে লেনদেনের দিকে। কুরতুবী শব্দটির সংজ্ঞা দেন না। তিনি বলেন এর বিনিময়ে কী মেলে: মুহসিনদের প্রতিদান হলো দুনিয়াতে প্রশংসা আর আখিরাতে সওয়াব।"
          },
          {
            "en": "The readings are not the same, and this article does not choose among them. At-Tabari and the Muyassar describe the muhsin by obedience; as-Sa'di adds an inward quality of worship and an outward kindness to people; al-Qurtubi widens the reward to include this world. Within the passage, one group is named twice: 39:33 calls them al-muttaqun and 39:34 al-muhsinun. Earlier in the surah, 39:10 also speaks of good for those who do good, and that verse's own article treats it.",
            "bn": "ব্যাখ্যাগুলো এক নয়, আর এ লেখা এদের মধ্যে কোনোটিকে বেছে নিচ্ছে না। তাবারী ও মুয়াসসার মুহসিনকে চেনান আনুগত্য দিয়ে। সা'দী যোগ করেন ইবাদতের ভেতরের একটি গুণ, আর মানুষের প্রতি বাইরের সদাচরণ। কুরতুবী প্রতিদানকে দুনিয়া পর্যন্ত বিস্তৃত করেন। এই আয়াতগুচ্ছে একই দলকে দুই নামে ডাকা হয়েছে: ৩৯:৩৩ আয়াতে তারা আল-মুত্তাকূন, আর ৩৯:৩৪ আয়াতে আল-মুহসিনূন। সূরার আগের অংশে ৩৯:১০ আয়াতেও সৎকর্মশীলদের জন্য কল্যাণের কথা আছে। সে বিষয়ে ওই আয়াতের নিজস্ব প্রবন্ধে আলোচনা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "So That the Worst Is Covered",
          "bn": "যাতে মন্দটুকু ঢেকে যায়"
        },
        "p": [
          {
            "en": "The thought of 39:34 is finished in the next verse, which opens with li-, so that: so that Allah may remove from them the worst of what they did and reward them their due for the best of what they used to do. Ibn Kathir, in the abridged English, quotes the two verses together and sets beside them 46:16, where Allah says of a group: those are the ones from whom We will accept the best of what they did and overlook their misdeeds, among the companions of Paradise.",
            "bn": "৩৯:৩৪ আয়াতের কথা পূর্ণ হয় পরের আয়াতে, যার শুরু লি দিয়ে, অর্থাৎ যাতে: যাতে আল্লাহ তাদের কৃতকর্মের সবচেয়ে মন্দটুকু মুছে দেন, আর তাদের সবচেয়ে ভালো আমলের মাপে তাদের প্রতিদান দেন। ইবন কাসীর (সংক্ষিপ্ত ইংরেজি সংস্করণে) দুটি আয়াত একসঙ্গে উদ্ধৃত করেন। তারপর তাদের পাশে রাখেন ৪৬:১৬ আয়াত, যেখানে আল্লাহ একদল মানুষ সম্পর্কে বলেন: এরাই তারা, যাদের সর্বোত্তম আমল আমি কবুল করি আর যাদের মন্দ কাজগুলো উপেক্ষা করি। তারা জান্নাতবাসীদের অন্তর্ভুক্ত।"
          },
          {
            "en": "For a reader who knows his own record, this sequel matters. The promise of whatever they wish is followed at once by the covering of the worst and a reward measured by the best, both done by Allah. The title muhsin, then, is not presented as a claim to a spotless record. Ma'arif al-Qur'an spends most of its note on this group on how wrongs are settled at the reckoning, a subject that belongs to 39:31 and is left to that verse.",
            "bn": "যে পাঠক নিজের আমলনামার খবর রাখেন, তাঁর কাছে এই পরের অংশটা গুরুত্বপূর্ণ। যা চাইবে তা-ই পাবে, এই প্রতিশ্রুতির পরপরই আসে মন্দটুকু মুছে দেওয়া আর সবচেয়ে ভালো আমলের মাপে প্রতিদান দেওয়ার কথা। দুটো কাজই আল্লাহর। কাজেই মুহসিন উপাধিকে এখানে নিখুঁত আমলনামার দাবি হিসেবে পেশ করা হয়নি। মাআরিফুল কুরআন এই আয়াতগুচ্ছের আলোচনার বেশির ভাগ জুড়ে বলেছে, হিসাবের দিন অন্যায়ের পাওনা কীভাবে মেটানো হবে। সে বিষয়টি ৩৯:৩১ আয়াতের, তাই তা সেখানকার জন্যই রেখে দেওয়া হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wish Held Inside Its Frame",
          "bn": "কাঠামোর ভেতরের চাওয়া"
        },
        "p": [
          {
            "en": "Whatever they wish is an open phrase, and an open phrase can be pulled out of its place. The commentators do not pull it. Four of the glosses fetched for this verse name its frame outright: of the reward for as-Sa'di, of the bliss in Paradise for al-Qurtubi, in Paradise for Ibn Kathir, on the Day of Resurrection for at-Tabari. The verse itself adds: with their Lord. The wishes it speaks of belong to people at-Tabari describes as having stopped at what Allah forbade. Nothing in it promises or excuses a forbidden pursuit here.",
            "bn": "যা চাইবে তা-ই, কথাটা খোলা। আর খোলা কথাকে তার জায়গা থেকে টেনে অন্য অর্থে নেওয়া যায়। তাফসীরকারেরা তা করেননি। এই আয়াতের যেসব ব্যাখ্যা দেখা হয়েছে, তার চারটি সরাসরি কাঠামোটা বলে দেয়। সা'দীর কাছে তা সওয়াবের মধ্য থেকে, কুরতুবীর কাছে জান্নাতের নিয়ামতের মধ্য থেকে, ইবন কাসীরের কাছে জান্নাতে, তাবারীর কাছে কিয়ামতের দিন। আর আয়াত নিজেই বলছে, রবের কাছে। যাদের চাওয়ার কথা এখানে, তাবারীর বর্ণনায় তারা এমন মানুষ, যারা আল্লাহর নিষেধের সীমায় এসে থেমে গেছে। এ দুনিয়ায় কোনো হারামের পেছনে ছোটার প্রতিশ্রুতি বা অজুহাত এ আয়াতে নেই।"
          },
          {
            "en": "That leaves a working question. The verse states a reward and names whom it is for. At-Tabari and the Muyassar point to obedience, and as-Sa'di to worship offered as though seeing and to good done to people. Each is a measure a reader can hold up to an ordinary day: a prayer, a duty done, a temptation left alone, a kindness to someone who can give nothing back. The verse does not hand out the title. It describes those who carry it, and the Lord with whom their wishes are kept.",
            "bn": "তাহলে হাতে থাকে একটি কাজের প্রশ্ন। আয়াত একটি প্রতিদানের কথা বলে, আর বলে দেয় তা কাদের জন্য। তাবারী ও মুয়াসসার দেখান আনুগত্যের দিকে। সা'দী দেখান এমন ইবাদতের দিকে, যেন আল্লাহকে দেখা যাচ্ছে, আর মানুষের প্রতি সদাচরণের দিকে। প্রত্যেকটিই এমন মাপকাঠি, যা দিয়ে পাঠক নিজের একটি সাধারণ দিন মেপে দেখতে পারেন: একটি নামাজ, একটি পালিত দায়িত্ব, এড়িয়ে যাওয়া একটি প্রলোভন, এমন কারও প্রতি একটু দয়া, যে বিনিময়ে কিছুই দিতে পারবে না। আয়াত উপাধিটা বিলিয়ে দেয় না। আয়াত বর্ণনা করে কারা এর বাহক, আর সেই রবের কথা, যাঁর কাছে তাদের চাওয়াগুলো জমা আছে।"
          }
        ]
      }
    ]
  },
  "39:36": {
    "sections": [
      {
        "h": {
          "en": "A Question That Expects Yes",
          "bn": "যে প্রশ্নের জবাব জানা"
        },
        "p": [
          {
            "en": "A-laysa Allahu bi-kafin 'abdah: is not Allah sufficient for His servant? The verse comes straight after 39:33 to 39:35, which promise the one who brought the truth, and those who confirmed it, whatever they wish with their Lord. Then it turns to what that messenger was facing in the meantime. It does not announce that Allah is enough. It asks, and the shape of the question leaves only one answer open. Two of the commentaries read for this article say that answer out loud.",
            "bn": "আলাইসাল্লাহু বিকাফিন আবদাহ: আল্লাহ কি তাঁর বান্দার জন্য যথেষ্ট নন? ঠিক আগের ৩৯:৩৩ থেকে ৩৯:৩৫ আয়াতে ওয়াদা ছিল, যিনি সত্য নিয়ে এসেছেন আর যারা তা সত্য বলে মেনেছে, রবের কাছে তারা যা চাইবে তা-ই পাবে। এবার আয়াত তাকায় সেই রাসূলের দিকে, এর মধ্যে যাঁকে অনেক কিছুর মুখোমুখি হতে হচ্ছিল। আল্লাহ যথেষ্ট, এ কথা আয়াত ঘোষণা করে না, প্রশ্ন করে। আর প্রশ্নটা এমনভাবে সাজানো যে জবাব একটাই হতে পারে। এ লেখার জন্য পড়া দুটি তাফসীর সেই জবাব মুখে উচ্চারণ করেছে।"
          },
          {
            "en": "At-Tabari carries it from Ibn Zayd: bala, yes, by Allah, Allah will surely suffice him, honour him and help him, as He promised him. The Muyassar spells out what the sufficiency covers. Allah suffices His servant Muhammad ﷺ against the threats and the plotting of the mushrikun, lest they reach him with harm; yes, He will suffice him in the affairs of his religion and his world, and push away whoever intends him harm. The listener is made to give the yes himself, from what he already believes.",
            "bn": "তাবারী ইবন যায়দের কথা এনেছেন: বালা, অবশ্যই, আল্লাহর কসম, আল্লাহ তাঁর জন্য যথেষ্ট হবেন, তাঁকে সম্মান দেবেন আর সাহায্য করবেন, যেমন তিনি ওয়াদা করেছেন। মুয়াসসার খুলে বলে, এই যথেষ্টতার আওতায় কী কী আসে। মুশরিকদের হুমকি আর চক্রান্ত যেন তাঁর কোনো ক্ষতি করতে না পারে, সে জন্য আল্লাহ তাঁর বান্দা মুহাম্মাদ ﷺ-এর জন্য যথেষ্ট। হ্যাঁ, দ্বীন ও দুনিয়া দুই বিষয়েই তিনি তাঁর জন্য যথেষ্ট হবেন, আর যে তাঁর অনিষ্ট চায় তাকে সরিয়ে দেবেন। হ্যাঁ বলার কাজটা শ্রোতার উপরই ছেড়ে দেওয়া হয়, যা সে আগে থেকেই বিশ্বাস করে তার জোরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Kafin, Said Without Its Ya",
          "bn": "শেষের ইয়া ছাড়া কাফিন"
        },
        "p": [
          {
            "en": "Kafin, meaning sufficient, is written and recited here without its final ya. Al-Qurtubi explains why: the ya was dropped because it was vowelless and the tanwin after it was vowelless too, and the two do not stand together. Strictly, he says, it ought to come back when a reciter pauses on the word, since the tanwin then disappears; it was left out anyway, so the reader knows the word runs that way in connected speech. Some Arabs, he adds, do restore it in pause and say kafi.",
            "bn": "কাফিন মানে যিনি যথেষ্ট। শব্দটা এখানে শেষের ইয়া ছাড়াই লেখা ও পড়া হয়। কুরতুবী কারণ ব্যাখ্যা করেন। ইয়া ছিল সাকিন, তার পরের তানভীনও সাকিন, আর দুই সাকিন পাশাপাশি টেকে না, তাই ইয়া বাদ পড়েছে। তাঁর কথায়, নিয়ম অনুযায়ী শব্দটার উপর থামলে ইয়া ফিরে আসার কথা, কারণ থামলে তানভীন আর থাকে না। তবু তা বাদই রাখা হয়েছে, যাতে পাঠক বোঝেন, মিলিয়ে পড়ার সময় শব্দটা এভাবেই চলে। তিনি আরও জানান, কিছু আরব থামার সময় মূল রূপে ফিরে গিয়ে বলে কাফী।"
          },
          {
            "en": "On whom the sufficiency falls, Ibn Kathir is brief: Allah suffices whoever worships Him and relies upon Him. As-Sa'di frames it as generosity and care. Is it not from His generosity, he asks, and His attention to His servant, the one who has carried out his servanthood, obeyed His command and kept away from what He forbade, and above all to Muhammad ﷺ, the most complete of creation in servanthood to his Lord? He will suffice him in his religion and his world. The promise is worded around a relationship, not a name.",
            "bn": "যথেষ্টতা কার ভাগে পড়ে, ইবন কাসীর তা অল্প কথায় সারেন: যে আল্লাহর ইবাদত করে আর তাঁর উপর ভরসা রাখে, আল্লাহ তার জন্য যথেষ্ট। সা'দী একে দেখেন আল্লাহর দয়া আর যত্নের দিক থেকে। তিনি প্রশ্ন রাখেন, এটা কি তাঁর দান আর দয়ার অংশ নয় যে তিনি সেই বান্দার খেয়াল রাখেন, যে বান্দা তার বন্দেগির হক আদায় করেছে, হুকুম মেনেছে, নিষেধ থেকে দূরে থেকেছে? আর সবার আগে মুহাম্মাদ ﷺ-এর, রবের বন্দেগিতে যিনি সৃষ্টির মধ্যে সবচেয়ে পূর্ণ। দ্বীন ও দুনিয়া দুই ব্যাপারেই আল্লাহ তাঁর জন্য যথেষ্ট হবেন। ওয়াদাটা তাই একটা সম্পর্ক ঘিরে বলা, কোনো নাম ঘিরে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Servant or Many",
          "bn": "এক বান্দা, না অনেক"
        },
        "p": [
          {
            "en": "The word itself is read two ways. At-Tabari reports that some readers of Madinah and most of those of Kufa read 'ibadah, His servants, in the plural, meaning: is not Allah sufficient for Muhammad and the prophets before him against what their nations frightened them with, that their gods would touch them with harm? Most readers of Madinah and Basra, and some of Kufa, read 'abdah, singular, meaning Muhammad. Al-Qurtubi names Hamza and al-Kisa'i for the plural, which he explains as the prophets, or the prophets and those who believed in them.",
            "bn": "শব্দটা দুইভাবে পড়া হয়। তাবারী জানান, মদীনার কিছু কারী আর কূফার অধিকাংশ কারী পড়েছেন ইবাদাহ, অর্থাৎ বহুবচনে তাঁর বান্দারা। তখন অর্থ দাঁড়ায়: মুহাম্মাদ আর তাঁর আগের নবীদের উম্মতেরা তাঁদের ভয় দেখাত যে তাদের দেবতারা তাঁদের ক্ষতি করবে, সেই ভয়ের মোকাবেলায় আল্লাহ কি তাঁদের জন্য যথেষ্ট নন? মদীনা ও বসরার অধিকাংশ কারী আর কূফার কয়েকজন পড়েছেন আবদাহ, একবচনে, অর্থাৎ মুহাম্মাদ। কুরতুবী বহুবচনের কিরাআতের জন্য হামযা ও কিসাঈর নাম নেন। তাঁর ব্যাখ্যায় এর অর্থ নবীগণ, কিংবা নবীগণ ও তাঁদের উপর যারা ঈমান এনেছে তারা।"
          },
          {
            "en": "Al-Baghawi names Abu Ja'far, Hamza and al-Kisa'i for the plural and takes it as the prophets, whose peoples set out to harm them, as 40:5 says: every nation resolved against its messenger, to seize him. Allah sufficed them against the evil of those who opposed them. On which reading to prefer, the commentators differ. At-Tabari holds that both are well-known readings in the cities, so whoever reads either is right, since both meanings are sound. Al-Qurtubi reports that Abu 'Ubayda chose the reading of the majority, the singular, because the next clause addresses one person: and they frighten you.",
            "bn": "বাগাভী বহুবচনের জন্য আবু জা'ফর, হামযা ও কিসাঈর নাম নেন। তিনি এর অর্থ ধরেন নবীগণ, যাঁদের কওম তাঁদের ক্ষতি করতে চেয়েছিল। যেমন ৪০:৫ আয়াত বলে, প্রত্যেক উম্মত তার রাসূলকে পাকড়াও করার মতলব এঁটেছিল। আর আল্লাহ শত্রুদের অনিষ্ট থেকে তাঁদের রক্ষা করেছেন। কোন কিরাআত অগ্রাধিকার পাবে, এ নিয়ে তাফসীরকারদের মত আলাদা। তাবারীর মতে দুটোই বিভিন্ন শহরে প্রসিদ্ধ কিরাআত। যে যেটাই পড়ুক ঠিক পড়েছে, কারণ দুই অর্থই সঠিক। অন্যদিকে কুরতুবী জানান, আবু উবায়দা অধিকাংশের কিরাআত, অর্থাৎ একবচনটাই বেছে নিয়েছিলেন। কারণ পরের অংশে সম্বোধন একজনকেই: আর তারা তোমাকে ভয় দেখায়।"
          },
          {
            "en": "Al-Qurtubi also allows that 'abd may name the whole kind, as insan does in 103:2, indeed man is in loss; on that view the singular reading comes round to the plural. Ma'arif al-Qur'an records both camps. Some take the servant to be the Prophet ﷺ in particular, and it names Maulana Ashraf 'Ali Thanavi among them; others take it generally, finding support in the plural reading, and the subject, it says, is general in any case. Al-Qurtubi adds from al-Jurjani a wider sense still: Allah suffices His believing servant with reward and His disbelieving servant with punishment.",
            "bn": "কুরতুবী এ সম্ভাবনাও রাখেন যে আবদ শব্দটা এখানে গোটা জাতের নাম, যেমন ১০৩:২ আয়াতে ইনসান: মানুষ অবশ্যই ক্ষতির মধ্যে আছে। সে হিসেবে একবচনের কিরাআত ঘুরে বহুবচনের অর্থেই গিয়ে মেলে। মাআরিফুল কুরআন দুই পক্ষের কথাই লিখেছে। কেউ বান্দা বলতে বিশেষভাবে নবী ﷺ-কে বোঝেন, আর মাওলানা আশরাফ আলী থানভীর নাম সে এই দলে উল্লেখ করেছে। কেউ শব্দটাকে সাধারণ অর্থে নেন, আর বহুবচনের কিরাআতে তার সমর্থন পান। মাআরিফের মতে বিষয়টা তো এমনিতেই সবার জন্য। কুরতুবী জুরজানী থেকে আরও বড় একটা অর্থ আনেন: মুমিন বান্দার জন্য আল্লাহ যথেষ্ট সওয়াব দিয়ে, কাফির বান্দার জন্য শাস্তি দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Fear Being Manufactured",
          "bn": "বানিয়ে তোলা ভয়"
        },
        "p": [
          {
            "en": "Then the verse turns to the Prophet ﷺ directly: wa yukhawwifunaka bi-lladhina min dunih, and they frighten you with those besides Him. At-Tabari reads it as Allah telling His Prophet that these mushrikun frighten him with the idols and gods besides Allah, that they will strike him with harm for disowning them and finding fault with them, and Allah suffices him against that. As-Suddi and Ibn Zayd, in his chains, gloss the phrase the same way: with their gods. Ibn Kathir adds that they did it out of ignorance and misguidance.",
            "bn": "এরপর আয়াত সরাসরি নবী ﷺ-কে সম্বোধন করে: ওয়া ইউখাওয়িফূনাকা বিল্লাযীনা মিন দূনিহ, আর তারা তোমাকে তাঁকে ছাড়া অন্যদের ভয় দেখায়। তাবারীর ব্যাখ্যায় আল্লাহ তাঁর নবীকে জানাচ্ছেন, এই মুশরিকরা আল্লাহকে ছাড়া পূজিত মূর্তি আর দেবতাদের ভয় দেখাচ্ছে। তাদের কথা, তুমি এগুলোকে অস্বীকার করো, এগুলোর দোষ ধরো, তাই এরা তোমার ক্ষতি করবে। আর আল্লাহই সে ব্যাপারে তোমার জন্য যথেষ্ট। তাবারীর বর্ণনাসূত্রে সুদ্দী ও ইবন যায়দও কথাটার একই ব্যাখ্যা দেন: তাদের দেবতাদের ভয়। ইবন কাসীর যোগ করেন, এ কাজ তারা করত অজ্ঞতা আর গোমরাহি থেকে।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi give the threat in the threateners' own words. In al-Qurtubi: do you revile our gods? If you do not stop speaking of them, they will derange you or strike you with harm. In al-Baghawi: stop insulting our gods, or derangement or madness from them will strike you. Ma'arif al-Qur'an says the threat reached the Companions too: act irreverently towards the idols and you will never escape their curse. Al-Qurtubi widens the clause to their frightening him with their numbers and strength, citing 54:44: or do they say, we are a united host, victorious?",
            "bn": "কুরতুবী ও বাগাভী হুমকিটা হুমকিদাতাদের মুখের ভাষাতেই তুলে ধরেন। কুরতুবীর বর্ণনায় তারা বলেছিল: তুমি কি আমাদের দেবতাদের গালি দাও? ওদের কথা বলা বন্ধ না করলে ওরা তোমাকে পাগল করে দেবে, কিংবা তোমার কোনো সর্বনাশ ঘটাবে। বাগাভীর বর্ণনায়: আমাদের দেবতাদের গালাগাল বন্ধ করো, নইলে ওদের দিক থেকে তোমার উপর মস্তিষ্কবিকৃতি বা পাগলামি নেমে আসবে। মাআরিফুল কুরআন বলে, হুমকি সাহাবীদের পর্যন্তও পৌঁছেছিল: মূর্তির অসম্মান করলে ওদের অভিশাপ থেকে কিছুতেই রেহাই পাবে না। কুরতুবী আয়াতের আওতা আরও বাড়ান। নিজেদের সংখ্যা আর শক্তির ভয় দেখানোও এর মধ্যে পড়ে, যেমন ৫৪:৪৪ আয়াত বলে: নাকি তারা বলে, আমরা এক সংঘবদ্ধ দল, আমরাই জয়ী হব?"
          },
          {
            "en": "These were particular people at a particular time, and the verse describes what they did and how it was answered. It licenses nothing against any living person or community, and gives no one today a warrant to treat a neighbour of another faith as though he were one of the threateners of Makkah. The verse is a remedy for fear, not a charge sheet. As the last section shows, Ma'arif al-Qur'an finds the same pressure working among Muslims themselves.",
            "bn": "এরা ছিল নির্দিষ্ট সময়ের নির্দিষ্ট কিছু মানুষ। আয়াত শুধু জানায় তারা কী করেছিল আর তার কী জবাব এসেছিল। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। ভিন্ন ধর্মের প্রতিবেশীকে মক্কার সেই হুমকিদাতাদের একজন ভেবে আচরণ করার অধিকারও কাউকে দেয় না। আয়াতটা ভয়ের চিকিৎসা, কারও বিরুদ্ধে অভিযোগনামা নয়। শেষ অংশে দেখা যাবে, মাআরিফুল কুরআন একই চাপ খুঁজে পায় মুসলমানদের নিজেদের মধ্যেও।"
          }
        ]
      },
      {
        "h": {
          "en": "The Axe at al-'Uzza",
          "bn": "উযযার সামনে কুড়াল"
        },
        "p": [
          {
            "en": "Under the same clause at-Tabari brings a report from Qatada. The Messenger of Allah ﷺ sent Khalid ibn al-Walid (RA) to a ravine at Suqam to break al-'Uzza. Her custodian, the man who tended her, said: Khalid, I warn you of her; she has a force that nothing can stand against. Khalid walked up to her with the axe and smashed her nose. A note in the printed text, taken from Yaqut, explains Suqam as a valley in the Hijaz that Quraysh had made a sanctuary for al-'Uzza, in imitation of the Ka'ba's.",
            "bn": "একই অংশের আলোচনায় তাবারী কাতাদার একটি বর্ণনা আনেন। রাসূলুল্লাহ ﷺ খালিদ ইবনুল ওয়ালীদ (রাঃ)-কে সুকামের এক গিরিপথে পাঠিয়েছিলেন উযযাকে ভাঙতে। উযযার সেবায়েত, যে তার দেখাশোনা করত, বলল: খালিদ, আমি তোমাকে ওর ব্যাপারে সাবধান করছি। ওর এমন প্রচণ্ড শক্তি, যার সামনে কিছুই দাঁড়াতে পারে না। খালিদ কুড়াল হাতে হেঁটে তার কাছে গেলেন আর তার নাক চুরমার করে দিলেন। ছাপা কিতাবের এক টীকায় ইয়াকূতের বরাতে বলা হয়েছে, সুকাম হিজাযের একটি উপত্যকা। কা'বার হারামের অনুকরণে কুরাইশ সেটাকে উযযার জন্য সংরক্ষিত এলাকা বানিয়েছিল।"
          },
          {
            "en": "Al-Qurtubi carries the same report from Qatada, ending with Khalid breaking the idol with the axe, and draws the line to the verse himself: their frightening Khalid was a frightening of the Prophet ﷺ, because he was the one who had sent Khalid. It is Qatada's illustration of the clause, as these two commentators carry it, not a statement that the verse came down on that day. What it shows is the shape of the threat: a warning loud enough to halt a man, and nothing behind it.",
            "bn": "কুরতুবীও কাতাদা থেকে একই বর্ণনা এনেছেন, যার শেষে খালিদ কুড়াল দিয়ে মূর্তিটা ভেঙে ফেলেন। আয়াতের সঙ্গে যোগসূত্রটা কুরতুবী নিজেই টেনেছেন। খালিদকে ভয় দেখানো আসলে নবী ﷺ-কেই ভয় দেখানো, কারণ খালিদকে তিনিই পাঠিয়েছিলেন। এই দুই তাফসীরকার যেভাবে এনেছেন, তাতে এটা আয়াতের এই অংশের পক্ষে কাতাদার দেওয়া একটা দৃষ্টান্ত। এ কথা এতে নেই যে আয়াতটা সেদিনই নাযিল হয়েছিল। বর্ণনাটা হুমকির চেহারা দেখিয়ে দেয়: মানুষকে থামিয়ে দেওয়ার মতো জোরালো সতর্কবাণী, অথচ পেছনে কিছুই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "An Old Threat, An Old Answer",
          "bn": "পুরোনো হুমকি, পুরোনো জবাব"
        },
        "p": [
          {
            "en": "The commentators hear older voices in this verse. Al-Qurtubi says the sufficiency meant here is against the harm of the idols, since the mushrikun used to frighten the believers with them, so that Ibrahim (AS) said, in 6:81: and how should I fear what you associate with Him, when you do not fear that you have associated with Allah? Al-Baghawi's 40:5, quoted above, makes the same point for every messenger: each was threatened, and each was sufficed.",
            "bn": "এ আয়াতে তাফসীরকারেরা আরও পুরোনো কিছু কণ্ঠ শুনতে পান। কুরতুবী বলেন, এখানে যে যথেষ্টতার কথা, তা মূর্তির অনিষ্টের বিপরীতে। কারণ মুশরিকরা মুমিনদের মূর্তির ভয় দেখাত। এমনকি ইবরাহীম (আঃ)-কে ৬:৮১ আয়াতে বলতে হয়েছিল: তোমরা যাদের শরিক করো, আমি তাদের ভয় করব কেন, যখন তোমরা আল্লাহর সঙ্গে শরিক করতে ভয় পাও না? বাগাভীর আনা ৪০:৫ আয়াত, যার কথা আগে এসেছে, একই কথা বলে সব রাসূলের বেলায়। প্রত্যেককেই হুমকি দেওয়া হয়েছিল, আর প্রত্যেকের জন্যই আল্লাহ যথেষ্ট হয়েছিলেন।"
          },
          {
            "en": "Ibn Kathir reaches the same scene from 39:38. At its command, qul hasbiya Allah, which he explains as Allah is enough for me, he sets beside it what Hud (AS) told his people in 11:54 to 11:56. They said: all we say is that one of our gods has seized you with evil. He called Allah to witness that he was free of what they associated with Him, told them to plot against him all together and give him no respite, and said: I have put my trust in Allah, my Lord and your Lord.",
            "bn": "ইবন কাসীর একই দৃশ্যে পৌঁছান ৩৯:৩৮ আয়াত থেকে। সেখানে হুকুম আছে, কুল হাসবিয়াল্লাহ, যার ব্যাখ্যা তিনি দেন: আল্লাহই আমার জন্য যথেষ্ট। এর পাশে তিনি রাখেন ১১:৫৪ থেকে ১১:৫৬ আয়াতে হূদ (আঃ) তাঁর কওমকে যা বলেছিলেন। কওম বলেছিল: আমরা তো শুধু এটুকুই বলি, আমাদের কোনো দেবতা তোমার উপর অশুভ কিছু চাপিয়েছে। তিনি আল্লাহকে সাক্ষী রেখে ঘোষণা দিলেন, তারা যাদের শরিক করে তাদের সঙ্গে তাঁর কোনো সম্পর্ক নেই। বললেন, তোমরা সবাই মিলে আমার বিরুদ্ধে চক্রান্ত করো, আমাকে একটুও সময় দিয়ো না। আমি ভরসা করেছি আল্লাহর উপর, যিনি আমার রব, তোমাদেরও রব।"
          }
        ]
      },
      {
        "h": {
          "en": "No Guide, and No Misleader",
          "bn": "পথপ্রদর্শকও নেই, পথভোলানোও নেই"
        },
        "p": [
          {
            "en": "The verse closes: wa man yudlili Allahu fa-ma lahu min had, and whoever Allah leaves astray, for him there is no guide. At-Tabari explains it as whoever Allah forsakes, leading him astray from the road of truth, has no one besides Him to direct him to that road and grant him faith, belief in His Messenger and obedience. The Muyassar says the same in brief. Ibn Kathir ties the clause to the threat itself: it came from ignorance and misguidance, and for this reason, he says, Allah said it.",
            "bn": "আয়াত শেষ হয়: ওয়া মাই ইউদলিলিল্লাহু ফামা লাহূ মিন হাদ, আর আল্লাহ যাকে পথহারা করেন তার জন্য কোনো পথপ্রদর্শক নেই। তাবারীর ব্যাখ্যা: আল্লাহ যাকে সাহায্য থেকে বঞ্চিত করে সত্যের পথ থেকে সরিয়ে দেন, তাঁকে ছাড়া এমন কেউ নেই যে তাকে সেই পথে ফিরিয়ে আনবে, ঈমানের, রাসূলকে সত্য বলে মানার আর আনুগত্যের তাওফীক দেবে। মুয়াসসার সংক্ষেপে একই কথা বলে। ইবন কাসীর এ অংশটা হুমকির সঙ্গেই জুড়ে দেন। হুমকি এসেছিল অজ্ঞতা আর গোমরাহি থেকে, আর তাঁর ভাষায় এ কারণেই আল্লাহ কথাটা বলেছেন।"
          },
          {
            "en": "The same words end 39:23, which al-Qurtubi signals with a single word: taqaddam, it has gone before. Then 39:37 gives the other side: whoever Allah guides, there is no misleader for him; is not Allah Mighty, Owner of retribution? Ibn Kathir explains that whoever relies on Him and turns to Him will never be forsaken, for He is the Almighty who cannot be overcome, and none is more severe in retribution on those who disbelieve, associate partners with Him and resist His Messenger.",
            "bn": "হুবহু এই কথাতেই ৩৯:২৩ আয়াত শেষ হয়েছে, আর কুরতুবী সেদিকে ইশারা করেন একটিমাত্র শব্দে: তাকাদ্দাম, আগে আলোচনা হয়েছে। এরপর ৩৯:৩৭ আয়াত অন্য দিকটা বলে: আল্লাহ যাকে পথ দেখান, তাকে পথভ্রষ্ট করার কেউ নেই। আল্লাহ কি মহাপরাক্রমশালী, প্রতিশোধ গ্রহণকারী নন? ইবন কাসীরের ব্যাখ্যায়, যে তাঁর উপর ভরসা করে আর তাঁর দিকে ফেরে, সে কখনো সহায়হীন হবে না। কারণ তিনি এমন পরাক্রমশালী, যাঁকে কেউ হারাতে পারে না। আর যারা তাঁকে অস্বীকার করে, তাঁর সঙ্গে শরিক করে, তাঁর রাসূলের বিরোধিতা করে, তাদের উপর প্রতিশোধ নেওয়ায় তাঁর চেয়ে কঠোর কেউ নেই।"
          },
          {
            "en": "39:38 then asks the threateners about their own creed. Ibn Kathir notes that they recognised Allah as the Creator of all things yet worshipped others with no power to benefit or harm, and of the gods in its question, which could neither lift His harm nor hold back His mercy, he says: they cannot do any of that at all. Earlier, 39:29 set a man owned by quarrelling partners beside a man who belongs to one; here the servant of the One stands up to the many.",
            "bn": "এরপর ৩৯:৩৮ আয়াত হুমকিদাতাদের তাদের নিজেদের আকীদা নিয়েই প্রশ্ন করে। ইবন কাসীর লক্ষ করেন, তারা আল্লাহকে সবকিছুর স্রষ্টা বলে মানত, তবু এমন সব কিছুর পূজা করত যাদের উপকার বা ক্ষতি করার কোনো ক্ষমতা নেই। আয়াতের প্রশ্নে যে দেবতাদের কথা, তারা আল্লাহর দেওয়া ক্ষতি সরাতে পারে কি না, তাঁর রহমত আটকাতে পারে কি না, সে বিষয়ে তাঁর জবাব: এর কোনোটাই তারা একেবারেই পারে না। আগে ৩৯:২৯ আয়াত ঝগড়াটে কয়েক মালিকের গোলামের পাশে রেখেছিল একজন মালিকের গোলামকে। এখানে সেই এক রবের বান্দাই দাঁড়িয়ে আছেন অনেকের মোকাবেলায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Enough, Even Without the Job",
          "bn": "চাকরি গেলেও তিনি যথেষ্ট"
        },
        "p": [
          {
            "en": "Ibn Kathir, in his Arabic commentary, brings one hadith under this verse, through Ibn Abi Hatim from Fadala ibn 'Ubayd (RA), and notes that at-Tirmidhi and an-Nasa'i narrated it too. It speaks of a life that is enough, not of the verse's occasion. At-Tirmidhi's wording, in his Jami' (no. 2349), reads: Glad tidings to whoever is guided to Islam, his livelihood was sufficient and he was satisfied. At-Tirmidhi grades it hasan sahih; Ibn Kathir gives his verdict as sahih.",
            "bn": "ইবন কাসীর তাঁর আরবি তাফসীরে এ আয়াতের অধীনে একটি হাদীস আনেন, ইবন আবী হাতিমের সূত্রে ফাদালা ইবন উবায়দ (রাঃ) থেকে। তিনি জানান, তিরমিযী ও নাসাঈও হাদীসটি বর্ণনা করেছেন। হাদীসটির বিষয় যথেষ্ট পরিমাণের জীবন, আয়াত নাযিলের উপলক্ষ নয়। তিরমিযীর জামি'তে (নং ২৩৪৯) এর ভাষা: সুসংবাদ তার জন্য, যাকে ইসলামের পথ দেখানো হয়েছে, যার জীবিকা ছিল প্রয়োজন পরিমাণ, আর সে তাতেই সন্তুষ্ট থেকেছে। তিরমিযী একে হাসান সহীহ বলেছেন। ইবন কাসীর তাঁর রায় উল্লেখ করেছেন সহীহ বলে।"
          },
          {
            "en": "Ma'arif al-Qur'an warns against passing over the clause as someone else's story. Whoever is told that unless he commits some forbidden act his superiors will be displeased and may hurt him falls under this verse, it says, even when both sides are Muslims. Its counsel is to resolve to keep from sin for Allah alone and not to care for any officer who demands otherwise. The worst outcome is losing that job, and Allah will arrange other provision; meanwhile a believer keeps looking for suitable work elsewhere.",
            "bn": "মাআরিফুল কুরআন সতর্ক করে, এ অংশটাকে অন্যের গল্প ভেবে পাশ কাটিয়ে যাওয়া ঠিক নয়। কাউকে যদি বলা হয়, অমুক হারাম কাজটা না করলে ওপরওয়ালারা নাখোশ হবেন, এমনকি ক্ষতিও করতে পারেন, তবে সে-ও এ আয়াতের আওতায় পড়ে। দুই পক্ষই মুসলমান হলেও। মাআরিফের পরামর্শ: শুধু আল্লাহর জন্য গুনাহ থেকে বাঁচার সংকল্প করুন, আর আল্লাহর হুকুমের উল্টো দাবি করা কোনো কর্মকর্তার পরোয়া করবেন না। খুব বেশি হলে চাকরিটা যাবে। আল্লাহ রিজিকের অন্য ব্যবস্থা করে দেবেন। আর এর মধ্যে মুমিন নিজেও অন্য কোথাও উপযুক্ত কাজ খুঁজতে থাকে।"
          },
          {
            "en": "Lived, the verse asks for little. When someone works on your fear with a power they claim to hold over you, do not spend the day arguing the threat down. Put the verse's own question to yourself and give its answer: yes. Then say what 39:38 tells the Prophet ﷺ to say, sufficient for me is Allah, and keep doing what is right, content with what is enough.",
            "bn": "জীবনে আনতে গেলে আয়াতটা খুব বেশি কিছু চায় না। কেউ যখন নিজের হাতে কোনো ক্ষমতা আছে দাবি করে আপনাকে ভয় দেখাতে থাকে, তখন সারাদিন হুমকিটা খণ্ডন করার পেছনে খরচ করবেন না। আয়াতের প্রশ্নটাই নিজেকে করুন, আর তার জবাব দিন: হ্যাঁ। তারপর ৩৯:৩৮ আয়াত নবী ﷺ-কে যা বলতে বলেছে তা-ই বলুন, আল্লাহই আমার জন্য যথেষ্ট। আর যা ঠিক তা করে যান, যতটুকু যথেষ্ট ততটুকুতেই সন্তুষ্ট থেকে।"
          }
        ]
      }
    ]
  },
  "39:39": {
    "sections": [
      {
        "h": {
          "en": "Once the Argument Was Done",
          "bn": "যুক্তির পালা শেষ হলে"
        },
        "p": [
          {
            "en": "The verse comes at the end of an exchange. In 39:36 Allah asks whether He is not sufficient for His servant, and adds: they threaten you with those besides Him. Ibn Kathir, in the abridged English, explains that the idolaters tried to frighten the Messenger ﷺ with the idols and gods they called on besides Allah. Then 39:38 has them answer the decisive question: asked who created the heavens and the earth, they say Allah. The Prophet ﷺ is told to ask whether their gods could lift a harm Allah intended, and to say: Allah is enough for me.",
            "bn": "আয়াতটি আসে একটি কথোপকথনের শেষ মাথায়। ৩৯:৩৬ আয়াতে আল্লাহ প্রশ্ন করেন, তিনি কি তাঁর বান্দার জন্য যথেষ্ট নন? সঙ্গে জানান, ওরা তোমাকে তিনি ছাড়া অন্যদের ভয় দেখায়। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, মুশরিকরা আল্লাহকে ছেড়ে যেসব মূর্তি ও দেবতাকে ডাকত, সেগুলোর ভয় দেখিয়ে তারা রাসূল ﷺ-কে দমাতে চেয়েছিল। এরপর ৩৯:৩৮ আয়াতে তাদের নিজের মুখেই জবাব আদায় হয়: আসমান ও জমিন কে সৃষ্টি করেছে? তারা বলে, আল্লাহ। নবী ﷺ-কে বলা হয় জিজ্ঞেস করতে, আল্লাহ কোনো ক্ষতি চাইলে তাদের দেবতারা কি তা সরাতে পারবে? তারপর বলতে: আল্লাহই আমার জন্য যথেষ্ট।"
          },
          {
            "en": "Ibn Kathir's comment there is that they acknowledged Allah as the Creator of all things and still worshipped others who could neither benefit nor harm. After that, nothing is left to prove. Verse 39:39 opens with another qul, say, and it brings no further argument. At-Tabari names who is being addressed: say, O Muhammad, to the idolaters of your people, who took idols and images as gods to worship besides Allah. The verse's last clause, you will come to know, does not finish inside the verse; its object is the whole of 39:40.",
            "bn": "সেখানে ইবন কাসীর মন্তব্য করেন: তারা আল্লাহকে সবকিছুর স্রষ্টা বলে মানত, তবু এমন সত্তার ইবাদত করত যারা উপকারও করতে পারে না, ক্ষতিও না। এরপর প্রমাণ করার আর কিছু বাকি থাকে না। ৩৯:৩৯ আয়াত শুরু হয় আরেকটি কুল দিয়ে, অর্থাৎ বলুন, কিন্তু নতুন কোনো যুক্তি আনে না। কাদের উদ্দেশে বলা, তাবারী তা স্পষ্ট করেন: হে মুহাম্মাদ, আপনার কওমের মুশরিকদের বলুন, যারা আল্লাহকে বাদ দিয়ে মূর্তি আর প্রতিমাকে উপাস্য বানিয়ে পূজা করত। শেষ অংশ, তোমরা জানতে পারবে, আয়াতের ভেতরে শেষ হয় না। কী জানবে, তা পুরোটাই ৩৯:৪০ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Each Party Stands",
          "bn": "কে কোথায় দাঁড়িয়ে"
        },
        "p": [
          {
            "en": "I'malu 'ala makanatikum: work according to your makanah. At-Tabari carries Mujahid's gloss, through Ibn Abi Najih, 'ala nahiyatikum, on your side. His own paraphrase is fuller: work, O people, 'ala tamakkunikum min al-'amal alladhi ta'malun wa manazilikum, according to your capacity for the work you are doing, and according to your stations. Ibn Kathir, in the Arabic, gives a single word, 'ala tariqatikum, on your way. So one reading looks at where a person stands, another at what he is able to do from there, and a third at the path he has taken.",
            "bn": "ই'মালু আলা মাকানাতিকুম: তোমাদের মাকানাহ অনুযায়ী কাজ করো। তাবারী ইবন আবী নাজীহের সূত্রে মুজাহিদের ব্যাখ্যা আনেন: আলা নাহিয়াতিকুম, তোমাদের দিক থেকে। তাঁর নিজের ব্যাখ্যা আরেকটু বিস্তৃত। হে লোকসকল, তোমরা যে কাজ করছ সে কাজে তোমাদের যতটুকু সামর্থ্য আছে, আর তোমরা যে অবস্থানে আছ, সে অনুযায়ী কাজ করো। ইবন কাসীর আরবিতে একটি শব্দেই সারেন: আলা তারীকাতিকুম, তোমাদের পথে। তাহলে এক ব্যাখ্যার চোখ মানুষটি কোথায় দাঁড়িয়ে সেদিকে। আরেকটির চোখ সেখান থেকে সে কী করতে পারে সেদিকে। তৃতীয়টির চোখ সে কোন পথ ধরেছে সেদিকে।"
          },
          {
            "en": "As-Sa'di and the Muyassar read the word as a condition chosen: 'ala halatikum allati raditumuha li-anfusikum, on the state you have accepted for yourselves. As-Sa'di names that state, the worship of a being that deserves no worship at all and has no say in the matter, which echoes the helpless gods of 39:38. Al-Qurtubi comments on the Prophet's side: inni 'amil means on my makanah, that is, 'ala jihati allati tamakkanat 'indi, on my direction that has become firm with me. The glosses differ in emphasis, not in substance.",
            "bn": "সা'দী আর মুয়াসসার শব্দটিকে পড়েন বেছে নেওয়া অবস্থা হিসেবে: আলা হালাতিকুমুল্লাতী রাদীতুমূহা লি-আনফুসিকুম, যে অবস্থা তোমরা নিজেদের জন্য পছন্দ করে নিয়েছ। সা'দী সেই অবস্থার নামও বলেন: এমন সত্তার ইবাদত, যে ইবাদতের কণামাত্র হকদার নয়, আর কোনো বিষয়ে যার কোনো এখতিয়ার নেই। ৩৯:৩৮ আয়াতের অসহায় দেবতাদের কথাই এতে ফিরে আসে। কুরতুবী মন্তব্য করেন নবী ﷺ-এর দিকটি নিয়ে। ইন্নী আমিল মানে আমার মাকানাহর উপর, অর্থাৎ আমার সেই দিক, যা আমার কাছে দৃঢ় হয়ে বসে গেছে। ব্যাখ্যাগুলোর ঝোঁক আলাদা, মূল কথা আলাদা নয়।"
          },
          {
            "en": "There is also a difference of reading. Al-Qurtubi reports that Abu Bakr read the word in the plural, makanat rather than makanah, and says the point has already been discussed under al-An'am, where the same command stands at 6:135. Neither he nor any other commentary read for this verse builds a separate meaning on the plural, and the glosses above serve both readings. Singular or plural, the address does not change: each of you, carry on from the place you have chosen, with whatever power you have there.",
            "bn": "পাঠেও একটা ভিন্নতা আছে। কুরতুবী জানান, আবু বকর শব্দটি বহুবচনে পড়েছেন, মাকানাহর বদলে মাকানাত। তিনি বলেন, বিষয়টি সূরা আন'আমে আগেই আলোচিত হয়েছে, যেখানে ৬:১৩৫ আয়াতে একই আদেশ আছে। বহুবচন পাঠের উপর তিনি বা এ আয়াতের জন্য পড়া অন্য কোনো তাফসীর আলাদা কোনো অর্থ দাঁড় করাননি। উপরের ব্যাখ্যাগুলো দুই পাঠেই খাটে। একবচন হোক বা বহুবচন, সম্বোধন একই থাকে: তোমরা প্রত্যেকে যে জায়গা বেছে নিয়েছ, সেখান থেকে, যতটুকু শক্তি আছে তা নিয়ে, চালিয়ে যাও।"
          }
        ]
      },
      {
        "h": {
          "en": "Permission in Form Only",
          "bn": "শুধু চেহারায় অনুমতি"
        },
        "p": [
          {
            "en": "On its surface the verse is an imperative addressed to people who worship idols: work, carry on. Ibn Kathir closes that door at once: wa hadha tahdidun wa wa'id, and this is a threat and a warning. Al-Qurtubi, who sends the reader back from here to al-An'am, raises the objection there in so many words: how could disbelievers be commanded to stay firm on what they are on? His answer is that it is a threat, like Allah's words in 9:82, let them laugh a little and weep much, and that what follows shows it: you will come to know.",
            "bn": "বাইরে থেকে আয়াতটি মূর্তিপূজকদের প্রতি একটি আদেশ: কাজ করো, চালিয়ে যাও। ইবন কাসীর সঙ্গে সঙ্গে সে ভুল বোঝার দরজা বন্ধ করেন: ওয়া হাযা তাহদীদুন ওয়া ওয়া'ঈদ, এটা হুমকি আর সতর্কবাণী। কুরতুবী এখান থেকে পাঠককে সূরা আন'আমে ফেরত পাঠান। সেখানে তিনি আপত্তিটা সরাসরি তোলেন: কাফিরদের কীভাবে আদেশ দেওয়া যায় যে তারা যেমন আছে তেমনই অটল থাকুক? তাঁর জবাব, এটা হুমকি। যেমন ৯:৮২ আয়াতে আল্লাহ বলেছেন, তারা অল্প হাসুক, আর বেশি কাঁদুক। আর পরের কথাটিই তা প্রমাণ করে: তোমরা জানতে পারবে।"
          },
          {
            "en": "Surah az-Zumar has used this form before. In 39:15 the Prophet ﷺ is told to say fa'budu ma shi'tum min dunih, worship what you will besides Him, and the same verse goes straight on: the losers are those who lose themselves and their families on the Day of Resurrection. There, as here, the permission-shaped words are followed at once by what they lead to. At-Tabari's paraphrase of our verse keeps the same order, since the knowing he describes comes idha ja'akum ba'su llah, when Allah's punishing might reaches you.",
            "bn": "সূরা যুমার এই ভঙ্গি আগেও ব্যবহার করেছে। ৩৯:১৫ আয়াতে নবী ﷺ-কে বলতে বলা হয়: ফা'বুদূ মা শি'তুম মিন দূনিহ, তাঁকে ছাড়া যার ইচ্ছা তার ইবাদত করো। সেই আয়াতেই ঠিক পরে আসে: আসল ক্ষতিগ্রস্ত তারা, যারা কিয়ামতের দিন নিজেদের আর নিজেদের পরিবারকে হারিয়েছে। সেখানেও, এখানেও, অনুমতির মতো শোনানো কথার ঠিক পিছনেই আসে তার পরিণাম। আমাদের আয়াতের ব্যাখ্যায় তাবারীও এই ক্রম ধরে রাখেন। তিনি যে জানার কথা বলেন, তা আসবে ইযা জাআকুম বা'সুল্লাহ, যখন আল্লাহর শাস্তির পাকড়াও তোমাদের উপর এসে পড়বে।"
          }
        ]
      },
      {
        "h": {
          "en": "Working Without Haste",
          "bn": "তাড়াহুড়োহীন কাজ"
        },
        "p": [
          {
            "en": "The Prophet's half of the sentence is two words: inni 'amil, I am working. In at-Tabari's commentary, after Mujahid's gloss, it is filled out like this: I too am working, 'ala tu'adah, with deliberateness, 'ala 'amali man salafa min anbiya'i llahi qabli, on the work of those of Allah's prophets who went before me. Tu'adah is calm and unhurried steadiness, the opposite of acting in a rush. Ibn Kathir supplies 'ala tariqati wa manhaji, on my way and my method, matching the way he gave the other side.",
            "bn": "বাক্যের যে অংশ নবী ﷺ-এর, তা মাত্র দুই শব্দ: ইন্নী আমিল, আমি কাজ করছি। তাবারীর তাফসীরে মুজাহিদের ব্যাখ্যার পরে কথাটা এভাবে খোলা হয়েছে: আমিও কাজ করছি, আলা তুআদাহ, ধীরস্থিরভাবে, আমার আগে আল্লাহর যে নবীরা গত হয়েছেন তাঁদের কাজের ধারায়। তুআদাহ মানে শান্ত, তাড়াহুড়োহীন অবিচলতা। হুড়মুড় করে কিছু করার ঠিক উল্টো। ইবন কাসীর যোগ করেন আলা তারীকাতী ওয়া মানহাজী, আমার পথে আর আমার পদ্ধতিতে। অন্য পক্ষের জন্য তিনি যে পথ শব্দটি দিয়েছিলেন, তার সঙ্গে মিলিয়েই।"
          },
          {
            "en": "As-Sa'di names the content of that work: 'ala ma da'awtukum ilayhi min ikhlasi d-dini lillahi ta'ala wahdah, on what I have called you to, devoting the religion sincerely to Allah alone. The Muyassar says: on what I was commanded, turning to Allah alone in my words and my deeds. This is the surah's own thread. Verse 39:2 commands worship of Allah mukhlisan lahu d-din, making the religion His alone; 39:11 has the Prophet ﷺ say he was commanded exactly that; and 39:14 has him say: Allah alone I worship, making my religion sincerely His.",
            "bn": "সেই কাজটা কী, সা'দী তা বলে দেন: আমি তোমাদের যেদিকে ডেকেছি, অর্থাৎ দ্বীনকে একমাত্র আল্লাহর জন্য খাঁটি করা, তার উপর। মুয়াসসার বলে: আমাকে যা আদেশ করা হয়েছে, কথায় ও কাজে একমাত্র আল্লাহর দিকে মুখ ফেরানো, তার উপর। এটাই সূরাটির নিজস্ব সুতো। ৩৯:২ আয়াতে আদেশ আসে আল্লাহর ইবাদত করার, মুখলিসান লাহুদ দ্বীন, দ্বীনকে কেবল তাঁর জন্য খাঁটি করে। ৩৯:১১ আয়াতে নবী ﷺ বলেন, ঠিক এই আদেশই তাঁকে দেওয়া হয়েছে। আর ৩৯:১৪ আয়াতে তিনি বলেন: আমি শুধু আল্লাহরই ইবাদত করি, আমার দ্বীনকে তাঁর জন্য খাঁটি করে।"
          },
          {
            "en": "Read with those verses, the two halves of 39:39 are not symmetrical. The listeners' footing, in as-Sa'di's words, is a state they accepted for themselves. The Prophet's footing, in as-Sa'di and the Muyassar, is what he called to and what he was commanded, and at-Tabari ties it to the prophets before him. The listeners keep to what they chose; he keeps to what he was given. The surah has already stated his position three times, so two words are enough here.",
            "bn": "ওই আয়াতগুলোর পাশে রেখে পড়লে ৩৯:৩৯ আয়াতের দুই অংশ সমান মাপের থাকে না। সা'দীর ভাষায় শ্রোতাদের অবস্থান এমন এক অবস্থা, যা তারা নিজেরাই নিজেদের জন্য পছন্দ করে নিয়েছে। আর সা'দী ও মুয়াসসারের কাছে নবী ﷺ-এর অবস্থান হলো তিনি যেদিকে ডেকেছেন আর তাঁকে যা আদেশ করা হয়েছে। তাবারী সেটাকে জুড়ে দেন তাঁর আগের নবীদের সঙ্গে। শ্রোতারা আঁকড়ে আছে নিজেদের বেছে নেওয়া জিনিস, আর তিনি আঁকড়ে আছেন যা তাঁকে দেওয়া হয়েছে। তাঁর অবস্থান সূরাটি এর আগেই তিনবার জানিয়ে দিয়েছে, তাই এখানে দুই শব্দই যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sentence Prophets Shared",
          "bn": "নবীদের মুখে একই বাক্য"
        },
        "p": [
          {
            "en": "The wording is not new to the Qur'an. The command to say i'malu 'ala makanatikum, inni 'amil also stands at 6:135, with a different ending, and at 11:121 without the clause about the speaker. At 11:93 Shu'ayb (AS) says it to his own people, and goes on: you will come to know who receives a disgracing punishment, and who is a liar. And the words of 39:40, fa-sawfa ta'lamuna man ya'tihi 'adhabun yukhzihi wa yahillu 'alayhi 'adhabun muqim, appear word for word at 11:39, spoken by Nuh (AS) to the chiefs of his people who mocked him as he built the ship.",
            "bn": "কুরআনে এ ভাষা নতুন নয়। ই'মালু আলা মাকানাতিকুম, ইন্নী আমিল বলার আদেশ ৬:১৩৫ আয়াতেও আছে, শেষটা ভিন্ন। ১১:১২১ আয়াতেও আছে, তবে বক্তার নিজের কথাটুকু ছাড়া। ১১:৯৩ আয়াতে শুআইব (আঃ) নিজের কওমকে এ কথা বলেন, তারপর যোগ করেন: শিগগিরই জানতে পারবে, কার উপর আসে লাঞ্ছনাকর শাস্তি, আর কে মিথ্যাবাদী। আর ৩৯:৪০ আয়াতের শব্দগুলো, ফা-সাওফা তা'লামূনা মাই ইয়া'তীহি আযাবুই ইউখযীহি ওয়া ইয়াহিল্লু আলাইহি আযাবুম মুকীম, হুবহু আছে ১১:৩৯ আয়াতে। সেখানে কথাগুলো বলেন নূহ (আঃ), যখন তিনি নৌকা বানাচ্ছিলেন আর তাঁর কওমের নেতারা পাশ দিয়ে যেতে যেতে ঠাট্টা করছিল।"
          },
          {
            "en": "At-Tabari's gloss sets the Prophet's work on the line of the prophets who came before him, and the Qur'an's own wording shows that same inheritance: Shu'ayb (AS) had said its opening before him, and Nuh (AS) its close. At 6:135, at 11:93 and here, the address begins ya qawmi, O my people. The address is a warning, and still it claims the listeners as kin. He speaks as one of them, telling them where the road they chose leads, and then turning back to his own work.",
            "bn": "তাবারীর ব্যাখ্যা নবী ﷺ-এর কাজকে তাঁর আগের নবীদের ধারায় বসিয়ে দেয়। কুরআনের নিজের শব্দচয়নেও সেই উত্তরাধিকার চোখে পড়ে। তাঁকে যে কথা বলতে বলা হয়েছে, তার শুরুটা তাঁর আগে বলেছিলেন শুআইব (আঃ), আর শেষটা নূহ (আঃ)। ৬:১৩৫, ১১:৯৩ আর এই আয়াতে সম্বোধন শুরু হয় ইয়া কাওমি দিয়ে, হে আমার কওম। কথাটা সতর্কবাণী, তবু তাতে শ্রোতাদের আপনজন বলে দাবি করা হয়েছে। তিনি কথা বলছেন তাদেরই একজন হয়ে। তাদের বেছে নেওয়া পথ কোথায় গিয়ে থামে তা জানিয়ে দিয়ে তিনি ফিরে যান নিজের কাজে।"
          }
        ]
      },
      {
        "h": {
          "en": "Disgrace Now, Then a Lasting One",
          "bn": "আগে লাঞ্ছনা, পরে স্থায়ী আযাব"
        },
        "p": [
          {
            "en": "Fa-sawfa ta'lamun: you will come to know. At-Tabari says what: when Allah's might comes down on you, you will know which of us is in the right and which in falsehood, who is rightly guided and who has gone astray. As-Sa'di puts it as li-mani l-'aqibah, whose the outcome is. Ibn Kathir's Arabic reads: you will come to know ghibba dhalika wa wabalah, what follows from it and its evil end. Verse 39:40 then names the outcome in two parts: 'adhabun yukhzih, a punishment that disgraces him, and 'adhabun muqim, a punishment that stays.",
            "bn": "ফা-সাওফা তা'লামূন: শিগগিরই জানতে পারবে। কী জানবে, তাবারী বলে দেন: আল্লাহর পাকড়াও যখন তোমাদের উপর নেমে আসবে, তখন জানবে আমাদের মধ্যে কে হকের উপর আর কে বাতিলের উপর, কে সঠিক পথে আর কে পথভ্রষ্ট। সা'দী বলেন লিমানিল আকিবাহ, শেষ পরিণাম কার। ইবন কাসীরের আরবি পাঠে আছে: তোমরা জানবে এর পরে কী আসে আর এর মন্দ পরিণতি কী। তারপর ৩৯:৪০ আয়াত পরিণামটির দুটি ভাগের নাম বলে দেয়। আযাবুই ইউখযীহ, এমন শাস্তি যা লাঞ্ছিত করে। আর আযাবুম মুকীম, এমন শাস্তি যা থেকে যায়।"
          },
          {
            "en": "Here the commentators place the two differently. Ibn Kathir, in the abridged English, takes the disgracing punishment as one in this world, and the lasting one as ongoing and eternal, with no escape, coming on the Day of Resurrection. The Muyassar divides it the same way: a punishment that humiliates in the life of this world, and in the Hereafter a lasting one that neither shifts nor ends. At-Tabari, on 39:39, ties the knowing to the coming of Allah's might without dividing it between the two worlds.",
            "bn": "এখানে দুই শাস্তির জায়গা তাফসীরকারেরা ভিন্নভাবে ঠিক করেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ লাঞ্ছনাকর শাস্তিকে ধরে দুনিয়ার শাস্তি হিসেবে। আর স্থায়ী শাস্তি তার মতে চলমান ও চিরস্থায়ী, যা থেকে পালানোর পথ নেই, আর তা আসবে কিয়ামতের দিন। মুয়াসসারও একইভাবে ভাগ করে: দুনিয়ার জীবনে অপমানকর শাস্তি, আর আখিরাতে স্থায়ী শাস্তি, যা সরেও না, শেষও হয় না। তাবারী ৩৯:৩৯ আয়াতের ব্যাখ্যায় জানার মুহূর্তটিকে বাঁধেন আল্লাহর পাকড়াও আসার সঙ্গে, দুই জগতের মধ্যে ভাগ করেন না।"
          },
          {
            "en": "Al-Qurtubi, in the passage at 6:135 that he points back to, notes a grammatical choice in the man, who, that follows you will come to know there; the same construction opens 39:40. It can be read as a relative pronoun, the object of the knowing: you will know the one to whom the punishment comes. Or it can be a question that the verb of knowing does not govern: you will know which of us it comes to. He gives the first and allows the second. Either way the verse never names anyone.",
            "bn": "কুরতুবী ৬:১৩৫ আয়াতের যে আলোচনায় পাঠককে ফেরত পাঠান, সেখানে তোমরা জানবে কথাটির পরের মান, অর্থাৎ কে, শব্দটির ব্যাকরণ নিয়ে দুটি সম্ভাবনার কথা বলেন। ৩৯:৪০ আয়াতও শুরু হয় ঠিক একই গঠনে। শব্দটিকে সম্বন্ধবাচক সর্বনাম ধরা যায়, যা জানার কর্ম: তোমরা জানবে সেই ব্যক্তিকে, যার উপর শাস্তি আসে। আবার প্রশ্নবোধকও ধরা যায়, যার উপর জানার ক্রিয়া কাজ করে না: তোমরা জানবে আমাদের মধ্যে কার উপর আসে। প্রথমটি তিনি সরাসরি বলেন, দ্বিতীয়টিকেও বৈধ বলেন। যেভাবেই পড়া হোক, আয়াত কারও নাম বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Licence Nor Indifference",
          "bn": "ছাড়পত্রও নয়, উদাসীনতাও নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse records what the Prophet ﷺ was told to say to the idolaters of his own people, who had tried to frighten him with their idols. It licenses nothing against any living person or community, and it gives no one the right to decide who among the people around them will receive the disgrace and the lasting punishment of 39:40. The verse itself leaves that unnamed, and 39:41 tells the Prophet ﷺ in the next breath: you are not a guardian over them. Whoever is guided is guided for his own soul.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি জানায় নবী ﷺ-কে তাঁর নিজের কওমের সেই মুশরিকদের কী বলতে বলা হয়েছিল, যারা তাদের মূর্তির ভয় দেখিয়ে তাঁকে দমাতে চেয়েছিল। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। আশপাশের কে ৩৯:৪০ আয়াতের লাঞ্ছনা আর স্থায়ী শাস্তি পাবে, তা ঠিক করার অধিকারও কাউকে দেয় না। আয়াত নিজেই সে নাম অনুচ্চারিত রেখেছে। আর পরের আয়াত, ৩৯:৪১, সঙ্গে সঙ্গে নবী ﷺ-কে বলে: আপনি তাদের জিম্মাদার নন। যে হিদায়াত পায়, সে নিজের জন্যই পায়।"
          },
          {
            "en": "Nor can the verse be stretched the other way, into a shrug that every path is as good as another. Ibn Kathir calls it a threat and a warning, and as-Sa'di describes the listeners' state as the worship of what deserves none. The sentence keeps both truths at once: the Prophet ﷺ does not force, and he does not pretend the two ways end in the same place. No commentary read for this verse attaches a hadith or an occasion of revelation to it, and none speaks of it being abrogated.",
            "bn": "উল্টো দিকেও আয়াতটিকে টেনে নেওয়া যায় না, যেন সব পথই সমান, কাঁধ ঝাঁকিয়ে মেনে নিলেই হলো। ইবন কাসীর একে হুমকি আর সতর্কবাণী বলেন। আর সা'দী শ্রোতাদের অবস্থাকে বর্ণনা করেন এমন সত্তার ইবাদত হিসেবে, যে ইবাদতের হকদার নয়। বাক্যটি দুটি সত্য একসঙ্গে ধরে রাখে। নবী ﷺ জোর খাটান না, আবার দুই পথ একই জায়গায় গিয়ে শেষ হয় এমন ভানও করেন না। এ আয়াতের জন্য পড়া কোনো তাফসীর এর সঙ্গে কোনো হাদীস বা শানে নুযূল জোড়েনি, আর কেউ একে মানসূখ বলেও আলোচনা করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "What Am I Working At",
          "bn": "আমি কোন কাজে আছি"
        },
        "p": [
          {
            "en": "The verse speaks first to a moment many people know: the case has been made clearly, and it has been refused. The pull then is to keep arguing, louder each time. The Prophet ﷺ is given something else, one sentence and a return to work. In at-Tabari's gloss that work goes on with tu'adah, unhurried, in the line of the prophets before him. Steadiness of that kind does not depend on the other side's reaction. It is measured by the command, so it can continue while the outcome is out of sight.",
            "bn": "আয়াতটি প্রথমে এমন এক মুহূর্তের কথা বলে, যা অনেকেরই চেনা। কথাটা স্পষ্ট করে বলা হয়েছে, আর তা প্রত্যাখ্যাত হয়েছে। তখন মন চায় তর্ক চালিয়ে যেতে, প্রতিবার আরও জোরে। নবী ﷺ-কে দেওয়া হয় অন্য কিছু: একটি বাক্য, তারপর কাজে ফিরে যাওয়া। তাবারীর ব্যাখ্যায় সেই কাজ চলে তুআদাহর সঙ্গে, তাড়াহুড়ো ছাড়া, আগের নবীদের ধারায়। এমন অবিচলতা অন্য পক্ষের প্রতিক্রিয়ার উপর নির্ভর করে না। তার মাপকাঠি আল্লাহর আদেশ। তাই পরিণাম চোখের আড়ালে থাকলেও তা চলতে পারে।"
          },
          {
            "en": "And the verse turns on the reader as well. Makanah, in the glosses, is a person's side, his capacity and the state he has accepted for himself. I have one too: the footing I actually stand on in my prayer, my dealings and my speech. The verse says that everyone works from such a place and that everyone will come to know where it led. So before I think about anyone else's makanah, the safer question is my own. What am I working on, and would I be content to have it known?",
            "bn": "আর আয়াতটি পাঠকের দিকেও ফেরে। তাফসীরের ব্যাখ্যায় মাকানাহ মানে মানুষের দিক, তার সামর্থ্য, আর যে অবস্থা সে নিজের জন্য মেনে নিয়েছে। আমারও এমন একটা জায়গা আছে। নামাজে, লেনদেনে আর কথাবার্তায় আমি আসলে যেখানে দাঁড়িয়ে আছি, সেটাই। আয়াত বলে, প্রত্যেকেই এমন এক জায়গা থেকে কাজ করে, আর প্রত্যেকেই একদিন জানবে তা কোথায় নিয়ে গেল। তাই অন্য কারও মাকানাহ নিয়ে ভাবার আগে নিজেরটা নিয়ে প্রশ্ন করাই নিরাপদ। আমি কোন কাজে লেগে আছি? সেটা প্রকাশ পেলে আমি কি খুশি থাকব?"
          }
        ]
      }
    ]
  },
  "39:40": {
    "sections": [
      {
        "h": {
          "en": "The Rest of the Sentence",
          "bn": "বাক্যের বাকি অংশ"
        },
        "p": [
          {
            "en": "Verse 39:39 ends on a promise that still lacks its object: fa-sawfa ta'lamun, so you will come to know. Verse 39:40 supplies it in eight Arabic words: man ya'tihi 'adhabun yukhzihi wa yahillu 'alayhi 'adhabun muqim: to whom a punishment comes that disgraces him, and on whom a lasting punishment descends. The same eight words close the reply of Nuh (AS) to the mocking chiefs at 11:39. How the commentators divide the two punishments between this world and the next is set out under 39:39; here the reading stays with the words.",
            "bn": "৩৯:৩৯ আয়াত শেষ হয় এমন এক প্রতিশ্রুতিতে, যার বিষয়টা তখনো বলা হয়নি: ফাসাওফা তা'লামূন, অচিরেই তোমরা জানতে পারবে। কী জানবে, তা বলে দেয় ৩৯:৪০, আটটি আরবি শব্দে: মান ইয়া'তীহি 'আযাবুন ইউখযীহি ওয়া ইয়াহিল্লু 'আলাইহি 'আযাবুন মুকীম। কার কাছে আসে এমন শাস্তি যা তাকে লাঞ্ছিত করে, আর কার উপর নেমে আসে স্থায়ী শাস্তি। নূহ (আঃ) ঠাট্টাকারী সর্দারদের যে জবাব দিয়েছিলেন, ১১:৩৯ আয়াতে সেই জবাবও শেষ হয় হুবহু এই আটটি শব্দে। দুটি শাস্তিকে তাফসীরকারেরা দুনিয়া আর আখিরাতে কীভাবে ভাগ করেছেন, সে আলোচনা ৩৯:৩৯-এর অধীনে আছে। এখানে আমরা থাকব শব্দগুলোর সঙ্গেই।"
          },
          {
            "en": "Read slowly, the verse falls into two matching halves. The noun 'adhab, punishment, comes twice, and both times without the article: a punishment, not the punishment. Each time it takes its own verb and its own description. The first comes, ya'tihi, and is described by what it does to whoever it reaches: yukhzihi, it disgraces him. The second descends, yahillu 'alayhi, and is described by how long it stays: muqim. Nothing in the first half speaks of duration, and nothing in the second speaks of disgrace. The glosses below keep to that division.",
            "bn": "ধীরে পড়লে আয়াতটি দুটি মেলানো ভাগে ভাগ হয়ে যায়। 'আযাব, অর্থাৎ শাস্তি, শব্দটি এসেছে দুবার, আর দুবারই তার আগে 'আল' নেই: বলা হয়েছে 'এক শাস্তি', 'সেই শাস্তি' নয়। প্রতিবার তার সঙ্গে আছে আলাদা ক্রিয়া, আলাদা পরিচয়। প্রথমটি আসে, ইয়া'তীহি, আর তাকে চেনানো হয়েছে সে যার কাছে পৌঁছায় তার সঙ্গে কী করে তা দিয়ে: ইউখযীহি, তাকে লাঞ্ছিত করে। দ্বিতীয়টি নেমে আসে, ইয়াহিল্লু 'আলাইহি, আর তাকে চেনানো হয়েছে সে কতকাল থাকে তা দিয়ে: মুকীম, স্থায়ী। প্রথম ভাগে সময়ের কোনো কথা নেই, দ্বিতীয় ভাগে নেই লাঞ্ছনার কথা। নিচের ব্যাখ্যাগুলো এই ভাগ মেনেই চলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Once Already in This Surah",
          "bn": "এ সূরাতেই আগে একবার"
        },
        "p": [
          {
            "en": "Az-Zumar has drawn this picture once before, about other people. In 39:25 those before them denied, fa-atahumu l-'adhabu min haythu la yash'urun: and the punishment came to them from where they did not perceive. The verb is the same, ata, to come to. In 39:26 Allah made them taste al-khizy, disgrace, the noun behind yukhzihi, fi l-hayati d-dunya, in the life of this world, and the verse goes on: the punishment of the Hereafter is greater. A disgrace in this world first, then a heavier punishment beyond it: the division most of the commentaries give 39:40 runs in the same order.",
            "bn": "এই ছবি সূরা যুমার আগেও একবার এঁকেছে, অন্য লোকদের নিয়ে। ৩৯:২৫ আয়াতে আছে, তাদের আগের লোকেরাও অস্বীকার করেছিল, ফাআতাহুমুল 'আযাবু মিন হাইসু লা ইয়াশ'উরূন: ফলে এমন দিক থেকে তাদের কাছে শাস্তি এসেছিল, যা তারা টেরও পায়নি। ক্রিয়াটি একই, আতা, কাছে আসা। ৩৯:২৬ আয়াতে আল্লাহ তাদের আল-খিযই, অর্থাৎ লাঞ্ছনার স্বাদ দিয়েছিলেন, ফিল হায়াতিদ দুনইয়া, দুনিয়ার জীবনে। ইউখযীহি এই শব্দেরই ক্রিয়া। আয়াতটি এরপর বলে: আর আখিরাতের শাস্তি আরও বড়। আগে দুনিয়ার লাঞ্ছনা, তারপর তার চেয়ে ভারী শাস্তি। বেশিরভাগ তাফসীর ৩৯:৪০-কে যেভাবে ভাগ করে, তার ক্রমও এই।"
          },
          {
            "en": "Verse 39:26 ends law kanu ya'lamun, if only they knew. Thirteen verses later the Prophet ﷺ is told to say to his own people fa-sawfa ta'lamun, you will come to know. The earlier peoples are spoken about as absent, their story already finished. The listeners of 39:39 are addressed face to face, and their outcome still lies ahead. What the surah first told as a story about others it now turns into a warning to those present, in nearly the same words: a punishment that comes, a disgrace, and something greater or lasting beyond it.",
            "bn": "৩৯:২৬ শেষ হয় লাও কানূ ইয়া'লামূন দিয়ে: হায়, তারা যদি জানত! তেরো আয়াত পরে নবী ﷺ-কে বলা হয় নিজের কওমকে বলতে: ফাসাওফা তা'লামূন, অচিরেই তোমরা জানতে পারবে। আগের জাতিগুলোর কথা এসেছে অনুপস্থিত লোকদের কথা হিসেবে, তাদের কাহিনি শেষ হয়ে গেছে। কিন্তু ৩৯:৩৯-এর শ্রোতাদের সঙ্গে কথা হচ্ছে মুখোমুখি, আর তাদের পরিণতি এখনো সামনে। যা প্রথমে অন্যদের কাহিনি হয়ে এসেছিল, সূরাটি এখন তাকেই সামনে থাকা মানুষদের জন্য সতর্কবাণী বানায়, প্রায় একই শব্দে: যে শাস্তি আসে, লাঞ্ছনা, আর তার পরে আরও বড় বা স্থায়ী কিছু।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Words for Lowering",
          "bn": "নিচু করার দুই শব্দ"
        },
        "p": [
          {
            "en": "Yukhzihi: it disgraces him. At-Tabari restates the clause before glossing it, and his restatement makes clear what does the disgracing: ma atahu min dhalika l-'adhab, whatever of that punishment comes to him. Then he explains the verb with two others, ya'ni yudhilluhu wa yuhinuh: that is, it abases him and humiliates him. Al-Qurtubi gives the same pair in the reverse order, yuhinuhu wa yudhilluh. The Muyassar keeps one of the two, 'adhabun yuhinuh, a punishment that humiliates him, and says where: fi l-hayati d-dunya, in the life of this world.",
            "bn": "ইউখযীহি: তাকে লাঞ্ছিত করে। তাবারী ব্যাখ্যার আগে বাক্যটি নিজের ভাষায় আবার বলেন, আর তাতে পরিষ্কার হয়ে যায় কোন জিনিসটা তাকে লাঞ্ছিত করে: মা আতাহু মিন যালিকাল 'আযাব, সেই শাস্তির যতটুকু তার কাছে আসে। তারপর ক্রিয়াটির ব্যাখ্যা দেন আরও দুটি ক্রিয়া দিয়ে: ইয়া'নী ইউযিল্লুহু ওয়া ইউহীনুহ, অর্থাৎ তাকে হীন করে, অপদস্থ করে। কুরতুবী একই জোড়া আনেন উল্টো ক্রমে: ইউহীনুহু ওয়া ইউযিল্লুহ। মুয়াসসার দুটির একটি রাখে, 'আযাবুন ইউহীনুহ, এমন শাস্তি যা তাকে অপদস্থ করে, আর জায়গাটাও বলে দেয়: ফিল হায়াতিদ দুনইয়া, দুনিয়ার জীবনে।"
          },
          {
            "en": "Dhull and hawan, the nouns behind those two verbs, both name a fall in standing: being made low, and being held of little worth. Neither is a word for pain as such. That suits the people the verse first addressed. In 39:36 they had tried to frighten the Prophet ﷺ with their gods, sure of where strength lay. The first outcome the verse names for whoever it reaches is not injury but lowering, the loss of exactly the standing that such confidence takes for granted.",
            "bn": "ওই দুই ক্রিয়ার মূলে আছে যুল্ল আর হাওয়ান। দুটোই মর্যাদা থেকে পড়ে যাওয়ার নাম: নিচু হয়ে যাওয়া, আর তুচ্ছ বলে গণ্য হওয়া। কোনোটাই সরাসরি ব্যথার শব্দ নয়। আয়াতটি প্রথম যাদের শোনানো হয়েছিল, তাদের সঙ্গে এটা খুব মেলে। ৩৯:৩৬ আয়াতে তারা নবী ﷺ-কে নিজেদের দেবতাদের ভয় দেখাতে চেয়েছিল, যেন শক্তি কোথায় আছে তা তারা ভালোই জানে। যার কাছে এ শাস্তি পৌঁছাবে, তার জন্য আয়াতের বলা প্রথম পরিণতি আঘাত নয়, নিচু হওয়া। এমন আত্মবিশ্বাস যে মর্যাদাকে নিশ্চিত ধরে নেয়, কেড়ে নেওয়া হয় ঠিক সেটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "By Hunger and the Sword",
          "bn": "ক্ষুধা আর তলোয়ার দিয়ে"
        },
        "p": [
          {
            "en": "Ibn Kathir, as-Sa'di and the Muyassar say where the disgrace falls, in this world, and stop there. At-Tabari, on this verse, does not place it at all. Al-Qurtubi alone says what it consists of. After glossing yukhzihi as yuhinuhu wa yudhilluh, he adds: ay fi d-dunya, wa dhalika bi-l-ju'i wa s-sayf, that is, in this world, and that is by hunger and the sword. The two nouns are his and appear in no other commentary read for this verse, so they stand here under his name.",
            "bn": "ইবন কাসীর, সা'দী আর মুয়াসসার বলেন লাঞ্ছনা কোথায় নামে, দুনিয়াতে, তারপর থেমে যান। তাবারী এ আয়াতে জায়গাটাই বলেন না। লাঞ্ছনা কী দিয়ে আসে, তা বলেন শুধু কুরতুবী। ইউখযীহি-র ব্যাখ্যা ইউহীনুহু ওয়া ইউযিল্লুহ দেওয়ার পর তিনি যোগ করেন: আই ফিদ দুনইয়া, ওয়া যালিকা বিল জূ'ই ওয়াস সাইফ, অর্থাৎ দুনিয়াতে, আর তা ক্ষুধা ও তলোয়ার দিয়ে। শব্দ দুটি তাঁর নিজের। এ আয়াতের জন্য পড়া অন্য কোনো তাফসীরে এগুলো নেই, তাই এখানে এ দুটি তাঁর নামেই থাকছে।"
          },
          {
            "en": "He names no battle, no year and no famine, and none of the other commentaries read for this verse supplies any, so none is supplied here. What his two words do show is that the disgrace he means is concrete, not a mood. Hunger reaches a people through want, and the sword through defeat, and both come upon them from outside, as the verb ya'tihi, it comes to him, already says. His gloss names kinds of lowering, without recording who suffered them, or when.",
            "bn": "তিনি কোনো যুদ্ধ, কোনো সাল বা কোনো দুর্ভিক্ষের নাম বলেন না। এ আয়াতের জন্য পড়া অন্য তাফসীরগুলোও কোনো নাম দেয় না, তাই এখানেও কোনো নাম জুড়ে দেওয়া হলো না। তবে তাঁর দুটি শব্দ এটুকু দেখায় যে, তিনি যে লাঞ্ছনার কথা বলছেন তা কেবল মনের অবস্থা নয়, হাতে-কলমে ঘটে যাওয়া কিছু। ক্ষুধা আসে অভাবের পথে, তলোয়ার আসে পরাজয়ের পথে। দুটোই বাইরে থেকে এসে পড়ে, ঠিক যেমন ইয়া'তীহি ক্রিয়াটি বলে: তার কাছে আসে। তাঁর ব্যাখ্যা অপমানের ধরনের নাম দেয়, কিন্তু কারা তা ভোগ করেছিল বা কবে, তা লিখে রাখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Descending, and Never Departing",
          "bn": "নেমে আসে, আর সরে না"
        },
        "p": [
          {
            "en": "The second clause changes its verb: wa yahillu 'alayhi, and it descends on him. At-Tabari and al-Baghawi gloss it with the same plainer word, yanzilu 'alayhi, it comes down on him. As-Sa'di and the Muyassar add where: fi l-ukhra, in the other world, and fi l-akhirah, in the Hereafter. Elsewhere the Qur'an uses this verb with 'ala for divine anger. In 20:81 the Children of Israel are told not to transgress, fa-yahilla 'alaykum ghadabi, lest My anger descend on you, and the verse goes on: whoever My anger descends on has fallen.",
            "bn": "দ্বিতীয় বাক্যাংশে ক্রিয়া বদলে যায়: ওয়া ইয়াহিল্লু 'আলাইহি, আর তার উপর নেমে আসে। তাবারী আর বাগাভী দুজনেই এর ব্যাখ্যায় একই সহজ শব্দ আনেন: ইয়ানযিলু 'আলাইহি, তার উপর অবতীর্ণ হয়। সা'দী আর মুয়াসসার জায়গাটাও বলেন: ফিল উখরা, পরের জগতে, আর ফিল আখিরাহ, আখিরাতে। কুরআনের অন্য জায়গায় 'আলা-সহ এই ক্রিয়া এসেছে আল্লাহর ক্রোধের বেলায়। ২০:৮১ আয়াতে বনী ইসরাঈলকে সীমা ছাড়াতে নিষেধ করা হয়েছে: ফাইয়াহিল্লা 'আলাইকুম গাদাবী, নইলে তোমাদের উপর আমার ক্রোধ নেমে আসবে। আয়াতটি আরও বলে: যার উপর আমার ক্রোধ নেমে আসে, সে তো পড়েই গেল।"
          },
          {
            "en": "Then muqim, lasting, and here the glosses are many and agree. At-Tabari: 'adhabun da'imun la yufariquh, a lasting punishment that does not part from him. Ibn Kathir's Arabic: da'imun mustamirr, la mahida lahu 'anhu, lasting and continuing, with no turning aside from it for him; and he adds, wa dhalika yawma l-qiyamah, and that is on the Day of Resurrection. As-Sa'di and the Muyassar share a pair of verbs: la yahulu 'anhu wa la yazul, it does not shift away from him and does not cease. Al-Baghawi has the single word da'im.",
            "bn": "এরপর মুকীম, স্থায়ী। এখানে ব্যাখ্যা অনেক, আর সবগুলো একমত। তাবারী: 'আযাবুন দাইমুন লা ইউফারিকুহ, এমন স্থায়ী শাস্তি যা তার থেকে আলাদা হয় না। ইবন কাসীরের আরবি তাফসীর: দাইমুন মুসতামির, লা মাহীদা লাহু 'আনহু, স্থায়ী, চলতেই থাকে, তা থেকে সরে যাওয়ার কোনো পথ তার নেই। তিনি যোগ করেন: ওয়া যালিকা ইয়াওমাল কিয়ামাহ, আর তা কিয়ামতের দিন। সা'দী আর মুয়াসসার একই জোড়া ক্রিয়া আনেন: লা ইয়াহূলু 'আনহু ওয়া লা ইয়াযূল, তার থেকে সরে না, ফুরিয়েও যায় না। বাগাভী বলেন শুধু একটি শব্দ: দাইম।"
          },
          {
            "en": "The glosses look at the word from two sides. At-Tabari, as-Sa'di and the Muyassar describe the punishment: it does not leave him, shift or end. Ibn Kathir describes the person: he has no way of turning aside from it, which the abridged English renders as with no escape. Between them the way out is closed from both directions. The verse's own shape agrees. The first punishment comes and does its work of lowering, and nothing is said of its staying. The second settles, and its one word is about time.",
            "bn": "ব্যাখ্যাগুলো শব্দটিকে দুই দিক থেকে দেখে। তাবারী, সা'দী আর মুয়াসসার বলেন শাস্তির কথা: তা তাকে ছাড়ে না, সরে না, শেষ হয় না। ইবন কাসীর বলেন মানুষটির কথা: তা থেকে সরে যাওয়ার কোনো পথ তার নেই। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণে কথাটা এসেছে 'পালানোর কোনো উপায় নেই' হিসেবে। দুই দিক থেকেই তাই বেরোনোর পথ বন্ধ। আয়াতের নিজের গঠনও তা-ই বলে। প্রথম শাস্তি আসে, নিচু করার কাজটা করে, আর তার থেকে যাওয়ার কোনো কথা বলা হয় না। দ্বিতীয়টি এসে বসে যায়, আর তাকে দেওয়া একটিমাত্র শব্দই সময় নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Both Roots, in the Garden",
          "bn": "জান্নাতেও সেই দুই ধাতু"
        },
        "p": [
          {
            "en": "The two key words of the second clause meet again elsewhere in the Qur'an, on the other side. In 35:35 the people of the Garden say: al-ladhi ahallana dara l-muqamati min fadlih, who has settled us in the home of lasting stay, out of His bounty. Ahallana comes from the root of yahillu, and al-muqamah from the root of muqim. In 9:21 believers are given good news of gardens, lahum fiha na'imun muqim, in which there is lasting bliss for them: the same word, attached to bliss instead of punishment.",
            "bn": "দ্বিতীয় বাক্যাংশের মূল দুটি শব্দ কুরআনের অন্য জায়গায় আবার দেখা দেয়, তবে উল্টো দিকে। ৩৫:৩৫ আয়াতে জান্নাতবাসীরা বলেন: আল্লাযী আহাল্লানা দারাল মুকামাতি মিন ফাদলিহ, যিনি নিজ অনুগ্রহে আমাদের স্থায়ী আবাসে এনে নামিয়েছেন। আহাল্লানা এসেছে ইয়াহিল্লু-র ধাতু থেকে, আর আল-মুকামাহ এসেছে মুকীম-এর ধাতু থেকে। ৯:২১ আয়াতে মুমিনদের এমন জান্নাতের সুসংবাদ দেওয়া হয়েছে, লাহুম ফীহা না'ঈমুন মুকীম, যেখানে তাদের জন্য আছে স্থায়ী সুখ। শব্দটি একই, শুধু তা শাস্তির বদলে জুড়েছে সুখের সঙ্গে।"
          },
          {
            "en": "No commentary read for this verse draws this connection, so it is offered as the Qur'an's own wording and nothing more. Still, it sharpens what muqim means. Lasting is not a punishment in itself; the Garden is described with the same word. What makes the end of 39:40 so heavy is the thing that lasts. The same permanence is the joy of one dwelling and the weight of the other. And the people of the Garden credit their settling there to Him: min fadlih, out of His bounty.",
            "bn": "এ আয়াতের জন্য পড়া কোনো তাফসীর এই যোগসূত্র টানেনি। তাই এটুকু কেবল কুরআনের নিজের শব্দ হিসেবেই রাখা হলো, এর বেশি কিছু নয়। তবু এতে মুকীম শব্দের অর্থ আরও স্পষ্ট হয়। স্থায়িত্ব নিজে কোনো শাস্তি নয়, জান্নাতের বর্ণনাতেও একই শব্দ। ৩৯:৪০-এর শেষটা এত ভারী, কারণ সেখানে যা স্থায়ী তা শাস্তি। একই স্থায়িত্ব একটি ঠিকানার আনন্দ, আরেকটির বোঝা। আর জান্নাতবাসীরা সেখানে থাকতে পারাকে তাঁরই দান বলে মানেন: মিন ফাদলিহ, তাঁর অনুগ্রহে।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing, Yet Held Back",
          "bn": "জেনেও আটকে থাকা"
        },
        "p": [
          {
            "en": "As-Sa'di closes his comment with a sentence about the listeners: wa hadha tahdidun 'azimun lahum, this is a great threat to them, wa hum ya'lamuna annahum al-mustahiqquna li-l-'adhabi l-muqim, and they know that they are the ones who deserve the lasting punishment, wa lakinna z-zulma wa l-'inada hala baynahum wa bayna l-iman, but wrongdoing and obstinacy stood between them and faith. The Muyassar, reading 39:39 and 39:40 as one passage, describes the addressees in the same terms: li-qawmika l-mu'anidin, to your obstinate people.",
            "bn": "সা'দী তাঁর ব্যাখ্যা শেষ করেন শ্রোতাদের নিয়ে একটি বাক্যে: ওয়া হাযা তাহদীদুন 'আযীমুন লাহুম, এটি তাদের জন্য কঠিন হুঁশিয়ারি; ওয়া হুম ইয়া'লামূনা আন্নাহুমুল মুসতাহিক্কূনা লিল 'আযাবিল মুকীম, আর তারা জানে যে স্থায়ী শাস্তির উপযুক্ত তারাই; ওয়া লাকিন্নায যুলমা ওয়াল 'ইনাদা হালা বাইনাহুম ওয়া বাইনাল ঈমান, কিন্তু যুলুম আর জেদ তাদের ও ঈমানের মাঝখানে আড়াল হয়ে দাঁড়িয়েছে। মুয়াসসার ৩৯:৩৯ আর ৩৯:৪০-কে একটি অংশ হিসেবে পড়ে, আর শ্রোতাদের পরিচয়ও দেয় একই সুরে: লিকাওমিকাল মু'আনিদীন, তোমার জেদি কওমকে।"
          },
          {
            "en": "Set beside the verse, as-Sa'di's sentence is pointed. Verse 39:39 promises that they will come to know; as-Sa'di says they already know that they deserve what it names. What is missing in his account is not information. It is yielding to what is known, and two things block it: zulm, wrongdoing, and 'inad, stubborn refusal. That is why the verse is a threat and not a further proof. Argument can meet ignorance. Against refusal that knows what it refuses, the verse sets the outcome itself, and an outcome needs no debate.",
            "bn": "আয়াতের পাশে রাখলে সা'দীর কথাটা তীক্ষ্ণ হয়ে ওঠে। ৩৯:৩৯ আয়াত বলে, তারা জানতে পারবে। আর সা'দী বলেন, আয়াত যার কথা বলছে, তার উপযুক্ত যে তারাই, তা তারা আগে থেকেই জানে। তাঁর কথায় ঘাটতিটা তথ্যের নয়, যা জানা আছে তা মেনে নেওয়ার। সেই মেনে নেওয়ায় বাধা দুটি জিনিস: যুলুম, অর্থাৎ অন্যায়, আর 'ইনাদ, অর্থাৎ গোঁ ধরে অস্বীকার। এ কারণেই আয়াতটি হুঁশিয়ারি, নতুন কোনো প্রমাণ নয়। অজ্ঞতার জবাব যুক্তি দিয়ে দেওয়া যায়। কিন্তু যে অস্বীকার জেনেশুনেই অস্বীকার করে, তার সামনে আয়াতটি রাখে পরিণতিকেই, আর পরিণতির জন্য তর্কের দরকার হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name Left Unwritten",
          "bn": "যে নাম লেখা হয়নি"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse names no one. Its man, whoever, is never filled in inside the verse, and none of the commentaries read for it puts a person's name there. It records what the Prophet ﷺ was told to say to the idolaters of his own people, and it describes what the text describes. It licenses nothing against any living person or community. It gives no reader the right to point at any person, group or event of today and say: this is that disgrace, or that is who the lasting punishment will descend on.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কারও নাম নেয় না। এর 'মান', অর্থাৎ 'যে', আয়াতের ভেতরে কোথাও পূরণ করা হয়নি, আর এ আয়াতের জন্য পড়া কোনো তাফসীরও সেখানে কোনো মানুষের নাম বসায়নি। নবী ﷺ-কে তাঁর নিজের কওমের মুশরিকদের যা বলতে বলা হয়েছিল, আয়াতটি তা-ই জানায়, আর পাঠ্য যতটুকু বর্ণনা করে, ততটুকুই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের কোনো মানুষ, দল বা ঘটনার দিকে আঙুল তুলে কোনো পাঠক বলতে পারে না: এই সেই লাঞ্ছনা, কিংবা ওর উপরই নামবে স্থায়ী শাস্তি।"
          },
          {
            "en": "The next verse makes the same point from the other side. In 39:41 the Prophet ﷺ is told that the Book was sent down to him li-n-nas, for the people, in truth, and that he is not a wakil over them, not their guardian. If the Messenger ﷺ is not made guardian over where people end, no reader is made judge of it. None of the commentaries read for 39:40 attaches a hadith to it, and none reports an occasion of revelation for it or speaks of its abrogation.",
            "bn": "পরের আয়াত একই কথা বলে অন্য দিক থেকে। ৩৯:৪১ আয়াতে নবী ﷺ-কে বলা হয়েছে, কিতাবটি তাঁর উপর নাযিল হয়েছে লিন নাস, মানুষের জন্য, সত্যসহ, আর তিনি তাদের উপর ওয়াকীল নন, অর্থাৎ তাদের দায়িত্ব তাঁর হাতে দেওয়া হয়নি। মানুষ শেষে কোথায় গিয়ে পৌঁছাবে, তার দায়িত্ব যখন রসূল ﷺ-কেই দেওয়া হয়নি, তখন কোনো পাঠককেও তার বিচারক বানানো হয়নি। ৩৯:৪০-এর জন্য পড়া কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি। কোনোটিতে এর নাযিলের প্রেক্ষাপটের কথা নেই, মানসূখ হওয়ার কথাও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Refuge Asked Ahead of Time",
          "bn": "আগেভাগেই আশ্রয় চাওয়া"
        },
        "p": [
          {
            "en": "The abridged English of Ibn Kathir closes its comment on this verse with a sentence of its own: We seek refuge with Allah from that. The warning ends in a request, and the Qur'an teaches the same request in its own words. In 3:192 the believers pray: Our Lord, whoever You admit to the Fire, faqad akhzaytah, You have disgraced him, from the root of yukhzihi. Two verses later, in 3:194, they ask: wa la tukhzina yawma l-qiyamah, and do not disgrace us on the Day of Resurrection. Ibrahim (AS) asks the same for himself in 26:87.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এ আয়াতের আলোচনা শেষ করে নিজের একটি বাক্যে: আমরা এ থেকে আল্লাহর আশ্রয় চাই। সতর্কবাণী এভাবে শেষ হয় এক প্রার্থনায়, আর সেই প্রার্থনা কুরআন নিজের ভাষাতেই শেখায়। ৩:১৯২ আয়াতে মুমিনদের দোয়া: হে আমাদের রব, যাকে তুমি আগুনে প্রবেশ করাবে, ফাকাদ আখযাইতাহ, তাকে তো তুমি লাঞ্ছিত করলে। শব্দটি ইউখযীহি-র ধাতু থেকেই। দুই আয়াত পরে, ৩:১৯৪ আয়াতে, তারা চায়: ওয়া লা তুখযিনা ইয়াওমাল কিয়ামাহ, কিয়ামতের দিন আমাদের লাঞ্ছিত করো না। ইবরাহীম (আঃ) ২৬:৮৭ আয়াতে নিজের জন্য একই কথা চেয়েছেন।"
          },
          {
            "en": "The Prophet ﷺ made such a request a habit. Sahih al-Bukhari (1377) records from Abu Hurayra that Allah's Messenger ﷺ used to invoke Allah: \"O Allah! I seek refuge with you from the punishment in the grave and from the punishment in the Hell fire and from the afflictions of life and death, and the afflictions of Al-Masih Ad-Dajjal.\" The narration is general, and no commentary read for this verse ties it here. But it shows the stance the verse asks of its hearer: not curiosity about who will be disgraced, but asking, for oneself first, to be kept from what it names.",
            "bn": "নবী ﷺ নিজেও এমন আশ্রয় চাওয়াকে অভ্যাসে পরিণত করেছিলেন। সহীহ বুখারীতে (১৩৭৭) আবু হুরায়রা (রাঃ) বর্ণনা করেন, রসূলুল্লাহ ﷺ দোয়া করতেন: 'হে আল্লাহ, আমি তোমার কাছে আশ্রয় চাই কবরের শাস্তি থেকে, জাহান্নামের শাস্তি থেকে, জীবন ও মৃত্যুর ফিতনা থেকে, আর মাসীহ দাজ্জালের ফিতনা থেকে।' (আমাদের অনুবাদ) বর্ণনাটি সাধারণ, এ আয়াতের জন্য পড়া কোনো তাফসীর একে এখানে যুক্ত করেনি। তবু আয়াতটি শ্রোতার কাছে যে মনোভাব চায়, এতে তা দেখা যায়। কে লাঞ্ছিত হবে, সে নিয়ে কৌতূহল নয়। বরং আগে নিজের জন্যই চাওয়া, আয়াতটি যা থেকে সাবধান করে তা থেকে যেন রক্ষা পাই।"
          }
        ]
      }
    ]
  },
  "39:42": {
    "sections": [
      {
        "h": {
          "en": "From the Book to the Bed",
          "bn": "কিতাব থেকে বিছানা পর্যন্ত"
        },
        "p": [
          {
            "en": "The preceding verse closes an address to the Prophet ﷺ: We sent down the Book to you for the people in truth; whoever is guided is guided for himself, whoever strays strays against himself, and you are not their guardian (39:41). Then the speech turns to Allah Himself: Allahu yatawaffa l-anfus, Allah takes the souls, with the name placed ahead of the verb. The next verse, 39:43, asks whether people have taken intercessors besides Him. The sleeper lies between the two.",
            "bn": "আগের আয়াতে নবী ﷺ-কে সম্বোধন শেষ হয়েছে এভাবে: মানুষের জন্য সত্যসহ তোমার প্রতি কিতাব নাযিল করেছি। যে হিদায়াত পায় সে নিজের জন্যই পায়, যে পথ হারায় সে নিজের ক্ষতি করেই হারায়, আর তুমি তাদের জিম্মাদার নও (৩৯:৪১)। এরপর কথা ঘুরে যায় স্বয়ং আল্লাহর দিকে: আল্লাহু ইয়াতাওয়াফফাল আনফুস, আল্লাহ প্রাণ নিয়ে নেন। আরবিতে ক্রিয়ার আগেই এসেছে আল্লাহর নাম। পরের আয়াত ৩৯:৪৩ প্রশ্ন তোলে, তারা কি তাঁকে ছাড়া সুপারিশকারী বানিয়ে নিয়েছে? এ দুইয়ের মাঝখানে শুয়ে আছে এক ঘুমন্ত মানুষ।"
          },
          {
            "en": "At-Tabari reads the verse as an argument. Among the proofs that divinity belongs purely to Allah, the One, the Subduer, he says, is that He causes death and gives life and does what He wills, and nothing else can do so; Allah gave this news to alert people to the greatness of His power. As-Sa'di frames it as sole disposal: Allah alone disposes of His servants, waking and sleeping, living and dead.",
            "bn": "তাবারী আয়াতটিকে পড়েন একটি দলিল হিসেবে। তাঁর কথায়, উলূহিয়্যাত যে একমাত্র পরাক্রান্ত এক আল্লাহর, আর কারও নয়, তার একটি প্রমাণ হলো তিনি মৃত্যু দেন, জীবন দেন, যা চান তা-ই করেন। এ কাজ আর কারও সাধ্যে নেই। আল্লাহ এ খবর দিয়েছেন মানুষকে তাঁর বিশাল কুদরতের দিকে সজাগ করতে। সা'দী একে দেখেন একক কর্তৃত্বের কথা হিসেবে: বান্দার জাগরণ ও ঘুম, জীবন ও মৃত্যু, সব অবস্থায় আল্লাহই একমাত্র নিয়ন্ত্রক।"
          }
        ]
      },
      {
        "h": {
          "en": "One Verb for Two Takings",
          "bn": "এক ক্রিয়ায় দুই রকম নেওয়া"
        },
        "p": [
          {
            "en": "The verb is yatawaffa, from the root w-f-y. Ma'arif al-Qur'an gives its literal sense as to receive, to take back, to exact, and says it is used here in a broad sense that covers both cases. Ibn Kathir names the two at once: Allah takes the souls in the greater taking, al-wafat al-kubra, through the guardian angels He sends to seize them from the bodies, and in the lesser taking, al-wafat as-sughra, at sleep. Al-Muyassar and as-Sa'di use the same pair, calling sleep al-mawta as-sughra, the lesser death.",
            "bn": "ক্রিয়াটি ইয়াতাওয়াফফা, ধাতু ও-ফ-ই। মাআরিফুল কুরআন এর আক্ষরিক অর্থ বলে গ্রহণ করা, ফিরিয়ে নেওয়া, পুরোপুরি আদায় করে নেওয়া। তাদের মতে এখানে শব্দটি ব্যাপক অর্থে এসেছে, দুটো অবস্থাই এর আওতায় পড়ে। ইবন কাসীর দুই রকম নেওয়ার নাম একসঙ্গে বলে দেন। একটি বড় ওফাত, আল-ওফাতুল কুবরা: আল্লাহ পাহারাদার ফেরেশতা পাঠান, তারা দেহ থেকে প্রাণ বের করে নেয়। অন্যটি ছোট ওফাত, আল-ওফাতুস সুগরা, যা ঘটে ঘুমের সময়। মুয়াসসার ও সা'দীও একই জোড়া ব্যবহার করেন, ঘুমকে বলেন আল-মাওতাতুস সুগরা, ছোট মৃত্যু।"
          },
          {
            "en": "Ibn Kathir then sets this verse beside 6:60 and 6:61: it is He who takes you by night and knows what you earned by day, then raises you in it so that a named term may be fulfilled; and later, when death comes to any of you, Our messengers take him. There, he says, the two takings come lesser then greater; here they come greater then lesser. The two passages also share the phrase ajal musamma, a named term, which closes the sleeper's half of our verse.",
            "bn": "এরপর ইবন কাসীর এ আয়াতকে পাশাপাশি রাখেন ৬:৬০ ও ৬:৬১ আয়াতের সঙ্গে। সেখানে আল্লাহ বলছেন, তিনিই রাতে তোমাদের প্রাণ নিয়ে নেন, দিনে তোমরা যা করো তা জানেন, তারপর দিনে তোমাদের আবার জাগিয়ে তোলেন, যাতে নির্ধারিত মেয়াদ পূর্ণ হয়। আর যখন তোমাদের কারও মৃত্যু আসে, আমার প্রেরিত ফেরেশতারা তার প্রাণ নিয়ে নেয়। ইবন কাসীর বলেন, সেখানে আগে ছোট ওফাত, পরে বড়টি। এখানে আগে বড়, পরে ছোট। দুই জায়গাতেই আছে আজালুম মুসাম্মা, নির্ধারিত মেয়াদ। আমাদের আয়াতে ঘুমন্তের অংশটি শেষ হয় এ শব্দেই।"
          }
        ]
      },
      {
        "h": {
          "en": "What a Night's Sleep Removes",
          "bn": "ঘুম যা কেড়ে নেয়"
        },
        "p": [
          {
            "en": "On the second clause, and those that have not died, in their sleep, al-Qurtubi says plainly that it has been differed over. One view, which he gives from Ibn 'Isa, is that Allah grips the sleeping soul from acting while its spirit stays in its body, then releases it to act until the time of its death. Al-Farra' reads the clause as: and He takes, when its term ends, the one that did not die in its sleep. He allows a second sense as well, that its taking is its sleep.",
            "bn": "দ্বিতীয় অংশ, আর যারা মরেনি তাদের ঘুমের মধ্যে, এ নিয়ে কুরতুবী সোজাসুজি বলেন, এখানে মতভেদ আছে। একটি মত তিনি আনেন ইবন ঈসা থেকে। আল্লাহ ঘুমন্ত প্রাণকে কাজকর্ম থেকে আটকে রাখেন, অথচ তার রূহ দেহেই থেকে যায়। পরে মৃত্যুর সময় পর্যন্ত আবার তাকে কাজ করতে ছেড়ে দেন। ফাররা বাক্যটি পড়েন এভাবে: যে প্রাণ ঘুমের মধ্যে মরেনি, তার মেয়াদ ফুরালে তিনি তাকেও নিয়ে নেন। তিনি আরেকটি অর্থের সম্ভাবনাও রাখেন: সে প্রাণের নেওয়াটাই হলো তার ঘুম।"
          },
          {
            "en": "At-Tabari keeps to the plain reading and weighs no options. Allah takes, he says, the soul that has not died, in its sleep, just as He takes the dying soul at its death. He supports it with Ibn Zayd's words through his own chain: fa-n-nawmu wafat, so sleep is a taking. Al-Qurtubi gives Ibn Zayd's fuller line, sleep is a taking and death is a taking. Al-Baghawi glosses the souls of the verse simply as al-arwah, the spirits, and its dying as the dying of their bodies.",
            "bn": "তাবারী সরল পাঠেই থাকেন, বিকল্প মত মেপে দেখেন না। তিনি বলেন, যে প্রাণ মরেনি, আল্লাহ ঘুমের মধ্যে তাকে নিয়ে নেন, যেমন মৃত্যুর সময় নেন মৃতের প্রাণ। নিজের সনদে তিনি ইবন যায়দের কথা আনেন: ফান-নাওমু ওফাত, অর্থাৎ ঘুমও এক রকম নিয়ে নেওয়া। কুরতুবী ইবন যায়দের পুরো বাক্যটি দেন: ঘুম এক ওফাত, মৃত্যুও এক ওফাত। বাগাভী আয়াতের আনফুস শব্দের সোজা ব্যাখ্যা দেন আরওয়াহ, অর্থাৎ রূহসমূহ। আর মৃত্যু বলতে বোঝান তাদের দেহের মৃত্যু।"
          },
          {
            "en": "Al-Qurtubi also records Abu Nasr al-Qushayri, who explains each taking by what it does. In sleep Allah overwhelms the soul with what holds it back from acting, as though it were seized, removing sensation and creating heedlessness in the seat of perception. At death He creates death, removes sensation entirely, and holds the soul until the Day of Resurrection. Ma'arif al-Qur'an, citing Tafsir Mazhari, puts it close to this: death cuts the soul's link with the body outwardly and inwardly, sleep only outwardly, so the sleeper still breathes.",
            "bn": "কুরতুবী আবু নাসর কুশাইরীর ব্যাখ্যাও আনেন। তিনি প্রতিটি নেওয়াকে বুঝিয়েছেন তার কাজ দিয়ে। ঘুমে আল্লাহ প্রাণকে এমন কিছু দিয়ে ঢেকে দেন, যা তাকে কাজ থেকে আটকে রাখে, যেন তাকে ধরে নেওয়া হয়েছে। অনুভূতি তুলে নেন, আর উপলব্ধির জায়গায় সৃষ্টি করেন অচেতনতা। মৃত্যুতে তিনি মৃত্যু সৃষ্টি করেন, অনুভূতি পুরোপুরি তুলে নেন, আর কিয়ামত পর্যন্ত প্রাণকে আটকে রাখেন। মাআরিফুল কুরআন তাফসীরে মাযহারীর বরাতে কাছাকাছি কথা বলে। মৃত্যুতে দেহের সঙ্গে রূহের সম্পর্ক বাইরে-ভেতরে দুদিকেই ছিন্ন হয়। ঘুমে ছিন্ন হয় শুধু বাইরের দিকে, তাই ঘুমন্ত মানুষ শ্বাস নিতে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nafs and Ruh, One or Two",
          "bn": "নফস আর রূহ: এক, না দুই"
        },
        "p": [
          {
            "en": "The verse says al-anfus, the souls, and that has raised a question the commentators answer differently: are nafs and ruh one thing or two? Al-Qurtubi relays from Ibn Abbas (RA): in the son of Adam there is a nafs and a ruh, with something like a sunbeam between them. The nafs is that by which he reasons and discerns; the ruh is that by which he breathes and moves. When the servant sleeps, Allah takes his nafs and does not take his ruh. Al-Qurtubi adds that this is also the view of Ibn al-Anbari and az-Zajjaj.",
            "bn": "আয়াতে শব্দটি আল-আনফুস, প্রাণসমূহ। এখান থেকে একটি প্রশ্ন উঠেছে, যার উত্তর তাফসীরকারেরা ভিন্ন ভিন্নভাবে দেন: নফস আর রূহ কি একই জিনিস, নাকি দুটি আলাদা জিনিস? কুরতুবী ইবন আব্বাস (রাঃ)-এর কথা বর্ণনা করেন। আদম সন্তানের মধ্যে আছে একটি নফস আর একটি রূহ, দুয়ের মাঝে সূর্যের কিরণের মতো কিছু একটা। নফস দিয়ে মানুষ বোঝে ও পার্থক্য করে। রূহ দিয়ে সে শ্বাস নেয় ও নড়াচড়া করে। বান্দা যখন ঘুমায়, আল্লাহ তার নফস নিয়ে নেন, রূহ নেন না। কুরতুবী জানান, ইবনুল আনবারী ও যাজ্জাজেরও এই মত।"
          },
          {
            "en": "Al-Baghawi gives the same division in his own words. Every person has two souls: the soul of life, which leaves him at death, and the soul of discernment, which leaves him when he sleeps, while he goes on breathing. He also reports from Ali (RA) that the ruh goes out at sleep while its ray stays in the body, and by that ray the sleeper sees dreams; on waking it returns faster than a glance. Ma'arif al-Qur'an relays the same saying of Ali.",
            "bn": "বাগাভী নিজের ভাষায় একই ভাগ করেন। প্রত্যেক মানুষের দুটি নফস। একটি জীবনের নফস, মৃত্যুর সময় যা তাকে ছেড়ে যায়। অন্যটি বোধ ও পার্থক্যের নফস, ঘুমালে যা তাকে ছেড়ে যায়, অথচ সে শ্বাস নিতে থাকে। তিনি আলী (রাঃ) থেকেও বর্ণনা করেন: ঘুমের সময় রূহ বের হয়ে যায়, কিন্তু তার কিরণ দেহে থেকে যায়। সেই কিরণের মাধ্যমেই ঘুমন্ত মানুষ স্বপ্ন দেখে। জেগে উঠলে রূহ চোখের পলকের চেয়েও দ্রুত ফিরে আসে। মাআরিফুল কুরআনও আলীর এই কথা উদ্ধৃত করেছে।"
          },
          {
            "en": "Al-Qushayri found the two-soul reading strained. The verse, he argued, speaks of the soul taken in either state as one thing: He keeps the one on which He decreed death and sends back the other. Al-Qurtubi then gives his own judgement, marked as his: the more evident view is that they are one thing, and the sound reports point that way. Both positions are set down here as their holders hold them. On what the soul finally is, al-Qurtubi ends with 17:85: say, the ruh is of my Lord's command, meaning none knows its reality but Allah.",
            "bn": "কুশাইরীর কাছে দুই নফসের এই ব্যাখ্যা দূরবর্তী মনে হয়েছে। তাঁর যুক্তি, দুই অবস্থায় যে প্রাণ নেওয়া হয়, আয়াত তাকে একটিই জিনিস হিসেবে বলছে: যার উপর মৃত্যুর ফয়সালা হয়েছে তাকে রেখে দেন, অন্যটিকে ফেরত পাঠান। এরপর কুরতুবী নিজের মত জানান, স্পষ্টভাবে নিজের বলেই: অধিক প্রকাশ্য মত হলো দুটো একই জিনিস, আর সহীহ বর্ণনাগুলো সেদিকেই ইঙ্গিত করে। দুটো মতই এখানে রাখা হলো, যিনি যেভাবে বলেছেন সেভাবে। রূহ আসলে কী, সে প্রশ্নে কুরতুবী থামেন ১৭:৮৫ আয়াতে: বলো, রূহ আমার রবের আদেশঘটিত বিষয়। অর্থাৎ এর প্রকৃত রূপ আল্লাহ ছাড়া কেউ জানে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Gaze That Follows",
          "bn": "যে দৃষ্টি পিছু নেয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi's evidence is a set of narrations in which the two words trade places; none is about this verse, and he gathers them to show usage. In Sahih Muslim (920), Umm Salamah (RA) reports that the Messenger of Allah ﷺ came in to Abu Salamah, whose eyes had stayed open, closed them, and said: \"When the ruh is taken, the sight follows it.\" In Muslim (921), from Abu Hurayrah (RA), he asked whether they had not seen that a person's gaze stays fixed when he dies, and said: \"That is when his sight follows his nafs.\"",
            "bn": "কুরতুবীর প্রমাণ কয়েকটি বর্ণনা, যেখানে দুটি শব্দ একটির জায়গায় অন্যটি এসেছে। এর কোনোটিই এ আয়াত প্রসঙ্গে নয়। শব্দ দুটির ব্যবহার দেখাতেই তিনি এগুলো একত্র করেছেন। সহীহ মুসলিমে (৯২০) উম্মে সালামা (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ আবু সালামার কাছে এলেন। তাঁর চোখ খোলা থেকে গিয়েছিল। তিনি চোখ বন্ধ করে দিয়ে বললেন: \"রূহ যখন নেওয়া হয়, দৃষ্টি তার পিছু নেয়।\" মুসলিমের আরেক বর্ণনায় (৯২১) আবু হুরায়রা (রাঃ) জানান, তিনি জিজ্ঞেস করলেন, তোমরা কি দেখোনি, মানুষ মারা গেলে তার দৃষ্টি স্থির হয়ে থাকে? তারপর বললেন: \"তখনই তার দৃষ্টি তার নফসের পিছু নেয়।\""
          },
          {
            "en": "A second pair comes from what al-Qurtubi calls the narration of the valley, when travellers slept through the dawn prayer. In Sahih Muslim (680), Bilal (RA), who had undertaken to keep watch, was overcome by sleep and told the Prophet ﷺ: \"He who took your nafs took mine.\" In al-Bukhari's wording from Abu Qatadah (RA), at 595, the Prophet ﷺ said on waking: \"Allah took your arwah when He willed, and returned them to you when He willed.\" Arwah is the plural of ruh. On this usage, all of it from the two Sahihs, al-Qurtubi rests his view.",
            "bn": "দ্বিতীয় জোড়াটি কুরতুবী আনেন উপত্যকার ঘটনা থেকে, যখন সফরের লোকেরা ঘুমিয়ে ফজরের নামায পার করে ফেলেছিল। সহীহ মুসলিমে (৬৮০) আছে, বিলাল (রাঃ) পাহারার দায়িত্ব নিয়েছিলেন, কিন্তু ঘুম তাঁকে কাবু করে ফেলে। তিনি নবী ﷺ-কে বললেন: \"যিনি আপনার নফস ধরে নিয়েছিলেন, তিনিই আমার নফস ধরে নিয়েছিলেন।\" আর বুখারীর ভাষ্যে, আবু কাতাদা (রাঃ)-এর বর্ণনায় (৫৯৫), নবী ﷺ জেগে উঠে বললেন: \"আল্লাহ যখন চেয়েছেন তোমাদের আরওয়াহ নিয়ে নিয়েছেন, আর যখন চেয়েছেন তোমাদের কাছে ফিরিয়ে দিয়েছেন।\" আরওয়াহ রূহের বহুবচন। দুই সহীহ গ্রন্থের এই শব্দ-ব্যবহারের উপরই কুরতুবী তাঁর মত দাঁড় করান।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Sleepers' Souls Meet",
          "bn": "ঘুমন্ত ও মৃতের রূহের সাক্ষাৎ"
        },
        "p": [
          {
            "en": "Under fa-yumsik, at-Tabari reports a further picture. It is mentioned, he says, that the souls of the living and the dead meet in sleep and recognise each other as far as Allah wills. When all of them wish to return to their bodies, Allah keeps the souls of the dead with Him and holds them, and sends the souls of the living back to their bodies until a named term, the end of their lives. He says the people of interpretation said the like, and gives it from Sa'id ibn Jubayr through his own chain.",
            "bn": "ফা-ইউমসিক অংশে তাবারী আরেকটি ছবি তুলে ধরেন। তিনি বলেন, বর্ণিত আছে যে জীবিত ও মৃতদের রূহ ঘুমের মধ্যে মিলিত হয়। আল্লাহ যতটা চান, তারা পরস্পরকে চিনে নেয়। তারপর সবাই যখন নিজ নিজ দেহে ফিরতে চায়, আল্লাহ মৃতদের রূহ নিজের কাছে রেখে দেন, আটকে রাখেন। আর জীবিতদের রূহ তাদের দেহে ফেরত পাঠান নির্ধারিত মেয়াদ পর্যন্ত, অর্থাৎ জীবনের সময় শেষ হওয়া পর্যন্ত। তাবারী জানান, তাফসীরের আলেমরাও এমনই বলেছেন। নিজের সনদে তিনি কথাটি আনেন সাঈদ ইবন জুবাইর থেকে।"
          },
          {
            "en": "As-Suddi, in at-Tabari's chain, adds that the souls of the dead and of the sleepers meet and question each other; the living are let go back to their bodies, and the soul decreed to die is held. Al-Qurtubi gives the meeting from Ibn Abbas (RA) and other commentators; as-Sa'di places it in the barzakh; Ibn Kathir reads in the verse an indication that the souls gather in al-mala' al-a'la, the highest assembly. These are their reports. The verse itself names only the taking, the keeping and the sending.",
            "bn": "তাবারীর সনদে সুদ্দী আরও বলেন, মৃত ও ঘুমন্তদের রূহ মিলিত হয়ে একে অপরকে জিজ্ঞাসাবাদ করে। জীবিতদের রূহ দেহে ফিরে যেতে ছেড়ে দেওয়া হয়, আর যার উপর মৃত্যুর ফয়সালা হয়েছে তাকে আটকে রাখা হয়। কুরতুবী এই সাক্ষাতের কথা আনেন ইবন আব্বাস (রাঃ) ও অন্য মুফাসসিরদের থেকে। সা'দী এর স্থান বলেন বারযাখ। ইবন কাসীর আয়াতে ইঙ্গিত দেখেন যে রূহেরা আল-মালাউল আ'লা, অর্থাৎ ঊর্ধ্বজগতের সভায় একত্র হয়। এগুলো তাঁদের বর্ণনা। আয়াত নিজে শুধু নিয়ে নেওয়া, রেখে দেওয়া আর ফেরত পাঠানোর কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Held Back, or Sent Home",
          "bn": "রেখে দেওয়া, নয়তো ফেরত পাঠানো"
        },
        "p": [
          {
            "en": "Fa-yumsiku llati qada 'alayha l-mawt: then He keeps the soul on which He has decreed death. Whose soul? Al-Muyassar answers: the soul of whoever has died. As-Sa'di widens it to whoever had died, or was decreed to die in his sleep. The other is sent back ila ajalin musamma, to a named term. As-Suddi glosses that as the rest of its term; al-Muyassar and as-Sa'di as the completion of its term and its provision. Al-Baghawi says simply: until the time of its death comes.",
            "bn": "ফা-ইউমসিকুল্লাতী কাদা আলাইহাল মাওত: অতঃপর যার উপর তিনি মৃত্যুর ফয়সালা করেছেন, সেই প্রাণ রেখে দেন। কার প্রাণ? মুয়াসসারের উত্তর, যে মারা গেছে তার প্রাণ। সা'দী পরিসর একটু বাড়িয়ে বলেন, যে মারা গেছে, অথবা ঘুমের মধ্যেই যার মৃত্যুর ফয়সালা হয়েছে। অন্য প্রাণটি ফেরত পাঠানো হয় ইলা আজালিম মুসাম্মা, নির্ধারিত মেয়াদ পর্যন্ত। সুদ্দী এর ব্যাখ্যা দেন, তার বাকি মেয়াদ পর্যন্ত। মুয়াসসার ও সা'দী বলেন, তার মেয়াদ ও রিযিক পূর্ণ হওয়া পর্যন্ত। বাগাভীর সংক্ষিপ্ত কথা: যতক্ষণ না তার মৃত্যুর সময় আসে।"
          },
          {
            "en": "Ibn Abbas (RA), in Ibn Kathir's report, closes the gloss with a short clause: He keeps the souls of the dead and sends back the souls of the living, wa-la yaghlat, and He makes no mistake. Al-Baghawi finds the signs of the verse's close in the same place: He does not err in keeping what He keeps of the souls and sending what He sends. On their reading the sorting is exact every night, whether or not the sleeper expects to wake.",
            "bn": "ইবন কাসীরের বর্ণনায় ইবন আব্বাস (রাঃ) ব্যাখ্যার শেষে ছোট্ট একটি কথা জুড়ে দেন: তিনি মৃতদের প্রাণ রেখে দেন, জীবিতদের প্রাণ ফেরত পাঠান, ওয়া লা ইয়াগলাত, আর তিনি ভুল করেন না। আয়াতের শেষে যে নিদর্শনের কথা, বাগাভী তা খুঁজে পান এখানেই: যে রূহ রাখার তা রাখতে আর যে রূহ পাঠানোর তা পাঠাতে তিনি ভুল করেন না। তাঁদের পাঠে প্রতি রাতের এই বাছাই নিখুঁত, ঘুমন্ত মানুষটি জাগার আশা রাখুক বা না রাখুক।"
          },
          {
            "en": "Then the verse closes: in that are signs for a people who give thought. At-Tabari names what is to be thought about. In Allah's taking the souls of the sleeper and the dead, sending the first back to its body and holding the other, lies a lesson for whoever reflects, and a showing that He gives life and causes death as He wills. Al-Baghawi reports Muqatil pointing the thought at the resurrection: the sleeper's soul taken and sent back is a proof of the raising. As-Sa'di likewise names His bringing the dead to life.",
            "bn": "এরপর আয়াত শেষ হয়: যারা চিন্তা করে তাদের জন্য এতে রয়েছে বহু নিদর্শন। কী নিয়ে চিন্তা, তাবারী তা বলে দেন। আল্লাহ ঘুমন্ত ও মৃত দুজনেরই প্রাণ নেন। প্রথমজনের প্রাণ দেহে ফেরত পাঠান, অন্যজনেরটা আটকে রাখেন। এতে চিন্তাশীল মানুষের জন্য আছে শিক্ষা, আর প্রমাণ যে তিনি যেভাবে চান জীবন দেন, মৃত্যু দেন। বাগাভী মুকাতিলের কথা আনেন, যিনি চিন্তাকে নিয়ে যান পুনরুত্থানের দিকে: ঘুমন্তের প্রাণ নিয়ে আবার ফেরত পাঠানোই পুনরুত্থানের প্রমাণ। সা'দীও এখানে মৃতদের জীবিত করার কুদরতের কথা বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "If You Keep My Soul",
          "bn": "আমার প্রাণ যদি রেখে দেন"
        },
        "p": [
          {
            "en": "Ibn Kathir and al-Baghawi both bring a narration to this verse, and al-Baghawi gives it through a chain that runs to al-Bukhari himself. Al-Bukhari records it in his Sahih (6320), from Abu Hurayrah (RA): the Prophet ﷺ said, \"When one of you goes to his bed, let him shake out his bed with the inside of his waist-wrap, for he does not know what has come onto it after him. Then let him say: Bismika rabbi wada'tu janbi, wa bika arfa'uh; in amsakta nafsi farhamha, wa in arsaltaha fahfazha bima tahfazu bihi 'ibadaka s-salihin.\"",
            "bn": "ইবন কাসীর ও বাগাভী দুজনেই এ আয়াতের আলোচনায় একটি হাদীস আনেন। বাগাভী তা বর্ণনা করেন এমন সনদে, যা পৌঁছেছে স্বয়ং বুখারী পর্যন্ত। বুখারী তাঁর সহীহ গ্রন্থে (৬৩২০) আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: \"তোমাদের কেউ যখন বিছানায় যায়, সে যেন তার লুঙ্গির ভেতরের অংশ দিয়ে বিছানা ঝেড়ে নেয়। কারণ সে জানে না, তার পরে বিছানায় কী এসে পড়েছে। তারপর সে যেন বলে: বিসমিকা রাব্বি ওয়াদা'তু জাম্বী, ওয়া বিকা আরফাউহু; ইন আমসাকতা নাফসী ফারহামহা, ওয়া ইন আরসালতাহা ফাহফাযহা বিমা তাহফাযু বিহী ইবাদাকাস সালিহীন।\""
          },
          {
            "en": "That is: in Your name, my Lord, I lay down my side, and by You I raise it; if You keep my soul, have mercy on it, and if You send it back, guard it with that by which You guard Your righteous servants. Muslim's first wording (2714) differs, as al-Qurtubi notes: it opens with subhanaka, glory be to You, and asks forgiveness, faghfir laha, where al-Bukhari has mercy. They are separate wordings; the wording given in full above is al-Bukhari's.",
            "bn": "অর্থাৎ: হে আমার রব, তোমার নামে আমি পাশ রাখলাম, আর তোমার সাহায্যেই তা তুলব। যদি তুমি আমার প্রাণ রেখে দাও, তবে তার উপর রহম করো। আর যদি ফেরত পাঠাও, তবে তাকে হেফাজত করো সেভাবে, যেভাবে তুমি তোমার নেক বান্দাদের হেফাজত করো। কুরতুবী লক্ষ করেছেন, মুসলিমের ভাষ্য (২৭১৪) কিছুটা আলাদা। সেটি শুরু হয় সুবহানাকা দিয়ে, অর্থাৎ তুমি পবিত্র। আর বুখারীতে যেখানে রহমতের প্রার্থনা, সেখানে মুসলিমে আছে মাগফিরাতের প্রার্থনা, ফাগফির লাহা। দুটি আলাদা ভাষ্য। উপরে পুরোটা দেওয়া হয়েছে বুখারীর ভাষ্য।"
          },
          {
            "en": "The prayer borrows the verse's own two verbs, amsakta for yumsiku and arsalta for yursilu, and hands the outcome back to Him who, the verse says, decides it. It asks nothing about how the taking happens or where the soul goes. It asks for mercy if the night is the last and protection if it is not. Lying down with those words is a way of reading 39:42 every night: the day is set down, the soul is entrusted, and the morning, if it comes, is received as sent.",
            "bn": "দোয়াটি আয়াতের নিজের দুটি ক্রিয়াই ধার নিয়েছে: ইউমসিকুর জায়গায় আমসাকতা, ইউরসিলুর জায়গায় আরসালতা। আর ফলাফল ফিরিয়ে দিয়েছে তাঁরই হাতে, আয়াত যাঁকে ফয়সালাকারী বলে। প্রাণ কীভাবে নেওয়া হয়, কোথায় যায়, দোয়া সে প্রশ্ন তোলে না। শুধু চায়, রাতটা শেষ রাত হলে রহমত, না হলে হেফাজত। এই কথাগুলো বলে শুয়ে পড়া মানে প্রতি রাতে ৩৯:৪২ আয়াতটি নতুন করে পড়া। দিনটা নামিয়ে রাখা হলো, প্রাণ সঁপে দেওয়া হলো। আর সকাল যদি আসে, তবে তা গ্রহণ করা হবে তাঁর পাঠানো উপহার হিসেবে।"
          }
        ]
      }
    ]
  },
  "39:44": {
    "sections": [
      {
        "h": {
          "en": "An Answer Opened With Say",
          "bn": "‘বলো’ দিয়ে শুরু জবাব"
        },
        "p": [
          {
            "en": "Verse 39:42 ended on signs for people who give thought: souls taken at death and in sleep, some held back and some sent home. Verse 39:43 then asks a pointed question: or have they taken intercessors besides Allah, even though those intercessors own nothing and do not reason? Verse 39:44 is the reply, placed in the Prophet's mouth with the command qul, say. Eleven Arabic words carry three statements: all intercession is Allah's, His is the dominion of the heavens and the earth, and to Him you will be returned.",
            "bn": "৩৯:৪২ আয়াত শেষ হয়েছিল চিন্তাশীলদের জন্য নিদর্শনের কথায়। মৃত্যু আর ঘুমে প্রাণ নিয়ে নেওয়া হয়, কিছু আটকে রাখা হয়, কিছু ফেরত পাঠানো হয়। এরপর ৩৯:৪৩ আয়াত সোজা একটা প্রশ্ন তোলে: তারা কি আল্লাহ ছাড়া অন্যদের সুপারিশকারী বানিয়ে নিয়েছে, অথচ ওরা কোনো কিছুর মালিক নয়, কিছু বোঝেও না? ৩৯:৪৪ আয়াত তারই জবাব, আর জবাবটা নবী ﷺ-এর মুখে তুলে দেওয়া হয়েছে কুল, ‘বলো’ আদেশ দিয়ে। আরবিতে মাত্র ১১টি শব্দ, তাতে তিনটি ঘোষণা। সব শাফাআত আল্লাহর। আকাশ ও পৃথিবীর রাজত্ব তাঁর। আর তাঁর কাছেই তোমাদের ফিরিয়ে নেওয়া হবে।"
          },
          {
            "en": "Al-Qurtubi reads the am that opens 39:43 as bal, rather, and hears an unspoken why inside it: in the taking of souls there are signs for people who reflect, yet these people did not reflect, and took their gods as intercessors instead. The question that follows, he says, is a question of denial, not a request for information. Ibn Kathir describes the intercessors meant as idols and rivals that people took up on their own initiative, with no evidence or proof, things with no mind to reason, no hearing and no sight.",
            "bn": "৩৯:৪৩ আয়াতের শুরুর ‘আম’ শব্দটিকে কুরতুবী পড়েন ‘বাল’ অর্থে, মানে ‘বরং’। তাঁর মতে এর ভেতরে না-বলা একটা ‘কেন’ লুকিয়ে আছে। প্রাণ নিয়ে নেওয়ার মধ্যে চিন্তাশীলদের জন্য নিদর্শন ছিল, অথচ এরা চিন্তা করেনি, উল্টো নিজেদের দেবতাদের সুপারিশকারী বানিয়ে নিয়েছে। পরের প্রশ্নটি, তিনি বলেন, অস্বীকারের প্রশ্ন, কিছু জানতে চাওয়া নয়। আর ইবন কাসীর জানান, এখানে সুপারিশকারী বলতে সেই মূর্তি আর শরিকদের বোঝানো হয়েছে, যাদের মানুষ কোনো দলিল-প্রমাণ ছাড়াই নিজেদের খেয়ালে ধরে নিয়েছিল। ওদের না আছে বোঝার মতো বুদ্ধি, না শোনার কান, না দেখার চোখ।"
          },
          {
            "en": "At-Tabari shows how the reply grows out of the question. In his reading, the idolaters took the gods they worshipped as intercessors who would plead for them before Allah in their needs. The Prophet ﷺ is told to answer: if that is why you worship them, then make your worship sincerely Allah's and single Him out as God, for intercession belongs wholly to Him, and no one intercedes with Him except one He permits and whose word He accepts. The verse does not mock the wish for help. It redirects it.",
            "bn": "প্রশ্ন থেকে জবাব কীভাবে বেরিয়ে আসে, তাবারী তা দেখিয়ে দেন। তাঁর ব্যাখ্যায় মুশরিকরা যাদের পূজা করত, তাদের ধরে নিয়েছিল এমন সুপারিশকারী হিসেবে, যারা নিজেদের প্রয়োজনের সময় আল্লাহর কাছে তাদের হয়ে সুপারিশ করবে। নবী ﷺ-কে জবাব দিতে বলা হলো: এই জন্যই যদি তোমরা ওদের ইবাদত করো, তবে ইবাদত খাঁটিভাবে আল্লাহর জন্য করো, তাঁকেই একমাত্র ইলাহ মানো। কারণ শাফাআত পুরোটাই তাঁর। তিনি যাকে অনুমতি দেন আর যার কথায় সন্তুষ্ট হন, সে ছাড়া কেউ তাঁর কাছে সুপারিশ করতে পারে না। আয়াতটি সাহায্য চাওয়ার ইচ্ছাকে ঠাট্টা করে না। ইচ্ছাটার মুখ ঘুরিয়ে দেয় সঠিক দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "They Own None of It",
          "bn": "এর কিছুই ওদের হাতে নেই"
        },
        "p": [
          {
            "en": "The phrase that 39:44 answers is la yamlikuna shay'an, they own nothing. At-Tabari cites Qatada on what that nothing is: the intercession. The gods they had set up owned none of the very thing they were being worshipped for. Al-Qurtubi gives the same reading in his own words: they own nothing of intercession and they do not reason, because they are lifeless objects. So the question in 39:43 was already a question about ownership, and the reply in 39:44 names the owner.",
            "bn": "৩৯:৪৪ যে কথার জবাব দিচ্ছে, তা হলো ‘লা ইয়ামলিকূনা শাইআন’, তারা কোনো কিছুর মালিক নয়। এই ‘কোনো কিছু’ বলতে কী বোঝানো হয়েছে, তাবারী সে ব্যাপারে কাতাদার কথা আনেন: শাফাআত। যে জিনিসের আশায় ওদের পূজা করা হতো, ঠিক সেটারই কোনো অংশ ওদের হাতে ছিল না। কুরতুবীও নিজের ভাষায় একই কথা বলেন: শাফাআতের কিছুই ওদের মালিকানায় নেই, আর ওরা কিছু বোঝেও না, কারণ ওরা নিষ্প্রাণ জড়বস্তু। ফলে ৩৯:৪৩ আয়াতের প্রশ্নটাই আসলে মালিকানা নিয়ে প্রশ্ন, আর ৩৯:৪৪ আয়াত মালিকের নাম জানিয়ে দেয়।"
          },
          {
            "en": "As-Sa'di widens that nothing. Those taken as intercessors, he writes, do not own an atom's weight in the heavens or the earth, nor anything smaller or larger, and they have no reason for which they might be praised. He speaks of them in general terms: whatever is taken as an intercessor besides Allah, clung to, asked and worshipped. He then turns the question back on the worshipper: can the one who took such things as intercessors be said to have reason, or is he among the most astray of people? Ibn Kathir puts it as bluntly: such idols are far worse off than animals.",
            "bn": "সা'দী এই ‘কিছুই না’-কে আরও বিস্তৃত করেন। তিনি লেখেন, যাদের সুপারিশকারী বানানো হয়েছে, আকাশে বা পৃথিবীতে তারা এক অণু পরিমাণেরও মালিক নয়, তার চেয়ে ছোট বা বড় কিছুরও নয়। প্রশংসা পাওয়ার মতো বুদ্ধিও তাদের নেই। তিনি কথাটা বলেন সাধারণভাবে: আল্লাহ ছাড়া যাকেই সুপারিশকারী বানিয়ে আঁকড়ে ধরা হয়, যার কাছে চাওয়া হয়, যার ইবাদত করা হয়। তারপর তিনি প্রশ্নটা উপাসকের দিকেই ফিরিয়ে দেন: যে এমন জিনিসকে সুপারিশকারী বানায়, তার কি বুদ্ধি আছে বলা যায়? নাকি সে মানুষের মধ্যে সবচেয়ে বিভ্রান্তদের একজন? ইবন কাসীরও একই রকম স্পষ্ট: এমন মূর্তির দশা পশুর চেয়েও অনেক খারাপ।"
          }
        ]
      },
      {
        "h": {
          "en": "Jami'an, the Whole of It",
          "bn": "জামীআন: পুরোটাই তাঁর"
        },
        "p": [
          {
            "en": "Qul lillahi ash-shafa'atu jami'an: say, to Allah belongs intercession, all of it. Al-Qurtubi calls the clause a nass, an explicit text, establishing that intercession is Allah's alone. Al-Muyassar gives the reason in a short line: the whole matter belongs to Allah alone. As-Sa'di opens with the same reason, because the whole affair is Allah's, and then builds on it. Read together, the three leave nothing of intercession over for any other owner, and so no other door to it that bypasses Him.",
            "bn": "কুল লিল্লাহিশ শাফাআতু জামীআ: বলো, শাফাআত আল্লাহরই, পুরোটাই। কুরতুবী এই বাক্যকে বলেন ‘নাস’, অর্থাৎ সুস্পষ্ট দলিল যে শাফাআত কেবল আল্লাহর। মুয়াসসার কারণটা দেয় ছোট এক বাক্যে: সব বিষয় একমাত্র আল্লাহর। সা'দীও শুরু করেন একই কারণ দিয়ে, কারণ গোটা ব্যাপারটাই আল্লাহর, তারপর এর উপর আরও কথা তোলেন। তিনটি ব্যাখ্যা পাশাপাশি রাখলে শাফাআতের এমন কোনো অংশ বাকি থাকে না, যার অন্য কোনো মালিক থাকতে পারে। তাই তাঁকে পাশ কাটিয়ে শাফাআতের কাছে পৌঁছানোর অন্য কোনো দরজাও নেই।"
          },
          {
            "en": "Al-Qurtubi also stops on the word jami'an itself. Grammatically, he says, it is in the accusative as a hal, a word describing the state of what it refers to. He then raises an objection a careful reader might make: jami'an, all together, is said of two things or more, yet intercession is a single thing. His answer is that shafa'a is a masdar, a verbal noun, and a verbal noun can stand for two or for many. The one word in the verse can therefore take in every intercession there is.",
            "bn": "কুরতুবী ‘জামীআন’ শব্দটিতেও থামেন। ব্যাকরণে, তিনি বলেন, শব্দটি ‘হাল’ হিসেবে যবরযুক্ত, অর্থাৎ যার কথা বলা হচ্ছে তার অবস্থা বোঝায়। তারপর তিনি এমন এক আপত্তি তোলেন, যা মনোযোগী পাঠকের মনে আসতে পারে। ‘জামীআন’ মানে সবাই মিলে, শব্দটা খাটে দুই বা তার বেশির বেলায়, অথচ শাফাআত তো একটা জিনিস। তাঁর জবাব: ‘শাফাআত’ মাসদার, ক্রিয়াবাচক বিশেষ্য। আর মাসদার দুইয়ের অর্থও বহন করে, বহুরও। ফলে আয়াতের এই এক শব্দের ভেতরে জগতের সব শাফাআত ধরা পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Only Whom He Permits",
          "bn": "যাকে তিনি অনুমতি দেন"
        },
        "p": [
          {
            "en": "At-Tabari reports a gloss from Mujahid through Ibn Abi Najih, and al-Baghawi repeats it. On qul lillahi ash-shafa'atu jami'an he said: no one intercedes with Him except by His permission. The verse does not deny that intercession happens; it denies that it happens apart from Him. Ibn Kathir and al-Qurtubi both reach for the Throne Verse to show it, 2:255: who is it that can intercede with Him except by His permission? The Qur'an ties intercession to His leave in 20:109 and 34:23 as well.",
            "bn": "তাবারী ইবন আবী নাজীহের সূত্রে মুজাহিদের একটি ব্যাখ্যা এনেছেন, বাগাভীও তা উদ্ধৃত করেছেন। ‘কুল লিল্লাহিশ শাফাআতু জামীআ’ প্রসঙ্গে মুজাহিদ বলেন: তাঁর অনুমতি ছাড়া কেউ তাঁর কাছে সুপারিশ করে না। আয়াতটি শাফাআতকে অস্বীকার করছে না। অস্বীকার করছে তাঁকে বাদ দিয়ে শাফাআত হওয়াকে। ইবন কাসীর আর কুরতুবী দুজনেই এ কথা বোঝাতে আয়াতুল কুরসী টেনে আনেন, ২:২৫৫: কে আছে যে তাঁর অনুমতি ছাড়া তাঁর কাছে সুপারিশ করবে? শাফাআতকে তাঁর অনুমতির সঙ্গে কুরআন ২০:১০৯ আর ৩৪:২৩ আয়াতেও বেঁধে দিয়েছে।"
          },
          {
            "en": "Ibn Kathir frames the reply as a message to people who claimed their chosen intercessors would speak for them before Allah: tell them that intercession is of no benefit with Allah except for one He is pleased with and has given leave, so that all of it returns to Him. At-Tabari uses a similar pair, permission and acceptance: no one intercedes with Him except one He has permitted and whose word He is pleased with. Al-Qurtubi adds 21:28, where the Qur'an says they do not intercede except for one He approves.",
            "bn": "ইবন কাসীর জবাবটাকে সাজান এমন লোকদের প্রতি বার্তা হিসেবে, যারা দাবি করত তাদের বেছে নেওয়া সুপারিশকারীরা আল্লাহর কাছে তাদের হয়ে কথা বলবে। তাদের জানিয়ে দাও: আল্লাহর কাছে শাফাআত কোনো কাজে আসে না, কেবল তার বেলায় ছাড়া, যার উপর তিনি সন্তুষ্ট আর যাকে তিনি অনুমতি দিয়েছেন। তাই এর সবটা তাঁর কাছেই ফিরে যায়। তাবারীও প্রায় একই জোড়া কথা বলেন, অনুমতি আর সন্তুষ্টি: তিনি যাকে অনুমতি দিয়েছেন আর যার কথায় তিনি সন্তুষ্ট, সে ছাড়া কেউ তাঁর কাছে সুপারিশ করে না। কুরতুবী এর সঙ্গে যোগ করেন ২১:২৮ আয়াত, যেখানে কুরআন বলছে: যার প্রতি তিনি সন্তুষ্ট, তার ছাড়া আর কারও জন্য তারা সুপারিশ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mercy Shown to Both",
          "bn": "দুই পক্ষের প্রতিই রহমত"
        },
        "p": [
          {
            "en": "As-Sa'di adds a sentence that changes the picture of who stands in awe of whom. Every intercessor, he writes, fears Allah, and no one is able to intercede with Him except by His leave. When He wills mercy for a servant, He gives leave to an intercessor who is honoured in His sight to intercede, as a mercy to both of them. In this account intercession is not pressure brought to bear on Allah from outside. It is a mercy He settles on first and then lets an honoured servant carry.",
            "bn": "সা'দী এমন এক বাক্য যোগ করেন, যাতে কে কাকে ভয় করে সেই ছবিটাই বদলে যায়। তিনি লেখেন, প্রত্যেক সুপারিশকারী আল্লাহকে ভয় করে, আর তাঁর অনুমতি ছাড়া কেউ তাঁর কাছে সুপারিশ করতে পারে না। তিনি যখন কোনো বান্দার উপর রহমত করতে চান, তখন তাঁর কাছে সম্মানিত কোনো সুপারিশকারীকে সুপারিশের অনুমতি দেন। এতে রহমত হয় দুজনের প্রতিই। এই ব্যাখ্যায় শাফাআত বাইরে থেকে আল্লাহর উপর চাপ সৃষ্টি করা নয়। রহমতের ফয়সালা তিনি আগেই করেন, তারপর সেটা বয়ে নেওয়ার সম্মান দেন তাঁর এক প্রিয় বান্দাকে।"
          },
          {
            "en": "Set that beside the hope at-Tabari describes in the idolaters: gods who would plead for them before Allah in their needs, as though a favourite at court could tilt a ruling for a client. As-Sa'di's account turns this around. The intercessor is not a broker with influence of his own. He is a servant who fears, who speaks only once given leave, and whose speaking is itself a gift to him. The person interceded for owes the outcome to Allah's mercy, not to the intercessor's standing.",
            "bn": "এবার এর পাশে রাখুন সেই আশা, যা তাবারী মুশরিকদের মধ্যে দেখান। তারা ভাবত, তাদের দেবতারা প্রয়োজনের সময় আল্লাহর কাছে তাদের হয়ে সুপারিশ করবে, যেন দরবারের কোনো প্রিয়পাত্র মক্কেলের পক্ষে রায় ঘুরিয়ে দিতে পারে। সা'দীর ব্যাখ্যা এই ছবিটা উল্টে দেয়। সুপারিশকারী নিজস্ব প্রভাব খাটানো কোনো দালাল নন। তিনি এমন এক বান্দা, যিনি ভয় করেন, অনুমতি পেলে তবেই মুখ খোলেন, আর তাঁর এই কথা বলতে পারাটাই তাঁর প্রতি এক দান। যার জন্য সুপারিশ করা হয়, সে ফল পায় আল্লাহর রহমতে, সুপারিশকারীর মর্যাদার জোরে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Leave Asked, Then Given",
          "bn": "আগে অনুমতি, তারপর সুপারিশ"
        },
        "p": [
          {
            "en": "None of the fetched commentaries attaches a hadith to this verse. A narration in al-Bukhari's Sahih (7510), which is not tied to 39:44, shows the same order from the side of the greatest intercession. Anas ibn Malik (RA) reports that the Prophet ﷺ described people on the Day of Resurrection surging against one another and going to Adam, then to Ibrahim, Musa and 'Isa (AS), asking each to intercede for them with their Lord. Each declines and sends them on, until the last of them sends them to Muhammad ﷺ.",
            "bn": "সংগৃহীত কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেয়নি। তবে বুখারীর সহীহ গ্রন্থে (৭৫১০) একটি বর্ণনা আছে, যা ৩৯:৪৪ আয়াতের সঙ্গে সরাসরি যুক্ত নয়। তবু সবচেয়ে বড় শাফাআতের দিক থেকে সেটি একই ক্রম দেখায়। আনাস ইবন মালিক (রাঃ) বর্ণনা করেন, নবী ﷺ জানিয়েছেন, কিয়ামতের দিন মানুষ ঢেউয়ের মতো একে অপরের উপর আছড়ে পড়বে। তারা যাবে আদম (আঃ)-এর কাছে, তারপর ইবরাহীম, মূসা ও ঈসা (আঃ)-এর কাছে। প্রত্যেককে অনুরোধ করবে রবের কাছে তাদের জন্য সুপারিশ করতে। প্রত্যেকেই অপারগতা জানিয়ে অন্যজনের কাছে পাঠাবেন, শেষে ঈসা (আঃ) তাদের পাঠাবেন মুহাম্মাদ ﷺ-এর কাছে।"
          },
          {
            "en": "In al-Bukhari's wording, in the English of the Darussalam edition, he continues: \"They would come to me and I would say, 'I am for that.' Then I will ask for my Lord's permission, and it will be given, and then He will inspire me to praise Him with such praises as I do not know now. So I will praise Him with those praises and will fall down, prostrate before Him. Then it will be said, 'O Muhammad, raise your head and speak, for you will be listened to; and ask, for [you] will be granted (your request); and intercede, for your intercession will be accepted.'\"",
            "bn": "বুখারীর শব্দে তিনি বলেন: “তারা আমার কাছে আসবে, আমি বলব, ‘এ কাজ আমারই।’ তারপর আমি আমার রবের কাছে অনুমতি চাইব, আমাকে অনুমতি দেওয়া হবে। তিনি আমার মনে এমন সব প্রশংসাবাক্য ঢেলে দেবেন, যা এখন আমার মনে আসছে না। আমি সেসব দিয়ে তাঁর প্রশংসা করব, তারপর তাঁর সামনে সিজদায় লুটিয়ে পড়ব। তখন বলা হবে: হে মুহাম্মাদ, মাথা তোলো। বলো, তোমার কথা শোনা হবে। চাও, তোমাকে দেওয়া হবে। সুপারিশ করো, তোমার সুপারিশ কবুল করা হবে।”"
          },
          {
            "en": "Even here, at a station the others have declined, the intercession begins with asking leave, and it is spoken only after he is told to intercede. Later in the same narration the Prophet ﷺ asks, \"O Lord, allow me to intercede for whoever said, 'None has the right to be worshiped except Allah,'\" and Allah answers, swearing by His might and majesty, that He will take out of the Fire whoever said it. The narration is not an explanation of the verse. It shows, in the case of the Prophet ﷺ himself, intercession that belongs to Allah from its first word to its last.",
            "bn": "অন্যরা যে মর্যাদা নিতে অপারগতা জানিয়েছেন, সেখানেও শাফাআত শুরু হয় অনুমতি চেয়ে, আর মুখে আসে কেবল ‘সুপারিশ করো’ বলার পরেই। একই বর্ণনার শেষ দিকে নবী ﷺ বলেন: “হে রব, যে ‘লা ইলাহা ইল্লাল্লাহ’ বলেছে, তার ব্যাপারে আমাকে অনুমতি দিন।” জবাবে আল্লাহ নিজের ইজ্জত ও প্রতাপের কসম করে জানান, যে এ কথা বলেছে, তাকে তিনি জাহান্নাম থেকে বের করে আনবেন। এই বর্ণনা আয়াতের ব্যাখ্যা নয়। এটি দেখায়, স্বয়ং নবী ﷺ-এর বেলাতেও শাফাআত প্রথম কথা থেকে শেষ কথা পর্যন্ত আল্লাহরই।"
          }
        ]
      },
      {
        "h": {
          "en": "Worship the Owner, Not the Owned",
          "bn": "মালিক যিনি, ইবাদত তাঁরই"
        },
        "p": [
          {
            "en": "The second clause, lahu mulku as-samawati wa-l-ard, His is the dominion of the heavens and the earth, gives the ground for the first. As-Sa'di says so directly: Allah confirmed that intercession is wholly His by saying His is the dominion of the heavens and the earth, meaning all that is in them, beings, acts and attributes. Ibn Kathir explains the clause as He is the One who has free disposal over all of it. Al-Muyassar likewise says He owns the heavens and the earth and governs them.",
            "bn": "দ্বিতীয় বাক্য ‘লাহূ মুলকুস সামাওয়াতি ওয়াল আরদ’, আকাশ ও পৃথিবীর রাজত্ব তাঁরই, প্রথম বাক্যের ভিত্তি। সা'দী এ কথা সোজাসুজিই বলেন: আকাশ ও পৃথিবীর রাজত্ব তাঁর, এ কথা বলে আল্লাহ পাকা করে দিলেন যে শাফাআত পুরোটাই তাঁর। আর রাজত্ব মানে এ দুইয়ের মধ্যে যা আছে সবই: সত্তা, কাজ আর গুণ। ইবন কাসীরের ব্যাখ্যায় বাক্যটির অর্থ, এ সবকিছুর উপর কর্তৃত্ব চালান একমাত্র তিনিই। মুয়াসসারও বলে, আকাশ ও পৃথিবীর মালিক তিনি, আর দুটোকে পরিচালনাও করেন তিনিই।"
          },
          {
            "en": "At-Tabari draws the sharpest conclusion. His, he says, are the authority and dominion of the heavens and the earth, and the very things the idolaters worship besides Him belong to Him too: so worship the Owner, not the owned that owns nothing. He sums up the verse as: worship the One who owns the heavens and the earth, who is able to benefit you and to harm you, both in this world and when you return to Him after death. Al-Muyassar and as-Sa'di reach the same duty: seek intercession from the One who owns it, and make worship His alone.",
            "bn": "সবচেয়ে ধারালো সিদ্ধান্তটা টানেন তাবারী। তিনি বলেন, আকাশ ও পৃথিবীর ক্ষমতা ও রাজত্ব তাঁর। আর মুশরিকরা তাঁকে ছেড়ে যাদের পূজা করে, তারাও তাঁরই মালিকানায়। কাজেই মালিকের ইবাদত করো, সেই মালিকানাধীনের নয় যে নিজে কিছুরই মালিক নয়। পুরো আয়াতের সারকথা তিনি এভাবে বলেন: ইবাদত করো তাঁর, যিনি আকাশ ও পৃথিবীর মালিক, যিনি তোমাদের উপকারও করতে পারেন, ক্ষতিও করতে পারেন, দুনিয়াতেও, আর মৃত্যুর পর তাঁর কাছে ফিরে যাওয়ার সময়েও। মুয়াসসার আর সা'দী একই কর্তব্যে পৌঁছান: শাফাআত চাইতে হবে তাঁর কাছে, যিনি এর মালিক, আর ইবাদত হবে একমাত্র তাঁর।"
          },
          {
            "en": "Thumma ilayhi turja'un: then to Him you will be returned. Ibn Kathir places the return on the Day of Resurrection, when He will judge between people with His justice and repay each according to his deeds. Al-Muyassar speaks of a return after death for reckoning and recompense. At-Tabari gives it a warning edge: to Allah is your destination, and He will punish you for associating partners with Him if you die upon it. As-Sa'di holds both outcomes together: whoever is sincere to Him is repaid with an abundant reward, and whoever associates others with Him with a grievous punishment.",
            "bn": "সুম্মা ইলাইহি তুরজাঊন: তারপর তাঁর কাছেই তোমাদের ফিরিয়ে নেওয়া হবে। ইবন কাসীর এই ফেরাকে রাখেন কিয়ামতের দিনে, যখন তিনি ন্যায়বিচারে মানুষের মাঝে ফয়সালা করবেন আর প্রত্যেককে তার আমল অনুযায়ী প্রতিদান দেবেন। মুয়াসসার বলে মৃত্যুর পর হিসাব ও প্রতিদানের জন্য ফিরে যাওয়ার কথা। তাবারীর কথায় আছে সতর্কবার্তার সুর: তোমাদের শেষ ঠিকানা আল্লাহর কাছে, আর শিরক নিয়ে মারা গেলে তিনি তোমাদের সেই শিরকের শাস্তি দেবেন। সা'দী দুই পরিণামই একসঙ্গে রাখেন। যে তাঁর জন্য ইবাদত খাঁটি করেছে, সে পাবে বিপুল প্রতিদান। আর যে তাঁর সঙ্গে শরিক করেছে, তার জন্য কঠিন শাস্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "Taking the Plea to Him",
          "bn": "আরজি নিয়ে তাঁরই কাছে"
        },
        "p": [
          {
            "en": "The commentators read the verse as said first to the idolaters of the Prophet's time, about the idols they had taken as intercessors. It describes what it describes. It licenses nothing against any living person or community, and it hands no reader a verdict to pass on someone else's faith. The next verse, 39:45, moves from argument to the heart: when Allah alone is mentioned, the hearts of those who do not believe in the Hereafter shrink with aversion, and when others are mentioned, they rejoice. The test it sets is inward.",
            "bn": "তাফসীরকারেরা আয়াতটি পড়েন নবী ﷺ-এর সময়ের মুশরিকদের উদ্দেশে বলা কথা হিসেবে, যারা মূর্তিকে সুপারিশকারী বানিয়ে নিয়েছিল। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। অন্যের ঈমান নিয়ে রায় দেওয়ার অধিকারও এটি কোনো পাঠকের হাতে তুলে দেয় না। পরের আয়াত, ৩৯:৪৫, তর্ক থেকে সরে অন্তরের দিকে যায়। এক আল্লাহর কথা বলা হলে আখিরাতে অবিশ্বাসীদের অন্তর বিতৃষ্ণায় সংকুচিত হয়ে যায়, আর অন্যদের কথা বলা হলে তারা খুশি হয়ে ওঠে। পরীক্ষাটা তাই ভেতরের।"
          },
          {
            "en": "For a reader today the verse becomes a question about where hope goes. At-Tabari's paraphrase carries a promise as well as a warning: when you make your worship His alone and call on Him, He grants your plea. Nothing in the verse tells a believer to stop asking. It tells him whom to ask. The patron we flatter, the connection we count on, the office we wait outside: each of them belongs to the One whose dominion is the heavens and the earth. The plea that matters is the one taken to Him.",
            "bn": "আজকের পাঠকের কাছে আয়াতটি একটা প্রশ্ন হয়ে দাঁড়ায়: আমার আশা কোন দিকে যায়? তাবারীর ব্যাখ্যায় সতর্কবার্তার পাশাপাশি একটা প্রতিশ্রুতিও আছে। তোমরা যখন ইবাদত খাঁটিভাবে তাঁর জন্য করবে আর তাঁকে ডাকবে, তিনি তোমাদের আরজি কবুল করবেন। আয়াতটি মুমিনকে চাওয়া বন্ধ করতে বলে না। বলে দেয়, কার কাছে চাইতে হবে। যে প্রভাবশালীর মন জুগিয়ে চলি, যে যোগাযোগের উপর ভরসা করি, যে অফিসের বাইরে অপেক্ষায় বসে থাকি, সবই তাঁর মালিকানায়, আকাশ ও পৃথিবীর রাজত্ব যাঁর। যে আরজি আসলে কাজে আসে, তা তাঁর কাছে নেওয়া আরজি।"
          }
        ]
      }
    ]
  },
  "39:46-47": {
    "sections": [
      {
        "h": {
          "en": "A Call Instead of a Debate",
          "bn": "তর্কের বদলে ডাক"
        },
        "p": [
          {
            "en": "Qul Allahumma fatira as-samawati wa-l-ard: say, O Allah, Originator of the heavens and the earth. The verse before has just described hearts that shrink with aversion when Allah is mentioned alone and rejoice when others are named beside Him. Ibn Kathir reads the command against that scene: after censuring the idolaters for loving shirk and recoiling from tawhid, Allah tells the Prophet ﷺ to call on Him alone, with no partner. As-Sa'di opens the verse with the words 'for this reason', tying it to the same aversion.",
            "bn": "কুল আল্লাহুম্মা ফাতিরাস সামাওয়াতি ওয়াল আরদ: বলো, হে আল্লাহ, আকাশ ও পৃথিবীর স্রষ্টা। ঠিক আগের আয়াতে বলা হয়েছে, এক আল্লাহর কথা উঠলে কিছু মানুষের অন্তর বিতৃষ্ণায় কুঁকড়ে যায়, আর তাঁর পাশে অন্যদের নাম এলে তারা খুশি হয়ে ওঠে। ইবন কাসীর এই হুকুমটা পড়েন সেই দৃশ্যের পটভূমিতে। শিরকের প্রতি মুশরিকদের ভালোবাসা আর তাওহিদ থেকে তাদের পালানোর নিন্দা করার পর আল্লাহ নবী ﷺ-কে বলছেন, শরিকহীন এক আল্লাহকেই ডাকো। সা'দী আয়াতটি শুরু করেন 'এ কারণেই' কথাটি দিয়ে, অর্থাৎ ওই বিতৃষ্ণার সঙ্গেই একে জুড়ে দেন।"
          },
          {
            "en": "The reply takes the shape of a prayer, not an argument, and al-Qurtubi's grammar shows it. Fatir is in the accusative, he says, because it is a vocative in construct, and so is 'alim al-ghayb; Sibawayh does not allow either to be read as an adjective of Allahumma. Each title is a fresh call: O Originator, O Knower. The Prophet ﷺ is not told to out-argue people whose hearts recoil at the Name. He is told to turn and address Allah, about whom the argument is.",
            "bn": "জবাবটা এসেছে দোয়ার আকারে, বিতর্কের আকারে নয়। কুরতুবীর ব্যাকরণের ব্যাখ্যাতেও সেটা ধরা পড়ে। তিনি বলেন, ফাতির শব্দটি মানসুব, কারণ এটি সম্বন্ধযুক্ত সম্বোধন। 'আলিমাল গাইব'-ও তাই। আর সীবাওয়াইহির মতে এ দুটোর কোনোটিকে আল্লাহুম্মা-র বিশেষণ ধরা চলে না। তাহলে প্রতিটি পরিচয় আলাদা এক ডাক: হে স্রষ্টা, হে জ্ঞাতা। যাদের অন্তর আল্লাহর নামেই কুঁকড়ে যায়, তাদের তর্কে হারাতে নবী ﷺ-কে বলা হয়নি। বলা হয়েছে, মুখ ফিরিয়ে তাঁকেই ডাকো, যাঁকে নিয়ে এত বিবাদ।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Titles in One Breath",
          "bn": "এক নিঃশ্বাসে তিন পরিচয়"
        },
        "p": [
          {
            "en": "At-Tabari glosses fatir simply as creator, and cites as-Suddi for the same. Ibn Kathir goes further: He created the heavens and the earth and originated them, making them on no pattern that existed before. The Muyassar joins the two, creator and originator without precedent, while as-Sa'di pairs it differently: their Creator and their Governor. The title carries weight here. A dispute over who deserves worship is laid before Him who made the ground the disputants stand on.",
            "bn": "তাবারী ফাতির শব্দের সোজা অর্থ করেন স্রষ্টা, আর সুদ্দী থেকেও একই কথা উদ্ধৃত করেন। ইবন কাসীর আরেকটু এগিয়ে বলেন, তিনি আকাশ ও পৃথিবী সৃষ্টি করেছেন এবং আগের কোনো নমুনা ছাড়াই প্রথমবার বানিয়েছেন। মুয়াসসার দুটি অর্থ একসঙ্গে রাখে: স্রষ্টা, এবং নমুনা ছাড়া প্রথম নির্মাতা। সা'দী জোড়া বাঁধেন অন্যভাবে: যিনি সৃষ্টি করেছেন, আর যিনি পরিচালনা করেন। পরিচয়টা এখানে নিছক অলংকার নয়। কে ইবাদতের হকদার, সেই বিবাদ তোলা হচ্ছে তাঁর সামনে, যিনি বিবাদকারীদের পায়ের নিচের মাটিটাও বানিয়েছেন।"
          },
          {
            "en": "'Alim al-ghayb wa-sh-shahada: Knower of the unseen and the witnessed. At-Tabari explains the unseen as what eyes do not see and senses do not perceive, and the witnessed as what the eyes of His creatures do see. As-Suddi, in at-Tabari's chain, puts it from the servants' side: what is hidden from them, He knows, and what they know and witness, He knows too. Ibn Kathir compresses the pair to the secret and the open, and as-Sa'di to what is absent from our sight and knowledge and what we observe.",
            "bn": "আলিমাল গাইবি ওয়াশ শাহাদাহ: অদৃশ্য ও দৃশ্যের জ্ঞাতা। তাবারীর ব্যাখ্যায় গাইব হলো যা চোখে দেখা যায় না, ইন্দ্রিয়ে ধরা পড়ে না। আর শাহাদাহ হলো যা তাঁর সৃষ্টির চোখ দেখতে পায়। তাবারীর সনদে সুদ্দী কথাটা বলেন বান্দার দিক থেকে: বান্দাদের কাছে যা গোপন, তিনি তা জানেন। আর বান্দারা যা জানে ও দেখে, তাও তিনি জানেন। ইবন কাসীর জোড়াটাকে ছোট করে বলেন গোপন ও প্রকাশ্য। সা'দী বলেন, আমাদের দৃষ্টি ও জ্ঞানের আড়ালে যা আছে, আর আমরা যা চোখের সামনে দেখি।"
          },
          {
            "en": "As-Sa'di then draws the titles together. The verse, he says, sets out how far Allah's creating reaches, how far His knowledge reaches, and how far His judgement among His servants reaches. His power, from which all created things arose, and His knowledge, which surrounds everything, point to His judging them, raising them, and knowing their deeds, good and bad, with the measure each deserves. Creation itself argues for knowledge, he adds, quoting 67:14: does He not know, He who created?",
            "bn": "এরপর সা'দী তিনটি পরিচয়কে এক সুতোয় গাঁথেন। তাঁর মতে আয়াতটি দেখায়, আল্লাহর সৃষ্টি কতদূর বিস্তৃত, তাঁর জ্ঞান কতদূর বিস্তৃত, আর বান্দাদের মধ্যে তাঁর ফয়সালা কতদূর পৌঁছায়। যে কুদরত থেকে সব সৃষ্টি এসেছে, আর যে জ্ঞান সবকিছু ঘিরে রেখেছে, সেটাই প্রমাণ করে যে তিনি বান্দাদের মধ্যে ফয়সালা করবেন, তাদের আবার ওঠাবেন, আর তাদের ভালো-মন্দ সব আমল ও তার প্রতিদানের মাপ জানেন। সৃষ্টিই জ্ঞানের সাক্ষী, এ কথা বলে তিনি ৬৭:১৪ উদ্ধৃত করেন: যিনি সৃষ্টি করেছেন, তিনি কি জানবেন না?"
          }
        ]
      },
      {
        "h": {
          "en": "The Quarrel Over His Name",
          "bn": "তাঁর নাম নিয়ে বিবাদ"
        },
        "p": [
          {
            "en": "Anta tahkumu bayna 'ibadika fi ma kanu fihi yakhtalifun: You will judge between Your servants in what they used to differ over. Ibn Kathir places the differing in this world and the verdict on the day they are raised from their graves. At-Tabari names the quarrel's content: what they said about Allah, His greatness and His authority, among other differences. The Muyassar adds faith in Him and His Messenger. At-Tabari then voices the prayer from the believers' side: You will decide that day between us and these idolaters.",
            "bn": "আনতা তাহকুমু বাইনা ইবাদিকা ফী মা কানু ফীহি ইয়াখতালিফূন: আপনার বান্দারা যে বিষয়ে মতভেদ করত, আপনিই তাদের মধ্যে তার ফয়সালা করবেন। ইবন কাসীরের মতে মতভেদটা দুনিয়ায়, আর ফয়সালা সেই দিন, যেদিন তাদের কবর থেকে উঠিয়ে হাজির করা হবে। তাবারী বিবাদের বিষয়টাও বলে দেন: আল্লাহ সম্পর্কে, তাঁর মহত্ত্ব ও কর্তৃত্ব সম্পর্কে তারা যা বলত, সঙ্গে অন্যান্য মতভেদ। মুয়াসসার এর সঙ্গে যোগ করে আল্লাহ ও তাঁর রাসূলের প্রতি ঈমানের প্রশ্ন। তারপর তাবারী মুমিনদের মুখে দোয়াটা বলান: সেদিন আপনি আমাদের আর এই মুশরিকদের মধ্যে ফয়সালা করে দেবেন।"
          },
          {
            "en": "As-Sa'di sharpens the point. Among the greatest differences, he writes, is that between those who single Allah out sincerely, who say they hold the truth and the best end is theirs, and the idolaters who set up rivals to Him, rejoice at their gods' mention and recoil at His, and still claim the truth and the best end for themselves. Both sides make the same claim. He cites 22:17, where Allah will decide between believers, Jews, Sabians, Christians, Magians and idolaters on the Day of Resurrection.",
            "bn": "সা'দী কথাটা আরও ধারালো করেন। তাঁর মতে সবচেয়ে বড় মতভেদগুলোর একটি হলো খাঁটি তাওহিদপন্থী আর মুশরিকদের মধ্যে। তাওহিদপন্থীরা বলেন, তাঁরা যার উপর আছেন সেটাই সত্য, আর আখিরাতের কল্যাণ তাঁদেরই। মুশরিকরা আল্লাহর সমকক্ষ দাঁড় করায়, নিজেদের উপাস্যের নামে খুশি হয়, আল্লাহর নামে বিতৃষ্ণ হয়। তবু তারাও দাবি করে, সত্য তাদের দিকে, কল্যাণও তাদের। দুই পক্ষের দাবি একই। সা'দী এখানে ২২:১৭ উদ্ধৃত করেন। সেখানে বলা হয়েছে, মুমিন, ইহুদি, সাবিঈ, খ্রিস্টান, অগ্নিপূজক ও মুশরিকদের মধ্যে আল্লাহ কিয়ামতের দিন ফয়সালা করবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Words That Opened the Night",
          "bn": "যে কথায় রাত শুরু হতো"
        },
        "p": [
          {
            "en": "Ibn Kathir, al-Qurtubi and al-Baghawi all cite this report from Sahih Muslim (770). Abu Salamah ibn 'Abd ar-Rahman asked A'isha (RA) how the Prophet ﷺ opened his prayer when he rose at night. She said: 'When he rose at night he opened his prayer: O Allah, Lord of Jibril, Mika'il and Israfil, Originator of the heavens and the earth, Knower of the unseen and the witnessed, You judge between Your servants in what they used to differ over. Guide me, by Your leave, to the truth in what has been differed over; You guide whom You will to a straight path.'",
            "bn": "ইবন কাসীর, কুরতুবী ও বাগাভী তিনজনই এখানে সহীহ মুসলিমের (৭৭০) এই বর্ণনাটি আনেন। আবূ সালামা ইবন আবদুর রহমান আয়িশা (রাঃ)-কে জিজ্ঞেস করলেন, রাতে উঠে নবী ﷺ কী দিয়ে নামাজ শুরু করতেন। তিনি বললেন: রাতে উঠলে তিনি এই বলে নামাজ শুরু করতেন, 'হে আল্লাহ, জিবরীল, মীকাঈল ও ইসরাফীলের রব, আকাশ ও পৃথিবীর স্রষ্টা, অদৃশ্য ও দৃশ্যের জ্ঞাতা, আপনার বান্দারা যে বিষয়ে মতভেদ করত, আপনিই তাদের মধ্যে তার ফয়সালা করেন। যে সত্য নিয়ে মতভেদ হয়েছে, আপনার অনুমতিতে আমাকে সেদিকে পথ দেখান। আপনি যাকে চান, সরল পথে পরিচালিত করেন।'"
          },
          {
            "en": "Muslim placed the report in his Sahih and gave it no separate grading. The prayer keeps the verse's words, opens with the Lord of three angels, and closes with a request the verse does not make: guide me to the truth in what has been differed over. The verse leaves the verdict with Allah; the prayer also asks for guidance now. The Muyassar folds that request into its paraphrase and calls this among his ﷺ supplications, teaching servants to take refuge in Allah and call on Him by His most beautiful names and highest attributes.",
            "bn": "মুসলিম বর্ণনাটি তাঁর সহীহ গ্রন্থে এনেছেন, আলাদা কোনো মান উল্লেখ করেননি। দোয়াটি আয়াতের শব্দগুলো রেখেছে। শুরুতে যোগ হয়েছে তিনজন ফেরেশতার রবের নাম, আর শেষে এমন এক চাওয়া, যা আয়াতে নেই: মতভেদের বিষয়ে আমাকে সত্যের পথ দেখান। আয়াত ফয়সালাটা আল্লাহর হাতে রাখে। দোয়া তার সঙ্গে এখনই হিদায়াত চায়। মুয়াসসার এই চাওয়াটুকু নিজের ব্যাখ্যার ভেতরেই জুড়ে দেয়। সঙ্গে বলে, এটি নবী ﷺ-এর দোয়াগুলোর একটি, আর এতে বান্দাদের শেখানো হয়েছে আল্লাহর আশ্রয় নিতে এবং তাঁর সুন্দরতম নাম ও সর্বোচ্চ গুণাবলি ধরে তাঁকে ডাকতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Recited at News of a Killing",
          "bn": "শাহাদাতের খবরে তিলাওয়াত"
        },
        "p": [
          {
            "en": "Al-Qurtubi records that when news of the killing of al-Husayn ibn 'Ali (RA) reached ar-Rabi' ibn Khuthaym, he recited this verse, from Allahumma to yakhtalifun. Ma'arif al-Qur'an tells it at more length: asked about the martyrdom of al-Husayn, he sighed, recited the verse, and said that whenever a doubt enters your heart about the differences among the noble Companions, recite this verse. Ma'arif then cites Ruh al-Ma'ani as calling this the finest etiquette on the matter, to be kept always in mind.",
            "bn": "কুরতুবী লিখেছেন, হুসাইন ইবন আলী (রাঃ)-এর শহীদ হওয়ার খবর যখন রাবী ইবন খুসাইমের কাছে পৌঁছাল, তিনি আল্লাহুম্মা থেকে ইয়াখতালিফূন পর্যন্ত এই আয়াতটি পড়লেন। মাআরিফুল কুরআন ঘটনাটা আরেকটু বিস্তারে বলে। হুসাইনের শাহাদাত নিয়ে তাঁকে প্রশ্ন করা হলে তিনি দীর্ঘশ্বাস ফেললেন, আয়াতটি পড়লেন, তারপর বললেন: সাহাবীদের পারস্পরিক মতভেদ নিয়ে মনে যখনই কোনো সংশয় জাগবে, এই আয়াত পড়বে। মাআরিফুল কুরআন এরপর রূহুল মাআনী থেকে উদ্ধৃত করে যে এ বিষয়ে এটাই সবচেয়ে সুন্দর আদব, যা সবসময় মনে রাখা উচিত।"
          },
          {
            "en": "In his use the verse restrains one's own tongue rather than arming it against an opponent. He does not deny the event or its weight; he leaves the reckoning of those involved to Him who knows what was hidden there and what was seen. Al-Qurtubi also reports Sa'id ibn Jubayr saying he knew a verse that no one ever recited and then asked Allah for something without being given it, and that it was this verse. That is Sa'id's own statement, not a saying of the Prophet ﷺ.",
            "bn": "তাঁর হাতে আয়াতটি প্রতিপক্ষের বিরুদ্ধে অস্ত্র হয়নি, হয়েছে নিজের জিভের লাগাম। ঘটনাটা তিনি অস্বীকার করেননি, তার ভারও হালকা করেননি। শুধু তাতে জড়িত মানুষদের হিসাব ছেড়ে দিয়েছেন তাঁর হাতে, যিনি সেখানকার গোপন ও প্রকাশ্য সবই জানেন। কুরতুবী সাঈদ ইবন জুবাইরের একটি কথাও এনেছেন। তিনি বলতেন, আমি এমন এক আয়াত জানি, যা পড়ে কেউ আল্লাহর কাছে কিছু চেয়েছে আর পায়নি, এমন কখনো হয়নি। সে আয়াত এটিই। মনে রাখা দরকার, এটি সাঈদের নিজের কথা, নবী ﷺ-এর হাদিস নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Earth Twice Over",
          "bn": "দুনিয়ার দ্বিগুণ মুক্তিপণ"
        },
        "p": [
          {
            "en": "The next verse turns from the prayer to its outcome. As-Sa'di explains the link: once Allah has said He judges between His servants and recounted the idolaters' ugly words, souls long to know what He will do with them on the Day of Resurrection, so He tells them. Wa-law anna li-lladhina zalamu: if those who did wrong had all that is on earth and as much again. Ibn Kathir and the Muyassar identify them as the idolaters; at-Tabari as the idolaters, who wronged themselves; al-Qurtubi as those who denied and associated partners.",
            "bn": "পরের আয়াত দোয়া থেকে চলে যায় তার পরিণতিতে। সা'দী যোগসূত্রটা বুঝিয়ে বলেন। আল্লাহ জানিয়েছেন তিনিই বান্দাদের মধ্যে ফয়সালা করবেন, মুশরিকদের কথা কত জঘন্য তাও শুনিয়েছেন। তখন মন জানতে চায়, কিয়ামতের দিন তিনি তাদের সঙ্গে কী করবেন। আয়াত সেটাই জানায়। ওয়া লাও আন্না লিল্লাযীনা যালামূ: যারা জুলুম করেছে, দুনিয়ার সবকিছু আর তার সমান আরও যদি তাদের থাকত। ইবন কাসীর ও মুয়াসসার বলেন, এরা মুশরিক। তাবারী বলেন, এরা সেই মুশরিক, যারা নিজেদের উপর জুলুম করেছে। কুরতুবীর ভাষায়, যারা অস্বীকার করেছে আর শিরক করেছে।"
          },
          {
            "en": "As-Sa'di spells the sum out as a supposition: the earth's gold, silver and pearls, its animals, trees and crops, all its vessels and furnishings, and the same again, offered on that Day to buy release, and not accepted, nor of any use against Allah's punishment. He quotes 26:88 and 26:89: the day when neither wealth nor sons will benefit, except one who comes to Allah with a sound heart. Su' al-'adhab, the evil of the punishment, he reads as its harshest and most terrible form, matching the harshest disbelief they voiced.",
            "bn": "সা'দী হিসাবটা খুলে বলেন একটা অনুমান হিসেবে। দুনিয়ার সোনা, রুপা, মুক্তা, তার পশুপাখি, গাছপালা, ফসল, সব বাসনপত্র আর আসবাব, তার সঙ্গে সমপরিমাণ আরও। সেদিন মুক্তির জন্য এ সব দিতে চাইলেও কবুল হবে না, আল্লাহর আযাব থেকে একটুও বাঁচাবে না। এখানে তিনি ২৬:৮৮ ও ২৬:৮৯ উদ্ধৃত করেন: যেদিন ধনসম্পদ ও সন্তান কোনো কাজে আসবে না, শুধু সে ছাড়া যে আল্লাহর কাছে আসবে সুস্থ অন্তর নিয়ে। সূউল আযাব, অর্থাৎ মন্দ শাস্তি, তাঁর ব্যাখ্যায় শাস্তির সবচেয়ে কঠিন ও ভয়াবহ রূপ। তারা যেমন সবচেয়ে জঘন্য কুফরির কথা বলেছিল, এ শাস্তি তারই মাপে।"
          },
          {
            "en": "At-Tabari lays out the conditional: had the world's wealth and adornment been theirs, doubled, and had it been accepted as a substitute for themselves, they would have given it all to escape. Ibn Kathir, as-Sa'di and the Muyassar all state that it would not be accepted. Ibn Kathir adds, not even an earthful of gold, and cites 3:91 for those words. Al-Qurtubi notes that the theme has already been treated in his commentary on Al 'Imran and ar-Ra'd.",
            "bn": "তাবারী শর্তটা সাজিয়ে বলেন। দুনিয়ার সব ধন আর জাঁকজমক যদি তাদের হতো, দ্বিগুণ হয়ে, আর নিজেদের বদলে তা যদি গ্রহণ করা হতো, তবে বাঁচার জন্য তারা সবটাই দিয়ে দিত। ইবন কাসীর, সা'দী ও মুয়াসসার তিনজনই স্পষ্ট বলেন, তা গ্রহণ করা হবে না। ইবন কাসীর যোগ করেন, পৃথিবীভর্তি সোনা হলেও না, আর এ কথার জন্য ৩:৯১ উল্লেখ করেন। কুরতুবী জানান, বিষয়টা তিনি আগেই সূরা আলে ইমরান ও সূরা রা'দের তাফসীরে আলোচনা করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Outside Every Calculation",
          "bn": "সব হিসাবের বাইরে"
        },
        "p": [
          {
            "en": "Wa-bada lahum mina-llahi ma lam yakunu yahtasibun: and there will appear to them from Allah what they had not been reckoning on. The commentators fill that 'what' differently, and the readings are set side by side here. For Ibn Kathir it is the punishment and retribution from Allah that was never in their minds or in their reckoning. At-Tabari and the Muyassar read it as Allah's command and the punishment He had prepared, which they never reckoned would come down on them. Muqatil, in al-Baghawi, fixes the moment: when they are raised.",
            "bn": "ওয়া বাদা লাহুম মিনাল্লাহি মা লাম ইয়াকূনূ ইয়াহতাসিবূন: আর আল্লাহর পক্ষ থেকে তাদের সামনে এমন কিছু প্রকাশ পাবে, যা তারা কখনো হিসাবে ধরেনি। এই 'এমন কিছু' কী, তা নিয়ে তাফসীরকারদের ব্যাখ্যা ভিন্ন। এখানে সবগুলো পাশাপাশি রাখা হলো। ইবন কাসীরের মতে এটি আল্লাহর আযাব আর শাস্তি, যা কখনো তাদের মাথায় বা হিসাবে আসেনি। তাবারী ও মুয়াসসারের মতে এটি আল্লাহর হুকুম আর তাঁর প্রস্তুত রাখা আযাব, যা তাদের উপর নেমে আসবে বলে তারা কখনো ভাবেনি। বাগাভীতে মুকাতিল সময়টাও বলে দেন: যখন তাদের ওঠানো হবে।"
          },
          {
            "en": "As-Sa'di names it as the immense displeasure and great loathing they now meet, when all along they had been passing a different verdict on themselves. Mujahid, reported by al-Qurtubi through Mansur, gives a sharper turn: they did deeds they imagined were good deeds, and those deeds turned out to be bad ones. Al-Qurtubi says as-Suddi said the same, and al-Baghawi quotes as-Suddi too. Al-Baghawi then explains the sense: they used to seek nearness to Allah by worshipping idols, and when they were punished for it, what they had not reckoned appeared.",
            "bn": "সা'দীর ব্যাখ্যায় এটি আল্লাহর প্রচণ্ড অসন্তোষ আর গভীর ঘৃণা, যার মুখোমুখি তারা হবে। অথচ এতদিন নিজেদের ব্যাপারে তারা ভিন্ন রায় দিয়ে আসছিল। কুরতুবী মানসূরের সূত্রে মুজাহিদের যে ব্যাখ্যা আনেন, তা আরও তীক্ষ্ণ। তারা এমন সব আমল করেছিল যাকে নেকি মনে করত, পরে দেখা গেল সেগুলো গুনাহ। কুরতুবী বলেন, সুদ্দীও এ কথা বলেছেন, আর বাগাভীও সুদ্দীর কথাটা আনেন। এরপর বাগাভী অর্থটা খুলে বলেন: তারা মূর্তিপূজার মাধ্যমে আল্লাহর নৈকট্য চাইত। যখন সেজন্য শাস্তি পেল, তখনই প্রকাশ পেল যা তারা কখনো হিসাবে ধরেনি।"
          },
          {
            "en": "Al-Qurtubi adds two readings introduced with 'it is said'. In one, they did deeds intending to repent of them before death, and death overtook them first, though they had thought repentance would save them. In the other, they imagined they would be forgiven without repenting, and what appeared was entry into the Fire. He also reports Sufyan ath-Thawri saying of this verse: woe to the people of showing off, woe to the people of showing off; this is their verse and their story. Ma'arif al-Qur'an expands Sufyan's words, citing al-Qurtubi.",
            "bn": "কুরতুবী 'বলা হয়' দিয়ে আরও দুটি ব্যাখ্যা আনেন। একটি হলো, তারা গুনাহ করত এই ভেবে যে মৃত্যুর আগে তওবা করে নেবে, আর তওবাই তাদের বাঁচাবে। কিন্তু তওবার আগেই মৃত্যু এসে গেল। অন্যটি হলো, তারা হয়তো ভেবেছিল তওবা ছাড়াই মাফ পেয়ে যাবে, আর সামনে এল জাহান্নামে প্রবেশ। কুরতুবী সুফিয়ান সাওরীর একটি কথাও এনেছেন। এ আয়াত প্রসঙ্গে তিনি বলেছিলেন: লোক দেখানো আমলকারীদের জন্য দুর্ভোগ, লোক দেখানো আমলকারীদের জন্য দুর্ভোগ। এটাই তাদের আয়াত, এটাই তাদের কাহিনি। মাআরিফুল কুরআন কুরতুবীর বরাতে সুফিয়ানের কথাটা আরও বিস্তারে বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Fear Turned Inward",
          "bn": "যে ভয় নিজের দিকে ফেরে"
        },
        "p": [
          {
            "en": "Al-Qurtubi relates from 'Ikrimah ibn 'Ammar that Muhammad ibn al-Munkadir was seized by severe distress as he was dying. Asked about it, he said: I fear a verse of the Book of Allah, wa-bada lahum mina-llahi ma lam yakunu yahtasibun, and I am afraid that something will appear to me that I was not reckoning on. Al-Baghawi reports the same under 'it is narrated'. He did not read the verse as being only about other people, and the readings of Mujahid and Sufyan show why it could be read his way.",
            "bn": "কুরতুবী ইকরিমা ইবন আম্মারের সূত্রে বর্ণনা করেন, মৃত্যুর সময় মুহাম্মাদ ইবনুল মুনকাদির ভীষণ অস্থির হয়ে পড়েছিলেন। কারণ জিজ্ঞেস করা হলে বললেন: আল্লাহর কিতাবের একটি আয়াতকে আমি ভয় পাই, ওয়া বাদা লাহুম মিনাল্লাহি মা লাম ইয়াকূনূ ইয়াহতাসিবূন। আমার ভয় হয়, আমার সামনেও এমন কিছু প্রকাশ পাবে, যা আমি হিসাবে ধরিনি। বাগাভীও 'বর্ণিত আছে' বলে একই কথা আনেন। আয়াতটিকে তিনি শুধু অন্যদের ব্যাপার বলে পড়েননি। মুজাহিদ আর সুফিয়ানের ব্যাখ্যা দেখলে বোঝা যায়, কেন এভাবে পড়া যায়।"
          },
          {
            "en": "This should be said plainly. The verse describes those who did wrong, whom the commentators cited here identify as idolaters and deniers, and what meets them on the Day of Resurrection. It speaks only of what it names. It licenses nothing against any living person or community, gives no reader the standing to name who will offer the earth as ransom, and leaves the judging, as 39:46 says, with Allah. Ibn al-Munkadir's response points the other way: the reader's first use of the verse is to check his own reckoning.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি জুলুমকারীদের কথা বলে, আর বলে কিয়ামতের দিন তাদের সামনে কী আসবে। এখানে উদ্ধৃত তাফসীরকারেরা এদের মুশরিক ও অস্বীকারকারী বলে চিহ্নিত করেছেন। আয়াত যতটুকু বলে, ঠিক ততটুকুই বলে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। কে মুক্তিপণ হিসেবে পৃথিবী দিতে চাইবে, তা ঘোষণা করার অধিকারও কোনো পাঠককে দেয় না। ৩৯:৪৬ আয়াত যেমন বলেছে, ফয়সালা আল্লাহর হাতেই থাকে। ইবনুল মুনকাদিরের প্রতিক্রিয়া উল্টো দিকে ইশারা করে: আয়াতটি পড়ে পাঠকের প্রথম কাজ নিজের হিসাব মিলিয়ে দেখা।"
          },
          {
            "en": "The two verses belong together. The first hands the unsettled argument to Allah by His names, and the Prophet's ﷺ night prayer adds a request to be guided in it now. The second shows that day arriving, with an offer too large to make and too late to matter, and a surprise left out of the wrongdoers' every sum. Between them lies today's work: to state the truth without needing to win, to ask for guidance where people differ, and to examine our deeds while the reckoning can still change.",
            "bn": "দুটি আয়াত একসঙ্গে পড়ার মতো। প্রথমটি অমীমাংসিত বিবাদ আল্লাহর নাম ধরে তাঁর হাতে তুলে দেয়। আর নবী ﷺ-এর রাতের দোয়া তাতে যোগ করে এখনই হিদায়াতের প্রার্থনা। দ্বিতীয়টি সেই দিনকে সামনে আনে। সেখানে এমন মুক্তিপণের প্রস্তাব, যা দেওয়ার সাধ্য কারও নেই, আর দিলেও বড্ড দেরি হয়ে গেছে। সঙ্গে এমন এক চমক, যা জুলুমকারীদের কোনো হিসাবেই ছিল না। এর মাঝখানে আজকের কাজ: জেতার জেদ ছাড়া সত্য কথা বলা, মতভেদের জায়গায় হিদায়াত চাওয়া, আর হিসাব বদলানোর সময় থাকতে থাকতেই নিজের আমল যাচাই করা।"
          }
        ]
      }
    ]
  },
  "39:49": {
    "sections": [
      {
        "h": {
          "en": "The Same Mouth, Twice",
          "bn": "একই মুখ, দুই সুর"
        },
        "p": [
          {
            "en": "The two verses before it stand at the Day of Resurrection: wrongdoers who would ransom themselves with the earth twice over, and the evil of what they earned appearing before them. Then the verse opens with fa and turns to an ordinary life. Fa-idha massa al-insana durrun da'ana: when harm touches man, he calls on Us. As-Sa'di reads it as a report of the state and nature of man, and names the harm as sickness, hardship or distress. In that moment, he says, the person calls insistently for relief.",
            "bn": "এর আগের দুই আয়াত দাঁড়িয়ে আছে কিয়ামতের দিনে। জালিমরা গোটা পৃথিবী আর তার সমান আরও কিছু দিয়ে নিজেদের ছাড়িয়ে নিতে চাইবে, আর তাদের কামাইয়ের মন্দ ফল সামনে এসে দাঁড়াবে। তারপর আয়াতটি 'ফা' দিয়ে শুরু হয়ে ফিরে আসে রোজকার জীবনে। ফা ইযা মাস্সাল ইনসানা দুররুন দা‘আনা: মানুষকে বিপদ ছুঁলে সে আমাকে ডাকে। সা'দী একে মানুষের অবস্থা ও স্বভাবের খবর হিসেবে পড়েন। বিপদ বলতে তিনি বোঝান অসুখ, কষ্ট বা দুশ্চিন্তা। সে মুহূর্তে, তাঁর ভাষায়, মানুষ নাছোড় হয়ে মুক্তি চাইতে থাকে।"
          },
          {
            "en": "Ibn Kathir describes the same person in harm: he humbles himself before Allah, turns to Him and calls on Him. At-Tabari has him calling for rescue from whatever harm has struck. Then the second moment: when Allah gives him a blessing, Ibn Kathir says, he transgresses and overreaches. The Muyassar and as-Sa'di use one phrase for the change: he turns back to his Lord as one who denies, and to His favour as one who disowns it. The verse sets both moments in a single sentence, so that the reader hears one voice change its tune.",
            "bn": "বিপদে পড়া এই মানুষের ছবি ইবন কাসীরও আঁকেন। সে আল্লাহর সামনে নত হয়, তাঁর দিকে ফেরে, তাঁকে ডাকে। তাবারীর ভাষায়, যে বিপদ তাকে ধরেছে তা থেকে উদ্ধার চেয়ে সে ডাকে। তারপর দ্বিতীয় মুহূর্ত। ইবন কাসীর বলেন, আল্লাহ যখন তাকে নি‘মাত দেন, সে সীমা ছাড়ায়, অবাধ্য হয়ে ওঠে। মুয়াসসার আর সা'দী এই বদলকে একই কথায় ধরেন: সে রবের প্রতি অকৃতজ্ঞ হয়ে ফেরে, আর তাঁর অনুগ্রহকে অস্বীকার করে। আয়াত দুই মুহূর্তকে এক বাক্যে বেঁধেছে, যাতে পাঠক শোনেন একই কণ্ঠ কীভাবে সুর বদলায়।"
          },
          {
            "en": "Surah az-Zumar has drawn this figure once already. 39:8 says that when harm touches man he calls on his Lord, turning to Him, and when He grants him a blessing he forgets what he used to call for and sets up rivals to Allah. That verse uses the same pair of verbs, massa and khawwala. Here the forgetting is given words. The man of 39:49 does not fall silent about the blessing. He explains it, and the explanation is the problem.",
            "bn": "সূরা যুমার এই মানুষের ছবি আগেও একবার এঁকেছে। ৩৯:৮ বলে, বিপদ ছুঁলে মানুষ রবের দিকে ফিরে তাঁকে ডাকে, আর তিনি নি‘মাত দিলে সে ভুলে যায় কীসের জন্য ডাকছিল, এবং আল্লাহর সমকক্ষ দাঁড় করায়। সেখানেও একই দুটি ক্রিয়া: মাস্সা আর খাওওয়ালা। এখানে সেই ভুলে যাওয়া মুখে কথা পেয়েছে। ৩৯:৪৯-এর মানুষ নি‘মাত নিয়ে চুপ করে থাকে না। সে তার ব্যাখ্যা দেয়, আর সমস্যাটা ওই ব্যাখ্যাতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Gift Marked From Us",
          "bn": "দানের গায়ে 'আমার পক্ষ থেকে'"
        },
        "p": [
          {
            "en": "Thumma idha khawwalnahu ni'matan minna: then when We grant him a blessing from Us. Mujahid, in at-Tabari's chain, glosses khawwalnahu simply as We gave him, and al-Baghawi says the same. At-Tabari fills in what the gift is: relief from the harm he was in, ease and plenty in place of hardship, health and well-being in place of sickness. The blessing in this verse is the answer to the prayer of its first clause. What the man calls his own achievement is the very thing he had begged for.",
            "bn": "সুম্মা ইযা খাওওয়ালনাহু নি‘মাতাম মিন্না: তারপর যখন আমি তাকে আমার পক্ষ থেকে নি‘মাত দিই। তাবারীর সনদে মুজাহিদ খাওওয়ালনাহু-র অর্থ করেন সোজা কথায়: আমি তাকে দিলাম। বাগাভীও একই কথা বলেন। দানটা কী, তাবারী তা খুলে বলেন। যে বিপদে সে ছিল তা থেকে মুক্তি, কষ্টের জায়গায় স্বচ্ছলতা ও প্রাচুর্য, অসুখের জায়গায় সুস্থতা ও নিরাপত্তা। অর্থাৎ এ আয়াতের নি‘মাত হলো তার প্রথম অংশের দো‘আরই জবাব। যে জিনিসকে লোকটি নিজের কৃতিত্ব বলছে, ঠিক সেটার জন্যই সে কিছুক্ষণ আগে কাকুতি-মিনতি করছিল।"
          },
          {
            "en": "Before the man is allowed to speak, the verse labels the gift: minna, from Us. Whatever he is about to say, the reader already knows where the blessing came from. As-Sa'di puts the same sequence in his gloss: We removed his harm and took away his hardship, and then he turned back denying. The giver acts in the first person throughout. The man speaks of himself in the passive, I was given it, and then fills the gap where the giver should be with something of his own.",
            "bn": "লোকটি মুখ খোলার আগেই আয়াত দানের গায়ে পরিচয় লিখে দেয়: মিন্না, আমার পক্ষ থেকে। সে যা-ই বলুক, নি‘মাত কোথা থেকে এসেছে পাঠক তা আগেই জেনে গেছেন। সা'দীর ব্যাখ্যাতেও একই ক্রম: আমি তার বিপদ সরিয়ে দিলাম, কষ্ট দূর করলাম, তারপর সে অস্বীকার করে ফিরে গেল। দাতা পুরো সময় নিজের মুখে বলছেন: আমি দিলাম, আমি সরালাম। আর লোকটি নিজের বেলায় দাতার নামই নেয় না: আমাকে দেওয়া হয়েছে। তারপর দাতার জায়গাটা সে ভরিয়ে দেয় নিজের কোনো গুণ দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Knowledge He Means",
          "bn": "কার জ্ঞানের দাবি"
        },
        "p": [
          {
            "en": "Qala innama utituhu 'ala 'ilm: he says, I have only been given it because of knowledge. The verse does not say whose knowledge, and the commentators give two main answers. The first makes it Allah's knowledge. Ibn Kathir paraphrases: because Allah knows that I deserve it; were I not someone special in Allah's sight, He would not have granted me this. At-Tabari reads it as knowledge from Allah that I am worthy of it, because of my standing and His pleasure with what I do.",
            "bn": "কালা ইন্নামা ঊতীতুহু ‘আলা ‘ইলম: সে বলে, এটা আমাকে দেওয়া হয়েছে কেবল জ্ঞানের ভিত্তিতে। কার জ্ঞান, আয়াত তা বলেনি। তাফসীরকারদের কাছে প্রধানত দুটি জবাব পাওয়া যায়। প্রথম জবাবে জ্ঞানটা আল্লাহর। ইবন কাসীর লোকটির কথা খুলে বলেন এভাবে: আল্লাহ জানেন আমি এর হকদার। আল্লাহর কাছে আমি বিশেষ কেউ না হলে তিনি আমাকে এটা দিতেন না। তাবারীর পাঠে কথাটা এমন: আল্লাহ জানেন আমি এর যোগ্য, আমার মর্যাদার কারণে, আর আমার আমলে তাঁর সন্তুষ্টির কারণে।"
          },
          {
            "en": "The Muyassar and al-Baghawi give the same reading in fewer words: knowledge from Allah that I am fit for it. As-Sa'di adds the reason the man would give: because I am honoured in His sight. On this reading the man has not forgotten Allah at all. He names Him, and then makes the gift a certificate of his own rank with Him. Al-Qurtubi reports one more version, introduced with it is said: I knew that if I was given this in the world, I must have a standing with Allah.",
            "bn": "মুয়াসসার আর বাগাভী একই পাঠ দেন আরও কম কথায়: আল্লাহ জানেন আমি এর উপযুক্ত। সা'দী জুড়ে দেন লোকটির সম্ভাব্য যুক্তি: কারণ আমি তাঁর কাছে সম্মানিত। এ পাঠে লোকটি আল্লাহকে মোটেই ভোলেনি। সে তাঁর নাম নেয়, তারপর দানটাকে বানিয়ে ফেলে তাঁর কাছে নিজের মর্যাদার সনদ। কুরতুবী 'বলা হয়' বলে আরেকটি রূপ আনেন: আমি জানতাম, দুনিয়াতে এটা পেলে বুঝতে হবে আল্লাহর কাছে আমার একটা স্থান আছে।"
          },
          {
            "en": "The second answer makes it the man's own knowledge. Al-Qurtubi reports from Qatada: knowledge I have of the ways of earning. As-Sa'di offers it as an alternative in the same sentence as the first: or knowledge of my own of the ways to obtain it. A third line, from al-Hasan in al-Qurtubi, splits the difference: by a knowledge that Allah taught me. The readings differ over whose knowledge it is. Whichever is taken, the verse gives all of them one reply, and the reply is not about knowledge at all.",
            "bn": "দ্বিতীয় জবাবে জ্ঞানটা লোকটির নিজের। কুরতুবী কাতাদা থেকে বর্ণনা করেন: উপার্জনের পথঘাট সম্পর্কে আমার যে জ্ঞান আছে, তার জোরে। সা'দী প্রথম পাঠের সঙ্গে একই বাক্যে এটিকে বিকল্প হিসেবে রাখেন: অথবা এটা অর্জনের উপায় সম্পর্কে আমার নিজের জ্ঞানের জোরে। তৃতীয় একটি কথা কুরতুবী আনেন হাসান থেকে, যা দুইয়ের মাঝামাঝি: আল্লাহ আমাকে যে জ্ঞান শিখিয়েছেন, তার জোরে। জ্ঞানটা কার, তা নিয়ে পাঠগুলো আলাদা। যে পাঠই ধরা হোক, আয়াত সবগুলোর একটাই জবাব দেয়, আর সে জবাব জ্ঞান নিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Goodness He Claims to Hold",
          "bn": "নিজের ভেতরের 'ভালো'"
        },
        "p": [
          {
            "en": "Some early glosses move the claim from knowledge to merit. Qatada, cited by at-Tabari, Ibn Kathir and al-Qurtubi, says: because of good that is in me. Mujahid, in at-Tabari's chain, says: because of an honour He gave me. Muqatil, in al-Baghawi, joins the two ideas: because of good that Allah knew to be in me. In each the man is quietly saying that the blessing was a reward for what he already was, so that what came to him from outside is treated as proof of something inside him.",
            "bn": "পূর্বসূরিদের কিছু ব্যাখ্যা দাবিটাকে জ্ঞান থেকে সরিয়ে আনে যোগ্যতায়। কাতাদা বলেন, তাবারী, ইবন কাসীর ও কুরতুবী তিনজনই তা এনেছেন: আমার ভেতরে যে ভালো আছে, তার কারণে। তাবারীর সনদে মুজাহিদ বলেন: তিনি আমাকে যে মর্যাদা দিয়েছেন, তার কারণে। বাগাভীতে মুকাতিল দুটি কথা মিলিয়ে বলেন: আমার ভেতরে যে ভালো আল্লাহ জানতেন, তার কারণে। প্রতিটি কথায় লোকটি চুপিচুপি বলছে, নি‘মাত ছিল তার আগে থেকে থাকা গুণের পুরস্কার। বাইরে থেকে যা এসেছে, তাকে সে ধরে নিচ্ছে ভেতরের কোনো কিছুর প্রমাণ।"
          },
          {
            "en": "At-Tabari's own paraphrase adds 'indi, with me, and explains it as in my estimation, as people say, you have done well in this, to my mind, meaning as far as I suppose and reckon. The word 'indi is not in this verse; it is in 28:78, in Qarun's mouth. The Qatada report at-Tabari cites uses it too. Either way, his gloss is telling. The claim of deserving rests on nothing firmer than the man's own guess about how Allah regards him.",
            "bn": "তাবারী নিজের ব্যাখ্যায় 'ইনদী' (আমার কাছে) শব্দটি যোগ করেন, আর তার অর্থ করেন: আমার বিবেচনায়। যেমন কেউ বলে, এ কাজে তুমি ভালো করেছ, আমার কাছে। মানে, আমি যতটুকু মনে করি ও হিসাব করি। ইনদী শব্দটি এ আয়াতে নেই। আছে ২৮:৭৮ আয়াতে, কারূনের মুখে। তাবারী কাতাদার যে বর্ণনা উদ্ধৃত করেন, তাতেও শব্দটি আছে। যেভাবেই হোক, তাঁর ব্যাখ্যাটা অর্থবহ। হকদার হওয়ার দাবির ভিত্তি এখানে লোকটির নিজের অনুমান ছাড়া কিছু নয়: আল্লাহ তাকে কোন চোখে দেখেন, সে নিজেই তা ধরে নিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Said Before, by Others",
          "bn": "এ কথা আগেও বলা হয়েছে"
        },
        "p": [
          {
            "en": "The next verse says it plainly: qad qalaha alladhina min qablihim, those before them had already said it, and what they used to earn availed them nothing. Ibn Kathir explains: the earlier nations said the same things and made the same claims; what they said was not right, and all they had gathered did not save them. 39:51 adds that the evil of what they earned struck them, and that those who do wrong among the people now addressed will be struck in the same way, unable to escape.",
            "bn": "পরের আয়াত সোজাসুজি বলে: কাদ কালাহাল্লাযীনা মিন কাবলিহিম, তাদের আগের লোকেরাও এ কথা বলেছিল, আর তাদের কামাই তাদের কোনো কাজে আসেনি। ইবন কাসীর ব্যাখ্যা করেন, আগের জাতিগুলোও একই কথা বলত, একই দাবি করত। তাদের কথা ঠিক ছিল না, আর যা কিছু তারা জমিয়েছিল তা তাদের বাঁচাতে পারেনি। ৩৯:৫১ যোগ করে, তাদের কামাইয়ের মন্দ ফল তাদের উপর পড়েছিল। আর এখন যাদের সম্বোধন করা হচ্ছে, তাদের মধ্যে যারা জুলুম করে, তাদের উপরও তেমনই পড়বে। তারা পালিয়ে বাঁচতে পারবে না।"
          },
          {
            "en": "Ibn Kathir compares the verse to Qarun's answer in 28:78, given when his people warned him not to exult: this has been given to me only because of knowledge I have. He adds 34:35, where the comfortable say: we have more wealth and children, and we will not be punished. The words recur almost unchanged across the Qur'an. A sentence that sounds like a private thought in one person's head has been said, nearly word for word, by people whose end the Qur'an has already told.",
            "bn": "ইবন কাসীর আয়াতটিকে মিলিয়ে দেখান ২৮:৭৮ আয়াতে কারূনের জবাবের সঙ্গে। তার কওম যখন তাকে অহংকারে মেতে উঠতে নিষেধ করল, সে বলেছিল: এটা আমাকে দেওয়া হয়েছে কেবল আমার কাছে থাকা জ্ঞানের জোরে। তিনি আরও আনেন ৩৪:৩৫, যেখানে সচ্ছল লোকেরা বলে: আমাদের ধনসম্পদ আর সন্তান বেশি, আমাদের শাস্তি হবে না। কুরআনে কথাগুলো ফিরে ফিরে আসে প্রায় একই রূপে। একজনের মনের গোপন ভাবনা বলে যে বাক্যকে মনে হয়, প্রায় হুবহু সেটাই বলেছে এমন লোকেরা, যাদের পরিণতির কথা কুরআন আগেই শুনিয়েছে।"
          },
          {
            "en": "This needs saying plainly. The verses describe a claim and what came of it for those who made it, as the text describes. They give no licence to point at any living person or community, wealthy or recovering from hardship, and declare their comfort a sign of ruin. The verse begins with al-insan, man, which takes in the reader. The fitting use of it is to listen for that sentence in one's own mouth.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতগুলো একটা দাবি আর দাবিদারদের পরিণতির কথা বলে, ঠিক যতটুকু পাঠে আছে ততটুকু। কোনো জীবিত মানুষ বা জনগোষ্ঠীর দিকে আঙুল তুলে তার স্বচ্ছলতাকে ধ্বংসের আলামত ঘোষণা করার অনুমতি এ আয়াত দেয় না, সে ধনী হোক বা সদ্য বিপদ কাটিয়ে উঠুক। আয়াত শুরু হয়েছে আল-ইনসান, মানুষ শব্দ দিয়ে, যার মধ্যে পাঠক নিজেও পড়েন। এর সঠিক ব্যবহার হলো নিজের মুখে ওই বাক্যটা শোনা যায় কি না, কান পেতে থাকা।"
          }
        ]
      },
      {
        "h": {
          "en": "He Versus She in Two Words",
          "bn": "দুই সর্বনামের রহস্য"
        },
        "p": [
          {
            "en": "A small grammatical turn in the verse has drawn comment. Ni'mah, blessing, is a feminine noun, yet the man says utituhu, I was given it, with a masculine pronoun. Al-Baghawi explains that the pronoun is masculine because what is meant by the blessing is the act of bestowing. Then Allah's reply switches: bal hiya fitnah, rather it is a trial, with the feminine hiya. Al-Qurtubi reports al-Farra': hiya is feminine to agree with fitnah, and bal huwa fitnah would also have been correct.",
            "bn": "আয়াতের ছোট্ট একটা ব্যাকরণগত মোড় নিয়ে আলোচনা হয়েছে। নি‘মাত শব্দটি স্ত্রীলিঙ্গ, অথচ লোকটি বলে ঊতীতুহু, পুংলিঙ্গ সর্বনাম দিয়ে: আমাকে এটা দেওয়া হয়েছে। বাগাভী ব্যাখ্যা করেন, সর্বনাম পুংলিঙ্গ কারণ নি‘মাত বলতে এখানে বোঝানো হয়েছে দান করার কাজটাকে। তারপর আল্লাহর জবাবে সর্বনাম বদলে যায়: বাল হিয়া ফিতনাহ, বরং এটা পরীক্ষা। এখানে স্ত্রীলিঙ্গ 'হিয়া'। কুরতুবী ফাররা থেকে বর্ণনা করেন: হিয়া স্ত্রীলিঙ্গ হয়েছে ফিতনাহ শব্দের সঙ্গে মিল রেখে। 'বাল হুয়া ফিতনাহ' বললেও শুদ্ধ হতো।"
          },
          {
            "en": "Al-Qurtubi also gives an-Nahhas's reading of the construction: rather, I gave it to him as a trial. But what exactly is the trial? At-Tabari, al-Qurtubi and al-Baghawi take hiya to be the blessing itself. Al-Baghawi records a second view, introduced with it is said: rather, the word he spoke is the trial. On that reading the test is not only in the gift but in the sentence he says about it. The verse leaves room for both, and a reader can feel the weight of each: what I am given tests me, and so does what I say once I have it.",
            "bn": "কুরতুবী এই গঠনের ব্যাপারে নাহহাসের পাঠও আনেন: বরং আমি তাকে এটা দিয়েছি পরীক্ষা হিসেবে। কিন্তু পরীক্ষাটা ঠিক কী? তাবারী, কুরতুবী ও বাগাভী 'হিয়া' বলতে নি‘মাতটাকেই বোঝেন। বাগাভী 'বলা হয়' বলে দ্বিতীয় একটি মত আনেন: বরং সে যে কথাটা বলল, সেটাই পরীক্ষা। এ পাঠে পরীক্ষা শুধু দানের মধ্যে নয়, দান নিয়ে বলা কথাটার মধ্যেও। আয়াতে দুটোরই জায়গা আছে, আর পাঠক দুটোরই ভার টের পান। যা আমাকে দেওয়া হয়, তা আমাকে যাচাই করে। আর পাওয়ার পর আমি যা বলি, সেটাও করে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Trial Already Known",
          "bn": "আগে থেকেই জানা পরীক্ষা"
        },
        "p": [
          {
            "en": "Ibn Kathir paraphrases the reply: the matter is not as they claimed; We granted him this blessing to test him in it, whether he would obey or disobey, though We knew that beforehand. At-Tabari calls the giving after harm a bala', a trial We tried them with, and a test We tested them with. Qatada, in his chain, reduces fitnah to one word: bala'. The trial, on Ibn Kathir's wording, does not tell Allah something He did not know. It brings out in the man what Allah already knew.",
            "bn": "ইবন কাসীর জবাবটা খুলে বলেন এভাবে: ব্যাপারটা তারা যেমন দাবি করেছে তেমন নয়। আমি তাকে এ নি‘মাত দিয়েছি তাকে এর মধ্যে পরীক্ষা করতে: সে আনুগত্য করে, না নাফরমানি। অথচ সেটা আমার আগে থেকেই জানা। তাবারী বিপদের পরে দেওয়া এই দানকে বলেন বালা, এমন এক পরীক্ষা যা দিয়ে আমি তাদের পরখ করেছি। তাঁর সনদে কাতাদা ফিতনাহ-কে একটি শব্দে বোঝান: বালা। ইবন কাসীরের কথা অনুযায়ী, এ পরীক্ষা আল্লাহকে নতুন কিছু জানায় না। আল্লাহ যা আগে থেকেই জানতেন, পরীক্ষাটা মানুষের ভেতর থেকে তা-ই বের করে আনে।"
          },
          {
            "en": "The Muyassar and as-Sa'di name the question the test asks: Allah tries His servants with it to see who thanks Him and who is ungrateful. The Muyassar calls it an examination in gratitude for blessings. Al-Baghawi and the Muyassar both use a sharper word as well, istidraj: a leading on by degrees, in which the gift keeps coming while the one who receives it drifts further away. So the same blessing can be the start of a person's thanks or the first step of being drawn on, and nothing in the blessing itself says which.",
            "bn": "মুয়াসসার আর সা'দী পরীক্ষার প্রশ্নটা কী, তা স্পষ্ট বলেন: আল্লাহ এর দ্বারা বান্দাদের পরীক্ষা করেন, দেখেন কে তাঁর শোকর করে আর কে নাশোকরি করে। মুয়াসসার একে বলে নি‘মাতের শোকর আদায়ের পরীক্ষা। বাগাভী আর মুয়াসসার দুজনেই আরও কড়া একটি শব্দও ব্যবহার করেন: ইসতিদরাজ। মানে ধাপে ধাপে টেনে নেওয়া, যেখানে দান আসতেই থাকে আর গ্রহীতা ক্রমশ দূরে সরে যায়। একই নি‘মাত তাই কারও শোকরের শুরু হতে পারে, আবার কাউকে টেনে নেওয়ার প্রথম ধাপও হতে পারে। কোনটা, নি‘মাতের গায়ে তা লেখা থাকে না।"
          },
          {
            "en": "As-Sa'di explains why this is so easily missed. Because most do not know, he says, they count the trial as a gift, and they confuse what is purely good with what may become a means to good or to evil. On this reading, wealth, health and relief are not pure good; each can become a means either way. That is exactly what the word fitnah names: a door that opens, with the one who walks through it deciding where it leads.",
            "bn": "ব্যাপারটা এত সহজে কেন চোখ এড়িয়ে যায়, সা'দী তা ব্যাখ্যা করেন। অধিকাংশ মানুষ জানে না বলে তারা পরীক্ষাকেই উপহার মনে করে। যা নিখাদ কল্যাণ, আর যা কল্যাণ বা অকল্যাণ দুটোরই উপায় হতে পারে, এ দুইকে তারা গুলিয়ে ফেলে। এ পাঠে ধন, স্বাস্থ্য আর বিপদমুক্তি নিখাদ কল্যাণ নয়। প্রতিটিই দুই দিকের উপায় হতে পারে। ফিতনাহ শব্দটি ঠিক এ কথাই বলে: একটা দরজা খুলে যায়, আর যে ভেতর দিয়ে হেঁটে যায় সে-ই ঠিক করে দরজা তাকে কোথায় নেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Knowing Why It Came",
          "bn": "কেন এল, তা না জানা"
        },
        "p": [
          {
            "en": "Wa-lakinna aktharahum la ya'lamun: but most of them do not know. At-Tabari says what they do not know: for what reason they were given it, and he puts their not knowing down to ignorance and poor judgement. Al-Qurtubi says they do not know that being given wealth is a test. Ibn Kathir draws the line back to the claim: that is why they say what they say. The verse that began with a man boasting of knowledge ends by saying that knowledge is the one thing most people in his place lack.",
            "bn": "ওয়া লাকিন্না আকসারাহুম লা ইয়া‘লামূন: কিন্তু তাদের অধিকাংশই জানে না। কী জানে না, তাবারী তা বলেন: কোন কারণে তাদের এটা দেওয়া হয়েছে। আর এই না-জানার কারণ হিসেবে তিনি দেখান তাদের অজ্ঞতা ও বিচারবুদ্ধির দুর্বলতা। কুরতুবী বলেন, তারা জানে না যে ধনসম্পদ দেওয়াটাই একটা পরীক্ষা। ইবন কাসীর রেখাটা টেনে নিয়ে যান লোকটির দাবির কাছে: এ কারণেই তারা যা বলে তা বলে। যে আয়াত শুরু হয়েছিল জ্ঞানের বড়াই দিয়ে, তা শেষ হয় এ কথা বলে যে, এমন অবস্থায় অধিকাংশ মানুষের ঠিক জ্ঞানটাই নেই।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a sound hadith to it. What the verse asks of a reader is plain enough without one. When ease returns after hardship, name the giver before naming any cause, and say the gift is from Allah in the same voice that begged Him for it. Skill and effort are real, but they were given too. Treat the blessing as a question still open, and let gratitude be the answer, said aloud and then lived.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। তা ছাড়াও আয়াত পাঠকের কাছে কী চায়, তা যথেষ্ট স্পষ্ট। কষ্টের পরে স্বস্তি ফিরে এলে কোনো উপায়ের নাম নেওয়ার আগে দাতার নাম নিন। যে কণ্ঠে তাঁর কাছে কাকুতি করেছিলেন, সেই কণ্ঠেই বলুন, এটা আল্লাহর দান। দক্ষতা আর পরিশ্রম সত্যিই আছে, কিন্তু সেগুলোও তো দেওয়া জিনিস। নি‘মাতকে ভাবুন একটা খোলা প্রশ্ন হিসেবে, আর তার জবাব দিন শোকর দিয়ে: আগে মুখে, তারপর জীবনে।"
          }
        ]
      }
    ]
  },
  "39:51": {
    "sections": [
      {
        "h": {
          "en": "One Phrase in Two Tenses",
          "bn": "এক কথা, দুই কাল"
        },
        "p": [
          {
            "en": "The verse closes a short argument. In 39:49 a man rescued from harm says of the blessing that followed: I have only been given it because of knowledge. 39:50 answers that those before them had already said it, and what they used to earn availed them nothing. Then 39:51 opens with fa, so: fa-asabahum sayyi'atu ma kasabu, so the evils of what they earned struck them. The verse is fifteen Arabic words long, and its central phrase, sayyi'atu ma kasabu, the evils of what they earned, is said in it twice.",
            "bn": "আয়াতটি ছোট্ট এক তর্কের শেষ কথা। ৩৯:৪৯ আয়াতে বিপদ থেকে রেহাই পাওয়া এক মানুষ পরে পাওয়া নিয়ামত সম্পর্কে বলে: এটা আমাকে দেওয়া হয়েছে কেবল জ্ঞানের জোরে। ৩৯:৫০ জবাব দেয়, তাদের আগের লোকেরাও এ কথা বলেছিল, আর তারা যা কামাত তা তাদের কোনো কাজে আসেনি। এরপর ৩৯:৫১ শুরু হয় 'ফা' দিয়ে, অর্থাৎ 'ফলে': ফাআসাবাহুম সাইয়িআতু মা কাসাবূ, ফলে তাদের কামাইয়ের মন্দ তাদের আঘাত করল। আরবিতে আয়াতটি পনেরো শব্দের। আর এর মূল কথাটি, সাইয়িআতু মা কাসাবূ, অর্থাৎ যা তারা কামিয়েছে তার মন্দ, এতে এসেছে দুবার।"
          },
          {
            "en": "The two occurrences differ in time and in target. The first has a past verb, asabahum, it struck them, and its subject is the earlier peoples. The second has a future verb, sa-yusibuhum, it will strike them, and its subject is alladhina zalamu min ha'ula', those of these present people who do wrong. A third clause closes the verse: wa-ma hum bi-mu'jizin, and they will not escape. What already happened is set down as the evidence for what will happen, and the last clause shuts the only door the listeners might have hoped for.",
            "bn": "দুই জায়গায় কথাটির কাল আলাদা, লক্ষ্যও আলাদা। প্রথমবার ক্রিয়াটি অতীত: আসাবাহুম, তাদের আঘাত করেছিল। এখানে তারা মানে আগের জাতিগুলো। দ্বিতীয়বার ক্রিয়াটি ভবিষ্যৎ: সাইউসীবুহুম, তাদের আঘাত করবে। এখানে তারা মানে আল্লাযীনা যালামূ মিন হা-উলা-ই, অর্থাৎ এখনকার এই লোকদের মধ্যে যারা জুলুম করে। শেষে আরেকটি বাক্যাংশ আয়াতটি বন্ধ করে: ওয়ামা হুম বিমু'জিযীন, তারা পালিয়ে বাঁচতে পারবে না। আয়াতটি অতীতের ঘটনাকে সামনে আনে ভবিষ্যতের প্রমাণ হিসেবে। আর শেষ বাক্যাংশটি বন্ধ করে দেয় সেই একমাত্র দরজা, যেদিক দিয়ে বেরিয়ে যাওয়ার আশা শ্রোতারা করতে পারত।"
          }
        ]
      },
      {
        "h": {
          "en": "Hastened in This World",
          "bn": "দুনিয়াতেই আগাম সাজা"
        },
        "p": [
          {
            "en": "At-Tabari reads the first clause as a report about the past. Those of the bygone nations who said this saying, he explains, were struck by the wabal of the evils they earned among their deeds, the heavy outcome they brought on themselves, and they were hastened with disgrace in the abode of this world. The Muyassar repeats his gloss almost word for word: they were hastened with disgrace in the life of this world. On this reading the first striking did not wait for the Day of Resurrection. It came early, while those people were still in the world.",
            "bn": "তাবারী প্রথম বাক্যাংশটিকে অতীতের খবর হিসেবে পড়েন। তাঁর ব্যাখ্যায়, বিগত জাতিগুলোর যারা এ কথা বলেছিল, তাদের উপর পড়েছিল তাদের মন্দ আমলের ওয়াবাল, অর্থাৎ নিজেদের ডেকে আনা ভারী পরিণাম। আর দুনিয়ার ঘরেই তাদের উপর তড়িঘড়ি লাঞ্ছনা নেমে এসেছিল। মুয়াসসার প্রায় হুবহু তাঁর কথাই বলে: দুনিয়ার জীবনেই দ্রুত তাদের লাঞ্ছনায় ফেলা হয়েছিল। এই পাঠে প্রথম আঘাতটি কিয়ামত দিবসের অপেক্ষায় থাকেনি। সে লোকেরা দুনিয়াতে থাকতেই তা আগেভাগে এসে পড়েছিল।"
          },
          {
            "en": "At-Tabari's example is Qarun, who answered his admonishers with the same claim and whom the earth swallowed with his house (28:81); Ibn Kathir points to the same man in 28:76 to 28:78 and to 34:35, and the story is told at 39:49. What deserves notice here is how at-Tabari names the cause. The earlier peoples were struck, he says, for their saying it, and the later ones will be struck as those were. In his reading the sentence of 39:49 is no harmless boast. Saying it is part of what brought the striking.",
            "bn": "তাবারীর উদাহরণ কারূন। উপদেশ শুনে সেও একই দাবি করেছিল, আর জমিন তাকে তার বাড়িসহ গিলে নিয়েছিল (২৮:৮১)। ইবন কাসীরও একই লোকের দিকে ইঙ্গিত করেন ২৮:৭৬ থেকে ২৮:৭৮ আয়াতে, সঙ্গে ৩৪:৩৫ আয়াতের দিকেও। সে কাহিনি বলা হয়েছে ৩৯:৪৯-এর আলোচনায়। এখানে লক্ষ করার বিষয় হলো, তাবারী কারণটা কীভাবে বলেন। তাঁর কথায়, আগের লোকেরা আঘাত পেয়েছিল কথাটা মুখে আনার কারণে, আর পরের লোকেরাও আঘাত পাবে ঠিক তাদের মতোই। তাঁর পাঠে ৩৯:৪৯-এর বাক্যটি নিছক নিরীহ বড়াই নয়। ওই কথা বলাটাও আঘাত ডেকে আনার কারণগুলোর মধ্যে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Recompense Named Evil",
          "bn": "যে প্রতিফলের নামও মন্দ"
        },
        "p": [
          {
            "en": "Read literally, the clause says that the evils themselves struck them. A misdeed is something a person does, so the commentators supply the word the verse leaves unspoken. Al-Qurtubi: the recompense of the evils of their deeds. Al-Baghawi: their recompense, meaning the punishment. At-Tabari and the Muyassar use wabal, the evil consequence. Al-Qurtubi also states the rule behind the wording: the recompense of an evil may itself be called an evil. The punishment is given the name of the act that earned it, and so the verse can say that the evils struck them.",
            "bn": "আক্ষরিক অর্থে বাক্যটি বলছে, মন্দ কাজগুলো নিজেরাই তাদের আঘাত করল। অথচ মন্দ কাজ তো মানুষ নিজে করে। তাই তাফসীরকারেরা আয়াতের না-বলা শব্দটি জুড়ে দেন। কুরতুবী বলেন: তাদের মন্দ আমলের প্রতিফল। বাগাভী বলেন: তার প্রতিফল, মানে আযাব। তাবারী ও মুয়াসসার আনেন ওয়াবাল শব্দটি, অর্থাৎ মন্দ পরিণাম। শব্দচয়নের পেছনের নিয়মটাও কুরতুবী বলে দেন: মন্দের প্রতিফলকেও কখনো মন্দ বলা হয়। শাস্তি পায় সেই কাজেরই নাম, যে কাজ তাকে ডেকে এনেছে। তাই আয়াত বলতে পারে, মন্দগুলোই তাদের আঘাত করল।"
          },
          {
            "en": "As-Sa'di takes a different route to the same place. Sayyi'at in this position, he says, means punishments, and his reason rests on the word's own root: because they tasu', they distress a person and grieve him. The deed was evil in what it was; the result is evil in how it feels to the person it reaches. On his gloss a single word covers both, the act seen from outside and the consequence felt from within.",
            "bn": "সা'দী একই জায়গায় পৌঁছান অন্য পথে। তাঁর মতে এ জায়গায় সাইয়িআত মানে শাস্তিসমূহ। তাঁর দেওয়া কারণটি দাঁড়িয়ে আছে শব্দের মূল ধাতুর উপরেই: কারণ এগুলো মানুষকে 'তাসূউ', অর্থাৎ কষ্ট দেয়, দুঃখে ফেলে। কাজটা মন্দ ছিল তার নিজের স্বভাবে। আর পরিণামটা মন্দ এই হিসেবে যে, যার উপর পড়ে তার কাছে তা কষ্টের। তাঁর ব্যাখ্যায় একই শব্দ দুটোকেই ধরে রাখে: বাইরে থেকে দেখা কাজ, আর ভেতর থেকে টের পাওয়া পরিণাম।"
          },
          {
            "en": "The Qur'an uses this naming openly in 42:40: the recompense of an evil is an evil like it. Al-Qurtubi does not cite that verse here, but it shows the usage he describes. For a reader the effect is sobering. The verse does not present what struck the earlier peoples as something foreign that fell on them from outside. It calls it by the name of their own deeds, as though what they had sent out had come back to the door it left from.",
            "bn": "কুরআন এই নামকরণ খোলাখুলি করেছে ৪২:৪০ আয়াতে: মন্দের প্রতিফল তারই মতো মন্দ। কুরতুবী এখানে সে আয়াতের উল্লেখ করেননি, তবে তিনি যে ব্যবহারের কথা বলেন, আয়াতটি তারই নমুনা। পাঠকের জন্য ব্যাপারটা ভাবনার। আগের জাতিগুলোর উপর যা পড়েছিল, আয়াত তাকে বাইরে থেকে এসে পড়া অচেনা কিছু হিসেবে দেখায় না। তাকে ডাকে তাদেরই আমলের নামে, যেন তারা যা পাঠিয়েছিল, তা ঘুরে এসে দাঁড়িয়েছে সেই দরজাতেই, যেখান থেকে বেরিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Harvests of One Verb",
          "bn": "এক ক্রিয়ার দুই ফসল"
        },
        "p": [
          {
            "en": "The verb kasaba, to earn, links the verse to the one before it. 39:50 says that ma kanu yaksibun, what they used to earn, availed them nothing, and Ibn Kathir explains it as all that they had gathered: it did not save them. 39:51 says that the evils of ma kasabu, what they earned, struck them, and at-Tabari and the Muyassar specify what kind of earning that is: min al-a'mal, of deeds. The same root carries two harvests in two verses. The earning they counted on, what they had piled up, did nothing for them. The earning they never counted reached them.",
            "bn": "কাসাবা, অর্থাৎ কামানো, এই ক্রিয়াটি আয়াতটিকে আগের আয়াতের সঙ্গে জুড়ে দেয়। ৩৯:৫০ বলে, মা কানূ ইয়াকসিবূন, তারা যা কামাত, তা তাদের কোনো কাজে আসেনি। ইবন কাসীর এর ব্যাখ্যা দেন: যা কিছু তারা জমিয়েছিল, তা তাদের বাঁচাতে পারেনি। ৩৯:৫১ বলে, মা কাসাবূ, তারা যা কামিয়েছে, তার মন্দ তাদের আঘাত করল। এখানে তাবারী ও মুয়াসসার স্পষ্ট করে দেন কোন কামাইয়ের কথা: মিনাল আ'মাল, আমলের কামাই। দুটি আয়াতে একই ধাতু দুই রকম ফসলের কথা বলে। যে কামাইয়ের উপর তারা ভরসা করেছিল, সেই জমানো সম্পদ কিছুই করতে পারল না। আর যে কামাইয়ের হিসাব তারা কখনো করেনি, সেটাই এসে তাদের ধরল।"
          },
          {
            "en": "The phrase also reaches further back. 39:48, speaking of the Day of Resurrection, says wa-bada lahum sayyi'atu ma kasabu: the evils of what they earned will appear to them. So within four verses the same three words occur three times. On that Day they appear; in the past they struck; for the wrongdoers now addressed they will strike. The man of 39:49 claimed his gain as his own work. The passage replies that a person's real earnings are what he did, and that these, unlike his wealth, do not stay behind.",
            "bn": "কথাটি আরও পেছনেও পৌঁছায়। ৩৯:৪৮ আয়াত কিয়ামত দিবসের কথা বলতে গিয়ে বলে, ওয়া বাদা লাহুম সাইয়িআতু মা কাসাবূ: তাদের কামাইয়ের মন্দ সেদিন তাদের সামনে প্রকাশ হয়ে পড়বে। অর্থাৎ চারটি আয়াতের মধ্যে একই তিনটি শব্দ এসেছে তিনবার। সেদিন সেগুলো প্রকাশ পাবে, অতীতে সেগুলো আঘাত করেছিল, আর এখন যাদের সম্বোধন করা হচ্ছে তাদের জালিমদের সেগুলো আঘাত করবে। ৩৯:৪৯-এর মানুষটি নিজের লাভকে নিজের কৃতিত্ব বলে দাবি করেছিল। এই আয়াতগুলোর জবাব: মানুষের আসল কামাই তার আমল। আর ধনসম্পদের মতো তা পেছনে পড়ে থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Of These, the Ones Who Wronged",
          "bn": "এদের মধ্যে যারা জুলুম করেছে"
        },
        "p": [
          {
            "en": "Who are alladhina zalamu min ha'ula', those who did wrong of these? At-Tabari makes the clause Allah's address to His Prophet ﷺ: those who disbelieved in Allah, O Muhammad, of your people, wronged themselves and said this saying. The Muyassar keeps the address: those of your people, O Messenger, who wronged themselves and said this saying. Al-Baghawi says that here Allah threatens the disbelievers of Makkah. Ibn Kathir glosses ha'ula' simply as those being addressed, and adds that it will strike them just as it struck the earlier ones.",
            "bn": "আল্লাযীনা যালামূ মিন হা-উলা-ই, এদের মধ্যে যারা জুলুম করেছে, তারা কারা? তাবারী বাক্যটিকে পড়েন নবী ﷺ-এর প্রতি আল্লাহর সম্বোধন হিসেবে: হে মুহাম্মাদ, তোমার কওমের যারা আল্লাহকে অস্বীকার করেছে, নিজেদের উপর জুলুম করেছে আর এ কথা বলেছে। মুয়াসসারও সম্বোধনটা রাখে: হে রাসূল, তোমার কওমের যারা নিজেদের উপর জুলুম করেছে আর এ কথা বলেছে। বাগাভী বলেন, এখানে আল্লাহ মক্কার কাফিরদের শাস্তির হুমকি দিচ্ছেন। ইবন কাসীর হা-উলা-ই শব্দের ব্যাখ্যা দেন শুধু এটুকু: যাদের সম্বোধন করা হচ্ছে। আর যোগ করেন, আগের লোকদের যেমন আঘাত করেছিল, তেমনি এদেরও করবে।"
          },
          {
            "en": "Al-Qurtubi defines the wrong: zalamu means ashraku, they associated partners with Allah, and he places them min ha'ula'i al-umma, of this umma. As-Suddi, in a report at-Tabari cites in support of his own reading, divides the two verses the same way: those before them are the past nations, and those who did wrong of these are of the umma of Muhammad ﷺ. Each reading ties the threat to a wrong: disbelief, association of partners, or the saying itself. The verse narrows it with min, of: not these people as a whole, but those of them who did wrong.",
            "bn": "কুরতুবী জুলুমের সংজ্ঞা দেন: যালামূ মানে আশরাকূ, তারা আল্লাহর সঙ্গে শরিক করেছে। আর তাদের অবস্থান বলেন মিন হা-উলা-ইল উম্মাহ, এই উম্মাহর মধ্য থেকে। তাবারী নিজের পাঠের সমর্থনে সুদ্দীর যে বর্ণনা আনেন, তাতেও দুটি আয়াত একইভাবে ভাগ করা: তাদের আগের লোকেরা মানে বিগত জাতিগুলো, আর এদের মধ্যে যারা জুলুম করেছে তারা মুহাম্মাদ ﷺ-এর উম্মাহর মধ্য থেকে। প্রতিটি পাঠ হুমকিটিকে বেঁধে দেয় কোনো না কোনো জুলুমের সঙ্গে: কুফর, শিরক, কিংবা ওই কথাটাই। আয়াত নিজেও 'মিন' দিয়ে পরিধি ছোট করে আনে। গোটা জনগোষ্ঠী নয়, কেবল তাদের মধ্যে যারা জুলুম করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hunger, the Sword, Badr",
          "bn": "ক্ষুধা, তরবারি আর বদর"
        },
        "p": [
          {
            "en": "How would the threat be carried out? At-Tabari answers with what he took to be its fulfilment. They will not escape, he says, but it will strike them, the way of Allah with those who passed on before, and you will not find any change in the way of Allah (33:62). Then: so He did that to them; He brought His disgrace down on them in the near term of this world, and killed them by the sword on the day of Badr. Al-Qurtubi names the means without naming an event: they will be struck by hunger and the sword.",
            "bn": "হুমকিটা বাস্তবে কীভাবে ঘটবে? তাবারী জবাব দেন সেই ঘটনা দিয়ে, যাকে তিনি এর বাস্তবায়ন মনে করেন। তাঁর কথায়, তারা পালাতে পারবে না, বরং তা তাদের আঘাত করবে। আগে যারা গত হয়েছে তাদের ক্ষেত্রে এটাই আল্লাহর রীতি, আর আল্লাহর রীতিতে তুমি কোনো পরিবর্তন পাবে না (৩৩:৬২)। তারপর তিনি বলেন: আল্লাহ তাদের সঙ্গে তা-ই করলেন। দুনিয়াতেই অচিরে তাদের উপর নিজের লাঞ্ছনা নামালেন, আর বদরের দিনে তরবারি দিয়ে তাদের হত্যা করলেন। কুরতুবী কোনো ঘটনার নাম না নিয়ে কেবল মাধ্যমের কথা বলেন: ক্ষুধা আর তরবারি দিয়ে তারা আঘাত পাবে।"
          },
          {
            "en": "These are the commentators' own applications, and they should be read as theirs: Badr is at-Tabari's reading of the threat, and hunger and the sword are al-Qurtubi's. This needs saying plainly. The verse describes what the text describes: earlier peoples struck for what they earned, and a warning to the wrongdoers among those the Prophet ﷺ addressed. It licenses nothing against any living person or community. It gives no one the right to point at a flood, a sickness, a war or a poverty falling on any people today and pronounce it the evil of what they earned.",
            "bn": "এগুলো তাফসীরকারদের নিজস্ব প্রয়োগ, আর তাঁদের নামেই সেগুলো পড়তে হবে। বদরের কথা তাবারীর পাঠ, ক্ষুধা আর তরবারির কথা কুরতুবীর। কথাটা সোজাসুজি বলা দরকার। আয়াতটি ঠিক ততটুকুই বর্ণনা করে, যতটুকু পাঠে আছে: আগের জাতিগুলো তাদের কামাইয়ের কারণে আঘাত পেয়েছিল, আর নবী ﷺ যাদের সম্বোধন করেছিলেন, তাদের জালিমদের প্রতি এসেছিল সতর্কবাণী। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আজ কোনো জাতির উপর বন্যা, রোগ, যুদ্ধ বা দারিদ্র্য নেমে এলে তার দিকে আঙুল তুলে 'এ তাদের কামাইয়ের মন্দ' বলে রায় দেওয়ার অধিকার এটি কাউকে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Race Already Decided",
          "bn": "যে দৌড়ের ফল আগেই জানা"
        },
        "p": [
          {
            "en": "Wa-ma hum bi-mu'jizin: and they will not escape. At-Tabari spells it out as flight: they will not slip away from their Lord or outrun Him, fleeing in the land from His punishment when it comes down on them. The Muyassar and al-Qurtubi use the same pair of words: they are not getting away from Allah, nor getting ahead of Him. The English abridgement of Ibn Kathir renders it: they will never be able to escape. The picture in each gloss is a race, and the verse announces its result before anyone has started running.",
            "bn": "ওয়ামা হুম বিমু'জিযীন: তারা পালিয়ে বাঁচতে পারবে না। তাবারী একে পালানোর ছবিতে খুলে বলেন: তাদের উপর আযাব নেমে এলে জমিনে ছুটে পালিয়ে তারা তাদের রবের হাত ফসকে যেতে পারবে না, তাঁকে পেছনে ফেলে এগিয়েও যেতে পারবে না। মুয়াসসার ও কুরতুবী একই শব্দজোড়া ব্যবহার করেন: তারা আল্লাহকে এড়িয়ে যেতে পারবে না, তাঁকে ছাড়িয়েও যেতে পারবে না। ইবন কাসীরের ইংরেজি সংক্ষেপে এর অনুবাদ: তারা কখনোই পালাতে পারবে না। প্রতিটি ব্যাখ্যায় ছবিটা দৌড়ের। আর কেউ দৌড় শুরু করার আগেই আয়াত তার ফল ঘোষণা করে দেয়।"
          },
          {
            "en": "Al-Baghawi gives a reason instead of a synonym: they are not escaping, because their return is to Allah. His gloss moves the question. It is no longer whether a person can run fast enough or far enough, but where every road he takes comes out. Escape needs a place beyond reach, somewhere the road does not lead back. On al-Baghawi's reading there is no such place, because every path ends in the return to Him, however long it seems to run.",
            "bn": "বাগাভী সমার্থক শব্দ না দিয়ে কারণ দেখান: তারা পালাতে পারবে না, কারণ তাদের ফিরে যাওয়া আল্লাহরই কাছে। তাঁর ব্যাখ্যা প্রশ্নটাকেই সরিয়ে দেয়। প্রশ্ন আর এটা থাকে না যে মানুষ কত জোরে বা কত দূরে দৌড়াতে পারে। প্রশ্ন হয়ে দাঁড়ায়, সে যে পথই ধরুক, সে পথ গিয়ে শেষ হয় কোথায়। পালাতে হলে এমন জায়গা চাই, যা নাগালের বাইরে, যেখান থেকে পথ আর ফিরে আসে না। বাগাভীর পাঠে এমন কোনো জায়গা নেই। পথ যত লম্বাই মনে হোক, প্রতিটি পথ শেষ হয় তাঁর কাছে ফিরে যাওয়ায়।"
          },
          {
            "en": "As-Sa'di's comment joins the verse's two halves: they are no better than those, and no immunity was written for them in the scriptures. His wording follows 54:43: are your disbelievers better than those, or do you have an immunity in the scriptures? The earlier peoples were struck for what they earned. The later ones have no different nature and no written exemption, so nothing sets them apart from the same outcome. The past clause becomes a mirror held up to the future one.",
            "bn": "সা'দীর মন্তব্য আয়াতের দুই অংশকে জোড়া দেয়: তারা ওদের চেয়ে ভালো নয়, আর আসমানি কিতাবগুলোতে তাদের জন্য কোনো দায়মুক্তি লেখা হয়নি। তাঁর কথাগুলো ৫৪:৪৩ আয়াতের শব্দ অনুসরণ করে: তোমাদের কাফিররা কি ওদের চেয়ে ভালো, নাকি কিতাবগুলোতে তোমাদের জন্য দায়মুক্তি লেখা আছে? আগের লোকেরা তাদের কামাইয়ের জন্য আঘাত পেয়েছিল। পরের লোকদের স্বভাবও আলাদা নয়, তাদের হাতে লিখিত ছাড়পত্রও নেই। তাই একই পরিণাম থেকে তাদের আলাদা করে রাখার মতো কিছু নেই। অতীতের বাক্যাংশটি এভাবে ভবিষ্যতের বাক্যাংশের সামনে আয়না হয়ে দাঁড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Provision, Then an Open Door",
          "bn": "রিযিক, তারপর খোলা দরজা"
        },
        "p": [
          {
            "en": "The verse after it, 39:52, asks: do they not know that Allah extends provision for whom He wills and restricts it? Ibn Kathir explains: He gives plenty to some and restricts the provision of others, and in that is a lesson and a proof. Read after 39:51, the question removes the ground the claim of 39:49 stood on. Wealth was never a certificate of merit, since provision widens and narrows by His will. Nor is a delay before the consequence the immunity that, in as-Sa'di's words, was never written for them.",
            "bn": "পরের আয়াত, ৩৯:৫২, প্রশ্ন করে: তারা কি জানে না, আল্লাহ যার জন্য ইচ্ছা রিযিক প্রশস্ত করেন আর যার জন্য ইচ্ছা সংকুচিত করেন? ইবন কাসীর ব্যাখ্যা করেন: তিনি কাউকে প্রচুর দেন, কারও রিযিক সীমিত রাখেন, আর এতে আছে শিক্ষা ও প্রমাণ। ৩৯:৫১-এর পরে প্রশ্নটি পড়লে ৩৯:৪৯-এর দাবির পায়ের নিচের মাটি সরে যায়। সম্পদ কখনো যোগ্যতার সনদ ছিল না, কারণ রিযিক বাড়ে-কমে তাঁরই ইচ্ছায়। আর পরিণাম আসতে দেরি হওয়াও সেই দায়মুক্তি নয়, সা'দীর ভাষায় যা তাদের জন্য কখনো লেখা হয়নি।"
          },
          {
            "en": "The passage does not end on the threat. Two verses later, 39:53 calls on those who have transgressed against themselves not to despair of Allah's mercy, and 39:54 and 39:55 urge a return to Him before the punishment comes. The same audience that hears it will strike them is told, almost at once, how to turn back. None of the commentaries fetched for this verse attaches a hadith to it, and none is needed to see the shape of the passage: a warning, with the door still open behind it.",
            "bn": "আয়াতগুলো হুমকিতে এসে থেমে যায় না। দুই আয়াত পরেই ৩৯:৫৩ ডাক দেয়, যারা নিজেদের উপর বাড়াবাড়ি করেছে তারা যেন আল্লাহর রহমত থেকে নিরাশ না হয়। আর ৩৯:৫৪ ও ৩৯:৫৫ তাগিদ দেয়, আযাব আসার আগেই তাঁর দিকে ফিরে এসো। যে শ্রোতারা শুনল 'তাদের আঘাত করবে', তাদেরকেই প্রায় সঙ্গে সঙ্গে ফেরার পথ দেখিয়ে দেওয়া হলো। এ আয়াতের জন্য যে তাফসীরগুলো সংগ্রহ করা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি। আর আয়াতগুলোর গড়ন বুঝতে হাদীসের দরকারও পড়ে না: সামনে সতর্কবাণী, পেছনে তখনো খোলা দরজা।"
          },
          {
            "en": "The verse's own audience was the people of the Prophet's ﷺ time, and on at-Tabari's reading the threat came true at Badr. A reader today takes from it a pattern, not a verdict on anyone else. What a person earns is not left behind in the past. It travels toward him, and the time to change what is on its way is the time before it arrives. So the question the verse leaves with you is about yourself: what are you earning now, and would you want to meet it?",
            "bn": "আয়াতের নিজের শ্রোতা ছিল নবী ﷺ-এর সময়ের লোকেরা, আর তাবারীর পাঠে হুমকিটি সত্য হয়েছিল বদরে। আজকের পাঠক এ থেকে নেন একটা নিয়ম, অন্য কারও বিরুদ্ধে কোনো রায় নয়। মানুষ যা কামায়, তা অতীতে ফেলে আসা যায় না। তা তার দিকেই এগিয়ে আসে। আর পথে থাকা জিনিসটা বদলানোর সময় হলো তা এসে পৌঁছানোর আগের সময়টুকু। তাই আয়াত আপনার কাছে যে প্রশ্ন রেখে যায়, তা আপনার নিজেকে নিয়েই: এখন আপনি কী কামাচ্ছেন, আর সেটার মুখোমুখি হতে কি আপনি চাইবেন?"
          }
        ]
      }
    ]
  },
  "39:53": {
    "sections": [
      {
        "h": {
          "en": "He Still Says My Servants",
          "bn": "তবু তিনি বলেন, আমার বান্দারা"
        },
        "p": [
          {
            "en": "The verse opens with a command to deliver it: qul, say. As-Sa'di reads the command as addressed to the Messenger and to whoever stands in his place among those who call to Allah's religion, telling the servants about their Lord. Then comes the address, ya 'ibadiya, O My servants, in Allah's own voice, before a word is said about what they have done. Only then are they named: alladhina asrafu 'ala anfusihim, those who went to excess against their own selves.",
            "bn": "আয়াতের শুরুতেই একটি নির্দেশ: কুল, বলুন। সা'দীর মতে নির্দেশটি রাসূল ﷺ-এর প্রতি, আর তাঁর জায়গায় দাঁড়িয়ে যাঁরা আল্লাহর দ্বীনের দিকে ডাকেন তাঁদের প্রতিও, যেন তাঁরা বান্দাদের তাদের রবের খবর পৌঁছে দেন। তারপর ডাক: ইয়া ইবাদিয়া, হে আমার বান্দারা। ডাকটা আল্লাহর নিজের, আর তা আসে তারা কী করেছে সে কথা ওঠার আগেই। এরপরই কেবল তাদের পরিচয়: আল্লাযীনা আসরাফূ আলা আনফুসিহিম, যারা নিজেদের উপর সীমা ছাড়িয়েছে।"
          },
          {
            "en": "What that excess was, the commentators state plainly. The Muyassar explains it as persisting in acts of disobedience and wronging themselves by doing the sins their own selves called them to. As-Sa'di uses nearly the same words and adds running after what angers the Knower of the unseen. Mujahid, in at-Tabari's report, names one sin in particular: killing in the Jahiliyyah. Al-Baghawi, after a report from Ibn 'Umar (RA), says the israf meant here is committing the major sins.",
            "bn": "সীমা ছাড়ানো মানে কী, তাফসীরকারেরা তা খোলাখুলি বলেন। মুয়াসসারের ব্যাখ্যায়, নাফরমানিতে লেগে থাকা, আর মন যে গুনাহের দিকে টানে তা করে নিজের উপর জুলুম করা। সা'দী প্রায় একই কথা বলেন, সঙ্গে যোগ করেন গায়েবের জ্ঞাতা আল্লাহ যাতে নারাজ হন সেদিকে ছুটে চলা। তাবারীর বর্ণনায় মুজাহিদ একটি গুনাহের নাম নেন: জাহিলিয়াতের যুগে মানুষ হত্যা। বাগাভী ইবন উমর (রাঃ)-এর এক বর্ণনার পর বলেন, এখানে ইসরাফ মানে কবীরা গুনাহে জড়ানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Despair Is What Is Forbidden",
          "bn": "নিষেধটা নিরাশ হওয়ার উপর"
        },
        "p": [
          {
            "en": "La taqnatu min rahmati-llah: do not despair of the mercy of Allah. At-Tabari glosses it as do not lose hope, on the authority of Ibn 'Abbas. As-Sa'di describes the despair from inside: people say our sins have grown many and our faults have piled up, with no road to remove them, and so they throw themselves into ruin and stay persistent in disobedience. Al-Qurtubi refers the reader to al-Hijr for the word, where in 15:56 Ibrahim (AS) asks who despairs of his Lord's mercy except those astray.",
            "bn": "লা তাকনাতূ মির রাহমাতিল্লাহ: আল্লাহর রহমত থেকে নিরাশ হয়ো না। তাবারী ইবন আব্বাস (রাঃ)-এর সূত্রে এর অর্থ করেন, আশা ছেড়ো না। নিরাশার ভেতরের চেহারা সা'দী এঁকে দেন। মানুষ বলে, আমাদের গুনাহ অনেক হয়ে গেছে, দোষ জমে পাহাড় হয়েছে, এগুলো মোছার কোনো রাস্তা নেই। এভাবে তারা নিজের হাতে নিজেকে ধ্বংসে ঠেলে দেয় আর নাফরমানিতেই অটল থাকে। শব্দটির আলোচনার জন্য কুরতুবী পাঠককে সূরা হিজরে পাঠান। সেখানে ১৫:৫৬ আয়াতে ইবরাহীম (আঃ) জিজ্ঞেস করেন, পথভ্রষ্টরা ছাড়া রবের রহমত থেকে আর কে নিরাশ হয়?"
          },
          {
            "en": "Two Companions turned this into a rule for anyone who speaks to people. Ibn Mas'ud (RA), in a report given by at-Tabari, al-Baghawi and Ibn Kathir, entered the mosque and found a storyteller dwelling on the Fire and the chains; he stood over him, asked why he was making people despair, and recited this verse. Ibn 'Abbas (RA), in a report Ibn Kathir gives through 'Ali ibn Abi Talhah, said that whoever makes Allah's servants despair of repentance after this has denied the Book of Allah, adding that a servant cannot repent until Allah turns to him.",
            "bn": "দুজন সাহাবী এ আয়াতকে মানুষের সামনে কথা বলা সবার জন্য নিয়ম বানিয়ে দিয়েছেন। তাবারী, বাগাভী ও ইবন কাসীরের বর্ণনায় ইবন মাসউদ (রাঃ) মসজিদে ঢুকে দেখেন, এক কিসসাকার জাহান্নাম আর শিকলের কথা বলে চলেছে। তিনি তার মাথার কাছে গিয়ে দাঁড়ালেন, জিজ্ঞেস করলেন, মানুষকে নিরাশ করছ কেন? তারপর এ আয়াত পড়লেন। আলী ইবন আবী তালহার সূত্রে ইবন কাসীর ইবন আব্বাস (রাঃ)-এর কথা আনেন: এরপরও যে আল্লাহর বান্দাদের তওবা থেকে নিরাশ করে, সে আল্লাহর কিতাবকে অস্বীকার করল। সঙ্গে তিনি বলেন, আল্লাহ তওবার তাওফীক না দিলে বান্দা তওবা করতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Asked for Expiation",
          "bn": "যারা কাফফারার খোঁজ নিয়েছিল"
        },
        "p": [
          {
            "en": "At-Tabari begins by saying the people of interpretation differed over whom the verse meant. A first group said it was polytheists who, invited to faith, asked what belief could do for them after shirk, zina and killing. He gives this from Ibn 'Abbas, as-Suddi, Qatadah and Ibn Zayd. In Ibn 'Abbas's version the people of Makkah said: Muhammad claims that whoever worshipped idols and killed will not be forgiven, so how can we emigrate and accept Islam? Qatadah says they feared their repentance would not be accepted.",
            "bn": "তাবারী শুরুতেই জানান, আয়াতটি কাদের উদ্দেশে, তা নিয়ে তাফসীরবিদদের মতভেদ আছে। একদলের মতে এরা মুশরিক, যাদের ঈমানের দাওয়াত দেওয়া হলে তারা বলেছিল, শিরক, যিনা আর হত্যার পর ঈমান আমাদের কী কাজে আসবে? এ মত তিনি আনেন ইবন আব্বাস (রাঃ), সুদ্দী, কাতাদা ও ইবন যায়দের সূত্রে। ইবন আব্বাসের বর্ণনায় মক্কাবাসী বলেছিল, মুহাম্মাদ বলেন মূর্তিপূজা আর হত্যা যে করেছে তার ক্ষমা নেই, তাহলে আমরা হিজরত করব কী করে, ইসলামই বা নেব কী করে? কাতাদা বলেন, তাদের ভয় ছিল, তাদের তওবা কবুল হবে না।"
          },
          {
            "en": "Al-Bukhari records it in his Sahih (4810), and Ibn Kathir quotes it with its chain. From Ibn 'Abbas: some of the people of shirk had killed much and committed zina much. They came to Muhammad ﷺ and said: What you say and call to is good; if only you would tell us there is an expiation for what we have done. Then there came down: And those who do not call on another god with Allah, nor kill the soul Allah has forbidden except by right, nor commit zina. And there came down: Say, O My servants who have transgressed against themselves, do not despair of the mercy of Allah.",
            "bn": "ইমাম বুখারী বর্ণনাটি তাঁর সহীহ গ্রন্থে এনেছেন (৪৮১০), আর ইবন কাসীর তা সনদসহ উদ্ধৃত করেন। ইবন আব্বাস (রাঃ) থেকে: মুশরিকদের কিছু লোক অনেক হত্যা করেছিল, অনেক যিনা করেছিল। তারা মুহাম্মাদ ﷺ-এর কাছে এসে বলল, আপনি যা বলেন আর যার দিকে ডাকেন তা তো ভালো। আমরা যা করেছি তার যদি কোনো কাফফারা আছে বলে জানাতেন! তখন নাযিল হলো: আর যারা আল্লাহর সঙ্গে অন্য কোনো ইলাহকে ডাকে না, আল্লাহ যে প্রাণ হারাম করেছেন ন্যায়সঙ্গত কারণ ছাড়া তা হত্যা করে না, আর যিনা করে না। আরও নাযিল হলো: বলুন, হে আমার বান্দারা, যারা নিজেদের উপর সীমা ছাড়িয়েছ, আল্লাহর রহমত থেকে নিরাশ হয়ো না।"
          },
          {
            "en": "Muslim records it as well (122), and Ibn Kathir notes that Abu Dawud and an-Nasa'i have it. He explains that what is meant from the first verse is its exception in 25:70: except whoever repents, believes and does righteous work. Al-Qurtubi gives the report and says al-Bukhari related it in meaning. These reports recall a past only to show how far the offer reaches. They describe what the text describes and license nothing against any person or community living today.",
            "bn": "ইমাম মুসলিমও বর্ণনাটি এনেছেন (১২২), আর ইবন কাসীর জানান, আবু দাউদ ও নাসাঈতেও তা আছে। তিনি ব্যাখ্যা করেন, প্রথম আয়াত থেকে এখানে আসল উদ্দেশ্য তার ব্যতিক্রমটুকু, ২৫:৭০ আয়াতে: তবে যে তওবা করে, ঈমান আনে আর নেক আমল করে। কুরতুবীও বর্ণনাটি আনেন এবং বলেন, বুখারী এটি অর্থগতভাবে বর্ণনা করেছেন। এসব বর্ণনা অতীতের কথা তোলে শুধু এটুকু দেখাতে যে প্রস্তাবটা কতদূর পর্যন্ত পৌঁছায়। পাঠ যা বর্ণনা করে, বর্ণনাগুলো তা-ই বলে। আজ বেঁচে থাকা কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো কিছুর অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Wahshi and Three Verses",
          "bn": "ওয়াহশী (রাঃ) ও তিনটি আয়াত"
        },
        "p": [
          {
            "en": "A second line of reports names one man, Wahshi (RA), the killer of Hamzah (RA). Al-Baghawi gives it from 'Ata' ibn Abi Rabah from Ibn 'Abbas, and al-Qurtubi from Ibn Jurayj from 'Ata' from Ibn 'Abbas. In al-Baghawi's version the Prophet ﷺ sent to invite him to Islam, and Wahshi replied: how can you call me, when you claim that whoever kills, associates partners or commits zina meets punishment multiplied, and I have done all of it? A verse came down excepting whoever repents, believes and does good. Wahshi called that a hard condition he might not meet.",
            "bn": "দ্বিতীয় ধারার বর্ণনায় একজন মানুষের নাম আসে: ওয়াহশী (রাঃ), যিনি হামযা (রাঃ)-কে হত্যা করেছিলেন। বাগাভী এটি আনেন আতা ইবন আবী রাবাহ থেকে, তিনি ইবন আব্বাস (রাঃ) থেকে। কুরতুবী আনেন ইবন জুরাইজ থেকে, তিনি আতা থেকে, তিনি ইবন আব্বাস থেকে। বাগাভীর বর্ণনায় নবী ﷺ তাঁকে ইসলামের দাওয়াত দিয়ে লোক পাঠান। ওয়াহশী জবাব দেন, আপনি আমাকে ডাকেন কী করে? আপনিই তো বলেন, হত্যা, শিরক বা যিনা যে করে তার শাস্তি দ্বিগুণ হবে, আর আমি এর সবই করেছি। তখন একটি আয়াত নাযিল হলো, যাতে তওবা, ঈমান ও নেক আমলকারীকে আলাদা করা হয়েছে। ওয়াহশী বললেন, এ তো কঠিন শর্ত, হয়তো আমি পূরণ করতে পারব না।"
          },
          {
            "en": "Then 4:48 came down: Allah does not forgive that partners be associated with Him, and forgives what is less than that for whom He wills. Wahshi said he was still in doubt whether he would be forgiven. Then this verse came down; he said, yes, this one, and accepted Islam. Al-Baghawi adds that the Muslims asked whether it was for him alone and were told: for the Muslims in general. At-Tabari has a separate report from 'Ata' ibn Yasar, through Ibn Ishaq from an unnamed companion of his, that these three verses came down in Madinah about Wahshi and his companions.",
            "bn": "এরপর নাযিল হলো ৪:৪৮: আল্লাহ তাঁর সঙ্গে শরীক করা ক্ষমা করেন না, এর নিচের সবকিছু যাকে ইচ্ছা ক্ষমা করেন। ওয়াহশী বললেন, আমি এখনো সন্দেহে আছি, জানি না আমাকে ক্ষমা করা হবে কি না। তখন এ আয়াত নাযিল হলো। তিনি বললেন, হ্যাঁ, এটাই, তারপর ইসলাম গ্রহণ করলেন। বাগাভী যোগ করেন, মুসলমানরা জিজ্ঞেস করেছিলেন, এ কি শুধু তাঁর জন্য? উত্তর এল, না, সব মুসলমানের জন্য। তাবারী আলাদা একটি বর্ণনা আনেন আতা ইবন ইয়াসার থেকে, ইবন ইসহাকের সূত্রে, যিনি তা শুনেছেন তাঁর এক অনামা সঙ্গীর কাছে। তাতে আছে, এ তিনটি আয়াত মদীনায় নাযিল হয়েছিল ওয়াহশী ও তাঁর সঙ্গীদের ব্যাপারে।"
          },
          {
            "en": "In al-Qurtubi's version Wahshi comes under the Prophet's protection to hear the word of Allah, doubts whether he is among those Allah does not will to forgive, and at this verse says he now sees no condition. None of the commentators fetched for this verse grades the Wahshi reports; they stand here as their reports.",
            "bn": "কুরতুবীর বর্ণনায় ওয়াহশী আল্লাহর কালাম শোনার জন্য নবী ﷺ-এর আশ্রয় নিয়ে আসেন। তাঁর সংশয় জাগে, আল্লাহ যাদের ক্ষমা করতে চান না, হয়তো তিনি তাদেরই একজন। আর এ আয়াত শুনে তিনি বলেন, এখন আর কোনো শর্ত দেখছি না। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই ওয়াহশীর বর্ণনাগুলোর মান নির্ধারণ করেনি। তাই এগুলো এখানে থাকছে বর্ণনাকারীদের বর্ণনা হিসেবেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Letter Read at Dhu Tuwa",
          "bn": "যূ তুওয়ায় পড়া চিঠি"
        },
        "p": [
          {
            "en": "The third setting comes from 'Umar (RA), in a report an-Nahhas, quoted by al-Qurtubi, counts among the finest on this verse; Ibn Kathir gives it too. 'Umar, 'Ayyash ibn Abi Rabi'ah and Hisham ibn al-'As agreed to meet for the emigration, and Hisham was held back and gave way under trial. In Madinah, 'Umar said, we used to say such people knew Allah and then turned back under an affliction, and we saw no repentance for them; and they said the same of themselves. When the verse came down, 'Umar wrote it with his own hand and sent it to Hisham.",
            "bn": "তৃতীয় প্রেক্ষাপট আসে উমর (রাঃ) থেকে। কুরতুবী নাহহাসের উদ্ধৃতি দেন, যিনি এ আয়াতের বর্ণনাগুলোর মধ্যে এটিকে সেরাগুলোর একটি বলেছেন। ইবন কাসীরও বর্ণনাটি আনেন। উমর, আইয়াশ ইবন আবী রাবীআ আর হিশাম ইবনুল আস (রাঃ) হিজরতের জন্য এক জায়গায় মিলিত হওয়ার কথা ঠিক করেছিলেন। হিশামকে আটকে রাখা হলো, আর পরীক্ষার চাপে তিনি টিকতে পারলেন না। উমর বলেন, মদীনায় আমরা বলাবলি করতাম, এরা আল্লাহকে চিনেছিল, তারপর বিপদে পড়ে ফিরে গেছে, এদের তওবা আছে বলে মনে হয় না। ওরাও নিজেদের ব্যাপারে এ কথাই ভাবত। আয়াত নাযিল হলে উমর নিজ হাতে তা লিখে হিশামের কাছে পাঠালেন।"
          },
          {
            "en": "Hisham said he took it out to Dhu Tuwa and read it without understanding, until he prayed: O Allah, make me understand it. Then he knew it had come down about them and what they used to say of themselves, so he mounted his camel and joined the Messenger of Allah ﷺ. At-Tabari's variant through Ibn 'Umar differs on a single point: it counts 'Ayyash and al-Walid ibn al-Walid among those tortured into leaving the faith, and says the verses were sent to them and they accepted Islam and emigrated.",
            "bn": "হিশাম বলেন, চিঠিটা নিয়ে তিনি যূ তুওয়ায় গিয়ে পড়লেন, কিন্তু কিছুই বুঝলেন না। শেষে দুআ করলেন, হে আল্লাহ, আমাকে এটা বুঝিয়ে দিন। তখন তিনি বুঝলেন, আয়াতটি তাঁদেরই ব্যাপারে নাযিল হয়েছে, তাঁরা নিজেদের নিয়ে যা বলতেন সে ব্যাপারে। তিনি উটের পিঠে চড়ে বসলেন এবং রাসূলুল্লাহ ﷺ-এর কাছে চলে এলেন। ইবন উমর (রাঃ)-এর সূত্রে তাবারীর আরেক বর্ণনা এক জায়গায় আলাদা। তাতে আইয়াশ আর ওয়ালীদ ইবনুল ওয়ালীদকে ধরা হয়েছে তাঁদের মধ্যে, যাঁদের নির্যাতন করে দ্বীন ছাড়তে বাধ্য করা হয়েছিল। আয়াতগুলো তাঁদের কাছে পাঠানো হয়, আর তাঁরা ইসলামে ফিরে এসে হিজরত করেন।"
          },
          {
            "en": "So the commentators carry three settings: the polytheists who asked for expiation, Wahshi (RA), and the Muslims who gave way under torture. At-Tabari and al-Baghawi add a fourth from Ibn 'Umar, about Companions who counted anyone guilty of major sins as ruined until a verse came down. This article picks none of them. At-Tabari himself judges that the verse means everyone who transgressed against himself, believer or polytheist, because Allah made the address general and singled out no one.",
            "bn": "তাহলে তাফসীরকারদের হাতে তিনটি প্রেক্ষাপট: কাফফারা খুঁজতে আসা মুশরিকরা, ওয়াহশী (রাঃ), আর নির্যাতনের চাপে ভেঙে পড়া মুসলমানরা। তাবারী ও বাগাভী ইবন উমর (রাঃ) থেকে চতুর্থ একটি আনেন। কিছু সাহাবী কবীরা গুনাহে জড়ানো যে কাউকে ধ্বংসপ্রাপ্ত মনে করতেন, যতক্ষণ না একটি আয়াত নাযিল হলো। এ লেখা এগুলোর কোনোটিকে বেছে নিচ্ছে না। তাবারী নিজে রায় দেন, যে-ই নিজের উপর সীমা ছাড়িয়েছে, মুমিন হোক বা মুশরিক, আয়াতটি তাদের সবার জন্য। কারণ আল্লাহ সম্বোধনটা সাধারণ রেখেছেন, কাউকে আলাদা করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "All Sins, and the Way In",
          "bn": "সব গুনাহ, আর ঢোকার পথ"
        },
        "p": [
          {
            "en": "Inna-llaha yaghfiru-dh-dhunuba jami'a: Allah forgives sins, all of them. Ibn Kathir calls the verse an invitation to every sinner, disbelievers and others, to repent and turn back: Allah forgives all sins to whoever repents of them, however many, even if they are like the foam of the sea. It is not valid, he adds, to take it as forgiveness without repentance, because shirk is not forgiven to anyone who does not repent of it. The Muyassar also reads it as for whoever repents and returns.",
            "bn": "ইন্নাল্লাহা ইয়াগফিরুয যুনূবা জামীআ: আল্লাহ সব গুনাহ ক্ষমা করেন। ইবন কাসীরের মতে আয়াতটি কাফির-অকাফির সব গুনাহগারের প্রতি তওবা করে ফিরে আসার দাওয়াত। যে তওবা করে, আল্লাহ তার সব গুনাহ ক্ষমা করেন, যত বেশিই হোক, সাগরের ফেনার মতো হলেও। তবে তিনি যোগ করেন, তওবা ছাড়াই ক্ষমার অর্থে আয়াতটি নেওয়া ঠিক নয়। কারণ যে শিরক থেকে তওবা করে না, তার শিরক ক্ষমা হয় না। মুয়াসসারও অর্থ করে, যে তওবা করে ফিরে আসে তার জন্য।"
          },
          {
            "en": "At-Tabari raises the objection himself: does Allah forgive shirk? Yes, he answers, when the polytheist repents of it. He notes that Ibn Mas'ud read the clause with for whom He wills, and that 4:48 excepts shirk left unrepented; every other sin lies within the Lord's will, to pardon in grace or requite in justice. An-Nahhas, in al-Qurtubi, calls such readings explanatory and takes the next verse's command to turn back, with 20:82, as showing that the repentant is meant. As-Sa'di lists what the clause covers, shirk, killing, zina, usury and injustice, and names one cause for reaching forgiveness: turning to Allah in sincere repentance.",
            "bn": "তাবারী আপত্তিটা নিজেই তোলেন: আল্লাহ কি শিরকও ক্ষমা করেন? তাঁর উত্তর, হ্যাঁ, মুশরিক যখন তা থেকে তওবা করে। তিনি জানান, ইবন মাসউদ (রাঃ) বাক্যটির সঙ্গে 'যার জন্য তিনি চান' কথাটি যোগ করে পড়তেন। আর ৪:৪৮ আয়াতে আল্লাহ তওবাহীন শিরককে আলাদা করে দিয়েছেন। বাকি সব গুনাহ রবের ইচ্ছার অধীন, চাইলে অনুগ্রহ করে মাফ করবেন, চাইলে ন্যায়বিচারে প্রতিফল দেবেন। কুরতুবীর উদ্ধৃতিতে নাহহাস বলেন, এমন পাঠ ব্যাখ্যামূলক। পরের আয়াতের ফিরে আসার নির্দেশ আর ২০:৮২ আয়াত দেখায়, এখানে তওবাকারীর কথাই বলা হচ্ছে। সা'দী আয়াতের আওতায় গোনেন শিরক, হত্যা, যিনা, সুদ আর জুলুম। আর ক্ষমা পাওয়ার একটিই উপায় বলেন: খাঁটি তওবা নিয়ে আল্লাহর দিকে ফেরা।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Verse Holds Most Hope",
          "bn": "সবচেয়ে বেশি আশার আয়াত"
        },
        "p": [
          {
            "en": "At-Tirmidhi (3237) records a narration from Asma' bint Yazid (RA) about the Prophet ﷺ reciting this verse. He grades it hasan gharib, known only through Thabit from Shahr ibn Hawshab, so only its topic is mentioned here. At-Tabari, through ash-Sha'bi, tells of Shutayr ibn Shakal and Masruq sitting together. Shutayr said he had heard Ibn Mas'ud (RA) call this the verse of the Qur'an that brings the greatest relief, and Masruq said: you have spoken the truth.",
            "bn": "নবী ﷺ-এর এ আয়াত তিলাওয়াত নিয়ে আসমা বিনত ইয়াযীদ (রাঃ) থেকে একটি বর্ণনা এনেছেন তিরমিযী (৩২৩৭)। তিনি একে হাসান গরীব বলেছেন, এবং জানিয়েছেন, সাবিতের সূত্রে শাহর ইবন হাওশাব ছাড়া অন্য কোনো পথে তিনি এটি জানেন না। তাই এখানে শুধু এর বিষয়টুকু জানানো হলো। শা'বীর সূত্রে তাবারী শোনান, শুতাইর ইবন শাকাল ও মাসরূক একসঙ্গে বসেছিলেন। শুতাইর বললেন, তিনি ইবন মাসউদ (রাঃ)-কে বলতে শুনেছেন, এটি কুরআনের সবচেয়ে বড় স্বস্তির আয়াত। মাসরূক বললেন, আপনি সত্য বলেছেন।"
          },
          {
            "en": "'Ali (RA), in reports given by at-Tabari and al-Qurtubi, said no verse in the Qur'an is wider. Al-Qurtubi and Ma'arif al-Qur'an record a difference: Ibn 'Umar called it the most hopeful verse in the Qur'an, and Ibn 'Abbas answered that the most hopeful is 13:6, your Lord is full of forgiveness for people despite their wrongdoing. The two views stand side by side. Al-Hasan al-Basri, quoted by Ibn Kathir on 85:10, said: look at this generosity; they killed His friends, and He calls them to repentance and forgiveness.",
            "bn": "তাবারী ও কুরতুবীর বর্ণনায় আলী (রাঃ) বলেছেন, কুরআনে এর চেয়ে প্রশস্ত আয়াত নেই। কুরতুবী আর মাআরিফুল কুরআন একটি মতভেদও তুলে ধরে। ইবন উমর (রাঃ) একে কুরআনের সবচেয়ে আশাজাগানো আয়াত বলেছেন। ইবন আব্বাস (রাঃ) জবাবে বলেছেন, সবচেয়ে আশার আয়াত হলো ১৩:৬: মানুষের জুলুম সত্ত্বেও আপনার রব তাদের প্রতি ক্ষমাশীল। দুটি মতই পাশাপাশি থাকছে। ৮৫:১০ আয়াতের প্রসঙ্গে ইবন কাসীর হাসান বসরীর কথা আনেন: এই উদারতা আর দানশীলতা দেখো! তারা তাঁর বন্ধুদের হত্যা করেছে, আর তিনি তাদের ডাকছেন তওবা ও মাগফিরাতের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Man Who Set Out",
          "bn": "যে লোকটি পথে নেমেছিল"
        },
        "p": [
          {
            "en": "Ibn Kathir and al-Baghawi both attach the hadith of the man who killed a hundred, and al-Baghawi quotes it through al-Bukhari's chain. In al-Bukhari's wording (3470), from Abu Sa'id al-Khudri (RA), the Prophet ﷺ said: \"Among the Children of Israel there was a man who had killed ninety-nine people. Then he set out asking. He came to a monk and asked him: is there any repentance? He said: No. So he killed him. He kept asking, and a man said to him: Go to such-and-such a village.\" (our translation)",
            "bn": "ইবন কাসীর ও বাগাভী দুজনেই এ আয়াতের সঙ্গে শত মানুষের হত্যাকারীর হাদীসটি আনেন, আর বাগাভী তা উদ্ধৃত করেন বুখারীর সনদে। বুখারীর ভাষায় (৩৪৭০), আবু সাঈদ খুদরী (রাঃ) থেকে, নবী ﷺ বলেছেন: \"বনী ইসরাঈলে এক লোক ছিল, যে নিরানব্বই জন মানুষকে হত্যা করেছিল। তারপর সে জিজ্ঞেস করতে করতে বের হলো। এক রাহিবের কাছে এসে জিজ্ঞেস করল, তওবার কোনো সুযোগ আছে কি? রাহিব বলল, না। সে তাকেও হত্যা করল। তারপরও সে জিজ্ঞেস করে চলল। এক লোক তাকে বলল, অমুক গ্রামে যাও।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "It goes on: \"Death overtook him, and he leaned with his chest towards it. The angels of mercy and the angels of punishment disputed over him. Allah revealed to this village, draw near, and to the other, move away, and said: measure what lies between them. He was found nearer to this village by a span, and he was forgiven.\" (our translation) Muslim's version (2766), which al-Baghawi also cites, has the scholar send him to a land where people worship Allah and tell him not to return to his own.",
            "bn": "এরপর আছে: \"পথেই মৃত্যু তাকে ধরে ফেলল, আর সে বুক দিয়ে ঠেলে সেই গ্রামের দিকে এগিয়ে গেল। রহমতের ফেরেশতা আর আযাবের ফেরেশতারা তাকে নিয়ে বিবাদে জড়াল। আল্লাহ এ গ্রামকে বললেন, কাছে এসো, আর ও গ্রামকে বললেন, দূরে সরে যাও। তারপর বললেন, দুটির মাঝের দূরত্ব মাপো। দেখা গেল, সে এক বিঘত বেশি কাছে এ গ্রামের। তাকে ক্ষমা করা হলো।\" (আমাদের অনুবাদ) বাগাভী মুসলিমের বর্ণনাও (২৭৬৬) আনেন। তাতে আলেম লোকটিকে এমন এক দেশে পাঠান যেখানে মানুষ আল্লাহর ইবাদত করে, আর বলেন নিজের দেশে ফিরে না যেতে।"
          },
          {
            "en": "The verse's own continuation points the same way. 39:54 commands: turn back to your Lord and submit to Him before the punishment comes to you, then you will not be helped; 39:55 adds: follow the best of what was sent down before it comes suddenly. Ibn Kathir reads these as a call to hasten to repentance and righteous deeds, the best sent down being the Qur'an, and places the regret that follows in 39:56 on the sinner who neglected to repent. What is asked is a first step, taken while there is still time.",
            "bn": "আয়াতের পরের অংশও একই দিকে ইশারা করে। ৩৯:৫৪ আয়াতের নির্দেশ: আযাব আসার আগে তোমাদের রবের দিকে ফিরে এসো, তাঁর কাছে আত্মসমর্পণ করো, তখন আর কেউ সাহায্য করবে না। ৩৯:৫৫ যোগ করে: আচমকা আযাব আসার আগে যা নাযিল হয়েছে তার উত্তমটি মেনে চলো। ইবন কাসীর এগুলোকে পড়েন তওবা ও নেক আমলে তাড়াতাড়ি করার ডাক হিসেবে। তাঁর মতে নাযিলকৃত উত্তমটি হলো কুরআন। আর ৩৯:৫৬ আয়াতের আফসোসকে তিনি জুড়ে দেন সেই গুনাহগারের সঙ্গে, যে তওবায় গাফিলতি করেছিল। চাওয়া হচ্ছে শুধু প্রথম পা-টুকু, সময় থাকতে থাকতেই।"
          }
        ]
      }
    ]
  },
  "39:55": {
    "sections": [
      {
        "h": {
          "en": "A Third Command After Mercy",
          "bn": "রহমতের ডাকের পর তৃতীয় আদেশ"
        },
        "p": [
          {
            "en": "Wa-ttabi'u ahsana ma unzila ilaykum min rabbikum: and follow the best of what was sent down to you from your Lord. The verse is sixteen words in Arabic, and it completes a sequence. 39:53 tells those who have transgressed against themselves not to despair of Allah's mercy. 39:54 then gives two commands, turn back to your Lord and submit to Him, before the punishment comes upon you, then you will not be helped. This verse adds a third verb, follow, and sets it under the same limit.",
            "bn": "ওয়াত্তাবিউ আহসানা মা উনযিলা ইলাইকুম মির রাব্বিকুম: আর তোমাদের রবের কাছ থেকে তোমাদের প্রতি যা নাযিল হয়েছে, তার উত্তমটির অনুসরণ করো। আরবিতে আয়াতটি ১৬টি শব্দের, আর এখানে এসে একটা ধারাবাহিকতা পূর্ণ হয়। যারা নিজেদের উপর বাড়াবাড়ি করেছে, ৩৯:৫৩ তাদের বলে আল্লাহর রহমত থেকে নিরাশ না হতে। তারপর ৩৯:৫৪ দুটি আদেশ দেয়: রবের দিকে ফিরে এসো, তাঁর কাছে আত্মসমর্পণ করো, আযাব আসার আগে, এলে আর কোনো সাহায্য পাবে না। এই আয়াত যোগ করে তৃতীয় ক্রিয়া, অনুসরণ করো। সেটাকেও বেঁধে দেয় একই সময়সীমায়।"
          },
          {
            "en": "As-Sa'di reads the verse as the content of those earlier commands. He introduces it with fa-ajaba ta'ala bi-qawlihi, so He answered, exalted is He, with His words, treating it as a reply that follows on from what came before. He closes his account of the best with a sentence that loops back: whoever follows his Lord's commands in these matters and their like is al-munib al-muslim, he who turns back and submits. Those are the two words of 39:54. On his reading, following the best is what turning back and submitting consist of.",
            "bn": "সা'দী আয়াতটিকে পড়েন আগের আদেশগুলোর ভেতরের কথা হিসেবে। তিনি শুরু করেন ফাআজাবা তাআলা বিকাওলিহী দিয়ে: তখন মহান আল্লাহ তাঁর এই বাণী দিয়ে জবাব দিলেন। অর্থাৎ আয়াতটি আগের কথারই জবাব, সেখান থেকেই তার শুরু। উত্তমের ব্যাখ্যা তিনি শেষ করেন এমন এক বাক্যে, যা ঘুরে আবার পেছনে ফেরে: এসব বিষয়ে আর এ রকম আরও বিষয়ে যে নিজের রবের আদেশ মেনে চলে, সে-ই আল-মুনীব আল-মুসলিম, ফিরে আসা ও আত্মসমর্পণকারী বান্দা। ৩৯:৫৪-এর দুটি শব্দই এ দুটি। তাঁর পাঠে উত্তমের অনুসরণই হল ফিরে আসা আর আত্মসমর্পণের আসল চেহারা।"
          }
        ]
      },
      {
        "h": {
          "en": "If All of It Is Good",
          "bn": "সবটাই যদি উত্তম হয়"
        },
        "p": [
          {
            "en": "At-Tabari glosses the command plainly: follow, O people, what your Lord commanded you in His revelation, and avoid what He forbade you in it; that is the best of what was sent down to us from our Lord. Then he raises the obvious objection himself, in the form if someone were to say: is there anything in the Qur'an better than something else in it? His reply opens with a principle: al-Qur'an kulluhu hasan, the Qur'an is good, all of it, and the meaning is not what you imagined.",
            "bn": "তাবারী আদেশটির সোজা ব্যাখ্যা দেন: হে লোকসকল, তোমাদের রব তাঁর নাযিল করা বাণীতে তোমাদের যা আদেশ করেছেন তা মেনে চলো, আর যা নিষেধ করেছেন তা থেকে দূরে থাকো। আমাদের রবের কাছ থেকে আমাদের প্রতি নাযিল হওয়া বাণীর উত্তম অংশ এটাই। তারপর স্বাভাবিক আপত্তিটা তিনি নিজেই তোলেন, কেউ যদি বলে এই ঢঙে: কুরআনের কোনো অংশ কি অন্য অংশের চেয়ে উত্তম? তাঁর জবাবের শুরু একটি মূলনীতি দিয়ে: আল-কুরআনু কুল্লুহু হাসান, কুরআনের সবটাই উত্তম। তুমি যা ভেবেছ, অর্থ তা নয়।"
          },
          {
            "en": "He then lists what was sent down: command and prohibition, report and parable, stories and argument, promise and threat. The best of all that, he says, is to carry out His command and stop at what He forbade. His reason is short. The prohibition is itself part of what was sent down in the Book, so if people acted on what they were forbidden, they would be acting on its ugliest, bi-aqbahihi. On his reading the superlative does not rank the verses against each other. It ranks what a person does with them.",
            "bn": "এরপর তিনি গুনে দেখান কী কী নাযিল হয়েছে: আদেশ ও নিষেধ, সংবাদ ও উপমা, কাহিনি ও যুক্তিতর্ক, প্রতিশ্রুতি ও সতর্কবাণী। তাঁর মতে এসবের মধ্যে উত্তম হল তাঁর আদেশ পালন করা, আর যা নিষেধ করেছেন সেখানে থেমে যাওয়া। কারণটা ছোট। নিষেধও কিতাবে নাযিল হওয়া বাণীরই অংশ। তাই মানুষ যদি নিষিদ্ধ কাজে আমল করে, তবে সে আমল করল এর সবচেয়ে মন্দ অংশের উপর, বি-আকবাহিহী। তাঁর পাঠে উত্তম শব্দটি আয়াতগুলোর মধ্যে ছোট-বড় ভাগ করে না। ভাগ করে মানুষ আয়াত নিয়ে কী করে, সেটাকে।"
          },
          {
            "en": "He adds that the people of interpretation said much the same, and brings one of them through his chain: as-Suddi, by way of Asbat, who glosses the best as ma umirtum bihi fi al-kitab, what you were commanded in the Book. Al-Baghawi and al-Qurtubi report as-Suddi in almost the same words: the best is what Allah commanded in His Book. On this line the verse is not asking which page to open first. It is asking which way to act once the page is open.",
            "bn": "তিনি বলেন, তাফসীরকারেরাও প্রায় একই কথা বলেছেন, আর নিজের সনদে তাঁদের একজনের বক্তব্য আনেন: আসবাতের সূত্রে সুদ্দী। সুদ্দী উত্তমের ব্যাখ্যা দেন মা উমিরতুম বিহী ফিল কিতাব, কিতাবে তোমাদের যা আদেশ করা হয়েছে। বাগাভী আর কুরতুবীও সুদ্দী থেকে প্রায় একই ভাষায় বর্ণনা করেন: উত্তম হল আল্লাহ তাঁর কিতাবে যা আদেশ করেছেন। এই ধারায় আয়াতটি জানতে চায় না, কোন পাতা আগে খুলবেন। জানতে চায়, পাতা খোলার পর কোন পথে চলবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Ugly, Lesser and Best",
          "bn": "মন্দ, নিম্নতর আর উত্তম"
        },
        "p": [
          {
            "en": "Most of the commentaries begin by naming what was sent down. Ibn Kathir's Arabic says it is al-Qur'an al-'azim, the mighty Qur'an, and the Muyassar, al-Baghawi and al-Qurtubi also say the Qur'an. Al-Baghawi adds at once that the Qur'an is good, all of it, and gives the verse's meaning in the words of al-Hasan: iltazimu ta'atahu wa-jtanibu ma'siyatahu, hold fast to obedience and keep away from disobedience. Al-Qurtubi reports the same sentence from al-Hasan, and the Muyassar says it without a name: so carry out its commands and avoid its prohibitions.",
            "bn": "বেশির ভাগ তাফসীর শুরুতেই বলে দেয়, কী নাযিল হয়েছে। ইবন কাসীরের আরবি তাফসীর বলে, তা আল-কুরআনুল আযীম, মহান কুরআন। মুয়াসসার, বাগাভী আর কুরতুবীও বলেন, কুরআন। বাগাভী সঙ্গে সঙ্গে যোগ করেন, কুরআনের সবটাই উত্তম, আর আয়াতের অর্থ দেন হাসানের ভাষায়: ইলতাযিমূ তাআতাহু ওয়াজতানিবূ মা'সিয়াতাহু, আনুগত্য আঁকড়ে ধরো, নাফরমানি থেকে দূরে থাকো। কুরতুবীও হাসান থেকে একই বাক্য বর্ণনা করেন। আর মুয়াসসার কারও নাম না নিয়ে কথাটা বলে: তাই এর আদেশগুলো পালন করো, নিষেধগুলো এড়িয়ে চলো।"
          },
          {
            "en": "Al-Baghawi then gives a reason of his own. The Qur'an mentions the ugly, al-qabih, so that you avoid it; it mentions the lesser, al-adwan, so that you do not desire it; and it mentions the best, al-ahsan, so that you prefer it. At-Tabari's scale had two ends, the commanded and the forbidden. Al-Baghawi's has a middle step between the ugly and the best, which the reader is told not to desire. He gives no examples for any of the three, so the triad is best kept as he states it.",
            "bn": "এরপর বাগাভী নিজের একটি কারণ দেখান। কুরআন মন্দের কথা বলে, আল-কাবীহ, যাতে আপনি তা এড়িয়ে চলেন। নিম্নতরের কথা বলে, আল-আদওয়ান, যাতে আপনি তার প্রতি আকৃষ্ট না হন। আর উত্তমের কথা বলে, আল-আহসান, যাতে আপনি সেটাকেই বেছে নেন। তাবারীর মাপকাঠির ছিল দুটি প্রান্ত: আদেশ আর নিষেধ। বাগাভীর মাপকাঠিতে মন্দ আর উত্তমের মাঝখানে আরেকটি ধাপ আছে, যার প্রতি আকৃষ্ট না হতে বলা হয়েছে। তিনটির কোনোটিরই উদাহরণ তিনি দেননি। তাই তিন ভাগের কথাটা তাঁর ভাষাতেই রেখে দেওয়া ভালো।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Best Is Meant",
          "bn": "উত্তম বলতে কোনটি"
        },
        "p": [
          {
            "en": "Al-Qurtubi gathers the widest range of answers. After al-Hasan and as-Suddi he reports Ibn Zayd: it means al-muhkamat, the verses of settled meaning, wa-kilu 'ilma al-mutashabihi ila 'ilmihi, and leave the knowledge of the ambiguous to His knowledge. The pair of terms is the Qur'an's own. 3:7 divides the Book into muhkamat and mutashabihat, and uses this verse's verb for those with deviation in their hearts, who follow what is ambiguous in it. On Ibn Zayd's reading, the best to be followed is the clear.",
            "bn": "সবচেয়ে বেশি উত্তর জড়ো করেছেন কুরতুবী। হাসান আর সুদ্দীর পর তিনি আনেন ইবন যায়দের মত: এর অর্থ আল-মুহকামাত, যেসব আয়াতের অর্থ স্থির ও স্পষ্ট। ওয়া কিলূ ইলমাল মুতাশাবিহি ইলা ইলমিহী, আর মুতাশাবিহের জ্ঞান তাঁর জ্ঞানের উপর ছেড়ে দাও। পরিভাষা দুটি কুরআনেরই। ৩:৭ কিতাবকে মুহকামাত আর মুতাশাবিহাতে ভাগ করে, আর এই আয়াতের ক্রিয়াটিই ব্যবহার করে তাদের বেলায়, যাদের অন্তরে বক্রতা আছে: তারা এর অস্পষ্ট অংশের পেছনে চলে। ইবন যায়দের পাঠে তাই অনুসরণের যোগ্য উত্তম হল স্পষ্ট অংশ।"
          },
          {
            "en": "Al-Qurtubi goes on with wa qala, and he said, giving no new name, so the next statement continues Ibn Zayd's: Allah sent down the Torah, the Injil and the Zabur, then sent down the Qur'an and commanded that it be followed, so it is the best, and it is the inimitable. Ma'arif al-Qur'an, citing al-Qurtubi, takes the same line. The whole Qur'an is ahsan, it says, and it can be called the best and most perfect also in the sense that, of all the scriptures revealed by Allah, it is the best.",
            "bn": "এরপর কুরতুবী লেখেন ওয়া কালা, আর তিনি বললেন। নতুন কোনো নাম নেই, তাই পরের কথাটিও ইবন যায়দেরই: আল্লাহ তাওরাত, ইনজীল ও যাবুর নাযিল করেছেন, তারপর নাযিল করেছেন কুরআন এবং তার অনুসরণের আদেশ দিয়েছেন। তাই কুরআনই উত্তম, আর কুরআনই অলৌকিক, যার মতো কিছু আনা যায় না। মাআরিফুল কুরআন কুরতুবীর বরাতে একই পথে চলে। তার ভাষায়, গোটা কুরআনই আহসান। আর আল্লাহর নাযিল করা সব কিতাবের মধ্যে কুরআন সর্বোত্তম ও পূর্ণতম, এই অর্থেও তাকে উত্তম বলা যায়।"
          },
          {
            "en": "Four more views come under qila, it is said, with no one named. The Qur'an is the best because it abrogates and judges over the earlier books. Or the best is pardon, because Allah gave His Prophet ﷺ the choice between pardon and retaliation. Or what Allah taught the Prophet ﷺ that is not Qur'an is good, and what He revealed to him as Qur'an is the best. Or the best of what was sent down is the reports of past nations. Al-Qurtubi sets them side by side and chooses none, and neither does this article.",
            "bn": "আরও চারটি মত আসে কীলা দিয়ে, অর্থাৎ বলা হয়েছে, কারও নাম ছাড়া। কুরআন উত্তম, কারণ তা আগের কিতাবগুলোর বিধান রহিত করে এবং সেগুলোর উপর ফয়সালা দেয়। অথবা উত্তম হল ক্ষমা, কারণ আল্লাহ তাঁর নবী ﷺ-কে ক্ষমা আর কিসাসের মধ্যে বেছে নেওয়ার এখতিয়ার দিয়েছিলেন। অথবা আল্লাহ নবী ﷺ-কে কুরআন ছাড়া যা শিখিয়েছেন তা ভালো, আর কুরআন হিসেবে যা ওহী করেছেন তা সর্বোত্তম। অথবা নাযিল হওয়া বাণীর উত্তম অংশ হল অতীত জাতিগুলোর সংবাদ। কুরতুবী মতগুলো পাশাপাশি রাখেন, কোনোটিকে বেছে নেন না। এই লেখাও বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Love Within, Prayer Without",
          "bn": "ভেতরে ভালোবাসা, বাইরে নামায"
        },
        "p": [
          {
            "en": "As-Sa'di fills the phrase with deeds. The best of what was sent down, he says, is what Allah commanded of the inner actions, al-a'mal al-batina: love of Allah, khashya and khawf, both of them fear of Him, hope in Him, sincere goodwill toward His servants and loving good for them, and leaving whatever opposes these. And of the outer actions, al-a'mal az-zahira: prayer, zakat, fasting, hajj, charity, and the many kinds of ihsan, of doing good. That, he says, is the best of what was sent down to us from our Lord.",
            "bn": "সা'দী কথাটিকে আমল দিয়ে ভরে তোলেন। তাঁর মতে নাযিল হওয়া বাণীর উত্তম অংশ হল আল্লাহ যেসব আমলের আদেশ দিয়েছেন সেগুলো। ভেতরের আমল, আল-আমালুল বাতিনা: আল্লাহকে ভালোবাসা, খাশইয়া ও খাওফ, দুটোই তাঁকে ভয় করা, তাঁর কাছে আশা রাখা, তাঁর বান্দাদের প্রতি আন্তরিক কল্যাণকামনা ও তাদের জন্য ভালো চাওয়া, আর এসবের বিপরীত সবকিছু ছেড়ে দেওয়া। আর বাইরের আমল, আল-আমালুয যাহিরা: নামায, যাকাত, রোযা, হজ্জ, সদকা, আর নানা রকম ইহসান বা সৎকর্ম। তিনি বলেন, আমাদের রবের কাছ থেকে আমাদের প্রতি নাযিল হওয়া বাণীর উত্তম অংশ এটাই।"
          },
          {
            "en": "Set beside at-Tabari, the readings meet: for both, the best is a matter of commands carried out, not a section of the text. As-Sa'di's list adds the heart's work, and it counts goodwill toward people among the commands. That changes how the verse is heard. The best of what was sent down includes things nobody else can check: whether love of Allah is growing, whether fear of Him is real, whether a person truly wishes good for others. Only Allah sees whether these are being followed.",
            "bn": "তাবারীর পাশে রাখলে দুই পাঠ এক জায়গায় মেলে। দুজনের কাছেই উত্তম মানে পালন করা আদেশ, লেখার কোনো অংশ নয়। সা'দীর তালিকা যোগ করে অন্তরের কাজ, আর মানুষের প্রতি কল্যাণকামনাকেও আদেশের মধ্যে গোনে। এতে আয়াতটা শোনার ধরন বদলে যায়। নাযিল হওয়া বাণীর উত্তম অংশে এমন জিনিসও আছে, যা অন্য কেউ যাচাই করতে পারে না: আল্লাহর প্রতি ভালোবাসা বাড়ছে কি না, তাঁর ভয় খাঁটি কি না, অন্যের জন্য সত্যিই ভালো চাওয়া হচ্ছে কি না। এগুলো মানা হচ্ছে কি না, তা দেখেন কেবল আল্লাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Covered Before It Is Known",
          "bn": "জানার আগেই যা ঢেকে ফেলে"
        },
        "p": [
          {
            "en": "Min qabli an ya'tiyakumu al-'adhabu baghtatan wa antum la tash'urun: before the punishment comes upon you suddenly while you do not perceive. At-Tabari brings as-Suddi's gloss: before Allah's punishment comes upon you fuj'atan, all at once, and wa antum la tash'urun means you do not know of it hatta yaghshakum, until it covers you. The Muyassar says the same in fewer words: fuj'atan, and you do not know of it. Al-Baghawi and al-Qurtubi quote the clause and add no gloss to it.",
            "bn": "মিন কাবলি আন ইয়াতিয়াকুমুল আযাবু বাগতাতাও ওয়া আনতুম লা তাশউরূন: তোমাদের উপর আযাব হঠাৎ এসে পড়ার আগে, যখন তোমরা টেরও পাবে না। তাবারী সুদ্দীর ব্যাখ্যা আনেন: আল্লাহর আযাব ফুজআতান, আচমকা এসে পড়ার আগে। আর ওয়া আনতুম লা তাশউরূন মানে, তোমরা তা জানবে না, হাত্তা ইয়াগশাকুম, যতক্ষণ না তা তোমাদের ঢেকে ফেলে। মুয়াসসার কম কথায় একই কথা বলে: ফুজআতান, আর তোমরা তা জানবে না। বাগাভী ও কুরতুবী বাক্যাংশটি উদ্ধৃত করেন, কোনো ব্যাখ্যা যোগ করেন না।"
          },
          {
            "en": "Ibn Kathir's Arabic turns the clause another way: min haythu la ta'lamuna wa la tash'urun, from where you neither know nor perceive, and the abridged English has without you realizing it. As-Suddi's gloss looks at the moment of arrival; Ibn Kathir's looks at its direction, the side it comes from. None of the commentaries fetched says which punishment is meant, whether in this world or the next, so the question is left open here as they leave it.",
            "bn": "ইবন কাসীরের আরবি তাফসীর বাক্যাংশটিকে অন্য দিক থেকে দেখে: মিন হাইসু লা তা'লামূনা ওয়া লা তাশউরূন, এমন দিক থেকে, যা তোমরা জানো না, টেরও পাও না। সংক্ষিপ্ত ইংরেজি সংস্করণে আছে: তোমাদের বুঝতে না দিয়েই। সুদ্দীর ব্যাখ্যার নজর আসার মুহূর্তের দিকে। ইবন কাসীরের নজর তার দিকের প্রতি, কোন দিক থেকে তা আসে। কোন আযাবের কথা বলা হচ্ছে, দুনিয়ার না আখিরাতের, সংগৃহীত তাফসীরগুলোর কোনোটিই তা বলে না। তাই এখানেও প্রশ্নটা খোলা থাকে, যেমন তাঁরা রেখেছেন।"
          },
          {
            "en": "Set against 39:54, the wording shifts. There the punishment comes and then you will not be helped; here the same clause returns, and the warning moves from its outcome to its manner: suddenly, while you do not perceive. As-Sa'di closes his comment on the verse with one sentence: wa kullu hadha haththun 'ala al-mubadara wa-ntihazi al-fursa, all of this urges hastening and seizing the opportunity. The word baghtatan has fuller treatment in the articles on 6:47, 12:107 and 26:202.",
            "bn": "৩৯:৫৪-এর পাশে রাখলে শব্দের বদলটা চোখে পড়ে। সেখানে আযাব আসে, তারপর আর সাহায্য মেলে না। এখানে একই বাক্যাংশ ফিরে আসে, আর সতর্কবাণীর নজর পরিণতি থেকে সরে যায় আসার ধরনে: হঠাৎ, তোমরা টেরও পাবে না। সা'দী আয়াতটির আলোচনা শেষ করেন একটি বাক্যে: ওয়া কুল্লু হাযা হাসসুন আলাল মুবাদারাতি ওয়ান্তিহাযিল ফুরসা, এসবই তাড়াতাড়ি এগিয়ে যাওয়ার আর সুযোগ কাজে লাগানোর তাগিদ। বাগতাতান শব্দের বিস্তারিত আলোচনা আছে ৬:৪৭, ১২:১০৭ ও ২৬:২০২ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Ahsan Elsewhere in Az-Zumar",
          "bn": "যুমারের অন্য আয়াতে আহসান"
        },
        "p": [
          {
            "en": "The surah has used this superlative twice before. 39:18 praises those who listen to speech and follow the best of it, fa-yattabi'una ahsanahu: the same verb and the same word, there describing people Allah has guided, here addressed as a command. 39:23 says that Allah has sent down ahsana al-hadith, the best statement, a consistent Book; that verse has its own article. Read together, the three verses move from what was sent down, to the people who follow its best, to the instruction to be among them.",
            "bn": "এই সূরায় শব্দটি এর আগে দুবার এসেছে। ৩৯:১৮ প্রশংসা করে তাদের, যারা কথা শোনে এবং তার উত্তমটির অনুসরণ করে, ফাইয়াত্তাবিঊনা আহসানাহু। একই ক্রিয়া, একই শব্দ। সেখানে তা আল্লাহর হিদায়াত পাওয়া মানুষের বর্ণনা, এখানে সরাসরি আদেশ। ৩৯:২৩ বলে, আল্লাহ নাযিল করেছেন আহসানাল হাদীস, সর্বোত্তম বাণী, সামঞ্জস্যপূর্ণ এক কিতাব। সে আয়াতের আলাদা লেখা আছে। তিনটি আয়াত একসঙ্গে পড়লে একটা ধারা দেখা যায়: যা নাযিল হয়েছে, যারা তার উত্তমটির অনুসরণ করে, আর তাদের দলে থাকার আদেশ।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it or names an occasion of revelation for it, so it is read here through its own wording and its place in the passage. That place matters for whom it addresses. At-Tabari's gloss speaks to ayyuha an-nas, O people, in general. The passage itself began in 39:53 with ya 'ibadiya, O My servants who have transgressed against themselves. Either way, the hearer is not a third party being described, but the person being spoken to.",
            "bn": "এই আয়াতের জন্য সংগৃহীত তাফসীরগুলোর কোনোটি এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি, নাযিলের কোনো উপলক্ষও বলেনি। তাই এখানে আয়াতটি পড়া হচ্ছে তার নিজের শব্দ আর আলোচনায় তার অবস্থান দিয়ে। কাকে সম্বোধন করা হচ্ছে, সে প্রশ্নে অবস্থানটা জরুরি। তাবারীর ব্যাখ্যা সম্বোধন করে আইয়্যুহান নাস, হে লোকসকল, অর্থাৎ সবাইকে। আর আলোচনাটির শুরু ৩৯:৫৩-এ, ইয়া ইবাদিয়া দিয়ে: হে আমার বান্দারা, যারা নিজেদের উপর বাড়াবাড়ি করেছ। যেভাবেই পড়ুন, শ্রোতা এখানে দূরের কোনো তৃতীয় পক্ষ নয়। সম্বোধন তাকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Read as Addressed to Me",
          "bn": "নিজেকে উদ্দেশ করে পড়া"
        },
        "p": [
          {
            "en": "That is also why the verse must not be turned outward. It addresses those who have transgressed against themselves and warns of a punishment that comes without notice. It describes what the text describes and licenses nothing against any living person or community. It gives nobody the right to name a calamity that has struck someone as this punishment, or to say of anyone that it reached them unaware. Its warning is for the listener about the listener, and its remedy, following the best, is the listener's work too.",
            "bn": "এ কারণেই আয়াতটিকে অন্যের দিকে ঘুরিয়ে দেওয়া চলে না। আয়াতটি সম্বোধন করে তাদের, যারা নিজেদের উপর বাড়াবাড়ি করেছে, আর সতর্ক করে এমন আযাব সম্পর্কে, যা খবর দিয়ে আসে না। আয়াতের ভাষা যা বর্ণনা করে, আয়াত শুধু সেটুকুই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি তা দেয় না। কারও উপর নেমে আসা বিপদকে এই আযাব বলে চিহ্নিত করার, কিংবা কারও সম্পর্কে এ কথা বলার যে আযাব তাকে বেখবর অবস্থায় ধরেছে, কোনো অধিকার এ আয়াত কাউকে দেয় না। এর সতর্কবাণী শ্রোতার জন্য, শ্রোতার নিজের সম্পর্কে। আর এর প্রতিকার, উত্তমের অনুসরণ, সেটাও শ্রোতারই কাজ।"
          },
          {
            "en": "What the verse leaves, then, is a practical question: which command, already known, is still waiting? On at-Tabari's reading, following the best means doing what was commanded and stopping at what was forbidden. On as-Sa'di's, it also means love, fear and hope of Allah, and goodwill toward His servants. Both can begin today in a small, fixed form: an obligation done on time, a forbidden habit set down, a kindness given without being asked. The verse names no date for what is coming, and that silence is the reason not to wait.",
            "bn": "তাহলে আয়াতটি হাতে রেখে যায় একটা বাস্তব প্রশ্ন: কোন আদেশটা জানা থাকা সত্ত্বেও এখনো অপেক্ষায় পড়ে আছে? তাবারীর পাঠে উত্তমের অনুসরণ মানে আদেশ পালন আর নিষেধের সীমায় থেমে যাওয়া। সা'দীর পাঠে এর সঙ্গে আছে আল্লাহর প্রতি ভালোবাসা, ভয় ও আশা, আর তাঁর বান্দাদের কল্যাণকামনা। দুটোই আজ শুরু করা যায়, ছোট আর নির্দিষ্ট কোনো রূপে: সময়মতো আদায় করা একটা ফরয, ছেড়ে দেওয়া একটা নিষিদ্ধ অভ্যাস, না চাইতেই করা একটা উপকার। যা আসছে, আয়াত তার কোনো তারিখ বলে না। অপেক্ষা না করার কারণ ওই নীরবতাই।"
          }
        ]
      }
    ]
  },
  "39:56": {
    "sections": [
      {
        "h": {
          "en": "Said Ahead of Time",
          "bn": "আগেভাগে শোনানো কথা"
        },
        "p": [
          {
            "en": "An taqula nafsun: that a soul should say. At-Tabari ties the clause straight back to the command before it: turn back to your Lord and submit to Him, lest a soul say. He reads an here as li-alla, so that not, and gives a parallel from 16:15, where the mountains are set in the earth an tamida bikum, meaning so that it does not sway with you. Al-Baghawi gives the same reading and the same parallel. The verse, then, is not a fresh topic. It is the reason attached to an instruction already given.",
            "bn": "আন তাকূলা নাফসুন: যাতে কোনো প্রাণকে বলতে না হয়। তাবারী বাক্যাংশটিকে সরাসরি আগের নির্দেশের সঙ্গে জুড়ে দেন: তোমাদের রবের দিকে ফিরে এসো, তাঁর কাছে আত্মসমর্পণ করো, যাতে কোনো প্রাণকে এ কথা বলতে না হয়। তাঁর মতে এখানে আন মানে লি-আল্লা, অর্থাৎ যাতে না। উদাহরণ দেন ১৬:১৫ থেকে, যেখানে পৃথিবীতে পাহাড় গেড়ে দেওয়া হয়েছে আন তামীদা বিকুম, মানে পৃথিবী যেন তোমাদের নিয়ে দুলে না ওঠে। বাগাভীও একই অর্থ নেন, একই উদাহরণ দেন। কাজেই আয়াতটি নতুন কোনো প্রসঙ্গ খোলে না। আগে দেওয়া একটি নির্দেশের সঙ্গে এ হলো তার কারণ।"
          },
          {
            "en": "The grammarians spell out what is left unsaid. Al-Qurtubi reports that the Kufans read it as so that a soul does not say, the Basrans as in caution against its saying, and a third view as before a soul says, matching the before the punishment comes of the two verses preceding. Al-Baghawi adds al-Mubarrid: hasten and beware lest a soul say; and az-Zajjaj: for fear that you reach a state in which you say this. Every version carries the same instruction: act before that sentence becomes yours.",
            "bn": "যে কথাটা উহ্য রয়ে গেছে, ব্যাকরণবিদেরা তা খুলে বলেন। কুরতুবী জানান, কুফার ব্যাকরণবিদেরা এর অর্থ নেন: যাতে কোনো প্রাণ না বলে। বসরার ব্যাকরণবিদেরা নেন: সে বলবে, এই আশঙ্কায় সাবধান হও। আরেক মতে অর্থ: কোনো প্রাণ বলার আগেই, যা আগের দুই আয়াতের 'আযাব আসার আগে' কথাটির সঙ্গে মেলে। বাগাভী যোগ করেন মুবাররাদের ব্যাখ্যা: তাড়াতাড়ি করো, সাবধান হও, যাতে কাউকে বলতে না হয়। আর যাজ্জাজের ব্যাখ্যা: পাছে তোমরা এমন অবস্থায় পৌঁছে যাও, যেখানে এ কথা বলতে হবে। প্রতিটি ব্যাখ্যার নির্দেশ একটাই: কথাটা নিজের হয়ে যাওয়ার আগেই কাজ শুরু করুন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Soul Left Unnamed",
          "bn": "নাম না নেওয়া এক প্রাণ"
        },
        "p": [
          {
            "en": "Why nafs, a soul, without the article? Al-Qurtubi relays az-Zamakhshari's answer in three possibilities. It may mean some souls only, the soul of the one who disbelieved. It may mean a soul marked out from the others, either by fierce persistence in disbelief or by a severe punishment. Or the indefinite may express many, as an Arab poet says one noble man would come to his aid and means crowds of them. On that last reading, the single soul of the verse stands for a great number of people saying one sentence.",
            "bn": "নাফস শব্দটি কেন নির্দিষ্ট না করে আনা হলো? কুরতুবী এর জবাবে যামাখশারীর তিনটি সম্ভাবনা উদ্ধৃত করেন। প্রথমত, এতে বোঝানো হতে পারে কিছু প্রাণকে, যে কুফরি করেছে তার প্রাণ। দ্বিতীয়ত, এমন এক প্রাণ, যা অন্যদের থেকে আলাদা হয়ে গেছে, হয় কুফরিতে কঠিন জেদের কারণে, নয়তো ভয়াবহ শাস্তির কারণে। তৃতীয়ত, অনির্দিষ্ট রূপটি সংখ্যার আধিক্য বোঝাতে পারে। যেমন এক আরব কবি বলেন, একজন সম্ভ্রান্ত লোক তার সাহায্যে ছুটে আসবে, অথচ তার মনে আছে দলে দলে মানুষ। এ ব্যাখ্যায় আয়াতের একটি প্রাণ আসলে বহু মানুষ, যারা সবাই একই কথা বলবে।"
          },
          {
            "en": "As-Sa'di reads the opening as a warning given in advance. Allah warned them, he says, against continuing in their heedlessness until a day comes to them on which they regret, and regret will not benefit. That phrase sets the frame for everything that follows. The regret in this verse is real and deep, but it arrives on the wrong side of the line. The listener now, by contrast, still stands on the side where regret can turn into a return, and that is why the sentence is being heard today.",
            "bn": "সা'দী শুরুর অংশটিকে পড়েন আগাম সতর্কবাণী হিসেবে। তিনি বলেন, আল্লাহ তাদের সাবধান করেছেন, যেন তারা গাফলতিতে ডুবে না থাকে, যতক্ষণ না এমন এক দিন এসে পড়ে, যেদিন তারা আফসোস করবে, কিন্তু আফসোস কোনো কাজে আসবে না। তাঁর এ কথাটাই পরের সবকিছুর কাঠামো ঠিক করে দেয়। এ আয়াতের আফসোস সত্যিকারের, গভীর। কিন্তু তা আসে সীমারেখার ভুল পাশে। আজকের শ্রোতা এখনো দাঁড়িয়ে আছেন সেই পাশে, যেখানে আফসোস ফিরে আসায় বদলে যেতে পারে। এ কারণেই কথাটা তাঁকে আজ শোনানো হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Calling Out to One's Grief",
          "bn": "নিজের আফসোসকে ডাক"
        },
        "p": [
          {
            "en": "Ya hasrata: O my regret. At-Tabari, on the authority of as-Suddi, glosses hasra as remorse. The final alif, he explains, stands for the speaker's own my: the original is ya hasrati, but in a cry for help the Arabs turn that ya into an alif and say ya waylata and ya nadama, giving it the form of a call. Al-Qurtubi adds the reason: the alif is lighter and allows the voice to be drawn out in calling. Both al-Qurtubi and al-Baghawi note that Abu Ja'far read it ya hasrataya, keeping both letters.",
            "bn": "ইয়া হাসরাতা: হায় আমার আফসোস। তাবারী সুদ্দীর সূত্রে হাসরার অর্থ বলেন অনুতাপ। শেষের আলিফটি, তাঁর ব্যাখ্যায়, বক্তার নিজের 'আমার' বোঝায়। মূল রূপ ইয়া হাসরাতী। কিন্তু সাহায্যের জন্য আর্তনাদ করার সময় আরবরা সেই ইয়া-কে আলিফে বদলে বলে ইয়া ওয়াইলাতা, ইয়া নাদামা, ডাকার রূপে। কুরতুবী কারণটাও বলেন: আলিফ উচ্চারণে হালকা, আর ডাকার সময় এতে আওয়াজ টেনে লম্বা করা যায়। কুরতুবী ও বাগাভী দুজনেই উল্লেখ করেন, আবু জাফর পড়েছেন ইয়া হাসরাতাইয়া, দুটো হরফই রেখে।"
          },
          {
            "en": "Al-Baghawi defines tahassur as grief over what has passed beyond reach, and records another reading of the cry: O regret, this is your hour. Either way, the soul addresses its own regret the way one calls for help, and no help comes from it. The picture is of a person with nothing left to call on except the feeling itself. Ibn Kathir places it on the Day of Resurrection: the wrongdoer who neglected repentance and turning back grieves, and wishes he had been among those who did good, sincere and obedient to Allah.",
            "bn": "বাগাভী তাহাসসুরের সংজ্ঞা দেন এভাবে: যা হাতছাড়া হয়ে গেছে তার জন্য মনোকষ্ট। আর্তনাদটির আরেকটি ব্যাখ্যাও তিনি উল্লেখ করেন: হে আফসোস, এখনই তোমার সময়। যেভাবেই পড়া হোক, প্রাণটি নিজের আফসোসকে ডাকে, যেমন মানুষ সাহায্যের জন্য ডাকে, কিন্তু সেখান থেকে কোনো সাহায্য আসে না। ছবিটা এমন এক মানুষের, যার ডাকার মতো আর কিছুই নেই, অনুভূতিটুকু ছাড়া। ইবন কাসীর দৃশ্যটি রাখেন কিয়ামতের দিনে। তওবা আর আল্লাহর দিকে ফেরায় যে অপরাধী অবহেলা করেছে, সে সেদিন আফসোস করবে, আর কামনা করবে, হায়, যদি সে আল্লাহর একনিষ্ঠ, অনুগত সৎকর্মশীলদের একজন হতো।"
          }
        ]
      },
      {
        "h": {
          "en": "Readings of Fi Janbi-llah",
          "bn": "ফী জানবিল্লাহর অর্থ নিয়ে মতগুলো"
        },
        "p": [
          {
            "en": "Ala ma farrattu fi janbi-llah: over what I neglected fi janbi-llah. At-Tabari explains the whole clause as what I wasted of acting on what Allah commanded me, and the way I fell short in obeying Allah in the world, and says the people of interpretation said the same. He gives Mujahid, by two chains, as saying: in the command of Allah; and as-Suddi: what I left undone of the command of Allah. The Muyassar joins the two strands: what I wasted in the world of acting on Allah's command, and my shortfall in obeying Him and in His right.",
            "bn": "আলা মা ফাররাততু ফী জানবিল্লাহ: আল্লাহর জানব-এর ব্যাপারে আমি যে অবহেলা করেছি, তার জন্য। তাবারী পুরো বাক্যাংশটি ব্যাখ্যা করেন এভাবে: আল্লাহ আমাকে যা করতে বলেছিলেন, সে অনুযায়ী আমল করা আমি নষ্ট করেছি, আর দুনিয়ায় আল্লাহর আনুগত্যে কমতি করেছি। তিনি বলেন, ব্যাখ্যাকারেরাও একই কথা বলেছেন। দুটি সনদে তিনি মুজাহিদের উক্তি আনেন: আল্লাহর আদেশের ব্যাপারে। আর সুদ্দীর উক্তি: আল্লাহর আদেশের যা আমি পালন না করে ফেলে রেখেছি। মুয়াসসার দুটো ধারা একসঙ্গে বাঁধে: দুনিয়ায় আল্লাহর আদেশ মেনে আমল করার যে সুযোগ আমি নষ্ট করেছি, আর তাঁর আনুগত্যে ও তাঁর হকে যে কমতি করেছি।"
          },
          {
            "en": "Others gave a different word for the same debt. Al-Baghawi reports al-Hasan: I fell short in obedience to Allah; Mujahid: in the command of Allah; and Sa'id ibn Jubayr: in the right of Allah. As-Sa'di says: in the side of His right. Al-Qurtubi adds ad-Dahhak, for whom it means the remembrance of Allah, which he explains as the Qur'an and acting on it, and Abu 'Ubayda, for whom it means the reward of Allah. Ibn 'Arafa, in al-Qurtubi's report, reads it as what I left of Allah's command, citing the Arab saying: I did not do that in janb of my need.",
            "bn": "একই ঋণের জন্য অন্যেরা অন্য শব্দ বেছে নিয়েছেন। বাগাভী হাসানের উক্তি আনেন: আল্লাহর আনুগত্যে আমি কমতি করেছি। মুজাহিদের উক্তি: আল্লাহর আদেশের ব্যাপারে। আর সাঈদ ইবন জুবায়রের উক্তি: আল্লাহর হকের ব্যাপারে। সা'দী বলেন: তাঁর হকের দিকটিতে। কুরতুবী যোগ করেন দাহহাকের ব্যাখ্যা, যাঁর মতে এর অর্থ আল্লাহর জিকির, আর জিকির বলতে তিনি বোঝান কুরআন ও তার উপর আমল। আবু উবায়দার মতে এর অর্থ আল্লাহর দেওয়া সওয়াব। কুরতুবীর বর্ণনায় ইবন আরাফা এর অর্থ নেন: আল্লাহর আদেশের যা আমি ছেড়ে দিয়েছি। প্রমাণ হিসেবে তিনি আরবদের একটি কথা আনেন: আমার প্রয়োজনের জানব-এ আমি ওই কাজ করিনি।"
          },
          {
            "en": "Two linguists started from the word's everyday use. Al-Farra', in al-Qurtubi, says janb is nearness and neighbourhood, as people say a man lives in the janb of another, in his vicinity: so the soul regrets neglecting to seek His nearness, which is Paradise. Az-Zajjaj reads it as the road that is Allah's road, to which He called me, since the Arabs call a cause or way to a thing its janb. Both al-Qurtubi and al-Baghawi add the side that leads to Allah's pleasure. Every gloss gathered here names something the servant owed and let slip.",
            "bn": "দুজন ভাষাবিদ শুরু করেছেন শব্দটির দৈনন্দিন ব্যবহার থেকে। কুরতুবীর উদ্ধৃতিতে ফাররা বলেন, জানব মানে নৈকট্য ও প্রতিবেশ। আরবরা বলে, অমুক লোক অমুকের জানব-এ থাকে, মানে তার পাশে, তার প্রতিবেশে। সে হিসেবে প্রাণটির আফসোস হলো: আল্লাহর নৈকট্য, অর্থাৎ জান্নাত, পাওয়ার চেষ্টায় সে অবহেলা করেছে। যাজ্জাজের মতে এর অর্থ আল্লাহর পথ, যে পথের দিকে তিনি ডেকেছিলেন। কারণ আরবরা কোনো কিছুর উপায় বা পথকে তার জানব বলে। কুরতুবী ও বাগাভী দুজনেই আরেকটি মত আনেন: যে দিকটা আল্লাহর সন্তুষ্টির দিকে নিয়ে যায়। এখানে জড়ো করা প্রতিটি ব্যাখ্যাই এমন কিছুর নাম, যা বান্দার উপর পাওনা ছিল আর সে তা হাতছাড়া করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Mockery Added to Neglect",
          "bn": "অবহেলার উপর ঠাট্টা"
        },
        "p": [
          {
            "en": "Wa in kuntu la-mina-s-sakhirin: and I was indeed among the mockers. At-Tabari explains: among those who ridiculed Allah's command, His Book, His Messenger and the believers. As-Suddi, in his report, says: the mockers of the Prophet ﷺ, of the Book and of what he brought. Al-Qurtubi renders the clause as and I was nothing but one of the mockers, and names their target as the Qur'an, the Messenger and the friends of Allah. He also reads the clause grammatically as a circumstance: I neglected while I was mocking, so the two failures happened together.",
            "bn": "ওয়া ইন কুনতু লামিনাস সাখিরীন: আর আমি তো ছিলাম ঠাট্টাকারীদের দলে। তাবারী ব্যাখ্যা করেন: যারা আল্লাহর আদেশ, তাঁর কিতাব, তাঁর রাসূল আর মুমিনদের নিয়ে উপহাস করত, তাদের দলে। সুদ্দীর বর্ণনায়: যারা নবী ﷺ-কে, কিতাবকে আর তিনি যা নিয়ে এসেছেন তা নিয়ে বিদ্রূপ করত। কুরতুবী বাক্যটির অর্থ করেন: আমি ঠাট্টাকারীদের একজন ছাড়া আর কিছুই ছিলাম না। তাদের ঠাট্টার লক্ষ্য হিসেবে তিনি উল্লেখ করেন কুরআন, রাসূল আর আল্লাহর ওলিদের। ব্যাকরণের দিক থেকে তিনি বাক্যটিকে অবস্থাবাচক হিসেবেও পড়েন: আমি অবহেলা করেছি ঠাট্টারত অবস্থায়। অর্থাৎ দুটি ব্যর্থতা ঘটেছে একসঙ্গে।"
          },
          {
            "en": "Qatada's comment, given by at-Tabari, al-Baghawi and al-Qurtubi, puts the two halves in order: it was not enough for him to waste obedience to Allah; he went on to mock the people who obeyed. At-Tabari adds Qatada's remark that this is the saying of a certain class among them. Ibn Kathir reads the confession as: my deeds in the world were the deeds of a mocker, not of a person who was certain and believed. As-Sa'di narrows it to the recompense itself: he mocked the idea that it would come, until he saw it with his own eyes.",
            "bn": "কাতাদার মন্তব্যটি তাবারী, বাগাভী ও কুরতুবী তিনজনেই এনেছেন, আর তাতে দুই অংশের ক্রম স্পষ্ট হয়: আল্লাহর আনুগত্য নষ্ট করেই সে থামেনি, যারা আনুগত্য করত তাদের নিয়েও ঠাট্টা শুরু করেছে। তাবারী কাতাদার আরেকটি কথা যোগ করেন: এ হলো তাদের মধ্যে এক শ্রেণির কথা। ইবন কাসীর স্বীকারোক্তিটি পড়েন এভাবে: দুনিয়ায় আমার আমল ছিল ঠাট্টাকারীর আমল, দৃঢ় বিশ্বাসী আর সত্য মেনে নেওয়া মানুষের আমল নয়। সা'দী একে সীমিত করেন প্রতিদানের প্রশ্নে: প্রতিদান আসবে, এ কথা নিয়ে সে ঠাট্টা করত, যতক্ষণ না নিজের চোখে তা দেখল।"
          }
        ]
      },
      {
        "h": {
          "en": "Hope With a Deadline",
          "bn": "আশা, সঙ্গে সময়সীমা"
        },
        "p": [
          {
            "en": "This verse comes three after the great call of hope in 39:53, which has its own article. What matters here is the link. Ma'arif al-Qur'an says 39:56 to 39:58 elaborate the subject of 39:53 to 39:55: no sinner of any description should despair of Allah's mercy, for if he repents, Allah forgives all his past sins. But by opening each of the three with lest a soul say, the passage reminds the listener that repentance has a deadline, and that the deadline falls before death.",
            "bn": "মহান আশার ডাক এসেছে ৩৯:৫৩ আয়াতে, যার আলাদা প্রবন্ধ আছে। এ আয়াত তার তিন আয়াত পরে। এখানে দেখার বিষয় দুটির সংযোগ। মাআরিফুল কুরআন বলে, ৩৯:৫৬ থেকে ৩৯:৫৮ আয়াত ৩৯:৫৩ থেকে ৩৯:৫৫ আয়াতের বিষয়টিকেই বিস্তারিত করে। কোনো গুনাহগার, যে ধরনেরই হোক, আল্লাহর রহমত থেকে নিরাশ হবে না, কারণ তওবা করলে আল্লাহ তার আগের সব গুনাহ মাফ করে দেন। কিন্তু তিনটি আয়াতই 'যাতে কোনো প্রাণকে বলতে না হয়' দিয়ে শুরু করে শ্রোতাকে মনে করিয়ে দেওয়া হয়েছে, তওবার একটা সময়সীমা আছে। আর সে সীমা মৃত্যুর আগেই।"
          },
          {
            "en": "The other commentators read the same urgency in the verses just before. The Muyassar opens its gloss on this verse with obey your Lord and turn to Him in repentance, so that no soul regrets. Ibn Kathir explains 39:54 as hasten to repent and do righteous deeds before His wrath comes upon you. Ma'arif al-Qur'an concludes that the forgiveness of Allah is very extensive but is won by repenting before death. Hope and urgency do not compete in this passage. The open door and the closing hour belong to one message.",
            "bn": "অন্য তাফসীরকারেরাও ঠিক আগের আয়াতগুলোতে একই তাড়া দেখেন। মুয়াসসার এ আয়াতের ব্যাখ্যা শুরুই করে এভাবে: তোমাদের রবের আনুগত্য করো, তাঁর কাছে তওবা করো, যাতে কোনো প্রাণকে অনুতাপ করতে না হয়। ইবন কাসীর ৩৯:৫৪ আয়াতের অর্থ করেন: তাঁর ক্রোধ নেমে আসার আগেই তাড়াতাড়ি তওবা করো আর নেক আমল করো। মাআরিফুল কুরআনের উপসংহার: আল্লাহর ক্ষমা অত্যন্ত প্রশস্ত, তবে তা পাওয়া যায় মৃত্যুর আগে তওবা করলে। এ অংশে আশা আর তাড়া পরস্পরের প্রতিদ্বন্দ্বী নয়। খোলা দরজা আর ফুরিয়ে আসা সময়, দুটোই একই বার্তার অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Sayings in Sequence",
          "bn": "পরপর তিনটি কথা"
        },
        "p": [
          {
            "en": "Two more sayings follow, each introduced the same way: if only Allah had guided me, in 39:57, and, on seeing the punishment, if only I had another turn, in 39:58. Ma'arif al-Qur'an allows two readings. The three wishes could belong to different people, or they could come one after another from a single group. Since the last is said after the punishment is seen, the first two would come before it: first the memory of shortcomings in this verse, then an excuse that blames guidance, and finally the wish to be sent back.",
            "bn": "এরপর আরও দুটি কথা আসে, একইভাবে শুরু হয়ে। ৩৯:৫৭ আয়াতে: আল্লাহ যদি আমাকে হিদায়াত দিতেন। আর ৩৯:৫৮ আয়াতে, শাস্তি দেখার সময়: যদি আরেকবার ফিরে যাওয়ার সুযোগ পেতাম। মাআরিফুল কুরআন দুই রকম পড়ার সুযোগ রাখে। তিনটি কামনা ভিন্ন ভিন্ন মানুষের হতে পারে। আবার একই দলের মুখ থেকে একটার পর একটা আসতেও পারে। শেষ কথাটি যেহেতু শাস্তি দেখার পরে, তাই প্রথম দুটি আসবে তার আগে। প্রথমে এ আয়াতে নিজের ত্রুটির কথা মনে পড়া, তারপর হিদায়াতের উপর দোষ চাপানো একটি অজুহাত, আর সবশেষে দুনিয়ায় ফেরত পাঠানোর আকুতি।"
          },
          {
            "en": "Ibn Kathir relays, through 'Ali ibn Abi Talhah, a remark of Ibn 'Abbas (RA) on these verses: Allah tells us what His servants will say before they say it, and what they will do before they do it, and he recites 35:14, none can inform you like the One who is All-Aware. Then 39:59 answers the excuse directly: My verses did come to you, and you denied them, were arrogant, and were among the disbelievers. The sentences are announced early, and so is their reply.",
            "bn": "এ আয়াতগুলো প্রসঙ্গে ইবন কাসীর আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর একটি কথা উদ্ধৃত করেন: বান্দারা কী বলবে তা বলার আগেই আল্লাহ আমাদের জানিয়ে দেন, আর কী করবে তা করার আগেই। এরপর তিনি ৩৫:১৪ আয়াত পড়েন: সর্বজ্ঞের মতো কেউ তোমাকে খবর দিতে পারে না। তারপর ৩৯:৫৯ আয়াত অজুহাতটির সরাসরি জবাব দেয়: আমার আয়াত তো তোমার কাছে এসেছিল, তুমি সেগুলো মিথ্যা বলেছ, অহংকার করেছ, আর কাফিরদের দলে ছিলে। কথাগুলো আগেভাগে জানিয়ে দেওয়া হয়েছে, জবাবটাও।"
          }
        ]
      },
      {
        "h": {
          "en": "Sittings Without His Remembrance",
          "bn": "জিকিরহীন বৈঠক"
        },
        "p": [
          {
            "en": "None of the tafsirs read for this verse attaches a sound hadith to its revelation. Al-Qurtubi brings a general narration on regret, not tied to the verse, and says Abu Dawud records it in meaning. In Abu Dawud's wording (4856), from Abu Hurayrah (RA), the Messenger of Allah ﷺ said: Whoever sits in a sitting in which he does not remember Allah, there is upon him from Allah a tirah; and whoever lies down in a resting place in which he does not remember Allah, there is upon him from Allah a tirah. Al-Qurtubi explains tirah as regret.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই আয়াতটির নাযিলের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। কুরতুবী আফসোস নিয়ে একটি সাধারণ বর্ণনা আনেন, যা এ আয়াতের সঙ্গে বাঁধা নয়, আর বলেন আবু দাউদ অর্থগতভাবে তা বর্ণনা করেছেন। আবু দাউদের ভাষ্যে (৪৮৫৬) আবু হুরায়রা (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন: যে কোনো বৈঠকে বসে আর সেখানে আল্লাহর জিকির করে না, তার উপর আল্লাহর পক্ষ থেকে তিরাহ হবে। আর যে কোনো শয্যায় শোয় আর সেখানে আল্লাহর জিকির করে না, তার উপর আল্লাহর পক্ষ থেকে তিরাহ হবে। কুরতুবী তিরাহর অর্থ বলেন আফসোস।"
          },
          {
            "en": "Al-Qurtubi then quotes Ibrahim at-Taymi on the regrets of the Day of Resurrection. One is that a man sees the wealth Allah gave him in the world in another person's scale: the heir used it rightly, so the reward is the heir's and the burden his. Another is that a man sees the servant Allah placed under him nearer in rank to Allah than himself, or sees someone he knew to be blind in the world now seeing, while he himself is blind. Each regret is a reversal he could have prevented.",
            "bn": "এরপর কুরতুবী কিয়ামতের দিনের আফসোস নিয়ে ইবরাহীম তাইমীর কথা উদ্ধৃত করেন। একটি আফসোস হলো, আল্লাহ দুনিয়ায় যে সম্পদ কাউকে দিয়েছিলেন, সে তা দেখবে অন্যের পাল্লায়। উত্তরাধিকারী তা ন্যায়ের পথে খরচ করেছে, তাই সওয়াব তার আর বোঝা এই লোকের। আরেকটি আফসোস হলো, আল্লাহ যে গোলামকে তার অধীন করে দিয়েছিলেন, তাকে সে দেখবে আল্লাহর কাছে নিজের চেয়ে উঁচু মর্যাদায়। কিংবা দুনিয়ায় যাকে অন্ধ বলে চিনত, তাকে দেখবে চোখে দেখতে পাচ্ছে, আর সে নিজে অন্ধ। প্রতিটি আফসোসই এমন এক উল্টে যাওয়া, যা সে চাইলে ঠেকাতে পারত।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Sentence Is Spoken",
          "bn": "কথাটা মুখে আসার আগে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse reports words a soul will say on the Day, and the commentators tie them to neglect, mockery and disbelief. It describes what the text describes and licenses nothing against any living person or community. No one may point at a neighbour, a relative or a group and name them the soul of this verse. The sentence is given to each listener about himself, while it is still unspoken, so that he can make sure it never becomes his own.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি জানায় কিয়ামতের দিন কোনো প্রাণ কী বলবে, আর তাফসীরকারেরা কথাগুলো জোড়েন অবহেলা, ঠাট্টা আর কুফরির সঙ্গে। আয়াতটি শুধু সেটুকুই বর্ণনা করে, যা এর পাঠে আছে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। প্রতিবেশী, আত্মীয় বা কোনো দলের দিকে আঙুল তুলে কেউ বলতে পারে না, এরাই এ আয়াতের সেই প্রাণ। প্রত্যেক শ্রোতাকে কথাটা শোনানো হচ্ছে তার নিজের ব্যাপারে, যখন তা এখনো মুখে আসেনি, যাতে সে নিশ্চিত করতে পারে, কথাটা কখনো তার হয়ে উঠবে না।"
          },
          {
            "en": "The regret here is not over a single great crime. It is over neglect, the slow kind, and every gloss the commentators gave names something ordinary: Allah's command, His right, obedience, remembrance and the Qur'an, the road He called to. That is where the remedy lies too. The verses before this one open the door, and this one shows what waiting too long costs. A person who hears both today can still turn regret into return, and that is why the warning was given in advance.",
            "bn": "এখানে আফসোস কোনো একটা বিরাট অপরাধের জন্য নয়। আফসোস অবহেলার জন্য, সেই ধীরে ধীরে জমে ওঠা অবহেলা। তাফসীরকারদের প্রতিটি ব্যাখ্যা এমন কিছুর নাম নেয়, যা প্রতিদিনের: আল্লাহর আদেশ, তাঁর হক, আনুগত্য, জিকির ও কুরআন, তিনি যে পথের দিকে ডেকেছেন সেই পথ। প্রতিকারও আছে ঠিক সেখানেই। আগের আয়াতগুলো দরজা খুলে দেয়, আর এ আয়াত দেখায় বেশি দেরি করার দাম। যে আজ দুটোই শোনে, সে এখনো আফসোসকে ফিরে আসায় বদলে নিতে পারে। এ জন্যই সতর্কবাণীটা আগেভাগে দেওয়া হয়েছে।"
          }
        ]
      }
    ]
  },
  "39:58": {
    "sections": [
      {
        "h": {
          "en": "Spoken Once It Is Seen",
          "bn": "চোখে দেখার পরের কথা"
        },
        "p": [
          {
            "en": "Aw taqula hina tara l-'adhaba law anna li karratan fa-akuna mina l-muhsinin: or lest it say, when it sees the punishment, if only I had a return, so that I could be among the doers of good. The verse is twelve words in Arabic, and it is the third of the sayings that 39:56 opens with lest a soul say; the article on 39:56 sets out how the three relate. Al-Qurtubi names the subject: he means that this soul, when it sees the punishment, says: if only I had a return.",
            "bn": "আও তাকূলা হীনা তারাল আযাবা লাও আন্না লী কাররাতান ফাআকূনা মিনাল মুহসিনীন: অথবা শাস্তি দেখে কেউ যেন না বলে, আহা, একবার যদি ফিরে যাওয়ার সুযোগ পেতাম, তাহলে সৎকর্মশীলদের দলে থাকতাম। আরবিতে আয়াতটি বারোটি শব্দের। ৩৯:৫৬ আয়াত 'যাতে কেউ না বলে' দিয়ে যে কথাগুলোর সূচনা করেছে, এটি তার তৃতীয়টি। তিনটি কথার পারস্পরিক সম্পর্ক ৩৯:৫৬ আয়াতের আলোচনায় এসেছে। কথাটি কার, কুরতুবী তা স্পষ্ট করে দেন। তাঁর ব্যাখ্যায় এখানে সেই নফসের কথাই হচ্ছে, যে শাস্তি দেখে বলবে: আহা, একবার যদি ফিরতে পারতাম।"
          },
          {
            "en": "Each commentator adds a word of his own to hina tara l-'adhab, when it sees the punishment. Al-Baghawi adds 'iyanan: seeing it plainly, face to face. As-Sa'di adds that the soul is now certain the punishment is coming upon it. The Muyassar pictures Allah's punishment as having already closed round the soul on the Day of Reckoning. Sight, certainty and encirclement are three sides of a single moment, and in all three of them the wish is spoken after the seeing.",
            "bn": "হীনা তারাল আযাব, অর্থাৎ যখন সে শাস্তি দেখবে। এ অংশে প্রত্যেক তাফসীরকার নিজের একটা শব্দ যোগ করেন। বাগাভী বলেন ইয়ানান, মানে নিজের চোখে, একেবারে সামনাসামনি। সা'দী যোগ করেন, শাস্তি যে তার উপর আসছেই, এ ব্যাপারে সে তখন পুরোপুরি নিশ্চিত। মুয়াসসারের ছবিতে হিসাবের দিনে আল্লাহর শাস্তি এরই মধ্যে তাকে চারদিক থেকে ঘিরে ফেলেছে। চোখে দেখা, মনে নিশ্চিত হওয়া, চারপাশ থেকে ঘেরাও: একই মুহূর্তের তিনটি দিক। আর তিনটিতেই আকাঙ্ক্ষাটা মুখে আসে দেখার পরে।"
          },
          {
            "en": "The word al-'adhab has already been heard twice in this passage. 39:54 commands turning back to Allah and submitting to Him before the punishment comes upon you, and 39:55 repeats the phrase, before the punishment comes. Here the same punishment has come and is seen. The commands were set before it; the wish is spoken once it arrives. The verse lets a reader hear both ends of that span while still standing at the earlier end, where the commands can still be obeyed.",
            "bn": "আল-আযাব শব্দটি এই অংশে আগেও দুবার এসেছে। ৩৯:৫৪ আয়াত আদেশ দেয় আল্লাহর দিকে ফিরে আসতে আর তাঁর কাছে আত্মসমর্পণ করতে, শাস্তি আসার আগেই। ৩৯:৫৫ আয়াতে আবার সেই কথা: শাস্তি আসার আগে। এ আয়াতে সেই শাস্তি এসে পড়েছে, একেবারে চোখের সামনে। আদেশগুলো দেওয়া হয়েছিল তার আগে, আর আকাঙ্ক্ষাটা মুখে আসে তা এসে যাওয়ার পর। পাঠক এখনো আগের প্রান্তেই দাঁড়িয়ে, যেখানে আদেশ মানার সুযোগ আছে। অথচ আয়াত তাকে দুই প্রান্তের কথাই শুনিয়ে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Karra, Glossed as Raj'a",
          "bn": "কাররা মানে রাজআ"
        },
        "p": [
          {
            "en": "The wish is law anna li karratan: if only I had a karra. The commentators who gloss the word all reach for the same synonym, raj'a, a return. Al-Qurtubi gives only that. Al-Baghawi and as-Sa'di say a return to the world, and the Muyassar a return to the life of this world. Ibn Kathir turns the noun into a picture: the soul longs to be brought back to the abode, the dar, and there to do good work. Every gloss faces the same way: back.",
            "bn": "আকাঙ্ক্ষাটি হলো লাও আন্না লী কাররাতান: আহা, যদি আমার একটা কাররা থাকত। যাঁরা শব্দটির ব্যাখ্যা দিয়েছেন, সবাই একই প্রতিশব্দ এনেছেন: রাজআ, অর্থাৎ ফিরে যাওয়া। কুরতুবী এটুকুই বলেন। বাগাভী আর সা'দী বলেন দুনিয়ায় ফিরে যাওয়া, মুয়াসসার বলে দুনিয়ার জীবনে ফেরা। ইবন কাসীর শব্দটিকে একটা দৃশ্যে রূপ দেন। তাঁর ব্যাখ্যায় নফসটি কামনা করবে, আহা, যদি আবার সেই আবাসে ফিরিয়ে দেওয়া হতো, তাহলে সেখানে ভালো আমল করত। সব ব্যাখ্যার মুখ একই দিকে: পেছনে ফেরা।"
          },
          {
            "en": "Ibn Kathir's English abridgement puts it as wishing he could go back to this world so that he could do righteous deeds. Ma'arif al-Qur'an has the speaker wish to be sent back into the world to become an observing believer, obeying the commandments of Allah at its best. In none of these glosses does the soul ask for the punishment to be lifted or for the past to be erased. What it asks for is ground to stand on and time to act again.",
            "bn": "ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণে কথাটা এমন: সে চাইবে এই দুনিয়ায় ফিরে যেতে, যাতে নেক আমল করতে পারে। মাআরিফুল কুরআনের ভাষায় সে কামনা করবে, তাকে যেন দুনিয়ায় ফেরত পাঠানো হয়, যাতে সে আমলদার মুমিন হয়ে সবচেয়ে সুন্দরভাবে আল্লাহর হুকুম মানতে পারে। লক্ষ করুন, এসব ব্যাখ্যার কোনোটিতেই সে শাস্তি তুলে নেওয়ার আবদার করে না, অতীত মুছে ফেলার কথাও বলে না। সে চায় দাঁড়ানোর মতো একটু জমিন আর আবার কাজ করার মতো কিছু সময়।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Good-Doers It Means",
          "bn": "কোন সৎকর্মশীলদের কথা"
        },
        "p": [
          {
            "en": "Fa-akuna mina l-muhsinin: and be among the doers of good. Here the glosses part ways over who those people are. Al-Baghawi gives a single word, al-muwahhidin, those who affirm that Allah is one. At-Tabari carries a report from Ibn 'Abbas, through 'Ali ibn Abi Talha, that glosses it as al-muhtadin, the rightly guided. The Muyassar spells it out: those who did good by obeying their Lord and acting on what the messengers commanded them.",
            "bn": "ফাআকূনা মিনাল মুহসিনীন: আর আমি সৎকর্মশীলদের দলে থাকতাম। এরা কারা, এখানে এসে ব্যাখ্যাগুলো আলাদা পথ ধরে। বাগাভী একটিমাত্র শব্দ দেন: মুওয়াহহিদীন, যারা আল্লাহকে এক বলে মানে। তাবারী আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন, যেখানে শব্দটির অর্থ মুহতাদীন, অর্থাৎ হিদায়াতপ্রাপ্তরা। মুয়াসসার খুলে বলে: যারা রবের আনুগত্য করে আর রাসূলগণের আদেশ অনুযায়ী আমল করে সৎকর্মশীল হয়েছে, তারাই।"
          },
          {
            "en": "Ibn Kathir's gloss speaks instead of the deed itself: to do the work well, tuhsina l-'amal. So one reading centres the word on belief in Allah's oneness, one on guidance, one on obedience to the messengers' commands, and one on good work. None of the commentators sets his reading against the others, and this article does not rank them. The verse before has the soul name the muttaqin as the company it would have joined; this one names the muhsinin.",
            "bn": "ইবন কাসীরের ব্যাখ্যা আবার সরাসরি কাজের কথা বলে: তুহসিনাল আমাল, অর্থাৎ আমল সুন্দর করা। ফলে এক ব্যাখ্যার কেন্দ্রে আল্লাহর একত্বে বিশ্বাস, আরেকটিতে হিদায়াত, আরেকটিতে রাসূলদের আদেশ মানা, আর একটিতে ভালো আমল। কোনো তাফসীরকারই নিজের ব্যাখ্যাকে অন্যদের বিপরীতে দাঁড় করাননি, এই আলোচনাও এদের মধ্যে কাউকে এগিয়ে রাখে না। আগের আয়াতে নফসটি বলে, সে মুত্তাকীনদের দলে থাকত। এ আয়াতে সে দলের নাম মুহসিনীন।"
          }
        ]
      },
      {
        "h": {
          "en": "Fa-Akuna, Read Two Ways",
          "bn": "ফাআকূনা: দুই রকম পাঠ"
        },
        "p": [
          {
            "en": "At-Tabari pauses on the grammar of fa-akuna, whose verb ends in the accusative, and gives two ways to account for it. It may be the answer of law, the reply that completes the wish. Or it may be joined back to the place of karra, because karra carries the sense of a verb: if only I could return, law anna li an akurra. For the second he cites a line of poetry: you have nothing of her but memory and regret, and to ask her riders where they headed.",
            "bn": "ফাআকূনা শব্দের ক্রিয়াটির শেষে যবর, আরবি ব্যাকরণে যাকে নাসব বলে। এর কারণ নিয়ে তাবারী একটু থামেন এবং দুটি ব্যাখ্যা দেন। হতে পারে এটি 'লাও'-এর জবাব, যা আকাঙ্ক্ষাটিকে পূর্ণ করে। আবার হতে পারে এটি কাররা শব্দের জায়গার সঙ্গে জোড়া, কারণ কাররার ভেতরে একটা ক্রিয়ার অর্থ আছে: যদি আমি ফিরতে পারতাম, লাও আন্না লী আন আকুররা। দ্বিতীয়টির পক্ষে তিনি একটি কবিতার চরণ আনেন: তার কাছ থেকে তোমার ভাগে স্মৃতি আর আফসোস ছাড়া কিছু নেই, আর আছে তার আরোহীদের খোঁজ করা, তারা কোন দিকে গেল।"
          },
          {
            "en": "In that line tas'ala, to ask, takes the accusative because it is joined to the place of dhikra, memory. Al-Qurtubi gives the same pair and calls the first the answer of the wish. He cites the line al-Farra' recited, reading khashya, fear, where at-Tabari's copy has hasra, regret, and another that his printed text ascribes to Maysun al-Kalbiyya: a rough cloak with my eye at rest is dearer to me than sheer cloth. On the first face goodness follows the return; on the second both sit inside the wish. Neither commentator chooses.",
            "bn": "চরণটিতে তাসআলা, অর্থাৎ খোঁজ করা, শব্দেও যবর এসেছে, কারণ এটি যিকরা বা স্মৃতির জায়গার সঙ্গে জোড়া। কুরতুবীও একই দুটি ব্যাখ্যা দেন, প্রথমটিকে বলেন আকাঙ্ক্ষার জবাব। তিনিও চরণটি আনেন এবং জানান যে ফাররা তা আবৃত্তি করেছিলেন। তাবারীর পাঠে যেখানে হাসরা, অর্থাৎ আফসোস, কুরতুবীর পাঠে সেখানে খাশইয়া, অর্থাৎ ভয়। আরেকটি চরণ তাঁর মুদ্রিত পাঠে মায়সূন আল-কালবিয়্যার নামে আছে: মোটা চাদর গায়ে আর চোখে শান্তি, মিহি পাতলা কাপড়ের চেয়ে আমার কাছে তা-ই প্রিয়। প্রথম ব্যাখ্যায় ভালো হওয়াটা ফেরার ফল, দ্বিতীয়টিতে দুটোই একসঙ্গে কামনার ভেতরে। দুজনের কেউই কোনোটিকে বেছে নেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "If the Return Were Granted",
          "bn": "ফেরার সুযোগ পেলে কী হতো"
        },
        "p": [
          {
            "en": "Would the return help if it were granted? At-Tabari answers with Ibn 'Abbas, again through 'Ali ibn Abi Talha: Allah has told us that if they were sent back, they would not be able to reach guidance. Ibn 'Abbas recites 6:28, which says that had they been returned they would have gone back to what they were forbidden, and that they are liars. Ibn Kathir carries the same report from Ibn 'Abbas and ends it at the same verse.",
            "bn": "ফেরার সুযোগ দেওয়া হলে কি কোনো লাভ হতো? তাবারী এর জবাব দেন ইবন আব্বাস (রাঃ)-এর কথায়, এবারও আলী ইবন আবী তালহার সূত্রে: আল্লাহ জানিয়ে দিয়েছেন, তাদের ফেরত পাঠানো হলেও তারা হিদায়াত পর্যন্ত পৌঁছাতে পারত না। ইবন আব্বাস (রাঃ) এরপর ৬:২৮ আয়াত পড়েন। সেখানে বলা হয়েছে, ফেরত পাঠালে তারা আবার সেই কাজেই ফিরে যেত যা থেকে তাদের নিষেধ করা হয়েছিল, আর তারা মিথ্যাবাদী। ইবন কাসীরও ইবন আব্বাস (রাঃ)-এর একই বর্ণনা আনেন, শেষও করেন ওই আয়াতে।"
          },
          {
            "en": "At-Tabari's version runs further. Ibn 'Abbas also recites 6:110, We turn their hearts and their eyes, as they did not believe in it the first time, and says that if they were returned to the world they would be kept from guidance, as they were kept from it the first time, while they were in the world. That is his reading as at-Tabari records it, and it is reported here without any further argument built on it.",
            "bn": "তাবারীর বর্ণনা আরও এগোয়। ইবন আব্বাস (রাঃ) ৬:১১০ আয়াতও পড়েন: আমি তাদের অন্তর ও দৃষ্টি ঘুরিয়ে দেব, যেমন তারা প্রথমবার এতে ঈমান আনেনি। তারপর তিনি বলেন, দুনিয়ায় ফিরিয়ে দেওয়া হলেও তাদের আর হিদায়াতের মাঝে আড়াল পড়ত, ঠিক যেমন দুনিয়ায় থাকতে প্রথমবার পড়েছিল। এটি ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা, তাবারী যেভাবে লিপিবদ্ধ করেছেন। এখানে তা হুবহু তুলে ধরা হলো, এর উপর বাড়তি কোনো যুক্তি দাঁড় করানো হয়নি।"
          },
          {
            "en": "As-Sa'di answers from another side. In his reading, Allah's reply is that the return is neither possible nor of any use: these are empty wishes with no reality behind them, because a servant sent back would be given no new explanation beyond the first. Ibn 'Abbas grounds the point in what Allah has told about them; as-Sa'di grounds it in the explanation already given. Both say the wish would not help, for different reasons. The reply itself comes in 39:59.",
            "bn": "সা'দী জবাব দেন অন্য দিক থেকে। তাঁর ব্যাখ্যায় আল্লাহর উত্তর হলো, ফেরা সম্ভবও নয়, কোনো কাজেরও নয়। এসব অসার কামনা, যার পেছনে কোনো বাস্তবতা নেই। কারণ বান্দাকে ফেরত পাঠালেও প্রথম ব্যাখ্যার পর নতুন কোনো ব্যাখ্যা তার কাছে আসবে না। ইবন আব্বাস (রাঃ) যুক্তিটা দাঁড় করান আল্লাহ তাদের সম্পর্কে যা জানিয়েছেন তার উপর। সা'দী দাঁড় করান আগেই দেওয়া ব্যাখ্যার উপর। দুজনেই বলেন এ কামনায় লাভ নেই, তবে কারণ ভিন্ন। জবাবটি আসে ৩৯:৫৯ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Had He Done Good",
          "bn": "যদি সে ভালো কাজ করত"
        },
        "p": [
          {
            "en": "On this verse Ibn Kathir relays from Imam Ahmad a report from Abu Hurayra, raised to the Prophet ﷺ, about the seats of the people of the Fire and of Paradise, and notes that an-Nasa'i also has it. It was not found in any hadith collection that could be read, and Ibn Kathir gives it no grading, so it is mentioned here and not quoted. None of the tafsirs read for this verse attaches any other hadith to it.",
            "bn": "এ আয়াতের আলোচনায় ইবন কাসীর ইমাম আহমাদ থেকে আবু হুরায়রা (রাঃ)-এর একটি বর্ণনা আনেন। বর্ণনাটি নবী ﷺ পর্যন্ত পৌঁছানো, বিষয় জাহান্নামী ও জান্নাতীদের আসন। তিনি জানান, নাসাঈও এটি বর্ণনা করেছেন। যেসব হাদীস-সংকলনের পাঠ দেখা সম্ভব হয়েছে, তাতে বর্ণনাটি পাওয়া যায়নি, আর ইবন কাসীরও এর কোনো মান উল্লেখ করেননি। তাই এখানে কেবল এর উল্লেখ থাকল, উদ্ধৃতি নয়। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে অন্য কোনো হাদীস যুক্ত করেনি।"
          },
          {
            "en": "A sound narration on a related theme stands in Sahih al-Bukhari (6569), from Abu Hurayrah (RA); it is general and not attached to this verse. The Prophet ﷺ spoke of two people, each shown a place that is not his. One enters Paradise and is shown the place in the Fire he was spared, and his thanks grow. The other enters the Fire and is shown the place in Paradise that would have been his 'if he had faith', and the sight is 'a cause of sorrow for him'. The hadith stands whole in the reflection on 19:39.",
            "bn": "কাছাকাছি বিষয়ে একটি সহীহ বর্ণনা আছে সহীহ বুখারীতে (৬৫৬৯), আবু হুরায়রা (রাঃ) থেকে। এটি সাধারণ বর্ণনা, এ আয়াতের সঙ্গে যুক্ত নয়। নবী ﷺ দুজন মানুষের কথা বলেছেন, দুজনকেই এমন জায়গা দেখানো হবে যা তাদের নয়। একজন জান্নাতে যাবে, তাকে দেখানো হবে জাহান্নামের সেই জায়গা যা থেকে সে বেঁচে গেছে, আর তার কৃতজ্ঞতা বাড়বে। অন্যজন জাহান্নামে যাবে, তাকে দেখানো হবে জান্নাতের সেই জায়গা যা 'ঈমান আনলে' তার হতো, আর সেটাই হবে তার 'আক্ষেপের কারণ'। হাদীসটি পুরো আছে ১৯:৩৯ আয়াতের আলোচনায়।"
          },
          {
            "en": "The narration and the verse share some words. Behind 'if he had faith' the Arabic has law ahsana, literally had he done good, the verb from which al-muhsinin comes. Behind 'a cause of sorrow' it has hasra, the word in the cry of 39:56. Al-Bukhari's report does not mention this verse, and nothing more than that shared vocabulary is claimed for it here. It is set beside the verse as a related picture of what was missed, not as the verse's explanation.",
            "bn": "বর্ণনাটি আর আয়াতের মধ্যে কিছু শব্দের মিল আছে। 'ঈমান আনলে' কথাটির পেছনে আরবিতে আছে লাও আহসানা, আক্ষরিক অর্থে যদি সে ভালো কাজ করত। মুহসিনীন শব্দটিও এই ক্রিয়া থেকেই এসেছে। আর 'আক্ষেপের কারণ' কথাটির পেছনে আছে হাসরা, ৩৯:৫৬ আয়াতের আর্তনাদে যে শব্দটি আছে। বুখারীর বর্ণনায় এ আয়াতের উল্লেখ নেই, আর শব্দের এই মিলের বাইরে এখানে কোনো দাবি করা হচ্ছে না। বর্ণনাটি আয়াতের পাশে রাখা হলো হারানো জিনিসের কাছাকাছি একটা ছবি হিসেবে, আয়াতের ব্যাখ্যা হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Voice Without a Name",
          "bn": "নামহীন এক কণ্ঠ"
        },
        "p": [
          {
            "en": "The verse gives the words of a soul it does not name, on a day that has not yet come. It describes what that soul will say, and it licenses nothing against any living person or community. No reader may take this voice and hang it on a neighbour, a relative or a people. The passage's lest a soul should say shows its aim: to prevent the saying, not to assign it. Ma'arif al-Qur'an speaks of these wishes as said by some disbelievers on the Day of Judgment, and who stands where on that Day is for Allah alone to judge.",
            "bn": "আয়াতটি এমন এক নফসের কথা শোনায়, যার নাম বলা হয়নি, আর এমন এক দিনের কথা, যা এখনো আসেনি। সেই নফস কী বলবে, আয়াত শুধু তা-ই বর্ণনা করে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু বলার অনুমতি এতে নেই। কোনো পাঠক এই কণ্ঠটিকে প্রতিবেশী, আত্মীয় বা কোনো জাতির ঘাড়ে চাপিয়ে দিতে পারে না। 'যাতে কেউ না বলে' কথাটিই উদ্দেশ্য দেখিয়ে দেয়: কথাটা ঠেকানো, কারও উপর চাপানো নয়। মাআরিফুল কুরআন বলে, কিয়ামতের দিন কিছু কাফির এসব কামনা প্রকাশ করবে। সেদিন কে কোথায় দাঁড়াবে, তার ফয়সালা কেবল আল্লাহর।"
          },
          {
            "en": "These sayings come soon after 39:53's call to those who have wronged themselves not to despair of Allah's mercy, and the article on 39:56 traces how they serve that call. Heard in that setting, the verse is a warning given while a warning can still be acted on. Its proper use is turned inward. The question it leaves is not who will say this, but whether I will, and what I am doing now so that I never have to.",
            "bn": "কথাগুলো এসেছে ৩৯:৫৩ আয়াতের অল্প পরেই, যেখানে নিজের উপর বাড়াবাড়ি করা মানুষদের ডেকে বলা হয়েছে, আল্লাহর রহমত থেকে নিরাশ হয়ো না। কথাগুলো কীভাবে সেই ডাকেরই অংশ, ৩৯:৫৬ আয়াতের আলোচনায় তা দেখানো হয়েছে। এই প্রেক্ষাপটে আয়াতটি এমন এক সতর্কবাণী, যা শুনে এখনো কাজ করা যায়। তাই এর সঠিক ব্যবহার নিজের দিকে তাকানো। প্রশ্নটা এই নয় যে কে এ কথা বলবে। প্রশ্ন হলো, আমি বলব কি না, আর যেন কখনো বলতে না হয়, সেজন্য এখন আমি কী করছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked For, Already Given",
          "bn": "যা চাইবে, তা আগেই পাওয়া"
        },
        "p": [
          {
            "en": "The Muyassar describes the return the soul wants as a return to the life of this world, there to be among those who did good by obeying their Lord and acting on what the messengers commanded. Read in the present tense, that is a plain account of an ordinary day: prayers to keep, a Book to follow, wrongs to put right, people to treat fairly. The reader already holds what the soul in this verse will ask for.",
            "bn": "মুয়াসসারের ভাষায় নফসটি চায় দুনিয়ার জীবনে ফিরে যেতে, যাতে রবের আনুগত্য করে আর রাসূলগণের আদেশমতো আমল করে সৎকর্মশীলদের দলে থাকতে পারে। কথাটা বর্তমান কালে পড়লে একটা সাধারণ দিনের সাদামাটা বর্ণনা হয়ে যায়: নামাজ ঠিক রাখা, কিতাব মেনে চলা, অন্যায় শুধরে নেওয়া, মানুষের সঙ্গে ন্যায্য আচরণ। এ আয়াতের নফসটি যা চাইবে, পাঠকের হাতে তা আগেই আছে।"
          },
          {
            "en": "The readings of al-muhsinin in this article can each serve as a place to begin. Al-Baghawi's points to holding to Allah's oneness; the report from Ibn 'Abbas points to seeking guidance; the Muyassar's points to obeying what the messengers brought; Ibn Kathir's points to doing the work well. None of them needs a second life to start. Each can be taken up in the first one, on an ordinary morning, by someone who has not yet seen anything.",
            "bn": "মুহসিনীন শব্দের যে ব্যাখ্যাগুলো এই আলোচনায় এসেছে, তার প্রত্যেকটিই শুরু করার একটা জায়গা হতে পারে। বাগাভীর ব্যাখ্যা দেখায় আল্লাহর একত্ব আঁকড়ে থাকার দিকে। ইবন আব্বাস (রাঃ)-এর বর্ণনা দেখায় হিদায়াত খোঁজার দিকে। মুয়াসসারের ব্যাখ্যা দেখায় রাসূলগণ যা এনেছেন তা মেনে চলার দিকে। আর ইবন কাসীরের ব্যাখ্যা দেখায় আমল সুন্দর করার দিকে। এর কোনোটির জন্যই দ্বিতীয় জীবন লাগে না। সাধারণ কোনো এক সকালে, কিছুই চোখে দেখার আগে, এই জীবনেই সবগুলো শুরু করা যায়।"
          },
          {
            "en": "The sentence if only I had a return was told ahead of time, and the passage gives the reason: lest a soul should say it. What that soul will ask for is what a living reader already has, a stretch of days in which good can still be done. For anyone still able to read the verse, if only I had a return can remain a sentence they never have to say.",
            "bn": "'আহা, একবার যদি ফিরতে পারতাম' কথাটি আগেভাগেই শুনিয়ে রাখা হয়েছে, আর কেন, সে কারণও আয়াতে আছে: যাতে কাউকে তা বলতে না হয়। সেই নফস যা চাইবে, একজন জীবিত পাঠকের হাতে তা এখনই আছে: কিছু দিন, যার মধ্যে এখনো ভালো কাজ করা যায়। যে এখনো আয়াতটি পড়তে পারছে, তার জন্য এই কথাটি এমন এক বাক্য হয়েই থাকতে পারে, যা তাকে কখনো মুখে আনতে হবে না।"
          }
        ]
      }
    ]
  },
  "39:60": {
    "sections": [
      {
        "h": {
          "en": "What Will Be Seen",
          "bn": "সেদিন যা দেখা যাবে"
        },
        "p": [
          {
            "en": "Wa-yawma al-qiyamati tara: and on the Day of Resurrection you will see. The verse comes straight after a scene of excuses. In 39:56 to 39:58 a soul cries out its regret, pleads that it was never guided, and begs for a second turn, and in 39:59 the answer comes: My signs did reach you, and you denied them and were arrogant. Verse 60 turns from what that soul says to what will be seen, and it returns to the two roots of that answer, k-dh-b and k-b-r.",
            "bn": "ওয়া ইয়াওমাল কিয়ামাতি তারা: আর ক্বিয়ামতের দিন তুমি দেখবে। আয়াতটি আসে অজুহাতের এক দৃশ্যের ঠিক পরে। ৩৯:৫৬ থেকে ৩৯:৫৮ আয়াতে এক প্রাণ আফসোসে চিৎকার করে, বলে সে পথ পায়নি, আরেকবার ফিরে যাওয়ার সুযোগ চায়। ৩৯:৫৯ আয়াতে জবাব আসে: আমার নিদর্শন তো তোমার কাছে এসেছিল, তুমি সেগুলো মিথ্যা বলেছিলে, অহংকার করেছিলে। এবার ৬০ নম্বর আয়াত সেই প্রাণের কথা ছেড়ে দেখায় সেদিন চোখে কী পড়বে। আর এখানে ফিরে আসে ওই জবাবেরই দুই ধাতু: ক-য-ব, অর্থাৎ মিথ্যা, আর ক-ব-র, অর্থাৎ অহংকার।"
          },
          {
            "en": "At-Tabari takes the 'you' as the Prophet ﷺ: you will see, O Muhammad, those of your people who lied about Allah. Al-Qurtubi records how the grammarians parse what follows. Al-Akhfash held that tara does not govern 'their faces blackened', which stands as its own subject and predicate. Az-Zamakhshari, as al-Qurtubi quotes him, made the phrase a description of their state if the seeing is with the eyes, and a second object if it is seeing with the mind. On every parsing, the faces are what is seen.",
            "bn": "তাবারীর মতে এখানে 'তুমি' বলতে নবী ﷺ: হে মুহাম্মাদ, তুমি দেখবে তোমার কওমের সেই লোকদের, যারা আল্লাহর নামে মিথ্যা বলেছিল। এরপরের অংশ ব্যাকরণবিদেরা কীভাবে পড়েন, কুরতুবী তা লিখে রেখেছেন। আখফাশের মতে 'তারা' ক্রিয়াটি 'তাদের মুখ কালো' অংশের উপর কাজ করে না, ওটা আলাদা উদ্দেশ্য-বিধেয়। কুরতুবীর উদ্ধৃতিতে যামাখশারী বলেন, দেখাটা যদি চোখের দেখা হয় তবে অংশটি তাদের অবস্থার বর্ণনা, আর যদি মনের দেখা হয় তবে দ্বিতীয় কর্ম। যেভাবেই পড়া হোক, চোখে পড়বে ওই চেহারাগুলোই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Lie Told About Allah",
          "bn": "আল্লাহর উপর মিথ্যারোপ"
        },
        "p": [
          {
            "en": "Kadhabu 'ala Allah means to tell a lie about Allah, to say of Him what is not true. Verse 59 used another form of the same root, kadhdhabta biha, you denied My signs, calling a true thing false. Here the charge runs the other way: calling a false thing true and fastening it to Allah. Who are these people? The commentators consulted for this verse answer in close agreement, though not all of them draw the circle equally wide, and the difference matters for the reader.",
            "bn": "কাযাবু আলাল্লাহ মানে আল্লাহ সম্পর্কে মিথ্যা বলা, তাঁর ব্যাপারে এমন কথা বলা যা সত্য নয়। ৫৯ নম্বর আয়াতে একই ধাতুর আরেক রূপ এসেছিল, কাযযাবতা বিহা: তুমি আমার নিদর্শনকে মিথ্যা বলেছিলে। সেখানে সত্যকে মিথ্যা বলা হয়েছিল। এখানে অভিযোগ উল্টো দিক থেকে: মিথ্যাকে সত্য বলে আল্লাহর নামে জুড়ে দেওয়া। এরা কারা? এ আয়াতের যে তাফসীরগুলো সামনে আছে, সেগুলো প্রায় একই উত্তর দেয়। তবে সবাই বৃত্তটা সমান বড় করে আঁকেন না, আর পাঠকের জন্য এই পার্থক্যটাই গুরুত্বপূর্ণ।"
          },
          {
            "en": "At-Tabari says they are those of the Prophet's people who claimed that Allah has a son and a partner, and who worshipped other gods besides Him. Al-Baghawi names the same two claims, a son and a partner. Ibn Kathir glosses the lie as their claim that He has a partner and offspring, and says their faces are blackened because of that lying and fabrication. The Muyassar adds a description of what they did: they described their Lord with what does not befit Him, and ascribed to Him a partner and a son.",
            "bn": "তাবারী বলেন, এরা নবী ﷺ-এর কওমের সেই লোক, যারা দাবি করেছিল আল্লাহর সন্তান আছে, শরীক আছে, আর তাঁকে ছেড়ে অন্য উপাস্যের ইবাদত করেছিল। বাগাভীও একই দুই দাবির কথা বলেন: সন্তান ও শরীক। ইবন কাসীর মিথ্যাটির ব্যাখ্যা দেন তাদের এই দাবি দিয়ে যে তাঁর শরীক ও সন্তান আছে। তিনি বলেন, এই মিথ্যা আর মনগড়া কথার কারণেই তাদের মুখ কালো। মুয়াসসার তাদের কাজের বর্ণনা যোগ করে: তারা তাদের রবকে এমন গুণে গুণান্বিত করেছিল যা তাঁর শান নয়, আর তাঁর প্রতি শরীক ও সন্তান আরোপ করেছিল।"
          },
          {
            "en": "As-Sa'di draws the widest circle. Lying about Allah, he writes, includes ascribing to Him a partner, a son or a consort; saying of Him what does not befit His majesty; claiming prophethood; and saying of His law what He did not say, while claiming that He said it and laid it down. The first items concern belief about Allah Himself. The last concerns speech about His religion, and that is where the verse comes closest to anyone who teaches, preaches, or simply repeats what they have heard.",
            "bn": "সবচেয়ে বড় বৃত্ত আঁকেন সা'দী। তিনি লেখেন, আল্লাহর নামে মিথ্যার মধ্যে পড়ে তাঁর শরীক, সন্তান বা স্ত্রী সাব্যস্ত করা; তাঁর মহিমার সঙ্গে খাপ খায় না এমন কথা তাঁর সম্পর্কে বলা; নবুওয়াতের দাবি করা; আর তাঁর শরীয়তে এমন কথা বলা যা তিনি বলেননি, তারপর দাবি করা যে তিনিই তা বলেছেন ও বিধান দিয়েছেন। প্রথম দিকের বিষয়গুলো খোদ আল্লাহ সম্পর্কে বিশ্বাসের ব্যাপার। শেষেরটা তাঁর দ্বীন নিয়ে কথা বলার ব্যাপার। আর ঠিক সেখানেই আয়াতটি সবচেয়ে কাছে চলে আসে তার, যে দ্বীন শেখায়, ওয়াজ করে, কিংবা শোনা কথা শুধু আরেকজনকে বলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Verdict to Hand Out",
          "bn": "অন্যের বিচার নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks only of what it names: people who lied about Allah, whose faces will be seen darkened on the Day of Resurrection. The commentators name whom they name, those who ascribed a partner or a son to Allah, as at-Tabari, al-Baghawi, Ibn Kathir and the Muyassar say, and, in as-Sa'di's wider list, those who speak for Allah falsely. The verse licenses nothing against any living person or community. It gives nobody a warrant to announce whose face will be black.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি ঠিক ততটুকুই বলে, যতটুকু তার শব্দে আছে: যারা আল্লাহর নামে মিথ্যা বলেছিল, ক্বিয়ামতের দিন তাদের চেহারা কালো দেখা যাবে। তাফসীরকারেরা যাদের নাম নেন, শুধু তাদেরই নেন। তাবারী, বাগাভী, ইবন কাসীর আর মুয়াসসারের মতে এরা আল্লাহর শরীক বা সন্তান সাব্যস্তকারী। সা'দীর বড় তালিকায় আছে তারাও, যারা আল্লাহর নামে মিথ্যা কথা চালায়। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। কার মুখ কালো হবে, সে ঘোষণা দেওয়ার অধিকার এ আয়াত কাউকে দেয়নি।"
          },
          {
            "en": "Notice where as-Sa'di's list ends. Its last entry, saying of Allah's law what He did not say, is not a portrait of some distant people. It describes a sentence that can leave any mouth: a ruling stated with confidence and no knowledge behind it, a personal preference dressed as religion, a guess passed along as Allah's will. Read that way, the verse turns from the crowd to the reader, and asks what each of us has said in Allah's name.",
            "bn": "খেয়াল করুন, সা'দীর তালিকা কোথায় গিয়ে থামে। শেষ বিষয়টি, আল্লাহর শরীয়তে এমন কথা বলা যা তিনি বলেননি, দূরের কোনো লোকের ছবি নয়। এমন কথা যে কারও মুখ থেকে বেরোতে পারে। জ্ঞান ছাড়াই জোর দিয়ে বলা কোনো ফতোয়া, দ্বীনের পোশাক পরানো নিজের পছন্দ, আল্লাহর ইচ্ছা বলে চালিয়ে দেওয়া কোনো আন্দাজ। এভাবে পড়লে আয়াতটি ভিড় থেকে মুখ ফিরিয়ে পাঠকের দিকে তাকায়। জিজ্ঞেস করে, আল্লাহর নাম নিয়ে আপনি কী কী বলেছেন?"
          }
        ]
      },
      {
        "h": {
          "en": "Faces Dark as Night",
          "bn": "রাতের মতো কালো চেহারা"
        },
        "p": [
          {
            "en": "Wujuhuhum muswaddah: their faces blackened. Ibn Kathir opens his comment with Allah's report that on the Day of Resurrection some faces will be blackened and some whitened, which is the wording of 3:106, yawma tabyaddu wujuhun wa-taswaddu wujuh. He then gives the cause for these faces in particular: their lying and their fabrication. Al-Qurtubi explains the darkness differently, from the other side: it comes from the anger of Allah and His retribution that have closed in around them.",
            "bn": "উজূহুহুম মুসওয়াদ্দাহ: তাদের মুখ কালো। ইবন কাসীর তাঁর ব্যাখ্যা শুরু করেন আল্লাহর এই সংবাদ দিয়ে যে ক্বিয়ামতের দিন কিছু মুখ কালো হবে, কিছু মুখ উজ্জ্বল। কথাটা ৩:১০৬ আয়াতের শব্দ: ইয়াওমা তাবইয়াদ্দু উজূহুন ওয়া তাসওয়াদ্দু উজূহ। তারপর তিনি এই মুখগুলোর কারণ বলেন আলাদা করে: তাদের মিথ্যা আর মনগড়া কথা। কুরতুবী অন্ধকারটা ব্যাখ্যা করেন অন্য দিক থেকে। তাঁর মতে এ কালিমা আসে আল্লাহর ক্রোধ আর শাস্তি থেকে, যা তাদের চারদিক থেকে ঘিরে ধরেছে।"
          },
          {
            "en": "As-Sa'di describes the faces as like the pitch-dark night, so that the people standing at the Gathering will recognise them by it, while the truth, he says, is bright and clear like the morning. Then he states the measure. Just as they blackened the face of truth with lies, Allah blackened their faces, a recompense of the same kind as their deed. So for them, he adds, is the darkness of the faces, and for them is severe punishment in Hell.",
            "bn": "সা'দী চেহারাগুলোর বর্ণনা দেন ঘুটঘুটে রাতের মতো। হাশরের ময়দানে দাঁড়ানো লোকেরা এ দেখেই তাদের চিনে ফেলবে। অথচ সত্য, তিনি বলেন, ভোরের মতো উজ্জ্বল ও স্পষ্ট। এরপর তিনি হিসাবটা বলে দেন। তারা মিথ্যা দিয়ে সত্যের মুখ কালো করেছিল, তাই আল্লাহ তাদের মুখ কালো করে দিলেন। যেমন কাজ, তেমন প্রতিদান। তিনি যোগ করেন, তাদের জন্য আছে মুখের কালিমা, আর জাহান্নামে কঠিন শাস্তি।"
          },
          {
            "en": "At-Tabari stays with the language. He notes that the Arabs have two forms of the word, muswaddah and muswaaddah with a long vowel, and reports that the people of the Hijaz said iswaadda wajhuhu, as they said ihmaarra and ishhaabba of other colours. Beyond the verse's own words and these glosses, the sources consulted here paint no further picture of the scene, and this article adds none. The faces are seen, the cause is named, and the rest is left with Allah.",
            "bn": "তাবারী থাকেন ভাষার মধ্যেই। তিনি জানান, আরবদের মধ্যে শব্দটির দুটি রূপ চালু: মুসওয়াদ্দাহ, আর মাঝে স্বর টেনে মুসওয়া-দ্দাহ। হিজাযের লোকেরা বলত ইসওয়া-দ্দা ওয়াজহুহু, যেমন অন্য রঙের বেলায় বলত ইহমা-র্রা, ইশহা-ব্বা। আয়াতের নিজের শব্দ আর এই ব্যাখ্যাগুলোর বাইরে সামনে থাকা তাফসীরগুলো দৃশ্যটির আর কোনো ছবি আঁকে না, এই লেখাও আঁকবে না। চেহারা দেখা যাবে, কারণ বলা হয়েছে, বাকিটা আল্লাহর হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Dwelling Kept for the Proud",
          "bn": "অহংকারীর ঠিকানা"
        },
        "p": [
          {
            "en": "A-laysa fi jahannama mathwan lil-mutakabbirin: is there not in Hell a residence for the arrogant? At-Tabari and the Muyassar both gloss mathwa as a shelter and a dwelling, a place where a person stays. The question does not seek information. The Muyassar answers it in a single word, bala, yes indeed. As-Sa'di answers with an oath: yes, by Allah, there is in it punishment, disgrace and displeasure that reach the arrogant to the full, and through it what they owe is taken from them.",
            "bn": "আলাইসা ফী জাহান্নামা মাসওয়াল লিল মুতাকাব্বিরীন: অহংকারীদের আবাস কি জাহান্নামে নেই? তাবারী ও মুয়াসসার দুজনেই মাসওয়ার অর্থ করেন আশ্রয় ও বাসস্থান, যেখানে মানুষ থেকে যায়। প্রশ্নটা কিছু জানতে চাওয়ার জন্য নয়। মুয়াসসার এক শব্দে উত্তর দেয়: বালা, অবশ্যই আছে। সা'দী উত্তর দেন কসম খেয়ে: হ্যাঁ, আল্লাহর কসম, সেখানে আছে শাস্তি, লাঞ্ছনা আর অসন্তোষ, যা অহংকারীদের পুরোপুরি গ্রাস করবে। তাদের কাছে যা পাওনা, তা সেখানেই আদায় করা হবে।"
          },
          {
            "en": "Who are the arrogant here? At-Tabari: whoever was arrogant towards Allah and so refused to affirm His oneness and to come to His obedience in what He commanded and forbade. Al-Baghawi: arrogant against faith. Ibn Kathir: Hell is enough for them as a prison and a final place of disgrace and humiliation, because of their pride, their high-handedness and their refusal to yield to the truth. As-Sa'di: arrogant against the truth and against the worship of their Lord, the ones who forged lies about Him.",
            "bn": "এখানে অহংকারী কারা? তাবারী বলেন: যে আল্লাহর সামনে অহংকার করেছে, ফলে তাঁর একত্ব মানতে অস্বীকার করেছে, আর তাঁর আদেশ-নিষেধে আনুগত্যের দিকে আসেনি। বাগাভীর কথায়: ঈমানের বিরুদ্ধে অহংকারী। ইবন কাসীর বলেন, তাদের জন্য জাহান্নামই যথেষ্ট, কারাগার হিসেবে এবং লাঞ্ছনা ও অপমানের শেষ ঠিকানা হিসেবে। কারণ তাদের অহংকার, দাপট, আর সত্যের কাছে মাথা নোয়াতে অস্বীকৃতি। সা'দীর মতে তারা সত্যের বিরুদ্ধে আর রবের ইবাদতের বিরুদ্ধে অহংকারী, যারা তাঁর নামে মিথ্যা রটিয়েছে।"
          },
          {
            "en": "That last phrase of as-Sa'di's joins the verse's two halves into one people: the liars of the first sentence are the arrogant of the second. The wording itself supports the link. Verse 59 said wa-stakbarta, you were arrogant, and verse 60 ends on mutakabbirin, from the same root. Read with Ibn Kathir's gloss, a lie about Allah is not a slip of information. It is a refusal to yield to the truth, and to let Allah be the one who says what is true.",
            "bn": "সা'দীর শেষ কথাটি আয়াতের দুই অংশকে এক দলে মিলিয়ে দেয়। প্রথম বাক্যের মিথ্যাবাদীরাই দ্বিতীয় বাক্যের অহংকারী। শব্দও এই যোগসূত্রের পক্ষে। ৫৯ নম্বর আয়াতে ছিল ওয়াসতাকবারতা, তুমি অহংকার করেছিলে, আর ৬০ নম্বর আয়াত শেষ হয় মুতাকাব্বিরীন শব্দে, একই ধাতু থেকে। ইবন কাসীরের ব্যাখ্যার আলোয় পড়লে আল্লাহর নামে মিথ্যা নিছক ভুল তথ্য নয়। এ হলো সত্যের কাছে নত হতে অস্বীকার করা, সত্য কী তা ঠিক করার ভার আল্লাহকে দিতে না চাওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Pride as the Prophet Defined It",
          "bn": "নবীজির ﷺ ভাষায় অহংকার"
        },
        "p": [
          {
            "en": "Al-Qurtubi, on this verse, notes that the Messenger of Allah ﷺ explained what pride is, and points to that definition, glossing its second half, ghamt an-nas, as holding people in contempt. The definition comes in a hadith that Muslim records in his Sahih from 'Abdullah ibn Mas'ud. It is a general narration about pride, not tied to this verse in Muslim's collection; it is al-Qurtubi who brings it here. In Muslim's wording, the first version under that number reads as follows.",
            "bn": "কুরতুবী এ আয়াতের আলোচনায় বলেন, অহংকার কী, রাসূলুল্লাহ ﷺ নিজেই তা বুঝিয়ে দিয়েছেন। তিনি সেই সংজ্ঞার দিকে ইঙ্গিত করেন, আর তার দ্বিতীয় অংশ গামতুন নাস-এর অর্থ করেন মানুষকে তুচ্ছ জ্ঞান করা। সংজ্ঞাটি আছে এক হাদিসে, যা ইমাম মুসলিম তাঁর সহীহ গ্রন্থে আব্দুল্লাহ ইবন মাসঊদ (রাঃ) থেকে বর্ণনা করেছেন। হাদিসটি অহংকার সম্পর্কে সাধারণ বর্ণনা, মুসলিমের সংকলনে এ আয়াতের সঙ্গে যুক্ত নয়। এখানে এনেছেন কুরতুবী। ওই নম্বরের অধীনে মুসলিমের প্রথম বর্ণনার ভাষা এরকম।"
          },
          {
            "en": "\"He will not enter Paradise who has in his heart the weight of a speck of pride.\" A man said, \"A man likes his garment to be fine and his sandals to be fine.\" He said, \"Allah is beautiful and loves beauty. Pride is batar al-haqq and ghamt an-nas: rejecting the truth and looking down on people.\" (Sahih Muslim 91.) The man's question voices the fear that the first sentence raises, and the answer removes it. A fine garment is not pride. Pride is a stance towards truth and towards people.",
            "bn": "\"যার অন্তরে অণু পরিমাণ অহংকার আছে, সে জান্নাতে প্রবেশ করবে না।\" এক ব্যক্তি বলল, \"মানুষ তো চায় তার কাপড়টা সুন্দর হোক, জুতাটা সুন্দর হোক।\" তিনি বললেন, \"আল্লাহ সুন্দর, তিনি সৌন্দর্য ভালোবাসেন। অহংকার হলো বাতারুল হাক্ক ও গামতুন নাস: সত্যকে প্রত্যাখ্যান করা আর মানুষকে তুচ্ছ করা।\" (সহীহ মুসলিম ৯১।) প্রথম বাক্য শুনে মনে যে ভয় জাগে, লোকটির প্রশ্ন সেটাই মুখে আনে, আর জবাব সেই ভয় দূর করে দেয়। সুন্দর কাপড় অহংকার নয়। অহংকার হলো সত্য আর মানুষের প্রতি মনের অবস্থান।"
          },
          {
            "en": "Both halves of that definition meet the commentators on this verse. Rejecting the truth is what Ibn Kathir names as the cause of the residence in Hell: refusal to yield to the truth. At-Tabari names its form here, refusing Allah's oneness and His obedience. Looking down on people is the other face of the same posture. By this definition, pride is less a feeling about oneself than a decision about what one will accept, and whom one will treat as worth hearing.",
            "bn": "সংজ্ঞার দুটি অংশই এ আয়াতের তাফসীরের সঙ্গে মিলে যায়। সত্য প্রত্যাখ্যানকেই ইবন কাসীর জাহান্নামের আবাসের কারণ বলেছেন: সত্যের কাছে নত হতে অস্বীকার। তাবারী এখানে তার রূপটা বলে দেন, আল্লাহর একত্ব ও তাঁর আনুগত্য মানতে অস্বীকার। মানুষকে তুচ্ছ করা একই মনোভাবের আরেক চেহারা। এই সংজ্ঞা অনুযায়ী অহংকার নিজের সম্পর্কে কোনো অনুভূতি যতটা, তার চেয়ে বেশি একটা সিদ্ধান্ত। আমি কী মেনে নেব, আর কার কথা শোনার যোগ্য মনে করব।"
          }
        ]
      },
      {
        "h": {
          "en": "Gathered the Size of Specks",
          "bn": "অণুর মতো ছোট হয়ে হাশর"
        },
        "p": [
          {
            "en": "Ibn Kathir, through Ibn Abi Hatim, and al-Qurtubi, from 'Abdullah ibn 'Amr, both attach to this verse a report about how the proud are gathered. At-Tirmidhi records it (2492) through 'Amr ibn Shu'ayb, from his father, from his grandfather, and grades it hasan. Its gist is that on the Day of Resurrection the proud are raised in human form but tiny as specks, with humiliation closing in on them from all around, and are driven to a prison in Hell that the report calls by name. The full wording is in the reflection on 40:60.",
            "bn": "ইবন কাসীর ইবন আবী হাতিমের সূত্রে, আর কুরতুবী আব্দুল্লাহ ইবন আমর (রাঃ) থেকে, দুজনেই এ আয়াতের সঙ্গে একটি বর্ণনা জুড়েছেন, অহংকারীদের হাশর কেমন হবে তা নিয়ে। ইমাম তিরমিযী বর্ণনাটি এনেছেন (২৪৯২) আমর ইবন শুআইব থেকে, তিনি তাঁর পিতা থেকে, তিনি তাঁর দাদা থেকে। তিরমিযী একে হাসান বলেছেন। সারকথা এই: কিয়ামতের দিন অহংকারীদের হাশর হবে মানুষের আকৃতিতে, কিন্তু অণুর মতো ছোট হয়ে। চারপাশ থেকে লাঞ্ছনা তাদের ঘিরে ধরবে, আর তাদের নিয়ে যাওয়া হবে জাহান্নামের এক কারাগারে, বর্ণনায় যার নামও আছে। পুরো ভাষ্য আছে ৪০:৬০ আয়াতের আলোচনায়।"
          },
          {
            "en": "The report sets two sizes against each other: those who held themselves high keep their human shape but are gathered the size of specks. It speaks too of the fire that rises over them and of what they are given to drink. Beside the verse, it puts a name to the residence the closing question asks about. Ibn Kathir's own comment on that question runs the same way, for he says Hell is enough for them as a prison and a place of disgrace and humiliation. This article goes no further than those words.",
            "bn": "বর্ণনাটি দুটি মাপ মুখোমুখি দাঁড় করায়। যারা নিজেদের উঁচু ভাবত, তাদের আকৃতি মানুষেরই থাকবে, কিন্তু হাশর হবে অণুর মতো ছোট হয়ে। তাদের উপরে চড়াও হওয়া আগুনের কথা আর তাদের পানীয়ের কথাও এতে আছে। আয়াতের শেষ প্রশ্নে যে আবাসের কথা, বর্ণনাটি তার একটা নাম দেয়। সেই প্রশ্নের ব্যাখ্যায় ইবন কাসীরের নিজের কথাও একই দিকে যায়: কারাগার হিসেবে, লাঞ্ছনা ও অপমানের ঠিকানা হিসেবে জাহান্নামই তাদের জন্য যথেষ্ট। এই লেখা ওই শব্দগুলোর বাইরে যাবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "While the Face Is Still Yours",
          "bn": "চেহারা এখনো নিজের হাতে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an, reading 39:59 just before this verse, says that Allah had already given guidance fully and conclusively, through His books, verses and signs, so the claim of never having been guided was empty. He forced nobody, it adds. Each servant was given the choice between the way of truth and the way of falsehood, as a test, and whoever took the way of error by his own will is himself responsible for it. Verse 60 shows where that responsibility arrives.",
            "bn": "মাআরিফুল কুরআন এ আয়াতের ঠিক আগের ৩৯:৫৯ আয়াতের আলোচনায় বলে, আল্লাহ তাঁর কিতাব, আয়াত আর নিদর্শনের মাধ্যমে পূর্ণাঙ্গ ও চূড়ান্তভাবে পথ দেখিয়ে দিয়েছিলেন। তাই 'আমি পথ পাইনি' দাবিটা ছিল অসার। সেখানে আরও বলা হয়েছে, তিনি কাউকে জোর করেননি। প্রত্যেক বান্দাকে পরীক্ষা হিসেবে সত্য ও মিথ্যার মধ্যে বেছে নেওয়ার স্বাধীনতা দেওয়া হয়েছিল। যে নিজের ইচ্ছায় ভুল পথ বেছে নিয়েছে, তার দায় তার নিজের। ৬০ নম্বর আয়াত দেখায়, সেই দায় শেষ পর্যন্ত কোথায় গিয়ে পৌঁছায়।"
          },
          {
            "en": "So the verse leaves two questions with the reader while there is still time to answer them in this world. The first is about the tongue: is what I say about Allah and His religion something I know, or something I would like to be true? The second is about the heart: when the truth comes to me, especially from someone I think less of, do I accept it, or push it away to keep my standing? The verse has already named, plainly, where the other road ends.",
            "bn": "তাই আয়াতটি পাঠকের কাছে দুটি প্রশ্ন রেখে যায়, এই দুনিয়াতেই যার জবাব দেওয়ার সময় এখনো আছে। প্রথম প্রশ্ন জিহ্বা নিয়ে। আল্লাহ ও তাঁর দ্বীন সম্পর্কে আমি যা বলি, তা কি আমি জানি, নাকি শুধু চাই যে তা সত্য হোক? দ্বিতীয় প্রশ্ন অন্তর নিয়ে। সত্য যখন আমার কাছে আসে, বিশেষ করে এমন কারও মুখ দিয়ে যাকে আমি ছোট ভাবি, তখন কি তা মেনে নিই, নাকি নিজের মর্যাদা বাঁচাতে ঠেলে সরিয়ে দিই? অন্য পথটা কোথায় গিয়ে শেষ হয়, আয়াত তা আগেই স্পষ্ট বলে দিয়েছে।"
          }
        ]
      }
    ]
  },
  "39:61": {
    "sections": [
      {
        "h": {
          "en": "What the Regretful Soul Wanted",
          "bn": "আফসোসের প্রাণ যা চেয়েছিল"
        },
        "p": [
          {
            "en": "Wa-yunajji Allahu alladhina ittaqaw bi-mafazatihim: and Allah will save those who feared Him, by their winning through. The verse before this one, 39:60, showed faces darkened and asked whether Hell does not hold a dwelling for the arrogant; that scene has its own reflection. As-Sa'di marks the turn in a single line: having mentioned the state of the arrogant, Allah mentions the state of the God-fearing. The whole verse is eleven Arabic words: one rescue, and two things that will not reach the rescued.",
            "bn": "ওয়া ইউনাজ্জিল্লাহুল্লাযীনাত তাকাও বিমাফাযাতিহিম: আর যারা তাঁকে ভয় করেছে, আল্লাহ তাদের উদ্ধার করবেন তাদের সাফল্যসহ। আগের আয়াত ৩৯:৬০ দেখিয়েছিল কালো হয়ে যাওয়া মুখ, আর প্রশ্ন করেছিল, অহংকারীদের ঠিকানা কি জাহান্নামে নয়? সে দৃশ্যের আলোচনা আছে তার নিজের পাতায়। সা'দী এক লাইনেই মোড়টা ধরিয়ে দেন: অহংকারীদের অবস্থা বলার পর আল্লাহ মুত্তাকীদের অবস্থা বলছেন। পুরো আয়াতে আরবি শব্দ ১১টি। তাতে আছে একটি উদ্ধার, আর এমন দুটি জিনিস যা উদ্ধার পাওয়া মানুষদের কাছে পৌঁছাবে না।"
          },
          {
            "en": "A reader who has followed the passage will recognise these people. In 39:57 a soul says, if only Allah had guided me, I would have been among the muttaqin, the God-fearing. Four verses later that very group appears, being saved. The commentaries read here do not draw the link; it lies in the surah's own wording. What that soul wished, too late, to have been is what these people were. The surah uses the phrase alladhina ittaqaw of them twice more: in 39:20 lofty chambers are theirs, and in 39:73 they are brought to Paradise in groups.",
            "bn": "আগের আয়াতগুলো যিনি পড়ে এসেছেন, তিনি এই মানুষদের চিনতে পারবেন। ৩৯:৫৭ আয়াতে এক প্রাণ বলে, আল্লাহ যদি আমাকে পথ দেখাতেন, আমি মুত্তাকীদের একজন হতাম। চারটি আয়াত পরে ঠিক সেই দলটিই সামনে আসে, তাদের উদ্ধার করা হচ্ছে। এখানে পড়া তাফসীরগুলো এই যোগসূত্রের কথা বলে না। সূত্রটা আছে সূরার নিজের শব্দে। সেই প্রাণ যা হতে চেয়েছিল অনেক দেরিতে, এঁরা তা-ই ছিলেন। আল্লাযীনাত তাকাও কথাটি সূরায় এঁদের জন্য আরও দুবার এসেছে: ৩৯:২০ আয়াতে তাঁদের জন্য উঁচু উঁচু কক্ষ, আর ৩৯:৭৩ আয়াতে তাঁদের দলে দলে জান্নাতের দিকে নেওয়া হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear Known by Its Deeds",
          "bn": "কাজে চেনা যায় যে ভয়"
        },
        "p": [
          {
            "en": "Alladhina ittaqaw: those who feared, who guarded themselves. Two of the commentaries say what that fear consisted of. At-Tabari: they feared Him by carrying out what He made obligatory and by keeping away from disobedience to Him in this world. The Muyassar says nearly the same, duties performed and prohibitions avoided. Both also name what these people are saved from: Hell and its punishment. Neither describes a mood. In their words, this fear is told entirely through what a person did and what a person left alone.",
            "bn": "আল্লাযীনাত তাকাও: যারা ভয় করেছে, নিজেদের বাঁচিয়ে চলেছে। সেই ভয়টা আসলে কী ছিল, দুটি তাফসীর তা বলে দেয়। তাবারীর কথায়, তারা দুনিয়ায় আল্লাহর ফরজগুলো আদায় করে আর তাঁর নাফরমানি থেকে দূরে থেকে তাঁকে ভয় করেছে। মুয়াসসারও প্রায় একই কথা বলে: ফরজ আদায় আর নিষেধ থেকে বেঁচে থাকা। কী থেকে তাদের উদ্ধার, দুটি তাফসীরই তা-ও বলে: জাহান্নাম ও তার আযাব থেকে। কোনোটিই মনের আবেগের বর্ণনা দেয় না। তাদের কথায় এই ভয়ের পুরো পরিচয় মানুষটি কী করল আর কী ছাড়ল, তার মধ্যে।"
          },
          {
            "en": "As-Sa'di explains why such people come through. They have with them, he writes, the instrument of rescue, alat an-najah, and it is taqwa itself, the equipment for every terror and every hardship. The image is practical. Equipment is gathered before a journey; nobody puts it together in the middle of the danger. At-Tabari's phrase, in this world, places the gathering in the same stretch of time. The fear belongs to the life now being lived. What it is for belongs to the Day that 39:60 has just described.",
            "bn": "এমন মানুষ কেন পার পেয়ে যান, সা'দী তা বুঝিয়ে বলেন। তাঁর কথায়, তাঁদের সঙ্গে থাকে উদ্ধারের হাতিয়ার, আলাতুন নাজাত। আর সেই হাতিয়ার হলো তাকওয়া, প্রতিটি ভয়াবহতা ও কষ্টের সময়ের সম্বল। ছবিটা একেবারে বাস্তব। সম্বল জোগাড় করতে হয় সফরের আগে। বিপদের মাঝখানে দাঁড়িয়ে কেউ তা গোছায় না। তাবারীর 'দুনিয়ায়' কথাটিও জোগাড়ের সময়টা ঠিক এখানেই রাখে। ভয়টা এই জীবনের, যা এখন চলছে। আর তা কাজে লাগবে সেই দিনে, যার বর্ণনা ৩৯:৬০ আয়াত এইমাত্র দিল।"
          },
          {
            "en": "The surah has already shown someone arriving without it. In 39:24 it asks about one who will shield himself with his face, yattaqi bi-wajhihi, from the evil of the punishment, su' al-'adhab, on the Day of Resurrection. The reflection on 39:24 sets that verb beside 39:20. Here its noun returns as well: those who ittaqaw are not touched by as-su'. This is a reader's observation, not a commentator's. One man guards himself when a face is all he has left to guard with. The others had begun long before.",
            "bn": "এই সম্বল ছাড়া যে পৌঁছায়, সূরা তাকে আগেই দেখিয়েছে। ৩৯:২৪ আয়াতে প্রশ্ন আসে এমন একজনকে নিয়ে, যে কিয়ামতের দিন নিজের মুখ দিয়ে আযাবের কষ্ট ঠেকাতে চাইবে: ইয়াত্তাকী বিওয়াজহিহী সূআল আযাব। ওই ক্রিয়াটিকে ৩৯:২০ আয়াতের পাশে রেখে দেখা হয়েছে ৩৯:২৪ আয়াতের পাতায়। এখানে ফিরে এসেছে তার বিশেষ্যটিও: যারা ইত্তাকাও, আস-সূ তাদের ছোঁবে না। এটা পাঠকের পর্যবেক্ষণ, কোনো তাফসীরকারের কথা নয়। একজন নিজেকে বাঁচাতে চায় এমন সময়, যখন মুখটুকু ছাড়া ঠেকানোর আর কিছু নেই। অন্যরা নিজেদের বাঁচানো শুরু করেছিলেন অনেক আগে।"
          }
        ]
      },
      {
        "h": {
          "en": "How Mafaza Was Explained",
          "bn": "মাফাযা শব্দের কয়েকটি ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Bi-mafazatihim is where the commentators linger. At-Tabari glosses it bi-fawzihim, by their winning, and says the word is built from fawz on the pattern maf'ala. Al-Baghawi quotes al-Mubarrad for the same derivation. The Qur'an uses this noun in one other verse, 3:188, where people who exult in what they have done are said to be in no mafaza from the punishment. A sister form, mafaz, stands in 78:31 for what the God-fearing will have. The reflection on 3:188 takes up why a desert was also called by this name.",
            "bn": "তাফসীরকারেরা সবচেয়ে বেশি থামেন বিমাফাযাতিহিম শব্দে। তাবারী এর অর্থ করেন বিফাওযিহিম, তাদের সাফল্যের দ্বারা। তিনি বলেন, শব্দটি ফাওয থেকে মাফআলা ছাঁচে গড়া। বাগাভী মুবাররাদের বরাতে একই উৎসের কথা বলেন। কুরআনে এই বিশেষ্য আর একটি আয়াতেই আছে, ৩:১৮৮। সেখানে নিজেদের কাজ নিয়ে যারা উল্লাস করে, তাদের সম্পর্কে বলা হয়েছে, আযাব থেকে তারা কোনো মাফাযায় নেই। কাছাকাছি আরেকটি রূপ মাফায এসেছে ৭৮:৩১ আয়াতে, মুত্তাকীরা যা পাবে তা বোঝাতে। মরুভূমিকেও কেন এই নামে ডাকা হতো, সে আলোচনা আছে ৩:১৮৮ আয়াতের পাতায়।"
          },
          {
            "en": "Winning by what? Early voices put it differently. As-Suddi said, by their virtues, fada'il. Ibn Zayd said, by their deeds. At-Tabari reports both and sees no quarrel: the interpreters said the like of what we have said, he writes, even if the wording of some differs from ours. Al-Baghawi joins the two ideas in one sentence: Allah saves them by their winning free of the Fire through their good deeds. As-Sa'di says simply, by their rescue, and finds its instrument in the taqwa they carry with them.",
            "bn": "কিসের দ্বারা সাফল্য? প্রথম যুগের কথাগুলো একেকভাবে এসেছে। সুদ্দী বলেছেন, তাদের গুণাবলির দ্বারা, ফাযাইল। ইবন যায়দ বলেছেন, তাদের আমলের দ্বারা। তাবারী দুটোই বর্ণনা করেন, কিন্তু এতে কোনো বিরোধ দেখেন না। তিনি লেখেন, ব্যাখ্যাকারেরা আমাদের মতোই কথা বলেছেন, যদিও কারও কারও শব্দ আমাদের শব্দ থেকে আলাদা। বাগাভী দুটি ভাব একটি বাক্যে মেলান: নেক আমলের মাধ্যমে আগুন থেকে বেঁচে যাওয়ার যে সাফল্য, তা দিয়েই আল্লাহ তাদের উদ্ধার করেন। সা'দী সোজা কথায় বলেন, তাদের নাজাতের দ্বারা। আর সেই নাজাতের হাতিয়ার তিনি খুঁজে পান তাদের সঙ্গে থাকা তাকওয়ায়।"
          },
          {
            "en": "Ibn Kathir looks further back. By their mafaza means, for him, by the happiness and the winning that had already gone ahead for them with Allah; the abridged English of his commentary calls it what Allah has decreed for them. The Muyassar looks forward: their winning and the coming true of their wish, which is to gain Paradise. So one phrase has been heard as pointing to what they did, to what Allah had already granted, and to what they finally reach. The commentaries leave these side by side, and so does this page.",
            "bn": "ইবন কাসীর তাকান আরও পেছনে। তাঁর কাছে এর অর্থ, আল্লাহর কাছে তাদের জন্য আগে থেকেই যে সৌভাগ্য ও সাফল্য নির্ধারিত হয়ে আছে, তার দ্বারা। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ একে বলে, আল্লাহ তাদের জন্য যা ফয়সালা করে রেখেছেন। মুয়াসসার তাকায় সামনে: তাদের সাফল্য আর মনের আশা পূরণ হওয়া, অর্থাৎ জান্নাত লাভ। একটি কথাকে তাহলে তিনভাবে শোনা হয়েছে: তারা যা করেছে, আল্লাহ আগেই যা দিয়ে রেখেছেন, আর শেষে তারা যেখানে পৌঁছায়। তাফসীরগুলো এই অর্থগুলো পাশাপাশি রেখে দেয়, এ পাতাও তা-ই করে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Winning, or Many",
          "bn": "এক সাফল্য, নাকি অনেক"
        },
        "p": [
          {
            "en": "The word is recited in two ways. At-Tabari says that the reciters of Madinah in general, and some of those of Makkah and Basra, read it in the singular, bi-mafazatihim, while the reciters of Kufa in general read it in the plural, bi-mafazaatihim. Al-Baghawi names the readers of the plural: Hamza, al-Kisa'i and Abu Bakr. Al-Qurtubi calls the singular the reading of the majority and explains it by the word being a verbal noun. The plural is allowed too, he says, as you would say bi-sa'adaatihim, by their good fortunes.",
            "bn": "শব্দটি দুইভাবে পড়া হয়। তাবারী বলেন, মদীনার ক্বারীরা সাধারণভাবে, আর মক্কা ও বসরার কেউ কেউ, একবচনে পড়েন: বিমাফাযাতিহিম। কুফার ক্বারীরা সাধারণভাবে পড়েন বহুবচনে: বিমাফাযা-তিহিম, 'যা' টেনে। বহুবচনে কারা পড়েন, বাগাভী তাঁদের নাম দেন: হামযা, কিসাঈ ও আবু বকর। কুরতুবী একবচনের পাঠকে বলেন অধিকাংশের পাঠ, আর কারণ দেখান যে শব্দটি ক্রিয়ামূল। তাঁর মতে বহুবচনও চলে, যেমন বলা যায় বিসাআদা-তিহিম, তাদের সৌভাগ্যগুলোর দ্বারা।"
          },
          {
            "en": "At-Tabari's verdict is that both are widespread, each recited by learned readers, so whoever recites either is right, because the two meanings agree. The Arabs, he says, sometimes make such a word singular and sometimes plural with one sense: I heard the voice of the people, or I heard their voices. He finds the same habit in 31:19, where the most hateful of sounds is the voice of donkeys, one voice for many animals. Al-Baghawi gives the plural a shade of its own: the roads that bring them to winning and rescue.",
            "bn": "তাবারীর ফয়সালা হলো, দুটি পাঠই বহুল প্রচলিত, দুটিই আলিম ক্বারীরা পড়েছেন। তাই যে যেটি পড়ুক, সে ঠিক পড়েছে, কারণ দুটির অর্থ মিলে যায়। তিনি বলেন, আরবরা এমন শব্দ কখনো একবচনে, কখনো বহুবচনে বলে, অর্থ একই থাকে: আমি লোকদের আওয়াজ শুনলাম, কিংবা তাদের আওয়াজগুলো শুনলাম। একই রীতি তিনি দেখান ৩১:১৯ আয়াতে, যেখানে সবচেয়ে অপ্রীতিকর আওয়াজ হলো গাধার আওয়াজ: প্রাণী অনেক, আওয়াজ শব্দটি একবচন। বাগাভী বহুবচনে একটু আলাদা অর্থ দেখেন: সেই পথগুলো, যা তাদের সাফল্য ও নাজাতে পৌঁছে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Deeds for Some, Burdens for Others",
          "bn": "কারও সঙ্গে আমল, কারও কাঁধে বোঝা"
        },
        "p": [
          {
            "en": "Ibn Zayd did not stop at by their deeds. In at-Tabari's report he went on: and the others will carry their burdens on the Day of Resurrection. Then he recited from 16:25, about those who also bear some of the burdens of the people they led astray without knowledge. Both parties arrive with what they did. For one it is bound up with their rescue. For the other it is a load, and part of it began in someone else's life.",
            "bn": "ইবন যায়দ 'তাদের আমলের দ্বারা' বলেই থামেননি। তাবারীর বর্ণনায় তিনি আরও বলেন: আর অন্যরা কিয়ামতের দিন নিজেদের বোঝা বইবে। তারপর তিনি ১৬:২৫ আয়াত থেকে পড়েন, যেখানে সেই লোকদের কথা আছে, যারা জ্ঞান ছাড়া যাদের পথভ্রষ্ট করেছিল, তাদের বোঝারও কিছু অংশ বইবে। দুই দলই পৌঁছায় নিজের করা কাজ নিয়ে। এক দলের বেলায় তা জড়িয়ে আছে তাদের উদ্ধারের সঙ্গে। অন্য দলের বেলায় তা ভার, আর সেই ভারের একটা অংশ শুরু হয়েছিল অন্য কারও জীবনে।"
          },
          {
            "en": "Al-Qurtubi relays, from Abu Hurayrah, a longer report raised to the Prophet ﷺ as an explanation of this verse, on the subject of a person's deeds at the Gathering. He names no collection for it and gives no grading, so its wording is left out here and nothing on this page rests on it. The other commentaries read here bring no hadith to the verse at all.",
            "bn": "কুরতুবী আবু হুরায়রা (রাঃ) থেকে একটি দীর্ঘ বর্ণনা আনেন, যা এ আয়াতের ব্যাখ্যা হিসেবে নবী ﷺ-এর দিকে সম্বন্ধ করা হয়েছে। বিষয় হলো হাশরে মানুষের আমল। তিনি কোনো হাদীসগ্রন্থের নাম দেন না, মানও বলেন না। তাই এর কথাগুলো এখানে দেওয়া হলো না, আর এ পাতার কোনো কথাই এর উপর দাঁড়িয়ে নেই। এখানে পড়া অন্য তাফসীরগুলো এ আয়াতে কোনো হাদীসই আনে না।"
          },
          {
            "en": "Do deeds alone save, then? The sentence itself names the one who saves: Allah. A general narration in Sahih al-Bukhari (6463), not tied to this verse, uses the same verb, yunajji. No one's deeds will save him, it teaches, not even the Prophet ﷺ, unless Allah covers him with mercy; and it tells people to keep working, steadily. The hadith stands whole in the reflection on 5:10. The deeds matter, and the rescue is still His.",
            "bn": "তাহলে কি শুধু আমলই মানুষকে উদ্ধার করে? কে উদ্ধার করেন, বাক্যটি নিজেই তা বলে দিয়েছে: আল্লাহ। সহীহ বুখারীর একটি সাধারণ হাদীসে (৬৪৬৩), যা এ আয়াতের সঙ্গে যুক্ত নয়, ঠিক এই ক্রিয়াটিই এসেছে, ইউনাজ্জী। তার শিক্ষা হলো, কারও আমল তাকে উদ্ধার করবে না, নবী ﷺ-কেও নয়, যদি না আল্লাহ তাঁকে রহমতে ঢেকে নেন। সঙ্গে আছে নিয়মিত আমল করে যাওয়ার নির্দেশ। পুরো হাদীসটি আছে ৫:১০ আয়াতের পাতায়। আমলের দাম আছে, তবু উদ্ধারটা তাঁরই হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Harm That Cannot Reach Them",
          "bn": "যে ক্ষতি আর ছুঁতে পারে না"
        },
        "p": [
          {
            "en": "La yamassuhumu as-su': evil will not touch them. At-Tabari takes the evil as something definite: nothing of the harm of Hell will touch the God-fearing, and that is the su' Allah says will not reach them. The Muyassar agrees. As-Sa'di hears the root in the word, the punishment that would grieve them, yasu'uhum. Al-Baghawi leaves it wider: nothing hateful will befall them. Ibn Kathir fixes the time rather than the thing: on the Day of Resurrection.",
            "bn": "লা ইয়ামাসসুহুমুস সূ: মন্দ তাদের ছোঁবে না। তাবারী এই মন্দকে নির্দিষ্ট একটি জিনিস ধরেন: জাহান্নামের কোনো কষ্টই মুত্তাকীদের ছোঁবে না, আর এটাই সেই সূ, যা তাদের কাছে পৌঁছাবে না বলে আল্লাহ জানিয়েছেন। মুয়াসসারও একমত। সা'দী শব্দটির ভেতরে তার ধাতু শুনতে পান: সেই আযাব, যা তাদের কষ্ট দিত, ইয়াসূউহুম। বাগাভী অর্থটা খোলা রাখেন: অপ্রিয় কিছুই তাদের উপর আসবে না। ইবন কাসীর জিনিসটা নয়, সময়টা ঠিক করে দেন: কিয়ামতের দিন।"
          },
          {
            "en": "The surah has used this verb, to touch, twice before, both times of life in this world. When harm touches man, he calls upon his Lord, says 39:8, and 39:49 repeats the opening almost word for word. That is the common human lot. Our verse takes the same verb and denies it. Whatever touched these people here, as it touches everyone, evil will not touch them there. The commentaries do not make this comparison; it comes from reading the surah's verses together.",
            "bn": "ছোঁয়ার এই ক্রিয়াটি সূরায় আগেও দুবার এসেছে, দুবারই দুনিয়ার জীবন নিয়ে। ৩৯:৮ আয়াত বলে, মানুষকে যখন কষ্ট ছোঁয়, সে তার রবকে ডাকে। ৩৯:৪৯ আয়াতের শুরুটাও প্রায় হুবহু একই। এটা সব মানুষেরই ভাগ্যে আছে। আমাদের আয়াত সেই ক্রিয়াটিই নেয়, কিন্তু 'না' দিয়ে। এখানে আর সবার মতো এঁদেরও যা-ই ছুঁয়ে থাকুক, সেখানে মন্দ এঁদের ছোঁবে না। তাফসীরগুলো এই তুলনা করে না। সূরার আয়াতগুলো একসঙ্গে পড়লে তা চোখে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Grief Is Denied",
          "bn": "কোন দুঃখের কথা নাকচ হলো"
        },
        "p": [
          {
            "en": "Wa la hum yahzanun: nor will they grieve. Over what? At-Tabari looks back at the world: they will not grieve over the things they wanted there and missed, now that they have come to Allah's honour and the bliss of the Gardens. The Muyassar reads it the same way. Ibn Kathir looks at the Day itself: the greatest terror will not grieve them, words that echo 21:103, and they are safe from every fright, moved away from every evil and hopeful of every good.",
            "bn": "ওয়া লা হুম ইয়াহযানূন: আর তারা দুঃখও করবে না। কী নিয়ে? তাবারী তাকান পেছনে, দুনিয়ার দিকে: সেখানে যা চেয়ে পায়নি, তা নিয়ে তারা দুঃখ করবে না, কারণ তারা পৌঁছে গেছে আল্লাহর দেওয়া সম্মান আর জান্নাতের নিয়ামতে। মুয়াসসারও এভাবেই পড়ে। ইবন কাসীর তাকান খোদ সেই দিনটির দিকে: সবচেয়ে বড় আতঙ্কও তাদের দুঃখ দেবে না। কথাটা ২১:১০৩ আয়াতের প্রতিধ্বনি। তাঁর ভাষায়, তারা প্রতিটি আতঙ্ক থেকে নিরাপদ, প্রতিটি অনিষ্ট থেকে দূরে, আর প্রতিটি কল্যাণের আশায়।"
          },
          {
            "en": "As-Sa'di reads the two clauses as a pair. The first denies that punishment reaches them, the second denies even the fear of it, and that, he says, is the utmost of safety. It keeps them company until it brings them to the Abode of Peace. There they say the words of 35:34, praise be to Allah who has removed grief from us, a sentence with its own reflection. So the grief denied here has three descriptions: over a lost world, at the terror of the Day, and in fear of what might come.",
            "bn": "সা'দী বাক্য দুটিকে জোড়া হিসেবে পড়েন। প্রথমটি জানায়, আযাব তাদের কাছে পৌঁছাবে না। দ্বিতীয়টি জানায়, আযাবের ভয়টুকুও নয়। তাঁর কথায় এটাই নিরাপত্তার শেষ সীমা। এই নিরাপত্তা তাদের সঙ্গে সঙ্গে চলে, যতক্ষণ না তাদের শান্তির ঘরে পৌঁছে দেয়। সেখানে তারা বলে ৩৫:৩৪ আয়াতের কথা, সব প্রশংসা আল্লাহর, যিনি আমাদের থেকে দুঃখ দূর করেছেন। সে বাক্যের আলোচনা আছে তার নিজের পাতায়। যে দুঃখ এখানে নাকচ হলো, তার বর্ণনা তাহলে তিনটি: হারানো দুনিয়া নিয়ে, সেই দিনের আতঙ্কে, আর সামনে কী আসে সেই ভয়ে।"
          },
          {
            "en": "A general narration, not attached to this verse, describes what lies past that door. Muslim records in his Sahih (2836) from Abu Hurayrah that the Prophet ﷺ said: \"He who would get into Paradise (would be made to enjoy such an everlasting) bliss that he would neither become destitute, nor would his clothes wear out, nor his youth would decline.\" Want, wear and ageing are among the ordinary losses people grieve over here. None of them follows the rescued inside.",
            "bn": "একটি সাধারণ হাদীস, যা এ আয়াতের সঙ্গে যুক্ত নয়, সেই দরজার ওপারের কথা বলে। মুসলিম তাঁর সহীহ গ্রন্থে (২৮৩৬) আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: \"যে জান্নাতে প্রবেশ করবে, সে নিয়ামতে থাকবে, অভাবে পড়বে না। তার পোশাক পুরোনো হবে না, তার যৌবনও ফুরাবে না।\" অভাব, ক্ষয় আর বার্ধক্য, এখানে মানুষ সাধারণত এসব হারানো নিয়েই দুঃখ করে। উদ্ধার পাওয়া মানুষদের পিছু পিছু এর কোনোটাই ভেতরে ঢোকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Equipment for a Coming Fright",
          "bn": "সামনের ভয়ের জন্য সম্বল"
        },
        "p": [
          {
            "en": "The verse describes what Allah will do for those who feared Him. It licenses nothing against any living person or community, and it hands nobody a list of the saved. Much of what at-Tabari counts as this fear, a duty done, a sin left alone, is never seen by an onlooker. So the verse cannot be used to write off a neighbour, or to certify oneself. The soul in 39:57 was sure it would have been among the God-fearing. Allah knows who is.",
            "bn": "আয়াতটি বলে, যারা আল্লাহকে ভয় করেছে, তাদের জন্য আল্লাহ কী করবেন। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না, আর উদ্ধার পাওয়া মানুষদের তালিকাও কারও হাতে তুলে দেয় না। তাবারী যাকে এই ভয় বলেন, একটা ফরজ আদায় বা একটা গুনাহ ছেড়ে দেওয়া, তার অনেকটাই অন্যের চোখে পড়ে না। তাই এ আয়াত দিয়ে প্রতিবেশীকে বাতিল করা যায় না, নিজেকেও সনদ দেওয়া যায় না। ৩৯:৫৭ আয়াতের প্রাণটি নিশ্চিত ছিল, সে মুত্তাকীদের একজন হতো। কে মুত্তাকী, তা আল্লাহই জানেন।"
          },
          {
            "en": "What remains is work of an ordinary size. If taqwa is the equipment as-Sa'di describes, then a prayer kept on a tired night belongs to it, and so does a doubtful gain turned down. If the grief is as at-Tabari describes it, then what was given up for Allah's sake will not be mourned there. A reader can close the day with two questions: what did I add to that equipment today, and what am I still afraid of losing for Him?",
            "bn": "এরপর যা থাকে, তা সাধারণ মাপের কাজ। তাকওয়া যদি সা'দীর বলা সেই সম্বল হয়, তবে ক্লান্ত রাতে আদায় করা নামাজটা তার অংশ, আর ফিরিয়ে দেওয়া সন্দেহের আয়টাও। দুঃখটা যদি তাবারীর বলা সেই দুঃখ হয়, তবে আল্লাহর জন্য যা ছাড়া হয়েছে, সেখানে তার জন্য কেউ শোক করবে না। দিনের শেষে নিজেকে দুটি প্রশ্ন করা যায়। আজ সেই সম্বলে কী যোগ করলাম? আর তাঁর জন্য কী হারাতে এখনো ভয় পাই?"
          }
        ]
      }
    ]
  },
  "39:63": {
    "sections": [
      {
        "h": {
          "en": "Keys After the Creator",
          "bn": "স্রষ্টার পরেই চাবির কথা"
        },
        "p": [
          {
            "en": "Lahu maqalidu as-samawati wa-l-ard: to Him belong the keys of the heavens and the earth. The verse is eleven Arabic words in two halves. The first half speaks about Allah; the second speaks about people. It follows straight on from 39:62, which says that Allah is the Creator of all things and has charge over all things. Ibn Kathir, in the abridged English, reads the passage together: Allah tells us that He is the Creator, Lord, Sovereign and Controller of all things, and everything is subject to His dominion, power and guardianship.",
            "bn": "লাহু মাকালীদুস সামাওয়াতি ওয়াল আরদ: আসমান আর যমীনের চাবি তাঁরই। আরবিতে আয়াতটি ১১টি শব্দের, দুই ভাগে ভাগ করা। প্রথম ভাগ আল্লাহর কথা বলে, দ্বিতীয় ভাগ মানুষের কথা। আয়াতটি এসেছে ঠিক ৩৯:৬২ আয়াতের পরে। সেখানে বলা হয়েছে, আল্লাহ সব কিছুর স্রষ্টা, আর সব কিছুর দায়িত্বও তাঁরই হাতে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ অংশটিকে এক সঙ্গে পড়ে। আল্লাহ জানিয়ে দিচ্ছেন, তিনিই সব কিছুর স্রষ্টা, রব, মালিক ও নিয়ন্ত্রক। সব কিছুই তাঁর কর্তৃত্ব, ক্ষমতা আর তত্ত্বাবধানের অধীন।"
          },
          {
            "en": "The Arabic places lahu, to Him, at the head of the sentence, before it names what is His, so the weight falls first on the Owner and only then on what He owns. The verse also sits between two others. Before it, Allah creates everything and manages everything. After it, in 39:64, the Prophet ﷺ is told to ask those who pressed him: is it other than Allah that you order me to worship, O ignorant ones? The keys stand between creation and worship, and they join the two.",
            "bn": "আরবিতে বাক্যটি শুরু হয়েছে লাহু দিয়ে, অর্থাৎ তাঁরই। কী তাঁর, সেটা আসে পরে। ফলে জোরটা আগে পড়ে মালিকের উপর, মালিকানার বস্তুর উপর পড়ে তারপর। আয়াতটির অবস্থানও লক্ষ করার মতো, দুই আয়াতের মাঝখানে। আগের আয়াতে আল্লাহ সব কিছু সৃষ্টি করেন, সব কিছু পরিচালনা করেন। পরের আয়াতে, ৩৯:৬৪-এ, নবী ﷺ-কে বলতে বলা হয়েছে, যারা তাঁকে চাপ দিচ্ছিল তাদের জিজ্ঞেস করুন: হে অজ্ঞরা, তোমরা কি আমাকে আল্লাহ ছাড়া অন্য কারও ইবাদত করতে বলছ? চাবির কথাটা তাই সৃষ্টি আর ইবাদতের মাঝখানে দাঁড়িয়ে দুটোকে জুড়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word That Crossed Over",
          "bn": "অন্য ভাষা থেকে আসা শব্দ"
        },
        "p": [
          {
            "en": "The commentators stop first at the word itself. At-Tabari gives its singular as miqlid, and notes that iqlid is the singular of a different plural, aqalid. Al-Qurtubi lists miqlid, then, as another view, miqlad, and says iqlid is the form most used; he also records aqalid as a second plural. Al-Baghawi gives two patterns: miqlad on the pattern of miftah, and miqlid on the pattern of mindil, plural manadil. Whatever the singular, they agree on the meaning: maqalid are keys.",
            "bn": "তাফসীরকারেরা প্রথমে শব্দটির কাছেই থামেন। তাবারী এর একবচন বলেন মিকলীদ, আর জানান যে ইকলীদ হলো ভিন্ন এক বহুবচন আকালীদের একবচন। কুরতুবী প্রথমে বলেন মিকলীদ, তারপর আরেক মত হিসেবে মিকলাদ। তাঁর মতে সবচেয়ে বেশি চলে ইকলীদ, আর আকালীদকে তিনি দ্বিতীয় বহুবচন হিসেবেও উল্লেখ করেন। বাগাভী দুটি গড়ন দেখান: মিকলাদ, মিফতাহর মতো, আর মিকলীদ, মিনদীলের মতো, যার বহুবচন মানাদীল। একবচন যেটাই হোক, অর্থ নিয়ে তাঁরা একমত: মাকালীদ মানে চাবি।"
          },
          {
            "en": "Mujahid, as Ibn Kathir reports him, said that maqalid means keys in Persian, and Ibn Kathir lists Qatada, Ibn Zayd and Sufyan ibn 'Uyayna as saying the same. Ma'arif al-Qur'an, citing Ruh al-Ma'ani, records the route by which this has been explained: in Persian a key is kalid, and when the word was taken into Arabic it became iqlid, with the plural maqalid. Ma'arif introduces this with it has been said, so it stands as an account of the word, not a settled fact.",
            "bn": "ইবন কাসীর মুজাহিদের কথা আনেন: মাকালীদ ফারসিতে চাবি। কাতাদা, ইবন যায়দ ও সুফিয়ান ইবন উয়াইনাও একই কথা বলেছেন বলে তিনি জানান। মাআরিফুল কুরআন রূহুল মাআনীর বরাতে শব্দটির যাত্রাপথের একটি ব্যাখ্যা দেয়। ফারসিতে চাবিকে বলে কালীদ। আরবিতে ঢুকে তা হয়ে যায় ইকলীদ, আর তার বহুবচন মাকালীদ। তবে মাআরিফ কথাটি শুরু করে 'বলা হয়েছে' দিয়ে। তাই এটা শব্দটির উৎস সম্পর্কে একটি বিবরণ, নিশ্চিত সিদ্ধান্ত নয়।"
          },
          {
            "en": "Al-Qurtubi also brings in the lexicographer al-Jawhari. The iqlid is a key, he says, and a miqlad is a key shaped like a sickle, with which fodder is sometimes twisted, the way clover is twisted when it is made into rope. From the same root comes a striking usage: aqlada al-bahru 'ala khalqin kathir, the sea closed over many people, that is, drowned them, as though it had locked them in. The one root holds both sides of a key's work, the opening and the shutting.",
            "bn": "কুরতুবী অভিধানবিদ জাওহারীর কথাও আনেন। তাঁর মতে ইকলীদ মানে চাবি। আর মিকলাদ হলো কাস্তের মতো বাঁকা এক চাবি, যা দিয়ে কখনো কখনো ঘাস পাকানো হয়, যেমন দড়ি বানাতে গিয়ে বিচালি পাকানো হয়। একই ধাতু থেকে একটি চমকপ্রদ প্রয়োগও আছে: আকলাদাল বাহরু আলা খালকিন কাসীর, সাগর বহু মানুষের উপর বন্ধ হয়ে গেল, মানে তাদের ডুবিয়ে দিল, যেন তালা মেরে আটকে দিল। চাবির দুটি কাজই এই এক ধাতুর ভেতরে আছে: খোলা, আবার বন্ধ করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Keys, Stores, or Obedience",
          "bn": "চাবি, ভাণ্ডার, নাকি আনুগত্য"
        },
        "p": [
          {
            "en": "Most early readings take maqalid simply as keys. At-Tabari reports it through a chain reaching Ibn 'Abbas: its keys. He reports Qatada: the keys of the heavens and the earth. And he reports Ibn Zayd: maqalid are keys; His are the keys of the stores of the heavens and the earth. As-Suddi, quoted by at-Tabari, Ibn Kathir and al-Qurtubi alike, uses a different word: khaza'in, the stores or treasuries of the heavens and the earth.",
            "bn": "প্রথম যুগের বেশির ভাগ ব্যাখ্যা মাকালীদকে সোজা চাবি হিসেবেই নেয়। তাবারী ইবন আব্বাস (রাঃ) পর্যন্ত পৌঁছানো এক সনদে আনেন: এর চাবিগুলো। কাতাদা থেকে আনেন: আসমান আর যমীনের চাবি। ইবন যায়দ থেকে আনেন: মাকালীদ মানে চাবি, আসমান আর যমীনের ভাণ্ডারের চাবি তাঁরই। সুদ্দী অবশ্য অন্য শব্দ ব্যবহার করেন: খাযাইন, অর্থাৎ আসমান আর যমীনের ভাণ্ডার। তাবারী, ইবন কাসীর ও কুরতুবী তিনজনই তাঁর এ কথা উদ্ধৃত করেন।"
          },
          {
            "en": "Ibn Kathir does not set the two readings against each other. On both views, he says, the meaning is that the reins of every affair are in His hand: His is the dominion, His is the praise, and He has power over all things. At-Tabari had already joined them in his own paraphrase, the keys of the stores. A key is worth having only for what it opens, and a store can be reached only through its key, so the two words point to one reality.",
            "bn": "ইবন কাসীর দুটি ব্যাখ্যাকে পরস্পরের বিরুদ্ধে দাঁড় করান না। তাঁর কথায়, দুই মতেই অর্থ একই: সব বিষয়ের লাগাম তাঁর হাতে। রাজত্ব তাঁর, প্রশংসা তাঁর, আর সব কিছুর উপর তিনি ক্ষমতাবান। তাবারী নিজের ব্যাখ্যাতেই দুটোকে মিলিয়ে দিয়েছিলেন: ভাণ্ডারগুলোর চাবি। চাবির দাম তো যা খোলে তার জন্যই, আর ভাণ্ডারে ঢোকার পথ চাবি ছাড়া নেই। দুটি শব্দ তাই একই বাস্তবতার দিকে আঙুল তোলে।"
          },
          {
            "en": "Some named what the stores hold. Al-Qurtubi relates from another commentator that the stores of the heavens are rain and the stores of the earth are plants, and al-Baghawi gives the same from al-Kalbi. Al-Baghawi also reports Qatada and Muqatil: the keys of the heavens and the earth, with provision and mercy. Al-Qurtubi then records a reading of another kind. Maqalid can mean obedience, from the idiom alqa ilayhi bi-l-maqalid, he handed him the keys, that is, he obeyed him in what he commanded. On that reading the verse says that the obedience of all who are in the heavens and the earth is His.",
            "bn": "কেউ কেউ ভাণ্ডারে কী আছে, তার নামও বলেছেন। কুরতুবী অন্য একজনের কথা আনেন: আসমানের ভাণ্ডার হলো বৃষ্টি, আর যমীনের ভাণ্ডার উদ্ভিদ। বাগাভী একই কথা আনেন কালবী থেকে। বাগাভী কাতাদা ও মুকাতিলের কথাও আনেন: রিযিক আর রহমতসহ আসমান ও যমীনের চাবি। এরপর কুরতুবী একটু ভিন্ন ধরনের এক ব্যাখ্যা উল্লেখ করেন। মাকালীদ মানে আনুগত্যও হতে পারে। আরবিতে বলা হয়, আলকা ইলাইহি বিল মাকালীদ, সে তার হাতে চাবি তুলে দিল, মানে তার আদেশ মেনে চলল। এ ব্যাখ্যায় আয়াতের অর্থ দাঁড়ায়: আসমান ও যমীনে যারা আছে, তাদের সবার আনুগত্য তাঁরই।"
          }
        ]
      },
      {
        "h": {
          "en": "Opened for Whom He Wills",
          "bn": "যার জন্য চান, তার জন্য খোলেন"
        },
        "p": [
          {
            "en": "What does holding the keys mean in practice? At-Tabari answers in one line: He opens from those stores to whomever He wills, and holds them back from whomever He wishes among His creation. Al-Muyassar says He gives from them to His creation as He wills. Ma'arif al-Qur'an explains that keys in someone's hand signify ownership, possession and the power to dispense at will. Allah alone is the keeper and the giver: He gives when He wills, to whom He wills and as much as He wills, and withholds from whom He wills.",
            "bn": "চাবি হাতে থাকার বাস্তব অর্থ কী? তাবারী এক লাইনে উত্তর দেন: ওই ভাণ্ডার থেকে তিনি যার জন্য চান খুলে দেন, আর নিজের সৃষ্টির মধ্যে যার থেকে চান আটকে রাখেন। মুয়াসসার বলে, তিনি সেখান থেকে নিজের ইচ্ছামতো সৃষ্টিকে দান করেন। মাআরিফুল কুরআন ব্যাখ্যা করে, কারও হাতে চাবি থাকা মানে মালিকানা, দখল আর ইচ্ছামতো খরচ করার ক্ষমতা। একমাত্র আল্লাহই রক্ষক, তিনিই দাতা। যখন চান, যাকে চান, যতটা চান দেন, আর যাকে চান দেন না।"
          },
          {
            "en": "As-Sa'di adds two words that widen the picture: the keys are His 'ilman wa tadbiran, in knowledge and in management. He holds them knowing what lies behind every door, and running every affair. Then he quotes 35:2: whatever mercy Allah opens to people, none can withhold it, and whatever He withholds, none can release it after Him, and He is the Mighty, the Wise. The keys are not only in His hand; no other hand can turn them.",
            "bn": "সা'দী দুটি শব্দ যোগ করে ছবিটা আরও বড় করেন: চাবিগুলো তাঁর, ইলমান ওয়া তাদবীরান, জ্ঞানে আর পরিচালনায়। প্রতিটি দরজার ওপারে কী আছে তিনি জানেন, আর প্রতিটি কাজ তিনিই চালান। এরপর সা'দী ৩৫:২ আয়াত উদ্ধৃত করেন: আল্লাহ মানুষের জন্য যে রহমত খুলে দেন, কেউ তা আটকাতে পারে না। আর যা তিনি আটকে রাখেন, তাঁর পরে কেউ তা ছাড়াতে পারে না। তিনি পরাক্রমশালী, প্রজ্ঞাময়। চাবি শুধু তাঁর হাতেই নয়, অন্য কোনো হাত তা ঘোরাতেও পারে না।"
          },
          {
            "en": "The same opening words return in 42:12: to Him belong the keys of the heavens and the earth. There they are followed by: He extends provision for whom He wills and restricts it; indeed He knows all things. Read beside each other, the two verses show what the keys are used for, and on what basis. He who opens and closes is the All-Knowing, and 35:2 ends on His wisdom. A door He keeps shut has not been shut by chance.",
            "bn": "এই একই শুরুর কথাগুলো আবার এসেছে ৪২:১২ আয়াতে: আসমান আর যমীনের চাবি তাঁরই। সেখানে এর পরেই আছে: তিনি যার জন্য চান রিযিক প্রশস্ত করেন, আবার সংকুচিত করেন। নিশ্চয় তিনি সব বিষয়ে জ্ঞানী। আয়াত দুটি পাশাপাশি পড়লে বোঝা যায় চাবি কী কাজে লাগে, আর কিসের ভিত্তিতে। যিনি খোলেন আর বন্ধ করেন, তিনিই সর্বজ্ঞ। ৩৫:২ আয়াতও শেষ হয় তাঁর প্রজ্ঞার কথায়। তিনি যে দরজা বন্ধ রাখেন, তা দৈবক্রমে বন্ধ হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Share Forfeited",
          "bn": "নিজের ভাগ থেকে ঠকে যাওয়া"
        },
        "p": [
          {
            "en": "Wa-lladhina kafaru bi-ayati-llah: and those who disbelieve in the signs of Allah. The commentators read ayat broadly. Ibn Kathir explains them as His proofs and evidences. At-Tabari says the proofs of Allah, which these people called lies and rejected. Al-Muyassar names the verses of the Qur'an and the clear indications they contain. Al-Qurtubi says the Qur'an, the proofs and the indications. As-Sa'di describes them as the signs that point to certain truth and to the straight path. What is rejected, then, is evidence that was offered, not something hidden.",
            "bn": "ওয়াল্লাযীনা কাফারূ বিআয়াতিল্লাহ: আর যারা আল্লাহর নিদর্শনগুলো অস্বীকার করে। তাফসীরকারেরা আয়াত শব্দটিকে প্রশস্ত অর্থে পড়েন। ইবন কাসীরের মতে এগুলো তাঁর প্রমাণ ও দলিল। তাবারী বলেন, আল্লাহর প্রমাণসমূহ, যেগুলোকে এরা মিথ্যা বলেছে আর মানতে অস্বীকার করেছে। মুয়াসসার বলে কুরআনের আয়াত আর তাতে থাকা স্পষ্ট দলিলের কথা। কুরতুবী বলেন কুরআন, প্রমাণ আর নিদর্শন। সা'দীর ভাষায়, এগুলো সেই নিদর্শন যা নিশ্চিত সত্য আর সরল পথের দিকে নিয়ে যায়। যা প্রত্যাখ্যান করা হলো, তা তাই লুকানো কিছু নয়, সামনে রাখা প্রমাণ।"
          },
          {
            "en": "Ibn Kathir joins the two halves of the verse with a short phrase: wa-li-hadha qala, and that is why He said. Because the reins of every affair are in Allah's hand, those who reject His proofs are the losers. The Arabic makes the point sharp: ula'ika humu al-khasirun, those, they are the losers, with a pointing word, a pronoun and a definite article stacked together. The grammar narrows the title of loser until it fits these people above all.",
            "bn": "ইবন কাসীর আয়াতের দুই ভাগ জুড়ে দেন ছোট্ট এক কথায়: ওয়া লিহাযা কালা, এ জন্যই তিনি বলেছেন। সব বিষয়ের লাগাম যেহেতু আল্লাহর হাতে, তাই যারা তাঁর প্রমাণ প্রত্যাখ্যান করে, ক্ষতিগ্রস্ত তারাই। আরবি বাক্যটা কথাটাকে ধারালো করে তোলে: উলাইকা হুমুল খাসিরূন, ওরাই, তারাই ক্ষতিগ্রস্ত। নির্দেশক শব্দ, সর্বনাম আর নির্দিষ্টবাচক আল, তিনটি একসঙ্গে বসেছে। ব্যাকরণ ক্ষতিগ্রস্ত উপাধিটাকে এমনভাবে সরু করে আনে যে তা সবার আগে এদের গায়েই বসে।"
          },
          {
            "en": "At-Tabari explains al-khasirun with a word from the marketplace: al-maghbunun, people cheated in a bargain. They have been cheated of their share of the good of the heavens whose keys are in His hand. They were deprived of all of it, he says, in the Hereafter by remaining forever in the Fire, and in this world by being left without help towards faith in Allah. Al-Muyassar repeats the same two losses, the world and the Hereafter, in almost the same words.",
            "bn": "তাবারী আল খাসিরূনের ব্যাখ্যা দেন বাজারের এক শব্দে: আল মাগবূনূন, কেনাবেচায় যারা ঠকে গেছে। আসমানের যে কল্যাণের চাবি তাঁর হাতে, তার থেকে নিজেদের ভাগে তারা ঠকেছে। তাবারী বলেন, তারা এর সবটুকু থেকে বঞ্চিত হয়েছে। আখিরাতে, জাহান্নামে চিরকাল থেকে। আর দুনিয়ায়, আল্লাহর প্রতি ঈমান আনার তাওফীক থেকে বঞ্চিত থেকে। মুয়াসসারও প্রায় একই ভাষায় এই দুই ক্ষতির কথা বলে, দুনিয়ার আর আখিরাতের।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearts, Tongues and Limbs",
          "bn": "অন্তর, জিহ্বা আর অঙ্গপ্রত্যঙ্গ"
        },
        "p": [
          {
            "en": "As-Sa'di reads the turn in the middle of the verse as a contrast. Having set out a greatness that ought to fill hearts with reverence and honour, Allah mentions those who reversed the matter and did not value Him as He deserves. His phrase, lam yaqduruhu haqqa qadrihi, is close to the wording of 39:67, a few verses on: they have not valued Allah as He truly deserves. The keys are named first, so that the loss which follows can be measured against them.",
            "bn": "আয়াতের মাঝখানের মোড়টাকে সা'দী দেখেন এক বৈপরীত্য হিসেবে। এমন মহত্ত্বের কথা বলা হলো, যা অন্তরকে ভক্তি আর সম্মানে ভরিয়ে দেওয়ার কথা। এরপর আল্লাহ তাদের কথা বলেন, যারা ব্যাপারটা উল্টে দিয়েছে, আর তাঁকে তাঁর যথাযোগ্য মর্যাদা দেয়নি। সা'দীর শব্দ, লাম ইয়াকদুরহু হাক্কা কাদরিহী, কয়েক আয়াত পরে ৩৯:৬৭ আয়াতের ভাষার খুব কাছাকাছি: তারা আল্লাহর যথাযোগ্য মর্যাদা দেয়নি। চাবির কথা আগে আসে, যাতে পরে আসা ক্ষতিটা তার পাশে রেখে মাপা যায়।"
          },
          {
            "en": "Then as-Sa'di lists what was lost, part by part. They lost what sets hearts right: devotion to Allah and sincerity towards Him. They lost what sets tongues right: keeping them busy with His remembrance. They lost what sets the limbs right: obedience to Him. In exchange they took everything that corrupts hearts and bodies. They lost the gardens of bliss, he says, and took the painful punishment in their place. Two verses later, in 39:65, the same word for losers returns, and 39:66 ends the passage with its opposite: worship Allah and be among the grateful.",
            "bn": "এরপর সা'দী এক এক করে গুনে দেখান কী হারানো গেল। অন্তর যা দিয়ে ঠিক থাকে, তা তারা হারিয়েছে: আল্লাহর প্রতি ভক্তি আর ইখলাস। জিহ্বা যা দিয়ে ঠিক থাকে, তা হারিয়েছে: তাঁর জিকিরে তাকে ব্যস্ত রাখা। অঙ্গপ্রত্যঙ্গ যা দিয়ে ঠিক থাকে, তাও হারিয়েছে: তাঁর আনুগত্য। বদলে তারা নিয়েছে অন্তর আর দেহ নষ্ট করার সব কিছু। তাঁর কথায়, তারা নিয়ামতে ভরা জান্নাত হারিয়েছে, আর তার জায়গায় নিয়েছে যন্ত্রণাদায়ক শাস্তি। দুই আয়াত পরে, ৩৯:৬৫-এ, ক্ষতিগ্রস্ত শব্দটি আবার আসে। আর ৩৯:৬৬ অংশটি শেষ করে তার উল্টো দিয়ে: আল্লাহর ইবাদত করুন, আর কৃতজ্ঞদের অন্তর্ভুক্ত হোন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Report Called Very Strange",
          "bn": "যে বর্ণনাকে খুবই অদ্ভুত বলা হলো"
        },
        "p": [
          {
            "en": "Ibn Kathir notes that Ibn Abi Hatim relays here a report, through Ibn 'Umar, in which 'Uthman (RA) asks the Prophet ﷺ about this verse, and that Abu Ya'la relays it too. Its subject is a formula of remembrance, with rewards attached to saying it. Ibn Kathir calls it very strange (gharib jiddan), says its soundness is open to question, and ends that it is strange and contains severe oddity (nakara). Al-Qurtubi mentions it from al-Bayhaqi and ath-Tha'labi, and a similar report from al-Harith from 'Ali (RA), without grading either.",
            "bn": "ইবন কাসীর জানান, ইবন আবী হাতিম এখানে ইবন উমার (রাঃ)-এর সূত্রে একটি বর্ণনা এনেছেন। তাতে উসমান (রাঃ) এ আয়াত সম্পর্কে নবী ﷺ-কে জিজ্ঞেস করেন। আবূ ইয়া'লাও বর্ণনাটি এনেছেন। এর বিষয় একটি জিকির, আর তা পড়ার কিছু সওয়াবের কথা। ইবন কাসীর একে বলেন গারীব জিদ্দান, খুবই অদ্ভুত। তাঁর মতে এর বিশুদ্ধতা প্রশ্নসাপেক্ষ, আর শেষে বলেন, এটি গারীব এবং এতে কঠিন নাকারা, মানে গুরুতর অসংগতি আছে। কুরতুবী বর্ণনাটি বায়হাকী ও সা'লাবী থেকে উল্লেখ করেন, আর হারিসের সূত্রে আলী (রাঃ) থেকে একই ধরনের আরেকটি বর্ণনাও আনেন। কোনোটিরই মান তিনি বলেননি।"
          },
          {
            "en": "With the tafsir that relays the 'Uthman report calling it very strange, and al-Qurtubi giving no grading for either version he mentions, this article quotes none of these narrations and builds nothing on them. Their subject is a formula of remembrance, while the verse itself speaks of something larger: who holds the keys. No commentary read for this verse attaches a sound hadith to it, and none gives an occasion of revelation for it.",
            "bn": "যে তাফসীর উসমান (রাঃ)-এর বর্ণনাটি আনে, সে নিজেই একে খুবই অদ্ভুত বলেছে। আর কুরতুবী তাঁর উল্লেখ করা কোনো বর্ণনারই মান বলেননি। তাই এ প্রবন্ধ এসব বর্ণনার কিছুই উদ্ধৃত করে না, এর উপর কিছু দাঁড়ও করায় না। এগুলোর বিষয় একটি জিকির, অথচ আয়াতটি বলছে আরও বড় এক কথা: চাবি কার হাতে। এ আয়াতের জন্য পড়া কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি, নাযিলের কোনো উপলক্ষও উল্লেখ করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking the Keeper First",
          "bn": "আগে চাবির মালিকের কাছে চাওয়া"
        },
        "p": [
          {
            "en": "The second half of the verse describes those who disbelieve in Allah's signs, and it names their end as loss. It describes what the text describes. It gives no one a licence to pass judgement on any living person or community, to treat them with contempt, or to wrong them in any way. The commentators place this loss in what such people forfeit from Allah, in this world and the next. Whoever reads the verse is asked to examine his own heart, not to sort his neighbours.",
            "bn": "আয়াতের দ্বিতীয় ভাগ আল্লাহর নিদর্শন অস্বীকারকারীদের বর্ণনা দেয়, আর তাদের পরিণামকে বলে ক্ষতি। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায় সম্পর্কে রায় দেওয়ার, তাদের তুচ্ছ করার বা কোনোভাবে তাদের উপর অন্যায় করার অনুমতি এ আয়াত কাউকে দেয় না। তাফসীরকারেরা এই ক্ষতিকে দেখেন আল্লাহর কাছ থেকে তাদের হাতছাড়া হওয়া কল্যাণের মধ্যে, দুনিয়াতেও, আখিরাতেও। যে আয়াতটি পড়ে, তাকে নিজের অন্তর পরীক্ষা করতে বলা হচ্ছে, প্রতিবেশীদের ভাগ করতে নয়।"
          },
          {
            "en": "For the reader, the verse turns into a habit. Before going to any door, go first to the One who holds its key, and ask Him. When a door opens, remember who opened it; when it stays shut, remember that He knows what is behind it. As-Sa'di's list doubles as a daily check: a heart devoted and sincere, a tongue busy with remembrance, limbs at work in obedience. Those are the shares this verse warns against losing, while the keys are still being turned.",
            "bn": "পাঠকের জন্য আয়াতটি একটি অভ্যাসে পরিণত হয়। যে কোনো দরজায় যাওয়ার আগে, যাঁর হাতে তার চাবি, আগে তাঁর কাছে যান, তাঁর কাছে চান। দরজা খুললে মনে রাখুন কে খুলে দিলেন। বন্ধ থাকলে মনে রাখুন, ওপারে কী আছে তিনি জানেন। সা'দীর তালিকাটা প্রতিদিনের এক হিসাবও হতে পারে: ভক্তি আর ইখলাসে ভরা অন্তর, জিকিরে ব্যস্ত জিহ্বা, আনুগত্যে লেগে থাকা অঙ্গপ্রত্যঙ্গ। চাবি এখনো ঘুরছে, আর এ আয়াত সাবধান করে দেয়: এই ভাগগুলো যেন হাতছাড়া না হয়।"
          }
        ]
      }
    ]
  },
  "39:64": {
    "sections": [
      {
        "h": {
          "en": "Put First in the Question",
          "bn": "প্রশ্নের শুরুতেই যে কথা"
        },
        "p": [
          {
            "en": "Qul a-fa-ghayra Allahi ta'murunni a'budu ayyuha al-jahilun: say, then is it other than Allah that you order me to worship, O ignorant ones? The verse is seven Arabic words, and it is a reply handed to the Prophet ﷺ. At-Tabari says whom it is for: the idolaters of his own people, who were calling to the worship of idols. Just before it, 39:63 said that the keys of the heavens and the earth belong to Allah. Straight after it, 39:65 tells what has been revealed about shirk.",
            "bn": "কুল আফাগাইরাল্লাহি তা'মুরূন্নী আ'বুদু আইয়ুহাল জাহিলূন: বলুন, ওহে অজ্ঞরা, তোমরা কি তবে আমাকে আল্লাহ ছাড়া অন্যের ইবাদত করতে আদেশ করছ? আরবিতে সাতটি শব্দ, আর পুরোটাই নবী ﷺ-এর মুখে তুলে দেওয়া এক জবাব। জবাবটা কাদের জন্য, তাবারী তা বলে দেন: তাঁর নিজের কওমের মুশরিকরা, যারা মূর্তিপূজার দিকে ডাকছিল। ঠিক আগে ৩৯:৬৩ জানিয়েছে, আসমান ও যমীনের চাবি আল্লাহর। ঠিক পরে ৩৯:৬৫ শোনায়, শিরক সম্পর্কে কী ওহী এসেছে।"
          },
          {
            "en": "The Arabic does not begin with the ordering or the worshipping. After say, it begins with ghayra Allah, other than Allah, so the listener hears the impossible part before he hears what is being asked. The Qur'an builds other questions in this way. 6:14 asks: is it other than Allah I should take as a protector? 6:114 asks it of a judge, and 6:164 of a lord. Those three speak of what the speaker might take or seek. Here the matter is worship itself, and it has become something that other people order.",
            "bn": "আরবি বাক্যটা আদেশ দিয়ে শুরু হয়নি, ইবাদত দিয়েও নয়। 'বলুন' শব্দের পরেই এসেছে গাইরাল্লাহ, আল্লাহ ছাড়া অন্য কেউ। কী চাওয়া হচ্ছে তা শোনার আগেই শ্রোতার কানে পৌঁছে যায় অসম্ভব কথাটা। কুরআনে এমন গড়নের প্রশ্ন আরও আছে। ৬:১৪ জিজ্ঞেস করে, আল্লাহ ছাড়া অন্য কাউকে কি আমি অভিভাবক বানাব? ৬:১১৪ একই প্রশ্ন তোলে বিচারক নিয়ে, ৬:১৬৪ তোলে রব নিয়ে। ওই তিনটি প্রশ্নে কথা হচ্ছে বক্তা নিজে কাকে গ্রহণ করবেন বা খুঁজবেন তা নিয়ে। এখানে বিষয় খোদ ইবাদত, আর সেটাই অন্যেরা আদেশ করে বসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Invitation to Older Gods",
          "bn": "পুরোনো উপাস্যদের দিকে ডাক"
        },
        "p": [
          {
            "en": "Al-Qurtubi places the verse at the time when they called the Prophet ﷺ to the worship of idols that they themselves followed, and said: it is the religion of your forefathers. Al-Baghawi has much the same setting from Muqatil: the disbelievers of Quraysh called him to the religion of his forefathers. The pull, on this telling, was family and memory. He was asked to come back to something, and the reason offered was who had held it before him, not whether it was true.",
            "bn": "কুরতুবী আয়াতটিকে রাখেন সেই সময়ে, যখন তারা নবী ﷺ-কে নিজেদের মূর্তিপূজার দিকে ডাকছিল আর বলছিল, এ তো আপনার বাপদাদার দীন। মুকাতিলের সূত্রে বাগাভীর বর্ণনাও প্রায় এক: কুরাইশের কাফিররা তাঁকে তাঁর বাপদাদার দীনের দিকে ডেকেছিল। এ বর্ণনায় টানটা ছিল রক্তের আর স্মৃতির। তাঁকে ফিরে আসতে বলা হচ্ছিল। যুক্তি হিসেবে দেখানো হচ্ছিল আগে কারা তা মানত, কথাটা সত্য কি না সে প্রশ্ন কেউ তোলেনি।"
          },
          {
            "en": "Ibn Kathir gives another account, which he says Ibn Abi Hatim and others relate from Ibn 'Abbas (RA): the idolaters, in their ignorance, called the Messenger of Allah ﷺ to worship their gods, and they would then worship his God with him; so this verse came down. Ibn Kathir passes no judgement on the report here, so it stands in this article as a report and no more. Offers of shared worship are told at length in the reflection on 109:1, and the reflection on 39:65 also looks back at this setting.",
            "bn": "ইবন কাসীর আরেকটি বর্ণনা আনেন। তিনি জানান, ইবন আবী হাতিম ও অন্যেরা ইবন আব্বাস (রাঃ) থেকে তা বর্ণনা করেছেন: মুশরিকরা নিজেদের অজ্ঞতায় রাসূলুল্লাহ ﷺ-কে তাদের উপাস্যদের ইবাদত করতে ডেকেছিল, বিনিময়ে তারাও তাঁর সঙ্গে তাঁর ইলাহের ইবাদত করবে। তখন এ আয়াত নাযিল হয়। বর্ণনাটির মান নিয়ে ইবন কাসীর এখানে কিছু বলেননি। তাই এ লেখাতেও তা কেবল একটি বর্ণনা হিসেবেই রইল। ভাগাভাগি করে ইবাদতের প্রস্তাবগুলোর বিস্তারিত আছে ১০৯:১ আয়াতের আলোচনায়, আর ৩৯:৬৫ আয়াতের আলোচনাও এই প্রেক্ষাপটের দিকে ফিরে তাকায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Basra and Kufa on Ghayra",
          "bn": "গাইরা নিয়ে বসরা ও কুফা"
        },
        "p": [
          {
            "en": "At-Tabari stops over a question of grammar. Ghayra ends in a fatha, so which verb is acting on it? Some grammarians of Basra, he says, took the sentence as: is it other than Allah that I should worship, as you order me? The verb a'budu, I worship, governs ghayra, while ta'murunni, you order me, is treated as an aside with no grip on the words around it. The view is worded with care: as though that verb was meant to be set aside, and Allah knows best.",
            "bn": "তাবারী এখানে ব্যাকরণের একটা প্রশ্নে থামেন। গাইরা শব্দের শেষে ফাতহা (যবর), তাহলে কোন ক্রিয়া এর উপর কাজ করছে? তিনি জানান, বসরার কিছু ব্যাকরণবিদ বাক্যটা এভাবে বুঝেছেন: তোমরা যেমন আদেশ করছ, আমি কি আল্লাহ ছাড়া অন্যের ইবাদত করব? অর্থাৎ গাইরার উপর কাজ করছে আ'বুদু, আমি ইবাদত করি। আর তা'মুরূন্নী, তোমরা আমাকে আদেশ করছ, মাঝখানে বলা একটা বাড়তি কথা, আশপাশের শব্দে তার কোনো প্রভাব নেই। মতটা বলা হয়েছে সাবধানে: যেন ক্রিয়াটিকে হিসাবের বাইরে রাখাই উদ্দেশ্য, আর আল্লাহই ভালো জানেন।"
          },
          {
            "en": "Some grammarians of Kufa also had a'budu govern ghayra, but they reached it by another road. The particle an, to, can be put in or left out, they said, since it marks what is still to come: an Arab may say uridu an adriba or uridu adribu, and mean by both, I want to strike. With an gone, the verb can act on a word placed before it, as in Zaydan sawfa adribu, Zayd I shall strike. On this view nothing in the verse need be treated as an aside.",
            "bn": "কুফার কিছু ব্যাকরণবিদের মতেও গাইরার উপর কাজ করছে আ'বুদু, তবে তাঁরা সেখানে পৌঁছান অন্য পথে। তাঁদের কথা, আন অব্যয়টি বসানোও যায়, বাদও দেওয়া যায়, কারণ তা সামনে ঘটবে এমন কাজের চিহ্ন। আরবরা উরীদু আন আদরিবা বলে, আবার উরীদু আদরিবুও বলে, দুটির অর্থই 'আমি মারতে চাই'। আন সরে গেলে ক্রিয়াটি তার আগে বসা শব্দের উপরও কাজ করতে পারে, যেমন যাইদান সাওফা আদরিবু, যাইদকে আমি মারব। এ মতে আয়াতের কোনো অংশকেই বাড়তি কথা ধরার দরকার পড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Small An Left Out",
          "bn": "বাদ পড়া ছোট্ট আন"
        },
        "p": [
          {
            "en": "Al-Qurtubi offers two ways to read the phrase. In the first, a'budu governs ghayra, and the sense is: do I worship other than Allah in what you order me? In the second, ta'murunni governs it, with a preposition dropped: do you order me to other than Allah, that I should worship it? There an unspoken an turns the verb into a noun, which stands in for ghayra, and he sums the sense up as: do you order me to the worship of other than Allah?",
            "bn": "কুরতুবী বাক্যাংশটি পড়ার দুটি পথ দেখান। প্রথমটিতে গাইরার উপর কাজ করছে আ'বুদু, অর্থ দাঁড়ায়: তোমরা যা আদেশ করছ তাতে কি আমি আল্লাহ ছাড়া অন্যের ইবাদত করব? দ্বিতীয়টিতে কাজ করছে তা'মুরূন্নী, আর একটি হরফে জার উহ্য: তোমরা কি আমাকে আল্লাহ ছাড়া অন্যের আদেশ দিচ্ছ, যেন আমি তার ইবাদত করি? সেখানে না-বলা আন ক্রিয়াটিকে বিশেষ্য বানিয়ে দেয়, আর তা গাইরার জায়গা নেয়। সারকথা তিনি এভাবে বলেন: তোমরা কি আমাকে আল্লাহ ছাড়া অন্যের ইবাদতের আদেশ দিচ্ছ?"
          },
          {
            "en": "He then cites al-Kisa'i on why the verb ends as it does. A'budu here means an a'buda, to worship; once an was dropped, the verb took its raised ending, the u. The full form can be heard earlier in this surah, at 39:11: umirtu an a'buda Allah, I have been commanded to worship Allah. The grammarians differ over which word governs which, and this article leaves that difference with them. On every analysis the question is refusing the same thing.",
            "bn": "ক্রিয়ার শেষটা কেন এমন, সে বিষয়ে তিনি কিসাঈর কথা আনেন। এখানে আ'বুদু মানে আন আ'বুদা, ইবাদত করা। আন বাদ পড়ায় ক্রিয়ার শেষে পেশ এসেছে, উচ্চারণে উ। পুরো রূপটা এ সূরাতেই আগে শোনা গেছে, ৩৯:১১ আয়াতে: উমিরতু আন আ'বুদাল্লাহ, আমাকে আল্লাহর ইবাদত করতে আদেশ দেওয়া হয়েছে। কোন শব্দ কার উপর কাজ করছে, তা নিয়ে ব্যাকরণবিদদের মতভেদ আছে। এ লেখা সে মতভেদ তাঁদের কাছেই রেখে দেয়। যে বিশ্লেষণই ধরা হোক, প্রশ্নটা ফিরিয়ে দিচ্ছে একই জিনিস।"
          }
        ]
      },
      {
        "h": {
          "en": "Ta'murunni in Three Forms",
          "bn": "তা'মুরূন্নী পড়ার তিন রূপ"
        },
        "p": [
          {
            "en": "The word for you order me has come down in three forms, and al-Qurtubi lists them. Nafi' read it with a single light nun and a fatha on the ya, ta'muruniya. Ibn 'Amir read it with two light nuns, ta'murunani, which al-Qurtubi calls the original form. The rest read a single doubled nun, the two having merged into each other: ta'murunni, the form used in this article.",
            "bn": "'তোমরা আমাকে আদেশ করছ' বোঝানো শব্দটি তিনটি রূপে পড়া হয়েছে, কুরতুবী সেগুলো সাজিয়ে দেন। নাফি' পড়েছেন হালকা এক নূন দিয়ে, শেষের ইয়া-তে ফাতহা (যবর) রেখে: তা'মুরূনিয়া। ইবন আমির পড়েছেন হালকা দুই নূন দিয়ে: তা'মুরূনানী। কুরতুবীর ভাষায় এটাই মূল রূপ। বাকিরা পড়েছেন তাশদীদওয়ালা এক নূনে, যেখানে দুটি নূন একে অন্যের সঙ্গে মিশে গেছে: তা'মুরূন্নী। এ লেখায় এই রূপটিই ব্যবহার করা হয়েছে।"
          },
          {
            "en": "Al-Baghawi gives the same three by place instead of by reader. The people of Sham read two light nuns, on the original; the people of Madinah read a single light nun, dropping the other; everyone else read a single doubled nun, by merging. Neither commentator attaches a different meaning to any of the three. In each of them the Prophet ﷺ is saying the same thing to the same people: you order me.",
            "bn": "বাগাভী একই তিনটি রূপ জানান কারির নামে নয়, এলাকার নামে। শামের লোকেরা পড়েছেন হালকা দুই নূন, মূল রূপ অনুযায়ী। মদীনার লোকেরা অন্য নূনটি ফেলে দিয়ে পড়েছেন হালকা এক নূন। বাকি সবাই দুটিকে মিলিয়ে পড়েছেন তাশদীদওয়ালা এক নূন। তিনটি রূপের কোনোটির জন্যই এ দুই তাফসীরকার আলাদা অর্থ দেননি। প্রতিটিতেই নবী ﷺ একই লোকদের একই কথা বলছেন: তোমরা আমাকে আদেশ করছ।"
          },
          {
            "en": "Al-Qurtubi also explains the choices. Abu 'Ubayd and Abu Hatim preferred the doubled nun because the word was written with a single nun in the codex of 'Uthman (RA). As for Nafi', the nun he dropped was the second, al-Qurtubi says: the repetition and the heaviness come from that nun, while the first cannot go, since it is the sign that the verb is indicative. For more he points back to his discussion of a-tuhajjunni, do you argue with me, in 6:80.",
            "bn": "কে কেন কোনটা বেছেছেন, কুরতুবী তারও ব্যাখ্যা দেন। আবু উবাইদ ও আবু হাতিমের পছন্দ তাশদীদওয়ালা নূন, কারণ উসমান (রাঃ)-এর মুসহাফে শব্দটি এক নূনেই লেখা। আর নাফি' যে নূনটি বাদ দিয়েছেন, কুরতুবীর মতে সেটি দ্বিতীয় নূন। পুনরাবৃত্তি আর ভারী ভাবটা ওই নূন থেকেই আসে। প্রথমটি ফেলা চলে না, কারণ তা ক্রিয়ার রফা' অবস্থার চিহ্ন। বিস্তারিত জানতে তিনি পাঠককে ফিরিয়ে নেন ৬:৮০ আয়াতের আ-তুহাজ্জূন্নী, তোমরা কি আমার সঙ্গে তর্ক করছ, শব্দটির আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Command He Carries",
          "bn": "তিনি কার হুকুম বহন করেন"
        },
        "p": [
          {
            "en": "Behind the grammar stands a plain contrast. The people in this verse are giving an order: ta'murunni comes from amr, command. The surah has already used that root of him. In 39:11 he was told to say: I have been commanded to worship Allah, making the religion sincerely His. So two orders about worship meet in this surah, the command he received from his Lord and the demand made by his people. The question in 39:64 lets them be compared, and it leaves no doubt which of them has a claim on him.",
            "bn": "ব্যাকরণের আড়ালে আছে সোজা একটা বৈপরীত্য। এ আয়াতের লোকেরা হুকুম দিচ্ছে, তা'মুরূন্নী এসেছে আমর থেকে, যার অর্থ আদেশ। এই ধাতু সূরাটি তাঁর বেলায় আগেই ব্যবহার করেছে। ৩৯:১১ আয়াতে তাঁকে বলতে বলা হয়েছিল: আমাকে আদেশ দেওয়া হয়েছে আল্লাহর ইবাদত করতে, দীনকে একনিষ্ঠভাবে তাঁরই জন্য রেখে। ইবাদত নিয়ে তাই এ সূরায় দুটি হুকুম মুখোমুখি হয়: রবের কাছ থেকে পাওয়া আদেশ, আর কওমের দাবি। ৩৯:৬৪ আয়াতের প্রশ্ন দুটিকে তুলনা করার সুযোগ দেয়, আর কোনটা মানা তাঁর উপর জরুরি তাতে কোনো সন্দেহ রাখে না।"
          },
          {
            "en": "At-Tabari gives the reason in half a line: worship is not fit for anything besides Him. Al-Muyassar repeats it in almost the same words. The objection, then, is not to the tone of these people or to their standing. What they ask for cannot rightly be given to anything they might name. Better terms would not have helped, because the fault lies in the object of the worship and not in the way it was proposed.",
            "bn": "কারণটা তাবারী আধখানা বাক্যেই বলে দেন: তিনি ছাড়া আর কোনো কিছুই ইবাদতের উপযুক্ত নয়। মুয়াসসারেও প্রায় একই শব্দে কথাটা আছে। আপত্তি তাহলে এ লোকদের গলার সুর নিয়ে নয়, তাদের সামাজিক অবস্থান নিয়েও নয়। তারা যা চাইছে, তা তাদের বলা কোনো কিছুকেই দেওয়া চলে না। প্রস্তাবের শর্ত আরও ভালো হলেও লাভ হতো না। গলদটা প্রস্তাবের ধরনে নয়, কার ইবাদত করতে বলা হচ্ছে সেখানেই।"
          },
          {
            "en": "The surah also supplies the words that answer the question. In 39:14 he is told to say Allaha a'budu, Allah it is that I worship; in 39:66 the command is bal Allaha fa'bud, rather, worship Allah. In both, the Name stands in front of the verb, in the place where this verse had put other than Allah. As-Sa'di, on 39:66, reads the sequence: having told that the ignorant were ordering him to shirk, and how ugly that is, Allah commanded him to sincerity.",
            "bn": "প্রশ্নটার জবাবও সূরা নিজেই জুগিয়ে দেয়। ৩৯:১৪ আয়াতে তাঁকে বলতে বলা হয়েছে আল্লাহা আ'বুদু, আমি আল্লাহরই ইবাদত করি। ৩৯:৬৬ আয়াতে আদেশ এসেছে বালিল্লাহা ফা'বুদ, বরং আল্লাহরই ইবাদত করুন। দুই জায়গাতেই আল্লাহর নাম ক্রিয়ার আগে, ঠিক যে জায়গায় এ আয়াত বসিয়েছিল 'আল্লাহ ছাড়া অন্য'। ৩৯:৬৬ আয়াতের আলোচনায় সা'দী ধারাটা এভাবে পড়েন: অজ্ঞরা তাঁকে শিরকের আদেশ দিচ্ছে আর তা কত জঘন্য, এ কথা জানানোর পর আল্লাহ তাঁকে ইখলাসের আদেশ দিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Knowledge That Was Missing",
          "bn": "যে কথা তাদের জানা ছিল না"
        },
        "p": [
          {
            "en": "The verse ends by naming the people it answers: ayyuha al-jahilun, O ignorant ones. Ignorant of what? At-Tabari supplies the object, and al-Muyassar says the same: ignorant of Allah. It is a precise charge. It says nothing about their skill in trade, in speech or in the affairs of their city. The surah itself grants that they knew something: ask them who created the heavens and the earth, says 39:38, and they will surely say, Allah.",
            "bn": "যাদের জবাব দেওয়া হচ্ছে, আয়াত শেষ হয় তাদের সম্বোধন করে: আইয়ুহাল জাহিলূন, ওহে অজ্ঞরা। কোন বিষয়ে অজ্ঞ? তাবারী সেটা বলে দেন, মুয়াসসারেও একই কথা: আল্লাহ সম্পর্কে অজ্ঞ। অভিযোগটা মাপা। ব্যবসায়, কথার দক্ষতায় বা শহর চালানোর কাজে তারা কেমন ছিল, সে নিয়ে এখানে কিছু বলা হয়নি। তারা যে কিছুটা জানত, সূরা নিজেই তা মেনে নেয়। ৩৯:৩৮ বলছে, তাদের জিজ্ঞেস করুন আসমান ও যমীন কে সৃষ্টি করেছেন, তারা অবশ্যই বলবে, আল্লাহ।"
          },
          {
            "en": "As-Sa'di works out what was missing. This order, he explains, came from your ignorance. Had you known that Allah, perfect in every respect and the giver of every blessing, is the rightful object of worship, and not something deficient in every respect that can neither benefit nor harm, you would not have ordered me to do this. Read this way, the title explains as well as rebukes: it tells why such a thing could be asked at all.",
            "bn": "কোন জানাটা বাকি ছিল, সা'দী তা খুলে বলেন। তাঁর ব্যাখ্যায় কথাটা এই: এ আদেশ এসেছে তোমাদের অজ্ঞতা থেকে। তোমরা যদি জানতে যে ইবাদতের হকদার আল্লাহ, যিনি সব দিক থেকে পূর্ণ, সব নিয়ামতের দাতা, আর এমন কিছু নয় যা সব দিক থেকে অপূর্ণ, যা উপকারও করতে পারে না, ক্ষতিও না, তাহলে আমাকে এ আদেশ দিতে না। এভাবে পড়লে সম্বোধনটা শুধু ধমক থাকে না, ব্যাখ্যাও হয়ে ওঠে। এমন কথা মুখে আনা কীভাবে সম্ভব হলো, তা এতেই বোঝা যায়।"
          },
          {
            "en": "Set beside the two verses before it, the point grows clearer. 39:62 says that Allah created all things and has charge of all things; 39:63 says that the keys of the heavens and the earth are His. Someone who has taken that in has no reason left to carry worship anywhere else. This is the article's own reading of the order of the verses, but it runs the same way as as-Sa'di's words: the demand fails at the point of knowing Him.",
            "bn": "আগের দুটি আয়াতের পাশে রাখলে কথাটা আরও পরিষ্কার হয়। ৩৯:৬২ বলে, আল্লাহ সব কিছু সৃষ্টি করেছেন, সব কিছুর দায়িত্বও তাঁর। ৩৯:৬৩ বলে, আসমান ও যমীনের চাবি তাঁরই। এ কথা যার মনে বসে গেছে, ইবাদত নিয়ে অন্য কোথাও যাওয়ার কোনো কারণ তার আর থাকে না। আয়াতগুলোর ক্রম থেকে এ অর্থ এই লেখার নিজের পাঠ, তবে সা'দীর কথাও চলে একই দিকে: দাবিটা ভেঙে পড়ে ঠিক সেখানে, যেখানে আল্লাহকে চেনার প্রশ্ন আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Title Not Ours to Give",
          "bn": "এ সম্বোধন আমাদের হাতে দেওয়া হয়নি"
        },
        "p": [
          {
            "en": "This needs saying plainly. O ignorant ones is an address the Prophet ﷺ was told to speak, to people who were pressing him to worship something besides Allah. The verse describes what the text describes, and it licenses nothing against any living person or community. It gives no reader the right to throw the word at a neighbour, a relative, a follower of another religion or a Muslim he disagrees with, and it is no excuse for contempt or harm.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। 'ওহে অজ্ঞরা' সম্বোধনটি নবী ﷺ-কে বলতে বলা হয়েছিল এমন লোকদের উদ্দেশে, যারা আল্লাহ ছাড়া অন্যের ইবাদতের জন্য তাঁকে চাপ দিচ্ছিল। আয়াত যা বর্ণনা করেছে, তা-ই বর্ণনা করেছে। আজকের কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কোনো কিছুর অনুমতি এতে নেই। প্রতিবেশী, আত্মীয়, অন্য ধর্মের মানুষ বা মতের অমিল আছে এমন কোনো মুসলিমের দিকে শব্দটা ছুড়ে দেওয়ার অধিকার কোনো পাঠককে দেওয়া হয়নি। কাউকে তুচ্ছ করার বা কারও ক্ষতি করার অজুহাতও এটা নয়।"
          },
          {
            "en": "The Qur'an also tells believers how to behave when the ignorant are the ones speaking. In 25:63 the servants of the Most Merciful, when the ignorant address them, answer with words of peace; the reflection on 25:63 takes that up. None of the commentaries read here attaches a saying of the Prophet ﷺ to this verse, so none is quoted. What the verse itself shows is a refusal that is complete and still takes the form of a question, which leaves the listener something to think about.",
            "bn": "অজ্ঞরা যখন কথা বলতে আসে, তখন মুমিনের আচরণ কেমন হবে, কুরআন তা-ও শিখিয়েছে। ২৫:৬৩ আয়াতে রহমানের বান্দাদের যখন অজ্ঞরা সম্বোধন করে, তাঁরা জবাব দেন শান্তির কথায়। ২৫:৬৩ আয়াতের আলোচনায় তা বিস্তারিত আছে। এখানে পড়া তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি, তাই কোনো হাদীস উদ্ধৃত করা হলো না। আয়াতটি নিজে যা দেখায় তা হলো, অস্বীকার পুরোপুরি হয়েও প্রশ্নের রূপ নিতে পারে। তাতে শ্রোতার জন্য ভাবার কিছু থেকে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Pressure That Never Says Worship",
          "bn": "যে চাপ ইবাদতের নাম নেয় না"
        },
        "p": [
          {
            "en": "Few readers will ever be told in so many words to worship something else. The pressure usually comes without the name. It may be a custom kept because the elders kept it, which is close to what al-Qurtubi describes, or a bargain in which each side gives up a little, which is close to the report in Ibn Kathir. The verse suggests a way to test either: take away the polite wording, put other than Allah at the front of the sentence, and hear how it sounds. It is a test for the reader's own heart, not a verdict on anyone else.",
            "bn": "অন্য কিছুর ইবাদত করো, এমন কথা সরাসরি খুব কম পাঠককেই শুনতে হবে। চাপ সাধারণত আসে নাম না বলে। হতে পারে তা কোনো রেওয়াজ, যা মুরব্বিরা মানতেন বলেই মানা হচ্ছে। কুরতুবীর বর্ণনার সঙ্গে এর মিল আছে। হতে পারে তা কোনো আপস, যেখানে দুই পক্ষই একটু একটু ছাড় দেয়। ইবন কাসীরের আনা বর্ণনার সঙ্গে এর মিল আছে। দুটিকেই যাচাই করার পথ আয়াতটি দেখিয়ে দেয়: ভদ্র মোড়কটা সরান, বাক্যের শুরুতে 'আল্লাহ ছাড়া অন্য' কথাটা বসান, তারপর শুনুন কেমন লাগে। এ যাচাই নিজের অন্তরের জন্য, অন্য কারও উপর রায় দেওয়ার জন্য নয়।"
          },
          {
            "en": "The verse also turns as-Sa'di's explanation towards the person reading. If that demand came from not knowing Allah, then knowing Him is what steadies a heart when the demand arrives. Learn His names, count what He has given, and notice how little anyone else can add or take away. Then ask: whose orders have I been obeying without ever asking what they want of me? And when the next order comes, will I know my answer before I have counted what it may cost?",
            "bn": "সা'দীর ব্যাখ্যা শেষে ফিরে আসে পাঠকের নিজের দিকে। ওই দাবি যদি আল্লাহকে না চেনা থেকে এসে থাকে, তাহলে দাবির মুখে অন্তরকে স্থির রাখবে তাঁকে চেনাই। তাঁর নামগুলো শিখুন, তিনি কী কী দিয়েছেন গুনে দেখুন, আর খেয়াল করুন অন্য কেউ তাতে কত সামান্যই যোগ করতে বা কেড়ে নিতে পারে। তারপর নিজেকে জিজ্ঞেস করুন: কার হুকুম আমি মেনে চলছি, অথচ সে আমার কাছে কী চায় তা কখনো জানতে চাইনি? পরের হুকুমটা যখন আসবে, দাম কত পড়বে তা হিসাব করার আগেই কি আমার জবাব জানা থাকবে?"
          }
        ]
      }
    ]
  },
  "39:65": {
    "sections": [
      {
        "h": {
          "en": "The Demand Behind the Reply",
          "bn": "যে দাবির জবাবে এ আয়াত"
        },
        "p": [
          {
            "en": "Wa laqad uhiya ilayka wa ila alladhina min qablik: and it has already been revealed to you and to those before you. The verse cannot be read alone, because it gives the ground for the question just before it. In 39:64 the Prophet ﷺ is told to say: is it other than Allah that you order me to worship, O ignorant ones? At-Tabari reads the command as spoken to the idolaters of his own people who were calling to the worship of idols, and he adds the reason for the refusal: worship is not fit for anything other than Him.",
            "bn": "ওয়া লাকাদ ঊহিয়া ইলাইকা ওয়া ইলাল্লাযীনা মিন কাবলিক: তোমার কাছে আর তোমার পূর্ববর্তীদের কাছে আগেই ওহী পাঠানো হয়েছে। আয়াতটি একা পড়লে চলে না। ঠিক আগের প্রশ্নটির ভিত্তি এখানেই। ৩৯:৬৪ আয়াতে নবী ﷺ-কে বলতে বলা হয়েছে: ওহে অজ্ঞরা, তোমরা কি আমাকে আল্লাহ ছাড়া অন্যের ইবাদত করতে বলছ? তাবারীর ব্যাখ্যায় কথাটা তাঁর নিজের কওমের সেই মুশরিকদের উদ্দেশে, যারা মূর্তিপূজার দিকে ডাকছিল। অস্বীকারের কারণটাও তিনি জুড়ে দেন: আল্লাহ ছাড়া আর কোনো কিছুই ইবাদতের যোগ্য নয়।"
          },
          {
            "en": "Al-Qurtubi places 39:64 at the time they invited the Prophet ﷺ to what they themselves followed, the worship of idols, saying it was the religion of his forefathers. Al-Baghawi gives a similar line from Muqatil: the disbelievers of Quraysh called him to the religion of his forefathers. Ibn Kathir names a fuller occasion about shared worship, relayed by Ibn Abi Hatim and others from Ibn Abbas (RA). He gives it no grading, so it is noted here only as a report, and nothing in this article rests on it.",
            "bn": "কুরতুবীর মতে ৩৯:৬৪ নাযিল হয়েছে সেই সময়ের প্রেক্ষাপটে, যখন তারা নবী ﷺ-কে নিজেদের ধর্ম, অর্থাৎ মূর্তিপূজার দিকে ডাকছিল আর বলছিল, এ তো তোমার বাপদাদার দীন। বাগাভীও মুকাতিল থেকে প্রায় একই কথা আনেন: কুরাইশের কাফিররা তাঁকে বাপদাদার দীনে ফিরে আসতে ডেকেছিল। ইবন কাসীর ভাগাভাগি করা ইবাদত নিয়ে আরও বিস্তারিত এক শানে নুযূল উল্লেখ করেন, যা ইবন আবী হাতিম প্রমুখ ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেছেন। তিনি এর কোনো মান উল্লেখ করেননি। তাই এখানে শুধু বর্ণনা হিসেবে তা জানিয়ে রাখা হলো, এ লেখার কোনো কথা এর ওপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "As-Sa'di explains the address O ignorant ones. Such a demand, he says, could only come from ignorance. Had they known that Allah is perfect in every respect and the giver of every blessing, and so alone deserves worship, rather than something deficient in every respect that neither benefits nor harms, they would never have asked it. Verse 65 then answers on a deeper level. It states what every messenger had been told.",
            "bn": "'ওহে অজ্ঞরা' সম্বোধনের ব্যাখ্যা দেন সা'দী। তাঁর কথায়, এমন দাবি অজ্ঞতা ছাড়া আর কোথাও থেকে আসতে পারে না। তারা যদি জানত যে আল্লাহ সব দিক থেকে পূর্ণ, সব নিয়ামতের দাতা, তাই ইবাদতের হকদার কেবল তিনিই, আর যা সব দিক থেকে অপূর্ণ, যা না উপকার করতে পারে না ক্ষতি, তা কোনো ইবাদতের যোগ্য নয়, তাহলে তারা কখনো এ আদেশ দিত না। এরপর ৬৫ নম্বর আয়াত জবাব দেয় আরও গভীর স্তরে। শুধু জানিয়ে দেয়, প্রত্যেক রসূলকে কী বলা হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Message Older Than Makkah",
          "bn": "মক্কার চেয়েও পুরোনো বার্তা"
        },
        "p": [
          {
            "en": "At-Tabari paraphrases the opening: your Lord has revealed to you, O Muhammad, and to the messengers before you. He then notes that the sentence holds a phrase placed later whose meaning belongs earlier. The sense, as he lays it out, is this: it has been revealed to you that if you associate, your deeds will be nullified and you will be among the losers; and to those before you, of the messengers, the like of what was revealed to you. The warning, on this reading, was never addressed to one man alone.",
            "bn": "শুরুর অংশটা তাবারী নিজের ভাষায় বলেন এভাবে: হে মুহাম্মাদ, তোমার রব তোমার কাছে ওহী পাঠিয়েছেন, তোমার আগের রসূলদের কাছেও। তারপর তিনি দেখান, বাক্যের একটি অংশ পরে বসেছে, অথচ অর্থে তার জায়গা আগে। তাঁর বিন্যাসে অর্থ দাঁড়ায়: তোমার কাছে ওহী এসেছে যে তুমি শরীক করলে তোমার আমল বাতিল হবে আর তুমি ক্ষতিগ্রস্তদের একজন হবে। আর তোমার আগের রসূলদের কাছেও ঠিক এমনই ওহী এসেছিল। এই পাঠে সতর্কবার্তাটা কখনোই কেবল একজন মানুষকে বলা হয়নি।"
          },
          {
            "en": "Al-Qurtubi records this arrangement and sets a second reading beside it. On the first, the sentence is reordered: it was revealed to you, if you associate, and it was revealed likewise to those before you. On the second, it keeps its natural order. Muqatil, as al-Qurtubi relays him, says that what was revealed to you and to the prophets before you was tawhid, the word itself being left unsaid; a fresh sentence then begins: if you associate, O Muhammad. Either way, what reached him had reached every prophet before him.",
            "bn": "কুরতুবী এই বিন্যাসের কথা লিখে তার পাশে দ্বিতীয় আরেকটি ব্যাখ্যা রাখেন। প্রথম মতে বাক্যের ক্রম আগে-পিছে হয়েছে: তোমার কাছে ওহী এসেছে যে তুমি শরীক করলে..., আর তোমার পূর্ববর্তীদের কাছেও একই ওহী এসেছিল। দ্বিতীয় মতে বাক্য তার স্বাভাবিক ক্রমেই আছে। কুরতুবীর বর্ণনায় মুকাতিল বলেন, তোমার কাছে আর তোমার আগের নবীদের কাছে যা ওহী করা হয়েছিল তা তাওহীদ। শব্দটা শুধু উহ্য রাখা হয়েছে। এরপর নতুন বাক্য শুরু: হে মুহাম্মাদ, তুমি যদি শরীক কর। যে মতই ধরা হোক, তাঁর কাছে যা পৌঁছেছে, তা তাঁর আগের প্রত্যেক নবীর কাছেও পৌঁছেছিল।"
          },
          {
            "en": "As-Sa'di reads those before you as all of the prophets and draws the conclusion: in the prophethood of every prophet is the teaching that shirk nullifies every deed. He and Ibn Kathir both point to 6:88, where, after a long line of prophets has been named, the Qur'an says: had they associated, all that they used to do would have come to nothing for them. The rule of 39:65 was not invented for a quarrel in Makkah. It is as old as revelation itself.",
            "bn": "সা'দী 'তোমার পূর্ববর্তী' বলতে সব নবীকেই বোঝেন। সেখান থেকে তাঁর সিদ্ধান্ত: প্রত্যেক নবীর নবুওয়তে এই শিক্ষা ছিল যে শিরক সব আমল নষ্ট করে দেয়। তিনি আর ইবন কাসীর দুজনেই ৬:৮৮ আয়াতের দিকে ইঙ্গিত করেন। সেখানে নবীদের দীর্ঘ এক তালিকা দেওয়ার পর কুরআন বলে: তারা যদি শিরক করত, তবে তাদের সব আমল নিষ্ফল হয়ে যেত। তাই ৩৯:৬৫ আয়াতের নিয়ম মক্কার কোনো বিবাদের জন্য নতুন করে বানানো হয়নি। এ নিয়ম ওহীর মতোই পুরোনো।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken to Him, Meant for All",
          "bn": "সম্বোধন তাঁকে, সতর্কতা সবার"
        },
        "p": [
          {
            "en": "The conditional if you associate is addressed to the Prophet ﷺ, the very person whom the previous verse shows refusing the idolaters outright. Al-Baghawi and al-Qurtubi both record that it is a condition which does not occur from him. Al-Baghawi says plainly that this is an address to the Messenger ﷺ while what is meant by it is others. He then gives a second view: it is a lesson in conduct from Allah to His Prophet and a threat to others, because Allah protected him from shirk.",
            "bn": "'যদি তুমি শরীক কর', এই শর্ত বলা হয়েছে নবী ﷺ-কে, অথচ ঠিক আগের আয়াতেই তাঁকে দেখা যায় মুশরিকদের দাবি সরাসরি ফিরিয়ে দিতে। বাগাভী ও কুরতুবী দুজনেই লিখেছেন, এ এমন এক শর্ত, যা তাঁর দিক থেকে ঘটে না। বাগাভী স্পষ্ট বলেন: সম্বোধন রসূল ﷺ-কে, কিন্তু উদ্দেশ্য অন্যরা। তারপর তিনি আরেকটি মত আনেন: এ হলো আল্লাহর পক্ষ থেকে তাঁর নবীর জন্য আদবের শিক্ষা আর অন্যদের জন্য হুমকি। কারণ আল্লাহ তাঁকে শিরক থেকে রক্ষা করেছেন।"
          },
          {
            "en": "Al-Qurtubi sets out the readings side by side. Muqatil takes if you associate, O Muhammad, as an address to the Prophet ﷺ in particular. Another view, introduced with it is said, holds that the address is to him while his community is meant, since Allah knew that he would not associate and that association would not occur from him. Ibn Kathir, on the very next verse, makes the same widening explicit: worship Allah alone with sincerity, you and those with you, you and those who follow you and believe you.",
            "bn": "কুরতুবী মতগুলো পাশাপাশি সাজিয়ে দেন। মুকাতিলের মতে 'হে মুহাম্মাদ, তুমি যদি শরীক কর' কথাটা বিশেষভাবে নবী ﷺ-কেই বলা। 'বলা হয়' দিয়ে শুরু করা আরেক মতে সম্বোধন তাঁকে, কিন্তু উদ্দেশ্য তাঁর উম্মত। কারণ আল্লাহ জানতেন, তিনি শিরক করবেন না, তাঁর দিক থেকে শিরক ঘটবেই না। ঠিক পরের আয়াতে ইবন কাসীর এই বিস্তারটা খোলাখুলি বলেন: ইবাদত খাঁটিভাবে কেবল আল্লাহর জন্য কর, তুমি আর তোমার সঙ্গীরা, তুমি আর যারা তোমার অনুসরণ করে ও তোমাকে সত্য বলে মানে।"
          },
          {
            "en": "Why lay such a warning before someone who would never need it? The verses around it suggest an answer. In 39:64 he has just refused to worship anything but Allah; in 39:66 he is told to worship Allah and be grateful. Between them stands the law that made the refusal necessary, stated at the highest possible address. When the condition is spoken even to the messenger who refused, no reader beneath him can treat the law as written for somebody else.",
            "bn": "যাঁর কখনো এ সতর্কতার দরকার নেই, তাঁর সামনে কেন তা রাখা হলো? আশপাশের আয়াতগুলোই একটা উত্তরের দিকে ইশারা করে। ৩৯:৬৪ আয়াতে তিনি সবে আল্লাহ ছাড়া আর কারও ইবাদত করতে অস্বীকার করেছেন। ৩৯:৬৬ আয়াতে তাঁকে বলা হচ্ছে, আল্লাহরই ইবাদত কর আর শোকরগুজার হও। এ দুয়ের মাঝখানে সেই বিধান, যার কারণে অস্বীকারটা জরুরি ছিল। আর সেটা বলা হয়েছে সর্বোচ্চ ঠিকানায়। যে রসূল নিজেই দাবিটা ফিরিয়ে দিয়েছেন, তাঁকেও যখন শর্তটা শোনানো হয়, তখন তাঁর চেয়ে নিচের কোনো পাঠক আর ভাবতে পারে না যে বিধানটা অন্য কারও জন্য লেখা।"
          }
        ]
      },
      {
        "h": {
          "en": "Deeds Emptied From Within",
          "bn": "ভেতর থেকে শূন্য আমল"
        },
        "p": [
          {
            "en": "La-yahbatanna 'amaluk: your deeds will surely come to nothing. Both verbs that answer the condition carry the emphatic nun, la-yahbatanna and la-takunanna, so the consequence is stated as certain. Al-Qurtubi defines ihbat as annulment and ruin. At-Tabari gives it a practical edge: the work would be voided, it would earn no reward, and it would meet no recompense except the recompense of whoever associates partners with Allah. Al-Muyassar supplies the reason: no righteous deed is accepted alongside shirk.",
            "bn": "লা-ইয়াহবাতান্না 'আমালুক: তোমার আমল অবশ্যই নিষ্ফল হয়ে যাবে। শর্তের জবাবে আসা দুটি ক্রিয়া, লা-ইয়াহবাতান্না আর লা-তাকূনান্না, দুটোতেই জোর দেওয়ার নূন। ফলে পরিণতিটা বলা হয়েছে নিশ্চিত কথা হিসেবে। কুরতুবী ইহবাতের অর্থ করেন বাতিল করা ও নষ্ট করা। তাবারী একে আরও হাতে-কলমে বোঝান: আমল বাতিল হবে, তার বিনিময়ে কোনো সওয়াব মিলবে না, আর শরীককারীর প্রাপ্য প্রতিফল ছাড়া অন্য কোনো প্রতিদানও জুটবে না। মুয়াসসার কারণটা বলে দেয়: শিরকের সঙ্গে কোনো নেক আমল কবুল হয় না।"
          },
          {
            "en": "As-Sa'di looks closely at the word 'amaluk. It is a singular noun joined to you, he says, and so it takes in every deed; shirk nullifies deeds and corrupts a person's states. Al-Baghawi adds a precision of time: the deeds meant are those done before the shirk. The warning therefore looks backwards as well as forwards. It does not only say that later acts would be refused. It says that a whole record already built would be emptied.",
            "bn": "সা'দী 'আমালুক' শব্দটার দিকে মনোযোগ দেন। তাঁর কথায়, এটি একবচন বিশেষ্য, 'তোমার' শব্দের সঙ্গে যুক্ত, তাই সব আমলকেই শামিল করে। শিরক আমল নষ্ট করে, মানুষের অবস্থাকেও বিগড়ে দেয়। বাগাভী সময়ের দিকটা স্পষ্ট করেন: এখানে উদ্দেশ্য সেইসব আমল, যা শিরকের আগে করা হয়েছিল। তাই সতর্কবার্তা শুধু সামনের দিকে নয়, পেছনের দিকেও তাকায়। পরের আমল প্রত্যাখ্যাত হবে, শুধু এটুকু বলা হচ্ছে না। আগে গড়া পুরো আমলনামাই খালি হয়ে যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "If One Returns Before Death",
          "bn": "মৃত্যুর আগে যদি কেউ ফেরে"
        },
        "p": [
          {
            "en": "Al-Qurtubi relays from al-Qushayri a question the verse raises. Whoever leaves Islam, al-Qushayri says, gains nothing from his earlier acts of obedience; but apostasy annuls deeds only on condition of dying in disbelief. His proof is 2:217: whoever of you turns back from his religion and dies while a disbeliever, those are the ones whose deeds have come to nothing. The unrestricted wording in this verse, he argues, is to be read in the light of the restricted wording in that one.",
            "bn": "কুরতুবী কুশাইরী থেকে এমন একটি প্রশ্ন আনেন, যা আয়াতটি পড়লেই মনে জাগে। কুশাইরীর কথা: যে ইসলাম ছেড়ে যায়, তার আগের ইবাদত-আনুগত্য তার কোনো কাজে আসে না। তবে মুরতাদ হওয়ার কারণে আমল বাতিল হওয়ার শর্ত হলো কুফরের ওপর মৃত্যু। তাঁর দলীল ২:২১৭ আয়াত: তোমাদের মধ্যে যে নিজের দীন থেকে ফিরে যায় এবং কাফির অবস্থায় মারা যায়, তাদেরই আমল নিষ্ফল হয়ে গেছে। তাঁর যুক্তি, এ আয়াতের শর্তহীন কথাকে ওই আয়াতের শর্তযুক্ত কথার আলোয় বুঝতে হবে।"
          },
          {
            "en": "From this al-Qushayri draws a ruling: whoever performed the hajj, then left Islam, then returned, need not repeat the hajj. Al-Qurtubi comments that this is the position of ash-Shafi'i, while according to Malik the hajj must be repeated. The two imams differ, and the difference is reported here as it stands. Both speak of a person who came back to Islam; they part only over how much of his past that return restores.",
            "bn": "এখান থেকে কুশাইরী একটি মাসআলা বের করেন: কেউ হজ্জ করার পর ইসলাম ছেড়ে গিয়ে আবার ফিরে এলে তাকে নতুন করে হজ্জ করতে হবে না। কুরতুবী মন্তব্য করেন, এটি ইমাম শাফিঈর মাযহাব। আর ইমাম মালিকের মতে হজ্জ আবার করতে হবে। দুই ইমামের মধ্যে মতভেদ আছে, আর এখানে তা যেমন আছে তেমনই রাখা হলো। দুজনেই কথা বলছেন এমন মানুষ নিয়ে, যে ইসলামে ফিরে এসেছে। তাঁদের মতভেদ শুধু এটুকু: সেই ফেরা তার অতীতের কতটুকু ফিরিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Losing Faith and Hereafter Together",
          "bn": "দীন ও আখিরাত একসঙ্গে হারানো"
        },
        "p": [
          {
            "en": "Wa la-takunanna min al-khasirin: and you will surely be among the losers. At-Tabari explains the losers as the ruined: among those who perish through associating partners with Allah. Al-Muyassar and as-Sa'di both name what is lost, your religion and your hereafter, and as-Sa'di adds that through shirk deeds are nullified and punishment and exemplary penalty become deserved.",
            "bn": "ওয়া লা-তাকূনান্না মিনাল খাসিরীন: আর তুমি অবশ্যই ক্ষতিগ্রস্তদের অন্তর্ভুক্ত হবে। তাবারীর ব্যাখ্যায় ক্ষতিগ্রস্ত মানে ধ্বংসপ্রাপ্ত, অর্থাৎ আল্লাহর সঙ্গে শরীক করার কারণে যারা ধ্বংস হয়। মুয়াসসার আর সা'দী দুজনেই বলে দেন কী হারায়: দীন আর আখিরাত। সা'দী আরও বলেন, শিরকের কারণে আমল নষ্ট হয়, আর শাস্তি ও দৃষ্টান্তমূলক সাজা প্রাপ্য হয়ে যায়।"
          },
          {
            "en": "The word echoes two verses back. In 39:63, after the keys of the heavens and the earth are said to belong to Him, those who disbelieve in Allah's signs are called hum al-khasirun, they are the losers. The same root now closes 39:65. The One who holds every key has no partner to share them with, and the person who sets up a partner has turned towards a door that no key opens.",
            "bn": "শব্দটা দুই আয়াত আগে একবার শোনা গেছে। ৩৯:৬৩ আয়াতে আসমান ও যমীনের চাবি তাঁরই, এ কথা বলার পর আল্লাহর আয়াত অস্বীকারকারীদের বলা হয়েছে, তারাই ক্ষতিগ্রস্ত। একই ধাতু এবার ৩৯:৬৫ আয়াতের শেষে। যাঁর হাতে সব চাবি, তাঁর এমন কোনো শরীক নেই যার সঙ্গে চাবি ভাগ হবে। আর যে শরীক দাঁড় করায়, সে এমন দরজার দিকে মুখ ফেরায়, যা কোনো চাবিতেই খোলে না।"
          },
          {
            "en": "One thing must be said plainly. The verse states a law about a deed and its outcome, and it describes what the text describes. It licenses nothing against any living person or community. It gives no one the right to declare a neighbour's prayers void, to decide how anyone will end, or to treat people as already lost. How any person will end is hidden from every onlooker. The verse is a mirror held up to the one reading it.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। আয়াতটি একটি আমল আর তার পরিণতি সম্পর্কে বিধান জানায়, আর পাঠ যা বর্ণনা করে, সে শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে সে কোনো কিছুর অনুমতি দেয় না। প্রতিবেশীর নামায বাতিল ঘোষণা করার, কারও শেষ পরিণতি ঠিক করে দেওয়ার, কিংবা কাউকে আগেভাগেই হারিয়ে যাওয়া মানুষ ধরে নেওয়ার অধিকার এ আয়াত কাউকে দেয় না। কে কোন অবস্থায় শেষ করবে, তা বাইরে থেকে কেউ দেখতে পায় না। আয়াতটি আয়না, যে পড়ছে তার নিজের দিকে ধরা।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Narrations on the Theme",
          "bn": "একই বিষয়ের দুটি হাদীস"
        },
        "p": [
          {
            "en": "None of the tafsir texts fetched for this verse attaches a sound hadith to it. Two authentic narrations speak to its theme and are given here as general teaching, not tied to this verse. In Sahih al-Bukhari (4477), Abdullah reports: I asked the Prophet ﷺ which sin is greatest in the sight of Allah. He said: that you set up a rival to Allah while He created you. I said: that is indeed great. Then which? He said: that you kill your child, fearing he will eat with you. Then which? He said: that you commit adultery with your neighbour's wife.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি। দুটি সহীহ হাদীস এর বিষয়বস্তুর সঙ্গে মেলে। সেগুলো এখানে সাধারণ শিক্ষা হিসেবে আনা হলো, এ আয়াতের সঙ্গে সরাসরি যুক্ত হিসেবে নয়। সহীহ বুখারীতে (৪৪৭৭) আবদুল্লাহ বলেন: আমি নবী ﷺ-কে জিজ্ঞেস করলাম, আল্লাহর কাছে কোন গুনাহ সবচেয়ে বড়? তিনি বললেন: আল্লাহর সমকক্ষ দাঁড় করানো, অথচ তিনিই তোমাকে সৃষ্টি করেছেন। আমি বললাম: এ তো সত্যিই বড়। তারপর কোনটি? তিনি বললেন: তোমার সঙ্গে খাবে এই ভয়ে নিজের সন্তানকে হত্যা করা। তারপর কোনটি? তিনি বললেন: প্রতিবেশীর স্ত্রীর সঙ্গে ব্যভিচার করা।"
          },
          {
            "en": "In Sahih Muslim (2985), Abu Hurayrah (RA) reports that the Messenger of Allah ﷺ said: Allah, Blessed and Exalted, said: I am, of all partners, the most free of need of partnership. Whoever does a deed in which he associates another with Me, I leave him and his partnership. Muslim gives no further grading beyond placing it in his Sahih. This narration speaks of a single deed shared with another; the verse speaks of association itself. Both make one point: what is given to Allah must be given to Him alone.",
            "bn": "সহীহ মুসলিমে (২৯৮৫) আবু হুরায়রা (রাঃ) বর্ণনা করেন, আল্লাহর রসূল ﷺ বলেছেন: আল্লাহ তাবারাকা ওয়া তাআলা বলেন, শরীকদের মধ্যে আমিই শরীকানা থেকে সবচেয়ে বেশি অমুখাপেক্ষী। কেউ যদি এমন আমল করে, যাতে সে আমার সঙ্গে অন্য কাউকে শরীক করে, আমি তাকে ও তার শিরককে ছেড়ে দিই। ইমাম মুসলিম একে নিজের সহীহ গ্রন্থে রাখা ছাড়া আলাদা কোনো মান উল্লেখ করেননি। এ হাদীস বলছে এমন এক আমলের কথা, যাতে অন্যকে ভাগ দেওয়া হয়েছে। আয়াত বলছে খোদ শিরকের কথা। দুটোর কথা একটাই: আল্লাহকে যা দেওয়া হয়, তা দিতে হবে কেবল তাঁকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Worship Him, Then Give Thanks",
          "bn": "তাঁরই ইবাদত, তাঁরই শোকর"
        },
        "p": [
          {
            "en": "Verse 66 turns the warning into a command: bal Allaha fa'bud wa kun min ash-shakirin, rather, worship Allah and be among the grateful. Al-Qurtubi relays from Ibn Abbas (RA) that worship here means: single Him out. At-Tabari reads the verse as: do not worship what the idolaters of your people ask you to worship; worship Allah, apart from every god, idol and rival besides Him.",
            "bn": "৬৬ নম্বর আয়াত সতর্কবার্তাকে আদেশে রূপ দেয়: বালিল্লাহা ফা'বুদ ওয়া কুম মিনাশ শাকিরীন, বরং আল্লাহরই ইবাদত কর আর শোকরগুজারদের একজন হও। কুরতুবী ইবন আব্বাস (রাঃ) থেকে আনেন, এখানে ইবাদতের মানে তাঁকে একক বলে মানা। তাবারী আয়াতটা পড়েন এভাবে: তোমার কওমের মুশরিকরা যার ইবাদত করতে বলছে, তার ইবাদত কোরো না। ইবাদত কর আল্লাহর, তিনি ছাড়া আর যত উপাস্য, মূর্তি আর সমকক্ষ আছে, সবাইকে বাদ দিয়ে।"
          },
          {
            "en": "Gratitude is the second half. At-Tabari names its object: thanks to Allah for His favour in guiding to His worship and freeing from the worship of idols. As-Sa'di widens it. Allah is thanked for worldly favours such as health and provision, he says, and equally for favours of religion, such as being enabled to sincerity and piety, which are the favours in truth. Seeing that these come from Allah, he adds, keeps a worker safe from the blight of self-admiration that strikes many who do good.",
            "bn": "আয়াতের দ্বিতীয় অর্ধেক শোকর। তাবারী বলে দেন কিসের শোকর: আল্লাহ তাঁর ইবাদতের পথ দেখিয়েছেন আর মূর্তিপূজা থেকে মুক্ত রেখেছেন, এই নিয়ামতের। সা'দী কথাটাকে আরও প্রসারিত করেন। তাঁর মতে, সুস্থ শরীর আর রিযিকের মতো দুনিয়ার নিয়ামতের জন্য যেমন আল্লাহর শোকর করা হয়, তেমনি দীনের নিয়ামতের জন্যও শোকর করতে হয়, যেমন ইখলাস আর তাকওয়ার তাওফীক। আসল নিয়ামত তো এগুলোই। তিনি আরও বলেন, এসব যে আল্লাহর দান, এ উপলব্ধি আমলকারীকে আত্মমুগ্ধতার সেই রোগ থেকে বাঁচায়, যা অনেক নেককারকেই পেয়ে বসে।"
          },
          {
            "en": "Read together, the three verses make one movement: a refusal, its ground, and its remedy. The deed that survives is the deed whose foundation is Allah alone, and even that foundation is His gift. The warning of 39:65 is meant to be taken seriously, but its answer is not anxiety. It is worship with a single address, and gratitude that the address was ever made known. A reader who checks his deeds for sincerity, and then thanks Allah for whatever sincerity he finds, has heard both the warning and the command.",
            "bn": "তিনটি আয়াত একসঙ্গে পড়লে একটা ধারা চোখে পড়ে: প্রথমে অস্বীকার, তারপর তার ভিত্তি, তারপর প্রতিকার। যে আমল টিকে থাকে, তার ভিত কেবল আল্লাহ, আর সেই ভিতটাও তাঁরই দান। ৩৯:৬৫ আয়াতের সতর্কবার্তা গুরুত্ব দিয়েই নিতে হবে, তবে তার জবাব দুশ্চিন্তা নয়। জবাব হলো এমন ইবাদত, যার ঠিকানা একটাই, আর সেই ঠিকানা চিনিয়ে দেওয়ার জন্য শোকর। যে পাঠক নিজের আমলে ইখলাস খোঁজেন, আর যতটুকু পান তার জন্য আল্লাহর শোকর করেন, তিনি সতর্কবার্তা আর আদেশ, দুটোই শুনেছেন।"
          }
        ]
      }
    ]
  },
  "39:67": {
    "sections": [
      {
        "h": {
          "en": "Weighed Below His Worth",
          "bn": "যতটুকু কদর প্রাপ্য, ততটুকু নয়"
        },
        "p": [
          {
            "en": "Wa-ma qadaru-llaha haqqa qadrihi: and they did not measure Allah with His true measure. The verse closes an exchange. In 39:64 the Prophet ﷺ is told to ask whether they are ordering him to worship other than Allah; 39:65 says the warning against shirk was revealed to him and to those before him; 39:66 answers: rather, worship Allah and be among the grateful. At-Tabari names who is meant: these mushrikun who were calling him to worship idols. They did not magnify Allah, he says, as His greatness deserves.",
            "bn": "ওয়া মা কাদারুল্লাহা হাক্কা কাদরিহি: তারা আল্লাহর যথাযোগ্য কদর করেনি। আয়াতটি একটা কথোপকথনের শেষ কথা। ৩৯:৬৪ আয়াতে নবী ﷺ-কে বলতে বলা হয়েছে, তোমরা কি আমাকে আল্লাহ ছাড়া অন্য কারও ইবাদত করতে বলছ? ৩৯:৬৫ জানায়, শিরকের এই সতর্কবাণী তাঁর কাছে এবং তাঁর আগের সবার কাছে ওহি হয়ে এসেছিল। ৩৯:৬৬ জবাব দেয়: বরং আল্লাহরই ইবাদত কর, আর শোকরগুজারদের দলে থাকো। তাবারী বলেন, এখানে কথা সেই মুশরিকদের নিয়ে, যারা তাঁকে মূর্তিপূজার দিকে ডাকছিল। আল্লাহর মহত্ত্ব যতটা সম্মান দাবি করে, তারা তাঁকে ততটা সম্মান দেয়নি।"
          },
          {
            "en": "Qadr is the measure or worth of a thing. Al-Qurtubi quotes the grammarian al-Mubarrad for the same gloss, they did not magnify Him as His greatness deserves, and ties it to ordinary speech: one says of a man that he is 'azim al-qadr, of great standing. He then quotes an-Nahhas for where the failure lay: they did not magnify Him when they worshipped others with Him, though He is the Creator of all things and their Owner.",
            "bn": "কদর মানে কোনো কিছুর মাপ, তার মূল্য। কুরতুবী ব্যাকরণবিদ মুবাররাদের উদ্ধৃতি দেন, যার ব্যাখ্যাও একই: তাঁর মহত্ত্ব অনুযায়ী তারা তাঁকে বড় করে দেখেনি। সঙ্গে তিনি মিলিয়ে দেন রোজকার ভাষার সঙ্গে। আরবরা কোনো মর্যাদাবান লোককে বলে 'আযীমুল কদর'। এরপর তিনি নাহহাসের কথা আনেন, ঘাটতিটা কোথায় ছিল তা বোঝাতে। তারা তাঁর সঙ্গে অন্যদের ইবাদত করেছে, অথচ তিনিই সব কিছুর স্রষ্টা আর মালিক।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Shortfall Lay",
          "bn": "ঘাটতিটা কোথায় ছিল"
        },
        "p": [
          {
            "en": "The early authorities each point to a different part of the failure, and Ibn Kathir gathers them. As-Suddi: they did not venerate Him as He deserves. Muhammad ibn Ka'b: had they measured Him rightly, they would not have denied Him. And Ibn 'Abbas, in the report of 'Ali ibn Abi Talhah, which at-Tabari also carries: these are the disbelievers who did not believe in Allah's power over them. Whoever believes that Allah has power over all things has measured Allah with His true measure, and whoever does not believe it has not.",
            "bn": "প্রাথমিক যুগের আলেমরা ঘাটতির ভিন্ন ভিন্ন দিক দেখিয়েছেন, আর ইবন কাসীর সেগুলো এক জায়গায় জড়ো করেছেন। সুদ্দী বলেন, তাঁর প্রাপ্য সম্মান তারা তাঁকে দেয়নি। মুহাম্মাদ ইবন কা'ব বলেন, তাঁর যথাযোগ্য কদর করলে তারা তাঁকে অস্বীকার করত না। আর ইবন আব্বাস (রাঃ), আলী ইবন আবী তালহার বর্ণনায়, যা তাবারীও এনেছেন, বলেন: এরা সেই কাফির, যারা নিজেদের উপর আল্লাহর ক্ষমতায় বিশ্বাস করেনি। যে বিশ্বাস করে আল্লাহ সব কিছুর উপর ক্ষমতাবান, সে আল্লাহর যথাযোগ্য কদর করেছে। আর যে এ বিশ্বাস রাখে না, সে করেনি।"
          },
          {
            "en": "As-Sa'di describes the shortfall from the other side. They did the very opposite of magnifying Him, by associating with Him one who is deficient in his qualities and his acts, who has no benefit or harm to give, no giving and no withholding, and owns nothing of the matter. They made this deficient creature equal to the Creator, the great Lord. Al-Muyassar says the same in fewer words: they equated the created thing, for all its helplessness, with the great Creator. As-Sa'di's verdict follows: whoever sets another level with Him has not magnified Him as He deserves, and none does greater wrong.",
            "bn": "সা'দী ঘাটতিটা দেখান উল্টো দিক থেকে। তাঁকে বড় করে দেখার বদলে তারা করেছে ঠিক তার বিপরীত। তাঁর সঙ্গে শরীক করেছে এমন কাউকে, যার গুণ অসম্পূর্ণ, কাজও অসম্পূর্ণ। উপকার বা ক্ষতি করার ক্ষমতা তার নেই, দেওয়া বা আটকে রাখার সাধ্যও নেই, কোনো ব্যাপারে কিছুরই মালিক সে নয়। এই অক্ষম সৃষ্টিকে তারা বসিয়েছে মহান রব, স্রষ্টার সমান করে। মুয়াসসার অল্প কথায় একই কথা বলে: অসহায় সৃষ্টিকে তারা মহান স্রষ্টার সমান বানিয়েছে। সা'দীর রায় এরপর: যে অন্য কাউকে তাঁর সমান করে, সে তাঁর যথাযোগ্য সম্মান দেয়নি, আর তার চেয়ে বড় জালিম কেউ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Earth and Heavens on That Day",
          "bn": "সেদিনের পৃথিবী ও আকাশ"
        },
        "p": [
          {
            "en": "Wal-ardu jami'an qabdatuhu yawma-l-qiyamah, was-samawatu matwiyyatun bi-yaminih: and the whole earth is His grip on the Day of Resurrection, and the heavens are folded in His right hand. At-Tabari reads it as two statements. The statement about the earth ends at yawm al-qiyamah, with the earth as subject of qabdatuhu; then a new statement begins about the heavens, subject of matwiyyat. Al-Qurtubi adds that the earth here means the seven earths, and gives two witnesses: the word jami'an, all of it, and the setting, which magnifies and so calls for the fullest sense.",
            "bn": "ওয়াল আরদু জামী'আন কাবদাতুহু ইয়াওমাল কিয়ামাহ, ওয়াস সামাওয়াতু মাতউইয়্যাতুম বিইয়ামীনিহ: কিয়ামতের দিন গোটা পৃথিবী তাঁর মুঠোয়, আর আকাশমণ্ডলী ভাঁজ করা তাঁর ডান হাতে। তাবারী এখানে দুটি আলাদা বাক্য দেখেন। পৃথিবী সম্পর্কে কথা শেষ হয় 'ইয়াওমাল কিয়ামাহ'-তে, যেখানে পৃথিবী উদ্দেশ্য আর 'কাবদাতুহু' তার বিধেয়। এরপর আকাশ নিয়ে নতুন বাক্য শুরু, যার বিধেয় 'মাতউইয়্যাত'। কুরতুবী যোগ করেন, এখানে পৃথিবী মানে সাতটি জমিন। তার পক্ষে দুটি সাক্ষ্য দেন। একটি 'জামী'আন' শব্দ, মানে সবটুকু। অন্যটি প্রসঙ্গ, যেখানে মহিমা বর্ণনা চলছে, তাই পূর্ণতম অর্থটাই কাম্য।"
          },
          {
            "en": "As-Sa'di draws out the scale. Of His dazzling greatness and overwhelming power, he says, is that on the Day of Resurrection the whole earth is a single grip for the Most Merciful, and that the heavens, for all their breadth and size, are folded in His right hand. At-Tabari records two early comparisons. From al-Hasan: as if it were a walnut, with everything in it. From Ibn 'Abbas: the seven heavens and the seven earths in the hand of Allah are no more than a mustard seed in the hand of one of you. Both are the reporters' words, given as at-Tabari gives them.",
            "bn": "মাপটা কত বিশাল, সা'দী তা খুলে বলেন। তাঁর চোখধাঁধানো মহত্ত্ব আর অপ্রতিরোধ্য ক্ষমতার নিদর্শন হলো, কিয়ামতের দিন গোটা পৃথিবী রহমানের একমুঠো। আর আকাশমণ্ডলী, যত বিস্তৃত আর যত বিশালই হোক, ভাঁজ করা থাকবে তাঁর ডান হাতে। তাবারী প্রাথমিক যুগের দুটি তুলনা এনেছেন। হাসান বলেন: যেন তা একটা আখরোট, ভেতরে যা আছে সব সমেত। ইবন আব্বাস (রাঃ) বলেন: সাতটি আসমান আর সাতটি জমিন আল্লাহর হাতে তোমাদের কারও হাতে একটা সরিষার দানার চেয়ে বেশি কিছু নয়। দুটোই বর্ণনাকারীদের নিজের কথা, তাবারী যেভাবে এনেছেন সেভাবেই এখানে রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Grip Is Read",
          "bn": "মুঠো ও ডান হাতের পাঠ"
        },
        "p": [
          {
            "en": "On qabdatuhu and bi-yaminih the commentators part ways; this article keeps the difference and takes no side. Ibn Kathir says many hadiths relate to this verse, and that the way with them and their like is the way of the salaf: to pass them on as they came, without takyif, asking how, and without tahrif, altering them. Al-Muyassar is more explicit. The verse, it says, is evidence for affirming the grip, the right hand and the folding for Allah, as befits His majesty and greatness, without takyif and without tashbih, likening Him to anything.",
            "bn": "'কাবদাতুহু' আর 'বিইয়ামীনিহ', এই দুটি শব্দে এসে তাফসীরকারদের পথ আলাদা হয়ে যায়। এ লেখা মতপার্থক্যটা যেমন আছে তেমনই রাখছে, কোনো পক্ষ নিচ্ছে না। ইবন কাসীর বলেন, এ আয়াত নিয়ে অনেক হাদিস এসেছে। এগুলো আর এ ধরনের বর্ণনার ক্ষেত্রে পথ হলো সালাফের পথ: যেভাবে এসেছে সেভাবেই মেনে নেওয়া, তাকয়ীফ ছাড়া, অর্থাৎ 'কেমন' প্রশ্ন না তুলে, আর তাহরীফ ছাড়া, অর্থাৎ অর্থ না বদলে। মুয়াসসার আরও স্পষ্ট। তার ভাষায়, এ আয়াত আল্লাহর জন্য মুঠো, ডান হাত আর ভাঁজ করা সাব্যস্ত করার দলিল, তাঁর মহিমা ও মহত্ত্বের উপযোগী রূপে। এতে নেই তাকয়ীফ, নেই তাশবীহ, মানে কোনো কিছুর সঙ্গে তাঁর তুলনা।"
          },
          {
            "en": "At-Tabari records a different reading and rejects it. A Basran scholar of Arabic had said the words mean in His power. He compared ma malakat aymanukum, what your right hands possess, where possession does not belong to the right hand rather than the rest of the body; and he compared qabdatuhu to saying to a man, this is in your hand and in your grip. At-Tabari's answer is one sentence: the reports he has cited from the Messenger ﷺ, from his Companions and from others testify that this view is false.",
            "bn": "তাবারী ভিন্ন একটি পাঠ উল্লেখ করে তা খণ্ডন করেন। বসরার এক আরবি ভাষাবিদ বলেছিলেন, শব্দগুলোর অর্থ 'তাঁর ক্ষমতার অধীনে'। তুলনা টেনেছিলেন 'মা মালাকাত আইমানুকুম' কথাটির সঙ্গে, যার অর্থ তোমাদের ডান হাত যার মালিক। সেখানে মালিকানা শুধু ডান হাতের নয়, পুরো মানুষের। আর 'কাবদাতুহু'-কে তুলনা করেছিলেন কাউকে এ কথা বলার সঙ্গে: এটা তোমার হাতে, তোমার মুঠোয়। তাবারীর জবাব এক বাক্যের। রাসূল ﷺ, তাঁর সাহাবি ও অন্যদের কাছ থেকে তিনি যেসব বর্ণনা এনেছেন, সেগুলোই সাক্ষ্য দেয় যে এ মত ভুল।"
          },
          {
            "en": "Al-Qurtubi takes the line at-Tabari rejected. The grip, he says, is an expression of Allah's power and His encompassing of all He created, as people say a thing is in someone's grip, meaning in his possession and power. Grip and folding can also mean bringing a thing to an end, so that the earth would be gone and passing away. Yamin in Arabic can mean power and possession; he cites la-akhadhna minhu bil-yamin (69:45), by strength, and al-Farra' and al-Mubarrad. The passage he quotes from an-Nahhas reads the closing tasbih as Allah declaring Himself free of this being by a bodily limb.",
            "bn": "তাবারী যে পথ নাকচ করেছেন, কুরতুবী সেটাই ধরেন। তাঁর মতে মুঠো কথাটা আল্লাহর ক্ষমতা আর সমস্ত সৃষ্টিকে তাঁর বেষ্টন করে রাখার প্রকাশ। মানুষও বলে, অমুক জিনিস তার মুঠোয়, মানে তার মালিকানা আর ক্ষমতার অধীনে। তিনি আরও বলেন, মুঠোয় নেওয়া আর ভাঁজ করার আরেক অর্থ হতে পারে কোনো কিছুকে শেষ করে দেওয়া, অর্থাৎ পৃথিবী সেদিন বিলীন হয়ে যাবে। আরবিতে ইয়ামীন মানে হতে পারে ক্ষমতা ও মালিকানা। এর দলিল হিসেবে আনেন 'লাআখাযনা মিনহু বিলইয়ামীন' (৬৯:৪৫), অর্থাৎ শক্তি দিয়ে, আর ফাররা ও মুবাররাদের কথা। নাহহাস থেকে তিনি যে অংশ উদ্ধৃত করেন, সেখানে আয়াতের শেষের তাসবীহ পড়া হয়েছে এভাবে: আল্লাহ ঘোষণা করছেন, এটা কোনো অঙ্গপ্রত্যঙ্গের মাধ্যমে হওয়া থেকে তিনি পবিত্র।"
          },
          {
            "en": "Ma'arif al-Qur'an sets the two views side by side. In the view of the early forbears, it says, the words hold in their real sense, but the subject belongs to the mutashabihat, whose reality no one knows except Allah, so one believes that whatever Allah means by them is true. Later scholars took the verse as metaphor, an allusion to full possession and control. Ma'arif reads the verse's closing words as a hint not to take these words on the analogy of one's own limbs.",
            "bn": "মাআরিফুল কুরআন দুটি মত পাশাপাশি রাখে। তার বর্ণনায়, প্রাথমিক যুগের পূর্বসূরিদের মতে শব্দগুলো তাদের প্রকৃত অর্থেই আছে। তবে বিষয়টি মুতাশাবিহাতের অন্তর্ভুক্ত, যার প্রকৃত রূপ আল্লাহ ছাড়া কেউ জানে না। তাই করণীয় হলো এটুকু বিশ্বাস রাখা যে, এর দ্বারা আল্লাহ যা বুঝিয়েছেন তা-ই সত্য। পরবর্তী আলেমরা আয়াতটিকে রূপক ধরেছেন, পূর্ণ মালিকানা ও নিয়ন্ত্রণের ইঙ্গিত হিসেবে। মাআরিফ আয়াতের শেষ কথাগুলোকে দেখে একটা ইঙ্গিত হিসেবে: এসব শব্দকে নিজের অঙ্গপ্রত্যঙ্গের সঙ্গে তুলনা করে বোঝা যাবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Rabbi and the Laugh",
          "bn": "এক ইহুদি আলেম ও নবীজির হাসি"
        },
        "p": [
          {
            "en": "Al-Bukhari records a narration under the heading of this verse, and Ibn Kathir and al-Baghawi both carry it with his chain, from 'Abdullah ibn Mas'ud (RA). It is in Sahih al-Bukhari (4811); al-Bukhari gives it no grading beyond placing it in his Sahih. Ibn Kathir notes that Ahmad, Muslim, at-Tirmidhi and an-Nasa'i record it by other routes. It is given here whole, in al-Bukhari's wording alone, translated from the Arabic.",
            "bn": "বুখারী এ আয়াতের শিরোনামের অধীনে একটি বর্ণনা এনেছেন। ইবন কাসীর ও বাগাভী দুজনেই তা বুখারীর সনদসহ উদ্ধৃত করেছেন। বর্ণনাকারী আব্দুল্লাহ ইবন মাসউদ (রাঃ)। হাদিসটি সহীহ বুখারীতে আছে (৪৮১১)। নিজের সহীহ গ্রন্থে রাখা ছাড়া বুখারী এর আলাদা কোনো মান উল্লেখ করেননি। ইবন কাসীর জানান, আহমাদ, মুসলিম, তিরমিযী ও নাসায়ী ভিন্ন সূত্রে এটি বর্ণনা করেছেন। এখানে শুধু বুখারীর শব্দে পুরো বর্ণনাটা আরবি থেকে অনুবাদ করে দেওয়া হলো।"
          },
          {
            "en": "'A rabbi from among the rabbis came to the Messenger of Allah ﷺ and said: O Muhammad, we find that Allah places the heavens on a finger, the earths on a finger, the trees on a finger, the water and the soil on a finger, and the rest of creation on a finger, and then He says: I am the King. The Prophet ﷺ laughed until his back teeth showed, in confirmation of what the rabbi said. Then the Messenger of Allah ﷺ recited: wa-ma qadaru-llaha haqqa qadrihi wal-ardu jami'an qabdatuhu yawma-l-qiyamati was-samawatu matwiyyatun bi-yaminihi subhanahu wa-ta'ala 'amma yushrikun.'",
            "bn": "'ইহুদি আলেমদের একজন রাসূলুল্লাহ ﷺ-এর কাছে এসে বলল: হে মুহাম্মাদ, আমরা পাই যে আল্লাহ আকাশমণ্ডলী রাখবেন এক আঙুলে, জমিনগুলো এক আঙুলে, গাছপালা এক আঙুলে, পানি আর মাটি এক আঙুলে, আর বাকি সব সৃষ্টি এক আঙুলে। তারপর তিনি বলবেন: আমিই বাদশাহ। তখন নবী ﷺ হাসলেন, এমনভাবে যে তাঁর মাড়ির দাঁত দেখা গেল। এ হাসি ছিল ইহুদি আলেমের কথার সত্যায়ন। তারপর রাসূলুল্লাহ ﷺ তিলাওয়াত করলেন: ওয়া মা কাদারুল্লাহা হাক্কা কাদরিহি ওয়াল আরদু জামী'আন কাবদাতুহু ইয়াওমাল কিয়ামাতি ওয়াস সামাওয়াতু মাতউইয়্যাতুম বিইয়ামীনিহি সুবহানাহু ওয়া তা'আলা আম্মা ইউশরিকূন।'"
          },
          {
            "en": "The finger is the narration's own word, and the commentators who bring the report explain it no further. Ibn Kathir's rule for this verse's hadiths, quoted above, is to pass them on as they came, without asking how and without altering them. What the laugh meant, the text itself says: it confirmed what the rabbi said. At-Tabari's version through Fudayl ibn 'Iyad puts it in two words: the Prophet ﷺ laughed in wonder and in confirmation.",
            "bn": "আঙুল শব্দটি বর্ণনারই নিজস্ব শব্দ, আর যে তাফসীরকারেরা বর্ণনাটি এনেছেন তাঁরা এর বেশি ব্যাখ্যায় যাননি। এ আয়াতের হাদিসগুলোর ব্যাপারে ইবন কাসীরের নীতি আগেই বলা হয়েছে: যেভাবে এসেছে সেভাবে মেনে নেওয়া, 'কেমন' প্রশ্ন না তুলে, অর্থ না বদলে। হাসির মানে কী ছিল, তা বর্ণনা নিজেই বলে দেয়: আলেমের কথার সত্যায়ন। ফুদাইল ইবন ইয়াদের সূত্রে তাবারীর বর্ণনা কথাটা বলে দুই শব্দে: নবী ﷺ হেসেছিলেন বিস্ময়ে এবং সত্যায়নে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Are the Kings?",
          "bn": "বাদশাহরা কোথায়?"
        },
        "p": [
          {
            "en": "Al-Qurtubi asks why the Day of Resurrection is named, when Allah's power already covers everything. His answer: on that Day all claims are cut off. He cites wal-amru yawma'idhin lillah, and the command that Day is Allah's (82:19), and maliki yawmi-d-din, Master of the Day of Judgement (1:4). That, he says, is why the hadith has: then He says, I am the King; where are the kings of the earth?",
            "bn": "কুরতুবী প্রশ্ন তোলেন, আল্লাহর ক্ষমতা তো সব কিছুতেই ছড়ানো, তবু কিয়ামতের দিনের কথা আলাদা করে বলা হলো কেন? তাঁর জবাব: সেদিন সব দাবি থেমে যায়। দলিল হিসেবে আনেন 'ওয়াল আমরু ইয়াওমাইযিল লিল্লাহ', সেদিন হুকুম কেবল আল্লাহর (৮২:১৯), আর 'মালিকি ইয়াওমিদ দীন', বিচার দিনের মালিক (১:৪)। তিনি বলেন, এ কারণেই হাদিসে এসেছে: তারপর তিনি বলবেন, আমিই বাদশাহ, দুনিয়ার বাদশাহরা কোথায়?"
          },
          {
            "en": "The hadith al-Qurtubi points to is in Sahih al-Bukhari (4812), and Ibn Kathir, at-Tabari and al-Baghawi bring it on this verse too. In al-Bukhari's wording, Abu Hurayrah (RA) said: 'I heard the Messenger of Allah ﷺ say: Allah will grip the earth and fold the heavens in His right hand, then He will say: I am the King; where are the kings of the earth?' Its words stand as reported, read with what the commentators above say of the verse's own words. The question is left unanswered.",
            "bn": "কুরতুবী যে হাদিসের দিকে ইঙ্গিত করেছেন, তা সহীহ বুখারীতে আছে (৪৮১২)। ইবন কাসীর, তাবারী ও বাগাভীও এ আয়াতের আলোচনায় এটি এনেছেন। বুখারীর শব্দে আবু হুরায়রা (রাঃ) বলেন: 'আমি রাসূলুল্লাহ ﷺ-কে বলতে শুনেছি: আল্লাহ পৃথিবীকে মুঠোয় নেবেন, আর আকাশমণ্ডলী ভাঁজ করবেন তাঁর ডান হাতে। তারপর বলবেন: আমিই বাদশাহ, দুনিয়ার বাদশাহরা কোথায়?' এর শব্দগুলো যেমন বর্ণিত তেমনই রাখা হলো, আর পড়তে হবে আয়াতের শব্দ নিয়ে ওপরে তাফসীরকারদের কথার আলোয়। প্রশ্নটার কোনো উত্তর বর্ণনায় নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "High Above Every Partner",
          "bn": "সব শরীকের বহু ঊর্ধ্বে"
        },
        "p": [
          {
            "en": "Subhanahu wa-ta'ala 'amma yushrikun: exalted is He, and high above what they associate. At-Tabari reads it as a declaration of Allah's freedom and innocence, His height and elevation, above what these mushrikun of the Prophet's people associate with Him, the ones who said to him: worship the idols besides Allah and bow down to our gods. As-Sa'di: He is free and exalted above their associating others with Him. Al-Muyassar: He is above what these mushrikun associate with Him.",
            "bn": "সুবহানাহু ওয়া তা'আলা আম্মা ইউশরিকূন: তিনি পবিত্র, আর তারা যা শরীক করে তার বহু ঊর্ধ্বে। তাবারীর ব্যাখ্যায় এ হলো আল্লাহর পবিত্রতা ও নির্দোষতার ঘোষণা, তাঁর উচ্চতা ও মর্যাদার ঘোষণা। নবী ﷺ-এর কওমের যে মুশরিকেরা তাঁকে বলত, আল্লাহকে ছেড়ে মূর্তিপূজা করো, আমাদের দেবতাদের সিজদা করো, তারা যা শরীক করে, তিনি তার ঊর্ধ্বে। সা'দী বলেন, তাদের শিরক থেকে তিনি পবিত্র ও মহান। মুয়াসসারও বলে, এ মুশরিকেরা তাঁর সঙ্গে যা শরীক করে, তিনি তার ঊর্ধ্বে।"
          },
          {
            "en": "The verse names a group, so this needs saying plainly. It describes the people at-Tabari identifies, those who pressed the Prophet ﷺ to worship their idols, and what it says of them is what the text says. It licenses nothing against any living person or community. Its weight falls on the reader: every heart takes this measure daily, in what it fears, hopes for and gives way to. Whoever reads 'they did not measure Allah with His true measure' and thinks only of others has missed whom it is addressing.",
            "bn": "আয়াতে একটি দলের কথা আছে, তাই একটা কথা সোজাসুজি বলা দরকার। তাবারী যাদের চিহ্নিত করেছেন, যারা নবী ﷺ-কে তাদের মূর্তির ইবাদত করতে চাপ দিত, আয়াত তাদের সম্পর্কে ঠিক ততটুকুই বলে যতটুকু এর শব্দে আছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এটি দেয় না। এর ভার বরং পাঠকের উপর। এই মাপ প্রতিটি হৃদয় প্রতিদিন নেয়: কী ভয় পায়, কী আশা করে, কার কাছে মাথা নোয়ায়। 'তারা আল্লাহর যথাযোগ্য কদর করেনি' পড়ে যে শুধু অন্যদের কথা ভাবে, সে বুঝতেই পারেনি আয়াত কাকে সম্বোধন করছে।"
          },
          {
            "en": "The reports on the verse's occasion do not agree. Ibn Kathir quotes Mujahid that it came down concerning Quraysh. At-Tabari records a report that it came down after a question put to the Prophet ﷺ about the Lord's description. In Ahmad's version of the rabbi's narration, which Ibn Kathir quotes, the wording is 'and Allah sent down', where al-Bukhari's has 'then he recited'. With no settled account, the verse is read here by its place, as the answer closing 39:64 to 39:66.",
            "bn": "আয়াত নাজিলের প্রেক্ষাপট নিয়ে বর্ণনাগুলো একমত নয়। ইবন কাসীর মুজাহিদের কথা আনেন, আয়াতটি কুরাইশদের ব্যাপারে নাজিল হয়েছে। তাবারী একটি বর্ণনা এনেছেন যে, রবের গুণাবলি নিয়ে নবী ﷺ-কে করা এক প্রশ্নের পর এটি নাজিল হয়। আবার ইবন কাসীরের উদ্ধৃত আহমাদের বর্ণনায় ওই আলেমের ঘটনায় শব্দ হলো 'আর আল্লাহ নাজিল করলেন', যেখানে বুখারীর শব্দ 'তারপর তিনি তিলাওয়াত করলেন'। নিশ্চিত কোনো বিবরণ না থাকায় আয়াতটি এখানে পড়া হচ্ছে তার অবস্থান দিয়ে, ৩৯:৬৪ থেকে ৩৯:৬৬ পর্যন্ত আলোচনার সমাপ্তি-জবাব হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Taking His Measure Today",
          "bn": "আজই সঠিক কদর"
        },
        "p": [
          {
            "en": "The scene is set on the Day of Resurrection, but the measuring the verse speaks of happens now. Ibn 'Abbas gave the test in a single sentence: whoever believes that Allah has power over all things has measured Him rightly. It is tested when losing work is feared more than displeasing Allah, or a worry is carried as though nobody held the outcome. In each case something has grown in the heart beyond its size, and Allah has been made, in practice, smaller.",
            "bn": "দৃশ্যটা কিয়ামতের দিনের, কিন্তু আয়াত যে মাপের কথা বলে, তা নেওয়া হচ্ছে এখনই। ইবন আব্বাস (রাঃ) পরীক্ষাটা দিয়েছেন এক বাক্যে: যে বিশ্বাস করে আল্লাহ সব কিছুর উপর ক্ষমতাবান, সে তাঁর যথাযোগ্য কদর করেছে। পরীক্ষা আসে তখন, যখন আল্লাহকে নারাজ করার চেয়ে চাকরি হারানোর ভয় বড় হয়ে ওঠে, কিংবা এমনভাবে দুশ্চিন্তা বয়ে বেড়াই যেন ফলাফল কারও হাতেই নেই। প্রতিবার হৃদয়ে কিছু একটা তার আসল মাপের চেয়ে বড় হয়ে যায়, আর কাজেকর্মে আল্লাহকে বানানো হয় ছোট।"
          },
          {
            "en": "The passage has already given the remedy, one verse earlier: bal-illaha fa'bud wa-kun mina-sh-shakirin, rather, worship Allah, and be among the grateful (39:66). Worship returns things to their true size, and gratitude reminds a person whose hand everything came from. Set a heavy decision beside this verse's scale, an earth in His grip and heavens folded in His right hand, and what looked like a rival to Him is seen for what it is. Exalted is He above what they associate.",
            "bn": "প্রতিকারটা একটা আয়াত আগেই দেওয়া আছে: বালিল্লাহা ফা'বুদ ওয়া কুম মিনাশ শাকিরীন, বরং আল্লাহরই ইবাদত কর, আর শোকরগুজারদের দলে থাকো (৩৯:৬৬)। ইবাদত সব কিছুকে তার আসল মাপে ফিরিয়ে আনে। আর শোকর মনে করিয়ে দেয়, সব কিছু এসেছে কার হাত থেকে। কোনো সিদ্ধান্ত ভারী মনে হলে সেটাকে এ আয়াতের মাপের পাশে রেখে দেখুন: পৃথিবী তাঁর মুঠোয়, আকাশমণ্ডলী ভাঁজ করা তাঁর ডান হাতে। তখন যা তাঁর প্রতিদ্বন্দ্বী মনে হচ্ছিল, তার আসল চেহারা বেরিয়ে আসে। তারা যা শরীক করে, তিনি তার বহু ঊর্ধ্বে।"
          }
        ]
      }
    ]
  },
  "39:68": {
    "sections": [
      {
        "h": {
          "en": "The Horn Between Two Scenes",
          "bn": "দুই দৃশ্যের মাঝে শিঙ্গা"
        },
        "p": [
          {
            "en": "Wa-nufikha fi-s-sur: and the Horn is blown. The verse stands between two scenes these reflections have already visited. In 39:67 the whole earth is His grip and the heavens are folded in His right hand; in 39:69 the earth shines and the record is set in place. Al-Qurtubi gives this verse its position in that order: it makes clear what comes after the gripping of the earth and the folding of the heaven, and that is the blowing in the Horn.",
            "bn": "ওয়া নুফিখা ফিস সূর: আর শিঙ্গায় ফুঁ দেওয়া হবে। আয়াতটি দাঁড়িয়ে আছে এমন দুই দৃশ্যের মাঝে, যেগুলো নিয়ে আগেই লেখা হয়েছে। ৩৯:৬৭ আয়াতে গোটা পৃথিবী তাঁর মুঠোয়, আসমানগুলো তাঁর ডান হাতে গুটানো। ৩৯:৬৯ আয়াতে পৃথিবী আলোকিত হয়, আমলনামা রাখা হয়। এই ধারায় আয়াতটির জায়গা কোথায়, কুরতুবী তা দেখিয়ে দেন। পৃথিবী মুঠোয় নেওয়া আর আসমান গুটিয়ে ফেলার পর কী হবে, এ আয়াত তা-ই খুলে বলে। সেটা হলো শিঙ্গায় ফুঁ।"
          },
          {
            "en": "As-Sa'di links it to what came before in another way. Having made people fear His greatness, he writes, Allah made them fear the states of the Day of Resurrection, and stirred hope in them along with dread. That pairing is a guide for reading. The verse names two blowings, what each one does, and one exception. It gives no date, and no sign from which to work one out, and this article looks for neither.",
            "bn": "আগের কথার সঙ্গে সা'দী আয়াতটিকে জোড়েন আরেকভাবে। তিনি লেখেন, আল্লাহ মানুষকে নিজের মহত্ত্বের ভয় দেখানোর পর কিয়ামতের দিনের অবস্থার ভয় দেখালেন, আর ভয়ের সঙ্গে আশাও জাগালেন। আয়াতটি পড়ার পথ এতেই মেলে। এখানে আছে দুটি ফুঁ, কোন ফুঁতে কী হবে, আর একটিমাত্র ব্যতিক্রম। কোনো তারিখ নেই, হিসাব কষে তারিখ বের করার মতো কোনো আলামতও নেই। এ লেখাও সেসব খুঁজতে যায় না।"
          },
          {
            "en": "The verb is passive and names no blower. At-Tabari, al-Qurtubi and as-Sa'di name Israfil (AS); al-Muyassar says the angel. At-Tabari glosses the Sur as al-qarn, the horn. As-Sa'di calls it a tremendous horn whose greatness no one knows but its Creator and those He has informed. Al-Qurtubi relays a view that Jibril (AS) is with Israfil, resting it on reports in Ibn Majah (4273) and Abu Dawud (3999). Neither collector states a grading there, so they are only mentioned.",
            "bn": "ক্রিয়াটি কর্মবাচ্যে, কে ফুঁ দেবেন তা বলা নেই। তাবারী, কুরতুবী ও সা'দী ইসরাফীল (আঃ)-এর নাম নেন, মুয়াসসার বলে শুধু ফেরেশতা। তাবারীর ভাষায় সূর মানে কার্‌ন, শিং। সা'দী বলেন, এ এক বিশাল শিঙ্গা। তা কত বড়, সে কথা জানেন কেবল তার স্রষ্টা, আর তিনি যাদের জানিয়েছেন তারা। কুরতুবী একটি মত উদ্ধৃত করেন যে ইসরাফীলের সঙ্গে জিবরীল (আঃ)-ও থাকবেন। এর ভিত্তি ইবন মাজাহ (৪২৭৩) ও আবু দাউদের (৩৯৯৯) দুটি বর্ণনা। সেখানে দুই সংকলকের কেউই কোনো মান উল্লেখ করেননি, তাই এখানে শুধু নামটুকু নেওয়া হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Fainting, Death, or Both",
          "bn": "জ্ঞান হারানো, মৃত্যু, নাকি দুটোই"
        },
        "p": [
          {
            "en": "Fa-sa'iqa man fi-s-samawati wa-man fi-l-ard. At-Tabari explains sa'iqa with one word, mata, died, and reports the same from as-Suddi. Al-Baghawi says they died of terror; al-Muyassar and Ibn Kathir also read it as death. As-Sa'di leaves the word open: they fainted or died, according to the two views. Ma'arif al-Qur'an joins them. All will first fall unconscious and then die, it says, and the spirits of those already dead will become unconscious.",
            "bn": "ফাসা'ইকা মান ফিস সামাওয়াতি ওয়া মান ফিল আর্‌দ। তাবারী সা'ইকার অর্থ করেন এক শব্দে: মাতা, মারা গেল। সুদ্দী থেকেও তিনি একই কথা আনেন। বাগাভী বলেন, তারা আতঙ্কে মারা যায়। মুয়াসসার ও ইবন কাসীরও মৃত্যু অর্থেই পড়েন। সা'দী শব্দটা খোলা রাখেন: দুই মত অনুযায়ী তারা বেহুঁশ হলো, অথবা মারা গেল। মাআরিফুল কুরআন দুটোকে মিলিয়ে দেয়। প্রথমে সবাই জ্ঞান হারাবে, তারপর মারা যাবে, আর যারা আগেই মারা গেছে তাদের রূহ বেহুঁশ হয়ে পড়বে।"
          },
          {
            "en": "Al-Qurtubi relays from al-Qushayri that the strike may be a loss of reason or may be death, and that what will in fact happen waits on a truthful report. He then cites a narration in Muslim (2373) in which the Prophet ﷺ says he will be the first to come round. Coming round, al-Qurtubi remarks, is from a faint, not from death; and he adds, Allah knows best. The same word is weighed under 7:143, where Musa (AS) fell at the mountain.",
            "bn": "কুরতুবী কুশায়রী থেকে আনেন: এই আঘাত জ্ঞান হারানো হতে পারে, মৃত্যুও হতে পারে। আসলে কী ঘটবে, তা নির্ভর করে সত্য কোনো খবরের উপর। এরপর তিনি মুসলিমের একটি বর্ণনা (২৩৭৩) আনেন, যেখানে নবী ﷺ বলেন, সবার আগে তাঁরই হুঁশ ফিরবে। কুরতুবীর মন্তব্য, হুঁশ ফেরে বেহুঁশ অবস্থা থেকে, মৃত্যু থেকে নয়। শেষে তিনি জুড়ে দেন, আল্লাহই ভালো জানেন। একই শব্দ নিয়ে আলোচনা আছে ৭:১৪৩ আয়াতের লেখায়, যেখানে মূসা (আঃ) পাহাড়ের কাছে লুটিয়ে পড়েছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "One Blast, Two Numbers",
          "bn": "একই ফুঁ, দুই গণনা"
        },
        "p": [
          {
            "en": "The verse itself names two blowings, joined by thumma, then. Does another come before them? Al-Qurtubi is firm: they are only two; creation dies in the first and lives in the second. As-Sa'di counts the same way, and calls the first both the blast of striking down and the blast of terror. Al-Muyassar calls the raising a second blowing, and al-Baghawi calls the death blast the first. At-Tabari calls it the first here as well, though on 36:53 he numbers the raising the third.",
            "bn": "আয়াত নিজে দুটি ফুঁয়ের কথা বলে, মাঝখানে সুম্মা, তারপর। এ দুটির আগে কি আরও একটি আছে? কুরতুবীর কথা স্পষ্ট: ফুঁ কেবল দুটি। প্রথমটিতে সৃষ্টি মারা যায়, দ্বিতীয়টিতে জীবিত হয়। সা'দীর গণনাও তা-ই। প্রথমটিকে তিনি একই সঙ্গে লুটিয়ে পড়ার ফুঁ আর আতঙ্কের ফুঁ বলেন। মুয়াসসার জীবিত হওয়ার ফুঁকে বলে দ্বিতীয় ফুঁ। আর বাগাভী মৃত্যুর ফুঁকে বলেন প্রথম। তাবারীও এখানে সেটিকে প্রথম বলেন, তবে ৩৬:৫৩ আয়াতে জীবিত হওয়ার ফুঁকে তিনি গণনা করেন তৃতীয় হিসেবে।"
          },
          {
            "en": "Ibn Kathir numbers them differently. The blowing that opens this verse is the second, he says, and the blowing that raises is the third; before both he places the terror of 27:87. The arguments are set out under that verse, and the count returns under 36:49, 36:51, 36:53 and 69:13. This article takes no side. The commentaries read here agree that creation is struck down at the opening sound here and raised at the other. 'Ikrima, in at-Tabari, says it without a number: the first belongs to this world, and the last to the Hereafter.",
            "bn": "ইবন কাসীরের গণনা আলাদা। তিনি বলেন, এ আয়াতের শুরুতে যে ফুঁ, সেটি দ্বিতীয়, আর যে ফুঁতে সবাই জীবিত হবে সেটি তৃতীয়। এ দুটির আগে তিনি রাখেন ২৭:৮৭ আয়াতের আতঙ্কের ফুঁ। দুই পক্ষের যুক্তি ওই আয়াতের লেখায় আছে, আর গণনার কথা ফিরে আসে ৩৬:৪৯, ৩৬:৫১, ৩৬:৫৩ ও ৬৯:১৩ আয়াতে। এ লেখা কোনো পক্ষ নেয় না। এখানকার এক আওয়াজে সৃষ্টি লুটিয়ে পড়বে, আরেকটিতে উঠে দাঁড়াবে, তাতে এখানে পড়া তাফসীরগুলো একমত। তাবারীতে ইকরিমা কথাটা বলেন সংখ্যা ছাড়াই: প্রথমটি দুনিয়ার, শেষেরটি আখিরাতের।"
          }
        ]
      },
      {
        "h": {
          "en": "Names Offered for the Spared",
          "bn": "কারা রেহাই পাবে, কে কী বলেছেন"
        },
        "p": [
          {
            "en": "Illa man sha'a Allah: except whom Allah wills. The verse gives no names; its early readers offered several. As-Suddi, in at-Tabari, says Jibril, Mika'il, Israfil and the angel of death. Ma'arif al-Qur'an gives the same four from narrations, adds that some include the bearers of the Throne, and explains that the blast does not kill them but they too die later. Ibn Kathir likewise says the souls of those who remain are then taken, the angel of death last.",
            "bn": "ইল্লা মান শাআল্লাহ: তবে আল্লাহ যাকে চান সে ছাড়া। আয়াত কারও নাম বলে না, প্রথম যুগের পাঠকেরা বলেছেন কয়েকটি। তাবারীতে সুদ্দী বলেন, জিবরীল, মীকাঈল, ইসরাফীল ও মালাকুল মাউত। মাআরিফুল কুরআন বর্ণনার সূত্রে একই চারজনের কথা আনে, আর জানায়, কোনো কোনো বর্ণনায় আরশ বহনকারীরাও আছেন। এর ব্যাখ্যায় বলে, ফুঁতে তাঁদের মৃত্যু হবে না, তবে পরে তাঁরাও মারা যাবেন। ইবন কাসীরও বলেন, বাকিদের রূহ এরপর নেওয়া হবে, সবার শেষে মালাকুল মাউতের।"
          },
          {
            "en": "Others say the martyrs. At-Tabari has it here from Sa'id ibn Jubayr, whose picture of them is given under 27:87, as is ad-Dahhak's list of keepers, which al-Qurtubi repeats on this verse. As-Sa'di says those Allah kept firm, such as the martyrs or some of them, and others. Al-Qurtubi also relays, with no name attached, that the exception means those who had already died before the first blast. And he brings al-Qushayri's remark on applying it to Musa (AS) and the martyrs: they have died, yet they are alive with Allah.",
            "bn": "অন্যেরা বলেন শহীদদের কথা। তাবারী এখানে এ মত আনেন সাঈদ ইবন জুবায়র থেকে। তিনি শহীদদের যে ছবি আঁকেন তা আছে ২৭:৮৭ আয়াতের লেখায়। দাহহাক যে প্রহরীদের নাম নেন, তা-ও সেখানেই আছে, আর কুরতুবী এ আয়াতেও তা আনেন। সা'দী বলেন, আল্লাহ যাদের অবিচল রেখেছেন তারা, যেমন শহীদেরা বা তাঁদের কেউ কেউ, এবং তাঁরা ছাড়া অন্যেরাও। কারও নাম না নিয়ে কুরতুবী আরেকটি মতও আনেন: ব্যতিক্রম বলতে তারা, যারা প্রথম ফুঁয়ের আগেই মারা গেছে। ব্যতিক্রমটি মূসা (আঃ) ও শহীদদের বেলায় ধরলে কী দাঁড়ায়, সে বিষয়ে তিনি কুশায়রীর কথাও আনেন: তাঁরা মারা গেছেন, তবু আল্লাহর কাছে জীবিত।"
          },
          {
            "en": "At-Tabari records a view that divides the answer. For the terror, the spared are the martyrs; for the striking down, they are Jibril, the angel of death and the bearers of the Throne. This is the one he prefers, tying it to the long report of the Horn mentioned below, and he gives his reason. The strike here is death. The martyrs, though alive with Allah, had tasted death before it, and the dead are not given another death at that moment. The exception must then be from those the blast would otherwise have struck.",
            "bn": "তাবারী এমন একটি মতও আনেন, যা উত্তরটাকে দুই ভাগ করে। আতঙ্কের বেলায় রেহাই পাবেন শহীদেরা, আর লুটিয়ে পড়ার বেলায় জিবরীল, মালাকুল মাউত ও আরশ বহনকারীরা। তাবারীর পছন্দ এটিই। মতটিকে তিনি জোড়েন শিঙ্গার সেই দীর্ঘ বর্ণনার সঙ্গে, যার কথা নিচে আসছে, আর কারণও বলেন। এখানে আঘাত মানে মৃত্যু। শহীদেরা আল্লাহর কাছে জীবিত হলেও মৃত্যুর স্বাদ আগেই পেয়েছেন, আর যে মারা গেছে তাকে তখন নতুন করে মৃত্যু দেওয়া হয় না। কাজেই ব্যতিক্রম হবে তাদের মধ্য থেকেই, যারা নইলে ওই ফুঁতে মারা যেত।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Qatada Stopped",
          "bn": "কাতাদা যেখানে থেমেছেন"
        },
        "p": [
          {
            "en": "Al-Hasan reads the phrase in another way. In al-Baghawi he says it means Allah alone; in al-Qurtubi, that He is the One, the Subduer, who leaves no one in heaven or earth without a taste of death. Qatada, having passed on al-Hasan's words in at-Tabari, says: Allah has made an exception, and Allah knows best what His exception came to. Al-Qurtubi has it shorter still: Allah knows best whom He excepted.",
            "bn": "হাসান কথাটা পড়েন অন্যভাবে। বাগাভীতে তিনি বলেন, এর অর্থ একমাত্র আল্লাহ। কুরতুবীতে তাঁর কথা: তিনিই আল্লাহ, এক, পরাক্রমশালী, আসমান ও যমীনের কাউকেই তিনি মৃত্যুর স্বাদ না দিয়ে ছাড়েন না। তাবারীতে হাসানের কথা পৌঁছে দিয়ে কাতাদা নিজে বলেন: আল্লাহ একটা ব্যতিক্রম রেখেছেন, আর সেই ব্যতিক্রম কোথায় গিয়ে দাঁড়িয়েছে তা আল্লাহই ভালো জানেন। কুরতুবীতে কথাটা আরও ছোট: কাকে তিনি বাদ রেখেছেন, আল্লাহই ভালো জানেন।"
          },
          {
            "en": "Reports raised to the Prophet ﷺ are also brought here to name the spared: one from Anas (RA) on the angels, in at-Tabari and al-Qurtubi; the long report of the Horn from Abu Hurayra (RA), in at-Tabari; and one on the martyrs, also from him, which Ibn Kathir takes from Abu Ya'la. None was confirmed on a hadith collection's own page for this article, so only their topics are given and nothing rests on them. The narration that follows was confirmed, and it leaves the question open.",
            "bn": "কারা রেহাই পাবে, তা বলতে নবী ﷺ পর্যন্ত পৌঁছানো কিছু বর্ণনাও এখানে আনা হয়। ফেরেশতাদের নিয়ে একটি আনাস (রাঃ) থেকে, তাবারী ও কুরতুবীতে। শিঙ্গার দীর্ঘ বর্ণনাটি আবু হুরায়রা (রাঃ) থেকে, তাবারীতে। শহীদদের নিয়ে আরেকটিও তাঁর থেকেই, যা ইবন কাসীর নেন আবু ইয়া'লা থেকে। এ লেখার জন্য হাদীসগ্রন্থের নিজস্ব পাতায় এগুলোর কোনোটি মিলিয়ে দেখা যায়নি। তাই শুধু বিষয়টুকু বলা হলো, এগুলোর উপর কোনো কথা দাঁড় করানো হয়নি। এরপর যে বর্ণনা আসছে তা মিলিয়ে দেখা হয়েছে, আর সেটি প্রশ্নটা খোলাই রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Musa at the Throne's Support",
          "bn": "আরশের খুঁটি ধরে মূসা (আঃ)"
        },
        "p": [
          {
            "en": "One hadith is told around this very verse, and al-Qurtubi and at-Tabari both bring it here. At-Tirmidhi records it (3245) from Abu Hurayra (RA) and grades it hasan sahih. It begins with a quarrel in the market of Madinah: a Jew swears by the One who chose Musa, a man of the Ansar strikes him, and the Prophet ﷺ recites this verse in answer. Al-Bukhari's fuller account (3414) is told under 17:55. There the struck man speaks of his covenant of protection, and the Prophet's ﷺ anger shows when he hears what was done. Nothing in it licenses harm to a Jewish neighbour or to anyone else.",
            "bn": "একটি হাদীস ঠিক এই আয়াতকে ঘিরেই, আর কুরতুবী ও তাবারী দুজনেই এখানে তার বর্ণনা আনেন। তিরমিযী এটি আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেছেন (৩২৪৫), মান বলেছেন হাসান সহীহ। শুরুতে মদীনার বাজারে একটা ঝগড়া। এক ইহুদি কসম করে সেই সত্তার, যিনি মূসাকে বেছে নিয়েছেন। আনসারদের একজন তাকে আঘাত করে। জবাবে নবী ﷺ এই আয়াত তিলাওয়াত করেন। ঝগড়াটির আরও বিস্তারিত বর্ণনা বুখারীতে (৩৪১৪), তা বলা আছে ১৭:৫৫ আয়াতের লেখায়। সেখানে মার খাওয়া লোকটি নিজের নিরাপত্তা-চুক্তির কথা বলে, আর কী ঘটেছে তা শুনে নবী ﷺ-এর চেহারায় রাগ ফুটে ওঠে। কোনো ইহুদি প্রতিবেশী বা অন্য কারও ক্ষতি করার কোনো অনুমতি এখানে নেই।"
          },
          {
            "en": "After the recitation he goes straight on, in at-Tirmidhi's wording: \"So I shall be the first to raise his head and there will be Musa holding on to one of the supports of the Throne. So I will not know if he raised his head before me, or if he was one of those whom Allah made the exception for.\" The one who recited the exception leaves open whether Musa (AS) was in it. The reflection on 27:87 stays with that I will not know, in al-Bukhari's wording. The hadith closes with a word on Yunus ibn Matta (AS); al-Bukhari's version of it is quoted under 17:55.",
            "bn": "তিলাওয়াতের পর কথা চলতে থাকে, তিরমিযীর বর্ণনায় এভাবে: \"তখন আমিই হব প্রথম, যে মাথা তুলবে। দেখব, মূসা আরশের খুঁটিগুলোর একটি ধরে আছেন। আমি জানব না, তিনি কি আমার আগে মাথা তুলেছেন, নাকি তিনি তাদের একজন, আল্লাহ যাদের বাদ রেখেছেন।\" (আমাদের অনুবাদ) ব্যতিক্রমের কথাটা যিনি তিলাওয়াত করলেন, মূসা (আঃ) তার মধ্যে ছিলেন কি না, তা তিনিই খোলা রাখলেন। বুখারীর বর্ণনায় আসা এই 'আমি জানব না' নিয়ে কথা আছে ২৭:৮৭ আয়াতের লেখায়। হাদীসটি শেষ হয় ইউনুস ইবন মাত্তা (আঃ)-কে নিয়ে একটি কথায়। বুখারীতে সে কথা যেভাবে এসেছে, তা উদ্ধৃত আছে ১৭:৫৫ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Gap Left Without a Unit",
          "bn": "যে ব্যবধানের একক বলা হয়নি"
        },
        "p": [
          {
            "en": "Thumma, then, leaves a space between the two sounds. Ibn Kathir, at-Tabari and al-Baghawi bring here Abu Hurayra's (RA) report of forty between the blasts, in which he is asked whether days, months or years and declines each time. Its wording is quoted under 78:18. Qatada, in at-Tabari, relays that the Companions asked no further and were told no more, though they held it, as their own opinion, to be forty years. The opinion is labelled as an opinion.",
            "bn": "সুম্মা, তারপর: শব্দটা দুই আওয়াজের মাঝে একটা ফাঁক রেখে দেয়। ইবন কাসীর, তাবারী ও বাগাভী এখানে আনেন আবু হুরায়রা (রাঃ)-এর সেই বর্ণনা, দুই ফুঁয়ের মাঝে চল্লিশ। তাঁকে জিজ্ঞেস করা হয় দিন, মাস, নাকি বছর, আর প্রতিবার তিনি বলতে অস্বীকার করেন। কথাগুলো উদ্ধৃত আছে ৭৮:১৮ আয়াতের লেখায়। তাবারীতে কাতাদা জানান, সাহাবীরা এর বেশি জিজ্ঞেস করেননি, তাঁদের এর বেশি বলাও হয়নি। তবে নিজেদের মত হিসেবে তাঁরা চল্লিশ বছর মনে করতেন। মতকে মত বলেই জানানো হয়েছে।"
          },
          {
            "en": "Ibn Kathir also brings the narration of 'Abdullah ibn 'Amr (RA) in Muslim (2940), parts of which are quoted under 27:87 and 7:57. Two things in it belong here. In Arabic, its second blowing is told in this verse's own closing words, fa-idha hum qiyamun yanzurun. And it opens with a man saying that 'Abdullah gives a time for the Hour, which he denies: he had only said that they would see a grave matter after a while.",
            "bn": "ইবন কাসীর মুসলিমে থাকা আবদুল্লাহ ইবন আমর (রাঃ)-এর বর্ণনাটিও (২৯৪০) আনেন, যার কিছু অংশ উদ্ধৃত আছে ২৭:৮৭ ও ৭:৫৭ আয়াতের লেখায়। তার দুটি কথা এখানে প্রাসঙ্গিক। আরবিতে দ্বিতীয় ফুঁয়ের কথা সেখানে বলা হয়েছে এ আয়াতেরই শেষ শব্দগুলোয়: ফাইযা হুম কিয়ামুন ইয়ানযুরূন। আর বর্ণনার শুরুতে একজন বলে, আবদুল্লাহ নাকি কিয়ামতের সময় বলে দেন। তিনি তা অস্বীকার করেন। তিনি শুধু বলেছিলেন, কিছুকাল পর তারা একটা গুরুতর ব্যাপার দেখবে।"
          }
        ]
      },
      {
        "h": {
          "en": "On Their Feet, Eyes Open",
          "bn": "উঠে দাঁড়ানো, খোলা চোখ"
        },
        "p": [
          {
            "en": "Fa-idha hum qiyamun yanzurun: and at once they are standing, looking on. At-Tabari says these are the ones struck by the earlier blowing and all others who had died before it, risen from their graves and their places in the earth, alive in the form they had before death. Ibn Kathir recalls that they had been bones and dust. Beside this he sets 79:13 and 79:14, 17:52 and 30:25, where a single cry or call is enough.",
            "bn": "ফাইযা হুম কিয়ামুন ইয়ানযুরূন: আর তখনই তারা দাঁড়িয়ে তাকিয়ে আছে। তাবারী বলেন, এরা আগের ফুঁতে লুটিয়ে পড়া মানুষ, আর তারও আগে যারা মারা গিয়েছিল তারা সবাই। মৃত্যুর আগে যেমন ছিল ঠিক তেমন চেহারায় জীবিত হয়ে তারা কবর থেকে, মাটির যার যার জায়গা থেকে উঠে দাঁড়িয়েছে। ইবন কাসীর মনে করিয়ে দেন, এরা ছিল হাড় আর ধুলা। পাশে তিনি রাখেন ৭৯:১৩ ও ৭৯:১৪, ১৭:৫২ এবং ৩০:২৫ আয়াত, যেখানে একটি আওয়াজ বা একটি ডাকই যথেষ্ট।"
          },
          {
            "en": "What are they looking for? At-Tabari says Allah's command concerning them, and al-Baghawi that they are waiting for it. Al-Muyassar and as-Sa'di say they look to see what Allah will do with them, and as-Sa'di adds that their eyes are fixed. For Ibn Kathir they look at the terrors of the Day. Al-Qurtubi lists the choices: what they will be ordered, the raising they had been promised, or looking in the sense of waiting. What they say on waking is told in 36:52, and what comes into view in 39:69.",
            "bn": "তারা কিসের দিকে তাকিয়ে? তাবারী বলেন, তাদের ব্যাপারে আল্লাহর আদেশের দিকে। বাগাভী বলেন, তারা সেই আদেশের অপেক্ষায়। মুয়াসসার ও সা'দী বলেন, আল্লাহ তাদের সঙ্গে কী করবেন, তা-ই তারা দেখছে। সা'দী যোগ করেন, তাদের চোখ স্থির হয়ে আছে। ইবন কাসীরের মতে তারা দেখছে সেদিনের ভয়াবহতা। কুরতুবী কয়েকটি অর্থ পাশাপাশি রাখেন: তাদের কী আদেশ দেওয়া হবে, যে পুনরুত্থানের কথা দেওয়া হয়েছিল তা, অথবা তাকানো মানে অপেক্ষা করা। উঠে তারা কী বলবে, তা আছে ৩৬:৫২ আয়াতে। আর চোখের সামনে কী আসবে, তা বলে ৩৯:৬৯ আয়াত।"
          }
        ]
      },
      {
        "h": {
          "en": "Ready Without Knowing When",
          "bn": "কবে, তা না জেনেও প্রস্তুত"
        },
        "p": [
          {
            "en": "The verse leaves two questions unanswered, who is spared and when it will be, and it settles one thing: people will stand. The work lies in the settled part. A debt can be returned today, a prayer offered in its time, a quarrel ended while both people can still speak. None of this needs a date for the Horn, and no guess about the date does any of it for us.",
            "bn": "আয়াতটি দুটি প্রশ্নের উত্তর দেয় না: কারা রেহাই পাবে, আর কবে এসব হবে। একটা কথা সে নিশ্চিত করে দেয়: মানুষ উঠে দাঁড়াবে। আমাদের কাজ ওই নিশ্চিত কথাটা নিয়ে। ঋণ আজই শোধ করা যায়, নামায সময়মতো পড়া যায়, দুজনেরই মুখে কথা থাকতে ঝগড়া মিটিয়ে নেওয়া যায়। এর কোনোটার জন্য শিঙ্গার তারিখ জানতে হয় না। আর তারিখ নিয়ে আন্দাজ করলে এর একটা কাজও আপনাআপনি হয়ে যায় না।"
          },
          {
            "en": "The unanswered part has its own adab. The Prophet ﷺ said of Musa (AS), I will not know, and Qatada handed the exception back to the One who made it. To say Allah knows best about the unseen is to walk behind them. The next verse opens with light and closes with a promise that no one will be wronged. So the first sound may be feared and the second hoped for in the same heart, and both can become deeds before either is heard.",
            "bn": "যে প্রশ্নের উত্তর নেই, তারও আদব আছে। মূসা (আঃ)-এর ব্যাপারে নবী ﷺ বলেছেন, আমি জানব না। আর কাতাদা ব্যতিক্রমের কথাটা ফিরিয়ে দিয়েছেন তাঁরই কাছে, যিনি তা রেখেছেন। গায়েবের ব্যাপারে আল্লাহই ভালো জানেন বলা মানে তাঁদের পথেই হাঁটা। পরের আয়াত শুরু হয় আলো দিয়ে, শেষ হয় এই কথা দিয়ে যে কারও উপর যুলম করা হবে না। তাই একই অন্তরে প্রথম আওয়াজের ভয় আর দ্বিতীয় আওয়াজের আশা দুটোই থাকতে পারে। আর কোনোটা শোনার আগেই দুটোকে আমলে বদলে নেওয়া যায়।"
          }
        ]
      }
    ]
  },
  "39:69": {
    "sections": [
      {
        "h": {
          "en": "What the Risen Look Upon",
          "bn": "উঠে দাঁড়িয়ে যা চোখে পড়ে"
        },
        "p": [
          {
            "en": "The preceding verse blows the Horn twice. At the first blast whoever is in the heavens and on the earth falls dead, except whom Allah wills; at the second, they are standing, looking on. Verse 69 tells us what they are looking at. It runs in five short clauses joined by wa, and four of the five verbs are passive: the record is placed, the prophets and witnesses are brought, judgement is given, they are not wronged. The first four verbs are in the past tense, for an event still to come.",
            "bn": "আগের আয়াতে শিঙ্গায় দুবার ফুঁ দেওয়া হয়। প্রথম ফুঁতে আসমান ও যমীনের সবাই মরে পড়ে যায়, তবে আল্লাহ যাকে চান সে ছাড়া। দ্বিতীয় ফুঁতে সবাই দাঁড়িয়ে তাকিয়ে থাকে। তারা কী দেখছে, ৬৯ নম্বর আয়াত সেটাই বলে। আয়াতটি ওয়া দিয়ে জোড়া পাঁচটি ছোট বাক্যে চলে, আর পাঁচটির চারটি ক্রিয়াই কর্মবাচ্যে: আমলনামা রাখা হলো, নবী ও সাক্ষীদের আনা হলো, ফয়সালা করা হলো, তাদের উপর যুলম করা হবে না। প্রথম চারটি ক্রিয়া অতীত কালের, অথচ ঘটনাটি এখনো আসেনি।"
          },
          {
            "en": "Two verses earlier, in 39:67, the whole earth was in His grip on the Day of Resurrection; here the same earth is lit. The verse after completes the scene: every soul is paid in full for what it did, and He knows best what they do. Then 39:71 and 39:73 drive the two companies to their gates. This article stays with the moment in between, when the light falls, the book is set down, those who will speak are brought forward, and the verdict is given with truth.",
            "bn": "দুই আয়াত আগে, ৩৯:৬৭-এ, কিয়ামতের দিন গোটা পৃথিবী ছিল তাঁর মুঠোয়। এখানে সেই পৃথিবীই আলোকিত হয়ে ওঠে। পরের আয়াত দৃশ্যটা পূর্ণ করে: প্রত্যেককে তার কাজের পুরো প্রতিদান দেওয়া হবে, আর তারা যা করে তিনি তা সবচেয়ে ভালো জানেন। এরপর ৩৯:৭১ ও ৩৯:৭৩ দুই দলকে তাদের নিজ নিজ দরজার দিকে নিয়ে যায়। এ লেখা থেমে থাকে মাঝের মুহূর্তটায়। আলো নেমে আসে, কিতাব রাখা হয়, যারা কথা বলবে তাদের সামনে আনা হয়, আর হকের সঙ্গে রায় দেওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Light After the Lamps Go Out",
          "bn": "সব বাতি নিভে যাওয়ার পর"
        },
        "p": [
          {
            "en": "Ashraqat means shone, gave light. At-Tabari notes that the verb is used of the sun when it clears and brightens, and places the moment: that is when ar-Rahman comes forth to settle judgement among His creation, which he says is how the people of interpretation explained it. Ibn Kathir and the Muyassar use nearly the same words: the earth shines on the Day of Resurrection when al-Haqq manifests Himself to creation for the deciding of judgement. Al-Baghawi reads bi-nuri rabbiha as by the light of its Creator, at the same moment.",
            "bn": "আশরাকাত মানে ঝলমল করে উঠল, আলো ছড়াল। তাবারী বলেন, সূর্য যখন পরিষ্কার হয়ে উজ্জ্বল হয়, তখন এই ক্রিয়াই বলা হয়। মুহূর্তটাও তিনি চিনিয়ে দেন: যখন রহমান তাঁর সৃষ্টির মাঝে ফয়সালা করতে প্রকাশিত হবেন। তাঁর ভাষ্যে, তাফসীরের আলেমরা এভাবেই ব্যাখ্যা করেছেন। ইবন কাসীর ও মুয়াসসার প্রায় একই ভাষায় বলেন: কিয়ামতের দিন হক তাআলা যখন ফয়সালার জন্য সৃষ্টির সামনে তাজাল্লি দেবেন, তখন পৃথিবী আলোকিত হবে। বাগাভী বি-নূরি রাব্বিহা পড়েন এভাবে: তার স্রষ্টার নূরে, আর সময়টা সেই একই মুহূর্ত।"
          },
          {
            "en": "As-Sa'di draws out what the verse implies about every other light. The lights that exist now will go and fade, he says, for Allah has told us that the sun will be wrapped, the moon eclipsed and the stars scattered, and people will be in darkness. Then the earth shines with the light of its Lord, when He manifests Himself and descends to judge between them. He adds that Allah gives creation a strength on that Day, so that His light does not burn them and they are able to see Him.",
            "bn": "অন্য সব আলোর ব্যাপারে আয়াতটি কী ইঙ্গিত দেয়, সা'দী তা খুলে বলেন। তাঁর কথায়, এখন যত আলো আছে সব চলে যাবে, মিলিয়ে যাবে। কারণ আল্লাহ জানিয়েছেন, সূর্যকে গুটিয়ে নেওয়া হবে, চাঁদ আলোহীন হবে, তারাগুলো ছড়িয়ে পড়বে, আর মানুষ থাকবে অন্ধকারে। তখনই পৃথিবী ঝলমল করে উঠবে তার রবের নূরে, যখন তিনি তাজাল্লি দেবেন এবং তাদের মাঝে ফয়সালার জন্য নেমে আসবেন। সা'দী আরও বলেন, সেদিন আল্লাহ সৃষ্টিকে এমন শক্তি দেবেন যে তাঁর নূর তাদের পুড়িয়ে দেবে না, আর তারা তাঁকে দেখতেও পারবে।"
          },
          {
            "en": "Al-Qurtubi records a second line. It is said that Allah creates a light on the Day of Resurrection and clothes the face of the earth with it, and Ibn 'Abbas is reported as saying that the light here is not the light of the sun or the moon but a light Allah creates and lights the earth with. On this reading, al-Qurtubi explains, the light is ascribed to Him the way a possession is ascribed to its owner. He also cautions against imagining Allah to be of the kind of light the senses perceive, since He is exalted above resembling such things.",
            "bn": "কুরতুবী আরেকটি ধারা উল্লেখ করেন। বলা হয়, কিয়ামতের দিন আল্লাহ এক নূর সৃষ্টি করবেন এবং তা দিয়ে পৃথিবীর উপরিভাগ ঢেকে দেবেন। ইবন আব্বাস (রাঃ) থেকে বর্ণিত আছে যে, এখানে যে নূরের কথা, তা সূর্য বা চাঁদের আলো নয়। এ এমন আলো, যা আল্লাহ সৃষ্টি করবেন এবং তা দিয়ে পৃথিবী আলোকিত করবেন। কুরতুবীর ব্যাখ্যায়, এ পাঠ অনুযায়ী নূরকে আল্লাহর দিকে সম্বন্ধ করা হয়েছে, যেভাবে মালিকানার জিনিসকে মালিকের দিকে সম্বন্ধ করা হয়। তিনি সতর্কও করেন: ইন্দ্রিয়ে ধরা পড়া আলোর মতো কিছু বলে আল্লাহকে কল্পনা করা যাবে না, তিনি এমন সবকিছুর সাদৃশ্য থেকে বহু ঊর্ধ্বে।"
          }
        ]
      },
      {
        "h": {
          "en": "Justice That Lights the Ground",
          "bn": "যে ইনসাফ মাটিকে আলোকিত করে"
        },
        "p": [
          {
            "en": "A third reading takes the light as a figure. Al-Qurtubi reports from al-Hasan and others that bi-nuri rabbiha means by the justice of its Lord, and from ad-Dahhak that it means by the judgement of its Lord. The meaning is one, he says: the earth is lit and shines with Allah's justice and His judging with truth between His servants, for injustice is darknesses and justice is light. Al-Baghawi gives the same reading from al-Hasan and as-Suddi, and adds that the earth meant here is the open plains of the Resurrection.",
            "bn": "তৃতীয় এক পাঠে নূরকে রূপক হিসেবে ধরা হয়। কুরতুবী হাসান ও আরও কয়েকজনের সূত্রে বলেন, বি-নূরি রাব্বিহা মানে তার রবের ইনসাফে। দাহহাকের সূত্রে বলেন, এর মানে তার রবের ফয়সালায়। কুরতুবীর মতে দুটোর অর্থ একই: আল্লাহর ইনসাফ আর বান্দাদের মাঝে তাঁর হক ফয়সালায় পৃথিবী আলোকিত হয়ে ওঠে। কারণ যুলম হলো অন্ধকারের পর অন্ধকার, আর ইনসাফ হলো আলো। বাগাভী একই পাঠ আনেন হাসান ও সুদ্দীর সূত্রে, আর যোগ করেন যে এখানে পৃথিবী বলতে কিয়ামতের খোলা ময়দান বোঝানো হয়েছে।"
          },
          {
            "en": "Al-Qurtubi also notes a reading by Ibn 'Abbas and 'Ubayd ibn 'Umayr, wa-ushriqat al-ardu, the earth was made to shine, which he describes as a reading by way of explanation. The sources fetched here keep these lines side by side: a light that comes with His manifestation, a light He creates and calls His own, and His justice spoken of as light. This article reports them and does not choose. What all three share is visible in the verse itself, which moves straight from the light to the record and the verdict.",
            "bn": "কুরতুবী আরও উল্লেখ করেন, ইবন আব্বাস (রাঃ) ও উবায়দ ইবন উমায়র পড়েছেন ওয়া উশরিকাতিল আরদ, অর্থাৎ পৃথিবীকে আলোকিত করা হলো। কুরতুবী একে বলেন ব্যাখ্যামূলক কিরাআত। এখানে দেখা তাফসীরগুলো এই ধারাগুলো পাশাপাশিই রাখে। এক, তাঁর তাজাল্লির সঙ্গে আসা নূর। দুই, তাঁর সৃষ্টি করা নূর, যাকে তিনি নিজের বলে উল্লেখ করেছেন। তিন, তাঁর ইনসাফ, যাকে নূর বলা হয়েছে। এ লেখা এগুলোর কোনোটিকে বেছে নেয় না। তিনটির মিলের জায়গা আয়াতেই দেখা যায়: আলোর কথা বলেই আয়াত সোজা চলে যায় আমলনামা আর রায়ের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Crowding to See",
          "bn": "দেখতে ঠেলাঠেলি নেই"
        },
        "p": [
          {
            "en": "At-Tabari quotes Qatada on the light: they will no more jostle one another in His light than they jostle over the sun on a clear day without haze. Al-Baghawi has the same image without a name. Al-Qurtubi goes further and quotes Abu Ja'far an-Nahhas, who says this verse is made clear by the Prophet's narration that you will look at Allah and not be crowded in seeing Him, and lists four ways the key word is read: no injury, no harm, no pressing together, no disagreement.",
            "bn": "নূরের ব্যাপারে তাবারী কাতাদার কথা আনেন: তাঁর নূরে তারা একে অপরকে ঠেলাঠেলি করবে না, ঠিক যেমন কুয়াশাহীন পরিষ্কার দিনে সূর্য দেখতে কেউ ঠেলাঠেলি করে না। বাগাভীও একই উপমা দেন, কারও নাম ছাড়া। কুরতুবী আরও এগিয়ে আবু জাফর নাহহাসকে উদ্ধৃত করেন। নাহহাসের কথায়, এ আয়াতের ব্যাখ্যা মেলে নবী ﷺ-এর সেই বাণীতে, যেখানে বলা হয়েছে তোমরা আল্লাহকে দেখবে আর তাঁকে দেখতে গিয়ে ভিড়ে কষ্ট পাবে না। মূল শব্দটি চারটি রূপে পড়া হয়, তিনি জানান: কোনো অবিচার নেই, কোনো ক্ষতি নেই, গায়ে গা ঘেঁষে চাপাচাপি নেই, কোনো মতভেদ নেই।"
          },
          {
            "en": "One wording of that narration is in al-Bukhari's Sahih (554), from Jarir: we were with the Prophet ﷺ and he looked at the moon on the night it was full and said, You will see your Lord as you see this moon, and you will not be crowded in seeing Him; so if you are able not to be overcome in a prayer before the sun rises and before it sets, do so. Then he recited, and glorify the praise of your Lord before the rising of the sun and before its setting (50:39).",
            "bn": "সেই বাণীর একটি ভাষ্য আছে বুখারীর সহীহ গ্রন্থে (৫৫৪), জারীর (রাঃ)-এর সূত্রে। তিনি বলেন, আমরা নবী ﷺ-এর কাছে ছিলাম। পূর্ণিমার রাতে তিনি চাঁদের দিকে তাকিয়ে বললেন: তোমরা তোমাদের রবকে দেখবে, যেমন এই চাঁদ দেখছ, তাঁকে দেখতে তোমাদের ভিড়ে কষ্ট হবে না। কাজেই সূর্য ওঠার আগের আর ডোবার আগের নামাযে যদি হেরে না যাওয়ার সামর্থ্য রাখো, তবে তা-ই করো। তারপর তিনি তিলাওয়াত করলেন: আর সূর্যোদয়ের আগে ও সূর্যাস্তের আগে তোমার রবের প্রশংসাসহ তাসবীহ পাঠ করো (৫০:৩৯)।"
          }
        ]
      },
      {
        "h": {
          "en": "The Book Set in Place",
          "bn": "কিতাব রাখা হলো"
        },
        "p": [
          {
            "en": "Wa-wudi'a al-kitab: and the book was placed. Qatada, quoted by both at-Tabari and Ibn Kathir, says it is the book of deeds, and at-Tabari explains it as their record, set down for their reckoning and recompense. He also gives as-Suddi's shorter gloss: the reckoning. Al-Qurtubi reports from Ibn 'Abbas that it means the Preserved Tablet, and from Qatada that it is the scrolls holding the deeds of the children of Adam, one taking his in the right hand, another in the left. The Muyassar says the angels spread out each person's scroll.",
            "bn": "ওয়া উদিআল কিতাব: আর কিতাব রাখা হলো। কাতাদা বলেন, এ হলো আমলের কিতাব। তাবারী ও ইবন কাসীর দুজনেই তাঁর এ কথা এনেছেন। তাবারী আরও খুলে বলেন: তাদের আমলনামা, যা রাখা হবে হিসাব নেওয়া আর প্রতিদান দেওয়ার জন্য। সুদ্দীর আরও ছোট একটি ব্যাখ্যাও তিনি দেন: হিসাব। কুরতুবী ইবন আব্বাস (রাঃ)-এর সূত্রে বলেন, এর অর্থ লাওহে মাহফূয। আর কাতাদার সূত্রে বলেন, এ হলো সেই সব সহীফা, যাতে আদম সন্তানের আমল লেখা আছে। কেউ তা নেবে ডান হাতে, কেউ বাম হাতে। মুয়াসসারের ভাষ্যে, ফেরেশতারা প্রত্যেকের সহীফা খুলে মেলে ধরবে।"
          },
          {
            "en": "As-Sa'di says the book of deeds and its register is placed and spread open so that the good and bad in it can be read. He points to 18:49, which opens with the same words, wa-wudi'a al-kitab, and shows the guilty afraid of what it holds: what is this book that leaves nothing small or great without counting it? And from complete justice and fairness, he adds, the doer is told: read your book; your own self suffices against you today as a reckoner (17:14). In that verse the reader of the record is the one who wrote it.",
            "bn": "সা'দী বলেন, আমলের কিতাব ও তার খাতা রাখা হবে, খুলে মেলে ধরা হবে, যাতে তার ভেতরের নেকি আর গুনাহ পড়া যায়। তিনি দেখান ১৮:৪৯ আয়াত, যার শুরুও একই শব্দে, ওয়া উদিআল কিতাব। সেখানে অপরাধীরা কিতাবে যা আছে তা দেখে ভয়ে কাঁপে আর বলে: এ কেমন কিতাব, ছোট-বড় কিছুই বাদ দেয়নি, সব গুনে রেখেছে! সা'দী আরও বলেন, পূর্ণ ইনসাফ আর ন্যায্যতার দাবি থেকেই আমলকারীকে বলা হবে: তোমার কিতাব পড়ো, আজ তোমার হিসাব নেওয়ার জন্য তুমি নিজেই যথেষ্ট (১৭:১৪)। সে আয়াতে আমলনামা যে পড়ছে, সে-ই তা লিখেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Messengers Asked, Nations Answered",
          "bn": "রাসূলদের প্রশ্ন, উম্মতের জবাব"
        },
        "p": [
          {
            "en": "Wa-ji'a bi-n-nabiyyina wa-sh-shuhada': and the prophets and the witnesses were brought. At-Tabari says the prophets are brought so that their Lord may ask them what their nations answered when Allah's message reached them; al-Qurtubi and the Muyassar say the same. Ibn Kathir, through Ibn 'Abbas, has the prophets themselves bear witness against the nations that they conveyed Allah's messages. As-Sa'di joins the two: they are brought to be asked about the conveying and about their nations, and to testify against them.",
            "bn": "ওয়া জীআ বিন-নাবিয়্যীনা ওয়াশ-শুহাদা: আর নবী ও সাক্ষীদের আনা হলো। তাবারী বলেন, নবীদের আনা হবে যাতে তাঁদের রব জিজ্ঞেস করেন, আল্লাহর বার্তা পৌঁছানোর পর তাঁদের উম্মত কী জবাব দিয়েছিল। কুরতুবী ও মুয়াসসারও একই কথা বলেন। ইবন কাসীর ইবন আব্বাস (রাঃ)-এর সূত্রে বলেন, নবীরা নিজেরাই উম্মতের বিরুদ্ধে সাক্ষ্য দেবেন যে তাঁরা আল্লাহর বার্তা পৌঁছে দিয়েছিলেন। সা'দী দুটি কথা এক করেন: তাঁদের আনা হবে বার্তা পৌঁছানো আর উম্মতের ব্যাপারে জিজ্ঞাসার জন্য, আবার উম্মতের বিরুদ্ধে সাক্ষ্য দেওয়ার জন্যও।"
          },
          {
            "en": "At-Tabari is firm on the witnesses. They are the Ummah of Muhammad ﷺ, whom their Lord calls to testify for the messengers that they conveyed His message when their nations deny it. He cites 2:143, that you may be witnesses over mankind and the Messenger a witness over you, and Ibn 'Abbas's report that they testify for the messengers to the conveying and to the nations' denial. Al-Qurtubi gives this reading first, al-Baghawi gives it from Ibn 'Abbas, and the Muyassar says their testimony establishes the proof against the nations.",
            "bn": "সাক্ষীদের ব্যাপারে তাবারী দৃঢ়। তাঁর মতে এরা মুহাম্মাদ ﷺ-এর উম্মত। আগের উম্মতেরা যখন অস্বীকার করবে যে রাসূলেরা তাদের কাছে বার্তা পৌঁছেছিলেন, তখন রব এই উম্মতকে ডাকবেন রাসূলদের পক্ষে সাক্ষ্য দিতে। তিনি দলিল আনেন ২:১৪৩ থেকে: যাতে তোমরা মানুষের উপর সাক্ষী হও, আর রাসূল হন তোমাদের উপর সাক্ষী। সঙ্গে ইবন আব্বাস (রাঃ)-এর বর্ণনা: তারা রাসূলদের পক্ষে সাক্ষ্য দেবে যে বার্তা পৌঁছানো হয়েছিল, আর উম্মতেরা তাঁদের মিথ্যা বলেছিল। কুরতুবী এ পাঠটিই প্রথমে আনেন, বাগাভী আনেন ইবন আব্বাস (রাঃ)-এর সূত্রে। মুয়াসসার বলেন, তাদের সাক্ষ্যে উম্মতদের বিরুদ্ধে প্রমাণ প্রতিষ্ঠিত হবে।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a narration to the witnesses. A general one, not tied to this verse by them, is in al-Bukhari's Sahih (4487), from Abu Sa'id al-Khudri: Noah will be called on the Day of Resurrection and say, Here I am at Your service, my Lord. Allah will ask, Did you convey? He will say, Yes. His nation will be asked, Did he convey to you? They will say, No warner came to us. He will be asked, Who testifies for you? He will say, Muhammad and his Ummah. So you will testify that he conveyed. It closes with 2:143.",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীর সাক্ষীদের প্রসঙ্গে কোনো হাদীস জুড়ে দেয়নি। তবে একটি সাধারণ বর্ণনা আছে, যাকে তাঁরা এ আয়াতের সঙ্গে যুক্ত করেননি। বুখারীর সহীহ গ্রন্থে (৪৪৮৭) আবু সাঈদ খুদরী (রাঃ)-এর সূত্রে: কিয়ামতের দিন নূহ (আঃ)-কে ডাকা হবে। তিনি বলবেন, হে আমার রব, আমি হাজির, আপনার খেদমতে। আল্লাহ জিজ্ঞেস করবেন, তুমি কি পৌঁছে দিয়েছ? তিনি বলবেন, হ্যাঁ। তাঁর উম্মতকে জিজ্ঞেস করা হবে, তিনি কি তোমাদের কাছে পৌঁছে দিয়েছেন? তারা বলবে, আমাদের কাছে কোনো সতর্ককারী আসেনি। তাঁকে বলা হবে, তোমার পক্ষে কে সাক্ষ্য দেবে? তিনি বলবেন, মুহাম্মাদ ও তাঁর উম্মত। তখন তোমরা সাক্ষ্য দেবে যে তিনি পৌঁছে দিয়েছিলেন। বর্ণনাটি শেষ হয় ২:১৪৩ আয়াত দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Martyrs, Angels, Limbs",
          "bn": "শহীদ, ফেরেশতা, অঙ্গপ্রত্যঙ্গ"
        },
        "p": [
          {
            "en": "A second reading takes ash-shuhada' as the martyrs. At-Tabari gives it from as-Suddi, those martyred in obedience to Allah, and al-Qurtubi adds from him that they testify for whoever defended Allah's religion. At-Tabari sets it aside as carrying little meaning here, because the next words, and judgement was given between them, show the summons was for judging between prophets and their nations. A third reading names the recording angels: Ibn Kathir, Ibn Zayd in al-Qurtubi and 'Ata' in al-Baghawi, with 50:21 quoted alongside in the last two.",
            "bn": "দ্বিতীয় এক পাঠে আশ-শুহাদা মানে শহীদগণ। তাবারী এ মত আনেন সুদ্দীর সূত্রে: যারা আল্লাহর আনুগত্যের পথে শহীদ হয়েছেন। কুরতুবী সুদ্দীর সূত্রেই যোগ করেন, তাঁরা সাক্ষ্য দেবেন তাদের পক্ষে, যারা আল্লাহর দ্বীন রক্ষায় লড়েছে। তাবারী এ মত সরিয়ে রাখেন। তাঁর মতে এখানে এর তেমন অর্থ নেই, কারণ পরের কথা, তাদের মাঝে ফয়সালা করা হলো, দেখায় যে ডাকা হয়েছিল নবী আর তাঁদের উম্মতের মাঝে ফয়সালার জন্য। তৃতীয় পাঠে সাক্ষী হলেন আমল লেখার দায়িত্বে থাকা ফেরেশতারা। এ মত ইবন কাসীরের, কুরতুবীতে ইবন যায়দের, বাগাভীতে আতার। শেষের দুই জায়গায় পাশে ৫০:২১ আয়াত উদ্ধৃত হয়েছে।"
          },
          {
            "en": "As-Sa'di widens the list to the angels, the limbs and the earth. Ma'arif al-Qur'an gathers everyone: the prophets, with 4:41; the angels, with 50:21; the Prophet's followers, with 22:78; a person's own limbs, with 36:65. The disagreement stands as the sources leave it. What the verse does not do is hand anyone a verdict now. It speaks of witnesses on that Day about messages conveyed. It licenses nothing against any living person or community today, and makes no believer the judge of anyone's end.",
            "bn": "সা'দী তালিকাটা আরও বড় করেন: ফেরেশতা, মানুষের অঙ্গপ্রত্যঙ্গ আর মাটি। মাআরিফুল কুরআন সবাইকে এক জায়গায় আনে: নবীগণ, ৪:৪১ দিয়ে; ফেরেশতারা, ৫০:২১ দিয়ে; নবী ﷺ-এর অনুসারীরা, ২২:৭৮ দিয়ে; আর মানুষের নিজের হাত-পা, ৩৬:৬৫ দিয়ে। তাফসীরগুলো মতভেদটা যেভাবে রেখেছে, এখানেও সেভাবেই থাকল। তবে একটা কাজ আয়াত করে না: আজ কারও হাতে রায় তুলে দেয় না। আয়াত বলছে সেদিনের সাক্ষীদের কথা, বার্তা পৌঁছানোর ব্যাপারে। আজ জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না, আর কোনো মুমিনকে অন্যের পরিণামের বিচারকও বানায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Shaved, Nothing Added",
          "bn": "কমানো নেই, বাড়ানো নেই"
        },
        "p": [
          {
            "en": "Wa-qudiya baynahum bi-l-haqq: and judgement was given between them with truth. Who them refers to is read two ways. At-Tabari says between the prophets and their nations, and that judging with truth means no one is made to carry another's sin and no soul is punished except for what it earned. The Muyassar says between the servants, with complete justice. Ibn Kathir glosses bi-l-haqq as with justice; al-Qurtubi, as with truthfulness and justice.",
            "bn": "ওয়া কুদিয়া বাইনাহুম বিল-হাক: আর তাদের মাঝে হকের সঙ্গে ফয়সালা করা হলো। তাদের বলতে কাদের বোঝানো হয়েছে, তা দুই ভাবে পড়া হয়। তাবারী বলেন, নবী আর তাঁদের উম্মতের মাঝে। তাঁর ব্যাখ্যায় হকের সঙ্গে ফয়সালা মানে একজনের গুনাহ আরেকজনের ঘাড়ে চাপানো হবে না, আর কাউকে তার নিজের কামাইয়ের বাইরে শাস্তি দেওয়া হবে না। মুয়াসসার বলেন, বান্দাদের মাঝে, পূর্ণ ইনসাফের সঙ্গে। ইবন কাসীর বিল-হাক অর্থ করেন ইনসাফের সঙ্গে, আর কুরতুবী করেন সত্য ও ইনসাফের সঙ্গে।"
          },
          {
            "en": "Wa-hum la yuzlamun: and they will not be wronged. Al-Qurtubi quotes Sa'id ibn Jubayr: nothing is taken from their good deeds and nothing added to their bad ones; al-Baghawi and the Muyassar say the same. Ibn Kathir sets beside it 21:47, the just balances that bring even a mustard seed's weight, and 4:40, Allah does not wrong an atom's weight and multiplies a good deed. As-Sa'di gives the ground: this reckoning comes from One who encompasses everything and knows the measure of each deed and what it deserves.",
            "bn": "ওয়া হুম লা ইউযলামূন: আর তাদের উপর যুলম করা হবে না। কুরতুবী সাঈদ ইবন জুবায়রের কথা আনেন: তাদের নেকি থেকে কিছু কমানো হবে না, গুনাহের সঙ্গে কিছু বাড়ানো হবে না। বাগাভী ও মুয়াসসারও একই কথা বলেন। ইবন কাসীর এর পাশে রাখেন ২১:৪৭, যেখানে ন্যায়ের দাঁড়িপাল্লা সরিষার দানা পরিমাণ আমলও হাজির করবে, আর ৪:৪০, যেখানে আল্লাহ অণু পরিমাণও যুলম করেন না এবং নেকিকে বহুগুণ করেন। সা'দী কারণটা বলেন: এ হিসাব আসছে এমন সত্তার কাছ থেকে, যিনি সবকিছু ঘিরে আছেন, প্রতিটি আমলের ওজন আর তার প্রাপ্য প্রতিদান জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Pages Still Being Written",
          "bn": "পাতাগুলো এখনো লেখা হচ্ছে"
        },
        "p": [
          {
            "en": "The verse speaks of that Day mostly in the past tense, as if it were already done, and it reaches the listener while it is not. The book that will be placed is still being written, and the hours it will read are still in hand. Two things stand out from the sources above. No good deed is too small to be counted, and no wrong will be laid on someone who did not do it. The fear the verse leaves is of a person's own pages, not of an unfair court.",
            "bn": "আয়াত সেদিনের কথা বলে বেশিরভাগ অতীত কালের ক্রিয়ায়, যেন সব ঘটে গেছে। অথচ শ্রোতার কাছে আয়াতটি পৌঁছায় এমন সময়ে, যখন তা ঘটেনি। যে কিতাব রাখা হবে, তা এখনো লেখা হচ্ছে। যে সময়গুলো সেখানে পড়া হবে, সেগুলো এখনো হাতে আছে। উপরের তাফসীরগুলো থেকে দুটি কথা পরিষ্কার। কোনো নেক কাজই গোনার বাইরে থাকার মতো ছোট নয়। আর যে অন্যায় কেউ করেনি, তা তার ঘাড়ে চাপানো হবে না। আয়াত যে ভয় রেখে যায়, তা নিজের পাতাগুলোর ভয়, অন্যায় বিচারের ভয় নয়।"
          }
        ]
      }
    ]
  },
  "39:71": {
    "sections": [
      {
        "h": {
          "en": "Driven, Not Walking",
          "bn": "হেঁটে নয়, তাড়া খেয়ে"
        },
        "p": [
          {
            "en": "Wa-siqa alladhina kafaru ila jahannama zumara: and those who disbelieved will be driven to Hell in groups. Al-Qurtubi reads it as the working out of the verse before it, in which every soul is paid in full for what it did: the one who disbelieved is driven to the Fire and the believer to Paradise. As-Sa'di frames it from another side. Allah had gathered His servants together in creation, provision, this world and the standing of Resurrection; at the recompense He separated them, as they had separated here by faith and disbelief, mindfulness and wickedness.",
            "bn": "ওয়া সীকাল্লাযীনা কাফারূ ইলা জাহান্নামা যুমারা: আর যারা কুফরি করেছে, তাদের দলে দলে জাহান্নামের দিকে হাঁকিয়ে নেওয়া হবে। কুরতুবী আয়াতটিকে তার ধারাবাহিকতার ভেতরে বসান। আগের আয়াত কথা দিয়েছিল, প্রত্যেক প্রাণ তার আমলের পুরো প্রতিফল পাবে। এ আয়াত সেই কথারই বিস্তার: কাফিরকে হাঁকিয়ে নেওয়া হবে আগুনের দিকে, মুমিনকে জান্নাতের দিকে। সা'দী একই কথা বলেন অন্য দিক থেকে। আল্লাহ তাঁর বান্দাদের এক জায়গায় জড়ো করেছিলেন সৃষ্টিতে, রিজিকে, দুনিয়ার জীবনে, আবার কিয়ামতের ময়দানেও। প্রতিফলের সময় তিনি তাদের আলাদা করে দিলেন, ঠিক যেমন দুনিয়ায় তারা আলাদা হয়ে গিয়েছিল ঈমান আর কুফরে, তাকওয়া আর পাপাচারে।"
          },
          {
            "en": "The verb is passive, and the commentators say what kind of driving it is. Ibn Kathir calls it a violent driving, with rebuke, threat and menace, and reads it beside 52:13, the Day they are shoved into the fire of Hell with a shove, which he explains as being pushed towards it. He adds that they go thirsty, citing 19:85 and 19:86, where the mindful are gathered to the Most Merciful as a delegation and the guilty are driven to Hell as herds are driven to water. Al-Baghawi too glosses the driving as violent.",
            "bn": "ক্রিয়াটি কর্মবাচ্যে, আর কেমন সেই হাঁকিয়ে নেওয়া, তা তাফসীরকারেরা বলে দেন। ইবন কাসীরের ভাষায় এটা কঠোর তাড়না, সঙ্গে ধমক, হুমকি আর শাসানি। তিনি একে পড়েন ৫২:১৩ আয়াতের পাশে, যেদিন তাদের ধাক্কা দিয়ে জাহান্নামের আগুনের দিকে ঠেলে দেওয়া হবে। তাঁর ব্যাখ্যায় এর মানে, তাদের সেদিকে ঠেলে নেওয়া হবে। তিনি আরও বলেন, তারা তখন তৃষ্ণার্ত। প্রমাণ হিসেবে আনেন ১৯:৮৫ ও ১৯:৮৬, যেখানে মুত্তাকীদের দয়াময়ের কাছে আনা হবে সম্মানিত প্রতিনিধিদলের মতো, আর অপরাধীদের জাহান্নামের দিকে হাঁকানো হবে যেভাবে পশুপাল পানির ঘাটে হাঁকানো হয়। বাগাভীও এই হাঁকানোকে বলেন কঠোর তাড়না।"
          },
          {
            "en": "Ibn Kathir completes the picture from 17:97: in that state they are deaf, dumb and blind, and some of them walk on their faces. As-Sa'di describes the driving in harder terms still. The zabaniya, harsh and severe, strike them with painful whips, towards the worst of prisons and the most dreadful of places, a Hell that has gathered every punishment and from which every joy has gone. He explains the shoving of 52:13 by their refusal to enter. Nobody walks towards that gate willingly, and that is why they must be driven.",
            "bn": "ইবন কাসীর ছবিটা পূর্ণ করেন ১৭:৯৭ আয়াত দিয়ে। সেই অবস্থায় তারা বধির, বোবা ও অন্ধ, আর তাদের কেউ কেউ হাঁটবে মুখের উপর ভর দিয়ে। সা'দীর বর্ণনা আরও কঠিন। রূঢ় ও কঠোর যাবানিয়া ফেরেশতারা যন্ত্রণাদায়ক চাবুক দিয়ে তাদের পেটাতে পেটাতে নিয়ে যাবে সবচেয়ে নিকৃষ্ট কারাগারে, সবচেয়ে ভয়াবহ জায়গায়। সে এমন জাহান্নাম, যেখানে সব রকমের শাস্তি জমা হয়েছে আর সব আনন্দ বিদায় নিয়েছে। ৫২:১৩ আয়াতের ধাক্কা দেওয়ার কারণও তিনি বলে দেন: তারা ভেতরে ঢুকতে রাজি হবে না। ওই দরজার দিকে কেউ স্বেচ্ছায় হাঁটে না। তাই তাদের তাড়িয়ে নিতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Crowds That Match Their Deeds",
          "bn": "আমলের মাপে দল"
        },
        "p": [
          {
            "en": "Zumara, the word that gives the surah its name, is the plural of zumra. At-Tabari explains it as groups, group by group and party by party, and supports it with Qatada, who said simply: groups. Al-Qurtubi gives the same meaning and adds the grammarians: al-Akhfash and Abu 'Ubayda said zumar are separate groups, one following another,. He also reports, with it is said, a reading that ties the word to a sound: pushing and rebuking with a voice like the sound of a reed pipe, the mizmar.",
            "bn": "যুমারা শব্দটি থেকেই সূরার নাম আয-যুমার। এটি যুমরা শব্দের বহুবচন। তাবারী এর অর্থ করেন দল, একেক দল করে, একেক গোষ্ঠী করে। সমর্থনে তিনি আনেন কাতাদাকে, যিনি সংক্ষেপে বলেছেন: দলসমূহ। কুরতুবীও একই অর্থ দেন, সঙ্গে ব্যাকরণবিদদের কথা যোগ করেন। আখফাশ ও আবু উবাইদা বলেছেন, যুমার হলো আলাদা আলাদা দল, একটার পেছনে আরেকটা। 'বলা হয়' বলে তিনি আরেকটি ব্যাখ্যাও আনেন, যা শব্দটিকে একটা আওয়াজের সাথে জুড়ে দেয়: বাঁশির সুরের মতো শব্দে ধাক্কা আর ধমক। আরবিতে বাঁশিকে বলে মিযমার।"
          },
          {
            "en": "Al-Baghawi says the groups come one after another, each nation by itself. As-Sa'di looks at who walks with whom. Each group goes with the group whose deeds suit it and whose striving resembles its own, and he adds what the march sounds like: they curse one another and disown one another. The same word returns two verses later, in 39:73, for a very different crowd, and the article on that verse covers how the two scenes mirror each other.",
            "bn": "বাগাভী বলেন, দলগুলো আসবে একটার পর একটা, প্রত্যেক উম্মত আলাদাভাবে। সা'দী দেখেন কে কার সাথে হাঁটছে। প্রত্যেক দল যাবে সেই দলের সাথে, যাদের আমল তার আমলের মানানসই, যাদের চেষ্টা তার চেষ্টার মতো। মিছিলটা কেমন শোনায়, তাও তিনি বলেন: তারা একে অপরকে লানত করবে, একে অপরের সাথে সম্পর্ক অস্বীকার করবে। দুই আয়াত পরে, ৩৯:৭৩ আয়াতে, শব্দটি আবার আসে, একেবারে ভিন্ন এক দলের জন্য। দুই দৃশ্য কীভাবে একে অপরের প্রতিচ্ছবি, সে আলোচনা আছে ওই আয়াতের প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Gates Shut Until Arrival",
          "bn": "পৌঁছানো পর্যন্ত বন্ধ দরজা"
        },
        "p": [
          {
            "en": "Hatta idha ja'uha futihat abwabuha: until, when they reach it, its gates are opened. At-Tabari, al-Muyassar and al-Baghawi all give the number: its seven gates. Al-Qurtubi says the same and refers back to his commentary on al-Hijr, the surah in which the Qur'an says Hell has seven gates (15:44). Al-Muyassar names who opens them, the keepers placed in charge of Hell. Al-Baghawi adds one detail that shapes the whole scene: the gates had been closed before that. Nothing stood open and waiting for this crowd; the gates opened only when it arrived.",
            "bn": "হাত্তা ইযা জা'ঊহা ফুতিহাত আবওয়াবুহা: শেষে যখন তারা সেখানে পৌঁছবে, তার দরজাগুলো খুলে দেওয়া হবে। তাবারী, মুয়াসসার ও বাগাভী তিনজনই সংখ্যাটা বলে দেন: তার সাতটি দরজা। কুরতুবীও তাই বলেন, আর পাঠককে ফিরিয়ে দেন সূরা আল-হিজরের তাফসীরে, যেখানে কুরআন বলেছে জাহান্নামের সাতটি দরজা (১৫:৪৪)। দরজা কারা খোলে, মুয়াসসার তা জানান: জাহান্নামের দায়িত্বে নিযুক্ত রক্ষীরা। বাগাভী এমন একটা তথ্য যোগ করেন, যা পুরো দৃশ্যটাকে বদলে দেয়: এর আগে দরজাগুলো বন্ধ ছিল। এই দলের জন্য কিছুই খোলা অবস্থায় অপেক্ষা করছিল না। তারা পৌঁছানোর পরই দরজা খুলেছে।"
          },
          {
            "en": "Why at that moment? Ibn Kathir says that as soon as they arrive the gates are opened quickly, to hasten their punishment upon them. Al-Qurtubi makes a grammatical point: futihat is the answer to idha, the main clause the sentence was waiting for, so the arrival and the opening follow each other directly. In 39:73 the verse about Paradise repeats the same sentence with one added letter, wa, before futihat, and the commentators read much into that difference. The article on that verse takes it up, and it is not retold here.",
            "bn": "ঠিক ওই মুহূর্তেই কেন? ইবন কাসীর বলেন, তারা পৌঁছানো মাত্র দরজাগুলো দ্রুত খুলে দেওয়া হয়, যাতে তাদের শাস্তি তাড়াতাড়ি শুরু হয়। কুরতুবী একটা ব্যাকরণের কথা তোলেন। ফুতিহাত শব্দটি ইযা-র জবাব, অর্থাৎ বাক্যটি যে মূল অংশের অপেক্ষায় ছিল, এটাই সেই অংশ। তাই পৌঁছানো আর খুলে যাওয়া আসে একটার ঠিক পরেই আরেকটা। ৩৯:৭৩ আয়াতে জান্নাতের বর্ণনায় একই বাক্য আবার আসে, শুধু ফুতিহাত-এর আগে একটি বাড়তি অক্ষর, ওয়াও। এই পার্থক্য থেকে তাফসীরকারেরা অনেক কিছু বের করেছেন। ওই আয়াতের প্রবন্ধে সে আলোচনা আছে, এখানে তার পুনরাবৃত্তি করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Welcome Turned Inside Out",
          "bn": "উল্টে যাওয়া আপ্যায়ন"
        },
        "p": [
          {
            "en": "As-Sa'di reads the opening with a hard irony. The gates are opened lahum, for them, he says: for their arrival, and as qira, the hospitality laid out for a guest who comes to stay. Then wa-qala lahum khazanatuha, and its keepers say to them. In as-Sa'di's words the keepers speak congratulating them on everlasting misery and endless punishment, and rebuking them for the deeds that brought them to this dreadful place. The language of a host greeting guests is used here for its opposite.",
            "bn": "সা'দী দরজা খোলাটাকে পড়েন কঠিন এক বিদ্রূপ হিসেবে। তিনি বলেন, দরজা খোলা হয় লাহুম, তাদের জন্য: তাদের আগমনের জন্য, আর কিরা হিসেবে। কিরা হলো সেই আপ্যায়ন, যা থাকতে আসা মেহমানের সামনে সাজিয়ে দেওয়া হয়। তারপর ওয়া কালা লাহুম খাযানাতুহা: আর তার রক্ষীরা তাদের বলবে। সা'দীর ভাষায় রক্ষীরা কথা বলে তাদের চিরস্থায়ী দুর্ভাগ্য আর অন্তহীন শাস্তির জন্য অভিনন্দন জানিয়ে, আর যে আমল তাদের এই ভয়ংকর জায়গায় পৌঁছে দিয়েছে, তার জন্য ভর্ৎসনা করে। মেহমানকে স্বাগত জানানোর ভাষা এখানে ব্যবহার হচ্ছে ঠিক তার উল্টো অর্থে।"
          },
          {
            "en": "Who are the keepers? At-Tabari glosses khazanatuha as its custodians, those who manage it. Al-Qurtubi notes that the singular is khazin, on the same pattern as sadin and sadana, the custodians of a shrine. Ibn Kathir says they are from the zabaniya, harsh in manner and severe in strength. On the tone of what they say, the commentators agree. Al-Qurtubi and al-Baghawi call it taqri' and tawbikh, reproach and rebuke, and Ibn Kathir adds tankil, the kind of treatment that makes an example of someone. Al-Muyassar gives the rebuke words of its own: how could you disobey Allah and deny that He alone is the true God?",
            "bn": "রক্ষীরা কারা? তাবারী খাযানাতুহা শব্দের অর্থ করেন তার তত্ত্বাবধায়ক, যারা তা পরিচালনা করে। কুরতুবী জানান, এর একবচন খাযিন, ঠিক যেমন সাদিন থেকে সাদানা, অর্থাৎ উপাসনালয়ের রক্ষণাবেক্ষণকারী। ইবন কাসীর বলেন, তারা যাবানিয়াদের অন্তর্ভুক্ত, স্বভাবে রূঢ়, শক্তিতে প্রবল। তারা যে সুরে কথা বলে, সে বিষয়ে তাফসীরকারেরা একমত। কুরতুবী ও বাগাভী একে বলেন তাকরী' ও তাওবীখ, অর্থাৎ তিরস্কার ও ভর্ৎসনা। ইবন কাসীর এর সাথে যোগ করেন তানকীল, এমন আচরণ যা কাউকে অন্যদের জন্য দৃষ্টান্ত বানিয়ে দেয়। মুয়াসসার ধমকটা নিজের ভাষায় তুলে ধরেন: তোমরা কীভাবে আল্লাহর নাফরমানি করলে, আর অস্বীকার করলে যে তিনিই একমাত্র সত্য ইলাহ?"
          }
        ]
      },
      {
        "h": {
          "en": "Messengers You Could Have Asked",
          "bn": "যাঁদের কাছে শেখা যেত"
        },
        "p": [
          {
            "en": "A-lam ya'tikum rusulun minkum: did there not come to you messengers from among you? Ibn Kathir explains minkum as of your own kind, so that you could speak with them and learn from them. As-Sa'di says the same and adds that they knew these messengers, knew their truthfulness, and were able to receive from them. Al-Baghawi glosses it as from yourselves. The weight of from among you is that nothing stood in the way. The messengers were people they could talk to, whom they knew, and from whom they could have learned.",
            "bn": "আলাম ইয়া'তিকুম রুসুলুম মিনকুম: তোমাদের মধ্য থেকেই কি তোমাদের কাছে রসূলেরা আসেননি? ইবন কাসীর মিনকুম-এর ব্যাখ্যা দেন: তোমাদেরই জাতের মানুষ, যাতে তোমরা তাঁদের সাথে কথা বলতে আর তাঁদের কাছ থেকে শিখতে পারো। সা'দীও একই কথা বলেন, সঙ্গে যোগ করেন: তোমরা তাঁদের চিনতে, তাঁদের সত্যবাদিতাও জানতে, আর তাঁদের কাছ থেকে গ্রহণ করার সুযোগ তোমাদের ছিল। বাগাভী অর্থ করেন, তোমাদের নিজেদের মধ্য থেকে। 'তোমাদের মধ্য থেকে' কথাটার ভার এখানেই: পথে কোনো বাধা ছিল না। রসূলেরা ছিলেন এমন মানুষ, যাঁদের সাথে কথা বলা যেত, যাঁদের তারা চিনত, যাঁদের কাছে শেখা যেত।"
          },
          {
            "en": "Yatluna 'alaykum ayati rabbikum: reciting to you the verses of your Lord. At-Tabari takes the verses as the Book of Allah sent down to His messengers, and the proofs He sent them with to their nations. Al-Qurtubi says they are the books revealed to the prophets. Ibn Kathir explains the reciting as establishing arguments and proofs against them that what the messengers called to was true. As-Sa'di speaks of the verses Allah sent them with, which point to certain truth through the clearest of proofs. In each reading the recitation is an argument already laid before them.",
            "bn": "ইয়াতলূনা আলাইকুম আয়াতি রাব্বিকুম: যাঁরা তোমাদের কাছে তোমাদের রবের আয়াত পড়ে শোনাতেন। তাবারীর মতে আয়াত মানে আল্লাহর কিতাব, যা তিনি তাঁর রসূলদের উপর নাযিল করেছেন, আর সেই সব প্রমাণ, যা দিয়ে তিনি রসূলদের তাঁদের উম্মতের কাছে পাঠিয়েছেন। কুরতুবী বলেন, নবীদের উপর নাযিল হওয়া কিতাবসমূহ। ইবন কাসীরের ব্যাখ্যায় পড়ে শোনানো মানে তাদের সামনে যুক্তি ও প্রমাণ দাঁড় করানো যে রসূলদের দাওয়াত সত্য। সা'দী বলেন সেই আয়াতের কথা, যা দিয়ে আল্লাহ রসূলদের পাঠিয়েছেন, যা সবচেয়ে স্পষ্ট প্রমাণে নিশ্চিত সত্যের দিকে নির্দেশ করে। প্রতিটি ব্যাখ্যাতেই তিলাওয়াত মানে এমন এক যুক্তি, যা আগেই তাদের সামনে পেশ করা হয়েছিল।"
          },
          {
            "en": "Wa-yundhirunakum liqa'a yawmikum hadha: and warning you of the meeting of this Day of yours. At-Tabari offers two readings: they warned you of what you meet on this Day, or, he says it may also mean, they warned you that you would come to this Day. Ibn Kathir has them warn of the evil of this Day. As-Sa'di draws out what the warning demanded: that they follow the messengers and guard against this Day's punishment by being mindful of Allah, though their condition had been the opposite. The same exchange appears in 67:8 and 67:9.",
            "bn": "ওয়া ইউনযিরূনাকুম লিকা'আ ইয়াওমিকুম হাযা: আর তোমাদের এই দিনের সাক্ষাৎ সম্পর্কে তোমাদের সতর্ক করতেন। তাবারী দুটি ব্যাখ্যা দেন। এক, এই দিনে তোমরা যার মুখোমুখি হবে, সে বিষয়ে তাঁরা সতর্ক করতেন। দুই, তাঁর ভাষায় এমন অর্থও হতে পারে যে তোমরা একদিন এই দিনে এসে পৌঁছবে, সে বিষয়ে তাঁরা সতর্ক করতেন। ইবন কাসীরের ব্যাখ্যায় তাঁরা সতর্ক করতেন এই দিনের অনিষ্ট সম্পর্কে। সা'দী দেখান, এই সতর্কবাণী তাদের কাছে কী দাবি করেছিল: রসূলদের অনুসরণ করা, আর তাকওয়া অবলম্বন করে এই দিনের শাস্তি থেকে বাঁচা। অথচ তাদের অবস্থা ছিল ঠিক উল্টো। একই কথোপকথন আছে ৬৭:৮ ও ৬৭:৯ আয়াতেও।"
          }
        ]
      },
      {
        "h": {
          "en": "Yes, Followed by But",
          "bn": "হ্যাঁ, তারপর কিন্তু"
        },
        "p": [
          {
            "en": "Qalu bala: they will say, yes. Bala is the answer that affirms a negative question: did they not come? Yes, they did. Al-Qurtubi calls it their admission that the proof had been established against them. Al-Muyassar and as-Sa'di both describe them as saying it while acknowledging their sin, and as-Sa'di fills in the rest of their answer: the messengers of our Lord came to us with His signs and clear proofs, explained to us as fully as could be, and warned us of this Day. Nobody in the crowd claims the message failed to reach them.",
            "bn": "কালূ বালা: তারা বলবে, হ্যাঁ। না-বোধক প্রশ্নের জবাবে হ্যাঁ বোঝাতে আরবিতে বালা বলা হয়: তাঁরা কি আসেননি? হ্যাঁ, এসেছিলেন। কুরতুবী একে বলেন তাদের স্বীকারোক্তি যে তাদের বিরুদ্ধে প্রমাণ পূর্ণ হয়ে গিয়েছিল। মুয়াসসার ও সা'দী দুজনেই বলেন, তারা কথাটা বলবে নিজেদের গুনাহ স্বীকার করে। সা'দী তাদের জবাবের বাকিটাও তুলে ধরেন: আমাদের রবের রসূলেরা তাঁর আয়াত আর স্পষ্ট প্রমাণ নিয়ে আমাদের কাছে এসেছিলেন, যতটা খুলে বলা সম্ভব ততটাই খুলে বলেছিলেন, আর এই দিন সম্পর্কে সতর্ক করেছিলেন। সেই ভিড়ের কেউ দাবি করে না যে বার্তা তার কাছে পৌঁছায়নি।"
          },
          {
            "en": "Wa-lakin haqqat kalimatu al-'adhabi 'ala al-kafirin: but the word of punishment has come due upon the disbelievers. Al-Baghawi glosses haqqat as wajabat, became binding, and he and al-Qurtubi identify the word as Allah's statement, I will surely fill Hell with jinn and people all together, which al-Baghawi locates at 11:119. At-Tabari gives their sentence as: Allah's word, that His punishment is for those who disbelieve in Him, has become binding upon us because of our disbelief. He brings Qatada, who said of this clause: by their deeds.",
            "bn": "ওয়া লাকিন হাক্কাত কালিমাতুল আযাবি আলাল কাফিরীন: কিন্তু কাফিরদের উপর শাস্তির বাণী অবধারিত হয়ে গেছে। বাগাভী হাক্কাত-এর অর্থ করেন ওয়াজাবাত, অর্থাৎ অনিবার্য হয়ে গেছে। সেই বাণী কোনটি, বাগাভী ও কুরতুবী দুজনেই তা চিহ্নিত করেন: আল্লাহর এই ঘোষণা যে, আমি অবশ্যই জিন ও মানুষ সবাইকে দিয়ে জাহান্নাম পূর্ণ করব। বাগাভী এর স্থান দেখান ১১:১১৯ আয়াতে। তাবারী তাদের কথাটা এভাবে বলেন: আল্লাহর বাণী, যে তাঁর শাস্তি তাঁকে অস্বীকারকারীদের জন্য, আমাদের কুফরের কারণে আমাদের উপর অনিবার্য হয়ে গেছে। এর সমর্থনে তিনি আনেন কাতাদাকে, যিনি এই অংশ সম্পর্কে বলেছেন: তাদের আমলের কারণে।"
          },
          {
            "en": "Ibn Kathir paraphrases the reply differently: but we denied them and opposed them, because of the wretchedness that had gone ahead for us, which we deserved, since we turned from truth to falsehood. His reading brings what was written beforehand into their words, and still ties it to their own turning away. As-Sa'di puts the weight on the cause: by reason of their disbelief the word became binding on them, the word that stands against everyone who disbelieves in Allah's signs and rejects what the messengers brought. Each commentator's reading stands as he gave it.",
            "bn": "ইবন কাসীর জবাবটা অন্যভাবে খুলে বলেন: কিন্তু আমরা তাঁদের মিথ্যা বলেছি, তাঁদের বিরোধিতা করেছি, কারণ আমাদের জন্য আগে থেকেই দুর্ভাগ্য নির্ধারিত হয়ে ছিল। সেটা আমাদের প্রাপ্যই ছিল, কেননা আমরা সত্য ছেড়ে বাতিলের দিকে ফিরে গিয়েছিলাম। তাঁর ব্যাখ্যায় আগে থেকে লেখা থাকার কথাটা তাদের মুখে আসে, তবু তা বাঁধা থাকে তাদের নিজেদের মুখ ফিরিয়ে নেওয়ার সাথে। সা'দী জোর দেন কারণের উপর: তাদের কুফরের কারণেই শাস্তির বাণী তাদের উপর অনিবার্য হয়েছে। এই বাণী প্রযোজ্য প্রত্যেক সেই ব্যক্তির উপর, যে আল্লাহর আয়াত অস্বীকার করে আর রসূলদের আনা বার্তা প্রত্যাখ্যান করে। প্রত্যেক তাফসীরকারের ব্যাখ্যা থাকুক তিনি যেভাবে দিয়েছেন সেভাবেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Confession Too Late",
          "bn": "দেরিতে আসা স্বীকারোক্তি"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the scene beside 67:8 to 67:11, where the same question meets the same yes, followed by: had we only listened or used our reason, we would not be among the people of the Blaze. He says they turn on themselves with blame and regret, and so they confess their sin; then comes away with the people of the Blaze, which he explains as remoteness and loss for them. The admission is complete, and it no longer changes anything. The next verse, 39:72, tells them to enter the gates of Hell to remain there, and calls it the dwelling of the arrogant.",
            "bn": "ইবন কাসীর দৃশ্যটি পড়েন ৬৭:৮ থেকে ৬৭:১১ আয়াতের পাশে। সেখানেও একই প্রশ্ন, একই হ্যাঁ, তারপর এই কথা: আমরা যদি শুনতাম বা বুদ্ধি খাটাতাম, তাহলে জ্বলন্ত আগুনের বাসিন্দাদের মধ্যে থাকতাম না। ইবন কাসীর বলেন, তারা তখন নিজেদেরই দোষারোপ করবে, অনুতাপে পুড়বে, আর নিজেদের গুনাহ স্বীকার করবে। তারপর আসে: জ্বলন্ত আগুনের বাসিন্দাদের জন্য ধ্বংস। তাঁর ব্যাখ্যায় এর অর্থ, তাদের জন্য দূরত্ব আর ক্ষতি। স্বীকারোক্তি পুরোপুরি, কিন্তু তা আর কিছু বদলায় না। পরের আয়াত, ৩৯:৭২, তাদের বলে জাহান্নামের দরজা দিয়ে ঢুকে চিরকাল সেখানে থাকতে, আর জায়গাটিকে বলে অহংকারীদের ঠিকানা।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it or gives an occasion of revelation, so this article quotes neither. In the closing sequence of az-Zumar, which runs from the Horn in 39:68 to the angels around the Throne in 39:75, this verse is the moment the judgement of 39:69 is carried out on those it went against.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলোর কোনোটিই এর সাথে কোনো হাদীস যুক্ত করেনি, কোনো শানে নুযূলও উল্লেখ করেনি। তাই এ প্রবন্ধে দুটোর কোনোটিই উদ্ধৃত হয়নি। সূরা আয-যুমারের শেষ অংশের ধারা শুরু হয় ৩৯:৬৮ আয়াতে শিঙ্গায় ফুঁ দিয়ে, শেষ হয় ৩৯:৭৫ আয়াতে আরশ ঘিরে থাকা ফেরেশতাদের দিয়ে। সেই ধারায় এ আয়াত হলো সেই মুহূর্ত, যখন ৩৯:৬৯ আয়াতের বিচার যাদের বিপক্ষে গেছে, তাদের উপর রায় কার্যকর হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a List of Names",
          "bn": "নামের তালিকা নয়"
        },
        "p": [
          {
            "en": "This needs saying firmly. The verse describes those it names, the ones who disbelieved, on the Day of Judgement, after a judgement made by Allah alone with every record laid open. It licenses nothing against any living person or community. It gives no reader the right to say of a neighbour, a relative, a public figure or a whole people that they belong in this crowd. The keepers in the verse speak only after the verdict, and only on that Day. No human being stands in their place, and no one alive knows how another person's life will end.",
            "bn": "কথাটা জোর দিয়ে বলা দরকার। আয়াতটি বর্ণনা করছে কেবল তাদের, যাদের কথা সে বলছে: যারা কুফরি করেছে, বিচারের দিনে, আল্লাহর একক বিচারের পরে, যখন প্রত্যেকের আমলনামা খোলা। কোনো জীবিত মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। প্রতিবেশী, আত্মীয়, পরিচিত কোনো ব্যক্তি বা গোটা কোনো জাতি সম্পর্কে এ কথা বলার অধিকার এটি কোনো পাঠককে দেয় না যে তারা এই দলের লোক। আয়াতের রক্ষীরা কথা বলে কেবল রায়ের পরে, আর কেবল সেই দিনে। কোনো মানুষ তাদের জায়গায় দাঁড়িয়ে নেই। আর অন্য কারও জীবন কীভাবে শেষ হবে, তা কোনো জীবিত মানুষ জানে না।"
          },
          {
            "en": "What the verse does hand to the reader is the question itself, asked ahead of time. Messengers have come, their verses have been recited, and the warning of this Day has been given. Al-Qurtubi, Ibn Kathir and as-Sa'di each make the point that on that Day the proof already stands complete, and the only answer left to give is yes. The time for a different answer is now, while it can still be given in what a person does and not only in what he says.",
            "bn": "আয়াতটি পাঠকের হাতে যা তুলে দেয়, তা হলো প্রশ্নটাই, সময়ের আগে করা প্রশ্ন। রসূলেরা এসেছেন, তাঁদের আয়াত পড়ে শোনানো হয়েছে, এই দিনের সতর্কবাণীও দেওয়া হয়ে গেছে। কুরতুবী, ইবন কাসীর ও সা'দী প্রত্যেকেই দেখান, সেই দিন প্রমাণ আগেই পূর্ণ হয়ে থাকবে, আর দেওয়ার মতো জবাব বাকি থাকবে একটাই: হ্যাঁ। অন্যরকম জবাব দেওয়ার সময় এখনই, যখন তা কেবল মুখের কথায় নয়, আমল দিয়েও দেওয়া যায়।"
          }
        ]
      }
    ]
  },
  "39:73": {
    "sections": [
      {
        "h": {
          "en": "Same Verb, Opposite Roads",
          "bn": "একই ক্রিয়া, উল্টো পথ"
        },
        "p": [
          {
            "en": "Wa-siqa alladhina ittaqaw rabbahum ila al-jannati zumara: and those who were mindful of their Lord will be driven to Paradise in groups. The verse opens with the very verb that opened 39:71, where those who disbelieved were driven to Hell. Al-Qurtubi notices that one word serves both parties and then the two part ways. The people of the Fire are driven off in disgrace and humiliation, as captives and rebels are marched to prison or execution. For the people of Paradise it is their mounts that are driven, towards the abode of honour and good pleasure. How far apart, he says, the two drivings are.",
            "bn": "ওয়া সীকাল্লাযীনাত তাকাও রাব্বাহুম ইলাল জান্নাতি যুমারা: আর যারা নিজেদের রবকে ভয় করে চলত, তাদের দলে দলে জান্নাতের দিকে নিয়ে যাওয়া হবে। ৩৯:৭১ আয়াত যে ক্রিয়া দিয়ে শুরু হয়েছিল, এ আয়াতও শুরু হয়েছে ঠিক সেটি দিয়েই। সেখানে কাফিরদের হাঁকিয়ে নেওয়া হয়েছিল জাহান্নামের দিকে। কুরতুবী লক্ষ করেন, দুই দলের জন্য শব্দ একটাই, কিন্তু তারপরই পথ আলাদা। জাহান্নামিদের তাড়িয়ে নেওয়া হয় লাঞ্ছনা আর অপমানের সঙ্গে, যেভাবে বন্দি আর বিদ্রোহীদের জেলে বা বধ্যভূমিতে নেওয়া হয়। আর জান্নাতিদের বেলায় হাঁকানো হয় তাদের বাহন, সম্মান ও সন্তুষ্টির ঘরের দিকে। তাঁর কথায়, দুই হাঁকানোর মধ্যে কত বিশাল ফারাক!"
          },
          {
            "en": "At-Tabari says the same in his own way. These were driven to their dwellings in Paradise as a delegation, on noble mounts, and the others to the Fire with shoving. He brings Ibn Zayd, who read the two verses side by side and said the driving of the deniers was violence, exhaustion and pushing; then he recited 19:85, We will gather the mindful to the Most Merciful as a delegation, and said: these are the delegation of Allah. As-Sa'di calls it a driving of honour and esteem, the mindful gathered as a delegation on fine mounts.",
            "bn": "তাবারীও একই কথা বলেন নিজের ভাষায়। এদের নেওয়া হবে জান্নাতে তাদের ঠিকানার দিকে প্রতিনিধিদলের মতো, উৎকৃষ্ট বাহনে চড়িয়ে। আর অন্যদের জাহান্নামের দিকে ধাক্কা দিয়ে। তিনি ইবন যায়দের কথা আনেন, যিনি দুটি আয়াত পাশাপাশি পড়ে বলেছিলেন, অস্বীকারকারীদের হাঁকানো হবে জোর-জবরদস্তি, কষ্ট আর ধাক্কাধাক্কির মধ্যে। তারপর তিনি ১৯:৮৫ পড়েন: সেদিন আমি মুত্তাকিদের দয়াময়ের কাছে সমবেত করব প্রতিনিধিদল হিসেবে। আর বলেন, এরাই আল্লাহর প্রতিনিধিদল। সা'দীর ভাষায় এ হলো সম্মান ও মর্যাদার হাঁকানো। মুত্তাকিরা জড়ো হবে প্রতিনিধিদল হয়ে, উৎকৃষ্ট বাহনে।"
          },
          {
            "en": "The two scenes are built to be read together. In 39:71 and 39:72 the deniers reach gates that open on them, hear the keepers' rebuke, admit that messengers came, and are told to enter and remain. Here the same arrival meets a greeting. Those verses speak of the people they name on that Day; they license nothing against any living person or community, and they give no reader the right to place anyone he knows in either crowd. Each reader is asked about one person: himself.",
            "bn": "দুটি দৃশ্য সাজানো হয়েছে একসঙ্গে পড়ার জন্যই। ৩৯:৭১ ও ৩৯:৭২ আয়াতে অস্বীকারকারীরা দরজায় পৌঁছায়, দরজা তাদের সামনে খোলে, রক্ষীদের তিরস্কার শোনে, স্বীকার করে যে রাসূলরা এসেছিলেন, তারপর তাদের বলা হয় ঢুকে পড়ো, চিরকাল থাকো। আর এখানে একই পৌঁছানোর সামনে অপেক্ষা করছে অভ্যর্থনা। ওই আয়াতগুলো সেদিনের যে মানুষদের কথা বলে, কেবল তাদের কথাই বলে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না। পরিচিত কাউকে এ দলে বা ও দলে বসিয়ে দেওয়ার অধিকারও কোনো পাঠককে দেয় না। প্রত্যেক পাঠককে প্রশ্ন করা হচ্ছে একজনকে নিয়েই: নিজেকে নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Kind With Its Kind",
          "bn": "যার যার সঙ্গী, তার তার দল"
        },
        "p": [
          {
            "en": "Who are the mindful here? At-Tabari answers in practical terms: those who feared their Lord by carrying out what He made obligatory and keeping away from disobeying Him in this world, who devoted their worship to Him alone and associated nothing with Him. Al-Muyassar and as-Sa'di put it in two parts: by affirming His oneness and acting in obedience to Him. Al-Qurtubi lists the kinds of people he has in mind, martyrs, ascetics, scholars, reciters of the Qur'an and others, everyone who was mindful of Allah and worked in obedience to Him.",
            "bn": "এখানে মুত্তাকি কারা? তাবারী উত্তর দেন কাজের ভাষায়: যারা দুনিয়ায় আল্লাহর ফরজগুলো আদায় করে আর তাঁর নাফরমানি এড়িয়ে চলে রবকে ভয় করেছে, ইবাদত কেবল তাঁর জন্য খাঁটি রেখেছে, তাঁর সঙ্গে কাউকে শরীক করেনি। মুয়াসসার আর সা'দী কথাটা বলেন দুই ভাগে: তাঁর একত্ব মেনে নেওয়া, আর তাঁর আনুগত্যে আমল করা। কুরতুবী কয়েক ধরনের মানুষের নাম করেন: শহীদ, দুনিয়াবিমুখ সাধক, আলেম, কুরআনের কারী, আর এমন আরও যারা আল্লাহকে ভয় করেছে এবং তাঁর আনুগত্যে আমল করেছে।"
          },
          {
            "en": "Zumara means groups. Ibn Kathir orders them: group after group, first those brought near, then the righteous, then those who come after them, and then those after them. Each party travels with those who suit it: prophets with prophets, the truthful with their likes, martyrs with their peers, scholars with their fellows, every kind with its kind. As-Sa'di adds the mood of the march, glad and rejoicing, each group with the group whose deeds match and resemble its own. The company a person keeps on that road is set by what he did on this one.",
            "bn": "যুমারা মানে দলে দলে। ইবন কাসীর দলগুলোর একটা ক্রম দেন: একের পর এক দল। প্রথমে আল্লাহর নৈকট্যপ্রাপ্তরা, তারপর নেককাররা, তারপর তাদের পরের স্তর, তারপর তারও পরের। প্রত্যেক দল চলবে নিজের মানানসই লোকদের সঙ্গে: নবীরা নবীদের সঙ্গে, সিদ্দীকরা তাঁদের মতো লোকদের সঙ্গে, শহীদরা সমকক্ষদের সঙ্গে, আলেমরা সহকর্মীদের সঙ্গে। যার যার মতো লোক, তার তার দলে। সা'দী যোগ করেন সেই যাত্রার মেজাজ: আনন্দিত, খুশিতে ভরা, আর প্রত্যেক দল সেই দলের সঙ্গে, যাদের আমল তাদের আমলের সঙ্গে মেলে। সে পথে কে কার সঙ্গী হবে, তা ঠিক হয় এ পথে সে কী করেছে তা দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Accounts Settled Before Entry",
          "bn": "ঢোকার আগে হিসাব চুকানো"
        },
        "p": [
          {
            "en": "Hatta idha ja'uha: until, when they reach it. Ibn Kathir fills in the stretch before the gate. They arrive at the gates of Paradise after crossing the Sirat, and they are held on a bridge between Paradise and the Fire. There the wrongs that were between them in this world are settled, until they have been refined and cleansed, and only then is permission given for them to enter. Al-Qurtubi gives the same picture first from Muqatil, then notes that al-Bukhari recorded the bridge in his collection, from Abu Sa'id al-Khudri.",
            "bn": "হাত্তা ইযা জাউহা: শেষে যখন তারা সেখানে পৌঁছবে। দরজার আগের পথটুকু ইবন কাসীর খুলে বলেন। পুলসিরাত পার হয়ে তারা জান্নাতের দরজায় পৌঁছায়। তারপর তাদের আটকে রাখা হয় জান্নাত ও জাহান্নামের মাঝের এক সেতুর উপর। দুনিয়ায় তাদের পরস্পরের মধ্যে যত অন্যায় ছিল, সেখানে তার বদলা মিটিয়ে দেওয়া হয়। পুরোপুরি শুদ্ধ আর পরিষ্কার হয়ে গেলে তবেই ঢোকার অনুমতি মেলে। কুরতুবী একই ছবি দেন, প্রথমে মুকাতিলের বরাতে। তারপর জানান, বুখারী তাঁর গ্রন্থে আবু সাঈদ খুদরী (রাঃ)-এর সূত্রে সেতুর এই বর্ণনা এনেছেন।"
          },
          {
            "en": "In al-Bukhari's wording, Abu Sa'id al-Khudri reports that the Messenger of Allah ﷺ said: \"The believers, after being saved from the [Hell] Fire, will be stopped at a bridge between Paradise and Hell and mutual retaliation will be established among them regarding wrongs they have committed in the world against one another. After they are cleansed and purified [through the retaliation], they will be admitted into Paradise; and by Him in Whose Hand Muhammad's soul is, everyone of them will know his dwelling in Paradise better than he knew his dwelling in this world.\" Al-Bukhari includes it in his Sahih (no. 6535).",
            "bn": "বুখারীর ভাষ্যে আবু সাঈদ খুদরী (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: \"মুমিনরা জাহান্নাম থেকে নিষ্কৃতি পাবে। তারপর তাদের জান্নাত ও জাহান্নামের মাঝের এক সেতুর উপর আটকে রাখা হবে। দুনিয়ায় তাদের পরস্পরের মধ্যে যে অন্যায়গুলো ছিল, সেখানে একজনের পক্ষে আরেকজনের কাছ থেকে তার বদলা নেওয়া হবে। শেষে যখন তারা শুদ্ধ ও পরিচ্ছন্ন হয়ে যাবে, তখন তাদের জান্নাতে প্রবেশের অনুমতি দেওয়া হবে। সেই সত্তার কসম, যাঁর হাতে মুহাম্মাদের প্রাণ, দুনিয়ায় নিজের ঘর সে যতটা চিনত, জান্নাতে নিজের ঠিকানা তাদের প্রত্যেকে তার চেয়ে বেশি চিনবে।\" বুখারী হাদিসটি তাঁর সহীহ গ্রন্থে এনেছেন (নং ৬৫৩৫)।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sentence Left Unfinished",
          "bn": "যে বাক্য শেষ হয়নি"
        },
        "p": [
          {
            "en": "A clause that begins hatta idha, until when, expects an answer: when this happened, then that. In 39:71 the answer comes at once, futihat abwabuha, its gates were opened. Here the same words arrive with wa in front, wa-futihat abwabuha, and the commentators read that letter in several ways. Ibn Kathir holds that the answer is simply not stated. Gates opened in honour, keepers meeting them with good news, peace and praise, unlike the keepers of Hell who meet the deniers with reproach: when all this happens, they are made happy and glad, to the full measure of their bliss.",
            "bn": "হাত্তা ইযা, অর্থাৎ শেষে যখন, দিয়ে শুরু হওয়া বাক্য একটা জবাব চায়: যখন এটা হলো, তখন ওটা। ৩৯:৭১ আয়াতে জবাব আসে সঙ্গে সঙ্গে: ফুতিহাত আবওয়াবুহা, তার দরজাগুলো খুলে দেওয়া হলো। এখানে একই শব্দ এসেছে সামনে ওয়া নিয়ে: ওয়া ফুতিহাত আবওয়াবুহা। এই একটি হরফ তাফসীরকারেরা কয়েকভাবে পড়েছেন। ইবন কাসীরের মতে এখানে জবাবটাই বলা হয়নি। সম্মানে খুলে দেওয়া দরজা, সুসংবাদ, সালাম আর প্রশংসা নিয়ে রক্ষীদের অভ্যর্থনা, জাহান্নামের রক্ষীরা যেভাবে কাফিরদের তিরস্কার করে তার একেবারে উল্টো। এসব যখন ঘটবে, তারা খুশি হবে, আনন্দিত হবে, তাদের নিয়ামতের পূর্ণ মাত্রায়।"
          },
          {
            "en": "Then Ibn Kathir adds the line that gives the omission its point: when the answer is left out here, the mind goes in every direction of hope and longing. At-Tabari reports that the grammarians differed over where the answer lies. Some Basrans took the wa before qala, he said, as redundant, so that the keepers' words are the answer; a Kufan grammarian allowed wa to enter such an answer. At-Tabari's own preference is that the answer is left out, though he says the other view cannot be dismissed, and he supplies it: they entered it.",
            "bn": "তারপর ইবন কাসীর এমন এক কথা যোগ করেন, যাতে না-বলার মানেটা খুলে যায়: জবাব এখানে বাদ পড়েছে বলেই মন আশা আর আকাঙ্ক্ষার সব দিকে ছুটে যায়। তাবারী জানান, জবাব কোথায়, তা নিয়ে ব্যাকরণবিদদের মধ্যে মতভেদ আছে। বসরার কয়েকজন কালা-র আগের ওয়া-কে অতিরিক্ত ধরেছেন। তাহলে রক্ষীদের কথাই হয়ে যায় জবাব। কূফার এক ব্যাকরণবিদ এমন জবাবেও ওয়া বসতে পারে বলে মত দিয়েছেন। তাবারীর নিজের পছন্দ: জবাব উহ্য রাখা হয়েছে। তবে অন্য মতটিকেও উড়িয়ে দেওয়া যায় না বলে তিনি মানেন। আর উহ্য অংশটা তিনি পূরণ করেন এভাবে: তারা তাতে প্রবেশ করল।"
          },
          {
            "en": "Others supply the missing words differently. Al-Qurtubi reports al-Mubarrad's reading, that the answer is they were made happy, and he adds that leaving an answer unsaid is eloquent in Arabic speech. He also reports az-Zajjaj's, that the answer is they entered it, and calls it close to the first. Al-Baghawi gives az-Zajjaj's view in full: the sentence runs to the end of the keepers' words, then dakhaluha, they entered it, is dropped because the speech points to it. So three readings, happiness, entry, or something left open, all treat the verse as stopping short on purpose.",
            "bn": "উহ্য কথাটা অন্যেরা পূরণ করেন অন্যভাবে। কুরতুবী মুবাররাদের মত উল্লেখ করেন: জবাব হলো, তারা সৌভাগ্যবান হলো। আর বলেন, আরবি ভাষায় জবাব উহ্য রাখা অলংকারেরই অংশ। যাজ্জাজের মতও তিনি আনেন: জবাব হলো, তারা তাতে প্রবেশ করল। এটাকে তিনি প্রথম মতের কাছাকাছি বলেন। বাগাভী যাজ্জাজের মতটি পুরোটা দেন: বাক্য চলে রক্ষীদের কথার শেষ পর্যন্ত, তারপর দাখালূহা, তারা তাতে প্রবেশ করল, কথাটা বাদ পড়েছে, কারণ বাক্যই তার দিকে ইঙ্গিত করে। খুশি, প্রবেশ, নাকি খোলা রেখে দেওয়া: তিনটি পাঠই ধরে নেয়, আয়াত ইচ্ছে করেই কথা অসম্পূর্ণ রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Doors Waiting Open, or Opened?",
          "bn": "খোলা অপেক্ষায়, নাকি পরে খোলা?"
        },
        "p": [
          {
            "en": "A second line of reading looks at the wa itself. Al-Baghawi and al-Qurtubi both report the Kufans' view that it is an added letter, which would make futihat the answer, exactly as in the verse on Hell; al-Qurtubi notes that the Basrans count this a mistake. Al-Baghawi then gives another view: it is the wa of state, meaning and its gates had already been opened. The letter was brought in to show the gates stood open before the believers came, and left out of the first verse to show that Hell's gates were shut before its people came.",
            "bn": "আরেক ধারার পাঠ ওয়া হরফটির দিকেই তাকায়। বাগাভী ও কুরতুবী দুজনেই কূফার ব্যাকরণবিদদের মত উল্লেখ করেন: এটা অতিরিক্ত হরফ। তাহলে ফুতিহাত-ই হয় জবাব, জাহান্নামের আয়াতে যেমন। কুরতুবী জানান, বসরার ব্যাকরণবিদেরা এ মতকে ভুল গণ্য করেন। বাগাভী তারপর আরেকটি মত দেন: এটা অবস্থাবাচক ওয়া। মানে দাঁড়ায়, আর তার দরজাগুলো আগে থেকেই খোলা ছিল। মুমিনরা আসার আগেই দরজা খোলা ছিল, এটা বোঝাতে হরফটি আনা হয়েছে। আর প্রথম আয়াতে তা বাদ দেওয়া হয়েছে এটা বোঝাতে যে, জাহান্নামিরা আসার আগে তার দরজা বন্ধ ছিল।"
          },
          {
            "en": "Al-Qurtubi gives the same reading through al-Mahdawi and an-Nahhas: the gates were opened for them before they came, because of their honour with Allah, and he cites 38:50, Gardens of Eden whose gates are opened for them. Hell's people, by contrast, were stopped at the Fire and its gates opened after they halted, to humble and terrify them. As-Sa'di reads the pair the other way round. Hell's gates opened the moment its people arrived, with no respite, so that their opening in the deniers' faces would make its heat and punishment harsher.",
            "bn": "কুরতুবী একই পাঠ দেন মাহদাভী ও নাহহাসের বরাতে: আল্লাহর কাছে তাদের মর্যাদার কারণে তারা আসার আগেই দরজাগুলো খুলে দেওয়া হয়েছিল। প্রমাণ হিসেবে তিনি ৩৮:৫০ আনেন: চিরস্থায়ী বাগান, যার দরজাগুলো তাদের জন্য খোলা। অন্যদিকে জাহান্নামিদের আগুনের সামনে দাঁড় করানো হয়, আর তারা থামার পর দরজা খোলে, তাদের অপমান করতে আর ভয় পাওয়াতে। সা'দী জোড়াটিকে পড়েন উল্টো দিক থেকে। জাহান্নামিরা পৌঁছানো মাত্রই দরজা খুলে যায়, কোনো অবকাশ ছাড়া। উদ্দেশ্য, অস্বীকারকারীদের মুখের সামনে দরজা খুলে গিয়ে আগুনের তাপ আর শাস্তি আরও কঠিন হোক।"
          },
          {
            "en": "Paradise, as-Sa'di continues, is the lofty and precious abode that none reach except by the means that lead to it, and even then its people need the intercession of the noblest intercessor to enter. So it did not open merely because they arrived. They seek intercession with Allah through Muhammad ﷺ until he intercedes and Allah accepts his intercession. Here the commentators genuinely differ: al-Baghawi, and the view al-Qurtubi relays, have the gates waiting open in welcome, while as-Sa'di has them opened after intercession. Both readings stand as they gave them.",
            "bn": "সা'দী আরও বলেন, জান্নাত সুউচ্চ আর মহামূল্যবান ঘর। সেখানে পৌঁছানোর উপায় যে অবলম্বন করেনি, সে তা পায় না। তবু তাতে ঢুকতে জান্নাতিদের দরকার হয় সবচেয়ে সম্মানিত সুপারিশকারীর সুপারিশ। তাই শুধু পৌঁছানোতেই দরজা খোলেনি। তারা মুহাম্মাদ ﷺ-এর মাধ্যমে আল্লাহর কাছে সুপারিশ চায়, তিনি সুপারিশ করেন, আর আল্লাহ তাঁর সুপারিশ কবুল করেন। এখানে তাফসীরকারদের মধ্যে সত্যিকারের মতভেদ আছে। বাগাভী এবং কুরতুবীর উদ্ধৃত মতে দরজা খোলা অবস্থায় অভ্যর্থনার অপেক্ষায় থাকে। আর সা'দীর মতে দরজা খোলে সুপারিশের পরে। দুটি মতই যেভাবে তাঁরা বলেছেন, সেভাবেই রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Claim of an Eighth Wa",
          "bn": "আটের ওয়া: দাবি ও জবাব"
        },
        "p": [
          {
            "en": "A further view, which al-Qurtubi introduces with it is said, calls this the wa of eight. He explains it as a habit of Quraysh when counting: after the seventh they would say and eight, joining the eighth with and. He attributes the idea to Abu Bakr ibn 'Ayyash and lists the verses it is drawn from: the seven nights and eight days of 69:7, the eighth quality in 9:112, and the eighth of them their dog in 18:22, along with 66:5. Al-Qurtubi adds that some have used this to argue that Paradise has eight gates.",
            "bn": "আরেকটি মত কুরতুবী আনেন 'বলা হয়' বলে: এটা আটের ওয়া। তিনি ব্যাখ্যা করেন, গোনার সময় কুরাইশের অভ্যাস ছিল, সপ্তমের পর তারা বলত 'ওয়া সামানিয়া', আর আট। অর্থাৎ অষ্টমটিকে জুড়ত ওয়া দিয়ে। মতটি তিনি আবু বকর ইবন আইয়াশের নামে উল্লেখ করেন। যেসব আয়াত থেকে এটা টানা হয়, তারও তালিকা দেন: ৬৯:৭ আয়াতে সাতটি রাত আর আটটি দিন, ৯:১১২ আয়াতে অষ্টম গুণ, ১৮:২২ আয়াতে আর অষ্টমটি তাদের কুকুর, সঙ্গে ৬৬:৫। কুরতুবী আরও জানান, কেউ কেউ এ থেকে যুক্তি দিয়েছেন যে জান্নাতের দরজা আটটি।"
          },
          {
            "en": "Ibn Kathir rejects the inference outright. Whoever claims the wa here is the wa of eight, and argues from it that Paradise has eight gates, has gone far afield and overreached, he says. The number is learned from the sound hadith, and he cites several. One of them, in al-Bukhari's wording, is narrated by Sahl ibn Sa'd from the Prophet ﷺ: \"Paradise has eight gates, and one of them is called Ar-Raiyan through which none will enter but those who observe fasting.\" Al-Bukhari includes it in his Sahih (no. 3257).",
            "bn": "ইবন কাসীর এই অনুমান সরাসরি নাকচ করেন। তাঁর কথায়, যে দাবি করে এখানকার ওয়া আটের ওয়া, আর তা দিয়ে প্রমাণ করতে চায় যে জান্নাতের দরজা আটটি, সে অনেক দূরে চলে গেছে, বাড়াবাড়ি করেছে। দরজার সংখ্যা জানা যায় সহীহ হাদিস থেকে, আর তিনি কয়েকটি হাদিস উল্লেখ করেন। তার একটি, বুখারীর ভাষ্যে, সাহল ইবন সা'দ (রাঃ) নবী ﷺ থেকে বর্ণনা করেন: \"জান্নাতে আটটি দরজা আছে। তার একটির নাম রাইয়ান, রোজাদার ছাড়া কেউ তা দিয়ে প্রবেশ করবে না।\" বুখারী হাদিসটি তাঁর সহীহ গ্রন্থে এনেছেন (নং ৩২৫৭)।"
          }
        ]
      },
      {
        "h": {
          "en": "Peace Spoken at the Threshold",
          "bn": "দোরগোড়ায় সালামের বাণী"
        },
        "p": [
          {
            "en": "Salamun 'alaykum: peace be upon you. At-Tabari reads it as an assurance from Allah that no harm or hurt will reach them from now on. As-Sa'di explains it as peace from every affliction and every bad state, spoken as congratulation and welcome. Al-Muyassar pictures the angels in charge of Paradise receiving them with cheer and joy: you are safe from every affliction. Al-Qurtubi relays Muqatil that Ridwan and his companions say it as a greeting. Ibn Kathir sets the scene against the other gates: here the keepers bring glad tidings and praise, not reproach.",
            "bn": "সালামুন আলাইকুম: তোমাদের উপর শান্তি। তাবারী একে পড়েন আল্লাহর পক্ষ থেকে নিরাপত্তার নিশ্চয়তা হিসেবে: এখন থেকে আর কোনো কষ্ট বা ক্ষতি তোমাদের ছুঁতে পারবে না। সা'দীর ব্যাখ্যায় এ হলো সব বিপদ আর সব মন্দ অবস্থা থেকে শান্তি, বলা হয় অভিনন্দন ও স্বাগত জানাতে। মুয়াসসারের ছবিতে জান্নাতের দায়িত্বে থাকা ফেরেশতারা হাসিমুখে, আনন্দের সঙ্গে তাদের বরণ করে নেয়: তোমরা সব বিপদ থেকে নিরাপদ। কুরতুবী মুকাতিলের বরাতে জানান, রিদওয়ান ও তাঁর সঙ্গীরা অভিবাদন হিসেবে কথাটা বলেন। ইবন কাসীর দৃশ্যটি দাঁড় করান অন্য দরজাগুলোর বিপরীতে। এখানে রক্ষীরা নিয়ে আসে সুসংবাদ আর প্রশংসা, তিরস্কার নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Good, But in What Way?",
          "bn": "ভালো, কিন্তু কোন অর্থে?"
        },
        "p": [
          {
            "en": "Tibtum is a single word, and the commentators gloss it in more than one direction. At-Tabari: your deeds in the world were good, so your abode today is good. He gives Mujahid's gloss beside his own: you were good in obedience to Allah. Al-Qurtubi adds in the world, cites Mujahid's by obedience to Allah and an-Naqqash's by righteous deeds, and says the meaning is the same. Ibn Kathir widens it: your deeds and words were good, your striving was good, and so your reward is good.",
            "bn": "তিবতুম একটিমাত্র শব্দ, কিন্তু তাফসীরকারেরা এর ব্যাখ্যা করেছেন একাধিক দিক থেকে। তাবারী বলেন: দুনিয়ায় তোমাদের আমল ভালো ছিল, তাই আজ তোমাদের ঠিকানাও ভালো। নিজের ব্যাখ্যার পাশাপাশি তিনি মুজাহিদের ব্যাখ্যাও উল্লেখ করেন: আল্লাহর আনুগত্যে তোমরা ভালো ছিলে। কুরতুবী এর সঙ্গে 'দুনিয়ায়' কথাটি যোগ করেন। তিনি মুজাহিদের ব্যাখ্যা 'আল্লাহর আনুগত্যের মাধ্যমে' আর নাক্কাশের ব্যাখ্যা 'নেক আমলের মাধ্যমে' উল্লেখ করে বলেন, মানে একই। ইবন কাসীর অর্থটা আরও প্রশস্ত করেন: তোমাদের আমল ও কথা ভালো ছিল, তোমাদের চেষ্টা ভালো ছিল, তাই তোমাদের প্রতিদানও ভালো।"
          },
          {
            "en": "Others read it as a state of the person. As-Sa'di: your hearts became good through knowing, loving and fearing Allah, your tongues through remembering Him, your limbs through obeying Him. The fa that follows, he says, means because of your goodness, enter, for this is the good abode and only the good befit it. Al-Muyassar ties the greeting to their purity from the traces of sins. Muqatil, in al-Qurtubi, places it after the bridge: once refined and made good, they are told to enter. The glosses stand side by side; none cancels another.",
            "bn": "অন্য কেউ কেউ শব্দটিকে দেখেন মানুষের নিজের অবস্থার বর্ণনা হিসেবে। সা'দী বলেন: আল্লাহকে চেনা, ভালোবাসা আর ভয় করার মধ্য দিয়ে তোমাদের অন্তর ভালো হয়েছে, তাঁর জিকিরে তোমাদের জিহ্বা, তাঁর আনুগত্যে তোমাদের অঙ্গপ্রত্যঙ্গ। তাঁর মতে পরের 'ফা' মানে, তোমাদের এই ভালো হওয়ার কারণেই প্রবেশ করো। কারণ এ ঘর পবিত্র, আর পবিত্র মানুষ ছাড়া কেউ এর উপযুক্ত নয়। মুয়াসসারের মতে এই সালামের কারণ হলো, গুনাহের দাগ থেকে তারা পবিত্র হয়ে গেছে। কুরতুবী মুকাতিলের যে মত উদ্ধৃত করেছেন, তাতে এ কথা আসে সেতু পার হওয়ার পর: পরিশুদ্ধ ও পবিত্র হয়ে যাওয়ার পর তাদের বলা হয়, প্রবেশ করো। ব্যাখ্যাগুলো পাশাপাশি চলে, কোনোটিই অন্যটিকে বাতিল করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Enter, and Remain There",
          "bn": "প্রবেশ করো, থেকে যাও"
        },
        "p": [
          {
            "en": "Fa-dkhuluha khalidin: so enter it, to remain. Ibn Kathir explains it as staying there forever, with no wish to move away, words that echo 18:108. As-Sa'di draws a wider point from the paired scenes: both abodes have gates that open and close, both have keepers, and they are the two pure abodes that none enter except those who have earned them. The verse names the road as well as the gate. Be mindful of your Lord now, and settle what you owe others now, before a bridge settles it for you.",
            "bn": "ফাদখুলূহা খালিদীন: সুতরাং এতে প্রবেশ করো, চিরকাল থাকার জন্য। ইবন কাসীরের ব্যাখ্যায় এর মানে: সেখানে চিরকাল থাকবে, অন্য কোথাও সরে যাওয়ার ইচ্ছাও জাগবে না। কথাটা ১৮:১০৮ আয়াতের প্রতিধ্বনি। দুই দৃশ্য পাশাপাশি রেখে সা'দী আরও বড় একটি শিক্ষা বের করেন: দুই ঘরেরই দরজা আছে, খোলে আর বন্ধ হয়; দুই ঘরেরই প্রহরী আছে। আর এ দুটিই খাঁটি ঘর; যে যার উপযুক্ত, কেবল সে-ই সেখানে ঢোকে। আয়াতটি শুধু দরজা নয়, পথটাও দেখিয়ে দেয়। এখনই আপনার রবকে ভয় করে চলুন। আর অন্যের যা পাওনা, এখনই মিটিয়ে দিন, সেতুর উপর সেই হিসাব চোকানোর আগেই।"
          }
        ]
      }
    ]
  },
  "39:74": {
    "sections": [
      {
        "h": {
          "en": "Their Turn to Speak",
          "bn": "এবার তাঁদের বলার পালা"
        },
        "p": [
          {
            "en": "Wa qalu l-hamdu lillahi lladhi sadaqana wa'dah: and they will say, praise belongs to Allah, who was true to us in His promise. In 39:73 the keepers of the Garden did the speaking: peace be upon you, you have been good, so enter and remain. Now those who were greeted speak, and what they say is turned to Allah. At-Tabari identifies them as the people who were driven in groups and have gone in, and he glosses their praise as thanks that is purely for Allah.",
            "bn": "ওয়া কালুল হামদু লিল্লাহিল্লাযী সাদাকানা ওয়া'দাহ: আর তারা বলবে, সব প্রশংসা আল্লাহর, যিনি আমাদের দেওয়া ওয়াদা সত্য করেছেন। ৩৯:৭৩ আয়াতে কথা বলেছিলেন জান্নাতের প্রহরীরা: তোমাদের উপর সালাম, তোমরা ভালো ছিলে, চিরদিনের জন্য ঢুকে পড়ো। এবার বলছেন তাঁরা, যাঁদের সালাম জানানো হয়েছিল। আর তাঁদের কথাটা আল্লাহকে ঘিরে। তাবারী বলেন, এঁরা সেই মানুষ, যাঁদের দলে দলে আনা হয়েছিল এবং যাঁরা ভেতরে ঢুকে গেছেন। তাঁদের প্রশংসার অর্থ তিনি করেন এভাবে: খাঁটি শোকর, কেবল আল্লাহর জন্য।"
          },
          {
            "en": "When do they say it? Al-Qurtubi says when they enter the Garden. As-Sa'di says as they enter it and settle, praising their Lord for what He gave them and for guiding them. Ibn Kathir ties it to sight: they say it when they see the abundant reward, the immense gift, the lasting bliss. He sets beside it two more sentences from the same people, 7:43, praise for guidance, and 35:34, praise for grief removed, and each has its own reflection. This sentence thanks Him for a word kept.",
            "bn": "কথাটা তাঁরা কখন বলবেন? কুরতুবীর মতে, জান্নাতে ঢোকার সময়। সা'দী বলেন, ঢুকে থিতু হওয়ার সময়। রব তাঁদের যা দিয়েছেন আর যে পথ দেখিয়েছেন, প্রশংসা তারই জন্য। ইবন কাসীর একে জুড়ে দেন চোখে দেখার সঙ্গে: অঢেল সওয়াব, বিরাট দান আর স্থায়ী সুখ সামনে দেখেই তাঁরা এ কথা বলেন। এর পাশে তিনি একই মানুষদের আরও দুটি কথা রাখেন। ৭:৪৩ আয়াতে প্রশংসা হেদায়েতের জন্য, ৩৫:৩৪ আয়াতে দুঃখ দূর হওয়ার জন্য। দুটিরই আলাদা আলোচনা আছে। আর এখানে শোকর একটা কথা রাখার জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "A Promise Made Good",
          "bn": "যে ওয়াদা পূর্ণ হলো"
        },
        "p": [
          {
            "en": "Which promise? The commentators agree on its substance, and each adds something. At-Tabari: the promise He made us in the world for obeying Him, which He has made real by fulfilling it for us today. Al-Muyassar and Ibn Kathir add how it arrived, on the tongues of His messengers. As-Sa'di names the content and the condition: He promised us the Garden, on the tongues of His messengers, if we believed and became upright, and He gave us in full what He had promised.",
            "bn": "কোন ওয়াদা? মূল কথায় তাফসীরকারেরা একমত, তবে প্রত্যেকে কিছু না কিছু যোগ করেন। তাবারী বলেন, দুনিয়ায় তাঁর আনুগত্যের বিনিময়ে তিনি আমাদের যে ওয়াদা দিয়েছিলেন, আজ পূরণ করে তা বাস্তব করে দিলেন। ওয়াদাটা কোন পথে এসেছিল, মুয়াসসার আর ইবন কাসীর সেটা জানান: রাসূলগণের মুখে। সা'দী বলেন ওয়াদার বিষয় আর শর্ত, দুটোই। রাসূলগণের মুখে তিনি আমাদের জান্নাতের ওয়াদা দিয়েছিলেন, যদি আমরা ঈমান আনি ও নেককার হই। তারপর যা বলেছিলেন, পুরোপুরি তা দিয়েছেন।"
          },
          {
            "en": "Ibn Kathir hears an old prayer being answered. In the world, he says, they had called on Him: our Lord, give us what You promised us through Your messengers, and do not disgrace us on the Day of Resurrection; You do not break the promise (3:194). The reflection on 3:194 takes up that supplication, and why anyone would ask for a thing already promised. Here the same promise is spoken of from the other side. What they once asked for in hope, they now describe as done.",
            "bn": "ইবন কাসীর এখানে পুরোনো এক দোয়ার জবাব শুনতে পান। তিনি বলেন, দুনিয়ায় তাঁরা আল্লাহকে ডেকে বলেছিলেন: হে আমাদের রব, আপনার রাসূলগণের মাধ্যমে আমাদের যে ওয়াদা দিয়েছেন তা আমাদের দিন, কিয়ামতের দিন আমাদের লাঞ্ছিত করবেন না, আপনি তো ওয়াদা ভাঙেন না (৩:১৯৪)। সেই দোয়া নিয়ে, আর যা আগেই ওয়াদা করা আছে তা কেউ কেন চায় তা নিয়ে, কথা আছে ৩:১৯৪ আয়াতের আলোচনায়। এখানে সেই ওয়াদাকেই দেখা যাচ্ছে ওপার থেকে। একদিন যা আশা নিয়ে চেয়েছিলেন, আজ তাঁরা বলছেন তা হয়ে গেছে।"
          },
          {
            "en": "The surah itself has carried this promise. In 39:20 those who were mindful of their Lord are told of lofty chambers, built one above another, with rivers flowing beneath: the promise of Allah, and Allah does not fail in the promise. Those people are named in Arabic as alladhina ttaqaw rabbahum, and 39:73 uses the very same words for those brought to the Garden. None of the commentaries read here draws the link; it is offered as a reader's observation. What was promised earlier in the surah is thanked for near its end.",
            "bn": "এই ওয়াদা সূরাটি নিজেই বয়ে এনেছে। ৩৯:২০ আয়াতে রবকে ভয় করে চলা মানুষদের বলা হয়েছে উঁচু উঁচু কক্ষের কথা, একটির উপর আরেকটি গড়া, নিচ দিয়ে বয়ে যায় নদী। সঙ্গে বলা হয়েছে: এ আল্লাহর ওয়াদা, আল্লাহ ওয়াদা খেলাফ করেন না। আরবিতে সেখানে তাঁদের পরিচয় আল্লাযীনাত তাকাও রাব্বাহুম, আর ৩৯:৭৩ আয়াতে যাঁদের জান্নাতে আনা হয় তাঁদের পরিচয়ও হুবহু এই শব্দে। এখানে পড়া কোনো তাফসীরে এই যোগসূত্রের কথা নেই, এ কেবল পাঠকের চোখে পড়া একটা মিল। সূরার আগের দিকে যে ওয়াদা, শেষের কাছে এসে তারই শোকর।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Earth They Inherit",
          "bn": "কোন যমীনের উত্তরাধিকার"
        },
        "p": [
          {
            "en": "Wa awrathana l-ard: and He made us inherit the earth. Almost every voice here takes this earth to be the land of Paradise. At-Tabari reports that gloss, ard al-jannah, from Qatadah, as-Suddi and Ibn Zayd; Ibn Kathir lists Abu al-'Aliyah and Abu Salih with them; al-Baghawi, as-Sa'di and al-Muyassar say it in their own voices. Ibn Kathir finds it confirmed in the words that follow: this is why they said, we settle in Paradise wherever we will.",
            "bn": "ওয়া আওরাসানাল আরদ: আর তিনি আমাদের যমীনের উত্তরাধিকারী করেছেন। এখানে প্রায় সবাই এই যমীন বলতে জান্নাতের যমীন বোঝেন। তাবারী কাতাদা, সুদ্দী ও ইবন যায়েদ থেকে এই ব্যাখ্যাই আনেন: আরদুল জান্নাহ, জান্নাতের যমীন। ইবন কাসীর তাঁদের সঙ্গে আবুল আলিয়া ও আবু সালিহের নামও রাখেন। বাগাভী, সা'দী ও মুয়াসসার কথাটা বলেন নিজেদের ভাষায়। পরের শব্দগুলোতে ইবন কাসীর এর সমর্থন পান। তাঁর কথায়, এ কারণেই তাঁরা বলেছেন, জান্নাতের যেখানে ইচ্ছা আমরা থাকি।"
          },
          {
            "en": "Al-Qurtubi also records a second view: it is said that this is the earth of this world, with the words taken in a changed order. He names no one for it and does not show how the sentence would then run, so it is passed on here as he left it. For the first reading, Ibn Zayd recited 21:105, that the earth is inherited by My righteous servants, and al-Baghawi and Ibn Kathir cite it too. In that verse the same noun is disputed more widely, and the reflection on 21:105 sets out the sides.",
            "bn": "কুরতুবী দ্বিতীয় একটি মতও লিখে রাখেন: বলা হয়েছে, এ হলো দুনিয়ার যমীন, বাক্যের শব্দগুলো আগে-পরে করে ধরলে। মতটা কার, তিনি বলেন না। তখন বাক্যটা কেমন দাঁড়াবে, তা-ও দেখান না। তাই তিনি যেটুকু বলেছেন, এখানেও সেটুকুই রইল। প্রথম মতের পক্ষে ইবন যায়েদ তিলাওয়াত করেছিলেন ২১:১০৫ আয়াত: যমীনের উত্তরাধিকারী হবে আমার সৎকর্মশীল বান্দারা। বাগাভী ও ইবন কাসীরও আয়াতটি আনেন। সেখানে এই একই শব্দ নিয়ে মতভেদ আরও ছড়ানো, আর ২১:১০৫ আয়াতের আলোচনায় সব পক্ষের কথা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Heirs to a Vacant Estate",
          "bn": "খালি থাকা ঘরের ওয়ারিশ"
        },
        "p": [
          {
            "en": "To inherit is to receive what might have been another's. At-Tabari says whose: Allah took the land of the Garden that would have belonged to the people of the Fire, had they obeyed Him in the world and entered it, and made it an inheritance for us from them. Al-Qurtubi relays the same view and credits it to Abu al-'Aliyah, Abu Salih, Qatadah, as-Suddi and most commentators. Where at-Tabari and Ibn Kathir quote such early voices on this verse, the gloss is shorter: the land of Paradise, and nothing about earlier owners.",
            "bn": "উত্তরাধিকার মানে এমন কিছু পাওয়া, যা অন্যের হতে পারত। কার হতে পারত, তাবারী তা বলেন। জাহান্নামিরা দুনিয়ায় আল্লাহর আনুগত্য করলে জান্নাতে ঢুকত, আর সেখানকার যমীন তাদেরই হতো। আল্লাহ তা তাদের কাছ থেকে আমাদের উত্তরাধিকার করে দিলেন। কুরতুবীও এই মত আনেন, আর একে আবুল আলিয়া, আবু সালিহ, কাতাদা, সুদ্দী ও বেশির ভাগ তাফসীরকারের কথা বলে জানান। তবে এ আয়াতে তাবারী ও ইবন কাসীর যখন আগের যুগের এমন আলেমদের উদ্ধৃত করেন, ব্যাখ্যাটা সেখানে ছোট: জান্নাতের যমীন। আগে কার ছিল, সে কথা নেই।"
          },
          {
            "en": "A hadith in Ibn Majah (4341) speaks of two abodes for every person, and of the people of Paradise inheriting the one left empty. It is tied there to 23:10, not to this verse; the reflection on 23:11 gives its wording and asks why a reward is called an inheritance. Here the heirs name no former owner. The verse licenses nobody to point at a living person or community and call their place forfeit, for who enters the Fire is known to Allah alone. The heirs only thank the One who gave.",
            "bn": "ইবনে মাজাহর একটি হাদিসে (৪৩৪১) আছে, প্রত্যেক মানুষের জন্য দুটি ঘর থাকে, আর যে ঘর খালি পড়ে থাকে জান্নাতিরা তার উত্তরাধিকারী হয়। সেখানে কথাটা ২৩:১০ আয়াতের সঙ্গে জোড়া, এ আয়াতের সঙ্গে নয়। হাদিসের ভাষ্য, আর পুরস্কারকে উত্তরাধিকার বলা হলো কেন, দুটিই আছে ২৩:১১ আয়াতের আলোচনায়। এখানে ওয়ারিশেরা আগের কোনো মালিকের নাম নেন না। জীবিত কোনো মানুষ বা জনগোষ্ঠীর দিকে আঙুল তুলে তার জায়গা বাতিল বলার অনুমতি এ আয়াত কাউকে দেয় না, কারণ জাহান্নামে কে যাবে তা জানেন কেবল আল্লাহ। ওয়ারিশেরা শুধু দাতার শোকর করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "No Title to Land Today",
          "bn": "আজকের কোনো জমির দলিল নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse reports words spoken in Paradise, by people who have entered it, and nearly every commentator read here takes the land they thank Allah for to be the land of Paradise. It is not a deed to any country, city or field in this world. It gives no person, people or state a right to another's home, and it licenses nothing against any living person or community. Even the view that reads it of this world reaches us as a bare remark, with no place named and no instruction attached.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এ আয়াতে আছে জান্নাতের ভেতরে বলা কথা, বলছেন তাঁরা, যাঁরা সেখানে ঢুকে গেছেন। যে যমীনের জন্য তাঁরা শোকর করছেন, এখানে পড়া প্রায় সব তাফসীরেই তা জান্নাতের যমীন। দুনিয়ার কোনো দেশ, শহর বা খেতের দলিল এটি নয়। অন্যের ভিটার উপর কোনো মানুষ, জাতি বা রাষ্ট্রকে এ আয়াত কোনো অধিকার দেয় না। জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতিও দেয় না। যে মত একে দুনিয়ার যমীন বলে, সেটিও এসেছে মাত্র এক লাইনে। তাতে কোনো জায়গার নাম নেই, কোনো নির্দেশও নেই।"
          },
          {
            "en": "The order of the scene points the same way. Before anyone speaks this sentence, 39:69 has the record set in place and judgement given in truth, with no one wronged, and the reflection on 39:73 describes the bridge where people settle what they owe one another before they go in. Whoever has taken a neighbour's ground has a wrong to put right before that Day, and will find no defence in this verse. The land it speaks of is received from Allah; no one in it says, we took.",
            "bn": "দৃশ্যগুলোর ক্রমও একই কথা বলে। কারও মুখে এ বাক্য আসার আগেই ৩৯:৬৯ আয়াতে আমলনামা রাখা হয়েছে, ন্যায়ের সঙ্গে বিচার হয়েছে, কারও উপর জুলুম হয়নি। আর জান্নাতে ঢোকার আগে যে সেতুতে মানুষ পরস্পরের পাওনা মেটায়, তার কথা আছে ৩৯:৭৩ আয়াতের আলোচনায়। প্রতিবেশীর জমি যে দখল করেছে, সেই দিনের আগেই তার একটা অন্যায় শুধরানোর আছে, আর এ আয়াতে সে নিজের পক্ষে কোনো সাফাই পাবে না। এখানে যমীন আসে আল্লাহর হাত থেকে। আমরা দখল করেছি, এমন কথা কেউ বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Pearl Above, Musk Below",
          "bn": "মুক্তার তাঁবু, মেশকের মাটি"
        },
        "p": [
          {
            "en": "After explaining the word land, Ibn Kathir turns to narrations that describe the ground of Paradise. One is the end of the Prophet's ﷺ account of his ascension. In al-Bukhari (3342), where Anas (RA) relates it from Abu Dharr (RA), the long narration closes with this sentence: \"Then I was admitted into Paradise where I found small tents (made) of pearls and its earth was musk (a kind of perfume).\" The rest of that narration concerns the heavens and the prayers, and is not retold here.",
            "bn": "যমীন শব্দের ব্যাখ্যা দিয়ে ইবন কাসীর যান এমন কিছু বর্ণনায়, যেখানে জান্নাতের মাটির কথা আছে। একটি হলো মিরাজ নিয়ে নবী ﷺ-এর বর্ণনার শেষ অংশ। বুখারীতে (৩৩৪২) আনাস (রাঃ) তা আনেন আবু যর (রাঃ) থেকে। দীর্ঘ বর্ণনাটি শেষ হয় এই বাক্যে: \"এরপর আমাকে জান্নাতে প্রবেশ করানো হলো। দেখি, সেখানে মুক্তার ছোট ছোট তাঁবু, আর তার মাটি মেশক।\" (আমাদের অনুবাদ) বর্ণনার বাকি অংশ আসমানগুলো আর নামাজ নিয়ে, এখানে তা বলা হলো না।"
          },
          {
            "en": "The other is a brief exchange in Muslim (2928), from Abu Sa'id (RA). In his first wording the Prophet ﷺ asks Ibn Sa'id about the earth of Paradise. He answers, in the published English, \"It is like a fine white musk\", and the Prophet ﷺ tells him he has spoken the truth. In Muslim's second wording it is Ibn Sayyad who asks. Ibn Kathir mentions both. Neither narration was said about 39:74. Ibn Kathir sets them here beside a verse that calls Paradise a land, and they say what its soil is like.",
            "bn": "অন্যটি মুসলিমের (২৯২৮) ছোট এক কথোপকথন, আবু সাঈদ (রাঃ) থেকে। তাঁর প্রথম বর্ণনায় নবী ﷺ ইবন সায়িদকে জান্নাতের মাটি কেমন জিজ্ঞেস করেন। সে বলে, \"তা মিহি সাদা মেশকের মতো\" (আমাদের অনুবাদ), আর নবী ﷺ জানান, সে সত্য বলেছে। মুসলিমের দ্বিতীয় বর্ণনায় প্রশ্নটা করে ইবন সাইয়াদ। ইবন কাসীর দুটিই উল্লেখ করেন। কোনোটিই ৩৯:৭৪ আয়াত নিয়ে বলা নয়। যে আয়াত জান্নাতকে যমীন বলে, ইবন কাসীর তার পাশে এগুলো রাখেন। সেই যমীনের মাটি কেমন, এগুলো তা জানায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A House, and Room to Roam",
          "bn": "নিজের ঘর, ঘোরার স্বাধীনতা"
        },
        "p": [
          {
            "en": "Natabawwa'u mina l-jannati haythu nasha': we settle in Paradise wherever we will. At-Tabari: we take a house from the Garden and live in it where we love and desire. As-Suddi, al-Baghawi and al-Muyassar use the plain verb nanzil, we come down and stay. Ibn Kathir: wherever we wish, there we settle. As-Sa'di goes beyond the address. We stay in any place we want, and take from it any delight we want; nothing we desire is kept from us.",
            "bn": "নাতাবাওয়াউ মিনাল জান্নাতি হাইসু নাশা: জান্নাতের যেখানে ইচ্ছা আমরা থাকি। তাবারী বলেন, জান্নাতে আমরা ঘর নিই, আর যেখানে ভালো লাগে, মন চায়, সেখানে বাস করি। সুদ্দী, বাগাভী ও মুয়াসসার নেন সহজ শব্দ নানযিল, অর্থাৎ আমরা গিয়ে উঠি। ইবন কাসীরের কথায়, যেখানে চাই সেখানেই আমরা থাকি। সা'দী শুধু ঠিকানায় থামেন না। যে জায়গা চাই সেখানে থাকি, যে নিয়ামত চাই তা-ই নিই। আমরা চাই এমন কিছুই আমাদের জন্য বারণ নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an hears freedom of movement as well: besides their own special dwellings, the people of Paradise will be allowed to visit others there and go about in it for pleasure. It connects this with 4:69 and with a report about someone who feared being parted from the Prophet ﷺ in Paradise, and concludes that believers will be able to visit its higher stations. The report is only mentioned here; the reflection on 4:69 and 4:70 speaks of that fear. One reading thinks of the home, the other of the visits.",
            "bn": "মাআরিফুল কুরআন এখানে চলাফেরার স্বাধীনতাও দেখে। নিজেদের বিশেষ ঘর তো থাকবেই, তার বাইরেও জান্নাতিরা অন্যদের কাছে বেড়াতে যেতে পারবেন, আনন্দে ঘুরতে পারবেন। কথাটা সেখানে জোড়া হয়েছে ৪:৬৯ আয়াতের সঙ্গে, আর এমন একজনের বর্ণনার সঙ্গে, যাঁর ভয় ছিল জান্নাতে তিনি নবী ﷺ-এর কাছ থেকে দূরে পড়ে যাবেন। সিদ্ধান্ত টানা হয়েছে, মুমিনেরা উঁচু স্তরগুলোতেও যেতে পারবেন। বর্ণনাটি এখানে কেবল উল্লেখ করা হলো, সেই ভয়ের কথা আছে ৪:৬৯ ও ৪:৭০ আয়াতের আলোচনায়। এক ব্যাখ্যার চোখ ঘরের দিকে, অন্যটির চোখ বেড়ানোর দিকে।"
          },
          {
            "en": "The same phrase is used of Yusuf (AS) in 12:56, settling in Egypt wherever he willed after years in which others had decided where he slept. That was a mercy inside this world. In this surah, 39:34 promises the doers of good whatever they will with their Lord. Read beside those two verses, and this is a reader's note, our sentence sounds like a wish that has met no fence. Today our will meets many: rent, borders, illness, and the rights of other people, which a believer respects.",
            "bn": "১২:৫৬ আয়াতে ইউসুফ (আঃ)-এর বেলায়ও এই কথাই এসেছে। বহু বছর তিনি কোথায় থাকবেন তা ঠিক করেছে অন্যরা, তারপর মিসরে তিনি থাকতে পারলেন যেখানে ইচ্ছা। সেটি ছিল দুনিয়ার ভেতরের এক রহমত। আর এ সূরারই ৩৯:৩৪ আয়াতে নেককারদের জন্য ওয়াদা আছে, রবের কাছে তাঁরা যা চাইবেন তা-ই পাবেন। দুটি আয়াত পাশে রেখে পড়লে, আর এ কেবল পাঠকের কথা, মনে হয় এখানে ইচ্ছার সামনে কোনো বেড়া নেই। আজ আমাদের ইচ্ছা বেড়ায় ঠেকে বারবার: ভাড়া, সীমান্ত, অসুখ, আর অন্যের হক, যা মুমিন মেনে চলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Theirs, or the Lord's Reply?",
          "bn": "শেষ কথাটা কার মুখে"
        },
        "p": [
          {
            "en": "Fa-ni'ma ajru l-'amilin: how excellent is the reward of the workers. Who says it? Al-Qurtubi passes on two answers, each introduced by it is said, and does not choose. It may be the end of their own speech: how excellent a reward this is. Or it may be Allah's word: how excellent is the reward of those who do good, this that I have given them. Nothing in the wording of the verse marks a change of speaker, so both can be heard.",
            "bn": "ফানি'মা আজরুল আমিলীন: আমলকারীদের প্রতিদান কতই না চমৎকার। কথাটা কার? কুরতুবী দুটি জবাব আনেন, দুটিই 'বলা হয়েছে' বলে, কোনোটি বেছে নেন না। এটি জান্নাতিদের কথার শেষ অংশ হতে পারে: কী চমৎকার এই সওয়াব! আবার আল্লাহর কথাও হতে পারে: নেককারদের এই সওয়াব কতই না চমৎকার, যা আমি তাদের দিলাম। বক্তা যে বদলে গেছে, আয়াতের শব্দে এমন কোনো চিহ্ন নেই। তাই দুভাবেই শোনা যায়।"
          },
          {
            "en": "Others lean without arguing. Ibn Kathir's paraphrase keeps the words in the believers' mouths: how excellent a wage is ours for our work. Al-Baghawi writes Allah the Exalted said before the clause, which sits with the second answer. At-Tabari, as-Sa'di and al-Muyassar explain it without naming a speaker. If the believers say it, their thanks is finishing its own sentence. If Allah says it, their praise has been answered by the Lord they praised. Al-Qurtubi leaves both standing, and so does this reflection.",
            "bn": "অন্যরা তর্কে না গিয়েও একদিকে ঝোঁকেন। ইবন কাসীরের ব্যাখ্যায় কথাটা মুমিনদের মুখেই থাকে: আমাদের আমলের বদলে আমাদের এই প্রতিদান কতই না চমৎকার। বাগাভী বাক্যটির আগে লেখেন, আল্লাহ তাআলা বলেছেন, যা দ্বিতীয় জবাবের সঙ্গে মেলে। তাবারী, সা'দী ও মুয়াসসার অর্থ বলেন, বক্তার নাম বলেন না। মুমিনেরা বলে থাকলে তাঁদের শোকর এখানে নিজের বাক্য শেষ করছে। আর আল্লাহ বলে থাকলে, যাঁর প্রশংসা তাঁরা করলেন, জবাব দিচ্ছেন তিনি নিজেই। কুরতুবী দুটি মতই রেখে দেন, এ আলোচনাও তা-ই করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Short Labour, Lasting Wage",
          "bn": "অল্প দিনের খাটুনি, চিরদিনের মজুরি"
        },
        "p": [
          {
            "en": "The workers, for at-Tabari, are those who obeyed Allah and worked for Him in the world; al-Muyassar calls them doers of good who strove in obeying their Lord. As-Sa'di weighs the exchange: they strove for a short time that comes to an end, and by it gained an immense good that stays. The same praise of the workers' wage closes 3:136 and 29:58, and the reflections on 3:136 and 29:59 look at who they are. How work and sheer bounty fit together is the subject at 35:35.",
            "bn": "তাবারীর কাছে আমলকারী তাঁরা, যাঁরা দুনিয়ায় আল্লাহর আনুগত্য করেছেন, তাঁর জন্য কাজ করেছেন। মুয়াসসার বলেন, তাঁরা নেককার মানুষ, রবের আনুগত্যে যাঁরা খেটেছেন। সা'দী দুই পাল্লা মেপে দেখান: খাটুনি ছিল অল্প সময়ের, যা ফুরিয়ে যায়। তার বদলে মিলল বিরাট কল্যাণ, যা থেকে যায়। আমলকারীদের প্রতিদানের এই প্রশংসা দিয়ে শেষ হয় ৩:১৩৬ ও ২৯:৫৮ আয়াতও। তাঁরা কারা, সে কথা আছে ৩:১৩৬ ও ২৯:৫৯ আয়াতের আলোচনায়। আর আমল ও নিছক অনুগ্রহ কীভাবে একসঙ্গে চলে, তার আলোচনা ৩৫:৩৫ আয়াতে।"
          },
          {
            "en": "As-Sa'di ends by looking at the home itself: the abode that truly deserves praise, filled with so much of Allah's mercy and honour that a part of it would gladden the grieving and clear their distress away. None of its people is heard boasting here. They mention His promise, His gift and His permission before the word workers is spoken. That order can be practised now. When something good arrives, praise Him first. When His promise still seems far, keep working, and keep the promises you have made to others.",
            "bn": "সা'দী শেষে তাকান ঘরটার দিকেই। সত্যিকার প্রশংসার যোগ্য ঘর এটিই। আল্লাহর রহমত ও সম্মানে তা এত ভরা যে তার সামান্য একটু পেলেও দুঃখী মানুষ খুশি হয়ে যায়, মনের কষ্ট কেটে যায়। এ ঘরের কাউকে এখানে বড়াই করতে শোনা যায় না। আমলকারী শব্দটা আসার আগেই তাঁরা বলে নেন আল্লাহর ওয়াদা, তাঁর দান আর তাঁর অনুমতির কথা। এই ক্রম আজই রপ্ত করা যায়। ভালো কিছু এলে আগে তাঁর প্রশংসা করুন। তাঁর ওয়াদা দূরের মনে হলেও কাজ চালিয়ে যান, আর মানুষকে দেওয়া নিজের কথাগুলো রাখুন।"
          }
        ]
      }
    ]
  },
  "39:75": {
    "sections": [
      {
        "h": {
          "en": "Ringed Round the Throne",
          "bn": "আরশ ঘিরে ফেরেশতারা"
        },
        "p": [
          {
            "en": "Wa tara al-mala'ikata haffina min hawli al-'arsh: and you will see the angels ringed round the Throne. This is the last verse of az-Zumar. In 39:71 to 39:74 two crowds were driven to their gates, and the people of Paradise spoke their own praise of the Lord who had kept His promise to them. Now the view widens. Ibn Kathir names the link: having told of His judgement on the people of Paradise and of the Fire, setting each in the place that fits it, as the Just who does not wrong, Allah tells of His angels encircling His glorious Throne.",
            "bn": "ওয়া তারাল মালাইকাতা হাফফীনা মিন হাওলিল আরশ: আর তুমি দেখবে, ফেরেশতারা আরশের চারপাশ ঘিরে আছে। সূরা যুমারের এটিই শেষ আয়াত। ৩৯:৭১ থেকে ৩৯:৭৪ আয়াতে দুই দলকে তাদের দরজার দিকে হাঁকিয়ে নেওয়া হয়েছে। জান্নাতবাসীরা সেখানে নিজেদের মুখে সেই রবের প্রশংসা করেছে, যিনি তাদের দেওয়া কথা রেখেছেন। এবার দৃশ্যটা বড় হয়ে যায়। দুইয়ের যোগসূত্র ইবন কাসীর ধরিয়ে দেন। জান্নাতবাসী ও জাহান্নামবাসীর ব্যাপারে আল্লাহ তাঁর ফয়সালা জানিয়েছেন, প্রত্যেককে রেখেছেন তার উপযুক্ত জায়গায়। তিনি ন্যায়পরায়ণ, কারও উপর জুলুম করেন না। এরপরই তিনি জানান তাঁর ফেরেশতাদের কথা, যারা তাঁর মহিমান্বিত আরশ ঘিরে আছে।"
          },
          {
            "en": "Who is the you who sees? At-Tabari, al-Qurtubi and al-Muyassar take the address to be to the Prophet ﷺ: you will see, O Muhammad, or, in al-Muyassar's words, O Prophet. As-Sa'di leaves it open: you who look upon that great Day, whoever you are. Both readings are on the page, and the second takes nothing from the first. Al-Qurtubi also fixes the time in his gloss: the angels encircle the Throne on that Day. The surah's last look, then, is not at the gates but at the angels and the Throne.",
            "bn": "যে দেখবে, সেই ‘তুমি’ কে? তাবারী, কুরতুবী ও মুয়াসসারের মতে সম্বোধন নবী ﷺ-কে: হে মুহাম্মাদ, তুমি দেখবে। মুয়াসসারের ভাষায়, হে নবী। সা'দী ব্যাপারটা খোলা রাখেন: সেই মহাদিবসের যে-কোনো দর্শক, তুমি যে-ই হও। দুটি পাঠই তাফসীরে আছে, আর দ্বিতীয়টি প্রথমটি থেকে কিছু কেড়ে নেয় না। কুরতুবী সময়টাও বেঁধে দেন: ফেরেশতারা আরশ ঘিরে থাকবে সেই দিন। সূরার শেষ দৃষ্টি তাই দরজাগুলোর দিকে নয়, ফেরেশতা আর আরশের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Edges, Sides and a Small Min",
          "bn": "কিনারা, পাশ আর ছোট্ট ‘মিন’"
        },
        "p": [
          {
            "en": "Haffin is glossed by most of the commentators here as muhdiqin, encircling. At-Tabari gives that word from Qatada and from as-Suddi, and al-Qurtubi uses it too. Al-Baghawi stacks three: encircling, surrounding the Throne, and going round it at its hawafi, that is, its sides. Al-Qurtubi traces the word to hafat, the edges and sides of a thing. On its singular the grammarians part ways: al-Akhfash says it is haff, while al-Farra' says it has none, since the name falls on them only when they are gathered. At-Tabari and as-Suddi gloss al-'arsh as as-sarir, the throne-seat, and this article keeps to that gloss.",
            "bn": "হাফফীন শব্দের ব্যাখ্যায় এখানকার বেশির ভাগ তাফসীরকার বলেছেন মুহদিকীন, অর্থাৎ চারদিক থেকে ঘিরে থাকা। তাবারী শব্দটি এনেছেন কাতাদা ও সুদ্দী থেকে, কুরতুবীও একই শব্দ নেন। বাগাভী তিনটি কথা পরপর সাজান: ঘিরে আছে, আরশকে বেষ্টন করে আছে, আর তার হাওয়াফী অর্থাৎ পাশগুলো ধরে চারদিকে আছে। কুরতুবী শব্দটির মূল খোঁজেন হাফাত-এ, যার মানে কোনো জিনিসের কিনারা ও পাশ। একবচন নিয়ে ব্যাকরণবিদেরা একমত নন। আখফাশ বলেন, একবচন হাফফ। ফাররা বলেন, এর কোনো একবচন নেই, কারণ নামটি তাদের উপর খাটে কেবল যখন তারা একসঙ্গে থাকে। আর আল-আরশ শব্দের অর্থ তাবারী ও সুদ্দী বলেছেন আস-সারীর, অর্থাৎ সিংহাসন। এ লেখা সেই ব্যাখ্যার বাইরে যাবে না।"
          },
          {
            "en": "Then the small word min in min hawli, from around. Why is it there, when haffina hawla al-'arsh would carry the meaning? At-Tabari records a dispute among the grammarians. A Basran grammarian held that min was added for emphasis, as in ma ja'ani min ahad, not a soul came to me. Others answered that words like hawl and qabl are adverbs, which take min or drop it freely. At-Tabari's own preference is emphasis. Al-Qurtubi gives the adverb explanation first, that a verb reaches an adverb with a particle or without, and then al-Akhfash's view that min is extra, for emphasis.",
            "bn": "এরপর মিন হাওলি কথাটির ছোট্ট ‘মিন’। হাফফীনা হাওলাল আরশ বললেই তো অর্থ পূর্ণ হতো, তাহলে মিন কেন? তাবারী জানান, এ নিয়ে ব্যাকরণবিদদের মধ্যে মতভেদ আছে। বসরার এক ব্যাকরণবিদের মতে মিন যোগ হয়েছে জোর দেওয়ার জন্য, যেমন মা জাআনী মিন আহাদ: আমার কাছে কেউই আসেনি। অন্যরা জবাব দেন, হাওল আর কাবলের মতো শব্দ ক্রিয়াবিশেষণ। এগুলোর আগে মিন বসতেও পারে, বাদও পড়তে পারে। তাবারী নিজে জোর দেওয়ার মতটিকেই পছন্দ করেন। কুরতুবী আগে ক্রিয়াবিশেষণের ব্যাখ্যা দেন: ক্রিয়া ক্রিয়াবিশেষণে পৌঁছায় অব্যয় দিয়েও, অব্যয় ছাড়াও। তারপর আনেন আখফাশের মত, মিন এখানে অতিরিক্ত, জোর দেওয়ার জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Praise Woven Into Glorifying",
          "bn": "প্রশংসায় গাঁথা তাসবীহ"
        },
        "p": [
          {
            "en": "Yusabbihuna bi-hamdi rabbihim: they glorify with the praise of their Lord. At-Tabari reads it as prayer: they pray around Allah's Throne in thanks to Him. He adds a point of usage. Arabs sometimes put the ba' into tasbih and sometimes leave it out, saying sabbih bi-hamdi-llah and sabbih hamda-llah alike, and the Qur'an does both: sabbih isma rabbika al-a'la (87:1), and fa-sabbih bi-smi rabbika al-'azim (56:74). Al-Qurtubi relays the same observation from ath-Tha'labi. Al-Muyassar gives the plain sense of the verb: they declare their Lord free of everything that does not befit Him.",
            "bn": "ইউসাব্বিহূনা বিহামদি রাব্বিহিম: তারা তাদের রবের প্রশংসাসহ তাঁর পবিত্রতা ঘোষণা করে। তাবারী একে নামায হিসেবে পড়েন: আল্লাহর শোকর আদায়ে তারা তাঁর আরশের চারপাশে নামায পড়ে। সঙ্গে তিনি ভাষার একটি রীতিও জানান। আরবরা তাসবীহের সঙ্গে কখনো ‘বা’ যোগ করে, কখনো বাদ দেয়। সাব্বিহ বিহামদিল্লাহ আর সাব্বিহ হামদাল্লাহ, দুটোই তারা বলে। কুরআনেও দুটোই আছে: সাব্বিহিসমা রাব্বিকাল আ'লা (৮৭:১), আর ফাসাব্বিহ বিসমি রাব্বিকাল আযীম (৫৬:৭৪)। কুরতুবী একই কথা সা'লাবী থেকে উদ্ধৃত করেন। মুয়াসসার ক্রিয়াটির সরল অর্থ দেন: যা কিছু তাঁর মর্যাদার উপযুক্ত নয়, তা থেকে তারা তাদের রবকে পবিত্র ঘোষণা করে।"
          },
          {
            "en": "Ibn Kathir unfolds the verb into a series: they glorify their Lord, extol Him, magnify Him, hallow Him, and declare Him free of every defect and of injustice. That last word fits the moment, for he places their glorifying just as the case has been separated, the matter decided and the verdict given with justice. As-Sa'di describes them standing in their Lord's service, gathered round His Throne, humbled before His majesty, acknowledging His perfection, absorbed in His beauty. Their tasbih, he says, declares Him free of all that does not befit His majesty, whether the idolaters ascribed it to Him or not.",
            "bn": "ইবন কাসীর ক্রিয়াটিকে কয়েকটি ধাপে খুলে দেখান: তারা তাদের রবের পবিত্রতা ঘোষণা করে, তাঁর মহিমা গায়, তাঁর বড়ত্ব স্বীকার করে, তাঁকে পবিত্র বলে, আর সব ত্রুটি ও জুলুম থেকে তাঁকে মুক্ত ঘোষণা করে। শেষ শব্দটি মুহূর্তের সঙ্গে মিলে যায়। কারণ তাঁর বর্ণনায় এই তাসবীহ আসে ঠিক তখন, যখন মামলার নিষ্পত্তি হয়ে গেছে, বিষয়টির ফয়সালা হয়ে গেছে, রায় হয়েছে ন্যায়ের সঙ্গে। সা'দী তাদের ছবি আঁকেন এভাবে: রবের খেদমতে তারা দাঁড়িয়ে, তাঁর আরশের চারপাশে জড়ো হয়ে, তাঁর প্রতাপের সামনে বিনীত, তাঁর পূর্ণতা স্বীকার করে, তাঁর সৌন্দর্যে ডুবে আছে। তিনি বলেন, তাদের তাসবীহ ঘোষণা করে যে তাঁর প্রতাপের অযোগ্য সবকিছু থেকে তিনি পবিত্র, মুশরিকরা তা তাঁর উপর আরোপ করুক বা না করুক।"
          }
        ]
      },
      {
        "h": {
          "en": "Delight Where Duty Was",
          "bn": "দায়ের জায়গায় আনন্দ"
        },
        "p": [
          {
            "en": "Al-Qurtubi adds a word on the manner of that glorifying: the angels do it taking delight in it, not as worship imposed on them, and he glosses it, as at-Tabari does, as praying around the Throne in thanks to their Lord. Al-Baghawi brings the same idea as a report introduced with it is said: this is a tasbih of delight, not a tasbih of worship, because obligation falls away on that Day. Al-Qurtubi states the point in his own voice and gives no reason; al-Baghawi supplies the reason, under it is said.",
            "bn": "সেই তাসবীহের ধরন নিয়ে কুরতুবী একটি কথা যোগ করেন: ফেরেশতারা তা করে আনন্দ নিয়ে, চাপিয়ে দেওয়া ইবাদত হিসেবে নয়। এরপর তাবারীর মতো তিনিও ব্যাখ্যা দেন, রবের শোকর আদায়ে তারা আরশের চারপাশে নামায পড়ে। বাগাভী একই ভাবনা আনেন ‘বলা হয়’ দিয়ে: এ আনন্দের তাসবীহ, ইবাদতের তাসবীহ নয়, কারণ সেদিন তাকলীফ, অর্থাৎ বিধান পালনের দায়, উঠে যায়। কুরতুবী কথাটি বলেন নিজের ভাষায়, কোনো কারণ দেখান না। বাগাভী কারণটা দেন, তবে ‘বলা হয়’-এর আড়ালে।"
          },
          {
            "en": "The reading draws a line between two kinds of glorifying. Here, praise is commanded, and a believer keeps it up even on days when the heart is slow. There, on this reading, the same words are said for the sweetness of saying them. The texts describe the angels on that Day; they set nothing against anyone's prayer today. What a reader can take is a direction of travel: the remembrance kept up now as a duty is the very remembrance that can, with time, become something loved.",
            "bn": "এ পাঠ দুই ধরনের তাসবীহের মধ্যে একটা রেখা টানে। এখানে প্রশংসা আদেশ হিসেবে আসে। মন যেদিন ভারী হয়ে থাকে, সেদিনও মুমিন তা চালিয়ে যান। সেখানে, এ পাঠ অনুযায়ী, একই কথা বলা হবে শুধু বলার মাধুর্যের জন্য। তাফসীরগুলো সেই দিনের ফেরেশতাদের বর্ণনা দেয়। আজ কারও নামাযকে তার বিপরীতে দাঁড় করায় না। পাঠক এখান থেকে একটা দিশা নিতে পারেন: যে জিকির আজ দায় হিসেবে চালিয়ে যাওয়া হয়, সময়ের সঙ্গে সেই জিকিরই প্রিয় হয়ে উঠতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Between Whom the Verdict Fell",
          "bn": "রায় কাদের মাঝে"
        },
        "p": [
          {
            "en": "Wa qudiya baynahum bil-haqq: and judgement was given between them with truth. The clause repeats words from 39:69, and the commentators differ over who them is. Ibn Kathir: between all creatures. As-Sa'di: between the first and the last of creation. Al-Qurtubi and al-Baghawi: between the people of Paradise and the people of the Fire. At-Tabari: between the prophets who were brought, the witnesses, and their nations, the gathering set out in 39:69; al-Qurtubi records this too, under it is said. The readings sit side by side, and the verse does not choose among them.",
            "bn": "ওয়া কুদিয়া বাইনাহুম বিল-হাক্ক: আর তাদের মাঝে সত্যের সঙ্গে ফয়সালা করা হলো। বাক্যটি ৩৯:৬৯ আয়াতের কথাই আবার বলে। ‘তাদের’ বলতে কারা, তা নিয়ে তাফসীরকারদের মত ভিন্ন। ইবন কাসীর বলেন, সমস্ত সৃষ্টির মাঝে। সা'দী বলেন, সৃষ্টির আগের ও পরের সবার মাঝে। কুরতুবী ও বাগাভীর মতে, জান্নাতবাসী আর জাহান্নামবাসীর মাঝে। তাবারীর মতে, উপস্থিত করা নবীগণ, সাক্ষীগণ ও তাদের উম্মতের মাঝে, যাদের সমাবেশের কথা ৩৯:৬৯ আয়াতে এসেছে। কুরতুবীও ‘বলা হয়’ দিয়ে এ মতটি এনেছেন। মতগুলো পাশাপাশি থাকে, আয়াত নিজে এদের কোনোটিকে বেছে নেয় না।"
          },
          {
            "en": "What the judgement does is told in plain terms. At-Tabari and al-Muyassar both say Allah settled the people of faith in Paradise and the people of disbelief in the Fire; at-Tabari specifies faith in Allah and in what His messengers brought. As-Sa'di explains bil-haqq as a truth with no ambiguity in it, which even the party it goes against does not deny. Ibn Kathir's three verbs make the same point: the case separated, the matter decided, the verdict given with justice. The verse records no debate still running, only a decision with nothing left open.",
            "bn": "ফয়সালার ফল সোজা কথায় বলা আছে। তাবারী ও মুয়াসসার দুজনেই বলেন, আল্লাহ ঈমানদারদের জান্নাতে আর কুফরকারীদের জাহান্নামে থাকার জায়গা দিলেন। তাবারী স্পষ্ট করেন, ঈমান মানে আল্লাহর উপর আর তাঁর রাসূলরা যা এনেছেন তার উপর ঈমান। সা'দী বিল-হাক্ক-এর ব্যাখ্যা দেন এভাবে: এমন সত্য, যাতে কোনো অস্পষ্টতা নেই, আর রায় যার বিরুদ্ধে যায় সেও তা অস্বীকার করে না। ইবন কাসীরের তিনটি ক্রিয়াও একই কথা বলে: মামলার নিষ্পত্তি, বিষয়ের ফয়সালা, ন্যায়ের সঙ্গে রায়। আয়াত তাই কোনো চলমান বিতর্কের খবর দেয় না। খবর দেয় এমন এক সিদ্ধান্তের, যার কিছুই আর খোলা নেই।"
          },
          {
            "en": "This needs saying plainly. The verse describes the judgement between the people of Paradise and the people of the Fire on that Day, given by Allah alone. It licenses nothing against any living person or community, and it hands no reader a verdict to pass on a neighbour, a rival or a nation. What it gives the reader is a question about the reader's own record, while that record can still be added to.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি সেই দিনে জান্নাতবাসী ও জাহান্নামবাসীর মাঝে বিচারের বর্ণনা দেয়, আর সে বিচার করেন কেবল আল্লাহ। জীবিত কোনো মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। প্রতিবেশী, প্রতিদ্বন্দ্বী বা কোনো জাতির উপর রায় ঘোষণার ভার কোনো পাঠকের হাতে তুলে দেয় না। পাঠককে সে দেয় কেবল একটি প্রশ্ন, তার নিজের আমলনামা নিয়ে, যতক্ষণ সেখানে কিছু যোগ করার সময় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Praise With No Speaker",
          "bn": "বক্তার নাম ছাড়া প্রশংসা"
        },
        "p": [
          {
            "en": "Wa qila al-hamdu lillahi rabbi al-'alamin: and it was said, praise belongs to Allah, Lord of the worlds. The verb is passive and the sayer is not named, and Ibn Kathir builds on exactly that. The saying, he notes, is not ascribed to any speaker but left open, which shows that all creatures bore witness to Him with praise. In his words the whole of existence spoke it, what has speech and the dumb beasts alike, praising Allah for His judgement and His justice. As-Sa'di reads the silence the same way: the sayer goes unmentioned to show that all creation spoke the praise of their Lord and His wisdom.",
            "bn": "ওয়া কীলাল হামদু লিল্লাহি রাব্বিল আলামীন: আর বলা হলো, সব প্রশংসা আল্লাহর, যিনি সারা জগতের রব। ক্রিয়াটি কর্মবাচ্যে, বক্তার নাম নেই। ইবন কাসীর ঠিক এখান থেকেই কথা শুরু করেন। তিনি বলেন, কথাটি কোনো বক্তার দিকে সম্পৃক্ত করা হয়নি, খোলা রাখা হয়েছে। এতে বোঝা যায়, সমস্ত সৃষ্টি তাঁর প্রশংসার সাক্ষ্য দিয়েছে। তাঁর ভাষায়, গোটা সৃষ্টিজগৎ কথাটি উচ্চারণ করেছে, যাদের বাকশক্তি আছে তারাও, বাকহীন পশুরাও। সবাই আল্লাহর ফয়সালা ও ন্যায়ের জন্য তাঁর প্রশংসা করেছে। সা'দীও নীরবতাটিকে একইভাবে পড়েন: বক্তার উল্লেখ নেই, যাতে বোঝা যায় সব সৃষ্টি তাদের রবের প্রশংসা আর তাঁর প্রজ্ঞার কথা উচ্চারণ করেছে।"
          },
          {
            "en": "Others name a speaker. Al-Qurtubi says the believers say it: praise to Allah for the favours and kindness He rewarded us with, and for helping us against those who wronged us. Al-Baghawi says the people of Paradise say it, in thanks to Allah, when His promise to them has been fulfilled. Al-Qurtubi also records, under it is said, that the words are the angels', and on that view their praise is for His justice and His decree. At-Tabari names no sayer: in his gloss the close of the judgement was sealed with thanks to Him who began their creation. These are the sides, and the verse leaves its sayer unnamed.",
            "bn": "অন্যরা বক্তার নাম বলেন। কুরতুবীর মতে কথাটি বলবে মুমিনরা: সব প্রশংসা আল্লাহর, তিনি প্রতিদান হিসেবে আমাদের যে নিয়ামত ও অনুগ্রহ দিয়েছেন তার জন্য, আর যারা আমাদের উপর জুলুম করেছিল তাদের বিরুদ্ধে আমাদের সাহায্য করার জন্য। বাগাভীর মতে বলবে জান্নাতবাসীরা, আল্লাহর শোকর হিসেবে, যখন তাদের সঙ্গে করা তাঁর ওয়াদা পূর্ণ হলো। কুরতুবী ‘বলা হয়’ দিয়ে আরেকটি মতও আনেন: কথাটি ফেরেশতাদের। সে হিসেবে তাদের প্রশংসা তাঁর ন্যায় ও ফয়সালার জন্য। তাবারী কোনো বক্তার নাম বলেন না। তাঁর ব্যাখ্যায় বিচারের সমাপ্তি টানা হলো তাঁর শোকর দিয়ে, যিনি তাদের সৃষ্টির সূচনা করেছিলেন। মতগুলো এই, আর আয়াত বক্তাকে নামহীনই রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Favour Praised, Justice Praised",
          "bn": "অনুগ্রহের প্রশংসা, ন্যায়ের প্রশংসা"
        },
        "p": [
          {
            "en": "Al-Muyassar and as-Sa'di use the same pair of phrases for what this praise holds. It is said over what Allah decreed between the people of Paradise and the people of the Fire, and it is two praises at once: a praise of grace and favour, and a praise of justice and wisdom. At-Tabari's gloss reaches as wide: thanks to Him who began their creation, to whom divinity belongs, and who owns all that is in the heavens and the earth, angels, jinn, humans and every other kind of creature.",
            "bn": "এই প্রশংসার ভেতরে কী আছে, তা বলতে মুয়াসসার ও সা'দী একই জোড়া কথা ব্যবহার করেন। জান্নাতবাসী ও জাহান্নামবাসীর ব্যাপারে আল্লাহ যে ফয়সালা দিলেন, তার উপর কথাটি বলা হয়। আর তা একসঙ্গে দুই প্রশংসা: অনুগ্রহ ও কল্যাণের প্রশংসা, আর ন্যায় ও প্রজ্ঞার প্রশংসা। তাবারীর ব্যাখ্যাও ততটাই বিস্তৃত: শোকর তাঁর, যিনি তাদের সৃষ্টির সূচনা করেছেন, উপাস্য হওয়ার অধিকার যাঁর, আর আসমান-জমিনের সব সৃষ্টি যাঁর মালিকানায়, ফেরেশতা, জিন, মানুষ আর বাকি সব রকমের সৃষ্টি।"
          },
          {
            "en": "Read beside the two crowds of 39:71 to 39:73, the pair falls naturally on the two outcomes: favour toward those admitted, justice toward those condemned. The second praise is the harder to say. People praise readily when an outcome goes their way. To praise a verdict because it is just, whoever it falls on, is to trust the Judge above our own wishes. A believer can practise that now: thanking Allah in ease, and, in a loss or a ruling that goes against us, still saying that He is just and wise.",
            "bn": "৩৯:৭১ থেকে ৩৯:৭৩ আয়াতের দুই দলের পাশে রেখে পড়লে জোড়াটি স্বাভাবিকভাবেই দুই পরিণতির উপর বসে যায়: যাদের ভেতরে নেওয়া হলো তাদের প্রতি অনুগ্রহ, যাদের বিরুদ্ধে রায় গেল তাদের প্রতি ন্যায়। দ্বিতীয় প্রশংসাটিই বলা কঠিন। ফল নিজের পক্ষে গেলে মানুষ সহজেই প্রশংসা করে। কিন্তু রায় ন্যায্য বলে তার প্রশংসা করা, সে রায় যার উপরই পড়ুক, মানে নিজের ইচ্ছার চেয়ে বিচারকের উপর বেশি ভরসা রাখা। মুমিন এখনই এর অনুশীলন করতে পারেন। সুখের দিনে আল্লাহর শোকর করুন। আর ক্ষতি হলে বা কোনো রায় নিজের বিরুদ্ধে গেলেও বলুন, তিনি ন্যায়পরায়ণ, তিনি প্রজ্ঞাময়।"
          }
        ]
      },
      {
        "h": {
          "en": "Opened and Closed With Praise",
          "bn": "প্রশংসায় শুরু, প্রশংসায় শেষ"
        },
        "p": [
          {
            "en": "Qatada's remark on this verse is carried by at-Tabari, Ibn Kathir and al-Qurtubi. Allah opened the beginning of creation with praise, saying al-hamdu lillahi alladhi khalaqa as-samawati wa al-ard, praise belongs to Allah who created the heavens and the earth (6:1), and He closed it with praise, saying: and judgement was given between them with truth, and it was said, praise belongs to Allah, Lord of the worlds. On this reading, the story of creation has praise at both ends.",
            "bn": "এ আয়াত নিয়ে কাতাদার একটি মন্তব্য তাবারী, ইবন কাসীর ও কুরতুবী তিনজনেই এনেছেন। আল্লাহ সৃষ্টির সূচনা করেছেন প্রশংসা দিয়ে: আলহামদু লিল্লাহিল্লাযী খালাকাস সামাওয়াতি ওয়াল আরদ, সব প্রশংসা আল্লাহর, যিনি আসমান ও জমিন সৃষ্টি করেছেন (৬:১)। আর শেষও করেছেন প্রশংসা দিয়ে: আর তাদের মাঝে সত্যের সঙ্গে ফয়সালা করা হলো, আর বলা হলো, সব প্রশংসা আল্লাহর, যিনি সারা জগতের রব। এ পাঠ অনুযায়ী সৃষ্টির কাহিনির দুই প্রান্তেই প্রশংসা।"
          },
          {
            "en": "On narrations: none of the commentaries fetched for this verse attaches a sound hadith to it. Al-Qurtubi closes his commentary on the surah with a report from Ibn 'Umar (RA) concerning the Prophet ﷺ and the end of this surah. He introduces it only with it is narrated, names no collection and gives no grading, so it is mentioned here and nothing is built on it.",
            "bn": "বর্ণনার কথা: এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। কুরতুবী সূরার তাফসীর শেষ করেন ইবন উমর (রাঃ) থেকে একটি বর্ণনা দিয়ে, যা নবী ﷺ ও এ সূরার শেষাংশ বিষয়ে। তিনি তা আনেন কেবল ‘বর্ণিত আছে’ বলে, কোনো হাদীসগ্রন্থের নাম বলেন না, মানও জানান না। তাই এখানে শুধু উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হয়নি।"
          },
          {
            "en": "In al-Qurtubi's text, Qatada's words are followed by a conclusion: following that example is binding, by opening every matter with His praise and closing it with His praise. Two of the commentators close their work on the surah in that spirit. As-Sa'di ends his commentary on the surah with the words by the praise of Allah and His help, and Ibn Kathir ends his with and to Allah belongs praise. A reader can carry the same habit into a day, a meal, a piece of work or a lesson, and so practise now the words that will close that Day.",
            "bn": "কুরতুবীর লেখায় কাতাদার কথার পরেই একটি সিদ্ধান্ত আসে: এই আদর্শ মেনে চলা জরুরি, অর্থাৎ প্রতিটি কাজ শুরু করা তাঁর প্রশংসা দিয়ে, শেষ করাও তাঁর প্রশংসা দিয়ে। দুজন তাফসীরকার এ সূরার তাফসীর সেই ভাবেই শেষ করেছেন। সা'দী সূরার তাফসীর শেষ করেন এ কথায়: আল্লাহর প্রশংসা ও তাঁর সাহায্যে সমাপ্ত। ইবন কাসীর শেষ করেন: আর প্রশংসা আল্লাহরই। পাঠকও এ অভ্যাস নিজের দিন, খাবার, কাজ বা পড়াশোনায় নিয়ে আসতে পারেন। তাহলে যে কথায় সেই দিনের সমাপ্তি হবে, তার অনুশীলন আজই শুরু হয়ে যায়।"
          }
        ]
      }
    ]
  }
});
