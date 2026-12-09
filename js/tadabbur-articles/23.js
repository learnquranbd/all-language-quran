/**
 * Tadabbur long-form articles — surah 23.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "23:1-3": {
    "sections": [
      {
        "h": {
          "en": "A Verdict Before the List",
          "bn": "আগেই ঘোষিত রায়"
        },
        "p": [
          {
            "en": "Qad aflaha al-mu'minun: the believers have succeeded. The first word does real work. Al-Baghawi calls qad a particle of emphasis, then adds what he attributes to the careful scholars: qad brings the past near to the present, showing that success has already come to the believers and that they stand in it now. That, he says, is more forceful than the bare verb. The verdict is announced before a single quality has been named.",
            "bn": "কাদ আফলাহাল মু'মিনূন: মু'মিনরা সফল হয়ে গেছে। প্রথম শব্দটিই এখানে অনেক কাজ করে। বাগাভী বলেন, 'কাদ' জোর দেওয়ার শব্দ। তারপর তিনি গবেষক আলেমদের কথা আনেন: 'কাদ' অতীতকে বর্তমানের কাছে টেনে আনে। অর্থাৎ সফলতা মু'মিনদের হাতে এসে গেছে, আর এখনো তারা সেই অবস্থাতেই আছে। তাঁর মতে শুধু ক্রিয়াটি বলার চেয়ে এভাবে বলা অনেক বেশি জোরালো। একটি গুণের নাম নেওয়ার আগেই রায় ঘোষণা হয়ে গেল।"
          },
          {
            "en": "What the verb means, the commentators give in overlapping words. Al-Baghawi glosses falah as deliverance and lasting, and reports Ibn 'Abbas (RA): those who affirmed tawhid have found happiness and remain in Paradise. At-Tabari reads it as having reached eternity in their Lord's gardens and won what they sought from Him. Ibn Kathir has: they have won, found happiness and gained falah. As-Sa'di adds that they have prospered and reached everything that is hoped for, and the Muyassar says that those who affirm Allah and His Messenger and act on His law have won.",
            "bn": "ক্রিয়াটির অর্থ তাফসীরকারেরা দিয়েছেন কাছাকাছি নানা শব্দে। বাগাভীর ব্যাখ্যায় ফালাহ মানে মুক্তি আর স্থায়িত্ব। তিনি ইবন আব্বাস (রাঃ)-এর কথা আনেন: তাওহীদে বিশ্বাসীরা সৌভাগ্য পেয়েছে, আর জান্নাতে তারা চিরকাল থাকবে। তাবারীর কাছে এর অর্থ, তারা রবের জান্নাতে চিরস্থায়ী জীবন পেয়ে গেছে, আর তাঁর কাছে যা চেয়েছিল তা লাভ করেছে। ইবন কাসীর বলেন: তারা জয়ী হয়েছে, সৌভাগ্যবান হয়েছে, ফালাহ অর্জন করেছে। সা'দী যোগ করেন, তারা কামিয়াব হয়েছে এবং কাঙ্ক্ষিত সবকিছু পেয়েছে। মুয়াসসারের কথা: আল্লাহ ও তাঁর রাসূলকে যারা সত্য বলে মানে আর তাঁর বিধান মেনে চলে, তারা জয়ী হয়েছে।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing the Qamus, defines falah as attaining every wish together with protection from every misfortune. It draws a consequence: falah in that complete sense is granted to no king and no prophet in this world, where loss always threatens, so its fullness lies in Paradise, while a measure of it reaches the believer here. Al-Qurtubi records a variant reading from Talha ibn Musarrif with the verb in the passive, which he explains as: they were made to remain in reward and good.",
            "bn": "মাআরিফুল কুরআন কামূস অভিধানের বরাতে ফালাহর সংজ্ঞা দেয়: সব আকাঙ্ক্ষা পূরণ হওয়া, সঙ্গে সব বিপদ থেকে রক্ষা পাওয়া। এ থেকে সেখানে একটা সিদ্ধান্তও টানা হয়েছে। এই পূর্ণ অর্থে ফালাহ দুনিয়াতে কোনো বাদশাহও পান না, কোনো নবীও না, কারণ এখানে হারানোর ভয় সবসময় থাকে। তাই এর পূর্ণতা জান্নাতে, যদিও এর কিছু অংশ মু'মিন এখানেও পায়। কুরতুবী তালহা ইবন মুসাররিফের একটি ভিন্ন কিরাআত উল্লেখ করেন, যেখানে ক্রিয়াটি কর্মবাচ্যে। তাঁর ব্যাখ্যায় তখন অর্থ দাঁড়ায়: তাদেরকে সওয়াব আর কল্যাণের মধ্যে স্থায়ী রাখা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ten Verses, Two Verdicts",
          "bn": "দশ আয়াত, দুই মূল্যায়ন"
        },
        "p": [
          {
            "en": "Ibn Kathir, al-Baghawi and al-Qurtubi open the surah with a report from 'Umar ibn al-Khattab (RA). In at-Tirmidhi's wording (3173), when revelation came to the Prophet ﷺ a sound like the drone of bees was heard before his face. One day, when it had passed, he faced the qiblah, raised his hands and prayed: O Allah, increase us and do not diminish us, favour us and do not withhold from us, make us pleased and be pleased with us. Then he said that ten verses had been revealed to him, whoever abides by them enters Paradise, and he recited from 23:1 to the tenth.",
            "bn": "ইবন কাসীর, বাগাভী ও কুরতুবী সূরার শুরুতে উমর ইবনুল খাত্তাব (রাঃ)-এর একটি বর্ণনা আনেন। তিরমিযীর শব্দে (৩১৭৩): নবী ﷺ-এর কাছে ওহী এলে তাঁর মুখের কাছে মৌমাছির গুঞ্জনের মতো আওয়াজ শোনা যেত। একদিন ওহী নাযিল হলো। অবস্থা কেটে গেলে তিনি কিবলামুখী হয়ে দুই হাত তুলে দোয়া করলেন: হে আল্লাহ, আমাদের বাড়িয়ে দিন, কমিয়ে দেবেন না। আমাদের সম্মান দিন, বঞ্চিত করবেন না। আমাদের সন্তুষ্ট করুন, আর আমাদের প্রতি সন্তুষ্ট হোন। তারপর বললেন, আমার উপর দশটি আয়াত নাযিল হয়েছে, যে এগুলো মেনে চলবে সে জান্নাতে যাবে। এরপর তিনি ২৩:১ থেকে দশম আয়াত পর্যন্ত পড়লেন।"
          },
          {
            "en": "The grading is where the commentators part. Ibn Kathir reports that at-Tirmidhi called it munkar, knowing no one who narrated it except Yunus ibn Sulaym, a man he did not know. Al-Qurtubi, quoting the same report from at-Tirmidhi, notes that Ibn al-'Arabi declared it sound. In the Jami' as checked for this article, at-Tirmidhi's note weighs two chains and calls the form that drops Yunus ibn Yazid mursal. The difference stays open here.",
            "bn": "মান নিয়ে তাফসীরকারদের পথ এখানে আলাদা হয়ে যায়। ইবন কাসীর জানান, তিরমিযী একে মুনকার বলেছেন। কারণ ইউনুস ইবন সুলাইম ছাড়া আর কেউ এটি বর্ণনা করেছেন বলে তিনি জানতেন না, আর ইউনুসকে তিনি চিনতেন না। কুরতুবী তিরমিযী থেকেই বর্ণনাটি এনে বলেন, ইবনুল আরাবী একে সহীহ বলেছেন। এই প্রবন্ধের জন্য জামি' তিরমিযীর যে সংস্করণ দেখা হয়েছে, সেখানে তিরমিযীর মন্তব্য দুই সনদের তুলনা করে। যে সনদে ইউনুস ইবন ইয়াযীদের নাম নেই, সেটিকে তিনি মুরসাল বলেন। মতভেদটা এখানে খোলাই থাকছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear, Stillness, or the Heart",
          "bn": "ভয়, স্থিরতা, না অন্তর"
        },
        "p": [
          {
            "en": "Alladhina hum fi salatihim khashi'un: those who in their prayer are khashi'un. At-Tabari states that the people of interpretation differed over which khushu' is meant. Some said stillness of the limbs: Mujahid glossed it as stillness in the prayer, az-Zuhri as a person's stillness in his prayer, and 'Ali (RA), asked about the verse, said: do not turn around in your prayer. Others said fear: al-Hasan said fearful, and Ibn 'Abbas (RA), through 'Ali ibn Abi Talhah, said fearful and still.",
            "bn": "আল্লাযীনা হুম ফী সালাতিহিম খাশিঊন: যারা নিজেদের নামাযে খাশি'। তাবারী স্পষ্ট বলেন, এখানে কোন খুশূ উদ্দেশ্য, তা নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। একদলের মতে এর অর্থ অঙ্গপ্রত্যঙ্গের স্থিরতা। মুজাহিদ বলেছেন, নামাযে স্থির থাকা। যুহরী বলেছেন, মানুষের নিজের নামাযে স্থির থাকা। আলী (রাঃ)-কে আয়াতটি সম্পর্কে জিজ্ঞেস করা হলে তিনি বলেন: নামাযে এদিক-ওদিক তাকিয়ো না। আরেক দলের মতে এর অর্থ ভয়। হাসান বলেছেন, ভীত। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেছেন, ভীত ও স্থির।"
          },
          {
            "en": "A third line places khushu' in the heart. Ibn Kathir reports from 'Ali (RA): khushu' is the khushu' of the heart, and says Ibrahim an-Nakha'i held the same. At-Tabari gives 'Ali's fuller wording: khushu' is in the heart, and that you soften your side to your fellow Muslim, and that you do not turn around. Qatadah, in at-Tabari, also says it is in the heart. Al-Hasan joins heart and body: their khushu' was in their hearts, and by it they lowered their gaze and their wing. As-Sa'di describes the heart present before Allah, mindful of His nearness, its movements stilled.",
            "bn": "তৃতীয় একটি ধারা খুশূর জায়গা খোঁজে অন্তরে। ইবন কাসীর আলী (রাঃ) থেকে বর্ণনা করেন: খুশূ হলো অন্তরের খুশূ। তিনি জানান, ইবরাহীম নাখঈও একই কথা বলতেন। তাবারী আলী (রাঃ)-এর পূর্ণ কথাটি আনেন: খুশূ অন্তরে, আর মুসলিম ভাইয়ের প্রতি নিজের আচরণ কোমল রাখা, আর এদিক-ওদিক না তাকানো। তাবারীর বর্ণনায় কাতাদাও বলেন, খুশূ অন্তরে। হাসান অন্তর আর দেহকে এক সঙ্গে দেখেন: তাদের খুশূ ছিল অন্তরে, আর তারই ফলে তারা দৃষ্টি নামিয়ে রাখত, বিনয়ে নুয়ে থাকত। সা'দীর বর্ণনায় খুশূ মানে আল্লাহর সামনে অন্তর হাজির থাকা, তাঁর নৈকট্য মনে জাগ্রত থাকা, ফলে নড়াচড়া থেমে আসা।"
          },
          {
            "en": "Al-Baghawi widens the list. Ibn 'Abbas (RA) in his report: humble and lowly; Muqatil: modest; Mujahid: lowering the gaze and the voice; Sa'id ibn Jubayr: not knowing who stands on your right or left; 'Amr ibn Dinar: stillness and good bearing. So Mujahid's name carries a different gloss in each book. Al-Baghawi separates khushu' from khudu': khudu' is in the body, khushu' in the heart, body, gaze and voice, and he cites 20:108, where voices are humbled before the Most Merciful. At-Tabari draws no single line: khushu' is self-abasement and submission, neither reason nor report narrows it, so it is general.",
            "bn": "বাগাভী তালিকাটা আরও বড় করেন। তাঁর বর্ণনায় ইবন আব্বাস (রাঃ) বলেছেন: বিনীত ও নত। মুকাতিল বলেছেন: নম্র। মুজাহিদ বলেছেন: দৃষ্টি নামানো আর আওয়াজ নিচু রাখা। সাঈদ ইবন জুবাইর বলেছেন: ডানে-বামে কে দাঁড়িয়ে আছে তাও টের না পাওয়া। আমর ইবন দীনার বলেছেন: স্থিরতা আর সুন্দর ভঙ্গি। ফলে মুজাহিদের নামে একেক কিতাবে একেক ব্যাখ্যা পাওয়া যায়। বাগাভী খুশূ আর খুদূর মধ্যে পার্থক্য করেন। খুদূ দেহে, আর খুশূ অন্তর, দেহ, দৃষ্টি ও কণ্ঠ সবখানে। প্রমাণ হিসেবে তিনি ২০:১০৮ আনেন, যেখানে রহমানের সামনে সব আওয়াজ নিচু হয়ে যায়। তাবারী কোনো একটি অর্থে সীমা টানেন না। খুশূ মানে নত হওয়া ও আত্মসমর্পণ। যুক্তি বা বর্ণনা কোনোটিই একে সংকুচিত করেনি, তাই অর্থটা ব্যাপক।"
          }
        ]
      },
      {
        "h": {
          "en": "The Gaze Brought Down",
          "bn": "নামিয়ে আনা দৃষ্টি"
        },
        "p": [
          {
            "en": "A cluster of reports ties the verse to the eyes. At-Tabari narrates from Muhammad ibn Sirin that the Messenger of Allah ﷺ used to look at the sky when he prayed; the verse came down, and after that he set his face where he prostrated. Ibn Kathir calls the reports from Ibn Sirin and from 'Ata' mursal, so the occasion is not established. Al-Baghawi gives a version from Abu Hurayrah (RA) about the Companions.",
            "bn": "কয়েকটি বর্ণনা আয়াতটিকে চোখের সঙ্গে জুড়ে দেয়। তাবারী মুহাম্মাদ ইবন সীরীন থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ নামাযে আকাশের দিকে তাকাতেন। তখন আয়াতটি নাযিল হলো, আর এরপর থেকে তিনি সিজদার জায়গায় মুখ রাখতেন। ইবন কাসীর ইবন সীরীন ও আতার এসব বর্ণনাকে মুরসাল বলেছেন। তাই নাযিলের এই উপলক্ষ প্রমাণিত নয়। বাগাভী আবূ হুরায়রা (রাঃ) থেকে সাহাবীদের সম্পর্কে একই ধরনের বর্ণনা দেন।"
          },
          {
            "en": "What is sound on the gaze comes through al-Baghawi, who narrates two reports by al-Bukhari's own chain. Al-Bukhari records in his Sahih (750) from Anas ibn Malik (RA): The Prophet ﷺ said, 'What is wrong with those people who look towards the sky during the prayer?' His talk grew stern while delivering this speech and he said, 'They should stop (looking towards the sky during the prayer); otherwise their eyesight would be taken away.'",
            "bn": "দৃষ্টি নিয়ে সহীহ যা আছে, তা আসে বাগাভীর মাধ্যমে। তিনি বুখারীর নিজস্ব সনদে দুটি বর্ণনা আনেন। বুখারী তাঁর সহীহ গ্রন্থে (৭৫০) আনাস ইবন মালিক (রাঃ) থেকে বর্ণনা করেন: নবী ﷺ বললেন, \"লোকদের কী হলো যে তারা নামাযে আকাশের দিকে তাকায়?\" এ বিষয়ে তাঁর কথা কঠোর হয়ে উঠল, এমনকি তিনি বললেন, \"তারা যেন অবশ্যই এ থেকে বিরত হয়, নইলে তাদের দৃষ্টিশক্তি ছিনিয়ে নেওয়া হবে।\""
          },
          {
            "en": "The second, also in the Sahih (751), is from 'A'isha (RA): I asked Allah's Messenger ﷺ about looking hither and thither in prayer. He replied, 'It is a way of stealing by which Satan takes away (a portion) from the prayer of a person.' Neither hadith names 23:2; al-Baghawi places them under it. Ibn Sirin, in at-Tabari, reports a saying of his time: the gaze should not pass the place of prayer.",
            "bn": "দ্বিতীয়টিও সহীহ বুখারীতে (৭৫১), আয়িশা (রাঃ) থেকে: আমি রাসূলুল্লাহ ﷺ-কে নামাযে এদিক-ওদিক তাকানো সম্পর্কে জিজ্ঞেস করলাম। তিনি বললেন, \"এটা এক ধরনের ছিনতাই, যার মাধ্যমে শয়তান বান্দার নামায থেকে (কিছু অংশ) ছিনিয়ে নেয়।\" দুটি হাদীসের কোনোটিতেই ২৩:২ আয়াতের নাম নেই। বাগাভী এগুলো এই আয়াতের আলোচনায় রেখেছেন। তাবারীর বর্ণনায় ইবন সীরীন জানান, তখনকার লোকেরা বলত: দৃষ্টি যেন নামাযের জায়গা ছাড়িয়ে না যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Obligation or Completion",
          "bn": "ফরয, না পূর্ণতার অংশ"
        },
        "p": [
          {
            "en": "Whether a prayer without khushu' still counts is a real disagreement. Al-Qurtubi reports two views, that khushu' is among the obligations of prayer or among its merits and completions, and calls the first correct. Its seat, he says, is the heart; when the heart is humbled every limb is humbled with it, since the heart is their king. Al-Baghawi relates, with the passive 'it is narrated', that the Prophet ﷺ saw a man fiddling with his beard in prayer and said: if this man's heart were humbled, his limbs would be humbled.",
            "bn": "খুশূ ছাড়া নামায আদায় হয় কি না, তা নিয়ে সত্যিকারের মতভেদ আছে। কুরতুবী দুটি মত উল্লেখ করেন। একটি মতে খুশূ নামাযের ফরযগুলোর একটি, অন্য মতে এটি নামাযের ফযীলত ও পূর্ণতার অংশ। তিনি প্রথমটিকে সঠিক বলেন। তাঁর মতে খুশূর জায়গা অন্তর। অন্তর নত হলে সব অঙ্গই তার সঙ্গে নত হয়, কারণ অন্তর অঙ্গগুলোর রাজা। বাগাভী 'বর্ণিত আছে' বলে উল্লেখ করেন, নবী ﷺ এক লোককে নামাযে দাড়ি নিয়ে খেলা করতে দেখে বললেন: এর অন্তরে খুশূ থাকলে এর অঙ্গগুলোতেও খুশূ থাকত।"
          },
          {
            "en": "As-Sa'di judges differently: a prayer without khushu' or a present heart is valid and rewarded, but the reward is in proportion to what the heart grasps of it. Ma'arif al-Qur'an records the same split, al-Ghazali and al-Qurtubi holding khushu' obligatory and others calling it the essence of prayer but not a condition of validity, while Bayan al-Qur'an says it is not a condition of validity but is needed for acceptance.",
            "bn": "সা'দীর মত ভিন্ন। খুশূ বা অন্তরের উপস্থিতি ছাড়া পড়া নামাযও আদায় হয়ে যায়, সওয়াবও মেলে। তবে সওয়াব হয় নামাযের যতটুকু অন্তর বুঝেছে, সেই অনুপাতে। মাআরিফুল কুরআনেও এই মতভেদের উল্লেখ আছে। গাযালী ও কুরতুবীর মতে খুশূ ফরয। অন্যরা একে নামাযের প্রাণ বলেন, কিন্তু নামায সহীহ হওয়ার শর্ত মানেন না। আর বয়ানুল কুরআনের মতে খুশূ সহীহ হওয়ার শর্ত নয়, তবে কবুল হওয়ার জন্য জরুরি।"
          },
          {
            "en": "Al-Qurtubi adds that khushu' is the first knowledge to be lifted from people. It is a saying of 'Ubadah ibn as-Samit (RA), which at-Tirmidhi records (2653) inside a report from Abu ad-Darda' (RA) and calls hasan gharib. In at-Tirmidhi's wording 'Ubadah says of that first knowledge: 'It is Khushu', soon you will enter the congregational Masjid, but not see any man in it with Khushu'.'",
            "bn": "কুরতুবী আরও বলেন, মানুষের কাছ থেকে প্রথম যে ইলম উঠিয়ে নেওয়া হবে, তা খুশূ। কথাটি উবাদা ইবনুস সামিত (রাঃ)-এর। তিরমিযী আবুদ দারদা (রাঃ)-এর এক বর্ণনার ভেতরে এটি এনেছেন (২৬৫৩) এবং একে হাসান গরীব বলেছেন। তিরমিযীর শব্দে উবাদা (রাঃ) সেই প্রথম ইলম সম্পর্কে বলেন: \"তা হলো খুশূ। শিগগিরই তুমি জামে মসজিদে ঢুকবে, কিন্তু সেখানে খুশূওয়ালা একজন মানুষও দেখবে না।\""
          }
        ]
      },
      {
        "h": {
          "en": "How Far Laghw Reaches",
          "bn": "লাগও কতদূর ছড়ায়"
        },
        "p": [
          {
            "en": "Wa-lladhina hum 'ani-l-laghwi mu'ridun: and those who turn away from laghw. The glosses run from narrow to wide. At-Tabari explains it as falsehood and whatever Allah dislikes from His creatures, and reports Ibn 'Abbas (RA), through 'Ali ibn Abi Talhah: falsehood. Al-Hasan said: sins, a gloss at-Tabari, al-Qurtubi and al-Baghawi all carry. Ad-Dahhak, in al-Qurtubi, said laghw here is shirk, and al-Baghawi reports the same from Ibn 'Abbas through 'Ata', so two chains give Ibn 'Abbas two glosses. Az-Zajjaj, in al-Baghawi: every falsehood, idle play, and unlawful word and deed.",
            "bn": "ওয়াল্লাযীনা হুম আনিল লাগওয়ি মু'রিদূন: আর যারা লাগও থেকে মুখ ফিরিয়ে থাকে। এর ব্যাখ্যাগুলো সংকীর্ণ থেকে ব্যাপক পর্যন্ত ছড়ানো। তাবারী বলেন, লাগও মানে বাতিল, আর বান্দাদের যেসব কাজ আল্লাহ অপছন্দ করেন। আলী ইবন আবী তালহার সূত্রে তিনি ইবন আব্বাস (রাঃ)-এর কথা আনেন: বাতিল। হাসান বলেছেন: গুনাহ। তাবারী, কুরতুবী ও বাগাভী তিনজনই এ ব্যাখ্যা এনেছেন। কুরতুবীর বর্ণনায় দাহহাক বলেন, এখানে লাগও মানে শিরক। বাগাভী আতার সূত্রে ইবন আব্বাস (রাঃ) থেকেও এ কথাই আনেন। ফলে দুই সূত্রে ইবন আব্বাস (রাঃ)-এর দুই ব্যাখ্যা পাওয়া যায়। বাগাভীর বর্ণনায় যাজ্জাজ বলেন: সব বাতিল, খেলাধুলা, আর হারাম কথা ও কাজ।"
          },
          {
            "en": "Al-Qurtubi calls al-Hasan's 'all sins' a comprehensive saying that takes in those who said shirk and those who said singing. Ibn Kathir explains laghw as falsehood that includes shirk, as some said, and sins, as others said, and words and deeds with no benefit. As-Sa'di defines it as speech holding no good or benefit, the Muyassar as every word and deed without good. Al-Baghawi adds, with 'it is said', that laghw is answering the disbelievers with abuse and insult.",
            "bn": "কুরতুবী হাসানের 'সব গুনাহ' কথাটিকে ব্যাপক বলেন। যারা শিরক বলেছেন আর যারা গান বলেছেন, সবার কথাই এর ভেতরে পড়ে যায়। ইবন কাসীরের ব্যাখ্যায় লাগও মানে বাতিল। কারও কারও মতে এর মধ্যে শিরক আছে, অন্যদের মতে গুনাহ, আর আছে এমন সব কথা ও কাজ যাতে কোনো উপকার নেই। সা'দীর সংজ্ঞায় এ এমন কথা, যাতে কোনো কল্যাণ বা ফায়দা নেই। মুয়াসসারের কাছে এ কল্যাণহীন সব কথা ও কাজ। বাগাভী 'বলা হয়' বলে আরেকটি মত আনেন: কাফিরদের গালি আর কটু কথার জবাবে গালি দেওয়াই লাগও।"
          },
          {
            "en": "Against that he sets 25:72, quoted also by Ibn Kathir and as-Sa'di: when they pass by laghw, they pass by with dignity. That verse has its own article. Qatadah, in Ibn Kathir, gives the reason they turned away: by Allah, there came to them from Allah's command what held them back from it. As-Sa'di reasons that whoever turns from laghw turns all the more from the forbidden, and whoever keeps his tongue for good alone is master of his affairs.",
            "bn": "এর বিপরীতে বাগাভী ২৫:৭২ আয়াত আনেন। ইবন কাসীর ও সা'দীও আয়াতটি উদ্ধৃত করেছেন: তারা যখন লাগওয়ের পাশ দিয়ে যায়, মর্যাদার সঙ্গে চলে যায়। ওই আয়াতের আলাদা প্রবন্ধ আছে। ইবন কাসীরের বর্ণনায় কাতাদা মুখ ফেরানোর কারণ বলেন: আল্লাহর কসম, আল্লাহর পক্ষ থেকে তাদের কাছে এমন বিষয় এসেছিল, যা তাদেরকে ওসব থেকে আটকে রেখেছিল। সা'দী যুক্তি দেন, যে লাগও থেকে মুখ ফেরায়, হারাম থেকে সে আরও বেশি দূরে থাকে। আর যে জিহ্বাকে শুধু কল্যাণের জন্য সংরক্ষণ করে, নিজের সব ব্যাপার তার নিয়ন্ত্রণে থাকে।"
          },
          {
            "en": "As-Sa'di supports that with the Prophet's ﷺ counsel to Mu'adh ibn Jabal (RA). At-Tirmidhi records the full report (2616), a long report, and calls it hasan sahih. Its closing turn, in his wording: 'Shall I not inform you about what governs all of that?' I said: 'Of course O Messenger of Allah!' So he grabbed his tongue. He said 'Restrain this.' The report itself does not mention 23:3; it is as-Sa'di who brings it here.",
            "bn": "এ কথার সমর্থনে সা'দী মুআয ইবন জাবাল (রাঃ)-কে দেওয়া নবী ﷺ-এর উপদেশ আনেন। তিরমিযী পুরো দীর্ঘ বর্ণনাটি এনেছেন (২৬১৬) এবং একে হাসান সহীহ বলেছেন। তাঁর শব্দে এর শেষ অংশটি এরকম: \"আমি কি তোমাকে জানাব না, এসবের নিয়ন্ত্রণ কিসে?\" আমি বললাম, \"অবশ্যই, হে আল্লাহর রাসূল!\" তখন তিনি নিজের জিহ্বা ধরে বললেন, \"এটাকে সংযত রাখো।\" বর্ণনাটিতে ২৩:৩ আয়াতের উল্লেখ নেই। সা'দীই একে এখানে এনেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Prayer at Both Ends",
          "bn": "শুরুতে নামায, শেষেও নামায"
        },
        "p": [
          {
            "en": "The list runs on past 23:3. 23:4 to 23:9 add zakah, guarding chastity (23:6 has its own article), keeping trusts and covenants, and guarding the prayers, and 23:10 and 23:11 name these people the heirs who will inherit al-Firdaws, abiding there forever. Ibn Kathir notes that Allah opens and closes this list of praised qualities with prayer, and reads it as a sign of prayer's excellence: khushu' within it at 23:2, and at 23:9 its keeping, which Qatadah explains as at the fixed times, with proper bowing and prostration.",
            "bn": "তালিকাটা ২৩:৩ আয়াতে থামে না। ২৩:৪ থেকে ২৩:৯ আয়াতে আসে যাকাত, লজ্জাস্থানের হেফাজত (২৩:৬ আয়াতের আলাদা প্রবন্ধ আছে), আমানত ও অঙ্গীকার রক্ষা, আর নামাযের হেফাজত। তারপর ২৩:১০ ও ২৩:১১ আয়াত এদেরকে বলে উত্তরাধিকারী, যারা ফিরদাউসের মালিক হবে এবং সেখানে চিরকাল থাকবে। ইবন কাসীর লক্ষ করেন, প্রশংসিত গুণের এই তালিকা আল্লাহ শুরু করেছেন নামায দিয়ে, শেষও করেছেন নামায দিয়ে। তাঁর মতে এটি নামাযের মর্যাদার নিদর্শন। ২৩:২ আয়াতে নামাযের ভেতরের খুশূ, আর ২৩:৯ আয়াতে নামাযের হেফাজত। কাতাদা এর ব্যাখ্যা দেন: নির্ধারিত সময়ে, ঠিকমতো রুকূ-সিজদাসহ।"
          },
          {
            "en": "As-Sa'di reads the opening as Allah raising the mention of His believing servants: their success, their happiness, and the means by which they reached it. Folded inside the praise, he says, is an urging to take on their qualities. Then he makes it a practice: let the servant weigh himself, and others, against these verses, and he will know how much faith he holds, whether it is growing or shrinking, abundant or slight. Before it is a portrait, the list is a scale.",
            "bn": "সা'দীর পাঠে এই সূচনায় আল্লাহ তাঁর মু'মিন বান্দাদের কথা সম্মানের সঙ্গে তুলে ধরছেন: তাদের সফলতা, তাদের সৌভাগ্য, আর কোন পথে তারা সেখানে পৌঁছল। তিনি বলেন, এই প্রশংসার ভেতরেই আছে তাদের গুণগুলো নিজের মধ্যে আনার তাগিদ। তারপর কথাটাকে তিনি আমলে নামিয়ে আনেন। বান্দা নিজেকে এবং অন্যকে এই আয়াতগুলোর মাপে ওজন করুক। তাহলে সে বুঝবে তার ঈমান কতটুকু, বাড়ছে না কমছে, বেশি না অল্প। তালিকাটা তাই আগে দাঁড়িপাল্লা, পরে ছবি।"
          },
          {
            "en": "On khushu', al-Qurtubi sends the reader back to 2:45, where prayer is heavy except on the khashi'in; that verse and 2:46 have their own article. Ma'arif al-Qur'an sets falah beside 87:14, he has succeeded who purifies himself, and Ibn Kathir reads the zakah of 23:4 with 91:9, he has succeeded who purifies it. Read together, the three verses hand over a verdict and its first conditions: a prayer the heart attends, and a tongue and ear that let empty things pass by.",
            "bn": "খুশূর আলোচনায় কুরতুবী পাঠককে ২:৪৫ আয়াতে ফিরিয়ে নেন, যেখানে বলা হয়েছে নামায কঠিন, তবে খাশি'দের জন্য নয়। ওই আয়াত আর ২:৪৬ নিয়ে আলাদা প্রবন্ধ আছে। মাআরিফুল কুরআন ফালাহকে ৮৭:১৪ আয়াতের পাশে রাখে: সে সফল হয়েছে, যে নিজেকে পবিত্র করেছে। আর ইবন কাসীর ২৩:৪ আয়াতের যাকাতকে পড়েন ৯১:৯ আয়াতের সঙ্গে: সে সফল হয়েছে, যে একে পবিত্র করেছে। তিনটি আয়াত মিলিয়ে পড়লে হাতে আসে একটি রায় আর তার প্রথম শর্তগুলো। এমন নামায, যাতে অন্তর হাজির থাকে। আর এমন জিহ্বা ও কান, যা অর্থহীন জিনিসকে পাশ কাটিয়ে যেতে দেয়।"
          }
        ]
      }
    ]
  },
  "23:6": {
    "sections": [
      {
        "h": {
          "en": "A Guard Set on Desire",
          "bn": "কামনার উপর পাহারা"
        },
        "p": [
          {
            "en": "The list of the successful believers pauses on something intimate. Its fifth mark reads, wallażīna hum lifurūjihim ḥāfiẓūn, and those who guard their private parts (23:5). Ibn Kathir reads it as guarding them from the unlawful, so that a believer does not fall into the fornication or the like that Allah forbade. The word ḥāfiẓūn, guardians and keepers, casts the body's intimacy as a thing kept under watch, not simply spent. And it stands here among prayer, honest speech and charity, not off in a corner of its own.",
            "bn": "সফলকাম মু'মিনদের তালিকা এখানে থামে এক ব্যক্তিগত কথায়। এর পঞ্চম গুণ: ওয়াল্লাযীনা হুম লিফুরূজিহিম হাফিযূন, আর যারা নিজেদের লজ্জাস্থান হেফাজত করে (২৩:৫)। ইবন কাসীর একে পড়েন হারাম থেকে হেফাজত হিসেবে, যাতে মু'মিন আল্লাহর নিষিদ্ধ করা যিনা বা এ জাতীয় কাজে না পড়ে। হাফিযূন শব্দটি, অর্থাৎ পাহারাদার ও রক্ষক, শরীরের ঘনিষ্ঠতাকে দেখায় পাহারায় রাখা এক জিনিস হিসেবে, নিছক ভোগের বিষয় নয়। আর এ গুণ এখানে বসেছে নামাজ, সৎ কথা ও দানের পাশে, আলাদা কোনো কোণে নয়।"
          },
          {
            "en": "Then the line is drawn: illā ʿalā azwājihim aw mā malakat aymānuhum (23:6), except with their wives or those their right hands possess. At-Tabari glosses ʿalā azwājihim as the wives whom Allah made lawful to men through marriage, and the closing fa-innahum ghayru malūmīn as this: such a man is not rebuked, not blamed, and bears no sin he could be faulted for. So the exception is not a hole cut in the guarding. It is the place where the guarding rightly comes to rest.",
            "bn": "এরপর সীমারেখা টানা হয়: ইল্লা আলা আযওয়াজিহিম আও মা মালাকাত আইমানুহুম (২৩:৬), নিজেদের স্ত্রী কিংবা তাদের ডান হাত যাদের মালিক, তারা ছাড়া। তাবারী বলেন, আলা আযওয়াজিহিম মানে সেই স্ত্রীরা, বিয়ের মাধ্যমে আল্লাহ যাদের পুরুষদের জন্য হালাল করেছেন। আর শেষাংশ ফাইন্নাহুম গাইরু মালূমীন-এর অর্থ: এমন লোককে তিরস্কার করা হয় না, দোষ দেওয়া হয় না, এতে তার এমন কোনো গুনাহ নেই যার জন্য তাকে ধরা যায়। তাই এই ব্যতিক্রম হেফাজতের গায়ে কাটা কোনো ফুটো নয়। এখানেই হেফাজত তার ন্যায্য ঠিকানায় এসে থামে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Exception That Bounds It",
          "bn": "সীমা টেনে দেওয়া ব্যতিক্রম"
        },
        "p": [
          {
            "en": "A small preposition does real work here. Al-Baghawi notes that ʿalā carries the sense of min, from; al-Farrāʾ, cited by al-Qurtubi, reads the phrase as from their wives whom Allah has made lawful to them, whom they do not exceed. Desire, then, is licensed toward a named few and nowhere else. What the verse praises is not appetite satisfied but appetite confined, pointed at what is permitted and turned away from all the rest. The grammar narrows the field on purpose, and it opens no door that the guarding had already closed.",
            "bn": "এখানে ছোট্ট এক অব্যয় বড় কাজ করে। বাগভী বলেন, আলা এখানে মিন বা 'থেকে' অর্থে এসেছে; ফাররা, যাঁকে কুরতুবী উদ্ধৃত করেন, বাক্যটি পড়েন এভাবে: তাদের সেই স্ত্রীদের থেকে যাদের আল্লাহ হালাল করেছেন, যাদের তারা অতিক্রম করে না। কামনা তাই বৈধ হয়েছে গুটিকয় নির্দিষ্ট মানুষের দিকে, আর কোথাও নয়। আয়াত যা প্রশংসা করে তা চাহিদা মিটিয়ে ফেলা নয়, বরং চাহিদাকে বেঁধে রাখা, অনুমোদিতের দিকে তাক করা আর বাকি সবকিছু থেকে মুখ ফেরানো। ব্যাকরণ ইচ্ছে করেই পরিসরটা সরু করে, হেফাজত যে দরজা বন্ধ করেছে তা এটি নতুন করে খোলে না।"
          },
          {
            "en": "Al-Baghawi adds a condition easy to miss. A man is spared blame only when he comes in the way the Sacred Law allowed. Intimacy in a forbidden manner, or during menstruation and post-natal bleeding, he calls prohibited, and for it the man is indeed blamed. So even inside the lawful bond the permission is not total; it keeps a shape. The verse hands nobody an open-ended licence. It hands a licence with edges, and the edges are part of the gift. Read this way, the licence is a mercy with manners, not a blank permission a man may carry wherever his want happens to lead.",
            "bn": "বাগভী এমন এক শর্ত যোগ করেন যা সহজে চোখ এড়িয়ে যায়। একজন পুরুষ নিন্দা থেকে তখনই রেহাই পায় যখন সে শরিয়ত-অনুমোদিত পথে আসে। নিষিদ্ধ পন্থায়, কিংবা হায়েজ ও নিফাসের সময় ঘনিষ্ঠতাকে তিনি হারাম বলেন, আর তাতে পুরুষ প্রকৃতপক্ষে দোষী। তাই বৈধ বন্ধনের ভেতরেও অনুমতি সম্পূর্ণ নয়, তার একটা আকার আছে। আয়াত কাউকে খোলা-হাতে ছাড় দেয় না। যে ছাড় দেয় তার সীমা আছে, আর সেই সীমাটাই দানের অংশ। এভাবে দেখলে এই ছাড় শালীনতা-সহ এক রহমত, চাওয়া যেদিকে টানে সেদিকেই বয়ে নেওয়ার মতো খোলা কোনো অনুমতি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Second Clause Meant",
          "bn": "দ্বিতীয় বাক্যাংশের অর্থ"
        },
        "p": [
          {
            "en": "The phrase mā malakat aymānuhum, those whom the right hands possess, the commentators on this verse read plainly. At-Tabari, as-Sa'di and al-Muyassar each gloss it as the imāʾ, the bondwomen of that era's legal order, adding that no blame attaches because Allah had made this lawful within that setting. Ibn Kathir names them the captives held as such. It is history being reported by the mufassirūn, the law of a world that was, not a practice the verse sets out to commend. The reading runs uniform across them, and none reaches past the plain sense of the words to make the clause say more than its own age did.",
            "bn": "মা মালাকাত আইমানুহুম, অর্থাৎ ডান হাত যাদের মালিক: এই আয়াতের তাফসীরকারেরা কথাটা সোজা অর্থেই নেন। তাবারী, সা'দী ও মুয়াসসার প্রত্যেকেই বলেন, এরা সেকালের আইনি ব্যবস্থার দাসী, আর যোগ করেন যে এতে কোনো নিন্দা নেই, কারণ সেই প্রেক্ষাপটে আল্লাহ তা হালাল করেছিলেন। ইবন কাসীর তাদের বলেন সেভাবে আটক বন্দি। এ হলো তাফসীরকারদের জানানো ইতিহাস, বিগত এক জগতের আইন; আয়াত এ প্রথার প্রশংসা করতে নামেনি। সবার ব্যাখ্যা একই রকম, আর কেউই শব্দের সোজা অর্থ ছাড়িয়ে বাক্যাংশটির মুখে তার নিজের যুগের চেয়ে বেশি কিছু বসান না।"
          },
          {
            "en": "This must be said plainly. The classical commentators are describing an institution of their time's law; they are not issuing a licence for ours. The verse licenses nothing against any living person or community. The slavery those societies knew is gone, and the passage never rested its weight there. Its weight rests on the guarding, on holding desire inside lawful bounds, in whatever age a believer happens to read it. To celebrate it misreads the text, and to rail at it misreads it too; the sober course is to report the scholars' scope and turn back to restraint.",
            "bn": "কথাটা স্পষ্ট করে বলা দরকার। ক্লাসিক্যাল তাফসীরকারেরা তাঁদের যুগের আইনের একটা প্রতিষ্ঠানের বর্ণনা দিচ্ছেন; আমাদের যুগের জন্য কোনো অনুমতি জারি করছেন না। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। সেসব সমাজের দাসপ্রথা আজ আর নেই, আর এ অংশের ভার কখনো সেখানে ছিল না। এর ভার হেফাজতের উপর: মু'মিন যে যুগেই এ আয়াত পড়ুক, কামনাকে বৈধ সীমার ভেতরে ধরে রাখা। একে নিয়ে উল্লাস করা যেমন আয়াতের ভুল পাঠ, এর বিরুদ্ধে গলা চড়ানোও তেমনি ভুল পাঠ। সংযত পথ হলো আলেমরা যতটুকু বলেছেন ততটুকু জানানো, তারপর সংযমের শিক্ষায় ফিরে আসা।"
          },
          {
            "en": "Al-Qurtubi records how hedged the clause always was. By the agreement of the jurists, he reports, a woman may not take her own male slave in this way; the address is to men, and she does not enter the verse. He notes too that ownership dissolves a prior marriage rather than divorcing it, so the categories never blur. The detail earns its place only to show how bound to its own legal world this clause has been from the very start. In his hands the whole discussion stays technical and time-bound, a matter of a vanished law, never a charter a reader today could reach for.",
            "bn": "কুরতুবী দেখান বাক্যাংশটি বরাবর কতটা বেড়া-দেওয়া ছিল। তিনি জানান, ফকীহদের ঐকমত্যে একজন নারী এভাবে নিজের পুরুষ দাসকে নিতে পারে না; সম্বোধন পুরুষদের প্রতি, নারী এ আয়াতে ঢোকে না। তিনি এ-ও বলেন, মালিকানা আগের বিয়েকে তালাক না দিয়ে বরং ভেঙে দেয়, ফলে শ্রেণিগুলো কখনো ঘোলাটে হয় না। এই খুঁটিনাটির দাম শুধু এটুকু দেখানোয় যে বাক্যাংশটি শুরু থেকেই তার নিজস্ব আইনি জগতের সঙ্গে কতটা বাঁধা ছিল। তাঁর হাতে গোটা আলোচনাই কারিগরি ও কালনির্ভর থাকে, এক বিলুপ্ত আইনের বিষয়, আজকের পাঠক হাত বাড়াতে পারে এমন কোনো সনদ কখনোই নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Beyond That Is Transgression",
          "bn": "এর বাইরে সীমালঙ্ঘন"
        },
        "p": [
          {
            "en": "Then comes the seal: famani-btaghā warāʾa dhālika fa-ulāʾika humu l-ʿādūn (23:7), but whoever seeks beyond that, those are the transgressors. Ibn Kathir glosses dhālika as anything other than a wife or a lawful bondwoman, and al-ʿādūn as the aggressors, those who overstep. The clause turns the exception into a fence. Whatever the two lawful categories do not hold falls, by the plain force of this verse, on the far side of the line, in the country of transgression. The verse does not merely permit the two; it closes off everything else, so that the permission and the prohibition are drawn by one and the same stroke.",
            "bn": "এরপর আসে সিলমোহর: ফামানিবতাগা ওয়ারাআ যালিকা ফাউলাইকা হুমুল আদূন (২৩:৭), তবে যে এর বাইরে চায়, তারাই সীমালঙ্ঘনকারী। ইবন কাসীর যালিকা-র ব্যাখ্যা করেন স্ত্রী বা বৈধ দাসী ছাড়া অন্য যেকোনো কিছু হিসেবে, আর আল-আদূন মানে করেন আগ্রাসী, যারা সীমা ছাড়ায়। এই বাক্য ব্যতিক্রমকে বানিয়ে দেয় এক বেড়া। দুই বৈধ শ্রেণি যা ধরে না, তা এই আয়াতের সোজা জোরে গিয়ে পড়ে রেখার ওপারে, সীমালঙ্ঘনের দেশে। আয়াত শুধু দুইকে অনুমতিই দেয় না; বাকি সব বন্ধ করে দেয়, ফলে অনুমতি আর নিষেধ একই টানে আঁকা হয়।"
          },
          {
            "en": "The jurists leaned their rulings on this fence. Ibn Kathir reports that al-Shāfiʿī and those with him read in it the prohibition of a solitary act, since it lies outside the two categories the verse allowed. Al-Qurtubi keeps a real disagreement open here: the general body of scholars held such an act forbidden, while Ahmad ibn Hanbal, for all his caution, permitted it, likening it to the letting of blood. Both names stand, unranked. The point that survives the dispute is that the bounds are real.",
            "bn": "ফকীহরা তাঁদের বিধান এই বেড়ার উপরেই দাঁড় করান। ইবন কাসীর জানান, শাফিঈ ও তাঁর অনুসারীরা এতে এক নিভৃত কাজের নিষেধ পড়েছেন, কারণ তা আয়াতের অনুমোদিত দুই শ্রেণির বাইরে পড়ে। কুরতুবী এখানে এক সত্যিকারের মতভেদ খোলা রাখেন: আলেমদের সাধারণ দল একে হারাম ধরেছেন, আর আহমাদ ইবন হাম্বল, তাঁর সমস্ত সতর্কতা সত্ত্বেও, একে জায়েজ বলেছেন, রক্ত বের করার সঙ্গে তুলনা টেনে। দুটি নামই থাকে, কোনো ক্রম ছাড়া। বিতর্ক পেরিয়ে যা টিকে থাকে তা হলো সীমাগুলো সত্যিকারের।"
          }
        ]
      },
      {
        "h": {
          "en": "A Fear That Held",
          "bn": "যে ভয় থামিয়ে দিল"
        },
        "p": [
          {
            "en": "The Sunnah gives this kind of guarding a face. In Ṣaḥīḥ al-Bukhārī (660), Abu Hurayra reports the Prophet ﷺ naming seven whom Allah will shade on a Day when there is no shade but His. The wording, quoted whole: a just ruler; a youth raised worshipping his Lord; a man whose heart is tied to the mosques; two men who love one another for Allah's sake, meeting and parting upon it; a man whom a woman of rank and beauty calls, and he says, I fear Allah; a man who gives charity in secret; and a man who remembers Allah alone until his eyes overflow.",
            "bn": "সুন্নাহ এই ধরনের হেফাজতকে একটা চেহারা দেয়। সহীহ বুখারীতে (৬৬০) আবু হুরায়রা (রাঃ) বর্ণনা করেন, নবী ﷺ সাতটি শ্রেণির কথা বলেছেন যাদের আল্লাহ সেদিন ছায়া দেবেন যেদিন তাঁর ছায়া ছাড়া কোনো ছায়া থাকবে না। শব্দগুলো পুরো তুলে ধরা হলো: ন্যায়পরায়ণ শাসক; রবের ইবাদতে বেড়ে ওঠা যুবক; যার হৃদয় মসজিদের সঙ্গে বাঁধা এমন ব্যক্তি; দুই ব্যক্তি যারা আল্লাহর জন্য পরস্পরকে ভালোবাসে, তাঁর জন্যই মেলে ও তাঁর জন্যই বিদায় নেয়; এমন ব্যক্তি যাকে পদমর্যাদা ও রূপের অধিকারিণী কোনো নারী ডাকে, আর সে বলে, আমি আল্লাহকে ভয় করি; এমন ব্যক্তি যে গোপনে দান করে; আর এমন ব্যক্তি যে নির্জনে আল্লাহকে স্মরণ করে আর তার চোখ ছাপিয়ে যায়।"
          },
          {
            "en": "The figure the verse most nearly touches is the fifth: a man whom a woman of rank and beauty invites, with every worldly reason to yield, and he answers only, I fear Allah. This is chastity as the passage means it. Not a man emptied of desire, but a man whose desire meets a larger fear and halts. Al-Bukhārī sets him in the shade of the Throne beside the just ruler and the secret giver, which tells you how heavily the guarding of 23:5 is weighed.",
            "bn": "আয়াত সবচেয়ে কাছ থেকে যাকে ছোঁয় সে পঞ্চম জন: এমন পুরুষ যাকে পদমর্যাদা ও রূপের অধিকারিণী নারী ডাকে, বশ হওয়ার সব দুনিয়াবি কারণ হাতে, তবু সে শুধু জবাব দেয়, আমি আল্লাহকে ভয় করি। এ-ই সতীত্ব, আয়াত যেভাবে বোঝায়। কামনা-শূন্য কোনো পুরুষ নয়, বরং যার কামনা এক বড় ভয়ের মুখে থেমে যায়। বুখারী তাকে আরশের ছায়ায় বসান ন্যায়পরায়ণ শাসক আর গোপন দাতার পাশে, যা বলে দেয় ২৩:৫-এর হেফাজত কত ভারী করে মাপা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Desire Kept Under Rein",
          "bn": "লাগাম পরানো কামনা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an reads the whole clause as guarding the private parts against unlawful liaison. The believers meet their need with their wives and by the lawful bond, and hold clear of the forbidden. Then it names the moral the verse is driving at: that sexual desire must be kept under strict control and never allowed to become mere gratification of the passions. The permission the verse grants is real, but it is meant as a channel for the desire, not a licence to be ruled by it. Restraint here is active, not passive; it channels a real appetite toward a lawful end rather than pretending it is not there.",
            "bn": "মাআরিফুল কুরআন গোটা বাক্যাংশকে পড়ে অবৈধ সম্পর্ক থেকে লজ্জাস্থানের হেফাজত হিসেবে। মু'মিনরা নিজেদের স্ত্রী ও বৈধ বন্ধনের মাধ্যমে চাহিদা মেটায়, আর নিষিদ্ধ থেকে দূরে থাকে। এরপর তা আয়াতের আসল শিক্ষাটি ধরিয়ে দেয়: যৌন কামনাকে কঠোরভাবে বশে রাখতে হবে, একে কখনো নিছক প্রবৃত্তির ভোগে পরিণত হতে দেওয়া যাবে না। আয়াত যে অনুমতি দেয় তা সত্যি, কিন্তু তা কামনার জন্য এক নালা হিসেবে রাখা, কামনার হাতে বন্দি হওয়ার ছাড়পত্র নয়। এখানকার সংযম নিষ্ক্রিয় নয়, সক্রিয়; বাস্তব এক চাহিদাকে একেবারে নেই বলে ভান না করে তাকে বৈধ লক্ষ্যের দিকে বইয়ে দেয়।"
          },
          {
            "en": "As-Sa'di and al-Muyassar give the reason there is no blame in a single short line: because Allah has made it lawful. That is worth sitting with. The believer's restraint is not a grim war waged on the body. It is a life lived inside a mercy already granted, taking the wide lawful good and leaving the narrow forbidden thing. Al-Muyassar calls the lawful enjoyment exactly that, a thing carrying no blame and no constraint, since its bound was set by the very Lord who made the desire.",
            "bn": "সা'দী ও মুয়াসসার এক ছোট্ট বাক্যেই বলে দেন কেন এতে কোনো নিন্দা নেই: কারণ আল্লাহ তা হালাল করেছেন। এটুকু নিয়ে একটু থামা ভালো। মু'মিনের সংযম শরীরের বিরুদ্ধে গোমড়া কোনো যুদ্ধ নয়। এ এমন এক জীবন যা আগেই দেওয়া এক রহমতের ভেতরে বাঁচে, প্রশস্ত বৈধ কল্যাণটুকু নেয় আর সংকীর্ণ নিষিদ্ধ জিনিসটি ছাড়ে। মুয়াসসার বৈধ উপভোগকে ঠিক তা-ই বলেন, নিন্দা ও সংকোচহীন এক জিনিস, কারণ যিনি এর সীমা টেনেছেন তিনিই কামনাটি বানিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Counted Among the Saved",
          "bn": "সফলদের কাতারে গোনা"
        },
        "p": [
          {
            "en": "Set the clause back into its list. The believer who guards here stands in the same run of verses as those humble in prayer, those who turn from idle talk, those faithful to trust and pledge (23:8). Guarding the body is not a lesser, private virtue tacked on at the end. The Qur'an counts it a mark of the mu'min, level with worship and honesty. Taken together, the passage says, these are the people who inherit al-Firdaus (23:11) and abide there. Chastity keeps the same company as prayer, which is why losing it is not a private slip but a crack in the whole description of the saved.",
            "bn": "বাক্যাংশটিকে তার তালিকায় ফিরিয়ে রাখুন। এখানে যে হেফাজত করে সে দাঁড়িয়ে আছে সেই একই আয়াতগুচ্ছে যেখানে আছে নামাজে বিনয়ীরা, অসার কথা থেকে যারা মুখ ফেরায়, আমানত ও অঙ্গীকারে যারা বিশ্বস্ত (২৩:৮)। শরীরের হেফাজত শেষে জুড়ে দেওয়া কোনো ছোট, ব্যক্তিগত গুণ নয়। কুরআন একে গণনা করে মু'মিনের এক নিদর্শন হিসেবে, ইবাদত ও সততার সমান কাতারে। এরা সবাই মিলেই, আয়াত বলে, ফিরদাউসের উত্তরাধিকারী (২৩:১১) আর সেখানে চিরকাল থাকবে। সতীত্ব নামাজের সঙ্গেই এক কাতারে থাকে, তাই একে হারানো ব্যক্তিগত ছোট্ট ভুল নয়, বরং সফলদের গোটা বর্ণনায় এক ফাটল।"
          },
          {
            "en": "This is why the exception closes not with a shrug but with fa-innahum ghayru malūmīn, they are not blamed. In a sūrah that opens by declaring the believers already successful (23:1), freedom from blame is itself a quiet praise. The man who keeps desire in its lawful place has nothing he must answer for. He is not merely tolerated at the edge of the community. He is counted in, among the very people the chapter has just called the successful. Not to be blamed, in a sūrah built on praise, is to be quietly named among the winners, and the guarded believer wears that verdict.",
            "bn": "এ কারণেই ব্যতিক্রমটি দায়সারাভাবে শেষ হয় না, শেষ হয় ফাইন্নাহুম গাইরু মালূমীন দিয়ে: তারা নিন্দিত নয়। যে সূরা শুরুই হয় মু'মিনদের সফলকাম ঘোষণা দিয়ে (২৩:১), সেখানে নিন্দা থেকে মুক্তি নিজেই এক নীরব প্রশংসা। যে কামনাকে তার বৈধ জায়গায় রাখে, তার জবাবদিহির কিছু নেই। সমাজের কিনারে তাকে কোনোমতে সহ্য করা হয় না। তাকে ভেতরেই গোনা হয়, ঠিক সেই মানুষদের দলে, যাদের সূরাটি এইমাত্র সফলকাম বলেছে। প্রশংসার উপর গড়া সূরায় নিন্দামুক্ত থাকা মানে চুপচাপ বিজয়ীদের তালিকায় নাম ওঠা, আর হেফাজতকারী মু'মিন সেই রায়টিই বহন করে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Verse Asks",
          "bn": "আয়াত আমাদের কাছে যা চায়"
        },
        "p": [
          {
            "en": "Carried out of the seventh century and into a phone-lit night, the verse loses none of its edge. The lawful bounds it names are fewer for most readers now, but the guarding it asks has not changed, and the transgression beyond the bound (23:7) sits as close as a bright screen in a dark room. Chastity was never the claim that desire is shameful. It is the discipline of aiming desire only where Allah has opened a door, and keeping it off every door He has not.",
            "bn": "সপ্তম শতাব্দী থেকে বেরিয়ে ফোনের আলোয় ভেজা রাতে এসেও আয়াতের ধার একটুও কমে না। বেশিরভাগ পাঠকের কাছে এর বৈধ সীমা আজ কম, কিন্তু যে হেফাজত এটি চায় তা বদলায়নি, আর সীমার ওপারের সীমালঙ্ঘন (২৩:৭) অন্ধকার ঘরে জ্বলজ্বলে এক পর্দার মতোই কাছে। সতীত্ব কখনোই এ দাবি ছিল না যে কামনা লজ্জার। এ হলো কামনাকে শুধু সেদিকেই তাক করার অনুশীলন যেখানে আল্লাহ দরজা খুলেছেন, আর যেসব দরজা তিনি খোলেননি সেসব থেকে একে সরিয়ে রাখা।"
          },
          {
            "en": "So the verse leaves a plain question at the threshold of the private hour. When nobody is watching and the wrong is easy and free, does the fear of Allah still hold, as it held the man in the hadith? The successful believer is not a person who feels no pull toward the forbidden. He is the person who guards, keeps within the lawful bound, and trusts that the mercy which drew the bound is wider and kinder than whatever waits outside it.",
            "bn": "তাই আয়াত নিভৃত মুহূর্তের দরজায় রেখে যায় এক সোজা প্রশ্ন। যখন কেউ দেখছে না আর অন্যায়টা সহজ ও বিনা মূল্যের, তখনও কি আল্লাহর ভয় ধরে রাখে, যেমন হাদিসের সেই মানুষটিকে ধরে রেখেছিল? সফলকাম মু'মিন এমন কেউ নয় যে নিষিদ্ধের টান একদম টের পায় না। সে সেই মানুষ যে হেফাজত করে, বৈধ সীমার ভেতরে থাকে, আর বিশ্বাস রাখে যে সীমাটি যে রহমত টেনেছে তা বাইরের যেকোনো কিছুর চেয়ে প্রশস্ত ও দয়ালু।"
          }
        ]
      }
    ]
  },
  "23:8": {
    "sections": [
      {
        "h": {
          "en": "Midway Down the Heirs' List",
          "bn": "উত্তরাধিকারীদের তালিকার মাঝপথে"
        },
        "p": [
          {
            "en": "Wa-lladhina hum li-amanatihim wa 'ahdihim ra'un: and those who are attentive to their trusts and their covenant. The surah opens with a verdict, that the believers have succeeded, and then describes them. They are humble in prayer, they turn from idle talk, they act on zakah, they guard their chastity within the bounds set in 23:6 and 23:7. This verse comes next, and after it 23:9 returns to prayer before 23:10 and 23:11 name them the heirs of Firdaus.",
            "bn": "ওয়াল্লাযীনা হুম লি-আমানাতিহিম ওয়া আহদিহিম রাউন: আর যারা নিজেদের আমানত ও অঙ্গীকারের খেয়াল রাখে। সূরাটি শুরু হয় এক রায় দিয়ে: মুমিনরা সফল হয়ে গেছে। তারপর আসে তাদের পরিচয়। তারা নামাজে বিনয়ী, অসার কথা থেকে মুখ ফিরিয়ে রাখে, যাকাতের কাজে সক্রিয়, আর ২৩:৬ ও ২৩:৭ আয়াতের বেঁধে দেওয়া সীমার ভেতরে নিজেদের লজ্জাস্থান হেফাজত করে। এরপরই এই আয়াত। এর পরে ২৩:৯ আয়াত আবার নামাজে ফিরে যায়, আর ২৩:১০ ও ২৩:১১ আয়াত তাদের ফিরদাউসের উত্তরাধিকারী ঘোষণা করে।"
          },
          {
            "en": "Ma'arif al-Qur'an numbers the qualities as it goes, and here it counts two: the fifth attribute, discharging one's trust truly and faithfully, and the sixth, fulfilling one's covenant. Al-Qurtubi quotes this verse together with 23:9 at the head of a single note. The same five Arabic words stand again at 70:32, in a parallel list in Surat al-Ma'arij, and 70:32 has its own article. Here the focus stays on what the commentators say under 23:8 itself.",
            "bn": "মাআরিফুল কুরআন গুণগুলো গুনে গুনে এগোয়, আর এখানে এসে দুটি গোনে। পঞ্চম গুণ হলো আমানত সততা ও বিশ্বস্ততার সঙ্গে আদায় করা, ষষ্ঠ গুণ অঙ্গীকার পূরণ করা। কুরতুবী তাঁর একটি টীকার শুরুতে এই আয়াত আর ২৩:৯ আয়াত একসঙ্গে উদ্ধৃত করেন। হুবহু এই পাঁচটি আরবি শব্দ আবার আছে ৭০:৩২ আয়াতে। সূরা মাআরিজের সেই তালিকাও এর মতোই। ৭০:৩২ আয়াতের আলাদা প্রবন্ধ আছে। এখানে আলোচনা থাকবে ২৩:৮ আয়াতের নিচে তাফসীরকারেরা যা বলেছেন, তাতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "One Reader Heard a Singular",
          "bn": "এক কারীর একবচন পাঠ"
        },
        "p": [
          {
            "en": "Three of the commentators stop on a difference of recitation. At-Tabari reports that the readers of the great cities generally recite li-amanatihim, their trusts, in the plural, with one exception: Ibn Kathir read the word in the singular, amanah, so that it means their trust. Al-Qurtubi gives it in a line: the majority read the plural, and Ibn Kathir the singular. This Ibn Kathir is the Qur'an reader, one of the authorities of recitation, not the later commentator Ibn Kathir whose tafsir is quoted elsewhere in this article.",
            "bn": "তিনজন তাফসীরকার এখানে তিলাওয়াতের একটি পার্থক্যে থামেন। তাবারী জানান, বড় বড় শহরের কারীরা সাধারণভাবে পড়েন লি-আমানাতিহিম, অর্থাৎ বহুবচনে: তাদের আমানতসমূহ। ব্যতিক্রম একজন। ইবন কাসীর শব্দটি পড়েছেন একবচনে, আমানাহ, যার অর্থ দাঁড়ায় তাদের আমানত। কুরতুবী কথাটি এক লাইনে বলেন: অধিকাংশ পড়েন বহুবচনে, ইবন কাসীর একবচনে। মনে রাখা দরকার, এই ইবন কাসীর কুরআনের কারী, কিরাআতের এক ইমাম। এই প্রবন্ধে যাঁর তাফসীর অন্যত্র উদ্ধৃত হয়েছে, পরবর্তী যুগের সেই মুফাসসির ইবন কাসীর তিনি নন।"
          },
          {
            "en": "Al-Baghawi adds a reason for each side. Ibn Kathir read the singular both here and in Surat al-Ma'arij, he says, because of the word that follows, wa 'ahdihim, and their covenant, which is itself singular. The others read the plural, in keeping with 4:58: indeed, Allah commands you to render trusts to whom they are due. Al-Baghawi cites that verse as an-Nisa' 57, a difference in verse numbering; in the count used here it is 4:58. Each reading, on his account, follows a word beside it.",
            "bn": "বাগাভী দুই পক্ষেরই একটা কারণ দেখান। তাঁর কথায়, ইবন কাসীর এখানে আর সূরা মাআরিজে দুই জায়গাতেই একবচন পড়েছেন পরের শব্দটির কারণে। ওয়া আহদিহিম, আর তাদের অঙ্গীকার, শব্দটি নিজেই একবচন। অন্যরা পড়েছেন বহুবচনে, ৪:৫৮ আয়াতের সঙ্গে মিল রেখে: নিশ্চয়ই আল্লাহ তোমাদের নির্দেশ দিচ্ছেন আমানতসমূহ তাদের হকদারের কাছে পৌঁছে দিতে। বাগাভী আয়াতটিকে উল্লেখ করেন নিসা ৫৭ হিসেবে। এটা আয়াত গণনার পার্থক্য, এখানে ব্যবহৃত গণনায় আয়াতটি ৪:৫৮। তাঁর বিবরণে দুটি পাঠের প্রত্যেকটি পাশের কোনো শব্দের অনুসরণ করে।"
          },
          {
            "en": "At-Tabari states a preference. The correct reading in his view is the plural, because the authoritative body of readers, al-hujjah min al-qurra', agree upon it. Al-Qurtubi and al-Baghawi report the two readings and do not weigh them. Ma'arif al-Qur'an, working from the plural, draws a point from it: trusts are of many kinds, so the word is plural in order to include every sort, whether it concerns the rights of Allah or the rights of human beings. The sections that follow take those two kinds in turn.",
            "bn": "তাবারী এখানে নিজের পছন্দ জানান। তাঁর মতে সঠিক পাঠ বহুবচন, কারণ কারীদের মধ্যে যাঁদের কথা প্রমাণ হিসেবে গণ্য, আল-হুজ্জাহ মিনাল কুররা, তাঁরা সবাই এ পাঠে একমত। কুরতুবী আর বাগাভী দুটি পাঠ উল্লেখ করেন, কোনোটিকে প্রাধান্য দেন না। মাআরিফুল কুরআন বহুবচন ধরে এগোয় এবং তা থেকে একটা কথা বের করে। আমানত নানা রকমের, তাই শব্দটি বহুবচনে এসেছে, যাতে সব ধরনের আমানত এর ভেতরে পড়ে, তা আল্লাহর হকের সঙ্গে জড়িত হোক বা মানুষের হকের সঙ্গে। পরের অংশগুলো এই দুই ধরন একে একে দেখবে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Lord Places With Us",
          "bn": "রব যা আমাদের হাতে রাখেন"
        },
        "p": [
          {
            "en": "As-Sa'di says the verse is general, covering every trust that is a right of Allah and every trust that is a right of His servants. For the first kind he goes to 33:72: We offered the trust to the heavens, the earth and the mountains, and they declined to bear it and were afraid of it, but man bore it. From that verse he draws a rule. Everything Allah has made obligatory upon His servant is a trust, and the servant must keep it by carrying it out completely.",
            "bn": "সা'দী বলেন, আয়াতটি ব্যাপক। আল্লাহর হক যে আমানত, আর তাঁর বান্দাদের হক যে আমানত, সবই এর ভেতরে পড়ে। প্রথম ধরনের জন্য তিনি ৩৩:৭২ আয়াতে যান: আমি আমানত পেশ করেছিলাম আসমান, জমিন ও পাহাড়ের সামনে, তারা তা বহন করতে অস্বীকার করল এবং ভয় পেল, আর মানুষ তা বহন করল। এই আয়াত থেকে তিনি একটি নিয়ম টানেন। আল্লাহ বান্দার উপর যা কিছু ফরজ করেছেন, সবই আমানত। পুরোপুরি পালন করেই বান্দাকে সেটা হেফাজত করতে হয়।"
          },
          {
            "en": "Al-Baghawi says the trusts differ. Some lie between Allah and the servant, such as prayer, fasting and the acts of worship He made obligatory upon him. Ma'arif al-Qur'an widens the same category further. Looking after the trust that relates to the rights of Allah, it says, means performing scrupulously every injunction and duty the law makes obligatory, and also abstaining from what has been forbidden or declared undesirable. On this account a trust is kept not only by what a person does, but by what he leaves alone.",
            "bn": "বাগাভী বলেন, আমানত এক রকম নয়। কিছু আমানত আল্লাহ আর বান্দার মাঝখানে, যেমন নামাজ, রোজা আর সেসব ইবাদত, যা তিনি বান্দার উপর ফরজ করেছেন। মাআরিফুল কুরআন এই ধরনটিকে আরেক দিকে বাড়িয়ে দেয়। তার মতে আল্লাহর হকের আমানত রক্ষা মানে শরীয়তের সব ফরজ হুকুম ও দায়িত্ব যত্নের সঙ্গে পালন করা। সেই সঙ্গে যা নিষিদ্ধ বা অপছন্দনীয় ঘোষিত, তা থেকে দূরে থাকাও এর অংশ। এ হিসাবে আমানত রক্ষা হয় শুধু কাজ করে নয়, কিছু কাজ ছেড়ে দিয়েও।"
          }
        ]
      },
      {
        "h": {
          "en": "Deposits, Secrets and Agreed Hours",
          "bn": "গচ্ছিত মাল, গোপন কথা, চুক্তির সময়"
        },
        "p": [
          {
            "en": "The second kind runs between people. Ibn Kathir explains it through conduct: when they are entrusted with something they do not betray it, but render it to those it belongs to. At-Tabari speaks of the trusts with which they were entrusted, and the Muyassar of everything they were entrusted with. In none of these glosses is the trust theirs by ownership. It is called their trust because it was placed in their hands, and it is kept by being returned whole to its owner.",
            "bn": "দ্বিতীয় ধরনের আমানত মানুষে মানুষে। ইবন কাসীর এটা বোঝান আচরণ দিয়ে: তাদের কাছে কিছু আমানত রাখা হলে তারা খেয়ানত করে না, বরং যার জিনিস তার কাছে পৌঁছে দেয়। তাবারী বলেন সেই আমানতের কথা, যা তাদের কাছে রাখা হয়েছে। মুয়াসসার বলে, তাদের কাছে যা কিছু আমানত রাখা হয়েছে, তার সবকিছুর কথা। কোনো ব্যাখ্যাতেই আমানতটা তাদের মালিকানার জিনিস নয়। তাদের আমানত বলা হচ্ছে, কারণ সেটা তাদের হাতে রাখা হয়েছে। আর তা রক্ষা হয় মালিকের কাছে অক্ষত ফিরিয়ে দিয়ে।"
          },
          {
            "en": "As-Sa'di names examples: trusts of wealth and of secrets, and the like. The servant, he says, must attend to both matters and render both trusts, the one owed to Allah and the one owed to people, and he cites 4:58 on rendering trusts to whom they are due. Al-Baghawi's examples between servants are deposits, al-wada'i', and a second word, al-sana'i', which he gives without explaining. He ends with a single obligation: the servant must fulfil every one of them.",
            "bn": "সা'দী উদাহরণ দেন: সম্পদের আমানত, গোপন কথার আমানত, আর এ ধরনের আরও কিছু। তাঁর কথায়, বান্দাকে দুই দিকেরই খেয়াল রাখতে হবে এবং দুই আমানতই আদায় করতে হবে, আল্লাহর প্রাপ্য আমানত আর মানুষের প্রাপ্য আমানত। এখানে তিনি ৪:৫৮ আয়াত উদ্ধৃত করেন, যেখানে আমানত হকদারের কাছে পৌঁছে দেওয়ার হুকুম। বাগাভীর উদাহরণ গচ্ছিত মাল, আল-ওয়াদাই, আর আরেকটি শব্দ, আস-সানাই, যার ব্যাখ্যা তিনি দেন না। শেষে তিনি একটি দায়ই বলেন: এর প্রতিটি পূরণ করা বান্দার কর্তব্য।"
          },
          {
            "en": "Ma'arif al-Qur'an says the human trusts take numerous forms, and gives three. The best known is goods held in custody, which must be returned promptly to the owner when he asks for them. Information received in confidence is also a trust, and revealing it to anyone without the permission of the person who gave it is a breach. Third, the terms agreed between employer and employee, the work, the time it takes and the wage, bind both parties, and a violation by either side is a breach of trust.",
            "bn": "মাআরিফুল কুরআন বলে, মানুষের হকের আমানত অনেক রূপে আসে, আর সে তিনটি উদাহরণ দেয়। সবচেয়ে পরিচিত হলো কারও হেফাজতে রাখা মাল। মালিক চাইলেই তা দেরি না করে ফেরত দিতে হবে। বিশ্বাস করে বলা কথাও আমানত। যিনি বলেছেন, তাঁর অনুমতি ছাড়া কাউকে তা জানিয়ে দেওয়া খেয়ানত। তৃতীয়টি মালিক আর কর্মচারীর মাঝে ঠিক হওয়া শর্ত: কী কাজ, কতটা সময়, কত মজুরি। এই শর্ত দুই পক্ষকেই বাঁধে, আর যে পক্ষই তা ভাঙুক, সেটা আমানতের খেয়ানত।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Covenant Is a Trust",
          "bn": "প্রতিটি অঙ্গীকারই আমানত"
        },
        "p": [
          {
            "en": "Al-Qurtubi takes the two nouns together. Trust and covenant, he says, gather everything a person carries of the affairs of his religion and his world, in word and in deed. That takes in how one lives among people, the appointments one makes, al-mawa'id, and more besides, and the aim in all of it is to keep it and carry it out. A meeting time agreed with a friend falls under the verse as surely as a sum of money held for him.",
            "bn": "কুরতুবী দুটি শব্দ একসঙ্গে ধরেন। তাঁর কথায়, আমানত আর অঙ্গীকার মিলে মানুষ তার দ্বীন ও দুনিয়ার যত বিষয় বহন করে, কথায় ও কাজে, তার সবকিছুকে জড়ো করে। মানুষের সঙ্গে চলাফেরা, সময় দিয়ে করা কথা, আল-মাওয়াঈদ, আর আরও অনেক কিছু এর ভেতরে পড়ে। সবখানে লক্ষ্য একটাই: হেফাজত করা এবং পালন করা। বন্ধুর সঙ্গে ঠিক করা দেখা করার সময় তাই এই আয়াতের ভেতরে পড়ে, ঠিক যেমন তার হয়ে রাখা টাকাও পড়ে।"
          },
          {
            "en": "Then he ranks the two. Trust is the more general word, and every covenant is a trust in whatever has gone before it of word, deed or belief. In his ordering the covenant sits inside the trust. A pledge given is one kind of thing placed in a person's keeping, to be guarded like the rest. At-Tabari's gloss on 'ahd here is narrower in scope: their covenant is the contracts they made with people. He does not, under this verse, extend it to a covenant with Allah.",
            "bn": "তারপর তিনি দুটির মধ্যে স্তর ঠিক করেন। আমানত বেশি ব্যাপক শব্দ। যেখানে আগে থেকে কোনো কথা, কাজ বা বিশ্বাস জড়িয়ে আছে, সেখানে প্রতিটি অঙ্গীকারই আমানত। তাঁর বিন্যাসে অঙ্গীকার আমানতের ভেতরের একটি অংশ। দেওয়া কথাও মানুষের কাছে রাখা এক রকম জিনিস, বাকি সবকিছুর মতো যার হেফাজত করতে হয়। এই আয়াতে তাবারীর ব্যাখ্যা তুলনায় সংকীর্ণ। তাঁর মতে তাদের অঙ্গীকার মানে মানুষের সঙ্গে তারা যেসব চুক্তি করেছে। এই আয়াতের আলোচনায় তিনি এটাকে আল্লাহর সঙ্গে অঙ্গীকার পর্যন্ত টানেন না।"
          },
          {
            "en": "As-Sa'di does. The covenant, he says, includes the covenant between them and their Lord and that between them and His servants. He defines it as the commitments and contracts a servant takes upon himself, and draws two consequences: he must observe them and fulfil them, and it is forbidden to him to fall short in them or neglect them. So the glosses differ in reach. At-Tabari keeps the covenant of this verse among people, while as-Sa'di and al-Qurtubi read it across the whole of a person's obligations.",
            "bn": "সা'দী তা টানেন। তাঁর কথায়, অঙ্গীকারের ভেতরে পড়ে বান্দা ও তার রবের মাঝখানের অঙ্গীকার, আবার বান্দা ও আল্লাহর অন্য বান্দাদের মাঝখানের অঙ্গীকারও। তিনি এর সংজ্ঞা দেন এভাবে: বান্দা নিজের উপর যেসব দায় ও চুক্তি চাপিয়ে নেয়। তা থেকে দুটি ফল টানেন। বান্দাকে সেগুলো খেয়াল রেখে পূরণ করতে হবে, আর সেগুলোতে ত্রুটি করা বা অবহেলা করা তার জন্য হারাম। তাই এখানে ব্যাখ্যাগুলোর পরিধি এক নয়। তাবারী এই আয়াতের অঙ্গীকারকে মানুষের মধ্যেই রাখেন। সা'দী ও কুরতুবী একে মানুষের সব দায়ের উপর ছড়িয়ে পড়েন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Contract, Then a Promise",
          "bn": "চুক্তি, তারপর ওয়াদা"
        },
        "p": [
          {
            "en": "Ibn Kathir uses two verbs for the covenant: when they pledge, 'ahadu, or contract, 'aqadu, they fulfil it. Ma'arif al-Qur'an separates the same ground into two connotations. The first is a covenant between two parties that specifies the duties and obligations of each and binds them both. A breach of it by either party, it says, is fraud and deceit, and is therefore forbidden. Here the word covers the agreements a person makes in trade, work and every exchange with another.",
            "bn": "অঙ্গীকার বোঝাতে ইবন কাসীর দুটি ক্রিয়া ব্যবহার করেন: যখন তারা অঙ্গীকার করে, আহাদূ, কিংবা চুক্তি করে, আকাদূ, তখন তা পূরণ করে। মাআরিফুল কুরআন একই বিষয়কে দুটি অর্থে ভাগ করে। প্রথমটি দুই পক্ষের মধ্যে অঙ্গীকার, যাতে প্রত্যেকের দায়িত্ব ও কর্তব্য ঠিক করা থাকে এবং যা দুজনকেই বাঁধে। মাআরিফুলের কথায়, যে পক্ষই তা ভাঙুক, সেটা প্রতারণা ও ধোঁকা, তাই হারাম। এ অর্থে শব্দটির ভেতরে পড়ে ব্যবসা, কাজ আর অন্যের সঙ্গে প্রতিটি লেনদেনে করা সব চুক্তি।"
          },
          {
            "en": "The second is one-sided: a person voluntarily promises to give something to someone, or undertakes to do some job. This is a promise, wa'dah, and Ma'arif says its fulfilment too is obligatory under the Shari'ah. It cites a brief narration on promises, without naming a source or a grading, so it is not quoted here. Its ruling stands on its own: the one who promised is morally bound to keep it, and failing to do so is a sin unless he has a religious ground for being unable to.",
            "bn": "দ্বিতীয়টি একতরফা। কেউ নিজে থেকে কাউকে কিছু দেওয়ার ওয়াদা করে, কিংবা কোনো কাজ করে দেওয়ার দায়িত্ব নেয়। একে বলে ওয়াদা। মাআরিফুল বলে, শরীয়তের দৃষ্টিতে এটা পূরণ করাও ওয়াজিব। এখানে সে ওয়াদা বিষয়ে একটি সংক্ষিপ্ত বর্ণনা আনে, কিন্তু সূত্র বা মান উল্লেখ করে না, তাই সেটা এখানে উদ্ধৃত হলো না। তার বিধানটি নিজেই দাঁড়িয়ে আছে: যে ওয়াদা করেছে, নৈতিকভাবে তা রক্ষা করতে সে বাধ্য। শরীয়তসম্মত কোনো কারণে অক্ষম না হলে ওয়াদা ভাঙা গুনাহ।"
          },
          {
            "en": "The distinction shows how far the verse reaches. A contract has two parties bound; a promise may be a sentence spoken in passing. Ma'arif places both under 'ahd, and al-Qurtubi's word al-mawa'id, appointments and promised times, points the same way. On these readings the believer of 23:8 keeps not only the agreements others could hold him to, but also the words nobody could ever enforce, the ones only he and his Lord remember he gave.",
            "bn": "এই পার্থক্য দেখায়, আয়াতটি কতদূর পৌঁছায়। চুক্তিতে দুই পক্ষই বাঁধা থাকে। আর ওয়াদা হয়তো চলতে চলতে বলা একটা বাক্যমাত্র। মাআরিফুল দুটিকেই আহদের ভেতরে রাখে। কুরতুবীর শব্দ আল-মাওয়াঈদ, অর্থাৎ ঠিক করা সময় ও দেওয়া কথা, একই দিকে ইঙ্গিত করে। এভাবে পড়লে ২৩:৮ আয়াতের মুমিন শুধু সেসব চুক্তিই রক্ষা করে না, যা নিয়ে অন্যরা তাকে ধরতে পারে। সেসব কথাও রক্ষা করে, যা কেউ কখনো আদায় করে নিতে পারবে না, যে কথা দেওয়ার খবর শুধু সে আর তার রব জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Attentive, Not Only Honest",
          "bn": "শুধু সৎ নয়, সজাগও"
        },
        "p": [
          {
            "en": "The verse ends on ra'un, and the commentators unpack it with words of guarding. At-Tabari says it means hafizun, guardians, who do not let things go to waste but fulfil all of it. Al-Baghawi also gives hafizun: they guard what they were entrusted with and the contracts they made with people, and they see the fulfilment through. The Muyassar splits the gloss across the two nouns. They are guardians, hafizun, of all they were entrusted with, and fulfillers, mufun, of all their covenants.",
            "bn": "আয়াত শেষ হয় রাউন শব্দে, আর তাফসীরকারেরা একে খোলেন হেফাজতের শব্দ দিয়ে। তাবারী বলেন, এর অর্থ হাফিযূন, রক্ষাকারী। তারা কিছু নষ্ট হতে দেয় না, বরং সবটাই পূরণ করে। বাগাভীও বলেন হাফিযূন: তাদের কাছে যা আমানত রাখা হয়েছে আর মানুষের সঙ্গে যেসব চুক্তি তারা করেছে, তা তারা রক্ষা করে এবং শেষ পর্যন্ত পূরণ করে। মুয়াসসার ব্যাখ্যাটি দুই শব্দে ভাগ করে দেয়। আমানতের বেলায় তারা হাফিযূন, যা কিছু তাদের কাছে রাখা হয়েছে তার রক্ষক। অঙ্গীকারের বেলায় তারা মূফূন, সব অঙ্গীকারের পূর্ণকারী।"
          },
          {
            "en": "As-Sa'di uses four words in a row: mura'un, attending to them; dabitun, keeping a firm and exact hold on them; hafizun, guarding them; and harisun, eager to carry them out and put them into effect. Ma'arif al-Qur'an renders the phrase as those who honestly look after their trusts and covenant. Ibn Kathir, by contrast, defines the keeping through what it refuses: they do not betray. Together the glosses describe steady care, not a single honest moment. A fuller unpacking of the same word, from at-Tabari on 70:32, is in that verse's article.",
            "bn": "সা'দী পরপর চারটি শব্দ ব্যবহার করেন: মুরাউন, সেগুলোর খেয়াল রাখে; দাবিতূন, শক্ত ও নিখুঁতভাবে আঁকড়ে রাখে; হাফিযূন, হেফাজত করে; আর হারীসূন, সেগুলো পালন ও বাস্তবায়নে আগ্রহী। মাআরিফুল কুরআন বাক্যটির অর্থ করে: যারা সততার সঙ্গে নিজেদের আমানত ও অঙ্গীকারের দেখাশোনা করে। ইবন কাসীর এর বিপরীতে রক্ষা করাকে বোঝান যা থেকে তারা বিরত থাকে তা দিয়ে: তারা খেয়ানত করে না। সব ব্যাখ্যা মিলে যে ছবি দাঁড়ায়, তা একবারের সততা নয়, টানা যত্ন। একই শব্দের আরও বিস্তারিত ব্যাখ্যা, ৭০:৩২ আয়াতে তাবারীর কাছ থেকে, সে আয়াতের প্রবন্ধে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hypocrite's Signs Turned Round",
          "bn": "মুনাফিকের আলামত, উল্টো দিক থেকে"
        },
        "p": [
          {
            "en": "Ibn Kathir closes with a contrast. The people of this verse, he says, are not like the hypocrites, about whom the Messenger of Allah ﷺ spoke. The wording he gives is in Sahih al-Bukhari (33), from Abu Hurayrah: The Prophet ﷺ said, \"The signs of a hypocrite are three: 1. Whenever he speaks, he tells a lie. 2. Whenever he promises, he always breaks it (his promise). 3. If you trust him, he proves to be dishonest. (If you keep something as a trust with him, he will not return it.)\"",
            "bn": "ইবন কাসীর শেষ করেন একটি তুলনা দিয়ে। তিনি বলেন, এই আয়াতের মানুষেরা মুনাফিকদের মতো নয়, যাদের সম্পর্কে আল্লাহর রাসূল ﷺ কথা বলেছেন। তিনি যে শব্দে হাদিসটি আনেন, তা সহীহ বুখারীতে আছে (৩৩), আবু হুরায়রা (রাঃ) থেকে। নবী ﷺ বলেছেন: \"মুনাফিকের আলামত তিনটি। ১. যখন কথা বলে, মিথ্যা বলে। ২. যখন ওয়াদা করে, তা ভঙ্গ করে। ৩. তাকে বিশ্বাস করলে সে খেয়ানত করে। (তার কাছে কিছু আমানত রাখলে সে তা ফেরত দেয় না।)\""
          },
          {
            "en": "This is a general narration, brought as a contrast, and not attached to the verse as the occasion of its revelation; none of the commentaries fetched for 23:8 gives an occasion. Two of its three signs are the two nouns of this verse in the negative: the promise broken and the trust betrayed. A fuller form, al-Bukhari's four-trait narration from 'Abdullah ibn 'Amr, is quoted in the articles on 16:94 and 70:32 and is not repeated here. Ibn Kathir brings no other hadith on this verse.",
            "bn": "এটি একটি সাধারণ বর্ণনা, তুলনা হিসেবে আনা। আয়াত নাজিলের উপলক্ষ হিসেবে এটি এই আয়াতের সঙ্গে যুক্ত নয়। ২৩:৮ আয়াতের যত তাফসীর দেখা হয়েছে, তার কোনোটিই নাজিলের কোনো উপলক্ষ উল্লেখ করে না। হাদিসের তিনটি আলামতের দুটি এই আয়াতের দুই শব্দেরই উল্টো রূপ: ভাঙা ওয়াদা আর খেয়ানত করা আমানত। আবদুল্লাহ ইবন আমর (রাঃ) থেকে বুখারীর চার স্বভাবের যে পূর্ণাঙ্গ বর্ণনা, তা ১৬:৯৪ ও ৭০:৩২ আয়াতের প্রবন্ধে উদ্ধৃত আছে, এখানে আর আনা হলো না। এই আয়াতে ইবন কাসীর আর কোনো হাদিস আনেন না।"
          },
          {
            "en": "The contrast should be read in the right direction. The verse describes what the text describes: a quality of the believers who succeed, with its opposite named so that it can be recognised and avoided. It licenses nothing against any living person or community. It gives no one the right to call another person a hypocrite over a late payment or a forgotten appointment. The signs are a mirror. Each reader holds them up to his own promises and his own trusts, and to no one else's.",
            "bn": "তুলনাটা পড়তে হবে ঠিক দিক থেকে। আয়াতটি যা বর্ণনা করে, তা-ই বর্ণনা করে: সফল মুমিনদের একটি গুণ, আর তার উল্টোটার নাম, যাতে তা চেনা যায় এবং তা থেকে বাঁচা যায়। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। দেরিতে পাওনা শোধ বা ভুলে যাওয়া সাক্ষাতের জন্য অন্য কাউকে মুনাফিক বলার অধিকার এটি কাউকে দেয় না। আলামতগুলো আয়না। প্রত্যেক পাঠক তা ধরবেন নিজের ওয়াদা আর নিজের আমানতের সামনে, অন্য কারও নয়।"
          }
        ]
      }
    ]
  },
  "23:10": {
    "sections": [
      {
        "h": {
          "en": "Three Words Closing a List",
          "bn": "তিন শব্দে তালিকার ইতি"
        },
        "p": [
          {
            "en": "Ula'ika humu l-warithun: those are the inheritors. In Arabic the verse is three words, as short as the verse that opened the passage, qad aflaha l-mu'minun, the believers have succeeded (23:1), which is also three. Between those two short verses stands the list of what the believers do. This verse adds no new quality to it. It turns round, points back over everything said so far, and gives the people of that list a name they have not yet been given.",
            "bn": "উলাইকা হুমুল ওয়ারিসূন: তারাই উত্তরাধিকারী। আরবিতে আয়াতটি তিনটি শব্দের। এ অংশের প্রথম আয়াত কাদ আফলাহাল মুমিনূন, মুমিনরা সফল হয়ে গেছে (২৩:১), সেটিও তিনটি শব্দের। এই দুই ছোট আয়াতের মাঝখানে দাঁড়িয়ে আছে মুমিনদের আমলের তালিকা। এ আয়াত তালিকায় নতুন কোনো গুণ যোগ করে না। বরং ঘুরে দাঁড়িয়ে এতক্ষণ যা বলা হলো সবকিছুর দিকে ইশারা করে, আর তালিকার মানুষদের এমন এক নাম দেয় যা আগে দেওয়া হয়নি।"
          },
          {
            "en": "The next verse names the estate, al-Firdaws, and the article on 23:11 sets out what the commentators make of it and of why a reward should be called an inheritance. That ground is not walked again here. This article stays with the three words themselves: whom the word those points to, what the list it points over asks of a reader, and the few things said on this verse that the article on 23:11 did not tell.",
            "bn": "পরের আয়াতে সম্পদটির নাম আসে, আল-ফিরদাউস। তাফসীরকারেরা তা নিয়ে কী বলেন, আর পুরস্কারকে উত্তরাধিকার বলা হলো কেন, সে আলোচনা আছে ২৩:১১-এর প্রবন্ধে। সে পথে এখানে আর হাঁটা হবে না। এ প্রবন্ধ থাকবে এই তিনটি শব্দের সঙ্গেই। 'তারাই' কাদের দিকে ইশারা করে, যে তালিকার উপর দিয়ে ইশারাটা যায় তা পাঠকের কাছে কী চায়, আর এ আয়াত নিয়ে এমন কয়েকটি কথা যা ২৩:১১-এর প্রবন্ধে আসেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Pointer Lands",
          "bn": "ইশারা গিয়ে থামে যেখানে"
        },
        "p": [
          {
            "en": "Ula'ika is a pointing word, and the commentators agree on where it points: back down the list. They differ only in the word each chooses for what it reaches. As-Sa'di glosses it as those described by those qualities. Al-Baghawi says the people of this description. Neither names a group or a lineage; both name a set of traits. On their reading the verse awards its title to a portrait, and anyone who comes to match the portrait is covered by it.",
            "bn": "উলাইকা ইশারার শব্দ। কোন দিকে ইশারা, তা নিয়ে তাফসীরকারেরা একমত: তালিকার দিকে, পেছনে। পার্থক্য শুধু এতে, ইশারা যা ছোঁয় তাকে কে কোন শব্দে বলেন। সা'দী ব্যাখ্যা করেন: ওই গুণাবলিতে যাদের বর্ণনা দেওয়া হয়েছে। বাগাভী বলেন: এই বর্ণনার মানুষেরা। কেউই কোনো দল বা বংশের নাম নেন না, দুজনেই বলেন কিছু বৈশিষ্ট্যের কথা। তাঁদের পাঠে আয়াতটি উপাধি দেয় একটা ছবিকে। যে-ই সে ছবির সঙ্গে মিলে যায়, উপাধিটা তার।"
          },
          {
            "en": "Al-Qurtubi puts it as action: whoever acts on what is mentioned in these verses, they are the inheritors. His whoever leaves the door open to anyone at all, and his acts makes the qualities things done, not merely admired. The Muyassar reads it the other way round, from the opening word of the surah: these believers are the ones who inherit the Garden. One commentator looks at the deeds, another at the faith they come from, and the list itself holds both.",
            "bn": "কুরতুবী একে বলেন আমলের ভাষায়: এ আয়াতগুলোতে যা বলা হয়েছে, যে তা আমল করে, তারাই উত্তরাধিকারী। তাঁর 'যে' শব্দটি দরজা খুলে রাখে যে কারও জন্য, আর 'আমল করে' কথাটি গুণগুলোকে শুধু প্রশংসার বিষয় না রেখে করার কাজ বানিয়ে দেয়। মুয়াসসার পড়ে উল্টো দিক থেকে, সূরার প্রথম শব্দ ধরে: এই মুমিনরাই জান্নাতের উত্তরাধিকারী। একজনের নজর আমলে, আরেকজনের নজর সেই ঈমানে যেখান থেকে আমল আসে। আর তালিকা নিজেই দুটোকে ধারণ করে।"
          },
          {
            "en": "At-Tabari's gloss puts two times into one sentence: these, whose description in this world is this, are the inheritors on the Day of Resurrection. The description belongs to now, and the estate to later. The name heirs is given in the present, to people still living, while what they inherit waits beyond death. That gap between the naming and the receiving is where the whole of the list has to be lived, and where it can still be kept or let go.",
            "bn": "তাবারীর ব্যাখ্যা একটি বাক্যে দুটি সময় ধরে রাখে: দুনিয়ায় যাদের বর্ণনা এই, কিয়ামতের দিন তারাই উত্তরাধিকারী। বর্ণনাটা এখনকার, সম্পদটা পরের। উত্তরাধিকারী নামটা দেওয়া হচ্ছে বর্তমানে, জীবিত মানুষদের। আর তারা যা পাবে, তা অপেক্ষা করছে মৃত্যুর ওপারে। নাম পাওয়া আর সম্পদ হাতে পাওয়ার মাঝখানের এই ফাঁকেই গোটা তালিকা মেনে চলতে হয়। এখানেই তা ধরে রাখা যায়, আবার হাতছাড়াও হতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Frame, Two Endings",
          "bn": "একই গড়ন, দুই পরিণাম"
        },
        "p": [
          {
            "en": "The list has used this frame once already. Of whoever seeks beyond the bounds that 23:6 sets, it says fa-ula'ika humu l-'adun, then those are the transgressors (23:7); 23:6 and its closing clause have their own article. The construction is the same: those, then hum, then a noun naming a kind of person. Once it names those who step outside the description, and once, at the close, those who keep it to the end.",
            "bn": "এই গড়ন তালিকায় আগে একবার এসেছে। ২৩:৬ যে সীমা টেনে দেয়, তার বাইরে যে কিছু খোঁজে, তার সম্পর্কে বলা হয়েছে: ফাউলাইকা হুমুল আদূন, তবে তারাই সীমালঙ্ঘনকারী (২৩:৭)। ২৩:৬ আর তার শেষ বাক্য নিয়ে আলাদা প্রবন্ধ আছে। বাক্যের গঠন হুবহু এক: উলাইকা, তারপর হুম, তারপর এক ধরনের মানুষের নাম। একবার তা চিনিয়ে দেয় যারা বর্ণনার বাইরে পা রাখে তাদের, আর শেষে একবার, যারা শেষ পর্যন্ত বর্ণনাটা ধরে রাখে তাদের।"
          },
          {
            "en": "Both verdicts fall on a description, not on a name. Whoever seeks beyond: those are the transgressors. Whoever bears these qualities: those are the heirs. The sentence is the same, and what fills it depends on what a person does. Ma'arif al-Qur'an, on 23:10 and 23:11 together, counts seven qualities in the list before the heirs are named. Read this way, the passage sets two doors at the end of one corridor and leaves the reader to see which he is walking towards.",
            "bn": "দুটি রায়ই পড়ে একটি বর্ণনার উপর, কোনো নামের উপর নয়। যে সীমার বাইরে খোঁজে, সে সীমালঙ্ঘনকারী। যার মধ্যে এই গুণগুলো আছে, সে উত্তরাধিকারী। বাক্য একই, তাতে কী বসবে তা নির্ভর করে মানুষের আমলের উপর। মাআরিফুল কুরআন ২৩:১০ ও ২৩:১১ একসঙ্গে আলোচনা করে জানায়, উত্তরাধিকারীদের নাম আসার আগে তালিকায় সাতটি গুণ গোনা যায়। এভাবে পড়লে অংশটি একই করিডোরের শেষে দুটি দরজা বসিয়ে দেয়। পাঠক কোনটির দিকে হাঁটছে, তা দেখার ভার তার নিজের।"
          }
        ]
      },
      {
        "h": {
          "en": "Zakah Named in a Makkan Surah",
          "bn": "মক্কী সূরায় যাকাতের উল্লেখ"
        },
        "p": [
          {
            "en": "Among the qualities those reaches back over is 23:4: wa-lladhina hum li-z-zakati fa'ilun, and they who are observant of zakah. Ibn Kathir, in the English abridgment that treats 23:1 to 23:10 as one passage, raises a question of timing. Most commentators, he says, take this to be the zakah paid on wealth, even though the verse was revealed in Makkah and zakah was ordained in Madinah in the second year after the Hijrah. How can a Makkan verse praise a duty not yet fixed?",
            "bn": "'তারাই' যে গুণগুলোর দিকে ফিরে তাকায়, তার একটি ২৩:৪: ওয়াল্লাযীনা হুম লিয যাকাতি ফাইলূন, আর যারা যাকাত দানে সক্রিয়। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ ২৩:১ থেকে ২৩:১০ পর্যন্ত একটি অংশ হিসেবে আলোচনা করে। সেখানে তিনি সময়ের একটি প্রশ্ন তোলেন। তিনি বলেন, বেশিরভাগ তাফসীরকার একে সম্পদের যাকাত ধরেছেন, অথচ আয়াতটি নাযিল হয়েছে মক্কায়, আর যাকাত ফরজ হয়েছে মদীনায়, হিজরতের দ্বিতীয় বছরে। যে দায়িত্ব তখনো নির্দিষ্ট হয়নি, মক্কার আয়াত তার প্রশংসা করে কীভাবে?"
          },
          {
            "en": "His answer is that what was instituted in Madinah was zakah with its minimum thresholds and fixed amounts, while the basic principle of giving had already been enjoined in Makkah. He points to 6:141, from another Makkan surah: pay its due on the day of its harvest. Then he opens a second meaning. Zakah here could be the purification of the soul from shirk and filth, as in 91:9 and 91:10: he has succeeded who purifies it, and he has failed who corrupts it.",
            "bn": "তাঁর জবাব হলো, মদীনায় যা প্রতিষ্ঠিত হয়েছিল তা যাকাতের নিসাব আর নির্দিষ্ট পরিমাণের বিধান। দান করার মূল নীতি মক্কাতেই দেওয়া হয়েছিল। প্রমাণ হিসেবে তিনি আরেকটি মক্কী সূরার আয়াত ৬:১৪১ দেখান: ফসল কাটার দিন তার হক আদায় করো। এরপর তিনি দ্বিতীয় একটি অর্থের দরজা খোলেন। এখানে যাকাত মানে হতে পারে শিরক আর নোংরামি থেকে আত্মার পবিত্রতা, যেমন ৯১:৯ ও ৯১:১০-এ: সে সফল, যে তাকে পবিত্র করল, আর সে ব্যর্থ, যে তাকে কলুষিত করল।"
          },
          {
            "en": "He then allows that both may be meant, purifying the soul and purifying wealth, because cleansing wealth is part of cleansing the soul, and the true believer attends to both. He ends: and Allah knows best. The article on 23:1 to 23:3 notes his pairing of this verse with 91:9. Here the point is the reach of the word. Fa'ilun, the doers, asks for zakah done, and in his third reading the doing covers the purse and the self together.",
            "bn": "এরপর তিনি বলেন, দুটো অর্থই উদ্দেশ্য হতে পারে, আত্মার পবিত্রতা আর সম্পদের পবিত্রতা। কারণ সম্পদ পবিত্র করা আত্মা পবিত্র করারই অংশ, আর খাঁটি মুমিন দুদিকেই নজর রাখে। শেষে তিনি বলেন: আল্লাহই ভালো জানেন। ৯১:৯-এর সঙ্গে এ আয়াতকে তাঁর মিলিয়ে পড়ার কথা ২৩:১ থেকে ২৩:৩-এর প্রবন্ধে আছে। এখানে দেখার বিষয় শব্দটির বিস্তার। ফাইলূন, যারা করে, শব্দটি চায় যাকাত বাস্তবে আদায় হোক। আর তাঁর তৃতীয় পাঠে সে আদায় থলি আর আত্মা দুটোকেই ছুঁয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Guarding the Body, Guarding the Hours",
          "bn": "দেহের পাহারা, সময়ের পাহারা"
        },
        "p": [
          {
            "en": "Two more qualities share a root. 23:5 reads wa-lladhina hum li-furujihim hafizun, and they who guard their private parts; 23:9 reads wa-lladhina hum 'ala salawatihim yuhafizun, and they who carefully maintain their prayers. Hafizun and yuhafizun both come from h-f-z, to guard. Ibn Kathir explains the first: they protect their private parts from what is unlawful, do not do what Allah has forbidden, and approach no one but those Allah has made permissible to them. The bounds themselves belong to 23:6.",
            "bn": "আরও দুটি গুণ একই ধাতু থেকে এসেছে। ২৩:৫: ওয়াল্লাযীনা হুম লিফুরূজিহিম হাফিযূন, যারা নিজেদের লজ্জাস্থান হেফাজত করে। ২৩:৯: ওয়াল্লাযীনা হুম আলা সালাওয়াতিহিম ইউহাফিযূন, যারা নিজেদের নামাযের ব্যাপারে যত্নবান। হাফিযূন আর ইউহাফিযূন দুটোই এসেছে হ-ফ-য ধাতু থেকে, যার অর্থ পাহারা দেওয়া। প্রথমটির ব্যাখ্যায় ইবন কাসীর বলেন: তারা লজ্জাস্থানকে হারাম থেকে রক্ষা করে, আল্লাহ যা নিষেধ করেছেন তা করে না, আর আল্লাহ যাদের হালাল করেছেন তারা ছাড়া কারও কাছে যায় না। সীমার বিস্তারিত আলোচনা ২৩:৬-এর।"
          },
          {
            "en": "On 23:9 Ibn Kathir says they persistently offer their prayers at their appointed times, and he brings a question that 'Abdullah ibn Mas'ud (RA) put to the Prophet ﷺ, recorded, he says, in the two Sahihs. It is a general narration about deeds, not one said about this verse. Set beside it, though, it shows where the guarding of 23:9 stands among the deeds Allah loves.",
            "bn": "২৩:৯ প্রসঙ্গে ইবন কাসীর বলেন, তারা নির্ধারিত সময়ে নিয়মিত নামায আদায় করে। সঙ্গে তিনি আনেন নবী ﷺ-কে করা আবদুল্লাহ ইবন মাসউদের (রাঃ) একটি প্রশ্ন, যা তাঁর ভাষায় দুই সহীহ গ্রন্থে আছে। এটি আমল নিয়ে একটি সাধারণ বর্ণনা, এ আয়াত প্রসঙ্গে বলা নয়। তবু পাশাপাশি রাখলে বোঝা যায়, আল্লাহর প্রিয় আমলগুলোর মধ্যে ২৩:৯-এর হেফাজতের জায়গা কোথায়।"
          },
          {
            "en": "Al-Bukhari's wording, from his Sahih (527): \"Narrated `Abdullah: I asked the Prophet (ﷺ) \"Which deed is the dearest to Allah?\" He replied, \"To offer the prayers at their early stated fixed times.\" I asked, \"What is the next (in goodness)?\" He replied, \"To be good and dutiful to your parents\" I again asked, \"What is the next (in goodness)?\" He replied, 'To participate in Jihad (religious fighting) in Allah's cause.\" `Abdullah added, \"I asked only that much and if I had asked more, the Prophet (ﷺ) would have told me more.\"\"",
            "bn": "বুখারীর সহীহ গ্রন্থের ভাষ্য (৫২৭): আবদুল্লাহ বলেন, আমি নবী ﷺ-কে জিজ্ঞেস করলাম, কোন আমল আল্লাহর কাছে সবচেয়ে প্রিয়? তিনি বললেন: \"সময়মতো নামায।\" আমি বললাম, তারপর কোনটি? তিনি বললেন: \"তারপর পিতামাতার সঙ্গে সদ্ব্যবহার।\" আমি বললাম, তারপর কোনটি? তিনি বললেন: \"আল্লাহর পথে জিহাদ।\" আবদুল্লাহ বলেন, তিনি আমাকে এগুলোই বলেছেন, আরও জানতে চাইলে আরও বলতেন। (আমাদের অনুবাদ)"
          }
        ]
      },
      {
        "h": {
          "en": "Two Dwellings and Two Families",
          "bn": "দুটি ঘর, দুটি পরিবার"
        },
        "p": [
          {
            "en": "At-Tabari, through Ibn Jurayj, carries Mujahid's explanation of this verse in a fuller form than the familiar one, and one clause in it is easy to pass over. The one among the people of the Garden inherits his own family and the family of another, and the dwelling of those who belong to the people of the Fire. So they have two dwellings in the Garden, and two families: fa-lahum manzilani fi l-jannati wa ahlani.",
            "bn": "তাবারী ইবন জুরাইজের সূত্রে এ আয়াত নিয়ে মুজাহিদের ব্যাখ্যার আরও পূর্ণ রূপ আনেন। তার একটি অংশ সহজেই চোখ এড়িয়ে যায়। জান্নাতবাসীদের মধ্যে যে আছে, সে উত্তরাধিকার পায় নিজের পরিবারের, অন্যের পরিবারেরও, আর জাহান্নামবাসীদের ঘরের। ফলে জান্নাতে তাদের থাকে দুটি ঘর আর দুটি পরিবার: ফালাহুম মানযিলানি ফিল জান্নাতি ওয়া আহলানি।"
          },
          {
            "en": "Ibn Jurayj then gives the same from Layth ibn Abi Sulaym, from Mujahid. These are Mujahid's own words of explanation, not a narration from the Prophet ﷺ, and he does not say more about who the second family is. Ibn Kathir, after quoting Mujahid, adds only that something similar is reported from Sa'id ibn Jubayr, and gives none of Sa'id's words. The article does not fill that silence in.",
            "bn": "এরপর ইবন জুরাইজ লাইস ইবন আবী সুলাইমের সূত্রে মুজাহিদ থেকে একই কথা আনেন। এগুলো মুজাহিদের নিজের ব্যাখ্যা, নবী ﷺ থেকে বর্ণিত কোনো হাদীস নয়। দ্বিতীয় পরিবারটি কারা, সে বিষয়ে তিনি আর কিছু বলেন না। মুজাহিদের কথা উদ্ধৃত করার পর ইবন কাসীর শুধু যোগ করেন, সাঈদ ইবন জুবাইর থেকেও এমন কথা বর্ণিত আছে। সাঈদের নিজের শব্দ তিনি দেন না। এ প্রবন্ধও সেই নীরবতা নিজে থেকে ভরাট করবে না।"
          },
          {
            "en": "Al-Baghawi adds a view he gives to some, without names: inheritance here means that their affair comes to rest in the Garden and they attain it, the way the affair of an estate comes to rest with the heir. It sits close to a reading al-Qurtubi also allows. On this view the word speaks less of whose place is taken than of where the believer's whole story finally settles.",
            "bn": "বাগাভী নাম ছাড়া কয়েকজনের একটি মত আনেন: এখানে উত্তরাধিকার মানে তাদের ব্যাপারটা শেষে গিয়ে জান্নাতে থামে আর তারা তা লাভ করে, যেমন মীরাসের ব্যাপারটা শেষে গিয়ে থামে উত্তরাধিকারীর হাতে। কুরতুবীও এর কাছাকাছি একটি পাঠ মেনে নেন। এ মত অনুযায়ী শব্দটি কার জায়গা কে নিল সে কথা যতটা বলে, তার চেয়ে বেশি বলে মুমিনের গোটা জীবনকাহিনি শেষে কোথায় গিয়ে থিতু হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Report Sworn Three Times",
          "bn": "তিনবার কসম করানো বর্ণনা"
        },
        "p": [
          {
            "en": "Ibn Kathir goes one step further. Having explained how the believers come by the share of others, he writes: rather, something more far-reaching than this, and cites Sahih Muslim, through Abu Burda from his father, Abu Musa (RA). The report concerns the Day of Resurrection, the forgiveness of Muslims, and the Jews and Christians in the Fire. Muslim records it (2767) in several wordings, and in one of them a narrator notes his own doubt over part of it.",
            "bn": "ইবন কাসীর আরও এক ধাপ এগোন। মুমিনরা কীভাবে অন্যদের অংশ পায় তা বোঝানোর পর তিনি লেখেন: বরং এর চেয়েও বড় কথা আছে। তারপর তিনি সহীহ মুসলিম থেকে আবু বুরদার সূত্রে তাঁর পিতা আবু মূসার (রাঃ) একটি বর্ণনা আনেন। বর্ণনাটির বিষয় কিয়ামতের দিন, মুসলিমদের ক্ষমা, আর জাহান্নামে ইহুদি ও খ্রিস্টানদের কথা। মুসলিম একে (২৭৬৭) কয়েকটি ভাষ্যে এনেছেন। তার একটিতে একজন বর্ণনাকারী নিজেই জানিয়েছেন, এর একটি অংশ নিয়ে তাঁর সংশয় আছে।"
          },
          {
            "en": "This article does not quote it. None of the commentaries read for this verse explains how it is to be understood, and a report on so grave a matter should not stand bare. One detail, though, Muslim records and Ibn Kathir keeps: 'Umar ibn 'Abd al-'Aziz made Abu Burda swear three times, by Allah besides whom there is no god, that his father had told it to him from the Messenger of Allah ﷺ, and he swore.",
            "bn": "এ প্রবন্ধ বর্ণনাটি উদ্ধৃত করছে না। এ আয়াতের জন্য যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই এর অর্থ কীভাবে বুঝতে হবে তা ব্যাখ্যা করেনি। আর এত গুরুতর বিষয়ের বর্ণনা ব্যাখ্যা ছাড়া একা দাঁড় করিয়ে রাখা উচিত নয়। তবে একটি খুঁটিনাটি মুসলিম লিপিবদ্ধ করেছেন, ইবন কাসীরও রেখেছেন। উমর ইবন আব্দুল আযীয আবু বুরদাকে তিনবার কসম করিয়েছিলেন, সেই আল্লাহর নামে যিনি ছাড়া কোনো ইলাহ নেই, যে তাঁর পিতা সত্যিই রাসূলুল্লাহ ﷺ থেকে এটি তাঁকে শুনিয়েছেন। তিনি কসম করেছিলেন।"
          },
          {
            "en": "A ruler who heard a weighty report about the Unseen neither waved it away nor passed it on lightly; he made the narrator stand behind it under oath. And this needs saying plainly. These reports, and the verse they are brought under, describe what Allah does on the Day of Resurrection, which no one sees now. They license nothing against any Jew, Christian or other person or community alive today, and they hand no Muslim a guarantee: the heirs are named by a description that each has still to live up to.",
            "bn": "অদৃশ্য জগৎ নিয়ে এমন ভারী বর্ণনা শুনে একজন শাসক তা উড়িয়েও দেননি, হালকাভাবে ছড়িয়েও দেননি। বর্ণনাকারীকে কসম খাইয়ে তার দায় নিতে বলেছেন। আর একটা কথা সোজাসুজি বলা দরকার। এসব বর্ণনা, আর যে আয়াতের অধীনে এগুলো আনা হয়েছে, বলছে কিয়ামতের দিন আল্লাহ কী করবেন, যা আজ কেউ দেখে না। আজকের কোনো জীবিত ইহুদি, খ্রিস্টান বা অন্য কোনো মানুষ ও সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো কিছুর অনুমতি দেয় না। কোনো মুসলিমকেও নিশ্চয়তা দেয় না। উত্তরাধিকারীদের চেনানো হয়েছে একটি বর্ণনা দিয়ে, যার মাপে প্রত্যেককে এখনো পৌঁছাতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Heirs Named Before the Estate",
          "bn": "সম্পদের আগেই উত্তরাধিকারী"
        },
        "p": [
          {
            "en": "Look at how the list names its people. Each quality is given as a word for the one who does it: fa'ilun, hafizun, ra'un, and at the end a present-tense verb, yuhafizun. Al-warithun, the inheritors, is the same kind of word. The verse does not say they will be made heirs one day; it calls them heirs now, as a description of who they are, while at-Tabari's gloss keeps the receiving for the Day of Resurrection.",
            "bn": "তালিকা তার মানুষদের কীভাবে নাম দেয়, খেয়াল করুন। প্রতিটি গুণ এসেছে কাজের কর্তাকে বোঝানো শব্দে: ফাইলূন, হাফিযূন, রাঊন, আর শেষে বর্তমান কালের ক্রিয়া ইউহাফিযূন। আল-ওয়ারিসূন, উত্তরাধিকারীরা, একই ধরনের শব্দ। আয়াত বলে না যে একদিন তাদের উত্তরাধিকারী বানানো হবে। তাদের এখনই উত্তরাধিকারী বলা হচ্ছে, তারা কেমন মানুষ তার বর্ণনা হিসেবে। আর তাবারীর ব্যাখ্যা প্রাপ্তিটা রেখে দেয় কিয়ামতের দিনের জন্য।"
          },
          {
            "en": "So the reader is not told whether he is an heir. He is told what an heir looks like, and given nine verses to measure himself against. As-Sa'di's those described puts the weight on the description; al-Qurtubi's whoever acts opens it to anyone who acts. Neither hands out the title in advance. The verse leaves one question standing: when those is read aloud, would it reach me, and which line of the list would it have to pass over?",
            "bn": "তাই পাঠককে বলা হয় না সে উত্তরাধিকারী কি না। বলা হয় উত্তরাধিকারী দেখতে কেমন, আর নিজেকে মেপে দেখার জন্য হাতে দেওয়া হয় নয়টি আয়াত। সা'দীর 'যাদের বর্ণনা দেওয়া হয়েছে' কথাটি ভার রাখে বর্ণনার উপর। কুরতুবীর 'যে আমল করে' কথাটি দরজা খুলে দেয় যে-ই আমল করে তার জন্য। কেউই আগেভাগে উপাধি বিলিয়ে দেন না। আয়াত একটি প্রশ্নই রেখে যায়: 'তারাই' শব্দটি পড়া হলে তা কি আমার কাছে পৌঁছাবে, আর তালিকার কোন লাইনে এসে আমাকে পাশ কাটিয়ে যাবে?"
          },
          {
            "en": "The answer is not given in this life, and the verse does not ask the reader to guess it. It asks him to keep at the list: the prayer attended to, the empty word let pass, the zakah done, the body guarded, the trust returned, the promise kept, the prayer held to its time. The heirs in this verse are those whom the description still fits when their time in this world ends. What is opened to them then is with Allah.",
            "bn": "এ জীবনে উত্তরটা জানানো হয় না, আর আয়াতও পাঠককে তা আন্দাজ করতে বলে না। বলে তালিকাটা আঁকড়ে থাকতে: মনোযোগী নামায, অনর্থক কথা এড়িয়ে যাওয়া, যাকাত আদায়, দেহের হেফাজত, আমানত ফিরিয়ে দেওয়া, ওয়াদা রক্ষা, সময়মতো নামায। এ আয়াতের উত্তরাধিকারী তারা, দুনিয়ার সময় ফুরোনোর মুহূর্তেও বর্ণনাটা যাদের সঙ্গে মিলে যায়। তখন তাদের জন্য কী খোলা হবে, তা আল্লাহর হাতে।"
          }
        ]
      }
    ]
  },
  "23:11": {
    "sections": [
      {
        "h": {
          "en": "Naming What the Heirs Receive",
          "bn": "উত্তরাধিকারীরা কী পাবে"
        },
        "p": [
          {
            "en": "The verse before this one is three Arabic words: ula'ika humu l-warithun, those are the inheritors (23:10). It names the heirs and leaves the estate unsaid. This verse supplies it, al-ladhina yarithuna l-firdawsa, who will inherit al-Firdaws, and seals it with hum fiha khalidun, they will abide in it for ever. Ibn Kathir reads the two as one sentence: once Allah had described them by these praiseworthy qualities and sound deeds, He said: those are the inheritors who will inherit al-Firdaws.",
            "bn": "এর আগের আয়াতটি আরবিতে মাত্র তিনটি শব্দ: উলাইকা হুমুল ওয়ারিসূন, তারাই উত্তরাধিকারী (২৩:১০)। উত্তরাধিকারীদের নাম বলা হলো, কিন্তু তারা কী পাবে তা বলা হয়নি। এ আয়াত সেটা জানিয়ে দেয়: আল্লাযীনা ইয়ারিসূনাল ফিরদাউস, যারা ফিরদাউসের উত্তরাধিকারী হবে। তারপর হুম ফীহা খালিদূন, তারা সেখানে চিরকাল থাকবে, বলে কথাটি শেষ করে। ইবন কাসীর দুই আয়াতকে একটি বাক্য হিসেবে পড়েন। তাঁর ভাষায়, এসব প্রশংসনীয় গুণ আর সঠিক কাজের বর্ণনা দেওয়ার পর আল্লাহ বললেন: তারাই উত্তরাধিকারী, যারা ফিরদাউসের উত্তরাধিকারী হবে।"
          },
          {
            "en": "So this verse closes a passage, and the qualities matter here only as the description that earns the estate. Ma'arif al-Qur'an, treating 23:10 and 23:11 together, notes the frame they close. The people of these qualities were first called successful, in 23:1, and only now are they told that they will inherit Paradise. This indicates, it says, that complete success is reached only in Paradise.",
            "bn": "তাই এ আয়াত এক অনুচ্ছেদের শেষ, নতুন কোনো শুরু নয়। গুণগুলোর গুরুত্ব এখানে কেবল এটুকু যে এ বর্ণনাই উত্তরাধিকারের যোগ্যতা। মাআরিফুল কুরআন ২৩:১০ ও ২৩:১১ একসঙ্গে আলোচনা করে এই কাঠামোর দিকে দৃষ্টি দেয়। এসব গুণের মানুষকে প্রথমে সফল বলা হয়েছিল ২৩:১ আয়াতে, আর এখন এসে তাদের বলা হলো যে তারা জান্নাতের উত্তরাধিকারী হবে। মাআরিফুল কুরআনের মতে এ থেকে বোঝা যায়, পূর্ণ সফলতা মেলে কেবল জান্নাতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Word Is Inherit",
          "bn": "উত্তরাধিকার শব্দটি কেন"
        },
        "p": [
          {
            "en": "Why should a reward be called an inheritance? At-Tabari answers on 23:10: those whose qualities in this world were just described inherit, on the Day of Resurrection, the dwellings in the Garden that were meant for the people of the Fire. A report from the Messenger of Allah ﷺ says the same, he adds, and so the interpreters explained it. Al-Qurtubi's first reading agrees: whoever acts on what these verses mention inherits those dwellings.",
            "bn": "পুরস্কারকে উত্তরাধিকার বলা হলো কেন? তাবারী ২৩:১০ আয়াতেই জবাব দেন। দুনিয়াতে যাদের গুণের বর্ণনা এইমাত্র দেওয়া হলো, কিয়ামতের দিন তারাই জান্নাতে জাহান্নামবাসীদের জন্য রাখা ঘরগুলোর উত্তরাধিকারী হবে। তিনি যোগ করেন, রাসূলুল্লাহ ﷺ থেকেও এ কথা বর্ণিত হয়েছে, আর তাফসীরবিদরাও এভাবেই ব্যাখ্যা করেছেন। কুরতুবীর প্রথম ব্যাখ্যাও একই: এ আয়াতগুলোতে যা বলা হয়েছে, যে তার উপর আমল করবে, সে ওই ঘরগুলোর উত্তরাধিকারী হবে।"
          },
          {
            "en": "Al-Qurtubi then opens a second possibility. Gaining the Garden may be called inheritance simply because it comes to them and not to others, the way an estate passes to its heirs alone. On either reading, he says, the word is borrowed, a term carried over from the law of estates. Ma'arif al-Qur'an draws a different point from the same image: as the property of someone who has died must pass to his heirs, so those who have these qualities will, without doubt, enter Paradise. The word, on that reading, carries certainty.",
            "bn": "এরপর কুরতুবী দ্বিতীয় একটি সম্ভাবনার কথা বলেন। জান্নাত পাওয়াকে উত্তরাধিকার বলা হতে পারে শুধু এ কারণে যে তা তাদের কাছেই আসে, অন্যদের কাছে নয়। যেমন মীরাস কেবল ওয়ারিসদের হাতেই যায়। তাঁর মতে দুই ব্যাখ্যাতেই শব্দটি ধার করা, মীরাসের বিধান থেকে এনে এখানে বসানো। মাআরিফুল কুরআন একই উপমা থেকে অন্য একটি কথা বের করে। মৃত ব্যক্তির সম্পদ যেমন অবশ্যই তার ওয়ারিসদের কাছে যায়, তেমনি এসব গুণের অধিকারীরা নিঃসন্দেহে জান্নাতে প্রবেশ করবে। এ ব্যাখ্যায় শব্দটির ভেতরে আছে নিশ্চয়তা।"
          },
          {
            "en": "Ibn Kathir sets the verse beside two others that use the same verb for the Garden: 19:63, that is the Garden which We give as an inheritance to those of Our servants who were mindful; and 43:72, that is the Garden you have been given to inherit for what you used to do. At-Tabari's report from Ibn Jurayj joins them too: al-warithun here and the Garden of those verses, he says, are all one.",
            "bn": "ইবন কাসীর আয়াতটিকে আরও দুটি আয়াতের পাশে রাখেন, যেখানে জান্নাতের জন্য একই ক্রিয়া এসেছে। প্রথমটি ১৯:৬৩: এ সেই জান্নাত, যার উত্তরাধিকারী আমি করি আমার বান্দাদের মধ্যে যারা মুত্তাকী। অন্যটি ৪৩:৭২: এ সেই জান্নাত, তোমাদের কাজের বিনিময়ে যার উত্তরাধিকারী তোমাদের করা হয়েছে। ইবন জুরাইজ থেকে তাবারীর বর্ণনাও এগুলোকে এক সুতোয় বাঁধে। তাঁর কথায়, এখানকার আল-ওয়ারিসূন আর ওই আয়াতগুলোর জান্নাত, সবই এক কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Place Kept for Everyone",
          "bn": "প্রত্যেকের জন্য রাখা ঘর"
        },
        "p": [
          {
            "en": "The report at-Tabari cites is in the Sunan of Ibn Majah (4341), from Abu Hurayrah (RA), that the Messenger of Allah ﷺ said: \"There is no one among you who does not have two abodes: an abode in Paradise and an abode in Hell. If he dies and enters Hell, the people of Paradise inherit his abode. This is what Allah says: 'These are indeed the inheritors.'\" At-Tabari narrates it with the same chain through Abu Mu'awiyah, al-A'mash and Abu Salih, and Ibn Kathir quotes it through Ibn Abi Hatim, also by that route.",
            "bn": "তাবারী যে বর্ণনা উল্লেখ করেছেন, তা আছে ইবন মাজাহর সুনানে (৪৩৪১)। আবু হুরায়রা (রাঃ) বলেন, রাসূলুল্লাহ ﷺ বলেছেন: \"তোমাদের প্রত্যেকের জন্য দুটি ঘর আছে, একটি জান্নাতে আর একটি জাহান্নামে। কেউ মারা গিয়ে জাহান্নামে গেলে জান্নাতবাসীরা তার ঘরের উত্তরাধিকারী হয়। এটাই আল্লাহর এই বাণী: তারাই উত্তরাধিকারী।\" তাবারী একই সনদে, আবু মুআবিয়া, আমাশ ও আবু সালিহের সূত্রে, এটি বর্ণনা করেছেন। ইবন কাসীরও ইবন আবী হাতিমের মাধ্যমে একই পথে বর্ণনাটি উদ্ধৃত করেন।"
          },
          {
            "en": "On grading, the page of Ibn Majah consulted for this article shows no grading, and Ibn Majah attaches none of his own. Al-Qurtubi, quoting the wording, adds his own verdict: its chain is sound. At-Tabari also gives Abu Hurayrah's own words on the verse: they inherit their own dwellings, and the dwellings that had been prepared for their brothers, had those brothers obeyed Allah.",
            "bn": "সনদের মান নিয়ে বলতে হয়, এ প্রবন্ধের জন্য ইবন মাজাহর যে পৃষ্ঠা দেখা হয়েছে, তাতে কোনো মান উল্লেখ নেই। ইবন মাজাহ নিজেও কোনো মান দেননি। কুরতুবী বর্ণনাটি উদ্ধৃত করে নিজের মত যোগ করেন: এর সনদ সহীহ। তাবারী আয়াতটি নিয়ে আবু হুরায়রার (রাঃ) নিজের কথাও আনেন: তারা নিজেদের ঘর পাবে, আর পাবে তাদের সেই ভাইদের ঘর, যারা আল্লাহর আনুগত্য করলে ঘরগুলো তাদেরই হতো।"
          },
          {
            "en": "Mujahid, in at-Tabari and Ibn Kathir, puts the picture as building: every servant has two houses; the believer's house in the Garden is built and his house in the Fire is torn down, and for the disbeliever it is the reverse. Ibn Kathir adds the reasoning. All of them were created to worship Allah. When the believers did what was required of them and the others abandoned what they were created for, the believers secured the share the others would have had, had they obeyed their Lord.",
            "bn": "তাবারী ও ইবন কাসীরে মুজাহিদ ছবিটা আঁকেন ঘর তৈরির ভাষায়। প্রত্যেক বান্দার দুটি ঘর। মুমিনের জান্নাতের ঘরটি গড়ে ওঠে, আর জাহান্নামের ঘরটি ভেঙে দেওয়া হয়। কাফিরের বেলায় ঠিক উল্টো। ইবন কাসীর এর কারণও বলেন। সবাইকে সৃষ্টি করা হয়েছিল আল্লাহর ইবাদতের জন্য। মুমিনরা তাদের উপর যা ফরজ ছিল তা পালন করল, আর অন্যরা যে কাজের জন্য সৃষ্টি হয়েছিল তা ছেড়ে দিল। ফলে তারা রবের আনুগত্য করলে যে অংশ পেত, মুমিনরা সেটাও নিজেদের করে নিল।"
          },
          {
            "en": "This needs saying plainly. The hadith describes what happens after death to whoever enters the Fire, and only Allah knows who that is. It licenses no one to point at a living person or community and call their place forfeit, or to count himself an heir already. In this report every soul has a place in the Garden prepared for it; the verse tells the reader how it is kept: by the qualities just listed, held until death.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। হাদীসটি বলছে, মৃত্যুর পর যে জাহান্নামে যাবে তার কী হবে। সে কে, তা কেবল আল্লাহই জানেন। কোনো জীবিত মানুষ বা সম্প্রদায়ের দিকে আঙুল তুলে তাদের ঘর হাতছাড়া হয়ে গেছে বলার অনুমতি এ বর্ণনা কাউকে দেয় না। নিজেকে আগেভাগে উত্তরাধিকারী ভেবে বসারও অনুমতি দেয় না। এ বর্ণনায় প্রত্যেক মানুষের জন্যই জান্নাতে একটি ঘর তৈরি আছে। সে ঘর কীভাবে ধরে রাখতে হয়, আয়াত তা বলে দেয়: এইমাত্র বলা গুণগুলো দিয়ে, মৃত্যু পর্যন্ত সেগুলো আঁকড়ে থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Garden Full of Vines",
          "bn": "আঙুরলতায় ভরা বাগান"
        },
        "p": [
          {
            "en": "The noun al-firdaws appears twice in the Qur'an, here and in 18:107, where the gardens of al-Firdaws are the lodging of those who believe and do righteous deeds. At-Tabari glosses it as the garden with vines, al-bustan dha l-karm, and says that is what firdaws means among the Arabs. Then he reports that Mujahid used to say it is Roman, and gives his chain to Mujahid: al-firdaws is a garden, in the Roman tongue. At-Tabari thus gives both: the Arabs' own usage, and Mujahid's view that the word came from Roman speech.",
            "bn": "আল-ফিরদাউস শব্দটি কুরআনে এসেছে দুবার। একবার এখানে, আরেকবার ১৮:১০৭ আয়াতে, যেখানে ঈমান এনে সৎকাজ করা মানুষের আপ্যায়নের জায়গা ফিরদাউসের বাগানগুলো। তাবারী এর অর্থ করেন আঙুরলতাওয়ালা বাগান, আল-বুসতান যাল-কারম। তিনি বলেন, আরবদের কাছে ফিরদাউস বলতে এটাই বোঝায়। তারপর তিনি জানান, মুজাহিদ বলতেন শব্দটি রোমান। নিজের সনদে মুজাহিদের কথাটি তিনি উদ্ধৃত করেন: ফিরদাউস মানে বাগান, রোমান ভাষায়। তাবারী তাই দুটোই আনেন: আরবদের নিজেদের ব্যবহার, আর মুজাহিদের মত যে শব্দটি রোমান ভাষা থেকে এসেছে।"
          },
          {
            "en": "Al-Qurtubi sets out the dispute over its origin and leaves it open. Mujahid says it is a Roman word taken into Arabic; others say Persian, others Abyssinian, and if that is established, he says, it is a case of languages agreeing. Ad-Dahhak holds that it is Arabic and means vines, since the Arabs call vineyards faradis. Ibn Kathir reports Mujahid and Sa'id ibn Jubayr saying that firdaws is the Roman word for the Garden, and some early scholars that an orchard is called firdaws only if it has grapes. He ends: and Allah knows best.",
            "bn": "শব্দটির উৎস নিয়ে মতভেদ কুরতুবী সাজিয়ে বলেন, কোনো পক্ষ নেন না। মুজাহিদের মতে এটি রোমান শব্দ, আরবিতে এসে মিশেছে। কারও মতে ফারসি, কারও মতে হাবশি। তিনি বলেন, তা প্রমাণিত হলে এটি ভাষায় ভাষায় মিলে যাওয়ার দৃষ্টান্ত। দাহহাকের মতে শব্দটি আরবি, এর অর্থ আঙুরলতা, কারণ আরবরা আঙুরবাগানকে ফারাদীস বলে। ইবন কাসীর মুজাহিদ ও সাঈদ ইবন জুবাইরের কথা আনেন: রোমান ভাষায় জান্নাতকে বলা হয় ফিরদাউস। কয়েকজন পূর্বসূরির কথাও আনেন: আঙুর না থাকলে কোনো বাগানকে ফিরদাউস বলা হয় না। শেষে তিনি বলেন, আল্লাহই ভালো জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Middle and the Summit",
          "bn": "মাঝখান আর চূড়া"
        },
        "p": [
          {
            "en": "Ibn Kathir notes that the two Sahihs carry a hadith telling believers to ask for al-Firdaws. In al-Bukhari's wording (2790), from Abu Hurayrah (RA), the Prophet ﷺ first said that whoever believes in Allah and His Messenger, establishes the prayer and fasts Ramadan has a right upon Allah to be admitted to the Garden, whether he strives in Allah's path or stays in the land where he was born. Asked whether they should spread this good news, he said:",
            "bn": "ইবন কাসীর জানান, দুই সহীহ গ্রন্থে, অর্থাৎ বুখারী ও মুসলিমে, এমন হাদীস আছে যেখানে মুমিনদের ফিরদাউস চাইতে বলা হয়েছে। বুখারীর বর্ণনায় (২৭৯০) আবু হুরায়রা (রাঃ) বলেন, নবী ﷺ প্রথমে বললেন: যে আল্লাহ ও তাঁর রাসূলের উপর ঈমান আনে, নামায কায়েম করে আর রমযানের রোযা রাখে, তাকে জান্নাতে প্রবেশ করানো আল্লাহর দায়িত্ব। সে আল্লাহর পথে জিহাদ করুক, কিংবা নিজের জন্মভূমিতে বসে থাকুক। লোকেরা জানতে চাইল, এ সুসংবাদ কি মানুষকে জানিয়ে দেবে? তখন তিনি বললেন:"
          },
          {
            "en": "\"In the Garden are a hundred levels, which Allah has prepared for those who strive in the path of Allah; between every two levels is the distance between heaven and earth. So when you ask Allah, ask Him for al-Firdaws, for it is the middle of the Garden and the highest of the Garden.\" The narrator then adds that he thinks the Prophet ﷺ also said: above it is the Throne of the Most Merciful, and from it the rivers of the Garden gush forth. Muhammad ibn Fulayh, al-Bukhari notes, gives \"and above it is the Throne of the Most Merciful\" from his father without that doubt.",
            "bn": "\"জান্নাতে একশোটি স্তর আছে। আল্লাহ সেগুলো তৈরি রেখেছেন তাঁর পথে জিহাদকারীদের জন্য। প্রতি দুই স্তরের মাঝে আসমান আর জমিনের সমান দূরত্ব। কাজেই তোমরা যখন আল্লাহর কাছে চাইবে, তাঁর কাছে ফিরদাউস চাইবে। কারণ তা জান্নাতের মাঝখানে, আর জান্নাতের সবচেয়ে উঁচুতে।\" বর্ণনাকারী এরপর যোগ করেন, তাঁর ধারণা নবী ﷺ এটাও বলেছিলেন: এর উপরে রহমানের আরশ, আর এখান থেকেই জান্নাতের নদীগুলো প্রবাহিত হয়। বুখারী জানান, মুহাম্মাদ ইবন ফুলাইহ তাঁর পিতা থেকে \"এর উপরে রহমানের আরশ\" কথাটি কোনো সংশয় ছাড়াই বর্ণনা করেছেন।"
          },
          {
            "en": "How can one place be both the middle and the top? Al-Qurtubi quotes Ibn Hibban: by the middle he meant that al-Firdaws lies in the centre of the gardens in breadth, and by the highest, that it is the highest in elevation. This, al-Qurtubi says, bears out the saying of Abu Hurayrah that al-Firdaws is the mountain of the Garden, from which its rivers burst. The Muyassar gives the verse in that sense: they inherit the highest dwellings of the Garden and its middle, the finest of them in rank.",
            "bn": "একই জায়গা কীভাবে মাঝখানেও, আবার সবার উপরেও? কুরতুবী ইবন হিব্বানের ব্যাখ্যা উদ্ধৃত করেন। মাঝখান বলতে বোঝানো হয়েছে, প্রস্থের দিক থেকে ফিরদাউস জান্নাতগুলোর কেন্দ্রে। আর সবচেয়ে উঁচু বলতে বোঝানো হয়েছে উচ্চতার দিক থেকে। কুরতুবী বলেন, এতে আবু হুরায়রার (রাঃ) সেই কথা সমর্থিত হয় যে ফিরদাউস জান্নাতের পাহাড়, যেখান থেকে জান্নাতের নদীগুলো বের হয়। মুয়াসসারও আয়াতটি এ অর্থেই বলে: তারা উত্তরাধিকারী হবে জান্নাতের সবচেয়ে উঁচু আর মাঝখানের ঘরগুলোর, মর্যাদায় যেগুলো সবচেয়ে উত্তম।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mother Asks After Badr",
          "bn": "বদরের পর এক মায়ের প্রশ্ন"
        },
        "p": [
          {
            "en": "At-Tabari, on this verse, brings a report through Qatadah about Harithah ibn Suraqah, killed at Badr. At-Tirmidhi records it through Anas ibn Malik (RA), in this wording (3174). Ar-Rubayyi' bint an-Nadr came to the Prophet ﷺ; her son Harithah had been struck at Badr by an arrow from an unknown archer. She said: tell me about Harithah. If he has reached good, I will hope for reward and be patient; if not, I will strive in supplication for him.",
            "bn": "তাবারী এ আয়াতের আলোচনায় কাতাদার সূত্রে হারিসা ইবন সুরাকার একটি ঘটনা আনেন, যিনি বদরে শহীদ হয়েছিলেন। তিরমিযী আনাস ইবন মালিক (রাঃ)-এর সূত্রে ঘটনাটি বর্ণনা করেছেন, এই ভাষায় (৩১৭৪)। রুবাইয়ি বিনতে নাদর নবী ﷺ-এর কাছে এলেন। তাঁর ছেলে হারিসা বদরের দিন অজানা কারও ছোড়া তীরে আঘাতপ্রাপ্ত হয়েছিলেন। তিনি বললেন: আমাকে হারিসার খবর দিন। সে যদি কল্যাণ পেয়ে থাকে, আমি সওয়াবের আশা রেখে সবর করব। আর যদি না পেয়ে থাকে, তার জন্য প্রাণপণে দোয়া করব।"
          },
          {
            "en": "The Prophet ﷺ said: \"O Umm Harithah, they are gardens within a Garden, and your son has reached al-Firdaws al-A'la, and al-Firdaws is the raised ground of the Garden, its middle and its best.\" At-Tirmidhi grades it hasan sahih gharib, from the narration of Anas. Al-Bukhari records the same event through Anas in his own wording (2809), also ending with her son reaching al-Firdaws al-A'la. Al-Qurtubi's definition of the word is taken from this narration.",
            "bn": "নবী ﷺ বললেন: \"হে উম্মে হারিসা, এ তো জান্নাতের ভেতরে অনেক বাগান। আর তোমার ছেলে পৌঁছে গেছে ফিরদাউসুল আ'লায়। ফিরদাউস হলো জান্নাতের উঁচু ভূমি, তার মাঝখান আর তার সবচেয়ে উত্তম অংশ।\" তিরমিযী এটিকে আনাসের বর্ণনা হিসেবে হাসান সহীহ গরীব বলেছেন। বুখারীও আনাসের সূত্রে ঘটনাটি নিজের ভাষায় বর্ণনা করেছেন (২৮০৯), আর সেখানেও শেষ কথা হলো, তাঁর ছেলে ফিরদাউসুল আ'লায় পৌঁছে গেছে। কুরতুবী ফিরদাউসের যে সংজ্ঞা দেন, তা এই বর্ণনা থেকেই নেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "The Summit or the Whole",
          "bn": "চূড়া, নাকি গোটা জান্নাত"
        },
        "p": [
          {
            "en": "Does the verse promise these people the summit alone, or the Garden as a whole? Al-Baghawi and the Muyassar take al-Firdaws as the highest part. As-Sa'di gives two readings and does not choose. It may mean the highest, middle and best of the Garden, because these people have taken on the highest and topmost of good qualities. Or it may mean the whole Garden, so that believers in general are included, each at his own degree and rank, according to his state.",
            "bn": "আয়াতটি কি এদের শুধু চূড়ার প্রতিশ্রুতি দিচ্ছে, নাকি গোটা জান্নাতের? বাগাভী ও মুয়াসসার আল-ফিরদাউস বলতে সবচেয়ে উঁচু অংশই বোঝেন। সা'দী দুটি ব্যাখ্যা দেন, কোনোটি বেছে নেন না। এক, এর অর্থ জান্নাতের সবচেয়ে উঁচু, মাঝখানের আর উত্তম অংশ, কারণ এরা কল্যাণের গুণগুলোর সবচেয়ে উঁচু ও চূড়ান্ত স্তর অর্জন করেছে। দুই, এর অর্থ গোটা জান্নাত, যাতে সাধারণ মুমিনরাও এর মধ্যে পড়ে, প্রত্যেকে নিজের অবস্থা অনুযায়ী নিজের স্তর ও মর্যাদায়।"
          },
          {
            "en": "Either way, the promise is attached to qualities, not to a name. The verse does not say that a particular family, school or nation will inherit al-Firdaws; it says those who are described by 23:1 to 23:9 will. Nobody alive can claim the summit for himself or for anyone else on the strength of a label. The reader can only ask, as the hadith instructs, and work at the description, leaving the outcome with Allah.",
            "bn": "যে ব্যাখ্যাই নেওয়া হোক, প্রতিশ্রুতিটা জুড়ে আছে কিছু গুণের সঙ্গে, কোনো নামের সঙ্গে নয়। আয়াত বলে না যে বিশেষ কোনো পরিবার, দল বা জাতি ফিরদাউসের উত্তরাধিকারী হবে। বলে, ২৩:১ থেকে ২৩:৯ আয়াতে যাদের বর্ণনা, তারাই হবে। কোনো পরিচয়ের জোরে জীবিত কেউ নিজের জন্য বা অন্য কারও জন্য চূড়াটা দাবি করতে পারে না। পাঠকের কাজ শুধু হাদীসের নির্দেশমতো চাওয়া, আর সেই বর্ণনার মতো হয়ে ওঠার চেষ্টা করা। ফলাফল আল্লাহর হাতে।"
          },
          {
            "en": "At-Tabari also gathers reports here from the generation after the Companions, not words of the Prophet ﷺ. Mujahid says 'Adn is a garden which Allah created with His hand; it is opened at every dawn, He looks into it and says: qad aflaha l-mu'minun, the believers have succeeded. That garden, he adds, is al-Firdaws too. Ka'b says Allah planted Jannat al-Firdaws with His hand and bade it speak, and it said those same words.",
            "bn": "তাবারী এখানে সাহাবীদের পরবর্তী প্রজন্মের কিছু বর্ণনাও একত্র করেন। এগুলো নবী ﷺ-এর বাণী নয়। মুজাহিদ বলেন, আদন এমন এক বাগান, যা আল্লাহ নিজ হাতে সৃষ্টি করেছেন। প্রতি ভোরে তা খোলা হয়, তিনি তার দিকে তাকান আর বলেন: কাদ আফলাহাল মুমিনূন, মুমিনরা সফল হয়ে গেছে। মুজাহিদ যোগ করেন, ওই বাগানটিও ফিরদাউস। কা'ব বলেন, আল্লাহ জান্নাতুল ফিরদাউস নিজ হাতে রোপণ করে তাকে কথা বলতে বললেন, আর সে ওই কথাটিই বলল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Home Never Left",
          "bn": "যে ঘর ছাড়তে হয় না"
        },
        "p": [
          {
            "en": "Hum fiha khalidun, they will abide in it. At-Tabari explains khalidun as staying, remaining in it for ever, and adds: they do not move away from it. Al-Baghawi puts it in two negatives: they do not die and they do not leave. The Muyassar turns to what they enjoy there: their bliss is not cut off and does not pass away. An inheritance in this world is kept for a lifetime and then passes to another heir. This inheritance, the verse says, never passes on.",
            "bn": "হুম ফীহা খালিদূন, তারা সেখানে চিরকাল থাকবে। তাবারী খালিদূন-এর অর্থ করেন অবস্থানকারী, সেখানে চিরকাল থেকে যাওয়া। সঙ্গে বলেন, তারা সেখান থেকে অন্য কোথাও সরে যাবে না। বাগাভী কথাটা বলেন দুটি না দিয়ে: তারা মরবে না, বেরও হবে না। মুয়াসসারের দৃষ্টি সেখানকার নিয়ামতের দিকে: তাদের সুখ কখনো থামবে না, ফুরিয়েও যাবে না। দুনিয়ার মীরাস মানুষ ভোগ করে এক জীবন, তারপর তা চলে যায় আরেক ওয়ারিসের হাতে। আয়াত বলছে, এ মীরাস আর কারও হাতে যাবে না।"
          },
          {
            "en": "As-Sa'di adds the inner side of permanence: they will not depart from it, nor wish to move away from it, because it holds the most complete, most excellent and most perfect bliss, with nothing to cloud or spoil it. His words echo 18:108, which follows the other verse naming al-Firdaws: abiding in it, they will not seek any change from it. To stay for ever without ever wishing to leave is where the passage was heading.",
            "bn": "সা'দী চিরস্থায়িত্বের ভেতরের দিকটাও তুলে ধরেন। তিনি বলেন, তারা সেখান থেকে চলে যাবে না, অন্য কোথাও যেতে চাইবেও না। কারণ সেখানে আছে সবচেয়ে পূর্ণ, সবচেয়ে উত্তম আর সবচেয়ে নিখুঁত নিয়ামত, যাতে কোনো কালিমা নেই, কোনো বিরক্তি নেই। তাঁর কথায় ১৮:১০৮ আয়াতের প্রতিধ্বনি, যা ফিরদাউসের নাম নেওয়া অন্য আয়াতটির ঠিক পরে এসেছে: সেখানে তারা চিরকাল থাকবে, সেখান থেকে কোনো বদল চাইবে না। চিরকাল থাকা, আর কখনো চলে যেতে না চাওয়া, এ অনুচ্ছেদ এ পরিণতির দিকেই এগোচ্ছিল।"
          },
          {
            "en": "So the passage ends where it began, on success, now given a place and no end. It opened with a verdict and a list; it closes with an estate that is not bought but inherited, by those who answer to a description. The hadith tells the believer what to ask for, and the verses before tell him what to become. The rest is with Allah.",
            "bn": "অনুচ্ছেদটি তাই শেষ হলো যেখান থেকে শুরু হয়েছিল সেখানেই, সফলতায়। শুধু এবার সে সফলতার ঠিকানা আছে, আর তার কোনো শেষ নেই। শুরু হয়েছিল এক রায় আর এক তালিকা দিয়ে। শেষ হলো এমন এক মীরাসে, যা কেনা যায় না। উত্তরাধিকার হিসেবে তা পায় শুধু তারাই, যারা ওই বর্ণনার সঙ্গে মেলে। হাদীস মুমিনকে বলে দেয় কী চাইতে হবে, আর আগের আয়াতগুলো বলে দেয় কেমন হতে হবে। বাকিটা আল্লাহর হাতে।"
          }
        ]
      }
    ]
  },
  "23:14": {
    "sections": [
      {
        "h": {
          "en": "Where the Sentence Picks Up",
          "bn": "যেখান থেকে বাক্যটা এগোয়"
        },
        "p": [
          {
            "en": "The verse is the third link in a chain. 23:12 says that We created man from an extract of clay; Ibn Kathir's abridged commentary takes that first man to be Adam (AS), citing Ibn Jarir and Qatada. 23:13 adds that We then made him a nutfa in a secure lodging: the pronoun, he says, now means humankind, as in 32:7 and 32:8, and the lodging is the womb. 23:14 takes up that nutfa and carries it to the end.",
            "bn": "এ আয়াত এক শিকলের তৃতীয় কড়া। ২৩:১২ বলে, আমি মানুষকে মাটির নির্যাস থেকে সৃষ্টি করেছি। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ইবন জারীর ও কাতাদার কথা টেনে সেই প্রথম মানুষকে আদম (আঃ) বলে ধরেছে। ২৩:১৩ যোগ করে, তারপর আমি তাকে নুতফা বানিয়ে রাখলাম এক সুরক্ষিত আধারে। তাঁর মতে এখানে সর্বনামটি বোঝায় মানবজাতিকে, যেমন ৩২:৭ ও ৩২:৮ আয়াতে, আর আধার মানে মাতৃগর্ভ। ২৩:১৪ সেই নুতফাকে হাতে নিয়ে শেষ পর্যন্ত পৌঁছে দেয়।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the joints of the sentence. Nutfa to 'alaqa is joined by thumma, which allows an interval, because that change takes long. The next three, 'alaqa to mudgha, mudgha to bones, and bones clothed with flesh, are joined by fa, which it explains as uninterrupted succession over short periods. Then thumma returns for the last stage, the putting of life and soul into a lifeless mass, which by human reckoning must take long. The connectives themselves mark the pace.",
            "bn": "মাআরিফুল কুরআন নজর দেয় বাক্যের জোড়াগুলোর দিকে। নুতফা থেকে আলাকা জুড়েছে 'সুম্মা' দিয়ে, যা মাঝখানে বিরতির সুযোগ রাখে, কারণ এ পরিবর্তনে লম্বা সময় লাগে। পরের তিনটি ধাপ, আলাকা থেকে মুদগা, মুদগা থেকে হাড়, আর হাড়ে মাংসের আবরণ, জুড়েছে 'ফা' দিয়ে। তাফসীরটির ব্যাখ্যায় 'ফা' বোঝায় অল্প অল্প ব্যবধানে বিরতিহীন ধারাবাহিকতা। শেষ ধাপে আবার আসে 'সুম্মা', কারণ প্রাণহীন পিণ্ডে জীবন ও রূহ দেওয়া মানুষের হিসাবে সময়সাপেক্ষ। সংযোজক শব্দগুলোই গতির মাপ বলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Drop, Clot and Morsel",
          "bn": "ফোঁটা, রক্তপিণ্ড, মাংসের টুকরো"
        },
        "p": [
          {
            "en": "Thumma khalaqna-n-nutfata 'alaqatan: then We made the nutfa an 'alaqa. Ibn Kathir glosses the nutfa as the gushing water that comes from the man's loins, which he explains as his back, and from the woman's chest bones, between the collarbone and the breast. It then became, he says, a red 'alaqa, elongated in shape, and he adds 'Ikrima's short gloss: it is blood. The Muyassar and as-Sa'di both explain 'alaqa as red blood, and as-Sa'di dates the change to the passing of forty days from the nutfa.",
            "bn": "সুম্মা খালাকনান নুতফাতা আলাকাহ: তারপর আমি নুতফাকে বানালাম আলাকা। ইবন কাসীর নুতফার ব্যাখ্যা দেন সেই সবেগে নির্গত পানি বলে, যা আসে পুরুষের সুলব থেকে, অর্থাৎ তার পিঠ থেকে, আর নারীর তারাইব থেকে, অর্থাৎ কণ্ঠাস্থি থেকে স্তন পর্যন্ত বুকের হাড় থেকে। তাঁর ভাষায়, এরপর তা হয়ে যায় লাল রঙের লম্বাটে আলাকা। সঙ্গে তিনি জুড়ে দেন ইকরিমার ছোট্ট ব্যাখ্যা: এ হলো রক্ত। মুয়াসসার ও সা'দী দুজনেই আলাকা মানে বলেন লাল রক্ত। সা'দী সময়টাও বলে দেন: নুতফা অবস্থার চল্লিশ দিন পার হলে এ পরিবর্তন।"
          },
          {
            "en": "Fa-khalaqna-l-'alaqata mudghatan: and We made the 'alaqa a mudgha. Ibn Kathir describes it as a piece like a morsel of flesh, with no form and no lines marked on it. The Muyassar calls it a piece of flesh the size of what is chewed, and as-Sa'di a small piece of flesh, the size of a mouthful for its smallness. Al-Qurtubi does not repeat himself here: he says the nutfa, the 'alaqa and the mudgha, with the rulings attached to them, were treated at the opening of al-Hajj, where 22:5 names the same stages.",
            "bn": "ফা খালাকনাল আলাকাতা মুদগাহ: আর আমি আলাকাকে বানালাম মুদগা। ইবন কাসীরের বর্ণনায় এ এক টুকরো মাংসের মতো, যার কোনো আকৃতি নেই, কোনো রেখাও আঁকা নেই। মুয়াসসার বলে, চিবানো যায় এতটুকু পরিমাণ মাংসের টুকরো। সা'দীর কথায়, ছোট্ট এক টুকরো মাংস, এত ছোট যে এক গ্রাসে চিবানো যায়। কুরতুবী এখানে আর পুনরাবৃত্তি করেন না। তিনি জানান, নুতফা, আলাকা ও মুদগা এবং এগুলোর সঙ্গে যুক্ত বিধানের আলোচনা সূরা হজ্জের শুরুতে হয়ে গেছে। সেখানে ২২:৫ আয়াত এই ধাপগুলোরই নাম নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Bones Dressed in Flesh",
          "bn": "হাড়ের গায়ে মাংসের পোশাক"
        },
        "p": [
          {
            "en": "Fa-khalaqna-l-mudghata 'izaman, fa-kasawna-l-'izama lahman: and We made the mudgha bones, and clothed the bones with flesh. Ibn Kathir explains the first clause as giving it a form, with a head, two arms and two legs, with its bones, sinews and veins; the flesh is what covers that frame, binds it and strengthens it. As-Sa'di has the soft mudgha made into hard bones set through the flesh as the body needs them, the flesh a garment for the bones as the bones are a pillar for the flesh, and places this in the third forty days.",
            "bn": "ফা খালাকনাল মুদগাতা ইযামান, ফা কাসাওনাল ইযামা লাহমা: আর আমি মুদগাকে বানালাম হাড়, তারপর হাড়কে পরিয়ে দিলাম মাংস। ইবন কাসীর প্রথম অংশের ব্যাখ্যা দেন এভাবে: আমি তাকে আকৃতি দিলাম, মাথা, দুই হাত ও দুই পা দিলাম, সঙ্গে তার হাড়, স্নায়ু আর শিরা। মাংস হলো সেই কাঠামোর আবরণ, যা তাকে ঢেকে রাখে, বেঁধে রাখে, মজবুত করে। সা'দীর বর্ণনায় নরম মুদগা হয়ে যায় শক্ত হাড়, শরীরের প্রয়োজন মতো মাংসের ভেতর দিয়ে ছড়ানো। হাড় যেমন মাংসের খুঁটি, মাংস তেমনি হাড়ের পোশাক। এ ঘটে তৃতীয় চল্লিশ দিনে।"
          },
          {
            "en": "Al-Baghawi glosses kasawna as albasna, We dressed, and records a difference of reading: Ibn 'Amir and Abu Bakr read 'azman and al-'azma, singular in both places, the rest the plural, because a human being has many bones. Ibn Kathir notes the other reading, with Ibn 'Abbas's comment that it is the bone of the spine. At-Tabari reports that the reading of 'Abdullah had 'azman wa-'asaban, bone and sinew. The Muyassar puts forty days between 'alaqa and mudgha; al-Baghawi reports, as a saying, forty between each two stages.",
            "bn": "বাগাভী 'কাসাওনা'র অর্থ করেন 'আলবাসনা', আমি পরিয়ে দিলাম। তিনি কিরাআতের একটি ভিন্নতাও উল্লেখ করেন। ইবন আমির ও আবু বকর পড়েছেন 'আযমান' ও 'আল-আযমা', দুই জায়গাতেই একবচনে। বাকিরা পড়েছেন বহুবচনে, কারণ মানুষের হাড় অনেক। ইবন কাসীরও অন্য কিরাআতটির কথা বলেন, সঙ্গে ইবন আব্বাস (রাঃ)-এর মন্তব্য: এ হলো মেরুদণ্ডের হাড়। তাবারী জানান, আবদুল্লাহর কিরাআতে ছিল 'আযমান ওয়া আসাবান', হাড় ও স্নায়ু। মুয়াসসার আলাকা থেকে মুদগার মাঝে চল্লিশ দিন রাখে। বাগাভী 'বলা হয়' বলে উল্লেখ করেন, প্রতি দুই ধাপের মাঝে চল্লিশ দিন।"
          }
        ]
      },
      {
        "h": {
          "en": "Forty Days, Then Forty More",
          "bn": "চল্লিশ দিন, তারপর আরও চল্লিশ"
        },
        "p": [
          {
            "en": "Here Ibn Kathir attaches a hadith. He quotes it from Imam Ahmad's Musnad and says that al-Bukhari and Muslim both recorded it. Al-Bukhari's wording, in his Sahih (3208), from 'Abdullah ibn Mas'ud (RA), runs: Allah's Messenger (ﷺ), the true and truly inspired, said, \"(The matter of the Creation of) a human being is put together in the womb of the mother in forty days, and then he becomes a clot of thick blood for a similar period, and then a piece of flesh for a similar period.",
            "bn": "এখানে ইবন কাসীর একটি হাদীস জুড়ে দেন। তিনি এটি উদ্ধৃত করেন ইমাম আহমাদের মুসনাদ থেকে, আর বলেন বুখারী ও মুসলিম দুজনেই এটি বর্ণনা করেছেন। বুখারী তাঁর সহীহ গ্রন্থে (৩২০৮) আবদুল্লাহ ইবন মাসউদ (রাঃ) থেকে যে শব্দে এনেছেন তা এই: সত্যবাদী ও সত্যায়িত আল্লাহর রাসূল ﷺ বলেছেন, \"তোমাদের প্রত্যেকের সৃষ্টির উপাদান মায়ের পেটে চল্লিশ দিন ধরে জমা করা হয়। তারপর সমান সময় ধরে সে থাকে আলাকা, তারপর সমান সময় ধরে মুদগা।"
          },
          {
            "en": "The narration continues without a break: \"Then Allah sends an angel who is ordered to write four things. He is ordered to write down his (i.e. the new creature's) deeds, his livelihood, his (date of) death, and whether he will be blessed or wretched (in religion). Then the soul is breathed into him. So, a man amongst you may do (good deeds till there is only a cubit between him and Paradise and then what has been written for him decides his behavior and he starts doing (evil) deeds characteristic of the people of the (Hell) Fire.",
            "bn": "বর্ণনা থামে না, চলতে থাকে: \"তারপর আল্লাহ একজন ফেরেশতা পাঠান, আর তাঁকে চারটি কথার আদেশ দেওয়া হয়। তাঁকে বলা হয়: লেখো তার আমল, তার রিযিক, তার আয়ু, আর সে হতভাগা না সৌভাগ্যবান। তারপর তার ভেতরে রূহ ফুঁকে দেওয়া হয়। তাই তোমাদের কেউ আমল করে যায়, শেষে তার আর জান্নাতের মাঝে এক হাতের বেশি দূরত্ব থাকে না। তখন তার লেখা তাকে ছাড়িয়ে যায়, আর সে জাহান্নামীদের আমল করতে থাকে।"
          },
          {
            "en": "\"And similarly a man amongst you may do (evil) deeds till there is only a cubit between him and the (Hell) Fire, and then what has been written for him decides his behavior, and he starts doing deeds characteristic of the people of Paradise.\" That is al-Bukhari's wording whole, from his Sahih, and Muslim records the report in his Sahih too (2643). In the version Ibn Kathir quotes from Ahmad, the soul is breathed in before the four things are decreed; in al-Bukhari's, after. The verse itself names no durations.",
            "bn": "\"আবার তোমাদের কেউ আমল করে যায়, শেষে তার আর জাহান্নামের মাঝে এক হাতের বেশি দূরত্ব থাকে না। তখন লেখা তাকে ছাড়িয়ে যায়, আর সে জান্নাতীদের আমল করতে থাকে।\" এ হলো বুখারীর সহীহ গ্রন্থের পুরো ভাষ্য। মুসলিমও তাঁর সহীহ গ্রন্থে বর্ণনাটি এনেছেন (২৬৪৩)। ইবন কাসীর আহমাদ থেকে যে পাঠ উদ্ধৃত করেছেন, তাতে চারটি বিষয় লেখার আগে রূহ ফুঁকে দেওয়ার কথা আসে। বুখারীর পাঠে আসে পরে। আয়াত নিজে কোনো সময়ের মাপ বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Is the Other Creation?",
          "bn": "অন্য সৃষ্টিটা কী"
        },
        "p": [
          {
            "en": "Thumma ansha'nahu khalqan akhar: then We brought him into being as another creation. At-Tabari says plainly that the interpreters differed. Some said it is the breathing of the spirit into him, by which a form becomes a human being: Ibn 'Abbas (RA), 'Ikrima, ash-Sha'bi, Mujahid, Abu l-'Aliya, ad-Dahhak and Ibn Zayd. Ibn Kathir adds al-Hasan, ar-Rabi' ibn Anas, as-Suddi, and a report from 'Ali through Ibn Abi Hatim: when the nutfa completes four months, an angel is sent and breathes the spirit into it in the three darknesses.",
            "bn": "সুম্মা আনশা'নাহু খালকান আখার: তারপর আমি তাকে গড়ে তুললাম অন্য এক সৃষ্টি রূপে। তাবারী সোজাসুজি বলেন, তাফসীরকারেরা এখানে মতভেদ করেছেন। কেউ বলেছেন, এ হলো তার ভেতরে রূহ ফুঁকে দেওয়া, যাতে নিছক আকৃতিটি মানুষ হয়ে ওঠে। এ মত ইবন আব্বাস (রাঃ), ইকরিমা, শা'বী, মুজাহিদ, আবুল আলিয়া, দাহহাক ও ইবন যায়দের। ইবন কাসীর যোগ করেন হাসান, রাবী' ইবন আনাস ও সুদ্দীকে, আর ইবন আবী হাতিমের সূত্রে আলী (রাঃ)-এর কথা: নুতফার চারটি মাস পূর্ণ হলে একজন ফেরেশতা পাঠানো হয়, তিনি তিনটি অন্ধকারের ভেতরে তাতে রূহ ফুঁকে দেন।"
          },
          {
            "en": "Others read it as what unfolds after birth. At-Tabari gives a report from Ibn 'Abbas, which al-Baghawi credits to al-'Awfi's transmission, that walks through it step by step: he leaves his mother's womb, and his first cry is the start of his other creation; then he is guided to her breast, learns to stretch out his legs, sits, crawls, stands, walks, is weaned, learns to eat and drink, reaches puberty and comes to move about through the lands. Qatada reported that some said it was the growth of hair, and ad-Dahhak named the teeth and the hair after birth.",
            "bn": "অন্যরা একে বুঝেছেন জন্মের পরের বিকাশ হিসেবে। তাবারী ইবন আব্বাস (রাঃ) থেকে একটি বর্ণনা আনেন, বাগাভী যেটিকে আওফীর বর্ণনা বলে উল্লেখ করেন। তাতে ধাপে ধাপে বলা আছে: সে মায়ের পেট থেকে বেরিয়ে আসে, আর তার প্রথম কান্নাই অন্য সৃষ্টির শুরু। তারপর তাকে মায়ের স্তনের পথ দেখানো হয়। সে পা মেলতে শেখে, বসে, হামাগুড়ি দেয়, দাঁড়ায়, হাঁটে। দুধ ছাড়ে, খেতে আর পান করতে শেখে। একসময় বালেগ হয়, দেশে দেশে চলাফেরা করার বয়সে পৌঁছায়। কাতাদা জানান, কেউ কেউ বলেছেন এ হলো চুল গজানো। আর দাহহাক বলেছেন জন্মের পরের দাঁত ও চুলের কথা।"
          },
          {
            "en": "A third view, from Mujahid through Ibn Abi Najih, is the moment his youth reached its full measure, though at-Tabari also lists Mujahid with the first group by another chain. Al-Baghawi adds from al-Hasan: male or female. Then the weighing. At-Tabari judges the breathing of the spirit most correct. Al-Qurtubi calls it sound to take the phrase as general: this and more, speech, perception, skilful striving and the gaining of understanding, until death. Ibn Kathir sees no contradiction, since the changes begin with the breathing of the spirit.",
            "bn": "তৃতীয় মতটি ইবন আবী নাজীহের সূত্রে মুজাহিদের: যখন তার যৌবন পূর্ণতায় পৌঁছায়। অবশ্য তাবারী অন্য সূত্রে মুজাহিদকে প্রথম দলেও গণনা করেছেন। বাগাভী হাসান থেকে যোগ করেন: পুরুষ না নারী, সেটা। এবার মতগুলোর ওজন। তাবারীর বিচারে রূহ ফুঁকে দেওয়ার মতটাই সবচেয়ে সঠিক। কুরতুবী বলেন, সঠিক হলো কথাটাকে ব্যাপক ধরা: এসব তো আছেই, আরও আছে কথা বলা, উপলব্ধি, দক্ষ চেষ্টা আর বুদ্ধি দিয়ে জ্ঞান অর্জন, মৃত্যু পর্যন্ত। ইবন কাসীর কোনো বিরোধ দেখেন না, কারণ রূহ ফুঁকে দেওয়ার মুহূর্ত থেকেই এই পালাবদলের শুরু।"
          }
        ]
      },
      {
        "h": {
          "en": "From a Form to a Person",
          "bn": "আকৃতি থেকে মানুষ"
        },
        "p": [
          {
            "en": "At-Tabari explains his choice. Before the breathing of the spirit he was in the states Allah described, nutfa, 'alaqa, mudgha and bone; through it he passes from all of them into the meaning of humanity, just as his father Adam (AS) was turned by it from clay into a human being, a creation other than clay. At-Tabari also notes that the him in ansha'nahu goes back to al-insan in 23:12, or may gather all the stages as one thing.",
            "bn": "তাবারী নিজের পছন্দের কারণ খুলে বলেন। রূহ ফুঁকে দেওয়ার আগে সে ছিল আল্লাহর বর্ণিত অবস্থাগুলোতে: নুতফা, আলাকা, মুদগা, হাড়। রূহের মাধ্যমে সে এসব পেরিয়ে মানবতার অর্থে পৌঁছায়। ঠিক যেমন তার পিতা আদম (আঃ) রূহ ফুঁকে দেওয়ায় মাটি থেকে রূপ নিলেন মানুষে, মাটি থেকে আলাদা এক সৃষ্টিতে। তাবারী আরও বলেন, 'আনশা'নাহু'র সর্বনামটি ফিরেছে ২৩:১২ আয়াতের 'আল-ইনসান'-এর দিকে। আবার এমনও হতে পারে যে সব ধাপকে একটি জিনিস ধরে সর্বনামটি সবগুলোকেই বোঝাচ্ছে।"
          },
          {
            "en": "As-Sa'di puts the change in a phrase: he moved from being inanimate to being a living creature. Ibn Kathir gives the one now formed hearing, sight, perception and movement. Ma'arif al-Qur'an draws the line between the stages: the first six belong to the world of elements and substances, while the last is the soul's passage from the world of spirits into the body, which is why it is called a distinct creation.",
            "bn": "সা'দী পরিবর্তনটা এক কথায় বলেন: জড় অবস্থা থেকে সে জীবন্ত প্রাণীতে পরিণত হলো। ইবন কাসীরের বর্ণনায় নতুন গড়ে ওঠা এই সত্তা শোনে, দেখে, বোঝে, নড়াচড়া করে। মাআরিফুল কুরআন ধাপগুলোর মাঝে একটা রেখা টানে। প্রথম ছয়টি ধাপ উপাদান ও বস্তুর জগতের। শেষটি হলো রূহের জগৎ থেকে শরীরে রূহের আগমন, আর সে কারণেই একে বলা হয়েছে আলাদা এক সৃষ্টি।"
          }
        ]
      },
      {
        "h": {
          "en": "Blessed, and Best of Makers",
          "bn": "বরকতময়, শ্রেষ্ঠ নির্মাতা"
        },
        "p": [
          {
            "en": "Then the praise: fa-tabaraka-llahu. Al-Qurtubi gives the form as tafa'ala from baraka. As-Sa'di explains it as: He is exalted, magnified, and His good is abundant. Al-Baghawi says He is worthy of glorification and praise, because He has ever been and ever will be. Ibn Kathir reads the praise against what came before it: having mentioned His power and subtlety in taking this nutfa from state to state and shape to shape until it became a well-proportioned human being, complete in form, He says, So blessed is Allah, the best of creators.",
            "bn": "তারপর প্রশংসা: ফাতাবারাকাল্লাহ। কুরতুবী শব্দটির গঠন বলেন, বারাকাহ থেকে 'তাফাআলা' রূপ। সা'দীর ব্যাখ্যায় এর মানে: তিনি সুউচ্চ, মহান, আর তাঁর কল্যাণ অফুরন্ত। বাগাভী বলেন, তিনি সম্মান ও প্রশংসার হকদার, কারণ তিনি চিরকাল ছিলেন, চিরকাল থাকবেন। ইবন কাসীর প্রশংসাটিকে পড়েন আগের কথার আলোয়। আল্লাহ নিজের কুদরত ও সূক্ষ্ম কৌশলের কথা বললেন: কীভাবে এই নুতফাকে এক অবস্থা থেকে আরেক অবস্থায়, এক আকৃতি থেকে আরেক আকৃতিতে নিয়ে গেলেন, শেষে তা হয়ে উঠল সুগঠিত, পূর্ণাঙ্গ মানুষ। তারপরই তিনি বললেন, কাজেই সর্বোত্তম স্রষ্টা আল্লাহ কতই না বরকতময়।"
          },
          {
            "en": "But if Allah alone creates, who are the other creators? At-Tabari reports two answers. Mujahid: they make and Allah makes, and Allah is the best of makers. Ibn Jurayj: because 'Isa son of Maryam (AS) used to create, and al-Baghawi cites 3:49, I create for you from clay. At-Tabari prefers Mujahid's view, because the Arabs call every maker a khaliq, and quotes Zuhayr praising a man: you cut what you have measured, while some measure and do not cut. Al-Baghawi gives the root sense: khalq is taqdir, measuring out.",
            "bn": "কিন্তু সৃষ্টি তো একমাত্র আল্লাহই করেন, তাহলে অন্য স্রষ্টা কারা? তাবারী দুটি জবাব আনেন। মুজাহিদ বলেছেন: তারা বানায়, আল্লাহও বানান, আর আল্লাহই শ্রেষ্ঠ নির্মাতা। ইবন জুরাইজ বলেছেন, কারণ মারইয়ামপুত্র ঈসা (আঃ) সৃষ্টি করতেন। বাগাভী এখানে ৩:৪৯ উদ্ধৃত করেন: আমি তোমাদের জন্য মাটি থেকে গড়ি। তাবারী মুজাহিদের মত বেছে নেন, কারণ আরবরা যেকোনো কারিগরকে 'খালিক' বলে। প্রমাণ হিসেবে আনেন যুহাইরের এক প্রশংসা-পঙ্‌ক্তি: তুমি যা মাপো তা কেটেও ফেলো, আর কিছু লোক মাপে কিন্তু কাটে না। বাগাভী শব্দের মূল অর্থ বলেন: 'খালক' মানে তাকদীর, অর্থাৎ মেপে ঠিক করা।"
          },
          {
            "en": "Al-Qurtubi glosses the phrase as the most exacting of makers, and answers those who deny the word to people altogether: it is not denied of humans in the sense of making, only in the sense of bringing into being from nothing. Ma'arif al-Qur'an likewise calls human khalq a metaphor for manufacture, the reshaping of what Allah created, citing 29:17, you invent a lie, beside 3:49. As-Sa'di adds that all His creation is good and man the best of it, citing 95:4, in the finest of stature.",
            "bn": "কুরতুবী বাক্যাংশটির অর্থ করেন, নিখুঁততম নির্মাতা। যাঁরা মানুষের বেলায় শব্দটি একেবারেই অস্বীকার করেন, তাঁদের জবাবও দেন। মানুষের ক্ষেত্রে বানানো অর্থে শব্দটি অস্বীকার করা হয় না, অস্বীকার করা হয় শুধু শূন্য থেকে অস্তিত্বে আনার অর্থে। মাআরিফুল কুরআনও বলে, মানুষের 'খালক' রূপক অর্থে নির্মাণ, আল্লাহর সৃষ্ট বস্তুকে নতুন করে গড়া মাত্র। দলিল হিসেবে আনে ৩:৪৯-এর পাশাপাশি ২৯:১৭, তোমরা মিথ্যা বানাও। সা'দী যোগ করেন, তাঁর সব সৃষ্টিই সুন্দর, আর মানুষ তার মধ্যে সবচেয়ে সুন্দর। প্রমাণ ৯৫:৪, আমি মানুষকে সৃষ্টি করেছি সর্বোত্তম গঠনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Words Spoken Before Revelation",
          "bn": "ওহির আগেই উচ্চারিত কথা"
        },
        "p": [
          {
            "en": "Two commentators report that a Companion spoke the closing words before they came down. Ibn Kathir gives, through Ibn Abi Hatim, 'Umar ibn al-Khattab (RA) saying: my Lord agreed with me in four things; when 23:12 came down I said, So blessed is Allah, the best of creators, and it was revealed so. Al-Qurtubi relates that the Prophet ﷺ answered, Thus was it revealed, and cites the Musnad of at-Tayalisi; neither grades the report here. Ibn Kathir adds a second, in which Mu'adh speaks the words as Zayd ibn Thabit takes dictation.",
            "bn": "দুজন তাফসীরকার জানান, শেষ বাক্যটি নাযিল হওয়ার আগেই একজন সাহাবী তা উচ্চারণ করেছিলেন। ইবন কাসীর ইবন আবী হাতিমের সূত্রে উমার ইবনুল খাত্তাব (রাঃ)-এর কথা আনেন: চারটি বিষয়ে আমার রব আমার সঙ্গে মিলে গেছেন। ২৩:১২ নাযিল হলে আমি বললাম, ফাতাবারাকাল্লাহু আহসানুল খালিকীন, আর ঠিক এ কথাই নাযিল হলো। কুরতুবীর বর্ণনায় নবী ﷺ জবাবে বললেন, এভাবেই নাযিল হয়েছে, আর তিনি মুসনাদে তায়ালিসীর বরাত দেন। এখানে দুজনের কেউই বর্ণনাটির মান বলেননি। ইবন কাসীর দ্বিতীয় আরেকটি বর্ণনা আনেন: যায়দ ইবন সাবিত (রাঃ) অংশটি লিখে নিচ্ছিলেন, তখন মুআয (রাঃ) কথাটি বলে ফেলেন।"
          },
          {
            "en": "Ibn Kathir rejects that second report: its narrator Jabir al-Ju'fi is very weak, and it is gravely objectionable, since the sura is Meccan, while Zayd wrote down revelation only in Medina and Mu'adh accepted Islam only in Medina. Al-Qurtubi also relates that the speaker is said to have been Mu'adh, and also that it was 'Abdullah ibn Abi Sarh, who on that account left Islam, saying he would bring the like of what Muhammad brought; 6:93, he says, came down concerning him. These are their reports, with their own notes.",
            "bn": "দ্বিতীয় বর্ণনাটি ইবন কাসীর নাকচ করে দেন। তাঁর ভাষায় এর বর্ণনাকারী জাবির আল-জু'ফী খুবই দুর্বল, আর বর্ণনাটি মারাত্মক রকম আপত্তিকর। কারণ সূরাটি মাক্কী, অথচ যায়দ ওহি লিখেছেন কেবল মদীনায়, আর মুআয ইসলাম গ্রহণ করেছেন মদীনাতেই। কুরতুবী 'বর্ণিত আছে' বলে জানান, বক্তা নাকি ছিলেন মুআয। তিনি এ-ও বর্ণনা করেন যে বক্তা ছিল আবদুল্লাহ ইবন আবী সারহ। এ কারণেই সে মুরতাদ হয়ে যায় আর বলে, মুহাম্মাদ যা আনেন, আমিও তেমন আনব। কুরতুবী বলেন, ৬:৯৩ আয়াত তার ব্যাপারেই নাযিল হয়। এগুলো তাঁদেরই বর্ণনা, তাঁদেরই মন্তব্যসহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Then Death, Then the Raising",
          "bn": "তারপর মৃত্যু, তারপর পুনরুত্থান"
        },
        "p": [
          {
            "en": "The sentence does not close the passage. 23:15 says that after that you will surely die, and 23:16 that on the Day of Resurrection you will be raised. Ibn Kathir's abridged commentary reads them together: created first from nothing, you will die, and then be created anew, as 29:20 says, then Allah will bring forth the later creation, when souls return to their bodies and all are brought to account. The verse has walked its reader through every stage, each made by the same speaker, and handed him its closing praise to say.",
            "bn": "এ বাক্যেই অংশটি শেষ হয় না। ২৩:১৫ বলে, এরপর তোমরা অবশ্যই মরবে। ২৩:১৬ বলে, কিয়ামাতের দিন তোমাদের আবার ওঠানো হবে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর এগুলোকে একসঙ্গে পড়ে: প্রথমে শূন্য থেকে সৃষ্টি, তারপর মৃত্যু, তারপর নতুন করে সৃষ্টি। যেমন ২৯:২০ বলে, তারপর আল্লাহ পরবর্তী সৃষ্টি ঘটাবেন, যেদিন রূহগুলো শরীরে ফিরে আসবে আর সবার হিসাব নেওয়া হবে। আয়াতটি পাঠককে প্রতিটি ধাপ পার করিয়ে এনেছে, প্রতিটির কর্তা একই। তারপর তার হাতে তুলে দিয়েছে শেষের প্রশংসাবাক্যটি, যেন সে নিজেই তা উচ্চারণ করে।"
          }
        ]
      }
    ]
  },
  "23:16": {
    "sections": [
      {
        "h": {
          "en": "The Last Link in the Chain",
          "bn": "শিকলের শেষ কড়া"
        },
        "p": [
          {
            "en": "The surah opened with the believers who will inherit Firdaus (23:10 and 23:11). Then 23:12 turned to the making of a human being, and since then its main steps have been fastened to one another by a single word, thumma, then. Then We placed him as a drop in a firm lodging (23:13). Then We made the drop a clot, and then brought him into being as another creation (23:14). Then, after that, you will surely die (23:15). And then this verse, the last link: thumma innakum yawma l-qiyamati tub'athun, then on the Day of Resurrection you will be raised.",
            "bn": "সূরার শুরু হয়েছিল সেই মুমিনদের কথা দিয়ে, যারা ফিরদাউসের উত্তরাধিকারী হবে (২৩:১০ ও ২৩:১১)। তারপর ২৩:১২ আয়াত মানুষ বানানোর কথায় ফিরল। সেখান থেকে বড় ধাপগুলো একটা আরেকটার সঙ্গে জোড়া লেগেছে একটিমাত্র শব্দে: সুম্মা, তারপর। তারপর আমি তাকে শুক্রবিন্দু করে রাখলাম এক নিরাপদ আধারে (২৩:১৩)। তারপর শুক্রবিন্দুকে বানালাম জমাট রক্ত, আর শেষে তাকে গড়ে তুললাম আরেক সৃষ্টিতে (২৩:১৪)। এরপর আসে মৃত্যু: তারপর তোমরা অবশ্যই মরবে (২৩:১৫)। আর তারপর এই আয়াত, শিকলের শেষ কড়া: সুম্মা ইন্নাকুম ইয়াওমাল কিয়ামাতি তুব'আসূন, তারপর কিয়ামতের দিন তোমাদের ওঠানো হবে।"
          },
          {
            "en": "The commentators say little about the verse itself, and what they say shows where it sits. Al-Qurtubi's whole note is one line: then He told of the raising after death, and said, then on the Day of Resurrection you will be raised. Al-Baghawi simply repeats the verse. Both treat it as news, a report of what is coming, placed straight after the report of death. The stages in the womb belong to 23:14, and the deniers' question about crumbled bones comes later, at 23:35. This verse's own work is the step after the grave.",
            "bn": "আয়াতটি নিয়ে তাফসীরকারেরা কথা বলেছেন অল্প, তবে সেই অল্প কথাতেই বোঝা যায় এর জায়গা কোথায়। কুরতুবীর পুরো টীকা একটিমাত্র লাইনের: তারপর তিনি মৃত্যুর পরের পুনরুত্থানের খবর দিলেন এবং বললেন, তারপর কিয়ামতের দিন তোমাদের ওঠানো হবে। বাগাভী শুধু আয়াতটি আবার উল্লেখ করেন। দুজনেই একে দেখেন খবর হিসেবে, সামনে যা আসছে তার সংবাদ, যা বসানো হয়েছে মৃত্যুর সংবাদের ঠিক পরে। মাতৃগর্ভের ধাপগুলোর আলোচনা ২৩:১৪ আয়াতের। আর চূর্ণ হাড় নিয়ে অস্বীকারকারীদের প্রশ্ন আসবে পরে, ২৩:৩৫ আয়াতে। এ আয়াতের নিজের কাজ কবরের পরের ধাপটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Sentences Cut Alike",
          "bn": "একই ছাঁচের দুই বাক্য"
        },
        "p": [
          {
            "en": "Set the last two verses side by side. Thumma innakum ba'da dhalika la-mayyitun: then after that you will surely die. Thumma innakum yawma l-qiyamati tub'athun: then on the Day of Resurrection you will be raised. Both open with the same two words, then, indeed you. Both name a time, and both close on what will happen to you. Each is five Arabic words long. And both speak to you directly, after three verses that described the making of a human being from the outside, as him: We placed him, We brought him into being.",
            "bn": "শেষ দুটি আয়াত পাশাপাশি রেখে দেখুন। সুম্মা ইন্নাকুম বা'দা যালিকা লামাইয়িতূন: তারপর, এর পরে তোমরা অবশ্যই মরবে। সুম্মা ইন্নাকুম ইয়াওমাল কিয়ামাতি তুব'আসূন: তারপর কিয়ামতের দিন তোমাদের ওঠানো হবে। দুটিই শুরু হয় একই দুই শব্দে, তারপর নিশ্চয়ই তোমরা। দুটিতেই একটা সময়ের নাম আছে, আর দুটিই শেষ হয় তোমাদের সঙ্গে কী ঘটবে তা দিয়ে। আরবিতে প্রতিটি আয়াত পাঁচ শব্দের। আরেকটা মিল আছে। আগের তিনটি আয়াতে মানুষ তৈরির বর্ণনা এসেছিল বাইরে থেকে, তাকে বলে: আমি তাকে রাখলাম, আমি তাকে গড়লাম। এ দুই আয়াতে কথা সরাসরি আপনাকে।"
          },
          {
            "en": "Two differences are visible in the Arabic. The verse on death puts an emphatic la- on its last word, and that word, mayyitun, describes a state: you are ones who will die. The verse on the raising has no la-, and it ends on a verb in the passive, tub'athun, you will be raised, without naming who raises. None of the commentaries fetched for this verse remarks on either difference, so they are noted here as features of the text and left unexplained. What the grammar does show is that the raising is done to them, not by them.",
            "bn": "আরবিতে দুটি পার্থক্য চোখে পড়ে। মৃত্যুর আয়াতে শেষ শব্দের শুরুতে জোর দেওয়ার 'লা' বসেছে, আর সেই শব্দ, মাইয়িতূন, একটা অবস্থা বোঝায়: তোমরা মরণশীল, মরবেই। পুনরুত্থানের আয়াতে কোনো 'লা' নেই। সেটা শেষ হয় কর্মবাচ্যের এক ক্রিয়ায়, তুব'আসূন, তোমাদের ওঠানো হবে। কে ওঠাবেন, তা বলা হয়নি। এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিই এ দুই পার্থক্য নিয়ে কিছু বলে না। তাই এখানে এগুলো শুধু পাঠের বৈশিষ্ট্য হিসেবে উল্লেখ থাকল, ব্যাখ্যা ছাড়া। তবে ব্যাকরণ এটুকু দেখায়: ওঠানোটা তাদের সঙ্গে ঘটবে, তারা নিজেরা উঠবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Called Dying While Still Alive",
          "bn": "বেঁচে থেকেই মরণশীল"
        },
        "p": [
          {
            "en": "The text filed under this verse in at-Tabari's commentary is in fact his note on 23:15, and it explains that verse's word for the dying. Mayyitun was said, he writes, because it is news of a state that will come upon them and has not yet come. The Arabs say of a man who has not died that he is ma'it, and mayyit before long, but they do not call a man who has already died ma'it. In the same way, he adds, the Arabs use that form of a man who will covet what you have tomorrow, before he has done so.",
            "bn": "তাবারীর তাফসীরে এ আয়াতের জায়গায় যে লেখা রাখা আছে, তা আসলে ২৩:১৫ আয়াত নিয়ে তাঁর টীকা। সেখানে তিনি ওই আয়াতের মরণশীল শব্দটির ব্যাখ্যা দেন। তাঁর ভাষায়, মাইয়িতূন বলা হয়েছে কারণ এটা এমন এক অবস্থার খবর, যা তাদের উপর আসবে, কিন্তু এখনো আসেনি। আরবরা যে মরেনি তার সম্পর্কে বলে, সে মা'ইত, অল্প দিনের মধ্যেই মাইয়িত। কিন্তু যে মারা গেছে, তাকে তারা মা'ইত বলে না। তিনি আরও বলেন, যে লোক আগামীকাল আপনার জিনিসের প্রতি লোভ করবে কিন্তু এখনো করেনি, তার বেলাতেও আরবরা শব্দের ওই রূপটাই ব্যবহার করে।"
          },
          {
            "en": "Read with at-Tabari's note, the two verses speak to the living about what they are about to become. You, who are alive and listening, are already called the dying, and in the next breath you are told you will be raised, though you have not yet died. Both pieces of news arrive early, which is the only time news of this kind is of any use. The dead cannot act on being told they will die, and on the Day itself nobody needs telling that they have been raised.",
            "bn": "তাবারীর টীকা মাথায় রেখে পড়লে দেখা যায়, দুই আয়াতই জীবিত মানুষকে বলছে তারা কী হতে চলেছে। আপনি বেঁচে আছেন, শুনছেন, অথচ আপনাকে এখনই মরণশীল বলা হচ্ছে। পরের নিঃশ্বাসেই বলা হচ্ছে, আপনাকে ওঠানো হবে, যদিও আপনি এখনো মারাই যাননি। দুটি খবরই আসছে আগেভাগে। আর এমন খবর কাজে লাগে কেবল আগেভাগে পেলেই। মৃত মানুষকে তার মৃত্যুর খবর দিলে সে আর কিছু করতে পারে না। আর কিয়ামতের দিন কাউকে বলে দিতে হবে না যে তাকে ওঠানো হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Day Named for Standing",
          "bn": "দাঁড়ানোর নামে যে দিন"
        },
        "p": [
          {
            "en": "Ibn Kathir explains the Day of Resurrection with three phrases in a row. It is the later bringing-into-being; it is yawm al-ma'ad, the Day of Return; and it is qiyam al-arwah wa-l-ajsad, the standing up of souls and bodies. His word qiyam, standing, comes from the same root as qiyama, and set beside it, his gloss lets the name of the Day be read by what happens on it. The abridged English rendering of his commentary puts it as the day when souls are restored to their bodies. Either way, the raising he describes is of the whole person.",
            "bn": "কিয়ামতের দিনের ব্যাখ্যায় ইবন কাসীর পরপর তিনটি কথা বলেন। এটা পরবর্তী সৃষ্টি। এটা ইয়াওমুল মা'আদ, ফিরে আসার দিন। আর এটা কিয়ামুল আরওয়াহি ওয়াল আজসাদ, রূহ ও দেহের উঠে দাঁড়ানো। তাঁর শব্দ কিয়াম, মানে দাঁড়ানো, এসেছে কিয়ামাহ শব্দের একই ধাতু থেকে। তাই তাঁর ব্যাখ্যা পাশে রাখলে দিনটির নাম পড়া যায় সেদিন যা ঘটবে তা দিয়ে। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি রূপে কথাটা এসেছে এভাবে: যেদিন রূহগুলো দেহে ফিরিয়ে দেওয়া হবে। যেভাবেই পড়ুন, তিনি যে ওঠানোর কথা বলছেন তা গোটা মানুষের।"
          },
          {
            "en": "Al-Muyassar fills in the distance between the two verses: then you, after death and the passing away of this world, will be raised on the Day of Resurrection, alive, from your graves, for the reckoning and the recompense. Two things are added there. The world itself comes to an end before the raising, and those raised come out of their graves alive. The verse crosses all of that with one word, thumma. A reader who pauses on it can feel how much ground that small word covers: every grave from the first to the last, and the end of the world.",
            "bn": "দুই আয়াতের মাঝের দূরত্বটা মুয়াসসার ভরে দেয়: তারপর মৃত্যু আর দুনিয়ার অবসানের পরে কিয়ামতের দিন তোমাদের কবর থেকে জীবিত ওঠানো হবে, হিসাব ও প্রতিদানের জন্য। এখানে দুটি কথা যোগ হলো। ওঠানোর আগে দুনিয়াটাই শেষ হয়ে যাবে। আর যাদের ওঠানো হবে, তারা কবর থেকে বের হবে জীবিত অবস্থায়। আয়াত এই পুরো পথ পার হয়েছে একটিমাত্র শব্দে, সুম্মা। এখানে একটু থামলে টের পাওয়া যায়, ছোট্ট শব্দটা কত দূর জুড়ে আছে: প্রথম কবর থেকে শেষ কবর পর্যন্ত, আর দুনিয়ার শেষ পর্যন্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Brought Into Being Twice",
          "bn": "দুবার অস্তিত্বে আনা"
        },
        "p": [
          {
            "en": "Ibn Kathir's first word for the raising is an-nash'a al-akhira, the later bringing-into-being, and he supports it with 29:20, a verse that uses the same phrase. The abridged English version of his commentary spells out the sequence it sees in 23:15 and 23:16: after first being created from nothing, you will eventually die, and then you will be created anew. In his reading the raising is itself a making, the second of two, and 29:20 says it is Allah who brings it forth, as He brought forth the first.",
            "bn": "পুনরুত্থান বোঝাতে ইবন কাসীরের প্রথম শব্দ আন-নাশআতুল আখিরাহ, পরবর্তী সৃষ্টি। এর সমর্থনে তিনি আনেন ২৯:২০ আয়াত, যেখানে ঠিক এই শব্দবন্ধটিই আছে। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি রূপ ২৩:১৫ ও ২৩:১৬ আয়াতের ধারাটা খুলে বলে: প্রথমে শূন্য থেকে সৃষ্টি, তারপর একসময় মৃত্যু, তারপর নতুন করে সৃষ্টি। তাঁর পাঠে পুনরুত্থান নিজেই এক নতুন বানানো, দুটির মধ্যে দ্বিতীয়টি। আর ২৯:২০ আয়াত বলে, এটা অস্তিত্বে আনবেন আল্লাহ, যেমন প্রথমটিও তিনিই এনেছিলেন।"
          },
          {
            "en": "His word is worth a second look. Nash'a comes from the same root as ansha'nahu in 23:14: then We brought him into being as another creation. Ibn Kathir does not draw that connection himself in the text fetched for this verse, but it is plain in the Arabic. One family of words names what 23:14 calls another creation, the turn that makes a formed body into a person, and names the making again of the dead. A reader who holds the two together sees one kind of act at the start of a life and again after its end.",
            "bn": "তাঁর শব্দটা আরেকবার দেখার মতো। নাশআহ এসেছে ২৩:১৪ আয়াতের আনশা'নাহু শব্দের একই ধাতু থেকে: তারপর আমি তাকে গড়ে তুললাম আরেক সৃষ্টিতে। এ আয়াতের জন্য আনা লেখায় ইবন কাসীর নিজে এ যোগসূত্র টানেননি। কিন্তু আরবিতে তা স্পষ্ট। একই শব্দ-পরিবার দুটি জিনিসের নাম দেয়। একটি হলো ২৩:১৪ আয়াতে যাকে আরেক সৃষ্টি বলা হয়েছে, গড়া দেহের মানুষ হয়ে ওঠার সেই মোড়। অন্যটি মৃতদের আবার বানানো। দুটোকে একসঙ্গে ধরলে দেখা যায়, একই ধরনের কাজ আছে জীবনের শুরুতে, আবার জীবন শেষ হওয়ার পরেও।"
          },
          {
            "en": "There is also a difference of proportion. The first making took three verses, stage after stage: drop, clot, lump, bones, flesh, and then another creation. The second making takes five words and offers no stages at all. The passage does not argue for it at length, and it does not need to. It has just shown, in detail the listener can recognise from his own life, the same Maker doing the first; the second is stated on the strength of the first, and the reader is left to see the connection.",
            "bn": "অনুপাতেও একটা পার্থক্য আছে। প্রথম সৃষ্টির বর্ণনায় লেগেছে তিনটি আয়াত, ধাপের পর ধাপ: শুক্রবিন্দু, জমাট রক্ত, মাংসপিণ্ড, হাড়, মাংস, তারপর আরেক সৃষ্টি। দ্বিতীয় সৃষ্টির জন্য পাঁচটি শব্দ, কোনো ধাপের উল্লেখ নেই। আয়াত এর পক্ষে লম্বা যুক্তি দেয় না, দেওয়ার দরকারও নেই। এইমাত্র সে দেখিয়েছে, একই স্রষ্টা প্রথমটি করেছেন, আর তার খুঁটিনাটি শ্রোতা নিজের জীবন থেকেই চেনে। দ্বিতীয়টির কথা বলা হয়েছে প্রথমটির জোরে। যোগসূত্রটা খুঁজে নেওয়ার দায় পাঠকের।"
          }
        ]
      },
      {
        "h": {
          "en": "Raised in Order to Be Repaid",
          "bn": "ওঠানো হবে প্রতিদানের জন্য"
        },
        "p": [
          {
            "en": "The verse says only that you will be raised. Every commentator who says more says what for, and they say it in nearly the same words. Ibn Kathir: He will bring all creatures to account and pay every doer his deed in full, if good then good, and if evil then evil. Al-Muyassar: for the reckoning and the recompense. As-Sa'di: and you will be recompensed for your deeds, the good of them and the bad. Ma'arif al-Qur'an: so that his deeds in this world may be weighed, and he sent to Paradise or Hell as he deserves.",
            "bn": "আয়াত শুধু বলে, তোমাদের ওঠানো হবে। যে তাফসীরকারই এর বেশি বলেছেন, তিনি বলেছেন কেন ওঠানো হবে, আর প্রায় একই ভাষায়। ইবন কাসীর: তিনি সব সৃষ্টির হিসাব নেবেন এবং প্রত্যেক আমলকারীকে তার আমলের পুরো প্রতিদান দেবেন, ভালো হলে ভালো, মন্দ হলে মন্দ। মুয়াসসার: হিসাব ও প্রতিদানের জন্য। সা'দী: তোমাদের আমলের প্রতিদান দেওয়া হবে, ভালোগুলোর এবং মন্দগুলোর। মাআরিফুল কুরআন: যাতে দুনিয়ায় করা তার আমল ওজন করা হয়, আর যার যা প্রাপ্য, সে অনুযায়ী তাকে জান্নাতে বা জাহান্নামে পাঠানো হয়।"
          },
          {
            "en": "There is no disagreement here to report. The commentators differ only in what they lean on. Ibn Kathir's verb is yuwaffi, to pay in full, a word that leaves no part of the deed out of the payment, however long the grave lies between the two. As-Sa'di names the good and the bad side by side, so that neither is forgotten. Ma'arif speaks of weighing and of the two destinations. And Ma'arif closes its note with a plain sentence about the whole passage: this is how a man's life would end.",
            "bn": "এখানে কোনো মতভেদ নেই। পার্থক্য শুধু কে কোন দিকে জোর দেন তাতে। ইবন কাসীরের ক্রিয়া ইউওয়াফফী, পুরোপুরি পরিশোধ করা। শব্দটা আমলের কোনো অংশকে প্রতিদানের বাইরে রাখে না, আমল আর প্রতিদানের মাঝে কবরে যত দিনই কাটুক। সা'দী ভালো আর মন্দকে পাশাপাশি রাখেন, যাতে কোনোটাই বাদ না পড়ে। মাআরিফ বলে ওজনের কথা আর দুই গন্তব্যের কথা। আর পুরো বর্ণনা নিয়ে মাআরিফ তার টীকা শেষ করে এক সাদামাটা বাক্যে: মানুষের জীবন এভাবেই শেষ হবে।"
          },
          {
            "en": "Put together, the commentators turn the verse from a fact about bodies into an appointment. Death closes a life but not its record. What a person did, and what he left undone, stays owed until the Day it is weighed. The verse itself is addressed to you rather than described from outside. A report that the dead will rise could be filed away; a sentence that says you will be raised, followed at once by the reckoning, asks the listener what he is bringing.",
            "bn": "সব মিলিয়ে তাফসীরকারেরা আয়াতটিকে দেহ নিয়ে একটা তথ্য থেকে বদলে দেন এক নির্ধারিত সাক্ষাতে। মৃত্যু জীবনকে শেষ করে, কিন্তু জীবনের হিসাবের খাতা বন্ধ করে না। মানুষ যা করেছে, আর যা করেনি, তা পাওনা হয়ে থাকে, যতদিন না সেদিন ওজন করা হয়। আয়াতও বাইরে থেকে বর্ণনা না দিয়ে সরাসরি আপনাকে বলছে। মৃতেরা উঠবে, এমন খবর শুনে তুলে রাখা যায়। কিন্তু যে বাক্য বলে, আপনাকে ওঠানো হবে, আর তার পরেই আসে হিসাব, সে বাক্য শ্রোতাকে জিজ্ঞেস করে: সঙ্গে কী নিয়ে যাচ্ছেন?"
          }
        ]
      },
      {
        "h": {
          "en": "As-Sa'di's Companion Passage",
          "bn": "সা'দীর পাশে রাখা আয়াতগুলো"
        },
        "p": [
          {
            "en": "As-Sa'di does not stop at the recompense. Beside this verse he sets a passage from Surat al-Qiyama, 75:36 to 75:40. It asks whether man supposes he will be left suda, without purpose; recalls that he was a drop of emitted fluid, then a clot, which was then formed and proportioned and made into the two sexes, male and female; and ends by asking whether He who did that is not able to give life to the dead. He quotes it whole and adds no comment of his own.",
            "bn": "সা'দী প্রতিদানের কথায় থামেন না। এ আয়াতের পাশে তিনি রাখেন সূরা কিয়ামাহর ৭৫:৩৬ থেকে ৭৫:৪০ আয়াত। সেখানে প্রশ্ন করা হয়েছে, মানুষ কি ভাবে তাকে সুদা, উদ্দেশ্যহীন অবস্থায় ছেড়ে দেওয়া হবে? তারপর মনে করিয়ে দেওয়া হয়েছে, সে ছিল নিক্ষিপ্ত বীর্যের এক ফোঁটা, তারপর জমাট রক্ত, তারপর তাকে গড়া হলো, সুঠাম করা হলো, তা থেকে বানানো হলো দুই জোড়া, নর ও নারী। শেষে প্রশ্ন: যিনি এসব করেছেন, তিনি কি মৃতকে জীবিত করতে সক্ষম নন? সা'দী আয়াতগুলো পুরো উদ্ধৃত করেন, নিজের কোনো মন্তব্য যোগ করেন না।"
          },
          {
            "en": "The pairing speaks for itself. The passage in Surat al-Qiyama runs in the same order as this surah, drop, clot, forming, and arrives at the same place, the dead given life. Placed here without comment, it lets 23:12 to 23:16 be read as one argument: the first making, which no listener can deny, is the evidence for the second. And the opening question of 75:36 names what the alternative would mean. A life that ends in the grave with nothing after it would be a life left without purpose, its good unrewarded and its wrongs unanswered.",
            "bn": "এই জোড়া নিজেই কথা বলে। সূরা কিয়ামাহর আয়াতগুলো চলে এ সূরার একই ক্রমে: শুক্রবিন্দু, জমাট রক্ত, গড়ন। আর পৌঁছায় একই জায়গায়: মৃতকে জীবন দেওয়া। মন্তব্য ছাড়াই আয়াতগুলো এখানে বসানোয় ২৩:১২ থেকে ২৩:১৬ আয়াতকে একটি যুক্তি হিসেবে পড়া যায়। প্রথম সৃষ্টি, যা কোনো শ্রোতা অস্বীকার করতে পারে না, সেটাই দ্বিতীয় সৃষ্টির প্রমাণ। আর ৭৫:৩৬ আয়াতের শুরুর প্রশ্নটি দেখিয়ে দেয় বিকল্পটা কী দাঁড়াত। যে জীবন কবরে গিয়ে শেষ, তার পরে আর কিছু নেই, সে জীবন হতো উদ্দেশ্যহীন। তার ভালোর কোনো পুরস্কার নেই, অন্যায়ের কোনো জবাব নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Barefoot on That Day",
          "bn": "সেদিন খালি পায়ে"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it; the narrations in Ibn Kathir's grouped passage belong to the earlier verses on Adam and the womb. A sound narration about that Day, not attached to this verse, is in Sahih al-Bukhari (6527): Narrated `Aisha: Allah's Messenger (ﷺ) said, \"The people will be gathered barefooted, naked, and uncircumcised.\" I said, \"O Allah's Messenger (ﷺ)! Will the men and the women look at each other?\" He said, \"The situation will be too hard for them to pay attention to that.\"",
            "bn": "এ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি। ইবন কাসীরের একত্রে আলোচিত অংশে যে বর্ণনাগুলো আছে, সেগুলো আদম (আঃ) ও মাতৃগর্ভ নিয়ে আগের আয়াতগুলোর। সেই দিন নিয়ে একটি সহীহ বর্ণনা আছে সহীহ বুখারীতে (৬৫২৭), তবে তা এ আয়াতের সঙ্গে যুক্ত নয়। আয়েশা (রাঃ) বলেন, আল্লাহর রাসূল ﷺ বললেন, \"তোমাদের একত্র করা হবে খালি পায়ে, বস্ত্রহীন, খতনাবিহীন অবস্থায়।\" আমি বললাম, \"হে আল্লাহর রাসূল, নারী আর পুরুষ কি একে অপরের দিকে তাকাবে?\" তিনি বললেন, \"ব্যাপারটা তখন এত কঠিন হবে যে সেদিকে মন দেওয়ার কারও অবস্থা থাকবে না।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "Her question is the question of someone who lives in this world, where being seen matters a great deal. His answer measures the Day by what it pushes out of people's minds. What fills a life here, how we look, who is watching, will not even be noticed there. The verse said you will be raised; the narration shows what the raised will not be busy with, and it is each other.",
            "bn": "আয়েশা (রাঃ)-এর প্রশ্নটা এই দুনিয়ার মানুষের প্রশ্ন, যেখানে কে কাকে দেখছে, তা অনেক বড় ব্যাপার। নবী ﷺ-এর জবাব দিনটাকে মাপে এই দিয়ে যে, মানুষের মন থেকে সেদিন কী কী সরে যাবে। এখানে যা দিয়ে জীবন ভরে থাকে, কেমন দেখাচ্ছি, কে তাকিয়ে আছে, সেদিন তা চোখেই পড়বে না। আয়াত বলেছে, তোমাদের ওঠানো হবে। আর বর্ণনাটি দেখায়, যাদের ওঠানো হবে তারা কী নিয়ে ব্যস্ত থাকবে না: একে অপরকে নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Back to Sky and Rain",
          "bn": "আবার আকাশ আর বৃষ্টির কাছে"
        },
        "p": [
          {
            "en": "Then the surah turns. Ma'arif al-Qur'an notes that what follows is prefaced by a reference to the creation of the skies, and 23:17 speaks of seven paths above you and of a Lord never heedless of His creation. Rain, gardens and livestock follow. The listener who has just been told of his death and his raising is sent back to the world he lives in, to read it again. Every ordinary gift after this verse is a gift to someone who will be raised and asked what he did with it.",
            "bn": "এরপর সূরা মোড় নেয়। মাআরিফুল কুরআন উল্লেখ করে, সামনের আলোচনার আগে আসে আকাশ সৃষ্টির কথা। ২৩:১৭ আয়াত বলে তোমাদের উপরের সাতটি স্তরের কথা, আর এমন রবের কথা, যিনি নিজের সৃষ্টি সম্পর্কে কখনো অমনোযোগী নন। তারপর আসে বৃষ্টি, বাগান আর গবাদি পশু। যে শ্রোতা এইমাত্র নিজের মৃত্যু আর পুনরুত্থানের খবর শুনল, তাকে ফেরত পাঠানো হয় তার চেনা দুনিয়ায়, নতুন চোখে পড়ার জন্য। এ আয়াতের পরে আসা প্রতিটি সাধারণ নিয়ামত এমন একজনকে দেওয়া, যাকে আবার ওঠানো হবে আর জিজ্ঞেস করা হবে, সে নিয়ামত দিয়ে সে কী করেছে।"
          }
        ]
      }
    ]
  },
  "23:18": {
    "sections": [
      {
        "h": {
          "en": "Down From the Seven Paths",
          "bn": "সাত স্তরের ওপার থেকে নেমে আসা"
        },
        "p": [
          {
            "en": "The passage has turned from the making of a human being to the sky. 23:17 speaks of seven tara'iq above you and adds that Allah has never been heedless of His creation. 23:18 brings something down from that sky. Wa-anzalna mina-s-sama'i ma'an bi-qadar: and We sent down water from the sky in measure. Fa-askannahu fi-l-ard: and We lodged it in the earth. Wa-inna 'ala dhahabin bihi la-qadirun: and We are surely able to take it away. Thirteen Arabic words, three clauses.",
            "bn": "অংশটি মানুষ সৃষ্টির বর্ণনা থেকে সবে মাথার উপরের আকাশের দিকে ফিরেছে। ২৩:১৭ আয়াত বলছে তোমাদের উপরে সাতটি তারাইকের কথা, সঙ্গে জানিয়ে দিচ্ছে, আল্লাহ তাঁর সৃষ্টি সম্পর্কে কখনো উদাসীন নন। ২৩:১৮ আয়াত সেই আকাশ থেকে কিছু একটা নামিয়ে আনে। ওয়া আনযালনা মিনাস সামায়ি মাআম বিকাদার: আমি আকাশ থেকে পানি নামিয়েছি পরিমাণমতো। ফা-আসকান্নাহু ফিল আরদ: তারপর তা মাটিতে থিতু করে রেখেছি। ওয়া ইন্না আলা যাহাবিম বিহী লাকাদিরূন: আর তা সরিয়ে নিতেও আমি অবশ্যই সক্ষম। আরবিতে তেরোটি শব্দ, তিনটি বাক্যাংশ।"
          },
          {
            "en": "The commentators read it first as a favour. Ibn Kathir opens by saying that Allah is naming His blessings on His servants, blessings that cannot be counted or reckoned. Al-Qurtubi, who sets out his discussion as four questions, begins the first by calling the verse one of the favours Allah reminds His creation of, and among the greatest of them, he says, is water: the life of bodies and the growth of animals.",
            "bn": "তাফসীরকারেরা প্রথমে আয়াতটিকে পড়েন নিয়ামত হিসেবে। ইবন কাসীর শুরুতেই বলেন, আল্লাহ এখানে বান্দাদের উপর তাঁর এমন নিয়ামতের কথা বলছেন, যা গুনে বা হিসাব করে শেষ করা যায় না। কুরতুবী তাঁর আলোচনা সাজান চারটি মাসআলায়। প্রথমটিতেই বলেন, এ আয়াত সেইসব নিয়ামতের একটি, যা আল্লাহ তাঁর সৃষ্টিকে মনে করিয়ে দেন। আর সবচেয়ে বড় নিয়ামতগুলোর একটি পানি, যা দেহের জীবন আর প্রাণীর বেড়ে ওঠা।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Ruin Nor Shortfall",
          "bn": "না সর্বনাশ, না ঘাটতি"
        },
        "p": [
          {
            "en": "Ibn Kathir explains bi-qadar as according to need: not so much that it ruins the land and its settlements, and not so little that it fails the crops and fruits, but as much as is needed for watering, drinking and use. As-Sa'di says the same from the side of those who receive it. The water is provision for you and your livestock, sent in a measure that suffices: never cut short until land and trees go without, and never increased past bearing until it wrecks homes and plants cannot live with it.",
            "bn": "ইবন কাসীর বিকাদারের ব্যাখ্যা দেন প্রয়োজন অনুযায়ী বলে। এত বেশি নয় যে জমি আর জনবসতি নষ্ট করে দেয়, আবার এত কম নয় যে ফসল আর ফলের জন্য কুলায় না। বরং সেচ, পান আর কাজে লাগানোর জন্য যতটুকু দরকার, ঠিক ততটুকু। সা'দী একই কথা বলেন যারা পানি পায় তাদের দিক থেকে। এ পানি আপনাদের আর আপনাদের গবাদি পশুর রিযিক, নামে যথেষ্ট পরিমাণে। কখনো এত কমানো হয় না যে জমি আর গাছ অভাবে পড়ে, আবার এত বাড়ানো হয় না যে সহ্যের বাইরে গিয়ে ঘরবাড়ি ভাসিয়ে দেয় আর গাছপালা বাঁচতে পারে না।"
          },
          {
            "en": "As-Sa'di adds that the measure lies in timing as well as amount: Allah sends it down when it is needed, and turns it away when its going on would do harm. Al-Qurtubi is brief: a measure that sets things right, since more would destroy. He links the word to 15:21, where nothing exists but that its stores are with Allah, and it is sent down only in a known measure. Al-Baghawi reads bi-qadar as a measure Allah knows, and quotes Muqatil: as much as suffices them for their living. The Muyassar says: as creatures need.",
            "bn": "সা'দী আরও বলেন, এই মাপ শুধু পরিমাণের নয়, সময়েরও। দরকারের সময় আল্লাহ পানি নামান, আর টানা চলতে থাকলে যখন ক্ষতি হবে তখন তা ফিরিয়ে নেন। কুরতুবী সংক্ষেপে বলেন, এমন মাপ যাতে কল্যাণ হয়, কারণ বেশি হলে তা ধ্বংস করে দিত। শব্দটিকে তিনি মিলিয়ে দেন ১৫:২১ আয়াতের সঙ্গে, যেখানে বলা হয়েছে, প্রতিটি জিনিসের ভাণ্ডার আল্লাহর কাছে, আর তিনি তা নামান কেবল নির্দিষ্ট পরিমাণে। বাগাভীর কাছে বিকাদার মানে আল্লাহর জানা এক পরিমাণ। তিনি মুকাতিলের কথা আনেন: জীবন চালাতে তাদের যতটুকু যথেষ্ট। মুয়াসসার বলে: সৃষ্টিকুলের প্রয়োজন অনুযায়ী।"
          }
        ]
      },
      {
        "h": {
          "en": "Measure Across Distance and Season",
          "bn": "দূরত্ব আর ঋতু জুড়ে মাপ"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an draws from the word a lesson in human weakness: the very things without which no life can exist turn into causes of death once they pass a limit, and rain that becomes a flood is its example. It then imagines two other arrangements. If each day's water came by each day's rain, living and trading would become a hardship. If a year's supply, or even three months', fell in one downpour and people were told to store it, they would lack the room, and the water would go foul.",
            "bn": "মাআরিফুল কুরআন এই শব্দ থেকে মানুষের দুর্বলতার শিক্ষা টানে। যেসব জিনিস ছাড়া কোনো প্রাণ টেকে না, সীমা ছাড়ালে সেগুলোই মৃত্যুর কারণ হয়ে দাঁড়ায়। বন্যায় রূপ নেওয়া বৃষ্টি তার উদাহরণ। এরপর সে আরও দুটি ব্যবস্থার কথা কল্পনা করে। প্রতিদিনের পানি যদি প্রতিদিনের বৃষ্টিতে আসত, তবে বেঁচে থাকা আর কাজকারবার দুটোই কষ্টের হয়ে যেত। আর যদি গোটা বছরের, এমনকি তিনটি মাসের পানিও একটা পশলায় নেমে আসত আর মানুষকে বলা হতো জমিয়ে রাখতে, তবে রাখার জায়গা কুলাত না, আর পানিও পচে যেত।"
          },
          {
            "en": "Ibn Kathir gives an example of measure working across distance. Some lands need much water for their crops, yet their soil could not bear rain falling on it, so Allah drives water to them from other countries. He names Egypt, which, he says, is called al-ard al-juruz, the barren land. The Nile carries red silt from Abyssinia in its rainy season, waters Egypt and leaves the silt behind for sowing, because the land there is salty and mostly sand.",
            "bn": "দূর থেকে কীভাবে মাপমতো পানি পৌঁছায়, ইবন কাসীর তার একটি উদাহরণ দেন। কিছু জমির ফসলে অনেক পানি লাগে, অথচ সেই মাটি নিজের উপর বৃষ্টি সইতে পারে না। তাই আল্লাহ অন্য দেশ থেকে সেখানে পানি পাঠিয়ে দেন। তিনি মিসরের নাম নেন, যাকে তাঁর ভাষায় বলা হয় আল-আরদুল জুরুয, অর্থাৎ অনুর্বর ভূমি। বর্ষার মৌসুমে হাবশার দেশ থেকে নীলনদ লাল পলি বয়ে আনে, মিসরে সেচ দেয়, আর চাষের জন্য সেই পলি রেখে যায়। কারণ সেখানকার মাটি লোনা, বেশির ভাগই বালু।"
          }
        ]
      },
      {
        "h": {
          "en": "Given a Dwelling in the Ground",
          "bn": "মাটির ভেতরে পানির ঠিকানা"
        },
        "p": [
          {
            "en": "Fa-askannahu: We made it dwell. As-Sa'di explains it with the verb of the same root, sakana, together with istaqarra: the water fell, came to rest and settled. Ibn Kathir says: when water comes down from the clouds We make it stay in the earth, and We gave the earth a capacity to receive it, so that it drinks it in and the grains and kernels within are fed by it. As-Sa'di adds a second layer. Allah also lodged it, held ready, in the stores of the earth, so that it did not keep sinking until no one could reach it.",
            "bn": "ফা-আসকান্নাহু: আমি তাকে বসবাস করালাম। সা'দী এর ব্যাখ্যা দেন একই ধাতুর ক্রিয়া সাকানা দিয়ে, সঙ্গে ইসতাকাররা: পানি নামল, থামল, থিতু হলো। ইবন কাসীর বলেন, মেঘ থেকে পানি নামলে আমি তাকে মাটিতে থাকতে দিই। আর মাটিকে দিয়েছি তা গ্রহণ করার ক্ষমতা, ফলে মাটি তা শুষে নেয়, আর ভেতরের দানা ও বিচি তা থেকে খাবার পায়। সা'দী আরেকটি স্তর যোগ করেন। আল্লাহ পানিকে মাটির ভাণ্ডারে প্রস্তুত করে জমাও রেখেছেন, যাতে তা নামতে নামতে এমন গভীরে চলে না যায় যেখানে কেউ পৌঁছাতে পারে না।"
          },
          {
            "en": "Al-Baghawi, in his first reading, takes the clause to mean what stays behind in pools and marshes, which people use in summer once the rain has stopped. Al-Qurtubi widens it. Allah deposited this water in the earth and made it a store there for people's drinking and watering, so that they find it when they need it, and he names it: the water of rivers and springs, and what is drawn up from wells. The Muyassar is plainest: We made the earth a resting place for this water.",
            "bn": "বাগাভী তাঁর প্রথম ব্যাখ্যায় বলেন, এখানে উদ্দেশ্য সেই পানি, যা ডোবা আর জলাভূমিতে থেকে যায়, আর বৃষ্টি থেমে গেলে গরমের দিনে মানুষ তা ব্যবহার করে। কুরতুবী অর্থটা আরও ছড়িয়ে দেন। আল্লাহ এ পানি মাটিতে আমানত রেখেছেন, মানুষের পান আর সেচের জন্য সেখানে জমা করেছেন, যাতে দরকারের সময় তারা তা পায়। কোন পানি, সেটাও তিনি বলে দেন: নদী আর ঝরনার পানি, আর কুয়া থেকে যা তোলা হয়। মুয়াসসারের ভাষ্য সবচেয়ে সরল: আমি মাটিকে এই পানির থাকার জায়গা বানিয়েছি।"
          },
          {
            "en": "Ma'arif al-Qur'an traces a longer route for the same two words. Rain soaks the ground and the plants and gathers in lakes, ponds and hollows, but such stores last only a while. So, it says, Allah turns great quantities into ice and snow on the mountains, which melt slowly, seep into channels under the ground and come out as springs and streams, while another part sinks deep and is drawn from wells. Ma'arif presents all of this as what fa-askannahu fi-l-ard covers; it is that commentary's reading.",
            "bn": "মাআরিফুল কুরআন এই দুই শব্দের পেছনে আরও লম্বা এক পথ দেখায়। বৃষ্টি মাটি আর গাছপালা ভিজিয়ে হ্রদ, পুকুর আর নিচু জায়গায় জমে। কিন্তু এমন মজুত বেশিদিন টেকে না। তাই, তার ভাষায়, আল্লাহ বিপুল পানিকে পাহাড়ের চূড়ায় বরফ আর তুষার বানিয়ে রাখেন। তা ধীরে ধীরে গলে, মাটির নিচের নালায় চুইয়ে ঢোকে, তারপর ঝরনা আর স্রোত হয়ে বেরিয়ে আসে। আরেক অংশ আরও গভীরে নেমে যায়, যা কুয়া থেকে তোলা হয়। মাআরিফ বলে, ফা-আসকান্নাহু ফিল আরদ কথাটির ভেতরে এই পুরো ব্যবস্থা ধরা আছে। এটি ওই তাফসীরের নিজস্ব ব্যাখ্যা।"
          }
        ]
      },
      {
        "h": {
          "en": "Is Every Spring Fed From Above?",
          "bn": "সব ঝরনাই কি আকাশের পানি?"
        },
        "p": [
          {
            "en": "At-Tabari's paraphrase widens the claim: and We sent down from the sky whatever water is in the earth, and lodged it there. He supports it with Ibn Jurayj, who says of the verse only: water that is from the sky. Al-Baghawi reports a second reading, under 'it was said': Allah lodged it in the earth and then brought it out as springs, so all the water of the earth is from the sky. Al-Qurtubi quotes Mujahid to the same effect: there is no water in the earth but that it is from the sky.",
            "bn": "তাবারীর ভাষ্যে দাবিটা আরও বড় হয়ে যায়: মাটিতে যত পানি আছে, তা আমি আকাশ থেকে নামিয়েছি, তারপর সেখানে রেখে দিয়েছি। এর সমর্থনে তিনি আনেন ইবন জুরাইজকে, যিনি আয়াতটি সম্পর্কে শুধু বলেন: এ পানি আকাশ থেকেই আসা। বাগাভী 'বলা হয়েছে' দিয়ে দ্বিতীয় একটি ব্যাখ্যা আনেন। আল্লাহ পানিকে মাটিতে রেখেছেন, তারপর সেখান থেকে ঝরনা করে বের করেছেন, কাজেই পৃথিবীর সব পানিই আকাশের। কুরতুবী একই মর্মে মুজাহিদের কথা উদ্ধৃত করেন: পৃথিবীতে এমন কোনো পানি নেই, যা আকাশ থেকে আসেনি।"
          },
          {
            "en": "Al-Qurtubi does not let Mujahid's statement stand without limit. Salt water, he says, is fixed in the earth, so the statement may be restricted to fresh water; Allah has certainly placed water in the earth and also sent water down from the sky. He then records, again under 'it was said', that the water sent down is the fresh water, whose origin is the sea: Allah raised it from the sea to the sky until the rising made it good, then sent it down for use, since the sea's water would be of no use for its saltiness.",
            "bn": "মুজাহিদের কথাটিকে কুরতুবী শর্তহীন থাকতে দেন না। তাঁর মতে লোনা পানি তো মাটিতেই স্থির হয়ে আছে, তাই কথাটিকে মিঠা পানির মধ্যে সীমাবদ্ধ ধরা যায়। আল্লাহ নিশ্চয়ই মাটিতে পানি রেখেছেন, আবার আকাশ থেকেও পানি নামিয়েছেন। এরপর তিনি আবার 'বলা হয়েছে' দিয়ে আরেকটি মত আনেন। নামানো পানি হলো মিঠা পানি, আর তার উৎস সাগর। আল্লাহ তা সাগর থেকে আকাশে তুলেছেন, উপরে ওঠার ফলে তা ভালো হয়েছে। তারপর কাজে লাগার জন্য নামিয়েছেন, কারণ লবণের জন্য সাগরের পানি কোনো কাজে আসত না।"
          }
        ]
      },
      {
        "h": {
          "en": "Five Ways It Could Be Lost",
          "bn": "পানি হারানোর পাঁচ পথ"
        },
        "p": [
          {
            "en": "On the third clause at-Tabari says: We are able to take away the water We lodged in the earth, so that you would perish of thirst, people, your lands would be ruined and grow neither crop nor tree, and your livestock would die. Then he turns it round: so it is of My blessing upon you that I have left it in the earth for you, flowing. Al-Baghawi names the same three losses: thirst, the death of livestock and the ruin of the land.",
            "bn": "তৃতীয় বাক্যাংশ সম্পর্কে তাবারী বলেন, মাটিতে যে পানি আমি রেখেছি, তা সরিয়ে নিতে আমি সক্ষম। তখন হে মানুষ, তোমরা পিপাসায় মারা যেতে, তোমাদের জমি নষ্ট হয়ে যেত, তাতে না ফসল গজাত, না গাছ। তোমাদের গবাদি পশুও মরে যেত। তারপর তিনি কথাটা উল্টে বলেন: কাজেই মাটিতে তোমাদের জন্য পানি বইয়ে রাখা আমার এক নিয়ামত। বাগাভীও একই তিনটি ক্ষতির কথা বলেন: পিপাসা, পশুর মৃত্যু আর জমির বিনাশ।"
          },
          {
            "en": "Ibn Kathir opens the clause into five possibilities, each closing with 'We would have done so'. Had We willed, it would not rain. Had We willed, We would turn it away from you to salt flats, wildernesses, seas and empty wastes. Had We willed, We would make it bitter and salt, useless for drinking or watering. Had We willed, it would not go down into the ground but run off its face. And had We willed, once in the ground it would sink so far that you could neither reach it nor benefit from it.",
            "bn": "ইবন কাসীর এই বাক্যাংশকে খুলে পাঁচটি সম্ভাবনায় সাজান, আর প্রতিটির শেষে বলেন: আমি তা করতে পারতাম। চাইলে বৃষ্টিই হতো না। চাইলে পানিকে তোমাদের কাছ থেকে সরিয়ে লোনা জমি, বিরান প্রান্তর, সাগর আর ধু ধু মরুর দিকে পাঠিয়ে দিতাম। চাইলে পানিকে এমন তেতো আর লোনা বানাতাম যে তা পান বা সেচ কোনো কাজেই লাগত না। চাইলে পানি মাটিতে ঢুকত না, উপর দিয়ে গড়িয়ে চলে যেত। আর চাইলে মাটিতে ঢোকার পর তা এত গভীরে নেমে যেত যে তোমরা তার নাগাল পেতে না, কোনো উপকারও পেতে না।"
          },
          {
            "en": "Then what in fact happens: By His kindness and mercy He sends it down from the clouds sweet and fresh, lodges it in the earth and runs it out as springs and rivers. With it He waters crops and fruits, and you drink from it, you and your animals, and bathe, purify and clean yourselves with it: to Him belong the praise and the favour. As-Sa'di's list is shorter. Allah could withhold it, or send it and let it sink out of reach, or let it come without its purpose being met.",
            "bn": "তারপর তিনি বলেন বাস্তবে কী ঘটে। নিজের অনুগ্রহ আর রহমতে আল্লাহ মেঘ থেকে মিঠা, সুপেয় পানি নামান। তা মাটিতে রেখে দেন, তারপর ঝরনা আর নদী হিসেবে বইয়ে দেন। তা দিয়ে ফসল আর ফলের বাগানে সেচ দেন। তোমরা আর তোমাদের পশুরা তা পান করো, তা দিয়ে গোসল করো, পবিত্র হও, পরিষ্কার হও। কাজেই সব প্রশংসা আর অনুগ্রহ তাঁরই। সা'দীর তালিকা ছোট। আল্লাহ পানি না নামাতে পারেন, অথবা নামিয়ে এমন গভীরে নামিয়ে দিতে পারেন যেখানে নাগাল মেলে না, অথবা নামালেও যে উদ্দেশ্যে নামে তা পূরণ না-ও হতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Threat, or a Spur to Thanks",
          "bn": "হুমকি, নাকি শোকরের তাগিদ"
        },
        "p": [
          {
            "en": "The commentators weigh this clause differently. Al-Qurtubi says it refers to the stored water and calls it tahdid wa-wa'id, a threat and a warning: it is within Our power to take it away and sink it, so that people perish of thirst and their livestock perish. He sets it beside 67:30: say, have you considered, if your water were to sink away, who then would bring you flowing water? The Muyassar uses the same two words and names their target: in this is a threat and a warning for the wrongdoers.",
            "bn": "এই বাক্যাংশের ভার তাফসীরকারেরা ভিন্নভাবে মাপেন। কুরতুবী বলেন, এখানে কথা হচ্ছে জমা রাখা পানি নিয়ে, আর একে তিনি বলেন তাহদীদ ওয়া ওয়াঈদ, অর্থাৎ হুমকি ও সতর্কবাণী। পানি সরিয়ে নেওয়া আর মাটির গভীরে নামিয়ে দেওয়া আমার ক্ষমতার মধ্যে, তখন মানুষ পিপাসায় মরবে, তাদের পশুও মরবে। তিনি এর পাশে রাখেন ৬৭:৩০ আয়াত: বলো, ভেবে দেখেছ কি, তোমাদের পানি যদি মাটির নিচে হারিয়ে যায়, তবে কে তোমাদের এনে দেবে বহমান পানি? মুয়াসসারও একই দুই শব্দ ব্যবহার করে, আর বলে দেয় কাদের জন্য: এতে জালিমদের জন্য রয়েছে হুমকি ও সতর্কবাণী।"
          },
          {
            "en": "As-Sa'di cites the same verse, 67:30, but reads the clause in another key: Allah is alerting His servants to thank Him for His favour, and to picture its absence and the harm that absence would bring. At-Tabari's paraphrase, ending on My blessing upon you, leans the same way. Ma'arif al-Qur'an reads the clause against wells: water by its nature runs downward and could have gone to a depth from which it could never be drawn, and a merciful Allah has placed it where it can be reached.",
            "bn": "সা'দীও একই আয়াত ৬৭:৩০ উল্লেখ করেন, তবে বাক্যাংশটি পড়েন অন্য সুরে। এখানে আল্লাহ বান্দাদের সজাগ করছেন, যেন তারা তাঁর নিয়ামতের শোকর করে। আর যেন ভেবে দেখে, নিয়ামতটা না থাকলে কী ক্ষতি নেমে আসত। তাবারীর ভাষ্যও শেষ হয় 'তোমাদের উপর আমার নিয়ামত' কথায়, ঝোঁকটা সেদিকেই। মাআরিফুল কুরআন বাক্যাংশটি পড়ে কুয়ার পানির প্রসঙ্গে। পানির স্বভাবই নিচের দিকে নামা, তা এমন গভীরে চলে যেতে পারত যেখান থেকে কখনো তোলা যেত না। দয়াময় আল্লাহ তা রেখেছেন নাগালের মধ্যে।"
          }
        ]
      },
      {
        "h": {
          "en": "Rivers Said to Flow From Paradise",
          "bn": "জান্নাত থেকে নামা নদীর বর্ণনা"
        },
        "p": [
          {
            "en": "Al-Qurtubi records that Ibn 'Abbas and others held the verse to mean four rivers in particular: Sayhan, Jayhan, the Nile of Egypt and the Euphrates. In his third question he quotes, from an-Nahhas, a report whose chain runs through Muqatil ibn Hayyan, from 'Ikrima, from Ibn 'Abbas, from the Prophet ﷺ. In it Allah sent down from Paradise five rivers, Sayhun, Jayhun, the Tigris, the Euphrates and the Nile, from one of its springs, on the two wings of Jibril (AS), lodged them in the mountains and set them running in the earth.",
            "bn": "কুরতুবী জানান, ইবন আব্বাস (রাঃ) ও অন্যরা মনে করতেন আয়াতে বিশেষভাবে চারটি নদীর কথা বলা হয়েছে: সাইহান, জাইহান, মিসরের নীল আর ফোরাত। তৃতীয় মাসআলায় তিনি নাহহাসের সূত্রে একটি বর্ণনা আনেন। তার সনদ মুকাতিল ইবন হাইয়ান থেকে ইকরিমা হয়ে ইবন আব্বাস (রাঃ) পর্যন্ত, তিনি নবী ﷺ থেকে। বর্ণনাটি বলে, আল্লাহ জান্নাত থেকে পাঁচটি নদী নামিয়েছেন: সাইহুন, জাইহুন, দজলা, ফোরাত আর নীল। সবগুলো এসেছে জান্নাতের একটি ঝরনা থেকে, জিবরীল (আঃ)-এর দুই ডানায় ভর করে। আল্লাহ সেগুলো পাহাড়ে আমানত রেখেছেন, তারপর মাটির উপর দিয়ে বইয়ে দিয়েছেন।"
          },
          {
            "en": "The same report reads the verse's last clause as a prophecy: when Gog and Magog come out, Jibril (AS) is sent to lift the Qur'an, knowledge and the five rivers from the earth, and that is 'We are able to take it away'. Al-Baghawi relays it through Muqatil ibn Hayyan too, with more lifted, among them the Black Stone and the Station of Ibrahim, and separately cites a khabar naming four rivers. Neither gives the report a grading, the river lists differ, and at-Tabari, Ibn Kathir and as-Sa'di do not mention it, so this article rests nothing on it.",
            "bn": "একই বর্ণনা আয়াতের শেষ বাক্যাংশকে ভবিষ্যদ্বাণী হিসেবে পড়ে। ইয়াজুজ-মাজুজ যখন বের হবে, তখন জিবরীল (আঃ)-কে পাঠানো হবে পৃথিবী থেকে কুরআন, ইলম আর ওই পাঁচ নদী তুলে নিতে, আর সেটাই 'তা সরিয়ে নিতে আমি সক্ষম'। বাগাভীও মুকাতিল ইবন হাইয়ানের সূত্রে বর্ণনাটি আনেন, তাতে তুলে নেওয়া জিনিসের তালিকা আরও লম্বা, যেমন হাজরে আসওয়াদ আর মাকামে ইবরাহীম। আলাদাভাবে তিনি চারটি নদীর কথা বলা একটি খবরও উল্লেখ করেন। দুজনের কেউই বর্ণনাটির মান জানাননি, নদীর তালিকাও এক নয়। তাবারী, ইবন কাসীর আর সা'দী এর উল্লেখই করেননি। তাই এই লেখা এর উপর কিছু দাঁড় করাচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Pure Water, Praise Owed",
          "bn": "পবিত্র পানি, প্রাপ্য প্রশংসা"
        },
        "p": [
          {
            "en": "Al-Qurtubi's fourth question is a ruling. Everything that comes down from the sky, whether stored in the earth or not, is pure and purifying: one may bathe with it and make wudu from it, and he defers the detail to his commentary on Surat al-Furqan. So this rain is also the water a worshipper uses to make ready for prayer. None of the tafsirs fetched for this verse attaches a sound hadith to it.",
            "bn": "কুরতুবীর চতুর্থ মাসআলা একটি বিধান। আকাশ থেকে যা কিছু নামে, মাটিতে জমা থাকুক বা না থাকুক, তা নিজে পবিত্র এবং অন্যকে পবিত্র করে। তা দিয়ে গোসল করা যায়, অজু করা যায়। বিস্তারিত আলোচনা তিনি রেখে দেন সূরা ফুরকানের তাফসীরের জন্য। তাই এই বৃষ্টি সেই পানিও, যা হাতে নিয়ে ইবাদতকারী নামাযের জন্য তৈরি হন। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি।"
          },
          {
            "en": "The verse can be carried through an ordinary day. Water arrives in a measure no one asked for, rests in ground no one prepared, and stays within reach by the will of the One who could take it away. At-Tabari places the favour in His leaving it flowing, and Ibn Kathir ends his account of the verse with praise: to Him belong the praise and the favour. On their reading, a glass of water is owed the same response.",
            "bn": "আয়াতটি রোজকার দিনেও সঙ্গে রাখা যায়। পানি আসে এমন মাপে, যা কেউ চেয়ে নেয়নি। থিতু হয় এমন মাটিতে, যা কেউ তৈরি করেনি। আর নাগালের মধ্যে থাকে তাঁরই ইচ্ছায়, যিনি চাইলে তা তুলে নিতে পারেন। তাবারী নিয়ামতটা খুঁজে পান পানিকে বইয়ে রাখার মধ্যে। আর ইবন কাসীর আয়াতের আলোচনা শেষ করেন প্রশংসা দিয়ে: সব প্রশংসা আর অনুগ্রহ তাঁরই। তাঁদের পাঠে এক গ্লাস পানিরও প্রাপ্য সেই একই জবাব।"
          }
        ]
      }
    ]
  },
  "23:20": {
    "sections": [
      {
        "h": {
          "en": "One Item on the List",
          "bn": "তালিকার একটি নাম"
        },
        "p": [
          {
            "en": "This verse does not stand alone. It falls in a run of signs that begins a few lines earlier: above you the layered heavens (23:17), then rain sent down from the sky in a measured amount and settled in the earth (23:18), then gardens of date-palm and vine heavy with fruit (23:19). Only after all of that does the Qur'an say wa-shajaratan, and a tree, adding one more item to a list of provisions already long. Ibn Kathir reads the whole passage as a recital of God's countless blessings to His servants.",
            "bn": "এ আয়াত একা দাঁড়িয়ে নেই। কয়েক লাইন আগে থেকে শুরু হওয়া নিদর্শনের এক ধারায় এর অবস্থান। প্রথমে মাথার উপরে স্তরে সাজানো আকাশ (২৩:১৭), তারপর আকাশ থেকে মেপে নামিয়ে যমীনে থিতিয়ে দেওয়া বৃষ্টি (২৩:১৮), তারপর খেজুর আর আঙুরের ফলে ভরা বাগান (২৩:১৯)। এত কিছুর পরেই কুরআন বলে ওয়া শাজারাতান, আর একটি গাছ, আগে থেকেই লম্বা নিয়ামতের তালিকায় জুড়ে দেয় আরও একটি নাম। ইবন কাসীর গোটা অংশটিকে পড়েন বান্দার প্রতি আল্লাহর অগণিত নিয়ামতের বিবরণ হিসেবে।"
          },
          {
            "en": "Earlier the same sūrah turned the reader inward, to the making of the human body as its own sign (23:14). Here the signs turn outward, to the world that keeps a person alive: water, orchards, this tree, the cattle that follow in 23:21. Ibn Kathir, reading 23:18 through 23:22 together, lists them as one unbroken chain of favours — rain in due measure, gardens brought forth, oil and relish, milk and meat and carriage. The verse about the olive is one link in that chain, not a stray remark.",
            "bn": "এই সূরার আগের অংশ পাঠকের চোখ ফিরিয়েছিল ভেতরের দিকে: মানুষের দেহ গড়াটাই ছিল এক নিদর্শন (২৩:১৪)। এখানে নিদর্শনগুলো মুখ ফেরায় বাইরের দিকে, যে জগৎ মানুষকে বাঁচিয়ে রাখে তার দিকে: পানি, বাগান, এই গাছ, আর পরে ২৩:২১ আয়াতের গবাদি পশু। ইবন কাসীর ২৩:১৮ থেকে ২৩:২২ একসাথে পড়ে এগুলোকে সাজান নিয়ামতের এক অবিচ্ছিন্ন শৃঙ্খল হিসেবে: মেপে নামানো বৃষ্টি, গজিয়ে তোলা বাগান, তেল আর ব্যঞ্জন, দুধ, গোশত ও বাহন। যায়তুনের আয়াতটি সেই শৃঙ্খলের একটি কড়া, বিচ্ছিন্ন কোনো মন্তব্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why This Tree Alone",
          "bn": "কেন শুধু এই গাছ"
        },
        "p": [
          {
            "en": "as-Sa'di notes that the olive tree — its whole genus — was singled out for mention here because its ground is special, the land of Shām, and because of the many benefits packed into it. al-Qurtubi adds a further reason: the olive is set apart for its great usefulness across Shām, the Hijaz and other lands, and because it needs so little of the watering, digging and tending that other trees demand. Much is given, and little is asked in return.",
            "bn": "সাদী বলেন, এখানে যায়তুন গাছকে, অর্থাৎ তার গোটা জাতটাকে, আলাদা করে নাম ধরে বলা হয়েছে দুটি কারণে। এর জায়গাটা বিশেষ, শামের ভূমি, আর এর ভেতরে ঠাসা অসংখ্য উপকার। কুরতুবী আরেকটি কারণ যোগ করেন। শাম, হিজায ও অন্যান্য দেশজুড়ে যায়তুনের বিরাট উপকারিতা, আর অন্য গাছের মতো পানি দেওয়া, মাটি খোঁড়া কিংবা যত্নআত্তির খুব একটা দরকার হয় না বলেই একে আলাদা করা হয়েছে। দেওয়া হয় অনেক, বিনিময়ে চাওয়া হয় সামান্য।"
          },
          {
            "en": "al-Qurtubi and al-Baghawi both pass on a saying of Muqatil: the mountain was singled out for the olive because the first olive grew from it. Both add a further report that the olive was the first tree to grow on earth after the Flood. Neither commentator builds a ruling on this; each sets it down only as something said. What is firm is the point these reports circle around: to the eye of the tradition this is no ordinary crop, but a tree old enough to feel like a beginning.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই মুকাতিলের একটি কথা বর্ণনা করেন: তূরকে যায়তুনের জন্য আলাদা করে বলা হয়েছে, কারণ প্রথম যায়তুন গাছ এখানেই গজিয়েছিল। দুজনেই আরেকটি বর্ণনাও যোগ করেন: মহাপ্লাবনের পর দুনিয়ায় সবার আগে যে গাছ গজায়, তা এই যায়তুন। দুজনের কেউই এর উপর কোনো বিধান দাঁড় করান না; কেবল 'এমন বলা হয়' বলে উল্লেখ করেন। তবে এই বর্ণনাগুলো যে কথাকে ঘিরে ঘোরে, সেটা নিশ্চিত: ঐতিহ্যের চোখে এ সাধারণ কোনো ফসল নয়, বরং এত পুরনো এক গাছ যে তাকে দেখলে যেন শুরুর কথা মনে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Rooted in a Blessed Place",
          "bn": "বরকতময় পাহাড়ে গজানো"
        },
        "p": [
          {
            "en": "Ṭūr, the commentators agree, simply means a mountain. Ibn Kathir passes on a finer distinction some scholars drew: a height is called a Ṭūr when trees grow on it, and if it stands bare it is called a jabal, a plain mountain, not a Ṭūr — though he closes with wa-Allāhu aʿlam, and God knows best. On this reading the name itself already hints at green, at slopes that carry the very olives the verse is describing.",
            "bn": "তূর মানে সোজা কথায় পাহাড়, তাফসীরকারেরা এ নিয়ে একমত। ইবন কাসীর কিছু আলিমের টানা একটি সূক্ষ্ম পার্থক্য বর্ণনা করেন, যে উঁচু ভূমিতে গাছ জন্মায় তাকে বলা হয় তূর, আর তা যদি ন্যাড়া দাঁড়িয়ে থাকে তবে তাকে বলা হয় জাবাল, নিছক পাহাড়, তূর নয়। তবে তিনি শেষ করেন 'ওয়াল্লাহু আ'লাম', আল্লাহই ভালো জানেন, বলে। এ পাঠ ধরলে নামটাই আগেভাগে সবুজের ইশারা দেয়, সেই ঢালের কথা বলে যেখানে আয়াতের বর্ণিত যায়তুনই ফলে।"
          },
          {
            "en": "Where is this mountain? Ibn Kathir, and Ibn Abbas before him as at-Tabari and al-Qurtubi record, place it in the land of Shām: it is the mountain on which God spoke to Mūsā ibn ʿImrān (AS), and in the ranges around it the olive trees grow. Ibn Zayd, cited by both at-Tabari and al-Qurtubi, describes it as a long ridge running from Egypt toward Ayla. The tree of provision, then, is rooted in ground already marked by revelation.",
            "bn": "এই পাহাড় কোথায়? ইবন কাসীর, আর তাঁর আগে ইবন আব্বাস, যেমন তাবারী ও কুরতুবী উদ্ধৃত করেন, একে রাখেন শামের ভূমিতে। এই সেই পাহাড় যার উপরে আল্লাহ কথা বলেছিলেন মূসা ইবন ইমরান (আঃ)-এর সঙ্গে, আর তার চারপাশের পাহাড়শ্রেণিতেই ফলে যায়তুন। তাবারী ও কুরতুবী দুজনের উদ্ধৃত ইবন যায়দের বর্ণনায় এ এক লম্বা শৈলশিরা, মিসর থেকে আইলার দিকে বিস্তৃত। তাহলে নিয়ামতের এই গাছটির শিকড় গাঁথা এমন মাটিতে যা আগে থেকেই ওহির চিহ্ন বহন করে।"
          },
          {
            "en": "Ibn Kathir makes one more identification: Ṭūr Sīnāʾ is the same as Ṭūr Sīnīn. al-Baghawi, discussing the word, ties it directly to God's oath by Ṭūri sīnīn in 95:2 — the sūrah that opens by swearing on the fig and the olive (95:1). Both commentators treat the two names as one blessed place. The olive of this verse and the olive sworn by in that sūrah are gathered around the same mountain, which is perhaps why this single tree could stand in for a whole catalogue of gifts.",
            "bn": "ইবন কাসীর আরেকটি পরিচয় দেন, তূর সীনা আর তূর সীনীন একই পাহাড়। বাগাভী শব্দটি আলোচনা করতে গিয়ে একে সরাসরি জুড়ে দেন ৯৫:২ আয়াতে 'তূরি সীনীন'-এর কসমের সঙ্গে, যে সূরার শুরুই হয় ডুমুর আর যায়তুনের কসম দিয়ে (৯৫:১)। দুই তাফসীরকারই এই দুটি নামকে একই বরকতময় জায়গা হিসেবে ধরেন। এই আয়াতের যায়তুন আর ওই সূরায় যে যায়তুনের কসম, দুই-ই ঘিরে আছে একই পাহাড়কে, আর হয়তো সেজন্যই একটিমাত্র গাছ গোটা এক নিয়ামতের ফিরিস্তির প্রতিনিধি হতে পেরেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Name Might Mean",
          "bn": "নামটির অর্থ নিয়ে মতভেদ"
        },
        "p": [
          {
            "en": "What does Sīnāʾ itself mean? Here the commentators genuinely differ, and at-Tabari and al-Qurtubi lay the views side by side. Mujahid reads it as blessed, so the phrase would mean a tree from a blessed mountain. Qatadah reads it as beautiful, a good mountain; ad-Dahhak says the word is beautiful in the Nabataean tongue. Muqatil widens it further: any mountain that bears fruit is a Sīnāʾ. Against these, the majority, al-Qurtubi reports, take it as simply the proper name of the mountain, the way people say the mountain of Uhud.",
            "bn": "সীনা শব্দটার নিজের অর্থ কী? এখানে তাফসীরকারদের মধ্যে সত্যিকারের মতভেদ, আর তাবারী ও কুরতুবী মতগুলো পাশাপাশি সাজিয়ে দেন। মুজাহিদ পড়েন 'বরকতময়', তাহলে কথাটার মানে দাঁড়ায় বরকতময় পাহাড় থেকে জন্মানো গাছ। কাতাদা পড়েন 'সুন্দর', সুন্দর পাহাড়, আর দাহহাক বলেন শব্দটি নাবাতী ভাষায় 'সুন্দর'। মুকাতিল অর্থটা আরও চওড়া করেন, ফলদায়ী যেকোনো পাহাড়ই সীনা। এদের বিপরীতে অধিকাংশ আলিম, কুরতুবী জানান, একে ধরেন নিছক পাহাড়টির নাম হিসেবে, যেমন বলা হয় উহুদ পাহাড়।"
          },
          {
            "en": "at-Tabari weighs the choices and settles on the last: Sīnāʾ is a proper name annexed to Ṭūr to identify it, much as the Arabs speak of the two mountains of Ṭayyi'. Were it truly an adjective meaning blessed or beautiful, he argues, the grammar of the phrase would run differently. Yet he keeps what Ibn Abbas held: this is the mountain from which Mūsā (AS) was called, and it is blessed — blessed as a place, even if the word Sīnāʾ does not itself mean blessed. The disagreement is left standing, and it costs the verse nothing.",
            "bn": "তাবারী মতগুলো ওজন করে শেষটির দিকে ঝোঁকেন, সীনা হলো তূরের সঙ্গে জুড়ে দেওয়া একটি নাম, যা দিয়ে পাহাড়টিকে চেনা যায়, যেমন আরবরা বলে তায়ির দুই পাহাড়। এটি যদি সত্যিই 'বরকতময়' বা 'সুন্দর' অর্থের বিশেষণ হতো, তিনি যুক্তি দেন, তবে বাক্যের গঠন অন্যরকম হতো। তবু তিনি ইবন আব্বাসের কথাটা ধরে রাখেন, এই সেই পাহাড় যেখান থেকে মূসা (আঃ)-কে ডাকা হয়েছিল, আর তা বরকতময়, জায়গা হিসেবে বরকতময়, যদিও সীনা শব্দটার অর্থ নিজে 'বরকতময়' নয়। মতভেদটা রয়ে যায়, তাতে আয়াতের কিছুই খোয়া যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Tree That Yields Oil",
          "bn": "যে গাছ তেল দেয়"
        },
        "p": [
          {
            "en": "The verse says tanbutu bi'l-duhn, which grows with oil. The reciters read the opening verb two ways — tanbutu and tunbitu — and at-Tabari, al-Qurtubi and al-Baghawi all record the split, along with a grammarians' debate over whether the bāʾ in bi'l-duhn is an added particle or carries its own weight. at-Tabari prefers tanbutu, the reading the body of reciters agree on, and the meanings converge either way: the tree brings forth its fruit, and in that fruit is oil.",
            "bn": "আয়াত বলে 'তানবুতু বিদ্দুহন', যা তেলসহ জন্মায়। শুরুর ক্রিয়াটি কারীরা দুইভাবে পড়েন, 'তানবুতু' আর 'তুনবিতু', আর তাবারী, কুরতুবী ও বাগাভী সবাই এই ভিন্নতা লিপিবদ্ধ করেন, সঙ্গে ব্যাকরণবিদদের এই তর্কও যে 'বিদ্দুহন'-এর 'বা' অক্ষরটি বাড়তি নাকি নিজের ওজন বহন করে। তাবারী 'তানবুতু'-কেই অগ্রাধিকার দেন, যে পাঠে কারীদের বড় অংশ একমত, আর যেভাবেই পড়া হোক অর্থ মিলে যায় এক জায়গায়, গাছ তার ফল ফলায়, আর সেই ফলেই থাকে তেল।"
          },
          {
            "en": "Mujahid glosses bi'l-duhn as with its fruit, and Ibn Abbas is plainer still: the oil meant is olive oil, which is eaten and rubbed on the body. Ma'arif al-Qur'an gathers the uses the fruit was known for — the oil massaged into the skin, burned in lamps to give light, and poured over food as a dressing. One pressing of one fruit yields a balm, a lamp and a meal. The Muyassar keeps to the plain sense: from it oil is pressed, to anoint with and to eat.",
            "bn": "মুজাহিদ 'বিদ্দুহন'-এর ব্যাখ্যা দেন 'তার ফলসহ', আর ইবন আব্বাস আরও সোজা করে বলেন: এখানে তেল মানে যায়তুনের তেল, যা খাওয়া হয় আর গায়ে মাখা হয়। মাআরিফুল কুরআন এই ফলের পরিচিত ব্যবহারগুলো একসাথে তুলে ধরে: গায়ে মালিশ করার তেল, বাতিতে জ্বেলে আলো পাওয়া, আর খাবারের উপর ঢেলে ব্যঞ্জন হিসেবে খাওয়া। একই ফলের একবার নিংড়ানোতেই মেলে মলম, বাতি আর খাবার। মুয়াসসার সাদামাটা অর্থেই থাকে: এ থেকে তেল নিংড়ানো হয়, মাখার জন্য আর খাওয়ার জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Dye or Something to Dip",
          "bn": "রং, নাকি ডুবিয়ে খাওয়ার ব্যঞ্জন"
        },
        "p": [
          {
            "en": "Then comes wa-ṣibghin li'l-ākilīn, and a ṣibgh for those who eat, and here the word opens two ways at once. Its root sense, al-Qurtubi explains, is a dye — what a garment is coloured with. But the same word names a relish, a thing bread is dipped into, and al-Qurtubi draws the bridge between the two: bread dipped in the oil is, as it were, coloured by it, so the condiment borrows the name of the dye. The verse holds both pictures without forcing a choice between them.",
            "bn": "তারপর আসে 'ওয়া সিবগিন লিল-আকিলীন', আর আহারকারীদের জন্য 'সিবগ'। এখানে শব্দটি একসাথে দুই দিকে খোলে। কুরতুবী বলেন, এর মূল অর্থ রং, যা দিয়ে কাপড় রাঙানো হয়। কিন্তু একই শব্দে বোঝায় ব্যঞ্জনও, যাতে রুটি ডুবিয়ে খাওয়া হয়। কুরতুবী দুইয়ের মাঝে সেতুও বেঁধে দেন: তেলে ডোবানো রুটি যেন সেই তেলে রেঙে ওঠে, তাই ব্যঞ্জনটি রঙের নামটাই ধার করে নেয়। আয়াত জোর করে কোনো একটি বেছে নেয় না, দুটি ছবিই ধরে রাখে।"
          },
          {
            "en": "Read as a relish, the word is glossed idām, a condiment. Ibn Kathir, following Qatadah, reads ṣibgh as exactly that. at-Tabari pictures the eaters dipping their bread in the oil — yaṣṭabighūna bihi — and Ibn Zayd, whom he cites, says this olive is a ṣibgh for those who eat, a thing they take as idām and dip into. as-Sa'di sums it up: in the fruit is oil, used to light a lamp and taken as a relish by those who eat. The plain, daily act of dipping bread is where the word finally lands.",
            "bn": "ব্যঞ্জন অর্থে পড়লে শব্দটির ব্যাখ্যা 'ইদাম', অর্থাৎ রুটির সঙ্গে খাওয়ার জিনিস। ইবন কাসীর কাতাদার অনুসরণে 'সিবগ'-কে ঠিক এ অর্থেই নেন। তাবারী ছবিটা আঁকেন এভাবে: যারা খায়, তারা রুটি তেলে ডুবিয়ে নিচ্ছে, 'ইয়াসতাবিগূনা বিহি'। তাঁর উদ্ধৃত ইবন যায়দ বলেন, এই যায়তুন আহারকারীদের জন্য 'সিবগ', যা তারা ইদাম হিসেবে নেয় আর তাতে ডুবিয়ে খায়। সাদী এক কথায় গুটিয়ে আনেন: ফলের ভেতরে আছে তেল, যা দিয়ে বাতি জ্বলে আর আহারকারীরা ব্যঞ্জন হিসেবে খায়। রুটি ডুবিয়ে খাওয়ার সাদামাটা রোজকার কাজেই শব্দটি শেষমেশ এসে থামে।"
          },
          {
            "en": "Muqatil, cited by al-Qurtubi and al-Baghawi, divides the two gifts cleanly: the adm, the thing eaten with bread, is the olive itself, and the duhn is its oil. On his reading God has placed in this one tree both a food and a fuel — the fruit to eat and the oil to press. Whether ṣibgh is heard as dye or as relish, the drift is the same: the verse is counting a mercy that reaches the table, the lamp and the body from a single root.",
            "bn": "কুরতুবী ও বাগাভীর উদ্ধৃত মুকাতিল দুটি দানকে পরিষ্কার আলাদা করেন: 'আদম', অর্থাৎ রুটির সঙ্গে খাওয়ার জিনিস, হলো যায়তুন ফল নিজেই, আর 'দুহন' হলো তার তেল। তাঁর ব্যাখ্যা ধরলে আল্লাহ এই একটি গাছেই রেখেছেন খাবার আর জ্বালানি দুটোই: খাওয়ার ফল আর নিংড়ানোর তেল। 'সিবগ'-কে রং অর্থে বুঝুন বা ব্যঞ্জন অর্থে, মূল কথা একই: আয়াত এমন এক রহমতের হিসাব দিচ্ছে, যা একটিমাত্র শিকড় থেকে পৌঁছে যায় খাবারের পাতে, বাতিতে আর শরীরে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Condiment on the Bread",
          "bn": "রুটির সঙ্গে ইদাম"
        },
        "p": [
          {
            "en": "Because ṣibgh was heard as idām, the commentators reach for what the Prophet ﷺ said about condiments. al-Qurtubi records a sound report, in Ṣaḥīḥ Muslim from Jābir ibn ʿAbdillāh (RA): the Prophet ﷺ asked his household for a condiment, was told there was only vinegar, called for it and ate, saying, 'What a good condiment is vinegar, what a good condiment is vinegar.' It is a word about idām in general, not revealed about this verse, but it lights up the same humble table the olive is set on.",
            "bn": "'সিবগ' যেহেতু 'ইদাম' অর্থে বোঝা হয়েছে, তাফসীরকারেরা খাবারের সঙ্গী নিয়ে নবী ﷺ-এর কথাও টেনে আনেন। কুরতুবী সহীহ মুসলিম থেকে জাবির ইবন আবদিল্লাহ (রাঃ)-এর একটি সহীহ বর্ণনা উল্লেখ করেন: নবী ﷺ ঘরের লোকদের কাছে রুটির সঙ্গে খাওয়ার মতো কিছু চাইলেন। জানানো হলো, সিরকা ছাড়া কিছু নেই। তিনি সেটাই আনালেন, খেলেন আর বললেন, 'সিরকা কত উত্তম ইদাম, সিরকা কত উত্তম ইদাম।' কথাটি সাধারণভাবে ইদাম নিয়ে, এই আয়াত উপলক্ষে নাজিল হয়নি। তবু যায়তুন যে সাদামাটা দস্তরখানে রাখা, এ কথা সেটিকেই আলোকিত করে।"
          },
          {
            "en": "There is a narration closer to the olive itself, and honesty requires care with it. Ibn Kathir and al-Qurtubi both cite a report from ʿUmar (RA) that the Prophet ﷺ said, 'Eat olive oil and anoint with it, for it is from a blessed tree,' carried by at-Tirmidhi and Ibn Mājah. But at-Tirmidhi grades it himself: it is known only through ʿAbd ar-Razzāq, who was inconsistent — muḍṭarib — in narrating it, sometimes tracing it to ʿUmar and sometimes not. So the fitting olive-hadith carries a known weakness, and it is not leaned on here as sound.",
            "bn": "যায়তুনের আরও কাছাকাছি একটি বর্ণনা আছে, তবে সততার খাতিরে সেটা সাবধানে বলতে হবে। ইবন কাসীর ও কুরতুবী দুজনেই উমর (রাঃ) থেকে একটি বর্ণনা উদ্ধৃত করেন যে নবী ﷺ বলেছেন, 'তোমরা যায়তুনের তেল খাও আর তা গায়ে মাখো, কেননা তা এক বরকতময় গাছ থেকে আসে।' এটি এনেছেন তিরমিযী ও ইবন মাজাহ। কিন্তু তিরমিযী নিজেই এর মান জানিয়ে দেন: এটি কেবল আবদুর রাযযাকের সূত্রে জানা যায়, আর তিনি এ বর্ণনায় স্থির ছিলেন না ('মুদতারিব'); কখনো একে উমর পর্যন্ত পৌঁছিয়েছেন, কখনো পৌঁছাননি। তাই যায়তুন প্রসঙ্গে সবচেয়ে মানানসই হাদিসটিরই জানা দুর্বলতা আছে, আর এখানে একে সহীহ ধরে এর উপর ভর দেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading the Whole List",
          "bn": "পুরো তালিকাটি একসাথে"
        },
        "p": [
          {
            "en": "Step back and the verse's work is clear. It is one entry in a ledger of provision — heaven, measured rain, orchard, olive, cattle — and its job is to make an ordinary thing visible again. Oil for the lamp, a fruit for the plate, a relish for the bread: gifts so constant that a person stops seeing them. The passage names them one by one precisely because familiarity has worn them smooth. To read the verse well is to look at the oil in the kitchen and remember that it was grown.",
            "bn": "একটু দূরে দাঁড়িয়ে দেখলে আয়াতের কাজটা পরিষ্কার হয়। নিয়ামতের খতিয়ানে এ একটি লাইন: আকাশ, মেপে নামানো বৃষ্টি, বাগান, যায়তুন, গবাদি পশু। আর এর কাজ হলো একটা সাদামাটা জিনিসকে আবার চোখের সামনে আনা। বাতির তেল, পাতের ফল, রুটির ব্যঞ্জন: এসব নিয়ামত এত নিয়মিত যে মানুষ আর এগুলো খেয়ালই করে না। চেনা হতে হতে এগুলো চোখে ফিকে হয়ে গেছে, ঠিক এ কারণেই আয়াত এগুলোকে একে একে নাম ধরে বলে। আয়াতটা ঠিকভাবে পড়া মানে রান্নাঘরের তেলের দিকে তাকিয়ে মনে করা যে এই তেলও একদিন গাছে ফলেছিল।"
          },
          {
            "en": "What response does the passage ask? Right after the olive, 23:21 turns to the cattle and calls them a lesson, ʿibrah, something to be read and learned from. The whole run of signs is bending the reader toward gratitude — not a feeling summoned on command, but the simple recognition that what sustains you was made and given. The olive asks little and gives light, food and relish together. The least a person can offer back is to notice, and to thank the One who set such a tree growing on a blessed hill.",
            "bn": "আয়াতগুলো আমাদের কাছে কী সাড়া চায়? যায়তুনের ঠিক পরেই ২৩:২১ আয়াত গবাদি পশুর কথা বলে, আর তাদের বলে 'ইবরাত', অর্থাৎ শিক্ষা, যা দেখে পড়ে শিখতে হয়। নিদর্শনের গোটা সারিটাই পাঠককে শুকরিয়ার দিকে নিয়ে যাচ্ছে। এ শুকরিয়া হুকুম করে জাগানো কোনো অনুভূতি নয়, বরং সোজা এই স্বীকৃতি যে যা আপনাকে বাঁচিয়ে রাখে, তা কেউ বানিয়েছেন আর আপনাকে দিয়েছেন। যায়তুন চায় সামান্য, আর একসাথে দেয় আলো, খাবার আর ব্যঞ্জন। বিনিময়ে মানুষ অন্তত এটুকু করতে পারে: খেয়াল করা, আর সেই সত্তার শুকরিয়া আদায় করা, যিনি এক বরকতময় টিলায় এমন একটি গাছ গজিয়ে দিয়েছেন।"
          }
        ]
      }
    ]
  },
  "23:21": {
    "sections": [
      {
        "h": {
          "en": "From the Orchard to the Herd",
          "bn": "বাগান থেকে পশুর পালে"
        },
        "p": [
          {
            "en": "Surat al-Mu'minun turns, after its portrait of the believers and its account of how a human being is formed, to the provisions spread around that human being. Rain is sent down in measure in 23:18; gardens of palm and vine follow in 23:19; a single tree from Mount Sinai in 23:20. Then the list moves from what grows to what walks: wa-inna lakum fi l-an'ami la-'ibra, and indeed for you in livestock is a lesson. The next verse adds the ships, and then the sura opens the story of Nuh (AS).",
            "bn": "সূরা আল-মুমিনূন প্রথমে মুমিনদের ছবি আঁকে, তারপর জানায় মানুষ কীভাবে গড়ে ওঠে। এরপর দৃষ্টি ফেরে সেই মানুষের চারপাশে ছড়িয়ে রাখা রিজিকের দিকে। ২৩:১৮ আয়াতে পরিমিত বৃষ্টি নামে, ২৩:১৯ আয়াতে আসে খেজুর আর আঙুরের বাগান, ২৩:২০ আয়াতে সিনাই পাহাড়ের একটি গাছ। তারপর তালিকা মাটিতে যা গজায় তা ছেড়ে আসে মাটির উপর যা হাঁটে তার কাছে: ওয়া ইন্না লাকুম ফিল আনআমি লাইবরা, আর গবাদি পশুর মধ্যে তোমাদের জন্য অবশ্যই শিক্ষা আছে। পরের আয়াতে যোগ হয় নৌযান, আর তার পরেই শুরু হয় নূহ (আঃ)-এর কাহিনি।"
          },
          {
            "en": "Ibn Kathir reads 23:18 to 23:22 together, and the abridged English edition heads it with Allah's signs and blessings in the rain, vegetation, trees and cattle. Ma'arif al-Qur'an, whose comment on this verse opens with the olive tree of the previous verse, describes the move to livestock as a mention of the blessings and numerous gifts Allah has provided for mankind, so that they may ponder and worship Him. The pairing matters. The gifts are listed in order to be thought about, and the thinking is meant to end in worship.",
            "bn": "ইবন কাসীর ২৩:১৮ থেকে ২৩:২২ পর্যন্ত আয়াতগুলোকে এক টানা আলোচনা হিসেবে পড়েন। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এই অংশের শিরোনাম দিয়েছে বৃষ্টি, উদ্ভিদ, গাছ আর গবাদি পশুতে আল্লাহর নিদর্শন ও নিয়ামত। মাআরিফুল কুরআন এ আয়াতের আলোচনা শুরু করে আগের আয়াতের জলপাই গাছ দিয়ে। তারপর গবাদি পশুর প্রসঙ্গে এসে বলে, এখানে সেই নিয়ামত আর অসংখ্য দানের কথা, যা আল্লাহ মানুষের জন্য রেখেছেন, যাতে তারা ভাবে আর তাঁর ইবাদত করে। এই জোড়াটা গুরুত্বপূর্ণ। দানগুলোর তালিকা দেওয়া হয়েছে ভেবে দেখার জন্য, আর সেই ভাবনার শেষ ঠিকানা ইবাদত।"
          }
        ]
      },
      {
        "h": {
          "en": "What Makes the Herd a Lesson",
          "bn": "পশুর পাল কীভাবে শিক্ষা হয়"
        },
        "p": [
          {
            "en": "At-Tabari glosses la-'ibra as a lesson you take, ta'tabiruna biha, through which you come to know the favours of Allah upon you, His ayadi, and His power over whatever He wills. He presses the point further: Allah is He from whom nothing He wants is withheld, and whom nothing He wills can defeat. On this reading the herd teaches two things together. It shows what Allah has given, and it shows what kind of Giver He is, generous in the gift and unhindered in the giving.",
            "bn": "তাবারী লাইবরার ব্যাখ্যা দেন এভাবে: এমন শিক্ষা যা তোমরা গ্রহণ করো, তাতাবিরূনা বিহা। এর মাধ্যমে তোমরা চিনতে পারো তোমাদের উপর আল্লাহর অনুগ্রহ, তাঁর আয়াদী, আর যা ইচ্ছা তা করার তাঁর ক্ষমতা। তিনি কথাটা আরও জোর দিয়ে বলেন: তিনি সেই সত্তা, যিনি কিছু চাইলে তা তাঁর কাছ থেকে আটকে থাকে না, আর কিছু ইচ্ছা করলে কোনো কিছু তাঁকে অক্ষম করতে পারে না। এ ব্যাখ্যায় পশুর পাল একসঙ্গে দুটি জিনিস শেখায়। আল্লাহ কী দিয়েছেন, তা দেখায়। আর দাতা হিসেবে তিনি কেমন, তাও দেখায়: দানে উদার, দেওয়ায় কোনো বাধা নেই।"
          },
          {
            "en": "Al-Baghawi says it more briefly: an ayah, a sign by which you take a lesson. Al-Muyassar addresses the words to people in general, ayyuha n-nas, as at-Tabari also does, and places the lesson in the animals' creation itself, bi-khalqiha. The milk, the wool and the meat come next in the verse, but the first thing to look at is that such creatures exist at all, made the way they are.",
            "bn": "বাগাভী আরও সংক্ষেপে বলেন: আয়াত, অর্থাৎ এমন নিদর্শন যা থেকে তোমরা শিক্ষা নাও। মুয়াসসার কথাটা সব মানুষের উদ্দেশে বলে, আইয়ুহান নাস, তাবারীও তাই বলেন। আর শিক্ষার জায়গা হিসেবে মুয়াসসার দেখায় পশুগুলোর সৃষ্টিকেই, বিখালকিহা। দুধ, পশম আর গোশতের কথা আয়াতে পরে আসে। তার আগে দেখার বিষয় হলো, এমন প্রাণী যে আদৌ আছে, আর এভাবেই যে তাদের গড়া হয়েছে।"
          },
          {
            "en": "As-Sa'di starts from another place. For him the verse is first a list of favours, min ni'amihi 'alaykum: Allah has made the livestock subservient to you, sakhkhara lakum. He then names two audiences. In them is a lesson for those who take lessons, and benefits for those who seek benefit. The division leaves room for a sobering possibility, that a person may take every benefit the animal offers and never take the lesson. The herd serves everyone who keeps it; it teaches only the one who looks.",
            "bn": "সা'দী শুরু করেন অন্য জায়গা থেকে। তাঁর কাছে আয়াতটি প্রথমত নিয়ামতের তালিকা, মিন নিআমিহি আলাইকুম: আল্লাহ গবাদি পশুকে তোমাদের অধীন করে দিয়েছেন, সাখখারা লাকুম। এরপর তিনি দুই দল শ্রোতার কথা বলেন। এতে শিক্ষা আছে শিক্ষা গ্রহণকারীদের জন্য, আর উপকার আছে উপকার সন্ধানীদের জন্য। এই ভাগ একটা ভাবনার কথা মনে করিয়ে দেয়। কেউ পশুর কাছ থেকে সব উপকার নিয়েও শিক্ষাটা না নিয়ে থেকে যেতে পারে। পাল সবারই সেবা করে, কিন্তু শেখায় কেবল তাকে, যে চোখ মেলে দেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Camels, Cattle and Sheep",
          "bn": "উট, গরু আর ভেড়া"
        },
        "p": [
          {
            "en": "The verse says al-an'am and names no species. Al-Muyassar and as-Sa'di fill in the word in the same way: camels, cattle and sheep, al-ibil wa-l-baqar wa-l-ghanam. Ibn Kathir keeps the general word throughout and draws out the same uses without naming the animals one by one. None of the fetched commentators turns the list into a ranking or a rule. They simply identify the familiar herds that the first listeners kept, milked, sheared and drove.",
            "bn": "আয়াতে বলা হয়েছে আল-আনআম, কোনো নির্দিষ্ট প্রাণীর নাম নেই। মুয়াসসার আর সা'দী শব্দটির ব্যাখ্যা দেন একইভাবে: উট, গরু আর ভেড়া, আল-ইবিল ওয়াল বাকার ওয়াল গানাম। ইবন কাসীর পুরো আলোচনায় সাধারণ শব্দটিই রাখেন, প্রাণীগুলোর নাম আলাদা করে না বলেও একই উপকারগুলো তুলে ধরেন। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এই তালিকা থেকে কোনো ক্রম বা বিধান বের করে না। তাঁরা শুধু চেনা পালগুলো চিনিয়ে দেন, প্রথম শ্রোতারা যেগুলো পালত, দোহাত, যার পশম কাটত আর যেগুলোকে হাঁকিয়ে নিয়ে যেত।"
          },
          {
            "en": "At-Tabari, when he reaches the numerous benefits, chooses one animal as his example: the camel, which is loaded, whose back is ridden, and whose milk, darr, is drunk. A single camel already carries most of the verse. It gives drink, it bears burdens, it is ridden, and at the end it is eaten. The example lets a reader see that the many benefits are not scattered across many creatures. One animal holds most of them.",
            "bn": "অনেক উপকারের প্রসঙ্গে এসে তাবারী উদাহরণ হিসেবে একটি প্রাণীই বেছে নেন: উট। তার পিঠে বোঝা চাপানো হয়, তার পিঠে চড়া হয়, আর তার দুধ, দার্র, পান করা হয়। একটা উটই আয়াতের প্রায় পুরোটা বহন করে। সে পান করায়, বোঝা বয়, তাতে চড়া হয়, আর শেষে তাকে খাওয়া হয়। উদাহরণটা থেকে পাঠক বুঝতে পারে, অনেক উপকার বহু প্রাণীর মধ্যে ছড়িয়ে নেই। একটি প্রাণীর মধ্যেই তার বেশিরভাগ জমা।"
          }
        ]
      },
      {
        "h": {
          "en": "Drink Drawn From Within",
          "bn": "ভেতর থেকে তোলা পানীয়"
        },
        "p": [
          {
            "en": "Nusqikum mimma fi butuniha: We give you drink from what is in their bellies. The verb is in the first person, Allah speaking of Himself as We, and its object is you. The herder tends the animal and someone milks it, yet the verse names only one giver of the drink. The fetched commentaries all identify what is in the bellies as milk: at-Tabari, al-Muyassar and as-Sa'di say so in a word, Ibn Kathir speaks of people drinking their milk, and Ma'arif al-Qur'an calls milk a very clear and nourishing food.",
            "bn": "নুসকীকুম মিম্মা ফী বুতূনিহা: ওদের পেটে যা আছে তা থেকে আমি তোমাদের পান করাই। ক্রিয়াটিতে আল্লাহ নিজের কথা বলছেন 'আমি' বলে, আর পান করানো হচ্ছে তোমাদের। রাখাল পশুর যত্ন নেয়, কেউ দুধ দোয়ায়, তবু আয়াত পানীয়ের দাতা হিসেবে একজনেরই নাম নেয়। যে তাফসীরগুলো দেখা হয়েছে, সবগুলোই বলে পেটে যা আছে তা দুধ। তাবারী, মুয়াসসার আর সা'দী এক শব্দে তা বলে দেন। ইবন কাসীর বলেন মানুষ ওদের দুধ পান করে। মাআরিফুল কুরআন দুধকে বলে খুবই পরিষ্কার ও পুষ্টিকর খাবার।"
          },
          {
            "en": "At-Tabari, Ibn Kathir and as-Sa'di all add a phrase that is not in this verse: the milk comes out from between dung and blood, min bayni farthin wa-dam. The words belong to 16:66, where the same sign is set out more fully, and the commentators bring them here because the two verses describe one thing. As-Sa'di carries over more of that verse, calling the milk pure and pleasant to those who drink it. This article leaves 16:66 to its own place and notes only that the tafsirs read the two together.",
            "bn": "তাবারী, ইবন কাসীর আর সা'দী তিনজনই এমন একটি কথা যোগ করেন যা এ আয়াতে নেই: দুধ বের হয় গোবর আর রক্তের মাঝখান থেকে, মিন বাইনি ফারসিন ওয়া দাম। কথাটি ১৬:৬৬ আয়াতের, সেখানে একই নিদর্শন আরও বিস্তারিত বলা হয়েছে। দুই আয়াত একই জিনিসের বর্ণনা দেয় বলে তাফসীরকারেরা কথাটি এখানে টেনে আনেন। সা'দী সে আয়াত থেকে আরও খানিকটা নেন, দুধকে বলেন খাঁটি আর পানকারীদের জন্য সুস্বাদু। এ লেখা ১৬:৬৬ আয়াতকে তার নিজের জায়গায় রেখে দেয়। শুধু এটুকু বলে রাখে যে তাফসীরকারেরা দুটি আয়াত একসঙ্গে পড়েন।"
          },
          {
            "en": "Al-Qurtubi does not comment here at all. He says only that the discussion of these words has already been given in an-Nahl, praise be to Allah, that the story of the ship and Nuh is in Hud, and that riding the sea is treated in more than one place. His brevity is itself a pointer. For him this verse is a shorter echo of a fuller passage, and his account of the milk waits in the sura of the bees.",
            "bn": "কুরতুবী এখানে কোনো আলোচনাই করেন না। তিনি শুধু বলেন, এ কথাগুলোর আলোচনা সূরা আন-নাহলে আগেই হয়ে গেছে, আলহামদুলিল্লাহ। নৌকা আর নূহ (আঃ)-এর কাহিনি আছে সূরা হূদে, আর সমুদ্রে চড়ার কথা এসেছে একাধিক জায়গায়। তাঁর এই সংক্ষেপও একটা ইঙ্গিত। তাঁর কাছে এ আয়াত আরও বিস্তারিত এক আলোচনার সংক্ষিপ্ত প্রতিধ্বনি। দুধ নিয়ে তাঁর আলোচনা রয়ে গেছে মৌমাছির সূরায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Nun or Ta' at the Start",
          "bn": "শুরুতে নূন, নাকি তা"
        },
        "p": [
          {
            "en": "The printed text most readers hold has nusqikum, with a damma on the nun. Al-Baghawi records two other readings of the word. Nafi' read it with the nun but with a fatha, nasqikum. Abu Ja'far read it, here in this verse, with a ta' and a fatha, tasqikum. Al-Baghawi's word hahuna, here, signals that this is Abu Ja'far's reading in this place, not necessarily his reading of the same word elsewhere. The comment gives no other readers' readings, and this article does not supply them.",
            "bn": "বেশিরভাগ পাঠকের হাতে যে ছাপা মুসহাফ, তাতে আছে নুসকীকুম, নূনে পেশ। বাগাভী শব্দটির আরও দুটি কিরাআত উল্লেখ করেন। নাফি' পড়েছেন নূন দিয়েই, তবে যবর দিয়ে: নাসকীকুম। আবু জা'ফর এই আয়াতে পড়েছেন তা দিয়ে, যবরসহ: তাসকীকুম। বাগাভী এখানে 'হাহুনা', মানে এখানে, শব্দটি ব্যবহার করেন। এতে বোঝা যায়, এটা এই জায়গায় আবু জা'ফরের কিরাআত। অন্য জায়গাতেও তিনি একই শব্দ এভাবে পড়েছেন, এমন ধরে নেওয়া যায় না। বাকি কারীদের কিরাআত এই আলোচনায় নেই, আর এ লেখাও তা নিজের থেকে যোগ করছে না।"
          },
          {
            "en": "The difference in sense is small but worth noticing. With the nun, whether nusqikum or nasqikum, Allah is the speaker: We give you drink. With the ta', the verb takes a feminine subject, and the subject in view is the livestock themselves: they give you drink. Al-Baghawi says nothing about the meaning and prefers neither reading, and this article does not choose between them either. Held side by side, they show the two sides of the one gift: the animal yields the milk, and the One who made the animal is its giver.",
            "bn": "অর্থের পার্থক্য সামান্য, তবে খেয়াল করার মতো। নূন দিয়ে পড়লে, নুসকীকুম হোক বা নাসকীকুম, বক্তা আল্লাহ: আমি তোমাদের পান করাই। তা দিয়ে পড়লে ক্রিয়ার কর্তা হয় স্ত্রীলিঙ্গ, আর এখানে সে কর্তা গবাদি পশুরাই: ওরা তোমাদের পান করায়। অর্থ নিয়ে বাগাভী কিছু বলেন না, কোনো কিরাআতকে প্রাধান্যও দেন না। এ লেখাও দুটির মধ্যে একটাকে বেছে নিচ্ছে না। পাশাপাশি রাখলে দুটি কিরাআত একই দানের দুই দিক দেখায়। দুধ দেয় পশু, আর সেই পশুর স্রষ্টাই আসল দাতা।"
          }
        ]
      },
      {
        "h": {
          "en": "Wool, Hides and Distant Loads",
          "bn": "পশম, চামড়া আর দূরের বোঝা"
        },
        "p": [
          {
            "en": "Wa-lakum fiha manafi'u kathira: and for you in them are numerous benefits. Ibn Kathir names them. People clothe themselves from their wool, fur and hair, aswafiha wa-awbariha wa-ash'ariha; they ride on their backs; and they load them with heavy burdens to lands far from them. For the loads he cites 16:7, on animals that carry burdens to a land people could not reach except with great hardship, a verse that closes by calling the Lord kind and merciful.",
            "bn": "ওয়া লাকুম ফীহা মানাফিউ কাসীরা: আর ওদের মধ্যে তোমাদের জন্য আছে বহু উপকার। ইবন কাসীর সেগুলোর নাম বলেন। মানুষ ওদের পশম, লোম আর চুল থেকে পোশাক বানায়, আসওয়াফিহা ওয়া আওবারিহা ওয়া আশআরিহা। ওদের পিঠে চড়ে। ভারী বোঝা চাপিয়ে নিয়ে যায় দূর দূর দেশে। বোঝা বহনের কথায় তিনি ১৬:৭ আয়াত উদ্ধৃত করেন। সেখানে আছে এমন পশুর কথা, যারা বোঝা বয়ে নিয়ে যায় এমন দেশে, যেখানে মানুষ প্রাণান্ত কষ্ট ছাড়া পৌঁছাতে পারত না। আয়াতটি শেষ হয় রবকে স্নেহশীল ও দয়াময় বলে।"
          },
          {
            "en": "As-Sa'di gives the same three, wool, fur and hair, and adds that Allah has made for you, from the hides of livestock, houses you find light to carry on the day you travel and the day you camp, words taken from 16:80. Al-Muyassar names wool and hides, then adds 'and the like', leaving the list open. Its wording is also careful in another way: it calls these other benefits, manafi' ukhra, so that the milk just mentioned is counted as one benefit among many rather than set apart from them.",
            "bn": "সা'দীও একই তিনটি জিনিসের কথা বলেন, পশম, লোম আর চুল। সঙ্গে যোগ করেন, আল্লাহ গবাদি পশুর চামড়া দিয়ে তোমাদের জন্য ঘর বানিয়ে দিয়েছেন, সফরের দিনে আর অবস্থানের দিনে যা বহন করা হালকা লাগে। কথাগুলো ১৬:৮০ আয়াত থেকে নেওয়া। মুয়াসসার নাম নেয় পশম আর চামড়ার, তারপর বলে 'এবং এ রকম আরও', তালিকাটা খোলা রেখে দেয়। তার শব্দচয়নে আরেকটা সতর্কতাও আছে। সে এগুলোকে বলে অন্যান্য উপকার, মানাফি উখরা। ফলে একটু আগে বলা দুধও বহু উপকারের একটি হিসেবেই গোনা হয়, আলাদা কিছু হিসেবে নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an takes the list furthest. Every part of the animal's body is put to some use, it says; wool, hides, intestines and the rest are used in industries that support a country's economy. It is the one commentary here to read numerous benefits in the terms of a modern economy, and the reading sits easily with the word kathira. The benefits were never exhausted by the tent and the saddle, and nothing in the verse closes the list at the uses its first hearers knew.",
            "bn": "মাআরিফুল কুরআন তালিকাটা সবচেয়ে দূর পর্যন্ত নিয়ে যায়। তার ভাষায়, পশুর শরীরের প্রতিটি অংশ কোনো না কোনো কাজে লাগে। পশম, চামড়া, নাড়িভুঁড়ি ইত্যাদি এমন সব শিল্পে ব্যবহার হয়, যা একটা দেশের অর্থনীতিকে টিকিয়ে রাখে। এখানে দেখা তাফসীরগুলোর মধ্যে কেবল এটিই 'বহু উপকার' কথাটিকে আধুনিক অর্থনীতির ভাষায় পড়ে। কাসীরা শব্দের সঙ্গে এই পাঠ সহজেই মিলে যায়। উপকারগুলো তাঁবু আর জিনেই শেষ হয়ে যায়নি। প্রথম শ্রোতারা যেসব ব্যবহার জানত, সেখানেই তালিকা থামিয়ে দেওয়ার কিছু আয়াতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Meat and Fat Come Last",
          "bn": "গোশত আর চর্বি সবার শেষে"
        },
        "p": [
          {
            "en": "Wa-minha ta'kulun: and from them you eat. At-Tabari reads it plainly: from their meat you eat. As-Sa'di calls it the best of foods, afdal al-ma'akil, meat and fat. Ibn Kathir lists eating among the uses alongside drinking, clothing, riding and carrying, and Ma'arif al-Qur'an remarks that the meat of the permissible animals is a favourite food for all people. None of the fetched commentaries draws a ruling from these words here; they treat the clause as another provision in the list.",
            "bn": "ওয়া মিনহা তাকুলূন: আর ওদের থেকে তোমরা খাও। তাবারী সোজাসুজি পড়েন: ওদের গোশত তোমরা খাও। সা'দী একে বলেন সবচেয়ে উত্তম খাবার, আফদালুল মাআকিল: গোশত আর চর্বি। ইবন কাসীর পান করা, পোশাক বানানো, চড়া আর বোঝা বওয়ার পাশাপাশি খাওয়াকেও উপকারের তালিকায় রাখেন। মাআরিফুল কুরআন বলে, হালাল পশুর গোশত সব মানুষেরই প্রিয় খাবার। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এখানে এ কথা থেকে কোনো বিধান বের করে না। সবাই এটাকে তালিকার আরেকটি রিজিক হিসেবেই দেখেন।"
          },
          {
            "en": "The order of the verse is worth a moment. Drink comes first, then the many benefits, and food comes last. Most of what the herd gives, it gives while it lives: milk morning and evening, wool shorn season after season, a back that carries a rider and a load for years. The meal is the final gift, not the first. Read this way, the verse invites a person to see the animal as a long companion in provision before it is anything on a plate.",
            "bn": "আয়াতের ক্রমটা একটু ভেবে দেখার মতো। আগে পানীয়, তারপর বহু উপকার, আর খাবার সবার শেষে। পশুর পাল যা দেয় তার বেশিরভাগই দেয় বেঁচে থাকা অবস্থায়। সকাল-সন্ধ্যার দুধ, মৌসুমে মৌসুমে কাটা পশম, বছরের পর বছর সওয়ারি আর বোঝা বয়ে চলা পিঠ। খাবারটা শেষ দান, প্রথম নয়। এভাবে পড়লে আয়াত মানুষকে ডাকে পশুটাকে আগে দেখতে রিজিকের দীর্ঘ সঙ্গী হিসেবে, থালার খাবার হিসেবে নয়।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and this article quotes none. The verse stands here on its own words and on the Qur'an's other descriptions of the same animals, which the commentators bring to it: 16:66 for the milk, 16:7 for the loads, 16:80 for the tents of hide, and 36:71 to 36:73, to which the closing section returns.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করে না, আর এ লেখাও কোনো হাদীস উদ্ধৃত করছে না। আয়াতটি এখানে দাঁড়িয়ে আছে নিজের শব্দের উপর, আর একই পশু নিয়ে কুরআনের অন্য বর্ণনাগুলোর উপর, যেগুলো তাফসীরকারেরা এর পাশে এনে রাখেন। দুধের জন্য ১৬:৬৬, বোঝার জন্য ১৬:৭, চামড়ার তাঁবুর জন্য ১৬:৮০, আর ৩৬:৭১ থেকে ৩৬:৭৩, শেষ অংশে যেখানে আবার ফেরা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Carried, Then Asked for Thanks",
          "bn": "পিঠে বয়ে নেওয়া, তারপর শোকরের প্রশ্ন"
        },
        "p": [
          {
            "en": "Ibn Kathir does not stop at this verse. He reads it with the words that follow, wa-'alayha wa-'ala l-fulki tuhmalun, and on them and on ships you are carried, and Ma'arif al-Qur'an likewise closes its comment with the livestock used, together with ships, as mounts and as a means of moving goods from place to place. The animals of the land and the ships of the sea are set side by side as carriers. Al-Qurtubi points from the ships to the story of Nuh (AS) in Hud, and 23:23 opens that story here.",
            "bn": "ইবন কাসীর এ আয়াতে থেমে যান না। পরের শব্দগুলোসহ একসঙ্গে পড়েন: ওয়া আলাইহা ওয়া আলাল ফুলকি তুহমালূন, আর ওদের উপর এবং নৌযানে তোমাদের বহন করা হয়। মাআরিফুল কুরআনও আলোচনা শেষ করে এ কথা বলে যে নৌযানের পাশাপাশি এই পশুগুলোও সওয়ারি হিসেবে আর এক জায়গা থেকে আরেক জায়গায় মাল নেওয়ার কাজে লাগে। স্থলের পশু আর সাগরের নৌযান পাশাপাশি দাঁড়ায় বাহন হিসেবে। কুরতুবী নৌযান থেকে ইঙ্গিত করেন সূরা হূদে নূহ (আঃ)-এর কাহিনির দিকে, আর এখানে ২৩:২৩ আয়াতে সেই কাহিনি শুরু হয়।"
          },
          {
            "en": "Ibn Kathir's second witness is 36:71 to 36:73, on the same animals, which ends with a question: afala yashkurun, will they not then be grateful? That question is the hinge of the whole passage. At-Tabari said the lesson in the herd is to know Allah's favours and His power. As-Sa'di said the lesson is for those who take lessons. The verse in Ya Sin names what that knowing is meant to produce. A favour recognised and left unthanked has been seen, but the lesson has not yet been taken.",
            "bn": "ইবন কাসীরের দ্বিতীয় সাক্ষী ৩৬:৭১ থেকে ৩৬:৭৩, একই পশুদের নিয়ে, যার শেষে একটি প্রশ্ন: আফালা ইয়াশকুরূন, তবু কি তারা শোকর করবে না? পুরো অংশটা এই প্রশ্নের উপরই ঘোরে। তাবারী বলেছেন, পশুর পালের শিক্ষা হলো আল্লাহর অনুগ্রহ আর তাঁর ক্ষমতা চেনা। সা'দী বলেছেন, শিক্ষা তাদের জন্য যারা শিক্ষা নেয়। সূরা ইয়াসীনের আয়াতটি বলে দেয়, এই চেনার ফল কী হওয়া উচিত। যে অনুগ্রহ চেনা হলো অথচ তার শোকর হলো না, তা দেখা হয়েছে ঠিকই, কিন্তু শিক্ষাটা এখনো নেওয়া হয়নি।"
          },
          {
            "en": "The verse asks for nothing difficult. It asks a person to look at a familiar animal, at a cup of milk, a wool coat, a leather strap, a plate of meat, and to see behind each a Giver who is generous and whose power nothing resists. Most of what sustains a life arrives this quietly. The 'ibra is learned at the moment the ordinary is seen as given, and it is completed when that sight turns into thanks.",
            "bn": "আয়াত কঠিন কিছু চায় না। চায় শুধু একটা চেনা পশুর দিকে তাকাতে, এক কাপ দুধ, পশমের একটা জামা, চামড়ার একটা ফিতা, এক থালা গোশতের দিকে। আর প্রতিটির পেছনে এমন এক দাতাকে দেখতে, যিনি উদার আর যাঁর ক্ষমতাকে কিছুই ঠেকাতে পারে না। জীবন যা দিয়ে টিকে থাকে, তার বেশিরভাগই আসে এমন নিঃশব্দে। চেনা জিনিসকে যখন দান হিসেবে দেখা যায়, তখনই ইবরা শেখা হয়। আর সেই দেখা যখন শোকরে বদলে যায়, তখন তা পূর্ণ হয়।"
          }
        ]
      }
    ]
  },
  "23:23": {
    "sections": [
      {
        "h": {
          "en": "After the Ships, a Messenger",
          "bn": "নৌযানের পরে এক রাসূল"
        },
        "p": [
          {
            "en": "The verses before this list gifts: the human being formed stage by stage, seven paths above, rain sent down in measure, palms, vines and the olive of Sinai, cattle whose milk we drink. The list closes on travel: and upon them and on ships you are carried (23:22). Then the surah turns from what God made to whom He sent: wa-laqad arsalna Nuhan ila qawmihi, and We certainly sent Nuh to his people. The list ended on ships; the stories open with the man whose ship 23:27 describes.",
            "bn": "এর আগের আয়াতগুলো নিয়ামতের এক তালিকা: ধাপে ধাপে গড়া মানুষ, মাথার উপরে সাতটি পথ, পরিমাণমতো নামানো বৃষ্টি, খেজুর আর আঙুরের বাগান, সিনাই পাহাড়ের জয়তুন, আর সেই পশু যার দুধ আমরা পান করি। তালিকা শেষ হয় সফরের কথায়: পশুর পিঠে আর নৌযানে তোমাদের বহন করা হয় (২৩:২২)। ঠিক পরের আয়াতে প্রসঙ্গ ঘুরে যায় আল্লাহ কী বানিয়েছেন থেকে কাকে পাঠিয়েছেন তার দিকে: ওয়া লাকাদ আরসালনা নূহান ইলা কাওমিহি, আমি অবশ্যই নূহকে তাঁর জাতির কাছে পাঠিয়েছিলাম। তালিকার শেষ শব্দ ছিল নৌযান। আর কাহিনিগুলোর প্রথম নামটি সেই মানুষের, যাঁর নৌকার কথা আসবে ২৩:২৭ আয়াতে।"
          },
          {
            "en": "Al-Qurtubi, on this verse, refers the reader to his discussion in surah al-A'raf, where the same sentence opens Nuh's story (7:59). There he explains the order: having shown that God is the Creator, able to bring all things to completion, the surah turns to the stories of nations and the warnings they hold for deniers. The lam in laqad, he adds, is for emphasis and signals an oath. Al-Mu'minun has the same shape: signs first, then a sworn account of people who saw signs and refused.",
            "bn": "কুরতুবী এই আয়াতে পাঠককে ফেরত পাঠান সূরা আ'রাফে তাঁর আলোচনার দিকে, যেখানে এই একই বাক্য দিয়ে নূহ (আঃ)-এর কাহিনি শুরু হয় (৭:৫৯)। সেখানে তিনি ক্রমটা বুঝিয়ে বলেন। আল্লাহই স্রষ্টা, সব কিছু পূর্ণতায় পৌঁছাতে সক্ষম, এ কথা স্পষ্ট করার পর সূরাটি জাতিদের কাহিনিতে যায়, যেগুলোতে অস্বীকারকারীদের জন্য সতর্কবাণী আছে। বাক্যের শুরুর ছোট অব্যয়টিও তিনি লক্ষ করেন। লাকাদ শব্দের লাম জোর দেওয়ার জন্য, আর তা শপথের দিকে ইঙ্গিত করে। সূরা মু'মিনূনও একই নকশায় চলে। আগে নিদর্শন, তারপর শপথ করে বলা সেই মানুষদের বৃত্তান্ত, যারা নিদর্শন দেখেও মুখ ফিরিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "First Sent to the Earth",
          "bn": "পৃথিবীবাসীর প্রথম রাসূল"
        },
        "p": [
          {
            "en": "As-Sa'di introduces the passage by naming Nuh's rank: the first messenger God sent to the people of the earth. Al-Qurtubi, in the al-A'raf discussion, says the same: Nuh was the first of the messengers to the earth after Adam (AS). That is why the sequence in al-Mu'minun, which runs on to Musa and 'Isa (AS), begins here. Every call that follows in the surah repeats a call he was the first to make.",
            "bn": "সা'দী আলোচনাটি শুরু করেন নূহ (আঃ)-এর মর্যাদার কথা বলে। তাঁর মতে নূহ (আঃ) পৃথিবীবাসীর কাছে আল্লাহর পাঠানো প্রথম রাসূল। কুরতুবী আ'রাফের আলোচনায় একই কথা বলেন: আদম (আঃ)-এর পরে পৃথিবীতে প্রথম রাসূল নূহ। এ কারণেই সূরা মু'মিনূনের নবীদের ধারাবাহিকতা, যা গিয়ে পৌঁছায় মূসা ও ঈসা (আঃ) পর্যন্ত, শুরু হয় এখান থেকে। সূরায় এরপর যত ডাক আসে, সবই সেই ডাকের পুনরাবৃত্তি, যা প্রথম তিনিই দিয়েছিলেন।"
          },
          {
            "en": "The title has a sound basis outside the tafsirs. In a long narration in Sahih al-Bukhari (3340), Abu Hurayrah (RA) reports the Prophet ﷺ describing the Day of Resurrection, when people go from prophet to prophet seeking an intercessor. Reaching Nuh, they say: 'O Noah! You are the first amongst the messengers of Allah to the people of the earth, and Allah named you a thankful slave.' No commentary consulted ties it to 23:23 or attaches any hadith to the verse; it is cited only for the title.",
            "bn": "এই উপাধির ভিত্তি তাফসীরের বাইরেও মজবুতভাবে আছে। সহীহ বুখারীর (৩৩৪০) এক দীর্ঘ বর্ণনায় আবু হুরায়রা (রাঃ) জানান, নবী ﷺ কিয়ামতের দিনের কথা বলেছেন। সেদিন মানুষ সুপারিশকারীর খোঁজে এক নবী থেকে আরেক নবীর কাছে যাবে। নূহ (আঃ)-এর কাছে পৌঁছে তারা বলবে: হে নূহ! আপনি পৃথিবীবাসীর কাছে প্রথম রাসূল, আর আল্লাহ আপনাকে কৃতজ্ঞ বান্দা নামে ডেকেছেন। এখানে দেখা কোনো তাফসীর এই বর্ণনাকে ২৩:২৩ আয়াতের সঙ্গে যুক্ত করেনি, আর এ আয়াতের সঙ্গে কেউ কোনো হাদিসই জোড়েনি। বর্ণনাটি এখানে আনা হলো শুধু উপাধিটির জন্য।"
          },
          {
            "en": "Al-Qurtubi records that scholars asked how this title fits with Adam and Idris (AS), and sets out several answers. Al-Qadi 'Iyad suggests that Nuh's mission was singled out as sent to all the people of the earth, while Idris was sent to his own people, as other messengers were. Ibn 'Atiyyah suggests Nuh was the first sent with a particular character: a well-known mission to set people right and bring them to faith through punishment and destruction. Al-Qurtubi ends: and God knows best. The question stays open.",
            "bn": "কুরতুবী উল্লেখ করেন, আদম ও ইদরীস (আঃ)-এর সঙ্গে এই উপাধি কীভাবে মেলে, আলেমরা সে প্রশ্ন তুলেছেন। তিনি কয়েকটি জবাব পাশাপাশি রাখেন। কাজী ইয়াদের মতে নূহ (আঃ)-এর রিসালাতের বিশেষত্ব হলো, তিনি পৃথিবীর সব মানুষের কাছে প্রেরিত। আর ইদরীস (আঃ) প্রেরিত ছিলেন নিজের জাতির কাছে, যেমন ছিলেন অন্য অনেক রাসূল। ইবন আতিয়্যার মতে নূহ (আঃ) প্রথম সেই ধরনের রাসূল, যাঁর রিসালাত ছিল সুপরিচিত, মানুষকে সংশোধন করার জন্য, আর আযাব ও ধ্বংসের মধ্য দিয়ে তাদের ঈমানের দিকে আনার জন্য। কুরতুবী শেষ করেন এই কথায়: আল্লাহই ভালো জানেন। প্রশ্নটি খোলাই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent, Then Speaking at Once",
          "bn": "প্রেরণ, তারপরই মুখে ডাক"
        },
        "p": [
          {
            "en": "Fa-qala, then he said. Al-Qurtubi notes in the al-A'raf discussion that the fa shows the second event following the first: he was sent, and he spoke. At-Tabari frames the mission in a phrase: sent to call them to obedience to Us and to Our oneness, and to disown every object of worship besides Us. Ibn Kathir adds its edge: Nuh was sent to warn of God's punishment and severe might, and of His retribution on those who associate others with Him, defy His command and deny His messengers.",
            "bn": "ফাকালা, তারপর তিনি বললেন। কুরতুবী আ'রাফের আলোচনায় লক্ষ করেন, ফা অব্যয়টি বোঝায় দ্বিতীয় ঘটনা প্রথমটির পরে এসেছে। তাঁকে পাঠানো হলো, আর তিনি বললেন। তাবারী পুরো দায়িত্বটা সংক্ষেপে বলেন: তাঁকে পাঠানো হয়েছিল তাদের ডাকতে আমার আনুগত্যের দিকে, আমার তাওহীদের দিকে, আর আমি ছাড়া সব উপাস্যের সঙ্গে সম্পর্ক ছিন্ন করার দিকে। ইবন কাসীর এর সতর্কতার দিকটা যোগ করেন। নূহ (আঃ)-কে পাঠানো হয়েছিল জাতিকে আল্লাহর আযাব ও কঠোর পাকড়াও সম্পর্কে সাবধান করতে। আর যারা তাঁর সঙ্গে শিরক করে, তাঁর হুকুম অমান্য করে এবং তাঁর রাসূলদের মিথ্যা বলে, তাদের উপর তাঁর প্রতিশোধ সম্পর্কেও।"
          },
          {
            "en": "Then ya qawmi, O my people. Al-Qurtubi classes it as a vocative joined to a possessive, my, and notes that the base form, with the possessive ending written out in full, is also allowed. The grammar holds a small mercy. Nuh does not open with you idolaters or you who deny. He calls them his own. The chiefs will answer that he is only a man like them who wants to rise above them (23:24), but his first word has already placed him among them, not over them.",
            "bn": "তারপর ইয়া কাওমি, হে আমার জাতি। কুরতুবী একে 'আমার' শব্দে যুক্ত সম্বোধন বলে চিহ্নিত করেন, আর জানান যে মূল রূপে, শেষের সম্বন্ধসূচক অংশটি পুরো লিখে বলাও বৈধ। এই ব্যাকরণের ভেতরে লুকিয়ে আছে ছোট্ট এক মমতা। নূহ (আঃ) শুরু করেননি হে মূর্তিপূজকেরা বা হে অস্বীকারকারীরা বলে। তিনি তাদের ডাকেন নিজের লোক বলে। সর্দারেরা জবাব দেবে, এ তো তোমাদের মতোই এক মানুষ, যে তোমাদের উপর বড় হতে চায় (২৩:২৪)। কিন্তু তাঁর প্রথম শব্দই তাঁকে বসিয়ে দিয়েছে তাদের মাঝখানে, তাদের মাথার উপরে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Lowered Before Him Alone",
          "bn": "একমাত্র তাঁর সামনে মাথা নত"
        },
        "p": [
          {
            "en": "U'budu Allah, worship Allah. At-Tabari glosses the command with two words that carry a whole definition: dhillu li-llahi bi-t-ta'ah, humble yourselves before God in obedience. Worship in his reading is first a posture: the self lowered before its Lord and acting on what He commands. Al-Baghawi glosses it with a single verb, wahhiduhu, declare Him one. Al-Muyassar joins the two: worship God alone, and make your worship sincerely His. One commentator looks at the bowed self, another at the One it bows to; the command holds both.",
            "bn": "উ'বুদুল্লাহ, আল্লাহর ইবাদত করো। তাবারী এই আদেশের ব্যাখ্যা দেন দুটি শব্দে, যার ভেতরে পুরো একটি সংজ্ঞা আছে: যিল্লু লিল্লাহি বিত-তা'আহ, আনুগত্য দিয়ে আল্লাহর সামনে নিজেদের নত করো। তাঁর ব্যাখ্যায় ইবাদত আগে একটা অবস্থান। নিজেকে রবের সামনে নামিয়ে আনা আর তিনি যা বলেন তা পালন করা। বাগাভী এর ব্যাখ্যা দেন এক ক্রিয়ায়: ওয়াহহিদূহু, তাঁকে এক বলে মানো। মুয়াসসার দুটোকে মিলিয়ে দেয়: শুধু আল্লাহর ইবাদত করো, আর ইবাদতকে খাঁটিভাবে তাঁর জন্য রাখো। একজনের দৃষ্টি নত মানুষটির দিকে, আরেকজনের দৃষ্টি যাঁর সামনে সে নত হয় তাঁর দিকে। আদেশটির ভেতরে দুটোই আছে।"
          },
          {
            "en": "As-Sa'di explains why sincerity is built into the command itself. Worship Allah, he says, means make your worship purely His, because worship is not valid unless it is sincere. On his account Nuh's people worshipped idols, and they worshipped them ma'a Allah, alongside God. So the call was not to begin worshipping. It was to stop dividing worship. A person who prays and also bows inwardly before something else, a patron, a crowd's approval, a fear of loss, has not yet done what this verse asks of him.",
            "bn": "আদেশটির ভেতরেই কেন ইখলাস গাঁথা আছে, সা'দী তা বুঝিয়ে বলেন। আল্লাহর ইবাদত করো মানে ইবাদতকে খাঁটিভাবে তাঁর জন্য করো, কারণ ইখলাস ছাড়া ইবাদত শুদ্ধ হয় না। তাঁর বর্ণনায় নূহ (আঃ)-এর জাতি মূর্তিপূজা করত, আর তা করত আল্লাহর সঙ্গে মিলিয়ে। কাজেই ডাকটা ইবাদত শুরু করার জন্য ছিল না। ডাকটা ছিল ইবাদতকে ভাগ করা বন্ধ করার জন্য। যে মানুষ নামাজ পড়ে, আবার মনের ভেতরে অন্য কিছুর সামনেও মাথা নোয়ায়, হোক তা কোনো পৃষ্ঠপোষক, মানুষের বাহবা বা হারানোর ভয়, এ আয়াত তার কাছে যা চায় তা সে এখনো পূরণ করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Ghayruhu, Read With Either Vowel",
          "bn": "গাইরুহু, দুই হরকতে পড়া"
        },
        "p": [
          {
            "en": "Ma lakum min ilahin ghayruhu: you have no god other than Him. Al-Qurtubi's whole note on this verse concerns a vowel. Ghayruhu, he says, has been read with a final i, following the wording, and with a final u, following the sense. Ilahin is governed by the particle min, so the word describing it may take the same ending, ghayrihi. In sense, though, ilah is the subject, with min only strengthening the denial, so the describer may take the subject's ending, ghayruhu.",
            "bn": "মা লাকুম মিন ইলাহিন গাইরুহু: তিনি ছাড়া তোমাদের কোনো ইলাহ নেই। এ আয়াতে কুরতুবীর পুরো টীকাটাই একটি হরকত নিয়ে। তিনি বলেন, গাইর শব্দটি শেষে যের দিয়েও পড়া হয়েছে, পেশ দিয়েও। যের পড়া হয় শব্দের বাহ্যিক গঠন ধরে, পেশ পড়া হয় অর্থ ধরে। ইলাহিন শব্দটি মিন অব্যয়ের অধীনে, তাই তার বিশেষণও একই হরকত নিতে পারে: গাইরিহি। কিন্তু অর্থের দিক থেকে ইলাহ এ বাক্যের উদ্দেশ্য, আর মিন শুধু অস্বীকৃতিকে জোরালো করে। তাই বিশেষণটি উদ্দেশ্যের হরকতও নিতে পারে: গাইরুহু।"
          },
          {
            "en": "In the al-A'raf discussion he names the readers. Ghayruhu, with the u, is the reading of Nafi', Abu 'Amr, 'Asim and Hamzah; al-Kisa'i reads ghayrihi. The text printed above follows the first. He adds a second explanation: ghayr may carry the sense of illa, except, so that the clause means you have no god except Allah. On either vowel the meaning is the same, and it is the meaning of la ilaha illa Allah, spoken at the start of the first mission the surah records.",
            "bn": "আ'রাফের আলোচনায় তিনি কারীদের নামও বলেন। পেশসহ গাইরুহু নাফি', আবু আমর, আসিম ও হামযার কিরাআত। কিসাঈ পড়েন গাইরিহি। উপরে ছাপা আয়াতটি প্রথম কিরাআত অনুযায়ী। তিনি আরেকটি ব্যাখ্যাও দেন। গাইর শব্দটি ইল্লা, অর্থাৎ ছাড়া, অর্থেও আসতে পারে। তখন বাক্যের মানে দাঁড়ায়: আল্লাহ ছাড়া তোমাদের কোনো ইলাহ নেই। যে হরকতেই পড়া হোক, অর্থ একই। আর সেই অর্থ লা ইলাহা ইল্লাল্লাহর অর্থ, যা উচ্চারিত হয়েছিল এ সূরায় বর্ণিত প্রথম রিসালাতের একেবারে শুরুতে।"
          },
          {
            "en": "As-Sa'di draws out what the clause does. It cancels the divinity of everything other than God and establishes it for God alone, because He is the Creator and the Provider, to whom all perfection belongs, and everything else is the opposite. That reason ties the clause back to the list before it. The One who formed the drop, sent the rain and grew the olive alone deserves worship. The argument of verses 12 to 22 lands here.",
            "bn": "বাক্যাংশটি কী কাজ করে, সা'দী তা খুলে বলেন। এটি আল্লাহ ছাড়া সব কিছুর উলূহিয়্যাত বাতিল করে, আর উলূহিয়্যাত সাব্যস্ত করে শুধু আল্লাহর জন্য। কারণ তিনিই স্রষ্টা, তিনিই রিযিকদাতা, সব পূর্ণতা তাঁরই। আর অন্য সব কিছু এর উল্টো। তাঁর দেওয়া কারণটি বাক্যাংশটিকে জুড়ে দেয় ঠিক আগের তালিকার সঙ্গে। যিনি শুক্রবিন্দুকে রূপ দিয়েছেন, বৃষ্টি নামিয়েছেন, জয়তুন গজিয়েছেন, ইবাদতের যোগ্য একমাত্র তিনিই। ১২ থেকে ২২ নম্বর আয়াতের পুরো যুক্তি এসে থামে এখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Statues of Good Men",
          "bn": "নেককার মানুষের মূর্তি"
        },
        "p": [
          {
            "en": "Who were the gods Nuh was calling his people away from? As-Sa'di answers briefly: idols and statues fashioned in the shapes of righteous people, which they worshipped alongside God. The detail matters. This people did not begin with a demon or a monster but with likenesses of people they respected. Worship of something other than God did not arrive among them as a rejection of goodness. It came dressed as a tribute to good men, which is why it was so hard to see.",
            "bn": "নূহ (আঃ) তাঁর জাতিকে কোন উপাস্যদের কাছ থেকে ফিরিয়ে আনতে চাইছিলেন? সা'দী সংক্ষেপে জবাব দেন: সেগুলো ছিল নেককার মানুষদের আকৃতিতে গড়া প্রতিমা ও মূর্তি, যাদের তারা আল্লাহর সঙ্গে পূজা করত। এই খুঁটিনাটি গুরুত্বপূর্ণ। এ জাতি কোনো দানব বা ভয়ংকর কিছু দিয়ে শুরু করেনি। তারা শুরু করেছিল এমন মানুষদের আদলে গড়া মূর্তি দিয়ে, যাঁদের তারা শ্রদ্ধা করত। আল্লাহ ছাড়া অন্যের পূজা তাদের মধ্যে ভালোকে অস্বীকার করে আসেনি। এসেছিল নেককারদের প্রতি সম্মানের পোশাক পরে। এ কারণেই তা চোখে পড়া এত কঠিন ছিল।"
          },
          {
            "en": "A report in Sahih al-Bukhari (4920) gives more, as the words of Ibn 'Abbas (RA) himself, placed by al-Bukhari in his commentary on surah Nuh, not on this verse. Ibn 'Abbas names the idols of Nuh's people that later passed to Arab tribes, then says: 'The names (of the idols) formerly belonged to some pious men of the people of Noah.' When they died, Satan prompted their people to set up figures where they used to sit and name them after them. The figures were not yet worshipped.",
            "bn": "সহীহ বুখারীর একটি বর্ণনা (৪৯২০) কাহিনির আরও খানিকটা জানায়। কথাগুলো ইবন আব্বাস (রাঃ)-এর নিজের, আর বুখারী এটি রেখেছেন সূরা নূহের তাফসীর অধ্যায়ে, এই আয়াতের অধীনে নয়। ইবন আব্বাস (রাঃ) নূহ (আঃ)-এর জাতির সেই মূর্তিগুলোর নাম বলেন, যেগুলো পরে আরবের বিভিন্ন গোত্রের হাতে যায়। তারপর বলেন: এই নামগুলো ছিল নূহের জাতির কয়েকজন নেককার মানুষের। তিনি জানান, তাঁরা মারা গেলে শয়তান তাঁদের লোকদের মনে কুমন্ত্রণা দিল, তাঁরা যেখানে বসতেন সেখানে মূর্তি খাড়া করো আর সেগুলোকে তাঁদের নামে ডাকো। লোকেরা তা-ই করল, তবে তখনো সেগুলোর পূজা হয়নি।"
          },
          {
            "en": "Then comes the turn, in his words: 'the idols were not worshiped till those people (who initiated them) had died and the origin of the idols had become obscure, whereupon people began worshiping them.' The first generation set up the figures and did not worship them; later forgetting did the rest. Respect for a person, a place or a custom can harden over generations into something never questioned, until it stands where only God should stand.",
            "bn": "তারপর আসে মোড়টা, তাঁর ভাষায়: যারা মূর্তিগুলো বানিয়েছিল তারা মারা গেল, মূর্তিগুলোর উৎসের জ্ঞান মুছে গেল, আর তখনই সেগুলোর পূজা শুরু হলো। প্রথম প্রজন্ম মূর্তি বসিয়েছিল, কিন্তু পূজা করেনি। বাকিটা করেছে পরের প্রজন্মগুলোর ভুলে যাওয়া। কোনো মানুষ, জায়গা বা প্রথার প্রতি শ্রদ্ধা প্রজন্মের পর প্রজন্ম ধরে শক্ত হতে হতে এমন কিছুতে পরিণত হতে পারে, যা নিয়ে প্রশ্ন তোলা চলে না। একসময় তা গিয়ে দাঁড়ায় সেই জায়গায়, যেখানে শুধু আল্লাহরই থাকার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear Supplied Three Ways",
          "bn": "ভয়ের তিন লক্ষ্য"
        },
        "p": [
          {
            "en": "The verse closes on a question: afala tattaqun, will you not then fear? The verb has no object in the Arabic, and the commentators supply it differently. Ibn Kathir supplies God Himself: do you not fear God in your associating others with Him? At-Tabari supplies His punishment: do you not dread that, for worshipping another, His punishment will descend on you? Al-Baghawi reads it the same way, will you not fear His punishment if you worship another, and al-Muyassar asks: will you not dread His punishment?",
            "bn": "আয়াতটি শেষ হয় একটি প্রশ্নে: আফালা তাত্তাকূন, তবু কি তোমরা ভয় করবে না? আরবিতে ক্রিয়াটির কোনো কর্ম উল্লেখ নেই। তাফসীরকারেরা তা পূরণ করেন ভিন্ন ভিন্নভাবে। ইবন কাসীর কর্ম ধরেন স্বয়ং আল্লাহকে: তাঁর সঙ্গে শরিক করায় তোমরা কি আল্লাহকে ভয় করো না? তাবারী কর্ম ধরেন তাঁর আযাবকে: অন্যের ইবাদত করার কারণে তাঁর আযাব তোমাদের উপর নেমে আসবে, এ ভয় কি তোমাদের নেই? বাগাভীও একইভাবে পড়েন: অন্যের ইবাদত করলে তাঁর শাস্তিকে কি ভয় করবে না? আর মুয়াসসার প্রশ্ন করে: তোমরা কি তাঁর আযাবকে ভয় করবে না?"
          },
          {
            "en": "As-Sa'di supplies something else. For him the question means: will you not guard against what you are upon, the worship of idols and statues? The thing to beware of, on his reading, is the practice itself, the deed that leads to the consequence. The readings do not cancel one another. One looks to God, one to what He will do, one to what the people are doing now. Taken together they describe a single awareness that keeps all three in view: the Lord, the reckoning, and the deed that leads there.",
            "bn": "সা'দী কর্ম ধরেন আরেকটি জিনিসকে। তাঁর মতে প্রশ্নটির মানে: তোমরা যার উপর আছ, অর্থাৎ প্রতিমা ও মূর্তির পূজা, তা থেকে কি বাঁচবে না? তাঁর পাঠে সাবধান হওয়ার জিনিস স্বয়ং সেই কাজটি, যে কাজ পরিণতির দিকে নিয়ে যায়। এই পাঠগুলো একটি আরেকটিকে বাতিল করে না। একটির দৃষ্টি আল্লাহর দিকে, একটির দৃষ্টি তিনি কী করবেন তার দিকে, আরেকটির দৃষ্টি মানুষ এখন কী করছে তার দিকে। একসঙ্গে মিলিয়ে দেখলে এগুলো একই সচেতনতার ছবি, যা তিনটিকেই চোখে রাখে: রব, হিসাব, আর সেই কাজ যা হিসাবের দিকে টেনে নেয়।"
          },
          {
            "en": "The question form is also an opening. Nuh pronounces no verdict here; he asks his people something they can still answer. The verdict came later, after a long refusal, and 23:27 records it. At the start, the door stands open, and the first messenger to the earth leaves his people with a question put to their own judgement, rather than a sentence of doom.",
            "bn": "প্রশ্নের রূপটি একটি খোলা দরজাও। এ আয়াতে নূহ (আঃ) তাঁর জাতির উপর কোনো রায় ঘোষণা করেন না। তিনি তাদের এমন কিছু জিজ্ঞেস করেন, যার জবাব তারা তখনো দিতে পারে। রায় এসেছিল পরে, দীর্ঘ প্রত্যাখ্যানের পর, আর ২৩:২৭ আয়াতে তার বিবরণ আছে। এখানে, একেবারে শুরুতে, দরজা খোলা। পৃথিবীর প্রথম রাসূল তাঁর জাতিকে ধ্বংসের ঘোষণা শোনান না। তিনি তাদের হাতে তুলে দেন একটি প্রশ্ন, যা তাদের নিজেদের বিবেকের কাছে রাখা।"
          }
        ]
      },
      {
        "h": {
          "en": "Nine Centuries of One Sentence",
          "bn": "এক বাক্যের সাড়ে নয়শো বছর"
        },
        "p": [
          {
            "en": "As-Sa'di ends by describing what followed. Nuh kept to this call, inviting them in secret and in the open, by night and by day, for a thousand years less fifty, and they grew only in insolence and aversion. The number is the Qur'an's own (29:14), and the calling by night and day, in public and private, is Nuh's own account (71:5 to 71:9). The sentence of 23:23 was not said once and abandoned. It was said again and again, for centuries.",
            "bn": "সা'দী তাঁর টীকা শেষ করেন এর পরে কী ঘটেছিল তা বলে। নূহ (আঃ) এই ডাকে অটল রইলেন। তিনি তাদের ডাকলেন গোপনে ও প্রকাশ্যে, রাতে ও দিনে, পঞ্চাশ কম এক হাজার বছর ধরে। আর তাদের অবাধ্যতা ও বিমুখতা কেবল বাড়তেই থাকল। সংখ্যাটি কুরআনেরই দেওয়া (২৯:১৪)। আর রাতদিন, প্রকাশ্যে ও গোপনে ডাকার কথা নূহ (আঃ) নিজেই বলেছেন ৭১:৫ থেকে ৭১:৯ আয়াতে। ২৩:২৩ আয়াতের এই একটি বাক্য একবার বলে ছেড়ে দেওয়া হয়নি। তা বলা হয়েছে, বারবার বলা হয়েছে, সাড়ে নয়শো বছর জুড়ে।"
          },
          {
            "en": "The answer comes in the next two verses (23:24 and 23:25). The chiefs who disbelieved said he was only a man like them who wanted to rise above them, that God would have sent down angels had He wished, and that he was a man possessed. Ibn Kathir explains their closing advice, wait for him a while, as: wait until he dies, and bear with him until you are rid of him. The same opening call stands in 7:59, in 11:25 and 11:26, and in 71:1 to 71:3.",
            "bn": "জবাব আসে পরের দুটি আয়াতে (২৩:২৪ ও ২৩:২৫)। কাফির সর্দারেরা বলল, এ তো তোমাদের মতোই এক মানুষ, তোমাদের উপর বড় হতে চায়। আল্লাহ চাইলে তো ফেরেশতা নামাতেন। আর এ এমন লোক, যাকে পাগলামিতে পেয়েছে। তাদের শেষ পরামর্শ ছিল, কিছুকাল তার ব্যাপারে অপেক্ষা করো। ইবন কাসীর এর ব্যাখ্যা দেন এভাবে: তার মৃত্যু পর্যন্ত অপেক্ষা করো, তার হাত থেকে রেহাই না পাওয়া পর্যন্ত সয়ে যাও। একই প্রথম ডাক আছে ৭:৫৯ আয়াতে, ১১:২৫ ও ১১:২৬ আয়াতে, আর ৭১:১ থেকে ৭১:৩ আয়াতে।"
          },
          {
            "en": "This needs saying plainly. The verse and those after it describe a past people who were called and refused, and what the Qur'an says then befell them. It licenses nothing against any living person or community, and gives no one standing to name a present people as the people of Nuh. What it hands the reader is the sentence itself, and the question at its end, will you not then fear Him, still waiting for an answer.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এই আয়াত আর এর পরের আয়াতগুলো অতীতের একটি জাতির বর্ণনা দেয়, যাদের ডাকা হয়েছিল আর যারা প্রত্যাখ্যান করেছিল, আর কুরআন বলে এরপর তাদের কী হয়েছিল। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের কোনো জাতিকে নূহের জাতি বলে চিহ্নিত করার অধিকারও কাউকে দেয় না। এ আয়াত পাঠকের হাতে তুলে দেয় শুধু বাক্যটি। আর তার শেষের প্রশ্নটি, তবু কি তোমরা তাঁকে ভয় করবে না, এখনো জবাবের অপেক্ষায়।"
          }
        ]
      }
    ]
  },
  "23:26": {
    "sections": [
      {
        "h": {
          "en": "Five Words After the Taunt",
          "bn": "বিদ্রূপের পর পাঁচটি শব্দ"
        },
        "p": [
          {
            "en": "Qala rabbi unsurni bi-ma kadhdhabun: he said, My Lord, help me, because they have denied me. In the Arabic it is five words, and it is everything Nuh (AS) says in this surah between the chiefs' verdict on him and the command to build. The prayer has no preamble and no list of grievances. It names the One addressed, makes a single request, and gives a single reason. Everything the commentators say about the verse hangs on those three parts: the address, the request, the reason.",
            "bn": "কালা রাব্বিনসুরনী বিমা কাযযাবূন: সে বলল, হে আমার রব, আমাকে সাহায্য করুন, কারণ ওরা আমাকে মিথ্যাবাদী বলেছে। আরবিতে মোট পাঁচটি শব্দ। নেতাদের রায় আর নৌকা বানানোর নির্দেশের মাঝখানে এই সূরায় নূহ (আঃ)-এর মুখে এটুকুই কথা। দোয়ার কোনো ভূমিকা নেই, অভিযোগের কোনো ফিরিস্তি নেই। যাঁকে ডাকা হচ্ছে তাঁর নাম, একটিমাত্র আবেদন, আর একটিমাত্র কারণ। তাফসীরকারেরা আয়াতটি নিয়ে যা বলেছেন, সবই এই তিনটি অংশকে ঘিরে: সম্বোধন, আবেদন আর কারণ।"
          },
          {
            "en": "The verse opens with qala, he said, and does not name the speaker; the translation supplies [Noah] in brackets. The name was given three verses earlier, in 23:23, where he is sent to his people, and the passage has not let go of him since. What is new here is the direction of his speech. Until now he has spoken to his people and they have spoken about him. In this verse he stops addressing either, and turns the whole matter over to his Lord.",
            "bn": "আয়াতের শুরু কালা দিয়ে, অর্থাৎ সে বলল। বক্তার নাম এখানে নেই, অনুবাদে বন্ধনীর ভেতরে [নূহ] বসিয়ে দেওয়া হয়েছে। নামটা এসেছে তিনটি আয়াত আগে, ২৩:২৩-এ, যেখানে তাঁকে তাঁর জাতির কাছে পাঠানো হয়। তখন থেকে আলোচনা তাঁকে ঘিরেই চলছে। নতুন যা, তা হলো কথার দিক। এতক্ষণ তিনি কথা বলছিলেন জাতির সঙ্গে, আর জাতি কথা বলছিল তাঁকে নিয়ে। এ আয়াতে তিনি কারও দিকেই আর মুখ ফেরান না। পুরো বিষয়টি তিনি সঁপে দেন তাঁর রবের হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Talked About, Not To",
          "bn": "তাঁকে নয়, তাঁকে নিয়ে কথা"
        },
        "p": [
          {
            "en": "The plea answers what comes just before it. In 23:24 the eminent among those who disbelieved said: This is not but a man like yourselves who wishes to take precedence over you; and if Allah had willed, He would have sent down angels. We have not heard of this among our forefathers. In 23:25 they added: He is not but a man possessed with madness, so wait concerning him for a time. Four charges, then advice: he is ordinary, ambitious, unprecedented and mad, so outlast him.",
            "bn": "এই ফরিয়াদ ঠিক আগের কথাগুলোর জবাব। ২৩:২৪-এ কুফরকারী নেতারা বলেছিল: এ তো তোমাদেরই মতো একজন মানুষ, তোমাদের উপর বড় হতে চায়। আল্লাহ চাইলে ফেরেশতা পাঠাতেন। বাপ-দাদাদের আমলে আমরা এমন কথা শুনিনি। ২৩:২৫-এ তারা যোগ করেছিল: এ এমন এক লোক যাকে পাগলামিতে পেয়েছে, কাজেই কিছুকাল তার ব্যাপারে অপেক্ষা করো। চারটি অভিযোগ, তারপর একটি পরামর্শ। সে সাধারণ মানুষ, ক্ষমতালোভী, তার কথা নজিরবিহীন, আর সে পাগল। কাজেই সময় দাও, সে নিজেই ফুরিয়ে যাবে।"
          },
          {
            "en": "Notice to whom the chiefs speak. A man like yourselves, take precedence over you, wait concerning him: every pronoun turns to the crowd, and Nuh (AS) is discussed in the third person as though he were not present. The verse that follows mirrors that. He does not answer them at all, neither to defend his sanity nor to return the insult. They talked past him to the people; he speaks past them to his Lord. The exchange that began with his call to them ends with his call above them.",
            "bn": "নেতারা কাকে উদ্দেশ করে কথা বলছে, সেটা খেয়াল করার মতো। তোমাদের মতো মানুষ, তোমাদের উপর বড় হতে চায়, তার ব্যাপারে অপেক্ষা করো: প্রতিটি সর্বনাম জনতার দিকে ফেরানো। নূহ (আঃ)-কে নিয়ে কথা হচ্ছে এমনভাবে, যেন তিনি সেখানে নেই। পরের আয়াতে তারই প্রতিচ্ছবি। তিনি তাদের কোনো জবাবই দেন না। নিজের সুস্থতার পক্ষে সাফাই গান না, গালির বদলাও নেন না। তারা তাঁকে ডিঙিয়ে কথা বলেছিল জনতার সঙ্গে। তিনি তাদের ডিঙিয়ে কথা বলেন নিজের রবের সঙ্গে। যে আলাপ শুরু হয়েছিল তাদের প্রতি তাঁর ডাক দিয়ে, তা শেষ হয় তাদের ঊর্ধ্বে আরেক ডাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Kind of Help",
          "bn": "সাহায্যটা কেমন"
        },
        "p": [
          {
            "en": "Unsurni is a request for nasr, help or support, and the commentators do not all spell out its content the same way. At-Tabari reads it as help against: Nuh said, calling on his Lord and seeking His support against his people, rabbi unsurni, that is, against my people. The Muyassar gives the same gloss, help me against my people. Ibn Kathir opens in the same terms, that Nuh called on his Lord seeking His help against his people. On this reading the verse names whom the help is against and leaves its form to Allah.",
            "bn": "উনসুরনী মানে নসর চাওয়া, অর্থাৎ সাহায্য বা সহায়তা। এর ভেতরে ঠিক কী চাওয়া হয়েছে, তাফসীরকারেরা তা একভাবে খুলে বলেননি। তাবারীর পাঠে এটা কারও বিরুদ্ধে সাহায্য। তিনি লেখেন, নূহ তাঁর রবকে ডেকে নিজের জাতির বিরুদ্ধে তাঁর সাহায্য চাইলেন, রাব্বিনসুরনী, মানে আমার জাতির বিরুদ্ধে। মুয়াসসারও একই ব্যাখ্যা দেয়: আমার জাতির বিরুদ্ধে আমাকে সাহায্য করুন। ইবন কাসীরও শুরু করেন একই কথায়, নূহ তাঁর রবকে ডাকলেন, জাতির বিরুদ্ধে সাহায্য চেয়ে। এ পাঠে আয়াত বলে দেয় সাহায্যটা কার বিরুদ্ধে, আর তার ধরন ছেড়ে দেয় আল্লাহর উপর।"
          },
          {
            "en": "Two others name the form. Al-Qurtubi's whole comment on the verse is one line: that is, take retribution on whoever did not obey me and did not listen to my message. Al-Baghawi glosses it as help me by destroying them, for their denial of me. In these two readings nasr is not left open. It is a request for a judgment on those who refused, and al-Qurtubi frames the people concerned by their refusal itself: those who did not obey and did not listen.",
            "bn": "অন্য দুজন সাহায্যের ধরনটাও বলে দেন। এ আয়াতে কুরতুবীর পুরো মন্তব্য একটি লাইন: অর্থাৎ যে আমার আনুগত্য করেনি আর আমার বার্তা শোনেনি, তার থেকে প্রতিশোধ নিন। বাগাভীর ব্যাখ্যা: ওদের ধ্বংস করে আমাকে সাহায্য করুন, কারণ ওরা আমাকে মিথ্যাবাদী বলেছে। এই দুই পাঠে নসর খোলা রাখা হয়নি। এটা প্রত্যাখ্যানকারীদের উপর ফয়সালা চাওয়া। আর কুরতুবী সংশ্লিষ্ট লোকদের পরিচয় দেন তাদের প্রত্যাখ্যান দিয়েই: যারা আনুগত্য করেনি, যারা শোনেনি।"
          },
          {
            "en": "These are two ways of reading one request, and the fetched texts do not set them against each other; none of the five commentators argues with another here. The first group keeps to the word, help against my people. Al-Qurtubi and al-Baghawi say what that help would be. What the help turned out to be is the subject of the next verse, 23:27, where the answer arrives as a command, and this reading leaves it there rather than retell it.",
            "bn": "একই আবেদনের এ দুটি পাঠ। সংগৃহীত লেখাগুলো একটিকে অন্যটির বিপরীতে দাঁড় করায় না। পাঁচজন তাফসীরকারের কেউ এখানে অন্যজনের সঙ্গে তর্ক করেন না। প্রথম দল শব্দের ভেতরেই থাকেন: আমার জাতির বিরুদ্ধে সাহায্য। কুরতুবী আর বাগাভী বলে দেন সে সাহায্য কেমন হবে। সাহায্য শেষ পর্যন্ত কী রূপে এল, সেটা পরের আয়াত ২৩:২৭-এর বিষয়। সেখানে জবাব আসে একটি নির্দেশ হয়ে। এই লেখা সে কাহিনি আবার বলবে না, সেখানেই রেখে দেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Because They Called It False",
          "bn": "কারণ তারা মিথ্যা বলেছিল"
        },
        "p": [
          {
            "en": "Then the reason: bi-ma kadhdhabun. At-Tabari turns the phrase into a noun, bi-takdhibihim iyyaya, by their denial of me, and the Muyassar makes the causal sense explicit with bi-sabab: because of their denial of me. Al-Baghawi has the same, li-takdhibihim iyyaya, for their denial of me. So the ba' at the head of the phrase is read as the ba' of cause. Nuh (AS) does not ask for help on the strength of his own standing or his long service. He asks because of what they did.",
            "bn": "তারপর কারণ: বিমা কাযযাবূন। তাবারী বাক্যাংশটিকে বিশেষ্য করে নেন, বিতাকযীবিহিম ইয়্যায়া, অর্থাৎ আমাকে তাদের মিথ্যা বলার কারণে। মুয়াসসার বিসাবাব শব্দ জুড়ে কারণের অর্থটা স্পষ্ট করে দেয়: আমাকে তাদের মিথ্যা বলার দরুন। বাগাভীতেও একই কথা, লিতাকযীবিহিম ইয়্যায়া, আমাকে মিথ্যা বলার জন্য। তাই বাক্যাংশের শুরুর বা অক্ষরটিকে পড়া হয় কারণ বোঝানোর বা হিসেবে। নূহ (আঃ) নিজের মর্যাদা বা দীর্ঘ খেদমতের জোরে সাহায্য চান না। চান ওরা যা করেছে তার কারণে।"
          },
          {
            "en": "The pronoun is barely visible in the script. Kadhdhabun ends in a nun carrying a kasra, with no ya' written after it; the me of they denied me is carried by that vowel alone. At-Tabari and the Muyassar both restore it in their glosses with iyyaya, me. The object of the denial is the messenger himself, and the verse keeps him in it, quietly, at the very end of the line, so that the last sound of the prayer is the messenger who was refused.",
            "bn": "লেখায় সর্বনামটা প্রায় চোখে পড়ে না। কাযযাবূন শেষ হয়েছে যেরযুক্ত নূন দিয়ে, তার পরে কোনো ইয়া লেখা নেই। ওরা আমাকে মিথ্যা বলেছে, এর আমাকে অংশটা বহন করছে কেবল ওই যের। তাবারী আর মুয়াসসার দুজনেই নিজেদের ব্যাখ্যায় ইয়্যায়া, অর্থাৎ আমাকে, শব্দ দিয়ে সেটা ফিরিয়ে আনেন। মিথ্যা বলা হয়েছে রাসূলকেই, আর আয়াত তাঁকে বাক্যে রেখে দেয় নীরবে, একেবারে শেষ প্রান্তে। দোয়ার শেষ ধ্বনিটি তাই সেই মানুষটির, যাঁকে ফিরিয়ে দেওয়া হয়েছিল।"
          },
          {
            "en": "Yet at-Tabari makes clear the denial was not a private slight. He finishes the gloss: by their denial of me in what I conveyed to them of Your message, and in the oneness of Yours to which I called them. The Muyassar ends on the same point, in what I conveyed to them of Your message. In both, the me who was denied is the bearer of something that is not his. What they rejected was the message and the tawhid; the messenger was denied because he carried them.",
            "bn": "তবু তাবারী স্পষ্ট করে দেন, এ অস্বীকার কোনো ব্যক্তিগত অপমান নয়। ব্যাখ্যাটা তিনি শেষ করেন এভাবে: আপনার যে রিসালাত আমি তাদের কাছে পৌঁছে দিয়েছি, আর আপনার যে তাওহীদের দিকে তাদের ডেকেছি, তাতে আমাকে মিথ্যা বলার কারণে। মুয়াসসারও শেষ করে একই কথায়: আপনার রিসালাতের যা আমি পৌঁছে দিয়েছি, তাতে। দুই ব্যাখ্যাতেই যাঁকে মিথ্যা বলা হলো, তিনি এমন কিছুর বাহক যা তাঁর নিজের নয়। তারা আসলে ফিরিয়ে দিয়েছিল বার্তা আর তাওহীদকে। রাসূলকে মিথ্যা বলা হয়েছিল, কারণ তিনি সেগুলো বহন করছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Only After It Ran Long",
          "bn": "দীর্ঘ পথ পেরোনোর পরে"
        },
        "p": [
          {
            "en": "Two commentators place the prayer in time, and both put it late. At-Tabari says Nuh spoke it lamma tala amruhu wa amruhum, when his affair and theirs had gone on long, and when they had persisted in their error. As-Sa'di opens his comment with the moment Nuh saw that his calling brought them nothing but flight. Neither describes a first reaction to an insult. Both describe the end of a long road, reached only after the calling had been given every chance.",
            "bn": "দুজন তাফসীরকার দোয়াটিকে সময়ের মধ্যে বসান, আর দুজনেই বসান অনেক পরে। তাবারী বলেন, নূহ এ কথা বলেছিলেন লাম্মা তালা আমরুহু ওয়া আমরুহুম, যখন তাঁর আর তাদের ব্যাপারটা দীর্ঘ হয়ে গেল, আর তারা নিজেদের গোমরাহিতে অটল রইল। সা'দী শুরু করেন সেই মুহূর্ত থেকে, যখন নূহ দেখলেন, তাঁর ডাক তাদের পালিয়ে যাওয়া ছাড়া আর কিছু বাড়ায় না। কেউই অপমানের তাৎক্ষণিক প্রতিক্রিয়ার কথা বলেন না। দুজনেই বলেন দীর্ঘ পথের শেষ প্রান্তের কথা, যেখানে পৌঁছানো গেছে দাওয়াতকে সব সুযোগ দেওয়ার পর।"
          },
          {
            "en": "As-Sa'di's wording, that the call added nothing to them but flight, is close to Nuh's own account in 71:6: but my invitation increased them not except in flight. How long that calling lasted is the subject of 23:23, and this reading does not repeat it. The point here is only its order. In the surah, the chiefs' verdict comes in 23:24 and 23:25, and the plea in 23:26; in the commentaries, the plea comes when the long road had already been walked.",
            "bn": "সা'দীর ভাষা, ডাক তাদের পালানো ছাড়া কিছু বাড়ায়নি, ৭১:৬-এ নূহ (আঃ)-এর নিজের বয়ানের খুব কাছাকাছি: কিন্তু আমার ডাক কেবল তাদের পলায়নই বাড়িয়েছে। সে দাওয়াত কতকাল চলেছিল, তা ২৩:২৩-এর আলোচ্য বিষয়, এখানে তার পুনরাবৃত্তি হবে না। এখানে কথা কেবল ক্রমের। সূরায় নেতাদের রায় আসে ২৩:২৪ ও ২৩:২৫-এ, আর ফরিয়াদ আসে ২৩:২৬-এ। তাফসীরে ফরিয়াদ আসে তখন, যখন দীর্ঘ পথ পেরোনো হয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Anger on His Lord's Behalf",
          "bn": "রবের জন্যই রাগ"
        },
        "p": [
          {
            "en": "As-Sa'di names the motive. Nuh sought his Lord's help against them ghadaban lillah, in anger for Allah's sake, because they had squandered His command and denied His messenger. The order of his two reasons matters: Allah's command comes first, His messenger second, and Nuh's own feelings do not appear at all. On this reading the anger in the plea is not the hurt of a man insulted in public. It is the anger of a servant who has watched his Lord's command treated as worthless.",
            "bn": "সা'দী উদ্দেশ্যটার নাম বলেন। নূহ (আঃ) তাদের বিরুদ্ধে রবের সাহায্য চেয়েছিলেন গাদাবান লিল্লাহ, আল্লাহর জন্য রাগ করে, কারণ তারা তাঁর আদেশ নষ্ট করেছিল আর তাঁর রাসূলকে মিথ্যা বলেছিল। দুটি কারণের ক্রমটা লক্ষণীয়। আগে আল্লাহর আদেশ, তারপর তাঁর রাসূল। নূহ (আঃ)-এর নিজের অনুভূতির কথা সেখানে আসেই না। এ পাঠ অনুযায়ী ফরিয়াদের রাগ প্রকাশ্যে অপমানিত কোনো মানুষের ক্ষোভ নয়। এ সেই বান্দার রাগ, যে দেখেছে তার রবের আদেশকে মূল্যহীন বলে ছুড়ে ফেলা হচ্ছে।"
          },
          {
            "en": "As-Sa'di then sets beside this verse Nuh's longer prayer recorded in 71:26 and 71:27, and closes with 37:75, where Allah says that Nuh called on Him, and adds: how excellent are We as responders. He offers no further comment. Read in his order, the plea of 23:26 stands with Nuh's other recorded prayers, and the Qur'an's own verdict on that calling is praise of the Responder, not blame of the caller.",
            "bn": "এরপর সা'দী এ আয়াতের পাশে রাখেন ৭১:২৬ ও ৭১:২৭-এ বর্ণিত নূহ (আঃ)-এর দীর্ঘতর দোয়া। শেষ করেন ৩৭:৭৫ দিয়ে, যেখানে আল্লাহ বলেন নূহ তাঁকে ডেকেছিল, আর যোগ করেন: আমি কতই না উত্তম সাড়াদাতা। এর বেশি মন্তব্য তিনি করেন না। তাঁর সাজানো ক্রমে পড়লে ২৩:২৬-এর ফরিয়াদ নূহ (আঃ)-এর অন্যান্য বর্ণিত দোয়ার সারিতেই দাঁড়ায়। আর সেই ডাকের ব্যাপারে কুরআনের নিজের রায় হলো সাড়াদাতার প্রশংসা, ডাকদাতার নিন্দা নয়।"
          },
          {
            "en": "Ibn Kathir makes a pairing of his own. He sets this verse beside 54:10, where Nuh called on his Lord saying that he was overcome and asked Him to help, and then adds, and here he said: My Lord, help me, because they have denied me. He draws no lesson from the pairing beyond placing the two side by side. The Qur'an gives another of his pleas in 26:117 and 26:118, and it too begins with the denial: my people have denied me.",
            "bn": "ইবন কাসীর নিজের মতো করে আরেকটি জোড়া বাঁধেন। এ আয়াতকে তিনি রাখেন ৫৪:১০-এর পাশে, যেখানে নূহ তাঁর রবকে ডেকে বলেছিলেন যে তিনি পরাস্ত, আর তাঁর সাহায্য চেয়েছিলেন। তারপর যোগ করেন: আর এখানে তিনি বললেন, হে আমার রব, আমাকে সাহায্য করুন, কারণ ওরা আমাকে মিথ্যাবাদী বলেছে। দুটিকে পাশাপাশি রাখার বাইরে তিনি আর কোনো শিক্ষা টানেন না। ২৬:১১৭ ও ২৬:১১৮-এ কুরআন তাঁর আরেকটি ফরিয়াদ উল্লেখ করেছে। সেটিও শুরু হয় মিথ্যা বলার কথা দিয়ে: আমার জাতি আমাকে মিথ্যাবাদী বলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Line, Thirteen Verses On",
          "bn": "তেরো আয়াত পরে একই বাক্য"
        },
        "p": [
          {
            "en": "The surah does not let this prayer stand alone. In 23:39 the messenger sent to the next generation says exactly the same words, qala rabbi unsurni bi-ma kadhdhabun, letter for letter. That passage has its own reading, and this one only notes the echo: a second people refuse a second messenger, and the plea comes back unchanged. Lut (AS) asks for help with the same verb in 29:30, against the corrupting people, so the request is one the Qur'an gives to more than one prophet.",
            "bn": "সূরা এই দোয়াকে একা দাঁড় করিয়ে রাখে না। ২৩:৩৯-এ পরের প্রজন্মের কাছে পাঠানো রাসূল হুবহু একই কথা বলেন, কালা রাব্বিনসুরনী বিমা কাযযাবূন, অক্ষরে অক্ষরে। সে অংশের আলোচনা আলাদা। এখানে শুধু প্রতিধ্বনিটুকু লক্ষ করার বিষয়। দ্বিতীয় এক জাতি দ্বিতীয় এক রাসূলকে ফিরিয়ে দেয়, আর ফরিয়াদ ফিরে আসে অবিকল। লূত (আঃ)-ও ২৯:৩০-এ একই ক্রিয়া দিয়ে সাহায্য চান, ফাসাদকারী জাতির বিরুদ্ধে। কাজেই এই আবেদন কুরআন একাধিক নবীর মুখে দিয়েছে।"
          },
          {
            "en": "Elsewhere the Qur'an reports the answer to Nuh's calling in the plea's own vocabulary. In 21:77 Allah says: and We aided him against the people who denied Our signs. Wa-nasarnahu takes up the root of unsurni, and kadhdhabu takes up kadhdhabun, except that the denial is now named as a denial of Our signs. The help he asked for came, and the denial he complained of was counted as a denial of Allah's signs. The verses that follow, 23:27 to 23:29, carry that story on, and are read in their own place.",
            "bn": "অন্য জায়গায় কুরআন নূহ (আঃ)-এর ডাকের জবাব দিয়েছে ফরিয়াদের নিজের শব্দভাণ্ডারেই। ২১:৭৭-এ আল্লাহ বলেন: আর যারা আমার নিদর্শনকে মিথ্যা বলেছিল, সেই জাতির বিরুদ্ধে আমি তাকে সাহায্য করেছিলাম। ওয়া নাসারনাহু এসেছে উনসুরনীর ধাতু থেকে, আর কাযযাবূ এসেছে কাযযাবূনের ধাতু থেকে। পার্থক্য এটুকু, অস্বীকারকে এখন বলা হচ্ছে আমার নিদর্শনকে মিথ্যা বলা। যে সাহায্য তিনি চেয়েছিলেন, তা এসেছিল। আর যে মিথ্যা বলার অভিযোগ তিনি করেছিলেন, তা গণ্য হয়েছিল আল্লাহর নিদর্শন অস্বীকার হিসেবে। এর পরের আয়াতগুলো, ২৩:২৭ থেকে ২৩:২৯, সে কাহিনি এগিয়ে নেয়। সেগুলোর আলোচনা নিজ নিজ জায়গায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prophet's Plea, Not Ours",
          "bn": "নবীর ফরিয়াদ, আমাদের নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: one prophet, after a long calling, asking his Lord for help against the people of his own time who had denied him. It is not impatience and not a lapse; the commentators place it after long persistence, as-Sa'di calls it anger for Allah's sake, and the Qur'an answers it. Nor is it a formula handed to us. It licenses nothing against any living person or community, and no one today stands where Nuh (AS) stood, with knowledge from revelation of whom a people were.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, তা-ই বর্ণনা করে: একজন নবী, দীর্ঘ দাওয়াতের পর, নিজের যুগের যে জাতি তাঁকে মিথ্যাবাদী বলেছিল তাদের বিরুদ্ধে রবের কাছে সাহায্য চাইছেন। এটা অধৈর্য নয়, কোনো বিচ্যুতিও নয়। তাফসীরকারেরা একে বসান দীর্ঘ অধ্যবসায়ের পরে, সা'দী একে বলেন আল্লাহর জন্য রাগ, আর কুরআন এর জবাব দিয়েছে। আবার এটা আমাদের হাতে তুলে দেওয়া কোনো মন্ত্রও নয়। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। নূহ (আঃ) যেখানে দাঁড়িয়ে ছিলেন, ওহীর জ্ঞান নিয়ে, আজ কেউ সেখানে দাঁড়িয়ে নেই।"
          },
          {
            "en": "So the verse is not a curse to borrow for a rival, a neighbour, another nation or another group of Muslims, however sure we are that they refused something true. Their state is known to Allah, and the condemned people of Nuh are a case He has closed and reported. None of the commentaries fetched for this verse attaches a hadith to it, and this reading quotes none. What the verse preserves is a prophet's words to his Lord, kept for us to understand, not to repeat over others.",
            "bn": "তাই প্রতিপক্ষ, প্রতিবেশী, অন্য কোনো জাতি বা মুসলিমদের অন্য কোনো দলের উপর ছোড়ার জন্য ধার করা বদদোয়া এ আয়াত নয়, তারা সত্য কিছু ফিরিয়ে দিয়েছে বলে আমরা যত নিশ্চিতই হই। তাদের অবস্থা আল্লাহ জানেন। নূহ (আঃ)-এর ধ্বংসপ্রাপ্ত জাতি এমন এক মামলা, যার নিষ্পত্তি তিনি করেছেন এবং যার খবর তিনি দিয়েছেন। এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, আর এই লেখাও কোনো হাদীস উদ্ধৃত করছে না। আয়াতটি সংরক্ষণ করেছে রবের কাছে একজন নবীর কথা, যা আমাদের বোঝার জন্য, অন্যের উপর আওড়ানোর জন্য নয়।"
          },
          {
            "en": "What the verse can hand a reader is narrower and harder. When we are refused for something true, Nuh's way runs past the people who mocked and straight to the Lord who sent the truth. He did not answer the charge of madness with an insult, and he did not take the matter into his own hands. He named the denial for what it was and laid it before Allah. Most of us will never have a prophet's errand. All of us can choose where to carry a wrong done for the truth's sake.",
            "bn": "পাঠকের হাতে এ আয়াত যা তুলে দিতে পারে, তা এর চেয়ে সরু, আর কঠিনও। সত্য কথার জন্য যখন আমাদের ফিরিয়ে দেওয়া হয়, নূহ (আঃ)-এর পথ ঠাট্টাকারীদের পাশ কাটিয়ে সোজা যায় সেই রবের কাছে, যিনি সত্য পাঠিয়েছেন। পাগল বলার জবাবে তিনি গালি দেননি, নিজের হাতে বিচারও তুলে নেননি। অস্বীকারকে তিনি তার আসল নামে ডেকেছেন, আর তা আল্লাহর সামনে রেখেছেন। আমাদের বেশিরভাগের কাঁধে কখনো নবীর দায়িত্ব আসবে না। কিন্তু সত্যের খাতিরে পাওয়া কষ্ট কোথায় নিয়ে যাব, সে বাছাই আমাদের সবার হাতে।"
          }
        ]
      }
    ]
  },
  "23:27": {
    "sections": [
      {
        "h": {
          "en": "Answered With A Command",
          "bn": "উত্তর এলো নির্দেশ হয়ে"
        },
        "p": [
          {
            "en": "The verse just before this one is a prayer: My Lord, help me, for they have denied me (23:26). Ibn Kathir sets it beside Nuh's cry elsewhere, that he was overcome and asked for help (54:10), and then shows what the help turned out to be. God did not strike them down on the spot. He answered, So We revealed to him: build the ship. as-Sa'di reads the ship as a means and a cause of rescue, put in place before destruction's causes arrived. The plea for victory was granted, but granted as a long task laid on the one who prayed.",
            "bn": "এর ঠিক আগের আয়াতটি একটি দোয়া: হে আমার রব, আমাকে সাহায্য করুন, কারণ তারা আমাকে মিথ্যাবাদী বলছে (২৩:২৬)। ইবন কাসীর এর পাশে রাখেন অন্য জায়গায় বর্ণিত নূহ (আঃ)-এর সেই আর্তি, যেখানে তিনি পরাভূত হয়ে সাহায্য চান (৫৪:১০)। তারপর তিনি দেখান, সাহায্যটা আসলে কী রূপে এল। আল্লাহ তাদের তখনই ধ্বংস করে দেননি। তিনি জবাব দিলেন: অতঃপর আমি তার কাছে ওহি পাঠালাম, নৌকা বানাও। সা'দী নৌকাটিকে দেখেন উদ্ধারের উপায় ও উপকরণ হিসেবে, যা ধ্বংসের কারণগুলো আসার আগেই প্রস্তুত করে রাখা হলো। বিজয়ের দোয়া কবুল হলো, তবে কবুল হলো দীর্ঘ এক কাজ হয়ে, আর সে কাজের ভার পড়ল দোয়াকারীর নিজের কাঁধেই।"
          },
          {
            "en": "al-Qurtubi glosses the opening words, So We revealed to him, as We sent down messengers to him from the sky carrying the instruction to build. The command itself is bare and practical: make the ship. There is no argument here, no further debate with the eminent men who had mocked him. The season for reasoning had closed with his prayer; now came obedience with tools in hand. A prophet who had preached across a very long lifetime was told to stop speaking and start building, and the surah moves with him from the pulpit to the timber, from the word urged to the work commanded.",
            "bn": "কুরতুবী শুরুর কথাটা, 'আমি তার কাছে ওহি পাঠালাম', ব্যাখ্যা করেন এভাবে: আমি আসমান থেকে তার কাছে দূত পাঠালাম, যারা বানানোর নির্দেশ নিয়ে এল। নির্দেশটা একেবারে সাদাসিধা আর কাজের: নৌকা বানাও। এখানে কোনো যুক্তিতর্ক নেই, যে সর্দাররা তাঁকে ঠাট্টা করেছিল তাদের সঙ্গে আর কোনো বিতর্কও নেই। যুক্তি দেওয়ার পালা তাঁর দোয়ার সঙ্গেই শেষ। এবার হাতিয়ার হাতে আনুগত্যের পালা। যে নবী সুদীর্ঘ জীবন ধরে দাওয়াত দিয়ে গেছেন, তাঁকে বলা হলো কথা থামিয়ে কাজ শুরু করতে। সূরাটিও তাঁর সঙ্গে মিম্বার ছেড়ে কাঠের কাছে আসে, তাগিদের কথা থেকে হুকুম করা কাজে।"
          }
        ]
      },
      {
        "h": {
          "en": "Beneath His Watching Eyes",
          "bn": "তাঁর দৃষ্টির নিচে"
        },
        "p": [
          {
            "en": "bi-a'yunina, under Our eyes. at-Tabari reads this as under Our sight and in Our view, that the building went forward exactly where God was watching. as-Sa'di joins the watching to protection: by Our command and Our help, and you are in Our safekeeping and Our care, so that We see you and We hear you. al-Muyassar says the same, that Nuh was in God's guarding and shelter. The eye here is the eye of a guardian, not of a distant onlooker. Nuh worked out in the open, exposed to the ridicule of his people, yet screened the whole time by the attention of his Lord.",
            "bn": "বিআ'ইউনিনা, আমার দৃষ্টির সামনে। তাবারী এর অর্থ করেন আমার নজরের নিচে ও আমার দেখার মধ্যে, অর্থাৎ ঠিক যেখানে আল্লাহ দেখছিলেন সেখানেই কাজটা এগিয়ে চলল। সা'দী এই দেখাকে জুড়ে দেন হেফাজতের সঙ্গে: আমার নির্দেশে ও আমার সাহায্যে, আর তুমি আমার নিরাপত্তা ও তত্ত্বাবধানে আছ, এমনভাবে যে আমি তোমাকে দেখি ও তোমার কথা শুনি। মুয়াসসারও একই কথা বলেন, নূহ (আঃ) ছিলেন আল্লাহর পাহারা ও আশ্রয়ে। এখানকার চোখ অভিভাবকের চোখ, দূরের কোনো দর্শকের নয়। নূহ (আঃ) খোলা জায়গায় কাজ করে গেলেন, জাতির ঠাট্টার সামনে উন্মুক্ত হয়ে, তবু গোটা সময়টা রবের দৃষ্টি তাঁকে আড়াল করে রাখল।"
          },
          {
            "en": "The phrase names a divine attribute, and the commentators handle it as one, affirmed in the way that suits God. al-Muyassar notes that the verse establishes the attribute of the eye for God, as befits His majesty, without likening Him to His creation and without asking how. That is as far as the reflection needs to travel. For the servant being addressed, the practical weight is plain enough: whatever the crowd saw, a mocked old man wasting good wood on dry land, God saw a servant obeying, and He saw every single plank set into place. To labour beneath such eyes is to never once build alone.",
            "bn": "এই কথাটি আল্লাহর এক গুণের নাম নেয়, আর তাফসীরকারেরা একে গুণ হিসেবেই ধরেন, আল্লাহর জন্য যেভাবে শোভা পায় সেভাবে সাব্যস্ত করে। মুয়াসসার বলেন, আয়াতটি আল্লাহর জন্য চোখের গুণ প্রমাণ করে, তাঁর শানের উপযোগীভাবে, সৃষ্টির সঙ্গে তুলনা ছাড়া আর কীভাবে তা না জিজ্ঞেস করে। ভাবনাকে এর বেশি দূর নিতে হয় না। যাঁকে সম্বোধন করা হচ্ছে, তাঁর জন্য কাজের দিকটা যথেষ্ট স্পষ্ট। ভিড় যা দেখেছিল, এক ঠাট্টার পাত্র বুড়ো শুকনো জমিতে ভালো কাঠ নষ্ট করছে, আল্লাহ সেখানে দেখলেন এক আজ্ঞাবহ বান্দা, আর দেখলেন বসানো প্রতিটি তক্তা। এমন দৃষ্টির নিচে খাটা মানে একটিবারও একা না বানানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Taught The Very Making",
          "bn": "বানানোর কৌশলও শেখানো"
        },
        "p": [
          {
            "en": "The command adds wa-wahyina, and by Our revelation. at-Tabari explains this clause as and by Our teaching you how to make it. The ship was not left to Nuh's own invention. Its design came down as revelation, plank and measure and shape, the same way the message itself had come down to him. al-Muyassar reads the words as by Our command to you and by Our aid. So the ark was in truth built twice over by revelation: revelation ordered the work into being, and revelation taught the craft that carried it out. The prophet supplied the labouring hands; every scrap of the knowledge was given to him.",
            "bn": "নির্দেশে যোগ হয় ওয়াওয়াহইনা, আমার ওহি অনুযায়ী। তাবারী এ অংশের ব্যাখ্যা করেন: আর আমি তোমাকে যেভাবে বানাতে শিখিয়ে দিই সেভাবে। নৌকাটি নূহ (আঃ)-এর নিজের উদ্ভাবনের উপর ছেড়ে দেওয়া হয়নি। এর নকশা নেমে এল ওহি হয়ে, তক্তা, মাপ আর গড়ন সবই, ঠিক যেভাবে বাণীটাও তাঁর কাছে নেমে এসেছিল। মুয়াসসার কথাগুলোর অর্থ করেন: আমার নির্দেশে ও আমার সাহায্যে। তাই আসলে নৌকাটি দুই দিক থেকেই ওহির গড়া: ওহি কাজটার হুকুম দিল, আবার ওহিই শেখাল কাজটা করার কৌশল। নবী দিলেন খাটুনির দুই হাত; জ্ঞানের প্রতিটি কণা তাঁকে দান করা হয়েছিল।"
          },
          {
            "en": "His people had already dismissed him as a man seized by madness, someone to wait out for a while (23:25). Now that same man measures timber to a plan he could never have reasoned his own way to. Obedience of this kind asks a person to act on an instruction whose sense will only appear later. Nuh could not yet see the flood; he could see only the wood in his hands and the command still ringing in his ear. The believer often builds exactly like this, doing the next commanded thing faithfully without yet seeing the water that will one day make full sense of it.",
            "bn": "তাঁর জাতি ততক্ষণে তাঁকে পাগলামিতে পাওয়া লোক বলে উড়িয়ে দিয়েছে, এমন কেউ যাকে কিছুকাল সময় দিয়ে দেখা যায় (২৩:২৫)। এখন সেই একই মানুষ কাঠ মাপছেন এমন এক নকশায়, যা নিজের বুদ্ধিতে তিনি কখনোই বের করতে পারতেন না। এমন আনুগত্য মানুষকে বলে এমন এক নির্দেশে কাজ করতে, যার অর্থ ধরা পড়বে অনেক পরে। নূহ (আঃ) তখনো বন্যা দেখতে পাননি। তিনি দেখছিলেন কেবল হাতের কাঠ আর কানে বেজে চলা হুকুমটা। মুমিন প্রায়ই ঠিক এভাবেই গড়ে তোলে, পরবর্তী আদিষ্ট কাজটা বিশ্বস্তভাবে করে যায়, যে পানি একদিন সবকিছুর মানে খুলে দেবে তা এখনো না দেখেই।"
          }
        ]
      },
      {
        "h": {
          "en": "When The Oven Gushed",
          "bn": "উনুন যখন উথলে উঠল"
        },
        "p": [
          {
            "en": "fa-idha ja'a amruna wa fara al-tannur: and when Our command comes and the oven gushes forth. This was to be the signal. al-Muyassar explains that when water burst upward with force from the tannur, and the deluge began, that very gushing was the sign that the punishment had come. The building had a fixed trigger. Nuh was not to launch when he himself judged the moment ripe, but to wait for a mark he did not control, an ordinary object doing an entirely impossible thing. What that object actually was, the commentators do not settle among themselves.",
            "bn": "ফাইযা জাআ আমরুনা ওয়াফারাত তান্নূর: অতঃপর যখন আমার নির্দেশ আসবে আর উনুন উথলে উঠবে। এটাই হবে নিশানা। মুয়াসসার বলেন, যখন তান্নূর থেকে সজোরে পানি উপরে ফেটে বেরোবে আর প্লাবন শুরু হবে, সেই উথলে ওঠাই হবে শাস্তি এসে পড়ার চিহ্ন। কাজটার সঙ্গে বাঁধা ছিল একটা নির্দিষ্ট সংকেত। নূহ (আঃ) নিজে সময় ঠিক মনে করলেই ভাসাবেন না, বরং অপেক্ষা করবেন এমন এক চিহ্নের, যা তাঁর হাতে নেই, এক সাধারণ জিনিস সম্পূর্ণ অসম্ভব একটা কাজ করছে। সেই জিনিসটা আসলে কী, তাফসীরকারেরা নিজেদের মধ্যে তা মিটিয়ে ফেলতে পারেননি।"
          },
          {
            "en": "Ma'arif al-Qur'an lays the readings out. The word tannur means an oven used for baking flat, round bread, and it is also used for the whole earth. Some held that it was a particular oven in the mosque at Kufah; others placed it somewhere in Syria. The account that boiling water rising from the oven would be the signal, Ma'arif traces to Mazhari. So a plain reading keeps the word strictly literal, a baking oven from which water strangely welled up, while a broader sense stretches it to the surface of the earth itself breaking open from below.",
            "bn": "মাআরিফুল কুরআন পাঠভেদগুলো সাজিয়ে দেয়। তান্নূর শব্দের অর্থ চ্যাপ্টা গোল রুটি সেঁকার উনুন, আবার গোটা জমিন বোঝাতেও এটি ব্যবহৃত হয়। কেউ বলেছেন এটি ছিল কূফার মসজিদের এক নির্দিষ্ট উনুন, আর কেউ একে রেখেছেন সিরিয়ার কোথাও। উনুন থেকে ফুটন্ত পানি ওঠাই হবে সংকেত, এই বর্ণনাটি মাআরিফ টেনে আনে মাযহারী থেকে। তাই এক ধারার পাঠ শব্দটিকে একেবারে আক্ষরিক রাখে, এমন এক উনুন যা থেকে আশ্চর্যভাবে পানি উথলে উঠল, আর আরেক ধারা একে ছড়িয়ে দেয় গোটা জমিনের বুক ফেটে ওঠা পর্যন্ত।"
          },
          {
            "en": "as-Sa'di takes the wider sense: the earth gushed and burst into springs, reaching even the place of fire, which by every habit is the last spot to stand near water. at-Tabari records that the commentators before him already differed over the manner of the oven's gushing, and, rather than repeat the whole debate in this place, he says he has settled the point with its evidence elsewhere. The verse itself leaves the sign undefined. Its force does not rest at all on which oven or which town, but rests entirely on this: God can make the driest thing on earth the first thing to pour.",
            "bn": "সা'দী নেন ব্যাপক অর্থটা: জমিন উথলে উঠল আর ঝর্ণা হয়ে ফেটে বেরোল, এমনকি আগুনের জায়গা পর্যন্ত পৌঁছাল, যা সব অভ্যাসমতে পানির কাছে থাকার সবচেয়ে অসম্ভব জায়গা। তাবারী লিখে রাখেন যে তাঁর আগের তাফসীরকারেরাও উনুন উথলানোর ধরন নিয়ে মতভেদ করেছেন, আর গোটা বিতর্কটা এখানে না তুলে তিনি বলেন, প্রমাণসহ বিষয়টা তিনি অন্যত্র মীমাংসা করে এসেছেন। আয়াতটি নিজে নিশানাটাকে অনির্দিষ্ট রেখে দেয়। এর জোর মোটেও কোন উনুন বা কোন শহর তার উপর নির্ভর করে না, নির্ভর করে পুরোপুরি এর উপর: আল্লাহ জমিনের সবচেয়ে শুকনো জিনিসটাকেই প্রথম উপচে পড়া জিনিস বানিয়ে দিতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Enter Two Of Each",
          "bn": "প্রত্যেকের জোড়া তুলে নাও"
        },
        "p": [
          {
            "en": "fasluk fiha, then put into it. at-Tabari, al-Baghawi and al-Qurtubi all gloss the verb as adkhil, cause to enter, from a root used for making one thing pass into another. Into the ship were to go min kullin zawjayni-thnayn, of every kind a mated pair. Ibn Kathir reads this as a male and a female of every species of animal, and of plants and fruits besides. as-Sa'di draws out the wisdom in it: a breeding stock of every genus was to be preserved, so that the life God had willed for the earth could carry on past the flood and not end with it.",
            "bn": "ফাসলুক ফীহা, অতঃপর ওতে তুলে নাও। তাবারী, বাগাভী আর কুরতুবী সবাই ক্রিয়াটির অর্থ করেন আদখিল, প্রবেশ করাও, এমন এক ধাতু থেকে যা এক জিনিসকে আরেক জিনিসে ঢোকানো বোঝায়। নৌকায় উঠবে মিন কুল্লিন যাওজাইনিসনাইন, প্রত্যেক প্রকারের এক জোড়া। ইবন কাসীর এর অর্থ করেন প্রতিটি প্রাণী-প্রজাতির একটি নর ও একটি মাদি, আর সেই সঙ্গে গাছপালা ও ফলমূলও। সা'দী এর ভেতরের হিকমতটা টেনে বের করেন: প্রতিটি জাতের বংশবীজ রক্ষা করা হবে, যেন আল্লাহ জমিনের জন্য যে জীবন চেয়েছেন তা বন্যা পেরিয়ে চলতে থাকে, ওখানেই শেষ না হয়ে যায়।"
          },
          {
            "en": "al-Qurtubi notes a variant reading right here: Hafs recites min kullin with tanwin, while the others read it as a construct phrase. He also passes on a view from al-Hasan that Nuh carried aboard only creatures that give birth or lay eggs; as for gnats, flies and worms, he took none of them at all, for these later emerged from the mud on their own. Whether one follows that view or not, the picture drawn is of a careful, ordered loading. Even the rescue itself was measured out, not a panicked scramble up the ramp but obedience carefully counted.",
            "bn": "কুরতুবী ঠিক এখানেই একটা পাঠভেদ উল্লেখ করেন: হাফস মিন কুল্লিন পড়েন তানভীন দিয়ে, আর অন্যরা পড়েন ইদাফত হিসেবে। তিনি হাসান থেকে একটা মতও তুলে আনেন যে, নূহ (আঃ) নৌকায় কেবল সেসব প্রাণী তুলেছিলেন যারা বাচ্চা দেয় বা ডিম পাড়ে। আর মশা, মাছি ও পোকার কিছুই তিনি নেননি, কারণ এগুলো পরে কাদা থেকেই বেরিয়ে এসেছিল। ওই মত কেউ মানুক বা না মানুক, যে ছবিটা ফুটে ওঠে তা এক যত্নশীল, সাজানো তোলাতুলি। উদ্ধারটা পর্যন্ত মেপে মেপে হলো, হুড়মুড় করে সিঁড়ি বেয়ে ওঠা নয়, বরং হিসেব করে করা আনুগত্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Except One He Loved",
          "bn": "প্রিয় একজন বাদ পড়ল"
        },
        "p": [
          {
            "en": "And your family, the command goes on, except him against whom the word has already gone forth. Ibn Kathir explains: except the one for whom God's decree of destruction had preceded, meaning the household members who did not believe, such as his son and his wife, and God knows best. al-Muyassar names the same two, the wife and the son who earned the punishment by disbelief. at-Tabari identifies that son as the one who drowned. al-Baghawi keeps the bare sense: the one against whom the ruling of destruction had gone before. Family bond did not carry a person into the ark; faith did.",
            "bn": "নির্দেশ চলতে থাকে: আর তোমার পরিবারকেও, তবে তাদের বাদে যাদের ব্যাপারে আগেই কথা চূড়ান্ত হয়ে গেছে। ইবন কাসীর ব্যাখ্যা করেন: মানে, যাদের ধ্বংসের ফয়সালা আল্লাহ আগেই করে রেখেছেন, অর্থাৎ পরিবারের যারা ঈমান আনেনি, যেমন তাঁর ছেলে ও তাঁর স্ত্রী; আর আল্লাহই ভালো জানেন। মুয়াসসারও এই দুজনের কথাই বলে: স্ত্রী, আর সেই ছেলে, যে কুফরির কারণে শাস্তির যোগ্য হয়েছিল। তাবারী জানান, এই ছেলেই ডুবে মরেছিল। বাগাভী শুধু মূল অর্থটুকু রাখেন: যার ধ্বংসের হুকুম আগেই হয়ে গিয়েছিল। রক্তের বাঁধন কাউকে নৌকায় তোলেনি, তুলেছিল ঈমান।"
          },
          {
            "en": "Ibn Kathir notes that the fuller account of all this stands in Surah Hud, and there Nuh calls out to that very son and quotes to him the words, Embark with us in the name of God (11:41). The point to hold with real care is this: the verse states plainly that a member of the prophet's own household was among the lost, and it never once lays a fault at the prophet's door for it. A messenger of God preached, warned and grieved; the choice that condemned his son belonged to the son alone. Closeness to a righteous man saves no soul who turns from the truth he carries.",
            "bn": "ইবন কাসীর বলেন, এ ঘটনার পুরো বিবরণ আছে সূরা হূদে। সেখানে নূহ (আঃ) সেই ছেলেকেই ডেকে বলেন, আল্লাহর নামে আমাদের সঙ্গে উঠে এসো (১১:৪১)। এখানে একটা কথা খুব যত্ন করে বুঝতে হবে। আয়াতটি সাফ বলে দেয়, নবীর নিজের ঘরের একজন ধ্বংস হওয়াদের দলে ছিল, অথচ এর জন্য নবীর উপর একবারও কোনো দোষ চাপায় না। আল্লাহর রাসূল দাওয়াত দিয়েছেন, সতর্ক করেছেন, ব্যথিত হয়েছেন। ছেলেকে যে সিদ্ধান্ত ধ্বংসে টেনে নিল, তা ছিল একান্তই ছেলের নিজের। কোনো নেককার মানুষের কাছের লোক হলেই কেউ বাঁচে না, যদি সে তাঁর আনা সত্য থেকে মুখ ফিরিয়ে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Pleading For Wrongdoers",
          "bn": "জালিমদের জন্য আবেদন নয়"
        },
        "p": [
          {
            "en": "wa la tukhatibni fi alladhina zalamu: and do not address Me concerning those who have wronged; they are to be drowned. Ibn Kathir reads it as a guard on Nuh's own tenderness: when you see the mighty rain fall, let no pity for your people, and no hope of delaying them so they might believe, take hold of you, for I have decreed their drowning upon their disbelief and tyranny. at-Tabari puts it flatly: do not ask Me to save those who denied God. as-Sa'di adds that the decree stood sealed by God's will and measure, and a sealed decree is not to be argued with.",
            "bn": "ওয়ালা তুখাতিবনী ফিল্লাযীনা যালামূ: আর যারা জুলুম করেছে, তাদের ব্যাপারে আমার সঙ্গে কোনো কথা বলো না; তারা ডুববেই। ইবন কাসীরের পাঠে এটি নূহ (আঃ)-এর নিজের কোমল মনের উপর একটা পাহারা: প্রবল বৃষ্টি নামতে দেখলে জাতির প্রতি মায়া যেন তোমাকে পেয়ে না বসে, আর একটু সময় পেলে হয়তো ঈমান আনবে, এই আশাও যেন না জাগে। কারণ তাদের কুফর আর সীমালঙ্ঘনের জন্যই আমি তাদের ডুবিয়ে দেওয়ার ফয়সালা করে ফেলেছি। তাবারী কথাটা সোজাসুজি বলেন: যারা আল্লাহকে অস্বীকার করেছে, তাদের বাঁচাতে আমাকে অনুরোধ কোরো না। সা'দী যোগ করেন, আল্লাহর ইচ্ছা ও তাকদিরে ফয়সালাটা চূড়ান্ত হয়ে গেছে, আর চূড়ান্ত ফয়সালা নিয়ে তর্ক চলে না।"
          },
          {
            "en": "This is a verse of judgment, and it has to be read as one. It speaks only of what it names, God's sentence on a specific people in a specific event scripture narrates, and it licenses nothing against any living person or community today. It hands nobody a warrant to condemn, exclude or harm. What it asks of the reader is inward: to accept that certain matters were settled by God Himself, and that there is a point beyond which continued pleading is no longer mercy but a quiet refusal to submit. Nuh grieved deeply for his people; what he did not do was overrule his Lord.",
            "bn": "এটি বিচারের আয়াত, আর একে সেভাবেই পড়তে হবে। আয়াতটি শুধু সেটুকুই বলে যা কিতাবে বর্ণিত: একটি নির্দিষ্ট ঘটনায় একটি নির্দিষ্ট জাতির উপর আল্লাহর রায়। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। কাউকে দোষী বলা, একঘরে করা বা ক্ষতি করার সনদ এটি কারও হাতে দেয় না। পাঠকের কাছে এর দাবি ভেতরের: মেনে নেওয়া যে কিছু বিষয় আল্লাহ নিজেই ফয়সালা করে দিয়েছেন, আর একটা সীমার পর আবেদন চালিয়ে যাওয়া আর দয়া থাকে না, হয়ে যায় নীরবে আল্লাহর ফয়সালা মেনে নিতে অস্বীকার করা। নূহ (আঃ) জাতির জন্য গভীর কষ্ট পেয়েছেন, কিন্তু রবের ফয়সালার উপর নিজের কথা চাপাতে যাননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Seen When Unseen",
          "bn": "যখন কেউ দেখে না"
        },
        "p": [
          {
            "en": "None of the commentaries consulted here attaches a sound, connected hadith directly to this verse, so the honest course is to say so plainly and not to force one into the space. A narration that speaks to the same theme, though not tied to this verse by any of them, stands in Sahih al-Bukhari (660): the Prophet listed those whom God will shade on a Day when there is no shade but His, and among them he named a man who remembers God in private until his eyes overflow with tears. The thread that binds it here is the eye that sees the hidden.",
            "bn": "এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এই আয়াতের সঙ্গে সরাসরি সহীহ, মুত্তাসিল সনদের কোনো হাদিস জোড়েনি। তাই সৎ কাজ হলো কথাটা খোলাখুলি বলা, জোর করে কোনো হাদিস বসিয়ে না দেওয়া। তবে একই ভাবের একটি বর্ণনা আছে সহীহ বুখারীতে (৬৬০), যদিও তাফসীরকারদের কেউ একে এই আয়াতের সঙ্গে যুক্ত করেননি। নবী ﷺ তাঁদের কথা বলেছেন, যাঁদের আল্লাহ ছায়া দেবেন সেই দিন, যেদিন তাঁর ছায়া ছাড়া আর কোনো ছায়া থাকবে না। তাঁদের একজন সেই ব্যক্তি, যে নির্জনে আল্লাহর জিকির করে আর তার দুচোখ বেয়ে অশ্রু ঝরে। এই দুইকে এক সুতোয় গেঁথেছে সেই চোখ, যা গোপনকেও দেখে।"
          },
          {
            "en": "That is the thread running straight back to Nuh under Our eyes. For years he built a ship for a flood that nobody could yet see, mocked by everyone who could see only him, and the sole witness who mattered was the very Lord who had told him to build. The hadith promises that the God who watches the man weeping alone in the dark is the same God who watched the prophet planing his wood on dry ground. To live as the seen is to keep working long after the crowd has turned its back, because the eye that truly counts is an eye that never once looks away.",
            "bn": "এই সুতো সোজা ফিরে যায় নূহ (আঃ)-এর কাছে, যিনি ছিলেন আমার চোখের সামনে। বছরের পর বছর তিনি এমন এক বন্যার জন্য নৌকা বানিয়েছেন, যা তখনো কেউ দেখতে পায়নি। যারা কেবল তাঁকেই দেখছিল, তারা সবাই তাঁকে নিয়ে হাসাহাসি করেছে। যাঁর সাক্ষ্যই আসল, সেই একমাত্র সাক্ষী ছিলেন সেই রব, যিনি তাঁকে নৌকা বানাতে বলেছিলেন। হাদিসটি আশ্বাস দেয়: অন্ধকারে একা কাঁদা মানুষটিকে যে আল্লাহ দেখেন, তিনিই শুকনো ডাঙায় কাঠ চাঁছতে থাকা নবীকে দেখছিলেন। আল্লাহর চোখের সামনে আছি জেনে বাঁচা মানে ভিড় মুখ ফিরিয়ে নেওয়ার অনেক পরেও কাজ চালিয়ে যাওয়া, কারণ যে চোখের দেখাই আসল, সে চোখ এক মুহূর্তের জন্যও সরে না।"
          }
        ]
      }
    ]
  },
  "23:28": {
    "sections": [
      {
        "h": {
          "en": "A Sentence Taught for the Deck",
          "bn": "নৌযানে বলার জন্য শেখানো বাক্য"
        },
        "p": [
          {
            "en": "The prayer came first: My Lord, help me, because they have denied me (23:26). The answer, in 23:27, was a set of instructions, to build the ship under God's eyes and to load it when the signal came. Our verse is the next instruction, and it is about neither timber nor cargo. Fa-idha istawayta anta wa man ma'aka 'ala al-fulki fa-quli al-hamdu lillahi alladhi najjana min al-qawmi az-zalimin: and when you are settled on the ship, you and those with you, say, Praise be to Allah, who has saved us from the wrongdoing people.",
            "bn": "আগে এসেছিল দোয়া: হে আমার রব, আমাকে সাহায্য করুন, কারণ ওরা আমাকে মিথ্যাবাদী বলেছে (২৩:২৬)। তার জবাব ২৩:২৭ আয়াতে, একগুচ্ছ নির্দেশ হয়ে। আল্লাহর চোখের সামনে নৌযান বানাও, আর সংকেত এলে তাতে তুলে নাও। আমাদের আয়াতটি তার পরের নির্দেশ। এবার কাঠের কথা নেই, মালপত্রেরও না। ফা ইযাসতাওয়াইতা আনতা ওয়া মান মাআকা আলাল ফুলকি ফাকুলিল হামদু লিল্লাহিল্লাযী নাজ্জানা মিনাল কাওমিয যালিমীন: যখন তুমি আর তোমার সঙ্গীরা নৌযানে ঠিকঠাক বসে যাবে, তখন বলো, সকল প্রশংসা আল্লাহর, যিনি আমাদের যালিম সম্প্রদায় থেকে উদ্ধার করেছেন।"
          },
          {
            "en": "Fifteen words in Arabic, and most of them are words to be said. God is teaching His prophet a sentence for one particular moment, the moment of being aboard and held up by the water. The verse after it gives a second sentence, a prayer to be set down at a blessed landing place (23:29). This article stays with the first sentence: the moment it belongs to, who says it, and what exactly is praised.",
            "bn": "আরবিতে পনেরোটি শব্দ, তার বেশির ভাগই মুখে বলার কথা। আল্লাহ তাঁর নবীকে একটা নির্দিষ্ট মুহূর্তের জন্য একটা বাক্য শিখিয়ে দিচ্ছেন। মুহূর্তটা হলো নৌযানে উঠে পানির উপর ভেসে থাকা। পরের আয়াতে আসে দ্বিতীয় বাক্য, বরকতময় জায়গায় নামিয়ে দেওয়ার দোয়া (২৩:২৯)। এই লেখা থাকবে প্রথম বাক্যটির সঙ্গে: কোন মুহূর্তের কথা, কে বলবে, আর ঠিক কীসের জন্য প্রশংসা।"
          }
        ]
      },
      {
        "h": {
          "en": "Settled and Riding High",
          "bn": "উঠে বসা, স্থির হয়ে ভেসে চলা"
        },
        "p": [
          {
            "en": "Everything hangs on the verb istawayta. At-Tabari glosses it as i'tadalta, when you are level and steady in the ship, and he fills in the picture: riding in it, high up on top of it, you and those you carried with you. Al-Baghawi gives the same single word, i'tadalta. Al-Qurtubi chooses another, 'alawta, you have gone up, and adds that they are riding. So the condition is not the hurry of climbing in. It is the moment the body has found its place and the ship is carrying it.",
            "bn": "পুরো কথাটা ঝুলে আছে ইসতাওয়াইতা ক্রিয়ার উপর। তাবারী এর অর্থ করেন ই'তাদালতা: যখন তুমি নৌযানে সোজা হয়ে স্থির হবে। ছবিটাও তিনি পূর্ণ করে দেন: তাতে আরোহী হয়ে, তার উপরে উঁচুতে, তুমি আর তোমার সঙ্গে যাদের তুলে নিয়েছ। বাগাভীও একই শব্দ দেন, ই'তাদালতা। কুরতুবী বেছে নেন অন্য শব্দ, আলাওতা, অর্থাৎ তুমি উপরে উঠেছ, আর যোগ করেন যে তারা আরোহী। তাহলে শর্তটা হুড়োহুড়ি করে ওঠার মুহূর্ত নয়। শর্ত সেই মুহূর্ত, যখন শরীর নিজের জায়গা পেয়ে গেছে আর নৌযান তাকে বয়ে নিয়ে চলেছে।"
          },
          {
            "en": "Two commentators then show what that moment felt like, and their pictures differ. Al-Muyassar describes them up on the ship and settled upon it, safe from drowning: the stress falls on security. As-Sa'di describes the ship lifting them off into the current of the waves and the deep waters of the sea: the stress falls on motion and on the open flood around them. Both pictures place the words on board, while the water still covers everything, and neither delays them until the ship comes to rest.",
            "bn": "সেই মুহূর্তটা কেমন ছিল, দুজন মুফাসসির তা দেখান, আর তাঁদের ছবি এক নয়। মুয়াসসার বলে, তারা নৌযানের উপরে উঠে তাতে স্থির হয়ে বসেছে, ডুবে যাওয়ার ভয় থেকে নিরাপদ। এখানে জোর নিরাপত্তার উপর। সা'দী বলেন, নৌযান তাদের নিয়ে ভেসে চলেছে ঢেউয়ের স্রোতে আর সাগরের গভীর জলে। এখানে জোর চলার উপর, চারপাশের অথৈ পানির উপর। দুই ছবিতেই কথাগুলো বলা হচ্ছে নৌযানের উপরে, যখন পানি তখনো সব ঢেকে রেখেছে। নৌযান থামা পর্যন্ত কেউই তা পিছিয়ে দেন না।"
          },
          {
            "en": "The same verb returns in 43:13, where riders settle on the backs of ships and cattle and are told to remember their Lord's favour once they are settled. As-Sa'di explains it there as to sit firm upon them, and says it covers the backs of ships as well as of animals. In both places the word marks the point where effort ends and being carried begins. That is exactly when the tongue is told to speak.",
            "bn": "একই ক্রিয়া আবার আসে ৪৩:১৩ আয়াতে। সেখানে আরোহীরা নৌযান আর পশুর পিঠে উঠে বসে, আর বলা হয়, বসে যাওয়ার পর রবের অনুগ্রহ স্মরণ করো। সেখানে সা'দী এর অর্থ করেন, তাতে স্থির হয়ে বসা। তিনি বলেন, এতে নৌযানের পিঠও আছে, পশুর পিঠও। দুই জায়গাতেই শব্দটা সেই সীমা চিনিয়ে দেয়, যেখানে নিজের চেষ্টা শেষ আর বয়ে নেওয়া শুরু। ঠিক তখনই মুখকে কথা বলতে বলা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Is Told, All Speak",
          "bn": "বলা হলো একজনকে, বলবে সবাই"
        },
        "p": [
          {
            "en": "The verse names two parties: anta, you, spelled out as a word of its own, and man ma'aka, whoever is with you. At-Tabari identifies the second as those of the family of Nuh (AS) whom he carried with him. None of the commentaries fetched for this verse gives a number for those aboard or a list of their names, and this article does not supply one. The verse itself does not count them. It is content to say with you: they share the deck, the rescue and the sentence.",
            "bn": "আয়াতে দুই পক্ষের নাম আছে। আনতা, তুমি, আলাদা শব্দে স্পষ্ট করে বলা। আর মান মাআকা, যারা তোমার সঙ্গে আছে। তাবারী দ্বিতীয় পক্ষকে চিহ্নিত করেন নূহ (আঃ)-এর পরিবারের সেই লোকদের দিয়ে, যাদের তিনি সঙ্গে তুলে নিয়েছিলেন। এই আয়াতের যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিতেই আরোহীদের সংখ্যা বা নামের তালিকা নেই। এ লেখাও তাই কোনো সংখ্যা দিচ্ছে না। আয়াত নিজেও তাদের গোনে না, শুধু বলে, তোমার সঙ্গে। একই নৌযান, একই উদ্ধার, একই বাক্য তাদের।"
          },
          {
            "en": "Then the grammar turns. Fa-qul, say, is singular and addressed to Nuh alone, yet the praise he is to say is plural: najjana, He saved us. Al-Qurtubi paraphrases the command with a plural verb, ihmadu Allah, all of you praise Allah for delivering you. As-Sa'di states it outright: this is God's teaching to Nuh and to those with him, that they should say it in thanks and praise for their rescue. One man is addressed and a whole company speaks. The prophet leads even in the wording of gratitude.",
            "bn": "তারপর ব্যাকরণে একটা মোড় আসে। ফাকুল, বলো, একবচন, শুধু নূহ (আঃ)-কে বলা। অথচ যে প্রশংসা তিনি করবেন তা বহুবচনে: নাজ্জানা, তিনি আমাদের বাঁচিয়েছেন। কুরতুবী আদেশটির ব্যাখ্যা করেন বহুবচনের ক্রিয়া দিয়ে, ইহমাদুল্লাহ: তোমরা সবাই আল্লাহর প্রশংসা করো, তিনি তোমাদের মুক্ত করেছেন বলে। সা'দী কথাটা সরাসরি বলেন: এ হলো নূহ (আঃ) আর তাঁর সঙ্গীদের প্রতি আল্লাহর শিক্ষা, যেন উদ্ধারের শুকরিয়া আর প্রশংসা হিসেবে তারা এ কথা বলে। সম্বোধন একজনকে, বলবে পুরো দল। শুকরিয়ার ভাষাতেও নবীই সামনে থাকেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Praise While Still Afloat",
          "bn": "ভেসে থাকতেই প্রশংসা"
        },
        "p": [
          {
            "en": "The words chosen are al-hamdu lillah. Al-Qurtubi calls them the word of everyone who gives thanks to Allah, and refers his reader back to his treatment of the phrase under al-Fatiha. As-Sa'di pairs two terms, shukr and hamd: they say it as thanks to Him and as praise of Him. So the phrase given for this moment is the same phrase that heads the praise of al-Fatiha. The first speech of the rescued is not a gasp of relief, and not a claim to have been proved right after the mockery of 23:24 and 23:25.",
            "bn": "বেছে নেওয়া কথাটা হলো আলহামদু লিল্লাহ। কুরতুবী একে বলেন, আল্লাহর প্রতি কৃতজ্ঞ প্রত্যেক মানুষের কথা। এর বিস্তারিত ব্যাখ্যার জন্য তিনি পাঠককে সূরা ফাতিহার আলোচনায় ফিরে যেতে বলেন। সা'দী দুটি শব্দ পাশাপাশি রাখেন, শুকর আর হামদ: তারা এ কথা বলবে তাঁর শুকরিয়া হিসেবে, তাঁর প্রশংসা হিসেবে। তাহলে এই মুহূর্তের জন্য যে বাক্য দেওয়া হলো, সূরা ফাতিহার প্রশংসাও শুরু হয় সেই বাক্য দিয়ে। উদ্ধার পাওয়া মানুষদের প্রথম কথা হাঁপ ছেড়ে বাঁচার শব্দ নয়। ২৩:২৪ ও ২৩:২৫ আয়াতের ঠাট্টা-বিদ্রূপের পর নিজেকে সঠিক প্রমাণের দাবিও নয়।"
          },
          {
            "en": "Notice the timing. The flood is not over; in as-Sa'di's picture the ship is out among the waves and the depths. Yet the verb is past: najjana, He has saved us. The rescue is counted as done while the danger still surrounds them on every side. The request for a blessed landing comes in the next verse (23:29), after the praise and not in place of it. Thanks need not wait for the whole trouble to end. Being held up is already a gift.",
            "bn": "সময়টা খেয়াল করুন। প্লাবন তখনো থামেনি। সা'দীর ছবিতে নৌযান তখন ঢেউ আর গভীর জলের মাঝে। অথচ ক্রিয়াটি অতীত কালের: নাজ্জানা, তিনি আমাদের বাঁচিয়েছেন। চারদিকে বিপদ থাকতেই উদ্ধারকে সম্পন্ন বলে গোনা হচ্ছে। বরকতময় জায়গায় নামার দোয়া আসে পরের আয়াতে (২৩:২৯), প্রশংসার পরে, প্রশংসার বদলে নয়। পুরো বিপদ কেটে যাওয়া পর্যন্ত শুকরিয়াকে অপেক্ষায় রাখতে হয় না। ভেসে থাকতে পারাটাই তো এক দান।"
          }
        ]
      },
      {
        "h": {
          "en": "Saved From Their Deeds",
          "bn": "তাদের কাজ থেকে রেহাই"
        },
        "p": [
          {
            "en": "Min al-qawm az-zalimin, from the wrongdoing people. The commentators name these people by what they did. At-Tabari says the polytheists. Al-Baghawi says the disbelievers, and al-Muyassar puts that word into the praise itself: praise be to Allah who saved us from the disbelieving people. The same people were called those who have wronged in 23:27, where Nuh was told not to address God on their behalf. The wrong in view is what the passage has just shown: refusing the call to worship God alone (23:23) and dismissing the messenger as a madman (23:25).",
            "bn": "মিনাল কাওমিয যালিমীন, যালিম সম্প্রদায় থেকে। মুফাসসিরগণ এই লোকদের চেনান তাদের কাজ দিয়ে। তাবারী বলেন, মুশরিকরা। বাগাভী বলেন, কাফিররা। মুয়াসসার শব্দটা প্রশংসার বাক্যেই বসিয়ে দেয়: সকল প্রশংসা আল্লাহর, যিনি আমাদের কাফির সম্প্রদায় থেকে বাঁচিয়েছেন। ২৩:২৭ আয়াতে এদেরকেই বলা হয়েছে, যারা যুলুম করেছে। সেখানে নূহ (আঃ)-কে বলা হয়েছিল, তাদের ব্যাপারে আমার কাছে আর কিছু বলো না। যে যুলুমের কথা হচ্ছে, তা এই অংশেই দেখা গেছে: এক আল্লাহর ইবাদতের ডাক ফিরিয়ে দেওয়া (২৩:২৩), আর রাসূলকে পাগল বলে উড়িয়ে দেওয়া (২৩:২৫)।"
          },
          {
            "en": "What, then, were the believers saved from? Al-Qurtubi names two things: God's delivering them from the wrongdoing people, and from drowning. As-Sa'di is more exact. They are to give thanks for their rescue from the wrongdoing people fi 'amalihim wa 'adhabihim, in their deeds and in their punishment. His two nouns point two ways. The believers were freed from living any longer under the conduct of those people, and they were kept out of the punishment that came upon them.",
            "bn": "তাহলে মুমিনরা ঠিক কী থেকে উদ্ধার পেল? কুরতুবী দুটি জিনিসের নাম করেন: যালিম সম্প্রদায় থেকে আল্লাহর মুক্তি দেওয়া, আর ডুবে মরা থেকে। সা'দী আরও নিখুঁত। তাঁর ভাষায়, যালিম সম্প্রদায় থেকে উদ্ধারের শুকরিয়া, ফী আমালিহিম ওয়া আযাবিহিম, তাদের কাজকর্ম থেকে এবং তাদের শাস্তি থেকে। তাঁর দুটি শব্দ দুই দিকে ইঙ্গিত করে। এক, ওই লোকদের আচরণের নিচে মুমিনদের আর থাকতে হলো না। দুই, তাদের উপর যে শাস্তি নেমে এল, মুমিনদের তার বাইরে রাখা হলো।"
          },
          {
            "en": "Read that way, the praise is for relief. Its object is a pressure lifted and a fate escaped, both by God's act. The sentence names the One who saved and the people saved from, and it does not mention the drowned or what became of them. Whatever the flood meant for those outside the ship, the words given to those inside it are words about their Lord's rescue, not about anyone's ruin.",
            "bn": "এভাবে পড়লে প্রশংসাটা স্বস্তির প্রশংসা। এর বিষয় একটা চাপ সরে যাওয়া আর একটা পরিণতি থেকে বেঁচে যাওয়া, দুটোই আল্লাহর কাজ। বাক্যটি নাম নেয় যিনি বাঁচালেন তাঁর, আর যাদের থেকে বাঁচালেন তাদের। যারা ডুবল, বা তাদের কী হলো, সে কথা বাক্যে নেই। নৌযানের বাইরের লোকদের জন্য প্লাবনের অর্থ যা-ই হোক, ভেতরের লোকদের যে কথা শেখানো হলো, তা রবের উদ্ধারের কথা। কারও সর্বনাশের কথা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sign, Not a Spectacle",
          "bn": "নিদর্শন, তামাশা নয়"
        },
        "p": [
          {
            "en": "Two verses on, the passage says what the whole event is for: in that are signs, and We are ever testing (23:30). Ibn Kathir reads the signs as lying in this event, the saving of the believers and the destruction of the disbelievers. They are clear proof that the prophets speak the truth, and that God does what He wills, has power over all things and knows all things. The testing, he says, is God trying His servants by sending the messengers. The flood is told as evidence and as a test, not as a show.",
            "bn": "দুই আয়াত পরে এ অংশ জানিয়ে দেয় পুরো ঘটনার উদ্দেশ্য: এতে নিদর্শন আছে, আর আমি পরীক্ষা করেই থাকি (২৩:৩০)। ইবন কাসীরের ব্যাখ্যায় নিদর্শনগুলো এই ঘটনাতেই: মুমিনদের বাঁচানো আর কাফিরদের ধ্বংস। এগুলো স্পষ্ট প্রমাণ যে নবীগণ সত্যবাদী। আরও প্রমাণ যে আল্লাহ যা চান তা-ই করেন, সব কিছুর উপর তাঁর ক্ষমতা, সব কিছু তিনি জানেন। আর পরীক্ষা, তিনি বলেন, হলো রাসূল পাঠিয়ে বান্দাদের যাচাই করা। প্লাবনের কাহিনি বলা হয়েছে প্রমাণ আর পরীক্ষা হিসেবে, প্রদর্শনী হিসেবে নয়।"
          },
          {
            "en": "This needs saying in plain words. The verse records a sentence of thanks that God taught one prophet and his company, about one people, the people of Nuh, whom the commentators identify by their polytheism and disbelief, in an event that scripture narrates. It licenses nothing against any living person or community. It gives no one a right to label a neighbour, a rival or a nation the wrongdoing people, to pray for their ruin, or to celebrate harm that falls on anyone. Its lesson faces inward: notice when God lifts a wrong off your own life, and thank Him.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি শুকরিয়ার একটি বাক্যের বিবরণ দেয়, যা আল্লাহ শিখিয়েছিলেন একজন নবী আর তাঁর সঙ্গীদের। বাক্যটি একটি নির্দিষ্ট সম্প্রদায়, নূহ (আঃ)-এর কওম সম্পর্কে, যাদের মুফাসসিরগণ চিনিয়েছেন তাদের শিরক আর কুফর দিয়ে। আর ঘটনাটি কুরআনের বর্ণিত একটি ঘটনা। আজকের কোনো জীবিত মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিবেশী, প্রতিদ্বন্দ্বী বা কোনো জাতিকে যালিম সম্প্রদায় বলে দাগিয়ে দেওয়ার, তাদের সর্বনাশের দোয়া করার, কিংবা কারও উপর আসা বিপদে উল্লাস করার অধিকার এ আয়াত কাউকে দেয় না। এর শিক্ষা নিজের ভেতরের দিকে: আল্লাহ যখন আপনার জীবন থেকে কোনো যুলুম সরিয়ে দেন, তা খেয়াল করুন, আর তাঁর শুকরিয়া আদায় করুন।"
          }
        ]
      },
      {
        "h": {
          "en": "His Name at Both Ends",
          "bn": "যাত্রার দুই প্রান্তে তাঁর নাম"
        },
        "p": [
          {
            "en": "Ibn Kathir sets this verse beside 43:12 to 43:14: God made for you ships and cattle on which you ride, so that you may settle on their backs, then remember your Lord's favour once you are settled, and say, Glory to Him who has subjected this to us, for we could never have managed it ourselves, and to our Lord we are surely returning. The pattern is the same as in our verse, settle first and then speak, but there it is given to every rider and not to one prophet.",
            "bn": "ইবন কাসীর এ আয়াতকে পাশে রাখেন ৪৩:১২ থেকে ৪৩:১৪ আয়াতের। সেখানে আল্লাহ বলছেন, তিনি তোমাদের জন্য নৌযান আর চতুষ্পদ জন্তু বানিয়েছেন, যাতে তোমরা চড়ো। যেন তোমরা তাদের পিঠে উঠে বসো, বসে যাওয়ার পর রবের অনুগ্রহ স্মরণ করো, আর বলো: পবিত্র তিনি, যিনি একে আমাদের বশ করে দিয়েছেন, আমরা নিজেরা একে বশ করতে পারতাম না। আর আমরা অবশ্যই আমাদের রবের কাছে ফিরে যাব। ধারাটা আমাদের আয়াতের মতোই: আগে বসা, তারপর বলা। পার্থক্য শুধু এই, সেখানে কথাটা প্রত্যেক আরোহীর জন্য, একজন নবীর জন্য নয়।"
          },
          {
            "en": "He then notes that Nuh (AS) carried out the command, and cites 11:41, where Nuh says, Embark in it; in the name of Allah is its sailing and its anchoring. So Nuh, Ibn Kathir concludes, mentioned God at the start of his voyage and at its end, and here he brings in the next verse: say, My Lord, set me down at a blessed landing place (23:29). On his reading the voyage is framed by God's name at both ends, with this sentence of praise standing at the point of departure.",
            "bn": "এরপর তিনি দেখান, নূহ (আঃ) আদেশটি পালন করেছিলেন। প্রমাণ হিসেবে আনেন ১১:৪১, যেখানে নূহ (আঃ) বলেন: এতে উঠে পড়ো, আল্লাহর নামেই এর চলা আর এর থামা। ইবন কাসীরের সিদ্ধান্ত, নূহ (আঃ) যাত্রার শুরুতেও আল্লাহকে স্মরণ করেছেন, শেষেও। এখানেই তিনি পরের আয়াতটি আনেন: বলো, হে আমার রব, আমাকে বরকতময় জায়গায় নামিয়ে দিন (২৩:২৯)। তাঁর পাঠে পুরো যাত্রার দুই প্রান্তেই আল্লাহর নাম, আর প্রশংসার এই বাক্য দাঁড়িয়ে আছে যাত্রা শুরুর জায়গায়।"
          },
          {
            "en": "Al-Qurtubi, commenting on 43:13, draws the lesson outward. God has taught us what to say when we mount animals, he writes, and in another verse, on the tongue of Nuh, what to say when we board ships (11:41). How many riders have had their mount stumble or bolt and died of it, and how many have boarded a ship that broke apart and drowned them. Since riding puts a person in touch with one of the causes of death, he was told not to forget, at that moment, his own last day, and that he is returning to God.",
            "bn": "৪৩:১৩ আয়াতের তাফসীরে কুরতুবী শিক্ষাটাকে আরও বড় পরিসরে নিয়ে যান। তিনি লেখেন, পশুর পিঠে চড়ার সময় কী বলতে হবে তা আল্লাহ আমাদের শিখিয়েছেন। আর আরেক আয়াতে নূহ (আঃ)-এর মুখ দিয়ে শিখিয়েছেন নৌযানে ওঠার সময় কী বলতে হবে (১১:৪১)। কত আরোহীর বাহন হোঁচট খেয়েছে বা বিগড়ে গেছে, আর সে মারা গেছে। কত মানুষ নৌযানে উঠেছে, নৌযান ভেঙেছে, তারা ডুবে গেছে। চড়ার কাজটা মানুষকে মৃত্যুর একটা কারণের সংস্পর্শে আনে। তাই আদেশ এল, সে মুহূর্তে যেন সে নিজের শেষ দিনের কথা না ভোলে, না ভোলে যে সে আল্লাহর কাছেই ফিরে যাচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Words for Every Departure",
          "bn": "প্রতিটি যাত্রার শুরুর কথা"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it. A narration about the same moment, though not tied to this verse by any of them, stands in Sahih Muslim (1342). Ibn 'Umar taught them that when the Messenger of Allah ﷺ settled on his camel, setting out on a journey, he said Allahu akbar three times, then said: Glory to Him who has subjected this to us, for we could never have managed it ourselves, and to our Lord we are surely returning. O Allah, we ask You on this journey of ours for righteousness and piety, and for deeds that please You.",
            "bn": "এ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে কোনো হাদীস যুক্ত করেনি। একই মুহূর্ত নিয়ে একটি বর্ণনা আছে সহীহ মুসলিমে (১৩৪২), যদিও তাঁদের কেউ একে এ আয়াতের সঙ্গে জোড়েননি। ইবন উমার (রাঃ) তাঁদের শিখিয়েছিলেন, সফরে বের হওয়ার সময় রাসূলুল্লাহ ﷺ যখন উটের পিঠে উঠে বসতেন, তিনবার আল্লাহু আকবার বলতেন। তারপর বলতেন: পবিত্র তিনি, যিনি একে আমাদের বশ করে দিয়েছেন, আমরা নিজেরা একে বশ করতে পারতাম না, আর আমরা অবশ্যই আমাদের রবের কাছে ফিরে যাব। হে আল্লাহ, আমাদের এই সফরে আমরা আপনার কাছে নেকি আর তাকওয়া চাই, আর এমন আমল চাই যাতে আপনি সন্তুষ্ট।"
          },
          {
            "en": "O Allah, make this journey of ours easy for us and fold up its distance for us. O Allah, You are the Companion on the journey and the Deputy left behind with the family. O Allah, I seek refuge in You from the hardship of travel, from a grievous sight, and from an evil return in wealth and family. And when he came back he said them, adding: returning, repenting, worshipping, praising our Lord. In the Arabic the report uses the very verb of our verse: idha istawa, when he had settled.",
            "bn": "হে আল্লাহ, আমাদের এই সফর আমাদের জন্য সহজ করে দিন, এর দূরত্ব আমাদের জন্য গুটিয়ে দিন। হে আল্লাহ, সফরে আপনিই সঙ্গী, আর পরিবারে আপনিই আমাদের স্থলাভিষিক্ত। হে আল্লাহ, আমি আপনার আশ্রয় চাই সফরের কষ্ট থেকে, দুঃখজনক দৃশ্য থেকে, আর সম্পদ ও পরিবারে মন্দ অবস্থায় ফেরা থেকে। আর ফিরে এসেও তিনি এগুলো বলতেন, সঙ্গে যোগ করতেন: আমরা ফিরে আসছি, তওবা করছি, ইবাদত করছি, আমাদের রবের প্রশংসা করছি। আরবিতে বর্ণনাটি আমাদের আয়াতের ক্রিয়াটিই ব্যবহার করে: ইযাসতাওয়া, যখন তিনি উঠে বসতেন।"
          },
          {
            "en": "Most journeys now begin with a seatbelt rather than a gangway, but the verse's order still holds. Settle, and before anything else name the One who carries you and the One who has kept you safe. Praise comes first; the request for a good landing comes after it. And when relief comes from people who had wronged you, let the thanks rest on God's act and not on anyone's fall.",
            "bn": "এখন বেশির ভাগ যাত্রা শুরু হয় সিটবেল্ট বেঁধে, নৌযানের সিঁড়ি বেয়ে নয়। তবু আয়াতের ধারাটা একই থাকে। বসে পড়ুন, আর সবার আগে নাম নিন তাঁর, যিনি আপনাকে বয়ে নিচ্ছেন, যিনি আপনাকে নিরাপদ রেখেছেন। আগে প্রশংসা, তারপর ভালোভাবে পৌঁছানোর দোয়া। আর যারা আপনার উপর অন্যায় করেছিল, তাদের থেকে রেহাই এলে শুকরিয়াটা রাখুন আল্লাহর কাজের উপর, কারও পতনের উপর নয়।"
          }
        ]
      }
    ]
  },
  "23:32": {
    "sections": [
      {
        "h": {
          "en": "The Same Sentence Again",
          "bn": "আবার সেই একই বাক্য"
        },
        "p": [
          {
            "en": "Nine verses earlier, Nuh (AS) had stood before his people with a single sentence: worship Allah, you have no god but Him; will you not fear Him? Now a whole civilisation has risen and fallen since, and God sends a new messenger to a new people. The first words He gives him are not new words. They are the same sentence, letter for letter: worship Allah, you have no god but Him; will you not fear Him? The Qur'an lets us hear the repetition on purpose.",
            "bn": "মাত্র নয়টি আয়াত আগে নূহ (আঃ) তাঁর জাতির সামনে দাঁড়িয়ে একটিমাত্র বাক্য বলেছিলেন: আল্লাহর ইবাদাত কর, তিনি ছাড়া তোমাদের কোনো ইলাহ নেই; তোমরা কি ভয় করবে না? এরপর একটি গোটা সভ্যতা উঠেছে আবার মিশে গেছে, আর আল্লাহ নতুন এক জাতির কাছে নতুন এক রাসূল পাঠান। তাঁকে দেওয়া প্রথম কথাগুলো কিন্তু নতুন নয়। সেই একই বাক্য, অক্ষরে অক্ষরে: আল্লাহর ইবাদাত কর, তিনি ছাড়া তোমাদের কোনো ইলাহ নেই; তোমরা কি ভয় করবে না? কুরআন আমাদের এই পুনরাবৃত্তি ইচ্ছে করেই শোনায়।"
          },
          {
            "en": "This is the quiet architecture of surah al-Mu'minun. It moves through prophet after prophet, and at each stop the opening call is the same. The scenery changes, the century changes, the faces change, but the one demand does not. Before we ask who this later messenger was or what became of his people, the verse wants us to notice what has not moved. The message did not evolve over time. It was complete the first time it was spoken, and after that it only ever needed saying again.",
            "bn": "সূরা আল-মুমিনূনের ভেতরের নীরব গড়নটা এখানেই। সূরাটি এক নবীর পর আরেক নবীর কাছে যায়, আর প্রতিবার শুরুর ডাকটা একই। দৃশ্য বদলায়, যুগ বদলায়, মুখ বদলায়, কিন্তু মূল দাবিটা বদলায় না। পরের এই রাসূল কে ছিলেন বা তাঁর জাতির কী হলো, সে প্রশ্নে যাওয়ার আগে আয়াতটি চায় আমরা খেয়াল করি, কোন জিনিসটা একচুলও নড়েনি। সময়ের সঙ্গে বার্তাটা বিবর্তিত হয়নি। প্রথম যেদিন উচ্চারিত হয়েছে, সেদিনই তা পূর্ণ ছিল; এরপর শুধু বারবার বলে যাওয়ার দরকার ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A New Generation, The Old Errand",
          "bn": "নতুন প্রজন্ম, পুরনো দায়িত্ব"
        },
        "p": [
          {
            "en": "The previous verse sets the stage: then We produced after them a generation of others (23:31). A whole people is gone, and where they once stood another now lives. Ibn Kathir, in the abridged commentary, notes that the Qur'an does not name them here. He reports it was said they were 'Ad, the successors of Nuh's people, and it was said they were Thamud. The naming is deliberately left open, and the account keeps its focus on what happened rather than on a label we could pin down.",
            "bn": "আগের আয়াতটি পটভূমি তৈরি করে দেয়: অতঃপর তাদের পর আমি আরেক প্রজন্ম সৃষ্টি করলাম (২৩:৩১)। একটি গোটা জাতি বিদায় নিয়েছে, তাদের জায়গায় এখন আরেক জাতির বসবাস। ইবন কাসীর তাঁর সংক্ষিপ্ত তাফসীরে বলেন, কুরআন এখানে তাদের নাম বলেনি। তিনি দুটি মত উল্লেখ করেন: কারও মতে এরা ‘আদ, নূহের জাতির উত্তরসূরি; কারও মতে সামূদ। নামটা ইচ্ছে করেই খোলা রাখা, আর বিবরণের মনোযোগ থাকে কী ঘটেছিল তার উপর, কোনো নির্দিষ্ট পরিচয়ের তকমায় নয়।"
          },
          {
            "en": "Then comes the sending: So We sent among them a messenger from themselves (23:32). The verb is God's own — We sent. A prophet does not appoint himself, and he is not chosen by the crowd; he is placed among a people by their Lord. And he is sent fihim, among them, in their midst, living where they live. Before a single point of doctrine is argued, the verse has already shown mercy: God did not abandon the new generation to its idols. He sent them someone.",
            "bn": "তারপর আসে পাঠানোর কথা: অতঃপর আমি তাদের মাঝে তাদেরই একজনকে রাসূল করে পাঠালাম (২৩:৩২)। ক্রিয়াটি আল্লাহর নিজের: আমি পাঠালাম। নবী নিজেকে নিজে নিয়োগ দেন না, লোকেরাও তাঁকে বেছে নেয় না; রব নিজে তাঁকে এক জাতির মাঝে বসিয়ে দেন। আর তিনি আসেন ফীহিম, তাদের মাঝে, তাদের ভিড়ের ভেতরে; তারা যেখানে থাকে, তিনিও সেখানেই থাকেন। আকীদার একটি বিষয়েও তর্ক শুরুর আগেই আয়াতটি রহমত দেখিয়ে দেয়: আল্লাহ নতুন প্রজন্মকে তাদের মূর্তির হাতে ছেড়ে দেননি। তিনি তাদের কাছে কাউকে পাঠিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Were These People?",
          "bn": "এরা কারা ছিল?"
        },
        "p": [
          {
            "en": "Here the commentators genuinely differ, and the difference is worth keeping open rather than forcing shut. Al-Qurtubi reads the messenger as Hud, sent to 'Ad, reasoning that no nation arose directly after the people of Nuh except 'Ad. But he records a second view — that they were Thamud and the messenger was Salih — and notes its evidence: the verse later says the Cry (as-sayhah) seized them, and elsewhere the Cry is what took Thamud. He then adds that Shu'ayb's people of Madyan were seized by a Cry too, so certainty is not to be had here; and God knows best.",
            "bn": "এখানে তাফসীরকারদের মধ্যে সত্যিকারের মতভেদ আছে, আর সেটা জোর করে মিটিয়ে না দিয়ে খোলা রাখাই ভালো। কুরতুবীর মতে এই রাসূল হলেন হূদ, যাঁকে পাঠানো হয়েছিল ‘আদের কাছে; তাঁর যুক্তি, নূহের জাতির ঠিক পরে ‘আদ ছাড়া আর কোনো জাতির উত্থান হয়নি। তবে তিনি দ্বিতীয় একটি মতও লিখে রাখেন: এরা ছিল সামূদ, আর রাসূল ছিলেন সালিহ। এর দলিলও তিনি দেখান: আয়াতটি পরে বলে, বিকট আওয়াজ (আস-সাইহা) তাদের পাকড়াও করেছিল, আর অন্য জায়গায় এই বিকট আওয়াজেই সামূদ ধ্বংস হয়েছিল। এরপর তিনি যোগ করেন, শু‘আইবের জাতি মাদইয়ানবাসীকেও বিকট আওয়াজ পাকড়াও করেছিল। তাই এখানে নিশ্চিত হওয়ার উপায় নেই; আল্লাহই ভালো জানেন।"
          },
          {
            "en": "Al-Baghawi lays out the same two readings — Hud and his people, or Salih and his people — and judges the first the more apparent. Al-Muyassar states plainly that the messenger is Hud (AS). At-Tabari, by contrast, names no one at all: he simply glosses the messenger as one calling them to God. And Ibn Kathir, in his Arabic commentary, likewise leaves him unnamed, saying only that God sent among them a messenger from themselves who called them to worship God alone with no partner.",
            "bn": "বাগাভীও একই দুই মত তুলে ধরেন, হূদ ও তাঁর জাতি, নয়তো সালিহ ও তাঁর জাতি, আর প্রথম মতটিকেই বেশি স্পষ্ট মনে করেন। মুয়াসসার সাফ বলে দেয়, এই রাসূল হূদ (আঃ)। অন্যদিকে তাবারী কারও নামই নেন না; তিনি শুধু বলেন, এমন একজন রাসূল, যিনি তাদের আল্লাহর দিকে ডাকতেন। ইবন কাসীরও তাঁর আরবি তাফসীরে নাম না নিয়ে শুধু বলেন, আল্লাহ তাদের মাঝে তাদেরই একজনকে রাসূল করে পাঠালেন, যিনি তাদের ডাকলেন শরিকহীন এক আল্লাহর ইবাদাতের দিকে।"
          },
          {
            "en": "Ma'arif al-Qur'an gathers the threads. It notes that the commentators concluded, from the references and allusions in the passage, that it points to Hud or Salih, sent to 'Ad and Thamud. It flags the very tension al-Qurtubi felt: this account has the people destroyed by a Cry, while other verses tie the Cry specifically to Thamud — which led some scholars to read the new generation as Thamud, while others take the Cry in the general sense of a punishment that could take in 'Ad as well. The verse itself withholds the name, and so will we.",
            "bn": "মাআরিফুল কুরআন সব সুতো এক জায়গায় আনে। এটি জানায়, এই অংশের নানা ইঙ্গিত দেখে তাফসীরকারেরা সিদ্ধান্তে এসেছেন যে এখানে হূদ বা সালিহের কথা বলা হচ্ছে, যাঁদের পাঠানো হয়েছিল ‘আদ ও সামূদের কাছে। কুরতুবী যে টানাপোড়েন টের পেয়েছিলেন, মাআরিফুল কুরআনও সেটা ধরিয়ে দেয়: এই বিবরণে জাতিটি ধ্বংস হয় বিকট আওয়াজে, অথচ অন্য আয়াতে বিকট আওয়াজ বিশেষভাবে সামূদের শাস্তি। এ কারণে কিছু আলিম এই নতুন প্রজন্মকে সামূদ বলেছেন। আবার কেউ বিকট আওয়াজকে সাধারণ অর্থে শাস্তি ধরেছেন, যার মধ্যে ‘আদও পড়তে পারে। আয়াত নিজেই নামটা বলেনি, আমরাও বলব না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Messenger From Their Own Kind",
          "bn": "তাদেরই একজন রাসূল"
        },
        "p": [
          {
            "en": "The one word the verse does insist on is minhum — from themselves. As-Sa'di draws out why it matters: the messenger was from their own kind, so that they knew his lineage, his standing and his honesty. That knowledge, he says, made them quicker to submit and further from the recoil a stranger provokes. A man whose childhood they had watched could not simply be dismissed as an outsider with unknown motives. His whole life among them was already part of the argument he now made to them.",
            "bn": "আয়াতটি একটি শব্দের উপর জোর দেয়: মিনহুম, তাদেরই মধ্য থেকে। সাদী খুলে বলেন কেন এটা জরুরি: রাসূল ছিলেন তাদেরই লোক, তাই তারা তাঁর বংশ, তাঁর মর্যাদা আর তাঁর সততা জানত। তাঁর মতে, এই চেনাজানার কারণে তারা আরও সহজে মেনে নিতে পারত, আর অচেনা কাউকে দেখলে মনে যে বিরূপতা জাগে, তা থেকেও দূরে থাকত। যাঁর ছেলেবেলা তারা নিজের চোখে দেখেছে, তাঁকে অজানা মতলবের বহিরাগত বলে সহজে উড়িয়ে দেওয়া যেত না। তাদের মাঝে কাটানো তাঁর গোটা জীবনটাই ছিল তাঁর এখনকার দাওয়াতের পক্ষে একটা দলিল।"
          },
          {
            "en": "Al-Qurtubi reads minhum the same way: from their own clan, people who knew where he was born and how he grew up, so that their hearts would settle more readily on his word. There is a mercy hidden inside the grammar. God could have sent an angel, or a stranger from a far tribe with no ties to them. Instead He sent someone the people already trusted with the ordinary business of daily life, and asked them to trust him now with the single largest matter of all.",
            "bn": "কুরতুবীও মিনহুমকে একইভাবে পড়েন: তাদেরই গোত্রের, যারা জানত তিনি কোথায় জন্মেছেন আর কীভাবে বড় হয়েছেন, যাতে তাদের অন্তর তাঁর কথার উপর সহজে স্থির হয়। ব্যাকরণের ভেতরেই একটা রহমত লুকিয়ে আছে। আল্লাহ চাইলে একজন ফেরেশতা পাঠাতে পারতেন, কিংবা দূর কোনো গোত্রের অচেনা কাউকে, যার সঙ্গে তাদের কোনো বাঁধন নেই। তার বদলে তিনি এমন একজনকে পাঠালেন, যাঁকে লোকেরা দৈনন্দিন সাধারণ কাজকর্মে আগে থেকেই বিশ্বাস করত, আর এবার তাঁকেই সবচেয়ে বড় বিষয়টায় বিশ্বাস করতে বললেন।"
          },
          {
            "en": "This is worth pausing on for a reader today. The people most able to carry a reminder to us are rarely strangers with impressive credentials. They are often the ones already inside our lives — a sibling, a neighbour, an old friend — whose very ordinariness tempts us to discount them. The verse quietly warns against exactly that reflex. The messenger's nearness was never a weakness in his call; it was the mercy folded into it. Familiarity was meant to open the ear, not to close it.",
            "bn": "আজকের পাঠকের জন্য এখানে একটু থামা দরকার। যাঁরা আমাদের কাছে সবচেয়ে ভালোভাবে নসিহত পৌঁছাতে পারেন, তাঁরা খুব কমই বড় বড় পরিচয়ের অচেনা কেউ। বেশির ভাগ সময় তাঁরা আমাদের জীবনেরই মানুষ: ভাই বা বোন, প্রতিবেশী, পুরনো বন্ধু। তাঁরা এত চেনা, এত সাধারণ বলেই তাঁদের কথা আমরা হালকা করে নিতে চাই। আয়াতটি চুপচাপ ঠিক এই অভ্যাস থেকেই সাবধান করে। রাসূলের কাছের মানুষ হওয়াটা তাঁর দাওয়াতের দুর্বলতা ছিল না; ওটাই ছিল দাওয়াতের ভেতরের রহমত। চেনা মানুষের কথায় কান খুলে যাওয়ার কথা, বন্ধ হওয়ার নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The First Word Of Every Prophet",
          "bn": "প্রত্যেক নবীর প্রথম কথা"
        },
        "p": [
          {
            "en": "Now the message itself: worship Allah, you have no god but Him. As-Sa'di observes that this was the call every messenger brought to his people — the very first thing they said to them. It has three parts folded into one line: the command to worship God, the declaration that He alone deserves it, and the denial of every rival object of worship as false and void. This is not one prophet's private emphasis among many. It is the floor beneath the feet of all of them.",
            "bn": "এবার বার্তাটি: আল্লাহর ইবাদাত কর, তিনি ছাড়া তোমাদের কোনো ইলাহ নেই। সাদী বলেন, প্রত্যেক রাসূল তাঁর জাতির কাছে এই ডাকই নিয়ে এসেছিলেন; এটাই ছিল তাঁদের মুখের প্রথম কথা। এক লাইনের ভেতরেই তিনটি কথা আছে: আল্লাহর ইবাদাতের হুকুম, কেবল তিনিই ইবাদাতের যোগ্য এই ঘোষণা, আর তাঁর পাশে দাঁড় করানো সব মাবুদকে মিথ্যা ও বাতিল বলে অস্বীকার। এটা অনেক নবীর মধ্যে কোনো একজনের নিজস্ব ঝোঁক নয়। এটাই সেই ভিত, যার উপর সব নবী দাঁড়িয়ে আছেন।"
          },
          {
            "en": "At-Tabari fills in the sense clause by clause. Worship Allah, he explains, means obey Him and not the gods and the idols, for worship is fitting for none but Him; you have no god but Him means you have no object of worship that it is right to serve besides Him. This is exactly why the passage can hand a later prophet the same sentence Nuh (AS) had used before him. When the truth is one, its opening statement never needs rewriting.",
            "bn": "তাবারী প্রতিটি অংশের অর্থ আলাদা করে খুলে বলেন। তাঁর ব্যাখ্যায়, আল্লাহর ইবাদাত কর মানে তাঁরই আনুগত্য কর, দেবদেবী আর মূর্তির নয়, কারণ ইবাদাত তিনি ছাড়া আর কারও প্রাপ্য নয়; আর তিনি ছাড়া তোমাদের কোনো ইলাহ নেই মানে, তাঁকে ছাড়া এমন কোনো মাবুদ তোমাদের নেই যার ইবাদাত করা ন্যায্য। ঠিক এ কারণেই এই অংশটি পরের এক নবীর মুখে সেই একই বাক্য তুলে দিতে পারে, যা তাঁর আগে নূহ (আঃ) বলেছিলেন। সত্য যখন একটাই, তার শুরুর কথা নতুন করে লেখার দরকার পড়ে না।"
          },
          {
            "en": "That is the spine to carry away from the verse. Across the whole sweep of surah al-Mu'minun, the messengers differ in name, in people, and in the century they walked through. Their first sentence is identical. If a reader today half-feels that faith should by now have moved on to something more sophisticated, the verse answers before the question can form: the message was whole from the very start, and every prophet was sent, in turn, simply to say it again.",
            "bn": "আয়াত থেকে মূল কথাটা এটাই নিয়ে যাওয়ার। সূরা আল-মুমিনূন জুড়ে রাসূলদের নাম আলাদা, জাতি আলাদা, যে যুগে তাঁরা এসেছেন তাও আলাদা। কিন্তু তাঁদের প্রথম বাক্যটি হুবহু এক। আজকের কোনো পাঠকের মনে যদি আবছাভাবে মনে হয়, এতদিনে ঈমানের তো আরও উন্নত কিছুতে এগিয়ে যাওয়ার কথা, প্রশ্নটা পুরো দানা বাঁধার আগেই আয়াত জবাব দিয়ে দেয়: বার্তাটা একেবারে শুরু থেকেই পূর্ণ ছিল, আর প্রত্যেক নবীকে একে একে পাঠানো হয়েছে কেবল সেটাই আবার বলার জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Will You Not Guard Yourselves?",
          "bn": "তোমরা কি সাবধান হবে না?"
        },
        "p": [
          {
            "en": "The call ends not with a threat but with a question: afala tattaqun — will you not fear Him, will you not guard yourselves? As-Sa'di reads it as an appeal to taqwa of your Lord, so that you would shun these idols and images. The point of the closing line is not merely to frighten a people into line; it is to awaken the God-consciousness that naturally turns a person away from false worship. Fear of consequence is folded inside it, but the aim is a heart that keeps watch.",
            "bn": "ডাকটা শেষ হয় হুমকি দিয়ে নয়, প্রশ্ন দিয়ে: আফালা তাত্তাকূন, তোমরা কি তাঁকে ভয় করবে না, নিজেদের বাঁচিয়ে চলবে না? সাদীর মতে এটি রবের তাকওয়া অবলম্বনের ডাক, যাতে তোমরা এই মূর্তি আর প্রতিমাগুলো ছেড়ে দাও। শেষ লাইনটার উদ্দেশ্য শুধু ভয় দেখিয়ে লোকদের বশে আনা নয়। উদ্দেশ্য হলো ভেতরে আল্লাহর সেই সচেতনতা জাগানো, যা মানুষকে আপনা থেকেই মিথ্যা ইবাদাত থেকে ফিরিয়ে আনে। পরিণামের ভয়ও এর মধ্যে আছে, তবে আসল লক্ষ্য এমন এক অন্তর, যা সবসময় সজাগ থাকে।"
          },
          {
            "en": "At-Tabari and al-Muyassar do bring out the note of fear: will you not fear God's punishment for worshipping something besides Him? Both readings sit together without strain. Taqwa is the awareness of God that makes a person careful — careful enough to dread crossing Him, and careful enough to keep only Him in the place of worship. The verse leaves the people, and the reader after them, holding an open question rather than a closed verdict. At this moment it still invites; it does not yet condemn.",
            "bn": "তাবারী আর মুয়াসসার ভয়ের দিকটাও স্পষ্ট করেন: আল্লাহকে ছেড়ে অন্য কিছুর ইবাদাত করলে তাঁর শাস্তিকে কি তোমরা ভয় করবে না? দুটি ব্যাখ্যা একসঙ্গে দিব্যি মিলে যায়। তাকওয়া হলো আল্লাহর সেই সচেতনতা, যা মানুষকে সাবধানী করে তোলে: এতটা সাবধানী যে তাঁর নাফরমানি করতে ভয় পায়, আর এতটা সাবধানী যে ইবাদাতের জায়গায় কেবল তাঁকেই রাখে। আয়াতটি সেই জাতির হাতে, আর তাদের পরে পাঠকের হাতে, কোনো চূড়ান্ত রায় নয়, একটা খোলা প্রশ্ন রেখে যায়। এই মুহূর্তে আয়াতটি এখনো ডাকছে; শাস্তির রায় এখনো দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word On Fearing Allah",
          "bn": "আল্লাহকে ভয় করা প্রসঙ্গে"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a specific hadith to it, and that is worth saying plainly rather than papering over. The taqwa this verse calls for, though, is drawn vividly in the Prophet's own words elsewhere — in a narration that is general guidance on God-consciousness, not something the scholars tie to this particular ayah. In Sahih al-Bukhari, Abu Hurayrah (RA) reports that the Prophet (ﷺ) said:",
            "bn": "এই আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে নির্দিষ্ট কোনো হাদিস যুক্ত করেনি। কথাটা ঢেকে না রেখে সোজাসুজি বলে দেওয়াই ভালো। তবে এই আয়াত যে তাকওয়ার ডাক দেয়, নবী ﷺ-এর নিজের কথায় অন্য জায়গায় তার জীবন্ত ছবি আছে। হাদিসটি তাকওয়া নিয়ে সাধারণ নির্দেশনা; আলিমরা একে এই আয়াতের সঙ্গে যুক্ত করেননি। সহীহ বুখারীতে আবু হুরায়রা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন:"
          },
          {
            "en": "'Seven will Allah shade in His shade on the Day when there is no shade but His: a just ruler; a youth who grew up worshipping his Lord; a man whose heart is attached to the mosques; two who love each other for God's sake, meeting upon that and parting upon that; a man whom a woman of rank and beauty calls to sin, and he says, I fear Allah; a man who gives charity so secretly his left hand does not know what his right has spent; and a man who remembers Allah alone, and his eyes overflow.'",
            "bn": "‘সাত ব্যক্তিকে আল্লাহ সেদিন তাঁর ছায়ায় আশ্রয় দেবেন, যেদিন তাঁর ছায়া ছাড়া আর কোনো ছায়া থাকবে না: ন্যায়পরায়ণ শাসক; সেই যুবক, যে তার রবের ইবাদাতে বেড়ে উঠেছে; সেই ব্যক্তি, যার অন্তর মসজিদের সঙ্গে লেগে থাকে; সেই দুজন, যারা আল্লাহর জন্য একে অপরকে ভালোবাসে, এর উপরই একত্র হয় আর এর উপরই আলাদা হয়; সেই ব্যক্তি, যাকে বংশমর্যাদা ও রূপের অধিকারী কোনো নারী গুনাহের দিকে ডাকে, আর সে বলে, আমি আল্লাহকে ভয় করি; সেই ব্যক্তি, যে এত গোপনে দান করে যে তার বাঁ হাত জানে না ডান হাত কী খরচ করল; আর সেই ব্যক্তি, যে নির্জনে আল্লাহর জিকির করে আর তার দুচোখ অশ্রুতে ভেসে যায়।’"
          },
          {
            "en": "The fifth of the seven is the taqwa of this verse made flesh. Fearing Allah turns out to be not a passing mood but a hinge on which a real decision turns: at the height of temptation the man's whole answer is I fear Allah, and it holds him where he stands. That is what afala tattaqun asks a people to become — not people who merely tremble at a threat, but people in whom the awareness of God quietly decides things when no one is watching.",
            "bn": "সাতজনের মধ্যে পঞ্চমজন যেন এই আয়াতের তাকওয়ারই রক্ত-মাংসের রূপ। দেখা যাচ্ছে, আল্লাহকে ভয় করা ক্ষণিকের কোনো মনের অবস্থা নয়; এটা সেই ভিত, যার উপর সত্যিকারের সিদ্ধান্ত দাঁড়িয়ে থাকে। প্রলোভন যখন চরমে, তখন লোকটির পুরো জবাব একটাই: আমি আল্লাহকে ভয় করি। আর এই কথাই তাকে যেখানে আছে সেখানে অটল রাখে। আফালা তাত্তাকূন একটি জাতিকে ঠিক এমনই হতে বলে: হুমকি শুনে শুধু কেঁপে ওঠা মানুষ নয়, বরং এমন মানুষ, কেউ না দেখলেও যাদের ভেতরের আল্লাহ-সচেতনতা চুপচাপ সিদ্ধান্ত নিয়ে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Gifts And One Demand",
          "bn": "দুই উপহার, এক দাবি"
        },
        "p": [
          {
            "en": "One caution belongs here. The people this messenger was sent to were, on every reading, later destroyed for rejecting him. It must be said plainly: the verse speaks only of what it names — a past people who were called and who refused — and it licenses nothing against any living person or community. A destroyed nation in the Qur'an is a warning aimed at the reader's own heart, never a permit to judge, despise or harm a present-day neighbour who happens to believe differently.",
            "bn": "এখানে একটা সতর্কতা জরুরি। এই রাসূলকে যে জাতির কাছে পাঠানো হয়েছিল, সব ব্যাখ্যা অনুযায়ীই তারা পরে তাঁকে প্রত্যাখ্যান করে ধ্বংস হয়েছিল। তাই কথাটা স্পষ্ট করে বলা দরকার: আয়াতটি কেবল নিজের উল্লেখ করা বিষয়ের কথাই বলে, অর্থাৎ অতীতের এক জাতি, যাদের ডাকা হয়েছিল আর যারা অস্বীকার করেছিল। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। কুরআনে বর্ণিত কোনো ধ্বংসপ্রাপ্ত জাতি আসলে পাঠকের নিজের অন্তরের জন্য সতর্কবার্তা। ভিন্ন বিশ্বাসের কোনো প্রতিবেশীকে বিচার করা, তুচ্ছ করা বা কষ্ট দেওয়ার ছাড়পত্র তা কখনোই নয়।"
          },
          {
            "en": "So the verse leaves us with two gifts and one demand. The gifts: that God did not leave a new generation without guidance, and that He sent the guidance through one of their own, a face they already knew. The demand is the sentence itself — worship Allah, you have no god but Him — unchanged from Nuh (AS) to this messenger, and unchanged still by the time it reaches us. The question at its end was never merely rhetorical. It is addressed, across every century, to whoever happens to be reading. Will you not guard yourselves?",
            "bn": "তাই আয়াতটি আমাদের হাতে তুলে দেয় দুটি উপহার আর একটি দাবি। উপহার দুটি: আল্লাহ একটি নতুন প্রজন্মকে হিদায়াত ছাড়া ফেলে রাখেননি, আর সেই হিদায়াত পাঠিয়েছেন তাদেরই একজনের মাধ্যমে, তাদের চেনা এক মুখ দিয়ে। দাবিটা হলো বাক্যটি নিজেই: আল্লাহর ইবাদাত কর, তিনি ছাড়া তোমাদের কোনো ইলাহ নেই। নূহ (আঃ) থেকে এই রাসূল পর্যন্ত তা বদলায়নি, আমাদের কাছে পৌঁছানো পর্যন্তও বদলায়নি। এর শেষের প্রশ্নটা কখনো নিছক কথার কথা ছিল না। প্রতিটি শতাব্দী পেরিয়ে তা এসে দাঁড়ায় যে-ই পড়ছে তার সামনে। তোমরা কি সাবধান হবে না?"
          }
        ]
      }
    ]
  },
  "23:35": {
    "sections": [
      {
        "h": {
          "en": "Their Answer Turns to the Grave",
          "bn": "জবাব এবার কবরের দিকে"
        },
        "p": [
          {
            "en": "A-ya'idukum annakum idha mittum wa-kuntum turaban wa-'izaman annakum mukhrajun: does he promise you that when you have died and become dust and bones, you will be brought out? The speakers are the eminent of the messenger's people, described in 23:33 as those who disbelieved, denied the meeting of the Hereafter and had been given ease in this life. Their speech runs from 23:33 to 23:38. It began with the man himself: he eats what you eat, and obeying him would make you losers (23:33 and 23:34). Here it moves from the man to his message.",
            "bn": "আ-ইয়াইদুকুম আন্নাকুম ইযা মিত্তুম ওয়া কুনতুম তুরাবান ওয়া ইযামান আন্নাকুম মুখরাজূন: সে কি তোমাদের কথা দেয় যে, তোমরা মরে মাটি আর হাড় হয়ে গেলে তোমাদের আবার বের করে আনা হবে? কথাগুলো বলছে রসূলের সম্প্রদায়ের নেতৃস্থানীয় লোকেরা। ২৩:৩৩ আয়াত তাদের পরিচয় দিয়েছে: তারা কুফরি করেছিল, আখিরাতের সাক্ষাৎকে মিথ্যা বলেছিল, আর দুনিয়ার জীবনে তাদের সচ্ছলতা দেওয়া হয়েছিল। তাদের বক্তব্য চলেছে ২৩:৩৩ থেকে ২৩:৩৮ পর্যন্ত। শুরুটা ছিল রসূলের মানুষ পরিচয় নিয়ে: তোমরা যা খাও সে-ও তা খায়, তার কথা মানলে তোমরাই ক্ষতিগ্রস্ত হবে (২৩:৩৩ ও ২৩:৩৪)। এ আয়াতে এসে আক্রমণ মানুষটি থেকে সরে যায় তাঁর বার্তার দিকে।"
          },
          {
            "en": "As-Sa'di marks the turn in a single sentence. Once they had denied his message and thrown it back, he says, they denied what it brought with it: the raising after death and the requital of deeds. In his telling the denial of the resurrection follows from the rejection of the messenger, not the other way round. Ibn Kathir's abridged commentary on the whole passage says much the same: they did not believe in the meeting with Allah on the Day of Resurrection, and they denied the physical resurrection. Rejecting the one who warned came first; rejecting the warning came with it.",
            "bn": "এই মোড়টা সা'দী এক বাক্যে ধরিয়ে দেন। তাঁর কথায়, রসূলের রিসালাত অস্বীকার করে ফিরিয়ে দেওয়ার পর তারা অস্বীকার করল সেই রিসালাত যা নিয়ে এসেছিল: মৃত্যুর পর পুনরুত্থান আর আমলের প্রতিদান। অর্থাৎ তাঁর বর্ণনায় আগে এসেছে রসূলকে প্রত্যাখ্যান, তারপর তার ফল হিসেবে পুনরুত্থানের অস্বীকৃতি, উল্টোটা নয়। পুরো অংশের উপর ইবন কাসীরের সংক্ষিপ্ত তাফসীরও প্রায় একই কথা বলে: কিয়ামতের দিন আল্লাহর সাক্ষাতে তারা বিশ্বাস করত না, আর দেহসহ পুনরুত্থানকে তারা অস্বীকার করেছিল। যিনি সতর্ক করলেন তাঁকে আগে ফিরিয়ে দেওয়া হলো। সতর্কবাণী ফিরিয়ে দেওয়া এল তার সঙ্গে সঙ্গেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Chiefs and Their Messenger",
          "bn": "সর্দারেরা ও তাদের রসূল"
        },
        "p": [
          {
            "en": "Whose chiefs were these? The Qur'an names neither the people nor the prophet; it says only that a generation was raised up after the people of Nuh (AS) (23:31). At-Tabari, explaining this very verse, puts a name into their mouths: they said to them, does Salih promise you. That places the scene among Thamud. Ibn Kathir reports two views, each introduced with it was said: 'Ad, because they came after the people of Nuh, or Thamud, because the passage ends with the Shriek, the sayhah, seizing them (23:41).",
            "bn": "এই সর্দারেরা কারা ছিল? কুরআন এখানে জাতির নামও বলেনি, নবীর নামও বলেনি। শুধু বলেছে, নূহ (আঃ)-এর সম্প্রদায়ের পর আরেক প্রজন্ম সৃষ্টি করা হয়েছিল (২৩:৩১)। তাবারী ঠিক এই আয়াতের ব্যাখ্যায় তাদের মুখে একটি নাম বসিয়ে দেন: তারা বলল, সালিহ কি তোমাদের কথা দেয়? এতে ঘটনাটা দাঁড়ায় সামূদ জাতির মধ্যে। ইবন কাসীর দুটি মত আনেন, দুটিই 'বলা হয়' দিয়ে শুরু করে। একটি হলো 'আদ, কারণ তারাই নূহ (আঃ)-এর সম্প্রদায়ের পরে এসেছিল। অন্যটি সামূদ, কারণ এ অংশের শেষে বলা হয়েছে, এক বিকট আওয়াজ, সাইহা, তাদের পাকড়াও করল (২৩:৪১)।"
          },
          {
            "en": "Ma'arif al-Qur'an names Hud (AS) or Salih (AS), sent to 'Ad and Thamud. It notes that elsewhere the Shriek is tied to Thamud, which led some scholars to read another generation as Thamud, and it gives the other explanation as well: sayhah may stand for God's punishment in general, which would take in 'Ad too. The commentators differ and the verse does not decide, so this article leaves the question where they leave it. The articles on 23:32 and 23:38 go further into it; what concerns us here is the sentence the chiefs spoke.",
            "bn": "মাআরিফুল কুরআন হূদ (আঃ) অথবা সালিহ (আঃ)-এর নাম বলে, যাঁরা প্রেরিত হয়েছিলেন 'আদ ও সামূদের কাছে। সেখানে উল্লেখ আছে, কুরআনের অন্য জায়গায় সাইহার শাস্তি নির্দিষ্টভাবে সামূদের সঙ্গে যুক্ত। এ কারণে কিছু আলেম 'আরেক প্রজন্ম' বলতে সামূদকেই বুঝেছেন। আবার বিকল্প ব্যাখ্যাও সেখানে আছে: সাইহা শব্দটি আল্লাহর শাস্তি অর্থে সাধারণভাবেও আসতে পারে, তখন 'আদও এর মধ্যে পড়ে। তাফসীরকারদের মত এখানে ভিন্ন, আয়াতও নিষ্পত্তি করেনি। তাই এই লেখা প্রশ্নটা সেখানেই রেখে দিচ্ছে, যেখানে তাঁরা রেখেছেন। ২৩:৩২ ও ২৩:৩৮ আয়াতের লেখায় বিষয়টি আরও বিস্তারে আছে। এখানে আমাদের মনোযোগ সর্দারদের মুখের এই বাক্যটির দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Dust and Fleshless Bone",
          "bn": "মাটি আর গোশতহীন হাড়"
        },
        "p": [
          {
            "en": "At-Tabari fills in the picture the chiefs were drawing. Dust, turab, is dust in your graves. Bones, 'izam, are bones from which the flesh of the body has gone, so that only the bones remain. And brought out, mukhrajun, means brought out of your graves alive, as you were before you died. His paraphrase holds three stages together: death, decay into dust and bare bone, and a return to the very life that was lost. It is the third stage that the chiefs set out to make sound absurd.",
            "bn": "সর্দারেরা যে ছবি আঁকছিল, তাবারী তা পূর্ণ করে দেন। তুরাব মানে মাটি, কবরের ভেতরের মাটি। ইযাম মানে হাড়, এমন হাড় যার উপর থেকে দেহের গোশত চলে গেছে, শুধু হাড়টুকু রয়ে গেছে। আর মুখরাজূন মানে তোমাদের কবর থেকে জীবিত অবস্থায় বের করে আনা হবে, মৃত্যুর আগে যেমন ছিলে তেমন। তাঁর এই ব্যাখ্যায় তিনটি ধাপ একসঙ্গে ধরা আছে। প্রথমে মৃত্যু, তারপর মাটি আর খালি হাড়ে পরিণত হওয়া, তারপর হারানো সেই জীবনেই ফিরে আসা। সর্দারেরা এই তৃতীয় ধাপটাকেই হাস্যকর করে দেখাতে চেয়েছিল।"
          },
          {
            "en": "The other commentators keep to the same lines. Al-Qurtubi glosses mukhrajun with one word, mab'uthun, raised up from your graves. Al-Baghawi says from your graves alive. The Muyassar adds a detail to the bones, calling them mufattatah, crumbled to pieces, and it turns the question into what it really is: how can you believe what he promises you, that when you die and become dust and crumbled bones you will be brought out of your graves alive? Read this way, the question asks for no answer. It is a refusal dressed up as astonishment.",
            "bn": "অন্য তাফসীরকারেরাও একই পথে চলেন। কুরতুবী মুখরাজূনের অর্থ দেন এক শব্দে: মাবঊসূন, কবর থেকে পুনরুত্থিত। বাগাভী বলেন, কবর থেকে জীবিত অবস্থায়। মুয়াসসার হাড়ের সঙ্গে একটি বিশেষণ যোগ করে, মুফাত্তাতা, অর্থাৎ ভেঙে গুঁড়ো হয়ে যাওয়া হাড়। প্রশ্নটার আসল চেহারাও মুয়াসসার খুলে দেয়: সে তোমাদের যে কথা দেয় তা তোমরা বিশ্বাস করো কী করে, যে তোমরা মরে মাটি আর গুঁড়ো হাড় হয়ে গেলেও কবর থেকে জীবিত বের হবে? এভাবে পড়লে বোঝা যায়, প্রশ্নটা কোনো উত্তর চায় না। এ আসলে বিস্ময়ের পোশাক পরা অস্বীকার।"
          }
        ]
      },
      {
        "h": {
          "en": "They Still Called It a Promise",
          "bn": "তবু তারা একে ওয়াদাই বলল"
        },
        "p": [
          {
            "en": "One word in their sentence deserves a second look. They do not say, does he claim, or does he imagine. They say ya'idukum, does he promise you, from wa'd, a promise. The word belongs to the messenger's own message: he had come with a promise and a warning, and they hold the promise up before their hearers in order to mock it. Their next words keep the same root. Hayhata hayhata li-ma tu'adun, far, far is what you are promised (23:36), and then their creed: there is only our life in this world, we die and we live, and we will not be raised (23:37).",
            "bn": "তাদের বাক্যের একটি শব্দ আরেকবার দেখার মতো। তারা বলেনি, সে কি দাবি করে, বা সে কি কল্পনা করে। তারা বলেছে ইয়াইদুকুম, সে কি তোমাদের ওয়াদা দেয়। শব্দটি এসেছে ওয়া'দ থেকে, যার অর্থ প্রতিশ্রুতি। শব্দটা রসূলের নিজের বার্তারই অংশ। তিনি এসেছিলেন ওয়াদা আর সতর্কবাণী নিয়ে, আর সর্দারেরা সেই ওয়াদাকেই শ্রোতাদের সামনে তুলে ধরল ঠাট্টা করার জন্য। তাদের পরের কথাতেও একই ধাতু: হাইহাতা হাইহাতা লিমা তূআদূন, দূরে, বহু দূরে সেই জিনিস, যার ওয়াদা তোমাদের দেওয়া হচ্ছে (২৩:৩৬)। তারপর তাদের আকীদা: আমাদের এই দুনিয়ার জীবন ছাড়া কিছু নেই, আমরা মরি আর বাঁচি, আমাদের আর উঠানো হবে না (২৩:৩৭)।"
          },
          {
            "en": "Later in the same surah the Qur'an hears these words again. Of a later generation of deniers it says: rather, they said the like of what the former ones said (23:81). They said, when we have died and become dust and bones, will we really be raised? We have been promised this, we and our fathers, before; this is nothing but the tales of the ancients (23:82 and 23:83). The wording is almost the chiefs' own, and the word promise comes back with it. The surah sets the two speeches side by side, and the reader sees one argument passing from age to age unchanged.",
            "bn": "একই সূরার পরের দিকে কুরআন এই কথাগুলো আবার শোনায়। পরবর্তী এক প্রজন্মের অস্বীকারকারীদের সম্পর্কে বলে: বরং তারাও তা-ই বলল, যা আগের লোকেরা বলেছিল (২৩:৮১)। তারা বলল, আমরা মরে মাটি আর হাড় হয়ে গেলেও কি সত্যিই আমাদের আবার উঠানো হবে? আমাদের আর আমাদের বাপ-দাদাদের আগেও এই ওয়াদা দেওয়া হয়েছিল। এসব আগের কালের কিসসা ছাড়া কিছু নয় (২৩:৮২ ও ২৩:৮৩)। ভাষা প্রায় হুবহু সর্দারদের, আর ওয়াদা শব্দটাও সঙ্গে ফিরে এসেছে। সূরা দুটি বক্তব্য পাশাপাশি রেখে দেয়। পাঠক দেখতে পান, একই যুক্তি যুগ থেকে যুগে হাতবদল হচ্ছে, একটুও না বদলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Annakum Comes Twice",
          "bn": "আন্নাকুম কেন দুবার"
        },
        "p": [
          {
            "en": "The verse has an unusual shape in Arabic. Annakum, that you, appears twice: once after does he promise you, and again before brought out, with the clause when you die and become dust and bones standing between them. The meaning, al-Qurtubi says, is simply this: does he promise you that you will be brought out when you die. He then sets out how the grammarians account for the second annakum. In the view he gives as Sibawayh's position, the first is the object of the verb promise, and the second is a substitute, badal, standing in its place.",
            "bn": "আরবিতে আয়াতটির গঠন একটু ব্যতিক্রমী। আন্নাকুম, অর্থাৎ 'যে তোমরা', এসেছে দুবার। একবার 'সে কি তোমাদের ওয়াদা দেয়' কথাটির পরে, আবার 'বের করে আনা হবে' কথাটির আগে। মাঝখানে বসে আছে 'যখন তোমরা মরে মাটি আর হাড় হয়ে যাবে' অংশটি। কুরতুবী বলেন, অর্থ আসলে সরল: সে কি তোমাদের ওয়াদা দেয় যে মরে গেলে তোমাদের বের করে আনা হবে? এরপর তিনি দেখান, দ্বিতীয় আন্নাকুমকে ব্যাকরণবিদেরা কীভাবে ব্যাখ্যা করেছেন। যে মতকে তিনি সীবাওয়াইর মত বলে উল্লেখ করেন, তাতে প্রথমটি 'ওয়াদা দেওয়া' ক্রিয়ার কর্ম, আর দ্বিতীয়টি তার বদল, অর্থাৎ প্রথমটির জায়গায় বসা স্থলাভিষিক্ত।"
          },
          {
            "en": "Al-Farra', al-Jarmi and Abu al-'Abbas al-Mubarrad, he reports, took the second as a repetition for emphasis: the sentence had grown long, so repeating the word was good style. Al-Akhfash read it differently, with the second annakum as the subject of an understood verb: does he promise you that, when you die and are dust and bones, your bringing-out will take place. He compares the Arab phrase al-yawma al-qital, today the fighting, meaning today the fighting happens. Abu Ishaq allows a further form, on the ground that does he promise you carries the sense of does he say to you.",
            "bn": "কুরতুবীর বর্ণনায় ফাররা, জারমী ও আবুল আব্বাস মুবাররাদ দ্বিতীয়টিকে জোর দেওয়ার জন্য পুনরাবৃত্তি ধরেছেন। বাক্য লম্বা হয়ে গিয়েছিল, তাই শব্দটা আবার আনা ভাষার সৌন্দর্য। আখফাশের পাঠ ভিন্ন। তাঁর মতে দ্বিতীয় আন্নাকুম একটি উহ্য ক্রিয়ার কর্তা। অর্থ দাঁড়ায়: সে কি তোমাদের ওয়াদা দেয় যে, তোমরা মরে মাটি আর হাড় হয়ে গেলে তোমাদের বের করে আনা ঘটবে? তিনি তুলনা দেন আরবদের কথা আল-ইয়াওমা আল-কিতাল দিয়ে, অর্থাৎ আজ যুদ্ধ, মানে আজ যুদ্ধ হবে। আবু ইসহাক আরেকটি রূপও বৈধ বলেন, কারণ 'সে কি তোমাদের ওয়াদা দেয়' কথাটির ভেতরে 'সে কি তোমাদের বলে' অর্থটিও আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reading of 'Abdullah",
          "bn": "আবদুল্লাহর কিরাআতে আয়াতটি"
        },
        "p": [
          {
            "en": "At-Tabari explains the repetition as a habit of the language. The first annakum is cut off from its predicate by idha, when, and so it is said again. The Arabs, he says, do this with any noun governed by zanna, to think, and the verbs like it, whenever a conditional clause breaks in before the predicate: they repeat the noun once, or they drop it. His example is azunnu annaka in jalastana annaka muhsin, I think that you, if you sit with us, that you do well. Drop either one and it is sound; keep both and it is sound.",
            "bn": "তাবারী পুনরাবৃত্তিটাকে আরবি ভাষার একটি রীতি হিসেবে ব্যাখ্যা করেন। প্রথম আন্নাকুম আর তার বিধেয়ের মাঝখানে ইযা, অর্থাৎ 'যখন', এসে ব্যবধান তৈরি করেছে, তাই শব্দটা আবার বলা হয়েছে। তাঁর কথায়, যন্না (ধারণা করা) ও এ ধরনের ক্রিয়া যে বিশেষ্যের উপর কাজ করে, বিধেয়ের আগে শর্তবাচক বাক্য ঢুকে পড়লে আরবরা সেই বিশেষ্য একবার আবার বলে, আবার কখনো বাদও দেয়। তাঁর উদাহরণ: আযুন্নু আন্নাকা ইন জালাসতানা আন্নাকা মুহসিন, আমার ধারণা তুমি, যদি আমাদের সঙ্গে বসো, তুমি ভালো করছ। যেকোনো একটি বাদ দিলে বাক্য শুদ্ধ, দুটোই রাখলেও শুদ্ধ।"
          },
          {
            "en": "But with nothing standing between them, he adds, it would be a plain error to say I think that you that you are sitting. The repetition is no filler; it is what a long sentence with a condition inside it permits. Al-Baghawi says more briefly that annakum was repeated because the speech had grown long, and he points to a parallel in the Qur'an: do they not know that whoever opposes Allah and His Messenger, then for him is the fire of Hell, abiding in it (9:63). There too anna appears a second time, after the conditional clause.",
            "bn": "তবে তিনি যোগ করেন, মাঝখানে কিছু না থাকলে 'আমার ধারণা যে তুমি যে তুমি বসে আছ' বলা সরাসরি ভুল। কাজেই পুনরাবৃত্তিটা ফাঁকা শব্দ নয়। ভেতরে শর্ত বসানো লম্বা বাক্যে ভাষা এটা অনুমোদন করে। বাগাভী আরও সংক্ষেপে বলেন, কথা লম্বা হয়ে যাওয়ায় আন্নাকুম আবার আনা হয়েছে। এর নজির হিসেবে তিনি কুরআনের আরেকটি আয়াত দেখান: তারা কি জানে না, যে আল্লাহ ও তাঁর রসূলের বিরোধিতা করে, তার জন্য আছে জাহান্নামের আগুন, সেখানে সে চিরকাল থাকবে (৯:৬৩)? সেখানেও শর্তবাচক অংশের পরে আন্না দ্বিতীয়বার এসেছে।"
          },
          {
            "en": "A reading of 'Abdullah is also reported, and here the reports differ. Al-Baghawi says that in it the sentence runs a-ya'idukum annakum idha mittum wa-kuntum turaban wa-'izaman mukhrajun, with the second annakum gone. Al-Qurtubi, relaying al-Farra', gives it with the first gone instead, a-ya'idukum idha mittum and so on up to annakum mukhrajun, like saying I think, if you go out, that you will regret it. At-Tabari also cites the reading of 'Abdullah, but the wording as printed in his text repeats the standard one, so it cannot settle the point. On the sense they agree: annakum is meant only once.",
            "bn": "আবদুল্লাহর একটি কিরাআতের কথাও বর্ণিত আছে, আর এখানে বর্ণনাগুলো মেলে না। বাগাভী বলেন, সেই কিরাআতে বাক্যটি এমন: আ-ইয়াইদুকুম আন্নাকুম ইযা মিত্তুম ওয়া কুনতুম তুরাবান ওয়া ইযামান মুখরাজূন, অর্থাৎ দ্বিতীয় আন্নাকুম নেই। কুরতুবী ফাররার সূত্রে বলেন উল্টোটা, প্রথমটি নেই: আ-ইয়াইদুকুম ইযা মিত্তুম থেকে শুরু করে আন্নাকুম মুখরাজূন পর্যন্ত। যেমন বলা হয়, আমার ধারণা, তুমি বের হলে তুমি অনুতপ্ত হবে। তাবারীও আবদুল্লাহর কিরাআত উল্লেখ করেন, কিন্তু তাঁর ছাপা পাঠে উদ্ধৃত শব্দগুলো প্রচলিত পাঠেরই পুনরাবৃত্তি, তাই তা দিয়ে প্রশ্নটার মীমাংসা হয় না। অর্থের ব্যাপারে অবশ্য সবাই একমত: আন্নাকুম আসলে একবারই উদ্দিষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Bones Clothed, Bones Bared",
          "bn": "হাড়ে গোশত, হাড় থেকে গোশত"
        },
        "p": [
          {
            "en": "The surah had answered the chiefs before they spoke. Its opening verses trace how a human being is made: from an extract of clay (23:12), then a drop in a firm lodging (23:13), then a clot, then a lump, and then, in the words of 23:14, We made the lump into bones and clothed the bones with flesh, and then produced him as another creation. The chiefs describe the same body running backwards: the flesh gone, the bones left, then dust. What they thought could never be reversed, the surah has just shown being done once already.",
            "bn": "সর্দারেরা মুখ খোলার আগেই সূরাটি তাদের জবাব দিয়ে রেখেছিল। শুরুর আয়াতগুলো দেখায় মানুষ কীভাবে তৈরি হয়: মাটির নির্যাস থেকে (২৩:১২), তারপর নিরাপদ আধারে এক ফোঁটা শুক্র (২৩:১৩), তারপর জমাট রক্ত, তারপর গোশতের পিণ্ড। তারপর ২৩:১৪ আয়াতের ভাষায়, আমি পিণ্ডকে হাড়ে পরিণত করলাম, হাড়কে গোশত দিয়ে ঢেকে দিলাম, তারপর তাকে গড়ে তুললাম এক নতুন সৃষ্টি রূপে। সর্দারেরা একই দেহের কথা বলে উল্টো দিক থেকে: গোশত চলে গেছে, হাড় পড়ে আছে, তারপর মাটি। যে পথ কখনো ফিরতি হতে পারে না বলে তারা ভেবেছিল, সূরাটি এইমাত্র দেখিয়েছে সে পথে একবার চলা হয়ে গেছে।"
          },
          {
            "en": "Two verses later the surah states the very sequence the chiefs denied: then after that you will surely die (23:15), then on the Day of Resurrection you will be raised (23:16). Near its close it asks: did you think that We created you without purpose, and that you would not be returned to Us (23:115)? Elsewhere the Qur'an meets the same doubt with the same reasoning. When a man asks who will give life to bones that have crumbled, the reply comes at once: He will give them life who produced them the first time (36:78 and 36:79).",
            "bn": "দুই আয়াত পরেই সূরা ঠিক সেই ক্রম ঘোষণা করে, যা সর্দারেরা অস্বীকার করেছিল: এরপর তোমরা অবশ্যই মরবে (২৩:১৫), তারপর কিয়ামতের দিন তোমাদের উঠানো হবে (২৩:১৬)। সূরার শেষের দিকে প্রশ্ন আসে: তোমরা কি ভেবেছিলে, আমি তোমাদের অনর্থক সৃষ্টি করেছি, আর তোমাদের আমার কাছে ফিরিয়ে আনা হবে না (২৩:১১৫)? কুরআনের অন্য জায়গাতেও একই সন্দেহের জবাব একই যুক্তিতে। এক ব্যক্তি জিজ্ঞেস করে, পচে গলে যাওয়া হাড়কে কে জীবিত করবে? সঙ্গে সঙ্গে জবাব আসে: তিনিই জীবিত করবেন, যিনি প্রথমবার এগুলো সৃষ্টি করেছেন (৩৬:৭৮ ও ৩৬:৭৯)।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a sound hadith to it; they explain it from the passage around it and from the Arabic. That is enough. The chiefs' question rested on a picture, the grave and what it does to a body, and they let the picture do their arguing. The Qur'an's reply rests on something every listener has already lived through: each of them was once a drop and a clot before becoming a person who could argue at all. The One who made the first creation is not defeated by dust.",
            "bn": "এই আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। তাঁরা আয়াতটি ব্যাখ্যা করেছেন আশপাশের আয়াত আর আরবি ভাষা দিয়ে। সেটুকুই যথেষ্ট। সর্দারদের প্রশ্ন দাঁড়িয়ে ছিল একটা ছবির উপর: কবর, আর কবর দেহের কী দশা করে। যুক্তির কাজটা তারা ওই ছবির হাতেই ছেড়ে দিয়েছিল। কুরআনের জবাব দাঁড়িয়ে আছে এমন এক অভিজ্ঞতার উপর, যা প্রত্যেক শ্রোতা নিজেই পার করে এসেছে। তর্ক করার মতো মানুষ হওয়ার আগে প্রত্যেকে একদিন ছিল এক ফোঁটা শুক্র, এক টুকরো জমাট রক্ত। যিনি প্রথম সৃষ্টি করেছেন, মাটি তাঁকে হার মানাতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sneer, Not a Sentence",
          "bn": "ঠাট্টার কথা, কারও উপর রায় নয়"
        },
        "p": [
          {
            "en": "This verse records what one people said to their messenger, and the verses after it record what then befell them (23:39 to 23:41). It describes what the text describes, and it licenses nothing against any living person or community: not against a neighbour who doubts the Hereafter, a relative who asks how the raising could happen, or a stranger whose heart no one can see. A sincere question about the resurrection is not the chiefs' sneer, and the Qur'an itself, as the verses above show, answers such questions with reasons rather than with contempt.",
            "bn": "এ আয়াত জানায় একটি জাতি তাদের রসূলকে কী বলেছিল, আর পরের আয়াতগুলো জানায় তারপর তাদের কী পরিণতি হয়েছিল (২৩:৩৯ থেকে ২৩:৪১)। আয়াতের বর্ণনা যতটুকু, আয়াত ততটুকুই বলে। জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি এ আয়াত দেয় না। আখিরাত নিয়ে সন্দিহান প্রতিবেশী, পুনরুত্থান কীভাবে সম্ভব জানতে চাওয়া আত্মীয়, কিংবা যার অন্তর কেউ দেখতে পায় না এমন অচেনা মানুষ, কারও বিরুদ্ধেই নয়। পুনরুত্থান নিয়ে আন্তরিক প্রশ্ন আর সর্দারদের ঠাট্টা এক জিনিস নয়। উপরের আয়াতগুলোই দেখায়, কুরআন নিজে এমন প্রশ্নের জবাব দেয় যুক্তি দিয়ে, তাচ্ছিল্য দিয়ে নয়।"
          },
          {
            "en": "The verse is better held up as a mirror. The chiefs said their denial aloud, but the same doubt can live quietly in someone who would never say it: in plans that end at the grave, in choices made as if no one will be brought out to answer for them. They called the raising a promise and then pushed it far away. The believer is asked to do the opposite: to take the promise at its word, to let it reach into this week's decisions, and to live as though the day of being brought out is near.",
            "bn": "আয়াতটিকে বরং আয়না হিসেবে ধরা ভালো। সর্দারেরা নিজেদের অস্বীকৃতি মুখে বলেছিল। কিন্তু একই সন্দেহ এমন মানুষের ভেতরেও চুপচাপ বাস করতে পারে, যে কখনো তা মুখে আনবে না। তার পরিকল্পনা কবরে গিয়েই শেষ হয়, তার সিদ্ধান্তগুলো নেওয়া হয় এমনভাবে, যেন হিসাব দিতে কাউকে আর বের করে আনা হবে না। সর্দারেরা পুনরুত্থানকে ওয়াদা বলেছিল, তারপর ঠেলে দিয়েছিল বহু দূরে। মুমিনের কাছে চাওয়া হয় উল্টোটা: ওয়াদাকে তার কথামতোই গ্রহণ করা, এ সপ্তাহের সিদ্ধান্তেও তাকে জায়গা দেওয়া, আর এমনভাবে বাঁচা যেন বের হওয়ার দিন কাছেই।"
          }
        ]
      }
    ]
  },
  "23:38": {
    "sections": [
      {
        "h": {
          "en": "The Verdict in a Sentence",
          "bn": "এক বাক্যে রায়"
        },
        "p": [
          {
            "en": "The speaker in this verse is not a passer-by. A few lines earlier the Qur'an named him: the eminent of the people, those who disbelieved, denied the meeting of the Hereafter, and had been given ease in the life of this world (23:33). They have listened to their own messenger, one of themselves, and this ayah is the last word of their answer. He is nothing but a man, they say, who has invented a lie about Allah, and we will never believe him.",
            "bn": "এ আয়াতে যে কথা বলছে, সে পথচলতি কেউ নয়। কয়েক লাইন আগেই কুরআন তাকে চিনিয়ে দিয়েছে: সম্প্রদায়ের প্রধানেরা, যারা কুফরি করেছিল, আখিরাতের সাক্ষাৎকে মিথ্যা বলেছিল, আর দুনিয়ার জীবনে যাদের ভোগের উপকরণ দেওয়া হয়েছিল (২৩:৩৩)। তাদেরই একজনকে রাসূল করে পাঠানো হয়েছিল, তারা তাঁর কথা শুনেছে, আর এ আয়াতটি তাদের জবাবের শেষ কথা। তারা বলে, সে নিছক একজন মানুষ, যে আল্লাহ সম্পর্কে মিথ্যা বানিয়ে নিয়েছে, আর আমরা তাকে কক্ষনো বিশ্বাস করব না।"
          },
          {
            "en": "The Arabic frames it as a total dismissal. In huwa illā rajul — he is no more than a man; then two charges hang on that reduction. The first is iftirā': he has fabricated, patched together, a falsehood and pinned it on Allah. The second is their verdict on themselves: wa mā naḥnu lahu bi-mu'minīn, we are not going to believe him. Al-Qurtubi and al-Baghawi both note the plain sense of the opening — huwa, he, means the messenger — so the sentence is aimed squarely at the man who had been sent to them.",
            "bn": "আরবি বাক্যটাই পুরোপুরি তাচ্ছিল্যের সুরে গড়া। ইন হুওয়া ইল্লা রাজুল: সে একজন মানুষ ছাড়া কিছু নয়। তাঁকে এভাবে ছোট করার পর তারা দুটি অভিযোগ জুড়ে দেয়। প্রথমটি ইফতিরা: সে মিথ্যা বানিয়ে, জোড়াতালি দিয়ে আল্লাহর নামে চালিয়ে দিয়েছে। দ্বিতীয়টি নিজেদের ব্যাপারে তাদের রায়: ওয়ামা নাহনু লাহু বিমুমিনীন, আমরা তাকে বিশ্বাস করব না। কুরতুবী ও বাগাভী দুজনেই শুরুর শব্দটির সোজা অর্থ ধরিয়ে দেন: হুওয়া, অর্থাৎ সে, মানে রাসূল। তাই বাক্যটির নিশানা সরাসরি সেই মানুষটি, যাঁকে তাদের কাছে পাঠানো হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Only a Man",
          "bn": "নিছক একজন মানুষ"
        },
        "p": [
          {
            "en": "The reduction did not start here. Two verses back the same chiefs had said, This is nothing but a man like yourselves; he eats what you eat and drinks what you drink (23:33), and then warned, if you obey a man like yourselves, you will surely be the losers (23:34). Ibn Kathir, gathering the whole passage, puts their reasoning bluntly: they refused to follow him because he was a human being like them, and they would not follow a human messenger. His ordinariness — that he ate, drank, and needed sleep — was treated as disproof of his errand.",
            "bn": "রাসূলকে এভাবে ছোট করা এখান থেকে শুরু হয়নি। দুই আয়াত আগে এই প্রধানেরাই বলেছিল, এ তো তোমাদেরই মতো একজন মানুষ; তোমরা যা খাও সে তা-ই খায়, তোমরা যা পান কর সে তা-ই পান করে (২৩:৩৩)। এরপর হুঁশিয়ার করেছিল, তোমাদেরই মতো একজন মানুষের আনুগত্য করলে তোমরা নিশ্চিত ক্ষতিগ্রস্ত হবে (২৩:৩৪)। ইবন কাসীর পুরো অংশটা একসঙ্গে দেখে তাদের যুক্তিটা সাফ বলে দেন: তারা তাঁকে মানতে চায়নি, কারণ তিনি তাদেরই মতো মানুষ, আর মানুষ-রাসূলকে তারা অনুসরণ করবে না। তিনি খেতেন, পান করতেন, ঘুমাতেন; এই সাধারণ মানুষ হওয়াটাকেই তারা তাঁর দায়িত্বের বিরুদ্ধে প্রমাণ বানিয়ে নিল।"
          },
          {
            "en": "This is a recurring reflex in the Qur'an, not a one-off. Nation after nation met its messenger with the same objection: he is a man like us, so why should the word of God come through him and not through us, or through an angel? The demand hides an assumption — that a true messenger would have to be more than human, above hunger and death — when in fact being one of the people is exactly what fits a man to warn them. The Qur'an itself marks it as a pattern: later in this passage it says every time a messenger came to a nation, they denied him (23:44).",
            "bn": "কুরআনে এটা একবারের ঘটনা নয়, বারবার ফিরে আসা এক মনোভাব। জাতির পর জাতি তাদের রাসূলকে একই আপত্তি দিয়ে ঠেকিয়েছে: সে তো আমাদেরই মতো মানুষ, তাহলে আল্লাহর বাণী তার মাধ্যমে আসবে কেন, আমাদের কারও বা কোনো ফেরেশতার মাধ্যমে নয় কেন? এই দাবির ভেতরে একটা ধারণা লুকিয়ে আছে: সত্যিকারের রাসূলকে যেন মানুষের চেয়ে বেশি কিছু হতে হবে, ক্ষুধা আর মৃত্যুর ঊর্ধ্বে। অথচ মানুষের মধ্য থেকে হওয়াই তো তাঁকে মানুষকে সতর্ক করার যোগ্য করে তোলে। কুরআন নিজেই একে একটা ধারা বলে চিহ্নিত করে: এই অংশেরই পরে বলা হয়েছে, যখনই কোনো জাতির কাছে তাদের রাসূল এসেছেন, তারা তাঁকে মিথ্যাবাদী বলেছে (২৩:৪৪)।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose People, Which Prophet",
          "bn": "কোন জাতি, কোন নবী"
        },
        "p": [
          {
            "en": "Who were these chiefs, and who was their messenger? The Qur'an does not name them here; it says only that God raised them up after the people of Nuh (23:31 and 23:32). At-Tabari, reading the verse, supplies a name: he glosses their words as, Salih is nothing but a man who has invented a lie — placing the scene among Thamud, whose prophet was Salih. Ibn Kathir keeps the question open. He reports that this generation was said to be 'Ad, since they came directly after Nuh's people, or else Thamud.",
            "bn": "এই প্রধানেরা কারা ছিল, আর তাদের রাসূল কে? এখানে কুরআন তাদের নাম নেয়নি; শুধু বলেছে, নূহের সম্প্রদায়ের পর আল্লাহ তাদের সৃষ্টি করেছিলেন (২৩:৩১ ও ২৩:৩২)। তাবারী আয়াতটি পড়ে একটি নাম জুড়ে দেন: তিনি তাদের কথাটির ব্যাখ্যা করেন এভাবে, সালিহ একজন মানুষ ছাড়া কিছু নয় যে মিথ্যা বানিয়েছে। এতে দৃশ্যটি বসে সামূদের মাঝে, যাদের নবী ছিলেন সালিহ (আঃ)। ইবন কাসীর প্রশ্নটা খোলা রাখেন। তিনি জানান, এই জাতিকে কেউ বলেছেন আদ, কারণ তারা নূহের সম্প্রদায়ের ঠিক পরেই এসেছিল, আবার কেউ বলেছেন সামূদ।"
          },
          {
            "en": "Ibn Kathir leans toward Thamud, and gives his reason from the passage itself: God says the Shriek, the Ṣayḥah, seized them (23:41), and the Ṣayḥah is the punishment associated with Thamud. The commentators are not agreed, and the verse does not settle it, so neither will this reading. What both views share is the point that matters: a real people, given ease and warned by one of their own, answered the warning with this sentence, and were destroyed for it.",
            "bn": "ইবন কাসীর সামূদের দিকে ঝোঁকেন, আর তার কারণ নেন আয়াত থেকেই: আল্লাহ বলেন, এক বিকট আওয়াজ (সাইহা) তাদের ধরে ফেলল (২৩:৪১), আর এই সাইহা সামূদের সঙ্গেই জড়িত শাস্তি। তাফসীরকারেরা একমত নন, আয়াতও বিষয়টি নিষ্পত্তি করে না, তাই এ লেখাও তা করবে না। দুই মতেই যে কথাটা অভিন্ন, সেটাই আসল: বাস্তব একটি জাতি, যাদের ভোগের উপকরণ দেওয়া হয়েছিল আর যাদের সতর্ক করেছিলেন তাদেরই একজন, সেই সতর্কবাণীর জবাব দিল এই বাক্য দিয়ে, আর তার পরিণামে ধ্বংস হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "The Lie They Named",
          "bn": "যে মিথ্যা তারা বলল"
        },
        "p": [
          {
            "en": "What exactly was the invented lie? The commentators answer from the surrounding speech. At-Tabari points to two things the messenger had said. First, his words no god is yours but Him (23:32) — the call to worship God alone. Second, his promise that after you die and become dust and bones you will be brought forth again (23:35). These two claims, tawḥīd and resurrection, are what the chiefs branded as a fabrication pinned on God.",
            "bn": "ঠিক কোন কথাটাকে তারা বানোয়াট মিথ্যা বলল? তাফসীরকারেরা জবাব খোঁজেন আশপাশের আয়াত থেকে। তাবারী রাসূলের বলা দুটি কথার দিকে ইশারা করেন। প্রথমটি: তিনি ছাড়া তোমাদের কোনো ইলাহ নেই (২৩:৩২), অর্থাৎ এক আল্লাহর ইবাদতের ডাক। দ্বিতীয়টি তাঁর ওয়াদা: মরে মাটি আর হাড় হয়ে যাওয়ার পরও তোমাদের আবার বের করে আনা হবে (২৩:৩৫)। তাওহিদ আর পুনরুত্থান, এই দুটি কথাকেই প্রধানেরা আল্লাহর নামে চালানো বানোয়াট বলে দাগিয়ে দিল।"
          },
          {
            "en": "Ibn Kathir reads it the same way. The lie against Allah, he says, is meant to cover what the messenger brought them of the message, the warning, and the news of the return — the maʿād, the raising after death. Al-Baghawi is narrower still: when the chiefs add we will not believe him, he glosses it as we will not believe in resurrection after death. So the closing clause is not a general shrug; it names the single doctrine they could not stomach.",
            "bn": "ইবন কাসীরও একইভাবে পড়েন। তাঁর মতে, আল্লাহর নামে মিথ্যা বলতে বোঝায় রাসূল তাদের কাছে যা এনেছিলেন সবই: বার্তা, সতর্কবাণী আর মৃত্যুর পর ফিরে যাওয়ার (মাআদ) খবর। বাগাভী অর্থটা আরও সরু করে আনেন: প্রধানেরা যখন বলে, আমরা তাকে বিশ্বাস করব না, তিনি এর মানে করেন, মৃত্যুর পর আবার জীবিত হওয়াকে আমরা বিশ্বাস করব না। তাই শেষ কথাটা কোনো সাধারণ উদাসীনতা নয়। এতে সেই একটি বিশ্বাসের কথাই বলা হচ্ছে, যা তারা কিছুতেই মেনে নিতে পারেনি।"
          },
          {
            "en": "The Muyassar keeps the plainest form of it: this one who calls you to faith is only a man who invented a lie against God, and we do not believe what he told us. Al-Qurtubi's contribution is the exact weight of the verb — afterā here means ikhtalaqa, he made it up out of nothing. The charge is not that the messenger erred; it is that he manufactured God's speech and passed his own invention off as revelation.",
            "bn": "মুয়াসসার কথাটা সবচেয়ে সহজভাবে বলে: এই যে লোক তোমাদের ঈমানের দিকে ডাকছে, সে একজন মানুষ মাত্র, যে আল্লাহর নামে মিথ্যা বানিয়েছে; সে আমাদের যা বলেছে, তা আমরা মানি না। কুরতুবী ক্রিয়াটির ঠিক ওজনটা ধরিয়ে দেন: এখানে ‘আফতারা’ মানে ‘ইখতালাকা’, অর্থাৎ শূন্য থেকে বানিয়ে নিয়েছে। অভিযোগটা এই নয় যে রাসূল ভুল করেছেন। অভিযোগ হলো, তিনি আল্লাহর কথা নিজে বানিয়ে নিয়েছেন আর নিজের বানানো কথাকে ওহি বলে চালিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Charge Turned Around",
          "bn": "উল্টে যাওয়া অভিযোগ"
        },
        "p": [
          {
            "en": "There is a sharp reversal hidden in their words, and it is worth pausing on. The one charge they level is iftirā' 'alā Allāh — inventing a lie about God. Yet, as at-Tabari made plain, the 'lie' they had in mind was the messenger's insistence that there is no god but the One. They called the pure truth about God a fabrication, while the whole of their own religion — the deities they set beside Him — was a fabrication about God in the fullest sense.",
            "bn": "তাদের কথার ভেতরে একটা তীক্ষ্ণ উল্টো চাল লুকিয়ে আছে, যেখানে একটু থামা দরকার। তাদের একমাত্র অভিযোগ ইফতিরা আলাল্লাহ, অর্থাৎ আল্লাহর নামে মিথ্যা বানানো। অথচ তাবারী স্পষ্ট করেছেন, তারা যাকে ‘মিথ্যা’ বলছে, তা আসলে রাসূলের এই অটল কথা: এক আল্লাহ ছাড়া কোনো ইলাহ নেই। আল্লাহ সম্পর্কে সবচেয়ে খাঁটি সত্যকেই তারা বলল বানোয়াট। অথচ তাদের নিজেদের গোটা ধর্ম, আল্লাহর পাশে বসানো তাদের সব উপাস্য, সেটাই ছিল আল্লাহর নামে পুরোদস্তুর বানোয়াট।"
          },
          {
            "en": "This is how disbelief often works. It does not merely reject; it inverts, hanging its own fault on the one it rejects. The people who had genuinely invented gods, rites and claims about the unseen accused the man who came to strip all that away of being the inventor. It is easier to keep a comfortable falsehood if you can rename the truth that threatens it as the falsehood. The verse lets their sentence stand and leaves the reader to feel the weight of the inversion.",
            "bn": "কুফর প্রায়ই এভাবেই কাজ করে। সে শুধু প্রত্যাখ্যান করে না, উল্টে দেয়; নিজের দোষটা চাপিয়ে দেয় যাকে সে প্রত্যাখ্যান করছে তার ঘাড়ে। যারা সত্যিকার অর্থে দেবতা, আচার আর গায়েব নিয়ে দাবি বানিয়েছিল, তারাই সেই মানুষটিকে বানোয়াটের অপবাদ দিল, যিনি এসেছিলেন এসব মুছে ফেলতে। আরামদায়ক একটা মিথ্যা ধরে রাখা সহজ হয়, যদি তাকে হুমকি দেওয়া সত্যটাকেই ‘মিথ্যা’ নাম দিয়ে দেওয়া যায়। আয়াত তাদের বাক্যটা তেমনই রেখে দেয়, আর এই উল্টে যাওয়ার ভারটা পাঠকের অনুভব করার জন্য ছেড়ে দেয়।"
          },
          {
            "en": "The reader is meant to test himself against it. Do I ever protect a habit I am unwilling to give up by deciding, in advance, that whoever calls me off it must be exaggerating, self-serving or naive? That move is the chiefs' move in miniature. It renames a claim as a lie, not because the claim was weighed and found false, but because admitting it were true would demand a change I have already refused to make.",
            "bn": "পাঠক এখানে নিজেকে যাচাই করে দেখবেন। আমার কি এমন কোনো অভ্যাস আছে, যা ছাড়তে আমি রাজি নই, আর তা বাঁচাতে আমি আগেভাগেই ঠিক করে রাখি যে, যে-ই আমাকে ওটা ছাড়তে বলুক, সে হয় বাড়িয়ে বলছে, নয় তার কোনো স্বার্থ আছে, নয়তো সে সরল? এটাই প্রধানদের চালের ছোট সংস্করণ। এতে একটা কথাকে ‘মিথ্যা’ বলে দেওয়া হয়, যাচাই করে মিথ্যা পাওয়া গেছে বলে নয়; বরং কথাটা সত্য মানলে এমন বদল আনতে হতো, যা আমি আগেই না করার সিদ্ধান্ত নিয়ে রেখেছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Because Nothing Comes After",
          "bn": "কারণ পরে কিছু নেই"
        },
        "p": [
          {
            "en": "Why were they so certain? The answer sits in the verse just before. There is nothing but our life in this world; we die and we live, and we will not be raised again (23:37). That is the engine of the whole denial. If this life is all there is, then a man warning of a judgment to come is not merely wrong; he is peddling a fear that has no object, and the honest response would be to call him a liar. Their No to the messenger grows straight out of their No to the Hereafter.",
            "bn": "তারা এত নিশ্চিত ছিল কেন? জবাবটা আছে ঠিক আগের আয়াতে: আমাদের এই দুনিয়ার জীবন ছাড়া আর কিছু নেই; আমরা মরি, আমরা বাঁচি, আমাদের আর কখনো ওঠানো হবে না (২৩:৩৭)। তাদের সব অস্বীকারের মূলে এই বিশ্বাস। জীবন যদি এটুকুই হয়, তাহলে সামনের বিচারের ভয় দেখানো মানুষটি শুধু ভুলই করছেন না; তিনি এমন কিছুর ভয় দেখাচ্ছেন যার কোনো অস্তিত্বই নেই। তখন সৎ জবাব হবে তাঁকে মিথ্যাবাদী বলা। রাসূলকে তাদের ‘না’ সরাসরি জন্মেছে আখিরাতকে তাদের ‘না’ থেকে।"
          },
          {
            "en": "Ma'arif al-Qur'an reads 23:37 as the standing argument of those who deny the Day of Judgment, and then turns it on the reader with unusual candour. Those who deny the Hereafter outright, it says, are plainly disbelievers — but many who profess faith live as if they too had never expected that Day, so heedless of it that the same denial can be read off their conduct. The chiefs said it aloud; a heart can hold the identical assumption in silence and never notice.",
            "bn": "মাআরিফুল কুরআন ২৩:৩৭ আয়াতকে বিচারদিবস অস্বীকারকারীদের চিরাচরিত যুক্তি হিসেবে পড়ে, তারপর অকপটে কথাটা পাঠকের দিকেই ঘুরিয়ে দেয়। সেখানে বলা হয়েছে, যারা আখিরাতকে সরাসরি অস্বীকার করে, তারা তো স্পষ্টই কাফির। কিন্তু ঈমানের দাবিদার অনেকেও এমনভাবে জীবন কাটায়, যেন সেই দিনের কথা তারাও কখনো ভাবেনি। তারা এতটাই গাফেল যে তাদের চালচলন দেখেই সেই একই অস্বীকার পড়ে নেওয়া যায়। প্রধানেরা কথাটা মুখে বলেছিল; অথচ একটা অন্তর চুপচাপ ঠিক সেই একই ধারণা বয়ে বেড়াতে পারে, টেরও পায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Day They Waved Off",
          "bn": "যে দিনটা তারা উড়িয়ে দিল"
        },
        "p": [
          {
            "en": "None of the classical commentaries here attaches a sound narration to 23:38; the verse is explained from its own context, not from a reported saying. So what follows is offered not as a comment tied to this ayah, but as a window onto the very thing the chiefs waved away — the Day on which the reckoning they denied will fall, and on which people will be sorted by what their hearts actually held.",
            "bn": "এখানে দেখা কোনো ধ্রুপদি তাফসীর ২৩:৩৮ আয়াতের সঙ্গে কোনো সহিহ বর্ণনা যুক্ত করেনি; তাফসীরকারেরা আয়াতটি বুঝিয়েছেন তার নিজের প্রসঙ্গ থেকে, কোনো বর্ণিত হাদিস থেকে নয়। তাই সামনে যা আসছে, তা এই আয়াতের সঙ্গে বাঁধা কোনো ব্যাখ্যা নয়। এটা বরং একটা জানালা, যা দিয়ে দেখা যায় প্রধানেরা কী উড়িয়ে দিয়েছিল: সেই দিন, যেদিন তাদের অস্বীকার করা হিসাব সত্যিই আসবে, আর মানুষকে বাছাই করা হবে তাদের অন্তরে আসলে কী ছিল তা দিয়ে।"
          },
          {
            "en": "In Ṣaḥīḥ al-Bukhārī, Abū Hurayrah reported that the Prophet ﷺ said: 'Allah will give shade to seven on the Day when there is no shade but His: a just ruler; a youth who grew up worshipping his Lord; a man whose heart is attached to the mosques; two who love each other for Allah's sake, meeting and parting on that alone; a man called by a woman of rank and beauty who says, I fear Allah; a man who gives charity so secretly that his left hand does not know what his right has spent; and a man who remembers Allah alone, and his eyes overflow.'",
            "bn": "সহিহ বুখারিতে আবু হুরায়রা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: ‘সাত ব্যক্তিকে আল্লাহ সেদিন তাঁর ছায়ায় আশ্রয় দেবেন, যেদিন তাঁর ছায়া ছাড়া আর কোনো ছায়া থাকবে না: ন্যায়পরায়ণ শাসক; সেই যুবক, যে তার রবের ইবাদতে বেড়ে উঠেছে; সেই ব্যক্তি, যার অন্তর মসজিদের সঙ্গে লেগে থাকে; সেই দুজন, যারা কেবল আল্লাহর জন্য একে অপরকে ভালোবাসে, এর উপরই একত্র হয় আর এর উপরই আলাদা হয়; সেই ব্যক্তি, যাকে বংশমর্যাদা ও রূপের অধিকারী কোনো নারী ডাকে, আর সে বলে, আমি আল্লাহকে ভয় করি; সেই ব্যক্তি, যে এত গোপনে দান করে যে তার বাঁ হাত জানে না ডান হাত কী দিল; আর সেই ব্যক্তি, যে নির্জনে আল্লাহর জিকির করে আর তার দুচোখ অশ্রুতে ভেসে যায়।’"
          },
          {
            "en": "Nothing here is grand or public. The Day the chiefs of the town called impossible is, in the Prophet's ﷺ words, the one Day when only God's shade will serve — and it is granted for exactly the private, unnoticed faith they were mocking. They wanted a messenger raised above eating and drinking; the shade goes to ordinary people who feared God when no one was watching. What they dismissed as a lie is where the real weighing happens.",
            "bn": "এর কিছুই জাঁকালো বা লোকদেখানো নয়। জনপদের প্রধানেরা যে দিনটাকে অসম্ভব বলেছিল, নবী ﷺ-এর ভাষায় সেটাই সেই একমাত্র দিন যেদিন কেবল আল্লাহর ছায়াই কাজে আসবে। আর তা দেওয়া হয় ঠিক সেই গোপন, চোখে-না-পড়া ঈমানের জন্য, যা নিয়ে তারা ঠাট্টা করছিল। তারা চেয়েছিল খাওয়া-দাওয়ার ঊর্ধ্বে এক রাসূল; অথচ ছায়া মেলে সাধারণ মানুষের, যারা কেউ না দেখা অবস্থায় আল্লাহকে ভয় করেছিল। যাকে তারা মিথ্যা বলে উড়িয়ে দিয়েছিল, সেখানেই আসল ওজন হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sentence, Not a Weapon",
          "bn": "এক বাক্য, কোনো অস্ত্র নয়"
        },
        "p": [
          {
            "en": "One thing must be said plainly. This verse records what a particular people said and the judgment that then fell on them; it licenses nothing against any living person or community. It is not a label to pin on a neighbour who doubts, a relative who asks hard questions, or a stranger whose faith you cannot see. The chiefs were condemned for a settled, arrogant rejection of a messenger they had every reason to trust, sealed by their boast that there is no life to come — not for having a question.",
            "bn": "একটা কথা স্পষ্ট করে বলা দরকার। এ আয়াত একটি নির্দিষ্ট জাতির কথা আর তার পরে তাদের উপর নেমে আসা রায় লিখে রাখে; জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। সন্দেহে ভোগা কোনো প্রতিবেশী, কঠিন প্রশ্ন তোলা কোনো আত্মীয়, কিংবা যার ঈমান আপনি দেখতে পান না এমন অচেনা কারও গায়ে সেঁটে দেওয়ার তকমা এটি নয়। প্রধানেরা দোষী হয়েছিল প্রশ্ন করার জন্য নয়। তারা দোষী হয়েছিল এমন এক রাসূলকে অহংকারে, জেনেবুঝে প্রত্যাখ্যান করার জন্য, যাঁকে বিশ্বাস করার সব কারণ তাদের ছিল; আর সেই প্রত্যাখ্যানে সিলমোহর দিয়েছিল তাদের দম্ভ: পরকাল বলে কিছু নেই।"
          },
          {
            "en": "Ibn Kathir ends his reading of the whole passage with the lesson the Qur'an itself draws: let everyone who hears this beware of disbelieving in their messengers. That is where the verse turns back on us. The reflex it shows — shrinking a messenger to 'only a man', renaming his truth a fabrication, and doing both so the reckoning can be ignored — is not locked in the ancient past. Wherever a truth is dodged by belittling the one who carries it, the sentence of these chiefs is being quietly repeated.",
            "bn": "ইবন কাসীর পুরো অংশের আলোচনা শেষ করেন কুরআনের নিজেরই টানা শিক্ষা দিয়ে: যে এ কথা শোনে, সে যেন তাদের রাসূলদের অবিশ্বাস করা থেকে সাবধান হয়। ঠিক এখানেই আয়াতটি আমাদের দিকে ফিরে তাকায়। যে মনোভাব এটি দেখায়, তা প্রাচীন অতীতে আটকে নেই: রাসূলকে ‘নিছক একজন মানুষে’ নামিয়ে আনা, তাঁর সত্যকে বানোয়াট নাম দেওয়া, আর হিসাবটা এড়াতে দুটোই করা। যেখানেই সত্য বহনকারীকে ছোট করে সত্যটাকে এড়ানো হয়, সেখানেই এই প্রধানদের বাক্য চুপচাপ আবার উচ্চারিত হয়।"
          },
          {
            "en": "So the closing question is not about them but about me. When something true reaches me through a person I would rather not credit, do I answer the truth, or do I go to work on the messenger? The chiefs chose the second, and the choice cost them everything the very next verses record. The verse hands the reader the cheaper moment to choose again — before there is anything left to regret.",
            "bn": "তাই শেষ প্রশ্নটা তাদের নিয়ে নয়, আমাকে নিয়ে। যাকে আমি মূল্য দিতে চাই না, এমন কারও মুখ দিয়ে যখন কোনো সত্য আমার কাছে আসে, তখন আমি কি সত্যটার জবাব দিই, নাকি যে বলল তার পেছনে লেগে যাই? প্রধানেরা দ্বিতীয়টা বেছে নিয়েছিল, আর ঠিক পরের আয়াতগুলোই জানিয়ে দেয়, এর জন্য তাদের সবকিছু হারাতে হয়েছিল। আয়াতটি পাঠককে আরেকবার বেছে নেওয়ার সুযোগ দেয়, এখনই, যখন দাম এখনো কম, আফসোস করার মতো কিছু থাকার আগেই।"
          }
        ]
      }
    ]
  },
  "23:41": {
    "sections": [
      {
        "h": {
          "en": "How Long a Little Lasted",
          "bn": "অল্প সময় কতটা অল্প"
        },
        "p": [
          {
            "en": "The verse opens with fa, the particle of what follows next, and what it follows is a promise. In 23:39 the messenger sent after the people of Nuh prayed, My Lord, help me, because they have called me a liar. In 23:40 the answer came: after a little, they will surely be regretful. The Qur'an never measures that little. It moves from the promise straight to the seizing, as if nothing worth recording lay between them.",
            "bn": "আয়াত শুরু হয়েছে ফা দিয়ে, যা বোঝায় ঠিক তার পরের ঘটনা। আর যার পরে, তা একটি প্রতিশ্রুতি। ২৩:৩৯ আয়াতে নূহ (আঃ)-এর সম্প্রদায়ের পরে পাঠানো রাসূল দোয়া করেছিলেন: হে আমার রব, আমাকে সাহায্য করুন, কারণ ওরা আমাকে মিথ্যাবাদী বলেছে। ২৩:৪০ আয়াতে জবাব এল: অল্প কিছুদিনের মধ্যেই ওরা অবশ্যই অনুতপ্ত হবে। সেই অল্প সময় কতটুকু, কুরআন কোথাও তা মাপেনি। প্রতিশ্রুতি থেকে সোজা চলে এসেছে পাকড়াওয়ে, যেন মাঝখানে লিখে রাখার মতো কিছুই ঘটেনি।"
          },
          {
            "en": "At-Tabari opens his comment by spelling out the link: so We took vengeance on them, We sent the shriek upon them, and it seized them in truth. Eight Arabic words then carry three things: what took them, what they were made into, and what was said over them once they were gone. This reading follows those three in order. The messenger's call and the people's denial belong to the verses before, which have their own pages here, and are not retold.",
            "bn": "তাবারী তাঁর ব্যাখ্যার শুরুতেই যোগসূত্রটা খুলে বলেন: আমি তাদের থেকে প্রতিশোধ নিলাম, তাদের উপর বিকট আওয়াজ পাঠালাম, আর তা তাদের ধরল সত্যের সঙ্গে। আরবিতে মাত্র আটটি শব্দ, অথচ এতে তিনটি কথা আছে। কিসে তাদের ধরল, তাদের কী বানিয়ে দেওয়া হলো, আর তারা চলে যাওয়ার পর তাদের উপর কী বলা হলো। এ লেখা সেই তিনটি কথা ক্রমানুসারে দেখবে। রাসূলের দাওয়াত আর জাতির প্রত্যাখ্যান আগের আয়াতগুলোর বিষয়। সেগুলোর আলাদা পাতা এখানে আছে, তাই আবার বলা হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Seized by One Cry",
          "bn": "এক আওয়াজেই পাকড়াও"
        },
        "p": [
          {
            "en": "Fa-akhadhathumu ṣ-ṣayḥah: so the shriek seized them. The verb akhadha is the ordinary word for taking hold of something, and here the shriek is its subject, as though the sound itself laid hands on them. Al-Baghawi glosses it as the shriek of punishment, and then records two views, each introduced with it is said. The first holds that the shriek here stands for the destruction itself. The other says that Jibril shouted at them and their hearts burst apart.",
            "bn": "ফা আখাযাতহুমুস সাইহা: অতঃপর বিকট আওয়াজ তাদের ধরে ফেলল। আখাযা সাধারণ ক্রিয়া, কোনো কিছু হাতে ধরে নেওয়া বোঝায়। এখানে তার কর্তা আওয়াজটি নিজেই, যেন শব্দটাই হাত বাড়িয়ে তাদের ধরেছে। বাগাভী এর ব্যাখ্যা দেন আজাবের আওয়াজ বলে। তারপর তিনি দুটি মত উল্লেখ করেন, দুটিই 'বলা হয়' কথাটি দিয়ে। এক মতে, এখানে আওয়াজ বলতে ধ্বংসকেই বোঝানো হয়েছে। অন্য মতে, জিবরীল (আঃ) তাদের উদ্দেশে চিৎকার দিয়েছিলেন, আর তাতে তাদের হৃৎপিণ্ড ফেটে চৌচির হয়ে গিয়েছিল।"
          },
          {
            "en": "Al-Qurtubi gives the second picture as what is found in the commentaries: Jibril, peace be upon him, cried out at them once, together with the wind by which God destroyed them, and they died to the last of them. As-Sa'di keeps to the outcome: the shriek took them and destroyed them to the last. The detail of who cried out reaches us only as a report the commentators relay; the verse itself names the shriek and nothing more.",
            "bn": "কুরতুবী দ্বিতীয় ছবিটিই দেন তাফসীরগ্রন্থগুলোর কথা হিসেবে: জিবরীল (আঃ) তাদের উদ্দেশে একবার চিৎকার দিলেন। সঙ্গে ছিল সেই বাতাস, যা দিয়ে আল্লাহ তাদের ধ্বংস করেছিলেন। তারা শেষ মানুষটি পর্যন্ত মারা গেল। সা'দী শুধু পরিণামের কথা বলেন: আওয়াজ তাদের ধরল আর শেষজন পর্যন্ত সবাইকে ধ্বংস করে দিল। কে চিৎকার দিয়েছিলেন, সে বিবরণ আমাদের কাছে আসে কেবল তাফসীরকারদের উদ্ধৃত বর্ণনা হয়ে। আয়াত নিজে শুধু আওয়াজের কথাই বলে, এর বেশি কিছু নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Cry Carried on Wind",
          "bn": "বাতাসে ভর করা আওয়াজ"
        },
        "p": [
          {
            "en": "Ibn Kathir sees two punishments meeting. The apparent sense, he says, is that a shriek came upon them together with the ṣarṣar wind, violent, strong and cold, and he quotes 46:25 about that wind: destroying everything by command of its Lord, till nothing of them was seen but their dwellings. Al-Muyassar also speaks of a severe shriek with a wind, by which God destroyed them all, and al-Qurtubi, as seen above, sets the cry alongside the wind.",
            "bn": "ইবন কাসীর এখানে দুটি শাস্তির মিলন দেখেন। তাঁর মতে আয়াতের বাহ্যিক অর্থ হলো, তাদের উপর বিকট আওয়াজ এসেছিল সারসার বাতাসের সঙ্গে, যে বাতাস ছিল প্রচণ্ড, প্রবল আর হিমশীতল। সেই বাতাস প্রসঙ্গে তিনি ৪৬:২৫ আয়াত উদ্ধৃত করেন: রবের হুকুমে তা সবকিছু ধ্বংস করে দেয়, শেষে তাদের ঘরবাড়ি ছাড়া আর কিছুই দেখা যাচ্ছিল না। মুয়াসসারও বলে, প্রচণ্ড এক আওয়াজ এসেছিল বাতাসের সঙ্গে, আর তাতেই আল্লাহ সবাইকে ধ্বংস করেন। কুরতুবীও, আগেই দেখা গেছে, চিৎকারের পাশে বাতাসকে রাখেন।"
          },
          {
            "en": "This touches a question the passage leaves open: who these people were. At-Tabari relays from Mujahid, on this very verse, a short answer: those are Thamud. The parallel Ibn Kathir quotes, 46:25, belongs to the Qur'an's account of 'Ad, the people of Hud, whose brother is named at 46:21. The parallel as-Sa'di quotes, 54:31, a single shriek that left them like the dry twigs of a pen-maker, belongs to the account of Thamud, which opens at 54:23.",
            "bn": "এ থেকে একটা প্রশ্ন সামনে আসে, যা পুরো অংশটি খোলা রেখেছে: এরা কারা ছিল? তাবারী ঠিক এই আয়াতের ব্যাখ্যায় মুজাহিদ থেকে একটি সংক্ষিপ্ত জবাব উদ্ধৃত করেন: এরা সামূদ। ইবন কাসীর যে সমার্থক আয়াত আনেন, সেই ৪৬:২৫ কুরআনে আদ জাতির বিবরণের অংশ। এরা হূদ (আঃ)-এর সম্প্রদায়, ৪৬:২১ আয়াতে যাঁকে আদের ভাই বলা হয়েছে। আর সা'দী যে আয়াত আনেন, সেই ৫৪:৩১ আছে সামূদের বিবরণে, যা শুরু হয়েছে ৫৪:২৩ আয়াতে। সেখানে একটিমাত্র আওয়াজ তাদের খোঁয়াড়-নির্মাতার শুকনো ডালপালার মতো করে দিয়েছিল।"
          },
          {
            "en": "Neither Ibn Kathir nor as-Sa'di names the people under this verse, so their parallels are not verdicts. Al-Qurtubi, on 23:32 in the same passage, gives both sides. First, the messenger was Hud, since no nation arose straight after Nuh's people except 'Ad. Then, it is said, they were Thamud and the messenger Salih, and those who hold this cite this verse's shriek, comparing 11:67. He adds that Madyan too were taken by the shriek, so they cannot be ruled out. The commentators differ, and this reading leaves it there.",
            "bn": "ইবন কাসীর বা সা'দী কেউই এই আয়াতের ব্যাখ্যায় জাতিটির নাম নেননি, তাই তাঁদের আনা সমার্থক আয়াত কোনো রায় নয়। একই অংশের ২৩:৩২ আয়াতে কুরতুবী দুই মতই দেন। প্রথম মত, রাসূল ছিলেন হূদ (আঃ), কারণ নূহ (আঃ)-এর সম্প্রদায়ের ঠিক পরে আদ ছাড়া আর কোনো জাতির উত্থান হয়নি। তারপর 'বলা হয়', এরা ছিল সামূদ আর রাসূল ছিলেন সালিহ (আঃ)। এ মতের লোকেরা প্রমাণ হিসেবে আনেন এই আয়াতের বিকট আওয়াজ, তুলনা করেন ১১:৬৭ আয়াতের সঙ্গে। কুরতুবী যোগ করেন, মাদইয়ানবাসীকেও আওয়াজই ধরেছিল, তাই তারাও হতে পারে। তাফসীরকারেরা একমত নন, আর এ লেখাও বিষয়টি সেখানেই রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "In Truth, Meaning Deserved",
          "bn": "বিল হক: প্রাপ্য শাস্তি"
        },
        "p": [
          {
            "en": "Bi-l-ḥaqq: in truth, or by right. The commentators read the phrase as a statement about justice. Ibn Kathir says simply that they deserved that from God, for their disbelief and their tyranny. At-Tabari puts it as a judgment: God punished them because they had earned punishment from Him, by disbelieving in Him and denying His messenger. As-Sa'di states it both ways at once: not by wrong and oppression, but by justice, and by their own wrongdoing.",
            "bn": "বিল হক: সত্যের সঙ্গে, অর্থাৎ ন্যায্যভাবে। তাফসীরকারেরা কথাটিকে ইনসাফের ঘোষণা হিসেবে পড়েন। ইবন কাসীর সোজা বলেন, তাদের কুফর আর সীমালঙ্ঘনের কারণে আল্লাহর কাছ থেকে এটাই ছিল তাদের প্রাপ্য। তাবারী কথাটা বলেন রায়ের ভাষায়: আল্লাহ তাদের শাস্তি দিয়েছেন, কারণ তাঁকে অস্বীকার করে আর তাঁর রাসূলকে মিথ্যাবাদী বলে তারা তাঁর শাস্তির যোগ্য হয়ে গিয়েছিল। সা'দী একসঙ্গে দুই দিক থেকেই বলেন: জুলুম ও অবিচারে নয়, বরং ইনসাফের সঙ্গে, আর তাদের নিজেদের জুলুমের কারণে।"
          },
          {
            "en": "So the two words answer a question before a reader can ask it. A whole people silenced in a moment might look like severity without measure. The verse says the seizing was owed. Ibn Kathir, reaching the verse's last words, brings in 43:76: We did not wrong them, but it was they who were the wrongdoers. A reader may also notice the irony. The chiefs had called their messenger a man who invented a lie against God, yet the end that came to them came with the truth.",
            "bn": "ফলে এই দুটি শব্দ পাঠকের প্রশ্ন ওঠার আগেই তার জবাব দিয়ে রাখে। এক মুহূর্তে গোটা একটা জাতিকে স্তব্ধ করে দেওয়া দেখে মনে হতে পারে, এ বুঝি মাত্রাছাড়া কঠোরতা। আয়াত বলছে, এ পাকড়াও ছিল তাদের পাওনা। আয়াতের শেষ অংশে পৌঁছে ইবন কাসীর ৪৩:৭৬ আয়াত আনেন: আমি তাদের উপর জুলুম করিনি, বরং তারা নিজেরাই ছিল জালিম। পাঠক এখানে একটা বৈপরীত্যও খেয়াল করতে পারেন। প্রধানেরা তাদের রাসূলকে বলেছিল আল্লাহর নামে মিথ্যা রচনাকারী। অথচ তাদের যে পরিণাম এল, তা এল সত্যের সঙ্গেই।"
          },
          {
            "en": "What the phrase does not do is make the reader a judge. The justice it names rests on God's knowledge of a people who were warned by one of their own, answered with mockery, and, in at-Tabari's words, denied His messenger. As-Sa'di's contrast, justice and not wrong, describes God's way with them. It is not a measure the reader may lay over the misfortunes of others. When disaster strikes people today, this verse gives no ground for announcing that they deserved it.",
            "bn": "তবে এ কথা পাঠককে বিচারকের আসনে বসায় না। যে ইনসাফের কথা এখানে, তার ভিত্তি আল্লাহর জ্ঞান। তিনি জানতেন, এ জাতিকে সতর্ক করেছিলেন তাদেরই একজন, তারা জবাব দিয়েছিল ঠাট্টা দিয়ে, আর তাবারীর ভাষায়, তাঁর রাসূলকে মিথ্যাবাদী বলেছিল। সা'দীর তুলনা, জুলুম নয় বরং ইনসাফ, তাদের প্রতি আল্লাহর আচরণের বর্ণনা। অন্যের বিপদ মাপার জন্য পাঠকের হাতে দেওয়া কোনো মাপকাঠি এটা নয়। আজ কোনো মানুষের উপর দুর্যোগ নেমে এলে, তারা এর যোগ্য ছিল বলে ঘোষণা দেওয়ার কোনো ভিত্তি এ আয়াত দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Floats on a Flood",
          "bn": "বানের পানিতে যা ভাসে"
        },
        "p": [
          {
            "en": "Fa-ja'alnahum ghutha'an: and We made them ghutha'. At-Tabari defines the word as what rises on top of a flood and the like, and adds that nothing of it is of use. Then he says outright that this is a likeness. The meaning, in his words, is that We destroyed them and made them like a thing in which there is no benefit. Ibn Zayd, whom at-Tabari also quotes, sums it up the same way: a likeness God struck.",
            "bn": "ফা জাআলনাহুম গুসাআ: আর আমি তাদের বানিয়ে দিলাম গুসা। তাবারী শব্দটির সংজ্ঞা দেন এভাবে: বানের পানি বা এ জাতীয় কিছুর উপরে যা ভেসে ওঠে, যার কোনো কিছুই কাজে আসে না। তারপর তিনি সরাসরি বলেন, এটি একটি উপমা। তাঁর ভাষায় অর্থ দাঁড়ায়: আমি তাদের ধ্বংস করলাম আর এমন এক জিনিসের মতো করে দিলাম, যাতে কোনো উপকার নেই। তাবারী ইবন যায়দের কথাও উদ্ধৃত করেন, যিনি একই কথা বলেন অল্প কথায়: এটি আল্লাহর দেওয়া এক উপমা।"
          },
          {
            "en": "The early glosses at-Tabari relays each add a shade. From Ibn Abbas: they were made like the dead, decayed stuff of trees. From Mujahid and Ibn Jurayj: like crumbled, lifeless remains that the flood carries along. From Qatada: the thing worn out. Al-Qurtubi gathers the picture: what a flood carries of rotted wood, grass and reeds that have dried and broken apart. Al-Baghawi adds the process: they became dead, then dried out as the flood-borne litter of the earth's plants dries.",
            "bn": "তাবারী প্রাথমিক যুগের যেসব ব্যাখ্যা উদ্ধৃত করেন, তার প্রতিটি নতুন এক রং যোগ করে। ইবন আব্বাস (রাঃ) থেকে: তাদের করা হলো গাছের মরা, পচে যাওয়া অংশের মতো। মুজাহিদ ও ইবন জুরাইজ থেকে: গুঁড়িয়ে যাওয়া নিষ্প্রাণ অবশেষের মতো, যা বানের পানি ভাসিয়ে নিয়ে যায়। কাতাদা থেকে: জীর্ণ হয়ে যাওয়া জিনিস। কুরতুবী পুরো ছবিটা একত্র করেন: বানের পানি যা বয়ে আনে, অর্থাৎ পচা কাঠ, ঘাস আর নলখাগড়া, যা শুকিয়ে ভেঙে টুকরো হয়ে গেছে। বাগাভী যোগ করেন পরের ধাপটা: তারা মরে গেল, তারপর শুকিয়ে গেল, যেমন মাটির উদ্ভিদ থেকে আসা বানের খড়কুটো শুকিয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Litter at the Valley's Edge",
          "bn": "উপত্যকার কিনারে আবর্জনা"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the image as a verdict on worth. They lay struck down and perished, he says, like the litter of a flood, the contemptible, paltry, perishing thing of which no part is any use. As-Sa'di places it on the ground: dry, broken stubble, like the flood's litter thrown up along the sides of the valley. Al-Muyassar keeps it on the water: like flood-litter floating on the surface. One image, three moments: carried, floating, then dumped.",
            "bn": "ইবন কাসীর ছবিটাকে পড়েন মূল্যের রায় হিসেবে। তাঁর কথায়, তারা পড়ে রইল নিহত, ধ্বংসপ্রাপ্ত, বানের খড়কুটোর মতো। সেই তুচ্ছ, নগণ্য, বিনাশশীল জিনিস, যার কোনো অংশই কাজে আসে না। সা'দী ছবিটা রাখেন মাটিতে: শুকনো, ভাঙা খড়কুটো, যেমন বানের আবর্জনা উপত্যকার দুই পাশে ছিটকে পড়ে থাকে। মুয়াসসার রাখে পানির উপরে: পানির উপর ভেসে থাকা বানের খড়কুটোর মতো। একই ছবি, তিনটি মুহূর্তে। ভেসে চলা, ভেসে থাকা, তারপর কিনারে ফেলে রাখা।"
          },
          {
            "en": "As-Sa'di sets beside it 54:31: We sent upon them a single shriek, and they became like the dry twigs of a pen-maker. The weight of the image comes from who these people had been. In 23:33 they are the chiefs to whom God had given ease in the life of this world, and in 23:37 they said there is only this life, we die and we live. Everything they had built that life on became something a current carries off and nobody stoops to pick up.",
            "bn": "সা'দী এর পাশে রাখেন ৫৪:৩১ আয়াত: আমি তাদের উপর একটিমাত্র বিকট আওয়াজ পাঠালাম, ফলে তারা খোঁয়াড়-নির্মাতার শুকনো ডালপালার মতো হয়ে গেল। ছবিটার ভার আসে এরা কারা ছিল তা থেকে। ২৩:৩৩ আয়াতে এরা সেই প্রধানেরা, দুনিয়ার জীবনে আল্লাহ যাদের সচ্ছলতা দিয়েছিলেন। ২৩:৩৭ আয়াতে এরাই বলেছিল, জীবন তো শুধু এই দুনিয়ারই, আমরা মরি আর বাঁচি। যে জীবনের উপর তারা সবকিছু দাঁড় করিয়েছিল, তা হয়ে গেল এমন জিনিস, যা স্রোত ভাসিয়ে নেয় আর কেউ ঝুঁকে তুলেও দেখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Far Removed, the Wrongdoers",
          "bn": "দূর হোক জালিমেরা"
        },
        "p": [
          {
            "en": "Fa-bu'dan li-l-qawmi ẓ-ẓālimīn: so away with the wrongdoing people. Al-Qurtubi explains the grammar: bu'dan is a verbal noun in the accusative, and he compares the set phrase suqyan lahu wa ra'yan. That phrase, water and care be his, is a blessing; here the same form carries the opposite. Its meaning, he says, is destruction to them; and it is said, remoteness for them from the mercy of God. Al-Muyassar joins the two: destruction for them, and remoteness from His mercy.",
            "bn": "ফা বু'দাল লিল কাওমিজ জালিমীন: অতএব দূর হোক জালিম সম্প্রদায়। কুরতুবী এর ব্যাকরণ ব্যাখ্যা করেন: বু'দান একটি ক্রিয়াবাচক বিশেষ্য, নসব অবস্থায় এসেছে। তুলনায় তিনি আনেন প্রচলিত বাক্যাংশ সুকইয়াল লাহু ওয়া রা'ইয়ান, অর্থাৎ তার জন্য পানি আর যত্ন। সে বাক্যাংশ একটি দোয়া। এখানে একই গড়ন বহন করছে উল্টো অর্থ। কুরতুবী বলেন, এর মানে তাদের জন্য ধ্বংস। আর 'বলা হয়', আল্লাহর রহমত থেকে তাদের দূরত্ব। মুয়াসসার দুটিকে একসঙ্গে বলে: তাদের জন্য ধ্বংস, আর তাঁর রহমত থেকে দূরে থাকা।"
          },
          {
            "en": "At-Tabari reads it as something God did: God put the disbelieving people far away by destroying them, since they disbelieved in their Lord, disobeyed His messengers and wronged themselves. As-Sa'di extends it past the moment of death. Along with their punishment, he says, they were followed by remoteness, by curse and by the blame of all the worlds, and he quotes 44:29: heaven and earth did not weep for them, nor were they given respite.",
            "bn": "তাবারী একে পড়েন আল্লাহর কাজ হিসেবে: কাফির সম্প্রদায়কে ধ্বংস করে আল্লাহ তাদের দূরে সরিয়ে দিলেন, কারণ তারা তাদের রবকে অস্বীকার করেছিল, তাঁর রাসূলদের অবাধ্য হয়েছিল আর নিজেদের উপর জুলুম করেছিল। সা'দী কথাটাকে মৃত্যুর মুহূর্ত পেরিয়ে নিয়ে যান। তিনি বলেন, শাস্তির সঙ্গে সঙ্গে তাদের পিছু নিল দূরত্ব, লানত আর সারা জগতের নিন্দা। এরপর তিনি ৪৪:২৯ আয়াত উদ্ধৃত করেন: আসমান ও জমিন তাদের জন্য কাঁদেনি, আর তাদের অবকাশও দেওয়া হয়নি।"
          },
          {
            "en": "The Qur'an uses this formula after an ending, never before it. When the waters of the flood subsided, it was said, away with the wrongdoing people (11:44), in the very same words. It is said of 'Ad (11:60), of Thamud (11:68) and of Madyan (11:95), each time once their story is over. Three verses on, in 23:44, it returns for the generations that followed: away with a people who do not believe. It is a word said over a closed account.",
            "bn": "কুরআন এই বাক্যটি ব্যবহার করে কোনো পরিসমাপ্তির পরে, কখনো আগে নয়। মহাপ্লাবনের পানি নেমে যাওয়ার পর বলা হয়েছিল, দূর হোক জালিম সম্প্রদায় (১১:৪৪), হুবহু এই শব্দগুলোতেই। একই কথা বলা হয়েছে আদ (১১:৬০), সামূদ (১১:৬৮) আর মাদইয়ান (১১:৯৫) সম্পর্কে, প্রতিবারই তাদের কাহিনি শেষ হওয়ার পর। তিনটি আয়াত পরে, ২৩:৪৪ আয়াতে, কথাটি ফিরে আসে পরবর্তী প্রজন্মগুলোর জন্য: দূর হোক যে সম্প্রদায় ঈমান আনে না। এটা এক বন্ধ হয়ে যাওয়া হিসাবের উপর উচ্চারিত কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Curse to Borrow",
          "bn": "ধার করার অভিশাপ নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: one people of the past, who rejected the messenger sent to them, and the judgment God passed on them once their end had come. It licenses nothing against any living person or community. Its closing words are God's sentence over a case He has already closed, not a phrase handed to us to pronounce over a neighbour, a rival, another nation or another group of Muslims, however wrong we judge them to be.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, তা-ই বর্ণনা করে: অতীতের একটি জাতি, যারা তাদের কাছে পাঠানো রাসূলকে প্রত্যাখ্যান করেছিল, আর তাদের পরিণতি আসার পর তাদের উপর আল্লাহর দেওয়া রায়। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। এর শেষ কথাগুলো আল্লাহর নিজের রায়, এমন এক মামলায় যা তিনি নিজেই নিষ্পত্তি করে ফেলেছেন। প্রতিবেশী, প্রতিদ্বন্দ্বী, অন্য কোনো জাতি বা মুসলমানদের অন্য কোনো দলের উপর উচ্চারণ করার জন্য এ বাক্য আমাদের হাতে তুলে দেওয়া হয়নি, তাদের আমরা যত ভুলই মনে করি না কেন।"
          },
          {
            "en": "The commentators also say who the wrongdoers here are. At-Tabari glosses them as the people who disbelieved. Ibn Kathir specifies their wrong: their disbelief, their stubbornness and their opposition to the messenger of God. That knowledge of their state belongs to God and to the revelation that reports it. No one living has it about anyone else. None of the commentaries fetched for this verse attaches a hadith to it, and this reading quotes none.",
            "bn": "এখানে জালিম কারা, তাফসীরকারেরা তাও বলে দেন। তাবারী তাদের ব্যাখ্যা করেন কাফির সম্প্রদায় বলে। ইবন কাসীর তাদের জুলুমটা নির্দিষ্ট করে বলেন: তাদের কুফর, তাদের হঠকারিতা, আর আল্লাহর রাসূলের বিরোধিতা। তাদের অবস্থার এ জ্ঞান আল্লাহর, আর সেই ওহির, যা তা আমাদের জানিয়েছে। অন্য কারও সম্পর্কে এমন জ্ঞান কোনো জীবিত মানুষের নেই। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। তাই এ লেখাতেও কোনো হাদীস উদ্ধৃত করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Aimed at the One Listening",
          "bn": "তীর শ্রোতার নিজের দিকে"
        },
        "p": [
          {
            "en": "Where, then, does the warning point? Ibn Kathir, closing his comment, names its target: let those who hear beware of denying their messenger. Al-Muyassar says the same and completes it: lest what befell those before them befall them too. The lesson is aimed at the hearer, not passed on through the hearer to someone else. The next verses widen the view: other generations raised up after them (23:42), and no nation able to bring its term forward or put it off (23:43).",
            "bn": "তাহলে সতর্কবাণীর তীর কোন দিকে? ইবন কাসীর তাঁর ব্যাখ্যা শেষ করেন লক্ষ্যটা বলে দিয়ে: যারা শুনছে, তারা যেন তাদের রাসূলকে মিথ্যা বলা থেকে সাবধান থাকে। মুয়াসসারও একই কথা বলে, আর বাক্যটা পূর্ণ করে: পাছে আগের লোকদের যা ঘটেছিল, তাদেরও তা ঘটে। শিক্ষাটা শ্রোতার নিজের জন্য, শ্রোতার মাধ্যমে অন্য কারও দিকে পাঠানোর জন্য নয়। পরের আয়াতগুলো দৃষ্টি আরও প্রসারিত করে। তাদের পরে উঠে আসে অন্য প্রজন্ম (২৩:৪২), আর কোনো জাতিই তার নির্ধারিত সময় এগিয়ে আনতে বা পিছিয়ে দিতে পারে না (২৩:৪৩)।"
          },
          {
            "en": "So the verse leaves me with my own little. The people who were seized had ease, a messenger from among themselves and time enough to listen, and the time ran out in a single cry. I do not know the length of my own respite. What I can know is whether the warnings I have already heard are changing anything I do, and whether what I am building would still be standing, or would be floating on the water, if my morning came tomorrow.",
            "bn": "তাই আয়াতটি আমাকে রেখে যায় আমার নিজের অল্প সময়ের সামনে। যাদের পাকড়াও করা হয়েছিল, তাদের ছিল সচ্ছলতা, নিজেদের মধ্য থেকে আসা একজন রাসূল, আর শোনার মতো যথেষ্ট সময়। সেই সময় শেষ হয়ে গেল একটিমাত্র আওয়াজে। আমার অবকাশ কতটা লম্বা, আমি জানি না। যা জানতে পারি তা হলো, যেসব সতর্কবাণী আমি ইতিমধ্যে শুনেছি, সেগুলো আমার আমলে কিছু বদলাচ্ছে কি না। আর কালই যদি আমার সেই সকাল আসে, আমি যা গড়ছি তা কি দাঁড়িয়ে থাকবে, নাকি পানির উপর ভাসবে।"
          }
        ]
      }
    ]
  },
  "23:45": {
    "sections": [
      {
        "h": {
          "en": "The Thread Runs On",
          "bn": "সুতোটা চলতেই থাকে"
        },
        "p": [
          {
            "en": "The verse opens with thumma, then, the same connector that carried the roll-call of vanished nations in the lines just before it. at-Tabari reads it plainly: then We sent, after the messengers whose description came earlier, Musa and his brother Harun. The story does not change its law when it reaches the two most famous prophets of the Exodus; it extends that law to them. The same God who had sent messenger after messenger to people after people now sends once more, to the largest stage of all, and the reader is meant to hear the whole preceding history pressing behind that single opening word.",
            "bn": "আয়াতটি শুরু হয় সুম্মা দিয়ে, অর্থাৎ অতঃপর। ঠিক আগের আয়াতগুলোতে হারিয়ে যাওয়া জাতিগুলোর তালিকাও এই শব্দ দিয়েই এগিয়েছে। তাবারী সোজা অর্থ করেন: আগে যে রাসূলদের কথা এসেছে, তাঁদের পরে আমি মূসা ও তাঁর ভাই হারূনকে পাঠালাম। কাহিনি যখন বনী ইসরাঈলের মিসর ছাড়ার ঘটনার সবচেয়ে বিখ্যাত দুই নবীর কাছে পৌঁছায়, তখন তার নিয়ম বদলায় না; সেই নিয়মই তাঁদের পর্যন্ত বিস্তৃত হয়। যে আল্লাহ জাতির পর জাতির কাছে একের পর এক রাসূল পাঠিয়েছেন, তিনি আবার পাঠান, এবার সবচেয়ে বড় মঞ্চে। ওই একটি শুরুর শব্দের পেছনে পাঠক যেন আগের গোটা ইতিহাসের ভার টের পান।"
          },
          {
            "en": "as-Sa'di pauses on where this sending sits and draws a large point from it. He notes that Allah has just listed nations destroyed in succession, and then tells us He sent Musa and revealed the Torah to him. Ibn Kathir, in the abridged commentary, sets the same sequence out: the messengers came to their peoples, were denied, were dragged to ruin in turn, and then came Musa. Placing this sending straight after that grim procession is itself part of the argument. The law of warning and consequence has not run out; it is about to walk into the court of the man who claimed there was no god above him.",
            "bn": "সাদী খেয়াল করেন, এই পাঠানোর কথা ঠিক কোথায় এসেছে, আর সেখান থেকে বড় একটা শিক্ষা বের করেন। তিনি দেখান, আল্লাহ এইমাত্র একের পর এক ধ্বংস হওয়া জাতিগুলোর কথা বলেছেন, তারপর জানাচ্ছেন যে তিনি মূসাকে পাঠিয়েছেন আর তাঁর উপর তাওরাত নাজিল করেছেন। ইবন কাসীরও সংক্ষিপ্ত তাফসীরে একই ধারা সাজান: রাসূলরা নিজ নিজ জাতির কাছে এসেছেন, জাতিরা তাঁদের মিথ্যা বলেছে, একে একে ধ্বংস হয়েছে, তারপর এসেছেন মূসা। ওই ভয়াবহ মিছিলের ঠিক পরে এই পাঠানোর কথা রাখাটাই যুক্তির অংশ। সতর্কবাণী আর পরিণতির নিয়ম ফুরিয়ে যায়নি; এবার তা পা রাখতে চলেছে সেই লোকের দরবারে, যে দাবি করত তার উপরে কোনো ইলাহ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent With His Brother",
          "bn": "ভাইকে সঙ্গে নিয়ে"
        },
        "p": [
          {
            "en": "The verse could have said only that We sent Musa. Instead it says Musa and his brother Harun, and that word brother is not filler. as-Sa'di catches the back-story in a single clause: Allah gave him Harun at the moment he had asked his Lord to make his brother a partner in his task, and his request was granted. That plea is preserved in the Qur'an, and make him share my task (20:32), the prayer of a man who did not want to stand before Pharaoh's court on his own strength. The verse quietly records that the prayer was heard.",
            "bn": "আয়াতটি চাইলে শুধু বলতে পারত, আমি মূসাকে পাঠালাম। কিন্তু বলেছে মূসা ও তাঁর ভাই হারূন, আর ভাই শব্দটা এখানে ফাঁকা জায়গা পূরণের জন্য নয়। সাদী এক বাক্যেই পেছনের গল্পটা ধরে ফেলেন: মূসা রবের কাছে চেয়েছিলেন, তাঁর ভাইকে যেন তাঁর কাজে শরিক করে দেওয়া হয়; আল্লাহ তখনই তাঁকে হারূনকে দিলেন, তাঁর দোয়া কবুল হলো। সেই আকুতি কুরআনে সংরক্ষিত আছে: তাকে আমার কাজে শরিক করে দিন (২০:৩২)। এ দোয়া এমন একজনের, যিনি ফেরাউনের দরবারে শুধু নিজের জোরে দাঁড়াতে চাননি। আয়াতটি চুপচাপ জানিয়ে দেয়, সেই দোয়া শোনা হয়েছিল।"
          },
          {
            "en": "There is mercy in the very grammar of the sending. A prophet is being dispatched to the mightiest tyrant of his age, and God does not send him bare but doubles him, giving him the brother he loved and trusted at his shoulder. In another passage Musa had begged, and my brother Harun is more eloquent than I in speech, so send him with me as a support who will confirm me (28:34). The answer to that fear is written into the present verse. When Allah lays a heavy errand on a servant, He often sends the companion ahead of the task itself.",
            "bn": "এই পাঠানোর শব্দচয়নেই রহমত লুকিয়ে আছে। একজন নবীকে পাঠানো হচ্ছে তাঁর যুগের সবচেয়ে বড় জালিম শাসকের কাছে, আর আল্লাহ তাঁকে একা পাঠান না, সঙ্গে আরেকজনকে জুড়ে দেন: যে ভাইকে তিনি ভালোবাসতেন আর ভরসা করতেন, তাঁকেই তাঁর পাশে দাঁড় করিয়ে দেন। আরেক জায়গায় মূসা আকুতি জানিয়েছিলেন: আমার ভাই হারূন আমার চেয়ে স্পষ্টভাষী, তাই তাকে আমার সঙ্গে সাহায্যকারী করে পাঠান, যে আমাকে সত্যায়ন করবে (২৮:৩৪)। সেই ভয়ের জবাব এই আয়াতেই লেখা আছে। আল্লাহ যখন কোনো বান্দার কাঁধে ভারী দায়িত্ব দেন, অনেক সময় কাজের আগেই সঙ্গীকে পাঠিয়ে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What The Signs Carried",
          "bn": "নিদর্শনগুলোর ভেতরে কী ছিল"
        },
        "p": [
          {
            "en": "The two are sent with Our signs, bi-ayatina, and the commentators fill in what those signs were. al-Muyassar names them as the nine signs and lists them in turn: the staff, the hand, the locusts, the lice, the frogs, the blood, the flood, the years of drought, and the failing of the crops. al-Baghawi is briefer, pointing to the clear proof drawn from the hand and the staff, and others besides. Both anchor the word in concrete wonders, things done openly in the world that a watching court could examine and still not explain away.",
            "bn": "এই দুজনকে পাঠানো হয় আমার নিদর্শনসহ, বিআয়াতিনা, আর তাফসীরকারেরা বলে দেন সেই নিদর্শনগুলো কী ছিল। মুয়াসসার এগুলোকে নয়টি নিদর্শন বলে একে একে গুনিয়ে দেয়: লাঠি, হাত, পঙ্গপাল, উকুন, ব্যাঙ, রক্ত, প্লাবন, দুর্ভিক্ষের বছরগুলো আর ফসলের ক্ষয়। বাগাভী আরও সংক্ষেপে হাত ও লাঠির স্পষ্ট প্রমাণের কথা বলেন, সঙ্গে আরও কিছুর। দুজনেই শব্দটাকে বাস্তব মুজিযার সঙ্গে বাঁধেন: দুনিয়ায় প্রকাশ্যে ঘটে যাওয়া এমন সব ঘটনা, যা দরবার চোখের সামনে দেখেছে, খতিয়ে দেখেছে, তবু উড়িয়ে দিতে পারেনি।"
          },
          {
            "en": "at-Tabari reads the same word more broadly. For him with Our signs means with Our proofs, bi-hujajina, the evidences that establish the truth of the two messengers, whatever shape they take. Ibn Kathir, in his Arabic commentary, gathers both senses at once, saying they were sent with the signs and the crushing arguments and the conclusive demonstrations. So the signs are at the same time particular wonders and standing proofs: deeds worked in the world, and reasons that bind the mind. The verse holds the two meanings together and does not force the reader to choose between the miracle seen and the case argued.",
            "bn": "তাবারী একই শব্দকে আরও প্রশস্তভাবে পড়েন। তাঁর কাছে আমার নিদর্শনসহ মানে আমার প্রমাণসহ, বিহুজাজিনা, সেই দলিলগুলো যা দুজন রাসূলের সত্যতা প্রতিষ্ঠা করে, তা যে চেহারাতেই আসুক। ইবন কাসীর তাঁর আরবি তাফসীরে দুই অর্থকেই একসঙ্গে জড়ো করেন, বলেন তাঁদের পাঠানো হয়েছে নিদর্শন, চূর্ণকারী দলিল আর চূড়ান্ত প্রমাণসহ। তাই নিদর্শন একই সঙ্গে নির্দিষ্ট মুজিযা এবং স্থায়ী প্রমাণ: দুনিয়ায় ঘটানো কাজ, আবার মনকে বেঁধে ফেলা যুক্তি। আয়াতটি দুই অর্থকে একসাথে ধরে রাখে, পাঠককে দেখা মুজিযা আর পেশ করা যুক্তির মধ্যে একটাকে বেছে নিতে বাধ্য করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Clear Authority",
          "bn": "সুস্পষ্ট এক প্রমাণ"
        },
        "p": [
          {
            "en": "Alongside the signs stands a clear authority, sultan mubin, and here the readings lean in two directions. al-Baghawi and al-Muyassar keep the phrase close to the miracles, treating the authority as the same clear proof carried in the staff, the hand and the rest. as-Sa'di reads sultan as a decisive proof in its own right: a clear evidence so strong, he writes, that it overpowers hearts and takes hold of them, so that the hearts of the believers submit to it while the argument stands unanswered against the obstinate. The difference between the two readings is one of emphasis, not of contradiction, and the verse comfortably bears both.",
            "bn": "নিদর্শনের পাশাপাশি আছে সুস্পষ্ট এক প্রমাণ, সুলতান মুবীন। এখানে ব্যাখ্যা দুই দিকে ঝোঁকে। বাগাভী ও মুয়াসসার কথাটাকে মুজিযার কাছাকাছি রাখেন; তাঁদের কাছে এই প্রমাণ সেই একই স্পষ্ট দলিল, যা লাঠি, হাত আর বাকি মুজিযাগুলোর মধ্যে ছিল। সাদী সুলতানকে নিজেই এক চূড়ান্ত প্রমাণ হিসেবে পড়েন। তিনি লেখেন, এ এমন স্পষ্ট দলিল, যা এত শক্তিশালী যে অন্তরকে কাবু করে দখল করে নেয়; ফলে মুমিনদের অন্তর তার সামনে নত হয়, আর একগুঁয়েদের বিরুদ্ধে যুক্তিটা অখণ্ডনীয় হয়ে দাঁড়িয়ে থাকে। দুই ব্যাখ্যার পার্থক্য জোরের, বিরোধের নয়; আয়াতটি স্বচ্ছন্দে দুটোই ধারণ করে।"
          },
          {
            "en": "as-Sa'di ties this authority to another verse, where Allah says, And We had certainly given Musa nine clear signs (17:101). The word sultan, he suggests, is not a gift separate from the signs but their sheer force, the way true evidence presses in on a conscience. Ibn Kathir's Arabic runs the same way, naming them crushing arguments and conclusive demonstrations. What the word clear adds is that nothing about them was murky or open to honest dispute. The proof set before Pharaoh left no reasonable room for doubt, so that refusing it would be a decision made against the light, not a failure to see it.",
            "bn": "সাদী এই প্রমাণকে আরেকটি আয়াতের সঙ্গে মেলান, যেখানে আল্লাহ বলেন, আমি মূসাকে অবশ্যই নয়টি স্পষ্ট নিদর্শন দিয়েছিলাম (১৭:১০১)। তাঁর ইঙ্গিত, সুলতান নিদর্শন থেকে আলাদা কোনো দান নয়, বরং নিদর্শনেরই প্রবল শক্তি, সত্যিকারের দলিল যেভাবে বিবেকের উপর চেপে বসে। ইবন কাসীরের আরবি তাফসীরও একই কথা বলে; সেখানে এগুলোকে বলা হয়েছে চূর্ণকারী দলিল আর চূড়ান্ত প্রমাণ। স্পষ্ট শব্দটা জানিয়ে দেয়, এগুলোর কিছুই ঘোলাটে ছিল না, সৎভাবে তর্ক করার মতো কোনো ফাঁকও ছিল না। ফেরাউনের সামনে রাখা প্রমাণ যুক্তিসংগত সন্দেহের কোনো জায়গা রাখেনি। তাই তা না মানা হতো আলো দেখেও আলোর বিরুদ্ধে সিদ্ধান্ত, আলো দেখতে না পাওয়া নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Recognised And Refused",
          "bn": "চিনেও অস্বীকার"
        },
        "p": [
          {
            "en": "A proof this clear changes what refusal even means. as-Sa'di points out that the chief of the obstinate himself came to know the truth and fought it anyway. He reads the sending together with a verse in Sura an-Naml: And they rejected them, while their own souls were convinced of them, out of injustice and haughtiness (27:14). The signs did their work; they reached the mind and settled there. What failed was not understanding but will. This is exactly why the Qur'an calls the authority clear, for the problem in the story was never that the evidence had come out thin or hard to follow.",
            "bn": "এত স্পষ্ট প্রমাণ থাকলে প্রত্যাখ্যানের মানেটাই পাল্টে যায়। সাদী দেখান, একগুঁয়েদের সরদার নিজেই সত্যটা জেনেছিল, তবু তার বিরুদ্ধে লড়েছিল। তিনি এই পাঠানোকে সূরা নামলের একটি আয়াতের সঙ্গে মিলিয়ে পড়েন: আর তারা সেগুলো অস্বীকার করল, অথচ তাদের অন্তর সেগুলোর ব্যাপারে নিশ্চিত হয়ে গিয়েছিল, জুলুম আর অহংকারবশত (২৭:১৪)। নিদর্শন তার কাজ করেছিল; মনে পৌঁছে সেখানে থিতু হয়েছিল। ব্যর্থ হয়েছিল বোঝা নয়, ইচ্ছা। ঠিক এ কারণেই কুরআন প্রমাণকে স্পষ্ট বলে: এই কাহিনিতে সমস্যা কখনোই দলিলের দুর্বলতা বা দুর্বোধ্যতা ছিল না।"
          },
          {
            "en": "The same pattern shows in Musa's own answer to Pharaoh, which as-Sa'di quotes: You have already known that none sent these down except the Lord of the heavens and the earth as clear insights (17:102). Knowledge and denial were seated in the one chest at once. The lesson for a reader is a sobering one: to understand a truth is not yet to submit to it, and a heart can look straight at the light and still turn its face from it. A clear authority saves nobody who has quietly decided beforehand that they do not wish to be saved.",
            "bn": "একই ধারা ফুটে ওঠে ফেরাউনের কাছে মূসার নিজের জবাবে, যা সাদী উদ্ধৃত করেন: তুমি তো জেনেই গেছ, আসমান ও জমিনের রব ছাড়া এসব স্পষ্ট অন্তর্দৃষ্টি হিসেবে আর কেউ নাজিল করেননি (১৭:১০২)। জ্ঞান আর অস্বীকার একই বুকের ভেতর একসঙ্গে বসে ছিল। পাঠকের জন্য শিক্ষাটা ভাবিয়ে তোলে: সত্য বোঝা মানেই তার কাছে নত হওয়া নয়, আর অন্তর আলোর দিকে সোজা তাকিয়েও তার থেকে মুখ ফিরিয়ে নিতে পারে। স্পষ্ট প্রমাণ তাকে বাঁচায় না, যে আগেভাগে চুপচাপ ঠিক করে রেখেছে সে বাঁচতে চায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Rank Of Harun",
          "bn": "হারূনের মর্যাদা"
        },
        "p": [
          {
            "en": "No commentary I consulted attaches a specific hadith to this verse; its lesson is carried by the wording itself. But the honour the verse gives Harun, named beside Musa and sent as his support, is echoed in a sound report the Prophet Muhammad ﷺ left about him. When he set out for the expedition to Tabuk, he left ʿAli (may Allah be pleased with him) in charge over Medina, and ʿAli asked whether he was really being left behind among the children and the women while the others marched.",
            "bn": "আমি যেসব তাফসীর দেখেছি, তার কোনোটিই এই আয়াতের সঙ্গে নির্দিষ্ট কোনো হাদিস যুক্ত করেনি; আয়াতের শিক্ষা তার শব্দগুলোতেই আছে। তবে আয়াতটি হারূনকে যে সম্মান দেয়, মূসার পাশে তাঁর নাম রেখে আর তাঁকে মূসার সহায় করে পাঠিয়ে, তার প্রতিধ্বনি পাওয়া যায় হারূন সম্পর্কে নবী মুহাম্মদ ﷺ-এর একটি সহিহ বর্ণনায়। তাবুক অভিযানে বের হওয়ার সময় তিনি আলী (রাঃ)-কে মদিনার দায়িত্বে রেখে যান। আলী (রাঃ) জিজ্ঞেস করেন, অন্যরা যখন অভিযানে যাচ্ছে, তখন কি সত্যিই তাঁকে শিশু আর নারীদের মাঝে রেখে যাওয়া হচ্ছে?"
          },
          {
            "en": "The Prophet ﷺ answered, in the wording recorded by al-Bukhari (no. 4416), Will you not be pleased that you are to me as Harun was to Musa, except that there is no prophet after me? Bukhari places the report among those he graded sound. The saying reaches for exactly the bond this verse names: Harun as the trusted deputy who stands in the prophet's place and carries his charge when he cannot. It confirms, from the Prophet's own mouth, how weighty a thing it was that Musa, at the hardest hour of his mission, was not made to go alone.",
            "bn": "নবী ﷺ জবাব দেন, বুখারীতে (নং ৪৪১৬) বর্ণিত ভাষায়: তুমি কি এতে খুশি নও যে, আমার কাছে তোমার স্থান মূসার কাছে হারূনের স্থানের মতো, শুধু এটুকু ছাড়া যে আমার পরে কোনো নবী নেই? বুখারী বর্ণনাটিকে তাঁর সহিহ বলে গণ্য বর্ণনাগুলোর মধ্যেই রেখেছেন। কথাটি ঠিক সেই সম্পর্কের দিকেই ইঙ্গিত করে, যা এই আয়াতে আছে: হারূন সেই বিশ্বস্ত প্রতিনিধি, নবী যখন থাকতে পারেন না তখন যিনি তাঁর জায়গায় দাঁড়ান আর তাঁর দায়িত্ব বহন করেন। নবী ﷺ-এর নিজের মুখের এই কথা নিশ্চিত করে, কত বড় ব্যাপার ছিল এটা যে মিশনের সবচেয়ে কঠিন সময়ে মূসাকে একা যেতে হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "When Destruction Ceased",
          "bn": "যখন ধ্বংস থামল"
        },
        "p": [
          {
            "en": "Both as-Sa'di and Ibn Kathir draw a striking conclusion from where this sending sits in the record. Ibn Kathir writes that after Allah revealed the Torah to Musa, He no longer wiped out whole nations with a single overwhelming calamity as He had before; instead He commanded the believers to strive against disbelief. as-Sa'di reaches the same reading and grounds it in Sura al-Qasas: And We gave Musa the Scripture, after We had destroyed the former generations, as insights for mankind (28:43). On this understanding, the sending of Musa marks a genuine turn in the way divine judgment falls upon peoples.",
            "bn": "সাদী আর ইবন কাসীর দুজনেই ঘটনাক্রমে এই পাঠানোর জায়গা থেকে একটা চমকপ্রদ সিদ্ধান্ত টানেন। ইবন কাসীর লেখেন, মূসার উপর তাওরাত নাজিলের পর আল্লাহ আর আগের মতো একটিমাত্র সর্বগ্রাসী আজাবে গোটা জাতিকে নিশ্চিহ্ন করেননি; বরং মুমিনদের হুকুম দিয়েছেন কুফরের বিরুদ্ধে সংগ্রাম করতে। সাদীও একই সিদ্ধান্তে পৌঁছান, আর এর ভিত্তি দেখান সূরা কাসাস থেকে: আগের প্রজন্মগুলোকে ধ্বংস করার পর আমি মূসাকে কিতাব দিয়েছিলাম, মানুষের জন্য অন্তর্দৃষ্টি হিসেবে (২৮:৪৩)। এই বোঝাপড়া অনুযায়ী, মূসাকে পাঠানোর মধ্য দিয়ে জাতিগুলোর উপর আল্লাহর ফয়সালা নেমে আসার ধরনে সত্যিকারের একটা মোড় আসে।"
          },
          {
            "en": "Two cautions belong here, and both should be said plainly. as-Sa'di notes that Pharaoh's own drowning is no exception to this shift, since it came before the Torah was sent down; the verse describes a change in the pattern, not a denial of what befell him. And the ruin the earlier verses report is exactly that, a report of what Allah did to named peoples long ago. It licenses nothing against any living person or community today. What the verse hands the believer is an errand and a proof to carry, never a warrant to raise a hand against anyone.",
            "bn": "এখানে দুটি সতর্কতা দরকার, আর দুটোই সোজাসুজি বলা উচিত। সাদী খেয়াল করান, ফেরাউনের ডুবে মরা এই পরিবর্তনের ব্যতিক্রম নয়, কারণ তা ঘটেছিল তাওরাত নাজিলের আগেই। আয়াতটি ধারার একটা বদলের কথা বলে, ফেরাউনের পরিণতিকে অস্বীকার করে না। আর আগের আয়াতগুলো যে ধ্বংসের কথা বলে, তা ঠিক তা-ই: বহু আগে নির্দিষ্ট কিছু জাতির সঙ্গে আল্লাহ যা করেছিলেন, তার বিবরণ। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। আয়াতটি মুমিনের হাতে তুলে দেয় একটা দায়িত্ব আর বহন করার মতো একটা প্রমাণ; কারও গায়ে হাত তোলার সনদ কখনোই নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent, Still Sending",
          "bn": "পাঠিয়েছেন, এখনো পাঠান"
        },
        "p": [
          {
            "en": "Taken by itself, the verse looks almost plain: God sent two brothers to a king, with signs and a clear proof. Read in its place, it opens into a whole way of understanding how God deals with people. He does not tire of sending. He does not send without evidence. And He does not always send the messenger by himself, for sometimes the mercy in the sending is simply the brother standing at his side. The proudest court on earth was offered the fullest proof, and its refusal, when it came, was the refusal of something it had genuinely understood.",
            "bn": "আলাদা করে দেখলে আয়াতটি প্রায় সাদামাটা: আল্লাহ দুই ভাইকে এক রাজার কাছে পাঠালেন, নিদর্শন আর স্পষ্ট প্রমাণসহ। কিন্তু প্রসঙ্গের ভেতরে রেখে পড়লে এখান থেকে বোঝা যায়, আল্লাহ মানুষের সঙ্গে কীভাবে আচরণ করেন। তিনি পাঠাতে ক্লান্ত হন না। তিনি প্রমাণ ছাড়া পাঠান না। আর তিনি রাসূলকে সবসময় একা পাঠান না; কখনো কখনো পাঠানোর ভেতরের রহমতটা হলো পাশে দাঁড়ানো এক ভাই। দুনিয়ার সবচেয়ে দাম্ভিক দরবারকে দেওয়া হয়েছিল সবচেয়ে পূর্ণ প্রমাণ। তাই শেষ পর্যন্ত তারা যা প্রত্যাখ্যান করল, তা ছিল এমন কিছু, যা তারা সত্যিই বুঝেছিল।"
          },
          {
            "en": "That leaves the reader with a quiet question rather than a distant history. The same God still sends people toward hard and frightening tasks, still equips them with what they need in order to see the way, and still places helpers within their reach before they notice. The verse invites me to ask for both before I set out: the clarity to know that I am standing in the right, and the companion who will confirm me and shoulder part of the weight. Musa asked, and Harun was given to him. That asking has never been closed.",
            "bn": "এতে পাঠকের হাতে দূরের কোনো ইতিহাস নয়, বরং একটা চুপচাপ প্রশ্ন থেকে যায়। সেই একই আল্লাহ আজও মানুষকে কঠিন আর ভয়ের কাজের দিকে পাঠান, পথ দেখার জন্য যা দরকার তা দিয়ে সাজিয়ে দেন, আর তারা টের পাওয়ার আগেই সহযোগীদের তাদের নাগালে রেখে দেন। আয়াতটি আমাকে ডাকে বেরিয়ে পড়ার আগে দুটোই চেয়ে নিতে: আমি যে সঠিকের উপর দাঁড়িয়ে আছি তা জানার স্বচ্ছতা, আর সেই সঙ্গী যে আমাকে সত্যায়ন করবে আর বোঝার একটা অংশ কাঁধে নেবে। মূসা চেয়েছিলেন, আর হারূনকে তাঁকে দেওয়া হয়েছিল। সেই চাওয়ার দরজা কখনো বন্ধ হয়নি।"
          }
        ]
      }
    ]
  },
  "23:46": {
    "sections": [
      {
        "h": {
          "en": "The Court the Sending Reached",
          "bn": "যে দরবারে বার্তা পৌঁছাল"
        },
        "p": [
          {
            "en": "Ila Fir'awna wa mala'ihi: to Pharaoh and his chiefs. The verse does not begin a new sentence. It finishes what 23:45 began, where Allah sent Musa and his brother Harun (AS) with His signs and a clear authority; that sending has its own page here and is not retold. What this verse adds is the address and the reply. Of its seven Arabic words, three name who received the message and four report how they received it. Before the reader hears anything more about the proofs, he hears what the proud did with them.",
            "bn": "ইলা ফিরআওনা ওয়া মালাইহি: ফেরাউন ও তার প্রধানদের কাছে। আয়াতটি নতুন কোনো বাক্য শুরু করে না। ২৩:৪৫ আয়াতে যে বাক্য শুরু হয়েছিল, এখানে তা শেষ হয়। সেখানে আল্লাহ মূসা ও তাঁর ভাই হারূন (আঃ)-কে নিদর্শন আর সুস্পষ্ট প্রমাণসহ পাঠিয়েছেন। সেই প্রেরণের আলোচনা আলাদা পাতায় আছে, এখানে আর বলা হবে না। এ আয়াত যোগ করে দুটি জিনিস: বার্তা কার কাছে গেল, আর তারা কী জবাব দিল। আরবিতে মোট সাতটি শব্দ। তিনটি জানায় বার্তা কে পেল, বাকি চারটি জানায় কীভাবে তারা তা গ্রহণ করল। প্রমাণ নিয়ে আর কিছু শোনার আগেই পাঠক শোনে, অহংকারীরা সেই প্রমাণ নিয়ে কী করল।"
          },
          {
            "en": "The commentators name the address plainly. At-Tabari, on the sentence's first half in 23:45, has the two brothers sent to Pharaoh and to the nobles of his people from the Copts. Al-Muyassar, commenting on the two verses together, calls him Pharaoh, the ruler of Egypt, and his chiefs the nobles of his people. As-Sa'di, also reading the pair as one, gives a single name for the chiefs: such as Haman, and others among their leaders. The verse itself names no one beside Pharaoh. It says only that the message went to the man at the top and to the circle around him.",
            "bn": "কার কাছে বার্তা গেল, তাফসীরকারেরা তা সোজাসুজি বলে দেন। বাক্যের প্রথম অর্ধেক, অর্থাৎ ২৩:৪৫ আয়াতের আলোচনায় তাবারী বলেন, দুই ভাইকে পাঠানো হয়েছিল ফেরাউন আর তার কওমের কিবতী অভিজাতদের কাছে। মুয়াসসার দুটি আয়াত একসঙ্গে ব্যাখ্যা করে। তার ভাষায় ফেরাউন মিসরের শাসক, আর প্রধানরা তার কওমের সম্ভ্রান্ত লোকজন। সা'দীও দুই আয়াত একসঙ্গে পড়েন, এবং প্রধানদের মধ্যে একটি নাম উল্লেখ করেন: যেমন হামান, আর তাদের অন্যান্য নেতা। আয়াত নিজে ফেরাউন ছাড়া আর কারও নাম নেয় না। শুধু জানায়, বার্তা গিয়েছিল শীর্ষে বসা মানুষটির কাছে, আর তাকে ঘিরে থাকা লোকদের কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Stood Beside Him",
          "bn": "যারা তার পাশে দাঁড়িয়ে ছিল"
        },
        "p": [
          {
            "en": "Mala' is rendered here as chiefs or establishment, and at-Tabari and al-Muyassar both gloss it as ashraf, the nobles. The Qur'an names this same circle elsewhere. In 28:38 Pharaoh turns to it, O eminent ones, ya ayyuha l-mala', and tells them he knows of no god for them other than himself. In 10:75, from the Yunus passage as-Sa'di cites in his comment here, Musa and Harun are again sent to Pharaoh and his mala'. The verse could have named the king alone. It names his court with him, because the message was addressed to both.",
            "bn": "মালা শব্দের অনুবাদ এখানে প্রধানগণ বা পারিষদবর্গ। তাবারী ও মুয়াসসার দুজনেই এর ব্যাখ্যা দেন আশরাফ দিয়ে, অর্থাৎ সম্ভ্রান্ত লোকজন। কুরআন অন্য জায়গাতেও এই একই মহলের কথা বলে। ২৮:৩৮ আয়াতে ফেরাউন তাদের দিকে ফিরে বলে: হে পারিষদবর্গ, ইয়া আইয়ুহাল মালা। তারপর জানায়, সে নিজে ছাড়া তাদের আর কোনো ইলাহ আছে বলে সে জানে না। সা'দী এখানে সূরা ইউনুসের যে অংশ উদ্ধৃত করেন, তার ১০:৭৫ আয়াতেও মূসা ও হারূন (আঃ)-কে পাঠানো হয় ফেরাউন ও তার মালার কাছে। আয়াত চাইলে শুধু রাজার নাম নিতে পারত। কিন্তু সে রাজার সঙ্গে তার দরবারকেও উল্লেখ করে, কারণ বার্তা দুই পক্ষকেই লক্ষ্য করে এসেছিল।"
          },
          {
            "en": "So the verbs that follow are plural: fa-stakbaru, they were arrogant, and kanu, they were. Ibn Kathir, in his Arabic comment on this verse, puts it in his own words: Pharaoh and his people were too proud to follow the two brothers and to submit to their command. The refusal was not one man's whim carried out by frightened servants. It was shared. A tyrant's pride needs a court to agree with it, repeat it and carry it out, and the verse holds that court to account in the same breath as the man it served.",
            "bn": "তাই পরের ক্রিয়াগুলো বহুবচন: ফাসতাকবারূ, তারা অহংকার করল, আর কানূ, তারা ছিল। ইবন কাসীর এ আয়াতের আরবি তাফসীরে কথাটা নিজের ভাষায় বলেন: ফেরাউন আর তার কওম দুই ভাইকে মানতে এবং তাঁদের নির্দেশের সামনে মাথা নোয়াতে অহংকার করেছিল। প্রত্যাখ্যানটা কোনো একজনের খেয়াল ছিল না, যা ভীত চাকরেরা শুধু পালন করে গেছে। এর ভাগীদার ছিল সবাই। জালিমের অহংকার টিকে থাকে দরবারের জোরে। কেউ তাতে সায় দেয়, কেউ তা মুখে মুখে ছড়ায়, কেউ তা কার্যকর করে। আয়াত তাই যার সেবা তারা করত, তার সঙ্গে একই নিঃশ্বাসে সেই দরবারকেও দায়ী করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Too Great to Follow",
          "bn": "মানতে গিয়ে নিজেকে বড় ভাবা"
        },
        "p": [
          {
            "en": "Fa-stakbaru: and they were arrogant. The fa joins the reply to the sending with no pause, as if nothing stood between proof offered and proof refused. The commentators supply what the court held itself too great for. At-Tabari: too proud to follow the two, and to believe in what they had brought from Allah. Ibn Kathir: too proud to follow them and to submit to their command. Al-Muyassar: too proud to believe in Musa and his brother. Al-Baghawi compresses it into one verb, ta'azzamu 'ani l-iman: they made themselves too great for faith.",
            "bn": "ফাসতাকবারূ: আর তারা অহংকার করল। ফা অব্যয়টি প্রেরণের সঙ্গে জবাবকে জুড়ে দেয় কোনো বিরতি ছাড়া। যেন প্রমাণ পেশ করা আর প্রমাণ ফিরিয়ে দেওয়ার মাঝে কিছুই ছিল না। দরবার কোন জিনিসের চেয়ে নিজেকে বড় ভেবেছিল, তাফসীরকারেরা তা খুলে বলেন। তাবারীর মতে, দুই ভাইকে মানা আর আল্লাহর কাছ থেকে তাঁরা যা এনেছিলেন তাতে ঈমান আনা। ইবন কাসীরের মতে, তাঁদের অনুসরণ করা আর তাঁদের নির্দেশ মেনে চলা। মুয়াসসারের মতে, মূসা ও তাঁর ভাইয়ের উপর ঈমান আনা। বাগাভী সবটা একটি ক্রিয়ায় গুটিয়ে আনেন, তাআজ্জামূ আনিল ঈমান: ঈমানের চেয়ে তারা নিজেদের বড় ভেবেছিল।"
          },
          {
            "en": "As-Sa'di splits the arrogance in two. They were too proud, he says, to believe in Allah, and they were arrogant against His prophets. The distinction matters. Pride can look like a quarrel with people only, a refusal to be outranked by two men who had come from among those the court ruled. As-Sa'di's reading shows the quarrel with the messengers was, underneath, a quarrel with Him who sent them. To look down on the bearer of the message was already to turn away from its Sender, whatever the court told itself about the two men in front of it.",
            "bn": "সা'দী এই অহংকারকে দুই ভাগে ভাগ করেন। তাঁর ভাষায়, তারা আল্লাহর উপর ঈমান আনতে অহংকার করেছিল, আর তাঁর নবীদের উপর নিজেদের বড় দেখিয়েছিল। এই পার্থক্যটা গুরুত্বপূর্ণ। অহংকারকে মনে হতে পারে শুধু মানুষের সঙ্গে ঝগড়া। দরবার যাদের শাসন করত, তাদেরই ভেতর থেকে আসা দুজন মানুষ তাদের উপরে উঠে যাবে, এটা তারা মানবে না। সা'দীর পাঠ দেখিয়ে দেয়, রসূলদের সঙ্গে এই ঝগড়ার তলায় ছিল তাঁদের প্রেরকের সঙ্গে ঝগড়া। সামনে দাঁড়ানো দুই মানুষ সম্পর্কে দরবার নিজেকে যা-ই বোঝাক, বার্তাবাহককে তুচ্ছ করা মানেই ছিল বার্তার মালিক থেকে মুখ ফিরিয়ে নেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "High Before Musa Came",
          "bn": "মূসা আসার আগেই উঁচু আসনে"
        },
        "p": [
          {
            "en": "Then the second clause: wa kanu qawman 'alin, and they were a haughty people. As-Sa'di reads it as the cause of the first. 'Alin, he says, means their description was 'uluw, qahr and fasad in the land: loftiness, domination and corruption. For that reason the arrogance came out of them, and from such people it is no surprise. On his reading the court did not become proud on the day Musa arrived. It met him with a pride it already had, the settled habit of people used to standing over others, so the refusal was only that habit showing itself.",
            "bn": "তারপর দ্বিতীয় অংশ: ওয়া কানূ কওমান আলীন, আর তারা ছিল এক উদ্ধত জাতি। সা'দী একে প্রথম অংশের কারণ হিসেবে পড়েন। তাঁর ব্যাখ্যায় আলীন মানে, তাদের পরিচয়ই ছিল দেশে উলুউ, কাহর আর ফাসাদ: নিজেকে উঁচুতে তোলা, অন্যকে দমিয়ে রাখা আর বিপর্যয় ছড়ানো। এ কারণেই তাদের কাছ থেকে অহংকার প্রকাশ পেয়েছে, আর এমন লোকের কাছে এটা অবাক হওয়ার মতো কিছু নয়। তাঁর পাঠ অনুযায়ী মূসা (আঃ) যেদিন এলেন, সেদিন দরবার নতুন করে অহংকারী হয়নি। অন্যের মাথার উপর দাঁড়িয়ে থাকতে অভ্যস্ত মানুষের পুরোনো স্বভাব নিয়েই তারা তাঁর মুখোমুখি হয়েছিল। প্রত্যাখ্যান ছিল সেই স্বভাবেরই বহিঃপ্রকাশ।"
          },
          {
            "en": "The Qur'an sets the same two words side by side in one other place, in the question put to Iblis when he refused to bow: Were you arrogant, or were you among the haughty? (38:75). Istakbara and 'alin stand together there as they do here. None of the commentaries fetched for this verse draws that link, and nothing here is built on it. But the echo is in the text itself, and it gives a reader something to weigh: arrogance can be the choice of a single moment, or it can be the ground a person was already standing on when the moment came.",
            "bn": "কুরআনে আরেক জায়গায় এই দুটি শব্দ পাশাপাশি এসেছে। সিজদা করতে অস্বীকার করার পর ইবলীসকে প্রশ্ন করা হয়েছিল: তুমি কি অহংকার করলে, নাকি তুমি উদ্ধতদের একজন? (৩৮:৭৫)। সেখানে ইস্তাকবারা আর আলীন একসঙ্গে, যেমন এখানে। এ আয়াতের জন্য যেসব তাফসীর আনা হয়েছে, তার কোনোটিই এই সংযোগ টানে না, আর এখানকার কোনো কথা এর উপর দাঁড়িয়ে নেই। তবে প্রতিধ্বনিটা কুরআনের শব্দেই আছে, আর পাঠককে তা ভাবার মতো একটা জিনিস দেয়। অহংকার কখনো এক মুহূর্তের সিদ্ধান্ত। আবার কখনো তা সেই জমিন, যার উপর মানুষটা মুহূর্তটা আসার আগে থেকেই দাঁড়িয়ে ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Raised Above Whom?",
          "bn": "কার মাথার উপরে?"
        },
        "p": [
          {
            "en": "Over whom were they high? The commentators give two answers. At-Tabari's own gloss looks down the ladder: they were 'alin over the people of their region and those in their land, the Children of Israel and others, through injustice, subduing them. Al-Qurtubi and al-Baghawi say much the same in fewer words, proud and subduing others through injustice, and al-Muyassar has them overbearing towards people. Al-Qurtubi adds the verse behind it: Indeed, Pharaoh exalted himself in the land (28:4), which goes on to describe him splitting its people into factions and oppressing one of them.",
            "bn": "তারা উঁচু ছিল কার উপরে? এখানে তাফসীরকারেরা দুই রকম জবাব দেন। তাবারীর নিজের ব্যাখ্যা নিচের দিকে তাকায়। তাঁর ভাষায়, তারা নিজেদের এলাকার মানুষ আর দেশের বাসিন্দাদের উপর, বনী ইসরাঈল ও অন্যদের উপর, জুলুমের মাধ্যমে উঁচু হয়ে ছিল, তাদের দমিয়ে রেখেছিল। কুরতুবী আর বাগাভী অল্প কথায় প্রায় একই কথা বলেন: অহংকারী, জুলুম করে অন্যদের দমিয়ে রাখত। মুয়াসসার বলে, তারা মানুষের উপর চড়াও হয়ে থাকত। কুরতুবী এর পেছনের আয়াতটিও যোগ করেন: নিশ্চয়ই ফেরাউন দেশে উদ্ধত হয়ে উঠেছিল (২৮:৪)। সেই আয়াত আরও বলে, সে দেশের মানুষকে নানা দলে ভাগ করে তাদের একটি দলকে দুর্বল করে রেখেছিল।"
          },
          {
            "en": "Then at-Tabari relays a second reading from Ibn Zayd, through Yunus and Ibn Wahb. Ibn Zayd looks up instead of down: they rose above their messengers and disobeyed their Lord, and that, he says, was their 'uluw. On this reading the height in question is the one they claimed over the men Allah had sent to them. At-Tabari sets the two readings one after the other and does not argue between them, and this reading leaves them there. Both describe the same people; one measures their pride by those they crushed, the other by those they would not hear.",
            "bn": "এরপর তাবারী ইবন যায়দের আরেকটি পাঠ বর্ণনা করেন, ইউনুস ও ইবন ওয়াহবের সূত্রে। ইবন যায়দ নিচে নয়, তাকান উপরের দিকে। তাঁর ভাষায়, তারা নিজেদের রসূলদের উপর উঁচু হয়েছিল আর তাদের রবের নাফরমানি করেছিল, এটাই ছিল তাদের উলুউ। এই পাঠে প্রশ্নটা সেই উচ্চতার, যা তারা আল্লাহর পাঠানো মানুষদের উপর দাবি করেছিল। তাবারী দুটি পাঠ পরপর রাখেন, কোনোটির পক্ষে বা বিপক্ষে যুক্তি দেন না। এখানেও দুটি সেভাবেই থাকল। দুটিই একই মানুষদের বর্ণনা। একটি তাদের অহংকার মাপে যাদের তারা পিষে রেখেছিল তাদের দিয়ে, অন্যটি মাপে যাদের কথা তারা শুনতে চায়নি তাদের দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Word Chosen Here",
          "bn": "এখানে বাছাই করা একটি শব্দ"
        },
        "p": [
          {
            "en": "Twice elsewhere the Qur'an gives the court's response in nearly the same words and ends on a different one. Of the plagues sent on Pharaoh's people it says: but they were arrogant and were a criminal people (7:133). In the Yunus passage as-Sa'di cites, Musa and Harun are sent to Pharaoh and his chiefs, but they behaved arrogantly and were a criminal people (10:75). Both close on mujrimin. Only here does the sentence close on 'alin. The word criminal names what the court did; the word haughty names the height from which it was done.",
            "bn": "কুরআনে আরও দুই জায়গায় দরবারের এই জবাবের বর্ণনা প্রায় একই শব্দে এসেছে, শুধু শেষ শব্দটা আলাদা। ফেরাউনের কওমের উপর পাঠানো বিপদগুলোর কথা বলে কুরআন বলে: কিন্তু তারা অহংকার করল, তারা ছিল এক অপরাধী জাতি (৭:১৩৩)। সা'দী সূরা ইউনুসের যে অংশ উদ্ধৃত করেন, সেখানে মূসা ও হারূন (আঃ)-কে ফেরাউন ও তার প্রধানদের কাছে পাঠানো হয়, কিন্তু তারা অহংকার করে, তারা ছিল এক অপরাধী সম্প্রদায় (১০:৭৫)। দুই জায়গাতেই শেষ শব্দ মুজরিমীন। শুধু এখানে বাক্যটা শেষ হয় আলীন দিয়ে। অপরাধী শব্দটি বলে দরবার কী করেছিল। উদ্ধত শব্দটি বলে, কোন উচ্চতা থেকে তারা তা করেছিল।"
          },
          {
            "en": "Ibn Zayd, as at-Tabari relays him, did not leave the word inside Pharaoh's palace. Having explained it, he recited: That home of the Hereafter We assign to those who do not desire exaltedness upon the earth or corruption (28:83). The word there is 'uluw, the very quality this verse names, and as-Sa'di's gloss here puts loftiness and corruption in the land in one list. The recitation turns a description of a long-gone court into a condition for every reader. The home of the Hereafter is promised to those who do not want what that court wanted.",
            "bn": "তাবারীর বর্ণনায় ইবন যায়দ শব্দটাকে ফেরাউনের প্রাসাদের ভেতরে আটকে রাখেননি। ব্যাখ্যা দেওয়ার পর তিনি তিলাওয়াত করেন: সেই আখিরাতের ঘর আমি তাদের জন্য রেখেছি, যারা পৃথিবীতে ঔদ্ধত্য আর বিপর্যয় চায় না (২৮:৮৩)। সেখানে শব্দটি উলুউ, ঠিক যে গুণের কথা এ আয়াত বলছে। সা'দীর ব্যাখ্যাতেও এখানে একই তালিকায় আসে দেশে নিজেকে উঁচু করা আর বিপর্যয় ছড়ানো। এই তিলাওয়াত বহু আগে বিলীন এক দরবারের বর্ণনাকে প্রত্যেক পাঠকের জন্য একটা শর্তে পরিণত করে। আখিরাতের ঘরের প্রতিশ্রুতি তাদের জন্য, যারা সেই দরবারের চাওয়াটা চায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard in Their Own Reply",
          "bn": "তাদের নিজেদের জবাবেই শোনা যায়"
        },
        "p": [
          {
            "en": "The next verse lets the court speak, and its words show what 'alin sounded like from inside: Should we believe two men like ourselves while their people are for us in servitude? (23:47). That verse will have its own page; here it is enough to point at it. Ibn Kathir, in the abridged English commentary on this passage, joins the two verses: Pharaoh and his people were too arrogant to follow the brothers because they were human beings, just as earlier nations had denied human messengers. They were, he says, of a similar mentality.",
            "bn": "পরের আয়াতে দরবার নিজেই কথা বলে, আর সেই কথা থেকে বোঝা যায় ভেতর থেকে আলীন শব্দটা কেমন শোনাত: আমরা কি আমাদেরই মতো দুজন মানুষের উপর ঈমান আনব, অথচ তাদের কওম আমাদের দাসত্ব করে? (২৩:৪৭)। সেই আয়াতের আলাদা পাতা থাকবে, এখানে শুধু তার দিকে ইঙ্গিত করাই যথেষ্ট। ইবন কাসীর সংক্ষিপ্ত ইংরেজি তাফসীরে এ অংশের আলোচনায় দুই আয়াতকে জুড়ে দেন। তাঁর কথায়, ফেরাউন আর তার কওম দুই ভাইকে মানতে অহংকার করেছিল, কারণ তাঁরা ছিলেন মানুষ। আগের জাতিগুলোও ঠিক এভাবে মানুষ রসূলদের অস্বীকার করেছিল। তাঁর ভাষায়, তাদের মানসিকতা ছিল একই রকম।"
          },
          {
            "en": "At-Tabari, on 23:47, relays Ibn Zayd once more, putting the court's reasoning into plain words: shall we go and raise them above us and be beneath them, when today we are above them and they are beneath us? Ibn Zayd then recites the court's charge from another surah, that the brothers wanted grandeur in the land for themselves (10:78), and glosses that grandeur as al-'uluw fi l-ard. The court accused the two messengers of wanting exactly what it already held. In 23:48 the account closes in four words: they denied them, and were among the destroyed.",
            "bn": "২৩:৪৭ আয়াতের আলোচনায় তাবারী আবার ইবন যায়দের কথা আনেন, যেখানে দরবারের যুক্তিটা খোলাখুলি বলা হয়েছে: আমরা কি গিয়ে তাদের আমাদের মাথার উপর তুলব আর নিজেরা তাদের নিচে থাকব, অথচ আজ আমরা তাদের উপরে আর তারা আমাদের নিচে? তারপর ইবন যায়দ আরেক সূরা থেকে দরবারের অভিযোগটা তিলাওয়াত করেন: দুই ভাই চায় দেশে তাদের নিজেদের প্রাধান্য (১০:৭৮)। সেই প্রাধান্যের ব্যাখ্যা তিনি দেন আল-উলুউ ফিল আরদ দিয়ে, অর্থাৎ দেশে নিজেকে উঁচু করা। যা দরবারের হাতে আগে থেকেই ছিল, ঠিক সেটা চাওয়ার অভিযোগ তারা তুলল দুই রসূলের বিরুদ্ধে। ২৩:৪৮ আয়াতে মাত্র চারটি শব্দে হিসাব শেষ হয়: তারা দুজনকে মিথ্যাবাদী বলল, আর ধ্বংসপ্রাপ্তদের দলে মিশে গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "Pride Defined in Two Clauses",
          "bn": "দুই কথায় অহংকারের সংজ্ঞা"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it. A sound narration on pride in general, not tied to this verse, names both readings met above. Muslim records it in his Sahih (no. 91) from 'Abdullah ibn Mas'ud: the Prophet ﷺ said, No one will enter Paradise who has in his heart the weight of a speck of pride. A man said, A man likes his garment to be fine and his sandals fine. He said, Allah is beautiful and loves beauty. Pride is disdaining the truth and looking down on people.",
            "bn": "এ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করে না। তবে অহংকার নিয়ে সাধারণভাবে একটি সহীহ বর্ণনা আছে, যা এ আয়াতের সঙ্গে যুক্ত নয়, অথচ উপরের দুটি পাঠই তাতে ধরা পড়ে। মুসলিম তাঁর সহীহ গ্রন্থে (নং ৯১) আবদুল্লাহ ইবন মাসউদ (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: যার অন্তরে অণু পরিমাণ অহংকার আছে, সে জান্নাতে প্রবেশ করবে না। একজন বলল, মানুষ তো চায় তার পোশাক সুন্দর হোক, জুতা সুন্দর হোক। তিনি বললেন: আল্লাহ সুন্দর, তিনি সৌন্দর্য ভালোবাসেন। অহংকার হলো সত্যকে অগ্রাহ্য করা আর মানুষকে তুচ্ছ জ্ঞান করা।"
          },
          {
            "en": "The two halves of that definition fit the two readings of 'alin closely. To disdain the truth is the court's answer to the signs, the height Ibn Zayd measured against the messengers. To look down on people is the height at-Tabari and al-Muyassar describe, over the Children of Israel and the weak of the land. The narration is not commentary on this verse, and no reading of the verse rests on it. But it shows that the vice of Pharaoh's court is not a vice of kings alone. Its smallest weight, carried by anyone, is enough to keep a heart outside Paradise.",
            "bn": "সংজ্ঞার দুটি অংশ আলীন শব্দের দুটি পাঠের সঙ্গে বেশ মিলে যায়। সত্যকে অগ্রাহ্য করা হলো নিদর্শনের জবাবে দরবারের আচরণ, ইবন যায়দ যে উচ্চতা মেপেছিলেন রসূলদের সামনে। মানুষকে তুচ্ছ করা হলো সেই উচ্চতা, যার কথা তাবারী আর মুয়াসসার বলেন, বনী ইসরাঈল আর দেশের দুর্বল মানুষদের উপর। বর্ণনাটি এ আয়াতের তাফসীর নয়, আয়াতের কোনো পাঠও এর উপর দাঁড়িয়ে নেই। তবু এটা দেখিয়ে দেয়, ফেরাউনের দরবারের রোগ শুধু রাজাদের রোগ নয়। যে কারও অন্তরে এর সামান্যতম ওজনও জান্নাতের বাইরে রেখে দেওয়ার জন্য যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "No Label for Anyone Living",
          "bn": "জীবিত কারও গায়ের তকমা নয়"
        },
        "p": [
          {
            "en": "This needs saying firmly. The verse describes what it describes: one ruler and one court, long gone, who were brought clear proofs, refused them, and were judged by Allah. It licenses nothing against any living ruler, government, people or community. 'Alin is Allah's verdict on a case He has closed, and the knowledge of hearts it rests on is His alone. To call a present-day opponent Pharaoh, or his supporters Pharaoh's court, borrows the Qur'an's verdict for a quarrel it never judged, and makes the speaker one who sets himself above others, the very thing the verse condemns.",
            "bn": "কথাটা জোর দিয়ে বলা দরকার। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: বহু আগে বিলীন একজন শাসক আর একটি দরবার, যাদের সামনে সুস্পষ্ট প্রমাণ এসেছিল, তারা তা ফিরিয়ে দিয়েছিল, আর আল্লাহ তাদের বিচার করেছেন। কোনো জীবিত শাসক, সরকার, জাতি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আলীন হলো এমন এক মামলায় আল্লাহর রায়, যা তিনি নিজেই নিষ্পত্তি করেছেন। যে অন্তরের জ্ঞানের উপর এ রায় দাঁড়িয়ে, তা কেবল তাঁরই। আজকের কোনো প্রতিপক্ষকে ফেরাউন আর তার সমর্থকদের ফেরাউনের দরবার বলা মানে, কুরআন যে বিবাদের বিচারই করেনি, তাতে কুরআনের রায় ধার করা। তাতে বক্তা নিজেই হয়ে যায় অন্যের উপর নিজেকে উঁচু করা মানুষ, ঠিক যাকে আয়াত নিন্দা করে।"
          },
          {
            "en": "The verse's proper use is the inward one. The court's refusal took a moment, but the height it came from took years, built in daily dealings with people it counted as beneath it. So the question it leaves is small and personal. Over whom do I stand a little high: a junior colleague, a younger sibling, someone who works in my home, someone with less learning than mine? And if the truth reached me tomorrow through one of them, would I hear it, or would my answer already be waiting, as the court's answer was waiting for Musa?",
            "bn": "আয়াতের আসল ব্যবহার নিজের ভেতরের দিকে। দরবারের প্রত্যাখ্যানে লেগেছিল এক মুহূর্ত। কিন্তু যে উচ্চতা থেকে তা এসেছিল, তা গড়ে উঠেছিল বছরের পর বছর, যাদের তারা নিচু ভাবত তাদের সঙ্গে প্রতিদিনের আচরণে। তাই আয়াত যে প্রশ্নটা রেখে যায়, তা ছোট আর একান্ত নিজের। আমি কার উপর একটু উঁচু হয়ে দাঁড়িয়ে আছি? অফিসের কোনো কনিষ্ঠ সহকর্মী, ছোট ভাই বা বোন, ঘরে কাজ করা কোনো মানুষ, কিংবা আমার চেয়ে কম জানা কেউ? কাল যদি তাদের কোনো একজনের মুখ দিয়ে সত্য আমার কাছে আসে, আমি কি তা শুনব? নাকি মূসা (আঃ)-এর জন্য দরবারের জবাব যেমন তৈরি ছিল, আমার জবাবও তেমনি আগে থেকেই তৈরি থাকবে?"
          }
        ]
      }
    ]
  },
  "23:50": {
    "sections": [
      {
        "h": {
          "en": "After the Denied Prophets",
          "bn": "প্রত্যাখ্যাত নবীদের পরে"
        },
        "p": [
          {
            "en": "This verse lands at the close of a roll-call. In the ayat just before it, God sends His messengers in succession and every nation denies its messenger (23:44); then Musa (AS) and his brother Harun (AS) go to Pharaoh with clear signs (23:45), and the arrogant are counted among the destroyed (23:48). Right after that story of denial and ruin, the Qur'an turns to the son of Maryam and his mother, and instead of another warning it sets down a sign wrapped in mercy. Where the verse sits is the first thing to notice.",
            "bn": "আয়াতটি এসেছে এক লম্বা তালিকার শেষে। ঠিক আগের আয়াতগুলোতে আল্লাহ একের পর এক তাঁর রাসূলদের পাঠান, আর প্রতিটি জাতি তার রাসূলকে অস্বীকার করে (২৩:৪৪)। এরপর মূসা (আঃ) ও তাঁর ভাই হারূন (আঃ) সুস্পষ্ট নিদর্শন নিয়ে ফেরাউনের কাছে যান (২৩:৪৫), আর অহংকারীরা ধ্বংসপ্রাপ্তদের কাতারে গিয়ে দাঁড়ায় (২৩:৪৮)। অস্বীকার আর ধ্বংসের সেই কাহিনির পরপরই কুরআন ফিরে তাকায় মারইয়ামের ছেলে আর তাঁর মায়ের দিকে। আরেকটা সতর্কবাণীর বদলে এখানে রাখা হয় রহমতে মোড়া এক নিদর্শন। আয়াতটি কোথায় বসেছে, সেটাই প্রথমে লক্ষ করার মতো।"
          },
          {
            "en": "The commentators read this as one link in a long chain of prophethood. Ma'arif al-Qur'an, drawing on Bayan-ul-Qur'an, notes that a tyrant was bent on killing Isa (AS) from his very childhood, and that he and his mother escaped and, by God's grace, found a place on a height where they lived in peace until he reached maturity and was entrusted with prophethood. The verse names the shelter, not the flight; God chose to record the ground where the two of them came to rest.",
            "bn": "তাফসীরকারেরা একে দেখেন নবুওয়াতের এক দীর্ঘ ধারার একটি কড়ি হিসেবে। মাআরিফুল কুরআন, বায়ানুল কুরআনের সূত্রে, জানায় যে এক অত্যাচারী শাসক ছোটবেলা থেকেই ঈসা (আঃ)-কে হত্যা করতে উঠেপড়ে লেগেছিল। তিনি আর তাঁর মা পালিয়ে যান, আর আল্লাহর অনুগ্রহে উঁচু এক জায়গায় আশ্রয় পান, যেখানে শান্তিতে বসবাস করতে থাকেন যতদিন না তিনি পূর্ণবয়সে পৌঁছান আর নবুওয়াত পান। আয়াতটি পালানোর কথা বলে না, আশ্রয়ের কথা বলে। দুজন যেখানে থিতু হয়েছিলেন সেই জমিটাই আল্লাহ লিখে রাখলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "One Sign, Not Two",
          "bn": "দুই নয়, এক নিদর্শন"
        },
        "p": [
          {
            "en": "Read the words closely. God made \"the son of Maryam and his mother a sign\" — a sign, in the singular, though two people are named. at-Tabari records from Qatada that she bore him without a father, and for that reason the verse kept the singular even while it mentioned both Maryam and her son. The child cannot stand as a sign apart from the mother who carried him. The wonder is the two of them together, and the grammar holds them inside a single word.",
            "bn": "শব্দগুলো একটু খেয়াল করে পড়ুন। আল্লাহ \"মারইয়ামের ছেলে আর তাঁর মাকে\" বানিয়েছেন \"এক নিদর্শন\": নিদর্শন একবচনে, যদিও নাম এসেছে দুজনের। তাবারী কাতাদা থেকে বর্ণনা করেন, মারইয়াম পিতা ছাড়াই তাঁকে জন্ম দিয়েছিলেন; এ কারণেই আয়াতে মারইয়াম আর তাঁর ছেলে দুজনের কথা থাকলেও শব্দটি একবচনই রয়ে গেছে। যে মা তাঁকে গর্ভে ধরেছেন, তাঁকে বাদ দিয়ে ছেলেকে আলাদা নিদর্শন বলা যায় না। বিস্ময়টা দুজন মিলেই, আর ব্যাকরণ তাঁদের একটিমাত্র শব্দে ধরে রেখেছে।"
          },
          {
            "en": "al-Baghawi weighs the same point. He asks why the verse did not say \"two signs,\" and reports two readings: that their whole affair is one sign, or that each of them is a sign, as the Qur'an says \"each of the two gardens brought forth its fruit\" (18:33) with a singular verb for a pair. Either way the mother is not a backdrop to her son. She stands inside the sign, named before the shelter, and God gave the refuge to the two of them alike.",
            "bn": "বাগাভীও বিষয়টি খতিয়ে দেখেন। তিনি প্রশ্ন তোলেন, আয়াত কেন \"দুটি নিদর্শন\" বলল না, আর দুটি ব্যাখ্যা উল্লেখ করেন: হয় তাঁদের গোটা ব্যাপারটাই এক নিদর্শন, নয়তো তাঁদের প্রত্যেকেই এক একটি নিদর্শন, যেমন কুরআন বলে \"দুই বাগানের প্রত্যেকটিই তার ফল দিল\" (১৮:৩৩), যেখানে জোড়ার জন্য একবচন ক্রিয়া এসেছে। যেভাবেই পড়া হোক, মা এখানে ছেলের কাহিনির পটভূমি মাত্র নন। তিনি নিদর্শনের ভেতরেই আছেন, আশ্রয়ের কথার আগেই তাঁর নাম এসেছে, আর আল্লাহ আশ্রয় দিয়েছেন দুজনকেই সমানভাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Birth Without a Father",
          "bn": "পিতা ছাড়া এক জন্ম"
        },
        "p": [
          {
            "en": "What exactly is the sign? Ibn Kathir answers that Isa (AS) and Maryam are a decisive proof of God's power to do whatever He wills. He lays it out in four steps: God created Adam (AS) with neither father nor mother, created Hawwa from a male without a female, created Isa (AS) from a female without a male, and created the rest of mankind from a male and a female together. The birth without a father completes a set that only God's hand could ever arrange.",
            "bn": "নিদর্শনটা ঠিক কী? ইবন কাসীর জবাব দেন, ঈসা (আঃ) আর মারইয়াম হলেন আল্লাহর সেই শক্তির অকাট্য প্রমাণ যে তিনি যা চান তা-ই করতে পারেন। তিনি বিষয়টি চারটি ধাপে সাজিয়ে দেন: আল্লাহ আদম (আঃ)-কে সৃষ্টি করেছেন পিতা-মাতা কিছু ছাড়াই, হাওয়াকে সৃষ্টি করেছেন নারী ছাড়া কেবল পুরুষ থেকে, ঈসা (আঃ)-কে সৃষ্টি করেছেন পুরুষ ছাড়া কেবল নারী থেকে, আর বাকি মানুষকে সৃষ্টি করেছেন পুরুষ ও নারী মিলে। পিতা ছাড়া এই জন্মে সৃষ্টির চারটি ধরন পূর্ণ হয়, আর এমন বিন্যাস কেবল আল্লাহর হাতেই সম্ভব।"
          },
          {
            "en": "as-Sa'di adds the rest of the wonder. God favoured Isa (AS), he writes, and made him and his mother among God's astonishing signs: she conceived and bore him without a father, he spoke in the cradle while still an infant, and God ran signs through his hands. The Muyassar keeps to the plain sense — a mark pointing to God's power, since He created him without a father. The sign is aimed at the eye that is willing to read what stands in front of it.",
            "bn": "সা'দী বাকি বিস্ময়টুকু যোগ করেন। তিনি লেখেন, আল্লাহ ঈসা (আঃ)-এর প্রতি অনুগ্রহ করেছেন আর তাঁকে ও তাঁর মাকে আল্লাহর বিস্ময়কর নিদর্শনগুলোর মধ্যে রেখেছেন। মা পিতা ছাড়াই তাঁকে গর্ভে ধরেছেন ও জন্ম দিয়েছেন, তিনি দোলনায় শিশু অবস্থায় কথা বলেছেন, আর আল্লাহ তাঁর হাত দিয়ে নানা নিদর্শন ঘটিয়েছেন। মুয়াসসার সরল অর্থটাই রাখে: আল্লাহর শক্তির দিকে ইশারা করা এক চিহ্ন, কারণ তিনি তাঁকে পিতা ছাড়াই সৃষ্টি করেছেন। নিদর্শনটা সেই চোখের জন্য, যে চোখ সামনে যা আছে তা পড়তে রাজি।"
          },
          {
            "en": "This is where care is owed. The Qur'an presents the birth as proof of God's unlimited power, not as a weapon in an argument against anyone, and the verse stays inside that frame, so the reader should stay there too. Isa (AS) and his blessed mother Maryam are honoured here, named with dignity, and the sign is held out to whoever will look at what God is able to do. To turn a verse of mercy into a taunt is to read straight past what it actually says.",
            "bn": "এখানে সাবধান থাকা জরুরি। কুরআন এই জন্মকে তুলে ধরে আল্লাহর অসীম শক্তির প্রমাণ হিসেবে, কারও বিরুদ্ধে তর্কের অস্ত্র হিসেবে নয়। আয়াতটি এই সীমার ভেতরেই থাকে, তাই পাঠকেরও সেখানেই থাকা উচিত। ঈসা (আঃ) আর তাঁর বরকতময় মা মারইয়াম এখানে সম্মানিত, মর্যাদার সঙ্গে তাঁদের নাম এসেছে। আল্লাহ কী করতে পারেন, যে তা দেখতে চায়, তার সামনেই নিদর্শনটি রাখা হয়েছে। রহমতের একটি আয়াতকে খোঁচা দেওয়ার হাতিয়ার বানানো মানে আয়াতটি আসলে কী বলছে, তা পুরোপুরি পাশ কাটিয়ে যাওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Drawn to Higher Ground",
          "bn": "উঁচু ভূমিতে আশ্রয়"
        },
        "p": [
          {
            "en": "The second half turns from who they are to where they were kept: \"and We sheltered them on a rabwah.\" at-Tabari explains the verb first — awaynahuma means We drew them in and brought them to it, the way a man is said to take shelter in such a place. A rabwah, he adds, is a spot raised above the land around it; the Arabs called a man of standing among his people someone \"in a rabwah,\" meaning height and honour and number. The word carries elevation before it carries any map.",
            "bn": "আয়াতের দ্বিতীয় অংশে কথা সরে যায় তাঁরা কে, সেখান থেকে তাঁদের কোথায় রাখা হয়েছিল সেদিকে: \"আর আমি তাঁদের আশ্রয় দিয়েছিলাম এক রাবওয়ায়।\" তাবারী আগে ক্রিয়াটি বুঝিয়ে দেন। আওয়াইনাহুমা মানে আমি তাঁদের কাছে টেনে নিলাম আর সেখানে পৌঁছে দিলাম, যেমন বলা হয় অমুক লোক অমুক জায়গায় আশ্রয় নিল। তিনি আরও বলেন, রাবওয়া হলো চারপাশের জমি থেকে উঁচু জায়গা। আরবরা নিজ গোত্রে মর্যাদাবান লোককে বলত, সে \"রাবওয়ায় আছে\", মানে উচ্চতা, সম্মান আর লোকবল সবই তার আছে। তাই মানচিত্রে কোনো জায়গা বোঝানোর আগে শব্দটা উচ্চতার কথা বলে।"
          },
          {
            "en": "On the meaning the commentators agree. Ibn Kathir cites Ibn Abbas (RA), through ad-Dahhak, that a rabwah is a raised portion of land, the best ground for things to grow, and reports the same from Mujahid, Ikrimah, Sa'id bin Jubayr and Qatada. Mujahid calls it a level hill. al-Qurtubi gives the plain gloss he had settled in an earlier surah: the raised place of the earth. High, and green, and able to be lived on — that is the ground itself, before anyone argues over its name.",
            "bn": "অর্থের ব্যাপারে তাফসীরকারেরা একমত। ইবন কাসীর দাহহাকের সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন যে রাবওয়া হলো জমির উঁচু এক অংশ, গাছপালা জন্মানোর সবচেয়ে ভালো মাটি, আর একই কথা বর্ণনা করেন মুজাহিদ, ইকরিমা, সাঈদ ইবন জুবাইর ও কাতাদা থেকে। মুজাহিদ একে বলেন সমতল এক টিলা। কুরতুবী আগের এক সূরায় ঠিক করে রাখা সাদামাটা অর্থটাই দেন: জমির উঁচু জায়গা। উঁচু, সবুজ আর বসবাসের যোগ্য, নাম নিয়ে তর্ক ওঠার আগে এটাই জমিটার আসল পরিচয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Was the Rabwah",
          "bn": "রাবওয়া ছিল কোথায়"
        },
        "p": [
          {
            "en": "Here the tafsirs genuinely part ways, and none of them should be flattened into the others. at-Tabari, al-Qurtubi, Ibn Kathir and al-Baghawi all gather the same candidates. Some name Ramla in Palestine: Abu Hurayra (RA) told people to hold to that Ramla, for it is the rabwah of which God spoke. Others name Damascus and its Ghuta, on the authority of Sa'id bin al-Musayyab, Abdullah bin Salam (RA) and al-Hasan; Ikrimah, from Ibn Abbas (RA), read it as the rivers of Damascus.",
            "bn": "এখানে তাফসীরগুলো সত্যিই আলাদা আলাদা মত দেয়, আর সবগুলোকে মিলিয়ে এক করে ফেলা ঠিক নয়। তাবারী, কুরতুবী, ইবন কাসীর আর বাগাভী সবাই একই কয়েকটি সম্ভাব্য জায়গার কথা জড়ো করেন। কেউ বলেন ফিলিস্তিনের রামলা। আবু হুরাইরা (রাঃ) মানুষকে বলতেন রামলা আঁকড়ে থাকতে, কারণ আল্লাহ যে রাবওয়ার কথা বলেছেন, সেটা ওটাই। কেউ বলেন দামেস্ক আর তার গুতা অঞ্চল। এ মত সাঈদ ইবনুল মুসাইয়্যাব, আবদুল্লাহ ইবন সালাম (রাঃ) আর হাসানের। ইকরিমা ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, এর মানে দামেস্কের নদীগুলো।"
          },
          {
            "en": "A third group names Bayt al-Maqdis, Jerusalem, from Qatada and Ka'b — Ka'b saying it is the nearest land to the sky by eighteen miles. A fourth names Egypt, from Ibn Zayd, who reasoned that high grounds are found only there, since when the flood-water is released the villages sit on the rises and would otherwise drown. Ibn Kathir carries a like report from Wahb bin Munabbih but calls it very far-fetched. Four places, four sets of authorities, and this module leaves the question exactly where the commentators left it: open.",
            "bn": "তৃতীয় একদল বলেন বাইতুল মাকদিস, মানে জেরুজালেম। এ মত কাতাদা আর কা'বের। কা'ব বলেন, অন্য সব জমির চেয়ে এ জমি আকাশের আঠারো মাইল বেশি কাছে। চতুর্থ দল বলেন মিসর। এ মত ইবন যায়দের। তাঁর যুক্তি, উঁচু জমি কেবল সেখানেই পাওয়া যায়, কারণ বন্যার পানি ছাড়া হলে গ্রামগুলো উঁচু ঢিবির ওপর টিকে থাকে, নইলে ডুবে যেত। ইবন কাসীর ওয়াহব ইবন মুনাব্বিহ থেকেও এমন এক বর্ণনা আনেন, তবে সেটাকে বলেন একেবারে দূরের কথা। চারটি জায়গা, চার দল বর্ণনাকারী। তাফসীরকারেরা প্রশ্নটা যেখানে রেখে গেছেন, এই মডিউলও ঠিক সেখানেই রাখে: খোলা।"
          },
          {
            "en": "The one narration that ties a place to this verse is weak. Both at-Tabari and Ibn Kathir carry a report, through Murrah al-Bahzi, that the Prophet ﷺ told a man \"you will die at the rabwah,\" and the man died at Ramla. But at-Tabari's own chain has its narrator saying he does not know quite what Murrah related, and Ibn Kathir calls the hadith extremely strange. No sound narration fixes the location, so the article names the readings and claims none of them as the Prophet's own word.",
            "bn": "এ আয়াতের সঙ্গে কোনো জায়গা জুড়ে দেয়, এমন বর্ণনা মাত্র একটি, আর সেটি দুর্বল। তাবারী আর ইবন কাসীর দুজনেই মুররা আল-বাহযীর সূত্রে বর্ণনাটি আনেন: নবী ﷺ এক ব্যক্তিকে বলেছিলেন, \"তুমি রাবওয়ায় মারা যাবে\", আর লোকটি মারা যায় রামলায়। কিন্তু তাবারীর নিজের সনদেই বর্ণনাকারী বলছেন, মুররা ঠিক কী বলেছিলেন তা তিনি ভালো জানেন না। আর ইবন কাসীর হাদিসটিকে বলেন অত্যন্ত গারিব, মানে খুবই অদ্ভুত। কোনো সহীহ বর্ণনায় জায়গাটা নির্দিষ্ট হয়নি। তাই এই লেখা মতগুলো উল্লেখ করে, কিন্তু কোনোটাকেই নবীর নিজের কথা বলে দাবি করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Level Ground to Settle",
          "bn": "থিতু হওয়ার সমতল জমি"
        },
        "p": [
          {
            "en": "The verse describes the rabwah as dhat qarar — having a settled place. Ibn Kathir reports Ibn Abbas (RA) glossing qarar as fertile ground, and Mujahid and Sa'id bin Jubayr reading it as level, ground on which one can settle down. al-Baghawi widens it: level, spread out and broad, land on which its dwellers can stay put. The core idea across them is stability. Not a bare crag a foot cannot rest on, but a place where an ordinary life can actually be built and kept.",
            "bn": "আয়াত রাবওয়ার পরিচয় দেয় \"যাতু কারার\" বলে, মানে এমন জায়গা যেখানে থিতু হওয়া যায়। ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে আনেন, কারার মানে উর্বর জমি। মুজাহিদ আর সাঈদ ইবন জুবাইর বলেন, এর মানে সমতল জমি, যেখানে মানুষ থিতু হয়ে বসতে পারে। বাগাভী অর্থটা আরও খুলে বলেন: সমতল, ছড়ানো আর প্রশস্ত জমি, যেখানে বাসিন্দারা স্থায়ীভাবে থাকতে পারে। সবার কথার মূল ভাব একটাই, স্থিরতা। পা রাখা যায় না এমন ন্যাড়া পাহাড়চূড়া নয়, বরং এমন জায়গা যেখানে সত্যিই সাধারণ একটা জীবন গড়ে তোলা যায়, টিকিয়েও রাখা যায়।"
          },
          {
            "en": "One reading stands a little apart. al-Qurtubi and at-Tabari both mention Qatada's gloss that qarar means the land had fruits, and that people settle where there is fruit to hold them. at-Tabari notes he cannot see the ground for reading the word that way unless Qatada meant precisely this. The disagreement is small but real, and it is worth seeing that the plain sense — a level, settled place fit to live on — is what most of the authorities are carrying here.",
            "bn": "একটি মত একটু আলাদা। কুরতুবী আর তাবারী দুজনেই কাতাদার ব্যাখ্যা উল্লেখ করেন: কারার মানে জমিতে ফলমূল ছিল, আর যেখানে ফল আছে মানুষ সেখানেই থিতু হয়। তাবারী বলেন, কাতাদা ঠিক এ কথাই বোঝাতে না চাইলে শব্দটার এমন অর্থ করার কোনো ভিত্তি তিনি দেখেন না। মতভেদটা ছোট, তবে সত্যিকারের। আর খেয়াল রাখার মতো বিষয় হলো, বেশির ভাগ আলিম এখানে সাদামাটা অর্থটাই নিয়েছেন: বসবাসের উপযোগী সমতল, স্থির জায়গা।"
          }
        ]
      },
      {
        "h": {
          "en": "Water Seen by the Eye",
          "bn": "চোখে দেখা বয়ে চলা পানি"
        },
        "p": [
          {
            "en": "The last word is ma'in — flowing water. Ibn Abbas (RA), Mujahid and Qatada all read it as running water, visible on the surface of the ground. al-Baghawi defines it as water that flows out in the open, the kind the eyes can actually see. al-Qurtubi discusses the grammar — whether the mim is a root letter or added on — and lands on the same sense: water running from the springs, plain to the sight. Rest above and water below: the two together are what make the place fit to live.",
            "bn": "শেষ শব্দটি মাঈন, মানে বয়ে চলা পানি। ইবন আব্বাস (রাঃ), মুজাহিদ আর কাতাদা সবাই এর অর্থ করেন প্রবাহিত পানি, যা মাটির ওপর দিয়ে বয়ে যায় আর দেখা যায়। বাগাভীর কথায়, এ সেই পানি যা খোলা জায়গায় বয়ে যায়, চোখে সত্যিই দেখা যায়। কুরতুবী ব্যাকরণের প্রশ্ন তোলেন, মীম অক্ষরটা মূল অক্ষর নাকি বাড়তি। শেষে তিনিও একই অর্থে পৌঁছান: ঝরনা থেকে বয়ে আসা পানি, চোখের সামনেই স্পষ্ট। ওপরে বিশ্রামের জায়গা, নিচে পানি। এই দুটি মিলেই জায়গাটা বসবাসের উপযোগী হয়েছে।"
          },
          {
            "en": "Ibn Kathir and as-Sa'di reach past this verse to another. The ma'in, they say, is the stream of which God told Maryam, \"your Lord has placed a stream beneath you\" (19:24), the water that flowed under her as she gave birth. as-Sa'di ties it to the palm she was told to shake for fresh, ripe dates (19:25); this, he judges, was the very moment of the birth. So the Qur'an explains its own words: the flowing water of the rabwah is the stream of Maryam's own account.",
            "bn": "ইবন কাসীর আর সা'দী এই আয়াত থেকে আরেক আয়াতের দিকে হাত বাড়ান। তাঁরা বলেন, মাঈন হলো সেই ঝরনা, যার কথা আল্লাহ মারইয়ামকে বলেছিলেন: \"তোমার রব তোমার নিচে এক ঝরনা রেখেছেন\" (১৯:২৪)। সন্তান প্রসবের সময় এই পানিই তাঁর নিচ দিয়ে বয়ে যাচ্ছিল। সা'দী একে জুড়ে দেন সেই খেজুরগাছের সঙ্গে, যেটা নাড়া দিলে তাজা পাকা খেজুর ঝরবে বলে তাঁকে বলা হয়েছিল (১৯:২৫)। তাঁর মতে, এটা ছিল ঠিক প্রসবের মুহূর্তের ঘটনা। এভাবে কুরআনই নিজের কথার ব্যাখ্যা দেয়: রাবওয়ার বয়ে চলা পানি আসলে মারইয়ামের ঘটনায় বলা সেই ঝরনা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Shelter Beside the Sign",
          "bn": "নিদর্শনের পাশে রাখা আশ্রয়"
        },
        "p": [
          {
            "en": "Now put the two halves back together. God names Isa (AS) and his mother a single sign, a hard and public thing to carry, and in the same breath He tells where He sheltered them: high ground that is level, settled and watered. The sign did not arrive without a refuge. The One who set the two of them apart also set them down somewhere they could rest their feet and drink. The remarkable and the liveable were handed over in one verse, not weighed against each other.",
            "bn": "এবার আয়াতের দুই অংশ আবার পাশাপাশি রাখুন। আল্লাহ ঈসা (আঃ) আর তাঁর মাকে মিলিয়ে একটিই নিদর্শন বানালেন। এ বোঝা বহন করা কঠিন, আর তা সবার চোখের সামনে। একই নিঃশ্বাসে তিনি জানিয়ে দিলেন, তাঁদের কোথায় আশ্রয় দিয়েছিলেন: উঁচু জমি, যা সমতল, স্থির আর পানিতে ভরা। নিদর্শনের সঙ্গে আশ্রয়ও এসেছিল। যিনি এ দুজনকে সবার থেকে আলাদা করলেন, তিনিই তাঁদের এমন জায়গায় রাখলেন যেখানে পা জিরিয়ে নেওয়া যায়, পানি পান করা যায়। বিস্ময়কর ব্যাপারটা আর বসবাসের জায়গা দুটোই এক আয়াতে দেওয়া হলো। একটাকে আরেকটার বিপরীতে মাপা হয়নি।"
          },
          {
            "en": "That is the lesson the verse hands a reader who is not a prophet. When God asks something rare of you, look for the level ground and the water He places beside it, because they are named in the same sentence as the sign. And honour the ones He has joined to your story: Maryam is not the frame around her son, she is half of the sign itself. The wonder God gives and the settled place He gives are meant to be received together.",
            "bn": "নবী নন এমন পাঠকের জন্য এ আয়াতের শিক্ষা এখানেই। আল্লাহ যখন আপনার কাছে অসাধারণ কিছু চান, তখন তার পাশে তিনি যে সমতল জমি আর পানি রেখেছেন, তা খুঁজে নিন। কারণ নিদর্শনের সঙ্গে একই বাক্যে আল্লাহ এগুলোর কথাও বলেছেন। আর আল্লাহ যাঁদের আপনার জীবনের গল্পের সঙ্গে জুড়ে দিয়েছেন, তাঁদের সম্মান করুন। মারইয়াম তাঁর ছেলের ছবির ফ্রেম নন, তিনি নিজেই নিদর্শনের অর্ধেক। আল্লাহ যে বিস্ময় দেন আর যে থিতু হওয়ার জায়গা দেন, দুটোই একসঙ্গে গ্রহণ করার জন্য।"
          }
        ]
      }
    ]
  },
  "23:53": {
    "sections": [
      {
        "h": {
          "en": "After One Community Was Declared",
          "bn": "এক উম্মতের ঘোষণার পর"
        },
        "p": [
          {
            "en": "The verse opens with fa, and what it joins is the sentence before it. In 23:51 the messengers are addressed together: eat of the good things and do righteous work. In 23:52 they are told that this community of theirs is one community, and I am your Lord, so fear Me. Ibn Kathir explains it: your religion, O Prophets, is one religion and one group, the call to worship Allah alone with no partner. Then 23:53: fa-taqatta'u amrahum baynahum zuburan, kullu hizbin bima ladayhim farihun, but they cut their affair among themselves into pieces, every faction rejoicing in what it has.",
            "bn": "আয়াতটি শুরু হয়েছে ‘ফা’ দিয়ে, আর তা জুড়ে আছে ঠিক আগের বাক্যের সঙ্গে। ২৩:৫১ আয়াতে রসূলদের একসঙ্গে সম্বোধন করা হয়েছে: পবিত্র জিনিস খাও আর সৎকাজ করো। ২৩:৫২ আয়াতে তাঁদের বলা হয়েছে, তোমাদের এই উম্মত একই উম্মত, আর আমিই তোমাদের রব, কাজেই আমাকে ভয় করো। ইবন কাসীর এর ব্যাখ্যা দেন এভাবে: হে নবীগণ, তোমাদের দীন একই দীন, একই দল। সে দীন হলো শরীকহীন এক আল্লাহর ইবাদতের দাওয়াত। তারপর ২৩:৫৩: ফাতাকাত্তাউ আমরাহুম বাইনাহুম যুবুরান, কুল্লু হিযবিম বিমা লাদাইহিম ফারিহূন। কিন্তু তারা নিজেদের মধ্যে নিজেদের ব্যাপারটিকে টুকরো টুকরো করে ফেলল, প্রত্যেক দল নিজের কাছে যা আছে তা নিয়েই খুশি।"
          },
          {
            "en": "The commentators read the two verses as a command and what became of it. Al-Qurtubi says they made their religion into many religions after they had been commanded to come together. The Muyassar uses almost the same words of the followers: they split in the religion into parties and factions, making their one religion many, after they had been ordered to unite. The order of the verses carries the point. The oneness is stated first, as a fact about what Allah sent; the division is told afterwards, as something people did with it.",
            "bn": "তাফসীরকারেরা এই দুই আয়াতকে পড়েন একটি আদেশ আর সেই আদেশের পরিণতি হিসেবে। কুরতুবী বলেন, একত্র থাকার আদেশ পাওয়ার পরও তারা নিজেদের দীনকে বহু দীনে পরিণত করল। মুয়াসসার অনুসারীদের সম্পর্কে প্রায় একই কথা বলে: ঐক্যবদ্ধ থাকার নির্দেশ পাওয়ার পর তারা দীনের ব্যাপারে নানা দল ও উপদলে ভাগ হয়ে গেল, এক দীনকে বানিয়ে ফেলল অনেক দীন। আয়াতগুলোর ক্রমেই কথাটা ধরা আছে। একত্বের কথা আগে এসেছে, আল্লাহ যা পাঠিয়েছেন তার বাস্তবতা হিসেবে। ভাঙনের কথা এসেছে পরে, মানুষ সেটা নিয়ে কী করেছে তার বিবরণ হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Did the Cutting",
          "bn": "টুকরো করল যারা"
        },
        "p": [
          {
            "en": "Who are they? Not the messengers just addressed, but those who came after them. Ibn Kathir says they are the nations to whom the prophets were sent, and al-Qurtubi likewise says the nations. As-Sa'di narrows it to those who claimed to follow the prophets, al-muntasibun ila ittiba' al-anbiya', and the Muyassar calls them the followers. The cutting is done by people who still carry a prophet's name. That is what makes the next clause sharp: each party is glad because it believes it is the party that kept faith.",
            "bn": "এরা কারা? সদ্য সম্বোধিত রসূলগণ নন, তাঁদের পরে যারা এসেছে তারা। ইবন কাসীর বলেন, এরা সেই জাতিগুলো যাদের কাছে নবীদের পাঠানো হয়েছিল। কুরতুবীও বলেন, জাতিগুলো। সা'দী পরিসরটা আরও সরু করেন: যারা নবীদের অনুসারী বলে নিজেদের পরিচয় দিত, আল-মুনতাসিবূনা ইলা ইত্তিবাইল আম্বিয়া। মুয়াসসার তাদের বলে অনুসারী। অর্থাৎ ভাগাভাগিটা করেছে এমন লোকেরা, যারা তখনো কোনো নবীর নাম বহন করছিল। এ কারণেই পরের অংশটা এত তীক্ষ্ণ। প্রত্যেক দল খুশি, কারণ তার বিশ্বাস, বিশ্বস্ত থেকেছে সে নিজেই।"
          },
          {
            "en": "At-Tabari makes it concrete. He describes them as the people whom Allah, from the community of the messenger 'Isa (AS), commanded to hold together on one religion and one creed, and he gives two examples: the Jews, who claimed to follow the rule of the Torah and denied the rule of the Injil and the Qur'an, and the Christians, who followed the Injil, as they claimed, and denied the rule of the Furqan. Al-Baghawi lists those who became factions as Jews, Christians and Magians. Mujahid, in at-Tabari, says of every faction: these are the People of the Book.",
            "bn": "তাবারী বিষয়টা স্পষ্ট করে দেন। তাঁর বর্ণনায় এরা সেই লোক, রসূল ঈসা (আঃ)-এর উম্মতের মধ্য থেকে যাদের আল্লাহ একই দীন ও একই মিল্লাতের উপর একত্র থাকার আদেশ দিয়েছিলেন। তিনি দুটি দৃষ্টান্ত দেন। ইহুদিরা দাবি করত তারা তাওরাতের বিধান মানে, অথচ ইনজীল ও কুরআনের বিধান অস্বীকার করত। খ্রিস্টানরা নিজেদের দাবিমতো ইনজীল মানত, অথচ ফুরকানের বিধান অস্বীকার করত। বাগাভী যারা দলে দলে ভাগ হয়েছে তাদের তালিকা দেন: ইহুদি, খ্রিস্টান ও মাজূস। তাবারীর সূত্রে মুজাহিদ ‘প্রত্যেক দল’ সম্পর্কে বলেন: এরা আহলে কিতাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Affair Is Their Religion",
          "bn": "তাদের ব্যাপার মানে তাদের দীন"
        },
        "p": [
          {
            "en": "The word cut apart is amrahum, their affair. The commentators do not leave it vague. As-Sa'di glosses it as their religion, dinahum, and al-Baghawi does the same. At-Tabari spells it out further: their religion, which Allah had commanded them to keep to. So the thing broken is not a worldly business or a shared estate. It is the din itself, the one call of 23:52. The verb taqatta'u is glossed by al-Qurtubi as iftaraqu, they separated, and at-Tabari explains it with tafarraqa, the same sense.",
            "bn": "যে জিনিসটা টুকরো হলো, আয়াত তাকে বলছে আমরাহুম, তাদের ব্যাপার। তাফসীরকারেরা শব্দটাকে অস্পষ্ট রাখেননি। সা'দী এর অর্থ করেন তাদের দীন, দীনাহুম। বাগাভীও একই অর্থ করেন। তাবারী আরও খুলে বলেন: তাদের সেই দীন, যা আঁকড়ে থাকতে আল্লাহ তাদের আদেশ দিয়েছিলেন। কাজেই যা ভেঙেছে তা কোনো দুনিয়াবি কারবার বা যৌথ সম্পত্তি নয়। ভেঙেছে খোদ দীন, ২৩:৫২ আয়াতের সেই এক দাওয়াত। তাকাত্তাউ ক্রিয়ার অর্থ কুরতুবী করেন ইফতারাকূ, তারা আলাদা হয়ে গেল। তাবারী একে ব্যাখ্যা করেন তাফাররাকা দিয়ে, অর্থ একই।"
          },
          {
            "en": "The verse also says where the cutting happened: baynahum, among themselves. No outsider is blamed. As-Sa'di glosses zuburan simply as qita'an, pieces, and the picture is of one whole divided so that each group walks away holding a part of it. As-Sa'di introduces the verse by saying that the wrongdoers who split apart refused all but disobedience. That places the fault on the people who did it, and on their refusal of what the messengers had been told to bring.",
            "bn": "কাটাকাটিটা কোথায় হয়েছে, আয়াত সেটাও বলে দেয়: বাইনাহুম, নিজেদের মধ্যে। কোনো বাইরের লোককে দোষ দেওয়া হয়নি। সা'দী যুবুরান-এর অর্থ করেন সোজা কথায় কিতাআন, টুকরো। ছবিটা এমন: একটা গোটা জিনিস ভাগ হয়ে গেছে, আর প্রত্যেক দল তার একটা অংশ হাতে নিয়ে চলে গেছে। আয়াতের আগে সা'দী ভূমিকা টানেন এই বলে যে, বিচ্ছিন্ন হয়ে যাওয়া জালিমরা নাফরমানি ছাড়া আর কিছুই মানতে রাজি হলো না। দোষটা তাই যারা কাজটা করেছে তাদের উপর, রসূলদের যা আনতে বলা হয়েছিল তা মানতে তাদের অস্বীকৃতির উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Read as Books, Read as Slabs",
          "bn": "কিতাব না লোহার খণ্ড"
        },
        "p": [
          {
            "en": "At-Tabari reports that the readers differed over zuburan. Most readers of Madina and Iraq read zubur, with u on the b, the plural of zabur, a book; on this reading they split their religion into books, each party holding to a book other than the other's. Al-Qurtubi names Nafi' for this reading. The readers of Sham, at-Tabari reports, read zubar, with a on the b, meaning pieces like the zubar al-hadid, the blocks of iron, of 18:96. Al-Baghawi says some of the people of Sham read it so, and al-Qurtubi names al-A'mash, and Abu 'Amr with a variant reported from him.",
            "bn": "তাবারী জানান, যুবুরান শব্দের পাঠে কারীগণ ভিন্নমত পোষণ করেছেন। মদীনা ও ইরাকের অধিকাংশ কারী পড়েছেন যুবুর, ‘বা’ অক্ষরে পেশ দিয়ে। এটি যাবূর শব্দের বহুবচন, যার অর্থ কিতাব। এই পাঠে অর্থ দাঁড়ায়: তারা নিজেদের দীনকে নানা কিতাবে ভাগ করে ফেলল, প্রত্যেক দল অন্য দলের কিতাব বাদ দিয়ে নিজের কিতাব আঁকড়ে ধরল। কুরতুবী এই পাঠের জন্য নাফির নাম উল্লেখ করেন। তাবারী আরও জানান, শামের কারীগণ পড়েছেন যুবার, ‘বা’ অক্ষরে যবর দিয়ে। এর অর্থ টুকরো, যেমন ১৮:৯৬ আয়াতের যুবারাল হাদীদ, লোহার খণ্ড। বাগাভী বলেন, শামের কিছু লোক এভাবে পড়েছেন। কুরতুবী নাম দেন আ'মাশের, আর আবূ আমরের, যাঁর কাছ থেকে এ বিষয়ে ভিন্ন বর্ণনাও আছে।"
          },
          {
            "en": "The two readings give two pictures. Books suggests a community that ends up with rival scriptures; blocks of iron suggests one mass hammered into separate lumps. Al-Baghawi draws the senses close together: he explains zuburan as factions and differing pieces, gives the singular as zabur, meaning a faction or band, and adds that they became factions like the blocks of iron. At-Tabari chooses zubur, books, and states his reason: the people of interpretation agree that books are meant, and zubur are books, from zabartu al-kitab, I wrote the book.",
            "bn": "দুই পাঠ দুই রকম ছবি আঁকে। কিতাব শব্দে চোখে ভাসে এমন এক সম্প্রদায়, যারা শেষে পরস্পরবিরোধী কিতাব নিয়ে দাঁড়িয়ে আছে। লোহার খণ্ড শব্দে ভাসে একটা গোটা পিণ্ড, যাকে পিটিয়ে আলাদা আলাদা দলায় ভেঙে ফেলা হয়েছে। বাগাভী দুই অর্থকে কাছাকাছি নিয়ে আসেন। তিনি যুবুরান-এর অর্থ করেন নানা দল আর ভিন্ন ভিন্ন টুকরো, এর একবচন বলেন যাবূর, যার অর্থ দল বা গোষ্ঠী, আর যোগ করেন যে তারা লোহার খণ্ডের মতো দলে দলে ভাগ হয়ে গেল। তাবারী বেছে নেন যুবুর, অর্থাৎ কিতাব, আর কারণও বলেন: তাফসীরকারেরা একমত যে এখানে কিতাবই উদ্দেশ্য। যুবুর মানে কিতাব, যেমন বলা হয় যাবারতুল কিতাব, আমি কিতাবটি লিখলাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Scriptures Divided Among Parties",
          "bn": "দলে দলে ভাগ হওয়া কিতাব"
        },
        "p": [
          {
            "en": "Under the reading of books, at-Tabari gathers the early explanations. Qatada says zuburan means books. Mujahid says: the books of Allah, they split them into pieces. Others of the same reading, at-Tabari adds, understood it as books they had produced themselves, in which they argued for their own position, and he cites Ibn Zayd: this is what they differed over of religions and books. Al-Qurtubi gives Ibn Zayd's sense in a sharper phrase: books they wrote and errors they put together.",
            "bn": "কিতাব অর্থের পাঠ ধরে তাবারী প্রথম যুগের ব্যাখ্যাগুলো একত্র করেন। কাতাদা বলেন, যুবুরান মানে কিতাবসমূহ। মুজাহিদ বলেন, আল্লাহর কিতাবগুলো, তারা সেগুলোকে টুকরো টুকরো করে ভাগ করে নিল। তাবারী যোগ করেন, এই পাঠের অনুসারী আরেক দল একে বুঝেছেন নিজেদের তৈরি কিতাব হিসেবে, যাতে তারা নিজেদের মতের পক্ষে যুক্তি দাঁড় করাত। এ মতের পক্ষে তিনি ইবন যায়দকে উদ্ধৃত করেন: এ হলো সেই সব দীন আর কিতাব, যা নিয়ে তারা মতভেদ করেছে। কুরতুবী ইবন যায়দের কথাটা আরও তীক্ষ্ণ করে বলেন: তাদের লেখা কিতাব আর তাদের গড়া গোমরাহি।"
          },
          {
            "en": "Al-Qurtubi also relays a fuller picture from Qatada: they divided the scriptures, so that one faction followed the Suhuf, one the Torah, one the Zabur and one the Injil, and then the whole was altered and distorted. He adds a third view, introduced with it is said: each party took one book, believed in it and disbelieved in what lay beyond it. Al-Baghawi has a view close to these, also under it is said: they made their books into differing pieces, believing in some, disbelieving in some and distorting some.",
            "bn": "কুরতুবী কাতাদা থেকে আরও পূর্ণ একটা ছবি তুলে ধরেন। তারা কিতাবগুলো ভাগ করে নিল: এক দল মানল সহীফা, এক দল তাওরাত, এক দল যাবূর, আরেক দল ইনজীল। তারপর সবকিছুতেই বিকৃতি আর রদবদল ঘটল। ‘বলা হয়’ কথাটি দিয়ে তিনি তৃতীয় একটি মতও আনেন: প্রত্যেক দল একটা কিতাব বেছে নিয়ে তাতে ঈমান আনল, আর বাকিগুলো অস্বীকার করল। বাগাভীও ‘বলা হয়’ দিয়ে কাছাকাছি একটি মত আনেন: তারা নিজেদের কিতাবগুলোকে নানা টুকরোয় ভাগ করল। কিছু অংশে ঈমান আনল, কিছু অংশ অস্বীকার করল, আর কিছু অংশ বিকৃত করল।"
          },
          {
            "en": "Here the commentators genuinely part ways. Ma'arif al-Qur'an sets out the books sense first: zubur as the plural of zabur, each sect adopting a different book in which its beliefs were recorded. Then it notes that the word can be the plural of zubrah, a fragment or group, and says this meaning is more appropriate here: the people divided into sects even in the fundamental beliefs of their religion. At-Tabari prefers books, resting on the agreement of the interpreters; Ma'arif prefers fragments. Both senses stand, and the verse carries the reproach either way.",
            "bn": "এখানে তাফসীরকারদের পথ সত্যিই আলাদা হয়ে যায়। মাআরিফুল কুরআন প্রথমে কিতাব অর্থটা দেয়: যুবুর যাবূরের বহুবচন, প্রত্যেক ফেরকা আলাদা আলাদা কিতাব গ্রহণ করল, যাতে তাদের আকীদা লেখা ছিল। তারপর জানায়, শব্দটি যুবরাহ-এর বহুবচনও হতে পারে, যার অর্থ টুকরো বা দল। আর বলে, এখানে এই অর্থই বেশি মানানসই: মানুষ তাদের দীনের মৌলিক আকীদার ব্যাপারেও ফেরকায় ফেরকায় ভাগ হয়ে গেল। তাবারী কিতাব অর্থ পছন্দ করেন, তাফসীরকারদের ঐকমত্যের ভিত্তিতে। মাআরিফ পছন্দ করে টুকরো অর্থ। দুটো মতই টিকে থাকে, আর যেভাবেই পড়া হোক, আয়াতের তিরস্কার একই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Faction Pleased With Itself",
          "bn": "প্রত্যেক দল নিজেকে নিয়ে মুগ্ধ"
        },
        "p": [
          {
            "en": "Then the closing clause: kullu hizbin bima ladayhim farihun. Al-Qurtubi glosses farihun as mu'jabun bihi, admiring it, and al-Baghawi as mu'jabun wa masrurun, admiring and delighted. As-Sa'di reads bima ladayhim as what they have of knowledge and religion. At-Tabari puts the whole clause together: every faction of those nations is rejoicing in what it chose for itself of religion and books, admiring it, and does not see that the truth lies anywhere else. The joy is not gratitude for a gift; it is satisfaction with a choice.",
            "bn": "তারপর শেষ অংশ: কুল্লু হিযবিম বিমা লাদাইহিম ফারিহূন। কুরতুবী ফারিহূন-এর অর্থ করেন মু'জাবূনা বিহি, তা নিয়ে মুগ্ধ। বাগাভী অর্থ করেন মু'জাবূনা ওয়া মাসরূরূন, মুগ্ধ ও আনন্দিত। সা'দী বিমা লাদাইহিম বুঝেছেন: তাদের কাছে যে জ্ঞান আর দীন আছে। তাবারী পুরো অংশটা একসঙ্গে বলেন: সেই জাতিগুলোর প্রত্যেক দল নিজের জন্য যে দীন আর কিতাব বেছে নিয়েছে তা নিয়ে খুশি, তাতে মুগ্ধ, আর মনে করে না যে সত্য অন্য কোথাও থাকতে পারে। এ আনন্দ কোনো নেয়ামতের শুকরিয়া নয়। এ হলো নিজের বেছে নেওয়া জিনিস নিয়ে আত্মতৃপ্তি।"
          },
          {
            "en": "Ibn Kathir names what lies under the pleasure: they rejoice in the misguidance they are in, because they reckon that they are rightly guided. The Muyassar says each faction admires its own opinion, claiming that it is on the truth and the others on falsehood. Ibn Zayd, in at-Tabari, widens the observation: there are no people of desire who are not pleased with their own opinion, their own desire, and the companion who devised it for them. Al-Qurtubi calls this admiration of each for its own opinion and its error the utmost of misguidance.",
            "bn": "এই আনন্দের নিচে কী আছে, ইবন কাসীর তা বলে দেন: তারা যে গোমরাহিতে আছে তা নিয়েই খুশি, কারণ তারা ভাবে তারা হেদায়েতের উপর আছে। মুয়াসসার বলে, প্রত্যেক দল নিজের মত নিয়ে মুগ্ধ, দাবি করে সে নিজে সত্যের উপর আর অন্যরা বাতিলের উপর। তাবারীর সূত্রে ইবন যায়দ কথাটা আরও বিস্তৃত করেন: প্রবৃত্তির অনুসারী এমন কোনো দল নেই, যারা নিজেদের মত, নিজেদের খেয়াল আর যে সঙ্গী তাদের জন্য ওটা বানিয়ে দিয়েছে তাকে নিয়ে মুগ্ধ নয়। কুরতুবী বলেন, নিজের মত আর নিজের ভ্রান্তি নিয়ে প্রত্যেকের এই মুগ্ধতাই গোমরাহির চূড়ান্ত সীমা।"
          },
          {
            "en": "As-Sa'di supplies the measure. Each party claims to be in the right and the others not, he says, yet the party in the right is whoever is on the path of the messengers, eating the good things and doing righteous work, and whoever is otherwise is in the wrong. The measure comes straight from 23:51. The question the passage puts is not which party a person belongs to. It is whether that person does what the messengers were told to do.",
            "bn": "মাপকাঠিটা দেন সা'দী। তিনি বলেন, প্রত্যেক দল দাবি করে সে-ই হকের উপর, অন্যরা নয়। অথচ তাদের মধ্যে হকপন্থী সে-ই, যে রসূলদের পথে আছে: পবিত্র জিনিস খায় আর সৎকাজ করে। এর বাইরে যারা, তারা বাতিলের উপর। মাপকাঠিটা সরাসরি এসেছে ২৩:৫১ আয়াত থেকে। এই অংশ যে প্রশ্ন তোলে তা এই নয় যে কে কোন দলের লোক। প্রশ্ন হলো, রসূলদের যা করতে বলা হয়েছিল, মানুষটি তা করছে কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Foundations, Not Finer Points",
          "bn": "মূল ভিত, শাখা-প্রশাখা নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi says this verse looks toward a saying of the Prophet ﷺ, and he cites Abu Dawud and at-Tirmidhi for it. Abu Dawud records it (4597) from Mu'awiya ibn Abi Sufyan (RA). Its topic is the splitting into sects of the People of the Book before this community, and of this community after them. Abu Dawud gives no grading. It is mentioned here and not quoted, and nothing in this article is built on its wording.",
            "bn": "কুরতুবী বলেন, এ আয়াত নবী ﷺ-এর একটি বাণীর দিকে ইঙ্গিত করে, আর এর জন্য তিনি আবূ দাউদ ও তিরমিযীর উল্লেখ করেন। আবূ দাউদ বর্ণনাটি এনেছেন (৪৫৯৭) মুআবিয়া ইবন আবী সুফইয়ান (রাঃ) থেকে। এর বিষয় হলো, এই উম্মতের আগের আহলে কিতাবের নানা ফেরকায় ভাগ হয়ে যাওয়া, আর তাদের পরে এই উম্মতেরও ভাগ হওয়া। আবূ দাউদ এর কোনো মান উল্লেখ করেননি। এখানে শুধু এর উল্লেখটুকু থাকল, শব্দ উদ্ধৃত করা হলো না, আর এ লেখার কোনো কথা এর শব্দের উপর দাঁড় করানো হয়নি।"
          },
          {
            "en": "At-Tirmidhi records a version from 'Abdullah ibn 'Amr (RA), which al-Qurtubi also cites, in which the Companions ask a further question; at-Tirmidhi himself grades that report hasan gharib, so it is only mentioned here. Neither collector places the narration under this verse. The link is al-Qurtubi's, and none of the tafsirs read for 23:53 attaches a sound hadith to the verse itself. What matters here is what al-Qurtubi draws from the link.",
            "bn": "তিরমিযী আবদুল্লাহ ইবন আমর (রাঃ) থেকে একটি বর্ণনা এনেছেন, কুরতুবীও যা উল্লেখ করেন। তাতে সাহাবিরা আরও একটি প্রশ্ন করেন। তিরমিযী নিজেই সেই বর্ণনাকে হাসান গরীব বলেছেন, তাই এখানে শুধু এর উল্লেখটুকু থাকল। দুই সংকলকের কেউই বর্ণনাটিকে এ আয়াতের অধীনে রাখেননি। সংযোগটা কুরতুবীর করা। ২৩:৫৩ আয়াতের জন্য যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই খোদ এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। এখানে আসল কথা হলো, এই সংযোগ থেকে কুরতুবী কী সিদ্ধান্ত টানেন।"
          },
          {
            "en": "This shows, he says, that the division warned against in the verse and the hadith concerns the foundations of the religion and its principles, given how the narration describes those groups. Such a thing, he says, is not said of the branches, which do not multiply religions or bring the punishment of the Fire, and he cites 5:48: for each of you We have made a law and a way. Ma'arif al-Qur'an agrees: differences among qualified scholars in minor issues are not the division condemned here, and giving them a sectarian colour is the height of ignorance.",
            "bn": "তিনি বলেন, এ থেকে বোঝা যায় যে আয়াত ও হাদীসে যে বিভক্তির ব্যাপারে সতর্ক করা হয়েছে, তা দীনের মূলনীতি ও ভিত্তি নিয়ে। বর্ণনাটি ওই দলগুলোকে যেভাবে চিত্রিত করেছে, তা থেকেই এটা বোঝা যায়। তাঁর মতে, শাখাগত মাসআলার ব্যাপারে এমন কথা বলা যায় না। তাতে দীনের সংখ্যা বাড়ে না, জাহান্নামের শাস্তিও অবধারিত হয় না। এর পক্ষে তিনি ৫:৪৮ আয়াত আনেন: তোমাদের প্রত্যেকের জন্য আমি এক শরীআত ও এক পথ নির্ধারণ করেছি। মাআরিফুল কুরআনও একমত: ছোটখাটো মাসআলায় মুজতাহিদ আলেমদের মতভেদ এ আয়াতের নিন্দিত বিভক্তির মধ্যে পড়ে না। এসব মতভেদকে ফেরকাবাজির রং দেওয়া চরম অজ্ঞতা।"
          }
        ]
      },
      {
        "h": {
          "en": "Left in Their Depths Awhile",
          "bn": "কিছুকাল নিজেদের ঘোরে"
        },
        "p": [
          {
            "en": "The next verse, 23:54, answers the rejoicing: fa-dharhum fi ghamratihim hatta hin, so leave them in their confusion for a time. Ibn Kathir reads it as threat and warning. Their ghamra is their misguidance, and for a time means until the appointed time of their destruction comes, and he sets beside it 86:17 and 15:3. The gladness of 23:53 is not where the account ends. The same warning against splitting the religion returns in 30:32 and 6:159.",
            "bn": "পরের আয়াত ২৩:৫৪ এই আনন্দের জবাব দেয়: ফাযারহুম ফী গামরাতিহিম হাত্তা হীন, কাজেই তাদের কিছুকাল তাদের বিভ্রান্তিতে থাকতে দাও। ইবন কাসীর একে হুমকি ও সতর্কবাণী হিসেবে পড়েন। তাদের গামরা মানে তাদের গোমরাহি। আর ‘কিছুকাল’ মানে, যতক্ষণ না তাদের ধ্বংসের নির্ধারিত সময় এসে পড়ে। এর পাশে তিনি ৮৬:১৭ ও ১৫:৩ আয়াত রাখেন। অর্থাৎ ২৩:৫৩ আয়াতের খুশিতেই হিসাব শেষ হয়ে যায় না। দীনকে টুকরো করার বিরুদ্ধে একই সতর্কবাণী আবার আসে ৩০:৩২ ও ৬:১৫৯ আয়াতে।"
          },
          {
            "en": "This needs saying plainly. The verse describes what the commentators say it describes: communities who were given a messenger and a scripture and split over them. It names no present-day Muslim group and no other living community, and it licenses nothing against any person or community alive today. Al-Qurtubi's own conclusion shuts out its use against those who differ on the branches. No reader is handed a roster of the condemned here, and whoever reads the verse as a list of other people's errors has turned it the wrong way round.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। তাফসীরকারেরা যা বলেন, আয়াত তা-ই বর্ণনা করে: এমন সম্প্রদায়, যাদের কাছে রসূল ও কিতাব এসেছিল আর যারা সেগুলো নিয়েই ভাগ হয়ে গিয়েছিল। আজকের কোনো মুসলিম দলের নাম এখানে নেই, অন্য কোনো জীবিত সম্প্রদায়েরও নেই। আজ বেঁচে থাকা কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। শাখাগত মাসআলায় যারা ভিন্নমত রাখেন, তাদের বিরুদ্ধে একে ব্যবহারের পথ কুরতুবীর নিজের সিদ্ধান্তই বন্ধ করে দেয়। এখানে কোনো পাঠকের হাতে দোষীদের তালিকা তুলে দেওয়া হয়নি। কেউ যদি আয়াতটিকে অন্যদের ভুলের তালিকা বানিয়ে পড়ে, তবে সে একে উল্টো করে ধরেছে।"
          },
          {
            "en": "What the verse holds up is the pleasure itself. Each party was sure, and each was glad. As-Sa'di's measure sends the reader back to 23:51: the good things eaten, the righteous work done, the path the messengers walked. The verse asks whoever reads it to test his own gladness against that measure, and to fear the one Lord of 23:52, who is Lord over all of them.",
            "bn": "আয়াতটি সামনে তুলে ধরে খোদ সেই আনন্দকেই। প্রত্যেক দল নিশ্চিত ছিল, প্রত্যেকেই খুশি ছিল। সা'দীর মাপকাঠি পাঠককে ফিরিয়ে নেয় ২৩:৫১ আয়াতে: পবিত্র রিজিক খাওয়া, সৎকাজ করা, রসূলদের চলা পথ। যিনি আয়াতটি পড়ছেন, আয়াত তাঁকে বলে নিজের আনন্দকে এই মাপকাঠিতে যাচাই করতে। আর ভয় করতে ২৩:৫২ আয়াতের সেই একই রবকে, যিনি তাদের সবারই রব।"
          }
        ]
      }
    ]
  },
  "23:55": {
    "sections": [
      {
        "h": {
          "en": "A Question With a Hidden Answer",
          "bn": "প্রশ্নের ভেতরে লুকানো জবাব"
        },
        "p": [
          {
            "en": "Ayahsabuna annama numidduhum bihi min malin wa-banin: do they think that what We extend to them of wealth and children. The verse opens as a question and stops before the question is complete. At-Tabari reads the ma of annama as the relative pronoun alladhi, that which; al-Qurtubi reads it the same way and paraphrases the whole as, do they suppose, O Muhammad, that what We give them in this world of wealth and children is a reward for them? The sentence is deliberately left hanging. You are meant to feel the assumption inside it before it is answered.",
            "bn": "আয়াহসাবূনা আন্নামা নুমিদ্দুহুম বিহি মিন মালিন ওয়া-বানীন: তারা কি ভেবে নিয়েছে, যে ধন আর সন্তান আমি তাদের দিয়ে যাচ্ছি। আয়াতটি প্রশ্ন দিয়ে শুরু হয়, আর প্রশ্ন শেষ হওয়ার আগেই থেমে যায়। তাবারী আন্নামা-র মধ্যকার মা-কে পড়েন সম্বন্ধবাচক আল্লাযী অর্থে, অর্থাৎ যা কিছু। কুরতুবীও একইভাবে পড়েন এবং গোটা কথাটির ব্যাখ্যা দেন এভাবে: হে মুহাম্মদ, তারা কি ভাবছে দুনিয়ায় আমি তাদের যে ধন আর সন্তান দিচ্ছি তা তাদের জন্য পুরস্কার? বাক্যটি ইচ্ছা করেই ঝুলিয়ে রাখা হয়েছে। জবাব আসার আগে ভেতরের ধারণাটা যেন আপনি টের পান।"
          },
          {
            "en": "The answer arrives in the next verse and cannot be separated from this one. Nusari'u lahum fi al-khayrat, bal la yash'urun: is it that We are hastening good things to them? Rather, they do not perceive. Read the pair together and the shape is complete: a smug thought is quoted, then flatly denied. Al-Muyassar, which the API groups across both verses, renders it plainly, do these disbelievers imagine that the wealth and children We extend to them in the world are a good hastened to them that they deserve? The claim of the questioners is that prosperity is a receipt. The verse says it is not.",
            "bn": "জবাব আসে পরের আয়াতে, আর সেটাকে এই আয়াত থেকে আলাদা করা যায় না। নুসারিউ লাহুম ফিল-খাইরাত, বাল লা ইয়াশউরূন: আমি কি তাদের কাছে তাড়াতাড়ি কল্যাণ পৌঁছে দিচ্ছি? না, বরং তারা টেরই পায় না। দুটি আয়াত একসঙ্গে পড়লে পুরো ছবিটা পাওয়া যায়। আয়াত আগে তাদের আত্মতুষ্ট ভাবনাটা তুলে ধরে, তারপর সোজা নাকচ করে দেয়। তাফসীরে মুয়াসসার এই দুই আয়াতের ব্যাখ্যা একসঙ্গে দিয়েছে, আর সহজ ভাষায় বলেছে: এই কাফিররা কি ভাবছে, দুনিয়ায় আমি তাদের যে ধন আর সন্তান দিচ্ছি, তা তাদের প্রাপ্য কল্যাণ, যা আগেভাগেই দিয়ে দেওয়া হচ্ছে? প্রশ্নকারীদের ধারণা, প্রাচুর্য যেন পাওনার রসিদ। আয়াত বলছে, মোটেই না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Verse Addresses",
          "bn": "কাদের উদ্দেশে এই প্রশ্ন"
        },
        "p": [
          {
            "en": "The pronoun they has an antecedent close by. At-Tabari links it back to the people described just above, the factions who tore their religion into pieces, each party pleased with what it held. He says the question is aimed at those parties: do these people, who split their religion into books, imagine that what We give them in this world of wealth and children is Us racing to bring them good? The wealth is real and present; the reading of it is what the verse targets. It does not describe the poor who envy, but the comfortable who conclude.",
            "bn": "\"তারা\" বলতে কারা, তা খুঁজতে দূরে যেতে হয় না। তাবারী এ সর্বনামকে ঠিক আগের আয়াতে বলা লোকদের সঙ্গে মেলান, যারা নিজেদের দ্বীনকে টুকরো টুকরো করে ফেলেছে, আর প্রতিটি দল নিজের কাছে যা আছে তা নিয়েই খুশি। তিনি বলেন, প্রশ্নটা সেই দলগুলোর দিকেই: দ্বীনকে নানা কিতাবে ভাগ করে নেওয়া এই লোকেরা কি ভাবছে, দুনিয়ায় আমি তাদের যে ধন আর সন্তান দিচ্ছি, তা দিয়ে আমি তাদের কাছে কল্যাণ পৌঁছাতে তাড়াহুড়া করছি? সম্পদটা সত্যিই আছে, চোখের সামনেই। আয়াতের নিশানা হলো সম্পদটাকে তারা কী অর্থে বুঝছে। এখানে হিংসুক গরিবের কথা হচ্ছে না। কথা হচ্ছে সচ্ছল লোকদের, যারা সম্পদ দেখে নিজের সম্পর্কে রায় টেনে নেয়।"
          },
          {
            "en": "Ibn Kathir names the inner state directly. He calls them al-maghrurun, the deceived, and frames the question as, do these deceived ones think that what We give them of wealth and children is because of their honour in Our sight and their standing with Us? The word he chooses matters. It is not that they are wealthy; it is that wealth has fooled them. Al-Qurtubi adds that the address in the verse is turned toward the Prophet, so that the correction is spoken over the heads of the deceived to those who will actually hear it.",
            "bn": "ইবন কাসীর ভেতরের অবস্থাটা সরাসরি নাম ধরে বলেন। তিনি তাদের বলেন আল-মাগরূরূন, অর্থাৎ ধোঁকা-খাওয়া লোক, আর প্রশ্নটাকে সাজান এভাবে: এই ধোঁকা-খাওয়া লোকেরা কি ভাবছে, আমি তাদের যে ধন আর সন্তান দিচ্ছি তা কি আমার কাছে তাদের সম্মান আর মর্যাদার কারণে? তাঁর বেছে নেওয়া শব্দটাই আসল কথা। সমস্যা এই নয় যে তারা সম্পদশালী, সমস্যা এই যে সম্পদ তাদের ধোঁকা দিয়েছে। কুরতুবী যোগ করেন, আয়াতের সম্বোধন ফেরানো হয়েছে নবী ﷺ-এর দিকে, যাতে সংশোধনের কথাটা ধোঁকা-খাওয়া লোকদের মাথার উপর দিয়ে তাদের কাছে পৌঁছায়, যারা আসলে তা শুনবে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Slow Drawing-On",
          "bn": "ধীরে ধীরে টেনে নেওয়া"
        },
        "p": [
          {
            "en": "The correction the commentators reach for is one word: istidraj. Ibn Kathir writes that the affair is not as the deceived claim; rather We do this to them as istidraj, and as inzar and imla', that is, as a drawing-on stage by stage, a granting of respite, and a lengthening of the rope. At-Tabari says the same in his gloss of they do not perceive: they do not know that Our extending to them of these things is only imla' and istidraj, reprieve and a drawing-on toward reckoning. The gift is not withdrawn; its meaning is corrected.",
            "bn": "তাফসীরকারেরা এ ভুল শোধরাতে একটি শব্দই বেছে নেন: ইসতিদরাজ। ইবন কাসীর লেখেন, ব্যাপারটা ধোঁকা-খাওয়া লোকেরা যেমন দাবি করে তেমন নয়। বরং আমি তাদের সঙ্গে এমন করি ইসতিদরাজ, ইনযার আর ইমলা হিসেবে। মানে ধাপে ধাপে টেনে নেওয়া, অবকাশ দেওয়া আর দড়ি লম্বা করে ছেড়ে দেওয়া। তাবারীও বাল লা ইয়াশউরূন-এর ব্যাখ্যায় একই কথা বলেন: তারা জানে না, এসব জিনিস যে আমি তাদের দিয়েই যাচ্ছি, তা কেবল ইমলা আর ইসতিদরাজ, মানে অবকাশ আর হিসাবের দিকে ধীরে ধীরে টেনে নেওয়া। দানটা কেড়ে নেওয়া হয় না। শুধু তার আসল মানেটা শুধরে দেওয়া হয়।"
          },
          {
            "en": "Al-Qurtubi puts it as a flat denial of the reward-reading: what they receive is not a thawab, a reward, but istidraj and imla'. Al-Muyassar sharpens the intent still further. He says We only hasten the good to them as a fitna, a trial, and as istidraj, but they do not sense it. Set the readings side by side and no scholar treats the wealth as a sign of favour. Trial, respite, a drawing-on: the same event that the questioners read as a green light, the commentators read as a test whose result is not yet in.",
            "bn": "কুরতুবী সম্পদকে পুরস্কার ভাবার ধারণাটা সাফ নাকচ করেন: তারা যা পাচ্ছে তা সওয়াব বা পুরস্কার নয়, বরং ইসতিদরাজ আর ইমলা। মুয়াসসার উদ্দেশ্যটা আরও ধারালো করে বলেন। তাঁর কথায়, আমি তাদের কাছে তাড়াতাড়ি কল্যাণ পৌঁছে দিই কেবল ফিতনা, মানে পরীক্ষা হিসেবে, আর ইসতিদরাজ হিসেবে, কিন্তু তারা তা টের পায় না। ব্যাখ্যাগুলো পাশাপাশি রাখুন, দেখবেন একজন আলিমও সম্পদকে আল্লাহর সন্তুষ্টির চিহ্ন ধরেননি। পরীক্ষা, অবকাশ, ধীরে ধীরে টেনে নেওয়া। প্রশ্নকারীরা যে ঘটনাকে সবুজ সংকেত ভাবে, তাফসীরকারেরা সেটাকে দেখেন এমন পরীক্ষা হিসেবে, যার ফল এখনো বের হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Wealth Is Not a Verdict",
          "bn": "সম্পদ কোনো রায় নয়"
        },
        "p": [
          {
            "en": "As-Sa'di states the false inference in full so it can be dismantled. Do they think, he asks, that Our increasing them in wealth and children is a proof that they are among the people of goodness and happiness, and that theirs is the good of this world and the next? This, he says, is only handed to them in advance; the matter is not as they imagine. The error is logical before it is moral. It reads a gift as a grade, and treats the size of a person's estate as a message about the state of his soul.",
            "bn": "সাদী ভুল অনুমানটা পুরোপুরি খুলে বলেন, যাতে তা ভেঙে ফেলা যায়। তিনি জিজ্ঞেস করেন, তারা কি ভাবছে, ধন আর সন্তানে তাদের বাড়িয়ে দেওয়াটা এই প্রমাণ যে তারা কল্যাণ আর সৌভাগ্যের মানুষ, আর দুনিয়া-আখিরাত দুটোরই ভালো তাদের জন্য? তিনি বলেন, এটা কেবল আগাম হাতে দিয়ে রাখা হয়েছে, ব্যাপার তারা যেমন ভাবছে তেমন নয়। ভুলটা নৈতিক হওয়ার আগে যুক্তির ভুল। এতে দানকে পড়া হয় নম্বর বলে, আর কারও সম্পত্তির আকারকে ধরা হয় তার অন্তরের অবস্থার খবর বলে।"
          },
          {
            "en": "Ibn Kathir refuses the same reading and gives its opposite. The wealth is not for their honour or their nearness to Us, he says; theirs is the boast the Qur'an records elsewhere, we are greater in wealth and children, and we will not be punished. He then quotes Qatada, who draws the practical rule: God has schemed against these people through their wealth and children; O son of Adam, do not judge people by their wealth and children, but judge them by faith and righteous deeds. The measure the verse tears down is replaced with a sounder one.",
            "bn": "ইবন কাসীর একই পাঠ প্রত্যাখ্যান করেন আর তার উল্টোটা তুলে ধরেন। সম্পদ তাদের সম্মান বা আমার নৈকট্যের জন্য নয়, তিনি বলেন। বরং কুরআন অন্যত্র তাদের যে দম্ভ লিপিবদ্ধ করেছে সেটাই তাদের কথা: আমরা ধনে-সন্তানে বড়, আর আমাদের শাস্তি হবে না। এরপর তিনি কাতাদার কথা উদ্ধৃত করেন, যিনি ব্যবহারিক নিয়মটা টানেন: আল্লাহ এই লোকদের সঙ্গে তাদের ধন আর সন্তানের ভেতর দিয়েই কৌশল করেছেন। হে আদম-সন্তান, মানুষকে তার ধন আর সন্তান দিয়ে বিচার কোরো না, বিচার কোরো ঈমান আর সৎ আমল দিয়ে। আয়াত যে মাপকাঠি ভেঙে দেয়, তার জায়গায় বসে আরও খাঁটি এক মাপ।"
          },
          {
            "en": "It is worth being plain here. The verse condemns a false belief about prosperity, not prosperity itself, and not the people who hold wealth. It describes what the deceived imagine and corrects it; it licenses nothing against any living person or community who happens to be rich, comfortable or blessed with children. Wealth in a believing hand can be, as Ibn Kathir's cross-verses will show, exactly what brings a servant near. The target is never the gift. It is only the heart that reads the gift as a ruling already handed down in its favour.",
            "bn": "এখানে সোজা কথাটা বলে রাখা দরকার। আয়াত নিন্দা করছে প্রাচুর্য নিয়ে একটা ভুল বিশ্বাসের। প্রাচুর্যের নিন্দা করছে না, সম্পদশালী মানুষেরও নয়। ধোঁকা-খাওয়া লোকেরা কী ভাবে, আয়াত তা তুলে ধরে আর শুধরে দেয়। ধনী, সচ্ছল বা অনেক সন্তানের বরকত পাওয়া কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো ছাড়পত্র দেয় না। ইবন কাসীরের আনা আয়াতগুলোতে সামনেই দেখা যাবে, মুমিনের হাতে সম্পদ ঠিক সেই জিনিস হতে পারে, যা বান্দাকে আল্লাহর কাছে নিয়ে যায়। নিশানা কখনো দানটা নয়। নিশানা কেবল সেই অন্তর, যে দান পেয়েই ধরে নেয়, তার পক্ষে রায় আগেই হয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Qur'an Sends Us",
          "bn": "কুরআন যেখানে নিয়ে যায়"
        },
        "p": [
          {
            "en": "Ibn Kathir does not argue the point in the abstract; he lets the Qur'an interpret itself and gathers a string of verses that say the same thing. He begins with the boast in 34:35, we are greater in wealth and children, and we will not be punished, the exact confidence this verse is answering. He then cites 9:55, so let not their wealth or their children impress you; Allah only intends to punish them through these in the life of this world. Read together, the two verses turn admiration into caution and drain the envy out of the scene.",
            "bn": "ইবন কাসীর কথাটা বায়বীয়ভাবে তর্ক করেন না। তিনি কুরআনকে দিয়েই কুরআনের ব্যাখ্যা করান, আর একই কথা বলা কয়েকটি আয়াত একসঙ্গে গাঁথেন। শুরু করেন ৩৪:৩৫ আয়াতের দম্ভ দিয়ে: আমরা ধনে-সন্তানে বড়, আর আমাদের শাস্তি হবে না, ঠিক এই আত্মবিশ্বাসেরই জবাব দিচ্ছে এ আয়াত। এরপর তিনি টানেন ৯:৫৫: তাদের ধন আর সন্তান যেন তোমাকে মুগ্ধ না করে, আল্লাহ তো এসব দিয়ে দুনিয়ার জীবনেই তাদের শাস্তি দিতে চান। একসঙ্গে পড়লে দুটি আয়াত মুগ্ধতাকে সতর্কতায় বদলে দেয়, আর দৃশ্য থেকে হিংসাটুকু নিংড়ে বের করে দেয়।"
          },
          {
            "en": "The chain continues, and each link names the mechanism. Ibn Kathir quotes 3:178, We only grant them respite so that they may increase in sin, and then the sharpest, 68:44 and 68:45, We shall draw them on gradually from where they do not know, and I will grant them respite; My plan is firm. He points at 74:11 through 74:16, the man created alone and given stretched-out wealth and sons as witnesses, who still hopes for more. He closes with 34:37, it is not your wealth or children that bring you near to Us, except whoever believes and acts well. Reprieve and nearness are told apart, verse by verse.",
            "bn": "আয়াতের সারি আরও এগোয়, আর প্রতিটি আয়াত ব্যাপারটা কীভাবে ঘটে তা খুলে বলে। ইবন কাসীর উদ্ধৃত করেন ৩:১৭৮: আমি তো তাদের অবকাশ দিই কেবল এ জন্য যেন তারা গুনাহে আরও বাড়ে। তারপর সবচেয়ে ধারালো আয়াত দুটি, ৬৮:৪৪ ও ৬৮:৪৫: আমি তাদের ধীরে ধীরে এমন দিক থেকে টেনে নেব যা তারা জানে না, আর আমি তাদের অবকাশ দেব, নিশ্চয় আমার কৌশল মজবুত। তিনি ৭৪:১১ থেকে ৭৪:১৬ আয়াতের দিকেও ইশারা করেন। সেখানে আছে সেই লোকের কথা, যাকে আল্লাহ একা সৃষ্টি করলেন, তারপর দিলেন অঢেল সম্পদ আর চোখের সামনে থাকা ছেলেরা, তবু সে আরও চায়। শেষ করেন ৩৪:৩৭ দিয়ে: তোমাদের ধন আর সন্তান তোমাদের আমার কাছে আনে না, তবে যে ঈমান আনে আর সৎ কাজ করে, তার কথা আলাদা। এভাবে আয়াতের পর আয়াতে অবকাশ আর নৈকট্যকে আলাদা করে চিনিয়ে দেওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Reprieve Ends",
          "bn": "অবকাশ যখন ফুরায়"
        },
        "p": [
          {
            "en": "As-Sa'di follows the reprieve to its edge. Explaining they do not perceive, he says they fail to grasp that We grant them respite and delay and heap blessings on them so that they increase in sin, so that their punishment in the Hereafter is made complete, and so that they grow proud of what they were given. Then he lets the next stroke fall in the Qur'an's own words: until, when they rejoiced in what they were given, We seized them suddenly. The pleasure and the seizure are drawn as a single motion, the second hidden inside the first.",
            "bn": "সা'দী অবকাশের কথাটাকে তার শেষ মাথা পর্যন্ত নিয়ে যান। বাল লা ইয়াশউরূন-এর ব্যাখ্যায় তিনি বলেন, তারা বোঝে না যে আমি তাদের অবকাশ দিই, ঢিল দিই, নিয়ামতের পর নিয়ামত দিয়ে যাই, যাতে তারা গুনাহে আরও বাড়ে, আখিরাতে তাদের শাস্তি পূর্ণ হয়, আর যা পেয়েছে তা নিয়ে তারা অহংকারে ফুলে ওঠে। এরপর পরের আঘাতের কথা তিনি বলেন কুরআনের ভাষাতেই: শেষে যখন তারা যা পেয়েছিল তাতে উল্লাসে মেতে উঠল, তখন আমি তাদের হঠাৎ পাকড়াও করলাম। আনন্দ আর পাকড়াও এখানে যেন একটাই টান, পাকড়াও লুকিয়ে ছিল আনন্দের ভেতরেই।"
          },
          {
            "en": "This is why the wealth felt like good news to its holders right up to the end. Nothing in the outward run of their lives warned them, because istidraj works precisely by looking like favour. The comfort was real, the sons were real, the years of ease were real; only the meaning was withheld. As-Sa'di's citation lands the point the whole passage has been building toward: a rope allowed to run out is still a rope, and the length of it is no kindness if it ends at a cliff the runner cannot see.",
            "bn": "এ কারণেই সম্পদের মালিকদের কাছে একেবারে শেষ পর্যন্ত সম্পদটাকে সুসংবাদই মনে হয়েছে। তাদের জীবনের বাইরের চেহারায় সতর্ক হওয়ার মতো কিছুই ছিল না, কারণ ইসতিদরাজের কৌশলটাই হলো দেখতে অনুগ্রহের মতো হওয়া। আরাম সত্যি ছিল, সন্তানরা সত্যি ছিল, স্বস্তির বছরগুলোও সত্যি ছিল। শুধু আসল মানেটা তাদের কাছে গোপন ছিল। গোটা আলোচনা যে কথার দিকে এগোচ্ছিল, সা'দীর উদ্ধৃত আয়াত সেটাই স্পষ্ট করে দেয়: ঢিল দেওয়া দড়িও দড়িই। দড়ি যদি এমন খাদের কিনারে গিয়ে শেষ হয়, যা দৌড়ানো লোকটি দেখতেই পায় না, তবে তার লম্বা হওয়াটা কোনো দয়া নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Given the World, Not Faith",
          "bn": "দুনিয়া দেওয়া হয়, দ্বীন নয়"
        },
        "p": [
          {
            "en": "Under this verse Ibn Kathir cites a narration that turns the whole idea into a single sentence a person can carry. He reports that Imam Ahmad recorded from Ibn Mas'ud (RA) that the Prophet said: Allah gives the things of this world to those whom He loves and those whom He does not love, but He gives religious commitment only to those whom He loves; so whoever Allah gives religious commitment, He has loved him. The wealth, in other words, is handed to the loved and the unloved alike. Only the din is the sign, because only the din is given selectively.",
            "bn": "এ আয়াতের আলোচনায় ইবন কাসীর একটি বর্ণনা আনেন, যা গোটা ভাবনাটাকে এক বাক্যে ধরে দেয়, যে বাক্য মানুষ মনে গেঁথে রাখতে পারে। তিনি জানান, ইমাম আহমাদ ইবন মাসউদ (রাঃ) থেকে বর্ণনা করেছেন, নবী ﷺ বলেছেন: আল্লাহ দুনিয়ার জিনিস দেন তাকেও যাকে তিনি ভালোবাসেন, তাকেও যাকে ভালোবাসেন না। কিন্তু দ্বীন তিনি কেবল তাকেই দেন যাকে ভালোবাসেন। তাই আল্লাহ যাকে দ্বীন দিয়েছেন, তাকে তিনি ভালোবেসেছেন। মানে সম্পদ প্রিয় আর অপ্রিয় দুজনকেই সমানভাবে দেওয়া হয়। চিহ্ন কেবল দ্বীন, কারণ দ্বীনই বেছে বেছে দেওয়া হয়।"
          },
          {
            "en": "The narration should be reported as it stands. It comes through the Musnad of Imam Ahmad, and Ibn Kathir cites it here without attaching a grading of his own, so none is claimed for it beyond his citation. Its role is not to add a ruling but to press the verse into the chest. If money reaches the loved and the unloved without distinction, then a full account can never by itself tell a servant where he stands. The single thing that is not handed out indiscriminately, the leaning of the heart toward faith and obedience, is the only thing worth reading as a sign.",
            "bn": "বর্ণনাটি যেমন আছে তেমনভাবেই উল্লেখ করা উচিত। এটি এসেছে ইমাম আহমাদের মুসনাদ থেকে। ইবন কাসীর এখানে নিজে এর কোনো মান উল্লেখ না করেই উদ্ধৃত করেছেন, তাই তাঁর উদ্ধৃতির বাইরে আমরাও এর কোনো মান দাবি করছি না। এটা নতুন কোনো বিধান যোগ করতে আসেনি, এসেছে আয়াতের কথাটা বুকের ভেতর গেঁথে দিতে। টাকা যদি প্রিয়-অপ্রিয় সবার কাছেই বাছবিচার ছাড়া পৌঁছায়, তবে ভরা হিসাব নিজে থেকে কখনো বান্দাকে বলতে পারে না, আল্লাহর কাছে সে কোথায় দাঁড়িয়ে। একটা জিনিসই আল্লাহ যাকে-তাকে দেন না: ঈমান আর আনুগত্যের দিকে অন্তরের টান। চিহ্ন হিসেবে পড়ার মতো কেবল সেটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "They Do Not Perceive",
          "bn": "তারা টেরও পায় না"
        },
        "p": [
          {
            "en": "The pair ends not on their wealth but on their blindness: bal la yash'urun, rather, they do not perceive. Al-Muyassar renders the sense as they do not sense it, and at-Tabari as they do not know that the extending is only reprieve and a drawing-on. The failure is not in their eyes or their ledgers, which see the money clearly enough. It is a failure to read the money. They have every figure and miss the only meaning, mistaking the length of the rope for the safety of the road.",
            "bn": "জোড়া আয়াতটি শেষ হয় তাদের সম্পদে নয়, তাদের অন্ধত্বে: বাল লা ইয়াশউরূন, বরং তারা টেরও পায় না। মুয়াসসার অর্থটা দেন এভাবে, তারা তা অনুভব করে না। আর তাবারী দেন, তারা জানে না যে এই দিয়ে যাওয়া কেবল অবকাশ আর ধীরে টেনে নেওয়া। ঘাটতিটা তাদের চোখে বা খাতায় নয়, ওগুলো টাকা তো ঠিকই দেখে। ঘাটতিটা টাকাকে পড়তে না পারায়। তাদের হাতে সব অঙ্ক আছে, অথচ একমাত্র মানেটাই ফসকে যায়। তারা দড়ির দৈর্ঘ্যকে ভেবে বসে রাস্তার নিরাপত্তা।"
          },
          {
            "en": "This is the quiet danger in an easy life, and it does not belong only to the disbelievers the verse first addressed. Any believer can slip into the same arithmetic: the promotion arrived, the family is well, the accounts are healthy, so surely all is right with God. The verse does not tell such a person to distrust every blessing. It tells him to stop reading blessings as verdicts. Gratitude is the right response to a gift; certainty about one's own standing is not, because the same gift reaches the loved and the unloved alike.",
            "bn": "সহজ-আরামের জীবনে এটাই নিঃশব্দ বিপদ। আর এ বিপদ কেবল সেই কাফিরদের নয়, যাদের উদ্দেশে আয়াতটি প্রথম নাজিল হয়েছিল। যেকোনো মুমিনও একই হিসাবের ফাঁদে পড়তে পারে: পদোন্নতি হয়েছে, পরিবার ভালো আছে, ব্যাংকে টাকাও আছে, তাহলে আল্লাহর সঙ্গে নিশ্চয়ই সব ঠিকঠাক। আয়াত এমন মানুষকে প্রতিটি নিয়ামতকে সন্দেহ করতে বলে না। বলে, নিয়ামতকে রায় ভাবা বন্ধ করুন। দান পেলে তার সঠিক জবাব শোকর। নিজের অবস্থান নিয়ে নিশ্চিন্ত হয়ে যাওয়া নয়, কারণ একই দান প্রিয়-অপ্রিয় সবার কাছেই পৌঁছায়।"
          },
          {
            "en": "So the two verses leave a habit rather than a mood. When something good arrives, the deceived heart reads a receipt and rests; the awake heart takes the gift, gives thanks, and keeps asking what it is being trusted with and how it will answer. As-Sa'di's warning and Ibn Kathir's string of verses point the same way: the settling of the account is never the balance in the hand but the faith and the deeds behind it. Read that way, ease stops being proof of anything and becomes what it always was, a trust still open and a test not yet closed.",
            "bn": "তাই দুটি আয়াত পাঠকের মনে কোনো ক্ষণিকের অনুভূতি নয়, রেখে যায় একটা অভ্যাস। ভালো কিছু এলে ধোঁকা-খাওয়া অন্তর সেটাকে পাওনার রসিদ ভেবে নিশ্চিন্তে বসে পড়ে। জাগ্রত অন্তর দানটা নেয়, শোকর করে, আর নিজেকে জিজ্ঞেস করতে থাকে, এর মাধ্যমে আমার কাছে কী আমানত রাখা হলো, আর আমি এর কী জবাব দেব। সা'দীর সতর্কবাণী আর ইবন কাসীরের আনা আয়াতগুলো একই দিকে ইশারা করে: চূড়ান্ত হিসাব হাতের জমা দিয়ে মেলে না, মেলে তার পেছনের ঈমান আর আমল দিয়ে। এভাবে দেখলে স্বাচ্ছন্দ্য আর কোনো কিছুর প্রমাণ থাকে না। তা আসলে বরাবর যা ছিল তা-ই: এখনো চলমান এক আমানত, এখনো শেষ না হওয়া এক পরীক্ষা।"
          }
        ]
      }
    ]
  },
  "23:56": {
    "sections": [
      {
        "h": {
          "en": "Where the Sentence Lands",
          "bn": "বাক্য যেখানে গিয়ে থামে"
        },
        "p": [
          {
            "en": "Nusari'u lahum fi al-khayrat; bal la yash'urun: is it that We hasten for them in good things? Rather, they do not perceive. These seven Arabic words are the second half of a sentence that began in 23:55 with the wealth and children God extends to the deniers. That first half, and the assumption it exposes, has its own reflection. This verse holds what is left: the predicate the question was waiting for, and the reply to it. The full weight of the thought falls here, on a verb about speed and a phrase about good.",
            "bn": "নুসারিউ লাহুম ফিল খাইরাত, বাল লা ইয়াশউরূন: আমি কি তাদের জন্য কল্যাণে দ্রুততা করছি? না, বরং তারা বোঝে না। আরবি এই সাতটি শব্দ আসলে একটি বাক্যের দ্বিতীয় অংশ। বাক্যটা শুরু হয়েছিল ২৩:৫৫ আয়াতে, অস্বীকারকারীদের আল্লাহ যে ধন আর সন্তান দিয়ে যাচ্ছেন সেই কথা দিয়ে। প্রথম অংশ আর তার ভেতরের ভুল ধারণা নিয়ে আলাদা আলোচনা আছে। এ আয়াতে বাকিটুকু: প্রশ্ন যে বিধেয়ের অপেক্ষায় ছিল সেটা, আর তার জবাব। পুরো ভাবনার ভার এসে পড়ে এখানেই, দ্রুততার একটি ক্রিয়া আর কল্যাণের একটি শব্দবন্ধের উপর।"
          },
          {
            "en": "At-Tabari, explaining the sentence under 23:55, shows how the two verses join. He reads the ma of annama as alladhi, that which, so the question runs: do they reckon that what We give them in this passing world of wealth and children is Us hastening for them? The clause nusari'u lahum is therefore not a fresh statement. It is the conclusion the deniers have drawn, quoted back to them in God's own voice and held up for inspection. The reply, bal la yash'urun, follows in the same breath, with no pause left for an answer.",
            "bn": "দুই আয়াত কীভাবে জোড়া লাগে, তাবারী তা দেখান ২৩:৫৫ আয়াতের ব্যাখ্যায়। তিনি আন্নামা শব্দের মা-কে পড়েন আল্লাযী অর্থে, অর্থাৎ যা কিছু। তাহলে প্রশ্নটা দাঁড়ায়: দুনিয়ার এই নগদ জীবনে আমি তাদের যে ধন আর সন্তান দিচ্ছি, তারা কি ভাবে তা দিয়ে আমি তাদের জন্য দ্রুততা করছি? কাজেই নুসারিউ লাহুম নতুন কোনো ঘোষণা নয়। অস্বীকারকারীরা নিজেরা যে সিদ্ধান্তে পৌঁছেছে, আল্লাহ সেটাই নিজের ভাষায় তাদের সামনে তুলে ধরছেন, যাচাই করে দেখার জন্য। জবাব বাল লা ইয়াশউরূন আসে একই নিঃশ্বাসে। উত্তর দেওয়ার কোনো ফাঁক রাখা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Racing on Their Behalf",
          "bn": "তাদের হয়ে দৌড়"
        },
        "p": [
          {
            "en": "At-Tabari glosses the verb with two others of the same pattern: nusabiqu lahum fi khayrat al-akhira wa-nubadiru lahum fiha, We race ahead for them in the good things of the Hereafter and hurry to bring them those good things. Notice where he places the good. It is not in this world but in the next. On his reading the deniers have not merely enjoyed their wealth; they have taken it as an early instalment of a reward still to come. The money in the hand becomes, in their minds, a sign of a seat already reserved.",
            "bn": "তাবারী ক্রিয়াটির ব্যাখ্যা দেন একই গড়নের আরও দুটি ক্রিয়া দিয়ে: নুসাবিকু লাহুম ফী খাইরাতিল আখিরাহ, ওয়া নুবাদিরু লাহুম ফীহা। অর্থাৎ আখিরাতের কল্যাণে আমি তাদের হয়ে আগে আগে দৌড়াচ্ছি, তাড়াতাড়ি তা তাদের কাছে পৌঁছে দিচ্ছি। কল্যাণটা তিনি কোথায় রাখছেন, খেয়াল করুন। দুনিয়ায় নয়, আখিরাতে। তাঁর পাঠে অস্বীকারকারীরা শুধু সম্পদ ভোগই করেনি। তারা সেটাকে ধরে নিয়েছে সামনে আসা পুরস্কারের অগ্রিম কিস্তি হিসেবে। হাতের টাকা তাদের মনে হয়ে ওঠে আগেভাগে সংরক্ষিত আসনের প্রমাণ।"
          },
          {
            "en": "The verb is God's, and the deniers stand only as beneficiaries: lahum, for them. They do not hasten; they are hastened for. Al-Baghawi spells out what they imagine that hastening to be: na'ajjilu lahum fi al-khayrat, We bring good things forward for them early, and set them before them as a reward for their deeds, because We are pleased with them. Two assumptions sit inside that gloss. Their deeds, they suppose, have earned something, and God's pleasure with them is the reason it arrived so quickly.",
            "bn": "ক্রিয়াটি আল্লাহর, আর অস্বীকারকারীরা কেবল প্রাপক: লাহুম, তাদের জন্য। তারা নিজেরা ছোটে না, তাদের জন্য ছোটা হয়। এই ছোটাকে তারা কী ভাবে, বাগাভী তা খুলে বলেন: নুআজ্জিলু লাহুম ফিল খাইরাত। অর্থাৎ আমি তাদের জন্য কল্যাণ আগেভাগে এনে দিচ্ছি, তাদের আমলের সওয়াব হিসেবে সামনে রেখে দিচ্ছি, কারণ আমি তাদের উপর সন্তুষ্ট। এই ব্যাখ্যার ভেতরে দুটি ধারণা লুকিয়ে আছে। এক, তাদের আমল কিছু একটা অর্জন করেছে। দুই, তাদের উপর আল্লাহর সন্তুষ্টিই কারণ, যে জন্য তা এত তাড়াতাড়ি এসেছে।"
          },
          {
            "en": "Al-Muyassar, which the API groups across 23:55 and 23:56, adds one word that names the mood: a good hastened to them that they deserve, yastahiqqunahu. Put the three glosses together and the presumption has a clear outline. Deserved, early, and a token of approval: that is how the comfortable denier reads his own prosperity. The verse does not argue with each part in turn. It sets the whole frame aside at once, and, as its last words will show, the error it names lies not in the gift but in the one reading it.",
            "bn": "মুয়াসসার, যাকে API ২৩:৫৫ ও ২৩:৫৬ একসঙ্গে ধরে রেখেছে, একটি শব্দ যোগ করে মনের অবস্থাটা ধরিয়ে দেয়: এমন কল্যাণ, যা তাদের প্রাপ্য, ইয়াসতাহিক্কূনাহু। তিনটি ব্যাখ্যা পাশাপাশি রাখলে ধারণাটার চেহারা পরিষ্কার হয়ে যায়। প্রাপ্য, আগাম, আর সন্তুষ্টির চিহ্ন। সচ্ছল অস্বীকারকারী নিজের সচ্ছলতাকে এভাবেই পড়ে। আয়াতটি একেকটা অংশ ধরে তর্ক করে না। পুরো কাঠামোটাই এক ধাক্কায় সরিয়ে দেয়। আর শেষ শব্দগুলো দেখিয়ে দেবে, ভুলটা দানে নয়, দান যে পড়ছে তার পাঠে।"
          }
        ]
      },
      {
        "h": {
          "en": "Mujahid Names the Audience",
          "bn": "মুজাহিদ শ্রোতার নাম বলেন"
        },
        "p": [
          {
            "en": "At-Tabari carries a report from Mujahid, through Ibn Abi Najih, that glosses each verb in turn. On annama numidduhum he said: We give them. On nusari'u lahum he said: We increase them in good, numli lahum, We grant them respite. Then he added: this is about Quraysh. At-Tabari gives the same from Ibn Jurayj from Mujahid. The gloss does something careful with the word good. It keeps it, an increase in good, and then sets beside it the word for a reprieve, as if the two were a single act seen from two sides.",
            "bn": "তাবারী ইবন আবী নাজীহের সূত্রে মুজাহিদের একটি বক্তব্য এনেছেন, যেখানে তিনি ক্রিয়াগুলোর অর্থ একে একে বলেছেন। আন্নামা নুমিদ্দুহুম সম্পর্কে তিনি বলেন: আমি তাদের দিই। নুসারিউ লাহুম সম্পর্কে বলেন: আমি তাদের কল্যাণে বাড়িয়ে দিই, নুমলী লাহুম, তাদের অবকাশ দিই। তারপর যোগ করেন: এ কথা কুরাইশ সম্পর্কে। ইবন জুরাইজের সূত্রেও তাবারী মুজাহিদ থেকে একই কথা এনেছেন। কল্যাণ শব্দটা নিয়ে এ ব্যাখ্যা বেশ সাবধানী। শব্দটা সে রেখে দেয়, কল্যাণে বৃদ্ধি। তারপর তার পাশে বসায় অবকাশের শব্দ। যেন দুটো একই কাজ, শুধু দুই দিক থেকে দেখা।"
          },
          {
            "en": "At-Tabari's own gloss under 23:55 ties the pronoun to the factions just described, those who split their religion into pieces. Mujahid's naming of Quraysh points to a narrower first audience, the Prophet's own opponents in Makkah. The two are reported side by side, one broad and one specific, and neither text sets them against each other. Either way the verse is aimed at a definite group who denied the message and took their comfort as proof that all was well with them. It describes them. It does not hand anyone a list of names for today.",
            "bn": "২৩:৫৫ আয়াতে তাবারী নিজে সর্বনামটিকে জুড়েছেন ঠিক আগে বর্ণিত দলগুলোর সঙ্গে, যারা নিজেদের দ্বীনকে টুকরো টুকরো করেছিল। মুজাহিদ কুরাইশের নাম নিয়ে প্রথম শ্রোতাদের আরও নির্দিষ্ট করেন: মক্কায় নবী ﷺ-এর নিজের বিরোধীরা। দুটি বক্তব্য পাশাপাশি এসেছে, একটি ব্যাপক, অন্যটি নির্দিষ্ট। কোনো লেখাই একটাকে অন্যটার বিপরীতে দাঁড় করায়নি। যেভাবেই পড়া হোক, আয়াতের লক্ষ্য এক নির্দিষ্ট দল, যারা বার্তাকে অস্বীকার করেছিল আর নিজেদের সচ্ছলতাকে ধরে নিয়েছিল সব ঠিক থাকার প্রমাণ বলে। আয়াত তাদের বর্ণনা দেয়। আজকের কারও নামের তালিকা কারও হাতে তুলে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Read With a Different Letter",
          "bn": "ভিন্ন হরফে পাঠ"
        },
        "p": [
          {
            "en": "Al-Qurtubi records that Abu 'Abd al-Rahman as-Sulami and 'Abd al-Rahman ibn Abi Bakra read yusari'u, with a ya in place of the nun. The subject then becomes imdaduna, Our extending: the provision itself hastens for them in good things. He allows a second sense on that reading, with a word understood, so that it means Allah hastens for them. At-Tabari preserves the exchange behind it. Khalid al-Hadhdha' asked 'Abd al-Rahman ibn Abi Bakra about the phrase and he recited it with the ya, which at-Tabari takes to mean: Our supply of wealth and sons hastens for them in good things.",
            "bn": "কুরতুবী জানান, আবূ আবদির রহমান আস-সুলামী ও আবদুর রহমান ইবন আবী বাকরা পড়েছেন ইউসারিউ, নূনের জায়গায় ইয়া দিয়ে। তখন কর্তা হয়ে যায় ইমদাদুনা, আমার জোগান দেওয়া। অর্থাৎ জোগানটাই তাদের জন্য কল্যাণে দ্রুত এগিয়ে চলে। এই পাঠে তিনি আরেকটি অর্থও সম্ভব মনে করেন, একটি শব্দ উহ্য ধরে: আল্লাহ তাদের জন্য দ্রুততা করেন। এর পেছনের কথোপকথনটা তাবারী সংরক্ষণ করেছেন। খালিদ আল-হাযযা আবদুর রহমান ইবন আবী বাকরাকে শব্দগুলো সম্পর্কে জিজ্ঞেস করেন, আর তিনি তা ইয়া দিয়ে পড়ে শোনান। তাবারীর ধারণা, তিনি বোঝাতে চেয়েছেন: ধন আর সন্তান দিয়ে আমার জোগান তাদের জন্য কল্যাণে দ্রুত এগোয়।"
          },
          {
            "en": "Al-Qurtubi lists further readings. One, reported by an-Nahhas, has yusara'u in the passive, with three possible ways to parse it. Al-Mahdawi reports that al-Hurr an-Nahwi read nusri'u, which, the report adds, carries the same meaning as the reading of the majority. Ath-Tha'labi then gives the verdict al-Qurtubi relays: the correct reading is that of the generality, nusari'u, because it matches numidduhum, We extend, in the verse before. The first-person voice of the giving runs on unbroken into the first-person voice of the hastening.",
            "bn": "কুরতুবী আরও কয়েকটি পাঠের কথা বলেন। নাহহাসের বর্ণনায় একটি পাঠ ইউসারাউ, যেখানে কে দ্রুততা করছে তার নাম নেই, আর এর বিশ্লেষণ তিনটি উপায়ে হতে পারে। মাহদাবী জানান, হুর আন-নাহবী পড়েছেন নুসরিউ। বর্ণনায় এও আছে যে এর অর্থ অধিকাংশের পাঠের অর্থই। এরপর সা'লাবীর রায় কুরতুবী উদ্ধৃত করেন: সঠিক পাঠ সাধারণের পাঠ, নুসারিউ। কারণ এটা আগের আয়াতের নুমিদ্দুহুম, আমি জোগান দিই, শব্দের সঙ্গে মিলে যায়। দেওয়ার কথা শুরু হয়েছিল আল্লাহর নিজের 'আমি' দিয়ে, দ্রুততার কথাও সেই 'আমি'-র মুখেই এগিয়ে চলে।"
          },
          {
            "en": "What the readings show is worth a moment. Whether the subject is God, His extending, or left unnamed, the thing being questioned does not move. In every version someone has concluded that a flow of provision is a race run for his good, and in every version the reply is the same three words. The grammar can be turned several ways; the assumption beneath it is denied in all of them. A reader who meets a different recitation of this phrase meets the same warning, in the same place.",
            "bn": "এই পাঠগুলো থেকে একটা জিনিস চোখে পড়ে। কর্তা আল্লাহ হোন, তাঁর জোগান হোক, বা কর্তার নামই না থাকুক, প্রশ্নের বিষয়টা নড়ে না। প্রতিটি পাঠেই কেউ একজন ধরে নিয়েছে, রিজিকের এই স্রোত তার কল্যাণের জন্য চলা এক দৌড়। আর প্রতিটি পাঠেই জবাব সেই একই তিনটি শব্দ। ব্যাকরণ কয়েক দিকে ঘোরানো যায়, কিন্তু তার নিচের ধারণাটা সবখানেই নাকচ। এ বাক্যের ভিন্ন কোনো কিরাআত যিনি শুনবেন, তিনিও একই জায়গায় একই সতর্কবার্তা পাবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "One Word Turns It",
          "bn": "এক শব্দে মোড় ঘোরে"
        },
        "p": [
          {
            "en": "The reply does not say no. It begins with bal, rather, and moves past the question to the questioner. The deniers supposed that God was rushing good to them; the verse does not dispute that good has reached them. It points instead at what they lack: la yash'urun, they do not perceive. Al-Qurtubi completes the clause: they do not perceive that this is a fitna for them and an istidraj, a trial and a drawing-on. Al-Baghawi completes it more briefly: they do not perceive that it is a drawing-on for them.",
            "bn": "জবাবটা সরাসরি 'না' বলে না। শুরু হয় বাল দিয়ে, অর্থাৎ বরং, আর প্রশ্ন পেরিয়ে চলে যায় প্রশ্নকারীর কাছে। অস্বীকারকারীরা ভেবেছিল, আল্লাহ তাদের দিকে কল্যাণ ছুটিয়ে পাঠাচ্ছেন। তাদের কাছে কল্যাণ যে পৌঁছেছে, আয়াত তা নিয়ে বিতর্ক করে না। আঙুল তোলে তাদের ঘাটতির দিকে: লা ইয়াশউরূন, তারা বোঝে না। কুরতুবী বাক্যটা পূর্ণ করেন এভাবে: তারা বোঝে না যে এটা তাদের জন্য ফিতনা আর ইসতিদরাজ, অর্থাৎ পরীক্ষা আর ধাপে ধাপে টেনে নেওয়া। বাগাভী আরও সংক্ষেপে বলেন: তারা বোঝে না যে এ তাদের জন্য ইসতিদরাজ।"
          },
          {
            "en": "The commentators render the verb two ways. Under 23:55, at-Tabari puts it as la ya'lamun, they do not know that My extending to them is only a respite and a drawing-on. Al-Muyassar puts it as la yuhissuna, they do not sense it. One is the language of knowing, the other closer to feeling, and the verse leaves room for both. The failure is the same in each case: the comfort is seen clearly and its purpose missed entirely. The deniers are not blind to the gift. They are blind to the test inside it.",
            "bn": "তাফসীরকারেরা ক্রিয়াটির অর্থ বলেন দুইভাবে। ২৩:৫৫ আয়াতের আলোচনায় তাবারী বলেন লা ইয়া'লামূন: তারা জানে না যে তাদের প্রতি আমার জোগান কেবল অবকাশ আর ধাপে ধাপে টেনে নেওয়া। মুয়াসসার বলে লা ইউহিসসূন: তারা টের পায় না। একটি জানার ভাষা, অন্যটি অনুভবের কাছাকাছি। আয়াতে দুটোরই জায়গা আছে। ব্যর্থতা দুই ক্ষেত্রেই এক: আরামটা পরিষ্কার চোখে পড়ে, অথচ তার উদ্দেশ্য পুরোপুরি চোখ এড়িয়ে যায়। অস্বীকারকারীরা দানের ব্যাপারে অন্ধ নয়। তারা অন্ধ দানের ভেতরে লুকানো পরীক্ষার ব্যাপারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Good Given as Trial",
          "bn": "পরীক্ষা হয়ে আসা কল্যাণ"
        },
        "p": [
          {
            "en": "Al-Muyassar's gloss turns on a single admission. It does not call the good false. It says: We only hasten the good to them as a fitna for them and as istidraj, but they do not sense it. The good stays good; what changes is its purpose. Mujahid's word, numli lahum, points the same way: a respite granted, a rope lengthened. Respite here is neither neglect nor approval. It is time given, and time given is time that will be asked about, which is why the verse calls the failure a failure to perceive.",
            "bn": "মুয়াসসারের ব্যাখ্যা একটি স্বীকারোক্তির উপর দাঁড়িয়ে। কল্যাণকে সে মিথ্যা বলে না। বলে: আমি তাদের জন্য কল্যাণ তাড়াতাড়ি আনি কেবল ফিতনা আর ইসতিদরাজ হিসেবে, কিন্তু তারা টের পায় না। কল্যাণ কল্যাণই থাকে, বদলে যায় তার উদ্দেশ্য। মুজাহিদের শব্দ নুমলী লাহুমও একই দিকে ইঙ্গিত করে: অবকাশ দেওয়া, দড়ি লম্বা করে ছেড়ে দেওয়া। এই অবকাশ অবহেলা নয়, সন্তুষ্টিও নয়। এ হলো দেওয়া সময়, আর দেওয়া সময়ের হিসাব চাওয়া হবে। সেজন্যই আয়াত ব্যর্থতাটাকে বলে না-বোঝার ব্যর্থতা।"
          },
          {
            "en": "Ibn Kathir reads the whole sentence through three words, istidraj, inzar and imla', a drawing-on, a deferment and a lengthening of the rope, and his chain of supporting verses belongs to the sentence as a whole, already traced under 23:55. Here it is enough to see what this half adds. The test sits inside the verb itself. What feels to the deniers like speed towards good is, seen from the other side, a delay before the reckoning. They feel the hastening keenly. The delay is the part they do not perceive.",
            "bn": "ইবন কাসীর পুরো বাক্যটা পড়েন তিনটি শব্দ দিয়ে: ইসতিদরাজ, ইনযার আর ইমলা। ধাপে ধাপে টেনে নেওয়া, সময় পিছিয়ে দেওয়া, আর দড়ি লম্বা করা। সমর্থনে তিনি যে আয়াতগুলো এনেছেন, সেগুলো গোটা বাক্যের, আর ২৩:৫৫ আয়াতের আলোচনায় তা দেখা হয়ে গেছে। এখানে শুধু দেখার বিষয়, এই অর্ধেক কী যোগ করে। পরীক্ষাটা লুকিয়ে আছে ক্রিয়ার ভেতরেই। অস্বীকারকারীদের কাছে যা কল্যাণের দিকে দ্রুত ছুটে চলা, উল্টো দিক থেকে দেখলে তা হিসাবের আগে দেওয়া বিলম্ব। দ্রুততাটা তারা ভালোই টের পায়। বিলম্বটাই তারা বোঝে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hastened For, or Hastening",
          "bn": "কারও জন্য ছোটা, নাকি নিজে ছোটা"
        },
        "p": [
          {
            "en": "Al-Baghawi closes his note on this verse with a bridge: then He mentioned those who hasten in good things. Five verses on, in 23:61, the phrase returns: ula'ika yusari'una fi al-khayrat wa-hum laha sabiqun, it is those who hasten to good deeds, and they outstrip others in them. The verb and the phrase are the same, and the grammar is reversed. In 23:56 God is the subject and the deniers only receive, lahum. In 23:61 the believers are the subject, and they themselves do the hastening.",
            "bn": "বাগাভী এ আয়াতের আলোচনা শেষ করেন একটি সেতু দিয়ে: তারপর তিনি কল্যাণে দ্রুতগামীদের কথা বললেন। পাঁচ আয়াত পরে, ২৩:৬১ আয়াতে, শব্দবন্ধটা ফিরে আসে: উলাইকা ইউসারিঊনা ফিল খাইরাতি ওয়া হুম লাহা সাবিকূন। এরাই কল্যাণকাজে দ্রুত ছোটে, আর তাতে তারা অগ্রগামী। ক্রিয়া এক, শব্দবন্ধও এক, কিন্তু ভূমিকা উল্টে গেছে। ২৩:৫৬ আয়াতে কর্তা আল্লাহ, অস্বীকারকারীরা কেবল গ্রহীতা, লাহুম। ২৩:৬১ আয়াতে কর্তা মুমিনরা, ছোটার কাজটা তারা নিজেরাই করে।"
          },
          {
            "en": "Between the two stand the believers of 23:57 to 23:60: apprehensive from fear of their Lord, believing in His signs, associating no one with Him, and giving what they give while their hearts are fearful that they will return to Him. Those are the people the Qur'an calls hasteners. The contrast is brief but pointed. The deniers wait for good to be raced towards them and take its arrival as a verdict; the believers race towards good and still give with fearful hearts. In this passage the speed belongs to whoever runs.",
            "bn": "দুই আয়াতের মাঝখানে ২৩:৫৭ থেকে ২৩:৬০ আয়াতের মুমিনরা। তারা রবের ভয়ে শঙ্কিত, তাঁর নিদর্শনে বিশ্বাসী, তাঁর সঙ্গে কাউকে শরিক করে না। যা দেওয়ার দেয়, অথচ অন্তর কাঁপে এই ভয়ে যে তাঁর কাছেই ফিরে যেতে হবে। কুরআন এদেরই বলে দ্রুতগামী। তুলনাটা ছোট, কিন্তু ধারালো। অস্বীকারকারীরা বসে থাকে, কল্যাণ তাদের দিকে ছুটে আসবে বলে, আর এসে পড়লে সেটাকেই রায় ধরে নেয়। মুমিনরা নিজেরাই কল্যাণের দিকে ছোটে, তবু ভয়ে কাঁপা অন্তর নিয়ে দান করে। এ অংশে দ্রুততার কৃতিত্ব তারই, যে নিজে দৌড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question Turned Inward",
          "bn": "প্রশ্ন এবার পাঠকের দিকে"
        },
        "p": [
          {
            "en": "The verse describes a particular group: the deniers this passage addresses, who read their wealth and sons as proof that all was well with them. It describes what the text describes and licenses nothing against any living person or community. It passes no sentence on anyone who is rich today, prosperous or blessed with children, and it gives no one the right to look at a neighbour's comfort and call it istidraj. Nor does it turn poverty into a mark of favour. It denies one inference only: that provision, by itself, is approval.",
            "bn": "আয়াতটি একটি নির্দিষ্ট দলের বর্ণনা দেয়: এ অংশ যাদের উদ্দেশ করে বলা, সেই অস্বীকারকারীরা, যারা নিজেদের ধন আর সন্তানকে সব ঠিক থাকার প্রমাণ বলে পড়েছিল। পাঠ যা বর্ণনা করে, আয়াত শুধু সেটুকুই বলে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো অনুমতি দেয় না। আজ যিনি ধনী, সচ্ছল বা সন্তানে ভরা সংসারের মালিক, তাঁর উপর এ আয়াত কোনো রায় দেয় না। প্রতিবেশীর আরাম দেখে তাকে ইসতিদরাজ বলার অধিকারও কাউকে দেয় না। আবার দারিদ্র্যকেও সন্তুষ্টির চিহ্ন বানায় না। আয়াত নাকচ করে কেবল একটি সিদ্ধান্ত: রিজিক নিজে নিজেই সন্তুষ্টির প্রমাণ।"
          },
          {
            "en": "On hadith: Ibn Kathir cites under this verse a narration from the Musnad of Imam Ahmad on the authority of Ibn Mas'ud (RA), about God giving the world to those He loves and those He does not. It could not be confirmed on a hadith page carrying its collector's own grading, so this article leaves it aside. None of the other commentaries fetched for the verse attaches a hadith to it, and none gives an occasion of revelation. Its placement does that work instead, between the divided factions and the hastening believers.",
            "bn": "হাদীসের কথা: এ আয়াতের আলোচনায় ইবন কাসীর ইমাম আহমাদের মুসনাদ থেকে ইবন মাসঊদ (রাঃ)-এর সূত্রে একটি বর্ণনা এনেছেন। তাতে আছে, আল্লাহ দুনিয়া দেন যাকে ভালোবাসেন তাকেও, যাকে ভালোবাসেন না তাকেও। সংকলকের নিজের মাননির্ণয়সহ কোনো হাদীস-পাতায় বর্ণনাটি মিলিয়ে দেখা সম্ভব হয়নি। তাই এ লেখায় সেটি রাখা হয়নি। এ আয়াতের জন্য সংগ্রহ করা অন্য কোনো তাফসীর আয়াতটির সঙ্গে কোনো হাদীস জোড়েনি, কোনো শানে নুযূলও দেয়নি। সে কাজটা করে আয়াতের অবস্থান: একদিকে বিভক্ত দলগুলো, অন্যদিকে কল্যাণে ছুটে চলা মুমিনরা।"
          },
          {
            "en": "What remains is the question turned on the reader. Any blessing can be taken the deniers' way, as a race run on my behalf that proves I am in the right. Or it can be taken as a trust, received with thanks and spent in the race the believers run. The verse offers no formula for telling, from the outside, which is which in another person's life. It asks only that I stop reading my own ease as a verdict, and start asking what I am hastening towards.",
            "bn": "বাকি থাকে প্রশ্নটা, এবার পাঠকের দিকে ফেরানো। যে-কোনো নিয়ামতকে অস্বীকারকারীদের মতো করে নেওয়া যায়, যেন আমার হয়ে কেউ দৌড়াচ্ছে আর তাতেই প্রমাণ হয় আমি ঠিক আছি। আবার আমানত হিসেবেও নেওয়া যায়: শোকরের সঙ্গে গ্রহণ করা, আর মুমিনদের সেই দৌড়ে খরচ করা। অন্যের জীবনে কোনটা কী, বাইরে থেকে তা মাপার কোনো সূত্র আয়াত দেয় না। সে শুধু চায়, আমি নিজের স্বাচ্ছন্দ্যকে রায় ভেবে পড়া বন্ধ করি, আর নিজেকে জিজ্ঞেস করি: আমি কোন দিকে ছুটছি?"
          }
        ]
      }
    ]
  },
  "23:58": {
    "sections": [
      {
        "h": {
          "en": "Four Portraits, One Lord",
          "bn": "চার ছবি, এক রব"
        },
        "p": [
          {
            "en": "Wa-lladhina hum bi-ayati rabbihim yu'minun: and those who believe in the signs of their Lord. Five Arabic words, and the second of four traits. The passage before it described people who take wealth and sons as proof that good is being hastened to them, and 23:56 closed on the verdict that they do not perceive. Al-Qurtubi, at 23:57, explains the turn: having finished with the deniers and the warning to them, Allah follows with the believers who hasten to good deeds, gives them His promise, and describes them by their most telling qualities.",
            "bn": "ওয়াল্লাযীনা হুম বিআয়াতি রাব্বিহিম ইউমিনূন: আর যারা তাদের রবের নিদর্শনে ঈমান রাখে। আরবিতে মাত্র পাঁচটি শব্দ, চারটি গুণের মধ্যে দ্বিতীয়টি। আগের আয়াতগুলোতে ছিল এমন লোকদের কথা, যারা ধনসম্পদ আর ছেলেসন্তানকে ধরে নেয় এই প্রমাণ হিসেবে যে তাদের দিকে কল্যাণ দ্রুত পাঠানো হচ্ছে। ২৩:৫৬ শেষ হয়েছে এই রায়ে: বরং তারা বোঝে না। এরপরের মোড়টা কুরতুবী ২৩:৫৭-এর আলোচনায় ব্যাখ্যা করেন। কাফিরদের কথা আর তাদের প্রতি হুঁশিয়ারি শেষ করে আল্লাহ এবার আনেন কল্যাণকাজে দ্রুতগামী মুমিনদের কথা। তাদের প্রতিশ্রুতি দেন, আর পরিচয় দেন তাদের সবচেয়ে গভীর গুণগুলো দিয়ে।"
          },
          {
            "en": "The four verses are built alike. Each opens with alladhina, those who; the first three add the pronoun hum, they; and each names their Lord: from fear of their Lord in 23:57, in the signs of their Lord here, with their Lord in 23:59, to their Lord in 23:60. Then 23:61 gathers them all: it is those who hasten to good deeds. So this verse is not a creed to be read on its own. It is one stroke in a portrait that is summed up only at the end.",
            "bn": "চারটি আয়াতের গড়ন একই রকম। প্রতিটি শুরু হয় আল্লাযীনা দিয়ে, অর্থাৎ যারা। প্রথম তিনটিতে সঙ্গে আছে হুম সর্বনাম, অর্থাৎ তারা। আর প্রতিটিতে আছে তাদের রবের নাম: ২৩:৫৭-এ রবের ভয়, এখানে রবের নিদর্শন, ২৩:৫৯-এ রবের সঙ্গে শরিক না করা, ২৩:৬০-এ রবের কাছে ফিরে যাওয়া। তারপর ২৩:৬১ সবাইকে এক জায়গায় জড়ো করে: এরাই কল্যাণকাজে দ্রুত এগিয়ে যায়। তাই এ আয়াত আলাদা করে পড়ার মতো কোনো আকিদার ঘোষণা নয়। এ এক ছবির একটি রেখা, যে ছবির সারকথা আসে একেবারে শেষে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear Given Something to Read",
          "bn": "ভয়ের পাশে বিশ্বাস"
        },
        "p": [
          {
            "en": "As-Sa'di, introducing 23:57, sets the two groups side by side. The deniers had combined wrongdoing with a sense of safety, claiming that what Allah gave them in this world proved their goodness and merit; now He mentions those who combined doing good with fear. Ibn Kathir, in the abridged English on this group of verses, relays a saying of al-Hasan al-Basri to the same effect: the believer combines excellence with awe, while the disbeliever combines evil deeds with a sense of security.",
            "bn": "২৩:৫৭-এর ভূমিকায় সা'দী দুই দলকে পাশাপাশি দাঁড় করান। অস্বীকারকারীরা অন্যায় আর নিশ্চিন্ত ভাব একসঙ্গে ধরে রেখেছিল। তাদের দাবি ছিল, দুনিয়ায় আল্লাহ তাদের যা দিয়েছেন, সেটাই তাদের ভালোত্ব আর মর্যাদার প্রমাণ। এবার আল্লাহ উল্লেখ করেন তাদের কথা, যারা নেক আমলের সঙ্গে ভয়কে মিলিয়েছে। এই আয়াতগুচ্ছের ওপর ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে হাসান বসরীর একটি উক্তি আছে, কথা একই: মুমিন ইহসানের সঙ্গে ভয় মেলায়, আর কাফির মন্দ কাজের সঙ্গে মেলায় নিশ্চিন্ত থাকার ভাব।"
          },
          {
            "en": "Read in that light, the order of the traits speaks to the reader, even though no fetched commentator explains it. Fear comes first, but fear alone can turn into shapeless worry. The verse that follows gives it ground to stand on: signs that tell the fearful who their Lord is, what He wants, and what He has promised. The deniers of 23:55 read the gifts in their hands as a verdict in their own favour. The people of this verse read a different set of signs, and read them as addressed to themselves.",
            "bn": "এভাবে পড়লে গুণগুলোর ক্রম পাঠকের কাছে কিছু বলে, যদিও সংগৃহীত কোনো তাফসীর এ ক্রমের ব্যাখ্যা দেয় না। ভয় আসে প্রথমে। কিন্তু শুধু ভয় সহজেই দিশাহীন দুশ্চিন্তায় গিয়ে ঠেকতে পারে। পরের আয়াত সেই ভয়কে দাঁড়ানোর জমিন দেয়: এমন নিদর্শন, যা ভীত মানুষকে জানিয়ে দেয় তার রব কে, তিনি কী চান, কী ওয়াদা করেছেন। ২৩:৫৫-এর অস্বীকারকারীরা হাতের নিয়ামতকে নিজেদের পক্ষে রায় বলে পড়েছিল। এ আয়াতের মানুষেরা পড়ে অন্য নিদর্শন, আর পড়ে এমনভাবে যেন সেগুলো তাদেরকেই উদ্দেশ করে বলা।"
          }
        ]
      },
      {
        "h": {
          "en": "To Affirm, and to Act",
          "bn": "সত্য মানা, মেনে চলা"
        },
        "p": [
          {
            "en": "What does yu'minun mean here? Three commentators reach for the same verb. At-Tabari: those who affirm as true the verses of His Book and His proofs, musaddiqun. Al-Baghawi gives a single word: yusaddiqun, they affirm. The Muyassar writes that they affirm the verses of Allah in the Qur'an, and then adds a second verb: wa-ya'maluna biha, and they act on them. Affirmation is where all three begin. Only the Muyassar, of the three, writes the acting into the gloss itself.",
            "bn": "এখানে ইউমিনূন শব্দের মানে কী? তিনজন তাফসীরকার একই ক্রিয়ার দিকে হাত বাড়ান। তাবারী বলেন: যারা তাঁর কিতাবের আয়াত আর তাঁর প্রমাণগুলোকে সত্য বলে মানে, মুসাদ্দিকূন। বাগাভী দেন একটিমাত্র শব্দ: ইউসাদ্দিকূন, তারা সত্য বলে মানে। মুয়াসসার লেখে, তারা কুরআনে আল্লাহর আয়াতগুলোকে সত্য বলে মানে। তারপর জুড়ে দেয় দ্বিতীয় ক্রিয়া: ওয়া ইয়া'মালূনা বিহা, আর সেগুলো অনুযায়ী আমল করে। তিনজনেরই শুরু সত্য বলে মানা থেকে। তবে তিনজনের মধ্যে কেবল মুয়াসসারই আমলের কথাটা ব্যাখ্যার ভেতরেই লিখে দেয়।"
          },
          {
            "en": "The addition is small, and it changes the shape of the trait. To believe in a sign, on the Muyassar's reading, is not only to hold it true but to let it move the hand and the foot. That fits the portrait's close: the people described here are those who hasten to good deeds in 23:61, not those who merely assent. It also sits well beside as-Sa'di's gloss, below, in which belief is something that grows. A belief that changed nothing would look out of place between a verse of fear and a verse of giving.",
            "bn": "সংযোজনটা ছোট, কিন্তু গুণটার চেহারা বদলে দেয়। মুয়াসসারের পাঠে নিদর্শনে ঈমান মানে শুধু তা সত্য বলে ধরে রাখা নয়, তা দিয়ে হাত-পা চালানোও। ছবির শেষ রেখার সঙ্গেও এটা মেলে। ২৩:৬১ এদের পরিচয় দেয় কল্যাণকাজে দ্রুতগামী বলে, শুধু সম্মতি দেওয়া লোক বলে নয়। নিচে সা'দীর ব্যাখ্যাও আসছে, যেখানে ঈমান এমন জিনিস যা বাড়ে। যে ঈমান কিছুই বদলায় না, ভয়ের আয়াত আর দানের আয়াতের মাঝখানে তাকে বেমানান লাগত।"
          }
        ]
      },
      {
        "h": {
          "en": "Signs of Decree and Command",
          "bn": "তাকদীর ও বিধানের নিদর্শন"
        },
        "p": [
          {
            "en": "Ibn Kathir divides the signs in two: they believe in His ayat kawniyya and His ayat shar'iyya, the signs of His creating and the signs of His law. The first are what He brings into being and decrees; the second are what He reveals and commands. To show what belief in both looks like, he cites what the Qur'an says of Maryam (AS) in 66:12: wa-saddaqat bi-kalimati rabbiha wa-kutubihi, and she affirmed the words of her Lord and His scriptures.",
            "bn": "ইবন কাসীর নিদর্শনগুলোকে দুই ভাগে ভাগ করেন: তারা ঈমান রাখে তাঁর আয়াতে কাওনিয়্যা ও আয়াতে শার'ইয়্যায়, অর্থাৎ সৃষ্টির নিদর্শনে আর শরিয়তের নিদর্শনে। প্রথমটি হলো যা তিনি অস্তিত্বে আনেন ও নির্ধারণ করেন। দ্বিতীয়টি হলো যা তিনি নাযিল করেন ও আদেশ করেন। দুটোতেই ঈমান দেখতে কেমন, তা বোঝাতে তিনি আনেন ৬৬:১২-তে মারইয়াম (আঃ) সম্পর্কে কুরআনের কথা: ওয়া সাদ্দাকাত বিকালিমাতি রাব্বিহা ওয়া কুতুবিহী, আর তিনি তাঁর রবের বাণী ও তাঁর কিতাবসমূহকে সত্য বলে মেনেছিলেন।"
          },
          {
            "en": "His gloss on her affirmation spells it out. She was certain that whatever came to be came only from Allah's measure and decree, qadar and qada'. And whatever Allah legislated, if it was a command, was among what He loves and is pleased with; if it was a prohibition, it was among what He dislikes and refuses. Belief in the signs of His creating is then a way of receiving events. Belief in the signs of His law is a way of receiving commands: as something He loves, not merely something imposed.",
            "bn": "তাঁর এই মেনে নেওয়ার ব্যাখ্যা ইবন কাসীর খুলে বলেন। মারইয়াম (আঃ) দৃঢ় বিশ্বাস রাখতেন, যা কিছু ঘটে তা ঘটে শুধু আল্লাহর তাকদীর ও ফয়সালায়। আর আল্লাহ যা বিধান দিয়েছেন, তা আদেশ হলে এমন কিছু যা তিনি ভালোবাসেন ও যাতে তিনি সন্তুষ্ট। নিষেধ হলে এমন কিছু যা তিনি অপছন্দ করেন ও প্রত্যাখ্যান করেন। তাহলে সৃষ্টির নিদর্শনে ঈমান হলো ঘটনাকে গ্রহণ করার এক ধরন। শরিয়তের নিদর্শনে ঈমান হলো আদেশকে গ্রহণ করার এক ধরন: তা তাঁর পছন্দের জিনিস, শুধু চাপিয়ে দেওয়া বোঝা নয়।"
          },
          {
            "en": "Ibn Kathir's sentence has a third clause, which the fetched Arabic prints with the word khayr and the abridged English renders as 'if it was good, it would be true.' Its sense is unclear in the text as fetched, so it is set aside here. The two clear clauses are enough for the point. Maryam (AS) met whatever came to be as decree, and met what was revealed as what He loves. On Ibn Kathir's reading, this verse describes the same double reception among those who hasten to good.",
            "bn": "ইবন কাসীরের বাক্যে তৃতীয় একটি অংশও আছে। সংগৃহীত আরবি পাঠে সেখানে খাইর শব্দটি ছাপা, আর সংক্ষিপ্ত ইংরেজি সংস্করণ তার অনুবাদ করেছে: যদি তা ভালো হয়, তবে তা সত্য। সংগৃহীত পাঠে এর অর্থ পরিষ্কার নয়, তাই এখানে তা বাদ রাখা হলো। পরিষ্কার দুটি অংশই মূল কথার জন্য যথেষ্ট। যা কিছু ঘটেছে, মারইয়াম (আঃ) তাকে নিয়েছেন তাকদীর হিসেবে। আর যা নাযিল হয়েছে, তাকে নিয়েছেন তাঁর ভালোবাসার জিনিস হিসেবে। ইবন কাসীরের পাঠে এ আয়াত কল্যাণে দ্রুতগামীদের মধ্যে ঠিক এই দুই রকম গ্রহণের কথাই বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "How Far the Signs Extend",
          "bn": "শব্দটি কতদূর ছড়ায়"
        },
        "p": [
          {
            "en": "Here the commentators differ in breadth, and the difference is worth keeping. The Muyassar confines the signs to the verses of Allah in the Qur'an. At-Tabari speaks of the verses of His Book and His proofs, hujaj, a word that may reach beyond the text, though he does not say how far. Ibn Kathir names both the signs of creating and the signs of law, and as-Sa'di, as the next sections show, names the Qur'anic verses and the signs on the horizons. None argues against another; each draws the circle at a different size.",
            "bn": "এখানে তাফসীরকারদের মধ্যে পরিসরের পার্থক্য আছে, আর পার্থক্যটা ধরে রাখার মতো। মুয়াসসার নিদর্শনকে কুরআনে আল্লাহর আয়াতের মধ্যেই সীমিত রাখে। তাবারী বলেন তাঁর কিতাবের আয়াত আর তাঁর হুজাজ, অর্থাৎ প্রমাণের কথা। শব্দটি হয়তো লিখিত পাঠের বাইরেও যায়, তবে কতদূর, তা তিনি বলেন না। ইবন কাসীর সৃষ্টির নিদর্শন ও শরিয়তের নিদর্শন দুটোরই নাম নেন। আর সা'দী, পরের অংশগুলোতে যেমন দেখা যাবে, নাম নেন কুরআনের আয়াত আর দিগন্তের নিদর্শনের। কেউ কারও বিরুদ্ধে যুক্তি দেন না। প্রত্যেকে কেবল বৃত্তটা আঁকেন ভিন্ন মাপে।"
          },
          {
            "en": "The surah itself uses the word both ways. In 23:30, after the flood, Allah says that in that are signs. In 23:45 Musa (AS) and Harun (AS) are sent with Our signs, and in 23:50 the son of Maryam and his mother are made a sign. Then, a few verses later, 23:66 tells the deniers that My verses were recited to you, and 23:105 repeats the reproach in the next world. Whichever circle a reader draws, the surah has already set signs of event and signs of speech before him.",
            "bn": "সূরাটি নিজেই শব্দটা দুই অর্থে ব্যবহার করে। ২৩:৩০-এ প্লাবনের পর আল্লাহ বলেন, এতে রয়েছে নিদর্শন। ২৩:৪৫-এ মূসা (আঃ) ও হারূন (আঃ)-কে পাঠানো হয় আমার নিদর্শনসহ। ২৩:৫০-এ মারইয়াম-পুত্র ও তাঁর মাকে বানানো হয় এক নিদর্শন। তারপর এ আয়াতের কয়েক আয়াত পরেই ২৩:৬৬ অস্বীকারকারীদের বলে, আমার আয়াত তোমাদের পড়ে শোনানো হতো। ২৩:১০৫ আখিরাতে সেই তিরস্কারই আবার করে। পাঠক যে মাপের বৃত্তই আঁকুন, সূরাটি আগেই তাঁর সামনে রেখে দিয়েছে ঘটনার নিদর্শন আর বাণীর নিদর্শন দুটোই।"
          }
        ]
      },
      {
        "h": {
          "en": "Faith That Rises When Recited",
          "bn": "তিলাওয়াতে বাড়ে ঈমান"
        },
        "p": [
          {
            "en": "As-Sa'di gives the fullest reading. When His verses are recited to them, they increase them in faith. He cites no verse for it, but the words are close to the Qur'an's own description of believers in 8:2: when His verses are recited to them, it increases them in faith. On this reading belief in the signs is not a fixed amount, acquired once and stored away. It is a state that rises when the verses are heard, and a reader can watch for that rise in himself.",
            "bn": "সবচেয়ে পূর্ণ ব্যাখ্যা দেন সা'দী। তাঁর আয়াত যখন তাদের সামনে তিলাওয়াত করা হয়, তা তাদের ঈমান বাড়িয়ে দেয়। এর জন্য তিনি কোনো আয়াতের হাওয়ালা দেন না, তবে কথাটা মুমিনদের সম্পর্কে ৮:২-এ কুরআনের নিজের বর্ণনার খুব কাছাকাছি: তাদের কাছে যখন তাঁর আয়াত পড়া হয়, তা তাদের ঈমান বৃদ্ধি করে। এ পাঠে নিদর্শনে ঈমান একবার পেয়ে তুলে রাখার মতো নির্দিষ্ট পরিমাণ নয়। এ এমন অবস্থা, আয়াত শুনলে যা বাড়ে। পাঠক নিজের ভেতরে সেই বাড়াটা খেয়াল করে দেখতে পারেন।"
          },
          {
            "en": "He continues: they also reflect on the Qur'anic verses and ponder them, yatadabbarunaha. Through that pondering there becomes clear to them the meanings of the Qur'an, its majesty, its agreement with itself, and its freedom from discord and contradiction. There also becomes clear what it calls to: knowledge of Allah, fear of Him and hope in Him, and the states of the recompense. From all of this, he says, there arise in them details of faith that the tongue cannot express.",
            "bn": "সা'দী আরও বলেন, তারা কুরআনের আয়াত নিয়ে চিন্তা করে, তাদাব্বুর করে, ইয়াতাদাব্বারূনাহা। এই তাদাব্বুরে তাদের কাছে খুলে যায় কুরআনের অর্থ, তার মহিমা, নিজের সঙ্গে তার মিল, আর তাতে কোনো বিরোধ বা স্ববিরোধ না থাকা। খুলে যায় সে কীসের দিকে ডাকে: আল্লাহকে চেনা, তাঁকে ভয় করা ও তাঁর কাছে আশা রাখা, আর প্রতিদানের নানা অবস্থা। তিনি বলেন, এসব থেকে তাদের ভেতরে জন্ম নেয় ঈমানের এমন খুঁটিনাটি, যা মুখের ভাষায় বলা যায় না।"
          },
          {
            "en": "The same surah asks the deniers, in 23:68, have they not pondered the word? The verb there is the one as-Sa'di uses here. What the deniers failed to do is exactly what these believers do, and the contrast is drawn within ten verses. As-Sa'di's last phrase also carries a quiet caution against measuring faith only by what can be put into words. The fruit of pondering, on his account, lies partly beyond speech, which is a reason to keep pondering rather than stop at what can be said.",
            "bn": "এই সূরাই ২৩:৬৮-এ অস্বীকারকারীদের জিজ্ঞেস করে, তারা কি এ বাণী নিয়ে তাদাব্বুর করে না? সেখানকার ক্রিয়া আর সা'দীর এখানকার ক্রিয়া একই। অস্বীকারকারীরা যা করেনি, এই মুমিনরা ঠিক তা-ই করে, আর তুলনাটা টানা হয়েছে দশটি আয়াতের মধ্যেই। সা'দীর শেষ কথাটিতে নিঃশব্দ একটা সতর্কতাও আছে: যতটুকু ভাষায় আনা যায়, ঈমানকে শুধু তা দিয়ে মাপা ঠিক নয়। তাঁর বর্ণনায় তাদাব্বুরের ফল খানিকটা কথার বাইরে থাকে। যা বলা যায় সেখানে থেমে না গিয়ে তাদাব্বুর চালিয়ে যাওয়ার কারণ এটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading the Horizons Too",
          "bn": "দিগন্তের পাতা পড়া"
        },
        "p": [
          {
            "en": "As-Sa'di then widens the circle. They also reflect, he says, on al-ayat al-ufuqiyya, the signs on the horizons, and he cites 3:190: in the creation of the heavens and the earth and the alternation of the night and the day are signs for those of understanding, adding, to the end of the verses. The next verse there, 3:191, describes those people as remembering Allah standing, sitting and lying on their sides, and reflecting on the creation of the heavens and the earth.",
            "bn": "এরপর সা'দী বৃত্তটা আরও বড় করেন। তিনি বলেন, তারা চিন্তা করে আল-আয়াতুল উফুকিয়্যা নিয়েও, অর্থাৎ দিগন্তের নিদর্শন। সঙ্গে আনেন ৩:১৯০: নিশ্চয়ই আসমানসমূহ ও যমীনের সৃষ্টিতে এবং রাত ও দিনের আবর্তনে জ্ঞানবানদের জন্য নিদর্শন রয়েছে। তারপর যোগ করেন, আয়াতগুলোর শেষ পর্যন্ত। পরের আয়াত ৩:১৯১ এই মানুষদের বর্ণনা দেয় এভাবে: তারা দাঁড়িয়ে, বসে ও শুয়ে আল্লাহকে স্মরণ করে, আর আসমান ও যমীনের সৃষ্টি নিয়ে চিন্তা করে।"
          },
          {
            "en": "His adjective comes from afaq, horizons, the word the Qur'an uses in 41:53: We will show them Our signs in the horizons and within themselves. So the believer of this verse reads two books, the one recited and the one spread out, and both are called ayat. Nothing in as-Sa'di's gloss makes the second a substitute for the first. The horizons confirm and widen; the recited verses name, command and promise. To believe in the signs of one's Lord, read this way, is to keep both books open.",
            "bn": "তাঁর বিশেষণটি এসেছে আফাক শব্দ থেকে, যার অর্থ দিগন্তসমূহ। ৪১:৫৩-তে কুরআন এই শব্দই ব্যবহার করে: আমি তাদের দেখাব আমার নিদর্শন দিগন্তে এবং তাদের নিজেদের মধ্যেও। তাহলে এ আয়াতের মুমিন দুটি বই পড়েন, একটি তিলাওয়াত করা হয়, অন্যটি চারদিকে মেলে রাখা। দুটোরই নাম আয়াত। সা'দীর ব্যাখ্যায় এমন কিছু নেই যাতে দ্বিতীয়টি প্রথমটির বিকল্প হয়ে যায়। দিগন্ত সমর্থন জোগায়, পরিধি বাড়ায়। আর তিলাওয়াতের আয়াত নাম জানায়, আদেশ দেয়, ওয়াদা শোনায়। এভাবে পড়লে রবের নিদর্শনে ঈমান মানে দুটো বই-ই খোলা রাখা।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Contrast Stops",
          "bn": "তুলনা যেখানে থামে"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and none gives an occasion of revelation. The well-known report from 'A'isha about those whose hearts are afraid belongs to 23:60, where Ibn Kathir and al-Qurtubi discuss it, and it is left to that verse here. What 23:58 offers is the trait itself and the readings above: affirmation and action, decree and command, the recited verses and the horizons.",
            "bn": "এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করে না, কোনো শানে নুযূলও দেয় না। যাদের অন্তর ভীত থাকে, তাদের সম্পর্কে আয়েশা (রাঃ)-এর প্রসিদ্ধ বর্ণনাটি ২৩:৬০-এর। সেখানে ইবন কাসীর ও কুরতুবী তা আলোচনা করেন, তাই এখানে তা সেই আয়াতের জন্যই রেখে দেওয়া হলো। ২৩:৫৮ যা দেয়, তা হলো গুণটি নিজে আর ওপরের পাঠগুলো: সত্য বলে মানা ও আমল, তাকদীর ও আদেশ, তিলাওয়াতের আয়াত আর দিগন্ত।"
          },
          {
            "en": "The portrait is drawn against people who misread their wealth, whose hearts, in 23:63, are covered in confusion, and who, in 23:66, turned on their heels when the verses were recited. The verse describes what the text describes. It licenses nothing against any living person or community, and gives no one a list for sorting neighbours into those who believe in the signs and those who do not. Its traits are inward, and the only heart a reader can inspect is his own.",
            "bn": "ছবিটি আঁকা হয়েছে এমন লোকদের বিপরীতে, যারা নিজেদের সম্পদের ভুল অর্থ করেছিল। ২৩:৬৩ অনুযায়ী তাদের অন্তর বিভ্রান্তিতে ঢাকা, আর ২৩:৬৬ অনুযায়ী আয়াত পড়ে শোনানো হলে তারা পেছন ফিরে চলে যেত। আয়াতটি শুধু তা-ই বর্ণনা করে, যা পাঠে আছে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। কে নিদর্শনে ঈমান রাখে আর কে রাখে না, প্রতিবেশীদের এভাবে ভাগ করার কোনো তালিকাও এ আয়াত কাউকে দেয় না। এর গুণগুলো ভেতরের, আর পাঠক কেবল একটি অন্তরই খুলে দেখতে পারেন: নিজেরটা।"
          },
          {
            "en": "So the questions turn inward. When a verse is recited in prayer, does anything rise? When a command comes, is it heard as something He loves, or as a burden? When something happens that I did not choose, do I meet it as decree? And the last time I watched the night give way to the day, did I read it as a sign, or only as the hour? The verse is five words long. Living up to it is the work of a lifetime.",
            "bn": "তাই প্রশ্নগুলো ফিরে আসে নিজের দিকে। নামাযে কোনো আয়াত তিলাওয়াত হলে ভেতরে কি কিছু বাড়ে? কোনো আদেশ এলে কি তা তাঁর পছন্দের জিনিস বলে শুনি, নাকি বোঝা বলে? নিজের বাছাই না করা কিছু ঘটলে কি তাকে তাকদীর বলে গ্রহণ করি? আর শেষবার যখন রাতকে দিনের কাছে জায়গা ছেড়ে দিতে দেখেছি, তখন কি তাকে নিদর্শন বলে পড়েছি, নাকি শুধু সময় বলে? আয়াতটি পাঁচ শব্দের। তার মাপে বাঁচা এক জীবনের কাজ।"
          }
        ]
      }
    ]
  },
  "23:62": {
    "sections": [
      {
        "h": {
          "en": "An Answer to Fear",
          "bn": "ভয়ের একটা জবাব"
        },
        "p": [
          {
            "en": "Read this line out of place and it sounds like a stray comment on divine law. Read it where it stands and it is an answer. The verses just before it, from 23:57 to 23:61, drew the portrait of the believer who fears his Lord, holds fast to His signs, gives while his heart trembles, and races ahead of others in every good work. A demanding portrait. A tired reader could look at it and quietly despair of ever matching it.",
            "bn": "এ লাইনটা আলাদা করে পড়লে মনে হয়, আল্লাহর বিধান নিয়ে হঠাৎ একটা মন্তব্য। কিন্তু নিজের জায়গায় রেখে পড়লে বোঝা যায়, এটা একটা জবাব। ঠিক আগের আয়াতগুলো, ২৩:৫৭ থেকে ২৩:৬১, সেই মুমিনের ছবি এঁকেছে, যে রবকে ভয় করে, তাঁর আয়াত আঁকড়ে ধরে, কাঁপা অন্তরে দান করে, আর প্রতিটি নেক কাজে সবার আগে ছুটে যায়। ছবিটা অনেক কিছু দাবি করে। ক্লান্ত পাঠক তা দেখে মনে মনে হতাশ হয়ে পড়তে পারে: এর সমান কি আমি কোনোদিন হতে পারব?"
          },
          {
            "en": "As-Sa'di reads the verse against exactly that fear. Once the passage had praised their hurrying to good deeds and their outstripping others in them, he writes, a person might imagine that what is asked of him and of everybody else is beyond reach or crushingly hard. So Allah tells us plainly that He burdens no soul except to the measure it can hold. It is mercy and wisdom, as-Sa'di says, easing the road so that travellers can walk it at every hour.",
            "bn": "সা'দী আয়াতটিকে পড়েন ঠিক এই ভয়ের জবাব হিসেবে। তিনি লেখেন, আয়াতগুলো যখন নেক কাজে তাদের ছুটে চলা আর অন্যদের ছাড়িয়ে যাওয়ার প্রশংসা করল, তখন কারও মনে হতে পারে, তার কাছে আর সবার কাছে যা চাওয়া হচ্ছে তা নাগালের বাইরে, কিংবা পিষে ফেলার মতো কঠিন। তাই আল্লাহ পরিষ্কার জানিয়ে দেন, তিনি কারও ওপর তার সাধ্যের বাইরে বোঝা চাপান না। সা'দী বলেন, এটা আল্লাহর রহমত আর হিকমত। তিনি পথটা সহজ করে দিয়েছেন, যাতে পথিক যেকোনো সময় তাতে চলতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Beyond Its Measure",
          "bn": "সাধ্যের বাইরে কিছু নয়"
        },
        "p": [
          {
            "en": "The heart of the line is one word, wusʿ, a soul's capacity. Ibn Kathir glosses it as what a soul is able to bear and to carry out, and frames the whole verse as a statement of God's justice in the law He gave His servants in this world. At-Tabari says almost the same from another angle: God charges a soul only with what it can accommodate and what suits it in worship. The obligation is fitted to the shoulder, and never the shoulder to the obligation.",
            "bn": "লাইনের প্রাণভোমরা একটি শব্দ, উস', মানে প্রাণের সাধ্য। ইবন কাসীর এর অর্থ করেন, প্রাণ যা বইতে ও করতে পারে তা-ই, আর গোটা আয়াতকে তিনি ধরেন দুনিয়ায় বান্দাদের উপর আল্লাহর দেওয়া বিধানে তাঁর ইনসাফের ঘোষণা হিসেবে। তাবারী প্রায় একই কথা বলেন অন্য দিক থেকে: আল্লাহ প্রাণকে কেবল ততটুকুই দেন যা সে বহন করতে পারে আর ইবাদতে যা তার জন্য মানানসই। বোঝা কাঁধের মাপে বসানো হয়, কখনো কাঁধ বোঝার মাপে নয়।"
          },
          {
            "en": "Al-Muyassar keeps it simple: God charges no servant of His except with what he has room to act upon. As-Sa'di adds a detail the others leave implicit. The task is set below your full strength, he says, so that a surplus of power is always left over. You are not meant to be emptied by obedience. The command stops short of your limit on purpose, which is why the path stays walkable and does not break the traveller who walks it.",
            "bn": "মুয়াসসার সোজা কথায় বলেন: আল্লাহ তাঁর কোনো বান্দাকে ততটুকুই দায়িত্ব দেন, যতটুকু আমল করার সামর্থ্য তার আছে। সা'দী এমন একটা কথা যোগ করেন, যা অন্যরা মুখে বলেননি। তিনি বলেন, দায়িত্বটা রাখা হয়েছে আপনার পুরো শক্তির চেয়ে কম, যাতে শক্তির কিছুটা সবসময় হাতে থেকে যায়। ইবাদত করতে গিয়ে নিঃশেষ হয়ে যাবেন, এমনটা উদ্দেশ্য নয়। হুকুম ইচ্ছা করেই আপনার সীমার আগে থেমে যায়। তাই পথটা চলার মতো থাকে, আর যে চলে তাকে ভেঙে ফেলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Prayer Sitting, the Broken Fast",
          "bn": "বসে নামাজ, ভাঙা রোজা"
        },
        "p": [
          {
            "en": "Al-Baghawi turns the principle into cases you can touch. Capacity here means a soul's power, he writes, and then he gives the rulings that follow from it. Whoever cannot stand in prayer, let him pray seated. Whoever cannot bear the fast, let him break it. The verse is not a comforting abstraction floating above the law; it is the reason the law bends around real bodies. Where strength genuinely fails, the obligation itself changes shape rather than crushing the person who cannot meet it.",
            "bn": "বাগাভী নীতিটাকে এমন উদাহরণে নামিয়ে আনেন, যা হাতে ছোঁয়া যায়। তিনি লেখেন, এখানে সাধ্য মানে মানুষের শক্তি। তারপর এ থেকে যে বিধানগুলো আসে, তা তুলে ধরেন। যে দাঁড়িয়ে নামাজ পড়তে পারে না, সে বসে পড়বে। যে রোজা রাখতে পারে না, সে রোজা ভাঙবে। আয়াতটা বিধানের ওপরে ভেসে থাকা কোনো সান্ত্বনার বুলি নয়। এ আয়াতের কারণেই বিধান বাস্তব মানুষের শরীরের অবস্থা মেনে নমনীয় হয়। যেখানে সত্যিই শক্তি ফুরিয়ে যায়, সেখানে হুকুম নিজেই রূপ বদলায়, যে পারে না তাকে পিষে মারে না।"
          },
          {
            "en": "This cuts in two directions at once. It rules out the harshness that would shame the sick, the weak and the overwhelmed for not matching the strong. And it rules out the excuse that dresses up mere reluctance as inability. Between the two stands an honest question nobody else can answer for you: is this truly past what I can bear, or only past what I would rather give? The verse hands you the standard and then leaves you alone in front of it.",
            "bn": "এ কথা দুই দিকেই খাটে। এক দিকে, অসুস্থ, দুর্বল আর ভারে নুয়ে পড়া মানুষকে সবলদের সমান হতে না পারার জন্য লজ্জা দেওয়ার কঠোরতা এ আয়াত বাতিল করে। অন্য দিকে, নিছক অনিচ্ছাকে অক্ষমতার পোশাক পরানোর অজুহাতও বাতিল করে। এ দুইয়ের মাঝে থাকে একটা সৎ প্রশ্ন, যার জবাব আপনার হয়ে আর কেউ দিতে পারবে না: এটা কি সত্যিই আমার সাধ্যের বাইরে, নাকি শুধু আমি যতটুকু দিতে রাজি তার বাইরে? আয়াত আপনার হাতে মাপকাঠিটা তুলে দেয়, তারপর আপনাকে একা তার সামনে দাঁড় করিয়ে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Already Settled in al-Baqarah",
          "bn": "বাকারায় আগেই মীমাংসিত"
        },
        "p": [
          {
            "en": "Al-Qurtubi treats this half of the verse as ground already covered. Its meaning, he notes, has passed in Sūrat al-Baqarah, at 2:286, where the same promise is made: God burdens no soul beyond its capacity. He goes further and calls that earlier verse the abrogator of everything in the sacred law that would have charged people with what they cannot bear. On his reading, the door to impossible obligation was closed once, decisively, and this line in Sūrat al-Muʾminūn simply reaffirms the settlement.",
            "bn": "কুরতুবী আয়াতের এই অংশ নিয়ে বেশি কথা বলেন না, কারণ আলোচনাটা আগেই হয়ে গেছে। তিনি বলেন, এর অর্থ সূরা বাকারার ২:২৮৬ আয়াতে আগেই বলা হয়েছে, যেখানে একই প্রতিশ্রুতি আছে: আল্লাহ কারও ওপর তার সাধ্যের বাইরে বোঝা চাপান না। তিনি আরও এগিয়ে বলেন, শরিয়তে মানুষের সাধ্যের বাইরে যত দায়িত্ব চাপত, বাকারার সেই আয়াত তার সবকিছু রহিত করে দিয়েছে। তাঁর ব্যাখ্যায়, অসম্ভব দায়িত্বের দরজা একবারেই চূড়ান্তভাবে বন্ধ হয়ে গেছে। সূরা মুমিনূনের এ লাইন সেই মীমাংসাটাই আবার নিশ্চিত করে।"
          },
          {
            "en": "Whatever a reader makes of the technical claim, the pastoral force is plain. A believer never has to fear that somewhere in the religion a command is waiting that no human being could actually keep. That fear belongs to a false picture of God. The obligations are real and they do ask something of you, but they were measured against human limits before they ever reached you. Difficulty is built in; impossibility is not. What feels unbearable is worth examining before it is believed.",
            "bn": "রহিত হওয়ার এই পারিভাষিক দাবি নিয়ে পাঠক যা-ই ভাবুন, আয়াতের সান্ত্বনাটা পরিষ্কার। মুমিনকে কখনো এই ভয় পেতে হবে না যে দ্বীনের কোথাও এমন কোনো হুকুম অপেক্ষা করছে, যা কোনো মানুষের পক্ষে আসলে পালন করা সম্ভব নয়। এমন ভয় আসে আল্লাহ সম্পর্কে ভুল ধারণা থেকে। দায়িত্বগুলো সত্যিকারের, আপনার কাছে সেগুলো কিছু চায়ও। কিন্তু আপনার কাছে পৌঁছানোর আগেই সেগুলো মানুষের সীমা মেপে ঠিক করা হয়েছে। কষ্ট থাকবেই, কিন্তু অসম্ভব কিছু নেই। যা অসহ্য মনে হয়, তা মেনে নেওয়ার আগে একবার যাচাই করে দেখা ভালো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Record That Speaks",
          "bn": "যে খাতা কথা বলে"
        },
        "p": [
          {
            "en": "The verse now turns from the task to its accounting: with Us is a record that speaks with truth. Ibn Kathir identifies it as the book of deeds, the register in which God has written down what His servants do, from which nothing is lost, and to which they will be called on the Day of Rising. At-Tabari calls it the book of the creatures' deeds, of every good and evil they worked, and says it speaks with truth by declaring honestly what was done.",
            "bn": "আয়াত এবার কাজ থেকে তার হিসাবের দিকে ফেরে: আমার কাছে এমন এক কিতাব আছে যা সত্য বলে। ইবন কাসীর একে চিহ্নিত করেন আমলনামা হিসেবে, সেই খাতা যাতে আল্লাহ বান্দাদের কাজ লিখে রেখেছেন, যা থেকে কিছুই হারায় না, আর যার জন্য কিয়ামতের দিন তাদের ডাকা হবে। তাবারী একে বলেন সৃষ্টির আমলের কিতাব, তারা ভালো আর মন্দ যা করেছে তার সব, আর তিনি বলেন এটা সত্য বলে, দুনিয়ায় যা করা হয়েছে তা সততার সঙ্গে জানিয়ে দেয়।"
          },
          {
            "en": "How does a book speak? Al-Qurtubi notes that the word for speech is used loosely of the record; the sense is that it utters and makes plain what is written in it. At-Tabari sharpens the point: it reports what each soul did in the world with no addition and no subtraction. This is not a vague ledger to be haggled over on the Day. It testifies, clause by clause, and its testimony is exact. Nothing on it was invented, and nothing true was left off.",
            "bn": "একটা কিতাব কীভাবে কথা বলে? কুরতুবী বলেন, কথা বলার শব্দটা কিতাবের বেলায় শিথিলভাবে ব্যবহার হয়েছে; মানে হলো, তাতে যা লেখা আছে তা উচ্চারণ করে খোলাসা করে দেয়। তাবারী কথাটাকে আরও ধারালো করেন: প্রতিটি প্রাণ দুনিয়ায় যা করেছে তা এটা জানায়, একটুও যোগ না করে, একটুও বাদ না দিয়ে। এটা কোনো ঝাপসা হিসাব নয় যা নিয়ে কিয়ামতের দিন দরকষাকষি হবে। এটা লাইন ধরে ধরে সাক্ষ্য দেয়, আর তার সাক্ষ্য নিখুঁত। এতে বানানো কিছু নেই, সত্য কিছুও বাদ পড়েনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Naming the Record",
          "bn": "কোন কিতাব বোঝানো হয়েছে"
        },
        "p": [
          {
            "en": "The commentators do not all read the same book here. Al-Qurtubi lays out three views and ranks them. The clearest, he holds, is the register of deeds that the angels raise up, ascribed to God because they write in it at His command. A second view makes it the Preserved Tablet, al-Lawḥ al-Maḥfūẓ, in which everything is already fixed. A third takes the record to be the Qur'an itself. All are possible, he says, but the first is the most apparent.",
            "bn": "এখানে সব তাফসীরকার একই কিতাব বোঝেননি। কুরতুবী তিনটি মত সাজিয়ে দেন, আর কোনটা বেশি জোরালো তাও বলেন। তাঁর মতে সবচেয়ে স্পষ্ট হলো আমলনামা, যা ফেরেশতারা ওপরে নিয়ে যান। আমলনামাকে আল্লাহর দিকে সম্পর্কিত করা হয়েছে, কারণ ফেরেশতারা তাঁরই হুকুমে তাতে লেখেন। দ্বিতীয় মত হলো, এটা লাওহে মাহফুজ, যেখানে সবকিছু আগে থেকেই লেখা আছে। তৃতীয় মত হলো, এখানে কিতাব মানে খোদ কুরআন। তিনি বলেন, সবগুলোই হতে পারে, তবে প্রথমটিই সবচেয়ে স্পষ্ট।"
          },
          {
            "en": "Others lean the other way. As-Sa'di calls it the first Book, which contains all things and matches every event that comes to pass, and is therefore truth. Al-Baghawi names it the Preserved Tablet outright, in which the deed was set down so that the record can now speak it and make it plain, though he also reports the view that it is the scrolls the recording angels keep. So the readings split between the tablet of decree and the ledger of deeds, and the commentators name the split without forcing it shut.",
            "bn": "অন্য কয়েকজন অন্য দিকে ঝোঁকেন। সা'দী একে বলেন প্রথম কিতাব, যাতে সবকিছু লেখা আছে, আর যা কিছু ঘটে সবই তার সঙ্গে মিলে যায়, তাই তা সত্য। বাগাভী সরাসরি বলেন, এটা লাওহে মাহফুজ। সেখানে আমল আগেই লিখে রাখা হয়েছে, তাই কিতাব এখন তা বলে দিতে আর খুলে দেখাতে পারে। তবে তিনি এ মতও উল্লেখ করেন যে এটা আমল-লেখক ফেরেশতাদের রাখা আমলনামা। ফলে মতগুলো দুই ভাগে ভাগ হয়ে যায়: তাকদিরের লিপি, আর আমলের খাতা। তাফসীরকারেরা এই মতভেদটা স্পষ্ট করে বলেন, জোর করে মিটিয়ে দেন না।"
          },
          {
            "en": "Al-Muyassar sides with the ledger: the deeds are recorded with God in the book that tallies them, which the angels bear up, and it speaks the truth against those it records. Al-Qurtubi draws out why the image is placed here at all. In it, he writes, there is a threat and a cutting-off of every hope of injustice. A book that speaks the exact truth is bad news for anyone who wanted to escape his record, and it is a guarantee for anyone who feared being cheated of his.",
            "bn": "মুয়াসসার আমলনামার পক্ষেই দাঁড়ান: কাজগুলো আল্লাহর কাছে সেই খাতায় লেখা যা তাদের গোনে, যা ফেরেশতারা বহন করে তোলেন, আর তা তাদের বিরুদ্ধে সত্য বলে। কুরতুবী টেনে বের করেন কেন এ ছবিটা এখানেই বসানো হয়েছে। এতে, তিনি লেখেন, আছে এক হুমকি আর জুলুমের সব আশা কেটে দেওয়া। যে কিতাব হুবহু সত্য বলে, তা তার জন্য দুঃসংবাদ যে নিজের খাতা থেকে পালাতে চেয়েছিল, আর তার জন্য নিশ্চয়তা যে নিজের হক থেকে বঞ্চিত হওয়ার ভয় করত।"
          }
        ]
      },
      {
        "h": {
          "en": "No One Is Wronged",
          "bn": "কারও প্রতি জুলুম নয়"
        },
        "p": [
          {
            "en": "The verse ends with the reason all of this matters: and they will not be wronged. At-Tabari spells out both edges of the injustice that is ruled out. No evildoer will have sins he never committed added to his account, to be punished for a crime that was not his; and no doer of good will have his good diminished, to be shorted on his reward. As-Sa'di states the same balance tightly: nothing is subtracted from their good, and nothing is piled onto their punishment.",
            "bn": "আয়াত শেষ হয় সেই কারণ দিয়ে যার জন্য এ সবকিছু গুরুত্বপূর্ণ: আর তাদের প্রতি জুলুম করা হবে না। তাবারী যে জুলুম বাতিল করা হচ্ছে তার দুই ধারই খুলে বলেন। কোনো অপরাধীর নামে সে করেনি এমন গুনাহ জুড়ে দেওয়া হবে না, যাতে তাকে তার না করা অপরাধের শাস্তি পেতে হয়; আর কোনো সৎকর্মীর নেকি কমিয়ে দেওয়া হবে না, যাতে তার প্রতিদানে কমতি পড়ে। সা'দী একই ভারসাম্য টান টান করে বলেন: তাদের নেকি থেকে কিছু কমানো হয় না, তাদের শাস্তিতে কিছু বাড়ানো হয় না।"
          },
          {
            "en": "Al-Baghawi gives the same two-sided guarantee: no good deed is cut down and no evil deed is added to. To be wronged, in the language of these verses, is precisely to have the account falsified in either direction. The record forbids both. It is worth sitting with how much fear this is meant to lift. The anxious believer sure that his small deeds count for nothing, and the wrongdoer hoping his will somehow be overlooked, are both answered by the same exact ledger.",
            "bn": "বাগাভীও একই রকম দুই দিকের নিশ্চয়তা দেন: কোনো নেকি কমানো হবে না, কোনো গুনাহ বাড়ানো হবে না। এ আয়াতগুলোর ভাষায় জুলুম মানে ঠিক এটাই, যেকোনো দিকে হিসাবে কারচুপি করা। খাতা দুটোই হতে দেয় না। একটু থেমে ভাবুন, এ কথা কত মানুষের কত ভয় দূর করার জন্য। উদ্বিগ্ন মুমিন, যে ভাবে তার ছোট ছোট আমল কোনো কাজেই আসবে না, আর জালিম, যে আশা করে তার অপরাধ কোনোভাবে চোখ এড়িয়ে যাবে, দুজনের জবাব সেই একই নিখুঁত খাতা।"
          },
          {
            "en": "Ibn Kathir adds a turn that keeps the justice from hardening into mere arithmetic. Nothing, he says, will be shaved off the record of a person's good deeds. As for the evil deeds, God forgives and passes over many of them for His believing servants. So the exactness runs in the servant's favour. The good is counted to the last atom, while much of the bad is quietly struck out by mercy. Justice guarantees you will not be cheated; mercy sees you dealt with better than strict justice alone would.",
            "bn": "ইবন কাসীর এখানে এমন একটা কথা যোগ করেন, যাতে ইনসাফ নিছক অঙ্কের হিসাব হয়ে থাকে না। তিনি বলেন, কারও নেকির খাতা থেকে কিছুই কেটে ফেলা হবে না। আর গুনাহের বেলায়, আল্লাহ তাঁর মুমিন বান্দাদের অনেক গুনাহ মাফ করে দেন, এড়িয়ে যান। তাই হিসাবের এই নিখুঁততা বান্দার পক্ষেই যায়। নেকি গোনা হয় শেষ কণাটি পর্যন্ত, আর গুনাহের অনেকটাই রহমতে নিঃশব্দে মুছে দেওয়া হয়। ইনসাফ নিশ্চিত করে, আপনি ঠকবেন না। আর রহমতের কারণে আপনি পান শুধু ইনসাফে যা পেতেন, তার চেয়েও ভালো আচরণ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Card Outweighs the Scrolls",
          "bn": "কার্ড ভারী, খাতা হালকা"
        },
        "p": [
          {
            "en": "No commentator we consulted attaches a particular hadith to this verse, so what follows illustrates its theme rather than explaining its occasion. At-Tirmidhi records, from ʿAbdullāh ibn ʿAmr, that the Prophet ﷺ described a man of this Ummah singled out on the Day of Rising. 99 scrolls of his sins are unrolled, each as far as the eye can see. God asks him: do you deny any of this? Have those who recorded it wronged you? The man answers no.",
            "bn": "আমরা যেসব তাফসীর দেখেছি, তার কোনোটিই এ আয়াতের সঙ্গে নির্দিষ্ট কোনো হাদিস যুক্ত করেনি। তাই নিচের হাদিসটি আয়াতের নাজিলের প্রেক্ষাপট নয়, আয়াতের মূল ভাবটা বোঝানোর জন্য আনা হলো। তিরমিযী আবদুল্লাহ ইবন আমর থেকে বর্ণনা করেন, নবী ﷺ বলেছেন, কিয়ামতের দিন এই উম্মতের এক ব্যক্তিকে সবার মাঝ থেকে আলাদা করে আনা হবে। তার গুনাহের ৯৯টি খাতা খুলে মেলে ধরা হবে, প্রতিটি খাতা চোখ যতদূর যায় ততদূর লম্বা। আল্লাহ তাকে জিজ্ঞেস করবেন: এর কোনোটা কি তুমি অস্বীকার করো? যারা এসব লিখেছে, তারা কি তোমার ওপর জুলুম করেছে? লোকটি বলবে, না।"
          },
          {
            "en": "Then a single card is brought out, bearing the testimony that there is no god but Allah and Muḥammad is His servant and messenger. Set against the scrolls on the scale, the card outweighs them all. Twice in the account the man is told: you will not be wronged, the very words of our verse. At-Tirmidhi graded the report hasan gharīb. The record that speaks the truth, it turns out, is not only a threat to the guilty; it is the ground on which a single sincere word can be given its full, saving weight.",
            "bn": "তারপর বের করা হবে ছোট্ট একটি কার্ড। তাতে লেখা সেই সাক্ষ্য: আল্লাহ ছাড়া কোনো ইলাহ নেই, আর মুহাম্মদ তাঁর বান্দা ও রাসূল। পাল্লায় খাতাগুলোর বিপরীতে রাখা হলে কার্ডটাই সবকিছুর চেয়ে ভারী হয়ে যায়। ঘটনার মধ্যে লোকটিকে দুবার বলা হয়: তোমার ওপর জুলুম করা হবে না। আমাদের আয়াতেরও ঠিক এই কথা। তিরমিযী হাদিসটিকে হাসান গারিব বলেছেন। দেখা যাচ্ছে, যে কিতাব সত্য বলে, তা কেবল অপরাধীর জন্য হুমকি নয়। এই কিতাবের কারণেই একটি আন্তরিক কালিমা তার পুরো ওজন পায়, যে ওজন মানুষকে নাজাত দেয়।"
          }
        ]
      }
    ]
  },
  "23:66": {
    "sections": [
      {
        "h": {
          "en": "After the Cry for Help",
          "bn": "সাহায্যের আর্তনাদের পর"
        },
        "p": [
          {
            "en": "The verse lands at the close of a grim scene. In the two lines before it, the affluent among the deniers are seized by punishment, and at once they are crying out for help, only to be told: do not cry out today, you will receive no help from Us (23:64 and 23:65). Then comes the sentence that explains the whole ruin: qad kanat ayati tutla alaykum, My verses had already been recited to you. As-Sadi reads the flow as the answer to an unspoken question. What brought these people to such an end? The reply is that guidance had reached them, and they had turned away.",
            "bn": "আয়াতটি আসে এক ভয়ংকর দৃশ্যের একেবারে শেষে। ঠিক আগের দুই আয়াতে অস্বীকারকারীদের মধ্যে যারা বিত্তশালী, তাদের শাস্তি দিয়ে পাকড়াও করা হয়, আর সঙ্গে সঙ্গে তারা সাহায্যের জন্য চিৎকার জুড়ে দেয়। জবাব আসে: আজ চিৎকার করো না, আমার কাছ থেকে তোমরা কোনো সাহায্য পাবে না (২৩:৬৪ ও ২৩:৬৫)। এরপর আসে সেই বাক্য, যা গোটা ধ্বংসের কারণ খুলে বলে: কাদ কানাত আয়াতী তুতলা আলাইকুম, আমার আয়াত তো তোমাদের কাছে পড়ে শোনানো হত। সা'দী আয়াতের এই ধারাকে দেখেন মনের ভেতরে জাগা এক প্রশ্নের জবাব হিসেবে: কিসে এদের এমন পরিণতিতে নিয়ে এল? জবাব হলো, হিদায়াত তাদের কাছে পৌঁছেছিল, আর তারা তা থেকে মুখ ফিরিয়ে নিয়েছিল।"
          },
          {
            "en": "So the charge is not a fresh accusation but a reminder. Before the punishment there had been years of recitation, verses read aloud in their hearing, patiently and over and over. Ibn Kathir calls what follows the greatest of their sins, the fault named first when their record is opened. The screaming and the refusal of help make sense only against this backdrop. These people are not being startled by a verdict out of nowhere. They are meeting the outcome of a choice they had made for themselves every single time the words were read to them.",
            "bn": "তাই এটা কোনো নতুন অভিযোগ নয়, বরং মনে করিয়ে দেওয়া। শাস্তির আগে বছরের পর বছর তাদের কানে আয়াত তিলাওয়াত করা হয়েছে, ধৈর্য ধরে বারবার পড়ে শোনানো হয়েছে। ইবন কাসীর এর পরের কথাটাকে বলেন তাদের সবচেয়ে বড় গুনাহ, আমলনামা খুললে যে দোষের কথা সবার আগে আসে। এই পটভূমি মাথায় রাখলেই চিৎকার আর সাহায্য না পাওয়ার দৃশ্যটা বোঝা যায়। হঠাৎ কোথা থেকে আসা কোনো রায় শুনে তারা চমকে উঠছে না। প্রতিবার আয়াত পড়ে শোনানোর সময় তারা নিজেরাই যে সিদ্ধান্ত নিয়েছিল, এখন তারই ফলের মুখোমুখি হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Recited, Again and Again",
          "bn": "বারবার পড়ে শোনানো"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi both gloss al-ayat here as the Qur'an, and tutla as tuqra, recited or read aloud. The verb sits in the imperfect: not read once and forgotten, but read to them over and over. Al-Muyassar draws out the purpose behind the reciting, that they might believe in the verses, accept them and act on them. The words were not sent to fill the air. They came with a claim on the listener, and they kept coming, so that nobody could later say the message had somehow passed him by.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই এখানে আল-আয়াত মানে কুরআন ধরেন, আর তুতলা মানে তুকরা, পড়ে শোনানো। ক্রিয়াটি অতীত-অভ্যাসের রূপে, একবার পড়ে শেষ নয়, বরং বারবার তাদের কাছে পড়া হত। মুয়াসসার সেই তিলাওয়াতের উদ্দেশ্যটা টেনে আনে: যাতে তারা আয়াতগুলোয় ঈমান আনে, সেগুলো কবুল করে আর সেই অনুযায়ী আমল করে। কথাগুলো বাতাস ভরাতে আসেনি। শ্রোতার উপর দাবি নিয়ে এসেছিল, আর আসতেই থেকেছিল, যাতে পরে কেউ বলতে না পারে যে বার্তা তার কাছে পৌঁছায়নি।"
          },
          {
            "en": "This is why the verse dwells on hearing rather than on ignorance. These were not sealed scrolls or a foreign speech; the verses were placed in their ears in their own tongue, plainly enough to answer. At-Tabari says they belied the verses and turned away when they heard them, out of sheer dislike of listening to them. The trouble was never access to the message. It was appetite for it. The clearer the words became, the more determined they grew to put distance between themselves and the thing they had just heard.",
            "bn": "এ কারণেই আয়াত অজ্ঞতার নয়, শোনার উপর জোর দেয়। এগুলো সিলমোহর করা কোনো গুটানো পুঁথি ছিল না, বিদেশি কোনো ভাষাও নয়; আয়াত তাদের নিজের ভাষায় তাদের কানে তুলে দেওয়া হত, জবাব দেওয়ার মতো স্পষ্ট করে। তাবারী বলেন, শুনেই তারা আয়াতগুলোকে মিথ্যা বলত আর মুখ ফিরিয়ে নিত, নিছক শোনার প্রতি অনীহা থেকে। সমস্যা কখনো বার্তায় পৌঁছানোর ছিল না। সমস্যা ছিল তার প্রতি রুচির। কথা যত স্পষ্ট হত, সদ্য শোনা জিনিসটা থেকে দূরত্ব বাড়াতে তারা তত মরিয়া হয়ে উঠত।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning on the Heels",
          "bn": "গোড়ালির ভরে পিছু হটা"
        },
        "p": [
          {
            "en": "Now the picture the verb carries. Fa-kuntum ala aqabikum tankisun: you kept turning back on your heels. Al-Baghawi renders tankisun as tarjiun al-qahqara, you retreat backward, drawing back from faith. Al-Muyassar likens them to the man who turns on his heels and withdraws to the rear. The word nukus is not an ordinary about-face. It is to go back the way you came without turning your face to the road, edging backward the whole time, the most graceless form of retreat a person can make.",
            "bn": "এবার ক্রিয়াটির ভেতরের ছবিটা দেখুন। ফাকুনতুম আলা আকাবিকুম তানকিসূন: তোমরা গোড়ালির ভরে পিছু হটতে থাকতে। বাগাভী তানকিসূন-এর অর্থ করেন তারজিউনাল কাহকারা, মানে তোমরা উল্টো দিকে পিছিয়ে যাও, ঈমান থেকে সরে আসো। মুয়াসসার তাদের তুলনা করেন সেই লোকের সঙ্গে, যে গোড়ালির ওপর ঘুরে পেছনের দিকে সরে যায়। নুকূস সাধারণভাবে মুখ ঘুরিয়ে চলে যাওয়া নয়। এর মানে, যে পথে এসেছে সেই পথেই ফিরে যাওয়া, অথচ পথের দিকে মুখ না ফিরিয়ে, পুরোটা সময় পিঠের দিকে পা ফেলে। মানুষ যত রকমভাবে পিছু হটতে পারে, তার মধ্যে এটাই সবচেয়ে বেমানান।"
          },
          {
            "en": "At-Tabari notes that the idiom is general: nakasa fulan ala aqibihi is said of anyone who goes back from where he came. The image rests on the heels, aqab, the plural of aqib, the back of the foot. To move on your heels is to keep your face toward a thing while your body carries you away from it. That is exactly the posture the verse draws: people standing before a light that is already shining, looking straight at it, and stepping backward from it all the while.",
            "bn": "তাবারী মনে করিয়ে দেন, এ বাগধারা আরবিতে সাধারণভাবেই চলে: নাকাসা ফুলান আলা আকিবিহি বলা হয় যে কারও বেলায়, যে যেখান থেকে এসেছে সেখানেই ফিরে যায়। ছবিটার ভিত্তি গোড়ালি। আকাব শব্দটি আকিবের বহুবচন, মানে পায়ের পেছনের অংশ। গোড়ালির ভরে চলা মানে কোনো কিছুর দিকে মুখ রেখেই শরীরটাকে তার থেকে দূরে সরিয়ে নেওয়া। আয়াত ঠিক এই ভঙ্গিটাই আঁকে: মানুষ এমন এক আলোর সামনে দাঁড়িয়ে, যা আগে থেকেই জ্বলছে। তারা সেদিকে সোজা তাকিয়ে আছে, আর পুরো সময় পিছনের দিকে পা ফেলছে।"
          },
          {
            "en": "Al-Qurtubi is explicit that the phrase is used here as a metaphor, an istiara, for turning away from the truth. The heels are not literal; the retreat is of the heart. Ad-Dahhak places the warning in time: this drawing back happened before they were seized and killed, while the door was still standing open. So the verse does not describe cowards fleeing a battlefield. It describes people reversing away from a guidance planted plainly in front of them, with nothing at all chasing them but their own reluctance.",
            "bn": "কুরতুবী স্পষ্ট করে বলেন, এখানে বাক্যটি ব্যবহৃত হয়েছে রূপক অর্থে, ইসতিআরা, হক থেকে মুখ ফেরানোর ছবি হিসেবে। গোড়ালিটা আক্ষরিক নয়; পিছুটানটা অন্তরের। দাহহাক ঘটনাটির সময় ধরিয়ে দেন: এই পিছিয়ে যাওয়া ঘটেছিল তাদের ধরে হত্যা করার শাস্তির আগে, যখন দরজা তখনো খোলা। তাই আয়াত রণক্ষেত্র থেকে পালানো কাপুরুষদের কথা বলছে না। এটি বলছে এমন মানুষের কথা, যারা সামনে স্পষ্ট দাঁড়ানো এক হিদায়াত থেকে উল্টো পিছিয়ে যাচ্ছে, আর তাড়া করার মতো কিছু নেই, আছে কেবল তাদের নিজেদের অনীহা।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Scholars Read It",
          "bn": "আলিমগণ যেভাবে পড়েছেন"
        },
        "p": [
          {
            "en": "The commentators differ on the exact shade of tankisun, and at-Tabari sets their readings side by side rather than choosing between them. Mujahid glosses it as tastakhirun, you hang back and draw yourselves to the rear. Ibn Abbas (RA) is reported to read it as tudbirun, you turn your backs and go. Both keep the sense of backward movement; what shifts is the stress, whether the fault lies chiefly in lagging behind the guidance or in turning the back on it outright. The verse holds both without forcing a single word onto the reader.",
            "bn": "তানকিসূন-এর ঠিক কোন ছায়াটা, তা নিয়ে তাফসীরকারেরা ভিন্ন মত দেন, আর তাবারী তাঁদের পাঠগুলো পাশাপাশি রাখেন, কোনোটাকে বেছে নেন না। মুজাহিদ এর অর্থ করেন তাসতাখিরূন, তোমরা পিছিয়ে থাকো, নিজেদের পেছনের দিকে টেনে রাখো। ইবন আব্বাস (রাঃ) থেকে বর্ণিত পাঠ তুদবিরূন, তোমরা পিঠ ফিরিয়ে চলে যাও। দুটোই পিছনদিকে চলার অর্থ ধরে রাখে; বদলায় শুধু জোরটা, দোষ মূলত হিদায়াতের পেছনে পড়ে থাকায়, নাকি তার দিকে পিঠ ফিরিয়ে দেওয়ায়। আয়াত দুটোকেই ধরে রাখে, পাঠকের উপর একটিমাত্র শব্দ চাপিয়ে দেয় না।"
          },
          {
            "en": "At-Tabari also records, on the authority of Ibn Abbas (RA), that the people addressed here are the people of Mecca, ahl Makka, the deniers among the Prophet's own tribe. Al-Qurtubi preserves a variant reading beside the common one: Ali ibn Abi Talib (RA) is reported to have read ala adbarikum, on your backs, in place of ala aqabikum, on your heels, and tankusun with a damma on the kaf. The variant does not alter the meaning. It only thickens the same picture, a body carried away from the very thing its face is turned toward.",
            "bn": "তাবারী ইবন আব্বাস (রাঃ)-এর সূত্রে এ-ও বর্ণনা করেন যে এখানে যাদের সম্বোধন করা হয়েছে তারা মক্কাবাসী, আহলে মক্কা, নবী ﷺ-এর নিজের গোত্রের অস্বীকারকারীরা। কুরতুবী প্রচলিত পাঠের পাশে একটি ভিন্ন পাঠও রাখেন: আলী ইবন আবী তালিব (রাঃ) থেকে বর্ণিত, তিনি আলা আকাবিকুম, গোড়ালির ভরে, এর বদলে পড়তেন আলা আদবারিকুম, পিঠের ভরে, আর তানকুসূন পড়তেন কাফ-এর উপর পেশ দিয়ে। এই পাঠ অর্থ বদলায় না। কেবল একই ছবিকে আরও গাঢ় করে, মুখ যেদিকে ফেরানো শরীর ঠিক তার থেকেই সরে যাচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Forward or Backward",
          "bn": "সামনে না পিছনে"
        },
        "p": [
          {
            "en": "As-Sadi gives the sharpest account of why the heels matter. By following the Qur'an, he says, a person advances; by turning away from it he draws back and sinks, down to the lowest of the low. Reading the verses and turning from them are not two neutral options laid flat beside each other. They are a climb and a fall. The verse assumes there is no standing still in front of revelation: a listener is always moving, and the only real choice is the direction, toward the words or away from them.",
            "bn": "গোড়ালির কথাটা কেন এত গুরুত্বপূর্ণ, তার সবচেয়ে ধারালো ব্যাখ্যা দেন সা'দী। তিনি বলেন, কুরআনের অনুসরণে মানুষ সামনে এগোয়, আর তা থেকে মুখ ফেরালে সে পিছিয়ে পড়ে, নেমে যায় একেবারে নিচু থেকে নিচুতে। আয়াত পড়া আর তা থেকে মুখ ফেরানো পাশাপাশি রাখা দুটি সমান নিরপেক্ষ পথ নয়। একটা চড়াই, অন্যটা পতন। আয়াত ধরেই নেয় যে ওহির সামনে স্থির দাঁড়িয়ে থাকা বলে কিছু নেই: শ্রোতা সর্বদাই নড়ছে, বাকি থাকে কেবল দিকটা, কথার দিকে নাকি তার থেকে দূরে।"
          },
          {
            "en": "This reframes guidance as motion rather than opinion. Every recitation is a step forward held out to the one who hears it. To decline the step is not to stay where you were; it is to lose the ground you were already standing on. The person who heard the verses and did nothing did not remain in place. He slid backward, because the words were an ascent and refusing them was a descent. On this reading, the heel-turning is simply what non-response looks like, once you grant that in front of revelation no one is ever still.",
            "bn": "এতে হিদায়াত আর মতামতের বিষয় থাকে না, হয়ে ওঠে চলার বিষয়। প্রতিটি তিলাওয়াত যে শোনে তার সামনে বাড়িয়ে দেওয়া সামনের দিকের এক ধাপ। সেই ধাপ না নেওয়া মানে যেখানে ছিলেন সেখানে থেকে যাওয়া নয়। বরং যে জমিতে দাঁড়িয়ে ছিলেন, সেটুকুও হারানো। যে আয়াত শুনেও কিছুই করল না, সে এক জায়গায় দাঁড়িয়ে থাকেনি। সে পিছিয়ে গেছে, কারণ আয়াতগুলো ছিল ওপরে ওঠার সিঁড়ি, আর সেগুলো ফিরিয়ে দেওয়া মানে নিচে নামা। ওহির সামনে কেউ কখনো স্থির থাকে না, এ কথা মেনে নিলে বোঝা যায়, সাড়া না দেওয়ারই আরেক চেহারা হলো গোড়ালির ভরে পিছু হটা।"
          }
        ]
      },
      {
        "h": {
          "en": "Worse Than Never Hearing",
          "bn": "না শোনার চেয়েও গুরুতর"
        },
        "p": [
          {
            "en": "Ibn Kathir names this refusal outright as the greatest of their sins, the charge set down first when their account is read. His gloss is blunt: when you were called, you refused; when you were asked, you held back. The weight of the wrong lies in the knowing. To reject a message you never received is a lesser matter; to reject what was recited to you plainly, in your own language, over years, is graver still. The verse is not describing the uninformed. It is describing people who understood and still chose the retreat.",
            "bn": "ইবন কাসীর এই প্রত্যাখ্যানকে সরাসরি বলেন তাদের সবচেয়ে বড় গুনাহ, আমলনামা পড়ার সময় যে অভিযোগ সবার আগে আসে। তাঁর ব্যাখ্যা সাফ: যখন তোমাদের ডাকা হত, তোমরা অস্বীকার করতে; যখন কিছু চাওয়া হত, তোমরা পিছিয়ে থাকতে। দোষের ভার আসে জেনেশুনে করার কারণে। যে বার্তা কখনো পৌঁছায়নি, তা প্রত্যাখ্যান করা তুলনামূলক হালকা ব্যাপার। কিন্তু যা নিজের ভাষায়, স্পষ্ট করে, বছরের পর বছর পড়ে শোনানো হয়েছে, তা প্রত্যাখ্যান করা অনেক বেশি গুরুতর। আয়াত না-জানা মানুষের কথা বলছে না। বলছে এমন মানুষের কথা, যারা বুঝেও পিছু হটাই বেছে নিয়েছিল।"
          },
          {
            "en": "Ibn Kathir binds the verse to another, in Surah Ghafir (40:12): this is because, when Allah alone was invoked, you disbelieved, but when others were joined with Him, you believed. Read together, the two verses show that the fault was not confusion but a settled preference. They were most at ease precisely when the truth was diluted, and most resistant at the very moment it was made plain and singular. That is why the passage treats this turning-back as the root beneath the punishment, and not as one item among a longer list of separate wrongs.",
            "bn": "ইবন কাসীর আয়াতটিকে আরেকটি আয়াতের সঙ্গে জুড়ে দেন, সূরা গাফিরে (৪০:১২): এ এজন্য যে, যখন এক আল্লাহকে ডাকা হত তোমরা কুফরি করতে, আর তাঁর সঙ্গে শরিক করা হলে তোমরা ঈমান আনতে। দুটি আয়াত একসঙ্গে পড়লে বোঝা যায়, দোষটা দ্বিধার ছিল না, ছিল পাকাপোক্ত পছন্দের। সত্যকে যখন অন্য কিছুর সঙ্গে মিশিয়ে হালকা করা হত, তখনই তারা সবচেয়ে স্বস্তিতে থাকত। আর যেই সত্য স্পষ্ট ও এক হয়ে সামনে আসত, ঠিক তখনই তারা সবচেয়ে বেঁকে বসত। এ কারণেই আয়াতগুলো এই পিছু হটাকে শাস্তির মূল কারণ হিসেবে দেখায়, আলাদা আলাদা দোষের লম্বা তালিকার একটা মাত্র হিসেবে নয়।"
          },
          {
            "en": "There is a mercy hidden inside the severity. If turning from guidance you have heard is the gravest wrong, then guidance heard is itself a mercy of the first order, an ascent set within your reach. And the warning falls on whoever has had the verses read to them clearly and often, which is to say, on the reader of this page as much as on Mecca. The danger it names is not that we have never heard. It is a familiarity worn so smooth that the words no longer move the feet at all.",
            "bn": "এই কঠোরতার ভেতরেই লুকিয়ে আছে এক রহমত। শোনা হিদায়াত থেকে মুখ ফেরানোই যদি সবচেয়ে বড় দোষ হয়, তবে হিদায়াত শুনতে পাওয়াটাই সবচেয়ে বড় রহমতগুলোর একটি, হাতের নাগালে রাখা ওপরে ওঠার পথ। আর এ সতর্কবাণী তাদের সবার জন্য, যাদের কাছে আয়াত স্পষ্ট করে বারবার পড়া হয়েছে। মানে কেবল মক্কার লোকদের জন্য নয়, এই পাতার পাঠকের জন্যও। আমাদের বিপদ এটা নয় যে আমরা কখনো শুনিনি। বিপদ হলো, শুনতে শুনতে এমন অভ্যস্ত হয়ে যাওয়া, যে কথাগুলো আর আমাদের একটুও নড়াতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Pride Around the House",
          "bn": "কা'বাকে ঘিরে অহংকার"
        },
        "p": [
          {
            "en": "The verse that follows says why they backed away. In 23:67 they are described as mustakbirina bihi samiran tahjurun, arrogant regarding it, talking by night, reviling. Ibn Kathir explains the arrogance as the pride of the Quraysh in being, as they saw themselves, the keepers of the Kaba, the House at the centre of their city. Their turning from the recited verses was not the hesitation of honest doubt. It was disdain, the disdain of people who felt the sanctuary in their charge had already placed them beyond the reach of any warning.",
            "bn": "পরের আয়াত বলে দেয় কেন তারা পিছিয়ে যেত। ২৩:৬৭-এ তাদের বর্ণনা করা হয়েছে মুসতাকবিরীনা বিহি সামিরান তাহজুরূন, এ ব্যাপারে অহংকারী, রাত জেগে গল্প করত, বাজে কথা বলত। ইবন কাসীর এই অহংকারকে ব্যাখ্যা করেন কুরাইশের সেই গর্ব হিসেবে, নিজেদের তারা ভাবত কা'বার রক্ষক, তাদের শহরের কেন্দ্রে দাঁড়ানো সেই ঘরের তত্ত্বাবধায়ক। পড়ে শোনানো আয়াত থেকে তাদের মুখ ফেরানো সৎ সন্দেহের দ্বিধা ছিল না। ছিল অবজ্ঞা, সেই মানুষের অবজ্ঞা, যারা ভাবত হাতে থাকা পবিত্র আঙিনাটা তাদের যে-কোনো সতর্কবাণীর নাগালের বাইরে রেখে দিয়েছে।"
          },
          {
            "en": "On this word Ibn Kathir cites a report transmitted by an-Nasai from Ibn Abbas (RA). Talking by night, he says, became disapproved of when this verse came down. They used to boast, We are the people of the House, we stay up in talk around it by night; and so they passed their nights in idle speech around the Kaba, never using it for the purpose it was raised for, until in effect they had abandoned it, which is the force of tahjurun. This is the word of a Companion tied to 23:67, not a saying of the Prophet, and Ibn Kathir attaches no grading to it here.",
            "bn": "এই শব্দ প্রসঙ্গে ইবন কাসীর নাসাঈর সূত্রে ইবন আব্বাস (রাঃ) থেকে একটি বর্ণনা আনেন। তিনি বলেন, এ আয়াত নাজিল হওয়ার পর রাত জেগে গল্প করাকে অপছন্দ করা শুরু হয়। কুরাইশরা গর্ব করে বলত, আমরাই তো এই ঘরের লোক, রাতভর এর চারপাশে বসে গল্প করি। এভাবে তারা কা'বার চারপাশে বাজে কথায় রাত কাটাত, আর যে উদ্দেশ্যে ঘরটি বানানো হয়েছিল সে কাজে লাগাত না। ফলে কার্যত তারা ঘরটিকে ছেড়েই দিয়েছিল। তাহজুরূন শব্দে এই অর্থই আছে। এটা ২৩:৬৭-এর সঙ্গে যুক্ত একজন সাহাবির কথা, নবী ﷺ-এর বাণী নয়, আর ইবন কাসীর এখানে এর কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "It should be said plainly that the commentators fix no marfu, no directly Prophetic, hadith to the wording of 23:66 itself. What the tafsir offers is the report above, and it is enough to show the shape of the sin. The heel-turning of one verse and the night-boasting of the next are a single posture seen from two sides. Pride in a possession, even a sacred one, had become their reason to step back from the very words that the possession was raised to serve.",
            "bn": "সোজা কথায় বলা দরকার, তাফসীরকারেরা ২৩:৬৬-এর শব্দের সঙ্গে কোনো মারফূ হাদিস, মানে সরাসরি নবী ﷺ পর্যন্ত পৌঁছানো হাদিস, যুক্ত করেননি। তাফসীরে আছে ওপরের ওই বর্ণনাটুকুই, আর গুনাহের ধরন বোঝাতে সেটুকুই যথেষ্ট। এক আয়াতে গোড়ালির ভরে পিছু হটা, পরের আয়াতে রাতভর গর্বের গল্প, আসলে একই ভঙ্গি, দুই দিক থেকে দেখা। নিজেদের হাতে থাকা জিনিস নিয়ে গর্ব, তা যত পবিত্রই হোক, তাদের সেই কথাগুলো থেকেই পিছিয়ে দিয়েছিল, যেগুলোর সেবার জন্যই ঘরটি বানানো হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Verse Condemns",
          "bn": "আয়াত কাদের নিন্দা করে"
        },
        "p": [
          {
            "en": "The verse speaks only of what it names: a specific people, the deniers among the Quraysh of Mecca, who heard the Qur'an recited to them plainly and repeatedly and drew back from it in arrogance. Named this way, it settles a judgment on their conduct in that time and licenses nothing against any living person or community today. It is not a warrant to charge one's neighbours with backsliding, nor a label to hang on anyone who has not yet answered a particular verse. It is, first and last, a mirror held up to the one who reads it.",
            "bn": "আয়াত কেবল সেটুকুই বলে, যা তার শব্দে আছে: নির্দিষ্ট একদল মানুষের কথা, মক্কার কুরাইশদের মধ্যে অস্বীকারকারীরা, যাদের কাছে কুরআন স্পষ্ট করে বারবার পড়ে শোনানো হত, আর তারা অহংকার করে তা থেকে পিছিয়ে যেত। এভাবে দেখলে আয়াতটি সেই সময়ে তাদের আচরণের ওপর রায় দেয়। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি দেয় না। প্রতিবেশীকে দ্বীন থেকে পিছিয়ে পড়ার দোষ দেওয়ার ছাড়পত্র এটা নয়। কোনো নির্দিষ্ট আয়াতে কেউ এখনো সাড়া দেয়নি বলে তার গায়ে তকমা লাগানোর সুযোগও নয়। শুরু থেকে শেষ পর্যন্ত এটা একটা আয়না, যা পাঠকের নিজের সামনে ধরা।"
          },
          {
            "en": "And the mirror is not gentle. A person who owns a copy of the Qur'an, who has heard its verses recited on countless mornings, stands nearer to this warning than to any comfort in it. The question the verse leaves is not whether the words have reached us; they have. It is which way we move when they do. To step toward a verse we already understand is the whole of the response asked here. To keep our face toward it while our heels carry us away is precisely the fault it names, and it can be undone by nothing but turning around.",
            "bn": "আর আয়নাটা কোমল নয়। যার ঘরে কুরআন আছে, যে অসংখ্য সকালে এর তিলাওয়াত শুনেছে, এ আয়াতের সান্ত্বনার চেয়ে তার সতর্কবাণীর কাছেই সে বেশি দাঁড়িয়ে। আয়াত যে প্রশ্ন রেখে যায়, তা এই নয় যে কথাগুলো আমাদের কাছে পৌঁছেছে কি না। পৌঁছেছে। প্রশ্ন হলো, পৌঁছানোর পর আমরা কোন দিকে পা বাড়াই। যে আয়াত আমরা আগেই বুঝি, তার দিকে এক পা এগোনো, এখানে চাওয়া হয়েছে কেবল এটুকুই। মুখ তার দিকে রেখে গোড়ালির ভরে দূরে সরে যাওয়াই সেই দোষ, যার কথা আয়াত বলছে। আর ঘুরে দাঁড়ানো ছাড়া অন্য কিছুতে তা শোধরানো যায় না।"
          }
        ]
      }
    ]
  },
  "23:68": {
    "sections": [
      {
        "h": {
          "en": "Four Questions, Asked in Turn",
          "bn": "পরপর চারটি প্রশ্ন"
        },
        "p": [
          {
            "en": "This verse opens a run of questions. Just before it, the passage describes deniers whose hearts are covered over in confusion about it (23:63), who will cry out for help when punishment seizes their affluent (23:64), and who heard the verses recited and turned away in arrogance (23:66 and 23:67). Now the Qur'an asks why. It does not argue in flat statements. It asks, and each question names an excuse the deniers might have offered, so that the listener can test the excuse for himself and see whether it stands.",
            "bn": "এ আয়াত দিয়ে শুরু হয় একটানা কয়েকটি প্রশ্ন। ঠিক আগে আয়াতগুলো এমন অস্বীকারকারীদের কথা বলেছে, যাদের অন্তর এ বিষয়ে অজ্ঞানতায় আচ্ছন্ন (২৩:৬৩), যাদের বিত্তশালীদের শাস্তি পাকড়াও করলে তারা চিৎকার করে সাহায্য চাইবে (২৩:৬৪), আর যারা আয়াত পড়ে শোনানোর পরও অহংকারে মুখ ফিরিয়ে নিয়েছিল (২৩:৬৬ ও ২৩:৬৭)। এবার কুরআন জানতে চায়, কেন। সোজা রায় দিয়ে তর্ক না করে প্রশ্ন করে। প্রতিটি প্রশ্ন এমন একটা অজুহাতের নাম নেয় যা অস্বীকারকারীরা দেখাতে পারত। শ্রোতা নিজেই অজুহাতটা যাচাই করে দেখে, তা টেকে কি না।"
          },
          {
            "en": "There are four questions in the chain. Have they not pondered the word? Or has something come to them that did not come to their earliest forefathers? Or did they not know their messenger, so that they deny him (23:69)? Or do they say there is madness in him (23:70)? Ma'arif al-Qur'an reads 23:68 to 23:70 together as naming five reasons that might have kept the unbelievers from faith and answering each in turn. This article stays with the first two questions, which share this verse; the last two are its setting.",
            "bn": "শৃঙ্খলে প্রশ্ন চারটি। তারা কি এ বাণী নিয়ে ভাবেনি? নাকি তাদের কাছে এমন কিছু এসেছে যা তাদের আদি পূর্বপুরুষদের কাছে আসেনি? নাকি তারা নিজেদের রসূলকে চেনেনি, তাই তাঁকে অস্বীকার করছে (২৩:৬৯)? নাকি তারা বলে, তাঁর মধ্যে পাগলামি আছে (২৩:৭০)? মাআরিফুল কুরআন ২৩:৬৮ থেকে ২৩:৭০ একসঙ্গে পড়ে বলে, এখানে পাঁচটি সম্ভাব্য কারণের উল্লেখ আছে যা কাফিরদের ঈমান আনতে বাধা দিতে পারত, আর প্রতিটির জবাবও আছে। এ লেখা থাকবে প্রথম দুটি প্রশ্নের সঙ্গে, যা এই আয়াতেই আছে। বাকি দুটি প্রশ্ন তার পটভূমি।"
          }
        ]
      },
      {
        "h": {
          "en": "Speech Addressed to Them",
          "bn": "যে বাণী তাদেরই উদ্দেশে"
        },
        "p": [
          {
            "en": "Afa-lam yaddabbaru l-qawl: have they not, then, pondered the word? Al-Baghawi glosses yaddabbaru as yatadabbaru, the same verb with its t sound absorbed into the d, and he names al-qawl as what came to them of speech, which is the Qur'an. Al-Qurtubi gives the reason for the name. The Qur'an is called qawl, speech, because they were addressed by it. It was not a book lying on a shelf for specialists to consult. It was words spoken to them, and words spoken to someone wait for an answer.",
            "bn": "আফালাম ইয়াদ্দাব্বারুল কাওল: তবে কি তারা এ বাণী নিয়ে গভীরভাবে ভাবেনি? বাগাভী ইয়াদ্দাব্বারু-র ব্যাখ্যা দেন ইয়াতাদাব্বারু দিয়ে। ক্রিয়া একই, শুধু 'ত' ধ্বনিটি 'দ'-এর ভেতরে মিশে গেছে। আল-কাওল বলতে তিনি বোঝান তাদের কাছে যে কথা এসেছে, অর্থাৎ কুরআন। নামটা কেন, কুরতুবী তার কারণ দেন। কুরআনকে কাওল বা কথা বলা হয়েছে, কারণ এ দিয়েই তাদের সম্বোধন করা হয়েছিল। তাকে তুলে রাখা কোনো বই ভাবার সুযোগ নেই, যা শুধু বিশেষজ্ঞরা খুলে দেখবেন। এ ছিল তাদের উদ্দেশে বলা কথা। আর কাউকে উদ্দেশ করে বলা কথা তার জবাবের অপেক্ষায় থাকে।"
          },
          {
            "en": "At-Tabari spells the question out in full: have these idolaters not pondered the revelation of Allah and His speech, so as to learn the lessons, al-'ibar, it holds, and recognise the proofs, hujaj, with which Allah argued against them in it? The Muyassar makes the goal plainer: have they not thought about the Qur'an, so as to know that it is true? Al-Baghawi names what they would have found, the signs in it of the truthfulness of Muhammad ﷺ. For each of them, pondering is not a mood but a road with a destination.",
            "bn": "তাবারী প্রশ্নটা পুরো খুলে বলেন: এই মুশরিকরা কি আল্লাহর নাযিল করা বাণী আর তাঁর কালাম নিয়ে ভাবেনি, যাতে তার ভেতরের শিক্ষা, আল-ইবার, জানতে পারে, আর চিনতে পারে সেসব দলিল, হুজাজ, যা দিয়ে আল্লাহ এতে তাদের বিরুদ্ধে যুক্তি দাঁড় করিয়েছেন? মুয়াসসার লক্ষ্যটা আরও সহজ করে বলে: তারা কি কুরআন নিয়ে চিন্তা করেনি, যাতে বুঝত যে এটা সত্য? বাগাভী বলেন, ভাবলে তারা এর মধ্যে পেত মুহাম্মাদ ﷺ-এর সত্যবাদিতার প্রমাণ। তাঁদের সবার কাছে তাদাব্বুর কোনো মনের ভাব নয়। এ এমন এক পথ, যার একটা গন্তব্য আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Pondering Would Have Led",
          "bn": "ভাবলে কোথায় পৌঁছাত"
        },
        "p": [
          {
            "en": "As-Sa'di explains the verb with three near-synonyms: do they not think about the Qur'an, contemplate it and ponder it? Then he says what would have followed. Had they pondered it, it would have made faith binding on them and held them back from disbelief; their calamity came from turning away from it. From this he draws a general rule: pondering the Qur'an calls to every good and guards against every evil. And what kept them from pondering, he adds, is that upon their hearts are their locks.",
            "bn": "সা'দী ক্রিয়াটির ব্যাখ্যা দেন কাছাকাছি অর্থের তিনটি শব্দে: তারা কি কুরআন নিয়ে চিন্তা করে না, এর দিকে মনোযোগ দিয়ে তাকায় না, এ নিয়ে গভীরভাবে ভাবে না? তারপর তিনি বলেন, ভাবলে কী হত। ভাবলে কুরআনই তাদের উপর ঈমান অপরিহার্য করে দিত আর কুফর থেকে ঠেকিয়ে রাখত। তাদের বিপদ এসেছে কুরআন থেকে মুখ ফিরিয়ে নেওয়ার কারণে। এখান থেকে তিনি একটা সাধারণ নিয়ম টানেন: কুরআন নিয়ে ভাবনা সব কল্যাণের দিকে ডাকে আর সব অনিষ্ট থেকে বাঁচায়। তিনি আরও বলেন, তাদের ভাবতে না দেওয়ার কারণ হলো, তাদের অন্তরে তালা লাগানো।"
          },
          {
            "en": "That last phrase is not as-Sa'di's coinage. It is the wording of 47:24: do they not ponder the Qur'an, or are there locks upon their hearts? Al-Qurtubi draws the link between the passages himself, setting this verse beside the words afa-la yatadabbaruna l-Qur'an, do they not ponder the Qur'an, which the Qur'an asks in that form at 4:82 and at 47:24. Read together, the passages make the same complaint. The word was there to be pondered, and the failure lay with hearts that would not open to it.",
            "bn": "শেষ কথাটি সা'দীর নিজের তৈরি নয়। এ হুবহু ৪৭:২৪-এর ভাষা: তারা কি কুরআন নিয়ে ভাবে না, নাকি তাদের অন্তরে তালা লাগানো? দুই জায়গার যোগসূত্র কুরতুবী নিজেই দেখান। তিনি এ আয়াতকে রাখেন আফালা ইয়াতাদাব্বারূনাল কুরআন, তারা কি কুরআন নিয়ে ভাবে না, এই কথাগুলোর পাশে। কুরআন ঠিক এই ভাষায় প্রশ্নটা করেছে ৪:৮২ ও ৪৭:২৪ আয়াতে। একসঙ্গে পড়লে আয়াতগুলো একই অভিযোগ তোলে। বাণী সামনে ছিল ভাবার জন্য। ব্যর্থতা ছিল সেই অন্তরের, যা তার জন্য খুলতে রাজি হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Qatadah Swears by Allah",
          "bn": "কাতাদার কসম"
        },
        "p": [
          {
            "en": "Ibn Kathir opens with the force of the question. Allah is censuring the idolaters for not understanding the Qur'an and pondering it, and for turning away from it. He then relays a saying of Qatadah that carries an oath: by Allah, they would find in the Qur'an a restraint from disobeying Allah, had the people pondered it and understood it. But, Qatadah goes on, they took hold of what was ambiguous in it, ma tashabaha, and so they perished.",
            "bn": "ইবন কাসীর শুরু করেন প্রশ্নটার জোর দিয়ে। আল্লাহ এখানে মুশরিকদের তিরস্কার করছেন, কারণ তারা কুরআন বোঝেনি, তা নিয়ে ভাবেনি, বরং তা থেকে মুখ ফিরিয়ে নিয়েছে। এরপর তিনি কাতাদার একটা কথা আনেন, যাতে কসম আছে: আল্লাহর কসম, লোকেরা যদি কুরআন নিয়ে ভাবত আর তা বুঝত, তাহলে এর মধ্যে আল্লাহর নাফরমানি থেকে ফেরানোর মতো সতর্কবাণী পেত। কিন্তু, কাতাদা বলে চলেন, তারা আঁকড়ে ধরেছে এর অস্পষ্ট অংশ, মা তাশাবাহা, আর এভাবেই ধ্বংস হয়েছে।"
          },
          {
            "en": "Qatadah's remark adds something the other commentators leave unsaid. On his account, failing to ponder is not only leaving the Qur'an unheard. It can also be hearing it and fastening on what is unclear in it, while the plain restraint it offers goes unheeded. Pondering, then, means taking the whole of it, with a readiness to be held back. Ibn Kathir gives these words as Qatadah's own comment on the verse, not as a saying of the Prophet ﷺ, and they are best read that way.",
            "bn": "কাতাদার কথায় এমন কিছু যোগ হয়, যা অন্য তাফসীরকারেরা বলেননি। তাঁর হিসাবে না ভাবা মানে শুধু কুরআন না শোনা নয়। শুনেও এর অস্পষ্ট অংশ আঁকড়ে থাকা যায়, আর স্পষ্ট যে সতর্কবাণী মানুষকে থামাতে পারত, তা পড়ে থাকে অবহেলায়। তাহলে তাদাব্বুর মানে পুরো কুরআনকে নেওয়া, থেমে যাওয়ার প্রস্তুতি নিয়ে। ইবন কাসীর এ কথাগুলো এনেছেন আয়াতের উপর কাতাদার নিজের মন্তব্য হিসেবে, নবী ﷺ-এর বাণী হিসেবে নয়। সেভাবেই এগুলো পড়া উচিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Messengers Had Come Before",
          "bn": "রসূল আগেও এসেছেন"
        },
        "p": [
          {
            "en": "The second question, am ja'ahum ma lam ya'ti aba'ahumu l-awwalin, has drawn two main readings, and the commentators record both. The first keeps am as a question that carries on from the first: or has something come to them that never came to their predecessors, so that they thought it too great a thing and turned away? At-Tabari reads it so and answers it at once. Messengers had already come before them, he says, and books had been sent down with those messengers.",
            "bn": "দ্বিতীয় প্রশ্ন, আম জাআহুম মা লাম ইয়াতি আবাআহুমুল আওয়ালীন, এর দুটি প্রধান পাঠ আছে, আর তাফসীরকারেরা দুটোই লিখে রেখেছেন। প্রথম পাঠে 'আম' প্রশ্নই থাকে, আগের প্রশ্নের ধারাবাহিকতায়: নাকি তাদের কাছে এমন কিছু এসেছে যা তাদের পূর্বসূরিদের কাছে কখনো আসেনি, তাই তারা একে বড় কিছু ভেবে মুখ ফিরিয়ে নিয়েছে? তাবারী আয়াতটি এভাবে পড়েন এবং সঙ্গে সঙ্গে জবাবও দেন। তাঁর কথায়, তাদের আগেও রসূলরা এসেছেন, আর সেই রসূলদের সঙ্গে কিতাবও নাযিল হয়েছে।"
          },
          {
            "en": "Al-Baghawi gives the same answer in Allah's own voice: We had sent messengers before them, each to his people, and in the same way We sent Muhammad ﷺ to them. On this reading the question is a rebuke dressed as an inquiry, and its expected answer is no. Nothing unheard-of has reached them. A messenger bringing a revealed book was the settled way with peoples before them, so the strangeness of the message cannot be the honest reason it was turned away.",
            "bn": "বাগাভী একই জবাব দেন আল্লাহর নিজের ভাষায়: আমি তাদের আগেও রসূল পাঠিয়েছি, প্রত্যেককে তার নিজের কওমের কাছে, আর একইভাবে মুহাম্মাদ ﷺ-কে পাঠিয়েছি তাদের কাছে। এ পাঠে প্রশ্নটা আসলে জিজ্ঞাসার পোশাকে তিরস্কার, আর এর প্রত্যাশিত উত্তর হলো না। তাদের কাছে অভূতপূর্ব কিছু আসেনি। নাযিল হওয়া কিতাব নিয়ে রসূলের আগমন আগের জাতিগুলোর বেলায়ও চলে আসা নিয়ম। কাজেই বার্তাটা অচেনা, এ কথা তাকে ফিরিয়ে দেওয়ার সৎ কারণ হতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Rather, Something Unfamiliar Came",
          "bn": "বরং অচেনা কিছু এল"
        },
        "p": [
          {
            "en": "The second reading takes am in the sense of bal, rather. At-Tabari mentions it as a possibility, and al-Qurtubi and al-Baghawi each record it under the words it has been said. The verse then runs: have they not pondered the word? Rather, there has come to them what did not come to their earliest forefathers, and for that they rejected it. Al-Qurtubi words it as something their forefathers had no acquaintance with, so they denied it and gave up pondering it.",
            "bn": "দ্বিতীয় পাঠে 'আম' মানে 'বাল', অর্থাৎ বরং। তাবারী একে একটা সম্ভাবনা হিসেবে উল্লেখ করেন, আর কুরতুবী ও বাগাভী দুজনেই 'বলা হয়' বলে এ মত উদ্ধৃত করেন। তখন আয়াতের অর্থ দাঁড়ায়: তারা কি এ বাণী নিয়ে ভাবেনি? বরং তাদের কাছে এমন কিছু এসেছে যা তাদের আদি পূর্বপুরুষদের কাছে আসেনি, আর এ কারণেই তারা তা অস্বীকার করেছে। কুরতুবীর ভাষায়, এটা এমন জিনিস যার সঙ্গে তাদের বাপদাদার কোনো পরিচয় ছিল না। তাই তারা তা অস্বীকার করেছে, ভাবাও ছেড়ে দিয়েছে।"
          },
          {
            "en": "At-Tabari adds that something like this reading is reported from Ibn Abbas (RA), and he gives a narration through Ikrimah in which Ibn Abbas says: by my life, there came to them what had not come to their earliest forefathers. On this reading the newness is real, and the verse exposes what the deniers made of it. At-Tabari puts their response plainly: they abandoned pondering for that reason and turned away from it, since nothing of the kind had been among their forebears.",
            "bn": "তাবারী আরও বলেন, এ ধরনের কথা ইবন আব্বাস (রাঃ) থেকে বর্ণিত হয়েছে। ইকরিমার সূত্রে তিনি একটা বর্ণনা আনেন, যেখানে ইবন আব্বাস বলেন: আমার জীবনের কসম, তাদের কাছে এমন কিছু এসেছে যা তাদের আদি পূর্বপুরুষদের কাছে আসেনি। এ পাঠে নতুনত্বটা সত্যি, আর আয়াত দেখিয়ে দেয় অস্বীকারকারীরা তা নিয়ে কী করেছে। তাবারী তাদের প্রতিক্রিয়া সোজাসুজি বলেন: এ কারণেই তারা ভাবা ছেড়ে দিয়েছে আর মুখ ফিরিয়ে নিয়েছে, কেননা তাদের পূর্বসূরিদের মধ্যে এমন কিছু ছিল না।"
          },
          {
            "en": "Al-Qurtubi records a further reading, again introduced with it has been said. Here the verse asks: or has there come to them a guarantee of safety from punishment, something their earliest forefathers were never given? Read this way, the question asks them to name the assurance that lets them ignore the warning, and its framing implies they hold none. The reading is short in al-Qurtubi and he does not develop it, but it keeps the same frame as the others, a comparison with the forefathers.",
            "bn": "কুরতুবী আরেকটি পাঠ উল্লেখ করেন, এটিও 'বলা হয়' দিয়ে শুরু। এখানে আয়াতের প্রশ্ন: নাকি তাদের কাছে শাস্তি থেকে নিরাপত্তার কোনো নিশ্চয়তা এসেছে, যা তাদের আদি পূর্বপুরুষদের কখনো দেওয়া হয়নি? এভাবে পড়লে প্রশ্নটা তাদের কাছে জানতে চায়, কোন ভরসায় তারা সতর্কবাণী উপেক্ষা করছে। প্রশ্নের ধরনেই বোঝা যায়, এমন কোনো ভরসা তাদের নেই। কুরতুবীর কাছে পাঠটা সংক্ষিপ্ত, তিনি একে বিস্তারিত করেন না। তবু অন্যগুলোর মতো এরও কাঠামো একই: পূর্বপুরুষদের সঙ্গে তুলনা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Footsteps of Their Fathers",
          "bn": "বাপদাদার পদচিহ্ন ধরে"
        },
        "p": [
          {
            "en": "The Muyassar and as-Sa'di keep the clause as a question but turn it towards what blocked faith. Was it, they ask, that a messenger and a book came to them, unlike anything that had come to their earliest forefathers, that kept them from believing, so that they denied it and turned away? Here the newness is granted, as in the second reading, yet it stays under question. It is offered as the excuse the deniers would give, and the verse sets it out so that it can be weighed.",
            "bn": "মুয়াসসার আর সা'দী অংশটিকে প্রশ্ন হিসেবেই রাখেন, তবে প্রশ্নের মুখ ঘুরিয়ে দেন ঈমানের পথে বাধার দিকে। তাঁরা জিজ্ঞেস করেন: তাদের কাছে এমন রসূল আর এমন কিতাব এসেছে, যার মতো কিছু তাদের আদি পূর্বপুরুষদের কাছে আসেনি, এটাই কি তাদের ঈমান আনতে বাধা দিল, ফলে তারা অস্বীকার করল আর মুখ ফিরিয়ে নিল? এখানে নতুনত্ব মেনে নেওয়া হয়, দ্বিতীয় পাঠের মতোই, তবু তা প্রশ্নের মধ্যেই থাকে। এ যেন অস্বীকারকারীদের সম্ভাব্য অজুহাত, যা আয়াত সামনে রাখে যাচাই করার জন্য।"
          },
          {
            "en": "As-Sa'di then says what lay behind the excuse. They were content to walk the path of their misguided forefathers and opposed whatever differed from it. He cites 43:23, where the affluent of every town told their warner that they had found their fathers upon a way and were following in their footsteps. The warner's reply in 43:24 asks whether they would follow even if he brought them better guidance than what they found their fathers upon, and they answer that they disbelieve in what he was sent with.",
            "bn": "অজুহাতের পেছনে আসলে কী ছিল, সা'দী তা বলে দেন। তারা নিজেদের পথভ্রষ্ট বাপদাদার পথে চলাতেই সন্তুষ্ট ছিল, আর সেই পথের বিপরীত যা কিছু, তার বিরোধিতা করত। তিনি উদ্ধৃত করেন ৪৩:২৩, যেখানে প্রতিটি জনপদের বিত্তশালীরা তাদের সতর্ককারীকে বলেছিল, আমরা আমাদের বাপদাদাকে একটা পথের উপর পেয়েছি, আর আমরা তাদেরই পদচিহ্ন অনুসরণ করছি। ৪৩:২৪ আয়াতে সতর্ককারী জানতে চান, বাপদাদাকে যার উপর পেয়েছ তার চেয়ে ভালো পথনির্দেশ আনলেও কি তোমরা তাদের অনুসরণ করবে? তারা জবাব দেয়, তোমাকে যা দিয়ে পাঠানো হয়েছে, আমরা তা অস্বীকার করি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Gift Their Ancestors Lacked",
          "bn": "পূর্বপুরুষেরা যা পাননি"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the forefathers clause from another angle. These people, he says, had been singled out with this Book, and Allah sent down no book on any messenger more complete or more noble than it. This was all the more so because their forefathers who died in the Jahiliyyah had received no book, and no warner had come to them. The newness, for him, is neither an excuse nor a cause of rejection. It is a favour, and it sharpens the rebuke, since they were given what their fathers never had.",
            "bn": "ইবন কাসীর পূর্বপুরুষদের প্রসঙ্গটা দেখেন আরেক দিক থেকে। তাঁর কথায়, এদেরকে বিশেষভাবে দেওয়া হয়েছিল এই কিতাব, আর আল্লাহ কোনো রসূলের উপর এর চেয়ে পূর্ণাঙ্গ বা মর্যাদাপূর্ণ কিতাব নাযিল করেননি। বিশেষ করে তাদের যে পূর্বপুরুষেরা জাহিলিয়াতে মারা গেছে, তাদের কাছে কোনো কিতাব পৌঁছায়নি, কোনো সতর্ককারীও আসেননি। কাজেই তাঁর চোখে নতুনত্ব অজুহাতও নয়, অস্বীকারের কারণও নয়। এ এক অনুগ্রহ। আর এতে তিরস্কার আরও ধারালো হয়, কারণ বাপদাদা যা কখনো পায়নি, তারা তা পেয়েছিল।"
          },
          {
            "en": "What should they have done? Ibn Kathir answers: met the blessing Allah had extended to them by accepting it, thanking Him for it, seeking to understand it and acting on it through the hours of the night and the ends of the day, as the noble among them did who embraced Islam and followed the Messenger ﷺ. Set beside at-Tabari and al-Baghawi, this is a real difference. They stress that messengers had come to peoples before; Ibn Kathir stresses that none had come to these people's own fathers in the Jahiliyyah. The texts keep both.",
            "bn": "তাহলে তাদের কী করা উচিত ছিল? ইবন কাসীর জবাব দেন: আল্লাহ যে নিয়ামত তাদের দিয়েছেন, তা কবুল করা, তার শুকরিয়া আদায় করা, তা বোঝার চেষ্টা করা, আর রাতের প্রহরে ও দিনের দুই প্রান্তে সে অনুযায়ী আমল করা। তাদের মধ্যে যে মহৎ লোকেরা ইসলাম গ্রহণ করে রসূল ﷺ-এর অনুসরণ করেছিলেন, তাঁরা ঠিক এটাই করেছিলেন। তাবারী ও বাগাভীর পাশে রাখলে এখানে সত্যিকারের পার্থক্য দেখা যায়। তাঁরা জোর দেন, আগের জাতিগুলোর কাছে রসূল এসেছিলেন। ইবন কাসীর জোর দেন, জাহিলিয়াতে এদের নিজেদের বাপদাদার কাছে কেউ আসেননি। তাফসীরগুলো দুটোই ধরে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Questions Turned Inward",
          "bn": "প্রশ্ন দুটি নিজের দিকে"
        },
        "p": [
          {
            "en": "None of the commentators fetched for this verse attaches a hadith of the Prophet ﷺ to it or gives it a separate occasion of revelation, so it is read in its place in the passage. Under the next verse, 23:69, and not on this one, Ibn Kathir recalls how those who knew the Prophet ﷺ spoke of his lineage, honesty and trustworthiness, Ja'far ibn Abi Talib (RA) before the Negus among them. That belongs to the third question, but it shows where the chain is heading: the word could be pondered, and the messenger was known.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি, আলাদা কোনো শানে নুযূলও দেয়নি। তাই আয়াতটি পড়তে হয় অনুচ্ছেদের ভেতরে তার নিজের জায়গায়। এ আয়াতে নয়, পরের আয়াত ২৩:৬৯-এর আলোচনায় ইবন কাসীর স্মরণ করেন, যারা নবী ﷺ-কে চিনতেন তাঁরা তাঁর বংশ, সততা আর বিশ্বস্ততার কথা কীভাবে বলেছেন। নাজ্জাশীর সামনে জা'ফর ইবন আবী তালিব (রাঃ) ছিলেন তাঁদের একজন। সে কথা তৃতীয় প্রশ্নের, তবু তা দেখায় শৃঙ্খলটা কোন দিকে যাচ্ছে: বাণী ভাবার মতো ছিল, আর রসূল ছিলেন চেনা।"
          },
          {
            "en": "Ibn Kathir names those addressed as the idolaters, and under the next verse as the disbelievers of Quraysh; at-Tabari calls them these idolaters. The verse describes what it describes: a particular people who heard the Qur'an in their own time and refused to ponder it. It licenses nothing against any living person or community. Ma'arif al-Qur'an traces their persistence to what 23:70 states outright, that most of them disliked the truth, and ties that dislike to a love of unchallenged power they would not share with anyone.",
            "bn": "ইবন কাসীর এখানে যাদের সম্বোধন করা হয়েছে তাদের বলেন মুশরিক, আর পরের আয়াতের আলোচনায় কুরাইশের কাফিররা। তাবারী বলেন, এই মুশরিকরা। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: নির্দিষ্ট একদল মানুষ, যারা নিজেদের সময়ে কুরআন শুনেছিল আর তা নিয়ে ভাবতে অস্বীকার করেছিল। আজ বেঁচে থাকা কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। মাআরিফুল কুরআন তাদের এই জেদের মূল খুঁজে পায় ২৩:৭০-এর স্পষ্ট কথায়, তাদের অধিকাংশ সত্যকে অপছন্দ করত। আর সে অপছন্দের পেছনে দেখে এমন ক্ষমতার মোহ, যার ভাগ তারা কাউকে দিতে চায়নি।"
          },
          {
            "en": "For a reader today the two questions turn inward without strain. The first asks whether the Qur'an has been heard or pondered, and as-Sa'di's rule shows what rides on the answer: pondering calls to every good and guards against every evil. The second asks whether unfamiliarity has been allowed to decide. A teaching is not proved by an ancestor's habit, nor disproved by being new to me. Ibn Kathir's list is the measure of a right response: accept it, give thanks for it, try to understand it, act on it.",
            "bn": "আজকের পাঠকের কাছে প্রশ্ন দুটি সহজেই নিজের দিকে ঘুরে আসে। প্রথম প্রশ্ন জানতে চায়, কুরআন কি শুধু শোনা হয়েছে, নাকি তা নিয়ে ভাবাও হয়েছে। সা'দীর নিয়মটা দেখিয়ে দেয় এর উত্তরের উপর কত কিছু নির্ভর করে: তাদাব্বুর সব কল্যাণের দিকে ডাকে আর সব অনিষ্ট থেকে বাঁচায়। দ্বিতীয় প্রশ্ন জানতে চায়, অচেনা বলে কি কোনো কিছুকে আগেই নাকচ করে দেওয়া হয়েছে। বাপদাদার অভ্যাস কোনো শিক্ষাকে প্রমাণ করে না, আবার আমার কাছে নতুন বলে তা ভুলও হয়ে যায় না। সঠিক সাড়ার মাপকাঠি ইবন কাসীরের তালিকা: কবুল করা, শুকরিয়া আদায় করা, বোঝার চেষ্টা করা, আর আমল করা।"
          }
        ]
      }
    ]
  },
  "23:71": {
    "sections": [
      {
        "h": {
          "en": "The Word Taken Up Again",
          "bn": "একই শব্দ আবার ফিরে এল"
        },
        "p": [
          {
            "en": "The verse before this one closes on a single word said twice: he brought them al-haqq, the truth, and most of them are averse to al-haqq. This verse opens with the same word a third time. Wa-law ittaba'a al-haqqu ahwa'ahum: and if the truth had followed their desires, the heavens and the earth and whoever is in them would have been ruined. Then a turn with bal, rather: We brought them their dhikr, and from their dhikr they are turning away.",
            "bn": "আগের আয়াতটি শেষ হয়েছে একটি শব্দ দুবার বলে: তিনি তাদের কাছে আল-হক, অর্থাৎ সত্য নিয়ে এসেছেন, আর তাদের বেশির ভাগই আল-হককে অপছন্দ করে। এ আয়াত শুরু হয় সেই শব্দটি তৃতীয়বার এনে। ওয়া লাওয়িত তাবাআল হাক্কু আহওয়াআহুম: সত্য যদি তাদের খেয়ালখুশির অনুসরণ করত, তবে আকাশমণ্ডলী, পৃথিবী আর এগুলোর ভেতরে যারা আছে, সবাই ধ্বংস হয়ে যেত। তারপর 'বাল' দিয়ে মোড় ঘোরে: বরং আমি তাদের কাছে এনেছি তাদের যিকর, আর নিজেদের সেই যিকর থেকেই তারা মুখ ফিরিয়ে আছে।"
          },
          {
            "en": "So the sixteen Arabic words fall into two halves. The first is a conditional about something that did not happen: truth bending to what people wanted. The second names what did happen instead and what was done with it. As-Sa'di reads the first half as the answer to an unspoken objection. If it is asked why the truth was not made to agree with their desires, so that they would believe and hurry to submit, Allah answered with this verse.",
            "bn": "ষোলোটি আরবি শব্দ তাই দুই ভাগে ভাগ হয়ে যায়। প্রথম ভাগ এমন এক শর্ত, যা কখনো ঘটেনি: মানুষের চাওয়ার দিকে সত্যের নুয়ে পড়া। দ্বিতীয় ভাগ বলে, তার বদলে আসলে কী ঘটেছে আর সেটার সঙ্গে তারা কী আচরণ করেছে। সা'দী প্রথম ভাগকে পড়েন না-বলা এক আপত্তির জবাব হিসেবে। কেউ যদি প্রশ্ন তোলে, সত্যকে তাদের খেয়ালখুশির সঙ্গে মিলিয়ে দেওয়া হলো না কেন, তাহলে তো তারা ঈমান আনত আর তাড়াতাড়ি মেনে নিত? আল্লাহ এ আয়াত দিয়েই তার জবাব দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Truth, or the True One",
          "bn": "সত্য, নাকি সত্যের মালিক"
        },
        "p": [
          {
            "en": "Who or what is al-haqq here? One answer is Allah Himself. Ibn Kathir reports it from Mujahid, Abu Salih and as-Suddi: al-haqq is Allah, Mighty and Majestic. At-Tabari gives it with chains: as-Suddi from Abu Salih, Allah; Isma'il ibn Abi Khalid from Abu Salih, al-haqq is Allah; and Ibn Jurayj, al-haqq is Allah. Al-Qurtubi calls this the view of most, naming Mujahid, Ibn Jurayj and Abu Salih, while al-Baghawi names Ibn Jurayj, Muqatil, as-Suddi and a group.",
            "bn": "এখানে আল-হক কে, বা কী? একটি উত্তর হলো, স্বয়ং আল্লাহ। ইবন কাসীর এটি বর্ণনা করেন মুজাহিদ, আবু সালিহ ও সুদ্দী থেকে: আল-হক হলেন মহাপরাক্রমশালী, মহিমাময় আল্লাহ। তাবারী কথাটি আনেন সনদসহ। সুদ্দী আবু সালিহ থেকে বর্ণনা করেন: আল্লাহ। ইসমাঈল ইবন আবী খালিদও আবু সালিহ থেকে বর্ণনা করেন: আল-হক হলেন আল্লাহ। আর ইবন জুরাইজ বলেন: আল-হক মানে আল্লাহ। কুরতুবী একে অধিকাংশের মত বলেন এবং নাম নেন মুজাহিদ, ইবন জুরাইজ ও আবু সালিহের। বাগাভী নাম নেন ইবন জুরাইজ, মুকাতিল, সুদ্দী ও আরও একদল আলেমের।"
          },
          {
            "en": "Al-Qurtubi adds a note on the grammar from an-Nahhas: in Arabic the phrase is to be understood as if the Possessor of the truth had followed. Read this way, the verse does not picture an abstract idea following anyone. It pictures the Lord of creation answering their wishes. At-Tabari's own paraphrase is built on that reading: if the Lord acted by what these polytheists desire, ran the governing of things on their will and wish, and left the truth they hate.",
            "bn": "কুরতুবী নাহহাসের বরাতে ব্যাকরণের একটি কথা যোগ করেন: আরবিতে বাক্যটির অর্থ ধরা হবে এভাবে, সত্যের মালিক যদি অনুসরণ করতেন। এভাবে পড়লে আয়াতে কোনো বিমূর্ত ধারণা কারও পিছু নিচ্ছে না। ছবিটা হলো, গোটা সৃষ্টির রব তাদের ইচ্ছা পূরণ করে চলছেন। তাবারীর নিজের ব্যাখ্যাও এই পাঠের উপর দাঁড়ানো। তিনি লেখেন: রব যদি এই মুশরিকদের খেয়ালখুশিমতো কাজ করতেন, সবকিছুর পরিচালনা তাদের ইচ্ছা ও চাওয়ার উপর চালাতেন, আর যে সত্যকে তারা অপছন্দ করে তা ছেড়ে দিতেন।"
          },
          {
            "en": "The other answer takes al-haqq to be the Qur'an. Al-Baghawi reports it from al-Farra' and az-Zajjaj: if the Qur'an had come down with what they love, a partner and a son for Allah as they believed. Al-Qurtubi lists the same view with it was said. He also records a reading that treats following as a figure of speech for agreeing: if the truth had agreed with their desires. The tafsirs keep both answers, and neither is set aside here.",
            "bn": "অন্য উত্তরটি হলো, আল-হক মানে কুরআন। বাগাভী এটি বর্ণনা করেন ফাররা ও যাজ্জাজ থেকে: কুরআন যদি তাদের পছন্দমতো নাযিল হতো, তাদের বিশ্বাস অনুযায়ী আল্লাহর শরিক ও সন্তান সাব্যস্ত করে। কুরতুবীও 'বলা হয়েছে' কথাটি দিয়ে এ মত উল্লেখ করেন। তিনি আরেকটি পাঠও আনেন, যেখানে 'অনুসরণ' শব্দটি রূপক, আসল অর্থ মিলে যাওয়া: সত্য যদি তাদের খেয়ালখুশির সঙ্গে মিলে যেত। তাফসীরগুলো দুটি উত্তরই রেখেছে, এখানেও কোনোটিকে বাদ দেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Had It Bent to Them",
          "bn": "সত্য যদি তাদের দিকে নুইত"
        },
        "p": [
          {
            "en": "What would following their desires have looked like? The tafsirs name two areas. One is law. Ibn Kathir puts it as Allah answering the desire in their souls and laying down matters to fit it, and al-Muyassar says, if Allah had legislated for them what agrees with their desires. The other is the running of creation itself. At-Tabari speaks of tadbir, the ordering of affairs, being made to run on their will. Either way, the verse imagines human wanting placed in the seat of the measure.",
            "bn": "তাদের খেয়ালখুশির অনুসরণ বাস্তবে কেমন হতো? তাফসীরগুলো দুটি ক্ষেত্রের কথা বলে। একটি হলো বিধান। ইবন কাসীরের ভাষায়, আল্লাহ যদি তাদের মনের কামনায় সাড়া দিতেন আর সেই অনুযায়ী বিধান দিতেন। মুয়াসসার বলে, আল্লাহ যদি তাদের জন্য তাদের খেয়ালখুশির মানানসই শরীয়ত দিতেন। অন্যটি হলো সৃষ্টিজগতের পরিচালনা। তাবারী তাদবীরের কথা বলেন, অর্থাৎ সবকিছুর বন্দোবস্ত, যা তাদের ইচ্ছামতো চলত। যেভাবেই ধরা হোক, আয়াতটি কল্পনা করছে মানুষের চাওয়াকে মাপকাঠির আসনে বসানো।"
          },
          {
            "en": "Al-Baghawi gives the reading on Allah a sharper edge: if Allah had followed their wish in what He does, or, as another view has it, followed their wish so far as to name for Himself a partner and a son, as they said. Al-Qurtubi explains the reading of following as agreeing this way. If they could deny the messengers and disobey Allah and then face no punishment and no recompense, whether from inability or from ignorance, the heavens and the earth would be ruined. On that view, a world without consequences is itself the ruin.",
            "bn": "আল্লাহ-অর্থের পাঠটিকে বাগাভী আরও ধারালো করেন: আল্লাহ যদি নিজের কাজে তাদের চাওয়ার অনুসরণ করতেন। আরেক মতে, তাদের চাওয়া মেনে যদি নিজের জন্য শরিক ও সন্তান সাব্যস্ত করতেন, যেমনটা তারা বলত। অনুসরণকে মিলে যাওয়া অর্থে নেওয়ার পাঠটি কুরতুবী ব্যাখ্যা করেন এভাবে। তারা রাসূলদের অস্বীকার করবে, আল্লাহর নাফরমানি করবে, অথচ কোনো শাস্তি বা প্রতিফল পাবে না, হয় অক্ষমতার কারণে, নয়তো না জানার কারণে। এমন হলে আকাশ ও পৃথিবী ধ্বংস হয়ে যেত। এ মতে, যে জগতে কাজের কোনো পরিণাম নেই, সেই জগৎটাই আসল ধ্বংস।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Wishes Cannot Govern",
          "bn": "চাওয়া কেন শাসন চালাতে পারে না"
        },
        "p": [
          {
            "en": "Why would the world break? At-Tabari gives the reason in a sentence. They do not know the outcomes of affairs, nor sound ordering from corrupt. If things ran on their wishes, while most of them prefer falsehood to truth, the heavens and the earth and the creatures in them would not hold steady, because all of that stands by the truth. The weakness he names is not only bad intention but short sight: wanting something says nothing about where it leads.",
            "bn": "পৃথিবী ভেঙে পড়ত কেন? তাবারী কারণটা বলেন এক বাক্যে। কাজের শেষ পরিণাম তারা জানে না, ঠিক আর ভুল বন্দোবস্তের পার্থক্যও বোঝে না। তাদের বেশির ভাগ সত্যের চেয়ে বাতিলকে বেশি পছন্দ করে। এ অবস্থায় সবকিছু তাদের ইচ্ছামতো চললে আকাশ, পৃথিবী আর এর ভেতরের সৃষ্টি স্থির থাকত না, কারণ এ সবকিছু সত্যের উপরই দাঁড়িয়ে আছে। তিনি যে দুর্বলতার কথা বলছেন, তা শুধু খারাপ নিয়ত নয়, দৃষ্টির সংকীর্ণতাও। কোনো কিছু চাওয়া থেকে বোঝা যায় না, তা শেষে কোথায় নিয়ে যাবে।"
          },
          {
            "en": "Ibn Kathir points to the corruption of their desires and to how they clash with one another, and he shows it from their own words. They asked why this Qur'an was not sent down to some great man of the two towns, and were answered: is it they who share out the mercy of your Lord (43:31 and 43:32)? He adds 17:100, that if they held the treasuries of His mercy they would hold back for fear of spending, and 4:53, that given a share of dominion they would not give people a speck.",
            "bn": "ইবন কাসীর দেখান তাদের খেয়ালখুশির বিকৃতি আর একটির সঙ্গে আরেকটির সংঘাত, এবং দেখান তাদেরই কথা থেকে। তারা বলেছিল, এ কুরআন দুই জনপদের কোনো বড় মানুষের উপর নাযিল হলো না কেন? জবাব এসেছিল: তারাই কি তোমার রবের রহমত ভাগ করে দেয়? (৪৩:৩১ ও ৪৩:৩২)। তিনি যোগ করেন ১৭:১০০, তারা যদি আল্লাহর রহমতের ভাণ্ডারের মালিক হতো, খরচ হয়ে যাওয়ার ভয়ে আটকে রাখত। আরও আনেন ৪:৫৩, রাজত্বের ভাগ পেলে তারা মানুষকে তিল পরিমাণও দিত না।"
          },
          {
            "en": "From all this, Ibn Kathir concludes, appear the helplessness of the servants and the divergence of their opinions and desires, and that Allah alone is perfect in His attributes, words and acts, His law and His decree, and His ordering of creation. Al-Qurtubi says desires differ and contradict each other; the way of truth is to be followed, and the way of people is to yield to it. As-Sa'di adds that their desires were bound up with injustice and unbelief, while the heavens and the earth stand upright only by truth and justice.",
            "bn": "ইবন কাসীর এ থেকে সিদ্ধান্ত টানেন: এসব দেখায় বান্দাদের অক্ষমতা আর তাদের মত ও খেয়ালখুশির বিভেদ। আরও দেখায়, একমাত্র আল্লাহই পূর্ণ, তাঁর গুণে, কথায় ও কাজে, তাঁর শরীয়ত ও তাকদীরে, আর সৃষ্টির পরিচালনায়। কুরতুবী বলেন, মানুষের কামনা নানা রকম, একটি আরেকটির বিপরীত। সত্যের পথ হলো অনুসৃত হওয়া, আর মানুষের পথ হলো তার কাছে নত হওয়া। সা'দী যোগ করেন, তাদের খেয়ালখুশি জড়িয়ে ছিল জুলুম আর কুফরের সঙ্গে, অথচ আকাশ ও পৃথিবী সোজা দাঁড়িয়ে আছে কেবল সত্য ও ন্যায়ের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Many Wills, One Sky",
          "bn": "বহু ইচ্ছা, এক আকাশ"
        },
        "p": [
          {
            "en": "Two of the tafsirs tie the ruin to the false gods. Al-Qurtubi records the view that the meaning is: if the truth were what they claim, taking other gods beside Allah, those gods would be at odds, some wanting what others did not, the ordering of things would be thrown into confusion, and the heavens and the earth would be ruined. Al-Baghawi, after the reading of al-Farra' and az-Zajjaj, sets beside it 21:22: had there been gods in them other than Allah, both would have been ruined.",
            "bn": "দুটি তাফসীর এই ধ্বংসকে জুড়ে দেয় মিথ্যা উপাস্যদের সঙ্গে। কুরতুবী একটি মত উল্লেখ করেন: তারা যা দাবি করে, অর্থাৎ আল্লাহর সঙ্গে আরও উপাস্য গ্রহণ করা, সেটাই যদি সত্য হতো, তবে সেই উপাস্যরা পরস্পর বিরোধে জড়াত। একজন যা চাইত, আরেকজন তা চাইত না। সবকিছুর বন্দোবস্ত এলোমেলো হয়ে যেত, আর আকাশ ও পৃথিবী ধ্বংস হয়ে যেত। বাগাভী ফাররা ও যাজ্জাজের পাঠটি উল্লেখ করার পর পাশে রাখেন ২১:২২: আকাশ ও পৃথিবীতে যদি আল্লাহ ছাড়া আরও উপাস্য থাকত, দুটোই ধ্বংস হয়ে যেত।"
          },
          {
            "en": "That argument is treated at 21:22 and 23:91, so it is only marked here. What this verse adds is the words wa-man fihinna, and whoever is in them. Al-Qurtubi relays al-Mawardi: the phrase points to those who have reason, the angels of the heavens and the humans and jinn of the earth. Al-Kalbi takes it to mean whatever creation lies between them, which al-Qurtubi notes is also the reading of Ibn Mas'ud: the heavens and the earth and what is between them.",
            "bn": "এ যুক্তির আলোচনা ২১:২২ ও ২৩:৯১ আয়াতে, তাই এখানে শুধু ইঙ্গিত রাখা হলো। এ আয়াত নতুন যা যোগ করে, তা হলো 'ওয়া মান ফীহিন্না', আর এগুলোর ভেতরে যারা আছে। কুরতুবী মাওয়ার্দীর বরাতে বলেন, কথাটি বুদ্ধিসম্পন্নদের দিকে ইশারা করে: আকাশের ফেরেশতা আর পৃথিবীর মানুষ ও জিন। কালবী এর অর্থ নেন, এ দুয়ের মাঝখানে যত সৃষ্টি আছে। কুরতুবী জানান, ইবন মাসউদ (রাঃ)-এর কিরাআতও এমন: আকাশমণ্ডলী, পৃথিবী আর এ দুয়ের মাঝখানে যা আছে।"
          },
          {
            "en": "On the common reading, al-Qurtubi explains, the ruin falls first on those with reason, and the rest follows them, since what lacks reason is managed by those who have it. For the angels, the corruption would be to be made lords though they are under a Lord, worshipped though they are themselves held in servitude. For humans it would take two forms: following desire, which destroys, and worshipping other than Allah, which is unbelief. Everything else would be spoiled only as a consequence.",
            "bn": "অধিকাংশ কারীর পাঠ অনুযায়ী, কুরতুবী বুঝিয়ে বলেন, ধ্বংস প্রথমে নামে বুদ্ধিসম্পন্নদের উপর, বাকি সব তাদের অনুগামী। কারণ যার বুদ্ধি নেই, তার দেখভাল করে বুদ্ধিসম্পন্নরাই। ফেরেশতাদের বেলায় বিকৃতি হতো এই যে, তাঁরা নিজেরা প্রতিপালিত হয়েও তাঁদের রব বানানো হতো, নিজেরা দাসত্বে বাঁধা হয়েও তাঁদের ইবাদত করা হতো। মানুষের বেলায় বিকৃতির দুটি রূপ: খেয়ালখুশির অনুসরণ, যা ধ্বংস ডেকে আনে, আর আল্লাহ ছাড়া অন্যের ইবাদত, যা কুফর। বাকি সবকিছু নষ্ট হতো শুধু তারই ফল হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Reminder, or Their Renown",
          "bn": "তাদের উপদেশ, নাকি তাদের মর্যাদা"
        },
        "p": [
          {
            "en": "Then bal ataynahum bi-dhikrihim: rather, We brought them their dhikr. At-Tabari says the interpreters differed over the word. Some took it as the making plain of the truth to them, through this Qur'an sent down to a man from among them; Ibn Abbas, in a report at-Tabari gives with its chain, said, We made it clear to them. Others said it means their honour, since this Qur'an was an honour for them, coming down to one of their own, and they turned from it. They compared 43:44: it is a dhikr for you and your people.",
            "bn": "তারপর 'বাল আতাইনাহুম বিযিকরিহিম': বরং আমি তাদের কাছে এনেছি তাদের যিকর। তাবারী বলেন, শব্দটির ব্যাখ্যায় আলেমদের মতভেদ আছে। কারও মতে এর অর্থ তাদের সামনে সত্যকে স্পষ্ট করে দেওয়া, তাদেরই একজনের উপর নাযিল হওয়া এই কুরআনের মাধ্যমে। তাবারী সনদসহ ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন: আমি তাদের কাছে স্পষ্ট করে দিয়েছি। অন্যদের মতে এর অর্থ তাদের মর্যাদা। কারণ এ কুরআন তাদের জন্য সম্মান, তা নাযিল হয়েছে তাদেরই একজনের উপর, অথচ তারা তা থেকে মুখ ফিরিয়েছে। তাঁরা এর তুলনা দেন ৪৩:৪৪ দিয়ে: এটি তোমার ও তোমার কওমের জন্য যিকর।"
          },
          {
            "en": "At-Tabari calls the two sayings close in meaning: Allah sent this Qur'an down as a clear account of what His creation needs in their religion, and it is at the same time a dhikr for His Messenger ﷺ and his people, and an honour for them. Al-Qurtubi has three positions. As-Suddi and Sufyan say it is what holds their honour and standing; Qatada, what mentions their reward and punishment; Ibn Abbas, the making plain of the truth and of what they need in religion.",
            "bn": "তাবারীর মতে দুটি কথার অর্থ কাছাকাছি। আল্লাহ এ কুরআন নাযিল করেছেন বান্দাদের দ্বীনের যা কিছু দরকার, তার স্পষ্ট বর্ণনা হিসেবে। সেই সঙ্গে এটি তাঁর রাসূল ﷺ ও তাঁর কওমের জন্য যিকর, তাদের জন্য সম্মান। কুরতুবীর কাছে তিনটি মত পাওয়া যায়। সুদ্দী ও সুফিয়ান বলেন, এর অর্থ যাতে তাদের সম্মান ও মর্যাদা নিহিত। কাতাদা বলেন, যাতে তাদের সওয়াব ও শাস্তির কথা আছে। আর ইবন আব্বাস (রাঃ) বলেন, সত্যের স্পষ্ট বর্ণনা আর দ্বীনের প্রয়োজনীয় বিষয়ের আলোচনা।"
          },
          {
            "en": "Al-Baghawi first glosses the word as what reminds them, then reports Ibn Abbas as saying it is what holds their pride and honour, meaning the Qur'an, and joins it to 21:10, a Book in which is your dhikr, and 43:44. So Ibn Abbas is reported with making plain in at-Tabari and al-Qurtubi, and with honour in al-Baghawi. Al-Muyassar takes honour. Ibn Kathir says only that it is the Qur'an. As-Sa'di holds both: the Qur'an that reminds them of every good, their honour when they stand by it.",
            "bn": "বাগাভী প্রথমে শব্দটির অর্থ করেন, যা তাদের স্মরণ করিয়ে দেয়। তারপর ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, এর অর্থ যাতে তাদের গৌরব ও সম্মান, অর্থাৎ কুরআন। সঙ্গে জুড়ে দেন ২১:১০, এমন কিতাব যাতে তোমাদের যিকর আছে, এবং ৪৩:৪৪। ফলে ইবন আব্বাস (রাঃ)-এর বর্ণনা তাবারী ও কুরতুবীতে স্পষ্ট বর্ণনার অর্থে, আর বাগাভীতে সম্মানের অর্থে। মুয়াসসার সম্মানের অর্থ নেয়। ইবন কাসীর শুধু বলেন, এটি কুরআন। সা'দী দুটোই ধরে রাখেন: সেই কুরআন, যা তাদের সব কল্যাণের কথা মনে করিয়ে দেয়, আর যা আঁকড়ে ধরলে তাদের সম্মান।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning From What Raised Them",
          "bn": "নিজেদের সম্মান থেকেই বিমুখ"
        },
        "p": [
          {
            "en": "The verse ends fa-hum 'an dhikrihim mu'ridun, and from their dhikr they are turning away. The word comes twice and keeps its pronoun both times: their reminder, their honour. Al-Baghawi spells out the second as from their honour. As-Sa'di adds that the Qur'an is what they would take pride in, and by which they would become leaders of people, if they stood by it. What they turned from was no stranger's demand but something of their own that would have raised them.",
            "bn": "আয়াত শেষ হয় 'ফাহুম আন যিকরিহিম মু'রিদূন' দিয়ে: আর নিজেদের যিকর থেকেই তারা মুখ ফিরিয়ে আছে। শব্দটি দুবার এসেছে, আর দুবারই সঙ্গে আছে 'তাদের': তাদের উপদেশ, তাদের সম্মান। বাগাভী দ্বিতীয়টির ব্যাখ্যা করেন, তাদের সম্মান থেকে। সা'দী যোগ করেন, কুরআনকে আঁকড়ে ধরলে তা নিয়েই তারা গর্ব করতে পারত, আর এর মাধ্যমেই তারা হতে পারত মানুষের নেতা। কাজেই যা থেকে তারা মুখ ফিরিয়েছে, তা অচেনা কারও দাবি নয়, বরং তাদেরই এমন জিনিস, যা তাদের উঁচুতে তুলত।"
          },
          {
            "en": "As-Sa'di names the cause as wretchedness on their part and an absence of divine help, and he places the verse beside two others: they forgot Allah, so He forgot them (9:67), and they forgot Allah, so He made them forget themselves (59:19). The Qur'an and the Messenger who brought it, he says, were the greatest blessing Allah sent their way, and they met it with nothing but refusal and turning away. Then he asks: is there any deprivation after this deprivation, and what lies beyond it but the furthest loss?",
            "bn": "সা'দী এর কারণ বলেন তাদের দুর্ভাগ্য আর আল্লাহর তাওফীক না পাওয়া। আয়াতটিকে তিনি রাখেন আরও দুটি আয়াতের পাশে: তারা আল্লাহকে ভুলে গেছে, তাই তিনিও তাদের ভুলে গেছেন (৯:৬৭)। আর: তারা আল্লাহকে ভুলে গেছে, তাই তিনি তাদের নিজেদেরকেই ভুলিয়ে দিয়েছেন (৫৯:১৯)। তাঁর কথায়, কুরআন আর তা যিনি নিয়ে এসেছেন, এ দুটি ছিল আল্লাহর পাঠানো সবচেয়ে বড় নিয়ামত। অথচ তারা এর জবাব দিয়েছে কেবল প্রত্যাখ্যান আর বিমুখতা দিয়ে। তারপর তিনি প্রশ্ন রাখেন: এই বঞ্চনার পরে আর কোনো বঞ্চনা আছে কি? এর পেছনে চরম ক্ষতি ছাড়া আর কী থাকতে পারে?"
          }
        ]
      },
      {
        "h": {
          "en": "When the Wish Meets the Measure",
          "bn": "চাওয়া যখন মাপকাঠির মুখোমুখি"
        },
        "p": [
          {
            "en": "A plain word on scope. In its setting the verse speaks of those who rejected the Prophet ﷺ and the Qur'an he brought; at-Tabari calls them these polytheists. It describes what the text describes, and licenses nothing against any living person or community. The tafsirs read it as truth set against desire, not as a verdict on any modern group or system. None of the fetched tafsirs attaches a hadith to this verse.",
            "bn": "পরিসর নিয়ে একটা সোজা কথা। প্রসঙ্গ অনুযায়ী আয়াতটি তাদের কথা বলছে, যারা নবী ﷺ আর তাঁর আনা কুরআনকে প্রত্যাখ্যান করেছিল। তাবারী তাদের বলেন 'এই মুশরিকরা'। আয়াতটি যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে। বর্তমানের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। তাফসীরগুলো একে পড়ে খেয়ালখুশির মুখোমুখি সত্য হিসেবে, আজকের কোনো দল বা ব্যবস্থার উপর রায় হিসেবে নয়। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেয়নি।"
          },
          {
            "en": "What remains is a test for any heart. When a ruling, a verse, or a plain duty cuts against what I want, the verse tells me where the fault lies: in the wish, not the truth. Ibn Kathir's point is that only Allah is perfect in His law and decree, while human desires are many and at odds, often within one person. At-Tabari's is that wanting cannot see outcomes. Both ask the same of the reader: let the measure stay where it is, and bring the wish to it.",
            "bn": "যা বাকি থাকে, তা যেকোনো অন্তরের পরীক্ষা। কোনো বিধান, কোনো আয়াত বা কোনো স্পষ্ট দায়িত্ব যখন আমার চাওয়ার উল্টো দিকে যায়, আয়াতটি বলে দেয় দোষ কোথায়: চাওয়ায়, সত্যে নয়। ইবন কাসীরের কথা হলো, শরীয়ত ও তাকদীরে পূর্ণ কেবল আল্লাহ। মানুষের কামনা অনেক রকম, পরস্পরবিরোধী, অনেক সময় একই মানুষের ভেতরেই। তাবারীর কথা হলো, চাওয়া পরিণাম দেখতে পায় না। দুটি কথাই পাঠকের কাছে একই জিনিস চায়: মাপকাঠি যেখানে আছে সেখানেই থাকুক, চাওয়াকে নিয়ে যান তার কাছে।"
          },
          {
            "en": "The second half turns the same test toward the Qur'an itself. If dhikr means reminder, it is a voice that keeps naming what I would rather not hear. If it means honour, it is the thing that would raise me, and I have been treating it as a weight. As-Sa'di's condition is the key: it is their honour when they stand by it. The verse asks for more than acceptance: that the gift be held, read and acted on.",
            "bn": "আয়াতের দ্বিতীয় ভাগ একই পরীক্ষা ফিরিয়ে আনে কুরআনের দিকে। যিকর যদি হয় উপদেশ, তবে কুরআন এমন এক কণ্ঠ, যা বারবার সে কথাই মনে করিয়ে দেয়, যা আমি শুনতে চাই না। আর যিকর যদি হয় সম্মান, তবে এ সেই জিনিস, যা আমাকে উঁচুতে তুলত, অথচ আমি একে বোঝা ভেবে বয়ে বেড়াচ্ছি। সা'দীর শর্তটাই এখানে আসল কথা: আঁকড়ে ধরলে তবেই তা সম্মান। আয়াতটি শুধু মেনে নেওয়ার চেয়ে বেশি চায়: উপহারটিকে ধরে রাখা, পড়া আর তার উপর আমল করা।"
          }
        ]
      }
    ]
  },
  "23:75": {
    "sections": [
      {
        "h": {
          "en": "When Relief Changes Nothing",
          "bn": "স্বস্তি যখন কিছুই বদলায় না"
        },
        "p": [
          {
            "en": "The verse makes a claim that stops the reader: wa-law rahimnahum wa-kashafna ma bihim min durrin la-lajju fi tughyanihim yaʿmahun — even if We gave them mercy and removed the affliction that lay upon them, they would still persist in their transgression, wandering blindly. It is phrased as a supposition that God Himself answers. Grant them the very relief they crave, lift the weight they are groaning under, and the outcome does not change. They return to exactly what they were. The verse is not describing a people who lack a reason to believe; it is describing a people who would not believe even after every excuse had been removed.",
            "bn": "আয়াতটি এমন এক দাবি রাখে, যা পড়তে গিয়ে থমকে যেতে হয়: ওয়া লাও রাহিমনাহুম ওয়া কাশাফনা মা বিহিম মিন দুররিন লালাজ্জু ফী তুগইয়ানিহিম ইয়া'মাহূন — আমি যদি তাদের প্রতি দয়া করতাম আর তাদের উপর চেপে থাকা দুঃখ-দুর্দশা তুলে নিতাম, তবুও তারা তাদের অবাধ্যতায় অন্ধের মতো হাতড়ে বেড়াত। কথাটা বলা হয়েছে এক অনুমান হিসেবে, যার জবাব আল্লাহ নিজেই দিচ্ছেন। তারা যে স্বস্তি চায় সেটাই দিন, যে বোঝা তাদের কুঁকড়ে রেখেছে তা সরিয়ে নিন, ফল বদলায় না। তারা ঠিক আগের জায়গাতেই ফিরে যায়। আয়াতটি এমন লোকের কথা বলছে না যাদের বিশ্বাস করার কোনো কারণ নেই। বলছে এমন লোকের কথা, সব অজুহাত সরিয়ে দিলেও যারা বিশ্বাস করত না।"
          },
          {
            "en": "Ibn Kathir reads this as a report of their sheer hardness in disbelief. He writes that even if God relieved their ailments and made them understand the Qur'an, they would not submit to it; they would carry on in their disbelief, their obstinacy and their transgression. Notice the two things he pairs: relief from suffering and a clear grasp of the message. Both are granted inside the supposition, and both come to nothing. The obstacle, on his reading, was never in the circumstances and never in the evidence. It sat somewhere that neither the easing of a hardship nor the plainest argument could reach.",
            "bn": "ইবন কাসীর একে দেখেন তাদের কুফরে জমে যাওয়া কঠিনতার বর্ণনা হিসেবে। তিনি লেখেন, আল্লাহ যদি তাদের রোগব্যাধি সারিয়ে দিতেন আর কুরআন তাদের বুঝিয়েও দিতেন, তবুও তারা এর কাছে মাথা নত করত না। তারা তাদের কুফর, একগুঁয়েমি আর অবাধ্যতায় চলতেই থাকত। খেয়াল করুন তিনি কোন দুটি জিনিস পাশাপাশি রাখছেন: কষ্ট থেকে মুক্তি, আর বার্তাটা পরিষ্কার বুঝে ফেলা। অনুমানের ভেতরে দুটোই দেওয়া হলো, আর দুটোই কোনো কাজে এল না। তাঁর পড়া অনুযায়ী বাধাটা কখনো পরিস্থিতিতে ছিল না, প্রমাণেও ছিল না। সেটা ছিল এমন এক জায়গায়, কষ্ট লাঘব করা বা সবচেয়ে স্পষ্ট যুক্তিও যেখানে পৌঁছায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "After the Excuses Run Out",
          "bn": "অজুহাত ফুরিয়ে গেলে"
        },
        "p": [
          {
            "en": "The line arrives at the end of a long argument. The surah has just said that those who do not believe in the Hereafter are deviating from the straight path (23:74), after asking whether the deniers failed to recognise their own Messenger, whether they call him mad, whether he asks them for a wage (23:69 to 23:73). Each question strips away a possible reason for their refusal. When the reasons are gone, this verse names what is left. It is not ignorance and not a fee they resent; it is a settled turning-away that no favour would reverse.",
            "bn": "কথাটা আসে এক দীর্ঘ যুক্তির শেষে। সূরাটি এইমাত্র বলেছে, যারা আখিরাতে বিশ্বাস করে না তারা সরল পথ থেকে সরে গেছে (২৩:৭৪)। তার আগে প্রশ্ন তোলা হয়েছে: অস্বীকারকারীরা কি নিজেদের রাসূলকে চিনতে পারেনি? তারা কি তাঁকে পাগল বলে? তিনি কি তাদের কাছে কোনো পারিশ্রমিক চান? (২৩:৬৯ থেকে ২৩:৭৩)। প্রতিটি প্রশ্ন তাদের অস্বীকারের একেকটা সম্ভাব্য কারণ সরিয়ে দেয়। কারণগুলো শেষ হয়ে গেলে কী বাকি থাকে, এ আয়াত তা বলে দেয়। সেটা অজ্ঞতা নয়, পারিশ্রমিক দেওয়ার বিরক্তিও নয়। সেটা মনের গভীরে বসে যাওয়া মুখ ফিরিয়ে নেওয়া, কোনো অনুগ্রহই যা বদলাত না।"
          },
          {
            "en": "What follows sharpens the point rather than softening it. In the next lines God says He had already gripped them with suffering, yet they neither yielded to their Lord nor humbled themselves (23:76), and that a door of severe punishment still lay ahead (23:77). So this verse sits between two statements about hardship: the affliction already sent, and the punishment still to come. Its work is to explain why neither the mercy of relief nor the shock of pain moves them. The passage is diagnosing a condition, not merely recording a complaint.",
            "bn": "এরপর যা আসে, তা কথাটাকে নরম না করে বরং আরও ধারালো করে। পরের আয়াতগুলোয় আল্লাহ বলছেন, তিনি তো তাদের শাস্তি দিয়ে পাকড়াও করেছিলেন, তবুও তারা তাদের রবের কাছে নত হয়নি, কাকুতি-মিনতিও করেনি (২৩:৭৬), আর সামনে কঠিন শাস্তির দরজা এখনো খোলা বাকি (২৩:৭৭)। তাই এ আয়াত বসে আছে কষ্ট নিয়ে বলা দুই কথার মাঝখানে: আগে পাঠানো বিপদ, আর সামনে আসতে থাকা শাস্তি। এর কাজ হলো বুঝিয়ে দেওয়া, স্বস্তির দয়া বা যন্ত্রণার ধাক্কা, কোনোটাই কেন তাদের নাড়ায় না। আয়াতগুলো একটা রোগ ধরিয়ে দিচ্ছে, নিছক নালিশ লিখে রাখছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Naming the Affliction",
          "bn": "দুর্দশার পরিচয়"
        },
        "p": [
          {
            "en": "The mufassirun who comment on this line are specific about what the affliction (durr) was. At-Tabari glosses it as the drought and dearth, the distress of hunger and emaciation, that had lain upon them. He cites Ibn Jurayj, who reduces it to a single word: hunger. Al-Baghawi says drought and barrenness. Al-Muyassar keeps the same pairing, drought and hunger. On this reading the mercy in the verse is an entirely worldly one — rain after a dry season, food after want — and the point is that filling an empty stomach would never fill the emptiness that actually mattered.",
            "bn": "এ আয়াতের তাফসীরকারেরা স্পষ্ট করেই বলেছেন, দুর্দশা (দুর্র) বলতে কী বোঝানো হয়েছে। তাবারীর ব্যাখ্যায় এটা সেই খরা আর দুর্ভিক্ষ, ক্ষুধা আর শরীর শুকিয়ে যাওয়ার কষ্ট, যা তাদের উপর চেপে বসেছিল। তিনি ইবন জুরাইজের কথা আনেন, যিনি পুরোটা এক শব্দে বলে দেন: ক্ষুধা। বাগাভী বলেন খরা আর অজন্মা। মুয়াসসারেও সেই একই জোড়া: খরা আর ক্ষুধা। এ ব্যাখ্যায় আয়াতের রহমত পুরোপুরি দুনিয়ার রহমত: শুকনো মৌসুমের পর বৃষ্টি, অভাবের পর খাবার। আর আসল কথা হলো, খালি পেট ভরলেও যে শূন্যতাটা সত্যিই জরুরি ছিল, তা কখনো ভরত না।"
          },
          {
            "en": "Al-Qurtubi records this same worldly reading, again on the authority of Ibn Jurayj: the mercy is relief in this life from drought and hunger, and to persist is to carry on in transgression, in misguidance, and in the overstepping of every limit. But he opens with a second possibility. On it the supposition is not about the present life at all; it is as if they were returned to the world and not entered into the Fire and tested afresh, and even then they would persist. The two readings differ over what is being supposed, yet they arrive at a single verdict.",
            "bn": "কুরতুবীও দুনিয়াবি এই ব্যাখ্যাটা উল্লেখ করেছেন, এবারও ইবন জুরাইজের সূত্রে: রহমত মানে এ জীবনেই খরা আর ক্ষুধা থেকে মুক্তি, আর 'লেগে থাকা' মানে অবাধ্যতায়, গোমরাহিতে আর সব সীমা ছাড়িয়ে যাওয়ায় চলতেই থাকা। তবে তিনি শুরু করেন আরেকটা সম্ভাবনা দিয়ে। সে ব্যাখ্যায় অনুমানটা এ জীবন নিয়েই নয়। ধরা যাক তাদের দুনিয়ায় ফিরিয়ে দেওয়া হলো, জাহান্নামে ঢোকানো হলো না, নতুন করে পরীক্ষা নেওয়া হলো; তবুও তারা লেগেই থাকত। কী ধরে নেওয়া হচ্ছে, তা নিয়ে দুই ব্যাখ্যা আলাদা, কিন্তু রায় দুটোরই এক।"
          },
          {
            "en": "It is worth being careful here. In the passages consulted for this verse, these commentators identify the affliction as drought and hunger; they do not, in these lines, tie it to one dated episode or a named year. As-Suddi, quoted by al-Qurtubi, glosses the transgression they persist in simply as their disobedience. The affliction is left broad, and that breadth is deliberate. Whatever the hardship a person is finally relieved of, the verse says the relief by itself would not have turned a heart that had already made up its mind.",
            "bn": "এখানে একটু সাবধান থাকা ভালো। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, সেখানে ব্যাখ্যাকারেরা দুর্দশা বলতে খরা আর ক্ষুধাই বুঝিয়েছেন। এ অংশে তাঁরা একে তারিখ-জানা কোনো ঘটনা বা নির্দিষ্ট কোনো সালের সঙ্গে জোড়েননি। কুরতুবী সুদ্দীর যে কথা এনেছেন, তাতে তারা যে অবাধ্যতায় লেগে থাকে, তার অর্থ সোজা: তাদের নাফরমানি। দুর্দশাটাকে খোলা রাখা হয়েছে, আর সেটা ইচ্ছা করেই। মানুষ শেষমেশ যে কষ্ট থেকেই রেহাই পাক, আয়াত বলছে, শুধু সেই রেহাই এমন মনকে ফেরাত না, যে আগেই সিদ্ধান্ত নিয়ে বসে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "To Plunge On, To Grope",
          "bn": "লেগে থাকা, হাতড়ে বেড়ানো"
        },
        "p": [
          {
            "en": "Two words carry the weight of the verdict. The first is la-lajju, which the commentators gloss as tamadaw: they went right on, they kept at it without stopping. Al-Baghawi adds a telling clause — and they did not desist from it. This is the sense of lajaj: not a single slip but a stubborn holding to a course, a refusal to let go of it once begun. At-Tabari renders the phrase in their transgression as in their insolence and their boldness against their Lord, so the persistence is not aimless. It is defiance aimed upward, kept up on purpose.",
            "bn": "রায়ের পুরো ভার দুটো শব্দের উপর। প্রথমটা 'লালাজ্জু'। ব্যাখ্যাকারেরা এর অর্থ করেন 'তামাদাও': তারা চলতেই থাকল, না থেমে লেগে রইল। বাগাভী এর সঙ্গে একটা অর্থবহ কথা জোড়েন: আর তারা তা থেকে সরে এল না। লাজাজের অর্থ এটাই। একবারের পদস্খলন নয়, বরং জেদ করে একটা পথ আঁকড়ে থাকা, একবার শুরু করলে আর না ছাড়া। 'তাদের অবাধ্যতায়' কথাটার অর্থ তাবারী করেন: তাদের ঔদ্ধত্যে, তাদের রবের বিরুদ্ধে তাদের ধৃষ্টতায়। তাই এ লেগে থাকা উদ্দেশ্যহীন নয়। এ অবাধ্যতার তাক উপরের দিকে, আর একে টিকিয়ে রাখা হয় জেনেবুঝে।"
          },
          {
            "en": "The second word is yaʿmahun, and the commentators reach for near-synonyms to catch it. At-Tabari, and al-Aʿmash after him, gloss it as yataraddadun — they go to and fro. Ibn Jurayj has them waver and stumble about; al-Muyassar, bewildered and floundering. As-Sadi pictures them roaming inside their disbelief, lost and hesitating. Put together, ʿamah is not confident wickedness marching forward. It is a groping in the dark, movement without sight, a person who has lost the way and keeps circling the same ground. Persistence and blindness are named in one breath: they push on, and they cannot see.",
            "bn": "দ্বিতীয় শব্দ 'ইয়া'মাহূন'। এর অর্থ ধরতে ব্যাখ্যাকারেরা কাছাকাছি নানা শব্দ আনেন। তাবারী, আর তাঁর পরে আ'মাশ, অর্থ করেন 'ইয়াতারাদ্দাদূন': তারা এদিক-ওদিক ঘুরে বেড়ায়। ইবন জুরাইজের বর্ণনায় তারা টলমল করে, হোঁচট খেয়ে ঘোরে; মুয়াসসারে তারা দিশেহারা, এলোমেলো। সাদীর ছবিতে তারা নিজেদের কুফরের ভেতরেই ঘুরপাক খায়, পথ হারিয়ে, দ্বিধায় পড়ে। সব মিলিয়ে 'আমাহ' মানে আত্মবিশ্বাসী পাপীর বুক ফুলিয়ে এগোনো নয়। এ হলো অন্ধকারে হাতড়ানো, চোখ ছাড়া চলা, পথ হারিয়ে একই জায়গায় বারবার চক্কর কাটা। লেগে থাকা আর অন্ধত্বের কথা আসে একসঙ্গে: তারা ঠেলে এগোয়, অথচ কিছুই দেখতে পায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Will Already Decided",
          "bn": "যে ইচ্ছা আগেই সিদ্ধান্ত নিয়ে বসেছে"
        },
        "p": [
          {
            "en": "Ibn Kathir places the verse in a precise category. This kind of statement, he says, belongs to God's knowledge of what will not happen, and of how it would happen if it did. God is not reporting an experiment He ran. He is telling us the outcome of a case that never occurs, and He knows it as surely as He knows what does occur. Ibn Kathir seals the point with a saying of Ad-Dahhak from Ibn Abbas: everything that carries the word law — if — is something that will never be. The supposition is real; the event is not.",
            "bn": "ইবন কাসীর আয়াতটিকে একটা নির্দিষ্ট শ্রেণিতে রাখেন। তিনি বলেন, এ ধরনের কথা আল্লাহর এমন জ্ঞানের অংশ, যা না-ঘটা বিষয় নিয়ে: কী ঘটবে না, আর ঘটলে কেমন করে ঘটত। আল্লাহ কোনো পরীক্ষা চালিয়ে তার ফল জানাচ্ছেন না। তিনি এমন এক ঘটনার পরিণতি বলছেন, যা কখনো ঘটে না। আর যা ঘটে, তা যেমন নিশ্চিতভাবে জানেন, এটাও ঠিক তেমনি জানেন। ইবন কাসীর কথাটা পাকা করেন দাহহাকের সূত্রে ইবন আব্বাসের একটি উক্তি দিয়ে: যে কথায় 'লাও' অর্থাৎ 'যদি' আছে, তা এমন কিছু, যা কখনো হবে না। অনুমানটা সত্যি, ঘটনাটা নয়।"
          },
          {
            "en": "This is where the verse turns from a report about them into a lesson about the human heart. If neither relief nor understanding would have moved them, then the deciding factor was never on the outside. Give the argument its full force: they were not short of mercy, not short of evidence, not short of a Messenger they already knew to be honest. What they were short of was any willingness to yield. The condition the verse diagnoses is a will that has settled on rebellion, and a settled will is not reached by adding more of what it has already refused.",
            "bn": "এখানে এসে আয়াতটি তাদের নিয়ে খবর দেওয়া থেকে মানুষের মন নিয়ে শিক্ষায় মোড় নেয়। রেহাই বা বুঝ, কোনোটাই যদি তাদের না টলাত, তবে আসল নির্ণায়ক কখনোই বাইরে ছিল না। যুক্তিটা পুরো জোর দিয়ে ভাবুন: তাদের রহমতের অভাব ছিল না, প্রমাণের অভাব ছিল না, এমন রাসূলেরও অভাব ছিল না, যাঁকে তারা আগে থেকেই সৎ বলে জানত। তাদের অভাব ছিল কেবল মাথা নোয়ানোর ইচ্ছার। আয়াত যে রোগ ধরিয়ে দেয়, তা হলো নাফরমানির উপর স্থির হয়ে যাওয়া ইচ্ছা। আর ইচ্ছা একবার স্থির হয়ে গেলে, যা সে আগেই ফিরিয়ে দিয়েছে, তা আরও বাড়িয়ে দিলেও তার নাগাল মেলে না।"
          },
          {
            "en": "It matters that this is stated as God's knowledge and not as a sentence forcing their hand. The mercy would not have worked because of them, not because it was too small. As-Suddi glosses their transgression as plain disobedience, a thing they themselves do. To read the line as though God withheld a cure that would have healed them turns it upside down. The cure was offered inside the supposition itself, and refused inside it too. The lock was on their side of the door.",
            "bn": "খেয়াল রাখা জরুরি, কথাটা এসেছে আল্লাহর জ্ঞান হিসেবে, তাদের হাত-পা বেঁধে দেওয়া কোনো ফরমান হিসেবে নয়। রহমত কাজ করত না তাদের নিজেদের কারণে, রহমত কম ছিল বলে নয়। সুদ্দী তাদের অবাধ্যতার অর্থ করেন সোজা নাফরমানি, যা তারা নিজেরাই করে। কেউ যদি ভাবে, আল্লাহ এমন এক ওষুধ আটকে রেখেছিলেন যা তাদের সারিয়ে দিত, তবে সে আয়াতটাকে উল্টো পড়ল। ওষুধটা দেওয়া হয়েছিল অনুমানের ভেতরেই, আর ফিরিয়েও দেওয়া হয়েছিল সেখানেই। দরজার খিলটা ছিল তাদের দিকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Prayer That Fades",
          "bn": "মিলিয়ে যাওয়া দোয়া"
        },
        "p": [
          {
            "en": "As-Sadi draws out the psychology the verse assumes. He explains it as a statement of how intense their rebellion and obstinacy are. When affliction strikes such people, he says, they call upon God to lift it so that they may believe, or He tests them with it precisely so that they will return to Him. And then, when He lifts the affliction, they persist — they carry straight on in their transgression, roaming inside their disbelief, bewildered and wavering. The prayer was real while the pain lasted. It simply did not outlast the relief.",
            "bn": "আয়াতের পেছনে মানুষের মনের যে ছবিটা আছে, সাদী তা খুলে দেখান। তাঁর মতে আয়াতটি জানিয়ে দেয়, তাদের বিদ্রোহ আর একগুঁয়েমি কত তীব্র। তিনি বলেন, এমন লোকের উপর দুর্দশা নামলে তারা আল্লাহকে ডাকে, যেন তিনি তা তুলে নেন আর তারা ঈমান আনে; কিংবা আল্লাহ তাদের সেই দুর্দশা দিয়ে পরীক্ষা করেন ঠিক এজন্যই, যেন তারা তাঁর দিকে ফেরে। তারপর তিনি যখন দুর্দশা তুলে নেন, তারা লেগেই থাকে। সোজা নিজেদের অবাধ্যতায় চলতে থাকে, কুফরের ভেতরে ঘুরপাক খায়, দিশেহারা আর দোদুল্যমান। কষ্ট যতক্ষণ ছিল, দোয়াটা ছিল খাঁটি। শুধু স্বস্তি আসার পর সেটা আর টিকল না।"
          },
          {
            "en": "As-Sadi anchors this in another Qur'anic scene: the state of such people aboard a ship. In the storm they call on God alone, making their religion sincerely His and forgetting whatever they set beside Him; then, once He brings them safely to land, they go back to wronging the earth with the very things they had dropped. That is the pattern the verse holds up, and it is where the mirror turns. The danger it names is not only theirs. Do I reach for God chiefly when cornered, pray hardest when the news is bad, then let it all loosen once the pressure lifts?",
            "bn": "সাদী এ কথা মিলিয়ে দেখান কুরআনের আরেকটি দৃশ্যের সঙ্গে: জাহাজে চড়া এমন লোকদের অবস্থা। ঝড়ের মধ্যে তারা কেবল আল্লাহকেই ডাকে, দ্বীনকে খাঁটিভাবে তাঁর জন্যই করে নেয়, তাঁর সঙ্গে যাদের শরিক করত তাদের ভুলে যায়। তারপর তিনি যখন তাদের নিরাপদে ডাঙায় পৌঁছে দেন, যা তারা ছেড়ে দিয়েছিল ঠিক তা নিয়েই আবার জমিনে জুলুম করতে ফিরে যায়। আয়াত এই ধাঁচটাই সামনে ধরে, আর এখানে এসে আয়নাটা ঘুরে যায়। যে বিপদের কথা আয়াত বলছে, তা কেবল তাদের নয়। আমি কি মূলত কোণঠাসা হলেই আল্লাহর দিকে হাত বাড়াই, খারাপ খবর এলেই সবচেয়ে বেশি দোয়া করি, আর চাপ সরে গেলেই সব ঢিলে করে দিই?"
          }
        ]
      },
      {
        "h": {
          "en": "What the Qur'an Answers With",
          "bn": "কুরআনের জবাব"
        },
        "p": [
          {
            "en": "Ibn Kathir does not leave the claim alone; he sets two verses beside it. The first: had God known any good in them He would have made them hear, and even had He made them hear they would have turned away in aversion (8:23). The second: if you could see them halted over the Fire, wishing to be returned so as not to deny their Lord's signs and to be believers — yet if they were returned they would go back to the very thing they were forbidden (6:27 to 6:29). Both verses say the counterfactual out loud: even a second chance would end where the first did.",
            "bn": "ইবন কাসীর কথাটাকে একা ছেড়ে দেন না; এর পাশে তিনি আরও দুটি আয়াত রাখেন। প্রথমটি: আল্লাহ যদি তাদের মধ্যে কোনো কল্যাণ জানতেন, তবে তাদের শুনিয়ে দিতেন, আর শুনিয়ে দিলেও তারা মুখ ফিরিয়ে সরে যেত (৮:২৩)। দ্বিতীয়টি: তুমি যদি দেখতে, যখন তাদের আগুনের সামনে দাঁড় করানো হবে! তারা বলবে, হায়, যদি আমাদের ফিরিয়ে দেওয়া হতো, তবে আমরা রবের নিদর্শন অস্বীকার করতাম না, মুমিনদের দলে থাকতাম। অথচ ফিরিয়ে দেওয়া হলেও তাদের যা থেকে নিষেধ করা হয়েছিল, তারা আবার তা-ই করত (৬:২৭ থেকে ৬:২৯)। দুটি আয়াতই 'যদি হতো' কথাটা খোলাখুলি বলে দেয়: দ্বিতীয় সুযোগও শেষ হতো সেখানেই, যেখানে প্রথমটা হয়েছিল।"
          },
          {
            "en": "That returning is the same case al-Qurtubi raised earlier, and these parallels tie the two readings together. It is worth being plain about the sources. The commentators consulted for this verse build the point entirely from the Qur'an — this line read against its neighbours and against verses like these. In these passages they attach no prophetic narration to 23:75, and none should be manufactured to fill the slot. The weight the verse carries, it carries on the Qur'an's own testimony, and that is authority enough.",
            "bn": "এই ফিরিয়ে দেওয়ার কথাই কুরতুবী আগে তুলেছিলেন, আর এ আয়াতগুলো দুই ব্যাখ্যাকে এক সুতোয় বাঁধে। সূত্রের ব্যাপারে এখানে সোজাসুজি বলা ভালো। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তাঁরা পুরো কথাটা দাঁড় করান কুরআন দিয়েই: আশপাশের আয়াত আর এ ধরনের আয়াতের পাশে রেখে এ আয়াত পড়ে। এসব লেখায় তাঁরা ২৩:৭৫-এর সঙ্গে নবী ﷺ-এর কোনো হাদিস জোড়েন না, আর ফাঁক ভরাতে কিছু বানিয়ে জোড়াও উচিত নয়। আয়াতের কথার যে ওজন, তা দাঁড়িয়ে আছে কুরআনের নিজের সাক্ষ্যের উপর, আর সেটাই যথেষ্ট দলিল।"
          }
        ]
      },
      {
        "h": {
          "en": "This Names No One Living",
          "bn": "এখানে কোনো জীবিত মানুষের নাম নেই"
        },
        "p": [
          {
            "en": "One thing must be said plainly. This verse speaks of a group whose will had set itself against their Lord, and it licenses nothing against any living person or community. It is not a tool for declaring someone beyond hope, not a verdict to hang on a relative who prays only in a crisis, not grounds to write off a neighbour, a people or a faith. The verse names a condition of the heart that God alone sees in full. No reader is given the sight to pin it on another.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। এ আয়াত এমন এক দলের কথা বলে, যাদের ইচ্ছা তাদের রবের বিরুদ্ধে পাকা হয়ে গিয়েছিল। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কাউকে 'আশার বাইরে' ঘোষণা করার হাতিয়ার এটা নয়। যে আত্মীয় কেবল বিপদে পড়লে দোয়া করে, তার ঘাড়ে চাপানোর রায়ও নয়। কোনো প্রতিবেশী, জাতি বা ধর্মকে বাতিল করে দেওয়ার অজুহাতও নয়। আয়াত মনের এমন এক অবস্থার কথা বলে, যা পুরোপুরি কেবল আল্লাহই দেখেন। কোনো পাঠককে এমন চোখ দেওয়া হয়নি যে সে তা অন্যের গায়ে সেঁটে দেবে।"
          },
          {
            "en": "So the honest use of the verse runs inward. If the deciding thing is the will and not the weather, then the will is what a person guards. Keep the turning to God alive when nothing is forcing it. Let an answered prayer, a lifted worry, a good result become a reason to draw nearer rather than a signal to relax. Make gratitude a form of remembrance, not only distress. And take one quiet comfort: the verse describes those who chose their transgression, and the very fear of finding this pattern in oneself is a sign the heart has not gone blind.",
            "bn": "তাই আয়াতটির সৎ ব্যবহার হলো নিজের দিকে তাকানো। আসল নির্ণায়ক যদি হয় ইচ্ছা, আবহাওয়া নয়, তবে মানুষকে পাহারা দিতে হবে নিজের ইচ্ছাকেই। কোনো চাপ না থাকলেও আল্লাহর দিকে ফেরাটা জীবিত রাখুন। দোয়া কবুল হলে, দুশ্চিন্তা সরে গেলে, ভালো ফল এলে সেটা যেন হয় আরও কাছে যাওয়ার কারণ, ঢিল দেওয়ার সংকেত নয়। শুধু বিপদকে নয়, শুকরিয়াকেও জিকিরের একটা রূপ বানান। আর একটুখানি সান্ত্বনাও নিন: আয়াত বলছে তাদের কথা, যারা নিজেরাই অবাধ্যতা বেছে নিয়েছিল। নিজের মধ্যে এ ধাঁচ খুঁজে পাওয়ার ভয়টুকুই লক্ষণ যে মনটা এখনো অন্ধ হয়ে যায়নি।"
          }
        ]
      }
    ]
  },
  "23:78": {
    "sections": [
      {
        "h": {
          "en": "The Gift Named Three Times",
          "bn": "তিনবার গোনা নিয়ামত"
        },
        "p": [
          {
            "en": "The verse arrives at a hard moment in the surah. Just before it, a door of severe punishment has been opened and those inside are left in despair (23:77). Then the tone turns completely. Ibn Kathir reads this turn as a deliberate reminder of Allah's blessings and His immense power: after the warning, He mentions what He has given His servants — hearing, sight, and hearts through which they come to know things and draw lessons from the signs around them. The three gifts are set down right where a person might have expected only threat.",
            "bn": "আয়াতটি আসে সূরার এক কঠিন মুহূর্তে। ঠিক আগের আয়াতে কঠিন শাস্তির এক দরজা খুলে দেওয়া হয়েছে, আর ভেতরের লোকেরা হতাশায় ডুবে আছে (২৩:৭৭)। তারপর সুর পুরো বদলে যায়। ইবন কাসীরের মতে এই মোড়টা ইচ্ছা করেই আনা হয়েছে, আল্লাহর নিয়ামত আর তাঁর বিশাল কুদরত মনে করিয়ে দিতে। সতর্কবাণীর পর আল্লাহ বলেন, তিনি তাঁর বান্দাদের কী দিয়েছেন: কান, চোখ আর অন্তর, যা দিয়ে তারা সবকিছু চেনে আর চারপাশের নিদর্শন থেকে শিক্ষা নেয়। যেখানে মানুষ শুধু হুমকিই আশা করত, ঠিক সেখানেই বসানো হলো এই তিনটি নিয়ামত।"
          },
          {
            "en": "He produced for you the hearing and the sight and the hearts. As-Sa'di stops on why the gifts are named at all: they are favours that call the one who has them toward gratitude and toward fulfilling the right owed for them. A gift can be received as pleasure and forgotten, or received as a claim. The verse frames these three as a claim. They were not made to sit idle; each was made for a task, and naming them together is a way of asking what the tasks have come to.",
            "bn": "তিনিই তোমাদের জন্য বানিয়েছেন কান, চোখ আর অন্তর। নিয়ামতগুলোর নাম আলাদা করে নেওয়া হলো কেন, সাদী এ প্রশ্নে থামেন। তাঁর উত্তর: এগুলো এমন অনুগ্রহ, যা পাওয়া মানুষকে শুকরিয়ার দিকে ডাকে, এগুলোর হক আদায়ের দিকে ডাকে। নিয়ামতকে নেওয়া যায় নিছক মজা হিসেবে, তারপর ভুলে যাওয়া যায়। আবার নেওয়া যায় একটা দায় হিসেবে। আয়াত এই তিনটিকে দায় হিসেবেই সামনে রাখে। এগুলো অলস পড়ে থাকার জন্য বানানো হয়নি। প্রতিটির একটা কাজ আছে, আর একসঙ্গে তিনটির নাম নেওয়া মানে যেন জিজ্ঞেস করা: সেই কাজগুলোর কী হলো?"
          }
        ]
      },
      {
        "h": {
          "en": "Hearing Placed First",
          "bn": "কান কেন আগে"
        },
        "p": [
          {
            "en": "The list opens with hearing. Al-Muyassar glosses it simply: the hearing was produced so that you may perceive the things that are heard. As-Sa'di adds where the benefit lands — you grasp with it what serves you in your religion and your worldly life. Of the three, hearing is the faculty by which a person first receives revelation, since the Qur'an reaches most people as recitation before it is anything else. To be given a working ear is, in this surah, to be given the very means of receiving the message.",
            "bn": "তালিকা শুরু হয় শোনা দিয়ে। মুয়াসসারের ব্যাখ্যা সাদামাটা: শোনার শক্তি দেওয়া হয়েছে, যাতে তোমরা শোনার মতো জিনিস বুঝতে পার। লাভটা কোথায় গিয়ে পৌঁছায়, সাদী তা যোগ করেন: এ দিয়ে তোমরা বুঝে নাও, কোনটা তোমাদের দ্বীন আর দুনিয়ার কাজে লাগে। তিনটির মধ্যে শোনাই সেই শক্তি, যা দিয়ে মানুষ প্রথম ওহি গ্রহণ করে, কারণ কুরআন বেশির ভাগ মানুষের কাছে প্রথমে পৌঁছায় তিলাওয়াত হয়ে। এই সূরার আলোয়, সচল একটা কান পাওয়া মানে বার্তা গ্রহণের আসল মাধ্যমটাই পাওয়া।"
          },
          {
            "en": "That makes an earlier line in the same surah cut sharply. Allah had said to these people, My verses had already been recited to you, but you were turning back on your heels (23:66), in arrogance, speaking evil by night (23:67). The ear was there and working; the recitation reached it; and they turned their backs. So when the verse now reminds them that He is the One who produced their hearing, it is naming the exact instrument they refused to use for its purpose. The gift and the refusal are set against each other.",
            "bn": "এতে এই সূরারই আগের একটা আয়াত তীক্ষ্ণ হয়ে বাজে। এদের উদ্দেশে আল্লাহ বলেছিলেন: আমার আয়াত তো তোমাদের পড়ে শোনানো হতো, কিন্তু তোমরা উল্টো পায়ে পিছু হটতে (২৩:৬৬), অহংকার করে, রাতের বেলা আজেবাজে কথা বলতে (২৩:৬৭)। কান ছিল, ঠিকঠাক কাজও করছিল; তিলাওয়াত সে কানে পৌঁছেছিল; তবু এরা পিঠ ফিরিয়েছিল। তাই আয়াত যখন এখন মনে করিয়ে দেয় যে তিনিই এদের শোনার শক্তি বানিয়েছেন, তখন ঠিক সেই হাতিয়ারটারই নাম নেওয়া হচ্ছে, যাকে এরা তার আসল কাজে লাগাতে রাজি হয়নি। নিয়ামত আর প্রত্যাখ্যান এখানে মুখোমুখি।"
          }
        ]
      },
      {
        "h": {
          "en": "Sight and the Seen",
          "bn": "চোখ ও যা দেখা যায়"
        },
        "p": [
          {
            "en": "Sight comes next in the verse, and the commentators keep the same pattern they used for hearing. As-Sa'di: the sight was produced so that you perceive the things seen, and benefit by them in your affairs. Al-Baghawi lists it plainly with the rest — so that you may hear and see and reason. The order itself is worth noticing: the verse names hearing before sight, and it is by hearing that the recited word arrives, while it is by sight that a person reads the standing signs of the world. The two together cover both ways the truth is offered.",
            "bn": "আয়াতে এরপর আসে দেখা, আর শোনার বেলায় তাফসীরকারেরা যে ধারা ধরেছিলেন, এখানেও তা-ই ধরেন। সাদী বলেন: দেখার শক্তি দেওয়া হয়েছে, যাতে তোমরা দেখার মতো জিনিস চিনতে পার আর নিজেদের কাজে তা থেকে উপকার নিতে পার। বাগাভী বাকিগুলোর সঙ্গে এটাকেও সোজাসুজি গুনে দেন: যাতে তোমরা শোনো, দেখো আর বুদ্ধি খাটাও। ক্রমটাও খেয়াল করার মতো। আয়াত দেখার আগে শোনার নাম নেয়। শোনার পথে আসে তিলাওয়াত করা বাণী, আর দেখার পথে মানুষ পড়ে নেয় জগতে ছড়িয়ে থাকা স্থায়ী নিদর্শনগুলো। সত্য যে দুই পথে মানুষের সামনে আসে, দুটো মিলে তার দুটোই ধরা পড়ে।"
          },
          {
            "en": "Ibn Kathir draws the two senses to their point. Hearing and sight, he says, are means through which people come to know things and take a lesson from them — from the signs in creation that attest to the oneness of Allah and show that He does what He wills and chooses what He wills. On this reading the ear and eye are not there merely to gather sound and colour. They are there to carry a person from the sign to its Maker. A faculty stopped at the surface has been used at a fraction of what it was built for.",
            "bn": "দুই ইন্দ্রিয়ের আসল উদ্দেশ্যটা ইবন কাসীর ধরিয়ে দেন। তিনি বলেন, শোনা আর দেখা এমন মাধ্যম, যা দিয়ে মানুষ জিনিস চেনে আর তা থেকে শিক্ষা নেয়। শিক্ষা নেয় সৃষ্টির সেসব নিদর্শন থেকে, যা আল্লাহর একত্বের সাক্ষ্য দেয় আর দেখায় যে তিনি যা চান তা-ই করেন, যা চান তা-ই বেছে নেন। এ ব্যাখ্যায় কান আর চোখ কেবল শব্দ আর রং জমানোর জন্য নয়। এগুলোর কাজ মানুষকে নিদর্শন থেকে তার স্রষ্টার কাছে পৌঁছে দেওয়া। যে শক্তি বাইরের চেহারাতেই থেমে যায়, যে কাজের জন্য তাকে গড়া হয়েছিল তার সামান্য অংশেই তাকে খাটানো হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "The Heart That Understands",
          "bn": "যে অন্তর বোঝে"
        },
        "p": [
          {
            "en": "The third gift is al-afʾidah, which the translation renders as hearts. Here the commentators are strikingly united, and it matters for how the word is read. Ibn Kathir says plainly that the afʾidah are the intellects and understandings by which people grasp things. As-Sa'di says they are the intellects by which you perceive things and are set apart from the beasts. At-Tabari calls them the hearts by which you comprehend. The heart in this verse is not the seat of feeling; it is the organ of reason and discernment, where a person weighs what the ear and eye bring in.",
            "bn": "তৃতীয় নিয়ামত আল-আফইদাহ, অনুবাদে যাকে বলা হয়েছে অন্তর। এখানে তাফসীরকারেরা লক্ষণীয়ভাবে একমত, আর শব্দটা কীভাবে বোঝা হবে তার জন্য এটা জরুরি। ইবন কাসীর সোজাসুজি বলেন, আফইদাহ মানে বুদ্ধি আর বোঝার শক্তি, যা দিয়ে মানুষ জিনিস ধরে। সাদী বলেন, আফইদাহ হলো সেই বুদ্ধি যা দিয়ে তোমরা জিনিস বোঝ আর যা দিয়ে তোমরা পশু থেকে আলাদা হও। তাবারী এগুলোকে বলেন সেই অন্তর যা দিয়ে তোমরা অনুধাবন কর। এই আয়াতে অন্তর অনুভবের জায়গা নয়; এটা বুদ্ধি আর বিচারবোধের অঙ্গ, যেখানে মানুষ কান আর চোখের আনা জিনিস মেপে দেখে।"
          },
          {
            "en": "As-Sa'di presses the point with a stark question. Suppose the hearing, the sight and the intellect were taken away, so that you were left deaf, blind and unable to reason — what then would your condition be, and what of your necessities and your very completeness would be lost? The question is not rhetorical decoration. It shows that these three are not conveniences added to a life; they are close to the whole of what makes a life human. To hold them and not use the heart to reason from what they gather is to keep the instrument that separates a person from the animals and leave it unused.",
            "bn": "সাদী কথাটা আরও জোর দিয়ে বলেন একটা কঠিন প্রশ্ন তুলে। ধরো, তোমাদের শোনা, দেখা আর বুদ্ধি কেড়ে নেওয়া হলো, তোমরা হয়ে গেলে বধির, অন্ধ, বুদ্ধিহীন। তখন তোমাদের দশা কী হতো? তোমাদের প্রয়োজনের আর পূর্ণতার কতটুকু হারিয়ে যেত? এ প্রশ্ন কথার অলংকার নয়। এটা দেখায়, এই তিনটি জীবনের সঙ্গে জুড়ে দেওয়া কোনো সুবিধা নয়। একটা জীবনকে মানুষের জীবন বানায় যা, তার প্রায় পুরোটাই এগুলো। এগুলো হাতে থাকতেও এরা যা এনে দেয় তা নিয়ে অন্তর দিয়ে না ভাবা মানে, যে হাতিয়ার মানুষকে পশু থেকে আলাদা করে, সেটা রেখে দিয়েও কাজে না লাগানো।"
          }
        ]
      },
      {
        "h": {
          "en": "The Proof Inside the Blessing",
          "bn": "নিয়ামতের ভেতরে দলিল"
        },
        "p": [
          {
            "en": "At-Tabari reads the verse as more than a list of favours. He hears it addressed to a particular audience: O you who deny the resurrection after death. It is God who brought into being for you the hearing you hear with, the sight you see with, and the hearts you understand with. And then Tabari draws the conclusion the address was aiming at — so how could it be beyond Him who originated all this to restore it after it has perished and gone? He brings the whole of it into being when He wills and makes it pass away when He wills.",
            "bn": "তাবারীর চোখে আয়াতটি নিছক নিয়ামতের তালিকা নয়। তাঁর মতে এর কথা নির্দিষ্ট একদল শ্রোতার উদ্দেশে: হে মৃত্যুর পর পুনরুত্থান অস্বীকারকারীরা! আল্লাহই তোমাদের জন্য সৃষ্টি করেছেন কান, যা দিয়ে তোমরা শোনো, চোখ, যা দিয়ে তোমরা দেখো, আর অন্তর, যা দিয়ে তোমরা বোঝো। এই সম্বোধন যে সিদ্ধান্তের দিকে যাচ্ছিল, তাবারী তারপর সেটা টানেন: যিনি এসব প্রথমবার সৃষ্টি করেছেন, এগুলো মরে-মিটে যাওয়ার পর আবার ফিরিয়ে আনা তাঁর সাধ্যের বাইরে হবে কী করে? তিনিই তো যখন চান সবটা অস্তিত্বে আনেন, আর যখন চান মিটিয়ে দেন।"
          },
          {
            "en": "The verb the verse uses for the gift carries this. He anshaʾa — produced, originated, brought into first existence — the hearing, the sight, the hearts. The passage that follows presses the same nerve: it is He who has multiplied you throughout the earth and to Him you will be gathered (23:79); it is He who gives life and causes death, and His is the alternation of night and day; then will you not reason? (23:80). The faculties are made part of the argument. The very intellect given to a person is the faculty by which he should reason that the God who first shaped him can raise him again.",
            "bn": "নিয়ামতের কথা বলতে আয়াত যে ক্রিয়াটা বেছে নিয়েছে, তাতেই এ কথা আছে। তিনি কান, চোখ আর অন্তর 'আনশাআ' করেছেন, অর্থাৎ সৃষ্টি করেছেন, শুরু থেকে গড়েছেন, প্রথমবার অস্তিত্বে এনেছেন। পরের আয়াতগুলোও ঠিক এই জায়গাতেই জোর দেয়: তিনিই তোমাদের পৃথিবীতে ছড়িয়ে দিয়েছেন, আর তাঁর কাছেই তোমাদের একত্র করা হবে (২৩:৭৯); তিনিই জীবন দেন, মৃত্যু ঘটান, দিন-রাতের পালাবদলও তাঁরই; তবুও কি তোমরা বুঝবে না? (২৩:৮০)। এভাবে ইন্দ্রিয়গুলোই দলিলের অংশ হয়ে যায়। মানুষকে যে বুদ্ধি দেওয়া হয়েছে, সেটা দিয়েই তার বোঝার কথা: যিনি তাকে প্রথমবার গড়েছেন, তিনি তাকে আবার ওঠাতেও পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Thanks Fall Short",
          "bn": "যেখানে শুকরিয়া কম পড়ে"
        },
        "p": [
          {
            "en": "Then the verse closes with a verdict: little do you give thanks. Al-Qurtubi records two ways the phrase has been read. On the first, it means you give thanks only a little. On the second — which he introduces as a reported view — it means you do not give thanks at all, the little standing for none. He does not force a choice between them, and the two readings sit side by side: either the gratitude is real but scant, or the word softens an outright absence. Al-Baghawi takes it in the plainer sense, that they did not thank for these blessings.",
            "bn": "তারপর আয়াত শেষ হয় এক রায় দিয়ে: তোমরা খুব কমই শুকরিয়া কর। কুরতুবী এ কথার দুটো ব্যাখ্যা উল্লেখ করেন। প্রথমটায় অর্থ হলো, তোমরা শুকরিয়া কর ঠিকই, তবে সামান্য। দ্বিতীয়টা তিনি আনেন একটি বর্ণিত মত হিসেবে: তোমরা শুকরিয়া মোটেই কর না, এখানে 'অল্প' মানে কিছুই না। কোনো একটা বেছে নিতে তিনি জোর করেন না, দুটো ব্যাখ্যা পাশাপাশিই থাকে: হয় শুকরিয়া আছে কিন্তু খুবই কম, নয়তো শব্দটা আসলে একেবারে না-থাকাকেই নরম করে বলছে। বাগাভী নেন সহজ অর্থটা: এরা এসব নিয়ামতের শুকরিয়া করেনি।"
          },
          {
            "en": "The other commentators keep the sting sharp. At-Tabari: you who deny thank the goodness of Allah for your hearing, sight and hearts only a little. Al-Muyassar: your thanks for these blessings, poured on you without pause, is so little as to be beneath mention. As-Sa'di ends on the same imbalance: your thanks are few while the favours keep arriving one after another. Ibn Kathir ties the scarcity to a wider truth, citing another verse: most of mankind, however eager you are, will not believe (12:103). The verse is not scolding a stray lapse; it is naming a settled human habit of taking the standing gifts for granted.",
            "bn": "বাকি তাফসীরকারেরাও খোঁচাটা ধারালো রাখেন। তাবারী: হে অস্বীকারকারীরা, তোমাদের কান, চোখ আর অন্তরের জন্য আল্লাহর অনুগ্রহের শুকরিয়া তোমরা খুব কমই কর। মুয়াসসার: বিরামহীনভাবে তোমাদের উপর ঢেলে দেওয়া এসব নিয়ামতের জন্য তোমাদের শুকরিয়া এত কম যে বলার মতোই নয়। সাদীও শেষ করেন সেই একই অসমতার কথায়: তোমাদের শুকরিয়া সামান্য, অথচ অনুগ্রহ আসছে একের পর এক। ইবন কাসীর এই কমতিকে একটা বড় সত্যের সঙ্গে জুড়ে দেন, আরেকটি আয়াত এনে: তুমি যতই চাও, বেশির ভাগ মানুষ ঈমান আনবে না (১২:১০৩)। আয়াত কোনো বিচ্ছিন্ন ভুলের জন্য বকছে না। মানুষের একটা পুরোনো অভ্যাসের নাম নিচ্ছে: সবসময় হাতে থাকা নিয়ামতগুলোকে স্বাভাবিক ধরে নেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Faculties Rightly Spent",
          "bn": "ইন্দ্রিয় সঠিক কাজে লাগানো"
        },
        "p": [
          {
            "en": "None of the commentaries consulted here attaches a hadith directly to this verse; the tafsir on 23:78 stays with the meaning of the words. But there is a well-known sound narration that paints, from the other side, what it looks like when these faculties are spent on their purpose, and it is worth setting beside the verse for that reason and not as a comment on it. It comes in Sahih al-Bukhari, from Abu Hurayra (RA), who reports the Prophet ﷺ describing seven whom Allah will shade on a day of no shade but His.",
            "bn": "এখানে যেসব তাফসীর দেখা হয়েছে, তার একটিও এই আয়াতের সঙ্গে সরাসরি কোনো হাদিস জোড়েনি; ২৩:৭৮-এর তাফসীর শব্দের অর্থেই সীমাবদ্ধ। তবে একটি সুপরিচিত সহীহ বর্ণনা আছে, যা উল্টো দিক থেকে ছবিটা দেখায়: এই শক্তিগুলো যখন নিজের আসল কাজে খরচ হয়, তখন কেমন দেখায়। আয়াতের পাশে এটা রাখা হচ্ছে সে কারণেই, আয়াতের ব্যাখ্যা হিসেবে নয়। হাদিসটি সহীহ বুখারীতে আছে, আবু হুরায়রা (রাঃ) থেকে। তিনি বর্ণনা করেন, নবী ﷺ এমন ৭ জনের কথা বলেছেন, যাদের আল্লাহ সেদিন ছায়া দেবেন, যেদিন তাঁর ছায়া ছাড়া আর কোনো ছায়া থাকবে না।"
          },
          {
            "en": "Among the seven he named a just ruler; a youth who grew up in the worship of his Lord; a man whose heart is attached to the mosques; two who love one another for Allah's sake, meeting upon that and parting upon that; a man called by a woman of rank and beauty who answers, I fear Allah; a man who gives charity so secretly that his left hand does not know what his right hand spends; and a man who remembers Allah in private and his eyes overflow with tears. The wording is Bukhari's own, and its place in his Sahih is its grading.",
            "bn": "সেই ৭ জনের মধ্যে তিনি উল্লেখ করেছেন: ন্যায়পরায়ণ শাসক; যে যুবক তার রবের ইবাদতের মধ্যে বেড়ে উঠেছে; যে মানুষের অন্তর মসজিদের সঙ্গে লেগে থাকে; এমন দুজন, যারা আল্লাহর জন্য একে অপরকে ভালোবাসে, এর উপরই একত্র হয়, এর উপরই আলাদা হয়; যাকে কোনো সম্ভ্রান্ত ও সুন্দরী নারী ডাকে, আর সে বলে, আমি আল্লাহকে ভয় করি; যে এত গোপনে দান করে যে তার বাঁ হাত জানে না ডান হাত কী খরচ করল; আর যে নির্জনে আল্লাহকে স্মরণ করে, আর তার দুচোখ বেয়ে অশ্রু ঝরে। ভাষ্যটি বুখারীর নিজের, আর তাঁর সহীহ গ্রন্থে জায়গা পাওয়াই এর মানের প্রমাণ।"
          },
          {
            "en": "Read next to 23:78, the portrait lines up with the three gifts. The heart attached to the mosque is the fuʾād put to its work; the eyes that overflow in private remembrance are sight turned toward its Giver; the youth raised in worship is a whole set of faculties spent, from the start, on what they were made for. This is what thanks looks like when it is more than a word — not a phrase added after the blessing, but the blessing itself running in the direction it was built to run.",
            "bn": "২৩:৭৮-এর পাশে রেখে পড়লে এই ছবিটা তিনটি নিয়ামতের সঙ্গে মিলে যায়। মসজিদের সঙ্গে লেগে থাকা অন্তর মানে নিজের কাজে লাগানো 'ফুআদ'। নির্জনে স্মরণ করতে করতে অশ্রুতে ভেসে যাওয়া চোখ মানে দাতার দিকে ফেরানো দৃষ্টি। ইবাদতের মধ্যে বেড়ে ওঠা যুবক মানে গোটা একগুচ্ছ শক্তি, যা শুরু থেকেই খরচ হয়েছে সেই কাজে, যার জন্য সেগুলো বানানো। শুকরিয়া যখন মুখের কথার চেয়ে বেশি কিছু, তখন সেটা দেখতে এমনই: নিয়ামতের পরে জুড়ে দেওয়া কোনো বুলি নয়, বরং নিয়ামত নিজেই সেই দিকে চলছে, যেদিকে চলার জন্য তাকে গড়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Little Made Much",
          "bn": "অল্প যখন অনেক"
        },
        "p": [
          {
            "en": "As-Sa'di draws the verse to where it was always heading. Will you not, then, give thanks to the One who favoured you with these blessings, so that you stand upon His oneness and His obedience? Gratitude, on this reading, is not the end of the matter but the door to it: to thank rightly is to worship the Giver alone and to obey Him. Al-Qurtubi says the verse acquainted its hearers with the abundance of God's blessings and the perfection of His power. The little that they returned was measured against exactly that abundance, which is why so small a word carries so much weight.",
            "bn": "আয়াতটি শুরু থেকে যেদিকে যাচ্ছিল, সাদী সেখানেই এর শেষ টানেন। যিনি এসব নিয়ামত দিয়ে তোমাদের ধন্য করেছেন, তবু কি তোমরা তাঁর শুকরিয়া করবে না, যাতে তাঁর একত্ব আর আনুগত্যের উপর দাঁড়িয়ে থাক? এ ব্যাখ্যায় শুকরিয়া বিষয়টার শেষ নয়, বরং ভেতরে ঢোকার দরজা। ঠিকভাবে শুকরিয়া করা মানে কেবল দাতারই ইবাদত করা, তাঁরই আনুগত্য করা। কুরতুবী বলেন, আয়াত তার শ্রোতাদের জানিয়ে দিয়েছে আল্লাহর নিয়ামত কত অঢেল আর তাঁর কুদরত কত পূর্ণ। এরা বিনিময়ে যে সামান্যটুকু দিল, তা মাপা হয়েছে ঠিক সেই অঢেল নিয়ামতের পাশে রেখে। তাই এত ছোট একটা শব্দ এত ভারী।"
          },
          {
            "en": "For the reader the verse becomes a quiet audit. The same three faculties are working right now, on this page. The question is not whether I possess them but where I am aiming them, and whether the heart is still reasoning from what the ear and eye bring in, or has gone slack. The turning-away of 23:66 was not a defect of the ear; it was a refusal of the will while the ear worked perfectly. So the counting little is fixed not by feeling more grateful but by spending one faculty, today, on the truth it was made to find.",
            "bn": "পাঠকের জন্য আয়াতটি হয়ে ওঠে এক নীরব হিসাব। ঠিক এই মুহূর্তে, এই পাতাতেই সেই তিনটি শক্তি কাজ করছে। প্রশ্ন এই নয় যে এগুলো আমার আছে কি না, বরং আমি এগুলোকে কোন দিকে তাক করছি, আর অন্তর কি এখনো কান-চোখের আনা জিনিস থেকে বুদ্ধি খাটাচ্ছে, নাকি ঢিলে হয়ে গেছে। ২৩:৬৬-এর পিঠ ফেরানো কানের কোনো ত্রুটি ছিল না; কান নিখুঁত কাজ করছিল, ত্রুটি ছিল ইচ্ছার অস্বীকারে। তাই শুকরিয়া অল্প হওয়ার এই দশা সারে বেশি কৃতজ্ঞ অনুভব করে নয়, বরং আজই কোনো একটা শক্তিকে সেই সত্যের কাজে খরচ করে যা খুঁজতে সেটি গড়া হয়েছিল।"
          }
        ]
      }
    ]
  },
  "23:79": {
    "sections": [
      {
        "h": {
          "en": "Seven Words, Two Movements",
          "bn": "সাত শব্দে দুই যাত্রা"
        },
        "p": [
          {
            "en": "Wa huwa alladhi dhara'akum fi al-ardi wa ilayhi tuhsharun: and it is He who dispersed you through the earth, and to Him you will be gathered. The verse has seven Arabic words and two movements. The first runs outward, from one origin into every region; the second runs back, from every region to one place before one Lord. Between the two lies the whole of human history, and the whole of each single life, held in a sentence short enough to recite in one breath.",
            "bn": "ওয়া হুওয়াল্লাযী যারাআকুম ফিল আরদি ওয়া ইলাইহি তুহশারূন: তিনিই তোমাদের পৃথিবীতে ছড়িয়ে দিয়েছেন, আর তাঁর কাছেই তোমাদের একত্র করা হবে। আরবিতে আয়াতটি মাত্র সাতটি শব্দের, অথচ তাতে দুটি যাত্রা। প্রথমটি বাইরের দিকে: একটিমাত্র উৎস থেকে পৃথিবীর প্রতিটি কোণে। দ্বিতীয়টি ফেরার: প্রতিটি কোণ থেকে এক জায়গায়, এক রবের সামনে। এ দুইয়ের মাঝখানে মানবজাতির গোটা ইতিহাস, আবার প্রত্যেক মানুষের নিজের জীবনটাও। সবটুকু ধরা আছে এমন এক বাক্যে, যা এক নিঃশ্বাসে পড়ে ফেলা যায়।"
          },
          {
            "en": "The verse stands in a short chain. Verse 23:78 opened with the same words, wa huwa alladhi, and named the hearing, sight and hearts He made for people, closing on how little they give thanks. Verse 23:80 will open the same way once more, with giving life and causing death and the alternation of night and day. Each link names something the listener already lives inside and cannot claim to have made. This middle link widens the frame, from the faculties inside one person to the spread of all people across the earth.",
            "bn": "আয়াতটি একটা ছোট শিকলের মাঝের কড়া। ২৩:৭৮ শুরু হয়েছিল ঠিক এই কথায়, ওয়া হুওয়াল্লাযী। সেখানে ছিল কান, চোখ আর অন্তরের কথা, যা তিনি মানুষের জন্য বানিয়েছেন, আর শেষে ছিল মানুষের শুকরিয়া কত কম। ২৩:৮০ আবার একইভাবে শুরু হবে, জীবন দেওয়া, মৃত্যু ঘটানো আর দিন-রাতের পালাবদল নিয়ে। প্রতিটি কড়া এমন কিছুর নাম নেয়, যার ভেতরে শ্রোতা রোজ বাস করে, অথচ নিজে বানিয়েছে বলে দাবি করতে পারে না। মাঝের এই কড়াটি ছবিটা বড় করে দেয়। এক মানুষের ভেতরের শক্তি থেকে চোখ সরে যায় গোটা পৃথিবীজুড়ে ছড়িয়ে থাকা মানুষের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Created, Spread Out, Multiplied",
          "bn": "সৃষ্টি, বিস্তার, বৃদ্ধি"
        },
        "p": [
          {
            "en": "Dhara'akum comes from the root dh-r-', and the commentators fetched for this verse gloss it in more than one way. At-Tabari paraphrases the clause plainly: Allah, who created you in the earth (khalaqakum fi al-ard). Al-Baghawi gives the same one-word gloss, khalaqakum, He created you. The Muyassar widens the object: it is He who created all people in the earth. On this reading the verb is first of all a word of making, and the earth is the place where that making unfolds.",
            "bn": "যারাআকুম শব্দের ধাতু য-র-আ। এ আয়াতের যে তাফসীরগুলো আনা হয়েছে, সেগুলো শব্দটির ব্যাখ্যা দেয় একাধিকভাবে। তাবারী বাক্যটি সহজ করে বলেন: সেই আল্লাহ, যিনি তোমাদের পৃথিবীতে সৃষ্টি করেছেন (খালাকাকুম ফিল আরদ)। বাগাভীও এক শব্দে একই অর্থ দেন, খালাকাকুম: তিনি তোমাদের সৃষ্টি করেছেন। মুয়াসসার কর্মটাকে আরও বড় করে: তিনিই সব মানুষকে পৃথিবীতে সৃষ্টি করেছেন। এই পাঠে ক্রিয়াটি আগে সৃষ্টির শব্দ, আর পৃথিবী সেই জায়গা যেখানে সৃষ্টির কাজটা ঘটে চলে।"
          },
          {
            "en": "Al-Qurtubi does not settle on one equivalent. He explains dhara'akum with three verbs side by side: ansha'akum wa baththakum wa khalaqakum, He brought you into being, spread you out, and created you. As-Sa'di leans on the second sense: baththakum fi aqtariha wa jihatiha, He spread you through its regions and its directions. Ibn Kathir joins the two, speaking both of His originating of creation and of His dispersing of people through all the regions of the earth. The renderings complete one another rather than compete.",
            "bn": "কুরতুবী কোনো একটি প্রতিশব্দে থামেন না। যারাআকুম বোঝাতে তিনি পাশাপাশি তিনটি ক্রিয়া আনেন: আনশাআকুম, ওয়া বাছ্ছাকুম, ওয়া খালাকাকুম। অর্থাৎ তিনি তোমাদের অস্তিত্বে এনেছেন, ছড়িয়ে দিয়েছেন, সৃষ্টি করেছেন। সাদী ঝোঁকেন দ্বিতীয় অর্থের দিকে: বাছ্ছাকুম ফী আকতারিহা ওয়া জিহাতিহা, তিনি তোমাদের ছড়িয়ে দিয়েছেন পৃথিবীর নানা অঞ্চলে, নানা দিকে। ইবন কাসীর দুটি অর্থকে এক করেন। তিনি একদিকে বলেন সৃষ্টির সূচনার কথা, অন্যদিকে পৃথিবীর সব অঞ্চলে মানুষকে ছড়িয়ে দেওয়ার কথা। এসব ব্যাখ্যা একটি আরেকটিকে কাটে না, বরং পূর্ণ করে।"
          },
          {
            "en": "The same root appears in six verses of the Qur'an, and two of them sit close to this verse. In 16:13 it names what He multiplied for you on the earth of varying colours, and in 42:11 it is the verb of He multiplies you thereby, after the mention of mates made from yourselves. A third, 67:24, repeats this verse almost word for word. The English rendering used in this app gives multiplied here, the Bengali gives spread; both senses stay within what the commentators say.",
            "bn": "কুরআনে এই ধাতু এসেছে ছয়টি আয়াতে, তার দুটি এ আয়াতের খুব কাছের। ১৬:১৩ আয়াতে এটি সেই নানা রঙের জিনিসের কথা বলে, যা তিনি পৃথিবীতে তোমাদের জন্য ছড়িয়ে রেখেছেন। ৪২:১১ আয়াতে তোমাদের মধ্য থেকে জোড়া বানানোর কথার পর আসে: এভাবেই তিনি তোমাদের বংশ বাড়িয়ে চলেন। তৃতীয়টি ৬৭:২৪, যা প্রায় হুবহু এ আয়াতেরই পুনরাবৃত্তি। এই অ্যাপের ইংরেজি অনুবাদ এখানে লিখেছে বাড়িয়ে দেওয়া, বাংলা লিখেছে ছড়িয়ে দেওয়া। দুটো অর্থই তাফসীরকারদের কথার সীমার ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Region, Every Tongue",
          "bn": "প্রতিটি অঞ্চল, প্রতিটি ভাষা"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the verse as a report of Allah's great power and overwhelming authority (qudratihi al-'azimah wa sultanihi al-qahir). The dispersal he describes is not of a uniform mass. People were spread through all the regions of the earth, he says, 'ala ikhtilafi ajnasihim wa lughatihim wa sifatihim: with their different kinds, languages and characteristics. In his reading the variety belongs to the sign itself. One beginning has produced nations that differ in speech and in features, and every one of them answers to a single Creator.",
            "bn": "ইবন কাসীর আয়াতটিকে পড়েন আল্লাহর বিশাল কুদরত আর অপ্রতিরোধ্য কর্তৃত্বের খবর হিসেবে (কুদরাতিহিল আযীমা ওয়া সুলতানিহিল কাহির)। তিনি যে ছড়িয়ে পড়ার কথা বলেন, তা একরকম মানুষের ভিড় নয়। তাঁর ভাষায় মানুষ ছড়িয়েছে পৃথিবীর সব অঞ্চলে, আলা ইখতিলাফি আজনাসিহিম ওয়া লুগাতিহিম ওয়া সিফাতিহিম: নানা জাতি, নানা ভাষা আর নানা বৈশিষ্ট্য নিয়ে। তাঁর পাঠে এই বৈচিত্র্যটাই নিদর্শনের অংশ। একই সূচনা থেকে এমন সব জাতি এসেছে, যাদের কথা আলাদা, চেহারা আলাদা, অথচ সবাই একজন স্রষ্টারই সৃষ্টি।"
          },
          {
            "en": "The Muyassar's phrase, all people (jami' al-nas), makes the same point from the other side: nobody stands outside this verse. Elsewhere the Qur'an counts the diversity of tongues and colours among His signs, in 30:22. Read beside that verse, the scattering of 23:79 is not a story of loss, of one family broken apart, but of one family made many by design. The strangeness a traveller meets in another country, a script he cannot read or a face unlike his own, is one more page in the same book of signs.",
            "bn": "মুয়াসসারের কথা, সব মানুষ (জামীউন নাস), একই কথা বলে উল্টো দিক থেকে: এ আয়াতের বাইরে কেউ নেই। কুরআন অন্য জায়গায়, ৩০:২২ আয়াতে, ভাষা ও বর্ণের ভিন্নতাকে তাঁর নিদর্শনের মধ্যে গুনেছে। সেই আয়াতের পাশে রেখে পড়লে ২৩:৭৯-এর ছড়িয়ে পড়া হারানোর গল্প থাকে না, ভেঙে যাওয়া একটা পরিবারের কাহিনিও থাকে না। তখন তা একই পরিবারের পরিকল্পিতভাবে অনেক হয়ে ওঠার গল্প। ভিনদেশে গিয়ে মুসাফির যে অচেনা লিপি দেখে, নিজের থেকে আলাদা যে মুখ দেখে, সেটাও নিদর্শনের একই বইয়ের আরেকটা পাতা।"
          }
        ]
      },
      {
        "h": {
          "en": "An Earth Made Ready",
          "bn": "তৈরি করে রাখা জমিন"
        },
        "p": [
          {
            "en": "As-Sa'di adds what the dispersal came with. Having spread people through the earth's regions, Allah gave them mastery over drawing out its benefits and uses (sallatakum 'ala istikhraji masalihiha wa manafi'iha), and made it sufficient for their livelihoods and their dwellings (ja'alaha kafiyatan li-ma'ayishikum wa masakinikum). The scattering, on his reading, was not into a hostile wilderness. Wherever people were sent, the land had already been made able to feed and house them, and they had been given the skill to bring that provision out.",
            "bn": "সাদী বলেন, ছড়িয়ে দেওয়ার সঙ্গে আর কী দেওয়া হয়েছিল। পৃথিবীর নানা অঞ্চলে মানুষকে ছড়িয়ে দিয়ে আল্লাহ তাদের ক্ষমতা দিয়েছেন জমিনের ভেতরের কল্যাণ আর উপকার বের করে আনার (সাল্লাতাকুম আলা ইসতিখরাজি মাসালিহিহা ওয়া মানাফিইহা)। আর জমিনকে করেছেন তাদের জীবিকা ও বসতের জন্য যথেষ্ট (জাআলাহা কাফিয়াতান লি-মাআয়িশিকুম ওয়া মাসাকিনিকুম)। তাঁর পাঠে মানুষকে কোনো বৈরী মরুভূমিতে ছুড়ে ফেলা হয়নি। যেখানেই পাঠানো হোক, সেই মাটিকে আগেই খাওয়ানো ও আশ্রয় দেওয়ার উপযোগী করা হয়েছিল, আর মানুষকে দেওয়া হয়েছিল সেই রিজিক বের করে আনার যোগ্যতা।"
          },
          {
            "en": "This shapes how a person reads his own place. A migrant, a refugee, a family moved by work or by war, may feel they were thrown somewhere by accident. The verse names Him who did the spreading, and as-Sa'di names what was laid ready before they arrived. That is no promise that every move is easy, and the verse says nothing about any single journey. It says that the earth as a whole was prepared for human life, and that whoever is spread through it has been placed, not lost.",
            "bn": "নিজের জায়গাটাকে মানুষ কীভাবে দেখবে, এ কথা তা বদলে দেয়। প্রবাসী, শরণার্থী, কাজের টানে বা যুদ্ধের তাড়ায় সরে যাওয়া পরিবার মনে করতে পারে, তাদের যেন হঠাৎ কোথাও ছুড়ে ফেলা হয়েছে। আয়াতটি বলে দেয় কে ছড়িয়েছেন। আর সাদী বলে দেন, তারা পৌঁছানোর আগেই কী তৈরি করে রাখা হয়েছিল। এর মানে এই নয় যে প্রতিটি সফর সহজ হবে। কোনো নির্দিষ্ট যাত্রার কথাও আয়াতে নেই। আয়াতের কথা এটুকু: গোটা পৃথিবীকে মানুষের বসবাসের জন্য তৈরি করা হয়েছে, আর যে-ই এখানে ছড়িয়ে আছে, তাকে রাখা হয়েছে, সে হারিয়ে যায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Raised, Assembled, Repaid",
          "bn": "ওঠানো, জড়ো করা, প্রতিদান"
        },
        "p": [
          {
            "en": "Wa ilayhi tuhsharun, and to Him you will be gathered. The verb is passive: people do not gather themselves. At-Tabari sets out the order of events: you will be gathered to Him after your deaths (min ba'di mamatikum), then raised from your graves to the place where the reckoning is held (mawqif al-hisab). Al-Baghawi glosses tuhsharun with a single word, tub'athun, you will be raised. His stress falls on the rising from the grave itself, the very thing the deniers of 23:82 will soon call unthinkable.",
            "bn": "ওয়া ইলাইহি তুহশারূন: আর তাঁর কাছেই তোমাদের একত্র করা হবে। ক্রিয়াটি কর্মবাচ্যে। মানুষ নিজে নিজে জড়ো হয় না, তাদের জড়ো করা হয়। তাবারী ঘটনার ক্রমটা সাজিয়ে দেন: মৃত্যুর পর (মিন বা'দি মামাতিকুম) তোমাদের তাঁর কাছে একত্র করা হবে, তারপর কবর থেকে উঠিয়ে নেওয়া হবে হিসাবের জায়গায় (মাওকিফুল হিসাব)। বাগাভী তুহশারূনের অর্থ দেন এক শব্দে, তুব'আছূন: তোমাদের উঠানো হবে। তাঁর জোর কবর থেকে উঠে আসার উপর। ঠিক এই জিনিসটাকেই ২৩:৮২ আয়াতের অস্বীকারকারীরা একটু পরেই অসম্ভব বলে উড়িয়ে দেবে।"
          },
          {
            "en": "Al-Qurtubi gives the gathering its purpose: tujma'una lil-jaza', you will be assembled for recompense. The Muyassar spells out the consequence: to Him you will be gathered after your death, and He will repay you for what you did of good or evil. As-Sa'di uses almost the same words, adding that the deeds in question are those done on the earth (bima 'amiltum fi al-ard). These glosses do not disagree. Each names a stage of one event: the rising, the assembly, and the reckoning the assembly is for.",
            "bn": "কুরতুবী এই জমায়েতের উদ্দেশ্য বলে দেন: তুজমাঊনা লিল জাযা, প্রতিদানের জন্য তোমাদের জড়ো করা হবে। মুয়াসসার পরিণামটা খুলে বলে: মৃত্যুর পর তাঁর কাছেই তোমাদের একত্র করা হবে, আর ভালো-মন্দ যা করেছ তার প্রতিদান তিনি দেবেন। সাদীও প্রায় একই কথা বলেন, শুধু যোগ করেন যে আমলগুলো সেই পৃথিবীতেই করা (বিমা আমিলতুম ফিল আরদ)। এসব ব্যাখ্যার মধ্যে কোনো বিরোধ নেই। প্রত্যেকে একই ঘটনার একেকটা ধাপের নাম নেন: উঠে আসা, জড়ো হওয়া, আর সেই হিসাব, যার জন্য এই জমায়েত।"
          },
          {
            "en": "In the Arabic, the words to Him come before the verb. The clause does not merely say you will be gathered, leaving the destination unstated; it opens with the destination and names it as Him. The first half named who spread people out, and the second names the same One as the place where they end. The outward movement and the return have a single author and a single address, and the pronoun that carries both is the huwa with which the verse began.",
            "bn": "আরবিতে ইলাইহি, অর্থাৎ তাঁর কাছেই, কথাটা ক্রিয়ার আগে এসেছে। বাক্যটা শুধু বলে না যে তোমাদের জড়ো করা হবে, আর গন্তব্যটা খোলা রাখে না। বাক্য শুরুই হয় গন্তব্য দিয়ে, আর সেই গন্তব্য তিনিই। প্রথম অর্ধেক বলেছে কে মানুষকে ছড়িয়ে দিয়েছেন। দ্বিতীয় অর্ধেক বলছে, একই সত্তা তাদের শেষ ঠিকানা। বাইরে ছড়িয়ে পড়া আর ফিরে আসা, দুটোর কর্তা একজন, ঠিকানাও একটাই। আর দুটোকে ধরে রাখে সেই হুওয়া শব্দটি, যা দিয়ে আয়াত শুরু হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Young and Old, Noble and Lowly",
          "bn": "ছোট-বড়, সম্মানী-অবহেলিত"
        },
        "p": [
          {
            "en": "Ibn Kathir describes the gathering in words that echo 56:49 and 56:50: on the Day of Resurrection He will assemble the first of them and the last for the appointment of a known day (li-miqati yawmin ma'lum). Then he lists, in pairs, who will be included. None will be left, young or old, male or female, noble or insignificant (la jalilan wa la haqiran). The dispersal spread people unevenly, some to palaces and some to the margins. The gathering, as he describes it, takes no notice of any of those distinctions.",
            "bn": "ইবন কাসীর জমায়েতের বর্ণনা দেন এমন ভাষায়, যাতে ৫৬:৪৯ ও ৫৬:৫০ আয়াতের প্রতিধ্বনি শোনা যায়। কিয়ামতের দিন তিনি আগের ও পরের সবাইকে জড়ো করবেন এক নির্ধারিত দিনের নির্দিষ্ট সময়ে (লি-মীকাতি ইয়াওমিন মা'লূম)। তারপর জোড়ায় জোড়ায় তিনি জানান কারা থাকবে। কেউ বাদ পড়বে না: না ছোট, না বড়, না পুরুষ, না নারী, না সম্মানী, না তুচ্ছ (লা জালীলান ওয়া লা হাকীরান)। ছড়িয়ে দেওয়ার সময় মানুষ সমানভাবে ছড়ায়নি। কেউ গেছে প্রাসাদে, কেউ সমাজের কিনারে। তাঁর বর্ণনায় জমায়েত এসব ভেদাভেদের কোনোটারই তোয়াক্কা করে না।"
          },
          {
            "en": "He ends with the phrase illa a'adahu kama bada'ahu: He will bring each one back as He began him. The thought is the Qur'an's own. In 7:29, as He originated you, you will return; in 21:104, as He began the first creation, He will repeat it. The two halves of 23:79 thus mirror each other, since He who spread countless people through the earth from one beginning can bring every one of them back. None of the commentaries fetched for this verse attaches a hadith to it.",
            "bn": "তিনি শেষ করেন এই কথায়: ইল্লা আআদাহু কামা বাদাআহু, যেভাবে প্রথমবার সৃষ্টি করেছিলেন, সেভাবেই প্রত্যেককে ফিরিয়ে আনবেন। ভাবনাটা কুরআনেরই। ৭:২৯ আয়াতে আছে, তিনি যেভাবে তোমাদের প্রথমে সৃষ্টি করেছেন, সেভাবেই তোমরা ফিরে আসবে। ২১:১০৪ আয়াতে আছে, যেভাবে তিনি প্রথম সৃষ্টির সূচনা করেছিলেন, সেভাবেই আবার করবেন। তাই ২৩:৭৯-এর দুই অর্ধেক একে অন্যের প্রতিচ্ছবি। যিনি একটিমাত্র সূচনা থেকে অগণিত মানুষকে পৃথিবীজুড়ে ছড়িয়ে দিয়েছেন, তিনি প্রত্যেককে ফিরিয়েও আনতে পারেন। এ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Ground That Will Report",
          "bn": "যে মাটি খবর দেবে"
        },
        "p": [
          {
            "en": "As-Sa'di closes his comment with a line that turns the earth from a stage into a witness: wa tuhaddithu al-ardu allati kuntum fiha bi-akhbariha, and the earth on which you lived will tell its news. The wording echoes 99:4, where on that Day the earth reports its news. In his reading the two halves of 23:79 are joined by the ground itself. The earth across which people were spread is the same earth that will speak, at the gathering, of what they did upon it.",
            "bn": "সাদী তাঁর ব্যাখ্যা শেষ করেন এমন এক বাক্যে, যা পৃথিবীকে মঞ্চ থেকে সাক্ষী বানিয়ে দেয়: ওয়া তুহাদ্দিছুল আরদুল্লাতী কুনতুম ফীহা বি-আখবারিহা, আর যে জমিনে তোমরা ছিলে, সে তার খবর বলে দেবে। কথাগুলোতে ৯৯:৪ আয়াতের সুর, যেখানে বলা হয়েছে সেদিন পৃথিবী তার বৃত্তান্ত জানাবে। সাদীর পাঠে ২৩:৭৯-এর দুই অর্ধেককে জুড়ে দেয় মাটি নিজেই। যে জমিনে মানুষকে ছড়িয়ে দেওয়া হয়েছিল, জমায়েতের দিন সেই জমিনই বলবে তার বুকে তারা কী করেছিল।"
          },
          {
            "en": "This gives the phrase fi al-ard, in the earth, a weight it does not seem to carry at first. The place where a person lives is not only an address or a market. It is where prayers are made or missed, where wages are paid in full or held back, where a neighbour is helped or harmed. As-Sa'di's line asks the reader to see each patch of ground as both provision and record: the land that feeds him today, and the testimony that will be heard about him later.",
            "bn": "এতে ফিল আরদ, অর্থাৎ পৃথিবীতে, কথাটার ওজন বেড়ে যায়, যা প্রথম পড়ায় চোখে পড়ে না। মানুষ যেখানে থাকে, তা শুধু একটা ঠিকানা বা বাজার নয়। সেখানেই নামাজ পড়া হয় বা ছুটে যায়, মজুরি পুরো দেওয়া হয় বা আটকে রাখা হয়, প্রতিবেশীর উপকার হয় বা ক্ষতি। সাদীর কথাটা পাঠককে বলে, প্রতিটি মাটির টুকরোকে দুইভাবে দেখুন: রিজিকের জায়গা হিসেবে, আবার হিসাবের খাতা হিসেবে। যে মাটি আজ আপনাকে খাওয়ায়, পরে সে-ই আপনার ব্যাপারে সাক্ষ্য দেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Pair in al-Mulk",
          "bn": "সূরা মুলকে একই জোড়া"
        },
        "p": [
          {
            "en": "The pairing is not unique to this surah. In 67:23 the Prophet ﷺ is told to say: it is He who produced you and made for you hearing, vision and hearts; little are you grateful. The very next verse, 67:24, is this one, with say in place of its opening and. Twice, then, the faculties a person carries and the spread of people across the earth are set side by side, and twice the gathering follows. A related thought opens 6:98, which speaks of people produced from a single soul.",
            "bn": "এই জোড়া শুধু এ সূরায় নয়। ৬৭:২৩ আয়াতে নবী ﷺ-কে বলতে বলা হয়েছে: তিনিই তোমাদের সৃষ্টি করেছেন, আর তোমাদের দিয়েছেন কান, চোখ ও অন্তর; তোমরা শুকরিয়া খুব কমই আদায় করো। ঠিক পরের আয়াত ৬৭:২৪ হুবহু এই আয়াতটিই, শুধু শুরুর ওয়া-র জায়গায় আছে কুল, অর্থাৎ বলো। তাহলে দুই জায়গায় মানুষের ভেতরের শক্তি আর পৃথিবীজুড়ে মানুষের ছড়িয়ে পড়া পাশাপাশি এসেছে, আর দুই জায়গাতেই পরে এসেছে জমায়েতের কথা। কাছাকাছি একটা ভাবনা দিয়ে শুরু হয় ৬:৯৮, যেখানে আছে একটিমাত্র প্রাণ থেকে মানুষ সৃষ্টির কথা।"
          },
          {
            "en": "Here the chain moves on to 23:80, life and death and night and day, and then to 23:81 to 23:83, where the deniers say only what earlier peoples said: that bones turned to dust cannot be raised. Verse 23:79 had answered them before they spoke. The verse describes those it addresses; it names no one living and licenses nothing against any person or community today. Its you is every human being, the Muyassar's all people, and the reader stands among them.",
            "bn": "এখানে শিকলটা এগিয়ে যায় ২৩:৮০ আয়াতে, জীবন-মৃত্যু আর রাত-দিনের কথায়। তারপর ২৩:৮১ থেকে ২৩:৮৩ পর্যন্ত, যেখানে অস্বীকারকারীরা আগের লোকদের কথাই আওড়ায়: মাটি হয়ে যাওয়া হাড় আর ওঠানো যাবে না। তারা মুখ খোলার আগেই ২৩:৭৯ তাদের জবাব দিয়ে রেখেছে। আয়াতটি যাদের সম্বোধন করছে, তাদের বর্ণনা দেয় মাত্র। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের নাম এতে নেই, কারও বিরুদ্ধে কিছু করার অনুমতিও এ আয়াত দেয় না। এর তোমরা মানে প্রত্যেক মানুষ, মুয়াসসারের ভাষায় সব মানুষ, আর পাঠক নিজেও তাদেরই একজন।"
          },
          {
            "en": "What the verse asks, then, is a way of standing in one's own place. Wherever a person has been spread, by birth, by work or by hardship, the land was readied for him and is keeping its account of him, and every road out from the first beginning bends back to one meeting. To live with that in view is to use the earth's benefits as a guest uses a host's table, to see its many peoples as the work of one Maker, and to walk toward the gathering with nothing one would want hidden.",
            "bn": "তাহলে আয়াতটি চায় নিজের জায়গায় দাঁড়ানোর একটা ধরন। জন্মের সূত্রে, কাজের টানে বা কষ্টের ধাক্কায় মানুষ যেখানেই ছড়িয়ে পড়ুক, সেই মাটি তার জন্য আগেই তৈরি ছিল, আর সেই মাটি তার হিসাবও রাখছে। প্রথম সূচনা থেকে বেরোনো প্রতিটি পথ বাঁক নিয়ে ফিরে যায় একই সাক্ষাতে। এ কথা মনে রেখে বাঁচা মানে পৃথিবীর নিয়ামত ভোগ করা মেহমানের মতো, যে মেজবানের দস্তরখানে বসেছে। মানে পৃথিবীর নানা জাতিকে একই স্রষ্টার কাজ হিসেবে দেখা। আর এমনভাবে জমায়েতের দিকে হাঁটা, যাতে লুকানোর মতো কিছু সঙ্গে না থাকে।"
          }
        ]
      }
    ]
  },
  "23:82": {
    "sections": [
      {
        "h": {
          "en": "A Doubt in Eight Words",
          "bn": "আট শব্দের এক সন্দেহ"
        },
        "p": [
          {
            "en": "Qalu a-idha mitna wa-kunna turaban wa-'izaman a-inna la-mab'uthun: they said, when we have died and become dust and bones, are we indeed to be raised? The verse is eight words in Arabic, and after the first, all of them belong to the deniers. It reports a speech; it does not endorse it. And it arrives at a pointed moment, straight after three verses on Allah, who gives the senses, spreads people across the earth and gives life and death (23:78 to 23:80).",
            "bn": "কালূ আ-ইযা মিতনা ওয়া কুন্না তুরাবান ওয়া ইযামান আ-ইন্না লা-মাবঊসূন: তারা বলল, আমরা মরে গিয়ে মাটি আর হাড় হয়ে গেলে সত্যিই কি আমাদের আবার ওঠানো হবে? আরবিতে আয়াতটি আটটি শব্দের। প্রথম শব্দটি বাদ দিলে বাকি সবই অস্বীকারকারীদের মুখের কথা। আয়াত তাদের কথা উদ্ধৃত করছে, সমর্থন করছে না। আর কথাটা আসছে ঠিক এমন এক জায়গায়, যার আগের তিনটি আয়াতে বলা হয়েছে তাঁর কথা, যিনি ইন্দ্রিয় দিয়েছেন, মানুষকে পৃথিবীতে ছড়িয়ে দিয়েছেন, জীবন দেন আর মৃত্যু ঘটান (২৩:৭৮ থেকে ২৩:৮০)।"
          },
          {
            "en": "Then 23:81 turns with bal, rather: they said what the former peoples said. At-Tabari reads the turn as a verdict on how the proofs were received. These idolaters, he writes, took no lesson from Allah's signs and did not reflect on the arguments set before them for His power to do whatever He wills; they said instead what their forebears had said, nations that denied their messengers before them. Ibn Kathir opens the passage the same way: deniers of the resurrection who resembled the deniers before them.",
            "bn": "তারপর ২৩:৮১ আয়াত মোড় নেয় 'বাল' শব্দে, মানে বরং: তারা তা-ই বলল, যা আগের লোকেরা বলেছিল। তাবারীর চোখে এই মোড়টাই বলে দেয়, প্রমাণগুলো তারা কীভাবে গ্রহণ করেছিল। তাঁর ব্যাখ্যায়, এই মুশরিকরা আল্লাহর নিদর্শন থেকে শিক্ষা নেয়নি। আল্লাহ যা চান তা-ই করার যে ক্ষমতা তাঁর আছে, তার পক্ষে যেসব যুক্তি তাদের সামনে রাখা হয়েছিল, সেগুলো নিয়ে তারা ভাবেনি। বরং তারা বলেছে তাদের পূর্বসূরিদের কথা, সেই জাতিগুলোর কথা, যারা নিজেদের রাসূলদের মিথ্যা বলেছিল। ইবন কাসীরও অংশটি শুরু করেন একইভাবে: এরা পুনরুত্থান অস্বীকারকারী, যারা আগের অস্বীকারকারীদের মতোই।"
          },
          {
            "en": "So 23:82 gives the content of that inherited saying, and 23:83 completes it. Who is speaking is read two ways. Al-Jalalayn makes the subject of qalu, they said, the ancients themselves; as-Sa'di makes it the present deniers, and at-Tabari, on 23:83, has them address Muhammad ﷺ directly. Either way, the doubt follows a list of things these listeners saw daily: life given, life taken, night giving way to day.",
            "bn": "তাহলে উত্তরাধিকার সূত্রে পাওয়া সেই কথার ভেতরের অংশটাই ২৩:৮২, আর ২৩:৮৩ তা শেষ করে। কথাটা কার মুখের, তা দুইভাবে পড়া হয়েছে। জালালাইনের মতে 'কালূ', অর্থাৎ তারা বলল, এর কর্তা আগের লোকেরাই। সা'দীর মতে কর্তা বর্তমানের অস্বীকারকারীরা, আর তাবারী ২৩:৮৩-এর আলোচনায় দেখান, তারা সরাসরি মুহাম্মাদ ﷺ-কে সম্বোধন করছে। যেভাবেই পড়া হোক, সন্দেহটা এসেছে এমন কিছু জিনিসের তালিকার পরে, যা শ্রোতারা রোজ দেখত: জীবন দেওয়া, জীবন নিয়ে নেওয়া, রাতের পর দিনের আসা।"
          }
        ]
      },
      {
        "h": {
          "en": "From Flesh to Dust",
          "bn": "মাংস থেকে মাটি"
        },
        "p": [
          {
            "en": "The deniers describe their own end in three steps: mitna, we have died; kunna turaban, we have become dust; and 'izaman, bones. At-Tabari fills in what lies behind each step. His paraphrase runs: when we have died and returned to dust, our bodies having decayed and our bones stripped of their flesh. On his reading the pair covers the whole body, the flesh gone to dust and the bones left bare.",
            "bn": "অস্বীকারকারীরা নিজেদের পরিণতি বলছে তিনটি ধাপে: মিতনা, আমরা মরে গেছি; কুন্না তুরাবান, মাটি হয়ে গেছি; আর ইযামান, হাড়। প্রতিটি ধাপের পেছনের ছবিটা তাবারী পূর্ণ করে দেন। তাঁর ব্যাখ্যামূলক ভাষ্য এমন: আমরা যখন মরে মাটিতে ফিরে গেছি, শরীর পচে গলে গেছে, আর হাড়গুলো মাংস থেকে আলাদা হয়ে গেছে। তাঁর পাঠে এ দুটি শব্দ মিলে গোটা শরীরটাই ধরা পড়ে। মাংস মিশে গেছে মাটিতে, পড়ে আছে খালি হাড়।"
          },
          {
            "en": "Al-Muyassar gives it in a single line: shall we, when we have died and our bodies and bones have dissolved into the soil of the earth, live a second time? Ibn Kathir's word for the same process is al-bila, decay. They thought the resurrection far-fetched, he says, once they had passed into decay, as though nothing were left to bring back.",
            "bn": "মুয়াসসার পুরো কথাটা বলেন এক লাইনে: আমরা মরে গেলে, আমাদের শরীর আর হাড় জমিনের মাটিতে মিশে গলে গেলে, আমরা কি আবার বেঁচে উঠব? এই ক্ষয়ের জন্য ইবন কাসীরের শব্দ 'আল-বিলা', মানে পচে ক্ষয়ে যাওয়া। তিনি বলেন, পচে ক্ষয়ে যাওয়ার পর আবার ওঠার কথাটা তাদের কাছে খুব দূরের ব্যাপার মনে হয়েছিল। যেন ফিরিয়ে আনার মতো কিছুই আর বাকি নেই।"
          },
          {
            "en": "The picture is not drawn to make the deniers look foolish. It is what anyone sees of death, and the verse lets them say it in their own words. Earlier in this same surah, the chiefs of a generation raised after the people of Nuh (AS) said almost the same of their own messenger: \"Does he promise you that when you have died and become dust and bones you will be brought forth?\" (23:35). Turaban wa-'izaman, dust and bones, returns word for word.",
            "bn": "ছবিটা অস্বীকারকারীদের বোকা দেখানোর জন্য আঁকা হয়নি। মৃত্যুর যে চেহারা সবাই দেখে, এটা সেটাই। আয়াত তাদের মুখে, তাদেরই ভাষায় কথাটা বলতে দিয়েছে। এই সূরাতেই আগে, নূহ (আঃ)-এর কওমের পরে যে প্রজন্ম এসেছিল, তাদের সর্দাররা নিজেদের রাসূল সম্পর্কে প্রায় একই কথা বলেছিল: 'সে কি তোমাদের এই ওয়াদা দেয় যে তোমরা মরে মাটি আর হাড় হয়ে গেলে তোমাদের আবার বের করে আনা হবে?' (২৩:৩৫)। তুরাবান ওয়া ইযামান, মাটি আর হাড়, শব্দ দুটি হুবহু ফিরে এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question Opened Twice",
          "bn": "দুবার খোলা এক প্রশ্ন"
        },
        "p": [
          {
            "en": "The grammar carries the disbelief. The question is opened twice, with a-idha, when, at the start, and again with a-inna, are we, before the verb, and the la- of la-mab'uthun adds a further stress: indeed raised. A plain question needs one marker. This one presses at both ends of the sentence, as if the speakers had to ask again to be sure they had heard it right.",
            "bn": "অবিশ্বাসটা ধরা আছে বাক্যের গঠনেই। প্রশ্নটা খোলা হয়েছে দুবার। শুরুতে আ-ইযা, অর্থাৎ যখন, আর ক্রিয়ার আগে আবার আ-ইন্না, অর্থাৎ আমরা কি। তার উপর লা-মাবঊসূন শব্দের 'লা' আরও জোর যোগ করে: সত্যিই ওঠানো হবে? সাধারণ প্রশ্নে একটা চিহ্নই যথেষ্ট। এখানে বাক্যের দুই মাথাতেই চাপ, যেন বক্তারা ঠিক শুনেছে কিনা নিশ্চিত হতে আবার জিজ্ঞেস করছে।"
          },
          {
            "en": "Al-Baghawi names the tone. They said it, he writes, by way of inkar and ta'ajjub, denial and astonishment. He also glosses la-mab'uthun, raised, with la-mahshurun, gathered. The gloss sits close to the wording of 23:79, two verses back, where the same listeners were told: \"and to Him you will be gathered.\" What they find astonishing is what they had just heard announced.",
            "bn": "সুরটা কেমন, বাগাভী তার নাম দেন। তাঁর ভাষায়, তারা কথাটা বলেছিল ইনকার আর তাআজ্জুবের ভঙ্গিতে, মানে অস্বীকার আর বিস্ময় নিয়ে। লা-মাবঊসূন, অর্থাৎ ওঠানো হবে, শব্দটির ব্যাখ্যায় তিনি বলেন লা-মাহশূরূন, অর্থাৎ একত্র করা হবে। ব্যাখ্যাটি দুই আয়াত আগের ২৩:৭৯-এর শব্দের খুব কাছাকাছি, যেখানে এই শ্রোতাদেরই বলা হয়েছিল: 'আর তাঁর কাছেই তোমাদের একত্র করা হবে।' যে কথা তারা এইমাত্র শুনেছে, সেটাই তাদের কাছে বিস্ময়ের।"
          },
          {
            "en": "The recitation of the two questions has its own detail. Al-Jalalayn, on this verse, notes that in each of the two places the two hamzas, the question's and the word's own, are either both pronounced in full, or the second is lightened, and that an alif may be inserted between the two. The note concerns how the hamzas are voiced in recitation, not what the deniers are asking or what the verse means.",
            "bn": "দুটি প্রশ্নের তিলাওয়াতেও আলাদা একটা খুঁটিনাটি আছে। এ আয়াতের আলোচনায় জালালাইন জানান, দুই জায়গাতেই দুটি হামযা আছে, একটি প্রশ্নের, অন্যটি শব্দের নিজের। হয় দুটিই পুরোপুরি উচ্চারণ করা হয়, নয়তো দ্বিতীয়টিকে হালকা করে পড়া হয়। আর দুইয়ের মাঝখানে একটি আলিফ যোগ করেও পড়া যায়। এ মন্তব্য কেবল তিলাওয়াতে হামযা কীভাবে উচ্চারিত হবে তা নিয়ে। অস্বীকারকারীরা কী জিজ্ঞেস করছে, কিংবা আয়াতের অর্থ কী, তাতে এর কোনো প্রভাব নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Far-Fetched or Unthinkable",
          "bn": "দূরের কথা, নাকি অকল্পনীয়"
        },
        "p": [
          {
            "en": "The commentators agree on what the deniers meant, but they hear the claim at different strengths. Ibn Kathir uses the language of improbability: yastab'idun, they considered it remote that this could happen once they had passed into decay. As-Sa'di raises the same word to its limit. They deemed it far-fetched, he says, ghayat al-istib'ad, to the utmost degree, walking the road the earlier deniers of resurrection had walked.",
            "bn": "অস্বীকারকারীরা কী বোঝাতে চেয়েছিল, তা নিয়ে তাফসীরকারদের মধ্যে মতভেদ নেই। তবে দাবিটার জোর তাঁরা শোনেন ভিন্ন ভিন্ন মাত্রায়। ইবন কাসীর কথা বলেন অসম্ভাব্যতার ভাষায়: ইয়াসতাবইদূন, পচে ক্ষয়ে যাওয়ার পর এমনটা ঘটবে, তা তারা অনেক দূরের ব্যাপার ভাবত। সা'দী একই শব্দকে তুলে নেন শেষ সীমায়। তিনি বলেন, তারা এটিকে গায়াতুল ইসতিবআদ, অর্থাৎ চরম মাত্রায় অসম্ভব ভেবেছিল। পুনরুত্থান অস্বীকারকারী আগের লোকেরা যে পথে হেঁটেছিল, এরাও হেঁটেছে সে পথেই।"
          },
          {
            "en": "At-Tabari, al-Muyassar and al-Qurtubi put it as a flat negation. At-Tabari spells out what was doubted: being raised from the graves alive, in the very form they had before death. Then he gives their conclusion: this is a thing that will not be. Al-Muyassar and al-Qurtubi use one short formula, hadha la yakunu wa-la yutasawwar: this will not happen and cannot even be conceived. On this reading their claim is not doubt at all, but certainty pointed the other way.",
            "bn": "তাবারী, মুয়াসসার আর কুরতুবী কথাটাকে রাখেন সরাসরি নাকচের আকারে। কোন জিনিসে সন্দেহ, তাবারী তা স্পষ্ট করেন: কবর থেকে জীবিত অবস্থায় ওঠানো, ঠিক মৃত্যুর আগের চেহারায়। তারপর দেন তাদের সিদ্ধান্ত: এমন কিছু হবার নয়। মুয়াসসার আর কুরতুবী ব্যবহার করেন একটি ছোট সূত্র, হাযা লা ইয়াকূনু ওয়া লা ইউতাসাওয়ার: এটা ঘটবে না, কল্পনাও করা যায় না। এই পাঠে তাদের দাবি আসলে সন্দেহই নয়। এ এক নিশ্চিত বিশ্বাস, শুধু উল্টো দিকে।"
          },
          {
            "en": "As-Sa'di adds one small qualifier that matters for anyone who has to answer this doubt. They held, he writes, that it is inconceivable and does not enter the mind, bi-za'mihim, by their claim. The deniers offered their position as the verdict of reason itself. As-Sa'di records it as a claim, not a finding, and that leaves room for reason to answer it on the very ground it chose.",
            "bn": "যাঁকে এ সন্দেহের জবাব দিতে হয়, তাঁর জন্য সা'দী ছোট্ট একটি জরুরি কথা যোগ করেন। তিনি লেখেন, তাদের মতে এটা অকল্পনীয়, বুদ্ধিতে ঢোকে না, বি-যা'মিহিম, অর্থাৎ তাদের দাবি অনুযায়ী। অস্বীকারকারীরা নিজেদের অবস্থানকে পেশ করেছিল খোদ বুদ্ধির রায় হিসেবে। সা'দী সেটাকে লিখে রাখেন দাবি হিসেবে, প্রমাণিত সিদ্ধান্ত হিসেবে নয়। তাতে বুদ্ধির জন্যই সুযোগ থাকে, তারা যে জমিতে দাঁড়িয়েছিল, সেই জমিতেই তার জবাব দেওয়ার।"
          }
        ]
      },
      {
        "h": {
          "en": "Promised, and Never Seen",
          "bn": "ওয়াদা আছে, দেখা নেই"
        },
        "p": [
          {
            "en": "The next verse, 23:83, finishes their speech, and the commentators read it as the reason behind the doubt. At-Tabari has them say: we were promised this promise you make to us, O Muhammad, and our fathers before us were promised it by people who said they were Allah's messengers before you, and we never saw it come true. Al-Baghawi gives nearly the same words, and al-Qurtubi places the earlier promise before the coming of Muhammad ﷺ.",
            "bn": "পরের আয়াত, ২৩:৮৩, তাদের কথা শেষ করে। তাফসীরকারেরা একে পড়েন সন্দেহের পেছনের কারণ হিসেবে। তাবারীর ভাষ্যে তারা বলছে: হে মুহাম্মাদ, তুমি আমাদের যে ওয়াদা দিচ্ছ, সেটা আমাদের আগেও দেওয়া হয়েছে। আমাদের বাপ-দাদাদেরও দিয়েছিল কিছু লোক, যারা নিজেদের তোমার আগের আল্লাহর রাসূল বলে দাবি করত। অথচ আমরা তা কখনো বাস্তবে ঘটতে দেখিনি। বাগাভী প্রায় একই কথা বলেন। আর কুরতুবী জানান, আগের সেই ওয়াদা ছিল মুহাম্মাদ ﷺ-এর আগমনের আগে।"
          },
          {
            "en": "Their last word is asatir al-awwalin, legends of the ancients, and here the glosses differ in colour. At-Tabari: what the ancients wrote down in their books, reports with no soundness or reality to them. As-Sa'di: their tales and evening talk, told to pass the time. Al-Baghawi: the lies of the ancients. Al-Qurtubi: their falsehoods and idle nonsense. Ibn Kathir has them mean that the return is impossible, passed on only by those who took it from the books of the ancients and their inventions.",
            "bn": "তাদের শেষ কথা আসাতীরুল আওয়ালীন, আগের লোকদের উপকথা। এখানে ব্যাখ্যাগুলোর রং আলাদা। তাবারী বলেন, আগের লোকেরা নিজেদের বইয়ে যা লিখে রেখেছে, এমন সব খবর যার কোনো সত্যতা বা বাস্তবতা নেই। সা'দীর মতে, তাদের কিসসা আর রাতের আড্ডার গল্প, যা সময় কাটাতে বলা হয়। বাগাভীর কথায়, আগের লোকদের মিথ্যা। কুরতুবীর কথায়, তাদের বাজে আর অসার কথা। ইবন কাসীরের ব্যাখ্যায় তারা বোঝাতে চেয়েছে, ফিরে আসা অসম্ভব, কথাটা ছড়ায় কেবল তারাই, যারা আগের লোকদের বই আর বানানো গল্প থেকে তা নিয়েছে।"
          },
          {
            "en": "The argument deserves attention because it is still heard. A promise repeated for generations without being seen fulfilled is taken as proof that it is empty. Yet a promise about what happens after death is, by its nature, not seen before death. The fathers who were promised it have gone themselves to the dust and bones of 23:82, and the time set for it has simply not yet come.",
            "bn": "যুক্তিটা মনোযোগ দাবি করে, কারণ আজও তা শোনা যায়। প্রজন্মের পর প্রজন্ম যে ওয়াদা শোনা গেছে অথচ পূরণ হতে দেখা যায়নি, সেটাকে ফাঁকা ওয়াদার প্রমাণ ধরা হয়। কিন্তু মৃত্যুর পরে কী হবে, সে ওয়াদা তো স্বভাবতই মৃত্যুর আগে দেখা যায় না। যে বাপ-দাদাদের এ ওয়াদা দেওয়া হয়েছিল, তারা নিজেরাই এখন ২৩:৮২-এর সেই মাটি আর হাড়। তার নির্ধারিত সময় শুধু এখনো আসেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Answers Set Beside It",
          "bn": "পাশে রাখা জবাব"
        },
        "p": [
          {
            "en": "Ibn Kathir sets the passage beside two others where the same denial is voiced. In 79:11 to 79:14 the deniers ask about becoming crumbled bones and call such a return a losing one; the reply is that it will be a single cry, and they will be on the face of the earth. In 36:77 to 36:79 a man strikes a likeness for Allah and forgets his own creation, asking who will give life to bones once they have rotted. The reply: \"He will give them life who produced them the first time.\"",
            "bn": "ইবন কাসীর অংশটিকে আরও দুটি জায়গার পাশে রাখেন, যেখানে একই অস্বীকার উচ্চারিত হয়েছে। ৭৯:১১ থেকে ৭৯:১৪ আয়াতে অস্বীকারকারীরা জিজ্ঞেস করে, পচা-গলা হাড় হয়ে গেলেও কি? তারপর বলে, তাহলে তো সে ফেরা হবে লোকসানের ফেরা। জবাব আসে: সে তো কেবল এক প্রচণ্ড ধমক, আর অমনি তারা জমিনের উপর। ৩৬:৭৭ থেকে ৩৬:৭৯ আয়াতে এক লোক আল্লাহর জন্য উপমা টানে আর নিজের সৃষ্টির কথা ভুলে যায়। সে জিজ্ঞেস করে, হাড় পচে গেলে কে তাকে জীবন দেবে? জবাব: 'তিনিই জীবন দেবেন, যিনি প্রথমবার তা সৃষ্টি করেছেন।'"
          },
          {
            "en": "As-Sa'di, writing on 23:83, meets the deniers' \"we never saw it\" head on. Allah, he says, showed them signs greater than the resurrection, and signs like it. He then cites three: the creation of the heavens and the earth is greater than the creation of mankind (40:57); the man who strikes a likeness and forgets his own creation (36:78); and the earth you see lifeless, which stirs and swells when water is sent down on it (22:5).",
            "bn": "২৩:৮৩-এর আলোচনায় সা'দী অস্বীকারকারীদের 'আমরা তো দেখিনি' কথাটার মুখোমুখি জবাব দেন। তিনি বলেন, আল্লাহ তাদের এমন নিদর্শন দেখিয়েছেন, যা পুনরুত্থানের চেয়েও বড়, আবার এমন নিদর্শনও, যা ঠিক তার মতো। তারপর তিনি তিনটি আয়াত আনেন। আসমান ও জমিনের সৃষ্টি মানুষ সৃষ্টির চেয়ে বড় (৪০:৫৭)। যে লোক উপমা টানে আর নিজের সৃষ্টির কথা ভুলে যায় (৩৬:৭৮)। আর তুমি জমিনকে দেখো শুকনো, মরা, তারপর তার উপর পানি নামালেই তা নড়ে ওঠে, ফুলে ওঠে (২২:৫)।"
          },
          {
            "en": "The two sets of references make the same move. Neither treats the question as unanswerable or the questioner as beneath a reply. Each sets the thing doubted beside a thing already granted: a first creation nobody denies, heavens far vaster than a human frame, a field that was dead last month and is green today. The deniers' premise, that dust cannot live, is met by dust that visibly does.",
            "bn": "দুই দফা উদ্ধৃতি আসলে একই কাজ করে। কোনোটাই প্রশ্নটাকে জবাবের অযোগ্য ভাবে না, প্রশ্নকারীকেও জবাব পাওয়ার অযোগ্য ভাবে না। দুটিই সন্দেহের বিষয়টিকে রাখে এমন কিছুর পাশে, যা আগেই মেনে নেওয়া: প্রথমবারের সৃষ্টি, যা কেউ অস্বীকার করে না; মানুষের শরীরের চেয়ে বহু গুণ বিশাল আসমান; গত মাসে মরে থাকা যে মাঠ আজ সবুজ। মাটি জীবিত হতে পারে না, অস্বীকারকারীদের এই ধারণার জবাব দেয় সেই মাটিই, যা চোখের সামনে জীবিত হয়ে ওঠে।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Bone That Remains",
          "bn": "যে একটি হাড় থেকে যায়"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it. One sound narration in Sahih al-Bukhari speaks to the very image the deniers chose, and it is given here as a general report about the resurrection, not as an explanation tied to 23:82. Abu Hurayra (RA) reports that the Messenger of Allah ﷺ said: \"Between the two sounds of the trumpet, there will be forty.\" Asked whether he meant forty days, months or years, Abu Hurayra declined each time to say.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে কোনো হাদীস জোড়েনি। তবে সহীহ বুখারীর একটি বিশুদ্ধ বর্ণনা ঠিক সেই ছবিটার কথা বলে, যা অস্বীকারকারীরা বেছে নিয়েছিল। বর্ণনাটি এখানে আনা হচ্ছে পুনরুত্থান সম্পর্কে একটি সাধারণ বর্ণনা হিসেবে, ২৩:৮২-এর ব্যাখ্যা হিসেবে নয়। আবু হুরায়রা (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: 'শিঙার দুই ফুঁকের মাঝে থাকবে চল্লিশ।' চল্লিশ দিন, মাস, না বছর, এ প্রশ্ন করা হলে প্রতিবারই আবু হুরায়রা বলতে অস্বীকার করেন।"
          },
          {
            "en": "The narration goes on: \"Then (after this period) Allah will send water from the sky and then the dead bodies will grow like vegetation grows, There is nothing of the human body that does not decay except one bone; that is the little bone at the end of the coccyx of which the human body will be recreated on the Day of Resurrection\" (al-Bukhari 4935). Al-Bukhari placed it in his Sahih.",
            "bn": "বর্ণনাটি এরপর বলে: 'তারপর আল্লাহ আকাশ থেকে পানি নামাবেন। তখন মৃতরা গজিয়ে উঠবে, যেমন শাকসবজি গজায়। মানুষের শরীরের সবকিছুই পচে যায়, কেবল একটি হাড় ছাড়া। সেটি মেরুদণ্ডের একেবারে শেষ প্রান্তের ছোট্ট হাড়, যা থেকে কিয়ামতের দিন মানুষকে আবার জুড়ে গড়া হবে' (বুখারী ৪৯৩৫)। ইমাম বুখারী বর্ণনাটি তাঁর সহীহ গ্রন্থে স্থান দিয়েছেন।"
          },
          {
            "en": "The report does not argue with the deniers; it describes. Their picture was a body gone to dust and bones, with nothing left to raise. The hadith answers with rain and growth, the same image as-Sa'di drew from 22:5, and with the detail that something of each person is kept back from decay. What the deniers took as the end of the matter is, in this report, the place the second creation begins.",
            "bn": "বর্ণনাটি অস্বীকারকারীদের সঙ্গে তর্ক করে না, শুধু ছবি আঁকে। তাদের ছবিতে ছিল মাটি আর হাড়ে পরিণত এক শরীর, ওঠানোর মতো কিছুই আর বাকি নেই। হাদীস জবাব দেয় বৃষ্টি আর গজিয়ে ওঠার ছবি দিয়ে, যে ছবি সা'দী ২২:৫ থেকে টেনেছিলেন। সঙ্গে আছে এই খুঁটিনাটি যে, প্রতিটি মানুষের কিছু একটা পচন থেকে রক্ষা পায়। অস্বীকারকারীরা যেখানে সব শেষ ধরে নিয়েছিল, এ বর্ণনায় দ্বিতীয় সৃষ্টি শুরু হয় ঠিক সেখান থেকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Doubt, Not the Doubter",
          "bn": "জবাব সন্দেহের, অপমান নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what particular deniers said, the Makkans who answered the Prophet ﷺ or the earlier peoples whose words they repeated, and it describes them in the past. It licenses nothing against any living person or community, and it gives no warrant to mock, shame or harm anyone who voices this doubt today. The Qur'an's own response in these passages is an argument, offered to people who had not yet accepted it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করছে নির্দিষ্ট কিছু অস্বীকারকারীর কথা। তারা হয় মক্কার সেই লোকেরা, যারা নবী ﷺ-কে জবাব দিয়েছিল, নয়তো আগের সেই জাতিগুলো, যাদের কথা এরা আওড়েছে। আর বর্ণনাটা অতীতের। আজ বেঁচে থাকা কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজ কেউ এ সন্দেহের কথা মুখে আনলে তাকে ঠাট্টা করার, লজ্জা দেওয়ার বা কষ্ট দেওয়ার কোনো ছাড়পত্রও এতে নেই। এই অংশগুলোতে কুরআনের নিজের জবাবটা হলো যুক্তি, যা দেওয়া হয়েছিল এমন মানুষদের, যারা তখনো তা মেনে নেয়নি।"
          },
          {
            "en": "The question in 23:82 also lives in believers, in quieter forms: at a funeral, in a long illness, awake late at night. The verse does not shame it out of anyone. It shows where the deniers' version came from, a saying inherited and repeated without being weighed, and the surrounding verses show what weighs against it: the One who gives life and causes death, and a first creation nobody disputes.",
            "bn": "২৩:৮২-এর প্রশ্নটা মুমিনের মনেও বাস করে, তবে চুপিচুপি। জানাজায় দাঁড়িয়ে, দীর্ঘ অসুখের দিনে, গভীর রাতে ঘুম না এলে। আয়াত কাউকে লজ্জা দিয়ে প্রশ্নটা তাড়ায় না। বরং দেখায়, অস্বীকারকারীদের প্রশ্নটা এসেছিল কোথা থেকে: উত্তরাধিকারে পাওয়া একটা কথা, যা যাচাই না করেই আওড়ানো হয়েছে। আর আশপাশের আয়াতগুলো দেখায়, এর বিপরীতে পাল্লায় কী আছে: যিনি জীবন দেন আর মৃত্যু ঘটান, তিনি, আর প্রথমবারের সেই সৃষ্টি, যা নিয়ে কারও আপত্তি নেই।"
          },
          {
            "en": "The practical lesson is twofold. When the doubt rises in oneself, it is to be brought to the evidence rather than buried. When it is voiced by someone else, it is to be met as the commentators met it, with reasons, patience and a reminder of what the listener already knows, and the rest left to Allah, to whom, as 23:79 says, each of us will be gathered.",
            "bn": "এখান থেকে কাজের শিক্ষা দুটি। সন্দেহটা যখন নিজের মনে জাগে, তখন তাকে চাপা না দিয়ে প্রমাণের সামনে নিয়ে যেতে হবে। আর অন্য কেউ যখন তা মুখে আনে, তখন তার জবাব দিতে হবে সেভাবে, যেভাবে তাফসীরকারেরা দিয়েছেন: যুক্তি দিয়ে, ধৈর্য নিয়ে, আর শ্রোতা আগে থেকেই যা জানে তা মনে করিয়ে দিয়ে। বাকিটা ছেড়ে দিতে হবে আল্লাহর হাতে, ২৩:৭৯ যেমন বলে, যাঁর কাছে আমাদের প্রত্যেককে একত্র করা হবে।"
          }
        ]
      }
    ]
  },
  "23:84": {
    "sections": [
      {
        "h": {
          "en": "The Question Turned Back",
          "bn": "প্রশ্নটা ফিরিয়ে দেওয়া"
        },
        "p": [
          {
            "en": "The surah has just laid out gift upon gift: the ears and eyes and hearts made for us (23:78), a people multiplied and scattered across the earth (23:79), the giving of life, the dealing of death, the steady turning of night into day (23:80). To all of it the deniers offered a single reply, that resurrection was nothing but the legends of the ancients (23:83). At this point the response is not a fresh proof stacked upon the others. It is a question put straight back to them, and the Prophet ﷺ is told to ask it aloud: to whom belongs the earth and everyone in it?",
            "bn": "সূরাটি একটু আগেই একের পর এক নিয়ামত সাজিয়ে দিয়েছে: আমাদের জন্য বানানো কান, চোখ আর অন্তর (২৩:৭৮), পৃথিবীজুড়ে ছড়িয়ে দেওয়া অসংখ্য মানুষ (২৩:৭৯), জীবন দেওয়া, মৃত্যু ঘটানো, রাতকে দিনে বদলে দেওয়ার নিরবচ্ছিন্ন পালা (২৩:৮০)। এসবের জবাবে অস্বীকারকারীদের একটাই কথা, পুনরুত্থান তো পুরনো কালের কিসসা ছাড়া কিছু নয় (২৩:৮৩)। এখানে এসে জবাব আর কোনো নতুন প্রমাণ নয়। এবার প্রশ্নটা সরাসরি তাদের দিকেই ফেরানো হলো, আর নবী ﷺ-কে বলা হলো তা উচ্চস্বরে জিজ্ঞেস করতে: এ পৃথিবী আর এর ভেতরে যা কিছু আছে, সব কার?"
          },
          {
            "en": "At-Tabari reads the address with care. God tells His Prophet, he explains, to say to those of his people who denied the Hereafter: to whom belongs the ownership of the earth and whoever is in it of creation, if you truly know its owner? Al-Baghawi names them the people of Makkah and fills in what their knowledge is being measured against — if you know its Creator and its Owner. The single command word, qul, \"say,\" places the question on the Prophet's own tongue, so that it reaches them as a demand for an answer rather than as a musing.",
            "bn": "তাবারী সম্বোধনটা খুব যত্ন করে পড়েন। তিনি বলেন, আল্লাহ তাঁর নবীকে বলছেন তাঁর সেই সম্প্রদায়কে জিজ্ঞেস করতে যারা আখিরাত অস্বীকার করেছিল: এ পৃথিবী আর এর ভেতরে সৃষ্টির যা কিছু আছে, তার মালিকানা কার, যদি সত্যিই তোমরা এর মালিককে জান? বাগভী তাদের চিনিয়ে দেন মক্কার লোক বলে, আর যোগ করেন তাদের জ্ঞান কোন জিনিসের নিরিখে যাচাই হচ্ছে: যদি তোমরা এর স্রষ্টা ও মালিককে জান। ছোট্ট নির্দেশ-শব্দ কুল, অর্থাৎ বল, প্রশ্নটাকে নবীর নিজের মুখে বসিয়ে দেয়, যাতে তা তাদের কাছে পৌঁছায় জবাব চাওয়ার দাবি হয়ে, নিছক ভাবনা হয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Owns the Earth",
          "bn": "পৃথিবীর মালিক কে"
        },
        "p": [
          {
            "en": "The question is about ownership, and the commentators draw out how far it reaches. Al-Muyassar keeps to the plain sense: say to them, to whom does this earth and whoever is in it belong, if you have any knowledge? As-Sa'di widens the lens. Who is the Creator of the earth and all that is upon it, he asks — of animal and plant and lifeless matter, of seas and rivers and mountains; who is the Owner of it, the One who manages and disposes of every part? The verse is asking after the source, the title and the control all at once.",
            "bn": "প্রশ্নটা মালিকানা নিয়ে, আর তাফসীরকারেরা দেখান এর ব্যাপ্তি কতদূর। মুয়াসসার সাদামাটা অর্থেই থাকেন: তাদের বল, এ পৃথিবী আর এর ভেতরে যা আছে, সব কার, যদি তোমাদের কোনো জ্ঞান থাকে? সা'দী পরিধিটা আরও চওড়া করেন। কে এ পৃথিবী আর তার উপরের সব কিছুর স্রষ্টা, তিনি জিজ্ঞেস করেন, জীব উদ্ভিদ ও জড় বস্তুর, সাগর নদী ও পাহাড়ের; কে এর মালিক, যিনি এর প্রতিটি অংশ পরিচালনা করেন ও নিয়ন্ত্রণ করেন? আয়াতটি একই সঙ্গে খোঁজ নিচ্ছে উৎসের, মালিকানার আর নিয়ন্ত্রণের।"
          },
          {
            "en": "As-Sa'di's point is that the question answers itself. Ask these people who created and owns and runs all of this, he says, and they cannot help but reply: Allah, and Allah alone. The verse does not argue them toward the admission; it simply asks, sure of the reply, because the reply is already theirs to give. The earth here stands in for everything a person can see and hold and eventually lose. Its single Owner was never in dispute, not even among the very people the surah has set out to rebuke.",
            "bn": "সা'দীর কথার সার হলো, প্রশ্নটা নিজেই নিজের জবাব। তিনি বলেন, এই লোকদের জিজ্ঞেস করুন, এসব কে সৃষ্টি করেছেন, এর মালিক কে, কে চালান, তারা না বলে পারবে না: আল্লাহ, কেবল আল্লাহ। আয়াত তর্ক করে তাদের এ স্বীকারোক্তির দিকে টেনে আনে না। শুধু জিজ্ঞেস করে, জবাব নিয়ে নিশ্চিত হয়ে, কারণ জবাবটা তো তাদের মুখেই আছে। এখানে পৃথিবী মানে এমন সব কিছু, যা মানুষ দেখে, হাতে ধরে, আর একদিন হারায়। এর একমাত্র মালিক কে, তা নিয়ে কখনো বিতর্ক ছিল না, এমনকি সেই লোকদের মধ্যেও নয়, যাদের তিরস্কার করাই সূরার লক্ষ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "If You Have Knowledge",
          "bn": "যদি তোমরা জান"
        },
        "p": [
          {
            "en": "The clause that closes the question — in kuntum ta'lamun, \"if you should know\" — is easy to hear as doubt, yet it is a challenge aimed at knowledge they already carry. Al-Baghawi supplies its unspoken object: if you know its Creator and its Owner. The wording dares them to speak from what they genuinely hold, not from what they merely profess with the crowd. It is the manner of a questioner who is certain of the answer and wants it spoken plainly, in the open, where the speaker will have to own whatever he has said.",
            "bn": "প্রশ্নের শেষে বসে আছে 'ইন কুনতুম তা'লামূন', অর্থাৎ যদি তোমরা জান। শুনে সহজেই সন্দেহের সুর মনে হয়। অথচ এ আসলে চ্যালেঞ্জ, আর তা ছোড়া হয়েছে এমন জ্ঞানের দিকে, যা তাদের ভেতরে আগে থেকেই আছে। বাগভী এর না-বলা অংশটা জুড়ে দেন: যদি তোমরা এর স্রষ্টা ও মালিককে জান। কথাটা যেন তাদের বলছে: সাহস থাকলে মন থেকে যা সত্যিই মানো, সেখান থেকে বলো, দশজনের সঙ্গে গলা মিলিয়ে মুখে যা বলো, সেখান থেকে নয়। এ এমন প্রশ্নকর্তার ঢং, যিনি জবাব জানেন আর চান তা খোলাখুলি, সবার সামনে বলা হোক, যাতে যে বলবে তাকে নিজের কথার দায় নিতে হয়।"
          },
          {
            "en": "At-Tabari makes that certainty explicit. Having posed the question, he notes, God then tells His Prophet that they will acknowledge the earth to be Allah's in ownership. The proof of the reading is the next verse itself: sayaqulun lillah, \"they will say, to Allah\" (23:85). So \"if you know\" is no open question with its answer in doubt. They know; the surah knows that they know; and the verse is arranged so that their own tongues will pronounce the answer, and in pronouncing it stand as witnesses against themselves.",
            "bn": "তাবারী এই নিশ্চয়তাটা খুলে বলেন। তিনি বলেন, প্রশ্নটা রাখার পর আল্লাহ তাঁর নবীকে জানিয়ে দেন, তারা স্বীকার করবে যে পৃথিবীর মালিক আল্লাহ। এ ব্যাখ্যার প্রমাণ পরের আয়াতেই: 'সাইয়াকূলূনা লিল্লাহ', তারা বলবে, আল্লাহর (২৩:৮৫)। তাই 'যদি তোমরা জান' এমন কোনো খোলা প্রশ্ন নয়, যার জবাব অনিশ্চিত। তারা জানে; সূরাও জানে যে তারা জানে; আর আয়াত এমনভাবে সাজানো, যাতে তাদের নিজেদের মুখেই জবাবটা উচ্চারিত হয়, আর উচ্চারণ করেই তারা নিজেদের বিরুদ্ধে সাক্ষী হয়ে দাঁড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Admission They Withheld",
          "bn": "যে স্বীকৃতি তারা আটকাল"
        },
        "p": [
          {
            "en": "Here is the heart of the passage, and Ibn Kathir states it without hedging. God affirms His oneness and His being alone in creating, controlling and owning, he writes, in order to guide people to the truth that there is no god but He and that worship is due to none but Him. Then he describes the very people being addressed: idolaters who worshipped others alongside God while openly acknowledging His Lordship, granting that He had no partner in it. Their belief was genuine as far as it went, and it stopped just short of the place it was leading.",
            "bn": "এখানেই এ অংশের মূল কথা, আর ইবন কাসীর তা রাখঢাক ছাড়াই বলেন। তিনি লেখেন, আল্লাহ এখানে নিজের একত্ব তুলে ধরেন, আর জানান যে সৃষ্টি, পরিচালনা ও মালিকানায় তিনি একা। উদ্দেশ্য মানুষকে এই সত্যের দিকে পথ দেখানো যে তিনি ছাড়া কোনো ইলাহ নেই, আর ইবাদত তিনি ছাড়া আর কারও প্রাপ্য নয়। এরপর তিনি বর্ণনা করেন ঠিক সেই লোকদের, যাদের এখানে সম্বোধন করা হচ্ছে: তারা মুশরিক, আল্লাহর সঙ্গে অন্যদেরও ইবাদত করত, অথচ খোলাখুলি তাঁর রবত্ব মানত, স্বীকার করত যে এতে তাঁর কোনো শরিক নেই। তাদের বিশ্বাস যতদূর গিয়েছিল, ততদূর খাঁটিই ছিল। কিন্তু যেখানে তাকে পৌঁছানোর কথা, ঠিক তার আগে এসে থেমে গেল।"
          },
          {
            "en": "Ibn Kathir presses the contradiction home. These same people, he says, conceded that the ones they worshipped create nothing, own nothing and control nothing of their own; they worshipped them only, by their own account, \"that they may bring us nearer to Allah\" (39:3). So they had signed over to God the whole earth and everyone upon it, and then directed their worship to what they themselves called powerless. The question of the verse closes on them like a trap sprung by their own confession: whoever owns all things is alone worth the worship.",
            "bn": "ইবন কাসীর স্ববিরোধটা আরও স্পষ্ট করে ধরেন। তিনি বলেন, এই লোকেরাই মানত যে তাদের উপাস্যরা কিছুই সৃষ্টি করে না, কিছুরই মালিক নয়, নিজে থেকে কিছুই চালায় না। তাদের নিজেদের কথায়, তারা ওদের ইবাদত করত শুধু এজন্য, 'যাতে ওরা আমাদের আল্লাহর নিকটবর্তী করে দেয়' (৩৯:৩)। অর্থাৎ গোটা পৃথিবী আর তার সবাইকে তারা আল্লাহর নামে লিখে দিয়েছিল, তারপর ইবাদত দিচ্ছিল এমন কিছুকে, যাকে তারা নিজেরাই অক্ষম বলত। আয়াতের প্রশ্নটা তাদের নিজেদের স্বীকারোক্তিতেই পাতা ফাঁদের মতো তাদের উপর বন্ধ হয়ে আসে: যিনি সব কিছুর মালিক, ইবাদতের যোগ্য কেবল তিনিই।"
          },
          {
            "en": "As-Sa'di frames the same move as an argument built from what they already grant. God has His Prophet reason with them, he writes, from the oneness of Lordship they affirm toward the oneness of worship they deny. They accept that God alone made and owns the vast creation; they refuse Him alone the worship that ought to follow from it. As-Sa'di calls the godhood of a thing that is itself owned the most false of all falsehoods — for whatever is created and possessed cannot possibly be a lord to anyone else.",
            "bn": "সা'দী একই কথাকে দেখান এমন যুক্তি হিসেবে, যা গড়া হয়েছে তাদের নিজেদের মেনে নেওয়া কথা দিয়ে। তিনি লেখেন, আল্লাহ তাঁর নবীকে দিয়ে তাদের সঙ্গে যুক্তি দাঁড় করান: রবত্বের যে একত্ব তারা মানে, সেখান থেকে ইবাদতের সেই একত্বের দিকে, যা তারা মানে না। তারা মানে, এই বিশাল সৃষ্টি কেবল আল্লাহই বানিয়েছেন, তিনিই এর মালিক। অথচ এর স্বাভাবিক দাবি যে ইবাদত, তা কেবল তাঁকে দিতে তারা রাজি নয়। যে জিনিস নিজেই কারও মালিকানায়, তাকে ইলাহ মানাকে সা'দী বলেন সবচেয়ে বড় মিথ্যা। কারণ যা সৃষ্ট আর অধীন, তা কিছুতেই অন্য কারও রব হতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ownership That Never Lapses",
          "bn": "যে মালিকানা ফুরায় না"
        },
        "p": [
          {
            "en": "Al-Qurtubi hears the single question as an announcement of four things at once. By asking to whom the earth belongs, he writes, God is declaring His Lordship, His oneness, His dominion that does not pass away, and His power that does not shift or change. The last two carry the weight. Human ownership always lapses in the end; it is inherited, sold off, seized, or simply outlived by the property it held. What the verse claims for God is a dominion that never expires and a control that never slips from His hand.",
            "bn": "কুরতুবীর কাছে এই একটিমাত্র প্রশ্ন একসঙ্গে চারটি কথার ঘোষণা। তিনি লেখেন, পৃথিবী কার, এ প্রশ্ন করে আল্লাহ ঘোষণা করছেন তাঁর রবত্ব, তাঁর একত্ব, তাঁর এমন কর্তৃত্ব যা কখনো ফুরায় না, আর তাঁর এমন ক্ষমতা যা টলে না, বদলায় না। আসল জোর শেষ দুটিতে। মানুষের মালিকানা একদিন না একদিন ফুরায়। তা ওয়ারিশের হাতে যায়, বিক্রি হয়ে যায়, কেড়ে নেওয়া হয়, নয়তো মালিক চলে যায় আর সম্পত্তিটা থেকে যায়। আয়াত আল্লাহর জন্য দাবি করে এমন কর্তৃত্ব, যার মেয়াদ কখনো ফুরায় না, আর এমন নিয়ন্ত্রণ, যা কখনো তাঁর হাত ফসকে যায় না।"
          },
          {
            "en": "That distinction reaches the reader as much as the Makkans. Everything a person calls \"mine,\" the earth included, is held on a lease that runs out. The Owner the deniers are made to name holds a claim that carries no end date, while every rival claim is temporary by its very nature. To pour worship into what will itself be taken away is to trust a title deed that is already expiring in the hand. Al-Qurtubi's four words gather the entire case for turning toward Him whose dominion does not turn.",
            "bn": "এই পার্থক্য মক্কাবাসীদের যতটা ছোঁয়, পাঠককেও ততটাই। মানুষ যা কিছুকে আমার বলে, পৃথিবীসহ, সবই এমন ইজারায় ধরা যার মেয়াদ ফুরিয়ে আসে। অস্বীকারকারীদের মুখে যে মালিকের নাম উঠবে, তাঁর দাবির কোনো শেষ তারিখ নেই, আর বাকি প্রতিটি দাবিই স্বভাবতই ক্ষণস্থায়ী। যা নিজেই একদিন কেড়ে নেওয়া হবে, তাতে ইবাদত ঢেলে দেওয়া মানে এমন এক দলিলে ভরসা করা যার মেয়াদ হাতে থাকতেই শেষ হয়ে আসছে। কুরতুবীর চারটি শব্দ গুটিয়ে আনে সেই গোটা যুক্তি, যা তাঁরই দিকে ফেরার ডাক দেয় যাঁর কর্তৃত্ব ফেরে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Then Will You Remember",
          "bn": "তবুও কি মনে পড়ে না"
        },
        "p": [
          {
            "en": "The answer \"to Allah\" is not left hanging; 23:85 turns it at once into a summons: \"Say, then will you not remember?\" As-Sa'di reads afala tadhakkarun as a call to return to what they already carry — a knowledge settled in their fitra, their inborn nature, which turning away had only veiled for a season. The truth was never absent from them; it had merely been mislaid beneath habit and distraction. A moment of honest reflection, he says, is enough to bring it back up to the surface.",
            "bn": "'আল্লাহর', এই জবাবকে ঝুলিয়ে রাখা হয় না; ২৩:৮৫ সঙ্গে সঙ্গে একে বানিয়ে দেয় এক আহ্বান: বল, তবুও কি তোমরা স্মরণ করবে না? সা'দী 'আফালা তাযাক্কারূন'-কে পড়েন তাদের ভেতরে আগে থেকেই থাকা জিনিসের দিকে ফেরার ডাক হিসেবে। সে জিনিস এক জ্ঞান, যা তাদের ফিতরাতে, অর্থাৎ জন্মগত স্বভাবে গাঁথা; মুখ ফিরিয়ে নেওয়ার কারণে তা শুধু কিছুদিন ঢাকা পড়ে ছিল। সত্যটা তাদের কাছ থেকে কখনো হারিয়ে যায়নি; শুধু অভ্যাস আর অন্যমনস্কতার নিচে চাপা পড়ে ছিল। তিনি বলেন, এক মুহূর্ত সৎভাবে ভাবলেই তা আবার ভেসে ওঠে।"
          },
          {
            "en": "And what reflection recovers, as-Sa'di adds, is exactly the link the idolaters had severed: that the Owner of all this is the only one deserving of worship, and that offering worship to something owned is baseless from the start. The surah then puts the same question again, of the seven heavens and the Mighty Throne (23:86), and of the sovereignty of all things (23:88), and each time the answer comes back the same, and each time it is met with the same forgetting. A single concession, made and then refused all over again.",
            "bn": "সা'দী যোগ করেন, চিন্তা যা ফিরিয়ে আনে, তা ঠিক সেই যোগসূত্র, যা মুশরিকরা কেটে দিয়েছিল: এই সব কিছুর মালিক যিনি, ইবাদতের যোগ্য একমাত্র তিনিই, আর মালিকানাধীন কোনো কিছুকে ইবাদত দেওয়া গোড়া থেকেই ভিত্তিহীন। এরপর সূরা একই প্রশ্ন আবার করে, সাত আসমান আর মহান আরশ নিয়ে (২৩:৮৬), সব কিছুর রাজত্ব নিয়ে (২৩:৮৮)। প্রতিবার জবাব আসে একই, আর প্রতিবার তা চাপা পড়ে একই ভুলে যাওয়ায়। একটাই স্বীকারোক্তি: দিয়েও আবার নতুন করে অস্বীকার।"
          }
        ]
      },
      {
        "h": {
          "en": "The Right Over Servants",
          "bn": "বান্দার উপর আল্লাহর হক"
        },
        "p": [
          {
            "en": "The very claim the verse presses — that the Owner of all is alone owed worship — is what the Prophet ﷺ named as God's right over His servants. Mu'adh ibn Jabal reported that he was riding behind the Prophet ﷺ when the Prophet asked, \"O Mu'adh, do you know what is Allah's right over His servants?\" Mu'adh answered, \"Allah and His Messenger know best.\" He said, \"Allah's right over His servants is that they worship Him and associate nothing with Him.\" (Sahih al-Bukhari 2856)",
            "bn": "আয়াত যে দাবির উপর জোর দেয়, অর্থাৎ যিনি সব কিছুর মালিক, ইবাদত কেবল তাঁরই প্রাপ্য, নবী ﷺ ঠিক সেটাকেই বলেছেন বান্দাদের উপর আল্লাহর হক। মুআয ইবন জাবাল (রাঃ) বর্ণনা করেন, তিনি একটা গাধার পিঠে নবী ﷺ-এর পেছনে বসে ছিলেন। তখন নবী ﷺ জিজ্ঞেস করলেন, হে মুআয, তুমি কি জান বান্দাদের উপর আল্লাহর হক কী? মুআয বললেন, আল্লাহ ও তাঁর রাসূলই ভালো জানেন। তিনি বললেন, বান্দাদের উপর আল্লাহর হক হলো, তারা তাঁর ইবাদত করবে আর তাঁর সঙ্গে কিছুই শরিক করবে না। (সহীহ বুখারী ২৮৫৬)"
          },
          {
            "en": "The hadith stands on the very ground the verse has cleared. The Makkans had already granted the first half — that God alone owns and sustains — and the Prophet ﷺ simply states the conclusion they refused to draw: that this owning God be worshipped, with nothing set beside Him. Mu'adh then asked whether he might carry the good news on to people; the Prophet ﷺ told him not to, lest they lean upon it and grow slack in their deeds. To know the right, the exchange makes plain, is not yet to render it.",
            "bn": "আয়াত যে জমি সাফ করে দিয়েছে, হাদিসটি দাঁড়িয়ে আছে ঠিক সেখানেই। মক্কাবাসীরা প্রথম অর্ধেকটা আগেই মেনে নিয়েছিল: কেবল আল্লাহই মালিক, তিনিই রিজিক দেন। নবী ﷺ শুধু সেই সিদ্ধান্তটা বলে দেন, যা তারা টানতে রাজি ছিল না: এই মালিক আল্লাহরই ইবাদত হোক, তাঁর পাশে আর কিছু না বসিয়ে। এরপর মুআয জিজ্ঞেস করলেন, এই সুসংবাদ তিনি মানুষকে জানিয়ে দেবেন কি না। নবী ﷺ তাঁকে নিষেধ করলেন, পাছে তারা এর উপর ভরসা করে আমলে ঢিলে হয়ে যায়। এ কথোপকথন পরিষ্কার করে দেয়: হক জানলেই হক আদায় হয়ে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Answer Life Gives",
          "bn": "জীবন যে জবাব দেয়"
        },
        "p": [
          {
            "en": "Read honestly, the verse is less a report on the Makkans than a mirror held up to a fault they merely show in its sharpest form. A person can hold, and hold sincerely, that God owns and runs everything, and still pass a whole week seeking from work, from people, from his own fears exactly what only their Owner can give. That is belief halted just short of its own logic, the same half-step the idolaters took. \"To whom belongs the earth?\" is meant to be answered not once with the tongue but daily with the life.",
            "bn": "সৎভাবে পড়লে আয়াতটি যতটা না মক্কাবাসীদের নিয়ে খবর, তার চেয়ে বেশি একটা আয়না। যে দোষ তাদের মধ্যে সবচেয়ে প্রকট হয়ে দেখা দিয়েছিল, আয়াত সেই দোষটাই আমাদের সামনে ধরে। একজন মানুষ মন থেকে, সত্যি সত্যিই বিশ্বাস করতে পারে যে আল্লাহই সব কিছুর মালিক আর পরিচালক। তবু গোটা একটা সপ্তাহ কাটিয়ে দিতে পারে কাজের কাছে, মানুষের কাছে, নিজের ভয়ের কাছে ঠিক সেটা চেয়ে, যা কেবল এসবের মালিকই দিতে পারেন। এ হলো নিজের যুক্তির ঠিক আগে থমকে যাওয়া বিশ্বাস, মুশরিকরা যে আধা পা ফেলেছিল, সেই একই আধা পা। 'পৃথিবী কার?' এ প্রশ্নের জবাব একবার মুখে দিলে হবে না; দিতে হবে প্রতিদিন, জীবন দিয়ে।"
          },
          {
            "en": "One thing must be said plainly, in fairness to the text. The verse describes the inconsistency of a particular people who heard the Prophet ﷺ and withheld worship; it names a sickness of the heart, and it licenses nothing against any living person or community who believes otherwise. Its edge is turned first upon the reader. Before I ask where anyone else concedes God in word and denies Him in deed, the verse asks it of me, and it waits for the answer that my week, and not my tongue, will finally give.",
            "bn": "আয়াতের প্রতি ইনসাফ করতে একটা কথা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে একটি নির্দিষ্ট সম্প্রদায়ের স্ববিরোধ, যারা নবী ﷺ-এর কথা শুনেছিল, অথচ ইবাদত আল্লাহকে দেয়নি। এটি মনের একটা রোগের নাম দেয়। ভিন্ন বিশ্বাসের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। এর ধার সবার আগে পাঠকের দিকেই ফেরানো। অন্য কে কোথায় মুখে আল্লাহকে মানে আর কাজে অস্বীকার করে, সে প্রশ্ন তোলার আগে আয়াত প্রশ্নটা করে আমাকেই। আর অপেক্ষা করে সেই জবাবের, যা শেষ পর্যন্ত আমার জিভ নয়, আমার সপ্তাহটাই দেবে।"
          }
        ]
      }
    ]
  },
  "23:86": {
    "sections": [
      {
        "h": {
          "en": "From the Earth to the Heavens",
          "bn": "মাটি ছেড়ে আসমানের দিকে"
        },
        "p": [
          {
            "en": "The deniers of 23:82 and 23:83 asked whether dust and bones could really be raised, and called the promise legends of the ancients. The reply comes as three questions, each put into the Prophet's ﷺ mouth with qul, say. The first, in 23:84, asked about the earth and whoever is in it, and it has its own reflection in this collection, as does the third, in 23:88. This verse is the second, and it lifts the eyes: qul man rabbu as-samawati as-sab'i wa-rabbu al-'arshi al-'azim. Say: who is Lord of the seven heavens, and Lord of the mighty Throne?",
            "bn": "২৩:৮২ ও ২৩:৮৩ আয়াতে অস্বীকারকারীরা প্রশ্ন তুলেছিল, মাটি আর হাড় হয়ে যাওয়ার পর সত্যিই কি আবার ওঠানো হবে? প্রতিশ্রুতিটাকে তারা বলেছিল আগের কালের কিসসা। জবাব আসে তিনটি প্রশ্নের আকারে, আর প্রতিটির শুরুতে নবী ﷺ-কে বলা হয়: কুল, বলুন। প্রথম প্রশ্ন ২৩:৮৪ আয়াতে, পৃথিবী আর তার অধিবাসীদের নিয়ে। তৃতীয়টি ২৩:৮৮ আয়াতে। দুটির আলোচনাই এ সংকলনে আলাদাভাবে আছে। এ আয়াত দ্বিতীয় প্রশ্ন, আর এটি চোখ তুলে দেয় উপরের দিকে: কুল মান রাব্বুস সামাওয়াতিস সাব'ই ওয়া রাব্বুল আরশিল আযীম। বলুন, সাতটি আসমানের রব কে, আর মহান আরশের রব কে?"
          },
          {
            "en": "The wording shifts as it climbs. The first question asked li-man, to whom does the earth belong, a question of ownership. This verse asks man rabb, who is Lord, and it says rabb twice, once for the heavens and again for the Throne, as if each needed its own claim. At-Tabari keeps the frame of the whole exchange: God tells His Prophet, say to them, O Muhammad, who is Lord of the seven heavens, and Lord of the Throne that encompasses all of that? The answer they give, and the two ways it is read, belong to 23:87.",
            "bn": "প্রশ্ন যত উপরে ওঠে, শব্দও তত বদলায়। প্রথম প্রশ্ন ছিল লিমান, পৃথিবী কার? সেটা মালিকানার প্রশ্ন। এখানে প্রশ্ন মান রাব্ব, রব কে? আর রব শব্দটা আসে দুবার, একবার আসমানের জন্য, আরেকবার আরশের জন্য। যেন দুটোর প্রত্যেকটির উপর আলাদা করে তাঁর দাবি জানানো দরকার। তাবারী গোটা কথোপকথনের কাঠামোটা ধরে রাখেন। আল্লাহ তাঁর নবীকে বলছেন: হে মুহাম্মাদ, তাদের বলুন, সাতটি আসমানের রব কে, আর সেই আরশের রব কে, যা এ সবকিছুকে ঘিরে আছে? তারা কী উত্তর দেবে, আর সেই উত্তর দুইভাবে পড়ার কথা, সেটা ২৩:৮৭ আয়াতের আলোচনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Lights That Travel and Stand",
          "bn": "চলমান আর স্থির আলো"
        },
        "p": [
          {
            "en": "As-Sa'di fills the heavens before he moves on. Lord of the seven heavens, he writes, and of what is in them: the luminaries, the planets that travel, and the stars that stay fixed. Then the Throne, which he calls the highest of created things, the widest and the greatest. And he turns the verse into the question the deniers could not escape: who created all of that, who manages it, and who turns it about with every kind of governing? Ibn Kathir notes that the deniers admitted their objects of worship could create nothing and control nothing.",
            "bn": "সা'দী আসমানগুলোকে খালি রেখে এগোন না। সাতটি আসমানের রব, তিনি লেখেন, আর তাদের ভেতরে যা কিছু আছে তারও: আলো ছড়ানো জ্যোতিষ্ক, ঘুরে চলা গ্রহ, আর জায়গায় স্থির তারা। তারপর আরশ, যাকে তিনি বলেন সব সৃষ্টির মধ্যে সবচেয়ে উঁচু, সবচেয়ে প্রশস্ত, সবচেয়ে বড়। এরপর আয়াতটাকে তিনি এমন প্রশ্নে পরিণত করেন, যা এড়ানোর পথ অস্বীকারকারীদের ছিল না: এ সব কে সৃষ্টি করেছেন, কে পরিচালনা করেন, আর নানা রকম ব্যবস্থাপনায় কে এগুলো ঘুরিয়ে চালান? ইবন কাসীর জানান, যাদের তারা পূজা করত, তারা কিছু সৃষ্টি করতে পারে না, কোনো কিছুর উপর তাদের নিয়ন্ত্রণ নেই, এ কথা তারা নিজেরাই মানত।"
          },
          {
            "en": "Ibn Kathir reads the same heavens as the upper world. Who is the Creator of al-'alam al-'ulwi, he asks, with the shining stars in it and the angels who submit to Him in all its regions and directions? His heavens are not only lit but peopled, and peopled by worshippers. The detail matters for what follows. Al-Qurtubi, in the text filed under this verse, explains the rebuke of 23:87 by recalling what the deniers claimed: that the angels were Allah's daughters, while they disliked daughters for themselves.",
            "bn": "ইবন কাসীর একই আসমানকে দেখেন উর্ধ্বজগৎ হিসেবে। আল-আলামুল উলভীর স্রষ্টা কে, তিনি প্রশ্ন করেন, যেখানে আছে ঝলমলে তারা, আর আছে ফেরেশতারা, যারা তার সব প্রান্তে, সব দিকে তাঁর সামনে বিনীত? তাঁর বর্ণনায় আসমান শুধু আলোয় ভরা নয়, সেখানে বাসিন্দাও আছে, আর তারা সবাই ইবাদতকারী। পরের কথাটার জন্য এ খুঁটিনাটি জরুরি। কুরতুবী এ আয়াতের ঘরে রাখা লেখায় ২৩:৮৭ আয়াতের ধমকটা ব্যাখ্যা করেন অস্বীকারকারীদের এক দাবি মনে করিয়ে দিয়ে। তারা বলত, ফেরেশতারা আল্লাহর কন্যা, অথচ নিজেদের জন্য কন্যাসন্তান তারা অপছন্দ করত।"
          },
          {
            "en": "Set side by side, the two notes sharpen each other, though neither mufassir joins them himself. The angels the deniers made into His daughters are, in Ibn Kathir's picture, the very creatures bowed in submission across the heavens of which He is Lord. To ask who is Lord of the seven heavens is already to ask who is Lord of the angels in them. That link is the reader's inference and is offered only as such; the full rebuke, afala tattaqun, will you not then fear Him, has its own verse.",
            "bn": "দুটো কথা পাশাপাশি রাখলে একটা আরেকটাকে ধারালো করে, যদিও দুই মুফাসসিরের কেউই নিজে এ দুটো জোড়া দেননি। অস্বীকারকারীরা যে ফেরেশতাদের আল্লাহর কন্যা বানিয়েছিল, ইবন কাসীরের ছবিতে তারাই সেই সৃষ্টি, যারা আসমানের সব দিকে তাঁর সামনে মাথা নত করে আছে। আর সেই আসমানের রব তিনিই। তাই সাতটি আসমানের রব কে, এ প্রশ্নের ভেতরেই আছে আরেক প্রশ্ন: সেখানকার ফেরেশতাদের রব কে? এ সংযোগটা পাঠকের নিজের অনুমান, শুধু সেভাবেই রাখা হলো। পুরো ধমকটা, আফালা তাত্তাকূন, তবুও কি তোমরা তাঁকে ভয় করবে না, তার নিজের আয়াতেই আলোচিত হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Roof Over Created Things",
          "bn": "সৃষ্টিজগতের মাথার উপরের ছাদ"
        },
        "p": [
          {
            "en": "Then the Throne. Ibn Kathir calls it saqf al-makhluqat, the roof of created things. Al-Muyassar gives a one-line gloss: the Throne, which is the greatest of created things and the highest. As-Sa'di, as above, adds that it is the widest. At-Tabari's word is al-muhit, the encompassing: the Throne that surrounds all of that, meaning the seven heavens just named. Four commentators, then, agree on the outline: the Throne stands above the heavens and around them. Al-Muyassar and as-Sa'di add that it is the greatest of all that has been made.",
            "bn": "এরপর আরশ। ইবন কাসীর একে বলেন সাকফুল মাখলূকাত, সৃষ্টিজগতের ছাদ। মুয়াসসার এক লাইনে ব্যাখ্যা দেয়: সেই আরশ, যা সৃষ্টির মধ্যে সবচেয়ে বড় আর সবচেয়ে উঁচু। সা'দী, আগেই যেমন দেখা গেল, যোগ করেন যে এটি সবচেয়ে প্রশস্তও। তাবারীর শব্দ আল-মুহীত, অর্থাৎ যা ঘিরে রাখে। আরশ এ সবকিছুকে বেষ্টন করে আছে, মানে এইমাত্র যে সাতটি আসমানের নাম এল সেগুলোকে। তাহলে চারজন তাফসীরকার মূল রেখায় একমত: আরশ আসমানের উপরে, আসমানকে ঘিরে। মুয়াসসার আর সা'দী আরও বলেন, যা কিছু বানানো হয়েছে তার মধ্যে এটিই সবচেয়ে বড়।"
          },
          {
            "en": "Each of those glosses keeps a line the verse itself draws. The Throne is called the greatest of the makhluqat, the created things: it is immense, but it is made. The verse does not offer the Throne for worship; it calls Allah its Lord, rabb al-'arsh. Whatever is highest and widest in all existence is still something He owns and sustains. The deniers could look up and be awed by the sky, but the question asks them to look past the sky and past its roof, to the Lord of both.",
            "bn": "এ ব্যাখ্যাগুলোর প্রতিটি সেই সীমারেখা মেনে চলে, যা আয়াত নিজেই টেনে দিয়েছে। আরশকে বলা হয়েছে মাখলূকাতের মধ্যে সবচেয়ে বড়, অর্থাৎ সৃষ্টির মধ্যে। বিশাল, কিন্তু বানানো। আয়াত আরশকে ইবাদতের জন্য সামনে আনে না। আল্লাহকে বলে তার রব, রাব্বুল আরশ। গোটা অস্তিত্বে যা সবচেয়ে উঁচু, সবচেয়ে প্রশস্ত, সেটাও তাঁরই মালিকানায়, তাঁরই ধরে রাখা। অস্বীকারকারীরা উপরে তাকিয়ে আকাশ দেখে বিস্মিত হতে পারত। কিন্তু প্রশ্নটা তাদের বলে আকাশ ছাড়িয়ে, তার ছাদ ছাড়িয়ে আরও দূরে তাকাতে, সেই সত্তার দিকে যিনি দুটোরই রব।"
          },
          {
            "en": "Ibn Kathir illustrates the roof with a narration that Abu Dawud records, in which a Bedouin asks the Prophet ﷺ to pray for rain. Abu Dawud's own remark after it concerns which of its chains carries the correct wording, and he gives it no other grading; this article quotes nothing from it and builds nothing on it. No tafsir fetched for this verse attaches a sound hadith to it. A general narration that uses the verse's own phrase appears further below, marked as such.",
            "bn": "ছাদের ছবিটা বোঝাতে ইবন কাসীর আবু দাউদের সংকলিত একটি বর্ণনা আনেন। তাতে এক বেদুইন নবী ﷺ-এর কাছে বৃষ্টির জন্য দোয়া চায়। বর্ণনার পর আবু দাউদ নিজে যে মন্তব্য করেন, তা শুধু এটুকু নিয়ে যে কোন সনদে শব্দগুলো ঠিকভাবে এসেছে। এর বাইরে তিনি কোনো মান নির্ধারণ করেননি। এ লেখা ওই বর্ণনা থেকে কিছু উদ্ধৃত করে না, তার উপর কিছু দাঁড় করায়ও না। এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি। আয়াতের নিজের শব্দবন্ধটা যে সাধারণ একটি বর্ণনায় আছে, তা সামনে আসছে, সাধারণ বর্ণনা বলেই চিহ্নিত করে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Measure Beyond Any Creature",
          "bn": "কোনো সৃষ্টি যে মাপ জানে না"
        },
        "p": [
          {
            "en": "Why the word 'arsh? Ibn Kathir relays from ad-Dahhak, from Ibn 'Abbas, that it was named 'arsh for its height, irtifa'. He then gives, with a chain through Ibn Abi Hatim to Sa'id ibn Jubayr, a second saying of Ibn 'Abbas: al-'arsh la yaqdiru ahadun qadrahu, no one can measure the Throne's extent; in another version, no one except Allah, Mighty and Majestic. That second line may be the most useful sentence in the whole passage. It describes the Throne's size only by saying that no creature's measure reaches it.",
            "bn": "আরশ নামটা কেন? ইবন কাসীর দাহহাকের সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন, উচ্চতার কারণে এর নাম আরশ, ইরতিফা'। তারপর ইবন আবী হাতিমের সনদে, সাঈদ ইবন জুবাইর হয়ে, ইবন আব্বাসের (রাঃ) আরেকটি কথা আনেন: আল-আরশু লা ইয়াকদিরু আহাদুন কাদরাহু, আরশের পরিমাপ কেউ করতে পারে না। আরেক বর্ণনায় আছে, মহান ও মহিমান্বিত আল্লাহ ছাড়া কেউ নয়। গোটা আলোচনায় এই দ্বিতীয় কথাটাই হয়তো সবচেয়ে কাজের। আরশ কত বড়, তা এটি বলে শুধু এভাবে: কোনো সৃষ্টির মাপ সেখানে পৌঁছায় না।"
          },
          {
            "en": "Others reached for images. Ibn Kathir relays from Mujahid that the heavens and the earth, set within the Throne, are only like a ring lying in open desert, and from Ka'b al-Ahbar that they are in the Throne like a lamp hung between sky and earth. He also cites, without naming who recorded it, a narration comparing the heavens with the Kursi and the Kursi with the Throne; since no source is given for it there, this article does not quote it. The images all press one point: what looks vast to us is small beside what lies above it.",
            "bn": "অন্যরা উপমার আশ্রয় নিয়েছেন। ইবন কাসীর মুজাহিদ থেকে আনেন, আরশের ভেতরে আসমান আর জমিন যেন খোলা মরুভূমিতে পড়ে থাকা একটা আংটি। কা'ব আল-আহবার থেকে আনেন, আরশের ভেতরে এগুলো যেন আকাশ আর মাটির মাঝে ঝুলে থাকা একটা প্রদীপ। কে সংকলন করেছেন তা না বলেই তিনি আরেকটি বর্ণনা উল্লেখ করেন, যাতে আসমানকে কুরসির সঙ্গে আর কুরসিকে আরশের সঙ্গে তুলনা করা হয়েছে। সেখানে কোনো সূত্র দেওয়া নেই বলে এ লেখা সেটি উদ্ধৃত করে না। সব উপমার কথা একটাই: আমাদের চোখে যা বিশাল, তার উপরে যা আছে তার পাশে তা নিতান্ত ছোট।"
          },
          {
            "en": "Ibn Kathir also passes on, from unnamed members of the early generations, a figure of fifty thousand years' journey across the Throne, and a report that it is made of red ruby. He names no one for either, and nothing here is built on them. The firmer ground is the line he gives from Ibn 'Abbas. The verse itself offers no measurement at all. It gives one adjective, al-'azim, and leaves the reader with a size the mind is not asked to complete, only to bow before.",
            "bn": "পূর্বসূরিদের মধ্যে নাম না বলা কারও কারও কথা হিসেবে ইবন কাসীর আরও দুটো জিনিস আনেন। একটি হলো আরশের এক প্রান্ত থেকে অন্য প্রান্ত পঞ্চাশ হাজার বছরের পথ। অন্যটি হলো, আরশ লাল ইয়াকুত পাথরের তৈরি। কোনোটির জন্যই তিনি কারও নাম বলেননি, আর এ লেখা এগুলোর উপর কিছু দাঁড় করায় না। ভরসার জায়গা হলো ইবন আব্বাস (রাঃ) থেকে আনা সেই কথাটি। আয়াত নিজে কোনো মাপই দেয় না। দেয় একটি বিশেষণ, আল-আযীম। তারপর পাঠককে রেখে যায় এমন এক বিশালতার সামনে, যার হিসাব মেলানো মনের কাজ নয়। মনের কাজ সেখানে মাথা নত করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Mighty Here, Noble at the Close",
          "bn": "এখানে মহান, শেষে সম্মানিত"
        },
        "p": [
          {
            "en": "That adjective has a partner. Ibn Kathir notes that here the Throne is al-'azim, which he glosses as al-kabir, the great, while at the close of the surah, in 23:116, it is al-karim, which he explains as al-hasan al-bahi, beautiful and radiant. The Throne, he concludes, gathers greatness in breadth and in height together with a dazzling beauty. One surah gives two descriptions. In the middle of an argument with deniers, the word chosen is size; in the closing praise, the word chosen is beauty.",
            "bn": "ওই বিশেষণের একটা জোড়া আছে। ইবন কাসীর দেখান, এখানে আরশ আল-আযীম, যার ব্যাখ্যা তিনি দেন আল-কাবীর, বড়। আর সূরার শেষে, ২৩:১১৬ আয়াতে, আরশ আল-কারীম, যার অর্থ তিনি বলেন আল-হাসানুল বাহী, সুন্দর ও উজ্জ্বল। তাঁর সিদ্ধান্ত: আরশের মধ্যে একসঙ্গে আছে বিস্তার ও উচ্চতার বিশালতা, আর চোখ ধাঁধানো সৌন্দর্য। একই সূরায় দুই বর্ণনা। অস্বীকারকারীদের সঙ্গে যুক্তির মাঝখানে বেছে নেওয়া হয়েছে আকারের শব্দ। আর শেষের প্রশংসায় বেছে নেওয়া হয়েছে সৌন্দর্যের শব্দ।"
          },
          {
            "en": "To this Ibn Kathir adds a saying of Ibn Mas'ud (RA), given there without a chain: with your Lord there is neither night nor day, and the light of the Throne is from the light of His Face. Only six verses earlier, 23:80 reminded the deniers that the alternation of night and day is His. Here the One who turns night into day is not Himself measured by it. The second question of the passage, then, does not only point upward. It points to a Lord who is not counted out in the hours that count out His creatures.",
            "bn": "এর সঙ্গে ইবন কাসীর ইবন মাসউদের (রাঃ) একটি কথা যোগ করেন, সেখানে কোনো সনদ ছাড়াই: তোমাদের রবের কাছে রাত নেই, দিনও নেই, আর আরশের আলো তাঁর চেহারার নূর থেকে। মাত্র ছয়টি আয়াত আগে ২৩:৮০ অস্বীকারকারীদের মনে করিয়ে দিয়েছিল, রাত আর দিনের পালাবদল তাঁরই হাতে। এখানে দেখা যায়, যিনি রাতকে দিনে বদলান, সেই পালাবদল দিয়ে তাঁকে মাপা যায় না। তাই এ অংশের দ্বিতীয় প্রশ্ন শুধু উপরের দিকে ইশারা করে না। ইশারা করে এমন এক রবের দিকে, সৃষ্টির ঘণ্টা-মিনিট যাঁর উপর খাটে না।"
          }
        ]
      },
      {
        "h": {
          "en": "When Distress Closes In",
          "bn": "বিপদের মুহূর্তের কথা"
        },
        "p": [
          {
            "en": "As noted, no tafsir fetched for this verse attaches a sound hadith to it. A general narration, not tied to this verse, carries its very phrase. Sahih al-Bukhari (no. 6346) records from Ibn 'Abbas (RA) that the Messenger of Allah ﷺ used to say at a time of distress: \"There is no god but Allah, the Mighty, the Forbearing. There is no god but Allah, Lord of the mighty Throne. There is no god but Allah, Lord of the heavens and Lord of the earth, and Lord of the noble Throne.\"",
            "bn": "আগেই বলা হয়েছে, এ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে সহীহ হাদীস জুড়ে দেয়নি। তবে এ আয়াতের সঙ্গে যুক্ত নয় এমন একটি সাধারণ বর্ণনায় আয়াতের হুবহু শব্দবন্ধটা আছে। সহীহ বুখারী (নং ৬৩৪৬) ইবন আব্বাস (রাঃ) থেকে বর্ণনা করে, আল্লাহর রাসূল ﷺ বিপদের সময় বলতেন: \"আল্লাহ ছাড়া কোনো ইলাহ নেই, তিনি মহান, সহনশীল। আল্লাহ ছাড়া কোনো ইলাহ নেই, তিনি মহান আরশের রব। আল্লাহ ছাড়া কোনো ইলাহ নেই, তিনি আসমানের রব, জমিনের রব, আর সম্মানিত আরশের রব।\""
          },
          {
            "en": "The two adjectives Ibn Kathir set side by side, al-'azim and al-karim, both sit in that one supplication. And it does what the deniers would not do: every line that names Allah as Lord also says there is no god but Him. The verse draws the admission of Lordship out of the deniers. The Prophet ﷺ, at the time of distress, spoke that same Lordship joined to the worship it requires, and he reached for the greatness of the Throne at the very moment when a person's troubles crowd closest.",
            "bn": "ইবন কাসীর যে দুটি বিশেষণ পাশাপাশি রেখেছিলেন, আল-আযীম আর আল-কারীম, দুটোই আছে এই একটিমাত্র দোয়ায়। আর দোয়াটি সেই কাজ করে, যা অস্বীকারকারীরা করতে রাজি ছিল না। যে লাইনে আল্লাহকে রব বলা হয়েছে, সেই লাইনেই বলা হয়েছে, তিনি ছাড়া কোনো ইলাহ নেই। আয়াত অস্বীকারকারীদের মুখ থেকে রুবুবিয়্যাতের স্বীকৃতি বের করে আনে। নবী ﷺ বিপদের সময় সেই রুবুবিয়্যাতকেই উচ্চারণ করেছেন, তার দাবি অনুযায়ী ইবাদতের সঙ্গে মিলিয়ে। আর আরশের বিশালতার কথা তিনি তুলেছেন ঠিক তখনই, যখন মানুষের দুশ্চিন্তা সবচেয়ে কাছে এসে ভিড় করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Lordship Granted, Worship Withheld",
          "bn": "রুবুবিয়্যাত মানা, ইবাদত না দেওয়া"
        },
        "p": [
          {
            "en": "How Ibn Kathir reads the whole group 23:84 to 23:90, with the oneness of Lordship the deniers granted obliging the oneness of worship they withheld, is set out in the reflection on 23:84 and is not repeated here. What this verse adds to that argument is height. Those who would grant that the earth is His are now asked to grant the same of the seven heavens and of the Throne above them, the greatest of created things as the commentators above describe them. The question is asked of people who will give the right answer.",
            "bn": "২৩:৮৪ থেকে ২৩:৯০ পর্যন্ত গোটা অংশটা ইবন কাসীর কীভাবে পড়েন, তা ২৩:৮৪ আয়াতের আলোচনায় আছে। অস্বীকারকারীরা রুবুবিয়্যাতের তাওহীদ মানত, আর সেই স্বীকৃতিই তাদের উপর চাপায় ইবাদতের তাওহীদের দায়, যা তারা মানেনি। সে কথা এখানে আর বিস্তারিত বলা হলো না। এ আয়াত ওই যুক্তিতে যা যোগ করে, তা হলো উচ্চতা। পৃথিবী আল্লাহর, এ কথা যারা মানতে রাজি, প্রশ্নটা এবার তাদের কাছে একই স্বীকৃতি চায় সাতটি আসমান আর তার উপরের আরশ নিয়ে। আর উপরের তাফসীরকারদের বর্ণনায় আরশই সৃষ্টির মধ্যে সবচেয়ে বড়। এ প্রশ্ন তাই এমন লোকদের করা হচ্ছে, যারা ঠিক উত্তরটাই দেবে।"
          },
          {
            "en": "At-Tabari's paraphrase of what they will say is plain: all of that belongs to Allah, and He is its Lord. Then he states the rebuke that follows: will you not fear His punishment for disbelieving in Him and denying His word and the word of His Messenger? Al-Qurtubi, as seen, ties the same fear to the claim about the angels. That rebuke belongs to 23:87. For this verse it is enough to see that the question was never meant to inform them. It was meant to make them say aloud what they already knew.",
            "bn": "তারা কী বলবে, তাবারী তা সোজা ভাষায় বলেন: এ সবই আল্লাহর, আর তিনিই এর রব। তারপর তিনি পরের ধমকটা বলেন: তাঁর প্রতি কুফরি করে, তাঁর বাণী আর তাঁর রাসূলের বাণী মিথ্যা বলে, তোমরা কি তাঁর শাস্তিকে ভয় করবে না? আগেই দেখা গেছে, কুরতুবী একই ভয়কে জুড়েছেন ফেরেশতাদের নিয়ে তাদের দাবির সঙ্গে। সেই ধমকের আলোচনা ২৩:৮৭ আয়াতে। এ আয়াতের বেলায় এটুকু বোঝাই যথেষ্ট: প্রশ্নটা তাদের নতুন কিছু জানানোর জন্য ছিল না। ছিল এজন্য, যাতে যা তারা আগে থেকেই জানত, তা নিজের মুখে উচ্চারণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Looking Up to Look Within",
          "bn": "উপরে তাকিয়ে নিজের ভেতরে দেখা"
        },
        "p": [
          {
            "en": "A reader today is not a Makkan of that time, but the gap the verse exposes is not confined to Makkah. A person can agree that Allah is Lord of the seven heavens and the mighty Throne and still treat an employer, a bank balance or a diagnosis as if it sat higher. As-Sa'di's three verbs, created, managed, directed, make a fair test. Whatever I fear or hope from, does it create, manage or direct anything apart from Him? If not, I have given it a height that belongs to no creature, not even the Throne.",
            "bn": "আজকের পাঠক সে যুগের মক্কাবাসী নন, কিন্তু আয়াত যে ফাঁকটা ধরিয়ে দেয়, তা মক্কায় আটকে নেই। মানুষ মেনে নিতে পারে যে আল্লাহই সাতটি আসমান আর মহান আরশের রব। তারপরও মালিক, ব্যাংকের হিসাব বা ডাক্তারের দেওয়া রোগের খবরকে এমনভাবে দেখতে পারে, যেন সেগুলোর আসন আরও উঁচুতে। সা'দীর তিনটি ক্রিয়া, সৃষ্টি করা, পরিচালনা করা, ঘুরিয়ে চালানো, এখানে ভালো একটা মাপকাঠি। যার কাছে আমি ভয় পাই বা আশা রাখি, সে কি তাঁকে ছাড়া কিছু সৃষ্টি করে, পরিচালনা করে বা চালায়? যদি না করে, তবে তাকে আমি এমন উচ্চতা দিয়েছি, যা কোনো সৃষ্টির নয়, আরশেরও নয়।"
          },
          {
            "en": "One thing needs saying plainly. The verse describes what its text describes: people in the Prophet's ﷺ time who named Allah as Lord of the heavens and still worshipped others and denied the raising. It licenses nothing against any living person or community, and its question is put to the reader to answer, not to throw at someone else. Look up at night, then ask yourself the second of the three questions, and let the answer, Allah, decide where your hope goes and what you fear.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। আয়াত ঠিক ততটুকুই বর্ণনা করে, যতটুকু তার শব্দে আছে: নবী ﷺ-এর যুগের কিছু মানুষ, যারা আল্লাহকে আসমানের রব বলে মানত, তবু অন্যদের পূজা করত আর পুনরুত্থান অস্বীকার করত। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। এর প্রশ্নটা পাঠকের নিজের জবাব দেওয়ার জন্য, অন্যের দিকে ছুড়ে মারার জন্য নয়। রাতে উপরে তাকান, তারপর নিজেকে তিনটি প্রশ্নের দ্বিতীয়টি করুন। আর উত্তরটা, আল্লাহ, ঠিক করে দিক আপনার আশা কোথায় যাবে, ভয় কাকে নিয়ে।"
          }
        ]
      }
    ]
  },
  "23:88": {
    "sections": [
      {
        "h": {
          "en": "The Widest of Three Questions",
          "bn": "তিন প্রশ্নের শেষটি"
        },
        "p": [
          {
            "en": "The passage opens on a denial. In 23:82 and 23:83 the deniers ask whether, once they have died and become dust and bones, they will really be raised, and they dismiss the promise as legends of the ancients. The Prophet ﷺ is not told to argue the point head-on. He is told to ask three questions in a row: about the earth and whoever is in it, about the heavens and the Great Throne, and finally, in this verse, about the dominion of every thing. Each time the answer is the same: Allah.",
            "bn": "অংশটি শুরু হয় এক অস্বীকার দিয়ে। ২৩:৮২ ও ২৩:৮৩ আয়াতে অস্বীকারকারীরা প্রশ্ন তোলে: মরে মাটি আর হাড় হয়ে যাওয়ার পর সত্যিই কি আবার ওঠানো হবে? প্রতিশ্রুতিটাকে তারা আগের যুগের কিসসা বলে উড়িয়ে দেয়। নবী ﷺ-কে সরাসরি তর্কে নামতে বলা হয়নি। বলা হয়েছে পরপর তিনটি প্রশ্ন করতে। প্রথমটি পৃথিবী আর তাতে যারা আছে তাদের নিয়ে, দ্বিতীয়টি আসমানসমূহ আর মহান আরশ নিয়ে, আর শেষটি, এই আয়াতে, প্রতিটি জিনিসের রাজত্ব নিয়ে। প্রতিবার জবাব একটাই: আল্লাহ।"
          },
          {
            "en": "The first question has its own reflection in this collection. This question is the last and the widest. The earth is a domain of its own and the heavens with the Throne are another, but malakut kulli shay', the dominion of every thing, leaves nothing outside it. At-Tabari, closing his comment on the verse, states what the deniers would answer: that the dominion of every thing, and power over all things, belong to Allah. On the next verse he names where that answer leads, to believing that Allah is able to raise them alive after their death.",
            "bn": "প্রথম প্রশ্নটি নিয়ে এই সংকলনে আলাদা আলোচনা আছে। এটি শেষ প্রশ্ন, আর সবচেয়ে বিস্তৃত। পৃথিবী এক এলাকা, আরশসহ আসমান আরেক এলাকা। কিন্তু মালাকূতু কুল্লি শাইয়িন, অর্থাৎ প্রতিটি জিনিসের রাজত্ব, কোনো কিছুকেই বাইরে রাখে না। আয়াতের আলোচনা শেষ করতে গিয়ে তাবারী বলেন, অস্বীকারকারীরা জবাব দেবে: প্রতিটি জিনিসের রাজত্ব আর সব কিছুর উপর ক্ষমতা আল্লাহরই। পরের আয়াতে তিনি দেখান, এই জবাব কোথায় গিয়ে দাঁড়ায়। দাঁড়ায় এই বিশ্বাসে যে, মৃত্যুর পর তাদের জীবিত করে ওঠাতে আল্লাহ সক্ষম।"
          }
        ]
      },
      {
        "h": {
          "en": "Treasures Behind Every Thing",
          "bn": "সব কিছুর ভাণ্ডার"
        },
        "p": [
          {
            "en": "Malakut comes from the root m-l-k, to own and to rule. Al-Baghawi says plainly that malakut is mulk, dominion, and that the ta' in it is for intensity. As-Sa'di gives the same grammar: it is an intensive form meaning mulk. Al-Qurtubi sets it beside two words built on the same pattern, jabarut and rahabut, and notes that he has discussed it already under al-An'am. The added syllables do not change the meaning so much as press on it: not simply ownership, but ownership at its fullest.",
            "bn": "মালাকূত শব্দের মূল ম-ল-ক, যার অর্থ মালিক হওয়া, শাসন করা। বাগাভী সোজা বলে দেন, মালাকূত মানে মুলক, অর্থাৎ রাজত্ব, আর এর তা অক্ষরটি জোর বাড়ানোর জন্য। সা'দীও একই ব্যাকরণ দেন: এটি আতিশয্যবাচক রূপ, অর্থ মুলক। কুরতুবী একে একই ছাঁচের আরও দুটি শব্দের পাশে রাখেন, জাবারূত আর রাহাবূত, এবং জানান যে সূরা আনআমে তিনি এ নিয়ে আগেই বলেছেন। বাড়তি অক্ষরে অর্থ বদলায় না, বরং অর্থের উপর চাপ বাড়ে। শুধু মালিকানা নয়, পূর্ণতম মালিকানা।"
          },
          {
            "en": "Two early glosses stand behind the word. At-Tabari relays from Mujahid, by two chains, that malakut kulli shay' means khaza'in kulli shay', the treasures of every thing. Al-Qurtubi records the same from Mujahid and adds ad-Dahhak's gloss, the dominion of every thing. Al-Muyassar joins the two in one question: who is the owner of every thing, and in whose hand are the treasures of every thing? One gloss names the rule over a thing, the other the stores it is supplied from, and the verse places both in a single hand.",
            "bn": "শব্দটির পেছনে পূর্বসূরিদের দুটি ব্যাখ্যা আছে। তাবারী দুটি সনদে মুজাহিদ থেকে বর্ণনা করেন, মালাকূতু কুল্লি শাইয়িন মানে খাযাইনু কুল্লি শাইয়িন, প্রতিটি জিনিসের ভাণ্ডার। কুরতুবী মুজাহিদের একই কথা আনেন, সঙ্গে দাহহাকের ব্যাখ্যা যোগ করেন: প্রতিটি জিনিসের রাজত্ব। মুয়াসসার দুটোকে এক প্রশ্নে মিলিয়ে দেয়: প্রতিটি জিনিসের মালিক কে, আর প্রতিটি জিনিসের ভাণ্ডার কার হাতে? একটি ব্যাখ্যা বলে জিনিসের উপর শাসনের কথা, অন্যটি বলে সেই গুদামের কথা, যেখান থেকে তার রসদ আসে। আয়াত দুটোকেই রাখে এক হাতে।"
          },
          {
            "en": "How far does every thing reach? Al-Qurtubi spells it out: the heavens, what is above them and what is between them, the earths, what is beneath them and what is between them, and what no one knows except Him. As-Sa'di draws the same circle in two halves, the upper world and the lower world, what we see and what we do not. The question goes to people who will answer that the whole circle is Allah's, and the rest of the passage asks what they do with that answer.",
            "bn": "প্রতিটি জিনিস বলতে কতদূর? কুরতুবী খুলে বলেন: আসমানগুলো, তার উপরে যা আছে আর তার মাঝে যা আছে; জমিনগুলো, তার নিচে যা আছে আর তার মাঝে যা আছে; আর সেসব, যা তিনি ছাড়া কেউ জানে না। সা'দী একই বৃত্ত আঁকেন দুই ভাগে: ঊর্ধ্বজগৎ আর নিম্নজগৎ, যা আমরা দেখি আর যা দেখি না। প্রশ্নটা যাদের করা হচ্ছে, তারা জবাব দেবে যে গোটা বৃত্তটাই আল্লাহর। বাকি অংশ জানতে চায়, সেই জবাব নিয়ে তারা কী করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Held in His Hand",
          "bn": "সব তাঁর হাতের মুঠোয়"
        },
        "p": [
          {
            "en": "Ibn Kathir reads bi-yadihi, in His hand, as a statement of control. Dominion is in His hand, he writes, and he joins the verse to 11:56: there is no moving creature but He holds it by its forelock. That verse, he explains, means He disposes of it as He wills. Then he gathers the thought into three names. He is al-khaliq, the Creator; al-malik, the Owner; and al-mutasarrif, He who disposes of every thing. Ownership here is not a title held at a distance but a hand at work.",
            "bn": "ইবন কাসীর বিয়াদিহী, অর্থাৎ তাঁর হাতে, কথাটিকে পড়েন নিয়ন্ত্রণের ঘোষণা হিসেবে। তিনি লেখেন, রাজত্ব তাঁরই হাতে। এর সঙ্গে জুড়ে দেন ১১:৫৬ আয়াত: এমন কোনো চলমান প্রাণী নেই, যার কপালের চুল তিনি ধরে রাখেননি। তাঁর ব্যাখ্যায় এর মানে, তিনি তাকে যেমন খুশি পরিচালনা করেন। তারপর পুরো ভাবটা তিনি তিনটি নামে গুছিয়ে দেন: তিনি আল-খালিক, স্রষ্টা; আল-মালিক, মালিক; আর আল-মুতাসাররিফ, যিনি প্রতিটি জিনিস পরিচালনা করেন। এখানে মালিকানা দূরে বসে থাকা কোনো খেতাব নয়, কাজে ব্যস্ত এক হাত।"
          },
          {
            "en": "Between those lines Ibn Kathir recalls how the Prophet ﷺ swore. He would say, no, by Him in whose hand is my soul, and when he swore with special earnestness, no, by the Turner of hearts. The second is recorded in Sahih al-Bukhari (6628) from Ibn 'Umar (RA): \"The oath of the Prophet ﷺ used to be: No, by Him who turns the hearts.\" It is a general narration, not attached to this verse. None of the commentaries consulted attaches a hadith to the verse itself.",
            "bn": "এর মাঝখানে ইবন কাসীর মনে করিয়ে দেন, নবী ﷺ কীভাবে কসম খেতেন। তিনি বলতেন, না, সেই সত্তার কসম, যাঁর হাতে আমার প্রাণ। আর খুব জোর দিয়ে কসম খেলে বলতেন, না, অন্তরসমূহের পরিবর্তনকারীর কসম। দ্বিতীয়টি সহীহ বুখারীতে (৬৬২৮) ইবন উমর (রাঃ) থেকে বর্ণিত: \"নবী ﷺ-এর কসম ছিল: না, অন্তরসমূহের পরিবর্তনকারীর কসম।\" এটি সাধারণ বর্ণনা, এই আয়াতের সঙ্গে যুক্ত নয়। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে সরাসরি কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "When a Chief Gave Shelter",
          "bn": "সরদারের আশ্রয়দান"
        },
        "p": [
          {
            "en": "The second half of the verse, wa-huwa yujiru wa-la yujaru 'alayh, draws on a custom its first hearers lived by. The verb comes from jiwar, the granting of protection. Ibn Kathir explains the phrase through it. Among the Arabs, when a chief granted someone protection, that protection was not violated, and no one beneath him had the right to grant protection against him, lest he be overridden in his own authority. That, says Ibn Kathir, is why Allah said: and He protects, and none can protect against Him.",
            "bn": "আয়াতের দ্বিতীয় ভাগ, ওয়া হুয়া ইউজীরু ওয়ালা ইউজারু আলাইহি, এমন এক রীতির ভাষা নেয়, যা প্রথম শ্রোতাদের জীবনে চালু ছিল। ক্রিয়াটি এসেছে জিওয়ার থেকে, যার মানে আশ্রয় বা নিরাপত্তা দেওয়া। ইবন কাসীর এই রীতি দিয়েই কথাটা বোঝান। আরবদের মধ্যে কোনো সরদার কাউকে আশ্রয় দিলে সেই আশ্রয় ভাঙা হতো না। আর তার নিচের কারও অধিকার ছিল না তার বিরুদ্ধে কাউকে আশ্রয় দেওয়ার, যাতে তার কর্তৃত্ব ডিঙিয়ে কিছু করা না হয়। ইবন কাসীর বলেন, এজন্যই আল্লাহ বলেছেন: তিনি আশ্রয় দেন, আর তাঁর বিরুদ্ধে কেউ আশ্রয় দিতে পারে না।"
          },
          {
            "en": "He then lifts the picture beyond any tribe. Allah is the great Master, he writes, with none greater; His are creation and command; no one can reverse His judgment, resist Him or oppose Him; what He wills happens and what He does not will does not. He adds 21:23, He is not asked about what He does, while they will be asked, and explains it by His greatness, majesty, overwhelming power, might and wisdom. With 15:92 and 15:93 he reminds the reader that every creature will be questioned about its deeds.",
            "bn": "তারপর তিনি ছবিটাকে যেকোনো গোত্রের গণ্ডি ছাড়িয়ে নিয়ে যান। তিনি লেখেন, আল্লাহ মহান মনিব, তাঁর চেয়ে বড় কেউ নেই। সৃষ্টি তাঁর, হুকুমও তাঁর। তাঁর ফয়সালা কেউ উল্টাতে পারে না, কেউ তাঁকে ঠেকাতে বা তাঁর বিরোধিতা করতে পারে না। তিনি যা চান তা হয়, যা চান না তা হয় না। এর সঙ্গে তিনি আনেন ২১:২৩ আয়াত: তিনি যা করেন সে বিষয়ে তাঁকে জিজ্ঞেস করা হয় না, অথচ তাদের জিজ্ঞেস করা হবে। কারণ হিসেবে বলেন তাঁর মহত্ত্ব, গৌরব, পরাক্রম, ইজ্জত আর প্রজ্ঞার কথা। ১৫:৯২ ও ১৫:৯৩ আয়াত দিয়ে মনে করিয়ে দেন, প্রতিটি সৃষ্টিকে তার আমল সম্পর্কে জিজ্ঞেস করা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "He Shields, None Shields Against",
          "bn": "তিনি আশ্রয় দেন, তাঁর বিরুদ্ধে নয়"
        },
        "p": [
          {
            "en": "The commentators fill in the two verbs in slightly different ways. At-Tabari makes them about harm: He protects whomever He wishes from anyone who sets out to do him ill, and no one can hold out against the person He Himself intends ill, so as to turn away His punishment and penalty from him. Al-Baghawi gives two glosses. Yujiru may mean that He grants safety to whom He wills, while none can grant safety to a person Allah has made afraid; or that He keeps evil from whom He wills, while none can keep it from anyone He intends with evil.",
            "bn": "দুটি ক্রিয়ার ব্যাখ্যা তাফসীরকারেরা দেন একটু ভিন্ন ভিন্নভাবে। তাবারী কথাটা টানেন ক্ষতির দিকে। কেউ কারও অনিষ্ট করতে চাইলে তিনি যাকে চান তাকে তার হাত থেকে রক্ষা করেন। আর তিনি নিজে যার অনিষ্ট চান, তাঁর বিরুদ্ধে কেউ দাঁড়িয়ে তাঁর আযাব ও শাস্তি তার উপর থেকে সরাতে পারে না। বাগাভী দুটি ব্যাখ্যা দেন। ইউজীরু মানে হতে পারে, তিনি যাকে চান নিরাপত্তা দেন, আর আল্লাহ যাকে ভয়ে ফেলেন তাকে কেউ নিরাপত্তা দিতে পারে না। অথবা, তিনি যাকে চান অনিষ্ট থেকে বাঁচান, আর তিনি যার অনিষ্ট চান তাকে কেউ বাঁচাতে পারে না।"
          },
          {
            "en": "As-Sa'di reads the first verb as care for His servants: He protects them from evil, turns hardships away from them and guards them from what would harm them. The second he reads as a limit on everyone else. No one is able to grant protection against Allah, nor to turn away an evil He has decreed. Then he takes a step the other commentaries here do not: no one even intercedes with Him except by His permission. Al-Muyassar keeps near the same line, adding that He protects whoever seeks His protection.",
            "bn": "সা'দী প্রথম ক্রিয়াটিকে পড়েন বান্দাদের প্রতি তাঁর যত্ন হিসেবে। তিনি তাদের অনিষ্ট থেকে রক্ষা করেন, কষ্ট সরিয়ে দেন, ক্ষতিকর সব থেকে হেফাজত করেন। দ্বিতীয় ক্রিয়াটিকে তিনি পড়েন বাকি সবার সীমা হিসেবে। আল্লাহর বিরুদ্ধে কাউকে আশ্রয় দেওয়ার সাধ্য কারও নেই, আল্লাহর নির্ধারিত অনিষ্ট সরানোর ক্ষমতাও নেই। তারপর তিনি এমন এক ধাপ এগোন, যা এখানকার অন্য তাফসীরগুলো এগোয়নি: তাঁর অনুমতি ছাড়া তাঁর কাছে কেউ সুপারিশও করতে পারে না। মুয়াসসারও কাছাকাছি পথে চলে, সঙ্গে যোগ করে যে, যে তাঁর আশ্রয় চায় তিনি তাকে আশ্রয় দেন।"
          },
          {
            "en": "Where does this protection operate? Al-Qurtubi first glosses the phrase as: He prevents, and none prevents Him. Then he reports two views, each introduced only as \"it was said\". In the first, it concerns this world: whomever Allah wills to destroy and make afraid, no defender keeps Him from it, and whomever He wills to help and keep safe, no one can push that help away. In the second, it concerns the Hereafter: no one stands between Him and whoever has earned reward, or shields whoever has earned punishment. Ma'arif al-Qur'an, citing al-Qurtubi, holds the two together.",
            "bn": "এই আশ্রয় কোথায় কাজ করে? কুরতুবী প্রথমে কথাটির অর্থ করেন: তিনি বাধা দেন, তাঁকে কেউ বাধা দিতে পারে না। তারপর দুটি মত আনেন, দুটোই শুধু 'বলা হয়েছে' বলে। এক মতে কথাটা দুনিয়ার। আল্লাহ যাকে ধ্বংস করতে ও ভয়ে ফেলতে চান, তাঁকে কোনো রক্ষাকারী আটকাতে পারে না। আর যাকে তিনি সাহায্য ও নিরাপত্তা দিতে চান, সেই সাহায্য কেউ ঠেলে সরাতে পারে না। অন্য মতে কথাটা আখিরাতের। সওয়াবের হকদার আর তাঁর মাঝে কেউ বাধা হতে পারে না, আযাবের উপযুক্তকে কেউ বাঁচাতে পারে না। মাআরিফুল কুরআন কুরতুবীর বরাত দিয়ে দুটোকেই একসঙ্গে ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Allah, or To Allah",
          "bn": "আল্লাহ, নাকি আল্লাহর"
        },
        "p": [
          {
            "en": "The verse closes as the first two questions did: in kuntum ta'lamun, if you should know. Al-Baghawi reports one reading of it as: answer, if you know. The answer follows in 23:89, sayaqulun lillah, they will say: to Allah. Ibn Kathir paraphrases it as their acknowledgement that the great Master who protects, and against whom none can protect, is Allah alone, with no partner. As-Sa'di says they will affirm that Allah is the Owner of every thing, the Protector against whom no one protects.",
            "bn": "প্রথম দুই প্রশ্নের মতো এ আয়াতও শেষ হয় ইন কুনতুম তা'লামূন দিয়ে, যদি তোমরা জানো। বাগাভী এর একটি ব্যাখ্যা আনেন: জানলে জবাব দাও। জবাব আসে ২৩:৮৯ আয়াতে, সায়াকূলূনা লিল্লাহ, তারা বলবে: আল্লাহর। ইবন কাসীর এটাকে তাদের স্বীকারোক্তি হিসেবে বোঝান: যে মহান মনিব আশ্রয় দেন আর যাঁর বিরুদ্ধে কেউ আশ্রয় দিতে পারে না, তিনি একমাত্র আল্লাহ, তাঁর কোনো শরীক নেই। সা'দী বলেন, তারা মেনে নেবে যে আল্লাহই প্রতিটি জিনিসের মালিক, তিনিই আশ্রয়দাতা, যাঁর বিরুদ্ধে কেউ আশ্রয় দিতে পারে না।"
          },
          {
            "en": "That answer is read in two ways, and at-Tabari and al-Qurtubi both record it. Al-Qurtubi notes no disagreement over the first answer, in 23:85, because its question began with li-man, to whom. In 23:87 and 23:89 the question begins with man, who, and Abu 'Amr reads the answer as Allah, matching its form; the others read lillah, answering its sense, since asking who is lord of a thing asks to whom it belongs. At-Tabari, noting that only the codex of Basra has the alif, calls both sound readings close in meaning, though he himself prefers lillah.",
            "bn": "এই জবাব দুইভাবে পড়া হয়, তাবারী ও কুরতুবী দুজনেই তা উল্লেখ করেছেন। কুরতুবী জানান, ২৩:৮৫ আয়াতের প্রথম জবাব নিয়ে কোনো মতভেদ নেই, কারণ সেখানে প্রশ্ন শুরু হয়েছে লিমান, অর্থাৎ কার, দিয়ে। ২৩:৮৭ ও ২৩:৮৯ আয়াতে প্রশ্ন শুরু হয় মান, অর্থাৎ কে, দিয়ে। আবু আমর তাই প্রশ্নের রূপ মিলিয়ে জবাব পড়েন আল্লাহ। বাকিরা পড়েন লিল্লাহ, প্রশ্নের অর্থ ধরে, কারণ কোনো কিছুর রব কে জানতে চাওয়া মানে সেটা কার, তা জানতে চাওয়া। তাবারী উল্লেখ করেন, কেবল বসরার মুসহাফে আলিফ লেখা আছে। দুটি পাঠকেই তিনি সঠিক ও অর্থে কাছাকাছি বলেন, যদিও নিজে লিল্লাহ পছন্দ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Minds Under a Spell",
          "bn": "জাদুগ্রস্ত বুদ্ধি"
        },
        "p": [
          {
            "en": "Then comes the third rebuke, after afala tadhakkarun and afala tattaqun: fa-anna tusharun, so how are you bewitched? At-Tabari spells it out. From what direction are you turned away from believing Allah's signs, from accepting His reports and those of His Messenger, and from believing that Allah is able to raise you alive after your death, when you know His great authority and power? He relays, as reported from Ibn 'Abbas (RA), that tusharun here means tukadhdhibun, you give the lie.",
            "bn": "আফালা তাযাক্কারূন আর আফালা তাত্তাকূনের পর এবার আসে তৃতীয় ধমক: ফাআন্না তুসহারূন, তবে তোমাদের কীভাবে জাদু করা হচ্ছে? তাবারী খুলে বলেন। আল্লাহর মহা কর্তৃত্ব আর ক্ষমতার কথা তোমরা জানো। তবু কোন দিক দিয়ে তোমাদের ফিরিয়ে নেওয়া হচ্ছে আল্লাহর আয়াত বিশ্বাস করা থেকে, তাঁর ও তাঁর রাসূলের দেওয়া খবর মেনে নেওয়া থেকে? আর এই বিশ্বাস থেকে যে, মৃত্যুর পর তোমাদের জীবিত করে ওঠাতে আল্লাহ সক্ষম? তাবারী ইবন আব্বাস (রাঃ) থেকে বর্ণিত এক ব্যাখ্যাও আনেন: এখানে তুসহারূন মানে তুকাযযিবূন, তোমরা মিথ্যা প্রতিপন্ন করছ।"
          },
          {
            "en": "At-Tabari also defines the word. Sihr, he says, is making a thing appear to the viewer as other than it is, so the question means: from what direction is falsehood made to look like truth to you, and the corrupt like the sound? Al-Baghawi has the same image: how is the truth made to look to you like falsehood? Al-Qurtubi offers two forms. How are you deceived and turned from obeying Him and affirming His oneness? Or how is it made to seem right to you to associate with Him what neither harms nor benefits?",
            "bn": "তাবারী শব্দটির সংজ্ঞাও দেন। তাঁর ভাষায়, সিহর মানে দর্শকের চোখে কোনো জিনিসকে তার আসল রূপের বদলে অন্য রূপে দেখানো। তাই প্রশ্নের অর্থ দাঁড়ায়: কোন দিক দিয়ে মিথ্যাকে তোমাদের চোখে সত্য, আর নষ্টকে খাঁটি বলে দেখানো হচ্ছে? বাগাভীর কথাতেও একই ছবি: সত্য কীভাবে তোমাদের চোখে বাতিল হয়ে দেখা দেয়? কুরতুবী দুটি রূপ দেন। কীভাবে তোমরা প্রতারিত হচ্ছ, তাঁর আনুগত্য আর তাওহীদ থেকে সরে যাচ্ছ? অথবা, যা ক্ষতিও করে না উপকারও করে না, তাকে তাঁর শরীক বানানো তোমাদের কাছে কীভাবে ঠিক মনে হচ্ছে?"
          },
          {
            "en": "As-Sa'di carries the image to its end. They worshipped beings they knew owned nothing, not even a share of ownership, and were helpless in every respect, and they abandoned sincere devotion to the great Owner who runs every affair. Minds that led them there, he says, can only be bewitched, and Satan bewitched them by adorning things for them and turning realities upside down, as sorcerers bewitched people's eyes. Ibn Kathir asks it more simply: how do your minds go astray, worshipping others beside Him, when you acknowledge and know this?",
            "bn": "সা'দী ছবিটাকে শেষ পর্যন্ত টেনে নেন। তারা এমন সত্তাদের ইবাদত করেছে, যাদের ব্যাপারে জানত যে তাদের কোনো মালিকানা নেই, মালিকানার ভাগও নেই, সব দিক থেকেই তারা অক্ষম। আর সব কাজের পরিচালক মহান মালিকের প্রতি খাঁটি ইবাদত তারা ছেড়ে দিয়েছে। সা'দী বলেন, যে বুদ্ধি তাদের এ পথে এনেছে, তা জাদুগ্রস্ত না হয়ে পারে না। শয়তানই তাদের সামনে সব কিছু সাজিয়ে, সুন্দর করে দেখিয়ে, বাস্তবতা উল্টে দিয়ে তাদের বুদ্ধিতে জাদু করেছে, যেমন জাদুকরেরা মানুষের চোখে জাদু করেছিল। ইবন কাসীর প্রশ্নটা আরও সহজে রাখেন: জেনে ও স্বীকার করেও তাঁর সঙ্গে অন্যের ইবাদত করে তোমাদের বুদ্ধি কোথায় হারিয়ে যায়?"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Shelter I Seek",
          "bn": "আমি কার আশ্রয় খুঁজি"
        },
        "p": [
          {
            "en": "The whole sequence argues from what the hearers already grant. Al-Qurtubi, on 23:89, calls these verses proof against the Arabs who affirmed the Maker: the One who began creation and brought things into being is the One who deserves divinity and worship. The abridged English Ibn Kathir, on the group 23:84 to 23:90, puts it in two terms: belief in tawhid ar-rububiyyah, His oneness as Lord, requires tawhid al-uluhiyyah, His oneness as the One worshipped. As-Sa'di, where the phrase returns in 36:83, draws a second consequence: raising the dead for recompense is part of the completeness of His dominion.",
            "bn": "পুরো ধারাবাহিকতাটা যুক্তি দাঁড় করায় শ্রোতারা যা আগেই মানে, তার উপর। কুরতুবী ২৩:৮৯ আয়াতের আলোচনায় বলেন, এই আয়াতগুলো সেই আরবদের বিরুদ্ধে প্রমাণ, যারা স্রষ্টাকে স্বীকার করত। যিনি সৃষ্টির সূচনা করেছেন, অস্তিত্বে এনেছেন, উলূহিয়্যাত আর ইবাদতের হকদার তিনিই। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ২৩:৮৪ থেকে ২৩:৯০ আয়াতের দলে কথাটা দুই পরিভাষায় বলে: তাওহীদুর রুবূবিয়্যাহ, অর্থাৎ রব হিসেবে তাঁর একত্বে বিশ্বাস, দাবি করে তাওহীদুল উলূহিয়্যাহ, অর্থাৎ উপাস্য হিসেবে তাঁর একত্ব। ৩৬:৮৩ আয়াতে একই কথা ফিরে এলে সা'দী আরেকটি ফল টানেন: প্রতিদানের জন্য মৃতদের আবার ওঠানো তাঁর রাজত্বেরই পূর্ণতার অংশ।"
          },
          {
            "en": "That was the step the deniers of 23:82 would not take, and the verse describes them: people in the Prophet's ﷺ time who named Allah as Owner and Protector and still worshipped others and denied the raising. It describes what the text describes and licenses nothing against any living person or community. Its question is better turned inward. A believer can say every right word and still, when afraid, look for safety first in a patron, a post or a bank balance. The verse asks who holds every thing, then waits for the answer to be lived.",
            "bn": "২৩:৮২ আয়াতের অস্বীকারকারীরা ঠিক এই ধাপটাই নিতে রাজি হয়নি। আয়াত তাদেরই বর্ণনা দেয়: নবী ﷺ-এর যুগের সেই লোকেরা, যারা আল্লাহকে মালিক ও আশ্রয়দাতা বলে মানত, তবু অন্যের ইবাদত করত আর পুনরুত্থান অস্বীকার করত। আয়াতটি কেবল সেটুকুই বর্ণনা করে, যা পাঠে আছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। প্রশ্নটা বরং নিজের দিকে ফেরানোই ভালো। মুমিনও মুখে সব ঠিক কথা বলে ভয়ের মুহূর্তে আগে নিরাপত্তা খুঁজতে পারে কোনো মুরব্বি, কোনো পদ বা ব্যাংকের টাকার কাছে। আয়াত জানতে চায় সব কিছু কার হাতে, তারপর অপেক্ষা করে জবাবটা জীবনে দেখার।"
          }
        ]
      }
    ]
  },
  "23:91": {
    "sections": [
      {
        "h": {
          "en": "The Charge the Verse Answers",
          "bn": "যে অভিযোগের জবাব এই আয়াত"
        },
        "p": [
          {
            "en": "The verse arrives at the end of a courtroom-like exchange. Three times the Prophet is told to ask who owns the earth, who is Lord of the seven heavens and the Great Throne, and in whose hand is the dominion of every single thing (23:84, 23:86, 23:88), and three times the passage foretells that the deniers themselves will answer, \"To Allah\" (23:85, 23:87, 23:89). The next verse then names their contradiction: We brought them the truth, and they are liars. Having cornered them with what they already concede, the passage now turns to the two false things they still attach to God.",
            "bn": "একটা আদালতের মতো বাদানুবাদের শেষে আয়াতটি আসে। তিনবার নবী ﷺ-কে বলা হয় জিজ্ঞেস করতে, পৃথিবী কার, সাত আসমান ও মহান আরশের রব কে, আর প্রতিটি জিনিসের কর্তৃত্ব কার হাতে (২৩:৮৪, ২৩:৮৬ ও ২৩:৮৮)। আর তিনবারই আয়াত আগে থেকে বলে দেয়, অস্বীকারকারীরা নিজেরাই জবাব দেবে, আল্লাহর (২৩:৮৫, ২৩:৮৭ ও ২৩:৮৯)। এরপর পরের আয়াত সোজাসুজি তাদের স্ববিরোধিতাটা ধরিয়ে দেয়, আমি তাদের কাছে সত্য এনেছি, আর তারাই মিথ্যেবাদী। যা তারা নিজেরাই মানে, তা দিয়ে কোণঠাসা করার পর এবার আয়াত ফেরে সেই দুটি মিথ্যা কথার দিকে, যা তারা আল্লাহর সঙ্গে জুড়ে রাখে।"
          },
          {
            "en": "Ibn Kathir opens his comment by saying Allah here declares Himself far above having a son or a partner in dominion, control and worship. At-Tabari reads the sentence the same way, as two things denied at once. So the verse has a clear architecture: first two denials pressed together, then a piece of pure reasoning that shows why a second god is impossible, and finally a word of exaltation that lifts God clear of everything they say. This article follows those three movements in order.",
            "bn": "ইবন কাসীর তাঁর আলোচনা শুরু করেন এই বলে যে, আল্লাহ এখানে ঘোষণা করছেন, তিনি সন্তান থেকে বহু ঊর্ধ্বে, আর রাজত্বে, পরিচালনায় ও ইবাদতে কোনো শরিক থেকেও। তাবারীও বাক্যটি একইভাবে পড়েন: একসঙ্গে দুটি জিনিসের অস্বীকার। তাই আয়াতের গড়ন পরিষ্কার। প্রথমে পাশাপাশি দুটি অস্বীকার, তারপর খাঁটি যুক্তির একটি ধাপ, যা দেখায় দ্বিতীয় ইলাহ কেন অসম্ভব, আর শেষে পবিত্রতার ঘোষণা, যা আল্লাহকে তাদের সব কথার ঊর্ধ্বে তুলে ধরে। এই লেখা সেই তিনটি ধাপ ধরেই এগোবে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Son Was Ever Taken",
          "bn": "সন্তান কখনোই নেননি"
        },
        "p": [
          {
            "en": "The first denial is that Allah has taken no walad, no son or offspring. At-Tabari renders it flatly: Allah has no child, and none fit to be worshipped was ever with Him. Al-Qurtubi notes a fine point of grammar, that the min in \"min waladin\" is added for emphasis, so the sense is: Allah has taken no son at all, however you have claimed He did. The Qur'an does not argue the point by insulting anyone; it simply lifts God above the whole idea, for a father who needs an heir is a father who lacks and will pass away, and God lacks nothing and does not pass.",
            "bn": "প্রথম অস্বীকারটি হলো, আল্লাহ কোনো ওয়ালাদ, কোনো সন্তান বা বংশধর গ্রহণ করেননি। তাবারী কথাটা সরাসরি বলেন, আল্লাহর কোনো সন্তান নেই, আর ইবাদতের যোগ্য কেউ কখনো তাঁর সঙ্গে ছিল না। কুরতুবী ব্যাকরণের একটি সূক্ষ্ম দিক ধরিয়ে দেন, ‘মিন ওয়ালাদ’-এর মধ্যে ‘মিন’ শব্দটি জোর দেওয়ার জন্য বাড়তি বসানো। তাই অর্থ দাঁড়ায়, তোমরা যেমন দাবি করেছ তেমন কোনো সন্তানই আল্লাহ নেননি। কুরআন কাউকে গালমন্দ করে এ কথা প্রমাণ করে না। বরং গোটা ধারণাটির ঊর্ধ্বেই আল্লাহকে তুলে ধরে। যে বাবার উত্তরাধিকারী দরকার, তার তো ঘাটতি আছে এবং একদিন সে চলে যাবে। আল্লাহর কোনো ঘাটতি নেই, তিনি চলেও যান না।"
          },
          {
            "en": "Al-Qurtubi then joins the two denials with one line that carries much of the verse: the very thing that rules out a partner rules out a son as well, because a son disputes his father over dominion the way a partner would. An heir waits to inherit; a co-ruler waits to divide. Both suppose a kingship that can be shared or handed on, and the rest of the verse is about to show that God's kingship can be neither. So the son and the partner fall together, refuted by a single argument rather than two.",
            "bn": "এরপর কুরতুবী দুটি অস্বীকারকে এক বাক্যে গেঁথে দেন, আর সেই বাক্যেই আয়াতের অনেকটা ধরা পড়ে। যে যুক্তি শরিককে বাতিল করে, সেটিই সন্তানকেও বাতিল করে। কারণ সন্তান রাজত্ব নিয়ে বাবার সঙ্গে ঠিক তেমনই বিবাদ করে, যেমন করে একজন শরিক। উত্তরাধিকারী অপেক্ষায় থাকে ভাগ পাওয়ার, সহ-শাসক অপেক্ষায় থাকে ভাগ বসানোর। দুটোই ধরে নেয় এমন এক রাজত্ব, যা ভাগ করা যায় কিংবা হাতবদল করা যায়। আয়াতের বাকি অংশ এবার দেখাবে, আল্লাহর রাজত্ব এর কোনোটাই নয়। তাই সন্তান আর শরিক একই যুক্তিতে একসঙ্গে খসে পড়ে, দুটো আলাদা যুক্তি লাগে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Nor Any God Beside Him",
          "bn": "সাথে নেই অন্য ইলাহ"
        },
        "p": [
          {
            "en": "The second denial is that no ilah, no god, has ever been alongside Him. Al-Baghawi glosses \"min ilah\" plainly as \"no partner.\" At-Tabari presses the phrase into eternity: there was never with Him, in the beginningless past nor at the moment He originated all things, any being fit to be worshipped. The point is not only that there is no second god now; there was never room for one. Worship is owed to the One who was before all things and made all things, and that description fits none but Him.",
            "bn": "দ্বিতীয় অস্বীকারটি হলো, কোনো ইলাহ, কোনো উপাস্য কখনো তাঁর সঙ্গে ছিল না। বাগাভী ‘মিন ইলাহ’-এর সোজা অর্থ করেন: কোনো শরিক নেই। তাবারী কথাটাকে অনাদিকাল পর্যন্ত টেনে নেন: শুরুহীন অতীতেও না, সব কিছু সৃষ্টির মুহূর্তেও না, ইবাদতের যোগ্য কেউ কখনো তাঁর সঙ্গে ছিল না। কথাটা কেবল এই নয় যে এখন দ্বিতীয় কোনো ইলাহ নেই। বরং কখনো তার জায়গাই ছিল না। ইবাদত পাওনা সেই একমাত্র সত্তার, যিনি সব কিছুর আগে ছিলেন এবং সব কিছু বানিয়েছেন, আর এই পরিচয় তিনি ছাড়া আর কারও সঙ্গে মেলে না।"
          },
          {
            "en": "With both denials stated, the verse does something the surrounding argument has not yet done. It stops predicting what the deniers will admit and begins to reason from the world they live in. The next clause is introduced by idhan, \"in that case\" or \"then\" — the word that opens a proof by consequence. Suppose, for the sake of argument, that there really were more than a single god. Follow that supposition to where it leads, and see whether the world we actually inhabit could stand at the end of it.",
            "bn": "দুটি অস্বীকার বলা হয়ে গেলে আয়াত এমন কিছু করে, যা আশপাশের আয়াতগুলো এতক্ষণ করেনি। অস্বীকারকারীরা কী স্বীকার করবে, সে কথা আগাম বলা থামিয়ে এবার যুক্তি টানে তাদের চেনা জগৎ থেকে। পরের অংশ শুরু হয় ‘ইযান’ দিয়ে, যার অর্থ ‘তাহলে’ বা ‘সে ক্ষেত্রে’। এ শব্দ দিয়েই শুরু হয় পরিণতি দেখিয়ে প্রমাণ। তর্কের খাতিরে ধরা যাক, সত্যিই একাধিক ইলাহ আছে। এই ধারণা যেখানে নিয়ে যায়, সেখান পর্যন্ত চলুন, তারপর দেখুন, যে জগতে আমরা আসলে বাস করি, তা এর শেষে টিকে থাকতে পারত কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Would Seize Its Own",
          "bn": "যার সৃষ্টি সে টেনে নিত"
        },
        "p": [
          {
            "en": "The first step of the proof: \"then each god would carry off what it created.\" The commentators are almost one voice here. Ibn Kathir writes that were a plurality of gods supposed, each would act alone with whatever he made, and existence would never have held together. At-Tabari has each god withdraw with his own creation and set himself apart with it. As-Sa'di puts it that each of the two would keep his creatures to himself and be independent with them. Al-Qurtubi and al-Muyassar say the same in fewer words.",
            "bn": "প্রমাণের প্রথম ধাপ, ‘তাহলে প্রত্যেক ইলাহ নিজের সৃষ্টি টেনে নিয়ে যেত।’ এখানে তাফসীরকারেরা প্রায় একই সুরে কথা বলেন। ইবন কাসীর লেখেন, একাধিক ইলাহ ধরে নিলে প্রত্যেকে নিজের বানানো জিনিস নিয়ে একা চলত, আর অস্তিত্ব কখনো এক সুরে বাঁধা থাকত না। তাবারীর ভাষায় প্রত্যেক ইলাহ নিজের সৃষ্টি নিয়ে সরে যেত, তা নিয়ে নিজেকে আলাদা করে নিত। সাদী বলেন, দুই ইলাহের প্রত্যেকে নিজের সৃষ্টিকে নিজের কাছে রাখত, তা নিয়ে স্বাধীন হয়ে যেত। কুরতুবী আর মুয়াসসারও কম কথায় সেই একই কথা বলেন।"
          },
          {
            "en": "Al-Baghawi sharpens the motive. Each god would take exclusive charge of what he made, unwilling that his creating and his bounty be credited to anyone else, and he would bar the other god from laying hold of it. This is not a picture of two calm partners dividing a shared estate. It is the logic of ownership itself: what I truly make, I do not let another rule. A maker who allowed a rival free run of his own work would not really be its master. So a second maker forces a second, separate domain.",
            "bn": "বাগাভী উদ্দেশ্যটা আরও স্পষ্ট করেন। প্রত্যেক ইলাহ নিজের বানানো জিনিসের একচ্ছত্র দায়িত্ব নিত, নিজের সৃষ্টি আর অনুগ্রহ অন্য কারও নামে যাক তা মানত না, আর অন্য ইলাহকে তা দখলে নিতে বাধা দিত। এ কোনো দুই শান্ত অংশীদারের যৌথ সম্পত্তি ভাগ করার ছবি নয়। এ হলো মালিকানার নিজস্ব যুক্তি। যা আমি সত্যিই বানাই, তার উপর অন্যকে আমি হুকুম চালাতে দিই না। যে কারিগর নিজের কাজের উপর প্রতিদ্বন্দ্বীকে অবাধে চলতে দেয়, সে আসলে তার মালিকই নয়। তাই দ্বিতীয় এক স্রষ্টা থাকলে বাধ্য হয়েই দ্বিতীয় এক আলাদা রাজত্ব দাঁড়িয়ে যায়।"
          },
          {
            "en": "See what this does to the one world we know. The heavens and the earth are not two sealed estates running past each other; they are a single fabric, the rain feeding the soil, the soil feeding the body, the seasons and the tides answering the same sun and moon. A creation this interwoven cannot be the leftovers of gods who each carried off their own. Its seamlessness already testifies that one hand made all of it, before the verse says another word.",
            "bn": "এবার এই যুক্তি আমাদের চেনা একটিমাত্র জগতের উপর ফেলে দেখুন। আসমান আর জমিন এমন দুটি আলাদা ঘেরা জমিদারি নয়, যারা একে অন্যকে না ছুঁয়ে পাশাপাশি চলছে। এ এক অখণ্ড বুনন। বৃষ্টি মাটিকে খাওয়ায়, মাটি শরীরকে খাওয়ায়, ঋতু আর জোয়ার-ভাটা একই সূর্য-চাঁদের ডাকে সাড়া দেয়। এমন গভীরভাবে জড়ানো সৃষ্টি সেই ইলাহদের ফেলে যাওয়া টুকরো হতে পারে না, যারা যে যার সৃষ্টি টেনে নিয়ে গেছে। এর এই জোড়াতালিহীন অখণ্ডতাই, আয়াত আর একটি কথা বলার আগেই, সাক্ষ্য দেয় যে সবটা এক হাতেরই গড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "The Contest That Must Follow",
          "bn": "এরপর অনিবার্য দ্বন্দ্ব"
        },
        "p": [
          {
            "en": "The proof's second step: \"and some of them would overcome others.\" Al-Baghawi and al-Qurtubi both reach for the same everyday image, kings of this world jostling one another, each seeking the mastery. Al-Muyassar keeps the comparison too: there would be strife among them as there is among earthly rulers, and the order of the cosmos would break down. Al-Qurtubi adds the harder edge, that the strong would demand the submission of the weak, as rulers habitually do.",
            "bn": "প্রমাণের দ্বিতীয় ধাপ, ‘আর একে অন্যের উপর চড়াও হতো।’ বাগাভী আর কুরতুবী দুজনেই একই চেনা ছবির দিকে হাত বাড়ান, দুনিয়ার রাজারা যেমন একে অন্যকে ঠেলে নিজের আধিপত্য চায়। মুয়াসসারও তুলনাটা রাখেন, তাদের মধ্যে দুনিয়ার শাসকদের মতোই কাড়াকাড়ি বাধত, আর মহাবিশ্বের গোটা ব্যবস্থা ভেঙে পড়ত। কুরতুবী আরও কঠিন কথাটা জুড়ে দেন, শাসকেরা যেমন করে থাকে তেমনি শক্তিশালী জন দুর্বলের বশ্যতা দাবি করত।"
          },
          {
            "en": "At-Tabari and as-Sa'di draw the knot tight. At-Tabari: the strong would defeat the weak, since the strong will not accept being overtopped by a weak one, and a weak one is not fit to be a god at all. As-Sa'di: whichever prevails turns out to be the god, and the loser was never divine. So the supposition eats itself. Either the gods are equal, and then neither can carry out his will against the other, and both are powerless; or one wins, and he alone was ever God. Divinity that can be defeated is not divinity.",
            "bn": "তাবারী আর সাদী গিঁটটা শক্ত করে বাঁধেন। তাবারী বলেন, শক্তিশালী জন দুর্বলকে হারাত, কারণ শক্তিশালী কখনো মানবে না যে দুর্বল তাকে ছাড়িয়ে যাক, আর দুর্বল তো ইলাহ হওয়ারই যোগ্য নয়। সাদী বলেন, যে জিতবে সে-ই ইলাহ বলে প্রমাণিত হবে, আর যে হারল সে কখনো ইলাহই ছিল না। তাই ধারণাটা নিজেই নিজেকে খেয়ে ফেলে। হয় ইলাহেরা সমান, তাহলে কেউই অন্যের বিরুদ্ধে নিজের ইচ্ছা খাটাতে পারে না, দুজনেই অক্ষম। নয়তো একজন জেতে, তাহলে কেবল সে-ই ইলাহ ছিল, অন্য কেউ কখনো নয়। যে ইলাহকে হারানো যায়, সে আসলে ইলাহই নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Sky Holds Together",
          "bn": "আকাশ কেন ভেঙে পড়ে না"
        },
        "p": [
          {
            "en": "The proof leans its whole weight on one observation: the world is not in fact torn between rival wills. Ibn Kathir points to what is plainly seen, a universe ordered and knit tight, its upper and lower realms bound to one another in the highest perfection, and he cites the challenge of 67:3, \"you see no flaw in the creation of the Most Merciful.\" No seam shows where a second god's work would have to be stitched in. The observed harmony is the missing premise that turns the supposition into an impossibility.",
            "bn": "গোটা প্রমাণ দাঁড়িয়ে আছে একটিমাত্র পর্যবেক্ষণের উপর: জগৎ আসলে প্রতিদ্বন্দ্বী ইচ্ছার টানাটানিতে ছিন্নভিন্ন নয়। ইবন কাসীর চোখের সামনের স্পষ্ট ছবিটার দিকে ইশারা করেন: সুশৃঙ্খল, নিবিড়ভাবে বোনা এক বিশ্ব, যার উপরের আর নিচের জগৎ পরম নিখুঁতভাবে একে অন্যের সঙ্গে বাঁধা। সঙ্গে তিনি আনেন ৬৭:৩-এর চ্যালেঞ্জ: ‘দয়াময়ের সৃষ্টিতে তুমি কোনো খুঁত দেখবে না।’ কোথাও এমন সেলাইয়ের দাগ নেই, যেখানে দ্বিতীয় কোনো ইলাহের কাজ জুড়তে হতো। চোখে দেখা এই শৃঙ্খলাই সেই না-বলা শর্ত, যা ধারণাটাকে অসম্ভব বানিয়ে দেয়।"
          },
          {
            "en": "As-Sa'di makes the same case from the sky at night. Weigh it, he says, by the sun and the moon, the fixed stars and the wandering planets: since the day they were made they run on one system and one arrangement, all of them harnessed by power and steered by wisdom for the good of every creature, favouring none over another. You will find in them no breakdown, no contradiction, no clash in the least of their movements. Could that, he asks, be the ordering of two lords? The steady sky answers the question by simply continuing to turn.",
            "bn": "সাদী একই যুক্তি দাঁড় করান রাতের আকাশ দিয়ে। তিনি বলেন, সূর্য আর চাঁদ, স্থির তারা আর ঘুরে বেড়ানো গ্রহ দিয়ে এটা মেপে দেখুন। সৃষ্টির দিন থেকে এরা একই নিয়মে, একই বিন্যাসে চলছে। সবই কুদরতের অধীনে বাঁধা, প্রজ্ঞায় পরিচালিত, প্রতিটি সৃষ্টির কল্যাণে, কাউকে কারও উপর প্রাধান্য না দিয়ে। এদের মধ্যে কোনো বিকলতা পাবেন না, কোনো স্ববিরোধ পাবেন না, সামান্যতম নড়াচড়াতেও কোনো ঠোকাঠুকি নেই। তিনি প্রশ্ন করেন, এমন বিন্যাস কি দুই রবের হতে পারে? অটল আকাশ কেবল ঘুরে চলেই প্রশ্নটার জবাব দিয়ে দেয়।"
          },
          {
            "en": "Ibn Kathir notes that the theologians framed the same point as the \"proof of mutual hindrance,\" the dalil at-tamanu'. Suppose two makers, he says: one wills a body to move, the other wills it still. If neither gets his will, both are powerless — and the One whose existence is necessary cannot be powerless. Both wills cannot be met at once, since they contradict. So one must prevail; and the one who prevails is the Necessary God, while the one overruled is merely a possible being, not divine at all. The absurdity, Ibn Kathir stresses, arises only from supposing more than one. Remove the supposition and it dissolves.",
            "bn": "ইবন কাসীর উল্লেখ করেন, কালামশাস্ত্রের আলিমরা একই কথাকে নাম দিয়েছেন ‘পরস্পর বাধা দেওয়ার প্রমাণ’, দালীলুত তামানু। তিনি বলেন, ধরা যাক দুজন স্রষ্টা আছে। একজন চায় কোনো বস্তু নড়ুক, অন্যজন চায় সেটা স্থির থাকুক। কারও ইচ্ছাই যদি পূরণ না হয়, তবে দুজনেই অক্ষম, অথচ যাঁর অস্তিত্ব অপরিহার্য, তিনি অক্ষম হতে পারেন না। আবার দুজনের ইচ্ছা একসঙ্গে পূরণ হওয়াও অসম্ভব, কারণ ইচ্ছা দুটো পরস্পরবিরোধী। তাই একজনকে জিততেই হবে। যে জেতে, সে-ই অপরিহার্য ইলাহ; আর যার ইচ্ছা খারিজ হলো, সে নিছক এক সম্ভাব্য সত্তা, মোটেই ইলাহ নয়। ইবন কাসীর জোর দিয়ে বলেন, এই অসংগতি জন্মায় কেবল একাধিক ইলাহ ধরে নেওয়া থেকে। ধারণাটা সরালেই তা মিলিয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Claim Really Is",
          "bn": "দাবিটা আসলে কী"
        },
        "p": [
          {
            "en": "The verse ends by calling the claim of a son something God is far exalted above, and Sahih al-Bukhari records how God receives it. Ibn Abbas (RA) reported that the Prophet said Allah declares: \"The son of Adam tells a lie against Me though he has no right to, and he abuses Me though he has no right to. As for his lie against Me, it is his claim that I cannot recreate him as I created him before; and as for his abuse of Me, it is his saying I have offspring. No! Glorified be Me! I am far above taking a wife or offspring.\"",
            "bn": "আয়াত শেষ হয় এই বলে যে, সন্তানের দাবি থেকে আল্লাহ বহু ঊর্ধ্বে। আর সহীহ বুখারীর একটি হাদিস জানিয়ে দেয়, আল্লাহ নিজে এ দাবিকে কীভাবে দেখেন। ইবন আব্বাস (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন, আল্লাহ ঘোষণা করেন: ‘আদম-সন্তান আমার উপর মিথ্যা আরোপ করে, অথচ এর কোনো অধিকার তার নেই। আর সে আমাকে গালি দেয়, অথচ এরও কোনো অধিকার তার নেই। আমার উপর তার মিথ্যা আরোপ হলো তার এই দাবি যে, আমি তাকে আগে যেভাবে সৃষ্টি করেছি, সেভাবে আবার সৃষ্টি করতে পারব না। আর আমাকে তার গালি দেওয়া হলো তার এই কথা যে, আমার সন্তান আছে। কক্ষনো নয়! আমি পবিত্র! স্ত্রী বা সন্তান গ্রহণ করা থেকে আমি বহু ঊর্ধ্বে।’"
          },
          {
            "en": "Two things in the hadith line up with the verse. First, the claim of a child is placed not among small errors but among affronts to God, a shatm, an abuse, because it drags the Perfect and Needless down to the level of a creature who reproduces. Second, God answers it with the very word the verse ends on: subhani, glory be to Me, the tanzih that clears Him of the whole idea. The Qur'an and the Sunnah meet on one syllable, and it is a syllable of exaltation, not of argument.",
            "bn": "হাদিসের দুটি জিনিস আয়াতের সঙ্গে মিলে যায়। প্রথমত, সন্তানের দাবিকে ছোটখাটো ভুলের কাতারে নয়, বরং আল্লাহর প্রতি অবমাননার কাতারে রাখা হয়েছে, একে বলা হয়েছে ‘শাতম’ বা গালি। কারণ এ দাবি পরিপূর্ণ ও অভাবমুক্ত সত্তাকে টেনে নামায় বংশবৃদ্ধিকারী এক সৃষ্টির স্তরে। দ্বিতীয়ত, আল্লাহ এর জবাব দেন ঠিক সেই শব্দ দিয়ে, যেটিতে আয়াত শেষ হয়, ‘সুবহানী’, আমি পবিত্র, সেই তানযীহ যা তাঁকে গোটা ধারণাটি থেকে মুক্ত ঘোষণা করে। কুরআন আর সুন্নাহ একটি শব্দেই মিলে যায়, আর সে শব্দটা পবিত্রতা ঘোষণার, তর্কের নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Exalted Above Their Words",
          "bn": "তাদের কথার বহু ঊর্ধ্বে"
        },
        "p": [
          {
            "en": "\"Exalted is Allah above what they ascribe.\" At-Tabari reads the close as a declaring of God pure from all of it: from their saying He has a son, and from their saying He has a partner or a co-eternal deity to be worshipped. The verse does not leave the argument dangling as a clever puzzle. It gathers the whole disproof into an act of worship, the servant declaring God clear of every deficiency the deniers have hung on Him. Reasoning ends in tasbih; the mind's conclusion becomes the tongue's praise.",
            "bn": "‘তারা যা আরোপ করে তা থেকে আল্লাহ কত ঊর্ধ্বে।’ তাবারী এই শেষ অংশকে পড়েন আল্লাহকে এ সবকিছু থেকে পবিত্র ঘোষণা হিসেবে, তাদের এই কথা থেকে যে তাঁর সন্তান আছে, আর এই কথা থেকে যে তাঁর শরিক আছে কিংবা তাঁর সঙ্গে চিরন্তন কোনো উপাস্য আছে। আয়াত যুক্তিটাকে নিছক এক চতুর ধাঁধা হিসেবে ঝুলিয়ে রাখে না। গোটা খণ্ডনকে সে গুটিয়ে নেয় ইবাদতের এক কাজে, যেখানে বান্দা আল্লাহকে সেই সব ঘাটতি থেকে মুক্ত ঘোষণা করে, যা অস্বীকারকারীরা তাঁর গায়ে ঝুলিয়েছে। যুক্তি শেষ হয় তাসবীহে। মনের সিদ্ধান্ত হয়ে যায় জিহ্বার প্রশংসা।"
          },
          {
            "en": "As-Sa'di closes on a lovely note: the heavens speak by the tongue of their own condition, they make plain by the wonder of their forms, that the One who steers them is a single God, perfect in His names and attributes, and that all created things stand in need of Him for their very being and their worship alike. Just as they have no existence except by His lordship, they have no soundness except by worshipping Him alone. The proof against many gods becomes, in his hands, an invitation to give the one true God the undivided heart the sky already gives Him.",
            "bn": "সাদী শেষ করেন ভারি সুন্দর একটা কথায়। আকাশমণ্ডলী নিজের অবস্থার ভাষায় কথা বলে, নিজের বিস্ময়কর গড়ন দিয়ে স্পষ্ট করে দেয় যে, এদের যিনি পরিচালনা করেন তিনি এক ইলাহ, নিজের নাম ও গুণে পরিপূর্ণ। আর সমস্ত সৃষ্টি নিজের অস্তিত্বের জন্যও তাঁর মুখাপেক্ষী, ইবাদতের জন্যও। তাঁর রবত্ব ছাড়া যেমন এদের অস্তিত্ব নেই, তেমনি কেবল তাঁর ইবাদত ছাড়া এদের সুস্থ থাকাও নেই। বহু ইলাহের বিরুদ্ধে প্রমাণটা সাদীর হাতে হয়ে ওঠে একটা ডাক: একমাত্র সত্য ইলাহকে সেই অখণ্ড হৃদয় দিন, যা আকাশ আগে থেকেই তাঁকে দিয়ে রেখেছে।"
          },
          {
            "en": "One thing is worth saying plainly. This verse corrects a belief about God; it does not license contempt for anyone who holds that belief. The whole argument is aimed at a claim and not at a person, and it ends not in scorn but in tasbih. Its demand falls first on the reader's own tongue: watch how you speak of your Lord. When you catch yourself repeating some inherited half-thought about God, measure it against what He says of Himself, and if it will not stand, let the next words out of your mouth be the verse's own — glory be to Him, above all they ascribe.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। এই আয়াত আল্লাহ সম্পর্কে একটি বিশ্বাসকে শুধরে দেয়, কিন্তু সে বিশ্বাস যে রাখে, তাকে তুচ্ছ করার অনুমতি দেয় না। গোটা যুক্তির নিশানা একটি দাবি, কোনো মানুষ নয়, আর তা শেষ হয় বিদ্রূপে নয়, তাসবীহে। এর দাবি সবার আগে পড়ে পাঠকের নিজের জিভের উপর: নিজের রব সম্পর্কে কীভাবে কথা বলছেন, খেয়াল রাখুন। যখন দেখবেন, আল্লাহ সম্পর্কে বাপ-দাদার কাছ থেকে পাওয়া কোনো আধা-ভাবনা আপনি আওড়াচ্ছেন, তখন তা মিলিয়ে দেখুন তিনি নিজের সম্পর্কে যা বলেছেন তার সঙ্গে। না টিকলে আপনার মুখ থেকে পরের কথাটা হোক আয়াতেরই কথা: তিনি পবিত্র, তারা যা আরোপ করে তার সবকিছুর ঊর্ধ্বে।"
          }
        ]
      }
    ]
  },
  "23:96": {
    "sections": [
      {
        "h": {
          "en": "Nine Words After the Slander",
          "bn": "অপবাদের পরের নয় শব্দ"
        },
        "p": [
          {
            "en": "By this point in the surah the deniers have said the worst that can be said: that God took a son and that another deity shared His power (23:91), and that the messenger sent to them is possessed (23:70). The passage closes each charge with the refrain that God is exalted above what they ascribe (23:91). Then, still inside the same breath, comes the instruction to the man they are slandering. Not a defence of his honour, not a threat, but nine Arabic words: repel the evil with that which is best; We know best what they ascribe.",
            "bn": "সূরার এ জায়গায় এসে অস্বীকারকারীরা সবচেয়ে জঘন্য কথাগুলো বলে ফেলেছে: আল্লাহ সন্তান নিয়েছেন, আরেক ইলাহ তাঁর ক্ষমতার ভাগীদার (২৩:৯১), আর তাদের কাছে পাঠানো রাসূল উন্মাদ (২৩:৭০)। প্রতিটি অপবাদের শেষে আয়াত মনে করিয়ে দেয়, তারা যা আরোপ করে তা থেকে আল্লাহ কত পবিত্র (২৩:৯১)। তারপর একই ধারাবাহিকতায় নির্দেশ আসে সেই মানুষটির প্রতি, যাঁর নামে তারা অপবাদ রটাচ্ছে। নিজের সম্মান রক্ষার কোনো সাফাই নয়, কোনো হুমকিও নয়, বরং আরবিতে মাত্র নয়টি শব্দ: মন্দকে প্রতিহত করো সবচেয়ে উত্তম পন্থায়; তারা যা বলে, আমি তা ভালো করেই জানি।"
          },
          {
            "en": "At-Tabari reads 'the evil' as the harm the idolaters do the Prophet and their calling him a liar over what he brought them from God. God tells him to bear patiently, for God's sake, what he meets from them. At-Tabari adds a historical note that will matter later: this was commanded before the command to fight them. So the verse is not abstract advice about being pleasant. It is an order given to a wronged man, about specific people who were wronging him, at a specific stage of his mission.",
            "bn": "তাবারী 'মন্দ' বলতে বোঝেন মুশরিকদের দেওয়া কষ্ট, আর আল্লাহর কাছ থেকে নবী ﷺ যা এনেছেন তা নিয়ে তাঁকে মিথ্যাবাদী বলা। আল্লাহ তাঁকে বলছেন, এদের কাছ থেকে যে কষ্ট আসে, আল্লাহর জন্য তা ধৈর্য ধরে সহ্য করতে। তাবারী একটা ঐতিহাসিক কথাও জুড়ে দেন, যা পরে কাজে লাগবে: এ নির্দেশ এসেছিল তাদের সঙ্গে যুদ্ধের নির্দেশের আগে। তাই আয়াতটি ভদ্র ব্যবহারের ভাসা ভাসা উপদেশ নয়। এটি একজন মজলুম মানুষকে দেওয়া হুকুম, নির্দিষ্ট কিছু লোক সম্পর্কে, যারা তাঁর উপর জুলুম করছিল, আর তাঁর দাওয়াতের একটি নির্দিষ্ট পর্যায়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Counts as Best",
          "bn": "উত্তম বলতে কী"
        },
        "p": [
          {
            "en": "So what is the 'best' with which evil is to be repelled? Al-Baghawi answers in a single phrase: the trait that is best here is forgiveness (as-safh), turning away (al-i'rad), and patience (as-sabr). At-Tabari gives the same spine — overlooking and pardoning the ignorant among the idolaters, and enduring their harm. The command is not to feel no injury. It is to refuse to pass the injury back. The wrong is real; the reply is to absorb it rather than return it.",
            "bn": "তাহলে মন্দ ঠেকাতে হবে যে 'উত্তম' দিয়ে, সেটা কী? বাগাভী এক কথায় জবাব দেন: এখানে উত্তম গুণ হলো ক্ষমা (আস-সাফহ), মুখ ফিরিয়ে নেওয়া (আল-ই'রাদ) আর ধৈর্য (আস-সবর)। তাবারীর কথার মূলও তাই: মুশরিকদের মধ্যে যারা মূর্খ, তাদের এড়িয়ে যাওয়া, মাফ করে দেওয়া আর তাদের দেওয়া কষ্ট সয়ে যাওয়া। আঘাত গায়ে লাগবে না, নির্দেশটা তা নয়। নির্দেশ হলো আঘাতটা ফিরিয়ে না দেওয়া। অন্যায় সত্যিই ঘটেছে; তবু জবাব হলো তা ফেরত না দিয়ে নিজের ভেতরে সয়ে নেওয়া।"
          },
          {
            "en": "At-Tabari then records how the earliest readers filled the word in. Mujahid glossed it once as 'turn away from their harm to you,' and once, strikingly, as 'it is the greeting of peace — you greet him with salam when you meet him.' The best answer to an enemy's insult can be as small as a word of peace. Al-Hasan al-Basri went to the inner cost: by God, its owner does not reach this station until he swallows his anger and pardons what he hates. The verse is measured by what it asks of the heart, not the tongue alone.",
            "bn": "এরপর তাবারী তুলে ধরেন, প্রথম যুগের আলিমরা শব্দটার কী অর্থ করেছিলেন। মুজাহিদ একবার বলেন, এর মানে 'তোমাকে দেওয়া তাদের কষ্ট থেকে মুখ ফিরিয়ে নাও'। আরেকবার, অবাক করার মতো করে, বলেন: 'এ হলো সালাম; দেখা হলে তাকে সালাম দাও।' শত্রুর গালির সবচেয়ে ভালো জবাব একটা সালামের মতো ছোট্ট কিছুও হতে পারে। হাসান বসরী গেলেন ভেতরের দামের কথায়: আল্লাহর কসম, রাগ গিলে ফেলে অপছন্দের জিনিস মাফ না করা পর্যন্ত কেউ এই মর্যাদায় পৌঁছায় না। তাই আয়াতটা শুধু মুখের কথায় মাপা যায় না; মাপা হয় অন্তরের কাছে সে কী চায়, তা দিয়ে।"
          },
          {
            "en": "Al-Qurtubi lifts the same phrase to a principle: this is a command to pardon and to noble character (makarim al-akhlaq). Ma'arif al-Qur'an, in English, reads it as countering evil with good, oppression with justice, cruelty with mercy — virtues, it says, that God taught His Prophet and that ordinarily govern how Muslims settle affairs among themselves. Across the commentators the direction is one: the reply that is 'best' always stands a rung above the wrong, and never level with it.",
            "bn": "কুরতুবী একই কথাকে একটা নীতিতে তুলে আনেন: এ হলো ক্ষমা আর মহৎ চরিত্রের (মাকারিমুল আখলাক) নির্দেশ। মাআরিফুল কুরআনের ইংরেজি সংস্করণ এর অর্থ করে এভাবে: মন্দের জবাব ভালো দিয়ে, জুলুমের জবাব ইনসাফ দিয়ে, নিষ্ঠুরতার জবাব দয়া দিয়ে। সেখানে বলা হয়েছে, এসব গুণ আল্লাহ তাঁর নবীকে শিখিয়েছেন, আর মুসলিমরা সাধারণত নিজেদের মধ্যে বিষয়-আশয় মীমাংসা করে এগুলো মেনেই। সব তাফসীরকারের কথা একই দিকে যায়: 'উত্তম' জবাব সবসময় অন্যায়ের চেয়ে এক ধাপ উঁচুতে থাকে, কখনো তার সমান নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Antidote in Dealing with People",
          "bn": "মানুষের সঙ্গে চলার দাওয়াই"
        },
        "p": [
          {
            "en": "Ibn Kathir gives the verse a physician's image. He calls kindness toward whoever wrongs you the 'beneficial antidote' (at-tiryaq an-nafi') in mixing with people: you treat well whoever treats you badly, so as to win his heart, until his enmity turns to friendship and his hatred to love. Al-Muyassar states the plain rule beneath the image: if your enemies wrong you in word or deed, do not meet them with wrong, but repel their wrong with kindness of your own. The good is not weakness; it is the remedy that works on the other person.",
            "bn": "ইবন কাসীর আয়াতটি বোঝাতে চিকিৎসকের উপমা টানেন। যে আপনার সঙ্গে অন্যায় করে, তার প্রতি সদয় হওয়াকে তিনি বলেন মানুষের সঙ্গে চলাফেরার 'উপকারী দাওয়াই' (আত-তিরয়াকুন নাফি')। অর্থাৎ যে খারাপ ব্যবহার করে, তার মন জয় করতে আপনি তার সঙ্গে ভালো ব্যবহার করবেন, যতক্ষণ না তার শত্রুতা বন্ধুত্বে আর ঘৃণা ভালোবাসায় বদলে যায়। উপমার পেছনের সোজা নিয়মটা মুয়াসসার বলে দেয়: শত্রুরা কথায় বা কাজে আপনার সঙ্গে অন্যায় করলে অন্যায় দিয়ে জবাব দেবেন না; নিজের ভালো ব্যবহার দিয়ে তাদের অন্যায় ঠেকাবেন। ভালো ব্যবহার এখানে দুর্বলতা নয়; এ এমন ওষুধ, যা অপর মানুষটার ওপর কাজ করে।"
          },
          {
            "en": "As-Sa'di is careful to say that this is a choice of the higher road, not a denial of your rights. It is permitted, he notes, to punish a wrongdoer in kind; the verse asks for something better than what is permitted. He then lists what the kinder answer earns: the harm against you grows lighter, now and later; the wrongdoer is drawn toward the truth, nearer to regret and to turning back in repentance; the pardoner takes on the character of a doer of good; and he earns his reward from his Lord. Restraint, in this reading, is not loss but gain.",
            "bn": "সাদী মনে করিয়ে দেন, এটা নিজের হক অস্বীকার করা নয়; এটা বড় মনের পথটা বেছে নেওয়া। তিনি বলেন, অন্যায়কারীকে সমান সমান শাস্তি দেওয়া জায়েজ; কিন্তু আয়াত জায়েজের চেয়েও উত্তম কিছু চায়। এরপর তিনি নরম জবাবের লাভগুলো গুনে দেখান। আপনার ওপর আসা কষ্ট হালকা হয়, এখনও, পরেও। অন্যায়কারী সত্যের দিকে আকৃষ্ট হয়, লজ্জিত হয়ে তওবা করে ফিরে আসার কাছাকাছি পৌঁছায়। যে মাফ করে, সে মুহসিনের গুণ পায়। আর সে তার রবের কাছ থেকে সওয়াব পায়। এই ব্যাখ্যায় সংযম লোকসান নয়, লাভ।"
          }
        ]
      },
      {
        "h": {
          "en": "Enmity Turned to Friendship",
          "bn": "শত্রুতা যখন বন্ধুত্ব হয়"
        },
        "p": [
          {
            "en": "Both Ibn Kathir and as-Sa'di read this verse alongside another that says the same thing more fully. In Surah Fussilat, God commands: repel evil with that which is better, and behold, the one between whom and you there was enmity becomes as though he were a devoted friend (41:34). The promise is not merely that you will keep your composure, but that the relationship itself can turn. An insult answered with kindness can end not in a truce but in warmth. That is the horizon the shorter verse in Surah al-Mu'minun is pointing toward.",
            "bn": "ইবন কাসীর আর সাদী দুজনেই এ আয়াত পড়েন আরেকটি আয়াতের সঙ্গে মিলিয়ে, যেখানে একই কথা আরও বিস্তারিত এসেছে। সূরা হা-মীম সাজদায় আল্লাহ আদেশ করেন: মন্দকে প্রতিহত করো যা উত্তম তা দিয়ে; তখন দেখবে, তোমার সঙ্গে যার শত্রুতা ছিল, সে যেন অন্তরঙ্গ বন্ধু (৪১:৩৪)। প্রতিশ্রুতিটা শুধু এই নয় যে আপনি মাথা ঠান্ডা রাখতে পারবেন; সম্পর্কটাই বদলে যেতে পারে। গালির জবাবে ভালো ব্যবহার করলে শেষটা কেবল মিটমাটে নয়, আন্তরিকতায়ও গড়াতে পারে। সূরা মুমিনূনের ছোট আয়াতটি সেই দূরের লক্ষ্যের দিকেই ইশারা করছে।"
          },
          {
            "en": "But the same passage guards the promise from wishful thinking. None is granted this, God continues, except those who are patient, and none is granted it except one of great fortune (41:35). Ibn Kathir explains: nobody is inspired to this quality except those who patiently bear people's insults and answer bad treatment with good, and the 'great fortune' is a share in this world and the next. The verse does not pretend the response is easy. It says only that it is rare, and that the reward for it is large.",
            "bn": "তবে ওই একই জায়গায় কুরআন প্রতিশ্রুতিটাকে মনগড়া আশা থেকে আগলে রাখে। আল্লাহ আরও বলেন, এ গুণ কেবল তারাই পায় যারা ধৈর্যশীল, আর কেবল সে-ই পায় যে মহাভাগ্যবান (৪১:৩৫)। ইবন কাসীর বলেন, যারা মানুষের গালি ধৈর্য ধরে সয়ে নেয় আর খারাপ ব্যবহারের জবাব দেয় ভালো দিয়ে, কেবল তারাই এ গুণের তাওফিক পায়। আর 'মহাভাগ্য' মানে দুনিয়া ও আখিরাত দুই জায়গার প্রাপ্য অংশ। আয়াত এ জবাবকে সহজ বলে দাবি করে না। শুধু বলে, এমন মানুষ বিরল, আর এর প্রতিদান বিশাল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Strength That Holds Back",
          "bn": "যে শক্তি নিজেকে থামায়"
        },
        "p": [
          {
            "en": "None of the commentators consulted for this verse attaches a hadith directly to it, so the following narration is brought only to illustrate al-Hasan's reading — swallowing anger — and not as a report tied to the verse. Al-Bukhari records from Abu Hurayra (may God be pleased with him) that the Messenger of God said, 'The strong man is not the good wrestler; the strong man is he who controls himself when he is angry' (Sahih al-Bukhari 6114). The grading is Bukhari's own: sahih.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনো তাফসীরকারই সরাসরি এর সঙ্গে কোনো হাদিস যুক্ত করেননি। তাই নিচের বর্ণনাটি আয়াতের সঙ্গে জোড়া কোনো বর্ণনা হিসেবে আনা হচ্ছে না। আনা হচ্ছে কেবল হাসান বসরীর ব্যাখ্যা, অর্থাৎ রাগ গিলে ফেলার কথাটা বোঝাতে। বুখারী আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: 'শক্তিশালী সে নয়, যে কুস্তিতে মানুষকে হারিয়ে দেয়; শক্তিশালী সে-ই, যে রাগের সময় নিজেকে সামলে রাখে' (সহীহ বুখারী ৬১১৪)। এ মান বুখারীর নিজের: সহীহ।"
          },
          {
            "en": "The hadith turns the ordinary picture of strength inside out. The man who repels evil with evil feels powerful in the moment; the Prophet's words say he has in fact been overpowered — by his own anger. Real strength is the ability to hold the reaction back. This is exactly the discipline the verse asks: not the absence of a wound, but the mastery not to strike back through it. Whoever can do that is, in the language of Surah Fussilat, the owner of a great fortune.",
            "bn": "হাদিসটি শক্তির চেনা ছবিটা উল্টে দেয়। যে মন্দের জবাব মন্দ দিয়ে দেয়, সেই মুহূর্তে সে নিজেকে শক্তিশালী ভাবে। অথচ নবী ﷺ-এর কথা বলছে, আসলে সে হেরে গেছে, নিজের রাগের কাছেই। আসল শক্তি হলো প্রতিক্রিয়াটা আটকে রাখতে পারা। আয়াত ঠিক এই সংযমই চায়: আঘাত লাগবে না, তা নয়; আঘাত লাগার পরও পাল্টা আঘাত না করার মতো নিজের ওপর নিয়ন্ত্রণ। যে তা পারে, সূরা হা-মীম সাজদার ভাষায় সে-ই মহাভাগ্যবান।"
          }
        ]
      },
      {
        "h": {
          "en": "He Knows What They Ascribe",
          "bn": "তিনি জানেন তারা কী বলে"
        },
        "p": [
          {
            "en": "The verse does not leave the believer to swallow the wrong and simply forget it. It ends: We know best what they ascribe. At-Tabari unfolds the pronoun: We know the lies and slander they fasten on God, and We know the evil they say about you, and We will requite them for all of it — so let what you hear from them not grieve you. The command to hold back is paired with a guarantee. Nothing said is lost or unseen; it is on record with the only One who has the right to settle it.",
            "bn": "আয়াত মুমিনকে এমন অবস্থায় ছেড়ে দেয় না যে সে অন্যায় গিলে ফেলবে আর ব্যাপারটা স্রেফ ভুলে যাবে। আয়াতের শেষ কথা: তারা যা বলে, আমি তা ভালো করেই জানি। তাবারী এর ব্যাখ্যায় বলেন: আল্লাহর নামে তারা যে মিথ্যা আর অপবাদ রটায় তা আমি জানি, তোমাকে নিয়ে যে মন্দ কথা বলে তাও জানি, আর এসবের প্রতিফল আমি তাদের দেব; তাই তাদের কাছে যা শোনো, তাতে দুঃখ পেয়ো না। সংযমের নির্দেশের সঙ্গে আছে একটা নিশ্চয়তাও। কোনো কথা হারায় না, কিছুই তাঁর চোখ এড়ায় না। সব লেখা থাকে তাঁর কাছে, মীমাংসার হক যাঁর একার।"
          },
          {
            "en": "As-Sa'di reads the closing words as God's own patience held up as a model for the servant. Our knowledge, he writes, has encompassed what they say; and We have been forbearing (halim) with them, and granted them respite, and been patient over them, while the right is Ours and it is We whom they belie. Then, he says, you — Muhammad — ought all the more to be patient over what they say and to answer them with good. The believer's forbearance is not naive; it rests on the certainty that the account is God's, kept perfectly, and closed by Him in His own time.",
            "bn": "সাদী শেষ কথাগুলোকে পড়েন বান্দার জন্য আল্লাহর নিজের ধৈর্যের নমুনা হিসেবে। তিনি লেখেন, তারা যা বলে আমার জ্ঞান তা ঘিরে রেখেছে; আর আমি তাদের প্রতি হিলম দেখিয়েছি, অবকাশ দিয়েছি, ধৈর্য ধরেছি, অথচ হক আমারই আর তারা আমাকেই মিথ্যা বলে। তারপর, তিনি বলেন, হে মুহাম্মদ, তোমার তো আরও বেশি করে তাদের কথায় ধৈর্য ধরা আর ভালো দিয়ে জবাব দেওয়া উচিত। মুমিনের সহনশীলতা বোকামি নয়; তা দাঁড়িয়ে আছে এই নিশ্চয়তার উপর যে হিসাবটা আল্লাহর, নিখুঁতভাবে রাখা, আর তিনিই তা নিজের সময়ে চুকাবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Truce, or a Lasting Rule",
          "bn": "সাময়িক নাকি স্থায়ী বিধান"
        },
        "p": [
          {
            "en": "The commentators divide over how far the command reaches. Al-Baghawi holds that it ordered patience with the idolaters and restraint from fighting, and that it was then abrogated by the 'verse of the sword.' Al-Qurtubi draws a line through the middle: whatever in this verse concerns conduct among the believers is fixed and remains in the community forever; only the part about making peace with the deniers and leaving them unconfronted was abrogated by fighting — which, he says, makes it in that respect a verse of truce. Ma'arif al-Qur'an takes the same view that the ruling toward hostile unbelievers was later changed.",
            "bn": "নির্দেশটা কতদূর প্রযোজ্য, তা নিয়ে তাফসীরকারদের মত ভিন্ন। বাগাভীর মতে, এ আয়াতে মুশরিকদের ব্যাপারে ধৈর্য ধরতে আর যুদ্ধ থেকে বিরত থাকতে বলা হয়েছিল, পরে আয়াতুস সাইফ (তরবারির আয়াত) দিয়ে তা রহিত হয়েছে। কুরতুবী মাঝামাঝি একটা ভাগ করেন। এ আয়াতে মুমিনদের নিজেদের মধ্যে আচরণের যে কথা আছে, তা স্থায়ী, উম্মতের মধ্যে চিরকাল বহাল থাকবে। কেবল অস্বীকারকারীদের সঙ্গে সন্ধি করে চলা আর তাদের সঙ্গে সংঘাতে না যাওয়ার অংশটুকু যুদ্ধের বিধান দিয়ে রহিত হয়েছে; তাঁর ভাষায়, এ দিক থেকে এটি সন্ধির আয়াত। মাআরিফুল কুরআনও বলে, শত্রুভাবাপন্ন কাফিরদের ব্যাপারে বিধানটি পরে বদলেছে।"
          },
          {
            "en": "Yet as-Sa'di and Ibn Kathir treat the verse as standing guidance on character, with no mention of abrogation, drawing from it a permanent ethic of answering harm with good. This is a genuine disagreement among the mufassirun, and it is left here as theirs; the verse itself pronounces no verdict on it. What must be said plainly is that this juristic discussion of an early command describes a moment in the Prophet's mission and the scholars' debate over it. It licenses nothing against any living person or community today, and the verse's own instruction runs the other way — toward restraint and good.",
            "bn": "তবে সাদী আর ইবন কাসীর আয়াতটিকে চরিত্রের স্থায়ী নির্দেশনা হিসেবেই দেখেন। রহিত হওয়ার কোনো কথা তাঁরা তোলেন না; বরং এ থেকে বের করেন কষ্টের জবাব ভালো দিয়ে দেওয়ার এক চিরস্থায়ী নীতি। এ মতভেদ তাফসীরকারদের মধ্যে সত্যিই আছে, আর এখানে তা তাঁদের মতভেদ হিসেবেই রাখা হলো; আয়াত নিজে এ নিয়ে কোনো রায় দেয় না। তবে একটা কথা পরিষ্কার করে বলা দরকার। প্রথম যুগের একটি নির্দেশ নিয়ে এই ফিকহি আলোচনা নবী ﷺ-এর দাওয়াতের একটি পর্ব আর তা নিয়ে আলিমদের বিতর্কের বিবরণ মাত্র। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এটি কোনো কিছুরই অনুমতি দেয় না। আর আয়াতের নিজের নির্দেশ চলে উল্টো দিকে: সংযম আর ভালো ব্যবহারের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Kindness Cannot Reach",
          "bn": "যেখানে ভালো ব্যবহার পৌঁছায় না"
        },
        "p": [
          {
            "en": "As-Sa'di draws a final line before the passage moves on. Kindness, he says, is the servant's duty in the face of a human wrongdoer; but the wrongdoer who is a devil cannot be won by kindness at all, for he calls his followers only to the Fire. Against him the duty is not good treatment but seeking refuge — which is exactly why the very next verse teaches the prayer, 'My Lord, I seek refuge in You from the incitements of the devils' (23:97). Human enmity you answer with good; the whisper behind it you answer with God.",
            "bn": "আয়াতগুলো সামনে এগোনোর আগে সাদী শেষ একটা সীমারেখা টানেন। তিনি বলেন, অন্যায়কারী যদি মানুষ হয়, তার সঙ্গে ভালো ব্যবহার করা বান্দার দায়িত্ব। কিন্তু অন্যায়কারী যদি শয়তান হয়, ভালো ব্যবহারে তাকে কিছুতেই জয় করা যায় না, কারণ সে তার অনুসারীদের ডাকে কেবল আগুনের দিকে। তার বেলায় দায়িত্ব ভালো ব্যবহার নয়, আশ্রয় চাওয়া। ঠিক এ কারণেই পরের আয়াত এই দোয়া শেখায়: 'হে আমার রব, শয়তানের কুমন্ত্রণা থেকে আমি আপনার কাছে আশ্রয় চাই' (২৩:৯৭)। মানুষের শত্রুতার জবাব ভালো ব্যবহারে; তার পেছনের কুমন্ত্রণার জবাব আল্লাহর আশ্রয়ে।"
          },
          {
            "en": "For the reader the verse lands close to home. Most of the harm we meet is not from open enemies of the faith but from a sharp word, a slight, a wrong done by someone near. The instruction is the same: do not return it in kind; answer with something a rung better, even if only a restrained silence or a greeting of peace. And when the urge to strike back is strong, hold the two halves of the verse together — God has already heard every word, and He alone will settle it. That knowledge is what makes the gentler answer possible.",
            "bn": "পাঠকের নিজের জীবনেও আয়াতটি খুব কাছের। আমরা যত কষ্ট পাই, তার বেশিরভাগ দ্বীনের প্রকাশ্য শত্রুর কাছ থেকে আসে না; আসে কাছের কারও একটা কড়া কথা, একটু অবহেলা বা কোনো অন্যায় থেকে। নির্দেশ সেই একই: সমানে সমানে ফিরিয়ে দেবেন না। জবাব দিন এক ধাপ ভালো কিছু দিয়ে, তা যদি শুধু সংযত নীরবতা বা একটা সালামও হয়। আর পাল্টা আঘাত করার তাগিদ যখন প্রবল হয়, তখন আয়াতের দুই অংশ একসঙ্গে মনে রাখুন: আল্লাহ প্রতিটি কথা আগেই শুনেছেন, আর মীমাংসা তিনি একাই করবেন। এই জানাটাই নরম জবাব দেওয়াকে সম্ভব করে।"
          }
        ]
      }
    ]
  },
  "23:97": {
    "sections": [
      {
        "h": {
          "en": "After Kindness, a Refuge",
          "bn": "সদাচরণের পরে আশ্রয়"
        },
        "p": [
          {
            "en": "Wa-qul rabbi a'udhu bika min hamazati sh-shayatin: and say, my Lord, I seek refuge in You from the hamazat of the devils. Seven Arabic words, placed straight after 23:96, which told the Prophet ﷺ to repel evil with what is better. Ibn Kathir's note follows that order. Having shown how to treat people, Allah commanded him to seek refuge from the devils, because no stratagem avails against them and they are not won over by good treatment. The article on 23:96 ends on this turn; here it is the starting point.",
            "bn": "ওয়া কুল রব্বি আঊযু বিকা মিন হামাযাতিশ শায়াতীন: আর বলো, হে আমার রব, শয়তানদের হামাযাত থেকে আমি তোমার আশ্রয় চাই। আরবিতে মাত্র সাতটি শব্দ, আর তা এসেছে ঠিক ২৩:৯৬-এর পরে, যেখানে নবী ﷺ-কে বলা হয়েছিল মন্দকে উত্তম কিছু দিয়ে প্রতিহত করতে। ইবন কাসীরের ব্যাখ্যাও এই ক্রম ধরে এগোয়। মানুষের সঙ্গে আচরণের পথ শেখানোর পর আল্লাহ তাঁকে শয়তানদের থেকে আশ্রয় চাইতে বললেন। কারণ তাদের বিরুদ্ধে কোনো কৌশল কাজে আসে না, আর ভালো ব্যবহারে তারা বশও হয় না। ২৩:৯৬-এর প্রবন্ধ শেষ হয়েছে এই মোড়ে এসে। এখানে সেখান থেকেই শুরু।"
          },
          {
            "en": "Al-Qurtubi finds a closer link. Allah, he says, commanded His Prophet ﷺ and the believers to seek refuge from Satan in his hamazat, and these are the surges of anger (sawrat al-ghadab) in which a person no longer controls himself. They were, it seems to him, what used to befall the believers in their dealings with the disbelievers, so that open hostility broke out, and for that reason the verse was joined to this one. Repelling evil with good is exactly what such a surge makes impossible.",
            "bn": "কুরতুবী আরও কাছের একটা যোগসূত্র দেখান। তিনি বলেন, আল্লাহ তাঁর নবী ﷺ ও মুমিনদের আদেশ করেছেন শয়তানের হামাযাত থেকে আশ্রয় চাইতে। আর এগুলো হলো রাগের সেই প্রবল ঝাপটা (সাওরাতুল গাদাব), যার মধ্যে মানুষ নিজের উপর নিয়ন্ত্রণ হারায়। তাঁর মনে হয়, কাফিরদের সঙ্গে লেনদেনে মুমিনদের উপর এগুলোই আসত, তাতে খোলাখুলি শত্রুতা বেধে যেত। এ কারণেই আয়াতটি আগের আয়াতের সঙ্গে জোড়া লেগেছে। মন্দকে ভালো দিয়ে ঠেকানো, রাগের এমন ঝাপটাই তো তা অসম্ভব করে তোলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Jab From Behind",
          "bn": "পেছন থেকে খোঁচা"
        },
        "p": [
          {
            "en": "At-Tabari defines the word through a near neighbour: al-hamz is al-ghamz, a pressing or squeezing. From the same sense, he notes, the glottal catch in speech is called a hamza, and hamazat is simply the plural of hamza. The verse therefore speaks of many such presses, not one. Al-Qurtubi gives the root meaning as nakhs and daf', prodding and pushing, and quotes the usage: hamazahu, lamazahu, nakhasahu, all meaning that someone pushed him. Al-Baghawi gives the root of hamz as forceful pushing (shiddat ad-daf').",
            "bn": "তাবারী শব্দটির অর্থ বোঝান কাছাকাছি আরেকটি শব্দ দিয়ে: হামায মানে গামায, অর্থাৎ চাপ দেওয়া বা চেপে ধরা। তিনি দেখান, এই অর্থ থেকেই কথার ভেতরের হঠাৎ থমকে যাওয়া ধ্বনিটির নাম হামযা, আর হামাযাত হলো হামযার বহুবচন। তাহলে আয়াত একটি চাপের কথা বলছে না, বলছে অনেকগুলোর কথা। কুরতুবী মূল অর্থ বলেন নাখস ও দাফ', অর্থাৎ খোঁচা দেওয়া আর ধাক্কা দেওয়া। সঙ্গে আরবদের প্রয়োগও তুলে দেন: হামাযাহু, লামাযাহু, নাখাসাহু, সবগুলোর অর্থ, সে তাকে ঠেলে দিল। বাগাভীও হামাযের মূল অর্থ বলেন জোরালো ধাক্কা (শিদ্দাতুদ দাফ')।"
          },
          {
            "en": "Al-Qurtubi then cites al-Layth for a distinction between two related words: hamz is speech behind a person's back, lamz is to his face. He pictures the devil whispering, murmuring his suggestions into the breast of the son of Adam, and glosses the verse's word as the devils' promptings (nazaghat) that distract from the remembrance of Allah. The danger he describes is a diversion more than a blow.",
            "bn": "এরপর কুরতুবী লাইসের বরাতে কাছাকাছি দুটি শব্দের পার্থক্য তুলে ধরেন: হামায হলো কারও আড়ালে, পেছনে বলা কথা, আর লামায হলো মুখের উপর বলা। তারপর তিনি শয়তানের ছবি আঁকেন, যে আদমসন্তানের বুকের ভেতর ফিসফিস করে কুমন্ত্রণা ঢালে। আয়াতের শব্দটির ব্যাখ্যা তিনি দেন শয়তানদের সেই উসকানি (নাযাগাত) দিয়ে, যা আল্লাহর জিকির থেকে মনকে অন্যদিকে ব্যস্ত করে রাখে। তাঁর বর্ণনায় বিপদটা আঘাতের চেয়ে বেশি মনোযোগ সরানোর।"
          }
        ]
      },
      {
        "h": {
          "en": "A Grip, or a Whisper",
          "bn": "শ্বাসরোধ, নাকি ফিসফিসানি"
        },
        "p": [
          {
            "en": "The early explanations lean in different directions. At-Tabari relays Ibn Zayd, through Yunus and Ibn Wahb: the hamazat of the devils are their strangling of people, and that is their hamazat. At-Tabari's own paraphrase keeps that sense in front: I seek protection with You from the strangling (khanq) of the devils and their hamazat. For him the word covers something done to the body, a seizing grip.",
            "bn": "প্রথম যুগের ব্যাখ্যাগুলো ভিন্ন ভিন্ন দিকে ঝোঁকে। তাবারী ইউনুস ও ইবন ওয়াহবের সূত্রে ইবন যায়দের কথা বর্ণনা করেন: শয়তানদের হামাযাত হলো মানুষের শ্বাসরোধ করা, এটাই তাদের হামাযাত। তাবারীর নিজের ব্যাখ্যাতেও এ অর্থটাই সামনে থাকে: আমি তোমার কাছে রক্ষা চাই শয়তানদের শ্বাসরোধ (খান্ক) থেকে আর তাদের হামাযাত থেকে। তাঁর কাছে শব্দটি শরীরের উপর ঘটা কিছুকেও ধরে, যেন চেপে ধরা এক মুঠো।"
          },
          {
            "en": "Al-Baghawi gathers other voices. Al-Hasan: their whisperings (wasawis). Mujahid: their puffing and their spitting (nafkh and nafth). Those he calls the people of meanings: their pushing of people toward sins by leading them astray. The Muyassar folds the inward reading into a single sentence: the seduction of the devils, who lure toward falsehood and corruption and away from the truth, and their whispering. Here the hamza works on the mind, and its aim is a deed.",
            "bn": "বাগাভী আরও কয়েকজনের কথা জড়ো করেন। হাসান বলেন: তাদের কুমন্ত্রণা (ওয়াসাউইস)। মুজাহিদ বলেন: তাদের ফুঁ আর থুতু (নাফখ ও নাফস)। যাঁদের তিনি অর্থবিদ বলেন, তাঁদের মতে: পথভ্রষ্ট করে মানুষকে গুনাহের দিকে ঠেলে দেওয়া। মুয়াসসার ভেতরের দিকের এ ব্যাখ্যাকে এক বাক্যে গুছিয়ে দেয়: শয়তানদের প্রলোভন, যা বাতিল আর ফাসাদের দিকে টানে, সত্য থেকে ফিরিয়ে রাখে, আর তাদের কুমন্ত্রণা। এখানে ধাক্কাটা কাজ করে মনের উপর, আর তার লক্ষ্য একটা কাজ করিয়ে নেওয়া।"
          },
          {
            "en": "In the texts consulted here, none of these commentators rejects another's gloss. Still, the weight differs. At-Tabari and Ibn Zayd lead with a grip on the body; al-Hasan, the people of meanings and the Muyassar lead with a voice in the mind. It asks for refuge from hamazat in the plural, and so it can be said both by someone afraid of what is happening to him and by someone afraid of what he is about to do.",
            "bn": "এখানে যেসব তাফসীর দেখা হয়েছে, তাতে কেউ অন্যের ব্যাখ্যা নাকচ করেননি। তবু জোরটা আলাদা জায়গায়। তাবারী আর ইবন যায়দ আগে আনেন শরীরের উপর চেপে বসা মুঠোর কথা। হাসান, অর্থবিদরা আর মুয়াসসার আগে আনেন মনের ভেতরের আওয়াজের কথা। সে আশ্রয় চায় বহুবচনের হামাযাত থেকে। তাই এ দোয়া বলতে পারে সে-ও, যে নিজের উপর কী ঘটছে তা নিয়ে ভীত, আবার সে-ও, যে নিজে কী করে বসবে তা নিয়ে ভীত।"
          }
        ]
      },
      {
        "h": {
          "en": "When Anger Takes the Reins",
          "bn": "রাগ যখন লাগাম ধরে"
        },
        "p": [
          {
            "en": "Al-Qurtubi states his conclusion directly: the promptings and the surges of anger that come from the devil are what this verse seeks refuge from. Read this way, the verse speaks to the moment when anger is about to answer in kind, and it places a prayer in that gap, before the reply leaves the mouth. Ma'arif al-Qur'an likewise ties the prayer to sudden bursts of rage that rob people of self-control; its further claim that the Prophet ﷺ urged it for this, given without a source, is not relied on here.",
            "bn": "কুরতুবী তাঁর সিদ্ধান্ত সরাসরি বলে দেন: শয়তানের দিক থেকে আসা উসকানি আর রাগের ঝাপটা, এগুলো থেকেই এ আয়াতে আশ্রয় চাওয়া হয়েছে। এভাবে পড়লে আয়াতটি সেই মুহূর্তের কথা বলে, যখন রাগ একই রকম জবাব দিতে উদ্যত। আর ঠিক সেই ফাঁকে, জবাবটা মুখ থেকে বেরোনোর আগেই, আয়াত একটি দোয়া বসিয়ে দেয়। মাআরিফুল কুরআনও দোয়াটিকে জুড়ে দেয় রাগের সেই হঠাৎ বিস্ফোরণের সঙ্গে, যা মানুষের আত্মনিয়ন্ত্রণ কেড়ে নেয়। তবে নবী ﷺ এ উদ্দেশ্যে এটি পড়তে উৎসাহ দিয়েছেন বলে সেখানে যে কথা আছে, তার কোনো সূত্র দেওয়া হয়নি, তাই এখানে তার উপর ভর করা হয়নি।"
          },
          {
            "en": "What the verse does not do should be said plainly. It names devils as the source of the push, not the person in front of you. Al-Qurtubi's remark about clashes between believers and disbelievers describes what he thought befell the first community; it licenses nothing against any living person or community, and gives no one leave to call a neighbour, a rival or a whole people devils. The refuge is sought from what moves behind the anger, not from those who happen to provoke it.",
            "bn": "আয়াতটি কী করে না, সেটা সোজাসুজি বলা দরকার। ধাক্কার উৎস হিসেবে আয়াত নাম নিচ্ছে শয়তানদের, আপনার সামনের মানুষটির নয়। মুমিন আর কাফিরদের সংঘাত নিয়ে কুরতুবীর মন্তব্য প্রথম যুগের মুসলিমদের উপর যা ঘটত বলে তিনি মনে করেছেন, তারই বর্ণনা। এটি জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছুরই অনুমতি দেয় না। প্রতিবেশী, প্রতিদ্বন্দ্বী বা গোটা কোনো জাতিকে শয়তান বলার অধিকারও কাউকে দেয় না। আশ্রয় চাওয়া হয় রাগের পেছনে যে নড়াচড়া করে তার থেকে, যারা রাগিয়ে দেয় তাদের থেকে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Puffing, Spitting and a Fit",
          "bn": "ফুঁ, থুতু আর মূর্ছা"
        },
        "p": [
          {
            "en": "Ibn Kathir recalls, from his earlier discussion of seeking refuge, a formula he attributes to the Messenger of Allah ﷺ that names hamz alongside two other things. The version he gives comes from Abu Sa'id al-Khudri, and the collectors themselves question its chain: Abu Dawud reports that it is said to come from al-Hasan with no Companion named, the mistake being a narrator's, and at-Tirmidhi records criticism of its chain and Ahmad's verdict that it is not sound. It is not quoted here.",
            "bn": "ইবন কাসীর আশ্রয় চাওয়া নিয়ে তাঁর আগের আলোচনা থেকে একটি দোয়ার কথা মনে করিয়ে দেন, যা তিনি আল্লাহর রাসূল ﷺ-এর দিকে সম্পর্কিত করেন এবং যাতে হামাযের সঙ্গে আরও দুটি জিনিসের নাম আছে। তিনি যে বর্ণনাটি দেন, তা আবু সাঈদ খুদরী (রাঃ)-এর সূত্রে, আর এর সনদ নিয়ে সংকলকেরা নিজেরাই প্রশ্ন তুলেছেন। আবু দাউদ জানান, বলা হয় এটি হাসান থেকে এসেছে, মাঝে কোনো সাহাবীর নাম নেই, আর ভুলটা এক বর্ণনাকারীর। তিরমিযী এর সনদের সমালোচনা উল্লেখ করেন, সঙ্গে আহমাদের রায়ও: এটি সহীহ নয়। তাই এখানে তা উদ্ধৃত করা হচ্ছে না।"
          },
          {
            "en": "A different narration carries the same three words with no such remark. Abu Dawud (764) records from Jubayr ibn Mut'im (RA) that he saw the Messenger of Allah ﷺ praying, and he said: 'Allah is the greatest, greatly; praise be to Allah, abundantly; glory be to Allah morning and evening,' each three times, then: 'I seek refuge in Allah from Satan, from his puffing, his spitting and his hamz' (min nafkhihi wa nafthihi wa hamzihi). Abu Dawud gives no grading.",
            "bn": "আরেকটি বর্ণনায় একই তিনটি শব্দ আছে, তাতে এমন কোনো আপত্তি নেই। আবু দাউদ (৭৬৪) জুবায়র ইবন মুতইম (রাঃ) থেকে বর্ণনা করেন, তিনি আল্লাহর রাসূল ﷺ-কে নামায পড়তে দেখেছেন, আর তিনি বলছিলেন: ‘আল্লাহ সবচেয়ে বড়, অতি বড়; আল্লাহর জন্য প্রশংসা, অঢেল; সকাল-সন্ধ্যা আল্লাহর পবিত্রতা,’ প্রতিটি তিনবার। তারপর: ‘আমি আল্লাহর আশ্রয় চাই শয়তান থেকে, তার ফুঁ, তার থুতু আর তার হামায থেকে’ (মিন নাফখিহী ওয়া নাফসিহী ওয়া হামযিহী)। আবু দাউদ এর কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "The narrator 'Amr then glosses the three: his spitting is poetry, his puffing is pride, and his hamz is al-muta. Al-Qurtubi quotes this gloss from Abu Dawud's book and adds, from Ibn Majah, that al-muta means madness (junun). Here hamz is no longer a whisper but a seizure that overturns the mind, which sits close to Ibn Zayd's strangling and far from al-Hasan's whisperings. The verse's small word is wide enough to hold both.",
            "bn": "এরপর বর্ণনাকারী আমর তিনটির ব্যাখ্যা দেন: তার থুতু হলো কবিতা, তার ফুঁ হলো অহংকার, আর তার হামায হলো আল-মূতা। কুরতুবী আবু দাউদের গ্রন্থ থেকে এ ব্যাখ্যা উদ্ধৃত করেন, আর ইবন মাজাহর বরাতে যোগ করেন, আল-মূতা মানে পাগলামি (জুনূন)। এখানে হামায আর কুমন্ত্রণা নয়, এমন এক আক্রমণ যা বুদ্ধি উল্টে দেয়। এটা ইবন যায়দের শ্বাসরোধের ব্যাখ্যার কাছাকাছি, আর হাসানের কুমন্ত্রণার ব্যাখ্যা থেকে দূরে। আয়াতের ছোট্ট এক শব্দ দুটোকেই ধারণ করার মতো প্রশস্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Present at Every Affair",
          "bn": "প্রতিটি কাজে উপস্থিত"
        },
        "p": [
          {
            "en": "The sentence runs on into 23:98: and I seek refuge in You, my Lord, lest they be present with me. At-Tabari, again through Ibn Zayd, glosses it as in any matter of mine, and al-Baghawi gives the reason presence is named: when the devil is present with someone, he whispers to him. Al-Qurtubi cites a reading of Ubayy with 'a'idhan bika, taking refuge in You, in both clauses, and explains: if they are present they stand ready to jab, and where there is no presence there is no hamz.",
            "bn": "বাক্যটি গড়িয়ে যায় ২৩:৯৮-এ: আর হে আমার রব, আমি তোমার আশ্রয় চাই, যেন তারা আমার কাছে উপস্থিত না হয়। তাবারী এখানেও ইবন যায়দের সূত্রে ব্যাখ্যা দেন: আমার যেকোনো বিষয়ে। বাগাভী জানান, উপস্থিতির কথা কেন আলাদা করে বলা হলো: শয়তান কারও কাছে উপস্থিত হলেই তাকে কুমন্ত্রণা দেয়। কুরতুবী উবাইয়ের একটি কিরাআত উল্লেখ করেন, যেখানে দুই অংশেই আছে ‘আইযান বিকা’, তোমার আশ্রয় নিয়ে। তারপর ব্যাখ্যা দেন: তারা উপস্থিত থাকলে খোঁচা দিতে তৈরি থাকে, আর উপস্থিতি না থাকলে খোঁচাও নেই।"
          },
          {
            "en": "Ibn Kathir draws a practice from it: for this reason the remembrance of Allah was commanded at the start of affairs, since it drives the devils away at eating, intercourse, slaughter and the like. Al-Qurtubi brings Jabir's hadith, which Muslim includes in his Sahih (2033d): 'Satan is present with one of you at everything he does, even at his food. So if a morsel falls from one of you, let him remove whatever dirt is on it, then eat it and not leave it for Satan; and when he finishes, let him lick his fingers, for he does not know in which part of his food the blessing lies.'",
            "bn": "ইবন কাসীর এখান থেকে একটি আমল বের করেন: এ কারণেই প্রতিটি কাজের শুরুতে আল্লাহর জিকিরের আদেশ এসেছে, কারণ খাওয়া, স্ত্রী-মিলন, যবেহ ও এমন আরও কাজে তা শয়তানদের তাড়িয়ে দেয়। কুরতুবী আনেন জাবির (রাঃ)-এর হাদীস, যা মুসলিম তাঁর সহীহ গ্রন্থে রেখেছেন (২০৩৩ঘ): ‘শয়তান তোমাদের প্রত্যেকের প্রতিটি কাজে উপস্থিত থাকে, এমনকি তার খাওয়ার সময়ও। তাই তোমাদের কারও হাত থেকে লোকমা পড়ে গেলে সে যেন তাতে লাগা ময়লা সরিয়ে খেয়ে নেয়, শয়তানের জন্য ফেলে না রাখে। আর খাওয়া শেষ হলে আঙুল চেটে নেয়, কারণ সে জানে না তার খাবারের কোন অংশে বরকত আছে।’"
          },
          {
            "en": "Ibn Kathir carries presence to the last moment of life with a supplication from Abu Dawud. In Abu Dawud's wording (1552), from Abu al-Yasar (RA), the Messenger of Allah ﷺ used to pray: 'O Allah, I seek refuge in You from being crushed by a collapse, I seek refuge in You from falling from a height, I seek refuge in You from drowning, burning and decrepitude, I seek refuge in You lest Satan seize me at death, I seek refuge in You lest I die in Your path turning my back, and I seek refuge in You lest I die of a sting.' Abu Dawud gives no grading.",
            "bn": "ইবন কাসীর উপস্থিতির প্রসঙ্গটিকে জীবনের শেষ মুহূর্ত পর্যন্ত টেনে নেন আবু দাউদের একটি দোয়া দিয়ে। আবু দাউদের ভাষ্যে (১৫৫২), আবুল ইয়াসার (রাঃ) থেকে, আল্লাহর রাসূল ﷺ এভাবে দোয়া করতেন: ‘হে আল্লাহ, আমি তোমার আশ্রয় চাই কিছু ধসে চাপা পড়া থেকে, তোমার আশ্রয় চাই উঁচু থেকে পড়ে যাওয়া থেকে, তোমার আশ্রয় চাই ডুবে যাওয়া, পুড়ে যাওয়া আর অতি বার্ধক্য থেকে। তোমার আশ্রয় চাই মৃত্যুর সময় শয়তান আমাকে আছড়ে ফেলবে এ থেকে, তোমার আশ্রয় চাই তোমার পথে পিঠ ফিরিয়ে পালাতে গিয়ে মরা থেকে, আর তোমার আশ্রয় চাই বিষাক্ত দংশনে মরা থেকে।’ আবু দাউদ এর কোনো মান উল্লেখ করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Words Taught for Fright",
          "bn": "ভয়ের সময়ের শেখানো কথা"
        },
        "p": [
          {
            "en": "The verse's own two phrases survive, word for word, inside a prayer the Prophet ﷺ taught. Abu Dawud (3893) records, through 'Amr ibn Shu'ayb from his father from his grandfather, that the Messenger of Allah ﷺ used to teach them words for times of fright: 'I seek refuge in the perfect words of Allah from His anger and the evil of His servants, and from the hamazat of the devils, and lest they be present' (wa min hamazati sh-shayatini wa an yahdurun). Abu Dawud gives no grading.",
            "bn": "আয়াতের নিজের দুটি বাক্যাংশ হুবহু টিকে আছে নবী ﷺ-এর শেখানো এক দোয়ার ভেতরে। আবু দাউদ (৩৮৯৩) আমর ইবন শুআইব থেকে, তিনি তাঁর পিতা থেকে, তিনি তাঁর দাদা থেকে বর্ণনা করেন: আল্লাহর রাসূল ﷺ ভয় পাওয়ার সময়ের জন্য তাঁদের কিছু কথা শেখাতেন: ‘আমি আল্লাহর পরিপূর্ণ কালিমাগুলোর আশ্রয় চাই তাঁর ক্রোধ থেকে, তাঁর বান্দাদের অনিষ্ট থেকে, শয়তানদের হামাযাত থেকে, আর তারা যেন উপস্থিত না হয় তা থেকে’ (ওয়া মিন হামাযাতিশ শায়াতীনি ওয়া আন ইয়াহদুরূন)। আবু দাউদ এর কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "At-Tirmidhi (3528) records the hadith by the same route with a fuller wording set at fright during sleep, and grades it hasan gharib; this article quotes Abu Dawud's wording rather than his. Ibn Kathir relays the hadith from Ahmad as well, names Abu Dawud, at-Tirmidhi and an-Nasa'i among those who record it, and repeats at-Tirmidhi's grading.",
            "bn": "তিরমিযী (৩৫২৮) একই সূত্রে হাদীসটি আরেকটু বিস্তারিত ভাষ্যে বর্ণনা করেছেন, যেখানে প্রসঙ্গ ঘুমের মধ্যে ভয় পাওয়া, আর তিনি একে হাসান গরীব বলেছেন। এ প্রবন্ধ তাঁর ভাষ্য নয়, আবু দাউদের ভাষ্য উদ্ধৃত করেছে। ইবন কাসীর হাদীসটি আহমাদের সূত্রেও আনেন, আবু দাউদ, তিরমিযী ও নাসাঈকে এর সংকলকদের মধ্যে গণ্য করেন, আর তিরমিযীর দেওয়া মানটিই পুনরায় উল্লেখ করেন।"
          },
          {
            "en": "Al-Qurtubi and Ma'arif al-Qur'an also relay a short account concerning one Khalid and sleeplessness at night. The chain al-Qurtubi gives for it names no Companion, and no grading for it appears on any page fetched for this article, so it is mentioned and not quoted. What can be quoted is Abu Dawud's wording: words lifted from this verse and handed on as a refuge for frightened moments.",
            "bn": "কুরতুবী ও মাআরিফুল কুরআন খালিদ নামের একজন আর রাতের অনিদ্রা নিয়ে একটি ছোট বর্ণনাও আনে। কুরতুবী এর যে সনদ দিয়েছেন, তাতে কোনো সাহাবীর নাম নেই। এ প্রবন্ধের জন্য যেসব পাতা দেখা হয়েছে, তার কোথাও এর কোনো মানও পাওয়া যায়নি। তাই শুধু উল্লেখ করা হলো, উদ্ধৃত করা হলো না। উদ্ধৃত করা যায় আবু দাউদের ভাষ্য। এ আয়াত থেকে তুলে নেওয়া কথা, ভয়ের মুহূর্তের আশ্রয় হিসেবে যা হাতে হাতে পৌঁছেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Your Strength, Not Mine",
          "bn": "তোমার শক্তিতে, আমারটায় নয়"
        },
        "p": [
          {
            "en": "As-Sa'di reads a'udhu bika as a confession: I hold fast by Your might and Your power, disowning my own might and power. On the next verse he goes further. Refuge from the harm that strikes through the devils' contact, their hamz and their touch, and from the harm that comes through their presence and whispering, is refuge from the very substance and root of all evil.",
            "bn": "সা'দী আঊযু বিকা-কে পড়েন এক স্বীকারোক্তি হিসেবে: আমি তোমার শক্তি আর তোমার ক্ষমতাকে আঁকড়ে ধরি, আর নিজের শক্তি ও ক্ষমতার দাবি ছেড়ে দিই। পরের আয়াতে সা'দী আরও এগোন। শয়তানদের সংস্পর্শ, তাদের হামায আর তাদের ছোঁয়ার মাধ্যমে যে অনিষ্ট আসে, আর তাদের উপস্থিতি ও কুমন্ত্রণার কারণে যে অনিষ্ট আসে, তা থেকে আশ্রয় চাওয়া মানে সব অনিষ্টের মূল উপাদান আর উৎস থেকেই আশ্রয় চাওয়া।"
          },
          {
            "en": "Whoever Allah shelters from that, as-Sa'di concludes, and whose prayer He answers, is safe from every evil and is granted success in every good. It is a large promise to hang on twelve words across two verses, but it follows from what the commentators have shown: the devils' work reaches the tongue in anger, the mind in whispers, the body in a grip, and every affair through their presence.",
            "bn": "সা'দীর উপসংহার: আল্লাহ যাকে এ থেকে আশ্রয় দেন এবং যার দোয়া কবুল করেন, সে সব অনিষ্ট থেকে নিরাপদ থাকে, আর সব কল্যাণের তাওফীক পায়। দুই আয়াতের বারোটি শব্দের উপর এত বড় প্রতিশ্রুতি, তবে তাফসীরকারেরা যা দেখিয়েছেন তা থেকেই এটা আসে। শয়তানের কাজ রাগের পথে জিহ্বায় পৌঁছায়, কুমন্ত্রণার পথে মনে, চেপে ধরার পথে শরীরে, আর উপস্থিতির পথে প্রতিটি কাজে।"
          },
          {
            "en": "Notice also the word rabbi, my Lord, said in each verse, and each time with no calling particle before it. The prayer is short enough to say before a reply leaves the mouth, at the first bite of a meal, or when fear wakes a person at night. Its place is at the moment of the push, before the push becomes a deed, and its strength lies not in the person who says it but in Him to whom it is said.",
            "bn": "রব্বি শব্দটিও খেয়াল করুন, অর্থ হে আমার রব। প্রতিটি আয়াতেই এসেছে, প্রতিবারই সামনে ডাকার কোনো অব্যয় ছাড়া। দোয়াটি এত ছোট যে জবাব মুখ থেকে বেরোনোর আগেই বলা যায়, খাবারের প্রথম লোকমায় বলা যায়, রাতে ভয়ে ঘুম ভেঙে গেলেও বলা যায়। এর জায়গা ধাক্কা আসার মুহূর্তে, ধাক্কা কাজে পরিণত হওয়ার আগে। আর এর জোর যে বলে তার মধ্যে নয়, যাঁকে বলা হয় তাঁর মধ্যে।"
          }
        ]
      }
    ]
  },
  "23:101": {
    "sections": [
      {
        "h": {
          "en": "Past the Barrier, the Horn",
          "bn": "বারযাখ পেরিয়ে শিঙ্গা"
        },
        "p": [
          {
            "en": "In 23:99 and 23:100 the denier, as death reaches him, begs to be sent back so that he might do good, and is told no: behind them is a barrier until the Day they are raised. This verse opens where that barrier ends, with fa-idha: so when. Nufikha fi s-sur, the Horn is blown, the blower left unnamed. Al-Muyassar supplies him: the angel charged with it blows into the horn, and people are raised from their graves.",
            "bn": "২৩:৯৯ ও ২৩:১০০ আয়াতে মৃত্যু এসে পড়লে অস্বীকারকারী মিনতি করে, তাকে ফিরিয়ে দেওয়া হোক, যাতে সে ভালো কাজ করতে পারে। জবাব আসে: কখনো না, তাদের পেছনে আছে এক আড়াল, পুনরুত্থানের দিন পর্যন্ত। আয়াতটি শুরু হয় ঠিক সেখান থেকে, যেখানে সেই আড়াল শেষ: ফাইযা, অতঃপর যখন। নুফিখা ফিস সূর, শিঙ্গায় ফুঁ দেওয়া হবে। কে ফুঁ দেবেন, তা বলা হয়নি। মুয়াসসার তাঁর কথা জানিয়ে দেয়: এ কাজের দায়িত্বপ্রাপ্ত ফেরেশতা শিঙ্গায় ফুঁ দেবেন, আর মানুষ কবর থেকে উঠে আসবে।"
          },
          {
            "en": "Ma'arif al-Qur'an explains that the Horn will be blown twice. At the first, the earth, the skies and every living thing between them perish; at the second, every dead thing returns to life, as 39:68 says: then it will be blown again, and at once they stand, looking on. The whole verse is ten Arabic words, and after the blast come two denials. Fa-la ansaba baynahum yawma'idhin: no lineage between them that Day. Wa-la yatasa'alun: nor will they ask each other. Which of the two blasts the verse means is where the commentators part.",
            "bn": "মাআরিফুল কুরআন জানায়, শিঙ্গায় ফুঁ পড়বে দুবার। প্রথমবারে পৃথিবী, আকাশ আর এ দুয়ের মাঝের সব প্রাণী ধ্বংস হয়ে যাবে। দ্বিতীয়বারে প্রতিটি মৃত আবার জীবিত হবে, যেমন ৩৯:৬৮ আয়াত বলে: তারপর আবার ফুঁ দেওয়া হবে, আর সঙ্গে সঙ্গে তারা দাঁড়িয়ে তাকিয়ে থাকবে। পুরো আয়াতটি আরবিতে দশটি শব্দ, আর ফুঁয়ের পর আসে দুটি না। ফালা আনসাবা বাইনাহুম ইয়াওমাইযিন: সেদিন তাদের মাঝে কোনো বংশসম্পর্ক থাকবে না। ওয়ালা ইয়াতাসাআলূন: তারা একে অপরকে জিজ্ঞেসও করবে না। দুই ফুঁয়ের কোনটির কথা এখানে, সেখানেই তাফসীরকারদের পথ আলাদা হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Which of the Two Blasts",
          "bn": "দুই ফুঁয়ের কোনটি"
        },
        "p": [
          {
            "en": "At-Tabari opens by saying that the people of interpretation differed over which of the two blowings is meant. Some said the first. He relates from Sa'id ibn Jubayr that a man came to Ibn Abbas (RA) with this verse, and Ibn Abbas said it concerns the first blowing, when nothing remains on the earth. As-Suddi says the same: the first blowing. And through Ali ibn Abi Talha, Ibn Abbas says: that is when the Horn is blown and no living being remains except Allah.",
            "bn": "তাবারী শুরুতেই বলেন, দুই ফুঁয়ের কোনটি এখানে উদ্দেশ্য, তা নিয়ে ব্যাখ্যাকারদের মধ্যে মতভেদ আছে। একদল বলেছেন প্রথম ফুঁ। তিনি সাঈদ ইবন জুবাইর থেকে বর্ণনা করেন, এক ব্যক্তি এই আয়াত নিয়ে ইবন আব্বাস (রাঃ)-এর কাছে এল। ইবন আব্বাস বললেন, এটা প্রথম ফুঁয়ের কথা, যখন পৃথিবীর উপর আর কিছুই অবশিষ্ট থাকবে না। সুদ্দীও একই কথা বলেন: প্রথম ফুঁ। আর আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস বলেন: এটা তখন, যখন শিঙ্গায় ফুঁ দেওয়া হবে আর আল্লাহ ছাড়া কোনো জীবিত থাকবে না।"
          },
          {
            "en": "At-Tabari then spells out the verse on that reading. When the Horn is blown, whoever is in the heavens and the earth falls stunned, except whom Allah wills; so they have no lineage that Day by which they keep ties, and they do not ask one another or visit one another to ask after each other's state and descent. Al-Baghawi gives the same view from Sa'id ibn Jubayr through Ibn Abbas, and lays 39:68 beside it: the swoon first, then the second blast.",
            "bn": "এরপর তাবারী এই ব্যাখ্যা অনুযায়ী আয়াতের অর্থ খুলে বলেন। শিঙ্গায় ফুঁ পড়লে আকাশ ও পৃথিবীর সবাই বেহুঁশ হয়ে পড়বে, আল্লাহ যাদের চান তারা ছাড়া। তাই সেদিন তাদের এমন কোনো বংশসম্পর্ক থাকবে না, যা দিয়ে তারা পরস্পর যোগাযোগ রাখবে। তারা একে অপরকে জিজ্ঞেস করবে না, একে অপরের কাছে গিয়ে অবস্থা বা বংশের খোঁজও নেবে না। বাগাভীও সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস থেকে একই মত আনেন, আর পাশে রাখেন ৩৯:৬৮ আয়াত: আগে বেহুঁশ হওয়া, তারপর দ্বিতীয় ফুঁ।"
          },
          {
            "en": "Others said the second blowing. At-Tabari's witness for it is Ibn Mas'ud (RA), and al-Baghawi names Ibn Mas'ud too, adding that Ata's narration from Ibn Abbas also makes it the second. So Ibn Abbas is reported on both sides, through different narrators. Al-Qurtubi states it as his own reading: what is meant is the second blowing. Ibn Kathir calls it the blowing of the rising, as-Sa'di the blowing of the raising, and Ma'arif al-Qur'an notes that Tafsir Mazhari adopted the second. At-Tabari sets out both.",
            "bn": "আরেক দল বলেছেন দ্বিতীয় ফুঁ। তাবারী এর পক্ষে সাক্ষী হিসেবে আনেন ইবন মাসউদ (রাঃ)-কে। বাগাভীও ইবন মাসউদের নাম নেন, আর যোগ করেন, ইবন আব্বাস থেকে আতার বর্ণনাতেও এটা দ্বিতীয় ফুঁ। অর্থাৎ ভিন্ন ভিন্ন বর্ণনাকারীর মাধ্যমে ইবন আব্বাসের নাম দুই পক্ষেই এসেছে। কুরতুবী নিজের মত হিসেবেই বলেন: এখানে দ্বিতীয় ফুঁ উদ্দেশ্য। ইবন কাসীর একে বলেন পুনরুত্থানের ফুঁ, সা'দী বলেন জাগিয়ে তোলার ফুঁ। মাআরিফুল কুরআন জানায়, তাফসীরে মাযহারী দ্বিতীয় মতটি গ্রহণ করেছে। তাবারী দুটো মতই সাজিয়ে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Yet Elsewhere They Ask",
          "bn": "অথচ অন্য আয়াতে প্রশ্ন"
        },
        "p": [
          {
            "en": "The dispute is not idle, because the Qur'an says elsewhere: wa-aqbala ba'duhum 'ala ba'din yatasa'alun, and they will turn to each other, asking. Those exact words stand at 37:27 and 52:25, and al-Baghawi and Ma'arif al-Qur'an tag the verse as 37:27. The man who came to Ibn Abbas, in at-Tabari's and al-Qurtubi's account, brought precisely this pair: one verse says they will not ask, the other says they will. The answers the commentators preserve come in two kinds.",
            "bn": "মতভেদটা অকারণ নয়। কারণ কুরআন অন্য জায়গায় বলে: ওয়া আকবালা বা'দুহুম আলা বা'দিন ইয়াতাসাআলূন, তারা একে অপরের দিকে ফিরে পরস্পরকে জিজ্ঞেস করবে। হুবহু এই শব্দগুলো আছে ৩৭:২৭ ও ৫২:২৫ আয়াতে। বাগাভী ও মাআরিফুল কুরআন আয়াতটিকে ৩৭:২৭ বলে চিহ্নিত করে। তাবারী ও কুরতুবীর বর্ণনায় যে লোকটি ইবন আব্বাসের কাছে এসেছিল, সে ঠিক এই দুটো আয়াতই পাশাপাশি এনেছিল। একটি আয়াত বলছে তারা জিজ্ঞেস করবে না, আরেক আয়াত বলছে করবে। তাফসীরকারেরা যে জবাবগুলো সংরক্ষণ করেছেন, সেগুলো দুই ধরনের।"
          },
          {
            "en": "The first separates the two verses by time. Ibn Abbas answers, through Sa'id ibn Jubayr: there is no asking at the first blowing, because nobody is left alive on the earth, so there is neither lineage nor asking; as for the verse in which they turn to each other, that is when they have entered Paradise. Ali ibn Abi Talha's version puts it at the raising: they question each other when they are brought back at the second blowing.",
            "bn": "প্রথম জবাব দুটি আয়াতকে আলাদা করে সময় দিয়ে। সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস বলেন: প্রথম ফুঁয়ের সময় কোনো জিজ্ঞাসা নেই, কারণ তখন পৃথিবীতে কেউ জীবিত থাকবে না। তাই বংশও নেই, জিজ্ঞাসাও নেই। আর যে আয়াতে তারা একে অপরের দিকে ফেরে, সেটা জান্নাতে প্রবেশের পরের কথা। আলী ইবন আবী তালহার বর্ণনা একে রাখে পুনরুত্থানের মুহূর্তে: দ্বিতীয় ফুঁয়ে যখন তাদের আবার জাগানো হবে, তখন তারা পরস্পরকে জিজ্ঞেস করবে।"
          },
          {
            "en": "The second separates them by station within the one Day. Al-Baghawi answers with what is narrated from Ibn Abbas: the Resurrection has states and stopping places. In one, fear grips them hard and the enormity of the matter keeps them from asking; in another they come to themselves a little, and then they ask. Ma'arif al-Qur'an gives the same answer through Tafsir Mazhari: a time when nobody speaks to anybody, and a station where the terror eases and they talk.",
            "bn": "দ্বিতীয় জবাব আলাদা করে একই দিনের ভিন্ন ভিন্ন পর্ব দিয়ে। বাগাভী ইবন আব্বাস থেকে বর্ণিত কথা দিয়ে জবাব দেন: কিয়ামতের নানা অবস্থা আর নানা মঞ্জিল আছে। এক মঞ্জিলে ভয় তাদের কঠিনভাবে চেপে ধরবে, ব্যাপারটার ভয়াবহতা তাদের জিজ্ঞাসা থেকে ভুলিয়ে রাখবে। আরেক মঞ্জিলে তারা খানিকটা হুঁশ ফিরে পাবে, তখন জিজ্ঞেস করবে। মাআরিফুল কুরআন তাফসীরে মাযহারীর বরাতে একই জবাব দেয়: এক সময় কেউ কারও সঙ্গে কথা বলবে না, আর এক মঞ্জিলে ভয় কমে এলে তারা কথা বলবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name That Buys Nothing",
          "bn": "যে নামের কোনো দাম নেই"
        },
        "p": [
          {
            "en": "On the second reading, people stand risen with fathers and mothers still theirs. So what is denied? Ibn Kathir: lineages will be of no benefit that Day; a father will not grieve for his son, nor turn back to him. Al-Muyassar puts it as pride: there is no boasting of lineage then, as they boasted of it in the world. Al-Qurtubi relates the same from Ibn Abbas: they do not take pride in lineage in the Hereafter the way they take pride in it here.",
            "bn": "দ্বিতীয় ব্যাখ্যায় মানুষ জেগে ওঠে, আর বাবা-মা তখনো তাদেরই বাবা-মা। তাহলে অস্বীকার করা হচ্ছে কী? ইবন কাসীর বলেন: সেদিন বংশ কোনো উপকারে আসবে না। বাবা ছেলের জন্য দুঃখ করবে না, তার দিকে ফিরেও তাকাবে না। মুয়াসসার কথাটা বলে গর্বের দিক থেকে: তখন বংশ নিয়ে কোনো বড়াই থাকবে না, যেমন দুনিয়ায় তারা বড়াই করত। কুরতুবী ইবন আব্বাস থেকে একই কথা আনেন: দুনিয়ায় যেভাবে বংশ নিয়ে গর্ব করে, আখিরাতে তারা সেভাবে গর্ব করবে না।"
          },
          {
            "en": "Al-Baghawi, through Ata from Ibn Abbas, gives the same meaning and adds a sentence that guards it: he did not mean that lineages are cut off. The tie still exists; what has gone is its currency. As-Sa'di reads the denial through the terror: what strikes them makes them forget their lineages, which are the strongest of all ties, and every lesser tie is forgotten all the more. At-Tabari keeps Hajjaj's line beside these: no one that Day asks anything by right of lineage, or appeals to another through a tie of the womb.",
            "bn": "বাগাভী আতার সূত্রে ইবন আব্বাস থেকে একই অর্থ আনেন, আর সঙ্গে একটি বাক্য জুড়ে দেন যা অর্থটাকে সুরক্ষিত রাখে: তিনি এ কথা বোঝাননি যে বংশসম্পর্ক ছিন্ন হয়ে যায়। সম্পর্কটা থেকেই যায়, শুধু সেটার আর কোনো মূল্য থাকে না। সা'দী অস্বীকারটা পড়েন ভয়ের ভেতর দিয়ে। যে ভয়াবহতা তাদের উপর নেমে আসে, তা তাদের বংশের কথাই ভুলিয়ে দেয়, অথচ বংশই সব বন্ধনের মধ্যে সবচেয়ে মজবুত। তাহলে অন্য বন্ধন তো আরও আগেই ভুলে যাবে। তাবারী এর পাশে রাখেন হাজ্জাজের কথা: সেদিন কেউ বংশের দোহাই দিয়ে কিছু চাইবে না, রক্তের সম্পর্কের জোরে কারও কাছে আবদারও করবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Too Busy to Ask",
          "bn": "জিজ্ঞেস করার ফুরসত নেই"
        },
        "p": [
          {
            "en": "The second denial, wa-la yatasa'alun, Ibn Kathir reads with 70:10 and 70:11: no close friend will ask after a close friend, though they are shown one another. No relative asks about his relative, he says, even while he sees him, even if the man carries sins that weigh down his back. Even if he was the dearest of people to him in the world, he will not turn to him, nor lift from him the weight of a gnat's wing of his burden.",
            "bn": "দ্বিতীয় না, ওয়ালা ইয়াতাসাআলূন, ইবন কাসীর পড়েন ৭০:১০ ও ৭০:১১ আয়াতের সঙ্গে: কোনো অন্তরঙ্গ বন্ধু আরেক অন্তরঙ্গ বন্ধুর খোঁজ নেবে না, যদিও তাদের একে অপরকে দেখিয়ে দেওয়া হবে। তিনি বলেন, আত্মীয় আত্মীয়ের খোঁজ নেবে না, চোখের সামনে দেখলেও না। এমনকি যদি গুনাহের বোঝায় তার পিঠ ভারী হয়ে থাকে, তবুও না। দুনিয়ায় যে ছিল তার সবচেয়ে প্রিয় মানুষ, তার দিকেও সে ফিরে তাকাবে না। তার বোঝা থেকে মশার একটা ডানার ভারও সে নিজের কাঁধে নেবে না।"
          },
          {
            "en": "Al-Qurtubi, from Ibn Abbas, names the questions that fall silent: which tribe are you from, which lineage? They do not ask them as they did in the world, and they do not recognise each other, for the horror that has stunned them. Al-Baghawi calls it the asking that seeks a tie. As-Sa'di gives the inner reason: no one asks another how he is, because each is taken up with himself, not knowing whether he will be saved with no misery after it, or ruined with no happiness after it.",
            "bn": "কুরতুবী ইবন আব্বাস থেকে জানান, কোন প্রশ্নগুলো থেমে যায়: তুমি কোন গোত্রের, কোন বংশের? দুনিয়ায় যেভাবে এসব জিজ্ঞেস করত, সেদিন আর করবে না। তারা একে অপরকে চিনতেও পারবে না, কারণ ভয়াবহতা তাদের হতবুদ্ধি করে দেবে। বাগাভী একে বলেন সম্পর্কের সূত্র খোঁজার জিজ্ঞাসা। সা'দী ভেতরের কারণটা বলেন: কেউ কারও অবস্থা জানতে চাইবে না, কারণ প্রত্যেকে নিজেকে নিয়েই ব্যস্ত। সে জানে না, এমন মুক্তি পাবে কি না যার পর আর দুর্ভাগ্য নেই, নাকি এমন দুর্ভাগ্যে পড়বে যার পর আর সৌভাগ্য নেই।"
          },
          {
            "en": "Ibn Kathir and as-Sa'di both quote 80:34 to 80:37: the Day a man will flee from his brother, his mother and his father, his wife and his children; every one of them that Day will have a concern enough to occupy him. At-Tabari has Qatada recite it after a sharp line of his own: nothing will be more hateful to a person on the Day of Resurrection than to come face to face with certain people, for fear that some claim of theirs against him will fall due.",
            "bn": "ইবন কাসীর ও সা'দী দুজনেই উদ্ধৃত করেন ৮০:৩৪ থেকে ৮০:৩৭: সেদিন মানুষ পালাবে তার ভাই থেকে, তার মা ও বাবা থেকে, তার স্ত্রী ও সন্তানদের থেকে। সেদিন তাদের প্রত্যেকের এমন এক অবস্থা হবে, যা তাকে অন্য সবকিছু থেকে ব্যস্ত রাখবে। তাবারীর বর্ণনায় কাতাদা আয়াতগুলো পড়েন নিজের এক তীক্ষ্ণ কথার পর: কিয়ামতের দিন মানুষের কাছে সবচেয়ে অপছন্দের ব্যাপার হবে কারও কারও মুখোমুখি হওয়া। ভয় একটাই, তার উপর তাদের কোনো পাওনা বেরিয়ে আসে কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "When Kin Become Creditors",
          "bn": "আপনজন যখন পাওনাদার"
        },
        "p": [
          {
            "en": "The report that gives this verse its sharpest picture comes from Ibn Mas'ud (RA), told by at-Tabari through Zadhan. Zadhan arrived to find the house full and no place left to sit, and called out: is it because I am a man of the non-Arabs that you look down on me? Ibn Mas'ud said: come near. Then he said: on the Day of Resurrection the servant, man or woman, will be taken by the hand and set up before the first and the last.",
            "bn": "এই আয়াতের সবচেয়ে তীক্ষ্ণ ছবিটি পাওয়া যায় ইবন মাসউদ (রাঃ)-এর এক বর্ণনায়, তাবারী যা এনেছেন যাযানের সূত্রে। যাযান এসে দেখলেন ঘর ভর্তি, বসার জায়গা নেই। তিনি বলে উঠলেন: আমি অনারব বলেই কি আপনি আমাকে তুচ্ছ করছেন? ইবন মাসউদ বললেন: কাছে এসো। এরপর তিনি বললেন: কিয়ামতের দিন বান্দাকে, পুরুষ হোক বা নারী, হাত ধরে আনা হবে। তারপর আগের ও পরের সব মানুষের সামনে তাকে দাঁড় করানো হবে।"
          },
          {
            "en": "A caller proclaims: this is so-and-so, son of so-and-so; whoever has a right against him, let him come and take it. And the woman, Ibn Mas'ud said, will be glad that day to have a right against her son, or her father, or her brother, or her husband. Then he recited this verse. Al-Qurtubi and al-Baghawi relay the same report, and Ibn Kathir gives a shorter version from Ibn Abi Hatim, adding: even if it is small.",
            "bn": "একজন ঘোষক ডেকে বলবে: এ অমুকের ছেলে অমুক। এর কাছে যার কোনো হক আছে, সে এসে নিজের হক নিয়ে যাক। ইবন মাসউদ বললেন, সেদিন নারী খুশি হবে, যদি তার ছেলের কাছে, বা বাবার কাছে, বা ভাইয়ের কাছে, বা স্বামীর কাছে তার কোনো পাওনা থাকে। তারপর তিনি এই আয়াত তিলাওয়াত করলেন। কুরতুবী ও বাগাভী একই বর্ণনা উদ্ধৃত করেন। ইবন কাসীর ইবন আবী হাতিমের সূত্রে এর একটি ছোট রূপ আনেন, আর যোগ করেন: পাওনাটা সামান্য হলেও।"
          },
          {
            "en": "At-Tabari's second chain continues. The Lord tells the servant to give these people their rights, and he says: my Lord, the world is gone; from where shall I give them? The angels are told to take from his good deeds and give each claimant by his claim. If a mustard seed's weight is left over, Allah multiplies it until it brings him into Paradise, and Ibn Mas'ud recited 4:40. If he is wretched, their bad deeds are added to his and he is sent to the Fire. These are Ibn Mas'ud's words; no tafsir here grades them.",
            "bn": "তাবারীর দ্বিতীয় সনদে বর্ণনাটি আরও এগোয়। রব বান্দাকে বলবেন, এদের হক এদের দিয়ে দাও। সে বলবে: হে আমার রব, দুনিয়া তো শেষ, আমি কোথা থেকে দেব? ফেরেশতাদের বলা হবে, তার নেক আমল থেকে নিয়ে প্রত্যেক দাবিদারকে তার দাবি অনুযায়ী দিয়ে দাও। যদি সরিষার দানা পরিমাণও বাকি থাকে, আল্লাহ তা বাড়িয়ে দেবেন, যতক্ষণ না তা তাকে জান্নাতে পৌঁছে দেয়। এখানে ইবন মাসউদ ৪:৪০ আয়াত পড়েন। আর সে হতভাগা হলে দাবিদারদের গুনাহ তার গুনাহের সঙ্গে যোগ করে তাকে জাহান্নামে পাঠানো হবে। এগুলো ইবন মাসউদের নিজের কথা। এখানকার কোনো তাফসীর এর মান নির্ণয় করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Prophet's Tie, and Deeds",
          "bn": "নবীর বন্ধন, আর আমল"
        },
        "p": [
          {
            "en": "Ibn Kathir gathers several reports here on one theme, that every lineage is cut on the Day except the Prophet's own. One he gives from Ahmad through al-Miswar ibn Makhrama; another from Umar (RA), who said he had heard it when he married Umm Kulthum bint Ali, which Ibn Kathir traces to at-Tabarani, al-Bazzar and al-Bayhaqi. Ma'arif al-Qur'an cites a similar report from Ibn Asakir. None of these could be confirmed in the collections this article can check, so nothing here rests on them.",
            "bn": "ইবন কাসীর এখানে একই বিষয়ের কয়েকটি বর্ণনা একত্র করেন: কিয়ামতের দিন সব বংশসম্পর্ক ছিন্ন হয়ে যাবে, কেবল নবী ﷺ-এর নিজের সম্পর্ক ছাড়া। একটি তিনি আনেন আহমাদ থেকে, মিসওয়ার ইবন মাখরামার সূত্রে। আরেকটি উমর (রাঃ) থেকে, যিনি বলেছিলেন উম্মু কুলসূম বিনতে আলীকে বিয়ের সময় কথাটা তিনি শুনেছিলেন। ইবন কাসীর এর উৎস দেখান তাবারানী, বাযযার ও বায়হাকী। মাআরিফুল কুরআন ইবন আসাকির থেকে কাছাকাছি একটি বর্ণনা আনে। এই প্রবন্ধ যে হাদীসগ্রন্থগুলো যাচাই করতে পারে, তার কোনোটিতেই এগুলো নিশ্চিত করা যায়নি। তাই এখানে কোনো কথা এগুলোর উপর দাঁড় করানো হয়নি।"
          },
          {
            "en": "What can be confirmed is a general hadith, not attached to this verse by any tafsir read here. Sahih Muslim (2699) records a long saying of the Prophet ﷺ from Abu Hurayra, whose closing sentence, in Muslim's wording, is: wa-man batta'a bihi 'amaluhu lam yusri' bihi nasabuh. Its English translation reads: he who is slow-paced in doing good deeds, his (high) lineage does not make him go ahead. It says of this world what the verse says of the next: descent cannot carry a person whom his deeds leave behind.",
            "bn": "যা নিশ্চিত করা যায়, তা একটি সাধারণ হাদীস। এখানে পড়া কোনো তাফসীর এটিকে এই আয়াতের সঙ্গে যুক্ত করেনি। সহীহ মুসলিম (২৬৯৯) আবূ হুরাইরা (রাঃ) থেকে নবী ﷺ-এর একটি দীর্ঘ বাণী বর্ণনা করে। মুসলিমের শব্দে তার শেষ বাক্যটি হলো: ওয়া মান বাত্তাআ বিহী আমালুহু লাম ইউসরি' বিহী নাসাবুহ। অর্থাৎ, যাকে তার আমল পিছিয়ে দেয়, তার বংশ তাকে এগিয়ে নিতে পারে না। আয়াতটি আখিরাতের কথা যা বলে, হাদীসটি সেই কথাই বলে এই দুনিয়ার জন্য।"
          },
          {
            "en": "One difference among the commentators concerns whom the verse covers. Ma'arif al-Qur'an holds that this abandonment applies to the unbelievers only; for believers it cites 52:21, We shall join their offspring with them. Ibn Mas'ud's report, by contrast, speaks of every servant, man or woman, and Ibn Kathir and as-Sa'di describe the people as a whole. The verse follows the denier of 23:99 and 23:100, but the commentators read here do not settle the question between them, and neither does this article.",
            "bn": "তাফসীরকারদের মধ্যে একটি পার্থক্য আছে, আয়াতটি কাদের কথা বলছে তা নিয়ে। মাআরিফুল কুরআনের মতে এই পরিত্যাগের অবস্থা কেবল কাফিরদের জন্য। মুমিনদের ব্যাপারে এটি ৫২:২১ আয়াত আনে: আমি তাদের সন্তানদের তাদের সঙ্গে মিলিয়ে দেব। অন্যদিকে ইবন মাসউদের বর্ণনা কথা বলে প্রত্যেক বান্দার, পুরুষ হোক বা নারী। ইবন কাসীর ও সা'দীও সাধারণভাবে সব মানুষের অবস্থা বর্ণনা করেন। আয়াতটি এসেছে ২৩:৯৯ ও ২৩:১০০ আয়াতের সেই অস্বীকারকারীর কথার পর। তবু এখানে পড়া তাফসীরগুলো প্রশ্নটার মীমাংসা করে না, এই প্রবন্ধও করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Debts Settled Before the Blast",
          "bn": "ফুঁয়ের আগেই হিসাব মেটানো"
        },
        "p": [
          {
            "en": "A plain word on limits. The verse describes what the Day is described as being, and it licenses nothing against any living person or community. Nor is it a warrant to treat your own people coldly now. Al-Baghawi's sentence stands guard here: he did not mean that lineages are cut off. The verse speaks of what lineage cannot do on that Day, not of what it is worth in this world.",
            "bn": "সীমার কথাটা সোজাসুজি বলা দরকার। আয়াতটি সেদিনের যে বর্ণনা দেয়, শুধু সেটুকুই দেয়। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। আজ নিজের লোকদের সঙ্গে শীতল আচরণের ছাড়পত্রও এটি নয়। বাগাভীর বাক্যটি এখানে পাহারা দেয়: তিনি এ কথা বোঝাননি যে বংশসম্পর্ক ছিন্ন হয়ে যায়। আয়াতটি বলছে, সেদিন বংশ কী করতে পারবে না। এই দুনিয়ায় তার মূল্য কত, সে কথা নয়।"
          },
          {
            "en": "The next verse, 23:102, turns at once to the scales. Ibn Mas'ud's report leaves the reader a quieter lesson. The claims that woman is glad to find are not against strangers; they are against a son, a father, a brother, a husband. The debts that will be called out that Day are often run up at home. The time to settle them, in money, in words and in neglect, is while the Horn is still silent.",
            "bn": "পরের আয়াত, ২৩:১০২, সঙ্গে সঙ্গে চলে যায় পাল্লার কথায়। ইবন মাসউদের বর্ণনা পাঠকের জন্য রেখে যায় আরও নিভৃত একটি শিক্ষা। সেই নারী যে পাওনা পেয়ে খুশি হয়, তা অচেনা কারও কাছে নয়। তা ছেলের কাছে, বাবার কাছে, ভাইয়ের কাছে, স্বামীর কাছে। সেদিন যে ঋণগুলোর ঘোষণা হবে, তার অনেকগুলোই জমে ঘরের ভেতরে। টাকায়, কথায় বা অবহেলায় যা বাকি, তা মেটানোর সময় এখনই, শিঙ্গা যতক্ষণ নীরব।"
          }
        ]
      }
    ]
  },
  "23:103": {
    "sections": [
      {
        "h": {
          "en": "The Losing Side of the Pair",
          "bn": "জোড়ার হেরে যাওয়া দিক"
        },
        "p": [
          {
            "en": "This verse arrives just after its opposite. In 23:102 the person whose scales are heavy is named among the successful; in 23:103 the person whose scales are light is named among those who lost themselves. The two sentences share a single shape, so the Arabic reads them as a matched pair: a clause weighed down, then a clause weighed up, the first ending in triumph and the second in ruin. Ma'arif al-Qur'an treats the pair as a direct comparison between the settled believer and the denier, set side by side so the same Balance sorts them in opposite ways.",
            "bn": "এ আয়াত এসেছে ঠিক তার বিপরীত আয়াতের পরেই। ২৩:১০২ আয়াতে যার পাল্লা ভারী, তাকে সফলদের মধ্যে গণ্য করা হয়েছে; ২৩:১০৩ আয়াতে যার পাল্লা হালকা, তাকে গণ্য করা হয়েছে তাদের মধ্যে, যারা নিজেদের হারিয়েছে। দুটি বাক্যের গড়ন হুবহু এক, তাই আরবিতে এরা জোড়া হয়ে পড়া হয়: এক পাল্লা ভারে নেমে যায়, আরেক পাল্লা উঠে যায়; প্রথমটির শেষ সাফল্যে, দ্বিতীয়টির শেষ সর্বনাশে। মাআরিফুল কুরআন এ জোড়াকে দেখে পাকা ঈমানদার আর অস্বীকারকারীর সরাসরি তুলনা হিসেবে। দুজনকে পাশাপাশি রাখা হয়েছে, যাতে একই মীযান তাদের দুই উল্টো দিকে আলাদা করে দেয়।"
          },
          {
            "en": "Ma'arif al-Qur'an draws out how total the gap is. For the settled believer, it says, the pan holding evil deeds is left empty; for the denier, the pan holding good deeds is what stays empty. The Qur'an states the second case elsewhere: of such people Allah says, 'We shall not assign to them any weight' (18:105). A light scale, then, is not merely a scale with a little on it. At its extreme it is a scale with nothing on the side that counts, a record God declines to weigh at all because faith, the thing that gives a deed its worth, was never there.",
            "bn": "ব্যবধানটা যে কত পূর্ণাঙ্গ, মাআরিফুল কুরআন তা দেখিয়ে দেয়। তার মতে, পাকা ঈমানদারের বেলায় গুনাহের পাল্লাটা খালি থাকে, আর অস্বীকারকারীর বেলায় খালি থাকে নেকির পাল্লা। দ্বিতীয় অবস্থাটা কুরআন অন্য জায়গায় বলেছে; এমন লোকদের সম্পর্কে আল্লাহ বলেন: ‘কিয়ামতের দিন আমি তাদের জন্য কোনো ওজন দাঁড় করাব না’ (১৮:১০৫)। তাই হালকা পাল্লা মানে শুধু অল্প কিছু রাখা পাল্লা নয়। চরম অবস্থায় এর মানে, যে দিকটার হিসাব হয় সে দিকটাই একেবারে শূন্য। এমন আমলনামা, যা আল্লাহ ওজনই করেন না, কারণ আমলকে যা মূল্য দেয়, সেই ঈমানই কখনো ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Makes a Scale Light",
          "bn": "পাল্লা কীসে হালকা হয়"
        },
        "p": [
          {
            "en": "The commentators are precise about the weightlessness. At-Tabari reads 'those whose scales are light' as the scales of a person's good deeds proving light, so that the scales of his bad deeds outweigh them. Ibn Kathir puts the same balance the other way round: his evil deeds have grown heavy over his good. Neither treats lightness as an accident of the moment. It is the settled result of a life, the sum of what was chosen and what was neglected, read back on a Day when the reading can no longer be revised.",
            "bn": "ওজন হালকা হওয়ার ব্যাপারটা তাফসীরকারেরা খুব নিখুঁতভাবে বলেন। তাবারীর ব্যাখ্যায় ‘যাদের পাল্লা হালকা’ মানে, মানুষের নেক আমলের পাল্লা হালকা প্রমাণিত হয়, আর তার বদ আমলের পাল্লা সেটাকে ছাড়িয়ে যায়। ইবন কাসীর একই হিসাব উল্টো দিক থেকে বলেন: তার মন্দ আমল ভালো আমলের চেয়ে ভারী হয়ে গেছে। কেউই এই হালকা হওয়াকে মুহূর্তের দুর্ঘটনা মনে করেন না। এ গোটা জীবনের জমাট ফল: মানুষ যা বেছে নিয়েছিল আর যা অবহেলা করেছিল, তার যোগফল। আর তা পড়ে শোনানো হবে এমন এক দিনে, যেদিন সে হিসাব আর বদলানোর উপায় থাকবে না।"
          },
          {
            "en": "As-Sa'di sharpens it further: the scale goes light when a person's sins have not merely outweighed his good but encompassed it, closing over the good deeds until nothing is left to register. Al-Muyassar names what most often does this, saying the heaviest of the sins that sink the scale is shirk, associating others with God. On this reading the light pan is rarely the story of a slip. It is the story of a life whose core was given to something other than its Maker, so that even its apparent goods lost the weight they might have carried.",
            "bn": "সাদী কথাটা আরও ধারালো করেন: পাল্লা তখনই হালকা হয়, যখন মানুষের গুনাহ তার নেকির চেয়ে কেবল ভারীই হয় না, বরং নেকিকে পুরোপুরি ঘিরে ফেলে, নেক আমলগুলোকে এমনভাবে ঢেকে দেয় যে গোনার মতো কিছুই আর থাকে না। কোন জিনিস সাধারণত এটা ঘটায়, মুয়াসসার তা বলে দেয়: যেসব গুনাহ পাল্লা ডুবিয়ে দেয়, তার মধ্যে সবচেয়ে ভারী হলো শিরক, অর্থাৎ আল্লাহর সঙ্গে অন্যকে শরিক করা। এই ব্যাখ্যায় হালকা পাল্লা খুব কমই একটা পদস্খলনের গল্প। এ বরং এমন জীবনের গল্প, যার মূল জায়গাটা স্রষ্টাকে না দিয়ে অন্য কিছুকে দেওয়া হয়েছিল। ফলে বাইরে থেকে ভালো দেখানো কাজগুলোও যে ওজন বইতে পারত, তা হারিয়ে ফেলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighed on a Real Balance",
          "bn": "সত্যিকারের এক মীযানে ওজন"
        },
        "p": [
          {
            "en": "The word the verse uses, mawazin, is a plural, and the tafsirs take it to name a real Balance on which real weighing happens, not a figure of speech for God's knowledge. Al-Qurtubi pictures the scene bluntly: the denier's deed is brought forward in its ugliest form and set in the pan, and it proves so light that the pan carries him down into the Fire. The image insists that the judgement is exact and public. Nothing is estimated. A life is placed on a scale, and the scale reports precisely what that life came to.",
            "bn": "আয়াতে ব্যবহৃত শব্দ ‘মাওয়াযীন’ বহুবচন। তাফসীরকারেরা একে ধরেন সত্যিকারের এক মীযান হিসেবে, যেখানে সত্যিই ওজন হবে; এটা আল্লাহর জ্ঞানের কোনো রূপক নয়। কুরতুবী দৃশ্যটা খোলাখুলি আঁকেন: অস্বীকারকারীর আমল সবচেয়ে কুৎসিত চেহারায় হাজির করে পাল্লায় রাখা হয়, আর তা এতই হালকা প্রমাণিত হয় যে পাল্লাই তাকে টেনে আগুনে নামিয়ে দেয়। ছবিটা জোর দিয়ে বলে, বিচার হবে নিখুঁত আর সবার সামনে। কিছুই আন্দাজে হবে না। একটা জীবন পাল্লায় রাখা হবে, আর পাল্লা ঠিক ততটুকুই দেখাবে, যতটুকু সেই জীবনের আসল মূল্য।"
          },
          {
            "en": "What is actually weighed? Ma'arif al-Qur'an gathers three reported answers and lets them stand together. In some narrations the person himself is weighed, so that a denier cannot tip the scale however great his bulk; in others it is the scrolls on which his deeds were recorded that go onto the pans; in still others the deeds themselves, weightless in this world, are made solid for the weighing. Ma'arif does not force a choice, noting there is no real conflict: God may weigh the man, his record, or his deeds, or all of these together.",
            "bn": "আসলে ওজন করা হবে কী? মাআরিফুল কুরআন তিনটি বর্ণিত জবাব একসঙ্গে এনে পাশাপাশি রাখে। কিছু বর্ণনায় মানুষটিকেই ওজন করা হবে; তাই অস্বীকারকারীর শরীর যত বিশালই হোক, সে পাল্লা নামাতে পারবে না। আবার কিছু বর্ণনায়, যে আমলনামায় তার কাজ লেখা হয়েছিল, সেই পাতাগুলোই পাল্লায় উঠবে। আরও কিছু বর্ণনায়, দুনিয়ায় যে আমলের কোনো ওজন নেই, ওজনের জন্য সেগুলোকেই দেহধারী বস্তু বানিয়ে দেওয়া হবে। মাআরিফুল কুরআন কোনো একটি বেছে নিতে বাধ্য করে না; বলে, এতে আসলে কোনো বিরোধ নেই: আল্লাহ মানুষটিকে, তার আমলনামাকে বা তার আমলকে ওজন করতে পারেন, কিংবা সবগুলোকেই একসঙ্গে।"
          },
          {
            "en": "An older question the commentators raise is what the pans could possibly hold, since deeds have no body. Al-Qurtubi records a view traced to Ibn Abbas that God creates each portion of a servant's deeds as a substance, a thing with real mass, and that the weighing falls on those created substances. He also records that Ibn Furak and others rejected this account. The verse itself does not settle the mechanism, and neither commentator claims to have seen it; what both hold onto is the plain sense that a weighing, however it works, truly takes place.",
            "bn": "তাফসীরকারেরা একটা পুরনো প্রশ্নও তোলেন: আমলের তো কোনো দেহ নেই, তাহলে পাল্লায় উঠবে কী? কুরতুবী ইবন আব্বাস (রাঃ) পর্যন্ত পৌঁছানো একটি মত উল্লেখ করেন: আল্লাহ বান্দার আমলের প্রতিটি অংশকে একেকটি বস্তু বানিয়ে দেবেন, সত্যিকারের ভর আছে এমন জিনিস, আর ওজন হবে সেই সৃষ্ট বস্তুগুলোর। তিনি এটাও লিখেছেন যে ইবন ফুরাক ও অন্যরা এই ব্যাখ্যা মানেননি। ওজনটা ঠিক কীভাবে হবে, আয়াত নিজে তা বলে দেয় না, আর দুই তাফসীরকারের কেউই তা দেখেছেন বলে দাবি করেন না। দুজনেই যা আঁকড়ে থাকেন তা হলো সরল অর্থটুকু: ওজন যেভাবেই হোক, তা সত্যিই হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Card That Outweighs",
          "bn": "যে কার্ড পাল্লা কাত করে"
        },
        "p": [
          {
            "en": "A narration graded hasan turns the abstract Balance into a scene. At-Tirmidhi reports from Abdullah ibn Amr that Allah will single out a man before all creation on the Day of Judgement and spread out for him 99 scrolls of sins, each scroll stretching as far as the eye can see. Asked whether the recording angels have wronged him, the man admits they have not and offers no excuse. Then Allah brings out for him a card bearing the words, 'I testify that there is no god but Allah, and that Muhammad is His servant and Messenger.'",
            "bn": "হাসান মানের একটি বর্ণনা বিমূর্ত মীযানকে চোখের সামনের দৃশ্য বানিয়ে দেয়। তিরমিযী আবদুল্লাহ ইবন আমর (রাঃ) থেকে বর্ণনা করেন, কিয়ামতের দিন আল্লাহ সমস্ত সৃষ্টির সামনে এক ব্যক্তিকে আলাদা করবেন আর তার সামনে গুনাহের ৯৯টি খাতা মেলে ধরবেন, প্রতিটি খাতা যতদূর চোখ যায় ততদূর বিস্তৃত। লেখক ফেরেশতারা তার ওপর কোনো জুলুম করেছে কি না জিজ্ঞেস করা হলে লোকটি স্বীকার করে যে করেনি, আর কোনো অজুহাতও দেয় না। এরপর আল্লাহ তার জন্য বের করেন একটি কার্ড, যাতে লেখা: ‘আমি সাক্ষ্য দিচ্ছি আল্লাহ ছাড়া কোনো ইলাহ নেই, আর মুহাম্মাদ ﷺ তাঁর বান্দা ও রাসূল।’"
          },
          {
            "en": "The man protests that so small a card cannot matter against such a mass of records. But when the scrolls are set on one pan and the card on the other, in the Prophet's words, 'the scrolls will be light, and the card will be heavy; nothing is heavier than the Name of Allah.' At-Tirmidhi graded the report hasan gharib. For the verse in front of us it says everything: the Balance does not reward bulk. A light scale is not a short record but a record with nothing on it that carries weight before God.",
            "bn": "লোকটি আপত্তি করে: এত খাতার স্তূপের সামনে এমন ছোট একটা কার্ড কী কাজে আসবে? কিন্তু খাতাগুলো এক পাল্লায় আর কার্ডটি আরেক পাল্লায় রাখা হলে, নবী ﷺ-এর ভাষায়: ‘খাতাগুলো হালকা হয়ে যাবে আর কার্ডটি ভারী হবে; আল্লাহর নামের চেয়ে ভারী আর কিছু নেই।’ তিরমিযী বর্ণনাটিকে হাসান গরীব বলেছেন। আমাদের সামনের আয়াত বোঝার জন্য এতেই সব বলা হয়ে গেছে: মীযান পরিমাণ দেখে পুরস্কার দেয় না। হালকা পাল্লা মানে ছোট আমলনামা নয়; বরং এমন আমলনামা, যাতে আল্লাহর কাছে ওজন রাখে এমন কিছুই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "They Lost Their Very Selves",
          "bn": "নিজের সত্তাকেই তারা হারাল"
        },
        "p": [
          {
            "en": "Notice what the verse says was lost. Not wealth, not standing, not the years behind them, but 'their own selves.' At-Tabari reads 'they lost their souls' as: they cheated their own selves of their share of Allah's mercy. Ibn Kathir calls it the losing bargain, a person walking away ruined from the single trade that mattered. In both readings the loss is not something a man suffers; it is something he is. The property a person spends a life guarding turns out to have been the wrong thing to guard.",
            "bn": "খেয়াল করুন, আয়াত বলছে কী হারিয়েছে। সম্পদ নয়, মর্যাদা নয়, পেছনে ফেলে আসা বছরগুলোও নয়; হারিয়েছে ‘নিজেদের সত্তা’। তাবারীর ব্যাখ্যায় ‘তারা নিজেদের হারাল’ মানে: আল্লাহর রহমতে তাদের যে ভাগ ছিল, তা থেকে তারা নিজেরাই নিজেদের ঠকিয়েছে। ইবন কাসীর একে বলেন লোকসানের সওদা: যে একমাত্র লেনদেনটা আসলে গুরুত্বপূর্ণ ছিল, তাতেই সর্বস্বান্ত হয়ে ফেরা। দুই ব্যাখ্যাতেই ক্ষতিটা মানুষের ওপর এসে পড়া কিছু নয়; ক্ষতিটা সে নিজেই। যে সম্পদ আগলাতে মানুষ গোটা জীবন কাটায়, শেষে দেখা যায়, আগলানোর জিনিস সেটা ছিলই না।"
          },
          {
            "en": "As-Sa'di lingers here longest. Every other loss, he writes, is easy by comparison; a man can lose money, health, even those he loves, and the wound can be dressed. This loss cannot. Its calamity is never repaired and its lost thing never recovered, an eternal loss and an everlasting wretchedness. The person has lost his own noble self, the very self through which lasting happiness was within reach, and by that loss has forfeited an abiding bliss in the nearness of a generous Lord. He was made for that nearness and traded it away.",
            "bn": "সাদী এখানে সবচেয়ে বেশি সময় থামেন। তিনি লেখেন, এর তুলনায় বাকি সব ক্ষতি সহজ। মানুষ টাকা হারাতে পারে, স্বাস্থ্য হারাতে পারে, এমনকি প্রিয়জনকেও, আর সে ক্ষতে পট্টি বাঁধা যায়। এ ক্ষতিতে তা যায় না। এর বিপর্যয় কখনো সারে না, হারানো জিনিস কখনো ফিরে আসে না; এ এক চিরস্থায়ী ক্ষতি আর অন্তহীন দুর্ভাগ্য। মানুষটি হারিয়েছে তার নিজের মহৎ সত্তা, যে সত্তার মাধ্যমে স্থায়ী সুখ তার নাগালেই ছিল। আর এই ক্ষতিতে সে খুইয়েছে দয়াময় রবের সান্নিধ্যে চিরস্থায়ী নিয়ামত। সে তো এই সান্নিধ্যের জন্যই সৃষ্টি হয়েছিল, অথচ তা বেচে দিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Who the Threat Weighs",
          "bn": "হুঁশিয়ারিটা কার জন্য"
        },
        "p": [
          {
            "en": "As-Sa'di adds a caution that keeps the verse from being misread. This sentence, he says, with its abiding forever, falls only on the person whose sins have encompassed the whole of his good, and that condition belongs to a denier alone. Such a person is not judged by setting good deeds against bad, for on this reckoning he has no good deeds to place. Rather his works are counted and enumerated, he is made to stand over them and acknowledge them, and he is disgraced by them. The weighing of good against evil is not even his case.",
            "bn": "আয়াতটি যেন ভুল বোঝা না হয়, সে জন্য সাদী একটি সতর্কতা যোগ করেন। তিনি বলেন, চিরকাল থাকার এই রায় কেবল সেই মানুষের ওপর পড়ে, যার গুনাহ তার সব নেকিকে ঘিরে ফেলেছে; আর এ অবস্থা কেবল অস্বীকারকারীরই হয়। এমন মানুষের বিচার নেকি আর বদির পাল্লা মিলিয়ে হয় না, কারণ এই হিসাবে রাখার মতো তার কোনো নেকিই নেই। বরং তার কাজগুলো গুনে গুনে তালিকা করা হয়, তাকে সেগুলোর সামনে দাঁড় করিয়ে স্বীকার করানো হয়, আর সেগুলো দিয়েই তাকে লাঞ্ছিত করা হয়। নেকি-বদির ওজনের প্রশ্ন তার বেলায় ওঠেই না।"
          },
          {
            "en": "The other side follows at once. As-Sa'di holds that whoever carries the root of faith, even if his sins grow great and outweigh his good, may enter the Fire but will not abide in it forever, as the texts of Book and Sunna establish. Ma'arif al-Qur'an says the same of the believer who sinned: he is sent to the Fire only to be purified, as metal is heated to burn off its impurities, then admitted onward. The Qur'an speaks of those who 'mixed a good deed with another that was evil' (9:102), and their case is not this verse's case.",
            "bn": "অন্য দিকটাও সঙ্গে সঙ্গেই আসে। সাদীর মতে, যার ভেতরে ঈমানের মূলটুকু আছে, তার গুনাহ যত বড়ই হোক আর নেকির চেয়ে ভারী হয়ে যাক, সে আগুনে ঢুকতে পারে, কিন্তু সেখানে চিরকাল থাকবে না; কিতাব ও সুন্নাহর দলিল থেকে এটাই প্রমাণিত। মাআরিফুল কুরআন গুনাহগার মুমিন সম্পর্কে একই কথা বলে: তাকে আগুনে পাঠানো হয় কেবল পরিশুদ্ধ করার জন্য, যেমন ধাতুকে তাপ দিয়ে তার ময়লা পুড়িয়ে ফেলা হয়; তারপর তাকে সামনে এগিয়ে নেওয়া হয়। কুরআন তাদের কথা বলে, যারা ‘একটি ভালো কাজের সঙ্গে আরেকটি মন্দ কাজ মিশিয়েছে’ (৯:১০২); তাদের অবস্থা এ আয়াতের অবস্থা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Standard, Not a Roster",
          "bn": "মাপকাঠি, কোনো তালিকা নয়"
        },
        "p": [
          {
            "en": "The verse ends on the word khalidun, abiding. Ibn Kathir gives its force plainly: staying, remaining, permanent, settled, never departing. The horror the word carries is not the severity of a punishment but its permanence, a loss with no far edge, no season after which the account reopens. This is what makes the light scale the ultimate loss and not merely a heavy verdict. A pain that ends can be measured against the life that led to it; a loss without end cannot be set against anything, because nothing remains on the other side to measure it by.",
            "bn": "আয়াত শেষ হয় ‘খালিদূন’ শব্দে, অর্থাৎ চিরকাল থাকবে। ইবন কাসীর এর জোরটা সোজা ভাষায় বলেন: থেকে যাওয়া, রয়ে যাওয়া, স্থায়ী, স্থির, কখনো সরে না যাওয়া। শব্দটার ভেতরের ভয় শাস্তির কঠোরতায় নয়, তার স্থায়িত্বে। এমন ক্ষতি, যার কোনো শেষ সীমা নেই; এমন কোনো সময়ও আসবে না, যার পরে হিসাব আবার খোলা হবে। এ কারণেই হালকা পাল্লা কেবল একটা কঠিন রায় নয়, চূড়ান্ত ক্ষতি। যে কষ্ট শেষ হয়, তাকে সেই জীবনের সঙ্গে মিলিয়ে মাপা যায়, যা তাকে ডেকে এনেছে। কিন্তু যে ক্ষতির শেষ নেই, তাকে কোনো কিছুর সঙ্গেই মেলানো যায় না, কারণ মাপার মতো অন্য পাশে আর কিছুই থাকে না।"
          },
          {
            "en": "This must be said as plainly as the verse says it. 'Those whose scales are light' is a category of outcome, measured on a Day that has not yet come, not a roster of living people. The verse describes the standard by which that Day will judge, and it licenses nothing against any living person or community. Nobody walking the earth stands assigned to this pan, for the weighing belongs to Allah alone and to a time no human can bring forward. The verse is given as a mirror for the self, never as a verdict to pass on another.",
            "bn": "আয়াত যতটা সোজা করে বলে, কথাটা ততটাই সোজা করে বলা দরকার। ‘যাদের পাল্লা হালকা’ হলো একটা পরিণামের নাম, যা মাপা হবে এমন এক দিনে যা এখনো আসেনি; এটা জীবিত মানুষের কোনো তালিকা নয়। আয়াত বলছে, সেদিন কোন মাপকাঠিতে বিচার হবে; কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে তা কোনো কিছুরই অনুমতি দেয় না। দুনিয়ায় বেঁচে থাকা কাউকেই এই পাল্লায় বসিয়ে দেওয়া হয়নি, কারণ ওজন করার অধিকার কেবল আল্লাহর, আর তা হবে এমন সময়ে, যা কোনো মানুষ এগিয়ে আনতে পারে না। আয়াতটা দেওয়া হয়েছে নিজেকে দেখার আয়না হিসেবে, অন্যের ওপর রায় দেওয়ার জন্য কখনোই নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Pan You Fill Today",
          "bn": "যে পাল্লা আজ ভরছেন"
        },
        "p": [
          {
            "en": "That mirror is the mercy hidden in a hard verse. The scale it describes is not yet closed; it is being filled now, quietly, by the ordinary hours of an ordinary life. The card in the narration weighed more than the mass of scrolls because of what was written on it, not because it was large. So the weight of a deed is never its size or its visibility. A whispered remembrance, a debt forgiven, a prayer unseen by anyone can outweigh years of what looked impressive and carried nothing before God.",
            "bn": "সেই আয়নাই কঠিন এক আয়াতের ভেতরে লুকানো রহমত। যে পাল্লার কথা তা বলছে সেটা এখনো বন্ধ হয়নি, এখনই ভরছে চুপচাপ, সাধারণ এক জীবনের সাধারণ সব ঘণ্টায়। বর্ণনার সেই কার্ড খাতার স্তূপের চেয়ে ভারী হয়েছিল তাতে যা লেখা ছিল তার জন্য, বড় ছিল বলে নয়। তাই আমলের ওজন কখনো তার আকার নয়, লোকচক্ষুতে ধরা পড়া নয়। ফিসফিস করা এক জিকির, মাফ করে দেওয়া এক ঋণ, কেউ দেখেনি এমন এক নামাজ ওজনে ছাড়িয়ে যেতে পারে সেই বছরগুলোকে যা দেখতে জমকালো ছিল অথচ আল্লাহর কাছে কিছুই বহন করেনি।"
          },
          {
            "en": "So measure the day by a different scale than the world uses. The heavy pan of 23:102 and the light pan of 23:103 hang from the same Balance; the only difference between the successful and the lost is what each spent a lifetime placing on it. Whatever you would want to find on your side when the scrolls unroll, put it there now, while the pan is open and the choice is still yours. Nothing else you accumulate will survive the weighing, and this, the verse warns, is the loss beyond recovery.",
            "bn": "তাই নিজের দিনটাকে মাপুন দুনিয়ার মাপকাঠিতে নয়, অন্য এক পাল্লায়। ২৩:১০২ আয়াতের ভারী পাল্লা আর ২৩:১০৩ আয়াতের হালকা পাল্লা একই মীযান থেকে ঝুলছে। সফল আর সর্বস্বান্তের মধ্যে তফাত কেবল এটুকু: কে গোটা জীবন ধরে তাতে কী রেখেছে। খাতা যখন খুলবে, তখন নিজের দিকে যা দেখতে চান, তা এখনই সেখানে রাখুন, যতক্ষণ পাল্লা খোলা আর সিদ্ধান্ত এখনো আপনার হাতে। আর যা কিছুই জমান, ওজনের সময় তার কিছুই টিকবে না। আয়াত সতর্ক করে দিচ্ছে, এটাই সেই ক্ষতি, যা আর পূরণ হয় না।"
          }
        ]
      }
    ]
  },
  "23:106": {
    "sections": [
      {
        "h": {
          "en": "An Answer to Verses Denied",
          "bn": "অস্বীকৃত আয়াতের জবাব"
        },
        "p": [
          {
            "en": "The verse is one line in a dialogue. Verses 23:103 and 23:104 describe those whose scales are light and whose faces the Fire sears. Then comes a question in 23:105: were not My verses recited to you, and you used to deny them? Ibn Kathir, in the English abridgement, reads it as a rebuke that closes every excuse: I sent you messengers, revealed Books and cleared away the confusion. He sets beside it 4:165, no plea against Allah after the messengers, and 17:15, no punishment before a messenger comes.",
            "bn": "আয়াতটি একটি কথোপকথনের একটি লাইন। ২৩:১০৩ ও ২৩:১০৪ আয়াতে তাদের কথা, যাদের পাল্লা হালকা আর যাদের মুখ আগুনে ঝলসে যায়। তারপর ২৩:১০৫ আয়াতে প্রশ্ন আসে: তোমাদের কাছে কি আমার আয়াত তিলাওয়াত করা হতো না, আর তোমরা কি সেগুলোকে মিথ্যা বলতে না? ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ একে এমন তিরস্কার হিসেবে পড়ে, যা সব অজুহাতের দরজা বন্ধ করে দেয়: আমি রাসূল পাঠিয়েছি, কিতাব নাযিল করেছি, সংশয় দূর করে দিয়েছি। এর পাশে তিনি রাখেন ৪:১৬৫ আয়াত, রাসূলদের পরে আল্লাহর বিরুদ্ধে মানুষের কোনো যুক্তি থাকে না। আর রাখেন ১৭:১৫ আয়াত, রাসূল না পাঠিয়ে তিনি শাস্তি দেন না।"
          },
          {
            "en": "Ibn Kathir also sets beside it 67:8 to 67:11, where each time a group is cast into the Fire its keepers ask whether no warner came to them, and the passage ends: so away with the companions of the Blaze. The question in 23:105 is of that kind. It is not asked to learn anything. It reminds the people of the Fire that the warning did reach them, so that whatever they say next, they say as people who were told.",
            "bn": "ইবন কাসীর এর পাশে আরও রাখেন ৬৭:৮ থেকে ৬৭:১১ আয়াত। সেখানে যখনই কোনো দলকে আগুনে ফেলা হয়, প্রহরীরা জিজ্ঞেস করে, তোমাদের কাছে কি কোনো সতর্ককারী আসেনি? আর সে অংশ শেষ হয় এ কথায়: জ্বলন্ত আগুনের বাসিন্দারা দূর হোক। ২৩:১০৫ আয়াতের প্রশ্নও সেই ধরনের। কিছু জানার জন্য এ প্রশ্ন নয়। এ প্রশ্ন জাহান্নামীদের মনে করিয়ে দেয় যে সতর্কবাণী তাদের কাছে ঠিকই পৌঁছেছিল। ফলে এরপর তারা যা-ই বলুক, বলছে এমন মানুষ হিসেবে, যাদের আগেই জানানো হয়েছিল।"
          },
          {
            "en": "Our verse is their reply, eight words in Arabic: qalu rabbana ghalabat 'alayna shiqwatuna wa kunna qawman dallin, they will say: our Lord, our wretchedness overcame us, and we were a people astray. What follows is close and belongs to its own pages. In 23:107 they ask to be brought out, and in 23:108 they are told to remain there despised and not to speak. Ibn Kathir likens their request to 40:11 and 40:12. This page stays with the confession itself.",
            "bn": "আমাদের আয়াতটি তাদের জবাব, আরবিতে আটটি শব্দ: কালূ রাব্বানা গালাবাত আলাইনা শিকওয়াতুনা ওয়া কুন্না কাওমান দাল্লীন। তারা বলবে, হে আমাদের রব, আমাদের দুর্ভাগ্য আমাদের উপর জয়ী হয়েছিল, আর আমরা ছিলাম পথভ্রষ্ট এক জাতি। এর পরের অংশ খুব কাছের, তবে তার আলোচনা আলাদা পাতায়। ২৩:১০৭ আয়াতে তারা বের হয়ে আসার আর্জি জানায়, আর ২৩:১০৮ আয়াতে তাদের বলা হয় লাঞ্ছিত অবস্থায় সেখানেই পড়ে থাকতে আর কথা না বলতে। ইবন কাসীর তাদের আর্জিকে মেলান ৪০:১১ ও ৪০:১২ আয়াতের সঙ্গে। এ পাতা থাকবে স্বীকারোক্তিটুকু নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Shiqwatuna or Shaqawatuna",
          "bn": "শিকওয়াতুনা, নাকি শাকাওয়াতুনা"
        },
        "p": [
          {
            "en": "The key word has two readings. Al-Qurtubi reports shiqwatuna as the reading of the people of Madinah, Abu 'Amr and 'Asim, and shaqawatuna as the reading of the Kufans except 'Asim. He adds that shaqawatuna is narrated from Ibn Mas'ud and al-Hasan, and that the noun is also said shaqa' and shaqan, long and short. Al-Baghawi names Hamza and al-Kisa'i for shaqawatuna and calls the two forms two dialects of one word.",
            "bn": "মূল শব্দটির দুটি কিরাআত আছে। কুরতুবী জানান, শিকওয়াতুনা পড়েন মদীনাবাসী, আবু আমর ও আসিম। আর শাকাওয়াতুনা পড়েন আসিম ছাড়া কূফার কারীগণ। তিনি আরও বলেন, শাকাওয়াতুনা পাঠটি ইবন মাসউদ (রাঃ) ও হাসান থেকেও বর্ণিত। শব্দটি দীর্ঘ ও হ্রস্ব দুইভাবে শাকা' আর শাকা রূপেও বলা হয়। বাগাভী শাকাওয়াতুনা পাঠের জন্য হামযা ও কিসাঈর নাম নেন। তাঁর মতে দুটি রূপ একই শব্দের দুই আঞ্চলিক ভাষা।"
          },
          {
            "en": "At-Tabari gives the same split in his own terms: most readers of Madinah and Basra and some of Kufa read shiqwatuna, with kasra on the shin and no alif, and most Kufan readers read shaqawatuna, with fatha on the shin and an alif. His judgement is that both are well-known readings, each read by scholars of recitation with one meaning, so whichever a reciter reads he is correct. No difference of sense hangs on the vowel. The commentators differ over something else: what this wretchedness is that the speakers say overcame them.",
            "bn": "তাবারী একই ভাগ দেখান নিজের ভাষায়। মদীনা ও বসরার অধিকাংশ কারী এবং কূফার কিছু কারী পড়েন শিকওয়াতুনা, শীনে যের দিয়ে, আলিফ ছাড়া। আর কূফার অধিকাংশ কারী পড়েন শাকাওয়াতুনা, শীনে যবর আর আলিফসহ। তাঁর সিদ্ধান্ত: দুটিই প্রসিদ্ধ কিরাআত। কিরাআতের আলেমরা দুটিই পড়েছেন, অর্থ একই। তাই যে পাঠই কেউ পড়ুক, সে ঠিক পড়ল। স্বরচিহ্নের উপর অর্থের কোনো পার্থক্য নির্ভর করে না। তাফসীরকারদের মতভেদ অন্য জায়গায়: যে দুর্ভাগ্য তাদের উপর জয়ী হয়েছিল বলে তারা দাবি করে, সেটা আসলে কী?"
          }
        ]
      },
      {
        "h": {
          "en": "What Was Written Against Them",
          "bn": "যা তাদের নামে লেখা ছিল"
        },
        "p": [
          {
            "en": "At-Tabari's own paraphrase is: they will say, our Lord, what preceded for us in Your prior knowledge and was inscribed for us in the Mother of the Book overcame us. He says the people of interpretation said the same, and gives Mujahid by several chains: allati kutibat 'alayna, the wretchedness that was written against us. Al-Baghawi says the same in a line: our wretchedness that was written for us overcame us, so we were not guided.",
            "bn": "তাবারীর নিজের ব্যাখ্যা এই: তারা বলবে, হে আমাদের রব, তোমার পূর্বজ্ঞানে আমাদের জন্য যা আগেই স্থির ছিল আর উম্মুল কিতাবে আমাদের নামে যা লেখা হয়েছিল, তা-ই আমাদের উপর জয়ী হয়েছে। তিনি বলেন, তাফসীরের আলেমরাও এমনই বলেছেন। এরপর কয়েকটি সূত্রে মুজাহিদের কথা আনেন: আল্লাতী কুতিবাত আলাইনা, আমাদের নামে যে দুর্ভাগ্য লেখা হয়েছিল। বাগাভীও এক লাইনে একই কথা বলেন: আমাদের জন্য লেখা দুর্ভাগ্য আমাদের উপর জয়ী হলো, তাই আমরা হিদায়াত পাইনি।"
          },
          {
            "en": "Al-Qurtubi records this too, under it is said: what preceded in Your knowledge and was written for us of wretchedness in the Mother of the Book. A long report that at-Tabari relays from Muhammad ibn Ka'b al-Qurazi ends on the same gloss, al-kitab alladhi kutiba 'alayna, the writ that was written against us. On this line the speakers point to the decree. These are explanations of what the speakers mean by their words; the verse itself quotes them and adds no comment.",
            "bn": "কুরতুবীও 'বলা হয়' কথাটি দিয়ে এ মত উল্লেখ করেন: তোমার জ্ঞানে যা আগেই ছিল, আর উম্মুল কিতাবে আমাদের জন্য যে দুর্ভাগ্য লেখা হয়েছিল। মুহাম্মাদ ইবন কা'ব কুরাযী থেকে তাবারী যে দীর্ঘ বর্ণনা আনেন, তার শেষেও একই ব্যাখ্যা: আল-কিতাবুল্লাযী কুতিবা আলাইনা, আমাদের বিরুদ্ধে লেখা সেই লিপি। এ ব্যাখ্যায় বক্তারা ইঙ্গিত করছে তাকদীরের দিকে। তবে এগুলো বক্তাদের কথার অর্থের ব্যাখ্যা মাত্র। আয়াত নিজে শুধু তাদের কথা উদ্ধৃত করে, কোনো মন্তব্য জোড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Pleasures Named for Their End",
          "bn": "পরিণতির নামে কামনার নাম"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives a different reading and calls it the best that has been said on the meaning: our pleasures and our desires overcame us. Pleasures and desires are called shiqwa, he explains, because they lead to it. He compares the way Allah speaks of those who consume the wealth of orphans unjustly in 4:10: they only eat fire into their bellies, because that eating leads them to the Fire. The thing is named by where it ends.",
            "bn": "কুরতুবী ভিন্ন এক ব্যাখ্যা দেন এবং বলেন, এর অর্থ নিয়ে যা বলা হয়েছে তার মধ্যে এটিই সবচেয়ে উত্তম: আমাদের ভোগবিলাস আর প্রবৃত্তির খেয়াল আমাদের উপর জয়ী হয়েছিল। তিনি বুঝিয়ে দেন, ভোগ আর কামনাকে শিকওয়া বলা হয়েছে, কারণ এগুলো মানুষকে দুর্ভাগ্যের দিকে টেনে নেয়। তুলনা হিসেবে তিনি আনেন ৪:১০ আয়াত, যেখানে আল্লাহ বলেন, যারা অন্যায়ভাবে ইয়াতীমের সম্পদ খায়, তারা আসলে পেটে আগুন ভরে। কারণ সেই খাওয়া তাদের আগুনে পৌঁছে দেয়। জিনিসের নাম রাখা হয়েছে তার শেষ ঠিকানা দিয়ে।"
          },
          {
            "en": "Al-Muyassar holds both lines in a single sentence. When the messengers had conveyed the message and warned them, they will say on the Day of Resurrection: our Lord, our pleasures and desires, decreed for us in Your prior knowledge, overcame us, and we were, in what we did, astray from guidance. Al-Qurtubi also records a third view under it is said: the wretchedness was thinking well of oneself and thinking ill of other people. He gives it no further comment.",
            "bn": "মুয়াসসার দুটি ধারাকে একটি বাক্যেই ধরে রাখে। রাসূলরা যখন বার্তা পৌঁছে দিয়েছেন আর সতর্ক করেছেন, তখন কিয়ামতের দিন তারা বলবে: হে আমাদের রব, তোমার পূর্বজ্ঞানে আমাদের জন্য নির্ধারিত আমাদের ভোগ আর কামনা আমাদের উপর জয়ী হয়েছিল, আর নিজেদের কাজে আমরা হিদায়াত থেকে দূরে সরে গিয়েছিলাম। কুরতুবী 'বলা হয়' দিয়ে তৃতীয় এক মতও উল্লেখ করেন: নিজের সম্পর্কে ভালো ধারণা আর মানুষের সম্পর্কে মন্দ ধারণা, এটাই সেই দুর্ভাগ্য। এ মত নিয়ে তিনি আর কিছু বলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Wretchedness Born of Wrongdoing",
          "bn": "জুলুম থেকে জন্ম নেওয়া দুর্ভাগ্য"
        },
        "p": [
          {
            "en": "As-Sa'di reads the word from the other end: the wretchedness that arose from wrongdoing and from turning away from the truth, from turning towards what harms and leaving what benefits. Ibn Kathir's Arabic says: the proof had been established against us, but we were too wretched to submit to it and follow it, so we strayed from it and were not granted it. The English abridgement keeps the same sense: we were so doomed that we could not follow it.",
            "bn": "সাদী শব্দটিকে পড়েন উল্টো দিক থেকে: সেই দুর্ভাগ্য, যা জন্ম নিয়েছে জুলুম থেকে, সত্য থেকে মুখ ফিরিয়ে নেওয়া থেকে, ক্ষতিকর জিনিসের দিকে ঝোঁকা আর উপকারী জিনিস ছেড়ে দেওয়া থেকে। ইবন কাসীরের আরবি তাফসীর বলে: আমাদের বিরুদ্ধে প্রমাণ প্রতিষ্ঠিত হয়ে গিয়েছিল। কিন্তু আমরা এতটাই হতভাগা ছিলাম যে তার কাছে মাথা নোয়াইনি, তার অনুসরণ করিনি। ফলে আমরা তা থেকে পথ হারিয়েছি, আর তা আমাদের ভাগ্যে জোটেনি। ইংরেজি সংক্ষিপ্ত সংস্করণেও একই অর্থ: আমরা এতই দুর্ভাগা ছিলাম যে তা মানতে পারিনি।"
          },
          {
            "en": "Whichever reading is taken, the sentence has two halves in the speakers' own mouths. In the first, the wretchedness is the subject of ghalabat and they are the ones overcome. In the second, wa kunna qawman dallin, the subject is we, and they describe themselves. The commentators' difference concerns the first half. None of the fetched texts reads the second half as anything other than their own report of how they lived.",
            "bn": "যে ব্যাখ্যাই নেওয়া হোক, বাক্যটির দুটি অংশ, দুটিই বক্তাদের নিজেদের মুখের। প্রথম অংশে গালাবাত ক্রিয়ার কর্তা দুর্ভাগ্য, আর তারা পরাজিত পক্ষ। দ্বিতীয় অংশে, ওয়া কুন্না কাওমান দাল্লীন, কর্তা তারা নিজেরাই, নিজেদের বর্ণনা নিজেরা দিচ্ছে। তাফসীরকারদের মতভেদ প্রথম অংশ নিয়ে। দ্বিতীয় অংশকে সংগৃহীত কোনো লেখাই অন্যভাবে পড়েনি। সবার কাছেই তা নিজেদের জীবনযাপনের বিবরণ, তাদের নিজেদের মুখে।"
          },
          {
            "en": "So the commentators divide. At-Tabari, Mujahid and al-Baghawi take shiqwa as what was written for them. Al-Qurtubi prefers pleasures and desires that lead to wretchedness. As-Sa'di makes it a wretchedness born of their own wrongdoing. Al-Muyassar joins the desires to the prior knowledge. This page leaves the difference where they leave it. What Ibn Kathir and al-Muyassar both state outright is that the words come from people to whom the warning had already been delivered.",
            "bn": "তাফসীরকারেরা তাই ভাগ হয়ে যান। তাবারী, মুজাহিদ ও বাগাভী শিকওয়া বলতে বোঝেন তাদের জন্য যা লেখা ছিল। কুরতুবী অগ্রাধিকার দেন সেই ভোগ ও কামনাকে, যা দুর্ভাগ্যের দিকে নিয়ে যায়। সাদীর মতে এ দুর্ভাগ্য তাদের নিজেদের জুলুম থেকে জন্ম নেওয়া। মুয়াসসার কামনাকে জুড়ে দেয় আল্লাহর পূর্বজ্ঞানের সঙ্গে। মতভেদটা তাঁরা যেখানে রেখেছেন, এ পাতাও সেখানেই রাখছে। তবে ইবন কাসীর ও মুয়াসসার দুজনেই স্পষ্ট বলেন, এ কথা তাদের মুখের, যাদের কাছে সতর্কবাণী আগেই পৌঁছে গিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Confession, Not an Excuse",
          "bn": "অজুহাত নয়, স্বীকারোক্তি"
        },
        "p": [
          {
            "en": "The second half, wa kunna qawman dallin, draws closer agreement. At-Tabari: we were a people who strayed from the path of right conduct and the aim of the truth. Al-Qurtubi and al-Muyassar: we were, in what we did, astray from guidance. As-Sa'di adds that they say this of their deeds even though they knew they were wrongdoers: we acted in the world as the lost, straying, foolish person acts. He sets beside it 67:10: had we only listened or reasoned, we would not be among the companions of the Blaze.",
            "bn": "দ্বিতীয় অংশ, ওয়া কুন্না কাওমান দাল্লীন, নিয়ে মতের মিল বেশি। তাবারী বলেন: আমরা ছিলাম এমন জাতি, যারা সঠিক পথ আর সত্যের লক্ষ্য থেকে বিচ্যুত হয়েছিল। কুরতুবী ও মুয়াসসারের ভাষায়: নিজেদের কাজে আমরা হিদায়াত থেকে দূরে সরে গিয়েছিলাম। সাদী যোগ করেন, তারা জালিম ছিল জেনেও নিজেদের আমল সম্পর্কে এ কথা বলে: দুনিয়ায় আমরা চলেছি দিশাহারা, পথভ্রষ্ট, নির্বোধ মানুষের মতো। এর পাশে তিনি রাখেন ৬৭:১০ আয়াত: আমরা যদি শুনতাম বা বুঝতাম, তাহলে জ্বলন্ত আগুনের বাসিন্দাদের মধ্যে থাকতাম না।"
          },
          {
            "en": "Two commentators read the whole sentence as an admission. Al-Qurtubi says plainly: this is not an excuse from them; it is an acknowledgement, and he begins to cite their next words as proof, where the fetched text breaks off. As-Sa'di opens his comment with the same point and its sting: at that moment they acknowledged their wrongdoing, at a point where acknowledging it no longer benefits. Whatever they meant by shiqwa, on this reading they are not arguing their case. They are conceding it.",
            "bn": "দুজন তাফসীরকার পুরো বাক্যটিকে স্বীকারোক্তি হিসেবে পড়েন। কুরতুবী সোজাসুজি বলেন: এটা তাদের পক্ষ থেকে অজুহাত নয়, এটা স্বীকারোক্তি। প্রমাণ হিসেবে তিনি তাদের পরের কথা আনতে শুরু করেন, আর সংগৃহীত লেখাটি সেখানেই থেমে যায়। সাদী তাঁর আলোচনা শুরু করেন একই কথা দিয়ে, সঙ্গে তার তিক্ত দিকটাও বলেন: তখন তারা নিজেদের জুলুম স্বীকার করল, এমন সময়ে যখন স্বীকার করায় আর কোনো লাভ নেই। শিকওয়া বলতে তারা যা-ই বোঝাক, এ পাঠে তারা নিজেদের পক্ষে মামলা লড়ছে না। তারা হার মেনে নিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Pleas Spaced by Long Silence",
          "bn": "দীর্ঘ নীরবতায় ঘেরা আর্জি"
        },
        "p": [
          {
            "en": "At-Tabari relays reports from early figures after the Companions that place the verse in a sequence. Ibn Jurayj says it reached him that the people of the Fire call on the keepers of Hell, then on Malik, the keeper, who is silent for forty years before answering that they will remain. Then the wretched call on their Lord with 23:106 and 23:107, and He leaves them for as long as the world lasted before answering with 23:108.",
            "bn": "তাবারী সাহাবীদের পরের যুগের কয়েকজনের বর্ণনা আনেন, যা আয়াতটিকে একটি ধারাবাহিকতায় বসায়। ইবন জুরাইজ বলেন, তাঁর কাছে এ কথা পৌঁছেছে: জাহান্নামীরা প্রথমে জাহান্নামের প্রহরীদের ডাকে। তারপর ডাকে জাহান্নামের প্রহরী মালিককে, যিনি চল্লিশ বছর চুপ থেকে জবাব দেন, তোমরা এখানেই থাকবে। এরপর হতভাগারা তাদের রবকে ডাকে ২৩:১০৬ ও ২৩:১০৭ আয়াতের কথায়। তিনি দুনিয়ার আয়ুষ্কালের সমান সময় তাদের ফেলে রাখেন, তারপর ২৩:১০৮ আয়াতের কথায় জবাব দেন।"
          },
          {
            "en": "Muhammad ibn Ka'b, saying it reached him or was mentioned to him, strings together a longer series of pleas, each answered with a verse. It ends with 23:105; they say, now He will have mercy on us, and speak 23:106 and 23:107; then comes 23:108, after which they do not speak in it again, and their pleading and hope are cut off. Abu Bakr ibn 'Abd Allah, also in at-Tabari, swears that they spoke no word after it, only sighing and wailing.",
            "bn": "মুহাম্মাদ ইবন কা'ব বলেন, কথাটি তাঁর কাছে পৌঁছেছে বা তাঁকে বলা হয়েছে। তিনি আর্জির আরও দীর্ঘ এক ধারা সাজান, যার প্রতিটির জবাব একটি করে আয়াত। ধারাটি শেষ হয় ২৩:১০৫ আয়াতে। তখন তারা বলে, এবার তিনি আমাদের উপর রহম করবেন, আর বলে ফেলে ২৩:১০৬ ও ২৩:১০৭ আয়াতের কথা। তারপর আসে ২৩:১০৮, যার পরে তারা সেখানে আর কখনো কথা বলে না, তাদের আর্জি আর আশা দুটোই শেষ হয়ে যায়। তাবারীতে আবু বকর ইবন আবদুল্লাহ কসম খেয়ে বলেন, এর পরে তারা আর একটি কথাও বলেনি, শুধু দীর্ঘশ্বাস আর আর্তনাদ।"
          },
          {
            "en": "The same report, as at-Tabari gives it, ends with the Fire closing over them. Ibn al-Mubarak, one of its narrators, adds from al-Azhar ibn Abi al-Azhar that this is the meaning of 77:35 and 77:36: this is a Day on which they will not speak, nor will they be permitted to offer excuses. On this report, the answer in 23:108 is the last thing addressed to them, and their own words in 23:106 and 23:107 are among the last they say.",
            "bn": "তাবারী যেভাবে বর্ণনাটি এনেছেন, তার শেষে আগুন তাদের উপর বন্ধ হয়ে যায়। বর্ণনাকারীদের একজন, আবদুল্লাহ ইবনুল মুবারক, আযহার ইবন আবিল আযহার থেকে যোগ করেন যে ৭৭:৩৫ ও ৭৭:৩৬ আয়াতের অর্থ এটাই: এ সেই দিন, যেদিন তারা কথা বলবে না, আর তাদের অজুহাত পেশ করার অনুমতিও দেওয়া হবে না। এ বর্ণনা অনুযায়ী ২৩:১০৮ আয়াতের জবাবই তাদের উদ্দেশে বলা শেষ কথা। আর ২৩:১০৬ ও ২৩:১০৭ আয়াতে তাদের নিজেদের কথাগুলো তাদের শেষ কথাগুলোর মধ্যে পড়ে।"
          },
          {
            "en": "These are the words of early figures after the Companions, carried by at-Tabari's chains. In the fetched text none of them is raised to the Prophet ﷺ, and at-Tabari attaches no grading. They show how early readers heard the order of 23:105 to 23:108, and no more should be built on their details. No fetched tafsir attaches a sound hadith to this verse.",
            "bn": "এগুলো সাহাবীদের পরের যুগের কয়েকজন মানুষের কথা, তাবারীর সনদে বর্ণিত। সংগৃহীত লেখায় এর কোনোটিই নবী ﷺ পর্যন্ত পৌঁছানো নয়, আর তাবারী এগুলোর কোনো মান নির্ধারণ করেননি। প্রথম যুগের মানুষ ২৩:১০৫ থেকে ২৩:১০৮ আয়াতের ক্রম কীভাবে বুঝেছিলেন, এগুলো তা দেখায়। এর খুঁটিনাটির উপর এর বেশি কিছু দাঁড় করানো ঠিক নয়। সংগৃহীত কোনো তাফসীর এ আয়াতের সঙ্গে কোনো সহীহ হাদীস জোড়েনি।"
          }
        ]
      },
      {
        "h": {
          "en": "While Speaking Still Counts",
          "bn": "যতক্ষণ কথার দাম আছে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: the words of people in the Fire who had denied the verses recited to them. It licenses nothing against any living person or community. No one can read off another person's face what has been written for them, and none of the fetched commentators uses the verse to name anyone. A reader who reaches for it to pronounce someone else wretched has taken a confession and turned it into an accusation.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: জাহান্নামের সেই মানুষদের কথা, যারা তাদের সামনে তিলাওয়াত করা আয়াতগুলো অস্বীকার করেছিল। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কারও চেহারা দেখে কেউ বলতে পারে না তার জন্য কী লেখা আছে। সংগৃহীত কোনো তাফসীরকারও এ আয়াত দিয়ে কারও নাম নেননি। কেউ যদি অন্য কাউকে হতভাগা ঘোষণা করতে এ আয়াত টেনে আনে, তবে সে একটা স্বীকারোক্তিকে বানিয়ে ফেলল অভিযোগ।"
          },
          {
            "en": "As-Sa'di's gloss carries a second warning. They call themselves astray, he says, even though they knew they were wrongdoers. What they describe is not ignorance of the road but walking off it. A reader can recognise that pattern without waiting for the Day: knowing what a verse asks, hearing it often, and still acting as the lost person acts. The verse gives the pattern its name in the mouths of those who can no longer change it.",
            "bn": "সাদীর ব্যাখ্যায় দ্বিতীয় একটা সতর্কবাণীও আছে। তিনি বলেন, নিজেদের জালিম জেনেও তারা নিজেদের পথভ্রষ্ট বলে। অর্থাৎ তারা যা বর্ণনা করছে তা রাস্তা না চেনা নয়, রাস্তা চিনে তা থেকে সরে যাওয়া। এ ধরন চিনতে পাঠককে কিয়ামতের দিনের অপেক্ষা করতে হয় না। কোনো আয়াত কী চায় তা জানা, বারবার শোনা, তবু দিশাহারা মানুষের মতো চলা। যারা আর কিছুই বদলাতে পারে না, তাদের মুখে আয়াতটি এ ধরনের নাম দিয়ে দেয়।"
          },
          {
            "en": "What the verse holds out to a living reader is a matter of timing. The two admissions it records, something overpowered me and I lost the way, are made in the Fire, where, in as-Sa'di's words, admitting no longer benefits. The question of 23:105 is one a reader meets whenever verses are recited. The same admissions, made now before Allah, are still words spoken while speaking is allowed, and the answer of 23:108 has not yet been given.",
            "bn": "জীবিত পাঠকের জন্য আয়াতটির শিক্ষা সময় নিয়ে। এতে যে দুটি স্বীকারোক্তি আছে, কিছু একটা আমার উপর জয়ী হয়েছিল আর আমি পথ হারিয়েছিলাম, সেগুলো উচ্চারিত হয় জাহান্নামে। সাদীর ভাষায়, সেখানে স্বীকার করায় আর লাভ নেই। ২৩:১০৫ আয়াতের প্রশ্নটি পাঠকের সামনে আসে প্রতিবার, যখনই আয়াত তিলাওয়াত হয়। একই স্বীকারোক্তি আজ আল্লাহর সামনে করলে তা এমন সময়ের কথা, যখন কথা বলার অনুমতি এখনো আছে। ২৩:১০৮ আয়াতের জবাব তখনো দেওয়া হয়নি।"
          }
        ]
      }
    ]
  },
  "23:110": {
    "sections": [
      {
        "h": {
          "en": "The Charge After the Plea",
          "bn": "মিনতির পরে অভিযোগ"
        },
        "p": [
          {
            "en": "The verse opens with a small letter that carries the whole scene: fa, and so. A moment before, the people of the Fire have begged to be brought out (23:107) and have been told to remain there despised and not to speak (23:108). Then God turns to what they did with a group of His servants who used to say: Our Lord, we have believed, so forgive us and have mercy on us, and You are the best of the merciful (23:109). Fa-ttakhadhtumuhum sikhriyyan: but you took them as an object of ridicule.",
            "bn": "আয়াতের শুরুতেই ছোট্ট একটি অক্ষর, ফা, অর্থাৎ অতঃপর। পুরো দৃশ্য এর উপর ভর দিয়ে দাঁড়িয়ে। একটু আগেই জাহান্নামীরা কাকুতি-মিনতি করেছে, তাদের যেন বের করে আনা হয় (২৩:১০৭)। জবাবে তাদের বলা হয়েছে, ধিকৃত অবস্থায় সেখানেই পড়ে থাকো, আমার সঙ্গে কথা বোলো না (২৩:১০৮)। এবার আল্লাহ তাঁর একদল বান্দার কথা তোলেন, যারা বলত: হে আমাদের রব, আমরা ঈমান এনেছি, আমাদের ক্ষমা করুন, রহম করুন, আপনিই শ্রেষ্ঠ দয়ালু (২৩:১০৯)। তারপর আসে এই বাক্য: ফাত্তাখাযতুমূহুম সিখরিয়্যা, কিন্তু তোমরা তাদের বানিয়েছিলে ঠাট্টার পাত্র।"
          },
          {
            "en": "At-Tabari fixes both sides of the sentence. The you are those who now plead, our Lord, our wretchedness overcame us and we were a people astray. The them, he says, the ha and mim of fa-ttakhadhtumuhum, refer to the fariq, the party who used to pray for forgiveness and mercy in the world. So the verse is not a general remark about ridicule. It is a charge read out to particular people about a particular group, and the thing they laughed at is named in the verse just before it: a prayer.",
            "bn": "বাক্যের দুই পক্ষকেই তাবারী চিহ্নিত করে দেন। 'তোমরা' হলো তারা, যারা এখন মিনতি করছে: হে আমাদের রব, দুর্ভাগ্য আমাদের পরাস্ত করেছিল, আমরা ছিলাম পথভ্রষ্ট জাতি। আর 'তাদের' বলতে, তাঁর ভাষায় ফাত্তাখাযতুমূহুম শব্দের হা ও মীম, বোঝায় সেই ফারীক বা দলকে, যারা দুনিয়ায় ক্ষমা ও রহমতের জন্য দোয়া করত। কাজেই আয়াতটি ঠাট্টা নিয়ে কোনো সাধারণ মন্তব্য নয়। নির্দিষ্ট কিছু মানুষের সামনে নির্দিষ্ট এক দল সম্পর্কে পড়ে শোনানো অভিযোগ এটি। আর তারা কী নিয়ে হাসত, তা ঠিক আগের আয়াতেই বলা আছে: একটি দোয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Vowels on One Word",
          "bn": "এক শব্দে দুই স্বরচিহ্ন"
        },
        "p": [
          {
            "en": "The reciters did not agree on the first vowel of the key word. Al-Qurtubi reports that Nafi', Hamza and al-Kisa'i read sukhriyyan, with a damma, here and in Surah Sad, and that the rest read sikhriyyan, with a kasra. Al-Baghawi gives the same split, naming the people of Madina with Hamza and al-Kisa'i for the damma, and adds one detail: all of them agreed on the damma in Surah az-Zukhruf, where 43:32 speaks of people raised above one another in rank so that some take others into service.",
            "bn": "মূল শব্দটির প্রথম স্বরচিহ্ন নিয়ে কারীরা একমত হননি। কুরতুবী জানান, নাফি', হামযা ও কিসাঈ এখানে এবং সূরা সাদে পড়েছেন পেশ দিয়ে, সুখরিয়্যা। বাকিরা পড়েছেন যের দিয়ে, সিখরিয়্যা। বাগাভীও একই ভাগ দেখান। পেশের পক্ষে তিনি মদীনাবাসীদের সঙ্গে হামযা ও কিসাঈর নাম নেন। সঙ্গে একটি তথ্য যোগ করেন: সূরা যুখরুফে সবাই পেশ পড়েছেন। সেখানে ৪৩:৩২ আয়াতে বলা হয়েছে, আল্লাহ মানুষকে মর্যাদায় একে অন্যের উপরে রেখেছেন, যাতে একে অন্যকে কাজে খাটাতে পারে।"
          },
          {
            "en": "At-Tabari draws the map of the readers a little differently. The kasra, he says, was read by some readers of the Hijaz and some of Basra and Kufa, and the damma by most readers of Madina and Kufa. His own verdict is unusually firm: these are two well-known readings and two known dialects with a single meaning, each read by learned reciters, so whichever one a reciter uses, he is correct. He backs this with pairs that some had heard from the Arabs in both vowels, such as lujjiyy and dirriyy, and kursiyy as well.",
            "bn": "কারীদের এই বিভাজন তাবারী আঁকেন একটু ভিন্নভাবে। তাঁর বর্ণনায় যের পড়েছেন হিজাযের কিছু কারী এবং বসরা ও কূফার কিছু কারী, আর পেশ পড়েছেন মদীনা ও কূফার অধিকাংশ কারী। তাঁর নিজের রায় বেশ দৃঢ়। দুটোই প্রসিদ্ধ কিরাআত, দুটোই পরিচিত আঞ্চলিক রূপ, অর্থ একটাই। বিজ্ঞ কারীরা দুটোই পড়েছেন, তাই যে-কোনোটি পড়লেই পাঠক সঠিক। প্রমাণ হিসেবে তিনি এমন কিছু শব্দজোড়ার কথা আনেন, যা কেউ কেউ আরবদের মুখে শুনেছেন এবং যা দুই স্বরেই চলে, যেমন লুজ্জিয়্য, দুররিয়্য, আর কুরসিয়্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Mockery, or Forced Service",
          "bn": "বিদ্রূপ, নাকি বেগার খাটানো"
        },
        "p": [
          {
            "en": "Behind the vowels lay a question of meaning. Al-Qurtubi relays from an-Nahhas that Abu 'Amr separated the two, taking the kasra as mockery and the damma as sukhra, forced service, and that al-Khalil, Sibawayh, al-Kisa'i and al-Farra' did not know of such a distinction. Al-Qurtubi then quotes al-Kisa'i calling them two dialects with one meaning. Al-Mubarrad adds a principle: distinctions of meaning are taken from the Arabs and cannot be made by interpretation. The passage goes on to say that the kasra serves both meanings, since the damma is heavy in such a word.",
            "bn": "স্বরচিহ্নের পেছনে ছিল অর্থের প্রশ্ন। কুরতুবী নাহহাসের সূত্রে জানান, আবু আমর দুটোকে আলাদা করতেন। তাঁর মতে যের মানে বিদ্রূপ, আর পেশ মানে সুখরা, অর্থাৎ জোর করে খাটানো। নাহহাস বলেন, খলীল, সিবাওয়াইহ, কিসাঈ বা ফাররা কেউই এমন পার্থক্যের কথা জানতেন না। এরপর কুরতুবী কিসাঈর কথা উদ্ধৃত করেন: এ দুটো একই অর্থের দুই আঞ্চলিক রূপ। মুবাররাদ একটি মূলনীতি যোগ করেন: অর্থের পার্থক্য নিতে হয় আরবদের মুখ থেকে, ব্যাখ্যা দিয়ে তা বানানো যায় না। আলোচনার শেষে বলা হয়েছে, দুই অর্থেই যের চলে, কারণ এমন শব্দে পেশ উচ্চারণে ভারী।"
          },
          {
            "en": "Yet the same distinction returns under other names. Al-Qurtubi notes that ath-Tha'labi related it from al-Kisa'i and al-Farra' themselves: the kasra is ridicule by word, the damma is subjugation and enslavement by deed. Al-Baghawi reports it from the same two, while giving al-Khalil the view that they are simply two dialects. At-Tabari, who held one meaning, still recorded Ibn Zayd saying the two words differ: one is making people serve you, as in 43:32, the other is mocking them, as the people of Nuh (AS) mocked him (11:38).",
            "bn": "তবু সেই পার্থক্য অন্য নামে আবার ফিরে আসে। কুরতুবী জানান, সা'লাবী এটি বর্ণনা করেছেন খোদ কিসাঈ ও ফাররা থেকে: যের মানে কথা দিয়ে বিদ্রূপ, আর পেশ মানে কাজের মাধ্যমে বশ করা ও দাস বানানো। বাগাভীও একই দুজনের সূত্রে এটি আনেন, তবে খলীলের মত হিসেবে বলেন, এ দুটো স্রেফ দুই আঞ্চলিক রূপ। তাবারী নিজে এক অর্থের পক্ষে থেকেও ইবন যায়দের কথা লিখে রেখেছেন। ইবন যায়দ বলতেন, শব্দ দুটো আলাদা। একটির অর্থ মানুষকে নিজের কাজে খাটানো, যেমন ৪৩:৩২ আয়াতে। অন্যটির অর্থ তাদের নিয়ে ঠাট্টা করা, যেমন নূহ (আঃ)-এর কওম তাঁকে নিয়ে করেছিল (১১:৩৮)।"
          },
          {
            "en": "The disagreement is real, and it is best left open. What the commentators share is the scene itself. On every account the believers were held cheap, and al-Baghawi's gloss on the next phrase even keeps both senses together: your preoccupation with mocking them and with taskhir, putting them to forced use, made you forget. Whether the word meant laughing at them, using them, or both, the attitude underneath is the same. These people were treated as if they did not count.",
            "bn": "মতভেদটা সত্যিকারের, আর সেটা খোলা রাখাই ভালো। তবে দৃশ্যটা নিয়ে তাফসীরকারেরা একমত। সব বর্ণনাতেই মুমিনদের তুচ্ছ করা হয়েছিল। বাগাভী তো পরের অংশের ব্যাখ্যায় দুই অর্থই একসঙ্গে রেখে দেন: তাদের নিয়ে ঠাট্টায় আর তাসখীরে, অর্থাৎ তাদের দিয়ে বেগার খাটানোয় মেতে থাকাই তোমাদের ভুলিয়ে দিয়েছিল। শব্দটির অর্থ হাসাহাসি হোক, খাটানো হোক, কিংবা দুটোই, ভেতরের মনোভাব একই। এই মানুষগুলোকে এমনভাবে দেখা হতো, যেন তাদের কোনো দামই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Made to Forget by Them",
          "bn": "তারাই কি ভুলিয়ে দিল"
        },
        "p": [
          {
            "en": "Then comes the strangest phrase in the verse: hatta ansawkum dhikri, until they made you forget My remembrance. Grammatically the believers are the subject: they made you forget. Yet the believers had done nothing but pray. Al-Qurtubi meets the question directly. God attributed the making-forget to the believers, he says, because they were the cause of the mockers being busied away from His remembrance. The believers did no act that caused the forgetting; the mockers' fixation on them did.",
            "bn": "এরপর আয়াতের সবচেয়ে বিস্ময়কর অংশ: হাত্তা আনসাওকুম যিকরী, শেষে তারা তোমাদের আমার স্মরণ ভুলিয়ে দিল। ব্যাকরণের দিক থেকে ভুলিয়ে দেওয়ার কাজটা মুমিনদের। অথচ মুমিনরা দোয়া করা ছাড়া আর কিছুই করেনি। কুরতুবী প্রশ্নটার সরাসরি জবাব দেন। আল্লাহ ভুলিয়ে দেওয়ার কাজ মুমিনদের দিকে সম্পৃক্ত করেছেন, কারণ ঠাট্টাকারীরা তাদের নিয়েই মেতে থেকে আল্লাহর জিকির থেকে সরে গিয়েছিল। মুমিনদের কোনো কাজে ভুলে যাওয়া ঘটেনি। ঘটেছে তাদের প্রতি ঠাট্টাকারীদের মোহগ্রস্ত মনোযোগে।"
          },
          {
            "en": "The other commentators describe the same mechanism in their own words. At-Tabari: your mockery of them never let up, and that doing of yours made you forget My remembrance; it distracted you from it, alhakum 'anhu. He reports Ibn Zayd saying that their mockery of the believers, and their laughing at them, made these people forget God. The Muyassar is plainest of all: you busied yourselves with mocking them until you forgot the remembrance of God, and so you stayed in your denial.",
            "bn": "অন্য তাফসীরকারেরাও নিজের ভাষায় একই প্রক্রিয়ার কথা বলেন। তাবারীর ভাষায়: তাদের নিয়ে তোমাদের ঠাট্টা কখনো থামেনি। তোমাদের সেই কাজই তোমাদের আমার জিকির ভুলিয়ে দিয়েছে, তা থেকে উদাসীন করে রেখেছে, আলহাকুম আনহু। তিনি ইবন যায়দের কথাও আনেন: মুমিনদের নিয়ে ঠাট্টা আর তাদের দেখে হাসাহাসিই এদের আল্লাহকে ভুলিয়ে দিয়েছিল। মুয়াসসারের কথা সবচেয়ে সোজা: তোমরা তাদের নিয়ে ঠাট্টায় এতটাই মেতে ছিলে যে আল্লাহর জিকির ভুলে গেলে, আর তাই মিথ্যা বলে প্রত্যাখ্যান করার উপরেই রয়ে গেলে।"
          },
          {
            "en": "Ibn Kathir names a different engine. In his words, your hatred of them, bughdukum, carried you to the point of forgetting My dealings with you, which the English abridgement renders as what I would do to you. On this reading the mockery was the outward face of a dislike, and what the dislike crowded out was the thought of God's reckoning. So the emphases differ: at-Tabari and the Muyassar point to the occupation, Ibn Kathir to the hatred beneath it.",
            "bn": "ইবন কাসীর এর পেছনে অন্য এক চালিকাশক্তির নাম নেন। তাঁর ভাষায়, তাদের প্রতি তোমাদের বিদ্বেষ, বুগদুকুম, তোমাদের এমন জায়গায় নিয়ে গেছে যে তোমরা আমার সঙ্গে তোমাদের লেনদেনের কথা ভুলে গেছ। ইংরেজি সংক্ষিপ্ত সংস্করণে কথাটা এসেছে এভাবে: আমি তোমাদের সঙ্গে কী করব, তা ভুলে গেছ। এই পাঠে ঠাট্টা ছিল ভেতরের এক বিরাগের বাইরের চেহারা। আর সেই বিরাগ মন থেকে সরিয়ে দিয়েছিল আল্লাহর হিসাবের চিন্তা। জোরটা তাই আলাদা জায়গায়। তাবারী ও মুয়াসসার দেখান ব্যস্ততার দিকে, ইবন কাসীর তার নিচের বিদ্বেষের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Feeding the Other",
          "bn": "একটি অন্যটিকে বাড়ায়"
        },
        "p": [
          {
            "en": "As-Sa'di sees the movement running both ways. What brought on their forgetting of the remembrance, he says, was their being taken up with mocking the believers, just as their forgetting of the remembrance urged them on to mock: kull min al-amrayn yumiddu l-akhar, each of the two feeds the other. Mockery makes room for forgetting, and forgetting makes room for more mockery. He closes with a question that is close to a cry: is there any audacity beyond this audacity?",
            "bn": "সা'দী দেখেন, স্রোতটা দুই দিকেই বয়। তাঁর মতে, জিকির ভুলে যাওয়ার কারণ ছিল মুমিনদের নিয়ে ঠাট্টায় মেতে থাকা। আবার জিকির ভুলে যাওয়াই তাদের আরও ঠাট্টায় উসকে দিত। তাঁর ভাষায়, কুল্লুম মিনাল আমরাইনি ইউমিদ্দুল আখার: দুটোর প্রত্যেকটি অন্যটিকে রসদ জোগায়। ঠাট্টা ভুলে যাওয়ার পথ খোলে, ভুলে যাওয়া আরও ঠাট্টার পথ খোলে। শেষে তিনি এমন এক প্রশ্ন রাখেন, যা প্রায় আর্তনাদের মতো শোনায়: এর চেয়ে বড় দুঃসাহস আর কী হতে পারে?"
          },
          {
            "en": "Al-Qurtubi traces where the loop led. The ill omen, shu'm, of their mockery of the believers, he writes, spread onward until disbelief took hold of their hearts. Set side by side, the two readings give a sober picture. Ridicule is not idle. It fills the hours and sharpens a dislike; the dislike pushes out the thought of God, and the emptied space invites more ridicule, until the one who began by laughing at a prayer is left with no remembrance of his own.",
            "bn": "চক্রটা কোথায় গিয়ে ঠেকে, কুরতুবী তা দেখিয়ে দেন। তিনি লেখেন, মুমিনদের নিয়ে ঠাট্টার অশুভ পরিণাম, শু'ম, ক্রমে ছড়িয়ে পড়েছিল, শেষে কুফর তাদের অন্তর দখল করে নেয়। দুই ব্যাখ্যা পাশাপাশি রাখলে ছবিটা গম্ভীর হয়ে ওঠে। বিদ্রূপ নিছক সময় কাটানো নয়। তা সময় খেয়ে ফেলে, বিরাগকে ধারালো করে। বিরাগ আল্লাহর চিন্তাকে ঠেলে বের করে, আর খালি জায়গা আরও বিদ্রূপ ডেকে আনে। এভাবে যে লোক একটি দোয়া নিয়ে হাসতে শুরু করেছিল, শেষে তার নিজের কোনো জিকিরই আর বাকি থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What They Found Laughable",
          "bn": "যা তাদের কাছে হাসির ছিল"
        },
        "p": [
          {
            "en": "The last clause, wa kuntum minhum tadhakun, and you used to laugh at them, sets the laughter in a continuing past: it was a habit, not a moment. Ibn Kathir says what it was aimed at: their deeds and their worship. Earlier in the verse he has already named the target of the mockery: you mocked them fi du'a'ihim iyyaya wa tadarru'ihim ilayya, in their calling upon Me and their humble pleading with Me. Al-Qurtubi glosses the laughter simply as istihza'an bihim, in ridicule of them.",
            "bn": "শেষ অংশ, ওয়া কুনতুম মিনহুম তাদহাকূন, আর তোমরা তাদের নিয়ে হাসতে। হাসিটা এখানে চলমান অতীতে, অর্থাৎ এক মুহূর্তের নয়, অভ্যাসের ব্যাপার। ইবন কাসীর বলে দেন হাসির নিশানা কী ছিল: তাদের আমল আর তাদের ইবাদত। এর আগেই তিনি ঠাট্টার লক্ষ্যও চিহ্নিত করেছেন। তোমরা তাদের নিয়ে ঠাট্টা করতে ফী দুআইহিম ইয়্যায়া ওয়া তাদাররুইহিম ইলাইয়া, অর্থাৎ আমাকে তাদের ডাকা আর আমার কাছে তাদের কাতর মিনতি নিয়ে। কুরতুবী হাসির ব্যাখ্যা দেন ছোট্ট করে: ইসতিহযাআন বিহিম, তাদের বিদ্রূপ করে।"
          },
          {
            "en": "As-Sa'di turns the scale of the scene upside down. He calls these believers sadat an-nas wa fudala'uhum, the masters of humankind and the best of them, and he names their mockers as base disbelievers, lacking in mind and judgement, who despised them. The prayer they laughed at was a request for forgiveness and mercy, and it is the very plea the surah gives the Prophet ﷺ to make in its closing verse (23:118). What the mockers found laughable was what the surah ends by teaching.",
            "bn": "সা'দী দৃশ্যের মাপকাঠিই উল্টে দেন। এই মুমিনদের তিনি বলেন সাদাতুন নাস ওয়া ফুদালাউহুম, মানুষের নেতা ও তাদের মধ্যে শ্রেষ্ঠ। আর ঠাট্টাকারীদের তিনি বলেন হীন কাফির, বুদ্ধি ও বিবেচনায় খাটো, যারা এদের তুচ্ছ জ্ঞান করত। যে দোয়া নিয়ে তারা হাসত, তা ছিল ক্ষমা ও রহমতের প্রার্থনা। সূরাটি তার শেষ আয়াতে নবী ﷺ-কে ঠিক এই প্রার্থনাই করতে শিখিয়েছে (২৩:১১৮)। ঠাট্টাকারীদের কাছে যা হাসির বিষয় ছিল, সূরা শেষ হয় সেটাই শিক্ষা দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Bilal, Khabbab and Others",
          "bn": "বিলাল, খাব্বাব ও অন্যরা"
        },
        "p": [
          {
            "en": "Who were the believers laughed at? At-Tabari, as seen, answers from the verse itself: the party who prayed. Al-Baghawi alone, among the commentators read for this verse, attaches names, and he relays them from Muqatil: it was revealed about Bilal, 'Ammar, Khabbab, Suhayb, Salman and the poor among the Companions, whom the disbelievers of Quraysh used to mock. Al-Baghawi gives Muqatil's statement without a chain, and none of the other commentators read here repeats it.",
            "bn": "যাদের নিয়ে হাসা হতো, তারা কারা? আগেই দেখা গেছে, তাবারী জবাব দেন আয়াত থেকেই: সেই দল, যারা দোয়া করত। এ আয়াতের জন্য যেসব তাফসীর পড়া হয়েছে, তার মধ্যে কেবল বাগাভী নাম উল্লেখ করেন, আর তা মুকাতিলের সূত্রে। মুকাতিল বলেন, আয়াতটি নাযিল হয়েছে বিলাল, আম্মার, খাব্বাব, সুহাইব, সালমান এবং দরিদ্র সাহাবীদের ব্যাপারে, কুরাইশের কাফিররা যাদের নিয়ে ঠাট্টা করত। বাগাভী মুকাতিলের কথাটি কোনো সনদ ছাড়া এনেছেন। আর এখানে পড়া অন্য কোনো তাফসীরকার তা পুনরায় উল্লেখ করেননি।"
          },
          {
            "en": "So the names are best held as an illustration rather than a boundary. They show the kind of people the verse has in view, as Muqatil describes them: the poor among the Companions, mocked by the disbelievers of Quraysh. But the verse speaks of a fariq min 'ibadi, a party of My servants, and it sets the charge on the Day against all who did this. The names do not fence it in. It reaches anyone who has laughed at another person's turning to God.",
            "bn": "তাই নামগুলোকে সীমারেখা নয়, উদাহরণ হিসেবে দেখাই ভালো। মুকাতিলের বর্ণনা থেকে বোঝা যায়, আয়াতের সামনে কেমন মানুষ: দরিদ্র সাহাবীরা, যাদের নিয়ে কুরাইশের কাফিররা ঠাট্টা করত। কিন্তু আয়াত বলছে ফারীকুম মিন ইবাদী, আমার বান্দাদের একটি দল। আর কিয়ামতের দিনের এই অভিযোগ তাদের সবার বিরুদ্ধে, যারা এমন করেছে। নামগুলো আয়াতকে বেঁধে রাখে না। কেউ আল্লাহর দিকে ফিরলে যে তাকে নিয়ে হেসেছে, এ অভিযোগ তার কাছেও পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Looking Down on a Brother",
          "bn": "ভাইকে তুচ্ছ জ্ঞান করা"
        },
        "p": [
          {
            "en": "None of the commentators read for this verse attaches a hadith to it. A sound report speaks to the attitude the verse condemns, and it is given here for its theme, not as a hadith on 23:110. Sahih Muslim records from Abu Hurayra (RA) that the Messenger of Allah ﷺ forbade nursing grudges, outbidding to raise a price, aversion and enmity, and selling over another's sale, and said: be as fellow-brothers and servants of Allah.",
            "bn": "এ আয়াতের জন্য পড়া কোনো তাফসীরকার এর সঙ্গে কোনো হাদীস যুক্ত করেননি। তবে আয়াত যে মনোভাবের নিন্দা করে, সে বিষয়ে একটি সহীহ বর্ণনা আছে। এখানে সেটি আনা হলো বিষয়ের মিলের জন্য, ২৩:১১০-এর হাদীস হিসেবে নয়। সহীহ মুসলিমে আবু হুরায়রা (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ ﷺ হিংসা পুষে রাখতে, দাম বাড়ানোর জন্য মিছেমিছি দর হাঁকতে, বিদ্বেষ ও শত্রুতা রাখতে এবং অন্যের বেচাকেনার উপর বেচাকেনা করতে নিষেধ করেছেন। আর বলেছেন: তোমরা আল্লাহর বান্দা হয়ে ভাই ভাই হয়ে থাকো।"
          },
          {
            "en": "He went on: A Muslim is the brother of a Muslim. He neither oppresses him nor humiliates him nor looks down upon him. Piety is here, and he pointed to his chest three times. It is a serious evil for a Muslim that he should look down upon his brother Muslim. All things of a Muslim are inviolable for his brother in faith: his blood, his wealth and his honour. The verse's mockers were disbelievers; the hadith turns the same warning on believers, who are no safer from contempt.",
            "bn": "তিনি আরও বলেছেন: মুসলিম মুসলিমের ভাই। সে তার উপর জুলুম করে না, তাকে অপদস্থ করে না, তাকে তুচ্ছ জ্ঞান করে না। তাকওয়া এখানে, এই বলে তিনি তিনবার নিজের বুকের দিকে ইশারা করলেন। কোনো মানুষের মন্দ হওয়ার জন্য এটুকুই যথেষ্ট যে সে তার মুসলিম ভাইকে তুচ্ছ জ্ঞান করে। এক মুসলিমের সবকিছু অন্য মুসলিমের জন্য হারাম: তার রক্ত, তার সম্পদ, তার সম্মান। আয়াতের ঠাট্টাকারীরা ছিল কাফির। হাদীসটি সেই একই সতর্কবাণী মুমিনদের দিকে ফেরায়, কারণ তুচ্ছ করার অভ্যাস থেকে তারাও নিরাপদ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Laugh That Empties",
          "bn": "যে হাসি ভেতরটা খালি করে"
        },
        "p": [
          {
            "en": "The verse is spoken to people in the Fire, and it describes what they did: disbelievers who mocked a party of believers. It licenses nothing against any living person or community, and gives no one a warrant to name today's mockers and place them in this scene. Its use for the reader is as a mirror. The mechanism it lays bare, contempt that occupies the heart until God is forgotten, does not wait for disbelief before it starts to work.",
            "bn": "আয়াতটি বলা হচ্ছে জাহান্নামবাসীদের উদ্দেশে, আর তা বর্ণনা করে তাদের কাজ: কিছু কাফির একদল মুমিনকে নিয়ে ঠাট্টা করত। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের ঠাট্টাকারীদের নাম ধরে এই দৃশ্যে বসিয়ে দেওয়ার অধিকারও কাউকে দেয় না। পাঠকের কাছে এর কাজ আয়নার। আয়াত যে প্রক্রিয়াটা খুলে দেখায়, অবজ্ঞা অন্তর দখল করে নেয় আর আল্লাহ ভুলে যাওয়া হয়, তা চালু হতে কুফরের অপেক্ষা করে না।"
          },
          {
            "en": "Mockery of the religious is a live temptation, and it seldom feels like a sin while it is happening. It arrives as a joke about someone's earnestness, a raised eyebrow at a long prayer, an impression of a pious relative, a clip passed on for a laugh. The commentators' reading suggests the cost lands first on the person laughing. Time spent on someone else's devotion is time taken from your own, and a dislike indulged leaves less room for the thought of God.",
            "bn": "দ্বীনদার মানুষকে নিয়ে ঠাট্টা আজও জীবন্ত এক প্রলোভন। আর ঠাট্টার মুহূর্তে কাজটা কদাচিৎ গুনাহ বলে মনে হয়। তা আসে কারও আন্তরিকতা নিয়ে রসিকতায়, লম্বা নামাজ দেখে ভুরু কোঁচকানোয়, কোনো পরহেজগার আত্মীয়ের নকল করায়, কিংবা হাসির জন্য কোনো ভিডিও এগিয়ে দেওয়ায়। তাফসীরকারদের ব্যাখ্যা ইঙ্গিত দেয়, ক্ষতিটা প্রথমে পড়ে যে হাসে তার উপরেই। অন্যের ইবাদত নিয়ে কাটানো সময় নিজের ইবাদতের সময় থেকেই কাটা যায়। আর প্রশ্রয় পাওয়া বিরাগ আল্লাহর চিন্তার জায়গা কমিয়ে দেয়।"
          },
          {
            "en": "The practical turn is simple. When I catch myself enjoying a laugh at someone's prayer, dress or simplicity, the verse asks what that laugh is doing to my own remembrance. Stay out of such talk, or turn it. Where I disagree with how someone practises, say so with respect, or let it be. And keep making the very prayer that was mocked: our Lord, we have believed, so forgive us and have mercy on us, and You are the best of the merciful.",
            "bn": "করণীয়টা সহজ। কারও নামাজ, পোশাক বা সরলতা নিয়ে হাসিতে নিজেকে মজা পেতে দেখলে আয়াতটি প্রশ্ন করে: এই হাসি আমার নিজের জিকিরের কী দশা করছে? এমন আলাপ থেকে দূরে থাকুন, নয়তো কথার মোড় ঘুরিয়ে দিন। কারও দ্বীন পালনের ধরন নিয়ে দ্বিমত থাকলে সম্মানের সঙ্গে বলুন, নয়তো ছেড়ে দিন। আর যে দোয়া নিয়ে ঠাট্টা হয়েছিল, সেটাই বলতে থাকুন: হে আমাদের রব, আমরা ঈমান এনেছি, আমাদের ক্ষমা করুন, আমাদের প্রতি রহম করুন, আপনিই শ্রেষ্ঠ দয়ালু।"
          }
        ]
      }
    ]
  },
  "23:111": {
    "sections": [
      {
        "h": {
          "en": "Today, the Verdict Falls",
          "bn": "আজ, ঘোষিত হলো রায়"
        },
        "p": [
          {
            "en": "The whole verse turns on one word: al-yawma, today. A moment earlier the disbelievers were pleading to be let out of the Fire, and God had answered them with the hardest of sentences, ikhsau fiha wa la tukallimun, remain despised in it and do not speak to Me. Ibn Kathir reads this as an order to abide humiliated and to ask nothing further, since no answer will come. Then, still inside the same scene, God turns away from them and toward the very people they had once mocked.",
            "bn": "গোটা আয়াত ঘোরে একটি শব্দকে ঘিরে, আল-ইয়াওমা, আজ। কিছুক্ষণ আগেই কাফিররা জাহান্নাম থেকে বেরোনোর আকুতি জানাচ্ছিল, আর আল্লাহ তাদের দিয়েছিলেন কঠিনতম জবাব, ইখসাউ ফীহা ওয়ালা তুকাল্লিমূন, ধিকৃত অবস্থায় এখানেই পড়ে থাক, আমার সঙ্গে কথা বল না। ইবন কাসীর এটিকে পড়েন এভাবে: লাঞ্ছিত হয়ে থাক আর কিছু চেয়ো না, কারণ কোনো জবাব আর আসবে না। তারপর, সেই একই দৃশ্যের ভেতরেই, আল্লাহ ওদের থেকে মুখ ফিরিয়ে তাকান সেই লোকদের দিকে, যাদের নিয়ে একদিন হাসাহাসি হয়েছিল।"
          },
          {
            "en": "The verb He uses is jazaytu, I have rewarded, in the past tense, as of something already done and beyond appeal. In the very breath that silences the mockers, the verdict for the mocked is read aloud. At-Tabari frames the address bluntly: I, He says to the idolaters kept forever in the Fire, have rewarded those you took in the world as objects of ridicule from among the people who believed in Me, the ones you used to laugh at. Their reward is announced to the mockers' faces.",
            "bn": "তিনি যে ক্রিয়াটি ব্যবহার করেন তা হলো জাযাইতু, আমি প্রতিদান দিয়েছি; অতীত কালে, যেন কাজটা আগেই সম্পন্ন, আর তার বিরুদ্ধে আপিলের কোনো সুযোগ নেই। যে নিঃশ্বাসে মশকরাকারীদের চুপ করিয়ে দেওয়া হয়, সেই নিঃশ্বাসেই মশকরার শিকার মানুষদের রায় পড়ে শোনানো হয়। তাবারী সম্বোধনটা খোলাখুলি তুলে ধরেন: চিরকাল জাহান্নামে বন্দি হে মুশরিকরা, দুনিয়ায় আমার প্রতি ঈমান আনা যে মানুষদের তোমরা ঠাট্টার পাত্র বানিয়েছিলে, যাদের নিয়ে তোমরা হাসতে, আজ আমি তাদের প্রতিদান দিয়েছি। তাদের এই পুরস্কারের ঘোষণা হয় মশকরাকারীদের মুখের ওপরেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Rewarded For the Ridicule",
          "bn": "ঠাট্টার বদলেই পুরস্কার"
        },
        "p": [
          {
            "en": "The grammar carries the point. Bima sabaru: the little word bi- here is the ba of cause, so the verse reads rewarded because they were patient. At-Tabari spells out patient in what: bima sabaru ala ma kanu yalqawn min adha sukhriyatikum wa dahikikum minhum, for their patience over the harm they used to meet from your mockery and your laughing at them. The thing that looked like pure loss, being the room's joke, is named as the very reason the reward is owed.",
            "bn": "কথাটা ব্যাকরণই বহন করে। বিমা সাবারূ: এখানে ছোট্ট শব্দ বি- হলো কারণ বোঝানোর বা, তাই আয়াতের অর্থ দাঁড়ায় প্রতিদান দিলাম কারণ তারা ধৈর্য ধরেছিল। কীসের উপর ধৈর্য, তাবারী তা খুলে বলেন: বিমা সাবারূ আলা মা কানূ ইয়ালকাওন মিন আযা সুখরিয়াতিকুম, তোমাদের ঠাট্টা আর হাসাহাসি থেকে যে কষ্ট তারা পেত, তার উপর ধৈর্যের কারণে। যা দেখতে ছিল নিছক ক্ষতি, মজলিসের হাসির খোরাক হওয়া, তাকেই এখানে পুরস্কার পাওনা হওয়ার কারণ বলা হচ্ছে।"
          },
          {
            "en": "Ibn Kathir, on the same verse, gives the reward its address in one clause: for the harm and mockery that you inflicted on them. Al-Baghawi says the same, that they were patient ala adhakum wa istihzaikum fi d-dunya, over your harm and your ridicule in the world. None of these readers treats the mockery as a side detail. It is the trial that was borne, and bearing it well is the deed the Day pays out for. What the mockers spent their scorn on turns out to have been an investment the mocked were making.",
            "bn": "একই আয়াতে ইবন কাসীর পুরস্কারটা কীসের বিনিময়ে, তা এক বাক্যেই বলে দেন: তোমরা তাদের যে কষ্ট আর মশকরা করেছিলে, তার বদলে। বাগাভীও একই কথা বলেন, তারা ধৈর্য ধরেছিল আলা আযাকুম ওয়াসতিহযাইকুম ফিদ্দুনিয়া, দুনিয়ায় তোমাদের দেওয়া কষ্ট আর ঠাট্টার উপর। এই তাফসীরকারদের কেউই মশকরাটাকে গৌণ বিষয় ধরেন না। এটাই ছিল বয়ে নেওয়া পরীক্ষা, আর তা ভালোভাবে বয়ে নেওয়াই সেই আমল, যার দাম সেই দিন চুকিয়ে দেওয়া হয়। মশকরাকারীরা যার উপর নিজেদের অবজ্ঞা ঢেলেছিল, দেখা গেল মজলুমরা সেখানেই জমা রাখছিল নিজেদের সঞ্চয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Patience of Two Kinds",
          "bn": "দুই ধারার ধৈর্য"
        },
        "p": [
          {
            "en": "Read more closely, the patience being rewarded has two faces. Al-Qurtubi gives both: sabaru ala adhakum wa sabaru ala taati, they were patient over your harm and patient in keeping to My obedience. The first is the patience of being wronged; the second is the patience of holding a hard course when no one is applauding. The Muyassar joins the same pair, saying the reward comes bi-sababi sabrihim ala l-adha wa taatillah, because of their patience over the harm and in obeying God.",
            "bn": "আরও কাছ থেকে দেখলে, যে ধৈর্যের প্রতিদান দেওয়া হচ্ছে তার দুই চেহারা। কুরতুবী দুটোই তুলে ধরেন: সাবারূ আলা আযাকুম ওয়া সাবারূ আলা তাআতী, তারা ধৈর্য ধরেছিল তোমাদের কষ্টের উপর, আবার ধৈর্য ধরেছিল আমার আনুগত্যে অটল থেকে। প্রথমটা অন্যায় সয়ে যাওয়ার ধৈর্য; দ্বিতীয়টা হলো হাততালি না পেলেও কঠিন পথ ধরে রাখার ধৈর্য। মুয়াসসারও সেই একই জোড়া বাঁধে, বলে প্রতিদান আসে বিসাবাবি সাবরিহিম আলাল আযা ওয়া তাআতিল্লাহ, কষ্টের উপর আর আল্লাহর আনুগত্যে তাদের ধৈর্যের কারণে।"
          },
          {
            "en": "As-Sa'di keeps both and adds a direction to them: they were patient ala taati wa ala adhakum hatta wasalu ilayya, in My obedience and over your harm, until they reached Me. That last clause turns the endurance into a road rather than a mere burden. The harm did not just happen to them; it was the terrain they crossed to arrive where the verse now finds them, at the reward. Patience, on this reading, is not gritting the teeth and waiting. It is the walking itself.",
            "bn": "সা'দী দুটোই রাখেন, সঙ্গে জুড়ে দেন একটা গন্তব্য: তারা ধৈর্য ধরেছিল আলা তাআতী ওয়া আলা আযাকুম হাত্তা ওয়াসালূ ইলাইয়া, আমার আনুগত্যে আর তোমাদের কষ্টের উপর, যতক্ষণ না তারা আমার কাছে পৌঁছল। শেষ কথাটা ধৈর্যকে নিছক বোঝা থেকে বদলে দেয় একটা পথে। কষ্টটা শুধু তাদের উপর ঘটে যায়নি; ওটাই ছিল সেই মাটি, যা পেরিয়ে তারা এসে পৌঁছেছে সেখানে, যেখানে আয়াত এখন তাদের খুঁজে পায়, পুরস্কারের কাছে। এই পাঠে ধৈর্য মানে দাঁতে দাঁত চেপে অপেক্ষা করা নয়। ধৈর্য মানে হেঁটে চলাটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Who the Winners Are",
          "bn": "প্রকৃত বিজয়ী কারা"
        },
        "p": [
          {
            "en": "Then the payout is named: annahum humu l-faizun, that they are the attainers. The pronoun hum, they, sits in the sentence where it is not grammatically needed, and Arabic adds it only to restrict: they, and not the others, are the winners. The scene has just shown two groups. The powerful, who seemed to be winning, are silenced in the Fire. The mocked, who seemed to be losing, are the faizun. The verse quietly corrects the scoreboard everyone in the world had been reading.",
            "bn": "তারপর প্রতিদানটার নাম বলা হয়: আন্নাহুম হুমুল ফাইযূন, তারাই সফলকাম। বাক্যে হুম, অর্থাৎ তারা, শব্দটি এমন জায়গায় বসেছে যেখানে ব্যাকরণের দিক থেকে এর দরকার ছিল না; আরবিতে এভাবে শব্দটি যোগ হয় কেবল সীমা টানতে: তারাই বিজয়ী, অন্যরা নয়। দৃশ্যটি এইমাত্র দুটি দল দেখাল। ক্ষমতাবানরা, যাদের জয়ী মনে হচ্ছিল, জাহান্নামে নির্বাক। আর যাদের নিয়ে ঠাট্টা হতো, যাদের পরাজিত মনে হচ্ছিল, তারাই ফাইযূন। দুনিয়ার সবাই যে হিসাবে জয়-পরাজয় মাপছিল, আয়াত নীরবে তা শুধরে দেয়।"
          },
          {
            "en": "What does the winning consist of? Ibn Kathir answers on this verse: jaaltuhum humu l-faizin bi-s-saada wa-s-salama wa-l-janna, an-najina min an-nar, I made them the winners, with felicity and safety and the Garden, saved from the Fire. At-Tabari widens it: they win an-naim ad-daim wa-l-karama al-baqiya abadan, the bliss that does not end and the honour that stays forever. The Muyassar keeps it plain, al-fawz bi-l-janna, the triumph of the Garden. It is not a narrow escape; it is everything, and it does not run out.",
            "bn": "এই জেতাটা কী দিয়ে গড়া? এই আয়াতে ইবন কাসীর জবাব দেন: জাআলতুহুম হুমুল ফাইযীন বিসসাআদা ওয়াসসালামা ওয়াল জান্না, আন্নাজীনা মিনান নার, আমি তাদের বানিয়েছি বিজয়ী, সৌভাগ্য, নিরাপত্তা আর জান্নাত দিয়ে, জাহান্নাম থেকে মুক্ত করে। তাবারী পরিসরটা আরও বাড়ান: তারা পায় আন-নাঈম আদ-দাইম ওয়াল কারামা আল-বাকিয়া আবাদান, যে সুখ ফুরায় না আর যে সম্মান চিরকাল থাকে। মুয়াসসার সাদামাটা রাখেন, আল-ফাওয বিল জান্না, জান্নাতের জয়। এটা কোনোমতে বেঁচে যাওয়া নয়; এটা সবকিছু, আর এ কখনো ফুরায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Praise, or a Prize",
          "bn": "প্রশংসা, না কি পুরস্কার"
        },
        "p": [
          {
            "en": "The reciters read the last clause in two ways, and the difference is worth hearing rather than settling. Al-Qurtubi and al-Baghawi report that Hamza and al-Kisa'i read innahum, with a kasra, as a fresh sentence: God breaks off and begins a new line of praise, Indeed, it is they who are the winners. On this reading the clause stands on its own, a declaration made about the believers for its own sake, not tied by grammar to what came before.",
            "bn": "কারীগণ শেষ বাক্যটি দুই ভাবে পড়েন, আর এই পার্থক্যটা মীমাংসা করার চেয়ে শোনাটাই বেশি দামি। কুরতুবী ও বাগাভী জানান, হামযা আর কিসাঈ পড়েন ইন্নাহুম, কাসরা দিয়ে, নতুন এক বাক্য হিসেবে: আল্লাহ থেমে গিয়ে শুরু করেন প্রশংসার নতুন এক পঙ্‌ক্তি, নিশ্চয় তারাই বিজয়ী। এই পাঠে বাক্যটি দাঁড়ায় নিজের পায়ে, মুমিনদের নিয়ে নিজের খাতিরেই বলা এক ঘোষণা, ব্যাকরণে আগের কথার সঙ্গে বাঁধা নয়।"
          },
          {
            "en": "The others read annahum, with a fatha, and then, as al-Baghawi puts it, the clause sits fi mawdii l-mafuli th-thani, in the place of a second object: I rewarded them, for their patience, with this, that they are the winners. Here the winning is the reward itself, the content of what was given. At-Tabari weighs the two and leans to the kasra reading, since jazaytu already governs the pronoun them and need not also govern anna. He keeps both on the page; the verse gains from being read both as a prize handed over and as a praise pronounced.",
            "bn": "অন্যরা পড়েন আন্নাহুম, ফাতহা দিয়ে, আর তখন, বাগাভীর ভাষায়, বাক্যটি বসে ফী মাওদিইল মাফঊলিছ ছানী, দ্বিতীয় কর্মের জায়গায়: আমি তাদের ধৈর্যের বদলে দিয়েছি এটাই, যে তারাই বিজয়ী। এখানে বিজয়ী হওয়াটাই পুরস্কার, যা দেওয়া হলো তার বিষয়বস্তু। তাবারী দুটো ওজন করে ঝোঁকেন কাসরা পাঠের দিকে, কারণ জাযাইতু ক্রিয়াটি আগেই তাদের সর্বনামকে চালিত করছে, তার উপর আবার আন্না-কেও চালাতে হয় না। তিনি দুটোকেই পাতায় রাখেন; আয়াত সমৃদ্ধ হয় দুই ভাবেই পড়লে, হাতে তুলে দেওয়া পুরস্কার হিসেবে, আবার উচ্চারিত প্রশংসা হিসেবেও।"
          }
        ]
      },
      {
        "h": {
          "en": "The Laughter Reversed",
          "bn": "উল্টে গেল হাসি"
        },
        "p": [
          {
            "en": "Both al-Qurtubi and as-Sa'di hear this verse answering the close of Surah al-Muttaffifin. There God says fa-l-yawma lladhina amanu mina l-kuffari yadhakun, so today it is the believers who laugh at the disbelievers (83:34). The mockery of 23:110, where the powerful used to laugh at the believers, is not merely forgotten on the Day; it is turned around and returned. The same word, laughter, changes hands. Today belongs to the ones who were the joke.",
            "bn": "কুরতুবী ও সা'দী দুজনেই শোনেন, এই আয়াত জবাব দিচ্ছে সূরা মুতাফফিফীনের শেষ অংশকে। সেখানে আল্লাহ বলেন ফাল-ইয়াওমাল্লাযীনা আমানূ মিনাল কুফফারি ইয়াদহাকূন, তাই আজ মুমিনরাই হাসে কাফিরদের নিয়ে (৮৩:৩৪)। ২৩:১১০-এ ক্ষমতাবানরা যে মুমিনদের নিয়ে হাসত, সেই মশকরা সেই দিনে শুধু ভুলে যাওয়া হয় না; তা ঘুরিয়ে ফিরিয়ে দেওয়া হয়। একই শব্দ, হাসি, হাতবদল হয়। আজকের দিনটা তাদের, যারা ছিল হাসির খোরাক।"
          },
          {
            "en": "Ibn Kathir points to the same sura from the other end. In 83:29 and 83:30, He says, the criminals used to laugh at the believers and wink at one another as they passed them by. Set beside our verse, the two passages form the two ends of one arc: the sneer thrown in the world, and the reward read out on the Day. Nothing of the ridicule is lost in between. It is weighed, and it comes back inverted, as honour for the very people it was aimed at.",
            "bn": "ইবন কাসীর একই সূরার অন্য প্রান্তের দিকে ইঙ্গিত করেন। ৮৩:২৯ ও ৮৩:৩০-এ আল্লাহ বলেন, অপরাধীরা মুমিনদের নিয়ে হাসত, আর তাদের পাশ দিয়ে যাওয়ার সময় একে অপরকে চোখ টিপত। আমাদের আয়াতের পাশে রাখলে দুটি অংশ মিলে একই বাঁকের দুই প্রান্ত হয়ে যায়: দুনিয়ায় ছুড়ে দেওয়া বিদ্রূপ, আর সেই দিনে পড়ে শোনানো পুরস্কার। মাঝখানে ঠাট্টার কিছুই হারায় না। তা ওজন করা হয়, আর উল্টে গিয়ে ফিরে আসে, যাদের দিকে ছোড়া হয়েছিল, তাদেরই সম্মান হয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Shade for the Steadfast",
          "bn": "অবিচলদের জন্য ছায়া"
        },
        "p": [
          {
            "en": "None of the commentators read for this verse attaches a particular hadith to it; the reward here is drawn from the verse itself and its parallel at the close of al-Muttaffifin. But the shape of it, God honouring on the Day those who held to Him quietly and bore what that holding cost, is carried by a sound report of the Prophet. It is worth setting beside the verse for its theme, and not as a comment on the words.",
            "bn": "এই আয়াতের জন্য পড়া তাফসীরকারদের কেউ এখানে নির্দিষ্ট কোনো হাদিস জোড়েন না; পুরস্কারের কথাটা আসে আয়াত থেকেই আর মুতাফফিফীনের শেষে থাকা তার সমান্তরাল অংশ থেকে। তবে এর যে গড়ন, চুপচাপ আল্লাহকে আঁকড়ে থাকা আর তার মূল্য বয়ে নেওয়া মানুষদের সেই দিনে আল্লাহর সম্মানিত করা, তা নবী ﷺ-এর এক সহীহ হাদিসে ধরা আছে। বিষয়ের খাতিরে একে আয়াতের পাশে রাখা যায়, শব্দের ব্যাখ্যা হিসেবে নয়।"
          },
          {
            "en": "The wording, from Sahih al-Bukhari and narrated by Abu Hurayra (RA), lists seven kinds of people whom Allah will shade in His shade on a Day when there is no shade but His: a just ruler; a youth who grew up in the worship of his Lord; a man whose heart is tied to the mosques; two who love each other for Allah's sake, meeting upon that and parting upon that; and a man called by a woman of rank and beauty who answers, I fear Allah.",
            "bn": "বুখারীর সহীহ থেকে নেওয়া, আবু হুরাইরা (রাঃ) বর্ণিত এই বাণীতে সাত শ্রেণির মানুষের কথা আছে, যাদের আল্লাহ তাঁর ছায়ায় ছায়া দেবেন সেই দিনে, যেদিন তাঁর ছায়া ছাড়া আর কোনো ছায়া থাকবে না: ন্যায়পরায়ণ শাসক; রবের ইবাদতে বেড়ে ওঠা যুবক; মসজিদের সঙ্গে যার হৃদয় বাঁধা থাকে; আল্লাহর জন্য পরস্পরকে ভালোবাসে এমন দুজন, যারা তাঁর জন্যই মিলিত হয় আর তাঁর জন্যই আলাদা হয়; আর সেই মানুষ, যাকে সম্ভ্রান্ত ও সুন্দরী কোনো নারী ডাকে, অথচ সে বলে, আমি আল্লাহকে ভয় করি।"
          },
          {
            "en": "The list closes with a man who gives charity so secretly that his left hand does not know what his right spends, and a man who remembers Allah in private until his eyes overflow. It is a sound report, recorded by al-Bukhari in his Sahih. And it should be marked for exactly what it is: a general narration about reward on the Day, not a hadith the commentators tie to 23:111. What it names is the inner steadfastness that this verse says the Day repays.",
            "bn": "তালিকা শেষ হয় সেই মানুষ দিয়ে, যে এত গোপনে দান করে যে তার বাঁ হাত জানে না ডান হাত কী খরচ করল, আর সেই মানুষ দিয়ে, যে নির্জনে আল্লাহর জিকির করে আর তার দুচোখ বেয়ে পানি ঝরে। বর্ণনাটি সহীহ; বুখারী তাঁর সহীহ গ্রন্থে এটি এনেছেন। তবে একে ঠিক যা, তা-ই বলে চিনিয়ে দেওয়া দরকার: এটি সেই দিনের পুরস্কার নিয়ে একটি সাধারণ বর্ণনা, তাফসীরকারেরা ২৩:১১১-এর সঙ্গে জুড়েছেন এমন কোনো হাদিস নয়। এতে যা ফুটে ওঠে তা হলো সেই ভেতরের অবিচলতা, যার প্রতিদান এই আয়াত অনুযায়ী সেই দিন দেওয়া হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom Not to Mock",
          "bn": "কাকে নিয়ে হাসবেন না"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws a warning out of the verse before he leaves it. If patience under mockery is what God rewards, then mockery itself, the ridicule of the weak and the poor, the belittling of them and the busying of oneself with them to no good end, is precisely what puts a person at a distance from God. He reads the verse as a caution to the strong: the laughter you find so cheap is being written down, and it is being written down against you, not against the ones you aim it at.",
            "bn": "আয়াত ছেড়ে যাওয়ার আগে কুরতুবী এ থেকে একটি সতর্কবাণী বের করেন। ঠাট্টার মুখে ধৈর্যেরই যদি আল্লাহ পুরস্কার দেন, তবে ঠাট্টা করাটাই মানুষকে আল্লাহ থেকে দূরে সরিয়ে দেয়। দুর্বল আর গরিবকে নিয়ে বিদ্রূপ করা, তাদের তুচ্ছ করা, অকারণে তাদের পেছনে লেগে থাকা, এসবই ঠিক সেই কাজ। তিনি আয়াতটিকে পড়েন ক্ষমতাবানদের জন্য হুঁশিয়ারি হিসেবে: যে হাসিকে আপনি এত সস্তা ভাবছেন, তা লিখে রাখা হচ্ছে, আর লেখা হচ্ছে আপনারই বিরুদ্ধে, যাদের দিকে তা ছুড়ছেন তাদের বিরুদ্ধে নয়।"
          },
          {
            "en": "It is worth saying plainly what this verse does and does not license. It describes what the disbelievers did, mocking a band of believers, and it states God's verdict on them; it authorises nothing against any living person or community. Its charge to the reader runs the other way: not to find someone to look down on, but to become the servant who is looked down on and holds fast. When your faith makes you the easy target in the room, this verse is the long reply, and it says, quietly and for good, that the last laugh was never theirs.",
            "bn": "সোজা কথায় বলা দরকার, এই আয়াত কীসের অনুমতি দেয় আর কীসের দেয় না। এটি বর্ণনা করে কাফিররা কী করেছিল, একদল মুমিনকে নিয়ে ঠাট্টা করেছিল, আর জানায় তাদের উপর আল্লাহর রায়; কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ কিছুরই অনুমতি দেয় না। পাঠকের প্রতি এর দায়িত্ব চলে উল্টো পথে: তুচ্ছ করার মতো কাউকে খুঁজে বের করা নয়, বরং সেই বান্দা হয়ে ওঠা, যাকে তুচ্ছ করা হয় অথচ সে অটল থাকে। ঈমান যখন আপনাকে মজলিসের সহজ নিশানা বানিয়ে দেয়, এই আয়াতই তার দীর্ঘ জবাব, আর তা চুপচাপ, চিরকালের মতো বলে দেয়, শেষ হাসিটা কখনো ওদের ছিল না।"
          }
        ]
      }
    ]
  },
  "23:112": {
    "sections": [
      {
        "h": {
          "en": "Seven Words to the Silenced",
          "bn": "চুপ করানো মানুষের প্রতি সাত শব্দ"
        },
        "p": [
          {
            "en": "Surah al-Mu'minun has just closed the case of the mockers. In 23:108 the people of the Fire are told to remain there despised and not to speak. In 23:109 to 23:111 they hear about the believers they used to laugh at, now rewarded for their patience and named the winners. Then comes a question of seven Arabic words: qala kam labithtum fi al-ardi 'adada sinin, He will say: how long did you remain on the earth, in number of years?",
            "bn": "সূরা আল-মুমিনূন এইমাত্র ঠাট্টাকারীদের মামলার নিষ্পত্তি করেছে। ২৩:১০৮ আয়াতে জাহান্নামবাসীদের বলা হয়েছে, লাঞ্ছিত হয়ে সেখানেই পড়ে থাকো, কোনো কথা বোলো না। ২৩:১০৯ থেকে ২৩:১১১ আয়াতে তারা শোনে সেই মুমিনদের কথা, যাদের নিয়ে তারা হাসত। ধৈর্যের প্রতিদান তাঁরা পেয়ে গেছেন, সফলকাম বলে ঘোষিতও হয়েছেন। এরপর আসে সাতটি শব্দের এক প্রশ্ন: কালা কাম লাবিসতুম ফিল আরদি আদাদা সিনীন। তিনি বলবেন, পৃথিবীতে তোমরা কত বছর ছিলে?"
          },
          {
            "en": "Kam asks for a quantity, and 'adada sinin, as a count of years, names the unit in which the answer is expected. The commentators gloss the verb with plainer words for staying: iqamah, residence, in Ibn Kathir's Arabic, which restates the question as how long was your residence in this world; makth, a stay, in at-Tabari; and baqitum, you remained, in the Muyassar. The Muyassar then adds a second question that the first carries inside it: and how much obedience to Allah did you waste there?",
            "bn": "কাম শব্দটি পরিমাণ জানতে চায়। আর আদাদা সিনীন, মানে বছরের গোনায়, বলে দেয় উত্তরটা কোন এককে আশা করা হচ্ছে। ক্রিয়াটির ব্যাখ্যায় তাফসীরকারেরা থাকার আরও সহজ শব্দ ব্যবহার করেন। ইবন কাসীরের আরবি তাফসীরে শব্দটি ইকামাহ, অর্থাৎ বসবাস। তিনি প্রশ্নটাকে নতুন করে বলেন: দুনিয়ায় তোমাদের বসবাস কতদিনের ছিল? তাবারীর ভাষায় শব্দটি মাকস, অর্থাৎ অবস্থান। মুয়াসসারে বাকীতুম, তোমরা রয়ে গিয়েছিলে। মুয়াসসার এরপর আরেকটি প্রশ্ন জুড়ে দেয়, যা প্রথম প্রশ্নের ভেতরেই লুকিয়ে ছিল: সেখানে আল্লাহর আনুগত্যের কতটুকু তোমরা নষ্ট করেছিলে?"
          },
          {
            "en": "Al-Qurtubi adds a note on the last word. Sinin, years, is read with its final nun carrying a fatha, as a regular masculine plural, though some Arabs, he says, give the nun a kasra and a tanwin. The grammar is small, and the point it serves is not. The question asks for its answer in years, the unit by which people measure a life, and the reply in the next verse will not manage even one of them. Seven words are enough to make a lifetime answer for itself.",
            "bn": "শেষ শব্দটি নিয়ে কুরতুবী একটি টীকা যোগ করেন। সিনীন, মানে বছরগুলো, পড়া হয় শেষের নূনে যবর দিয়ে, নিয়মিত পুংলিঙ্গ বহুবচন হিসেবে। তবে তিনি বলেন, কিছু আরব নূনে যের আর তানউইন দিয়েও পড়ে। ব্যাকরণের কথাটা ছোট, কিন্তু যে কথার সেবা করে তা ছোট নয়। প্রশ্নটা উত্তর চায় বছরে, যে এককে মানুষ তার জীবন মাপে। অথচ পরের আয়াতের উত্তরে একটা বছরও উঠে আসবে না। একটা গোটা জীবনকে জবাবদিহির সামনে দাঁড় করাতে সাতটি শব্দই যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Qala, or Qul",
          "bn": "কালা, নাকি কুল"
        },
        "p": [
          {
            "en": "At-Tabari opens with a difference among the readers, here and in the reply of 23:114. The general readers of Medina and Basra, with some of Kufa, read qala, he said, as a report: Allah said to these wretched people of the Fire, while they are in the Fire, how long did you remain? The general readers of Kufa read qul, say, as a command, as if He told them: say, how long did you remain? Those who chose it did so, he explains, because their copies wrote qul without an alif.",
            "bn": "তাবারী শুরু করেন কারীদের মতভেদ দিয়ে, এ আয়াতে এবং ২৩:১১৪ আয়াতের জবাবেও। মদীনা ও বসরার সাধারণ কারীরা, আর কুফার কেউ কেউ পড়েছেন কালা, মানে তিনি বললেন, সংবাদ হিসেবে। অর্থাৎ আল্লাহ জাহান্নামের এই হতভাগাদের বললেন, তারা যখন জাহান্নামেই আছে: তোমরা কত দিন ছিলে? কুফার সাধারণ কারীরা পড়েছেন কুল, মানে বলো, আদেশ হিসেবে। যেন তিনি তাদের বলছেন, বলো তো, তোমরা কত দিন ছিলে? তাবারী জানান, যাঁরা এ পাঠ বেছে নিয়েছেন তাঁদের কারণ ছিল এই যে, তাঁদের মুসহাফে কুল লেখা আলিফ ছাড়া।"
          },
          {
            "en": "Al-Baghawi names the readers. Hamza and al-Kisa'i read qul, as a command, meaning: say, O you disbelievers, with the singular form used for a group because the sense is clear, or else addressed to each one of them. The Qur'an reader Ibn Kathir read qul in this verse and qala in 23:114, because the second is an answer. The rest read qala in both. Al-Qurtubi, under 23:113, names the same three readers for qul.",
            "bn": "বাগাভী কারীদের নাম বলেন। হামযা ও কিসাঈ পড়েছেন কুল, আদেশ হিসেবে। অর্থ: হে কাফিররা, বলো। দলকে বোঝাতে একবচনের রূপ এসেছে, কারণ অর্থটা স্পষ্ট। আবার এমনও হতে পারে যে, তাদের প্রত্যেককে আলাদা করে বলা হচ্ছে। কুরআনের কারী ইবন কাসীর এ আয়াতে পড়েছেন কুল, আর ২৩:১১৪ আয়াতে কালা, কারণ দ্বিতীয়টি একটি জবাব। বাকিরা দুই জায়গাতেই পড়েছেন কালা। কুরতুবীও ২৩:১১৩ আয়াতের আলোচনায় কুল পাঠের জন্য এই তিনজন কারীর নাম নেন।"
          },
          {
            "en": "Al-Qurtubi finds three possible senses in qul: say, with the plural meant; a command to the angel to ask them, on the Day of Resurrection, how long they had stayed in the world; or say, O disbeliever. At-Tabari prefers qala. Had it been a command, he argues, qulu in the plural would fit better, since the address before and after runs to the people of the Fire as a group, though he allows the singular; and every reader reads it singular. So he reads: Allah said, how many years did you remain in the world?",
            "bn": "কুল পাঠে কুরতুবী তিনটি সম্ভাব্য অর্থ দেখেন। এক, তোমরা বলো, একবচনে বহুবচন বোঝানো। দুই, ফেরেশতাকে আদেশ, যেন পুনরুত্থানের দিন তিনি তাদের জিজ্ঞেস করেন দুনিয়ায় তারা কত দিন ছিল। তিন, হে কাফির, বলো। তাবারী কালা পাঠটিকেই অগ্রাধিকার দেন। তাঁর যুক্তি, আদেশ হলে বহুবচনের কূলূ বেশি মানাত। কারণ আগে ও পরে সম্বোধন চলছে জাহান্নামবাসীদের গোটা দলের প্রতি। একবচনও অবশ্য তিনি অচল বলেন না। অথচ সব কারীই একবচনে পড়েছেন। তাই তাঁর পাঠে অর্থ দাঁড়ায়: আল্লাহ বললেন, দুনিয়ায় তোমরা কত বছর ছিলে?"
          }
        ]
      },
      {
        "h": {
          "en": "Asked Where, and by Whom",
          "bn": "প্রশ্ন কোথায়, কার মুখে"
        },
        "p": [
          {
            "en": "The commentators place the question in different settings. At-Tabari, as quoted, has Allah put it to the wretched people of the Fire while they are already in the Fire. Al-Qurtubi gives two settings without choosing between them: the question is put to the idolaters either on the open plains of the Resurrection or in the Fire itself. Al-Baghawi sets it on the Day of Raising: Allah said to the disbelievers, on the day they are raised, how long did you remain?",
            "bn": "প্রশ্নটা কোথায় করা হচ্ছে, তাফসীরকারেরা তা ভিন্ন ভিন্ন জায়গায় দেখেন। আগেই দেখা গেছে, তাবারীর মতে আল্লাহ এ প্রশ্ন করছেন জাহান্নামের হতভাগাদের, যখন তারা জাহান্নামের ভেতরেই। কুরতুবী দুটি জায়গার কথা বলেন, কোনোটিকে বেছে নেন না। প্রশ্নটা মুশরিকদের করা হবে হয় কিয়ামতের খোলা ময়দানে, নয়তো জাহান্নামের ভেতরে। বাগাভী একে রাখেন পুনরুত্থানের দিনে: যেদিন তাদের ওঠানো হবে, সেদিন আল্লাহ কাফিরদের বললেন, তোমরা কত দিন ছিলে?"
          },
          {
            "en": "Who voices the words is also read two ways. On the reading qala, al-Qurtubi allows that Allah said it to them, or that the angels said it. Under the command reading, as seen, one of his three senses makes it an order to the angel to ask. None of these differences changes what is asked. Whatever the place and whoever speaks, the question reaches people whose time for deeds is over, and it asks them to account for that time in years.",
            "bn": "কথাগুলো কার মুখে, সেটাও দুইভাবে বোঝা হয়েছে। কালা পাঠ ধরলে কুরতুবী দুটোই সম্ভব বলেন: আল্লাহ নিজে তাদের বললেন, কিংবা ফেরেশতারা বললেন। আর আদেশের পাঠে, আগেই দেখা গেছে, তাঁর তিনটি অর্থের একটি হলো ফেরেশতাকে জিজ্ঞেস করার নির্দেশ। এসব মতভেদে প্রশ্নের বিষয় বদলায় না। জায়গা যেটাই হোক, বক্তা যিনিই হোন, প্রশ্নটা পৌঁছায় এমন মানুষের কাছে, যাদের আমলের সময় ফুরিয়ে গেছে। আর প্রশ্নটা সেই সময়ের হিসাব চায় বছরে গুনে।"
          }
        ]
      },
      {
        "h": {
          "en": "In the World, or the Grave",
          "bn": "দুনিয়ায়, নাকি কবরে"
        },
        "p": [
          {
            "en": "The phrase that carries the weight is fi al-ard, on the earth, and here the commentators divide. Al-Qurtubi records two views, each introduced with it is said: one, that it means in the graves; the other, that the question is about the length of their life in this world. Ibn Kathir, at-Tabari and the Muyassar all gloss the earth as al-dunya, this world, and ask only about the life lived there. Al-Baghawi joins the two: on the earth means in the world and in the graves.",
            "bn": "আয়াতের ভার বহন করছে ফিল আরদ, মানে পৃথিবীতে, শব্দ দুটি। এখানেই তাফসীরকারেরা দুই ভাগ হন। কুরতুবী দুটি মত উল্লেখ করেন, দুটোই 'বলা হয়' দিয়ে। একটি মত হলো, এর অর্থ কবরে। অন্যটি হলো, প্রশ্নটা দুনিয়ায় তাদের জীবনের দৈর্ঘ্য নিয়ে। ইবন কাসীর, তাবারী ও মুয়াসসার তিনজনই পৃথিবী বলতে বোঝেন আদ-দুনিয়া, এই জগৎ। তাঁদের প্রশ্ন শুধু সেখানে কাটানো জীবন নিয়ে। বাগাভী দুটোকে এক করেন: পৃথিবীতে মানে দুনিয়ায় এবং কবরে।"
          },
          {
            "en": "The same split runs into the reply that follows in 23:114, you stayed only a little. Al-Qurtubi gives two reasons for little: the stay in the graves, however long, had an end; or it is little beside their stay in the Fire, which has none. Al-Baghawi says a person's stay in the world, however long, is little beside what he will stay in the Hereafter, because the stay in the world and in the grave both come to an end. On either reading the measure is the same: a span with an end, set against one without.",
            "bn": "এই একই বিভাজন গড়িয়ে যায় ২৩:১১৪ আয়াতের পরের জবাবে: তোমরা তো অল্প সময়ই ছিলে। অল্প কেন, কুরতুবী তার দুটি কারণ দেন। কবরের অবস্থান যত দীর্ঘই হোক, তার শেষ ছিল। অথবা জাহান্নামে তাদের থাকার পাশে তা অল্প, কারণ সেখানে থাকার কোনো শেষ নেই। বাগাভী বলেন, দুনিয়ায় মানুষ যত দিনই থাকুক, আখিরাতে তার থাকার পাশে তা সামান্য। কারণ দুনিয়া ও কবর দুই জায়গার থাকাই একদিন ফুরায়। যে অর্থই ধরা হোক, মাপকাঠি একই: যে সময়ের শেষ আছে, তাকে রাখা হচ্ছে শেষহীন সময়ের পাশে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question That Reproaches",
          "bn": "জানতে নয়, তিরস্কার করতে"
        },
        "p": [
          {
            "en": "Allah, who asks, already knows the answer, so the commentators ask why the question is put at all. As-Sa'di answers in his first words: He says it to them by way of blame, and to show that they were foolish of mind. In this brief span, he says, they earned every evil that brought them to His anger and His punishment, and they did not earn the good the believers earned, which brought those believers to lasting happiness and the pleasure of their Lord.",
            "bn": "যিনি জিজ্ঞেস করছেন, উত্তর তাঁর জানা। তাহলে প্রশ্নটা কেন? তাফসীরকারেরা এ প্রশ্নও তোলেন। সা'দী শুরুতেই জবাব দেন: আল্লাহ তাদের এ কথা বলছেন তিরস্কার করে, আর এটা দেখাতে যে তারা ছিল নির্বোধ। তাঁর ব্যাখ্যা, এই অল্প সময়ের মধ্যে তারা এমন সব মন্দ কামিয়েছে, যা তাদের আল্লাহর ক্রোধ আর শাস্তি পর্যন্ত পৌঁছে দিয়েছে। আর মুমিনেরা যে কল্যাণ কামিয়েছিলেন, তার কিছুই তারা কামায়নি। সেই কল্যাণই মুমিনদের পৌঁছে দিয়েছে চিরস্থায়ী সৌভাগ্য আর রবের সন্তুষ্টিতে।"
          },
          {
            "en": "Ibn Kathir's Arabic names a purpose that sits beside the blame. Allah says it, he writes, to alert them to what they wasted in their short life in the world: obedience to Him and the worship of Him alone. Had they been patient through the short span of the world, he adds, they would have won as His friends, the God-fearing, won. His abridged English carries the same lines, and the Muyassar, as seen, folds the waste into the question itself.",
            "bn": "ইবন কাসীরের আরবি তাফসীর তিরস্কারের পাশে আরেকটি উদ্দেশ্যের কথা বলে। তিনি লেখেন, আল্লাহ এ কথা বলছেন তাদের সজাগ করতে, দুনিয়ার ছোট্ট জীবনে তারা কী হারিয়েছে: তাঁর আনুগত্য আর একমাত্র তাঁরই ইবাদত। তিনি যোগ করেন, দুনিয়ার এই অল্প সময়ে তারা যদি ধৈর্য ধরত, তবে সফল হতো, যেমন সফল হয়েছেন আল্লাহর মুত্তাকী বন্ধুরা। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণেও একই কথা আছে। আর মুয়াসসার, আগেই দেখা গেছে, এই হারানোর কথাটা প্রশ্নের ভেতরেই ঢুকিয়ে দিয়েছে।"
          },
          {
            "en": "Ibn Kathir's wording points back one verse. In 23:111 the mocked believers are rewarded bima sabaru, for their patience, and named al-fa'izun, the winners. His Arabic gloss uses the same two roots, patience and winning, for what the questioned could have had. So the question of 23:112 is the other face of the verdict before it. The short years that were enough for one group to be patient and win were the same short years in which the other group laughed.",
            "bn": "ইবন কাসীরের শব্দচয়ন এক আয়াত পেছনে ইঙ্গিত করে। ২৩:১১১ আয়াতে ঠাট্টার শিকার মুমিনদের পুরস্কৃত করা হয়েছে বিমা সাবারূ, অর্থাৎ তাঁদের ধৈর্যের কারণে। আর তাঁদের বলা হয়েছে আল-ফাইযূন, সফলকাম। প্রশ্নের মুখে থাকা লোকেরা কী পেতে পারত, তা বোঝাতে ইবন কাসীরের আরবি ব্যাখ্যা ঠিক এই দুটি মূল ধাতুই ব্যবহার করে: ধৈর্য আর সাফল্য। তাই ২৩:১১২ আয়াতের প্রশ্নটা আগের আয়াতের রায়েরই অন্য পিঠ। যে অল্প কয়েকটা বছর এক দলের জন্য ধৈর্য ধরে সফল হতে যথেষ্ট ছিল, অন্য দল সেই একই বছরগুলো কাটিয়েছে হাসি-ঠাট্টায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Lifetime Folded Into a Day",
          "bn": "এক দিনে গুটিয়ে আসা জীবন"
        },
        "p": [
          {
            "en": "The reply in 23:113 is a day or part of a day, and at-Tabari explains it in the same passage as the question. The wretched forgot, because of the vastness of the affliction and punishment they were in, how long they had stayed in the world. Their stay shrank in their reckoning under the vengeance that had come upon them, until they thought they had stayed only a day or part of one. And perhaps, he adds, some of them had stayed there a long time, many years.",
            "bn": "২৩:১১৩ আয়াতে উত্তর আসে: একদিন, কিংবা দিনের কিছু অংশ। প্রশ্নের আলোচনাতেই তাবারী এ উত্তরের ব্যাখ্যা দেন। যে বিপদ আর শাস্তির মধ্যে হতভাগারা পড়েছিল, তার ভয়াবহতায় তারা ভুলে গিয়েছিল দুনিয়ায় কত দিন ছিল। তাদের ওপর নেমে আসা আল্লাহর শাস্তির চাপে সেই অবস্থান তাদের হিসাবে ছোট হয়ে এল। শেষে তারা ভাবল, একটা দিন বা তার কিছু অংশই বুঝি ছিল। তাবারী যোগ করেন, অথচ তাদের কেউ কেউ হয়তো সেখানে দীর্ঘ সময়, বহু বছর কাটিয়েছিল।"
          },
          {
            "en": "Al-Qurtubi, under 23:113, gives more than one account of the forgetting. The severity of the punishment made them forget how long they had stayed in the graves. Or, it is said, the punishment was lifted from them between the two blasts of the Horn, and they forgot what they had suffered in their graves; he relays from Ibn Abbas an explanation tied to the same interval. Or they judged their stay in the world and the grave short beside what now faced them. As-Sa'di hears in the reply a sense of shortness but no figure, from people consumed by a stupefying punishment.",
            "bn": "ভুলে যাওয়ার ব্যাখ্যায় কুরতুবী ২৩:১১৩ আয়াতে একাধিক কথা বলেন। শাস্তির কঠোরতা তাদের ভুলিয়ে দিয়েছিল কবরে তারা কত দিন ছিল। অথবা, বলা হয়, শিঙ্গার দুই ফুঁকের মাঝে তাদের শাস্তি তুলে নেওয়া হয়েছিল, ফলে কবরে যা ভোগ করেছিল তা তারা ভুলে গেছে। দুই ফুঁকের মাঝের এই সময়টা নিয়ে ইবন আব্বাস (রাঃ)-এর একটি ব্যাখ্যাও তিনি আনেন। অথবা, সামনে যা অপেক্ষা করছে তার তুলনায় দুনিয়া ও কবরের অবস্থানকে তারা ছোট মনে করেছে। সা'দী এ উত্তরে স্বল্পতার অনুভূতি শোনেন, কিন্তু কোনো সংখ্যা নয়। কারণ যারা বলছে, তারা দিশেহারা করা শাস্তিতে ডুবে আছে।"
          },
          {
            "en": "That is why they add: ask those who count. Mujahid, in at-Tabari's reports, said the counters are the angels; Qatada said they are the reckoners, those who keep accounts. At-Tabari keeps the word as wide as the verse: those who count months and years, who may be angels or may be people, since no proof settles which. The Qur'an returns to this shrinking of a lifetime in other passages, among them 20:103 and 20:104, 30:55 and 79:46.",
            "bn": "তাই তারা যোগ করে: যারা গোনে, তাদের জিজ্ঞেস করুন। তাবারীর বর্ণনায় মুজাহিদ বলেছেন, এই গণনাকারীরা ফেরেশতা। কাতাদা বলেছেন, তারা হিসাবরক্ষক, যারা হিসাব রাখে। তাবারী শব্দটিকে আয়াতের মতোই খোলা রাখেন: যারা মাস আর বছর গোনে। তারা ফেরেশতাও হতে পারে, মানুষও হতে পারে, কারণ কোনটা ঠিক, তা মীমাংসা করার মতো কোনো প্রমাণ নেই। গোটা জীবনের এভাবে ছোট হয়ে আসার কথা কুরআন অন্য জায়গাতেও বলেছে। তার মধ্যে আছে ২০:১০৩ ও ২০:১০৪, ৩০:৫৫ এবং ৭৯:৪৬।"
          }
        ]
      },
      {
        "h": {
          "en": "No Report Fixed to the Verse",
          "bn": "আয়াতের সঙ্গে বাঁধা কোনো বর্ণনা নেই"
        },
        "p": [
          {
            "en": "None of the tafsirs fetched for this verse attaches a sound hadith to it. Ibn Kathir, on 23:114, relays through Ibn Abi Hatim a sermon report raised to the Prophet ﷺ about this exchange of question and answer. No grading for it appears in the text fetched, so it is mentioned here only, and nothing in this article is built on it. Al-Qurtubi's report from Ibn Abbas, noted above, is the Companion's own explanation and is not raised to the Prophet ﷺ.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করে না। ইবন কাসীর ২৩:১১৪ আয়াতের আলোচনায় ইবন আবী হাতিমের সূত্রে একটি খুতবার বর্ণনা আনেন, যা নবী ﷺ পর্যন্ত পৌঁছানো এবং এই প্রশ্নোত্তর নিয়ে। আনা লেখায় এর কোনো মান নির্ধারণ নেই। তাই এখানে শুধু এর উল্লেখটুকু থাকল, এ প্রবন্ধের কোনো কথা এর ওপর দাঁড়িয়ে নেই। ওপরে কুরতুবীর যে ইবন আব্বাস (রাঃ)-এর বর্ণনার কথা এসেছে, সেটি সাহাবীর নিজের ব্যাখ্যা, নবী ﷺ পর্যন্ত পৌঁছানো নয়।"
          },
          {
            "en": "The verse describes what the text describes: people of the Fire questioned about their stay after judgement has fallen. It licenses nothing against any living person or community. No reader knows who among the living will stand inside that answer, and the Qur'an gives no one the right to place others there. The scene is told while its listeners are still alive and still counting, and that is where its address falls: on whoever hears it now, not on a neighbour he dislikes.",
            "bn": "আয়াতটি ঠিক ততটুকুই বলে, যতটুকু তার ভাষায় আছে: রায় হয়ে যাওয়ার পর জাহান্নামবাসীদের প্রশ্ন করা হচ্ছে, তারা কত দিন ছিল। কোনো জীবিত মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি এটি দেয় না। জীবিতদের মধ্যে কে সেই উত্তরের ভেতরে দাঁড়াবে, কোনো পাঠক তা জানে না। অন্যকে সেখানে বসিয়ে দেওয়ার অধিকারও কুরআন কাউকে দেয়নি। দৃশ্যটা শোনানো হচ্ছে এমন সময়ে, যখন শ্রোতারা বেঁচে আছে, তাদের বছর এখনো গোনা হচ্ছে। তাই এর সম্বোধন যে এখন শুনছে তার প্রতি, অপছন্দের কোনো প্রতিবেশীর প্রতি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Counting While the Count Runs",
          "bn": "গোনা চলতে চলতেই হিসাব"
        },
        "p": [
          {
            "en": "People count their years all the time: in birthdays, in years of service, in the age of a child. The verse asks for that same count, in years, and lets the reader hear how it will sound when nothing more can be done with it. Ibn Kathir calls their life short, and his complaint is not that it was short but that it was wasted. The span that was enough for the believers of 23:111 to be patient and win is the span every reader is living through now.",
            "bn": "মানুষ সারাক্ষণই বছর গোনে: জন্মদিনে, চাকরির মেয়াদে, সন্তানের বয়সে। আয়াতটিও সেই একই হিসাব চায়, বছরে গুনে। আর পাঠককে শুনিয়ে দেয়, যখন এ হিসাব নিয়ে আর কিছু করার থাকবে না, তখন তা কেমন শোনাবে। ইবন কাসীর তাদের জীবনকে বলেন ছোট। কিন্তু তাঁর আক্ষেপ জীবন ছোট হওয়া নিয়ে নয়, নষ্ট হওয়া নিয়ে। ২৩:১১১ আয়াতের মুমিনদের ধৈর্য ধরে সফল হওয়ার জন্য যে সময়টুকু যথেষ্ট হয়েছিল, প্রত্যেক পাঠক এখন ঠিক সেই সময়ের ভেতর দিয়েই যাচ্ছেন।"
          },
          {
            "en": "The practical reading is plain. A single day, which is how these people will describe their whole lives, holds a dawn prayer, a kept promise, a word of mockery held back, a debt repaid. As-Sa'di's contrast is between what two groups earned in the same brief span, not between long lives and short ones. The question of 23:112 will be asked once, at the end. Its answer is being written now, in the years still being counted, one day at a time.",
            "bn": "বাস্তব শিক্ষাটা সোজা। এরা নিজেদের গোটা জীবনকে বলবে একটা দিন। অথচ একটা দিনেই ধরে ফজরের নামাজ, রাখা একটা কথা, মুখে আসা একটা ঠাট্টা চেপে যাওয়া, শোধ করা একটা ঋণ। সা'দীর তুলনা দীর্ঘ আর ছোট জীবনের মধ্যে নয়। তুলনা হলো একই অল্প সময়ে দুই দল কী কামিয়েছে, তার মধ্যে। ২৩:১১২ আয়াতের প্রশ্ন করা হবে একবারই, একেবারে শেষে। কিন্তু তার উত্তর লেখা হচ্ছে এখনই, যে বছরগুলো এখনো গোনা চলছে তার ভেতরে, দিনে দিনে।"
          }
        ]
      }
    ]
  },
  "23:115-116": {
    "sections": [
      {
        "h": {
          "en": "A Day or Part of One",
          "bn": "এক দিন বা দিনের কিছু"
        },
        "p": [
          {
            "en": "Surah al-Mu'minun closes on a scene of questioning. In 23:112 the people being questioned are asked how many years they stayed on the earth. In 23:113 they answer: a day or part of a day; ask those who keep count. In 23:114 they are told that they stayed only a little, if only they had known. Ibn Kathir's abridged English draws the lesson of the exchange: Allah is telling them how much they wasted of their short lives by failing to obey Him and worship Him alone.",
            "bn": "সূরা আল-মুমিনূন শেষ হচ্ছে এক জিজ্ঞাসাবাদের দৃশ্যে। ২৩:১১২ আয়াতে যাদের প্রশ্ন করা হচ্ছে, তাদের কাছে জানতে চাওয়া হয়, পৃথিবীতে তারা কত বছর ছিল। ২৩:১১৩ আয়াতে তারা জবাব দেয়, এক দিন বা দিনের কিছু অংশ, যারা হিসাব রাখে তাদের জিজ্ঞেস করে দেখুন। ২৩:১১৪ আয়াতে তাদের বলা হয়, তোমরা অল্প সময়ই ছিলে, যদি জানতে! ইবন কাসীরের সংক্ষিপ্ত ইংরেজি ভাষ্য এখান থেকে শিক্ষাটা বের করে আনে। আল্লাহ তাদের দেখিয়ে দিচ্ছেন, তাঁর আনুগত্য না করে আর একমাত্র তাঁর ইবাদত না করে ছোট্ট জীবনের কতটা তারা নষ্ট করেছে।"
          },
          {
            "en": "On if only you had known, the same text says: you would not have preferred the transient to the eternal, nor earned the wrath of Allah in so short a time. The question of 23:115 follows straight on: a-fa-hasibtum annama khalaqnakum 'abathan wa annakum ilayna la turja'un, then did you think that We created you uselessly, and that to Us you would not be returned? Ibn Kathir's English sets a heading over the verse that states its answer in advance: Allah did not create His servants in vain.",
            "bn": "'যদি জানতে' কথাটির ব্যাখ্যায় একই ভাষ্য বলে: তাহলে তোমরা চিরস্থায়ীর বদলে ক্ষণস্থায়ীকে বেছে নিতে না, আর এত অল্প সময়ে আল্লাহর ক্রোধও কামাই করতে না। ঠিক এর পরেই আসে ২৩:১১৫ আয়াতের প্রশ্ন: আফাহাসিবতুম আন্নামা খালাকনাকুম আবাসাও ওয়া আন্নাকুম ইলাইনা লা তুরজাঊন। তোমরা কি ভেবেছিলে, আমি তোমাদের অনর্থক সৃষ্টি করেছি, আর তোমাদের আমার কাছে ফিরিয়ে আনা হবে না? ইবন কাসীরের ইংরেজি ভাষ্য আয়াতটির উপর একটি শিরোনাম বসিয়ে আগেই জবাব জানিয়ে দেয়: আল্লাহ তাঁর বান্দাদের অনর্থক সৃষ্টি করেননি।"
          },
          {
            "en": "Who is being asked? The commentators answer differently. At-Tabari keeps the address inside the scene: did you think, O you wretched ones, that We created you in play and falsehood, and that after your deaths you would not be brought back to life to be repaid for what you used to do in the world? The Muyassar and as-Sa'di both open the question with ayyuha al-khalq, O creation, so that it reaches every created listener.",
            "bn": "প্রশ্নটা কাকে করা হচ্ছে? তাফসীরকারেরা এখানে ভিন্ন জবাব দেন। তাবারী সম্বোধনটাকে দৃশ্যের ভেতরেই রাখেন। তাঁর ভাষায়: হে হতভাগারা, তোমরা কি ভেবেছিলে আমি তোমাদের খেলা আর অসার উদ্দেশ্যে সৃষ্টি করেছি? ভেবেছিলে, মৃত্যুর পর তোমাদের আর জীবিত করা হবে না, দুনিয়ায় যা করতে তার প্রতিদান দেওয়া হবে না? মুয়াসসার আর সা'দী দুজনেই প্রশ্নটা শুরু করেন 'আইয়্যুহাল খালক' দিয়ে, অর্থাৎ হে সৃষ্টিকুল। ফলে প্রশ্নটা পৌঁছে যায় প্রত্যেক সৃষ্ট শ্রোতার কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "In Play and for Nothing",
          "bn": "খেলাচ্ছলে, অনর্থক"
        },
        "p": [
          {
            "en": "Every commentator fetched here glosses the single word 'abathan, and each adds something different. At-Tabari gives la'iban wa batilan, in play and in falsehood, and supports it with Ibn Jurayj, who said only: batilan, falsely. Al-Baghawi repeats in play and in falsehood and adds la li-hikmah, for no wisdom. Ibn Kathir's Arabic reads: without aim, without intent, and without wisdom on Our part. His abridged English renders the same gloss as in vain, with no purpose, with nothing required of you and no wisdom on Our part.",
            "bn": "এখানে যত তাফসীর সংগ্রহ করা হয়েছে, সবগুলোই 'আবাসান' শব্দটির ব্যাখ্যা দিয়েছে, আর প্রত্যেকে কিছু না কিছু যোগ করেছে। তাবারী বলেন 'লাইবান ওয়া বাতিলান', খেলা আর অসারতা। সমর্থনে আনেন ইবন জুরাইজকে, যিনি শুধু বলেছিলেন: বাতিলান, অসার। বাগাভীও খেলা আর অসারতার কথা বলেন, সঙ্গে জোড়েন 'লা লি-হিকমাহ', কোনো হিকমত ছাড়া। ইবন কাসীরের আরবি ভাষ্যে আছে: কোনো লক্ষ্য নেই, কোনো অভিপ্রায় নেই, আমার পক্ষ থেকে কোনো হিকমতও নেই। তাঁর সংক্ষিপ্ত ইংরেজি ভাষ্য একই ব্যাখ্যা দেয় এভাবে: অনর্থক, উদ্দেশ্যহীন, তোমাদের কাছে কিছুই চাওয়া হয়নি, আর আমার কোনো হিকমতও নেই।"
          },
          {
            "en": "The Muyassar turns from the act of creating to the life it would produce. It glosses 'abathan as muhmalin, left untended: no command and no prohibition, no reward and no punishment. As-Sa'di fills in the picture. He glosses the word as suda wa batilan, left alone and to no end, and then describes such a life: you eat, you drink, you make merry, you enjoy the pleasures of the world, while We leave you, neither commanding you nor forbidding you, neither rewarding you nor punishing you.",
            "bn": "মুয়াসসার সৃষ্টির কাজ থেকে নজর ফেরায় সেই জীবনের দিকে, যা এমন সৃষ্টি থেকে দাঁড়াত। 'আবাসান'-এর ব্যাখ্যায় সে বলে 'মুহমালীন', অর্থাৎ অযত্নে ছেড়ে রাখা। কোনো আদেশ নেই, নিষেধ নেই, পুরস্কার নেই, শাস্তিও নেই। সা'দী ছবিটা আরও ভরিয়ে তোলেন। তাঁর ব্যাখ্যায় শব্দটির মানে 'সুদান ওয়া বাতিলান', লাগামহীন ও অসার। তারপর তিনি এমন জীবনের বর্ণনা দেন: তোমরা খাও, পান করো, ফুর্তি করো, দুনিয়ার স্বাদ উপভোগ করো। আর আমি তোমাদের ছেড়ে রাখি, না আদেশ দিই, না নিষেধ করি, না পুরস্কার দিই, না শাস্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Left Like Grazing Cattle",
          "bn": "চরে বেড়ানো পশুর মতো নয়"
        },
        "p": [
          {
            "en": "Two commentators reach for the same comparison. Al-Qurtubi glosses 'abathan as muhmalin, left untended, as the cattle were created, with no reward for them and no punishment upon them. Al-Baghawi gives the same image under a second reading he introduces with wa qila, it is said: li-l-'abath, so that you might play and trifle, as the cattle were created. Both, together with Ibn Kathir, then cite 75:36: ayahsabu al-insanu an yutraka suda, does man think that he will be left untended? Ibn Kathir explains suda as hamalan, neglected.",
            "bn": "দুজন তাফসীরকার একই তুলনা টানেন। কুরতুবী 'আবাসান'-এর ব্যাখ্যা দেন 'মুহমালীন' দিয়ে: অযত্নে ছেড়ে রাখা, যেভাবে পশুদের সৃষ্টি করা হয়েছে, যাদের জন্য পুরস্কারও নেই, যাদের উপর শাস্তিও নেই। বাগাভী 'বলা হয়' কথাটি দিয়ে আরেকটি ব্যাখ্যা আনেন, সেখানেও একই ছবি: 'লিল-আবাস', যাতে তোমরা পশুদের মতো খেলাধুলা আর হেলাফেলায় মেতে থাকো। তারপর দুজনেই, ইবন কাসীরকে সঙ্গে নিয়ে, ৭৫:৩৬ আয়াত উদ্ধৃত করেন: আইয়াহসাবুল ইনসানু আঁই ইউতরাকা সুদা, মানুষ কি ভাবে তাকে লাগামহীন ছেড়ে দেওয়া হবে? ইবন কাসীর 'সুদা'-র মানে বলেন 'হামালান', অবহেলায় ফেলে রাখা।"
          },
          {
            "en": "Al-Qurtubi reads 75:36 in the same key: left like the cattle, untended, for no benefit. Al-Baghawi then states the other side plainly: innama khuliqtum li-l-'ibadah wa iqamati awamir Allah, you were created only for worship and for carrying out the commands of Allah. In these texts the point of the comparison is narrow. A creature with no reward and no punishment is a creature of whom nothing is asked, and the verse denies that the human being is such a creature.",
            "bn": "কুরতুবী ৭৫:৩৬ আয়াতকেও একই সুরে পড়েন: পশুর মতো অযত্নে ছেড়ে রাখা, কোনো ফায়দা ছাড়া। এরপর বাগাভী অন্য দিকটা সোজাসুজি বলেন: 'ইন্নামা খুলিকতুম লিল-ইবাদাহ ওয়া ইকামাতি আওয়ামিরিল্লাহ', তোমাদের সৃষ্টি করা হয়েছে কেবল ইবাদতের জন্য আর আল্লাহর আদেশ পালনের জন্য। এসব পাঠে তুলনাটার লক্ষ্য খুব নির্দিষ্ট। যার জন্য পুরস্কার নেই, শাস্তিও নেই, তার কাছে কিছু চাওয়াও হয় না। আয়াতটি অস্বীকার করে যে মানুষ তেমন সৃষ্টি।"
          },
          {
            "en": "Al-Qurtubi adds a passage from al-Hakim at-Tirmidhi, whom he names in full as Abu 'Abd Allah Muhammad ibn 'Ali. Allah created the creation as servants so that they would worship Him, rewarding them for worship and punishing them for abandoning it. If they worship Him, they are today His servants, free and noble, released from the bondage of the world. If they refuse servanthood, they are today runaway slaves, fallen and base, and tomorrow enemies held in prisons among the layers of the fire.",
            "bn": "কুরতুবী এখানে হাকীম তিরমিযীর একটি উক্তি যোগ করেন, যাঁর পুরো নাম তিনি দেন আবু আবদুল্লাহ মুহাম্মাদ ইবন আলী। উক্তিটি এই: আল্লাহ সৃষ্টিকে বান্দা করে সৃষ্টি করেছেন, যাতে তারা তাঁর ইবাদত করে। ইবাদতের জন্য তিনি তাদের পুরস্কার দেন, ইবাদত ছেড়ে দিলে শাস্তি দেন। তারা যদি তাঁর ইবাদত করে, তবে আজ তারা তাঁর বান্দা, অথচ স্বাধীন ও সম্মানিত, দুনিয়ার গোলামি থেকে মুক্ত। আর যদি বান্দাগিরি অস্বীকার করে, তবে আজ তারা পলাতক গোলাম, পতিত ও হীন। কাল তারা শত্রু হয়ে বন্দি থাকবে আগুনের স্তরে স্তরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Brought Back, or Returning",
          "bn": "ফিরিয়ে আনা, নাকি ফিরে আসা"
        },
        "p": [
          {
            "en": "The second clause, wa annakum ilayna la turja'un, is glossed as a return to judgment. At-Tabari: that after your deaths you would not become living again, to be repaid. The Muyassar: that you would not be returned to Us in the Hereafter for the reckoning and the recompense. Al-Qurtubi: so that you would be repaid for your deeds. As-Sa'di joins the two clauses with for this reason He said, and glosses the second in one phrase: this does not cross your minds.",
            "bn": "দ্বিতীয় অংশ, ওয়া আন্নাকুম ইলাইনা লা তুরজাঊন, তাফসীরকারেরা ব্যাখ্যা করেন বিচারের জন্য ফেরা হিসেবে। তাবারী: মৃত্যুর পর তোমরা আবার জীবিত হবে না, প্রতিদান পাবে না। মুয়াসসার: আখিরাতে হিসাব আর প্রতিফলের জন্য তোমাদের আমার কাছে ফেরানো হবে না। কুরতুবী: যাতে তোমাদের আমলের প্রতিফল দেওয়া হয়। সা'দী দুই অংশকে জোড়েন 'এ কারণেই তিনি বলেছেন' কথাটি দিয়ে, আর দ্বিতীয় অংশের ব্যাখ্যা দেন একটি বাক্যে: এ কথা তোমাদের মনেই আসে না।"
          },
          {
            "en": "The verb itself is read in two ways, and at-Tabari reports both. Some readers of Medina, Basra and Kufa read la turja'un, in the passive, you will not be brought back, and said that it means the return of the Hereafter, not a return to this world. Most readers of Kufa read la tarji'un, you will not return, and said that the return of the Hereafter and a return to the world are alike in it. Al-Qurtubi names Hamza and al-Kisa'i for the active reading, and al-Baghawi adds Ya'qub.",
            "bn": "ক্রিয়াটি দুইভাবে পড়া হয়, আর তাবারী দুটিরই বিবরণ দেন। মদীনা, বসরা ও কুফার কিছু কারী পড়েছেন 'লা তুরজাঊন', কর্মবাচ্যে: তোমাদের ফিরিয়ে আনা হবে না। তাঁরা বলেছেন, এখানে আখিরাতের দিকে ফেরার কথা, দুনিয়ায় ফেরার কথা নয়। কুফার অধিকাংশ কারী পড়েছেন 'লা তারজিঊন': তোমরা ফিরবে না। তাঁদের মতে আখিরাতে ফেরা আর দুনিয়ায় ফেরা, দুটিই এর আওতায় পড়ে। কুরতুবী কর্তৃবাচ্যের পাঠের জন্য হামযা ও কিসাঈর নাম বলেন, বাগাভী তাঁদের সঙ্গে ইয়াকূবকে যোগ করেন।"
          },
          {
            "en": "At-Tabari judges the two readings close in meaning: whoever Allah brings back from this world to the Hereafter after his passing has returned to it, and whoever returns to it returns because Allah brought him back. Both are well known, scholars among the readers used each, and a reciter who uses either is correct. On 'abathan itself the grammarians differ, as al-Qurtubi reports: Sibawayh and Qutrub take it as describing a state, while Abu 'Ubaydah takes it as a verbal noun or as naming a purpose.",
            "bn": "তাবারীর রায়, দুই পাঠের অর্থ কাছাকাছি। দুনিয়ায় শেষ হয়ে যাওয়ার পর আল্লাহ যাকে আখিরাতে ফিরিয়ে নেন, সে তো সেখানে ফিরেই গেল। আর যে সেখানে ফেরে, সে ফেরে আল্লাহ তাকে ফিরিয়ে নেন বলেই। দুটি পাঠই সুপরিচিত, কারীদের মধ্যে আলিমরা দুটিই পড়েছেন, যে-কোনোটি পড়লেই পাঠক সঠিক। 'আবাসান' শব্দটির ব্যাকরণ নিয়ে মতভেদের কথা জানান কুরতুবী। সিবাওয়াইহ ও কুতরুবের মতে শব্দটি অবস্থা বোঝায় (হাল)। আবু উবাইদার মতে এটি ক্রিয়ার মূল রূপ (মাসদার), অথবা উদ্দেশ্য বোঝানো শব্দ।"
          }
        ]
      },
      {
        "h": {
          "en": "Exalted Above Which Claim",
          "bn": "কোন ধারণার ঊর্ধ্বে তিনি"
        },
        "p": [
          {
            "en": "23:116 answers with a declaration: fa-ta'ala Allahu al-maliku al-haqq, so exalted is Allah, the King, the Truth. The commentators differ over what He is exalted above. Ibn Kathir ties it to the question just asked: He is sanctified above creating anything in vain, for He is the True King, who is free of that. The Muyassar says the same and adds or foolishly. As-Sa'di reads the exaltation as His rising above this false thought, a thought that, he says, comes down in the end to impugning His wisdom.",
            "bn": "২৩:১১৬ আয়াত জবাব দেয় এক ঘোষণায়: ফাতাআলাল্লাহুল মালিকুল হাক্ক, সুউচ্চ আল্লাহ, যিনি প্রকৃত অধিপতি। তিনি ঠিক কোন জিনিসের ঊর্ধ্বে, তা নিয়ে তাফসীরকারদের মধ্যে ভিন্নতা আছে। ইবন কাসীর একে জুড়ে দেন সদ্য করা প্রশ্নটির সঙ্গে: অনর্থক কিছু সৃষ্টি করা থেকে তিনি পবিত্র, কারণ তিনিই প্রকৃত অধিপতি, এমন কাজ থেকে মুক্ত। মুয়াসসারও তাই বলে, সঙ্গে যোগ করে 'বা নির্বুদ্ধিতায়'। সা'দীর পাঠে তিনি এই ভ্রান্ত ধারণার বহু ঊর্ধ্বে। তাঁর মতে, শেষ বিচারে এ ধারণা আল্লাহর হিকমতের উপরই আঘাত।"
          },
          {
            "en": "At-Tabari reads the exaltation differently: exalted is Allah, the True King, above what these polytheists ascribe to Him, that He has a partner, and above their claim that He has taken daughters. Al-Baghawi's text on the verse also opens on the polytheists: then Allah declared Himself far above what they ascribe to Him. Al-Qurtubi joins the two lines of reading. He is exalted above children, partners and rivals, and above creating anything in vain or foolishly, because He is al-Hakim, the Wise.",
            "bn": "তাবারী এই উচ্চতাকে পড়েন অন্যভাবে। তাঁর ব্যাখ্যায়, প্রকৃত অধিপতি আল্লাহ এই মুশরিকদের আরোপ থেকে ঊর্ধ্বে: তাঁর কোনো শরিক আছে, এ দাবি থেকে, আর তিনি কন্যা গ্রহণ করেছেন, এ দাবি থেকেও। বাগাভীর পাঠও আয়াতটি শুরু করে মুশরিকদের প্রসঙ্গ দিয়ে: তারা তাঁর প্রতি যা আরোপ করে, আল্লাহ নিজেকে তা থেকে পবিত্র ঘোষণা করলেন। কুরতুবী দুই ধারার ব্যাখ্যাকে এক জায়গায় আনেন। সন্তান, শরিক আর সমকক্ষ থেকে তিনি পবিত্র। অনর্থক বা নির্বুদ্ধিতায় কিছু সৃষ্টি করা থেকেও পবিত্র, কারণ তিনি আল-হাকীম, প্রজ্ঞাময়।"
          },
          {
            "en": "In these texts the two names after Allah carry the answer. The Muyassar glosses al-malik as the King who disposes of everything, and al-haqq as a chain: He is real, His promise is real, His threat is real, and everything from Him is real. As-Sa'di: He is King of all creation in truth, true in His word, His promise and His threat, and worshipped for the perfection that is His. At-Tabari glosses la ilaha illa huwa: there is no one worshipped to whom worship is due except Allah, the True King.",
            "bn": "এসব পাঠে জবাবটা বহন করে আল্লাহ নামের পরের দুটি নাম। মুয়াসসার 'আল-মালিক'-এর অর্থ করে সেই অধিপতি, যিনি সবকিছু নিয়ন্ত্রণ করেন। আর 'আল-হাক্ক'-এর অর্থ দেয় এক সারিতে: তিনি সত্য, তাঁর ওয়াদা সত্য, তাঁর সতর্কবাণী সত্য, তাঁর কাছ থেকে আসা সবকিছুই সত্য। সা'দীর ভাষায় তিনি গোটা সৃষ্টির প্রকৃত অধিপতি, কথায় সত্য, ওয়াদায় সত্য, সতর্কবাণীতেও সত্য। তাঁর যে পূর্ণতা, সে কারণেই তিনি উপাস্য। লা ইলাহা ইল্লা হুয়া কথাটির ব্যাখ্যা দেন তাবারী: প্রকৃত অধিপতি আল্লাহ ছাড়া এমন কোনো উপাস্য নেই, ইবাদত যার প্রাপ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "The Throne Called Noble",
          "bn": "যে আরশকে সম্মানিত বলা হলো"
        },
        "p": [
          {
            "en": "The verse ends on rabbu al-'arshi al-karim, Lord of the Noble Throne. What follows reports only what the fetched commentators say of the Throne, in their words. Ibn Kathir says the Throne is mentioned because it is the roof of all created things; his abridged English puts it as the highest point of all creation. The Muyassar calls it the greatest of created things. Al-Baghawi glosses the phrase as as-sarir al-hasan, the beautiful throne, and adds a second view with it is said: the elevated.",
            "bn": "আয়াতটি শেষ হয় রাব্বুল আরশিল কারীম দিয়ে, সম্মানিত আরশের রব। আরশ সম্পর্কে এখানে শুধু সেটুকুই বলা হচ্ছে, যা সংগৃহীত তাফসীরগুলো নিজেদের ভাষায় বলেছে। ইবন কাসীর বলেন, আরশের উল্লেখ এসেছে কারণ তা সমস্ত সৃষ্টির ছাদ। তাঁর সংক্ষিপ্ত ইংরেজি ভাষ্যে কথাটা এসেছে এভাবে: সমগ্র সৃষ্টির সর্বোচ্চ স্থান। মুয়াসসার একে বলে সৃষ্টির মধ্যে সবচেয়ে বিশাল। বাগাভী কথাটির অর্থ করেন 'আস-সারীরুল হাসান', সুন্দর সিংহাসন। সঙ্গে 'বলা হয়' দিয়ে আরেকটি মত আনেন: সুউচ্চ।"
          },
          {
            "en": "On al-karim, Ibn Kathir says the Throne is described as karim, meaning beautiful to look at and splendid in form. In support his Arabic cites 31:10, fa-anbatna fiha min kulli zawjin karim, and We caused every noble kind to grow there; his English cites 26:7, which carries the same closing words. As-Sa'di draws an argument from the title: He is Lord of the Noble Throne, so all that lies below it is His all the more, and that rules out His creating you in vain.",
            "bn": "'আল-কারীম' সম্পর্কে ইবন কাসীর বলেন, আরশকে কারীম বলা হয়েছে, অর্থাৎ দেখতে সুন্দর আর গঠনে মনোহর। সমর্থনে তাঁর আরবি ভাষ্য আনে ৩১:১০ আয়াত, ফাআমবাতনা ফীহা মিন কুল্লি যাওজিন কারীম, আর আমি সেখানে উদ্গত করেছি সব রকমের উৎকৃষ্ট উদ্ভিদ। তাঁর ইংরেজি ভাষ্য উদ্ধৃত করে ২৬:৭ আয়াত, যার শেষেও একই শব্দগুলো আছে। সা'দী এই উপাধি থেকে একটি যুক্তি দাঁড় করান। তিনি সম্মানিত আরশের রব, তাহলে আরশের নিচে যা কিছু আছে তার রব তো তিনি আরও বেশি করে। আর এ কথাই নাকচ করে দেয় যে তিনি তোমাদের অনর্থক সৃষ্টি করেছেন।"
          },
          {
            "en": "Al-Qurtubi notes that this phrase, the Throne described as karim, occurs nowhere else in the Qur'an. He also reports a variant reading: Ibn Muhaysin, and by one report Ibn Kathir among the Qur'an readers, read al-karimu in the nominative, as a description of Allah rather than of the Throne. At-Tabari, on the common reading, explains why rabb is nominative: it follows on from al-haqq, and the sense runs, exalted is Allah, the True King, Lord of the Noble Throne, there is no god but He.",
            "bn": "কুরতুবী লক্ষ করেন, আরশকে 'কারীম' বলে বর্ণনা করার এই কথাটি কুরআনে আর কোথাও নেই। তিনি একটি ভিন্ন পাঠের কথাও জানান। ইবন মুহাইসিন, আর এক বর্ণনায় কারী ইবন কাসীর, পড়েছেন 'আল-কারীমু', পেশ দিয়ে। তখন শব্দটি আরশের নয়, আল্লাহর গুণ। প্রচলিত পাঠ ধরে তাবারী ব্যাখ্যা করেন 'রাব্ব' শব্দে কেন পেশ। তাঁর মতে শব্দটি 'আল-হাক্ক'-এর সঙ্গে যুক্ত। বাক্যের মর্ম তাই দাঁড়ায়: সুউচ্চ আল্লাহ, প্রকৃত অধিপতি, সম্মানিত আরশের রব, তিনি ছাড়া কোনো ইলাহ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sermon and the Reports",
          "bn": "একটি খুতবা ও কিছু বর্ণনা"
        },
        "p": [
          {
            "en": "Ibn Kathir closes his comment on 23:116 with a sermon from Ibn Abi Hatim, through a chain ending in an unnamed man of the family of Sa'id ibn al-'As: the last sermon of 'Umar ibn 'Abd al-'Aziz. You were not created in vain, he said, and you will not be left untended; you have a place of return at which Allah comes down to judge between you. No one is safe tomorrow except one who feared this day and sold the passing for the lasting. Then he covered his face with his cloak and wept.",
            "bn": "২৩:১১৬ আয়াতের আলোচনা ইবন কাসীর শেষ করেন ইবন আবী হাতিম থেকে নেওয়া একটি খুতবা দিয়ে। সনদের শেষ বর্ণনাকারী সাঈদ ইবনুল আসের পরিবারের একজন অনামা লোক। খুতবাটি ছিল উমর ইবন আবদুল আযীযের শেষ খুতবা। তিনি বললেন: তোমাদের অনর্থক সৃষ্টি করা হয়নি, লাগামহীন ছেড়েও দেওয়া হবে না। তোমাদের এক প্রত্যাবর্তনস্থল আছে, যেখানে আল্লাহ নেমে আসবেন তোমাদের মধ্যে বিচার করতে। কাল সে-ই নিরাপদ, যে এই দিনকে ভয় করেছে, ফুরিয়ে যাওয়া জিনিস বেচে স্থায়ী জিনিস কিনেছে। তারপর তিনি চাদরে মুখ ঢেকে কাঁদলেন।"
          },
          {
            "en": "The tafsirs also attach narrations. Ibn Kathir, from Ibn Abi Hatim, and al-Baghawi, with his own chain, report through Ibn Lahi'ah that 'Abd Allah ibn Mas'ud recited from this verse to the end of the surah into the ear of an afflicted man, who recovered, and that the Prophet ﷺ spoke of the verses' power. Ibn Kathir adds a report from Abu Nu'aym about reciting 23:115 morning and evening on an expedition. Neither commentator grades them, they are cited from outside the six collections, and this article builds nothing on them.",
            "bn": "তাফসীরগুলো এই আয়াতগুলোর সঙ্গে কিছু বর্ণনাও জুড়ে দেয়। ইবন কাসীর ইবন আবী হাতিম থেকে, আর বাগাভী নিজের সনদে, ইবন লাহীআর সূত্রে বর্ণনা করেন: আবদুল্লাহ ইবন মাসঊদ (রাঃ) এক পীড়িত লোকের কানে এই আয়াত থেকে সূরার শেষ পর্যন্ত পড়লেন, লোকটি সেরে উঠল। আর নবী ﷺ আয়াতগুলোর শক্তির কথা বললেন। ইবন কাসীর আবু নুআইম থেকে আরেকটি বর্ণনা আনেন, এক অভিযানে সকাল-সন্ধ্যা ২৩:১১৫ আয়াত পড়া নিয়ে। দুই তাফসীরকারের কেউই এগুলোর মান নির্ধারণ করেননি। এগুলো এসেছে প্রসিদ্ধ ছয়টি হাদীসগ্রন্থের বাইরে থেকে, আর এ লেখা এগুলোর উপর কিছুই দাঁড় করায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Who the Question Reaches",
          "bn": "প্রশ্নটা কার কাছে পৌঁছায়"
        },
        "p": [
          {
            "en": "In at-Tabari's reading the question is put to the wretched in the scene of judgment, and the exaltation of 23:116, in his reading and al-Baghawi's, answers what the polytheists ascribe to Allah. The verse describes what the text describes: a question put to those who denied the return. It licenses nothing against any living person or community. The O creation of the Muyassar and as-Sa'di turns the question back on every reader instead.",
            "bn": "তাবারীর পাঠে প্রশ্নটা করা হচ্ছে বিচারের দৃশ্যে উপস্থিত হতভাগাদের। আর ২৩:১১৬ আয়াতের উচ্চতার ঘোষণা, তাঁর ও বাগাভীর পাঠে, মুশরিকরা আল্লাহর প্রতি যা আরোপ করে তার জবাব। আয়াতটি শুধু সেটুকুই বর্ণনা করে, যা পাঠে আছে: পুনরুত্থান যারা অস্বীকার করেছিল, তাদের প্রতি একটি প্রশ্ন। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। বরং মুয়াসসার আর সা'দীর 'হে সৃষ্টিকুল' প্রশ্নটাকে ফিরিয়ে দেয় প্রত্যেক পাঠকের দিকেই।"
          },
          {
            "en": "23:117 warns that whoever calls on another god with Allah has no proof for it, and that his account is with his Lord. None of the texts fetched on 23:115 and 23:116 draws a line to it, though Ma'arif al-Qur'an treats 23:115 to 23:118 as a single passage. 23:118 then closes the surah with a prayer: my Lord, forgive and have mercy, and You are the best of the merciful.",
            "bn": "২৩:১১৭ আয়াত সতর্ক করে, যে আল্লাহর সঙ্গে অন্য কোনো ইলাহকে ডাকে, তার পক্ষে কোনো প্রমাণ নেই, আর তার হিসাব তার রবের কাছে। ২৩:১১৫ ও ২৩:১১৬ আয়াতের যে তাফসীরগুলো সংগ্রহ করা হয়েছে, তার কোনোটিই এই আয়াতের সঙ্গে সরাসরি যোগসূত্র টানে না। তবে মাআরিফুল কুরআন ২৩:১১৫ থেকে ২৩:১১৮ পর্যন্ত আয়াতগুলোকে এক অংশ হিসেবে দেখে। তারপর ২৩:১১৮ আয়াত সূরাটি শেষ করে এক দোয়ায়: হে আমার রব, ক্ষমা করুন, দয়া করুন, আপনিই সর্বশ্রেষ্ঠ দয়ালু।"
          }
        ]
      }
    ]
  },
  "23:118": {
    "sections": [
      {
        "h": {
          "en": "The Surah's Last Sentence",
          "bn": "সূরার শেষ বাক্য"
        },
        "p": [
          {
            "en": "Surah al-Mu'minun has 118 verses, and this is the last of them: wa qul rabbi-ghfir warham wa anta khayru-r-rahimin, and say, My Lord, forgive and have mercy, and You are the best of those who show mercy. In the Arabic it is seven words. The first, wa qul, is a command. The second, rabbi, my Lord, is the address. Two bare imperatives follow, and the closing clause names the One addressed by the quality that fits this request.",
            "bn": "সূরা আল-মুমিনূনের আয়াত ১১৮টি, আর এটিই শেষ আয়াত: ওয়া কুল রাব্বিগফির ওয়ারহাম ওয়া আনতা খাইরুর রাহিমীন। অর্থাৎ বলো, হে আমার রব, ক্ষমা করো ও রহম করো, আর তুমিই রহমকারীদের মধ্যে সর্বোত্তম। আরবিতে পুরো আয়াত সাতটি শব্দের। প্রথম শব্দ ওয়া কুল, একটি আদেশ। দ্বিতীয় শব্দ রাব্বি, হে আমার রব, এটি সম্বোধন। এরপর আসে দুটি খালি আদেশ-ক্রিয়া। শেষ বাক্যাংশে যাঁকে ডাকা হচ্ছে, তাঁর সেই গুণের নাম নেওয়া হয়, যা এই চাওয়ার সঙ্গে মানানসই।"
          },
          {
            "en": "It arrives at the end of an argument. 23:112 to 23:114 ask those raised how long they stayed on earth, and they answer a day or part of a day. 23:115 asks whether they thought they were created in vain and would not be returned, and 23:116 answers with Allah exalted, the True King, Lord of the Noble Throne. Al-Qurtubi marks the turn with one word, thumma: then He commanded His Prophet ﷺ to seek forgiveness. Ibn Kathir and as-Sa'di both close their commentary on the surah at this verse.",
            "bn": "আয়াতটি আসে একটি যুক্তির শেষ মাথায়। ২৩:১১২ থেকে ২৩:১১৪ আয়াতে পুনরুত্থিতদের জিজ্ঞেস করা হয়, পৃথিবীতে তারা কত দিন ছিল। তারা বলে, একদিন বা দিনের কিছু অংশ। ২৩:১১৫ প্রশ্ন তোলে, তোমরা কি ভেবেছিলে তোমাদের অনর্থক সৃষ্টি করা হয়েছে আর তোমাদের ফিরিয়ে আনা হবে না? ২৩:১১৬ জবাব দেয়: আল্লাহ মহান, তিনিই প্রকৃত বাদশাহ, সম্মানিত আরশের রব। কুরতুবী এই মোড়টা চিহ্নিত করেন একটিমাত্র শব্দে, সুম্মা: তারপর তিনি তাঁর নবী ﷺ-কে ইস্তিগফারের আদেশ দিলেন। ইবন কাসীর আর সা'দী দুজনেই এই আয়াতে এসে সূরার তাফসীর শেষ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "After the Verdict, a Petition",
          "bn": "রায়ের পরে দোয়া"
        },
        "p": [
          {
            "en": "The verse just before it is a sentence of judgement. 23:117 says that whoever calls upon another god alongside Allah, with no proof for it, has his reckoning with his Lord alone, and that the disbelievers will not succeed. Ibn Kathir explains the reckoning clause as Allah calling him to account for it, and the failure as not succeeding with Him on the Day of Resurrection: they will not prosper and will not be saved. His comment opens: Allah threatens those who associate anything with Him.",
            "bn": "ঠিক আগের আয়াতটি একটি রায়। ২৩:১১৭ বলে, যে কেউ আল্লাহর সঙ্গে অন্য ইলাহকে ডাকে, অথচ তার পক্ষে তার কাছে কোনো প্রমাণ নেই, তার হিসাব কেবল তার রবের কাছে। আর কাফিররা সফল হবে না। ইবন কাসীর হিসাবের অংশটির ব্যাখ্যা দেন এভাবে: আল্লাহ এর জন্য তাকে জবাবদিহি করাবেন। আর সফল না হওয়ার মানে, কিয়ামতের দিন তাঁর কাছে তারা সফল হবে না, তারা কল্যাণ পাবে না, মুক্তিও পাবে না। তাঁর আলোচনার শুরুর কথাটিই হলো: যারা আল্লাহর সঙ্গে কিছুকে শরিক করে, আল্লাহ তাদের হুমকি দিচ্ছেন।"
          },
          {
            "en": "Ma'arif al-Qur'an points out the frame this verdict closes. The surah opened with qad aflaha-l-mu'minun, success is really attained by the believers, in 23:1, and it ends with innahu la yuflihu-l-kafirun in 23:117. Ma'arif reads the pair as showing that success will come to the believers only and that the disbelievers will have no share of it. The same word returns in between: in 23:102 those whose scales are heavy are al-muflihun, the successful, while 23:103 has the owners of light scales lose their very selves.",
            "bn": "এই রায় যে কাঠামোটা বন্ধ করে, মাআরিফুল কুরআন সেদিকে দৃষ্টি দেয়। সূরার শুরু ২৩:১ আয়াতে, কাদ আফলাহাল মুমিনূন: মুমিনরা সফল হয়ে গেছে। আর শেষ হয় ২৩:১১৭ আয়াতে, ইন্নাহু লা ইউফলিহুল কাফিরূন দিয়ে। মাআরিফের পাঠে এই জোড়া দেখায়, সাফল্য কেবল মুমিনদের, কাফিরদের তাতে কোনো ভাগ নেই। মাঝখানেও একই শব্দ ফিরে আসে। ২৩:১০২ আয়াতে যাদের পাল্লা ভারী, তারাই আল-মুফলিহূন, সফলকাম। আর ২৩:১০৩ আয়াতে যাদের পাল্লা হালকা, তারা নিজেদেরই হারিয়ে বসে।"
          },
          {
            "en": "This needs saying plainly. 23:117 describes what the text describes: a verdict whose reckoning, in Ibn Kathir's words, belongs to Allah. It licenses nothing against any living person or community, and it hands no one the reckoning that the verse reserves for the Lord. Nor does the surah stop at the verdict. Its last sentence is not another sentence of judgement but a petition, handed over to be said.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। ২৩:১১৭ আয়াত যা বর্ণনা করে, শুধু সেটুকুই বর্ণনা করে। এটি এমন এক রায়, ইবন কাসীরের ভাষায় যার হিসাব আল্লাহর হাতে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। যে হিসাব আয়াতটি রবের জন্য রেখে দিয়েছে, তা কারও হাতে তুলে দেয় না। সূরাও এই রায়ে এসে থেমে যায় না। এর শেষ বাক্য আরেকটি রায় নয়, বরং একটি দোয়া, যা মুখে বলার জন্য দেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Said to Him, Taught to All",
          "bn": "তাঁকে বলা, সবাইকে শেখানো"
        },
        "p": [
          {
            "en": "Wa qul is addressed to one person. At-Tabari opens his comment: Allah, exalted be His mention, says to His Prophet Muhammad ﷺ, and say, O Muhammad. The Muyassar keeps the same address: say, O Prophet. As-Sa'di fills in the manner of the saying: say it calling upon your Lord, making the religion sincerely His. The verse is first an instruction to the Messenger ﷺ, and the words of the prayer are given to him to speak.",
            "bn": "ওয়া কুল আদেশটি একজনকে লক্ষ্য করে। তাবারী তাঁর আলোচনা শুরু করেন এভাবে: আল্লাহ, যাঁর স্মরণ মহিমান্বিত, তাঁর নবী মুহাম্মাদ ﷺ-কে বলছেন, হে মুহাম্মাদ, তুমি বলো। মুয়াসসারও একই সম্বোধন রাখে: হে নবী, বলো। সা'দী বলার ধরনটাও জুড়ে দেন। নিজের রবকে ডেকে বলো, দ্বীনকে একান্ত তাঁরই জন্য খাঁটি করে। তাই আয়াতটি প্রথমত রাসূল ﷺ-এর প্রতি একটি নির্দেশ। দোয়ার শব্দগুলো তাঁকেই দেওয়া হয়েছে মুখে বলার জন্য।"
          },
          {
            "en": "Why he is given them is where al-Qurtubi records two readings. In the first, Allah commanded His Prophet ﷺ to seek forgiveness so that the community would follow his example. The second, which he introduces with qila, it is said, is that Allah commanded him to seek forgiveness for his community. Al-Qurtubi does not choose between them, and neither does this article. In the first the Prophet ﷺ teaches by doing; in the second he asks on behalf of others.",
            "bn": "তাঁকে এ শব্দগুলো কেন দেওয়া হলো, এ প্রশ্নে কুরতুবী দুটি মত উল্লেখ করেন। প্রথম মতে, আল্লাহ তাঁর নবী ﷺ-কে ইস্তিগফারের আদেশ দিয়েছেন, যাতে উম্মত তাঁকে অনুসরণ করে। দ্বিতীয় মতটি তিনি আনেন 'কীলা', অর্থাৎ 'বলা হয়' কথাটি দিয়ে। এ মতে আল্লাহ তাঁকে আদেশ দিয়েছেন উম্মতের জন্য ক্ষমা চাইতে। কুরতুবী এর কোনোটিকে বেছে নেন না, এই লেখাও নেয় না। এক মতে নবী ﷺ নিজে করে দেখিয়ে শেখাচ্ছেন। অন্য মতে তিনি অন্যদের হয়ে চাইছেন।"
          },
          {
            "en": "Ibn Kathir's Arabic calls the verse an irshad, a guidance from Allah to this supplication, and the English abridgement renders it: here Allah is teaching us to recite this supplication. Ma'arif al-Qur'an, citing al-Qurtubi, raises the obvious question. Why was the Prophet ﷺ commanded to make this prayer of forgiveness and mercy at all, when he is impeccable? Its answer is that the command impresses upon his followers the special merit of this prayer. The words were placed in the best of mouths so that others would take them up.",
            "bn": "ইবন কাসীরের আরবি তাফসীরে আয়াতটিকে বলা হয়েছে ইরশাদ, অর্থাৎ এই দোয়ার দিকে আল্লাহর পথনির্দেশ। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে কথাটি এসেছে এভাবে: এখানে আল্লাহ আমাদের এই দোয়া পড়তে শেখাচ্ছেন। মাআরিফুল কুরআন কুরতুবীর বরাতে স্বাভাবিক প্রশ্নটি তোলে। নবী ﷺ তো নিষ্পাপ, তবু ক্ষমা ও রহমতের এই দোয়া করার আদেশ তাঁকে কেন দেওয়া হলো? মাআরিফের জবাব, এই আদেশের মাধ্যমে তাঁর অনুসারীদের মনে এই দোয়ার বিশেষ মর্যাদা গেঁথে দেওয়া হয়েছে। সবচেয়ে উত্তম মুখে শব্দগুলো রাখা হয়েছে, যাতে বাকিরা তা তুলে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Imperatives, No Object",
          "bn": "দুটি চাওয়া, কার জন্য বলা নেই"
        },
        "p": [
          {
            "en": "Ighfir, forgive, and irham, have mercy, stand bare in the Arabic. Neither verb names what is to be forgiven or whom the mercy is for. 23:109, quoting the believers' own prayer, had stated both: faghfir lana warhamna, forgive us and have mercy on us. Ma'arif al-Qur'an, drawing on the Mazhari, raises the question itself: what is there to be forgiven, and to whom is mercy to be shown? Its answer is that the silence makes this a general prayer.",
            "bn": "ইগফির, ক্ষমা করো, আর ইরহাম, রহম করো: আরবিতে দুটি ক্রিয়াই একা দাঁড়িয়ে আছে। কী ক্ষমা করা হবে, কার উপর রহম হবে, কোনোটিই বলা নেই। অথচ ২৩:১০৯ আয়াতে মুমিনদের নিজেদের দোয়া উদ্ধৃত করতে গিয়ে দুটিই বলা হয়েছিল: ফাগফির লানা ওয়ারহামনা, আমাদের ক্ষমা করো, আমাদের উপর রহম করো। মাআরিফুল কুরআন মাযহারীর বরাতে প্রশ্নটি নিজেই তোলে: কী ক্ষমা করা হবে, আর কার প্রতি রহম দেখানো হবে? তার জবাব, এই নীরবতাই দোয়াটিকে সর্বব্যাপী করে দিয়েছে।"
          },
          {
            "en": "The general prayer for forgiveness, it says, would include deliverance from harm and suffering, and the general prayer for mercy would include the grant of every wish. Since protection from bodily harm and the gaining of lawful benefit are the aim of all human effort, the Mazhari concludes, these two words cover both. Ibn Kathir works from the same feature. He defines forgiveness by what the word means idha utliqa, when it is left unrestricted, which is exactly how it stands here.",
            "bn": "মাআরিফ বলে, ক্ষমার এই সর্বব্যাপী দোয়ার মধ্যে ক্ষতি ও কষ্ট থেকে মুক্তিও পড়ে। আর রহমতের সর্বব্যাপী দোয়ার মধ্যে পড়ে প্রতিটি আকাঙ্ক্ষা পূরণ হওয়া। মানুষের সব চেষ্টার লক্ষ্য দুটি: শরীরকে ক্ষতি থেকে বাঁচানো আর হালাল উপকার অর্জন করা। মাযহারীর সিদ্ধান্ত, এই দুটি শব্দ দুটি দিকই ঢেকে নেয়। ইবন কাসীরও একই বৈশিষ্ট্য ধরে এগোন। তিনি ক্ষমার সংজ্ঞা দেন 'ইযা উতলিকা' দিয়ে, অর্থাৎ শব্দটি কোনো শর্ত ছাড়া এলে তার যা মানে। এখানে শব্দটি ঠিক সেভাবেই এসেছে।"
          },
          {
            "en": "The other commentators fill the gap, each in his own way, which shows how open it is. At-Tabari supplies the first person: cover my sins, have mercy on me. As-Sa'di supplies the plural: forgive us, have mercy on us. The Muyassar names an object for the first verb only, pass over the sins, and leaves have mercy as bare as the verse. None of them argues against the others, and the wording leaves room for all three.",
            "bn": "অন্য তাফসীরকারেরা যে যার মতো করে ফাঁকটা ভরাট করেন, আর তাতেই বোঝা যায় ফাঁকটা কত খোলা। তাবারী দোয়াটি বসান একজনের মুখে: আমার গুনাহ ঢেকে দাও, আমার উপর রহম করো। সা'দী বসান সবার মুখে: আমাদের ক্ষমা করো, আমাদের উপর রহম করো। মুয়াসসার শুধু প্রথম ক্রিয়ার সঙ্গে একটা বিষয় জোড়ে, গুনাহগুলো মাফ করে দাও। রহম করো অংশটি সে আয়াতের মতোই খালি রেখে দেয়। কেউ কারও বিরোধিতা করেন না, আর আয়াতের শব্দে তিনটিরই জায়গা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wiped, Covered, Passed Over",
          "bn": "মুছে, ঢেকে, মাফ করে"
        },
        "p": [
          {
            "en": "What forgiveness asks for is spelled out with care. Ibn Kathir: al-ghafr, when unrestricted, means wiping out the sin and concealing it from people. At-Tabari's paraphrase leans on the same idea of covering: my Lord, cover my sins for me by pardoning them, rabbi-stur 'alayya dhunubi bi-'afwika 'anha. The Muyassar's verb is tajawaz, pass over the sins. Three verbs, then, wipe, cover and pass over, and each describes a sin being dealt with so that it no longer stands against the person who asked.",
            "bn": "ক্ষমা চাওয়ার মানে কী, তাফসীরকারেরা তা যত্ন নিয়ে খুলে বলেন। ইবন কাসীর বলেন, আল-গাফর শব্দটি শর্ত ছাড়া এলে তার মানে গুনাহ মুছে ফেলা এবং মানুষের কাছ থেকে তা গোপন রাখা। তাবারীর ব্যাখ্যাও ঢেকে দেওয়ার ভাবের উপর দাঁড়ানো: রাব্বিসতুর আলাইয়া যুনূবী বিআফবিকা আনহা, হে রব, মাফ করে দিয়ে আমার গুনাহগুলো ঢেকে দাও। মুয়াসসারের ক্রিয়া তাজাওয়ায, গুনাহ ছাড় দেওয়া। তাহলে তিনটি ক্রিয়া: মুছে ফেলা, ঢেকে দেওয়া, ছাড় দেওয়া। প্রতিটিই বলে, গুনাহর এমন ব্যবস্থা হোক যাতে তা আর প্রার্থনাকারীর বিরুদ্ধে দাঁড়িয়ে না থাকে।"
          },
          {
            "en": "As-Sa'di gives the request a purpose clause instead of a definition: forgive us so that You rescue us from what is hateful, hatta tunjiyana mina-l-makruh. For him forgiveness is the way out of harm, which matches the Mazhari's line in Ma'arif that the general prayer for forgiveness takes in deliverance from harm and suffering. Ibn Kathir's phrase from people is worth noticing too. Alongside the wiping out of the sin, the covering he describes reaches the sight of other people as well.",
            "bn": "সা'দী সংজ্ঞা না দিয়ে চাওয়াটার উদ্দেশ্য বলে দেন: আমাদের ক্ষমা করো, যাতে অপ্রিয় সবকিছু থেকে আমাদের বাঁচিয়ে দাও, হাত্তা তুনজিয়ানা মিনাল মাকরূহ। তাঁর কাছে ক্ষমা হলো ক্ষতি থেকে বেরোনোর পথ। মাআরিফে মাযহারীর কথাও এর সঙ্গে মেলে: ক্ষমার সর্বব্যাপী দোয়ায় ক্ষতি ও কষ্ট থেকে মুক্তিও থাকে। ইবন কাসীরের 'মানুষের কাছ থেকে' কথাটিও খেয়াল করার মতো। গুনাহ মুছে ফেলার পাশাপাশি তিনি যে ঢেকে রাখার কথা বলেন, তা মানুষের চোখ পর্যন্তও পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Mercy Adds",
          "bn": "রহমত যা যোগ করে"
        },
        "p": [
          {
            "en": "Mercy is the second request, and the commentators do not treat it as a repeat of the first. At-Tabari: have mercy on me by accepting my repentance and by leaving off punishing me for what I committed. His mercy still looks backward, at a sin already done; it is the mercy of being received back and spared. Ibn Kathir's reading looks forward. Mercy, he says, is that Allah keeps the servant on the right course and grants him success in his words and his deeds.",
            "bn": "রহমত দ্বিতীয় চাওয়া, আর তাফসীরকারেরা একে প্রথমটির পুনরাবৃত্তি মনে করেন না। তাবারী বলেন: আমার তওবা কবুল করে এবং আমার অপরাধের শাস্তি না দিয়ে আমার উপর রহম করো। তাঁর ব্যাখ্যায় রহমতের চোখ এখনো পেছনে, আগেই করে ফেলা গুনাহর দিকে। এ রহমত হলো ফিরিয়ে নেওয়া আর রেহাই দেওয়া। ইবন কাসীরের ব্যাখ্যার চোখ সামনের দিকে। তিনি বলেন, রহমত মানে আল্লাহ বান্দাকে সঠিক পথে স্থির রাখবেন এবং তার কথায় ও কাজে তাকে তাওফীক দেবেন।"
          },
          {
            "en": "As-Sa'di widens it further: have mercy on us, so that by Your mercy You bring us to every good, li-tusilana bi-rahmatika ila kulli khayr. The Mazhari's general reading in Ma'arif reaches the same place, a mercy that includes the grant of every wish. Read together, the two short imperatives divide a life between them. Forgiveness answers for what has already been done; mercy carries what is still to be done and what is still to be received.",
            "bn": "সা'দী একে আরও বিস্তৃত করেন: আমাদের উপর রহম করো, যাতে তোমার রহমতে আমাদের প্রতিটি কল্যাণে পৌঁছে দাও, লিতুসিলানা বিরাহমাতিকা ইলা কুল্লি খাইর। মাআরিফে মাযহারীর সর্বব্যাপী ব্যাখ্যাও একই জায়গায় পৌঁছায়: এমন রহমত, যার মধ্যে প্রতিটি আকাঙ্ক্ষা পূরণ হওয়াও আছে। এই ব্যাখ্যাগুলো পাশাপাশি রাখলে ছোট দুটি আদেশ একটা জীবনকে দুই ভাগে ভাগ করে নেয়। যা করা হয়ে গেছে, তার জবাব ক্ষমা। যা এখনো করা বাকি, যা এখনো পাওয়া বাকি, তার ভার রহমতের।"
          }
        ]
      },
      {
        "h": {
          "en": "Better Than Every Merciful One",
          "bn": "সব দয়ালুর চেয়ে উত্তম"
        },
        "p": [
          {
            "en": "Wa anta khayru-r-rahimin: and You are the best of those who show mercy. A superlative of this kind assumes that others show mercy too, and the commentators say whose mercy is in view. At-Tabari reads the clause as part of what is to be said: say, You, my Lord, are the best of any who showed mercy to someone with a sin, then accepted his repentance and did not punish him for it. The Muyassar gives the same explanation, almost word for word.",
            "bn": "ওয়া আনতা খাইরুর রাহিমীন: আর তুমিই রহমকারীদের মধ্যে সর্বোত্তম। এমন তুলনা ধরে নেয় যে অন্যরাও রহম করে। কাদের রহমতের সঙ্গে তুলনা, তাফসীরকারেরা তা বলে দেন। তাবারীর মতে এই অংশটিও বলার কথার ভেতরে পড়ে: বলো, হে রব, গুনাহগারের উপর যারা দয়া করে, তার তওবা কবুল করে, তার গুনাহর জন্য তাকে শাস্তি দেয় না, তুমি তাদের সবার মধ্যে সর্বোত্তম। মুয়াসসারও প্রায় হুবহু একই ব্যাখ্যা দেয়।"
          },
          {
            "en": "As-Sa'di measures it against the closest mercies a person knows. Whoever shows mercy to the servant, he writes, Allah is better for him than that person: more merciful to His servant than a mother to her child, and more merciful to him than he is to himself. The comparison does not deny human mercy; it ranks it. A mother's tenderness and a man's care for his own good are real, and in as-Sa'di's words both fall short of the Lord being asked.",
            "bn": "সা'দী একে মাপেন মানুষের সবচেয়ে কাছের দয়াগুলোর সঙ্গে। তিনি লেখেন, বান্দার প্রতি যে-ই দয়া করুক, আল্লাহ তার জন্য তার চেয়ে উত্তম। সন্তানের প্রতি মায়ের যে দয়া, বান্দার প্রতি আল্লাহর দয়া তার চেয়েও বেশি। আর মানুষ নিজের প্রতি যতটা দয়ালু, আল্লাহ তার প্রতি তার চেয়েও বেশি দয়ালু। এই তুলনা মানুষের দয়াকে অস্বীকার করে না, তাকে তার জায়গায় বসায়। মায়ের মমতা সত্য, নিজের ভালো চাওয়াও সত্য। সা'দীর কথায় দুটিই যাঁর কাছে চাওয়া হচ্ছে, তাঁর দয়ার নিচে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer Once Laughed At",
          "bn": "যে দোয়া নিয়ে একদিন হাসা হয়েছিল"
        },
        "p": [
          {
            "en": "The phrase khayru-r-rahimin occurs in two verses of the Qur'an, and both are in this surah: 23:109 and 23:118. In 23:109 Allah recalls a party of His servants who used to say: our Lord, we have believed, so forgive us and have mercy on us, and You are the best of those who show mercy. 23:110 says that those addressed took them in mockery until it made them forget His remembrance, and that they used to laugh at them.",
            "bn": "খাইরুর রাহিমীন কথাটি কুরআনের দুটি আয়াতে আছে, আর দুটিই এই সূরায়: ২৩:১০৯ ও ২৩:১১৮। ২৩:১০৯ আয়াতে আল্লাহ তাঁর বান্দাদের এমন এক দলের কথা মনে করিয়ে দেন, যারা বলত: হে আমাদের রব, আমরা ঈমান এনেছি, অতএব আমাদের ক্ষমা করো, আমাদের উপর রহম করো, আর তুমিই রহমকারীদের মধ্যে সর্বোত্তম। ২৩:১১০ বলে, যাদের সম্বোধন করা হচ্ছে তারা ওদের নিয়ে এমন ঠাট্টা করত যে তা তাদের আল্লাহর জিকির ভুলিয়ে দিয়েছিল, আর তারা ওদের নিয়ে হাসত।"
          },
          {
            "en": "23:111 answers that today Allah has rewarded them for their patience, and that they are the ones who triumph. Seven verses later, the surah closes by commanding the Prophet ﷺ to say nearly the same words. The commentaries fetched on 23:118 do not draw this link themselves; the repetition stands in the text. What changes is the shape. The believers' prayer names us twice and adds we have believed, while the closing command keeps only the two requests and the name.",
            "bn": "২৩:১১১ জবাব দেয়, আজ আল্লাহ তাদের ধৈর্যের প্রতিদান দিয়েছেন, তারাই সফলকাম। এর সাতটি আয়াত পরে সূরা শেষ হয় নবী ﷺ-কে প্রায় একই কথা বলার আদেশ দিয়ে। ২৩:১১৮ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, সেগুলো নিজেরা এই যোগসূত্র টানে না। পুনরাবৃত্তিটা আয়াতের শব্দেই আছে। বদলায় কেবল গড়ন। মুমিনদের দোয়ায় 'আমাদের' কথাটি দুবার আসে, সঙ্গে আসে 'আমরা ঈমান এনেছি'। আর শেষের আদেশে থাকে শুধু দুটি চাওয়া আর আল্লাহর গুণের নামটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Seven Words for Every Hour",
          "bn": "সব সময়ের সাতটি শব্দ"
        },
        "p": [
          {
            "en": "No fetched commentary attaches a sound hadith to this verse. Al-Qurtubi does close with a report he gives through ath-Tha'labi, on a chain running through Ibn Lahi'ah to Ibn Mas'ud, about reciting the passage from 23:115 to the end of the surah over an afflicted man. Al-Qurtubi gives it no grading, it could not be confirmed in the hadith collections this series checks, and so it is noted here and not built on.",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এই আয়াতের সঙ্গে কোনো সহীহ হাদীস জোড়ে না। কুরতুবী অবশ্য শেষে একটি বর্ণনা আনেন সা'লাবীর সূত্রে। এর সনদ ইবন লাহীআর মধ্য দিয়ে ইবন মাসউদ (রাঃ) পর্যন্ত গেছে। বর্ণনাটি হলো, এক বিপদগ্রস্ত মানুষের উপর ২৩:১১৫ থেকে সূরার শেষ পর্যন্ত পড়া নিয়ে। কুরতুবী এর কোনো মান উল্লেখ করেননি। এই ধারাবাহিকতায় যে হাদীস সংকলনগুলো যাচাই করা হয়, সেখানে এটি নিশ্চিত করা যায়নি। তাই এখানে শুধু উল্লেখ রইল, এর উপর কিছু দাঁড় করানো হলো না।"
          },
          {
            "en": "What the verse itself gives is portable. It needs no occasion, fits into a single breath, and stands in the Qur'an as a command, so saying it is obedience before it is asking. Ibn Kathir calls it Allah's guidance to this supplication. Its objects are left open, and the open place takes whatever the day has brought: a sin to be covered, a harm to be lifted, a good not yet reached. The name at the end tells whoever is asking whom he is asking.",
            "bn": "আয়াতটি নিজে যা দেয়, তা সঙ্গে নিয়ে চলা যায়। এর জন্য কোনো বিশেষ উপলক্ষ লাগে না, এক নিঃশ্বাসেই বলা যায়। কুরআনে এটি এসেছে আদেশ হিসেবে, তাই বলাটা চাওয়ার আগে আনুগত্য। ইবন কাসীর একে বলেন এই দোয়ার দিকে আল্লাহর পথনির্দেশ। কী ক্ষমা, কার উপর রহম, তা খোলা রাখা হয়েছে। সেই খালি জায়গায় দিনের যেকোনো প্রয়োজন বসে যায়: ঢেকে দেওয়ার মতো কোনো গুনাহ, সরিয়ে দেওয়ার মতো কোনো কষ্ট, এখনো না পাওয়া কোনো কল্যাণ। আর শেষের নামটি মনে করিয়ে দেয়, কার কাছে চাওয়া হচ্ছে।"
          }
        ]
      }
    ]
  }
});
