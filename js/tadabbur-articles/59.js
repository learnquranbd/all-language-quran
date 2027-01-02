/**
 * Tadabbur long-form articles — surah 59.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "59:2": {
    "sections": [
      {
        "h": {
          "en": "He Is the One Who Expelled",
          "bn": "বের করেছেন তিনিই"
        },
        "p": [
          {
            "en": "The surah opens in 59:1 with everything in the heavens and the earth glorifying Allah, the Mighty, the Wise. The second verse keeps the same subject: huwa alladhi akhraja, it is He who expelled. The act is given to Allah before any human hand appears in it. Those expelled are alladhina kafaru min ahl al-kitab, those who disbelieved among the People of the Scripture. Al-Muyassar and at-Tabari both gloss kafaru as those who denied the prophethood of Muhammad ﷺ, and both say they were the Jews of Banu an-Nadir.",
            "bn": "৫৯:১ আয়াতে সূরা শুরু হয় এই কথায় যে আসমান ও যমীনের সবকিছু পরাক্রমশালী, প্রজ্ঞাময় আল্লাহর মহিমা ঘোষণা করে। দ্বিতীয় আয়াতেও কর্তা তিনিই: হুওয়াল্লাযী আখরাজা, তিনিই সেই সত্তা যিনি বের করে দিলেন। কোনো মানুষের হাত দেখা দেওয়ার আগেই কাজটা আল্লাহর নামে লেখা হয়ে গেছে। যাদের বের করা হলো, তারা আল্লাযীনা কাফারূ মিন আহলিল কিতাব, কিতাবধারীদের মধ্যে যারা কুফরি করেছিল। মুয়াসসার আর তাবারী দুজনেই কাফারূ শব্দের ব্যাখ্যা দেন এভাবে: যারা মুহাম্মাদ ﷺ-এর নবুয়ত অস্বীকার করেছিল। দুজনেই বলেন, এরা ছিল বনু নাদিরের ইহুদিরা।"
          },
          {
            "en": "Ibn Kathir gives the same identification from Ibn Abbas, Mujahid, az-Zuhri and several others. Al-Qurtubi opens with Sa'id ibn Jubayr asking Ibn Abbas about Surat al-Hashr and being told: call it Surat an-Nadir. At-Tabari reports from Yazid ibn Ruman that the whole surah came down about them. Al-Qurtubi also records one dissent: al-Hasan said the verse means Banu Qurayzah. The rest of the commentators, he says, citing ath-Tha'labi, disagreed, because Banu Qurayzah were not driven out in this way but killed.",
            "bn": "ইবন কাসীর একই পরিচয় দেন ইবন আব্বাস, মুজাহিদ, যুহরী এবং আরও অনেকের সূত্রে। কুরতুবী শুরু করেন সাঈদ ইবন জুবাইরের একটি প্রশ্ন দিয়ে। তিনি ইবন আব্বাসকে সূরাতুল হাশর সম্পর্কে জিজ্ঞেস করলে উত্তর আসে: একে সূরাতুন নাদির বলো। তাবারী ইয়াযীদ ইবন রূমানের সূত্রে বর্ণনা করেন, গোটা সূরাটাই নাজিল হয়েছে তাদের ব্যাপারে। কুরতুবী একটি ভিন্নমতও উল্লেখ করেন। হাসানের মতে আয়াতে বনু কুরাইজার কথা বলা হয়েছে। সা'লাবীর বরাতে কুরতুবী জানান, বাকি তাফসীরকারেরা এ মতের বিরোধিতা করেছেন। তাঁদের যুক্তি, বনু কুরাইজাকে এভাবে বের করে দেওয়া হয়নি, তাদের হত্যা করা হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Pact, Then a Siege",
          "bn": "চুক্তি, তারপর অবরোধ"
        },
        "p": [
          {
            "en": "The events come to us only through the commentators' reports. Ibn Kathir says that when the Messenger ﷺ came to Madinah he made a truce with them, on the terms that he would not fight them nor they him, and that they broke it. He then summarises what the authors of the maghazi and sira relate, through Ibn Ishaq from Yazid ibn Ruman: that some of them plotted to drop a rock on the Prophet ﷺ from a rooftop beside him, and that he was informed from heaven and went back to Madinah.",
            "bn": "আয়াতের পেছনের ঘটনাগুলো আমরা জানি কেবল তাফসীরকারদের বর্ণনা থেকে। ইবন কাসীর বলেন, রাসূল ﷺ মদীনায় এসে তাদের সঙ্গে সন্ধি করেছিলেন। শর্ত ছিল, তিনি তাদের সঙ্গে লড়বেন না, তারাও তাঁর সঙ্গে লড়বে না। তারা সে চুক্তি ভঙ্গ করে। এরপর তিনি মাগাযী ও সীরাত লেখকদের বর্ণনার সারসংক্ষেপ দেন, ইবন ইসহাকের মাধ্যমে ইয়াযীদ ইবন রূমানের সূত্রে। সেখানে আছে, তাদের কয়েকজন ছাদ থেকে নবী ﷺ-এর উপর পাথর ফেলার ফন্দি আঁটে। আসমান থেকে তাঁকে খবর জানিয়ে দেওয়া হয়, আর তিনি মদীনায় ফিরে যান।"
          },
          {
            "en": "At-Tabari states the terms of the departure: the Prophet ﷺ guaranteed their lives, their women and their children, they could take what their camels could carry, and their houses and remaining property were left to him. Qatada places it on the Prophet's return from Uhud, and al-Baghawi cites Ibn Ishaq for the same. At-Tabari says some went to Sham and some to Khaybar. Ibn Kathir names Adhri'at in upper Sham, which he calls the land of the gathering and the raising.",
            "bn": "বেরিয়ে যাওয়ার শর্তগুলো তাবারী জানিয়ে দেন। নবী ﷺ তাদের জান, তাদের নারী ও সন্তানদের নিরাপত্তা দিলেন। উট যা বইতে পারে, তা তারা নিয়ে যেতে পারবে। ঘরবাড়ি আর বাকি সম্পদ থেকে যাবে তাঁর জন্য। কাতাদা ঘটনাটিকে উহুদ থেকে নবী ﷺ-এর ফেরার সময়ের সঙ্গে যুক্ত করেন, আর বাগাভী একই কথা আনেন ইবন ইসহাক থেকে। তাবারী বলেন, তাদের কেউ গেল শামে, কেউ খাইবারে। ইবন কাসীর শামের উঁচু অঞ্চলের আযরিআতের নাম নেন। তাঁর ভাষায় সেটাই হাশর ও পুনরুত্থানের ভূমি।"
          },
          {
            "en": "Al-Qurtubi carries a different telling, introduced with it is reported. In it they had agreed to be neither against the Prophet ﷺ nor for him, then doubted and broke faith after Uhud, and Ka'b ibn al-Ashraf rode to Makkah to ally with Quraysh against him. Told to leave Madinah, they replied that death was dearer to them; another version has them ask ten days to prepare. Abdullah ibn Ubayy sent word not to leave, and they fortified their streets for 21 nights. Ibn Kathir instead says the siege lasted six days. Both figures stand as given.",
            "bn": "কুরতুবী আনেন আরেকটি বর্ণনা, 'বর্ণিত আছে' কথাটি দিয়ে শুরু করে। সেখানে আছে, তারা কথা দিয়েছিল নবী ﷺ-এর বিপক্ষেও থাকবে না, পক্ষেও না। উহুদের পর তাদের মনে সন্দেহ জাগে, তারা কথা ভাঙে। কা'ব ইবনুল আশরাফ মক্কায় গিয়ে তাঁর বিরুদ্ধে কুরাইশের সঙ্গে জোট বাঁধে। মদীনা ছাড়তে বলা হলে তারা জবাব দেয়, এর চেয়ে মৃত্যুই আমাদের কাছে প্রিয়। আরেক বর্ণনায় আছে, তারা প্রস্তুতির জন্য ১০ দিন সময় চেয়েছিল। আবদুল্লাহ ইবন উবাই খবর পাঠায়, বের হয়ো না। তারা ২১ রাত গলিপথগুলো সুরক্ষিত করে আগলে রাখে। ইবন কাসীর অবশ্য বলেন, অবরোধ চলেছিল ৬ দিন। দুটি সংখ্যাই যেমন আছে তেমন রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "A First of What?",
          "bn": "কিসের প্রথম?"
        },
        "p": [
          {
            "en": "Li-awwal al-hashr: at the first gathering. Al-Qurtubi defines hashr as gathering together. At-Tabari takes it as the first gathering in this world, their being driven to the land of Sham, and cites az-Zuhri: their exile was the first gathering in this world, to Sham. Az-Zuhri adds, in at-Tabari, al-Baghawi and al-Qurtubi, that they were of a clan never exiled before. Ibn Kathir reports from Ibn Abi Hatim that Ibn Abbas said: whoever doubts that the land of the gathering is here, meaning Sham, let him recite this verse.",
            "bn": "লি-আওয়ালিল হাশর: প্রথম সমাবেশে। কুরতুবী হাশরের অর্থ বলেন একত্র করা। তাবারীর মতে এ হলো দুনিয়ার প্রথম সমাবেশ, অর্থাৎ শামের ভূমির দিকে তাদের তাড়িয়ে নেওয়া। এর সমর্থনে তিনি যুহরীর কথা আনেন: তাদের নির্বাসনই ছিল দুনিয়াতে শামের দিকে প্রথম হাশর। তাবারী, বাগাভী ও কুরতুবীর উদ্ধৃত বর্ণনায় যুহরী আরও বলেন, তারা এমন এক গোত্রের লোক, যাদের আগে কখনো দেশছাড়া হতে হয়নি। ইবন কাসীর ইবন আবী হাতিমের সূত্রে বর্ণনা করেন, ইবন আব্বাস বলেছেন: হাশরের ভূমি যে এখানেই, মানে শামে, এ নিয়ে যার সন্দেহ আছে, সে এই আয়াতটি পড়ুক।"
          },
          {
            "en": "Others read the first as the first of several. Al-Kalbi, in al-Baghawi, says they were the first of the People of the Scripture expelled from the Arabian Peninsula, and Umar ibn al-Khattab later expelled the last of them. Murra al-Hamdani, also in al-Baghawi, puts the first from Madinah and the second from Khaybar and the whole peninsula to Adhri'at and Ariha in Sham, in Umar's days. As-Sa'di says the verse itself points to a further exile, which came when the Prophet ﷺ expelled them from Khaybar and Umar then removed the rest.",
            "bn": "কেউ কেউ প্রথম কথাটিকে পড়েছেন একাধিকের মধ্যে প্রথম হিসেবে। বাগাভীর উদ্ধৃত বর্ণনায় কালবী বলেন, আরব উপদ্বীপ থেকে কিতাবধারীদের মধ্যে প্রথম বহিষ্কৃত হয়েছিল এরাই, আর তাদের শেষ দলটিকে পরে বের করেন উমর ইবনুল খাত্তাব (রাঃ)। বাগাভীতেই মুররা হামদানীর কথা আছে: প্রথম হাশর মদীনা থেকে, আর দ্বিতীয়টি উমর (রাঃ)-এর আমলে খাইবার ও গোটা উপদ্বীপ থেকে শামের আযরিআত ও আরীহায়। সা'দী বলেন, আয়াত নিজেই আরেকটি নির্বাসনের ইঙ্গিত দেয়। সেটা ঘটেছিল যখন নবী ﷺ তাদের খাইবার থেকে বের করেন, তারপর উমর (রাঃ) বাকিদের সরিয়ে দেন।"
          },
          {
            "en": "Qatada, in at-Tabari, puts the second gathering at the end of time: a fire driving people from east to west. Ibn al-Arabi, in al-Qurtubi, counts a first, a middle and a last: Banu an-Nadir, then Khaybar, then the Day of Resurrection. Ma'arif al-Qur'an adds a sense: the Muslims' first mustering against them. At-Tabari carries a report from al-Hasan, opened with it reached me and with no chain to the Prophet ﷺ, that on expelling them he said: go, this is the first gathering, and we are on the trail. None of these glosses is chosen here.",
            "bn": "তাবারীর উদ্ধৃত বর্ণনায় কাতাদা দ্বিতীয় হাশরকে রাখেন শেষ জমানায়। এক আগুন মানুষকে পূর্ব থেকে পশ্চিমে তাড়িয়ে নেবে। কুরতুবীর উদ্ধৃতিতে ইবনুল আরাবী গোনেন তিনটি ধাপ: প্রথমটি বনু নাদির, মাঝেরটি খাইবার, শেষটি কিয়ামতের দিন। মাআরিফুল কুরআন আরেকটি অর্থও দেয়: তাদের বিরুদ্ধে মুসলিমদের প্রথম সমাবেশ। তাবারী হাসানের একটি বর্ণনাও আনেন। তা শুরু হয় 'আমার কাছে পৌঁছেছে' কথায়, নবী ﷺ পর্যন্ত কোনো সনদ ছাড়াই। তাতে আছে, তাদের বের করে দেওয়ার সময় তিনি বলেছিলেন: চলে যাও, এই হলো প্রথম হাশর, আর আমরা আছি পেছনে পেছনে। এর কোনো ব্যাখ্যাকে এখানে বেছে নেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Surmises About Walls",
          "bn": "দেয়াল নিয়ে দুই ধারণা"
        },
        "p": [
          {
            "en": "Ma zanantum an yakhruju: you did not think they would leave. At-Tabari reads it as addressed to the believers among the Prophet's Companions, and each source gives a reason. Ibn Kathir: within the short span of your siege, with their fortresses so strong. Al-Qurtubi: because the standing, strength and unity of the Jews loomed so large in the Muslims' breasts. Al-Baghawi: their might and defences, for they were people of fortresses, estates and many palm groves. As-Sa'di: their homes were fortified, and they held them with pride.",
            "bn": "মা যানানতুম আঁই ইয়াখরুজূ: তোমরা ভাবোনি যে তারা বেরিয়ে যাবে। তাবারীর মতে কথাটা বলা হচ্ছে নবী ﷺ-এর সাহাবিদের মধ্যকার মু'মিনদের। কেন তারা এমন ভাবেনি, প্রতিটি সূত্র তার একটা কারণ দেয়। ইবন কাসীর বলেন, তোমাদের অবরোধ ছিল অল্প দিনের, আর তাদের দুর্গ ছিল খুব মজবুত। কুরতুবী বলেন, ইহুদিদের প্রতিপত্তি, শক্তি আর ঐক্য মুসলিমদের মনে অনেক বড় হয়ে বসে ছিল। বাগাভীর কথায়, তাদের ছিল দাপট আর প্রতিরক্ষা। তারা ছিল দুর্গ, জমিজমা আর বিস্তর খেজুর বাগানের মালিক। সা'দী বলেন, তাদের বসতি ছিল সুরক্ষিত, আর তা নিয়ে তাদের গর্বও ছিল।"
          },
          {
            "en": "Wa zannu annahum mani'atuhum husunuhum min Allah: and they thought their fortresses would protect them from Allah. Al-Baghawi glosses min Allah as from the authority of Allah, and al-Qurtubi as from His command. At-Tabari gives a reason for their confidence: Abdullah ibn Ubayy and a group of hypocrites sent word during the siege, promising help that never came. As-Sa'di looks inward: they were dazzled by their fortresses and deceived by them, while the decree of Allah stood behind it all, against which forts and citadels avail nothing.",
            "bn": "ওয়া যান্নূ আন্নাহুম মানিআতুহুম হুসূনুহুম মিনাল্লাহ: আর তারা ভেবেছিল তাদের দুর্গগুলো তাদের আল্লাহর হাত থেকে রক্ষা করবে। বাগাভী মিনাল্লাহর অর্থ করেন আল্লাহর ক্ষমতা থেকে, কুরতুবী করেন তাঁর হুকুম থেকে। এত ভরসার একটা কারণ তাবারী জানান। অবরোধের সময় আবদুল্লাহ ইবন উবাই আর একদল মুনাফিক তাদের সাহায্যের কথা দিয়েছিল। সে সাহায্য আর আসেনি। সা'দী তাকান ভেতরের দিকে। তারা নিজেদের দুর্গ দেখে মুগ্ধ ছিল, আর সেই দুর্গই তাদের ধোঁকায় ফেলেছিল। অথচ সবকিছুর পেছনে ছিল আল্লাহর ফয়সালা, যার সামনে দুর্গ আর কেল্লা কোনো কাজে আসে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Unguarded Door",
          "bn": "যেদিকে পাহারা ছিল না"
        },
        "p": [
          {
            "en": "Fa-atahumu Allahu min haythu lam yahtasibu: then Allah came upon them from where they had not reckoned. At-Tabari, al-Baghawi and al-Qurtubi read it as the command of Allah coming. What was the unreckoned direction? At-Tabari: the terror cast into their hearts when the Prophet ﷺ and his Companions came down upon them. Al-Baghawi: that Allah commanded His Prophet ﷺ to fight and expel them, which they had not expected. Ibn Kathir sets 16:26 beside it, where Allah came at the building of earlier plotters from its foundations.",
            "bn": "ফাআতাহুমুল্লাহু মিন হাইসু লাম ইয়াহতাসিবূ: তারপর আল্লাহ তাদের কাছে এলেন এমন দিক থেকে, যার হিসাব তারা করেনি। তাবারী, বাগাভী ও কুরতুবীর মতে এর মানে আল্লাহর হুকুম এসে পৌঁছাল। সেই অভাবিত দিকটা কী ছিল? তাবারীর উত্তর: নবী ﷺ সাহাবিদের নিয়ে তাদের কাছে নামলেন, আর তাদের অন্তরে ঢেলে দেওয়া হলো ভয়। বাগাভীর উত্তর: আল্লাহ তাঁর নবী ﷺ-কে তাদের সঙ্গে লড়তে ও তাদের বের করে দিতে হুকুম দিলেন, যা তারা আশা করেনি। ইবন কাসীর পাশে রাখেন ১৬:২৬ আয়াত। সেখানে আগের চক্রান্তকারীদের ইমারতে আল্লাহ আঘাত হানেন একেবারে ভিত থেকে।"
          },
          {
            "en": "Wa qadhafa fi qulubihimu al-ru'b: and He cast terror into their hearts. Al-Baghawi and al-Qurtubi tie the terror to the killing of their chief, Ka'b ibn al-Ashraf, and al-Qurtubi gives that same reading of the unreckoned direction from Ibn Jurayj, as-Suddi and Abu Salih. As-Sa'di makes the terror itself the door, the one they never thought to guard while they watched their walls. He calls intense fear Allah's greatest army, against which neither numbers nor equipment avail, and adds that whoever trusts in other than Allah is forsaken.",
            "bn": "ওয়া কাযাফা ফী কুলূবিহিমুর রু'ব: আর তিনি তাদের অন্তরে ভীতি ঢেলে দিলেন। বাগাভী ও কুরতুবী এই ভয়কে যুক্ত করেন তাদের নেতা কা'ব ইবনুল আশরাফের নিহত হওয়ার সঙ্গে। কুরতুবী ইবন জুরাইজ, সুদ্দী ও আবূ সালিহ থেকে অভাবিত দিকটারও একই ব্যাখ্যা আনেন। সা'দীর কাছে ভয়টাই সেই দরজা। তারা দেয়ালের দিকে চোখ রেখেছিল, আর এই দরজায় পাহারা বসানোর কথা মাথায়ই আসেনি। তাঁর ভাষায় প্রবল ভয় হলো আল্লাহর সবচেয়ে বড় বাহিনী। এর সামনে লোকবল বা অস্ত্রশস্ত্র কিছুই কাজে আসে না। তিনি আরও বলেন, আল্লাহ ছাড়া অন্য কিছুর উপর যে ভরসা করে, সে শেষে অসহায় হয়ে পড়ে।"
          },
          {
            "en": "Al-Qurtubi and Ibn Kathir both recall that the Prophet ﷺ was given victory through terror at a month's distance. The saying is general and not attached to this verse. Al-Bukhari records it in his Sahih (335) from Jabir ibn Abdullah, in a hadith where the Prophet ﷺ lists five things given to him that were not given to anyone before him; victory through terror at a month's distance is the first. The hadith is described here, not quoted.",
            "bn": "কুরতুবী ও ইবন কাসীর দুজনেই মনে করিয়ে দেন, এক মাসের পথের দূরত্ব থেকেই শত্রুর মনে ভীতি ঢেলে দিয়ে নবী ﷺ-কে বিজয় দেওয়া হয়েছিল। কথাটা সাধারণ, বিশেষ করে এ আয়াতের সঙ্গে যুক্ত নয়। বুখারী তাঁর সহীহ গ্রন্থে (৩৩৫) জাবির ইবন আবদুল্লাহ (রাঃ) থেকে এটি বর্ণনা করেছেন। সে হাদিসে নবী ﷺ এমন পাঁচটি জিনিসের কথা বলেন, যা তাঁর আগে আর কাউকে দেওয়া হয়নি। এক মাসের দূরত্ব থেকে ভীতি দিয়ে বিজয়, এটাই তার প্রথমটি। এখানে হাদিসটির মর্ম বলা হলো, হুবহু উদ্ধৃতি দেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Houses Taken Apart",
          "bn": "নিজের হাতে খোলা ঘর"
        },
        "p": [
          {
            "en": "Yukhribuna buyutahum: they ruin their houses. At-Tabari reports that most reciters of the Hijaz, Madinah and Iraq read yukhribuna, meaning they leave them empty and ruined, while Abu Amr read yukharribuna, with a doubled ra', meaning they demolish, arguing that Banu an-Nadir did not simply leave their homes but tore them down. At-Tabari prefers the first reading because the authoritative reciters agree on it, and notes that some experts in Arabic held the two forms to mean the same. Al-Baghawi says plainly that their meaning is one.",
            "bn": "ইউখরিবূনা বুয়ূতাহুম: তারা নিজেদের ঘরবাড়ি বিরান করছিল। তাবারী জানান, হিজায, মদীনা ও ইরাকের অধিকাংশ কারী পড়েছেন ইউখরিবূনা। এর অর্থ, ঘর ফেলে চলে যাওয়া, যাতে তা খালি আর বিরান পড়ে থাকে। আবূ আমর পড়েছেন রা-তে তাশদীদ দিয়ে, ইউখাররিবূনা, যার অর্থ ভেঙে ফেলা। তাঁর যুক্তি, বনু নাদির শুধু ঘর ছেড়ে যায়নি, ঘর ভেঙে গেছে। তাবারী প্রথম কিরাআতটিকেই অগ্রাধিকার দেন, কারণ প্রামাণ্য কারীরা এতে একমত। তিনি এটাও উল্লেখ করেন যে আরবি ভাষার কিছু বিশেষজ্ঞের মতে দুই রূপের অর্থ একই। বাগাভী সোজাসুজি বলেন, দুটির অর্থ এক।"
          },
          {
            "en": "What did their own hands do? Az-Zuhri, in at-Tabari, says that once they had made terms, any timber they liked they took, and that was the ruin of the houses. Yazid ibn Ruman, in at-Tabari and Ibn Kathir, says a man would pull down his house around the lintel of his door, put it on his camel's back and go. Ibn Zayd, in at-Tabari, says they tore out even the pegs; al-Baghawi and al-Qurtubi add from him that they did it so the believers would not live in them.",
            "bn": "তাদের নিজেদের হাত কী করেছিল? তাবারীর উদ্ধৃত বর্ণনায় যুহরী বলেন, সন্ধি হয়ে যাওয়ার পর যে কাঠ তাদের পছন্দ হতো, তা-ই তারা খুলে নিত। এভাবেই ঘরগুলো বিরান হলো। তাবারী ও ইবন কাসীরের উদ্ধৃতিতে ইয়াযীদ ইবন রূমান বলেন, তাদের কেউ দরজার চৌকাঠের উপরের কাঠটুকু বের করতে ঘর ভেঙে ফেলত, তারপর তা উটের পিঠে চাপিয়ে রওনা দিত। তাবারীতে ইবন যায়দ বলেন, তারা খুঁটি পর্যন্ত উপড়ে নিয়েছিল। বাগাভী ও কুরতুবী তাঁর থেকে আরও আনেন: কাজটা তারা করেছিল যাতে মু'মিনরা সেসব ঘরে বাস করতে না পারে।"
          },
          {
            "en": "And the hands of the believers? Qatada, in at-Tabari, says the Muslims ruined what faced them from outside while they ruined the houses from within. Ibn Abbas, in at-Tabari, says that whenever the Muslims demolished part of their fortifications, they pulled down their own houses to rebuild what had been breached, and that was their ruin. Al-Qurtubi records az-Zuhri's other reading, that their own hands meant breaking the covenant, and Ibn al-Arabi's remark that this sense is figurative. As-Sa'di: by their transgression they gave the believers power over their homes, and so wronged themselves.",
            "bn": "আর মু'মিনদের হাত? তাবারীর উদ্ধৃত বর্ণনায় কাতাদা বলেন, মুসলিমরা বাইরের দিক থেকে সামনে যা পেত ভাঙত, আর তারা ভাঙত ভেতর থেকে। তাবারীতে ইবন আব্বাসের বর্ণনা: মুসলিমরা যখনই তাদের দুর্গের কোনো অংশ ভাঙত, তারা নিজেদের ঘর খুলে সেই ভাঙা জায়গা আবার গাঁথত। এভাবেই তাদের সর্বনাশ হলো। কুরতুবী যুহরীর আরেকটি ব্যাখ্যাও আনেন। তাতে নিজেদের হাতে ভাঙার মানে চুক্তি ভঙ্গ করা। সেই সঙ্গে ইবনুল আরাবীর মন্তব্য, এ অর্থটা রূপক। সা'দী মূল কথাটা ধরিয়ে দেন: নিজেদের সীমালঙ্ঘনের কারণে তারাই মু'মিনদের হাতে নিজেদের ঘর ভাঙার সুযোগ তুলে দিয়েছিল। ক্ষতিটা তারা করেছিল নিজেদেরই।"
          }
        ]
      },
      {
        "h": {
          "en": "Sight of the Heart",
          "bn": "অন্তরের চোখ"
        },
        "p": [
          {
            "en": "Fa'tabiru ya uli al-absar: so take heed, O people of sight. At-Tabari reads it as: take admonition, you who have understanding, from what Allah brought down on them. Al-absar here, he says, means the sight of hearts, since taking heed happens through them and not through the eyes. Al-Qurtubi gives that sense and another: O you who saw it with your own eyes. Ibn Kathir reads it as: reflect on the end of whoever defies Allah's command, opposes His Messenger and denies His Book.",
            "bn": "ফা'তাবিরূ ইয়া উলিল আবসার: অতএব শিক্ষা নাও, হে দৃষ্টিসম্পন্ন মানুষেরা। তাবারীর ব্যাখ্যায়: হে বোধসম্পন্ন লোকেরা, আল্লাহ তাদের উপর যা নামিয়েছেন তা থেকে উপদেশ নাও। তিনি বলেন, এখানে আবসার মানে অন্তরের দৃষ্টি, কারণ শিক্ষা নেওয়া হয় অন্তর দিয়ে, চোখ দিয়ে নয়। কুরতুবী এ অর্থ দেন, সঙ্গে আরেকটিও: হে তোমরা যারা নিজের চোখে ঘটনাটা দেখেছ। ইবন কাসীরের ব্যাখ্যা: যে আল্লাহর হুকুম অমান্য করে, তাঁর রাসূলের বিরোধিতা করে, তাঁর কিতাবকে মিথ্যা বলে, তার পরিণতি নিয়ে ভাবো।"
          },
          {
            "en": "Al-Qurtubi names forms the lesson takes here: they sought refuge from Allah in fortresses, and He brought them down out of them; and they destroyed their own wealth with their own hands. He closes with a sound proverb: the fortunate one is he who is admonished by another. As-Sa'di reads the command wider. The lesson goes by the generality of the words, not the particular occasion, and the verse commands i'tibar, which he describes as comparing a thing with its like and reflecting on the meanings behind rulings.",
            "bn": "কুরতুবী এখানে শিক্ষার কয়েকটি দিক দেখান। তারা আল্লাহর হাত থেকে বাঁচতে দুর্গে আশ্রয় নিয়েছিল, আর আল্লাহ সেখান থেকেই তাদের নামিয়ে আনলেন। নিজেদের সম্পদ তারা নিজেদের হাতেই ধ্বংস করল। শেষে তিনি একটি প্রসিদ্ধ প্রবাদ আনেন: সৌভাগ্যবান সে, যে অন্যকে দেখে উপদেশ নেয়। সা'দী আদেশটাকে আরও বড় পরিসরে পড়েন। তাঁর মতে শিক্ষা চলে শব্দের ব্যাপকতা ধরে, নির্দিষ্ট উপলক্ষ ধরে নয়। আয়াতটি ই'তিবারের আদেশ দেয়। তিনি এর ব্যাখ্যা দেন এভাবে: এক জিনিসকে তার মতো আরেক জিনিসের সঙ্গে মিলিয়ে দেখা, আর বিধানগুলোর পেছনের অর্থ ও হিকমত নিয়ে চিন্তা করা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Record, Not a Verdict",
          "bn": "ইতিহাস, কারও বিরুদ্ধে রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks only of what it names: one community, in one city, at one moment, and what befell them as the sources report it. It licenses nothing against any living person or community, including the People of the Scripture today. Its own command points inward: take heed. As-Sa'di frames the lesson as Allah's way with those who stubbornly resist the truth and follow their desires, and those words name conduct, not descent. Reading hostility toward a people into it trades its call for an accusation.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে: একটি শহরের একটি জনগোষ্ঠী, একটি নির্দিষ্ট সময়, আর সূত্রগুলোর বর্ণনামতে তাদের উপর যা ঘটেছিল। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে, আজকের কিতাবধারীদের বিরুদ্ধেও, এ আয়াত কোনো কিছুর অনুমতি দেয় না। আয়াতের নিজের আদেশটা ভেতরের দিকে ফেরানো: শিক্ষা নাও। সা'দী শিক্ষাটিকে দেখেন সত্যের সঙ্গে জেদ ধরে থাকা আর প্রবৃত্তির পেছনে চলা লোকদের ব্যাপারে আল্লাহর নিয়ম হিসেবে। তাঁর কথায় নাম আছে আচরণের, বংশের নয়। এ আয়াত থেকে কোনো জাতির প্রতি বিদ্বেষ টেনে বের করলে আয়াতের ডাকটা হারিয়ে যায়, হাতে থাকে শুধু একটা অভিযোগ।"
          },
          {
            "en": "What a reader can carry is closer to home. As-Sa'di notes that the fortresses were the very place from which they expected any breach to come, while the real breach came through their hearts. Most of us build walls of our own: savings, reputation, people we can call on. It asks where the heart rests. A short check at the end of each day fits it: what did I lean on today, and did I lean on it more than on Allah?",
            "bn": "পাঠকের জন্য আসল শিক্ষাটা নিজের ঘরের কাছেই। সা'দী লক্ষ করেন, তারা ভেবেছিল ফাটল এলে আসবে দুর্গের দিক থেকে। অথচ আসল ফাটলটা এল তাদের অন্তর দিয়ে। আমরা অনেকেই নিজের নিজের দেয়াল গড়ি: সঞ্চয়, সুনাম, বিপদে ডাকার মতো চেনা মানুষ। আয়াত জানতে চায়, অন্তরটা ভর দিয়ে আছে কোথায়। প্রতিদিনের শেষে ছোট একটা হিসাব এর সঙ্গে মানায়। আজ আমি কিসের উপর ভর দিয়েছিলাম? আল্লাহর চেয়ে বেশি কি তার উপর?"
          }
        ]
      }
    ]
  },
  "59:3": {
    "sections": [
      {
        "h": {
          "en": "Had It Not Been Written",
          "bn": "যদি লেখা না থাকত"
        },
        "p": [
          {
            "en": "Wa law la an kataba Allahu 'alayhimu l-jala'a la-'adhdhabahum fi d-dunya: and had Allah not written exile for them, He would have punished them in this world. The verse is fourteen Arabic words, and it turns on lawla, had it not been for. Something was in place, and because it was in place, something else did not happen. What was in place was a decree of exile. What did not happen was a harsher punishment in this world. The closing clause then adds what no such decree removes.",
            "bn": "ওয়া লাওলা আন কাতাবাল্লাহু আলাইহিমুল জালাআ লাআযযাবাহুম ফিদ্দুনইয়া: আল্লাহ যদি তাদের জন্য নির্বাসন লিখে না রাখতেন, তবে দুনিয়াতেই তাদের শাস্তি দিতেন। আরবিতে আয়াতটি চৌদ্দ শব্দের, আর এর কেন্দ্রে আছে লাওলা, অর্থাৎ যদি না থাকত। একটা জিনিস আগে থেকে ঠিক করা ছিল, আর সেটা ছিল বলেই আরেকটা জিনিস ঘটেনি। ঠিক করা ছিল নির্বাসনের ফয়সালা। আর যা ঘটেনি, তা হলো দুনিয়ায় এর চেয়ে কঠিন শাস্তি। শেষ অংশে আয়াত এমন এক কথা যোগ করে, যা ওই ফয়সালাও মুছে দেয় না।"
          },
          {
            "en": "The verse follows straight on from 59:2, which tells how He expelled the disbelievers among the People of the Scripture from their homes at the first gathering, and ends with a call to take heed. At-Tabari names the subject in his opening sentence: these Jews of Banu an-Nadir. The article on 59:2 covers the pact, the siege and the houses taken apart, and the article on 59:6 the wealth left behind. This verse asks a narrower question: why exile, and what exile did not settle.",
            "bn": "আয়াতটি সরাসরি ৫৯:২-এর পরে আসে। সেখানে বলা হয়েছে, আহলে কিতাবের কাফিরদের তিনি প্রথম সমাবেশেই তাদের ঘরবাড়ি থেকে বের করে দিয়েছেন, আর শেষে আছে শিক্ষা নেওয়ার ডাক। তাবারী প্রথম বাক্যেই জানিয়ে দেন এরা কারা: বনু নাযীরের এই ইহুদিরা। চুক্তি, অবরোধ আর ঘর ভাঙার কথা আছে ৫৯:২-এর প্রবন্ধে। রেখে যাওয়া সম্পদের কথা আছে ৫৯:৬-এর প্রবন্ধে। এ আয়াতের প্রশ্ন আরও সরু: নির্বাসন কেন, আর নির্বাসনে কোন হিসাবটা মেটেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Settled Before It Came",
          "bn": "আসার আগেই স্থির"
        },
        "p": [
          {
            "en": "Kataba, He wrote. At-Tabari glosses it with two verbs: Allah decreed and wrote exile upon them in Umm al-Kitab, the Mother of the Book. Al-Muyassar likewise pairs writing with decreeing. As-Sa'di presses further: the exile that befell them was written upon them and decreed for them, measured by His measure, a measure that is not exchanged or altered. In each reading the verb means more than a record kept. The outcome was fixed before the events that brought it about.",
            "bn": "কাতাবা, তিনি লিখেছেন। তাবারী শব্দটার ব্যাখ্যা দেন দুটি ক্রিয়া দিয়ে: আল্লাহ উম্মুল কিতাবে তাদের জন্য নির্বাসন ফয়সালা করে লিখে রেখেছিলেন। মুয়াসসারও লেখা আর ফয়সালাকে একসঙ্গে রাখে। সা'দী আরও এক ধাপ এগোন। তাঁর ভাষায়, যে নির্বাসন তাদের উপর এসেছিল, তা তাদের জন্য লেখা ও নির্ধারিত ছিল, আল্লাহর এমন তাকদীরে মাপা, যা বদলায় না, পাল্টায়ও না। তিনটি ব্যাখ্যাতেই ক্রিয়াটি শুধু খাতায় টুকে রাখা নয়। যে ঘটনাগুলোর ভেতর দিয়ে পরিণতিটা এল, তার আগেই পরিণতি স্থির হয়ে ছিল।"
          },
          {
            "en": "A report reaches further back. Ibn Kathir brings from Ibn Abi Hatim a chain through az-Zuhri to 'Urwa ibn az-Zubayr, who tells of the siege and the surrender and then says that the exile had been written upon them in verses of the Torah, and that they were of a clan whom exile had never struck before. That is the statement of this report, carried by az-Zuhri from 'Urwa, and it stands here as theirs. Nothing fetched for this verse names the Torah passage it has in mind.",
            "bn": "একটি বর্ণনা আরও পেছনে নিয়ে যায়। ইবন কাসীর ইবন আবী হাতিম থেকে যুহরী হয়ে উরওয়া ইবনুয যুবাইর পর্যন্ত একটি সনদ আনেন। উরওয়া অবরোধ আর আত্মসমর্পণের কথা বলে জানান, এই নির্বাসন তাওরাতের কয়েকটি আয়াতে তাদের জন্য লেখা ছিল। তিনি আরও বলেন, তারা এমন এক গোত্রের লোক, যাদের উপর এর আগে কখনো নির্বাসন আসেনি। কথাটা এই বর্ণনার, যুহরী তা উরওয়া থেকে বহন করেছেন, আর এখানে তা তাঁদের কথা হিসেবেই থাকছে। তাওরাতের ঠিক কোন অংশের কথা বলা হচ্ছে, এ আয়াতের জন্য সংগ্রহ করা কোনো সূত্রে তার উল্লেখ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Not the Sword?",
          "bn": "তলোয়ার কেন নয়?"
        },
        "p": [
          {
            "en": "Al-Qurtubi, alone among the commentators fetched here, gives a reason for the decree. Had it not been, he writes, that Allah decreed He would exile them from their land, and that they would remain for a while, so that some of them would believe and there would be born to them those who believe. On this reading the exile left room for a future: time for some of them to come to faith, and children yet unborn who would. It stands as al-Qurtubi's explanation, and no other source here repeats it.",
            "bn": "এখানে যাঁদের তাফসীর দেখা হয়েছে, তাঁদের মধ্যে কেবল কুরতুবীই এই ফয়সালার একটা কারণ দেখান। তিনি লেখেন, আল্লাহ যদি এই ফয়সালা না করতেন যে তাদের দেশ থেকে নির্বাসিত করবেন, আর তারা কিছুকাল টিকে থাকবে, যাতে তাদের কেউ কেউ ঈমান আনে এবং তাদের ঘরে এমন সন্তান জন্মায় যারা ঈমান আনবে। এ ব্যাখ্যায় নির্বাসন ভবিষ্যতের জন্য জায়গা খোলা রাখে। কারও কারও ঈমান আনার সময়, আর অনাগত সন্তান যারা ঈমান আনবে। এটা কুরতুবীর ব্যাখ্যা, এখানকার অন্য কোনো সূত্রে তা নেই।"
          },
          {
            "en": "At-Tabari frames it differently. Had Allah not written exile upon them, He would have punished them in this world with killing and captivity; but He lifted from them the worldly punishment of killing, and made their punishment in this world the exile. On his reading the exile was no pardon. It was the punishment, in a lighter form. Ibn Kathir's passage gives the ground for some worldly punishment: Allah had written that He would punish them in the life of this world, besides what He prepared for them in the Hereafter.",
            "bn": "তাবারী বিষয়টা দেখেন অন্যভাবে। আল্লাহ যদি তাদের জন্য নির্বাসন না লিখতেন, তবে দুনিয়াতেই হত্যা ও বন্দিত্ব দিয়ে তাদের শাস্তি দিতেন। কিন্তু তিনি হত্যার শাস্তি তাদের উপর থেকে তুলে নিলেন, আর দুনিয়ায় তাদের শাস্তি বানালেন নির্বাসনকেই। তাঁর পাঠে নির্বাসন মাফ নয়। এটাই ছিল শাস্তি, শুধু হালকা রূপে। ইবন কাসীরের আলোচনায় আছে, দুনিয়ায় কোনো না কোনো শাস্তি কেন ছিলই: আল্লাহ লিখে রেখেছিলেন যে দুনিয়ার জীবনেই তাদের শাস্তি দেবেন, আখিরাতে তাদের জন্য যা প্রস্তুত, তার পাশাপাশি।"
          }
        ]
      },
      {
        "h": {
          "en": "From One Land to Another",
          "bn": "এক দেশ ছেড়ে আরেক দেশে"
        },
        "p": [
          {
            "en": "What is al-jala'? At-Tabari defines it as moving from one place to another, from one town to another, says the people of interpretation said the like, and cites Qatada: people going out from one land to another. Ibn 'Abbas, in a report through the 'Awfi family chain, says it is their being taken out of their land to another land. The same passage adds, under it is said, that al-jala' is flight, and gives the verb in two forms: jala al-qawm, the people left their dwellings, and ajlaytuhum, I made them leave.",
            "bn": "আল-জালা আসলে কী? তাবারী এর সংজ্ঞা দেন এক জায়গা থেকে আরেক জায়গায়, এক শহর থেকে আরেক শহরে সরে যাওয়া। তিনি বলেন, তাফসীরকারেরা এমনটাই বলেছেন, আর কাতাদার কথা আনেন: মানুষের এক দেশ থেকে আরেক দেশে বেরিয়ে যাওয়া। আওফী পরিবারের সনদে ইবন আব্বাস (রাঃ) বলেন, জালা মানে তাদের নিজেদের ভূমি থেকে বের করে অন্য ভূমিতে পাঠানো। একই জায়গায় 'বলা হয়' দিয়ে যোগ করা আছে, জালা মানে পালিয়ে যাওয়া। সেখানে ক্রিয়াটির দুটি রূপও আছে: জালাল কাওম, লোকেরা নিজেরা ঘর ছাড়ল, আর আজলাইতুহুম, আমি তাদের ঘর ছাড়ালাম।"
          },
          {
            "en": "The others keep close to this. Al-Baghawi says simply: going out from the homeland. Al-Qurtubi calls it parting from the homeland, and notes the same pair of forms, jala bi-nafsihi, he left of himself, and ajlahu ghayruhu, another sent him away. Ad-Dahhak, in at-Tabari and in Ibn Kathir, ties the word to the event itself. In Ibn Kathir's wording, He exiled them to Sham and gave every three of them a camel and a water-skin, and he adds: this is the jala'.",
            "bn": "অন্যরাও এর কাছাকাছি থাকেন। বাগাভী সংক্ষেপে বলেন: স্বদেশ থেকে বেরিয়ে যাওয়া। কুরতুবী বলেন: স্বদেশ ছেড়ে যাওয়া। তিনিও ক্রিয়ার একই জোড়া উল্লেখ করেন। জালা বিনাফসিহি মানে সে নিজে চলে গেল, আর আজলাহু গাইরুহু মানে অন্য কেউ তাকে সরিয়ে দিল। দাহহাক শব্দটাকে ঘটনার সঙ্গেই জুড়ে দেন, তাবারী আর ইবন কাসীর দুজনেই তা এনেছেন। ইবন কাসীরের ভাষ্যে, তিনি তাদের শামে নির্বাসনে পাঠালেন, প্রতি তিনজনকে একটি উট আর একটি পানির মশক দিলেন। দাহহাক যোগ করেন: এটাই জালা।"
          },
          {
            "en": "One reading stands apart. Ibn Kathir reports that 'Ikrima said al-jala' is killing, and in another report from him, annihilation. Every other gloss fetched for this verse makes al-jala' a departure, a leaving of one land for another, while 'Ikrima's two reports make it an ending. Ibn Kathir records both without comment and moves on to Qatada's definition. 'Ikrima's reading is set down here as his, beside the others, and the article does not choose between them.",
            "bn": "একটি ব্যাখ্যা বাকিদের থেকে আলাদা। ইবন কাসীর জানান, ইকরিমা বলেছেন জালা মানে হত্যা, আর তাঁর থেকে আরেক বর্ণনায়, বিলুপ্তি। এ আয়াতের জন্য সংগ্রহ করা বাকি সব ব্যাখ্যায় জালা মানে চলে যাওয়া, এক দেশ ছেড়ে আরেক দেশে যাওয়া। ইকরিমার দুই বর্ণনায় তা হয়ে যায় শেষ হয়ে যাওয়া। ইবন কাসীর কোনো মন্তব্য ছাড়াই দুটো উল্লেখ করে কাতাদার সংজ্ঞায় চলে যান। ইকরিমার ব্যাখ্যা এখানে তাঁর নামেই, অন্যদের পাশে রাখা থাকল। প্রবন্ধ এদের কোনোটিকে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "With Households, as a Body",
          "bn": "পরিবারসহ, দল বেঁধে"
        },
        "p": [
          {
            "en": "Al-Qurtubi then sets al-jala' beside al-ikhraj, expulsion, the word family of akhraja, He expelled, in 59:2. Both carry one meaning, removal to a distance, he says, yet they differ in two ways, and he credits the distinction to al-Mawardi. First, al-jala' is a departure together with family and children, while expulsion may happen with the family left in place. Second, al-jala' only ever befalls a group, while expulsion may befall a single person or a group.",
            "bn": "এরপর কুরতুবী জালাকে পাশে রাখেন ইখরাজের, অর্থাৎ বহিষ্কারের। ৫৯:২-এ যে আখরাজা, তিনি বের করে দিলেন, এটা সেই শব্দেরই পরিবার। তিনি বলেন, দূরে সরিয়ে দেওয়ার অর্থে দুটো এক, তবু দুই দিক থেকে আলাদা। এই পার্থক্যের কৃতিত্ব তিনি দেন মাওয়ার্দীকে। প্রথমত, জালা হয় স্ত্রী-সন্তানসহ, আর বহিষ্কারে পরিবার পেছনে থেকেও যেতে পারে। দ্বিতীয়ত, জালা কেবল একটা দলের উপরই আসে, আর বহিষ্কার একজনের উপরও হতে পারে, দলের উপরও।"
          },
          {
            "en": "Held up to that distinction, the two neighbouring verses use two words. 59:2 says He expelled them, a verb that can take one person; 59:3 names what the expulsion was, a whole community leaving with its households. No commentator fetched here draws that link between the two verses in so many words. It is offered as a reading of al-Mawardi's distinction, nothing more. What the distinction does show plainly is the weight of the word: al-jala' uproots families together, not individuals one by one.",
            "bn": "এই পার্থক্য মাথায় রেখে পড়লে পাশাপাশি দুই আয়াতে দুটি শব্দ চোখে পড়ে। ৫৯:২ বলে তিনি তাদের বের করে দিলেন, যে ক্রিয়া একজন মানুষের বেলাতেও খাটে। ৫৯:৩ জানিয়ে দেয় সেই বের করে দেওয়াটা আসলে কী ছিল: একটা গোটা জনগোষ্ঠী ঘরের লোকজন নিয়ে চলে গেল। এখানে দেখা কোনো তাফসীরকার দুই আয়াতের মধ্যে এই যোগসূত্র সরাসরি টানেননি। এটা মাওয়ার্দীর পার্থক্যের আলোয় একটা পাঠ মাত্র। তবে পার্থক্যটা শব্দের ভার স্পষ্ট করে: জালা একজন একজন করে নয়, পুরো পরিবার ধরে উপড়ে ফেলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Killing and Captivity Withheld",
          "bn": "হত্যা আর বন্দিত্ব থেকে রেহাই"
        },
        "p": [
          {
            "en": "La-'adhdhabahum fi d-dunya: He would have punished them in this world. With what? The answers agree. At-Tabari says with killing and captivity, and cites az-Zuhri through Ma'mar to the same effect. Yazid ibn Ruman, through Ibn Ishaq in at-Tabari, says: with the sword. Al-Muyassar gives killing and captivity, and Ibn Kathir gives killing, captivity and the like, naming az-Zuhri from 'Urwa, as-Suddi and Ibn Zayd. As-Sa'di keeps it general: theirs would have been another course, of worldly punishment and exemplary penalty.",
            "bn": "লাআযযাবাহুম ফিদ্দুনইয়া: তিনি দুনিয়াতেই তাদের শাস্তি দিতেন। কী দিয়ে? উত্তরগুলো একই দিকে যায়। তাবারী বলেন হত্যা ও বন্দিত্ব দিয়ে, আর মা'মারের সূত্রে যুহরী থেকেও একই কথা আনেন। ইবন ইসহাকের সূত্রে তাবারীতে ইয়াযীদ ইবন রূমান বলেন: তলোয়ার দিয়ে। মুয়াসসারও বলে হত্যা ও বন্দিত্ব। ইবন কাসীর বলেন হত্যা, বন্দিত্ব আর এ ধরনের কিছু, আর নাম নেন উরওয়া থেকে যুহরীর, সুদ্দীর ও ইবন যায়দের। সা'দী কথাটা সাধারণ রাখেন: তাদের ব্যাপারটা তখন অন্যরকম হতো, দুনিয়ার শাস্তি আর দৃষ্টান্তমূলক সাজায়।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi each add a comparison: with killing and captivity, as was done with Banu Qurayza. That is their comparison, drawn from the later history of Madinah, and the verse itself names no other tribe. A sound report shows that the two tribes did meet different ends, though it is not attached to this verse. Al-Bukhari records it in his Sahih (4028) from Ibn 'Umar, with no separate grading: the Prophet ﷺ exiled Banu an-Nadir and let Qurayza remain, and when Qurayza later fought, their men were killed. It is described here, not quoted.",
            "bn": "কুরতুবী আর বাগাভী দুজনেই একটা তুলনা যোগ করেন: হত্যা ও বন্দিত্ব দিয়ে, যেমনটা বনু কুরাইযার সঙ্গে হয়েছিল। তুলনাটা তাঁদের, মদীনার পরবর্তী ইতিহাস থেকে নেওয়া। আয়াত নিজে অন্য কোনো গোত্রের নাম নেয় না। দুই গোত্রের পরিণতি যে আলাদা হয়েছিল, একটি সহীহ বর্ণনা তা দেখায়, যদিও বর্ণনাটি এ আয়াতের সঙ্গে যুক্ত নয়। বুখারী তাঁর সহীহতে (৪০২৮) ইবন উমার (রাঃ) থেকে এটি এনেছেন, আলাদা কোনো মান উল্লেখ করেননি। নবী ﷺ বনু নাযীরকে নির্বাসন দেন, কুরাইযাকে থাকতে দেন, পরে কুরাইযা যুদ্ধে নামলে তাদের পুরুষদের হত্যা করা হয়। বর্ণনাটির সারকথা এখানে বলা হলো, হুবহু উদ্ধৃত করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Narrations Around the Verse",
          "bn": "আয়াত ঘিরে বর্ণনা"
        },
        "p": [
          {
            "en": "No commentator fetched for this verse attaches a sound hadith to it. What they bring are reports from the Successors and from Ibn 'Abbas. The Ibn 'Abbas report on the terms of the surrender comes through the 'Awfi family chain, in at-Tabari, and in al-Bayhaqi as Ibn Kathir quotes him; ad-Dahhak gives the same terms. Those terms belong to the article on 59:2 and are not retold here. 'Urwa's report on the Torah reaches Ibn Kathir through Ibn Abi Hatim, and its chain stops at 'Urwa.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। তাঁরা যা আনেন, তা তাবেঈদের বর্ণনা আর ইবন আব্বাস (রাঃ)-এর কথা। আত্মসমর্পণের শর্ত নিয়ে ইবন আব্বাসের বর্ণনা এসেছে আওফী পরিবারের সনদে, তাবারীতে, আর বায়হাকীতে, ইবন কাসীর যেভাবে তাঁকে উদ্ধৃত করেছেন। দাহহাকও একই শর্তের কথা বলেন। সেই শর্তগুলো ৫৯:২-এর প্রবন্ধের বিষয়, এখানে আবার বলা হচ্ছে না। তাওরাত নিয়ে উরওয়ার বর্ণনাটি ইবন আবী হাতিমের মাধ্যমে ইবন কাসীরের কাছে পৌঁছেছে, আর এর সনদ উরওয়া পর্যন্ত গিয়েই থেমেছে।"
          },
          {
            "en": "One more report is only mentioned. Al-Bayhaqi, as Ibn Kathir quotes him, adds under it is also narrated, through Ya'qub ibn Muhammad az-Zuhri, a report that the Prophet ﷺ sent Muhammad ibn Maslama to Banu an-Nadir about the time they were given to leave. No grading for it appears in the text fetched here, so its content is not set out and nothing is built on it. The verse's own claim does not depend on any of these reports: exile was written, and a harsher worldly outcome did not come.",
            "bn": "আরেকটি বর্ণনার শুধু উল্লেখ থাকছে। ইবন কাসীরের উদ্ধৃতিতে বায়হাকী 'আরও বর্ণিত আছে' বলে ইয়াকূব ইবন মুহাম্মাদ আয-যুহরীর সূত্রে একটি বর্ণনা যোগ করেন। বিষয়: নবী ﷺ মুহাম্মাদ ইবন মাসলামা (রাঃ)-কে বনু নাযীরের কাছে পাঠিয়েছিলেন, তাদের চলে যাওয়ার সময় নিয়ে। এখানে সংগ্রহ করা লেখায় এর কোনো মান উল্লেখ নেই। তাই এর বিষয়বস্তু খুলে বলা হচ্ছে না, এর উপর কিছু দাঁড় করানোও হচ্ছে না। আয়াতের নিজের কথা এসব বর্ণনার উপর নির্ভর করে না: নির্বাসন লেখা ছিল, আর দুনিয়ায় এর চেয়ে কঠিন পরিণতি আসেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Escape Is Not Acquittal",
          "bn": "রেহাই পাওয়া মানে খালাস নয়"
        },
        "p": [
          {
            "en": "Wa lahum fi l-akhirati 'adhabu n-nar: and in the Hereafter theirs is the punishment of the Fire. Ibn Kathir reads it as fixed and binding, something they cannot avoid. At-Tabari reads the clause as an addition: the Fire, along with the disgrace of this world that came upon them through exile from their land and homes. Yazid ibn Ruman says the same in two words: along with that. The exile, then, was worldly disgrace, and it cancelled nothing of what waited beyond it.",
            "bn": "ওয়া লাহুম ফিল আখিরাতি আযাবুন নার: আর আখিরাতে তাদের জন্য আছে আগুনের শাস্তি। ইবন কাসীর একে পড়েন অবধারিত ও অনিবার্য হিসেবে, যা থেকে তাদের রেহাই নেই। তাবারী অংশটাকে পড়েন বাড়তি কিছু হিসেবে। নিজেদের ভূমি আর ঘরবাড়ি থেকে নির্বাসনের মধ্য দিয়ে দুনিয়ায় যে লাঞ্ছনা তাদের উপর এসেছে, তার সঙ্গে আছে আগুনও। ইয়াযীদ ইবন রূমান একই কথা বলেন দুই শব্দে: তার সঙ্গে। অর্থাৎ নির্বাসন ছিল দুনিয়ার লাঞ্ছনা, আর এর পরে যা অপেক্ষা করছে, তার কিছুই তাতে বাতিল হয়নি।"
          },
          {
            "en": "As-Sa'di turns the clause into a warning against one particular mistake. Even if the severe punishment of this world passed them by, he writes, theirs in the Hereafter is the punishment of the Fire, whose severity none but Allah can know. So let it not cross their minds that their penalty is over and finished, with nothing of it left; what Allah has prepared for them in the Hereafter is greater and graver. On his reading the verse's last clause exists to stop a reprieve being read as an acquittal.",
            "bn": "সা'দী এই অংশকে একটা নির্দিষ্ট ভুলের বিরুদ্ধে সতর্কবাণী বানিয়ে দেন। তিনি লেখেন, দুনিয়ার কঠিন শাস্তি তাদের এড়িয়ে গেলেও আখিরাতে তাদের জন্য আছে আগুনের শাস্তি, যার কঠোরতা আল্লাহ ছাড়া কেউ জানে না। তাই তারা যেন মনেও না আনে যে তাদের সাজা শেষ, চুকেবুকে গেছে, কিছুই আর বাকি নেই। আখিরাতে আল্লাহ তাদের জন্য যা প্রস্তুত রেখেছেন, তা আরও বড়, আরও ভয়াবহ। তাঁর পাঠে আয়াতের শেষ অংশটা আছে এ জন্যই, যাতে অবকাশকে কেউ খালাস ভেবে না বসে।"
          },
          {
            "en": "The next verse, 59:4, gives the reason for all of it: that is because they opposed Allah and His Messenger, and whoever opposes Allah, Allah is severe in penalty. The cause it names is conduct, opposition to Allah and His Messenger, and the verse places the cause there. Later in the surah, 59:11 turns to the hypocrites who promised to go out with them, and 59:16 to the likeness of Shaytan. Both belong to their own verses and are not taken up here.",
            "bn": "পরের আয়াত, ৫৯:৪, এ সবকিছুর কারণ বলে দেয়: এটা এ জন্য যে তারা আল্লাহ ও তাঁর রসূলের বিরোধিতা করেছে, আর যে আল্লাহর বিরোধিতা করে, আল্লাহ শাস্তিদানে কঠোর। আয়াতটি যে কারণের নাম নেয়, তা একটা আচরণ: আল্লাহ ও তাঁর রসূলের বিরোধিতা। কারণটা সে সেখানেই রাখে। সূরার পরের দিকে ৫৯:১১ আসে সেই মুনাফিকদের প্রসঙ্গে, যারা তাদের সঙ্গে বেরিয়ে যাওয়ার কথা দিয়েছিল। আর ৫৯:১৬ আসে শয়তানের দৃষ্টান্ত নিয়ে। দুটোই নিজ নিজ আয়াতের বিষয়, এখানে সেগুলো আলোচনা করা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reprieve Read Rightly",
          "bn": "অবকাশের সঠিক পাঠ"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks of one tribe, Banu an-Nadir, in one city, after a broken pact, as the sources report it. It is a record of what befell them, not a verdict on any people today. It licenses nothing against Jews as a people or against any living person or community, and it gives no warrant for any present-day political claim or act. The comparison with Banu Qurayza belongs to the commentators' history of Madinah and carries no instruction for the present.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বলছে একটি গোত্রের কথা, বনু নাযীর, একটি শহরে, একটি চুক্তি ভাঙার পর, সূত্রগুলো যেভাবে জানায় সেভাবে। এটা তাদের উপর যা ঘটেছিল তার বিবরণ, আজকের কোনো জাতির উপর রায় নয়। ইহুদিদের একটি জাতি হিসেবে, কিংবা আজ বেঁচে থাকা কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে, আয়াতটি কোনো কিছুর অনুমতি দেয় না। বর্তমান কালের কোনো রাজনৈতিক দাবি বা পদক্ষেপের পক্ষেও এ আয়াত কোনো দলিল নয়। বনু কুরাইযার সঙ্গে তুলনাটা তাফসীরকারদের মদীনার ইতিহাসের অংশ, আজকের জন্য তাতে কোনো নির্দেশ নেই।"
          },
          {
            "en": "What a reader can carry is the verse's own turn. A lighter outcome in this world is easy to mistake for approval: a wrong passes, nothing happens, and the heart concludes that all is well. The verse refuses that conclusion. Something can be held back here and still be waiting there. Al-Qurtubi's reading points to the honest use of any reprieve: time in which faith may still come. While life lasts, that door is open, and the delay is a chance to walk through it.",
            "bn": "পাঠক এখান থেকে যা নিতে পারেন, তা আয়াতের নিজের মোড়টাই। দুনিয়ায় হালকা পরিণতিকে সম্মতি ভেবে নেওয়া খুব সহজ। কোনো অন্যায় পার হয়ে যায়, কিছুই ঘটে না, আর মন ধরে নেয় সব ঠিক আছে। আয়াত এই সিদ্ধান্ত মানে না। এখানে কিছু আটকে থাকতে পারে, অথচ ওখানে তা ঠিকই অপেক্ষা করছে। কুরতুবীর ব্যাখ্যা অবকাশের সৎ ব্যবহারের দিকে ইশারা করে: এমন সময়, যার ভেতরে ঈমান এখনো আসতে পারে। যতদিন জীবন আছে, সে দরজা খোলা, আর দেরিটুকু সে দরজা দিয়ে ঢোকার সুযোগ।"
          }
        ]
      }
    ]
  },
  "59:5": {
    "sections": [
      {
        "h": {
          "en": "Palms Between Houses and Wealth",
          "bn": "ঘর আর সম্পদের মাঝখানে খেজুর গাছ"
        },
        "p": [
          {
            "en": "Ma qata'tum min linatin aw taraktumuha qa'imatan 'ala usuliha fa-bi-idhni Allah: whatever palm you cut, or left standing on its roots, it was by Allah's permission. Al-Qurtubi reads ma as the object of the verb, as if to say, whatever thing you cut. The passage has just spoken of houses pulled apart, in 59:2, and will next speak of wealth that came back, in 59:6. Between them stand the trees. The pact, the siege and the terms of departure are told in the reflection on 59:2.",
            "bn": "মা কাতা'তুম মিন লীনাতিন আও তারাকতুমূহা কায়িমাতান আলা উসূলিহা ফাবিইযনিল্লাহ: তোমরা যে খেজুর গাছ কেটেছ, কিংবা যেগুলো শিকড়ের উপর দাঁড়িয়ে থাকতে দিয়েছ, তা আল্লাহর অনুমতিতেই। কুরতুবী 'মা' শব্দটিকে ধরেন ক্রিয়ার কর্ম হিসেবে, যেন বলা হচ্ছে: যা কিছুই তোমরা কেটেছ। এর আগে ৫৯:২ আয়াতে এসেছে ঘরবাড়ি ভাঙার কথা, এর পরে ৫৯:৬ আয়াতে আসছে ফিরে আসা সম্পদের কথা। মাঝখানে দাঁড়িয়ে আছে গাছগুলো। চুক্তি, অবরোধ আর চলে যাওয়ার শর্তের কথা বলা আছে ৫৯:২ আয়াতের আলোচনায়।"
          },
          {
            "en": "The sentence is built on a pair. You cut, or you left: the first verb is an act, the second is holding back from one. Al-Muyassar fills in the second half: you left them standing on their trunks without interfering with them. Then one answer is given to both. The verse does not say who did which, or how many trees fell, or which group had judged better. For those we have only the reports, and they do not all agree.",
            "bn": "বাক্যটি দাঁড়িয়ে আছে একটা জোড়ার উপর। কেটেছ, কিংবা রেখে দিয়েছ। প্রথমটি কাজ করা, দ্বিতীয়টি কাজ থেকে হাত গুটিয়ে রাখা। মুয়াসসার দ্বিতীয় অংশটা খুলে বলে: তোমরা সেগুলোতে হাত না দিয়ে কাণ্ডের উপর দাঁড়িয়ে থাকতে দিয়েছ। তারপর দুটোরই জবাব আসে এক কথায়। কে কাটল আর কে রাখল, কয়টা গাছ পড়ল, কোন দলের বিচার ভালো ছিল, আয়াত তা বলে না। এসব প্রশ্নে আমাদের হাতে আছে শুধু বর্ণনা, আর সব বর্ণনা এক কথা বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Happened at al-Buwayra",
          "bn": "বুওয়াইরায় যা ঘটেছিল"
        },
        "p": [
          {
            "en": "The firmest report is short. Al-Baghawi brings it through al-Bukhari's chain, and Ibn Kathir says both Sahihs carry it. In al-Bukhari (4031): Narrated Ibn `Umar: “Allah's Messenger (ﷺ) had the date-palm trees of Bani Al-Nadir burnt and cut down at a place called Al- Buwaira. Allah then revealed: \"What you cut down of the date-palm trees (of the enemy) Or you left them standing on their stems. It was by Allah's Permission.\" (59.5)” It names the people, the place and the verse. It gives no number and mentions no argument.",
            "bn": "সবচেয়ে মজবুত বর্ণনাটি ছোট। বাগাভী তা আনেন বুখারীর সনদে, আর ইবন কাসীর জানান, দুই সহীহ গ্রন্থেই এটি আছে। বুখারীতে (৪০৩১) ইবন উমর (রাঃ) বলেন: “আল্লাহর রাসূল ﷺ বনু নাযীরের খেজুর গাছ পুড়িয়েছিলেন ও কেটেছিলেন, জায়গাটির নাম বুওয়াইরা। তখন নাযিল হলো: 'তোমরা যে খেজুর গাছ কেটেছ কিংবা শিকড়ের উপর দাঁড়িয়ে থাকতে দিয়েছ, তা আল্লাহর অনুমতিতেই।' (৫৯.৫)” (আমাদের অনুবাদ)। এখানে মানুষগুলোর নাম আছে, জায়গার নাম আছে, আয়াতও আছে। কোনো সংখ্যা নেই, কোনো তর্কের কথাও নেই।"
          },
          {
            "en": "How many trees? Al-Qurtubi records two answers, and both are small. Qatada and ad-Dahhak say six palms were cut and burned. Muhammad ibn Ishaq says one palm was cut and one was burned. Al-Qurtubi first says the Messenger ﷺ ordered it, then words it as done with his approval or by his order, and gives two possible aims: to weaken the besieged, or to clear space. At-Tabari, al-Baghawi and Ibn Kathir speak of an order. Ibn Kathir gives its aim as humbling them and putting fear into their hearts.",
            "bn": "কয়টা গাছ? কুরতুবী দুটি উত্তর আনেন, দুটি সংখ্যাই ছোট। কাতাদা ও দাহহাক বলেন, ছয়টি খেজুর গাছ কাটা ও পোড়ানো হয়েছিল। মুহাম্মাদ ইবন ইসহাক বলেন, একটি কাটা হয়েছিল, একটি পোড়ানো হয়েছিল। কুরতুবী প্রথমে বলেন, রাসূল ﷺ এর আদেশ দিয়েছিলেন। পরে লেখেন, তা হয়েছিল তাঁর সম্মতিতে অথবা তাঁর আদেশে। সম্ভাব্য উদ্দেশ্যও বলেন দুটি: অবরুদ্ধদের দুর্বল করা, অথবা জায়গা ফাঁকা করা। তাবারী, বাগাভী ও ইবন কাসীর আদেশের কথাই বলেন। ইবন কাসীরের ভাষায় উদ্দেশ্য ছিল তাদের হেয় করা আর অন্তরে ভয় ঢোকানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Ten Answers About Linah",
          "bn": "লীনা নিয়ে দশটি মত"
        },
        "p": [
          {
            "en": "The verse does not use the common word for a palm, nakhla, but linah, and its meaning is disputed. At-Tabari lists four views. 'Ikrima, Yazid ibn Ruman, Qatada and az-Zuhri say it is every palm except the 'ajwa. Mujahid, 'Amr ibn Maymun and Ibn Zayd say it is any palm, and Ibn Zayd adds, 'ajwa or otherwise. A report from Ibn 'Abbas calls it one kind of palm. Sufyan says it means their choice palms. At-Tabari himself prefers the first: a palm of any kind, so long as it is not 'ajwa.",
            "bn": "খেজুর গাছের পরিচিত শব্দ নাখলা। আয়াতে সেটি আসেনি, এসেছে লীনা, আর এর অর্থ নিয়ে মতভেদ আছে। তাবারী চারটি মত আনেন। ইকরিমা, ইয়াযীদ ইবন রূমান, কাতাদা ও যুহরী বলেন, আজওয়া ছাড়া সব খেজুর গাছই লীনা। মুজাহিদ, আমর ইবন মাইমূন ও ইবন যায়দ বলেন, যেকোনো খেজুর গাছ। ইবন যায়দ যোগ করেন, আজওয়া হোক বা অন্য কিছু। ইবন আব্বাস (রাঃ)-এর এক বর্ণনায় এটি খেজুর গাছের একটি জাত। সুফিয়ান বলেন, তাদের সেরা খেজুর গাছ। তাবারী নিজে প্রথম মতটিই বেছে নেন: যেকোনো জাতের খেজুর গাছ, যদি তা আজওয়া না হয়।"
          },
          {
            "en": "Al-Qurtubi counts ten views and carries the word further. Abu 'Ubayda leaves out the barni as well as the 'ajwa. Ja'far ibn Muhammad says the reverse of the first view: linah is the 'ajwa alone. Others say a palm close to the ground, or a young shoot, softer than a grown palm, or all trees, since life makes them supple. Al-Asma'i says it is the daqal. The name of Ibn 'Abbas stands behind several of these, through different reports: in at-Tabari the palm other than 'ajwa, in al-Qurtubi all palms.",
            "bn": "কুরতুবী গুনে দেখান দশটি মত, আর শব্দটি তাঁর তালিকায় আরও ছড়িয়ে যায়। আবু উবাইদা আজওয়ার সঙ্গে বারনীকেও বাদ দেন। জাফর ইবন মুহাম্মাদ বলেন প্রথম মতের ঠিক উল্টো: লীনা মানে কেবল আজওয়া। কেউ বলেন মাটির কাছাকাছি খেজুর গাছ। কেউ বলেন চারাগাছ, যা বড় গাছের চেয়ে নরম। কেউ বলেন সব গাছই, কারণ প্রাণ থাকায় তা নমনীয়। আসমাঈর মতে এটি দাকাল। ইবন আব্বাস (রাঃ)-এর নাম আলাদা আলাদা বর্ণনায় একাধিক মতের সঙ্গে এসেছে: তাবারীতে আজওয়া ছাড়া খেজুর গাছ, কুরতুবীতে সব খেজুর গাছ।"
          },
          {
            "en": "Two roots are offered. In the first, linah comes from lawn, a colour or kind, the w turning to y after the i before it; al-Akhfash insists on this and rejects the other. Al-Mahdawi records both, the second being lana, to be soft. Ibn al-'Arabi sides with az-Zuhri and Malik, who except the 'ajwa, because they knew their own town and its trees best and the derivation supports them. As-Sa'di judges it soundest that the name covers all palms. The verse's point does not wait on the answer.",
            "bn": "শব্দটির মূল নিয়েও দুটি কথা আছে। প্রথমটিতে লীনা এসেছে লাওন থেকে, মানে রং বা জাত। আগের ই-ধ্বনির কারণে ওয়াও বদলে ইয়া হয়েছে। আখফাশ এটাই জোর দিয়ে বলেন, অন্যটি মানেন না। মাহদাবী দুটোই আনেন, দ্বিতীয়টি লানা, মানে নরম হওয়া। ইবনুল আরাবী যুহরী ও মালিকের পক্ষে, যাঁরা আজওয়াকে বাদ রাখেন। তাঁর যুক্তি, নিজেদের শহর আর তার গাছপালা তাঁরাই ভালো চিনতেন, শব্দের মূলও তাঁদের পক্ষে। সা'দীর কাছে সবচেয়ে সঠিক হলো, নামটি সব খেজুর গাছকেই বোঝায়। আয়াতের মূল কথা অবশ্য এ উত্তরের অপেক্ষায় থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Dearer Than a Servant",
          "bn": "সেবকের চেয়েও প্রিয় গাছ"
        },
        "p": [
          {
            "en": "Why would a few trees matter so much? Al-Baghawi passes on Muqatil's description. Linah, he says, was a palm whose dates were deep yellow, so clear that the stone showed from outside, and so soft that the tooth sank in. They were among their finest dates and the ones they liked most. One such palm cost as much as a servant, and was dearer to them. When they saw the trees being cut, it was hard on them.",
            "bn": "কয়েকটা গাছে এত কী আসে যায়? বাগাভী মুকাতিলের একটি বিবরণ আনেন। তাঁর মতে লীনা এমন খেজুর গাছ, যার ফল গাঢ় হলুদ। এত স্বচ্ছ যে বাইরে থেকে আঁটি দেখা যায়, এত নরম যে দাঁত বসে যায়। তাদের সেরা খেজুরগুলোর একটি ছিল এটি, পছন্দেরও শীর্ষে। এমন একটি গাছের দাম ছিল একজন সেবকের দামের সমান, আর তাদের কাছে গাছটি ছিল সেবকের চেয়েও প্রিয়। সেই গাছ কাটা পড়তে দেখে তাদের খুব কষ্ট হয়েছিল।"
          },
          {
            "en": "As-Sa'di looks at the same trees as a matter of strength. The palms, he writes, were the substance of their power, and their being unable to save them made their complete helplessness known. This sits close to what 59:2 says about walls: there the fortresses they counted on did not hold; here the orchard was not saved.",
            "bn": "সা'দী গাছগুলোকে দেখেন শক্তির দিক থেকে। তিনি লেখেন, খেজুর গাছই ছিল তাদের শক্তির মূল উপাদান। সেগুলো বাঁচাতে না পারায় তাদের পুরো অসহায়ত্ব প্রকাশ হয়ে পড়ে। ৫৯:২ আয়াতে দেয়াল নিয়ে যা বলা হয়েছে, এ কথা তার খুব কাছাকাছি। সেখানে ভরসা ছিল দুর্গের উপর, দুর্গ টেকেনি। এখানে খেজুর বাগান, তাও রক্ষা পায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Charge Called From the Walls",
          "bn": "দুর্গ থেকে ছোড়া অভিযোগ"
        },
        "p": [
          {
            "en": "At-Tabari gives two accounts of why the verse came. The first is from Yazid ibn Ruman, through Ibn Ishaq. When the palms were cut and burned, the besieged called out to the Prophet ﷺ that he used to forbid corruption and blame whoever did it; what then of cutting palms and burning them? Ibn Kathir relates the same from Yazid, Qatada and Muqatil ibn Hayyan. In al-Qurtubi's telling they ask whether he had found, in what Allah sent down to him, leave for corruption in the land.",
            "bn": "আয়াতটি কেন নাযিল হলো, তাবারী তার দুটি বিবরণ দেন। প্রথমটি ইবন ইসহাকের মাধ্যমে ইয়াযীদ ইবন রূমানের। গাছ কাটা ও পোড়ানো শুরু হলে অবরুদ্ধরা নবী ﷺ-কে ডেকে বলল, আপনি তো ফাসাদ করতে নিষেধ করতেন, যে করত তাকে দোষ দিতেন। তাহলে খেজুর গাছ কাটা আর পোড়ানো কেন? ইবন কাসীর একই কথা আনেন ইয়াযীদ, কাতাদা ও মুকাতিল ইবন হাইয়ান থেকে। কুরতুবীর বর্ণনায় তারা জানতে চায়, আল্লাহ যা নাযিল করেছেন তাতে তিনি কি জমিনে ফাসাদের অনুমতি পেয়েছেন?"
          },
          {
            "en": "The commentaries read here do not bring in 2:205 at this point; setting it beside the charge is this article's own observation. There a man is condemned for striving to destroy crops and living things, and the verse ends: Allah does not love corruption. So the charge leaned on a principle the Qur'an itself holds, and the reply does not call spoiling orchards a small matter. At-Tabari's words are that it was by Allah's command, and it was not corruption. In Qatada's report the taunt itself is, did Allah permit you corruption? The verse answers with the same word, permission.",
            "bn": "এখানে পড়া তাফসীরগুলো এ জায়গায় ২:২০৫ আয়াতের কথা তোলে না। অভিযোগটির পাশে আয়াতটি রাখা এ লেখার নিজের পর্যবেক্ষণ। সেখানে এক লোকের নিন্দা করা হয়েছে, সে শস্য আর প্রাণ ধ্বংস করতে ছোটে। আয়াতটি শেষ হয় এভাবে: আল্লাহ ফাসাদ পছন্দ করেন না। অর্থাৎ অভিযোগটি যে নীতির উপর ভর করেছিল, কুরআন নিজেই তা মানে। জবাবেও বাগান নষ্ট করাকে মামুলি ব্যাপার বলা হয়নি। তাবারীর কথায়, তা ছিল আল্লাহর আদেশে, আর তা ফাসাদ ছিল না। কাতাদার বর্ণনায় খোঁচাটাই ছিল এ রকম: আল্লাহ কি তোমাদের ফাসাদের অনুমতি দিয়েছেন? আয়াতও জবাব দেয় সেই একই শব্দে, অনুমতি।"
          }
        ]
      },
      {
        "h": {
          "en": "Some Cut, Some Held Back",
          "bn": "কেউ কাটলেন, কেউ থামলেন"
        },
        "p": [
          {
            "en": "The second account looks inside the Muslim camp. Qatada says that some cut the palms that day while others held back, disliking that it should be corruption. Mujahid says some of the Emigrants forbade others to cut, saying these were only spoils that would come to the Muslims. Al-Baghawi and al-Qurtubi give both voices. Some said, do not cut, for it is from what Allah has returned to us; others said, rather, let us anger them by cutting. The verb in the first saying, afa'a, also opens 59:6.",
            "bn": "দ্বিতীয় বিবরণটি তাকায় মুসলিমদের নিজেদের ভেতরে। কাতাদা বলেন, সেদিন মুসলিমদের কেউ গাছ কাটলেন, আর কেউ হাত গুটিয়ে রাখলেন, কারণ কাজটা ফাসাদ হয়ে যাক, তা তাঁরা চাননি। মুজাহিদ বলেন, মুহাজিরদের কেউ কেউ অন্যদের কাটতে মানা করলেন। তাঁদের কথা, এ তো মুসলিমদেরই গনীমত হবে। বাগাভী ও কুরতুবী দুই পক্ষের কথাই আনেন। এক পক্ষ বলল, কেটো না, এ তো আল্লাহ আমাদের যা ফিরিয়ে দিয়েছেন তারই অংশ। অন্য পক্ষ বলল, বরং কেটে ওদের জ্বালা ধরাই। প্রথম কথাটির ক্রিয়া আফাআ, ৫৯:৬ আয়াতের শুরুতেও আছে সেটিই।"
          },
          {
            "en": "Notice that those who held back did so for different reasons: some feared it would be corruption, others did not want to lose what would come to the Muslims. Ma'arif al-Qur'an says that it was those who had cut who later felt guilty and asked the Messenger ﷺ whether they had sinned. At-Tirmidhi (3303) has a report from Ibn 'Abbas on the Muslims' questions about their cutting and their leaving; he grades it hasan gharib and notes that some relate it without Ibn 'Abbas, so it is only mentioned here.",
            "bn": "খেয়াল করুন, যাঁরা থেমেছিলেন তাঁদের কারণও এক ছিল না। কারও ভয় ছিল কাজটা ফাসাদ হয়ে যাবে, কেউ চাননি মুসলিমদের হাতে আসতে যাওয়া সম্পদ নষ্ট হোক। মাআরিফুল কুরআন বলে, যাঁরা কেটেছিলেন তাঁরাই পরে অপরাধবোধে ভুগলেন আর রাসূল ﷺ-কে জিজ্ঞেস করলেন তাঁদের গুনাহ হয়েছে কি না। কাটা আর রেখে দেওয়া নিয়ে মুসলিমদের প্রশ্নের একটি বর্ণনা ইবন আব্বাস (রাঃ) থেকে তিরমিযীতে (৩৩০৩) আছে। তিনি একে হাসান গরীব বলেছেন এবং জানিয়েছেন, কেউ কেউ তা ইবন আব্বাসের নাম ছাড়াই বর্ণনা করেন। তাই এখানে শুধু উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "One Permission Over Two Acts",
          "bn": "দুই কাজের উপর এক অনুমতি"
        },
        "p": [
          {
            "en": "Fa-bi-idhni Allah. At-Tabari: by Allah's command you cut what you cut and left what you left. Al-Qurtubi also glosses idhn as command, and al-Muyassar says permission and command. Ibn Kathir spreads the word wider: all of it, the cut and the left, was by Allah's permission, His will, His power and His pleasure. Mujahid states the effect on the two groups. The Qur'an came confirming those who had forbidden the cutting and clearing those who had cut of sin. On his telling, neither group is left with blame.",
            "bn": "ফাবিইযনিল্লাহ। তাবারী বলেন, তোমরা যা কেটেছ আর যা রেখেছ, আল্লাহর আদেশেই কেটেছ আর রেখেছ। কুরতুবীও ইযন শব্দের অর্থ করেন আদেশ, আর মুয়াসসার বলে অনুমতি ও আদেশ। ইবন কাসীর শব্দটিকে আরও ছড়িয়ে দেন: কাটা আর রেখে দেওয়া, সবই আল্লাহর অনুমতি, ইচ্ছা, কুদরত ও সন্তুষ্টিতে। দুই দলের জন্য এর ফল কী, মুজাহিদ তা বলে দেন। যাঁরা কাটতে মানা করেছিলেন, কুরআন তাঁদের কথাকে সত্য বলল। আর যাঁরা কেটেছিলেন, তাঁদের গুনাহ থেকে মুক্ত জানাল। তাঁর বর্ণনায় কোনো দলের উপরই দোষ থাকে না।"
          },
          {
            "en": "Where had the permission come from? Ma'arif al-Qur'an observes that neither act had been an explicit command of Allah, though other reports mention an order from the Prophet ﷺ. At most, it says, they may have asked the Prophet's ﷺ leave, and the Qur'an then calls his permission Allah's permission. It takes this as a sign of the authority Allah gave His Messenger ﷺ, and points ahead to 59:7, where the believers are told to take what he gives them. That clause is taken up in the reflection on 59:7.",
            "bn": "অনুমতিটা এল কোথা থেকে? মাআরিফুল কুরআন লক্ষ করে, দুই কাজের কোনোটিই আল্লাহর স্পষ্ট আদেশ হিসেবে আগে আসেনি, যদিও উপরে দেখা অন্য বর্ণনায় নবী ﷺ-এর আদেশের কথা আছে। বড়জোর তাঁরা নবী ﷺ-এর অনুমতি নিয়ে থাকতে পারেন, আর কুরআন তাঁর সেই অনুমতিকেই বলছে আল্লাহর অনুমতি। আল্লাহ তাঁর রাসূলকে ﷺ যে কর্তৃত্ব দিয়েছেন, কিতাবটি একে তারই নিদর্শন ধরে। সঙ্গে ইশারা করে সামনের ৫৯:৭ আয়াতের দিকে, যেখানে মুমিনদের বলা হয়েছে রাসূল যা দেন তা নিতে। ওই কথাটি নিয়ে আলোচনা আছে ৫৯:৭ আয়াতে।"
          },
          {
            "en": "Scholars also asked what the verse says about honest disagreement. Al-Qurtubi reports al-Mawardi finding in it evidence that everyone who strives to reach a ruling is right, and al-Kiya at-Tabari saying so too, though he adds that they took the ruling from the Prophet's ﷺ silence on seeing it. Ibn al-'Arabi calls that inference void: there is no independent reasoning while the Messenger ﷺ is present. Ma'arif words it differently: where qualified people differ, neither side is counted sinful. No side is taken here.",
            "bn": "সৎ মতভেদ নিয়ে আয়াতটি কী বলে, আলিমরা সে প্রশ্নও তুলেছেন। কুরতুবী জানান, মাওয়ার্দী এতে প্রমাণ দেখেন যে প্রত্যেক মুজতাহিদই সঠিক। আলকিয়া তাবারীও তা বলেন, তবে যোগ করেন, নবী ﷺ দেখে চুপ থেকেছিলেন, আর তাঁরা বিধানটা নিয়েছিলেন সেই সম্মতি থেকেই। ইবনুল আরাবীর মতে এ সিদ্ধান্ত বাতিল, কারণ রাসূল ﷺ উপস্থিত থাকতে ইজতিহাদ চলে না। মাআরিফুল কুরআন বলে অন্যভাবে: যোগ্য লোকেরা ভিন্ন মত দিলে কোনো পক্ষই গুনাহগার নয়। এখানে কোনো পক্ষ নেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Named for Conduct, Not Descent",
          "bn": "নামটা কাজের, বংশের নয়"
        },
        "p": [
          {
            "en": "The verse adds a purpose: wa li-yukhziya al-fasiqin, and so that He might disgrace the defiant. At-Tabari explains the verb as bringing low, and the people as those who go out from obedience to Allah and oppose His command and His prohibition; he says they are Banu an-Nadir. Yazid ibn Ruman puts the two halves together: by Allah's command it was cut, and it was not corruption but a retribution from Allah. As-Sa'di ties the disgrace to this world, in the loss they could not prevent.",
            "bn": "আয়াত এবার একটা উদ্দেশ্য যোগ করে: ওয়া লিইউখযিয়াল ফাসিকীন, আর যাতে তিনি ফাসিকদের লাঞ্ছিত করেন। তাবারী ক্রিয়াটির অর্থ করেন হীন করা। ফাসিক তাঁর ব্যাখ্যায় তারা, যারা আল্লাহর আনুগত্য থেকে বেরিয়ে যায়, তাঁর আদেশ ও নিষেধের বিরোধিতা করে। তিনি বলেন, এখানে তারা বনু নাযীর। ইয়াযীদ ইবন রূমান দুই অংশ জুড়ে দেন: গাছ কাটা হয়েছিল আল্লাহর আদেশে, আর তা ফাসাদ ছিল না, ছিল আল্লাহর পক্ষ থেকে শাস্তি। সা'দী লাঞ্ছনাটিকে যুক্ত করেন এ দুনিয়ার সঙ্গে, যে ক্ষতি তারা ঠেকাতে পারেনি তার মধ্যে।"
          },
          {
            "en": "The word chosen describes conduct. Fisq is a going out, and at-Tabari's gloss says what was gone out from: obedience. The sentence does not name a people or a descent. In 59:19 the same word is given to those who forgot Allah, and it is the believers who are warned not to become like them.",
            "bn": "যে শব্দটি এসেছে, তা আচরণের বিবরণ। ফিসক মানে বেরিয়ে যাওয়া। কী থেকে বেরিয়ে যাওয়া, তাবারীর ব্যাখ্যা তা বলে দেয়: আনুগত্য থেকে। বাক্যটিতে কোনো জাতি বা বংশের নাম নেই। এ সূরাতেই পরে ৫৯:১৯ আয়াতে একই শব্দ এসেছে তাদের জন্য, যারা আল্লাহকে ভুলে গিয়েছিল। সেখানে সতর্ক করা হচ্ছে মুমিনদেরই, তারা যেন ওদের মতো না হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Siege, Not a Charter",
          "bn": "এক অবরোধের কথা, ঢালাও ছাড়পত্র নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks of one siege, of one tribe in Madinah, under the Messenger's ﷺ own eyes, and of a handful of trees as the reports count them. It licenses nothing against Jews as a people, or against any living person or community. Nor does this page draw from it any rule about destroying trees, crops or property in war. This act was cleared by revelation, and no one today can claim a verse sent down to clear his own.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বলছে একটি অবরোধের কথা, মদীনার একটি গোত্রের কথা, যা ঘটেছিল স্বয়ং রাসূল ﷺ-এর চোখের সামনে। বর্ণনার হিসাবে গাছও হাতে গোনা কয়েকটি। ইহুদি জাতি কিংবা আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। যুদ্ধে গাছ, ফসল বা সম্পদ নষ্ট করার কোনো বিধানও এ লেখা এখান থেকে টানছে না। কাজটি যে ফাসাদ ছিল না, সে ঘোষণা এসেছিল ওহীতে। নিজের কাজকে নির্দোষ বলতে আয়াত নেমেছে, আজ কেউ এমন দাবি করতে পারে না।"
          },
          {
            "en": "On that wider question the jurists differed, and the books read here show it. At-Tirmidhi adds a note after his version of Ibn 'Umar's report (1552), paraphrased here from the Arabic: some scholars saw no harm in cutting trees and pulling down forts, while others disliked it, and that is al-Awza'i's view. He also gives the views of ash-Shafi'i, Ahmad and Ishaq. Al-Qurtubi reports two positions from the books of Malik's school, and Ma'arif those of Abu Hanifa and Ibn al-Humam, who restricts it. That is reported, not settled, here; it belongs to qualified scholars.",
            "bn": "বড় প্রশ্নটিতে ফকীহরা একমত নন, এখানে পড়া কিতাবগুলোতেই তা দেখা যায়। তিরমিযী ইবন উমর (রাঃ)-এর বর্ণনাটির নিজস্ব পাঠ (১৫৫২) আনার পর একটি মন্তব্য যোগ করেন। আরবি থেকে তার সারকথা আমাদের ভাষায় এই: কিছু আলিম গাছ কাটা ও দুর্গ ভাঙায় দোষ দেখেননি, আর কেউ কেউ তা অপছন্দ করেছেন, আওযাঈর মতও তা-ই। শাফিঈ, আহমাদ ও ইসহাকের মতও জানান। কুরতুবী মালিকের মাযহাবের কিতাব থেকে দুটি মত আনেন। মাআরিফুল কুরআন আনে আবু হানীফার মত, আর ইবনুল হুমামের মত, যিনি একে শর্তে বেঁধে দেন। মতভেদটা এখানে শুধু জানানো হলো, মীমাংসা করা হলো না। সে কাজ যোগ্য আলিমদের।"
          },
          {
            "en": "What a reader can carry is smaller and nearer. Two groups of believers stood before the same trees and could not agree. Each had a reason, and by these reports neither was at ease: some feared doing wrong, and some asked afterwards whether they had. Revelation named what each had done and gave both one answer. No verse will come for our disputes. But we can borrow the unease, asking whether Allah permits what we are about to do, and the restraint, not calling a sincere believer sinful for leaving standing what we cut down.",
            "bn": "পাঠক যা সঙ্গে নিতে পারেন, তা আরও ছোট, আরও কাছের। একই গাছের সামনে দাঁড়িয়ে মুমিনদের দুই দল একমত হতে পারেননি। প্রত্যেকের কারণ ছিল। এসব বর্ণনায় কেউই নিশ্চিন্ত ছিলেন না। কেউ ভয় পেয়েছেন অন্যায় হয়ে যাবে বলে, কেউ পরে জানতে চেয়েছেন অন্যায় হয়ে গেল কি না। ওহী দুই দলের কাজেরই নাম নিল, আর দুটোরই জবাব দিল এক। আমাদের মতবিরোধে কোনো আয়াত নামবে না। তবু সেই অস্বস্তিটা আমরা ধার নিতে পারি: যা করতে যাচ্ছি, আল্লাহ কি তার অনুমতি দেন? আর নিতে পারি সেই সংযম: আমি যা কেটেছি, কোনো আন্তরিক মুমিন তা দাঁড় করিয়ে রাখলে তাকে গুনাহগার না বলা।"
          }
        ]
      }
    ]
  },
  "59:6": {
    "sections": [
      {
        "h": {
          "en": "Returned to Rightful Hands",
          "bn": "হকদারের কাছে ফিরে আসা"
        },
        "p": [
          {
            "en": "Wa ma afa'a Allahu 'ala rasulihi minhum: and what Allah returned to His Messenger from them. At-Tabari glosses afa'a as radda, gave back, and supports it from ordinary usage: fa'a ash-shay'u 'ala fulan is said when a thing returns to someone, and afa'tuhu 'alayhi when I return it to him. Al-Baghawi and al-Qurtubi give the same sense, radda, and al-Baghawi adds that the verb means it returned.",
            "bn": "ওয়া মা আফাআল্লাহু আলা রাসূলিহি মিনহুম: আর আল্লাহ তাদের কাছ থেকে যা তাঁর রাসূলের দিকে ফিরিয়ে দিয়েছেন। তাবারী আফাআ-র অর্থ করেন রাদ্দা, অর্থাৎ ফিরিয়ে দিলেন। প্রমাণ দেন আরবদের সাধারণ বুলি থেকে: কোনো জিনিস কারও কাছে ফিরে এলে বলা হয় ফাআশ শাইউ আলা ফুলান, আর আমি তা তার কাছে ফিরিয়ে দিলে বলা হয় আফা'তুহু আলাইহি। বাগাভী ও কুরতুবীও একই অর্থ দেন, রাদ্দা। বাগাভী যোগ করেন, ক্রিয়াটির মানে ফিরে আসা।"
          },
          {
            "en": "Why call wealth a return? As-Sa'di answers from the jurists. In their usage, he writes, fai' is wealth taken from disbelievers rightfully, without fighting, like this wealth its owners fled and left in fear of the Muslims. It was named fai' because it returned from those who had no right to it to those with the fuller right in it. Ibn Kathir's definition is close: all wealth taken from disbelievers without fighting, without spurring horse or camel, like the wealth of Banu an-Nadir. Al-Muyassar adds one word to the same definition: rightfully.",
            "bn": "সম্পদকে ফেরত আসা বলা হলো কেন? সা'দী উত্তর দেন ফকীহদের পরিভাষা থেকে। তাঁদের ভাষায় ফাই হলো কাফিরদের এমন সম্পদ, যা যুদ্ধ ছাড়াই ন্যায়সংগতভাবে নেওয়া হয়েছে। যেমন এই সম্পদ, যা মুসলিমদের ভয়ে মালিকেরা ফেলে পালিয়ে গিয়েছিল। এর নাম ফাই, কারণ যাদের এতে হক ছিল না, তাদের কাছ থেকে তা ফিরে এসেছে তাদের কাছে, যাদের হক এতে বেশি। ইবন কাসীরের সংজ্ঞাও কাছাকাছি: কাফিরদের যে সম্পদ যুদ্ধ ছাড়া, ঘোড়া বা উট না ছুটিয়ে নেওয়া হয়, যেমন বনু নাযীরের সম্পদ। মুয়াসসার একই সংজ্ঞায় একটি শব্দ জোড়ে: ন্যায়সংগতভাবে।"
          },
          {
            "en": "Ma'arif al-Qur'an, in a note by Muhammad Taqi Usmani, draws the line the whole passage depends on. Fai' is property that comes into Muslim hands without fighting; ghanimah, booty, is property taken by fighting. Banu an-Nadir's property came without fighting, he writes, which is why the word is not rendered as booty. The next verse, 59:7, opens with the same verb and names who has a right in such wealth, and the list runs on to 59:10.",
            "bn": "মাআরিফুল কুরআনে মুহাম্মাদ তাকী উসমানীর একটি টীকা সেই সীমারেখা টেনে দেয়, যার উপর পুরো অংশটা দাঁড়িয়ে আছে। যুদ্ধ ছাড়া যে সম্পদ মুসলিমদের হাতে আসে, তা ফাই। আর যুদ্ধ করে যা নেওয়া হয়, তা গনীমত। বনু নাযীরের সম্পদ এসেছিল যুদ্ধ ছাড়াই, তাই তিনি শব্দটির অনুবাদ গনীমত করেননি। পরের আয়াত, ৫৯:৭, একই ক্রিয়া দিয়ে শুরু হয় এবং জানায় এমন সম্পদে কাদের হক আছে। সেই তালিকা চলে ৫৯:১০ পর্যন্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "No Mount Was Spurred",
          "bn": "কোনো বাহন ছোটাতে হয়নি"
        },
        "p": [
          {
            "en": "Fa-ma awjaftum 'alayhi min khaylin wa la rikab: for it you spurred neither horse nor camel. At-Tabari explains awjaftum as awda'tum, you drove your mounts at speed. Al-Qurtubi defines al-ijaf as haste in travel and gives the usage: wajafa al-faras, the horse hastened, and awjaftuhu, I set it going and tired it. He cites a line of Tamim ibn Muqbil for it. Al-Baghawi agrees: wajif is speed of travel, in horse and camel alike.",
            "bn": "ফামা আওজাফতুম আলাইহি মিন খাইলিন ওয়ালা রিকাব: এর জন্য তোমরা না ঘোড়া ছুটিয়েছ, না উট। তাবারী আওজাফতুম-এর ব্যাখ্যা করেন আওদা'তুম দিয়ে, অর্থাৎ তোমরা বাহন জোরে হাঁকিয়েছ। কুরতুবী ঈজাফের সংজ্ঞা দেন চলার পথে তাড়াহুড়া। তিনি ব্যবহারটাও দেখান: ঘোড়া দ্রুত ছুটলে বলা হয় ওয়াজাফাল ফারাস, আর আমি তাকে ছুটিয়ে ক্লান্ত করলে আওজাফতুহু। প্রমাণ হিসেবে তামীম ইবন মুকবিলের একটি পঙক্তিও আনেন। বাগাভীও একমত: ওয়াজীফ মানে দ্রুত চলা, ঘোড়া ও উট দুটোর বেলাতেই।"
          },
          {
            "en": "Rikab are camels. At-Tabari says so plainly, Ibn Kathir glosses the word the same way, and al-Qurtubi adds that its singular is rahila; al-Baghawi specifies the camels that carry the riders. As-Sa'di widens the verb into a picture: you did not muster, hurry or gather in force. You did not tire yourselves to obtain it, he says, neither in your own persons nor in your animals. Instead Allah cast terror into their hearts, and the wealth came to you clean and without toil.",
            "bn": "রিকাব মানে উট। তাবারী কথাটা সোজাসুজি বলেন, ইবন কাসীরও শব্দটির একই অর্থ দেন। কুরতুবী যোগ করেন, এর একবচন রাহিলা। বাগাভী নির্দিষ্ট করে বলেন, সেই উট যা লোকজনকে বয়ে নেয়। সা'দী ক্রিয়াটিকে একটা ছবিতে মেলে ধরেন: তোমরা লোক জড়ো করোনি, তাড়াহুড়া করোনি, দলবল নিয়ে চড়াও হওনি। তাঁর কথায়, এ সম্পদ পেতে তোমাদের কষ্ট করতে হয়নি, না নিজেদের শরীরে, না পশুর পিঠে। বরং আল্লাহ তাদের অন্তরে ত্রাস ঢেলে দিলেন, আর সম্পদটা তোমাদের হাতে এল নির্ঝঞ্ঝাট, বিনা খাটুনিতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Minhum: Which People?",
          "bn": "মিনহুম: কোন লোকেরা?"
        },
        "p": [
          {
            "en": "Minhum, from them: who are they? Most of the commentators answer Banu an-Nadir. At-Tabari gives it as his own explanation, from the wealth of Banu an-Nadir, and reports the same from Yazid ibn Ruman through Ibn Ishaq. Ibn Kathir, al-Baghawi, al-Qurtubi, al-Muyassar and as-Sa'di say the same. On this reading the verse follows straight on from the expulsion told in 59:2. The verses between, 59:3 to 59:5, have their own place.",
            "bn": "মিনহুম, তাদের কাছ থেকে: কারা তারা? বেশিরভাগ মুফাসসিরের উত্তর, বনু নাযীর। তাবারী এটাকে নিজের ব্যাখ্যা হিসেবে দেন, অর্থাৎ বনু নাযীরের সম্পদ থেকে। ইবন ইসহাকের সূত্রে ইয়াযীদ ইবন রূমান থেকেও একই কথা বর্ণনা করেন। ইবন কাসীর, বাগাভী, কুরতুবী, মুয়াসসার ও সা'দীও তা-ই বলেন। এ পাঠে আয়াতটি ৫৯:২-এ বলা বহিষ্কারের কাহিনির সোজা পরের ধাপ। মাঝের ৫৯:৩ থেকে ৫৯:৫ আয়াতগুলোর আলোচনা সেগুলোর জায়গাতেই।"
          },
          {
            "en": "At-Tabari also records, under wa qad qila, it has been said, that the wealth of Qurayza is meant. Ad-Dahhak says the words about horses and camels mean the day of Qurayza. Mujahid says Allah reminds them that He helped them without mounts or equipment at Qurayza and Khaybar, and that what Allah returned to His Messenger from Qurayza was assigned to the emigrants of Quraysh. A report from Ibn 'Abbas in at-Tabari has Allah command His Prophet ﷺ to march on Qurayza and an-Nadir, and counts Khaybar, Fadak and Arab villages in this wealth, with Yanbu' after them.",
            "bn": "তাবারী 'বলা হয়েছে' কথাটি দিয়ে আরেকটি মতও আনেন: এখানে কুরাইযার সম্পদ বোঝানো হয়েছে। দাহহাক বলেন, ঘোড়া আর উটের কথাটা কুরাইযার দিনের কথা। মুজাহিদ বলেন, আল্লাহ তাদের মনে করিয়ে দিচ্ছেন যে কুরাইযা ও খাইবারে তিনি বাহন ও অস্ত্রশস্ত্র ছাড়াই তাদের সাহায্য করেছেন। আর কুরাইযা থেকে আল্লাহ তাঁর রাসূলকে যা ফিরিয়ে দিয়েছেন, তা নির্ধারিত হয়েছিল কুরাইশের মুহাজিরদের জন্য। তাবারীতে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনায় আছে, আল্লাহ তাঁর নবী ﷺ-কে কুরাইযা ও নাযীরের দিকে যাত্রার আদেশ দেন। সেই বর্ণনা এ সম্পদের মধ্যে গণ্য করে খাইবার, ফাদাক আর আরবদের কিছু জনপদ, তারপর ইয়াম্বু।"
          },
          {
            "en": "Az-Zuhri, in at-Tabari, points elsewhere again: the Prophet ﷺ made terms with the people of Fadak and other villages, which he named but az-Zuhri says he did not retain, while he was besieging another people, and they sent to him asking for terms. So the commentators give Banu an-Nadir as the verse's plain meaning, while some reports reach to Qurayza, Khaybar and Fadak. The verse itself says only minhum, from them.",
            "bn": "তাবারীতে যুহরী আবার অন্য দিকে ইশারা করেন। নবী ﷺ তখন আরেক গোত্রকে অবরোধ করে রেখেছিলেন। সে সময় ফাদাকবাসী আর আরও কিছু জনপদের লোকেরা তাঁর কাছে সন্ধির প্রস্তাব পাঠায়, আর তিনি তাদের সঙ্গে সন্ধি করেন। জনপদগুলোর নাম তিনি বলেছিলেন, কিন্তু যুহরী জানান, সেগুলো তাঁর মনে নেই। মোটকথা, মুফাসসিরেরা আয়াতের সরল অর্থ হিসেবে বনু নাযীরকেই ধরেন, আর কিছু বর্ণনা কুরাইযা, খাইবার ও ফাদাক পর্যন্ত গড়ায়। আয়াত নিজে শুধু বলে মিনহুম, তাদের কাছ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Miles on Foot",
          "bn": "পায়ে হেঁটে দুই মাইল"
        },
        "p": [
          {
            "en": "At-Tabari explains that the Muslims met no war in it and bore no expense, for the people were right beside them, in their own town. Al-Qurtubi reports from al-Farra' that the place lay two miles from Madinah, so they walked there and rode neither horse nor camel, except the Prophet ﷺ, who rode a camel, or, as is also said, a donkey led by a halter of palm fibre. He took it by terms, al-Qurtubi adds.",
            "bn": "তাবারী ব্যাখ্যা করেন, এতে মুসলিমদের কোনো যুদ্ধের মুখোমুখি হতে হয়নি, কোনো খরচও বইতে হয়নি। লোকগুলো ছিল তাদের পাশেই, তাদের নিজেদের শহরে। কুরতুবী ফাররা থেকে বর্ণনা করেন, জায়গাটা ছিল মদীনা থেকে দুই মাইল দূরে। তাই সবাই পায়ে হেঁটে গিয়েছিলেন, কেউ ঘোড়া বা উটে চড়েননি। শুধু নবী ﷺ একটি উটে চড়েছিলেন। অন্য বর্ণনায়, খেজুরের আঁশের লাগাম পরানো একটি গাধায়। কুরতুবী আরও বলেন, জায়গাটা তিনি হাতে নেন সন্ধির মাধ্যমে।"
          },
          {
            "en": "Qatada, in at-Tabari, puts it in a sentence: you crossed no valley to reach it and made no march to it; they were orchards of Banu an-Nadir, a provision with which Allah fed His Messenger. The report from Ibn 'Abbas adds that the Muslims had few horses or riding camels in those days. Ibn Kathir says the Muslims did not meet the enemy in single combat or assault; Banu an-Nadir came down from the terror Allah put in their hearts, out of awe of the Messenger ﷺ.",
            "bn": "তাবারীতে কাতাদা কথাটা এক বাক্যে বলেন: সেখানে পৌঁছাতে তোমাদের কোনো উপত্যকা পার হতে হয়নি, কোনো সফরও করতে হয়নি। সেগুলো ছিল বনু নাযীরের বাগান, আল্লাহ তাঁর রাসূলকে খাওয়ানোর জন্য যা দিয়েছিলেন। ইবন আব্বাস (রাঃ)-এর বর্ণনা যোগ করে, সে সময় মুসলিমদের ঘোড়া আর সওয়ারির উট ছিল খুব কম। ইবন কাসীর বলেন, মুসলিমরা শত্রুর সঙ্গে দ্বন্দ্বযুদ্ধে বা হামলায় নামেননি। রাসূল ﷺ-এর প্রতাপে আল্লাহ বনু নাযীরের অন্তরে যে ত্রাস ঢেলে দিয়েছিলেন, তার চাপেই তারা দুর্গ থেকে নেমে আসে।"
          },
          {
            "en": "Al-Qurtubi also records a different account, introduced with qila, it is said. On this account they were besieged for some days and there was fighting, and then they made terms to leave. Yet al-Qurtubi adds that there was no fighting in the true sense, only its beginnings and the siege, and Allah assigned the wealth to His Messenger ﷺ. The two accounts differ over whether blows were exchanged at all. Both agree that the wealth came by terms of departure, not by a battle won.",
            "bn": "কুরতুবী 'বলা হয়' দিয়ে ভিন্ন একটি বর্ণনাও আনেন। সে বর্ণনামতে তারা কয়েক দিন অবরুদ্ধ ছিল, লড়াইও হয়েছিল, তারপর তারা চলে যাওয়ার শর্তে সন্ধি করে। তবু কুরতুবী যোগ করেন, প্রকৃত অর্থে কোনো যুদ্ধ হয়নি। হয়েছিল কেবল অবরোধ আর যুদ্ধের সূচনামাত্র, আর আল্লাহ সম্পদটা তাঁর রাসূল ﷺ-এর জন্য নির্দিষ্ট করে দেন। দুই বর্ণনার অমিল এখানে যে আদৌ হাতাহাতি হয়েছিল কি না। তবে দুটোই একমত, সম্পদটা এসেছিল চলে যাওয়ার শর্তে করা সন্ধি থেকে, কোনো যুদ্ধজয় থেকে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked to Share It Out",
          "bn": "ভাগ করে দেওয়ার আবেদন"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi give the occasion. When Banu an-Nadir left, the Muslims asked the Prophet ﷺ to divide the wealth among them. In al-Baghawi's words, they asked him to divide it among them as he did with the spoils of Khaybar. Allah made clear in this verse, al-Baghawi says, that it is fai', for which they had spurred neither horse nor camel, crossed no distance, suffered no hardship and met no war.",
            "bn": "কুরতুবী ও বাগাভী আয়াতটির প্রেক্ষাপট জানান। বনু নাযীর চলে যাওয়ার পর মুসলিমরা নবী ﷺ-এর কাছে আবেদন করেন, সম্পদটা যেন তাঁদের মধ্যে ভাগ করে দেওয়া হয়। বাগাভীর ভাষায়, তাঁরা চেয়েছিলেন, খাইবারের গনীমত যেভাবে ভাগ করেছিলেন, এটাও যেন সেভাবে ভাগ করেন। বাগাভী বলেন, এ আয়াতে আল্লাহ স্পষ্ট করে দিলেন যে এটা ফাই। এর জন্য তাঁরা ঘোড়া বা উট ছোটাননি, দীর্ঘ পথ পাড়ি দেননি, কষ্ট সহেননি, যুদ্ধের মুখেও পড়েননি।"
          },
          {
            "en": "The verse then says where the wealth went. Al-Baghawi and al-Qurtubi both conclude that Allah made Banu an-Nadir's wealth the Prophet's ﷺ alone, to place where he wished. At-Tabari draws it from the closing clause: as Allah gave Muhammad ﷺ power over Banu an-Nadir, what came to him by terms, without horse or camel, was his alone, to deal with as he saw fit. It reached him by treaty, at-Tabari says, not by force, which would have brought division.",
            "bn": "এরপর আয়াত জানায়, সম্পদটা কোথায় গেল। বাগাভী ও কুরতুবী দুজনেই এই সিদ্ধান্তে পৌঁছান: আল্লাহ বনু নাযীরের সম্পদ একান্তভাবে নবী ﷺ-এর জন্য রেখেছিলেন, তিনি যেখানে চান সেখানে রাখার জন্য। তাবারী এ কথা বের করেন আয়াতের শেষাংশ থেকে। আল্লাহ যেমন মুহাম্মাদ ﷺ-কে বনু নাযীরের উপর আধিপত্য দিলেন, তেমনি সন্ধির মাধ্যমে, ঘোড়া বা উট ছাড়া যা তাঁর হাতে এল, তা কেবল তাঁরই, যেভাবে ভালো মনে করেন সেভাবে কাজে লাগানোর জন্য। তাবারী বলেন, তা তাঁর কাছে এসেছিল চুক্তির মাধ্যমে, শক্তি খাটিয়ে নয়। শক্তি খাটিয়ে নিলে তা ভাগ করতে হতো।"
          },
          {
            "en": "Being his did not mean it stayed with him. Ibn Kathir says the Prophet ﷺ disposed of it as he wished and returned it to the Muslims in works of righteousness and the public good. How it was divided among the emigrants is taken up at 59:9, and who has a right in fai' generally is the work of 59:7. Al-Qurtubi adds two side details: a sword given, it is said, to Sa'd ibn Mu'adh, and two men of Banu an-Nadir who accepted Islam and so kept their wealth.",
            "bn": "তাঁর হওয়া মানে তাঁর কাছেই আটকে থাকা নয়। ইবন কাসীর বলেন, নবী ﷺ নিজের ইচ্ছামতো তা ব্যবহার করেছেন এবং নেকির কাজে ও জনকল্যাণে তা মুসলিমদের কাছেই ফিরিয়ে দিয়েছেন। মুহাজিরদের মধ্যে তা কীভাবে ভাগ হয়েছিল, সে আলোচনা ৫৯:৯-এ। আর সাধারণভাবে ফাইয়ে কাদের হক, তা ৫৯:৭-এর বিষয়। কুরতুবী পাশাপাশি দুটি খুঁটিনাটি জানান। একটি তলোয়ার, বলা হয়, সা'দ ইবন মুআয (রাঃ)-কে দেওয়া হয়েছিল। আর বনু নাযীরের দুজন লোক ইসলাম গ্রহণ করায় নিজেদের সম্পদ রেখে দিতে পেরেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Year's Provision, Then Arms",
          "bn": "বছরের খরচ, বাকিটা প্রস্তুতিতে"
        },
        "p": [
          {
            "en": "The clearest witness to how the Prophet ﷺ used this wealth is a report from 'Umar. Al-Qurtubi cites it from Sahih Muslim; Ibn Kathir says the Group, apart from Ibn Majah, collected it; al-Baghawi brings the longer form through al-Bukhari's chain. The article on 59:7 gives at-Tabari's summary of it. Here it is whole, in Muslim's wording (1757): 'Umar said, “The properties abandoned by Banu Nadir were the ones which Allah bestowed upon His Apostle for which no expedition was undertaken either with cavalry or camelry.”",
            "bn": "এ সম্পদ নবী ﷺ কীভাবে ব্যবহার করেছিলেন, তার সবচেয়ে স্পষ্ট সাক্ষ্য উমর (রাঃ)-এর একটি বর্ণনা। কুরতুবী এটা উদ্ধৃত করেন সহীহ মুসলিম থেকে। ইবন কাসীর বলেন, ইবন মাজাহ ছাড়া সিহাহ সংকলকেরা সবাই এটা এনেছেন। আর বাগাভী এর দীর্ঘ রূপটি আনেন বুখারীর সনদে। ৫৯:৭-এর প্রবন্ধে তাবারীর দেওয়া এর সারকথা আছে। এখানে পুরোটা মুসলিমের ভাষায় (১৭৫৭): উমর (রাঃ) বলেন, “বনু নাযীর যে সম্পদ ফেলে গিয়েছিল, তা ছিল সেই সম্পদ যা আল্লাহ তাঁর রাসূলকে দিয়েছিলেন, যার জন্য ঘোড়া বা উট নিয়ে কোনো অভিযান চালানো হয়নি।”"
          },
          {
            "en": "“These properties were particularly meant for the Prophet (ﷺ). He would meet the annual expenditure of his family from the income thereof, and would spend what remained for purchasing horses and weapons as preparation for Jihad.” In the Arabic, 'Umar repeats the verse's own phrase. What was the Prophet's alone was not hoarded: after a year's provision for his household, the rest went to readiness in Allah's cause.",
            "bn": "“এ সম্পদ বিশেষভাবে নবী ﷺ-এর জন্য নির্দিষ্ট ছিল। এর আয় থেকে তিনি পরিবারের সারা বছরের খরচ মেটাতেন, আর যা বাকি থাকত, তা দিয়ে জিহাদের প্রস্তুতির জন্য ঘোড়া ও অস্ত্র কিনতেন।” আরবি পাঠে উমর (রাঃ) আয়াতের শব্দগুলোই হুবহু ফিরিয়ে আনেন। যা একান্ত নবী ﷺ-এর ছিল, তা তিনি জমিয়ে রাখেননি। পরিবারের এক বছরের খরচ রেখে বাকিটা গেছে আল্লাহর পথে প্রস্তুতির কাজে।"
          },
          {
            "en": "The same wealth was later the subject of a long hearing before 'Umar, which al-Baghawi and Ibn Kathir report at length; it is not taken up here. Qatada, in at-Tabari, also relays a saying attributed to the Prophet ﷺ on how the wealth of towns is ruled, introduced only with the words it was mentioned to us. It comes without a connected chain and with no grading, so it is noted here and nothing is built on it.",
            "bn": "পরে এই সম্পদ নিয়েই উমর (রাঃ)-এর সামনে দীর্ঘ এক শুনানি হয়েছিল, বাগাভী ও ইবন কাসীর যা বিস্তারিত বর্ণনা করেন। এখানে তা তোলা হচ্ছে না। তাবারীতে কাতাদাও নবী ﷺ-এর নামে একটি কথা বর্ণনা করেন, জনপদের সম্পদের বিধান নিয়ে। তবে তা শুরু হয় শুধু 'আমাদের কাছে উল্লেখ করা হয়েছে' কথাটি দিয়ে। এর কোনো অবিচ্ছিন্ন সনদ নেই, কোনো মানও নির্ধারিত নেই। তাই এখানে শুধু উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Power Over Whom He Wills",
          "bn": "যার উপর চান, আধিপত্য দেন"
        },
        "p": [
          {
            "en": "Wa lakinna Allaha yusallitu rusulahu 'ala man yasha': but Allah gives His messengers power over whom He wills. The verse began with His Messenger, singular, and here says His messengers, plural, so the sentence reaches beyond this one event. Al-Muyassar reads it as power over whom He wills of His enemies, who then yield to them without fighting. Al-Qurtubi likewise glosses whom He wills as of His enemies.",
            "bn": "ওয়ালাকিন্নাল্লাহা ইউসাল্লিতু রুসুলাহু আলা মাই ইয়াশা: বরং আল্লাহ তাঁর রাসূলদের যার উপর চান আধিপত্য দেন। আয়াত শুরু হয়েছিল একবচনে, তাঁর রাসূল। এখানে এসে বলা হলো বহুবচনে, তাঁর রাসূলগণ। ফলে বাক্যটি এই একটি ঘটনার গণ্ডি ছাড়িয়ে যায়। মুয়াসসার এর অর্থ করেন, তাঁর শত্রুদের মধ্যে যার উপর তিনি চান, আর তারা যুদ্ধ ছাড়াই রাসূলদের কাছে নতি স্বীকার করে। কুরতুবীও 'যার উপর চান' কথাটির ব্যাখ্যা দেন, তাঁর শত্রুদের মধ্যে।"
          },
          {
            "en": "Mujahid, as at-Tabari and al-Qurtubi report him, hears in the verse a reminder: Allah tells them that He helped them without mounts and without equipment. As-Sa'di links the two halves of the verse. The wealth came because Allah cast terror into their hearts, he says, and that is why the verse goes on to say that Allah gives His messengers power. The believers' part was to walk a short way. The outcome was in Allah's hand.",
            "bn": "তাবারী ও কুরতুবী মুজাহিদের যে কথা বর্ণনা করেন, তাতে তিনি আয়াতের মধ্যে একটা স্মরণ করিয়ে দেওয়া শুনতে পান: আল্লাহ তাদের জানাচ্ছেন, বাহন আর অস্ত্রশস্ত্র ছাড়াই তিনি তাদের সাহায্য করেছেন। সা'দী আয়াতের দুই অংশকে জুড়ে দেন। তাঁর কথায়, সম্পদটা এসেছিল কারণ আল্লাহ তাদের অন্তরে ত্রাস ঢেলে দিয়েছিলেন, আর সে কারণেই আয়াত এরপর বলে যে আল্লাহ তাঁর রাসূলদের আধিপত্য দেন। মুমিনদের ভাগে ছিল অল্প একটু পথ হাঁটা। পরিণামটা ছিল আল্লাহর হাতে।"
          },
          {
            "en": "Wa Allahu 'ala kulli shay'in qadir: and Allah has power over all things. Ibn Kathir: He is all-powerful, not overcome and not resisted; He is the Subduer of everything. As-Sa'di: it belongs to the completeness of His power that nothing which would hold out against Him can do so, and nothing strong can be mighty apart from Him. At-Tabari closes his reading with the same clause: nothing He wills is beyond Him, and by that power He gave His Prophet ﷺ authority over Banu an-Nadir's wealth.",
            "bn": "ওয়াল্লাহু আলা কুল্লি শাইয়িন কাদীর: আর আল্লাহ সব কিছুর উপর ক্ষমতাবান। ইবন কাসীর বলেন, তিনি সর্বশক্তিমান। কেউ তাঁকে পরাস্ত করতে পারে না, কেউ তাঁকে ঠেকাতেও পারে না। তিনি সব কিছুর উপর প্রবল। সা'দী বলেন, তাঁর ক্ষমতা পূর্ণ বলেই কেউ তাঁকে রুখে দাঁড়াতে পারে না, আর তাঁকে বাদ দিয়ে কোনো শক্তিধর নিজের জোরে টিকে থাকতে পারে না। তাবারী আয়াতের ব্যাখ্যা শেষ করেন এই অংশ দিয়েই: তিনি যা চান, তার কোনোটাই তাঁর সাধ্যের বাইরে নয়। সেই ক্ষমতাতেই তিনি তাঁর নবী ﷺ-কে বনু নাযীরের সম্পদের উপর আধিপত্য দিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What Was Never Ridden For",
          "bn": "যার জন্য ঘোড়া ছোটাতে হয়নি"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what befell one tribe, Banu an-Nadir, in Madinah, as the sources report it, and the ruling on one kind of wealth in the Prophet's ﷺ lifetime. It licenses nothing against Jews as a people or against any living person or community, as the reflection on 59:2 already says. Nor is it a charter for any present-day claim on land, property or a state's treasury.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে মদীনার একটি গোত্র, বনু নাযীরের উপর যা ঘটেছিল, সূত্রগুলো যেভাবে বর্ণনা করে। আর বর্ণনা করে নবী ﷺ-এর জীবদ্দশায় এক ধরনের সম্পদের বিধান। ইহুদিদের একটি জাতি হিসেবে, কিংবা আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে, এ আয়াত কোনো কিছুর অনুমতি দেয় না। ৫৯:২-এর আলোচনায় কথাটা আগেই বলা হয়েছে। আজকের দিনে কোনো ভূমি, সম্পত্তি বা রাষ্ট্রীয় কোষাগারের উপর দাবি তোলার সনদও এটা নয়।"
          },
          {
            "en": "What a reader can carry is nearer home. The verse separates what was won by effort from what was simply given, and the believers who asked for a share are told which kind this was. Most of what any of us holds was never ridden for: the body we woke in, the faith we were raised on, a door that opened before we reached it. The question the verse leaves is whether we count such things as our earnings, and whether we spend them where the Giver directs.",
            "bn": "পাঠকের জন্য আসল শিক্ষাটা নিজের ঘরের কাছেই। আয়াতটি আলাদা করে দেয় খেটে অর্জন করা জিনিস আর এমনি দেওয়া জিনিসকে। যাঁরা ভাগ চেয়েছিলেন, তাঁদের জানিয়ে দেওয়া হলো, এটা দ্বিতীয় ধরনের। আমাদের প্রত্যেকের হাতে যা আছে, তার বেশিরভাগের জন্যই কখনো ঘোড়া ছোটাতে হয়নি। যে শরীরে আজ সকালে জেগে উঠেছি, যে ঈমানের মধ্যে বড় হয়েছি, পৌঁছানোর আগেই খুলে যাওয়া কোনো দরজা। আয়াত প্রশ্ন রেখে যায়: এগুলোকে কি আমরা নিজের রোজগার বলে ধরি? আর যিনি দিয়েছেন, তাঁর দেখানো পথে কি খরচ করি?"
          }
        ]
      }
    ]
  },
  "59:7": {
    "sections": [
      {
        "h": {
          "en": "Wealth That Came Back",
          "bn": "যে সম্পদ ফিরে এল"
        },
        "p": [
          {
            "en": "The verse begins almost as the previous verse did. In 59:6 Allah spoke of what He gave back to His Messenger from them, for which you spurred neither horse nor camel. Here the opening repeats, ma afa'a Allahu 'ala rasulihi, but the source widens to min ahl al-qura, from the people of the towns, and the verse now names who the wealth is for. Ma'arif al-Qur'an derives afa'a from fay', a return, the word also used for the afternoon shade as it turns back east.",
            "bn": "আগের আয়াত যেভাবে শুরু হয়েছিল, এ আয়াতও প্রায় সেভাবেই শুরু। ৫৯:৬ আয়াতে আল্লাহ বলেছিলেন, তাদের কাছ থেকে তিনি যা তাঁর রসূলকে ফিরিয়ে দিয়েছেন, তার জন্য তোমরা ঘোড়াও ছোটাওনি, উটও না। এখানে সেই শুরুর কথাটাই ফিরে আসে, মা আফাআল্লাহু আলা রসূলিহী। তবে উৎসটা বড় হয়ে যায়: মিন আহলিল কুরা, জনপদবাসীদের কাছ থেকে। আর এবার আয়াত বলে দেয়, সম্পদটা কাদের জন্য। মাআরিফুল কুরআন আফাআ শব্দটিকে ফায় থেকে এনেছে, যার মানে ফিরে আসা। বিকেলে বস্তুর ছায়া যখন পুবের দিকে ঘুরে যায়, তাকেও ফায় বলা হয়।"
          },
          {
            "en": "Ma'arif adds why the wealth carries that name: its ownership returns to its real Owner, Allah. Which towns? Al-Baghawi and al-Qurtubi both report from Ibn Abbas: Qurayza and an-Nadir, Fadak, Khaybar and the villages of 'Urayna, with al-Qurtubi's version adding Yanbu'. Ibn Kathir reads it as every land taken in this way, its ruling being that of Banu an-Nadir's property, and as-Sa'di reads it as holding after the Messenger's time too.",
            "bn": "এ সম্পদের নাম কেন ফায়, মাআরিফুল কুরআন তারও কারণ দেখায়: এর মালিকানা ফিরে যায় আসল মালিক আল্লাহর কাছে। কোন জনপদের কথা? বাগাভী ও কুরতুবী দুজনেই ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: কুরাইযা ও নাদীর, ফাদাক, খাইবার আর উরাইনার গ্রামগুলো। কুরতুবীর বর্ণনায় ইয়াম্বুও আছে। ইবন কাসীর এর আওতা বাড়িয়ে বলেন, এভাবে যত ভূখণ্ড হাতে আসবে, সবগুলোর বিধান বনু নাদীরের সম্পদের বিধানের মতো। সা'দীও বলেন, রসূলের যুগের পরেও এ বিধান বহাল থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Six Names on the Purse",
          "bn": "থলির গায়ে ছয়টি নাম"
        },
        "p": [
          {
            "en": "The list is the same six that 8:41 gives for the fifth of the spoils: Allah, the Messenger, the near kin, orphans, the needy and the wayfarer. Ma'arif says Allah's name stands first by way of blessing, marking the wealth as lawful and pure, and attributes this to al-Hasan al-Basri, Qatada, 'Ata', Ibrahim, ash-Sha'bi and the commentators generally. Al-Muyassar and as-Sa'di both say the share of Allah and His Messenger is spent on the general welfare of the Muslims.",
            "bn": "তালিকাটা হুবহু সেই ছয়টি নাম, যা ৮:৪১ আয়াতে গনীমতের এক-পঞ্চমাংশের জন্য এসেছে: আল্লাহ, রসূল, নিকটাত্মীয়, ইয়াতীম, মিসকীন আর মুসাফির। মাআরিফুল কুরআনের মতে আল্লাহর নাম সবার আগে এসেছে বরকতের জন্য। এতে বোঝা যায়, সম্পদটি হালাল ও পবিত্র। এ মত তারা হাসান বসরী, কাতাদা, আতা, ইবরাহীম, শা'বী এবং সাধারণভাবে তাফসীরকারদের দিকে সম্বন্ধ করে। মুয়াসসার ও সা'দী দুজনেই বলেন, আল্লাহ ও তাঁর রসূলের অংশটি খরচ হয় মুসলিমদের সার্বিক কল্যাণে।"
          },
          {
            "en": "Who are dhu al-qurba, the near kin? At-Tabari, al-Muyassar and as-Sa'di answer: the Prophet's kin of Banu Hashim and Banu al-Muttalib. As-Sa'di explains why Banu al-Muttalib joined them and the rest of Banu Abd Manaf did not: they shared the mountain pass with Banu Hashim when Quraysh agreed to boycott them. Al-Qurtubi gives another reason: they were barred from sadaqa, so a right in the fay' was made for them. Al-Qurtubi records a dispute over their rich: most give to them, as it is their right; Malik gives only to their poor.",
            "bn": "যুল কুরবা, অর্থাৎ নিকটাত্মীয় কারা? তাবারী, মুয়াসসার ও সা'দী একই উত্তর দেন: নবী ﷺ-এর আত্মীয়দের মধ্যে বনু হাশিম ও বনু মুত্তালিব। বনু আবদে মানাফের বাকিরা বাদ পড়ল, অথচ বনু মুত্তালিব কেন যুক্ত হলো, সা'দী তার কারণও বলেন। কুরাইশ যখন তাদের বয়কটের চুক্তি করেছিল, তখন বনু মুত্তালিব বনু হাশিমের সঙ্গে গিরিপথে অবরুদ্ধ জীবন ভাগ করে নিয়েছিল। কুরতুবী আরেকটি কারণ দেন: তাদের জন্য সদকা নিষিদ্ধ, তাই ফায়ে তাদের হক রাখা হয়েছে। তাদের ধনীরাও অংশ পাবে কি না, কুরতুবী সে মতভেদও উল্লেখ করেন। অধিকাংশের মতে পাবে, কারণ এটা তাদের হক। ইমাম মালিকের মতে শুধু তাদের দরিদ্ররা পাবে।"
          },
          {
            "en": "At-Tabari defines the rest with care. The orphans are the needy children of the Muslims who have no wealth; as-Sa'di adds that an orphan is a child who has lost his father and has not reached maturity. The needy are those who carry both want and the humiliation of having to ask. The wayfarer is the traveller left stranded, provided his journey is not in disobedience to Allah. Al-Muyassar describes him as the stranger on the road whose provision has run out and whose wealth is cut off from him.",
            "bn": "বাকিদের সংজ্ঞা তাবারী যত্ন করে দেন। ইয়াতীম হলো মুসলিমদের অভাবী শিশু, যাদের কোনো সম্পদ নেই। সা'দী যোগ করেন, ইয়াতীম সে, যার বাবা নেই এবং যে এখনো সাবালক হয়নি। মিসকীন তারা, যাদের উপর অভাব আর হাত পাতার লাঞ্ছনা দুটোই একসঙ্গে চেপে বসেছে। মুসাফির সেই পথিক, যে পথে আটকে পড়েছে, তবে শর্ত হলো তার সফর আল্লাহর নাফরমানির জন্য নয়। মুয়াসসারের বর্ণনায় সে এমন বিদেশি পথিক, যার পাথেয় ফুরিয়ে গেছে আর নিজের সম্পদ থেকেও সে বিচ্ছিন্ন।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Wealth Is Meant Here?",
          "bn": "এখানে কোন সম্পদের কথা?"
        },
        "p": [
          {
            "en": "At-Tabari notes that scholars differed over which wealth this verse means. Ma'mar said it had reached him that it was the jizya and the kharaj of the towns. Yazid ibn Ruman, through Ibn Ishaq, took it as wealth won by fighting and taken by force. Qatada said the fay' first went to these classes, and that this was then abrogated by 8:41, which gives four-fifths of spoils to those who fought. And some later jurists read it as explaining how the treaty wealth of 59:6 is divided.",
            "bn": "তাবারী শুরুতেই জানান, এ আয়াতে কোন ধরনের সম্পদ বোঝানো হয়েছে, তা নিয়ে আলেমদের মধ্যে মতভেদ আছে। মা'মার বলেন, তাঁর কাছে খবর পৌঁছেছে যে এটা জনপদগুলোর জিযিয়া ও খারাজ। ইবন ইসহাকের সূত্রে ইয়াযীদ ইবন রূমানের মতে এটা যুদ্ধ করে জোরপূর্বক হাতে আসা সম্পদ। কাতাদা বলেন, শুরুতে ফায় এই শ্রেণিগুলোর জন্যই ছিল, পরে ৮:৪১ আয়াত তা রহিত করে, যেখানে গনীমতের চার-পঞ্চমাংশ যোদ্ধাদের দেওয়া হয়েছে। আর পরবর্তী যুগের কিছু ফকীহ বলেছেন, ৫৯:৬ আয়াতে সন্ধির মাধ্যমে আসা যে সম্পদের কথা, এ আয়াত তারই বণ্টন বুঝিয়ে দিচ্ছে।"
          },
          {
            "en": "At-Tabari's own view is that this verse rules on a different wealth. What 59:6 describes Allah gave His Messenger alone, and he cites Umar's report: Banu an-Nadir's property was the Prophet's own, he took his family's provision for a year from it and put the rest into the wealth of Allah. A verse about wealth for several classes must therefore mean other wealth. Al-Qurtubi records Ibn al-Arabi reading 59:6, 59:7 and 8:41 as three meanings for three sets of recipients, and calls that choice good.",
            "bn": "তাবারীর নিজের মত হলো, এ আয়াত ভিন্ন এক সম্পদের বিধান দেয়। ৫৯:৬ আয়াতে যে সম্পদের কথা, আল্লাহ তা শুধু তাঁর রসূলকেই দিয়েছিলেন। প্রমাণ হিসেবে তিনি উমর (রাঃ)-এর বর্ণনা আনেন: বনু নাদীরের সম্পদ ছিল একান্তই নবী ﷺ-এর। সেখান থেকে তিনি পরিবারের এক বছরের খরচ নিতেন, বাকিটা রাখতেন আল্লাহর সম্পদে। কাজেই যে আয়াত কয়েকটি শ্রেণির জন্য সম্পদ নির্ধারণ করে, তা অন্য সম্পদের কথাই বলছে। কুরতুবী ইবনুল আরাবীর মত উদ্ধৃত করেন: ৫৯:৬, ৫৯:৭ আর ৮:৪১, তিন আয়াতে তিনটি আলাদা অর্থ, তিন দল প্রাপকের জন্য। কুরতুবী এ মতকে উত্তম বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Fifths, or One Pool?",
          "bn": "পাঁচ ভাগ, নাকি এক তহবিল?"
        },
        "p": [
          {
            "en": "Al-Qurtubi adds that al-Hashr is said to have come down after al-Anfal, and the earlier cannot abrogate the later. A second question is how the fay' is divided. As-Sa'di sets the verse beside 8:41 and divides it into five fifths. Ash-Shafi'i, as al-Qurtubi reports him, held that both verses mean one thing: four-fifths for the Prophet ﷺ, the last fifth divided as the fifth of spoils. Al-Baghawi says some held it is divided into fifths, while most held its whole use is one, with every Muslim having a right in it.",
            "bn": "কুরতুবী আরও বলেন, বর্ণিত আছে যে সূরা হাশর নাযিল হয়েছে সূরা আনফালের পরে। আর আগের আয়াত পরের আয়াতকে রহিত করতে পারে না। দ্বিতীয় প্রশ্ন হলো, ফায় ভাগ হবে কীভাবে। সা'দী আয়াতটিকে ৮:৪১ আয়াতের পাশে রেখে ফায়কে পাঁচ ভাগে ভাগ করেন। কুরতুবীর বর্ণনায় ইমাম শাফিঈর মত, দুই আয়াতের অর্থ এক: চার-পঞ্চমাংশ নবী ﷺ-এর, আর বাকি এক-পঞ্চমাংশ গনীমতের খুমুসের মতো করে ভাগ হবে। বাগাভী জানান, কেউ কেউ ফায়কে পাঁচ ভাগে ভাগ করার পক্ষে, তবে অধিকাংশের মতে পুরোটার খাত একটাই, আর তাতে প্রত্যেক মুসলিমের হক আছে।"
          },
          {
            "en": "Al-Qurtubi gives Malik's view that the matter is left to the ruler, who may hold the fay' for emergencies or divide it, beginning with the poor. These are jurists' positions, recorded side by side. Behind the widest of them stands Umar. At-Tabari reports that he recited 9:60, on the alms, and said, this is for these; then 8:41, this is for these; then this verse through to 59:10, and said: this has taken in the Muslims in general; there is no one without a right in it. Al-Baghawi gives a shorter form.",
            "bn": "কুরতুবী ইমাম মালিকের মতও আনেন: বিষয়টি শাসকের বিবেচনার উপর ছেড়ে দেওয়া। তিনি চাইলে বিপদ-আপদের জন্য ফায় জমা রাখবেন, চাইলে ভাগ করে দেবেন, আর ভাগ শুরু করবেন দরিদ্রদের দিয়ে। এগুলো ফকীহদের মত, পাশাপাশি লিপিবদ্ধ। এর মধ্যে সবচেয়ে ব্যাপক যে মত, তার পেছনে দাঁড়িয়ে আছেন উমর (রাঃ)। তাবারী বর্ণনা করেন, তিনি সদকার আয়াত ৯:৬০ পড়ে বললেন, এটা এদের জন্য। তারপর ৮:৪১ পড়ে বললেন, এটা এদের জন্য। তারপর এ আয়াত থেকে ৫৯:১০ পর্যন্ত পড়ে বললেন: এ আয়াত সব মুসলিমকে শামিল করে নিয়েছে, এমন কেউ নেই যার এতে হক নেই। বাগাভীতে এর সংক্ষিপ্ত রূপ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Passed Hand to Hand",
          "bn": "হাতে হাতে ঘোরা সম্পদ"
        },
        "p": [
          {
            "en": "Kay la yakuna dulatan bayna al-aghniya'i minkum: so that it does not become a dula among the rich of you. Al-Qurtubi records Abu Amr ibn al-Ala: dawla, with a, is victory in war and the like; dula, with u, is the name of wealth that is passed around. Isa ibn Umar, Yunus and al-Asma'i held the two forms mean the same. Abu Ja'far read takuna dulatun; at-Tabari accepts only the common reading, yakuna dulatan, because the authorities agree on it.",
            "bn": "কাই লা ইয়াকূনা দূলাতান বাইনাল আগনিয়াই মিনকুম: যাতে তা তোমাদের ধনীদের মধ্যে দূলা হয়ে না থাকে। কুরতুবী আবু আমর ইবনুল আলার কথা উদ্ধৃত করেন: যবর দিয়ে দাওলা মানে যুদ্ধ বা অন্য কিছুতে বিজয়, আর পেশ দিয়ে দূলা হলো সেই সম্পদের নাম, যা হাতে হাতে ঘোরে। ঈসা ইবন উমর, ইউনুস ও আসমাঈর মতে দুটো একই অর্থের দুই রূপ। আবু জা'ফর পড়েছেন তাকূনা দূলাতুন। তাবারী শুধু প্রচলিত পাঠ ইয়াকূনা দূলাতান গ্রহণ করেন, কারণ প্রামাণ্য কারীগণ এ পাঠে একমত।"
          },
          {
            "en": "At-Tabari's gloss is striking. Allah assigned the fay' to these classes so that it would not be a dula the rich pass among themselves, one spending it now on his own needs, another on works of piety and good, each placing it where he liked; instead a way was laid down that is not altered. On his reading, even good causes picked at will by the rich are not the verse's way. Ibn Kathir: lest it become a meal the rich seize and spend by appetite and opinion, giving nothing of it to the poor.",
            "bn": "তাবারীর ব্যাখ্যাটা মনে দাগ কাটে। আল্লাহ ফায়কে এই শ্রেণিগুলোর জন্য নির্ধারণ করেছেন, যাতে তা ধনীদের নিজেদের মধ্যে হাতবদলের জিনিস না হয়। একজন একবার তা খরচ করবে নিজের প্রয়োজনে, আরেকজন নেকি ও কল্যাণের কাজে, যে যেখানে খুশি রাখবে। তার বদলে এমন এক নিয়ম বেঁধে দেওয়া হলো, যা বদলায় না। তাঁর ব্যাখ্যা অনুযায়ী ধনীরা নিজেদের খুশিমতো ভালো খাত বেছে নিলেও সেটা আয়াতের পথ নয়। ইবন কাসীর বলেন, যাতে তা এমন খাবার না হয়ে যায়, যা ধনীরা দখল করে নিজেদের খেয়ালখুশি ও মর্জিমতো খরচ করে, আর গরিবদের কিছুই দেয় না।"
          },
          {
            "en": "As-Sa'di: had Allah not fixed it, the rich and strong would have passed it round and nothing would have reached the weak, with harm only Allah knows. Al-Baghawi and al-Qurtubi tie the phrase to a custom of the Jahiliyya: the chief took a quarter of the spoils, al-mirba', then picked what he wished from the rest. Allah gave this to His Messenger, to divide where He commanded. The commentators speak of the fay' and the chief's quarter; the reader keeps the verse's question.",
            "bn": "সা'দী বলেন, আল্লাহ যদি এটা নির্ধারণ করে না দিতেন, তবে ধনী ও শক্তিশালীরা নিজেদের মধ্যেই তা ঘোরাত, দুর্বলদের হাতে কিছুই পৌঁছাত না। তাতে যে অনিষ্ট হতো, তা আল্লাহ ছাড়া কেউ জানে না। বাগাভী ও কুরতুবী বাক্যটিকে জাহিলী যুগের এক প্রথার সঙ্গে মিলিয়ে দেখান। তখন গোত্রপতি গনীমতের এক-চতুর্থাংশ নিজে নিত, যার নাম মিরবা। তারপর বাকিটা থেকেও যা খুশি বেছে নিত। আল্লাহ এ সম্পদ তাঁর রসূলের হাতে দিলেন, যাতে তিনি তা আল্লাহর নির্দেশিত খাতে ভাগ করেন। তাফসীরকারেরা কথা বলেছেন ফায় আর গোত্রপতির ভাগ নিয়ে। পাঠকের কাছে থেকে যায় আয়াতের প্রশ্নটুকু।"
          }
        ]
      },
      {
        "h": {
          "en": "Handed Over, Meaning Commanded",
          "bn": "হাতে তুলে দেওয়া, মানে আদেশ"
        },
        "p": [
          {
            "en": "Wa ma atakumu ar-rasulu fa-khudhuhu: and what the Messenger gives you, take it. Some read it within the context. At-Tabari: what he gave you of the fay' of the towns, take; what he forbade you, of ghulul, stealing from the spoils, and the like, refrain from. Al-Hasan, in at-Tabari and al-Qurtubi: he gives them the spoils and stops them from ghulul. As-Suddi, in al-Qurtubi: what he gives of the fay', accept; what he withholds, do not seek.",
            "bn": "ওয়া মা আতাকুমুর রসূলু ফাখুযূহু: রসূল তোমাদের যা দেন, তা গ্রহণ করো। কেউ কেউ এটাকে প্রসঙ্গের ভেতরেই পড়েছেন। তাবারী বলেন, জনপদগুলোর ফায় থেকে তিনি তোমাদের যা দিয়েছেন, তা নাও। আর গুলূল, অর্থাৎ গনীমত থেকে চুরি, এবং এ জাতীয় যা কিছু থেকে নিষেধ করেছেন, তা থেকে বিরত থাকো। তাবারী ও কুরতুবীতে হাসান বসরীর কথা: তিনি তাদের গনীমত দেন, আর গুলূল থেকে ফিরিয়ে রাখেন। কুরতুবীতে সুদ্দীর কথা: ফায় থেকে তিনি যা দেন, তা কবুল করো, আর যা দেন না, তা চেয়ো না।"
          },
          {
            "en": "Ma'arif explains the fit: the classes are fixed, but how much each receives was left to the Prophet ﷺ, so the believers are told to accept gladly what he grants. Others read it widely. Ibn Jurayj, in al-Qurtubi: what he brings you of obedience to Me, do. Al-Baghawi: it came down about the fay' and is general in all he commanded and forbade. Al-Qurtubi adds a point of language: the verb is ita', handing over, yet it means command, since it is set against forbidding.",
            "bn": "প্রসঙ্গের সঙ্গে এটা কেন মেলে, মাআরিফুল কুরআন তা বুঝিয়ে দেয়: প্রাপক শ্রেণি নির্ধারিত, কিন্তু কে কতটা পাবে, তা নবী ﷺ-এর বিবেচনায় ছেড়ে দেওয়া হয়েছিল। তাই মুমিনদের বলা হয়েছে, তিনি যা দেন খুশিমনে নিতে। আবার কেউ কেউ আয়াতটিকে ব্যাপক অর্থে পড়েছেন। কুরতুবীতে ইবন জুরাইজের কথা: আমার আনুগত্যের যা কিছু তিনি তোমাদের কাছে আনেন, তা পালন করো। বাগাভী বলেন, আয়াত নাযিল হয়েছে ফায় নিয়ে, কিন্তু তাঁর সব আদেশ-নিষেধে তা প্রযোজ্য। কুরতুবী ভাষার দিক থেকে একটা কথা যোগ করেন: ক্রিয়াটি ঈতা, হাতে তুলে দেওয়া, তবু এর অর্থ আদেশ, কারণ এর বিপরীতে রাখা হয়েছে নিষেধকে।"
          },
          {
            "en": "Only a command, he reasons, stands opposite a prohibition. Al-Mahdawi, in al-Qurtubi, draws the consequence: whatever the Prophet ﷺ commanded is a command from Allah. As-Sa'di calls the clause the universal rule, covering the faith's roots and branches, outward and inward; the Messenger's word on a ruling is like Allah's, and no one's word may be put before his. Al-Muyassar calls the verse a foundation for acting on the Sunnah in word, deed or approval. Ibn Kathir: he commands only good and forbids only evil.",
            "bn": "তাঁর যুক্তি হলো, নিষেধের বিপরীতে কেবল আদেশই দাঁড়াতে পারে। কুরতুবীর উদ্ধৃতিতে মাহদাবী এর ফল টেনে বলেন: নবী ﷺ যা আদেশ করেছেন, তা আল্লাহরই আদেশ। সা'দী এ অংশকে বলেন সর্বব্যাপী নীতি, যা দ্বীনের মূল ও শাখা, প্রকাশ্য ও গোপন সবকিছুকে শামিল করে। কোনো বিধানের ব্যাপারে রসূলের বক্তব্য আল্লাহর বক্তব্যের মতো, আর কারও কথাকে তাঁর কথার আগে রাখা চলে না। মুয়াসসার বলে, আয়াতটি কথা, কাজ বা মৌন সমর্থন, সব রূপে সুন্নাহর উপর আমল করার মূল ভিত্তি। ইবন কাসীর বলেন, তিনি কেবল কল্যাণেরই আদেশ দেন, আর কেবল অকল্যাণ থেকেই নিষেধ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Read Between the Covers",
          "bn": "দুই মলাটের মাঝে যা পড়া হলো"
        },
        "p": [
          {
            "en": "Al-Baghawi, through his chain to al-Bukhari, and Ibn Kathir bring the report that made this clause a proof for following the Sunnah. In Sahih al-Bukhari (4886): Narrated Alqama: 'Abdullah (bin Masud) said, \"Allah curses those ladies who practice tattooing and those who get themselves tattooed, and those ladies who remove the hair from their faces and those who make artificial spaces between their teeth in order to look more beautiful whereby they change Allah's creation.\"",
            "bn": "বাগাভী নিজের সনদে বুখারী পর্যন্ত পৌঁছে, আর ইবন কাসীরও, সেই বর্ণনাটি আনেন, যার কারণে এ অংশটি সুন্নাহ মানার স্থায়ী দলিল হয়ে উঠেছে। সহীহ বুখারীতে (৪৮৮৬) আলকামা বর্ণনা করেন, আবদুল্লাহ ইবন মাসউদ (রাঃ) বলেছেন: আল্লাহ লানত করেছেন সেই নারীদের, যারা উল্কি আঁকে আর যারা উল্কি আঁকিয়ে নেয়, যারা মুখের লোম তুলে ফেলে, আর যারা সৌন্দর্যের জন্য দাঁতের মাঝে ফাঁক তৈরি করে আল্লাহর সৃষ্টিতে বদল ঘটায়।"
          },
          {
            "en": "\"His saying reached a lady from Bani Asd called Um Yaqub who came (to 'Abdullah) and said, 'I have come to know that you have cursed such-and-such (ladies)?' He replied, 'Why should I not curse these whom Allah's Messenger (ﷺ) has cursed and who are (cursed) in Allah's Book!' Um Yaqub said, 'I have read the whole Qur'an, but I did not find in it what you say.' He said, 'Verily, if you have read it (i.e. the Qur'an), you have found it.'\"",
            "bn": "কথাটি বনু আসাদের উম্মু ইয়াকূব নামের এক নারীর কানে গেল। তিনি এসে বললেন, শুনলাম আপনি অমুক অমুক নারীদের লানত করেছেন? ইবন মাসউদ (রাঃ) বললেন, আল্লাহর রসূল ﷺ যাদের লানত করেছেন, আর আল্লাহর কিতাবে যাদের কথা আছে, আমি তাদের লানত করব না কেন? উম্মু ইয়াকূব বললেন, দুই মলাটের মাঝে যা আছে, সবটাই আমি পড়েছি, আপনি যা বলছেন তা কোথাও পাইনি। তিনি বললেন, তুমি যদি সত্যিই পড়ে থাকো, তবে নিশ্চয়ই তা পেয়েছ।"
          },
          {
            "en": "\"Didn't you read: 'And whatsoever the Apostle gives you take it and whatsoever he forbids you, you abstain (from it)' (59:7)? She replied, 'Yes, I did.' He said, 'Verily, Allah's Messenger (ﷺ) forbade such things.' She said, 'But I see your wife doing these things?' He said, 'Go and watch her.' She went and watched her but could not see anything in support of her statement. On that he said, 'If my wife was as you thought, I would not keep her in my company.'\"",
            "bn": "তুমি কি পড়োনি: রসূল তোমাদের যা দেন তা গ্রহণ করো, আর যা থেকে তোমাদের নিষেধ করেন তা থেকে বিরত থাকো (৫৯:৭)? তিনি বললেন, হ্যাঁ, পড়েছি। ইবন মাসউদ (রাঃ) বললেন, তিনি তো এ কাজ নিষেধ করেছেন। মহিলা বললেন, কিন্তু আপনার স্ত্রীকে তো আমি এসব করতে দেখি। তিনি বললেন, যাও, গিয়ে দেখে এসো। মহিলা গিয়ে দেখলেন, কিন্তু তাঁর কথার পক্ষে কিছুই পেলেন না। তখন ইবন মাসউদ (রাঃ) বললেন, আমার স্ত্রী যদি তেমন হতো, আমি তাকে নিয়ে ঘর করতাম না।"
          },
          {
            "en": "Ibn Mas'ud did not claim that the details were written out in the mushaf. He pointed to the verse that sends its reader to the Messenger, and took the Prophet's prohibition as found in Allah's Book by way of that verse. Then he let the woman test his own house against his words. As al-Baghawi says of this clause, it came down about the fay', and it holds for everything the Prophet ﷺ commanded and forbade.",
            "bn": "ইবন মাসউদ (রাঃ) দাবি করেননি যে খুঁটিনাটি সবকিছু মুসহাফে লেখা আছে। তিনি দেখিয়ে দিলেন সেই আয়াত, যা পাঠককে রসূলের কাছে পাঠিয়ে দেয়। আর নবী ﷺ-এর নিষেধকে তিনি এ আয়াতের পথ ধরেই আল্লাহর কিতাবে পাওয়া নিষেধ বলে গণ্য করলেন। তারপর নিজের ঘরকেই তিনি মহিলার যাচাইয়ের সামনে খুলে দিলেন, নিজের কথার সঙ্গে মিলিয়ে দেখতে। বাগাভী এ অংশ সম্পর্কে যেমন বলেন, আয়াতটি নাযিল হয়েছে ফায় নিয়ে, কিন্তু নবী ﷺ-এর সব আদেশ ও নিষেধে তা প্রযোজ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Taqwa, and What Is Not Licensed",
          "bn": "তাকওয়া, আর যার অনুমতি নেই"
        },
        "p": [
          {
            "en": "The verse closes: wa-ttaqu Allah, inna Allaha shadidu al-'iqab, and fear Allah; Allah is severe in penalty. At-Tabari reads the fear as caution against opposing His Messenger by overstepping what he forbade. Ibn Kathir: fear Him by doing what He commands and leaving what He restrains, for He is severe in penalty to whoever disobeys Him. Ma'arif ties it to the fay': whoever takes more than he was granted on a false pretext, Allah knows it.",
            "bn": "আয়াত শেষ হয় এ কথায়: ওয়াত্তাকুল্লাহ, ইন্নাল্লাহা শাদীদুল ইকাব, আল্লাহকে ভয় করো, নিশ্চয়ই আল্লাহ শাস্তিদানে কঠোর। তাবারীর ব্যাখ্যায় এ ভয় হলো সতর্কতা, যাতে রসূলের নিষেধ ডিঙিয়ে তাঁর বিরোধিতা করা না হয়। ইবন কাসীর বলেন, তিনি যা আদেশ করেন তা পালন করে আর যা থেকে বিরত রাখেন তা ছেড়ে দিয়ে তাঁকে ভয় করো, কারণ যে তাঁর নাফরমানি করে, তার জন্য তিনি শাস্তিদানে কঠোর। মাআরিফুল কুরআন একে ফায়ের সঙ্গে জুড়ে দেয়: কেউ মিথ্যা অজুহাতে বরাদ্দের বেশি নিলে আল্লাহ তা জানেন।"
          },
          {
            "en": "One thing needs saying plainly. The towns named by the commentators, Banu an-Nadir among them, belong to one set of events in Madinah, reported as the sources report them. The verse describes what it describes and licenses nothing against any living person or community. What it asks of its reader is near at hand: where his wealth goes, whom it never reaches, and whether he takes the Messenger's word when it withholds as readily as when it gives.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। তাফসীরকারেরা যে জনপদগুলোর নাম করেছেন, বনু নাদীরসহ, সেগুলো মদীনার একটি নির্দিষ্ট ঘটনাপ্রবাহের অংশ, সূত্রগুলো যেভাবে বর্ণনা করেছে সেভাবেই। আয়াত শুধু ততটুকুই বর্ণনা করে, যতটুকু সে বলে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। পাঠকের কাছে আয়াতের দাবি একেবারে কাছের: তার সম্পদ কোথায় যায়, কাদের কাছে কখনো পৌঁছায় না, আর রসূলের কথা যখন কিছু দেয় না বরং আটকে দেয়, তখনও কি সে তা একইভাবে মেনে নেয়।"
          }
        ]
      }
    ]
  },
  "59:8": {
    "sections": [
      {
        "h": {
          "en": "A Sentence Starting With For",
          "bn": "বাক্যের শুরুতেই ‘জন্য’"
        },
        "p": [
          {
            "en": "Li-l-fuqara'i al-muhajirin: for the poor who emigrated. The verse opens with for, and does not say what is for them. The verse before it, 59:7, named who receives the wealth Allah returned to His Messenger ﷺ, so that it should not pass round among the rich. At-Tabari hears 59:8 finish that thought: but that it should be for the poor emigrants. The Muyassar reads a further group: they too are given from that wealth. As-Sa'di hears the wisdom behind the arrangement: these are people fit to be helped, who deserve to have it set aside for them.",
            "bn": "'লিল ফুকারাইল মুহাজিরীন': দরিদ্র মুহাজিরদের জন্য। আয়াত শুরু হয় 'জন্য' দিয়ে, অথচ কী তাঁদের জন্য, তা খুলে বলে না। আগের আয়াত ৫৯:৭ জানিয়েছে, আল্লাহ তাঁর রাসূল ﷺ-কে যে সম্পদ ফিরিয়ে দিয়েছেন তা কারা পাবেন, যাতে তা শুধু ধনীদের হাতে না ঘোরে। তাবারীর কাছে ৫৯:৮ সেই কথাটাই শেষ করে: বরং তা যেন হয় দরিদ্র মুহাজিরদের জন্য। মুয়াসসার এখানে আরেকটি দল দেখে: সেই সম্পদ থেকে তাঁদেরও দেওয়া হয়। সা'দী দেখেন এই বণ্টনের হিকমত: এঁরা সাহায্য পাওয়ার যোগ্য, এঁদের জন্য তা আলাদা করে রাখাই সাজে।"
          },
          {
            "en": "Al-Qurtubi lists further ways to attach the phrase, under the words it is said. It may explain the kin, orphans, needy and wayfarers already named: the wealth is theirs because they are poor, emigrants and driven from their homes. It may be another item with its and left out, as in, this money is for Zayd, for Bakr, for so-and-so. Or it may reach back to Allah giving His messengers power over whom He wills (59:6), or to His severe punishment (59:7), falling on disbelievers on the emigrants' account. He sets these side by side and names no one for them.",
            "bn": "কথাটা কিসের সঙ্গে জুড়বে, কুরতুবী তার আরও কয়েকটি পথ আনেন 'বলা হয়' বলে। হতে পারে, আগে যে আত্মীয়, ইয়াতীম, মিসকীন আর মুসাফিরের নাম এসেছে, এ তারই ব্যাখ্যা: সম্পদ তাঁদের, কারণ তাঁরা দরিদ্র, মুহাজির এবং ঘর থেকে বিতাড়িত। হতে পারে এটি তালিকারই আরেকটি নাম, মাঝের 'আর' শব্দটি উহ্য, যেমন বলা হয়: এ টাকা যায়দের জন্য, বকরের জন্য, অমুকের জন্য। আবার কথাটা পেছনে গিয়ে জুড়তে পারে আল্লাহ যাদের উপর ইচ্ছা তাঁর রাসূলদের কর্তৃত্ব দেন, সে কথার সঙ্গে (৫৯:৬)। কিংবা তাঁর কঠিন শাস্তির সঙ্গে (৫৯:৭), যা মুহাজিরদের কারণে কাফিরদের উপর পড়ে। কুরতুবী মতগুলো পাশাপাশি রাখেন, কোনোটির প্রবক্তার নাম বলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Emigrants Does It Mean?",
          "bn": "কোন মুহাজিরদের কথা বলা হচ্ছে?"
        },
        "p": [
          {
            "en": "At-Tabari reports, with the words it was said, that the emigrants of Quraysh are meant, and brings Mujahid for it: what Allah returned to His Messenger ﷺ from Qurayza was assigned to the emigrants of Quraysh. Al-Qurtubi describes them by their motive and not by a tribe: the emigrants here are whoever emigrated to the Prophet ﷺ out of love for him and to support him. He also gives a number, a hundred men, without saying where it comes from. Ibn Kathir says of the people described in this verse that they are the chiefs of the emigrants.",
            "bn": "তাবারী 'বলা হয়েছে' বলে জানান, এখানে কুরাইশের মুহাজিরদের কথা বলা হয়েছে। এর পক্ষে তিনি মুজাহিদের কথা আনেন: কুরাইযা থেকে আল্লাহ তাঁর রাসূল ﷺ-কে যা ফিরিয়ে দিয়েছিলেন, তা রাখা হয়েছিল কুরাইশের মুহাজিরদের জন্য। কুরতুবী তাঁদের চেনান গোত্র দিয়ে নয়, উদ্দেশ্য দিয়ে: এখানে মুহাজির তাঁরাই, যাঁরা নবী ﷺ-কে ভালোবেসে এবং তাঁকে সাহায্য করতে তাঁর কাছে হিজরত করেছেন। তিনি একটি সংখ্যাও দেন, ১০০ জন পুরুষ, তবে সংখ্যাটা কোথায় পেলেন তা বলেন না। আর ইবন কাসীরের কথায়, এ আয়াতে যাঁদের বর্ণনা, তাঁরা মুহাজিরদের সরদার।"
          },
          {
            "en": "Qatada, whom at-Tabari, al-Qurtubi and al-Baghawi all carry, draws the portrait. In at-Tabari's wording these emigrants left homes, property, families and clans, went out for love of Allah and His Messenger ﷺ, and chose Islam with all the hardship in it. It was mentioned to us, he says, that a man would tie a stone over his belly to keep his back straight against hunger, and that a man would take a hollow in the ground in winter, having no other covering. This is a report Qatada had heard, not a saying of the Prophet ﷺ.",
            "bn": "তাঁদের ছবি আঁকেন কাতাদা। তাঁর কথা তাবারী, কুরতুবী ও বাগাভী তিনজনই এনেছেন। তাবারীর ভাষ্যে এই মুহাজিররা ঘরবাড়ি, সম্পদ, পরিবার ও গোষ্ঠী ছেড়ে এসেছিলেন। বেরিয়েছিলেন আল্লাহ ও তাঁর রাসূল ﷺ-এর ভালোবাসায়, আর সব কষ্ট মেনে নিয়েই ইসলামকে বেছে নিয়েছিলেন। কাতাদা বলেন, আমাদের কাছে উল্লেখ করা হয়েছে, ক্ষুধায় পিঠ সোজা রাখতে একেকজন পেটে পাথর বেঁধে রাখতেন। শীতে কেউ কেউ মাটিতে গর্ত করে নিতেন, গায়ে দেওয়ার আর কিছু তাঁদের ছিল না। এটি কাতাদার শোনা বর্ণনা, নবী ﷺ-এর হাদীস নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A House, and Still Called Poor",
          "bn": "ঘর আছে, তবু নাম দরিদ্র"
        },
        "p": [
          {
            "en": "Another early report does not picture them all with nothing. At-Tabari carries it from Sa'id ibn Jubayr and from Sa'id, the son of 'Abd ar-Rahman ibn Abza: there were people among the emigrants who had a house, a wife, a slave, and a camel on which to make hajj and go on campaign, and Allah still described them as poor and gave them a share in the zakah. Al-Qurtubi has nearly the same words, but names the other speaker as 'Abd ar-Rahman ibn Abza himself. On this report, to be called poor here is not the same as to own nothing.",
            "bn": "প্রথম যুগের আরেকটি বর্ণনায় সবাই একেবারে নিঃস্ব নন। তাবারী তা আনেন সাঈদ ইবন জুবাইর থেকে, আর আবদুর রহমান ইবন আবযার ছেলে সাঈদ থেকে: মুহাজিরদের মধ্যে এমন লোকও ছিলেন যাঁর ঘর ছিল, স্ত্রী ছিল, দাস ছিল, আর ছিল একটি উট, যাতে চড়ে তিনি হজ করতেন ও অভিযানে যেতেন। তবু আল্লাহ তাঁদের দরিদ্র বলেছেন এবং যাকাতে তাঁদের অংশ রেখেছেন। কুরতুবীর ভাষ্যও প্রায় একই, তবে তিনি অপর বক্তার নাম দেন স্বয়ং আবদুর রহমান ইবন আবযা। এ বর্ণনা মানলে, এখানে দরিদ্র বলার মানে এই নয় যে তাঁদের কিছুই ছিল না।"
          },
          {
            "en": "Ma'arif al-Qur'an comes to the word from the other end. Most of the emigrants, it says, had been well off in Makkah, and if what they left there had still been theirs, poor would not have been the word for them. From this it argues a point of law about who owned that property, not taken up here. A Companion's own measure of who counts among the poor emigrants, that of 'Abdullah ibn 'Amr (RA), is told in the reflection on 5:20. The man in the hollow and the man with the camel need not be made into one picture. The verse says poor, and does not say how poor.",
            "bn": "মাআরিফুল কুরআন শব্দটার কাছে আসে উল্টো দিক থেকে। তার কথায়, বেশির ভাগ মুহাজির মক্কায় সচ্ছল ছিলেন। সেখানে ফেলে আসা সম্পদ যদি তখনো তাঁদেরই থাকত, তাহলে তাঁদের দরিদ্র বলা মানাত না। এখান থেকে তাফসীরটি আইনের একটি যুক্তি দেয়, সেই সম্পদের মালিক তখন কে; আমরা সে আলোচনায় যাচ্ছি না। দরিদ্র মুহাজির কাকে বলা যায়, তা নিয়ে সাহাবী আবদুল্লাহ ইবন আমর (রাঃ)-এর নিজের একটি মাপকাঠি আছে ৫:২০ আয়াতের আলোচনায়। গর্তে শীত কাটানো মানুষ আর উটের মালিক, দুজনকে জোর করে এক ছবিতে আনার দরকার নেই। আয়াত বলেছে দরিদ্র, কতটা দরিদ্র তা বলেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Put Out, and Setting Out",
          "bn": "তাড়িয়ে দেওয়া, আবার নিজেই বেরোনো"
        },
        "p": [
          {
            "en": "Alladhina ukhriju min diyarihim wa-amwalihim: who were put out of their homes and their property. The verse does not say who did it. Al-Qurtubi does: the disbelievers of Makkah put them out, which he explains as driving them to the need to leave. The Muyassar says they forced them to go. Ibn Kathir words it from the other side: they went out of their homes and opposed their people, seeking Allah's pleasure. As-Sa'di too has them leave what they loved and were used to, homes, homelands, dear ones, friends and wealth. One departure is told as a wrong done to them, and as a choice they made.",
            "bn": "'আল্লাযীনা উখরিজূ মিন দিয়ারিহিম ওয়া আমওয়ালিহিম': যাঁদের ঘরবাড়ি ও ধনসম্পদ থেকে বের করে দেওয়া হয়েছে। কে বের করল, আয়াত তা বলে না। কুরতুবী বলেন: মক্কার কাফিররা। বের করে দেওয়ার মানে তাঁর কাছে এই যে, তারা তাঁদের বেরিয়ে যেতে বাধ্য করেছিল। মুয়াসসারও বলে, কাফিররা তাঁদের চলে যেতে বাধ্য করে। ইবন কাসীর কথাটা বলেন অন্য দিক থেকে: আল্লাহর সন্তুষ্টির খোঁজে তাঁরা ঘর ছেড়ে বেরিয়েছেন, নিজের জাতির বিরুদ্ধে গেছেন। সা'দীর ভাষাতেও তাঁরা নিজেরাই ছেড়ে এসেছেন সব প্রিয় আর চেনা জিনিস: ঘর, দেশ, আপনজন, বন্ধু, সম্পদ। একই বিদায়, কোথাও তা তাঁদের উপর করা জুলুম, কোথাও তাঁদের নিজেদের বাছাই।"
          },
          {
            "en": "Ma'arif states the charge against them: their only crime was that they had embraced Islam and supported the Messenger of Allah ﷺ. The reflection on 22:40 takes up that injustice, and 3:195 and 16:41 the leaving itself. The verse describes what some people of Makkah did to believers then. It licenses nothing against any living person or community: no hatred, no revenge, no taking of anyone's home or goods. If it asks something of a reader here, it is not to be the person who makes staying impossible for someone else.",
            "bn": "তাঁদের অপরাধ কী ছিল, মাআরিফুল কুরআন তা বলে দেয়: তাঁরা ইসলাম গ্রহণ করেছিলেন আর রাসূলুল্লাহ ﷺ-কে সমর্থন করেছিলেন, এটুকুই। সেই জুলুমের কথা আছে ২২:৪০ আয়াতের আলোচনায়, আর ঘর ছাড়ার কথা আছে ৩:১৯৫ ও ১৬:৪১ আয়াতে। মক্কার কিছু মানুষ তখন মুমিনদের সঙ্গে যা করেছিল, আয়াত তারই বর্ণনা দেয়। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না: ঘৃণার নয়, প্রতিশোধের নয়, কারও ঘর বা সম্পদ কেড়ে নেওয়ারও নয়। এখানে পাঠকের কাছে যদি কিছু চাওয়ার থাকে, তা এই: আমার কারণে যেন কারও টিকে থাকা অসম্ভব হয়ে না ওঠে।"
          }
        ]
      },
      {
        "h": {
          "en": "What They Went Looking For",
          "bn": "কীসের খোঁজে বেরিয়েছিলেন"
        },
        "p": [
          {
            "en": "Yabtaghuna fadlan mina Allahi wa-ridwana: seeking bounty from Allah, and pleasure. At-Tabari notes that the clause describes their state, so the seeking goes with the being driven out. Al-Baghawi explains bounty as provision. Al-Qurtubi takes the first word as gain in this world and the second as belonging to the Hereafter, the approval of their Lord. The Muyassar divides them the same way: provision in this world, His pleasure in the next. Ibn Kathir does not split the pair; he explains the whole as leaving home to seek what pleases Allah.",
            "bn": "'ইয়াবতাগূনা ফাদলাম মিনাল্লাহি ওয়া রিদওয়ানা': আল্লাহর কাছে অনুগ্রহ ও সন্তুষ্টি খুঁজতে খুঁজতে। তাবারী ধরিয়ে দেন, বাক্যাংশটি তাঁদের তখনকার অবস্থা জানায়। অর্থাৎ বের করে দেওয়া আর এই খোঁজা চলেছে একসঙ্গে। বাগাভীর কাছে অনুগ্রহ মানে রিযক। কুরতুবী প্রথম শব্দটিকে নেন দুনিয়ার প্রাপ্তি হিসেবে, আর দ্বিতীয়টিকে আখিরাতের, অর্থাৎ রবের সন্তুষ্টি। মুয়াসসারও এভাবেই ভাগ করে: দুনিয়ায় রিযক, আখিরাতে তাঁর সন্তুষ্টি। ইবন কাসীর জোড়াটা ভাঙেন না। তাঁর কাছে পুরো কথার মানে, আল্লাহ যাতে খুশি হন তার খোঁজে ঘর ছাড়া।"
          },
          {
            "en": "Ma'arif holds both sides together. They had no ulterior motive, it says, and sought only divine favour and good pleasure; yet fadl is normally used for worldly blessings, so they were also seeking the needs of this life in the shade of Islam. There is comfort in that reading. Someone who has lost everything still needs a room, a meal and a blanket, and asking Allah for them takes nothing away from sincerity. These examples are ours. What the verse itself shows is where these people turned to ask.",
            "bn": "মাআরিফুল কুরআন দুই দিকই একসঙ্গে ধরে রাখে। তার কথায়, তাঁদের মনে অন্য কোনো মতলব ছিল না, তাঁরা চেয়েছিলেন শুধু আল্লাহর অনুগ্রহ আর সন্তুষ্টি। আবার ফাদল শব্দটি সাধারণত দুনিয়ার নিয়ামত বোঝায়। তাই ইসলামের ছায়ায় থেকে তাঁরা এ জীবনের প্রয়োজনটুকুও খুঁজছিলেন। এই ব্যাখ্যায় সান্ত্বনা আছে। যে সব হারিয়েছে, তারও তো মাথা গোঁজার ঠাঁই লাগে, খাবার লাগে, কম্বল লাগে। আল্লাহর কাছে সেসব চাইলে ইখলাস কমে যায় না। উদাহরণগুলো আমাদের। আয়াত নিজে যা দেখায় তা হলো, চাওয়ার জন্য এই মানুষগুলো কার দিকে ফিরেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Helpers With So Little",
          "bn": "এত অল্প নিয়েও সাহায্যকারী"
        },
        "p": [
          {
            "en": "Wa-yansuruna Allaha wa-rasulahu: and they help Allah and His Messenger. Allah needs no one's help, a point the reflection on 47:7 takes up. At-Tabari explains: they help the religion of Allah, with which He sent His Messenger Muhammad ﷺ. Ma'arif says the same, and speaks of the great sacrifices they made for it. Al-Qurtubi and the Muyassar name the field, striving in the path of Allah. As-Sa'di sets the help between two affections: longing for Allah, support for His religion, and love for His Messenger ﷺ.",
            "bn": "'ওয়া ইয়ানসুরূনাল্লাহা ওয়া রাসূলাহ': আর তাঁরা আল্লাহ ও তাঁর রাসূলকে সাহায্য করেন। আল্লাহর তো কারও সাহায্যের দরকার নেই, সে কথা আছে ৪৭:৭ আয়াতের আলোচনায়। তাবারী বুঝিয়ে দেন: আল্লাহ যে দ্বীন দিয়ে তাঁর রাসূল মুহাম্মাদ ﷺ-কে পাঠিয়েছেন, তাঁরা সেই দ্বীনকে সাহায্য করেন। মাআরিফুল কুরআনও তা-ই বলে, আর এর জন্য তাঁদের বিরাট ত্যাগের কথা মনে করায়। কুরতুবী ও মুয়াসসার ক্ষেত্রটাও বলে দেন: আল্লাহর পথে জিহাদ। সা'দী এই সাহায্যকে রাখেন দুই টানের মাঝখানে: আল্লাহর প্রতি আগ্রহ, তাঁর দ্বীনের সাহায্য, আর তাঁর রাসূল ﷺ-এর প্রতি ভালোবাসা।"
          },
          {
            "en": "Read the verse in order, and something turns; the observation is ours. It begins with people who are to receive. It tells what was taken from them, then what they were seeking, and then, before it ends, what they were giving. Anyone who has stood in a queue for aid may know the fear of being seen as a need and nothing else. The verse names the need in its opening words and does not stop there. The same people who are given a share are described as helpers, with something of their own to bring. How Madinah received them is at 59:9.",
            "bn": "আয়াতটা ক্রম ধরে পড়লে একটা মোড় চোখে পড়ে; কথাটা আমাদের। শুরুতে আছেন এমন মানুষ, যাঁরা কিছু পাবেন। তারপর আসে তাঁদের কাছ থেকে কী কেড়ে নেওয়া হয়েছে, তারপর তাঁরা কী খুঁজছিলেন। আর শেষ হওয়ার আগে আসে তাঁরা কী দিচ্ছিলেন। ত্রাণের লাইনে যে কখনো দাঁড়িয়েছে, সে হয়তো জানে এই ভয়টা: লোকে আমার অভাবটুকুই দেখবে, আর কিছু দেখবে না। আয়াত শুরুতেই অভাবের কথা বলে, কিন্তু সেখানে থেমে যায় না। যাঁদের অংশ দেওয়া হচ্ছে, তাঁদেরই পরিচয় দেওয়া হচ্ছে সাহায্যকারী বলে, দেওয়ার মতো কিছু যাঁদের নিজেদেরও আছে। মদীনা তাঁদের কীভাবে বরণ করেছিল, তা আছে ৫৯:৯ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Truthful in What, Exactly?",
          "bn": "ঠিক কোন কথায় সত্যবাদী?"
        },
        "p": [
          {
            "en": "Ula'ika humu as-sadiqun: those are the truthful. True in what? At-Tabari: in what they say. Al-Baghawi: in their faith. Al-Qurtubi: in that deed of theirs. Ibn Kathir and the Muyassar join word and deed: they made their saying true by their doing. As-Sa'di says they acted as their faith required, and proved it by righteous deeds and hard acts of worship. Ma'arif hears a promise kept: the covenant they made with Allah and His Messenger ﷺ when they declared their faith, they fulfilled. Each answer stays with its commentator.",
            "bn": "'উলাইকা হুমুস সাদিকূন': এঁরাই সত্যবাদী। কোন ব্যাপারে সত্যবাদী? তাবারী: তাঁরা যা বলেন তাতে। বাগাভী: তাঁদের ঈমানে। কুরতুবী: তাঁদের ওই কাজে। ইবন কাসীর ও মুয়াসসার কথা আর কাজকে জুড়ে দেন: তাঁরা মুখের কথাকে কাজ দিয়ে সত্য করে দেখিয়েছেন। সা'দী বলেন, ঈমান যা দাবি করে তাঁরা তা-ই করেছেন, আর নেক আমল ও কষ্টের ইবাদত দিয়ে ঈমানের সত্যতা প্রমাণ করেছেন। মাআরিফুল কুরআন দেখে এক রক্ষা করা অঙ্গীকার: কালিমা পড়ে আল্লাহ ও তাঁর রাসূল ﷺ-এর সঙ্গে যে ওয়াদা করেছিলেন, তাঁরা তা পূরণ করেছেন। যাঁর যে জবাব, তা তাঁর নামেই থাকল।"
          },
          {
            "en": "This is Allah's praise of those Companions (RA). It can be received as praise, with no quarrel attached. How Abu Bakr (RA) recalled this name is told in the reflection on 9:119, and 49:15 ends its description of believers with the same words. One more link is our own. In 59:11 some men promise others: if you are put out, we will go out with you, and if you are fought, we will help you; and Allah testifies that they are liars. Being put out and giving help stand in both verses. There they are a promise. Here they are a life already being lived.",
            "bn": "এ হলো সেই সাহাবীদের (রাঃ) জন্য আল্লাহর প্রশংসা। প্রশংসা হিসেবেই তা গ্রহণ করা যায়, কোনো বিবাদ এর সঙ্গে জুড়তে হয় না। আবু বকর (রাঃ) এই নামটির কথা কীভাবে মনে করিয়েছিলেন, তা আছে ৯:১১৯ আয়াতের আলোচনায়। ৪৯:১৫ আয়াতও মুমিনদের বর্ণনা শেষ করে এই একই কথায়। আরেকটি যোগসূত্র আমাদের নিজেদের। ৫৯:১১ আয়াতে কিছু লোক অন্যদের কথা দেয়: তোমাদের বের করে দেওয়া হলে আমরাও বেরিয়ে যাব, তোমাদের সঙ্গে যুদ্ধ হলে তোমাদের সাহায্য করব। আর আল্লাহ সাক্ষ্য দেন, তারা মিথ্যাবাদী। বের করে দেওয়া আর সাহায্য করা, দুটো কথাই দুই আয়াতে আছে। সেখানে তা শুধু মুখের ওয়াদা, এখানে তা যাপন করা জীবন।"
          }
        ]
      },
      {
        "h": {
          "en": "'Umar Sets the Grants",
          "bn": "উমর (রাঃ) যখন ভাতা ঠিক করেন"
        },
        "p": [
          {
            "en": "Al-Qurtubi closes with a speech, introduced as it is related and given without a chain. 'Umar (RA) told the people at al-Jabiya: for the Qur'an go to Ubayy ibn Ka'b (RA), for the shares of inheritance to Zayd ibn Thabit (RA), for fiqh to Mu'adh ibn Jabal (RA), and for wealth come to me, since Allah has made me its keeper and distributor. He would begin with the wives of the Prophet ﷺ, then the first emigrants: I and my companions, we were put out of Makkah, out of our homes and our property. In this report he describes himself in this verse's words; nothing more rests on it.",
            "bn": "কুরতুবী শেষ করেন একটি ভাষণ দিয়ে। 'বর্ণিত আছে' বলে তিনি তা আনেন, সনদ দেন না। জাবিয়ায় উমর (রাঃ) লোকদের বললেন: কুরআন নিয়ে জানতে চাইলে উবাই ইবন কা'ব (রাঃ)-এর কাছে যাও, মীরাসের অংশ নিয়ে যায়দ ইবন সাবিত (রাঃ)-এর কাছে, ফিকহ নিয়ে মুআয ইবন জাবাল (রাঃ)-এর কাছে। আর সম্পদ নিয়ে হলে আমার কাছে এসো, কারণ আল্লাহ আমাকে এর রক্ষক ও বণ্টনকারী বানিয়েছেন। তিনি শুরু করবেন নবী ﷺ-এর স্ত্রীদের দিয়ে, তারপর প্রথম মুহাজিরগণ: আমি আর আমার সঙ্গীরা, মক্কা থেকে আমাদের বের করে দেওয়া হয়েছে, আমাদের ঘরবাড়ি ও সম্পদ থেকে। এ বর্ণনায় নিজের পরিচয় তিনি দেন এ আয়াতেরই শব্দে; এর বেশি কিছু আমরা এর উপর দাঁড় করাচ্ছি না।"
          },
          {
            "en": "In Sahih al-Bukhari (3912) Ibn 'Umar (RA) tells of such grants, with no mention of this verse: “`Umar bin Al-Khattab fixed a grant of 4000 (Dirhams) for every Early Emigrant (i.e. Muhajir) and fixed a grant of 3500 (Dirhams) only for Ibn `Umar. Somebody said to `Umar, 'Ibn `Umar is also one of the Early Emigrants; why do you give him less than four-thousand?' `Umar replied, 'His parents took him with them when they migrated, so he was not like the one who had migrated by himself.'” The narrator is 'Umar's own son, and it finds no fault with him. 'Umar's view on ranking such grants is at 9:100.",
            "bn": "এমন ভাতার কথা সহীহ বুখারীতে (৩৯১২) বলেছেন ইবন উমর (রাঃ)। বর্ণনাটিতে এ আয়াতের উল্লেখ নেই: \"উমর ইবনুল খাত্তাব (রাঃ) প্রথম দিকের প্রত্যেক মুহাজিরের জন্য ৪০০০ (দিরহাম) ভাতা নির্ধারণ করেন, আর শুধু ইবন উমরের জন্য নির্ধারণ করেন ৩৫০০ (দিরহাম)। কেউ উমরকে বলল: 'ইবন উমরও তো প্রথম দিকের মুহাজিরদের একজন; তাঁকে ৪০০০-এর কম দিচ্ছেন কেন?' উমর জবাব দিলেন: 'হিজরতের সময় তার মা-বাবা তাকে সঙ্গে নিয়ে এসেছিলেন, তাই সে এমন কারও মতো নয়, যে নিজে হিজরত করেছে।'\" (আমাদের অনুবাদ) বর্ণনাকারী উমর (রাঃ)-এর নিজেরই ছেলে, আর এতে তাঁর কোনো দোষ ধরা হয়নি। ভাতায় কে আগে কে পরে, এ নিয়ে উমর (রাঃ)-এর মত আছে ৯:১০০ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "If Home Was Taken From You",
          "bn": "ঘর যদি আপনারও হারিয়ে থাকে"
        },
        "p": [
          {
            "en": "Some who read this have lost a home too, to war, flood, debt or a family's closed door. The verse speaks of particular people who left for Allah's sake, and its title is theirs. But in it Allah counts such a loss, homes and property both, and seeking Him stayed open when much else had shut. No commentary read here cites a graded hadith on this verse. The good news the Prophet ﷺ gave to poor emigrants is at 6:53, and al-Baghawi brings it here as well; 89:16 has a related narration. For the room promised to whoever emigrates in Allah's way, see 4:100.",
            "bn": "এ লেখা যাঁরা পড়ছেন, তাঁদেরও কেউ কেউ ঘর হারিয়েছেন: যুদ্ধে, বন্যায়, দেনায়, কিংবা আপনজন দরজা বন্ধ করে দেওয়ায়। আয়াত বলছে নির্দিষ্ট কিছু মানুষের কথা, যাঁরা আল্লাহর জন্য ঘর ছেড়েছিলেন। এর উপাধিও তাঁদেরই। তবু এ আয়াতে আল্লাহ এমন ক্ষতির হিসাব রেখেছেন, ঘর আর সম্পদ দুটোরই। আর অনেক দরজা বন্ধ হওয়ার পরও আল্লাহকে খোঁজার পথ খোলা ছিল। আমাদের পড়া কোনো তাফসীর এ আয়াতে মান উল্লেখ করে কোনো হাদীস আনেনি। দরিদ্র মুহাজিরদের নবী ﷺ যে সুসংবাদ দিয়েছিলেন, তা আছে ৬:৫৩ আয়াতের আলোচনায়; বাগাভী এখানেও তা এনেছেন। কাছাকাছি আরেকটি বর্ণনা আছে ৮৯:১৬ আয়াতে। আর আল্লাহর পথে যে হিজরত করে, তার জন্য প্রশস্ত জায়গার প্রতিশ্রুতি আছে ৪:১০০ আয়াতে।"
          },
          {
            "en": "If your home is still standing, the verse asks something else of you. As-Sa'di called these people fit to be helped and deserving of it, so let help reach a displaced family as something due to them, not as leftovers. Learn their names before you list their needs. Ask what they are good at, and make room for it. Then take the last word home. Pick one thing you say you believe, and do something this week that would show it to be true. And ask Allah, for yourself and for everyone far from home, for His bounty and His pleasure.",
            "bn": "আর আপনার ঘর যদি আজও দাঁড়িয়ে থাকে, আয়াত আপনার কাছে অন্য কিছু চায়। সা'দী এই মানুষদের বলেছিলেন সাহায্যের যোগ্য ও হকদার। তাই ঘরহারা কোনো পরিবারের কাছে সাহায্য পৌঁছাক তাদের পাওনা হিসেবে, উচ্ছিষ্ট হিসেবে নয়। কী কী লাগবে সে তালিকা করার আগে তাদের নামগুলো জেনে নিন। কোন কাজ তারা ভালো পারে জিজ্ঞেস করুন, সে কাজের সুযোগ করে দিন। তারপর আয়াতের শেষ শব্দটা নিজের ঘরে নিয়ে যান। মুখে বিশ্বাস করেন এমন একটা কথা বেছে নিন, আর এ সপ্তাহে এমন কিছু করুন যাতে বোঝা যায় কথাটা সত্য। আর নিজের জন্য, ঘর থেকে দূরে থাকা সবার জন্য আল্লাহর কাছে চান তাঁর অনুগ্রহ ও সন্তুষ্টি।"
          }
        ]
      }
    ]
  },
  "59:9": {
    "sections": [
      {
        "h": {
          "en": "Between the Emigrants and Their Successors",
          "bn": "মুহাজির ও পরবর্তীদের মাঝখানে"
        },
        "p": [
          {
            "en": "Walladhina tabawwa'u ad-dara wal-imana min qablihim: the verse is the middle panel of three. 59:8 names the poor emigrants driven from their homes and properties, whom Ibn Kathir calls truthful in word and deed. 59:9 turns to the people of Madinah who received them, and 59:10 to those who came after, known by their prayer for the brothers who preceded them in faith. All three follow 59:7, which divides the fay' so that wealth does not circulate only among the rich.",
            "bn": "'ওয়াল্লাযীনা তাবাওয়াউদ দারা ওয়াল ঈমানা মিন কাবলিহিম।' পাশাপাশি তিনটি আয়াতের মাঝেরটি এটি। ৫৯:৮ বলে গরিব মুহাজিরদের কথা, যাঁদের ঘরবাড়ি ও সম্পদ থেকে বের করে দেওয়া হয়েছিল। ইবন কাসীর বলেন, কথায় ও কাজে তাঁরা সত্যবাদী। ৫৯:৯ ফেরে মদীনার সেই মানুষদের দিকে, যাঁরা তাঁদের আশ্রয় দিয়েছিলেন। আর ৫৯:১০ আসে পরবর্তীদের কথায়, যাঁদের চেনা যায় ঈমানে অগ্রগামী ভাইদের জন্য তাঁদের দু'আ দিয়ে। তিনটিই আসে ৫৯:৭-এর পরে, যেখানে ফাই এমনভাবে ভাগ হয় যাতে সম্পদ শুধু ধনীদের মধ্যে ঘুরপাক না খায়।"
          },
          {
            "en": "Whether 59:9 continues that list is disputed; al-Qurtubi records both views. Some, Isma'il ibn Ishaq among them, read it as joined to what precedes, so that the Ansar share in the fay' with the emigrants; Qatada, in at-Tabari, likewise speaks of Allah fixing the share of these first two groups. Al-Qurtubi himself reads a fresh sentence of praise: the Ansar handed that fay' over to the emigrants, loved them, and did not envy them what had come to them alone.",
            "bn": "৫৯:৯ কি প্রাপকদের সেই তালিকারই অংশ? এ নিয়ে মতভেদ আছে, আর কুরতুবী দুই মতই উল্লেখ করেন। ইসমাঈল ইবন ইসহাকসহ কেউ কেউ আয়াতটিকে আগের কথার সঙ্গে যুক্ত ধরেন। তাহলে ফাইয়ে মুহাজিরদের সঙ্গে আনসাররাও অংশীদার। তাবারীর বর্ণনায় কাতাদাও বলেন, প্রথম এই দুই দলের অংশ আল্লাহ স্থির করে দিয়েছেন। কুরতুবীর নিজের মত ভিন্ন: এখান থেকে প্রশংসার নতুন বাক্য শুরু। আনসাররা সেই ফাই মুহাজিরদের হাতে ছেড়ে দিয়েছিলেন, তাঁদের ভালোবেসেছিলেন, আর যা কেবল তাঁদের ভাগে এসেছিল তার জন্য হিংসা করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Home and a Faith",
          "bn": "এক ঘর, এক ঈমান"
        },
        "p": [
          {
            "en": "At-Tabari glosses the opening plainly: they took Madinah, the city of the Messenger ﷺ, and built it into dwellings, and took the faith in Allah and His Messenger, before the emigrants came. Al-Baghawi reorders it: they settled the home before the emigrants arrived, having already believed, since faith is not a place of settling. He adds that they accepted Islam in their own homes and built mosques two years before the Prophet ﷺ arrived.",
            "bn": "শুরুর অংশটি তাবারী সাদামাটাভাবে ব্যাখ্যা করেন। মুহাজিররা আসার আগেই তাঁরা রাসূল ﷺ-এর শহর মদীনাকে আবাস বানিয়ে সেখানে ঘর তুলেছিলেন, আর আল্লাহ ও তাঁর রাসূলের প্রতি ঈমান এনেছিলেন। বাগাভী বাক্যটিকে নতুন করে সাজান: মুহাজিরদের আগমনের আগেই তাঁরা ঘরে বসতি গড়েছিলেন, ঈমান এনে। কারণ ঈমান বসত গড়ার জায়গা নয়। তিনি আরও বলেন, নবী ﷺ আসার দুই বছর আগেই তাঁরা নিজেদের এলাকায় ইসলাম গ্রহণ করে মসজিদ বানিয়েছিলেন।"
          },
          {
            "en": "For al-Qurtubi, wal-imana is accusative through a verb other than tabawwa'a, since settling happens only in places, meaning they held the faith sincerely. He compares fa-ajmi'u amrakum wa shuraka'akum in 10:71, where a second verb is understood, and the Arab line, I fed her straw and cold water. Or a word is elided, the places of faith; or one sense covers both, they clung to the home and the faith; or the faith is settled in as a metaphor.",
            "bn": "কুরতুবীর ব্যাখ্যায় 'ওয়াল ঈমানা' শব্দে যবর এসেছে তাবাওয়াআ ছাড়া অন্য এক উহ্য ক্রিয়ার কারণে, কেননা বসতি গড়া যায় কেবল কোনো স্থানে। অর্থাৎ তাঁরা ঈমানকে খাঁটিভাবে ধারণ করেছিলেন। তিনি তুলনা টানেন ১০:৭১-এর 'ফাআজমিঊ আমরাকুম ওয়া শুরাকাআকুম'-এর সঙ্গে, যেখানে দ্বিতীয় একটি ক্রিয়া উহ্য। আরবের সেই পঙক্তির সঙ্গেও: আমি তাকে খাওয়ালাম খড় আর ঠান্ডা পানি। অথবা মাঝখানে একটি শব্দ উহ্য, অর্থাৎ ঈমানের ঠিকানা। অথবা একটি অর্থই দুটিকে ধরে: তাঁরা ঘর আর ঈমান দুটিকেই আঁকড়ে ছিলেন। অথবা ঈমানে বসত করার কথাটা রূপক।"
          },
          {
            "en": "On min qablihim, before them, the two differ slightly. Ibn Kathir: they lived in the abode of hijrah before the emigrants and believed before many of them. Al-Qurtubi: the verse does not mean the Ansar believed before the emigrants, only before the Prophet's ﷺ hijrah to them. 'Umar's charge to his successor, in al-Bukhari's Sahih (4888) and cited by Ibn Kathir, uses the verse's words with that very time-marker: before the Prophet ﷺ emigrated.",
            "bn": "'মিন কাবলিহিম', অর্থাৎ তাঁদের আগে, এর ব্যাখ্যায় দুই মতের মধ্যে সামান্য ফারাক আছে। ইবন কাসীর বলেন, মুহাজিরদের আগেই তাঁরা হিজরতের শহরে বাস করছিলেন, আর তাঁদের অনেকের আগে ঈমান এনেছিলেন। কুরতুবী বলেন, আয়াতের উদ্দেশ্য এ নয় যে আনসাররা মুহাজিরদের আগে ঈমান এনেছেন, বরং নবী ﷺ তাঁদের কাছে হিজরত করে আসার আগে। উমর (রাঃ) পরবর্তী খলীফাকে যে অসিয়ত করেছিলেন, বুখারী তা তাঁর সহীহ গ্রন্থে এনেছেন (৪৮৮৮), আর ইবন কাসীর এখানে উদ্ধৃত করেন। সেখানে আয়াতেরই শব্দ, আর সময়ের চিহ্নটাও এটাই: নবী ﷺ হিজরত করার আগে।"
          }
        ]
      },
      {
        "h": {
          "en": "Property Handed On Gladly",
          "bn": "খুশিমনে ছেড়ে দেওয়া সম্পদ"
        },
        "p": [
          {
            "en": "La yajiduna fi sudurihim hajatan mimma utu. At-Tabari ties it to an event, relating through Ibn Ishaq that the Banu an-Nadir left their properties to the Messenger ﷺ, his alone to place where he willed. He divided them among the first emigrants and not the Ansar, except Sahl ibn Hunayf and Abu Dujanah, who mentioned their poverty and were given a share. These verses record what befell a particular tribe in its own time; they license nothing against any living person or community.",
            "bn": "'লা ইয়াজিদূনা ফী সুদূরিহিম হাজাতাম মিম্মা ঊতূ।' তাবারী বাক্যটিকে একটি ঘটনার সঙ্গে জোড়েন। ইবন ইসহাকের সূত্রে তিনি বর্ণনা করেন: বনু নাযীর তাদের সম্পত্তি রাসূল ﷺ-এর জন্য ছেড়ে গিয়েছিল, ফলে তা ছিল একান্ত তাঁর, যেখানে ইচ্ছা সেখানে দেওয়ার। তিনি তা ভাগ করে দেন প্রথম দিকের মুহাজিরদের মধ্যে, আনসারদের দেননি। ব্যতিক্রম ছিলেন সাহল ইবন হুনাইফ ও আবু দুজানা, নিজেদের অভাবের কথা জানালে তাঁদেরও দেওয়া হয়। এ আয়াতগুলো একটি নির্দিষ্ট গোত্রের সঙ্গে তার নিজের সময়ে যা ঘটেছিল, তার বিবরণ। আজকের কোনো মানুষ বা জাতির বিরুদ্ধে এগুলো কোনো কিছুরই অনুমতি দেয় না।"
          },
          {
            "en": "Al-Qurtubi tells the scene without a chain. The emigrants were living in the Ansar's houses. When the Banu an-Nadir's property came, the Prophet ﷺ called the Ansar, thanked them, and offered a choice: divide it between you and them, with the emigrants staying on in your homes, or give it to them and they leave your houses. Sa'd ibn 'Ubadah and Sa'd ibn Mu'adh answered: divide it among the emigrants, and let them stay in our homes. The Ansar called out: we are content and we submit.",
            "bn": "কুরতুবী দৃশ্যটি বর্ণনা করেন কোনো সনদ ছাড়া। মুহাজিররা তখন আনসারদের ঘরেই থাকতেন। বনু নাযীরের সম্পদ হাতে এলে নবী ﷺ আনসারদের ডেকে কৃতজ্ঞতা জানালেন, তারপর দুটি পথ সামনে রাখলেন। চাইলে এ সম্পদ তোমাদের আর তাদের মধ্যে ভাগ হবে, আর মুহাজিররা আগের মতোই তোমাদের ঘরে থাকবে। নয়তো সবটা তাদের দেওয়া হবে, আর তারা তোমাদের ঘর ছেড়ে চলে যাবে। সা'দ ইবন উবাদা ও সা'দ ইবন মুআয জবাব দিলেন: সবটা মুহাজিরদের মধ্যে ভাগ করে দিন, আর তাঁরা আমাদের ঘরেই থাকুন। আনসাররা সমস্বরে বললেন: আমরা রাজি, আমরা মেনে নিলাম।"
          },
          {
            "en": "The Prophet ﷺ prayed, O Allah, have mercy on the Ansar and the sons of the Ansar, and gave to the emigrants; al-Qurtubi counts three Ansar who still received a share, at-Tabari names two. Another report differs in tone. Ibn Zayd, in at-Tabari and Ibn Kathir, says some Ansar spoke about the property and 59:6 reproached them. The Prophet ﷺ said their brothers had left wealth and children to come to them: they do not know farm work, so do it for them and share the fruit. They agreed.",
            "bn": "নবী ﷺ দু'আ করলেন: হে আল্লাহ, আনসারদের ও আনসারদের সন্তানদের প্রতি রহম করুন। তারপর সম্পদ দিলেন মুহাজিরদের। ব্যতিক্রম হিসেবে যে আনসাররা অংশ পেয়েছিলেন, কুরতুবী তাঁদের সংখ্যা বলেন তিনজন, আর তাবারী নাম বলেন দুজনের। আরেকটি বর্ণনার সুর আলাদা। তাবারী ও ইবন কাসীরে ইবন যায়দ বলেন, কিছু আনসার এ সম্পদ নিয়ে কথা তুলেছিলেন, আর ৫৯:৬ তাঁদের মৃদু তিরস্কার করে। নবী ﷺ তাঁদের মনে করিয়ে দিলেন, তোমাদের ভাইয়েরা সম্পদ আর সন্তান ছেড়ে তোমাদের কাছে এসেছে। তারা খেতখামারের কাজ জানে না। কাজটা তোমরা করে দাও, আর ফল ভাগ করে নাও। তাঁরা রাজি হলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Chest Did Not Hold",
          "bn": "বুকে যা জায়গা পায়নি"
        },
        "p": [
          {
            "en": "Al-Hasan al-Basri, in at-Tabari and Ibn Kathir, says the hajah is envy. Al-Baghawi gives three words: resentment, anger and envy. Al-Qurtubi reads two elided words, the touch of need from the loss of what they were given, and offers a definition: whatever a person finds in his chest that needs removing is a hajah. He also allows another sense, that they felt no want when what reached them was little, but were content with it.",
            "bn": "তাবারী ও ইবন কাসীরে হাসান বসরী বলেন, এই হাজাহ মানে হিংসা। বাগাভী তিনটি শব্দ দেন: ক্ষোভ, রাগ আর হিংসা। কুরতুবী এখানে দুটি শব্দ উহ্য ধরেন, অর্থাৎ যা তাঁদের দেওয়া হয়েছে তা না পাওয়ার কারণে অভাবের ছোঁয়া। সঙ্গে একটি সংজ্ঞাও দেন: মানুষ বুকে এমন যা কিছু টের পায়, যা দূর করা দরকার, তা-ই হাজাহ। তিনি আরেকটি অর্থের সুযোগও রাখেন: নিজেদের ভাগে অল্প এলেও তাঁরা কোনো অভাব বোধ করতেন না, বরং তাতেই সন্তুষ্ট থাকতেন।"
          },
          {
            "en": "The commentators differ on what was given. At-Tabari and al-Baghawi say the fay' that went to the emigrants; the Muyassar says the fay' and other things; Ibn Kathir widens it to the rank, honour and precedence in mention by which Allah favoured them. As-Sa'di sees here hearts free of rancour and envy, and draws a further conclusion: since Allah names the emigrants first and says they were given what the Ansar were not, the emigrants rank higher, having joined hijrah to support.",
            "bn": "কী দেওয়া হয়েছিল, তা নিয়ে মুফাসসিরদের মধ্যে ভিন্নতা আছে। তাবারী ও বাগাভী বলেন, মুহাজিরদের দেওয়া ফাই। মুয়াসসার বলে, ফাই ও অন্যান্য জিনিস। ইবন কাসীর পরিধিটা বাড়িয়ে দেন: মর্যাদা, সম্মান, আর উল্লেখে আগে আসা, যা দিয়ে আল্লাহ তাঁদের বিশিষ্ট করেছেন। সা'দীর কাছে বাক্যটি এমন অন্তরের প্রমাণ, যেখানে বিদ্বেষ বা হিংসা নেই। তিনি আরও একটি সিদ্ধান্ত টানেন। আল্লাহ মুহাজিরদের কথা আগে বলেছেন, আর জানিয়েছেন তাঁদের এমন কিছু দেওয়া হয়েছে যা আনসারদের দেওয়া হয়নি। তাই মর্যাদায় মুহাজিররা এগিয়ে, কারণ তাঁরা হিজরত ও নুসরাত দুটিই একসঙ্গে করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Lamp Put Out",
          "bn": "নিভিয়ে দেওয়া বাতি"
        },
        "p": [
          {
            "en": "Ibn Kathir, at-Tabari, al-Baghawi, al-Qurtubi and as-Sa'di all attach an occasion to the clause on preference. In al-Bukhari's wording (4889), quoted by Ibn Kathir, Abu Hurayrah (RA) said: A man came to the Messenger of Allah ﷺ and said: Messenger of Allah, hardship has struck me. He sent to his wives and found nothing with them. The Messenger of Allah ﷺ said: Is there no man who will host this one tonight, may Allah have mercy on him? A man of the Ansar stood and said: I will, Messenger of Allah.",
            "bn": "ঈসারের বাক্যটির সঙ্গে ইবন কাসীর, তাবারী, বাগাভী, কুরতুবী ও সা'দী সবাই একটি শানে নুযূল জুড়ে দেন। ইবন কাসীর যে বর্ণনা উদ্ধৃত করেন, তা বুখারীর ভাষ্য (৪৮৮৯)। আবু হুরায়রা (রাঃ) বলেন: এক ব্যক্তি আল্লাহর রাসূল ﷺ-এর কাছে এসে বলল, হে আল্লাহর রাসূল, আমি কষ্টে পড়েছি। তিনি তাঁর স্ত্রীদের কাছে লোক পাঠালেন, কিন্তু তাঁদের কাছে কিছুই পেলেন না। তখন আল্লাহর রাসূল ﷺ বললেন: এমন কেউ কি নেই, যে আজ রাতে একে মেহমান করবে? আল্লাহ তার প্রতি রহম করুন। আনসারদের এক ব্যক্তি দাঁড়িয়ে বললেন: আমি, হে আল্লাহর রাসূল।"
          },
          {
            "en": "He went to his family and said to his wife: The guest of the Messenger of Allah ﷺ; keep nothing back from him. She said: By Allah, I have nothing but the children's food. He said: When the children want their supper, put them to sleep, then come and put out the lamp, and we will fold our stomachs tonight. She did so. In the morning the man went to the Messenger of Allah ﷺ, who said: Allah, Mighty and Majestic, marvelled, or laughed, at so-and-so and so-and-so. And Allah, Mighty and Majestic, sent down: and they prefer others over themselves, even though they are in privation.",
            "bn": "তিনি পরিবারের কাছে গিয়ে স্ত্রীকে বললেন: আল্লাহর রাসূল ﷺ-এর মেহমান, তাঁর জন্য কিছুই বাঁচিয়ে রেখো না। স্ত্রী বললেন: আল্লাহর কসম, বাচ্চাদের খাবার ছাড়া আমার কাছে কিছু নেই। তিনি বললেন: বাচ্চারা রাতের খাবার চাইলে ওদের ঘুম পাড়িয়ে দিয়ো। তারপর এসে বাতিটা নিভিয়ে দিয়ো, আজ রাতে আমরা পেটে খিদে চেপে থাকব। স্ত্রী তা-ই করলেন। সকালে লোকটি আল্লাহর রাসূল ﷺ-এর কাছে গেলেন। তিনি বললেন: অমুক পুরুষ আর অমুক নারীর কাজে মহান পরাক্রমশালী আল্লাহ বিস্মিত হয়েছেন, কিংবা হেসেছেন। আর মহান পরাক্রমশালী আল্লাহ নাজিল করলেন: 'আর তারা নিজেদের উপর অন্যদের অগ্রাধিকার দেয়, যদিও তারা নিজেরাই অভাবে থাকে।'"
          },
          {
            "en": "Al-Bukhari placed it in his Sahih. Muslim relates it too (2054); one of his chains names the Ansari Abu Talha, as at-Tabari's report does, and another states the reason for the dark: let him think that we are eating. At-Tirmidhi relates a short form (3304) and grades it hasan sahih. Al-Qurtubi lists other occasions, among them a sheep's head passed through seven houses back to the first, and Ibn 'Abbas's report of the Banu an-Nadir offer; he judges the guest's story the soundest.",
            "bn": "বুখারী এটিকে তাঁর সহীহ গ্রন্থে রেখেছেন। মুসলিমও বর্ণনা করেছেন (২০৫৪)। তাঁর একটি সনদে আনসারী সাহাবীর নাম আবু তালহা, তাবারীর বর্ণনাতেও তাই। আরেকটি বর্ণনায় অন্ধকারের কারণটাও বলা আছে: তাকে বুঝতে দাও যে আমরাও খাচ্ছি। তিরমিযী একটি সংক্ষিপ্ত রূপ এনেছেন (৩৩০৪) এবং একে হাসান সহীহ বলেছেন। এই বাক্যের অন্য শানে নুযূলও কুরতুবী উল্লেখ করেন। যেমন একটি ছাগলের মাথা, যা সাতটি ঘর ঘুরে আবার প্রথম ঘরে ফিরে এসেছিল। আর বনু নাযীরের দিনের সেই প্রস্তাব নিয়ে ইবন আব্বাস (রাঃ)-এর বর্ণনা। তবে তাঁর বিচারে মেহমানের ঘটনাটিই সবচেয়ে বিশুদ্ধ।"
          }
        ]
      },
      {
        "h": {
          "en": "Giving With the Gap Open",
          "bn": "অভাবের ফাঁক খোলা রেখেই"
        },
        "p": [
          {
            "en": "Wa yu'thiruna 'ala anfusihim wa law kana bihim khasasah. Al-Qurtubi defines ithar as putting another before yourself and your worldly shares, wanting the shares of religion, and says it grows from strong certainty, firm love and patience under hardship. They prefer the emigrants with wealth and homes, not out of plenty but in need. As-Sa'di calls it the most complete kind of generosity, possible only from a pure character and a love of Allah above the self's appetites.",
            "bn": "'ওয়া ইউসিরূনা আলা আনফুসিহিম ওয়া লাও কানা বিহিম খাসাসাহ।' কুরতুবীর সংজ্ঞায় ঈসার মানে দুনিয়ার ভাগে নিজের চেয়ে অন্যকে আগে রাখা, দ্বীনের ভাগ পাওয়ার আশায়। তাঁর মতে এর জন্ম দৃঢ় ইয়াকীন, গভীর ভালোবাসা আর কষ্টে সবর থেকে। তাঁরা নিজেদের সম্পদ ও ঘরবাড়িতে মুহাজিরদের অগ্রাধিকার দেন, প্রাচুর্য থেকে নয়, বরং নিজেরাই অভাবী অবস্থায়। সা'দী একে বলেন দানশীলতার সবচেয়ে পূর্ণ রূপ। এমনটা আসে কেবল পবিত্র চরিত্র থেকে, আর এমন ভালোবাসা থেকে, যেখানে আল্লাহ নফসের চাহিদার আগে।"
          },
          {
            "en": "At-Tabari glosses khasasah as need and want; the word also names anything the eye passes through, like a window or a gap in a wall. Al-Qurtubi derives it from ikhtisas, being alone in a matter: khasasah is being singled out by need, need that unsettles a person's state. Ibn Kathir ranks this above 76:8 and 2:177, which praise giving food and wealth despite love of it: those give what they love and may not need, while these gave what they themselves needed.",
            "bn": "তাবারী খাসাসাহর অর্থ করেন প্রয়োজন ও অভাব। সঙ্গে জানান, শব্দটি এমন যে কোনো কিছুকেও বোঝায়, যার ভেতর দিয়ে চোখ চলে যায়, যেমন জানালা বা দেয়ালের ফাঁক। কুরতুবী শব্দটিকে আনেন ইখতিসাস থেকে, অর্থাৎ কোনো বিষয়ে একা হয়ে পড়া। তাঁর ব্যাখ্যায় খাসাসাহ মানে অভাবে একা পড়ে যাওয়া, এমন অভাব যাতে অবস্থাই নড়বড়ে হয়ে যায়। ইবন কাসীর এই স্তরকে রাখেন ৭৬:৮ ও ২:১৭৭-এর উপরে, যেখানে ভালোবাসা সত্ত্বেও খাবার ও সম্পদ দানের প্রশংসা আছে। তারা দেয় প্রিয় জিনিস, যার হয়তো তাদের দরকার নেই। আর এঁরা দিয়েছেন সেই জিনিস, যার দরকার তাঁদের নিজেদেরই ছিল।"
          },
          {
            "en": "Al-Qurtubi meets an objection: sound reports discourage giving away everything. That, he answers, concerns someone who cannot bear poverty patiently and may end up begging; the Ansar were not like that, and for them preference was better than holding back. In al-Bukhari's Sahih (3794), cited by Ibn Kathir, the Prophet ﷺ offered the Ansar land in Bahrain and they said: not unless you give our brothers among the emigrants the like of it. He told them to be patient until they met him, for after him others would be preferred over them.",
            "bn": "কুরতুবী একটি আপত্তির জবাব দেন: বিশুদ্ধ বর্ণনায় তো সব সম্পদ দান করে দিতে নিরুৎসাহিত করা হয়েছে। তাঁর উত্তর, সে কথা তার জন্য, যে অভাবে সবর করতে পারে না, শেষে হয়তো মানুষের কাছে হাত পাতবে। আনসাররা তেমন ছিলেন না। তাঁদের বেলায় ধরে রাখার চেয়ে অগ্রাধিকার দেওয়াই উত্তম ছিল। বুখারী তাঁর সহীহ গ্রন্থে বর্ণনা করেছেন (৩৭৯৪), আর ইবন কাসীর উদ্ধৃত করেন: নবী ﷺ আনসারদের বাহরাইনের ভূমি দিতে চাইলেন। তাঁরা বললেন, আমাদের মুহাজির ভাইদেরও সমান না দিলে নেব না। তিনি বললেন, আমার পরে তোমাদের উপর অন্যদের প্রাধান্য দেওয়া হবে, তাই আমার সঙ্গে দেখা হওয়া পর্যন্ত সবর করো।"
          }
        ]
      },
      {
        "h": {
          "en": "What Shuhh of the Soul Means",
          "bn": "নফসের শুহহ বলতে কী"
        },
        "p": [
          {
            "en": "Wa man yuqa shuhha nafsihi fa-ula'ika humu al-muflihun. At-Tabari names the unspoken agent: whoever Allah protects from the shuhh of his soul. In Arab speech, he says, shuhh is miserliness and withholding surplus wealth, yet the scholars hold that here it means consuming people's wealth without right. A man, he relates, told Ibn Mas'ud (RA) he feared ruin, being so tight-fisted that hardly anything left his hand. Ibn Mas'ud replied: that is bukhl, and an evil thing it is; the shuhh Allah mentions is eating your brother's wealth unjustly.",
            "bn": "'ওয়া মাই ইউকা শুহহা নাফসিহী ফাউলাইকা হুমুল মুফলিহূন।' কর্মবাচ্য যে কর্তাকে উহ্য রাখে, তাবারী তাঁকে স্পষ্ট করে দেন: আল্লাহ যাকে তার নফসের শুহহ থেকে রক্ষা করেন। তিনি বলেন, আরবদের ভাষায় শুহহ মানে কৃপণতা আর বাড়তি সম্পদ আটকে রাখা। তবে আলিমদের মতে এখানে এর অর্থ অন্যায়ভাবে মানুষের সম্পদ খাওয়া। তিনি বর্ণনা করেন, এক লোক ইবন মাসউদ (রাঃ)-কে বলল, আমার ভয় হয় আমি ধ্বংস হয়ে গেছি। আমি এমন কৃপণ যে হাত থেকে প্রায় কিছুই বের হয় না। ইবন মাসউদ (রাঃ) বললেন: এটা বুখল, আর বুখল খুবই মন্দ জিনিস। কিন্তু আল্লাহ যে শুহহের কথা বলেছেন, তা হলো জুলুম করে ভাইয়ের সম্পদ খাওয়া।"
          },
          {
            "en": "Here the commentators genuinely differ. Al-Qurtubi says shuhh and bukhl are the same, though some lexicographers make shuhh stronger; the Sihah has miserliness with greed. Tawus, in al-Qurtubi, separates them: bukhl is stinting with what is in your hand, shuhh is craving what is in other people's hands, lawful or not. For Ibn 'Umar, in al-Baghawi, it is the eye straining towards what is not one's own. As-Sa'di widens protection from it to every command: a self so guarded gives readily what Allah asks and leaves what He forbids.",
            "bn": "এখানে মুফাসসিরদের মধ্যে সত্যিকারের মতভেদ আছে। কুরতুবী বলেন, শুহহ আর বুখল একই জিনিস। তবে তিনি জানান, কোনো কোনো ভাষাবিদ শুহহকে বেশি তীব্র ধরেন, আর সিহাহ অভিধান বলে: লোভ মেশানো কৃপণতা। কুরতুবীর উদ্ধৃতিতে তাউস দুটিকে আলাদা করেন। বুখল হলো নিজের হাতে যা আছে তাতে কার্পণ্য, আর শুহহ হলো মানুষের হাতে যা আছে তার জন্য লালায়িত হওয়া, হালাল হোক বা হারাম। বাগাভীর উদ্ধৃতিতে ইবন উমর (রাঃ) বলেন, যা নিজের নয় তার দিকে চোখ লোলুপ হয়ে ওঠা। সা'দী এ থেকে রক্ষা পাওয়াকে সব নির্দেশ পর্যন্ত ছড়িয়ে দেন। এমন নফস আল্লাহর আদেশ খুশিমনে পালন করে, আর তাঁর নিষেধ ছেড়ে দেয়।"
          },
          {
            "en": "At-Tabari relates with his chain, without grading it, a narration from Anas (RA): free of shuhh is whoever pays zakah, hosts the guest and gives in calamity. Ibn Kathir, al-Baghawi and al-Qurtubi cite the Prophet's ﷺ warning, in Muslim's Sahih (2578) from Jabir (RA): Beware of oppression, for oppression will be darkness on the Day of Resurrection; and beware of shuhh, for shuhh destroyed those who were before you: it drove them to shed their blood and to treat as lawful what was forbidden to them. The successful, at-Tabari says, are those made to abide in Paradise.",
            "bn": "তাবারী নিজের সনদে আনাস (রাঃ) থেকে একটি বর্ণনা আনেন, তবে এর মান উল্লেখ করেন না: যে যাকাত আদায় করে, মেহমানের আপ্যায়ন করে, আর বিপদের সময় দান করে, সে শুহহ থেকে মুক্ত। এরপর ইবন কাসীর, বাগাভী ও কুরতুবী নবী ﷺ-এর একটি সতর্কবাণী উদ্ধৃত করেন, যা মুসলিম তাঁর সহীহ গ্রন্থে জাবির (রাঃ) থেকে বর্ণনা করেছেন (২৫৭৮): 'তোমরা জুলুম থেকে বাঁচো, কেননা কিয়ামতের দিন জুলুম হবে অন্ধকার। আর শুহহ থেকে বাঁচো, কেননা শুহহ তোমাদের আগের লোকদের ধ্বংস করেছে। এটিই তাদের রক্ত ঝরাতে আর তাদের জন্য হারাম জিনিসকে হালাল করে নিতে প্ররোচিত করেছিল।' তাবারী বলেন, সফলকাম তারাই, যাদের জান্নাতে চিরস্থায়ী করা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer While Circling",
          "bn": "তাওয়াফের মাঝে এক দু'আ"
        },
        "p": [
          {
            "en": "At-Tabari, Ibn Kathir and al-Qurtubi relate from Abu al-Hayyaj al-Asadi that he saw a man circling the House who said only: O Allah, protect me from the shuhh of my soul. Asked about it, the man said: if I am protected from the shuhh of my soul, I will not steal, nor commit zina, nor do any of it. The man was 'Abd ar-Rahman ibn 'Awf (RA). His prayer keeps the verse's passive: protection is asked for, because it is given.",
            "bn": "তাবারী, ইবন কাসীর ও কুরতুবী আবুল হাইয়াজ আল-আসাদী থেকে বর্ণনা করেন: কাবা তাওয়াফের সময় তিনি এক ব্যক্তিকে দেখলেন, যিনি শুধু এটুকুই বলছিলেন: হে আল্লাহ, আমাকে আমার নফসের শুহহ থেকে রক্ষা করুন। এর বেশি কিছু নয়। জিজ্ঞেস করলে তিনি বললেন: আমাকে যদি আমার নফসের শুহহ থেকে রক্ষা করা হয়, তবে আমি চুরি করব না, যিনা করব না, এর কোনোটাই করব না। লোকটি ছিলেন আবদুর রহমান ইবন আওফ (রাঃ)। তাঁর দু'আয় আয়াতের কর্মবাচ্যটাই রয়ে গেছে। রক্ষা চেয়ে নিতে হয়, কারণ তা আসে দান হিসেবে।"
          },
          {
            "en": "Ibn Kathir reads 59:10 as the third class, those who followed the emigrants and the Ansar in their good works and pray for them, and sets 9:100 beside it. Ask, in 'Abd ar-Rahman's words, to be guarded from the shuhh of your own soul. Give once from what you need, not from what is left over, and quietly, as the lamp was put out so the guest would not see. And when someone else is favoured, look into your chest: the verse praises hearts that found nothing there.",
            "bn": "ইবন কাসীর ৫৯:১০-কে দেখেন তৃতীয় শ্রেণি হিসেবে: যারা ভালো কাজে মুহাজির ও আনসারদের অনুসরণ করে এবং তাঁদের জন্য দু'আ করে। পাশে তিনি রাখেন ৯:১০০। আবদুর রহমান (রাঃ)-এর ভাষায় নিজের নফসের শুহহ থেকে রক্ষা চান। অন্তত একবার দান করুন প্রয়োজনের জিনিস থেকে, উদ্বৃত্ত থেকে নয়। আর চুপচাপ, যেভাবে বাতি নিভিয়ে দেওয়া হয়েছিল যাতে মেহমান টের না পান। অন্য কেউ এগিয়ে গেলে নিজের বুকের ভেতরটা দেখুন। আয়াত প্রশংসা করছে সেই অন্তরের, যেখানে এমন কিছুই পাওয়া যায়নি।"
          }
        ]
      }
    ]
  },
  "59:10": {
    "sections": [
      {
        "h": {
          "en": "A Third Company Named",
          "bn": "নাম এল তৃতীয় দলের"
        },
        "p": [
          {
            "en": "Wa-lladhina ja'u min ba'dihim yaquluna: and those who came after them, saying. 59:8 has named the poor emigrants and 59:9 the people of Madinah who received them; now a third group enters. Ibn Kathir calls it the third class of those whose poor deserve a share of the fay': the emigrants, then the Ansar, then those who followed them in excellence, and he sets 9:100 beside it. Those followers, he says, are the ones who follow the emigrants' and Ansar's good traces and fine qualities and pray for them in secret and in public.",
            "bn": "ওয়াল্লাযীনা জাউ মিন বা'দিহিম ইয়াকূলূনা: আর যারা তাদের পরে এসেছে, এই বলে। ৫৯:৮ আয়াতে এসেছে দরিদ্র মুহাজিরদের কথা, ৫৯:৯ আয়াতে মাদীনার সেই মানুষদের কথা, যারা তাদের আশ্রয় দিয়েছিলেন। এবার ঢুকছে তৃতীয় একটি দল। ইবন কাসীর একে বলেন ফায়-এর হকদারদের তৃতীয় শ্রেণি: প্রথমে মুহাজির, তারপর আনসার, তারপর যারা সুন্দরভাবে তাদের অনুসরণ করেছে। পাশে তিনি রাখেন ৯:১০০ আয়াত। তাঁর ব্যাখ্যায় এই অনুসারীরা মুহাজির ও আনসারের ভালো পদচিহ্ন আর সুন্দর গুণ ধরে চলে, আর গোপনে ও প্রকাশ্যে তাদের জন্য দোয়া করে।"
          },
          {
            "en": "Notice what identifies this group. The first two were described by deeds: leaving home, sheltering, preferring others. This one is described by a sentence in its mouth. Al-Qurtubi reads yaquluna as a circumstantial clause, saying, so the prayer is the very state in which they arrive. As-Sa'di puts the point gently: it is virtue enough for those who come after to walk behind the first ones and follow their guidance, and so Allah named, among the latecomers, those who take them as leaders.",
            "bn": "দলটিকে কী দিয়ে চেনানো হলো, খেয়াল করুন। প্রথম দুই দলের পরিচয় ছিল কাজে: ঘর ছাড়া, আশ্রয় দেওয়া, অন্যকে নিজের উপর প্রাধান্য দেওয়া। এ দলের পরিচয় তাদের মুখের একটি বাক্যে। কুরতুবী ইয়াকূলূনা শব্দটিকে হাল ধরে পড়েন, মানে 'এই বলতে বলতে'। দোয়াটাই তাহলে তাদের আগমনের অবস্থা। সা'দী কথাটা বলেন কোমলভাবে। পরে যারা আসে, তাদের মর্যাদার জন্য এটুকুই যথেষ্ট যে তারা প্রথমদের পেছনে হাঁটে আর তাদের পথ ধরে চলে। তাই পরে আসাদের মধ্যে আল্লাহ উল্লেখ করেছেন তাদের, যারা ওঁদের অনুসরণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "After Whom, Exactly?",
          "bn": "ঠিক কাদের পরে?"
        },
        "p": [
          {
            "en": "Most of the commentators read the phrase as wide open. Al-Baghawi: the Tabi'un, those who come after the emigrants and the Ansar until the Day of Resurrection. Al-Qurtubi: the Tabi'un and whoever enters Islam until the Day of Resurrection. The Muyassar: the believers who came after the Ansar and the first emigrants. On this reading every believer born since, whoever recites the verse today included, is inside its sentence.",
            "bn": "বেশিরভাগ মুফাসসির শব্দগুচ্ছটিকে পড়েন সবার জন্য খোলা হিসেবে। বাগাভী বলেন: তাবিঈন, অর্থাৎ মুহাজির ও আনসারের পরে কিয়ামত পর্যন্ত যারা আসবে। কুরতুবী বলেন: তাবিঈন এবং কিয়ামত পর্যন্ত যে-ই ইসলামে প্রবেশ করবে। মুয়াসসারের ভাষায়: আনসার ও প্রথম মুহাজিরদের পরে আসা মুমিনরা। এই পাঠে তারপর থেকে জন্ম নেওয়া প্রত্যেক মুমিন আয়াতের ভেতরে আছেন, আজ যিনি আয়াতটি পড়ছেন তিনিও।"
          },
          {
            "en": "At-Tabari's lead reading is different. He takes them as those who came after the people who had settled the abode and faith, meaning the emigrants, who ask forgiveness for their brothers among the Ansar who preceded them in faith. Then, with the words it was said, he gives a second reading: those who accepted Islam after the people of the abode. From Mujahid he relays the short gloss: those who accepted Islam. So at-Tabari's first view keeps the verse inside the first generation, as one group of Companions praying for another.",
            "bn": "তাবারীর প্রধান পাঠ ভিন্ন। তাঁর মতে এরা হলো যারা দারুল হিজরতে ঈমান নিয়ে আগে থেকে বসবাসকারীদের পরে এসেছে, অর্থাৎ মুহাজিররা। তারা আনসারদের মধ্যে তাদের সেই ভাইদের জন্য মাগফিরাত চায়, যারা ঈমানে তাদের আগে ছিলেন। এরপর 'বলা হয়েছে' কথাটি জুড়ে তিনি দ্বিতীয় একটি পাঠ আনেন: যারা মাদীনাবাসীদের পরে ইসলাম গ্রহণ করেছে। মুজাহিদ থেকে তিনি আনেন সংক্ষিপ্ত ব্যাখ্যা: যারা ইসলাম গ্রহণ করেছে। ফলে তাবারীর প্রথম মত আয়াতটিকে প্রথম প্রজন্মের ভেতরেই রাখে। সাহাবীদের এক দল দোয়া করছেন আরেক দলের জন্য।"
          },
          {
            "en": "Al-Qurtubi records two narrower readings as well. As-Suddi and al-Kalbi said they are those who emigrated later, and al-Hasan said they are those who made their way to the Prophet ﷺ in Madinah after the hijra had ended. Al-Qurtubi rejects the reading of as-Suddi and al-Kalbi on the strength of a hadith taken up below. The views stand side by side: the first generation praying for itself, the later emigrants, or every believer to the end of time. The commentators did not settle on one.",
            "bn": "কুরতুবী আরও দুটি সংকীর্ণ পাঠ উল্লেখ করেন। সুদ্দী ও কালবী বলেছেন, এরা পরে হিজরতকারী লোকেরা। আর হাসান বলেছেন, এরা তারা, যারা হিজরতের পালা শেষ হওয়ার পর মাদীনায় নবী ﷺ-এর কাছে এসেছিল। সুদ্দী ও কালবীর পাঠ কুরতুবী প্রত্যাখ্যান করেন একটি হাদীসের ভিত্তিতে, যা সামনে আসছে। মতগুলো তাই পাশাপাশি দাঁড়িয়ে: প্রথম প্রজন্ম নিজেদের জন্য দোয়া করছে, অথবা পরে হিজরতকারীরা, অথবা কিয়ামত পর্যন্ত প্রতিটি মুমিন। মুফাসসিররা কোনো একটিতে একমত হননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Went Ahead in Faith",
          "bn": "ঈমানে যারা এগিয়ে গেছেন"
        },
        "p": [
          {
            "en": "Who, then, are the brothers who preceded us in faith? Al-Qurtubi gives two aspects. In the first, the believers were told to ask forgiveness for the believers of the People of the Book who came before this ummah. In the second, they were told to ask forgiveness for the foremost of the emigrants and the Ansar. For the second he cites Ibn 'Abbas (RA): Allah commanded seeking forgiveness for the Companions of Muhammad ﷺ while knowing that they would be put to trials.",
            "bn": "তাহলে ঈমানে আমাদের অগ্রবর্তী ভাই কারা? কুরতুবী দুটি দিক উল্লেখ করেন। প্রথমটিতে মুমিনদের বলা হয়েছে এই উম্মতের আগে আসা আহলে কিতাবের মুমিনদের জন্য মাগফিরাত চাইতে। দ্বিতীয়টিতে বলা হয়েছে অগ্রগামী মুহাজির ও আনসারদের জন্য মাগফিরাত চাইতে। দ্বিতীয় মতের পক্ষে তিনি আনেন ইবন আব্বাস (রাঃ)-এর কথা: আল্লাহ মুহাম্মাদ ﷺ-এর সাহাবীদের জন্য মাগফিরাত চাওয়ার আদেশ দিয়েছেন, অথচ তিনি জানতেন তাঁরা নানা পরীক্ষায় পড়বেন।"
          },
          {
            "en": "As-Sa'di widens it further: this is a prayer that takes in all the believers, the foremost Companions, those before them and those after. He counts it among the virtues of faith that believers benefit one another and pray for one another, because shared faith ties a brotherhood whose branches include praying for each other and loving each other. He reads in it, too, that they admit their sins and ask forgiveness for them, and ask it for one another. The verse's own order carries that: forgive us comes first, and only then our brothers.",
            "bn": "সা'দী পরিধি আরও বড় করেন। তাঁর মতে এ দোয়া সব মুমিনকে ধারণ করে: অগ্রগামী সাহাবী, তাদের আগের মানুষ, তাদের পরের মানুষ। ঈমানের একটি ফযীলত তিনি এখানে দেখেন। মুমিনরা একে অন্যের দ্বারা উপকৃত হয়, একে অন্যের জন্য দোয়া করে। কারণ অভিন্ন ঈমান ভ্রাতৃত্বের বাঁধন তৈরি করে, আর সে বাঁধনের শাখা হলো পরস্পরের জন্য দোয়া আর পরস্পরকে ভালোবাসা। তিনি এতে আরও দেখেন, তারা নিজেদের গুনাহ স্বীকার করে মাফ চায়, আর একে অন্যের জন্যও মাফ চায়। আয়াতের নিজের ক্রমেও কথাটা আছে: আগে 'আমাদের মাফ করুন', তারপর 'আমাদের ভাইদের'।"
          }
        ]
      },
      {
        "h": {
          "en": "Brothers Not Yet Come",
          "bn": "যে ভাইয়েরা এখনো আসেনি"
        },
        "p": [
          {
            "en": "Al-Qurtubi cites a hadith he calls sahih, and it is in Sahih Muslim (249), from Abu Hurayra (RA): the Messenger of Allah ﷺ came to the graveyard and said, \"Peace be upon you, abode of a believing people, and we, if Allah wills, will join you. I wish we had seen our brothers.\" They said: are we not your brothers, O Messenger of Allah? He said: \"You are my Companions, and our brothers are those who have not yet come.\" The hadith goes on to say he will know them by the marks of wudu and will reach the Basin ahead of them.",
            "bn": "কুরতুবী একটি হাদীস আনেন, যাকে তিনি সহীহ বলেন। হাদীসটি সহীহ মুসলিমে (২৪৯) আবূ হুরাইরা (রাঃ) থেকে আছে: আল্লাহর রসূল ﷺ কবরস্থানে এলেন এবং বললেন, \"তোমাদের প্রতি সালাম, হে মুমিন সম্প্রদায়ের আবাস। আল্লাহ চাইলে আমরাও তোমাদের সঙ্গে মিলিত হব। আমার ইচ্ছা হয়, আমরা যদি আমাদের ভাইদের দেখতে পেতাম।\" সাহাবীরা বললেন, হে আল্লাহর রসূল, আমরা কি আপনার ভাই নই? তিনি বললেন, \"তোমরা আমার সাহাবী। আর আমাদের ভাই তারা, যারা এখনো আসেনি।\" হাদীসের বাকি অংশে আছে, ওযূর চিহ্ন দেখে তিনি তাদের চিনবেন, আর হাওযে তিনি তাদের আগে পৌঁছে যাবেন।"
          },
          {
            "en": "Al-Qurtubi draws his conclusion directly: the Prophet ﷺ made clear that their brothers are everyone who comes after them, not, as as-Suddi and al-Kalbi said, the later emigrants. Set beside the verse, the hadith shows the bond running both ways. The Messenger ﷺ, standing among the graves, longed for believers he had never met; the verse teaches those believers to turn back and pray for the ones who went before.",
            "bn": "কুরতুবী সরাসরি সিদ্ধান্ত টানেন। নবী ﷺ স্পষ্ট করে দিয়েছেন, তাদের ভাই হলো তাদের পরে আসা প্রত্যেকে। সুদ্দী ও কালবী যেমন বলেছেন, শুধু পরে হিজরতকারীরা নয়। আয়াতের পাশে হাদীসটি রাখলে দেখা যায়, বন্ধনটা দুই দিক থেকেই চলে। কবরের মাঝে দাঁড়িয়ে আল্লাহর রসূল ﷺ এমন মুমিনদের দেখার আকাঙ্ক্ষা করেছেন, যাদের সঙ্গে তাঁর কখনো দেখা হয়নি। আর আয়াত সেই মুমিনদের শেখায় পেছনে ফিরে আগে চলে যাওয়াদের জন্য দোয়া করতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Little or Much of It",
          "bn": "অল্প হোক বা বেশি"
        },
        "p": [
          {
            "en": "Wa-la taj'al fi qulubina ghillan lilladhina amanu: and put not in our hearts ghill towards those who have believed. At-Tabari: rancour and malice. Ibn Kathir: hatred and envy. Al-Baghawi: deceit, envy and hatred. Al-Qurtubi and the Muyassar: spite and envy. Ibn Zayd, in at-Tabari, phrases the request as do not let our hearts inherit ghill towards anyone of the people of Your religion, and at-Tabari himself explains those who have believed as anyone of the people of faith in You.",
            "bn": "ওয়ালা তাজআল ফী কুলূবিনা গিল্লাল লিল্লাযীনা আমানূ: আর যারা ঈমান এনেছে তাদের প্রতি আমাদের অন্তরে গিল রাখবেন না। তাবারী: চাপা ক্ষোভ ও বিদ্বেষ। ইবন কাসীর: ঘৃণা ও হিংসা। বাগাভী: কপটতা, হিংসা ও ঘৃণা। কুরতুবী ও মুয়াসসার: আক্রোশ ও হিংসা। তাবারীতে ইবন যায়দ চাওয়াটাকে বলেন এভাবে: আপনার দ্বীনের কোনো একজন মানুষের প্রতিও আমাদের অন্তরে গিলের উত্তরাধিকার রাখবেন না। আর তাবারী নিজে 'যারা ঈমান এনেছে' কথাটির ব্যাখ্যা দেন: আপনার প্রতি ঈমান আনা যে-কেউ।"
          },
          {
            "en": "As-Sa'di adds two things. The negation covers ghill little or much, and when it is gone its opposite takes its place: love among the believers, loyalty, sincere goodwill, which are among the rights believers have on one another. And the prayer carries a whole conduct with it: loving one another, wanting for a brother what one wants for oneself, and wishing him well whether he is present or absent, alive or dead. The Muyassar draws the plainest lesson: a Muslim should speak well of those who went before him and pray for them.",
            "bn": "সা'দী দুটি কথা যোগ করেন। এখানে গিলকে নাকচ করা হয়েছে অল্প-বেশি সব মিলিয়ে। আর গিল সরে গেলে তার জায়গা নেয় তার উল্টোটা: মুমিনদের মধ্যে ভালোবাসা, আপনত্ব, আন্তরিক কল্যাণকামনা। এগুলো মুমিনদের পরস্পরের উপর হক। দ্বিতীয় কথা, এ দোয়ার সঙ্গে আসে পুরো একটা আচরণ। একে অন্যকে ভালোবাসা, নিজের জন্য যা চাই ভাইয়ের জন্যও তা চাওয়া, আর সে সামনে থাকুক বা আড়ালে, জীবিত থাকুক বা মৃত, তার কল্যাণ চাওয়া। মুয়াসসার সবচেয়ে সহজ শিক্ষাটা টানে: মুসলিম তার পূর্বসূরিদের কথা ভালোভাবে বলবে আর তাদের জন্য দোয়া করবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Told to Ask Forgiveness for Them",
          "bn": "তাদের জন্য মাফ চাওয়ার আদেশ"
        },
        "p": [
          {
            "en": "Qatada, in at-Tabari, reads the verse as a command with a boundary: they were told only to ask forgiveness for the Companions of the Prophet ﷺ, and they were not told to revile them. 'A'isha (RA) said the same with sorrow. In Sahih Muslim (3022) her nephew 'Urwa reports that she said to him: \"O son of my sister, they were commanded to seek forgiveness for the Companions of the Prophet ﷺ, and they reviled them.\" Muslim's wording does not name the verse; Ibn Kathir, from Ibn Abi Hatim, adds that she then recited it.",
            "bn": "তাবারীতে কাতাদা আয়াতটিকে পড়েন একটি সীমারেখাসহ আদেশ হিসেবে: তাদের শুধু নবী ﷺ-এর সাহাবীদের জন্য মাগফিরাত চাইতে বলা হয়েছিল, তাদের গালি দিতে বলা হয়নি। আয়েশা (রাঃ) একই কথা বলেছেন বেদনার সঙ্গে। সহীহ মুসলিমে (৩০২২) তাঁর বোনপো উরওয়া বর্ণনা করেন, তিনি তাকে বলেছিলেন: \"হে আমার বোনের ছেলে, তাদের আদেশ দেওয়া হয়েছিল নবী ﷺ-এর সাহাবীদের জন্য মাগফিরাত চাইতে, আর তারা তাঁদের গালি দিয়েছে।\" মুসলিমের বর্ণনায় আয়াতটির নাম নেই। ইবন কাসীর ইবন আবী হাতিম থেকে যোগ করেন, এরপর তিনি এ আয়াত তিলাওয়াত করেন।"
          },
          {
            "en": "Al-Baghawi, with his own chain, and al-Qurtubi carry a longer form in which 'A'isha adds a saying she raises to the Prophet ﷺ about this ummah's later generations; Ibn Kathir relays it from al-Baghawi. No collector's grading accompanies it in these texts, so it is only mentioned here. Al-Qurtubi also gives the counsel of al-'Awwam ibn Hawshab: I found the first part of this ummah saying, mention the good qualities of the Companions so that hearts are drawn to them, and do not mention what arose between them, lest you make people bold against them.",
            "bn": "বাগাভী নিজের সনদে এবং কুরতুবী আরেকটু দীর্ঘ রূপ আনেন। তাতে আয়েশা (রাঃ) এই উম্মতের পরের প্রজন্মগুলো নিয়ে একটি কথা যোগ করেন, যা তিনি নবী ﷺ-এর দিকে সম্পৃক্ত করেন। ইবন কাসীর এটি বাগাভী থেকে উদ্ধৃত করেন। এসব গ্রন্থে এর সঙ্গে কোনো সংকলকের মান-নির্ধারণ নেই, তাই এখানে শুধু উল্লেখ করা হলো। কুরতুবী আওয়াম ইবন হাওশাবের উপদেশও আনেন: এই উম্মতের প্রথম যুগের মানুষদের আমি বলতে শুনেছি, সাহাবীদের ভালো গুণগুলোর কথা বলো, যাতে মানুষের মন তাঁদের দিকে টানে। তাঁদের মধ্যে যা ঘটেছিল তা আলোচনা কোরো না, তাতে মানুষ তাঁদের ব্যাপারে দুঃসাহসী হয়ে উঠবে।"
          },
          {
            "en": "Qatada, in at-Tabari, also relays two reports with the words it was mentioned to us. One is confirmed in Sahih Muslim (2495), from Jabir (RA): a slave of Hatib came to the Messenger of Allah ﷺ complaining about Hatib and said, Hatib will surely enter the Fire. The Messenger of Allah ﷺ said: \"You have lied. He will not enter it, for he was present at Badr and al-Hudaybiya.\" This is a general narration, not attached to the verse; at-Tabari places it here through Qatada. The second, about the people of Badr, is only mentioned.",
            "bn": "তাবারীতে কাতাদা 'আমাদের কাছে বলা হয়েছে' কথাটি দিয়ে আরও দুটি বর্ণনা আনেন। একটি সহীহ মুসলিমে (২৪৯৫) জাবির (রাঃ) থেকে পাওয়া যায়: হাতিবের এক গোলাম আল্লাহর রসূল ﷺ-এর কাছে হাতিবের বিরুদ্ধে অভিযোগ নিয়ে এসে বলল, হাতিব নিশ্চয়ই জাহান্নামে যাবে। আল্লাহর রসূল ﷺ বললেন: \"তুমি মিথ্যা বলেছ। সে সেখানে যাবে না, কারণ সে বদর ও হুদাইবিয়ায় উপস্থিত ছিল।\" এটি একটি সাধারণ বর্ণনা, এ আয়াতের সঙ্গে সরাসরি যুক্ত নয়। তাবারী কাতাদার মাধ্যমে এটি এখানে রেখেছেন। দ্বিতীয় বর্ণনাটি বদরের সাহাবীদের নিয়ে, সেটি এখানে শুধু উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "The Station Still Open",
          "bn": "যে স্তর এখনো খোলা"
        },
        "p": [
          {
            "en": "Al-Baghawi and al-Qurtubi relate from Ibn Abi Layla: people are in three stations, the emigrants, those who settled the abode and faith, and those who came after them, so strive not to fall outside these stations. At-Tabari's shorter version names the first emigrants, recites this verse, and ends: the best one can be is in this station. Al-Qurtubi adds Mus'ab ibn Sa'd, and Ma'arif al-Qur'an repeats him: people are in three stations, two have passed and one remains, and the best you can be is in the station that remains.",
            "bn": "বাগাভী ও কুরতুবী ইবন আবী লায়লা থেকে বর্ণনা করেন: মানুষ তিনটি স্তরে বিভক্ত। মুহাজির, যারা দারুল হিজরতে ঈমান নিয়ে বসবাস করত, আর যারা তাদের পরে এসেছে। তাই চেষ্টা করো যেন এই স্তরগুলোর বাইরে পড়ে না যাও। তাবারীর সংক্ষিপ্ত রূপে তিনি প্রথম মুহাজিরদের নাম নেন, এ আয়াত পড়েন, তারপর বলেন: মানুষ সবচেয়ে ভালো থাকে এই স্তরে থাকলে। কুরতুবী মুসআব ইবন সা'দের কথাও আনেন, মাআরিফুল কুরআনও তা উদ্ধৃত করে: মানুষ তিনটি স্তরে। দুটি স্তর পেরিয়ে গেছে, একটি বাকি। তোমাদের জন্য সবচেয়ে ভালো হলো বাকি থাকা স্তরটিতে থাকা।"
          },
          {
            "en": "Al-Qurtubi then relays from some of the scholars a picture of light: be a sun; if you cannot, a moon; if you cannot, a shining star; if you cannot, a small star; and do not be cut off from the side of light. He explains it: be an emigrant; if you say you cannot, be one of the Ansar; if you cannot, act as they acted; and if you cannot, love them and ask forgiveness for them as Allah commanded you. The last rung needs no journey and no wealth, only a heart and a tongue.",
            "bn": "এরপর কুরতুবী কোনো কোনো আলেম থেকে আলোর একটি উপমা আনেন: সূর্য হও। না পারলে চাঁদ হও। তাও না পারলে উজ্জ্বল তারা হও। তাও না পারলে ছোট্ট একটি তারা হও। কিন্তু আলোর দিক থেকে বিচ্ছিন্ন হয়ো না। তিনি এর ব্যাখ্যা দেন: মুহাজির হও। যদি বলো পারি না, তবে আনসার হও। তাও না পারলে তাদের মতো আমল করো। তাও না পারলে তাদের ভালোবাসো আর তাদের জন্য মাগফিরাত চাও, যেমন আল্লাহ তোমাকে আদেশ করেছেন। শেষ ধাপে কোনো সফর লাগে না, সম্পদও লাগে না। লাগে শুধু একটি অন্তর আর একটি জিহ্বা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Share Kept for the Unborn",
          "bn": "অনাগতদের জন্য রাখা অংশ"
        },
        "p": [
          {
            "en": "The verse stands inside the passage on the fay', and 'Umar (RA) read it that way. Ibn Kathir cites from Ibn Jarir, through Malik ibn Aws, that 'Umar recited 9:60 and said this is for these, then 8:41 and said this is for these, then 59:7 on through this verse, and said: this verse has taken in the Muslims generally, and there is no one but has a right in it. Then: if I live, the shepherd in Sarw Himyar will surely receive his share of it without his brow sweating for it.",
            "bn": "আয়াতটি ফায় সংক্রান্ত অংশের ভেতরে, আর উমার (রাঃ) একে সেভাবেই পড়েছেন। ইবন কাসীর ইবন জারীর থেকে মালিক ইবন আওসের সূত্রে উদ্ধৃত করেন: উমার ৯:৬০ পড়ে বললেন, এটা এদের জন্য। তারপর ৮:৪১ পড়ে বললেন, এটা এদের জন্য। তারপর ৫৯:৭ থেকে পড়তে পড়তে এই আয়াত পর্যন্ত এসে বললেন: এ আয়াত মুসলিমদের সবাইকে ধারণ করেছে, এতে হক নেই এমন কেউ নেই। এরপর বললেন: আমি বেঁচে থাকলে সারও হিমইয়ারে থাকা রাখালও এতে তার অংশ পাবে, অথচ এর জন্য তার কপালে ঘামও ঝরবে না।"
          },
          {
            "en": "Ibn Kathir also gives Abu Dawud's report of this from az-Zuhri, and notes a break in its chain; it is only mentioned here. Al-Qurtubi reads the verse as support for dividing movable spoils while keeping land as a common holding for all Muslims, as 'Umar did. His reason: Allah assigned the fay' to three groups, the emigrants and the Ansar, who are known, and those who came after them, so the verse is general for all who follow and come after them until the Day of Judgment. He allows that a ruler may judge otherwise, and then his decision stands.",
            "bn": "ইবন কাসীর এ বিষয়ে যুহরী থেকে আবূ দাঊদের একটি বর্ণনাও আনেন, এবং জানিয়ে দেন যে এর সনদে বিচ্ছিন্নতা আছে। তাই এখানে শুধু উল্লেখ করা হলো। কুরতুবীর মতে আয়াতটি এ মতের পক্ষে দলিল যে অস্থাবর সম্পদ বণ্টন হবে, আর জমি থাকবে সব মুসলিমের যৌথ সম্পদ হয়ে, যেমন উমার (রাঃ) করেছিলেন। তাঁর যুক্তি: আল্লাহ ফায়-এর হকদার করেছেন তিনটি দলকে। মুহাজির ও আনসার, যাঁরা সবার চেনা, আর তাদের পরে আসা মানুষেরা। তাই আয়াতটি কিয়ামত পর্যন্ত তাদের অনুসারী ও পরে আসা সবার জন্য ব্যাপক। তবে তিনি এ সুযোগও রাখেন যে শাসক ইজতিহাদ করে ভিন্ন সিদ্ধান্ত নিলে তাঁর সিদ্ধান্তই বহাল থাকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Kind, Merciful, and a Mirror",
          "bn": "দয়াময়, পরম দয়ালু, আর একটি আয়না"
        },
        "p": [
          {
            "en": "Rabbana innaka Ra'ufun Rahim: our Lord, You are Kind and Merciful. At-Tabari explains the pair: You are possessed of kindness towards Your creation and of mercy towards whoever repents and seeks forgiveness for his sins. The Muyassar: You show Your servants a wide mercy, now and later. As-Sa'di says the prayer is sealed with two names that point to the fullness of Allah's mercy and the depth of His kindness, and that among its fruits, indeed its very purpose, is that He enables them to fulfil the rights of Allah and of His servants.",
            "bn": "রব্বানা ইন্নাকা রাউফুর রাহীম: হে আমাদের রব, আপনি দয়াময়, পরম দয়ালু। তাবারী নাম দুটির ব্যাখ্যা দেন: আপনি আপনার সৃষ্টির প্রতি স্নেহশীল, আর যে তওবা করে নিজের গুনাহের মাফ চায় তার প্রতি দয়ালু। মুয়াসসার বলে: আপনি আপনার বান্দাদের দুনিয়া ও আখিরাতে প্রশস্ত রহমত দেন। সা'দীর মতে দোয়াটি শেষ হয়েছে এমন দুটি নামে, যা আল্লাহর রহমতের পূর্ণতা আর তাঁর স্নেহের গভীরতা বোঝায়। এর একটি ফল, বরং এর মূল উদ্দেশ্যই হলো, তিনি তাদের আল্লাহর হক ও বান্দার হক আদায়ের তাওফীক দেন।"
          },
          {
            "en": "The verse describes a prayer and the people who make it. It does not hand anyone a list of who is outside it, and it licenses no verdict against any living person or community. Its test runs inward: is there a believer, before me or beside me, alive or dead, towards whom my heart is not clean? The practice is simple. Take the verse's own words into your du'a, after the prayer or at night: forgive me, forgive my brothers who went before me in faith, and leave no rancour in my heart towards any believer.",
            "bn": "আয়াতটি একটি দোয়া আর সেই দোয়াকারীদের বর্ণনা দেয়। কে এর বাইরে, এমন কোনো তালিকা আয়াতটি কারও হাতে দেয় না। আজকের কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে রায় দেওয়ার অনুমতিও দেয় না। এর পরীক্ষা চলে ভেতরের দিকে। আমার আগের বা আমার পাশের, জীবিত বা মৃত, এমন কোনো মুমিন কি আছেন, যার প্রতি আমার অন্তর পরিষ্কার নয়? আমলটা সহজ। নামাযের পরে বা রাতে আয়াতের শব্দগুলোই দোয়ায় নিয়ে আসুন: আমাকে মাফ করুন, ঈমানে আমার আগে যাওয়া ভাইদের মাফ করুন, আর কোনো মুমিনের প্রতি আমার অন্তরে বিদ্বেষ রাখবেন না।"
          }
        ]
      }
    ]
  },
  "59:11": {
    "sections": [
      {
        "h": {
          "en": "Looking With the Heart",
          "bn": "হৃদয়ের দৃষ্টিতে তাকানো"
        },
        "p": [
          {
            "en": "Alam tara ila alladhina nafaqu: have you not seen those who practised hypocrisy? The verse opens a new scene in al-Hashr. Verses 59:8 to 59:10 have just named three companies of believers: the emigrants, the Helpers, and those who came after them. Now the surah turns to a fourth group, who lived in the same town and made a very different kind of promise. At-Tabari spells out the address. Allah says to His Prophet Muhammad ﷺ: have you not looked with the eye of your heart, O Muhammad, and seen them?",
            "bn": "আলাম তারা ইলাল্লাযীনা নাফাকূ: তুমি কি তাদের দেখোনি, যারা মুনাফিকী করেছে? এখান থেকে সূরা হাশরে নতুন একটি দৃশ্য শুরু। ৫৯:৮ থেকে ৫৯:১০ আয়াতে এইমাত্র মুমিনদের তিনটি দলের কথা এসেছে: মুহাজির, আনসার, আর তাদের পরে যারা এসেছে। এবার সূরা ফেরে চতুর্থ এক দলের দিকে। তারা থাকত একই শহরে, কিন্তু তাদের প্রতিশ্রুতি ছিল একেবারে অন্য রকম। সম্বোধনটা তাবারী খুলে বলেন। আল্লাহ তাঁর নবী মুহাম্মাদ ﷺ-কে বলছেন: হে মুহাম্মাদ, তুমি কি অন্তরের চোখে তাকিয়ে তাদের দেখোনি?"
          },
          {
            "en": "Al-Baghawi defines the verb at once: nafaqu means they showed outwardly the opposite of what they hid within. Two commentators hear wonder in the opening question, placed differently. As-Sa'di says Allah expresses wonder at the state of the hypocrites, who raised hopes in their brothers among the People of the Book that they would help them and side with them against the believers. Al-Qurtubi places the wonder on the other party: at the Jews being taken in by the hypocrites' promise of help, though they knew these men held to no religion and no book.",
            "bn": "বাগাভী শুরুতেই ক্রিয়াটির অর্থ বলে দেন: নাফাকূ মানে, ভেতরে যা লুকিয়ে রেখেছিল, বাইরে দেখিয়েছে তার উল্টো। দুজন তাফসীরকার শুরুর প্রশ্নটিতে বিস্ময়ের সুর শোনেন, তবে বিস্ময়টা রাখেন দুই জায়গায়। সা'দী বলেন, আল্লাহ বিস্ময় প্রকাশ করছেন মুনাফিকদের অবস্থা দেখে। আহলে কিতাবের মধ্যে তাদের ভাইদের মনে তারা আশা জাগিয়েছিল যে তারা তাদের সাহায্য করবে, মুমিনদের বিরুদ্ধে তাদের পাশে দাঁড়াবে। কুরতুবী বিস্ময়টা রাখেন অন্য পক্ষের উপর। ইহুদিরা জানত, এই লোকেরা কোনো দীন বা কিতাবে বিশ্বাস রাখে না। তবু তারা মুনাফিকদের সাহায্যের প্রতিশ্রুতিতে ভুলে গেল, বিস্ময় সেখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Lists of Names",
          "bn": "নামের তিনটি তালিকা"
        },
        "p": [
          {
            "en": "Who were they? At-Tabari gives three answers. The first comes through Ibn Ishaq from Yazid ibn Ruman, and at-Tabari introduces the names with fima dhukira, as is reported: Abdullah ibn Ubayy ibn Salul, Wadi'a and Malik, the two sons of Nawfal, Suwayd and Da'is. When the Messenger of Allah ﷺ came against Banu an-Nadir, these men sent them word: hold firm and defend yourselves, for we will not hand you over; if you are fought we will fight with you, and if you go out we will go out with you.",
            "bn": "এরা কারা? তাবারী তিনটি উত্তর দেন। প্রথমটি ইবন ইসহাকের মাধ্যমে ইয়াযীদ ইবন রূমান থেকে। নামগুলো আনার আগে তাবারী বলে নেন 'ফীমা যুকিরা', অর্থাৎ যেমনটা বর্ণিত আছে। নামগুলো হলো: আবদুল্লাহ ইবন উবাই ইবন সালূল, নাওফালের দুই ছেলে ওয়াদীআ ও মালিক, সুওয়াইদ ও দাইস। রাসূলুল্লাহ ﷺ যখন যুদ্ধের জন্য বনু নাযীরের কাছে গেলেন, এরা তাদের কাছে খবর পাঠাল: শক্ত হয়ে থাকো, নিজেদের রক্ষা করো, আমরা তোমাদের শত্রুর হাতে তুলে দেব না। তোমাদের সঙ্গে যুদ্ধ হলে আমরাও তোমাদের সঙ্গে লড়ব, আর তোমরা বেরিয়ে গেলে আমরাও বেরিয়ে যাব।"
          },
          {
            "en": "The second answer is Mujahid's, reaching at-Tabari through Ibn Abi Najih by two routes: Abdullah ibn Ubayy ibn Salul, Rifa'a or Rafi'a ibn Tabut, Abdullah ibn Nabtal and Aws ibn Qayzi. At-Tabari even keeps a transmitter's hesitation. In one route the name wavers between Rifa'a and Rafi'a; al-Harith's route says Rifa'a and, at-Tabari notes, did not doubt it. The third answer is from Ibn Abbas, through Ibn Ishaq, from Ikrima or Sa'id ibn Jubayr: Abdullah ibn Ubayy ibn Salul and his companions, and whoever among them was on the same course.",
            "bn": "দ্বিতীয় উত্তর মুজাহিদের। ইবন আবী নাজীহের মাধ্যমে দুটি সূত্রে তা তাবারীর কাছে পৌঁছেছে: আবদুল্লাহ ইবন উবাই ইবন সালূল, রিফাআ বা রাফিআ ইবন তাবূত, আবদুল্লাহ ইবন নাবতাল আর আউস ইবন কাইযী। একজন বর্ণনাকারীর দ্বিধাটুকুও তাবারী রেখে দিয়েছেন। এক সূত্রে নামটি রিফাআ না রাফিআ, তা নিয়ে দোলাচল আছে। হারিসের সূত্রে নামটি রিফাআ, আর তাবারী জানান, তিনি এতে কোনো সন্দেহ করেননি। তৃতীয় উত্তর ইবন আব্বাস (রাঃ)-এর। ইবন ইসহাকের মাধ্যমে, ইকরিমা অথবা সাঈদ ইবন জুবাইর থেকে তা এসেছে: আবদুল্লাহ ইবন উবাই ইবন সালূল ও তার সঙ্গীরা, আর তাদের মধ্যে যারা একই পথে ছিল।"
          },
          {
            "en": "Al-Qurtubi gives a list of his own. Among the hypocrites, he says, were Abdullah ibn Ubayy ibn Salul, Abdullah ibn Nabtal and Rifa'a ibn Zayd, or, it is said, Rafi'a ibn Tabut, and Aws ibn Qayzi. They were of the Ansar, he adds, but they turned hypocrite. Ibn Kathir and al-Baghawi name only the head of the group: Abdullah ibn Ubayy and his like, says Ibn Kathir; Abdullah ibn Ubayy and his companions, says al-Baghawi. How the siege itself unfolded belongs to 59:2 and is not retold here.",
            "bn": "কুরতুবী নিজের একটি তালিকা দেন। তাঁর ভাষায়, মুনাফিকদের মধ্যে ছিল আবদুল্লাহ ইবন উবাই ইবন সালূল, আবদুল্লাহ ইবন নাবতাল আর রিফাআ ইবন যায়দ, কারও মতে রাফিআ ইবন তাবূত, আর আউস ইবন কাইযী। তিনি আরও বলেন, এরা আনসারদেরই লোক ছিল, কিন্তু মুনাফিক হয়ে গিয়েছিল। ইবন কাসীর আর বাগাভী শুধু দলের মাথার নাম নেন। ইবন কাসীর বলেন, আবদুল্লাহ ইবন উবাই ও তার মতো লোকেরা। বাগাভী বলেন, আবদুল্লাহ ইবন উবাই ও তার সঙ্গীরা। অবরোধটা কীভাবে ঘটেছিল, সে আলোচনা ৫৯:২ আয়াতের, এখানে তার পুনরাবৃত্তি নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Brothers by Disbelief",
          "bn": "কুফরের সূত্রে ভাই"
        },
        "p": [
          {
            "en": "Yaquluna li-ikhwanihim alladhina kafaru min ahl al-kitab: they say to their brothers who disbelieved among the People of the Scripture. Which brothers? Ibn Abbas, in at-Tabari's chain, says Banu an-Nadir, and al-Muyassar says the same: the Jews of Banu an-Nadir. Al-Baghawi and al-Qurtubi name two tribes, the Jews of Qurayza and an-Nadir. Al-Qurtubi then records a further reading, introduced with qila, it is said: that the words if you are expelled, we will go out with you, were spoken by Banu an-Nadir to Qurayza.",
            "bn": "ইয়াকূলূনা লি-ইখওয়ানিহিমুল্লাযীনা কাফারূ মিন আহলিল কিতাব: আহলে কিতাবের মধ্যে যারা কুফরী করেছে, নিজেদের সেই ভাইদের তারা বলে। কোন ভাই? তাবারীর সনদে ইবন আব্বাস (রাঃ) বলেন, বনু নাযীর। মুয়াসসারও একই কথা বলে: বনু নাযীরের ইহুদিরা। বাগাভী আর কুরতুবী দুটি গোত্রের নাম নেন: কুরাইযা ও নাযীরের ইহুদিরা। এরপর কুরতুবী 'কীলা', অর্থাৎ 'বলা হয়' কথাটি দিয়ে আরেকটি মত আনেন। সে মতে 'তোমাদের বের করে দেওয়া হলে আমরাও তোমাদের সঙ্গে বেরিয়ে যাব' কথাটি ছিল বনু নাযীরের, কুরাইযাকে বলা।"
          },
          {
            "en": "Why brothers? The hypocrites professed Islam, yet the verse calls these men their brothers. Al-Baghawi explains: Allah made them the hypocrites' brothers in religion, because they were disbelievers like them. Al-Muyassar puts it in two words: brothers in disbelief. Both read it as the bond the verse brings to light. What the hypocrites showed in public was one thing; where they placed their trust and their loyalty was another, which is exactly al-Baghawi's definition of the verb nafaqu. A reader may take from this that a loyalty, once it is spoken, tells where a heart already stands.",
            "bn": "ভাই কেন? মুনাফিকরা তো মুখে ইসলামের দাবি করত, তবু আয়াত এই লোকদের বলছে তাদের ভাই। বাগাভী ব্যাখ্যা দেন: আল্লাহ এদের মুনাফিকদের দীনি ভাই বানিয়েছেন, কারণ এরাও তাদের মতোই কাফির। মুয়াসসার দুই শব্দে বলে: কুফরের ভাই। দুজনেই একে পড়েন সেই বন্ধন হিসেবে, যা আয়াতটি সামনে এনে দেয়। মুনাফিকরা প্রকাশ্যে যা দেখাত তা একটা জিনিস। তাদের ভরসা আর আনুগত্য কোথায় ছিল, তা আরেকটা জিনিস। নাফাকূ শব্দের বাগাভীর সংজ্ঞাও ঠিক এটাই। পাঠক এখান থেকে নিতে পারেন: আনুগত্যের কথা মুখে এলে বোঝা যায়, অন্তর আগে থেকেই কোথায় দাঁড়িয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Pledges in One Breath",
          "bn": "এক নিঃশ্বাসে তিন অঙ্গীকার"
        },
        "p": [
          {
            "en": "The promise has three parts. La'in ukhrijtum la-nakhrujanna ma'akum: if you are expelled, we will surely go out with you. At-Tabari: if you are expelled from your homes and dwellings and driven from them, we will go out with you, and be driven from our own dwellings and homes alongside you. Al-Baghawi says expelled from Madinah, and al-Muyassar names who would do the expelling: if Muhammad and those with him drive you from your dwellings. The offer, read at-Tabari's way, was large. Men with houses of their own were promising to become exiles.",
            "bn": "প্রতিশ্রুতির তিনটি অংশ। লাইন উখরিজতুম লানাখরুজান্না মাআকুম: তোমাদের বের করে দেওয়া হলে আমরা অবশ্যই তোমাদের সঙ্গে বেরিয়ে যাব। তাবারীর ব্যাখ্যা: তোমাদের যদি ঘরবাড়ি থেকে বের করে দেওয়া হয়, উচ্ছেদ করা হয়, আমরাও তোমাদের সঙ্গে বেরিয়ে যাব, তোমাদের সঙ্গে নিজেদের ঘরবাড়ি থেকেও উচ্ছেদ হব। বাগাভী বলেন, মদীনা থেকে বের করে দেওয়া। মুয়াসসার জানিয়ে দেয় কে বের করবে: মুহাম্মাদ ও তাঁর সঙ্গীরা যদি তোমাদের ঘর থেকে বের করে দেয়। তাবারীর ব্যাখ্যায় পড়লে প্রস্তাবটা ছিল বিরাট। নিজেদের ঘরবাড়ি আছে এমন লোকেরা কথা দিচ্ছিল, তারাও নির্বাসিত হবে।"
          },
          {
            "en": "Wa la nuti'u fikum ahadan abada: and we will never obey anyone concerning you. Here the commentators differ over whom the speakers had in mind. At-Tabari: we will not obey anyone who asks us to forsake you and give up supporting you. Al-Muyassar adds: or to stop going out with you. Al-Baghawi: anyone who asks us to forsake you and oppose you. Al-Qurtubi is more pointed: they meant Muhammad ﷺ, we will not obey him in fighting you. As-Sa'di widens the circle: we will not obey anyone who blames us, or tries to frighten us, for helping you.",
            "bn": "ওয়া লা নুতীউ ফীকুম আহাদান আবাদা: আর তোমাদের ব্যাপারে আমরা কখনো কারও কথা মানব না। কার কথা না মানার কথা বলছিল, এ নিয়ে তাফসীরকারদের ব্যাখ্যা আলাদা। তাবারী: যে আমাদের বলবে তোমাদের ফেলে চলে যেতে আর তোমাদের সাহায্য ছেড়ে দিতে, তার কথা আমরা মানব না। মুয়াসসার যোগ করে: কিংবা তোমাদের সঙ্গে বেরিয়ে যাওয়া বাদ দিতে বলবে যে। বাগাভী: যে আমাদের বলবে তোমাদের ফেলে যেতে আর তোমাদের বিরোধিতা করতে। কুরতুবী সরাসরি বলেন: তারা বোঝাচ্ছিল মুহাম্মাদ ﷺ-কে, তোমাদের বিরুদ্ধে যুদ্ধের ব্যাপারে আমরা তাঁর কথা মানব না। সা'দী পরিধি বাড়িয়ে দেন: তোমাদের সাহায্য করার জন্য যে আমাদের দোষারোপ করবে বা ভয় দেখাবে, তার কথা আমরা মানব না।"
          },
          {
            "en": "Wa in qutiltum la-nansurannakum: and if you are fought, we will surely help you. At-Tabari: if Muhammad ﷺ and those with him fight you, we will help you against them, O company of the Nadir. Al-Muyassar: we will aid you against them. A reader can hear how the speech is built. The first and last pledges carry the Arabic of emphasis, a la- at the front and a doubled nun at the end, and the middle one is sealed with abada, ever. That is what gives the closing line of the verse its force.",
            "bn": "ওয়া ইন কূতিলতুম লানানসুরান্নাকুম: আর তোমাদের সঙ্গে যুদ্ধ হলে আমরা অবশ্যই তোমাদের সাহায্য করব। তাবারী: হে নাযীরের লোকেরা, মুহাম্মাদ ﷺ ও তাঁর সঙ্গীরা তোমাদের সঙ্গে যুদ্ধ করলে আমরা তাদের বিরুদ্ধে তোমাদের সাহায্য করব। মুয়াসসার: তাদের বিরুদ্ধে আমরা তোমাদের সহযোগিতা করব। কথাগুলো কীভাবে গাঁথা, পাঠক তা শুনতে পান। প্রথম আর শেষ অঙ্গীকারে আরবির জোর দেওয়ার রীতি আছে: শুরুতে একটি লা, শেষে দ্বিত্বযুক্ত নূন। মাঝেরটিতে মোহর হিসেবে বসেছে আবাদা, কখনো। আয়াতের শেষ বাক্যটির ধার আসে এখান থেকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Testimony Against the Pledge",
          "bn": "অঙ্গীকারের বিরুদ্ধে সাক্ষ্য"
        },
        "p": [
          {
            "en": "Wallahu yashhadu innahum la-kadhibun: and Allah testifies that they are liars. The commentators agree on where the lie lay: in the promise. At-Tabari: Allah testifies that these hypocrites, who promised Banu an-Nadir help against Muhammad ﷺ, are liars in what they promised them. Al-Muyassar says the same in fewer words. As-Sa'di calls it the promise with which they deluded their brothers. Al-Qurtubi gives the lie a double field: liars in their saying and in their doing.",
            "bn": "ওয়াল্লাহু ইয়াশহাদু ইন্নাহুম লাকাযিবূন: আর আল্লাহ সাক্ষ্য দিচ্ছেন, তারা অবশ্যই মিথ্যাবাদী। মিথ্যাটা কোথায় ছিল, এ ব্যাপারে তাফসীরকারেরা একমত: প্রতিশ্রুতিতে। তাবারী বলেন, আল্লাহ সাক্ষ্য দিচ্ছেন যে মুহাম্মাদ ﷺ-এর বিরুদ্ধে বনু নাযীরকে সাহায্যের প্রতিশ্রুতি দিয়েছিল যে মুনাফিকরা, তারা সেই প্রতিশ্রুতিতে মিথ্যাবাদী। মুয়াসসার একই কথা বলে আরও সংক্ষেপে। সা'দী একে বলেন সেই প্রতিশ্রুতি, যা দিয়ে তারা নিজেদের ভাইদের ধোঁকা দিয়েছিল। কুরতুবী মিথ্যাকে দুই জায়গায় রাখেন: কথায়ও মিথ্যাবাদী, কাজেও।"
          },
          {
            "en": "Ibn Kathir explains the lie in two ways and does not choose between them. Either they said it to the Nadir intending, from the start, not to keep it; or what they said would simply not come about from them. The first places the lie in the heart at the moment of speaking. The second places it in what followed: whatever was meant, the deed never came. Ibn Kathir joins the two with either and or, and leaves them side by side. A similar phrase, Allah testifies that the hypocrites are liars, closes 63:1, and is taken up there.",
            "bn": "ইবন কাসীর মিথ্যাটাকে দুইভাবে ব্যাখ্যা করেন, কোনোটিকে বেছে নেন না। হয় তারা নাযীরকে কথাটা বলেছিল শুরু থেকেই তা না রাখার নিয়তে। নয়তো তারা যা বলেছিল, তা তাদের দিয়ে ঘটার ছিল না। প্রথম অর্থে মিথ্যাটা অন্তরে, কথা বলার মুহূর্তেই। দ্বিতীয় অর্থে মিথ্যাটা পরের ঘটনায়: নিয়ত যা-ই থাকুক, কাজটা আর আসেনি। ইবন কাসীর দুটিকে 'হয়' আর 'নয়তো' দিয়ে জুড়ে পাশাপাশি রেখে দেন। আল্লাহ সাক্ষ্য দিচ্ছেন যে মুনাফিকরা মিথ্যাবাদী, কাছাকাছি এই বাক্যে ৬৩:১ আয়াত শেষ হয়। তার আলোচনা সেখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Said Before It Happened",
          "bn": "ঘটার আগেই বলা"
        },
        "p": [
          {
            "en": "The verse does not leave its verdict as a bare assertion. The very next verse, 59:12, answers the three pledges one by one: if they are expelled, they will not leave with them; if they are fought, they will not help them; and even if they should help them, they will turn their backs, and then they will not be helped. 59:13 names what lies underneath: the believers were more feared in their breasts than Allah. Both verses carry their own study. Here they matter for one thing only: the denial was given before the event.",
            "bn": "আয়াতটি তার রায়কে শুধু একটি ঘোষণা হিসেবে রেখে দেয় না। ঠিক পরের আয়াত, ৫৯:১২, তিনটি অঙ্গীকারের জবাব দেয় একে একে: তাদের বের করে দেওয়া হলে এরা তাদের সঙ্গে বেরোবে না; তাদের সঙ্গে যুদ্ধ হলে এরা তাদের সাহায্য করবে না; আর সাহায্য করলেও এরা পিঠ দেখিয়ে পালাবে, তারপর তারা আর কোনো সাহায্য পাবে না। ৫৯:১৩ আয়াত বলে দেয় ভেতরের কারণ: তাদের অন্তরে আল্লাহর চেয়ে মুমিনদের ভয়ই বেশি। এ দুটি আয়াতের আলোচনা তাদের নিজ নিজ জায়গায়। এখানে শুধু একটি কথাই জরুরি: অস্বীকারটা এসেছিল ঘটনার আগে।"
          },
          {
            "en": "Al-Qurtubi draws the conclusion in so many words. In this, he says, is a proof of the truth of the prophethood of Muhammad ﷺ by way of knowledge of the unseen: for they were expelled, and the hypocrites did not go out with them; and they were fought, and the hypocrites did not help them, just as Allah said. Yazid ibn Ruman's report in at-Tabari tells the same from the other side. The Nadir waited for the help they had been promised, and the promisers did nothing. Allah then cast terror into their hearts.",
            "bn": "কুরতুবী সিদ্ধান্তটা সরাসরি বলেন। তাঁর মতে এতে গায়েবের জ্ঞানের দিক থেকে মুহাম্মাদ ﷺ-এর নবুওয়াতের সত্যতার প্রমাণ আছে। কারণ তাদের বের করে দেওয়া হলো, মুনাফিকরা তাদের সঙ্গে বেরোল না। তাদের সঙ্গে যুদ্ধ হলো, মুনাফিকরা তাদের সাহায্য করল না, ঠিক যেমন আল্লাহ বলেছিলেন। তাবারীতে ইয়াযীদ ইবন রূমানের বর্ণনা একই কথা বলে অন্য দিক থেকে। প্রতিশ্রুত সাহায্যের অপেক্ষায় ছিল নাযীর, অথচ প্রতিশ্রুতিদাতারা কিছুই করল না। তারপর আল্লাহ তাদের অন্তরে ভীতি ঢেলে দিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verdict Only Allah Gives",
          "bn": "যে রায় শুধু আল্লাহর"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes a group of hypocrites in Madinah and a tribe the commentators name, Banu an-Nadir, with Qurayza added by al-Baghawi and al-Qurtubi, at one moment in the Prophet's lifetime ﷺ. It describes what it describes. It licenses nothing against Jews, against the People of the Scripture today, or against any living person or community. It offers no map for present-day politics, alliances or conflicts, and no commentary fetched for this verse reads it as one.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নবী ﷺ-এর জীবদ্দশার এক নির্দিষ্ট সময়ে মদীনার একদল মুনাফিক আর তাফসীরকারদের নাম নেওয়া একটি গোত্রের কথা বলে। গোত্রটি বনু নাযীর, বাগাভী ও কুরতুবী তার সঙ্গে কুরাইযাকেও যোগ করেন। আয়াতটি যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে। ইহুদিদের বিরুদ্ধে, আজকের আহলে কিতাবের বিরুদ্ধে, কিংবা কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের রাজনীতি, জোট বা সংঘাতের কোনো নকশাও এতে নেই। এ আয়াতের জন্য পড়া কোনো তাফসীর একে সেভাবে পড়েনি।"
          },
          {
            "en": "Nor does it license calling a fellow Muslim a hypocrite. The verdict here was Allah's, given about men whose inner state He knew, and even their names reach us through reports, not through the verse. At-Tabari introduces Yazid ibn Ruman's list with as is reported, and the lists, as seen above, do not fully agree. Whoever borrows the verse to label a neighbour, a rival or a community has taken a testimony that only Allah can give and put it in his own mouth. The verse turns the reader's eye inward, towards his own promises.",
            "bn": "কোনো মুসলিম ভাইকে মুনাফিক বলার অনুমতিও এ আয়াত দেয় না। এখানে রায় দিয়েছেন আল্লাহ, এমন লোকদের সম্পর্কে যাদের অন্তরের অবস্থা তিনি জানতেন। তাদের নামও আমাদের কাছে এসেছে বর্ণনার মাধ্যমে, আয়াতের মাধ্যমে নয়। ইয়াযীদ ইবন রূমানের তালিকা আনার আগে তাবারী বলে নেন 'যেমনটা বর্ণিত আছে'। আর উপরে দেখা গেছে, তালিকাগুলো পুরোপুরি মেলে না। প্রতিবেশী, প্রতিদ্বন্দ্বী বা কোনো গোষ্ঠীর গায়ে তকমা লাগাতে যে এ আয়াত ধার করে, সে এমন এক সাক্ষ্য নিজের মুখে তুলে নেয়, যা দেওয়ার অধিকার শুধু আল্লাহর। আয়াতটি পাঠকের দৃষ্টি ফেরায় ভেতরের দিকে, তার নিজের প্রতিশ্রুতিগুলোর দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Words That Cost Nothing Today",
          "bn": "আজ যে কথার দাম লাগে না"
        },
        "p": [
          {
            "en": "No commentary fetched for this verse attaches a hadith to it. The general narration on the signs of a hypocrite, which counts breaking a promise among them, is in Sahih al-Bukhari (33); it is not tied to this verse and is quoted in full under 63:1. Here the commentators' own words carry the point. As-Sa'di calls the pledge the promise with which they deluded their brothers, and al-Qurtubi speaks of the Jews being taken in by it.",
            "bn": "এ আয়াতের জন্য পড়া কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি। মুনাফিকের আলামত নিয়ে যে সাধারণ হাদীস, যাতে ওয়াদা ভঙ্গকেও আলামতের মধ্যে গোনা হয়েছে, তা সহীহ বুখারীতে (৩৩) আছে। হাদীসটি এ আয়াতের সঙ্গে যুক্ত নয়, আর ৬৩:১ আয়াতের আলোচনায় তা পুরোটা উদ্ধৃত হয়েছে। এখানে কথাটা বহন করে তাফসীরকারদের নিজেদের ভাষা। সা'দী অঙ্গীকারটিকে বলেন সেই প্রতিশ্রুতি, যা দিয়ে তারা নিজেদের ভাইদের ধোঁকা দিয়েছিল। আর কুরতুবী বলেন, ইহুদিরা এ প্রতিশ্রুতিতে ভুলে গিয়েছিল।"
          },
          {
            "en": "The hypocrites' pledge was cheap on the day it was spoken. It cost nothing to say we will leave with you while no one was leaving, or we will help you while no one was fighting. Its price fell due only when the siege came. Many broken promises are made the same way: in a warm moment, to someone who needs to hear them. I will always be there. I will never let you down. The verse does not ask the reader to stop promising. It asks him to promise knowing that he will be asked to pay.",
            "bn": "যেদিন মুনাফিকরা অঙ্গীকারটা করেছিল, সেদিন তা ছিল সস্তা। কেউ যখন বেরোচ্ছে না, তখন 'আমরা তোমাদের সঙ্গে বেরিয়ে যাব' বলতে কিছু লাগে না। কেউ যখন লড়ছে না, তখন 'আমরা তোমাদের সাহায্য করব' বলতেও কিছু লাগে না। দাম দেওয়ার সময় এল অবরোধের সঙ্গে। অনেক ভাঙা প্রতিশ্রুতি এভাবেই দেওয়া হয়: আবেগের মুহূর্তে, এমন কাউকে, যার কথাটা শোনা দরকার। আমি সবসময় পাশে থাকব। তোমাকে কখনো হতাশ করব না। আয়াতটি পাঠককে প্রতিশ্রুতি দেওয়া বন্ধ করতে বলে না। বলে, এমনভাবে কথা দিন, যেন জানেন একদিন এর দাম চাওয়া হবে।"
          },
          {
            "en": "So the verse leaves the reader a test to take at home. Which promises have I made to a spouse, a parent, a friend or a colleague because the words were easy that day? Which of them am I still keeping, and which have I quietly let go? The likeness in 59:16 follows a pledge of this kind to its end, and will be studied in its place. For now it is enough to make one promise smaller and truer this week, and then to keep it when keeping it costs something.",
            "bn": "তাই আয়াতটি পাঠকের হাতে এমন এক পরীক্ষা রেখে যায়, যা ঘরে বসেই দেওয়া যায়। স্বামী বা স্ত্রী, মা-বাবা, বন্ধু বা সহকর্মীকে কোন প্রতিশ্রুতিগুলো দিয়েছি শুধু এ জন্য যে সেদিন কথাগুলো বলা সহজ ছিল? তার কোনগুলো এখনো রাখছি, আর কোনগুলো চুপচাপ ছেড়ে দিয়েছি? ৫৯:১৬ আয়াতের উপমা এমন অঙ্গীকারকে তার শেষ পর্যন্ত অনুসরণ করে। তার আলোচনা হবে তার নিজের জায়গায়। আপাতত এ সপ্তাহে একটি প্রতিশ্রুতিকে ছোট আর সত্য করে নিন। তারপর তা রাখুন, যখন রাখতে কিছু দাম দিতে হয় তখনও।"
          }
        ]
      }
    ]
  },
  "59:14": {
    "sections": [
      {
        "h": {
          "en": "Where the Promise Runs Out",
          "bn": "যেখানে প্রতিশ্রুতি ফুরোয়"
        },
        "p": [
          {
            "en": "Al-Hashr spends 59:11 to 59:17 on a promise that failed. In 59:11 the hypocrites tell their brothers who disbelieved among the People of the Scripture: if you are expelled we will leave with you, and if you are fought we will help you; and Allah testifies that they are liars. Ibn Kathir names the senders as Abdullah ibn Ubayy and his like, and the people promised as the Banu an-Nadir. 59:12 says the help will never come, and 59:13 that the believers are more feared in their breasts than Allah.",
            "bn": "সূরা হাশরের ৫৯:১১ থেকে ৫৯:১৭ পর্যন্ত আয়াতগুলো এক ভেঙে যাওয়া প্রতিশ্রুতির কথা বলে। ৫৯:১১ আয়াতে মুনাফিকরা আহলে কিতাবের কাফির ভাইদের বলে: তোমাদের বের করে দিলে আমরাও তোমাদের সঙ্গে বেরিয়ে যাব, তোমাদের সঙ্গে যুদ্ধ হলে আমরা তোমাদের সাহায্য করব। আর আল্লাহ সাক্ষ্য দেন, তারা মিথ্যাবাদী। ইবন কাসীর জানান, কথাটা পাঠিয়েছিল আবদুল্লাহ ইবন উবাই ও তার মতো লোকেরা, আর যাদের কাছে পাঠিয়েছিল তারা বনু নাযীর। ৫৯:১২ বলে, সে সাহায্য কখনো আসবে না। ৫৯:১৩ বলে, তাদের অন্তরে আল্লাহর চেয়ে মুমিনদের ভয়ই বেশি।"
          },
          {
            "en": "59:14 follows the same people one step further. Ibn Kathir reads 59:12 and 59:13 as good news for the believers, and this verse continues in that key: it tells them how these opponents fight, how they stand with one another, and why. The siege itself, the fortresses that were trusted and the terror that came through the hearts, belongs to 59:2 and is not retold here. This verse turns to something quieter than the walls: what the walls were hiding.",
            "bn": "৫৯:১৪ একই লোকদের পিছু নিয়ে আরও এক ধাপ এগোয়। ইবন কাসীর ৫৯:১২ আর ৫৯:১৩-কে মুমিনদের জন্য সুসংবাদ হিসেবে পড়েন, আর এ আয়াতও সেই সুরেই চলে। তা মুমিনদের জানিয়ে দেয়, এই প্রতিপক্ষ কীভাবে লড়ে, নিজেদের মধ্যে তাদের সম্পর্ক কেমন, আর কেন। অবরোধের ঘটনা, ভরসার দুর্গ আর অন্তর দিয়ে ঢুকে পড়া ভয়ের কথা ৫৯:২ আয়াতের বিষয়। এখানে তা আবার বলা হবে না। এ আয়াত তাকায় দেয়ালের চেয়ে নীরব একটা জিনিসের দিকে: দেয়ালগুলো কী লুকিয়ে রেখেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Commentators Name",
          "bn": "মুফাসসিররা কাদের কথা বলেন"
        },
        "p": [
          {
            "en": "Who are they? For the opening clause at-Tabari is specific: these Jews of the Banu an-Nadir will not fight you gathered together except in towns fortified with forts. Al-Qurtubi and al-Baghawi gloss the subject simply as the Jews, and al-Muyassar does the same; Ibn Kathir carries on from the people of 59:11 to 59:13 without naming anyone new. The second half, you think them united, draws a wider set of answers, and on it the reports gathered by at-Tabari and al-Qurtubi do not agree.",
            "bn": "এরা কারা? প্রথম অংশের বেলায় তাবারী নির্দিষ্ট করে বলেন: বনু নাযীরের এই ইহুদিরা সুরক্ষিত দুর্গঘেরা জনপদের ভেতর ছাড়া একজোট হয়ে তোমাদের সঙ্গে লড়বে না। কুরতুবী আর বাগাভী কর্তাকে শুধু ইহুদি বলে ব্যাখ্যা করেন, মুয়াসসারও তা-ই। ইবন কাসীর নতুন কারও নাম না নিয়ে ৫৯:১১ থেকে ৫৯:১৩ আয়াতের লোকদের কথাই চালিয়ে যান। দ্বিতীয় অংশ, তুমি তাদের ঐক্যবদ্ধ ভাবো, এর ব্যাপারে উত্তর অনেক বেশি ছড়ানো। তাবারী আর কুরতুবীর সংকলিত বর্ণনাগুলো এখানে একমত নয়।"
          },
          {
            "en": "Mujahid is reported three ways in at-Tabari. Through Ibn Abi Najih he says the hypocrites' religion differs from that of the Nadir; through Layth, they are the hypocrites and the People of the Book; through Khusayf, the idolaters and the People of the Book. Al-Qurtubi also has him saying simply the hypocrites. Sufyan ath-Thawri, in al-Qurtubi, says the idolaters and the People of the Book; Ibrahim an-Nakha'i, in Ibn Kathir, says the People of the Book and the hypocrites. At-Tabari himself takes it as the hypocrites and the People of the Book.",
            "bn": "তাবারী মুজাহিদের তিনটি বর্ণনা আনেন। ইবন আবী নাজীহের সূত্রে মুজাহিদ বলেন, মুনাফিকদের দীন নাযীরের দীন থেকে আলাদা। লাইসের সূত্রে বলেন, এরা মুনাফিক আর আহলে কিতাব। খুসাইফের সূত্রে বলেন, মুশরিক আর আহলে কিতাব। কুরতুবীর বর্ণনায় মুজাহিদের আরেকটি কথা আছে: শুধু মুনাফিকরা। কুরতুবীর বর্ণনায় সুফিয়ান সাওরী বলেন, মুশরিক আর আহলে কিতাব। ইবন কাসীরের বর্ণনায় ইবরাহীম নাখঈ বলেন, আহলে কিতাব আর মুনাফিক। তাবারী নিজে এটাকে মুনাফিক আর আহলে কিতাব অর্থে নেন।"
          },
          {
            "en": "Every answer above names a group in one moment in Madinah: the Banu an-Nadir, the hypocrites around them, the idolaters of that day. The verse describes what it describes. It licenses nothing against Jews, against the People of the Scripture today, or against any living person or community, and it is no warrant for talk of war against anyone. Al-Qurtubi, after Mujahid's report, gives the purpose of the description: to strengthen the believers' hearts against them in that hour. It steadied a besieged moment; it does not brand a people.",
            "bn": "উপরের প্রতিটি উত্তরই মদীনার একটি নির্দিষ্ট সময়ের কোনো দলের নাম নেয়: বনু নাযীর, তাদের আশপাশের মুনাফিক, সে সময়ের মুশরিক। আয়াতটি যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে। ইহুদিদের বিরুদ্ধে, আজকের আহলে কিতাবের বিরুদ্ধে, কিংবা কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কারও বিরুদ্ধে যুদ্ধের বুলি আওড়ানোর সনদও এটা নয়। মুজাহিদের বর্ণনার পর কুরতুবী বর্ণনাটির উদ্দেশ্য বলেন: সেই মুহূর্তে তাদের মোকাবিলায় মুমিনদের মন শক্ত করা। আয়াতটি একটা অবরুদ্ধ মুহূর্তে সাহস জুগিয়েছিল, কোনো জাতির গায়ে ছাপ মেরে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Only From Behind Cover",
          "bn": "শুধু আড়াল থেকে লড়াই"
        },
        "p": [
          {
            "en": "La yuqatilunakum jami'an: they will not fight you all together. As-Sa'di reads jami'an as a state, when gathered as one body. Illa fi quran muhassanah, except in fortified towns: at-Tabari says towns fortified with forts, where they do not come out to meet you in the open; al-Muyassar names the fortifications as walls and trenches; al-Qurtubi says walls and houses, which they supposed would keep you from them. Aw min wara'i judur, or from behind walls: at-Tabari glosses from behind fences, al-Qurtubi walls they screen themselves behind.",
            "bn": "লা ইউকাতিলূনাকুম জামীআন: তারা সবাই মিলে তোমাদের সঙ্গে লড়বে না। সা'দী জামীআন শব্দকে অবস্থা হিসেবে পড়েন: যখন তারা একটি দেহের মতো একজোট হয়ে থাকে। ইল্লা ফী কুরান মুহাসসানাহ, সুরক্ষিত জনপদ ছাড়া। তাবারী বলেন, দুর্গঘেরা জনপদ, যেখান থেকে তারা খোলা ময়দানে তোমাদের সামনে আসে না। মুয়াসসার সুরক্ষার উপকরণের নাম বলে দেয়: প্রাচীর আর পরিখা। কুরতুবী বলেন, প্রাচীর আর ঘরবাড়ি, যা তাদের ধারণায় তোমাদের ঠেকিয়ে রাখবে। আও মিন ওয়ারাই জুদুর, অথবা দেয়ালের পেছন থেকে। তাবারীর ব্যাখ্যায় বেড়ার আড়াল থেকে, কুরতুবীর ব্যাখ্যায় যে দেয়ালের পেছনে তারা নিজেদের লুকিয়ে রাখে।"
          },
          {
            "en": "Why only from behind cover? Ibn Kathir and al-Muyassar speak of cowardice and fear. Ibn Kathir says they cannot face the army of Islam in open combat, and fight only when besieged in forts or behind walls, out of necessity, to defend themselves. As-Sa'di frames it as a contrast: if any resistance comes from them, it comes from relying on their forts and walls, not from courage in themselves, and he calls this among the gravest of reproaches.",
            "bn": "কেন শুধু আড়াল থেকে? ইবন কাসীর আর মুয়াসসার কাপুরুষতা আর ভয়ের কথা বলেন। ইবন কাসীরের ব্যাখ্যায়, খোলা লড়াইয়ে ইসলামের বাহিনীর মুখোমুখি হওয়ার সামর্থ্য তাদের নেই। তারা লড়ে কেবল দুর্গে বা দেয়ালের পেছনে অবরুদ্ধ হলে, নিরুপায় হয়ে, আত্মরক্ষার জন্য। সা'দী বিষয়টা দেখান একটা তুলনা দিয়ে। তাদের দিক থেকে কোনো প্রতিরোধ এলে তা আসে দুর্গ আর দেয়ালের উপর ভরসা থেকে, নিজেদের সাহস থেকে নয়। এটাকে তিনি সবচেয়ে কঠিন নিন্দাগুলোর একটি বলেন।"
          },
          {
            "en": "The last word has two readings. At-Tabari reports that most reciters of Kufa and Madinah read judur, walls, and some of Makkah and Basra read jidar, a single wall; both, he says, are known readings sound in meaning. Al-Baghawi names the reciters Ibn Kathir (not the commentator) and Abu Amr for jidar, and al-Qurtubi adds Ibn Abbas, Mujahid and Ibn Muhaysin, noting that Abu Ubayda and Abu Hatim chose the plural to match qura, towns.",
            "bn": "শেষ শব্দটির দুটি কিরাআত আছে। তাবারী জানান, কূফা আর মদীনার অধিকাংশ কারী পড়েছেন জুদুর, বহুবচনে, অর্থ দেয়ালগুলো। মক্কা আর বসরার কিছু কারী পড়েছেন জিদার, একবচনে, অর্থ একটি দেয়াল। তাঁর মতে দুটোই পরিচিত কিরাআত, অর্থও দুটোরই সঠিক। বাগাভী জিদারের কারী হিসেবে ইবন কাসীর আর আবু আমরের নাম বলেন। এই ইবন কাসীর কারী, তাফসীরকার ইবন কাসীর নন। কুরতুবী তাঁদের সঙ্গে যোগ করেন ইবন আব্বাস (রাঃ), মুজাহিদ আর ইবন মুহাইসিনকে। তিনি আরও জানান, আবু উবাইদা আর আবু হাতিম বহুবচন বেছে নিয়েছিলেন, যাতে তা কুরা, জনপদগুলো, শব্দের সঙ্গে মেলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fierce Toward One Another",
          "bn": "একে অপরের প্রতি কঠোর"
        },
        "p": [
          {
            "en": "Ba'suhum baynahum shadid: their ba's among themselves is severe. Most of the commentators read ba's here as hostility. Ibn Kathir: the enmity they bear one another is intense, and he sets beside it 6:65, where Allah is able to make you taste the violence of one another. At-Tabari: the enmity of some of these disbelievers among the Jews towards others is severe. Al-Qurtubi opens with the same gloss, the enmity of some of them for others, and al-Baghawi says some are harsh towards others and their mutual enmity is severe.",
            "bn": "বা'সুহুম বাইনাহুম শাদীদ: নিজেদের মধ্যে তাদের বা'স ভীষণ। অধিকাংশ মুফাসসির এখানে বা'স মানে শত্রুতা ধরেছেন। ইবন কাসীর বলেন, পরস্পরের প্রতি তাদের শত্রুতা তীব্র। পাশে তিনি রাখেন ৬:৬৫ আয়াত, যেখানে আল্লাহ বলেন তিনি তোমাদের একদলকে আরেক দলের আঘাতের স্বাদ চাখাতে সক্ষম। তাবারী বলেন, ইহুদিদের মধ্যকার এই কাফিরদের একের প্রতি অন্যের শত্রুতা প্রবল। কুরতুবীও শুরু করেন একই ব্যাখ্যায়: একের প্রতি অন্যের শত্রুতা। বাগাভী বলেন, তাদের কেউ কেউ অন্যদের প্রতি রূঢ়, আর পরস্পরের শত্রুতা ভীষণ।"
          },
          {
            "en": "Al-Qurtubi then records other readings. Mujahid places the severity in speech and threat: we will surely do this and that. As-Suddi says it means the divergence of their hearts, so that they cannot agree on one matter. A view he introduces with it is said turns the phrase around: among themselves, with no enemy in front of them, they lay claim to strength and might, but when they meet the enemy they are routed.",
            "bn": "এরপর কুরতুবী আরও কয়েকটি ব্যাখ্যা আনেন। মুজাহিদের মতে কঠোরতাটা কথায় আর হুমকিতে: আমরা অবশ্যই এই করব, সেই করব। সুদ্দী বলেন, এর অর্থ তাদের মনের অমিল, যার ফলে কোনো একটি বিষয়ে তারা একমত হতে পারে না। 'বলা হয়' দিয়ে কুরতুবী আরেকটি মত আনেন, যা কথাটাকে উল্টো দিক থেকে দেখে। সামনে শত্রু না থাকলে নিজেদের মধ্যে তারা শক্তি আর বীরত্বের দাবি করে, কিন্তু শত্রুর মুখোমুখি হলেই পালায়।"
          },
          {
            "en": "As-Sa'di reads the phrase another way again. Their might among themselves is severe, he says: there is no defect in their bodies or in their strength. The defect lies in the weakness of their faith and the absence of one shared word. In his reading the verse does not call them weak; it locates the weakness somewhere other than the arm. And he joins the phrase to what follows it: it is for this reason, he says, that Allah continued, you think them united.",
            "bn": "সা'দী কথাটাকে আবার অন্যভাবে পড়েন। তিনি বলেন, নিজেদের মধ্যে তাদের শক্তি প্রবল। শরীরে বা জোরে তাদের কোনো খুঁত নেই। খুঁতটা হলো ঈমানের দুর্বলতায়, আর একটি অভিন্ন কথায় একমত না হওয়ায়। তাঁর পড়ায় আয়াত তাদের দুর্বল বলছে না। দুর্বলতাটা খুঁজে পাচ্ছে বাহুর জোরের বাইরে অন্য জায়গায়। পরের অংশের সঙ্গেও তিনি একে জুড়ে দেন। তাঁর ভাষায়, এ কারণেই আল্লাহ এরপর বলেছেন, তুমি তাদের ঐক্যবদ্ধ ভাবো।"
          }
        ]
      },
      {
        "h": {
          "en": "Assembled, Yet Scattered",
          "bn": "একত্র, তবু ছত্রভঙ্গ"
        },
        "p": [
          {
            "en": "Tahsabuhum jami'an wa qulubuhum shatta: you think them united, while their hearts are scattered. At-Tabari glosses: you suppose them in harmony, their word gathered, while their hearts differ because of their enmity for each other. Ibn Kathir: you see them assembled and reckon them in accord, while they differ to the utmost degree. As-Sa'di: when you see them gathered and backing each other; but their hearts are full of mutual hatred, divided and dispersed. Al-Baghawi gives two words for shatta: separated and differing.",
            "bn": "তাহসাবুহুম জামীআন ওয়া কুলূবুহুম শাত্তা: তুমি তাদের ঐক্যবদ্ধ ভাবো, অথচ তাদের অন্তর বিক্ষিপ্ত। তাবারীর ব্যাখ্যা: তুমি ধারণা করো তারা মিলেমিশে আছে, তাদের কথা এক। অথচ পরস্পরের প্রতি শত্রুতার কারণে তাদের মন ভিন্ন ভিন্ন। ইবন কাসীর বলেন, তুমি তাদের একত্র দেখো আর মনে করো তাদের মধ্যে মিল আছে, অথচ তাদের মতভেদ চরমে। সা'দী বলেন, তুমি যখন তাদের একজোট হয়ে একে অপরের পক্ষ নিতে দেখো। কিন্তু তাদের অন্তর পরস্পরের প্রতি বিদ্বেষে ভরা, ছিন্নভিন্ন আর বিচ্ছিন্ন। শাত্তা শব্দের জন্য বাগাভী দুটি শব্দ দেন: বিচ্ছিন্ন আর ভিন্নমুখী।"
          },
          {
            "en": "The verb is worth weighing. At-Tabari renders tahsabuhum as tazunnuhum, you suppose them: a judgement drawn from what shows. The verse does not deny what showed. They were assembled, and as-Sa'di says they were seen backing each other. What it denies is that the picture reached the hearts. At-Tabari and al-Qurtubi also report that in the reading of Abdullah ibn Mas'ud (RA) the word was ashattu, which both explain as more severely scattered, that is, more greatly at odds.",
            "bn": "ক্রিয়াটা একটু ভেবে দেখার মতো। তাবারী তাহসাবুহুম-এর ব্যাখ্যা করেন তাজুন্নুহুম দিয়ে, অর্থাৎ তুমি তাদের ধারণা করো। যা চোখে পড়ে, তা থেকে টানা অনুমান। চোখে যা পড়ছিল, আয়াত তা অস্বীকার করে না। তারা একত্র ছিল। সা'দী বলেন, তাদের একে অপরের পাশে দাঁড়াতেও দেখা যেত। আয়াত অস্বীকার করে শুধু এটুকু যে, সেই ছবি অন্তর পর্যন্ত পৌঁছেছিল। তাবারী আর কুরতুবী আরও জানান, আবদুল্লাহ ইবন মাসঊদ (রাঃ)-এর কিরাআতে শব্দটি ছিল আশাত্তু। দুজনেই এর অর্থ করেন আরও বেশি বিক্ষিপ্ত, অর্থাৎ মতভেদে আরও গভীর।"
          },
          {
            "en": "Al-Qurtubi gives Qatada's gloss: you think them gathered on one matter and one opinion, while their hearts are dispersed. Then he quotes a line of poetry to show the word at work: to Allah I complain of an intent that split the staff; today it is scattered, though yesterday it was gathered. The poet uses the verse's own pair, shatta and jami', as the before and after of a single group.",
            "bn": "কুরতুবী কাতাদার ব্যাখ্যা আনেন: তুমি ভাবো তারা একই বিষয়ে, একই মতে একত্র, অথচ তাদের অন্তর বিচ্ছিন্ন। তারপর শব্দটা কীভাবে কাজ করে দেখাতে তিনি একটি কবিতার চরণ উদ্ধৃত করেন: আল্লাহর কাছে নালিশ জানাই এমন এক সংকল্পের, যা লাঠি ফাটিয়ে দিয়েছে; আজ তা ছত্রভঙ্গ, অথচ গতকালও ছিল একত্র। কবি আয়াতেরই জোড়া শব্দ, শাত্তা আর জামী', ব্যবহার করেছেন একই দলের আগের আর পরের অবস্থা বোঝাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Agreed Only in Opposition",
          "bn": "শুধু বিরোধিতায় একমত"
        },
        "p": [
          {
            "en": "Qatada widens the lens. His words reach us through at-Tabari, al-Qurtubi and al-Baghawi in nearly the same form: you find the people of falsehood with differing testimonies, differing desires and differing deeds, yet gathered together in enmity towards the people of truth. Al-Qurtubi's version has differing opinions where the others have deeds. The remark is about what holds such a coalition together. It is not a shared conviction, since each party testifies to something different and wants something different. It is a shared opponent.",
            "bn": "কাতাদা দৃষ্টিটা আরও প্রশস্ত করেন। তাঁর কথা তাবারী, কুরতুবী আর বাগাভীতে প্রায় একই রূপে এসেছে: বাতিলপন্থীদের দেখবে, তাদের সাক্ষ্য ভিন্ন, প্রবৃত্তি ভিন্ন, আমল ভিন্ন। অথচ হকপন্থীদের সঙ্গে শত্রুতায় তারা সবাই এক। কুরতুবীর বর্ণনায় আমলের জায়গায় আছে মত। কথাটা এমন জোট কীসে টিকে থাকে, তা নিয়ে। সেটা কোনো অভিন্ন বিশ্বাস নয়, কারণ প্রত্যেক পক্ষের সাক্ষ্য আলাদা, চাওয়াও আলাদা। সেটা একজন অভিন্ন প্রতিপক্ষ।"
          },
          {
            "en": "Mujahid's first report in at-Tabari puts the same point concretely: the hypocrites' religion differed from the religion of the Nadir. Two parties with different beliefs and different hopes had joined over the one thing they both opposed. The promise of 59:11, we will leave with you, was made inside such an alliance. A reader may reflect that a bond formed only against something has little to hold it once the cost of keeping it arrives. The remark names a pattern to test oneself against, not a list of anyone living.",
            "bn": "তাবারীতে মুজাহিদের প্রথম বর্ণনা একই কথা আরও স্পষ্ট করে বলে: মুনাফিকদের দীন ছিল নাযীরের দীন থেকে আলাদা। ভিন্ন বিশ্বাস আর ভিন্ন আশার দুই পক্ষ জোট বেঁধেছিল কেবল এমন এক জিনিসকে ঘিরে, যার বিরোধিতা দুজনেই করত। ৫৯:১১ আয়াতের প্রতিশ্রুতি, আমরাও তোমাদের সঙ্গে বেরিয়ে যাব, দেওয়া হয়েছিল এমনই এক জোটের ভেতরে। পাঠক ভেবে দেখতে পারেন, শুধু কোনো কিছুর বিরুদ্ধে গড়া বন্ধন টিকিয়ে রাখার দাম যখন দিতে হয়, তখন তাকে ধরে রাখার মতো কিছু আর থাকে না। কথাটা নিজেকে যাচাই করার একটা ধরন দেখায়, আজকের কারও নামের তালিকা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Reason Would Have Joined",
          "bn": "বুদ্ধি থাকলে যা জুড়ত"
        },
        "p": [
          {
            "en": "Dhalika bi-annahum qawmun la ya'qilun: that is because they are a people who do not reason. At-Tabari takes that to cover everything described, the scattering of their desires and their enmity for each other, and says it is because they do not grasp what holds their good fortune and what brings them loss and shortfall. Al-Qurtubi: that scattering and disbelief comes from having no reason with which to understand the command of Allah. Al-Muyassar: they do not understand the command of Allah, nor ponder His signs.",
            "bn": "যালিকা বিআন্নাহুম কাওমুল লা ইয়া'কিলূন: এর কারণ, তারা এমন এক সম্প্রদায় যারা বুদ্ধি খাটায় না। তাবারীর মতে 'এর' বলতে বোঝানো হয়েছে উপরের সব কথা: তাদের প্রবৃত্তির বিক্ষিপ্ততা আর একের প্রতি অন্যের শত্রুতা। কারণটা, কিসে তাদের কল্যাণ আর কিসে ক্ষতি ও ঘাটতি, তা তারা বোঝে না। কুরতুবী বলেন, এই বিক্ষিপ্ততা আর কুফরের মূলে আছে এমন বুদ্ধির অভাব, যা দিয়ে তারা আল্লাহর আদেশ বুঝতে পারত। মুয়াসসার বলে, তারা আল্লাহর আদেশ বোঝে না, তাঁর আয়াত নিয়ে চিন্তাও করে না।"
          },
          {
            "en": "As-Sa'di draws the clearest line from reason to unity. Had they had minds, he says, they would have preferred the better to the lesser, and would not have settled for the meaner of two courses; their word would have been one and their hearts joined, and so they would have helped and supported each other and cooperated on their interests in religion and in the world. On his reading, division is not a misfortune that simply befell them. It is what follows when reason is left unused.",
            "bn": "বুদ্ধি থেকে ঐক্য পর্যন্ত রেখাটা সবচেয়ে স্পষ্ট করে টানেন সা'দী। তিনি বলেন, তাদের বুদ্ধি থাকলে তারা কম ভালোর উপর বেশি ভালোকে বেছে নিত। দুই পথের মধ্যে হীনতরটায় নিজেদের জন্য রাজি হতো না। তাদের কথা একই হতো, অন্তর জোড়া লাগত। তখন তারা একে অপরকে সাহায্য করত, পাশে দাঁড়াত, দীন আর দুনিয়ার স্বার্থে একসঙ্গে কাজ করত। তাঁর পড়ায় বিভেদ এমন কোনো দুর্ভাগ্য নয় যা হঠাৎ তাদের উপর এসে পড়েছিল। বুদ্ধিকে কাজে না লাগালে এটাই হয় তার ফল।"
          }
        ]
      },
      {
        "h": {
          "en": "Seen, Not Supposed",
          "bn": "অনুমান নয়, দেখা"
        },
        "p": [
          {
            "en": "No commentary fetched for this verse attaches a hadith to it. A general narration, not tied to this verse, sets the opposite picture beside it. Al-Bukhari records in his Sahih (6011) from an-Nu'man ibn Bashir (RA) that the Messenger of Allah ﷺ said: You see the believers, in their mercy to one another, their love for one another and their kindness to one another, like the body: when one limb complains, the rest of the body calls out to it with sleeplessness and fever.",
            "bn": "এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর আয়াতটির সঙ্গে কোনো হাদীস যুক্ত করেনি। তবে একটি সাধারণ বর্ণনা, যা এ আয়াতের সঙ্গে সম্পর্কিত নয়, উল্টো ছবিটা পাশে এনে রাখে। বুখারী তাঁর সহীহ গ্রন্থে (৬০১১) নু'মান ইবন বাশীর (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: তুমি মুমিনদের দেখবে, পরস্পরের প্রতি দয়ায়, পরস্পরের প্রতি ভালোবাসায় আর পরস্পরের প্রতি মমতায় তারা একটি দেহের মতো। দেহের একটি অঙ্গ কষ্ট পেলে গোটা দেহ নির্ঘুম রাত আর জ্বর নিয়ে তার ডাকে সাড়া দেয়।"
          },
          {
            "en": "The narration opens with tara, you see, where the verse says tahsabuhum, you suppose them; the contrast is a reader's observation, not a commentator's. In the verse the eye is misled by an outward gathering. In the narration the gathering is proved by what one limb's pain does to the rest. And the Qur'an names who joins hearts. In 8:63: had you spent all that is in the earth, you could not have brought their hearts together, but Allah brought them together.",
            "bn": "বর্ণনাটি শুরু হয় তারা দিয়ে, অর্থাৎ তুমি দেখবে। আয়াতে আছে তাহসাবুহুম, তুমি তাদের ধারণা করো। এই তুলনা একজন পাঠকের লক্ষ করা বিষয়, কোনো মুফাসসিরের কথা নয়। আয়াতে চোখ ভুল করে বাইরের জমায়েত দেখে। হাদীসে জমায়েতের প্রমাণ মেলে একটি অঙ্গের ব্যথা বাকি দেহকে কী করে, তা দিয়ে। আর অন্তর কে জোড়া লাগান, কুরআন তা জানিয়ে দেয়। ৮:৬৩ আয়াতে আছে: দুনিয়ায় যা কিছু আছে সব খরচ করলেও তুমি তাদের অন্তর জুড়তে পারতে না, কিন্তু আল্লাহ তা জুড়ে দিয়েছেন।"
          },
          {
            "en": "So the verse closes no door on anyone and opens one on the reader. It describes the Banu an-Nadir and the hypocrites of Madinah as the commentators identify them, and licenses nothing against any people living now. What the commentators draw from it, that outward unity can hide divided hearts, is the reader's to apply at home: in a family, a masjid committee, a circle of friends. Ask which grievance is being kept behind a polite face, and mend one this week before it hardens.",
            "bn": "তাই আয়াতটি কারও জন্য দরজা বন্ধ করে না, বরং পাঠকের নিজের দিকে একটা দরজা খুলে দেয়। মুফাসসিরদের চিহ্নিত বনু নাযীর আর মদীনার মুনাফিকদের কথাই এখানে বলা হয়েছে। আজ বেঁচে থাকা কোনো জাতির বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। মুফাসসিররা এ থেকে যে শিক্ষা টানেন, বাইরের ঐক্যের আড়ালে বিভক্ত অন্তর লুকিয়ে থাকতে পারে, তা খাটানোর জায়গা পাঠকের নিজের ঘর: পরিবার, মসজিদ কমিটি, বন্ধুদের মহল। খুঁজে দেখুন, কোন ক্ষোভ ভদ্র মুখের আড়ালে জমা আছে। শক্ত হয়ে যাওয়ার আগে এ সপ্তাহেই অন্তত একটা মিটিয়ে নিন।"
          }
        ]
      }
    ]
  },
  "59:16": {
    "sections": [
      {
        "h": {
          "en": "A Likeness Without an 'And'",
          "bn": "‘এবং’ ছাড়াই আরেক উপমা"
        },
        "p": [
          {
            "en": "Ka-mathali ash-shaytan: like the likeness of Shaytan. The verse opens exactly as 59:15 opened, with ka-mathali, and it follows it with no joining word. Al-Qurtubi notices the gap. He calls the verse a likeness struck for the hypocrites and the Jews in their letting each other down and their failure to keep faith in giving help. Then he explains why it does not say wa-ka-mathali, and like the likeness: dropping the conjunction is common, as when you say, you are wise, you are generous, you are learned.",
            "bn": "কামাসালিশ শাইতান: শয়তানের দৃষ্টান্তের মতো। আয়াতটি শুরু হয়েছে ঠিক ৫৯:১৫ আয়াতের মতো করেই, কামাসালি দিয়ে। দুটির মাঝে কোনো সংযোজক শব্দ নেই। কুরতুবী এই ফাঁকটা লক্ষ করেন। তাঁর মতে এ উপমা মুনাফিক ও ইয়াহুদিদের জন্য, তারা যে একে অপরকে বিপদে ফেলে সরে গেছে আর সাহায্যের কথা রাখেনি, সেই আচরণের ছবি। তারপর তিনি বুঝিয়ে দেন, কেন ‘ওয়া কামাসালি’ অর্থাৎ ‘এবং যেমন দৃষ্টান্ত’ বলা হলো না। আরবিতে সংযোজক বাদ দেওয়া খুবই চলে, যেমন বলা হয়: তুমি বুদ্ধিমান, তুমি উদার, তুমি জ্ঞানী।"
          },
          {
            "en": "So the passage now holds two pictures side by side. 59:15 looked back at a people shortly before, who tasted the evil outcome of their affair; Ibn Kathir names them as Banu Qaynuqa', citing Ibn 'Abbas, Qatada and Muhammad ibn Ishaq. 59:16 reaches past any one tribe to a pattern as old as man: the one who calls a human being to disbelief and then walks away from him. Seventeen Arabic words carry the scene, and 59:17 completes it with the end of both parties. The siege and the hypocrites' promise belong to their own verses.",
            "bn": "ফলে এখানে পাশাপাশি দুটি ছবি দাঁড়াল। ৫৯:১৫ আয়াত তাকিয়েছিল অল্প কিছুদিন আগের এক গোষ্ঠীর দিকে, যারা নিজেদের কাজের মন্দ পরিণাম ভোগ করেছে। ইবন কাসীর ইবন আব্বাস (রাঃ), কাতাদা ও মুহাম্মাদ ইবন ইসহাকের বরাতে তাদের বনু কাইনুকা বলে চিহ্নিত করেন। ৫৯:১৬ আয়াত কোনো এক গোত্র ছাড়িয়ে চলে যায় মানুষের মতোই পুরোনো এক ধারায়। একজন মানুষকে কুফরির দিকে ডাকে, তারপর তাকে ফেলে চলে যায়। সতেরোটি আরবি শব্দে পুরো দৃশ্যটা ধরা, আর ৫৯:১৭ আয়াত দুই পক্ষের পরিণাম বলে ছবিটা সম্পূর্ণ করে। অবরোধ আর মুনাফিকদের প্রতিশ্রুতির কথা নিজ নিজ আয়াতের।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Likeness, Exactly?",
          "bn": "উপমাটা আসলে কাদের?"
        },
        "p": [
          {
            "en": "The commentators agree on the setting and differ on whom the likeness pictures. Al-Muyassar takes it as the hypocrites: their likeness, in egging the Jews on to fight and promising them victory over the Messenger of Allah ﷺ, is that of Shaytan making disbelief attractive to man. As-Sa'di likewise names the hypocrites who deceived their brothers among the People of the Book. Ma'arif al-Qur'an calls it another example of the hypocrites who made false promises to the Banu Nadir, and notes that when the siege came not one of them came forward to help.",
            "bn": "প্রেক্ষাপট নিয়ে তাফসীরকারেরা একমত, কিন্তু উপমাটা কাদের ছবি, সেখানে তাদের মত ভিন্ন। মুয়াসসার একে মুনাফিকদের উপমা ধরেন। তারা ইয়াহুদিদের যুদ্ধে উসকে দিয়েছিল আর রাসূলুল্লাহ ﷺ-এর বিরুদ্ধে জয়ের আশ্বাস দিয়েছিল। তাদের এ আচরণ শয়তানের মতো, যে মানুষের চোখে কুফরকে আকর্ষণীয় করে তোলে। সা'দীও বলেন সেই মুনাফিকদের কথা, যারা আহলে কিতাবের মধ্যে নিজেদের ভাইদের ধোঁকা দিয়েছিল। মাআরিফুল কুরআন বলে, এটি মুনাফিকদেরই আরেক দৃষ্টান্ত, যারা বনু নাযীরকে মিথ্যা প্রতিশ্রুতি দিয়েছিল। অবরোধ যখন এল, সাহায্যে তাদের একজনও এগিয়ে আসেনি।"
          },
          {
            "en": "Ibn Kathir turns the picture round. For him it is the likeness of the Jews in being taken in by the hypocrites who promised them help; when the realities came due and siege and fighting pressed on them, the hypocrites abandoned them and handed them over to ruin. At-Tabari holds both ends at once: it is the likeness of the hypocrites who promised an-Nadir help if attacked or company if expelled, and of an-Nadir in being deceived by them through a broken promise and handed over at the moment they most needed them.",
            "bn": "ইবন কাসীর ছবিটা উল্টো দিক থেকে দেখেন। তাঁর কাছে এ উপমা ইয়াহুদিদের, যারা মুনাফিকদের সাহায্যের প্রতিশ্রুতিতে ভুলেছিল। যখন সত্যিকারের পরীক্ষা এল, অবরোধ আর লড়াই চেপে বসল, মুনাফিকরা তাদের ছেড়ে সরে গেল, ধ্বংসের মুখে তুলে দিল। তাবারী দুই প্রান্তই একসঙ্গে ধরেন। তাঁর মতে এটি সেই মুনাফিকদের উপমা, যারা নাযীরকে কথা দিয়েছিল, আক্রান্ত হলে সাহায্য করবে, বহিষ্কৃত হলে সঙ্গে যাবে। আবার এটি নাযীরেরও উপমা, যারা ভাঙা প্রতিশ্রুতিতে প্রতারিত হলো এবং সবচেয়ে প্রয়োজনের মুহূর্তে পরিত্যক্ত হলো।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both open with a likeness for the hypocrites and the Jews together, in their abandoning one another; al-Baghawi then narrows it to the hypocrites deceiving an-Nadir and deserting them. The readings need not cancel each other. A picture of Shaytan and a human needs both figures: one who tempts with a promise and one who believes it. The promise itself, word for word, is in 59:11; this verse supplies the shape it takes. Here the article leaves the history and stays with that shape.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই শুরু করেন মুনাফিক আর ইয়াহুদিদের একসঙ্গে ধরে, একে অপরকে বিপদে ফেলে সরে যাওয়ার উপমা হিসেবে। এরপর বাগাভী কথাটা সরু করে আনেন: মুনাফিকরা নাযীরকে ধোঁকা দিয়েছে আর শেষে ফেলে গেছে। এই পাঠগুলো একটি আরেকটিকে বাতিল করে না। শয়তান আর মানুষের ছবিতে দুটি চরিত্রই লাগে। একজন প্রতিশ্রুতি দিয়ে প্রলুব্ধ করে, অন্যজন তা বিশ্বাস করে। প্রতিশ্রুতির হুবহু ভাষা আছে ৫৯:১১ আয়াতে। এ আয়াত দেখায় তার চেহারাটা কেমন। এখান থেকে প্রবন্ধটি ইতিহাস ছেড়ে সেই চেহারার দিকেই মন দেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Disbelief, Dressed Up First",
          "bn": "আগে সাজানো হয় কুফরকে"
        },
        "p": [
          {
            "en": "Idh qala lil-insani ukfur: when he said to man, disbelieve. The verse gives the command one bare word, and several commentators read that word as the end of a longer persuasion. Al-Muyassar renders it as Shaytan making disbelief attractive to man and calling him to it. As-Sa'di adds that he adorned it, made it seem good and invited him to it. Ibn Kathir uses sawwala, to make a thing look appealing, and pauses for a plea for refuge with Allah. Al-Qurtubi glosses it as leading him astray until he says, I am a disbeliever.",
            "bn": "ইয কালা লিল-ইনসানিকফুর: যখন সে মানুষকে বলে, কুফরি করো। আয়াতে আদেশটা মাত্র একটি শব্দ। কয়েকজন তাফসীরকার এ শব্দকে দেখেন দীর্ঘ এক ফুসলানির শেষ ধাপ হিসেবে। মুয়াসসারের ভাষায়, শয়তান মানুষের চোখে কুফরকে আকর্ষণীয় করে তোলে আর তার দিকে ডাকে। সা'দী যোগ করেন, সে কুফরকে সাজায়, ভালো দেখায়, তারপর দাওয়াত দেয়। ইবন কাসীর ব্যবহার করেন ‘সাওওয়ালা’ শব্দ, অর্থাৎ কোনো কিছুকে লোভনীয় করে দেখানো, আর মাঝখানে থেমে আল্লাহর কাছে আশ্রয় চান। কুরতুবীর ব্যাখ্যায়, শয়তান তাকে পথভ্রষ্ট করতে থাকে, শেষে সে নিজেই বলে: আমি কাফির।"
          },
          {
            "en": "At-Tabari supplies the piece that makes this a likeness of the hypocrites. Shaytan, he says, deceived a man and promised him help when he needed it, in return for following him and disbelieving in Allah. The man disbelieved, followed and obeyed; and when he came to need that help, Shaytan handed him over and disowned him. The promise is the bait, and the abandonment was in the plan from the start. A push towards wrong seldom arrives alone. It usually comes with a guarantee that someone will be there afterwards.",
            "bn": "উপমাটা কেন মুনাফিকদের সঙ্গে মেলে, তাবারী সেই অংশটা পূরণ করে দেন। তিনি বলেন, শয়তান এক মানুষকে ধোঁকা দিল। কথা দিল, তার অনুসরণ করলে আর আল্লাহর সঙ্গে কুফরি করলে প্রয়োজনের সময় সে সাহায্য করবে। লোকটি কুফরি করল, তার পেছনে চলল, তার কথা মানল। তারপর যখন সত্যিই সাহায্যের দরকার পড়ল, শয়তান তাকে হাতছাড়া করে দিল আর সম্পর্ক অস্বীকার করল। প্রতিশ্রুতিটা টোপ, আর ফেলে যাওয়াটা শুরু থেকেই পরিকল্পনার অংশ। অন্যায়ের দিকে ঠেলা সাধারণত একা আসে না। সঙ্গে আসে আশ্বাস: পরে কেউ পাশে থাকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Man, or Every Man?",
          "bn": "একজন মানুষ, নাকি সব মানুষ?"
        },
        "p": [
          {
            "en": "At-Tabari names the dispute in so many words: is al-insan, the man, one particular human being, or is the likeness meant for anyone to whom Shaytan does this? Those who say one man are represented in his reports from 'Ali through 'Abd Allah ibn Nahik, from Ibn Mas'ud, from Ibn 'Abbas through Muhammad ibn Sa'd's family chain, and from Tawus. All of them speak of a devout man of the Children of Israel. Tawus goes furthest: \"I know of this verse only as revealed about him\" (our translation).",
            "bn": "তাবারী মতভেদটা স্পষ্ট ভাষায় তুলে ধরেন: আল-ইনসান, অর্থাৎ ‘মানুষ’ বলতে কি নির্দিষ্ট একজনকে বোঝানো হয়েছে, নাকি শয়তান যার সঙ্গেই এমন করে, এ উপমা তার সবার জন্য? যারা বলেন নির্দিষ্ট একজন, তাদের কথা আছে তাবারীর বর্ণনায়: আবদুল্লাহ ইবন নাহীকের সূত্রে আলী (রাঃ) থেকে, ইবন মাসঊদ (রাঃ) থেকে, মুহাম্মাদ ইবন সা'দের পারিবারিক সূত্রে ইবন আব্বাস (রাঃ) থেকে, আর তাউস থেকে। সবাই বনী ইসরাঈলের এক ইবাদতগুজার মানুষের কথা বলেন। তাউস সবচেয়ে দৃঢ়: ‘আমি জানি, এ আয়াত তার ব্যাপারেই নাযিল হয়েছে, অন্য কিছুতে নয়’ (আমাদের অনুবাদ)।"
          },
          {
            "en": "The other side is Mujahid, in at-Tabari's chains: the man here means people in general, and the verse is a likeness struck for an-Nadir in the hypocrites' deceiving them. Al-Qurtubi gives Mujahid's view as well, all people in Shaytan's deceiving them, and then adds a third under the words \"it is said\": the hypocrites' betrayal of an-Nadir is like Iblis telling the Quraysh disbelievers that no one would overcome them that day and that he was their protector, the scene of 8:48. Ma'arif al-Qur'an quotes 8:48 in full and leans on the same parallel.",
            "bn": "অন্য পক্ষে আছেন মুজাহিদ, তাবারীর সনদে। তাঁর মতে এখানে ‘মানুষ’ মানে সাধারণ মানুষ, আর আয়াতটি নাযীরের জন্য দেওয়া উপমা, মুনাফিকরা যেভাবে তাদের ধোঁকা দিয়েছিল। কুরতুবীও মুজাহিদের মত আনেন: শয়তান যেভাবে সব মানুষকে ধোঁকা দেয়। তারপর ‘বলা হয়’ বলে তিনি তৃতীয় একটি মত যোগ করেন। নাযীরের সঙ্গে মুনাফিকদের বিশ্বাসঘাতকতা ইবলিসের মতো, যে কুরাইশের কাফিরদের বলেছিল, আজ তোমাদের উপর কেউ জয়ী হবে না, আমি তোমাদের রক্ষাকারী। এটি ৮:৪৮ আয়াতের দৃশ্য। মাআরিফুল কুরআন ৮:৪৮ আয়াত পুরোটা উদ্ধৃত করে একই মিলের উপর ভর দেয়।"
          },
          {
            "en": "Ma'arif even raises the obvious objection: the Quraysh were already disbelievers, so Shaytan did not need to tell them to disbelieve. Its answer is that urging them to stand firm against the Messenger ﷺ and fight him comes to the same thing. Ibn Kathir offers a way of holding the sides together without choosing between them. The story of the Israelite worshipper, he says, is like an instance of this likeness, not the only thing meant by it; it is one case among other events of the same kind. The article leaves the dispute where the commentators leave it.",
            "bn": "মাআরিফুল কুরআন একটি স্বাভাবিক আপত্তিও তোলে: কুরাইশ তো আগে থেকেই কাফির ছিল, তাদের কুফরি করতে বলার দরকার কী? জবাবে বলে, রাসূল ﷺ-এর বিরুদ্ধে অটল থাকতে আর লড়তে উসকানো একই কথা। ইবন কাসীর এমন একটি পথ দেখান, যাতে কোনো পক্ষ বেছে না নিয়েও দুটোকে একসঙ্গে রাখা যায়। তিনি বলেন, বনী ইসরাঈলের সেই আবিদের কাহিনি এ উপমার একটি নমুনার মতো, উপমার একমাত্র উদ্দেশ্য নয়। এমন আরও ঘটনার মধ্যে এটি একটি। তাফসীরকারেরা মতভেদটা যেখানে রেখেছেন, এ প্রবন্ধও তা সেখানেই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Worshipper Led Step by Step",
          "bn": "ধাপে ধাপে নামানো এক আবিদ"
        },
        "p": [
          {
            "en": "In outline, the reports at-Tabari gives run alike. A woman comes into the keeping of a devout man of the Children of Israel, or shelters near his cell. He falls into zina with her and then, in most versions at Shaytan's prompting, kills her to hide it. Her family learn the truth, often through dreams, and he is seized. Shaytan offers rescue for a single prostration, or in Tawus's version for disbelief; he complies, and Shaytan disowns him. These are reports from Companions and Successors, with their chains, not the Prophet's words. Ibn Kathir adds that many people know this worshipper as Barsisa, and says, Allah knows best.",
            "bn": "তাবারীর দেওয়া বর্ণনাগুলোর মূল কাঠামো মোটামুটি এক। বনী ইসরাঈলের এক ইবাদতগুজার মানুষের তত্ত্বাবধানে এক নারী আসে, কোনো বর্ণনায় সে তার উপাসনালয়ের কাছে আশ্রয় নেয়। লোকটি তার সঙ্গে যিনায় লিপ্ত হয়, তারপর গোপন করতে তাকে হত্যা করে, বেশিরভাগ বর্ণনায় শয়তানের প্ররোচনায়। নারীর পরিবার সত্যটা জেনে যায়, প্রায়ই স্বপ্নের মাধ্যমে, আর লোকটি ধরা পড়ে। তখন শয়তান প্রস্তাব দেয়, মাত্র একটি সিজদা করলে, তাউসের বর্ণনায় কুফরি করলে, সে তাকে বাঁচাবে। লোকটি তা-ই করে, আর শয়তান সম্পর্ক অস্বীকার করে। এগুলো সাহাবি ও তাবিঈদের বর্ণনা, সনদসহ, নবী ﷺ-এর কথা নয়। ইবন কাসীর বলেন, অনেকের কাছে এই আবিদ বারসীসা নামে পরিচিত, আর আল্লাহই ভালো জানেন।"
          },
          {
            "en": "Al-Qurtubi also relays a report said to be from the Prophet ﷺ about such a monk, through 'Ubayd ibn Rifa'a az-Zuraqi, citing al-Qadi Isma'il and 'Ali ibn al-Madini; he gives it no grading, and it is not quoted here. Al-Qurtubi and al-Baghawi carry a much longer narrative from Ibn 'Abbas and Wahb ibn Munabbih, which Ma'arif retells. Its extra details add nothing the likeness needs. What every version shares is the shape: small steps, each sin calling for the next, and a final offer of rescue priced at faith itself, made by one who never meant to rescue.",
            "bn": "কুরতুবী এমন এক রাহিবের ব্যাপারে নবী ﷺ থেকে বর্ণিত বলে একটি বর্ণনাও উল্লেখ করেন, উবাইদ ইবন রিফাআ আয-যুরাকীর সূত্রে, কাযী ইসমাঈল ও আলী ইবনুল মাদীনীর বরাতে। তিনি এর কোনো মান উল্লেখ করেননি, তাই এখানে তা উদ্ধৃত করা হলো না। কুরতুবী ও বাগাভী ইবন আব্বাস (রাঃ) ও ওয়াহব ইবন মুনাব্বিহ থেকে আরও দীর্ঘ এক কাহিনি এনেছেন, মাআরিফুল কুরআনও তা বলেছে। তার বাড়তি খুঁটিনাটি উপমার জন্য দরকারি নয়। সব বর্ণনায় যা এক, তা হলো ধাঁচটা: ছোট ছোট ধাপ, একেকটা গুনাহ পরেরটাকে টেনে আনে। শেষে আসে উদ্ধারের প্রস্তাব, যার দাম ঈমান নিজেই। আর প্রস্তাব দেয় এমন একজন, যে কখনো উদ্ধার করতে চায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Juraij Was Another Matter",
          "bn": "জুরাইজের ঘটনা আলাদা"
        },
        "p": [
          {
            "en": "Ibn Kathir is careful to separate this story from Juraij's. Juraij, he says, was accused by a woman of ill repute of fathering her child; he was brought down from his cell and his cell was wrecked; then he asked the infant who its father was, and it named a shepherd. Al-Bukhari (2482), from Abu Hurayra, records that account as the Prophet's ﷺ own words: the people, once he was cleared, offered to rebuild his hermitage of gold, and Juraij asked for mud. That hadith is general; it is not attached to this verse.",
            "bn": "ইবন কাসীর সতর্কভাবে এ কাহিনিকে জুরাইজের ঘটনা থেকে আলাদা করেন। তিনি বলেন, এক দুশ্চরিত্রা নারী জুরাইজের বিরুদ্ধে অভিযোগ এনেছিল যে তার সন্তানের বাবা তিনি। তাঁকে উপাসনালয় থেকে নামিয়ে আনা হলো, উপাসনালয়টি ভেঙে ফেলা হলো। তখন তিনি শিশুটিকে জিজ্ঞেস করলেন, তোমার বাবা কে? শিশুটি এক রাখালের নাম বলল। বুখারী (২৪৮২) আবু হুরাইরা (রাঃ) থেকে এ ঘটনা নবী ﷺ-এর নিজের কথা হিসেবে বর্ণনা করেছেন। নির্দোষ প্রমাণিত হওয়ার পর লোকেরা সোনা দিয়ে তাঁর উপাসনালয় গড়ে দিতে চাইল, জুরাইজ চাইলেন মাটি দিয়ে। এ হাদীসটি সাধারণ, এ আয়াতের সঙ্গে যুক্ত নয়।"
          },
          {
            "en": "Set side by side, the two stories share a hermitage, a woman, a charge and a crowd, and part completely: one man fell, the other was framed and cleared. That contrast matters here. The reports about the fallen worshipper describe one man and a pattern of Shaytan's; they license nothing against monks, rabbis or any community of worshippers today, nor against the Jews or any people now living. None of the fetched commentaries attaches a sound hadith to this verse itself. The danger it names lives in every heart, the reader's first.",
            "bn": "দুটি কাহিনি পাশাপাশি রাখলে দেখা যায়, দুটিতেই আছে উপাসনালয়, এক নারী, একটি অভিযোগ আর উত্তেজিত জনতা। কিন্তু পরিণতি সম্পূর্ণ আলাদা: একজন সত্যিই পড়ে গেছে, অন্যজনকে ফাঁসানো হয়েছিল আর তিনি নির্দোষ প্রমাণিত হয়েছেন। এ পার্থক্য এখানে জরুরি। পতিত আবিদের বর্ণনাগুলো একজন মানুষের কথা আর শয়তানের একটি কৌশলের কথা বলে। আজকের কোনো রাহিব, রাব্বি বা কোনো উপাসক সম্প্রদায়ের বিরুদ্ধে এগুলো কিছুই অনুমোদন করে না, ইয়াহুদি বা আজ বেঁচে থাকা কোনো জাতির বিরুদ্ধেও নয়। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। আয়াতটি যে বিপদের কথা বলে, তা প্রতিটি অন্তরে থাকে, পাঠকের অন্তরে সবার আগে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear Named Only as an Exit",
          "bn": "ভয়ের নাম, শুধু সরে পড়তে"
        },
        "p": [
          {
            "en": "Inni bari'un minka: I am free of you. Then, inni akhafu Allaha rabba l-'alamin: I fear Allah, Lord of the worlds. Is this real fear? Al-Qurtubi says no. Shaytan's words here are not meant in earnest; they are a way of disowning the man, and they simply reinforce \"I am free of you.\" At-Tabari reads the sentence more narrowly: I fear Allah in helping you. On his reading the fear is the excuse Shaytan gives for not delivering the very help he promised when he asked the man to disbelieve.",
            "bn": "ইন্নী বারীউম মিনকা: তোমার সঙ্গে আমার কোনো সম্পর্ক নেই। তারপর, ইন্নী আখাফুল্লাহা রাব্বাল আলামীন: আমি বিশ্বজগতের রব আল্লাহকে ভয় করি। এ কি সত্যিকারের ভয়? কুরতুবী বলেন, না। এখানে শয়তানের কথা আন্তরিক নয়। এটি লোকটির সঙ্গে সম্পর্ক ছিন্ন করার একটা ভঙ্গি, ‘তোমার সঙ্গে আমার সম্পর্ক নেই’ কথাটাকেই আরও জোরালো করে। তাবারী বাক্যটি আরও সীমিত অর্থে পড়েন: তোমাকে সাহায্য করার ব্যাপারে আমি আল্লাহকে ভয় করি। তাঁর পাঠে এই ভয় শয়তানের অজুহাত। কুফরি করতে বলার সময় যে সাহায্যের কথা সে দিয়েছিল, সেটা না দেওয়ার অজুহাত।"
          },
          {
            "en": "As-Sa'di reads the scene from the man's side. Once he was taken in, disbelieved and fell into misery, the Shaytan he had taken as patron did him no good and disowned him, as if saying: I have no power to turn the punishment away from you, and I cannot avail you an atom's weight of good. Ibn Kathir uses two verbs for the exit: tabarra'a, he declared himself free of him, and tanassala, he slipped out of all responsibility. The promise that opened the verse is gone before the verse ends.",
            "bn": "সা'দী দৃশ্যটা দেখেন মানুষটির দিক থেকে। লোকটি যখন ধোঁকায় পড়ল, কুফরি করল, দুর্দশায় পড়ল, তখন যে শয়তানকে সে অভিভাবক বানিয়েছিল, সে তার কোনো উপকারে এল না। উল্টো সম্পর্ক অস্বীকার করল, যেন বলছে: তোমার উপর থেকে আযাব সরানোর কোনো ক্ষমতা আমার নেই, অণু পরিমাণ কল্যাণও আমি তোমাকে দিতে পারব না। ইবন কাসীর এই সরে পড়ার জন্য দুটি ক্রিয়া ব্যবহার করেন। তাবাররাআ, নিজেকে তার থেকে মুক্ত ঘোষণা করল। আর তানাসসালা, সব দায় থেকে পিছলে বেরিয়ে গেল। আয়াতের শুরুর প্রতিশ্রুতি আয়াত শেষ হওয়ার আগেই উধাও।"
          },
          {
            "en": "Al-Qurtubi adds a small point of recitation: Nafi', Ibn Kathir (the reciter, not the commentator) and Abu 'Amr read inniya akhafu with the ya voiced, and the others keep it silent; the meaning is unchanged. The weight lies elsewhere. The one who urged disbelief now names Allah, Lord of the worlds, at the very moment his follower has lost Him. Fear of Allah that comes in at the end, only to close a door on someone else, is no fear that saves. The verse sets it before the reader as a warning, not a model.",
            "bn": "কুরতুবী কিরাআতের একটি ছোট বিষয়ও উল্লেখ করেন। নাফি, ইবন কাসীর (কারী, তাফসীরকার নন) ও আবু আমর ‘ইন্নিয়া আখাফু’ পড়েন, ইয়া-তে যবর দিয়ে, বাকিরা ইয়া সাকিন রাখেন। অর্থে কোনো পরিবর্তন নেই। আসল ভার অন্য জায়গায়। যে কুফরির দিকে ডেকেছিল, সে-ই এখন বিশ্বজগতের রব আল্লাহর নাম নিচ্ছে, ঠিক যখন তার অনুসারী আল্লাহকে হারিয়ে ফেলেছে। শেষ মুহূর্তে এসে আল্লাহর ভয়ের কথা বলা, শুধু আরেকজনের মুখের উপর দরজা বন্ধ করার জন্য, এমন ভয় কাউকে বাঁচায় না। আয়াতটি একে পাঠকের সামনে রাখে সতর্কবাণী হিসেবে, অনুসরণের নমুনা হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Tempter and the Tempted",
          "bn": "প্ররোচক আর প্ররোচিত"
        },
        "p": [
          {
            "en": "The likeness is not finished until 59:17: the end of both of them is that they are in the Fire, abiding there, and that is the recompense of the wrongdoers. Ibn Kathir spells out the two: Shaytan, who commanded the disbelief, and those who answered his call. Disowning did not save the one who disowned, and following did not excuse the one who followed. The same shape recurs in 8:48 and 14:22, where Shaytan again walks away from those who trusted him. Each time, the bond he offers lasts exactly as long as he needs it.",
            "bn": "উপমাটি পূর্ণ হয় ৫৯:১৭ আয়াতে এসে: দুজনেরই পরিণাম, তারা চিরকাল জাহান্নামে থাকবে, আর এটাই যালিমদের প্রতিফল। ইবন কাসীর দুই পক্ষকে স্পষ্ট করে বলেন: শয়তান, যে কুফরির হুকুম দিয়েছিল, আর যারা তার ডাকে সাড়া দিয়েছিল। সম্পর্ক অস্বীকার করে অস্বীকারকারী বাঁচেনি, আর অনুসরণ করেছি বলে অনুসারীও রেহাই পায়নি। একই ছবি আবার দেখা যায় ৮:৪৮ ও ১৪:২২ আয়াতে, যেখানে শয়তান তার উপর ভরসা করা লোকদের ছেড়ে চলে যায়। প্রতিবারই তার দেওয়া সম্পর্ক টেকে ঠিক ততক্ষণ, যতক্ষণ তার নিজের প্রয়োজন।"
          },
          {
            "en": "This needs saying plainly. The verse describes what the hypocrites of Madinah did to a besieged tribe and what one tempted worshipper did; it licenses nothing against any living person or community, Jewish, Christian or Muslim, monk or layman. Its lesson turns inward. Any voice that urges disobedience to Allah, whether a friend, a crowd, a screen or one's own wishes, usually comes with a promise to stand by us. The verse asks us to test that promise now, by asking where the voice will be when the deed is answered for.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে, মদীনার মুনাফিকরা অবরুদ্ধ এক গোত্রের সঙ্গে কী করেছিল, আর একজন প্ররোচিত আবিদ কী করেছিল। আজ বেঁচে থাকা কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে, ইয়াহুদি, খ্রিস্টান বা মুসলিম, রাহিব বা সাধারণ মানুষ, কারও বিরুদ্ধেই এটি কিছু অনুমোদন করে না। এর শিক্ষা ভেতরের দিকে। আল্লাহর নাফরমানির দিকে যে কণ্ঠই ডাকুক, বন্ধু হোক, ভিড় হোক, পর্দা হোক বা নিজের খেয়ালখুশি, সাধারণত সঙ্গে থাকে পাশে থাকার প্রতিশ্রুতি। আয়াতটি বলে, সেই প্রতিশ্রুতি এখনই যাচাই করুন। জিজ্ঞেস করুন, কাজের জবাব দেওয়ার দিন সেই কণ্ঠ কোথায় থাকবে।"
          }
        ]
      }
    ]
  },
  "59:18-19": {
    "sections": [
      {
        "h": {
          "en": "The Surah Turns Inward",
          "bn": "সূরার চোখ এবার নিজের দিকে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an marks the turn. The earlier parts of al-Hashr, it says, described events concerning the Jews, the pagans and the hypocrites, with their punishments in this world and the next; the closing part now makes the believers conscious of their duty towards Allah and advises them to keep up righteous deeds. So the address changes to ya ayyuha-lladhina amanu, O you who believe. Having spent its middle on other people's walls and alliances, the surah now asks the reader to look at himself.",
            "bn": "মাআরিফুল কুরআন এই মোড়টা চিনিয়ে দেয়। তার ভাষায়, সূরা হাশরের আগের অংশে এসেছে ইহুদি, মুশরিক আর মুনাফিকদের ঘটনা, সঙ্গে দুনিয়া ও আখিরাতে তাদের শাস্তির কথা। শেষ অংশে এসে সূরা মুমিনদের আল্লাহর প্রতি তাদের দায়িত্ব মনে করিয়ে দেয় এবং নিয়মিত নেক আমল করে যাওয়ার উপদেশ দেয়। তাই সম্বোধনও বদলে যায়: ইয়া আইয়্যুহাল্লাযীনা আমানূ, হে মুমিনগণ। যে সূরা মাঝের অংশ জুড়ে অন্যদের দুর্গ আর মৈত্রীর কথা বলেছে, সে এবার পাঠককে বলছে নিজের দিকে তাকাতে।"
          },
          {
            "en": "The verse is built as a ring. Ittaqu-llah, fear Allah, opens it; wal-tanzur nafsun ma qaddamat li-ghad, and let a soul look to what it has put forth for tomorrow, stands in the middle; wa-ttaqu-llah comes again; and inna-llaha khabirun bima ta'malun, Allah is aware of what you do, seals it. Ibn Kathir defines the taqwa commanded as doing what He ordered and leaving what He forbade. At-Tabari puts it as performing His obligations and avoiding His acts of disobedience. As-Sa'di adds where it must hold: in secret and in the open, in every state.",
            "bn": "আয়াতটির গড়ন একটা বৃত্তের মতো। শুরুতে ইত্তাকুল্লাহ, আল্লাহকে ভয় করো। মাঝখানে ওয়ালতানযুর নাফসুম মা কাদ্দামাত লিগাদ, প্রত্যেকে যেন দেখে আগামীকালের জন্য সে কী আগে পাঠিয়েছে। তারপর আবার ওয়াত্তাকুল্লাহ। আর শেষে মোহর হয়ে আসে ইন্নাল্লাহা খাবীরুম বিমা তা'মালূন, তোমরা যা করো আল্লাহ সে বিষয়ে পুরো খবর রাখেন। ইবন কাসীরের সংজ্ঞায় এখানে আদিষ্ট তাকওয়া মানে তিনি যা হুকুম করেছেন তা করা, আর যা নিষেধ করেছেন তা ছাড়া। তাবারী বলেন একই কথা অন্যভাবে: তাঁর ফরজগুলো আদায় করা আর তাঁর নাফরমানি থেকে দূরে থাকা। সা'দী যোগ করেন, এ তাকওয়া থাকতে হবে গোপনে ও প্রকাশ্যে, সব অবস্থায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Day Is Tomorrow",
          "bn": "কিয়ামতের নাম কেন আগামীকাল"
        },
        "p": [
          {
            "en": "Ghad, tomorrow, is the Day of Resurrection: al-Qurtubi says so, and at-Tabari reports the same from Qatada, ad-Dahhak and Ibn Zayd; al-Baghawi and al-Muyassar agree. Why call it tomorrow? Al-Qurtubi gives two answers. The Arabs, he says, speak of the future as tomorrow. Others hold that naming tomorrow is a warning that the Hour is near, and he cites the poet Qurar ibn Ajda': if the start of this day has turned away, tomorrow is near to the one who watches for it.",
            "bn": "গাদ, অর্থাৎ আগামীকাল, মানে কিয়ামতের দিন। কুরতুবী তা-ই বলেন, আর তাবারী একই কথা বর্ণনা করেন কাতাদা, দাহহাক ও ইবন যায়দ থেকে। বাগাভী ও মুয়াসসারও একমত। কিন্তু সে দিনকে আগামীকাল বলা কেন? কুরতুবী দুটি জবাব দেন। প্রথমত, আরবরা ভবিষ্যৎকে আগামীকাল বলে ইঙ্গিত করে। দ্বিতীয়ত, কারও কারও মতে আগামীকালের উল্লেখ এক সতর্কবার্তা যে কিয়ামত কাছে এসে গেছে। এর সমর্থনে তিনি কবি কুরার ইবন আজদা'র পঙক্তি আনেন: আজকের দিনের শুরুটা যদি চলেও যায়, যে অপেক্ষায় চেয়ে আছে তার কাছে আগামীকাল তো কাছেই।"
          },
          {
            "en": "At-Tabari's report from Qatada says it plainly: your Lord kept bringing the Hour nearer until He made it like tomorrow, and tomorrow is the Day of Resurrection. Al-Qurtubi gives the same from al-Hasan and Qatada, then adds a remark of his own: there is no doubt that everything coming is near, and death is coming without fail. Ibn Zayd, in at-Tabari, pairs the word with its opposite: yesterday is in this world and tomorrow in the Hereafter, and he reads 10:24, as if it had not flourished yesterday, meaning as if it had not been in the world.",
            "bn": "তাবারীর বর্ণনায় কাতাদা কথাটা সোজাসুজি বলে দেন: তোমাদের রব কিয়ামতকে কাছে আনতে আনতে আগামীকালের মতো করে দিয়েছেন, আর আগামীকাল হলো কিয়ামতের দিন। কুরতুবীও হাসান ও কাতাদা থেকে একই কথা আনেন, তারপর নিজের একটি মন্তব্য জুড়ে দেন: যা আসবেই তা যে কাছে, এতে কোনো সন্দেহ নেই, আর মৃত্যু তো আসবেই। তাবারীর সূত্রে ইবন যায়দ শব্দটিকে তার বিপরীতের পাশে রাখেন। গতকাল হলো দুনিয়ায়, আগামীকাল আখিরাতে। তিনি পড়েন ১০:২৪ আয়াতের অংশ, যেন গতকাল তার কোনো অস্তিত্বই ছিল না। এর মানে, যেন দুনিয়ায় তা কখনো ছিলই না।"
          },
          {
            "en": "Ma'arif al-Qur'an finds three points in the word. Compared to the endless Hereafter, the whole of this world is like a single day; the Resurrection is as certain as tomorrow following today; and it is near, as tomorrow is near. It then divides the Hour in two. For each person the first phase begins at death, so that every individual's day of judgement starts with his death. The second is when the whole world perishes, which, however far off, is close beside eternity.",
            "bn": "মাআরিফুল কুরআন এই শব্দে তিনটি দিক দেখে। অনন্ত আখিরাতের তুলনায় গোটা দুনিয়া একটা দিনের মতো। আজকের পর আগামীকাল আসা যেমন নিশ্চিত, কিয়ামতও তেমনি নিশ্চিত। আর আগামীকাল যেমন কাছে, কিয়ামতও তেমনি কাছে। এরপর গ্রন্থটি কিয়ামতকে দুই ভাগে দেখে। প্রত্যেক মানুষের জন্য প্রথম ধাপ শুরু হয় মৃত্যুতে, ফলে প্রত্যেকের বিচারের দিন শুরু হয় তার মৃত্যু থেকেই। দ্বিতীয় ধাপ যখন গোটা জগৎ ধ্বংস হবে। তা যত দূরেই হোক, অনন্তকালের পাশে তা খুব কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Soul, One Ledger",
          "bn": "প্রত্যেকের হাতে নিজের খাতা"
        },
        "p": [
          {
            "en": "Nafsun is singular and carries no article: a soul, any soul. The commentators read it as each person facing his own record. At-Tabari paraphrases: let one of you look at what he has put forth of deeds for the Day of Resurrection; al-Baghawi uses the same words, one of you. Al-Muyassar sharpens the verb: let every soul ponder, li-tatadabbar, what deeds it has put forth. The verse does not ask a community to inspect its members. It hands each reader one ledger, his own, and tells him to open it.",
            "bn": "নাফসুন শব্দটি একবচন, আর তার আগে কোনো নির্দিষ্টবাচক আল নেই: একটি নফস, যে-কোনো নফস। মুফাসসিরগণ এর মানে নেন প্রত্যেক মানুষ, নিজের আমলনামার সামনে। তাবারী অর্থ করেন: তোমাদের প্রত্যেকে যেন দেখে, কিয়ামতের দিনের জন্য সে কী আমল আগে পাঠিয়েছে। বাগাভীও একই শব্দ ব্যবহার করেন, তোমাদের প্রত্যেকে। মুয়াসসার ক্রিয়াটিকে আরও ধারালো করে: প্রত্যেক নফস যেন গভীরভাবে ভেবে দেখে (লিতাতাদাব্বার), সে কী কী আমল আগে পাঠিয়েছে। আয়াত কোনো সমাজকে তার সদস্যদের খাতা ঘাঁটতে বলছে না। প্রত্যেক পাঠকের হাতে সে একটি খাতা তুলে দেয়, তার নিজেরটা, আর বলে খুলে দেখতে।"
          },
          {
            "en": "What it has put forth, ma qaddamat, covers good and evil alike, al-Qurtubi says, and Ma'arif al-Qur'an agrees; at-Tabari has the soul ask whether its deeds are righteous ones that will save it or evil ones that will ruin it. Ma'arif adds a banker's image. Man lives here as a traveller and can carry no wealth out of this world; but as money is deposited in one country and drawn in another currency, wealth spent in the way of Allah is deposited, recorded as reward and handed over on arrival. Evil sent ahead arrives as an indictment.",
            "bn": "মা কাদ্দামাত, অর্থাৎ যা সে আগে পাঠিয়েছে, তাতে ভালো-মন্দ দুই-ই পড়ে। কুরতুবী তা বলেন, মাআরিফুল কুরআনও একমত। তাবারীর ভাষায় নফস নিজেকে প্রশ্ন করবে: আমার আমলগুলো কি এমন নেক আমল যা আমাকে বাঁচাবে, নাকি এমন গুনাহ যা আমাকে ধ্বংস করবে? মাআরিফ এখানে ব্যাংকের একটা উপমা দেয়। মানুষ দুনিয়ায় থাকে মুসাফিরের মতো, এখান থেকে কোনো সম্পদ সঙ্গে নিয়ে যেতে পারে না। কিন্তু এক দেশে টাকা জমা দিয়ে যেমন আরেক দেশে সেখানকার মুদ্রায় তোলা যায়, তেমনি আল্লাহর পথে খরচ করা সম্পদ জমা হয়, সওয়াব হিসেবে লেখা থাকে, আর পৌঁছামাত্র হাতে তুলে দেওয়া হয়। আর গুনাহ আগে পাঠালে তা পৌঁছায় অভিযোগনামা হয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reckoned Before the Reckoning",
          "bn": "হিসাবের আগেই নিজের হিসাব"
        },
        "p": [
          {
            "en": "Ibn Kathir glosses the middle clause with a command: hasibu anfusakum qabla an tuhasabu, reckon yourselves before you are reckoned, and look at what you have stored up of righteous deeds for the Day of your return and your presentation before your Lord. In this text he gives the sentence as his own explanation and names no one as its source. As-Sa'di goes further and calls the verse an asl, a foundation, for the servant's reckoning of himself: he ought to keep checking on his own soul.",
            "bn": "মাঝের কথাটির ব্যাখ্যা ইবন কাসীর দেন একটি আদেশ দিয়ে: হাসিবূ আনফুসাকুম কাবলা আন তুহাসাবূ, তোমাদের হিসাব নেওয়ার আগে নিজেরাই নিজেদের হিসাব নাও। আর দেখো, ফিরে যাওয়ার দিন এবং রবের সামনে হাজির হওয়ার দিনের জন্য কী নেক আমল জমিয়েছ। এখানকার পাঠে তিনি বাক্যটি দেন নিজের ব্যাখ্যা হিসেবে, এর উৎস হিসেবে কারও নাম নেন না। সা'দী আরও এগিয়ে যান। তাঁর মতে আয়াতটি বান্দার নিজের হিসাব নেওয়ার এক আসল, অর্থাৎ মূল ভিত্তি। বান্দার উচিত নিজের নফসের খোঁজখবর নিয়মিত নিতে থাকা।"
          },
          {
            "en": "His method has three movements. If the servant sees a slip, he makes it good by quitting it, by sincere repentance, and by turning away from the causes that lead to it. If he finds himself falling short in any command of Allah, he exerts himself and asks his Lord's help to complete and perfect it. Then he sets Allah's favours and kindness to him beside his own shortcoming, and that comparison, as-Sa'di says, necessarily produces haya', shame before Him. Those who keep the Hereafter before their eyes, he adds, strive in more deeds and clear them of what holds them back.",
            "bn": "তাঁর পদ্ধতির তিনটি ধাপ। বান্দা কোনো পদস্খলন দেখলে তা শুধরে নেবে: কাজটা ছেড়ে দিয়ে, খাঁটি তওবা করে, আর যে পথ ধরে ওখানে পৌঁছেছিল সে পথ থেকে মুখ ফিরিয়ে। আল্লাহর কোনো হুকুমে নিজের ঘাটতি দেখলে সে সর্বশক্তি দিয়ে চেষ্টা করবে, আর তা পূর্ণ ও নিখুঁত করতে রবের সাহায্য চাইবে। তারপর নিজের প্রতি আল্লাহর নিয়ামত ও অনুগ্রহ রাখবে নিজের ঘাটতির পাশাপাশি। সা'দী বলেন, এই তুলনা অনিবার্যভাবে জন্ম দেয় হায়া, আল্লাহর সামনে লজ্জা। তিনি আরও বলেন, যারা আখিরাতকে চোখের সামনে রাখে, তারা আমল বাড়ায় এবং যা কিছু পথ আটকায় তা থেকে আমলকে পরিষ্কার রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear Allah, Said Twice",
          "bn": "একই আয়াতে দুবার তাকওয়া"
        },
        "p": [
          {
            "en": "Why is fear Allah said twice? Here the commentators part ways. Ibn Kathir calls the second a further emphasis, and al-Qurtubi's first answer agrees: the command is repeated as one says hurry, hurry, or shoot, shoot. A second view, which al-Qurtubi reports without naming its holder, gives each command its own object: the first taqwa is repentance for past sins, the second is guarding against sin in the future. Ma'arif al-Qur'an allows emphasis too, then gives Maulana Ashraf Thanawi's version: the first is for fulfilling obligatory duties, the second for abstaining from sins.",
            "bn": "আল্লাহকে ভয় করো কথাটা দুবার কেন? এখানে মুফাসসিরদের পথ আলাদা হয়ে যায়। ইবন কাসীরের মতে দ্বিতীয়টি বাড়তি জোর দেওয়ার জন্য। কুরতুবীর প্রথম জবাবও তা-ই: যেমন কেউ বলে, তাড়াতাড়ি করো, তাড়াতাড়ি করো; ছোড়ো, ছোড়ো। দ্বিতীয় একটি মত কুরতুবী উল্লেখ করেন, কার মত তা না বলে। সে মতে দুই আদেশের লক্ষ্য দুটি। প্রথম তাকওয়া হলো অতীতের গুনাহ থেকে তওবা, দ্বিতীয়টি ভবিষ্যতে গুনাহ থেকে বেঁচে থাকা। মাআরিফুল কুরআন জোর দেওয়ার ব্যাখ্যাও মেনে নেয়, তারপর আনে মাওলানা আশরাফ আলী থানভীর ব্যাখ্যা: প্রথমটি ফরজ দায়িত্ব পালনের জন্য, দ্বিতীয়টি গুনাহ থেকে বিরত থাকার জন্য।"
          },
          {
            "en": "Ma'arif adds a reading of its own: the first taqwa sends good deeds ahead, and the second makes sure what is sent is not counterfeit, deeds that look righteous but lack sincerity, done for show, or with no basis in the religion. On the closing name, at-Tabari says Allah has full knowledge of your deeds, good and bad, nothing of them is hidden from Him, and He will recompense you for all of them. As-Sa'di: knowing that nothing is lost or neglected with Him is what produces earnest effort.",
            "bn": "মাআরিফ নিজের একটি ব্যাখ্যাও যোগ করে। প্রথম তাকওয়া নেক আমল সামনে পাঠায়, আর দ্বিতীয়টি নিশ্চিত করে যে পাঠানো মাল জাল নয়। জাল আমল মানে যা দেখতে নেক, কিন্তু তাতে ইখলাস নেই, যা লোক দেখানোর জন্য করা, কিংবা দ্বীনে যার কোনো ভিত্তি নেই। শেষের নামটি নিয়ে তাবারী বলেন, তোমাদের ভালো-মন্দ সব আমল আল্লাহ পুরোপুরি জানেন, তার কিছুই তাঁর কাছে গোপন নেই, আর প্রতিটির প্রতিদান তিনি দেবেন। সা'দীর কথায়, তাঁর কাছে কিছুই হারায় না, কিছুই অবহেলায় পড়ে থাকে না, এই জ্ঞানই মানুষকে প্রাণপণ চেষ্টায় নামায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Even Half a Date",
          "bn": "আধখানা খেজুর হলেও"
        },
        "p": [
          {
            "en": "Ibn Kathir opens with this report, which Muslim records it in his Sahih from al-Mundhir ibn Jarir, from his father, Jarir (RA): 'We were with the Messenger of Allah ﷺ early in the day when a people came to him barefoot and unclothed, wrapped in striped woollen cloaks or mantles, with swords hung from their shoulders. Most of them, rather all of them, were from Mudar. The face of the Messenger of Allah ﷺ changed at the poverty he saw in them. He went in, then came out, and ordered Bilal, who gave the adhan and the iqama.",
            "bn": "ইবন কাসীর শুরু করেন এই বর্ণনা দিয়ে। মুসলিম তাঁর সহীহ গ্রন্থে এটি এনেছেন মুনযির ইবন জারীর থেকে, তিনি তাঁর পিতা জারীর (রাঃ) থেকে: ‘আমরা দিনের শুরুতে রাসূলুল্লাহ ﷺ-এর কাছে ছিলাম। এমন সময় তাঁর কাছে একদল লোক এল, খালি পা, গায়ে প্রায় কাপড় নেই। পরনে ডোরাকাটা পশমি চাদর বা আলখাল্লা, কাঁধে তলোয়ার ঝোলানো। তাদের বেশির ভাগ, বরং সবাই ছিল মুদার গোত্রের। তাদের অভাব দেখে রাসূলুল্লাহ ﷺ-এর চেহারা বদলে গেল। তিনি ভেতরে গেলেন, তারপর বেরিয়ে এসে বিলালকে হুকুম দিলেন। বিলাল আযান দিলেন, ইকামত দিলেন।"
          },
          {
            "en": "He prayed, then addressed them: O people, fear your Lord who created you from a single soul, to the end of the verse, Indeed Allah is ever watchful over you; and the verse in al-Hashr, Fear Allah, and let a soul look to what it has put forth for tomorrow, and fear Allah. Let a man give charity from his dinar, from his dirham, from his garment, from his sa' of wheat, from his sa' of dates, until he said: even if it be half a date. Then a man of the Ansar came with a purse his hand could barely hold; indeed it could not.",
            "bn": "তিনি নামাজ পড়লেন, তারপর খুতবা দিলেন: হে মানুষ, তোমাদের রবকে ভয় করো, যিনি তোমাদের সৃষ্টি করেছেন এক নফস থেকে, এভাবে আয়াতের শেষ পর্যন্ত, নিশ্চয়ই আল্লাহ তোমাদের উপর সদা দৃষ্টি রাখেন। আর পড়লেন সূরা হাশরের আয়াত: আল্লাহকে ভয় করো, প্রত্যেকে যেন দেখে আগামীকালের জন্য সে কী আগে পাঠিয়েছে, আর আল্লাহকে ভয় করো। মানুষ সদকা করুক তার দীনার থেকে, দিরহাম থেকে, কাপড় থেকে, এক সা' গম থেকে, এক সা' খেজুর থেকে। শেষে তিনি বললেন: আধখানা খেজুর হলেও। তখন আনসারদের একজন এক থলে নিয়ে এলেন, যা তাঁর হাত প্রায় ধরে রাখতে পারছিল না, বরং পারছিলই না।"
          },
          {
            "en": "Then the people kept coming, until I saw two heaps of food and clothing, and I saw the face of the Messenger of Allah ﷺ shining as if gilded. The Messenger of Allah ﷺ said: Whoever sets a good precedent in Islam has its reward and the reward of those who act on it after him, without anything lessened from their rewards; and whoever sets a bad precedent in Islam bears its burden and the burden of those who act on it after him, without anything lessened from their burdens.'",
            "bn": "তারপর লোকেরা আসতেই থাকল। শেষে দেখলাম খাবার আর কাপড়ের দুটি স্তূপ জমে গেছে। আর দেখলাম রাসূলুল্লাহ ﷺ-এর চেহারা ঝলমল করছে, যেন সোনায় মোড়ানো। রাসূলুল্লাহ ﷺ বললেন: যে ইসলামে কোনো ভালো রীতি চালু করে, সে তার সওয়াব পাবে, আর তার পরে যারা সে অনুযায়ী আমল করবে তাদের সওয়াবও পাবে, অথচ তাদের সওয়াব থেকে কিছুই কমবে না। আর যে ইসলামে কোনো মন্দ রীতি চালু করে, তার উপর থাকবে তার গুনাহের বোঝা, আর তার পরে যারা সে অনুযায়ী আমল করবে তাদের বোঝাও, অথচ তাদের বোঝা থেকে কিছুই কমবে না।’"
          },
          {
            "en": "That is the whole of Muslim's first narration. It stands in his Sahih, and he adds no grading of his own beyond placing it there. Ibn Kathir cites it from Imam Ahmad and remarks that, of the collections, Muslim alone recorded it, through Shu'ba. In that hour, what a soul put forth for tomorrow was a dinar, a measure of dates, a garment. The first to answer was a man of the Ansar, the people whom 59:9 praises for preferring others over themselves.",
            "bn": "এটাই মুসলিমের প্রথম বর্ণনার পুরোটা। হাদীসটি তাঁর সহীহ গ্রন্থে আছে, আর সেখানে স্থান দেওয়ার বাইরে তিনি আলাদা কোনো মান উল্লেখ করেননি। ইবন কাসীর এটি ইমাম আহমাদ থেকে উদ্ধৃত করেন এবং মন্তব্য করেন যে হাদীসগ্রন্থগুলোর মধ্যে শুধু মুসলিমই শু'বার সূত্রে এটি এনেছেন। সেই মুহূর্তে আগামীকালের জন্য আগে পাঠানো মানে ছিল একটা দীনার, এক মাপ খেজুর, একটা কাপড়। আর প্রথম সাড়া দিলেন আনসারদের একজন। এরাই সেই লোক, অন্যকে নিজের উপর প্রাধান্য দেওয়ার জন্য ৫৯:৯ আয়াত যাদের প্রশংসা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Forgot Allah",
          "bn": "যারা আল্লাহকে ভুলে গেল"
        },
        "p": [
          {
            "en": "59:19 shows the opposite of looking ahead. At-Tabari explains those who forgot Allah as those who abandoned the right of Allah that He made binding on them, and fa-ansahum anfusahum as: so Allah made them forget their own souls' shares of good. He reports the same from Sufyan: they forgot Allah's right, so He made them forget their own share. Al-Muyassar adds that these were the shares that would have saved them from punishment; al-Baghawi, that they then sent nothing good ahead for themselves.",
            "bn": "৫৯:১৯ দেখায় সামনে তাকানোর উল্টো চেহারা। তাবারীর ব্যাখ্যায় যারা আল্লাহকে ভুলে গেছে তারা হলো সেই লোক, যারা আল্লাহর সেই হক আদায় করা ছেড়ে দিয়েছে, যা তিনি তাদের উপর ফরজ করেছিলেন। আর ফাআনসাহুম আনফুসাহুম মানে, আল্লাহ তাদের ভুলিয়ে দিলেন নিজেদের কল্যাণের ভাগটুকু। সুফইয়ান থেকেও তিনি একই কথা আনেন: তারা আল্লাহর হক ভুলে গেল, তাই তিনি তাদের ভুলিয়ে দিলেন তাদের নিজেদের ভাগ। মুয়াসসার যোগ করে, এই ভাগই তাদের আযাব থেকে বাঁচাতে পারত। বাগাভী বলেন, ফলে তারা নিজেদের জন্য কোনো কল্যাণ আগে পাঠায়নি।"
          },
          {
            "en": "Ibn Kathir reads it as a warning about dhikr: do not forget the remembrance of Allah, lest He make you forget to work for your own good, for the recompense is of the same kind as the deed. Al-Qurtubi gathers other readings. Ibn 'Isa held that He made them forget themselves through punishment, so that none reminded another; Sahl ibn 'Abd Allah, that they forgot Allah at the moment of sin, so He made them forget themselves at the moment of repentance. As-Sa'di says they chased their own desires and came back with the loss of both abodes.",
            "bn": "ইবন কাসীর একে পড়েন জিকিরের ব্যাপারে সতর্কবার্তা হিসেবে: আল্লাহর জিকির ভুলে যেয়ো না, নইলে তিনি তোমাকে ভুলিয়ে দেবেন নিজের কল্যাণের জন্য কাজ করার কথা। কারণ প্রতিদান আমলেরই জাতের হয়। কুরতুবী আরও কয়েকটি ব্যাখ্যা একসঙ্গে আনেন। ইবন ঈসার মতে আযাবের মাধ্যমে তিনি তাদের আত্মভোলা করেছেন, ফলে কেউ কাউকে মনে করিয়ে দেয় না। সাহল ইবন আবদুল্লাহর মতে, গুনাহের মুহূর্তে তারা আল্লাহকে ভুলেছিল, তাই তওবার মুহূর্তে তিনি তাদের নিজেদের কথা ভুলিয়ে দিলেন। সা'দী বলেন, তারা নিজেদের খেয়ালখুশির পেছনে ছুটেছিল, আর ফিরে এসেছে দুই জাহানের ক্ষতি নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Going Out of Obedience",
          "bn": "আনুগত্যের সীমা পেরিয়ে"
        },
        "p": [
          {
            "en": "Ula'ika humu-l-fasiqun, those are the defiantly disobedient. Al-Qurtubi gives the root: fisq is going out. At-Tabari: those who go out from obedience to Allah into disobedience to Him. Al-Qurtubi also records Ibn Jubayr's gloss, the disobedient, and Ibn Zayd's, the liars. Ibn Kathir adds where it ends: they perish on the Day of Resurrection and lose on their return, and he links 63:9, where whoever lets wealth and children divert him from the remembrance of Allah is among the losers.",
            "bn": "উলাইকা হুমুল ফাসিকূন, এরাই ফাসিক। কুরতুবী শব্দের মূলটা জানিয়ে দেন: ফিসক মানে বেরিয়ে যাওয়া। তাবারীর ব্যাখ্যায় ফাসিক তারা, যারা আল্লাহর আনুগত্য থেকে বেরিয়ে তাঁর নাফরমানিতে চলে যায়। কুরতুবী ইবন জুবায়রের ব্যাখ্যাও আনেন, নাফরমান, আর ইবন যায়দের ব্যাখ্যা, মিথ্যাবাদী। এর পরিণতি কী, ইবন কাসীর তা বলে দেন: কিয়ামতের দিন তারা ধ্বংস হবে, ফিরে যাওয়ার দিন হবে ক্ষতিগ্রস্ত। সঙ্গে তিনি জুড়ে দেন ৬৩:৯ আয়াত, যেখানে সম্পদ আর সন্তান যাকে আল্লাহর জিকির থেকে ভুলিয়ে রাখে, সে-ই ক্ষতিগ্রস্তদের একজন।"
          },
          {
            "en": "The verse describes a kind of person, and neither it nor the commentators fetched here attach the description to any group alive today. It describes what it describes and licenses nothing against any living person or community. Its form is a prohibition addressed to the believers themselves, do not be like them, so the only person it asks the reader to examine is the reader.",
            "bn": "আয়াতটি এক ধরনের মানুষের বর্ণনা দেয়। আয়াত নিজে কিংবা এখানে পড়া তাফসীরগুলো এই বর্ণনা আজকের কোনো দলের গায়ে লাগায় না। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। আজ বেঁচে থাকা কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি সে দেয় না। আয়াতের ভঙ্গিটাও লক্ষ করার মতো: এটি মুমিনদেরই উদ্দেশে এক নিষেধ, তাদের মতো হয়ো না। তাই পাঠককে সে কেবল একজন মানুষকেই যাচাই করতে বলে, আর সে মানুষটি পাঠক নিজে।"
          }
        ]
      },
      {
        "h": {
          "en": "From the Ledger to the Names",
          "bn": "নিজের খাতা থেকে তাঁর নামে"
        },
        "p": [
          {
            "en": "59:20 declares the people of the Fire and the people of Paradise not equal, and Ibn Kathir explains that the people of Paradise are the winners because they earn safety from the punishment. 59:21 pictures this Qur'an sent down on a mountain, humbled and splitting from fear of Allah. 59:22 to 59:24 close with the names of Allah. And 59:2, near the start, told the people of insight to take heed; here the heed turns to the reader's own ledger.",
            "bn": "৫৯:২০ ঘোষণা করে, জাহান্নামবাসী আর জান্নাতবাসী সমান নয়। ইবন কাসীর ব্যাখ্যা করেন, জান্নাতবাসীরাই সফল, কারণ তারাই আযাব থেকে নিরাপত্তা লাভ করে। ৫৯:২১ ছবি আঁকে, এ কুরআন পাহাড়ের উপর নাজিল হলে আল্লাহর ভয়ে তা বিনীত হয়ে ফেটে যেত। ৫৯:২২ থেকে ৫৯:২৪ সূরাটি শেষ করে আল্লাহর নামগুলো দিয়ে। আর সূরার শুরুর দিকে ৫৯:২ দৃষ্টিসম্পন্ন মানুষদের শিক্ষা নিতে বলেছিল। এখানে এসে সেই শিক্ষা গিয়ে দাঁড়ায় প্রত্যেকের নিজের খাতায়।"
          }
        ]
      }
    ]
  },
  "59:21": {
    "sections": [
      {
        "h": {
          "en": "Sent Down on a Mountain",
          "bn": "পাহাড়ের উপর নাযিল হলে"
        },
        "p": [
          {
            "en": "Law anzalna hadha-l-qur'ana 'ala jabalin: had We sent this Qur'an down upon a mountain. Ibn Kathir opens by naming what the verse is for. Allah, he says, is magnifying the matter of the Qur'an and making plain how high its rank is, and that hearts ought to humble themselves before it and split apart on hearing it, because of the promise and the firm threat it carries. The condition never came true. Its weight falls on whoever did receive the Book.",
            "bn": "লাও আনযালনা হাযাল কুরআনা আলা জাবালিন: আমি যদি এই কুরআন কোনো পাহাড়ের উপর নাযিল করতাম। ইবন কাসীর শুরুতেই বলে দেন আয়াতটি কেন এসেছে। তাঁর ভাষায়, আল্লাহ এখানে কুরআনের মর্যাদা বড় করে দেখাচ্ছেন, বুঝিয়ে দিচ্ছেন এর স্থান কত উঁচু। অন্তরের উচিত এর সামনে বিনীত হওয়া, শুনে ফেটে পড়া, কারণ এতে আছে প্রতিশ্রুতি আর অটল সতর্কবাণী। শর্তটা কখনো ঘটেনি। এর ভার এসে পড়ে তার উপর, যে সত্যিই কিতাবটা হাতে পেয়েছে।"
          },
          {
            "en": "The verse sits in the surah's closing run. Just before it, 59:18 tells believers to look at what each soul has sent ahead for tomorrow, 59:19 warns against being like those who forgot Allah and so were made to forget themselves, and 59:20 says the people of the Fire and the people of the Garden are not equal. Just after it, 59:22 to 59:24 set out Allah's names. None of the commentaries fetched for this verse reports an occasion of revelation for it.",
            "bn": "আয়াতটি সূরার শেষ অংশে। ঠিক আগে ৫৯:১৮ মু'মিনদের বলে, প্রত্যেকে দেখুক আগামীকালের জন্য কী পাঠিয়েছে। ৫৯:১৯ সাবধান করে, তাদের মতো হয়ো না যারা আল্লাহকে ভুলে গেছে, ফলে তিনি তাদের নিজেদেরকেই ভুলিয়ে দিয়েছেন। ৫৯:২০ বলে, জাহান্নামী আর জান্নাতী সমান নয়। ঠিক পরে ৫৯:২২ থেকে ৫৯:২৪ আয়াতে আসে আল্লাহর নামসমূহ। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিতে নাযিলের প্রেক্ষাপট নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Lowered, Then Cracked Open",
          "bn": "নত হওয়া, তারপর ফেটে যাওয়া"
        },
        "p": [
          {
            "en": "La-ra'aytahu khashi'an mutasaddi'an: you would have seen it humbled, splitting apart. Al-Qurtubi defines each word: al-khashi' is the lowly, the abased, and al-mutasaddi' is what has cracked open. At-Tabari glosses khashi' as mutadhallil, making itself low. The Muyassar has submissive, abased and splitting, and al-Baghawi strings three verbs together: it would be humbled, cleft and split. Across these glosses the first word names an inward lowering and the second an outward breaking, and the mountain does both.",
            "bn": "লারাআইতাহু খাশিআন মুতাসাদ্দিআন: তুমি তাকে দেখতে বিনীত, ফেটে চৌচির। কুরতুবী শব্দ দুটির অর্থ আলাদা করে বলেন। খাশি' মানে হীন, নত। মুতাসাদ্দি' মানে যা ফেটে গেছে। তাবারী খাশি'-র অর্থ করেন মুতাযাল্লিল, অর্থাৎ যে নিজেকে নিচু করে। মুয়াসসার বলে অনুগত, নত ও বিদীর্ণ। বাগাভী পরপর তিনটি ক্রিয়া বসান: বিনীত হতো, চিরে যেত, ফেটে যেত। এসব ব্যাখ্যায় প্রথম শব্দটি ভেতরের নত হওয়া, দ্বিতীয়টি বাইরের ভেঙে পড়া। পাহাড় দুটোই করে।"
          },
          {
            "en": "Al-Qurtubi also records, with the word qila, it is said, a second reading of each word. Khashi' would mean humbled before Allah by the obedience He charged it with, and mutasaddi' would mean splitting from fear of Allah lest it disobey Him and He punish it. At-Tabari gives a related motive in his own voice: the mountain splits out of wariness that it might fail to render the right of Allah owed upon it in honouring the Qur'an. In both, the mountain fears falling short of a trust.",
            "bn": "কুরতুবী 'কীলা', অর্থাৎ 'বলা হয়' শব্দ দিয়ে প্রতিটি শব্দের আরেকটি ব্যাখ্যাও আনেন। সে ব্যাখ্যায় খাশি' মানে আল্লাহ তাকে যে আনুগত্যের দায়িত্ব দিয়েছেন, তার কারণে তাঁর সামনে বিনীত। আর মুতাসাদ্দি' মানে আল্লাহর ভয়ে ফেটে যাওয়া, পাছে সে তাঁর নাফরমানি করে আর তিনি তাকে শাস্তি দেন। তাবারী নিজের ভাষায় কাছাকাছি একটি কারণ বলেন: কুরআনকে সম্মান করার যে হক আল্লাহ তার উপর ফরয করেছেন, তা আদায় করতে না পারার আশঙ্কায় পাহাড় ফেটে যায়। দুই ব্যাখ্যাতেই পাহাড়ের ভয় আমানতে ত্রুটি হওয়ার ভয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Hardness Made the Yardstick",
          "bn": "কাঠিন্যই যেখানে মাপকাঠি"
        },
        "p": [
          {
            "en": "Ibn Kathir draws the argument out step by step. If the mountain, in its coarseness and hardness, had understood this Qur'an and pondered what is in it, it would have humbled itself and split from fear of Allah. How then, he asks, can it befit you, O mankind, that your hearts do not soften, humble themselves and split from awe of Allah, when you have understood His command and pondered His Book? That, he says, is why the verse closes on the parables set forth for people.",
            "bn": "ইবন কাসীর যুক্তিটা ধাপে ধাপে খুলে দেখান। পাহাড় তার সব রুক্ষতা আর কাঠিন্য নিয়েও যদি এই কুরআন বুঝত, এর ভেতরের কথা নিয়ে ভাবত, তবে আল্লাহর ভয়ে বিনীত হতো, ফেটে যেত। তাহলে হে মানুষ, তিনি প্রশ্ন করেন, তোমাদের অন্তর নরম হবে না, বিনীত হবে না, আল্লাহর ভয়ে ফেটে পড়বে না, এ কী করে তোমাদের মানায়? অথচ তোমরা তো আল্লাহর আদেশ বুঝেছ, তাঁর কিতাব নিয়ে ভেবেছ। তাঁর মতে এ কারণেই আয়াতটি শেষ হয়েছে মানুষের জন্য দেওয়া দৃষ্টান্তের কথা বলে।"
          },
          {
            "en": "The other commentators keep that hardness in view. At-Tabari calls the mountain simply stone and adds to its splitting the words 'for all its hardness'. The Muyassar lists its strength, toughness and bulk. Al-Qurtubi and al-Baghawi both speak of its salabah and razanah, hardness and heavy steadiness. The less a thing gives way, the more its giving way would say.",
            "bn": "অন্য তাফসীরকারেরাও এই কাঠিন্যের কথা মনে রাখেন। তাবারী পাহাড়কে বলেন নিছক পাথর, আর ফেটে যাওয়ার সঙ্গে জুড়ে দেন 'তার কাঠিন্য সত্ত্বেও' কথাটি। মুয়াসসার গুনিয়ে বলে এর শক্তি, দৃঢ়তা আর বিশাল আকারের কথা। কুরতুবী ও বাগাভী দুজনেই বলেন এর সালাবা ও রাযানার কথা, অর্থাৎ কাঠিন্য আর ভারী স্থিরতা। যে জিনিস যত কম নড়ে, তার নুয়ে পড়া তত বেশি কিছু বলে দেয়।"
          },
          {
            "en": "As-Sa'di turns the comparison onto the listeners. Once Allah has made plain His commands and prohibitions, people are bound to hasten to what He calls them to, even if their hearts were as hard as the firmly anchored mountains. The mountain would yield, he says, because of the perfection of the Qur'an's effect on hearts: its admonitions are the greatest of all, and its commands carry wisdom and benefit, are easy on souls, free of strain and contradiction, and fit for every time, place and person.",
            "bn": "সা'দী তুলনাটা ঘুরিয়ে দেন শ্রোতাদের দিকে। আল্লাহ তাঁর আদেশ-নিষেধ স্পষ্ট করে দেওয়ার পর মানুষের কর্তব্য, তিনি যেদিকে ডাকেন সেদিকে ছুটে যাওয়া, অন্তর যদি মজবুত গেড়ে বসা পাহাড়ের মতো কঠিনও হয়। তাঁর মতে পাহাড় নুয়ে পড়ত, কারণ অন্তরে কুরআনের প্রভাব পরিপূর্ণ। এর উপদেশ সব উপদেশের সেরা। এর আদেশ-নিষেধে আছে হিকমত আর কল্যাণ, মনের জন্য তা সহজ, কৃত্রিম কষ্ট নেই, পরস্পরবিরোধিতা নেই, সব যুগে সব জায়গায় সবার জন্য মানানসই।"
          }
        ]
      },
      {
        "h": {
          "en": "Bearing What It Was Given",
          "bn": "যে ভার তাকে দেওয়া হলো"
        },
        "p": [
          {
            "en": "At-Tabari and Ibn Kathir both carry a report from Ibn 'Abbas, through the chain Ibn Kathir names as al-'Awfi's. Had I sent this Qur'an down upon a mountain, he explains, making it bear it, it would have split and humbled itself from its weight and from fear of Allah. So Allah commanded people, when the Qur'an came down to them, to take it with intense fear and with takhashshu', making oneself humble. Ibn Kathir adds that Qatada and Ibn Jarir, that is at-Tabari, said the same.",
            "bn": "তাবারী ও ইবন কাসীর দুজনেই ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন। ইবন কাসীর এর সূত্র বলেন আউফীর মাধ্যমে। ইবন আব্বাস (রাঃ) ব্যাখ্যা করেন: আমি যদি এই কুরআন কোনো পাহাড়ের উপর নাযিল করতাম, তাকে এর ভার বইতে দিতাম, তবে তা এর ভারে আর আল্লাহর ভয়ে বিনীত হতো, ফেটে যেত। তাই আল্লাহ মানুষকে আদেশ দিয়েছেন, তাদের কাছে কুরআন এলে তারা যেন তা গ্রহণ করে গভীর ভয় আর তাখাশশু' নিয়ে, অর্থাৎ নিজেকে সচেষ্টভাবে বিনীত করে। ইবন কাসীর যোগ করেন, কাতাদা ও ইবন জারীর, মানে তাবারী, একই কথা বলেছেন।"
          },
          {
            "en": "At-Tabari also reports Qatada in sharper words. Allah, Qatada said, excused the deaf mountain and did not excuse the wretched son of Adam; and he asked whether anyone had ever seen a man whose ribs split apart from fear of Allah. Al-Qurtubi writes that the verse urges contemplation of the Qur'an's admonitions and shows there is no excuse for abandoning reflection. The mountain has an excuse; the human has none.",
            "bn": "তাবারী কাতাদার আরও তীক্ষ্ণ একটি কথাও আনেন। কাতাদা বলেন, আল্লাহ বধির পাহাড়কে অপারগ ধরে নিয়েছেন, কিন্তু হতভাগা আদমসন্তানকে ছাড় দেননি। তারপর তিনি জিজ্ঞেস করেন, আল্লাহর ভয়ে কারও পাঁজর ফেটে গেছে, এমন কাউকে কি তোমরা কখনো দেখেছ? কুরতুবী লেখেন, আয়াতটি কুরআনের উপদেশ নিয়ে গভীরভাবে ভাবতে উৎসাহ দেয়, আর দেখিয়ে দেয় যে চিন্তা-ভাবনা ছেড়ে দেওয়ার কোনো অজুহাত নেই। পাহাড়ের অজুহাত আছে, মানুষের নেই।"
          },
          {
            "en": "At-Tabari then sets the human beside the stone. The Qur'an, he says, has been sent down upon the son of Adam, who holds its right lightly and turns away from the lessons and reminders in it as if he had not heard them, as if there were deafness in his ears. Al-Baghawi has nearly the same sentence but names the man who turns away as the disbeliever, and says the verse describes him with hardness of heart. At-Tabari's wording keeps to the son of Adam in general.",
            "bn": "এরপর তাবারী মানুষকে পাথরের পাশে দাঁড় করান। তিনি বলেন, কুরআন তো নাযিল হয়েছে আদমসন্তানের উপর। অথচ সে এর হককে হালকা করে দেখে, এর শিক্ষা আর উপদেশ থেকে মুখ ফিরিয়ে নেয়, যেন সে কিছুই শোনেনি, যেন তার কানে বধিরতা। বাগাভীর বাক্য প্রায় হুবহু এক। তবে মুখ ফিরিয়ে নেওয়া লোকটিকে তিনি বলেন কাফির, আর বলেন আয়াতটি তাকে অন্তরের কঠোরতা দিয়ে চিহ্নিত করছে। তাবারীর ভাষা সাধারণভাবে আদমসন্তানের কথাই বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "If Stone Could Understand",
          "bn": "পাথর যদি বুঝত"
        },
        "p": [
          {
            "en": "Each commentator supplies what the verse leaves unsaid: a mountain does not grasp speech. Al-Qurtubi's own reading is that if the mountains were addressed with this Qur'an, with intellect built into them, they would yield to its admonitions. Al-Baghawi, with qila, says that if discernment were placed in the mountain and the Qur'an sent down upon it, it would humble itself and split. Ibn Kathir and the Muyassar both use the verb fahima: if it understood what the Qur'an holds of promise and threat.",
            "bn": "এখানে প্রত্যেক তাফসীরকারকে এমন একটা কথা জুড়তে হয়, যা আয়াত মুখে বলেনি: পাহাড় তো কথা বোঝে না। কুরতুবীর নিজের ব্যাখ্যা হলো, পাহাড়ের ভেতর বুদ্ধি দিয়ে যদি তাকে এই কুরআন দিয়ে সম্বোধন করা হতো, তবে সে এর উপদেশের কাছে মাথা নোয়াত। বাগাভী 'কীলা' বলে আনেন: পাহাড়ে যদি বিচারবোধ দেওয়া হতো আর তার উপর কুরআন নাযিল হতো, তবে সে বিনীত হতো, ফেটে যেত। ইবন কাসীর ও মুয়াসসার দুজনেই ব্যবহার করেন 'ফাহিমা' ক্রিয়া: কুরআনে যে প্রতিশ্রুতি আর সতর্কবাণী আছে, পাহাড় যদি তা বুঝত।"
          },
          {
            "en": "Ma'arif al-Qur'an names the question outright. It calls the verse a parable and, it would appear, a hypothetical example: if mountains had sense. It then reports, citing Mazhari, that some scholars hold that reason and revelation both testify that everything in nature, mountain or tree, has sense and perception, so the example is a stark reality. Ma'arif closes on 'Allah knows best'. Al-Qurtubi also records, with qila, that the verse is a parable aimed at the disbelievers. The question stays where they leave it.",
            "bn": "মাআরিফুল কুরআন প্রশ্নটা সরাসরি তোলে। প্রথমে বলে, এটি একটি দৃষ্টান্ত, আর দেখে মনে হয় কাল্পনিক উদাহরণ, অর্থাৎ পাহাড়ের যদি বোধ থাকত। তারপর মাযহারীর বরাতে জানায়, কিছু আলেমের মতে বিবেক ও ওহি দুটোই সাক্ষ্য দেয় যে প্রকৃতির সবকিছুর, পাহাড় হোক বা গাছ, বোধ ও অনুভূতি আছে। সে হিসেবে উদাহরণটি একেবারে বাস্তব। মাআরিফ শেষ করে 'আল্লাহই ভালো জানেন' বলে। কুরতুবীও 'কীলা' দিয়ে আনেন যে আয়াতটি কাফিরদের উদ্দেশে দেওয়া একটি দৃষ্টান্ত। প্রশ্নটা সেখানেই থাকল, যেখানে তাঁরা রেখে গেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Hearings of the Address",
          "bn": "সম্বোধনের তিন রকম পাঠ"
        },
        "p": [
          {
            "en": "La-ra'aytahu: you would have seen it. At-Tabari hears the 'you' as the Prophet ﷺ: you would have seen it, O Muhammad. Al-Qurtubi gives three hearings, the first in his own voice and the others as reports. In the first, the address is to people at large: the mountain would have humbled itself at the Qur'an's promise and split at its threat, while you, overpowered by its inimitability, neither long for its promise nor dread its threat.",
            "bn": "লারাআইতাহু: তুমি তাকে দেখতে। তাবারী এই 'তুমি'-কে ধরেন নবী ﷺ হিসেবে: হে মুহাম্মাদ, তুমি তাকে দেখতে। কুরতুবী তিনটি পাঠ দেন। প্রথমটি তাঁর নিজের কথা, বাকি দুটি 'বলা হয়' বলে আনা। প্রথম পাঠে সম্বোধন সব মানুষের প্রতি। পাহাড় কুরআনের প্রতিশ্রুতিতে বিনীত হতো, এর সতর্কবাণীতে ফেটে যেত। অথচ তোমরা, যারা এর অলৌকিকতার সামনে হার মেনেছ, তারা না এর প্রতিশ্রুতির প্রতি আগ্রহী, না এর সতর্কবাণীতে ভীত।"
          },
          {
            "en": "In the second, the address is to the Prophet ﷺ alone. Had We sent this Qur'an down on a mountain, O Muhammad, it would not have held firm and would have split; yet We sent it down on you and made you firm for it. Read this way, al-Qurtubi says, the verse is a favour: Allah made him firm for what mountains cannot bear. The hard image becomes, for its first recipient, a mark of honour.",
            "bn": "দ্বিতীয় পাঠে সম্বোধন শুধু নবী ﷺ-এর প্রতি। হে মুহাম্মাদ, আমি যদি এই কুরআন পাহাড়ের উপর নাযিল করতাম, সে স্থির থাকতে পারত না, ফেটে যেত। অথচ আমি তা তোমার উপর নাযিল করেছি এবং এর জন্য তোমাকে অবিচল রেখেছি। কুরতুবী বলেন, এভাবে পড়লে আয়াতটি তাঁর প্রতি এক অনুগ্রহ: যে ভারে পাহাড় স্থির থাকে না, সেই ভারে আল্লাহ তাঁকে অবিচল রেখেছেন। যিনি প্রথম এ কিতাব গ্রহণ করেছেন, তাঁর জন্য কঠিন ছবিটাই হয়ে যায় সম্মানের চিহ্ন।"
          },
          {
            "en": "In the third, the address is to the community. Had Allah warned the mountains with this Qur'an, they would have split from fear of Him, and the human being is less in strength but greater in steadiness. So he fulfils its right if he obeys and is able to reject it if he disobeys, because he is promised reward and held back by punishment. Here the human is not weaker than the mountain; he is answerable. Al-Qurtubi does not rule among the three.",
            "bn": "তৃতীয় পাঠে সম্বোধন উম্মতের প্রতি। আল্লাহ যদি এই কুরআন দিয়ে পাহাড়কে সতর্ক করতেন, তবে তারা তাঁর ভয়ে ফেটে যেত। মানুষের শক্তি কম, কিন্তু তার স্থিরতা বেশি। তাই আনুগত্য করলে সে এর হক আদায় করে, আর নাফরমানি করলে তা প্রত্যাখ্যান করার সামর্থ্যও তার আছে। কারণ তাকে সওয়াবের প্রতিশ্রুতি দেওয়া হয়েছে, শাস্তির ভয় দিয়ে ফেরানো হয়েছে। এই পাঠে মানুষ পাহাড়ের চেয়ে দুর্বল নয়, বরং জবাবদিহির আওতায়। তিনটির মধ্যে কুরতুবী কোনোটিকে বেছে নেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Palm Trunk That Moaned",
          "bn": "খেজুর কাণ্ডের কান্না"
        },
        "p": [
          {
            "en": "Ibn Kathir brings in a report he calls mutawatir, mass-transmitted, as a comparison and not as the verse's occasion. The Messenger of Allah ﷺ used to preach beside a palm trunk in the mosque; when a pulpit was made and he passed the trunk, it moaned like a child being hushed, because of the remembrance and revelation it used to hear beside it. Ibn Kathir names no collection; the wording below is al-Bukhari's.",
            "bn": "ইবন কাসীর এখানে একটি বর্ণনা আনেন, যাকে তিনি বলেন মুতাওয়াতির, অর্থাৎ বহু সূত্রে বর্ণিত। তিনি এটি আনেন তুলনা হিসেবে, আয়াতের নাযিলের প্রেক্ষাপট হিসেবে নয়। রাসূলুল্লাহ ﷺ মসজিদে খেজুরগাছের একটি কাণ্ডের পাশে দাঁড়িয়ে খুতবা দিতেন। মিম্বার বানানো হলে তিনি কাণ্ডটি পেরিয়ে গেলেন, আর কাণ্ডটি গোঙাতে লাগল, যেমন করে শিশু থামানোর সময় ফোঁপায়। কারণ এর পাশে সে যিকর আর ওহি শুনত। ইবন কাসীর কোনো হাদীসগ্রন্থের নাম বলেন না, নিচের ভাষ্যটি বুখারীর।"
          },
          {
            "en": "Jabir ibn 'Abdullah narrates, in Sahih al-Bukhari 3584: 'The Prophet ﷺ used to stand by a tree or a date-palm on Friday. Then an Ansari woman or man said, \"O Allah's Messenger! Shall we make a pulpit for you?\" He replied, \"If you wish.\" So they made a pulpit for him and when it was Friday, he proceeded towards the pulpit. The date-palm cried like a child! The Prophet ﷺ descended and embraced it while it continued moaning like a child being quietened. The Prophet ﷺ said, \"It was crying for what it used to hear of religious knowledge given near to it.\"'",
            "bn": "সহীহ বুখারী ৩৫৮৪-তে জাবির ইবন আবদুল্লাহ (রাঃ) বর্ণনা করেন: 'নবী ﷺ জুমুআর দিন একটি গাছ বা খেজুরগাছের পাশে দাঁড়াতেন। তখন আনসারের এক নারী, কিংবা এক পুরুষ, বললেন: হে আল্লাহর রাসূল, আমরা কি আপনার জন্য একটি মিম্বার বানিয়ে দেব? তিনি বললেন: তোমরা চাইলে। তারা তাঁর জন্য মিম্বার বানাল। জুমুআর দিন এলে তাঁকে মিম্বারের দিকে এগিয়ে নেওয়া হলো। তখন খেজুরগাছটি শিশুর মতো চিৎকার করে উঠল। নবী ﷺ নেমে এসে সেটিকে বুকে জড়িয়ে ধরলেন, আর সেটি তখনো ফোঁপাচ্ছিল, যেমন করে শিশুকে শান্ত করার সময় শিশু ফোঁপায়। নবী ﷺ বললেন: এর কাছে যে যিকর শোনা যেত, তার জন্য এটি কাঁদছিল।'"
          },
          {
            "en": "The report is in al-Bukhari's Sahih, and Ibn Kathir calls it mutawatir. He adds that in some narrations al-Hasan al-Basri said after it: you are more entitled to long for the Messenger of Allah ﷺ than the trunk. Then he returns to the verse: if solid mountains, had they heard Allah's speech and understood it, would humble themselves and split, what of you, who have heard and understood?",
            "bn": "বর্ণনাটি বুখারীর সহীহ গ্রন্থে আছে, আর ইবন কাসীর একে মুতাওয়াতির বলেন। তিনি যোগ করেন, কিছু বর্ণনায় হাসান বসরী এ ঘটনা বলার পর বলতেন: কাণ্ডটির চেয়ে তোমরাই রাসূলুল্লাহ ﷺ-এর জন্য ব্যাকুল হওয়ার বেশি হকদার। তারপর তিনি আয়াতে ফেরেন: নিরেট পাহাড় যদি আল্লাহর কালাম শুনে বুঝত, তবে বিনীত হতো, ফেটে যেত। তাহলে তোমাদের কী হলো, যারা শুনেছ এবং বুঝেছ?"
          },
          {
            "en": "Ibn Kathir then sets two verses beside 59:21. 13:31 opens with the same law: if there were a Qur'an by which mountains were set moving, or the earth cut through, or the dead spoken to; which he explained earlier as: it would be this Qur'an. 2:74 tells a people their hearts hardened like stones or harder, then says some stones split so water comes out, and some fall down min khashyati-llah, the very phrase of our verse.",
            "bn": "এরপর ইবন কাসীর ৫৯:২১-এর পাশে দুটি আয়াত রাখেন। ১৩:৩১ শুরু হয় একই 'লাও' দিয়ে: যদি এমন কোনো কুরআন থাকত যা দিয়ে পাহাড় চালানো যেত, কিংবা মাটি ফাটানো যেত, কিংবা মৃতের সঙ্গে কথা বলানো যেত। এর অর্থ তিনি আগেই বলেছেন: তবে তা হতো এই কুরআনই। ২:৭৪ এক জাতিকে বলে, তোমাদের অন্তর পাথরের মতো, বরং তার চেয়েও কঠিন হয়ে গেছে। তারপর বলে, কিছু পাথর ফেটে পানি বের হয়, আর কিছু নিচে গড়িয়ে পড়ে 'মিন খাশইয়াতিল্লাহ', আল্লাহর ভয়ে। আমাদের আয়াতেও হুবহু এই কথাটিই আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Likenesses Struck for Thought",
          "bn": "চিন্তার জন্য দেওয়া উপমা"
        },
        "p": [
          {
            "en": "Wa tilka-l-amthalu nadribuha lin-nas: and these are the parables We set forth for people. At-Tabari glosses it as these things We liken for people: Allah is making known to them that the mountains, for all their hardness, are greater in honouring His right than they are. On la'allahum yatafakkarun he writes that Allah strikes these parables so that they reflect on them, then turn back to Him and yield to the truth. Reflection, on his reading, ends in return.",
            "bn": "ওয়া তিলকাল আমসালু নাদরিবুহা লিন্নাস: এসব দৃষ্টান্ত আমি মানুষের জন্য পেশ করি। তাবারী এর অর্থ করেন, এসব জিনিস দিয়ে আমি মানুষের জন্য তুলনা টানি। আল্লাহ তাদের জানিয়ে দিচ্ছেন, পাহাড় তার সব কাঠিন্য সত্ত্বেও আল্লাহর হককে তাদের চেয়ে বেশি সম্মান করে। লাআল্লাহুম ইয়াতাফাক্কারূন প্রসঙ্গে তিনি লেখেন, আল্লাহ এসব দৃষ্টান্ত দেন যাতে তারা এ নিয়ে ভাবে, তারপর তাঁর দিকে ফিরে আসে, সত্যের কাছে মাথা নত করে। তাঁর পাঠে চিন্তার শেষ গন্তব্য ফিরে আসা।"
          },
          {
            "en": "The Muyassar names the object of that thought as the power and greatness of Allah, and says the verse urges pondering the Qur'an, understanding its meanings and acting by it. As-Sa'di widens the parables to all that Allah makes plain in His Book, the lawful and the unlawful. Reflection, he says, opens the treasuries of knowledge, shows the paths of good and evil, urges noble character and restrains from base character; nothing benefits a servant more than reflecting on the Qur'an.",
            "bn": "মুয়াসসার বলে, ভাবনার বিষয় আল্লাহর কুদরত আর মহত্ত্ব, আর আয়াতটি কুরআন নিয়ে গভীরভাবে ভাবতে, এর অর্থ বুঝতে ও সে অনুযায়ী আমল করতে উৎসাহ দেয়। সা'দী দৃষ্টান্তের পরিধি আরও বাড়ান: আল্লাহ তাঁর কিতাবে যা কিছু স্পষ্ট করেছেন, হালাল-হারামসহ, সবই এর আওতায়। তাঁর মতে এই ভাবনা বান্দার সামনে জ্ঞানের ভান্ডার খুলে দেয়, ভালো-মন্দের পথ দেখায়, উত্তম চরিত্রে উৎসাহ দেয়, মন্দ চরিত্র থেকে ফেরায়। কুরআন নিয়ে চিন্তার চেয়ে বান্দার জন্য বেশি উপকারী কিছু নেই।"
          },
          {
            "en": "Taken together, the commentators leave a reader with a sequence rather than a demand for tears. Ibn 'Abbas's report says how the Book is to be received: with intense fear and with humility one works at. At-Tabari says what reflection is for: turning back and yielding. The Muyassar and as-Sa'di say where it leads: to understanding and to action. A reader who feels little can still begin where the verse ends, with thought: one passage, its meaning, and the plain question of what it asks of him today.",
            "bn": "সব মিলিয়ে তাফসীরকারেরা পাঠকের হাতে কান্নার দাবি নয়, বরং একটা ধারাবাহিক পথ তুলে দেন। ইবন আব্বাস (রাঃ)-এর বর্ণনা বলে দেয় কিতাবটা কীভাবে গ্রহণ করতে হবে: গভীর ভয় নিয়ে, আর চেষ্টা করে অর্জন করা বিনয় নিয়ে। তাবারী বলেন চিন্তা কীসের জন্য: ফিরে আসা আর মেনে নেওয়ার জন্য। মুয়াসসার ও সা'দী বলেন এর গন্তব্য: বোঝা আর আমল। যার অন্তরে তেমন সাড়া জাগে না, সেও শুরু করতে পারেন সেখান থেকে, যেখানে আয়াতটি শেষ হয়েছে, অর্থাৎ চিন্তা দিয়ে। একটি অংশ, তার অর্থ, আর সোজা একটি প্রশ্ন: আজ এটি আমার কাছে কী চায়?"
          }
        ]
      }
    ]
  },
  "59:22-24": {
    "sections": [
      {
        "h": {
          "en": "After the Splitting Mountain",
          "bn": "ফেটে যাওয়া পাহাড়ের পরে"
        },
        "p": [
          {
            "en": "Huwa-llahu-lladhi la ilaha illa hu: He is Allah, other than whom there is no deity. Three verses close Surah al-Hashr, and each of them opens with Huwa-llah, He is Allah. They come straight after 59:21, where the Qur'an, had it been sent down upon a mountain, would have left it humbled and split apart from fear of Allah. At-Tabari ties the two passages together in his first sentence: He from whose fear the mountain would split, O people, is al-ma'bud, the Worshipped, to whom alone worship and godhood are due.",
            "bn": "হুওয়াল্লাহুল্লাযী লা ইলাহা ইল্লা হু: তিনিই আল্লাহ, যিনি ছাড়া কোনো ইলাহ নেই। সূরা হাশর শেষ হয় তিনটি আয়াতে, আর তিনটিরই শুরু হুওয়াল্লাহ, তিনিই আল্লাহ, এই দুই শব্দে। এগুলো আসে ৫৯:২১-এর ঠিক পরে, যেখানে বলা হয়েছে, এ কুরআন পাহাড়ের উপর নাযিল হলে পাহাড়টি আল্লাহর ভয়ে বিনীত হয়ে ফেটে চৌচির হয়ে যেত। তাবারী প্রথম বাক্যেই দুটোকে জুড়ে দেন। হে মানুষ, যাঁর ভয়ে পাহাড় ফেটে যায়, তিনিই আল-মা'বূদ, সেই উপাস্য। ইবাদত আর উলূহিয়্যাত কেবল তাঁরই প্রাপ্য।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the placement the same way: having urged concern for the Hereafter, as 59:18 does, and having asserted the greatness of the Qur'an, the surah, it says, closes with a few of Allah's attributes of perfection. As-Sa'di opens by saying that these noble verses contain many of Allah's beautiful names and lofty attributes, great in standing and wondrous in proof.",
            "bn": "মাআরিফুল কুরআনও জায়গাটিকে একইভাবে পড়ে। সূরাটি আখিরাতের চিন্তায় তাগিদ দিয়েছে, যেমন ৫৯:১৮-এ, তারপর কুরআনের মাহাত্ম্য ঘোষণা করেছে। তার ভাষায়, এবার সূরাটি শেষ হয় আল্লাহর কয়েকটি পূর্ণতার গুণ দিয়ে। সা'দী শুরুতেই বলেন, এ মহান আয়াতগুলোতে আল্লাহর অনেক সুন্দর নাম আর সমুচ্চ গুণ একত্র হয়েছে, যেগুলোর মর্যাদা বিরাট আর প্রমাণ অপূর্ব।"
          }
        ]
      },
      {
        "h": {
          "en": "None Worshipped But He",
          "bn": "তিনি ছাড়া কোনো মাবুদ নেই"
        },
        "p": [
          {
            "en": "La ilaha illa hu, there is no deity but He, comes twice, in 59:22 and again in 59:23. Ibn Kathir reads it as Allah's report about Himself: there is no lord but Him and no god for existence besides Him, and everything worshipped instead of Him is false. The Muyassar glosses the name Allah as al-ma'bud bi-haqq, worshipped by right. At-Tabari, on 59:23, says: the Worshipped, for whom alone worship is fitting.",
            "bn": "লা ইলাহা ইল্লা হু, তিনি ছাড়া কোনো ইলাহ নেই: কথাটি দুবার এসেছে, ৫৯:২২-এ এবং আবার ৫৯:২৩-এ। ইবন কাসীর একে পড়েন নিজের সম্পর্কে আল্লাহর দেওয়া খবর হিসেবে। তিনি ছাড়া কোনো রব নেই, অস্তিত্বের আর কোনো ইলাহ নেই, আর তাঁকে বাদ দিয়ে যার ইবাদত হয়, সবই বাতিল। মুয়াসসার আল্লাহ নামের ব্যাখ্যা দেয় আল-মা'বূদ বিল-হক্ক দিয়ে, অর্থাৎ ন্যায্যভাবে যাঁর ইবাদত হয়। ৫৯:২৩-এ তাবারীর ভাষা: তিনিই মাবুদ, ইবাদত কেবল তাঁরই জন্য শোভা পায়।"
          },
          {
            "en": "As-Sa'di gives the reason inside the claim. He is al-ma'luh al-ma'bud, taken as god and worshipped, because of His immense perfection, His all-embracing goodness and His general governance of things. Every other god, he says, is false and deserves not an atom's weight of worship, being poor, powerless and deficient, owning nothing for itself or for anyone else. At-Tabari records from Jabir ibn Zayd that Allah's greatest name is Allah, with these two verses as his proof, and al-Qurtubi repeats the saying.",
            "bn": "সা'দী দাবির ভেতরেই কারণটা দেখিয়ে দেন। তিনিই আল-মা'লূহ আল-মা'বূদ, যাঁকে ইলাহ মানা হয় আর যাঁর ইবাদত করা হয়। কারণ তাঁর পূর্ণতা বিশাল, তাঁর অনুগ্রহ সবকিছু ঘিরে রেখেছে, আর সবকিছুর পরিচালনা তাঁরই হাতে। সা'দীর মতে, আর যত ইলাহ, সবই বাতিল, অণু পরিমাণ ইবাদতেরও যোগ্য নয়। কেননা সেগুলো অভাবী, অক্ষম, অপূর্ণ, নিজের বা অন্যের কোনো কিছুর মালিক নয়। তাবারী জাবির ইবন যায়দ থেকে বর্ণনা করেন, আল্লাহর ইসমে আজম হলো আল্লাহ, আর প্রমাণ হিসেবে তিনি এই দুই আয়াত পড়েছিলেন। কুরতুবীও কথাটি এনেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge and Mercy in One Breath",
          "bn": "এক নিঃশ্বাসে জ্ঞান ও রহমত"
        },
        "p": [
          {
            "en": "'Alimu-l-ghaybi wash-shahada: Knower of the unseen and the witnessed. Al-Qurtubi lists readings of the pair: the secret and the open, from Ibn Abbas; what has been and what will be; the Hereafter and this world, from Sahl; and what servants neither know nor have seen, against what they know and have seen, which is al-Baghawi's gloss too. Ibn Kathir widens it to every created thing, seen by us or hidden from us, great or small, down to the tiniest ants in the darkness.",
            "bn": "আলিমুল গাইবি ওয়াশ-শাহাদাহ: অদৃশ্য ও দৃশ্যের জ্ঞাতা। কুরতুবী এই জোড়ার কয়েকটি ব্যাখ্যা পাশাপাশি রাখেন। ইবন আব্বাস (রাঃ) বলেন: গোপন ও প্রকাশ্য। কারও মতে: যা ঘটে গেছে আর যা ঘটবে। সাহল বলেন: আখিরাত ও দুনিয়া। আরেক মতে গাইব হলো যা বান্দারা জানে না, চোখেও দেখেনি, আর শাহাদাহ হলো যা তারা জানে ও দেখেছে। বাগাভীর ব্যাখ্যাও এটাই। ইবন কাসীর একে ছড়িয়ে দেন সব সৃষ্টির উপর, যা আমরা দেখি আর যা চোখের আড়ালে। বড়-ছোট কিছুই তাঁর অজানা নয়, অন্ধকারে থাকা ক্ষুদ্র পিঁপড়াও না।"
          },
          {
            "en": "Then, in the same verse, huwa-r-Rahmanu-r-Rahim. At-Tabari: Rahman of this world and the next, Rahim to the people of faith in Him; the Muyassar agrees, giving the Rahman a mercy that embraces everything. Ibn Kathir gives the sense as mercy wide enough to include all creatures, Rahman and Rahim of both worlds, citing 7:156, My mercy embraces all things; as-Sa'di says it has reached every living thing. So at-Tabari and the Muyassar tie ar-Rahim to the believers, while Ibn Kathir lets both names span both worlds.",
            "bn": "তারপর একই আয়াতে: হুওয়ার রাহমানুর রাহীম। তাবারী বলেন, তিনি দুনিয়া ও আখিরাতের রহমান, আর তাঁর প্রতি ঈমান আনা লোকদের প্রতি রহীম। মুয়াসসারও একমত, আর রহমানের রহমতকে বলে সবকিছু ঘিরে থাকা রহমত। ইবন কাসীরের ব্যাখ্যায় তাঁর রহমত এত প্রশস্ত যে সব সৃষ্টিকে ঘিরে নেয়, তিনি দুই জগতেরই রহমান ও রহীম। সাথে আনেন ৭:১৫৬: আমার রহমত সবকিছু ঘিরে আছে। সা'দী বলেন, সে রহমত প্রতিটি প্রাণীর কাছে পৌঁছেছে। ফলে তাবারী ও মুয়াসসার রহীমকে মু'মিনদের সাথে বাঁধেন, আর ইবন কাসীর দুটি নামকেই দুই জগতে বিস্তৃত করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Sovereign and Utterly Pure",
          "bn": "বাদশাহ ও মহাপবিত্র"
        },
        "p": [
          {
            "en": "Al-Malik opens the run of names in 59:23. At-Tabari: the King with no king above Him, and nothing that is not beneath Him. Ibn Kathir and the Muyassar: Owner of all things, disposing of them without resistance or hindrance. As-Sa'di draws the consequence: the upper world and the lower, with all who live in them, are His possessions, poor and governed. The eight names follow with no 'and' between them, and the tafsirs take each in turn.",
            "bn": "৫৯:২৩-এ নামের সারি শুরু হয় আল-মালিক দিয়ে। তাবারী বলেন: তিনি এমন বাদশাহ, যাঁর উপরে কোনো বাদশাহ নেই, আর সবকিছুই তাঁর নিচে। ইবন কাসীর ও মুয়াসসার বলেন: তিনি সবকিছুর মালিক, কোনো বাধা বা প্রতিরোধ ছাড়াই সেগুলো পরিচালনা করেন। সা'দী এর ফল টেনে বের করেন: উপরের জগৎ আর নিচের জগৎ, সেখানকার সবাই তাঁর মালিকানাধীন, তাঁর মুখাপেক্ষী, তাঁরই পরিচালনায় চলে। আরবি আয়াতে আটটি নাম পরপর আসে, মাঝে কোনো 'ওয়া' বা 'এবং' নেই। তাফসীরকারেরাও একেকটি নাম আলাদা করে ধরেন।"
          },
          {
            "en": "Al-Quddus has three readings in Ibn Kathir: the Pure, from Wahb ibn Munabbih; the Blessed, from Mujahid and Qatada, which at-Tabari also gives through Qatada; and He whom the noble angels hallow, from Ibn Jurayj. Al-Qurtubi: free of every deficiency and pure of every defect, and al-Baghawi's wording is close. As-Sa'di says the name joins two things: declaring Allah free of every lack, and magnifying Him in His attributes and majesty.",
            "bn": "আল-কুদ্দুসের তিনটি ব্যাখ্যা ইবন কাসীরে পাওয়া যায়। ওয়াহব ইবন মুনাব্বিহ বলেন: পবিত্র। মুজাহিদ ও কাতাদা বলেন: বরকতময়, আর তাবারীও কাতাদার সূত্রে এটি এনেছেন। ইবন জুরাইজ বলেন: সম্মানিত ফেরেশতারা যাঁর পবিত্রতা ঘোষণা করে। কুরতুবীর সংজ্ঞা: সব অপূর্ণতা থেকে মুক্ত, সব দোষ থেকে পবিত্র। বাগাভীর ভাষাও কাছাকাছি। সা'দীর মতে নামটি দুটি কথা একসাথে বহন করে: আল্লাহকে সব ঘাটতি থেকে মুক্ত ঘোষণা করা, আর তাঁর গুণাবলি ও মহিমায় তাঁর বড়ত্ব বর্ণনা করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Safety Given, Truth Affirmed",
          "bn": "নিরাপত্তা দান, সত্যের সমর্থন"
        },
        "p": [
          {
            "en": "As-Salam runs two ways in the tafsirs. Ibn Kathir and al-Baghawi: free of every defect and shortcoming, Ibn Kathir adding, by His perfection in essence, attributes and acts. At-Tabari: He who keeps His creation safe from His wronging them. Al-Qurtubi, quoting Ibn al-'Arabi, gives three views: untouched by any fault; He who greets His servants with peace in Paradise, citing 36:58; and He from whose wrong creation is safe, al-Khattabi's view. The first, al-Qurtubi notes, makes it an attribute of His essence, the other two attributes of His acts.",
            "bn": "তাফসীরে আস-সালাম দুই দিকে যায়। ইবন কাসীর ও বাগাভী বলেন: সব দোষ আর ত্রুটি থেকে মুক্ত। ইবন কাসীর যোগ করেন, সত্তা, গুণাবলি ও কাজে তাঁর পূর্ণতার কারণে। তাবারীর ব্যাখ্যা: যিনি নিজের সৃষ্টিকে নিজের জুলুম থেকে নিরাপদ রাখেন। কুরতুবী ইবনুল আরাবীর উদ্ধৃতি দিয়ে তিনটি মত দেন। যাঁকে কোনো দোষ ছোঁয় না; যিনি জান্নাতে বান্দাদের সালাম দেন, যেমন ৩৬:৫৮-এ; আর যাঁর জুলুম থেকে সৃষ্টি নিরাপদ, যা খাত্তাবীর মত। কুরতুবীর মন্তব্য, প্রথম মতে এটি তাঁর সত্তার গুণ, বাকি দুই মতে তাঁর কাজের গুণ।"
          },
          {
            "en": "Al-Mu'min divides likewise. Ibn Abbas, through ad-Dahhak in Ibn Kathir: He secured His creation against His wronging them; in al-Baghawi he adds that He secured believers from His punishment, from aman, the opposite of fear, as in 106:4. Ma'arif al-Qur'an follows Ibn Abbas. Others read it as confirming: Qatada, He affirmed His word as true; Ibn Zayd, He confirmed His believing servants in their faith; ad-Dahhak, in at-Tabari, the Confirmer. As-Sa'di and the Muyassar: He confirms His messengers by clear signs. Mujahid, in al-Qurtubi: He declared His own oneness, as in 3:18.",
            "bn": "আল-মু'মিনও একইভাবে দুই ভাগে যায়। ইবন কাসীরে দাহহাকের সূত্রে ইবন আব্বাস (রাঃ) বলেন: তিনি সৃষ্টিকে নিরাপত্তা দিয়েছেন যে তাদের উপর জুলুম করবেন না। বাগাভীতে তাঁর কথায় এটুকুও আছে: যারা ঈমান এনেছে, তাদের তিনি আযাব থেকেও নিরাপদ করেছেন। শব্দটি 'আমান' থেকে, যা ভয়ের বিপরীত, যেমন ১০৬:৪-এ। মাআরিফুল কুরআনও ইবন আব্বাসকে অনুসরণ করে। অন্যরা পড়েন সত্যায়নের অর্থে। কাতাদা: তিনি নিজের কথাকে সত্য বলে ঘোষণা করেছেন। ইবন যায়দ: তিনি মু'মিন বান্দাদের ঈমানকে সত্য বলে স্বীকার করেছেন। তাবারীতে দাহহাক: সত্যায়নকারী। সা'দী ও মুয়াসসার: তিনি স্পষ্ট নিদর্শন দিয়ে রাসূলদের সত্যায়ন করেন। কুরতুবীতে মুজাহিদ: তিনি নিজেই নিজের একত্ব ঘোষণা করেছেন, যেমন ৩:১৮-এ।"
          }
        ]
      },
      {
        "h": {
          "en": "Witness Over Every Deed",
          "bn": "প্রতিটি আমলের সাক্ষী"
        },
        "p": [
          {
            "en": "Al-Muhaymin is where at-Tabari says outright that the interpreters differed. Some said the Witness: Ibn Abbas, Mujahid and Qatada, who adds that Allah sent down a Book and bore witness over it. Others said the Trustworthy: ad-Dahhak, and Ibn Abbas on another occasion. Others said the Confirmer: Ibn Zayd, reciting 5:48, where the Qur'an is muhayminan over the scriptures before it. At-Tabari says he gave the soundest of these views in Surah al-Ma'ida, and does not repeat it here.",
            "bn": "আল-মুহাইমিনে এসে তাবারী সরাসরি বলেন, ব্যাখ্যাকারেরা এখানে মতভেদ করেছেন। কেউ বলেছেন: শাহীদ, সাক্ষী। এ মত ইবন আব্বাস (রাঃ), মুজাহিদ ও কাতাদার। কাতাদা যোগ করেন, আল্লাহ কিতাব নাযিল করেছেন এবং তার উপর সাক্ষী থেকেছেন। কেউ বলেছেন: আমীন, বিশ্বস্ত। এ মত দাহহাকের, আর আরেকবার ইবন আব্বাসেরও। কেউ বলেছেন: মুসাদ্দিক, সত্যায়নকারী। এ মত ইবন যায়দের, যিনি ৫:৪৮ পড়ে শোনান, যেখানে কুরআন আগের কিতাবগুলোর উপর মুহাইমিন। তাবারী জানান, কোন মতটি সবচেয়ে সঠিক তা তিনি সূরা মায়িদায় বুঝিয়েছেন, এখানে আর পুনরাবৃত্তি করেননি।"
          },
          {
            "en": "Al-Baghawi widens the field. The Witness over His servants' deeds is the view of Ibn Abbas, Mujahid, Qatada, as-Suddi and Muqatil, from haymana, to watch over a thing. It is also said the word was originally mu'aymin, its hamza turned into ha', so that it means al-Mu'min. Al-Hasan: the Trustworthy. Al-Khalil: the guarding Watcher. Sa'id ibn al-Musayyab and ad-Dahhak: the Judge. Ibn Kaysan: a name of Allah in the scriptures, whose meaning Allah knows best. Ma'arif al-Qur'an renders it Guardian.",
            "bn": "বাগাভী আলোচনার পরিসর আরও বাড়ান। বান্দাদের আমলের সাক্ষী, এ মত ইবন আব্বাস, মুজাহিদ, কাতাদা, সুদ্দী ও মুকাতিলের। শব্দটি এসেছে 'হাইমানা' থেকে, অর্থাৎ কোনো কিছুর উপর নজর রাখা। আরেক মতে মূল শব্দ ছিল 'মুআইমিন', হামযা বদলে 'হা' হয়েছে, তাই অর্থ আল-মু'মিন। হাসান বলেন: বিশ্বস্ত। খলীল বলেন: নজরদার রক্ষক। সাঈদ ইবনুল মুসাইয়িব ও দাহহাক বলেন: বিচারক। ইবন কাইসানের মতে এটি আগের কিতাবগুলোতে আল্লাহর একটি নাম, এর অর্থ আল্লাহই ভালো জানেন। মাআরিফুল কুরআন অর্থ করে: অভিভাবক।"
          },
          {
            "en": "Al-'Aziz, at-Tabari reads after Qatada as severe in His retribution when He takes retribution from His enemies. Ibn Kathir: His might has overpowered everything, so that His majesty cannot be reached. As-Sa'di: He is neither overcome nor withstood, and everything has submitted to Him. Ibn Kathir then hangs the next two names on this: because of His might, greatness, power and grandeur, the verse continues, al-Jabbar al-Mutakabbir.",
            "bn": "পরের নাম আল-আযীয। তাবারী কাতাদার অনুসরণে একে পড়েন: শত্রুদের থেকে প্রতিশোধ নিলে তিনি প্রতিশোধে কঠোর। ইবন কাসীরের মতে: তাঁর পরাক্রম সবকিছুকে পরাভূত করেছে, ফলে তাঁর মহিমার নাগাল কেউ পায় না। সা'দীর মতে: কেউ তাঁকে পরাজিত বা প্রতিহত করতে পারে না, আর সবকিছু তাঁর কাছে নত। ইবন কাসীর পরের দুই নামকে এর সাথেই গাঁথেন। তাঁর পরাক্রম, মহত্ত্ব, প্রতাপ আর গৌরবের কারণেই আয়াত বলে চলে: আল-জাব্বার আল-মুতাকাব্বির।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Jabbar, Al-Mutakabbir",
          "bn": "আল-জাব্বার, আল-মুতাকাব্বির"
        },
        "p": [
          {
            "en": "Al-Jabbar draws the widest spread. Ibn Abbas, in al-Qurtubi and al-Baghawi: al-'Azim, the Mighty, Allah's jabarut being His greatness; al-Qurtubi compares a jabbara palm, grown beyond the reach of the hand. Others derive it from jabr, mending, as a broken bone is set: He enriches the poor and mends the broken, a sense as-Sa'di and Ma'arif al-Qur'an also give. At-Tabari: He sets right His creation's affairs. Qatada: He compelled His creation to whatever He wills, and al-Farra', as-Suddi and Muqatil read compulsion too.",
            "bn": "আল-জাব্বারে মতের বিস্তার সবচেয়ে বেশি। কুরতুবী ও বাগাভীতে ইবন আব্বাস (রাঃ) বলেন: আল-আযীম, মহান, আর আল্লাহর জাবারূত মানে তাঁর মহত্ত্ব। কুরতুবী তুলনা টানেন 'জাব্বারা' খেজুর গাছের সাথে, যা এত উঁচু যে হাত নাগাল পায় না। অন্যরা শব্দটি নেন 'জাবর' থেকে, অর্থাৎ জোড়া লাগানো। ভাঙা হাড় বসিয়ে দিলে যেমন জুড়ে যায়, তেমনি তিনি অভাবীকে অভাবমুক্ত করেন, ভাঙাকে জোড়া দেন। সা'দী ও মাআরিফুল কুরআনও এ অর্থ দেন। তাবারী বলেন: তিনি সৃষ্টির সব বিষয় ঠিক করে দেন। কাতাদা বলেন: তিনি সৃষ্টিকে নিজের ইচ্ছার উপর বাধ্য করেছেন। ফাররা, সুদ্দী ও মুকাতিলও বাধ্য করার অর্থই নেন।"
          },
          {
            "en": "Al-Mutakabbir, at-Tabari reports from Qatada, means exalted above every evil, and Ibn Kathir and al-Baghawi agree. Al-Qurtubi adds: great by His lordship, with nothing like Him; above whatever does not befit Him; the Most High; or simply al-Kabir, the Great. Kibriya', he says, is praise in Allah's attributes and blame in a creature's, and Ma'arif al-Qur'an agrees: perfection in Allah, a false claim in anyone else. As-Sa'di: grandeur and greatness are His, and He is far above every fault, injustice and oppression.",
            "bn": "আল-মুতাকাব্বির সম্পর্কে তাবারী কাতাদা থেকে বর্ণনা করেন: তিনি সব মন্দের ঊর্ধ্বে। ইবন কাসীর ও বাগাভীও তা-ই বলেন। কুরতুবী আরও কয়েকটি মত দেন: রুবূবিয়্যাতে মহান, তাঁর মতো কিছু নেই; তাঁর অযোগ্য সবকিছুর ঊর্ধ্বে; সর্বোচ্চ; কিংবা কেবল আল-কাবীর, মহান। তাঁর কথায়, কিবরিয়া আল্লাহর গুণে প্রশংসা, আর সৃষ্টির গুণে নিন্দা। মাআরিফুল কুরআনও তাই বলে: আল্লাহর বেলায় এটি পূর্ণতা, অন্য কারও বেলায় মিথ্যা দাবি। সা'দীর মতে: গৌরব ও মহত্ত্ব তাঁরই, আর তিনি সব দোষ, জুলুম ও অবিচার থেকে বহু ঊর্ধ্বে।"
          },
          {
            "en": "Ibn Kathir and al-Qurtubi both attach here, from the Sahih, a hadith in which Allah speaks, in differing wordings. Muslim has it (2620) from Abu Sa'id al-Khudri and Abu Hurayrah (RA): might and majesty are pictured as Allah's own garments, and whoever contends with Him over them is warned of punishment. Its wording is in the reflection on 10:78. The verse then closes: subhana-llahi 'amma yushrikun. At-Tabari: declaring Allah pure and clear of the associating of those who associate partners with Him. As-Sa'di: a general declaration that He is above all that they ascribe to Him.",
            "bn": "ইবন কাসীর ও কুরতুবী দুজনেই এখানে সহীহ থেকে একটি হাদীস যুক্ত করেন, যাতে আল্লাহর বাণী আছে, যদিও দুজনের শব্দ ভিন্ন। মুসলিম এটি এনেছেন (২৬২০) আবু সাঈদ খুদরী ও আবু হুরায়রা (রাঃ) থেকে। তাতে ইযযত আর কিবরিয়াকে দেখানো হয়েছে আল্লাহর নিজের পোশাক হিসেবে, আর এ নিয়ে যে তাঁর সাথে বিরোধে নামে, তাকে শাস্তির সতর্কবাণী দেওয়া হয়েছে। এর পুরো ভাষ্য আছে ১০:৭৮ আয়াতের আলোচনায়। তারপর আয়াত শেষ হয়: সুবহানাল্লাহি আম্মা ইউশরিকূন। তাবারী বলেন: মুশরিকদের শিরক থেকে আল্লাহকে পবিত্র ও মুক্ত ঘোষণা। সা'দী বলেন: শরীককারীরা তাঁর প্রতি যা কিছু আরোপ করে, তার সবকিছু থেকে এটি তাঁর সাধারণ পবিত্রতা ঘোষণা।"
          }
        ]
      },
      {
        "h": {
          "en": "Creating in Three Movements",
          "bn": "তিন ধাপে সৃষ্টি"
        },
        "p": [
          {
            "en": "59:24 turns to creation: al-Khaliq al-Bari' al-Musawwir. Ibn Kathir separates the three. Khalq is taqdir, measuring out; bar' is fary, carrying out what was measured and bringing it into existence, and not everyone who plans and arranges a thing is able to carry it out and bring it into being, except Allah. He cites a poet praising a man: you carry out what you have measured, while some people measure and then do not carry it out. Al-Qurtubi quotes the same line from Zuhayr. For al-Musawwir, Ibn Kathir cites 82:8, in whatever form He willed He assembled you.",
            "bn": "৫৯:২৪ ফেরে সৃষ্টির দিকে: আল-খালিক, আল-বারি, আল-মুসাওয়ির। ইবন কাসীর তিনটিকে আলাদা করেন। খালক মানে তাকদীর, পরিমাপ ঠিক করা। বার মানে ফারী, অর্থাৎ যা মাপা হয়েছে তা কার্যকর করে অস্তিত্বে আনা। তাঁর কথায়, যে-ই কোনো কিছুর পরিকল্পনা ও বিন্যাস করে, সে-ই তা কার্যকর করে অস্তিত্বে আনতে পারে না, আল্লাহ ছাড়া। এর সমর্থনে তিনি এক কবির চরণ আনেন, যেখানে কবি একজনের প্রশংসা করছেন: তুমি যা মাপো তা কার্যকরও করো, আর কিছু লোক মাপে কিন্তু কার্যকর করতে পারে না। কুরতুবীও যুহাইরের নামে একই চরণ আনেন। আল-মুসাওয়িরের জন্য ইবন কাসীর আনেন ৮২:৮: যে আকৃতিতে চেয়েছেন, সে আকৃতিতে তিনি তোমাকে গঠন করেছেন।"
          },
          {
            "en": "Al-Qurtubi insists on the order. Al-Khaliq here is He who measures out; al-Bari', He who originates and invents; al-Musawwir, He who forms the shapes and composes them in varied figures, so forming follows the other two. Some, he says, made khalq mean forming, and it is not so: measuring comes first, forming last, bringing forth between them. He illustrates with the womb, where a person is made a clinging clot, then a lump of flesh, then a form by which he is known. Al-Baghawi puts the sequence in a line: first khalq, then bar', then taswir.",
            "bn": "কুরতুবী ক্রমটির উপর জোর দেন। এখানে আল-খালিক মানে যিনি পরিমাপ ঠিক করেন, আল-বারি মানে যিনি সূচনা ও উদ্ভাবন করেন, আর আল-মুসাওয়ির মানে যিনি আকৃতি গড়েন, ভিন্ন ভিন্ন গড়নে সাজান। তাই আকৃতি দেওয়া আসে বাকি দুটির পরে। তিনি বলেন, কেউ কেউ খালককে আকৃতি দেওয়ার অর্থে নিয়েছেন, কিন্তু তা ঠিক নয়। পরিমাপ আগে, আকৃতি শেষে, আর অস্তিত্বে আনা মাঝখানে। উদাহরণ দেন মাতৃগর্ভ থেকে: মানুষ সেখানে প্রথমে আলাকা, তারপর মুদগা, তারপর এমন আকৃতি পায় যা দিয়ে তাকে চেনা যায়। বাগাভী এক লাইনে ক্রমটা বলেন: প্রথমে খালক, তারপর বার, তারপর তাসবীর।"
          }
        ]
      },
      {
        "h": {
          "en": "To Him Belong the Best Names",
          "bn": "সুন্দরতম নামসমূহ তাঁরই"
        },
        "p": [
          {
            "en": "Lahu-l-asma'u-l-husna: to Him belong the best names. At-Tabari says they are the very names Allah gave Himself in these two verses. As-Sa'di reads more widely: names beyond counting, which none but Allah can count or know, and each of them husna, an attribute of perfection with no lack in any respect. Part of their beauty, he says, is that Allah loves them, loves whoever loves them, and loves His servants to call on Him and ask by them. Ibn Kathir refers to his comment on 7:180 and attaches the hadith of the two Sahihs from Abu Hurayrah (RA).",
            "bn": "লাহুল আসমাউল হুসনা: সুন্দরতম নামসমূহ তাঁরই। তাবারী বলেন, এগুলো সেই নাম, যা দিয়ে আল্লাহ এই দুই আয়াতে নিজেকে অভিহিত করেছেন। সা'দী অর্থটা আরও প্রশস্ত করেন: নামগুলো অগণিত, আল্লাহ ছাড়া কেউ সেগুলো গুনে শেষ করতে বা জানতে পারে না। তবু প্রতিটিই হুসনা, অর্থাৎ পূর্ণতার গুণ, কোনো দিক থেকে কোনো ঘাটতি নেই। তাঁর কথায়, এগুলোর সৌন্দর্যের একটি দিক হলো, আল্লাহ এগুলো ভালোবাসেন, যে এগুলো ভালোবাসে তাকেও ভালোবাসেন, আর পছন্দ করেন বান্দারা এগুলো দিয়ে তাঁকে ডাকুক ও তাঁর কাছে চাক। ইবন কাসীর ৭:১৮০-এর আলোচনার দিকে ইশারা করেন এবং আবু হুরায়রা (রাঃ) থেকে দুই সহীহ গ্রন্থের হাদীসটি আনেন।"
          },
          {
            "en": "In al-Bukhari's wording (2736), the Messenger of Allah ﷺ said, in full: Allah has ninety-nine names, one hundred less one; whoever enumerates them will enter Paradise. Ibn Kathir notes that at-Tirmidhi's version adds a list of names, opening with those of these verses in their order; he gives no grading for the list here. Then yusabbihu lahu ma fis-samawati wal-ard: whatever is in the heavens and earth glorifies Him. Ibn Kathir pairs it with 17:44, and at-Tabari adds that all of it prostrates to Him, willingly and unwillingly. Ma'arif al-Qur'an allows the glorifying to be unspoken or real, though unheard.",
            "bn": "বুখারীর (২৭৩৬) শব্দে রাসূলুল্লাহ ﷺ বলেছেন, পুরো বর্ণনা: আল্লাহর নিরানব্বইটি নাম আছে, একটি কম একশো; যে এগুলো আয়ত্ত করবে সে জান্নাতে প্রবেশ করবে। ইবন কাসীর জানান, তিরমিযীর বর্ণনায় এর সাথে নামের একটি তালিকা আছে, যার শুরু এই আয়াতগুলোর নাম দিয়েই, একই ক্রমে। সে তালিকার মান তিনি এখানে উল্লেখ করেননি। তারপর ইউসাব্বিহু লাহু মা ফিস-সামাওয়াতি ওয়াল-আরদ: আসমান ও যমীনে যা আছে সবই তাঁর তাসবীহ করে। ইবন কাসীর একে মেলান ১৭:৪৪-এর সাথে। তাবারী যোগ করেন, সবকিছু তাঁকে সিজদাও করে, ইচ্ছায় বা অনিচ্ছায়। মাআরিফুল কুরআনের মতে এ তাসবীহ নীরব ভাষাতেও হতে পারে, আবার সত্যিকারের তাসবীহও হতে পারে, যা মানুষের কান শোনে না।"
          },
          {
            "en": "On reciting these verses, Ibn Kathir and al-Baghawi attach a report from Ma'qil ibn Yasar (RA). At-Tirmidhi's wording (2922), in full: Whoever says three times when he rises in the morning, I seek refuge with Allah, the All-Hearing, the All-Knowing, from Satan the accursed, and recites three verses from the end of Surah al-Hashr, Allah appoints seventy thousand angels to send blessings on him until evening; if he dies that day, he dies a martyr; and whoever says it in the evening holds the same rank. At-Tirmidhi graded it gharib: we know it only from this route.",
            "bn": "এই আয়াতগুলো পাঠ সম্পর্কে ইবন কাসীর ও বাগাভী মা'কিল ইবন ইয়াসার (রাঃ) থেকে একটি বর্ণনা যুক্ত করেন। তিরমিযীর (২৯২২) শব্দে, পুরো বর্ণনা: যে ব্যক্তি সকালে উঠে তিনবার বলে, আউযু বিল্লাহিস সামীইল আলীমি মিনাশ শাইতানির রাজীম, এবং সূরা হাশরের শেষ তিন আয়াত পড়ে, আল্লাহ তার জন্য সত্তর হাজার ফেরেশতা নিযুক্ত করেন, যারা সন্ধ্যা পর্যন্ত তার জন্য দোয়া করতে থাকে। সেদিন মারা গেলে সে শহীদ হয়ে মারা যায়। আর যে সন্ধ্যায় তা বলে, তার মর্যাদাও একই। তিরমিযী একে গরীব বলেছেন: এই সূত্র ছাড়া অন্য কোনোভাবে আমরা এটি জানি না।"
          }
        ]
      }
    ]
  }
});
