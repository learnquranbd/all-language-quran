/**
 * Tadabbur long-form articles — surah 41.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "41:2": {
    "sections": [
      {
        "h": {
          "en": "Four Words After Ha-Mim",
          "bn": "হা-মীমের পরে চারটি শব্দ"
        },
        "p": [
          {
            "en": "Fussilat opens with the two letters Ha-Mim in 41:1, and then four Arabic words make up the whole of 41:2: tanzilun mina r-rahmani r-rahim, a sending down from the Entirely Merciful, the Especially Merciful. The abridged English Ibn Kathir notes that the surah was revealed in Makkah. None of the commentaries consulted for this verse explains the letters themselves, and this article claims no meaning for them. Its subject is the four words, which name the source of everything the surah goes on to say.",
            "bn": "সূরা ফুসসিলাত শুরু হয় ৪১:১ আয়াতের দুটি হরফ দিয়ে: হা-মীম। তারপর ৪১:২ আয়াতের পুরোটাই মাত্র চারটি আরবি শব্দ: তানযীলুম মিনার রাহমানির রাহীম, পরম দয়াময়, পরম দয়ালুর কাছ থেকে নাযিল করা। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ জানায়, সূরাটি মক্কায় নাযিল হয়েছে। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই হরফ দুটির ব্যাখ্যা দেয়নি, আর এ লেখাও সেগুলোর কোনো অর্থ দাবি করে না। এখানে আলোচনা ওই চারটি শব্দ নিয়ে, যা সূরার পরের সব কথার উৎস চিনিয়ে দেয়।"
          },
          {
            "en": "Ma'arif al-Qur'an places the surah in its family. The seven surahs that begin with Ha-Mim are known as Al Ha-Mim or al-Hawamim, and words are added to their names to tell them apart: the Ha-Mim of Surah al-Mu'min, for instance, and for this surah, Ha-Mim as-Sajdah or Ha-Mim Fussilat. Both of these names, it says, are well known. The mushaf bears the count out: Ha-Mim stands at the head of every surah from 40 to 46, and in surah 42 it is followed by three further letters, 'Ayn Sin Qaf.",
            "bn": "মাআরিফুল কুরআন সূরাটিকে তার পরিবারের মধ্যে বসিয়ে দেখায়। হা-মীম দিয়ে শুরু হওয়া সাতটি সূরাকে বলা হয় আলে হা-মীম বা আল-হাওয়ামীম। আলাদা করে চেনার জন্য নামের সঙ্গে আরও শব্দ জুড়ে দেওয়া হয়, যেমন সূরা আল-মুমিনের হা-মীম। আর এ সূরাকে বলা হয় হা-মীম আস-সাজদাহ বা হা-মীম ফুসসিলাত। মাআরিফের ভাষায় দুটি নামই সুপরিচিত। মুসহাফ খুললেও হিসাবটা মেলে: ৪০ থেকে ৪৬ নম্বর পর্যন্ত প্রতিটি সূরার মাথায় আছে হা-মীম, আর ৪২ নম্বর সূরায় তার পরে আরও তিনটি হরফ: আইন, সীন, কাফ।"
          },
          {
            "en": "Ma'arif also names the first audience. The surah's first addressees, it says, were the Quraysh, among whom the Qur'an came down in their own language. They had witnessed its marvel and countless miracles of the Prophet ﷺ, and still turned away, not even bearing to listen. Ma'arif reads the first five verses as that story in brief. If so, 41:2 is where it starts: before 41:3 describes the Book, and before 41:4 and 41:5 report the turning away, this verse names who sent it.",
            "bn": "প্রথম শ্রোতারা কারা ছিল, মাআরিফ তাও জানায়। তার মতে সূরাটির প্রথম সম্বোধিত ছিল কুরাইশ, যাদের মাঝে তাদেরই ভাষায় কুরআন নাযিল হয়েছিল। তারা কুরআনের বিস্ময় দেখেছিল, নবী ﷺ-এর অগণিত মুজিযাও দেখেছিল। তবু মুখ ফিরিয়ে নিল, শুনতেও রাজি হলো না। মাআরিফ সূরার প্রথম পাঁচটি আয়াতকে এই কাহিনিরই সংক্ষেপ হিসেবে পড়ে। তাহলে কাহিনির শুরু ৪১:২ থেকে। ৪১:৩ কিতাবের বর্ণনা দেওয়ার আগে, ৪১:৪ ও ৪১:৫ মুখ ফেরানোর খবর দেওয়ার আগে, এ আয়াত জানিয়ে দেয় কে এটি পাঠিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Parsing the First Word",
          "bn": "প্রথম শব্দের ব্যাকরণ"
        },
        "p": [
          {
            "en": "The grammarians parse the first word in several ways, and al-Qurtubi lists them without choosing. Az-Zajjaj, giving the view of the Basrans, makes tanzil the subject and kitabun fussilat ayatuhu in 41:3 its predicate. Al-Farra' allows it to be the predicate of an implied hadha, this. Kitab may also be taken as a substitute for tanzil, or, on another view, as a description of it. A further view takes Ha-Mim as the predicate of an implied huwa, with tanzil a fresh subject and kitab its predicate. Al-Baghawi gives al-Akhfash for tanzil as the subject.",
            "bn": "প্রথম শব্দটির ব্যাকরণ নিয়ে কয়েকটি মত আছে। কুরতুবী সেগুলো একে একে তুলে ধরেন, কোনোটিকে বেছে নেন না। যাজ্জাজ বসরার ব্যাকরণবিদদের মত হিসেবে বলেন, তানযীল উদ্দেশ্য, আর ৪১:৩ আয়াতের কিতাবুন ফুসসিলাত আয়াতুহু তার বিধেয়। ফাররার মতে এটি উহ্য 'হাযা', অর্থাৎ 'এটি', শব্দের বিধেয়ও হতে পারে। কিতাব শব্দটিকে তানযীলের বদলও ধরা যায়, আর ভিন্ন এক মতে তা তানযীলের বিশেষণ। আরেক মতে হা-মীম উহ্য 'হুওয়া'-র বিধেয়, তানযীল নতুন উদ্দেশ্য, আর কিতাব তার বিধেয়। বাগাভী আখফাশের বরাতে তানযীলকে উদ্দেশ্য বলেন।"
          },
          {
            "en": "Whatever the parsing, the commentaries agree on what is being described. At-Tabari: this Qur'an is a sending down from the presence of the Rahman, the Rahim; He sent it down upon His Prophet Muhammad ﷺ. The Muyassar says the same of this noble Qur'an. As-Sa'di speaks of this majestic Book and beautiful Qur'an. Ibn Kathir recasts the noun: the Qur'an is munazzal, something sent down. At-Tabari's report of how some Basran grammarians join this verse to the next is discussed at 41:3. On every account, the four words are about the very recitation the listener is hearing.",
            "bn": "ব্যাকরণ যেভাবেই সাজানো হোক, তাফসীরগুলো একমত যে কথাটা কীসের। তাবারী বলেন: এই কুরআন রাহমান, রাহীমের নিকট থেকে নাযিল করা। তিনি তা নাযিল করেছেন তাঁর নবী মুহাম্মাদ ﷺ-এর উপর। মুয়াসসারও এই সম্মানিত কুরআন সম্পর্কে একই কথা বলে। সা'দী বলেন এই মহিমান্বিত কিতাব ও সুন্দর কুরআনের কথা। ইবন কাসীর শব্দটিকে একটু ঘুরিয়ে বলেন: কুরআন মুনাযযাল, অর্থাৎ নাযিলকৃত। বসরার কিছু ব্যাকরণবিদ এ আয়াতকে পরের আয়াতের সঙ্গে কীভাবে জোড়েন, তাবারীর সেই বিবরণের আলোচনা আছে ৪১:৩ আয়াতে। যার ব্যাখ্যাই ধরা হোক, চারটি শব্দের বিষয় শ্রোতার কানে আসা এই তিলাওয়াতই।"
          }
        ]
      },
      {
        "h": {
          "en": "Carried Down by the Spirit",
          "bn": "রূহের হাতে নেমে আসা"
        },
        "p": [
          {
            "en": "Ibn Kathir does not stop at the gloss. He sets two passages beside the verse. The first is 16:102: say, the Pure Spirit has brought it down from your Lord in truth. The second runs from 26:192 to 26:194: and indeed it is the revelation of the Lord of the worlds; the Trustworthy Spirit has brought it down upon your heart, that you may be of the warners. The second passage even uses the same word, tanzil. The abridged English Ibn Kathir glosses both Spirits as Jibril (AS).",
            "bn": "ইবন কাসীর শুধু অর্থ বলে থামেন না, আয়াতের পাশে আরও দুটি জায়গা রাখেন। প্রথমটি ১৬:১০২: বলো, রূহুল কুদুস তোমার রবের কাছ থেকে সত্যসহ এটি নাযিল করেছেন। দ্বিতীয়টি ২৬:১৯২ থেকে ২৬:১৯৪: নিশ্চয়ই এটি জগতসমূহের রবের নাযিল করা। বিশ্বস্ত রূহ এটি নিয়ে নেমে এসেছেন তোমার হৃদয়ে, যেন তুমি সতর্ককারীদের একজন হও। দ্বিতীয় জায়গাটিতে এমনকি একই শব্দ আছে: তানযীল। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ দুই জায়গার রূহকেই জিবরীল (আঃ) বলে ব্যাখ্যা করে।"
          },
          {
            "en": "Read together, the passages trace a route. This verse names the source: the Entirely Merciful, the Especially Merciful. Ibn Kathir's two parallels name the carrier, the Spirit, and the place of arrival, the heart of the Prophet ﷺ. At-Tabari and the Muyassar name the recipient outright: He sent it down upon His Prophet Muhammad ﷺ. And 26:194 names the purpose, that he may warn. The Spirit's own part is discussed in the articles on 16:102 and 26:193 and is not reopened here. What 41:2 adds to the route is its first step, and two names for its Source.",
            "bn": "জায়গাগুলো একসঙ্গে পড়লে একটা পথ ফুটে ওঠে। এ আয়াত বলে উৎসের কথা: পরম দয়াময়, পরম দয়ালু। ইবন কাসীরের আনা দুটি আয়াত বলে বাহকের কথা, অর্থাৎ রূহ, আর গন্তব্যের কথা, অর্থাৎ নবী ﷺ-এর হৃদয়। তাবারী ও মুয়াসসার প্রাপকের নামই বলে দেন: তিনি এটি নাযিল করেছেন তাঁর নবী মুহাম্মাদ ﷺ-এর উপর। আর ২৬:১৯৪ বলে লক্ষ্যের কথা: যেন তিনি সতর্ক করেন। রূহের নিজের ভূমিকা নিয়ে আলোচনা আছে ১৬:১০২ ও ২৬:১৯৩ আয়াতের লেখায়, এখানে তা আবার খোলা হচ্ছে না। ৪১:২ এ পথে যোগ করে প্রথম ধাপটি, আর উৎসের পরিচয়ে দুটি নাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Names Side by Side",
          "bn": "পাশাপাশি দুটি নাম"
        },
        "p": [
          {
            "en": "The verse names its source by two names, ar-Rahman and ar-Rahim, the pair of the basmala at the head of this surah and of the Fatiha. Leaving the basmala aside, and the basmala that opens Sulayman's (AS) letter in 27:30 with it, the two names stand side by side in only four verses: 1:3 in the Fatiha; 2:163, after your god is one God; 59:22, after Knower of the unseen and the witnessed; and this verse. In the other three, they come in a declaration about Allah. Here they identify the source of a Book.",
            "bn": "আয়াতটি উৎসের পরিচয় দেয় দুটি নামে: আর-রাহমান ও আর-রাহীম। এ সূরার মাথায় আর সূরা ফাতিহার শুরুতে যে বিসমিল্লাহ, এ সেই নামজোড়া। বিসমিল্লাহ বাদ দিলে, আর ২৭:৩০ আয়াতে সুলাইমান (আঃ)-এর চিঠির শুরুর বিসমিল্লাহও বাদ দিলে, এই দুটি নাম পাশাপাশি এসেছে মাত্র চারটি আয়াতে। ফাতিহায় ১:৩; ২:১৬৩, যেখানে আগে বলা হয়েছে তোমাদের ইলাহ একমাত্র ইলাহ; ৫৯:২২, যেখানে আগে আছে গায়েব ও প্রকাশ্যের জ্ঞাতা; আর এই আয়াত। বাকি তিনটিতে নাম দুটি আসে আল্লাহর পরিচয়ের ঘোষণায়। এখানে আসে একটি কিতাবের উৎস চেনাতে।"
          },
          {
            "en": "As-Sa'di glosses the pair in a single clause: He whose mercy has encompassed all things. His wording is the Qur'an's own. In 7:156 Allah says, My mercy encompasses all things, and in 40:7, in the surah just before this, the angels who bear the Throne pray: our Lord, You have encompassed all things in mercy and knowledge. None of the commentaries consulted on this verse draws a distinction between the two names, so this article draws none. What as-Sa'di stresses instead is how far that mercy reaches, and, as the next section shows, what it gave.",
            "bn": "সা'দী নামজোড়ার ব্যাখ্যা দেন একটি বাক্যাংশে: যাঁর রহমত সবকিছুকে ঘিরে রেখেছে। কথাটা কুরআনেরই ভাষা। ৭:১৫৬ আয়াতে আল্লাহ বলেন, আমার রহমত সবকিছুকে ঘিরে আছে। আর ঠিক আগের সূরায়, ৪০:৭ আয়াতে, আরশ বহনকারী ফেরেশতারা দোয়া করেন: হে আমাদের রব, তুমি রহমত ও জ্ঞান দিয়ে সবকিছুকে ঘিরে রেখেছ। এ আয়াতের আলোচনায় যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই দুই নামের মধ্যে পার্থক্য টানেনি, তাই এ লেখাও টানছে না। সা'দীর জোর বরং রহমতের বিস্তারে, আর পরের অংশে যেমন দেখা যাবে, সেই রহমত কী দিয়েছে তাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sending as Mercy",
          "bn": "নাযিল করাটাই রহমত"
        },
        "p": [
          {
            "en": "As-Sa'di's main point comes next. Among the greatest and most sublime of His mercy, he writes, is the sending down of this Book. That sentence turns the verse from a statement of origin into a statement of gift. On his reading, the two names do not only tell the listener who sent the Qur'an. They tell him what kind of act the sending was: an act of mercy, and among its greatest. In the same sentence he calls what came through the Book among the most sublime of His blessings upon His servants.",
            "bn": "সা'দীর মূল কথাটা আসে এরপর। তিনি লেখেন, আল্লাহর রহমতের মধ্যে সবচেয়ে বড় ও মহিমান্বিতগুলোর একটি হলো এই কিতাব নাযিল করা। এ বাক্যে আয়াতটি আর শুধু উৎসের খবর থাকে না, হয়ে ওঠে দানের খবর। তাঁর পাঠে দুটি নাম শ্রোতাকে কেবল এটুকু বলে না যে কুরআন কে পাঠিয়েছেন। বলে দেয় পাঠানোর কাজটা কেমন ছিল: রহমতের কাজ, আর রহমতের মধ্যেও সবচেয়ে বড়গুলোর একটি। একই বাক্যে তিনি এ কিতাবের মাধ্যমে যা এসেছে তাকে বলেন বান্দাদের উপর আল্লাহর সবচেয়ে মহিমান্বিত নিয়ামতগুলোর একটি।"
          },
          {
            "en": "He then lists what came through it: knowledge, guidance, light, healing, mercy and abundant good. He cites no verses for the list, but several of its words are ones the Qur'an uses of itself. In 10:57, what has come from your Lord is instruction, healing for what is in the breasts, and guidance and mercy for the believers. In 17:82, what is sent down of the Qur'an is healing and mercy for the believers. In this very surah, 41:44 calls it guidance and healing for those who believe. The list is close to the Book's own account of what it carries.",
            "bn": "এরপর তিনি গুনে বলেন, এ কিতাবের মাধ্যমে কী কী এসেছে: জ্ঞান, হিদায়াত, নূর, শিফা, রহমত আর অঢেল কল্যাণ। তালিকার পক্ষে তিনি কোনো আয়াত উল্লেখ করেননি, তবে এর কয়েকটি শব্দ কুরআন নিজের সম্পর্কেই ব্যবহার করেছে। ১০:৫৭ আয়াতে রবের কাছ থেকে যা এসেছে তা উপদেশ, অন্তরে যা আছে তার শিফা, আর মুমিনদের জন্য হিদায়াত ও রহমত। ১৭:৮২ আয়াতে কুরআনের যা নাযিল হয় তা মুমিনদের জন্য শিফা ও রহমত। আর এই সূরাতেই ৪১:৪৪ আয়াত একে বলে ঈমানদারদের জন্য হিদায়াত ও শিফা। তালিকাটা তাই অনেকটা কিতাবের নিজের মুখে নিজের পরিচয়।"
          },
          {
            "en": "His closing words set the scale: it is the road to happiness in both abodes, this world and the Hereafter. So the mercy named in 41:2 is not a mood in which the Book happened to be sent. It reaches the reader through what the Book gives, now and later. A person who opens the mushaf for knowledge, for guidance in a decision, for light in a confusion, or for healing in a grief, is taking from that mercy in the very terms of as-Sa'di's list.",
            "bn": "তাঁর শেষ কথায় মাপটা বোঝা যায়: এ কিতাবই দুই জগতে, দুনিয়া ও আখিরাতে, সুখের পথ। তাহলে ৪১:২ আয়াতে যে রহমতের নাম, তা কিতাব পাঠানোর মুহূর্তের কোনো মেজাজ নয়। সেই রহমত পাঠকের কাছে পৌঁছায় কিতাব যা দেয় তার ভেতর দিয়ে, আজও, পরেও। কেউ যখন জ্ঞানের জন্য মুসহাফ খোলেন, কোনো সিদ্ধান্তে পথ খুঁজতে, বিভ্রান্তিতে আলো পেতে বা দুঃখে শিফা পেতে, তখন তিনি সা'দীর তালিকার ভাষাতেই সেই রহমত থেকে নিচ্ছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy Where Others Name Might",
          "bn": "অন্যরা যেখানে পরাক্রমের নাম নেয়"
        },
        "p": [
          {
            "en": "Four surahs around this one open with the same word: 39:1, 45:2 and 46:2 say the sending down of the Book is from Allah, the Mighty, the Wise, and 40:2 says from Allah, the Mighty, the Knowing. Of the other Hawamim, 42:3 names Allah, the Mighty, the Wise, as the One who reveals, and 43:2 and 44:2 swear by the clear Book. Mercy is not missing from those openings: 42:5 ends on the Forgiving, the Merciful, and 44:6 speaks of mercy from your Lord. But among the seven, only 41:2 makes mercy the name of the source.",
            "bn": "আশপাশের চারটি সূরা শুরু হয় একই শব্দে। ৩৯:১, ৪৫:২ ও ৪৬:২ বলে, কিতাবের নাযিল হওয়া পরাক্রমশালী, প্রজ্ঞাময় আল্লাহর কাছ থেকে। ৪০:২ বলে, পরাক্রমশালী, সর্বজ্ঞ আল্লাহর কাছ থেকে। বাকি হা-মীম সূরাগুলোর মধ্যে ৪২:৩ ওহী পাঠানো সত্তার নাম বলে পরাক্রমশালী, প্রজ্ঞাময় আল্লাহ, আর ৪৩:২ ও ৪৪:২ শপথ করে সুস্পষ্ট কিতাবের। এসব সূরার শুরুতে রহমত যে একেবারে নেই, তা নয়। ৪২:৫ শেষ হয় ক্ষমাশীল, পরম দয়ালু নামে, আর ৪৪:৬ বলে তোমার রবের পক্ষ থেকে রহমতের কথা। তবু সাতটির মধ্যে একমাত্র ৪১:২ উৎসের নামই দেয় রহমত দিয়ে।"
          },
          {
            "en": "The pattern holds across the whole Qur'an. Ten verses begin with the word tanzil: 20:4, 32:2, 36:5, 39:1, 40:2, 41:2, 45:2, 46:2, 56:80 and 69:43. They name the Lord of the worlds, the Creator of the earth and the high heavens, or the Mighty with the Wise or the Knowing. Only 36:5 brings in mercy, pairing the Mighty with the Merciful. This verse alone names the two mercy names and nothing else. Later in the surah, 41:42 uses the same word with two other names, a sending down from the Wise, the Praiseworthy, and Ibn Kathir's English quotes it in this opening passage.",
            "bn": "গোটা কুরআনেও ছবিটা একই। দশটি আয়াত শুরু হয় তানযীল শব্দ দিয়ে: ২০:৪, ৩২:২, ৩৬:৫, ৩৯:১, ৪০:২, ৪১:২, ৪৫:২, ৪৬:২, ৫৬:৮০ ও ৬৯:৪৩। এগুলোতে উৎসের নাম আসে জগতসমূহের রব, পৃথিবী ও সুউচ্চ আসমানের স্রষ্টা, কিংবা পরাক্রমশালীর সঙ্গে প্রজ্ঞাময় বা সর্বজ্ঞ। রহমতের কথা আছে শুধু ৩৬:৫ আয়াতে, সেখানে পরাক্রমশালীর সঙ্গে জোড়া পরম দয়ালু। দয়ার দুটি নাম, আর কোনো নাম নয়, আছে কেবল এই আয়াতে। সূরার পরের দিকে ৪১:৪২ আয়াত একই শব্দ আনে অন্য দুটি নামের সঙ্গে: প্রজ্ঞাময়, প্রশংসিতের কাছ থেকে নাযিল। ইবন কাসীরের ইংরেজি সংস্করণ সূরার শুরুর আলোচনাতেই এ আয়াত উদ্ধৃত করে।"
          },
          {
            "en": "None of the commentaries consulted for this verse remarks on the contrast, so what follows is a reader's observation and no more. Fussilat goes on to tell of people who would not hear, of 'Ad and Thamud, of hearing, sight and skins that bear witness, and 41:43 will say that your Lord is a possessor of forgiveness and a possessor of painful penalty. Before any of that, the surah names its source by mercy alone. The warnings that come later are sent by the same Merciful who is named here first.",
            "bn": "এ আয়াতের জন্য দেখা তাফসীরগুলোর কোনোটিই এই পার্থক্য নিয়ে কিছু বলেনি। তাই সামনের কথাটা পাঠকের নিজের পর্যবেক্ষণ, এর বেশি কিছু নয়। ফুসসিলাত সামনে বলবে এমন মানুষের কথা যারা শুনতে চায়নি, আদ ও সামূদের কথা, কান, চোখ আর চামড়ার সাক্ষ্য দেওয়ার কথা। ৪১:৪৩ আয়াত বলবে, তোমার রব ক্ষমার মালিক, আবার যন্ত্রণাদায়ক শাস্তিরও মালিক। এসবের আগে সূরাটি উৎসের পরিচয় দেয় কেবল রহমতের নামে। পরে যত সতর্কবাণী আসে, সবই পাঠান সেই একই দয়াময়, যাঁর নাম এখানে সবার আগে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mercy Turned Away From",
          "bn": "যে রহমত থেকে মুখ ফেরানো হলো"
        },
        "p": [
          {
            "en": "The verses that follow say how this mercy was first received. 41:4 calls the Book a giver of good tidings and a warner, and then reports: but most of them turn away, so they do not hear. Ibn Kathir's English explains that most of the Quraysh understood nothing of it at all, though it was so clear. Ma'arif goes further: leave aside understanding it, they could not even bear to listen to it. What they said in reply, in 41:5, is discussed in that verse's own article and is not retold here.",
            "bn": "এ রহমত প্রথমে কেমন অভ্যর্থনা পেয়েছিল, পরের আয়াতগুলো তা জানায়। ৪১:৪ আয়াত কিতাবটিকে বলে সুসংবাদদাতা ও সতর্ককারী, তারপর খবর দেয়: কিন্তু তাদের অধিকাংশ মুখ ফিরিয়ে নিল, তাই তারা শোনে না। ইবন কাসীরের ইংরেজি সংস্করণ ব্যাখ্যা করে, এত স্পষ্ট হওয়া সত্ত্বেও কুরাইশের অধিকাংশ এর কিছুই বোঝেনি। মাআরিফ আরও এক ধাপ এগিয়ে বলে, বোঝা তো দূরের কথা, তারা এটি শুনতেও সহ্য করতে পারত না। জবাবে তারা ৪১:৫ আয়াতে যা বলেছিল, তার আলোচনা আছে সেই আয়াতের নিজস্ব লেখায়, এখানে আবার বলা হচ্ছে না।"
          },
          {
            "en": "What 41:2 adds to that story is the weight of what was refused. If the sending down was, in as-Sa'di's words, among the greatest of His mercy, then the Quraysh were not turning from a hard demand or an obscure text. They were turning from a gift, sent in their own tongue, as Ma'arif stresses. Yet the passage does not say the mercy was withdrawn. 41:6 goes straight on to the Prophet ﷺ, a man like them, still calling them to take a straight course to Him and to seek His forgiveness.",
            "bn": "এ কাহিনিতে ৪১:২ যোগ করে প্রত্যাখ্যাত জিনিসটির ওজন। কিতাব নাযিল করা যদি সা'দীর কথামতো দয়াময়ের রহমতের সবচেয়ে বড় অংশগুলোর একটি হয়, তবে কুরাইশ কোনো কঠিন দাবি বা দুর্বোধ্য লেখা থেকে মুখ ফেরায়নি। তারা মুখ ফিরিয়েছিল এক দান থেকে, যা এসেছিল তাদের নিজেদের ভাষায়, মাআরিফ যে কথায় জোর দেয়। তবু এ অংশে রহমত ফিরিয়ে নেওয়ার কথা নেই। ৪১:৬ আয়াত সরাসরি চলে যায় নবী ﷺ-এর কথায়, যিনি তাদেরই মতো একজন মানুষ, আর তখনো তাদের ডাকছেন: তাঁর দিকে সোজা পথে চলো, তাঁর কাছে ক্ষমা চাও।"
          }
        ]
      },
      {
        "h": {
          "en": "Opening It as a Gift",
          "bn": "দান হিসেবে কিতাব খোলা"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith or an occasion of revelation to it, so none is quoted here. What the verse asks is simple. Before the surah says anything of the Book's detail, its language or its audience, it tells the reader two things: this came down, and it came from mercy. A reader who holds on to only those two can already change how a sitting with the mushaf begins: as someone addressed by the Merciful, rather than someone starting a task.",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে কোনো হাদীস বা নাযিলের প্রেক্ষাপট জুড়ে দেয়নি, তাই এখানে কোনো হাদীস উদ্ধৃত হয়নি। আয়াতটি যা চায় তা সহজ। কিতাবের বিস্তারিত বিবরণ, তার ভাষা বা শ্রোতাদের কথা বলার আগে সূরাটি পাঠককে দুটি কথা জানায়: এটি নাযিল হয়েছে, আর এসেছে রহমত থেকে। শুধু এ দুটি কথা মনে রাখলেই মুসহাফ নিয়ে বসার শুরুটা বদলে যেতে পারে। তখন আপনি দয়াময়ের সম্বোধন শুনতে বসেছেন, কোনো দায় সারতে নয়।"
          },
          {
            "en": "As-Sa'di's list can become the questions a reader brings. Which of these is it today: knowledge, guidance, light, healing? The verse also sets the tone for hearing what is hard. A Book sent down by the Merciful still warns; Ibn Kathir's parallel says it came down so that the Prophet ﷺ might be of the warners. But the warning arrives from the same source as the comfort, and the surah names that source by mercy first. Read that way, even its sternest verses belong to what was given.",
            "bn": "সা'দীর তালিকাটাই হতে পারে পাঠকের প্রশ্নের তালিকা। আজ আমি এর কাছে কোনটা চাইছি: জ্ঞান, হিদায়াত, নূর, না শিফা? কঠিন কথাগুলো কীভাবে শুনতে হবে, আয়াতটি সে সুরও বেঁধে দেয়। দয়াময়ের পাঠানো কিতাবও সতর্ক করে। ইবন কাসীরের আনা আয়াত বলে, এটি নাযিল হয়েছে যেন নবী ﷺ সতর্ককারীদের একজন হন। কিন্তু সতর্কবাণী আসে সান্ত্বনার সেই একই উৎস থেকে, আর সূরাটি সে উৎসের পরিচয় দেয় সবার আগে রহমত দিয়ে। এভাবে পড়লে এর কঠোরতম আয়াতগুলোও সেই দানেরই অংশ।"
          }
        ]
      }
    ]
  },
  "41:3": {
    "sections": [
      {
        "h": {
          "en": "What the Revelation Is",
          "bn": "নাজিল হওয়া বাণীর পরিচয়"
        },
        "p": [
          {
            "en": "The surah opens with the letters Ha-Mim, and 41:2 then names the source of what follows: a revelation from the Entirely Merciful, the Especially Merciful. Those two verses are not this article's subject, and the letters are left without comment here. Verse 41:3 continues straight on: kitabun fussilat ayatuhu, a Book whose verses have been set out distinctly. The abridged English Ibn Kathir notes that the surah was revealed in Makkah, and heads its opening passage 'Description of the Qur'an, and what those who turn away from it say'.",
            "bn": "সূরার শুরু হা-মীম হরফ দুটি দিয়ে। তারপর ৪১:২ জানিয়ে দেয়, যা আসছে তা কোথা থেকে: পরম দয়াময়, পরম দয়ালুর কাছ থেকে নাজিল হওয়া বাণী। ওই দুটি আয়াত এ লেখার বিষয় নয়, আর হরফগুলো নিয়েও এখানে কোনো আলোচনা নেই। ৪১:৩ সোজা কথাটা এগিয়ে নেয়: কিতাবুন ফুসসিলাত আয়াতুহু, এক কিতাব, যার আয়াতগুলো আলাদা আলাদা করে খুলে বলা। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ জানায়, সূরাটি নাজিল হয়েছে মক্কায়। শুরুর অংশের শিরোনাম সেখানে: কুরআনের বর্ণনা, আর যারা তা থেকে মুখ ফিরিয়ে নেয় তারা কী বলে।"
          },
          {
            "en": "At-Tabari records how some Basran grammarians tie the two verses together. On their reading, kitabun is the predicate of a subject left unstated: God is informing us that the revelation is a Book. So 41:2 tells where the words come from, and 41:3 tells what they are. The abridged English Ibn Kathir takes 41:2 to mean that the Qur'an is revealed from the Most Gracious, the Most Merciful, and then turns to the description this verse supplies, phrase by phrase, which is the order followed below.",
            "bn": "দুই আয়াত কীভাবে জোড়া লাগে, তাবারী তা জানান বসরার কিছু ব্যাকরণবিদের মত উদ্ধৃত করে। তাঁদের মতে কিতাবুন শব্দটি এমন এক বাক্যের বিধেয়, যার উদ্দেশ্য উহ্য রাখা হয়েছে। আল্লাহ খবর দিচ্ছেন, নাজিল হওয়া বাণীটি এক কিতাব। তাহলে ৪১:২ বলে কথাগুলো কোথা থেকে এসেছে, আর ৪১:৩ বলে সেগুলো কী। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৪১:২-এর অর্থ করে এভাবে: কুরআন নাজিল হয়েছে পরম করুণাময়, পরম দয়ালুর কাছ থেকে। তারপর তিনি এ আয়াতের বর্ণনায় যান, একটার পর একটা বাক্যাংশ ধরে। নিচের আলোচনাও সেই ক্রমেই চলবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Verses Made Plain",
          "bn": "খুলে বলা আয়াত"
        },
        "p": [
          {
            "en": "The first glosses on fussilat ayatuhu are short. At-Tabari explains it as a Book whose verses have been made clear, bayyinat, and supports this with a report from as-Suddi, through a chain he names, that says the same thing in the same words: bayyinat ayatuhu. Al-Baghawi gives that single word and moves on. Al-Qurtubi pairs it with another: bayyinat wa fussirat, made clear and explained. So the plainest sense the commentators give is simply that nothing in the verses has been left obscure. The verb does not name who set the verses out, and the glosses do not pause there, since 41:2 has already named the revelation's source.",
            "bn": "ফুসসিলাত আয়াতুহু-এর প্রথম দিকের ব্যাখ্যাগুলো ছোট। তাবারী অর্থ করেন: এমন কিতাব, যার আয়াতগুলো স্পষ্ট করা হয়েছে, বুইয়িনাত। সমর্থনে তিনি সুদ্দীর একটি বর্ণনা আনেন, বর্ণনাকারীদের পরম্পরাসহ। সুদ্দীও হুবহু একই কথা বলেন: বুইয়িনাত আয়াতুহু। বাগাভী ওই একটি শব্দ বলেই সামনে এগিয়ে যান। কুরতুবী তার সঙ্গে আরেকটি শব্দ জোড়েন: বুইয়িনাত ওয়া ফুসসিরাত, স্পষ্ট করা হয়েছে এবং ব্যাখ্যা করা হয়েছে। অর্থাৎ তাফসীরকারদের দেওয়া সবচেয়ে সরল অর্থ হলো, আয়াতগুলোর কিছুই অস্পষ্ট রাখা হয়নি। কে খুলে বললেন, ক্রিয়াটি তা বলে না, ব্যাখ্যাগুলোও সেখানে থামে না, কারণ ৪১:২ আগেই জানিয়ে দিয়েছে বাণীটি কার কাছ থেকে এসেছে।"
          },
          {
            "en": "Ibn Kathir widens the gloss to cover both meaning and law: its meanings have been made clear and its rulings made firm. He sets beside it 11:1, a Book whose verses have been made firm and then set out in detail, from the Wise, the All-Aware. The Muyassar adds a measure of completeness: the verses were made clear with full clarity, tamam al-bayan, and their meanings and rulings explained. On these readings the setting out reaches what the Qur'an says and also what it requires.",
            "bn": "ইবন কাসীর ব্যাখ্যাটা অর্থ ও বিধান দুদিকেই ছড়িয়ে দেন। তাঁর ভাষায়, এর অর্থগুলো স্পষ্ট করা হয়েছে, আর এর বিধানগুলো মজবুত করা হয়েছে। পাশে তিনি রাখেন ১১:১, যেখানে বলা হয়েছে: এমন কিতাব, যার আয়াতগুলো মজবুত করা হয়েছে, তারপর বিস্তারিত বলা হয়েছে প্রজ্ঞাময়, সর্বজ্ঞের পক্ষ থেকে। মুয়াসসার যোগ করে পূর্ণতার মাপ: আয়াতগুলো স্পষ্ট করা হয়েছে পুরোপুরি, তামামুল বায়ান, আর তার অর্থ ও বিধানগুলো খুলে বলা হয়েছে। এ ব্যাখ্যাগুলো ধরলে খুলে বলাটা পৌঁছায় কুরআনের বক্তব্য পর্যন্ত, আবার কুরআনের দাবি পর্যন্তও।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Pairs Told Apart",
          "bn": "আলাদা করা তিন জোড়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi then reports what the setting out consists of, and gives it under three names. Qatada said the verses were set out by making clear what is lawful from what is unlawful, and obedience to God from disobedience. Al-Hasan said: by the promise and the threat, al-wa'd wa al-wa'id. Sufyan said: by reward and punishment, al-thawab wa al-'iqab. Al-Qurtubi lists the three statements in sequence and does not choose among them, and they are kept that way here. Each saying is brief, a few words naming what is being told apart from what.",
            "bn": "এরপর কুরতুবী জানান, খুলে বলাটা আসলে কোন কোন বিষয়ে। কথাটা তিনি আনেন তিনজনের নামে। কাতাদা বলেছেন, আয়াতগুলো খুলে বলা হয়েছে হালালকে হারাম থেকে, আর আল্লাহর আনুগত্যকে তাঁর নাফরমানি থেকে আলাদা করে দেখিয়ে। হাসান বলেছেন: ওয়াদা আর হুঁশিয়ারি দিয়ে, আল-ওয়া'দ ওয়াল-ওয়াঈদ। সুফিয়ান বলেছেন: সওয়াব আর শাস্তি দিয়ে, আস-সাওয়াব ওয়াল-ইকাব। কুরতুবী তিনটি কথা পরপর সাজিয়ে দেন, কোনোটিকে বেছে নেন না। এখানেও সেভাবেই রাখা হলো। প্রতিটি কথাই ছোট: অল্প কয়েকটি শব্দে বলে দেওয়া, কোন জিনিসকে কোন জিনিস থেকে আলাদা করা হচ্ছে।"
          },
          {
            "en": "Placed side by side, the three statements share a shape. Each names a pair of opposites, and each makes the setting out a matter of drawing a line between them. Qatada's line runs through conduct, what may be done and what may not. Al-Hasan's runs through what God has said He will do, in promise and in warning. Sufyan's runs through the outcome, what is gained and what is suffered. A reader who keeps all three in view holds the verses to a demanding standard of clarity.",
            "bn": "তিনটি কথা পাশাপাশি রাখলে একটা মিল চোখে পড়ে। প্রতিটিতে আছে বিপরীত দুই জিনিসের জোড়া, আর প্রতিটিতেই খুলে বলা মানে দুয়ের মাঝখানে রেখা টেনে দেওয়া। কাতাদার রেখা আমলের ভেতর দিয়ে যায়: কী করা যায়, কী যায় না। হাসানের রেখা যায় আল্লাহ নিজে যা করবেন বলে জানিয়েছেন তার ভেতর দিয়ে, ওয়াদায় ও হুঁশিয়ারিতে। সুফিয়ানের রেখা যায় পরিণামের ভেতর দিয়ে: কী মিলবে, কী ভুগতে হবে। যে পাঠক তিনটিকেই একসঙ্গে মনে রাখেন, তিনি আয়াতগুলোর স্পষ্টতাকে মাপেন খুব উঁচু মাপকাঠিতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Kind on Its Own",
          "bn": "প্রতিটি জিনিস নিজ জায়গায়"
        },
        "p": [
          {
            "en": "As-Sa'di opens his comment by saying that God here praises the Book for the completeness of its clarity. He reads fussilat as every kind of thing being set apart on its own, 'ala hidatihi. That, he says, carries with it full clarity, a separating of each thing from the next, and tamyiz al-haqa'iq, the telling apart of realities. His gloss is wider than the three pairs. It speaks of things generally being given their own place, and of realities that the reader can then see distinctly.",
            "bn": "সা'দী শুরুতেই বলেন, আল্লাহ এখানে কিতাবের প্রশংসা করছেন, কারণ এর স্পষ্টতা পূর্ণাঙ্গ। ফুসসিলাত-এর অর্থ তিনি করেন: প্রতিটি জিনিসকে তার ধরন অনুযায়ী আলাদা করে নিজ জায়গায় রাখা হয়েছে, আলা হিদাতিহি। তাঁর মতে এর মধ্যেই আছে পূর্ণ স্পষ্টতা, প্রতিটি জিনিসকে অন্যটি থেকে আলাদা করা, আর তামঈযুল হাকাইক, অর্থাৎ বাস্তবতাগুলোকে একটা থেকে আরেকটা চিনিয়ে দেওয়া। তাঁর ব্যাখ্যা ওই তিন জোড়ার চেয়ে প্রশস্ত। এতে আছে সব জিনিসকে যার যার জায়গা দেওয়ার কথা, আর এমন বাস্তবতার কথা, যেগুলো পাঠক তখন আলাদা আলাদা করে দেখতে পান।"
          },
          {
            "en": "Al-Qurtubi also notes that the verb has been read in another way, and he gives two meanings for that reading. Either the verses divide between truth and falsehood, or they are set apart from one another by their differing meanings. He takes the second from the ordinary use of fasala for someone who moves away from a town. The text consulted here does not name who recited it so, and it is not pursued further here. Al-Qurtubi gives both meanings without preferring either. Both stay close to the main gloss: clarity reached by separation.",
            "bn": "কুরতুবী আরও জানান, ক্রিয়াটি আরেকভাবেও পড়া হয়েছে, আর সেই পাঠের দুটি অর্থ তিনি দেন। হয় আয়াতগুলো হক আর বাতিলের মাঝে ভাগ করে দেয়, নয়তো অর্থের ভিন্নতার কারণে আয়াতগুলো একটা থেকে আরেকটা আলাদা। দ্বিতীয় অর্থটি তিনি নেন ফাসালা শব্দের সাধারণ ব্যবহার থেকে, যেমন কেউ শহর ছেড়ে দূরে সরে গেলে বলা হয়। কারা এভাবে পড়েছেন, সংগৃহীত লেখায় তাঁদের নাম নেই, তাই বিষয়টি এখানে আর টানা হলো না। কুরতুবী দুটি অর্থই দেন, কোনোটিকে প্রাধান্য না দিয়ে। দুটোই মূল ব্যাখ্যার কাছাকাছি থাকে: আলাদা করার মধ্য দিয়েই স্পষ্টতা।"
          }
        ]
      },
      {
        "h": {
          "en": "Plain Arabic Wording",
          "bn": "সুস্পষ্ট আরবী শব্দমালা"
        },
        "p": [
          {
            "en": "Qur'anan 'arabiyyan: an Arabic Qur'an. Ibn Kathir reads it as Arabic wording, clear and plain, and draws the two halves of the verse together: its meanings are set out in detail, and its words are clear and free of confusion. He adds that it is inimitable in both its wording and its meaning. He cites a later verse of this surah, 41:42: falsehood does not come to it from before it or from behind it, a revelation from the Wise, the Praiseworthy. On his reading, the Arabic and the clarity belong together.",
            "bn": "কুরআনান আরাবিয়্যান: আরবী কুরআন। ইবন কাসীরের ব্যাখ্যায় এর মানে: আরবী শব্দমালা, পরিষ্কার ও সুস্পষ্ট। আয়াতের দুই অংশকে তিনি এক সুতোয় গাঁথেন: এর অর্থগুলো বিস্তারিত খুলে বলা, আর এর শব্দগুলো পরিষ্কার, কোনো জটিলতা নেই। তিনি আরও বলেন, শব্দে ও অর্থে, দুদিক থেকেই এ কিতাব অতুলনীয়, এর নজির কেউ আনতে পারে না। তিনি উদ্ধৃত করেন এ সূরারই পরের এক আয়াত, ৪১:৪২: বাতিল এর কাছে আসতে পারে না, সামনে থেকেও না, পেছন থেকেও না। এ বাণী নাজিল হয়েছে প্রজ্ঞাময়, প্রশংসিতের পক্ষ থেকে। তাঁর পাঠে আরবী ভাষা আর স্পষ্টতা একসঙ্গে চলে।"
          },
          {
            "en": "As-Sa'di describes the Arabic as al-lugha al-fusha, the most eloquent speech, and calls Arabic the most complete of languages. The Muyassar adds a word about the reader's side: an Arabic Qur'an whose understanding has been made easy, muyassaran fahmuhu. The commentators thus join the language to the clarity. The verses were set out, and they were set out in a tongue whose words, on Ibn Kathir's reading, carry no confusion, so that what is distinguished in meaning is also plain in expression.",
            "bn": "সা'দী এ আরবীকে বলেন আল-লুগাতুল ফুসহা, সবচেয়ে বিশুদ্ধ ও প্রাঞ্জল ভাষা, আর আরবীকে বলেন সব ভাষার মধ্যে সবচেয়ে পূর্ণাঙ্গ। মুয়াসসার পাঠকের দিক থেকে একটি কথা যোগ করে: এমন আরবী কুরআন, যার বোঝা সহজ করে দেওয়া হয়েছে, মুয়াসসারান ফাহমুহু। এভাবে তাফসীরকারেরা ভাষাকে স্পষ্টতার সঙ্গে জুড়ে দেন। আয়াতগুলো খুলে বলা হয়েছে, আর খুলে বলা হয়েছে এমন ভাষায়, যার শব্দে ইবন কাসীরের মতে কোনো জটিলতা নেই। ফলে অর্থে যা আলাদা করে দেখানো, প্রকাশেও তা পরিষ্কার।"
          },
          {
            "en": "On the grammar, briefly. Ibn Kathir reads qur'anan as describing the Book's state: it is set out while being Arabic wording. Al-Baghawi says the word is in the accusative because the act of making clear falls on it: We set it out as a Qur'an. At-Tabari paraphrases its verses were set out in this way, and records that grammarians differed over the accusative; the portion consulted gives only the Basran view that the verb is taken up by ayat, which stands in the agent's place, and so qur'anan is accusative. As-Sa'di simply glosses: set out, and made Arabic.",
            "bn": "ব্যাকরণ নিয়ে সংক্ষেপে। ইবন কাসীর কুরআনান শব্দটিকে কিতাবের অবস্থার বিবরণ হিসেবে পড়েন: আরবী শব্দমালা হয়েই তা খুলে বলা। বাগাভী বলেন, শব্দটি নসবযুক্ত, কারণ খুলে বলার কাজটা এর উপরেই পড়েছে: আমরা একে কুরআন রূপে খুলে বলেছি। তাবারী অর্থ করেন, এর আয়াতগুলো এভাবেই খুলে বলা হয়েছে। তিনি জানান, নসবের কারণ নিয়ে ব্যাকরণবিদদের মধ্যে মতভেদ আছে। সংগৃহীত অংশে আছে শুধু বসরার মত: ক্রিয়াটি আয়াত শব্দ নিয়েই ব্যস্ত, আয়াত বসেছে কর্তার জায়গায়, তাই কুরআনান নসব পেয়েছে। সা'দী সোজা বলেন: খুলে বলা হয়েছে, আর আরবী করা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A People Who Know",
          "bn": "যারা জানে তাদের জন্য"
        },
        "p": [
          {
            "en": "Li-qawmin ya'lamun: for a people who know. The commentators do not name this people in one way. The Muyassar says they are a people who know the Arabic tongue, al-lisan al-'arabi. Al-Baghawi gives the same gloss and adds a reason from the other direction: had it been in a tongue other than theirs, they would not have known it. On this reading the phrase completes qur'anan 'arabiyyan. The Book was given an Arabic form so that those addressed in that language would grasp it. The Muyassar's earlier phrase, easy to understand, belongs to the same thought.",
            "bn": "লিকাওমিন ইয়া'লামূন: এমন লোকদের জন্য, যারা জানে। এই লোকেরা কারা, তাফসীরকারেরা সবাই একইভাবে বলেন না। মুয়াসসারের মতে তারা সেই লোক, যারা আরবী ভাষা জানে, আল-লিসানুল আরাবী। বাগাভীও একই ব্যাখ্যা দেন, তারপর উল্টো দিক থেকে একটা কারণ জোড়েন: তাদের ভাষা ছাড়া অন্য ভাষায় হলে তারা তা বুঝতে পারত না। এ পাঠে বাক্যাংশটি কুরআনান আরাবিয়্যান-এর কথাটাই পূর্ণ করে। কিতাবকে আরবী রূপ দেওয়া হয়েছে, যাতে সে ভাষায় যাদের সম্বোধন করা হচ্ছে তারা তা ধরতে পারে। মুয়াসসারের আগের কথাটা, বোঝা সহজ করে দেওয়া, এই একই ভাবনার অংশ।"
          },
          {
            "en": "Ibn Kathir names a narrower group. In his Arabic: innama ya'rifu hadha al-bayan wa al-wuduh al-'ulama' al-rasikhun, it is only the scholars firmly grounded in knowledge who recognise this clarity and plainness. The abridged English renders it as scholars who are thoroughly versed in knowledge, by whom this clear style will be readily understood. Here the knowing is not only of the language but of the depth: the clarity is in the Book, and those who perceive it fully are those rooted in learning.",
            "bn": "ইবন কাসীর আরও নির্দিষ্ট একদলের কথা বলেন। তাঁর আরবী ভাষ্য: ইন্নামা ইয়া'রিফু হাযাল বায়ানা ওয়াল উযূহা আল-উলামাউর রাসিখূন। অর্থাৎ এই স্পষ্টতা ও প্রাঞ্জলতা চিনতে পারেন কেবল জ্ঞানে দৃঢ়প্রতিষ্ঠিত আলেমরা। সংক্ষিপ্ত ইংরেজি সংস্করণে কথাটা এসেছে এভাবে: জ্ঞানে গভীর পারদর্শী আলেমরাই এই স্পষ্ট ভঙ্গি সহজে বুঝবেন। এখানে জানা মানে শুধু ভাষা জানা নয়, গভীরতাও জানা। স্পষ্টতা কিতাবের ভেতরেই আছে, কিন্তু পুরোটা দেখতে পান তাঁরা, যাঁদের শিকড় জ্ঞানের গভীরে।"
          },
          {
            "en": "As-Sa'di reads the phrase as a purpose: li-ajli an yatabayyana lahum ma'nahu kama tabayyana lafzuhu, so that its meaning becomes clear to them just as its wording is clear, and guidance stands out from misguidance, and right conduct from error. Ma'arif al-Qur'an translates for a people who understand, and says the verses, being Arabic, clear and bearing good news and warning, can benefit only those who intend to ponder over them and understand them. These glosses are given side by side here, without a ruling between them.",
            "bn": "সা'দী বাক্যাংশটিকে উদ্দেশ্য হিসেবে পড়েন: লিআজলি আন ইয়াতাবাইয়ানা লাহুম মা'নাহু কামা তাবাইয়ানা লাফযুহু। অর্থাৎ যাতে এর শব্দ যেমন তাদের কাছে স্পষ্ট, এর অর্থও তেমনি স্পষ্ট হয়, আর হেদায়েত গোমরাহি থেকে, সঠিক পথ ভুল পথ থেকে আলাদা হয়ে দেখা দেয়। মাআরিফুল কুরআন অনুবাদ করে: যারা বোঝে তাদের জন্য। সেখানে বলা হয়েছে, আয়াতগুলো আরবী, স্পষ্ট, সুসংবাদ ও সতর্কবাণী বহনকারী, তবু এর উপকার পায় কেবল তারাই, যারা ভেবে দেখতে ও বুঝতে চায়। ব্যাখ্যাগুলো এখানে পাশাপাশি রাখা হলো, কোনোটার পক্ষে রায় না দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Spoken for Their Sake",
          "bn": "যাদের জন্য কথাটা নয়"
        },
        "p": [
          {
            "en": "As-Sa'di then names the other side. As for the ignorant, whom guidance increases only in misguidance and clarity only in blindness, the speech was not driven for their sake. He closes with 2:6: it is the same to them whether you warn them or do not warn them; they will not believe. Ma'arif al-Qur'an, for its part, notes that the Arabs and the Quraysh turned away despite all this, and points to the end of 41:4 for it. That verse belongs to its own place and is not taken up here.",
            "bn": "এরপর সা'দী অপর দিকের কথা বলেন। আর যারা অজ্ঞ, হেদায়েত যাদের গোমরাহিই বাড়ায়, স্পষ্টতা যাদের অন্ধত্বই বাড়ায়, কথাটা তাদের জন্য বলা হয়নি। শেষে তিনি আনেন ২:৬: তুমি তাদের সতর্ক করো বা না করো, তাদের কাছে দুটোই সমান, তারা ঈমান আনবে না। মাআরিফুল কুরআন তার দিক থেকে জানায়, এত কিছুর পরও আরবরা ও কুরাইশরা মুখ ফিরিয়ে নিয়েছিল, আর এ কথার জন্য সে ৪১:৪-এর শেষাংশের দিকে ইঙ্গিত করে। সে আয়াতের আলোচনা তার নিজের জায়গায়, এখানে তা তোলা হলো না।"
          },
          {
            "en": "It needs saying plainly that as-Sa'di describes a disposition, not a list of names, and that this verse and his comment license nothing against any living person or community; no reader is entitled to place another inside that description. What the comment leaves the reader is a question turned inward, about whether clarity is doing its work in him. None of the commentaries consulted here attaches a hadith to this verse, and none is brought here; nor do they give a cause of revelation.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। সা'দী একটা মনোভাবের বর্ণনা দিয়েছেন, কোনো নামের তালিকা দেননি। এ আয়াত ও তাঁর ব্যাখ্যা আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। অন্য কাউকে ওই বর্ণনার ভেতরে বসিয়ে দেওয়ার অধিকার কোনো পাঠকের নেই। এ ব্যাখ্যা পাঠকের হাতে যা রেখে যায়, তা নিজের দিকে ফেরানো এক প্রশ্ন: স্পষ্টতা কি আমার ভেতরে তার কাজ করছে? সংগৃহীত তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে কোনো হাদিস যুক্ত করেনি, তাই এখানেও কোনো হাদিস আনা হলো না। নাজিলের কোনো প্রেক্ষাপটও তারা উল্লেখ করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Clarity Waiting on Readers",
          "bn": "স্পষ্টতা অপেক্ষায় পাঠকের"
        },
        "p": [
          {
            "en": "Across the commentaries, the work of making clear is credited to the Book. Its verses are bayyinat, made clear; tafsil, setting out, is done to them; its realities are told apart; its understanding, says the Muyassar, has been made easy. What the verse names on the reader's side is a verb: ya'lamun, they know. The Book has done what it was sent to do. Whether the setting out reaches anyone depends on whether there is a people who know, in whichever sense the commentators give. On al-Baghawi's reading the knowing begins with the language; on Ibn Kathir's it is deepest in the firmly grounded.",
            "bn": "সব তাফসীরেই স্পষ্ট করার কাজটা কিতাবের নামে লেখা। এর আয়াতগুলো বুইয়িনাত, স্পষ্ট করা। এগুলোকে খুলে বলা হয়েছে। এর বাস্তবতাগুলো আলাদা আলাদা করে চেনানো হয়েছে। আর মুয়াসসারের ভাষায়, এর বোঝা সহজ করে দেওয়া হয়েছে। অথচ পাঠকের দিকে আয়াত রেখেছে শুধু একটা ক্রিয়া: ইয়া'লামূন, তারা জানে। কিতাব তার কাজ করে ফেলেছে। খুলে বলা কথাটা কারও কাছে পৌঁছাবে কি না, তা নির্ভর করে জানে এমন লোক আছে কি না তার উপর, তাফসীরকারেরা জানার যে অর্থই দিন না কেন। বাগাভীর পাঠে জানা শুরু হয় ভাষা থেকে। ইবন কাসীরের পাঠে জানা সবচেয়ে গভীর তাঁদের মধ্যে, যাঁরা জ্ঞানে দৃঢ়।"
          },
          {
            "en": "Each of those senses asks something of the person who opens the Qur'an. Knowing the tongue asks for effort with the language. Being grounded in knowledge asks for patience and for the company of those who have it. Wanting the meaning to become as clear as the wording, in as-Sa'di's phrase, asks for slow reading. Intending to ponder, in Ma'arif's phrase, asks for a turned heart. The verse holds out the Book as already clear. What it waits for is the reader who comes in order to know.",
            "bn": "জানার এই প্রতিটি অর্থই কুরআন হাতে নেওয়া মানুষটির কাছে কিছু না কিছু চায়। ভাষা জানতে হলে ভাষার পেছনে খাটতে হয়। জ্ঞানে দৃঢ় হতে হলে চাই ধৈর্য, আর যাঁদের সে জ্ঞান আছে তাঁদের সঙ্গ। সা'দীর কথামতো শব্দের মতো অর্থও স্পষ্ট হোক, এমন চাওয়া থাকলে পড়তে হয় ধীরে। মাআরিফের কথামতো ভেবে দেখার নিয়ত থাকলে চাই এমন একটা মন, যা কুরআনের দিকে ফিরেছে। আয়াত কিতাবকে সামনে রাখে আগে থেকেই স্পষ্ট অবস্থায়। অপেক্ষা শুধু এমন পাঠকের, যিনি আসেন জানার জন্য।"
          }
        ]
      }
    ]
  },
  "41:5": {
    "sections": [
      {
        "h": {
          "en": "Their Own Words for Turning Away",
          "bn": "মুখ ফেরানোর নিজস্ব ভাষ্য"
        },
        "p": [
          {
            "en": "The surah opens by calling itself a revelation from the Most Merciful, a Book whose verses are set out in detail, an Arabic Qur'an bringing good news and warning. Then 41:4 reports the response: most of them turned away, so they do not hear. Verse 41:5 lets the ones who turned away speak for themselves. Wa-qalu, and they said, and four clauses follow. Three describe a condition, of the heart, of the ear, and of the space between them and the Prophet ﷺ. The fourth ends the conversation.",
            "bn": "সূরাটি শুরু হয় নিজের পরিচয় দিয়ে: পরম দয়াময়ের কাছ থেকে নাযিল হওয়া, আয়াতগুলো বিস্তারিত করে বলা এক কিতাব, সুসংবাদ আর সতর্কবাণী নিয়ে আসা আরবী কুরআন। তারপর ৪১:৪ আয়াত জানায় তার জবাব কী এল: অধিকাংশই মুখ ফিরিয়ে নিল, তাই তারা শোনে না। ৪১:৫ আয়াতে সেই মুখ ফেরানো লোকেরা নিজেরাই কথা বলে। ওয়া কালূ, আর তারা বলল। এরপর চারটি বাক্যাংশ। তিনটি এক অবস্থার বিবরণ: দিলের, কানের, আর তাদের ও নবী ﷺ-এর মাঝখানের জায়গার। চতুর্থটি কথাবার্তার ইতি টেনে দেয়।"
          },
          {
            "en": "At-Tabari names the speakers as the idolaters of Quraysh who turned away from Allah's signs, when Muhammad ﷺ called them to affirm Allah's oneness and to believe what the Qur'an carries of His command and prohibition. Al-Baghawi says simply the idolaters of Makkah. Ma'arif al-Qur'an counts three statements of the disbelievers of Quraysh: a cover on the heart, deafness in the ear, a barrier between. It adds that the Qur'an reproduces them in order to denounce them, which shows the statements are wrong.",
            "bn": "তাবারী বক্তাদের পরিচয় দেন: কুরাইশের সেই মুশরিকরা, যারা আল্লাহর আয়াত থেকে মুখ ফিরিয়ে নিয়েছিল। মুহাম্মাদ ﷺ তাদের ডেকেছিলেন আল্লাহর একত্ব মেনে নিতে, আর কুরআনে আল্লাহর যে আদেশ-নিষেধ আছে তা সত্য বলে মানতে। বাগাভী সংক্ষেপে বলেন, মক্কার মুশরিকরা। মাআরিফুল কুরআন এখানে কুরাইশের কাফিরদের তিনটি কথা গোনে: দিলে আবরণ, কানে বধিরতা, আর মাঝখানে বাধা। সঙ্গে বলে, কুরআন কথাগুলো উদ্ধৃত করেছে খণ্ডন করার জন্য। এতেই বোঝা যায়, কথাগুলো ভুল।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearts Kept Like Arrows",
          "bn": "তূণে ঢাকা তীরের মতো দিল"
        },
        "p": [
          {
            "en": "Qulubuna fi akinnatin: our hearts are in coverings. Al-Qurtubi explains akinnah as the plural of kinan, a covering, and notes that the word was treated earlier, in al-Baqarah. At-Tabari glosses it the same way, aghtiyah, coverings, and relays from Mujahid the picture behind it: on the hearts are covers like the quiver that holds arrows. Al-Qurtubi relays the same comparison from Mujahid, the kinan of the heart being like the case around arrows. A quiver does not destroy what it holds. It encloses it, so that nothing touches it.",
            "bn": "কুলূবুনা ফী আকিন্নাহ: আমাদের দিল আবরণের ভেতরে। কুরতুবী বলেন, আকিন্নাহ শব্দটি কিনান-এর বহুবচন, যার অর্থ আবরণ। তিনি এটাও মনে করিয়ে দেন যে শব্দটির আলোচনা আগেই সূরা বাকারায় হয়ে গেছে। তাবারীও একই অর্থ করেন: আগতিয়া, অর্থাৎ ঢাকনা। আর মুজাহিদ থেকে এর পেছনের ছবিটা তুলে আনেন: দিলগুলোর উপর ঢাকনা আছে, যেমন তীর রাখার তূণ। কুরতুবীও মুজাহিদ থেকে একই তুলনা আনেন: দিলের কিনান যেন তীরের খাপ। তূণ তার ভেতরের জিনিস নষ্ট করে না। শুধু ঘিরে রাখে, যাতে বাইরের কিছু তাকে ছুঁতে না পারে।"
          },
          {
            "en": "The other commentators add to the image. Ibn Kathir calls the coverings ghulf mughattah, casings drawn closed; his abridged English rendering has the hearts wrapped and screened. As-Sa'di says aghtiyah mughashshah, coverings pulled over. The phrase that follows, mimma tad'una ilayhi, from what you call us to, says what the coverings keep out. At-Tabari spells it out: the oneness of Allah, and believing the Prophet ﷺ in what he brought. Their claim, in his paraphrase, is that they do not understand what he says, and al-Baghawi and the Muyassar likewise tie the coverings to understanding.",
            "bn": "অন্য তাফসীরকারেরা ছবিটায় আরও রং দেন। ইবন কাসীর আবরণকে বলেন গুলফ মুগাত্তাহ, মুখ বন্ধ করা খোলস। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণে আছে, দিলগুলো মোড়ানো ও আড়াল করা। সা'দী বলেন আগতিয়া মুগাশশাহ, উপর থেকে টেনে দেওয়া ঢাকনা। এরপর আসে মিম্মা তাদঊনা ইলাইহি, তুমি আমাদের যার দিকে ডাকছ তা থেকে। আবরণ কী ঠেকিয়ে রাখছে, এই অংশ তা বলে দেয়। তাবারী তা খুলে বলেন: আল্লাহর একত্ব, আর নবী ﷺ যা এনেছেন তাতে তাঁকে সত্য বলে মানা। তাঁর ব্যাখ্যায় তাদের দাবি হলো, তুমি যা বলো আমরা তা বুঝি না। বাগাভী আর মুয়াসসারও আবরণকে বোঝার সঙ্গেই জুড়ে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Ears Weighed Down by Dislike",
          "bn": "অপছন্দের ভারে ভারী কান"
        },
        "p": [
          {
            "en": "Wa-fi adhanina waqrun: and in our ears is waqr. As-Suddi, through at-Tabari, says it means deafness, and al-Qurtubi, Ibn Kathir, al-Baghawi, as-Sa'di and the Muyassar all gloss it the same way, samam. Al-Qurtubi draws out the result: your speech does not enter our hearing, and our hearts are screened from understanding it. Ibn Kathir: deaf to what you have brought us. As-Sa'di and al-Baghawi both add the plain consequence, so we do not hear you, or do not hear what you say.",
            "bn": "ওয়া ফী আযানিনা ওয়াকর: আর আমাদের কানে আছে ওয়াকর। তাবারীর সূত্রে সুদ্দী বলেন, এর অর্থ বধিরতা। কুরতুবী, ইবন কাসীর, বাগাভী, সা'দী আর মুয়াসসারও একই অর্থ করেন: সামাম, কালা হয়ে যাওয়া। কুরতুবী এর ফলটা দেখান: তোমার কথা আমাদের কানে ঢোকে না, আর আমাদের দিল তা বোঝা থেকে আড়ালে। ইবন কাসীর বলেন, তুমি যা এনেছ তার বেলায় আমরা কালা। সা'দী আর বাগাভী দুজনেই সোজা পরিণামটা জুড়ে দেন: তাই আমরা তোমার কথা শুনি না।"
          },
          {
            "en": "At-Tabari gives the word's root sense and then its motive. Waqr is thiql, heaviness. They do not hear what he calls them to, he says, istithqalan li-ma yad'u ilayhi wa-karahatan lahu: because they find what he calls to heavy, and because they dislike it. That clause matters. On at-Tabari's reading the heaviness is not in the ear's ability to catch sound. It is in the listener's attitude to what is said. He adds that he explained these words earlier with their supporting evidence, and declines to repeat it.",
            "bn": "তাবারী প্রথমে শব্দটির মূল অর্থ দেন, তারপর তার পেছনের কারণ। ওয়াকর মানে সিকল, ভার। তিনি বলেন, নবী ﷺ যার দিকে ডাকেন তা তারা শোনে না, কারণ ডাকটা তাদের কাছে ভারী লাগে, আর ডাকটা তারা অপছন্দ করে। এই কথাটুকুর গুরুত্ব আছে। তাবারীর ব্যাখ্যায় ভারটা কানের শব্দ ধরার শক্তিতে নয়। ভারটা শ্রোতার মনে, যা বলা হচ্ছে তার প্রতি তার মনোভাবে। তিনি এও জানান, এই শব্দগুলোর ব্যাখ্যা প্রমাণসহ আগেই দেওয়া হয়েছে, তাই এখানে আর পুনরাবৃত্তি করছেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Kind of Screen",
          "bn": "পর্দাটা কীসের তৈরি"
        },
        "p": [
          {
            "en": "Wa-min baynina wa-baynika hijabun: and between us and you is a screen. At-Tabari gives their meaning as a cover on whose account we and you do not come together, so that we might see each other. Then he names it: the screen is their difference in religion, because their religion was the worship of idols and the religion of Muhammad ﷺ was the worship of Allah alone, with no partner. That, he says, is the screen they claimed stood between them and the Prophet of Allah.",
            "bn": "ওয়া মিন বাইনিনা ওয়া বাইনিকা হিজাব: আর আমাদের ও তোমার মাঝে আছে এক পর্দা। তাবারী তাদের কথার অর্থ করেন এভাবে: এমন এক আড়াল, যার কারণে আমরা আর তুমি একসঙ্গে বসি না, একে অপরকে দেখি না। তারপর তিনি পর্দাটার নাম বলেন: দীনের ভিন্নতা। তাদের দীন ছিল মূর্তিপূজা, আর মুহাম্মাদ ﷺ-এর দীন ছিল শরীকহীন এক আল্লাহর ইবাদত। তাবারী বলেন, এটাই সেই পর্দা, যা তারা নিজেদের আর আল্লাহর নবীর মাঝে আছে বলে দাবি করেছিল।"
          },
          {
            "en": "At-Tabari also stops on a small word. The min in wa-min baynina is added for emphasis, he says; the sense is simply between us and you is a screen. Al-Qurtubi agrees that the screen is a difference in religion, idol worship set against the worship of Allah, and credits that meaning to al-Farra' and others. Al-Baghawi says much the same in two phrases, a difference in religion and a barrier of creed, and draws the conclusion: so we will not agree with you in what you say.",
            "bn": "তাবারী একটা ছোট্ট শব্দের উপরও থামেন। ওয়া মিন বাইনিনা কথায় মিন অব্যয়টি এসেছে জোর দেওয়ার জন্য। অর্থ শুধু এটুকু: আমাদের ও তোমার মাঝে পর্দা আছে। কুরতুবীও বলেন পর্দাটা দীনের ভিন্নতা, তারা মূর্তির পূজা করে আর তিনি আল্লাহর ইবাদত করেন। এই অর্থটি তিনি ফাররা ও অন্যদের দিকে সম্পর্কিত করেন। বাগাভী প্রায় একই কথা বলেন দুই শব্দে: দীনের ভিন্নতা আর মিল্লাতের দেয়াল। তারপর সিদ্ধান্ত টানেন: তাই তুমি যা বলো, তাতে আমরা তোমার সঙ্গে একমত হব না।"
          },
          {
            "en": "Others read the screen differently. Al-Qurtubi gives a second view, introduced with qila, it is said: a covering that prevents any response. The Muyassar has a screen that blocks them from answering the call; Ibn Kathir has a screen so that nothing of what he says reaches them; as-Sa'di has so we do not see you. Al-Qurtubi then reports, again with qila, that Abu Jahl pulled a cloth over his head and said, Muhammad, between us and you is a screen, mocking him. He attributes the report to an-Naqqash, and says al-Qushayri mentioned it.",
            "bn": "অন্যরা পর্দাটা পড়েন ভিন্নভাবে। কুরতুবী 'বলা হয়' বলে দ্বিতীয় একটি মত আনেন: এমন আড়াল, যা কোনো সাড়া দিতে দেয় না। মুয়াসসারে আছে, এমন পর্দা যা দাওয়াতে সাড়া দেওয়া থেকে আটকে রাখে। ইবন কাসীরের ব্যাখ্যায়, এমন পর্দা যাতে তাঁর কোনো কথাই তাদের কাছে পৌঁছায় না। সা'দী বলেন, তাই আমরা তোমাকে দেখি না। তারপর কুরতুবী আবার 'বলা হয়' বলে একটি বর্ণনা আনেন: আবু জাহল মাথার উপর কাপড় টেনে দিয়ে বলেছিল, হে মুহাম্মাদ, আমাদের আর তোমার মাঝে পর্দা আছে। এ ছিল তার ঠাট্টা। বর্ণনাটি তিনি নাক্কাশের দিকে সম্পর্কিত করেন, আর বলেন কুশাইরী তা উল্লেখ করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Do Your Work, We Do Ours",
          "bn": "তুমি তোমার কাজে, আমরা আমাদের"
        },
        "p": [
          {
            "en": "Fa'mal innana 'amilun: so work, we are working. Most commentators here read it as a parting of ways. Ibn Kathir: work on your way, and we on ours; we will not follow you. Al-Baghawi: you work on your religion, and we on ours. The Muyassar: work according to your religion, as we work according to ours. Al-Qurtubi lists this among the readings, introduced with qila: act as your religion requires, for we act as ours requires. On this reading the words are a refusal, and a closed door.",
            "bn": "ফা'মাল ইন্নানা 'আমিলূন: কাজেই তুমি কাজ কর, আমরাও কাজ করছি। এখানে যাঁদের তাফসীর দেখা হয়েছে, তাঁদের বেশির ভাগ একে পথ আলাদা হয়ে যাওয়ার ঘোষণা হিসেবে পড়েন। ইবন কাসীর বলেন, তুমি তোমার পথে কাজ কর, আমরা আমাদের পথে। আমরা তোমার অনুসরণ করব না। বাগাভী বলেন, তুমি তোমার দীনের উপর কাজ কর, আমরা আমাদের দীনের উপর। মুয়াসসার বলে, তোমার দীন মোতাবেক কাজ কর, যেমন আমরা কাজ করছি আমাদের দীন মোতাবেক। কুরতুবীও 'বলা হয়' বলে এই অর্থটি তালিকায় রাখেন। এ পাঠে কথাটা প্রত্যাখ্যান, মুখের উপর বন্ধ করে দেওয়া এক দরজা।"
          },
          {
            "en": "Al-Qurtubi records sharper readings. Al-Kalbi takes it as a threat: work at destroying us, for we are working at destroying you. Muqatil makes it a contest of loyalties: work for your God who sent you, for we work for our gods whom we worship. And al-Qurtubi adds a further possibility, which he says al-Mawardi mentioned: work for your Hereafter, for we work for our world. Al-Qurtubi sets these readings side by side and does not choose between them, so the clause is left open to a parting of ways, a threat, or a choice of this world over the next.",
            "bn": "কুরতুবী আরও কড়া কিছু ব্যাখ্যাও লিখে রাখেন। কালবী একে হুমকি হিসেবে পড়েন: তুমি আমাদের ধ্বংসের চেষ্টা চালাও, আমরাও তোমার ধ্বংসের চেষ্টা চালাচ্ছি। মুকাতিলের ব্যাখ্যায় এ দুই আনুগত্যের টক্কর: যে ইলাহ তোমাকে পাঠিয়েছেন, তুমি তাঁর জন্য কাজ কর। আমরা কাজ করি আমাদের সেই দেবতাদের জন্য, যাদের আমরা পূজা করি। কুরতুবী আরেকটি সম্ভাবনাও যোগ করেন, যা তাঁর ভাষায় মাওয়ারদী উল্লেখ করেছেন: তুমি তোমার আখিরাতের জন্য কাজ কর, আমরা আমাদের দুনিয়ার জন্য। কুরতুবী ব্যাখ্যাগুলো পাশাপাশি রেখে দেন, কোনোটিকে বেছে নেন না। তাই বাক্যটি খোলা থাকে: পথ আলাদা হওয়া, হুমকি, কিংবা আখিরাতের বদলে দুনিয়া বেছে নেওয়া।"
          },
          {
            "en": "As-Sa'di reads the clause from inside their hearts. They showed their turning away from him on every side, he says, and showed their hatred of him and their contentment with what they were on. So: just as you are pleased to act on your religion, we are fully pleased to act on ours. He calls this among the greatest forms of being forsaken, khidhlan: they were content with going astray instead of guidance, took disbelief in exchange for faith, and sold the Hereafter for this world.",
            "bn": "সা'দী বাক্যটা পড়েন তাদের মনের ভেতর থেকে। তাঁর মতে, তারা সব দিক থেকেই তাঁর থেকে মুখ ফেরানোর কথা প্রকাশ করেছিল। প্রকাশ করেছিল তাঁর প্রতি বিদ্বেষ, আর নিজেদের অবস্থায় সন্তুষ্টি। তাই তাদের কথার মানে: তুমি যেমন নিজের দীনের উপর আমল করে খুশি, আমরাও নিজেদের দীনের উপর আমল করে পুরোপুরি খুশি। সা'দী একে বলেন সবচেয়ে বড় খিযলানের একটি, অর্থাৎ আল্লাহর সাহায্য থেকে বঞ্চিত হওয়া। তারা হিদায়াতের বদলে গোমরাহিতে রাজি হলো, ঈমানের বদলে কুফর নিল, আর দুনিয়ার বিনিময়ে আখিরাত বেচে দিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Plea of Helplessness",
          "bn": "অসহায়ত্বের দোহাই"
        },
        "p": [
          {
            "en": "Were they describing a real incapacity, or a choice? Al-Baghawi answers in one line: the meaning is, in not accepting from you, we are in the position of someone who neither understands nor hears. The words describe a stance taken towards the call, not a defect of hearing. As-Sa'di frames it the same way from the start: they said this to make plain that they would draw no benefit from him, by blocking the doors that lead to him. A door blocked is a door someone chose to block.",
            "bn": "তারা কি সত্যিকারের অক্ষমতার কথা বলছিল, নাকি নিজেদের পছন্দের কথা? বাগাভী এক লাইনে জবাব দেন। অর্থ হলো: তোমার কথা কবুল না করার ব্যাপারে আমরা সেই লোকের মতো, যে বোঝেও না, শোনেও না। অর্থাৎ কথাগুলো দাওয়াতের প্রতি এক অবস্থান, শোনার কোনো ত্রুটি নয়। সা'দী শুরু থেকেই বিষয়টা এভাবে দেখেন। তাঁর মতে, তারা এ কথা বলেছিল এটা স্পষ্ট করতে যে তাঁর কাছ থেকে কোনো উপকার তারা নেবে না। তাঁর দিকে যাওয়ার সব দরজা তারা বন্ধ করে দিয়েছিল। আর বন্ধ দরজা মানে কেউ একজন তা বন্ধ করেছে।"
          },
          {
            "en": "Ma'arif al-Qur'an raises a question that sharpens the point. In 6:25 the Qur'an itself says of such people that We placed coverings over their hearts, lest they understand it, and heaviness in their ears. Is that not what they claim here? Its answer, credited to Bayan-ul-Qur'an: the disbelievers meant by these words that they were helpless and so to be excused, since how could they listen and accept? When the Qur'an states their condition in al-An'am, it does not treat them as helpless. It holds them fully capable of hearing and understanding.",
            "bn": "মাআরিফুল কুরআন এখানে একটা প্রশ্ন তোলে, যা বিষয়টাকে আরও পরিষ্কার করে। ৬:২৫ আয়াতে কুরআন নিজেই এমন লোকদের সম্পর্কে বলছে: আমি তাদের দিলের উপর আবরণ দিয়েছি, যাতে তারা তা বুঝতে না পারে, আর তাদের কানে দিয়েছি ভার। তাহলে এখানে তারা যা দাবি করছে, তা কি একই কথা নয়? বায়ানুল কুরআনের বরাতে এর জবাব: কাফিররা এ কথা বলে বোঝাতে চেয়েছিল যে তারা অসহায়, তাই তাদের অজুহাত গ্রহণযোগ্য। এমন অবস্থায় তারা শুনবে কী করে, মানবেই বা কী করে? কিন্তু সূরা আনআমে কুরআন যখন তাদের এই অবস্থার কথা বলে, তখন তাদের অসহায় ধরে না। বরং শোনা ও বোঝার পূর্ণ সামর্থ্য তাদের আছে বলেই ধরে।"
          },
          {
            "en": "The difference, Ma'arif goes on, lies in what came first. When they refused even to listen and had no intention of understanding, heedlessness was laid on them as a punishment. Even then it did not reach the point of taking away their will. Had they changed their minds, their power to hear and to understand would have been restored in full. Put simply, the covering in 6:25 is a consequence of refusing. The covering they claim in 41:5 is that same refusal, offered as an excuse.",
            "bn": "মাআরিফুল কুরআন বলে চলে, পার্থক্যটা হলো কোনটা আগে এসেছে। যখন তারা শুনতেই অস্বীকার করল, আর বোঝার কোনো ইচ্ছাই রাখল না, তখন শাস্তি হিসেবে তাদের উপর গাফিলতি চাপিয়ে দেওয়া হলো। তবু তা এমন পর্যায়ে পৌঁছায়নি যে তাদের ইচ্ছাশক্তিই কেড়ে নেওয়া হয়েছে। তারা যদি মত বদলাত, শোনা আর বোঝার ক্ষমতা পুরোপুরি ফিরে আসত। সোজা কথায়, ৬:২৫ আয়াতের আবরণ অস্বীকারের পরিণাম। আর ৪১:৫ আয়াতে তারা যে আবরণের দাবি করে, তা সেই অস্বীকারই, যাকে অজুহাত বানিয়ে পেশ করা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Abu al-Walid Comes to Bargain",
          "bn": "দরদাম করতে এলেন আবুল ওয়ালীদ"
        },
        "p": [
          {
            "en": "Under this verse Ibn Kathir brings the report of 'Utbah ibn Rabi'ah, known as Abu al-Walid, a chief of Quraysh. In the wording he cites from the Musnad of 'Abd ibn Humayd, from Jabir ibn 'Abd Allah (RA), Quraysh sent their most learned man in magic, soothsaying and poetry to speak to the Prophet ﷺ. 'Utbah reproached him for dividing his people, then offered wealth, or marriage to any ten women of Quraysh he chose. The Prophet ﷺ asked, have you finished? and recited the opening of this surah up to 41:13, the warning of a thunderbolt like that of 'Ad and Thamud.",
            "bn": "এ আয়াতের আলোচনায় ইবন কাসীর উতবা ইবন রাবীআর ঘটনা আনেন। তিনি আবুল ওয়ালীদ নামে পরিচিত, কুরাইশের এক সরদার। আবদ ইবন হুমাইদের মুসনাদ থেকে জাবির ইবন আবদুল্লাহ (রাঃ)-এর সূত্রে যে বর্ণনা তিনি উদ্ধৃত করেন, তাতে আছে: কুরাইশ জাদু, গণকগিরি আর কবিতায় তাদের সবচেয়ে জানাশোনা লোকটিকে নবী ﷺ-এর সঙ্গে কথা বলতে পাঠাল। উতবা তাঁকে কওমের ঐক্য ভাঙার দায়ে তিরস্কার করলেন। তারপর প্রস্তাব দিলেন সম্পদের, কিংবা কুরাইশের যে নারীদের তিনি চান তাদের মধ্য থেকে ১০ জনের সঙ্গে বিয়ের। নবী ﷺ জিজ্ঞেস করলেন, তোমার কথা শেষ? তারপর এই সূরার শুরু থেকে ৪১:১৩ পর্যন্ত তিলাওয়াত করলেন, যেখানে আদ ও সামূদের বজ্রের মতো বজ্রের সতর্কবাণী আছে।"
          },
          {
            "en": "'Utbah cried, enough, enough, and went back. Asked what the Prophet ﷺ had said, he swore he had understood nothing of it except the mention of the thunderbolt, and they retorted: the man speaks to you in Arabic and you do not know what he said? Ibn Kathir notes that al-Ajlah, a narrator in this chain, was thought somewhat weak. In al-Baghawi's version through the same narrator, 'Utbah put his hand over the Prophet's mouth and appealed to him by their kinship to stop, and later told Quraysh that Muhammad does not lie when he says a thing, so he feared the punishment would come down on them.",
            "bn": "উতবা বলে উঠলেন, যথেষ্ট, যথেষ্ট! তারপর ফিরে গেলেন। লোকেরা জানতে চাইল তিনি কী বললেন। উতবা কসম খেয়ে বললেন, বজ্রের উল্লেখ ছাড়া তার কিছুই তিনি বোঝেননি। তারা পাল্টা বলল, লোকটা তোমার সঙ্গে আরবীতে কথা বলল, আর তুমি বুঝলে না কী বলল? ইবন কাসীর জানান, এই সনদের এক বর্ণনাকারী আজলাহকে কিছুটা দুর্বল বলা হয়েছে। একই বর্ণনাকারীর সূত্রে বাগাভীর সংস্করণে আছে, উতবা নবী ﷺ-এর মুখে হাত চেপে ধরলেন, আত্মীয়তার দোহাই দিয়ে থামতে অনুরোধ করলেন। পরে বললেন, মুহাম্মাদ কিছু বললে মিথ্যা বলেন না, তাই আমার ভয় হলো তোমাদের উপর আযাব নেমে আসবে।"
          },
          {
            "en": "Ibn Kathir then gives Ibn Ishaq's account, in which Muhammad ibn Ka'b al-Qurazi says only that he was told it. Here 'Utbah offers wealth, leadership, kingship, or a cure if a spirit has hold of him. The Prophet ﷺ hears him out and recites, while 'Utbah listens leaning back on his hands. 'Utbah returns saying he has heard speech unlike anything before, not magic, poetry or soothsaying, and urges Quraysh to leave the man alone. Ibn Kathir judges this wording the more likely. It is not given as the cause of the verse's revelation.",
            "bn": "এরপর ইবন কাসীর ইবন ইসহাকের বর্ণনা আনেন। সেখানে মুহাম্মাদ ইবন কা'ব কুরাযী শুধু এটুকু বলেন যে ঘটনাটি তাঁকে জানানো হয়েছে। এ বর্ণনায় উতবা প্রস্তাব দেন সম্পদের, নেতৃত্বের, রাজত্বের। আর জিনের প্রভাব থাকলে চিকিৎসার। নবী ﷺ পুরোটা শোনেন, তারপর তিলাওয়াত করেন। উতবা পেছনে দুই হাতে ভর দিয়ে শুনতে থাকেন। ফিরে এসে বলেন, এমন কথা তিনি আগে কখনো শোনেননি। এ জাদু নয়, কবিতা নয়, গণকের কথাও নয়। তিনি কুরাইশকে বলেন লোকটাকে তাঁর কাজে ছেড়ে দিতে। ইবন কাসীরের মতে এই বর্ণনাটি বেশি সঠিক বলে মনে হয়। তবে একে আয়াতটি নাযিলের কারণ হিসেবে আনা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Walls Raised From Inside",
          "bn": "ভেতর থেকে তোলা দেয়াল"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse reports what certain Quraysh said to the Prophet ﷺ in Makkah, and it licenses nothing against any living person or community; no one is entitled to name a neighbour as the people of 41:5. None of the tafsirs fetched here attaches a sound hadith from the major collections to this verse. The reply follows in 41:6, which begins, say: I am only a man like you, to whom it is revealed.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি জানায় মক্কায় কুরাইশের কিছু লোক নবী ﷺ-কে কী বলেছিল। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। প্রতিবেশী কাউকে ৪১:৫ আয়াতের লোক বলে দাগিয়ে দেওয়ার অধিকারও কারও নেই। এখানে যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই প্রধান হাদীসগ্রন্থগুলোর কোনো সহীহ হাদীস এ আয়াতের সঙ্গে যুক্ত করেনি। জবাব আসে ৪১:৬ আয়াতে, যার শুরু: বলো, আমি তো তোমাদের মতোই একজন মানুষ, আমার কাছে ওহী আসে।"
          },
          {
            "en": "What the verse leaves the reader with is a question about self-description. Coverings, heaviness and a screen are each, in the commentators' glosses, things that shut out one particular call, and at-Tabari traces the heaviness to dislike. A person can say I just do not get it about a truth that asks too much of him. The verse invites honesty about which of my walls were built from inside, and which I could take down.",
            "bn": "আয়াতটি পাঠকের হাতে রেখে যায় নিজের বর্ণনা নিয়ে এক প্রশ্ন। তাফসীরকারদের ব্যাখ্যায় আবরণ, ভার আর পর্দা, তিনটিই একটা নির্দিষ্ট ডাককে ঠেকিয়ে রাখে। আর তাবারী ভারের উৎস খুঁজে পান অপছন্দের মধ্যে। যে সত্য মানুষের কাছে বেশি কিছু চায়, তার সম্পর্কে সে সহজেই বলে ফেলতে পারে, আমি ঠিক বুঝি না। আয়াতটি সততার দিকে ডাকে: আমার দেয়ালগুলোর কোনগুলো আমি ভেতর থেকে তুলেছি, আর কোনগুলো নিজেই ভেঙে ফেলতে পারি?"
          }
        ]
      }
    ]
  },
  "41:7": {
    "sections": [
      {
        "h": {
          "en": "Woe, Then a Description",
          "bn": "ধ্বংসের ঘোষণা, তারপর পরিচয়"
        },
        "p": [
          {
            "en": "This verse finishes a sentence that begins in the one before it. In 41:6 the Prophet ﷺ is told to say that he is only a man like his hearers, that it is revealed to him that their god is one God, and that they should go straight to Him and seek His forgiveness. The verse closes: and woe to the associators. Then 41:7 says who they are: alladhina la yu'tuna az-zakata wa hum bil-akhirati hum kafirun, those who do not give zakah, and who are disbelievers in the Hereafter.",
            "bn": "এ আয়াত একটি বাক্যের শেষাংশ, যার শুরু আগের আয়াতে। ৪১:৬ আয়াতে নবী ﷺ-কে বলতে বলা হয়েছে, তিনি শ্রোতাদের মতোই একজন মানুষ মাত্র। তাঁর কাছে ওয়াহী আসে যে তাদের ইলাহ একজনই। কাজেই তারা যেন সোজা তাঁর দিকে চলে আর তাঁর কাছে ক্ষমা চায়। আয়াতটি শেষ হয় এ কথায়: আর ধ্বংস মুশরিকদের জন্য। তারপর ৪১:৭ জানিয়ে দেয় তারা কারা: আল্লাযীনা লা ইউ'তূনায যাকাতা ওয়া হুম বিল-আখিরাতি হুম কাফিরূন। অর্থাৎ যারা যাকাত দেয় না, আর আখিরাতকে অস্বীকার করে।"
          },
          {
            "en": "At-Tabari quotes the two verses as one statement before explaining either. He glosses the woe in bodily terms: the pus of the people of the Fire and what flows from them, for those who claim a partner for Allah and worship idols besides Him. The English abridgement of Ibn Kathir renders it doom and destruction. The Muyassar, explaining both verses together, makes it punishment for those who worshipped idols that neither benefit nor harm. In every one of these readings, the two marks in 41:7 describe the associators just named.",
            "bn": "তাবারী কোনো ব্যাখ্যায় যাওয়ার আগে দুটি আয়াতকে একটি বক্তব্য হিসেবেই উদ্ধৃত করেন। ধ্বংস বা ওয়াইল শব্দটি তিনি বোঝান দেহের ভাষায়: জাহান্নামীদের পুঁজ আর তাদের শরীর থেকে যা গড়িয়ে পড়ে। এটা তাদের জন্য, যারা আল্লাহর শরীক দাবি করে আর তাঁকে ছেড়ে মূর্তির ইবাদত করে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এর অর্থ করে সর্বনাশ ও ধ্বংস। মুয়াসসার দুটি আয়াত একসাথে ব্যাখ্যা করে বলে, এ শাস্তি তাদের, যারা এমন মূর্তি পূজা করেছে যা না উপকার করে, না ক্ষতি। সবগুলো ব্যাখ্যাতেই ৪১:৭-এর দুটি চিহ্ন আগের আয়াতে উল্লিখিত মুশরিকদেরই পরিচয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Cleansing the Self First",
          "bn": "আগে নিজের ভেতরটা পবিত্র করা"
        },
        "p": [
          {
            "en": "The commentators split over what zakah means here. One reading goes back to Ibn Abbas (RA). At-Tabari narrates it through Ali ibn Abi Talha: they are the ones who do not bear witness that there is no god but Allah. He gives Ikrimah's words too: those who do not say la ilaha illa Allah. At-Tabari sums up this side as those who do not give Allah the obedience that would purify them, and do not affirm His oneness, and he calls it a saying reported from Ibn Abbas.",
            "bn": "এখানে যাকাত বলতে কী বোঝানো হয়েছে, তা নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। একটি ব্যাখ্যা ইবন আব্বাস (রাঃ)-এর দিকে ফেরে। তাবারী আলী ইবন আবী তালহার সূত্রে তা বর্ণনা করেন: এরা তারাই, যারা সাক্ষ্য দেয় না যে আল্লাহ ছাড়া কোনো ইলাহ নেই। ইকরিমার কথাও তিনি আনেন: যারা লা ইলাহা ইল্লাল্লাহ বলে না। এই পক্ষের সারকথা তাবারী এভাবে বলেন: তারা আল্লাহকে সেই আনুগত্য দেয় না যা তাদের পবিত্র করত, আর তাঁর একত্ব মানে না। তিনি একে ইবন আব্বাস থেকে বর্ণিত একটি মত বলে উল্লেখ করেন।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi report the same words from Ibn Abbas and add a phrase: that is the zakah of selves. Al-Baghawi spells it out: they do not purify themselves of associating partners with Allah by affirming His oneness. He also gives Mujahid's line, that they do not purify their deeds. Ibn Kathir sets this reading beside three verses that use the same root for cleansing the self: 91:9 and 91:10, he succeeds who purifies it; 87:14 and 87:15, he succeeds who purifies himself; and 79:18, the call to Pharaoh, would you purify yourself?",
            "bn": "কুরতুবী ও বাগাভী ইবন আব্বাস (রাঃ) থেকে একই কথা এনে যোগ করেন: এটাই নফসের যাকাত। বাগাভী খুলে বলেন, তারা তাওহীদ দিয়ে নিজেদের শিরক থেকে পবিত্র করে না। মুজাহিদের একটি উক্তিও তিনি আনেন: তারা নিজেদের আমলকে পবিত্র করে না। ইবন কাসীর এ ব্যাখ্যার পাশে তিনটি আয়াত রাখেন, যেখানে একই ধাতু নফস পরিশুদ্ধির অর্থে এসেছে। ৯১:৯ ও ৯১:১০ আয়াতে আছে, সে-ই সফল যে নফসকে পবিত্র করল। ৮৭:১৪ ও ৮৭:১৫ আয়াতে আছে, সফল সে যে নিজেকে শুদ্ধ করল। আর ৭৯:১৮ আয়াতে ফিরআউনকে ডাকা হয়েছে: তুমি কি পবিত্র হতে চাও?"
          },
          {
            "en": "From those verses Ibn Kathir draws his definition. Zakah here, he says, is the purity of the self from base traits of character, and the most important of these is purity from associating partners with Allah. He then explains why the levy on wealth carries the same name: it purifies wealth of what is unlawful, it becomes a cause of its increase and blessing and wider benefit, and it helps its owner to use it in obedience. On this reading, the verse is about a self that refused to be cleansed rather than about a purse kept shut.",
            "bn": "ওই আয়াতগুলো থেকেই ইবন কাসীর তাঁর সংজ্ঞায় পৌঁছান। তাঁর মতে এখানে যাকাত মানে মন্দ স্বভাব থেকে নফসের পবিত্রতা, আর তার মধ্যে সবচেয়ে জরুরি হলো শিরক থেকে পবিত্রতা। সম্পদের যাকাতের নামও কেন একই, তা-ও তিনি বুঝিয়ে দেন। এটা সম্পদকে হারাম থেকে পবিত্র করে। এর ফলে সম্পদ বাড়ে, বরকত আসে, উপকার ছড়িয়ে পড়ে। আর মালিক তা আল্লাহর আনুগত্যের কাজে লাগানোর তাওফীক পায়। এই ব্যাখ্যায় আয়াতের কথা বন্ধ থলের নয়, বরং এমন নফসের, যে পবিত্র হতে রাজি হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Due on Wealth Held Back",
          "bn": "সম্পদের হক আটকে রাখা"
        },
        "p": [
          {
            "en": "The other reading takes zakah as the due on wealth, and its voices differ in detail. Qatada, in at-Tabari's report, says they do not acknowledge it and do not believe in it; in Ibn Kathir's, that they withhold the zakah of their wealth. Al-Baghawi pairs al-Hasan with Qatada: they do not acknowledge zakah or see giving it as a duty. Ad-Dahhak and Muqatil, in al-Qurtubi and al-Baghawi, say they give no charity and spend nothing in obedience. Mu'awiya ibn Qurra, in Ibn Kathir, says they are not people of zakah.",
            "bn": "অন্য ব্যাখ্যায় যাকাত মানে সম্পদের হক, তবে এ পক্ষের বক্তারা খুঁটিনাটিতে আলাদা। তাবারীর বর্ণনায় কাতাদা বলেন, তারা যাকাত স্বীকার করে না, এতে বিশ্বাসও রাখে না। ইবন কাসীরের বর্ণনায় তাঁর কথা হলো, তারা সম্পদের যাকাত আটকে রাখে। বাগাভী হাসান ও কাতাদাকে এক সাথে আনেন: তারা যাকাত মানে না, তা দেওয়াকে ফরযও মনে করে না। কুরতুবী ও বাগাভীতে দাহহাক ও মুকাতিল বলেন, তারা সদকা করে না, আল্লাহর আনুগত্যে খরচও করে না। ইবন কাসীরে মুআবিয়া ইবন কুররার কথা: তারা যাকাতওয়ালাদের দলভুক্তই নয়।"
          },
          {
            "en": "As-Suddi is reported two ways. Ibn Kathir has him say they do not hold zakah as part of their religion. At-Tabari narrates something sharper from him: had they given zakah while still associating partners with Allah, it would not have benefited them. Having laid out both sides, at-Tabari chooses. The right view, he says, is that they do not pay the zakah of their wealth, and he gives two reasons. The first is plain usage: that is the best-known meaning of the word.",
            "bn": "সুদ্দীর কথা দুইভাবে বর্ণিত হয়েছে। ইবন কাসীরের বর্ণনায় তিনি বলেন, তারা যাকাতকে দীনের অংশ বলে মানে না। তাবারী তাঁর থেকে আরও কড়া একটি কথা আনেন: শিরকে থেকেই যদি তারা যাকাত দিত, তাতে তাদের কোনো লাভ হতো না। দুই পক্ষের কথা সাজিয়ে তাবারী নিজের মত বেছে নেন। তাঁর মতে সঠিক কথা হলো, তারা নিজেদের সম্পদের যাকাত আদায় করে না। এর পক্ষে তিনি দুটি যুক্তি দেন। প্রথমটি শব্দের প্রচলিত ব্যবহার: যাকাতের সবচেয়ে পরিচিত অর্থ এটাই।"
          },
          {
            "en": "The second reason comes from the verse itself. The disbelievers meant here, at-Tabari argues, already did not testify that there is no god but Allah. If the first clause meant only that, the second, and in the Hereafter they are disbelievers, would add nothing, since anyone who denies Allah's oneness plainly does not believe in the Hereafter. That the verse follows the first clause with the second shows that zakah here means the zakah of wealth. Ibn Kathir notes that this is the apparent sense for many commentators and the reading Ibn Jarir at-Tabari chose.",
            "bn": "দ্বিতীয় যুক্তি আয়াতের ভেতর থেকেই। তাবারীর যুক্তি হলো, এখানে যে কাফিরদের কথা বলা হচ্ছে, তারা তো এমনিতেই লা ইলাহা ইল্লাল্লাহর সাক্ষ্য দিত না। প্রথম অংশের অর্থ যদি শুধু এটুকু হতো, তবে দ্বিতীয় অংশ, অর্থাৎ আখিরাতকে তারা অস্বীকার করে, নতুন কিছু যোগ করত না। কারণ যে আল্লাহর একত্ব মানে না, সে যে আখিরাতেও বিশ্বাস করে না, তা জানা কথা। প্রথম অংশের পরে দ্বিতীয় অংশ আনা থেকেই বোঝা যায়, এখানে যাকাত মানে সম্পদের যাকাত। ইবন কাসীর জানান, বহু তাফসীরকারের কাছে এটাই আয়াতের বাহ্যিক অর্থ, আর ইবন জারীর তাবারী এটাই গ্রহণ করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Makkan Verse, a Later Duty",
          "bn": "মক্কার আয়াত, পরের যুগের ফরয"
        },
        "p": [
          {
            "en": "Ibn Kathir does not let at-Tabari's choice pass unexamined. It needs looking into, he says, because the obligation of zakah came in the second year after the emigration to Madinah, as several scholars have stated, while this verse is Makkan. How could a Makkan verse fault people for withholding a levy not yet laid down? Ma'arif al-Qur'an raises the same question first among its three, and takes its answer from Ibn Kathir.",
            "bn": "তাবারীর বেছে নেওয়া মত ইবন কাসীর যাচাই না করে ছেড়ে দেন না। তিনি বলেন, এতে ভেবে দেখার বিষয় আছে। একাধিক আলিমের বর্ণনামতে যাকাত ফরয হয়েছে মদীনায় হিজরতের দ্বিতীয় বছরে, অথচ এ আয়াত মক্কী। যে দায় তখনও নির্ধারিতই হয়নি, তা আটকে রাখার জন্য মক্কার আয়াত কীভাবে কাউকে দোষ দেবে? মাআরিফুল কুরআন তার তিনটি প্রশ্নের প্রথমটি হিসেবে এ প্রশ্নই তোলে, আর উত্তর নেয় ইবন কাসীর থেকে।"
          },
          {
            "en": "Ibn Kathir's answer is a reconciliation. It is not far-fetched, he says, that the root of zakah, giving in charity, was commanded at the very start of the mission, as in 6:141, give its due on the day of its harvest, while the zakah with fixed thresholds and amounts was set out only in Madinah. That, he says, brings the two sayings together. Ma'arif al-Qur'an, relaying this answer, points to Surah al-Muzzammil for the early command; the Arabic text of Ibn Kathir on this verse cites al-An'am.",
            "bn": "ইবন কাসীরের উত্তর দুই মতের মধ্যে সমন্বয়। তিনি বলেন, এমন হওয়া অসম্ভব নয় যে যাকাতের মূল, অর্থাৎ দান করা, নবুওয়াতের একেবারে শুরু থেকেই আদিষ্ট ছিল। যেমন ৬:১৪১ আয়াতে আছে, ফসল কাটার দিন তার হক আদায় করো। আর নিসাব ও নির্দিষ্ট পরিমাণসহ যাকাতের বিধান খুলে বলা হয়েছে মদীনায়। তাঁর ভাষায়, এভাবে দুই মত এক জায়গায় মেলে। মাআরিফুল কুরআন এ উত্তর তুলে ধরতে গিয়ে প্রথম দিকের আদেশের জন্য সূরা মুযযাম্মিলের কথা বলে। তবে এ আয়াতে ইবন কাসীরের আরবি পাঠ উদ্ধৃত করে সূরা আনআম।"
          },
          {
            "en": "He supports it with a parallel from prayer. At the start of the mission, he says, the root of prayer was obligatory before sunrise and before sunset. On the Night of the Isra, a year and a half before the emigration, Allah made the five prayers obligatory on His Messenger ﷺ, and their conditions and pillars were set out after that, step by step. He closes with: and Allah knows best. Neither he nor at-Tabari is overruled here; each reading keeps its supporters.",
            "bn": "নিজের কথার পক্ষে তিনি নামায থেকে একটি তুলনা আনেন। তিনি বলেন, নবুওয়াতের শুরুতে নামাযের মূল ফরয ছিল সূর্যোদয়ের আগে আর সূর্যাস্তের আগে। হিজরতের দেড় বছর আগে ইসরার রাতে আল্লাহ তাঁর রাসূল ﷺ-এর উপর পাঁচ ওয়াক্ত নামায ফরয করেন। তারপর ধাপে ধাপে এর শর্ত ও রুকনগুলো খুলে বলা হয়। তিনি শেষ করেন এ কথায়: আল্লাহই ভালো জানেন। এখানে ইবন কাসীর বা তাবারী, কারও মতকেই বাতিল ঘোষণা করা হচ্ছে না। দুই ব্যাখ্যারই সমর্থক আছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Wealth, Twin of the Soul",
          "bn": "সম্পদ, প্রাণের যমজ"
        },
        "p": [
          {
            "en": "Why, of all the traits of the associators, does the verse pick withholding zakah and pair it with denying the Hereafter? Al-Qurtubi quotes az-Zamakhshari's answer. The thing a person loves most is his wealth, which is the twin of his soul. When he spends it in the way of Allah, that is the strongest proof of his firmness, his uprightness, the truth of his intention and the purity of what he hides. Az-Zamakhshari cites 2:265, those who spend their wealth seeking Allah's pleasure and to make themselves firm.",
            "bn": "মুশরিকদের এত স্বভাবের মধ্যে আয়াত কেন যাকাত আটকে রাখাকেই বেছে নিল, আর কেন তা আখিরাত অস্বীকারের সাথে জুড়ে দিল? কুরতুবী এর উত্তরে যামাখশারীর কথা উদ্ধৃত করেন। মানুষের কাছে সবচেয়ে প্রিয় তার সম্পদ, যা তার প্রাণের যমজ ভাই। সে যখন তা আল্লাহর পথে খরচ করে, তখন সেটাই তার দৃঢ়তা, সততা, নিয়তের সত্যতা আর ভেতরের পরিচ্ছন্নতার সবচেয়ে বড় প্রমাণ। যামাখশারী ২:২৬৫ আয়াত আনেন: যারা আল্লাহর সন্তুষ্টি চেয়ে আর নিজেদের দৃঢ় রাখতে সম্পদ খরচ করে।"
          },
          {
            "en": "He reads that verse as saying that such people steady their own souls, and show their steadiness, by spending. The passage, as al-Qurtubi gives it, goes on to note that those whose hearts were being won over were won by a taste of worldly goods, and that the people who turned back after the Messenger ﷺ made their break public by withholding zakah. It ends by drawing a lesson for believers: the verse urges them to pay zakah and warns them hard against withholding it, since withholding is listed among the traits of associators.",
            "bn": "তাঁর পাঠে ওই আয়াতের অর্থ হলো, এমন লোকেরা খরচের মধ্য দিয়ে নিজেদের মনকে স্থির রাখে, আর সেই স্থিরতা প্রকাশও করে। কুরতুবী যেভাবে উদ্ধৃত করেন, সে বক্তব্যে আরও আছে: যাদের মন জয় করা হচ্ছিল, তাদের জয় করা হয়েছিল দুনিয়ার সামান্য স্বাদ দিয়ে। আর রাসূল ﷺ-এর পরে যারা মুখ ফিরিয়েছিল, তারা নিজেদের বিচ্ছেদ প্রকাশ করেছিল যাকাত আটকে রেখে। বক্তব্যটি শেষ হয় ঈমানদারদের জন্য শিক্ষা দিয়ে। আয়াতটি তাদের যাকাত আদায়ে উৎসাহ দেয় আর আটকে রাখার ব্যাপারে কড়া সতর্ক করে, কারণ আটকে রাখাকে মুশরিকদের স্বভাবের মধ্যে গোনা হয়েছে।"
          },
          {
            "en": "Al-Qurtubi also relays, from al-Farra' and others, an account of the setting. The associators used to spend freely, giving the pilgrims water and food, and then barred that help from anyone who believed in Muhammad ﷺ; the verse came down about them. He gives no chain for it, so it stands as al-Farra's explanation, not an established occasion of revelation. Ma'arif al-Qur'an passes it on as the reason zakah is named here: the wealthy Quraysh were known for giving, but cut off any of their own who accepted Islam.",
            "bn": "কুরতুবী ফাররা ও আরও কারও কারও সূত্রে প্রেক্ষাপটের একটি বিবরণও আনেন। মুশরিকরা অকাতরে খরচ করত, হাজীদের পানি পান করাত আর খাওয়াত। কিন্তু যে মুহাম্মাদ ﷺ-এর উপর ঈমান আনত, তার জন্য সে সাহায্য বন্ধ করে দিত। তাদের নিয়েই আয়াতটি নাযিল হয়। কুরতুবী এর কোনো সনদ দেন না। তাই এটা ফাররার ব্যাখ্যা হিসেবেই থাকে, প্রতিষ্ঠিত শানে নুযূল হিসেবে নয়। মাআরিফুল কুরআন এখানে যাকাতের উল্লেখের কারণ হিসেবে এটাই তুলে ধরে: ধনী কুরাইশরা দানের জন্য পরিচিত ছিল, কিন্তু তাদের কেউ মুসলমান হলে তাকে সব সাহায্য থেকে বঞ্চিত করত।"
          }
        ]
      },
      {
        "h": {
          "en": "Held to Account Before Belief?",
          "bn": "ঈমানের আগেই কি দায়?"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an raises a second question. Many jurists hold that those outside Islam are not required to carry out acts such as prayer, fasting, hajj and zakah: they must first accept the faith, and only then do these duties bind them. Why, then, are they reproached here for not giving? It records two answers. Many leading jurists hold that such people are addressed by these duties too, and on that view the verse raises no difficulty.",
            "bn": "মাআরিফুল কুরআন আরেকটি প্রশ্ন তোলে। বহু ফকীহর মতে যারা ইসলামের বাইরে, তাদের উপর নামায, রোযা, হজ্জ ও যাকাতের মতো আমল বর্তায় না। আগে তাদের ঈমান আনতে হবে, তারপরই এসব দায় তাদের উপর আসে। তাহলে এখানে দান না করার জন্য তাদের ভর্ৎসনা কেন? গ্রন্থটি দুটি উত্তর লিখে রাখে। শীর্ষস্থানীয় বহু ফকীহর মতে এমন লোকেরাও এসব দায়ের আওতায় পড়ে। সে মত নিলে আয়াত নিয়ে কোনো জটিলতাই থাকে না।"
          },
          {
            "en": "Those who hold the other view, it continues, can say the reproach is not really for the unpaid zakah but for the disbelief behind it, of which it is a sign: had they believed, they would have paid it. Ma'arif takes this from Bayan al-Qur'an and leaves the question there, and so does this article. As-Sa'di frames the loss as double: no sincerity towards the Creator, through affirming His oneness and through prayer, and no benefit to His creation, through zakah and the like.",
            "bn": "গ্রন্থটি আরও বলে, যাঁরা ভিন্ন মত রাখেন, তাঁরা বলতে পারেন যে ভর্ৎসনার আসল কারণ যাকাত না দেওয়া নয়, বরং এর পেছনের কুফর। যাকাত না দেওয়া সেই কুফরেরই আলামত। ঈমান আনলে তারা ঠিকই যাকাত দিত। মাআরিফুল কুরআন এ কথা নিয়েছে বায়ানুল কুরআন থেকে, আর প্রশ্নটি সেখানেই রেখে দিয়েছে। এ লেখাও সেখানেই থামছে। সা'দী ক্ষতিটাকে দেখেন দুই দিক থেকে। তাওহীদ আর নামাযের মাধ্যমে স্রষ্টার প্রতি কোনো ইখলাস তাদের নেই। যাকাত ও এ রকম অন্য কাজের মাধ্যমে সৃষ্টির প্রতি কোনো উপকারও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Called the Bridge of Islam",
          "bn": "ইসলামের সাঁকো যাকাত"
        },
        "p": [
          {
            "en": "After Qatada's words, at-Tabari adds an unattributed saying, which al-Baghawi also gives: it used to be said that zakah is the bridge of Islam; whoever crosses it is saved, and whoever lags behind perishes. At-Tabari's report then turns to the time after the Prophet ﷺ, when those who turned back said: as for prayer, we pray, but as for zakah, by Allah, our wealth will not be taken. Abu Bakr (RA), in this report, swore he would not separate what Allah had joined, and would fight them even over a hobbling cord.",
            "bn": "কাতাদার কথার পর তাবারী একটি উক্তি আনেন, যার বক্তার নাম নেই, আর বাগাভীও তা উল্লেখ করেন: বলা হতো, যাকাত ইসলামের সাঁকো। যে তা পার হলো সে বেঁচে গেল, আর যে পিছিয়ে রইল সে ধ্বংস হলো। এরপর তাবারীর বর্ণনা নবী ﷺ-এর পরের সময়ের দিকে যায়। যারা মুখ ফিরিয়েছিল তারা বলেছিল, নামায আমরা পড়ব, কিন্তু আল্লাহর কসম, আমাদের সম্পদ কেড়ে নেওয়া চলবে না। এ বর্ণনায় আবু বকর (রাঃ) কসম খেয়ে বলেন, আল্লাহ যা একত্র করেছেন তিনি তা আলাদা করবেন না। উট বাঁধার একটি রশি আটকালেও তিনি তাদের বিরুদ্ধে লড়বেন।"
          },
          {
            "en": "Al-Bukhari records the episode from Abu Hurayrah (RA), no. 1399, in other wording: there Abu Bakr speaks of a young she-goat they used to hand to the Messenger ﷺ, and says zakah is the due on wealth. It is not narrated about this verse, and no commentary fetched here attaches a sound hadith to 41:7. That was the first caliph's decision, in his own time, about a group who had broken away; neither it nor this verse licenses any reader to act against anyone living today.",
            "bn": "বুখারী আবু হুরায়রা (রাঃ) থেকে ঘটনাটি ভিন্ন শব্দে বর্ণনা করেছেন, হাদীস নং ১৩৯৯। সেখানে আবু বকর (রাঃ) বলেন একটি ছাগলছানার কথা, যা তারা রাসূল ﷺ-কে দিত। আর বলেন, যাকাত হলো সম্পদের হক। এ হাদীস এ আয়াত প্রসঙ্গে বর্ণিত নয়। এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই ৪১:৭-এর সাথে কোনো সহীহ হাদীস যুক্ত করে না। সে সিদ্ধান্ত ছিল প্রথম খলীফার, তাঁর নিজের সময়ে, আলাদা হয়ে যাওয়া একটি দলের ব্যাপারে। সে ঘটনা বা এ আয়াত, কোনোটিই আজকের কোনো জীবিত মানুষের বিরুদ্ধে কিছু করার অনুমতি কোনো পাঠককে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Once Fear of the Day Goes",
          "bn": "শেষ দিনের ভয় যখন উঠে যায়"
        },
        "p": [
          {
            "en": "The second mark is wa hum bil-akhirati hum kafirun. At-Tabari explains it as denying the rising of the Hour and Allah's raising of His creatures alive from their graves after they have decayed and passed away. As-Sa'di draws the link: they do not believe in the resurrection, the Garden or the Fire, so once fear had left their hearts, they ventured on what harms them in the Hereafter. Al-Qurtubi ties it back to the commands of 41:6: for this reason they neither spend in obedience, nor go straight, nor seek forgiveness.",
            "bn": "দ্বিতীয় চিহ্ন: ওয়া হুম বিল-আখিরাতি হুম কাফিরূন। তাবারী এর ব্যাখ্যা দেন কিয়ামত কায়েম হওয়া অস্বীকার করা দিয়ে। পচে গলে নিঃশেষ হয়ে যাওয়ার পর আল্লাহ তাঁর সৃষ্টিকে কবর থেকে জীবিত করে তুলবেন, তারা সেটাও মানে না। সা'দী যোগসূত্রটা দেখান। পুনরুত্থান, জান্নাত, জাহান্নাম কোনোটিতেই তাদের বিশ্বাস নেই। তাই দিল থেকে ভয় উঠে যেতেই তারা এমন কাজে নেমে পড়ল, যা আখিরাতে তাদেরই ক্ষতি করবে। কুরতুবী একে ৪১:৬-এর আদেশগুলোর সাথে জোড়েন: এ কারণেই তারা আনুগত্যে খরচ করে না, সোজা পথে চলে না, ক্ষমাও চায় না।"
          },
          {
            "en": "The next verse, 41:8, gives the other side: those who believe and do good have a reward ghayr mamnun, which Mujahid and others, in Ibn Kathir, explain as never cut off or lessened. This verse describes the Makkan associators who turned from the call, and the article declares no living person a disbeliever; it is no verdict for a reader to pass on a neighbour. What it asks of a reader is a look inward: whether the self is being cleansed, and whether the hand gives as though the Day were real.",
            "bn": "পরের আয়াত ৪১:৮ অন্য দিকটা দেখায়: যারা ঈমান আনে আর নেক আমল করে, তাদের জন্য আছে গাইরু মামনূন প্রতিদান। ইবন কাসীরে মুজাহিদ ও অন্যরা এর ব্যাখ্যা দেন: যা কখনো বন্ধ হবে না, কমবেও না। এ আয়াতে বর্ণনা আছে মক্কার সেই মুশরিকদের, যারা দাওয়াত থেকে মুখ ফিরিয়েছিল। এ লেখা কোনো জীবিত মানুষকে কাফির ঘোষণা করে না। প্রতিবেশীর উপর রায় দেওয়ার কোনো হাতিয়ারও এ আয়াত নয়। পাঠকের কাছে এর চাওয়া হলো নিজের ভেতরে তাকানো। আমার নফস কি পবিত্র হচ্ছে? আমার হাত কি এমনভাবে দেয়, যেন শেষ দিনটা সত্যিই আসছে?"
          }
        ]
      }
    ]
  },
  "41:10": {
    "sections": [
      {
        "h": {
          "en": "The Earth Before the Turn",
          "bn": "আকাশের আগে পৃথিবীর কথা"
        },
        "p": [
          {
            "en": "Wa ja'ala fiha rawasiya min fawqiha: and He placed in it firm mountains above it. The verse continues a passage that opens in 41:9, where the Prophet ﷺ is told to ask those who disbelieve in Him who created the earth in two days, and who set up rivals to Him. Before the passage turns to the sky in 41:11, it stays with the earth a little longer. Three verbs carry this verse: He placed, He blessed, He measured.",
            "bn": "ওয়া জা'আলা ফীহা রাওয়াসিয়া মিন ফাওকিহা: আর তিনি তাতে স্থাপন করেছেন মজবুত পাহাড়, তার উপরিভাগে। কথাটা শুরু হয়েছিল ৪১:৯ আয়াতে। সেখানে নবী ﷺ-কে বলা হয়েছে, যারা দুই দিনে পৃথিবী সৃষ্টিকারীকে অস্বীকার করে আর তাঁর সমকক্ষ দাঁড় করায়, তাদের প্রশ্ন করুন। এ আয়াত সেই কথারই ধারাবাহিকতা। ৪১:১১ আয়াতে আলোচনা আকাশের দিকে ফেরার আগে পৃথিবীর কথাই আরেকটু চলে। এখানে তিনটি ক্রিয়া: তিনি স্থাপন করলেন, বরকত দিলেন, মেপে দিলেন।"
          },
          {
            "en": "At-Tabari reads the opening as a plain continuation: He placed in the earth, which He had created in two days, mountains that stay fixed. Read with 41:9, the four days of this verse include those two, as the Muyassar and Ibn Kathir both say; how the days are counted across the whole passage is set out in the article on 41:12 and is not repeated here. This article follows the three verbs in turn, then the closing phrase about those who ask.",
            "bn": "তাবারী শুরুটা সরল ধারাবাহিকতা হিসেবেই পড়েন: যে পৃথিবী তিনি দুই দিনে সৃষ্টি করেছিলেন, তাতে তিনি স্থির পাহাড় বসিয়ে দিলেন। ৪১:৯ আয়াতের সঙ্গে মিলিয়ে পড়লে এ আয়াতে উল্লিখিত চারটি দিনের মধ্যে ওই দুই দিনও ধরা আছে। মুয়াসসার আর ইবন কাসীর দুজনেই তা বলেন। পুরো অংশে দিনগুলো কীভাবে গোনা হয়, সে আলোচনা ৪১:১২ আয়াতের প্রবন্ধে আছে, এখানে আর তোলা হচ্ছে না। এ লেখা একে একে তিনটি ক্রিয়া ধরে এগোবে, তারপর প্রশ্নকারীদের নিয়ে শেষের বাক্যাংশে যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fixed Upon Its Back",
          "bn": "পৃথিবীর পিঠে গাঁথা পাহাড়"
        },
        "p": [
          {
            "en": "Rawasi are things that stay put. At-Tabari glosses the word as al-thawabit, the firm ones, and explains min fawqiha as from above the earth, on its back. Al-Baghawi and the Muyassar likewise speak of firm mountains set on the earth. As-Sa'di names their work: they anchor the earth against passing away, against quaking, and against having no settled rest. The commentators read it as steadiness given to the ground on which people live, sow and build.",
            "bn": "রাওয়াসী মানে যা নিজের জায়গায় অটল থাকে। তাবারী শব্দটির ব্যাখ্যা দেন আস-সাওয়াবিত, অর্থাৎ যা স্থির। আর মিন ফাওকিহা মানে পৃথিবীর উপর থেকে, তার পিঠের উপরে। বাগাভী আর মুয়াসসারও পৃথিবীর উপর বসানো মজবুত পাহাড়ের কথাই বলেন। পাহাড়ের কাজ কী, সা'দী তা বলে দেন। পাহাড় পৃথিবীকে নোঙরের মতো ধরে রাখে, যাতে তা সরে না যায়, কেঁপে না ওঠে, অস্থির না থাকে। তাফসীরকারেরা কথাটাকে পড়েন সেই মাটির স্থিরতা হিসেবে, যার উপর মানুষ বাস করে, চাষ করে, ঘর তোলে।"
          },
          {
            "en": "Ma'arif al-Qur'an asks why the verse says above it at all. The mountains, it reasons, could have been placed inside the earth; raising them so high, mostly beyond the reach of people and animals, brought the earth's inhabitants benefits beyond counting, so the words towering above it point to a particular blessing. That is Ma'arif's own reflection. The article reads no claim of earth science into the word rawasi, nor does any commentary consulted here.",
            "bn": "মাআরিফুল কুরআন প্রশ্ন তোলে, আয়াতে 'তার উপরিভাগে' কথাটা কেন। তার যুক্তি হলো, পাহাড় মাটির ভেতরেও রাখা যেত। কিন্তু সেগুলোকে এত উঁচু করে তোলা হয়েছে যে সাধারণত মানুষ ও পশুর নাগালের বাইরে থাকে, আর তাতে পৃথিবীবাসীর অগণিত উপকার হয়েছে। তাই 'উপরিভাগে' শব্দটি এক বিশেষ নিয়ামতের দিকে ইঙ্গিত করে। এটা মাআরিফুল কুরআনের নিজের চিন্তা। রাওয়াসী শব্দ থেকে এ লেখা ভূবিজ্ঞানের কোনো দাবি বের করে না। যেসব তাফসীর দেখা হয়েছে, সেগুলোর কোনোটিও তা করেনি।"
          },
          {
            "en": "Al-Qurtubi also relays an account from Wahb that, when the earth was created, it swayed on the face of the water until it was made firm with the mountains. That is Wahb's report, not a saying of the Prophet ﷺ; al-Qurtubi gives it no chain and no grading, and the article mentions it only to set it aside. What the commentators agree on is simpler: He placed the mountains, and the ground holds.",
            "bn": "কুরতুবী ওয়াহবের একটি বর্ণনাও এনেছেন: পৃথিবী সৃষ্টির পর তা পানির উপর দুলছিল, পরে পাহাড় দিয়ে তাকে স্থির করা হয়। এটা ওয়াহবের বর্ণনা, নবী ﷺ-এর কথা নয়। কুরতুবী এর কোনো সনদ দেননি, মানও বলেননি। এ লেখা বর্ণনাটির উল্লেখ করছে শুধু একপাশে সরিয়ে রাখার জন্য। তাফসীরকারেরা যে কথায় একমত, তা আরও সরল। পাহাড় তিনিই বসিয়েছেন, আর মাটি টিকে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ground Made Ready to Give",
          "bn": "দেওয়ার জন্য প্রস্তুত মাটি"
        },
        "p": [
          {
            "en": "Wa baraka fiha: and He blessed it. At-Tabari's gloss is that He made the earth a place of lasting good for its people, da'imat al-khayr, and the Muyassar uses the same words. Others name what the blessing holds. As-Suddi, reported by at-Tabari and al-Qurtubi, says He made its trees grow. In al-Qurtubi the blessing lies in the benefits He created in it. Al-Baghawi lists them: the seas, the rivers, the trees and the fruits.",
            "bn": "ওয়া বারাকা ফীহা: আর তিনি তাতে বরকত দিয়েছেন। তাবারীর ব্যাখ্যা হলো, তিনি পৃথিবীকে এমন করেছেন যে তার অধিবাসীদের জন্য কল্যাণ সেখানে স্থায়ী থাকে, দাইমাতুল খাইর। মুয়াসসারও একই শব্দ ব্যবহার করে। কেউ কেউ বরকতের ভেতরে কী আছে, তার নাম বলেন। তাবারী ও কুরতুবী সুদ্দীর কথা আনেন: তিনি তাতে গাছপালা জন্মিয়েছেন। কুরতুবীর তাফসীরে বরকত হলো তাতে সৃষ্টি করা নানা উপকার। বাগাভী তালিকা দেন: সাগর, নদী, গাছ আর ফল।"
          },
          {
            "en": "Ibn Kathir's gloss looks at the earth's readiness rather than its stock: He made it blessed, open to good, to the seed and to the planting of trees. That reading sits well with the order of the verse. The blessing is named before the provisions are measured, as though the ground were first made able to give and then each part of it assigned what it would give. A field is not yet bread. Someone must still sow it, but the capacity was there before any sower came.",
            "bn": "ইবন কাসীরের ব্যাখ্যা পৃথিবীর মজুদের চেয়ে তার প্রস্তুতির দিকে তাকায়। তিনি একে বরকতময় করেছেন, কল্যাণ গ্রহণের উপযোগী করেছেন, বীজ বোনা আর চারা লাগানোর যোগ্য করেছেন। আয়াতের ক্রমের সঙ্গে এ পাঠ বেশ মেলে। খাদ্য মেপে দেওয়ার কথা আসার আগেই বরকতের কথা এসেছে। যেন মাটিকে আগে দেওয়ার ক্ষমতা দেওয়া হলো, তারপর ঠিক করে দেওয়া হলো তার কোন অংশ কী দেবে। খেত এখনো রুটি নয়। কাউকে বীজ বুনতে হবে। কিন্তু দেওয়ার সেই ক্ষমতা কোনো চাষি আসার আগেই মাটিতে ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Five Answers on Aqwat",
          "bn": "আকওয়াত নিয়ে পাঁচ জবাব"
        },
        "p": [
          {
            "en": "Wa qaddara fiha aqwataha: and He measured in it its provisions. Aqwat is the plural of qut, food or sustenance; Ma'arif al-Qur'an, citing Abu 'Ubaid through Ibn al-Jawzi's Zad al-Masir, takes it to include the common necessities of human life. At-Tabari sets out five answers on what was measured. The first is the provisions of the earth's people, their sustenance and livelihoods: al-Hasan, Ibn Zayd and as-Suddi. The second is what keeps the earth itself sound, salahuha, from Qatada.",
            "bn": "ওয়া কাদ্দারা ফীহা আকওয়াতাহা: আর তিনি তাতে তার খাদ্য মেপে দিয়েছেন। আকওয়াত হলো কূত শব্দের বহুবচন, মানে খাবার বা জীবিকা। মাআরিফুল কুরআন ইবনুল জাওযীর যাদুল মাসীরের মাধ্যমে আবু উবাইদের কথা এনে বলে, মানুষের জীবনের সাধারণ প্রয়োজনগুলোও এর মধ্যে পড়ে। ঠিক কী মাপা হয়েছিল, সে প্রশ্নে তাবারী পাঁচটি জবাব সাজিয়ে দেন। প্রথমটি হলো পৃথিবীর অধিবাসীদের রিজিক ও জীবিকা। এ মত হাসান, ইবন যায়দ আর সুদ্দীর। দ্বিতীয়টি কাতাদার: যা দিয়ে পৃথিবী নিজে ঠিক থাকে, সালাহুহা।"
          },
          {
            "en": "The third, also from Qatada through another chain, is the earth's mountains, rivers, seas and trees, and all the creatures that live on it. The fourth, from Mujahid, is its provision from the rain. The fifth is that each land was given what was not placed in another, so that people live from each other by trade between lands; for this at-Tabari cites 'Ikrimah, Mujahid and ad-Dahhak. Ibn Kathir's own gloss: what its people need of provision, and the places where crops are sown and trees planted.",
            "bn": "তৃতীয় জবাবও কাতাদার, তবে ভিন্ন সনদে: পৃথিবীর পাহাড়, নদী, সাগর, গাছপালা আর তাতে বাস করা সব প্রাণী। চতুর্থটি মুজাহিদের: বৃষ্টি থেকে আসা রিজিক। পঞ্চমটি হলো, প্রতিটি দেশকে এমন কিছু দেওয়া হয়েছে যা অন্য দেশে রাখা হয়নি, যাতে মানুষ এক দেশ থেকে আরেক দেশে ব্যবসা করে একে অপরের মাধ্যমে বাঁচে। এর পক্ষে তাবারী ইকরিমা, মুজাহিদ আর দাহহাকের কথা আনেন। ইবন কাসীরের নিজের ব্যাখ্যায় আকওয়াত হলো অধিবাসীদের প্রয়োজনের রিজিক, আর সেই জায়গাগুলো যেখানে ফসল বোনা হয় ও গাছ লাগানো হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Gold Traded for Salt",
          "bn": "লবণের বদলে সমান ওজনের সোনা"
        },
        "p": [
          {
            "en": "The fifth answer comes with examples. In one of at-Tabari's chains, 'Ikrimah says a land holds a provision or a thing that no other land has: do you not see that Saburi garments come only from Sabur, and 'asb only from Yemen? Mujahid and ad-Dahhak add the tayalisah garments of Rayy. Al-Qurtubi reports from 'Ikrimah and ad-Dahhak that this was so people would live from one another by trade and travel between lands, and from 'Ikrimah that in some lands gold was exchanged for salt, weight for weight.",
            "bn": "পঞ্চম জবাবের সঙ্গে উদাহরণও আছে। তাবারীর একটি সনদে ইকরিমা বলেন, কোনো দেশে এমন খাদ্য বা জিনিস থাকে যা অন্য দেশে নেই। দেখো না, সাবূরী পোশাক শুধু সাবূরেই হয়, আর আসব শুধু ইয়ামানে? মুজাহিদ ও দাহহাক এর সঙ্গে যোগ করেন রায় শহরের তায়ালিসা পোশাক। কুরতুবী ইকরিমা ও দাহহাক থেকে আনেন, এর উদ্দেশ্য ছিল মানুষ যেন এক দেশ থেকে আরেক দেশে ব্যবসা আর সফরের মাধ্যমে একে অপরের সাহায্যে বাঁচে। ইকরিমা থেকে তিনি এ কথাও আনেন যে কোনো কোনো দেশে লবণের বদলে সমান ওজনের সোনা বিনিময় হতো।"
          },
          {
            "en": "Al-Baghawi brings a plainer list from al-Kalbi: bread measured out for the people of one region, dates for another, millet for another, fish for another. Ma'arif al-Qur'an, after reporting 'Ikrimah and ad-Dahhak, concludes that no region is independent of the others, and that mutual want is the firm ground of cooperation between lands. On this reading the unevenness is part of the design. Salt worth its weight in gold is not a fault in the measuring. It is the reason a caravan sets out.",
            "bn": "বাগাভী কালবী থেকে আরও সাদামাটা একটি তালিকা আনেন: এক অঞ্চলের মানুষের জন্য রুটি মাপা হয়েছে, আরেক অঞ্চলের জন্য খেজুর, কারও জন্য জোয়ার, কারও জন্য মাছ। মাআরিফুল কুরআন ইকরিমা ও দাহহাকের কথা উল্লেখ করে এই সিদ্ধান্ত টানে: কোনো অঞ্চলই অন্যদের থেকে স্বাধীন নয়। পারস্পরিক অভাবই দেশে দেশে সহযোগিতার মজবুত ভিত্তি। এ পাঠে অসমতা নকশারই অংশ। লবণের দাম সোনার সমান হওয়া মাপজোখের কোনো ত্রুটি নয়। এ কারণেই তো কাফেলা পথে নামে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not One Provision but All",
          "bn": "একটি নয়, সব রকমের রিজিক"
        },
        "p": [
          {
            "en": "At-Tabari does not pick one of the five. Allah, he says, measured in the earth the provisions of its people: what feeds them and what keeps their living sound. He did not single out one provision over another but made the statement general. Some of what sustains people suits them as nothing else does, and that comes only through rain and through moving between lands for what was given to some and not to others, and from gems drawn out of the mountains and food and ornament out of the sea.",
            "bn": "তাবারী পাঁচটির কোনো একটিকে বেছে নেন না। তাঁর কথা হলো, আল্লাহ পৃথিবীতে তার অধিবাসীদের রিজিক মেপে দিয়েছেন। তাতে আছে তাদের খাবার, আর যা দিয়ে তাদের জীবনযাত্রা ঠিক থাকে। তিনি এক রিজিককে বাদ দিয়ে আরেকটিকে আলাদা করেননি, কথাটা সবকিছুর জন্য রেখেছেন। মানুষকে বাঁচিয়ে রাখে এমন কিছু খাবার আছে যার বিকল্প হয় না। তা আসে বৃষ্টির মাধ্যমে, আর দেশে দেশে চলাফেরার মাধ্যমে, কারণ একেক দেশকে একেক জিনিস দেওয়া হয়েছে। আসে পাহাড় থেকে তোলা রত্ন থেকে, সাগর থেকে তোলা খাবার আর অলংকার থেকে।"
          },
          {
            "en": "No reading, at-Tabari concludes, is sounder than the verse's own general words. Al-Baghawi reports a related gloss from al-Hasan and Muqatil: He divided out in the earth the provisions of the servants and of the beasts, so that animals too are counted among the provided for. At-Tabari also records, with the passive it is mentioned and no chain, a different wording for this phrase reported from Ibn Mas'ud (RA). The article does not quote it or build on it.",
            "bn": "তাবারীর উপসংহার: আয়াতের নিজের এই ব্যাপক কথার চেয়ে বিশুদ্ধ কোনো ব্যাখ্যা নেই। বাগাভী হাসান ও মুকাতিল থেকে কাছাকাছি একটি ব্যাখ্যা আনেন: তিনি পৃথিবীতে বান্দাদের আর পশুদের রিজিক ভাগ করে দিয়েছেন। অর্থাৎ পশুপাখিও রিজিকপ্রাপ্তদের মধ্যে গোনা। তাবারী আরও উল্লেখ করেন, এ বাক্যাংশের একটি ভিন্ন শব্দরূপ ইবন মাসঊদ (রাঃ) থেকে বর্ণিত বলে শোনা যায়। এর জন্য তিনি 'বলা হয়েছে' ধরনের কর্মবাচ্য ব্যবহার করেন, কোনো সনদ দেন না। এ লেখা তা উদ্ধৃত করে না, তার উপর কিছু দাঁড় করায়ও না।"
          }
        ]
      },
      {
        "h": {
          "en": "An Answer to Whoever Asks",
          "bn": "যে জানতে চায়, তার জবাব"
        },
        "p": [
          {
            "en": "Fi arba'ati ayyamin sawa'an lil-sa'ilin: in four days, alike, for those who ask. The closing words are few, and the commentators read them in four ways. In the first, they answer a question about the span itself. At-Tabari reports from Qatada that whoever asks about it will find it as Allah said, and from as-Suddi that whoever asks, so the matter stands. Al-Baghawi gives the same pair: four days, no more and no less, answering anyone who asks how many days the earth and its provisions took.",
            "bn": "ফী আরবা'আতি আইয়ামিন সাওয়াআন লিস-সাইলীন: চারটি দিনে, সমান, প্রশ্নকারীদের জন্য। শব্দ কয়টি, কিন্তু তাফসীরকারেরা এগুলো চারভাবে পড়েছেন। প্রথম পাঠে এটি সময়কাল নিয়েই একটি প্রশ্নের জবাব। তাবারী কাতাদা থেকে আনেন, যে এ নিয়ে জানতে চাইবে, সে আল্লাহ যেমন বলেছেন তেমনই পাবে। সুদ্দী থেকে আনেন, যে জিজ্ঞেস করবে, তার জন্য ব্যাপারটা এমনই। বাগাভীও এ দুজনের কথাই দেন: চার দিন, কমও নয় বেশিও নয়। পৃথিবী আর তার খাদ্য কত দিনে সৃষ্টি হয়েছে, কেউ জানতে চাইলে এটাই তার উত্তর।"
          },
          {
            "en": "Ibn Kathir adds Ibn 'Abbas (RA) to Qatada and as-Suddi here, and he and the Muyassar phrase it: for whoever wants to ask about that, so that he may know. As-Sa'di adds a phrase from 35:14, none can inform you like One who is aware: this, he says, is the true report, with nothing added and nothing missing. The second reading, which al-Qurtubi gives from al-Hasan, also keeps sawa'an with the days: four days, level and complete. Ma'arif al-Qur'an says most commentators tie the word to the days in this way.",
            "bn": "ইবন কাসীর এ পাঠের পক্ষে কাতাদা ও সুদ্দীর সঙ্গে ইবন আব্বাস (রাঃ)-এর নামও নেন। তিনি আর মুয়াসসার কথাটা বলেন এভাবে: যে এ বিষয়ে জানতে চায়, যাতে সে জানতে পারে। সা'দী ৩৫:১৪ আয়াতের একটি অংশ যোগ করেন: সর্বজ্ঞের মতো কেউ তোমাকে খবর দিতে পারে না। তাঁর ভাষায়, এ হলো সত্য সংবাদ, এতে কিছু বাড়তি নেই, কিছু কমতিও নেই। দ্বিতীয় পাঠটি কুরতুবী আনেন হাসান থেকে। এ পাঠেও সাওয়াআন দিনগুলোর সঙ্গে যুক্ত: চারটি দিন, সমান ও পূর্ণ। মাআরিফুল কুরআন বলে, অধিকাংশ তাফসীরকার শব্দটিকে এভাবে দিনগুলোর সঙ্গেই যুক্ত করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked For, Not Only Asked About",
          "bn": "শুধু প্রশ্ন নয়, প্রার্থনাও"
        },
        "p": [
          {
            "en": "The third reading moves the phrase from the days to the provisions. Ibn Zayd, in at-Tabari, says He measured them according to what people would ask, knowing before any of it existed all that they would ask for. Al-Qurtubi reports from al-Farra that the words stand out of their natural order, so the sense is: He measured its provisions alike for those in need; and al-Qurtubi adds that at-Tabari chose this. At-Tabari's own paraphrase leans that way: provisions measured alike for those who ask, according to their need.",
            "bn": "তৃতীয় পাঠে বাক্যাংশটি দিনগুলো থেকে সরে খাদ্যের সঙ্গে যুক্ত হয়। তাবারীতে ইবন যায়দ বলেন, মানুষ যা চাইবে সে অনুযায়ীই তিনি তা মেপে দিয়েছেন। কিছু অস্তিত্বে আসার আগেই তিনি জানতেন তারা কী কী চাইবে। কুরতুবী ফাররা থেকে আনেন, এখানে শব্দগুলো স্বাভাবিক ক্রম থেকে আগে-পিছে হয়েছে। অর্থ দাঁড়ায়: তিনি অভাবীদের জন্য সমানভাবে তার খাদ্য মেপে দিয়েছেন। কুরতুবী জানান, তাবারী এ মতই গ্রহণ করেছেন। তাবারীর নিজের ব্যাখ্যাও সেদিকে ঝোঁকে: যারা চায়, তাদের প্রয়োজন অনুযায়ী সমানভাবে মাপা খাদ্য।"
          },
          {
            "en": "Ibn Kathir likens Ibn Zayd's reading to 14:34, and He gave you of all that you asked of Him. The fourth, which al-Qurtubi gives from ahl al-ma'ani, reads it as for those who ask and those who do not: He created the earth and what is in it for both, and He gives to both. The vowel on the word itself is reported three ways. Most readers say sawa'an. Abu Ja'far reads sawa'un, and al-Hasan sawa'in, which al-Qurtubi and al-Baghawi also give from Ya'qub.",
            "bn": "ইবন কাসীর ইবন যায়দের এ পাঠকে ১৪:৩৪ আয়াতের সঙ্গে তুলনা করেন: আর তোমরা তাঁর কাছে যা চেয়েছ, তার সবকিছু থেকেই তিনি তোমাদের দিয়েছেন। চতুর্থ পাঠটি কুরতুবী আনেন আহলুল মাআনী থেকে। তাঁদের মতে কথাটার মানে, যারা চায় আর যারা চায় না, দুই দলের জন্যই। তিনি পৃথিবী আর তার ভেতরের সবকিছু দুই দলের জন্যই সৃষ্টি করেছেন, আর দুই দলকেই দেন। শব্দটির শেষ স্বরও তিনটি রূপে বর্ণিত। অধিকাংশ কারী পড়েন সাওয়াআন। আবু জা'ফর পড়েন সাওয়াউন। হাসান পড়েন সাওয়াইন, আর কুরতুবী ও বাগাভী এ পাঠ ইয়াকুব থেকেও আনেন।"
          },
          {
            "en": "The grammarians tie the senses to these vowels. With sawa'in the word describes the days, four complete days. With sawa'an some grammarians in at-Tabari, and al-Baghawi too, read a verbal noun: it levelled out evenly. At-Tabari instead makes it describe the provisions. With sawa'un it opens its own clause: it is alike, for those who ask. The commentators lay the four senses side by side. This article settles none of them, and it does not rank the readings.",
            "bn": "ব্যাকরণবিদেরা অর্থগুলোকে এই স্বরের সঙ্গে মিলিয়ে দেখান। সাওয়াইন পড়লে শব্দটি দিনগুলোর বিশেষণ, মানে পূর্ণ চার দিন। সাওয়াআন পড়লে তাবারীতে উল্লিখিত কিছু ব্যাকরণবিদ, আর বাগাভীও, একে ক্রিয়াবাচক বিশেষ্য ধরেন: তা পুরোপুরি সমান হয়ে গেল। তাবারী নিজে অবশ্য একে খাদ্যের অবস্থা বর্ণনাকারী ধরেন। সাওয়াউন পড়লে এটি আলাদা একটি বাক্য শুরু করে: তা সমান, প্রশ্নকারীদের জন্য। তাফসীরকারেরা চারটি অর্থই পাশাপাশি রেখেছেন। এ লেখা কোনোটির পক্ষে রায় দেয় না, পাঠগুলোর মধ্যে ছোট-বড়ও করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Table Laid Before the Guest",
          "bn": "অতিথি আসার আগেই সাজানো দস্তরখান"
        },
        "p": [
          {
            "en": "No tafsir consulted here attaches a sound hadith to this verse. At-Tabari, explaining the four days, refers back to a report he narrated earlier from Ibn 'Abbas (RA), raised to the Prophet ﷺ, on the days of the earth's making. He gives it no grading in this passage. The article on 41:12 sets out Ibn Kathir's caution about a report from Ibn 'Abbas on the days of creation that he quotes from at-Tabari. Nothing here is built on either.",
            "bn": "যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। চারটি দিনের ব্যাখ্যায় তাবারী আগে বর্ণনা করা একটি রিওয়ায়াতের দিকে ইঙ্গিত করেন। সেটি ইবন আব্বাস (রাঃ) থেকে নবী ﷺ পর্যন্ত পৌঁছানো, বিষয় পৃথিবী সৃষ্টির দিনগুলো। এ অংশে তিনি এর কোনো মান উল্লেখ করেননি। ৪১:১২ আয়াতের প্রবন্ধে আছে, সৃষ্টির দিনগুলো নিয়ে ইবন আব্বাস থেকে তাবারীর বর্ণিত এক রিওয়ায়াত সম্পর্কে ইবন কাসীর কতটা সতর্ক ছিলেন। এখানে এর কোনোটির উপর কিছু দাঁড় করানো হয়নি।"
          },
          {
            "en": "What remains is the shape of the verse. Before anyone was born to be hungry, the ground had been steadied, blessed and measured. The provisions were spread unevenly, so that no people could live without another. Then the closing words turn to those who ask, whether they ask how long it took, ask for what they need, or do not ask at all. In every reading the asker arrives late. What he asks about, or asks for, was measured before he came.",
            "bn": "শেষে থাকে আয়াতের গড়ন। ক্ষুধার্ত হওয়ার জন্য কেউ জন্মানোর আগেই মাটিকে স্থির করা হয়েছে, বরকত দেওয়া হয়েছে, মেপে দেওয়া হয়েছে। রিজিক সমানভাবে ছড়ানো হয়নি, যাতে কোনো জাতি অন্যকে ছাড়া চলতে না পারে। তারপর শেষের শব্দগুলো প্রশ্নকারীদের দিকে ফেরে। তারা জানতে চাক কত দিন লেগেছে, কিংবা নিজের প্রয়োজনের জিনিস চাক, কিংবা কিছুই না চাক। প্রতিটি পাঠেই প্রশ্নকারী আসে দেরিতে। সে যা নিয়ে জিজ্ঞেস করে, বা যা চায়, তা তার আসার আগেই মেপে রাখা হয়েছিল।"
          },
          {
            "en": "That gives the question of 41:9 its weight. In its setting it was put to those who set up rivals to Him; it describes them, and it licenses nothing against any person or community living now. Read today, it turns on the reader instead. Whom do I thank for bread grown in a land I have never seen, and whom do I ask when it runs short? The warning of 41:13 comes next; this verse ends on a table already laid.",
            "bn": "এ কারণেই ৪১:৯ আয়াতের প্রশ্নটা এত ভারী। নিজের প্রেক্ষাপটে প্রশ্নটা করা হয়েছিল তাদের, যারা তাঁর সমকক্ষ দাঁড় করাত। আয়াত তাদের অবস্থাই বর্ণনা করে। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। আজ পড়লে প্রশ্নটা বরং পাঠকের দিকেই ফেরে। যে দেশ কখনো দেখিনি, সেখানে জন্মানো রুটির জন্য আমি কার শোকর করি? আর রুটি কমে গেলে কার কাছে চাই? ৪১:১৩ আয়াতের সতর্কবাণী আসছে পরে। এ আয়াত শেষ হয় আগে থেকেই সাজানো এক দস্তরখানে।"
          }
        ]
      }
    ]
  },
  "41:11": {
    "sections": [
      {
        "h": {
          "en": "Turning to a Sky of Smoke",
          "bn": "ধোঁয়ার আকাশের দিকে"
        },
        "p": [
          {
            "en": "The passage began at 41:9 with a question to those who disbelieve in Him who created the earth in two days and set up rivals to Him, and 41:10 added its mountains, its blessing and its measured provisions. Our verse turns upward: thumma istawa ila as-sama'i wa hiya dukhan, then He turned to the heaven while it was smoke. He said to it and to the earth, come, willingly or unwillingly, and the two of them answered, we come willingly.",
            "bn": "অংশটি শুরু হয়েছিল ৪১:৯ আয়াতে এক প্রশ্ন দিয়ে: যিনি দুই দিনে পৃথিবী সৃষ্টি করেছেন, তোমরা কি তাঁকেই অস্বীকার করছ আর তাঁর সমকক্ষ দাঁড় করাচ্ছ? ৪১:১০ আয়াত তাতে যোগ করেছে পাহাড়, বরকত আর মাপা রিযিক। আমাদের আয়াত এবার উপরের দিকে ফেরে: সুম্মাস্তাওয়া ইলাস সামায়ি ওয়া হিয়া দুখান, তারপর তিনি আকাশের দিকে মনোনিবেশ করলেন, তখন তা ছিল ধোঁয়া। তিনি আকাশ ও পৃথিবীকে বললেন, এসো, ইচ্ছায় হোক বা অনিচ্ছায়। দুজনেই জবাব দিল, আমরা স্বেচ্ছায় এলাম।"
          },
          {
            "en": "The first word already carries a question. As-Sa'di glosses thumma plainly as after He created the earth. Al-Qurtubi reads it differently: thumma, he says, refers to moving the heaven from the state of smoke to the state of density. On his reading the particle marks a stage in the heaven's own making, and not only its place after the earth. Ibn Kathir ties the two together in another way, describing the smoke as vapour that rose from the water when the earth was created.",
            "bn": "প্রথম শব্দেই একটা প্রশ্ন লুকিয়ে আছে। সা'দী 'সুম্মা' শব্দের সোজা অর্থ করেন: পৃথিবী সৃষ্টির পর। কুরতুবী একে অন্যভাবে পড়েন। তাঁর মতে 'সুম্মা' বোঝায় আকাশকে ধোঁয়ার অবস্থা থেকে ঘন অবস্থায় নিয়ে যাওয়া। এ পাঠে শব্দটি আকাশের নিজের গড়ে ওঠার একটি ধাপ চিহ্নিত করে, শুধু পৃথিবীর পরে তার স্থান নয়। ইবন কাসীর দুটি কথাকে জোড়েন আরেক পথে। তিনি বলেন, ধোঁয়াটি ছিল সেই বাষ্প, যা পৃথিবী সৃষ্টির সময় পানি থেকে উঠেছিল।"
          },
          {
            "en": "Readers who know 79:27 to 79:30, where the heaven is built and the earth is spread after that, will ask which came first. That question, with the answer of Ibn 'Abbas (RA) that Ibn Kathir says al-Bukhari recorded, is set out in the article on 41:12 and is not retold here. This article stays with what 41:11 itself raises: the turning, the smoke, the command and the answer.",
            "bn": "যাঁরা ৭৯:২৭ থেকে ৭৯:৩০ আয়াত জানেন, সেখানে আকাশ নির্মাণের কথা আছে আর তার পরে পৃথিবী বিছানোর কথা। তাঁরা জানতে চাইবেন, কোনটি আগে। সেই প্রশ্ন আর তার জবাবে ইবন আব্বাস (রাঃ)-এর বক্তব্য, যা ইবন কাসীরের ভাষ্যমতে বুখারী সংকলন করেছেন, ৪১:১২ আয়াতের প্রবন্ধে বিস্তারিত আছে। এখানে তার পুনরাবৃত্তি হবে না। এ প্রবন্ধ থাকবে ৪১:১১ আয়াত নিজে যা তোলে তার সঙ্গে: মনোনিবেশ, ধোঁয়া, হুকুম আর জবাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Rose, Intended, Set Out",
          "bn": "উঠলেন, ইচ্ছা করলেন, মনোযোগ দিলেন"
        },
        "p": [
          {
            "en": "Istawa ila is glossed in several ways in the texts consulted here. At-Tabari says it means He rose to the heaven, irtafa'a, and refers the reader back to where he set out the scholars' views on the word earlier in his work. As-Sa'di and the Muyassar both gloss it as qasada, He directed Himself to it. Al-Baghawi says He set out, 'amada, to create the heaven, and al-Qurtubi joins the two: He set out to create it and intended to make it even and whole.",
            "bn": "ইসতাওয়া ইলা শব্দের ব্যাখ্যা এখানে দেখা তাফসীরগুলোতে একাধিক। তাবারী বলেন, এর অর্থ তিনি আকাশের দিকে উঠলেন, ইরতাফাআ। শব্দটি নিয়ে আলেমদের মতামত তিনি আগেই বিস্তারিত বলেছেন, পাঠককে সেখানেই ফিরিয়ে দেন। সা'দী ও মুয়াসসার দুজনেই এর অর্থ করেন 'কাসাদা', অর্থাৎ তিনি তার দিকে মনোনিবেশ করলেন। বাগাভী বলেন, তিনি আকাশ সৃষ্টির দিকে মন দিলেন, 'আমাদা'। কুরতুবী দুটো একসঙ্গে বলেন: তিনি আকাশ সৃষ্টির দিকে মন দিলেন এবং তাকে সুবিন্যস্ত ও পূর্ণ করার ইচ্ছা করলেন।"
          },
          {
            "en": "Al-Qurtubi then records a difference among the scholars about the word itself. On most views, he says, istiwa' here is an attribute of action, and he points to 2:29, then He turned to the heaven and made them seven heavens. He reports from Abu Salih, from Ibn 'Abbas (RA), that it means His command ascended to the heaven, and says al-Hasan held the same. Those who hold that it is an attribute of the essence, he adds, say that the istiwa' was in eternity, with His attributes.",
            "bn": "এরপর কুরতুবী শব্দটি নিয়েই আলেমদের মধ্যে একটি মতভেদ উল্লেখ করেন। তিনি বলেন, অধিকাংশ মতে এখানে ইসতিওয়া কর্মগত গুণ। প্রমাণ হিসেবে তিনি ২:২৯ আয়াত আনেন: তারপর তিনি আকাশের দিকে মনোনিবেশ করলেন এবং তাকে সাতটি আকাশে বিন্যস্ত করলেন। আবু সালিহের সূত্রে তিনি ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, এর মানে তাঁর হুকুম আকাশের দিকে উঠে গেল। তিনি জানান, হাসানেরও একই মত। আর যাঁরা একে সত্তাগত গুণ বলেন, তাঁদের মতে এই ইসতিওয়া অনাদিকালেই, তাঁর গুণাবলিসহ।"
          },
          {
            "en": "These are the commentators' positions; the article reports them without choosing. Under every gloss the verse keeps its order: the earth had been made and provided for, and then the heaven became the object of His creating. Al-Qurtubi's view of thumma, a move from smoke to density, fits it. The rest of the verse is about what that heaven was when it was addressed, and what it was asked to do.",
            "bn": "এগুলো তাফসীরকারদের নিজস্ব মত। প্রবন্ধ এর কোনোটিকে বেছে নেয় না, শুধু বর্ণনা করে। তবে যে ব্যাখ্যাই নিন, আয়াতের ক্রম একই থাকে: পৃথিবী তৈরি হয়েছে, তার রিযিকের ব্যবস্থা হয়েছে, তারপর আকাশ হলো তাঁর সৃষ্টিকর্মের লক্ষ্য। 'সুম্মা' নিয়ে কুরতুবীর ব্যাখ্যা, ধোঁয়া থেকে ঘনত্বের দিকে যাত্রা, এর সঙ্গে মিলে যায়। আয়াতের বাকি অংশ বলে, ডাক আসার সময় আকাশ কী অবস্থায় ছিল, আর তাকে কী করতে বলা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Vapour Off the Waters",
          "bn": "পানি থেকে ওঠা বাষ্প"
        },
        "p": [
          {
            "en": "Wa hiya dukhan: while it was smoke. The commentators consulted here explain the smoke from the water. Ibn Kathir calls it the vapour of the water that rose from it when the earth was created. Al-Baghawi says that smoke was the vapour of the water. As-Sa'di describes a smoke that had risen over the face of the water. The Muyassar simply says the heaven had been smoke before. Al-Qurtubi says the smoke came from the breathing of the water when it breathed out.",
            "bn": "ওয়া হিয়া দুখান: তখন তা ছিল ধোঁয়া। এখানে দেখা তাফসীরকারেরা ধোঁয়ার ব্যাখ্যা দেন পানি দিয়ে। ইবন কাসীর বলেন, এটি পানির বাষ্প, যা পৃথিবী সৃষ্টির সময় পানি থেকে উঠেছিল। বাগাভী বলেন, সেই ধোঁয়া ছিল পানির বাষ্প। সা'দীর বর্ণনায় ধোঁয়াটি পানির উপরিভাগ থেকে উঠে এসেছিল। মুয়াসসার শুধু বলে, আকাশ আগে থেকেই ধোঁয়া ছিল। কুরতুবী বলেন, ধোঁয়া এসেছিল পানির নিঃশ্বাস থেকে, যখন পানি শ্বাস ছেড়েছিল।"
          },
          {
            "en": "Al-Qurtubi does not repeat his evidence here. He says the account was given under Surat al-Baqarah, from Ibn Mas'ud (RA) and others. This article has not checked that earlier passage, so it reports only what he says on this verse. Their accounts agree on this much: the heaven, at the moment of the address, was not yet the built and adorned sky of 41:12, but something unformed that had risen from the waters.",
            "bn": "কুরতুবী এখানে নিজের দলিল আবার তুলে ধরেন না। তিনি বলেন, বর্ণনাটি সূরা বাকারায় ইবন মাসউদ (রাঃ) ও অন্যদের সূত্রে আগেই এসেছে। সেই আগের অংশ এ প্রবন্ধে যাচাই করা হয়নি, তাই এ আয়াতে তিনি যা বলেন শুধু সেটুকুই এখানে আছে। এটুকুতে তাঁদের বর্ণনা মিলে যায়। ডাক আসার মুহূর্তে আকাশ তখনো ৪১:১২ আয়াতের সেই নির্মিত, সজ্জিত আকাশ হয়ে ওঠেনি। তা ছিল পানি থেকে ওঠা আকারহীন কিছু।"
          },
          {
            "en": "None of the commentaries consulted here reads the word smoke as a statement about physics or the early universe. They speak of water and vapour, and of the stage at which Allah turned to the heaven and made it what it became. The article follows them, and it adds no scientific claim of its own, in either direction. The verse's own interest is plain: it shows the heaven at its most formless, and that is when it was spoken to and obeyed.",
            "bn": "এখানে দেখা কোনো তাফসীর 'ধোঁয়া' শব্দকে পদার্থবিদ্যা বা মহাবিশ্বের আদি অবস্থা নিয়ে কোনো বক্তব্য হিসেবে পড়েনি। তাঁরা কথা বলেন পানি আর বাষ্প নিয়ে, আর সেই ধাপ নিয়ে, যখন আল্লাহ আকাশের দিকে মনোনিবেশ করলেন এবং তাকে তার পরের রূপ দিলেন। প্রবন্ধও তাঁদের পথেই চলে। পক্ষে বা বিপক্ষে, বিজ্ঞান নিয়ে নিজের কোনো দাবি যোগ করে না। আয়াতের নিজের আগ্রহ স্পষ্ট। আকাশ যখন সবচেয়ে আকারহীন, তখনই তাকে ডাকা হয়েছে, আর তখনই সে মেনেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Bring Out What I Placed",
          "bn": "যা রেখেছি তা বের করে আনো"
        },
        "p": [
          {
            "en": "I'tiya: come, the two of you. At-Tabari takes it as a command to bring forth what had been created in them. Allah said to the heaven and the earth, in his paraphrase: as for you, heaven, bring up the sun, the moon and the stars I created in you; as for you, earth, bring out the trees, the fruits and the plants, and split open for the rivers. Their answer, we come, then means we have brought what You placed in us, answering Your command and not disobeying it.",
            "bn": "ই'তিয়া: তোমরা দুজন এসো। তাবারী একে পড়েন, তাদের ভেতরে যা সৃষ্টি করা হয়েছে তা বের করে আনার হুকুম হিসেবে। তাঁর ভাষায় আল্লাহ আকাশ ও পৃথিবীকে বললেন: হে আকাশ, তোমার মধ্যে আমি যে সূর্য, চাঁদ আর তারা সৃষ্টি করেছি, তা উদিত করো। হে পৃথিবী, তোমার মধ্যে যে গাছ, ফল আর উদ্ভিদ সৃষ্টি করেছি, তা বের করো, আর নদীর জন্য ফেটে যাও। তখন 'আমরা এলাম' জবাবের মানে দাঁড়ায়: তুমি আমাদের মধ্যে যা রেখেছ, তা নিয়ে এসেছি। তোমার হুকুমে সাড়া দিচ্ছি, অমান্য করছি না।"
          },
          {
            "en": "At-Tabari supports this with a report from Mujahid, from Ibn 'Abbas (RA): Allah said to the heavens, bring up My sun and My moon and My stars, and to the earth, split open your rivers and bring out your fruits. Ibn Kathir cites the same chain and notes that Ibn Jarir, at-Tabari, chose this reading. Al-Qurtubi's wording of it adds winds and clouds for the heaven. Through Tawus, at-Tabari reports from Ibn 'Abbas (RA) that i'tiya means give, and atayna, we have given.",
            "bn": "তাবারী এর সমর্থনে মুজাহিদের সূত্রে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন: আল্লাহ আকাশমণ্ডলীকে বললেন, আমার সূর্য, আমার চাঁদ আর আমার তারাগুলো উদিত করো। আর পৃথিবীকে বললেন, তোমার নদীগুলো চিরে বের করো, তোমার ফল বের করো। ইবন কাসীর একই সূত্র উদ্ধৃত করে জানান, ইবন জারীর, অর্থাৎ তাবারী, এই ব্যাখ্যাই গ্রহণ করেছেন। কুরতুবীর উদ্ধৃতিতে আকাশের বেলায় বাতাস আর মেঘও যুক্ত হয়েছে। তাউসের সূত্রে তাবারী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, 'ই'তিয়া' মানে দাও, আর 'আতাইনা' মানে আমরা দিলাম।"
          },
          {
            "en": "That gloss matches a reading al-Qurtubi records: Ibn 'Abbas, Mujahid, Sa'id ibn Jubayr and 'Ikrimah read the verb with a long vowel, atiya, give, so that the sense is give obedience from yourselves, and they said, we have given it. Al-Baghawi reads the common wording as a figure of speech: come to what I command you means do it, as one says, come to what is best. The Muyassar and as-Sa'di gloss it as submit to My command.",
            "bn": "এই ব্যাখ্যার সঙ্গে মেলে কুরতুবীর উল্লেখ করা এক কিরাআত। ইবন আব্বাস, মুজাহিদ, সাঈদ ইবন জুবাইর ও ইকরিমা ক্রিয়াটি দীর্ঘ স্বরে পড়েছেন, 'আতিয়া', অর্থাৎ দাও। তখন মানে দাঁড়ায়: নিজেদের পক্ষ থেকে আনুগত্য দাও। আর তারা বলল, আমরা দিলাম। প্রচলিত পাঠকে বাগাভী পড়েন একটি বাকরীতি হিসেবে। আমি যা হুকুম করি তার দিকে এসো, মানে তা করো, যেমন লোকে বলে, যা সবচেয়ে ভালো তার দিকে এসো। মুয়াসসার ও সা'দী এর অর্থ করেন: আমার হুকুমের কাছে নত হও।"
          }
        ]
      },
      {
        "h": {
          "en": "Gladly, or Under Compulsion",
          "bn": "খুশিমনে, নয়তো বাধ্য হয়ে"
        },
        "p": [
          {
            "en": "Taw'an aw karhan: willingly or unwillingly. Ibn Kathir paraphrases it as respond to My command and yield to My action, whether obedient or compelled. The Muyassar has submit to My command, choosing or forced. As-Sa'di draws out what the pair implies: the command will be carried out in any case, so the only choice left is the manner of coming. Al-Baghawi, in a passage he gives from Ibn 'Abbas (RA), has the plainest form: do what I command you willingly, or else I will drive you to it until you do it unwillingly.",
            "bn": "তাওআন আও কারহান: ইচ্ছায় অথবা অনিচ্ছায়। ইবন কাসীর এর ব্যাখ্যা করেন: আমার হুকুমে সাড়া দাও, আমার কাজের কাছে নিজেদের ছেড়ে দাও, অনুগত হয়ে হোক বা বাধ্য হয়ে। মুয়াসসারের ভাষায়: আমার হুকুমের কাছে নত হও, স্বেচ্ছায় হোক বা জোরে। সা'দী জোড়াটির ভেতরের কথা খুলে বলেন। হুকুম কার্যকর হবেই, বাকি থাকে শুধু আসার ধরন বেছে নেওয়া। বাগাভী ইবন আব্বাস (রাঃ) থেকে যে অংশ আনেন, তাতে কথাটা সবচেয়ে সোজা: আমি যা হুকুম করি, খুশিমনে করো। নইলে তোমাদের তাতে বাধ্য করব, যতক্ষণ না অনিচ্ছায় করো।"
          },
          {
            "en": "Ibn Kathir adds a saying of al-Hasan al-Basri, which he says Ibn Abi Hatim narrated: had the two refused His command, He would have punished them with a punishment whose pain they would feel. Then comes the answer, read by the commentators as complete surrender. The Muyassar and as-Sa'di use almost the same words for it: we have no will that opposes Your will. At-Tabari has them say: we came answering Your command, we do not disobey it.",
            "bn": "ইবন কাসীর এখানে হাসান বসরীর একটি উক্তি যোগ করেন, যা তাঁর ভাষ্যমতে ইবন আবী হাতিম বর্ণনা করেছেন: দুজনে যদি তাঁর হুকুম মানতে অস্বীকার করত, তিনি তাদের এমন শাস্তি দিতেন যার ব্যথা তারা টের পেত। তারপর আসে জবাব, আর তাফসীরকারেরা একে পড়েন পূর্ণ আত্মসমর্পণ হিসেবে। মুয়াসসার আর সা'দী প্রায় একই কথা বলেন: আপনার ইচ্ছার বিরোধী কোনো ইচ্ছা আমাদের নেই। তাবারীর ভাষায় তারা বলে: আমরা আপনার হুকুমে সাড়া দিয়ে এসেছি, তা অমান্য করি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Real Words, or Their State?",
          "bn": "সত্যিকারের কথা, নাকি অবস্থার ভাষা?"
        },
        "p": [
          {
            "en": "Did the heaven and the earth really speak? Al-Qurtubi sets out the question. It is said, he reports, that the command was a command of subjection, as if to say be, and they were, in the manner of 16:40; on that view it was said before the two were created. On the first view, bring out what I placed in you, it was said after their creation, and he calls that the view of the majority. He then gives, from al-Mawardi, two ways of reading Allah's address: a speech He spoke, or a power He showed them that took the place of speech.",
            "bn": "আকাশ আর পৃথিবী কি সত্যিই কথা বলেছিল? কুরতুবী প্রশ্নটি তুলে ধরেন। এক মতে হুকুমটি ছিল বশীভূত করার হুকুম, যেন বলা হলো 'হও', আর তারা হয়ে গেল, ১৬:৪০ আয়াতের ধরনে। এ মতে কথাটি বলা হয়েছিল দুটোর সৃষ্টির আগে। আর প্রথম মতে, অর্থাৎ 'তোমাদের মধ্যে যা রেখেছি তা বের করো', কথাটি বলা হয়েছিল সৃষ্টির পরে। কুরতুবী একে অধিকাংশ আলেমের মত বলেন। এরপর তিনি মাওয়ার্দী থেকে আল্লাহর সম্বোধনের দুটি দিক আনেন: হয় তা ছিল তাঁর উচ্চারিত কথা, নয়তো তাঁর এমন এক কুদরত যা তাদের সামনে প্রকাশ পেয়ে কথার কাজ করেছে।"
          },
          {
            "en": "On their reply he again gives two views. In the first, their obedience showed itself as they yielded and answered, and that showing stood in place of speech, as in a rajaz line: the pool filled up and said, enough for me. In the second, which he gives as the view of most scholars, Allah created speech in them and they spoke as He willed. He adds from Abu Nasr as-Saksaki that the spot of the Ka'bah spoke from the earth, and what lies opposite it from the heaven, and that there Allah placed His sanctuary.",
            "bn": "তাদের জবাব নিয়েও তিনি দুটি মত আনেন। প্রথম মতে, তারা যখন নত হলো আর সাড়া দিল, তাদের আনুগত্য প্রকাশ পেল, আর সেই প্রকাশই কথার জায়গা নিল। যেমন এক রাজায কবিতায় আছে: হাউজ ভরে গেল, আর বলল, আমার যথেষ্ট হয়েছে। দ্বিতীয় মত, যাকে তিনি অধিকাংশ আলেমের মত বলেন: আল্লাহ তাদের মধ্যে বাকশক্তি সৃষ্টি করেছিলেন, আর তারা তাঁর ইচ্ছামতো কথা বলেছিল। আবু নাসর সাকসাকী থেকে তিনি যোগ করেন, পৃথিবী থেকে কথা বলেছিল কাবার জায়গা, আর আকাশ থেকে তার ঠিক সোজাসুজি অংশ। সেখানেই আল্লাহ তাঁর হারাম স্থাপন করেছেন।"
          },
          {
            "en": "Ma'arif al-Qur'an reports the same division. Some exegetes, it says, take the exchange as a metaphor for the readiness of heaven and earth to obey every order; Ibn 'Atiyyah and other scholars say it is real, not metaphor, and that the author of al-Bahr al-Muhit judged this the best explanation. Ibn Kathir mentions, under it is said, that the speaking part of the earth was the place of the Ka'bah; Ma'arif names the part of the sky above it as al-Bayt al-Ma'mur. Both sides are kept here; the article takes neither.",
            "bn": "মাআরিফুল কুরআনও একই বিভাজন তুলে ধরে। কিছু তাফসীরকারের মতে, এই কথোপকথন রূপক, প্রতিটি হুকুম মানতে আকাশ ও পৃথিবীর প্রস্তুতির ছবি। ইবন আতিয়্যাহ ও অন্য আলেমেরা বলেন, এটি রূপক নয়, বাস্তব। আর আল-বাহরুল মুহীতের লেখক এ ব্যাখ্যাকেই সবচেয়ে উপযুক্ত বলেছেন। ইবন কাসীর 'বলা হয়' কথাটি দিয়ে উল্লেখ করেন যে, পৃথিবীর যে অংশ কথা বলেছিল তা কাবার জায়গা। আর কাবার ঠিক উপরে আকাশের যে অংশ, মাআরিফ তাকে বাইতুল মা'মূর বলে চিহ্নিত করে। দুটো মতই এখানে রাখা হলো, প্রবন্ধ কোনোটির পক্ষ নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Speakers, a Plural Answer",
          "bn": "বক্তা দুজন, জবাব বহুবচনে"
        },
        "p": [
          {
            "en": "Qalata atayna ta'i'in: the verb they said is dual and feminine, since heaven and earth are both feminine in Arabic, yet the closing word is masculine plural, ta'i'in, and not ta'i'atayn. At-Tabari records three explanations. The pronoun in atayna is the same as men use when they speak of themselves, so the adjective follows it. Some grammarians said the word refers to the heavens and the earth and all who are in them. Others said that once the two spoke, they resembled the sons of Adam.",
            "bn": "কালাতা আতাইনা তায়িঈন। 'কালাতা' ক্রিয়াটি দ্বিবচন ও স্ত্রীলিঙ্গ, কারণ আরবিতে আকাশ ও পৃথিবী দুটোই স্ত্রীলিঙ্গ। অথচ শেষ শব্দ 'তায়িঈন' পুংলিঙ্গ বহুবচন, 'তায়িআতাইন' নয়। তাবারী তিনটি ব্যাখ্যা উল্লেখ করেন। প্রথমত, 'আতাইনা'-র সর্বনাম সেটাই, যা পুরুষেরা নিজেদের কথা বলতে ব্যবহার করে, তাই বিশেষণও তার অনুসরণ করেছে। কিছু ব্যাকরণবিদ বলেছেন, শব্দটি আকাশমণ্ডলী, পৃথিবী এবং এদের মধ্যে যারা আছে সবাইকে বোঝায়। অন্যেরা বলেছেন, দুজনে যখন কথা বলল, তখন তারা আদম সন্তানদের মতো হয়ে গেল।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi keep both of the later explanations. Al-Qurtubi notes that the word follows neither the dual form nor a feminine plural, and compares 12:4, where Yusuf (AS) sees the stars, the sun and the moon sajidin, prostrating, in the form used for beings who reason. Ibn Kathir reports from at-Tabari, citing some scholars of Arabic, a fuller sense: we answer You, obedient with all that is in us, all that You will create in us of angels, jinn and humans, obedient to You.",
            "bn": "বাগাভী ও কুরতুবী শেষের দুটো ব্যাখ্যাই রাখেন। কুরতুবী দেখান, শব্দটি দ্বিবচনের রূপও নেয়নি, স্ত্রীলিঙ্গ বহুবচনের রূপও নয়। তুলনা হিসেবে তিনি ১২:৪ আয়াত আনেন, যেখানে ইউসুফ (আঃ) তারা, সূর্য ও চাঁদকে দেখেন 'সাজিদীন', সিজদারত। শব্দটির রূপ সেখানেও বুদ্ধিমান সত্তার জন্য ব্যবহৃত রূপ। ইবন কাসীর তাবারীর সূত্রে কিছু আরবি ভাষাবিদের বরাতে আরও বিস্তৃত অর্থ আনেন: আমরা আপনার ডাকে সাড়া দিচ্ছি, আমাদের ভেতরে যা আছে সবকিছু নিয়ে অনুগত হয়ে। আমাদের মধ্যে আপনি যত ফেরেশতা, জিন ও মানুষ সৃষ্টি করবেন, সবাই আপনার অনুগত।"
          }
        ]
      },
      {
        "h": {
          "en": "Our Own Willing Answer",
          "bn": "আমাদের নিজের স্বেচ্ছা-জবাব"
        },
        "p": [
          {
            "en": "No tafsir consulted here attaches a sound hadith to this verse. The report from Ibn 'Abbas (RA) on the order of creation, which Ibn Kathir says al-Bukhari recorded, is a Companion's explanation of the whole passage rather than a saying of the Prophet ﷺ, and it is treated under 41:12. The same pair of words returns in 3:83: to Him submits whoever is in the heavens and the earth, willingly and unwillingly. The Muyassar explains it there: the believers willingly, and others against their will in hardship, when it no longer helps them.",
            "bn": "এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। সৃষ্টির ক্রম নিয়ে ইবন আব্বাস (রাঃ)-এর যে বক্তব্য, যা ইবন কাসীরের ভাষ্যমতে বুখারী সংকলন করেছেন, তা পুরো অংশ নিয়ে একজন সাহাবীর ব্যাখ্যা, নবী ﷺ-এর বাণী নয়। ৪১:১২ আয়াতের প্রবন্ধে তা আলোচিত হয়েছে। একই শব্দজোড়া ফিরে আসে ৩:৮৩ আয়াতে: আকাশমণ্ডলী ও পৃথিবীতে যে আছে, সবাই তাঁর কাছে আত্মসমর্পণ করেছে, ইচ্ছায় ও অনিচ্ছায়। মুয়াসসার সেখানে ব্যাখ্যা দেয়: মুমিনেরা স্বেচ্ছায়, আর অন্যেরা বিপদের সময় নিজের অনিচ্ছায়, যখন তাতে আর কোনো লাভ হয় না।"
          },
          {
            "en": "That is where the verse turns to the reader. Heaven and earth were offered two ways of coming and chose the better, with no will set against their Lord's. A human being has a will, and the same two ways remain open. What He wills of His creation comes to pass in any case, as as-Sa'di said of this command. What is left to us is the manner in which we come to what He commands: gladly, in the prayer and the duty, or late and resentful. Heaven and earth said, we come willingly. That answer is still available.",
            "bn": "এখানেই আয়াত পাঠকের দিকে ফেরে। আকাশ আর পৃথিবীর সামনে আসার দুটো পথ ছিল, তারা ভালোটাই বেছে নিল। রবের ইচ্ছার বিরুদ্ধে তাদের কোনো ইচ্ছা ছিল না। মানুষের ইচ্ছা আছে, আর তার সামনেও ওই দুই পথ খোলা। সৃষ্টির ব্যাপারে তিনি যা চান, তা ঘটবেই, এ হুকুম নিয়ে সা'দী যেমন বলেছেন। আমাদের হাতে থাকে শুধু তাঁর হুকুমের কাছে আসার ধরন: নামায আর দায়িত্বে খুশিমনে, নাকি দেরিতে আর বিরক্ত মনে। আকাশ আর পৃথিবী বলেছিল, আমরা স্বেচ্ছায় এলাম। সেই জবাব আজও দেওয়া যায়।"
          }
        ]
      }
    ]
  },
  "41:12": {
    "sections": [
      {
        "h": {
          "en": "From Smoke to Seven Heavens",
          "bn": "ধোঁয়া থেকে সাত আসমান"
        },
        "p": [
          {
            "en": "The passage opens at 41:9 with a question to those who disbelieve in the One who created the earth in two days and set up rivals to Him. Verse 41:10 adds the mountains, the blessing and the measured provisions of the earth. In 41:11 He turns to the heaven while it was smoke and calls heaven and earth to come, willingly or unwillingly, and they answer that they come willingly. Our verse finishes that account: fa-qadahunna sab'a samawatin fi yawmayn, so He completed them as seven heavens in two days.",
            "bn": "অংশটির শুরু ৪১:৯ আয়াতে, একটি প্রশ্ন দিয়ে। যিনি দুই দিনে যমীন সৃষ্টি করেছেন, তোমরা কি তাঁকেই অস্বীকার কর, আর তাঁর সমকক্ষ দাঁড় করাও? ৪১:১০ আয়াত যোগ করে পাহাড়, বরকত আর যমীনের মাপা রিযিকের কথা। ৪১:১১ আয়াতে তিনি আসমানের দিকে মনোনিবেশ করেন, তখন তা ছিল ধোঁয়া। তিনি আসমান ও যমীনকে ডাকেন: এসো, ইচ্ছায় হোক বা অনিচ্ছায়। দুটোই জবাব দেয়, আমরা স্বেচ্ছায় এলাম। আমাদের আয়াত সেই বর্ণনা শেষ করে: ফাকাদাহুন্না সাব'আ সামাওয়াতিন ফী ইয়াওমাইন, অতঃপর তিনি দুই দিনে সেগুলোকে সাতটি আসমানরূপে সম্পূর্ণ করলেন।"
          },
          {
            "en": "The verb qada carries the weight here. Al-Qurtubi glosses it as He completed them and finished them, and adds a second reading, it is said: He made them firm and well wrought. For that sense he cites a line of the poet Abu Dhu'ayb al-Hudhali about two coats of mail that Dawud (AS) had qada, finished with skill. Al-Baghawi has He completed them and finished their creation. At-Tabari says He finished creating them as seven heavens, and the Muyassar speaks of the creation and proportioning of the seven heavens.",
            "bn": "এখানে আসল কথাটা কাদা ক্রিয়ার মধ্যে। কুরতুবী এর অর্থ করেন: তিনি সেগুলো পূর্ণ করলেন, কাজ শেষ করলেন। 'বলা হয়' কথাটি দিয়ে তিনি দ্বিতীয় একটি অর্থও আনেন: তিনি সেগুলোকে মজবুত ও নিখুঁত করে গড়লেন। এই অর্থের সমর্থনে তিনি কবি আবু যুয়াইব আল-হুযালীর একটি পঙক্তি উদ্ধৃত করেন। পঙক্তিটি দুটি বর্ম নিয়ে, যেগুলো দাউদ (আঃ) দক্ষ হাতে বানিয়ে শেষ করেছিলেন। সে কাজ বোঝাতে কবি কাদা শব্দটিই ব্যবহার করেছেন। বাগাভী বলেন, তিনি সেগুলো পূর্ণ করলেন এবং সৃষ্টির কাজ শেষ করলেন। তাবারীর ভাষায়, তিনি সাতটি আসমানরূপে সেগুলোর সৃষ্টি সমাপ্ত করলেন। মুয়াসসার বলে, সাতটি আসমানের সৃষ্টি ও বিন্যাসের কাজ তিনি সম্পন্ন করলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Reckoning Two, Four and Two",
          "bn": "দুই, চার আর দুইয়ের হিসাব"
        },
        "p": [
          {
            "en": "Read quickly, 41:9, 41:10 and this verse seem to add up to eight days: two for the earth, four for its provisions, two for the heavens. The commentators consulted here do not count it that way. Ibn Kathir puts the earth on Sunday and Monday, and the mountains, blessing and provisions on Tuesday and Wednesday, which, he says, together with the two previous days add up to four. The heavens then take two more days, Thursday and Friday. The four of 41:10, on this reckoning, include the two of 41:9.",
            "bn": "তাড়াতাড়ি পড়লে ৪১:৯, ৪১:১০ আর এই আয়াত মিলিয়ে মনে হতে পারে আটটি দিন: যমীনের জন্য দুই, তার রিযিকের জন্য চার, আসমানের জন্য আরও দুই। কিন্তু যেসব তাফসীর আমরা দেখেছি, সেগুলো এভাবে গোনে না। ইবন কাসীর যমীন সৃষ্টিকে রাখেন রবি ও সোমবারে, আর পাহাড়, বরকত ও রিযিককে মঙ্গল ও বুধবারে। তাঁর কথায়, আগের দুই দিন মিলিয়ে এ হয় চারটি দিন। তারপর আসমানের জন্য আরও দুই দিন, বৃহস্পতি ও শুক্রবার। এই হিসাবে ৪১:১০ আয়াতের চার দিনের ভেতরেই ৪১:৯ আয়াতের দুই দিন ধরা আছে।"
          },
          {
            "en": "Al-Qurtubi says the same in his own words: two days besides the four days in which He created the earth, so that the creation of the heavens and the earth fell within six days, as Allah says in 7:54. He then reports from 'Abdullah ibn Salam (RA): the earth in two days, its provisions in two, the heavens in two, beginning on Sunday and ending on Friday. Al-Qurtubi adds that the people of tafsir hold this view. As-Sa'di and the Muyassar also state that the whole was completed in six days.",
            "bn": "কুরতুবী একই কথা নিজের ভাষায় বলেন: যে চারটি দিনে যমীন সৃষ্টি হয়েছে, সেগুলো ছাড়া আরও দুই দিন। ফলে আসমান ও যমীনের সৃষ্টি হয়েছে ছয়টি দিনে, যেমন আল্লাহ ৭:৫৪ আয়াতে বলেছেন। এরপর তিনি আবদুল্লাহ ইবন সালাম (রাঃ) থেকে বর্ণনা আনেন: যমীন দুই দিনে, তার রিযিক দুই দিনে, আসমান দুই দিনে। শুরু রবিবারে, শেষ শুক্রবারে। কুরতুবী যোগ করেন, তাফসীরবিদদের অবস্থান এটাই। সা'দী আর মুয়াসসারও বলেন, পুরো সৃষ্টি সম্পন্ন হয়েছে ছয়টি দিনে।"
          },
          {
            "en": "At-Tabari gives the heavens Thursday and Friday, and cites as-Suddi for the stages: the smoke rose from the water when it breathed out, He made it a single heaven, then split it and made it seven heavens in two days. Friday, as-Suddi adds, is called al-Jumu'ah because in it He gathered the creation of the heavens and the earth. Al-Qurtubi reports from Mujahid that each of the six days is like a thousand years of your reckoning. The verse itself names only the numbers; the weekdays are the commentators' reckoning.",
            "bn": "তাবারী আসমানের জন্য বৃহস্পতি ও শুক্রবারের কথা বলেন, আর ধাপগুলোর জন্য সুদ্দীর বর্ণনা আনেন। পানি যখন নিঃশ্বাস ছাড়ল, তা থেকে ধোঁয়া উঠল। তিনি সেটাকে একটি আসমান বানালেন, তারপর তা চিরে দুই দিনে সাতটি আসমান করলেন। সুদ্দী আরও বলেন, শুক্রবারকে জুমু'আ বলা হয় কারণ সেদিন তিনি আসমান ও যমীনের সৃষ্টি একত্র করেছেন। কুরতুবী মুজাহিদ থেকে বর্ণনা করেন, ছয়টি দিনের প্রতিটি দিন তোমাদের গণনার হাজার বছরের মতো। আয়াত নিজে শুধু সংখ্যাগুলো বলে। সপ্তাহের দিনের নাম তাফসীরকারদের হিসাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Able in a Moment, Yet Measured",
          "bn": "এক পলকে পারেন, তবু মেপে"
        },
        "p": [
          {
            "en": "Why days at all? The Muyassar answers briefly: the heavens and the earth were completed in six days for a wisdom that Allah knows, though He is able to create them in a single moment. As-Sa'di says more. Allah's power and will could create the whole in a single moment, he writes, but alongside His power He is Wise and Gentle, rafiq, and from His wisdom and gentleness He made their creation in this measured period. Neither commentator claims to know the full content of that wisdom.",
            "bn": "দিনের হিসাব কেন? মুয়াসসার সংক্ষেপে উত্তর দেয়: আসমান ও যমীন ছয়টি দিনে সম্পূর্ণ হয়েছে এমন এক হিকমতে, যা আল্লাহই জানেন, অথচ এক মুহূর্তেই সব সৃষ্টি করার ক্ষমতা তাঁর আছে। সা'দী আরেকটু খুলে বলেন। আল্লাহর কুদরত ও ইচ্ছা এক মুহূর্তে সবকিছু সৃষ্টি করতে সক্ষম। কিন্তু তিনি সর্বশক্তিমান হওয়ার পাশাপাশি হাকীম, প্রজ্ঞাময়, আর রাফীক, কোমল। তাঁর হিকমত ও কোমলতা থেকেই তিনি এই মাপা সময় ধরে সৃষ্টি করেছেন। হিকমতটা পুরোপুরি কী, তা জানার দাবি দুজনের কেউই করেন না।"
          },
          {
            "en": "That restraint is worth keeping. The verse does not ask the reader to time the stars or to map its days onto anything else. It asks the reader to notice that He who could have spoken everything into being at once chose order, stages and completion. The word qada already says it: the work was brought to its end and made firm. A believer who learns this about the heavens may learn patience with the stages of smaller things, where Allah also measures and does not hurry.",
            "bn": "এই সংযমটুকু ধরে রাখার মতো। আয়াতটি পাঠককে তারার সময় মাপতে বলে না, এর দিনগুলোকে অন্য কোনো কিছুর সঙ্গে মিলিয়ে দেখতেও বলে না। আয়াত শুধু দেখাতে চায়: যিনি চাইলে এক কথায় সবকিছু অস্তিত্বে আনতে পারতেন, তিনি বেছে নিয়েছেন শৃঙ্খলা, ধাপ আর পূর্ণতা। কাদা শব্দটাই তা বলে দেয়: কাজটি শেষ পর্যন্ত নেওয়া হয়েছে, মজবুত করে গড়া হয়েছে। আসমানের ব্যাপারে এ শিক্ষা যে মুমিন পায়, সে ছোটখাটো বিষয়ের ধাপগুলোতেও ধৈর্য ধরতে শিখতে পারে। সেখানেও আল্লাহ মেপে চলেন, তাড়াহুড়ো করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Narrations With Their Caveats",
          "bn": "আপত্তিসহ বর্ণনাগুলো"
        },
        "p": [
          {
            "en": "Ibn Kathir quotes from at-Tabari a report, through 'Ikrimah from Ibn 'Abbas (RA), in which Jews asked the Prophet ﷺ about the creation of the heavens and the earth and received a day-by-day account in which 41:9 and 41:10 are recited. Ibn Kathir does not rest on it. His verdict, in his own words, is that this hadith has something strange in it. The article therefore does not build anything on its details, and repeats none of them as settled.",
            "bn": "ইবন কাসীর তাবারী থেকে একটি বর্ণনা উদ্ধৃত করেন, যা ইকরিমা হয়ে ইবন আব্বাস (রাঃ) থেকে এসেছে। তাতে আছে, কিছু ইহুদি নবী ﷺ-কে আসমান ও যমীনের সৃষ্টি সম্পর্কে জিজ্ঞেস করে, আর তিনি দিনে দিনে কী সৃষ্টি হয়েছে তার বিবরণ দেন। সেই বিবরণের মাঝে ৪১:৯ ও ৪১:১০ আয়াত তিলাওয়াত করা হয়। ইবন কাসীর এর উপর ভর করেন না। তাঁর নিজের রায়, এ হাদিসে অস্বাভাবিকতা আছে। তাই এই লেখা এর খুঁটিনাটির উপর কিছু দাঁড় করায় না, কোনোটাকেই প্রতিষ্ঠিত কথা হিসেবে আনে না।"
          },
          {
            "en": "Both Ibn Kathir and al-Qurtubi also mention the narration of Abu Hurayrah (RA) in Sahih Muslim (2789), which begins with the soil on Saturday and ends with Adam (AS) on Friday afternoon. Ibn Kathir calls it one of the unusual reports of the Sahih and says al-Bukhari, in his al-Tarikh, judged it defective: some narrate it from Abu Hurayrah from Ka'b al-Ahbar, which al-Bukhari called more correct. Al-Qurtubi sets it apart from the tafsir scholars' view. No tafsir consulted here attaches a narration to this verse that settles the count beyond dispute.",
            "bn": "ইবন কাসীর ও কুরতুবী দুজনেই সহীহ মুসলিমে (২৭৮৯) থাকা আবু হুরায়রা (রাঃ)-এর বর্ণনার কথাও বলেন। সেখানে শুরু শনিবারে মাটি সৃষ্টি দিয়ে, আর শেষ শুক্রবার বিকেলে আদম (আঃ)-এর সৃষ্টি দিয়ে। ইবন কাসীর একে সহীহ গ্রন্থের অস্বাভাবিক বর্ণনাগুলোর একটি বলেন। তিনি জানান, বুখারী তাঁর আত-তারীখ গ্রন্থে এতে ত্রুটি চিহ্নিত করেছেন: কেউ কেউ এটি আবু হুরায়রা থেকে কা'ব আল-আহবারের সূত্রে বর্ণনা করেন, আর বুখারীর মতে সেটাই বেশি সঠিক। কুরতুবী একে তাফসীরবিদদের মত থেকে আলাদা করে রাখেন। দেখা তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে এমন কোনো বর্ণনা যুক্ত করেনি, যা দিনের হিসাবকে বিতর্কের ঊর্ধ্বে নিয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Heaven Given Its Affair",
          "bn": "প্রতিটি আসমানকে তার কাজ"
        },
        "p": [
          {
            "en": "Wa awha fi kulli sama'in amraha: and He inspired in each heaven its command. The commentators give several glosses, and the texts consulted here leave them side by side. The first reads amr as command. At-Tabari reports from Mujahid that it means what Allah commanded and willed. Al-Baghawi reports from Muqatil that He made known to each heaven what He willed of command and prohibition. As-Sa'di explains it as the command and management fitting each heaven, required by the wisdom of the Wisest of judges.",
            "bn": "ওয়া আওহা ফী কুল্লি সামাইন আমরাহা: আর প্রত্যেক আসমানে তিনি তার হুকুম ওহির মাধ্যমে জানিয়ে দিলেন। তাফসীরকারেরা এর কয়েকটি ব্যাখ্যা দেন, আর আমাদের দেখা তাফসীরগুলো সেগুলোকে পাশাপাশিই রেখে দেয়। প্রথম ব্যাখ্যায় আমর মানে আদেশ। তাবারী মুজাহিদ থেকে বর্ণনা করেন: আল্লাহ যা আদেশ করেছেন আর যা চেয়েছেন। বাগাভী মুকাতিল থেকে আনেন: প্রত্যেক আসমানকে তিনি তাঁর ইচ্ছামতো আদেশ ও নিষেধ জানিয়ে দিলেন। সা'দীর ব্যাখ্যায় এ হলো প্রত্যেক আসমানের উপযোগী হুকুম ও পরিচালনা, শ্রেষ্ঠ বিচারকের হিকমত যা দাবি করে।"
          },
          {
            "en": "A second gloss reads it as what He placed in each heaven. As-Suddi, in at-Tabari, says He created in each heaven its creatures from among the angels, and what is in it of seas and mountains of hail, and what is not known. Al-Baghawi gives the same from 'Ata' from Ibn 'Abbas (RA). Qatadah says He created in it its sun, moon and stars and what sets it right. Ibn Kathir says He arranged in each heaven what it needs of angels and of things known only to Him. At-Tabari's own summary: He placed in each heaven what He willed to create.",
            "bn": "দ্বিতীয় ব্যাখ্যায় এর মানে, প্রত্যেক আসমানে তিনি যা রেখেছেন। তাবারীর উদ্ধৃতিতে সুদ্দী বলেন, প্রত্যেক আসমানে তিনি তার বাসিন্দা ফেরেশতাদের সৃষ্টি করেছেন, আর সেখানকার সাগর, শিলার পাহাড় এবং যা জানা নেই তা-ও। বাগাভী একই কথা আনেন আতা হয়ে ইবন আব্বাস (রাঃ) থেকে। কাতাদা বলেন, তিনি সেখানে তার সূর্য, চাঁদ, তারা আর তার কল্যাণের ব্যবস্থা সৃষ্টি করেছেন। ইবন কাসীরের ভাষায়, প্রত্যেক আসমানের যা প্রয়োজন, ফেরেশতা থেকে শুরু করে এমন সব জিনিস যা কেবল তিনিই জানেন, তা তিনি সেখানে সাজিয়ে দিয়েছেন। তাবারীর নিজের সারকথা: প্রত্যেক আসমানে তিনি যা সৃষ্টি করতে চেয়েছেন, তা রেখে দিয়েছেন।"
          },
          {
            "en": "Al-Qurtubi adds a note on the verb. Inspiration, he says, can be a command, citing 99:5, where your Lord inspired the earth, and 5:111, when I inspired the disciples, meaning I commanded them; here it is a command of bringing into being, amr takwin. He also reports from Ibn 'Abbas (RA) that in each heaven Allah has a house to which the angels go in pilgrimage and around which they circle, aligned with the Ka'bah, and that the house in the nearest heaven is al-Bayt al-Ma'mur. These are reported readings; the article does not choose between them.",
            "bn": "কুরতুবী ক্রিয়াটি নিয়ে একটি টীকা যোগ করেন। তাঁর মতে ওহি কখনো আদেশ অর্থেও আসে। প্রমাণ হিসেবে তিনি ৯৯:৫ আয়াত আনেন, যেখানে তোমার রব যমীনকে ওহি করেছেন, আর ৫:১১১ আয়াত, যখন আমি হাওয়ারীদের ওহি করেছিলাম, মানে আদেশ দিয়েছিলাম। এখানে তা সৃষ্টির আদেশ, আমর তাকবীন। তিনি ইবন আব্বাস (রাঃ) থেকে আরও বর্ণনা করেন, প্রত্যেক আসমানে আল্লাহর একটি ঘর আছে। ফেরেশতারা সেখানে হজ করে, তার চারপাশে তাওয়াফ করে, আর তা কা'বার ঠিক বরাবর। নিকটতম আসমানের ঘরটিই বাইতুল মা'মূর। এগুলো বর্ণিত ব্যাখ্যা, এই লেখা এর কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Lamps That Also Stand Guard",
          "bn": "যে প্রদীপ পাহারাও দেয়"
        },
        "p": [
          {
            "en": "Wa zayyanna as-sama'a ad-dunya bi-masabih: and We adorned the nearest heaven with lamps. At-Tabari says the lamps are the stars, set there as adornment for you, people. Ibn Kathir describes them as bright stars shining down on the people of the earth. As-Sa'di gives them several roles: light is sought by them, the way is found by them, and they are an outward beauty for the sky. Al-Qurtubi records a difference without settling it: it is said that every heaven has shining stars, and it is said that the stars belong to the nearest heaven alone.",
            "bn": "ওয়া যাইয়্যান্নাস সামাআদ দুনইয়া বিমাসাবীহ: আর আমি নিকটতম আসমানকে প্রদীপমালায় সাজিয়েছি। তাবারী বলেন, প্রদীপ মানে তারকা, হে মানুষ, তোমাদের জন্য সেগুলো সাজসজ্জা হিসেবে রাখা হয়েছে। ইবন কাসীরের বর্ণনায় সেগুলো উজ্জ্বল তারা, যা যমীনের মানুষের উপর আলো ছড়ায়। সা'দী সেগুলোর কয়েকটি কাজের কথা বলেন: সেগুলো থেকে আলো নেওয়া হয়, সেগুলো দেখে পথ চেনা হয়, আর বাইরের দিক থেকে সেগুলো আকাশের সৌন্দর্য। কুরতুবী একটি মতভেদ উল্লেখ করেন, মীমাংসা না করেই। কেউ বলেন, প্রত্যেক আসমানেই আলো দেওয়া তারা আছে। কেউ বলেন, তারা শুধু নিকটতম আসমানেরই।"
          },
          {
            "en": "Then wa hifzan, and as protection. The texts consulted here agree on what the protection is against. Ibn Kathir says a guard against the devils, lest they listen to the Highest Assembly. The Muyassar says protection from the devils who steal a hearing. Al-Qurtubi says the same and adds that this guarding is by the stars with which the devils are pelted, as he explained under Surat al-Hijr. As-Sa'di calls it the stars' inward beauty: they are made missiles against the devils so that nothing is stolen by listening.",
            "bn": "তারপর ওয়া হিফযান, আর সুরক্ষা হিসেবে। কিসের থেকে সুরক্ষা, এ ব্যাপারে আমাদের দেখা তাফসীরগুলো একমত। ইবন কাসীর বলেন, শয়তানদের থেকে পাহারা, যাতে তারা ঊর্ধ্বজগতের সভার কথা শুনতে না পারে। মুয়াসসার বলে, চুরি করে কথা শোনা শয়তানদের থেকে সুরক্ষা। কুরতুবীও একই কথা বলেন, আর যোগ করেন যে এ পাহারা চলে সেই তারাগুলো দিয়ে, যা ছুড়ে শয়তানদের তাড়ানো হয়। সূরা হিজরের আলোচনায় তিনি এর ব্যাখ্যা দিয়েছেন। সা'দী একে বলেন তারার ভেতরের সৌন্দর্য: সেগুলোকে শয়তানদের বিরুদ্ধে নিক্ষেপের অস্ত্র বানানো হয়েছে, যাতে চুরি করে কিছু শোনা না যায়।"
          },
          {
            "en": "The grammar of hifzan is disputed, and at-Tabari sets out both sides. Some Basran grammarians read it as and We guarded it with a guarding, since adorning the sky already implies tending it. Some Kufan grammarians read it as and for protection We adorned it, since without the conjunction it would say We adorned the nearest heaven as protection. At-Tabari says the second is nearer to correct. Al-Baghawi and al-Qurtubi take the first: We guarded it a guarding. The difference stays a difference; both readings keep the guard.",
            "bn": "হিফযান শব্দের ব্যাকরণ নিয়ে মতভেদ আছে, আর তাবারী দুই পক্ষই তুলে ধরেন। বসরার কিছু ব্যাকরণবিদের মতে এর অর্থ: আর আমি তাকে ভালোভাবে হেফাজত করেছি। কারণ আকাশ সাজানোর কথা বলাতেই বোঝা যায়, তিনি তার দেখাশোনা করেছেন। কুফার কিছু ব্যাকরণবিদের মতে অর্থ: আর হেফাজতের জন্যই আমি তাকে সাজিয়েছি। কারণ সংযোজক 'ওয়া' বাদ দিলে বাক্যটা দাঁড়ায়, আমি নিকটতম আসমানকে সুরক্ষা হিসেবে সাজিয়েছি। তাবারীর মতে দ্বিতীয়টি সঠিকের বেশি কাছাকাছি। বাগাভী ও কুরতুবী প্রথমটি নেন। মতভেদটা মতভেদ হিসেবেই থাকুক। দুই পাঠেই পাহারা রয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Earth First, or the Sky?",
          "bn": "আগে যমীন, নাকি আসমান?"
        },
        "p": [
          {
            "en": "Al-Qurtubi raises the question himself. The outward sense of this verse, he says, is that the earth was created before the heaven, while 79:27 speaks of the heaven He built and 79:30 then says and the earth, after that, He spread it, which suggests the heaven came first. He reports that a group answered: the earth was created before the heaven, and spreading, dahw, is not creation. Allah created the earth, then the heavens, then spread the earth out. Al-Qurtubi attributes this to Ibn 'Abbas (RA).",
            "bn": "প্রশ্নটা কুরতুবী নিজেই তোলেন। তিনি বলেন, এ আয়াতের বাহ্যিক অর্থ হল, যমীন আসমানের আগে সৃষ্টি হয়েছে। অথচ ৭৯:২৭ আয়াতে আছে আসমানের কথা, যা তিনি নির্মাণ করেছেন, আর ৭৯:৩০ আয়াত বলে, এরপর তিনি যমীনকে বিস্তৃত করেছেন। এতে মনে হয় আসমান আগে। কুরতুবী জানান, একদল আলিম এর জবাব দিয়েছেন: যমীন আসমানের আগেই সৃষ্টি হয়েছে, আর বিস্তৃত করা, দাহউ, সৃষ্টি করা নয়। আল্লাহ যমীন সৃষ্টি করলেন, তারপর আসমান, তারপর যমীনকে বিছিয়ে দিলেন। কুরতুবী এ কথা ইবন আব্বাস (রাঃ)-এর বলে উল্লেখ করেন।"
          },
          {
            "en": "As-Sa'di frames it as an apparent conflict, adding that the Book of Allah has no contradiction in it. He gives the answer of many of the early generations: the creation of the earth and its form came before the heavens, as here, while its spreading, explained in 79:31 as bringing out its water and pasture, came after, as in Surat an-Nazi'at. He notes that the verse there says He spread it after that, and not that He created it after that.",
            "bn": "সা'দী একে বলেন বাহ্যিক বিরোধ, আর সঙ্গে যোগ করেন যে আল্লাহর কিতাবে কোনো বিরোধ নেই। তিনি সালাফের অনেকের জবাব উল্লেখ করেন: যমীনের সৃষ্টি ও তার আকৃতি আসমানের আগে, যেমন এখানে বলা হয়েছে। আর যমীনকে বিস্তৃত করা হয়েছে পরে, যেমন সূরা নাযি'আতে আছে। ৭৯:৩১ আয়াত এই বিস্তারের ব্যাখ্যা দেয়: তা থেকে পানি ও চারণভূমি বের করা। তিনি খেয়াল করিয়ে দেন, সেখানে বলা হয়েছে এরপর তিনি তা বিস্তৃত করলেন, এ কথা বলা হয়নি যে এরপর তিনি তা সৃষ্টি করলেন।"
          },
          {
            "en": "Ibn Kathir says the earth came first as a foundation comes before a roof, and cites 2:29. He then gives the answer of Ibn 'Abbas (RA), which he says al-Bukhari recorded in his Sahih, to a man troubled by these verses: the earth in two days, then the heavens in two, then the spreading of the earth in two more, so the earth and what is in it took four days. This is a Companion's explanation, not a saying of the Prophet ﷺ. The article reports these answers as theirs and adds none of its own.",
            "bn": "ইবন কাসীর বলেন, ভিত যেমন ছাদের আগে তৈরি হয়, তেমনি যমীন আগে সৃষ্টি হয়েছে। এরপর তিনি ২:২৯ আয়াত উল্লেখ করেন। তারপর তিনি ইবন আব্বাস (রাঃ)-এর জবাব আনেন, যা তাঁর কথামতো বুখারী তাঁর সহীহ গ্রন্থে লিপিবদ্ধ করেছেন। এক ব্যক্তি এসব আয়াত নিয়ে বিভ্রান্ত হয়েছিল। ইবন আব্বাস (রাঃ) বলেন: যমীন দুই দিনে, তারপর আসমান দুই দিনে, তারপর আরও দুই দিনে যমীন বিস্তৃত করা। ফলে যমীন ও তার ভেতরের সবকিছুতে লেগেছে চারটি দিন। এটি একজন সাহাবীর ব্যাখ্যা, নবী ﷺ-এর বাণী নয়। এই লেখা এ জবাবগুলো তাঁদের নামেই জানায়, নিজের থেকে কিছু যোগ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Decree of the Mighty",
          "bn": "পরাক্রমশালীর নির্ধারিত বিধান"
        },
        "p": [
          {
            "en": "Dhalika taqdiru al-'Aziz al-'Alim: that is the measuring of the Mighty, the Knowing. At-Tabari reads that as all He has described of creating the heavens and earth and adorning the sky, measured by Him who is mighty in vengeance on His enemies and knowing His servants' secret and open deeds. Ibn Kathir: mighty, having overpowered and subdued all things, and knowing every movement and stillness of His creatures. Al-Baghawi: mighty in His dominion, knowing in His guarding. As-Sa'di: His knowledge encompasses the unseen and the seen.",
            "bn": "যালিকা তাকদীরুল আযীযিল আলীম: এ হল মহাপরাক্রমশালী, সর্বজ্ঞের নির্ধারণ। তাবারীর ব্যাখ্যায়, আসমান-যমীন সৃষ্টি আর আকাশ সাজানোর যে বর্ণনা দেওয়া হল, সবই তাঁর মাপা, যিনি শত্রুদের থেকে প্রতিশোধ নিতে পরাক্রমশালী, আর বান্দাদের গোপন ও প্রকাশ্য সব আমল জানেন। ইবন কাসীর বলেন, তিনি সবকিছুকে পরাভূত ও বশীভূত করেছেন, আর সৃষ্টির প্রতিটি নড়াচড়া ও স্থিরতা তাঁর জানা। বাগাভীর ভাষায়, রাজত্বে তিনি পরাক্রমশালী, হেফাজতে তিনি সর্বজ্ঞ। সা'দী বলেন, তাঁর জ্ঞান গায়েব ও প্রকাশ্য সবকিছু ঘিরে রেখেছে।"
          },
          {
            "en": "As-Sa'di then turns back to 41:9: among the most astonishing things, he says, is that the idolaters abandon sincere devotion to this Lord, to whose command creation has yielded, and stranger still that they set up deficient rivals. The verse describes those addressed in the text and licenses nothing against any living person or community. For the reader it is a mirror: the heavens came willingly and received their command, and the same Lord has given a command to each of us.",
            "bn": "এরপর সা'দী ৪১:৯ আয়াতের দিকে ফিরে যান। তাঁর মতে সবচেয়ে আশ্চর্য বিষয়গুলোর একটি হল, মুশরিকরা এমন রবের প্রতি খাঁটি ইবাদত ছেড়ে দেয়, যাঁর হুকুমের সামনে গোটা সৃষ্টি মাথা নত করেছে। তার চেয়েও আশ্চর্য, তারা এমন সব শরীক দাঁড় করায়, যারা নিজেরাই অপূর্ণ। আয়াতটি কেবল তাদের কথাই বলে, যাদের উদ্দেশে কথাগুলো বলা হয়েছিল। আজকের কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এটি কিছুর অনুমতি দেয় না। পাঠকের জন্য এটি এক আয়না। আসমান-যমীন স্বেচ্ছায় এসেছিল, তাদের হুকুমও তারা পেয়েছিল। সেই একই রব আমাদের প্রত্যেককেও একটি হুকুম দিয়েছেন।"
          }
        ]
      }
    ]
  },
  "41:13": {
    "sections": [
      {
        "h": {
          "en": "Nine Words After the Heavens",
          "bn": "আসমানের পরে নয়টি শব্দ"
        },
        "p": [
          {
            "en": "Fa-in a'radu fa-qul andhartukum sa'iqatan mithla sa'iqati 'Adin wa Thamud: but if they turn away, say, I have warned you of a sa'iqa like the sa'iqa of 'Ad and Thamud. In Arabic the verse is nine words. It follows directly on the passage about creation that began at 41:9, where the Prophet ﷺ was told to ask: do you really disbelieve in Him who created the earth in two days, and set up rivals to Him? Verses 41:10 to 41:12 went on to the mountains and the measured provision of the earth, the sky that was smoke, and the heavens completed and adorned.",
            "bn": "ফা-ইন আ'রাদূ ফাকুল আনযারতুকুম সা'ইকাতান মিসলা সা'ইকাতি 'আদিন ওয়া সামূদ: তারা যদি মুখ ফিরিয়ে নেয়, তবে বলুন, 'আদ ও সামূদের সা'ইকার মতো এক সা'ইকার ভয় আমি তোমাদের দেখিয়েছি। আরবিতে আয়াতটি মাত্র নয়টি শব্দের। এর ঠিক আগে সৃষ্টির যে আলোচনা, তার শুরু ৪১:৯ আয়াতে। সেখানে নবী ﷺ-কে প্রশ্ন করতে বলা হয়েছিল: যিনি দুই দিনে যমীন সৃষ্টি করেছেন, তোমরা কি সত্যিই তাঁকে অস্বীকার করছ, আর তাঁর সমকক্ষ দাঁড় করাচ্ছ? এরপর ৪১:১০ থেকে ৪১:১২ আয়াতে এসেছে পাহাড় আর যমীনের মেপে রাখা খাদ্যের কথা, ধোঁয়া হয়ে থাকা আকাশের কথা, আর পূর্ণ ও সুসজ্জিত আসমানগুলোর কথা।"
          },
          {
            "en": "The verse opens with fa-in, so if: the particle fa ties it to what came before, and in makes it a condition. Nothing new is argued here. The proofs have been set out, and this verse says what is to be said if they are refused. It names the cost of turning away, and it names it through two peoples of the past. Ma'arif al-Qur'an, commenting on 41:13 to 41:15 together, notes that a brief account of what happened to these peoples is given in this context, and the verses that follow begin that account.",
            "bn": "আয়াতের শুরু ফা-ইন দিয়ে, অর্থাৎ তবে যদি। ফা আগের কথার সঙ্গে আয়াতটিকে জুড়ে দেয়, আর ইন একে শর্তের রূপ দেয়। এখানে নতুন কোনো যুক্তি নেই। প্রমাণগুলো আগেই সামনে রাখা হয়েছে। সেগুলো ফিরিয়ে দিলে কী বলতে হবে, এ আয়াত সেটাই জানায়। মুখ ফিরিয়ে নেওয়ার দাম কী, তা বলে অতীতের দুই জাতির নাম নিয়ে। মাআরিফুল কুরআন ৪১:১৩ থেকে ৪১:১৫ আয়াত একসঙ্গে আলোচনা করে বলে, এই প্রসঙ্গে ওই জাতিগুলোর কী হয়েছিল তার সংক্ষিপ্ত বিবরণ দেওয়া হয়েছে। পরের আয়াতগুলো সেই বিবরণই শুরু করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Turns, and From What",
          "bn": "কে ফেরে, কীসের থেকে"
        },
        "p": [
          {
            "en": "Who turns away, and from what? At-Tabari answers from the passage just read. These idolaters, he says, turn away from this proof that you have made plain to them, O Muhammad, and to which you drew their attention, so that they neither believe in it nor admit that the doer of all this is Allah, besides whom there is no god. On his reading the turning away is a refusal to follow the creation just described back to its Maker.",
            "bn": "কে মুখ ফেরায়, আর কীসের থেকে? তাবারী উত্তর খোঁজেন এইমাত্র পড়া অংশেই। তাঁর ভাষায়, হে মুহাম্মাদ, যে প্রমাণ আপনি এই মুশরিকদের সামনে খুলে বলেছেন আর যার দিকে তাদের মনোযোগ টেনেছেন, তারা তা থেকে মুখ ফেরায়। তাতে ঈমান আনে না, আর মানে না যে এসব যিনি করেছেন তিনি আল্লাহ, যিনি ছাড়া কোনো ইলাহ নেই। তাবারীর পাঠে মুখ ফেরানো মানে, এইমাত্র বর্ণিত সৃষ্টি থেকে তার স্রষ্টা পর্যন্ত পৌঁছাতে অস্বীকার করা।"
          },
          {
            "en": "Al-Baghawi keeps the same people and shifts the object a little: these idolaters, turning from faith after this clear statement, ba'da hadha l-bayan. Al-Qurtubi names them: the disbelievers of Quraysh, turning from the faith to which you call them, O Muhammad. Ma'arif al-Qur'an speaks of the people of Makkah and gives the purpose of the passage as a warning to them: if, even after seeing the manifest proofs of Allah's Oneness, they do not accept the Prophet's ﷺ call, they may face a punishment like that which 'Ad and Thamud faced before them.",
            "bn": "বাগাভী লোকগুলোকে একই রাখেন, তবে মুখ ফেরানোর বিষয়টা একটু সরিয়ে দেন: এমন স্পষ্ট বর্ণনার পরেও, বা'দা হাযাল বায়ান, এই মুশরিকরা ঈমান থেকে মুখ ফেরায়। কুরতুবী তাদের পরিচয় দেন: কুরাইশের কাফিররা। হে মুহাম্মাদ, আপনি তাদের যে ঈমানের দিকে ডাকছেন, তারা তা থেকে মুখ ফেরায়। মাআরিফুল কুরআন বলে মক্কার লোকদের কথা। তার মতে অংশটির উদ্দেশ্য তাদের সতর্ক করা। আল্লাহর একত্বের স্পষ্ট প্রমাণ দেখার পরও যদি তারা নবী ﷺ-এর দাওয়াত না মানে, তবে তাদের আগে 'আদ ও সামূদ যে শাস্তির মুখে পড়েছিল, তেমন শাস্তি তাদের ওপরও আসতে পারে।"
          },
          {
            "en": "Al-Muyassar and as-Sa'di open with nearly the same words: if these deniers turn away after what has been made clear to them of the praised qualities of the Qur'an and the attributes of the Great God. The surah began with such qualities. Verses 41:2 to 41:4 call the Qur'an a revelation from the Most Merciful, a Book whose verses are set out in detail, a giver of good tidings and a warner, and then say: but most of them turn away, so they do not hear. The verb there, a'rada, is the verb of this verse.",
            "bn": "মুয়াসসার আর সা'দী শুরু করেন প্রায় একই কথায়: কুরআনের প্রশংসিত গুণাবলি আর মহান ইলাহের সিফাত স্পষ্ট করে বলার পরও এই মিথ্যারোপকারীরা যদি মুখ ফিরিয়ে নেয়। সূরার শুরুটাই ছিল এমন গুণের বর্ণনা। ৪১:২ থেকে ৪১:৪ আয়াত কুরআনকে বলে পরম দয়াময়ের কাছ থেকে নাযিল হওয়া বাণী, এমন কিতাব যার আয়াতগুলো খুলে খুলে বলা, সুসংবাদদাতা ও সতর্ককারী। তারপর বলে: কিন্তু তাদের অধিকাংশই মুখ ফিরিয়ে নিয়েছে, তাই তারা শোনে না। সেখানে যে ক্রিয়া, আ'রাদা, এ আয়াতেও সেই ক্রিয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken Of, Then Spoken To",
          "bn": "যাদের কথা, তাদেরকেই বলা"
        },
        "p": [
          {
            "en": "Notice who is spoken of and who is spoken to. The condition speaks about them: if they turn away. The words the Prophet ﷺ is told to say speak to them: I have warned you. Ibn Kathir's paraphrase carries the whole verse into direct address. Say, O Muhammad, to these idolaters who deny the truth you brought them: if you turn away from what I have brought you from Allah, then I warn you of the descent of Allah's vengeance, niqma, upon you, as it descended upon the past nations who denied the messengers.",
            "bn": "কার সম্পর্কে বলা হচ্ছে আর কাকে বলা হচ্ছে, সেটা খেয়াল করার মতো। শর্তটা তাদের সম্পর্কে: তারা যদি মুখ ফিরিয়ে নেয়। আর নবী ﷺ-কে যে কথা বলতে বলা হলো, তা সরাসরি তাদেরকে: আমি তোমাদের সতর্ক করেছি। ইবন কাসীর পুরো আয়াতটাই সরাসরি সম্বোধনে নিয়ে আসেন। হে মুহাম্মাদ, আপনি যে সত্য এনেছেন তাকে মিথ্যা বলা এই মুশরিকদের বলুন: আল্লাহর কাছ থেকে আমি যা এনেছি, তোমরা যদি তা থেকে মুখ ফেরাও, তবে আমি তোমাদের সতর্ক করছি। তোমাদের ওপর নেমে আসবে আল্লাহর প্রতিশোধ, নিকমা, যেমন নেমেছিল রসূলদের মিথ্যা বলা অতীতের জাতিগুলোর ওপর।"
          },
          {
            "en": "At-Tabari does the same in his own words: say to them, I have warned you, O people, ayyuha n-nas, of a sa'iqa that will destroy you, like the sa'iqa of 'Ad and Thamud. Both keep the verse's command, qul, say. The warning is not presented as the Prophet's ﷺ own threat. He is told to deliver it, and he delivers it in the first person, as the messenger who brought what came from Allah. The surah has already called the Qur'an itself nadhir, a warner, in 41:4, and andhartukum comes from the same root.",
            "bn": "তাবারীও নিজের ভাষায় একই কাজ করেন: তাদের বলুন, হে লোকসকল, আইয়ুহান নাস, আমি তোমাদের এমন সা'ইকার ভয় দেখিয়েছি যা তোমাদের ধ্বংস করে দেবে, 'আদ ও সামূদের সা'ইকার মতো। দুজনেই আয়াতের আদেশ কুল, অর্থাৎ বলুন, ধরে রাখেন। সতর্কবাণীটা নবী ﷺ-এর নিজের হুমকি হিসেবে আসেনি। তাঁকে তা পৌঁছে দিতে বলা হয়েছে, আর তিনি তা পৌঁছান নিজের মুখে, আল্লাহর কাছ থেকে যা এনেছেন তার বাহক হিসেবে। সূরাটি ৪১:৪ আয়াতে কুরআনকেই বলেছে নাযীর, সতর্ককারী। আনযারতুকুম শব্দটিও একই ধাতু থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Warned, and Made to Fear",
          "bn": "সতর্ক করা, ভয় দেখানো"
        },
        "p": [
          {
            "en": "Andhartukum is past in form: I have warned you. Al-Muyassar keeps the past and strengthens it with qad: qad andhartukum, I have indeed warned you, of a punishment that will uproot you. Ibn Kathir's paraphrase uses the present, I warn you. Al-Qurtubi and al-Baghawi gloss the verb with another, khawwaftukum, I have made you fear. In al-Qurtubi the sentence becomes: I have made you fear a destruction like the destruction of 'Ad and Thamud. Al-Baghawi's wording is close: a destruction like theirs.",
            "bn": "আনযারতুকুম শব্দটি অতীত কালের: আমি তোমাদের সতর্ক করেছি। মুয়াসসার অতীতটা রেখে দেয়, আর কাদ যোগ করে তাতে জোর আনে: কাদ আনযারতুকুম, আমি তোমাদের অবশ্যই সতর্ক করেছি এমন শাস্তি সম্পর্কে, যা তোমাদের সমূলে উপড়ে ফেলবে। ইবন কাসীরের ভাষ্যে ক্রিয়াটা বর্তমান কালের: আমি তোমাদের সতর্ক করছি। কুরতুবী আর বাগাভী অন্য এক ক্রিয়া দিয়ে এর অর্থ বলেন, খাওওয়াফতুকুম, আমি তোমাদের ভয় দেখিয়েছি। কুরতুবীর কথায় বাক্যটা দাঁড়ায়: 'আদ ও সামূদের ধ্বংসের মতো ধ্বংসের ভয় আমি তোমাদের দেখিয়েছি। বাগাভীর ভাষাও কাছাকাছি: তাদের ধ্বংসের মতো ধ্বংস।"
          },
          {
            "en": "Between them the glosses hold both sides of the word: notice given, and fear stirred. The verse itself names no time and no form for what it warns of. It reports what has been said, not what has fallen, and it hangs on a condition: if they turn away. A warning of this kind is spoken while the condition is still open. Those who hear it learn the cost of refusing before the cost is paid, and that is the only point at which such knowledge can still be used.",
            "bn": "ব্যাখ্যাগুলো মিলিয়ে পড়লে শব্দটির দুই দিকই ধরা পড়ে: আগাম জানিয়ে দেওয়া, আর মনে ভয় জাগানো। আয়াত নিজে যে বিপদের সতর্কবাণী দেয়, তার সময় বা রূপ কিছুই বলে না। যা বলা হয়েছে তা জানায়, যা নেমে এসেছে তা নয়। আর পুরো কথাটা ঝুলে আছে এক শর্তের ওপর: তারা যদি মুখ ফেরায়। এমন সতর্কবাণী উচ্চারিত হয় শর্তটা খোলা থাকতেই। যে শোনে, সে দাম দেওয়ার আগেই দামটা জেনে যায়। আর এই জানা কাজে লাগানোর সময় কেবল তখনই।"
          }
        ]
      },
      {
        "h": {
          "en": "What Counts as a Sa'iqa",
          "bn": "সা'ইকা কাকে বলে"
        },
        "p": [
          {
            "en": "Sa'iqa is the word the verse turns on, and at-Tabari defines it by pointing back to an earlier place in his commentary. He had shown there, he says, that a sa'iqa is anything that ruins a thing and changes it from its form, kullu ma afsada sh-shay'a wa ghayyarahu 'an hay'atihi. Then he adds what was said about this place in particular: that it means a waqi'a, a striking blow, from Allah, and a punishment. He cites Qatada for it: I have warned you of the blow that struck 'Ad and Thamud, meaning a punishment like theirs.",
            "bn": "আয়াতের কেন্দ্রে সা'ইকা শব্দটি। এর সংজ্ঞা দিতে তাবারী নিজের তাফসীরের আগের এক জায়গার দিকে ফিরিয়ে দেন। তিনি বলেন, সেখানে দেখানো হয়েছে, কোনো জিনিসকে যা নষ্ট করে দেয় আর তার আকৃতি বদলে ফেলে, তা-ই সা'ইকা: কুল্লু মা আফসাদাশ শাইআ ওয়া গাইয়ারাহু 'আন হাইআতিহি। তারপর বিশেষ করে এই জায়গা নিয়ে যা বলা হয়েছে তা যোগ করেন। এখানে এর মানে আল্লাহর পক্ষ থেকে এক আঘাত, ওয়াকী'আ, আর শাস্তি। এর পক্ষে তিনি কাতাদার কথা আনেন: 'আদ ও সামূদের ওপর যে আঘাত পড়েছিল, আমি তোমাদের তার ভয় দেখিয়েছি, অর্থাৎ তাদের শাস্তির মতো শাস্তি।"
          },
          {
            "en": "Al-Baghawi gives the widest definition: the sa'iqa is al-muhlika min kulli shay', whatever destroys, of any kind. As-Sa'di describes it by what it does: a punishment that uproots you and sweeps you away, yasta'silukum wa yajtahukum. Al-Muyassar has the first of those verbs, a punishment that uproots you. Al-Qurtubi and al-Baghawi, as seen above, render it halak, destruction. None of these glosses ties the word to a single form of ruin. What they share is the outcome: a people brought to an end.",
            "bn": "বাগাভীর সংজ্ঞা সবচেয়ে বিস্তৃত: সা'ইকা হলো আল-মুহলিকা মিন কুল্লি শাই, যা-ই ধ্বংস করে, তা যে ধরনেরই হোক। সা'দী একে চেনান এর কাজ দিয়ে: এমন শাস্তি যা তোমাদের সমূলে উপড়ে ফেলবে আর ভাসিয়ে নিয়ে যাবে, ইয়াসতা'সিলুকুম ওয়া ইয়াজতাহুকুম। মুয়াসসারে আছে প্রথম ক্রিয়াটি: এমন শাস্তি যা তোমাদের সমূলে উপড়ে ফেলবে। আর কুরতুবী ও বাগাভী, ওপরে যেমন দেখা গেল, একে বলেন হালাক, ধ্বংস। এর কোনো ব্যাখ্যাই শব্দটিকে ধ্বংসের কোনো নির্দিষ্ট রূপে বেঁধে দেয় না। সবার মিল ফলাফলে: গোটা এক জাতির শেষ হয়ে যাওয়া।"
          },
          {
            "en": "Ma'arif al-Qur'an explains the word's root in its next section, which covers 41:16 to 41:18. Sa'iqa, it says, originally means something that renders a person unconscious. That is why a thunderbolt is called sa'iqa, and so is an unforeseen calamity or disaster. It adds that the storm which entrapped 'Ad was also a sa'iqa. The English rendering thunderbolt therefore catches part of the word's range, not the whole of it, and the commentators' glosses keep that wider range in view.",
            "bn": "শব্দটির মূল অর্থ মাআরিফুল কুরআন ব্যাখ্যা করে তার পরের অংশে, যেখানে ৪১:১৬ থেকে ৪১:১৮ আয়াতের আলোচনা। তার কথায়, সা'ইকার আসল মানে এমন কিছু যা মানুষকে বেহুঁশ করে দেয়। এ কারণেই বজ্রপাতকে সা'ইকা বলা হয়, আবার আকস্মিক বিপদ ও দুর্যোগকেও। সঙ্গে বলে, যে ঝড় 'আদ জাতিকে ঘিরে ধরেছিল, সেটাও ছিল সা'ইকা। তাই শুধু বজ্রপাত দিয়ে অনুবাদ করলে শব্দটির একটা অংশ ধরা পড়ে, পুরোটা নয়। তাফসীরকারদের ব্যাখ্যা সেই বড় পরিসরটা চোখের সামনে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Peoples Under One Word",
          "bn": "এক শব্দে দুই জাতি"
        },
        "p": [
          {
            "en": "Why 'Ad and Thamud? As-Sa'di calls them simply the two well-known tribes, al-qabilatayn al-ma'rufatayn. The punishment swept them away and came down upon them, he writes, a grievous penalty, and that for their wrongdoing and their disbelief, bi-zulmihim wa kufrihim. Al-Muyassar gives the cause in other words: when they disbelieved in their Lord and disobeyed His messengers. Both place the cause in what the two peoples themselves did.",
            "bn": "'আদ ও সামূদ কেন? সা'দী এদের পরিচয় দেন সাদামাটাভাবে: পরিচিত দুই গোত্র, আল-কাবীলাতাইন আল-মা'রূফাতাইন। তিনি লেখেন, শাস্তি তাদের ভাসিয়ে নিয়ে গিয়েছিল, তাদের ওপর নেমে এসেছিল কঠিন সাজা। আর তা হয়েছিল তাদের জুলুম ও কুফরের কারণে, বি-যুলমিহিম ওয়া কুফরিহিম। মুয়াসসার কারণটা বলে অন্য ভাষায়: যখন তারা তাদের রবকে অস্বীকার করেছিল আর তাঁর রসূলদের অমান্য করেছিল। দুটো ব্যাখ্যাই কারণ খোঁজে ওই দুই জাতির নিজেদের কাজে।"
          },
          {
            "en": "The verse gives both peoples one word, yet the surah tells their ends in different terms. For 'Ad, 41:16 speaks of a screaming wind; for Thamud, 41:17 speaks of the sa'iqa of a humiliating punishment. Those verses have their own pages, and this verse only points ahead to them. Al-Qurtubi and al-Baghawi place the likeness, mithl, in the destruction itself: a destruction like theirs. Ibn Kathir widens the comparison beyond the two: and whoever resembled them and did as they did, man shakalahuma mimman fa'ala ka-fi'lihima.",
            "bn": "আয়াত দুই জাতির জন্য একটাই শব্দ ব্যবহার করে, অথচ সূরা তাদের পরিণতি বলে ভিন্ন ভিন্ন ভাষায়। 'আদের বেলায় ৪১:১৬ আয়াত বলে প্রচণ্ড ঝঞ্ঝা বাতাসের কথা, আর সামূদের বেলায় ৪১:১৭ আয়াত বলে লাঞ্ছনাকর শাস্তির সা'ইকার কথা। ওই আয়াতগুলোর আলোচনা তাদের নিজেদের পাতায়, এ আয়াত কেবল সেদিকে ইঙ্গিত করে। কুরতুবী ও বাগাভী মিল, মিসল, খোঁজেন ধ্বংসের মধ্যেই: তাদের ধ্বংসের মতো ধ্বংস। ইবন কাসীর তুলনাটা দুই জাতির বাইরেও ছড়িয়ে দেন: আর তাদের মতো যারা ছিল, যারা তাদের মতো কাজ করেছে, মান শাকালাহুমা মিম্মান ফা'আলা কাফি'লিহিমা।"
          },
          {
            "en": "Ibn Kathir, reading on into 41:14 in the English abridgement of his commentary, cites 46:21, where the brother of 'Ad, Hud (AS), warned his people at al-Ahqaf, and warners had passed before him and after him. Messengers run through the glosses on this verse too. Ibn Kathir speaks of the past nations who denied the messengers, al-mukadhdhibin bi-l-mursalin; al-Muyassar says 'Ad and Thamud disobeyed His messengers. The next verse, 41:14, takes up that thread with the messengers who came to those peoples, and this verse leaves it there.",
            "bn": "ইংরেজিতে সংক্ষেপিত তাফসীরে ইবন কাসীর ৪১:১৪ আয়াতের আলোচনায় ৪৬:২১ আয়াত উল্লেখ করেন, যেখানে 'আদের ভাই হূদ (আঃ) আহকাফে তাঁর কওমকে সতর্ক করেছিলেন, আর তাঁর আগে ও পরে সতর্ককারীরা গত হয়েছিলেন। এ আয়াতের ব্যাখ্যাতেও রসূলদের কথা ঘুরে ঘুরে আসে। ইবন কাসীর বলেন রসূলদের মিথ্যা বলা অতীতের জাতিগুলোর কথা, আল-মুকাযযিবীনা বিল-মুরসালীন। মুয়াসসার বলে, 'আদ ও সামূদ আল্লাহর রসূলদের অমান্য করেছিল। পরের আয়াত, ৪১:১৪, সেই সূত্র ধরে তাদের কাছে আসা রসূলদের কথা বলে। এ আয়াত সেখানেই থামে।"
          }
        ]
      },
      {
        "h": {
          "en": "Here First, Then on That Day",
          "bn": "আগে দুনিয়ায়, পরে সেদিন"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an adds that the passage carries a second reminder. Besides the warning drawn from 'Ad and Thamud, the people of Makkah are also reminded that their punishment on the Day of Judgment will be much more severe, and that they will not be able to escape it, because even the organs of their bodies will testify against them. The surah does move that way. At 41:19 it turns to the Day when the enemies of Allah are gathered to the Fire, and 41:20 to 41:22 give the testimony of hearing, sight and skin.",
            "bn": "মাআরিফুল কুরআন যোগ করে, এই অংশ আরেকটি কথাও মনে করিয়ে দেয়। 'আদ ও সামূদের দৃষ্টান্তে সতর্ক করার পাশাপাশি মক্কার লোকদের জানানো হয়েছে, কিয়ামতের দিন তাদের শাস্তি হবে আরও অনেক কঠিন। সেদিন তারা পালাতেও পারবে না, কারণ তাদের শরীরের অঙ্গগুলোই তাদের বিরুদ্ধে সাক্ষ্য দেবে। সূরাও সেদিকেই এগোয়। ৪১:১৯ আয়াতে আসে সেই দিনের কথা, যেদিন আল্লাহর দুশমনদের জাহান্নামের দিকে জড়ো করা হবে। আর ৪১:২০ থেকে ৪১:২২ আয়াতে আসে কান, চোখ ও চামড়ার সাক্ষ্য।"
          },
          {
            "en": "So the warning in this verse points to what befell peoples within history, while the passage around it reaches past history. Verse 41:16 already sets the two side by side for 'Ad: the disgrace tasted in the life of this world, and the punishment of the Hereafter, more disgracing still. None of the commentaries fetched for this verse attaches a hadith to it or gives an occasion of revelation, and no narration is added here. The verse rests on the passage around it: the proofs before it, the account after it, and the Day beyond.",
            "bn": "তাহলে এ আয়াতের সতর্কবাণী ইতিহাসের ভেতরে কয়েকটি জাতির ওপর যা ঘটেছে, সেদিকে ইঙ্গিত করে। আর চারপাশের অংশটি পৌঁছে যায় ইতিহাসের বাইরেও। ৪১:১৬ আয়াত 'আদের বেলায় এ দুটিকে আগেই পাশাপাশি রেখেছে: দুনিয়ার জীবনে লাঞ্ছনার স্বাদ, আর আখিরাতের শাস্তি, যা আরও বেশি লাঞ্ছনাকর। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস জুড়ে দেয় না, নাযিলের কোনো প্রেক্ষাপটও বলে না। এখানেও তাই কোনো বর্ণনা যোগ করা হয়নি। আয়াতটি দাঁড়িয়ে আছে চারপাশের আয়াতগুলোর ওপর: আগের প্রমাণ, পরের বিবরণ, আর তারও পরে সেই দিন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Warning in Its Setting",
          "bn": "সতর্কবাণী তার নিজের প্রেক্ষাপটে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse addresses those in Makkah who turned away, whom the commentators call the idolaters, the deniers and the disbelievers of Quraysh, and it recalls two peoples of the past, 'Ad and Thamud. It licenses nothing against any living person or community. It gives no one the standing to name a present-day people as the next 'Ad or Thamud, or to call a storm, a quake or any disaster that strikes people today the sa'iqa of this verse. The warning was Allah's, delivered by His Messenger ﷺ, in its own setting.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি মক্কার সেই লোকদের উদ্দেশে, যারা মুখ ফিরিয়ে নিয়েছিল। তাফসীরকারেরা তাদের বলেন মুশরিক, মিথ্যারোপকারী, কুরাইশের কাফির। আর আয়াতটি মনে করিয়ে দেয় অতীতের দুই জাতি, 'আদ ও সামূদের কথা। আজ বেঁচে থাকা কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আজকের কোনো জাতিকে নতুন 'আদ বা সামূদ বলার অধিকার এটা কাউকে দেয় না। আজ মানুষের ওপর আসা কোনো ঝড়, ভূমিকম্প বা দুর্যোগকে এ আয়াতের সা'ইকা বলে রায় দেওয়ারও না। সতর্কবাণী ছিল আল্লাহর, তাঁর রসূল ﷺ তা পৌঁছে দিয়েছিলেন, তার নিজের প্রেক্ষাপটে।"
          },
          {
            "en": "What the verse leaves the reader is a lesson in order. The signs came first: the earth and its provision, the mountains, the sky that was smoke. The warning came after them, and it came as words, before anything fell. A reader can ask where he stands in relation to that order. Which signs has he been shown and walked past? Which reminders has he set aside because they asked too much of him? The question is for the self, not for anyone else, and it is best asked while a reminder is still only words.",
            "bn": "আয়াতটি পাঠকের জন্য রেখে যায় ক্রমের এক শিক্ষা। আগে এসেছে নিদর্শন: যমীন আর তার খাদ্য, পাহাড়, ধোঁয়া হয়ে থাকা আকাশ। সতর্কবাণী এসেছে তার পরে, আর এসেছে কথা হয়ে, কিছু নেমে আসার আগে। নিজেকে জিজ্ঞেস করুন, এই ক্রমের কোথায় আপনি দাঁড়িয়ে। কোন কোন নিদর্শন আপনাকে দেখানো হয়েছে, আর আপনি পাশ কাটিয়ে চলে গেছেন? কোন কোন উপদেশ বেশি কিছু চায় বলে সরিয়ে রেখেছেন? প্রশ্নটা নিজের জন্য, অন্য কারও জন্য নয়। আর তা করার সবচেয়ে ভালো সময় তখনই, যখন উপদেশটা কেবল কথা হয়েই আছে।"
          }
        ]
      }
    ]
  },
  "41:15": {
    "sections": [
      {
        "h": {
          "en": "After the Warning, the Detail",
          "bn": "সতর্কবাণীর পরে বিস্তারিত"
        },
        "p": [
          {
            "en": "Verse 41:13 told the Prophet ﷺ to say to those who turn away: I have warned you of a sa'iqa like the sa'iqa of 'Ad and Thamud. Verse 41:14 recalled the messengers who came to those peoples, and the answer they gave: had our Lord willed, He would have sent down angels. Verse 41:15 now opens the account itself with fa-amma 'Adun, as for 'Ad. As-Sa'di calls it the detailing of the story of these two nations, 'Ad and Thamud, and the second half of the pair arrives in 41:17 with wa-amma Thamudu, and as for Thamud.",
            "bn": "৪১:১৩ আয়াতে নবী ﷺ-কে বলা হয়েছিল, যারা মুখ ফিরিয়ে নেয় তাদের জানিয়ে দিন: 'আদ ও সামূদের ওপর যে সা'ইকা নেমেছিল, তেমন এক সা'ইকার ভয় আমি তোমাদের দেখাচ্ছি। ৪১:১৪ আয়াত মনে করিয়ে দেয় সেই রসূলদের কথা, যাঁরা ওই জাতিগুলোর কাছে এসেছিলেন, আর তাদের জবাবটাও: আমাদের রব চাইলে তো ফেরেশতা পাঠাতেন। এবার ৪১:১৫ আয়াত মূল বিবরণ শুরু করে ফা-আম্মা 'আদুন দিয়ে, অর্থাৎ 'আদের কথা যদি বলি। সা'দী একে বলেন এই দুই জাতি, 'আদ ও সামূদের কাহিনির বিস্তারিত বিবরণ। জোড়ার দ্বিতীয় অংশ আসে ৪১:১৭ আয়াতে, ওয়া-আম্মা সামূদু, আর সামূদের কথা।"
          },
          {
            "en": "Ma'arif al-Qur'an, commenting on 41:13 to 41:15 together, gives the purpose of the passage: to warn the people of Makkah that if, after seeing the clear proofs of Allah's Oneness, they do not accept the call of the Prophet ﷺ, they may face a punishment like that which 'Ad and Thamud faced. At-Tabari names the people at once: 'Ad, the people of Hud (AS). The verse then gives three things about them in order: their arrogance in the land, their question about strength, and their rejection of the signs, with Allah's reply set between the second and the third.",
            "bn": "মাআরিফুল কুরআন ৪১:১৩ থেকে ৪১:১৫ পর্যন্ত আয়াতগুলো একসঙ্গে আলোচনা করে অংশটির উদ্দেশ্য বলে দেয়। মক্কার লোকদের সতর্ক করা হচ্ছে: আল্লাহর একত্বের স্পষ্ট প্রমাণ দেখার পরও যদি তারা নবী ﷺ-এর দাওয়াত না মানে, তবে 'আদ ও সামূদের মতো শাস্তি তাদের ওপরও আসতে পারে। তাবারী শুরুতেই জাতিটির পরিচয় দেন: 'আদ, হূদ (আঃ)-এর কওম। এরপর আয়াত তাদের তিনটি কথা পরপর বলে। দুনিয়াতে তাদের অহংকার, শক্তি নিয়ে তাদের প্রশ্ন, আর নিদর্শন অস্বীকার। দ্বিতীয় আর তৃতীয়টির মাঝখানে বসানো আছে আল্লাহর জবাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Arrogant Toward Whom?",
          "bn": "অহংকার কার সামনে?"
        },
        "p": [
          {
            "en": "Fa-stakbaru fi l-ard: they were arrogant in the land. The commentators agree on the fault but point it in different directions. At-Tabari turns it upward: they were arrogant against their Lord and acted as tyrants, tajabbaru, in the land, out of pride and insolence. Ibn Kathir glosses it with three verbs, baghaw, 'ataw, 'asaw: they transgressed, they were insolent, they disobeyed. His words name the conduct without saying who suffered it, while at-Tabari's opening clause names Him against whom they set themselves.",
            "bn": "ফাসতাকবারূ ফিল আরদ: দুনিয়াতে তারা অহংকার করেছিল। দোষটা কী, তা নিয়ে তাফসীরকারেরা একমত, তবে তার দিক দেখান ভিন্ন ভিন্ন। তাবারী দিকটা ঘোরান ওপরের দিকে: তারা অহংকার করেছিল তাদের রবের বিরুদ্ধে, আর দুনিয়াতে দম্ভ ও ঔদ্ধত্য নিয়ে জোর খাটিয়েছিল, তাজাব্বারূ। ইবন কাসীর ব্যাখ্যা দেন তিনটি ক্রিয়া দিয়ে: বাগাও, 'আতাও, 'আসাও, অর্থাৎ তারা সীমা ছাড়িয়েছে, উদ্ধত হয়েছে, নাফরমানি করেছে। তাঁর কথায় আচরণটা ধরা পড়ে, কিন্তু কার ওপর দিয়ে গেল তা বলা নেই। তাবারীর প্রথম বাক্যাংশ বরং নাম ধরে দেখিয়ে দেয়, কার বিরুদ্ধে তারা দাঁড়িয়েছিল।"
          },
          {
            "en": "Others turn it outward, toward people. Al-Muyassar says 'Ad raised themselves in the land over the servants of Allah, without right. Al-Qurtubi names those servants: they were arrogant toward Hud (AS) and those who believed with him. As-Sa'di widens the circle. Besides their disbelief in Allah, their denial of His signs and their disbelief in His messengers, he says, they were overbearing in the land, subduing those around them among the servants and wronging them. None of these commentators argues against another here; the readings sit side by side, and the verse's phrase holds both.",
            "bn": "অন্যরা দিকটা ঘোরান বাইরের দিকে, মানুষের দিকে। মুয়াসসার বলে, 'আদ জাতি দুনিয়াতে না-হক আল্লাহর বান্দাদের ওপর নিজেদের উঁচু করে তুলেছিল। কুরতুবী সেই বান্দাদের নাম বলেন: হূদ (আঃ) আর তাঁর সঙ্গে যারা ঈমান এনেছিল, তাদের সামনেই ছিল ওদের অহংকার। সা'দী বৃত্তটা আরও বড় করেন। তাঁর ভাষায়, আল্লাহর সঙ্গে কুফরি, তাঁর নিদর্শন অস্বীকার আর তাঁর রসূলদের অমান্য করার পাশাপাশি তারা দুনিয়াতে দাপট দেখাত। আশপাশের বান্দাদের দমিয়ে রাখত, তাদের ওপর জুলুম করত। এখানে কোনো তাফসীরকার অন্যজনের মত খণ্ডন করেননি। ব্যাখ্যাগুলো পাশাপাশি থাকে, আর আয়াতের শব্দ দুটোকেই ধারণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Outside What Was Permitted",
          "bn": "অনুমতির সীমার বাইরে"
        },
        "p": [
          {
            "en": "Bi-ghayri l-haqq: without right. At-Tabari unpacks the phrase as without anything Allah had permitted them, bi-ghayri ma adhina llahu lahum bihi. The qualifier matters for what it leaves open. The verse does not fault 'Ad for being strong, tall or many. At-Tabari himself, a few words later, counts their great build and their fierce grip among the things Allah had given them. What the verse faults is a rising-up that had no warrant: a claim to stand over others, and over their Creator, that no one had granted them.",
            "bn": "বিগাইরিল হাক্ক: না-হক, কোনো অধিকার ছাড়া। তাবারী বাক্যাংশটা খুলে বলেন: আল্লাহ তাদের যে অনুমতি দেননি, সেই পথে, বিগাইরি মা আযিনাল্লাহু লাহুম বিহি। শর্তটার গুরুত্ব বোঝা যায় এটা কী খোলা রাখে তা থেকে। 'আদ শক্তিশালী, লম্বা বা সংখ্যায় বেশি ছিল, এ জন্য আয়াত তাদের দোষ দেয় না। তাবারী নিজেই কয়েক শব্দ পরে তাদের বিশাল দেহ আর কঠিন পাকড়াওয়ের ক্ষমতাকে আল্লাহর দেওয়া জিনিসের মধ্যে গোনেন। আয়াতের আপত্তি সেই মাথা তোলায়, যার পেছনে কোনো সনদ ছিল না। অন্যদের ওপর, এমনকি নিজেদের স্রষ্টার ওপর দাঁড়ানোর দাবি, যা কেউ তাদের দেয়নি।"
          },
          {
            "en": "Al-Muyassar keeps the phrase where al-Qurtubi and as-Sa'di placed the arrogance, among people: they rose over the servants without right. Read that way, the qualifier names a wrong done to others, the wrong as-Sa'di describes as subduing and oppressing. Read with at-Tabari, it names a wrong against the One who alone grants permission. Both readings fit the same short phrase. The commentators consulted do not argue the point, and a reader can hold both together: one wrong is against the Creator, the other against those He created, and 'Ad, by these accounts, committed both.",
            "bn": "মুয়াসসার বাক্যাংশটা রাখে সেখানেই, যেখানে কুরতুবী আর সা'দী অহংকারকে বসিয়েছেন, মানুষের মাঝে: তারা না-হক বান্দাদের ওপর মাথা তুলেছিল। এভাবে পড়লে শর্তটা অন্যের ওপর করা অন্যায়ের নাম, সা'দী যাকে বলেন দমিয়ে রাখা আর জুলুম করা। তাবারীর সঙ্গে পড়লে এটা সেই সত্তার বিরুদ্ধে অন্যায়, অনুমতি দেওয়ার মালিক একমাত্র যিনি। একই ছোট্ট বাক্যাংশে দুটো ব্যাখ্যাই খাপ খায়। যেসব তাফসীর দেখা হয়েছে, সেগুলো এ নিয়ে তর্ক করে না। পাঠক দুটোই একসঙ্গে মনে রাখতে পারেন। একটা অন্যায় স্রষ্টার বিরুদ্ধে, অন্যটা তাঁর সৃষ্টির বিরুদ্ধে। আর এসব বর্ণনা অনুযায়ী 'আদ দুটোই করেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Boast Made to a Prophet",
          "bn": "নবীর সামনে বড়াই"
        },
        "p": [
          {
            "en": "Wa-qalu man ashaddu minna quwwatan: and they said, who is stronger than us in strength? Al-Baghawi gives the setting. Hud (AS) had warned them of the punishment, and they answered with this question, adding: we are able to push the punishment away from ourselves by the excess of our strength. Al-Qurtubi gives the same setting in nearly the same words. They were deceived by their bodies, ightarru bi-ajsamihim, when he threatened them with the punishment, and they said that their superior strength would keep it off.",
            "bn": "ওয়া কালূ মান আশাদ্দু মিন্না কুওয়াতান: আর তারা বলল, শক্তিতে আমাদের চেয়ে প্রবল কে? প্রেক্ষাপট দেন বাগাভী। হূদ (আঃ) তাদের শাস্তির ভয় দেখিয়েছিলেন। জবাবে তারা এই প্রশ্ন করে, সঙ্গে যোগ করে: নিজেদের বাড়তি শক্তির জোরে আমরা শাস্তি ঠেকিয়ে দিতে পারি। কুরতুবীও প্রায় একই ভাষায় একই প্রেক্ষাপট বলেন। হূদ (আঃ) যখন শাস্তির হুমকি দিলেন, তারা নিজেদের দেহ দেখে ধোঁকায় পড়ল, ইগতাররূ বি-আজসামিহিম। তারা বলল, আমাদের বেশি শক্তিই শাস্তিকে দূরে রাখবে।"
          },
          {
            "en": "Ibn Kathir reads the question as a boast and a belief. They prided themselves on the firmness of their build and their powers, he writes, and believed that by it they could hold themselves safe from Allah's might, ba's Allah. Al-Muyassar says they spoke in ghurur, self-delusion. As-Sa'di puts it in one phrase: their strength had impressed them, a'jabathum quwwatuhum. So the question was never a request for an answer. It was a claim, dressed as a question, that no answer existed.",
            "bn": "ইবন কাসীরের চোখে প্রশ্নটা একই সঙ্গে বড়াই আর বিশ্বাস। তিনি লেখেন, নিজেদের মজবুত গড়ন আর শক্তি নিয়ে তারা গর্ব করত, আর বিশ্বাস করত এর জোরেই আল্লাহর পাকড়াও, বা'সুল্লাহ, থেকে নিজেদের বাঁচিয়ে রাখতে পারবে। মুয়াসসার বলে, কথাটা তারা বলেছিল গুরূর, আত্মপ্রবঞ্চনার ঘোরে। সা'দী এক বাক্যাংশে সারেন: নিজেদের শক্তি তাদের মুগ্ধ করে রেখেছিল, আ'জাবাতহুম কুওয়াতুহুম। কাজেই প্রশ্নটা আসলে জবাব চাওয়ার জন্য ছিল না। ছিল প্রশ্নের পোশাকে এক দাবি: এর কোনো জবাব নেই।"
          },
          {
            "en": "Why were they so sure? Al-Baghawi and al-Qurtubi both say they had tall bodies, and al-Qurtubi adds that they were of great build. He also refers back to his commentary on al-A'raf, where he relays a report from Ibn 'Abbas giving figures for their height. He gives it no grading here, and its figures are left out of this article. The Qur'an's own fuller account of 'Ad, their messenger and his warning is in 7:65 to 7:72, and 89:6 to 89:8 names Iram of the lofty pillars, the like of whom had never been created in the land.",
            "bn": "তারা এত নিশ্চিত ছিল কেন? বাগাভী আর কুরতুবী দুজনেই বলেন, তাদের দেহ ছিল দীর্ঘ। কুরতুবী আরও বলেন, তাদের গড়ন ছিল বিশাল। তিনি সূরা আ'রাফের আলোচনার দিকেও ইঙ্গিত করেন, যেখানে ইবন আব্বাস (রাঃ)-এর সূত্রে তাদের উচ্চতার কিছু সংখ্যা উল্লেখ করেছেন। এখানে তিনি বর্ণনাটির কোনো মান উল্লেখ করেননি, তাই সংখ্যাগুলো এ লেখায় নেওয়া হয়নি। 'আদ, তাদের রসূল আর তাঁর সতর্কবাণীর বিস্তারিত বিবরণ কুরআনেই আছে ৭:৬৫ থেকে ৭:৭২ আয়াতে। আর ৮৯:৬ থেকে ৮৯:৮ আয়াতে আছে উঁচু স্তম্ভের ইরামের কথা, যাদের মতো কাউকে দেশে সৃষ্টি করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Own Words Returned",
          "bn": "তাদের কথাই তাদের দিকে ফেরত"
        },
        "p": [
          {
            "en": "Awalam yaraw anna llaha lladhi khalaqahum huwa ashaddu minhum quwwatan: did they not see that Allah, who created them, is stronger than them in strength? The reply takes their own words and hands them back. They asked man ashaddu minna quwwatan, who is stronger than us in strength; the verse answers huwa ashaddu minhum quwwatan, He is stronger than them in strength. Only the pronouns change. And Allah is named in the reply with a description, alladhi khalaqahum, the One who created them, which is the point on which the commentators build.",
            "bn": "আওয়ালাম ইয়ারাও আন্নাল্লাহাল্লাযী খালাকাহুম হুয়া আশাদ্দু মিনহুম কুওয়াতান: তারা কি দেখেনি, যে আল্লাহ তাদের সৃষ্টি করেছেন, শক্তিতে তিনি তাদের চেয়ে প্রবল? জবাবটা তাদের নিজেদের কথাই তুলে নিয়ে তাদের হাতে ফিরিয়ে দেয়। তারা জিজ্ঞেস করেছিল মান আশাদ্দু মিন্না কুওয়াতান, শক্তিতে আমাদের চেয়ে প্রবল কে। আয়াত উত্তর দেয় হুয়া আশাদ্দু মিনহুম কুওয়াতান, শক্তিতে তিনি তাদের চেয়ে প্রবল। বদলায় শুধু সর্বনাম। আর জবাবে আল্লাহর পরিচয় দেওয়া হয়েছে একটি গুণ দিয়ে, আল্লাযী খালাকাহুম, যিনি তাদের সৃষ্টি করেছেন। তাফসীরকারেরা তাঁদের ব্যাখ্যা দাঁড় করান এই কথার ওপরেই।"
          },
          {
            "en": "As-Sa'di says Allah answered them with what everyone knows. Had He not created them, they would not exist at all; had they looked at their own state with a sound look, they would not have been deceived by their strength. Al-Qurtubi sets the reasoning out as a short proof: the servant is able only through Allah's making him able, iqdar, so Allah is the more able. At-Tabari folds the gift into the verse. He who created them and gave them what He gave of great build and fierce grip is stronger, so they should have feared His punishment and His assault.",
            "bn": "সা'দী বলেন, আল্লাহ তাদের জবাব দিয়েছেন এমন কথায়, যা সবাই জানে। তিনি সৃষ্টি না করলে তাদের অস্তিত্বই থাকত না। নিজেদের অবস্থার দিকে ঠিকভাবে তাকালে তারা নিজেদের শক্তি দেখে ধোঁকা খেত না। কুরতুবী যুক্তিটা সাজান ছোট এক প্রমাণের মতো: বান্দা কিছু করতে পারে কেবল আল্লাহ তাকে সক্ষম করেন বলে, ইকদার। কাজেই আল্লাহই বেশি সক্ষম। তাবারী দানের কথাটা আয়াতের ভেতরে জুড়ে দেন। যিনি তাদের সৃষ্টি করেছেন, আর বিশাল দেহ ও কঠিন পাকড়াওয়ের শক্তি দিয়েছেন, তিনিই বেশি শক্তিশালী। তাই তাঁর শাস্তি আর তাঁর আঘাতকে তাদের ভয় করা উচিত ছিল।"
          },
          {
            "en": "Ibn Kathir turns the question back on those who asked it. Do they not reflect, he says, on whom they are facing in open enmity? He is the Magnificent, al-'Azim, who created things and set in them the powers that carry them, and His seizing is severe. He then cites 51:47: and the heaven We constructed with strength, and indeed, We are its expander. The proof he reaches for is the building of the sky. As-Sa'di adds a line that leads into the next verse: Allah punished them with a punishment suited to the strength by which they had been deceived. The wind itself belongs to 41:16.",
            "bn": "ইবন কাসীর প্রশ্নটা ঘুরিয়ে দেন প্রশ্নকারীদের দিকেই। তিনি বলেন, তারা কি ভেবে দেখে না, প্রকাশ্য শত্রুতা নিয়ে কার মুখোমুখি দাঁড়িয়েছে? তিনি মহান, যিনি সব কিছু সৃষ্টি করেছেন আর প্রতিটির ভেতরে বহন করার শক্তি দিয়েছেন। তাঁর পাকড়াও বড় কঠিন। এরপর তিনি ৫১:৪৭ আয়াত আনেন: আর আকাশ আমি নির্মাণ করেছি শক্তি দিয়ে, আর আমিই তার প্রসারণকারী। প্রমাণ হিসেবে তিনি বেছে নেন আকাশের নির্মাণ। সা'দী একটি বাক্য যোগ করেন, যা পরের আয়াতের দিকে নিয়ে যায়: যে শক্তি দেখে তারা ধোঁকা খেয়েছিল, আল্লাহ তাদের শাস্তি দিলেন সেই শক্তির উপযোগী করে। ঝড়ের বিবরণ অবশ্য ৪১:১৬ আয়াতের বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Proofs, Arguments or Miracles",
          "bn": "দলিল, যুক্তি না মুজিযা"
        },
        "p": [
          {
            "en": "Wa-kanu bi-ayatina yajhadun: and they kept rejecting Our signs. Until now the verse has spoken of Allah by name, in the third person; here it speaks in the first person plural, ayatina, Our signs. The form kanu yajhadun, a past 'were' with a present-tense verb, describes something they went on doing, not a single refusal. At-Tabari and al-Muyassar gloss the signs in the same words, Our proofs and Our arguments, adillatuna wa-hujajuna. At-Tabari adds 'against them': these were proofs that stood against 'Ad.",
            "bn": "ওয়া কানূ বি-আয়াতিনা ইয়াজহাদূন: আর তারা আমার নিদর্শনগুলো অস্বীকার করেই চলছিল। এ পর্যন্ত আয়াত আল্লাহর কথা বলেছে নাম ধরে, যেন তাঁর সম্পর্কে অন্য কেউ বলছে। এখানে কথা বলছেন আল্লাহ নিজেই, বহুবচনের সর্বনামে: আয়াতিনা, আমার নিদর্শন। কানূ ইয়াজহাদূন গঠনে অতীতের 'কানূ'-র সঙ্গে বর্তমান কালের ক্রিয়া বসেছে। এতে বোঝায় একবারের অস্বীকার নয়, এটা ছিল তাদের চলমান অভ্যাস। তাবারী আর মুয়াসসার নিদর্শনের ব্যাখ্যা দেন একই শব্দে: আমার দলিল ও আমার যুক্তি, আদিল্লাতুনা ওয়া হুজাজুনা। তাবারী যোগ করেন 'তাদের বিরুদ্ধে', অর্থাৎ এসব দলিল দাঁড়িয়ে ছিল 'আদের বিপক্ষে।"
          },
          {
            "en": "Al-Qurtubi gives the word a narrower sense: bi-mu'jizatina yakfurun, they disbelieved in Our miracles. The difference is real, though small. In at-Tabari's reading the signs are every proof set before them; in al-Qurtubi's, the miracles that came with their messenger. As-Sa'di puts the rejection before the arrogance, opening his comment on 'Ad with their disbelief in Allah, their denial of His signs and their disbelief in His messengers, and only then describing their oppression. At-Tabari likewise ties the fear they should have felt to their disbelief in Him and their denial of His messengers.",
            "bn": "কুরতুবী শব্দটার অর্থ একটু সরু করে আনেন: বি-মু'জিযাতিনা ইয়াকফুরূন, তারা আমার মুজিযাগুলো অবিশ্বাস করত। পার্থক্যটা ছোট, কিন্তু সত্যিকারের। তাবারীর ব্যাখ্যায় নিদর্শন মানে তাদের সামনে রাখা সব প্রমাণ। কুরতুবীর ব্যাখ্যায় তাদের রসূলের সঙ্গে আসা মুজিযা। সা'দী অস্বীকারের কথা আনেন অহংকারের আগেই। 'আদের আলোচনা তিনি শুরু করেন আল্লাহর সঙ্গে তাদের কুফরি, তাঁর নিদর্শন অস্বীকার আর তাঁর রসূলদের অমান্য করার কথা দিয়ে, তারপর বলেন তাদের জুলুমের কথা। তাবারীও তাদের যে ভয় পাওয়া উচিত ছিল, তাকে জুড়ে দেন আল্লাহর সঙ্গে কুফরি আর তাঁর রসূলদের মিথ্যা বলার সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Disdaining Truth, Belittling People",
          "bn": "সত্যকে অবজ্ঞা, মানুষকে তুচ্ছ"
        },
        "p": [
          {
            "en": "No commentary consulted here attaches a hadith or an occasion of revelation to this verse. A sound narration on pride in general, not tied to 41:15, is in Muslim's Sahih, number 91, from 'Abdullah ibn Mas'ud: the Messenger of Allah ﷺ said: \"He who has in his heart the weight of a mustard seed of pride shall not enter Paradise. A person (amongst his hearers) said: Verily a person loves that his dress should be fine, and his shoes should be fine. He (the Holy Prophet) remarked: Verily, Allah is Graceful and He loves Grace. Pride is disdaining the truth (out of self-conceit) and contempt for the people.\"",
            "bn": "এ আয়াতের জন্য দেখা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, শানে নুযূলও বলেনি। তবে অহংকার নিয়ে সাধারণভাবে একটি সহীহ বর্ণনা আছে, যদিও এসব সূত্র তাকে ৪১:১৫ আয়াতের সঙ্গে জোড়েনি। ইমাম মুসলিম তাঁর সহীহ গ্রন্থে, ৯১ নম্বরে, আবদুল্লাহ ইবন মাসঊদ (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: \"যার অন্তরে সরিষার দানা পরিমাণ অহংকার আছে, সে জান্নাতে প্রবেশ করবে না। (শ্রোতাদের মধ্যে) একজন বলল: মানুষ তো চায় তার পোশাক সুন্দর হোক, তার জুতা সুন্দর হোক। তিনি বললেন: নিশ্চয়ই আল্লাহ সুন্দর, তিনি সৌন্দর্য ভালোবাসেন। অহংকার হল (আত্মম্ভরিতায়) সত্যকে অবজ্ঞা করা আর মানুষকে তুচ্ছ জ্ঞান করা।\""
          },
          {
            "en": "The Arabic of this report has mithqal dharra, the weight of a speck, which the translation quoted renders as a mustard seed; Muslim adds no grading of his own beyond placing it in his Sahih. Its definition has two parts, batar al-haqq and ghamt an-nas: disdaining the truth and looking down on people. Set beside the verse, the two parts match what the commentators found in 'Ad, the signs they kept rejecting and the servants they rose over without right. The match is drawn here, not by the commentators, and the narration stands on its own.",
            "bn": "এ বর্ণনার আরবীতে আছে মিসকালু যাররা, অর্থাৎ এক কণার ওজন। উদ্ধৃত অনুবাদ একে বলেছে সরিষার দানা। সহীহ গ্রন্থে রাখার বাইরে ইমাম মুসলিম নিজে আলাদা কোনো মান উল্লেখ করেননি। সংজ্ঞাটির দুটি অংশ: বাতারুল হাক্ক আর গামতুন নাস, সত্যকে অবজ্ঞা করা আর মানুষকে তুচ্ছ ভাবা। আয়াতের পাশে রাখলে দুটি অংশ মিলে যায় তাফসীরকারেরা 'আদের মধ্যে যা দেখেছেন তার সঙ্গে। যে নিদর্শন তারা অস্বীকার করেই চলছিল, আর যে বান্দাদের ওপর তারা না-হক মাথা তুলেছিল। মিলটা অবশ্য এ লেখার, তাফসীরকারদের নয়। বর্ণনাটি নিজের জায়গায় স্বতন্ত্র।"
          }
        ]
      },
      {
        "h": {
          "en": "No Present-Day People in View",
          "bn": "আজকের কোনো জাতি এর লক্ষ্য নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes one people, 'Ad, the people of Hud (AS), and what they said and did: arrogance in the land without right, a boast about strength, and a steady rejection of Allah's signs. It licenses nothing against any living person or community. It gives no one standing to call a present-day nation a new 'Ad, to read a storm, earthquake or other disaster that strikes people today as their punishment, or to treat strength, height or prosperity as a mark against anyone. The judgment it reports is Allah's, about a people of the past.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি একটি জাতির কথা বলে, হূদ (আঃ)-এর কওম 'আদ, আর তারা যা বলেছে ও করেছে তার কথা: দুনিয়াতে না-হক অহংকার, শক্তি নিয়ে বড়াই, আর আল্লাহর নিদর্শন একটানা অস্বীকার। আজ বেঁচে থাকা কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আজকের কোনো জাতিকে নতুন 'আদ বলার অধিকার এটা কাউকে দেয় না। মানুষের ওপর আজ যে ঝড়, ভূমিকম্প বা অন্য দুর্যোগ আসে, তাকে তাদের শাস্তি বলে রায় দেওয়ারও না। শক্তি, উচ্চতা বা সচ্ছলতাকে কারও বিরুদ্ধে দোষের চিহ্ন ভাবারও না। আয়াত যে ফয়সালার কথা বলে, তা আল্লাহর, অতীতের এক জাতির ব্যাপারে।"
          },
          {
            "en": "What the verse leaves the reader is a question to ask inwardly. 'Ad's sentence, who is stronger than us, is seldom said aloud, but it can live in how a person meets a warning, treats a weaker colleague, or sets aside a reminder that would cost some pride. The reply in the verse works on any strength: health, wealth, office, numbers or skill were all given by the One who created their holder, and the Giver is stronger than the gift. Ibn Kathir's word for 'Ad's stance was open enmity. The opposite stance is to know where one's strength came from, and to use it only as He permits.",
            "bn": "পাঠকের জন্য আয়াতটি রেখে যায় নিজের ভেতরে করার মতো একটি প্রশ্ন। 'আদের কথাটা, আমাদের চেয়ে শক্তিশালী কে, খুব কমই কেউ মুখে বলে। কিন্তু তা বেঁচে থাকতে পারে মানুষ কীভাবে সতর্কবাণী নেয়, দুর্বল সহকর্মীর সঙ্গে কেমন আচরণ করে, কিংবা যে উপদেশ মানলে একটু অহং ছাড়তে হয় তা কীভাবে সরিয়ে রাখে, তার ভেতরে। আয়াতের জবাব যেকোনো শক্তির বেলায় খাটে। সুস্থতা, সম্পদ, পদ, লোকবল বা দক্ষতা, সবই দিয়েছেন সেই সত্তা, যিনি এসবের মালিককে সৃষ্টি করেছেন। আর দাতা দানের চেয়ে বড়। ইবন কাসীর 'আদের অবস্থানকে বলেছেন প্রকাশ্য শত্রুতা। এর উল্টো অবস্থান হল, শক্তি কোথা থেকে এসেছে তা জানা, আর তাঁর অনুমতির ভেতরেই তা ব্যবহার করা।"
          }
        ]
      }
    ]
  },
  "41:16": {
    "sections": [
      {
        "h": {
          "en": "From the Boast to the Wind",
          "bn": "দম্ভের পরে বাতাস"
        },
        "p": [
          {
            "en": "In 41:13 the Prophet ﷺ was told to warn those who turn away of a sa'iqa like the sa'iqa of 'Ad and Thamud, and 41:15 recorded 'Ad's arrogance in the land and their question, who is stronger than us? Verse 41:16 opens with fa, so: fa-arsalna 'alayhim rihan sarsaran, so We sent upon them a sarsar wind. Al-Qurtubi calls the verse the explanation of the sa'iqa that was sent upon them, and Ma'arif al-Qur'an follows him: the storm that caught 'Ad was itself a sa'iqa, named here as a wind.",
            "bn": "৪১:১৩ আয়াতে নবী ﷺ-কে বলা হয়েছিল, যারা মুখ ফিরিয়ে নেয় তাদের ‘আদ ও সামূদের সা‘ইকার মতো এক সা‘ইকার ভয় দেখাতে। ৪১:১৫ আয়াত জানিয়েছে দুনিয়াতে ‘আদের না-হক অহংকারের কথা, আর তাদের সেই প্রশ্ন: শক্তিতে আমাদের চেয়ে বড় কে? ৪১:১৬ শুরু হয় ‘ফা’ দিয়ে, যার অর্থ অতঃপর: ফাআরসালনা ‘আলাইহিম রীহান সারসারান, তাই আমি তাদের উপর পাঠালাম সারসার বাতাস। কুরতুবী বলেন, তাদের উপর পাঠানো সেই সা‘ইকার ব্যাখ্যা এই আয়াত। মাআরিফুল কুরআনও তাঁর পথ ধরে: যে ঝড় ‘আদকে গ্রাস করেছিল, সেটাই ছিল সা‘ইকা, আর এখানে তার নাম বাতাস।"
          },
          {
            "en": "Ibn Kathir gives the link in his own words. 'Ad, he writes, challenged the Compeller with enmity, denied His signs and disobeyed His messenger, and for this Allah said: so We sent upon them a sarsar wind. The rest of the verse moves in four steps: the wind, the days through which it blew, its purpose, which was to make them taste the punishment of disgrace in this world, and a closing word on the Hereafter, whose punishment is more disgracing and where they will not be helped. Thamud, in 41:17, belong to the next verse.",
            "bn": "ইবন কাসীর যোগসূত্রটা নিজের ভাষায় বলেন। ‘আদ শত্রুতা নিয়ে মহাপরাক্রমশালীর মুখোমুখি দাঁড়িয়েছিল, তাঁর আয়াত অস্বীকার করেছিল, তাঁর রাসূলের নাফরমানি করেছিল। এ কারণেই আল্লাহ বললেন: তাই আমি তাদের উপর সারসার বাতাস পাঠালাম। আয়াতের বাকিটা চারটি ধাপে এগোয়। প্রথমে বাতাস। তারপর সেই দিনগুলো, যেগুলো জুড়ে বাতাস বয়েছিল। তারপর উদ্দেশ্য: দুনিয়াতেই তাদের লাঞ্ছনার শাস্তির স্বাদ দেওয়া। শেষে আখিরাতের কথা, যার শাস্তি আরও লাঞ্ছনাকর, আর যেখানে তারা কোনো সাহায্য পাবে না। ৪১:১৭ আয়াতের সামূদ পরের আয়াতের প্রসঙ্গ।"
          }
        ]
      },
      {
        "h": {
          "en": "Sarsar in Three Glosses",
          "bn": "সারসারের তিন অর্থ"
        },
        "p": [
          {
            "en": "What kind of wind was sarsar? At-Tabari reports that the people of interpretation differed. Mujahid, through two chains, said severe, and in one of them, severe in its samum against them. Qatada, through two chains, said cold. As-Suddi said cold and with a sound, and ad-Dahhak said a wind with intense cold in it. At-Tabari then names the saying he holds nearer the mark, and it is Mujahid's: sarsar, he argues, is the sound of the wind when it blows hard and is heard, like someone saying sarar.",
            "bn": "সারসার কেমন বাতাস? তাবারী জানান, ব্যাখ্যাকারদের মধ্যে মতভেদ ছিল। মুজাহিদ দুটি সনদে বলেছেন: প্রচণ্ড। একটিতে আছে: তাদের উপর প্রচণ্ড সামূম নিয়ে। কাতাদা দুটি সনদে বলেছেন: ঠান্ডা। সুদ্দী বলেছেন: ঠান্ডা, সঙ্গে আওয়াজ। দাহহাক বলেছেন: এমন বাতাস, যাতে আছে তীব্র শীত। এরপর তাবারী জানান, তাঁর কাছে কোন মত বেশি সঠিক। সেটা মুজাহিদের মত। তাঁর যুক্তি হলো, সারসার আসলে বাতাসের সেই আওয়াজ, যা জোরে বইলে কানে আসে, যেন কেউ বলছে সারার।"
          },
          {
            "en": "His reasoning turns on the shape of the word. Because the letter ra was repeated so often, one ra was changed to sad, as raddada became radrada, nahhaha became nahnaha and kaffafa became kafkafa. He adds that a river called Sarsar is said to have been named for the sound of the water running in it. Al-Qurtubi gives another account of the same word: it is said to come from sirr, cold, with the middle ra replaced by the word's first letter, as kubbibu became kubkibu.",
            "bn": "তাঁর যুক্তি শব্দের গড়ন নিয়ে। ‘রা’ বারবার আসায় একটি ‘রা’ বদলে ‘সাদ’ হয়েছে। যেমন রাদ্দাদা থেকে রাদরাদা, নাহহাহা থেকে নাহনাহা, কাফফাফা থেকে কাফকাফা। তিনি আরও জানান, সারসার নামে একটি নদী আছে। বলা হয়, তার বহমান পানির শব্দ থেকেই এই নাম। একই শব্দের আরেক রকম হিসাব দেন কুরতুবী। এক বর্ণনায় সারসারের মূল সির্র, অর্থাৎ ঠান্ডা। মাঝের ‘রা’-এর জায়গায় বসেছে শব্দের প্রথম অক্ষর, যেমন কুব্বিবূ থেকে কুবকিবূ।"
          },
          {
            "en": "Al-Qurtubi's list of voices is longer. Abu 'Ubayda: severe and stormy. 'Ikrima and Sa'id ibn Jubayr: intensely cold. Qatada, through Ma'mar, and 'Ata': cold, since in Arab speech sirr is cold. As-Suddi: loud, as a pen or a door is said to creak. Ibn as-Sikkit allows three roots: sirr, cold; the creak of a door; or sarra, a shout. Al-Baghawi puts the stormy, loud reading first, from sarra, and the cold reading second, under 'it is said'. Al-Muyassar joins two: intensely cold and loud.",
            "bn": "কুরতুবীর তালিকা আরও লম্বা। আবু উবায়দা: প্রচণ্ড, ঝড়ো। ইকরিমা ও সাঈদ ইবন জুবাইর: তীব্র ঠান্ডা। মা‘মারের সূত্রে কাতাদা, আর আতা: ঠান্ডা, কারণ আরবদের ভাষায় সির্র মানে ঠান্ডা। সুদ্দী: তীব্র আওয়াজের, যেমন কলম বা দরজার ক্যাঁচক্যাঁচ শব্দের বেলায় এই ধাতু আসে। ইবনুস সিক্কীত তিনটি মূলই সম্ভব মনে করেন: সির্র বা ঠান্ডা, দরজার ক্যাঁচক্যাঁচ, অথবা সাররা বা চিৎকার। বাগাভী আগে আনেন ঝড়ো, তীব্র আওয়াজের অর্থ, সাররা থেকে। ঠান্ডার অর্থ আসে পরে, ‘বলা হয়’ কথাটি জুড়ে। মুয়াসসার দুটি অর্থ মিলিয়েছে: তীব্র ঠান্ডা, উঁচু আওয়াজ।"
          }
        ]
      },
      {
        "h": {
          "en": "Strength Met in Its Own Kind",
          "bn": "শক্তির জবাব শক্তিতে"
        },
        "p": [
          {
            "en": "Ibn Kathir does not choose among the glosses. He lists them, blowing hard, cold, having a sound, and then says the truth is that the wind had every one of these qualities. It was severe and strong, so that their punishment would be of the same kind as the strength by which they had been deceived. It was cold, intensely so, as in 69:6, bi-rihin sarsarin 'atiya, which he glosses as cold and severe. And it had a disturbing sound, the sound for which, he notes, a well-known river in the eastern lands was named Sarsar.",
            "bn": "ইবন কাসীর এই অর্থগুলোর কোনো একটিকে বেছে নেন না। তিনি সবগুলো উল্লেখ করেন: জোরে বয়ে যাওয়া, ঠান্ডা, আওয়াজওয়ালা। তারপর বলেন, সত্য হলো বাতাসটির মধ্যে এর সবই ছিল। সেটা ছিল প্রচণ্ড ও শক্তিশালী, যাতে তাদের শাস্তি হয় সেই জাতের, যে শক্তি নিয়ে তারা ধোঁকায় পড়েছিল। সেটা ছিল ঠান্ডা, ভীষণ ঠান্ডা, যেমন ৬৯:৬ আয়াতে আছে: বিরীহিন সারসারিন ‘আতিয়া। এর অর্থ তিনি করেন ঠান্ডা ও প্রচণ্ড। আর তাতে ছিল বিকট আওয়াজ। তিনি জানান, পূর্বাঞ্চলের এক প্রসিদ্ধ নদীর নামও সারসার, তার স্রোতের জোরালো শব্দের কারণে।"
          },
          {
            "en": "As-Sa'di holds force and noise together: a mighty wind, from its strength and severity, with a disturbing sound like crashing thunder. So the glosses gather around three qualities, intensely cold, loud or roaring, and violent, and the commentators weigh them differently. At-Tabari prefers Mujahid's 'severe', which he explains through the sound of a hard-blowing wind; Ibn Kathir takes all three at once; al-Muyassar names the cold and the sound. Ibn Kathir's remark on the kind of the punishment is his own, and it sits beside 41:15, where 'Ad asked who was stronger than them.",
            "bn": "সা'দী শক্তি আর শব্দ একসঙ্গে ধরেন: বিশাল এক বাতাস, তার জোর আর প্রচণ্ডতার কারণে। তার আওয়াজ ছিল ভয়ংকর, গর্জে ওঠা বজ্রের মতো। ফলে অর্থগুলো জড়ো হয় তিনটি গুণের চারপাশে: তীব্র ঠান্ডা, গর্জন বা উঁচু আওয়াজ, আর প্রচণ্ডতা। তাফসীরকারেরা এগুলোকে ভিন্ন ভিন্ন ওজন দেন। তাবারী মুজাহিদের ‘প্রচণ্ড’ অর্থটি বেছে নেন, আর তা বোঝান জোরে বওয়া বাতাসের শব্দ দিয়ে। ইবন কাসীর তিনটিই একসঙ্গে নেন। মুয়াসসার বলে ঠান্ডা আর শব্দের কথা। শাস্তির জাত নিয়ে মন্তব্যটা ইবন কাসীরের নিজের। তার পাশেই আছে ৪১:১৫, যেখানে ‘আদ জানতে চেয়েছিল, তাদের চেয়ে শক্তিশালী কে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nahisat, and for Whom",
          "bn": "নাহিসাত: অশুভ কার জন্য"
        },
        "p": [
          {
            "en": "Fi ayyamin nahisatin: in days that were nahisat. At-Tabari records four readings. Ibn 'Abbas: consecutive days in which Allah sent down the punishment. Mujahid: ill-omened. Qatada, in one chain, swears to it: days, by Allah, that were ill-omened upon the people; in another, ill-omened and grim. As-Suddi: days ill-omened for them. Ibn Zayd: days of evil, a wind of evil with no good in it at all. Ad-Dahhak: severe. At-Tabari judges the ill-omened reading the soundest, because that is the known meaning of nahs in the speech of the Arabs.",
            "bn": "ফী আইয়ামিন নাহিসাতিন: নাহিসাত দিনগুলোতে। তাবারী চারটি ব্যাখ্যা উল্লেখ করেন। ইবন আব্বাস (রাঃ): পরপর আসা দিন, যেগুলোতে আল্লাহ শাস্তি নাজিল করেছিলেন। মুজাহিদ: অশুভ। কাতাদা একটি সনদে কসম খেয়ে বলেন: আল্লাহর কসম, দিনগুলো ছিল সেই জাতির জন্য অশুভ। আরেক সনদে বলেন: অশুভ ও দুর্ভাগা। সুদ্দী: তাদের জন্য অশুভ দিন। ইবন যায়দ: অনিষ্টের দিন, অনিষ্টের বাতাস, যাতে কোনো কল্যাণ নেই। দাহহাক: কঠিন। তাবারীর মতে অশুভ অর্থটিই সবচেয়ে সঠিক, কারণ আরবদের ভাষায় নাহস শব্দের পরিচিত অর্থ এটাই।"
          },
          {
            "en": "Al-Qurtubi has Mujahid and Qatada for ill-omened, Ibn 'Abbas and 'Atiyya for consecutive, ad-Dahhak for severe, and adds two more: cold, reported by an-Naqqash, and dusty, reported by Ibn 'Isa. Al-Baghawi's gloss is grim and ill-omened, bearing misfortunes. Ibn Kathir reads the word as consecutive, and through 54:19, fi yawmi nahsin mustamirr, explains that they were first struck on a day that was ill-omened for them, and that this ill omen stayed with them until they were wiped out to the last.",
            "bn": "কুরতুবী অশুভ অর্থের জন্য মুজাহিদ ও কাতাদার নাম নেন, পরপর অর্থের জন্য ইবন আব্বাস (রাঃ) ও আতিয়্যার, কঠিন অর্থের জন্য দাহহাকের। তিনি আরও দুটি মত যোগ করেন: নাক্কাশের বর্ণনায় ঠান্ডা, ইবন ঈসার বর্ণনায় ধুলোভরা। বাগাভীর ব্যাখ্যা: দুর্ভাগা, অশুভ, দুর্দশায় ভরা। ইবন কাসীর শব্দটিকে পড়েন পরপর অর্থে। ৫৪:১৯ আয়াতের ফী ইয়াওমি নাহসিম মুস্তামির্র ধরে তিনি বোঝান, শাস্তি শুরু হয়েছিল এমন এক দিনে, যা তাদের জন্য অশুভ ছিল। তারপর সেই অশুভ তাদের সঙ্গেই লেগে থাকে, যতক্ষণ না শেষ মানুষটিও ধ্বংস হয়।"
          },
          {
            "en": "The word is also recited two ways. At-Tabari reports that most reciters of the cities read nahisat, with a vowel on the ha, while Nafi' and Abu 'Amr read nahsat, with the ha silent; al-Baghawi adds Ibn Kathir the reciter and Ya'qub to the second group. Abu 'Amr argued from yawmi nahsin in 54:19. Al-Qurtubi reports that Abu Hatim chose his reading and Abu 'Ubayd chose the other. At-Tabari's own verdict is that both are well-known readings with one meaning, since nahs and nahis are two known forms of the word.",
            "bn": "শব্দটির তিলাওয়াতও দুই রকম। তাবারী জানান, বিভিন্ন শহরের অধিকাংশ কারী পড়েছেন নাহিসাত, ‘হা’-তে যের দিয়ে। নাফি‘ ও আবু আমর পড়েছেন নাহসাত, ‘হা’ সাকিন রেখে। বাগাভী দ্বিতীয় দলে কারী ইবন কাসীর ও ইয়াকূবকেও রাখেন। আবু আমর দলিল দিতেন ৫৪:১৯ আয়াতের ইয়াওমি নাহসিন থেকে। কুরতুবী জানান, আবু হাতিম তাঁর কিরাআত বেছে নেন, আর আবু উবায়দ বেছে নেন অন্যটি। তাবারীর নিজের রায় হলো, দুটোই প্রসিদ্ধ কিরাআত, অর্থ একই। কারণ নাহস ও নাহিস, শব্দটির দুটো রূপই আরবিতে পরিচিত।"
          }
        ]
      },
      {
        "h": {
          "en": "No Day Unlucky in Itself",
          "bn": "কোনো দিন নিজে অশুভ নয়"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an stops on this phrase to head off a misreading. It states that it is established by the principles of Islam and the ahadith of the Prophet ﷺ that no day or night is in itself unlucky or ill-omened. The days of the windstorm over 'Ad are called unlucky, it explains, because those days had become ill-omened for them through their own misdeeds, and this does not mean they were ill-omened for everybody. It cites al-Mazhari and Bayan al-Qur'an for the point.",
            "bn": "মাআরিফুল কুরআন এই শব্দে থেমে একটি ভুল বোঝাবুঝির পথ আগেই বন্ধ করে। সেখানে বলা হয়েছে, ইসলামের মূলনীতি ও নবী ﷺ-এর হাদিস থেকে প্রতিষ্ঠিত যে, কোনো দিন বা রাত নিজে অশুভ বা অলক্ষুণে নয়। ‘আদের উপর ঝড়ের দিনগুলোকে অশুভ বলা হয়েছে, কারণ তাদের নিজেদের মন্দ কাজের ফলে দিনগুলো তাদের জন্য অশুভ হয়ে গিয়েছিল। এর মানে এই নয় যে, দিনগুলো সবার জন্য অশুভ ছিল। এ কথার সূত্র হিসেবে মাআরিফ মাযহারী ও বায়ানুল কুরআনের নাম নেয়।"
          },
          {
            "en": "Read the glosses again and the same qualifier is there. As-Suddi says ill-omened for them, 'alayhim. Qatada says ill-omened upon the people. Al-Muyassar writes days ill-omened for them, and Ibn Kathir a day that was ill-omened for them. The phrase speaks of what those days were to 'Ad, with the wind sent upon them, and gives no ground for marking a weekday or a date as unlucky. Ma'arif refers the wider question, whether anything can be ill-omened by its nature, to its author's Ahkam al-Qur'an, which was not consulted here.",
            "bn": "অর্থগুলো আবার পড়ুন, দেখবেন সবগুলোতে একই কথা জুড়ে আছে: তাদের জন্য। সুদ্দী বলেন: তাদের জন্য অশুভ, ‘আলাইহিম। কাতাদা বলেন: সেই জাতির জন্য অশুভ। মুয়াসসার লেখে: তাদের জন্য অশুভ দিন। ইবন কাসীর লেখেন: এমন দিন, যা তাদের জন্য অশুভ ছিল। অর্থাৎ কথাটা ‘আদকে নিয়ে: তাদের উপর যখন বাতাস পাঠানো হলো, সেই দিনগুলো তাদের জন্য কী ছিল। সপ্তাহের কোনো বার বা কোনো তারিখকে অশুভ ধরার ভিত্তি এখানে নেই। কোনো কিছু স্বভাবগতভাবেই অশুভ হতে পারে কি না, এই বড় প্রশ্নের জন্য মাআরিফ পাঠককে পাঠায় লেখকের নিজের বই আহকামুল কুরআনে। সে বই এখানে দেখা হয়নি।"
          },
          {
            "en": "How long the wind lasted, this verse does not say. Ibn Kathir and as-Sa'di both bring in 69:7, sakhkharaha 'alayhim sab'a layalin wa thamaniyata ayyamin husuma: He imposed it on them for seven nights and eight days in succession. As-Sa'di quotes the rest of that verse, the people lying felled as though they were hollow trunks of palm trees, and adds that it destroyed them until nothing of them could be seen but their dwellings. Al-Baghawi and al-Qurtubi report from ad-Dahhak that Allah had held back the rain from them for three years, while the winds kept blowing without rain.",
            "bn": "বাতাস কত দিন চলেছিল, এ আয়াত তা বলে না। ইবন কাসীর ও সা'দী দুজনেই ৬৯:৭ আয়াত টেনে আনেন: সাখখারাহা ‘আলাইহিম সাব‘আ লায়ালিন ওয়া সামানিয়াতা আইয়ামিন হুসূমা। তিনি তা তাদের উপর চাপিয়ে রেখেছিলেন একটানা সাতটি রাত ও আটটি দিন। সা'দী সেই আয়াতের বাকি অংশও উদ্ধৃত করেন: লোকগুলো সেখানে পড়ে আছে, যেন খেজুর গাছের ফাঁপা কাণ্ড। তিনি আরও বলেন, বাতাস তাদের এমনভাবে ধ্বংস করল যে, তাদের ঘরবাড়ি ছাড়া আর কিছুই দেখা যেত না। বাগাভী ও কুরতুবী দাহহাক থেকে বর্ণনা করেন, আল্লাহ টানা তিনটি বছর তাদের থেকে বৃষ্টি আটকে রেখেছিলেন, আর বৃষ্টি ছাড়াই বাতাস বইতে থাকত।"
          }
        ]
      },
      {
        "h": {
          "en": "Tasted Here, Worse There",
          "bn": "এখানে স্বাদ, সেখানে আরও কঠিন"
        },
        "p": [
          {
            "en": "Li-nudhiqahum 'adhaba l-khizyi fi l-hayati d-dunya: to make them taste the punishment of disgrace in the life of this world. The commentators gloss khizy with words of abasement. Al-Muyassar has the punishment of dhull and hawan, humiliation and contempt; al-Baghawi has hun and dhull. As-Sa'di explains it as the disgrace by which they were shamed and exposed among the creation. Al-Qurtubi reads the lam as purpose, so that We might make them taste it, and names the means: the barren wind, the phrase of 51:41.",
            "bn": "লিনুযীকাহুম ‘আযাবাল খিযয়ি ফিল হায়াতিদ দুনইয়া: যাতে দুনিয়ার জীবনে তাদের লাঞ্ছনার শাস্তির স্বাদ দিই। তাফসীরকারেরা খিযয়ের অর্থ করেন অপমান বোঝানো শব্দ দিয়ে। মুয়াসসার বলে যিল্লত ও হাওয়ানের শাস্তি, অর্থাৎ অপমান ও হেয়তা। বাগাভী বলেন হূন ও যিল্লত। সা'দীর ব্যাখ্যায় এ সেই লাঞ্ছনা, যাতে তারা গোটা সৃষ্টির সামনে অপদস্থ ও বেআব্রু হয়েছিল। কুরতুবী ‘লাম’-কে উদ্দেশ্য অর্থে পড়েন: যাতে আমি তাদের স্বাদ দিই। মাধ্যমটিও তিনি বলে দেন: বন্ধ্যা বাতাস, ৫১:৪১ আয়াতের শব্দে।"
          },
          {
            "en": "Wa-la-'adhabu l-akhirati akhza: and the punishment of the Hereafter is more disgracing. Al-Baghawi glosses akhza as more severe in abasement, al-Muyassar as more severe in humiliation and contempt, and Ibn Kathir as more severe in disgrace for them. At-Tabari has it as Our punishing them in the Hereafter is more disgracing for them, harsher in abasement and humbling. Al-Qurtubi says greater and more severe. Ibn Kathir draws the halves together: the disgrace of this world was joined, for them, to the punishment of the Hereafter.",
            "bn": "ওয়ালা‘আযাবুল আখিরাতি আখযা: আর আখিরাতের শাস্তি আরও লাঞ্ছনাকর। বাগাভী আখযার অর্থ করেন অপমানে আরও কঠিন। মুয়াসসার বলে অপমান ও হেয়তায় আরও কঠিন। ইবন কাসীর বলেন, তাদের জন্য লাঞ্ছনায় আরও কঠিন। তাবারীর ভাষায়, আখিরাতে আমার দেওয়া শাস্তি তাদের জন্য আরও লাঞ্ছনাকর, অপমান আর হীনতায় আরও কঠোর। কুরতুবী বলেন, আরও বড়, আরও কঠিন। ইবন কাসীর দুই অংশকে এক সুতোয় গাঁথেন: দুনিয়ার লাঞ্ছনা তাদের বেলায় গিয়ে মিশেছে আখিরাতের শাস্তির সঙ্গে।"
          },
          {
            "en": "Wa-hum la yunsarun: and they will not be helped. At-Tabari makes the subject 'Ad and the scene the Day of Resurrection: when Allah punishes them, there will be no helper against Him to rescue them or take their side. Ibn Kathir reads it of the Hereafter, just as they were not helped in this world. Al-Muyassar names the help denied: no one will keep the punishment away from them. As-Sa'di says they will not be shielded from Allah's punishment, nor can they benefit themselves. The boast of 41:15 ends with no helper at all.",
            "bn": "ওয়াহুম লা ইউনসারূন: আর তাদের সাহায্য করা হবে না। তাবারী বলেন, এখানে ‘তারা’ মানে ‘আদ, আর দৃশ্যটি কিয়ামতের দিনের। আল্লাহ যখন তাদের শাস্তি দেবেন, তাঁর বিরুদ্ধে কোনো সাহায্যকারী থাকবে না, যে তাদের উদ্ধার করবে বা তাদের পক্ষ নেবে। ইবন কাসীর এটাকে আখিরাতের কথা ধরেন, ঠিক যেমন দুনিয়াতেও তারা সাহায্য পায়নি। মুয়াসসার বলে দেয় কোন সাহায্য মিলবে না: শাস্তি ঠেকিয়ে রাখার কেউ থাকবে না। সা'দী বলেন, আল্লাহর শাস্তি থেকে তাদের আড়াল করা হবে না, আর নিজেরাও নিজেদের কোনো উপকার করতে পারবে না। ৪১:১৫ আয়াতের দম্ভ শেষ হয় একজন সাহায্যকারীও না পেয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Saba and Dabur",
          "bn": "সাবা আর দাবূর"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it or gives an occasion of revelation. One narration does name the wind that destroyed 'Ad, though it is a general saying, not tied to 41:16 by these sources. Ibn 'Abbas narrates that the Prophet ﷺ said: \"I was granted victory with As-Saba and the nation of 'Ad was destroyed by Ad-Dabur (westerly wind).\" Al-Bukhari records it in his Sahih, number 1035, and adds no grading of his own.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো হাদিস জোড়েনি, নাজিলের কোনো প্রেক্ষাপটও দেয়নি। তবে একটি বর্ণনায় ‘আদকে ধ্বংসকারী বাতাসের নাম আছে। বর্ণনাটি সাধারণ, এই সূত্রগুলো একে ৪১:১৬ আয়াতের সঙ্গে যুক্ত করেনি। ইবন আব্বাস (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: \"আমাকে সাবা বাতাস দিয়ে বিজয় দেওয়া হয়েছে, আর ‘আদ জাতিকে ধ্বংস করা হয়েছে দাবূর, অর্থাৎ পশ্চিমা বাতাস দিয়ে।\" বুখারী এটি তাঁর সহীহ গ্রন্থে এনেছেন, নম্বর ১০৩৫। আলাদা কোনো মান তিনি উল্লেখ করেননি।"
          },
          {
            "en": "The narration sets two winds in one breath, one bringing help and one bringing ruin. The verse supplies what the narration leaves out: the cold, the roar, the force and the days. In neither text is the wind chance weather, for the verse says arsalna, We sent it. Neither text, though, gives the reader a key for reading the winds of today, and the last section turns to that.",
            "bn": "বর্ণনাটি এক নিঃশ্বাসে দুটি বাতাসের কথা বলে। একটি এনেছিল সাহায্য, অন্যটি ধ্বংস। বর্ণনায় যা নেই, আয়াত তা জানায়: ঠান্ডা, গর্জন, প্রচণ্ডতা আর সেই দিনগুলো। বর্ণনা হোক বা আয়াত, কোথাও বাতাসটা নিছক আকস্মিক আবহাওয়া নয়, কারণ আয়াত বলছে আরসালনা, আমি পাঠিয়েছি। তবু আজকের বাতাস দেখে কিছু পড়ে নেওয়ার চাবি এ দুটির কোনোটিই পাঠকের হাতে দেয় না। শেষ অংশে সেই কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Verdict on Anyone Now",
          "bn": "আজ কারও উপর রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks only of what it names: a wind sent on 'Ad, a people who, in 41:15, were arrogant in the land without right and rejected Allah's signs. It licenses nothing against any living person or community. It gives no one standing to call a storm, flood or drought that strikes people today a punishment upon them, to brand a nation or group as a new 'Ad, or to treat a day or a date as cursed. The judgment it reports is Allah's, about one people of the past.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি শুধু সেটুকুই বর্ণনা করে, যা কুরআন বর্ণনা করেছে: ‘আদের উপর পাঠানো এক বাতাস। ৪১:১৫ আয়াত অনুযায়ী তারা দুনিয়াতে না-হক অহংকার করেছিল আর আল্লাহর আয়াত অস্বীকার করেছিল। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। আজ কোথাও ঝড়, বন্যা বা খরা হলে সেটাকে সেখানকার মানুষের শাস্তি বলে ঘোষণা করার অধিকার এ আয়াত কাউকে দেয় না। কোনো জাতি বা দলকে নতুন ‘আদ বানানোর, কিংবা কোনো দিন বা তারিখকে অভিশপ্ত ভাবারও না। এখানে যে ফয়সালার খবর, তা আল্লাহর, অতীতের একটি জাতিকে নিয়ে।"
          },
          {
            "en": "What the verse leaves the reader is a mirror. 'Ad trusted their strength, and Ibn Kathir saw the punishment come in the kind of that strength. Whatever we lean on, health, wealth, numbers or cleverness, is held on loan. The verse also weighs two disgraces and calls the second greater: being shamed before people in this life, and being disgraced in the Hereafter with no helper. A reader who fears the second more, and checks the heart for the quiet question who is stronger than me, has taken the verse where it points.",
            "bn": "পাঠকের জন্য আয়াত রেখে যায় একটি আয়না। ‘আদ ভরসা করেছিল নিজেদের শক্তির উপর, আর ইবন কাসীর দেখেছেন শাস্তি এসেছে সেই শক্তিরই জাতে। আমরা যার উপর ভর দিই, স্বাস্থ্য, সম্পদ, লোকবল বা বুদ্ধি, সবই ধার করা। আয়াত দুটি লাঞ্ছনাকে পাশাপাশি মাপে, আর দ্বিতীয়টিকে বলে বড়। একটি দুনিয়াতে মানুষের সামনে অপদস্থ হওয়া। অন্যটি আখিরাতে, যেখানে কোনো সাহায্যকারী নেই। যে পাঠক দ্বিতীয়টিকেই বেশি ভয় করেন, আর নিজের মনে খুঁজে দেখেন চুপিচুপি সেই প্রশ্নটা জাগছে কি না, আমার চেয়ে শক্তিশালী কে, তিনিই আয়াতের ইশারা ধরতে পেরেছেন।"
          }
        ]
      }
    ]
  },
  "41:17": {
    "sections": [
      {
        "h": {
          "en": "Thamud, Named Second",
          "bn": "দ্বিতীয় নামটি সামূদ"
        },
        "p": [
          {
            "en": "Two peoples were named together in 41:13, where the Prophet ﷺ is told to warn those who turn away of a sa'iqa like theirs. 'Ad were taken up first, in 41:15 and 41:16, under fa-amma 'Adun, as for 'Ad. Now the second name returns with the matching particle: wa-amma Thamudu, and as for Thamud. The verse is short, fourteen Arabic words, and it moves in four steps: We guided them; they preferred blindness; the sa'iqa seized them; all for what they used to earn.",
            "bn": "৪১:১৩ আয়াতে দুটি জাতির নাম একসঙ্গে এসেছিল। সেখানে নবী ﷺ-কে বলা হয়, যারা মুখ ফিরিয়ে নেয় তাদের ওই দুই জাতির মতো সা‘ইকার ভয় দেখাতে। ‘আদের কথা আগে বলা হয়ে গেছে, ৪১:১৫ ও ৪১:১৬ আয়াতে, ফাআম্মা ‘আদুন দিয়ে শুরু করে: আর ‘আদের ব্যাপার হলো। এবার দ্বিতীয় নামটি ফিরে আসে সেই একই জোড়া অব্যয় নিয়ে: ওয়া আম্মা সামূদু, আর সামূদের ব্যাপার হলো। আয়াতটি ছোট, আরবিতে চৌদ্দটি শব্দ। এগোয় চারটি ধাপে। আমি তাদের পথ দেখালাম। তারা অন্ধত্ব পছন্দ করল। সা‘ইকা তাদের পাকড়াও করল। আর সবই তাদের কামাইয়ের কারণে।"
          },
          {
            "en": "As-Sa'di says who they were: the well-known tribe who lived in al-Hijr and the country around it, to whom Allah sent Salih (AS) to call them to the tawhid of their Lord and to forbid them shirk. Allah gave them the she-camel as a great sign. She had her turn at the water and they had theirs, each on a known day; on her day they drank her milk, and on theirs they drank the water. They spent nothing on her, for she grazed on Allah's earth. The Muyassar names them simply as the people of Salih.",
            "bn": "তারা কারা, সা'দী তা জানান। সামূদ সেই পরিচিত গোত্র, যারা হিজর ও তার আশপাশের এলাকায় থাকত। আল্লাহ তাদের কাছে সালিহ (আঃ)-কে পাঠিয়েছিলেন। তিনি তাদের ডাকতেন রবের তাওহীদের দিকে, আর শিরক করতে নিষেধ করতেন। আল্লাহ তাদের দিয়েছিলেন উটনী, এক মহা নিদর্শন। পানির পালা ভাগ করা ছিল, নির্দিষ্ট দিনে উটনীর পালা, আরেক দিনে তাদের। উটনীর দিনে তারা তার দুধ পান করত, নিজেদের দিনে পানি। তার জন্য তাদের কিছুই খরচ করতে হতো না, সে আল্লাহর জমিনে চরে খেত। মুয়াসসার শুধু এটুকু বলে: সামূদ, সালিহের কওম।"
          }
        ]
      },
      {
        "h": {
          "en": "Made Clear, Called, Pointed",
          "bn": "স্পষ্ট করা, ডাকা, চেনানো"
        },
        "p": [
          {
            "en": "Fa-hadaynahum: so We guided them. Ibn Kathir gathers the early glosses in a single line: Ibn 'Abbas, Abu l-'Aliyah, Sa'id ibn Jubayr, Qatada, as-Suddi and Ibn Zayd all said bayyanna lahum, We made it clear to them. Ath-Thawri, he adds, said da'awnahum, We called them. Al-Baghawi gives that same 'We called them' from Mujahid, and from Ibn 'Abbas, We made clear to them the way of guidance. A further reading he introduces with 'it is said': We pointed them to good and to evil, like the verse 'We guided him to the way' (76:3).",
            "bn": "ফাহাদাইনাহুম: আমি তাদের পথ দেখিয়েছিলাম। প্রথম যুগের ব্যাখ্যাগুলো ইবন কাসীর এক বাক্যে জড়ো করেন। ইবন আব্বাস, আবুল আলিয়া, সাঈদ ইবন জুবাইর, কাতাদা, সুদ্দী ও ইবন যায়দ সবাই বলেছেন: বাইয়ান্না লাহুম, আমি তাদের কাছে স্পষ্ট করে দিয়েছিলাম। তিনি আরও জানান, সাওরীর ব্যাখ্যা ছিল দা‘আওনাহুম, আমি তাদের ডেকেছিলাম। বাগাভী ‘ডেকেছিলাম’ অর্থটি আনেন মুজাহিদের নামে। ইবন আব্বাসের নামে আনেন: আমি তাদের সামনে হিদায়াতের পথ স্পষ্ট করেছিলাম। আরেকটি ব্যাখ্যা তিনি আনেন ‘বলা হয়’ বলে: আমি তাদের ভালো ও মন্দ চিনিয়ে দিয়েছিলাম। যেমন অন্য আয়াতে আছে: আমি তাকে পথ দেখিয়ে দিয়েছি (৭৬:৩)।"
          },
          {
            "en": "At-Tabari's own gloss is fuller: We made clear to them the way of truth and the road of right conduct, the same words the Muyassar uses. He then gives the early authorities with their chains. Ibn 'Abbas, through 'Ali ibn Abi Talhah, says: We made it clear to them. Qatada, in one report, says: We made clear to them the way of good and of evil; as-Suddi says: We made it clear to them. Ibn Zayd spells it out in three steps: We taught them guidance and misguidance, forbade them to follow misguidance, and commanded them to follow guidance.",
            "bn": "তাবারী নিজের ভাষায় আরেকটু খুলে বলেন: আমি তাদের সামনে সত্যের পথ আর সঠিক চলার রাস্তা স্পষ্ট করে দিয়েছিলাম। মুয়াসসারেও ঠিক এই কথাগুলো আছে। এরপর তিনি সনদসহ প্রথম যুগের মনীষীদের কথা আনেন। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস বলেন: আমি তাদের কাছে স্পষ্ট করেছিলাম। কাতাদার একটি বর্ণনায় আছে: আমি তাদের সামনে ভালো ও মন্দের পথ স্পষ্ট করেছিলাম। সুদ্দীও বলেন: স্পষ্ট করেছিলাম। ইবন যায়দ ব্যাপারটা তিনটি ধাপে ভেঙে বলেন। আমি তাদের হিদায়াত ও গোমরাহি দুটোই জানিয়েছিলাম। গোমরাহির পেছনে চলতে নিষেধ করেছিলাম। আর হিদায়াতের পথে চলতে আদেশ করেছিলাম।"
          },
          {
            "en": "Al-Qurtubi gives the same from Ibn 'Abbas and others: We made clear to them guidance and misguidance. Through a second chain, at-Tabari carries a report from Ibn 'Abbas with a different emphasis: Allah sent messengers to them with the guidance, and they preferred blindness over guidance. The plural is worth noticing. At-Tabari, on the last words of the verse, speaks of their denying His messengers, and the Muyassar does the same, while 41:14 had described the messengers coming to them from before them and from behind them.",
            "bn": "কুরতুবীও ইবন আব্বাস ও অন্যদের সূত্রে একই কথা আনেন: আমি তাদের সামনে হিদায়াত ও গোমরাহি স্পষ্ট করেছিলাম। তাবারী আরেকটি সনদে ইবন আব্বাসের এমন এক বর্ণনা আনেন, যার জোর একটু অন্য জায়গায়। আল্লাহ তাদের কাছে হিদায়াত দিয়ে রাসূলদের পাঠিয়েছিলেন, আর তারা হিদায়াতের চেয়ে অন্ধত্বকে বেশি পছন্দ করেছিল। বহুবচনটা খেয়াল করার মতো। আয়াতের শেষ অংশের ব্যাখ্যায় তাবারী বলেন তাঁর রাসূলদের মিথ্যা বলার কথা, মুয়াসসারও তাই বলে। আর ৪১:১৪ আয়াত আগেই জানিয়েছিল, রাসূলরা তাদের কাছে এসেছিলেন সামনে থেকে, পেছন থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sign Seen by All",
          "bn": "সবার চোখে দেখা নিদর্শন"
        },
        "p": [
          {
            "en": "Every destroyed nation had been shown the way, so why does this verse attach guidance to Thamud in particular? As-Sa'di takes up the question himself. All the nations that were destroyed, he says, had the proof established against them and had received clear explanation. Thamud are named here because their sign was dazzling, seen by their young and their old, their men and their women: a sign that could be seen with the eyes. For that reason Allah singled them out with added explanation and guidance.",
            "bn": "ধ্বংস হওয়া প্রতিটি জাতিকেই তো পথ দেখানো হয়েছিল। তাহলে এ আয়াত বিশেষ করে সামূদের সঙ্গে হিদায়াতের কথা জুড়ল কেন? প্রশ্নটা সা'দী নিজেই তোলেন। তাঁর কথায়, যত জাতি ধ্বংস হয়েছে, সবার বিরুদ্ধেই প্রমাণ প্রতিষ্ঠিত হয়েছিল, সবাই স্পষ্ট বর্ণনা পেয়েছিল। তবু এখানে আলাদা করে সামূদের নাম আসার কারণ তাদের নিদর্শন। সেটা ছিল চোখ ধাঁধানো, তাদের ছোট-বড়, নারী-পুরুষ সবাই তা দেখেছিল। নিদর্শনটা ছিল চোখে দেখার জিনিস। এ কারণেই আল্লাহ বাড়তি বর্ণনা ও হিদায়াত দিয়ে তাদের আলাদা করেছেন।"
          },
          {
            "en": "Ibn Kathir names the means. We showed them, he writes, made it clear to them and set the truth out plainly for them on the tongue of their prophet Salih (AS); but they opposed him, denied him and hamstrung the she-camel of Allah, which He had made a sign and a token of their prophet's truthfulness. At-Tabari, while discussing how the name Thamud is read, quotes in passing another verse that calls the camel a visible sign (17:59). The guidance came, then, by two routes at once: a messenger's words, and a sign set before the eyes.",
            "bn": "কোন পথে সেই হিদায়াত এসেছিল, ইবন কাসীর তা বলেন। আমি তাদের দেখিয়েছিলাম, স্পষ্ট করেছিলাম, তাদের নবী সালিহ (আঃ)-এর মুখ দিয়ে সত্যকে খোলাখুলি তুলে ধরেছিলাম। কিন্তু তারা তাঁর বিরোধিতা করল, তাঁকে মিথ্যাবাদী বলল, আর আল্লাহর উটনীর পায়ের রগ কেটে দিল। অথচ আল্লাহ সেই উটনীকে বানিয়েছিলেন তাদের নবীর সত্যবাদিতার নিদর্শন ও আলামত। সামূদ নামটি কীভাবে পড়া হয়, সে আলোচনায় তাবারী প্রসঙ্গক্রমে আরেকটি আয়াত উদ্ধৃত করেন, যেখানে উটনীকে বলা হয়েছে চোখে দেখার মতো নিদর্শন (১৭:৫৯)। তাহলে হিদায়াত এসেছিল একসঙ্গে দুই পথে: রাসূলের মুখের কথায়, আর চোখের সামনে রাখা নিদর্শনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Guidance That Was Refused",
          "bn": "যে হিদায়াত ফিরিয়ে দেওয়া হলো"
        },
        "p": [
          {
            "en": "As-Sa'di names the kind of guidance meant: hidayat bayan, the guidance of explanation. The glosses gathered above point the same way: a road was made plain, a call was made, good and evil were told apart. Then the next word of the verse reports a people turning away from what they had been shown, and the fa that joins the clauses fixes the order. The showing came first, and the preferring followed it. Whatever Thamud did with the road, it had not been hidden from them.",
            "bn": "এখানে কোন হিদায়াতের কথা, সা'দী তার নাম দেন: হিদায়াতে বায়ান, অর্থাৎ বুঝিয়ে দেওয়ার হিদায়াত। ওপরের ব্যাখ্যাগুলোও একই দিকে ইশারা করে। পথ স্পষ্ট করা হয়েছিল, ডাক দেওয়া হয়েছিল, ভালো আর মন্দ আলাদা করে চেনানো হয়েছিল। তারপর আয়াতের ঠিক পরের শব্দটি জানায়, যা দেখানো হয়েছিল তা থেকে তারা মুখ ফিরিয়ে নিল। দুই অংশের মাঝের ‘ফা’ ক্রমটা বেঁধে দেয়। আগে দেখানো, তারপর অন্য কিছুকে বেশি পছন্দ করা। পথ নিয়ে সামূদ যা-ই করুক, পথটা তাদের কাছে গোপন ছিল না।"
          },
          {
            "en": "At-Tabari relays that Ibn Zayd, on the words they preferred blindness, recited 6:108 and 35:8, verses about deeds being made to seem fair, and commented that Thamud's ugly deed was made to seem fair to them. As-Sa'di says they preferred blindness out of their own wrongdoing and evil, and he ends the verse with: not as a wrong from Allah to them. How Allah's will and a people's choice meet is a question theologians have argued at length. The verse states the showing, the preference and the punishment for what was earned, and these commentators leave it there.",
            "bn": "তাবারী জানান, ‘তারা অন্ধত্ব পছন্দ করল’ কথাটির ব্যাখ্যায় ইবন যায়দ ৬:১০৮ ও ৩৫:৮ আয়াত পড়েছিলেন। দুটোতেই আছে আমলকে সুন্দর করে দেখানোর কথা। ইবন যায়দের নিজের মন্তব্য: সামূদের কাছে তাদের কুৎসিত আমলকে সুন্দর করে দেখানো হয়েছিল। অন্যদিকে সা'দী বলেন, তারা অন্ধত্ব পছন্দ করেছিল নিজেদের জুলুম আর মন্দ স্বভাবের কারণে। আয়াতের শেষে তিনি জুড়ে দেন: এটা আল্লাহর পক্ষ থেকে তাদের ওপর কোনো জুলুম ছিল না। আল্লাহর ইচ্ছা আর মানুষের বেছে নেওয়া কোথায় মেলে, এ নিয়ে আকীদার আলেমরা দীর্ঘ বিতর্ক করেছেন। আয়াতটি বলে দেখানোর কথা, পছন্দের কথা, আর কামাইয়ের বদলে শাস্তির কথা। এই তাফসীরকারেরা সেখানেই থামেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Blindness Held Dearer",
          "bn": "অন্ধত্বকেই বেশি আপন করা"
        },
        "p": [
          {
            "en": "Fa-stahabbu al-'ama 'ala al-huda: but they preferred blindness over guidance. The verb is built on hubb, love, and the commentators gloss it with a plainer word, ikhtaru, they chose. Al-Qurtubi and al-Baghawi both read it as choosing disbelief over faith. The Muyassar keeps the verse's own terms: they chose blindness over guidance. As-Sa'di unpacks both sides of the comparison: the blindness is disbelief and misguidance, and the guidance is knowledge and faith.",
            "bn": "ফাসতাহাব্বুল ‘আমা ‘আলাল হুদা: কিন্তু তারা হিদায়াতের চেয়ে অন্ধত্বকে বেশি পছন্দ করল। ক্রিয়াটির ভিত্তি হুব্ব, মানে ভালোবাসা। তাফসীরকারেরা এর ব্যাখ্যা দেন আরও সহজ শব্দে: ইখতারূ, তারা বেছে নিল। কুরতুবী ও বাগাভী দুজনেই বলেন, তারা ঈমানের বদলে কুফর বেছে নিয়েছিল। মুয়াসসার আয়াতের নিজের শব্দই রাখে: তারা হিদায়াতের বদলে অন্ধত্ব বেছে নিল। সা'দী তুলনার দুই দিকই খুলে বলেন। অন্ধত্ব মানে কুফর ও গোমরাহি, আর হিদায়াত মানে ইলম ও ঈমান।"
          },
          {
            "en": "Others name the blindness differently. Abu l-'Aliyah, in al-Qurtubi, says they chose blindness over clear explanation, setting 'ama against bayan, from the same root as the bayyanna of the early glosses. As-Suddi appears in both sources: in al-Qurtubi he says they chose disobedience over obedience, and in at-Tabari, misguidance and blindness over guidance. Ibn Zayd, in at-Tabari, says misguidance over guidance. Qatada's second report there joins the two halves of the clause: We made it clear to them, and they preferred blindness over guidance.",
            "bn": "অন্ধত্বের নাম অন্যরা অন্যভাবে দেন। কুরতুবীতে আবুল আলিয়ার কথা: তারা স্পষ্ট বর্ণনার বদলে অন্ধত্ব বেছে নিয়েছিল। এখানে ‘আমার বিপরীতে তিনি রাখেন বায়ান। প্রথম যুগের ব্যাখ্যায় হাদাইনা বোঝাতে যে বাইয়ান্না এসেছিল, শব্দটি সেই ধাতুরই। সুদ্দীর কথা দুই কিতাবেই আছে। কুরতুবীতে তিনি বলেন, তারা আনুগত্যের বদলে নাফরমানি বেছে নিয়েছিল। তাবারীতে বলেন, হিদায়াতের বদলে গোমরাহি আর অন্ধত্ব। তাবারীতে ইবন যায়দের কথাও আছে: হিদায়াতের বদলে গোমরাহি। সেখানে কাতাদার দ্বিতীয় বর্ণনা বাক্যের দুই অংশকে জুড়ে দেয়: আমি তাদের কাছে স্পষ্ট করেছিলাম, আর তারা হিদায়াতের চেয়ে অন্ধত্বকে বেশি পছন্দ করল।"
          },
          {
            "en": "At-Tabari's own wording ties the verse together. They chose blindness over the explanation I had made plain to them and the guidance I had made known to them, he writes, by taking the road of error instead; and what had been made plain was the tawhid of Allah. The people of interpretation, he adds, said much the same. Read side by side, the glosses describe a choice made by people who could see: disbelief over faith, disobedience over obedience, error over a road already shown. That is why the verse can call it a preference.",
            "bn": "তাবারী নিজের ভাষায় পুরো বাক্যটা এক সুতোয় গাঁথেন। আমি তাদের সামনে যা স্পষ্ট করেছিলাম, যে হিদায়াত চিনিয়েছিলাম, তার বদলে তারা অন্ধত্ব বেছে নিল। আর তা করল হিদায়াত ছেড়ে গোমরাহির পথ ধরে। কী স্পষ্ট করা হয়েছিল, সেটাও তিনি বলেন: আল্লাহর তাওহীদ। তাঁর কথায়, তাফসীরের আলেমরাও প্রায় এ কথাই বলেছেন। ব্যাখ্যাগুলো পাশাপাশি রাখলে দেখা যায়, এ এমন মানুষের বাছাই, যাদের দেখার ক্ষমতা ছিল। ঈমানের বদলে কুফর, আনুগত্যের বদলে নাফরমানি, দেখানো পথের বদলে ভুল পথ। এ জন্যই আয়াত একে পছন্দ বলতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Thamudu, Thamudun or Thamuda",
          "bn": "সামূদু, সামূদুন না সামূদা"
        },
        "p": [
          {
            "en": "The opening words raise a question of reading. At-Tabari reports that most readers in the cities, apart from al-A'mash and Ibn Abi Ishaq, read Thamudu in the nominative and without tanwin, taking it as the name of the nation known by it. Al-A'mash is reported to have given it tanwin throughout the Qur'an except at 17:59, because the mushaf writes it there without an alif; he took Thamud as the name of a known man or a known generation. Ibn Abi Ishaq read it in the accusative, Thamuda. Al-Qurtubi gives the accusative from al-Hasan, Ibn Abi Ishaq and others.",
            "bn": "আয়াতের প্রথম শব্দগুলোতেই কিরাআতের একটি প্রশ্ন আছে। তাবারী জানান, আ'মাশ ও ইবন আবী ইসহাক ছাড়া বিভিন্ন শহরের অধিকাংশ কারী সামূদু পড়েছেন রফ দিয়ে, তানউইন ছাড়া। কারণ শব্দটি ওই নামে পরিচিত জাতির নাম। আ'মাশ সম্পর্কে বর্ণিত আছে, তিনি পুরো কুরআনে শব্দটি তানউইন দিয়ে পড়তেন, শুধু ১৭:৫৯ আয়াত ছাড়া। সেখানে মুসহাফে শব্দটি আলিফ ছাড়া লেখা। তিনি সামূদকে ধরতেন পরিচিত এক ব্যক্তির নাম, কিংবা পরিচিত এক প্রজন্মের নাম হিসেবে। ইবন আবী ইসহাক পড়তেন নাসব দিয়ে: সামূদা। কুরতুবী নাসবের কিরাআত আনেন হাসান, ইবন আবী ইসহাক ও অন্যদের নামে।"
          },
          {
            "en": "At-Tabari grants that the accusative has a known basis in Arabic, but judges the nominative more eloquent and more correct. Amma, he argues, looks for nouns after it, and a verb does not come directly after it; nobody says wa-amma hadayna fa-Thamud, as one says wa-amma Thamudu fa-hadaynahum. A verb placed after a noun governs it only where it could also stand before it. His own choice is the nominative without tanwin: nominative for that reason, and without tanwin because the word names a nation.",
            "bn": "তাবারী মানেন, আরবিতে নাসবের একটা পরিচিত ভিত্তি আছে। তবু তাঁর বিচারে রফই বেশি বিশুদ্ধ, ব্যাকরণেও বেশি সঠিক। তাঁর যুক্তি হলো, আম্মার পরে আসে বিশেষ্য, ক্রিয়া সরাসরি তার পরে বসে না। কেউ বলে না ওয়া আম্মা হাদাইনা ফাসামূদ, যেমন বলা হয় ওয়া আম্মা সামূদু ফাহাদাইনাহুম। বিশেষ্যের পরে বসা ক্রিয়া তাকে প্রভাবিত করে কেবল তখনই, যখন ক্রিয়াটিকে বিশেষ্যের আগেও বসানো যায়। তাই তাঁর পছন্দ রফ, তানউইন ছাড়া। রফ ওই কারণে, আর তানউইন নেই কারণ শব্দটি একটি জাতির নাম।"
          }
        ]
      },
      {
        "h": {
          "en": "A Blow Whose Name Is Abasement",
          "bn": "যে আঘাতের নাম লাঞ্ছনা"
        },
        "p": [
          {
            "en": "Fa-akhadhathum sa'iqatu al-'adhabi al-hun: so the sa'iqa of the punishment of abasement seized them. Ma'arif al-Qur'an, in its note on the group 41:16 to 41:18, written about 'Ad's storm, says the word sa'iqa originally means something that renders a person unconscious, so that a thunderbolt is called by it, and so is any sudden calamity. Ibn Kathir lists what came upon Thamud: Allah sent against them a shout and a quake, humiliation and abasement, punishment and an exemplary penalty. Al-Baghawi glosses the sa'iqa of the punishment as the destruction it brought.",
            "bn": "ফাআখাযাতহুম সা‘ইকাতুল ‘আযাবিল হূন: তখন লাঞ্ছনার শাস্তির সা‘ইকা তাদের পাকড়াও করল। মাআরিফুল কুরআন ৪১:১৬ থেকে ৪১:১৮ আয়াতের সম্মিলিত আলোচনায়, ‘আদের ঝড়ের প্রসঙ্গে, বলে: সা‘ইকা শব্দের মূল অর্থ এমন কিছু, যা মানুষকে বেহুঁশ করে দেয়। এ জন্যই বজ্রপাতকে সা‘ইকা বলা হয়, আর হঠাৎ নেমে আসা যেকোনো বিপর্যয়কেও। সামূদের ওপর কী নেমেছিল, ইবন কাসীর তার তালিকা দেন। আল্লাহ তাদের ওপর পাঠালেন বিকট আওয়াজ ও ভূকম্পন, অপমান ও লাঞ্ছনা, শাস্তি ও দৃষ্টান্তমূলক সাজা। বাগাভী শাস্তির সা‘ইকার ব্যাখ্যা দেন: শাস্তির ধ্বংসলীলা।"
          },
          {
            "en": "Al-Qurtubi explains why the words are joined as they are. Al-hun, with a damma, is hawan, abasement. Sa'iqa is annexed to the punishment because it names whatever annihilates and destroys, so the phrase amounts to the destroying punishment. Al-hun is a verbal noun meaning humiliation, and humiliation is itself a punishment, so either may be made to describe the other, much as one may say 'ilm al-yaqin or al-'ilm al-yaqin, both meaning certain knowledge. Or, he adds, the sense is the punishment that carries abasement, which is also how al-Baghawi reads it.",
            "bn": "শব্দগুলো এভাবে জোড়া লাগল কেন, কুরতুবী তা বোঝান। পেশযুক্ত হূন মানে হাওয়ান, লাঞ্ছনা। শাস্তির সঙ্গে সা‘ইকাকে সম্বন্ধযুক্ত করা হয়েছে, কারণ সা‘ইকা সেই জিনিসের নাম, যা নিশ্চিহ্ন করে, ধ্বংস করে। ফলে অর্থ দাঁড়ায় ধ্বংসকারী শাস্তি। আবার হূন ক্রিয়াবাচক বিশেষ্য, যার অর্থ অপমান। অপমান নিজেই এক শাস্তি, তাই একটিকে অন্যটির বিশেষণ করা চলে। যেমন বলা যায় ‘ইলমুল ইয়াকীন, আবার আল-ইলমুল ইয়াকীন, দুটোরই মানে নিশ্চিত জ্ঞান। তিনি আরও বলেন, অর্থ এমনও হতে পারে: লাঞ্ছনাওয়ালা শাস্তি। বাগাভীও এভাবেই পড়েন।"
          },
          {
            "en": "He also allows hun to be a noun like dun, low, so that 'adhab hun means a humiliating punishment, as in 'they would not have remained in the humiliating punishment' (34:14). At-Tabari renders the clause as a destroying blow from the abasing, humiliating punishment that laid them low and disgraced them, and relays from as-Suddi that hun means hawan. A people who preferred not to see were not only destroyed; the verse names the manner of it as abasement.",
            "bn": "কুরতুবী এটাও মানেন যে হূন দূন, অর্থাৎ নিচু, শব্দের মতো একটি বিশেষ্য হতে পারে। তখন ‘আযাবে হূন মানে লাঞ্ছনাকর শাস্তি, যেমন আয়াতে আছে: তারা লাঞ্ছনাকর শাস্তিতে পড়ে থাকত না (৩৪:১৪)। তাবারী বাক্যটির অর্থ করেন এভাবে: অপমানকর, লাঞ্ছনাকর শাস্তির এক ধ্বংসকারী আঘাত তাদের শেষ করে দিল, তাদের হীন ও অপদস্থ করল। সুদ্দীর সূত্রে তিনি জানান, হূন মানে হাওয়ান। যারা না দেখাকেই বেছে নিয়েছিল, তারা শুধু ধ্বংসই হয়নি। ধ্বংসের ধরনটাকেও আয়াত নাম দিয়েছে লাঞ্ছনা।"
          }
        ]
      },
      {
        "h": {
          "en": "What They Kept Earning",
          "bn": "যা তারা কামাই করে চলেছিল"
        },
        "p": [
          {
            "en": "Bima kanu yaksibun: for what they used to earn. Al-Qurtubi names it: their denial of Salih (AS) and their hamstringing of the camel. At-Tabari reads it more widely: the sins they had earned through their disbelief in Allah before that, their opposition to Him and their denial of His messengers. Ibn Kathir says their denial and their rejection; the Muyassar, the sins they committed by disbelieving in Allah and denying His messengers. The punishment answered what they had done.",
            "bn": "বিমা কানূ ইয়াকসিবূন: তারা যা কামাই করত, তার কারণে। কুরতুবী তা নির্দিষ্ট করে বলেন: সালিহ (আঃ)-কে মিথ্যাবাদী বলা আর উটনীর পায়ের রগ কেটে দেওয়া। তাবারী এর অর্থ আরও বড় পরিসরে দেখেন। এর আগে আল্লাহর সঙ্গে কুফরি, তাঁর বিরোধিতা আর তাঁর রাসূলদের মিথ্যা বলার মধ্য দিয়ে তারা যত গুনাহ কামাই করেছিল, সবই এর ভেতরে। ইবন কাসীর বলেন: অস্বীকার আর প্রত্যাখ্যান। মুয়াসসার বলে: আল্লাহর সঙ্গে কুফরি ও তাঁর রাসূলদের মিথ্যা বলার মাধ্যমে তারা যেসব গুনাহ করত। শাস্তি এসেছিল তাদের নিজেদের কাজের জবাব হয়ে।"
          },
          {
            "en": "The next verse, 41:18, completes the scene: those who believed and used to fear Allah were saved. Ibn Kathir notes that they were saved along with their prophet Salih (AS), and that no harm reached them. None of the commentaries fetched for this verse attaches a hadith to it, so none is quoted here. And this needs saying plainly: the verse describes what happened to Thamud as the text describes it, and it licenses nothing against any living person or community.",
            "bn": "পরের আয়াত, ৪১:১৮, দৃশ্যটা পূর্ণ করে: যারা ঈমান এনেছিল আর আল্লাহকে ভয় করে চলত, তাদের বাঁচানো হয়েছিল। ইবন কাসীর জানান, তাদের নবী সালিহ (আঃ)-এর সঙ্গে তারাও রক্ষা পেয়েছিল, কোনো ক্ষতি তাদের ছুঁতে পারেনি। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানে কোনো হাদীস উদ্ধৃত হয়নি। আর কথাটা সোজাসুজি বলা দরকার। আয়াতটি সামূদের পরিণতির বর্ণনা দেয়, ঠিক যেভাবে পাঠে আছে। বর্তমানের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি এ আয়াত দেয় না।"
          },
          {
            "en": "What the verse leaves with its reader is a question about preference. Thamud were not short of light; as-Sa'di's point is that they were given more of it than the others. What the verse names is not ignorance but a liking for not seeing, kept up until it became what they had earned. Every reader has been shown something clearly. The verse asks what we have come to hold dearer than that clarity, and whether we would rather keep it than see.",
            "bn": "শেষ পর্যন্ত আয়াতটি পাঠকের হাতে তুলে দেয় পছন্দের এক প্রশ্ন। সামূদের আলোর অভাব ছিল না। সা'দীর কথার মর্মই তো এই যে, তারা অন্যদের চেয়ে বেশি আলো পেয়েছিল। আয়াত যে দোষের নাম নেয়, তা অজ্ঞতা নয়। তা হলো না দেখাকে ভালোবাসা, আর সেই ভালোবাসা ধরে রাখা, যতক্ষণ না তা তাদের কামাই হয়ে দাঁড়ায়। প্রত্যেক পাঠককেই কোনো না কোনো কিছু স্পষ্ট করে দেখানো হয়েছে। আয়াত জানতে চায়, সেই স্পষ্টতার চেয়ে কোন জিনিস আমরা বেশি আপন করে ফেলেছি। আর দেখার চেয়ে সেটা ধরে রাখাই কি আমাদের বেশি পছন্দ?"
          }
        ]
      }
    ]
  },
  "41:20": {
    "sections": [
      {
        "h": {
          "en": "Driven to the Edge",
          "bn": "কিনারা পর্যন্ত তাড়িয়ে আনা"
        },
        "p": [
          {
            "en": "Hatta idha ma ja'uha shahida 'alayhim sam'uhum wa absaruhum wa juluduhum bima kanu ya'malun: until, when they come to it, their hearing, their eyes and their skins testify against them about what they used to do. The verse is twelve Arabic words long, and it completes a sentence begun in 41:19, where the enemies of Allah are gathered to the Fire, fahum yuza'un. The opening word hatta, until, ties the two verses together: the testimony comes at the end of a march.",
            "bn": "হাত্তা ইযা মা জাউহা শাহিদা আলাইহিম সাম'উহুম ওয়া আবসারুহুম ওয়া জুলূদুহুম বিমা কানূ ইয়া'মালূন: শেষে যখন তারা সেখানে পৌঁছবে, তাদের কান, তাদের চোখ আর তাদের চামড়া তাদের কৃতকর্মের ব্যাপারে তাদের বিরুদ্ধে সাক্ষ্য দেবে। আরবিতে আয়াতটি বারোটি শব্দের। এর বাক্য শুরু হয়েছে আগের আয়াতে, ৪১:১৯-এ, যেখানে আল্লাহর দুশমনদের আগুনের দিকে জড়ো করা হয়, ফাহুম ইউযা'ঊন। প্রথম শব্দ হাত্তা, মানে শেষ পর্যন্ত, দুই আয়াতকে এক সুতোয় বাঁধে। সাক্ষ্যের পালা আসে এক দীর্ঘ যাত্রার শেষে।"
          },
          {
            "en": "The commentators read yuza'un in two ways. Ma'arif al-Qur'an says most exegetes take it from waz', to stop or hold back: the front of the vast crowd is halted for a while so that those at the rear can catch up, to keep the march in order. It adds, citing al-Qurtubi, that some render it as pushed, driven along by force. Ibn Kathir says the keepers of Hell gather the first of them with the last, and sets beside it 19:86, where the criminals are driven to Jahannam. The Muyassar says much the same.",
            "bn": "ইউযা'ঊন শব্দটি তাফসীরকারেরা দুইভাবে পড়েন। মাআরিফুল কুরআন বলে, অধিকাংশ মুফাসসির একে ওয়া'য থেকে নিয়েছেন, যার মানে থামানো বা আটকে রাখা। বিশাল সেই দলের সামনের অংশকে কিছুক্ষণ থামিয়ে রাখা হবে, যাতে পেছনের লোকেরা এসে মিলতে পারে, আর যাত্রায় বিশৃঙ্খলা না হয়। কুরতুবীর বরাতে সে আরও জানায়, কেউ কেউ এর অর্থ করেছেন ধাক্কা দিয়ে হাঁকিয়ে নেওয়া। ইবন কাসীর বলেন, জাহান্নামের রক্ষীরা তাদের প্রথমজনকে শেষজনের সঙ্গে জড়ো করবে। পাশে তিনি রাখেন ১৯:৮৬ আয়াত, যেখানে অপরাধীদের জাহান্নামের দিকে হাঁকিয়ে নেওয়ার কথা আছে। মুয়াসসারও প্রায় একই কথা বলে।"
          },
          {
            "en": "Who are they? The verse takes its subject from 41:19, a'da' Allah, the enemies of Allah, and describes a scene on the Day of Judgement among people the Qur'an itself names that way. It describes what it describes and licenses nothing against any living person or community. No reader may lift that name from 41:19 and fasten it on a neighbour, a rival or a group. What the verse hands the living is a question about their own ears, eyes and skin, and that is where the commentators below keep it.",
            "bn": "এরা কারা? আয়াতটি তার কর্তা নিয়েছে ৪১:১৯ থেকে: আ'দাউল্লাহ, আল্লাহর দুশমন। কিয়ামতের দিনের একটি দৃশ্য এখানে, সেই লোকদের মধ্যে, যাদের কুরআন নিজেই এ নামে ডেকেছে। আয়াত যা বর্ণনা করে, শুধু সেটুকুই বর্ণনা করে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি এতে নেই। ৪১:১৯-এর ওই নাম তুলে নিয়ে প্রতিবেশী, প্রতিপক্ষ বা কোনো দলের গায়ে সেঁটে দেওয়ার অধিকার কোনো পাঠকের নেই। জীবিতদের হাতে আয়াতটি তুলে দেয় একটি প্রশ্ন, তাদের নিজেদের কান, চোখ আর চামড়া নিয়ে। নিচের তাফসীরকারেরাও আলোচনাকে সেখানেই রাখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Arriving, Then Denying",
          "bn": "পৌঁছেই অস্বীকার"
        },
        "p": [
          {
            "en": "Al-Qurtubi notes that ma in hatta idha ma ja'uha is za'ida, an added particle, so the clause reads simply: until, when they come to it. At-Tabari names what they come to: until, when they came to the Fire. Ibn Kathir fixes the moment more closely with waqafu 'alayha, they stood at it, which the English abridgement renders as standing at its edge. On these glosses the testimony is given on arrival, at the Fire itself, and the verse says nothing yet of anything beyond that point.",
            "bn": "কুরতুবী জানান, হাত্তা ইযা মা জাউহা বাক্যে মা শব্দটি যায়িদা, অর্থাৎ বাড়তি অব্যয়। তাই বাক্যের সোজা অর্থ: শেষে যখন তারা সেখানে পৌঁছবে। তারা কোথায় পৌঁছবে, তাবারী তা বলে দেন: যখন তারা আগুনের কাছে এল। ইবন কাসীর মুহূর্তটা আরও নির্দিষ্ট করেন: ওয়াকাফূ আলাইহা, তারা এর সামনে দাঁড়াল। ইংরেজি সংক্ষিপ্ত সংস্করণে এর অনুবাদ, তারা এর কিনারায় দাঁড়াবে। এসব ব্যাখ্যা অনুযায়ী সাক্ষ্য হয় পৌঁছানো মাত্র, আগুনের সামনেই। এর পরে কী ঘটবে, আয়াতটি তখনো কিছু বলে না।"
          },
          {
            "en": "Why would witnesses be needed at that point? Two commentators supply the missing step. The Muyassar says that when they came to the Fire and denied their crimes, their hearing, sight and skins testified against them. As-Sa'di gives it as a choice: when they arrived at the Fire and wanted to deny, or did deny, the sins they had committed. Either way, on their reading, the limbs speak in answer to a denial. Al-Baghawi records from Muqatil that their limbs utter what their tongues had concealed of their deeds.",
            "bn": "সেই মুহূর্তে সাক্ষীর দরকার পড়বে কেন? মাঝের ধাপটা দুজন তাফসীরকার পূরণ করে দেন। মুয়াসসার বলে, আগুনের কাছে এসে তারা যখন নিজেদের অপরাধ অস্বীকার করল, তখন তাদের কান, চোখ আর চামড়া তাদের বিরুদ্ধে সাক্ষ্য দিল। সা'দী দুটো সম্ভাবনা রাখেন: আগুনের কাছে পৌঁছে তারা নিজেদের গুনাহ অস্বীকার করতে চাইল, অথবা সত্যিই অস্বীকার করল। যেভাবেই হোক, তাঁদের পাঠে অঙ্গগুলো মুখ খোলে অস্বীকারের জবাবে। বাগাভী মুকাতিলের কথা উদ্ধৃত করেন: জিহ্বা তাদের যে আমল গোপন করেছিল, অঙ্গপ্রত্যঙ্গ তা বলে দেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Ears Leaned Toward",
          "bn": "কান যেদিকে ঝুঁকেছিল"
        },
        "p": [
          {
            "en": "At-Tabari pairs each witness with its own record. Their hearing testifies to what they used to listen to in the world, what they bent their ears towards and heard; their eyes testify to what they used to look at in the world. The verbs he chooses are verbs of attention, yusghun and yanzurun, leaning the ear and turning the gaze. On his gloss the testimony concerns what each organ was turned towards. The verse then closes the list with the skins and with bima kanu ya'malun, what they used to do, a habitual past.",
            "bn": "তাবারী প্রত্যেক সাক্ষীর সঙ্গে তার নিজের খাতা জুড়ে দেন। কান সাক্ষ্য দেবে দুনিয়ায় তারা কী শুনত, কোন কথার দিকে কান পেতে দিত। চোখ সাক্ষ্য দেবে দুনিয়ায় তারা কীসের দিকে তাকাত। তিনি যে ক্রিয়াগুলো বেছে নেন, ইউসগূন আর ইয়ানযুরূন, দুটোই মনোযোগের ক্রিয়া: কান ঝুঁকিয়ে দেওয়া আর দৃষ্টি ফেরানো। তাঁর ব্যাখ্যায় সাক্ষ্যের বিষয় হলো, কোন অঙ্গ কোন দিকে ফিরেছিল। তারপর আয়াতটি তালিকা শেষ করে চামড়া দিয়ে, আর বিমা কানূ ইয়া'মালূন দিয়ে, অর্থাৎ যা তারা করে আসছিল, দিনের পর দিনের অভ্যাস।"
          },
          {
            "en": "As-Sa'di reads the list as moving from the particular to the general, 'umum ba'da khusus. In the end, he says, every limb of theirs testifies against them, and each one says: I did such and such, on such and such a day. Why then are these three named? Because, he answers, most sins happen through them, or because of them. On his reading the verse names three of the busiest doors of wrongdoing, and the rest of the body is understood to stand behind them in the same testimony.",
            "bn": "সা'দী তালিকাটিকে দেখেন নির্দিষ্ট থেকে সাধারণের দিকে যাত্রা হিসেবে: উমূম বা'দা খুসূস। শেষ পর্যন্ত, তিনি বলেন, তাদের প্রতিটি অঙ্গই তাদের বিরুদ্ধে সাক্ষ্য দেবে। প্রত্যেকে বলবে: অমুক দিনে আমি অমুক কাজ করেছি। তাহলে বিশেষ করে এ তিনটির নাম কেন? তাঁর উত্তর: বেশির ভাগ গুনাহ এগুলোর মাধ্যমেই ঘটে, নয়তো এগুলোর কারণে ঘটে। তাঁর পাঠে আয়াতটি গুনাহের সবচেয়ে ব্যস্ত তিনটি দরজার নাম নেয়। বাকি শরীরও একই সাক্ষ্যে তাদের পেছনে দাঁড়িয়ে আছে বলে ধরে নিতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Skins, or What They Cover",
          "bn": "চামড়া, নাকি যা ঢাকা থাকে"
        },
        "p": [
          {
            "en": "On juluduhum, their skins, the commentators record a difference. Al-Qurtubi says that in the view of most commentators the word means the skins themselves. Al-Baghawi glosses it as basharatuhum, the outer surface of their bodies. Against this, al-Qurtubi names as-Suddi, Ubaydullah ibn Abi Ja'far and al-Farra' as holding that the skins here mean the private parts, and al-Baghawi gives the same view from as-Suddi and a group with him. At-Tabari reports it from Ubaydullah ibn Abi Ja'far in two words: their skins, the private parts.",
            "bn": "জুলূদুহুম, তাদের চামড়া, এ শব্দ নিয়ে তাফসীরকারেরা একটি মতভেদ লিখে রেখেছেন। কুরতুবী বলেন, অধিকাংশ মুফাসসিরের মতে এখানে চামড়া মানে চামড়াই। বাগাভী এর অর্থ করেন বাশারাতুহুম, অর্থাৎ শরীরের বাইরের আবরণ। অন্যদিকে কুরতুবী জানান, সুদ্দী, উবাইদুল্লাহ ইবন আবী জা'ফর আর ফাররার মতে এখানে চামড়া বলতে লজ্জাস্থান বোঝানো হয়েছে। বাগাভীও একই মত আনেন সুদ্দী ও তাঁর সঙ্গে আরও একদল আলিমের নামে। তাবারী উবাইদুল্লাহ ইবন আবী জা'ফর থেকে মতটি উদ্ধৃত করেন মাত্র দুই শব্দে: তাদের চামড়া মানে তাদের লজ্জাস্থান।"
          },
          {
            "en": "Al-Qurtubi supports the second view from usage. He quotes a line of poetry he attributes to Amir ibn Juwayya and says that in it a man's skin is a kinaya, a courteous allusion, for his private part. On this view the verse names the covering and means what it covers. At-Tabari also relays a report on the same point through a chain whose narrator, a man of the family of Abu Aqil, raised it. It is not confirmed in any hadith collection read for this verse and carries no grading here, so nothing is built on it.",
            "bn": "দ্বিতীয় মতের পক্ষে কুরতুবী ভাষার ব্যবহার থেকে প্রমাণ আনেন। তিনি আমির ইবন জুওয়াইয়ার নামে একটি কবিতার পঙ্‌ক্তি উদ্ধৃত করেন এবং বলেন, সেখানে মানুষের চামড়া শব্দটি কিনায়া, অর্থাৎ শালীন ইঙ্গিত, তার লজ্জাস্থানের জন্য। এ মত অনুযায়ী আয়াতটি আবরণের নাম বলে বোঝাচ্ছে তার নিচে যা ঢাকা আছে। তাবারী এ বিষয়ে আরেকটি বর্ণনাও আনেন, যার বর্ণনাকারী আবূ আকীল পরিবারের এক ব্যক্তি সেটিকে মারফূ' হিসেবে পেশ করেছেন। এ আয়াতের জন্য খোঁজা কোনো হাদীস সংকলনে তা নিশ্চিত হয়নি, কোনো মানও এখানে জানা নেই। তাই এর উপর কিছুই দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Keeps Its Known Sense",
          "bn": "শব্দের চেনা অর্থই আগে"
        },
        "p": [
          {
            "en": "At-Tabari does not leave the two readings side by side; he weighs them. The private-parts reading, he says, is a meaning the interpretation can bear, but it is neither the predominant nor the best-known meaning of juloud. And it is not permissible, he continues, to carry a word's well-known meaning over to something nearer to another sense, except on a proof that must be accepted. He brings no such proof for the second reading, and keeps the skins as skins, on the side that al-Qurtubi counts as the view of most commentators.",
            "bn": "তাবারী দুই পাঠকে শুধু পাশাপাশি রেখে দেন না, তিনি এগুলো ওজন করেন। লজ্জাস্থানের ব্যাখ্যা, তিনি বলেন, তাফসীরে সম্ভব বটে, তবে জুলূদ শব্দের প্রধান অর্থও এটি নয়, সবচেয়ে প্রসিদ্ধ অর্থও নয়। তারপর তিনি একটি নিয়ম বলেন: কোনো শব্দের চেনা অর্থ সরিয়ে তাকে অন্য অর্থের কাছাকাছি কিছুতে নিয়ে যাওয়া বৈধ নয়, যদি না এমন প্রমাণ থাকে যা মেনে নিতেই হয়। দ্বিতীয় পাঠের পক্ষে তিনি এমন কোনো প্রমাণ আনেন না। তাই তিনি চামড়াকে চামড়া হিসেবেই রাখেন, সেই দিকে, যাকে কুরতুবী অধিকাংশ মুফাসসিরের মত বলে গোনেন।"
          },
          {
            "en": "That is at-Tabari's judgement, with his reason stated. As-Suddi, Ubaydullah ibn Abi Ja'far and al-Farra' remain on record for the other view, carried by al-Qurtubi and al-Baghawi without rebuttal, and this page keeps both. In practice the two readings do not pull far apart. On the first, the whole surface of the body is a witness, and nothing it touched lies outside the testimony. On the second, the verse names with modesty the most private part of a person. Either way, what a person most guards from other eyes is made to speak.",
            "bn": "এটা তাবারীর নিজের সিদ্ধান্ত, কারণসহ বলা। অন্য মতের পক্ষে সুদ্দী, উবাইদুল্লাহ ইবন আবী জা'ফর আর ফাররার নাম লিপিবদ্ধ আছে। কুরতুবী ও বাগাভী মতটি এনেছেন, খণ্ডন করেননি। এ লেখাও দুই মতই রেখে দিচ্ছে। বাস্তবে দুই পাঠের দূরত্ব খুব বেশি নয়। প্রথম পাঠে শরীরের গোটা আবরণই সাক্ষী, সে যা কিছু ছুঁয়েছে, কিছুই সাক্ষ্যের বাইরে থাকে না। দ্বিতীয় পাঠে আয়াতটি শালীনতার সঙ্গে মানুষের সবচেয়ে গোপন অঙ্গের কথা বলে। যেভাবেই পড়ুন, মানুষ অন্যের চোখ থেকে যা সবচেয়ে বেশি আড়াল করে রাখে, সেটাকেই কথা বলানো হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Letter Kept Back",
          "bn": "একটি হরফও লুকানো যাবে না"
        },
        "p": [
          {
            "en": "Ibn Kathir explains bima kanu ya'malun as their deeds, what they sent ahead and what they held back, and adds: la yuktamu minhu harf, not a single letter of it is concealed. The English abridgement puts it as all their deeds, earlier and later. The Muyassar names the content: the sins and wrongs they used to commit in the world. Both readings make the testimony complete. It is not a sample of a life chosen by its owner, but an account given by the very parts that did the living.",
            "bn": "বিমা কানূ ইয়া'মালূন, ইবন কাসীর এর ব্যাখ্যা করেন: তাদের আমল, যা তারা আগে পাঠিয়েছে আর যা পেছনে রেখে গেছে। তারপর যোগ করেন: লা ইউকতামু মিনহু হারফ, এর একটি হরফও গোপন থাকবে না। ইংরেজি সংক্ষিপ্ত সংস্করণে কথাটা এসেছে এভাবে: আগের ও পরের সব আমল। মুয়াসসার বিষয়বস্তুর নাম বলে দেয়: দুনিয়ায় তারা যেসব গুনাহ আর অন্যায় করত। দুই ব্যাখ্যাতেই সাক্ষ্য পূর্ণাঙ্গ। জীবনের কোনো বাছাই করা নমুনা মালিক নিজে বেছে দেয় না। হিসাব দেয় সেই অঙ্গগুলোই, যাদের দিয়ে জীবনটা যাপন করা হয়েছিল।"
          },
          {
            "en": "This is what makes the witnesses impossible to answer. An accused person can question a witness's motive, his memory or his distance from the event. None of that works against his own ears and eyes, which were present at every act. Muqatil's line in al-Baghawi says it briefly: what the tongue hid, the limbs tell. The next verse records the protest that follows, wa qalu li-juludihim lima shahidtum 'alayna, and they say to their skins, why did you testify against us? (41:21). Its answer, and 41:22 after it, are read on their own pages.",
            "bn": "এ কারণেই এই সাক্ষীদের কোনো জবাব চলে না। অভিযুক্ত মানুষ সাক্ষীর উদ্দেশ্য নিয়ে প্রশ্ন তুলতে পারে, তার স্মৃতি নিয়ে, ঘটনা থেকে তার দূরত্ব নিয়ে। নিজের কান আর চোখের বিরুদ্ধে এর কোনোটাই খাটে না, কারণ প্রতিটি কাজের সময় তারা সেখানে হাজির ছিল। বাগাভীতে মুকাতিলের কথা অল্পে এ কথাই বলে: জিহ্বা যা লুকিয়েছিল, অঙ্গপ্রত্যঙ্গ তা বলে দেয়। পরের আয়াতে আসে তাদের আপত্তি, ওয়া কালূ লিজুলূদিহিম লিমা শাহিদতুম আলাইনা: তারা নিজেদের চামড়াকে বলবে, আমাদের বিরুদ্ধে কেন সাক্ষ্য দিলে? (৪১:২১)। এর জবাব আর তার পরের ৪১:২২ আয়াত নিজ নিজ পাতায় আলোচিত।"
          }
        ]
      },
      {
        "h": {
          "en": "The Witness He Demanded",
          "bn": "যে সাক্ষী সে নিজেই চেয়েছিল"
        },
        "p": [
          {
            "en": "Ibn Kathir brings one narration from Anas ibn Malik (RA) into his comment on this passage. His lead text comes through al-Bazzar and Ibn Abi Hatim, and he adds that Muslim and an-Nasa'i also recorded it. The narration does not name this verse; Ibn Kathir places it here. Its full wording, from Sahih Muslim (2969), is in the reflection on 36:65, so only the gist is told here.",
            "bn": "এ অংশের আলোচনায় ইবন কাসীর আনাস ইবন মালিক (রাঃ)-এর একটি বর্ণনা আনেন। তাঁর মূল পাঠটি এসেছে বাযযার ও ইবন আবী হাতিমের সূত্রে, আর তিনি জানান যে মুসলিম ও নাসাঈও এটি বর্ণনা করেছেন। বর্ণনাটিতে এ আয়াতের নাম নেই, ইবন কাসীর নিজে একে এখানে স্থান দিয়েছেন। সহীহ মুসলিমের (২৯৬৯) পুরো ভাষ্য আছে ৩৬:৬৫ আয়াতের আলোচনায়, এখানে শুধু সারকথাটুকু।"
          },
          {
            "en": "The Prophet ﷺ laughed, and told his Companions why. A servant will stand before his Lord and ask whether he was promised safety from injustice. Told yes, he will say that he accepts no witness except one from himself. He is given just that: his mouth is closed, his limbs tell of his deeds, and when he can speak again he complains to them that it was for them he had been arguing.",
            "bn": "নবী ﷺ হাসলেন, তারপর সাহাবীদের জানালেন কেন। এক বান্দা তার রবের সামনে দাঁড়িয়ে জানতে চাইবে, জুলুম থেকে নিরাপত্তার কথা কি তাকে দেওয়া হয়নি? হ্যাঁ শুনে সে বলবে, নিজের ভেতরের সাক্ষী ছাড়া আর কোনো সাক্ষী সে মানবে না। ঠিক সেটাই তাকে দেওয়া হবে। তার মুখ বন্ধ করে দেওয়া হবে, আর তার অঙ্গগুলো তার আমলের কথা বলে দেবে। আবার কথা বলার সুযোগ পেয়ে সে সেই অঙ্গগুলোকেই অনুযোগ করবে: তাদের হয়েই তো সে এতক্ষণ তর্ক করছিল।"
          },
          {
            "en": "Ibn Kathir places a second report beside it, through Ibn Abi Hatim, from Abu Musa (RA). Its subject is a person who is shown his deeds and denies what the angel wrote down. It comes without a grading there, so only its subject is named. The two reports meet where as-Sa'di and al-Muyassar stand on this verse: the limbs speak when the tongue will not own what was done.",
            "bn": "এর পাশে ইবন কাসীর আরেকটি বর্ণনা রাখেন, ইবন আবী হাতিমের সূত্রে, আবু মূসা (রাঃ) থেকে। বিষয় এমন এক মানুষ, যাকে তার আমল দেখানো হয়, আর ফেরেশতার লেখা সে অস্বীকার করে। সেখানে এর কোনো মান বলা নেই, তাই শুধু বিষয়টুকু বলা হলো। দুটি বর্ণনা এসে মেলে সেই জায়গায়, যেখানে এ আয়াতের ব্যাখ্যায় সা'দী ও মুয়াসসার দাঁড়ান: জিহ্বা যখন নিজের কাজ মেনে নিতে চায় না, তখন কথা বলে অঙ্গ।"
          },
          {
            "en": "Two notes on wording. For the limbs, Muslim's Arabic has arkanihi, the members of his body; for the recording angels it has al-kiram al-katibin, the noble scribes. And the servant's demand is the hinge of the story. He will accept no witness against himself except one from himself, sure that none could be found, and his own body is what answers him. In this verse the same kind of witnesses come forward without being asked for, at the moment of denial.",
            "bn": "ভাষা নিয়ে দুটি কথা। অঙ্গের জন্য মুসলিমের আরবিতে আছে আরকানিহী, তার শরীরের অঙ্গগুলো। আর আমল লেখার ফেরেশতাদের জন্য আছে আল-কিরামুল কাতিবীন, সম্মানিত লেখকগণ। গল্পের মোড় অবশ্য ঘোরে বান্দার দাবিতেই। নিজের ভেতর থেকে আসা সাক্ষী ছাড়া সে আর কোনো সাক্ষী মানবে না, কারণ সে নিশ্চিত, এমন সাক্ষী পাওয়াই যাবে না। অথচ জবাব আসে তার নিজের শরীর থেকেই। এ আয়াতে একই ধরনের সাক্ষীরা কেউ না চাইতেই এগিয়ে আসে, ঠিক অস্বীকারের মুহূর্তে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Witnesses Kept Daily",
          "bn": "প্রতিদিনের তিন সাক্ষী"
        },
        "p": [
          {
            "en": "The Qur'an returns to this scene in other places, and each names different witnesses. In 24:24 their tongues, hands and feet testify against them; in 36:65 the mouths are sealed while hands speak and feet testify; here it is hearing, eyes and skins. Those verses are read on their own pages. Placed side by side, the three lists between them cover most of a person: the organs that take in the world, the limbs that reach and walk, and the tongue that had spoken for them all.",
            "bn": "কুরআন আরও কয়েক জায়গায় এ দৃশ্যে ফিরে আসে, আর প্রতিবার সাক্ষীদের নাম আলাদা। ২৪:২৪ আয়াতে তাদের বিরুদ্ধে সাক্ষ্য দেয় তাদের জিহ্বা, হাত আর পা। ৩৬:৬৫ আয়াতে মুখে মোহর মারা হয়, হাত কথা বলে, পা সাক্ষ্য দেয়। এখানে সাক্ষী কান, চোখ আর চামড়া। ওই আয়াতগুলো নিজ নিজ পাতায় আলোচিত। তিনটি তালিকা পাশাপাশি রাখলে মানুষের প্রায় সবটাই এসে যায়: যে অঙ্গ দিয়ে সে দুনিয়াকে গ্রহণ করে, যে অঙ্গ দিয়ে সে হাত বাড়ায় আর হাঁটে, আর সেই জিহ্বা, যে এতদিন সবার হয়ে কথা বলেছে।"
          },
          {
            "en": "What does a reader take from it? As-Sa'di's reason for the three names works as a map: most wrongs pass through the ear, the eye or the skin. At-Tabari's gloss turns the map into daily questions: what am I listening to, and what am I looking at? And the trigger the commentators name, a denial on arrival, is a warning about the reflex to deny. The servant in Anas's narration argued until his own limbs answered him. Admitting a fault to Allah now, while the tongue is free, is the opposite of that argument.",
            "bn": "পাঠক এখান থেকে কী নেবেন? তিনটি নাম কেন, সা'দীর দেওয়া সেই কারণটি একটি মানচিত্রের মতো কাজ করে: বেশির ভাগ অন্যায় যায় কান, চোখ বা চামড়ার পথ ধরে। তাবারীর ব্যাখ্যা সেই মানচিত্রকে প্রতিদিনের প্রশ্নে বদলে দেয়: আমি কী শুনছি, আমি কীসের দিকে তাকাচ্ছি? আর তাফসীরকারেরা সাক্ষ্যের যে কারণ বলেন, পৌঁছেই অস্বীকার, তা অস্বীকারের অভ্যাস সম্পর্কে এক সতর্কবাণী। আনাস (রাঃ)-এর বর্ণনার বান্দা তর্ক চালিয়ে গেছে, যতক্ষণ না তার নিজের অঙ্গই তাকে জবাব দিয়েছে। জিহ্বা যখন মুক্ত, তখনই আল্লাহর কাছে ভুল স্বীকার করা সেই তর্কের ঠিক উল্টো পথ।"
          }
        ]
      }
    ]
  },
  "41:21": {
    "sections": [
      {
        "h": {
          "en": "Turning on Their Own Skin",
          "bn": "নিজের চামড়াকেই জেরা"
        },
        "p": [
          {
            "en": "Wa qalu li-juludihim lima shahidtum 'alayna: and they say to their skins, why did you testify against us? The verse has eighteen Arabic words, a question and a reply. The question is only three words long. The reply runs on: qalu antaqana-llahu-lladhi antaqa kulla shay', Allah made us speak, He who made everything speak; wa huwa khalaqakum awwala marratin wa ilayhi turja'un, and He created you the first time, and to Him you are returned. The testimony itself belongs to 41:20. This verse is the exchange that follows it.",
            "bn": "ওয়া কালূ লিজুলূদিহিম লিমা শাহিদতুম আলাইনা: আর তারা তাদের চামড়াকে বলবে, আমাদের বিরুদ্ধে সাক্ষ্য দিলে কেন? আঠারোটি আরবি শব্দের এ আয়াতে আছে প্রশ্ন আর তার জবাব। প্রশ্নটা মাত্র তিনটি শব্দের। জবাবটা লম্বা: কালূ আনতাকানাল্লাহুল্লাযী আনতাকা কুল্লা শাইয়িন, আল্লাহ আমাদের কথা বলিয়েছেন, যিনি সবকিছুকে কথা বলিয়েছেন। ওয়া হুয়া খালাকাকুম আউয়ালা মাররাতিন ওয়া ইলাইহি তুরজাঊন, প্রথমবার তিনিই তোমাদের সৃষ্টি করেছেন, আর তাঁর কাছেই তোমাদের ফিরিয়ে নেওয়া হবে। সাক্ষ্যের কথা আছে ৪১:২০ আয়াতে। তার পরের কথোপকথনটুকু নিয়েই এই আয়াত।"
          },
          {
            "en": "At-Tabari says who is asking: those of Allah's enemies who are gathered to the Fire, once their skins have testified to what they used to do in the world. The Muyassar adds the tone, mu'atibin, in reproach. The name comes from 41:19, and it is the Qur'an's own for people in a scene of the Last Day. The verse describes that scene and licenses nothing against any living person or community. Nobody may pick out a neighbour or a group and place them in it.",
            "bn": "প্রশ্ন করছে কারা, তাবারী তা বলে দেন: আল্লাহর সেই দুশমনেরা, যাদের জাহান্নামের দিকে জড়ো করা হচ্ছে। দুনিয়ায় তারা যা করত, চামড়া ততক্ষণে তার সাক্ষ্য দিয়ে ফেলেছে। মুয়াসসার কথার সুরটাও জানায়: মুআতিবীন, অনুযোগের সুরে। 'দুশমন' নামটি এসেছে ৪১:১৯ থেকে। শেষ দিনের এক দৃশ্যের মানুষদের কুরআন নিজে এ নাম দিয়েছে। আয়াত সেই দৃশ্যের বর্ণনা দেয়, জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না। কোনো প্রতিবেশী বা দলকে বেছে নিয়ে এ দৃশ্যে বসিয়ে দেওয়ার অধিকার কারও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Testified, One Is Asked",
          "bn": "সাক্ষী তিন, প্রশ্ন একজনকে"
        },
        "p": [
          {
            "en": "In 41:20 three witnesses speak: hearing, eyes and skins. Here the question goes to the skins alone. As-Sa'di does not take that as a narrowing. He reads the words as evidence that the testimony comes from every limb. Ibn Kathir is just as broad: they blamed their limbs and their skins when these testified against them, and at that the limbs answered. On both readings the skins are addressed while the whole body stands behind them. Whether skins means the skin itself or is a modest word for the private parts is an older dispute, set out in the reflection on 41:20.",
            "bn": "৪১:২০ আয়াতে সাক্ষ্য দেয় তিনজন: কান, চোখ আর চামড়া। এখানে প্রশ্নটা করা হচ্ছে শুধু চামড়াকে। সা'দী একে সাক্ষীর সংখ্যা কমে যাওয়া ভাবেন না। তাঁর কাছে কথাটা বরং এরই দলিল যে সাক্ষ্য আসে প্রতিটি অঙ্গ থেকে। ইবন কাসীরও একই রকম ব্যাপক অর্থ নেন: অঙ্গ আর চামড়া বিপক্ষে সাক্ষ্য দিলে তারা সেগুলোকে দোষারোপ করল, তখন অঙ্গগুলো জবাব দিল। দুজনের ব্যাখ্যাতেই ডাকা হচ্ছে চামড়াকে, আর তার পেছনে দাঁড়িয়ে আছে গোটা শরীর। চামড়া মানে কি চামড়াই, নাকি লজ্জাস্থানের শালীন নাম, সে পুরোনো মতভেদ ৪১:২০ আয়াতের আলোচনায় আছে।"
          },
          {
            "en": "One thing is missing from the question, and noticing it is our own observation, not a commentator's. They do not say, you lied. They do not say, that never happened. They ask only why. A person who still had a defence would attack the evidence; these people attack the witness for having spoken at all. In that sense the question already concedes the case. It is a familiar move in smaller matters too, when someone confronted with a true report wants to know first of all who told.",
            "bn": "প্রশ্নটিতে একটা জিনিস নেই। এটি আমাদের নিজেদের লক্ষ করা কথা, কোনো তাফসীরকারের নয়। তারা বলে না, তোমরা মিথ্যা বলেছ। বলে না, এমন কিছু ঘটেইনি। জানতে চায় শুধু, কেন। যার হাতে তখনো কোনো যুক্তি থাকে, সে সাক্ষ্যটাকে খণ্ডন করে। এরা ধরেছে সাক্ষীকে, সে মুখ খুলল কেন। সেদিক থেকে প্রশ্নের ভেতরেই দোষ মেনে নেওয়া হয়ে গেছে। ছোটখাটো ব্যাপারেও এ আচরণ আমাদের চেনা। সত্য কথা সামনে এলে মানুষ সবার আগে জানতে চায়, কথাটা কে বলে দিল।"
          }
        ]
      },
      {
        "h": {
          "en": "We Were Pleading for You",
          "bn": "তোমাদের হয়েই তো লড়ছিলাম"
        },
        "p": [
          {
            "en": "Why does it sting so much? Al-Qurtubi completes the complaint: when we were only arguing on your behalf. As-Sa'di does the same: while we were defending you. Their words stand close to a narration from Anas (RA) that al-Qurtubi quotes here from Sahih Muslim (2969), about a servant who will accept no witness but himself. Its wording is in the reflection on 36:65 and its gist in the one on 41:20. At-Tabari relays that the limbs testify when Allah calls on them, if their owners deny.",
            "bn": "কথাটা এত বেঁধে কেন? কুরতুবী অনুযোগটা পুরো করে দেন: আমরা তো তোমাদের হয়েই তর্ক করছিলাম। সা'দীও তা-ই বলেন: অথচ আমরা তোমাদেরই রক্ষা করছিলাম। এ কথার খুব কাছাকাছি আছে আনাস (রাঃ)-এর একটি বর্ণনা, কুরতুবী সহীহ মুসলিম (২৯৬৯) থেকে তা এখানে এনেছেন। সেখানে এক বান্দা নিজেকে ছাড়া আর কোনো সাক্ষী মানতে রাজি নয়। পুরো ভাষ্য আছে ৩৬:৬৫ আয়াতের আলোচনায়, সারকথা ৪১:২০ আয়াতে। তাবারী জানান, মালিকেরা অস্বীকার করলে আল্লাহ যখন অঙ্গগুলোর কাছে সাক্ষ্য চান, তখন তারা সাক্ষ্য দেয়।"
          },
          {
            "en": "Ibn Kathir also relays, through Ibn Abi Hatim and without a grading, words of Ibn 'Abbas (RA) to a man who had questioned him. That Day has a time when people do not speak, he said, and a time when they are given leave and dispute. The denier denies and swears. Then witnesses are raised from his own self, skin, eyes, hands and feet, and his mouth is sealed. Then the mouths are opened, the dispute is with the limbs, and they answer in the words of this verse. After that, he said, the tongues admit what they had denied.",
            "bn": "ইবন কাসীর ইবন আবী হাতিমের সূত্রে ইবন আব্বাস (রাঃ)-এর একটি কথাও আনেন, মান উল্লেখ না করে। এক প্রশ্নকারীকে তিনি কথাটা বলেছিলেন। সেদিন একটা সময় মানুষ কথা বলবে না, আরেকটা সময় অনুমতি পেয়ে তারা তর্ক করবে। যে অস্বীকার করার সে অস্বীকার করবে, কসমও খাবে। তখন তার নিজের ভেতর থেকেই সাক্ষী দাঁড় করানো হবে: চামড়া, চোখ, হাত আর পা। তার মুখে মোহর পড়বে। এরপর মুখ খুলে দেওয়া হবে, বিবাদ বাধবে অঙ্গগুলোর সঙ্গে, আর তারা জবাব দেবে এ আয়াতের কথাতেই। তাঁর ভাষায়, এরপর জিহ্বাও মেনে নেবে যা সে অস্বীকার করেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Skin Addressed Like a Person",
          "bn": "চামড়ার সঙ্গে মানুষের মতো কথা"
        },
        "p": [
          {
            "en": "Al-Qurtubi stops at the language. When the skins spoke and were spoken to, he says, they were treated like beings who reason. He does not list the words he has in mind, but two are easy to see: shahidtum, you testified, and qalu, they said, are forms used for people. The surah has done this before. In 41:11 heaven and earth are commanded and reply, and their reply too takes a form used for beings who reason; the explanations for it are in that verse's reflection. Skin, like sky and soil, answers once its Lord gives it an answer.",
            "bn": "কুরতুবী থামেন ভাষার কাছে। তিনি বলেন, চামড়া যখন কথা বলল আর তার সঙ্গে কথা বলা হলো, তখন তাকে ধরা হলো বুদ্ধিমান সত্তার মতো। কোন শব্দগুলোর কথা ভাবছেন, তা তিনি আলাদা করে বলেননি। তবে দুটি সহজেই চোখে পড়ে: শাহিদতুম, তোমরা সাক্ষ্য দিলে, আর কালূ, তারা বলল। দুটিই মানুষের জন্য ব্যবহৃত রূপ। সূরাটিতে এমন আগেও হয়েছে। ৪১:১১ আয়াতে আকাশ ও পৃথিবী হুকুম পায়, জবাবও দেয়, আর সে জবাবের শব্দেও আছে বুদ্ধিমান সত্তার রূপ। তার ব্যাখ্যাগুলো ওই আয়াতের আলোচনায় আছে। আকাশ আর মাটির মতো চামড়াও জবাব দেয়, যখন তার রব তাকে জবাব দেওয়ার শক্তি দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Silence Was Not Theirs to Keep",
          "bn": "চুপ থাকা হাতে ছিল না"
        },
        "p": [
          {
            "en": "The answer begins with its cause: antaqana-llah, Allah made us speak. At-Tabari finishes the thought with one word, fa-nataqna, and so we spoke. As-Sa'di draws out what the skins are saying: it was not in our power to hold back from testifying once He made us speak, He whose will nobody can resist. Ibn Kathir puts the same point shortly: He is not opposed and not held off. So the skins neither apologise nor accuse. Asked for a motive, they name the One who gave the order, and the complaint has nowhere further to go.",
            "bn": "জবাব শুরু হয় কারণটা দিয়ে: আনতাকানাল্লাহ, আল্লাহ আমাদের কথা বলিয়েছেন। তাবারী এক শব্দে কথাটা শেষ করেন: ফানাতাকনা, তাই আমরা বলেছি। চামড়া আসলে কী বলছে, সা'দী তা খুলে দেন: তিনি যখন আমাদের কথা বলালেন, তখন সাক্ষ্য না দিয়ে থাকা আমাদের সাধ্যে ছিল না, কারণ তাঁর ইচ্ছার সামনে কেউ বাধা হতে পারে না। ইবন কাসীর একই কথা বলেন সংক্ষেপে: তাঁর বিরোধিতা চলে না, তাঁকে ঠেকানোও যায় না। চামড়া তাই ক্ষমাও চায় না, দোষও দেয় না। উদ্দেশ্য জানতে চাওয়া হলে সে নাম নেয় হুকুমদাতার। এরপর অনুযোগের আর কোথাও যাওয়ার জায়গা থাকে না।"
          },
          {
            "en": "Then the skins set their own case inside a larger one: alladhi antaqa kulla shay', He who made everything speak. The same verb serves for both. How wide is everything? The Jalalayn, in the published English, takes it as all things which He wished to be able to speak. At-Tabari and the Muyassar repeat the phrase without limiting it. Elsewhere the Qur'an has the earth itself tell its news on that Day, in 99:4, which has its own reflection.",
            "bn": "এরপর চামড়া নিজের ব্যাপারটাকে বসিয়ে দেয় আরও বড় এক ছবির ভেতরে: আল্লাযী আনতাকা কুল্লা শাইয়িন, যিনি সবকিছুকে কথা বলিয়েছেন। দুই জায়গাতেই ক্রিয়া একটাই। 'সবকিছু' কতটা ব্যাপক? জালালাইনের প্রকাশিত ইংরেজি অনুবাদে এর অর্থ, যা কিছুকে তিনি কথা বলাতে চেয়েছেন তার সব। তাবারী ও মুয়াসসার কথাটা কোনো সীমা না টেনেই রেখে দেন। অন্য জায়গায়, ৯৯:৪ আয়াতে, সেদিন খোদ পৃথিবী তার খবর জানিয়ে দেয়। সে আয়াতের আলাদা আলোচনা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Does Their Reply End?",
          "bn": "চামড়ার জবাব কোথায় শেষ?"
        },
        "p": [
          {
            "en": "Who says and He created you the first time? Al-Baghawi draws a line before it. The speech is complete at everything, he writes; then Allah says, He created you the first time, and this is not part of the skins' answer. Al-Qurtubi explains the clause first and then reports, under it is said, that it is a fresh beginning of speech from Allah. The Jalalayn carries both: it is said that the skins speak these words, and it is said that they are Allah's, like what comes after them.",
            "bn": "'প্রথমবার তিনিই তোমাদের সৃষ্টি করেছেন', কথাটা কার? বাগাভী এর ঠিক আগে দাগ টেনে দেন। তিনি লেখেন, 'সবকিছু' পর্যন্ত এসে কথা শেষ। এরপর আল্লাহ বলছেন, প্রথমবার তিনিই তোমাদের সৃষ্টি করেছেন, আর এটি চামড়ার জবাবের অংশ নয়। কুরতুবী আগে বাক্যটির ব্যাখ্যা দেন, তারপর 'বলা হয়' কথাটি দিয়ে জানান যে এখান থেকে আল্লাহর নতুন কথা শুরু। জালালাইন দুটি মতই আনেন: বলা হয়, এ কথা চামড়ার। আবার বলা হয়, এ কথা আল্লাহর, যেমন তাঁরই কথা এর পরের অংশটুকুও।"
          },
          {
            "en": "Ibn Kathir goes the other way. He quotes the sentence whole as what the limbs answered, and in the words he relays from Ibn 'Abbas (RA) the limbs recite it to the end, as far as to Him you are returned. The Muyassar also runs straight on after their skins answered them. So there are two readings, and both are kept here. On one, a witness reminds its owner who made them both. On the other, the Creator Himself takes up the matter where the skins left it.",
            "bn": "ইবন কাসীর হাঁটেন অন্য পথে। পুরো বাক্যটাই তিনি আনেন অঙ্গগুলোর জবাব হিসেবে। ইবন আব্বাস (রাঃ) থেকে যে কথা তিনি এনেছেন, সেখানেও অঙ্গগুলো 'তাঁর কাছেই তোমাদের ফিরিয়ে নেওয়া হবে' পর্যন্ত বলে যায়। মুয়াসসারও 'তাদের চামড়া জবাব দিল' বলার পর কোথাও না থেমে এগিয়ে যায়। মত তাহলে দুটি, আর এখানে দুটিই রাখা হলো। একটি মতে সাক্ষী তার মালিককে মনে করিয়ে দিচ্ছে, দুজনকেই কে বানিয়েছেন। অন্য মতে চামড়া যেখানে থেমেছে, সেখান থেকে স্রষ্টা নিজেই কথাটা তুলে নিচ্ছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The First Making as Proof",
          "bn": "প্রথম সৃষ্টিই প্রমাণ"
        },
        "p": [
          {
            "en": "Why mention the first creation here at all? At-Tabari glosses it plainly: Allah made you at the beginning, when you were nothing. Al-Qurtubi shows what it is doing in the argument. He set life in you after you had been drops, and whoever is able to do that is able to make skins and other limbs speak. The Jalalayn reasons the same way: the One who brought you into being without precedent, and restores you to life after death, has the power to make your skins and limbs speak. The clause answers a doubt nobody in the scene has voiced, how skin could talk.",
            "bn": "এখানে প্রথম সৃষ্টির কথা আসে কেন? তাবারীর ব্যাখ্যা সোজাসাপটা: আল্লাহ তোমাদের শুরুতে বানিয়েছেন, যখন তোমরা কিছুই ছিলে না। যুক্তিতে কথাটার কাজ কী, তা দেখান কুরতুবী। তোমরা ছিলে বীর্যবিন্দু, তিনি তোমাদের মধ্যে প্রাণ বসিয়েছেন। যিনি তা পারেন, তিনি চামড়া আর অন্য অঙ্গকেও কথা বলাতে পারেন। জালালাইনের যুক্তিও একই: যিনি কোনো নমুনা ছাড়াই তোমাদের অস্তিত্ব দিয়েছেন আর মৃত্যুর পর আবার জীবন দেন, তোমাদের চামড়া ও অঙ্গকে কথা বলানোর ক্ষমতাও তাঁর আছে। চামড়া আবার কথা বলে কীভাবে, এ সন্দেহ দৃশ্যের কেউ মুখে আনেনি। জবাবটা তবু দেওয়া হয়ে গেল।"
          },
          {
            "en": "As-Sa'di takes it one step further. Just as He created your selves and your bodies, he writes, He also created your attributes, and being given speech is one of them. Follow that through and the surprise shrinks. A tongue is flesh as well. We are used to its speaking, so we forget that it, too, speaks only because it was given speech. This last step is ours, built on his sentence.",
            "bn": "সা'দী আরও এক ধাপ এগোন। তিনি লেখেন, আল্লাহ যেমন তোমাদের সত্তা আর দেহ সৃষ্টি করেছেন, তেমনি সৃষ্টি করেছেন তোমাদের গুণগুলোও, কথা বলার শক্তি তারই একটি। কথাটা ধরে এগোলে বিস্ময় কমে আসে। জিহ্বাও তো মাংস। তাকে কথা বলতে দেখে আমরা অভ্যস্ত, তাই ভুলে যাই যে সে-ও কথা বলে শক্তিটা তাকে দেওয়া হয়েছে বলেই। শেষের এই ধাপটুকু আমাদের, তাঁর বাক্যের উপর দাঁড়িয়ে।"
          },
          {
            "en": "The verse ends wa ilayhi turja'un, and to Him you are returned. At-Tabari takes this as the destination after death, and the Muyassar adds its purpose, for reckoning and recompense. As-Sa'di offers two senses. It may be the return in the Hereafter, where He repays you for what you did; or the two clauses together may be a proof of the resurrection drawn from the first creation, which he calls the Qur'an's own way. That proof has its fullest treatment in the reflection on 30:27.",
            "bn": "আয়াতের শেষ কথা: ওয়া ইলাইহি তুরজাঊন, আর তাঁর কাছেই তোমাদের ফিরিয়ে নেওয়া হবে। তাবারী এর অর্থ নেন মৃত্যুর পরের গন্তব্য। মুয়াসসার উদ্দেশ্যটাও যোগ করে: হিসাব আর প্রতিদানের জন্য। সা'দী দুটি অর্থের কথা বলেন। হতে পারে এটি আখিরাতের প্রত্যাবর্তন, যেখানে তিনি তোমাদের কাজের প্রতিদান দেবেন। আবার হতে পারে দুটি অংশ মিলে পুনরুত্থানের প্রমাণ, প্রথম সৃষ্টি থেকে টানা। তাঁর ভাষায় এটাই কুরআনের নিজস্ব পদ্ধতি। এ প্রমাণের বিস্তারিত আলোচনা আছে ৩০:২৭ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Report Ibn Kathir Adds",
          "bn": "ইবন কাসীরের আনা একটি বর্ণনা"
        },
        "p": [
          {
            "en": "Ibn Kathir closes his comment on this verse with a report carried from Jabir (RA), and he calls it gharib, a solitary report, by the route he cites. Ibn Majah also records it in his Sunan (4010) and gives no grading. It is mentioned here only so that a reader who meets it knows where it stands.",
            "bn": "এ আয়াতের আলোচনা ইবন কাসীর শেষ করেন জাবির (রাঃ) থেকে আসা একটি বর্ণনা দিয়ে। নিজের আনা সূত্রে তিনি একে বলেছেন গরীব, অর্থাৎ একক সূত্রের বর্ণনা। ইবন মাজাহও তাঁর সুনানে এটি এনেছেন (৪০১০), কোনো মান উল্লেখ করেননি। এখানে এর উল্লেখ শুধু এজন্য যে, কোনো পাঠক বর্ণনাটি পেলে যেন জানেন তার অবস্থান কী।"
          },
          {
            "en": "Emigrants back from Abyssinia tell of an old woman whom a youth pushed to the ground, breaking her water vessel, and who spoke to him of the Day when hands and feet will tell what they did. Nothing in this article rests on it. That limbs will speak is settled by the verses themselves, here and in 36:65. Nor does the story license anything against the people of that land.",
            "bn": "হাবশা থেকে ফেরা মুহাজিরেরা এক বৃদ্ধার কথা বলেন। এক যুবক তাঁকে ধাক্কা দিয়ে ফেলে দেয়, তাঁর পানির পাত্র ভেঙে যায়। তিনি তাকে সেই দিনের কথা বলেন, যেদিন হাত-পা বলে দেবে তারা কী করেছিল। এ লেখার কোনো কথা এই বর্ণনার উপর দাঁড়িয়ে নেই। অঙ্গপ্রত্যঙ্গ যে কথা বলবে, তা আয়াত থেকেই প্রমাণিত, এখানেও, ৩৬:৬৫ আয়াতেও। ঘটনাটি সে দেশের মানুষের বিরুদ্ধেও কিছুর অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "While the Tongue Still Chooses",
          "bn": "জিহ্বার ইচ্ছা থাকতে থাকতে"
        },
        "p": [
          {
            "en": "What follows is our own reflection. The people of this verse learn two things late: that their bodies were never on their side against the truth, and that speech had always been a gift. A living reader has both facts early. The tongue can still say, I did this, I was wrong, before any other part of the body is asked. In the account from Ibn 'Abbas (RA), the tongues do confess in the end, but only after every denial has failed. The same admission, made tonight in private to the One who already knows, is repentance.",
            "bn": "এরপরের কথাগুলো আমাদের নিজেদের ভাবনা। এ আয়াতের মানুষগুলো দুটি জিনিস জানতে পারে দেরিতে। সত্যের বিরুদ্ধে তাদের শরীর কখনোই তাদের পক্ষে ছিল না। আর কথা বলার শক্তি আগাগোড়াই ছিল আল্লাহর দান। জীবিত পাঠক দুটোই জেনে যান সময় থাকতে। শরীরের আর কোনো অঙ্গকে জিজ্ঞেস করার আগেই জিহ্বা বলতে পারে, আমি এটা করেছি, আমার ভুল হয়েছে। ইবন আব্বাস (রাঃ)-এর বর্ণনায় জিহ্বা শেষ পর্যন্ত স্বীকার করে, তবে সব অস্বীকার ব্যর্থ হওয়ার পরে। সেই একই স্বীকারোক্তি আজ রাতে একান্তে তাঁর কাছে করা যায়, যিনি আগে থেকেই সব জানেন। তার নাম তওবা।"
          },
          {
            "en": "A witness can also speak in a person's favour. A general narration in Sahih al-Bukhari (609), not attached to this verse and quoted in the reflection on 5:58, says that whatever hears the call to prayer will testify for the one who gave it. So the skin need not be feared as an enemy. It will report what it was part of, and today that is still being decided: the hand that helped someone up as well as the hand that pushed someone down. Allah will make it speak. What it has to say is being written now.",
            "bn": "সাক্ষী তো মানুষের পক্ষেও কথা বলতে পারে। সহীহ বুখারীর (৬০৯) একটি সাধারণ বর্ণনায় আছে, আযানের আওয়াজ যা কিছুর কানে পৌঁছায়, সবই মুয়াযযিনের পক্ষে সাক্ষ্য দেবে। বর্ণনাটি এ আয়াতের সঙ্গে যুক্ত নয়, পুরো ভাষ্য আছে ৫:৫৮ আয়াতের আলোচনায়। চামড়াকে তাই শত্রু ভেবে ভয় পাওয়ার কিছু নেই। সে যার অংশ ছিল, তা-ই জানাবে, আর সেটা কী হবে তা আজও ঠিক হয়ে যায়নি। যে হাত কাউকে ধাক্কা দিয়ে ফেলে সে যেমন বলবে, তেমনি বলবে সেই হাতও, যে কাউকে ধরে তোলে। আল্লাহ তাকে কথা বলাবেন। সে কী বলবে, তা লেখা হচ্ছে এখন।"
          }
        ]
      }
    ]
  },
  "41:22": {
    "sections": [
      {
        "h": {
          "en": "After the Skins Have Spoken",
          "bn": "চামড়ার সাক্ষ্যের পরে"
        },
        "p": [
          {
            "en": "The scene is already under way. In 41:19 to 41:21 the enemies of Allah are driven to the Fire, their hearing, eyes and skins testify against them, and when they ask their skins why, the skins answer that Allah, who makes all things speak, made them speak. Then comes this verse: wa ma kuntum tastatiruna an yashhada 'alaykum sam'ukum wa la absarukum wa la juludukum, wa lakin zanantum anna-llaha la ya'lamu kathiran mimma ta'malun. It has two halves: something they did not do, and the thought that explains why.",
            "bn": "দৃশ্যটা আগেই শুরু হয়ে গেছে। ৪১:১৯ থেকে ৪১:২১ আয়াতে আল্লাহর দুশমনদের জাহান্নামের দিকে হাঁকিয়ে নেওয়া হয়, তাদের কান, চোখ আর চামড়া তাদের বিরুদ্ধে সাক্ষ্য দেয়, আর চামড়াকে কারণ জিজ্ঞেস করলে সে বলে, যে আল্লাহ সবকিছুকে কথা বলান, তিনিই আমাদের কথা বলিয়েছেন। এরপর এই আয়াত: ওয়ামা কুনতুম তাসতাতিরূনা আঁই ইয়াশহাদা আলাইকুম সাম‘উকুম ওয়ালা আবসারুকুম ওয়ালা জুলূদুকুম, ওয়ালাকিন যানানতুম আন্নাল্লাহা লা ইয়া‘লামু কাসীরাম মিম্মা তা‘মালূন। আয়াতের দুটি ভাগ। প্রথম ভাগে আছে এমন এক কাজ, যা তারা করেনি। দ্বিতীয় ভাগে আছে সেই ধারণা, যা তার কারণ বলে দেয়।"
          },
          {
            "en": "The people addressed are named two verses earlier: a'da' Allah, the enemies of Allah (41:19). The verse speaks only of what it names, a scene on the Day of Judgement spoken to those the Qur'an itself names that way. It licenses nothing against any living person or community, and no reader may lift the name from 41:19 and fasten it on a neighbour, a rival or a group. What a reader may take from it is a question turned inward, and that is how the commentators below handle it.",
            "bn": "কাদের উদ্দেশে কথা, তা দুই আয়াত আগেই বলা আছে: আ‘দাউল্লাহ, আল্লাহর দুশমন (৪১:১৯)। আয়াতটি শুধু তা-ই বর্ণনা করে, যা পাঠে আছে। কিয়ামতের দিনের এক দৃশ্য, আর সম্বোধন তাদের প্রতি, যাদের কুরআন নিজেই এই নামে ডেকেছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। ৪১:১৯ থেকে নামটা তুলে নিয়ে প্রতিবেশী, প্রতিপক্ষ বা কোনো দলের গায়ে সেঁটে দেওয়ার অধিকার কোনো পাঠকের নেই। পাঠক এখান থেকে নিতে পারেন নিজের দিকে ফেরানো একটা প্রশ্ন। নিচের তাফসীরকারেরাও আয়াতটিকে সেভাবেই পড়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Voice Is This?",
          "bn": "কথাটা কার মুখে?"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the verse as the skins and limbs still talking. When their owners blame them for testifying, they reply: you did not keep from us what you used to do; rather you committed disbelief and sins openly before Allah, not caring about Him, as you supposed, because you did not believe that He knows all your deeds. On this reading the verse continues the answer begun in 41:21, and the witnesses themselves explain why their testimony was possible: nothing had been kept from them.",
            "bn": "ইবন কাসীরের পাঠে কথাগুলো তখনো চামড়া আর অঙ্গপ্রত্যঙ্গের মুখে। মালিকেরা সাক্ষ্য দেওয়ার জন্য তাদের দোষ দিলে তারা জবাব দেয়: তোমরা যা করতে, তা আমাদের কাছ থেকে গোপন রাখতে না। বরং আল্লাহর সামনে খোলাখুলি কুফর আর গুনাহ করতে, তাঁর কোনো পরোয়া করতে না, অন্তত তোমাদের ধারণায়। কারণ তোমরা বিশ্বাস করতে না যে তিনি তোমাদের সব কাজ জানেন। এই পাঠে আয়াতটি ৪১:২১ আয়াতে শুরু হওয়া জবাবেরই বাকি অংশ। সাক্ষীরা নিজেরাই বলে দিচ্ছে, তাদের সাক্ষ্য কেন সম্ভব হলো: তাদের কাছ থেকে কিছুই লুকানো হয়নি।"
          },
          {
            "en": "Al-Qurtubi leaves the speaker open. It is possible, he says, that these are the words of the limbs to their owners, and it is possible that they are the words of Allah, or of the angels. The grammar allows all three, since the verse simply says 'you'. So Ibn Kathir names the limbs, while al-Qurtubi allows three speakers without choosing. The difference changes the tone more than the content: the same charge, spoken either by the body that was used or from above it.",
            "bn": "কুরতুবী বক্তার প্রশ্ন খোলা রাখেন। তাঁর কথায়, হতে পারে এগুলো অঙ্গপ্রত্যঙ্গের কথা, তাদের মালিকদের উদ্দেশে। আবার হতে পারে আল্লাহর কথা, কিংবা ফেরেশতাদের। আয়াত শুধু 'তোমরা' বলে, তাই ভাষার দিক থেকে তিনটিই চলে। মোটকথা, ইবন কাসীর বক্তা হিসেবে অঙ্গপ্রত্যঙ্গের নাম বলেন, আর কুরতুবী কোনোটি বেছে না নিয়ে তিন বক্তারই সুযোগ রাখেন। এই মতভেদে বিষয় বদলায় না, বদলায় সুর। অভিযোগ একটাই। হয় তা আসছে সেই শরীর থেকে, যাকে কাজে লাগানো হয়েছিল, নয়তো তার উপর থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hiding, Guarding, Expecting",
          "bn": "লুকানো, সাবধানতা, নাকি ধারণা"
        },
        "p": [
          {
            "en": "The key word is tastatirun, and at-Tabari opens by saying the interpreters differed over it. Some said it means tastakhfun, you were not hiding; he gives this from as-Suddi: you were not hiding from them. Others said it means tattaqun, you were not guarding yourselves against it; this is Mujahid's word. Others said it means tazunnun, you did not think or expect; this is from Qatada, who reads the verse as: you did not suppose that your hearing and your eyes would testify against you.",
            "bn": "মূল শব্দ তাসতাতিরূন। তাবারী শুরুতেই জানান, এর অর্থ নিয়ে ব্যাখ্যাকারেরা একমত নন। কেউ বলেছেন এর মানে তাসতাখফূন, তোমরা লুকাতে না। এ মত তিনি আনেন সুদ্দী থেকে: তোমরা তাদের কাছ থেকে লুকাতে না। কেউ বলেছেন এর মানে তাত্তাকূন, তোমরা এ থেকে সাবধান থাকতে না। এটা মুজাহিদের শব্দ। আবার কেউ বলেছেন এর মানে তাযুন্নূন, তোমরা ধারণাও করতে না। এটা কাতাদার মত। তাঁর পাঠে আয়াতের অর্থ দাঁড়ায়: তোমরা ভাবতেই পারতে না যে তোমাদের কান আর চোখ তোমাদের বিরুদ্ধে সাক্ষ্য দেবে।"
          },
          {
            "en": "The others line up behind these three. Al-Baghawi says hiding is the meaning according to most scholars, then records Mujahid's guarding and Qatada's thinking. Al-Qurtubi gives the same order, hiding in the view of most scholars, then guarding from Mujahid, then thinking from Qatada. The Muyassar keeps to hiding: you did not conceal yourselves while committing sins, out of fear that your hearing, sight and skins would testify. As-Sa'di joins two of them: you were not hiding from your limbs' testimony, and you were not wary of it.",
            "bn": "অন্যরা এই তিনটি মতের কোনো না কোনোটির পেছনে দাঁড়ান। বাগাভী বলেন, অধিকাংশ আলেমের মতে অর্থ লুকানো। এরপর তিনি মুজাহিদের সাবধানতা আর কাতাদার ধারণার কথাও লিখে রাখেন। কুরতুবীর ক্রমও একই: অধিকাংশ আলেমের মতে লুকানো, তারপর মুজাহিদের মতে সাবধানতা, তারপর কাতাদার মতে ধারণা। মুয়াসসার লুকানোর অর্থেই থাকে: গুনাহ করার সময় তোমরা আড়াল খুঁজতে না এই ভয়ে যে তোমাদের কান, চোখ আর চামড়া সাক্ষ্য দেবে। সা'দী দুটিকে মিলিয়ে বলেন, অঙ্গের সাক্ষ্য থেকে তোমরা লুকাতে না, আর তা নিয়ে সতর্কও থাকতে না।"
          },
          {
            "en": "At-Tabari then weighs them. The soundest view, he says, is that it means hiding, because hiding is the known sense of istitar. That is his judgement, and he states its reason. Mujahid's and Qatada's readings remain on the record, carried by al-Qurtubi and al-Baghawi without rebuttal. So the verse is read three ways: you were not hiding, you were not guarding yourselves, you did not even expect it. Each names a different failure, of the act, of caution, or of belief, and this page keeps all three.",
            "bn": "এরপর তাবারী মতগুলো ওজন করেন। তাঁর মতে সবচেয়ে সঠিক হলো লুকানোর অর্থ, কারণ ইসতিতার শব্দের পরিচিত অর্থই আড়াল হওয়া। এটা তাঁর বিচার, আর কারণটাও তিনি বলে দেন। তবে মুজাহিদ আর কাতাদার ব্যাখ্যা বাদ পড়েনি। কুরতুবী আর বাগাভী কোনো খণ্ডন ছাড়াই সেগুলো উল্লেখ করেছেন। ফলে আয়াতের তিনটি পাঠ দাঁড়ায়: তোমরা লুকাতে না, তোমরা সাবধান থাকতে না, তোমরা এমনটা ভাবতেও না। একেকটিতে একেক রকম ব্যর্থতা, কোথাও কাজের, কোথাও সতর্কতার, কোথাও বিশ্বাসের। এ লেখা তিনটিকেই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Can Anyone Hide From Himself?",
          "bn": "নিজের কাছ থেকে কি লুকানো যায়?"
        },
        "p": [
          {
            "en": "The hiding reading raises an obvious question, and at-Tabari asks it himself: how can a person hide from himself what he does? His answer is that the hiding meant here is leaving the act. A man conceals a sin from his own limbs only by not committing it. So he paraphrases: you were not hiding, and so leaving what Allah forbade in the world, out of caution lest your hearing and eyes testify against you today. Al-Qurtubi reasons the same way: since no one can hide his deed from himself, hiding here means abandoning the sin.",
            "bn": "লুকানোর অর্থ নিলে একটা প্রশ্ন সামনে আসে, আর তাবারী নিজেই সেটা তোলেন: মানুষ নিজের করা কাজ নিজের কাছ থেকে লুকাবে কীভাবে? তাঁর জবাব, এখানে লুকানো মানে কাজটা ছেড়ে দেওয়া। নিজের অঙ্গের কাছ থেকে গুনাহ লুকানোর একটাই উপায়, গুনাহটা না করা। তাই তাঁর ভাষ্যে অর্থ দাঁড়ায়: তোমরা আড়াল হতে না, অর্থাৎ দুনিয়াতে আল্লাহর হারাম করা কাজ ছেড়ে দিতে না, এই ভয়ে যে আজ তোমাদের কান আর চোখ সাক্ষ্য দেবে। কুরতুবীর যুক্তিও এক। কেউ নিজের কাজ নিজের কাছ থেকে লুকাতে পারে না, তাই এখানে লুকানোর মানে গুনাহ ছেড়ে দেওয়া।"
          },
          {
            "en": "Ma'arif al-Qur'an makes the point in plain terms. A person who wants to commit a sin may hide it from other people, but how can he hide it from his own limbs? Once it is known that our ears, eyes, hands, feet, skin and hair will give true evidence when questioned, there is no way to hide a sin, and the only way to avoid the disgrace is to keep away from it. Read this way, the hiding reading arrives at the same door as Mujahid's guarding: the only cover that works is not doing it.",
            "bn": "মাআরিফুল কুরআন কথাটা সহজ ভাষায় বলে। গুনাহ করতে চাইলে মানুষ তা অন্য মানুষের কাছ থেকে লুকাতে পারে, কিন্তু নিজের অঙ্গপ্রত্যঙ্গের কাছ থেকে লুকাবে কী করে? যখন জানা গেল আমাদের কান, চোখ, হাত, পা, চামড়া, এমনকি চুলও জিজ্ঞাসিত হলে সত্য সাক্ষ্য দেবে, তখন গুনাহ লুকানোর আর কোনো পথ থাকে না। লাঞ্ছনা এড়ানোর একমাত্র উপায় গুনাহ থেকে দূরে থাকা। এভাবে পড়লে লুকানোর অর্থ গিয়ে মেশে মুজাহিদের সাবধানতার অর্থের সঙ্গে। যে আড়াল সত্যিই কাজে দেয়, তা হলো কাজটাই না করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Nothing, but Not Much",
          "bn": "অনেক কিছু অজানা, এই ভ্রম"
        },
        "p": [
          {
            "en": "The second half gives the reason: wa lakin zanantum anna-llaha la ya'lamu kathiran mimma ta'malun, but you thought that Allah does not know much of what you do. At-Tabari glosses zanantum as hasibtum, you reckoned: when you committed acts of disobedience in the world, you reckoned that Allah did not know much of your foul deeds, and that is why you did not shield yourselves and leave what He forbade. The Muyassar and as-Sa'di tie the thought to the sins themselves: in venturing on them you assumed it, and so what came from you came.",
            "bn": "দ্বিতীয় ভাগে কারণ: ওয়ালাকিন যানানতুম আন্নাল্লাহা লা ইয়া‘লামু কাসীরাম মিম্মা তা‘মালূন, বরং তোমরা ভেবেছিলে, তোমরা যা কর তার অনেক কিছুই আল্লাহ জানেন না। তাবারী যানানতুম-এর অর্থ করেন হাসিবতুম, তোমরা হিসাব কষে নিয়েছিলে। দুনিয়ায় আল্লাহর নাফরমানি করার সময় তোমরা ধরে নিয়েছিলে, তোমাদের অনেক নোংরা কাজ তিনি জানেন না। এ কারণেই তোমরা আড়াল খোঁজোনি, তাঁর হারাম করা কাজও ছাড়োনি। মুয়াসসার আর সা'দী ধারণাটাকে গুনাহের সঙ্গেই জুড়ে দেন। গুনাহে পা বাড়াতে গিয়েই তোমরা এমন ভেবেছিলে, আর তাই তোমাদের কাছ থেকে যা ঘটার তা-ই ঘটেছে।"
          },
          {
            "en": "Ibn Kathir puts it as a belief about extent: you did not believe that He knows all of your deeds. The word kathiran carries that. The thought was not that Allah knows nothing, but that a large part escapes Him. Al-Qurtubi adds what followed: so you argued over it, until your limbs testified against you with your deeds. Ma'arif al-Qur'an calls the assumption false against an evident matter, since any intelligent person could see that He who created him and gave him hearing and sight will know his deeds. What the thought led to is the next verse's subject.",
            "bn": "ইবন কাসীর একে দেখেন আল্লাহর জ্ঞানের পরিধি নিয়ে এক বিশ্বাস হিসেবে: তোমরা বিশ্বাস করতে না যে তিনি তোমাদের সব কাজ জানেন। কাসীরান শব্দটাই এ কথা বহন করে। ধারণাটা এমন ছিল না যে আল্লাহ কিছুই জানেন না। ধারণা ছিল, অনেকটাই তাঁর অগোচরে থেকে যায়। কুরতুবী এর পরের ঘটনাও জুড়ে দেন: তাই তোমরা এ নিয়ে তর্ক করলে, শেষে তোমাদের অঙ্গই তোমাদের কাজের সাক্ষ্য দিল। মাআরিফুল কুরআন বলে, এ ধারণা মিথ্যা, একটা সুস্পষ্ট বিষয়ের বিপরীত। যিনি মানুষকে সৃষ্টি করেছেন, শোনার আর দেখার শক্তি দিয়েছেন, তিনি যে তার কাজ জানবেন, যেকোনো বুদ্ধিমান মানুষই তা বুঝতে পারে। ধারণাটা তাদের কোথায় নিল, সেটা পরের আয়াতের বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Men by the House",
          "bn": "কাবার পাশে তিনজন"
        },
        "p": [
          {
            "en": "At-Tabari, Ibn Kathir, al-Qurtubi and al-Baghawi all attach an occasion to this verse, from Abdullah ibn Mas'ud. At-Tabari introduces it as a report that the verse came down because of a group who disputed among themselves over whether Allah knows what they say and speak in secret. The versions differ in detail; in some of at-Tabari's and Ibn Kathir's chains Ibn Mas'ud is hiding behind the coverings of the Ka'ba. One collection's wording is given here, whole, so that no two versions are blended.",
            "bn": "তাবারী, ইবন কাসীর, কুরতুবী আর বাগাভী সবাই এ আয়াতের সঙ্গে একটি শানে নুযূল জুড়ে দেন, আবদুল্লাহ ইবনে মাসউদ (রাঃ) থেকে। তাবারী একে পরিচয় করান এভাবে: বর্ণিত আছে, আয়াতটি নাজিল হয়েছিল একদল লোককে কেন্দ্র করে, যারা নিজেদের মধ্যে তর্ক করছিল যে তাদের গোপন কথাবার্তা আল্লাহ জানেন কি না। বর্ণনাগুলোর খুঁটিনাটিতে পার্থক্য আছে। তাবারী আর ইবন কাসীরের কোনো কোনো সনদে ইবনে মাসউদ (রাঃ) কাবার গিলাফের আড়ালে লুকিয়ে ছিলেন। দুটি বর্ণনা যেন মিশে না যায়, তাই এখানে একটি সংকলনের ভাষ্যই পুরোটা তুলে দেওয়া হলো।"
          },
          {
            "en": "Sahih al-Bukhari (4817), from Abdullah, as it appears in the published English, in the Dar-us-Salam numbering: \"There gathered near the House (i.e. the Ka`ba) two Quraishi persons and a person from Thaqif (or two persons from Thaqif and one from Quraish), and all of them with very fat bellies but very little intelligence. One of them said, 'Do you think that Allah hears what we say?'",
            "bn": "সহীহ বুখারী (৪৮১৭), আবদুল্লাহ (রাঃ) থেকে, দারুস সালামের নম্বর অনুযায়ী: কাবার কাছে দুজন কুরাইশি আর একজন সাকাফি জড়ো হলো, কিংবা দুজন সাকাফি আর একজন কুরাইশি। তাদের সবার পেটে চর্বি অনেক, অন্তরে বুঝ কম। তাদের একজন বলল, তোমাদের কী মনে হয়, আমরা যা বলি আল্লাহ কি তা শোনেন?"
          },
          {
            "en": "Another said, 'He hears us when we talk in a loud voice, but He doesn't hear us when we talk in a low tone.' The third said, 'If He can hear when we talk in a loud tone, then He can also hear when we speak in a low tone.' Then Allah, the Honorable, the Majestic revealed: 'And you have not been screening against yourself lest your ears, and eyes and your skins should testify against you....'\" That is the whole of the narration in this chain.",
            "bn": "আরেকজন বলল, আমরা জোরে বললে তিনি শোনেন, চুপিচুপি বললে শোনেন না। তৃতীয়জন বলল, জোরে বললে যদি শোনেন, তবে চুপিচুপি বললেও শোনেন। তখন মহান ও পরাক্রমশালী আল্লাহ নাজিল করলেন: ওয়ামা কুনতুম তাসতাতিরূনা আঁই ইয়াশহাদা আলাইকুম সাম‘উকুম ওয়ালা আবসারুকুম ওয়ালা জুলূদুকুম, তোমরা আড়াল হতে না এই ভয়ে যে তোমাদের কান, চোখ আর চামড়া তোমাদের বিরুদ্ধে সাক্ষ্য দেবে। এই সনদে বর্ণনাটি এতটুকুই, পুরোটা এখানে দেওয়া হলো।"
          },
          {
            "en": "The report stands in al-Bukhari's Sahih, which is his own judgement of it, and nothing more is claimed for it here. It fits the word kathiran closely. The second man does not deny that Allah hears; he only limits the hearing to what is said aloud, and the third man's reply is the correction. The description of the three is Ibn Mas'ud's, of three particular men on one day. It says nothing about the tribes it names or anyone descended from them, and licenses nothing against any living person or community.",
            "bn": "বর্ণনাটি বুখারী তাঁর সহীহ গ্রন্থে রেখেছেন, এটাই এর ব্যাপারে তাঁর নিজের রায়। এখানে এর বেশি কিছু দাবি করা হচ্ছে না। কাসীরান শব্দের সঙ্গে বর্ণনাটি খুব মেলে। দ্বিতীয় লোকটি আল্লাহর শোনাকে অস্বীকার করেনি। সে শুধু শোনাকে জোরে বলা কথার মধ্যে সীমিত করেছে, আর তৃতীয়জনের জবাবেই ভুলটা ধরা পড়ে। তিনজনের যে বর্ণনা, তা ইবনে মাসউদ (রাঃ)-এর, একটি দিনের নির্দিষ্ট তিনজন মানুষ সম্পর্কে। যে গোত্রগুলোর নাম এসেছে, তাদের বা তাদের বংশধরদের সম্পর্কে এতে কিছুই বলা হয়নি। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধেও এটি কোনো অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Witnesses Beyond Suspicion",
          "bn": "যে সাক্ষীকে সন্দেহ করা যায় না"
        },
        "p": [
          {
            "en": "Qatada, in at-Tabari's report, does not stop at the meaning of the word. He turns to the reader: by Allah, son of Adam, there are witnesses against you from your own body that cannot be accused, so watch them, and fear Allah in your secret affairs and your open ones, for nothing hidden is hidden from Him; darkness to Him is light, and the secret to Him is open. Then he adds: whoever is able to die thinking well of Allah, let him do so, and there is no power except with Allah.",
            "bn": "তাবারীর বর্ণনায় কাতাদা শব্দের অর্থে থেমে থাকেন না। তিনি পাঠকের দিকে ফেরেন: আল্লাহর কসম, হে আদমসন্তান, তোমার নিজের শরীরেই তোমার বিরুদ্ধে এমন সাক্ষী আছে, যাদের অভিযুক্ত করা যায় না। তাই তাদের খেয়াল রাখো। গোপনে আর প্রকাশ্যে আল্লাহকে ভয় করো, কারণ কোনো গোপন জিনিসই তাঁর কাছে গোপন নয়। অন্ধকার তাঁর কাছে আলো, আর গোপন কথা তাঁর কাছে খোলা। তারপর তিনি যোগ করেন: যে আল্লাহর প্রতি সুধারণা নিয়ে মরতে পারে, সে যেন তা-ই করে। আর আল্লাহর সাহায্য ছাড়া কোনো শক্তি নেই।"
          },
          {
            "en": "Al-Qurtubi gives more of Qatada's picture of the testimony. Your hearing will say: I heard the truth and did not take it in, and I heard what was not permitted. Your eyes will say: I saw the signs of Allah and took no lesson, and I looked at what was not permitted. The testimony, on this account, covers what the organ received and neglected as well as what it reached for. Qatada's closing words also sit beside the verse's second half: they had thought wrongly about Allah, and he urges the reader to think well of Him.",
            "bn": "কুরতুবী সাক্ষ্যের ব্যাপারে কাতাদার আরও কিছু কথা আনেন। তোমার কান বলবে: আমি সত্য শুনেছিলাম, কিন্তু মনে ধরে রাখিনি। আর যা শোনা জায়েজ ছিল না, তা-ও শুনেছি। তোমার চোখ বলবে: আল্লাহর নিদর্শন দেখেছিলাম, কিন্তু শিক্ষা নিইনি। আর যার দিকে তাকানো জায়েজ ছিল না, তার দিকেও তাকিয়েছি। এই বর্ণনায় সাক্ষ্য শুধু অঙ্গ কী করেছে তা নিয়ে নয়। অঙ্গ যা পেয়েছিল অথচ কাজে লাগায়নি, সেটাও সাক্ষ্যের অংশ। কাতাদার শেষ কথাটিও আয়াতের দ্বিতীয় ভাগের পাশেই বসে। তারা আল্লাহ সম্পর্কে ভুল ধারণা করেছিল, আর তিনি পাঠককে বলেন তাঁর প্রতি সুধারণা রাখতে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Body That Keeps Count",
          "bn": "শরীর রাখে হিসাব"
        },
        "p": [
          {
            "en": "The three readings of tastatirun ask three different things of a reader. Hiding asks whether I am covering my wrongs from people while doing them in front of my own eyes and ears. Guarding asks whether the thought of that testimony ever stops my hand. Expecting asks whether I believe in it at all. The commentators who answer the first, at-Tabari, al-Qurtubi and Ma'arif al-Qur'an, give the same remedy: the only real cover is leaving the sin. Qatada's remedy is watchfulness, in secret and in the open alike.",
            "bn": "তাসতাতিরূন-এর তিন পাঠ পাঠকের কাছে তিনটি আলাদা প্রশ্ন রাখে। লুকানোর পাঠ জিজ্ঞেস করে, আমি কি মানুষের চোখ থেকে গুনাহ ঢাকি, অথচ করি নিজের চোখ-কানের সামনেই? সাবধানতার পাঠ জিজ্ঞেস করে, সেই সাক্ষ্যের কথা ভেবে আমার হাত কখনো থামে কি? ধারণার পাঠ জিজ্ঞেস করে, আমি আদৌ তা বিশ্বাস করি তো? প্রথম প্রশ্নের জবাব যাঁরা দেন, সেই তাবারী, কুরতুবী আর মাআরিফুল কুরআন একই উপায় বলেন: আসল আড়াল হলো গুনাহটাই ছেড়ে দেওয়া। কাতাদার উপায় হলো সজাগ থাকা, গোপনে যেমন, প্রকাশ্যেও তেমন।"
          },
          {
            "en": "The second half asks something quieter. Few believers would say that Allah does not know what they do. But the verse names a thought of degree, not much rather than nothing, and that thought can live inside a person who would deny it in words. The second man by the House did not doubt that Allah hears; he only drew a line at the whisper. The third man's reasoning is the one to keep: if He hears the loud, He hears the low. Whatever my eyes, ears and skin are part of, He already knows.",
            "bn": "দ্বিতীয় ভাগের প্রশ্নটা আরও নিঃশব্দ। কোনো মুমিন মুখে বলবে না যে আল্লাহ তার কাজ জানেন না। কিন্তু আয়াত যে ধারণার কথা বলে, তা মাত্রার। কিছুই জানেন না, এমন নয়, বরং অনেকটা জানেন না। মুখে যে এ কথা অস্বীকার করবে, তার ভেতরেও এই ধারণা বাসা বাঁধতে পারে। কাবার পাশের দ্বিতীয় লোকটি সন্দেহ করেনি যে আল্লাহ শোনেন। সে শুধু ফিসফিসানির কাছে এসে একটা সীমা টেনেছিল। মনে রাখার মতো যুক্তি তৃতীয়জনের: জোরের কথা যিনি শোনেন, তিনি নিচু স্বরের কথাও শোনেন। আমার চোখ, কান আর চামড়া যাতেই শামিল থাকুক, তিনি তা আগেই জানেন।"
          }
        ]
      }
    ]
  },
  "41:23": {
    "sections": [
      {
        "h": {
          "en": "The Thought Handed Back",
          "bn": "ফিরিয়ে দেওয়া ধারণা"
        },
        "p": [
          {
            "en": "Wa dhalikum zannukumu-lladhi zanantum bi-rabbikum ardakum fa-asbahtum mina-l-khasirin: and that thought of yours, which you thought about your Lord, has ruined you, and you have become among the losers. It is nine words in Arabic, and they close a scene that began at 41:19, where the enemies of Allah are driven to the Fire and their hearing, eyes and skins testify against them. The verse before ended on a thought: you assumed that Allah does not know much of what you do. This verse names that thought once more and says what it did.",
            "bn": "ওয়া যালিকুম যান্নুকুমুল্লাযী যানানতুম বিরাব্বিকুম আরদাকুম ফাআসবাহতুম মিনাল খাসিরীন: তোমাদের রব সম্পর্কে তোমরা যে ধারণা পোষণ করতে, তোমাদের সেই ধারণাই তোমাদের ধ্বংস করেছে, ফলে তোমরা ক্ষতিগ্রস্তদের দলে শামিল হয়ে গেছ। আরবিতে মাত্র নয়টি শব্দ। এগুলো দিয়ে শেষ হচ্ছে সেই দৃশ্য, যার শুরু ৪১:১৯ আয়াতে। সেখানে আল্লাহর দুশমনদের জাহান্নামের দিকে হাঁকিয়ে নেওয়া হয়, আর তাদের কান, চোখ ও চামড়া তাদের বিরুদ্ধে সাক্ষ্য দেয়। আগের আয়াত থেমেছিল এক ধারণায়: তোমরা ভাবতে, তোমরা যা কর তার অনেক কিছুই আল্লাহ জানেন না। এ আয়াত সেই ধারণার নাম আবার মুখে আনে, আর জানিয়ে দেয় তা কী করেছে।"
          },
          {
            "en": "The people addressed are those whom 41:19 names, a'da' Allah, the enemies of Allah, in a scene on the Day of Judgement. The verse describes what it describes and licenses nothing against any living person or community; no one may take its words and aim them at a neighbour, a rival or any group. What it gives a reader is a question about himself, since everyone holds some thought of his Lord. The commentators below spend most of their effort on what makes such a thought save or ruin.",
            "bn": "যাদের সম্বোধন করা হচ্ছে, ৪১:১৯ আয়াত তাদের নাম দিয়েছে আ'দাউল্লাহ, আল্লাহর দুশমন। দৃশ্যটি কিয়ামতের দিনের। আয়াত যা বর্ণনা করে, শুধু সেটুকুই বর্ণনা করে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। এর কথাগুলো তুলে নিয়ে কোনো প্রতিবেশী, প্রতিদ্বন্দ্বী বা কোনো দলের দিকে তাক করার অধিকারও কারও নেই। পাঠকের হাতে আয়াতটি তুলে দেয় নিজের সম্পর্কে একটি প্রশ্ন, কারণ রব সম্পর্কে কোনো না কোনো ধারণা সবার মনেই থাকে। নিচের তাফসীরকারেরা বেশির ভাগ মনোযোগ দিয়েছেন এই প্রশ্নে: কোন ধারণা মানুষকে বাঁচায়, আর কোনটি ডোবায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Thought Under Charge",
          "bn": "যে ধারণার বিচার হচ্ছে"
        },
        "p": [
          {
            "en": "Most of the commentators fetched here read dhalikum, that, as pointing straight back to 41:22. At-Tabari paraphrases: this that came from you in the world, your thinking that Allah does not know much of what you do of your foul and evil deeds, is the thought you thought about your Lord, and it ruined you. Al-Baghawi says it in fewer words: your thinking that Allah does not know much of what you do, that ruined you. Ibn Kathir, in the English abridgement, calls it this evil thought: your belief that Allah did not know much of what you were doing.",
            "bn": "এখানে সংগৃহীত তাফসীরকারদের বেশির ভাগের মতে যালিকুম, অর্থাৎ 'ওই', সোজা ইঙ্গিত করছে ৪১:২২ আয়াতের দিকে। তাবারী ব্যাখ্যা করেন এভাবে: দুনিয়ায় তোমাদের পক্ষ থেকে যা ছিল, মানে তোমাদের কুৎসিত ও মন্দ কাজের অনেকটাই আল্লাহ জানেন না বলে যে ধারণা, সেটাই রব সম্পর্কে তোমাদের সেই ধারণা, আর তা-ই তোমাদের ধ্বংস করেছে। বাগাভী বলেন আরও সংক্ষেপে: তোমরা যা কর তার অনেক কিছুই আল্লাহ জানেন না, তোমাদের এই ধারণাই তোমাদের ধ্বংস করেছে। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ একে বলে মন্দ ধারণা: তোমরা যা করতে তার অনেক কিছুই আল্লাহ জানতেন না, তোমাদের এই বিশ্বাস।"
          },
          {
            "en": "Ma'arif al-Qur'an, reading 41:22 to 41:25 together, says that this false assumption encouraged them to commit shirk and kufr, and that this is the meaning of verse 23. The Muyassar calls it simply your evil thought. As-Sa'di draws the circle wider. For him it is the bad thought, in that you thought of Him what does not befit His majesty. That takes in the assumption of 41:22 without stopping there: on his wording, the charge covers any thought of Allah that is unworthy of Him.",
            "bn": "মাআরিফুল কুরআন ৪১:২২ থেকে ৪১:২৫ পর্যন্ত আয়াত একসঙ্গে পড়ে বলে, এই ভুল ধারণাই তাদের শিরক ও কুফরে সাহস জুগিয়েছিল, আর ২৩ নম্বর আয়াতের অর্থ এটাই। মুয়াসসার একে শুধু বলে তোমাদের মন্দ ধারণা। সা'দী বৃত্তটা আরও বড় করে আঁকেন। তাঁর মতে এ হলো মন্দ ধারণা, কারণ তোমরা তাঁর সম্পর্কে এমন কিছু ভেবেছ যা তাঁর মহিমার উপযুক্ত নয়। ৪১:২২ আয়াতের ধারণাটি এর ভেতরে পড়ে, তবে কথা সেখানেই শেষ নয়। তাঁর ভাষা অনুযায়ী অভিযোগটি আল্লাহ সম্পর্কে এমন যেকোনো ধারণার বেলায় খাটে, যা তাঁর শান অনুযায়ী নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb of Perishing",
          "bn": "বিনাশের ক্রিয়া"
        },
        "p": [
          {
            "en": "Ardakum is the verb on which the verse turns. At-Tabari glosses it as ahlakakum, it destroyed you, and sets out the usage: arda fulanan, he brought so-and-so down, when he destroyed him; radiya, he perished, and from it rada, perishing. He cites a line of al-A'sha in which rada has that sense and explains its second half: how many a man has perished whose family never stirred from home. Then he gives as-Suddi's gloss, ahlakakum, and says the people of interpretation said the same.",
            "bn": "আরদাকুম, এ আয়াতের কেন্দ্রের ক্রিয়া। তাবারী এর অর্থ করেন আহলাকাকুম, তোমাদের ধ্বংস করেছে। ব্যবহারটাও তিনি দেখান: আরদা ফুলানান, অমুককে ধ্বংস করল। আর রাদিয়া মানে সে ধ্বংস হলো, এ থেকেই রাদা, বিনাশ। এরপর তিনি কবি আ'শার একটি চরণ আনেন, যেখানে রাদা এই অর্থেই এসেছে। চরণের দ্বিতীয় অংশের ব্যাখ্যা তিনি দেন এভাবে: কত মানুষ ধ্বংস হয়ে গেছে, অথচ তার পরিবার ঘর ছেড়ে কোথাও যায়নি। তারপর তিনি সুদ্দীর ব্যাখ্যা আনেন, আহলাকাকুম, আর বলেন তাফসীরের আলেমরাও এমনই বলেছেন।"
          },
          {
            "en": "Some add where the ruin led. Al-Qurtubi reads ardakum as: it destroyed you and brought you into the Fire. The Muyassar has the same pair: your evil thought destroyed you and brought you into the Fire. Al-Baghawi gives ahlakakum and then records from Ibn 'Abbas: it cast you into the Fire. As-Sa'di keeps to the bare gloss, ahlakakum. So the verb is read either as ruin itself or as ruin together with its destination, and none of them sets the two readings against each other.",
            "bn": "কেউ কেউ যোগ করেন, এই ধ্বংস তাদের কোথায় নিয়ে গেল। কুরতুবী আরদাকুম পড়েন এভাবে: তোমাদের ধ্বংস করেছে, আর জাহান্নামে পৌঁছে দিয়েছে। মুয়াসসারেও একই জোড়া: তোমাদের মন্দ ধারণা তোমাদের ধ্বংস করেছে, তোমাদের জাহান্নামে নিয়ে গেছে। বাগাভী আহলাকাকুম বলার পর ইবন আব্বাস (রাঃ) থেকে উল্লেখ করেন: তোমাদের জাহান্নামে ছুঁড়ে ফেলেছে। সা'দী থাকেন শুধু আহলাকাকুম অর্থে। তাহলে ক্রিয়াটির পাঠ দুই রকম: কেবল ধ্বংস, অথবা ধ্বংস আর তার গন্তব্য একসঙ্গে। তাঁদের কেউ এ দুটিকে পরস্পরের বিপক্ষে দাঁড় করাননি।"
          },
          {
            "en": "At-Tabari also parses the sentence. Dhalikum is the subject and zannukum its predicate: that is your thought. Ardakum can then stand in the place of an accusative, meaning ruining you; or it can open a fresh clause in the nominative, meaning: it is what ruins you. For the second he compares tilka ayatu-l-kitabi-l-hakim, hudan wa rahmatun (31:2 and 31:3), in the reading of those who put those words in the nominative. Then he gives the sense of the whole: this thought you held of your Lord, that He does not know much of what you do, is what destroyed you.",
            "bn": "তাবারী বাক্যটির গঠনও খুলে দেখান। যালিকুম উদ্দেশ্য, যান্নুকুম বিধেয়: ওই হলো তোমাদের ধারণা। এরপর আরদাকুম নসবের জায়গায় বসতে পারে, তখন অর্থ 'তোমাদের ধ্বংস করে'। আবার রফা নিয়ে নতুন বাক্যও শুরু করতে পারে, তখন অর্থ 'যা তোমাদের ধ্বংসকারী'। দ্বিতীয়টির নজির হিসেবে তিনি আনেন তিলকা আয়াতুল কিতাবিল হাকীম, হুদান ওয়া রাহমাতুন (৩১:২ ও ৩১:৩), যাঁরা শেষ শব্দগুলো রফা দিয়ে পড়েন তাঁদের পাঠে। শেষে তিনি পুরো কথার অর্থ বলেন: রব সম্পর্কে তোমাদের এই ধারণা, যে তোমরা যা কর তার অনেক কিছু তিনি জানেন না, এটাই তোমাদের ধ্বংস করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Losers Gave Up",
          "bn": "ক্ষতিগ্রস্তরা কী হারাল"
        },
        "p": [
          {
            "en": "Fa-asbahtum mina-l-khasirin: and you have become among the losers. At-Tabari reads it as: so today you have become among those who perished. Then he names the loss as an exchange gone wrong. You were cheated, he says, by selling your places in Paradise for the places in the Fire that belonged to the people of Paradise. On his reading a dwelling in the Garden was there for them, and they gave it away for one in the Fire. The loss is not only what they now suffer, but what they had and traded.",
            "bn": "ফাআসবাহতুম মিনাল খাসিরীন: ফলে তোমরা ক্ষতিগ্রস্তদের দলে শামিল হয়ে গেছ। তাবারী এর অর্থ করেন: আজ তোমরা ধ্বংসপ্রাপ্তদের অন্তর্ভুক্ত। তারপর তিনি ক্ষতিটাকে বলেন এক ঠকে যাওয়া লেনদেন। তাঁর কথায়, তোমরা ঠকেছ, কারণ জান্নাতে তোমাদের যে ঠিকানা ছিল, তা তোমরা বেচে দিয়েছ জাহান্নামে জান্নাতবাসীদের জন্য রাখা ঠিকানার বদলে। তাঁর পাঠে জান্নাতে তাদের জন্য একটি বাসস্থান তৈরি ছিল, আর তারা তা দিয়ে দিল জাহান্নামের একটি জায়গার বিনিময়ে। তাই ক্ষতি শুধু এখনকার কষ্ট নয়, বরং যা তাদের হাতে ছিল আর যা তারা হাতছাড়া করেছে।"
          },
          {
            "en": "Others say what was lost lay nearer home. The Muyassar: you have become today among the losers, who lost themselves and their families. Ibn Kathir, in the English abridgement, places it at the scene of Resurrection: you have lost your own selves and your families. As-Sa'di adds a third thing, their religion: losers of themselves, their families and their religions, because of the deeds that their ugly thought of their Lord made binding on them. Then, he says, the word of punishment and misery became due, with lasting abode in a punishment that does not ease for a single hour.",
            "bn": "অন্যরা বলেন, হারানো জিনিসটা আরও কাছের। মুয়াসসার: আজ তোমরা সেই ক্ষতিগ্রস্তদের দলে, যারা নিজেদের ও নিজেদের পরিবারকে হারিয়েছে। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ কথাটা রাখে পুনরুত্থানের ময়দানে: তোমরা নিজেদের হারিয়েছ, হারিয়েছ নিজেদের পরিবার। সা'দী যোগ করেন তৃতীয় একটি জিনিস, দ্বীন। তাঁর মতে তারা নিজেদের, পরিবারের আর দ্বীনের দিক থেকে ক্ষতিগ্রস্ত। কারণ সেইসব আমল, যা রব সম্পর্কে তাদের কুৎসিত ধারণা তাদের ওপর অবধারিত করে দিয়েছিল। তারপর, তিনি বলেন, শাস্তি ও দুর্ভাগ্যের ফয়সালা তাদের ওপর সাব্যস্ত হলো, আর অবধারিত হলো এমন আযাবে চিরকাল থাকা, যা এক ঘণ্টার জন্যও হালকা হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Word, Two Thoughts",
          "bn": "এক শব্দ, দুই ধারণা"
        },
        "p": [
          {
            "en": "Qatada is reported on the word zann twice, and the two reports point different ways. In at-Tabari he says: thought is of two kinds, a thought that saves and a thought that ruins. The saving kind he finds in alladhina yazunnuna annahum mulaqu rabbihim, those who are certain they will meet their Lord (2:46), and in inni zanantu anni mulaqin hisabiyah, I was certain I would meet my account (69:20). That, he says, is the saving thought, a thought of certainty; here, in this verse, is the ruining one. The report then sets beside it the deniers' words in 45:32: we only assume, and we are not convinced.",
            "bn": "যান্ন শব্দটি নিয়ে কাতাদা থেকে দুটি বর্ণনা আছে, আর দুটির দিক আলাদা। তাবারীর বর্ণনায় তিনি বলেন: ধারণা দুই রকম, একটি বাঁচায়, আরেকটি ধ্বংস করে। বাঁচানোর ধারণা তিনি খুঁজে পান আল্লাযীনা ইয়াযুন্নূনা আন্নাহুম মুলাকূ রাব্বিহিম আয়াতে: যারা নিশ্চিত জানে, তারা তাদের রবের সঙ্গে সাক্ষাৎ করবে (২:৪৬)। আর ইন্নী যানানতু আন্নী মুলাকিন হিসাবিয়াহ আয়াতে: আমি নিশ্চিত জানতাম, আমার হিসাবের মুখোমুখি হব (৬৯:২০)। তাঁর মতে এটাই বাঁচানোর ধারণা, নিশ্চিত বিশ্বাসের ধারণা। আর এখানে, এ আয়াতে, আছে ধ্বংসের ধারণা। বর্ণনাটি এর পাশে রাখে ৪৫:৩২ আয়াতে অস্বীকারকারীদের কথা: আমরা কেবল অনুমান করি, আমরা নিশ্চিত নই।"
          },
          {
            "en": "Al-Qurtubi gives Qatada in another form. Early in his comment: az-zann here means knowledge, 'ilm. Later he gives the two kinds again, a thought that saves and one that ruins, together with Qatada's urging to die thinking well of Allah, which the page on 41:22 has already given. How 'knowledge' fits a thought that ruined is not explained in what was fetched. Both lines are kept here as al-Qurtubi and at-Tabari give them, with no ruling between them. What they share is that zann in the Qur'an is not always a guess.",
            "bn": "কুরতুবী কাতাদার কথা আনেন অন্যভাবে। তাঁর আলোচনার শুরুতে আছে: এখানে যান্ন মানে ইলম, জানা। পরে তিনি আবার দুই রকম ধারণার কথা আনেন, একটি বাঁচায়, একটি ধ্বংস করে। সঙ্গে আনেন আল্লাহর প্রতি ভালো ধারণা নিয়ে মৃত্যুবরণের ব্যাপারে কাতাদার উৎসাহ, যা ৪১:২২ আয়াতের পাতায় আগেই এসেছে। যে ধারণা ধ্বংস ডেকে আনল, তার সঙ্গে 'জানা' অর্থটি কীভাবে মেলে, সংগৃহীত লেখায় তার ব্যাখ্যা নেই। কুরতুবী আর তাবারী যেভাবে দিয়েছেন, দুটি কথাই এখানে সেভাবে রাখা হলো, কোনোটির পক্ষে রায় না দিয়ে। দুটির মধ্যে মিল এটুকু: কুরআনে যান্ন সব সময় আন্দাজ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "From Belief to Daring",
          "bn": "ধারণা থেকে দুঃসাহস"
        },
        "p": [
          {
            "en": "At-Tabari's paraphrase also shows how a thought ruins. This thought, he says, destroyed you because for its sake you grew bold against what Allah had made sacred, went ahead into it, and committed what He had forbidden you. The thought did not ruin them on its own. It took away the restraint, and the deeds came after. That is the link between the private assumption of 41:22 and the ruin announced here.",
            "bn": "তাবারীর ব্যাখ্যা এটাও দেখায়, একটি ধারণা কীভাবে ধ্বংস ডেকে আনে। তাঁর কথায়, এই ধারণা তোমাদের ধ্বংস করেছে, কারণ এরই ভরসায় তোমরা আল্লাহর ঘোষিত হারামের ব্যাপারে দুঃসাহসী হয়েছিলে, সেদিকে এগিয়ে গিয়েছিলে, আর তিনি যা নিষেধ করেছিলেন তাতে লিপ্ত হয়েছিলে। ধারণা একা তাদের ডোবায়নি। ধারণাটা লাগাম খুলে দিয়েছিল, আমল এসেছে তার পরে। ৪১:২২ আয়াতের গোপন অনুমান আর এ আয়াতে ঘোষিত ধ্বংসের মাঝে যোগসূত্র এটাই।"
          },
          {
            "en": "Al-Hasan al-Basri drew the general rule. Ma'mar reports, in at-Tabari and in Ibn Kathir, that al-Hasan recited this verse and said: people act only in proportion to their thoughts of their Lord. The believer thought well of Allah and so acted well; the disbeliever and the hypocrite thought ill and so acted ill. Then he recited 41:22 and this verse. In Ibn Kathir's telling, he had first cited from the Prophet ﷺ a saying of Allah about being with His servant at his thought of Him.",
            "bn": "হাসান বসরী এ থেকে একটি সাধারণ নিয়ম টানেন। তাবারী ও ইবন কাসীরে মা'মারের বর্ণনা: হাসান এ আয়াত তিলাওয়াত করে বললেন, মানুষ তার রব সম্পর্কে যেমন ধারণা রাখে, ঠিক সেই মাপেই আমল করে। মুমিন আল্লাহর প্রতি ভালো ধারণা রেখেছে, তাই ভালো আমল করেছে। কাফির আর মুনাফিক মন্দ ধারণা রেখেছে, তাই মন্দ আমল করেছে। তারপর তিনি ৪১:২২ আর এ আয়াত তিলাওয়াত করলেন। ইবন কাসীরের বর্ণনায়, এর আগে তিনি নবী ﷺ থেকে আল্লাহর একটি বাণী উল্লেখ করেছিলেন, যার বিষয়: বান্দা তাঁর সম্পর্কে যেমন ধারণা রাখে, তিনি সেখানেই তার সঙ্গে আছেন।"
          },
          {
            "en": "In at-Tabari, Qatada gives the saying with only 'it was mentioned to us'; neither tafsir grades either form. Sahih Muslim (2675d) has it from Abu Huraira, that Allah's Messenger ﷺ said Allah stated: \"I live in the thought of My servant as he thinks of Me and with him as he calls Me.\" That is the whole narration in this chain; Muslim gives no grading beyond placing it in his Sahih, and does not attach it to this verse. Ma'mar also passes on, from an unnamed man, a report of someone led to the Fire who appeals to his thought of his Lord; it is ungraded and only noted.",
            "bn": "তাবারীতে কাতাদাও বাণীটি আনেন, শুধু 'আমাদের কাছে উল্লেখ করা হয়েছে' বলে। কোনো তাফসীরই কোনো রূপের মান উল্লেখ করেনি। সহীহ মুসলিমে (২৬৭৫d) বাণীটি আছে আবু হুরায়রা (রাঃ) থেকে: রাসূলুল্লাহ ﷺ বলেছেন, আল্লাহ বলেন, \"আমার বান্দা আমার সম্পর্কে যেমন ধারণা করে, আমি তার সেই ধারণার কাছেই থাকি; আর সে যখন আমাকে ডাকে, আমি তার সঙ্গে থাকি।\" এই সনদে বর্ণনাটি এতটুকুই। সহীহ গ্রন্থে রাখার বাইরে মুসলিম আলাদা কোনো মান বলেননি, আর এ আয়াতের সঙ্গেও একে জুড়ে দেননি। মা'মার এক অনামা ব্যক্তির কাছ থেকে আরেকটি বর্ণনাও দেন: জাহান্নামের দিকে নিয়ে যাওয়া এক ব্যক্তি রব সম্পর্কে নিজের ধারণার দোহাই দেয়। এর কোনো মান উল্লেখ নেই, তাই এখানে কেবল নামটুকু নেওয়া হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Hope With Empty Hands",
          "bn": "খালি হাতে আশা"
        },
        "p": [
          {
            "en": "If thinking ill of Allah ruins, is any good thought enough? Al-Qurtubi gives al-Hasan's answer. A people, al-Hasan said, were kept busy by wishful hopes until they left the world with no good deed to their name, and one of them says: I think well of my Lord. He lied; had he thought well of Him, he would have acted well. Then he recited this verse. On this account, a good opinion that leaves no trace in conduct has only borrowed the name.",
            "bn": "আল্লাহ সম্পর্কে মন্দ ধারণা যদি ধ্বংস ডেকে আনে, তবে যেকোনো ভালো ধারণাই কি যথেষ্ট? কুরতুবী হাসান বসরীর জবাব আনেন। হাসান বলেন, একদল মানুষকে মিছে আশা এমনভাবে ভুলিয়ে রাখল যে তারা দুনিয়া ছেড়ে গেল একটি নেক আমলও সঙ্গে না নিয়ে। আর তাদের কেউ বলে, আমি আমার রবের প্রতি ভালো ধারণা রাখি। সে মিথ্যা বলেছে। সত্যিই ভালো ধারণা রাখলে সে ভালো আমলও করত। তারপর তিনি এ আয়াত তিলাওয়াত করেন। এ হিসাবে, যে ভালো ধারণার কোনো ছাপ আমলে পড়ে না, সে কেবল নামটা ধার করেছে।"
          },
          {
            "en": "Al-Qurtubi also records, without a chain, words of 'Umar ibn al-Khattab on this verse: these were people who kept up their sins, did not repent of them and leaned on forgiveness, until they left the world bankrupt. Then he recited the verse. 'Umar does not describe them as doubting Allah's knowledge, as in 41:22; they counted on His forgiveness, yet he reads the same words over them. Beside al-Hasan, the verse warns against two thoughts that look like opposites: that Allah will not see, and that He will pass over sins never repented of.",
            "bn": "কুরতুবী এ আয়াত প্রসঙ্গে উমর ইবনুল খাত্তাব (রাঃ)-এর একটি কথাও আনেন, কোনো সনদ ছাড়া: এরা এমন লোক, যারা গুনাহে লেগে থাকত, তা থেকে তওবা করত না, আর মাগফিরাতের ভরসায় বসে থাকত। শেষে দুনিয়া থেকে বিদায় নিল দেউলিয়া হয়ে। তারপর তিনি আয়াতটি পড়েন। ৪১:২২ আয়াতের মতো আল্লাহর জানায় সন্দেহের কথা উমর (রাঃ) তাদের ব্যাপারে বলেননি। তারা ভরসা করেছিল তাঁর ক্ষমার ওপর, তবু তিনি তাদের ওপর একই কথা পড়েন। হাসানের কথার পাশে রাখলে আয়াতটি এমন দুটি ধারণা থেকে সাবধান করে, যা বাইরে থেকে উল্টো মনে হয়: আল্লাহ দেখবেন না, আর তওবা ছাড়া গুনাহও তিনি এমনিই ছেড়ে দেবেন।"
          },
          {
            "en": "The command to think well of Allah stands in Sahih Muslim (2877c): \"Jabir b. 'Abdullah al-Ansari reported: I heard Allah's Messenger (ﷺ) say three days before his death: None of you should die but hoping only good from Allah, the Exalted and Glorious.\" That is the whole narration in this chain, and Muslim gives it with no mention of this verse. Ibn Kathir relays from Ahmad a longer form, through Abu z-Zubayr from Jabir, that joins it to this verse; al-Qurtubi has a similar form without a chain. Neither grades it, so nothing here rests on the addition.",
            "bn": "আল্লাহর প্রতি ভালো ধারণা রাখার নির্দেশ সহীহ মুসলিমে আছে (২৮৭৭c): \"জাবির ইবন আবদুল্লাহ আল-আনসারী (রাঃ) বলেন, আমি রাসূলুল্লাহ ﷺ-কে তাঁর ইন্তেকালের ৩ দিন আগে বলতে শুনেছি: তোমাদের কেউ যেন মৃত্যুবরণ না করে, যদি না সে মহান ও মহিমান্বিত আল্লাহর কাছে কেবল কল্যাণেরই আশা রাখে।\" এই সনদে বর্ণনাটি এতটুকুই, আর মুসলিম এতে এ আয়াতের কোনো উল্লেখ আনেননি। ইবন কাসীর আহমাদ থেকে একটি দীর্ঘতর রূপ আনেন, আবুয যুবাইর হয়ে জাবির (রাঃ) থেকে, যা নির্দেশটিকে এ আয়াতের সঙ্গে জুড়ে দেয়। কুরতুবীতেও কাছাকাছি একটি রূপ আছে, সনদ ছাড়া। কেউই এর মান উল্লেখ করেননি, তাই এখানে কোনো কথা সেই বাড়তি অংশের ওপর দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Thinking Well, Acting Well",
          "bn": "ভালো ধারণা, ভালো আমল"
        },
        "p": [
          {
            "en": "The verse is spoken to others, at the edge of the Fire, and settles nothing about anyone a reader knows. Nor is it a tool for sorting the people around me into those who think well of Allah and those who think ill. Turned inward, it asks a plain question: what do I actually think of my Lord, and where does it show? Al-Hasan's rule says it shows in conduct. If my private habits only make sense on the assumption that He does not see much, then 41:22 names a thought I hold, whatever I say aloud.",
            "bn": "আয়াতের কথা অন্যদের উদ্দেশে, জাহান্নামের কিনারায়। পাঠক যাদের চেনেন, তাদের কারও ব্যাপারে এটি কিছুই মীমাংসা করে না। আশপাশের মানুষকে আল্লাহর প্রতি ভালো ধারণাওয়ালা আর মন্দ ধারণাওয়ালা, এই দুই দলে ভাগ করার হাতিয়ারও এটি নয়। তবে নিজের দিকে ফেরালে আয়াতটি একটি সোজা প্রশ্ন রাখে: আমার রব সম্পর্কে আমি আসলে কী ভাবি, আর তা কোথায় দেখা যায়? হাসানের নিয়ম বলে, দেখা যায় আমলে। আমার গোপন অভ্যাসগুলো যদি কেবল এই ধরে নিলেই অর্থবহ হয় যে তিনি অনেক কিছু দেখেন না, তবে মুখে যা-ই বলি, ৪১:২২ আয়াত আমার মনের একটি ধারণারই নাম নিচ্ছে।"
          },
          {
            "en": "If my sins sit unrepented because He is forgiving, 'Umar's words name that thought. Neither warning makes the good thought suspect. The Prophet ﷺ said that none should die except hoping only good from Allah, and the saying al-Hasan recited ties Allah's being with His servant to how he thinks of Him and calls on Him. The thought that saves, in Qatada's terms, carries certainty: the servant expects to meet his Lord and his account. Such a thought does not sit still; it repents and calls on Him. The thought that ruins leaves the hands free.",
            "bn": "আর তিনি ক্ষমাশীল বলে যদি আমার গুনাহগুলো তওবা ছাড়াই পড়ে থাকে, তবে উমর (রাঃ)-এর কথা সেটারই নাম নেয়। এই দুই সতর্কবাণীর কোনোটিই ভালো ধারণাকে সন্দেহের পাত্র বানায় না। নবী ﷺ বলেছেন, কেউ যেন আল্লাহর কাছে কেবল কল্যাণের আশা রেখেই মারা যায়। আর হাসান যে বাণী পড়েছিলেন, তাতে বান্দার সঙ্গে আল্লাহর থাকাকে জুড়ে দেওয়া হয়েছে তাঁর প্রতি বান্দার ধারণা আর তাঁকে ডাকার সঙ্গে। কাতাদার ভাষায় বাঁচানোর ধারণায় থাকে নিশ্চয়তা: বান্দা জানে, সে তার রবের আর নিজের হিসাবের মুখোমুখি হবে। এমন ধারণা বসে থাকে না, তওবা করে, তাঁকে ডাকে। ধ্বংসের ধারণা হাত দুটোকে লাগামহীন ছেড়ে দেয়।"
          }
        ]
      }
    ]
  },
  "41:25": {
    "sections": [
      {
        "h": {
          "en": "Companions Made Available",
          "bn": "সঙ্গী জুটিয়ে দেওয়া"
        },
        "p": [
          {
            "en": "Wa qayyadna lahum quranā': and We assigned to them companions. The verses before this one stand on the Day of Judgment, where hearing, sight and skin testify against their owners (41:20), where a false assumption about Allah is named as the thing that ruined them (41:23), and where the Fire is their residence whether they endure it or plead (41:24). Here the passage turns back to the life before that Day and shows one of the forces that shaped it: companions who stood beside these people and made things look fair to them.",
            "bn": "ওয়া কাইয়াদনা লাহুম কুরানা: আর আমি তাদের জন্য সঙ্গী জুটিয়ে দিয়েছিলাম। এর আগের আয়াতগুলো দাঁড়িয়ে আছে বিচারের দিনে। সেখানে কান, চোখ আর চামড়া নিজের মালিকের বিরুদ্ধে সাক্ষ্য দেয় (৪১:২০)। আল্লাহ সম্পর্কে তাদের ভুল ধারণাই যে তাদের ডুবিয়েছে, সে কথা বলে দেওয়া হয় (৪১:২৩)। আর তারা সবর করুক বা মিনতি করুক, আগুনই তাদের ঠিকানা (৪১:২৪)। এই আয়াতে এসে বর্ণনা ফিরে যায় সেই দিনের আগের জীবনে। দেখায়, কোন জিনিস তাদের সেই জীবন গড়ে দিয়েছিল। তার একটি হলো কিছু সঙ্গী, যারা পাশে থেকে সবকিছু তাদের চোখে সুন্দর করে তুলত।"
          },
          {
            "en": "The verb carries much of the meaning. Al-Qurtubi explains qayyada Allahu fulanan li-fulan as Allah bringing one person to another and putting him within his reach, and quotes al-Qushayri: qayyada Allahu li rizqan, Allah made provision available to me just as I had sought it. He adds that taqyid can also mean exchange, as in muqayada, trading goods for goods. Al-Baghawi glosses the word as We sent and We appointed, and records Muqatil's We prepared and az-Zajjaj's We arranged for them. As-Sa'di reads it as We decreed for them.",
            "bn": "অর্থের অনেকটা ভার বইছে ক্রিয়াটি। কুরতুবী বলেন, কাইয়াদাল্লাহু ফুলানান লি-ফুলান মানে আল্লাহ একজনকে আরেকজনের কাছে এনে দিলেন, তার নাগালে পৌঁছে দিলেন। এর সঙ্গে তিনি কুশাইরীর উদাহরণ আনেন: কাইয়াদাল্লাহু লী রিযকান, অর্থাৎ যেমনটা চেয়েছিলাম, আল্লাহ তেমনি রিযিক জুটিয়ে দিলেন। তিনি আরও বলেন, তাকয়ীদ শব্দে বদলের অর্থও আছে। মুকায়াদা মানে পণ্যের বদলে পণ্য দেওয়া। বাগাভী অর্থ করেন: আমি পাঠালাম, তাদের উপর লাগিয়ে দিলাম। মুকাতিলের ব্যাখ্যা তিনি আনেন, আমি প্রস্তুত করে রাখলাম, আর যাজ্জাজের ব্যাখ্যা, আমি তাদের জন্য ব্যবস্থা করে দিলাম। সা'দীর পাঠে এর অর্থ: আমি তাদের জন্য নির্ধারণ করে দিলাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Devils, People, or Both",
          "bn": "শয়তান, মানুষ, নাকি দুই-ই"
        },
        "p": [
          {
            "en": "Who are these companions? At-Tabari says nuzara' min ash-shayatin, peers from among the devils, whom Allah coupled with them so that they made their ugly deeds look fair. He supports it with two early reports: as-Suddi said the companion is the devil, and Mujahid said devils. Al-Baghawi gives the same, peers from the devils until they led them astray, and as-Sa'di says companions from the devils. Al-Qurtubi opens his comment with an-Naqqash: We prepared devils for them. For this group of readings, the companions are devils.",
            "bn": "এই সঙ্গীরা কারা? তাবারী বলেন, নুযারা মিনাশ শায়াতীন, অর্থাৎ শয়তানদের মধ্য থেকে তাদের সমগোত্রীয় কিছু সাথী। আল্লাহ এদের তাদের সঙ্গে জুড়ে দিয়েছিলেন, আর এরা তাদের কুৎসিত আমলগুলো সুন্দর করে দেখিয়েছিল। এর পক্ষে তিনি পূর্বসূরিদের দুটি বর্ণনা আনেন। সুদ্দী বলেছেন, সঙ্গী মানে শয়তান। মুজাহিদ বলেছেন, শয়তানেরা। বাগাভীও একই কথা বলেন: শয়তানদের মধ্য থেকে সমগোত্রীয় সাথী, শেষে যারা তাদের পথভ্রষ্ট করেছে। সা'দীর কথাও তাই, শয়তানদের মধ্য থেকে সঙ্গী। কুরতুবী তাঁর আলোচনা শুরু করেন নাক্কাশের উক্তি দিয়ে: আমি তাদের জন্য শয়তানদের প্রস্তুত রেখেছিলাম। এই ব্যাখ্যাগুলোর মতে সঙ্গীরা শয়তান।"
          },
          {
            "en": "Others widen the circle. Ibn Kathir says the companions are min shayatin al-ins wa-l-jinn, from the devils of humankind and of the jinn, and the Muyassar says the same: corrupt companions from the devils of humans and jinn. Al-Qurtubi records an unattributed view that the companions come from the jinn and the devils, and from humans as well, and that they make sins look fair to the people they sit with. So the sources give two answers. For some, devils are meant. For others, the word also takes in human beings who do the same work.",
            "bn": "অন্যরা গণ্ডিটা আরও বড় করেন। ইবন কাসীর বলেন, এই সঙ্গীরা মিন শায়াতীনিল ইনসি ওয়াল জিন্ন, মানুষ আর জ্বিন দুই জাতের শয়তানদের মধ্য থেকে। মুয়াসসারও একই কথা বলে: মানুষ ও জ্বিনের শয়তানদের মধ্য থেকে কিছু নষ্ট সঙ্গী। কুরতুবী নাম ছাড়া একটি মত উল্লেখ করেন। সে মতে সঙ্গীরা জ্বিন ও শয়তানদের মধ্য থেকে, আবার মানুষের মধ্য থেকেও। তারা যাদের সঙ্গে থাকে, তাদের চোখে গুনাহকে সুন্দর করে তোলে। তাহলে সূত্রগুলো দুটি উত্তর দেয়। কারও মতে এখানে শয়তানের কথাই বলা হচ্ছে। কারও মতে শব্দটি সেই মানুষদেরও ধরে, যারা একই কাজ করে।"
          },
          {
            "en": "Al-Qurtubi also keeps two less common readings, each introduced with qila, it is said. The first places the companions in the Fire: companions there for those whose deeds had been made to look fair in the world, the sense being that Allah decreed this would come about and ruled it upon them. The other has nothing to do with devils. Allah made people need each other, the poor needing the rich to gain something from him and the rich needing the poor for help, and so they made sins look fair to each other.",
            "bn": "কুরতুবী আরও দুটি কম প্রচলিত ব্যাখ্যা রেখে দেন। দুটোই এসেছে কীলা, অর্থাৎ বলা হয়, দিয়ে। প্রথমটি সঙ্গীদের জায়গা দেয় আগুনের ভেতরে: দুনিয়াতে যাদের আমল তাদের চোখে সুন্দর করে দেখানো হয়েছিল, সেখানে তাদের জন্য সঙ্গী। এর অর্থ, আল্লাহ নির্ধারণ করে রেখেছিলেন যে এমনটা হবে, আর তাদের উপর সে ফয়সালা দিয়েছিলেন। দ্বিতীয়টির সঙ্গে শয়তানের কোনো সম্পর্ক নেই। আল্লাহ মানুষকে একে অপরের মুখাপেক্ষী করেছেন। গরিব ধনীর কাছে যায় কিছু পাওয়ার জন্য, ধনী গরিবের কাছে যায় সাহায্যের জন্য। আর এভাবে তারা একে অপরের চোখে গুনাহকে সুন্দর করে তুলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ugliness Dressed as Beauty",
          "bn": "কুৎসিতের গায়ে সুন্দরের পোশাক"
        },
        "p": [
          {
            "en": "Fa-zayyanu lahum: and they made things fair-seeming to them. Tazyin is adornment, making a thing look attractive to the one who sees it. At-Tabari names what was adorned: qaba'ih a'malihim, the ugliest of their deeds. The companions made those deeds look good, and the people took them as good. The Muyassar uses the same phrase, their ugly deeds in this world, and adds that the companions called them to the world's pleasures and its forbidden desires. Nothing in these glosses has the deed itself change; what the companions change is how it looks.",
            "bn": "ফাযাইয়ানূ লাহুম: আর তারা তাদের চোখে সুন্দর করে দেখাল। তাযয়ীন মানে সাজানো, কোনো জিনিসকে দর্শকের চোখে আকর্ষণীয় করে তোলা। কী সাজানো হয়েছিল, তাবারী তার নাম বলেন: কাবাইহু আমালিহিম, তাদের সবচেয়ে কুৎসিত আমলগুলো। সঙ্গীরা সেই আমলগুলোকে ভালো করে দেখাল, আর লোকেরা সেগুলোকে ভালো বলেই নিল। মুয়াসসারও একই কথা বলে, দুনিয়াতে তাদের কুৎসিত আমল। সঙ্গে যোগ করে, সঙ্গীরা তাদের ডেকেছিল দুনিয়ার মজা আর হারাম কামনার দিকে। এসব ব্যাখ্যায় আমলটা নিজে বদলায় না। সঙ্গীরা বদলায় শুধু তার চেহারা।"
          },
          {
            "en": "As-Sa'di draws the scene more fully. The companions decorated the world before their eyes and invited them to its forbidden pleasures until they were tempted, and so they rushed into acts of disobedience to Allah and took whatever path they wished in fighting Allah and His messengers. He links the verse with 19:83, have you not seen that We sent the devils upon the disbelievers, ta'uzzuhum azza, and explains the phrase: they stir them up toward sins and urge them on. In his account the adornment does not stay still; it ends in a push.",
            "bn": "সা'দী ছবিটা আরও পূর্ণ করে আঁকেন। সঙ্গীরা দুনিয়াকে তাদের চোখের সামনে রঙিন করে সাজিয়েছিল। ডেকেছিল তার হারাম মজা আর কামনার দিকে, যতক্ষণ না তারা ফিতনায় পড়ে। তারপর তারা আল্লাহর নাফরমানিতে ঝাঁপিয়ে পড়ে, আল্লাহ ও তাঁর রাসূলদের বিরুদ্ধে লড়াইয়ে যে পথ ইচ্ছা ধরে। এখানে তিনি ১৯:৮৩ আয়াতটি টানেন: তুমি কি দেখোনি, আমি কাফিরদের উপর শয়তানদের পাঠিয়েছি, তাউযযুহুম আযযা? এর ব্যাখ্যায় তিনি বলেন, তারা তাদের গুনাহর দিকে উসকে দেয়, তাড়া দিতে থাকে। তাঁর বর্ণনায় সাজসজ্জা থেমে থাকে না, শেষে তা ধাক্কা হয়ে দাঁড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Lay Before and Behind",
          "bn": "সামনের দিক, পেছনের দিক"
        },
        "p": [
          {
            "en": "Ma bayna aydihim wa ma khalfahum: what was before them and what was behind them. The most widely reported gloss reads the pair as this world and the next. At-Tabari, with as-Suddi behind him, says the companions made the affairs of this world fair to them and made them love it until they preferred it to the Hereafter. What was behind them they dressed up by calling them to deny the Return: whoever dies will not be raised, and there is no reward and no punishment. Al-Baghawi, the Muyassar and al-Qurtubi, citing Mujahid, read it the same way.",
            "bn": "মা বাইনা আইদীহিম ওয়া মা খালফাহুম: তাদের সামনে যা ছিল আর তাদের পেছনে যা ছিল। সবচেয়ে বেশি যে ব্যাখ্যা এসেছে, তাতে এ জোড়া মানে দুনিয়া আর আখিরাত। তাবারী সুদ্দীর বর্ণনার ভিত্তিতে বলেন, সঙ্গীরা দুনিয়ার বিষয়গুলো তাদের চোখে সুন্দর করে দেখিয়েছিল, তার প্রতি এমন ভালোবাসা জাগিয়েছিল যে তারা দুনিয়াকে আখিরাতের উপরে রেখেছিল। আর পেছনের দিকটা সাজিয়েছিল পুনরুত্থান অস্বীকারের দাওয়াত দিয়ে। বলেছিল, যে মারা যায় তাকে আর ওঠানো হবে না, সওয়াবও নেই, শাস্তিও নেই। বাগাভী, মুয়াসসার আর মুজাহিদের সূত্রে কুরতুবীও একই অর্থ করেন।"
          },
          {
            "en": "Others read the pair differently. Al-Qurtubi reports from Ibn Abbas the order reversed: what was before them is their denial of the Hereafter, and what was behind them is putting things off and being lured toward the world. He gives az-Zajjaj's reading, what they had done and what they had resolved to do, and an unattributed reading: the like of the sins that went before, and what would be done after them. Ibn Kathir reads past and future. Their past deeds were made to look fair, and as for what lay ahead, they saw themselves as nothing but doers of good.",
            "bn": "অন্যরা জোড়াটিকে অন্যভাবে পড়েন। কুরতুবী ইবন আব্বাস (রাঃ) থেকে উল্টো ক্রম বর্ণনা করেন। সামনে যা ছিল, তা আখিরাতের বিষয়গুলো অস্বীকার করা। পেছনে যা ছিল, তা হলো কাজ ফেলে রাখা আর দুনিয়ার দিকে লোভ জাগানো। যাজ্জাজের ব্যাখ্যাও তিনি আনেন: যা তারা করে ফেলেছিল, আর যা করার সংকল্প নিয়েছিল। নাম ছাড়া আরেকটি মতও আছে: আগে যে গুনাহ হয়ে গেছে তার মতো গুনাহ, আর তাদের পরে যা করা হবে। ইবন কাসীর পড়েন অতীত আর ভবিষ্যৎ হিসেবে। তাদের অতীতের আমল তাদের চোখে সুন্দর করে দেখানো হয়েছিল। আর সামনের দিকে তারা নিজেদের নেককার ছাড়া আর কিছু ভাবতেই পারত না।"
          },
          {
            "en": "Two of the commentators point to a step the verse leaves unsaid. Al-Qurtubi says wa ma khalfahum is not joined to the first phrase at all: the sense is and they made them forget what was behind them, with that verb understood. As-Sa'di describes the Hereafter's side in the same spirit. The companions made it seem far off, made them forget to remember it, and at times raised doubts that it would ever come, until fear of it left their hearts. The sources lay these readings side by side, and this article does not choose among them.",
            "bn": "দুজন তাফসীরকার এমন এক ধাপের দিকে ইঙ্গিত করেন, যা আয়াতে উচ্চারিত হয়নি। কুরতুবী বলেন, ওয়া মা খালফাহুম অংশটি প্রথম অংশের সঙ্গে জোড়া নয়। অর্থ হলো: আর তারা তাদের পেছনের জিনিসটা ভুলিয়ে দিয়েছিল। ভুলিয়ে দেওয়ার ক্রিয়াটি এখানে উহ্য। সা'দীও আখিরাতের দিকটা একই সুরে বর্ণনা করেন। সঙ্গীরা আখিরাতকে দূরের জিনিস বানিয়ে দেখিয়েছিল, তার জিকির ভুলিয়ে দিয়েছিল। কখনো কখনো তা আদৌ ঘটবে কি না, সে নিয়ে সন্দেহও ঢুকিয়ে দিয়েছিল, শেষে তার ভয় অন্তর থেকে বিদায় নিয়েছিল। সূত্রগুলো এ ব্যাখ্যাগুলো পাশাপাশি রাখে, আর এ লেখা তার কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "His Will, Their Turning Away",
          "bn": "তাঁর ইচ্ছা, তাদের মুখ ফেরানো"
        },
        "p": [
          {
            "en": "The verse says We assigned, and the commentators do not pass over it. Ibn Kathir opens his comment by saying that Allah mentions that He Himself led the idolaters astray, that this was by His will, His bringing into being and His power, and that He is al-Hakim, the Wise, in His acts, through the companions He assigned them from the devils of humans and jinn. At-Tabari, on the next clause, ties the outcome to their deeds: the punishment became due to them because of what they committed of what their companions had adorned for them.",
            "bn": "আয়াত বলছে, আমি জুটিয়ে দিয়েছিলাম। তাফসীরকারেরা কথাটা এড়িয়ে যান না। ইবন কাসীর আলোচনা শুরু করেন এভাবে: আল্লাহ জানাচ্ছেন, মুশরিকদের তিনিই পথভ্রষ্ট করেছেন। এটা ঘটেছে তাঁর ইচ্ছায়, তাঁর সৃষ্টিগত ফয়সালায় আর তাঁর কুদরতে। আর নিজের কাজে তিনি আল-হাকীম, প্রজ্ঞাময়। এ কাজ ঘটেছে মানুষ ও জ্বিনের শয়তানদের মধ্য থেকে তাদের জন্য যে সঙ্গী তিনি জুটিয়ে দিয়েছেন, তাদের মাধ্যমে। তাবারী পরের অংশের আলোচনায় পরিণতিকে তাদের আমলের সঙ্গে বাঁধেন। সঙ্গীরা তাদের জন্য যা সাজিয়েছিল, তারা তা করে বসেছিল। সে কারণেই তাদের উপর শাস্তি অবধারিত হয়েছিল।"
          },
          {
            "en": "As-Sa'di names a cause for the assignment itself. This empowering of devils over the deniers, he says, comes because of their turning away from the remembrance of Allah and His signs, and their rejection of the truth. He cites 43:36 to 43:37, where the same verb returns: whoever turns blindly from the remembrance of the Most Merciful, nuqayyid lahu, We assign him a devil, who becomes his companion, and they turn them from the way while they think they are guided. Ibn Kathir cites the same two verses. This article reports these statements as the commentators give them and adds no theology of its own.",
            "bn": "সা'দী খোদ এই জুটিয়ে দেওয়ার একটি কারণ উল্লেখ করেন। তিনি বলেন, অস্বীকারকারীদের উপর শয়তানদের এই চাপিয়ে দেওয়ার কারণ তাদের নিজেদের মুখ ফেরানো। তারা আল্লাহর জিকির আর তাঁর আয়াত থেকে মুখ ফিরিয়েছিল, সত্যকে অস্বীকার করেছিল। এর পক্ষে তিনি ৪৩:৩৬ ও ৪৩:৩৭ আয়াত আনেন, যেখানে একই ক্রিয়া আবার এসেছে। যে দয়াময়ের জিকির থেকে অন্ধের মতো মুখ ফিরিয়ে নেয়, নুকাইয়িদ লাহু, আমি তার জন্য এক শয়তান জুটিয়ে দিই, সে-ই হয় তার সঙ্গী। তারা তাদের পথ থেকে ফিরিয়ে রাখে, অথচ তারা ভাবে তারা হিদায়াতের উপর আছে। ইবন কাসীরও এই দুই আয়াত উদ্ধৃত করেন। তাফসীরকারেরা যেভাবে বলেছেন, এ লেখা কথাগুলো সেভাবেই তুলে ধরে, নিজের পক্ষ থেকে কোনো আকীদাগত ব্যাখ্যা যোগ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Among Nations Long Gone",
          "bn": "বিগত জাতিগুলোর কাতারে"
        },
        "p": [
          {
            "en": "Wa haqqa 'alayhimu-l-qawl: and the word came due upon them. As-Suddi, in at-Tabari, says the word is al-'adhab, the punishment, and Ibn Kathir calls it kalimat al-'adhab, the word of punishment. As-Sa'di reads haqqa as became binding, and adds that the decree and the measure came down with their punishment. Al-Qurtubi gives the sense of the whole clause: there became due upon them of punishment what had become due upon the nations before them who disbelieved as they disbelieved. Ibn Kathir describes those nations in the same way, as people who did what these people did.",
            "bn": "ওয়া হাক্কা আলাইহিমুল কাওল: আর তাদের উপর বাণী অবধারিত হয়ে গেল। তাবারীর বর্ণনায় সুদ্দী বলেন, এখানে বাণী মানে আযাব, শাস্তি। ইবন কাসীর একে বলেন কালিমাতুল আযাব, শাস্তির বাণী। সা'দী হাক্কা শব্দের অর্থ করেন, বাধ্যতামূলক হয়ে গেল। সঙ্গে বলেন, তাদের শাস্তি নিয়ে ফয়সালা আর তাকদীর নেমে এল। কুরতুবী গোটা অংশের অর্থ দেন এভাবে: তাদের আগের যে জাতিগুলো তাদের মতোই কুফরি করেছিল, তাদের উপর যে শাস্তি অবধারিত হয়েছিল, এদের উপরও তা-ই অবধারিত হলো। ইবন কাসীরও সেই জাতিগুলোর পরিচয় দেন একইভাবে: যারা এদের মতোই কাজ করেছিল।"
          },
          {
            "en": "Fi umamin, among nations, gets two readings of its preposition. Al-Baghawi, and one view in al-Qurtubi, take fi to mean ma'a, with: they enter along with the disbelieving nations before them into what those nations entered. Another view in al-Qurtubi, and as-Sa'di's gloss fi jumla, read it as numbered among them. Al-Qurtubi quotes a line of poetry for this use, whose sense he gives as: you are among others who were turned aside, not the only one. Min al-jinni wa-l-ins: at-Tabari says some of those nations were jinn and some human, and the Muyassar calls them the disbelievers of jinn and men.",
            "bn": "ফী উমামিন, জাতিগুলোর মধ্যে। এখানে ফী অব্যয়টির দুটি পাঠ আছে। বাগাভী, আর কুরতুবীর উল্লেখ করা এক মত, ফী-কে ধরেন মাআ অর্থে, অর্থাৎ সঙ্গে। আগের কাফির জাতিগুলো যেখানে ঢুকেছে, এরাও তাদের সঙ্গে সেখানে ঢুকবে। কুরতুবীর উল্লেখ করা আরেক মত, আর সা'দীর ব্যাখ্যা ফী জুমলা, একে পড়েন তাদের দলভুক্ত হিসেবে। এ ব্যবহারের পক্ষে কুরতুবী একটি কবিতার চরণ আনেন। তিনি তার অর্থ দেন এভাবে: যারা পথ থেকে সরে গেছে, তুমি তাদের আরও অনেকের দলে আছ, একা নও। মিনাল জিন্নি ওয়াল ইনস: তাবারী বলেন, সেই জাতিগুলোর কিছু ছিল জ্বিন, কিছু মানুষ। মুয়াসসার তাদের বলে জ্বিন ও মানুষের কাফিররা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Bargain Badly Made",
          "bn": "লোকসানের বেচাকেনা"
        },
        "p": [
          {
            "en": "Innahum kanu khasirin: indeed they were losers. At-Tabari explains the loss as a trade gone wrong: those nations were maghbunin, cheated in a bargain, because they sold the pleasure of Allah and His mercy for His anger and His punishment. Al-Qurtubi and the Muyassar give the loss three objects: their deeds in this world, and themselves and their families on the Day of Resurrection. As-Sa'di says they lost their religion and their Hereafter, and whoever loses in that way must be humbled, made wretched and punished. Ibn Kathir says they and those before them were equal in loss and ruin.",
            "bn": "ইন্নাহুম কানূ খাসিরীন: নিশ্চয়ই তারা ছিল ক্ষতিগ্রস্ত। তাবারী এই ক্ষতিকে ব্যাখ্যা করেন ঠকে যাওয়া বেচাকেনা হিসেবে। সেই জাতিগুলো ছিল মাগবূন, দরদামে ঠকে যাওয়া লোক। তারা আল্লাহর সন্তুষ্টি আর রহমত বেচে দিয়েছিল তাঁর অসন্তুষ্টি আর শাস্তির বিনিময়ে। কুরতুবী আর মুয়াসসার এ ক্ষতির তিনটি দিক দেখান: দুনিয়াতে তাদের আমল, আর কিয়ামতের দিন তারা নিজেরা আর তাদের পরিবার। সা'দী বলেন, তারা হারিয়েছে তাদের দ্বীন আর আখিরাত। আর যে এভাবে হারায়, তাকে লাঞ্ছিত হতে হবে, দুর্ভাগা হতে হবে, শাস্তি পেতে হবে। ইবন কাসীর বলেন, ক্ষতি আর ধ্বংসে এরা আর আগের জাতিগুলো সমান হয়ে গেল।"
          },
          {
            "en": "The verse describes these deniers and the nations of jinn and humans it names, and what came due upon them. It licenses nothing against any living person or community: nobody may point at a neighbour, a rival group or a whole people and declare them the companions of devils or the condemned of this verse. None of the commentaries consulted here attaches a hadith to this verse, so none is quoted here. The reports above come from the early exegetes as at-Tabari, al-Qurtubi and al-Baghawi transmit them.",
            "bn": "আয়াতটি বর্ণনা করে এই অস্বীকারকারীদের কথা, আর জ্বিন ও মানুষের যে জাতিগুলোর কথা সে বলে, তাদের কথা। তাদের উপর কী অবধারিত হয়েছিল, সেটাই আয়াতের বিষয়। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিবেশী, প্রতিদ্বন্দ্বী কোনো দল বা গোটা কোনো জাতির দিকে আঙুল তুলে কেউ বলতে পারে না, এরাই শয়তানের সঙ্গী, এরাই এ আয়াতের দণ্ডিত লোক। যেসব তাফসীর দেখা হয়েছে, তার কোনোটি এ আয়াতের সঙ্গে কোনো হাদিস যুক্ত করেনি, তাই এখানে কোনো হাদিস উদ্ধৃত হয়নি। উপরের বর্ণনাগুলো পূর্বসূরি মুফাসসিরদের, তাবারী, কুরতুবী ও বাগাভী যেভাবে বর্ণনা করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Sits Beside Me",
          "bn": "আমার পাশে কে বসে"
        },
        "p": [
          {
            "en": "What a reader can carry away from the verse is a question about company. The commentators differ on who the companions are, but they describe the same work: making the wrong look fair, making this world loom large and the next one feel far away. That work can be heard in any voice that says a sin is harmless, a delay is wise, an account will never be called. Ibn Kathir's reading adds the quietest part of it: such companions leave a person seeing himself as nothing but a doer of good.",
            "bn": "আয়াত থেকে পাঠক যা নিয়ে যেতে পারেন, তা সঙ্গ নিয়ে একটি প্রশ্ন। সঙ্গীরা কারা, তা নিয়ে তাফসীরকারদের মতভেদ আছে। কিন্তু তাদের কাজের বর্ণনা সবার কাছে একই: অন্যায়কে সুন্দর দেখানো, দুনিয়াকে বিরাট করে তোলা আর আখিরাতকে দূরে সরিয়ে দেওয়া। যে কণ্ঠই বলে, এ গুনাহ তো কিছু না, পরে করলেই হবে, হিসাব কোনোদিন চাওয়া হবে না, তার ভেতরে এই কাজের আওয়াজ শোনা যায়। ইবন কাসীরের ব্যাখ্যা এর সবচেয়ে নিঃশব্দ দিকটা ধরিয়ে দেয়। এমন সঙ্গীর পাল্লায় পড়ে মানুষ নিজেকে নেককার ছাড়া আর কিছু ভাবতেই পারে না।"
          },
          {
            "en": "So the practical turn is inward. Which voices around me, in friendship, on a screen, or in my own head, make wrongdoing look attractive? Who helps me remember the Hereafter, and who helps me forget it? As-Sa'di links the assignment of a devil companion to turning away from the remembrance of Allah, citing 43:36, so that remembrance is part of the answer. And since some commentators count humans among such companions, a harder question follows: whose companion am I, and what have I made look fair to them?",
            "bn": "তাই বাস্তব কাজের দিকটা ভেতরের দিকে ফেরে। বন্ধুত্বে, পর্দার ওপারে, কিংবা আমার নিজের মাথার ভেতরে কোন কোন কণ্ঠ অন্যায়কে আকর্ষণীয় করে তোলে? কে আমাকে আখিরাতের কথা মনে করিয়ে দেয়, আর কে ভুলিয়ে দেয়? সা'দী ৪৩:৩৬ আয়াত টেনে শয়তান-সঙ্গী জুটিয়ে দেওয়াকে আল্লাহর জিকির থেকে মুখ ফেরানোর সঙ্গে যুক্ত করেন। তাহলে উত্তরের একটা অংশ সেই জিকিরই। আর কিছু তাফসীরকার যেহেতু মানুষকেও এমন সঙ্গীর মধ্যে গোনেন, তাই আরও কঠিন একটা প্রশ্ন সামনে আসে: আমি কার সঙ্গী, আর তার চোখে আমি কী সুন্দর করে সাজিয়েছি?"
          }
        ]
      }
    ]
  },
  "41:26": {
    "sections": [
      {
        "h": {
          "en": "A Plan in Eleven Words",
          "bn": "এগারো শব্দের পরিকল্পনা"
        },
        "p": [
          {
            "en": "Wa qala-lladhina kafaru la tasma'u li-hadha-l-Qur'ani wa-lghaw fihi la'allakum taghlibun: and those who disbelieve said, do not listen to this Qur'an, and make noise over it, so that you may overcome. In eleven Arabic words the verse reports a whole plan: two instructions, a refusal and an action, and then the hope that both serve. It adds no comment of its own. The speakers state their strategy themselves, and the answer waits until 41:27.",
            "bn": "ওয়া কালাল্লাযীনা কাফারূ লা তাসমাঊ লিহাযাল কুরআনি ওয়ালগাও ফীহি লাআল্লাকুম তাগলিবূন: কাফিররা বলল, এ কুরআন শুনো না, এর উপর শোরগোল তোলো, তাহলে হয়তো তোমরা জিতে যাবে। ১১টি আরবি শব্দে ধরা পড়েছে গোটা এক পরিকল্পনা। নির্দেশ দুটি, একটি না শোনার, অন্যটি কিছু করার। তারপর আসে সেই আশা, যার জন্য দুটোই। আয়াতটি নিজের কোনো মন্তব্য জোড়ে না। বক্তারা নিজেদের কৌশল নিজেদের মুখেই বলে দেয়, আর জবাব আসে ৪১:২৭ আয়াতে।"
          },
          {
            "en": "Al-Qurtubi explains how the surah arrives here. After telling of the disbelief of the people of Hud (AS), Salih (AS) and others, Allah tells of the idolaters of Quraysh, that they called the Qur'an a lie and said: do not listen. The verse just before, 41:25, spoke of companions who made wrong look fair. In 41:5 the deniers had said that their ears were heavy and that a screen stood between them and the Prophet ﷺ. Here nobody pleads heavy ears. They tell each other to keep their ears shut.",
            "bn": "সূরা কীভাবে এখানে এসে পৌঁছাল, কুরতুবী তা বুঝিয়ে দেন। হূদ (আঃ) ও সালিহ (আঃ)-এর কওম এবং অন্যদের কুফরির কথা জানানোর পর আল্লাহ এবার কুরাইশের মুশরিকদের কথা জানাচ্ছেন। তারা কুরআনকে মিথ্যা বলেছে, আর বলেছে: শুনো না। ঠিক আগের আয়াত ৪১:২৫ বলেছিল সেই সঙ্গীদের কথা, যারা মন্দকে সুন্দর করে দেখায়। ৪১:৫ আয়াতে অস্বীকারকারীরা বলেছিল যে তাদের কান ভারী, আর নবী ﷺ ও তাদের মাঝে পর্দা আছে। এখানে কান ভারী হওয়ার অজুহাত কেউ দেয় না। তারা একে অপরকে কান বন্ধ রাখতে বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Gave the Order",
          "bn": "নির্দেশটা কার মুখে"
        },
        "p": [
          {
            "en": "Who says this, and to whom? At-Tabari takes the speakers to be the idolaters of Quraysh who disbelieved in Allah and His Messenger, and the listeners to be their allies among the idolaters, who obeyed them. Ibn Kathir and the Muyassar hear something more level: the disbelievers charge each other. Al-Baghawi also names the idolaters of Quraysh, and says that some of them used to instruct others. Qatada, in at-Tabari, speaks more widely: this is the saying of the idolaters of the Arabs.",
            "bn": "কথাটা কে বলছে, কাকে বলছে? তাবারীর মতে বক্তারা কুরাইশের সেই মুশরিক, যারা আল্লাহ ও তাঁর রাসূলকে অস্বীকার করেছে। আর শ্রোতা তাদের মুশরিক মিত্ররা, যারা তাদের কথা মেনে চলত। ইবন কাসীর ও মুয়াসসারের ব্যাখ্যায় সম্পর্কটা সমানে সমান: কাফিররা একে অপরকে তাগিদ দিচ্ছে। বাগাভীও কুরাইশের মুশরিকদের নাম করেন, আর বলেন, তাদের কেউ কেউ অন্যদের শিখিয়ে দিত। তাবারীর আনা কাতাদার কথাটি আরও ব্যাপক: এ হলো আরবের মুশরিকদের কথা।"
          },
          {
            "en": "When did they turn to this? Al-Qurtubi records a view, without naming who held it, that they did so when the Qur'an had left them unable to answer it. Ma'arif al-Qur'an says something close: when all their efforts to confront the Qur'an had failed, they took to the mischief this verse mentions. On both accounts the noise comes late, once argument has run out. None of the commentaries read here names a particular occasion on which the verse came down.",
            "bn": "তারা এ পথ ধরল কখন? কুরতুবী কারও নাম না করে একটি মত আনেন: কুরআনের সামনে যখন তারা নিরুত্তর হয়ে গেল, তখন। মাআরিফুল কুরআন কাছাকাছি কথাই বলে: কুরআনের মোকাবিলায় তাদের সব চেষ্টা যখন ব্যর্থ হলো, তখন তারা এ আয়াতে বলা উপদ্রব শুরু করল। দুই ভাষ্যেই শোরগোল আসে শেষে, যুক্তি ফুরিয়ে যাওয়ার পর। এখানে পড়া তাফসীরগুলোর কোনোটিই আয়াতটি নাযিল হওয়ার বিশেষ কোনো উপলক্ষের কথা বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Hearing, or Not Obeying",
          "bn": "না শোনা, নাকি না মানা"
        },
        "p": [
          {
            "en": "La tasma'u, do not listen. At-Tabari begins with the ear and goes further: do not listen to whoever recites this Qur'an, do not lend him your ears, and do not follow what is in it so as to act on it. As-Sa'di begins with the ears too: turn them away from it, and beware of turning or listening to it, or to him who brought it. In his explanation the ban covers the messenger as well as the message.",
            "bn": "লা তাসমাঊ, শুনো না। তাবারী শুরু করেন কান দিয়ে, তারপর আরও এগিয়ে যান: কেউ যখন এ কুরআন পড়ে, তার পড়া শুনো না, তার দিকে কান পেতো না, আর এতে যা আছে তার অনুসরণ করে আমল কোরো না। সা'দীও শুরু করেন কান দিয়ে: এ থেকে কান ফিরিয়ে নাও। খবরদার, এর দিকে ফিরো না, এতে কান দিয়ো না, আর যিনি এটি নিয়ে এসেছেন তাঁর কথাতেও না। তাঁর ব্যাখ্যায় নিষেধটা শুধু বাণীর বেলায় নয়, যিনি বাণী এনেছেন তাঁর বেলায়ও।"
          },
          {
            "en": "Others take the verb as obedience. Al-Qurtubi records a view that do not listen means do not obey, supported from Arabic speech: people say sami'tu laka, I heard you, meaning I obeyed you. Ibn Kathir explains it this way, as a charge not to obey the Qur'an or submit to its commands, and he places the refusal to listen in the second phrase, wa-lghaw fihi: when it is recited, do not listen to it.",
            "bn": "অন্যেরা শোনার কথাটাকে নেন মেনে চলার অর্থে। কুরতুবী একটি মত আনেন যে শুনো না মানে মেনো না। এর সমর্থন আসে আরবি কথাবার্তা থেকে: সামি'তু লাকা, তোমার কথা শুনলাম, বলে বোঝানো হয় তোমার কথা মানলাম। ইবন কাসীর এভাবেই ব্যাখ্যা করেন: তারা একে অপরকে তাগিদ দিল কুরআনের আনুগত্য না করতে, এর হুকুমের সামনে নত না হতে। এরপর না শোনার কথাটা তিনি বসান পরের অংশে, ওয়ালগাও ফীহি-র ব্যাখ্যায়: যখন পড়া হয়, তখন শুনো না।"
          },
          {
            "en": "Ibn 'Abbas (RA), in a report at-Tabari cites, gives the idolaters' words in much this sense: do not follow this Qur'an, and keep your minds turned away from it. The Muyassar keeps both senses together: do not listen to it, do not obey it, do not submit to its commands. The two do meet. Someone whom a command never reaches is never brought to the question of whether to obey it.",
            "bn": "ইবন আব্বাস (রাঃ)-এর যে বর্ণনা তাবারী এনেছেন, তাতে মুশরিকদের কথাটা আসে অনেকটা এ অর্থেই: এ কুরআনের অনুসরণ কোরো না, মনকে এর থেকে সরিয়ে রাখো। মুয়াসসার দুটি অর্থই একসঙ্গে রাখে: এ কুরআন শুনো না, এর আনুগত্য কোরো না, এর হুকুমের সামনে নত হয়ো না। দুটি অর্থ এক জায়গায় এসে মেলেও। হুকুম যার কানেই পৌঁছায়নি, মানবে কি মানবে না, সে প্রশ্নের সামনে তাকে দাঁড়াতেই হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Noise Was Made Of",
          "bn": "কী দিয়ে তোলা শোরগোল"
        },
        "p": [
          {
            "en": "Wa-lghaw fihi, and make noise over it, is where the commentators give the most detail. Mujahid describes what was done: whistling, and jumbled talk directed at the Messenger of Allah ﷺ when he recited. In al-Qurtubi's wording of his report, clapping stands beside the whistling, and the aim is stated: until it becomes laghw, empty noise. In at-Tabari and Ibn Kathir he adds that Quraysh used to do this. The reflection on 41:40 mentions 8:35, which speaks of whistling and clapping at the House.",
            "bn": "ওয়ালগাও ফীহি, এর উপর শোরগোল তোলো: তাফসীরকারেরা সবচেয়ে বেশি খুঁটিনাটি দেন এখানেই। কী করা হতো, মুজাহিদ তার বর্ণনা দেন: শিস দেওয়া, আর রাসূলুল্লাহ ﷺ কুরআন পড়লে তাঁর দিকে এলোমেলো কথা ছুড়ে দেওয়া। কুরতুবীর আনা ভাষ্যে শিসের পাশে হাততালিও আছে, সঙ্গে উদ্দেশ্যটাও: যাতে সব মিলে লাগও, মানে অর্থহীন শোরগোল হয়ে যায়। তাবারী ও ইবন কাসীরের ভাষ্যে তিনি যোগ করেন, কুরাইশ এমনটা করত। ৪১:৪০ আয়াতের আলোচনায় ৮:৩৫ আয়াতের উল্লেখ আছে, যেখানে বায়তুল্লাহর কাছে শিস আর হাততালির কথা এসেছে।"
          },
          {
            "en": "Al-Qurtubi and Ma'arif al-Qur'an each relay from Ibn 'Abbas (RA) a report about one named man's part in this noise. Neither gives a chain or a grading for it, so it is mentioned here by its topic only, and nothing is built on it. The meaning of the phrase does not hang on it. As-Suddi, in al-Baghawi, explains it directly: shout in his face. The Muyassar gathers the sounds into one line: raise your voices with shouting, whistling and jumbled noise against Muhammad ﷺ when he recites the Qur'an.",
            "bn": "এই শোরগোলে নির্দিষ্ট একজনের ভূমিকা নিয়ে কুরতুবী ও মাআরিফুল কুরআন দুটিই ইবন আব্বাস (রাঃ) থেকে একটি বর্ণনা আনে। কোনোটিতেই এর সনদ বা মান বলা নেই। তাই এখানে শুধু বিষয়টুকু জানানো হলো, এর উপর কিছু দাঁড় করানো হলো না। কথাটার অর্থ বুঝতে ওই বর্ণনা লাগেও না। বাগাভীর আনা সুদ্দীর ব্যাখ্যা সরাসরি: তাঁর মুখের উপর চিৎকার করো। মুয়াসসার আওয়াজগুলো এক বাক্যে জড়ো করে: মুহাম্মদ ﷺ কুরআন পড়লে তাঁর বিরুদ্ধে চিৎকার, শিস আর এলোমেলো শোরগোলে গলা চড়াও।"
          },
          {
            "en": "Others name other kinds of sound. Ad-Dahhak says: talk a great deal, so that what he is saying gets mixed up for him. Al-Baghawi says that some of them would instruct others: when you see Muhammad reciting, oppose him with rajaz verse, poetry and idle talk. In the same commentary Ibn 'Abbas (RA) says simply: raise a clamour over it. What is reported is the plan and the practice. None of these lines says that it ever silenced him.",
            "bn": "অন্যেরা অন্য রকম আওয়াজের কথা বলেন। দাহহাক বলেন: অনেক কথা বলো, যাতে তিনি যা বলছেন তা তাঁর কাছে গুলিয়ে যায়। বাগাভী বলেন, তাদের কেউ কেউ অন্যদের শিখিয়ে দিত: মুহাম্মদকে পড়তে দেখলে রাজায ছন্দের পদ, কবিতা আর বাজে কথা দিয়ে তাঁর মোকাবিলা করো। একই তাফসীরে ইবন আব্বাস (রাঃ)-এর কথা সংক্ষিপ্ত: এর উপর হইচই তোলো। এসব বর্ণনায় আছে পরিকল্পনা আর তার চর্চার কথা। এতে যে তাঁকে কখনো থামানো গিয়েছিল, তা এর কোনোটিই বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Noise Is Words",
          "bn": "শোরগোল যখন কথার"
        },
        "p": [
          {
            "en": "A second group of readings hears an attack more than a din. Al-Qurtubi gives from Abu al-'Aliya, and from Ibn 'Abbas (RA) as well: speak ill of it and find fault with it. Ibn Kathir has find fault with it, again from Ibn 'Abbas, through ad-Dahhak. Qatada says: deny it, disown it and be hostile to it. On this reading their noise needed no raised voice; it was talk meant to lower the Qur'an in people's eyes.",
            "bn": "আরেক দল ব্যাখ্যায় কথাটা হইচইয়ের চেয়ে বেশি আক্রমণের। কুরতুবী আবুল আলিয়া থেকে, আবার ইবন আব্বাস (রাঃ) থেকেও আনেন: এর বদনাম করো, এর খুঁত ধরো। ইবন কাসীরও দাহহাকের সূত্রে ইবন আব্বাস থেকে আনেন: এর খুঁত ধরো। কাতাদা বলেন: একে অস্বীকার করো, অগ্রাহ্য করো, এর সঙ্গে শত্রুতা করো। এ পাঠে তাদের শোরগোলের জন্য গলা চড়ানোর দরকার ছিল না। তা ছিল মানুষের চোখে কুরআনকে খাটো করার কথা।"
          },
          {
            "en": "Al-Qurtubi also quotes al-Harawi, who passes on a further reading as something said: oppose it with speech that cannot be understood. Then he recalls the meaning of laghw he had given under Surat al-Baqarah: what has no known truth to it and yields nothing. As-Sa'di goes a step further: speech with no benefit in it, but rather harm. The readings differ, yet none of them describes a reply to what the Qur'an says.",
            "bn": "কুরতুবী আল-হারাভীর কাছ থেকে আরেকটি পাঠ আনেন, যা হারাভী নিজেও আনেন বলা হয়েছে বলে: এমন কথা দিয়ে এর মোকাবিলা করো যা বোঝা যায় না। তারপর কুরতুবী মনে করিয়ে দেন লাগও শব্দের অর্থ, যা তিনি সূরা আল-বাকারার আলোচনায় দিয়েছিলেন: যার কোনো সত্যতা জানা নেই, যা থেকে কিছু পাওয়াও যায় না। সা'দী যান আরও এক ধাপ এগিয়ে: এমন কথা যাতে কোনো উপকার নেই, বরং ক্ষতি আছে। পাঠগুলো আলাদা, কিন্তু কুরআন যা বলছে তার জবাব দেওয়ার কথা এর কোনোটিতেই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Sets of Ears",
          "bn": "নিশানায় তিন দলের কান"
        },
        "p": [
          {
            "en": "Put side by side, these glosses aim the noise at three different hearers. The first is the noise-maker himself. At-Tabari paraphrases: raise a clamour of false talk when you hear its reciter, so that you do not hear it and do not understand what is in it. Ma'mar, in the same commentary, passes on from some he does not name: talk and shout, so that you do not hear it. The shouting works like a hand over the shouter's own ear. The reflection on 71:7 tells of an older people who used their fingers.",
            "bn": "পাশাপাশি রাখলে দেখা যায়, শোরগোলের নিশানা তিনটি, শ্রোতাও তিন রকম। প্রথম জন শোরগোলকারী নিজেই। তাবারী কথাটা এভাবে বুঝিয়ে দেন: কাউকে এ কুরআন পড়তে শুনলে বাতিল কথায় হইচই তোলো, যাতে তা শুনতে না পাও, এতে কী আছে তা বুঝতেও না পারো। একই তাফসীরে মা'মার নাম না করে কারও কারও কথা আনেন: কথা বলো আর চিৎকার করো, যাতে শুনতে না পাও। এখানে চিৎকার কাজ করে নিজের কানে হাত চাপা দেওয়ার মতো। ৭১:৭ আয়াতের আলোচনায় আছে আরও পুরোনো এক কওমের কথা, যারা কানে দিয়েছিল আঙুল।"
          },
          {
            "en": "The second hearer is the reciter: in ad-Dahhak's gloss, the noise is meant to confuse him in his own recitation. The third is everyone else nearby. At-Tabari, explaining the end of the verse, says that this may turn away whoever wanted to listen. As-Sa'di adds that, as far as they were able, they were to let nobody hold the floor with talk of the Qur'an or recite its words and meanings. He also shows an order in the plan: first avoid it, and if you happen to hear it, talk over it.",
            "bn": "দ্বিতীয় শ্রোতা তিলাওয়াতকারী নিজে: দাহহাকের ব্যাখ্যায় শোরগোলের উদ্দেশ্য তাঁর পড়া তাঁর কাছেই গুলিয়ে দেওয়া। তৃতীয় দলে আশপাশের বাকি সবাই। তাবারী তাদের কথায় আসেন আয়াতের শেষ অংশ বোঝাতে গিয়ে: এভাবে হয়তো তোমরা ফিরিয়ে দেবে তাকে, যে শুনতে চেয়েছিল। সা'দী যোগ করেন, সাধ্যে কুলালে তারা কাউকে এ কুরআন নিয়ে কথা বলার, এর শব্দ ও অর্থ পড়ে শোনানোর সুযোগ দেবে না। পরিকল্পনার একটা ক্রমও তিনি দেখান: আগে এড়িয়ে চলো, আর ঘটনাক্রমে কানে এসে গেলে তার উপর দিয়ে কথা বলো।"
          }
        ]
      },
      {
        "h": {
          "en": "What Winning Meant to Them",
          "bn": "তাদের কাছে জেতার মানে"
        },
        "p": [
          {
            "en": "La'allakum taghlibun, so that you may overcome. Overcome whom, and how? At-Tabari reasons step by step. The noise would turn away the person who wanted to listen; not having heard or understood it, he would not follow it; and in that way they would overcome Muhammad ﷺ. This victory happens entirely on the hearer's side. It leaves untouched the question of whether the Qur'an is true, and only keeps people from the place where they could judge.",
            "bn": "লাআল্লাকুম তাগলিবূন, যাতে তোমরা জিততে পারো। কার উপর জেতা, কীভাবে? তাবারী যুক্তিটা ধাপে ধাপে খুলে দেন। যে শুনতে চেয়েছিল, শোরগোল তাকে ফিরিয়ে দেবে, ফলে সে শুনবে না। না শুনলে, না বুঝলে সে অনুসরণও করবে না। এভাবেই তারা মুহাম্মদ ﷺ-এর উপর জিতে যাবে। তাঁর বর্ণনার এ জয় পুরোটাই ঘটে শ্রোতার দিকে। কুরআন সত্য কি না, সে প্রশ্ন এতে ছোঁয়াই হয় না। মানুষ যেন বিচার করার জায়গা পর্যন্ত না পৌঁছায়, শুধু সেই ব্যবস্থা।"
          },
          {
            "en": "Al-Baghawi puts it briefly: they would overcome Muhammad ﷺ in his recitation. Al-Qurtubi says the same and adds what they wanted to prevent, that it should come into the open and win hearts over. The Muyassar looks to the reciter: they would overcome him, so that he gave up reciting and they triumphed over him. Every version depends on the Qur'an going unheard.",
            "bn": "বাগাভী বলেন সংক্ষেপে: তারা মুহাম্মদ ﷺ-এর তিলাওয়াতের উপর জিতে যাবে। কুরতুবীও তা-ই বলেন, সঙ্গে জানান তারা কী ঠেকাতে চেয়েছিল: কুরআন যেন প্রকাশ্যে না আসে, মানুষের মন টেনে না নেয়। মুয়াসসারের চোখ তিলাওয়াতকারীর দিকে: তারা তাঁর উপর জিতবে, তিনি পড়া ছেড়ে দেবেন, আর বিজয় হবে তাদের। সব ভাষ্যের ভরসা এক জায়গায়: কুরআন যেন শোনা না হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Testimony From the Other Side",
          "bn": "প্রতিপক্ষের মুখের সাক্ষ্য"
        },
        "p": [
          {
            "en": "As-Sa'di stops at this last phrase and turns it round. This, he says, is testimony from the enemies, and the clearest truth is the one to which enemies have testified. They did not judge that they could overcome the one who brought the truth except in one condition: when people turn away from it and urge each other to do so.",
            "bn": "সা'দী থামেন এই শেষ অংশে, আর কথাটাকে উল্টে ধরেন। তিনি বলেন, এ হলো শত্রুর মুখের সাক্ষ্য, আর সবচেয়ে স্পষ্ট সত্য সেটাই, যার সাক্ষ্য শত্রুরাও দেয়। সত্য নিয়ে যিনি এসেছেন তাঁর উপর জেতার একটাই অবস্থা তারা দেখেছে: মানুষ যখন সত্য থেকে মুখ ফিরিয়ে নেয়, আর একে অপরকে সে তাগিদ দেয়।"
          },
          {
            "en": "He then spells out what their words imply. If they did not make noise over it, but listened to it and gave it their minds, they would not overcome. His reason is short: the truth prevails and is not prevailed over, and this is known to the people of truth and to its enemies alike. So a sentence meant as a plan of battle carries an admission inside it.",
            "bn": "তাদের কথার ভেতরের অর্থ এরপর তিনি খুলে বলেন। তারা যদি শোরগোল না করত, বরং শুনত, মন ঢেলে দিত, তাহলে জিততে পারত না। কারণটা তিনি দেন ছোট্ট কথায়: সত্য বিজয়ী, তাকে হারানো যায় না। সত্যের পক্ষের লোক তা জানে, সত্যের শত্রুরাও জানে। তাই যে কথা বলা হয়েছিল লড়াইয়ের কৌশল হিসেবে, তার ভেতরেই রয়ে গেছে এক স্বীকারোক্তি।"
          },
          {
            "en": "This sits well with the view al-Qurtubi records, that they did this when the Qur'an had left them without an answer. People rarely organise against a sound they believe to be empty; they let it finish and forget it. And there is a test here open to every reader. The way to weigh this Book is the very thing its opponents warned against: to listen to it with the mind present.",
            "bn": "কুরতুবীর আনা একটি মত ছিল, কুরআনের সামনে নিরুত্তর হয়েই তারা এ পথ ধরেছিল। সা'দীর কথা তার সঙ্গে মিলে যায়। যে আওয়াজকে মানুষ ফাঁকা ভাবে, তার বিরুদ্ধে সাধারণত দল বাঁধে না। শেষ হতে দেয়, তারপর ভুলে যায়। আর প্রত্যেক পাঠকের জন্য এখানে আছে যাচাইয়ের একটা পথ। এ কিতাবকে ওজন করার উপায় ঠিক সেটাই, যা থেকে এর বিরোধীরা মানুষকে সাবধান করেছিল: মন হাজির রেখে শোনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Giving It a Full Hearing",
          "bn": "পুরোটা মন দিয়ে শোনা"
        },
        "p": [
          {
            "en": "The speakers in this verse are the idolaters of that time, and the noise it reports was made on purpose, to drown a recitation out. The verse describes them and licenses nothing against any living person or community. Nobody may pin it on someone whose mind wanders, who talks while a recitation is playing, or who asks hard questions about the Qur'an. A question is no part of this noise, because it waits for an answer. The answer to these speakers is Allah's own, in 41:27 and 41:28.",
            "bn": "এ আয়াতের বক্তারা সে যুগের মুশরিক, আর যে শোরগোলের কথা এখানে আছে, তা তোলা হয়েছিল ইচ্ছা করে, তিলাওয়াত চাপা দিতে। আয়াতটি তাদেরই বর্ণনা দেয়। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। যার মন অন্য দিকে চলে যায়, তিলাওয়াত চলার সময় যে কথা বলে, কিংবা কুরআন নিয়ে যে কঠিন প্রশ্ন করে, তার গায়ে এ আয়াত সেঁটে দেওয়ার অধিকার কারও নেই। প্রশ্ন এ শোরগোলের অংশ নয়, কারণ প্রশ্ন জবাবের অপেক্ষা করে। এই বক্তাদের জবাব আল্লাহ নিজেই দেন, ৪১:২৭ ও ৪১:২৮ আয়াতে।"
          },
          {
            "en": "Ibn Kathir sets beside their plan what Allah commanded the believers, in 7:204: when the Qur'an is recited, listen to it and be silent, so that you may be shown mercy. Read together, the two verses answer each other clause by clause, though this comparison is the article's own. They said do not listen; the believers are told to listen. They said make noise; the believers are told to be silent. They hoped to overcome, la'allakum taghlibun; the believers hope for mercy, la'allakum turhamun. The reflection on 41:28 takes up the duty of listening.",
            "bn": "ইবন কাসীর তাদের পরিকল্পনার পাশে রাখেন মুমিনদের প্রতি আল্লাহর হুকুম, ৭:২০৪ আয়াত: কুরআন পড়া হলে মন দিয়ে শোনো, চুপ থাকো, যাতে তোমাদের উপর রহম করা হয়। দুটি আয়াত পাশাপাশি পড়লে দেখা যায়, একটির প্রতিটি অংশের জবাব আছে অন্যটিতে। তুলনাটি অবশ্য এ লেখার নিজের। তারা বলেছিল শুনো না, মুমিনদের বলা হলো শোনো। তারা বলেছিল শোরগোল তোলো, মুমিনদের বলা হলো চুপ থাকো। তাদের আশা ছিল জেতার, লাআল্লাকুম তাগলিবূন। মুমিনদের আশা রহমতের, লাআল্লাকুম তুরহামূন। শোনার দায়িত্বের কথা আছে ৪১:২৮ আয়াতের আলোচনায়।"
          },
          {
            "en": "None of the commentaries read here attaches a hadith to this verse, so none is quoted. What it leaves a reader is practical. Choose a short passage and a quiet quarter of an hour, put away whatever usually talks over it, and hear it to the end with the meaning in front of you. In 25:30 the Messenger ﷺ complains that his people have taken this Qur'an as a thing abandoned, and the reflection on 25:31 speaks of that complaint. Listening with the mind present is a small answer to it, open to anyone today.",
            "bn": "এখানে পড়া তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস জোড়ে না, তাই কোনো হাদীস আনা হলো না। পাঠকের জন্য আয়াতটি রেখে যায় হাতে-কলমে করার মতো একটা কাজ। ছোট একটা অংশ আর নিরিবিলি পনেরো মিনিট বেছে নিন। যা সাধারণত এর উপর দিয়ে কথা বলে, তা সরিয়ে রাখুন। তারপর অর্থ সামনে রেখে শেষ পর্যন্ত শুনুন। ২৫:৩০ আয়াতে রাসূল ﷺ অভিযোগ করেন, তাঁর কওম এ কুরআনকে পরিত্যক্ত জিনিস বানিয়ে রেখেছে। সে অভিযোগের কথা আছে ২৫:৩১ আয়াতের আলোচনায়। মন হাজির রেখে শোনা তার ছোট্ট এক জবাব, আর তা আজই যে কেউ দিতে পারে।"
          }
        ]
      }
    ]
  },
  "41:28": {
    "sections": [
      {
        "h": {
          "en": "Where the Noise Was Heading",
          "bn": "হট্টগোলের পথ কোথায় থামে"
        },
        "p": [
          {
            "en": "Dhalika jaza'u a'da'i-llahi an-nar; lahum fiha daru-l-khuld; jaza'an bima kanu bi-ayatina yajhadun: that is the recompense of the enemies of Allah, the Fire; for them in it is the abode of eternity, a recompense for their rejecting Our signs. The verse is fourteen Arabic words long, and it comes straight after a scene of chosen deafness. In 41:26 the deniers tell each other not to listen to this Qur'an and to make noise over it, hoping to prevail. In 41:27 Allah promises them a severe punishment and a recompense for the worst of what they used to do.",
            "bn": "যালিকা জাযাউ আ'দাইল্লাহিন নার; লাহুম ফীহা দারুল খুলদ; জাযাআম বিমা কানূ বিআয়াতিনা ইয়াজহাদূন: এ-ই আল্লাহর দুশমনদের প্রতিফল, জাহান্নাম; সেখানে তাদের জন্য আছে চিরকালের আবাস, আমার নিদর্শনগুলো অস্বীকার করার প্রতিফল হিসেবে। আরবিতে আয়াতটি চৌদ্দ শব্দের। এর ঠিক আগে আছে জেনেশুনে কান বন্ধ রাখার এক দৃশ্য। ৪১:২৬ আয়াতে অস্বীকারকারীরা একে অপরকে বলে, এ কুরআন শুনো না, পড়ার সময় হট্টগোল করো, তাহলে হয়তো জিতে যাবে। ৪১:২৭ আয়াতে আল্লাহ অঙ্গীকার করেন, তাদের কঠিন শাস্তির স্বাদ দেবেন এবং তাদের নিকৃষ্টতম কাজের প্রতিফল দেবেন।"
          },
          {
            "en": "Ibn Kathir introduces 41:27 as Allah taking the Qur'an's side and exacting retribution from those among the people of disbelief who showed it hostility, in return for what they resorted to against the Qur'an and on hearing it. His commentary adds nothing of its own on this verse: the English abridgement quotes it together with 41:29 and comments only on the next verse, so his remarks belong there. The commentators who do stop here are at-Tabari, al-Qurtubi, al-Baghawi, as-Sa'di and the Muyassar. Their glosses are short, so each clause below rests on a few lines of their Arabic.",
            "bn": "৪১:২৭ আয়াতের শুরুতে ইবন কাসীর বলেন, আল্লাহ এখানে কুরআনের পক্ষ নিচ্ছেন। কুফরির লোকদের মধ্যে যারা কুরআনের সঙ্গে শত্রুতা করেছে, তিনি তাদের থেকে বদলা নিচ্ছেন। এ বদলা কুরআনের বিরুদ্ধে আর তা শোনার সময় তারা যে পথ ধরেছিল তার। এ আয়াতে তাঁর নিজস্ব কোনো ব্যাখ্যা নেই। ইংরেজি সংক্ষিপ্ত সংস্করণ আয়াতটি ৪১:২৯-এর সঙ্গে একসঙ্গে উদ্ধৃত করে আর কথা বলে শুধু পরের আয়াত নিয়ে, তাই তাঁর মন্তব্য সেখানকার। এখানে যাঁরা থেমে ব্যাখ্যা দেন, তাঁরা তাবারী, কুরতুবী, বাগাভী, সা'দী ও মুয়াসসার। তাঁদের টীকা ছোট। তাই নিচের প্রতিটি অংশ দাঁড়িয়ে আছে তাঁদের আরবির কয়েক লাইনের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "That, Pointing Back",
          "bn": "যালিকার ইশারা পেছনে"
        },
        "p": [
          {
            "en": "The verse opens with dhalika, that, and the commentators agree that it points back, though not to quite the same thing. At-Tabari reads the opening as: this recompense, with which these who disbelieved from among the idolaters of Quraysh are requited, is the recompense of the enemies of Allah. For him the word is the requital itself, and the people are the ones just described in 41:26 and 41:27, whom he names as the idolaters of Quraysh. The Muyassar repeats his sentence almost word for word but leaves Quraysh out, keeping it general: these who disbelieved.",
            "bn": "আয়াত শুরু হয় যালিকা দিয়ে, মানে ওটা। তাফসীরকারেরা একমত যে শব্দটি পেছনের দিকে ইশারা করে, তবে ঠিক একই জিনিসের দিকে নয়। তাবারী শুরুর অংশটা পড়েন এভাবে: কুরাইশের মুশরিকদের মধ্যে যারা কুফরি করেছে, তাদের যে প্রতিফল দেওয়া হয়, সেটাই আল্লাহর দুশমনদের প্রতিফল। তাঁর কাছে শব্দটি প্রতিফলকেই বোঝায়। আর লোকগুলো তারাই, যাদের কথা ৪১:২৬ ও ৪১:২৭ আয়াতে এইমাত্র এসেছে, তিনি যাদের চিহ্নিত করেন কুরাইশের মুশরিক বলে। মুয়াসসার প্রায় হুবহু তাঁর বাক্যটিই বলে, তবে কুরাইশের নাম বাদ দিয়ে কথাটা সাধারণ রাখে: এই কুফরকারীরা।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi point instead to the punishment just named. Al-Qurtubi glosses dhalika as that severe punishment, and al-Baghawi as the severe punishment that has been mentioned, both reaching back to 'adhaban shadidan, a severe punishment, in 41:27. The difference is slight: at-Tabari's reading points to the requital and theirs to the punishment, and both stand in the verse before. What they share matters more. 41:28 does not open a new subject. It tells a reader who has just watched the noise-makers what end the previous verse promised them.",
            "bn": "কুরতুবী ও বাগাভী ইশারাটা দেখেন এইমাত্র বলা শাস্তির দিকে। কুরতুবী যালিকার ব্যাখ্যা করেন, ওই কঠিন শাস্তি। বাগাভী বলেন, যে কঠিন শাস্তির কথা বলা হলো। দুজনেই ফিরে যান ৪১:২৭ আয়াতের আযাবান শাদীদান, অর্থাৎ কঠিন শাস্তি, কথাটির কাছে। পার্থক্যটা সামান্য। তাবারীর পাঠে ইশারা প্রতিফলের দিকে, তাঁদের পাঠে শাস্তির দিকে, আর দুটোই আগের আয়াতে আছে। মিলের জায়গাটাই বেশি জরুরি। ৪১:২৮ নতুন কোনো প্রসঙ্গ খোলে না। শোরগোলকারীদের দৃশ্য যে পাঠক এইমাত্র দেখলেন, আয়াতটি তাঁকে জানিয়ে দেয়, আগের আয়াত তাদের কোন পরিণামের কথা দিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "One Word for an Answer",
          "bn": "এক শব্দের উত্তর"
        },
        "p": [
          {
            "en": "Then comes a single word: an-nar, the Fire. At-Tabari marks a turn here. Allah, he says, then began a fresh report about the nature of that recompense and what it is, and said: it is the Fire. An-nar is therefore an explanation of the recompense and a rendering of it, and it takes the nominative case by being referred back to it. Al-Baghawi says the same in fewer words: then He explained that recompense, saying the Fire, meaning it is the Fire. The recompense was first named in general; one word now gives it a place.",
            "bn": "তারপর আসে একটিমাত্র শব্দ: আন-নার, আগুন। তাবারী এখানে একটা মোড় দেখেন। তিনি বলেন, এরপর আল্লাহ নতুন করে খবর দিতে শুরু করলেন, সেই প্রতিফলের ধরন কী আর তা আসলে কী, এবং বললেন: তা আগুন। তাই আন-নার প্রতিফলের ব্যাখ্যা, তার অনুবাদও বলা যায়। প্রতিফলের দিকে ফিরে যায় বলেই শব্দটি পেশযুক্ত, মারফূ'। বাগাভী একই কথা বলেন আরও কম শব্দে: এরপর তিনি সে প্রতিফল খুলে বললেন, বললেন আগুন, অর্থাৎ তা আগুন। প্রতিফলের কথা প্রথমে এসেছিল সাধারণভাবে। এবার এক শব্দে তার ঠিকানা মিলল।"
          },
          {
            "en": "Al-Qurtubi lays out the grammar with two options and does not choose between them. Dhalika is the subject and jaza' the predicate; an-nar is either a substitute (badal) for jaza', or the predicate of a subject left unstated: it is the Fire. Either way, he says, the clause stands as an explanation of the first. Al-Baghawi's gloss, it is the Fire, supplies exactly that unstated subject. The sense does not change on any account: the verse names a recompense and then says at once what it is, before saying anything about how long it lasts.",
            "bn": "কুরতুবী ব্যাকরণটা সাজান দুটি সম্ভাবনা রেখে, কোনোটিকে বেছে নেন না। যালিকা উদ্দেশ্য, জাযা বিধেয়। আন-নার হয় জাযার বদল, অর্থাৎ তার জায়গায় বসা পদ, নয়তো এমন এক উদ্দেশ্যের বিধেয়, যা উহ্য আছে: তা আগুন। যেভাবেই ধরা হোক, তিনি বলেন, এ বাক্যাংশ প্রথম বাক্যের ব্যাখ্যা হিসেবে বসেছে। বাগাভীর টীকা, তা আগুন, ঠিক সেই উহ্য উদ্দেশ্যটাই পূরণ করে দেয়। কোনো বিশ্লেষণেই অর্থ বদলায় না। আয়াত আগে একটা প্রতিফলের নাম নেয়, সঙ্গে সঙ্গে বলে দেয় তা কী, তারপর বলে তা কতকাল থাকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Carries This Name",
          "bn": "এ নাম কাদের"
        },
        "p": [
          {
            "en": "A'da' Allah, the enemies of Allah, is the verse's name for those it describes, and the same phrase opened the scene at 41:19, where they are gathered to the Fire. As-Sa'di defines them: those who made war on Him and on His friends, through disbelief and denial, through disputation and through fighting. At-Tabari, as seen above, speaks of the disbelievers among the idolaters of Quraysh who receive this recompense. Ibn Kathir, introducing 41:27, speaks of those who showed hostility to the Qur'an. As-Sa'di and Ibn Kathir describe the enmity by what was done: war on Allah and His friends, hostility to His revelation.",
            "bn": "আ'দাউল্লাহ, আল্লাহর দুশমন: আয়াত যাদের বর্ণনা দিচ্ছে, তাদের নাম এটাই। ৪১:১৯ আয়াতে এ নাম দিয়েই দৃশ্যটা শুরু হয়েছিল, যেখানে তাদের আগুনের দিকে জড়ো করা হয়। সা'দী তাদের পরিচয় দেন এভাবে: যারা কুফরি ও মিথ্যা প্রতিপন্ন করার মাধ্যমে, তর্কবিতর্ক ও লড়াইয়ের মাধ্যমে আল্লাহর বিরুদ্ধে আর তাঁর ওলীদের বিরুদ্ধে যুদ্ধ করেছে। তাবারী, আগেই যেমন দেখা গেল, কথা বলেন কুরাইশের মুশরিকদের মধ্যকার কাফিরদের নিয়ে, যাদের এ প্রতিফল দেওয়া হয়। ৪১:২৭ আয়াতের শুরুতে ইবন কাসীর বলেন তাদের কথা, যারা কুরআনের সঙ্গে শত্রুতা করেছে। সা'দী ও ইবন কাসীর শত্রুতাকে চেনান কাজ দিয়ে: আল্লাহ ও তাঁর ওলীদের বিরুদ্ধে যুদ্ধ, তাঁর বাণীর প্রতি বৈরিতা।"
          },
          {
            "en": "That name stays where the Qur'an puts it. The verse describes the end of those the text itself calls enemies of Allah, and it licenses nothing against any living person or community. No reader may lift the title from this verse and fix it on a neighbour, an opponent or a people: Allah gives the name, and the Qur'an has already said to whom. The lesson the Muyassar draws from the verse is about conduct rather than about people to be named, and it is taken up at the end of this article.",
            "bn": "নামটা থাকবে সেখানেই, যেখানে কুরআন তা রেখেছে। কুরআন নিজে যাদের আল্লাহর দুশমন বলেছে, আয়াতটি তাদের পরিণামের বর্ণনা দেয়। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। এ আয়াত থেকে খেতাবটা তুলে নিয়ে প্রতিবেশী, প্রতিপক্ষ বা কোনো জাতির গায়ে বসানোর অধিকার কোনো পাঠকের নেই। নাম দেন আল্লাহ, আর কাদের দিয়েছেন তা কুরআন আগেই বলে দিয়েছে। মুয়াসসার আয়াত থেকে যে শিক্ষা টানে, তা আচরণ নিয়ে, নাম ধরে কাউকে চিহ্নিত করা নিয়ে নয়। সে কথা আসবে এ লেখার শেষে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Home That Is the Fire",
          "bn": "আগুনই যখন ঘর"
        },
        "p": [
          {
            "en": "Lahum fiha daru-l-khuld: for them in it is the abode of eternity. The wording holds a small puzzle. The Fire has just been named as the recompense, and now an abode is said to be in it, as if the abode were something other than the Fire. At-Tabari meets the question head on. The abode which Allah says is theirs in the Fire, he writes, is the Fire itself. The phrasing is good Arabic, he explains, because the two words differ: abode and Fire are two words for the one place.",
            "bn": "লাহুম ফীহা দারুল খুলদ: সেখানে তাদের জন্য আছে চিরকালের আবাস। শব্দগুলোর মধ্যে ছোট একটা ধাঁধা আছে। আগুনকে এইমাত্র প্রতিফল বলা হলো, এখন বলা হচ্ছে আবাসটা তার ভেতরে, যেন আবাস আগুন ছাড়া অন্য কিছু। তাবারী প্রশ্নটার মুখোমুখি হন সরাসরি। তিনি লেখেন, আগুনের ভেতরে যে আবাস তাদের জন্য বলে আল্লাহ জানিয়েছেন, তা আগুনই। তাঁর ব্যাখ্যায় আরবিতে এ বাক্য সুন্দর, কারণ শব্দ দুটি আলাদা। আবাস আর আগুন একই জায়গার দুই নাম।"
          },
          {
            "en": "He gives an example from ordinary speech. One says: you have, of your town, a fine home, and of Kufa a noble home, when the home meant is Kufa, and the town itself. The home is not a building inside the town; it is the town, called by another word, and the change of word lets the sentence sound natural. So here the Fire is their home, named twice. Al-Baghawi does not take up the puzzle. He glosses fiha simply as in the Fire, and passes on to what kind of abode it is.",
            "bn": "সাধারণ কথাবার্তা থেকে তিনি একটা উদাহরণ দেন। লোকে বলে: তোমার শহর থেকে তোমার জন্য আছে ভালো এক ঘর, আর কূফা থেকে সম্মানজনক এক ঘর। অথচ ঘর বলতে বোঝানো হচ্ছে কূফাকেই, শহরটাকেই। ঘরটা শহরের ভেতরের কোনো দালান নয়। শহরটাকেই অন্য শব্দে ডাকা হয়েছে, আর শব্দ বদলানোয় কথাটা স্বাভাবিক শোনায়। এখানেও তেমনি আগুনই তাদের ঘর, দুই নামে বলা। বাগাভী ধাঁধাটায় যান না। তিনি ফীহার মানে করেন সোজাসুজি, আগুনের মধ্যে, তারপর চলে যান আবাসটা কেমন সে কথায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Staying With No Term Set",
          "bn": "মেয়াদহীন অবস্থান"
        },
        "p": [
          {
            "en": "Khuld is staying, and each commentator defines it in his own words. At-Tabari: the abode of remaining and lingering, without end or term. Al-Baghawi: the abode of residence, from which there is no moving away. The Muyassar: the abode of lasting permanence. As-Sa'di adds what that permanence means for those inside it: an abiding without end, in which the punishment is not lightened for them for an hour, and they are given no help. Three of the four speak of duration; as-Sa'di speaks of what that duration is like to live through.",
            "bn": "খুলদ মানে থেকে যাওয়া। প্রত্যেক তাফসীরকার নিজের ভাষায় এর সংজ্ঞা দেন। তাবারী: থাকা আর অবস্থান করার ঘর, যার কোনো শেষ নেই, কোনো মেয়াদ নেই। বাগাভী: বসবাসের ঘর, যেখান থেকে অন্য কোথাও সরে যাওয়া নেই। মুয়াসসার: স্থায়ী, চিরকালের ঘর। সা'দী যোগ করেন, ভেতরের মানুষের কাছে এ স্থায়িত্বের মানে কী: এমন চিরস্থায়ী অবস্থান, যেখানে এক ঘণ্টার জন্যও তাদের শাস্তি হালকা করা হয় না, আর কেউ তাদের সাহায্যও করে না। চারজনের তিনজন বলেন সময়ের দৈর্ঘ্য নিয়ে। সা'দী বলেন, সে সময়টা কাটাতে কেমন লাগে।"
          },
          {
            "en": "The surah has already said as much in other words. In 41:24 the Fire is called a residence for them: if they endure, it remains their residence, and if they ask to be allowed to make amends, they will not be among those allowed. Here that residence acquires its name, dar, a house, and its term, khuld. A house is normally where a person comes back to and settles; this house, in al-Baghawi's words, has no moving out of it. The verse names the place and its length, and then turns straight to the reason.",
            "bn": "সূরাটি অন্য শব্দে এ কথা আগেই বলেছে। ৪১:২৪ আয়াতে আগুনকে বলা হয়েছে তাদের আবাস: তারা সবর করলেও আগুনই তাদের ঠিকানা, আর সন্তুষ্টি অর্জনের সুযোগ চাইলেও সে সুযোগ তাদের দেওয়া হবে না। এখানে সেই আবাস পেল তার নাম, দার, অর্থাৎ ঘর, আর তার মেয়াদ, খুলদ। ঘর সাধারণত এমন জায়গা, যেখানে মানুষ ফিরে আসে, থিতু হয়। এ ঘর থেকে, বাগাভীর ভাষায়, বের হয়ে অন্য কোথাও যাওয়া নেই। জায়গাটার নাম আর মেয়াদ বলে দিয়েই আয়াত সরাসরি চলে যায় কারণের কথায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Proofs Refused, Recompense Given",
          "bn": "প্রত্যাখ্যাত দলিল, প্রাপ্য প্রতিফল"
        },
        "p": [
          {
            "en": "Jaza'an bima kanu bi-ayatina yajhadun: a recompense for their rejecting Our signs. The word for recompense opens the verse and closes it, so the whole statement sits inside it. At-Tabari paraphrases the clause in Allah's voice: We did to them what We did, requiting them with the Fire for their deed, as a recompense from Us for their rejecting, in this world, Our signs by which We argued against them. The verb is cast as something they kept doing, kanu yajhadun, they used to reject: a settled practice, not a single moment.",
            "bn": "জাযাআম বিমা কানূ বিআয়াতিনা ইয়াজহাদূন: আমার নিদর্শনগুলো অস্বীকার করার প্রতিফল হিসেবে। প্রতিফল শব্দ দিয়ে আয়াত শুরু, প্রতিফল দিয়েই শেষ, পুরো কথাটা যেন সেই শব্দে ঘেরা। তাবারী অংশটির ব্যাখ্যা দেন আল্লাহর জবানিতে: তাদের সঙ্গে আমি যা করলাম, তাদের কাজের বদলে আগুন দিয়ে যে প্রতিফল দিলাম, তা আমার পক্ষ থেকে প্রতিফল। কারণ দুনিয়ায় তারা আমার সেই নিদর্শনগুলো অস্বীকার করেছিল, যা দিয়ে আমি তাদের বিরুদ্ধে দলিল দাঁড় করিয়েছিলাম। ক্রিয়াটি এসেছে কানূ ইয়াজহাদূন রূপে, তারা অস্বীকার করে চলত। এ এক পাকা অভ্যাসের বর্ণনা, এক মুহূর্তের নয়।"
          },
          {
            "en": "What are the signs? For at-Tabari, the signs by which Allah argued against them. For the Muyassar, Our arguments and Our proofs. As-Sa'di calls them clear signs and decisive proofs that yield certainty, and draws his conclusion: the greatest wrong and the worst obstinacy is to reject them and disbelieve in them. Notice also the voice. The verse speaks of Allah by name at its start, in the enemies of Allah, and closes with Allah speaking of Our signs. He who names the enemies claims the rejected signs as His own.",
            "bn": "নিদর্শন বলতে কী? তাবারীর কাছে, যেসব নিদর্শন দিয়ে আল্লাহ তাদের বিরুদ্ধে দলিল দিয়েছেন। মুয়াসসারের কাছে, আমার যুক্তি আর আমার প্রমাণ। সা'দী সেগুলোকে বলেন স্পষ্ট নিদর্শন, অকাট্য প্রমাণ, যা ইয়াকীন এনে দেয়। তারপর তিনি সিদ্ধান্ত টানেন: এগুলো অস্বীকার করা আর এগুলোর প্রতি কুফরি করাই সবচেয়ে বড় জুলুম, সবচেয়ে বড় হঠকারিতা। বলার ধরনটাও খেয়াল করুন। আয়াতের শুরুতে আল্লাহর কথা আসে তাঁর নাম ধরে: আল্লাহর দুশমন। শেষে তিনি নিজেই বলেন: আমার নিদর্শন। যিনি দুশমনদের নাম দিলেন, প্রত্যাখ্যাত নিদর্শনগুলোকে তিনি নিজের বলে দাবি করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Silence Where They Made Noise",
          "bn": "শোরগোলের জায়গায় নীরবতা"
        },
        "p": [
          {
            "en": "The Muyassar ends its gloss with a lesson drawn from the verse itself: it shows how grave a crime it is to turn people away from the Qur'an and to bar them from reflecting on it and from its guidance, by whatever means. That reaches back to 41:26, where the means was noise. Ma'arif al-Qur'an, commenting on 41:26, draws the duty that answers it: when the Qur'an is recited, listening quietly is necessary, and it is a sign of faith. Ibn Kathir, on the same verse, cites 7:204: when the Qur'an is recited, listen to it and be silent.",
            "bn": "মুয়াসসার তার টীকা শেষ করে আয়াত থেকেই টানা এক শিক্ষা দিয়ে। মানুষকে মহান কুরআন থেকে ফিরিয়ে রাখা, তার তাদাব্বুর আর হিদায়াত থেকে আটকে দেওয়া, যে উপায়েই হোক, কত বড় অপরাধ, আয়াতটি তা দেখায়। কথাটা ফিরে যায় ৪১:২৬ আয়াতে, যেখানে উপায় ছিল শোরগোল। মাআরিফুল কুরআন ৪১:২৬ আয়াতের আলোচনায় এর বিপরীত দায়িত্বটা টানে: কুরআন তিলাওয়াতের সময় চুপ করে শোনা জরুরি, আর তা ঈমানের আলামত। একই আয়াতের আলোচনায় ইবন কাসীর ৭:২০৪ উদ্ধৃত করেন: যখন কুরআন পড়া হয়, মন দিয়ে শোনো আর চুপ থাকো।"
          },
          {
            "en": "None of the commentaries consulted here attaches a hadith to this verse, so none is quoted. What the verse leaves a living reader is a choice the passage has already laid out. The deniers chose noise, and the verse names where that ended for them. A reader can take the other path: fall silent when the Qur'an is recited, let its proofs land rather than talking over them, and never become the noise that keeps someone else from hearing it. The verse is a warning to be heeded, not a list of names to be drawn up.",
            "bn": "এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই কোনো হাদীস উদ্ধৃত হলো না। জীবিত পাঠকের জন্য আয়াতটি রেখে যায় একটা বাছাই, যার ছক আগের আয়াতগুলোতেই আঁকা। অস্বীকারকারীরা বেছে নিয়েছিল শোরগোল, আর আয়াত জানিয়ে দেয় তার শেষ কোথায় হয়েছিল। পাঠক উল্টো পথ ধরতে পারেন। কুরআন তিলাওয়াত হলে চুপ হয়ে যাওয়া, তার দলিলের উপর দিয়ে কথা না বলে সেগুলোকে ভেতরে পৌঁছাতে দেওয়া, আর কখনো এমন শোরগোল না হওয়া, যা অন্যকে কুরআন শুনতে দেয় না। আয়াতটি সতর্কবাণী, মেনে চলার জন্য। কারও নামের তালিকা বানানোর জন্য নয়।"
          }
        ]
      }
    ]
  },
  "41:29": {
    "sections": [
      {
        "h": {
          "en": "Spoken From Inside the Fire",
          "bn": "আগুনের ভেতর থেকে বলা কথা"
        },
        "p": [
          {
            "en": "Wa-qala lladhina kafaru rabbana arina lladhayni adallana mina l-jinni wa-l-ins: and those who disbelieved will say, our Lord, show us the two who led us astray, of the jinn and of humankind. Naj'alhuma tahta aqdamina li-yakuna mina l-asfalin: we will put them under our feet, so that they may be among the lowest. The verse is sixteen Arabic words long. 41:28 has just called the Fire their home of eternity, and here the people who are in it begin to speak.",
            "bn": "ওয়া কালাল্লাযীনা কাফারূ রাব্বানা আরিনাল্লাযাইনি আদাল্লানা মিনাল জিন্নি ওয়াল ইনস: যারা কুফরি করেছিল তারা বলবে, হে আমাদের রব, জ্বিন ও মানুষের মধ্য থেকে যে দুজন আমাদের পথভ্রষ্ট করেছে, তাদের আমাদের দেখিয়ে দিন। নাজ'আলহুমা তাহতা আকদামিনা লিয়াকূনা মিনাল আসফালীন: আমরা তাদের রাখব আমাদের পায়ের নিচে, যাতে তারা সবচেয়ে নিচুদের দলে পড়ে। আয়াতটিতে আরবি শব্দ ষোলোটি। ৪১:২৮ আয়াত সবেমাত্র আগুনকে তাদের চিরকালের ঘর বলেছে। এবার সে ঘরের বাসিন্দারা কথা বলতে শুরু করে।"
          },
          {
            "en": "The Arabic verb is past, qala, they said, though the scene is still to come. Al-Qurtubi explains that it is mentioned in the wording of the past while the future is meant, and he places the speakers in the Fire. At-Tabari sets the moment on the Day of Resurrection, after they have been made to enter Jahannam. Al-Baghawi and al-Muyassar likewise have them speaking in the Fire. As-Sa'di narrows down who is talking: the followers among them, as what comes after shows, speaking in rage against those who misled them.",
            "bn": "আরবিতে ক্রিয়াটি অতীতের, কালা, অর্থাৎ বলল, অথচ দৃশ্যটা এখনো আসেনি। কুরতুবী বুঝিয়ে দেন, কথাটা বলা হয়েছে অতীতের শব্দে, কিন্তু উদ্দেশ্য ভবিষ্যৎ। বক্তারা তখন আগুনে, এ কথাও তিনি বলেন। তাবারীর মতে সময়টা কিয়ামতের দিন, তাদের জাহান্নামে ঢোকানোর পরে। বাগাভী ও মুয়াসসারও বলেন, কথাগুলো তারা আগুনে থেকেই বলছে। কারা বলছে, সা'দী তা আরও নির্দিষ্ট করেন: তাদের মধ্যে যারা ছিল অনুসারী, পরের কথাগুলোই তার প্রমাণ। যারা তাদের ভুল পথে নিয়েছিল, তাদের উপর প্রচণ্ড রাগ থেকে তারা বলছে।"
          }
        ]
      },
      {
        "h": {
          "en": "First They Ask for Sight",
          "bn": "আগে তারা দেখতে চায়"
        },
        "p": [
          {
            "en": "The request opens with arina, show us. Two other pleas from the Fire go straight to a penalty. In 7:38 the last of them ask that the first be given a double punishment, and in 33:68 the followers ask the same for their masters and add a curse. Here the first thing wanted is sight: let us see them. What follows is cast as the speakers' own act, naj'alhuma, we will put them. That comparison is ours, drawn from the wording of the three verses, and the reflections on 7:38 and 33:68 tell those scenes in full.",
            "bn": "আবেদনের প্রথম শব্দ আরিনা, আমাদের দেখান। আগুন থেকে করা আরও দুটি আবেদন সোজা শাস্তির কথায় চলে যায়। ৭:৩৮ আয়াতে শেষের দল চায় প্রথম দলকে দ্বিগুণ শাস্তি দেওয়া হোক। ৩৩:৬৮ আয়াতে অনুসারীরা তাদের নেতাদের জন্য একই জিনিস চায়, সঙ্গে জুড়ে দেয় অভিশাপ। এখানে সবার আগে চাওয়া হচ্ছে চোখের দেখা: ওদের একবার দেখি। এর পরের কাজটা তারা নিজেরাই করবে বলে জানায়, নাজ'আলহুমা, আমরা তাদের রাখব। তুলনাটা আমাদের, তিনটি আয়াতের শব্দ পাশাপাশি রেখে করা। ওই দুই দৃশ্যের পুরো আলোচনা আছে ৭:৩৮ ও ৩৩:৬৮ আয়াতের তাদাব্বুরে।"
          },
          {
            "en": "Al-Qurtubi records that the word was recited in more than one way. Ibn 'Amir, among others, read it with a still ra', arna; from Abu 'Amr both that and a quick, shortened vowel are reported; others gave the vowel its full length, arina. He prefers none of them, mentions no difference in meaning here, and refers back to his earlier discussion. The same word stands in the prayer of Ibrahim (AS) and Isma'il (AS) in 2:128, and the reflection on that verse sets out what at-Tabari says about the two forms. There it asks to be shown how to worship; here it asks to be shown whom to blame.",
            "bn": "কুরতুবী জানান, শব্দটি একাধিকভাবে পড়া হয়েছে। ইবন আমিরসহ কয়েকজন পড়েছেন রা-তে সাকিন দিয়ে, আরনা। আবু আমর থেকে দুটি বর্ণনা আছে: এভাবে সাকিন দিয়ে, আবার স্বরটা দ্রুত, সংক্ষিপ্ত করেও। অন্যরা স্বরটা পুরো উচ্চারণ করেছেন, আরিনা। কোনোটিকে তিনি এগিয়ে রাখেন না, এখানে অর্থের তফাতও উল্লেখ করেন না, শুধু নিজের আগের আলোচনার দিকে ইশারা করেন। এই একই শব্দ আছে ২:১২৮ আয়াতে, ইবরাহীম (আঃ) ও ইসমাঈল (আঃ)-এর দোয়ায়। শব্দের দুই রূপ নিয়ে তাবারীর কথা সে আয়াতের তাদাব্বুরে আছে। সেখানে চাওয়া হয়েছে ইবাদতের নিয়ম দেখতে, আর এখানে দেখতে চাওয়া হচ্ছে দোষ কার।"
          }
        ]
      },
      {
        "h": {
          "en": "Iblis, and a Brother's Killer",
          "bn": "ইবলীস, আর ভাইয়ের হত্যাকারী"
        },
        "p": [
          {
            "en": "Alladhayni is a dual: the two who. Which two? One answer names a pair. At-Tabari first paraphrases the words openly, those who led us astray from among Your creation, of their jinn and their humans, and then says: it has been said that the one from the jinn is Iblis and the one from humankind is the son of Adam (AS) who killed his brother. He brings this from 'Ali ibn Abi Talib (RA) by several chains, giving them no grading, and from Qatada, who says the devil and the son of Adam who killed his brother.",
            "bn": "আল্লাযাইনি দ্বিবচন: যে দুজন। কোন দুজন? একটি উত্তরে নির্দিষ্ট এক জোড়ার কথা আসে। তাবারী প্রথমে কথাটা খোলা রেখে অর্থ করেন: আপনার সৃষ্টির মধ্যে জ্বিন ও মানুষের যারা আমাদের পথভ্রষ্ট করেছে। তারপর বলেন, বলা হয়েছে, জ্বিনদের মধ্যকার জন হলো ইবলীস, আর মানুষের মধ্যকার জন আদম (আঃ)-এর সেই পুত্র, যে নিজের ভাইকে হত্যা করেছিল। এটি তিনি কয়েকটি সনদে বর্ণনা করেন আলী ইবন আবী তালিব (রাঃ) থেকে, কোনো মান উল্লেখ না করে। কাতাদা থেকেও আনেন, তাঁর কথায়: শয়তান, আর আদমের সেই পুত্র যে ভাইকে হত্যা করেছিল।"
          },
          {
            "en": "Others carry the same answer. Ibn Kathir opens his comment with the report from 'Ali (RA). Al-Qurtubi gives the reading as his first, from Ibn 'Abbas (RA), Ibn Mas'ud (RA) and others, without a chain. Al-Baghawi states it as the meaning and names the brother, Qabil. That name is the commentators'; neither this verse nor the account in 5:27 to 5:31 names him. Al-Baghawi also supplies the reason these two are singled out: because the two of them set the precedent of disobedience. On his account, what marks the pair out is that they began something which others then took up.",
            "bn": "অন্যরাও এই উত্তর বয়ে এনেছেন। ইবন কাসীর তাঁর আলোচনা শুরুই করেন আলী (রাঃ)-এর বর্ণনা দিয়ে। কুরতুবী একে রাখেন প্রথম মত হিসেবে, ইবন আব্বাস (রাঃ), ইবন মাসঊদ (রাঃ) ও আরও কয়েকজনের বরাতে, সনদ ছাড়া। বাগাভী এটিকেই আয়াতের অর্থ বলেন আর ভাইটির নাম দেন কাবীল। নামটা তাফসীরকারদের দেওয়া। এ আয়াতে বা ৫:২৭ থেকে ৫:৩১ আয়াতের কাহিনিতে কোনো নাম নেই। বিশেষ করে এ দুজনই কেন, বাগাভী সে কারণও জানান: নাফরমানির রীতি চালু করেছিল এরাই। তাঁর কথা অনুযায়ী এ দুজন আলাদা এ কারণে যে তারা যা শুরু করেছিল, পরে অন্যরা তা ধরে নিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Caller Has His Crowd",
          "bn": "যার ডাকে যারা গিয়েছিল"
        },
        "p": [
          {
            "en": "As-Suddi's report from 'Ali (RA) divides the crowd between the pair. In at-Tabari's text, everyone guilty of a major sin who entered the Fire because of that call cries out for the son of Adam (AS), and everyone guilty of shirk for Iblis, both from inside the Fire. The chain there names nobody between as-Suddi and 'Ali (RA), and neither at-Tabari nor Ibn Kathir, who has a shorter form, gives a grading. The report concerns people already there and is no verdict that a Muslim who sins is lost: in 4:48 Allah forgives what is less than shirk for whom He wills, as the reflection there explains.",
            "bn": "আলী (রাঃ) থেকে সুদ্দীর বর্ণনা ভিড়টাকে দুজনের মধ্যে ভাগ করে দেয়। তাবারীর পাঠে আছে, কবীরা গুনাহ করে যারা সেই ডাকের কারণে আগুনে ঢুকেছে, তারা ডাকবে আদম (আঃ)-এর সেই পুত্রকে। আর যারা শিরক করেছে তারা ডাকবে ইবলীসকে। আগুনের ভেতর থেকেই তারা এ দুজনকে ডাকবে। সেখানকার সনদে সুদ্দী আর আলী (রাঃ)-এর মাঝে কারও নাম নেই। তাবারী কোনো মান উল্লেখ করেন না, ইবন কাসীরও না, যিনি বর্ণনাটি আরও ছোট করে এনেছেন। বর্ণনাটি তাদের নিয়ে, যারা আগুনে ঢুকেই গেছে। কোনো মুসলিম গুনাহ করলেই সে শেষ, এমন রায় এতে নেই: ৪:৪৮ আয়াতে আছে, শিরকের চেয়ে ছোট গুনাহ আল্লাহ যাকে চান ক্ষমা করেন। সে আয়াতের তাদাব্বুরে এর ব্যাখ্যা আছে।"
          },
          {
            "en": "Iblis, Ibn Kathir explains, calls to every evil, from shirk down; for the brother who killed, he turns to a hadith. Its gist is that the first son of Adam (AS) carries a share of the blood of every soul killed unjustly, because he was the first to make killing a practice. Al-Bukhari records it (no. 3335), and so does Muslim (no. 1677); at-Tirmidhi, whom al-Qurtubi names as his source, has it at no. 2673 and calls it hasan sahih. The wording is quoted in the reflection on 5:29. Al-Qurtubi says the hadith testifies to this reading, though it does not itself mention 41:29.",
            "bn": "ইবন কাসীর বুঝিয়ে দেন, ইবলীস ডাকে সব মন্দের দিকে, শিরক থেকে শুরু করে তার নিচের সবকিছুর দিকে। আর হত্যাকারী ভাইয়ের বেলায় তিনি যান একটি হাদীসের দিকে। হাদীসটির সারকথা এই: অন্যায়ভাবে যে প্রাণই নিহত হোক, তার রক্তের একটা ভাগ আদম (আঃ)-এর প্রথম পুত্রের উপর বর্তায়, কারণ হত্যার রীতি সে-ই প্রথম চালু করেছিল। বুখারী এটি বর্ণনা করেছেন (নং ৩৩৩৫), মুসলিমও (নং ১৬৭৭)। কুরতুবী বরাত দেন তিরমিযীর। তাঁর কিতাবে এটি ২৬৭৩ নম্বরে আছে, আর তিনি একে হাসান সহীহ বলেছেন। হাদীসের পুরো কথাটা আছে ৫:২৯ আয়াতের তাদাব্বুরে। কুরতুবী বলেন, হাদীসটি এ ব্যাখ্যার পক্ষে সাক্ষ্য দেয়। তবে হাদীসে ৪১:২৯ আয়াতের উল্লেখ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Or Everyone of Both Kinds",
          "bn": "নাকি দুই জাতের সবাই"
        },
        "p": [
          {
            "en": "The second answer hears no particular pair at all. Al-Qurtubi records it under qila, it is said: the word is meant as a genus, and it was put in the dual because the two kinds, jinn and human, differ. As-Sa'di reads the verse this way without mentioning the other view. The two, he says, are the two classes who led us to misguidance and punishment, from the devils of the jinn and the devils of humankind, the callers to Jahannam.",
            "bn": "দ্বিতীয় উত্তরে নির্দিষ্ট কোনো জোড়াই নেই। কুরতুবী এটি আনেন কীলা, অর্থাৎ বলা হয়, দিয়ে: শব্দটি এখানে জাতি বোঝাতে এসেছে, আর দ্বিবচন হয়েছে জাত দুটি, জ্বিন আর মানুষ, আলাদা বলে। সা'দী আয়াতটি এভাবেই পড়েন, অন্য মতটির কথা তোলেন না। তাঁর কথায়, এ দুই মানে দুই শ্রেণি, যারা আমাদের গোমরাহী আর শাস্তির দিকে টেনে এনেছে: জ্বিন শয়তান ও মানুষ শয়তান, জাহান্নামের দিকে যারা ডাকে।"
          },
          {
            "en": "So the commentaries read here do not speak with one voice. Al-Baghawi gives only the named pair; as-Sa'di gives only the two kinds; al-Qurtubi sets down both and at-Tabari reports the pair after a paraphrase that names nobody. Al-Muyassar keeps the verse's own breadth: those of Your creation, jinn and human, who led us astray. Both answers stay open here. They share one thing, which the verse itself says: misleading came from two directions, one of them unseen and one of them as familiar as another human being.",
            "bn": "কাজেই এখানে দেখা তাফসীরগুলো এক সুরে কথা বলে না। বাগাভী বলেন শুধু নাম ধরা জোড়াটির কথা, সা'দী শুধু দুই জাতের কথা। কুরতুবী দুটোই লেখেন। তাবারী আগে কারও নাম না নিয়ে অর্থ করেন, তারপর জোড়াটির বর্ণনা আনেন। মুয়াসসার আয়াতের ব্যাপকতাই ধরে রাখে: আপনার সৃষ্টির মধ্যে জ্বিন ও মানুষের যারা আমাদের পথভ্রষ্ট করেছে। দুটি উত্তরই এখানে খোলা রইল। একটা জায়গায় তারা মেলে, আর সে কথা আয়াতেই আছে: ভুল পথের টান এসেছিল দুই দিক থেকে। একটি দিক চোখে দেখা যায় না, অন্যটি আরেকজন মানুষের মতোই চেনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Under the Feet",
          "bn": "পায়ের নিচে কেন"
        },
        "p": [
          {
            "en": "Tahta aqdamina, under our feet. At-Tabari explains the phrase by how the Fire is arranged. The gates of Jahannam are some of them lower than others, and whatever is lower is harder on its people, and their punishment is harsher. That, he says, is why these disbelievers ask their Lord to show them the two who misled them: to put them lower than themselves, so that they come under the severest punishment. Ibn Kathir has the same sense in fewer words: lower than us in the punishment, so that they are punished more severely than we are.",
            "bn": "তাহতা আকদামিনা, আমাদের পায়ের নিচে। তাবারী কথাটা বোঝান আগুন কীভাবে সাজানো তা দিয়ে। জাহান্নামের দরজাগুলোর একটি আরেকটির নিচে। যেটি যত নিচে, তার বাসিন্দাদের উপর তা তত কঠিন, তাদের শাস্তিও তত কড়া। তিনি বলেন, এ কারণেই এই কাফিররা তাদের রবের কাছে চায়, যে দুজন তাদের ভুল পথে নিয়েছিল তাদের দেখিয়ে দেওয়া হোক: ওই দুজনকে নিজেদের চেয়ে নিচে রাখবে, যাতে তারা পড়ে সবচেয়ে কঠিন শাস্তিতে। ইবন কাসীর একই অর্থ বলেন আরও অল্প কথায়: শাস্তিতে আমাদের চেয়ে নিচে, যাতে তাদের শাস্তি আমাদের চেয়ে কঠিন হয়।"
          },
          {
            "en": "Al-Qurtubi looks at the motive. They asked for this, he writes, so that they might get satisfaction from them by putting them beneath their feet; and he adds that they were asking Allah to double the punishment of whoever had been the cause of their going astray, jinn or human. As-Sa'di hears rage in the whole request. Nothing in these glosses, we notice, says that the speakers' own punishment would become lighter. What they hope to gain is only that someone else should have it worse, and should have it beneath them.",
            "bn": "কুরতুবী তাকান উদ্দেশ্যের দিকে। তিনি লেখেন, তারা এটা চেয়েছে ওদের পায়ের নিচে রেখে মনের ক্ষোভ মেটাতে। আরও বলেন, জ্বিন হোক বা মানুষ, যে-ই তাদের গোমরাহীর কারণ হয়েছিল, আল্লাহ যেন তার শাস্তি দ্বিগুণ করেন, এটাই ছিল তাদের চাওয়া। সা'দী গোটা আবেদনেই রাগ শুনতে পান। আমাদের চোখে পড়ে, বক্তাদের নিজেদের শাস্তি এতে হালকা হবে, এসব ব্যাখ্যার কোথাও সে কথা নেই। তাদের আশা শুধু এটুকু: অন্য কেউ আরও খারাপ অবস্থায় থাকুক, আর থাকুক তাদেরই পায়ের তলায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Lower in Place, or in Honour",
          "bn": "নিচে মানে জায়গায়, নাকি মর্যাদায়"
        },
        "p": [
          {
            "en": "Li-yakuna mina l-asfalin, so that they may be among the lowest. Most of the commentators take this as a place. At-Tabari, al-Qurtubi, al-Baghawi, Ibn Kathir and al-Muyassar all speak of ad-dark al-asfal, the lowest level of the Fire, the phrase the Qur'an uses of the hypocrites in 4:145. Al-Baghawi adds a saying of Ibn 'Abbas (RA) that puts it by severity: so that they may be in a harsher punishment than ours. Place and severity meet in at-Tabari's explanation, since for him the lower level is the harder one.",
            "bn": "লিয়াকূনা মিনাল আসফালীন, যাতে তারা সবচেয়ে নিচুদের দলে পড়ে। বেশির ভাগ তাফসীরকার একে জায়গা অর্থে নেন। তাবারী, কুরতুবী, বাগাভী, ইবন কাসীর ও মুয়াসসার সবাই বলেন আদ-দারকুল আসফালের কথা, আগুনের সবচেয়ে নিচের স্তর। ৪:১৪৫ আয়াতে কুরআন মুনাফিকদের বেলায় এই শব্দই ব্যবহার করেছে। বাগাভী ইবন আব্বাস (রাঃ)-এর একটি কথাও যোগ করেন, যেখানে মাপকাঠি শাস্তির তীব্রতা: যাতে তাদের শাস্তি আমাদের চেয়ে কঠিন হয়। তাবারীর ব্যাখ্যায় জায়গা আর তীব্রতা এক হয়ে যায়, কারণ তাঁর কাছে যে স্তর যত নিচে, তা তত কঠিন।"
          },
          {
            "en": "As-Sa'di hears standing rather than depth. He glosses al-asfalin as the abased and humiliated, and then gives the followers' reasoning in their own voice: just as they misled us, put us to trial, and became a cause of our coming down. His wording makes the wish a kind of repayment. They were brought low by someone, and they want that someone brought lower. He closes with what the verse shows about these people: the rage of some of them against others, and how they disown one another.",
            "bn": "সা'দী এখানে গভীরতার চেয়ে মর্যাদার কথা বেশি শোনেন। আল-আসফালীনের অর্থ তিনি করেন অপমানিত, লাঞ্ছিত। তারপর অনুসারীদের যুক্তিটা তাদের মুখেই বসান: যেমন তারা আমাদের পথভ্রষ্ট করেছে, ফিতনায় ফেলেছে, আর আমাদের নিচে নামার কারণ হয়েছে। তাঁর কথায় ইচ্ছাটা দাঁড়ায় এক রকম শোধ নেওয়া। কেউ তাদের নিচে নামিয়েছে, এবার তারা তাকে আরও নিচে দেখতে চায়। এ মানুষগুলো সম্পর্কে আয়াত কী দেখায়, তা বলে তিনি শেষ করেন: একজনের উপর আরেকজনের প্রচণ্ড রাগ, আর একে অপরের সঙ্গে সম্পর্ক অস্বীকার করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Rage Is Not an Exit",
          "bn": "রাগে বেরোনোর পথ মেলে না"
        },
        "p": [
          {
            "en": "The verse records the request and stops. No reply follows in it. Ibn Kathir brings a reply from elsewhere. He starts with 7:38, for each there is double, but you do not know, and explains that Allah has given each of them the punishment he deserves, according to his deeds and the corruption he spread. Then he cites 16:88, where those who disbelieved and barred others from Allah's way are given punishment above punishment. The misleaders, then, are not overlooked. Their reckoning is already in Allah's hands, and it does not wait for their followers' anger.",
            "bn": "আবেদনটুকু জানিয়েই আয়াত থেমে যায়। কোনো জবাব এখানে নেই। ইবন কাসীর জবাব আনেন অন্য জায়গা থেকে। শুরু করেন ৭:৩৮ আয়াত দিয়ে: প্রত্যেকের জন্যই দ্বিগুণ, কিন্তু তোমরা জানো না। তিনি বুঝিয়ে বলেন, যার যতটা শাস্তি প্রাপ্য, আমল আর ছড়ানো ফাসাদের হিসাবে আল্লাহ তাদের প্রত্যেককে তা দিয়েছেন। তারপর আনেন ১৬:৮৮ আয়াত, যেখানে কুফরি করে যারা অন্যদেরও আল্লাহর পথে বাধা দিয়েছে, তাদের শাস্তির উপর শাস্তি। যারা ভুল পথে নিয়েছিল, তারা তাহলে হিসাবের বাইরে নয়। তাদের হিসাব আল্লাহর হাতেই আছে, অনুসারীদের রাগের অপেক্ষায় তা আটকে নেই।"
          },
          {
            "en": "And the followers? 41:24 has already said that the Fire is their residence if they endure, and that if they ask to make amends they will not be granted it. Anger opens no third door. Their sentence holds one verb about the past, adallana, they led us astray, and no verb for what they did themselves. In 33:67 the people of the Fire at least say we obeyed. In 14:22 the devil tells those who answered him to blame themselves, since he only called. These comparisons are ours; the reflections on 33:68 and 14:22 tell those two scenes.",
            "bn": "আর অনুসারীরা? ৪১:২৪ আয়াত আগেই বলে দিয়েছে, সবর করলেও আগুনই তাদের ঠিকানা, আর সন্তুষ্ট করার সুযোগ চাইলেও সে সুযোগ তারা পাবে না। রাগ তাদের জন্য নতুন কোনো দরজা খোলে না। তাদের কথায় অতীত নিয়ে ক্রিয়া একটিই, আদাল্লানা, তারা আমাদের পথভ্রষ্ট করেছে। নিজেরা কী করেছিল, তার জন্য কোনো ক্রিয়া নেই। ৩৩:৬৭ আয়াতে আগুনের লোকেরা অন্তত বলে, আমরা মেনেছিলাম। ১৪:২২ আয়াতে শয়তান তার ডাকে সাড়া দেওয়া লোকদের বলে নিজেদেরই দোষ দিতে, সে তো শুধু ডেকেছিল। তুলনাগুলো আমাদের, আর ওই দুই দৃশ্যের কথা আছে ৩৩:৬৮ ও ১৪:২২ আয়াতের তাদাব্বুরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking to Be Shown Today",
          "bn": "আজই দেখতে চাওয়া"
        },
        "p": [
          {
            "en": "A plain word about its use. The verse reports what people in the Fire will say, as the text describes them. It licenses nothing against any living person or community: no one may point at a teacher, a leader, a family or a people and announce that these are the two it means, or claim to know who will say these words. Nor does it blame anyone who was deceived, pressured or hurt by another, or call that wrong small. Someone who misleads others answers for it. The wish to trample is reported here, not recommended. The verse only shows that his guilt does not carry his follower out.",
            "bn": "আয়াতটির ব্যবহার নিয়ে একটা কথা সোজাসুজি বলা দরকার। আগুনের লোকেরা কী বলবে, আয়াত তা-ই জানায়, আর তাদের পরিচয় ততটুকুই যতটুকু আয়াতে আছে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কোনো শিক্ষক, নেতা, পরিবার বা জাতির দিকে আঙুল তুলে কেউ বলতে পারে না যে আয়াতের সেই দুজন এরাই। কারা এ কথা বলবে, তা জানার দাবিও কেউ করতে পারে না। যাকে কেউ ঠকিয়েছে, চাপ দিয়েছে বা আঘাত করেছে, আয়াত তাকে দোষ দেয় না, সে অন্যায়কে ছোটও বলে না। অন্যকে যে ভুল পথে নেয়, জবাব তাকে দিতেই হবে। পায়ে মাড়ানোর ইচ্ছাটা আয়াত শুধু জানায়, তা করতে বলে না। আয়াত শুধু দেখায়, তার দোষ তার অনুসারীকে বের করে আনে না।"
          },
          {
            "en": "In the next verse, 41:30, people say our Lord is Allah and then stay upright, and angels come down to them with good news. The speakers of 41:29 say rabbana too, in the Fire, and use it to ask for someone to trample. Setting the two side by side is our own observation. What they asked to see then can be asked for now, in our own words, not a transmitted supplication: my Lord, show me what is leading me away from You, and who is being led away by me. What is seen today can still be left, mended, or repented of.",
            "bn": "পরের আয়াতে, ৪১:৩০-এ, কিছু মানুষ বলে আমাদের রব আল্লাহ, তারপর তাতে অটল থাকে, আর ফেরেশতারা সুসংবাদ নিয়ে তাদের কাছে নামে। ৪১:২৯ আয়াতের বক্তারাও বলে রাব্বানা, তবে আগুনে পৌঁছে, আর তা বলে চায় পায়ে মাড়ানোর মতো কাউকে। দুটিকে পাশাপাশি রাখা আমাদের নিজেদের পর্যবেক্ষণ। তারা তখন যা দেখতে চেয়েছে, তা এখনই চাওয়া যায়। কথাগুলো আমাদের নিজেদের, বর্ণিত কোনো দোয়া নয়: হে আমার রব, কী আমাকে আপনার কাছ থেকে সরিয়ে নিচ্ছে আমাকে দেখান, আর আমার কারণে কে সরে যাচ্ছে তা-ও দেখান। আজ দেখতে পেলে ছেড়ে দেওয়া যায়, শুধরে নেওয়া যায়, তওবাও করা যায়।"
          }
        ]
      }
    ]
  },
  "41:30": {
    "sections": [
      {
        "h": {
          "en": "When the Surah Turns",
          "bn": "সূরার মোড় ঘোরে যেখানে"
        },
        "p": [
          {
            "en": "The verses just before belong to the deniers. In 41:26 they tell each other not to listen to this Qur'an and to drown it out with noise. 41:27 and 41:28 promise them a severe punishment and a lasting home in the Fire, and in 41:29 they ask to be shown the jinn and humans who misled them, to trample them underfoot. Then the address turns. Ma'arif al-Qur'an marks the shift: the text now takes up the condition of the believers and those of perfect faith, honoured in this world and the next.",
            "bn": "ঠিক আগের আয়াতগুলো অস্বীকারকারীদের নিয়ে। ৪১:২৬ আয়াতে তারা একে অন্যকে বলে, এই কুরআন শুনো না, হট্টগোল করে ডুবিয়ে দাও। ৪১:২৭ ও ৪১:২৮ আয়াতে তাদের জন্য কঠিন শাস্তি আর আগুনে স্থায়ী ঠিকানার ঘোষণা। ৪১:২৯ আয়াতে তারা চায়, যে জিন ও মানুষ তাদের পথভ্রষ্ট করেছিল তাদের দেখিয়ে দেওয়া হোক, যাতে পায়ের নিচে পিষতে পারে। তারপরই কথার মুখ ঘুরে যায়। মাআরিফুল কুরআন এই মোড়টা চিহ্নিত করে বলে, এবার আলোচনা মুমিনদের আর পূর্ণ ঈমানের মানুষদের অবস্থা নিয়ে, দুনিয়া ও আখিরাতে যাদের সম্মানিত করা হবে।"
          },
          {
            "en": "As-Sa'di frames the verse as Allah telling of His allies, and names the purpose: within the telling lies encouragement for them and an urging to follow their example. The verse moves in three steps. First two qualities, a word said and a course held: our Lord is Allah, then they remained upright. Then an event: the angels descend upon them. Then a message in three parts: do not fear, do not grieve, and receive good news of the Garden you were promised. The two verses after it, 41:31 and 41:32, carry the angels' speech further.",
            "bn": "সা'দী আয়াতটিকে দেখেন আল্লাহর পক্ষ থেকে তাঁর বন্ধুদের পরিচয় হিসেবে। উদ্দেশ্যটাও তিনি বলে দেন: এই বর্ণনার ভেতরেই আছে তাদের উৎসাহ, আর অন্যদের প্রতি তাদের অনুসরণের তাগিদ। আয়াতটি এগোয় তিনটি ধাপে। প্রথমে দুটি গুণ, একটি মুখের কথা আর একটি ধরে রাখা পথ: আমাদের রব আল্লাহ, তারপর তারা অবিচল থাকল। তারপর একটি ঘটনা: তাদের উপর ফেরেশতারা নেমে আসেন। তারপর তিনটি অংশে সাজানো বার্তা: ভয় করো না, দুঃখ করো না, আর যে জান্নাতের ওয়াদা তোমাদের দেওয়া হয়েছিল তার সুসংবাদ নাও। পরের দুই আয়াত, ৪১:৩১ ও ৪১:৩২, ফেরেশতাদের সেই কথাকেই আরও এগিয়ে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Lord Alone, Then Held To",
          "bn": "একক রব, তারপর অটল থাকা"
        },
        "p": [
          {
            "en": "At-Tabari's gloss fills in what the short phrase leaves unsaid. They said our Lord is Allah of Him alone, without partner, and disowned the gods and rivals set up beside Him. Then they remained upright on His oneness, did not mix it with associating anyone else with Him, and came to obey Him in what He commanded and forbade. He adds that a report from the Prophet ﷺ came close to this, and that the people of interpretation said so too, while differing among themselves over the meaning of then they remained upright.",
            "bn": "ছোট্ট বাক্যটি যা না বলে রেখে দেয়, তাবারী তা পূরণ করে দেন। তারা যখন বলেছে আমাদের রব আল্লাহ, তখন বুঝিয়েছে তিনি একা, তাঁর কোনো শরিক নেই। তাঁর পাশে দাঁড় করানো সব উপাস্য আর প্রতিদ্বন্দ্বী থেকে তারা সম্পর্ক ছিন্ন করেছে। তারপর তাঁর তাওহীদের উপর অটল থেকেছে, তার সঙ্গে আর কাউকে শরিক করার মিশাল দেয়নি, আর তাঁর আদেশ-নিষেধ মেনে চলেছে। তাবারী যোগ করেন, নবী ﷺ থেকেও এর কাছাকাছি একটি বর্ণনা এসেছে, আর তাফসীরকারেরাও এ কথাই বলেছেন। তবে ‘তারপর তারা অবিচল থাকল’ কথাটির অর্থ নিয়ে তাঁদের মধ্যে মতভেদ আছে।"
          },
          {
            "en": "As-Sa'di spreads the first clause over four verbs: they acknowledged Allah's lordship, spoke it, were content with it, and surrendered to His command. Then they were upright on the straight path in knowledge and in action. Ma'arif al-Qur'an reads the pair as faith and deeds: affirming Allah as their Lord is their iman, and remaining steadfast is their good practice, so the verse describes people who combine the two. The Muyassar is the shortest of all: our Lord is Allah alone, then upright on His law.",
            "bn": "সা'দী প্রথম অংশটিকে চারটি ক্রিয়ায় খুলে বলেন: তারা আল্লাহর রুবূবিয়্যাত স্বীকার করেছে, মুখে উচ্চারণ করেছে, তাতে সন্তুষ্ট থেকেছে, আর তাঁর হুকুমের কাছে নিজেকে সঁপে দিয়েছে। তারপর জ্ঞানে ও আমলে সিরাতুল মুস্তাকীমের উপর অবিচল থেকেছে। মাআরিফুল কুরআন জোড়াটিকে পড়ে ঈমান ও আমল হিসেবে। আল্লাহকে রব বলে মেনে নেওয়া তাদের ঈমান, আর অটল থাকা তাদের নেক আমল। তাই আয়াতটি এমন মানুষের ছবি আঁকে, যারা দুটিকেই একসঙ্গে ধরে রেখেছে। মুয়াসসার সবচেয়ে সংক্ষেপে বলে: একমাত্র আল্লাহই আমাদের রব, তারপর তাঁর শরীয়তের উপর অবিচল।"
          }
        ]
      },
      {
        "h": {
          "en": "Abu Bakr Sets a Reading Right",
          "bn": "আবু বকর (রাঃ) ভুল ধরলেন"
        },
        "p": [
          {
            "en": "At-Tabari sorts the readings of istaqamu under two headings. The first: they did not associate anything with Him, and held to His oneness to the end. Here at-Tabari, Ibn Kathir, al-Qurtubi and al-Baghawi all bring Abu Bakr. When the verse was recited in his presence, at-Tabari reports, he said: they are those who did not associate anything with Allah. Al-Baghawi gives it as an answer to a question about istiqamah itself: that you do not associate anything with Allah.",
            "bn": "তাবারী ইস্তাকামূ শব্দের ব্যাখ্যাগুলোকে দুই শিরোনামে সাজান। প্রথম মত: তারা তাঁর সঙ্গে কিছুই শরিক করেনি, শেষ পর্যন্ত তাওহীদ আঁকড়ে থেকেছে। এখানে তাবারী, ইবন কাসীর, কুরতুবী ও বাগাভী সবাই আবু বকর (রাঃ)-এর কথা আনেন। তাবারীর বর্ণনায়, তাঁর সামনে আয়াতটি তিলাওয়াত করা হলে তিনি বলেন: এরা তারাই, যারা আল্লাহর সঙ্গে কিছুই শরিক করেনি। বাগাভী কথাটি এনেছেন ইস্তিকামাত সম্পর্কে এক প্রশ্নের জবাব হিসেবে: ইস্তিকামাত হল আল্লাহর সঙ্গে কোনো কিছু শরিক না করা।"
          },
          {
            "en": "A fuller exchange comes through al-Aswad ibn Hilal. Abu Bakr asked his companions what they said about the verse. In at-Tabari's version they answered: our Lord is Allah, then they were upright, free of sin. He replied: you have taken it in the wrong sense; they said our Lord is Allah and then did not turn to any god besides Him. Al-Qurtubi's version pairs the verse with 6:82, those who did not mix their faith with wrong. The companions took both to mean that they committed no sin, and Abu Bakr read the second as not mixing faith with shirk.",
            "bn": "আসওয়াদ ইবন হিলালের সূত্রে ঘটনাটি আরও বিস্তারিত আসে। আবু বকর (রাঃ) সঙ্গীদের জিজ্ঞেস করলেন, এ আয়াত সম্পর্কে তোমরা কী বলো? তাবারীর বর্ণনায় তাঁরা বললেন: আমাদের রব আল্লাহ, তারপর গুনাহ থেকে বেঁচে অবিচল থেকেছে। তিনি বললেন, তোমরা একে ভুল অর্থে নিয়েছ। তারা বলেছে আমাদের রব আল্লাহ, তারপর তিনি ছাড়া আর কোনো ইলাহের দিকে ফিরেও তাকায়নি। কুরতুবীর বর্ণনায় এই আয়াতের সঙ্গে ৬:৮২ আয়াতও আছে: যারা নিজেদের ঈমানকে জুলুমের সঙ্গে মেশায়নি। সঙ্গীরা দুটোরই অর্থ করেছিলেন, তারা কোনো গুনাহ করেনি। আবু বকর (রাঃ) দ্বিতীয়টির অর্থ করলেন, ঈমানের সঙ্গে শিরক না মেশানো।"
          },
          {
            "en": "The same line runs through the Successors. At-Tabari reports Mujahid saying upright on there is no god but Allah, and, by another chain, that they accepted Islam and then did not associate anything with Him until they met Him. As-Suddi says they carried it through; 'Ikrimah, upright on the testimony that there is no god but Allah. Ibn Kathir adds a report through Ibn Abi Hatim: asked which verse in the Book of Allah was the most lenient, Ibn 'Abbas named this one, on that same testimony.",
            "bn": "তাবিঈদের মধ্যেও একই ধারা চলেছে। তাবারী মুজাহিদ থেকে বর্ণনা করেন: লা ইলাহা ইল্লাল্লাহর উপর অবিচল। আরেক সূত্রে মুজাহিদ বলেন: তারা ইসলাম গ্রহণ করেছে, তারপর আল্লাহর সঙ্গে মিলিত হওয়া পর্যন্ত তাঁর সঙ্গে কিছু শরিক করেনি। সুদ্দী বলেন, তারা কথাটিকে পূর্ণ করেছে। ইকরিমা বলেন, লা ইলাহা ইল্লাল্লাহর সাক্ষ্যের উপর অবিচল থেকেছে। ইবন কাসীর ইবন আবী হাতিমের সূত্রে আরেকটি বর্ণনা যোগ করেন। ইবন আব্বাস (রাঃ)-কে জিজ্ঞেস করা হয়েছিল, আল্লাহর কিতাবের কোন আয়াত সবচেয়ে সহজ ছাড় দেয়? তিনি এ আয়াতটির নাম বলেন, সেই সাক্ষ্যের উপর অবিচল থাকার কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Dodging Like the Fox",
          "bn": "শেয়ালের মতো পাশ কাটানো নয়"
        },
        "p": [
          {
            "en": "At-Tabari's second heading reads the uprightness as obedience. Az-Zuhri reports that 'Umar recited the verse from the pulpit and said: they were upright, by Allah, in obeying Him, and did not slip away as the fox slips away. Al-Baghawi gives 'Umar's words as a definition: istiqamah is that you stand straight on the command and the prohibition and do not dodge like the fox. Ma'arif al-Qur'an renders it: do not seek escape routes like foxes. The fox is the picture of someone who seems to be heading this way and is gone that.",
            "bn": "তাবারীর দ্বিতীয় শিরোনামে অবিচলতা মানে আনুগত্য। যুহরী বর্ণনা করেন, উমর (রাঃ) মিম্বারে দাঁড়িয়ে আয়াতটি তিলাওয়াত করে বলেছিলেন: আল্লাহর কসম, তারা তাঁর আনুগত্যে অবিচল থেকেছে, শেয়াল যেভাবে ফাঁক গলে সরে পড়ে সেভাবে সরে পড়েনি। বাগাভী উমর (রাঃ)-এর কথাটি এনেছেন সংজ্ঞা হিসেবে: ইস্তিকামাত হল আদেশ ও নিষেধের উপর সোজা থাকা, শেয়ালের মতো এদিক-ওদিক পাশ না কাটানো। মাআরিফুল কুরআন এর অর্থ করে, শেয়ালের মতো পালানোর পথ খুঁজো না। শেয়াল এমন এক ছবি, যাকে দেখে মনে হয় এক দিকে যাচ্ছে, অথচ পরক্ষণে সে অন্য দিকে উধাও।"
          },
          {
            "en": "Others stand with 'Umar here. Qatada said upright on obedience to Allah, and Ibn Zayd on worshipping Allah and obeying Him. Ibn 'Abbas, in 'Ali ibn Abi Talha's report, said on fulfilling His obligations. Al-Baghawi and al-Qurtubi add, without chains, 'Ali's they fulfilled the obligations and 'Uthman's they made their deeds sincere for Allah. Ibn Kathir gives the same words on sincerity from Abu l-'Aliya, and opens with them as his own gloss: they made their deeds sincere for Allah and obeyed Him as He prescribed.",
            "bn": "এখানে আরও অনেকে উমর (রাঃ)-এর পাশে। কাতাদা বলেন, আল্লাহর আনুগত্যে অবিচল। ইবন যায়দ বলেন, আল্লাহর ইবাদত ও আনুগত্যে। আলী ইবন আবী তালহার বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, তাঁর ফরজগুলো আদায়ে। বাগাভী ও কুরতুবী সনদ ছাড়াই আলী (রাঃ)-এর কথা আনেন, তারা ফরজ আদায় করেছে। উসমান (রাঃ)-এর কথাও আনেন, তারা আমলকে আল্লাহর জন্য খাঁটি করেছে। ইখলাসের এই কথাটি ইবন কাসীর আবুল আলিয়া থেকে আনেন, আর নিজের ব্যাখ্যাও শুরু করেন এ দিয়েই: তারা আমলকে আল্লাহর জন্য খাঁটি করেছে, আর তিনি যেভাবে বিধান দিয়েছেন সেভাবে তাঁর আনুগত্য করেছে।"
          },
          {
            "en": "How the two headings relate is itself read differently. At-Tabari's own gloss holds both: oneness unmixed, and obedience in command and prohibition. Ma'arif al-Qur'an, drawing on Tafsir Mazhari, judges 'Umar's description the most comprehensive and says Abu Bakr's and 'Uthman's lead to the same place. Al-Qurtubi says the sayings overlap and sums them up: they held level on obedience to Allah in belief, word and deed, and kept to it. Yet the report from Abu Bakr has him reject the no-sin reading in the form his companions gave it.",
            "bn": "দুই শিরোনামের সম্পর্ক কী, তা নিয়েও ভিন্ন ভিন্ন পাঠ আছে। তাবারীর নিজের ব্যাখ্যায় দুটোই আছে: মিশালহীন তাওহীদ, আর আদেশ-নিষেধে আনুগত্য। মাআরিফুল কুরআন তাফসীরে মাযহারী থেকে নিয়ে বলে, উমর (রাঃ)-এর ব্যাখ্যাটিই সবচেয়ে ব্যাপক, আর আবু বকর (রাঃ) ও উসমান (রাঃ)-এর ব্যাখ্যাও শেষে সেখানেই পৌঁছে। কুরতুবী বলেন, কথাগুলো একটা আরেকটার ভেতরে ঢুকে যায়। তাঁর সারকথা: বিশ্বাসে, কথায় ও কাজে তারা আল্লাহর আনুগত্যে সোজা থেকেছে, আর তাতেই টিকে থেকেছে। তবু আবু বকর (রাঃ)-এর বর্ণনায় দেখা যায়, গুনাহ না করার যে অর্থ সঙ্গীরা করেছিলেন, সেই রূপে তিনি তা মেনে নেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Uprightness Asked For",
          "bn": "অবিচলতা চেয়ে নেওয়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a reading built on the word's form. Ibn Furak held that the s in istaqamu is the s of seeking, as in istasqa, to ask for water; on this view they asked Allah to keep them firm in the religion. At-Tabari, Ibn Kathir, al-Qurtubi and al-Baghawi all record al-Hasan's habit: when he recited this verse he would say, O Allah, You are our Lord, so grant us uprightness. He takes the verse's first clause as his own and asks for the second.",
            "bn": "কুরতুবী শব্দের গঠনের উপর দাঁড়ানো একটি ব্যাখ্যা উল্লেখ করেন। ইবন ফুরাকের মতে ইস্তাকামূ শব্দের ‘স’ হল চাওয়ার ‘স’, যেমন ইস্তাসকা মানে পানি চাওয়া। এ ব্যাখ্যায় অর্থ দাঁড়ায়, তারা আল্লাহর কাছে চেয়েছে যেন তিনি তাদের দ্বীনের উপর দৃঢ় রাখেন। তাবারী, ইবন কাসীর, কুরতুবী ও বাগাভী সবাই হাসানের একটি অভ্যাসের কথা লিখেছেন। এ আয়াত তিলাওয়াত করলে তিনি বলতেন: হে আল্লাহ, আপনিই আমাদের রব, তাই আমাদের ইস্তিকামাত দান করুন। আয়াতের প্রথম অংশ তিনি নিজের মুখে নেন, আর দ্বিতীয়টা চেয়ে নেন।"
          },
          {
            "en": "Al-Qurtubi gathers a few more short glosses, each placing the uprightness somewhere new. Sufyan ath-Thawri: they acted in agreement with what they said. Ar-Rabi': they turned away from everything besides Allah. Al-Fudayl ibn 'Iyad: they renounced what passes and desired what lasts. Two more come under it was said: upright in what they kept secret as in what they declared, and in deed as in word. Some point to the hand, some to the heart, some to the private hour.",
            "bn": "কুরতুবী আরও কয়েকটি ছোট ব্যাখ্যা জড়ো করেন, প্রতিটি অবিচলতাকে নতুন এক জায়গায় রাখে। সুফিয়ান সাওরী বলেন, তারা যা বলেছে সে অনুযায়ী আমল করেছে। রবী বলেন, আল্লাহ ছাড়া আর সব কিছু থেকে মুখ ফিরিয়েছে। ফুদাইল ইবন ইয়াদ বলেন, যা ফুরিয়ে যায় তা থেকে বিমুখ হয়েছে, আর যা টিকে থাকে তার প্রতি আগ্রহী হয়েছে। ‘বলা হয়’ বলে আরও দুটি কথা আসে: প্রকাশ্যে যেমন অবিচল, গোপনেও তেমনি; কথায় যেমন অবিচল, কাজেও তেমনি। কোনোটি হাতের দিকে ইশারা করে, কোনোটি অন্তরের দিকে, কোনোটি একান্ত মুহূর্তের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Say It, Then Stand Straight",
          "bn": "বলো, তারপর সোজা থাকো"
        },
        "p": [
          {
            "en": "The hadith most often brought here does not mention the verse, though its words echo it. Muslim records it in his Sahih (no. 38) from Sufyan ibn 'Abd Allah ath-Thaqafi: I said, Messenger of Allah, tell me a saying about Islam that I will not need to ask anyone about after you (in Abu Usama's narration, other than you). He said: Say, I believe in Allah, then be upright. Ibn Kathir, al-Qurtubi and Ma'arif al-Qur'an place it here because its two steps mirror the verse's two clauses.",
            "bn": "এখানে যে হাদীসটি সবচেয়ে বেশি আনা হয়, তাতে আয়াতের উল্লেখ নেই, যদিও তার শব্দে আয়াতেরই প্রতিধ্বনি। মুসলিম তাঁর সহীহ গ্রন্থে (নং ৩৮) সুফিয়ান ইবন আবদুল্লাহ সাকাফী (রাঃ) থেকে বর্ণনা করেন: আমি বললাম, হে আল্লাহর রাসূল, ইসলাম সম্পর্কে আমাকে এমন একটি কথা বলে দিন, যা নিয়ে আপনার পরে আর কাউকে জিজ্ঞেস করতে হবে না (আবু উসামার বর্ণনায়: আপনি ছাড়া আর কাউকে)। তিনি বললেন: বলো, আমি আল্লাহর উপর ঈমান আনলাম, তারপর অবিচল থাকো। ইবন কাসীর, কুরতুবী ও মাআরিফুল কুরআন হাদীসটি এখানে আনেন, কারণ তার দুই ধাপ আয়াতের দুই অংশের সঙ্গে মিলে যায়।"
          },
          {
            "en": "One detail of wording: in Muslim's text the command is fa-staqim, joined with fa, while Ibn Kathir and al-Qurtubi quote it with thumma, matching the verse. Only one narration on the verse itself was found. At-Tirmidhi records (no. 3250) from Anas ibn Malik that the Messenger of Allah ﷺ recited this verse and said: People have said it, then most of them disbelieved; so whoever dies upon it is among those who remained upright. At-Tirmidhi calls it gharib, known to him only by this route, and grades it no higher.",
            "bn": "শব্দের একটি খুঁটিনাটি লক্ষ করার মতো। মুসলিমের পাঠে আদেশটি ‘ফাসতাকিম’, ‘ফা’ দিয়ে জোড়া। অথচ ইবন কাসীর ও কুরতুবী একে উদ্ধৃত করেছেন ‘সুম্মা’ দিয়ে, আয়াতের সঙ্গে মিলিয়ে। আয়াতটির উপর সরাসরি একটিমাত্র বর্ণনাই পাওয়া গেছে। তিরমিযী (নং ৩২৫০) আনাস ইবন মালিক (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ এ আয়াত তিলাওয়াত করে বললেন: মানুষ কথাটা বলেছে, তারপর তাদের অধিকাংশই কুফরি করেছে। তাই যে এর উপর মৃত্যুবরণ করে, সে-ই অবিচলদের একজন। তিরমিযী নিজে একে গরীব বলেছেন, এই একটি সূত্র ছাড়া তাঁর জানা নেই। এর চেয়ে উঁচু কোনো মান তিনি দেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "At Death, or at the Rising",
          "bn": "মৃত্যুশয্যায়, নাকি কবর থেকে ওঠার দিন"
        },
        "p": [
          {
            "en": "Tatanazzalu 'alayhim al-mala'ikah: the angels descend upon them. When? At-Tabari's own gloss places it at death: the angels come down upon them when death comes down upon them, and he cites Mujahid and as-Suddi for it. Ibn Kathir names Mujahid, as-Suddi, Zayd ibn Aslam and his son for the same view, and the Muyassar adopts it. As-Sa'di says the form of the verb means their descent comes again and again, and places it at the deathbed, bringing good news.",
            "bn": "তাতানাযযালু আলাইহিমুল মালাইকা: তাদের উপর ফেরেশতারা নেমে আসেন। কখন? তাবারীর নিজের ব্যাখ্যায় মৃত্যুর সময়: মৃত্যু যখন তাদের উপর নেমে আসে, ফেরেশতারাও তখন নামেন। এর পক্ষে তিনি মুজাহিদ ও সুদ্দীর কথা আনেন। ইবন কাসীর একই মতের জন্য মুজাহিদ, সুদ্দী, যায়দ ইবন আসলাম ও তাঁর ছেলের নাম বলেন, আর মুয়াসসারও এ মতই নেয়। সা'দী বলেন, ক্রিয়াটির গঠন বোঝায় তাঁদের নেমে আসা বারবার ঘটে। তিনি একে রাখেন মৃত্যুশয্যায়, যখন তাঁরা সুসংবাদ নিয়ে আসেন।"
          },
          {
            "en": "A second view places it at the resurrection. Al-Qurtubi and al-Baghawi report Qatada and Muqatil: when they rise from their graves. Ibn 'Abbas is cited on both sides: at-Tabari's report from him says that is in the Hereafter, and al-Qurtubi has him call it good news from the angels in the Hereafter, while al-Baghawi and Ma'arif al-Qur'an have him say at death. Ibn Kathir adds Thabit al-Bunani, who said it had reached him that the two angels who were with the believer in the world meet him when Allah raises him from his grave. Thabit gives no chain for it.",
            "bn": "দ্বিতীয় মত একে রাখে পুনরুত্থানের সময়। কুরতুবী ও বাগাভী কাতাদা ও মুকাতিল থেকে বর্ণনা করেন: যখন তারা কবর থেকে উঠবে। ইবন আব্বাস (রাঃ)-এর নাম দুই দিকেই আসে। তাবারীর বর্ণনায় তিনি বলেন, এটা আখিরাতে, আর কুরতুবীর বর্ণনায়, এটা আখিরাতে ফেরেশতাদের দেওয়া সুসংবাদ। অন্যদিকে বাগাভী ও মাআরিফুল কুরআনে তাঁর কথা, মৃত্যুর সময়। ইবন কাসীর সাবিত আল-বুনানীর কথাও আনেন। তিনি বলেছিলেন, তাঁর কাছে খবর পৌঁছেছে যে আল্লাহ যখন মুমিনকে কবর থেকে ওঠাবেন, দুনিয়াতে যে দুই ফেরেশতা তার সঙ্গে থাকতেন তাঁরাই তাকে অভ্যর্থনা জানাবেন। সাবিত এর কোনো সনদ উল্লেখ করেননি।"
          },
          {
            "en": "A third view joins them. Al-Baghawi and al-Qurtubi report Waki' ibn al-Jarrah, with al-Qurtubi adding Ibn Zayd: the good news comes in three places, at death, in the grave and at the rising. Ibn Kathir gives the same from Zayd ibn Aslam, and judges that it gathers all the sayings, calling it very good and what actually happens. Ma'arif al-Qur'an cites Abu Hayyan's al-Bahr al-Muhit for a wider view still: the angels descend on believers all the time, even in this life, though they are heard only on those occasions.",
            "bn": "তৃতীয় মত দুটোকে জোড়া লাগায়। বাগাভী ও কুরতুবী ওয়াকী ইবনুল জাররাহ থেকে বর্ণনা করেন, কুরতুবী এর সঙ্গে ইবন যায়দের নামও যোগ করেন: সুসংবাদ আসে তিনটি জায়গায়, মৃত্যুর সময়, কবরে, আর পুনরুত্থানের সময়। ইবন কাসীর একই কথা যায়দ ইবন আসলাম থেকে আনেন। তাঁর বিচারে এ মত সব কথাকে এক করে, খুব সুন্দর মত, আর বাস্তবে এমনটাই ঘটে। মাআরিফুল কুরআন আবু হাইয়ানের আল-বাহরুল মুহীত থেকে আরও বিস্তৃত একটি মত আনে: ফেরেশতারা মুমিনদের উপর সব সময়ই নামেন, এই দুনিয়াতেও। তবে তাঁদের কথা শোনা যায় কেবল ওই মুহূর্তগুলোতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Ahead, Nothing Behind",
          "bn": "ভয় নেই সামনে, দুঃখ নেই পেছনে"
        },
        "p": [
          {
            "en": "The message opens with alla takhafu. At-Tabari and al-Qurtubi read it as bi-an la, with the word: do not fear, the preposition being dropped. At-Tabari takes the fear to be of what they are coming to after death, and the grief over what they leave behind. Mujahid, in at-Tabari's chain, spells it out: do not fear what you face of the Hereafter, nor grieve over the family and children you leave in this world, for we will take your place in all of it. As-Sa'di puts it as the future and the past: both kinds of harm are lifted.",
            "bn": "বার্তাটি শুরু হয় আল্লা তাখাফূ দিয়ে। তাবারী ও কুরতুবী একে পড়েন বি-আন লা হিসেবে, অর্থাৎ ‘ভয় করো না’ এই কথা নিয়ে। মাঝের অব্যয়টি উহ্য। তাবারীর মতে ভয়টা মৃত্যুর পরে যার মুখোমুখি হবে তার, আর দুঃখটা পেছনে যা রেখে যাচ্ছে তার জন্য। তাবারীর সূত্রে মুজাহিদ খুলে বলেন: আখিরাতে যা সামনে আসছে তার ভয় করো না, দুনিয়ায় যে পরিবার আর সন্তান রেখে যাচ্ছ তাদের জন্য দুঃখ করো না, এসবে আমরাই তোমাদের স্থলাভিষিক্ত হব। সা'দী একে বলেন ভবিষ্যৎ আর অতীত: দুই দিকের অপ্রিয় জিনিসই সরিয়ে নেওয়া হল।"
          },
          {
            "en": "Others give the two words a different object. Al-Qurtubi reports Mujahid as saying do not fear death, and 'Ata' ibn Abi Rabah: do not fear that your reward will be turned back, for it is accepted, and do not grieve over your sins, for I forgive them. Al-Baghawi has 'Ata' on the sins alone. Then the good news: receive glad tidings of the Garden you were promised. At-Tabari glosses it: rejoice that the Garden is yours in the Hereafter, promised in the world for your faith in Allah and your uprightness in obeying Him. As-Sa'di adds that it has become binding for them.",
            "bn": "কেউ কেউ শব্দ দুটির বিষয় অন্যভাবে ধরেন। কুরতুবী মুজাহিদের আরেকটি কথা আনেন: মৃত্যুকে ভয় করো না। আতা ইবন আবী রাবাহ থেকেও তিনি আনেন: তোমাদের সওয়াব ফিরিয়ে দেওয়া হবে, এ ভয় করো না, তা কবুল হয়েছে। নিজেদের গুনাহের জন্য দুঃখ করো না, আমি তা মাফ করে দেব। বাগাভী আতা থেকে শুধু গুনাহের অংশটুকু আনেন। তারপর সুসংবাদ: যে জান্নাতের ওয়াদা তোমাদের দেওয়া হয়েছিল, তার সুখবর নাও। তাবারীর ব্যাখ্যা: খুশি হও, আখিরাতে জান্নাত তোমাদের, যার ওয়াদা দুনিয়াতে দেওয়া হয়েছিল আল্লাহর উপর ঈমান আর তাঁর আনুগত্যে অবিচলতার জন্য। সা'দী যোগ করেন, তা তাদের জন্য নিশ্চিত হয়ে গেছে।"
          },
          {
            "en": "The angels' speech runs on into 41:31 and 41:32, where they call themselves the believers' allies in this life and the next and speak of a welcome from the Forgiving, the Merciful. The verse itself rests on two clauses that are quick to say together and long to live together, and the commentators keep returning to the second. Al-Hasan's prayer turns the verse into a request anyone can make: O Allah, You are our Lord, so grant us uprightness.",
            "bn": "ফেরেশতাদের কথা গড়িয়ে যায় ৪১:৩১ ও ৪১:৩২ আয়াতে। সেখানে তাঁরা নিজেদের বলেন দুনিয়া ও আখিরাতে মুমিনদের বন্ধু, আর ক্ষমাশীল, দয়াময় রবের পক্ষ থেকে আপ্যায়নের কথা শোনান। এ আয়াত দাঁড়িয়ে আছে দুটি অংশের উপর। একসঙ্গে বলতে সময় লাগে না, কিন্তু একসঙ্গে বাঁচতে লাগে সারা জীবন। তাফসীরকারেরা বারবার ফিরে আসেন দ্বিতীয় অংশেই। হাসানের দোয়া আয়াতটিকে এমন এক প্রার্থনায় বদলে দেয়, যা যে কেউ করতে পারে: হে আল্লাহ, আপনিই আমাদের রব, তাই আমাদের ইস্তিকামাত দান করুন।"
          }
        ]
      }
    ]
  },
  "41:31": {
    "sections": [
      {
        "h": {
          "en": "The Angels Keep Speaking",
          "bn": "ফেরেশতাদের কথা চলতেই থাকে"
        },
        "p": [
          {
            "en": "Nahnu awliya'ukum fi l-hayati d-dunya wa fi l-akhirah: we are your allies in the life of this world and in the Hereafter. The verse before ended on the angels' message to those who said our Lord is Allah and then held to it: do not fear, do not grieve, and receive good news of the Garden. The speech does not stop there. As-Sa'di opens his comment on this verse with the link: and they say to them also, steadying them and giving them good news. The same voice goes on.",
            "bn": "নাহনু আওলিয়াউকুম ফিল হায়াতিদ দুনইয়া ওয়া ফিল আখিরাহ: দুনিয়ার জীবনে আর আখিরাতে আমরাই তোমাদের বন্ধু। আগের আয়াত শেষ হয়েছিল ফেরেশতাদের বার্তায়। যারা বলেছে আমাদের রব আল্লাহ, তারপর তাতে অটল থেকেছে, তাদের তাঁরা বলেছিলেন: তোমরা ভয় কোরো না, দুঃখ কোরো না, আর জান্নাতের সুসংবাদ নাও। কথা সেখানে থামেনি। সা'দী এ আয়াতের ব্যাখ্যা শুরু করেন এই যোগসূত্র দিয়েই: তাঁরা তাদের আরও বলেন, তাদের দৃঢ় রাখতে আর সুসংবাদ দিতে। একই কণ্ঠ কথা বলে চলেছে।"
          },
          {
            "en": "At-Tabari frames the verse as Allah reporting what His angels say when they descend on these believers, those who were upright in obeying Him, at their death. Ibn Kathir places the words at the deathbed as well. In Arabic the verse runs to sixteen words and falls into two halves. The first is a declaration of alliance across two lives. The second is a pair of matching clauses, each opening wa lakum fiha, and for you therein. Nor does the sentence end here: 41:32 adds four words naming what all this is and who gives it.",
            "bn": "তাবারী আয়াতটিকে দেখেন এভাবে: আল্লাহ জানাচ্ছেন তাঁর ফেরেশতাদের কথা, যাঁরা মৃত্যুর সময় এই মুমিনদের কাছে নেমে আসেন, যারা তাঁর আনুগত্যে অবিচল ছিল। ইবন কাসীরও কথাগুলোকে মৃত্যুশয্যার সঙ্গে যুক্ত করেন। আরবিতে আয়াতটি ষোলো শব্দের, আর তা দুই ভাগে বিভক্ত। প্রথম ভাগে দুই জীবনজুড়ে বন্ধুত্বের ঘোষণা। দ্বিতীয় ভাগে একই ধাঁচের দুটি বাক্য, দুটিরই শুরু ওয়া লাকুম ফীহা দিয়ে, অর্থাৎ আর সেখানে তোমাদের জন্য। বাক্যটি এখানে শেষও হয় না। ৪১:৩২ আয়াত আরও চারটি শব্দ যোগ করে, যা বলে দেয় এসব আসলে কী, আর কে দিচ্ছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Voice, or His?",
          "bn": "ফেরেশতার কণ্ঠ, নাকি আল্লাহর?"
        },
        "p": [
          {
            "en": "Most of the commentators fetched for this verse hear the angels speaking. At-Tabari, Ibn Kathir, al-Baghawi, as-Sa'di and the Muyassar all put the words in their mouths, and al-Qurtubi begins the same way: the angels who descend on them with good news say to them, we are your allies. Ibn Kathir and the Muyassar add a phrase that governs everything the angels claim to do. They set the believers right and guard them, both say, bi-amri Llah, by the command of Allah.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার বেশিরভাগই এখানে ফেরেশতাদের কণ্ঠ শোনে। তাবারী, ইবন কাসীর, বাগাভী, সা'দী আর মুয়াসসার সবাই কথাগুলো ফেরেশতাদের মুখে রাখেন। কুরতুবীও শুরু করেন একইভাবে: সুসংবাদ নিয়ে যে ফেরেশতারা নেমে আসেন, তাঁরা তাদের বলেন, আমরা তোমাদের বন্ধু। ইবন কাসীর আর মুয়াসসার এর সঙ্গে একটি কথা জুড়ে দেন, যা ফেরেশতাদের সব কাজের উপর খাটে। দুজনেই বলেন, তাঁরা মুমিনদের সঠিক পথে রাখেন আর রক্ষা করেন বি-আমরিল্লাহ, অর্থাৎ আল্লাহর হুকুমে।"
          },
          {
            "en": "Al-Qurtubi then opens a second possibility in a single sentence. It may be, he says, that these are the words of Allah Himself, and he gives the ground for it: Allah is the wali and the mawla of the believers, their ally and their protector. On that reading the verse turns from the angels' message to a direct address. He does not choose between the two, and none of the other commentators fetched takes up his alternative. The difference is kept here as he left it, the majority reading and his possibility side by side.",
            "bn": "তারপর কুরতুবী এক বাক্যে দ্বিতীয় একটি সম্ভাবনার কথা বলেন। হতে পারে, কথাগুলো স্বয়ং আল্লাহর। এর ভিত্তিও তিনি বলে দেন: আল্লাহই মুমিনদের ওলি ও মাওলা, তাদের বন্ধু আর অভিভাবক। এই পাঠে আয়াতটি ফেরেশতাদের বার্তা থেকে সরাসরি সম্বোধনে চলে যায়। দুটির কোনোটিকে তিনি বেছে নেন না। আর যেসব তাফসীর দেখা হয়েছে, তার আর কোনোটি তাঁর এ বিকল্প নিয়ে কথা বলে না। মতপার্থক্যটি তাই এখানে সেভাবেই রইল, যেভাবে তিনি রেখে গেছেন: বেশিরভাগের পাঠ আর তাঁর সম্ভাবনা পাশাপাশি।"
          }
        ]
      },
      {
        "h": {
          "en": "Recorders, Companions, Helpers",
          "bn": "লেখক, সঙ্গী, সহায়"
        },
        "p": [
          {
            "en": "If the angels speak, which angels, and what does awliya' mean on their lips? The Arabic sentence has no verb, and so no tense of its own. At-Tabari glosses the worldly half in the past: kunna natawallakum, we used to take you into our care there. He then adds that they are said to be the hafaza, the guardians who used to write down the believers' deeds, and gives the report from as-Suddi: we are the guardians who were with you in the world, and we are your allies in the Hereafter.",
            "bn": "ফেরেশতারাই যদি বলেন, তবে কোন ফেরেশতা? আর তাঁদের মুখে আওলিয়া শব্দের মানে কী? আরবি বাক্যটিতে কোনো ক্রিয়া নেই, তাই এর নিজস্ব কোনো কালও নেই। তাবারী দুনিয়ার অংশটুকু ব্যাখ্যা করেন অতীত কালে: কুন্না নাতাওয়াল্লাকুম, সেখানে আমরা তোমাদের দেখাশোনা করতাম। তারপর তিনি জানান, বলা হয় এঁরা হাফাযা, সেই রক্ষী ফেরেশতা যাঁরা মুমিনদের আমল লিখে রাখতেন। সঙ্গে আনেন সুদ্দীর বর্ণনা: আমরা সেই রক্ষী, যারা দুনিয়ায় তোমাদের সঙ্গে ছিলাম, আর আখিরাতেও আমরা তোমাদের বন্ধু।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both carry as-Suddi's words. Al-Qurtubi also gives Mujahid a different picture: we are your qurana', your companions, who were with you in the world, and when the Day of Resurrection comes they say, we will not leave you until we bring you into the Garden. Al-Baghawi has a close line without naming Mujahid: they say, we will not part from you until you enter the Garden. Ibn Kathir's own gloss uses Mujahid's word: awliya'ukum, he says, means qurana'ukum, your companions.",
            "bn": "কুরতুবী আর বাগাভী দুজনেই সুদ্দীর কথাটি এনেছেন। কুরতুবী মুজাহিদের নামে ভিন্ন একটি ছবিও দেন: আমরা তোমাদের কুরানা, সেই সঙ্গী যারা দুনিয়ায় তোমাদের সাথে ছিলাম। কিয়ামতের দিন এলে তাঁরা বলবেন, তোমাদের জান্নাতে না পৌঁছানো পর্যন্ত আমরা তোমাদের ছাড়ব না। বাগাভীর কাছেও কাছাকাছি একটি বাক্য আছে, তবে মুজাহিদের নাম ছাড়া: তাঁরা বলেন, জান্নাতে প্রবেশ না করা পর্যন্ত আমরা তোমাদের থেকে আলাদা হব না। ইবন কাসীরের নিজের ব্যাখ্যায় মুজাহিদের শব্দটিই আছে: আওলিয়াউকুম মানে কুরানাউকুম, তোমাদের সঙ্গী।"
          },
          {
            "en": "The word itself is given different shades. Al-Baghawi glosses awliya' as ansarukum wa ahibba'ukum, your helpers and your beloved. The Muyassar keeps only helpers. At-Tabari's verb speaks of guardianship and care. On who these angels are, the sources leave two answers standing side by side: as-Suddi's guardians who recorded the deeds, and Mujahid's companions who were with the believers in the world and will not leave them at the Rising. None of the commentators fetched decides between the two, and this article does not either.",
            "bn": "শব্দটির অর্থেও ভিন্ন ভিন্ন ছায়া। বাগাভী আওলিয়ার ব্যাখ্যা দেন আনসারুকুম ওয়া আহিব্বাউকুম দিয়ে: তোমাদের সাহায্যকারী, তোমাদের প্রিয়জন। মুয়াসসার শুধু সাহায্যকারী কথাটি রাখে। তাবারীর ক্রিয়াটি কাউকে নিজের তত্ত্বাবধানে নেওয়ার কথা বলে। এঁরা কারা, সে প্রশ্নে সূত্রগুলো দুটি উত্তর পাশাপাশি রেখে দেয়। সুদ্দীর মতে আমল লেখার রক্ষী ফেরেশতা। মুজাহিদের মতে সেই সঙ্গী, যাঁরা দুনিয়ায় মুমিনদের সাথে ছিলেন আর পুনরুত্থানের দিন তাদের ছেড়ে যাবেন না। দেখা তাফসীরগুলোর কোনোটি এ দুইয়ের মধ্যে ফয়সালা করে না, এ লেখাও করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Making the Good Look Good",
          "bn": "ভালোকে সুন্দর করে দেখানো"
        },
        "p": [
          {
            "en": "What does this alliance do in the present life? Ibn Kathir answers with three verbs: nusaddidukum, nuwaffiqukum, nahfazukum, we keep you on the right course, we grant you success, and we guard you, by Allah's command. The Muyassar gives two of the three, keeping on course and guarding, again by Allah's command. As-Sa'di draws the fullest picture. The angels urge the believers toward good and make it attractive to them, deter them from evil and make it ugly in their hearts, pray to Allah for them, and steady them in calamities and fears.",
            "bn": "দুনিয়ার জীবনে এ বন্ধুত্ব কী করে? ইবন কাসীর উত্তর দেন তিনটি ক্রিয়ায়: নুসাদ্দিদুকুম, নুওয়াফফিকুকুম, নাহফাযুকুম। আমরা তোমাদের সঠিক পথে রাখি, তাওফীক দিই, আর রক্ষা করি, আল্লাহর হুকুমে। মুয়াসসার এর দুটি রাখে, সঠিক পথে রাখা আর রক্ষা করা, তাও আল্লাহর হুকুমে। সবচেয়ে পূর্ণ ছবি আঁকেন সা'দী। ফেরেশতারা মুমিনদের ভালো কাজে উৎসাহ দেন আর তা তাদের চোখে সুন্দর করে তোলেন। মন্দ থেকে ভয় দেখিয়ে দূরে রাখেন, অন্তরে তাকে কুৎসিত করে দেন। তাদের জন্য আল্লাহর কাছে দোয়া করেন। বিপদে আর ভয়ের মুহূর্তে তাদের স্থির রাখেন।"
          },
          {
            "en": "That list matters for a reason inside this surah. Ibn Kathir's word for the angels here, qurana', companions, is the word 41:25 uses for another kind: the companions assigned to the deniers, who made attractive to them what was before them and behind them. As-Sa'di's verb for what the angels do with good, yuzayyinunahu, they make it attractive, is the verb 41:25 uses of those companions, fa-zayyanu. Two kinds of company, both at work on what a person finds beautiful, pulling in opposite directions.",
            "bn": "এই তালিকার গুরুত্ব এই সূরার ভেতরেই। ইবন কাসীর এখানে ফেরেশতাদের যে শব্দে ডাকেন, কুরানা বা সঙ্গী, সেই শব্দই ৪১:২৫ আয়াতে এসেছে অন্য ধরনের সঙ্গীদের বেলায়। তারা অস্বীকারকারীদের জন্য নির্ধারিত সঙ্গী, যারা তাদের সামনের আর পেছনের সবকিছু চাকচিক্যময় করে দেখাত। ভালো কাজের বেলায় ফেরেশতারা যা করেন, তার জন্য সা'দী যে ক্রিয়া ব্যবহার করেন, ইউযাইয়িনূনাহু, অর্থাৎ তা সুন্দর করে দেখান, সেটিও ৪১:২৫ আয়াতের ক্রিয়া: ফাযাইয়ানূ। দুই রকম সঙ্গ। দুটিই কাজ করে মানুষের চোখে কী সুন্দর লাগবে তা নিয়ে, কিন্তু টানে বিপরীত দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Grave, Trumpet and Bridge",
          "bn": "কবর, শিঙা আর পুলসিরাত"
        },
        "p": [
          {
            "en": "Wa fi l-akhirah: and in the Hereafter. At-Tabari reads it plainly: in the Hereafter too we are your allies, as we were your allies in the world. Ibn Kathir lays it out as a journey with stations. We will be with you in the Hereafter, the angels say in his gloss, easing your loneliness in the graves and when the Trumpet is blown, making you safe on the day the dead are raised, taking you across the Sirat, and bringing you to the Gardens of bliss.",
            "bn": "ওয়া ফিল আখিরাহ: আর আখিরাতে। তাবারী এ অংশ সরলভাবে পড়েন: দুনিয়ায় যেমন তোমাদের বন্ধু ছিলাম, আখিরাতেও আমরা তোমাদের বন্ধু। ইবন কাসীর একে সাজান কয়েকটি মঞ্জিলের সফর হিসেবে। তাঁর ব্যাখ্যায় ফেরেশতারা বলেন, আখিরাতেও আমরা তোমাদের সাথে থাকব। কবরে তোমাদের একাকীত্ব দূর করব, শিঙায় ফুঁ দেওয়ার সময়ও। মৃতদের যেদিন ওঠানো হবে, সেদিন তোমাদের নিরাপদ রাখব, পুলসিরাত পার করিয়ে দেব, আর পৌঁছে দেব নিয়ামতে ভরা জান্নাতে।"
          },
          {
            "en": "As-Sa'di's stations overlap with these. The angels steady the believers, he says, above all at death and its hardship, in the grave and its darkness, at the Resurrection and its terrors, and on the Sirat. Then he carries the alliance through the gate. In the Garden they congratulate the believers on their Lord's honour and come in on them from every door, and he quotes their greeting from 13:24: peace be upon you for what you patiently endured. Patience, named in that greeting, returns a few verses on, in 41:35.",
            "bn": "সা'দীর মঞ্জিলগুলোও প্রায় একই। তিনি বলেন, ফেরেশতারা মুমিনদের স্থির রাখেন, বিশেষ করে মৃত্যু আর তার কষ্টের সময়, কবর আর তার অন্ধকারে, কিয়ামত আর তার বিভীষিকায়, আর পুলসিরাতের উপর। তারপর তিনি এ বন্ধুত্বকে নিয়ে যান জান্নাতের দরজা পেরিয়ে। সেখানে ফেরেশতারা তাদের রবের দেওয়া সম্মানের জন্য তাদের অভিনন্দন জানান, প্রতিটি দরজা দিয়ে তাদের কাছে আসেন। তাঁদের সালাম সা'দী উদ্ধৃত করেন ১৩:২৪ আয়াত থেকে: তোমরা ধৈর্য ধরেছিলে, তাই তোমাদের উপর শান্তি। সালামে যে ধৈর্যের কথা, তা কয়েক আয়াত পরে ৪১:৩৫ আয়াতে আবার আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whatever the Soul Desires",
          "bn": "মন যা কিছু চায়"
        },
        "p": [
          {
            "en": "Wa lakum fiha ma tashtahi anfusukum: and for you therein is whatever your souls desire. Where is fiha, therein? At-Tabari reads it as in the Hereafter, with Allah, 'inda Llah. Ibn Kathir, al-Baghawi, as-Sa'di and the Muyassar all say in the Garden. The difference is small but real. At-Tabari ties the pronoun to the word the verse has just used, the Hereafter, and adds that it is with Allah. The others name the place outright: the Garden.",
            "bn": "ওয়া লাকুম ফীহা মা তাশতাহী আনফুসুকুম: আর সেখানে তোমাদের জন্য আছে যা তোমাদের মন চায়। ফীহা, সেখানে, বলতে কোথায়? তাবারীর মতে আখিরাতে, আল্লাহর কাছে, ইনদাল্লাহ। ইবন কাসীর, বাগাভী, সা'দী আর মুয়াসসার সবাই বলেন জান্নাতে। পার্থক্য ছোট, তবে আছে। তাবারী সর্বনামটিকে বেঁধে রাখেন আয়াতে ঠিক আগে আসা শব্দের সঙ্গে, অর্থাৎ আখিরাত, আর যোগ করেন যে তা আল্লাহর কাছে। বাকিরা জায়গাটির নাম সরাসরি বলে দেন: জান্নাত।"
          },
          {
            "en": "What is desired is glossed by its kind. At-Tabari: of pleasures and desires. Al-Qurtubi: of delights. Al-Baghawi: of honours and pleasures. Ibn Kathir widens it to all that you choose of what souls desire and what gladdens the eyes, and the Muyassar keeps that same pairing. As-Sa'di adds a note on time: qad u'idda wa huyyi'a, it has already been prepared and made ready. On his wording, what the soul reaches for in the Garden is not made at the moment of wanting; it is already there.",
            "bn": "মন কী চায়, তা তাঁরা ব্যাখ্যা করেন জিনিসের ধরন দিয়ে। তাবারী: স্বাদ আর কামনার জিনিস। কুরতুবী: আনন্দের উপকরণ। বাগাভী: সম্মান আর আনন্দ। ইবন কাসীর পরিধি বাড়িয়ে বলেন, তোমরা যা কিছু বেছে নাও, যা মন চায় আর যাতে চোখ জুড়ায়। মুয়াসসারও এই জোড়াটি ধরে রাখে। সা'দী সময়ের একটি কথা যোগ করেন: কাদ উইদ্দা ওয়া হুইয়িআ, তা আগে থেকেই প্রস্তুত, সাজিয়ে রাখা। তাঁর কথা অনুযায়ী জান্নাতে মন যা চায়, তা চাওয়ার মুহূর্তে তৈরি হয় না। আগে থেকেই সেখানে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wished For, or Called For",
          "bn": "মনের কামনা, মুখের চাওয়া"
        },
        "p": [
          {
            "en": "Wa lakum fiha ma tadda'un: and for you therein is whatever you call for. The second clause keeps the frame of the first and changes the verb, and the commentators read the change differently. For al-Baghawi tadda'un is tatamannawn, you wish. Al-Qurtubi gives two verbs: you ask, and you wish. Ibn Kathir and the Muyassar turn it into a picture: whatever you ask for, you find, present before you, and Ibn Kathir adds, just as you chose. At-Tabari simply restates it: and for you in the Hereafter is whatever you call for.",
            "bn": "ওয়া লাকুম ফীহা মা তাদ্দাঊন: আর সেখানে তোমাদের জন্য আছে যা তোমরা চাইবে। দ্বিতীয় বাক্যটি প্রথমটির কাঠামো রেখে শুধু ক্রিয়াটি বদলায়। এই বদলকে তাফসীরকারেরা পড়েন ভিন্ন ভিন্নভাবে। বাগাভীর কাছে তাদ্দাঊন মানে তাতামান্নাওন, তোমরা কামনা করো। কুরতুবী দুটি ক্রিয়া দেন: তোমরা চাও, আর আকাঙ্ক্ষা করো। ইবন কাসীর ও মুয়াসসার একে ছবিতে রূপ দেন: যা-ই চাইবে, তা পাবে, তোমাদের সামনে হাজির। ইবন কাসীর যোগ করেন, ঠিক যেমনটি তোমরা বেছে নিয়েছ। তাবারী কেবল কথাটি আবার বলেন: আখিরাতে তোমাদের জন্য আছে যা তোমরা চাইবে।"
          },
          {
            "en": "As-Sa'di's gloss on this clause is his fullest: whatever you ask, of every kind of pleasure and desired thing your will attaches to, of what no eye has seen, no ear has heard, and has not occurred to a human heart. Those closing words are his own wording here, with no source named. Ma'arif al-Qur'an, drawing on Tafsir Mazhari, reads the pair together: all your desires would be fulfilled, whether you request or not. The verse names a desire and a call; where one ends and the other begins, the commentators place differently, and none is settled here.",
            "bn": "এ বাক্যে সা'দীর ব্যাখ্যা সবচেয়ে বিস্তৃত। তোমাদের ইচ্ছা যেসব স্বাদ আর কাম্য জিনিসের দিকে যায়, তার সব রকমই তোমরা চাইবে, এমন জিনিস যা কোনো চোখ দেখেনি, কোনো কান শোনেনি, কোনো মানুষের মনে কখনো উদয় হয়নি। শেষের কথাগুলো এখানে তাঁর নিজের ভাষায়, কোনো সূত্রের নাম তিনি দেন না। মাআরিফুল কুরআন তাফসীরে মাযহারী থেকে দুটি বাক্য একসঙ্গে পড়ে: তোমরা চাও বা না চাও, তোমাদের সব আকাঙ্ক্ষা পূরণ হবে। আয়াত একটি কামনা আর একটি চাওয়ার কথা বলে। একটি কোথায় শেষ, অন্যটি কোথায় শুরু, তাফসীরকারেরা তা ভিন্ন ভিন্ন জায়গায় টানেন। এখানে কোনোটিকে চূড়ান্ত বলা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Host's First Offering",
          "bn": "মেজবানের প্রথম আপ্যায়ন"
        },
        "p": [
          {
            "en": "The sentence closes in 41:32 with nuzulan min ghafurin rahim, a welcome from One Forgiving, Merciful. The Muyassar folds it into its paraphrase: whatever you ask for you find before you, as hospitality and favour from One who forgives your sins and is merciful to you. Ibn Kathir's abridged English calls it a welcoming gift. Ma'arif al-Qur'an explains nuzul as what a host prepares for a guest soon after he arrives, and draws more from it: many delights there will be things whose desire never entered the heart, as a great host sets before his guest what the guest never imagined.",
            "bn": "বাক্যটি শেষ হয় ৪১:৩২ আয়াতে: নুযুলান মিন গাফূরির রাহীম, পরম ক্ষমাশীল, পরম দয়ালুর পক্ষ থেকে আপ্যায়ন। মুয়াসসার একে নিজের ব্যাখ্যার ভেতরেই জুড়ে দেয়: যা চাইবে, সামনে পাবে, মেহমানদারি আর অনুগ্রহ হিসেবে, এমন একজনের পক্ষ থেকে যিনি তোমাদের গুনাহ মাফ করেন আর তোমাদের প্রতি দয়ালু। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ একে বলে স্বাগত উপহার। মাআরিফুল কুরআনের ব্যাখ্যায় নুযুল হলো মেহমান পৌঁছানোর পরপরই মেজবান তার জন্য যা প্রস্তুত রাখেন। এ থেকে সে আরও একটি কথা টানে: সেখানকার অনেক নিয়ামত এমন হবে, যার চাওয়াও কখনো মনে জাগেনি। কোনো মহান মেজবানের মেহমানের সামনে যেমন এমন সব জিনিস আসে, যা সে কল্পনাও করেনি।"
          },
          {
            "en": "No tafsir fetched for this verse attaches a sound hadith to it. Ma'arif al-Qur'an, through Tafsir Mazhari, relays two reports raised to the Prophet ﷺ. The first, on the food of Paradise answering a wish, it credits to al-Bazzar and al-Bayhaqi from Ibn Mas'ud, with no grading, and it could not be confirmed here. The second, on a believer who wishes for a child in Paradise, it credits to at-Tirmidhi and al-Bayhaqi. At-Tirmidhi does record a report on that topic from Abu Sa'id al-Khudri (no. 2563) and grades it hasan gharib, noting that scholars differed on the question. Nothing here is built on either.",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। মাআরিফুল কুরআন তাফসীরে মাযহারীর সূত্রে নবী ﷺ-এর নামে দুটি বর্ণনা উল্লেখ করে। প্রথমটি জান্নাতের খাবার মনের ইচ্ছায় হাজির হওয়া প্রসঙ্গে। এটি সে বাযযার ও বায়হাকীর বরাতে ইবন মাসউদ (রাঃ) থেকে আনে, কোনো মান উল্লেখ করে না, আর এখানে তা যাচাই করা যায়নি। দ্বিতীয়টি জান্নাতে মুমিনের সন্তান কামনা প্রসঙ্গে, যা সে তিরমিযী ও বায়হাকীর বরাতে দেয়। তিরমিযী সত্যিই এ বিষয়ে আবু সাঈদ খুদরী (রাঃ) থেকে একটি বর্ণনা এনেছেন (নং ২৫৬৩), আর একে হাসান গারীব বলেছেন। সঙ্গে তিনি জানান, এ প্রশ্নে আলেমদের মধ্যে মতভেদ আছে। এ দুটির কোনোটির উপর এখানে কিছু দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Promised to the Upright",
          "bn": "প্রতিশ্রুতি অবিচলদের জন্য"
        },
        "p": [
          {
            "en": "The alliance and the promise are addressed to a described group: those who said our Lord is Allah and then held to it, in 41:30. The verse states what is promised to whoever fits that description. It certifies no living person as one of them and places no one outside them; that verdict belongs to Allah alone. What a reader can take from it is the description itself, and a question about his own life measured against it. Two verses on, 41:33 turns to those who call others to Allah.",
            "bn": "এই বন্ধুত্ব আর এই প্রতিশ্রুতি একটি বর্ণিত দলের জন্য: যারা বলেছে আমাদের রব আল্লাহ, তারপর তাতে অটল থেকেছে (৪১:৩০)। এ বর্ণনার সঙ্গে যে মেলে, তার জন্য কী প্রতিশ্রুত, আয়াত সেটুকুই জানায়। আজকের কোনো জীবিত মানুষকে সে তাদের একজন বলে সনদ দেয় না, কাউকে তাদের বাইরেও ফেলে দেয় না। সে ফয়সালা কেবল আল্লাহর। পাঠক এখান থেকে নিতে পারেন বর্ণনাটুকু, আর সেই মাপে নিজের জীবন নিয়ে একটি প্রশ্ন। দুই আয়াত পরে ৪১:৩৩ কথা বলে তাদের নিয়ে, যারা অন্যদের আল্লাহর দিকে ডাকে।"
          },
          {
            "en": "Read with its neighbours, the verse sets two kinds of company side by side. In this surah some are given companions who dress up wrong, and others hear from angels at the end that they were never left alone: guardians, companions, helpers, beloved, as the commentators variously put it, who made good look good and steadied them in fear. The promise that follows speaks to desire as well as to fear. A reader may ask which company is shaping what he wants now, and whether those wants lean toward what is promised there.",
            "bn": "আশপাশের আয়াতসহ পড়লে দুই রকম সঙ্গ পাশাপাশি চোখে পড়ে। এই সূরায় কারও জন্য এমন সঙ্গী নির্ধারিত হয়, যারা অন্যায়কে সাজিয়ে দেখায়। আর অন্যরা শেষ মুহূর্তে ফেরেশতাদের মুখে শোনে, তাদের কখনো একা ছেড়ে দেওয়া হয়নি। তাফসীরকারদের নানা ভাষায় এঁরা রক্ষী, সঙ্গী, সাহায্যকারী, প্রিয়জন, যাঁরা ভালোকে সুন্দর করে দেখিয়েছেন আর ভয়ের সময় স্থির রেখেছেন। এরপর যে প্রতিশ্রুতি আসে, তা ভয়ের পাশাপাশি চাওয়ার কথাও বলে। পাঠক নিজেকে জিজ্ঞেস করতে পারেন: আজ কোন সঙ্গ আমার চাওয়াগুলো গড়ে দিচ্ছে? আর সেই চাওয়াগুলো কি ওখানকার প্রতিশ্রুতির দিকে ঝুঁকে আছে?"
          }
        ]
      }
    ]
  },
  "41:32": {
    "sections": [
      {
        "h": {
          "en": "Four Words to End On",
          "bn": "শেষ কথাটি চার শব্দের"
        },
        "p": [
          {
            "en": "Nuzulan min ghafurin rahim: a welcome from One Forgiving, Merciful. The verse is four Arabic words long and has no verb of its own. It leans on the sentence before it, where those who said our Lord is Allah and held to it are told that whatever their souls desire, and whatever they call for, is theirs. The reflection on 41:30 tells of the angels' descent, and the one on 41:31 of the alliance and the two promises. This verse says what all of that is, and from whom it comes.",
            "bn": "নুযুলাম মিন গাফূরির রাহীম: পরম ক্ষমাশীল, পরম দয়ালুর পক্ষ থেকে আপ্যায়ন। আয়াতটিতে আরবি শব্দ মাত্র চারটি, নিজের একটি ক্রিয়াও নেই। আগের বাক্যের গায়ে ভর দিয়ে এটি দাঁড়িয়ে আছে। সেখানে যারা বলেছে আমাদের রব আল্লাহ আর তাতে অটল থেকেছে, তাদের বলা হচ্ছে, মন যা চায় আর তোমরা যা চেয়ে নাও, সবই তোমাদের। ফেরেশতাদের নেমে আসার কথা আছে ৪১:৩০ আয়াতের আলোচনায়, আর তাঁদের বন্ধুত্ব ও দুই প্রতিশ্রুতির কথা ৪১:৩১ আয়াতের আলোচনায়। এত কিছু আসলে কী, আর কার কাছ থেকে আসছে, সেটা জানায় এই আয়াত।"
          },
          {
            "en": "Whose voice is this? The Muyassar, which explains 41:31 and 41:32 together, keeps it all in the angels' mouths, down to the closing names. Ibn Kathir and as-Sa'di gloss the verse in the second person, your sins, your good deeds, without stopping to name the speaker again. The reflection on 41:31 records al-Qurtubi's other possibility, that the words there are Allah's own. Either way the four words point past whoever is speaking, to the One who gives the welcome.",
            "bn": "কথাটা কার মুখের? মুয়াসসার ৪১:৩১ ও ৪১:৩২ আয়াতের ব্যাখ্যা একসঙ্গে দেয়, আর শেষের দুই নাম পর্যন্ত পুরোটাই ফেরেশতাদের কথা হিসেবে রাখে। ইবন কাসীর ও সা'দী ব্যাখ্যা করেন সরাসরি সম্বোধনে, তোমাদের গুনাহ, তোমাদের ভালো কাজ। বক্তা কে, তা তাঁরা এখানে নতুন করে বলেন না। কুরতুবী আরেকটি সম্ভাবনার কথা বলেছিলেন, সেখানকার কথাগুলো স্বয়ং আল্লাহর হতে পারে। সেটি আছে ৪১:৩১ আয়াতের আলোচনায়। বক্তা যিনিই হোন, এই চারটি শব্দ একই দিকে আঙুল তোলে: তাঁর দিকে, যিনি আপ্যায়ন করছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Provision, Hospitality, Gift",
          "bn": "রিযিক, আপ্যায়ন, উপহার"
        },
        "p": [
          {
            "en": "The commentaries stay close together on nuzul, though each weights it a little differently. Al-Baghawi gives one word, rizqan, provision. Al-Qurtubi gives two, rizqan wa diyafatan, provision and hospitality, and sends the reader back to Al 'Imran, where he had treated the word already; the reflection on 3:198 sets out what he says there. Ibn Kathir has three: hospitality, gift and favour. As-Sa'di puts the noun to work in a sentence: this abundant reward and lasting bliss is a nuzul and a hospitality.",
            "bn": "নুযুল শব্দের ব্যাখ্যায় তাফসীরগুলো কাছাকাছিই থাকে, তবে জোরটা একেকজন একেক জায়গায় দেন। বাগাভী একটি শব্দই বলেন: রিযকান, রিযিক। কুরতুবী বলেন দুই শব্দে: রিযকান ওয়া দিয়াফাতান, রিযিক ও আপ্যায়ন। তারপর তিনি পাঠককে ফিরিয়ে নেন সূরা আলে ইমরানে, যেখানে শব্দটির আলোচনা তিনি আগেই করেছেন। সে আলোচনা আছে ৩:১৯৮ আয়াতের লেখায়। ইবন কাসীরের ব্যাখ্যায় তিনটি শব্দ: আপ্যায়ন, দান ও অনুগ্রহ। সা'দী শব্দটিকে বাক্যে বসিয়ে দেন: এই বিপুল সওয়াব আর স্থায়ী নিয়ামত হলো নুযুল ও আপ্যায়ন।"
          },
          {
            "en": "Provision is what keeps a person alive. Hospitality is what a person is given because someone is glad to have him. Al-Qurtubi's pair holds both, and as-Sa'di's sentence adds a third thing, reward. A reward can be paid without warmth, and a guest can be fed without having earned it. Here, on as-Sa'di's wording, one and the same gift is called a reward and a hospitality. What a host sets out at the first arrival, as Ma'arif al-Qur'an explains the word, is told in the reflection on 41:31.",
            "bn": "রিযিক মানুষকে বাঁচিয়ে রাখে। আর আপ্যায়ন মানুষ পায়, কারণ তার আসায় কেউ খুশি হয়েছে। কুরতুবীর জোড়া শব্দে দুটোই আছে, আর সা'দীর বাক্যে যোগ হয় আরেকটি কথা: সওয়াব, অর্থাৎ প্রতিদান। প্রতিদান কোনো উষ্ণতা ছাড়াও মিটিয়ে দেওয়া যায়। আবার মেহমান কিছু অর্জন না করেও খাবার পায়। সা'দীর কথায় এখানে একই দানের নাম প্রতিদানও, আপ্যায়নও। মেহমান এসে পৌঁছালে মেজবান প্রথমে কী সামনে আনেন, মাআরিফুল কুরআনের সেই ব্যাখ্যা আছে ৪১:৩১ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verb At-Tabari Hears",
          "bn": "তাবারী যে ক্রিয়াটি শোনেন"
        },
        "p": [
          {
            "en": "Why does the word end as it does, nuzulan, in the accusative, with no verb in sight? At-Tabari answers that it is a masdar, a verbal noun, drawn from the meaning of the sentence before. To say that you have there what your souls desire and what you call for, he explains, amounts to saying: your Lord has lodged you, anzalakum rabbukum, with the bliss they desire, nuzulan. The verb is not on the page. He finds it inside the promise.",
            "bn": "শব্দটির শেষে যবর কেন, নুযুলান কেন, যখন সামনে কোনো ক্রিয়াই নেই? তাবারীর উত্তর, এটি মাসদার, অর্থাৎ ক্রিয়া থেকে আসা বিশেষ্য। আর এটি এসেছে আগের বাক্যের অর্থ থেকে। তিনি বুঝিয়ে বলেন, মন যা চায় আর তোমরা যা চেয়ে নাও সেখানে তা তোমাদের, এ কথার মানেই হলো: তোমাদের রব তোমাদের থাকার জায়গা দিয়েছেন, আনযালাকুম রব্বুকুম, তাদের পছন্দের নিয়ামত দিয়ে, নুযুলান। ক্রিয়াটি আয়াতে লেখা নেই। প্রতিশ্রুতির ভেতরেই তিনি সেটি খুঁজে পান।"
          },
          {
            "en": "That small point of grammar changes the picture. In 41:31 the sentences speak of what the believers have: for you is this, and for you is that. At-Tabari's paraphrase of 41:32 puts the Giver first: a'takum dhalika rabbukum, your Lord has given you that, as a nuzul for you. The possessions turn out to be the near side of an act, and the act belongs to Allah. Al-Qurtubi lists the same parsing before any other, with the verb in the first person plural: anzalnahu nuzulan, We sent it down as a nuzul.",
            "bn": "ব্যাকরণের এই ছোট কথাটায় ছবিটা বদলে যায়। ৪১:৩১ আয়াতের বাক্যগুলো বলে মুমিনদের কী আছে: তোমাদের জন্য এটা, তোমাদের জন্য ওটা। ৪১:৩২ আয়াতের ব্যাখ্যায় তাবারী দাতাকে সামনে আনেন: আ'তাকুম যালিকা রব্বুকুম, তোমাদের রব তোমাদের তা দিয়েছেন, তোমাদের জন্য নুযুল হিসেবে। যা পাওয়া গেল, তার ওপাশে তাহলে একটি কাজ আছে, আর কাজটি আল্লাহর। কুরতুবীও সবার আগে এই বিশ্লেষণটিই দেন। তাঁর বাক্যে ক্রিয়াটি আসে 'আমরা' রূপে: আনযালনাহু নুযুলান, আমরা তা নাযিল করেছি নুযুল হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Or the Guests Themselves",
          "bn": "নাকি মেহমানদের কথাই"
        },
        "p": [
          {
            "en": "Al-Qurtubi does not stop at one parsing. He adds, with it is said, that nuzulan may be a hal, a word describing the state something is in. He does not spell that out here. On 32:19, where he parses the same word the same way, he does, as the reflection there tells: the gardens are theirs already prepared. Carried over to this verse, and the carrying over is ours, the sense would be that what they desire and call for is theirs in the state of a welcome made ready.",
            "bn": "কুরতুবী একটি বিশ্লেষণেই থেমে যান না। 'বলা হয়েছে' বলে তিনি যোগ করেন, নুযুলান হতে পারে হাল, অর্থাৎ এমন শব্দ যা কোনো কিছুর অবস্থা বোঝায়। এখানে তিনি কথাটা খুলে বলেন না। তবে ৩২:১৯ আয়াতে একই শব্দের একই বিশ্লেষণ দিতে গিয়ে খুলে বলেন, সেখানকার আলোচনায় তা আছে: বাগানগুলো তাদের জন্য আগে থেকেই প্রস্তুত। সেই কথা এই আয়াতে এনে বসানোটা আমাদের কাজ। তাতে অর্থ দাঁড়ায়, তারা যা চায় আর যা চেয়ে নেয়, তা তাদের জন্য তৈরি রাখা আপ্যায়নের অবস্থায় আছে।"
          },
          {
            "en": "Then comes the most surprising of his options, again with it is said. Nuzul may be the plural of nazil, a person who arrives and alights. Now the word no longer names what is served. It names the people. He paraphrases: lakum ma tadda'una nazilin, yours is whatever you call for, as arriving guests. Grammatically, he notes, it then describes either the you inside the verb tadda'un, you who call, or the you in lakum, for you.",
            "bn": "এরপর আসে তাঁর সবচেয়ে চমকে দেওয়া সম্ভাবনাটি, এবারও 'বলা হয়েছে' বলে। নুযুল হতে পারে নাযিল শব্দের বহুবচন, আর নাযিল মানে যে এসে নামে, যে এসে ওঠে। তখন শব্দটি আর পরিবেশন করা জিনিসের নাম থাকে না, হয়ে যায় মানুষগুলোর নাম। তিনি অর্থটা বলেন এভাবে: লাকুম মা তাদ্দাঊনা নাযিলীন, তোমরা যা চাও তা তোমাদের, এসে নামা মেহমান হিসেবে। ব্যাকরণের দিক থেকে তখন শব্দটি বর্ণনা করে হয় তাদ্দাঊন ক্রিয়ার ভেতরের 'তোমরা'-কে, যারা চাইছ, নয়তো লাকুম-এর 'তোমাদের'-কে।"
          },
          {
            "en": "None of the other commentaries read here takes up that reading, and al-Qurtubi does not choose between his three, though he opens with provision and hospitality. So the word can be heard from two sides. In one hearing the believers are met by something laid out for them. In the other they themselves are the nuzul, the ones who have come in from the road and may ask. Both hearings keep an arrival in view, and both keep the same names at the end.",
            "bn": "এখানে পড়া অন্য কোনো তাফসীরে এই অর্থ আসেনি। কুরতুবী নিজেও তিনটির মধ্যে একটিকে বেছে নেন না, যদিও শুরু করেন রিযিক ও আপ্যায়ন দিয়ে। শব্দটি তাই দুই দিক থেকে শোনা যায়। এক অর্থে মুমিনদের সামনে এমন কিছু আসে, যা তাদের জন্য সাজানো। অন্য অর্থে তারা নিজেরাই নুযুল, পথ পেরিয়ে এসে পৌঁছানো সেই মেহমান, যারা চাইতে পারে। দুই অর্থেই কারও এসে পৌঁছানোর কথা আছে, আর দুটিরই শেষে আছে একই দুই নাম।"
          }
        ]
      },
      {
        "h": {
          "en": "What Was Lifted, What Was Given",
          "bn": "কী সরল, কী মিলল"
        },
        "p": [
          {
            "en": "The host is named twice, and the commentators ask what each name does here. At-Tabari: a Lord forgiving of your sins, and merciful to you, so that He does not punish you after your repentance. Notice the last words. In his gloss the people being welcomed are not people who never sinned. They are people who sinned and turned back, and mercy means that the matter is not reopened once they have. On that reading, the uprightness of 41:30 has room in it for repentance.",
            "bn": "মেজবানের নাম এসেছে দুটি। কোন নাম এখানে কী কাজ করছে, তাফসীরকারেরা তা খুঁজে দেখেন। তাবারী বলেন: এমন রব, যিনি তোমাদের গুনাহ ক্ষমা করেন, আর তোমাদের প্রতি দয়ালু, তাই তোমাদের তওবার পর আর শাস্তি দেন না। শেষ কথাটি খেয়াল করার মতো। তাঁর ব্যাখ্যায় যাদের আপ্যায়ন করা হচ্ছে, তারা এমন মানুষ নয় যারা কখনো গুনাহ করেনি। তারা গুনাহ করেছে, আবার ফিরে এসেছে। আর রহমত মানে, ফিরে আসার পর সে হিসাব আর খোলা হয় না। এই ব্যাখ্যায় ৪১:৩০ আয়াতের অটল থাকার মধ্যে তওবারও জায়গা আছে।"
          },
          {
            "en": "As-Sa'di divides the work between the names. Forgiving: He forgave you your bad deeds. Merciful: He enabled you to do the good deeds, and then accepted them from you. He sums it up in a balanced pair: by His forgiveness He removed from you what you dreaded, and by His mercy He brought you to what you sought. Even the good deeds stand on the side of mercy in this account. The guest's own gift to the house was first put into his hands by the host.",
            "bn": "সা'দী দুই নামের মধ্যে কাজ ভাগ করে দেন। ক্ষমাশীল: তিনি তোমাদের মন্দ কাজগুলো ক্ষমা করেছেন। দয়ালু: তিনি তোমাদের ভালো কাজের তাওফীক দিয়েছেন, তারপর তা কবুলও করেছেন। শেষে দুটি সমান বাক্যে কথাটা গুছিয়ে দেন: মাগফিরাত দিয়ে তিনি তোমাদের থেকে সরিয়ে দিয়েছেন যা তোমরা ভয় করতে, আর রহমত দিয়ে পৌঁছে দিয়েছেন যা তোমরা চাইতে। এই হিসাবে নেক আমলও রহমতের ঘরেই পড়ে। মেহমান হাতে করে যা এনেছে, মেজবানই তা আগে তার হাতে তুলে দিয়েছিলেন।"
          },
          {
            "en": "Ibn Kathir strings four verbs together: ghafara, wa satara, wa rahima, wa latafa, He forgave, and covered, and had mercy, and was gentle. Covering is a courtesy every guest understands, since a good host does not announce a visitor's faults to the room. And as-Sa'di's pair, the dreaded removed and the sought granted, answers the way the angels' message opened in 41:30: no fear and no grief first, and then the good news of the Garden. That echo is our own observation, not theirs.",
            "bn": "ইবন কাসীর পরপর চারটি ক্রিয়া গেঁথে দেন: গাফারা, ওয়া সাতারা, ওয়া রাহিমা, ওয়া লাতাফা। তিনি ক্ষমা করেছেন, ঢেকে দিয়েছেন, দয়া করেছেন, কোমল আচরণ করেছেন। দোষ ঢেকে রাখার সৌজন্য সব মেহমানই বোঝে, কারণ ভালো মেজবান ঘরভর্তি মানুষের সামনে মেহমানের দোষ বলে বেড়ান না। আর সা'দীর জোড়া কথাটি, ভয়ের জিনিস সরানো আর চাওয়ার জিনিস দেওয়া, মিলে যায় ৪১:৩০ আয়াতে ফেরেশতাদের কথার শুরুর সঙ্গে: আগে ভয় নেই, দুঃখ নেই, তারপর জান্নাতের সুসংবাদ। এই মিলটা আমাদের চোখে পড়া, তাঁদের বলা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Noun, Two Receptions",
          "bn": "এক শব্দ, দুই অভ্যর্থনা"
        },
        "p": [
          {
            "en": "The noun comes eight times in the Qur'an, and it does not always welcome. In 18:102 it is used of Hell, and in 56:56 and 56:93 of what the deniers are given there; 37:62 sets the two kinds side by side as a question. On 56:56 Ibn Kathir explains hospitality with their Lord on the day of their reckoning, and at once quotes 18:107, where the same word is hospitality and honour for believers; the reflection on 18:107 tells more of that pair. These verses describe deniers as the text describes them, and the passage licenses nothing against any living person or community.",
            "bn": "কুরআনের আটটি জায়গায় এই বিশেষ্যটি এসেছে, আর সব জায়গায় তা স্বাগত জানায় না। ১৮:১০২ আয়াতে শব্দটি জাহান্নামের জন্য, আর ৫৬:৫৬ ও ৫৬:৯৩ আয়াতে অস্বীকারকারীরা সেখানে যা পাবে তার জন্য। ৩৭:৬২ আয়াত দুই রকমকে পাশাপাশি রেখে প্রশ্ন করে। ৫৬:৫৬ আয়াতে ইবন কাসীর অর্থ বলেন, হিসাবের দিনে তাদের রবের কাছে তাদের আপ্যায়ন। সঙ্গে সঙ্গেই তিনি ১৮:১০৭ উদ্ধৃত করেন, যেখানে একই শব্দ মুমিনদের জন্য আপ্যায়ন ও সম্মান। এই জোড়া নিয়ে আরও কথা আছে ১৮:১০৭ আয়াতের আলোচনায়। ঐ আয়াতগুলো অস্বীকারকারীদের বর্ণনা দেয় আয়াতের নিজের ভাষায়। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি তা দেয় না।"
          },
          {
            "en": "As-Sa'di, on 56:56, says something that reaches back to our verse. That reception, he writes, is the one they sent ahead for themselves, and preferred to Allah's hospitality for His allies. The verses of good welcome also differ in what they attach to the word. In 3:198 the nuzul is from Allah; in 32:19 it is for what they used to do. Here it is from One Forgiving, Merciful, and in these four words the deeds go unmentioned.",
            "bn": "৫৬:৫৬ আয়াতে সা'দী এমন একটি কথা বলেন, যা আমাদের আয়াত পর্যন্ত এসে পৌঁছায়। তিনি লেখেন, ঐ আপ্যায়ন তারা নিজেরাই নিজেদের জন্য আগে পাঠিয়েছে, আর আল্লাহ তাঁর বন্ধুদের যে আপ্যায়ন দেন তার চেয়ে সেটাকেই বেশি পছন্দ করেছে। ভালো আপ্যায়নের আয়াতগুলোও শব্দটির সঙ্গে একই কথা জোড়ে না। ৩:১৯৮ আয়াতে নুযুল আল্লাহর কাছ থেকে। ৩২:১৯ আয়াতে তা তাদের আমলের বিনিময়ে। আর এখানে তা পরম ক্ষমাশীল, পরম দয়ালুর পক্ষ থেকে, এই চারটি শব্দে আমলের কথা আসেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Reports Ibn Kathir Adds",
          "bn": "ইবন কাসীর যে দুটি বর্ণনা জুড়েছেন"
        },
        "p": [
          {
            "en": "Ibn Kathir is the only one of the commentators read here who brings long narrations under this verse. The first he takes from Ibn Abi Hatim, who placed it at the close of 41:31 and these very words: a report through Abu Hurayrah (RA) about a market in Paradise. At-Tirmidhi records it too (2549), and calls it gharib, saying he knows it only by this route. It is mentioned here for its topic only, and nothing in this reflection rests on it. The two short reports in Ma'arif al-Qur'an are weighed in the reflection on 41:31.",
            "bn": "এখানে পড়া তাফসীরকারদের মধ্যে এই আয়াতের নিচে লম্বা বর্ণনা এনেছেন কেবল ইবন কাসীর। প্রথমটি তিনি নেন ইবন আবী হাতিম থেকে, যিনি ৪১:৩১ আয়াতের শেষাংশ আর ঠিক এই শব্দগুলোর জায়গাতেই সেটি রেখেছিলেন। আবু হুরায়রা (রাঃ)-এর সূত্রে আসা সেই বর্ণনা জান্নাতের এক বাজার নিয়ে। তিরমিযীও এটি এনেছেন (২৫৪৯), আর একে গরীব বলেছেন। তাঁর কথা, এই একটি সূত্র ছাড়া তিনি এটি জানেন না। এখানে শুধু বিষয়টুকু জানানো হলো, এই লেখার কিছুই তার উপর দাঁড়িয়ে নেই। মাআরিফুল কুরআনের ছোট দুটি বর্ণনা নিয়ে কথা আছে ৪১:৩১ আয়াতের আলোচনায়।"
          },
          {
            "en": "The second he gives from Ahmad, through Anas (RA), and notes that the Sahih has it by another route. Its subject is loving to meet Allah. Al-Bukhari's and Muslim's narrations on that theme are given in the reflections on 2:94 and 56:89, and neither names our verse. In both, the Prophet ﷺ explains that the ordinary dislike of death is not what he meant, and speaks of the good news a believer is given when death comes. So a reader who is afraid of dying is not being blamed here. A guest who hears what kind of house he is nearing may find the door less frightening.",
            "bn": "দ্বিতীয়টি তিনি আনেন আহমাদ থেকে, আনাস (রাঃ)-এর সূত্রে, আর জানান যে সহীহ গ্রন্থে এটি অন্য সূত্রে এসেছে। এর বিষয় আল্লাহর সঙ্গে সাক্ষাৎ ভালোবাসা। এ বিষয়ে বুখারী ও মুসলিমের বর্ণনা আছে ২:৯৪ ও ৫৬:৮৯ আয়াতের আলোচনায়, কোনোটিতেই আমাদের আয়াতের নাম নেই। দুটিতেই নবী ﷺ বুঝিয়ে দেন, মৃত্যুকে স্বাভাবিকভাবে অপছন্দ করার কথা তিনি বলেননি। মৃত্যু এলে মুমিনকে যে সুসংবাদ দেওয়া হয়, সে কথাও তিনি বলেন। তাই মরতে ভয় পান এমন পাঠককে এখানে দোষ দেওয়া হচ্ছে না। কেমন ঘরের কাছে সে পৌঁছাচ্ছে, তা শুনলে মেহমানের কাছে দরজাটা হয়তো কম ভয়ের লাগে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Nuzul Asked for the Dead",
          "bn": "জানাযায় চাওয়া এক নুযুল"
        },
        "p": [
          {
            "en": "A general narration, not attached to this verse, puts its three ideas into one prayer. Muslim records (963) that 'Awf ibn Malik (RA) heard the Prophet ﷺ pray over someone who had died, and remembered the prayer, which begins: \"O Allah! forgive him, have mercy upon him, give him peace and absolve him. Receive him with honour and make his grave spacious; wash him with water, snow and hail. Cleanse him from faults as Thou wouldst cleanse a white garment from impurity.\" Forgiveness comes first, mercy second, and the reception soon after.",
            "bn": "একটি সাধারণ বর্ণনা, এই আয়াতের সঙ্গে যুক্ত নয়, আয়াতের তিনটি কথাকে এক দোয়ায় এনে দেয়। মুসলিম (৯৬৩) বর্ণনা করেন, আওফ ইবন মালিক (রাঃ) নবী ﷺ-কে এক মৃত ব্যক্তির জানাযা পড়াতে শুনেছিলেন আর তাঁর দোয়া মনে রেখেছিলেন। দোয়াটির শুরু এভাবে: \"হে আল্লাহ! তাকে ক্ষমা করুন, তাকে দয়া করুন, তাকে নিরাপদ রাখুন, তাকে মাফ করে দিন। তার আপ্যায়ন সম্মানের করুন, তার প্রবেশের জায়গা প্রশস্ত করুন। তাকে পানি, বরফ আর শিলা দিয়ে ধুয়ে দিন। তাকে ভুলত্রুটি থেকে পরিষ্কার করুন, যেমন সাদা কাপড়কে ময়লা থেকে পরিষ্কার করেছেন।\" (আমাদের অনুবাদ) আগে ক্ষমা, তারপর রহমত, একটু পরেই আপ্যায়ন।"
          },
          {
            "en": "The prayer goes on, and ends: \"Requite him with an abode more excellent than his abode, with a family better than his family, and with a mate better than his mate. Admit him to the Garden, and protect him from the torment of the grave and the torment of the Fire.\" 'Awf (RA) said he wished that he had been the one who died; another of Muslim's routes gives the reason, the Prophet's ﷺ prayer. In the Arabic, receive him with honour is akrim nuzulahu, make his nuzul a generous one (our translation). It is the very noun of 41:32, asked for on behalf of someone else.",
            "bn": "দোয়াটির বাকি অংশ, শেষ পর্যন্ত: \"তার ঘরের বদলে তাকে আরও ভালো ঘর দিন, তার পরিবারের বদলে আরও ভালো পরিবার, তার জীবনসঙ্গীর বদলে আরও ভালো জীবনসঙ্গী। তাকে জান্নাতে প্রবেশ করান, আর তাকে কবরের আযাব থেকে কিংবা আগুনের আযাব থেকে রক্ষা করুন।\" (আমাদের অনুবাদ) আওফ (রাঃ) বলেন, তাঁর ইচ্ছা হয়েছিল, মৃত মানুষটি যদি তিনিই হতেন। মুসলিমের আরেকটি সূত্রে কারণটাও আছে: নবী ﷺ-এর সেই দোয়া। আরবিতে আপ্যায়নের কথাটি হলো আকরিম নুযুলাহূ, তার নুযুলকে সম্মানের করুন। ৪১:৩২ আয়াতের সেই বিশেষ্যই এটি, এবার চাওয়া হচ্ছে অন্য একজনের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Hoped For, Never Certified",
          "bn": "আশা আছে, সনদ নেই"
        },
        "p": [
          {
            "en": "That prayer shows how to carry this verse. The Prophet ﷺ asked for the nuzul; the words are a request from beginning to end. 41:32 promises a welcome to those described in 41:30, and it names nobody. It gives no one a certificate for himself or for a person he admires, and no one a licence to say of another that no welcome waits for him. Who will be received, and how, belongs to the Forgiving, the Merciful. Hope is open to everyone who turns to Him, and a grieving reader may find words to lean on in that prayer.",
            "bn": "এই আয়াত কীভাবে বুকে রাখতে হয়, দোয়াটি তা দেখিয়ে দেয়। নবী ﷺ নুযুল চেয়েছিলেন; কথাগুলো শুরু থেকে শেষ পর্যন্ত চাওয়া। ৪১:৩২ আয়াত আপ্যায়নের প্রতিশ্রুতি দেয় ৪১:৩০ আয়াতে যাদের বর্ণনা আছে তাদের, কারও নাম বলে না। নিজের জন্য বা পছন্দের কোনো মানুষের জন্য কেউ এখান থেকে সনদ পায় না। অন্য কারও জন্য কোনো আপ্যায়ন অপেক্ষা করছে না, এমন কথা বলার অনুমতিও কেউ পায় না। কাকে কীভাবে গ্রহণ করা হবে, সেটা পরম ক্ষমাশীল, পরম দয়ালুর হাতে। আর যে তাঁর দিকে ফেরে, আশা তার জন্য খোলা। প্রিয়জন হারানোর কষ্টে আছেন এমন পাঠকও ঐ দোয়ায় ভরসা করার মতো কথা খুঁজে পেতে পারেন।"
          },
          {
            "en": "What can be done with four words on an ordinary day? At-Tabari's gloss suggests one thing: turn back, since the welcome he describes is for people who sinned and then repented. As-Sa'di's suggests another: when a good deed comes easily, thank the One who made it possible and ask Him to accept it. And the noun itself suggests a third. Someone who hopes to be received this way can begin by receiving others well. The next verse, 41:33, turns from how the guests are welcomed to those who go out and invite.",
            "bn": "সাধারণ একটা দিনে এই চারটি শব্দ নিয়ে কী করা যায়? তাবারীর ব্যাখ্যা একটা পথ দেখায়: ফিরে আসা, কারণ তিনি যে আপ্যায়নের কথা বলেন তা তাদের জন্য, যারা গুনাহের পর তওবা করেছে। সা'দীর ব্যাখ্যা দেখায় আরেকটা: কোনো নেক কাজ সহজে হয়ে গেলে, যিনি তার তাওফীক দিলেন তাঁর শোকর করা আর কবুলের দোয়া করা। আর শব্দটি নিজেই দেখায় তৃতীয় পথ। এভাবে গৃহীত হওয়ার আশা যার আছে, সে শুরু করতে পারে অন্যদের ভালোভাবে গ্রহণ করে। পরের আয়াত ৪১:৩৩ মেহমানদের অভ্যর্থনা থেকে ঘুরে যায় তাদের দিকে, যারা বেরিয়ে গিয়ে দাওয়াত দেয়।"
          }
        ]
      }
    ]
  },
  "41:33": {
    "sections": [
      {
        "h": {
          "en": "After the Angels' Promise",
          "bn": "ফেরেশতাদের সুসংবাদের পরে"
        },
        "p": [
          {
            "en": "41:30 to 41:32, just before, speak of those who said our Lord is Allah and then stood firm: the angels descend on them saying do not fear and do not grieve, and promise them a welcome from One Forgiving and Merciful. At-Tabari reads 41:33 as part of that picture. In his gloss, the best in speech is whoever said our Lord is Allah, held firm on faith in Him and on His commands and prohibitions, and called Allah's servants to what he had said and done himself.",
            "bn": "ঠিক আগের ৪১:৩০ থেকে ৪১:৩২ আয়াতে আছে তাদের কথা, যারা বলেছে আমাদের রব আল্লাহ, তারপর অটল থেকেছে। ফেরেশতারা তাদের কাছে নেমে এসে বলে, ভয় পেয়ো না, দুঃখ কোরো না। ক্ষমাশীল, দয়াময়ের পক্ষ থেকে আপ্যায়নের প্রতিশ্রুতিও তারা দেয়। তাবারী ৪১:৩৩ আয়াতকে পড়েন সেই একই ছবির অংশ হিসেবে। তাঁর ব্যাখ্যায় কথায় সবচেয়ে উত্তম সেই ব্যক্তি, যে বলেছে আমাদের রব আল্লাহ, তাঁর প্রতি ঈমানে এবং তাঁর আদেশ-নিষেধ মানায় অটল থেকেছে, আর নিজে যা বলেছে ও করেছে, আল্লাহর বান্দাদের সেদিকেই ডেকেছে।"
          },
          {
            "en": "Ma'arif al-Qur'an makes the link in its own terms: the believers just described have faith and do good, and this verse adds a second trait of the wholly obedient, that they invite others to the same. Al-Qurtubi looks further back, to 41:26, where the deniers tell each other not to listen to this Qur'an and to make noise over it. He calls 41:33 a rebuke to those who urged one another to babble, and paraphrases it: what speech is better than the Qur'an, and who is better in speech than the one who calls to Allah?",
            "bn": "মাআরিফুল কুরআনও যোগসূত্রটা দেখায়, নিজের ভাষায়। আগের আয়াতের মুমিনরা ঈমান আনে, নেক আমল করে। এ আয়াত পুরোপুরি অনুগতদের দ্বিতীয় একটি গুণ যোগ করে: তারা অন্যদেরও সেদিকে ডাকে। কুরতুবী তাকান আরও পেছনে, ৪১:২৬ আয়াতে। সেখানে অস্বীকারকারীরা একে অপরকে বলে, এই কুরআন শুনো না, এর মধ্যে হট্টগোল করো। কুরতুবীর মতে ৪১:৩৩ আয়াত তাদের প্রতি ভর্ৎসনা, যারা পরস্পরকে বাজে কথার পরামর্শ দিয়েছিল। আয়াতের মর্ম তিনি বলেন এভাবে: কুরআনের চেয়ে উত্তম কথা আর কী, আর আল্লাহর দিকে আহ্বানকারীর চেয়ে কথায় উত্তম আর কে?"
          }
        ]
      },
      {
        "h": {
          "en": "No One Better in Speech",
          "bn": "কথায় এর চেয়ে উত্তম কেউ নেই"
        },
        "p": [
          {
            "en": "Wa man ahsanu qawlan: and who is better in speech? As-Sa'di classifies the question as an interrogative carrying a settled negation, meaning that no one is better. The Muyassar turns it straight into a statement: no one is better in speech than the one who calls to the oneness of Allah and to worshipping Him alone. After the opening question, the thirteen Arabic words go to the person, not the speech.",
            "bn": "ওয়া মান আহসানু কাওলান: কথায় কে বেশি উত্তম? সা'দী প্রশ্নটির ধরন চিনিয়ে দেন। এ এমন প্রশ্ন, যার ভেতরে একটা পাকা না-বাচক উত্তর বসানো আছে: কেউ নেই। মুয়াসসার প্রশ্নটাকে সরাসরি বিবৃতিতে বদলে নেয়: যে আল্লাহর তাওহীদের দিকে এবং একমাত্র তাঁরই ইবাদতের দিকে ডাকে, কথায় তার চেয়ে উত্তম কেউ নেই। তেরো শব্দের আরবি আয়াতে শুরুর প্রশ্নের পর বাকিটা গেছে মানুষটির বর্ণনায়, কথার নয়।"
          },
          {
            "en": "As-Sa'di also widens the noun. Qawlan, he says, means speech, but also a way and a condition: kalaman wa tariqatan wa halatan. On his reading the verse ranks a manner of life, not a well-turned sentence. That fits the description that follows, which has three parts, only one of them strictly speech. The caller is weighed by what he says, by what he does, and by what he openly declares himself to be, all under one word.",
            "bn": "সা'দী বিশেষ্যটির পরিধিও বাড়িয়ে দেন। তাঁর মতে কাওলান মানে কথা, তবে সেই সাথে পথ ও অবস্থাও: কালামান ওয়া তারীকাতান ওয়া হালাতান। এ ব্যাখ্যায় আয়াতটি মাপছে একটা গোটা জীবনধারা, সুন্দর করে গড়া কোনো বাক্য নয়। পরের বর্ণনার সাথেও তা মেলে। সেখানে তিনটি অংশ, যার মাত্র একটি খাঁটি অর্থে কথা। আহ্বানকারীকে মাপা হয় তিনটি জিনিসে: সে কী বলে, কী করে, আর প্রকাশ্যে নিজেকে কী বলে ঘোষণা করে। তিনটিই এসেছে একটি শব্দের ছাতার নিচে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Answers to Who",
          "bn": "কে সেই আহ্বানকারী"
        },
        "p": [
          {
            "en": "At-Tabari says plainly that the people of knowledge differed over whom this description means, and the fetched commentaries give three answers. The first is the Prophet ﷺ. At-Tabari reports it from as-Suddi, who said it is Muhammad ﷺ when he called to Islam, and from Ibn Zayd. Al-Qurtubi names Ibn Sirin, as-Suddi, Ibn Zayd and al-Hasan for it. Al-Baghawi names Ibn Sirin, as-Suddi and Ibn Abbas, adding that he called to the testimony that there is no god but Allah.",
            "bn": "তাবারী স্পষ্ট বলেন, এ গুণ দিয়ে কাকে বোঝানো হয়েছে, তা নিয়ে আলিমদের মধ্যে মতভেদ আছে। হাতে থাকা তাফসীরগুলো তিনটি উত্তর দেয়। প্রথম উত্তর: নবী ﷺ। তাবারী এটি বর্ণনা করেন সুদ্দী থেকে, যিনি বলেছেন, এ হলেন মুহাম্মাদ ﷺ, যখন তিনি ইসলামের দিকে ডেকেছিলেন। ইবন যায়দ থেকেও তিনি একই কথা আনেন। কুরতুবী এ মতের পক্ষে নাম নেন ইবন সীরীন, সুদ্দী, ইবন যায়দ ও হাসানের। বাগাভী নাম নেন ইবন সীরীন, সুদ্দী ও ইবন আব্বাসের, আর যোগ করেন যে তিনি ডেকেছিলেন লা ইলাহা ইল্লাল্লাহর সাক্ষ্যের দিকে।"
          },
          {
            "en": "The second answer is the mu'adhdhin, who gives the adhan. At-Tabari reports it from Qays ibn Abi Hazim. Al-Qurtubi names Aisha (RA), Ikrima, Qays and Mujahid as saying the verse came down about the mu'adhdhins. Al-Baghawi gives Aisha's words as \"I see this verse as revealed about the mu'adhdhins.\" Ibn Kathir has her say that the verse is theirs, and explain: when the mu'adhdhin says hayya 'ala al-salah, come to prayer, he has called to Allah. He adds Ibn Umar and Ikrima.",
            "bn": "দ্বিতীয় উত্তর: মুয়াজ্জিন, যিনি আযান দেন। তাবারী এটি আনেন কায়স ইবন আবী হাযিম থেকে। কুরতুবীর তালিকায় আয়েশা (রাঃ), ইকরিমা, কায়স ও মুজাহিদ, যাঁরা বলেছেন আয়াতটি মুয়াজ্জিনদের সম্পর্কে নাযিল হয়েছে। বাগাভী আয়েশা (রাঃ)-এর কথা উদ্ধৃত করেন এভাবে: আমার মনে হয় এ আয়াত মুয়াজ্জিনদের ব্যাপারে নাযিল হয়েছে। ইবন কাসীরের বর্ণনায় তিনি বলেন, এ আয়াত তাদেরই, তারপর ব্যাখ্যা করেন: মুয়াজ্জিন যখন বলে হাইয়া আলাস সালাহ, নামাযের দিকে এসো, তখন সে আল্লাহর দিকেই ডাকল। ইবন কাসীর এর সাথে ইবন উমার ও ইকরিমার নামও যোগ করেন।"
          },
          {
            "en": "The third answer is every caller to Allah. Al-Baghawi has al-Hasan describe the believer who answered Allah's call and called people to what he had answered. Al-Qurtubi reports al-Hasan saying the verse is general for everyone who calls to Allah, and Qays saying it came down about every believer. So al-Hasan and Qays each appear under two answers, depending on the source. These are three readings, each with named holders, and this article sets them side by side without choosing.",
            "bn": "তৃতীয় উত্তর: আল্লাহর দিকে আহ্বানকারী প্রত্যেকে। বাগাভীর বর্ণনায় হাসান বলেন, এ সেই মুমিন, যে আল্লাহর ডাকে সাড়া দিয়েছে, তারপর যে ডাকে সাড়া দিয়েছে মানুষকে সেদিকেই ডেকেছে। কুরতুবী হাসান থেকে আনেন যে আয়াতটি আল্লাহর দিকে আহ্বানকারী সবার জন্য সাধারণ। কায়স থেকে আনেন যে আয়াতটি নাযিল হয়েছে প্রত্যেক মুমিন সম্পর্কে। ফলে সূত্রভেদে হাসান ও কায়স দুজনকেই দুই মতের ঘরে পাওয়া যায়। তিনটিই আলাদা ব্যাখ্যা, প্রত্যেকটির পেছনে নির্দিষ্ট নাম আছে। এ লেখা তিনটিকে পাশাপাশি রাখে, কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Makkan Verse, a Madinan Adhan",
          "bn": "মক্কার আয়াত, মদীনার আযান"
        },
        "p": [
          {
            "en": "Those who weigh the readings argue from dates. Al-Qurtubi quotes Ibn al-'Arabi: the first reading is more correct, because the verse is Makkan and the adhan is Madinan; the mu'adhdhin enters the verse by its meaning, not as the one intended when it was spoken. Ibn al-'Arabi also includes Abu Bakr, who said, while a man was choking the Prophet ﷺ: will you kill a man for saying my Lord is Allah? And he takes the verse to cover every good word that carries tawhid and faith.",
            "bn": "যাঁরা মতগুলো ওজন করেছেন, তাঁদের যুক্তি মূলত সময়কাল নিয়ে। কুরতুবী ইবনুল আরাবীর কথা উদ্ধৃত করেন: প্রথম মতটিই বেশি সঠিক, কারণ আয়াতটি মাক্কী আর আযান মাদানী। মুয়াজ্জিন আয়াতের অর্থের ভেতরে ঢোকেন, কিন্তু আয়াত বলার সময় তিনি উদ্দিষ্ট ছিলেন না। ইবনুল আরাবী আবূ বকর (রাঃ)-কেও এর অন্তর্ভুক্ত করেন। এক লোক যখন নবী ﷺ-এর গলা চেপে ধরেছিল, তখন তিনি বলেছিলেন: একজন মানুষ আমার রব আল্লাহ বলে বলেই কি তোমরা তাকে মেরে ফেলবে? তাঁর মতে তাওহীদ ও ঈমানের উল্লেখ আছে এমন সব উত্তম কথাই আয়াতের আওতায় পড়ে।"
          },
          {
            "en": "Ibn Kathir uses the same history to reach another conclusion. When the verse came down, he says, the adhan had not been legislated at all. It was legislated in Madinah after the Hijrah, when Abdullah ibn Zayd was shown it in a dream and the Prophet ﷺ told him to teach it to Bilal, whose voice was fuller. So, for Ibn Kathir, the correct view is that the verse is general, covering the mu'adhdhins and others, with the Messenger ﷺ the foremost of people in it.",
            "bn": "একই ইতিহাস থেকে ইবন কাসীর পৌঁছান ভিন্ন সিদ্ধান্তে। তিনি বলেন, আয়াত যখন নাযিল হয়, তখনো আযানের বিধানই আসেনি। আযান চালু হয় হিজরতের পর মদীনায়। আবদুল্লাহ ইবন যায়দ (রাঃ) স্বপ্নে তা দেখেছিলেন। নবী ﷺ তাঁকে বললেন বিলাল (রাঃ)-কে তা শিখিয়ে দিতে, কারণ বিলালের কণ্ঠ ছিল বেশি ভরাট। তাই ইবন কাসীরের মতে সঠিক কথা হলো, আয়াতটি সাধারণ। মুয়াজ্জিনরাও এর মধ্যে আছেন, অন্যরাও আছেন। আর এ গুণে মানুষের মধ্যে সবচেয়ে অগ্রগণ্য রাসূলুল্লাহ ﷺ।"
          },
          {
            "en": "Al-Qurtubi names a third view as the best of them: al-Hasan's, that the verse is general. At-Tabari reports the disagreement without a ruling at its end, though his own opening gloss is framed generally. Where a preference is stated, then, Ibn al-'Arabi leans to the Prophet ﷺ, and Ibn Kathir and al-Qurtubi to the general reading, while Ibn al-'Arabi and Ibn Kathir both keep the mu'adhdhin inside the verse. Those are their preferences, attributed to them; the article keeps all three readings open.",
            "bn": "কুরতুবী নিজে তৃতীয় একটি মতকে সবচেয়ে উত্তম বলেন: হাসানের মত, আয়াতটি সাধারণ। তাবারী মতভেদটা বর্ণনা করেন, শেষে কোনো রায় দেন না। তবে শুরুতে তাঁর নিজের ব্যাখ্যাটি সাধারণ ভাষায় বলা। মোট কথা, যেখানে পছন্দ জানানো হয়েছে, সেখানে ইবনুল আরাবী ঝুঁকেছেন নবী ﷺ-এর দিকে, ইবন কাসীর ও কুরতুবী সাধারণ অর্থের দিকে। আর ইবনুল আরাবী ও ইবন কাসীর দুজনই মুয়াজ্জিনকে আয়াতের ভেতরে রেখেছেন। এগুলো তাঁদেরই পছন্দ, তাঁদের নামেই বলা হলো। এ লেখা তিনটি ব্যাখ্যাই খোলা রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Longest Necks",
          "bn": "কিয়ামতে সবচেয়ে উঁচু গর্দান"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches one sound hadith to the mu'adhdhin reading, citing Sahih Muslim. In Muslim's wording (no. 387), Talhah ibn Yahya reports from his uncle that he was with Mu'awiyah ibn Abi Sufyan when the mu'adhdhin came to call him to prayer, and Mu'awiyah said: I heard the Messenger of Allah ﷺ say, \"The mu'adhdhins will have the longest necks of all people on the Day of Resurrection.\" Muslim records it in his Sahih.",
            "bn": "মুয়াজ্জিন-ব্যাখ্যার সাথে ইবন কাসীর একটি সহীহ হাদীস জুড়ে দেন, সহীহ মুসলিমের বরাতে। মুসলিমের ভাষ্যে (নং ৩৮৭) তালহা ইবন ইয়াহইয়া তাঁর চাচা থেকে বর্ণনা করেন: তিনি মুআবিয়া ইবন আবী সুফিয়ানের কাছে ছিলেন। এমন সময় মুয়াজ্জিন এসে তাঁকে নামাযের দিকে ডাকল। মুআবিয়া বললেন, আমি রাসূলুল্লাহ ﷺ-কে বলতে শুনেছি: \"কিয়ামতের দিন মুয়াজ্জিনরা হবে মানুষের মধ্যে সবচেয়ে লম্বা গর্দানের অধিকারী।\" মুসলিম হাদীসটি তাঁর সহীহ গ্রন্থে এনেছেন।"
          },
          {
            "en": "This hadith concerns the merit of the adhan. Ibn Kathir brings it in support of one reading, not as the occasion of the verse, and he himself judges the verse general. He also carries a Sunan report, \"the imam is a guarantor and the mu'adhdhin is entrusted\", and sayings of Companions on the mu'adhdhin's reward, which are not quoted here. Ma'arif al-Qur'an sets a condition on the adhan's merit: that it be given purely for Allah, not for payment or compensation.",
            "bn": "হাদীসটি আযানের ফযীলত নিয়ে। ইবন কাসীর এটি এনেছেন একটি ব্যাখ্যার সমর্থনে, আয়াত নাযিলের উপলক্ষ হিসেবে নয়। আর তিনি নিজে আয়াতটিকে সাধারণ বলেই রায় দেন। সুনানের একটি বর্ণনাও তিনি আনেন, ইমাম জিম্মাদার আর মুয়াজ্জিন আমানতদার, সঙ্গে মুয়াজ্জিনের সওয়াব নিয়ে কয়েকজন সাহাবীর উক্তি। সেগুলো এখানে উদ্ধৃত করা হলো না। মাআরিফুল কুরআন আযানের ফযীলতের সাথে একটা শর্ত জুড়ে দেয়: আযান দিতে হবে খাঁটিভাবে আল্লাহর জন্য, পারিশ্রমিক বা বিনিময়ের জন্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Deed Confirms the Word",
          "bn": "আমল যখন কথার সাক্ষী"
        },
        "p": [
          {
            "en": "The second clause, wa 'amila salihan, and does righteous deeds, is where the commentators place the caller's integrity. Ibn Kathir: he is himself guided by what he says, so his benefit reaches both himself and others, and he is not among those who command the good and do not do it, or forbid the evil and do it. As-Sa'di reads it the same way: together with calling people to Allah, he hastens himself to obey Allah's command with deeds that please his Lord.",
            "bn": "দ্বিতীয় অংশ, ওয়া আমিলা সালিহান, আর সে নেক আমল করে। তাফসীরকারেরা আহ্বানকারীর সততা খোঁজেন এখানেই। ইবন কাসীর বলেন, সে যা বলে, নিজেও সেই হিদায়াতের উপর আছে। তাই তার উপকার নিজের কাছেও থাকে, অন্যের কাছেও পৌঁছায়। সে তাদের দলে নয়, যারা ভালো কাজের আদেশ দেয় অথচ নিজে করে না, মন্দ থেকে নিষেধ করে অথচ নিজেই তাতে লিপ্ত। সা'দীও একইভাবে পড়েন: মানুষকে আল্লাহর দিকে ডাকার পাশাপাশি সে নিজেও দ্রুত আল্লাহর আদেশ মানে, এমন আমলে যা তার রবকে সন্তুষ্ট করে।"
          },
          {
            "en": "At-Tabari reports Qatada's portrait of this person: a servant whose deed confirms his word, whose going in matches his coming out, whose private self matches his public one, and whose presence matches his absence. The hypocrite, Qatada adds, is the servant in whom each of these pairs disagrees. Read this way, the clause asks less for flawlessness than for one person, not two, behind the call.",
            "bn": "তাবারী কাতাদার আঁকা ছবিটা তুলে ধরেন। এ এমন বান্দা, যার আমল তার কথাকে সত্য প্রমাণ করে। তার ঢোকা আর বেরোনো এক রকম, গোপন আর প্রকাশ্য এক রকম, সামনে থাকা আর আড়ালে থাকা এক রকম। কাতাদা যোগ করেন, মুনাফিক সেই বান্দা, যার মধ্যে এই প্রতিটি জোড়া পরস্পরের বিপরীত। এভাবে পড়লে অংশটি নিখুঁত হওয়ার দাবি যতটা করে, তার চেয়ে বেশি দাবি করে ডাকের পেছনে একজন মানুষ থাকার, দুজন নয়।"
          },
          {
            "en": "Others give the clause a narrower content. Qays ibn Abi Hazim, in at-Tabari, and Abu Umamah al-Bahili, in al-Baghawi, take it as prayer between the adhan and the iqamah, Abu Umamah specifying two rak'ahs. Al-Baghawi supports this with the hadith of Abdullah ibn Mughaffal, which al-Bukhari records in his Sahih (no. 624): Allah's Messenger ﷺ said, \"Between every two adhans there is a prayer,\" three times, then \"for whoever wishes.\" Al-Qurtubi adds Ikrima's gloss, he prayed and fasted, and al-Kalbi's, he performed the obligations, and calls al-Kalbi's the best when joined to avoiding the forbidden and doing much that is recommended.",
            "bn": "কেউ কেউ অংশটিকে আরও নির্দিষ্ট অর্থে নেন। তাবারীর বর্ণনায় কায়স ইবন আবী হাযিম এবং বাগাভীর বর্ণনায় আবূ উমামা বাহিলী (রাঃ) এর অর্থ করেন আযান ও ইকামতের মাঝের নামায। আবূ উমামা দুই রাকআতের কথা নির্দিষ্ট করে বলেন। বাগাভী এর সমর্থনে আনেন আবদুল্লাহ ইবন মুগাফফাল (রাঃ)-এর হাদীস, যা বুখারী তাঁর সহীহ গ্রন্থে এনেছেন (নং ৬২৪): রাসূলুল্লাহ ﷺ তিনবার বললেন, \"প্রতি দুই আযানের মাঝে নামায আছে,\" তারপর বললেন, \"যে চায় তার জন্য।\" কুরতুবী যোগ করেন ইকরিমার ব্যাখ্যা, সে নামায পড়েছে ও রোযা রেখেছে, আর কালবীর ব্যাখ্যা, সে ফরযগুলো আদায় করেছে। কুরতুবীর মতে কালবীর কথাই সবচেয়ে উত্তম, যদি তার সাথে থাকে হারাম থেকে বেঁচে থাকা আর বেশি বেশি নফল আমল।"
          }
        ]
      },
      {
        "h": {
          "en": "Declared Without a Proviso",
          "bn": "শর্ত ছাড়াই ঘোষণা"
        },
        "p": [
          {
            "en": "The third clause, wa qala innani mina al-muslimin, and says: indeed I am of the Muslims, is glossed by at-Tabari as: I am among those who have yielded to Allah in obedience, humbled themselves before Him in servitude, and submitted through faith in His oneness. The Muyassar: among those compliant to Allah's command and His law. As-Sa'di: among those compliant to His command and walking His path. None of them treats muslimin here as a bare label; each fills it with yielding.",
            "bn": "তৃতীয় অংশ, ওয়া কালা ইন্নানী মিনাল মুসলিমীন, আর সে বলে: আমি অবশ্যই মুসলিমদের একজন। তাবারীর ব্যাখ্যায় এর মানে: আমি তাদের একজন, যারা আনুগত্যে আল্লাহর সামনে মাথা নত করেছে, বন্দেগিতে তাঁর কাছে নিজেকে ছোট করেছে, আর তাঁর একত্বে ঈমান এনে বিনীত হয়েছে। মুয়াসসার বলে: যারা আল্লাহর আদেশ ও শরীয়তের অনুগত, তাদের একজন। সা'দী বলেন: যারা তাঁর আদেশের অনুগত এবং তাঁর পথে চলে। কেউই এখানে মুসলিমীন শব্দটাকে নিছক পরিচয়ের তকমা হিসেবে নেননি। প্রত্যেকে এর ভেতরে ভরেছেন আত্মসমর্পণ।"
          },
          {
            "en": "Why say it at all, when calling and acting already show a person's Islam? Al-Qurtubi gives Ibn al-'Arabi's answer. Calling, by word or sword, can come from conviction or serve only to win an argument, and deeds can be done for show or sincerely; so the verse requires an explicit declaration of belief for Allah in all of it, and that the deed be for His sake. Al-Qurtubi then adds a point of his own: since Allah did not tell the speaker to attach in sha' Allah, the verse answers those who say, I am a Muslim, in sha' Allah.",
            "bn": "ডাকা আর আমল করাতেই তো একজনের ইসলাম বোঝা যায়, তাহলে মুখে বলার দরকার কী? কুরতুবী ইবনুল আরাবীর উত্তরটা আনেন। ডাকা, কথায় হোক বা তলোয়ারে, বিশ্বাস থেকেও হতে পারে, আবার কেবল তর্কে জেতার জন্যও হতে পারে। আমলও হতে পারে লোক দেখানোর জন্য, হতে পারে ইখলাসের সাথে। তাই আয়াত দাবি করে, সব কিছুর মধ্যে আল্লাহর প্রতি বিশ্বাসের স্পষ্ট ঘোষণা থাকতে হবে, আর আমল হতে হবে তাঁর সন্তুষ্টির জন্য। এরপর কুরতুবী নিজের একটা কথা যোগ করেন। আল্লাহ বক্তাকে ইন শা আল্লাহ জুড়ে দিতে বলেননি। তাই যারা বলে, আমি মুসলিম ইন শা আল্লাহ, আয়াতে তাদের জবাব আছে।"
          },
          {
            "en": "Al-Qurtubi also records a small practice drawn from the clause. Fudayl ibn Rufaydah, who gave the adhan for the companions of Abdullah ibn Mas'ud, was told by Asim ibn Hubayrah: when you give the adhan and say Allahu akbar, Allahu akbar, la ilaha illallah, then say, and I am of the Muslims; and he recited this verse. The report shows at least one early reader treating the words as a sentence a caller may say in his own voice, in the first person, at the moment of calling.",
            "bn": "এ অংশ থেকে নেওয়া ছোট একটা আমলের কথাও কুরতুবী লিখে রাখেন। ফুদাইল ইবন রুফাইদা আবদুল্লাহ ইবন মাসঊদ (রাঃ)-এর সাথীদের জন্য আযান দিতেন। আসিম ইবন হুবাইরা তাঁকে বললেন: আযানে যখন আল্লাহু আকবার আল্লাহু আকবার, লা ইলাহা ইল্লাল্লাহ বলবে, তখন বলো, আর আমি মুসলিমদের একজন। তারপর তিনি এ আয়াত তিলাওয়াত করলেন। বর্ণনাটি দেখায়, অন্তত একজন প্রথম যুগের পাঠক কথাগুলোকে নিয়েছিলেন এমন বাক্য হিসেবে, যা আহ্বানকারী ডাকার মুহূর্তে নিজের মুখে, নিজের পক্ষ থেকে বলতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ranks Between Two Callers",
          "bn": "দুই ধরনের আহ্বানকারীর মাঝে"
        },
        "p": [
          {
            "en": "As-Sa'di gives the widest account of what calling to Allah includes: teaching the ignorant, admonishing the heedless, arguing with those upon falsehood, and making Allah beloved to His servants by recounting His blessings, generosity and mercy. He counts in urging people to take knowledge from the Book and the Sunnah, good character, kindness to all people, ties of kinship, honouring parents, and admonition suited to seasons and calamities. Ma'arif al-Qur'an adds that the call may be by the spoken word, by writing or by any other means.",
            "bn": "আল্লাহর দিকে ডাকার মধ্যে কী কী পড়ে, তার সবচেয়ে বিস্তৃত বিবরণ দেন সা'দী। অজ্ঞকে শেখানো, গাফেলকে নসীহত করা, বাতিলপন্থীর সাথে যুক্তিতর্ক করা। আল্লাহর নিয়ামত, তাঁর দানশীলতা ও রহমতের কথা শুনিয়ে বান্দাদের কাছে তাঁকে প্রিয় করে তোলা। কিতাব ও সুন্নাহ থেকে ইলম নিতে উৎসাহ দেওয়া, উত্তম চরিত্র, সব মানুষের প্রতি সদাচার, আত্মীয়তার বন্ধন রক্ষা, মা-বাবার সাথে সদ্ব্যবহার, আর উপলক্ষ ও বিপদের সময় অবস্থা বুঝে নসীহত। এগুলোও তিনি এর মধ্যে গণনা করেন। মাআরিফুল কুরআন যোগ করে, ডাকা যায় মুখের কথায়, লেখায় বা অন্য যে কোনো উপায়ে।"
          },
          {
            "en": "One item on as-Sa'di's list is meeting the wrongdoer with kindness, and that is where the next verse goes: 41:34 tells the caller to repel evil with what is better, and 41:35 says that only the patient and the greatly fortunate are granted it. The Muyassar draws its own point from 41:33: the verse urges calling to Allah and shows the merit of scholars who call to Him upon clear insight.",
            "bn": "সা'দীর তালিকার একটি জিনিস হলো, যে মন্দ আচরণ করে তার সাথে সদাচার করা। পরের আয়াত ঠিক সেদিকেই যায়। ৪১:৩৪ আয়াত আহ্বানকারীকে বলে, মন্দকে প্রতিহত করো যা উত্তম তা দিয়ে। আর ৪১:৩৫ আয়াত বলে, এ গুণ পায় কেবল ধৈর্যশীলরা আর মহা ভাগ্যবানরা। মুয়াসসার ৪১:৩৩ আয়াত থেকে নিজস্ব একটি শিক্ষা টানে: আয়াতটি আল্লাহর দিকে ডাকতে উৎসাহ দেয়, আর দেখায় সেই আলিমদের মর্যাদা, যাঁরা সুস্পষ্ট জ্ঞানের ভিত্তিতে তাঁর দিকে ডাকেন।"
          },
          {
            "en": "As-Sa'di ends with ranks. This rank in full, he says, belongs to the siddiqin, who perfected themselves and others and inherited fully from the messengers; the worst in speech are those who call to the paths of misguidance. Between the two lie ranks only Allah knows, and he closes with 6:132: for all there are degrees from what they did. At-Tabari and Ibn Kathir both carry al-Hasan's words on the verse: he answered Allah's call, called people to what he had answered, did good in answering, and said I am of the Muslims. In al-Hasan's telling, the answering comes first.",
            "bn": "সা'দী শেষ করেন স্তরের কথা বলে। তাঁর মতে এ মর্যাদার পূর্ণতা সিদ্দীকদের, যাঁরা নিজেদের ও অন্যদের পূর্ণ করার চেষ্টা করেছেন এবং রাসূলদের উত্তরাধিকার পুরোপুরি পেয়েছেন। আর কথায় সবচেয়ে নিকৃষ্ট তারা, যারা গোমরাহির পথের দিকে ডাকে। এ দুইয়ের মাঝে এমন সব স্তর আছে, যা আল্লাহ ছাড়া কেউ জানে না। শেষে তিনি আনেন ৬:১৩২ আয়াত: প্রত্যেকের জন্য তাদের আমল অনুযায়ী মর্যাদা আছে। তাবারী ও ইবন কাসীর দুজনই আয়াতটি নিয়ে হাসানের কথা আনেন: সে আল্লাহর ডাকে সাড়া দিয়েছে, যে ডাকে সাড়া দিয়েছে মানুষকে সেদিকে ডেকেছে, সাড়া দিয়ে নেক আমল করেছে, আর বলেছে আমি মুসলিমদের একজন। হাসানের বর্ণনায় সাড়া দেওয়াটাই আগে।"
          }
        ]
      }
    ]
  },
  "41:34": {
    "sections": [
      {
        "h": {
          "en": "The Verse After the Call",
          "bn": "দাওয়াতের আয়াতের ঠিক পরে"
        },
        "p": [
          {
            "en": "Wa la tastawi al-hasanatu wa la as-sayyi'ah: the good deed and the bad deed are not equal. The verse comes straight after 41:33, which asks who is better in speech than one who calls to Allah, does righteous work and says, I am of the Muslims. Ma'arif al-Qur'an marks the join: from here begin special instructions for those engaged in calling others to Allah, and their gist is not to repay evil with evil but to be patient and obliging. Ibn Kathir notes that the verse before was revealed in Makkah.",
            "bn": "ওয়া লা তাসতাওয়িল হাসানাতু ওয়া লাস সাইয়িআহ: ভালো কাজ আর মন্দ কাজ সমান নয়। আয়াতটি এসেছে ঠিক ৪১:৩৩-এর পরে। সেখানে প্রশ্ন ছিল, যে মানুষকে আল্লাহর দিকে ডাকে, নেক আমল করে আর বলে ‘আমি মুসলিমদের একজন’, কথায় তার চেয়ে উত্তম কে? মাআরিফুল কুরআন এই জোড়াটা চিনিয়ে দেয়। এখান থেকে শুরু হচ্ছে আল্লাহর দিকে আহ্বানকারীদের জন্য বিশেষ কিছু নির্দেশনা। সারকথা হলো, মন্দের বদলা মন্দ দিয়ে নয়, বরং সবর আর সদাচরণ দিয়ে। ইবন কাসীর জানান, আগের আয়াতটি মক্কায় নাযিল হয়েছিল।"
          },
          {
            "en": "At-Tabari reads the opening against the whole passage. The good deed, he says, belongs to those who said Our Lord is Allah and then stood firm (41:30), who answered their Lord's call and invited His servants to the same. The bad deed belongs to those who said, do not listen to this Qur'an and make noise over it, so that you may overcome (41:26). Their states and ranks, he concludes, are not equal before Allah. Later he restates the line more broadly: faith in Allah and obedience to Him are not equal to shirk and disobedience.",
            "bn": "তাবারী আয়াতের শুরুটা পড়েন পুরো অংশের সঙ্গে মিলিয়ে। তাঁর মতে ভালো কাজ তাদের, যারা বলেছে ‘আমাদের রব আল্লাহ’, তারপর তাতে অটল থেকেছে (৪১:৩০)। তারা রবের ডাকে সাড়া দিয়েছে, আর আল্লাহর বান্দাদেরও সেদিকে ডেকেছে। মন্দ কাজ তাদের, যারা বলেছে, এই কুরআন শুনো না, এর মাঝে হট্টগোল করো, যাতে তোমরা জিততে পারো (৪১:২৬)। তাই আল্লাহর কাছে দুই দলের অবস্থা ও মর্যাদা এক নয়, এই তাঁর উপসংহার। পরে তিনি কথাটা আরও বিস্তৃত করে বলেন: আল্লাহর প্রতি ঈমান ও তাঁর আনুগত্য আর শিরক ও নাফরমানি কখনো সমান নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Good and Bad, Variously Named",
          "bn": "ভালো-মন্দের নানা নাম"
        },
        "p": [
          {
            "en": "What the pair names, the commentators answer in two broad ways. The Muyassar keeps to the passage: the good of those who believed in Allah, kept to His law and did good to His creation, against the evil of those who disbelieved, opposed His command and harmed His creation. As-Sa'di widens it to every act. Good deeds done for Allah's pleasure and bad deeds that anger Him are not equal, nor are kindness and harm to people, not in themselves, not in their description and not in their reward. He cites 55:60: is the reward of good anything but good?",
            "bn": "এই জোড়া দিয়ে কী বোঝানো হয়েছে, তাফসীরকারদের উত্তর মোটামুটি দুই ধরনের। মুয়াসসার থাকে আশপাশের আয়াতের মধ্যেই। যারা আল্লাহর প্রতি ঈমান এনেছে, তাঁর শরীয়তে অটল থেকেছে আর তাঁর সৃষ্টির প্রতি সদাচরণ করেছে, তাদের ভালো কাজ এক দিকে। অন্য দিকে তাদের মন্দ কাজ, যারা কুফরি করেছে, তাঁর হুকুমের বিরোধিতা করেছে আর তাঁর সৃষ্টিকে কষ্ট দিয়েছে। সা'দী কথাটা ছড়িয়ে দেন সব আমলে। আল্লাহর সন্তুষ্টির জন্য নেক আমল আর তাঁকে নারাজ করে এমন গুনাহ সমান নয়। মানুষের প্রতি সদাচরণ আর দুর্ব্যবহারও সমান নয়, না নিজের সত্তায়, না গুণে, না প্রতিদানে। তিনি টেনে আনেন ৫৫:৬০: সদাচরণের প্রতিদান কি সদাচরণ ছাড়া আর কিছু?"
          },
          {
            "en": "Al-Qurtubi gathers narrower glosses side by side. From Ibn 'Abbas: the good is la ilaha illa Allah and the bad is shirk. It was also said: obedience against shirk, which he calls the first reading itself. Others said courteous tact against harshness, or pardon against taking revenge, and from 'Ali ibn Abi Talib he reports love of the Messenger's family against hatred of them. Al-Baghawi gives three pairs: patience and anger, forbearance and ignorance, pardon and wrongdoing. Ibn Kathir says only that there is a vast difference between them.",
            "bn": "কুরতুবী আরও নির্দিষ্ট ব্যাখ্যাগুলো পাশাপাশি সাজান। ইবন আব্বাস (রাঃ) থেকে: ভালো হলো লা ইলাহা ইল্লাল্লাহ, আর মন্দ হলো শিরক। কেউ বলেছেন, আনুগত্য বনাম শিরক। কুরতুবীর মতে এটা আসলে প্রথম ব্যাখ্যাটিই। অন্যদের মতে কোমল ব্যবহার বনাম রূঢ়তা, কিংবা ক্ষমা বনাম প্রতিশোধ। আলী ইবন আবী তালিব (রাঃ) থেকে তিনি আনেন: রাসূলের পরিবারকে ভালোবাসা বনাম তাঁদের প্রতি বিদ্বেষ। বাগাভী দেন তিনটি জোড়া: সবর আর রাগ, সহনশীলতা আর মূর্খতা, ক্ষমা আর অন্যায়। ইবন কাসীর শুধু বলেন, এ দুয়ের মধ্যে বিরাট ফারাক।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Second La",
          "bn": "দ্বিতীয় ‘লা’ কেন"
        },
        "p": [
          {
            "en": "The wording repeats the negative: wa la tastawi al-hasanatu wa la as-sayyi'ah, literally not equal is the good, and not the bad. Al-Farra', quoted by both al-Baghawi and al-Qurtubi, calls the second la a connective without negating force of its own, so that the sense is simply that the good and the bad are not equal. Al-Qurtubi supports it with a line of poetry that uses la the same way.",
            "bn": "আয়াতে না-বাচক শব্দটা দুবার এসেছে: ওয়া লা তাসতাওয়িল হাসানাতু ওয়া লাস সাইয়িআহ। আরবিতে ‘লা’ বসেছে ভালোর আগে, আবার মন্দের আগেও। বাগাভী ও কুরতুবী দুজনেই ফাররার মত উদ্ধৃত করেন। তাঁর মতে দ্বিতীয় ‘লা’ কেবল সংযোগের শব্দ, আলাদা করে কিছু নাকচ করে না। অর্থ দাঁড়ায় সোজা: ভালো আর মন্দ সমান নয়। কুরতুবী এর সমর্থনে একটি কবিতার চরণ আনেন, যেখানে ‘লা’ এসেছে ঠিক এভাবেই।"
          },
          {
            "en": "At-Tabari explains the repetition by logic rather than ornament. If one thing is not equal to another, the other is not equal to it either, so la can attach to each side, and the sentence would be correct without the second la too. He reports a Basran grammarian who called it extra, for emphasis, citing 57:29 and the oaths of 75:1 and 75:2, and others who rejected that analysis of those verses. At-Tabari records the dispute; either analysis leaves the meaning unchanged.",
            "bn": "তাবারী পুনরাবৃত্তিটা ব্যাখ্যা করেন যুক্তি দিয়ে, অলংকার দিয়ে নয়। একটা জিনিস অন্যটার সমান না হলে অন্যটাও প্রথমটার সমান নয়। তাই ‘লা’ দুই দিকেই বসতে পারে। আবার দ্বিতীয় ‘লা’ না থাকলেও বাক্যটা শুদ্ধই থাকত। বসরার এক ব্যাকরণবিদের মত তিনি উল্লেখ করেন, যিনি একে বাড়তি বলেছেন, জোর দেওয়ার জন্য। তিনি প্রমাণ হিসেবে আনেন ৫৭:২৯, আর ৭৫:১ ও ৭৫:২-এর কসম। অন্য কেউ কেউ ওই আয়াতগুলোর এমন বিশ্লেষণ মানেননি। তাবারী মতভেদটা লিখে রাখেন। তবে যে বিশ্লেষণই নেওয়া হোক, অর্থ একই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Pushing Back With Better",
          "bn": "উত্তম দিয়ে ঠেকানো"
        },
        "p": [
          {
            "en": "Then the command: idfa' billati hiya ahsan, repel with that which is better. At-Tabari reads it as addressed to the Prophet ﷺ: repel, Muhammad, the ignorance of whoever acts ignorantly towards you with your forbearance, the wrong of whoever wrongs you with your pardon, and the hurt you meet from them with your patience. He adds that the people of interpretation said much the same, though they differed in its detail. The Muyassar also has the Messenger addressed: repel whoever harms you with your pardon, forbearance and kindness.",
            "bn": "তারপর আদেশ: ইদফা' বিল্লাতী হিয়া আহসান, যা উত্তম তা দিয়ে প্রতিহত করো। তাবারীর মতে কথাটা নবী ﷺ-কে বলা। হে মুহাম্মাদ, যে তোমার সঙ্গে মূর্খের মতো আচরণ করে, তোমার সহনশীলতা দিয়ে তার মূর্খতা ঠেকাও। যে অন্যায় করে, তোমার ক্ষমা দিয়ে তার অন্যায় ঠেকাও। আর তাদের দিক থেকে যে কষ্ট আসে, তা ঠেকাও তোমার সবর দিয়ে। তিনি যোগ করেন, তাফসীরকারেরা খুঁটিনাটিতে ভিন্নমত রাখলেও মোটামুটি এ কথাই বলেছেন। মুয়াসসারেও সম্বোধন রাসূলকে: যে তোমাকে কষ্ট দেয়, তাকে তোমার ক্ষমা, সহনশীলতা ও সদাচরণ দিয়ে ঠেকাও।"
          },
          {
            "en": "The report most of these commentaries carry is from Ibn 'Abbas, through 'Ali ibn Abi Talhah: Allah commanded the believers to be patient at anger, and forbearing and forgiving at wrongdoing; when they do so, Allah protects them from Shaytan and their enemy yields to them, as though he were a close friend. At-Tabari gives it with its chain, al-Baghawi and al-Qurtubi more briefly, Ibn Kathir in English under 41:35, and Ma'arif al-Qur'an through Tafsir Mazhari.",
            "bn": "এখানকার বেশির ভাগ তাফসীরে যে বর্ণনা আছে, তা আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে। আল্লাহ মুমিনদের আদেশ দিয়েছেন রাগের সময় সবর করতে, আর অন্যায়ের সময় সহনশীল হতে ও ক্ষমা করতে। তারা এমন করলে আল্লাহ তাদের শয়তান থেকে রক্ষা করেন, আর শত্রু তাদের কাছে নত হয়, যেন সে অন্তরঙ্গ বন্ধু। তাবারী এটা পুরো সনদসহ আনেন। বাগাভী ও কুরতুবী আনেন সংক্ষেপে, ইবন কাসীর ইংরেজি সংস্করণে ৪১:৩৫-এর আলোচনায়, আর মাআরিফুল কুরআন তাফসীরে মাযহারীর বরাতে।"
          },
          {
            "en": "As-Sa'di calls this a special kind of goodness with a large place: goodness to the one who wronged you, above all someone with a great right over you, such as relatives and companions. If he cuts you off, keep the tie; if he wrongs you, pardon him; if he speaks against you, absent or present, do not answer in kind but forgive and speak gently. If he shuns you, sweeten your words and offer him your greeting. Ma'arif al-Qur'an adds a gradation: not repaying evil and forgiving is good, but doing the wrongdoer some good after forgiving him is far better.",
            "bn": "সা'দী একে বলেন বিশেষ এক সদাচরণ, যার মর্যাদা অনেক বড়। তা হলো যে আপনার সঙ্গে খারাপ করেছে, তার সঙ্গে ভালো করা। বিশেষ করে এমন কেউ, আপনার ওপর যার বড় হক আছে, যেমন আত্মীয়স্বজন ও সঙ্গী-সাথী। সে সম্পর্ক ছিন্ন করলে আপনি জুড়ে রাখুন। সে জুলুম করলে মাফ করে দিন। আড়ালে বা সামনে আপনার নামে কিছু বললে পাল্টা জবাব না দিয়ে ক্ষমা করুন, নরম কথা বলুন। সে কথা বন্ধ করে দূরে সরে গেলে আপনি মিষ্টি করে কথা বলুন, সালাম দিন। মাআরিফুল কুরআন একটা ধাপ দেখায়। মন্দের বদলা না নিয়ে ক্ষমা করা ভালো, তবে ক্ষমার পর মন্দকারীর কিছু উপকার করা তার চেয়ে অনেক উত্তম।"
          }
        ]
      },
      {
        "h": {
          "en": "A Greeting, a Prayer, a Hand",
          "bn": "সালাম, দোয়া আর করমর্দন"
        },
        "p": [
          {
            "en": "A second line of interpretation makes the better thing concrete. At-Tabari, under 'others said', reports from 'Ata' that it means the greeting of peace, and from Mujahid: saying peace be upon you when you meet him. Al-Qurtubi gives the same from both, for the one who is hostile to you. He also reports from Ibn 'Abbas the man who is reviled and answers: if you are truthful, may Allah forgive me, and if you are lying, may Allah forgive you. A report, he adds, has Abu Bakr say this to a man who spoke ill of him, and Ma'arif al-Qur'an repeats it.",
            "bn": "ব্যাখ্যার আরেকটি ধারা ‘উত্তম’ জিনিসটাকে হাতে-কলমে দেখায়। তাবারী ‘অন্যরা বলেছেন’ বলে আতা থেকে আনেন: এর মানে সালাম। আর মুজাহিদ থেকে: দেখা হলে তাকে ‘আসসালামু আলাইকুম’ বলা। কুরতুবীও দুজন থেকে একই কথা আনেন, আর বলেন এ সালাম তার জন্য, যে আপনার সঙ্গে শত্রুতা করে। তিনি ইবন আব্বাস (রাঃ) থেকে আরও আনেন এক লোকের কথা, যাকে গালি দেওয়া হলে সে বলে: তুমি সত্য বলে থাকলে আল্লাহ আমাকে মাফ করুন, আর মিথ্যা বলে থাকলে আল্লাহ তোমাকে মাফ করুন। কুরতুবী জানান, এক বর্ণনায় আবু বকর (রাঃ) তাঁর নিন্দা করা এক লোককে ঠিক এ কথাই বলেছিলেন। মাআরিফুল কুরআনও ঘটনাটি উল্লেখ করে।"
          },
          {
            "en": "Al-Qurtubi adds a third reading from Ibn al-'Arabi's Ahkam: the handshake, with the report, shake hands and rancour leaves. He narrates a debate. Malik did not favour it; Sufyan cited the Prophet ﷺ shaking hands with Ja'far on his return from Abyssinia, and when Malik called that a special case, Sufyan answered that whatever applied to the Prophet ﷺ in a particular case applies to us, and whatever applied generally applies to us. Al-Qurtubi then notes that Malik is also reported to have permitted it, as a body of scholars did.",
            "bn": "কুরতুবী ইবনুল আরাবীর আহকাম থেকে তৃতীয় একটি ব্যাখ্যা আনেন: করমর্দন। সঙ্গে একটি বর্ণনা: পরস্পর হাত মেলাও, মনের বিদ্বেষ দূর হবে। তারপর তিনি একটি বিতর্কের কথা বলেন। ইমাম মালিক করমর্দন পছন্দ করতেন না। সুফিয়ান প্রমাণ দিলেন, জাফর (রাঃ) হাবশা থেকে ফিরলে নবী ﷺ তাঁর সঙ্গে হাত মিলিয়েছিলেন। মালিক বললেন, ওটা ছিল বিশেষ ঘটনা। সুফিয়ান জবাব দিলেন, নবী ﷺ-এর বিশেষ ক্ষেত্রে যা প্রযোজ্য, আমাদের বেলায়ও তা-ই, আর সাধারণ ক্ষেত্রে যা প্রযোজ্য, তাও আমাদের বেলায়। কুরতুবী পরে জানান, মালিক থেকে করমর্দন জায়েয হওয়ার মতও বর্ণিত আছে, আর একদল আলিমও সে মতের।"
          },
          {
            "en": "For handshaking among the Companions, al-Qurtubi cites a report from Qatadah through Anas and calls it sahih. It is in Sahih al-Bukhari (6263): Narrated Qatada: I asked Anas, 'Was it a custom of the companions of the Prophet (ﷺ) to shake hands with one another?' He said, 'Yes.' It speaks of handshaking in general, and al-Qurtubi brings it for that one reading; it is not a report about this verse. None of the commentaries fetched here attaches to the verse a Prophetic saying on answering wrong with good.",
            "bn": "সাহাবীদের মধ্যে করমর্দনের প্রমাণে কুরতুবী কাতাদা থেকে আনাস (রাঃ)-এর সূত্রে একটি বর্ণনা আনেন এবং একে সহীহ বলেন। এটি সহীহ বুখারীতে আছে (৬২৬৩): কাতাদা বলেন, আমি আনাসকে জিজ্ঞেস করলাম, নবী ﷺ-এর সাহাবীদের মধ্যে কি পরস্পর হাত মেলানোর প্রচলন ছিল? তিনি বললেন, হ্যাঁ। বর্ণনাটি সাধারণভাবে করমর্দন নিয়ে। কুরতুবী একে এনেছেন কেবল ওই একটি ব্যাখ্যার সমর্থনে, এটি এ আয়াত সম্পর্কে কোনো বর্ণনা নয়। এখানে সংগৃহীত কোনো তাফসীর মন্দের জবাবে ভালো করা নিয়ে নবী ﷺ-এর কোনো বাণী এ আয়াতের সঙ্গে যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "As Though Close Kin",
          "bn": "যেন আপন আত্মীয়"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the command as: whoever wrongs you, repel him by treating him well, and he quotes 'Umar: you have never punished whoever disobeyed Allah concerning you with anything like obeying Allah concerning him. Then the result, fa-idha alladhi baynaka wa baynahu 'adawatun ka-annahu waliyyun hamim. When you do good to whoever did you wrong, Ibn Kathir explains, that good leads him to sincere friendship, love and tenderness towards you, until he becomes as though a close friend, near to you in compassion and kindness.",
            "bn": "ইবন কাসীর আদেশটা পড়েন এভাবে: কেউ আপনার সঙ্গে খারাপ করলে তার সঙ্গে ভালো ব্যবহার করে তাকে ঠেকান। সঙ্গে উমর (রাঃ)-এর কথা: আপনার ব্যাপারে যে আল্লাহর নাফরমানি করেছে, তার ব্যাপারে আপনি আল্লাহর আনুগত্য করলেন, এর চেয়ে বড় শাস্তি তাকে আর দিতে পারবেন না। তারপর ফলাফল: ফা-ইযাল্লাযী বাইনাকা ওয়া বাইনাহু আদাওয়াতুন কাআন্নাহু ওয়ালিয়্যুন হামীম। ইবন কাসীরের ব্যাখ্যায়, মন্দকারীর সঙ্গে ভালো করলে সেই ভালোই তাকে টেনে আনে আপনার সঙ্গে খাঁটি সম্পর্কে, ভালোবাসায় আর মমতায়। শেষে সে হয়ে যায় যেন অন্তরঙ্গ বন্ধু, আপনার প্রতি দয়া ও সদাচরণে একেবারে কাছের মানুষ।"
          },
          {
            "en": "On hamim the commentaries agree on nearness. At-Tabari glosses hamim as qarib, near, and pictures the former enemy, through his gentleness and goodness to you, as though he were a protector from your own cousins, close to you in lineage. He cites Qatadah: as though a near protector. The Muyassar and as-Sa'di both say as though near and compassionate; al-Baghawi says like the friend and the relative; al-Qurtubi says a near friend. Al-Baghawi also names the step before it: when you do this, your enemy yields to you.",
            "bn": "হামীম শব্দের অর্থে তাফসীরগুলো একমত, এর মূলে আছে নৈকট্য। তাবারী বলেন, হামীম মানে নিকটজন। তাঁর ছবিতে সাবেক শত্রু তার কোমলতা আর সদাচরণে আপনার কাছে হয়ে ওঠে যেন চাচাতো ভাইদের কেউ, বংশে আপনার একেবারে আপন অভিভাবক। তিনি কাতাদা থেকে আনেন: যেন কাছের অভিভাবক। মুয়াসসার ও সা'দী দুজনেই বলেন, যেন নিকটজন ও দরদি। বাগাভীর ভাষায়, বন্ধু ও আত্মীয়ের মতো। কুরতুবীর ভাষায়, কাছের বন্ধু। বাগাভী এর আগের ধাপটাও বলে দেন: আপনি এমন করলে আপনার শত্রু আপনার কাছে নত হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Names in the Reports",
          "bn": "বর্ণনায় দুটি নাম"
        },
        "p": [
          {
            "en": "Two of the commentaries carry reports on whom the verse concerned. Al-Baghawi cites Muqatil ibn Hayyan: it came down about Abu Sufyan ibn Harb, who softened towards the Muslims after fierce hostility through the marriage tie between him and the Prophet ﷺ, then became Muslim, a protector through Islam and near through kinship. Al-Qurtubi gives the same from Muqatil, adding that he used to harm the Prophet ﷺ. Al-Qurtubi then reports, from al-Mawardi, that it was also said to concern Abu Jahl ibn Hisham, and that Allah commanded patience with him and overlooking his harm.",
            "bn": "কার প্রসঙ্গে আয়াতটি, এ নিয়ে দুটি তাফসীরে বর্ণনা আছে। বাগাভী মুকাতিল ইবন হাইয়ান থেকে আনেন: আয়াতটি নাযিল হয়েছে আবু সুফিয়ান ইবন হারব (রাঃ)-এর ব্যাপারে। প্রচণ্ড শত্রুতার পর নবী ﷺ-এর সঙ্গে বৈবাহিক আত্মীয়তার সূত্রে তিনি মুসলিমদের প্রতি নরম হন। তারপর ইসলাম গ্রহণ করেন। ইসলামের সূত্রে হলেন অভিভাবক, আর আত্মীয়তার সূত্রে আপনজন। কুরতুবীও মুকাতিল থেকে একই কথা আনেন, সঙ্গে যোগ করেন যে তিনি নবী ﷺ-কে কষ্ট দিতেন। এরপর কুরতুবী মাওয়ার্দীর বরাতে জানান, কারও মতে আয়াতটি আবু জাহল ইবন হিশামের প্রসঙ্গে, আর আল্লাহ তার ব্যাপারে সবর ও উপেক্ষা করার আদেশ দিয়েছিলেন।"
          },
          {
            "en": "Al-Qurtubi weighs the two and calls the first, given by ath-Tha'labi and al-Qushayri, the more apparent, because of the verse's own words about enmity turning into friendship. These are reports the two commentators carry under Muqatil's and al-Mawardi's names; at-Tabari, Ibn Kathir and as-Sa'di give no occasion at all. The names describe what the reports describe, about people of that time. The verse licenses nothing against any living person or community, and it names no one.",
            "bn": "কুরতুবী দুটোকে মেপে দেখেন। সা'লাবী ও কুশাইরীর আনা প্রথম বর্ণনাটিকেই তিনি বেশি স্পষ্ট বলেন, কারণ আয়াত নিজেই শত্রুতা বন্ধুত্বে বদলে যাওয়ার কথা বলছে। মনে রাখা দরকার, এগুলো ওই দুই তাফসীরকারের আনা বর্ণনা, মুকাতিল ও মাওয়ার্দীর নামে। তাবারী, ইবন কাসীর ও সা'দী নাযিলের কোনো উপলক্ষই উল্লেখ করেননি। নাম দুটি কেবল সে যুগের মানুষের ব্যাপারে বর্ণনার কথাই বলে। আয়াতটি কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না, আর এতে কারও নামও নেই।"
          },
          {
            "en": "Al-Qurtubi also opens his comment on idfa' with a claim of abrogation: it was abrogated by the verse of the sword, and what remains of it as recommended is good companionship, bearing with others and overlooking faults. Further on he adds, under it was said, that this was before the command to fight. The other commentaries fetched here, at-Tabari, Ibn Kathir, as-Sa'di, al-Baghawi and the Muyassar, mention no abrogation and explain the command as it stands. The difference is recorded here as theirs.",
            "bn": "ইদফা' শব্দের আলোচনা কুরতুবী শুরু করেন রহিত হওয়ার একটি দাবি দিয়ে। তাঁর ভাষায়, তরবারির আয়াত একে রহিত করেছে, আর এর যে অংশ মুস্তাহাব হিসেবে টিকে আছে তা হলো সুন্দর মেলামেশা, সহ্য করা আর দোষ এড়িয়ে যাওয়া। আরেকটু পরে তিনি ‘বলা হয়েছে’ বলে আনেন, এটা যুদ্ধের আদেশ আসার আগের কথা। এখানে সংগৃহীত বাকি তাফসীরগুলো, অর্থাৎ তাবারী, ইবন কাসীর, সা'দী, বাগাভী ও মুয়াসসার, রহিত হওয়ার কোনো কথা বলেননি। তাঁরা আদেশটির ব্যাখ্যা দিয়েছেন যেমন আছে তেমনভাবেই। পার্থক্যটা তাঁদের, আর তা তাঁদের নামেই এখানে রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Patience, a Portion, a Refuge",
          "bn": "সবর, সৌভাগ্য আর আশ্রয়"
        },
        "p": [
          {
            "en": "41:35 follows: none is granted it except those who are patient, and none is granted it except one with a great portion. Ibn Kathir explains that no one accepts this counsel and acts on it except those able to be patient in it, since it is hard for people. The great portion, he says, is a large share of happiness in this world and the next. The Muyassar says the same and names what the patience is for: hardships and harm, and holding oneself to what Allah loves.",
            "bn": "এরপর ৪১:৩৫: এ গুণ কেবল তারাই পায় যারা সবর করে, আর কেবল সে-ই পায় যার ভাগ্য বড়। ইবন কাসীর বলেন, এ উপদেশ মেনে নিয়ে তা অনুযায়ী চলে কেবল তারাই, যারা এতে সবর ধরে রাখতে পারে। কারণ মানুষের জন্য কাজটা কঠিন। বড় ভাগ্য বলতে তিনি বোঝান দুনিয়া ও আখিরাতে সুখের বড় অংশ। মুয়াসসারও একই কথা বলে, আর জানিয়ে দেয় সবরটা কিসের ওপর: অপছন্দের বিষয় আর কষ্টের ওপর, এবং নিজেকে আল্লাহর পছন্দের পথে ধরে রাখার ওপর।"
          },
          {
            "en": "41:36 then turns to the provocation: if an incitement from Shaytan stirs you, seek refuge in Allah. Ibn Kathir draws a contrast. A devil among men may be won over by kind treatment, but a devil among the jinn, when he whispers, can only be met by seeking refuge with the Creator who gave him power over you. He notes that the Qur'an pairs these commands in only two other places: 7:199 and 7:200, and 23:96 to 23:98.",
            "bn": "তারপর ৪১:৩৬ আসে উসকানির প্রসঙ্গে: শয়তানের পক্ষ থেকে কোনো প্ররোচনা আপনাকে নাড়া দিলে আল্লাহর আশ্রয় চান। ইবন কাসীর এখানে একটা পার্থক্য দেখান। মানুষ-শয়তানকে ভালো ব্যবহার দিয়ে বশে আনা যেতে পারে। কিন্তু জিন-শয়তান যখন কুমন্ত্রণা দেয়, তখন একমাত্র উপায় সেই স্রষ্টার আশ্রয় চাওয়া, যিনি তাকে আপনার ওপর ক্ষমতা দিয়েছেন। তিনি জানান, এ দুই আদেশ কুরআনে একসঙ্গে এসেছে আর মাত্র দুই জায়গায়: ৭:১৯৯ ও ৭:২০০-তে, আর ২৩:৯৬ থেকে ২৩:৯৮-এ।"
          },
          {
            "en": "Al-Qurtubi closes with a scene. A man reviled Qanbar, the freed servant of 'Ali ibn Abi Talib, and 'Ali called out: Qanbar, leave the one who reviles you and pay him no heed; you will please the Most Merciful, anger Shaytan and punish your reviler, for a fool is punished by nothing like silence. Between that silence, as-Sa'di's greeting offered to a relative who shuns you, and Ibn 'Abbas's patience at anger, the commentators leave a range of better answers, and 41:35 is frank that each one takes patience.",
            "bn": "কুরতুবী শেষ করেন একটি ঘটনা দিয়ে। এক লোক আলী ইবন আবী তালিব (রাঃ)-এর আযাদকৃত গোলাম কাম্বারকে গালি দিল। আলী (রাঃ) ডেকে বললেন: কাম্বার, যে তোমাকে গালি দিচ্ছে তাকে ছেড়ে দাও, তার দিকে মন দিয়ো না। এতে দয়াময় খুশি হবেন, শয়তান নারাজ হবে, আর গালিদাতাও শাস্তি পাবে। কারণ মূর্খকে চুপ থাকার চেয়ে বড় শাস্তি আর কিছু দিয়ে দেওয়া যায় না। ওই নীরবতা, দূরে সরে যাওয়া আত্মীয়কে সা'দীর পরামর্শমতো সালাম দেওয়া, আর রাগের মুহূর্তে ইবন আব্বাস (রাঃ)-এর বলা সবর। তাফসীরকারেরা উত্তম জবাবের এমন অনেক রূপ রেখে গেছেন। আর ৪১:৩৫ খোলাখুলিই বলে দেয়, প্রতিটির জন্য সবর লাগে।"
          }
        ]
      }
    ]
  },
  "41:35": {
    "sections": [
      {
        "h": {
          "en": "Eleven Words on the Cost",
          "bn": "এগারো শব্দে দামের কথা"
        },
        "p": [
          {
            "en": "Wa ma yulaqqaha illa alladhina sabaru, wa ma yulaqqaha illa dhu hazzin 'azim: none is granted it except those who were patient, and none is granted it except the owner of a great portion. The verse is eleven Arabic words long, and it answers the verse before it. 41:34 has just said that the good deed and the bad are not equal, told the reader to repel the bad with what is better, and promised that an enemy may then become as though a close friend. Here the Qur'an names who actually manages that.",
            "bn": "ওয়া মা ইউলাক্কাহা ইল্লাল্লাযীনা সাবারু, ওয়া মা ইউলাক্কাহা ইল্লা যূ হাযযিন আযীম: এ গুণ কেবল তারাই পায় যারা ধৈর্য ধরেছে, আর এ গুণ কেবল সে-ই পায় যে মহা ভাগ্যবান। আরবিতে আয়াতটি মাত্র ১১টি শব্দের, আর এটি আগের আয়াতেরই জের। ৪১:৩৪ সবে বলেছে, ভালো আর মন্দ সমান নয়। সেখানে আদেশ এসেছে মন্দকে উত্তম দিয়ে ঠেকাতে, আর আশ্বাস এসেছে যে তখন শত্রুও যেন অন্তরঙ্গ বন্ধু হয়ে যাবে। কাজটা আসলে কারা পারে, এ আয়াত সেটাই জানিয়ে দেয়।"
          },
          {
            "en": "Both halves open with the same words, wa ma yulaqqaha illa, and each closes on a different condition. The first names a practice, patience, and puts it in a past-tense verb: those who have been patient. The second names something possessed, a great hazz, a portion or share. None of the commentaries fetched here remarks on the repetition as such; read plainly, it sets effort and endowment side by side without ranking them. The next verse, 41:36, turns to the prompting of Shaytan and the refuge from it.",
            "bn": "দুই অংশই শুরু হয় একই কথায়, ওয়া মা ইউলাক্কাহা ইল্লা, তবে শেষ হয় দুই আলাদা শর্তে। প্রথম শর্ত একটি চর্চা, ধৈর্য। ক্রিয়াটিও অতীতের: যারা ধৈর্য ধরে এসেছে। দ্বিতীয় শর্ত এমন কিছু যা মানুষের থাকে, এক বিরাট হাযয, মানে ভাগ বা অংশ। এখানে আনা তাফসীরগুলোর কোনোটিই এ পুনরাবৃত্তি নিয়ে আলাদা মন্তব্য করেনি। সাদা চোখে পড়লে দেখা যায়, আয়াতটি চেষ্টা আর প্রাপ্তিকে পাশাপাশি রেখেছে, কোনোটিকে আগে-পিছে করেনি। পরের আয়াত, ৪১:৩৬, চলে যায় শয়তানের উসকানি আর তা থেকে আশ্রয় চাওয়ার কথায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Given, or Taken Up?",
          "bn": "দেওয়া হয়, নাকি নিতে হয়?"
        },
        "p": [
          {
            "en": "The verb yulaqqa is passive: a person is made to receive something, and the verb leaves the giver unnamed. The commentators fill in that receiving in different ways. At-Tabari's paraphrase opens with yu'ta, is given: none is given the repelling of the bad deed by the good except those who were patient for Allah. The Muyassar and as-Sa'di both use yuwaffaq: none is granted success in, or enabled to, this praiseworthy trait except the patient. On both readings the trait is something that comes to a person.",
            "bn": "ইউলাক্কা ক্রিয়ার গড়নটাই এমন যে মানুষ এখানে নিজে নেয় না, তাকে দেওয়া হয়। আর কে দিচ্ছেন, ক্রিয়াটি তা বলে না। এই পাওয়াটাকে তাফসীরকারেরা একাধিকভাবে খুলে বলেন। তাবারীর ব্যাখ্যা শুরু হয় ইউ'তা দিয়ে, মানে দেওয়া হয়: মন্দকে ভালো দিয়ে ঠেকানোর ক্ষমতা কাউকে দেওয়া হয় না, আল্লাহর জন্য যারা ধৈর্য ধরেছে তারা ছাড়া। মুয়াসসার ও সা'দী দুজনেই বলেন ইউওয়াফফাক: এই প্রশংসনীয় গুণের তাওফীক কেউ পায় না, ধৈর্যশীলেরা ছাড়া। দুই ব্যাখ্যাতেই গুণটি মানুষের কাছে আসে দান হয়ে।"
          },
          {
            "en": "Ibn Kathir explains the same verb from the receiver's side. None accepts this counsel and acts on it, he says, except one who has been patient in it, since it is hard on souls. Here the verse is a piece of advice that reaches everyone who hears it, and what differs is who takes it up. The commentaries do not set the two framings against each other, and neither does this article: a trait that is given, in at-Tabari, the Muyassar and as-Sa'di, and a counsel that is accepted, in Ibn Kathir.",
            "bn": "ইবন কাসীর একই ক্রিয়া ব্যাখ্যা করেন গ্রহীতার দিক থেকে। তাঁর ভাষায়, এই উপদেশ কেউ গ্রহণ করে না, মেনেও চলে না, যে এতে ধৈর্য ধরেছে সে ছাড়া, কারণ কাজটি মনের উপর ভারী। এ ব্যাখ্যায় আয়াতটি এক উপদেশ, যা প্রত্যেক শ্রোতার কানে পৌঁছায়। তফাত হয় কে তা তুলে নেয় তাতে। দুই ব্যাখ্যাকে তাফসীরগুলো মুখোমুখি দাঁড় করায় না, এ লেখাও করবে না। তাবারী, মুয়াসসার ও সা'দীর কাছে এটি দেওয়া গুণ, আর ইবন কাসীরের কাছে গ্রহণ করা উপদেশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Yulaqqaha, Not Yulaqqahu",
          "bn": "ইউলাক্কাহু নয় কেন"
        },
        "p": [
          {
            "en": "Yulaqqaha ends in -ha, a feminine pronoun, and at-Tabari stops on it. The verse said yulaqqaha and not yulaqqahu, he notes, because the meaning of the sentence is: none receives this fa'la, this deed, of repelling the bad deed with what is better. The pronoun looks back, in other words, to a feminine word for the deed, understood though not spoken. Al-Baghawi supplies a different feminine noun with the same content: none receives this khasla, this trait, and the trait is repelling the bad with the good.",
            "bn": "ইউলাক্কাহা শব্দের শেষে আছে 'হা', যা স্ত্রীলিঙ্গ সর্বনাম। তাবারী এখানে থেমে ব্যাখ্যা দেন। আয়াতে ইউলাক্কাহা বলা হয়েছে, ইউলাক্কাহু নয়, কারণ বাক্যের অর্থ হল: মন্দকে উত্তম দিয়ে ঠেকানোর এই ফা'লা, অর্থাৎ এই কাজটি কেউ পায় না। মানে সর্বনামটি ফিরে যায় কাজ বোঝানো এক স্ত্রীলিঙ্গ শব্দের দিকে, যা উহ্য, মুখে বলা হয়নি। বাগাভী একই বক্তব্যে অন্য একটি স্ত্রীলিঙ্গ শব্দ বসান: এই খাসলা, অর্থাৎ এই গুণ কেউ পায় না। আর গুণটি হল মন্দকে ভালো দিয়ে ঠেকানো।"
          },
          {
            "en": "Al-Qurtubi joins the two words: none receives this noble deed and this honourable trait except those who were patient. The Muyassar and as-Sa'di speak of this praiseworthy trait. Then al-Qurtubi records a second reading under it was said: the pronoun refers to the Garden, so that none receives the Garden except the patient. He does not dismiss it, and adds that the meaning is close. Two referents therefore stand in the commentaries, the deed commanded in 41:34 or the Garden itself, and the commentaries leave both standing.",
            "bn": "কুরতুবী দুটো শব্দই একসঙ্গে আনেন: এই মহৎ কাজ ও এই সম্মানিত গুণ কেউ পায় না, ধৈর্যশীলেরা ছাড়া। মুয়াসসার ও সা'দী বলেন এই প্রশংসনীয় গুণের কথা। এরপর কুরতুবী 'বলা হয়' কথাটি জুড়ে দ্বিতীয় এক মত আনেন: সর্বনামটি জান্নাতকে বোঝায়, অর্থাৎ জান্নাত কেউ পায় না, ধৈর্যশীলেরা ছাড়া। মতটি তিনি বাতিল করেন না, বরং বলেন, অর্থ কাছাকাছি। ফলে তাফসীরে দুটি লক্ষ্যই রয়ে যায়: ৪১:৩৪-এর আদেশ করা কাজ, অথবা স্বয়ং জান্নাত। তাফসীরগুলো দুটোকেই দাঁড়িয়ে থাকতে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Patient Over What, for Whom",
          "bn": "কীসে ধৈর্য, কার জন্য"
        },
        "p": [
          {
            "en": "Alladhina sabaru, those who were patient: the commentaries agree on the virtue and differ on where it is spent. At-Tabari keeps it broad, those who were patient for Allah over things disliked and matters that are hard. The words for Allah give the patience an address, so that it is borne for Someone and not only endured. Al-Qurtubi and al-Baghawi narrow it to the situation 41:34 describes: patience in kazm al-ghayz, restraining anger, and in bearing harm, or in al-Baghawi's word, bearing what is disliked. Their reading keeps the eye on the person just wronged.",
            "bn": "আল্লাযীনা সাবারু, যারা ধৈর্য ধরেছে। গুণটি নিয়ে তাফসীরগুলো একমত, তফাত শুধু ধৈর্য কোথায় খাটে তা নিয়ে। তাবারী কথাটা প্রশস্ত রাখেন: অপ্রিয় বিষয় আর কঠিন কাজে যারা আল্লাহর জন্য ধৈর্য ধরেছে। 'আল্লাহর জন্য' কথাটি ধৈর্যকে একটা ঠিকানা দেয়। ধৈর্য তখন কেবল সয়ে যাওয়া নয়, কারও জন্য সওয়া। কুরতুবী ও বাগাভী কথাটিকে নিয়ে আসেন ৪১:৩৪-এ বলা পরিস্থিতিতে: কাযমুল গাইয, মানে রাগ গিলে ফেলায় ধৈর্য, আর কষ্ট সহ্য করায় ধৈর্য। বাগাভীর শব্দে, অপ্রিয় জিনিস সহ্য করা। তাঁদের ব্যাখ্যায় নজর থাকে সদ্য অন্যায়ের শিকার মানুষটির উপর।"
          },
          {
            "en": "The Muyassar and as-Sa'di share one sentence: they held their souls patient over what those souls dislike, and compelled them to what Allah loves. Patience in this wording runs in two directions, a restraint and a push. Holding back the reply is one half. Making oneself do the good that the soul resists is the other, and the command of 41:34, which asks for something better and not merely for silence, needs both. As-Sa'di then goes further than the Muyassar and explains why the soul resists at all.",
            "bn": "মুয়াসসার ও সা'দীর বাক্য একই: তারা নিজেদের মনকে অপছন্দের বিষয়ে ধৈর্যে বেঁধে রেখেছে, আর আল্লাহ যা ভালোবাসেন তাতে মনকে বাধ্য করেছে। এখানে ধৈর্যের দুটি দিক, এক দিকে লাগাম, অন্য দিকে ঠেলা। মুখে এসে যাওয়া জবাব আটকে রাখা অর্ধেক কাজ। মন যে ভালো কাজে বাধা দেয়, নিজেকে দিয়ে তা করিয়ে নেওয়া বাকি অর্ধেক। ৪১:৩৪-এর আদেশ শুধু চুপ থাকতে বলে না, বলে আরও ভালো কিছু দিয়ে জবাব দিতে, তাই দুটোই লাগে। এরপর সা'দী মুয়াসসারের চেয়ে এক ধাপ এগিয়ে ব্যাখ্যা করেন, মন আদৌ কেন বাধা দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Self Pulls Back",
          "bn": "মন কেন পিছিয়ে যায়"
        },
        "p": [
          {
            "en": "Souls, as-Sa'di writes, are built to meet a wrongdoer with his own wrong and not to pardon him, so how much harder is it to do him good? He does not present the difficulty as a rare flaw in some people. It is the ordinary setting of the self, the default the verse asks a person to override, and that is why the first condition is patience. The trait in 41:34 runs against the grain of the soul before it can run with it, and as-Sa'di's explanation begins by admitting that plainly.",
            "bn": "সা'দী লেখেন, মানুষের মন এমনভাবে গড়া যে অন্যায়কারীকে সে তার অন্যায় দিয়েই ফিরিয়ে দিতে চায়, ক্ষমা করতে চায় না। তাহলে তার প্রতি ভালো করা আরও কত কঠিন! এ কাঠিন্যকে তিনি কিছু মানুষের বিরল দোষ হিসেবে দেখান না। এ হল মনের স্বাভাবিক গড়ন, আর আয়াত চায় মানুষ সেই গড়নকে ডিঙিয়ে যাক। এ কারণেই প্রথম শর্ত ধৈর্য। ৪১:৩৪-এর গুণটি শুরুতে মনের স্রোতের উল্টো দিকে চলে, পরে গিয়ে স্রোতের সঙ্গে মেলে। সা'দীর ব্যাখ্যা শুরুই হয় এ কথা খোলাখুলি মেনে নিয়ে।"
          },
          {
            "en": "Then he names what changes the matter. When a person holds himself patient, obeys his Lord's command, knows how great the reward is, and understands that answering the wrongdoer in kind brings him no benefit and only makes the enmity fiercer, and that his doing good to him does not lower his own standing, the matter becomes light for him. He then does it, as-Sa'di says, with relish, finding it sweet. The list moves from obedience, to reward, to a plain reckoning of what retaliation actually achieves.",
            "bn": "তারপর তিনি বলেন, কোন কোন জিনিস পরিস্থিতি বদলে দেয়। মানুষ নিজেকে ধৈর্যে ধরে রাখে, রবের আদেশ মেনে নেয়, জানে প্রতিদান কত বিশাল। সে বোঝে, অন্যায়কারীকে একই রকম জবাব দিলে তার কোনো লাভ নেই, শত্রুতা শুধু আরও তীব্র হয়। আরও বোঝে, তার প্রতি ভালো করলে নিজের মর্যাদা কমে না। এসব যখন একসঙ্গে আসে, সা'দী বলেন, কাজটি তার কাছে হালকা হয়ে যায়। তখন সে তা করে স্বাদ নিয়ে, মিষ্টি মনে করে। তালিকাটি এগোয় আনুগত্য থেকে প্রতিদানে, তারপর প্রতিশোধে আসলে কী মেলে তার সোজা হিসাবে।"
          },
          {
            "en": "On the fear of lost standing, as-Sa'di adds a sentence in his own wording: rather, whoever humbles himself for Allah, He raises him. The commentary gives it with no source, so it is presented here as his phrasing and not as a quoted narration. Its work in his argument is clear. Someone who answers an insult with kindness may feel he has made himself small. As-Sa'di's reply is that the lowering is done for Allah, and the raising is Allah's to give.",
            "bn": "মর্যাদা হারানোর ভয় নিয়ে সা'দী নিজের ভাষায় একটি বাক্য যোগ করেন: বরং যে আল্লাহর জন্য বিনয়ী হয়, তিনি তাকে উঁচু করেন। তাফসীরে বাক্যটির কোনো সূত্র দেওয়া নেই, তাই এখানে এটি এসেছে তাঁর নিজের কথা হিসেবে, উদ্ধৃত কোনো বর্ণনা হিসেবে নয়। তাঁর যুক্তিতে বাক্যটির কাজ পরিষ্কার। অপমানের জবাবে যে দয়া দেখায়, তার মনে হতে পারে সে নিজেকে ছোট করে ফেলল। সা'দীর উত্তর: নিচু হওয়াটা আল্লাহর জন্য, আর উঁচু করার ভার আল্লাহর হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Share Across Both Lives",
          "bn": "দুই জীবন জুড়ে বড় ভাগ"
        },
        "p": [
          {
            "en": "Dhu hazzin 'azim, the owner of a great portion, is where the commentaries divide most clearly. A first line of explanation reads the portion as a share of good that covers both lives. Al-Qurtubi, citing Ibn 'Abbas, glosses it as an ample share of good. Ibn Kathir and the Muyassar both say an ample share of happiness in this world and the next. Al-Baghawi puts it as great in good and in reward. On this reading whoever answers wrong with good is fortunate already, before any reckoning, and is rewarded after it.",
            "bn": "যূ হাযযিন আযীম, মহা ভাগ্যবান। এখানে এসে তাফসীরগুলো সবচেয়ে স্পষ্টভাবে দুই ভাগ হয়ে যায়। এক ধারার ব্যাখ্যায় এই ভাগ হল কল্যাণের অংশ, যা দুই জীবনেই ছড়ানো। কুরতুবী ইবন আব্বাস (রাঃ)-এর বরাতে বলেন: কল্যাণের প্রচুর অংশ। ইবন কাসীর ও মুয়াসসার দুজনেই বলেন: দুনিয়া ও আখিরাতে সৌভাগ্যের প্রচুর অংশ। বাগাভীর ভাষায়, কল্যাণে ও সওয়াবে বিরাট। এ ব্যাখ্যায় যে মন্দের জবাব ভালো দিয়ে দেয়, হিসাবের দিনের আগেই সে সৌভাগ্যবান, আর হিসাবের পরও পুরস্কৃত।"
          },
          {
            "en": "At-Tabari's own gloss adds time: one with a great portion and a jadd, a fortune, that went before him in good deeds. The portion is something already laid down for him, a prior lot in righteous works. He supports the word with as-Suddi, who says simply: dhu jadd, one possessed of fortune. As-Sa'di gives a reason rather than a synonym. The trait is great, he says, because it is among the traits of the elite of creation, by which a servant attains elevation in this world and the next, and among the greatest traits of noble character.",
            "bn": "তাবারীর নিজের ব্যাখ্যায় যোগ হয় সময়ের মাত্রা: যার আছে বিরাট অংশ আর জাদ্দ, মানে সৌভাগ্য, যা নেক আমলে তার জন্য আগে থেকেই এগিয়ে আছে। অর্থাৎ ভাগটি তার জন্য আগেই রাখা, সৎকর্মে এক পূর্ব-বরাদ্দ। শব্দটির সমর্থনে তিনি আনেন সুদ্দীর কথা, যিনি সংক্ষেপে বলেন: যূ জাদ্দ, সৌভাগ্যের অধিকারী। সা'দী সমার্থক শব্দ না দিয়ে কারণ দেখান। গুণটি মহান, কারণ তা সৃষ্টির বিশিষ্টজনদের গুণ, যা দিয়ে বান্দা দুনিয়া ও আখিরাতে উঁচু মর্যাদা পায়। আর এটি উত্তম চরিত্রের সবচেয়ে বড় গুণগুলোর একটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Or the Garden, Named Outright",
          "bn": "নাকি সরাসরি জান্নাত"
        },
        "p": [
          {
            "en": "The other line of explanation names the portion outright: it is the Garden. At-Tabari introduces it with it was said and then lists who said it. Qatada says: the great portion is the Garden. Al-Baghawi gives Qatada's words with an explanation, that none receives the trait except one for whom the Garden has become due. Al-Qurtubi gives the same gloss from Qatada and Mujahid together, and then a sentence from al-Hasan, spoken under oath: by Allah, no portion was ever great short of the Garden.",
            "bn": "অন্য ধারার ব্যাখ্যা ভাগটির নাম সরাসরি বলে দেয়: তা হল জান্নাত। তাবারী মতটি আনেন 'বলা হয়' দিয়ে, তারপর জানান কারা তা বলেছেন। কাতাদা বলেন: মহা ভাগ হল জান্নাত। বাগাভী কাতাদার কথাটি এনে খুলে বলেন: এ গুণ কেবল সে-ই পায়, যার জন্য জান্নাত অবধারিত হয়ে গেছে। কুরতুবী একই ব্যাখ্যা আনেন কাতাদা ও মুজাহিদ দুজনের নামে। তারপর আনেন হাসানের কসম খেয়ে বলা এক বাক্য: আল্লাহর কসম, জান্নাতের চেয়ে কম কোনো ভাগ কখনো মহান হয়নি।"
          },
          {
            "en": "At-Tabari also gives, through 'Ali ibn Abi Talha, a report from Ibn 'Abbas on the whole verse: those for whom Allah has prepared the Garden. Ibn 'Abbas therefore appears on both sides of this question, in al-Qurtubi for an ample share of good and in at-Tabari for the Garden, and each is reported here as that commentator gives it. None of the commentaries weighs the two readings against each other, and this article does not choose between a share of good in both worlds and the Garden named alone.",
            "bn": "তাবারী আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে পুরো আয়াতের এক ব্যাখ্যাও আনেন: যাদের জন্য আল্লাহ জান্নাত প্রস্তুত করে রেখেছেন। ফলে এ প্রশ্নে ইবন আব্বাস (রাঃ)-কে দুই পক্ষেই পাওয়া যায়। কুরতুবীতে তিনি বলেন কল্যাণের প্রচুর অংশের কথা, তাবারীতে জান্নাতের কথা। এখানে প্রত্যেকটি এসেছে সংশ্লিষ্ট তাফসীর যেভাবে দিয়েছে সেভাবে। কোনো তাফসীরই দুই ব্যাখ্যাকে পাল্লায় তুলে মাপেনি। দুই জগতের কল্যাণের ভাগ, নাকি শুধু জান্নাত, এ লেখাও তার মীমাংসা করবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Report Without Its Chain",
          "bn": "সনদহীন একটি বর্ণনা"
        },
        "p": [
          {
            "en": "One narration about the Prophet ﷺ appears in the commentaries on this verse. At-Tabari places it after Qatada's gloss, and Qatada introduces it with dhukira lana, it was mentioned to us. It concerns a man reviling one of the Companions while the Prophet ﷺ was present, and words of the Prophet ﷺ afterwards about anger and answering back. It comes with no chain between Qatada and the event, and with no grading, so it is mentioned here only, and nothing in this article is built on it.",
            "bn": "এ আয়াতের তাফসীরে নবী ﷺ সম্পর্কে একটিমাত্র বর্ণনা পাওয়া যায়। তাবারী সেটি রাখেন কাতাদার ব্যাখ্যার পরে, আর কাতাদা তা শুরু করেন 'যুকিরা লানা' দিয়ে, মানে আমাদের কাছে উল্লেখ করা হয়েছে। বিষয়বস্তু হল, নবী ﷺ-এর উপস্থিতিতে এক লোক একজন সাহাবীকে গালি দেয়, আর পরে রাগ ও পাল্টা জবাব নিয়ে নবী ﷺ কিছু কথা বলেন। কাতাদা আর ঘটনার মাঝখানে কোনো বর্ণনাকারীর নাম নেই, কোনো মানও দেওয়া নেই। তাই এখানে শুধু উল্লেখ করা হল, এ লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "Beyond that report, none of the commentaries fetched for this verse attaches a sound Prophetic hadith to it, and none gives an occasion of revelation. The verse is read in its place, as the second half of the instruction that begins in 41:34. The Companion sayings on answering insults that these commentaries share with 41:34, such as Ibn 'Abbas's call to patience at anger, were set out in the article on that verse and are not retold here. In Ibn Kathir that saying ends with Allah protecting such people from Shaytan, which is where 41:36 picks up.",
            "bn": "এই বর্ণনা ছাড়া, এ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটিই আয়াতের সঙ্গে নবী ﷺ-এর কোনো সহীহ হাদীস যুক্ত করেনি, নাযিলের কোনো উপলক্ষও বলেনি। আয়াতটি তাই পড়া হয় নিজের জায়গায়, ৪১:৩৪-এ শুরু হওয়া নির্দেশের দ্বিতীয় অংশ হিসেবে। অপমানের জবাব নিয়ে সাহাবীদের যে কথাগুলো এ তাফসীরগুলোতে ৪১:৩৪-এর সঙ্গে মিলে যায়, যেমন রাগের সময় ধৈর্য নিয়ে ইবন আব্বাস (রাঃ)-এর উক্তি, সেগুলো ওই আয়াতের লেখায় এসে গেছে, এখানে আর বলা হল না। ইবন কাসীরে সেই উক্তি শেষ হয় এ কথায় যে আল্লাহ এমন মানুষকে শয়তান থেকে রক্ষা করেন। ৪১:৩৬ সেখান থেকেই কথা তোলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Trait, Not a Title",
          "bn": "গুণ, কোনো খেতাব নয়"
        },
        "p": [
          {
            "en": "The verse names a trait and the kind of person who receives it; it names no one. It gives nobody licence to certify a living person as the one of great portion, or to deny that portion to anyone, and the enemy who becomes as though a close friend in 41:34 is no particular individual or community. A reader who has managed one patient answer has not earned a title by it, and a reader who has failed has not been handed a verdict. The verse describes, and leaves the judging to Allah.",
            "bn": "আয়াতটি একটি গুণের কথা বলে, আর বলে কেমন মানুষ তা পায়। কারও নাম বলে না। জীবিত কাউকে মহা ভাগ্যবান বলে সনদ দেওয়ার, কিংবা কাউকে সেই ভাগ থেকে বাদ ঘোষণা করার কোনো অনুমতি এ আয়াত দেয় না। ৪১:৩৪-এ যে শত্রু অন্তরঙ্গ বন্ধুর মতো হয়ে যায়, সে-ও নির্দিষ্ট কোনো ব্যক্তি বা গোষ্ঠী নয়। যে পাঠক একবার ধৈর্য ধরে জবাব দিতে পেরেছেন, তিনি তাতে কোনো খেতাব অর্জন করেননি। আর যিনি পারেননি, তাঁর বিরুদ্ধেও কোনো রায় হয়ে যায়নি। আয়াত বর্ণনা করে, বিচারের ভার রাখে আল্লাহর হাতে।"
          },
          {
            "en": "What the commentators leave the reader with is practical. Holding the soul patient over what it dislikes, and pushing it toward what Allah loves, is the condition named first, and it can be practised in small matters long before a large wrong arrives. As-Sa'di's account suggests where to begin: weigh the reward, and look honestly at what answering in kind has achieved before. The verb that frames both conditions is passive, so whatever the portion is, a share of good or the Garden, it is received rather than seized, and what is received can be asked for.",
            "bn": "তাফসীরকারেরা পাঠকের হাতে যা রেখে যান, তা একেবারে কাজের জিনিস। অপছন্দের বিষয়ে মনকে ধৈর্যে বেঁধে রাখা আর আল্লাহ যা ভালোবাসেন সেদিকে ঠেলে দেওয়া, এটাই প্রথম শর্ত। এর চর্চা ছোটখাটো ব্যাপারেই শুরু করা যায়, বড় কোনো আঘাত আসার অনেক আগে। কোথা থেকে শুরু করবেন, সা'দীর ব্যাখ্যা তার ইঙ্গিত দেয়: প্রতিদানের হিসাব করুন, আর সৎভাবে দেখুন, আগে একই রকম জবাব দিয়ে কী পেয়েছেন। দুই শর্তকে ঘিরে থাকা ক্রিয়াটি বলে, মানুষ এখানে পায়, কেড়ে নেয় না। তাই ভাগটি কল্যাণের অংশ হোক বা জান্নাত, তা আল্লাহর কাছে চেয়ে নেওয়া যায়।"
          }
        ]
      }
    ]
  },
  "41:37": {
    "sections": [
      {
        "h": {
          "en": "From Refuge to the Sky",
          "bn": "আশ্রয় থেকে আকাশের দিকে"
        },
        "p": [
          {
            "en": "The verses just before this are about speech and conduct. 41:33 praised whoever calls to Allah and acts rightly, and 41:34 asked for evil to be pushed back with what is better. 41:36 then gave the remedy when a whisper from Satan stirs: seek refuge in Allah, the Hearing, the Knowing. Verse 37 lifts the eyes upward. Ibn Kathir opens on it by saying that Allah here alerts His creation to His immense power, that He has no equal, and that He is able to do whatever He wills.",
            "bn": "এর আগের আয়াতগুলো কথা আর আচরণ নিয়ে। ৪১:৩৩ আয়াত প্রশংসা করেছে সেই মানুষের, যে আল্লাহর দিকে ডাকে আর সৎ কাজ করে। ৪১:৩৪ আয়াত বলেছে মন্দকে উত্তম দিয়ে ঠেকাতে। তারপর ৪১:৩৬ আয়াত শয়তানের কুমন্ত্রণা জাগলে কী করতে হবে তা বলে দিয়েছে: আল্লাহর আশ্রয় চাও, তিনি সব শোনেন, সব জানেন। ৩৭ নম্বর আয়াত এবার চোখ তুলে দেয় উপরের দিকে। ইবন কাসীর এর আলোচনা শুরু করেন এ কথা বলে যে, আল্লাহ এখানে তাঁর সৃষ্টিকে নিজের বিশাল কুদরতের কথা মনে করিয়ে দিচ্ছেন। তাঁর কোনো তুলনা নেই, আর যা চান তা করতে তিনি সক্ষম।"
          },
          {
            "en": "The verse begins wa min ayatihi, and of His signs. The commentators fill the word with slightly different weight. Al-Qurtubi glosses the signs as marks that point to His oneness and His power. At-Tabari calls them Allah's proofs against His creation and His indications of His oneness and the greatness of His authority. As-Sa'di lists more: they show the perfection of His power, the reach of His will, the breadth of His rule, His mercy to His servants, and that He alone is God, without partner. Four signs are named, and then comes a command.",
            "bn": "আয়াতটি শুরু হয় ওয়া মিন আয়াতিহি দিয়ে: আর তাঁর নিদর্শনগুলোর মধ্যে। শব্দটার ওজন তাফসীরকারেরা একটু ভিন্নভাবে মাপেন। কুরতুবীর ব্যাখ্যায় এগুলো এমন আলামত, যা তাঁর একত্ব আর কুদরতের দিকে ইশারা করে। তাবারী এগুলোকে বলেন সৃষ্টির বিরুদ্ধে আল্লাহর দলিল, তাঁর একত্ব আর বিশাল ক্ষমতার প্রমাণ। সা'দী তালিকাটা আরও লম্বা করেন। এগুলো দেখায় তাঁর কুদরতের পূর্ণতা, তাঁর ইচ্ছার কার্যকারিতা, তাঁর রাজত্বের বিস্তার আর বান্দাদের প্রতি তাঁর রহমত। আরও দেখায় যে তিনিই একমাত্র ইলাহ, তাঁর কোনো শরিক নেই। চারটি নিদর্শনের নাম আসে, তারপর আসে একটি হুকুম।"
          }
        ]
      },
      {
        "h": {
          "en": "Two That Never Settle",
          "bn": "যে দুটি কখনো থামে না"
        },
        "p": [
          {
            "en": "The first pair is the night and the day. Ibn Kathir describes them as Allah creating the night with its darkness and the day with its brightness, two that follow each other in turn and never stay still. At-Tabari puts the sign in their difference and in each one taking over from the other. He then folds in words from 36:40: the sun does not catch up with the moon, nor does the night outrun the day, and each swims in its own orbit. The sign is the order as much as the light.",
            "bn": "প্রথম জোড়া রাত আর দিন। ইবন কাসীর বলেন, আল্লাহ রাতকে সৃষ্টি করেছেন তার অন্ধকার দিয়ে, আর দিনকে তার আলো দিয়ে। দুটি পালা করে একটার পর আরেকটা আসে, কোনোটাই থেমে থাকে না। তাবারী নিদর্শনটা খোঁজেন এদের ভিন্নতায়, আর একটার জায়গা আরেকটার নিয়ে নেওয়ায়। তারপর তিনি ৩৬:৪০ আয়াতের কথা জুড়ে দেন: সূর্য চাঁদকে ধরতে পারে না, রাতও দিনকে ছাড়িয়ে যেতে পারে না, প্রত্যেকে নিজ কক্ষপথে সাঁতার কাটে। তাই নিদর্শন শুধু আলো নয়, এই শৃঙ্খলাও।"
          },
          {
            "en": "As-Sa'di turns the pair toward the people who live inside it. The day carries the benefit of its light, in which servants go about their work, and the night the benefit of its darkness, in which creation grows still and rests. The sign is a provision as well as a spectacle. The Muyassar adds the frame that will matter in a moment: the alternation of night and day, and of sun and moon, is all under His subjection and His command. Nothing in the pair runs on its own authority.",
            "bn": "সা'দী জোড়াটাকে দেখেন তাদের দিক থেকে, যারা এর ভেতরে বাস করে। দিনের উপকার তার আলোয়, যেখানে বান্দারা কাজকর্ম করে। রাতের উপকার তার অন্ধকারে, যেখানে সৃষ্টি শান্ত হয়ে বিশ্রাম নেয়। ফলে নিদর্শনটা শুধু দেখার দৃশ্য নয়, জীবিকারও উপকরণ। মুয়াসসার একটা কাঠামো যোগ করে, যা একটু পরেই কাজে লাগবে। রাত-দিনের পালাবদল, সূর্য-চাঁদের আসা-যাওয়া, সবই তাঁর বশে আর তাঁর হুকুমের অধীনে। এ জোড়ার কোনো কিছুই নিজের ক্ষমতায় চলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Lamps That Keep the Calendar",
          "bn": "যে বাতি পঞ্জিকা ধরে রাখে"
        },
        "p": [
          {
            "en": "The second pair is the sun and the moon. Ibn Kathir dwells on the moon: its light, the stations measured out for it in its orbit, and the way its course shifts across the sky. Through the varying courses of moon and sun, he says, people know the measures of night and day, of weeks, months and years. By that the dates of rights falling due become clear, along with the times of worship and of dealings between people. The sky, read this way, is a calendar for obligations as well as a lamp.",
            "bn": "দ্বিতীয় জোড়া সূর্য আর চাঁদ। ইবন কাসীর চাঁদের কথা বিশেষ করে বলেন: তার আলো, কক্ষপথে তার জন্য মেপে রাখা মনজিলগুলো, আর আকাশে তার চলার পথের বদল। তাঁর মতে চাঁদ আর সূর্যের চলার এই ভিন্নতা থেকেই মানুষ রাত-দিন, সপ্তাহ, মাস আর বছরের হিসাব জানে। এতে স্পষ্ট হয় কখন কার হক পাওনা হলো, কখন ইবাদতের সময় আর কখন লেনদেনের। এভাবে পড়লে আকাশ শুধু বাতি নয়, দায়দায়িত্বের পঞ্জিকাও।"
          },
          {
            "en": "As-Sa'di widens the circle. The livelihoods of people cannot stand without the sun and moon, he writes, nor can their bodies, nor the bodies of their animals, and the benefits in the two are beyond counting. Then Ibn Kathir names the reason the warning comes next. Because the sun and moon are the most beautiful bodies to be seen in the upper and lower world, Allah points out that they are created things, two servants among His servants, under His compulsion and subjection. The greater the gift, the easier it is to bow to the gift.",
            "bn": "সা'দী পরিধিটা আরও বড় করেন। তিনি লেখেন, সূর্য-চাঁদ ছাড়া মানুষের জীবিকা টেকে না, তাদের শরীরও না, তাদের পশুদের শরীরও না। এ দুটিতে যত কল্যাণ, তা গুনে শেষ করা যায় না। এরপর ইবন কাসীর বলেন সতর্কবাণীটা কেন ঠিক এখানেই আসে। উপরের আর নিচের জগতে চোখে পড়া সব বস্তুর মধ্যে সূর্য আর চাঁদ সবচেয়ে সুন্দর। তাই আল্লাহ জানিয়ে দেন, এরা সৃষ্ট বস্তু, তাঁর বান্দাদের মধ্যে দুই বান্দা, তাঁর ক্ষমতা আর বশ্যতার অধীন। দান যত বড়, দানের সামনেই মাথা নুইয়ে ফেলার ঝুঁকি তত বেশি।"
          }
        ]
      },
      {
        "h": {
          "en": "They Run Because They Are Run",
          "bn": "চলে, কারণ চালানো হয়"
        },
        "p": [
          {
            "en": "La tasjudu lish-shamsi wa la lil-qamar: do not prostrate to the sun, nor to the moon. At-Tabari reads it as spoken to people at large, and he gives the reason at once. The two run in their orbit for your benefit, he says, but they run only because Allah makes them run for you, and they obey Him in their course. They have no power of their own to travel without Him moving them. Nor can they bring you any benefit or any harm by themselves.",
            "bn": "লা তাসজুদু লিশ-শামসি ওয়া লা লিল-কামার: সূর্যকে সেজদা করো না, চাঁদকেও না। তাবারী এটাকে পড়েন সাধারণভাবে সব মানুষকে বলা কথা হিসেবে, আর কারণটাও সঙ্গে সঙ্গে বলে দেন। দুটি কক্ষপথে চলে তোমাদের উপকারের জন্য, ঠিক। কিন্তু চলে কেবল এ কারণে যে আল্লাহ এদের তোমাদের জন্য চালান, আর চলার পথে এরা তাঁরই আনুগত্য করে। তিনি না চালালে নিজে নিজে চলার কোনো ক্ষমতা এদের নেই। নিজের পক্ষ থেকে তোমাদের কোনো উপকার বা ক্ষতি করার সাধ্যও নেই।"
          },
          {
            "en": "At-Tabari closes the thought with a picture. Allah subjected the two to you for your benefit and your welfare, so prostrate to Him and worship Him rather than them, for if He willed He would blot out their light and leave you bewildered in darkness, finding no path and seeing nothing. Al-Qurtubi argues the same way. Whatever the two are as creations, he says, they have no merit in themselves that would earn them worship beside Allah, because their Creator is Allah, and if He willed He would end them or put out their light.",
            "bn": "তাবারী ভাবনাটা শেষ করেন একটা ছবি দিয়ে। আল্লাহ এ দুটিকে তোমাদের উপকার আর কল্যাণের জন্য বশ করে দিয়েছেন। তাই সেজদা করো তাঁকে, ইবাদত করো তাঁর, এদের নয়। তিনি চাইলে এদের আলো মুছে দিতেন, আর তোমরা অন্ধকারে দিশেহারা হয়ে থাকতে, না পথ খুঁজে পেতে, না কিছু দেখতে। কুরতুবীর যুক্তিও একই ধারায়। তাঁর কথায়, সৃষ্টি হিসেবে এরা যা-ই হোক, নিজেদের এমন কোনো মর্যাদা নেই যার জোরে আল্লাহর পাশাপাশি ইবাদত পাওয়ার যোগ্য হবে। কারণ এদের স্রষ্টা আল্লাহ। তিনি চাইলে এদের বিলীন করে দিতেন বা এদের আলো নিভিয়ে দিতেন।"
          },
          {
            "en": "As-Sa'di compresses it into three words: the two are governed, subjected and created; the Muyassar uses two of them, governed and created. As-Sa'di then draws the general rule. Worship Him alone, for He is the great Creator, and leave the worship of every created thing, however large its body and however many its benefits, because that good does not come from the thing itself; it comes from its Creator. The warning lands on the very objects whose usefulness is plainest. What helps most is the thing most likely to be mistaken for its source.",
            "bn": "সা'দী কথাটাকে তিনটি শব্দে গুটিয়ে আনেন: এ দুটি পরিচালিত, বশীভূত আর সৃষ্ট। মুয়াসসার এর দুটি শব্দ নেয়: পরিচালিত আর সৃষ্ট। সা'দী এরপর একটা সাধারণ নিয়ম টানেন। শুধু তাঁরই ইবাদত করো, কারণ তিনিই মহান স্রষ্টা। সৃষ্ট সব কিছুর ইবাদত ছেড়ে দাও, তার আকার যত বড় আর উপকার যত বেশিই হোক। কারণ সেই কল্যাণ জিনিসটার নিজের নয়, তার স্রষ্টার পক্ষ থেকে আসে। লক্ষ করার মতো, সতর্কবাণীটা পড়েছে ঠিক সেই জিনিসগুলোর উপর, যাদের উপকার সবচেয়ে স্পষ্ট। যা সবচেয়ে বেশি কাজে লাগে, তাকেই উৎস ভেবে ভুল করার আশঙ্কা সবচেয়ে বেশি।"
          }
        ]
      },
      {
        "h": {
          "en": "One Pronoun for Four Signs",
          "bn": "চার নিদর্শনের এক সর্বনাম"
        },
        "p": [
          {
            "en": "Wasjudu lillahi alladhi khalaqahunna: and prostrate to Allah who created them. The pronoun -hunna is a feminine plural, though the nouns before it are a mixed group. At-Tabari explains both features. It is plural because what is meant is the night, the day, the sun and the moon together. It is feminine because the Arabs, speaking of plural things that are not human, often use the feminine, as in a sentence he quotes: I saw garments with 'Amr, and I took them, akhadhtuhunna, from him.",
            "bn": "ওয়াসজুদু লিল্লাহিল্লাযী খালাকাহুন্না: আর সেজদা করো আল্লাহকে, যিনি এদের সৃষ্টি করেছেন। এখানে -হুন্না সর্বনামটি স্ত্রীলিঙ্গ বহুবচন, অথচ আগের বিশেষ্যগুলো মেশানো। তাবারী দুটো দিকই ব্যাখ্যা করেন। বহুবচন, কারণ উদ্দেশ্য রাত, দিন, সূর্য আর চাঁদ, চারটি একসঙ্গে। আর স্ত্রীলিঙ্গ, কারণ মানুষ নয় এমন জিনিসের বহুবচনে আরবরা প্রায়ই স্ত্রীলিঙ্গ ব্যবহার করে। তিনি একটা নমুনা বাক্য আনেন: আমি আমরের কাছে কিছু কাপড় দেখলাম, আর সেগুলো তার কাছ থেকে নিয়ে নিলাম। এখানে 'সেগুলো' বোঝাতে আরবিতে আসে আখাযতুহুন্না।"
          },
          {
            "en": "Al-Qurtubi records three views on what the pronoun points back to: all four signs; the sun and moon alone, on the ground that two can be treated as a plural; or the sense of the word signs itself. On the form he agrees with al-Baghawi. Both say the feminine follows the pattern of the broken plural, and does not apply the usual rule of letting the masculine prevail in a mixed group, since these are not beings with reason. Either way, the verb fixes the point: He created each of them.",
            "bn": "সর্বনামটি কার দিকে ফিরছে, এ নিয়ে কুরতুবী তিনটি মত উল্লেখ করেন। এক, চারটি নিদর্শনের দিকেই। দুই, শুধু সূর্য আর চাঁদের দিকে, কারণ দুটিকেও বহুবচন ধরা যায়। তিন, খোদ 'নিদর্শন' শব্দের অর্থের দিকে। রূপের প্রশ্নে কুরতুবী আর বাগাভী একমত। দুজনেই বলেন, স্ত্রীলিঙ্গটা ভাঙা বহুবচনের ধাঁচ মেনে এসেছে। মিশ্র দলে পুরুষবাচককে প্রাধান্য দেওয়ার সাধারণ নিয়ম এখানে খাটেনি, কারণ এরা বুদ্ধিসম্পন্ন সত্তা নয়। যে মতই ধরা হোক, ক্রিয়াপদটি আসল কথাটা পাকা করে দেয়: এদের প্রত্যেককে তিনিই সৃষ্টি করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "If It Is Him You Worship",
          "bn": "যদি সত্যিই তাঁরই ইবাদত করো"
        },
        "p": [
          {
            "en": "The verse ends on a condition: in kuntum iyyahu ta'budun, if it is Him you worship. At-Tabari spells out what the condition carries. If you worship Allah and humble yourselves to Him in obedience, then part of that obedience is to keep worship purely His and to share it with nothing else, because worship suits no one but Him. The Muyassar reads it as: if you are truly yielding to His command, hearing and obeying, worshipping Him alone. As-Sa'di says simply: then single Him out for worship and sincere devotion.",
            "bn": "আয়াতটি শেষ হয় একটা শর্তে: ইন কুনতুম ইয়্যাহু তা'বুদূন, যদি তোমরা তাঁরই ইবাদত করো। শর্তটার ভেতরে কী আছে, তাবারী তা খুলে বলেন। তোমরা যদি আল্লাহর ইবাদত করো আর আনুগত্যে তাঁর সামনে বিনীত হও, তবে সেই আনুগত্যের অংশ হলো ইবাদতকে খাঁটিভাবে তাঁর জন্য রাখা, তাতে আর কাউকে শরিক না করা। কারণ ইবাদত তিনি ছাড়া আর কারও জন্য মানায় না। মুয়াসসারের পাঠে: যদি সত্যিই তোমরা তাঁর হুকুমের অনুগত হও, শোনো আর মানো, শুধু তাঁরই ইবাদত করো। সা'দীর কথা সংক্ষিপ্ত: তাহলে ইবাদত আর দ্বীনের ইখলাস শুধু তাঁর জন্যই নির্দিষ্ট করো।"
          },
          {
            "en": "Ibn Kathir names what the condition rules out: do not associate anything with Him, for your worship of Him will not profit you while you worship others with Him, since He does not forgive that partners be set up beside Him, words found in 4:48. None of the commentators consulted here names a particular people who bowed to the sun or the moon; at-Tabari reads the address as to people at large. The verse states what it states about such prostration, and it licenses nothing against any living person or community.",
            "bn": "শর্তটা কী বাদ দেয়, ইবন কাসীর তা বলে দেন: তাঁর সঙ্গে কিছুকে শরিক করো না। কারণ তাঁর পাশাপাশি অন্যের ইবাদত করলে তাঁর ইবাদত তোমাদের কোনো কাজে আসবে না, তিনি তাঁর সঙ্গে শরিক করা ক্ষমা করেন না। শেষ কথাটা ৪:৪৮ আয়াতের শব্দ। এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই সূর্য বা চাঁদকে সেজদা করত এমন নির্দিষ্ট কোনো জাতির নাম বলেনি। তাবারী সম্বোধনটা পড়েন সাধারণভাবে সব মানুষের প্রতি। এমন সেজদা সম্পর্কে আয়াত যা বলে তা-ই বলে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Bow Kept for One",
          "bn": "যে সেজদা শুধু একজনের"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an draws a ruling from the verse: prostration is the right of the Creator alone. It reports the consensus of the Ummah that prostrating before any star, human being or the like is forbidden, whether as worship or as a gesture of respect. The difference it records is in the verdict on the person. Whoever prostrates to other than Allah intending worship becomes a disbeliever. Whoever does it only as a mark of respect is not called a disbeliever, but has committed a grave forbidden act and is a sinner.",
            "bn": "মাআরিফুল কুরআন এ আয়াত থেকে একটা বিধান বের করে: সেজদা কেবল স্রষ্টারই হক। উম্মাহর ইজমা হিসেবে এতে বলা হয়েছে, কোনো তারা, মানুষ বা এমন কিছুর সামনে সেজদা করা হারাম, ইবাদতের নিয়তে হোক বা সম্মান দেখাতে। পার্থক্যটা শুধু ব্যক্তির হুকুমে। আল্লাহ ছাড়া অন্য কাউকে ইবাদতের নিয়তে সেজদা করলে সে কাফির হয়ে যায়। আর শুধু সম্মান দেখাতে করলে তাকে কাফির বলা হয় না, তবে সে কঠিন হারাম কাজ করেছে এবং গুনাহগার।"
          },
          {
            "en": "It goes on to separate two kinds of prostration. Prostration of worship to any being besides Allah, it says, was never lawful in the law given to any prophet, because it is shirk. Prostration of greeting and respect was allowed in some earlier laws, and it cites the angels before Adam (AS) and the father and brothers of Yusuf (AS) before him. The jurists of this Ummah, it says, agree that this was particular to those earlier laws and stands abrogated in Islam, so any prostration to other than Allah is now forbidden.",
            "bn": "এরপর মাআরিফুল কুরআন দুই ধরনের সেজদা আলাদা করে। আল্লাহ ছাড়া অন্য কোনো সত্তাকে ইবাদতের সেজদা কোনো নবীর শরিয়তে কখনো বৈধ ছিল না, কারণ তা শিরক। তবে অভিবাদন আর সম্মানের সেজদা আগের কিছু শরিয়তে বৈধ ছিল। এর উদাহরণ হিসেবে আনা হয়েছে আদম (আঃ)-এর সামনে ফেরেশতাদের সেজদা, আর ইউসুফ (আঃ)-এর সামনে তাঁর পিতা ও ভাইদের সেজদা। মাআরিফুল কুরআন বলে, এ উম্মাহর ফকীহরা একমত যে এটা আগের শরিয়তগুলোতেই সীমাবদ্ধ ছিল, ইসলামে তা রহিত। তাই এখন আল্লাহ ছাড়া কারও জন্য যেকোনো সেজদা হারাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Forehead Goes Down",
          "bn": "কোথায় কপাল মাটিতে নামে"
        },
        "p": [
          {
            "en": "Al-Qurtubi notes that this is a verse of prostration without dispute, but that scholars differed over the exact place to prostrate. Malik placed it at in kuntum iyyahu ta'budun, the end of verse 37, because it is joined to the command to prostrate, and 'Ali and Ibn Mas'ud (RA) and others used to prostrate at ta'budun. Ibn Wahb and ash-Shafi'i placed it at wa hum la yas'amun, the end of 41:38, because there the speech is complete and worship reaches its fullest; Abu Hanifa held the same, and Ibn 'Abbas (RA) used to prostrate at yas'amun.",
            "bn": "কুরতুবী জানান, এটি যে সেজদার আয়াত তাতে কোনো মতভেদ নেই। মতভেদ হয়েছে ঠিক কোন জায়গায় সেজদা করতে হবে তা নিয়ে। মালিকের মতে জায়গাটা ইন কুনতুম ইয়্যাহু তা'বুদূন, অর্থাৎ ৩৭ নম্বর আয়াতের শেষে, কারণ এটি সেজদার হুকুমের সঙ্গে লাগানো। আলী (রাঃ), ইবন মাসউদ (রাঃ) ও আরও কেউ কেউ তা'বুদূন-এ পৌঁছে সেজদা করতেন। ইবন ওয়াহব আর শাফিঈর মতে জায়গাটা ওয়া হুম লা ইয়াসআমূন, অর্থাৎ ৪১:৩৮ আয়াতের শেষে। কারণ সেখানে কথা পূর্ণ হয়, আর ইবাদত ও আনুগত্যের চূড়ান্ত রূপ সেখানেই। আবু হানীফাও এ মত দেন, আর ইবন আব্বাস (রাঃ) ইয়াসআমূন-এ সেজদা করতেন।"
          },
          {
            "en": "Al-Qurtubi goes on. Ibn 'Umar (RA) said to prostrate at the later of the two, and the same is reported from Masruq, Ibrahim an-Nakha'i, al-Hasan, Ibn Sirin and others he names; Abu Wa'il, Qatada and Bakr ibn 'Abdullah prostrated at yas'amun. He closes the question with a remark from Ibn al-'Arabi: the matter is close. The text of the mushaf shown here sets the sajda sign at the end of 41:38. Both positions stand as al-Qurtubi records them, and this article does not choose between them.",
            "bn": "কুরতুবী আরও বলেন, ইবন উমর (রাঃ) দুটির মধ্যে পরেরটিতে সেজদা করতে বলেছেন। মাসরূক, ইবরাহীম নাখঈ, হাসান, ইবন সীরীন এবং তাঁর উল্লেখ করা আরও কয়েকজন থেকে একই কথা বর্ণিত। আবু ওয়াইল, কাতাদা আর বকর ইবন আব্দুল্লাহ ইয়াসআমূন-এ সেজদা করতেন। প্রশ্নটা তিনি শেষ করেন ইবনুল আরাবীর একটি মন্তব্য দিয়ে: ব্যাপারটা কাছাকাছি। এখানে দেখানো মুসহাফের পাঠে সেজদার চিহ্ন বসানো আছে ৪১:৩৮ আয়াতের শেষে। কুরতুবী যেভাবে দুটি মত লিখেছেন, দুটিই সেভাবে রইল। এ লেখা কোনোটির পক্ষ নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Sun Darkens",
          "bn": "যখন সূর্য অন্ধকার হয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi relays a further point, from Ibn Khuwayz Mindad: that this verse includes the prayer for an eclipse of the sun and moon, since the Arabs used to say the sun and moon eclipse only for the death of someone great, and the Prophet ﷺ prayed the eclipse prayer. Al-Qurtubi adds that the eclipse prayer is established in the Sahih collections of al-Bukhari, Muslim and others, that its manner was much disputed because the reports differ, and that Sahih Muslim is the main reference on it. None of the commentators consulted here attaches a particular hadith to this verse.",
            "bn": "কুরতুবী আরেকটি কথা আনেন ইবন খুওয়াইয মিনদাদ থেকে: এ আয়াতে সূর্য ও চন্দ্রগ্রহণের নামাজের কথাও আছে। কারণ আরবরা বলত, বড় কোনো মানুষের মৃত্যু ছাড়া সূর্য-চাঁদে গ্রহণ লাগে না, আর নবী ﷺ গ্রহণের নামাজ পড়েছিলেন। কুরতুবী যোগ করেন, গ্রহণের নামাজ বুখারী, মুসলিম ও অন্যান্য সহীহ গ্রন্থে প্রমাণিত। তবে বর্ণনাগুলো ভিন্ন হওয়ায় এর পদ্ধতি নিয়ে অনেক মতভেদ হয়েছে, আর এ বিষয়ে মূল ভরসা সহীহ মুসলিম। এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে নির্দিষ্ট কোনো হাদিস জুড়ে দেয়নি।"
          },
          {
            "en": "A general narration on eclipses, which no commentator consulted here ties to this verse, is in Sahih al-Bukhari (1041). Abu Mas'ud (RA) said that the Prophet ﷺ said: 'The sun and the moon do not eclipse for the death of anyone among the people, but they are two signs among the signs of Allah; so when you see them, stand and pray.' Al-Bukhari gives it no grading beyond placing it in his Sahih. It uses the verse's own word, signs, and when the light falters it sends the believer to prayer.",
            "bn": "গ্রহণ নিয়ে একটি সাধারণ বর্ণনা আছে সহীহ বুখারীতে (১০৪১)। এখানে দেখা কোনো তাফসীর একে এ আয়াতের সঙ্গে যুক্ত করেনি। আবু মাসউদ (রাঃ) বলেন, নবী ﷺ বলেছেন: 'কোনো মানুষের মৃত্যুর কারণে সূর্য আর চাঁদে গ্রহণ লাগে না। বরং এ দুটি আল্লাহর নিদর্শনগুলোর মধ্যে দুটি নিদর্শন। তাই যখন এ দুটিকে দেখবে, দাঁড়িয়ে যাও আর নামাজ পড়ো।' নিজের সহীহ গ্রন্থে রাখা ছাড়া বুখারী এর আলাদা কোনো মান উল্লেখ করেননি। বর্ণনাটি আয়াতেরই শব্দ ব্যবহার করে, নিদর্শন। আর আলো যখন ম্লান হয়, তখন মুমিনকে পাঠিয়ে দেয় নামাজে।"
          }
        ]
      }
    ]
  },
  "41:39": {
    "sections": [
      {
        "h": {
          "en": "From the Sky to the Soil",
          "bn": "আকাশ থেকে মাটির দিকে"
        },
        "p": [
          {
            "en": "The previous sign was overhead. 41:37 named the night, the day, the sun and the moon as signs of Allah, and forbade bowing to the sun or the moon: bow to Allah who created them. 41:38 answered a proud refusal with those near your Lord, who glorify Him night and day and never tire. That verse is a place of prostration, a matter the article on 41:37 has set out. Then the passage lowers its gaze, from the sky to the ground under the reader's feet.",
            "bn": "আগের নিদর্শনটি ছিল মাথার উপরে। ৪১:৩৭ আয়াতে রাত, দিন, সূর্য আর চাঁদকে আল্লাহর নিদর্শন বলা হয়েছে, আর সূর্য বা চাঁদকে সিজদা করতে নিষেধ করা হয়েছে। সিজদা করতে হবে আল্লাহকে, যিনি এগুলো সৃষ্টি করেছেন। ৪১:৩৮ আয়াত অহংকারী অস্বীকারের জবাব দেয় তোমার রবের কাছে যারা আছে তাদের কথা বলে, যারা দিনরাত তাঁর তাসবীহ করে আর কখনো ক্লান্ত হয় না। ওই আয়াত সিজদার আয়াত, যার আলোচনা ৪১:৩৭-এর প্রবন্ধে আছে। এরপর আলোচনা দৃষ্টি নামিয়ে আনে আকাশ থেকে পাঠকের পায়ের নিচের মাটিতে।"
          },
          {
            "en": "The new verse opens exactly as 41:37 did, wa-min ayatihi, and among His signs. Ibn Kathir's abridged English treats 41:37 to 41:39 as a single passage in which Allah reminds His creation of His power, that He has no equal and is able to do all things. This verse, he says, shows signs of His ability to bring the dead back to life.",
            "bn": "নতুন আয়াতটি শুরু হয় ঠিক ৪১:৩৭-এর মতো করেই: ওয়া মিন আয়াতিহী, আর তাঁর নিদর্শনগুলোর মধ্যে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৪১:৩৭ থেকে ৪১:৩৯ পর্যন্ত এক টানা আলোচনা হিসেবে পড়ে। সেখানে আল্লাহ তাঁর সৃষ্টিকে নিজের ক্ষমতার কথা মনে করিয়ে দেন: তাঁর কোনো সমকক্ষ নেই, তিনি সবকিছু করতে সক্ষম। আর এ আয়াত, তাঁর ভাষায়, মৃতকে আবার জীবিত করার ক্ষমতার নিদর্শন দেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sign Pointing Where",
          "bn": "নিদর্শনের ইশারা কোন দিকে"
        },
        "p": [
          {
            "en": "Most of the commentators fix the sign on one target. Ibn Kathir reads among His signs as signs of His power to bring the dead back. At-Tabari makes it among the proofs and evidences of His power to spread out the dead after they have decayed, and to return them to their form as it was after they had perished. Al-Qurtubi: among His signs that show He gives life to the dead. Al-Baghawi says simply: proofs of His power. On this reading the verse has a single aim, and its own closing clause names it.",
            "bn": "বেশির ভাগ তাফসীরকার নিদর্শনটিকে একটি লক্ষ্যে বেঁধে দেন। ইবন কাসীর 'তাঁর নিদর্শনগুলোর মধ্যে' কথাটি পড়েন মৃতদের ফিরিয়ে আনার ক্ষমতার নিদর্শন হিসেবে। তাবারীর ভাষায়, এগুলো আল্লাহর সেই ক্ষমতার প্রমাণ ও দলিল, যা দিয়ে তিনি পচে-গলে যাওয়া মৃতদের আবার ছড়িয়ে দেবেন, বিলীন হওয়ার পর আগের আকৃতিতে ফিরিয়ে আনবেন। কুরতুবী বলেন, তাঁর এমন নিদর্শন, যা দেখায় তিনি মৃতকে জীবিত করেন। বাগাভী শুধু বলেন, তাঁর ক্ষমতার দলিল। এ পাঠে আয়াতের লক্ষ্য একটাই, আর আয়াতের শেষ বাক্যই সেটার নাম বলে দেয়।"
          },
          {
            "en": "As-Sa'di reads wider. For him the signs point to the perfection of Allah's power and to His being alone in sovereignty, in the ordering of affairs, and in oneness. Al-Muyassar likewise opens with among the marks of Allah's oneness and power. Neither sets the resurrection aside; both go on to it in their next sentences. But by naming oneness they let the sign bear also on whom to worship, which ties it back to the command of 41:37. The two framings are recorded here as each commentator gives them.",
            "bn": "সা'দী আরও বিস্তৃতভাবে পড়েন। তাঁর মতে এ নিদর্শনগুলো ইশারা করে আল্লাহর পূর্ণ ক্ষমতার দিকে, আর রাজত্বে, পরিচালনায় ও একত্বে তাঁর একক হওয়ার দিকে। মুয়াসসারও শুরু করে এভাবে: আল্লাহর একত্ব ও ক্ষমতার নিদর্শনগুলোর মধ্যে। দুজনের কেউই পুনরুত্থানের কথা বাদ দেননি, পরের বাক্যেই সেখানে পৌঁছেছেন। তবে একত্বের কথা তুলে তাঁরা নিদর্শনটিকে ইবাদতের প্রশ্নের সঙ্গেও জুড়ে দেন: ইবাদত কার জন্য। এতে আয়াতটি ৪১:৩৭-এর নির্দেশের সঙ্গে আবার মিলে যায়। দুই ধরনের ব্যাখ্যাই এখানে রাখা হল, যেভাবে প্রত্যেক তাফসীরকার দিয়েছেন।"
          },
          {
            "en": "A second, smaller difference lies in the words anna-ka tara, that you see. At-Tabari reads the you as the Prophet: that you, O Muhammad, see the earth. Al-Qurtubi says the address is to every person of reason. The first hears the Prophet ﷺ being shown the sign; the second hears it shown to anyone with a mind to use. Either way, the sign is something seen with the eyes, not a report that has to be taken on trust.",
            "bn": "আরেকটি ছোট পার্থক্য আছে আন্নাকা তারা, অর্থাৎ 'তুমি দেখ' কথাটিতে। তাবারী এখানে 'তুমি' বলতে নবীকে বোঝেন: হে মুহাম্মাদ, তুমি দেখ জমিনকে। কুরতুবী বলেন, এ সম্বোধন প্রত্যেক বুদ্ধিমান মানুষের প্রতি। এক পাঠে নবী ﷺ-কে নিদর্শনটি দেখানো হচ্ছে। অন্য পাঠে দেখানো হচ্ছে চিন্তা করার মতো বুদ্ধি আছে এমন যে কাউকে। যেভাবেই পড়া হোক, নিদর্শনটি চোখে দেখার জিনিস, বিশ্বাস করে মেনে নিতে হয় এমন কোনো খবর নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Grey, Crumbled and Quiet",
          "bn": "ধূসর, ঝুরঝুরে, নিথর"
        },
        "p": [
          {
            "en": "The earth in the verse is khashi'ah. At-Tabari glosses it darisah ghabra': worn away and dust-coloured, with no plants and no crops in it. He supports this through his chains: Qatadah said dusty and broken up, and as-Suddi said dry and crumbled. Al-Baghawi has dry, dusty, with nothing growing. Ibn Kathir explains it with a different word, hamidah, lifeless with nothing growing in it, and then adds, rather, it is dead. Al-Muyassar has dry ground without plants, and as-Sa'di says only that nothing grows in it.",
            "bn": "আয়াতে জমিনকে বলা হয়েছে খাশিআহ। তাবারী এর ব্যাখ্যা দেন দারিসাহ গাবরা: ক্ষয়ে যাওয়া, ধুলোর রঙের মাটি, যাতে না আছে কোনো উদ্ভিদ, না কোনো ফসল। নিজের সনদে তিনি এর সমর্থন আনেন। কাতাদা বলেছেন, ধূলিমলিন আর ভেঙে চুরচুর। সুদ্দী বলেছেন, শুকনো আর ঝুরঝুরে। বাগাভী বলেন, শুকনো, ধূলিমলিন, কিছুই জন্মায় না। ইবন কাসীর ব্যাখ্যা করেন ভিন্ন একটি শব্দে, হামিদাহ: প্রাণহীন, কিছুই গজায় না। তারপর যোগ করেন, বরং তা মৃত। মুয়াসসার বলে, শুকনো, উদ্ভিদহীন জমি। আর সা'দী শুধু বলেন, তাতে কোনো উদ্ভিদ নেই।"
          },
          {
            "en": "Al-Qurtubi glosses the word as dry and barren, and then remarks that this is the earth being described with khushu'. He brings a line of an-Nabighah to show the usage: ashes like the kohl of the eye, which I barely make out, and a trench like the stump of a basin, notched and khashi'. Al-Qurtubi adds that a baldah khashi'ah is a town grey with dust with no dwelling left in it, and that one also speaks of a makan khashi', a khashi' place.",
            "bn": "কুরতুবী শব্দটির অর্থ করেন শুকনো ও অনুর্বর। তারপর মন্তব্য করেন, এখানে জমিনকে খুশূ' গুণে গুণান্বিত করা হয়েছে। শব্দটির এমন ব্যবহার দেখাতে তিনি নাবিগার একটি পঙক্তি আনেন: চোখের সুরমার মতো ছাই, যা আমি বহু কষ্টে চিনতে পারি, আর হাউজের গোড়ার মতো একটি খাদ, ভাঙা কিনারা, খাশি'। কুরতুবী আরও বলেন, বালদাহ খাশিআহ মানে এমন জনপদ, যা ধুলোয় ধূসর, যেখানে থাকার মতো কোনো ঘর আর অবশিষ্ট নেই। মাকান খাশি', অর্থাৎ খাশি' জায়গা, কথাটিও বলা হয়।"
          },
          {
            "en": "The glosses agree on what the ground looks like: dry, dust-coloured, broken, empty of growth. Ibn Kathir's choice of hamidah is worth a glance, because hamidah is the very word 22:5 uses for the same scene before the same ihtazzat wa-rabat. What this verse adds is its own word for the ground. In place of hamidah, lifeless, it says khashi'ah, a word the Qur'an also uses of people.",
            "bn": "জমিন দেখতে কেমন, এ নিয়ে ব্যাখ্যাগুলো একমত: শুকনো, ধুলোর রঙের, ভাঙাচোরা, কোনো কিছু গজায় না। ইবন কাসীর যে হামিদাহ শব্দটি বেছে নিলেন, সেটা একটু খেয়াল করার মতো। ২২:৫ আয়াত ঠিক এই দৃশ্যের জন্য, ঠিক একই ইহতাযযাত ওয়া রাবাতের আগে, এই হামিদাহ শব্দটিই ব্যবহার করে। এ আয়াত যোগ করে মাটির জন্য নিজস্ব একটি শব্দ। প্রাণহীন অর্থে হামিদাহ না বলে এখানে বলা হয়েছে খাশিআহ, আর এ শব্দ কুরআন মানুষের বেলায়ও ব্যবহার করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ground With Its Head Lowered",
          "bn": "মাথা নুইয়ে থাকা মাটি"
        },
        "p": [
          {
            "en": "Elsewhere in the Qur'an the same root falls on people. In 20:108 voices are lowered, khasha'at, before the Most Merciful, so that you hear only a murmur. In 68:43 eyes are khashi'ah and humiliation covers them, and they used to be called to prostration while they were sound. In each case khushu' is something in a person brought low. Al-Qurtubi registers the move in one clause when he says that here the earth is being described with khushu'.",
            "bn": "কুরআনের অন্য জায়গায় একই ধাতু এসেছে মানুষের বেলায়। ২০:১০৮ আয়াতে দয়াময়ের সামনে কণ্ঠস্বরগুলো নিচু হয়ে যায়, খাশাআত, তখন মৃদু গুঞ্জন ছাড়া কিছুই শোনা যায় না। ৬৮:৪৩ আয়াতে চোখগুলো খাশিআহ, লাঞ্ছনা তাদের ঢেকে ফেলে, অথচ সুস্থ থাকা অবস্থায় তাদের সিজদার দিকে ডাকা হত। প্রতিটি জায়গায় খুশূ' মানে মানুষের ভেতরের বা বাইরের কিছু নত হয়ে যাওয়া। কুরতুবী এক বাক্যে সেটাই ধরিয়ে দেন: এখানে জমিনকে খুশূ' দিয়ে বর্ণনা করা হয়েছে।"
          },
          {
            "en": "There is also the verse's place. It comes straight after a verse of prostration. The passage has just told people to put their foreheads down to Allah alone, and has pointed to those near Him who never tire of glorifying Him. Then it shows the ground lying low. None of the commentators consulted here draws that link, and this article offers it only as something a reader may notice, not as their reading. What the text itself does is plain. It gives the earth a word of humility, and then it gives that humbled earth life.",
            "bn": "আয়াতটির অবস্থানও লক্ষ করার মতো। এটি এসেছে সিজদার আয়াতের ঠিক পরে। আলোচনাটি সবেমাত্র মানুষকে বলেছে শুধু আল্লাহর সামনে কপাল রাখতে, আর দেখিয়েছে তাঁর কাছে যারা আছে, যারা তাঁর তাসবীহ করতে কখনো ক্লান্ত হয় না। তারপরই দেখায় নিচু হয়ে পড়ে থাকা মাটি। এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ যোগসূত্র টানেনি। তাই এ প্রবন্ধ একে তাফসীরকারদের ব্যাখ্যা বলছে না, পাঠকের চোখে পড়তে পারে এমন একটি বিষয় হিসেবে রাখছে। পাঠ্য নিজে যা করে, তা স্পষ্ট। জমিনকে বিনয়ের একটি শব্দ দেয়, তারপর সেই বিনীত জমিনকেই জীবন দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Stirred, or Glad at the Rain",
          "bn": "নড়ে ওঠা, নাকি বৃষ্টিতে খুশি"
        },
        "p": [
          {
            "en": "Then: when We send down water upon it, ihtazzat. At-Tabari explains: when We send down rain from the sky upon this khashi'ah earth, it stirs with plants, that is, it moves with them. He gives Mujahid through his chain: ihtazzat, with the plants. As-Sa'di says the same, it moved with plants. Al-Muyassar puts it in two steps: life crept into it, and it moved with plants. Al-Qurtubi also relays Mujahid, and grounds the verb in ordinary speech: ihtazza al-insan, a man moved.",
            "bn": "তারপর: যখন আমি এর উপর পানি বর্ষণ করি, ইহতাযযাত। তাবারী ব্যাখ্যা করেন, আকাশ থেকে এই খাশিআহ জমিনে যখন বৃষ্টি নামাই, তখন তা উদ্ভিদ নিয়ে নড়ে ওঠে, মানে উদ্ভিদের সঙ্গে নড়াচড়া করে। নিজের সনদে তিনি মুজাহিদের কথা আনেন: ইহতাযযাত, উদ্ভিদ নিয়ে। সা'দীও একই কথা বলেন, উদ্ভিদ নিয়ে নড়ে উঠল। মুয়াসসার কথাটি বলে দুই ধাপে: তাতে প্রাণের সঞ্চার হল, আর উদ্ভিদ নিয়ে তা নড়ে উঠল। কুরতুবীও মুজাহিদের কথা উদ্ধৃত করেন, আর ক্রিয়াটির শিকড় দেখান রোজকার ভাষায়: ইহতাযযাল ইনসান, মানুষটি নড়ে উঠল।"
          },
          {
            "en": "Al-Qurtubi adds a line of verse with the same verb: you see him like a sword's blade, stirring towards generosity, when you find nothing to hope for from a man of evil. Then he records a second reading with it has been said: ihtazzat means it rejoiced at the rain, and rabat means it swelled with plants. When the earth splits open with plants it is described as laughing, so describing it as rejoicing is also allowed. He gives this as a reported view, not as his own choice.",
            "bn": "কুরতুবী একই ক্রিয়ার ব্যবহার দেখাতে একটি কবিতার পঙক্তি আনেন: তুমি তাকে দেখবে তলোয়ারের ফলার মতো, দানের দিকে চঞ্চল হয়ে ওঠে, যখন কোনো মন্দ লোকের কাছে আশা করার মতো কিছুই পাও না। তারপর 'বলা হয়েছে' বলে দ্বিতীয় একটি ব্যাখ্যা উল্লেখ করেন। ইহতাযযাত মানে বৃষ্টিতে জমিন খুশি হল, আর রাবাত মানে উদ্ভিদ নিয়ে ফুলে উঠল। উদ্ভিদ নিয়ে মাটি যখন ফেটে যায়, তখন তাকে হাসছে বলে বর্ণনা করা হয়। কাজেই খুশি হওয়ার বর্ণনাও চলে। মতটি তিনি বর্ণিত মত হিসেবেই রাখেন, নিজের বাছাই হিসেবে নয়।"
          },
          {
            "en": "These are the meanings the sources give the verb: movement with growing plants, or a gladness at the rain. None of the commentators consulted reads it as a technical claim about soil, and this article does not either. The verse describes what anyone who works the land has watched: water on hard ground, and the ground answering. Its force does not depend on any later discovery.",
            "bn": "উৎসগুলো ক্রিয়াটির এ দুটি অর্থই দেয়: গজানো উদ্ভিদের সঙ্গে নড়ে ওঠা, অথবা বৃষ্টিতে খুশি হওয়া। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই একে মাটি নিয়ে কোনো কারিগরি দাবি হিসেবে পড়েনি, এ প্রবন্ধও পড়ছে না। যে মানুষ জমিতে কাজ করে, সে যা বারবার দেখেছে, আয়াত সেটাই বর্ণনা করে: শক্ত মাটিতে পানি পড়ে, আর মাটি সাড়া দেয়। এর জোর পরবর্তী কালের কোনো আবিষ্কারের উপর নির্ভর করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Swelling Before the Shoot",
          "bn": "অঙ্কুরের আগেই ফুলে ওঠা"
        },
        "p": [
          {
            "en": "Wa-rabat: and it swelled. At-Tabari glosses it intafakhat, it puffed up, and as-Suddi says the same in his chain. Qatadah, also in at-Tabari, says the rain is recognised in the earth's rising, its rabw. Mujahid gives a sharper sense: rabat for the plants means it rose before it sprouted. Al-Qurtubi relays the same from Mujahid. Al-Muyassar combines both glosses: it swelled and rose.",
            "bn": "ওয়া রাবাত: আর তা ফুলে উঠল। তাবারী এর অর্থ করেন ইনতাফাখাত, ফেঁপে উঠল। সুদ্দীও নিজের সনদে একই কথা বলেন। তাবারীর বর্ণনায় কাতাদা বলেন, জমিনের উঁচু হয়ে ওঠা, তার রাবউ দেখেই বৃষ্টি চেনা যায়। মুজাহিদ আরও সূক্ষ্ম অর্থ দেন: উদ্ভিদের জন্য রাবাত, অর্থাৎ অঙ্কুর বের হওয়ার আগেই মাটি উঁচু হয়ে উঠল। কুরতুবীও মুজাহিদের এ কথা উদ্ধৃত করেন। মুয়াসসার দুটোকে মিলিয়ে বলে, ফুলে উঠল আর উঁচু হল।"
          },
          {
            "en": "Al-Qurtubi then works through the order. If rising comes before sprouting while the stirring comes with the plants, the words are in inverted order, taqdim wa-ta'khir, and the sense is it swelled and then stirred. He loosens this at once. Both the stirring and the swelling may happen before the plant leaves the soil, or after it reaches the surface. A raised place is called rabwah or rabiyah; the plant moves to break through, then grows in body, in height and breadth. Or the two may be one: the moment the plants come out.",
            "bn": "এরপর কুরতুবী ক্রমটি নিয়ে ভাবেন। অঙ্কুর বের হওয়ার আগে যদি মাটি উঁচু হয়, আর নড়ে ওঠা যদি হয় উদ্ভিদের সঙ্গে, তবে শব্দ দুটি আগে-পিছে বসেছে, যাকে বলে তাকদীম ও তা'খীর। তখন অর্থ দাঁড়ায়: ফুলে উঠল, তারপর নড়ে উঠল। পরক্ষণেই তিনি কথাটা শিথিল করেন। নড়ে ওঠা আর ফুলে ওঠা দুটোই হতে পারে উদ্ভিদ মাটি ছেড়ে বের হওয়ার আগে, আবার উপরিভাগে পৌঁছানোর পরেও। উঁচু জায়গাকে বলা হয় রাবওয়াহ বা রাবিয়াহ। উদ্ভিদ বেরিয়ে আসতে নড়ে, তারপর দৈর্ঘ্যে-প্রস্থে দেহে বাড়ে। অথবা দুটি একই জিনিস: উদ্ভিদ বেরিয়ে আসার মুহূর্ত।"
          },
          {
            "en": "He also records a variant reading: Abu Ja'far and Khalid read wa-raba'at, meaning it grew great, which he takes from the word rabi'ah. Whatever the order, the commentators agree on what comes out. Ibn Kathir says it brought forth beautiful colours of crops and fruits. As-Sa'di says it put forth every delightful kind, by which He gives life to His servants and to the lands. The order itself stays open, as al-Qurtubi left it.",
            "bn": "তিনি একটি ভিন্ন কিরাআতও উল্লেখ করেন। আবু জা'ফর ও খালিদ পড়েছেন ওয়া রাবাআত, অর্থ বড় হয়ে উঠল। তিনি একে রাবীআহ শব্দ থেকে নেন। ক্রম যা-ই হোক, যা বের হয়ে আসে তা নিয়ে তাফসীরকারেরা একমত। ইবন কাসীর বলেন, জমিন বের করল ফসল আর ফলের নানা সুন্দর রং। সা'দী বলেন, জমিন উৎপন্ন করল সব ধরনের মনোরম উদ্ভিদ, যা দিয়ে তিনি বান্দাদের আর জনপদগুলোকে জীবন দেন। ক্রমের প্রশ্নটি খোলাই থাকছে, কুরতুবী যেভাবে রেখে গেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "He Who Revived It",
          "bn": "যিনি একে জীবিত করলেন"
        },
        "p": [
          {
            "en": "Inna alladhi ahyaha la-muhyi al-mawta: He who gave it life is the giver of life to the dead. At-Tabari spells out the step. He who revived this worn-away earth, brought plants out of it and made it stir with crops after its dryness and ruin, by the rain sent down on it, is able to revive the dead of the children of Adam after their death. He says this is how the people of interpretation explained it, and cites one of them.",
            "bn": "ইন্নাল্লাযী আহইয়াহা লামুহইল মাওতা: যিনি একে জীবন দিয়েছেন, তিনিই মৃতদের জীবনদাতা। তাবারী ধাপটি খুলে বলেন। শুকনো আর বিরান হয়ে যাওয়ার পর যিনি বৃষ্টি নামিয়ে এই ক্ষয়ে যাওয়া জমিনকে জীবিত করলেন, তা থেকে উদ্ভিদ বের করলেন, ফসল দিয়ে তাকে নাড়িয়ে তুললেন, তিনি আদমসন্তানদের মৃতদেরও মৃত্যুর পর জীবিত করতে সক্ষম। তাবারী বলেন, তাফসীরের আলেমরা এভাবেই ব্যাখ্যা করেছেন। তারপর তাঁদের একজনের কথা উদ্ধৃত করেন।"
          },
          {
            "en": "That one is as-Suddi: as He gives life to the earth with rain, so He gives life to the dead with water on the Day of Resurrection, between the two blasts. As-Sa'di places the raising: He will give life to the dead from their graves, to the day of their resurrection and their rising. Al-Muyassar and as-Sa'di close on almost the same sentence. As His power did not fall short of reviving the earth after its death, it will not fall short of reviving the dead.",
            "bn": "সেই একজন হলেন সুদ্দী। তিনি বলেন, আল্লাহ যেমন বৃষ্টি দিয়ে জমিনকে জীবিত করেন, তেমনি কিয়ামতের দিন দুই ফুঁৎকারের মাঝে পানি দিয়ে মৃতদের জীবিত করবেন। সা'দী জানান পুনরুত্থান কোথা থেকে হবে: তিনি মৃতদের কবর থেকে জীবিত করবেন, তাদের উত্থান আর পুনরুজ্জীবনের দিন পর্যন্ত। মুয়াসসার আর সা'দী প্রায় একই বাক্যে শেষ করেন। জমিনকে তার মৃত্যুর পর জীবিত করতে তাঁর ক্ষমতা যেমন অক্ষম হয়নি, মৃতদের জীবিত করতেও তেমনি অক্ষম হবে না।"
          },
          {
            "en": "None of the commentators consulted attaches a hadith to this verse. A general narration in Sahih al-Bukhari, number 4935, which none of them ties to it, speaks of the water as-Suddi mentions. Abu Huraira (RA) said, 'Allah's Messenger ﷺ said: Between the two sounds of the trumpet, there will be forty.' Somebody asked Abu Huraira, 'Forty days?' But he refused to reply. Then he asked, 'Forty months?' He refused to reply. Then he asked, 'Forty years?' Again, he refused to reply.",
            "bn": "যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। সহীহ বুখারীর ৪৯৩৫ নম্বর হাদীসটি একটি সাধারণ বর্ণনা, তাঁদের কেউ একে এ আয়াতের সঙ্গে জোড়েননি। তবে সুদ্দী যে পানির কথা বলেছেন, এতে সে পানির উল্লেখ আছে। আবু হুরায়রা (রাঃ) বলেন, আল্লাহর রাসূল ﷺ বলেছেন, 'দুই ফুঁৎকারের মাঝে থাকবে চল্লিশ।' একজন আবু হুরায়রাকে জিজ্ঞেস করল, 'চল্লিশ দিন?' তিনি উত্তর দিতে অস্বীকার করলেন। লোকটি আবার জিজ্ঞেস করল, 'চল্লিশ মাস?' তিনি উত্তর দিতে অস্বীকার করলেন। এরপর জিজ্ঞেস করল, 'চল্লিশ বছর?' এবারও তিনি উত্তর দিতে অস্বীকার করলেন।"
          },
          {
            "en": "Abu Huraira (RA) added, 'Then (after this period) Allah will send water from the sky and then the dead bodies will grow like vegetation grows. There is nothing of the human body that does not decay except one bone; that is the little bone at the end of the coccyx of which the human body will be recreated on the Day of Resurrection.' Al-Bukhari places it in his Sahih with no further grading.",
            "bn": "আবু হুরায়রা (রাঃ) আরও বলেন, 'তারপর (এ সময়ের পর) আল্লাহ আকাশ থেকে পানি পাঠাবেন, আর মৃতদেহগুলো গজিয়ে উঠবে যেমন শাকসবজি গজায়। মানুষের দেহের এমন কিছু নেই যা ক্ষয়ে যায় না, শুধু একটি হাড় ছাড়া। সেটি মেরুদণ্ডের শেষ প্রান্তের ছোট্ট হাড়, কিয়ামতের দিন যা থেকে মানবদেহকে আবার গড়া হবে।' বুখারী একে নিজের সহীহতে রেখেছেন, আলাদা কোনো মান উল্লেখ করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Wider Than the Field",
          "bn": "মাঠের চেয়েও বিস্তৃত"
        },
        "p": [
          {
            "en": "The verse closes: innahu 'ala kulli shay'in qadir, He has power over all things. At-Tabari glosses: your Lord, O Muhammad, has power to give His creation life after death and over everything He wills; nothing He wants is beyond Him. The field proves one thing, the raising of the dead. The last clause reaches past it to everything. 30:50 ends on almost the same pair of clauses, and al-Qurtubi notes only that the point has come before in more than one place.",
            "bn": "আয়াতের শেষ কথা: ইন্নাহূ আলা কুল্লি শাইয়িন কাদীর, নিশ্চয়ই তিনি সবকিছুর উপর ক্ষমতাবান। তাবারীর ব্যাখ্যা: হে মুহাম্মাদ, তোমার রব মৃত্যুর পর তাঁর সৃষ্টিকে জীবন দিতে সক্ষম, আর তিনি যা চান তার সবকিছুতেই সক্ষম। তিনি যা চান, কোনো কিছুই তাঁকে অপারগ করতে পারে না। মাঠ প্রমাণ করে একটি কথা, মৃতদের পুনরুত্থান। শেষ বাক্য তার সীমা ছাড়িয়ে সবকিছুতে পৌঁছে যায়। ৩০:৫০ আয়াতও প্রায় এই দুই বাক্যেই শেষ হয়েছে। কুরতুবী শুধু বলেন, কথাটি আগে একাধিক জায়গায় এসেছে।"
          },
          {
            "en": "The verse gives a practice as well as a proof. Every time rain falls on dry ground, the argument repeats itself in front of you, and on al-Qurtubi's reading of that you see, the address includes you. And the order in the verse is worth keeping. The ground lies low first, khashi'ah, and only then does the water come down and the life begin.",
            "bn": "আয়াতটি শুধু প্রমাণ দেয় না, একটি অভ্যাসও শেখায়। শুকনো মাটিতে যতবার বৃষ্টি পড়ে, যুক্তিটি ততবার আপনার চোখের সামনে নতুন করে ঘটে। আর কুরতুবীর পাঠে 'তুমি দেখ' সম্বোধনের মধ্যে আপনিও আছেন। আয়াতের ক্রমটিও মনে রাখার মতো। আগে মাটি নিচু হয়ে পড়ে থাকে, খাশিআহ হয়ে। তারপরই পানি নামে, আর শুরু হয় জীবন।"
          }
        ]
      }
    ]
  },
  "41:40": {
    "sections": [
      {
        "h": {
          "en": "After the Signs, Those Who Swerve",
          "bn": "নিদর্শনের পরে, যারা সরে যায়"
        },
        "p": [
          {
            "en": "Inna lladhina yulhiduna fi ayatina la yakhfawna 'alayna: those who turn aside in Our ayat are not hidden from Us. The word ayat has just been at work in this surah. 41:37 and 41:39 both open with among His signs, and they point to night and day, sun and moon, and a dry earth that rain brings back to life. Now the same word returns with Our attached to it, and the subject is no longer the signs. It is the people who meet them and lean away.",
            "bn": "ইন্নাল্লাযীনা ইউলহিদূনা ফী আয়াতিনা লা ইয়াখফাওনা আলাইনা: যারা আমার আয়াতগুলোর ব্যাপারে বাঁকা পথ ধরে, তারা আমার কাছ থেকে লুকানো নয়। আয়াত শব্দটি এ সূরায় একটু আগেই এসেছে। ৪১:৩৭ ও ৪১:৩৯ দুটিই শুরু হয়েছে 'তাঁর নিদর্শনের মধ্যে আছে' কথা দিয়ে। সেখানে দেখানো হয়েছে রাত-দিন, সূর্য-চাঁদ, আর বৃষ্টিতে জেগে ওঠা শুকনো মাটি। এবার একই শব্দ ফিরে আসে 'আমার' যোগ হয়ে। তবে কথা আর নিদর্শন নিয়ে নয়। কথা সেই মানুষদের নিয়ে, যারা এগুলো সামনে পেয়েও অন্যদিকে হেলে যায়।"
          },
          {
            "en": "Which ayat are meant? At-Tabari explains the word as Our arguments and proofs, and al-Qurtubi and al-Baghawi also say Our proofs. Al-Qurtubi then becomes more exact: the ayat here are the verses of the Qur'an, and the people are those who said that it was not from Allah, or that it was poetry or magic. He also records a view that the miracles are meant, and says it comes back to the first, since the Qur'an is itself a miracle. He ties the verse to the words of 41:26, where the deniers urge each other not to listen.",
            "bn": "কোন আয়াত? তাবারী শব্দটির ব্যাখ্যা করেন আমার যুক্তি ও প্রমাণ বলে। কুরতুবী আর বাগাভীও বলেন, আমার প্রমাণ। কুরতুবী এরপর আরও নির্দিষ্ট করেন: এখানে আয়াত মানে কুরআনের আয়াত। আর লোকগুলো তারা, যারা বলেছিল এ কুরআন আল্লাহর কাছ থেকে আসেনি, কিংবা এ কবিতা বা জাদু। তিনি আরেকটি মতও উল্লেখ করেন, যেখানে আয়াত মানে মুজিযা। তাঁর কথায়, সেটাও প্রথম মতেই ফিরে আসে, কারণ কুরআন নিজেই মুজিযা। আয়াতটিকে তিনি ৪১:২৬ আয়াতের কথার সঙ্গে জুড়ে দেন, যেখানে অস্বীকারকারীরা একে অন্যকে কুরআন না শুনতে বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Five Answers for One Verb",
          "bn": "এক ক্রিয়ার পাঁচ ব্যাখ্যা"
        },
        "p": [
          {
            "en": "The verb is yulhiduna, and its noun is ilhad. Al-Qurtubi gives the sense in two words, leaning and turning aside, and mentions the lahd, the niche cut into the side of a grave. The reflection on 7:180 follows that root and the two ways of reciting the verb, so it is enough here to keep the picture: something that should be straight has gone over sideways. At-Tabari does much the same at this point. He says he has explained the root before, and moves on to what is meant by it in this place.",
            "bn": "ক্রিয়াটি ইউলহিদূনা, আর কাজটির নাম ইলহাদ। কুরতুবী দুই শব্দে অর্থ বলে দেন: হেলে পড়া ও সরে যাওয়া। সঙ্গে আনেন লাহদের কথা, কবরের এক পাশে কাটা খোপ। এ ধাতু আর ক্রিয়াটির দুই কিরাআত নিয়ে ৭:১৮০ আয়াতের আলোচনায় কথা হয়েছে। এখানে ছবিটুকু মনে রাখলেই চলে: যা সোজা থাকার কথা, তা এক দিকে হেলে গেছে। তাবারীও এখানে অনেকটা তা-ই করেন। তিনি বলেন, ধাতুর অর্থ তিনি আগেই বুঝিয়ে এসেছেন। তারপর চলে যান এ জায়গায় শব্দটি দিয়ে কী বোঝানো হয়েছে, সেই প্রশ্নে।"
          },
          {
            "en": "There he finds the early commentators giving five answers. Mujahid said it was the whistling and what is mentioned with it, which at-Tabari explains as the idolaters meeting the Qur'an with clamour and whistling to mock it; 8:35 speaks of whistling and clapping at the House. Qatadah said they call Our verses a lie. As-Suddi said they oppose and are stubborn. Ibn Zayd said these are the people of shirk, and that ilhad is disbelief and shirk. Ibn 'Abbas (RA) said it is to put speech where it does not belong.",
            "bn": "সেখানে তিনি আগের যুগের তাফসীরকারদের পাঁচটি উত্তর পান। মুজাহিদ বলেন, এ হলো শিস দেওয়া আর তার সঙ্গে যা উল্লেখ করা হয়েছে। তাবারী বুঝিয়ে দেন: মুশরিকরা ঠাট্টা করে হইচই আর শিস দিয়ে কুরআনের মোকাবিলা করত। ৮:৩৫ আয়াতে বাইতুল্লাহর কাছে শিস আর হাততালির কথা আছে। কাতাদা বলেন, তারা আমার আয়াতকে মিথ্যা বলে। সুদ্দী বলেন, তারা বিরোধিতা করে, জেদ ধরে। ইবন যায়দ বলেন, এরা শিরকের লোক, আর ইলহাদ মানে কুফর ও শিরক। ইবন আব্বাস (রাঃ) বলেন, এ হলো কথাকে এমন জায়গায় বসানো, যা তার জায়গা নয়।"
          },
          {
            "en": "The reports do not always match from book to book. Where at-Tabari has Qatadah speaking of calling the verses a lie, Ibn Kathir has Qatadah and others explaining ilhad as disbelief and stubbornness, which is closer to as-Suddi's answer. At-Tabari introduces the answer of Ibn 'Abbas (RA) as a report about people exchanging the meanings of Allah's Book. The disagreement is real, though each answer names something done to the verses.",
            "bn": "সব কিতাবে বর্ণনাগুলো হুবহু এক নয়। তাবারীর কাছে কাতাদার কথা আয়াতকে মিথ্যা বলা নিয়ে। অথচ ইবন কাসীরের কাছে কাতাদা ও অন্যদের ব্যাখ্যায় ইলহাদ মানে কুফর ও জেদ, যা সুদ্দীর উত্তরের বেশি কাছাকাছি। ইবন আব্বাস (রাঃ)-এর উত্তরটিকে তাবারী তুলে ধরেন আল্লাহর কিতাবের অর্থ বদলে ফেলার খবর হিসেবে। মতভেদটা সত্যিকারের। তবে প্রতিটি উত্তরই এমন কিছুর নাম বলে, যা আয়াতের সঙ্গে করা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Left as Wide as It Came",
          "bn": "যতটা ব্যাপক, ততটাই থাক"
        },
        "p": [
          {
            "en": "At-Tabari does not choose among the five. All of them, he says, are close in meaning, because lahd and ilhad mean leaning. A person can lean away from Allah's verses by denying them, by mocking them with whistling and clapping, by parting from them in stubbornness, or by distorting them and changing their meanings. No view, for him, is more correct than this: the statement should stay general, as our Lord made it general. Al-Qurtubi, after listing the same answers, closes even more briefly: their sense is close.",
            "bn": "পাঁচটির মধ্যে তাবারী কোনোটি বেছে নেন না। তাঁর কথায়, সবগুলোর অর্থ কাছাকাছি, কারণ লাহদ ও ইলহাদ মানে হেলে পড়া। আল্লাহর আয়াত থেকে মানুষ হেলে যেতে পারে তা অস্বীকার করে, শিস আর হাততালি দিয়ে ঠাট্টা করে, জেদের বশে তা ছেড়ে দিয়ে, কিংবা তা বিকৃত করে ও তার অর্থ বদলে দিয়ে। তাঁর কাছে এর চেয়ে সঠিক কোনো মত নেই: আমাদের রব কথাটা যেমন ব্যাপক রেখেছেন, তেমন ব্যাপকই থাকুক। একই উত্তরগুলো সাজিয়ে কুরতুবীও শেষ করেন খুব ছোট করে: অর্থ কাছাকাছি।"
          },
          {
            "en": "As-Sa'di arrives at a similar breadth by a shorter road. Ilhad in Allah's verses, he says, is leaning with them away from what is right, in whatever way it happens. He then sets out two ways. One is to deny and reject the verses and call the one who brought them a liar. The other is to distort them, turning them from their true meaning and fixing on them meanings that Allah did not intend. The first refuses the words. The second keeps the words and moves the sense, and the reflection on 41:42 takes up that second way.",
            "bn": "সা'দী আরও সংক্ষেপে প্রায় একই ব্যাপকতায় পৌঁছান। তাঁর কথায়, আল্লাহর আয়াতে ইলহাদ মানে আয়াতকে সঠিক জায়গা থেকে হেলিয়ে দেওয়া, তা যেভাবেই হোক। এরপর তিনি দুটি পথ দেখান। একটি হলো আয়াত অস্বীকার ও প্রত্যাখ্যান করা, আর যিনি তা নিয়ে এসেছেন তাঁকে মিথ্যাবাদী বলা। অন্যটি হলো আয়াতকে বিকৃত করা, আসল অর্থ থেকে ঘুরিয়ে দিয়ে এমন অর্থ বসানো যা আল্লাহ চাননি। প্রথম পথে শব্দটাই মানা হয় না। দ্বিতীয় পথে শব্দ ঠিক থাকে, সরে যায় অর্থ। এই দ্বিতীয় পথ নিয়ে কথা আছে ৪১:৪২ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Known From Outside and Within",
          "bn": "ভেতর-বাহির সবই জানা"
        },
        "p": [
          {
            "en": "Then comes the reply to every kind of leaning, and it is only three words long in Arabic: la yakhfawna 'alayna, they are not hidden from Us. At-Tabari hears a threat in it. We know them, he paraphrases, and We lie in wait for them when they come to Us; on arriving they will learn what painful punishment they are to meet. Ibn Kathir calls it a severe threat and a firm warning: Allah knows who deviates in His verses, His names and His attributes, and will repay it. The Fire has not been mentioned yet. First they are told only that they are known.",
            "bn": "এরপর সব রকম হেলে পড়ার জবাব আসে, আরবিতে মাত্র তিনটি শব্দে: লা ইয়াখফাওনা আলাইনা, তারা আমার কাছ থেকে লুকানো নয়। তাবারী এতে হুমকি শোনেন। তাঁর ভাষায়: আমি তাদের জানি, তারা যখন আমার কাছে আসবে, আমি তাদের অপেক্ষায় থাকব। এসে পৌঁছালেই তারা জানবে, কী যন্ত্রণাদায়ক শাস্তি তাদের সামনে। ইবন কাসীর একে বলেন কঠিন হুমকি ও জোরালো সতর্কবাণী: আল্লাহর আয়াত, নাম ও গুণাবলিতে কে ইলহাদ করে তা তিনি জানেন, আর তার প্রতিফল দেবেন। আগুনের কথা এখনো আসেনি। প্রথমে শুধু জানিয়ে দেওয়া হয়, তাদের চেনা আছে।"
          },
          {
            "en": "As-Sa'di says how far that knowledge goes: Allah is aware of such a person's outward and inward. Ma'arif al-Qur'an notices something in the phrasing. To say that they are not hidden suggests that this was a thing they wanted to hide. Whistling over a recitation can be heard by anyone nearby, but a meaning quietly moved may pass unnoticed by everyone who hears it. Before Allah that difference disappears. The loud one and the quiet one are equally known to Him.",
            "bn": "এ জানা কত দূর পৌঁছায়, সা'দী তা বলে দেন: এমন মানুষের ভেতর-বাহির দুটোই আল্লাহর জানা। মাআরিফুল কুরআন কথার ধরনে একটা ইশারা লক্ষ করে। তারা লুকানো নয় বলার মানে, এ ছিল এমন কিছু যা তারা লুকাতে চেয়েছিল। তিলাওয়াতের উপর শিস দিলে আশপাশের সবাই শোনে। কিন্তু চুপচাপ একটা অর্থ সরিয়ে দিলে শ্রোতাদের কেউ হয়তো টেরই পায় না। আল্লাহর কাছে এ দুইয়ের তফাত থাকে না। যে শব্দ করে আর যে চুপচাপ করে, দুজনকেই তিনি সমান জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "One Is Thrown, One Arrives",
          "bn": "একজনকে ছুড়ে ফেলা হয়, একজন আসে"
        },
        "p": [
          {
            "en": "Next the verse asks: is he who is thrown into the Fire better, or he who comes secure on the Day of Resurrection? The two halves are not built alike. The first is thrown, yulqa, a verb in which something is done to him; al-Qurtubi adds, on his face. The second comes, ya'ti, by his own movement, and the word for his state is aminan, secure. A listener might expect the Garden to be named against the Fire. Instead, the verse sets against the Fire a person who has nothing to fear.",
            "bn": "এরপর প্রশ্ন: যাকে আগুনে ছুড়ে ফেলা হবে সে ভালো, নাকি যে কিয়ামতের দিন নিরাপদ হয়ে আসবে? প্রশ্নের দুই অংশ একভাবে গড়া নয়। প্রথমজনকে ফেলা হয়, ইউলকা। যা ঘটে, তার উপর ঘটানো হয়। কুরতুবী যোগ করেন, মুখের উপর। দ্বিতীয়জন আসে, ইয়া'তী। সে আসে নিজেই, আর তার অবস্থা আমিনান, নিরাপদ। আগুনের বিপরীতে জান্নাতের নাম আসবে, শ্রোতার এমনটাই মনে হতে পারে। কিন্তু আয়াত আগুনের বিপরীতে দাঁড় করায় এমন একজনকে, যার ভয়ের কিছু নেই।"
          },
          {
            "en": "The commentators fill in what he is secure from. At-Tabari, as-Sa'di and al-Muyassar all say, from the punishment of Allah, and the last two add that he is deserving of His reward. Two commentators also answer the question outright. Ibn Kathir restates it as, are this and this equal? and replies that they are not. As-Sa'di says it is well known that the second is better. The verse itself leaves the listener to say it. The reflections on 27:90 and 39:24 set this same question beside their own verses.",
            "bn": "কিসের ভয় নেই, তাফসীরকারেরা তা বলে দেন। তাবারী, সা'দী ও মুয়াসসার তিন জায়গাতেই আছে: আল্লাহর শাস্তি থেকে সে নিরাপদ। শেষের দুই জায়গায় আরও আছে, সে তাঁর সওয়াবের হকদার। দুজন তাফসীরকার প্রশ্নের জবাবও সরাসরি দিয়ে দেন। ইবন কাসীর ঘুরিয়ে বলেন, এ আর ও কি সমান? নিজেই জবাব দেন, সমান নয়। সা'দী বলেন, দ্বিতীয়জনই যে ভালো, তা জানা কথা। আয়াত নিজে উত্তরটা মুখে আনার ভার শ্রোতার উপর রাখে। ২৭:৯০ ও ৩৯:২৪ আয়াতের আলোচনায় এই প্রশ্নই সেই আয়াতগুলোর পাশে রাখা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Names Then, No Names Now",
          "bn": "নাম তখনকার, এখনকার কারও নয়"
        },
        "p": [
          {
            "en": "Some reports tie the question to particular people. Al-Baghawi and al-Qurtubi relay from Muqatil an occasion of revelation about one opponent of the Prophet ﷺ. Both also list suggestions for who it is that comes secure, and al-Qurtubi's longer list runs from the Prophet ﷺ and some of his Companions to the believers as a whole. Neither book gives a chain for any of this, so only the topic is mentioned here and the names are left out. Ibn Bahr, also in al-Qurtubi, keeps it general: the disbeliever is thrown, the believer comes secure. At-Tabari gives no name.",
            "bn": "কিছু বর্ণনায় প্রশ্নটাকে নির্দিষ্ট মানুষের সঙ্গে জোড়া হয়েছে। বাগাভী ও কুরতুবী মুকাতিল থেকে নাযিলের একটি উপলক্ষ আনেন, যা নবী ﷺ-এর এক বিরোধীকে নিয়ে। নিরাপদ হয়ে কে আসবেন, তা নিয়েও দুজনেই কয়েকটি মত জানান। কুরতুবীর তালিকাটা বেশি লম্বা, তাতে নবী ﷺ ও তাঁর কয়েকজন সাহাবী থেকে শুরু করে সব মুমিনের কথাই আছে। এসবের কোনো সনদ এ দুই কিতাবে নেই। তাই এখানে শুধু বিষয়টুকু বলা হলো, নামগুলো বাদ রাখা হলো। কুরতুবীর কাছেই ইবন বাহর কথাটাকে ব্যাপক রাখেন: ফেলা হবে কাফিরকে, নিরাপদে আসবে মুমিন। তাবারী কারও নাম নেন না।"
          },
          {
            "en": "Whichever answer a reader follows, the names belong to that time. The verse describes people who turned away from Allah's verses, and what they will meet when they come to Him. It licenses nothing against any living person or community, and it hands nobody a label to fix on someone else. The knowledge it speaks of is Allah's: they are not hidden from Us, it says, and it does not ask the listener to find them. None of the commentaries read here attaches a hadith to the verse.",
            "bn": "যে উত্তরই নেওয়া হোক, নামগুলো সেই সময়ের। আয়াত বর্ণনা করে তাদের কথা, যারা আল্লাহর আয়াত থেকে মুখ ফিরিয়েছিল, আর তাঁর কাছে এলে তারা কী পাবে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। অন্যের গায়ে এঁটে দেওয়ার মতো কোনো তকমাও এ আয়াত কারও হাতে তুলে দেয় না। যে জানার কথা এখানে আছে, তা আল্লাহর। বলা হয়েছে, তারা আমার কাছ থেকে লুকানো নয়। তাদের খুঁজে বের করতে শ্রোতাকে বলা হয়নি। এখানে দেখা তাফসীরগুলোর কোনোটিই আয়াতটির সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "An Order With a Warning Inside",
          "bn": "আদেশের সুরে সাবধানবাণী"
        },
        "p": [
          {
            "en": "I'malu ma shi'tum: do what you will. Heard alone, it could sound like leave. No commentator read here takes it that way. Mujahid called it a threat, and Ibn Kathir names ad-Dahhak and 'Ata' al-Khurasani with him. At-Tabari says it is a threat from Allah that has come out in the form of a command. Al-Qurtubi explains the order of the sentences: now that you know the two are not equal, repayment is something you cannot avoid. The reflections on 17:64, 18:29 and 39:15 show other commands that work this way.",
            "bn": "ই'মালূ মা শি'তুম: তোমরা যা চাও করো। আলাদা করে শুনলে অনুমতি মনে হতে পারে। এখানে দেখা কোনো তাফসীরকার তা মনে করেননি। মুজাহিদ একে বলেছেন হুমকি। ইবন কাসীর তাঁর সঙ্গে দাহহাক ও আতা আল-খুরাসানীর নামও নেন। তাবারী বলেন, এ আল্লাহর পক্ষ থেকে হুমকি, যা এসেছে আদেশের চেহারায়। কুরতুবী বাক্যের ক্রমটা বুঝিয়ে দেন: দুজন যে সমান নয় তা তোমরা জেনে গেছ, এখন প্রতিফল এড়ানোর উপায় নেই। এভাবে বলা আরও আদেশের কথা আছে ১৭:৬৪, ১৮:২৯ ও ৩৯:১৫ আয়াতের আলোচনায়।"
          },
          {
            "en": "To whom is it said? Al-Muyassar addresses it to those who deviate: do, you deviators, what you will. Ibn Kathir calls it a threat to the disbelievers, yet explains it as whatever you do of good or evil. As-Sa'di opens it widest. Truth has been made clear from falsehood, he says, and the road that saves from the road that destroys. So if you wish, take the road of right guidance, which leads to your Lord's pleasure and His Garden; and if you wish, take the road of error, which angers your Lord and leads to the home of misery.",
            "bn": "কথাটা কাকে বলা? মুয়াসসারে সম্বোধন ইলহাদকারীদের: তোমরা যারা বাঁকা পথ ধরেছ, যা চাও করো। ইবন কাসীর একে বলেন কাফিরদের প্রতি হুমকি, তবে ব্যাখ্যা করেন এভাবে: ভালো বা মন্দ যা-ই করো। সা'দীর কাছে কথাটা সবচেয়ে খোলা। তিনি বলেন, সত্য আর মিথ্যা আলাদা হয়ে গেছে, বাঁচার পথ আর ধ্বংসের পথও। এবার চাইলে হিদায়াতের পথে চলো, যা পৌঁছায় তোমাদের রবের সন্তুষ্টি ও তাঁর জান্নাতে। চাইলে গোমরাহির পথে চলো, যা তোমাদের রবকে অসন্তুষ্ট করে আর পৌঁছায় দুর্ভাগ্যের ঘরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Safety Still Within Reach",
          "bn": "নিরাপত্তা এখনো নাগালে"
        },
        "p": [
          {
            "en": "After setting the two side by side, at-Tabari turns to the first and says of this disbeliever that if he believes in Allah's verses and follows what Allah commands and forbids, Allah will make him secure on the Day of Resurrection from the punishment He warned him of. Whoever comes secure, he says, is so because of his belief in Allah. So the question in the verse is put to people who can still change which half of it describes them.",
            "bn": "দুজনকে পাশাপাশি রাখার পর তাবারী প্রথমজনের দিকে ফেরেন। বলেন, এই কাফির যদি আল্লাহর আয়াতে ঈমান আনে, তাঁর আদেশ-নিষেধ মেনে চলে, তবে যে শাস্তির ব্যাপারে তিনি তাকে সাবধান করেছেন, কিয়ামতের দিন তা থেকে তাকে নিরাপদ রাখবেন। আর নিরাপদ হয়ে যে আসে, তাঁর কথায়, সে নিরাপদ আল্লাহর উপর ঈমানের কারণে। তার মানে প্রশ্নটা এমন মানুষদের সামনে রাখা, যারা এখনো প্রথম অংশ থেকে দ্বিতীয় অংশে সরে আসতে পারে।"
          },
          {
            "en": "The last words hold the whole verse together: innahu bima ta'maluna basir, He sees what you do. At-Tabari turns them to all people: Allah has full knowledge of your deeds, O people, and nothing of them is hidden from Him. Al-Baghawi draws the result: He knows, so He will repay you for it. The verse began with some who were not hidden and ends with everyone seen. As-Sa'di says He repays you according to your states and your deeds, which will be a warning to some and a relief to others.",
            "bn": "শেষ কথাটা গোটা আয়াতকে ধরে রাখে: ইন্নাহূ বিমা তা'মালূনা বাসীর, তোমরা যা করো তিনি তা দেখেন। তাবারী কথাটা ফেরান সব মানুষের দিকে: হে মানুষ, তোমাদের কাজের পুরো খবর আল্লাহর কাছে আছে, তার কিছুই তাঁর কাছে গোপন নয়। বাগাভী ফলটা বলে দেন: তিনি জানেন, তাই এর প্রতিফল দেবেন। আয়াত শুরু হয়েছিল কিছু মানুষকে নিয়ে, যারা লুকানো নয়। শেষ হলো এ কথায় যে সবাইকে তিনি দেখেন। সা'দী বলেন, তিনি প্রতিফল দেন তোমাদের অবস্থা ও আমল অনুযায়ী। কারও কাছে এ কথা সতর্কবাণী, কারও কাছে স্বস্তি।"
          },
          {
            "en": "That leaves something to do with the verse besides wondering whom it meant. When the Qur'an is recited near me, do I go quiet, or talk over it? When a verse asks for something I would rather not give, do I start looking for a way round it? Nobody else may ever know the answer, and the verse has already said who does. The same seeing covers what is done right and never noticed: a recitation listened to, an order followed when no one was there. Belief and obedience, in at-Tabari's account, are how a person comes to that Day secure.",
            "bn": "তাই আয়াতটি কাকে নিয়ে, তা ভাবা ছাড়াও পাঠকের করার কিছু আছে। কাছে কুরআন তিলাওয়াত হলে আমি কি চুপ করি, নাকি তার উপর দিয়ে কথা বলে যাই? কোনো আয়াত যখন এমন কিছু চায় যা দিতে মন চায় না, আমি কি তখন পাশ কাটানোর রাস্তা খুঁজি? উত্তরটা আর কেউ হয়তো কখনো জানবে না। কে জানেন, আয়াত তা আগেই বলে দিয়েছে। সেই দেখার মধ্যে আছে চোখে না পড়া ভালো কাজও: মন দিয়ে শোনা একটি তিলাওয়াত, কেউ না থাকতেও মেনে চলা একটি আদেশ। তাবারীর ব্যাখ্যায় ঈমান আর আনুগত্য নিয়েই মানুষ সেদিন নিরাপদ হয়ে আসে।"
          }
        ]
      }
    ]
  },
  "41:42": {
    "sections": [
      {
        "h": {
          "en": "Where the Sentence Breaks Off",
          "bn": "যেখানে বাক্য থেমে যায়"
        },
        "p": [
          {
            "en": "La ya'tihi al-batilu min bayni yadayhi wa-la min khalfihi: falsehood cannot come to it from before it or from behind it. The verse completes a description that begins in the verse before. Verse 41:41 opens, Indeed, those who disbelieve in the Reminder when it came to them, and then turns, without finishing that thought, to the Book itself: and indeed it is a mighty Book. At-Tabari and Ibn Kathir take the Reminder to be the Qur'an, and al-Qurtubi says this is the view of all, because it mentions the rulings people need.",
            "bn": "লা ইয়া'তীহিল বাতিলু মিন বাইনি ইয়াদাইহি ওয়া লা মিন খালফিহি: মিথ্যা এর কাছে আসতে পারে না, না সামনে দিয়ে, না পেছন দিয়ে। কথাটা শুরু হয়েছে আগের আয়াতে। ৪১:৪১ আয়াত বলে, যারা উপদেশবাণী এসে পৌঁছানোর পর তা অস্বীকার করেছে। এরপর সেই কথা শেষ না করেই আয়াত চলে যায় কিতাবের দিকে: আর নিশ্চয়ই এটি এক মহাপরাক্রান্ত কিতাব। তাবারী ও ইবন কাসীর এখানে যিকর বা উপদেশবাণী বলতে কুরআনকেই বোঝেন। কুরতুবী বলেন, এ ব্যাপারে সবাই একমত, কারণ মানুষের প্রয়োজনীয় বিধিবিধানের কথা এতে আছে।"
          },
          {
            "en": "Where is the rest of the first sentence? Al-Qurtubi says its predicate is left unstated, to be understood as they will perish, or they will be punished. Another view makes the predicate those are being called from a distant place, further on in 41:44. He reports an-Nahhas as saying the first is the choice of all the grammarians he knew of. Al-Baghawi gives both, phrasing the first as they will be repaid for their disbelief, and al-Muyassar fills the gap the first way. Just before, 41:40 had warned that those who twist Allah's verses are not hidden from Him.",
            "bn": "প্রথম বাক্যের বাকি অংশ কোথায়? কুরতুবী বলেন, এর বিধেয় উহ্য রাখা হয়েছে। বুঝে নিতে হবে: তারা ধ্বংস হবে, অথবা শাস্তি পাবে। আরেক মত হলো, বিধেয়টি আছে আরও পরে, ৪১:৪৪ আয়াতে: তাদের ডাকা হচ্ছে বহু দূরের জায়গা থেকে। কুরতুবী নাহহাসের বরাতে জানান, তাঁর জানামতে সব ব্যাকরণবিদ প্রথম মতটিই বেছে নিয়েছেন। বাগাভী দুটো মতই আনেন, প্রথমটিকে বলেন: কুফরির প্রতিফল তারা পাবে। মুয়াসসার শূন্যস্থান পূরণ করে প্রথম মত অনুযায়ী। এর ঠিক আগে ৪১:৪০ আয়াত সতর্ক করেছে, যারা আল্লাহর আয়াতকে বাঁকা পথে নেয়, তারা তাঁর কাছে গোপন নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Mighty Against Every Hand",
          "bn": "কোনো হাত যেখানে পৌঁছায় না"
        },
        "p": [
          {
            "en": "Our verse reads like an unpacking of the word 'aziz, mighty, at the end of 41:41. At-Tabari explains it as mighty because Allah has made it so, guarding it from everyone who wants to substitute, distort or alter it, whether human, jinn or rebellious devil. Through his chain he reports Qatadah: Allah made it mighty because it is His speech, and guarded it from falsehood. As-Suddi says: mighty against Satan. Ibn Kathir reads it as unassailable, a Book no one can hope to match, and as-Sa'di as impregnable against anyone who comes at it with distortion or harm.",
            "bn": "আমাদের আয়াতটি যেন ৪১:৪১-এর শেষ শব্দ আযীয, অর্থাৎ মহাপরাক্রান্ত, তার ব্যাখ্যা। তাবারী বলেন, এটি আযীয কারণ আল্লাহ একে মর্যাদা দিয়েছেন। মানুষ, জিন বা অবাধ্য শয়তান, যে-ই একে বদলাতে, বিকৃত করতে বা পাল্টাতে চায়, তার হাত থেকে তিনি একে রক্ষা করেছেন। নিজের সনদে তিনি কাতাদার কথা আনেন: আল্লাহ একে মর্যাদা দিয়েছেন কারণ এটি তাঁর কালাম, আর মিথ্যা থেকে একে রক্ষা করেছেন। সুদ্দী বলেন: শয়তানের নাগালের বাইরে। ইবন কাসীরের ব্যাখ্যায় এর আঙিনা দুর্ভেদ্য, এর মতো কিছু আনার আশা কেউ করতে পারে না। সা'দীর ভাষায়, বিকৃতি বা অনিষ্টের মতলবে যে-ই আসুক, এ কিতাব তার কাছে অজেয়।"
          },
          {
            "en": "Al-Qurtubi collects more. From Ibn Abbas: dear to Allah, and in another report, beyond people's power to produce its like. Others say it deserves to be honoured, with no idle talk allowed over it. Al-Baghawi, from al-Kalbi from Ibn Abbas, has noble with Allah, and from Qatadah: Allah gave it might, so falsehood finds no way to it. That last phrase leads straight into our verse. Ibn Kathir, on our verse, makes the same link: there is no path for corruption to reach it, because it is sent down from the Lord of the worlds.",
            "bn": "কুরতুবী আরও কয়েকটি মত জড়ো করেন। ইবন আব্বাস (রাঃ) থেকে: আল্লাহর কাছে প্রিয়। আরেক বর্ণনায়: এর মতো কিছু বলা মানুষের সাধ্যের বাইরে। কেউ বলেন, এর সম্মান করা উচিত, একে ঘিরে বাজে কথা চলবে না। বাগাভী কালবীর সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন: আল্লাহর কাছে সম্মানিত। আর কাতাদা থেকে: আল্লাহ একে এমন মর্যাদা দিয়েছেন যে মিথ্যা এর দিকে কোনো পথ পায় না। শেষ কথাটা সোজা আমাদের আয়াতে গিয়ে মেলে। ইবন কাসীরও আমাদের আয়াতের ব্যাখ্যায় একই যোগসূত্র টানেন: একে নষ্ট করার কোনো পথ নেই, কারণ এটি নাযিল হয়েছে জগতসমূহের রবের কাছ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is the Falsehood?",
          "bn": "বাতিল বলতে কে বা কী"
        },
        "p": [
          {
            "en": "At-Tabari opens by noting that the people of interpretation differed over the clause. Sa'id ibn Jubayr, in his chain, says: an-nakir, disavowal, cannot come to it from before it or from behind it; al-Qurtubi reports him as saying at-takdhib, being called a lie. Qatadah makes al-batil a person: it is Iblis, who cannot take any truth out of it or put any falsehood into it. As-Suddi agrees that al-batil here is Satan, and narrows the claim to the smallest unit: he cannot add a single letter to it or take one away.",
            "bn": "তাবারী শুরুতেই জানান, এ অংশের ব্যাখ্যায় তাফসীরকারেরা ভিন্নমত পোষণ করেছেন। তাঁর সনদে সাঈদ ইবন জুবাইর বলেন, আন-নাকীর, অর্থাৎ অস্বীকৃতি, এর কাছে আসতে পারে না, না সামনে দিয়ে, না পেছন দিয়ে। কুরতুবী তাঁর কথা আনেন আত-তাকযীব শব্দে, অর্থাৎ মিথ্যা বলে উড়িয়ে দেওয়া। কাতাদার কাছে বাতিল এক সত্তা। সে ইবলীস। কুরআন থেকে কোনো সত্য সে সরাতে পারে না, কোনো মিথ্যা এতে ঢোকাতেও পারে না। সুদ্দীও বলেন, এখানে বাতিল মানে শয়তান। তবে তিনি দাবিটা নামিয়ে আনেন সবচেয়ে ছোট এককে: একটি হরফও সে এতে যোগ করতে পারে না, একটিও বাদ দিতে পারে না।"
          },
          {
            "en": "Others take the word as a thing rather than a being. Al-Baghawi reports al-Zajjaj: the Qur'an is guarded from being reduced and from being added to, so on this reading al-batil is the addition and the omission themselves. Ma'arif al-Qur'an cites Abu Hayyan's al-Bahr al-Muhit to say the word is not confined to Satan: any falsehood or falsifier, from whatever source, fails against this Book. As-Sa'di joins the two: no devil of humans or jinn comes near it, not by theft, not by inserting what is not of it, and not by addition or omission.",
            "bn": "অন্যরা শব্দটিকে কোনো সত্তা না ধরে একটি বিষয় হিসেবে দেখেন। বাগাভী যাজ্জাজের কথা আনেন: কুরআন সুরক্ষিত, এ থেকে কিছু কমানো যায় না, এতে কিছু বাড়ানোও যায় না। এ ব্যাখ্যায় বাতিল মানে সেই বাড়ানো আর কমানো। মাআরিফুল কুরআন আবু হাইয়ানের আল-বাহরুল মুহীত থেকে বলে, শব্দটি শুধু শয়তানের জন্য নির্দিষ্ট নয়। যেকোনো মিথ্যা বা মিথ্যার কারিগর, উৎস যা-ই হোক, এ কিতাবের সামনে ব্যর্থ। সা'দী দুটি দিক মিলিয়ে দেন। মানুষ বা জিন, কোনো শয়তানই এর কাছে ঘেঁষতে পারে না: চুরি করে নয়, এর অংশ নয় এমন কিছু ঢুকিয়ে নয়, বাড়িয়ে বা কমিয়েও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Side Is Which",
          "bn": "সামনে কোনটি, পেছনে কোনটি"
        },
        "p": [
          {
            "en": "The two sides receive more readings than the word itself. Al-Zajjaj, through al-Baghawi, maps them onto the text: falsehood would come from before it if something were taken out, and from behind it if something were added. At-Tabari, after listing the views, gives the reading he holds most correct. No one with falsehood can, by his scheming, change it or turn any of its meanings from what they are, and that is coming at it from before; nor attach to it what is not of it, and that is coming at it from behind.",
            "bn": "শব্দটির চেয়ে দুই দিকের ব্যাখ্যা আরও বেশি। বাগাভীর বরাতে যাজ্জাজ দুই দিককে পাঠের সঙ্গে মিলিয়ে দেন। কিছু বাদ দেওয়া হলে মিথ্যা আসত সামনে দিয়ে, কিছু যোগ করা হলে আসত পেছন দিয়ে। তাবারী সব মত উল্লেখ করার পর নিজের কাছে যেটি সবচেয়ে সঠিক, তা জানান। বাতিলপন্থী কেউ ষড়যন্ত্র করে একে বদলাতে পারে না, এর কোনো অর্থকে আসল অর্থ থেকে সরাতে পারে না। এটিই সামনে দিয়ে আসা। আবার এর অংশ নয় এমন কিছু এর সঙ্গে জুড়েও দিতে পারে না। এটিই পেছন দিয়ে আসা।"
          },
          {
            "en": "Another group reads the sides as time. Al-Qurtubi reports al-Kalbi: nothing Allah sent down before it gives it the lie, and nothing comes down after it to void and abrogate it. Al-Baghawi reports Muqatil in nearly the same terms: no denial reaches it from the books before it, and no book comes after it to cancel it. Ibn Jurayj, in al-Qurtubi, turns the axis towards its reports: there is no falsehood in what it tells of what has passed, nor in what it tells of what is still to come.",
            "bn": "আরেক দল দুই দিককে দেখেন সময় হিসেবে। কুরতুবী কালবীর কথা আনেন: আল্লাহ এর আগে যা নাযিল করেছেন, তার কিছুই একে মিথ্যা প্রমাণ করে না। এর পরে এমন কিছু নামবে না, যা একে বাতিল বা রহিত করবে। বাগাভী মুকাতিলের কথা আনেন প্রায় একই ভাষায়: আগের কিতাবগুলো থেকে একে অস্বীকারের কিছু আসে না, আর পরে এমন কোনো কিতাব আসবে না যা একে বাতিল করবে। কুরতুবীর বর্ণনায় ইবন জুরাইজ বিষয়টাকে এর সংবাদের দিকে ঘুরিয়ে দেন: অতীত নিয়ে এটি যা জানায়, তাতে মিথ্যা নেই। ভবিষ্যতে যা ঘটবে বলে জানায়, তাতেও নেই।"
          },
          {
            "en": "Al-Qurtubi also relays from Ibn Abbas a reading along the chain of its sending: from before it means from Allah, and from behind it means from Jibril, nor from Muhammad ﷺ. Ma'arif al-Qur'an reports Qatadah and as-Suddi as taking the pair to mean from any side at all, and al-Muyassar says the same: from any of its sides, with nothing able to void it. At-Tabari chose one reading, which Ma'arif al-Qur'an calls very apt; al-Qurtubi and al-Baghawi set theirs down without ranking them. These pages leave the choice where the commentators left it.",
            "bn": "কুরতুবী ইবন আব্বাস (রাঃ) থেকে আরেকটি ব্যাখ্যা আনেন, যা নাযিলের ধারাবাহিকতা ধরে চলে। সামনে দিয়ে মানে আল্লাহর দিক থেকে, পেছন দিয়ে মানে জিবরীল (আঃ)-এর দিক থেকে, আর মুহাম্মাদ ﷺ-এর দিক থেকেও নয়। মাআরিফুল কুরআনের বর্ণনায় কাতাদা ও সুদ্দীর মতে এ জোড়া শব্দের অর্থ যেকোনো দিক থেকে। মুয়াসসারও একই কথা বলে: এর কোনো দিক থেকেই মিথ্যা আসে না, কোনো কিছুই একে বাতিল করতে পারে না। তাবারী একটি মত বেছে নিয়েছেন, আর মাআরিফুল কুরআন তাঁর ব্যাখ্যাকে খুবই যথাযথ বলেছে। কুরতুবী ও বাগাভী মতগুলো লিখে রেখেছেন, কোনোটিকে এগিয়ে রাখেননি। এখানেও সিদ্ধান্তটা সেখানেই থাকল, যেখানে তাফসীরকারেরা রেখে গেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Letters and Meanings Alike",
          "bn": "হরফও রক্ষিত, অর্থও"
        },
        "p": [
          {
            "en": "As-Sa'di draws the conclusion that the readings share. The Qur'an is guarded in its sending down, its words guarded and its meanings guarded, and the One who sent it down has taken its guarding upon Himself. Here he cites 15:9: Indeed, it is We who sent down the Reminder, and indeed, We will be its guardian. The guarding in his account is something Allah does, not something people achieve. Al-Muyassar puts it the same way: the Book is mighty because Allah made it so and preserved it from every change and substitution.",
            "bn": "সা'দী সব ব্যাখ্যার অভিন্ন সিদ্ধান্তটা টেনে আনেন। নাযিলের সময়েই কুরআন সুরক্ষিত, এর শব্দ সুরক্ষিত, এর অর্থও সুরক্ষিত। যিনি নাযিল করেছেন, এর হেফাজতের দায়িত্ব তিনি নিজেই নিয়েছেন। এখানে তিনি ১৫:৯ উদ্ধৃত করেন: নিশ্চয়ই আমিই উপদেশবাণী নাযিল করেছি, আর আমিই এর হেফাজতকারী। তাঁর ব্যাখ্যায় এই হেফাজত আল্লাহর কাজ, মানুষের অর্জন নয়। মুয়াসসারও একইভাবে বলে: কিতাবটি মহাপরাক্রান্ত, কারণ আল্লাহ একে মর্যাদা দিয়েছেন এবং সব রকম পরিবর্তন ও বদল থেকে রক্ষা করেছেন।"
          },
          {
            "en": "Ma'arif al-Qur'an presses the point about meaning. It argues that the guarding is not limited to the words, since the Qur'an is the name of both words and meanings, and that its meanings and rulings were safeguarded through the Prophet ﷺ and his Companions. It uses at-Tabari's line, through Abu Hayyan, to name two routes of tampering: open addition or deletion, which it assigns to the front, and covert distortion of meaning by false interpretation, which it assigns to the back. At-Tabari's own wording, quoted above, pairs the sides the other way round.",
            "bn": "মাআরিফুল কুরআন অর্থের দিকটায় জোর দেয়। তার যুক্তি, হেফাজত শুধু শব্দে সীমাবদ্ধ নয়, কারণ কুরআন শব্দ ও অর্থ দুয়েরই নাম। নবী ﷺ ও তাঁর সাহাবিদের মাধ্যমে এর অর্থ ও বিধানও রক্ষা পেয়েছে। আবু হাইয়ানের মাধ্যমে তাবারীর ব্যাখ্যা নিয়ে সে বিকৃতির দুটি পথের কথা বলে। একটি প্রকাশ্যে যোগ করা বা বাদ দেওয়া, যাকে সে সামনে দিয়ে আসা বলে। অন্যটি ভুল ব্যাখ্যা দিয়ে গোপনে অর্থ বিকৃত করা, যাকে বলে পেছন দিয়ে আসা। অথচ আগে উদ্ধৃত তাবারীর নিজের ভাষায় দুই দিকের জোড় উল্টো।"
          },
          {
            "en": "The difference in pairing changes little in substance. Both accounts name the same two routes, a change to the text and a change to its sense, and both say that neither succeeds. Ma'arif adds a plain observation about the text: it is read and recited across the world, held by heart by hundreds of thousands, and if anyone makes even a slight slip in reciting it, young and old, scholars and the unlettered, raise their voices to correct him. Anyone who has heard a reciter corrected mid-prayer has seen it in small.",
            "bn": "জোড় মেলানোর এই পার্থক্যে মূল কথার তেমন হেরফের হয় না। দুই ব্যাখ্যাতেই একই দুটি পথের কথা আছে: পাঠে পরিবর্তন আর অর্থে পরিবর্তন। দুটোতেই বলা হয়েছে, কোনো পথেই সফল হওয়া যায় না। মাআরিফুল কুরআন পাঠ নিয়ে একটি সাধারণ পর্যবেক্ষণও যোগ করে। সারা দুনিয়ায় এটি পড়া ও তিলাওয়াত করা হয়, লক্ষ লক্ষ মানুষের এটি মুখস্থ। কেউ তিলাওয়াতে সামান্য ভুল করলেও ছোট-বড়, আলেম ও নিরক্ষর সবাই তা শুধরে দিতে আওয়াজ তোলে। নামাযের মধ্যে ইমামের ভুল শুধরে দিতে যিনি শুনেছেন, তিনি এর ছোট্ট নমুনা দেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "From the Wise, the Praised",
          "bn": "প্রজ্ঞাময়, প্রশংসিতের কাছ থেকে"
        },
        "p": [
          {
            "en": "Tanzilun min hakimin hamid: a revelation from a Lord Wise and Praiseworthy. Ibn Kathir reads this second half as the reason for the first: falsehood has no path to it because it is sent down from the Lord of the worlds, and that is why He said a revelation from a Lord Wise and Praiseworthy. Wise, he says, in His sayings and His acts; hamid in the sense of mahmud, praised, in all that He commands and forbids, everything in it praiseworthy in its outcomes and its aims. The source of the Book answers for its soundness.",
            "bn": "তানযীলুম মিন হাকীমিন হামীদ: মহাপ্রজ্ঞাময়, প্রশংসিত সত্তার কাছ থেকে নাযিলকৃত। ইবন কাসীর এই দ্বিতীয় অংশকে প্রথম অংশের কারণ হিসেবে পড়েন। মিথ্যা এর কাছে আসার পথ পায় না, কারণ এটি নাযিল হয়েছে জগতসমূহের রবের কাছ থেকে। এজন্যই বলা হয়েছে, মহাপ্রজ্ঞাময়, প্রশংসিত সত্তার কাছ থেকে নাযিলকৃত। তাঁর ব্যাখ্যায় তিনি হাকীম তাঁর কথায় ও কাজে। আর হামীদ মানে মাহমূদ, প্রশংসিত। তিনি যা আদেশ করেন ও যা নিষেধ করেন, তার সবকিছুর পরিণাম ও লক্ষ্য প্রশংসনীয়। কিতাব কোথা থেকে এসেছে, সেটিই এর নির্ভুলতার জামিন।"
          },
          {
            "en": "At-Tabari reads hakim as possessing wisdom in managing His servants and directing them to what is good for them, and hamid as praised for the favours He has given them. As-Sa'di says He is wise in His creation and His command, putting each thing in its place, and praised for His attributes of perfection, His justice and His bounty. For that reason, he adds, His Book holds complete wisdom, securing benefit and warding off harm. Al-Qurtubi gives two short glosses: from Ibn Abbas, wise in His creation; from Qatadah, wise in His command.",
            "bn": "তাবারীর ব্যাখ্যায় হাকীম মানে বান্দাদের বিষয় পরিচালনায় এবং তাদের কল্যাণের দিকে চালিত করায় প্রজ্ঞার অধিকারী। আর হামীদ মানে তাদের দেওয়া নিয়ামতের জন্য প্রশংসিত। সা'দী বলেন, তিনি সৃষ্টিতে ও আদেশে প্রজ্ঞাময়, প্রতিটি জিনিস যথাস্থানে রাখেন। পূর্ণতার গুণাবলি, ইনসাফ ও অনুগ্রহের জন্য তিনি প্রশংসিত। এ কারণেই, সা'দী যোগ করেন, তাঁর কিতাবে আছে পরিপূর্ণ প্রজ্ঞা, যা কল্যাণ এনে দেয় আর অনিষ্ট দূর করে। কুরতুবী দুটি সংক্ষিপ্ত ব্যাখ্যা দেন। ইবন আব্বাস (রাঃ) থেকে: সৃষ্টিতে প্রজ্ঞাময়। কাতাদা থেকে: আদেশে প্রজ্ঞাময়।"
          }
        ]
      },
      {
        "h": {
          "en": "Comfort in the Next Line",
          "bn": "পরের আয়াতেই সান্ত্বনা"
        },
        "p": [
          {
            "en": "Al-Baghawi ends his note on our verse with one sentence: then He consoled His Prophet ﷺ over their denial. That consolation is 41:43, nothing is said to you except what was already said to the messengers before you. Ibn Kathir reports Qatadah, as-Suddi and others on it: just as you have been denied, they were denied, and just as they bore their people's harm with patience, so should you. The order matters. First the Book is declared beyond the reach of falsehood; then the one who brings it is told that rejection does not touch that.",
            "bn": "আমাদের আয়াতের আলোচনা বাগাভী শেষ করেন একটি বাক্যে: এরপর আল্লাহ তাদের অস্বীকারের ব্যাপারে তাঁর নবী ﷺ-কে সান্ত্বনা দিলেন। সেই সান্ত্বনা ৪১:৪৩ আয়াত: তোমাকে তা-ই বলা হচ্ছে, যা তোমার আগের রাসূলদেরও বলা হয়েছিল। ইবন কাসীর এ আয়াতে কাতাদা, সুদ্দী ও অন্যদের ব্যাখ্যা আনেন: তোমাকে যেমন অস্বীকার করা হয়েছে, তাঁদেরও তেমনি করা হয়েছিল। তাঁরা যেমন নিজ কওমের কষ্ট ধৈর্যের সঙ্গে সয়েছেন, তুমিও তেমনি সয়ে যাও। ক্রমটা লক্ষ করার মতো। আগে ঘোষণা আসে, কিতাব মিথ্যার নাগালের বাইরে। তারপর বাহককে জানানো হয়, মানুষের প্রত্যাখ্যান সেই সত্যকে ছোঁয় না।"
          },
          {
            "en": "Then 41:44 takes up the objection that the Qur'an might have come in a foreign tongue, and calls it guidance and healing for those who believe. The people these verses describe are those who rejected the Reminder when it came to them. The text describes what it describes, and it licenses nothing against any living person or community; it is not a verdict to pass on a neighbour. None of the commentaries fetched for this verse attaches a hadith to it, and none gives an occasion of revelation, so it is read here in its place in Fussilat.",
            "bn": "এরপর ৪১:৪৪ আয়াত সেই আপত্তির জবাব দেয় যে কুরআন অনারব ভাষায় এলে কী হতো, আর ঘোষণা করে, মুমিনদের জন্য এটি হিদায়াত ও শিফা। এ আয়াতগুলো বর্ণনা দেয় তাদের, যারা উপদেশবাণী আসার পর তা প্রত্যাখ্যান করেছিল। আয়াত যা বর্ণনা করে, ঠিক ততটুকুই বলে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ থেকে মেলে না। প্রতিবেশীর উপর রায় দেওয়ার জন্যও এ আয়াত নয়। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটি এর সঙ্গে কোনো হাদীস যুক্ত করেনি, নাযিলের কোনো প্রেক্ষাপটও উল্লেখ করেনি। তাই আয়াতটিকে এখানে পড়া হয়েছে সূরা ফুসসিলাতে এর নিজের অবস্থানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Reader Comes In",
          "bn": "পাঠকের ভাগে যা থাকে"
        },
        "p": [
          {
            "en": "Every commentator above makes the guarding Allah's work. None of them hands it to the reader. Yet two verses earlier, 41:40 speaks of those who yulhiduna in Allah's verses, and Ibn Kathir reports Ibn Abbas defining ilhad as putting words in places that are not theirs. At-Tabari's chosen reading names exactly that as one of falsehood's two routes: turning a meaning away from what it is. The text stays as it was sent down. What remains open to any reader is the private route, a verse quietly bent towards what he wanted it to say.",
            "bn": "উপরের সব তাফসীরকারের কাছে হেফাজত আল্লাহর কাজ। তাঁদের কেউই এ দায়িত্ব পাঠকের হাতে তুলে দেননি। তবু দুই আয়াত আগে ৪১:৪০ বলেছে তাদের কথা, যারা আল্লাহর আয়াতে ইলহাদ করে। ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে আনেন, ইলহাদ মানে কথাকে তার জায়গা থেকে সরিয়ে অন্য জায়গায় বসানো। তাবারীর বেছে নেওয়া ব্যাখ্যায় মিথ্যার দুটি পথের একটি ঠিক এটাই: কোনো অর্থকে তার আসল অর্থ থেকে সরিয়ে দেওয়া। পাঠ যেমন নাযিল হয়েছিল, তেমনই আছে। যে পথ যেকোনো পাঠকের সামনে খোলা থাকে, তা ব্যক্তিগত পথ: নিজের মনমতো অর্থের দিকে চুপচাপ একটি আয়াতকে বাঁকিয়ে নেওয়া।"
          },
          {
            "en": "That makes the verse a question as well as a statement. If falsehood cannot reach this Book from before or behind, the only falsehood I can bring to it is my own, carried in with the questions I refuse to ask. The commentators show a way to read against that: set the clause beside its neighbours, hear how the people of interpretation differed, and let a disagreement stand where they let it stand. A revelation from the Wise, the Praiseworthy deserves a reader who expects to be corrected by it.",
            "bn": "তাই আয়াতটি একই সঙ্গে ঘোষণা, আবার প্রশ্নও। মিথ্যা যদি সামনে বা পেছন কোনো দিক দিয়েই এ কিতাবে পৌঁছাতে না পারে, তবে এর কাছে আমি যে মিথ্যা নিয়ে যেতে পারি, তা কেবল আমার নিজের। যে প্রশ্নগুলো আমি করতে চাই না, সেগুলোর আড়ালেই তা ঢোকে। তাফসীরকারেরা এর বিপরীতে পড়ার একটা ধারা দেখিয়ে দেন। আয়াতের অংশটিকে পাশের আয়াতগুলোর সঙ্গে মিলিয়ে দেখা, তাফসীরকারদের মতভেদ মন দিয়ে শোনা, আর তাঁরা যেখানে মতভেদ রেখে গেছেন সেখানে তা থাকতে দেওয়া। মহাপ্রজ্ঞাময়, প্রশংসিত সত্তার কাছ থেকে আসা কিতাব এমন পাঠকের হক রাখে, যে এর কাছে শোধরানোর আশায় আসে।"
          }
        ]
      }
    ]
  },
  "41:43": {
    "sections": [
      {
        "h": {
          "en": "From the Book to Its Bearer",
          "bn": "কিতাব থেকে কিতাবের বাহকের দিকে"
        },
        "p": [
          {
            "en": "Ma yuqalu laka illa ma qad qila li-r-rusuli min qablik: nothing is said to you except what was already said to the messengers before you. The two verses before it spoke of people who disbelieved in the Reminder when it came to them, and of the Book itself, mighty and closed to falsehood. Now the surah turns from the Book to the man who recites it. The reflection on 41:42 follows that Book; here the subject is the person who has to stand and hear it refused.",
            "bn": "মা ইউকালু লাকা ইল্লা মা কাদ কীলা লিররুসুলি মিন কাবলিক: আপনাকে শুধু তা-ই বলা হচ্ছে, যা আপনার আগের রাসূলদেরও বলা হয়েছিল। এর আগের দুই আয়াতে ছিল সেই লোকদের কথা, যারা উপদেশবাণী আসার পর তা অস্বীকার করেছে। আর ছিল খোদ কিতাবের কথা, যা পরাক্রমশালী, মিথ্যা যার কাছে ঘেঁষতে পারে না। এবার সূরা কিতাব থেকে ফিরে তাকায় তাঁর দিকে, যিনি তা তিলাওয়াত করে শোনান। কিতাবের আলোচনা আছে ৪১:৪২ আয়াতের তাদাব্বুরে। এখানে কথা সেই মানুষটিকে নিয়ে, যাঁকে সামনে দাঁড়িয়ে প্রত্যাখ্যান শুনতে হয়।"
          },
          {
            "en": "The verse has seventeen words and two sentences. The first looks back along the line of messengers; the second names what belongs to your Lord. Between them something is left open. The verb yuqalu, is said, does not tell us who is speaking or what they say. That is where the commentators do their work. Most of those read here give one answer, the talk of the deniers. Al-Qurtubi gives that answer first and then records others, and the verse sounds different under each of them.",
            "bn": "আয়াতটিতে সতেরোটি শব্দ, দুটি বাক্য। প্রথম বাক্য পেছন ফিরে রাসূলদের দীর্ঘ সারির দিকে তাকায়। দ্বিতীয়টি জানায় আপনার রবের কাছে কী আছে। মাঝখানে একটা কথা খোলা থেকে যায়। ইউকালু মানে বলা হয়, কিন্তু কে বলছে আর কী বলছে, শব্দটি তা জানায় না। তাফসীরকারদের কাজ শুরু হয় ঠিক এখানে। যাঁদের তাফসীর এখানে পড়া হয়েছে, তাঁদের বেশির ভাগের উত্তর একটাই: অস্বীকারকারীদের কথাবার্তা। কুরতুবী আগে এই উত্তরটিই দেন, তারপর আরও কয়েকটি মত তুলে ধরেন। একেক মতে আয়াতটি একেক রকম শোনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Old Words in New Mouths",
          "bn": "নতুন মুখে পুরোনো কথা"
        },
        "p": [
          {
            "en": "At-Tabari supplies the missing speaker. Allah is saying to His Prophet Muhammad ﷺ: these idolaters, who deny what you have brought them from your Lord, say to you only what the nations before them said to the messengers who came before you. Al-Muyassar puts it in nearly the same words. Al-Qurtubi names the content as hurt and denial, and says what the sentence is for: Allah is consoling His Prophet and comforting him. On this reading the verse does not argue with the deniers. It speaks past them, to him.",
            "bn": "কথাটা কার, তাবারী তা খুলে বলেন। আল্লাহ তাঁর নবী মুহাম্মদ ﷺ-কে বলছেন: আপনি রবের কাছ থেকে যা এনেছেন, এই মুশরিকরা তা অস্বীকার করছে। তারা আপনাকে নতুন কিছু বলছে না। তাদের আগের জাতিগুলো আগের রাসূলদের যা বলেছিল, এরাও তা-ই বলছে। মুয়াসসারের ভাষাও প্রায় একই। কুরতুবী বলেন, কথাগুলো ছিল কষ্ট দেওয়া আর মিথ্যাবাদী বলা। বাক্যটির উদ্দেশ্যও তিনি জানান: আল্লাহ তাঁর নবীকে সান্ত্বনা দিচ্ছেন, তাঁর মন হালকা করছেন। এই অর্থে আয়াতটি অস্বীকারকারীদের সঙ্গে তর্কে নামে না। তাদের পাশ কাটিয়ে সরাসরি তাঁর সঙ্গে কথা বলে।"
          },
          {
            "en": "Two early voices stand behind this. At-Tabari carries Qatadah saying that Allah consoles His Prophet ﷺ here, as you hear, and explaining the verse by another, 51:52: no messenger came to those before them but they said, a sorcerer or a madman. He carries as-Suddi too: they say only what the idolaters said to the messengers before you. Al-Baghawi picks one word out of that old stock. The prophets before you were called sorcerer, as you are called sorcerer, and they were denied as you have been denied.",
            "bn": "এই ব্যাখ্যার পেছনে আছে প্রথম যুগের দুজনের কথা। তাবারী কাতাদার বক্তব্য আনেন: তোমরা যেমন শুনছ, আল্লাহ এখানে তাঁর নবী ﷺ-কে সান্ত্বনা দিচ্ছেন। কাতাদা আয়াতটি বোঝান আরেকটি আয়াত দিয়ে, ৫১:৫২: তাদের আগের লোকদের কাছে যে রাসূলই এসেছেন, তারা বলেছে, জাদুকর কিংবা পাগল। সুদ্দীর কথাও তাবারী আনেন: আপনার আগের রাসূলদের মুশরিকরা যা বলেছিল, এরা কেবল তা-ই বলে। পুরোনো সেই ভাণ্ডার থেকে বাগাভী একটি শব্দ তুলে আনেন। আগের নবীদেরও জাদুকর বলা হয়েছিল, যেমন আপনাকে বলা হয়। তাঁদেরও মিথ্যাবাদী বলা হয়েছিল, যেমন আপনাকে বলা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Objections Match",
          "bn": "আপত্তিগুলো এত মেলে কেন"
        },
        "p": [
          {
            "en": "As-Sa'di asks how close the likeness runs. What is said to you, he explains, is of the same kind as what was said to them, and perhaps they even spoke the very same words. Then he gives examples. All the nations that denied their messengers were astonished at being called to worship Allah alone with no partner, and they pushed the call back by every means they could. They said, you are only humans like us. And they demanded signs of their messengers which the messengers were under no obligation to bring.",
            "bn": "মিলটা কতখানি, সা'দী সেটা খতিয়ে দেখেন। তিনি বলেন, আপনাকে যা বলা হচ্ছে তা আগের রাসূলদের বলা কথারই জাতের। এমনও হতে পারে যে তারা হুবহু একই কথা বলেছে। এরপর তিনি উদাহরণ দেন। যেসব জাতি রাসূলদের অস্বীকার করেছে, শরিক ছাড়া এক আল্লাহর ইবাদতের ডাক শুনে তারা সবাই অবাক হয়েছে, আর সাধ্যমতো সব পথে সেই ডাক ফিরিয়ে দিয়েছে। তারা বলেছে, তোমরা তো আমাদের মতোই মানুষ। রাসূলদের কাছে তারা এমন সব নিদর্শনও দাবি করেছে, যা এনে দেওয়া রাসূলদের দায়িত্ব ছিল না।"
          },
          {
            "en": "The words he quotes stand in 36:15, spoken by the people of a town to those sent to them, and 14:10 has nearly the same line. As-Sa'di then gives his reason for the match: since their hearts were alike in disbelief, their sayings were alike. He does not suggest that one generation taught the next. The likeness lies further in than speech. The reflection on 51:52 takes up that question at length. What 41:43 adds is the direction of the sentence, for here the old words are recalled for the sake of the one who has to hear them.",
            "bn": "যে কথাটি তিনি উদ্ধৃত করেন, তা আছে ৩৬:১৫ আয়াতে। এক জনপদের লোকেরা তাদের কাছে পাঠানো রাসূলদের এ কথা বলেছিল। ১৪:১০ আয়াতেও প্রায় একই বাক্য আছে। এত মিল কেন, সা'দী তার কারণও বলেন: কুফরে তাদের অন্তর একরকম ছিল, তাই তাদের কথাও হয়েছে একরকম। এক প্রজন্ম আরেক প্রজন্মকে শিখিয়ে দিয়েছে, এমন কথা তিনি বলেন না। মিলটা মুখের কথার চেয়ে গভীরে। ৫১:৫২ আয়াতের তাদাব্বুরে এ প্রশ্নের লম্বা আলোচনা আছে। ৪১:৪৩ যোগ করে কথার অভিমুখ। পুরোনো কথাগুলো এখানে মনে করানো হচ্ছে তাঁরই জন্য, যাঁকে এসব শুনতে হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Command Nobody Had to Spell",
          "bn": "না বলা এক নির্দেশ"
        },
        "p": [
          {
            "en": "The first sentence contains no command. It reports a fact and stops. Yet four of the commentaries read here hear an instruction inside it. At-Tabari: so be patient over the hurt that has reached you from them. Al-Muyassar: be patient over what befalls you on the path of calling to Allah. As-Sa'di: the messengers were patient when they were hurt and denied, so be patient as those before you were. In Ibn Kathir's wording the two halves balance: as they bore their people's harm, bear the harm of yours.",
            "bn": "প্রথম বাক্যটিতে কোনো আদেশ নেই। একটা সত্য জানিয়েই বাক্যটি থেমে যায়। তবু এখানে পড়া চারটি তাফসীর এর ভেতর একটা নির্দেশ শুনতে পায়। তাবারী বলেন, তাদের কাছ থেকে যে কষ্ট আপনি পেয়েছেন, তাতে সবর করুন। মুয়াসসার বলে, আল্লাহর দিকে ডাকার পথে যা সইতে হয়, তাতে সবর করুন। সা'দী বলেন, রাসূলেরা কষ্ট আর অস্বীকারের মুখে সবর করেছেন, আপনিও আগের সেই রাসূলদের মতো সবর করুন। ইবন কাসীরের ভাষায় দুই দিক সমান হয়ে দাঁড়ায়: তাঁরা নিজ কওমের দেওয়া কষ্ট সয়েছেন, আপনিও আপনার কওমের দেওয়া কষ্ট সয়ে যান।"
          },
          {
            "en": "At-Tabari words his advice in the Qur'an's own language. As the messengers of firm resolve were patient, he writes, which echoes 46:35, and he joins to it a phrase from 68:48; each verse has its own reflection. This tells us what kind of comfort is meant. The hurt is not denied, and no date is given for its end. He is told whose road he is on. The reflection on 7:82 recalls a moment in Sahih al-Bukhari (3) when Waraqa told the Prophet ﷺ, at the very start, that whoever brought such a message had met hostility.",
            "bn": "তাবারী পরামর্শটা দেন কুরআনেরই ভাষায়। দৃঢ়সংকল্প রাসূলেরা যেমন সবর করেছেন, তিনি লেখেন, আর তাতে ৪৬:৩৫ আয়াতের সুর বাজে। এর সঙ্গে তিনি ৬৮:৪৮ আয়াতের একটি অংশও জুড়ে দেন। দুটি আয়াতেরই আলাদা তাদাব্বুর আছে। সান্ত্বনাটা কেমন, এখান থেকে তা বোঝা যায়। কষ্টকে অস্বীকার করা হয়নি, কবে শেষ হবে তা-ও বলা হয়নি। শুধু জানানো হয়েছে, তিনি কাদের পথে আছেন। ৭:৮২ আয়াতের তাদাব্বুরে সহীহ বুখারীর (৩) একটি মুহূর্তের কথা আছে। একেবারে শুরুতেই ওয়ারাকা নবী ﷺ-কে জানিয়েছিলেন, এমন বার্তা যিনিই এনেছেন, তাঁকে শত্রুতার মুখে পড়তে হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What If Revelation Is Meant?",
          "bn": "যদি ওহীর কথাই বোঝায়?"
        },
        "p": [
          {
            "en": "Al-Qurtubi then records a second view, introduced only with it is said. On this view the thing said to the Prophet ﷺ is not an insult at all. It is the command to worship Allah sincerely, and the sense becomes: nothing is said to you about devotion to Allah alone except what was revealed to those before you. The unnamed speaker is no longer the crowd. What comes down to him is what came down to them, for the revealed laws, he adds, do not differ in what concerns tawhid.",
            "bn": "কুরতুবী এরপর দ্বিতীয় একটি মত আনেন, শুধু 'বলা হয়েছে' কথাটি দিয়ে। এই মতে নবী ﷺ-কে যা বলা হচ্ছে তা মোটেই গালি নয়। তা হলো ইখলাসের সঙ্গে আল্লাহর ইবাদত করার নির্দেশ। অর্থ দাঁড়ায়: একমাত্র আল্লাহর ইবাদতের ব্যাপারে আপনাকে তা-ই বলা হচ্ছে, যা আপনার আগের রাসূলদের কাছে ওহী করা হয়েছিল। তখন আড়ালের বক্তা আর জনতা থাকে না। তাঁদের কাছে যা নেমেছিল, তাঁর কাছেও তা-ই নামছে। কুরতুবী যোগ করেন, তাওহীদের বিষয়ে শরীয়তগুলোর মধ্যে কোনো ভিন্নতা নেই।"
          },
          {
            "en": "He supports it with 39:65: it was revealed to you and to those before you that if you associate others with Allah, your deeds will surely come to nothing. Then he draws the consequence. You have called them only to what all the prophets call to, so there is no sense in their objecting to you. Here too there is comfort, though it comes from another side. On the first view he shares the messengers' treatment; on this view he shares their message, and an objection to him is an objection to them all.",
            "bn": "এর সমর্থনে তিনি ৩৯:৬৫ আয়াত আনেন: আপনার কাছে আর আপনার আগের যাঁরা, তাঁদের কাছে ওহী করা হয়েছে যে, আপনি শিরক করলে আপনার আমল অবশ্যই নষ্ট হয়ে যাবে। তারপর তিনি এর ফল টানেন। সব নবী যেদিকে ডাকেন, আপনি তাদের কেবল সেদিকেই ডেকেছেন। তাই আপনার উপর তাদের আপত্তির কোনো মানে হয় না। সান্ত্বনা এখানেও আছে, তবে তা আসে অন্য দিক থেকে। প্রথম মতে রাসূলদের সঙ্গে তাঁর মিল পাওয়া আচরণে। এই মতে মিল বয়ে আনা বার্তায়। তখন তাঁর উপর আপত্তি মানে তাঁদের প্রত্যেকের উপরই আপত্তি।"
          },
          {
            "en": "Where does each view come from? Ibn Kathir reports the first from Qatadah, as-Suddi and others, says it is the choice of at-Tabari, and observes that neither at-Tabari nor Ibn Abi Hatim relates any other. That is a remark about what those two collectors recorded, not a verdict on the view al-Qurtubi adds. Al-Qurtubi puts the same view first but does not reject the second. So the two are left here as they stand in the books: the first reported from named early voices, the second recorded without a name attached.",
            "bn": "কোন মত কোথা থেকে এসেছে? ইবন কাসীর প্রথম মতটি বর্ণনা করেন কাতাদা, সুদ্দী ও আরও কয়েকজনের কাছ থেকে। তিনি বলেন, তাবারী এটিই বেছে নিয়েছেন। তিনি আরও লক্ষ করেন, তাবারী কিংবা ইবন আবী হাতিম কেউই এ ছাড়া অন্য কোনো মত বর্ণনা করেননি। কথাটি ওই দুই সংকলকের সংগ্রহ নিয়ে, কুরতুবীর আনা অন্য মতটি নিয়ে কোনো রায় নয়। কুরতুবীও এ মতটি আগে রাখেন, তবে দ্বিতীয়টি নাকচ করেন না। তাই বইয়ে যেভাবে আছে, এখানেও দুটি মত সেভাবেই রইল: প্রথমটি এসেছে প্রথম যুগের কয়েকজনের নামে, দ্বিতীয়টি এসেছে কারও নাম ছাড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked, Joined, or Begun Afresh",
          "bn": "প্রশ্ন, জোড়া, নাকি নতুন শুরু"
        },
        "p": [
          {
            "en": "Al-Qurtubi has a third possibility for the opening word. Ma may be a question: what is said to you, except what was said to the messengers before you? The meaning lands close to the plain statement, but the tone shifts. A statement informs him. A question invites him to look for himself, to go through what he has been told and find one item that no messenger ever heard before him. Al-Qurtubi gives this in a single line and names no one for it; the remark about tone is a reader's, not his.",
            "bn": "প্রথম শব্দটি নিয়ে কুরতুবী তৃতীয় একটি সম্ভাবনার কথাও বলেন। মা এখানে প্রশ্ন হতে পারে: আপনার আগের রাসূলদের যা বলা হয়েছে, তা ছাড়া আর কী-ই বা বলা হচ্ছে আপনাকে? অর্থ সাধারণ বাক্যের কাছাকাছিই থাকে, বদলায় সুর। সাধারণ বাক্য তাঁকে খবর দেয়। প্রশ্ন তাঁকে নিজে দেখতে ডাকে: যা যা শুনেছেন, একে একে মনে করুন, এমন একটা কথাও কি আছে যা আগে কোনো রাসূল শোনেননি? কুরতুবী মতটি এক লাইনে বলেন, কারও নাম দেন না। আর সুর নিয়ে কথাটি পাঠকের, তাঁর নয়।"
          },
          {
            "en": "He also asks how the second sentence is tied to the first. Some make inna rabbaka, indeed your Lord, a fresh beginning, with what precedes it already complete. Others join it to ma yuqalu laka. Then the second sentence is itself the thing said: what you are told is that your Lord is a possessor of forgiveness and of painful punishment. Al-Qurtubi explains the result in a few words: you were commanded only to warn and to give good news. On that view the verse hands him the outline of his whole task.",
            "bn": "দ্বিতীয় বাক্য প্রথমটির সঙ্গে কীভাবে জুড়েছে, সে কথাও তিনি তোলেন। এক মতে ইন্না রাব্বাকা, নিশ্চয়ই আপনার রব, এখান থেকে নতুন কথা শুরু, আগের কথা আগেই পূর্ণ হয়ে গেছে। আরেক মতে এটি মা ইউকালু লাকা কথাটির সঙ্গে জোড়া। তখন দ্বিতীয় বাক্যটিই হয় সেই কথা, যা তাঁকে বলা হচ্ছে: আপনার রব ক্ষমার মালিক, আবার যন্ত্রণাদায়ক শাস্তিরও মালিক। কুরতুবী অল্প কথায় ফলটা বুঝিয়ে দেন: আপনাকে শুধু সতর্ক করতে আর সুসংবাদ দিতে আদেশ করা হয়েছে। এই মতে আয়াতটি তাঁর পুরো দায়িত্বের ছকটাই হাতে তুলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Forgiveness Before the Penalty",
          "bn": "শাস্তির আগে ক্ষমার কথা"
        },
        "p": [
          {
            "en": "Inna rabbaka la-dhu maghfiratin wa-dhu 'iqabin alim: indeed your Lord is a possessor of forgiveness and a possessor of painful penalty. Dhu, possessor of, is said twice, once for each. At-Tabari says who meets which. Forgiveness is for the sins of those who turn back to Him from their sins, by His pardoning them. The painful penalty is for whoever persists in his disbelief and his sins and dies persisting, before repenting of it. In his account the dividing line is not what a person once said to a messenger. It is whether he turned back in time.",
            "bn": "ইন্না রাব্বাকা লাযূ মাগফিরাতিন ওয়া যূ ইকাবিন আলীম: নিশ্চয়ই আপনার রব ক্ষমার মালিক, আর যন্ত্রণাদায়ক শাস্তিরও মালিক। যূ, অর্থাৎ অধিকারী, কথাটি দুবার এসেছে, দুটির জন্য আলাদা করে। কার ভাগে কোনটি, তাবারী তা বলেন। যারা গুনাহ ছেড়ে তাঁর দিকে ফিরে আসে, তিনি তাদের গুনাহ মাফ করে দেন, ক্ষমা তাদের জন্য। আর যে কুফর ও গুনাহে অটল থাকে এবং তওবা না করে সেই অবস্থাতেই মারা যায়, যন্ত্রণাদায়ক শাস্তি তার জন্য। তাঁর ব্যাখ্যায় সীমারেখাটা এই নয় যে, কেউ একদিন রাসূলকে কী বলেছিল। সীমারেখা হলো, সে সময় থাকতে ফিরে এসেছিল কি না।"
          },
          {
            "en": "Al-Baghawi, Ibn Kathir and al-Muyassar likewise give the forgiveness to those who repent; al-Baghawi adds, and believed in you. Al-Qurtubi divides it by company: forgiveness for you and your companions, painful punishment for your enemies. As-Sa'di hears an open door in it. After the call to patience, he says, Allah calls those people to repentance and to the means of forgiveness, and warns them against continuing in error. The forgiveness is immense, wiping out every sin for whoever gives it up and repents. On his reading the deniers themselves are being invited.",
            "bn": "বাগাভী, ইবন কাসীর ও মুয়াসসারও ক্ষমাকে রাখেন তওবাকারীদের জন্য। বাগাভী যোগ করেন, আর যে আপনার উপর ঈমান এনেছে। কুরতুবী ভাগ করেন পক্ষ ধরে: ক্ষমা আপনার ও আপনার সঙ্গীদের জন্য, যন্ত্রণাদায়ক শাস্তি আপনার শত্রুদের জন্য। সা'দী এখানে একটা খোলা দরজা দেখতে পান। তিনি বলেন, সবরের কথার পর আল্লাহ ওই লোকদের তওবার দিকে, মাগফিরাতের উপায়গুলোর দিকে ডাকছেন, আর ভুল পথে চলতে থাকার ব্যাপারে সতর্ক করছেন। সেই ক্ষমা বিশাল। যে গুনাহ ছেড়ে তওবা করে, তার সব গুনাহ তা মুছে দেয়। তাঁর ব্যাখ্যায় ডাকটা অস্বীকারকারীদেরও জন্য।"
          },
          {
            "en": "One report needs a careful word. Ibn Kathir relays from Ibn Abi Hatim, through Sa'id ibn al-Musayyab, a saying raised to the Prophet ﷺ when this verse came down, on the subject of Allah's pardon and His warning. Ibn Kathir gives it no grading here, so it is only mentioned, and nothing is built on it. No other commentary read here attaches a hadith to the verse. For the pairing of hope and fear, the reflections on 15:49 and 13:6 gather what the commentators and the sound collections offer.",
            "bn": "একটি বর্ণনার ব্যাপারে সতর্ক থাকা দরকার। ইবন কাসীর ইবন আবী হাতিম থেকে, সাঈদ ইবনুল মুসাইয়াবের সূত্রে, এই আয়াত নাযিলের সময়কার একটি কথা আনেন, যা নবী ﷺ-এর দিকে সম্পর্কিত। বিষয় আল্লাহর ক্ষমা ও তাঁর সতর্কবাণী। ইবন কাসীর এখানে এর মান জানাননি। তাই শুধু উল্লেখ করা হলো, এর উপর কোনো কথা দাঁড় করানো হলো না। এখানে পড়া অন্য কোনো তাফসীর আয়াতটির সঙ্গে হাদীস যুক্ত করেনি। আশা আর ভয়কে পাশাপাশি রাখার বিষয়ে তাফসীরকারদের কথা ও সহীহ সংকলনের বর্ণনা আছে ১৫:৪৯ ও ১৩:৬ আয়াতের তাদাব্বুরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Comfort That Cannot Be Borrowed",
          "bn": "যে সান্ত্বনা ধার করা যায় না"
        },
        "p": [
          {
            "en": "Some limits should be stated plainly. The verse describes what was said to the messengers and how Allah answered for His Prophet ﷺ. It licenses nothing against any living person or community, and it marks nobody today as an heir of those who denied. Nor can a teacher, a writer or a leader pick it up as a shield. The man consoled here was carrying revelation. When I am criticised, the critic may simply be right, and the honest first step is to check.",
            "bn": "কিছু সীমা সোজাসুজি বলে রাখা দরকার। রাসূলদের কী বলা হয়েছিল আর আল্লাহ তাঁর নবী ﷺ-কে কী জবাব দিয়েছেন, আয়াতটি তার বর্ণনা দেয়। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি এ আয়াত দেয় না। আজকের কাউকে সেই অস্বীকারকারীদের উত্তরসূরি বলেও চিহ্নিত করে না। কোনো শিক্ষক, লেখক বা নেতাও একে ঢাল বানাতে পারেন না। এখানে যাঁকে সান্ত্বনা দেওয়া হচ্ছে, তিনি ওহী বহন করছিলেন। আমার সমালোচনা হলে সমালোচকের কথা ঠিকও হতে পারে। সৎ মানুষের প্রথম কাজ তাই নিজেকে যাচাই করা।"
          },
          {
            "en": "What remains for the rest of us is still a great deal. Someone who is mocked for praying, or for refusing a dishonest gain, can remember that better people heard worse and stayed gentle and steady. They need not find a clever reply before the day ends. The commentators turn this memory into one instruction, patience, and the verse then moves straight on to forgiveness. It does not pause over how the insult should be paid back. That order is worth learning by heart before the next hard conversation.",
            "bn": "তবু আমাদের জন্য যা থাকে, তা কম নয়। নামাজ পড়ে বলে কাউকে নিয়ে হাসাহাসি হয়, অসৎ লাভ ফিরিয়ে দেয় বলে কাউকে খোঁটা শুনতে হয়। সে মনে করতে পারে, তার চেয়ে অনেক ভালো মানুষেরা আরও কঠিন কথা শুনেছেন, তবু কোমল আর স্থির থেকেছেন। দিন ফুরানোর আগেই মোক্ষম জবাব খুঁজে বের করতে হবে, এমন নয়। তাফসীরকারেরা এই স্মৃতি থেকে একটিই নির্দেশ বের করেন, সবর। আয়াতটিও এরপর সোজা চলে যায় ক্ষমার কথায়। অপমান কীভাবে ফিরিয়ে দিতে হবে, সে কথায় থামে না। পরের কঠিন আলাপের আগে এই ক্রমটা মনে গেঁথে নেওয়ার মতো।"
          },
          {
            "en": "The second sentence also asks something of the one who has been hurt. The same Lord who consoles him holds forgiveness open to whoever turns back, and on as-Sa'di's reading that includes the people who spoke the insult. So the believer who takes comfort from the first half has to make room for the second: to hope that the person who mocked him will repent, and to remember that he stands in need of the same forgiveness himself. Your Lord, the verse says, and it is to Him that both of them will return.",
            "bn": "যিনি কষ্ট পেয়েছেন, দ্বিতীয় বাক্যটি তাঁর কাছেও কিছু চায়। যে রব তাঁকে সান্ত্বনা দেন, সেই রবই ফিরে আসা প্রতিটি মানুষের জন্য ক্ষমার দরজা খোলা রাখেন। সা'দীর ব্যাখ্যায় অপমান যারা করেছে, তারাও এর বাইরে নয়। তাই প্রথম অংশ থেকে যে মুমিন সান্ত্বনা নেয়, দ্বিতীয় অংশের জন্যও তাকে মনে জায়গা রাখতে হয়। যে তাকে উপহাস করেছে, সে তওবা করুক, এই আশা তাকে রাখতে হয়। মনে রাখতে হয়, একই ক্ষমা তার নিজেরও দরকার। আয়াত বলে, আপনার রব। দুজনকেই শেষে তাঁর কাছেই ফিরতে হবে।"
          }
        ]
      }
    ]
  },
  "41:44": {
    "sections": [
      {
        "h": {
          "en": "A Complaint Staged in Advance",
          "bn": "আগেভাগে সাজানো এক আপত্তি"
        },
        "p": [
          {
            "en": "Just before this, the surah spoke of those who disbelieved in the Reminder when it came to them, and called the Qur'an a mighty Book that falsehood cannot approach from before it or behind it, 41:41 and 41:42. Then 41:43 told the Prophet ﷺ that nothing is said to him except what was said to the messengers before him. This verse takes up one thing being said to him. It opens with law, the word for a condition that never came true: and had We made it a non-Arabic Qur'an.",
            "bn": "এর ঠিক আগে সূরাটি তাদের কথা বলেছে, যারা যিকর তথা উপদেশবাণী আসার পর তা অস্বীকার করেছে। কুরআনকে বলেছে এক মহাপরাক্রমশালী কিতাব, যার সামনে বা পেছন থেকে মিথ্যা ঢুকতে পারে না (৪১:৪১ ও ৪১:৪২)। তারপর ৪১:৪৩ আয়াত নবী ﷺ-কে জানিয়েছে, তাঁকে যা বলা হচ্ছে তা আগের রাসূলদেরও বলা হয়েছিল। এ আয়াত ধরেছে তাঁকে বলা তেমনই একটা কথা। শুরু হয়েছে 'লাও' দিয়ে, যা এমন শর্তের শব্দ যা বাস্তবে ঘটেনি: আর আমি যদি একে অনারবি কুরআন বানাতাম।"
          },
          {
            "en": "Ibn Kathir reads the verse as a sequel. Allah had just described the Qur'an's eloquence and the precision of its wording and meaning, and still the idolaters did not believe. So He points out that their disbelief is a disbelief of 'inad and ta'annut, stubbornness and the hunt for difficulties. Ibn Kathir sets it beside 26:198 and 26:199, where even a non-Arab reciting it to them would not have won their belief. That verse imagines a foreign messenger; this verse imagines a foreign book. Either way, the answer they would give is already known.",
            "bn": "ইবন কাসীর আয়াতটিকে পড়েন আগের কথার ধারাবাহিকতা হিসেবে। আল্লাহ এইমাত্র কুরআনের বাগ্মিতা আর শব্দে ও অর্থে তার নিখুঁত গাঁথুনির কথা বলেছেন। তবু মুশরিকরা ঈমান আনেনি। তাই তিনি ধরিয়ে দেন, তাদের কুফর হলো 'ইনাদ ও তা'আন্নুত, অর্থাৎ জেদ আর ইচ্ছে করে জটিলতা খোঁজা। ইবন কাসীর এর পাশে রাখেন ২৬:১৯৮ ও ২৬:১৯৯ আয়াত, যেখানে কোনো অনারব তাদের কাছে তা পড়ে শোনালেও তারা ঈমান আনত না। সে আয়াত কল্পনা করে বিদেশি রাসূল, আর এ আয়াত কল্পনা করে বিদেশি কিতাব। যেটাই হোক, তাদের জবাব আগে থেকেই জানা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Foreign Book, an Arab Prophet",
          "bn": "কিতাব অনারবি, নবী আরব"
        },
        "p": [
          {
            "en": "The objection they would have raised has two parts. The first is lawla fussilat ayatuhu: why were its verses not made clear? Al-Qurtubi glosses it as made clear in our language, for we are Arabs and do not understand the foreign tongue. The second is a-a'jamiyyun wa-'arabiyy: something foreign, and an Arab? Al-Baghawi fills in the nouns: a foreign book and an Arab messenger? He calls it a question asked in rejection.",
            "bn": "তারা যে আপত্তি তুলত, তার দুটি অংশ। প্রথমটি 'লাওলা ফুসসিলাত আয়াতুহু': এর আয়াতগুলো স্পষ্ট করে বলা হলো না কেন? কুরতুবী ব্যাখ্যা করেন: আমাদের ভাষায় স্পষ্ট করা হলো না কেন, আমরা তো আরব, অনারবি ভাষা বুঝি না। দ্বিতীয়টি 'আ-আ'জামিয়্যুন ওয়া 'আরাবিয়্যুন': অনারবি আর আরব? বাগাভী শব্দ দুটো পূরণ করে দেন: কিতাব অনারবি আর রাসূল আরব? তাঁর মতে এটি অস্বীকারের সুরে করা প্রশ্ন।"
          },
          {
            "en": "At-Tabari gathers what the early generation said. Sa'id ibn Jubayr: had this Qur'an been foreign, they would have said, the Qur'an is foreign and Muhammad is an Arab. Mujahid: foreign of speech and Arab of man. As-Suddi gives their voice: we are an Arab people; what have we to do with foreignness? Ibn Kathir reports this meaning from Ibn 'Abbas, Mujahid, 'Ikrima, Sa'id ibn Jubayr, as-Suddi and others, and puts it as a question: how could foreign speech be sent down to an Arab addressee who does not understand it?",
            "bn": "প্রথম যুগের আলেমরা কী বলেছেন, তাবারী তা একত্র করেন। সাঈদ ইবন জুবাইর বলেন: এ কুরআন অনারবি হলে তারা বলত, কুরআন অনারবি আর মুহাম্মাদ আরব। মুজাহিদ বলেন: কথা অনারবি, মানুষটা আরব। সুদ্দী তাদের মুখের কথাটাই তুলে আনেন: আমরা আরব জাতি, অনারবি ভাষার সঙ্গে আমাদের কী সম্পর্ক? ইবন কাসীর এই অর্থ বর্ণনা করেন ইবন আব্বাস (রাঃ), মুজাহিদ, ইকরিমা, সাঈদ ইবন জুবাইর, সুদ্দী ও অন্যদের সূত্রে। তিনি প্রশ্নটা এভাবে রাখেন: যে আরব শ্রোতা অনারবি ভাষা বোঝে না, তার কাছে অনারবি কথা নাযিল হয় কী করে?"
          }
        ]
      },
      {
        "h": {
          "en": "A Question, or a Report",
          "bn": "প্রশ্ন, নাকি বিবরণ"
        },
        "p": [
          {
            "en": "The reciters read a-a'jamiyyun in several ways, and al-Qurtubi lists them. Abu Bakr, Hamza and al-Kisa'i read it with two hamzas, both pronounced, as a question. The people of the Hijaz, Abu 'Amr, Ibn Dhakwan and Hafs also read it as a question, but soften the second hamza, following their usual practice. On all of these readings the clause is, in al-Qurtubi's words, a question of rejection, asked by people who had already decided.",
            "bn": "'আ-আ'জামিয়্যুন' শব্দটি কারীরা একাধিকভাবে পড়েছেন, কুরতুবী তার তালিকা দেন। আবু বাকর, হামযা ও কিসাঈ পড়েছেন দুটি হামযা পুরোপুরি উচ্চারণ করে, প্রশ্নবোধক রূপে। হিজাযের কারীরা, আবু আমর, ইবন যাকওয়ান ও হাফসও প্রশ্ন হিসেবেই পড়েছেন। তবে নিজেদের নিয়ম অনুযায়ী তাঁরা দ্বিতীয় হামযাটি নরম করে উচ্চারণ করেন। কুরতুবীর ভাষায়, এসব পাঠের প্রতিটিতে বাক্যাংশটি অস্বীকারের প্রশ্ন। প্রশ্নকর্তারা আগেই মন ঠিক করে রেখেছে।"
          },
          {
            "en": "Another group read it with a single hamza, as a statement: al-Hasan, Abu al-'Aliya, Nasr ibn 'Asim, al-Mughira, and Hisham from Ibn 'Amir. The sense then, al-Qurtubi says, is: why were its verses not divided, some Arabic for the Arabs to understand and some foreign for the non-Arabs? At-Tabari ties this to a report from Sa'id ibn Jubayr that Quraysh asked for a Qur'an partly foreign and partly Arabic. The report is a Successor's word, not an established occasion of revelation. Ibn Kathir calls this reading more extreme in obstinacy.",
            "bn": "আরেক দল একটি হামযা দিয়ে, বিবরণ হিসেবে পড়েছেন: হাসান, আবুল আলিয়া, নাসর ইবন আসিম, মুগীরা, আর ইবন আমিরের সূত্রে হিশাম। কুরতুবী বলেন, তখন অর্থ দাঁড়ায়: এর আয়াতগুলো ভাগ করে দেওয়া হলো না কেন, কিছু আরবি যাতে আরবরা বোঝে, কিছু অনারবি যাতে অনারবরা বোঝে? তাবারী এ পাঠকে যুক্ত করেন সাঈদ ইবন জুবাইরের একটি বর্ণনার সঙ্গে, যাতে আছে কুরাইশ এমন কুরআন চেয়েছিল যার কিছু অনারবি, কিছু আরবি। বর্ণনাটি একজন তাবিঈর কথা, নাযিলের প্রতিষ্ঠিত কোনো প্রেক্ষাপট নয়। ইবন কাসীর বলেন, এই পাঠে জেদ আরও চরম।"
          },
          {
            "en": "Both scholars who weigh the readings come down on the same side. At-Tabari says the right reading is the one the reciters of the cities follow, the question, because the authorities agree on it. Al-Qurtubi closes his note: the sound reading is the reading as a question. Yet both readings picture the same people. In one they reject an imagined foreign book; in the other they ask for a mixed one. Either way the objection was ready before any book arrived.",
            "bn": "যে দুজন আলেম পাঠগুলো যাচাই করেছেন, দুজনেই একই দিকে গেছেন। তাবারী বলেন, সঠিক পাঠ সেটাই যা বিভিন্ন শহরের কারীরা পড়েন, অর্থাৎ প্রশ্নবোধক পাঠ, কারণ প্রামাণ্য আলেমরা এতে একমত। কুরতুবী তাঁর টীকা শেষ করেন এই বলে: বিশুদ্ধ পাঠ প্রশ্নবোধক পাঠ। তবু দুই পাঠেই ছবিটা একই মানুষের। একটিতে তারা কাল্পনিক এক অনারবি কিতাব প্রত্যাখ্যান করে, অন্যটিতে মিশ্র এক কিতাব দাবি করে। যেভাবেই হোক, কিতাব আসার আগেই আপত্তি তৈরি ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Own Tongue, on Purpose",
          "bn": "নিজেদের ভাষায়, ভেবেচিন্তেই"
        },
        "p": [
          {
            "en": "Al-Qurtubi asks why the Qur'an came in Arabic at all, and answers from the verse. Allah made clear that He sent it down in their tongue so that its inimitability would be firmly established, since they knew the kinds of speech, verse and prose, better than anyone. When they could not produce its like, that was among the clearest proofs that it is from Allah. Had it come in a foreign tongue, they would have had an easy reply: we know nothing of this language.",
            "bn": "কুরআন আরবিতে এল কেন, কুরতুবী এ প্রশ্ন তোলেন এবং আয়াত থেকেই উত্তর দেন। আল্লাহ স্পষ্ট করেছেন, তিনি একে তাদের ভাষায় নাযিল করেছেন যাতে এর ই'জায, অর্থাৎ অনুকরণের অসাধ্যতা, পাকাপোক্তভাবে প্রমাণিত হয়। কারণ কবিতা হোক বা গদ্য, কথার নানা ধরন তারা সবার চেয়ে ভালো জানত। তারা যখন এর মতো কিছু আনতে পারল না, সেটাই হলো এটি আল্লাহর পক্ষ থেকে আসার সবচেয়ে স্পষ্ট প্রমাণগুলোর একটি। অনারবি ভাষায় এলে তাদের হাতে সহজ জবাব থাকত: এ ভাষা আমরা জানিই না।"
          },
          {
            "en": "He draws a second point from it: the verse shows that the Qur'an is Arabic, sent down in the language of the Arabs and not foreign, and that when it is carried from Arabic into another language it is no longer Qur'an. As-Sa'di frames the same fact as a gift. Allah sent an Arabic Book to an Arab messenger in his people's tongue, to make things clear to them. He removed from His Book everything that could give the people of falsehood a doubt. The believers benefited from it and were raised by it; the others went the opposite way.",
            "bn": "এখান থেকে তিনি দ্বিতীয় আরেকটি কথা বের করেন। আয়াতটি দেখায়, কুরআন আরবি, নাযিল হয়েছে আরবদের ভাষায়, অনারবি নয়। আর আরবি থেকে অন্য ভাষায় নিলে তা আর কুরআন থাকে না। সা'দী একই বাস্তবতাকে দেখেন অনুগ্রহ হিসেবে। আল্লাহ আরব রাসূলের উপর তাঁর জাতির ভাষায় আরবি কিতাব নাযিল করেছেন, যাতে তাদের কাছে সব স্পষ্ট হয়। বাতিলপন্থীরা সন্দেহ করতে পারে এমন সবকিছু তিনি নিজের কিতাব থেকে দূর করে দিয়েছেন। মুমিনরা এর থেকে উপকৃত হয়েছে, এর মাধ্যমে উঁচুতে উঠেছে। অন্যদের অবস্থা হয়েছে উল্টো।"
          }
        ]
      },
      {
        "h": {
          "en": "Healing for Doubt, and More?",
          "bn": "সন্দেহের শিফা, নাকি আরও বেশি?"
        },
        "p": [
          {
            "en": "Qul huwa li-lladhina amanu hudan wa-shifa': say, it is, for those who believe, guidance and healing. At-Tabari explains huwa as the Qur'an and the believers as those who believe in Allah and His Messenger. Hudan, he says, is a clear setting out of the truth, and shifa' is healing from ignorance. He cites Qatada: Allah made it light, blessing and healing for the believers. As-Sa'di says it guides them to the path of right conduct and teaches them the useful knowledge by which full guidance is reached.",
            "bn": "'কুল হুওয়া লিল্লাযীনা আমানূ হুদাওঁ ওয়া শিফা': বলুন, যারা ঈমান এনেছে তাদের জন্য এ হলো হিদায়াত ও শিফা। তাবারী বলেন, 'হুওয়া' মানে কুরআন, আর মুমিন মানে যারা আল্লাহ ও তাঁর রাসূলের উপর ঈমান এনেছে। তাঁর ব্যাখ্যায় হুদা হলো সত্যকে স্পষ্ট করে তুলে ধরা, আর শিফা হলো অজ্ঞতা থেকে আরোগ্য। তিনি কাতাদার কথা আনেন: আল্লাহ একে মুমিনদের জন্য নূর, বরকত ও শিফা বানিয়েছেন। সা'দী বলেন, কুরআন তাদেরকে সঠিক পথের দিকে নিয়ে যায়, আর এমন উপকারী জ্ঞান শেখায় যা দিয়ে পূর্ণ হিদায়াত লাভ হয়।"
          },
          {
            "en": "On what the healing reaches, the commentators differ in range. Ibn Kathir keeps it to the heart: guidance for the believer's heart and healing for the doubts and uncertainty in people's breasts. The Muyassar names the doubts and diseases in the breasts. Al-Baghawi says healing for what is in the hearts, then adds, introduced with it is said, healing from pains. Al-Qurtubi folds both together: Allah made known that the Qur'an is guidance and healing for everyone who believes in it, from doubt, uncertainty and pains.",
            "bn": "শিফা কতদূর পৌঁছায়, এ নিয়ে তাফসীরকারদের কথার পরিধি এক নয়। ইবন কাসীর একে অন্তরেই সীমিত রাখেন: মুমিনের অন্তরের জন্য হিদায়াত, আর বুকের ভেতরের সন্দেহ ও সংশয়ের শিফা। মুয়াসসার বলে বুকের ভেতরের সন্দেহ ও রোগের কথা। বাগাভী বলেন, অন্তরে যা আছে তার শিফা। তারপর 'বলা হয়' কথাটি দিয়ে যোগ করেন: ব্যথা-বেদনা থেকে শিফা। কুরতুবী দুটোই এক বাক্যে বলেন: আল্লাহ জানিয়ে দিয়েছেন, যে কুরআনের উপর ঈমান আনে তার জন্য এটি হিদায়াত, আর সন্দেহ, সংশয় ও ব্যথা থেকে শিফা।"
          },
          {
            "en": "As-Sa'di names both plainly: healing from sicknesses of the body and of the heart. The reason he gives belongs to the heart: it restrains from bad character and the worst deeds, and urges the sincere repentance that washes away sins. Ma'arif al-Qur'an calls the cure for kufr, shirk, arrogance, envy and greed obvious, and says it heals bodily ailments too, on the evidence of experience. Al-Qurtubi, as-Sa'di and Ma'arif include the body; at-Tabari and Ibn Kathir stay with the heart. The 17:82 article sets out this question; this article gives no ruling on treatment by recitation.",
            "bn": "সা'দী দুটোই সোজাসুজি উল্লেখ করেন: শরীরের রোগ আর অন্তরের রোগ, দুয়েরই শিফা। তবে কারণ হিসেবে যা বলেন, তা অন্তরের: কুরআন মন্দ চরিত্র আর জঘন্য কাজ থেকে বিরত রাখে, আর এমন খাঁটি তওবার দিকে ডাকে যা গুনাহ ধুয়ে দেয়। মাআরিফুল কুরআন বলে, কুফর, শিরক, অহংকার, হিংসা ও লোভের মতো রোগের শিফা তো স্পষ্ট। অভিজ্ঞতার ভিত্তিতে এটি শরীরের রোগও সারায়। কুরতুবী, সা'দী ও মাআরিফ শরীরকেও ধরেন, আর তাবারী ও ইবন কাসীর থাকেন অন্তরের মধ্যে। ১৭:৮২ আয়াতের প্রবন্ধে প্রশ্নটির বিস্তারিত আলোচনা আছে। তিলাওয়াত দিয়ে চিকিৎসা নিয়ে এ প্রবন্ধ কোনো বিধান দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Heavy Ears, Clouded Sight",
          "bn": "কানে ভার, চোখে আঁধার"
        },
        "p": [
          {
            "en": "Wa-lladhina la yu'minuna fi adhanihim waqr: and those who do not believe, in their ears is a heaviness. At-Tabari describes a weight that keeps them from listening to this Qur'an, a deafness, so that they do not listen to it but turn away. As-Sa'di likewise pairs deafness with turning away. Al-Qurtubi says deafness to hearing the Qur'an, and adds: that is why they urged each other to make noise over it, which recalls their words in 41:26.",
            "bn": "'ওয়াল্লাযীনা লা ইউ'মিনূনা ফী আযানিহিম ওয়াকর': আর যারা ঈমান আনে না, তাদের কানে আছে ভার। তাবারী বলেন, এ এমন এক ভার, যা তাদেরকে এই কুরআন শোনা থেকে আটকে রাখে, এক রকম বধিরতা। ফলে তারা শোনে না, বরং মুখ ফিরিয়ে নেয়। সা'দীও বধিরতার সঙ্গে মুখ ফিরিয়ে নেওয়ার কথা জুড়ে দেন। কুরতুবী বলেন, কুরআন শোনার ব্যাপারে বধিরতা। সঙ্গে যোগ করেন: এ কারণেই তারা পরস্পরকে কুরআনের সময় হট্টগোল করতে বলত। ৪১:২৬ আয়াতে তাদের সেই কথাই আছে।"
          },
          {
            "en": "Wa-huwa 'alayhim 'aman: and it is a blindness upon them. At-Tabari reads the pronoun as the Qur'an: it is a blindness over the hearts of those who deny it, so they do not see its arguments against them or its admonitions. Qatada says they became blind and deaf to the Qur'an and gained nothing from it. Ibn Zayd says the blindness is disbelief. As-Sa'di explains how the same Book can do this: when they reject the truth, it adds blindness to their blindness. Ibn Kathir sets it beside 17:82, where it adds to the wrongdoers nothing but loss.",
            "bn": "'ওয়া হুওয়া আলাইহিম 'আমা': আর তা তাদের জন্য অন্ধত্ব। তাবারী সর্বনামটি দিয়ে কুরআনকেই বোঝেন: যারা একে মিথ্যা বলে, তাদের অন্তরের উপর এ এক অন্ধত্ব। ফলে তাদের বিরুদ্ধে এর প্রমাণ আর এর উপদেশ, কিছুই তারা দেখতে পায় না। কাতাদা বলেন, তারা কুরআনের ব্যাপারে অন্ধ ও বধির হয়ে গেছে, এর থেকে কোনো উপকার পায়নি। ইবন যায়দ বলেন, এই অন্ধত্ব হলো কুফর। একই কিতাব কীভাবে এমন করে, সা'দী তা ব্যাখ্যা করেন: তারা যখন সত্য প্রত্যাখ্যান করে, তখন অন্ধত্বের উপর অন্ধত্ব বাড়ে। ইবন কাসীর এর পাশে রাখেন ১৭:৮২ আয়াত, যেখানে বলা হয়েছে, জালিমদের জন্য তা ক্ষতি ছাড়া আর কিছু বাড়ায় না।"
          },
          {
            "en": "Here too there is a second reading. Most reciters read 'aman, a noun. At-Tabari reports that Ibn 'Abbas read 'amin, with the last letter vowelled i, an adjective describing the Qur'an; al-Qurtubi adds 'Abdullah ibn az-Zubayr, 'Amr ibn al-'As, Mu'awiya and Sulayman ibn Qatta, with the sense it is unclear to them. At-Tabari keeps the reading of the majority. Al-Qurtubi notes that Abu 'Ubayd chose it too, because people agreed on it and because a noun matches guidance and healing before it.",
            "bn": "এখানেও একটি দ্বিতীয় পাঠ আছে। অধিকাংশ কারী পড়েছেন 'আমা', বিশেষ্য হিসেবে। তাবারী জানান, ইবন আব্বাস (রাঃ) পড়েছেন 'আমিন', শেষ অক্ষরে যের দিয়ে, কুরআনের বিশেষণ হিসেবে। কুরতুবী এর সঙ্গে যোগ করেন আবদুল্লাহ ইবন যুবাইর (রাঃ), আমর ইবনুল আস (রাঃ), মুআবিয়া (রাঃ) ও সুলাইমান ইবন কাত্তার নাম। তখন অর্থ হয়: তাদের কাছে তা অস্পষ্ট। তাবারী অধিকাংশের পাঠই গ্রহণ করেন। কুরতুবী জানান, আবু উবাইদও সেটাই বেছে নিয়েছেন। কারণ মানুষ এতে একমত, আর আগের দুটি শব্দ হুদা ও শিফার মতো এটিও বিশেষ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "A Voice That Never Arrives",
          "bn": "যে ডাক পৌঁছায় না"
        },
        "p": [
          {
            "en": "Ula'ika yunadawna min makanin ba'id: those are being called from a far place. At-Tabari reports that the interpreters differed. Some took it as a likeness Allah draws for the blindness of their hearts to what the Qur'an sets out: they are like a man called by a voice from far off, who does not grasp what he is called to. He cites an Arab idiom. To a man slow to understand they say, you are being called from afar; to a quick one, you take things from near. Al-Qurtubi relays the same from the lexicographers.",
            "bn": "'উলাইকা ইউনাদাওনা মিম মাকানিম বা'ঈদ': তাদেরকে ডাকা হচ্ছে বহু দূরের জায়গা থেকে। তাবারী জানান, মুফাসসিররা এর অর্থ নিয়ে মতভেদ করেছেন। কেউ বলেছেন, এ এক উপমা। কুরআন যা খুলে বলে, তা বোঝার ব্যাপারে তাদের অন্তর অন্ধ, আর আল্লাহ সেটাকে তুলনা করেছেন এমন মানুষের সঙ্গে, যাকে দূর থেকে কেউ ডাকে, কিন্তু কীসের দিকে ডাকছে সে বোঝে না। তাবারী আরবদের একটা বাগধারা আনেন। যে দেরিতে বোঝে, তাকে তারা বলে: তোমাকে দূর থেকে ডাকা হচ্ছে। আর যে চট করে বোঝে, তাকে বলে: তুমি কাছ থেকে ধরো। কুরতুবীও ভাষাবিদদের সূত্রে একই কথা বলেন।"
          },
          {
            "en": "Mujahid, in at-Tabari and Ibn Kathir, says far from their hearts; al-Qurtubi gives the same gloss from 'Ali and Mujahid. Ibn Zayd turns the image toward a lost chance: they let slip the chance to accept the matter from near, by repenting and believing so that it would be accepted from them, and they refused. As-Sa'di says they are called to faith and do not answer, like a man too far off to hear the caller. Ibn Kathir compares 2:171, the one who shouts to what hears only a call and a cry.",
            "bn": "তাবারী ও ইবন কাসীরের বর্ণনায় মুজাহিদ বলেন: তাদের অন্তর থেকে বহু দূরে। কুরতুবী একই ব্যাখ্যা আনেন আলী (রাঃ) ও মুজাহিদের সূত্রে। ইবন যায়দ ছবিটাকে হারানো সুযোগের দিকে ঘুরিয়ে দেন: কাছ থেকেই বিষয়টা গ্রহণ করার সুযোগ ছিল। তওবা করে ঈমান আনলে তা কবুল হতো, কিন্তু তারা সে সুযোগ নষ্ট করেছে, অস্বীকার করেছে। সা'দী বলেন, তাদেরকে ঈমানের দিকে ডাকা হয়, কিন্তু তারা সাড়া দেয় না, ঠিক যেমন বহু দূরের মানুষ ডাক শুনতে পায় না। ইবন কাসীর তুলনা করেন ২:১৭১ আয়াতের সঙ্গে, যেখানে এমন কিছুকে চিৎকার করে ডাকা হয়, যা হাঁকডাক ছাড়া কিছুই শোনে না।"
          },
          {
            "en": "The second view places the call in the Hereafter. Ad-Dahhak, in at-Tabari, says a man will be called on the Day of Resurrection by the ugliest of his names; al-Qurtubi gives his words as from a far place, and adds that this is harsher in rebuke and disgrace. Al-Qurtubi also records, from the tafsir literature through an-Naqqash, as though they were called from the sky and do not hear. At-Tabari sets the two views side by side and does not choose between them. He also notes that some grammarians made this very clause the missing predicate of 41:41, those who disbelieved in the Reminder.",
            "bn": "দ্বিতীয় মতে ডাকটা আখিরাতের। তাবারীর বর্ণনায় দাহহাক বলেন, কিয়ামতের দিন মানুষকে তার সবচেয়ে কুৎসিত নামে ডাকা হবে। কুরতুবী তাঁর কথাটা আনেন 'দূরের জায়গা থেকে' শব্দসহ, আর যোগ করেন যে এতে তিরস্কার ও লাঞ্ছনা আরও কঠিন হয়। কুরতুবী তাফসীরের ধারা থেকে নাক্কাশের সূত্রে আরেকটি কথাও উল্লেখ করেন: যেন তাদেরকে আসমান থেকে ডাকা হচ্ছে, আর তারা শুনতে পাচ্ছে না। তাবারী দুই মত পাশাপাশি রাখেন, কোনোটিকে বেছে নেন না। তিনি আরও জানান, কোনো কোনো ব্যাকরণবিদ এই বাক্যাংশটিকেই ৪১:৪১ আয়াতের অনুক্ত বিধেয় ধরেছেন, যে আয়াত শুরু হয়েছে এভাবে: যারা যিকর অস্বীকার করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearing It From Near",
          "bn": "কাছ থেকে শোনা"
        },
        "p": [
          {
            "en": "None of the commentators consulted attaches a sound hadith to this verse; they explain it through its words, its readings and other verses. It also needs saying plainly that the verse describes what it describes: the objection the deniers of Quraysh would have raised, and the state of those who refuse the Qur'an once it has come. It licenses nothing against any living person or community, and it ranks no people above another by language. Its whole argument is about an excuse, and about hearts.",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। তাঁরা আয়াতটি ব্যাখ্যা করেছেন এর শব্দ, এর পাঠভেদ আর অন্যান্য আয়াতের সাহায্যে। কথাটা সোজাসুজি বলাও দরকার। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: কুরাইশের অস্বীকারকারীরা কোন আপত্তি তুলত, আর কুরআন আসার পর যারা তা প্রত্যাখ্যান করে তাদের অবস্থা কী। আজকের কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। ভাষার কারণে কোনো জাতিকে অন্য জাতির উপরেও তোলে না। এর পুরো যুক্তি একটা অজুহাত নিয়ে, আর অন্তর নিয়ে।"
          },
          {
            "en": "The idiom the commentators cite gives the reader a test. To someone who understands, the Arabs say, you hear from near. The Qur'an is the same Book for both listeners in this verse; what differs is the distance. It is the space between a heart that has already decided and a heart that is still listening. A reader who wants to hear from near can begin small: learn what a passage means, recite it without hurry, and ask it to heal a doubt that is actually there.",
            "bn": "তাফসীরকাররা যে বাগধারাটি আনেন, তা পাঠকের জন্য একটা পরীক্ষা। যে বোঝে, আরবরা তাকে বলে: তুমি কাছ থেকে শুনছ। এ আয়াতের দুই শ্রোতার জন্য কুরআন একই কিতাব। পার্থক্য শুধু দূরত্বে। তা হলো আগে থেকে মন ঠিক করে ফেলা অন্তর আর এখনো কান পেতে থাকা অন্তরের মাঝের ফাঁক। যে পাঠক কাছ থেকে শুনতে চান, তিনি ছোট করে শুরু করতে পারেন। একটা অংশের অর্থ জেনে নিন, তাড়াহুড়া ছাড়া তিলাওয়াত করুন। আর মনে সত্যিই যে সন্দেহটা আছে, সেটা সারানোর জন্য কুরআনের কাছেই যান।"
          }
        ]
      }
    ]
  },
  "41:46": {
    "sections": [
      {
        "h": {
          "en": "After a Disputed Book",
          "bn": "মতভেদের কিতাবের পরে"
        },
        "p": [
          {
            "en": "Man 'amila salihan fa-li-nafsihi, wa man asa'a fa-'alayha, wa ma rabbuka bi-zallamin li-l-'abid: whoever does righteousness, it is for his own soul; whoever does evil, it is against it; and your Lord is not unjust to the servants. The verse stands in a passage about a Book and the people who hear it. In 41:40 those who twist Allah's verses are told they are not hidden from Him: do whatever you will; He sees what you do. 41:44 then calls the Qur'an guidance and healing for those who believe.",
            "bn": "মান আমিলা সালিহান ফালিনাফসিহি, ওয়া মান আসাআ ফাআলাইহা, ওয়া মা রাব্বুকা বিযাল্লামিল লিল আবীদ। অর্থ: যে সৎকাজ করে, তা তার নিজের জন্য; যে মন্দ করে, তা তার নিজেরই বিপক্ষে; আর তোমার রব বান্দাদের প্রতি যুলমকারী নন। আয়াতটির জায়গা এমন এক অংশে, যার বিষয় আল্লাহর কিতাব আর সেই কিতাবের শ্রোতারা। ৪১:৪০ আয়াতে যারা আল্লাহর আয়াতকে বাঁকা পথে টানে, তাদের জানিয়ে দেওয়া হয়েছে, তারা তাঁর কাছে লুকানো নয়। যা খুশি করো, তোমরা যা করো তিনি তা দেখেন। এরপর ৪১:৪৪ আয়াত কুরআনকে বলেছে মুমিনদের জন্য হিদায়াত ও শিফা।"
          },
          {
            "en": "Then 41:45 turns to Musa (AS). He too was given the Book, and it was disputed; were it not for a word that had gone before from your Lord, the matter between them would already have been decided. Judgement between the disputing parties is held back. This verse then speaks of each person singly: what a deed does to the one who does it, and the Lord who wrongs no one. 'Your Lord' is addressed to the Prophet ﷺ, as in 41:43 and 41:45, and at-Tabari's gloss keeps the address: your Lord, O Muhammad.",
            "bn": "তারপর ৪১:৪৫ আয়াত ফিরে যায় মূসা (আঃ)-এর দিকে। তাঁকেও কিতাব দেওয়া হয়েছিল, আর তা নিয়ে মতভেদ হয়েছিল। তোমার রবের পক্ষ থেকে আগেই একটি কথা স্থির হয়ে না থাকলে তাদের মধ্যে ফয়সালা এতদিনে হয়েই যেত। বিবদমান পক্ষগুলোর বিচার তাই আপাতত মুলতবি। এরপর এ আয়াত প্রত্যেক মানুষের কথা বলে আলাদা করে: আমল তার কর্তার কী করে, আর সেই রবের কথা, যিনি কারও প্রতি যুলম করেন না। 'তোমার রব' কথাটি নবী ﷺ-কে সম্বোধন করে বলা, যেমন ৪১:৪৩ ও ৪১:৪৫ আয়াতে। তাবারীর ব্যাখ্যাতেও সম্বোধনটি রয়ে গেছে: হে মুহাম্মাদ, তোমার রব।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word Left Unsaid",
          "bn": "উহ্য থেকে যাওয়া শব্দ"
        },
        "p": [
          {
            "en": "Al-Qurtubi begins with the grammar: man 'amila salihan fa-li-nafsihi is a condition and its answer, and he runs straight on to wa man asa'a fa-'alayha, which has the same build. Both answers are clipped. Fa-li-nafsihi says only 'then for his soul', and fa-'alayha only 'then upon it'. What is for the soul, and what lies upon it, the verse does not say. Al-Baghawi, in the text fetched for this verse, quotes the verse and adds nothing of his own. The other commentators each supply the missing word, and their choices differ.",
            "bn": "কুরতুবী শুরু করেন ব্যাকরণ দিয়ে। মান আমিলা সালিহান ফালিনাফসিহি হলো শর্ত আর তার জবাব। এরপরই তিনি আনেন ওয়া মান আসাআ ফাআলাইহা, যার গড়নও একই। দুটো জবাবই ছাঁটা। ফালিনাফসিহি শুধু বলে 'তাহলে তার নফসের জন্য', আর ফাআলাইহা শুধু বলে 'তাহলে তার উপর'। নফসের জন্য কী, আর তার উপর কী চাপে, আয়াত তা খুলে বলে না। এ আয়াতের যে পাঠ আনা হয়েছে, তাতে বাগাভী আয়াতটি উদ্ধৃত করেই থেমে যান, নিজের কোনো কথা যোগ করেন না। বাকি মুফাসসিররা প্রত্যেকে উহ্য শব্দটি বসিয়ে দেন, আর তাঁদের বাছাই এক রকম নয়।"
          },
          {
            "en": "Ibn Kathir supplies benefit and its opposite: the benefit of it returns only to himself, and its wabal, the evil outcome, comes back only on him. The Muyassar supplies reward and burden: the reward of his deed is his, and the wizr, the load of his deed, is on him. As-Sa'di doubles each side: its benefit and its reward; its harm and its punishment. Al-Qurtubi's own wording is the shortest: whoever obeys, the reward is his; whoever does evil, the punishment is on him. At-Tabari alone supplies a verb, and his comes next.",
            "bn": "ইবন কাসীর বসান লাভ আর তার উল্টোটা: এর লাভ ফিরে আসে কেবল তার নিজের কাছে, আর এর ওয়াবাল, মানে মন্দ পরিণতি, পড়ে কেবল তারই উপর। মুয়াসসার বসায় সওয়াব আর বোঝা: আমলের সওয়াব তার, আর আমলের উইযর, মানে বোঝা, তার নিজের ঘাড়ে। সা'দী প্রতিটি দিক দ্বিগুণ করেন: এর উপকার ও সওয়াব, এর ক্ষতি ও শাস্তি। কুরতুবীর নিজের ভাষা সবচেয়ে ছোট: যে আনুগত্য করে, সওয়াব তার; যে মন্দ করে, শাস্তি তার উপর। কেবল তাবারী বসান একটি ক্রিয়া, আর তাঁর কথা আসছে এর পরেই।"
          }
        ]
      },
      {
        "h": {
          "en": "For the Soul, Upon the Soul",
          "bn": "নফসের পক্ষে, নফসের উপরে"
        },
        "p": [
          {
            "en": "The two answers turn on two small prepositions. Li, for, marks what is gained; 'ala, upon, marks what weighs down. The reference shifts as well: fa-li-nafsihi is 'for his soul', with the doer still in view, while fa-'alayha is 'upon it', pointing to the soul alone. The pairing is not unique to this verse. 45:15 repeats its first two clauses word for word and then ends differently: then to your Lord you will be returned. 6:104 uses the same pair for sight: whoever will see does so for his soul, and whoever is blind does harm against it.",
            "bn": "জবাব দুটো দাঁড়িয়ে আছে ছোট দুটি শব্দের উপর। লি মানে জন্য, তাতে বোঝায় যা লাভ হলো। আলা মানে উপর, তাতে বোঝায় যা ভার হয়ে চাপল। কার দিকে ইঙ্গিত, সেটাও বদলে যায়। ফালিনাফসিহি মানে 'তার নফসের জন্য', কর্তা তখনো চোখের সামনে। ফাআলাইহা মানে 'তার উপর', ইঙ্গিত শুধু নফসের দিকে। এ জোড়া কেবল এই আয়াতে নেই। ৪৫:১৫ আয়াত এর প্রথম দুই বাক্য হুবহু বলে, তারপর শেষ করে অন্যভাবে: তারপর তোমাদের রবের কাছেই তোমাদের ফিরিয়ে নেওয়া হবে। ৬:১০৪ আয়াতে একই জোড়া দেখা নিয়ে: যে দেখবে, তা তার নিজের কল্যাণে; যে অন্ধ থাকবে, অকল্যাণ তার নিজেরই উপর।"
          },
          {
            "en": "At-Tabari's gloss on the second answer is the starkest. Whoever acts in disobedience to Allah in this world, fa-'ala nafsihi jana: it is against himself that he committed the offence, because by it he earned for his soul Allah's displeasure and the painful punishment. In that sentence the offender and the injured party are the same person. His gloss on the first answer is its mirror: it was for himself that he did that righteous deed, because he is repaid for it. Neither half of the verse says a deed gains or costs Allah anything; each says where the deed lands.",
            "bn": "দ্বিতীয় জবাবের ব্যাখ্যায় তাবারী সবচেয়ে কড়া। দুনিয়ায় যে আল্লাহর নাফরমানির কাজ করে, ফাআলা নাফসিহি জানা: অপরাধটা সে করেছে নিজেরই বিরুদ্ধে। কারণ এর বদলে সে নিজের নফসের জন্য কামাই করেছে আল্লাহর অসন্তুষ্টি আর যন্ত্রণাদায়ক শাস্তি। তাঁর এ বাক্যে অপরাধী আর ক্ষতিগ্রস্ত একই মানুষ। প্রথম জবাবের ব্যাখ্যা ঠিক এর উল্টো ছবি: সেই নেক আমল সে করেছে নিজেরই জন্য, কারণ এর প্রতিদান সে পাবে। আয়াতের কোনো অংশই বলে না যে আমলে আল্লাহর কিছু লাভ বা ক্ষতি হয়। দুই অংশই বলে, আমল গিয়ে পড়ে কোথায়।"
          }
        ]
      },
      {
        "h": {
          "en": "This World, or the Return",
          "bn": "দুনিয়ায়, নাকি ফেরার দিনে"
        },
        "p": [
          {
            "en": "What counts as a righteous deed? Three of the commentators answer by obedience to a command, not by how the deed feels to the person doing it. At-Tabari: whoever acts in obedience to Allah in this world, following His command and stopping at what He forbade him. The Muyassar: he does a righteous deed, and so obeys Allah and His Messenger; he does evil, and so disobeys Allah and His Messenger. As-Sa'di: it is the deed that Allah and His Messenger commanded. Ibn Kathir gives no definition and moves straight to what the deed brings.",
            "bn": "সৎকাজ বলতে কী বোঝায়? তিনজন মুফাসসির এর জবাব দেন হুকুম মানা দিয়ে, কর্তার কাছে কাজটা কেমন লাগে তা দিয়ে নয়। তাবারী: দুনিয়ায় যে আল্লাহর আনুগত্যের কাজ করে, তাঁর আদেশ পালন করে, আর যা থেকে তিনি নিষেধ করেছেন তা থেকে বিরত থাকে। মুয়াসসার: সে সৎকাজ করে, মানে আল্লাহ ও তাঁর রাসূলের আনুগত্য করে; মন্দ করে, মানে আল্লাহ ও তাঁর রাসূলের নাফরমানি করে। সা'দী: সৎকাজ সেই আমল, যার হুকুম আল্লাহ ও তাঁর রাসূল দিয়েছেন। ইবন কাসীর কোনো সংজ্ঞা দেন না, সোজা চলে যান আমল কী এনে দেয় সেই কথায়।"
          },
          {
            "en": "They differ on where the return arrives. At-Tabari places it in al-ma'ad, the Return: the doer of good, repaid for his deed, becomes entitled from Allah to the Garden and deliverance from the Fire, while the doer of evil has earned Allah's displeasure and the painful punishment. As-Sa'di widens both sides: the benefit and reward come in this world and the next, and so do the harm and the punishment. Ibn Kathir and the Muyassar name no time at all. The difference is real, and this article leaves it where they leave it.",
            "bn": "ফল কোথায় মিলবে, এ নিয়ে তাঁদের কথা আলাদা। তাবারী একে রাখেন মাআদে, মানে ফিরে যাওয়ার দিনে। সৎকর্মশীল আমলের প্রতিদান পেয়ে আল্লাহর কাছ থেকে জান্নাত আর জাহান্নাম থেকে মুক্তির হকদার হয়। আর মন্দকারী কামাই করেছে আল্লাহর অসন্তুষ্টি আর যন্ত্রণাদায়ক শাস্তি। সা'দী দুই দিকই প্রশস্ত করেন: উপকার আর সওয়াব মেলে দুনিয়াতেও, আখিরাতেও। ক্ষতি আর শাস্তিও তেমনি দুই জায়গাতেই। ইবন কাসীর ও মুয়াসসার কোনো সময়ের কথাই বলেন না। পার্থক্যটা সত্যিই আছে, আর এ লেখা তাকে সেখানেই রাখছে, যেখানে তাঁরা রেখেছেন।"
          },
          {
            "en": "As-Sa'di then draws three things from the verse: an urging to do good and to leave evil; that those who act benefit from their good deeds and are harmed by their bad ones; and that no bearer of burdens bears the burden of another. That last is the Qur'an's own phrase, found for example in 17:15 and 35:18. He states it here as something the verse carries and does not expand it, and neither does this article.",
            "bn": "এরপর সা'দী আয়াত থেকে তিনটি কথা বের করেন। এক, ভালো কাজের প্রতি উৎসাহ আর মন্দ ছাড়ার তাগিদ। দুই, আমলকারীরা নিজেদের নেক আমলে উপকৃত হয়, বদ আমলে ক্ষতিগ্রস্ত হয়। তিন, কোনো বোঝা বহনকারী অন্যের বোঝা বহন করবে না। শেষ কথাটি কুরআনেরই ভাষা, যেমন ১৭:১৫ ও ৩৫:১৮ আয়াতে। সা'দী এখানে একে আয়াতের ভেতরের কথা হিসেবে উল্লেখ করেন, বিস্তারে যান না। এ লেখাও যাচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Even a Little Wrong",
          "bn": "সামান্যতম যুলমও নয়"
        },
        "p": [
          {
            "en": "Wa ma rabbuka bi-zallamin li-l-'abid. Zallam is an intensive form, which al-Qurtubi calls mubalagha, and a reader might wonder whether denying the intensive leaves room for something smaller. Al-Qurtubi answers on this verse. Allah, he says, has negated injustice from Himself, its little and its much, and once the intensive is negated, everything other than it is negated too. His proof is 10:44: indeed, Allah does not wrong the people at all. He offers no further argument, and the article adds none.",
            "bn": "ওয়া মা রাব্বুকা বিযাল্লামিল লিল আবীদ। যাল্লাম শব্দে জোর বেশি, অনেকটা 'অতি যুলমকারী' ধাঁচের রূপ। কুরতুবী একে বলেন মুবালাগা। পাঠকের মনে প্রশ্ন জাগতে পারে: বড় যুলম অস্বীকার করলে ছোট যুলমের জায়গা কি থেকে যায়? এ আয়াতেই কুরতুবী এর জবাব দেন। তিনি বলেন, আল্লাহ নিজের থেকে যুলম নাকচ করেছেন, কম হোক বা বেশি। আর জোরালো রূপটি যখন নাকচ হয়, তার বাইরের সবকিছুও নাকচ হয়ে যায়। তাঁর দলিল ১০:৪৪ আয়াত: নিশ্চয়ই আল্লাহ মানুষের প্রতি বিন্দুমাত্র যুলম করেন না। এর বেশি যুক্তি তিনি দেন না, এ লেখাও যোগ করছে না।"
          },
          {
            "en": "The full phrase, bi-zallamin li-l-'abid, occurs in five verses. In 3:182, 8:51 and 22:10 it closes a sentence that begins: that is for what your hands have put forth. In 50:29 Allah says it in the first person: never will I be unjust to the servants. Only here is it said with 'your Lord', addressed to the Prophet ﷺ. In three of the five places it follows what hands have sent ahead; here it follows what a soul has done for itself or against itself.",
            "bn": "বিযাল্লামিল লিল আবীদ, পুরো কথাটি এসেছে পাঁচটি আয়াতে। ৩:১৮২, ৮:৫১ ও ২২:১০ আয়াতে এটি এমন বাক্যের শেষে বসেছে, যার শুরু: এ তোমাদের হাত যা আগে পাঠিয়েছে তারই ফল। ৫০:২৯ আয়াতে আল্লাহ নিজের মুখে বলেন: আমি বান্দাদের প্রতি যুলমকারী নই। কেবল এখানেই কথাটি এসেছে 'তোমার রব' দিয়ে, নবী ﷺ-কে সম্বোধন করে। পাঁচটির তিনটিতে এর আগে আছে হাত দিয়ে আগে পাঠানো আমলের কথা। এখানে এর আগে আছে নফস নিজের পক্ষে বা নিজের বিপক্ষে যা করেছে, সেই কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Denial Shuts Out",
          "bn": "অস্বীকৃতি যে দরজা বন্ধ করে"
        },
        "p": [
          {
            "en": "What exactly is denied? The commentators fetched for this verse give four answers, and they are worth keeping apart. Ibn Kathir: He punishes no one except for a sin, and torments no one until the proof has been established against him and a messenger sent to him. At-Tabari: your Lord does not lay the punishment of a sinner's sin on someone who did not earn it; He punishes no one except for the crime that person earned in this world, or for a cause by which he deserved it from Him. He closes: and Allah knows best.",
            "bn": "ঠিক কোন জিনিসটি অস্বীকার করা হলো? এ আয়াতের জন্য আনা তাফসীরগুলো চারটি জবাব দেয়, আর সেগুলো আলাদা করে রাখাই ভালো। ইবন কাসীর: গুনাহ ছাড়া তিনি কাউকে শাস্তি দেন না। আর কারও বিরুদ্ধে প্রমাণ দাঁড় না করিয়ে, তার কাছে রাসূল না পাঠিয়ে কাউকে আযাব দেন না। তাবারী: তোমার রব এক গুনাহগারের গুনাহের শাস্তি এমন কারও উপর চাপান না, যে তা কামাই করেনি। দুনিয়ায় যে অপরাধ কেউ নিজে কামাই করেছে, কিংবা এমন কোনো কারণ, যার জন্য সে তাঁর কাছে শাস্তির উপযুক্ত হয়েছে, তা ছাড়া তিনি কাউকে শাস্তি দেন না। শেষে তিনি বলেন: আল্লাহই ভালো জানেন।"
          },
          {
            "en": "The Muyassar places the injustice in the scale: by lessening a good deed or adding a bad one. As-Sa'di puts it as an excess of load: making anyone carry more than their bad deeds. So one gloss speaks of warning before punishment, another of punishment falling on the wrong person, a third of a scale altered, and a fourth of a load heavier than the sins. None of them, in the texts fetched, argues against another, and this article sets them side by side without choosing among them.",
            "bn": "মুয়াসসার যুলমের জায়গা দেখায় পাল্লায়: কোনো নেকি কমিয়ে দেওয়া, কিংবা কোনো গুনাহ বাড়িয়ে দেওয়া। সা'দী একে দেখেন অতিরিক্ত বোঝা হিসেবে: কাউকে তার গুনাহর চেয়ে বেশি ভার বইতে দেওয়া। তাহলে একটি ব্যাখ্যা বলে শাস্তির আগে সতর্ক করার কথা, আরেকটি বলে ভুল মানুষের উপর শাস্তি পড়ার কথা। তৃতীয়টি পাল্লা বদলে দেওয়ার কথা বলে, চতুর্থটি গুনাহর চেয়ে ভারী বোঝার কথা। আনা পাঠগুলোতে কেউ অন্যের বিরুদ্ধে যুক্তি দেননি। এ লেখাও এগুলো পাশাপাশি রাখছে, কোনোটিকে বেছে নিচ্ছে না।"
          },
          {
            "en": "Two phrases are left as their authors left them. At-Tabari's 'a cause by which he deserved it' comes without an example in the text fetched, and the article does not invent an example for him. Ibn Kathir's condition, the proof established and a messenger sent, comes here without a verse cited for it. The Qur'an does say, in 17:15: and never would We punish until We sent a messenger. That is the Qur'an's own wording, set beside his gloss by this article, not by him.",
            "bn": "দুটি কথা যেমন ছিল তেমনই রাখা হলো। তাবারীর 'এমন কোনো কারণ, যার জন্য সে শাস্তির উপযুক্ত হয়েছে' কথাটির কোনো উদাহরণ আনা পাঠে নেই, এ লেখাও তাঁর হয়ে উদাহরণ বানাচ্ছে না। ইবন কাসীরের শর্ত, অর্থাৎ প্রমাণ দাঁড় করানো আর রাসূল পাঠানো, এখানে কোনো আয়াতের উল্লেখ ছাড়াই এসেছে। কুরআন অবশ্য ১৭:১৫ আয়াতে বলে: আর রাসূল না পাঠানো পর্যন্ত আমি আযাব দিই না। এটি কুরআনেরই ভাষা। তাঁর ব্যাখ্যার পাশে একে এ লেখা বসিয়েছে, তিনি নন।"
          }
        ]
      },
      {
        "h": {
          "en": "I Record, Then Repay",
          "bn": "আমি গুনে রাখি, তারপর প্রতিদান দিই"
        },
        "p": [
          {
            "en": "Al-Qurtubi supports the denial with a hadith qudsi. He names no collection; he introduces it through honorific titles for its transmitters, rising to the Lord, and cuts it short with 'the hadith'. The wording is in Sahih Muslim (2577), from Abu Dharr (RA), from the Prophet ﷺ, relating from Allah, and Muslim places it in his Sahih, which is its grading. It is not a report about this verse or its revelation. It opens, in Muslim's wording: 'O My servants, I have forbidden oppression for Myself and have made it forbidden amongst you, so do not oppress one another.'",
            "bn": "কুরতুবী এ অস্বীকৃতির পক্ষে একটি হাদীসে কুদসী আনেন। কোনো গ্রন্থের নাম তিনি বলেন না। বর্ণনাকারীদের নাম না নিয়ে সম্মানসূচক উপাধিতে তাঁদের উল্লেখ করেন, যা গিয়ে থামে রব পর্যন্ত, তারপর 'আল-হাদীস' বলে বাকিটা ছেড়ে দেন। হাদীসটি সহীহ মুসলিমে আছে (২৫৭৭), আবু যার (রাঃ) থেকে, নবী ﷺ আল্লাহর পক্ষ থেকে বর্ণনা করছেন। মুসলিম একে তাঁর সহীহ গ্রন্থে রেখেছেন, সেটিই এর মান। এটি এ আয়াত বা এর নাযিলের প্রেক্ষাপট নিয়ে কোনো বর্ণনা নয়। এর শুরু: \"হে আমার বান্দারা, আমি নিজের উপর যুলম হারাম করেছি, আর তোমাদের মধ্যেও তা হারাম করেছি। সুতরাং তোমরা একে অপরের প্রতি যুলম করো না।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "The narration is long, and two later lines in Muslim's text sit close to this verse. One matches a remark al-Qurtubi makes before his gloss, that Allah has no need of His servants' obedience: 'O My servants, you will not attain harming Me so as to harm Me, and will not attain benefitting Me so as to benefit Me.' The other is its close: 'O My servants, it is but your deeds that I record for you and then recompense you for. So let him who finds good, praise Allah, and let him who finds other than that blame no one but himself.'",
            "bn": "বর্ণনাটি দীর্ঘ। মুসলিমের পাঠে পরের দিকের দুটি বাক্য এ আয়াতের খুব কাছাকাছি। একটি মিলে যায় কুরতুবীর এক মন্তব্যের সঙ্গে, যা তিনি ব্যাখ্যার আগে বলেছেন: আল্লাহ বান্দাদের আনুগত্যের মুখাপেক্ষী নন। বাক্যটি: \"হে আমার বান্দারা, তোমরা কখনো আমার ক্ষতি করার সাধ্যে পৌঁছাবে না যে আমার ক্ষতি করবে, আর কখনো আমার উপকার করার সাধ্যে পৌঁছাবে না যে আমার উপকার করবে।\" (আমাদের অনুবাদ) অন্যটি হাদীসের শেষ কথা: \"হে আমার বান্দারা, এ তো তোমাদেরই আমল, যা আমি তোমাদের জন্য গুনে রাখি, তারপর তার পুরো প্রতিদান দিই। তাই যে কল্যাণ পায়, সে যেন আল্লাহর প্রশংসা করে। আর যে অন্য কিছু পায়, সে যেন নিজেকে ছাড়া কাউকে দোষ না দেয়।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "Al-Qurtubi then adds an argument of a different kind: He is the Wise, the Owner, and what an owner does in his own property is open to no objection, since he may dispose of it as he wills. That reasoning is al-Qurtubi's; none of the other commentators fetched for this verse makes it. This article reports it as his and takes no side on how divine justice is to be grounded. What the verse itself states is plainer: the deed returns to its doer, and the Lord wrongs no one.",
            "bn": "এরপর কুরতুবী ভিন্ন ধরনের একটি যুক্তি যোগ করেন: তিনি প্রজ্ঞাময়, তিনিই মালিক। মালিক নিজের মালিকানায় যা করেন, তাতে আপত্তি চলে না, কারণ নিজের মালিকানায় যেমন ইচ্ছা ব্যবস্থা নেওয়ার অধিকার তাঁর। এ যুক্তি কুরতুবীর নিজের। এ আয়াতের জন্য আনা অন্য কোনো তাফসীরে এটি নেই। এ লেখা কথাটি তাঁর নামেই জানাচ্ছে, আর আল্লাহর ন্যায়বিচারের ভিত্তি কী, সে প্রশ্নে কোনো পক্ষ নিচ্ছে না। আয়াত নিজে যা বলে তা আরও সোজা: আমল ফিরে যায় তার কর্তার কাছে, আর রব কারও প্রতি যুলম করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Nobody Else to Blame",
          "bn": "দোষ চাপানোর আর কেউ নেই"
        },
        "p": [
          {
            "en": "The verse is short enough to carry through a day. When I pray, give, hold my tongue or keep a promise, the benefit is mine, and Allah is not in my debt for it. When I lie, cheat, or neglect what was entrusted to me, the harm the verse speaks of falls on my own soul, whoever else is hurt along the way. And whatever I meet at the end, I will not meet another person's sins on my scale, nor find my good quietly struck out. The verse leaves me my own deeds to look at, and little else.",
            "bn": "আয়াতটি এত ছোট যে সারা দিন সঙ্গে রাখা যায়। নামাজ পড়লে, দান করলে, জিভ সামলালে বা কথা রাখলে লাভটা আমার। আল্লাহ এর জন্য আমার কাছে ঋণী নন। মিথ্যা বললে, ঠকালে, কিংবা আমানতে অবহেলা করলে আয়াত যে ক্ষতির কথা বলে, তা পড়ে আমার নিজের নফসের উপর, পথে আর যে-ই আঘাত পাক না কেন। আর শেষে যা-ই সামনে আসুক, অন্যের গুনাহ আমার পাল্লায় দেখব না, আমার নেকিও চুপচাপ কেটে দেওয়া পাব না। আয়াত আমার সামনে রাখে আমার নিজের আমল, আর প্রায় কিছুই নয়।"
          },
          {
            "en": "That is sobering, and also freeing. The closing line of Muslim's hadith gives the posture: whoever finds good praises Allah, and whoever finds otherwise blames only himself. The habit the verse cuts against is the search for someone else to carry the weight, a parent, a spouse, the times, the people around me. The next verse, 41:47, turns to the Hour, whose knowledge is with Allah alone; a few verses on, 41:51 returns to the human being in ease and in harm. This verse asks only whether I will own what is mine.",
            "bn": "কথাটা ভাবিয়ে তোলে, আবার ভার থেকে মুক্তিও দেয়। মুসলিমের হাদীসের শেষ বাক্য মনের অবস্থানটা দেখিয়ে দেয়: যে কল্যাণ পায় সে আল্লাহর প্রশংসা করে, আর যে অন্য কিছু পায় সে কেবল নিজেকেই দোষ দেয়। আয়াত যে অভ্যাসের বিরুদ্ধে দাঁড়ায়, তা হলো বোঝাটা অন্য কারও ঘাড়ে তোলার খোঁজ: বাবা-মা, স্বামী বা স্ত্রী, সময়, আশপাশের মানুষ। পরের আয়াত, ৪১:৪৭, চলে যায় কিয়ামতের প্রসঙ্গে, যার জ্ঞান কেবল আল্লাহর কাছে। কয়েক আয়াত পরে ৪১:৫১ আবার ফিরে আসে সুখে ও বিপদে মানুষের কথায়। এ আয়াত শুধু জানতে চায়, যা আমার, তার দায় কি আমি নেব?"
          }
        ]
      }
    ]
  },
  "41:47": {
    "sections": [
      {
        "h": {
          "en": "A Question Sent Back",
          "bn": "প্রশ্ন ফিরে যায় তাঁর কাছে"
        },
        "p": [
          {
            "en": "The verse before this one, 41:46, closes a short argument: whoever does good does it for his own soul, whoever does evil does it against it, and your Lord is never unjust to His servants. A reckoning of that kind points to a day when it is carried out. 41:47 opens on that day's timing: ilayhi yuraddu 'ilmu as-sa'ah, to Him is the knowledge of the Hour referred. The verb yuraddu is passive and means returned or handed back. The knowledge is not shared out among creatures; it is sent home.",
            "bn": "এর আগের আয়াত ৪১:৪৬ একটি ছোট যুক্তি শেষ করেছে: যে ভালো কাজ করে, নিজের জন্যই করে; যে মন্দ করে, তার দায় তার নিজের ওপরই পড়ে; আর আপনার রব বান্দাদের প্রতি কখনো জুলুম করেন না। এমন হিসাবের কথা উঠলেই একটা দিনের কথা আসে, যেদিন সে হিসাব হবে। ৪১:৪৭ শুরু হয় সেই দিনের সময় দিয়ে: ইলাইহি ইউরাদ্দু ইলমুস সা'আহ, কিয়ামতের জ্ঞান তাঁর দিকেই ফিরিয়ে দেওয়া হয়। ইউরাদ্দু ক্রিয়াটি কর্মবাচ্য, মানে ফেরত দেওয়া হয়। এ জ্ঞান সৃষ্টির মধ্যে ভাগ হয় না, নিজের ঠিকানায় ফিরে যায়।"
          },
          {
            "en": "The commentators read the clause in close agreement. At-Tabari says those who have knowledge refer the knowledge of the Hour to Allah, for no one besides Him knows when it will stand. Al-Baghawi says its knowledge, when anyone is asked about it, is referred back to Him, and no one else knows it. The Muyassar adds that it returns to Allah alone, who has no partner. As-Sa'di widens the circle: all of creation refer their knowledge to Allah and admit they cannot reach it, messengers, angels and everyone else.",
            "bn": "এ অংশের ব্যাখ্যায় তাফসীরকারেরা প্রায় একমত। তাবারী বলেন, যাদের জ্ঞান আছে তারা কিয়ামতের জ্ঞান আল্লাহর দিকে সোপর্দ করে, কারণ তা কখন কায়েম হবে, তিনি ছাড়া কেউ জানে না। বাগাভীর কথায়, এ বিষয়ে কাউকে জিজ্ঞেস করা হলে উত্তরটা তাঁর দিকেই ফিরিয়ে দিতে হয়, অন্য কেউ তা জানে না। মুয়াসসার যোগ করে, এ জ্ঞান ফেরে একমাত্র আল্লাহর কাছে, যাঁর কোনো শরীক নেই। সা'দী বৃত্তটা আরও বড় করেন। তাঁর মতে গোটা সৃষ্টি এ জ্ঞান আল্লাহর কাছে সোপর্দ করে এবং নিজের অক্ষমতা স্বীকার করে: রাসূলগণ, ফেরেশতারা, আর বাকি সবাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked by an Angel",
          "bn": "ফেরেশতার প্রশ্ন, নবীর উত্তর"
        },
        "p": [
          {
            "en": "Ibn Kathir explains the clause in one short line, no one knows it besides Him, and then points to a conversation. The Prophet ﷺ, whom he calls the leader of mankind, was asked about the Hour by Jibril (AS), one of the leading angels, and said: the one asked about it knows no more than the one asking. Ibn Kathir sets two verses beside it: 79:44, to your Lord is its final term, and 7:187, none will reveal it at its time except Him. The second of these twice says its knowledge is with Allah.",
            "bn": "ইবন কাসীর অংশটির ব্যাখ্যা দেন এক বাক্যে: তিনি ছাড়া কেউ তা জানে না। তারপর একটি কথোপকথনের দিকে ইঙ্গিত করেন। নবী ﷺ, যাঁকে তিনি মানবজাতির নেতা বলেন, তাঁকে কিয়ামত সম্পর্কে জিজ্ঞেস করেছিলেন জিবরীল (আঃ), যিনি শ্রেষ্ঠ ফেরেশতাদের একজন। নবী ﷺ বলেছিলেন, যাকে জিজ্ঞেস করা হচ্ছে, সে প্রশ্নকারীর চেয়ে বেশি জানে না। এর পাশে ইবন কাসীর দুটি আয়াত রাখেন। ৭৯:৪৪: এর চূড়ান্ত সময় আপনার রবের কাছে। আর ৭:১৮৭: তিনি ছাড়া কেউ তা যথাসময়ে প্রকাশ করবে না। শেষ আয়াতটি দুবার বলে, এর জ্ঞান আল্লাহর কাছে।"
          },
          {
            "en": "Sahih al-Bukhari 50, from Abu Hurayra, has it after questions on faith, Islam and ihsan: \"When will the Hour be established?\" Allah's Messenger (ﷺ) replied, \"The answerer has no better knowledge than the questioner. But I will inform you about its portents. 1. When a slave (lady) gives birth to her master. 2. When the shepherds of black camels start boasting and competing with others in the construction of higher buildings. And the Hour is one of five things which nobody knows except Allah.\" These portents belong to the hadith's own subject, not to this verse; no tafsir consulted here on 41:47 explains them, so this article does not.",
            "bn": "কথোপকথনটি আছে সহীহ বুখারী ৫০-এ, আবু হুরায়রা (রাঃ)-এর বর্ণনায়। দীর্ঘ সে হাদিসে জিবরীল (আঃ) ঈমান, ইসলাম ও ইহসান সম্পর্কে প্রশ্ন করেন। কিয়ামতের অংশটি এরকম: তিনি জিজ্ঞেস করলেন, কিয়ামত কখন? নবী ﷺ বললেন, \"যাকে এ বিষয়ে জিজ্ঞেস করা হচ্ছে, সে প্রশ্নকারীর চেয়ে বেশি জানে না। তবে আমি তোমাকে এর কিছু আলামত বলে দিচ্ছি। ১. যখন দাসী তার মনিবকে জন্ম দেবে। ২. যখন কালো উটের রাখালেরা উঁচু দালান বানানো নিয়ে পাল্লা দেবে। কিয়ামত সেই পাঁচ বিষয়ের একটি, যা আল্লাহ ছাড়া কেউ জানে না।\" এ আলামতগুলো হাদিসটির নিজস্ব আলোচনার অংশ, এ আয়াতের বিষয়ের বাইরে। ৪১:৪৭-এর ওপর এখানে উদ্ধৃত কোনো তাফসীর এগুলোর ব্যাখ্যা দেয়নি, তাই এ লেখাও সে ব্যাখ্যায় যায় না।"
          },
          {
            "en": "The report goes on: the Prophet ﷺ recited the opening of 31:34, indeed with Allah is the knowledge of the Hour; the man left; those sent after him found no one; and the Prophet ﷺ said it was Jibril, come to teach people their religion. Al-Bukhari placed it in his Sahih and gave it no further grading. Notice what was being taught. Jibril came as a teacher, and part of his lesson was a reply admitting that no creature holds this answer. Saying so plainly was itself part of the religion Jibril came to teach.",
            "bn": "বর্ণনাটি এরপর বলে, নবী ﷺ ৩১:৩৪ আয়াতের শুরু তিলাওয়াত করলেন: নিশ্চয়ই কিয়ামতের জ্ঞান আল্লাহর কাছে। লোকটি চলে গেল। তাঁকে ফিরিয়ে আনতে লোক পাঠানো হলো, কিন্তু কাউকে দেখা গেল না। তখন নবী ﷺ বললেন, ইনি জিবরীল, মানুষকে তাদের দ্বীন শেখাতে এসেছিলেন। বুখারী এটি তাঁর সহীহ গ্রন্থে এনেছেন, আলাদা কোনো মান উল্লেখ করেননি। লক্ষ করার বিষয়, এখানে শেখানো হচ্ছিল কী। জিবরীল (আঃ) এসেছিলেন শিক্ষক হয়ে, আর তাঁর পাঠের একটি অংশ ছিল এমন এক জবাব, যা স্বীকার করে নেয়: এ প্রশ্নের উত্তর কোনো সৃষ্টির কাছে নেই। সোজাসুজি এ কথা বলাটাও ছিল সেই দ্বীনের অংশ, যা শেখাতে জিবরীল (আঃ) এসেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Fruit Still in Its Sheath",
          "bn": "খোসার ভেতরের ফল"
        },
        "p": [
          {
            "en": "Wa ma takhruju min thamaratin min akmamiha: and no fruit comes out of its akmam except with His knowledge. At-Tabari explains: whatever fruit of a tree appears from the akmam in which it was hidden, and then comes out into view. He reports Mujahid's gloss, when it emerges, and as-Suddi's, from its spathe. Akmam, he says, is the plural of a word for any container, of water or of anything else, and the Arabs call the husk of the palm's spathe a kumm. Al-Qurtubi, al-Baghawi and the Muyassar all gloss it as containers.",
            "bn": "ওয়া মা তাখরুজু মিন সামারাতিন মিন আকমামিহা: তাঁর অজান্তে কোনো ফল তার আকমাম থেকে বের হয় না। তাবারী ব্যাখ্যা করেন: গাছের যে ফল তার আকমামের ভেতরে লুকিয়ে ছিল, তারপর বেরিয়ে এসে চোখের সামনে দেখা দেয়। তিনি মুজাহিদের ব্যাখ্যা আনেন, যখন তা বের হয়, আর সুদ্দীর ব্যাখ্যা, খেজুরের মোচা থেকে। তাবারী বলেন, আকমাম এমন এক শব্দের বহুবচন, যা পানি বা অন্য কিছু ধরে রাখার যেকোনো আধারকে বোঝায়। খেজুরের মোচার খোসাকে আরবরা বলে কুম্ম। কুরতুবী, বাগাভী ও মুয়াসসার তিনজনই শব্দটির অর্থ করেন আধার বা আবরণ।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both report from Ibn 'Abbas that the word means the spathe before it splits; al-Qurtubi adds that once it splits it is no longer called a kimma. The verse catches the fruit, then, at the moment it is still sealed in. At-Tabari notes two readings, thamarat in the plural and thamara in the singular, and accepts both as close in meaning. As-Sa'di makes the clause cover the fruit of every tree in towns and in open country, each known to Allah in detail.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, শব্দটির অর্থ ফেটে যাওয়ার আগের মোচা। কুরতুবী যোগ করেন, ফেটে গেলে তাকে আর কিম্মা বলা হয় না। তাহলে আয়াতটি ফলকে ধরেছে ঠিক সেই মুহূর্তে, যখন তা তখনো আবরণে বন্ধ। তাবারী দুটি কিরাআতের কথা বলেন: বহুবচনে সামারাত আর একবচনে সামারা। অর্থ কাছাকাছি বলে তিনি দুটোকেই সঠিক মানেন। সা'দী এ অংশকে ছড়িয়ে দেন সব গাছের ফলে, জনপদের হোক বা খোলা প্রান্তরের। আল্লাহ এর প্রতিটির খবর রাখেন খুঁটিনাটিসহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Womb Within His Knowledge",
          "bn": "প্রতিটি গর্ভ তাঁর জ্ঞানে"
        },
        "p": [
          {
            "en": "Wa ma tahmilu min untha wa la tada'u illa bi-'ilmih: no female conceives or gives birth except with His knowledge. At-Tabari: no female carries a pregnancy when she carries it, nor delivers her child, except with knowledge from Allah, and none of it is hidden from Him. As-Sa'di counts the females of the children of Adam and of every other kind of animal. Al-Baghawi glosses except with His knowledge as except by His permission. Ibn Kathir says all of it is within His knowledge, and not a speck's weight in earth or heaven escapes it.",
            "bn": "ওয়া মা তাহমিলু মিন উনসা ওয়া লা তাদাউ ইল্লা বিইলমিহ: কোনো মাদি গর্ভ ধারণ করে না, প্রসবও করে না, তাঁর জ্ঞানের বাইরে। তাবারী বলেন, কোনো মাদি যখন গর্ভ ধারণ করে, কিংবা সন্তান প্রসব করে, তা আল্লাহর জানার মধ্যেই ঘটে, এর কিছুই তাঁর কাছে গোপন থাকে না। সা'দী এর মধ্যে ধরেন আদম সন্তানের নারীদের, আর অন্য সব প্রাণীর মাদিদেরও। বাগাভী 'তাঁর জ্ঞানে' কথাটির অর্থ করেন 'তাঁর অনুমতিতে'। ইবন কাসীর বলেন, এর সবই তাঁর জ্ঞানের ভেতরে। আসমান বা জমিনের এক কণা পরিমাণ জিনিসও তাঁর জ্ঞান থেকে হারিয়ে যায় না।"
          },
          {
            "en": "Ibn Kathir then lines up three verses: 6:59, not a leaf falls but He knows it; 13:8, Allah knows what every female carries and what the wombs fall short of and exceed; and 35:11, whose middle carries this very clause word for word. Al-Qurtubi and al-Baghawi draw the link the verse is built on: the knowledge of the Hour is referred to Him just as the knowledge of fruits and offspring is. The commentators consulted here speak of His knowledge, not of how a fruit forms or a child grows, and this article keeps to that.",
            "bn": "এরপর ইবন কাসীর তিনটি আয়াত পাশাপাশি রাখেন। ৬:৫৯: এমন কোনো পাতা ঝরে না, যা তিনি জানেন না। ১৩:৮: প্রত্যেক মাদি যা গর্ভে ধারণ করে, আর গর্ভাশয়ে যা কমে ও বাড়ে, আল্লাহ তা জানেন। আর ৩৫:১১, যার মাঝখানে হুবহু এ আয়াতেরই বাক্যটি আছে। কুরতুবী ও বাগাভী সেই যোগসূত্রটি দেখান, যার ওপর আয়াতটি দাঁড়িয়ে: ফল আর সন্তানের জ্ঞান যেমন তাঁর কাছে সোপর্দ, কিয়ামতের জ্ঞানও তেমনি। এখানে উদ্ধৃত তাফসীরকারেরা কথা বলেন তাঁর জ্ঞান নিয়ে, ফল কীভাবে গঠিত হয় বা শিশু কীভাবে বেড়ে ওঠে তা নিয়ে নয়। এ লেখাও সে সীমায় থাকে।"
          },
          {
            "en": "As-Sa'di closes this part of the verse with a question that turns it toward the next. If Allah knows every fruit and every pregnancy in detail, how did the idolaters make equal to Him beings that have no knowledge, no hearing and no sight? The pairing in the verse makes the point without argument. One great unknown, the Hour, stands beside countless small hidden things that happen every day. The same knowledge holds both, and nothing set up beside Him holds either.",
            "bn": "আয়াতের এ অংশ শেষ করতে গিয়ে সা'দী একটি প্রশ্ন তোলেন, যা পরের অংশের দিকে মুখ ঘুরিয়ে দেয়। প্রতিটি ফল আর প্রতিটি গর্ভের খবর যদি আল্লাহ খুঁটিনাটিসহ জানেন, তাহলে মুশরিকরা কীভাবে তাঁর সমকক্ষ বানাল এমন সত্তাকে, যার না আছে জ্ঞান, না শোনার ক্ষমতা, না দেখার? আয়াতের জোড়টাই কথাটা বুঝিয়ে দেয়, তর্ক ছাড়াই। একদিকে এক বিশাল অজানা, কিয়ামত। অন্যদিকে প্রতিদিন ঘটে চলা অগণিত ছোট ছোট গোপন ঘটনা। একই জ্ঞান দুটোকেই ধরে রাখে। তাঁর পাশে যাদের দাঁড় করানো হয়, তারা এর কোনোটাই ধরে রাখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Roll Call of Partners",
          "bn": "শরীকদের খোঁজ"
        },
        "p": [
          {
            "en": "Wa yawma yunadihim ayna shuraka'i: and the Day He calls to them, where are My partners? Ibn Kathir places the call on the Day of Resurrection, before all of creation: Allah calls out to the idolaters, where are My partners whom you worshipped along with Me? At-Tabari names those addressed as the ones who, in this world, associated idols and images with Him, and gives the question as: where are My partners whom you used to join with Me in your worship? Al-Qurtubi has: whom you claimed in the world were gods who would intercede.",
            "bn": "ওয়া ইয়াওমা ইউনাদীহিম আইনা শুরাকাঈ: আর যেদিন তিনি তাদের ডেকে বলবেন, কোথায় আমার শরীকরা? ইবন কাসীর এ ডাকের সময় বলেন কিয়ামতের দিন, সমস্ত সৃষ্টির সামনে। আল্লাহ মুশরিকদের ডেকে বলবেন: কোথায় আমার সেই শরীকরা, আমার সঙ্গে যাদের তোমরা ইবাদত করতে? তাবারীর কাছে সম্বোধিত লোকেরা তারা, যারা দুনিয়াতে মূর্তি আর প্রতিমাকে তাঁর শরীক বানিয়েছিল। তাঁর ভাষায় প্রশ্নটি: কোথায় আমার শরীকরা, আমার ইবাদতে যাদের তোমরা অংশীদার করতে? কুরতুবীর ভাষায়: দুনিয়াতে যাদের তোমরা সুপারিশকারী উপাস্য বলে দাবি করতে।"
          },
          {
            "en": "The Muyassar and as-Sa'di give the call its purpose in the same words: a rebuke, and a laying bare of their lie. As-Sa'di fills in what the lie cost: the partners were the ones you claimed were Mine, whom you worshipped, argued over, and for whose sake you took the messengers as enemies. The possessive, My partners, is not a concession. Al-Qurtubi and as-Sa'di both gloss it as those you claimed, and the translation shown with this verse likewise sets the word in quotation marks. The question is asked of people who already know the answer.",
            "bn": "মুয়াসসার আর সা'দী এ ডাকের উদ্দেশ্য বলেন একই শব্দে: তিরস্কার, আর তাদের মিথ্যা খুলে দেখানো। সে মিথ্যার দাম কী ছিল, সা'দী তা স্পষ্ট করেন। শরীক তারাই, যাদের তোমরা আমার শরীক বলে দাবি করেছিলে, যাদের ইবাদত করেছিলে, যাদের পক্ষে তর্ক করেছিলে, আর যাদের জন্য রাসূলদের সঙ্গে শত্রুতা করেছিলে। 'আমার শরীক' কথাটিতে কোনো স্বীকৃতি নেই। কুরতুবী আর সা'দী দুজনেই এর অর্থ করেন, যাদের তোমরা দাবি করতে। এখানে দেখানো অনুবাদেও শব্দটি তেমনি উদ্ধৃতিচিহ্নের ভেতরে রাখা। প্রশ্নটা করা হচ্ছে এমন লোকদের, যারা উত্তর আগেই জেনে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "We Have Told You",
          "bn": "আমরা আপনাকে জানিয়ে দিলাম"
        },
        "p": [
          {
            "en": "Qalu adhannaka: they say, we inform You. At-Tabari reports from Ibn 'Abbas that adhannaka means a'lamnaka, we have informed You, and Ibn Kathir, al-Baghawi and as-Sa'di give the same gloss; the Muyassar adds the word now. Al-Qurtubi gives we have made You hear and informed You, explains that adhana means to inform, and cites a line of the poet al-Harith ibn Hilliza in which Asma' announces her parting. At-Tabari also reports as-Suddi as saying ata'naka, we have obeyed You; his editor notes the word may originally have been atla'naka, we have made known to You, to carry the sense of knowledge.",
            "bn": "কালূ আযান্নাকা: তারা বলবে, আমরা আপনাকে জানাচ্ছি। তাবারী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, আযান্নাকা মানে আ'লামনাকা, আমরা আপনাকে জানিয়েছি। ইবন কাসীর, বাগাভী ও সা'দীও একই অর্থ করেন, আর মুয়াসসার জুড়ে দেয় 'এখন'। কুরতুবীর ব্যাখ্যা: আমরা আপনাকে শুনিয়েছি ও জানিয়েছি। তিনি বলেন, আযানা মানে জানানো, এবং কবি হারিস ইবন হিল্লিযার একটি পঙক্তি আনেন, যেখানে আসমা তার বিদায়ের খবর জানায়। তাবারী সুদ্দী থেকেও বর্ণনা করেন: আতা'নাকা, আমরা আপনার আনুগত্য করেছি। তবে তাঁর গ্রন্থের সম্পাদক টীকায় বলেন, শব্দটি সম্ভবত ছিল আত্বলা'নাকা, আমরা আপনাকে অবহিত করেছি, যাতে জানানোর অর্থটি থাকে।"
          },
          {
            "en": "Ma minna min shahid: there is no witness among us. Ibn Kathir: not one of us today bears witness that You have a partner. At-Tabari, al-Baghawi, al-Qurtubi and the Muyassar read it the same way, no one among us testifies that You have a partner. As-Sa'di hears a fuller confession: we inform You, our Lord, and bear witness against ourselves that none of us testifies that they were gods or Your partners; all of us have now come back to knowing that worshipping them was false, and we disown them.",
            "bn": "মা মিন্না মিন শাহীদ: আমাদের মধ্যে কোনো সাক্ষী নেই। ইবন কাসীর বলেন, আজ আমাদের একজনও সাক্ষ্য দেয় না যে আপনার কোনো শরীক আছে। তাবারী, বাগাভী, কুরতুবী আর মুয়াসসারও একই অর্থ করেন: আপনার শরীক আছে, এমন সাক্ষ্য আমাদের কেউ দেয় না। সা'দী এর মধ্যে আরও পূর্ণ এক স্বীকারোক্তি শোনেন। হে আমাদের রব, আমরা আপনাকে জানাচ্ছি, আর আমাদের বিরুদ্ধেই আপনি সাক্ষী থাকুন: ওরা উপাস্য ছিল বা আপনার শরীক ছিল, এ সাক্ষ্য আমাদের কেউ দেয় না। আমরা সবাই এখন বুঝে গেছি যে ওদের ইবাদত ছিল বাতিল, আর আমরা ওদের থেকে সম্পর্ক ছিন্ন করছি।"
          },
          {
            "en": "Who says it? At-Tabari, Ibn Kathir, al-Baghawi, as-Sa'di and the Muyassar all make the speakers the idolaters. Al-Qurtubi records three views: they said refers to the idols; or, it is said, to the idolaters; and it may mean both together, the worshipper and the worshipped. The difference is left standing here. Al-Baghawi adds that once they saw the punishment they disowned the idols. Al-Qurtubi says that when they saw the Resurrection they disowned the idols and the idols disowned them, a point he says has come up in several places before.",
            "bn": "কথাটা কারা বলবে? তাবারী, ইবন কাসীর, বাগাভী, সা'দী ও মুয়াসসারের মতে বক্তা মুশরিকরা। কুরতুবী তিনটি মত উল্লেখ করেন। 'তারা বলবে' মানে মূর্তিগুলো; অথবা, কেউ কেউ বলেন, মুশরিকরা; আর হতে পারে দুই পক্ষই, উপাসক ও উপাস্য একসঙ্গে। এ মতভেদ এখানে যেমন আছে তেমনই রাখা হলো। বাগাভী যোগ করেন, শাস্তি চোখে দেখার পর তারা মূর্তিগুলোর সঙ্গে সম্পর্ক অস্বীকার করবে। কুরতুবী বলেন, কিয়ামত চোখের সামনে দেখে তারা মূর্তিদের থেকে সম্পর্ক ছিন্ন করবে, মূর্তিরাও তাদের থেকে। তিনি বলেন, এ কথা আগেও একাধিক জায়গায় এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Scene, Not a Sentence",
          "bn": "দৃশ্যের বর্ণনা, রায় নয়"
        },
        "p": [
          {
            "en": "This should be said plainly. The verse speaks only of what it names: Allah's question, on the Day of Resurrection, to those who set up partners with Him, and their answer. It licenses nothing against any living person or community. The question where are My partners belongs to Allah, asked on His Day; no reader is handed it to put to a neighbour. The rebuke that the Muyassar and as-Sa'di find in it is His rebuke at the Resurrection, not a tone any of us may borrow toward people in this world.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: কিয়ামতের দিন যারা আল্লাহর সঙ্গে শরীক বানিয়েছিল, তাদের প্রতি তাঁর প্রশ্ন, আর তাদের জবাব। এটি কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। 'কোথায় আমার শরীকরা' প্রশ্নটি আল্লাহর, তাঁর নিজের দিনে করা। কোনো পাঠকের হাতে তা তুলে দেওয়া হয়নি, যাতে সে প্রতিবেশীকে এ প্রশ্নে বিঁধতে পারে। মুয়াসসার আর সা'দী এতে যে তিরস্কার দেখেন, তা কিয়ামতের দিনে আল্লাহর তিরস্কার। দুনিয়ার মানুষের প্রতি সেই সুর ধার করার অধিকার আমাদের কারও নেই।"
          },
          {
            "en": "What a reader may do is turn the scene inward. As-Sa'di's question still stands: how can anything without knowledge, hearing or sight be made equal to Him who knows every sealed fruit? The verse leaves a person to ask it of himself while the asking can still change something. No commentator consulted here gives an occasion of revelation for this verse with a chain, so this article gives none and reads it in its place, after the reckoning of 41:46 and before the scene continues in the next verse.",
            "bn": "পাঠক যা করতে পারেন, তা হলো দৃশ্যটাকে নিজের ভেতরের দিকে ফেরানো। সা'দীর প্রশ্ন এখনো দাঁড়িয়ে আছে: যার জ্ঞান নেই, শোনার বা দেখার ক্ষমতা নেই, তাকে কীভাবে সেই সত্তার সমান করা যায়, যিনি আবরণে বন্ধ প্রতিটি ফলের খবর রাখেন? আয়াতটি প্রশ্নটা মানুষের নিজের কাছেই রেখে যায়, এমন সময়ে, যখন প্রশ্ন করলে এখনো কিছু বদলানো যায়। এখানে উদ্ধৃত কোনো তাফসীরকার সনদসহ এ আয়াতের শানে নুযূল দেননি। তাই এ লেখাও কোনো শানে নুযূল দেয় না। আয়াতটিকে পড়ে তার নিজের জায়গায়: ৪১:৪৬ আয়াতের হিসাবের কথার পরে, আর দৃশ্যটি পরের আয়াতে যেখানে এগিয়ে যায়, তার আগে।"
          }
        ]
      },
      {
        "h": {
          "en": "Living Without the Date",
          "bn": "তারিখ না জেনে বেঁচে থাকা"
        },
        "p": [
          {
            "en": "People have always wanted the date. Confident calculations of when the end will come keep appearing, and every date named so far has passed. The verse and the hadith beside it close that door from both sides. The best of creation, asked by an angel, said he knew no more than the one asking. Signs were given and the date was held back. What remains to a believer is not a countdown but readiness, and the freedom to say I do not know where knowing is not his to have.",
            "bn": "মানুষ সব সময় তারিখটা জানতে চেয়েছে। শেষ কবে আসবে, তা নিয়ে জোর গলার হিসাব বারবার হাজির হয়। এ পর্যন্ত যত তারিখ বলা হয়েছে, সবই পেরিয়ে গেছে। আয়াত আর তার পাশের হাদিস দুদিক থেকে সেই দরজা বন্ধ করে দেয়। সৃষ্টির শ্রেষ্ঠ মানুষটিকে একজন ফেরেশতা জিজ্ঞেস করলেন, আর তিনি বললেন, প্রশ্নকারীর চেয়ে বেশি তিনি জানেন না। আলামত বলা হলো, তারিখ রেখে দেওয়া হলো। মুমিনের জন্য বাকি থাকে উল্টো গোনা নয়, প্রস্তুতি। আর যে জ্ঞান তার পাওয়ার নয়, সেখানে 'আমি জানি না' বলতে পারার স্বাধীনতা।"
          },
          {
            "en": "The middle of the verse turns that unknown into comfort. The knowledge that keeps the Hour is the same knowledge that is present at a spathe before it splits and at a birth no one else witnesses. Nothing that is hidden from me is hidden from Him. And the end of the verse asks for a confession that is better made now, freely, than on a Day when it is drawn out under questioning. Those who say on that Day that none of them testifies to any partner will be saying what a believer can say every day.",
            "bn": "আয়াতের মাঝের অংশ সেই অজানাকে সান্ত্বনায় বদলে দেয়। যে জ্ঞান কিয়ামতের সময় নিজের কাছে রাখে, সেই একই জ্ঞান উপস্থিত থাকে ফেটে যাওয়ার আগের মোচার ভেতরে, আর এমন প্রসবের মুহূর্তে, যা আর কেউ দেখে না। আমার কাছে যা লুকানো, তাঁর কাছে তা লুকানো নয়। আর আয়াতের শেষ অংশ এমন এক স্বীকারোক্তি চায়, যা আজ নিজে থেকে করে ফেলাই ভালো, সেই দিনের অপেক্ষায় না থেকে, যেদিন প্রশ্নের মুখে তা আদায় করা হবে। সেদিন যারা বলবে, শরীকের পক্ষে তাদের কেউ সাক্ষ্য দেয় না, তারা সেই কথাই বলবে, যা একজন মুমিন প্রতিদিন বলতে পারে।"
          }
        ]
      }
    ]
  },
  "41:49": {
    "sections": [
      {
        "h": {
          "en": "Back Among the Living",
          "bn": "আবার চেনা জীবনে"
        },
        "p": [
          {
            "en": "The previous two verses end on the Last Day. In 41:47 people are asked where the partners they set up have gone; in 41:48 those they used to call on are lost to them, and they know that there is no escape. Then 41:49 is back in ordinary life: la yas'amu al-insanu min du'a'i al-khayr, wa in massahu ash-sharru fa-ya'usun qanut. Man does not tire of praying for good, and if evil touches him, he is despairing, without hope.",
            "bn": "আগের দুটি আয়াত শেষ হয়েছে কিয়ামতের দিনের দৃশ্যে। ৪১:৪৭ আয়াতে প্রশ্ন আসে, বানানো শরীকেরা কোথায়? ৪১:৪৮ আয়াতে দেখা যায়, যাদের তারা ডাকত তারা হারিয়ে গেছে, আর তারা বুঝে গেছে পালানোর জায়গা নেই। এরপর ৪১:৪৯ আয়াত ফিরে আসে রোজকার জীবনে: লা ইয়াসআমুল ইনসানু মিন দু'আইল খাইর, ওয়া ইম মাসসাহুশ শাররু ফাইয়াউসুন কানূত। কল্যাণ চেয়ে দু'আ করতে মানুষ ক্লান্ত হয় না, আর মন্দ তাকে ছুঁলে সে হতাশ, আশাহারা।"
          },
          {
            "en": "The verse has 11 Arabic words and two halves: what he does while he hopes for more, and what becomes of him when trouble arrives. The portrait continues in 41:50 and 41:51, each with its own reflection, and the reflection on 17:83 takes up how one man can both despair and pray at length. The commentaries read here attach no hadith to 41:49, and none of them tells of an occasion on which it came down.",
            "bn": "আয়াতে আরবি শব্দ ১১টি, ভাগ দুটি। আরও পাওয়ার আশা যতক্ষণ আছে, ততক্ষণ সে কী করে; আর বিপদ এলে তার কী দশা হয়। ছবিটা এগিয়ে যায় ৪১:৫০ আর ৪১:৫১ আয়াতে, দুটিরই আলাদা আলোচনা আছে। একই মানুষ কীভাবে হতাশও হয়, আবার লম্বা দু'আও করে, সে কথা আছে ১৭:৮৩ আয়াতের আলোচনায়। এখানে পড়া তাফসীরগুলো ৪১:৪৯ আয়াতের সঙ্গে কোনো হাদীস আনেনি। আয়াতটি কোন ঘটনায় নাযিল হয়েছে, এমন কোনো বিবরণও সেগুলোতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "What He Never Wearies Of",
          "bn": "যে কাজে তার ক্লান্তি নেই"
        },
        "p": [
          {
            "en": "La yas'amu means he does not grow weary. Ibn Zayd, quoted by at-Tabari, gives the everyday synonym la yamallu, and the other commentators read here use the same word. As-Sa'di adds: always. The root s-'-m occurs in three verses of the Qur'an. In 2:282 people who deal in debts are told not to weary of writing them down. In 41:38 those who are near your Lord glorify Him by night and by day, and they do not weary. The third is this verse.",
            "bn": "লা ইয়াসআমু মানে সে ক্লান্ত হয় না, বিরক্ত হয় না। তাবারী ইবন যায়দের কথা এনেছেন, তিনি সহজ প্রতিশব্দ দিয়েছেন: লা ইয়ামাল্লু। এখানে পড়া অন্য তাফসীরকারেরাও এ শব্দ দিয়েই অর্থ করেছেন। সা'দী যোগ করেন: সবসময়। স-আ-ম ধাতুটি কুরআনে এসেছে তিনটি আয়াতে। ২:২৮২ আয়াতে ঋণের লেনদেনকারীদের বলা হয়েছে, ঋণ লিখে রাখতে যেন ক্লান্তি না আসে। ৪১:৩৮ আয়াতে আপনার রবের কাছে যারা আছে, তারা রাতদিন তাঁর তাসবীহ পড়ে, ক্লান্ত হয় না। তৃতীয়টি এই আয়াত।"
          },
          {
            "en": "None of the commentaries read here sets 41:38 beside this verse, so what follows is a reader's observation. The verb is the same and so is the denial, but what never grows stale is different. There it is praising Allah; here it is asking Him for more. A person can learn something by noticing where his own stamina goes. Praise may feel long after a few minutes, while the list of things we want is never too long to repeat.",
            "bn": "এখানে পড়া কোনো তাফসীর ৪১:৩৮ আয়াতকে এ আয়াতের পাশে রাখেনি, তাই পরের কথাটুকু একজন পাঠকের পর্যবেক্ষণ। ক্রিয়া এক, 'না'-ও এক, কিন্তু যে জিনিস পুরোনো হয় না তা আলাদা। ওখানে আল্লাহর প্রশংসা, এখানে তাঁর কাছে আরও চাওয়া। নিজের দম কোথায় ফুরায় আর কোথায় ফুরায় না, সেদিকে তাকালে মানুষ নিজেকে কিছুটা চিনতে পারে। কয়েক মিনিটের তাসবীহ হয়তো লম্বা লাগে, অথচ চাওয়ার তালিকা বারবার আওড়াতে আমাদের কষ্ট হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Good, as He Counts It",
          "bn": "তার হিসাবে কল্যাণ"
        },
        "p": [
          {
            "en": "Du'a' al-khayr is, word for word, the prayer of good. At-Tabari explains it as the man's praying for good and asking his Lord for it, and al-Baghawi says he keeps on asking his Lord for good. Ibn Kathir and al-Muyassar also say that it is his Lord he calls on. The man of this verse is not someone who never prays. He knows whom to ask, and he goes back again and again.",
            "bn": "দু'আউল খাইর, শব্দে শব্দে ধরলে, কল্যাণের দু'আ। তাবারী বুঝিয়ে বলেন, এর মানে কল্যাণ চেয়ে তার দু'আ, রবের কাছে তার চাওয়া। বাগাভী বলেন, সে তার রবের কাছে কল্যাণ চাইতেই থাকে। ইবন কাসীর আর মুয়াসসারও বলেন, সে ডাকে তার রবকেই। এ আয়াতের মানুষটি এমন কেউ নয় যে কখনো দু'আ করে না। কার কাছে চাইতে হয় সে জানে, বারবার সেখানেই ফিরে যায়।"
          },
          {
            "en": "What does he ask for? At-Tabari says that good in this place means wealth and bodily health. Ibn Kathir names the same pair and adds, and other than that. Al-Baghawi has wealth, riches and health. Al-Qurtubi's list adds power and standing. As-Sa'di has riches, wealth, children and other worldly aims; al-Muyassar says simply worldly good. Everything they name belongs to this life. None of them names guidance or forgiveness among the things the man keeps asking for.",
            "bn": "সে চায় কী? তাবারী বলেন, এ জায়গায় কল্যাণ মানে সম্পদ আর শরীরের সুস্থতা। ইবন কাসীর এ জোড়াটিই বলেন, সঙ্গে জুড়ে দেন 'এবং আরও কিছু'। বাগাভী বলেন সম্পদ, সচ্ছলতা আর সুস্থতা। কুরতুবীর তালিকায় বাড়তি আছে ক্ষমতা আর মর্যাদা। সা'দী বলেন সচ্ছলতা, সম্পদ, সন্তান আর দুনিয়ার অন্যান্য চাওয়া। মুয়াসসার সোজা বলেন, দুনিয়াবি কল্যাণ। যা কিছুর নাম এসেছে সবই এ জীবনের। মানুষটি যা চেয়েই চলে, তার মধ্যে হিদায়াত বা মাগফিরাতের নাম এখানে কোনো তাফসীরকার নেননি।"
          },
          {
            "en": "As-Sa'di follows the wish to where it leads. The man keeps working for these things and is not content with a little of them or with a lot; whatever he gains of this world, he is still seeking more. That does not make it wrong to ask Allah for health or a living. The prayer in 2:201 asks for good in this world and good in the Hereafter together. That comparison is this article's own.",
            "bn": "এই চাওয়া কোথায় গিয়ে ঠেকে, সা'দী তা দেখান। এসবের জন্য সে খেটেই চলে, অল্পেও তার মন ভরে না, অনেকেও না। দুনিয়ার যা-ই হাতে আসুক, সে আরও খোঁজে। তাই বলে আল্লাহর কাছে সুস্থতা বা রুজি চাওয়া দোষের নয়। ২:২০১ আয়াতের দু'আয় দুনিয়ার কল্যাণ আর আখিরাতের কল্যাণ একসঙ্গেই চাওয়া হয়েছে। এ তুলনাটা এ লেখার নিজের।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Habit Is This?",
          "bn": "এ অভ্যাস কার?"
        },
        "p": [
          {
            "en": "Who is al-insan, man? At-Tabari reads it as the one who disbelieves in Allah and cites as-Suddi, with his chain, for the same view. Al-Baghawi agrees: where the verse has man, he writes the disbeliever. Al-Qurtubi reports as-Suddi's view first. He then passes on the names of a few individuals, with no chain and only the words it is said. The names add nothing to the meaning of the verse, so they are left out here, and nothing is built on them.",
            "bn": "আল-ইনসান, মানুষ, বলতে কে? তাবারীর পাঠে সে আল্লাহকে অস্বীকারকারী, কাফির। একই মত তিনি নিজের সনদে সুদ্দী থেকেও আনেন। বাগাভীও একমত: আয়াতে যেখানে 'মানুষ', সেখানে তিনি লেখেন 'কাফির'। কুরতুবী প্রথমে সুদ্দীর মতটি জানান। তারপর কোনো সনদ ছাড়া, শুধু 'বলা হয়েছে' কথাটি দিয়ে, কয়েকজন ব্যক্তির নাম আনেন। নামগুলো আয়াতের অর্থে কিছু যোগ করে না। তাই সেগুলো এখানে বাদ রাখা হলো, আর সেগুলোর উপর কিছু দাঁড় করানো হয়নি।"
          },
          {
            "en": "As-Sa'di reads the word as wide as it stands. The verse, he says, tells of the nature of man as such, and of his lack of patience and endurance in good and in evil alike, except for whoever Allah moves out of that state. Ibn Kathir and al-Muyassar simply keep the word man. The two readings are left side by side here. On the first, the verse describes a person who denies Allah. On the second, a believer too may find his own habits in it.",
            "bn": "সা'দী শব্দটিকে তার পুরো প্রশস্ততাতেই পড়েন। তাঁর কথায়, আয়াতটি জানাচ্ছে মানুষের স্বভাবের কথা, মানুষ হিসেবে সে যেমন। কল্যাণেও তার ধৈর্য আর সহ্যশক্তি নেই, মন্দেও নেই। ব্যতিক্রম শুধু সে, আল্লাহ যাকে এ অবস্থা থেকে সরিয়ে নেন। ইবন কাসীর আর মুয়াসসার 'মানুষ' শব্দটিই রেখে দেন। দুটি পাঠই এখানে পাশাপাশি থাকল। প্রথম পাঠে আয়াতটি আল্লাহকে অস্বীকার করে এমন মানুষের ছবি। দ্বিতীয় পাঠে একজন মুমিনও এখানে নিজের অভ্যাস খুঁজে পেতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Struck Where He Was Asking",
          "bn": "চাওয়ার জায়গাতেই আঘাত"
        },
        "p": [
          {
            "en": "Wa in massahu ash-sharr: and if evil touches him. At-Tabari describes harm that reaches the man himself: an illness, or strain in his living, or his provision being held back. Al-Qurtubi says poverty and sickness, Ibn Kathir affliction or poverty, al-Baghawi and al-Muyassar hardship and poverty. As-Sa'di gives a general word, what is disliked, and then examples: illness, poverty and trials of every kind. In all of these the evil is something that happens to him, not a wrong that he commits.",
            "bn": "ওয়া ইম মাসসাহুশ শার: আর যদি মন্দ তাকে ছোঁয়। তাবারী বলেন এমন ক্ষতির কথা, যা মানুষটির নিজের উপর এসে পড়ে: অসুখ, জীবিকার কষ্ট, কিংবা রিযিক আটকে যাওয়া। কুরতুবী বলেন অভাব আর রোগ, ইবন কাসীর বলেন বালা-মুসিবত বা অভাব, বাগাভী আর মুয়াসসার বলেন কঠিন অবস্থা আর অভাব। সা'দী আগে একটা সাধারণ শব্দ দেন, অপছন্দের বিষয়, তারপর উদাহরণ: রোগ, অভাব আর নানা রকম পরীক্ষা। সবগুলোতেই মন্দ মানে তার উপর এসে পড়া কিছু, তার নিজের করা কোনো অন্যায় নয়।"
          },
          {
            "en": "Lay these glosses beside the earlier ones and a pattern appears. The good he prays for is above all wealth and health; the evil that touches him is above all poverty and sickness. The same things are hoped for in the first half of the verse and struck in the second. The commentators do not remark on this, so it is only a reader's note. If every prayer I make concerns my income and my body, what is left to pray about with hope when those are hit?",
            "bn": "এ ব্যাখ্যাগুলো আগেরগুলোর পাশে রাখলে একটা মিল চোখে পড়ে। যে কল্যাণ সে চায়, তা প্রধানত সম্পদ আর সুস্থতা। যে মন্দ তাকে ছোঁয়, তা প্রধানত অভাব আর রোগ। আয়াতের প্রথম ভাগে তার আশা যে জিনিস নিয়ে, দ্বিতীয় ভাগে আঘাত আসে সেগুলোর উপরেই। তাফসীরকারেরা এ নিয়ে কিছু বলেননি, কথাটা শুধুই পাঠকের টীকা। আমার সব দু'আ যদি আয় আর শরীর নিয়েই হয়, তাহলে সেখানে আঘাত এলে আশা নিয়ে চাওয়ার মতো আর কী থাকে?"
          }
        ]
      },
      {
        "h": {
          "en": "Ya'us and Qanut Together",
          "bn": "ইয়াউস আর কানূত পাশাপাশি"
        },
        "p": [
          {
            "en": "Then come two words with nothing between them: fa-ya'usun qanut. Both speak of lost hope. Each root is found in several other verses, but only here do the two meet in a single verse. At-Tabari gives each its own object. The man is in ya's of the ease and relief that come from Allah, and he is qanut of His mercy, and of His ever lifting the evil that has come down on him. Al-Baghawi divides them in much the same way, and so does al-Qurtubi in the first explanation he gives.",
            "bn": "এরপর দুটি শব্দ, মাঝখানে কিছু নেই: ফাইয়াউসুন কানূত। দুটিই আশা হারানোর কথা বলে। দুটি ধাতুই কুরআনের আরও কয়েক জায়গায় আছে, কিন্তু একই আয়াতে দুটির দেখা মেলে শুধু এখানে। তাবারী প্রতিটি শব্দকে আলাদা বিষয় দেন। আল্লাহর কাছ থেকে যে আরাম আর মুক্তি আসে, মানুষটি তা নিয়ে হতাশ, ইয়াউস। আর সে কানূত তাঁর রহমত নিয়ে, এবং যে মন্দ তার উপর নেমেছে, আল্লাহ তা কখনো সরিয়ে দেবেন, এ নিয়েও। বাগাভী মোটামুটি একইভাবে ভাগ করেন। কুরতুবীর দেওয়া প্রথম ব্যাখ্যাটিও তা-ই।"
          },
          {
            "en": "Al-Qurtubi then records two more ways of telling them apart. In one, ya'us is giving up on the prayer being answered, and qanut is losing hope by thinking ill of his Lord. In the other, ya'us is giving up on the end of what he dislikes, and qanut is supposing that it will last. After listing them he remarks that the meaning is close. Al-Muyassar joins parts of these: despairing of Allah's mercy, and without hope because he thinks ill of his Lord. As-Suddi, in at-Tabari, gives the pair a single gloss: the man has lost hope of good.",
            "bn": "কুরতুবী শব্দ দুটির তফাত বোঝাতে আরও দুটি মত আনেন। একটিতে ইয়াউস মানে দু'আ কবুল হওয়ার আশা ছেড়ে দেওয়া, আর কানূত মানে রব সম্পর্কে খারাপ ধারণা করে আশা হারানো। অন্যটিতে ইয়াউস মানে অপছন্দের অবস্থাটা কেটে যাবে, সে আশা ছেড়ে দেওয়া, আর কানূত মানে ধরে নেওয়া যে তা চলতেই থাকবে। সব বলে তিনি মন্তব্য করেন, অর্থগুলো কাছাকাছি। মুয়াসসারে দুইয়ের অংশ একসঙ্গে আছে: আল্লাহর রহমত নিয়ে হতাশ, আর রব সম্পর্কে খারাপ ধারণার কারণে আশাহারা। তাবারীতে সুদ্দী জোড়াটির একটিই অর্থ দেন: মানুষটি কল্যাণের আশা হারিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Future He Has Decided",
          "bn": "ভবিষ্যৎ নিয়ে তার আগাম রায়"
        },
        "p": [
          {
            "en": "Three of the commentaries give him a thought about the future. In Ibn Kathir, it occurs to him that after this no good will be made ready for him. In the last view al-Qurtubi records, he supposes that the trouble will last. In as-Sa'di, he supposes that this trial will destroy him. Each is a verdict on something he has not been shown. The reflection on 17:83 finds the same kind of thought beneath the despair described there.",
            "bn": "তিনটি তাফসীরে আছে ভবিষ্যৎ নিয়ে তার মনের একটা ধারণার কথা। ইবন কাসীরে তার মনে হয়, এরপর আর কোনো কল্যাণ তার কপালে জুটবে না। কুরতুবীর আনা শেষ মতে সে ধরে নেয়, কষ্টটা চলতেই থাকবে। সা'দীতে সে ধরে নেয়, এই বিপদই তাকে ধ্বংস করে দেবে। প্রতিটিই এমন কিছু নিয়ে রায়, যা তাকে দেখানো হয়নি। ১৭:৮৩ আয়াতের আলোচনাতেও সেখানকার হতাশার নিচে এ রকম ধারণার কথা এসেছে।"
          },
          {
            "en": "As-Sa'di adds a detail that the others do not have: the man is thrown into confusion when causes come about in a way other than he likes and seeks. That may look back to the first half of the verse: he had asked for one thing, and events took another road. The link is a reader's inference; the confusion is as-Sa'di's point. The state is familiar. A plan fails, and before asking what else may come, we have already called it the end.",
            "bn": "সা'দী এমন একটা কথা যোগ করেন, যা অন্যদের লেখায় নেই। উপায়-উপকরণ যখন তার পছন্দ আর চাওয়ার বাইরে অন্যভাবে আসে, মানুষটি তখন এলোমেলো হয়ে পড়ে। কথাটা হয়তো আয়াতের প্রথম ভাগের দিকে ফিরে তাকায়: সে চেয়েছিল একটা জিনিস, আর ঘটনা গেল অন্য পথে। এই যোগটা পাঠকের অনুমান, তবে এলোমেলো হয়ে পড়ার কথাটা সা'দীর। অবস্থাটা আমাদের চেনা। একটা পরিকল্পনা ভেস্তে যায়, আর সামনে কী আসতে পারে তা জিজ্ঞেস করার আগেই আমরা বলে বসি, সব শেষ।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Moved to Better Ground",
          "bn": "যাদের তিনি সরিয়ে নেন"
        },
        "p": [
          {
            "en": "The verse itself names no exception. As-Sa'di supplies one at each end of his comment. At the start it is whoever Allah has moved from this state to a state of completeness; at the close it is those who believe and do righteous deeds. The first wording gives the credit to Allah, and the second says what such people look like. In 11:11, after a similar portrait, the Qur'an states an exception in its own words, and the reflection on 11:10 takes it up.",
            "bn": "আয়াতটিতে কোনো ব্যতিক্রমের কথা নেই। সা'দী তাঁর ব্যাখ্যার শুরুতে আর শেষে তা যোগ করেন। শুরুতে বলেন, আল্লাহ যাকে এ অবস্থা থেকে পূর্ণতার অবস্থায় সরিয়ে নিয়েছেন, সে ছাড়া। শেষে বলেন, যারা ঈমান এনেছে আর নেক আমল করেছে, তারা ছাড়া। প্রথম কথায় কৃতিত্ব আল্লাহর, দ্বিতীয় কথায় বোঝা যায় সে মানুষগুলো কেমন। কাছাকাছি একটা ছবির পর ১১:১১ আয়াতে কুরআন নিজেই ব্যতিক্রমের কথা বলে, ১১:১০ আয়াতের আলোচনায় তা আছে।"
          },
          {
            "en": "His picture of the believers answers both halves of the verse. When good, blessing and things they love reach them, they thank Allah, and they also fear that His favours might be a gradual leading on and a respite. When something strikes them in their own selves, their wealth or their children, they are patient and hope for the bounty of their Lord, so they do not despair. Notice where the fear and the hope fall: watchful when life is easy, hopeful when it is hard.",
            "bn": "মুমিনদের যে ছবি তিনি আঁকেন, তা আয়াতের দুই ভাগেরই জবাব। কল্যাণ, নিয়ামত আর পছন্দের জিনিস পেলে তারা আল্লাহর শোকর করে। আবার ভয়ও পায়, এ নিয়ামত ইসতিদরাজ নয় তো, অর্থাৎ ঢিল দিয়ে ধীরে ধীরে টেনে নেওয়া আর অবকাশ? নিজের শরীরে, সম্পদে বা সন্তানের উপর বিপদ এলে তারা সবর করে, রবের অনুগ্রহের আশা রাখে, তাই হতাশ হয় না। ভয় আর আশা কোথায় বসেছে, খেয়াল করুন: সুখের দিনে সতর্ক, কষ্টের দিনে আশাবাদী।"
          }
        ]
      },
      {
        "h": {
          "en": "No Verdict on Low Spirits",
          "bn": "মন খারাপের উপর রায় নয়"
        },
        "p": [
          {
            "en": "This has to be said plainly. Low spirits, grief and depression are not a sign of disbelief. The verse describes what it describes: a way of asking and a way of giving up. It licenses nothing against any living person or community, and it entitles no one to weigh the faith of a sick, grieving or worn-out person by their mood. The commentators here speak of giving up on Allah's mercy and thinking ill of Him, not of sadness, tears or exhaustion. The reflection on 17:83 says more to a reader in such a time.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। মন খারাপ, শোক বা বিষণ্ণতা কুফরের লক্ষণ নয়। আয়াতটি যা বর্ণনা করে, শুধু তা-ই করে: চাওয়ার একটা ধরন, আর আশা ছেড়ে দেওয়ার একটা ধরন। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। অসুস্থ, শোকার্ত বা ক্লান্ত কারও মনের অবস্থা দেখে তার ঈমান মাপার অধিকারও কাউকে দেয় না। তাফসীরকারেরা এখানে বলছেন আল্লাহর রহমতের আশা ছেড়ে দেওয়া আর তাঁর সম্পর্কে খারাপ ধারণা করার কথা; দুঃখ, চোখের পানি বা অবসাদের কথা নয়। এমন সময়ের পাঠকের জন্য ১৭:৮৩ আয়াতের আলোচনায় আরও কথা আছে।"
          },
          {
            "en": "For oneself, the verse suggests one small change, which is to widen the asking: keep praying for health and provision, and put beside them what illness and poverty cannot take away, such as forgiveness, guidance and a good end. Then, when health or income is struck, there is still something to ask for with hope. And on a day when no way out can be seen, a person can tell Allah exactly that, and go on asking.",
            "bn": "নিজের জন্য আয়াতটি থেকে ছোট একটা বদলের কথা ভাবা যায়, চাওয়ার পরিধি বাড়ানো: সুস্থতা আর রিযিক চাইতে থাকুন, তার পাশে রাখুন এমন কিছু, যা রোগ বা অভাব কেড়ে নিতে পারে না, যেমন মাগফিরাত, হিদায়াত, সুন্দর শেষ। তাহলে শরীরে বা আয়ে আঘাত এলেও আশা নিয়ে চাওয়ার মতো কিছু থেকে যায়। আর যেদিন বেরোনোর কোনো পথ চোখে পড়ে না, সেদিন আল্লাহকে ঠিক সে কথাটাই বলা যায়, আর চাইতে থাকা যায়।"
          }
        ]
      }
    ]
  },
  "41:50": {
    "sections": [
      {
        "h": {
          "en": "Between Despair and Turning Away",
          "bn": "হতাশা আর মুখ ফেরানোর মাঝখানে"
        },
        "p": [
          {
            "en": "This verse stands between two portraits of the same person. In 41:49, man never tires of asking for good, yet when evil touches him he is hopeless and despairing. In 41:51, when favour is given he turns away and keeps his distance, and when evil touches him he is full of long supplication. Between them, 41:50 gives the words he speaks once relief arrives. As-Sa'di makes the link explicit: the one made to taste mercy here is the insan of the previous verse, who never tires of praying for good and despairs when harm reaches him.",
            "bn": "আয়াতটি দাঁড়িয়ে আছে একই মানুষের দুটি ছবির মাঝখানে। ৪১:৪৯-এ মানুষ কল্যাণ চাইতে চাইতে ক্লান্ত হয় না, অথচ মন্দ ছুঁয়ে গেলেই সে হতাশ, নিরাশ। ৪১:৫১-এ নি'মাত পেলে সে মুখ ফিরিয়ে দূরে সরে যায়, আর মন্দ ছুঁলে লম্বা-চওড়া দু'আয় মেতে ওঠে। এ দুইয়ের মাঝে ৪১:৫০ শোনায়, স্বস্তি ফিরে এলে সে মুখে কী বলে। সা'দী যোগসূত্রটা খুলে বলেন: এখানে যাকে রহমতের স্বাদ দেওয়া হলো, সে আগের আয়াতের সেই মানুষ, কল্যাণের দু'আয় যার ক্লান্তি নেই, আর বিপদ এলে যে ভেঙে পড়ে।"
          },
          {
            "en": "Ibn Kathir, in the abridged English, takes 41:49 to 41:51 as one passage under a single heading: man is fickle when ease comes after difficulty. Read together, the three verses trace a circle. There is despair while the hardship lasts, self-congratulation when it lifts, turning away in plenty, and loud prayer again when the hardship returns. 41:50 is where, in that circle, the person speaks. His words fall into three claims, which the commentators take one at a time, and then Allah answers him with a sworn reply.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৪১:৪৯ থেকে ৪১:৫১ পর্যন্ত একটি শিরোনামে একসঙ্গে পড়ে: কষ্টের পর স্বস্তি এলে মানুষ চঞ্চল হয়ে যায়। তিন আয়াত পাশাপাশি রাখলে একটা চক্র দেখা যায়। কষ্ট যতক্ষণ, ততক্ষণ হতাশা। কষ্ট কাটলে নিজের তারিফ। প্রাচুর্যে মুখ ফেরানো। আবার কষ্ট এলে উঁচু গলায় দু'আ। সেই চক্রে ৪১:৫০ হলো সেই জায়গা, যেখানে মানুষটি মুখ খোলে। তার কথা তিনটি দাবিতে ভাগ হয়, তাফসীরকারেরা একটা একটা করে সেগুলো খোলেন। তারপর আল্লাহ কসম করে তার জবাব দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Health After Sickness, Plenty After Want",
          "bn": "রোগের পর সুস্থতা, অভাবের পর সচ্ছলতা"
        },
        "p": [
          {
            "en": "Wa-la'in adhaqnahu rahmatan minna min ba'di darra'a massat-hu: and if We let him taste mercy from Us after harm has touched him. At-Tabari makes both halves of the clause concrete. Allah removes from this disbeliever the sickness in his body and the hardship and strain in his living, grants him wellbeing after the illness, and gives him wealth, widening his means after the struggle. Al-Qurtubi glosses the mercy as wellbeing, ease and wealth, and the harm as injury, sickness, hardship and poverty. As-Sa'di keeps to plain cases: Allah heals him of his illness, or enriches him after his poverty.",
            "bn": "ওয়া লা-ইন আযাকনাহু রাহমাতাম মিন্না মিম বা'দি দাররাআ মাসসাতহু: কষ্ট তাকে ছুঁয়ে যাওয়ার পর আমি যদি তাকে আমার পক্ষ থেকে রহমতের স্বাদ দিই। তাবারী বাক্যের উভয় অংশই চোখে দেখার মতো করে বলেন। আল্লাহ এই কাফিরের শরীর থেকে রোগ সরিয়ে দেন, জীবিকার টানাটানি আর কষ্ট দূর করেন। অসুখের পর তাকে সুস্থতা দেন, আর কষ্টের পর সম্পদ দিয়ে তার জীবিকা প্রশস্ত করেন। কুরতুবীর ব্যাখ্যায় রহমত মানে সুস্থতা, সচ্ছলতা আর সম্পদ। আর কষ্ট মানে ক্ষতি, অসুখ, দুরবস্থা আর দারিদ্র্য। সা'দী সোজা উদাহরণে থাকেন: আল্লাহ তার অসুখ সারিয়ে দেন, কিংবা দারিদ্র্যের পর তাকে সচ্ছল করেন।"
          },
          {
            "en": "Al-Baghawi has good things, wellbeing and wealth, after a hardship and trial that struck him. Al-Muyassar and as-Sa'di both say what the man then fails to do: he does not thank Allah, but transgresses. Notice the verb itself. The verse does not say We gave him mercy but We let him taste it, adhaqnahu, and the same root returns at the end of the verse: la-nudhiqannahum, We will make them taste. The commentaries read here do not dwell on the pairing, but it stands in the wording: what began as a taste of mercy closes on a taste of punishment.",
            "bn": "বাগাভী বলেন, কল্যাণ, সুস্থতা আর সম্পদ, তাকে আঘাত করা কষ্ট ও পরীক্ষার পর। মানুষটি তারপর কী করে না, মুয়াসসার আর সা'দী দুজনেই তা বলে দেন: সে আল্লাহর শুকরিয়া আদায় করে না, উল্টো সীমা ছাড়ায়। এবার ক্রিয়াটার দিকে তাকান। আয়াত বলে না যে আমি তাকে রহমত দিলাম। বলে, স্বাদ দিলাম: আযাকনাহু। আর একই ধাতু আয়াতের শেষে আবার ফিরে আসে: লানুযীকান্নাহুম, আমি অবশ্যই তাদের স্বাদ নেওয়াব। যে তাফসীরগুলো পড়া হয়েছে, সেগুলো এ জোড়া নিয়ে আলাদা করে কিছু বলে না। কিন্তু শব্দেই তা আছে: যার শুরু রহমতের স্বাদে, তার শেষ শাস্তির স্বাদে।"
          }
        ]
      },
      {
        "h": {
          "en": "Mine, and Deserved",
          "bn": "আমার, আর আমারই প্রাপ্য"
        },
        "p": [
          {
            "en": "The first claim is two words: hadha li, this is mine. Mujahid, in at-Tabari's chain, explains: by my deeds, and I am entitled to this. Al-Baghawi gives the same gloss without naming him. At-Tabari's own wording takes it one step further: this is mine with Allah, because Allah is pleased with me, pleased with my deeds and with the way I persist in. Ibn Kathir has the man say that he deserved it from his Lord. Al-Muyassar and as-Sa'di put it simply: it came to me because I am worthy of it and have earned it.",
            "bn": "প্রথম দাবি মাত্র দুই শব্দের: হাযা লী, এটা আমার। তাবারীর সনদে মুজাহিদ ব্যাখ্যা করেন: আমার আমলের জোরে, আর আমি এর হকদার। বাগাভীও একই ব্যাখ্যা দেন, তবে মুজাহিদের নাম নেন না। তাবারী নিজের ভাষায় আরেক ধাপ এগোন: এটা আল্লাহর কাছে আমার প্রাপ্য, কারণ আল্লাহ আমার উপর সন্তুষ্ট। আমার আমল আর যে পথে আমি অটল আছি, তাতে তিনি খুশি। ইবন কাসীরের বর্ণনায় লোকটি বলে, আমার রবের কাছে আমি এটা পাওয়ার যোগ্যই ছিলাম। মুয়াসসার আর সা'দী সোজা কথায় বলেন: আমি এর উপযুক্ত, আমি এটা পাওয়ার হকদার, তাই এটা আমার কাছে এসেছে।"
          },
          {
            "en": "Al-Qurtubi presses the claim further. The man means: this is something I am owed by Allah, because He is pleased with my deeds. He therefore sees the favour as a binding obligation upon Allah. He did not know, al-Qurtubi adds, that Allah was testing him with both the favour and the hardship, to make plain his gratitude and his patience. Al-Qurtubi also records from Ibn 'Abbas a shorter gloss: hadha li, this is from me, min 'indi. On that wording the claim is not that Allah owes him, but that the good is his own doing.",
            "bn": "কুরতুবী দাবিটাকে আরও গভীরে টেনে নেন। লোকটির মনের কথা: আল্লাহর কাছে এটা আমার পাওনা, কারণ তিনি আমার আমলে সন্তুষ্ট। ফলে নি'মাতটাকে সে আল্লাহর উপর এক অবশ্যপালনীয় দায় মনে করে। কুরতুবী যোগ করেন, সে জানত না যে আল্লাহ তাকে নি'মাত দিয়েও পরীক্ষা করছিলেন, কষ্ট দিয়েও, যাতে তার শুকরিয়া আর সবর দুটোই প্রকাশ পায়। কুরতুবী ইবন আব্বাস (রাঃ) থেকে আরও ছোট একটা ব্যাখ্যাও আনেন: হাযা লী মানে, এটা আমার নিজের কাছ থেকে, মিন ইনদী। এ পাঠে দাবিটা এই নয় যে আল্লাহ তার কাছে ঋণী। দাবিটা হলো, ভালোটা তার নিজেরই কীর্তি।"
          },
          {
            "en": "The Qur'an supplies its own parallels, and they can simply be pointed to. In 28:78 Qarun says of his treasure: I was only given it because of knowledge I have. In 39:49 the person relieved from adversity says the same: I have only been given it because of knowledge. That verse answers at once: rather, it is a trial, but most of them do not know. The answer in 39:49 is, in substance, the one al-Qurtubi gives here in his own words. The favour was a test, and the man read it as a receipt.",
            "bn": "কুরআন নিজেই এর সমান্তরাল দেখিয়ে দেয়, শুধু আঙুল তুলে দেখালেই চলে। ২৮:৭৮-এ কারূন তার ধনভাণ্ডার নিয়ে বলে: আমার কাছে যে জ্ঞান আছে, তার জোরেই এটা আমাকে দেওয়া হয়েছে। ৩৯:৪৯-এ বিপদ থেকে রেহাই পাওয়া মানুষও একই কথা বলে: জ্ঞানের জোরেই এটা আমি পেয়েছি। সে আয়াত সঙ্গে সঙ্গে জবাব দেয়: না, এটা এক পরীক্ষা, কিন্তু তাদের বেশির ভাগ তা জানে না। ৩৯:৪৯-এর এই জবাবই সারকথায় কুরতুবী এখানে নিজের ভাষায় দিয়েছেন। নি'মাত ছিল পরীক্ষা, আর লোকটি সেটাকে পড়ল পাওনা মিটিয়ে দেওয়ার রসিদ হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Denial, or Simply No Certainty",
          "bn": "অস্বীকার, নাকি নিছক অনিশ্চয়তা"
        },
        "p": [
          {
            "en": "The second claim: wa ma azunnu al-sa'ata qa'imatan, and I do not think the Hour will be established. At-Tabari paraphrases it as: I do not reckon that the Resurrection will rise on the day it rises. Al-Muyassar and as-Sa'di both call it his denial of the Resurrection, and as-Sa'di adds that it is at the same time ingratitude for the favour and mercy Allah let him taste. Ibn Kathir says he disbelieves in the Hour's coming. On these readings the clause is a flat refusal of the return, spoken by a man still enjoying his relief.",
            "bn": "দ্বিতীয় দাবি: ওয়া মা আযুন্নুস সাআতা কাইমাহ, আমি মনে করি না কিয়ামত কায়েম হবে। তাবারী কথাটা নিজের ভাষায় বলেন এভাবে: যেদিন কিয়ামত হওয়ার কথা, সেদিন তা হবে বলে আমি হিসাব করি না। মুয়াসসার আর সা'দী দুজনেই একে বলেন পুনরুত্থানের অস্বীকার। সা'দী যোগ করেন, একই সঙ্গে এটা সেই নি'মাত আর রহমতের নাশুকরি, যার স্বাদ আল্লাহ তাকে দিয়েছিলেন। ইবন কাসীর বলেন, সে কিয়ামত কায়েম হওয়াকে অস্বীকার করে। এ পাঠে বাক্যটা ফিরে যাওয়ার সোজা অস্বীকার। আর তা বলছে এমন মানুষ, যে তখনো স্বস্তির স্বাদ নিচ্ছে।"
          },
          {
            "en": "Al-Baghawi words it more softly, in the man's own voice: I am not certain of the Resurrection. Ibn Kathir, on the clause that follows, names the same lack, 'adam al-yaqin, absence of certainty, alongside the man's bad deeds. So the verb azunnu is heard as outright denial by some and as unsettled doubt by others, and both end in the same carelessness. Ibn Kathir ties it to the blessing itself: because he has been granted a favour he boasts, exults and disbelieves. He cites 96:6 and 96:7: no, man transgresses, because he sees himself self-sufficient.",
            "bn": "বাগাভী কথাটা বলেন একটু নরম করে, লোকটির নিজের মুখে: পুনরুত্থানের ব্যাপারে আমি নিশ্চিত নই। ইবন কাসীরও পরের বাক্যের আলোচনায় এই ঘাটতির নাম নেন: আদামুল ইয়াকীন, নিশ্চিত বিশ্বাসের অভাব, তার মন্দ আমলের পাশাপাশি। তাই আযুন্নু ক্রিয়াটাকে কেউ শোনেন সরাসরি অস্বীকার হিসেবে, কেউ দোদুল্যমান সন্দেহ হিসেবে। দুটোরই শেষ একই বেপরোয়া ভাবে। ইবন কাসীর একে নি'মাতের সঙ্গেই জুড়ে দেন: নি'মাত পেয়েছে বলেই সে বড়াই করে, অহংকারে ফুলে ওঠে, আর অস্বীকার করে। তিনি উদ্ধৃত করেন ৯৬:৬ ও ৯৬:৭: কখনো না, মানুষ সীমা ছাড়ায়, কারণ সে নিজেকে অভাবমুক্ত মনে করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Paradise, or More Riches",
          "bn": "জান্নাত, নাকি আরও ধনসম্পদ"
        },
        "p": [
          {
            "en": "The third claim: wa la'in ruji'tu ila rabbi inna li 'indahu la-l-husna, and if I am returned to my Lord, I will surely have the best with Him. At-Tabari spells out the condition: even if the Resurrection does come, and I am brought back to Allah alive after my death. What is al-husna? Al-Qurtubi, al-Baghawi and al-Muyassar say Paradise. At-Tabari says riches and wealth, ghina wa mal, and cites as-Suddi: al-husna means riches. The two readings are kept as two. The man imagines either Paradise itself, or the same abundance he enjoys now, carried over.",
            "bn": "তৃতীয় দাবি: ওয়া লা-ইর রুজি'তু ইলা রব্বী ইন্না লী ইনদাহু লালহুসনা, আর যদি আমাকে আমার রবের কাছে ফিরিয়ে নেওয়াও হয়, তাঁর কাছে আমার জন্য নিশ্চয়ই সেরাটাই আছে। তাবারী শর্তটা খুলে বলেন: কিয়ামত যদি হয়েও যায়, আর মৃত্যুর পর আমাকে জীবিত করে আল্লাহর কাছে ফিরিয়ে নেওয়া হয়। আল-হুসনা মানে কী? কুরতুবী, বাগাভী আর মুয়াসসার বলেন, জান্নাত। তাবারী বলেন, প্রাচুর্য আর সম্পদ, গিনা ওয়া মাল। এ কথার পক্ষে তিনি সুদ্দীকে উদ্ধৃত করেন: আল-হুসনা মানে প্রাচুর্য। দুই ব্যাখ্যা দুই রকমই থাকুক। লোকটি কল্পনা করে হয় খোদ জান্নাত, নয়তো আজ যে প্রাচুর্য ভোগ করছে, ওপারেও তারই ধারাবাহিকতা।"
          },
          {
            "en": "Three of the commentators draw out the same logic. Ibn Kathir: if there is a return after all, my Lord will surely be good to me, as He was good to me in this world. He describes the man as placing his wishes upon Allah, despite the man's bad deeds and lack of certainty. Al-Baghawi: as He gave me in this world, He will give me in the next. As-Sa'di: just as the favour reached me here, it will reach me there. Al-Qurtubi notes that the lam in la-l-husna is for emphasis, and says the man indulges in wishes without deeds.",
            "bn": "দাবির পেছনের যুক্তিটা তিনজন তাফসীরকার একইভাবে খুলে দেখান। ইবন কাসীর: যদি ফিরে যাওয়া থাকেই, তবে আমার রব নিশ্চয়ই আমার সঙ্গে ভালো ব্যবহার করবেন, যেমন এ দুনিয়ায় করেছেন। তাঁর ভাষায় লোকটি আল্লাহর উপর নিজের আকাঙ্ক্ষা চাপিয়ে দেয়, অথচ লোকটির আমল মন্দ আর বিশ্বাসে নিশ্চয়তা নেই। বাগাভী: দুনিয়ায় যেমন দিয়েছেন, আখিরাতেও তেমন দেবেন। সা'দী: নি'মাত যেমন এখানে পেয়েছি, ওখানেও পাব। কুরতুবী জানান, লালহুসনা শব্দের লাম জোর দেওয়ার জন্য। আর বলেন, লোকটি আমল ছাড়াই আশার পর আশা করে চলে।"
          },
          {
            "en": "As-Sa'di's verdict on this clause is the sharpest. It is, he says, among the greatest audacity, and speaking about Allah without knowledge, and that is why Allah threatens him in the words that follow. At-Tabari, explaining the threat, gives the same people a name of his own: those who wish falsehoods upon Allah. The fault is not that he hopes in his Lord. It is that he has written the terms himself, and written himself in.",
            "bn": "এ বাক্য নিয়ে সবচেয়ে কড়া রায় সা'দীর। তিনি বলেন, এটা সবচেয়ে বড় দুঃসাহসের একটি, আর আল্লাহর ব্যাপারে না জেনে কথা বলা। সে কারণেই পরের কথাগুলোতে আল্লাহ তাকে হুঁশিয়ার করেছেন। তাবারী সতর্কবাণীর ব্যাখ্যায় এদের নিজের দেওয়া একটা নাম দেন: আল্লাহর উপর মিথ্যা আশা চাপিয়ে দেওয়া লোক। দোষটা এ নয় যে সে রবের কাছে আশা রাখে। দোষ হলো, শর্তগুলো সে নিজেই লিখেছে, আর নিজের নামটাও তাতে বসিয়ে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Wishes of the Denier",
          "bn": "অস্বীকারকারীর দুই আকাঙ্ক্ষা"
        },
        "p": [
          {
            "en": "The three claims are not unique to this verse. In 18:35 and 18:36, the owner of the two gardens speaks almost the same sentence: he does not think his garden will ever perish, he does not think the Hour will come, and if he is brought back to his Lord he expects to find something better. The confidence in what he holds, the doubt about the Hour, and the assumed better treatment all recur. The pattern of 41:50 is one the Qur'an returns to.",
            "bn": "তিনটি দাবি কেবল এ আয়াতেই নেই। ১৮:৩৫ ও ১৮:৩৬-এ দুই বাগানের মালিক প্রায় একই কথা বলে। সে মনে করে না তার বাগান কোনোদিন ধ্বংস হবে, মনে করে না কিয়ামত আসবে, আর রবের কাছে ফিরিয়ে নেওয়া হলেও সে এর চেয়ে ভালো কিছু পাওয়ার আশা রাখে। হাতে যা আছে তার উপর ভরসা, কিয়ামত নিয়ে সন্দেহ, আর ওপারে আরও ভালো আদরের ধারণা, তিনটিই সেখানে ফিরে আসে। ৪১:৫০-এর ছাঁচটা কুরআন বারবার সামনে আনে।"
          },
          {
            "en": "Al-Qurtubi records a saying of al-Hasan ibn Muhammad ibn 'Ali ibn Abi Talib that sets this clause beside its opposite. The disbeliever, he said, has two wishes. In this world he says: if I am returned to my Lord, I will have the best with Him. In the next world he says: would that we could be sent back, and not deny the signs of our Lord, and be among the believers (6:27); and: would that I were dust (78:40). The first wish asks for more of the same. The second asks only to undo, or not to be at all.",
            "bn": "কুরতুবী হাসান ইবন মুহাম্মাদ ইবন আলী ইবন আবী তালিবের একটি উক্তি আনেন, যা এ বাক্যকে তার উল্টো ছবির পাশে দাঁড় করায়। তিনি বলেছেন, কাফিরের দুটি আকাঙ্ক্ষা। দুনিয়ায় সে বলে: আমাকে আমার রবের কাছে ফিরিয়ে নেওয়া হলে তাঁর কাছে আমার জন্য সেরাটাই আছে। আর আখিরাতে সে বলে: হায়, আমাদের যদি ফেরত পাঠানো হতো, আমরা রবের আয়াতগুলোকে মিথ্যা বলতাম না, মুমিনদের দলে থাকতাম (৬:২৭)। আরও বলে: হায়, আমি যদি মাটি হয়ে যেতাম (৭৮:৪০)। প্রথম আকাঙ্ক্ষা চায় আরও বেশি একই জিনিস। দ্বিতীয়টা চায় শুধু সব উল্টে দিতে, কিংবা একেবারে না থাকতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Told His Deeds, Not Good News",
          "bn": "সুসংবাদ নয়, শোনানো হবে আমলনামা"
        },
        "p": [
          {
            "en": "Then Allah answers: fa-la-nunabbi'anna alladhina kafaru bima 'amilu, We will surely inform those who disbelieved of what they did. Al-Qurtubi notes that this is an oath Allah swears. The commentators gloss the verb differently. At-Tabari: We will tell these disbelievers, who wish falsehoods upon Allah, on the day they return to Him, of the sins they committed in the world and the evil deeds they earned, and then requite them all. Al-Qurtubi takes it straight to its result: We will requite them. Ibn 'Abbas, in al-Baghawi, gives another picture: We will make them stand over the evils of their deeds.",
            "bn": "তারপর আল্লাহর জবাব: ফালানুনাব্বিআন্নাল্লাযীনা কাফারূ বিমা আমিলূ, যারা কুফরি করেছে, তারা কী করেছিল তা আমি অবশ্যই তাদের জানিয়ে দেব। কুরতুবী জানান, এখানে আল্লাহ কসম করে কথাটা বলছেন। ক্রিয়াটার ব্যাখ্যা এসেছে নানাভাবে। তাবারী: আল্লাহর উপর মিথ্যা আশা চাপানো এই কাফিরেরা যেদিন তাঁর কাছে ফিরবে, সেদিন দুনিয়ায় করা গুনাহ আর কামানো মন্দ কাজের খবর তাদের দেব, তারপর সবাইকে তার প্রতিফল দেব। কুরতুবী সোজা ফলাফলে চলে যান: আমি তাদের প্রতিফল দেব। আর বাগাভীর বর্ণনায় ইবন আব্বাস (রাঃ) আরেকটা ছবি আঁকেন: আমি তাদের নিজেদের মন্দ আমলের সামনে দাঁড় করাব।"
          },
          {
            "en": "Wa la-nudhiqannahum min 'adhabin ghaliz: and We will surely make them taste a heavy punishment. Al-Qurtubi glosses ghaliz as severe, and as-Sa'di as severe in the extreme. At-Tabari names what it is: that thick punishment is their being kept forever in the fire of Jahannam, where they neither die nor live. Ibn Kathir reads the whole close as a threat, of punishment and exemplary penalty, against whoever holds this belief and does these deeds. The man said he would find the best waiting; he is told his deeds instead.",
            "bn": "ওয়া লানুযীকান্নাহুম মিন আযাবিন গালীয: আর অবশ্যই আমি তাদের কঠিন শাস্তির স্বাদ নেওয়াব। কুরতুবী গালীয অর্থ করেন কঠোর, আর সা'দী বলেন, অত্যন্ত কঠোর। তাবারী শাস্তিটার নাম বলে দেন: সেই কঠিন শাস্তি হলো জাহান্নামের আগুনে তাদের চিরকাল রাখা, যেখানে তারা মরবেও না, বাঁচবেও না। ইবন কাসীর আয়াতের পুরো শেষ অংশটাকে পড়েন হুঁশিয়ারি হিসেবে। যার বিশ্বাস আর আমল এমন, তার জন্য শাস্তি আর দৃষ্টান্তমূলক সাজার সতর্কবাণী। লোকটি ভেবেছিল ওপারে সেরাটা অপেক্ষা করছে। তার বদলে তাকে শোনানো হবে তার আমল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mirror, Never a Label",
          "bn": "আয়না, কারও গায়ের তকমা নয়"
        },
        "p": [
          {
            "en": "Who is this man? At-Tabari and al-Baghawi both call him this disbeliever. Al-Muyassar and as-Sa'di keep the verse's own word, al-insan, man, carried over from 41:49. Ibn Kathir's threat falls on whoever's deed and belief are like this, and the verse's last sentence names those who disbelieved. None of the commentaries read for this verse attaches a hadith to it or reports an occasion of its revelation, so it is read here through its words and its neighbours.",
            "bn": "লোকটা কে? তাবারী আর বাগাভী দুজনেই বলেন, এই কাফির। মুয়াসসার আর সা'দী আয়াতের নিজের শব্দটাই রাখেন: আল-ইনসান, মানুষ, যা ৪১:৪৯ থেকে চলে এসেছে। ইবন কাসীরের সতর্কবাণী তার উপর, যার আমল আর বিশ্বাস এমন। আর আয়াতের শেষ বাক্য নাম ধরে বলে, যারা কুফরি করেছে। এ আয়াতের জন্য পড়া কোনো তাফসীর এর সঙ্গে কোনো হাদীস জোড়ে না, নাযিলের কোনো উপলক্ষও জানায় না। তাই আয়াতটি এখানে পড়া হয়েছে তার নিজের শব্দ আর পাশের আয়াতগুলো দিয়ে।"
          },
          {
            "en": "That needs saying plainly. The verse describes what it describes: a way of speaking about blessing, the Hour and the return, and what awaits those who disbelieve. It licenses nothing against any living person or community. No one may point to a wealthy neighbour, a patient who has recovered, or a prosperous people and say: there is the man of 41:50. Prosperity is not a verdict, and relief is not a sign of denial. Hearts are not ours to read, and the verse hands its judgement to Allah alone, on the day they are told what they did.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: নি'মাত, কিয়ামত আর ফিরে যাওয়া নিয়ে কথা বলার এক ধরন, আর যারা কুফরি করে তাদের জন্য যা অপেক্ষা করছে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। ধনী প্রতিবেশী, সেরে ওঠা রোগী, কিংবা সচ্ছল কোনো জাতির দিকে আঙুল তুলে কেউ বলতে পারে না: এই তো ৪১:৫০-এর লোক। সচ্ছলতা কোনো রায় নয়, স্বস্তি কোনো অস্বীকারের আলামত নয়। মানুষের মন পড়া আমাদের কাজ নয়। আয়াত বিচারের ভার রেখেছে কেবল আল্লাহর হাতে, সেই দিনের জন্য, যেদিন তাদের জানানো হবে তারা কী করেছিল।"
          },
          {
            "en": "The one person a reader may examine by this verse is himself. The first claim can grow quietly in anyone: a recovery credited to a good doctor and a strong constitution, a raise credited to hard work, a sense that comfort is proof of Allah's pleasure. Al-Qurtubi's correction is the useful one here. Favour and hardship alike are a test, so that gratitude and patience become visible. When relief comes, the verse leaves a simple question: is the first word mine, or His?",
            "bn": "এ আয়াত দিয়ে পাঠক যাকে যাচাই করতে পারেন, সে কেবল নিজে। প্রথম দাবিটা যে কারও মনে চুপিচুপি বেড়ে উঠতে পারে। অসুখ সারার কৃতিত্ব যায় ভালো ডাক্তার আর মজবুত শরীরের ঘরে। বেতন বাড়ার কৃতিত্ব যায় খাটুনির ঘরে। আর মনে হয়, আরামে আছি মানে আল্লাহ খুশি। এখানে কাজের কথা কুরতুবীর সংশোধনটাই। নি'মাত আর কষ্ট দুটোই পরীক্ষা, যাতে শুকরিয়া আর সবর চোখে পড়ে। স্বস্তি এলে আয়াত একটা সহজ প্রশ্ন রেখে যায়: প্রথম কথাটা কি আমার নামে, নাকি তাঁর নামে?"
          }
        ]
      }
    ]
  },
  "41:51": {
    "sections": [
      {
        "h": {
          "en": "Favour In, Face Away",
          "bn": "নিয়ামত এল, মুখ ফিরল"
        },
        "p": [
          {
            "en": "Wa idha an'amna 'ala al-insani a'rada wa na'a bi-janibihi, wa idha massahu al-sharru fa-dhu du'a'in 'arid: and when We bestow favour on man, he turns away and draws himself aside, and when evil touches him, he is full of broad supplication. It is 13 Arabic words in two sentences, each opening with idha, when. The passage began in 41:49 with a man who never tires of asking for good, and 41:50 gave the words he speaks once relief arrives. This verse gives his posture.",
            "bn": "ওয়া ইযা আনআমনা আলাল ইনসানি আ'রাদা ওয়া নাআ বিজানিবিহী, ওয়া ইযা মাসসাহুশ শাররু ফাযু দু'আইন আরীদ: আমি যখন মানুষকে নিয়ামত দিই, সে মুখ ফিরিয়ে নেয় আর পাশ কাটিয়ে দূরে সরে যায়; আর মন্দ যখন তাকে ছোঁয়, তখন সে লম্বা-চওড়া দু'আয় মেতে ওঠে। আরবিতে মোট ১৩টি শব্দ, দুটি বাক্য, আর দুটিই শুরু হয়েছে ইযা দিয়ে, মানে যখন। প্রসঙ্গের শুরু ৪১:৪৯ আয়াতে, যেখানে মানুষ কল্যাণ চাইতে চাইতে কখনো ক্লান্ত হয় না। ৪১:৫০ আয়াত শুনিয়েছে স্বস্তি ফিরে পাওয়ার পর তার মুখের কথা। এ আয়াত দেখায় তার ভঙ্গি।"
          },
          {
            "en": "What is the favour? Al-Muyassar and as-Sa'di answer alike: health, or provision, or the like. At-Tabari draws it out: We lift the harm that was on him, provide him wealth and room to live, and grant him a sound body and wellbeing. The evil that touches him is glossed just as plainly. As-Sa'di says sickness, or poverty, or the like; Ibn Kathir says hardship, al-shidda; al-Qurtubi says whatever he dislikes, al-makruh. These are the ordinary turns of a life, the ones every reader has lived through.",
            "bn": "নিয়ামত বলতে কী বোঝানো হয়েছে? মুয়াসসার আর সা'দী একই উত্তর দেন: সুস্থতা, রিযিক, বা এ ধরনের কিছু। তাবারী আরেকটু খুলে বলেন: তার উপর যে কষ্ট ছিল তা সরিয়ে দিই, তাকে সচ্ছলতা আর প্রশস্ততা দিই, শরীরের সুস্থতা আর নিরাপদ জীবন দান করি। যে মন্দ তাকে ছোঁয়, তার ব্যাখ্যাও তেমনি সাদামাটা। সা'দী বলেন রোগ, বা অভাব, বা এ জাতীয় কিছু। ইবন কাসীর বলেন কঠিন অবস্থা, আশ-শিদ্দাহ। কুরতুবী বলেন যা সে অপছন্দ করে, আল-মাকরূহ। এগুলো জীবনের চেনা ওঠানামা, প্রত্যেক পাঠক যার ভেতর দিয়ে গেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Names in One Report",
          "bn": "এক বর্ণনায় তিনটি নাম"
        },
        "p": [
          {
            "en": "Who is al-insan here? At-Tabari's paraphrase answers at once: when We bestow favour on the disbeliever. Al-Qurtubi opens the same way, saying the verse means the disbeliever, and then adds a report from Ibn 'Abbas that he gives without a chain: the verse means 'Utba ibn Rabi'a, Shayba ibn Rabi'a and Umayya ibn Khalaf, who turned away from Islam and kept themselves far from it. Ma'arif al-Qur'an likewise reads the verse as a statement of the nature of an infidel.",
            "bn": "এখানে আল-ইনসান, অর্থাৎ মানুষ, বলতে কে? তাবারীর ব্যাখ্যা সঙ্গে সঙ্গেই উত্তর দেয়: আমি যখন কাফিরকে নিয়ামত দিই। কুরতুবীও শুরু করেন একইভাবে, এখানে উদ্দেশ্য কাফির। তারপর তিনি ইবন আব্বাস (রাঃ)-এর বর্ণনা যোগ করেন, কোনো সনদ ছাড়াই: আয়াতে বোঝানো হয়েছে উতবা ইবন রাবীআ, শাইবা ইবন রাবীআ আর উমাইয়া ইবন খালাফকে, যারা ইসলাম থেকে মুখ ফিরিয়েছিল আর তা থেকে দূরে সরে ছিল। মাআরিফুল কুরআনও আয়াতটিকে পড়ে কাফিরের স্বভাবের বর্ণনা হিসেবে।"
          },
          {
            "en": "Al-Muyassar and as-Sa'di keep the verse's own word, man, and do nothing to narrow it. As-Sa'di closes with a sentence that widens it: no patience in hardship and no thanks in ease, except for whoever Allah guides and favours. On that reading the verse describes a pull found in people at large, and the way out of it is itself a favour from Allah. The commentaries read here do not argue the point against each other. The article keeps both readings and settles neither.",
            "bn": "মুয়াসসার আর সা'দী আয়াতের নিজের শব্দটাই রেখে দেন, মানুষ, আর তার পরিধি ছোট করেন না। সা'দী শেষ করেন এমন বাক্যে, যা পরিধিটা আরও বাড়িয়ে দেয়: বিপদে ধৈর্য নেই, সুখে শোকর নেই, তবে আল্লাহ যাকে হিদায়াত দেন আর অনুগ্রহ করেন, সে ছাড়া। এ পাঠে আয়াতটি মানুষের সাধারণ এক ঝোঁকের কথা বলে, আর সেখান থেকে বেরোনোর পথটাও আল্লাহরই দান। এখানে পড়া তাফসীরগুলো এ নিয়ে পরস্পরের সঙ্গে তর্কে যায় না। এ প্রবন্ধও দুটি পাঠই রাখছে, কোনোটির পক্ষে রায় দিচ্ছে না।"
          },
          {
            "en": "Something must be said plainly about the three names. They describe three men of that time, named in a report that al-Qurtubi relays without a chain. The verse describes what it describes. It licenses nothing against any tribe, any descendant of those men, or any living person or community, and gives no one leave to point at a neighbour as the man of this verse. Reading it as a portrait of someone else is the easiest way to avoid reading it at all.",
            "bn": "তিনটি নাম নিয়ে কথাটা সোজাসুজি বলা দরকার। এরা সে যুগের তিনজন মানুষ, যাদের নাম এসেছে এমন বর্ণনায়, যা কুরতুবী সনদ ছাড়া উল্লেখ করেছেন। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। কোনো গোত্র, ওই লোকদের কোনো বংশধর, কিংবা জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। প্রতিবেশীর দিকে আঙুল তুলে তাকে এ আয়াতের মানুষ বলার অধিকারও কারও নেই। আয়াতটিকে অন্যের ছবি বানিয়ে পড়া আসলে তা না পড়ার সবচেয়ে সহজ উপায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Face Turned Aside",
          "bn": "ফিরিয়ে নেওয়া মুখ"
        },
        "p": [
          {
            "en": "A'rada: he turned away. As-Suddi, in at-Tabari's chain, pictures it: he turned his face aside, sadda bi-wajhihi. At-Tabari names what was turned from: what We called him to, obedience to Him, and he shied away from it. Ibn Kathir gives the same movement a further layer: he turned from obedience and was too proud to submit to the commands of Allah, and he sets beside it 51:39, fa-tawalla bi-ruknihi, said of Pharaoh. In Ibn 'Abbas's report in al-Qurtubi, the three men turn away from Islam.",
            "bn": "আ'রাদা: সে মুখ ফিরিয়ে নিল। তাবারীর সনদে সুদ্দী ছবিটা এঁকে দেন: সে চেহারা ঘুরিয়ে নিল, সাদ্দা বিওয়াজহিহী। কী থেকে মুখ ফেরাল, তাবারী তা বলে দেন: আমি তাকে যেদিকে ডেকেছিলাম, তাঁর আনুগত্যের দিকে, সেখান থেকে সে সরে গেল। ইবন কাসীর এর সঙ্গে আরেকটি স্তর যোগ করেন: সে আনুগত্য থেকে মুখ ফিরিয়েছে, আর আল্লাহর হুকুম মেনে নিতে অহংকার করেছে। এর পাশে তিনি রাখেন ৫১:৩৯ আয়াত, ফাতাওয়াল্লা বিরুকনিহী, যা ফেরাউন সম্পর্কে বলা। কুরতুবীতে ইবন আব্বাস (রাঃ)-এর বর্ণনায় ওই তিনজন মুখ ফেরায় ইসলাম থেকে।"
          },
          {
            "en": "As-Sa'di puts two objects after the verb: he turns away from his Lord, and from thanking Him. On at-Tabari's and Ibn Kathir's wording the man turns from a command; on as-Sa'di's he turns from a Giver, and from the thanks the gift should have drawn out of him. Ma'arif al-Qur'an describes how it happens: the man becomes so absorbed in wealth, honour and peace, and so intoxicated by them, that he moves even further from the true Benefactor, while his pride and heedlessness grow.",
            "bn": "সা'দী ক্রিয়াটির পরে দুটি জিনিস বসান: সে মুখ ফেরায় তার রব থেকে, আর তাঁর শোকর থেকে। তাবারী ও ইবন কাসীরের ভাষায় মানুষটি মুখ ফেরায় হুকুম থেকে। সা'দীর ভাষায় সে মুখ ফেরায় দাতার কাছ থেকে, আর সেই শোকর থেকে, দান পেয়ে যা তার মুখে আসার কথা ছিল। কীভাবে এমন হয়, মাআরিফুল কুরআন তা বলে: সম্পদ, সম্মান আর শান্তিতে সে এমন ডুবে যায়, এমন মাতাল হয়ে পড়ে যে আসল অনুগ্রহদাতা থেকে আরও দূরে সরে যায়, আর তার অহংকার ও উদাসীনতা বাড়তেই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Holding the Side Aloof",
          "bn": "পাশ ফিরিয়ে দূরে"
        },
        "p": [
          {
            "en": "Wa na'a bi-janibihi: and he draws off with his side. As-Suddi glosses na'a as taba'ada, he moved away, and at-Tabari reads bi-janibihi as bi-nahiyatihi, with his side: he drew far from answering what We called him to. Al-Qurtubi gives two senses. First, he rose above submitting to the truth and was arrogant towards the prophets of Allah; then, introduced with it was said, simply that he drew far. Al-Muyassar keeps the first sense. As-Sa'di names its inner cause: he held his side aloof out of self-admiration and pride.",
            "bn": "ওয়া নাআ বিজানিবিহী: আর সে নিজের পাশ নিয়ে দূরে সরে যায়। সুদ্দী নাআ শব্দের অর্থ করেন তাবাআদা, দূরে সরে গেল। তাবারী বিজানিবিহী বোঝান বিনাহিয়াতিহী দিয়ে, অর্থাৎ নিজের পাশ নিয়ে: আমি যেদিকে ডেকেছিলাম, তাতে সাড়া দেওয়া থেকে সে দূরে সরে গেল। কুরতুবী দুটি অর্থ দেন। প্রথমটি হলো, সত্যের সামনে মাথা নোয়ানোর ঊর্ধ্বে সে নিজেকে তুলে ধরল, আর আল্লাহর নবীদের সঙ্গে অহংকার দেখাল। তারপর 'বলা হয়েছে' বলে আনেন সাদামাটা অর্থটি: সে দূরে সরে গেল। মুয়াসসার প্রথম অর্থটিই রাখেন। সা'দী এর ভেতরের কারণটা বলে দেন: আত্মমুগ্ধতা আর অহংকারে সে নিজের পাশ উঁচু করে দূরে সরিয়ে রাখে।"
          },
          {
            "en": "Al-Qurtubi then sets out the word's family. Na'aytuhu and na'aytu 'anhu both mean I drew away from him; an'aytuhu fa-nta'a, I put him far and he went far; tana'aw, they drew apart; and al-munta'a is the distant place. For that last word he quotes a line of an-Nabigha: For you are like the night that will overtake me, even if I imagined the distance from you to be wide (our translation). He cites it for the word alone, though the line carries its own picture: a distance that seemed wide and did not hold.",
            "bn": "এরপর কুরতুবী শব্দটির পরিবার সাজিয়ে দেখান। নাআইতুহু আর নাআইতু আনহু, দুটোরই অর্থ আমি তার কাছ থেকে দূরে সরে গেলাম। আনআইতুহু ফানতাআ: আমি তাকে দূরে সরালাম, সে দূরে চলে গেল। তানাআও: তারা পরস্পর থেকে দূরে সরে গেল। আর আল-মুনতাআ মানে দূরের জায়গা। শেষ শব্দটির জন্য তিনি নাবিগার একটি চরণ আনেন: তুমি তো সেই রাতের মতো, যে আমাকে ধরে ফেলবেই, যদিও ভেবেছিলাম তোমার থেকে সরে যাওয়ার জায়গা অনেক বিস্তৃত (আমাদের অনুবাদ)। চরণটি তিনি আনেন শুধু শব্দটির জন্য। তবু চরণটির নিজেরও একটা ছবি আছে: যে দূরত্ব বিশাল মনে হয়েছিল, তা শেষ পর্যন্ত টেকেনি।"
          },
          {
            "en": "Al-Qurtubi also records a variant reading. Yazid ibn al-Qa'qa' read naa'a bi-janibihi, with the alif placed before the hamza, where the mushaf text has the hamza first. Al-Qurtubi allows two explanations: it may come from naa'a in the sense of rising up, or it may be the same word with the hamza shifted, keeping the first meaning. He weighs them no further, and the article leaves them as he does.",
            "bn": "কুরতুবী একটি ভিন্ন কিরাআতও উল্লেখ করেন। ইয়াযীদ ইবনুল কা'কা' পড়েছেন না-আ বিজানিবিহী, হামযার আগে আলিফ রেখে, অথচ মুসহাফের লেখায় হামযা আগে। কুরতুবী দুটি ব্যাখ্যার সুযোগ রাখেন: হয়তো শব্দটি না-আ থেকে এসেছে, যার অর্থ উঠে দাঁড়ানো; আবার হতে পারে এটি একই শব্দ, শুধু হামযার জায়গা বদলেছে, অর্থ প্রথমটিই। তিনি এর বেশি বিচার করেন না, এ প্রবন্ধও বিষয়টি সেভাবেই রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer Measured in Breadth",
          "bn": "প্রস্থে মাপা দু'আ"
        },
        "p": [
          {
            "en": "Fa-dhu du'a'in 'arid: then he is a man of broad prayer. The word 'arid shares its root with a'rada, the turning away at the start of the verse, and the idiom at-Tabari cites uses that very verb. As-Suddi, in his chain, says 'arid means much. That, at-Tabari adds, is how people talk: they say a man lengthened his prayer when he prayed a great deal, and in the same way, a'rada du'a'ahu, he broadened it. The verb that turned the man's face from his Lord now measures how much he says to Him.",
            "bn": "ফাযু দু'আইন আরীদ: তখন সে চওড়া দু'আর মানুষ। আরীদ শব্দের ধাতু আর আয়াতের শুরুর আ'রাদা, মানে মুখ ফেরানো, একই ধাতু থেকে। তাবারী যে বাগধারা উদ্ধৃত করেন, তাতেও ঠিক ওই ক্রিয়াটিই আছে। তাবারীর সনদে সুদ্দী বলেন, আরীদ মানে অনেক। তাবারী যোগ করেন, মানুষ এভাবেই কথা বলে: কেউ বেশি বেশি দু'আ করলে বলে, অমুক দু'আ লম্বা করেছে। আর একইভাবে বলে, আ'রাদা দু'আআহু, সে দু'আ চওড়া করেছে। যে ক্রিয়া মানুষটির মুখ রব থেকে ফিরিয়ে দিয়েছিল, সেটাই এখন মাপছে রবের কাছে সে কত কথা বলে।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi give the general rule: the Arabs use length and breadth for abundance, so people say a man lengthened his speech and broadened his prayer, meaning he did a great deal of it. As-Sa'di agrees on the sense and adds a cause: very much indeed, because he has no patience. Ma'arif al-Qur'an reaches length by another path, since what is wider is also longer, and points to 3:133, where Paradise is described by its breadth.",
            "bn": "বাগাভী আর কুরতুবী সাধারণ নিয়মটা বলে দেন: আধিক্য বোঝাতে আরবরা দৈর্ঘ্য আর প্রস্থ দুটোই ব্যবহার করে। তাই বলা হয়, অমুক কথা লম্বা করেছে, দু'আ চওড়া করেছে, মানে অনেক বেশি করেছে। সা'দী অর্থে একমত, সঙ্গে কারণও জুড়ে দেন: খুবই বেশি, কারণ তার ধৈর্য নেই। মাআরিফুল কুরআন দৈর্ঘ্যে পৌঁছায় অন্য পথে, কারণ যা বেশি চওড়া তা লম্বাও বেশি। সেখানে ইঙ্গিত করা হয়েছে ৩:১৩৩ আয়াতের দিকে, যেখানে জান্নাতের বর্ণনা এসেছে তার প্রস্থ দিয়ে।"
          },
          {
            "en": "Two other readings give the prayer a particular colour. Ibn 'Abbas, in al-Qurtubi, glosses it as beseeching and crying for help, tadarru' wa istighatha. Ibn Kathir describes it more critically: he drags out his asking over one single thing. Broad speech, he explains, is long in its words and small in its meaning; its opposite is the concise, ma qalla wa dalla, little that says much. He points to 10:12 as a parallel. The commentators agree that the prayer is abundant, and differ on what the abundance is made of.",
            "bn": "আরও দুটি পাঠ দু'আটিকে আলাদা রং দেয়। কুরতুবীতে ইবন আব্বাস (রাঃ) এর অর্থ করেন কাকুতি-মিনতি আর সাহায্যের আর্তি, তাদাররু ওয়া ইসতিগাসা। ইবন কাসীরের বর্ণনা বেশি সমালোচনামূলক: সে একটিমাত্র জিনিস নিয়ে চাওয়াটা টেনে লম্বা করে। তিনি বুঝিয়ে বলেন, চওড়া কথা হলো যার শব্দ লম্বা আর অর্থ কম। এর উল্টো হলো সংক্ষিপ্ত কথা, মা কাল্লা ওয়া দাল্লা: অল্প শব্দ, পূর্ণ অর্থ। সমান্তরাল দৃষ্টান্ত হিসেবে তিনি ১০:১২ আয়াতের দিকে ইঙ্গিত করেন। তাফসীরকারেরা একমত যে দু'আটি প্রচুর, মতভেদ শুধু এই প্রাচুর্য কী দিয়ে গড়া, তা নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Is the Long Prayer Faulted?",
          "bn": "লম্বা দু'আই কি দোষের?"
        },
        "p": [
          {
            "en": "Here a reader can go wrong. If broad prayer belongs to a blamed portrait, is long prayer itself to blame? Ma'arif al-Qur'an raises exactly this and answers no. Lengthy supplications in themselves, it says, are praiseworthy and desirable, and it refers, without giving numbers, to narrations in al-Bukhari and Muslim on the manners of supplication, in which beseeching tearfully and repeatedly is desirable. What is denounced, it says, is the mean disposition: pride when blessed, and in distress a wailing complaint told to people, where the aim is to lament rather than to supplicate.",
            "bn": "এখানে পাঠক ভুল বুঝতে পারেন। চওড়া দু'আ যদি নিন্দিত ছবির অংশ হয়, তাহলে কি লম্বা দু'আ নিজেই দোষের? মাআরিফুল কুরআন ঠিক এ প্রশ্নটাই তোলে, আর উত্তর দেয়: না। তার ভাষায়, লম্বা দু'আ নিজে প্রশংসনীয় ও কাম্য। সেখানে দু'আর আদব নিয়ে বুখারী ও মুসলিমের বর্ণনার কথা বলা হয়েছে, কোনো নম্বর ছাড়া, যেখানে কেঁদে কেঁদে বারবার মিনতি করাকে কাম্য বলা হয়েছে। মাআরিফের মতে নিন্দা আসলে হীন স্বভাবের: নিয়ামত পেলে অহংকার, আর বিপদে পড়লে বিলাপ আর অভিযোগ, যা মানুষকে শুনিয়ে বেড়ানো হয়। তখন উদ্দেশ্য দু'আ নয়, নিজের দুর্ভাগ্য নিয়ে কান্না।"
          },
          {
            "en": "The other commentators place the weight differently. Ibn Kathir's gloss puts it in the prayer as this man prays it: many words circling one need, with little meaning in them. As-Sa'di puts it in the impatience behind it. Al-Muyassar says the much prayer is that Allah remove his harm, so relief is its whole content. These are two emphases, the shape of the prayer and the state of the heart, and the commentaries read here leave both standing. None of them says that a long prayer, as such, is blamed.",
            "bn": "অন্য তাফসীরকারেরা জোরটা দেন ভিন্ন জায়গায়। ইবন কাসীরের ব্যাখ্যায় সমস্যাটা দু'আর ভেতরেই, যেভাবে এই মানুষটি তা করে: একটিমাত্র প্রয়োজন ঘিরে অনেক শব্দ, অথচ অর্থ সামান্য। সা'দী সমস্যাটা দেখেন তার পেছনের অধৈর্যে। মুয়াসসার বলেন, এই প্রচুর দু'আর বিষয় হলো আল্লাহ যেন তার কষ্ট দূর করে দেন, অর্থাৎ পুরো দু'আটাই শুধু মুক্তি চাওয়া। জোর দুটি জায়গায়: দু'আর গড়নে, আর অন্তরের অবস্থায়। এখানে পড়া তাফসীরগুলো দুটিকেই রেখে দেয়। তাদের কেউই বলেন না যে লম্বা দু'আ নিজে নিন্দনীয়।"
          },
          {
            "en": "No commentary read here attaches a hadith to this verse. A sound narration, not attached to it, shows the Prophet ﷺ himself pressing his Lord in a hard hour. In Sahih al-Bukhari (2915), Ibn 'Abbas (RA) reports that on the day of Badr, in a tent, he said, \"O Allah! I ask you the fulfillment of Your Covenant and Promise. O Allah! If You wish (to destroy the believers) You will never be worshipped after today.\" Abu Bakr (RA) caught him by the hand and said, \"This is sufficient, O Allah's Apostle! You have asked Allah pressingly.\"",
            "bn": "এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। তবে একটি সহীহ বর্ণনা, যা এ আয়াতের সঙ্গে যুক্ত নয়, দেখায় কঠিন মুহূর্তে নবী ﷺ নিজে কীভাবে নাছোড় হয়ে রবের কাছে চেয়েছেন। সহীহ বুখারীতে (২৯১৫) ইবন আব্বাস (রাঃ) বর্ণনা করেন, বদরের দিন একটি তাঁবুতে তিনি বলছিলেন: হে আল্লাহ, আমি তোমার অঙ্গীকার আর প্রতিশ্রুতির দোহাই দিয়ে চাইছি। হে আল্লাহ, তুমি যদি চাও, তবে আজকের পর আর তোমার ইবাদত হবে না (আমাদের অনুবাদ)। আবু বকর (রাঃ) তাঁর হাত ধরে বললেন: যথেষ্ট হয়েছে, হে আল্লাহর রাসূল, আপনি রবের কাছে পীড়াপীড়ি করে চেয়েছেন (আমাদের অনুবাদ)।"
          },
          {
            "en": "He then went out reciting 54:45 and 54:46. The Arabic of Abu Bakr (RA) is alhahta 'ala rabbika, you have pressed your Lord insistently. The narration says nothing about this verse, and no commentary here links them. It does show that pressing hard in prayer during a hard hour is something the Prophet ﷺ himself did. Whatever this verse faults, it is not that.",
            "bn": "এরপর তিনি ৫৪:৪৫ ও ৫৪:৪৬ আয়াত পড়তে পড়তে বেরিয়ে আসেন। আবু বকর (রাঃ)-এর আরবি শব্দ ছিল আলহাহতা আলা রাব্বিকা, আপনি রবের কাছে নাছোড় হয়ে চেয়েছেন। বর্ণনাটি এ আয়াত নিয়ে কিছু বলে না, আর এখানে কোনো তাফসীরও দুটিকে মেলায়নি। তবে এটুকু পরিষ্কার: কঠিন সময়ে রবের কাছে নাছোড় হয়ে চাওয়া নবী ﷺ নিজে করেছেন। আয়াতটি যা-ই নিন্দা করুক, সেটা এই নাছোড় চাওয়া নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Known in Trouble, Lost in Ease",
          "bn": "বিপদে চেনা, সুখে ভোলা"
        },
        "p": [
          {
            "en": "Al-Muyassar sums the man up in a line: he knows his Lord in hardship, and does not know Him in ease. Al-Qurtubi ends his comment on the verse with nearly the same sentence, but gives it a subject: the disbeliever knows his Lord in affliction and not in ease. The two lines differ in that word alone, and it is the same difference met earlier over who al-insan is.",
            "bn": "মুয়াসসার এক লাইনে মানুষটির সারকথা বলে দেন: বিপদে সে রবকে চেনে, সুখের দিনে চেনে না। কুরতুবীও আয়াতের আলোচনা শেষ করেন প্রায় একই বাক্যে, তবে শুরুতে বসিয়ে দেন কর্তা: কাফির বিপদে তার রবকে চেনে, সুখে চেনে না। দুটি বাক্যের তফাত শুধু ওই শব্দে। আর এ তফাত সেই একই, যা আল-ইনসান কে, এ প্রশ্নে আগেই দেখা গেছে।"
          },
          {
            "en": "A careful reader will meet a question here. In 41:49, when evil touches this man he is hopeless and despairing, ya'usun qanut; here, when evil touches him he prays at length. And 17:83 opens with this verse's very words and closes on despair instead: kana ya'usa. How do despair and abundant prayer belong to the same person? None of the commentaries read for this verse sets the two side by side or answers that, and the article will not invent an answer. It stays a question to bring back to the text.",
            "bn": "মনোযোগী পাঠক এখানে একটা প্রশ্নে এসে থামবেন। ৪১:৪৯ আয়াতে মন্দ ছুঁলে এই মানুষ হতাশ, নিরাশ, ইয়াউসুন কানূত। আর এখানে মন্দ ছুঁলে সে লম্বা দু'আ করে। ১৭:৮৩ আয়াতও শুরু হয় হুবহু এ আয়াতের শব্দে, অথচ শেষ হয় হতাশায়: কানা ইয়াউসা। হতাশা আর প্রচুর দু'আ একই মানুষের মধ্যে কীভাবে থাকে? এ আয়াতের জন্য পড়া কোনো তাফসীর দুটিকে পাশাপাশি রেখে এর উত্তর দেয়নি, আর এ প্রবন্ধও নিজে থেকে উত্তর বানাবে না। প্রশ্নটা প্রশ্ন হয়েই থাকুক, পাঠক তা নিয়ে আবার আয়াতের কাছে ফিরবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks While It Is Well",
          "bn": "ভালো দিনের শোকর"
        },
        "p": [
          {
            "en": "What, then, does the verse ask of its reader? Not to weigh anyone else's prayer. Someone praying at length and in tears in a hospital corridor may be doing exactly what Ma'arif calls praiseworthy, and no one sees the disposition behind another's words. The verse turns inward instead, and leaves a question: does my own remembrance of Allah keep a season, and has ease quietly become the time when He goes unmentioned?",
            "bn": "তাহলে পাঠকের কাছে আয়াতটি কী চায়? অন্যের দু'আ মাপতে বসা নয়। হাসপাতালের বারান্দায় কেউ কেঁদে কেঁদে লম্বা দু'আ করছেন। তিনি হয়তো ঠিক তা-ই করছেন, যাকে মাআরিফ প্রশংসনীয় বলেছে। অন্যের কথার পেছনের স্বভাব কেউ দেখতে পায় না। আয়াতটি বরং ভেতরের দিকে ফেরে, আর একটা প্রশ্ন রেখে যায়: আল্লাহকে আমার স্মরণেরও কি একটা মৌসুম আছে? সুখের দিনগুলো কি চুপিসারে এমন সময় হয়ে গেছে, যখন তাঁর নাম মুখে আসে না?"
          },
          {
            "en": "As-Sa'di's line already holds both failures, no patience in hardship and no thanks in ease, and its exception points the way out: whoever Allah guides and favours. Thanks in ease is asked for, like everything else. Then it is practised: thank Him for the recovery, the income, the quiet week, in the detail you used when asking. Keep praying after the trouble lifts, so that the long prayer of the hard hour is not your only one.",
            "bn": "সা'দীর বাক্যে দুটি ব্যর্থতাই আছে, বিপদে ধৈর্য নেই আর সুখে শোকর নেই। আর তার ব্যতিক্রমটাই বেরোনোর পথ দেখায়: আল্লাহ যাকে হিদায়াত দেন আর অনুগ্রহ করেন। সুখের দিনের শোকরও আল্লাহর কাছে চেয়ে নিতে হয়, আর সবকিছুর মতোই। তারপর চর্চা: সুস্থ হয়ে ওঠা, আয়-রোজগার, নিরিবিলি একটা সপ্তাহ, এসবের জন্য তাঁর শোকর করুন ততটা খুঁটিনাটি দিয়ে, যতটা খুঁটিনাটি দিয়ে এগুলো চেয়েছিলেন। বিপদ কেটে গেলেও দু'আ চালিয়ে যান, যাতে কঠিন সময়ের লম্বা দু'আই আপনার একমাত্র দু'আ না হয়।"
          }
        ]
      }
    ]
  },
  "41:53": {
    "sections": [
      {
        "h": {
          "en": "Fussilat's Closing Promise",
          "bn": "ফুসসিলাতের শেষ প্রতিশ্রুতি"
        },
        "p": [
          {
            "en": "Surat Fussilat is almost over when this verse comes. Just before it, 41:52 tells the Prophet ﷺ to put a question to those who rejected the Qur'an: have you considered, if it is from Allah and you then disbelieve in it, who is more astray than one in extreme opposition? Ibn Kathir, in the abridged English, reads that opposition as disbelief, stubbornness and resistance to the truth, on a path that leads far from guidance. The question is left open, and 41:53 follows it with a promise.",
            "bn": "সূরা ফুসসিলাত তখন প্রায় শেষের দিকে। ঠিক আগের আয়াত ৪১:৫২-তে নবী ﷺ-কে বলা হয়েছে, যারা কুরআন প্রত্যাখ্যান করেছে তাদের সামনে একটি প্রশ্ন রাখতে: ভেবে দেখেছ কি, এটা যদি আল্লাহর কাছ থেকেই এসে থাকে আর তোমরা তা অস্বীকার করো, তবে যে বিরোধিতায় বহু দূরে চলে গেছে তার চেয়ে বেশি পথভ্রষ্ট আর কে? ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এই বিরোধিতাকে বলে কুফর, একগুঁয়েমি আর সত্যের বিরুদ্ধাচরণ, এমন পথ যা হিদায়াত থেকে অনেক দূরে নিয়ে যায়। প্রশ্নটার জবাব সেখানে দেওয়া হয়নি। পরের আয়াত, ৪১:৫৩, আসে একটি প্রতিশ্রুতি নিয়ে।"
          },
          {
            "en": "After it, 41:54 closes the surah: they are in doubt about meeting their Lord, and He encompasses all things. Earlier, 41:37 counted the night, the day, the sun and the moon among His signs and forbade bowing to the sun or the moon, and 41:47 referred knowledge of the Hour to Him alone. Before that, 41:33 praised the one who calls to Allah and acts righteously, and 41:34 told the believer to repel the bad with what is better. Here the word signs returns, as a promise about what is coming.",
            "bn": "এর পরে ৪১:৫৪ সূরাটি শেষ করে: তারা তাদের রবের সাথে সাক্ষাৎ নিয়ে সন্দেহে আছে, আর তিনি সব কিছু বেষ্টন করে আছেন। আগে ৪১:৩৭ রাত, দিন, সূর্য ও চাঁদকে তাঁর নিদর্শনের মধ্যে গুনেছে, আর সূর্য বা চাঁদকে সিজদা করতে নিষেধ করেছে। ৪১:৪৭ কিয়ামতের জ্ঞান একমাত্র তাঁর দিকেই ফিরিয়ে দিয়েছে। তারও আগে ৪১:৩৩ প্রশংসা করেছে সেই মানুষের, যে আল্লাহর দিকে ডাকে আর নেক আমল করে। ৪১:৩৪ মুমিনকে বলেছে মন্দকে উত্তম দিয়ে প্রতিহত করতে। এখানে 'নিদর্শন' শব্দটি আবার ফিরে আসে, এবার সামনে যা ঘটবে তার প্রতিশ্রুতি হয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Will Be Shown",
          "bn": "যাদের দেখানো হবে"
        },
        "p": [
          {
            "en": "Sanurihim ayatina: We will show them Our signs. Who are they? At-Tabari names them as these deniers who rejected the Reminder sent down to Muhammad, Allah's servant, and al-Muyassar also says these deniers. Ibn Kathir reads the showing as Allah making plain His proofs that the Qur'an is truth sent down from Him upon His Messenger ﷺ. As-Sa'di hears it as an answer to doubt: if you say otherwise, or doubt that it is sound and real, Allah will set up His signs for you and show them to you.",
            "bn": "সানুরীহিম আয়াতিনা: আমি তাদের আমার নিদর্শনগুলো দেখাব। 'তাদের' বলতে কারা? তাবারীর মতে, এরা সেই মিথ্যারোপকারীরা, যারা আল্লাহর বান্দা মুহাম্মাদ ﷺ-এর উপর নাযিল হওয়া যিকরকে অস্বীকার করেছিল। মুয়াসসারও বলে, এই মিথ্যারোপকারীরা। ইবন কাসীর দেখানোর অর্থ করেন এভাবে: আল্লাহ তাদের সামনে নিজের প্রমাণ স্পষ্ট করবেন যে কুরআন সত্য, তাঁর কাছ থেকেই তাঁর রাসূল ﷺ-এর উপর নাযিল হয়েছে। সা'দী একে পড়েন সন্দেহের জবাব হিসেবে: তোমরা যদি অন্য কথা বলো, কিংবা এর সত্যতা নিয়ে সন্দেহ করো, তবে আল্লাহ তোমাদের জন্য তাঁর নিদর্শন দাঁড় করাবেন, দেখিয়ে দেবেন।"
          },
          {
            "en": "Ayat, al-Qurtubi says, are marks of Allah's oneness and power. For al-afaq he quotes al-Jawhari's Sihah: the afaq are the regions, and the singular is ufuq. He then cites a line of verse that speaks of the horizons of the sky and its rising stars. The word can face the earth's sides or the sky's, and the commentators read it both ways. Those to be shown were the Makkan deniers of the verse's own setting; the verse describes them and licenses nothing against any living person or community.",
            "bn": "কুরতুবী বলেন, আয়াত মানে আল্লাহর একত্ব ও কুদরতের আলামত। আফাক শব্দের জন্য তিনি জাওহারীর সিহাহ থেকে উদ্ধৃত করেন: আফাক মানে চারপাশের অঞ্চল, একবচনে উফুক। তারপর একটি কবিতার চরণ আনেন, যেখানে আকাশের দিগন্ত আর উদীয়মান তারার কথা আছে। শব্দটি তাই পৃথিবীর দিকগুলোও বোঝাতে পারে, আকাশের দিকগুলোও, আর তাফসীরকারেরা দুইভাবেই পড়েছেন। যাদের দেখানোর কথা, তারা আয়াতের নিজস্ব প্রেক্ষাপটের মক্কার অস্বীকারকারীরা। আয়াতটি তাদের বর্ণনা দেয় মাত্র, আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুই করার অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Towns Opened, Then Makkah",
          "bn": "জনপদ বিজয়, তারপর মক্কা"
        },
        "p": [
          {
            "en": "At-Tabari states the disagreement outright: the people of interpretation differed over the signs promised here. Some held that the signs in the horizons were the Prophet's ﷺ campaigns in the regions around the land of the Makkan idolaters, and that wa fi anfusihim, and within themselves, meant the conquest of Makkah. In a chain at-Tabari gives, al-Minhal said the horizons meant Muhammad ﷺ prevailing over the people. As-Suddi said: what We open for you, Muhammad, of the horizons, and within themselves, among the people of Makkah: We will open Makkah for you.",
            "bn": "তাবারী মতভেদটা সরাসরি বলে দেন: এখানে যে নিদর্শনের প্রতিশ্রুতি, তা নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। কারও কারও মতে, দিগন্তের নিদর্শন হলো মক্কার মুশরিকদের এলাকার আশপাশে নবী ﷺ-এর অভিযানগুলো। আর ওয়া ফী আনফুসিহিম, তাদের নিজেদের মধ্যে, মানে মক্কা বিজয়। তাবারীর দেওয়া এক সনদে মিনহাল বলেছেন, দিগন্তের নিদর্শন মানে মানুষের উপর মুহাম্মাদ ﷺ-এর বিজয়। সুদ্দী বলেছেন: হে মুহাম্মাদ, দিগন্তের যেসব অঞ্চল আমি তোমার জন্য খুলে দেব। আর তাদের নিজেদের মধ্যে, অর্থাৎ মক্কাবাসীর মধ্যে: আমি তোমার জন্য মক্কা খুলে দেব।"
          },
          {
            "en": "Al-Baghawi carries this reading from Mujahid, al-Hasan and as-Suddi: in the horizons, the towns opened to Muhammad ﷺ and the Muslims; within themselves, the conquest of Makkah. Al-Qurtubi gives it from Mujahid as the opening of towns, then spells it out as the conquests Allah eased for the Messenger, the caliphs after him and the helpers of his religion. He notes that al-Minhal ibn 'Amr and as-Suddi said it, and that it was at-Tabari's choice. Ibn Kathir leads with it too: the horizons are the conquests and Islam's prevailing over the regions and the other religions.",
            "bn": "বাগাভী এই মত বর্ণনা করেন মুজাহিদ, হাসান ও সুদ্দী থেকে: দিগন্তে মানে মুহাম্মাদ ﷺ ও মুসলিমদের হাতে যেসব জনপদ বিজিত হবে, আর নিজেদের মধ্যে মানে মক্কা বিজয়। কুরতুবী মুজাহিদ থেকে আনেন জনপদ বিজয়ের কথা, তারপর তা খুলে বলেন: আল্লাহ রাসূলের জন্য, তাঁর পরের খলীফাদের জন্য আর তাঁর দ্বীনের সাহায্যকারীদের জন্য যে বিজয় সহজ করেছেন। তিনি জানান, মিনহাল ইবন আমর ও সুদ্দীও এ কথা বলেছেন, আর তাবারী এটাই গ্রহণ করেছেন। ইবন কাসীরও প্রথমে এ অর্থই আনেন: দিগন্ত মানে বিজয়গুলো, আর বিভিন্ন অঞ্চলে ও অন্য সব ধর্মের উপর ইসলামের প্রাধান্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Ruined Homes, and Badr",
          "bn": "বিরান বসতি আর বদর"
        },
        "p": [
          {
            "en": "Another line of reading looks to the past. Al-Baghawi reports from Ibn 'Abbas (RA) that the horizons are the dwellings of the nations that passed away, and that within themselves means through trial and illness. Al-Qurtubi opens his own entry with the same pair, with no name attached: in the horizons, the ruined homes of earlier nations; within themselves, afflictions and sickness.",
            "bn": "আরেকটি ব্যাখ্যা তাকায় অতীতের দিকে। বাগাভী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, দিগন্তের নিদর্শন মানে বিলুপ্ত জাতিগুলোর বসতি, আর নিজেদের মধ্যে মানে বিপদ-আপদ ও রোগব্যাধির মাধ্যমে। কুরতুবীও নিজের আলোচনা শুরু করেন এই জোড়া দিয়েই, কারও নাম ছাড়া: দিগন্তে, আগের জাতিদের বিরান ঘরবাড়ি; নিজেদের মধ্যে, বালা-মুসিবত আর অসুখ।"
          },
          {
            "en": "Qatada keeps the past for the horizons and puts a battle inside. In al-Baghawi he says: in the horizons, Allah's dealings with the nations; within themselves, the day of Badr. Al-Qurtubi gives the same from Qatada and ad-Dahhak. Badr also appears in Ibn Kathir, who quotes Mujahid, al-Hasan and as-Suddi on the signs within themselves: the battle of Badr, the conquest of Makkah and like events that befell them, in which Allah gave victory to Muhammad ﷺ and his Companions and forsook falsehood and its party.",
            "bn": "কাতাদা দিগন্তকে রেখে দেন অতীতের জন্য, আর ভেতরে আনেন একটি যুদ্ধ। বাগাভীর বর্ণনায় তিনি বলেন: দিগন্তে, বিভিন্ন জাতির মধ্যে আল্লাহর ঘটানো ঘটনাবলি; নিজেদের মধ্যে, বদরের দিন। কুরতুবী একই কথা আনেন কাতাদা ও দাহহাক থেকে। বদরের কথা ইবন কাসীরেও আছে। নিজেদের মধ্যকার নিদর্শন সম্পর্কে তিনি মুজাহিদ, হাসান ও সুদ্দীর বক্তব্য উদ্ধৃত করেন: বদর যুদ্ধ, মক্কা বিজয় এবং তাদের উপর নেমে আসা এ ধরনের আরও ঘটনা, যেখানে আল্লাহ মুহাম্মাদ ﷺ ও তাঁর সাহাবীদের বিজয় দিয়েছেন আর বাতিল ও তার দলকে অপদস্থ করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Sky, Earth and the Body",
          "bn": "আকাশ, মাটি আর দেহ"
        },
        "p": [
          {
            "en": "A third line reads the horizons as the sky and the earth. At-Tabari reports that others took them as the stars and moon of the night and the sun of the day, the horizons of the heavens; within themselves, they said, meant the passage of the body's waste. In at-Tabari's report from Ibn Zayd: the horizons of the heavens, their stars, sun and moon that run, and signs within themselves as well. Al-Qurtubi and al-Baghawi give this reading from 'Ata' and Ibn Zayd.",
            "bn": "তৃতীয় একটি ব্যাখ্যায় দিগন্ত মানে আকাশ আর পৃথিবী। তাবারী জানান, অন্যরা এর অর্থ করেছেন রাতের তারা ও চাঁদ আর দিনের সূর্য, অর্থাৎ আকাশের দিগন্ত। আর নিজেদের মধ্যে বলতে তাঁরা বুঝিয়েছেন দেহ থেকে মলমূত্র বের হওয়ার পথ। ইবন যায়দ থেকে তাবারীর বর্ণনা: আকাশের দিগন্ত, তার তারা, সূর্য আর চাঁদ, যারা চলতে থাকে; আর নিজেদের মধ্যেও নিদর্শন আছে। কুরতুবী ও বাগাভী এই মত আনেন আতা ও ইবন যায়দ থেকে।"
          },
          {
            "en": "Al-Qurtubi's list runs from sun, moon and stars through winds, rain, thunder and lightning to plants, mountains and seas. Within themselves he finds subtle making and wondrous wisdom, down to the body's exits: a man eats and drinks through one opening, and what remains leaves by two. He adds the eyes, which he calls a drop of water through which a person sees between sky and earth, and the ears that tell voices apart.",
            "bn": "কুরতুবীর তালিকা সূর্য, চাঁদ, তারা থেকে শুরু করে বাতাস, বৃষ্টি, বজ্র আর বিদ্যুৎ পেরিয়ে উদ্ভিদ, পাহাড় আর সমুদ্র পর্যন্ত গেছে। মানুষের নিজের মধ্যে তিনি দেখেন সূক্ষ্ম কারিগরি আর অভিনব হিকমত, এমনকি দেহের নির্গমনপথেও। মানুষ খায় আর পান করে একই পথে, অথচ বাকিটা বের হয় দুই পথে। তিনি চোখের কথা বলেন, যাকে তিনি বলেন এক ফোঁটা পানি, যা দিয়ে মানুষ আকাশ থেকে মাটি পর্যন্ত দেখে। আর কানের কথা, যা নানা আওয়াজ আলাদা করে চেনে।"
          },
          {
            "en": "Ibn Kathir offers the body as a possibility, saying it may be meant: what a human is made of and the wondrous forms within him, which he says anatomy lays out as evidence of the Maker's wisdom, together with his differing characters and the decrees he cannot get past. He closes with lines that Ibn Abi ad-Dunya recited from his teacher Abu Ja'far al-Qurashi, which open: if you look for a lesson, look at yourself, for in you there is a lesson.",
            "bn": "ইবন কাসীর দেহের অর্থটি আনেন সম্ভাবনা হিসেবে, 'হতে পারে' বলে: মানুষ যা দিয়ে গড়া আর তার ভেতরের বিস্ময়কর গঠন, যা তাঁর ভাষায় শারীরবিদ্যা বিস্তারিত দেখায় এবং যা স্রষ্টার হিকমতের প্রমাণ। সঙ্গে মানুষের নানা রকম স্বভাব, আর সেই তাকদীর যা সে নিজের শক্তি বা কৌশলে পার হতে পারে না। শেষে তিনি সেই কবিতা আনেন, যা ইবন আবিদ দুনইয়া তাঁর উস্তাদ আবু জাফর কুরাশী থেকে আবৃত্তি করেছেন। শুরুটা এমন: শিক্ষা খুঁজলে নিজের দিকে তাকাও, তোমার মধ্যেই শিক্ষা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Verdict, Several Lists",
          "bn": "এক রায়, কয়েকটি তালিকা"
        },
        "p": [
          {
            "en": "At-Tabari did not leave the question open. He judged the first reading, as-Suddi's, the more correct, and gave his reason: Allah promised His Prophet ﷺ to show the deniers signs, and it makes no sense to threaten people with showing them what they already see. The promise must be of something new to them, the Prophet ﷺ prevailing over the edges of their land and then over the land itself. The stars, the sun and the moon they had seen often, before and after.",
            "bn": "তাবারী প্রশ্নটা খোলা রাখেননি। তিনি প্রথম মত, অর্থাৎ সুদ্দীর মতকেই বেশি সঠিক বলেছেন, কারণও দেখিয়েছেন। আল্লাহ তাঁর নবী ﷺ-কে কথা দিয়েছিলেন যে অস্বীকারকারীদের নিদর্শন দেখাবেন। যা তারা আগে থেকেই দেখে, তা দেখানোর হুমকি দেওয়ার কোনো মানে হয় না। তাই প্রতিশ্রুতিটা এমন কিছুর, যা তারা আগে দেখেনি: প্রথমে তাদের এলাকার প্রান্তে, তারপর তাদের নিজেদের শহরে নবী ﷺ-এর বিজয়। নক্ষত্র, সূর্য আর চাঁদ তো তারা আগেও বহুবার দেখেছে, পরেও দেখেছে।"
          },
          {
            "en": "Others gather instead of choosing. Al-Muyassar lists the conquests first, then signs across the heavens and the earth and the great events Allah brings about in them, then the wonders within the self. As-Sa'di has the heavens, the earth and the body, and adds punishments falling on those who denied and victory for the believers. This article reports at-Tabari's preference as his and adopts no reading itself.",
            "bn": "অন্যরা কোনো একটিকে না বেছে সবগুলো একসাথে রাখেন। মুয়াসসার প্রথমে রাখে বিজয়গুলোর কথা, তারপর আকাশ ও পৃথিবীজুড়ে নিদর্শন আর সেখানে আল্লাহর ঘটানো বড় বড় ঘটনা, তারপর মানুষের নিজের ভেতরের বিস্ময়। সা'দী আনেন আকাশ, পৃথিবী আর দেহ, সঙ্গে যোগ করেন অস্বীকারকারীদের উপর নেমে আসা শাস্তি আর মুমিনদের বিজয়। এই লেখা তাবারীর পছন্দকে তাঁর নিজের মত হিসেবেই জানায়, নিজে কোনো মত গ্রহণ করে না।"
          },
          {
            "en": "Ma'arif al-Qur'an translates al-afaq as the universe, since the horizons take in all its sides, and dwells on the self: the organs, the joints that serve seventy or eighty years without wearing out, the lines on the skin of the hands. From the future tense it argues that Allah will keep showing signs until the Day of Judgment, and says the verse therefore covers all the new discoveries of science. That is Ma'arif's own application. The older commentators fetched here do not make it, though Ibn Kathir points to anatomy as showing the Maker's wisdom.",
            "bn": "মাআরিফুল কুরআন আফাকের অনুবাদ করে বিশ্বজগৎ, কারণ দিগন্ত তার সব দিককে ঘিরে রাখে। তারপর মানুষের নিজের দিকে মন দেয়: অঙ্গপ্রত্যঙ্গ, সত্তর-আশি বছর ব্যবহারেও ক্ষয়ে না যাওয়া গাঁটগুলো, হাতের চামড়ার রেখা। ভবিষ্যৎকালের ক্রিয়া থেকে সে যুক্তি দেয় যে কিয়ামত পর্যন্ত আল্লাহ নিদর্শন দেখাতেই থাকবেন, আর বলে, এ কারণে আয়াতটি বিজ্ঞানের সব নতুন আবিষ্কারকে শামিল করে। এটা মাআরিফের নিজস্ব প্রয়োগ। এখানে পড়া পুরোনো তাফসীরগুলো এমন দাবি করে না, যদিও ইবন কাসীর শারীরবিদ্যাকে স্রষ্টার হিকমতের প্রমাণ হিসেবে উল্লেখ করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What Will Become Clear",
          "bn": "কী স্পষ্ট হবে"
        },
        "p": [
          {
            "en": "Hatta yatabayyana lahum annahu al-haqq: until it becomes clear to them that it is the truth. What is it? Al-Qurtubi counts four answers: the Qur'an; Islam, which the Messenger brought them and called them to; that what Allah shows them and does is the truth; and that Muhammad ﷺ is the true Messenger. Al-Baghawi puts the religion of Islam first, then gives, under it was said, the Qur'an, shown to be from Allah, and Muhammad ﷺ, shown to be supported by Allah.",
            "bn": "হাত্তা ইয়াতাবাইয়ানা লাহুম আন্নাহুল হাক্ক: যতক্ষণ না তাদের কাছে স্পষ্ট হয় যে এটাই সত্য। 'এটা' কী? কুরতুবী চারটি উত্তর গুনেছেন: কুরআন; ইসলাম, যা রাসূল তাদের কাছে নিয়ে এসেছেন এবং যার দিকে ডেকেছেন; আল্লাহ তাদের যা দেখান ও করেন, তা-ই সত্য; আর মুহাম্মাদ ﷺ সত্য রাসূল। বাগাভী প্রথমে আনেন দ্বীন ইসলামের কথা। তারপর 'বলা হয়' দিয়ে আনেন কুরআন, যা আল্লাহর কাছ থেকে বলে স্পষ্ট হবে, আর মুহাম্মাদ ﷺ, যিনি আল্লাহর পক্ষ থেকে সাহায্যপ্রাপ্ত বলে স্পষ্ট হবে।"
          },
          {
            "en": "Ibn Kathir and al-Muyassar take it as the Qur'an, and al-Muyassar adds that the clarity will admit no doubt. At-Tabari, true to his reading, makes it the promise within the revelation: they would know that Allah would make the religion He sent Muhammad ﷺ with prevail over all religions, however much the idolaters disliked it. As-Sa'di says Allah has done this, showing His servants signs that made the truth clear, but it is He who grants belief to whom He wills and leaves unaided whom He wills.",
            "bn": "ইবন কাসীর ও মুয়াসসার একে কুরআন ধরেন, আর মুয়াসসার যোগ করে, এই স্পষ্টতায় সন্দেহের কোনো জায়গা থাকবে না। তাবারী নিজের ব্যাখ্যার সাথে মিল রেখে একে ধরেন ওহির ভেতরের প্রতিশ্রুতি হিসেবে: তারা জানবে, যে দ্বীন দিয়ে আল্লাহ মুহাম্মাদ ﷺ-কে পাঠিয়েছেন, মুশরিকরা যতই অপছন্দ করুক, তাকে তিনি সব ধর্মের উপর বিজয়ী করবেন। সা'দী বলেন, আল্লাহ তা করেছেন। তিনি বান্দাদের এমন নিদর্শন দেখিয়েছেন যাতে সত্য স্পষ্ট হয়েছে। কিন্তু ঈমানের তাওফীক তিনিই দেন যাকে চান, আর যাকে চান সাহায্য থেকে বঞ্চিত রাখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Enough as a Witness",
          "bn": "যথেষ্ট সেই সাক্ষী"
        },
        "p": [
          {
            "en": "The verse closes on a question: a-wa-lam yakfi bi-rabbika annahu 'ala kulli shay'in shahid, is it not enough concerning your Lord that He is witness over all things? At-Tabari takes it as said to the Prophet ﷺ: is it not enough, Muhammad, that your Lord witnesses everything His creation does, that knowledge of none of it escapes Him, and that He repays them for their deeds, the doer of good with good and the wrongdoer with his due?",
            "bn": "আয়াত শেষ হয় একটি প্রশ্নে: আওয়া লাম ইয়াকফি বিরাব্বিকা আন্নাহু আলা কুল্লি শাইয়িন শাহীদ, তোমার রবের ব্যাপারে এটুকু কি যথেষ্ট নয় যে তিনি সব কিছুর সাক্ষী? তাবারী একে নবী ﷺ-এর প্রতি সম্বোধন ধরেন: হে মুহাম্মাদ, এটা কি যথেষ্ট নয় যে তোমার রব তাঁর সৃষ্টির প্রতিটি কাজের সাক্ষী, কোনো কিছুর জ্ঞান তাঁর কাছ থেকে হারিয়ে যায় না, আর তিনি তাদের আমলের প্রতিদান দেবেন, সৎকর্মশীলকে সৎকর্মের আর মন্দকারীকে তার প্রাপ্য?"
          },
          {
            "en": "Others hear in it Allah's testimony for His Messenger. Ibn Kathir: Allah suffices as witness over the words and deeds of His servants, and He bears witness that Muhammad ﷺ is truthful in what he conveys from Him, as in 4:166, but Allah bears witness to what He has sent down to you. Al-Muyassar and as-Sa'di: is Allah's testimony not proof enough that the Qur'an is true and its bearer truthful? As-Sa'di adds that Allah backed that spoken testimony by aiding him. Muqatil, in al-Baghawi, says enough as a witness that the Qur'an is from Allah.",
            "bn": "অন্যরা এতে শোনেন রাসূলের পক্ষে আল্লাহর সাক্ষ্য। ইবন কাসীর বলেন, বান্দাদের কথা ও কাজের সাক্ষী হিসেবে আল্লাহই যথেষ্ট, আর তিনি সাক্ষ্য দেন যে মুহাম্মাদ ﷺ তাঁর পক্ষ থেকে যা জানান তাতে তিনি সত্যবাদী। সঙ্গে আনেন ৪:১৬৬: কিন্তু আল্লাহ সাক্ষ্য দেন, তোমার প্রতি যা নাযিল করেছেন তার পক্ষে। মুয়াসসার ও সা'দীর কথা: কুরআন যে সত্য আর যিনি তা এনেছেন তিনি যে সত্যবাদী, তার প্রমাণ হিসেবে আল্লাহর সাক্ষ্যই কি যথেষ্ট নয়? সা'দী যোগ করেন, এই মৌখিক সাক্ষ্যকে আল্লাহ পোক্ত করেছেন রাসূলকে সাহায্য করে। বাগাভীতে মুকাতিলও বলেন, কুরআন যে আল্লাহর কাছ থেকে, তার সাক্ষী হিসেবে তোমার রবই যথেষ্ট।"
          },
          {
            "en": "On shahid itself the glosses stay close to the word. Az-Zajjaj, in al-Baghawi, explains the sufficiency as Allah having made the proofs clear enough, and the shahid as the witness from whom nothing is absent. Al-Qurtubi says shahid means the Knower, or comes from shahada in the sense of being present, and adds readings in which the sufficiency concerns His punishing the disbelievers or His witnessing their deeds.",
            "bn": "শাহীদ শব্দের ব্যাখ্যায় তাফসীরগুলো শব্দের কাছাকাছিই থাকে। বাগাভীর উদ্ধৃতিতে যাজ্জাজ বলেন, এখানে যথেষ্টতার মানে, আল্লাহ প্রমাণগুলো যথেষ্ট পরিমাণে স্পষ্ট করে দিয়েছেন। আর শাহীদ হলেন সেই সাক্ষী, যাঁর কাছ থেকে কিছুই অনুপস্থিত থাকে না। কুরতুবী বলেন, শাহীদ মানে যিনি জানেন, অথবা শব্দটি এসেছে শাহাদা থেকে, যার অর্থ উপস্থিত থাকা। তিনি আরও কিছু ব্যাখ্যা আনেন, যেখানে যথেষ্টতা কাফিরদের শাস্তি দেওয়ার ব্যাপারে, কিংবা তাদের আমলের সাক্ষী হওয়ার ব্যাপারে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Last Word of Fussilat",
          "bn": "ফুসসিলাতের শেষ কথা"
        },
        "p": [
          {
            "en": "Then 41:54 ends the surah: they are in doubt about meeting their Lord, and He encompasses all things. Ibn Kathir, in the abridged English, explains the doubt as doubt that the Hour will come, so that they neither think of it nor work for it, and the encompassing as all creation being under Allah's control, dominion and knowledge, so that whatever He wills happens. Witness over all things in 41:53, encompassing all things in 41:54: these are the surah's last words about its Lord.",
            "bn": "তারপর ৪১:৫৪ সূরাটি শেষ করে: তারা তাদের রবের সাথে সাক্ষাৎ নিয়ে সন্দেহে আছে, আর তিনি সব কিছু বেষ্টন করে আছেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, সন্দেহটা কিয়ামত আসবে কি না তা নিয়ে, তাই তারা এ নিয়ে ভাবে না, এর জন্য চেষ্টাও করে না। আর বেষ্টনের অর্থ, গোটা সৃষ্টি আল্লাহর নিয়ন্ত্রণ, রাজত্ব ও জ্ঞানের অধীন, তিনি যা চান তা-ই ঘটে। ৪১:৫৩-এ সব কিছুর সাক্ষী, ৪১:৫৪-এ সব কিছুকে বেষ্টনকারী: রব সম্পর্কে এ সূরার শেষ কথা এ দুটিই।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, so none is quoted here. Al-Muyassar ends its entry by saying that nothing is greater as testimony than Allah's. The verse ends on its question, and it leaves the reader two tasks: to look at what is shown, and to rest on Him who witnesses it all.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই এর সাথে কোনো হাদীস যুক্ত করেনি, তাই এখানে কোনো হাদীস উদ্ধৃত হলো না। মুয়াসসার তার আলোচনা শেষ করে এই কথায়: আল্লাহর সাক্ষ্যের চেয়ে বড় সাক্ষ্য আর কিছু নেই। আয়াত শেষ হয় তার প্রশ্নটি দিয়েই। পাঠকের জন্য তাই দুটি কাজ থাকে: যা দেখানো হয় তা মন দিয়ে দেখা, আর যিনি সব কিছুর সাক্ষী তাঁর উপর ভরসা রাখা।"
          }
        ]
      }
    ]
  }
});
