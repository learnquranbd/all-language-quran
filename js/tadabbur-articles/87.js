/**
 * Tadabbur long-form articles — surah 87.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "87:1": {
    "sections": [
      {
        "h": {
          "en": "A Surah Opened by Command",
          "bn": "আদেশ দিয়ে খোলা সূরা"
        },
        "p": [
          {
            "en": "Sabbih isma rabbika al-a'la: glorify the name of your Lord, the Most High. The verse is four Arabic words, and the surah takes its name, al-A'la, from the last of them. Al-Qurtubi says it is Makkan in the view of the majority, records that ad-Dahhak called it Madinan, and counts nineteen verses. Ibn Kathir argues for a Makkan date from al-Bara' ibn 'Azib's report in al-Bukhari: before the Prophet ﷺ reached Madinah, al-Bara' had already learned Sabbih isma rabbika al-a'la among other surahs like it.",
            "bn": "সাব্বিহিসমা রাব্বিকাল আ'লা: তোমার সর্বোচ্চ রবের নামের পবিত্রতা ঘোষণা কর। আয়াতটিতে আরবি শব্দ চারটি, আর শেষ শব্দ আল-আ'লা থেকেই সূরার নাম। কুরতুবী বলেন, অধিকাংশের মতে সূরাটি মক্কী। তিনি এও উল্লেখ করেন যে দাহহাক একে মাদানী বলেছেন, আর আয়াতসংখ্যা গোনেন উনিশ। ইবন কাসীর মক্কী হওয়ার পক্ষে প্রমাণ আনেন বুখারীতে বারা ইবন আযিব (রাঃ)-এর বর্ণনা থেকে। নবী ﷺ মদীনায় পৌঁছানোর আগেই বারা সাব্বিহিসমা রাব্বিকাল আ'লা ও এর মতো আরও কয়েকটি সূরা শিখে ফেলেছিলেন।"
          },
          {
            "en": "The grammar is spare. Sabbih is a command; isma, the name, is its object, joined to rabbika, your Lord; al-a'la, the Most High, closes the verse. Al-Waqi'ah twice carries a near twin, fa-sabbih bi-smi rabbika al-'azim, glorify by the name of your Lord, the Most Great (56:74 and 56:96), and Ibn Kathir sets the two side by side in a report below. There the name comes with the particle bi-; here the verb takes the name directly.",
            "bn": "ব্যাকরণ খুবই সংক্ষিপ্ত। সাব্বিহ একটি আদেশ। ইসমা, অর্থাৎ নাম, হলো তার কর্ম, আর নামটি জুড়ে আছে রাব্বিকা, তোমার রব, শব্দের সঙ্গে। শেষে আসে আল-আ'লা, সর্বোচ্চ। সূরা ওয়াকিআয় দুবার প্রায় একই রকম বাক্য আছে: ফাসাব্বিহ বিসমি রাব্বিকাল আযীম, তোমার মহান রবের নামে পবিত্রতা ঘোষণা কর (৫৬:৭৪ ও ৫৬:৯৬)। পরে উল্লিখিত এক বর্ণনায় ইবন কাসীর দুটি আয়াতকে পাশাপাশি রাখেন। সেখানে নামের আগে বি অব্যয় আছে, এখানে ক্রিয়া সরাসরি নামকে ধরেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Five Readings in at-Tabari",
          "bn": "তাবারীর তাফসীরে পাঁচ ব্যাখ্যা"
        },
        "p": [
          {
            "en": "At-Tabari opens by saying the people of interpretation differed over this verse. Some said its meaning is: magnify your Lord, the Most High, for there is no lord higher or greater than He; and some of them, when they recited it, would say subhana rabbiya al-a'la, glory to my Lord, the Most High. Others said: keep the name of your Lord, O Muhammad, from being given to anything besides Him. He says this forbade what the idolaters did in naming their gods, one al-Lat and another al-'Uzza.",
            "bn": "তাবারী শুরুতেই বলেন, এ আয়াতের ব্যাখ্যায় তাফসীরবিদদের মধ্যে মতভেদ আছে। কেউ বলেছেন, এর অর্থ: তোমার সর্বোচ্চ রবের মহিমা ঘোষণা কর, কারণ তাঁর চেয়ে উঁচু বা বড় কোনো রব নেই। তাঁদের কেউ কেউ আয়াতটি পড়ে বলতেন, সুবহানা রাব্বিয়াল আ'লা, আমার সর্বোচ্চ রবের পবিত্রতা। আরেক দল বলেছেন: হে মুহাম্মাদ, তোমার রবের নাম তিনি ছাড়া আর কাউকে দিয়ো না। তাবারী বলেন, মুশরিকরা নিজেদের দেবতাদের একটার নাম রাখত লাত, আরেকটার উযযা। এ আদেশ সেই কাজ থেকেই নিষেধ করছে।"
          },
          {
            "en": "A third group said it means: declare Allah free of what the idolaters say about Him. At-Tabari pairs this with 6:108, do not insult those they call on besides Allah, lest they insult Allah in enmity without knowledge; for them the name is not what is meant, and the sense is simply glorify your Lord. A fourth group said: keep your naming of your Lord, and your mention of Him, from ever happening except in humility and lowliness before Him. On this reading, they said, the noun name stands in place of the act of naming.",
            "bn": "তৃতীয় দলের মতে অর্থ হলো: মুশরিকরা আল্লাহ সম্পর্কে যা বলে, তা থেকে তাঁকে পবিত্র ঘোষণা কর। তাবারী এর সঙ্গে ৬:১০৮ আয়াত উদ্ধৃত করেন: আল্লাহ ছাড়া যাদের তারা ডাকে, তাদের গালি দিয়ো না, নইলে তারা না জেনে শত্রুতাবশে আল্লাহকে গালি দেবে। তাঁদের কাছে এখানে নাম উদ্দেশ্য নয়, কথাটা সোজা: তোমার রবের পবিত্রতা ঘোষণা কর। চতুর্থ দল বলেছেন: রবের নাম নেওয়া আর তাঁর জিকির কখনো যেন তাঁর সামনে বিনয় আর নত হওয়া ছাড়া না হয়। তাঁদের কথায়, এখানে নাম শব্দটি নাম নেওয়ার কাজের জায়গায় বসেছে।"
          },
          {
            "en": "A fifth group said: pray, O Muhammad, with the remembrance of your Lord, meaning pray while you remember Him, in awe and fear of Him. Then at-Tabari gives his own choice. The most correct reading, he says, is: keep the name of your Lord from being used to call on gods and idols. His reason is the reports he has just cited from the Prophet ﷺ and the Companions, who said subhana rabbiya al-a'la on reciting it; that, he says, shows they knew its sense: magnify the name of your Lord and declare it free.",
            "bn": "পঞ্চম দল বলেছেন: হে মুহাম্মাদ, তোমার রবের জিকিরসহ নামাজ পড়ো। অর্থাৎ নামাজ পড়ো এমনভাবে যে তুমি তাঁকে স্মরণ করছ, তাঁর ভয়ে ভীত ও শঙ্কিত। এরপর তাবারী নিজের পছন্দ জানান। তাঁর মতে সবচেয়ে সঠিক অর্থ: রবের নাম দিয়ে দেবদেবী ও মূর্তিদের ডেকো না, নামটিকে তা থেকে পবিত্র রাখো। কারণ হিসেবে তিনি একটু আগে উদ্ধৃত বর্ণনাগুলোর কথা বলেন। নবী ﷺ ও সাহাবীরা আয়াতটি পড়ে বলতেন সুবহানা রাব্বিয়াল আ'লা। তাবারী বলেন, এতেই বোঝা যায় অর্থটা তাঁদের জানা ছিল: তোমার রবের নামের মহিমা ঘোষণা কর, একে পবিত্র রাখো।"
          }
        ]
      },
      {
        "h": {
          "en": "Say It, Pray It, Mean It",
          "bn": "মুখে, নামাজে, অন্তরে"
        },
        "p": [
          {
            "en": "Al-Baghawi's first gloss: it means, say subhana rabbiya al-a'la, and he says a group of the Companions and their Successors held this. Ibn 'Abbas is given a different line by two commentators. Al-Baghawi has him say: pray by the command of your Lord, the Most High. Al-Qurtubi gives the same words through Abu Salih and adds Ibn 'Abbas's explanation, that this is to say subhana rabbiya al-a'la. Al-Qurtubi also reports al-Hasan: pray to your Lord, the Most High.",
            "bn": "বাগাভীর প্রথম ব্যাখ্যা: অর্থ হলো, বলো সুবহানা রাব্বিয়াল আ'লা। তিনি জানান, সাহাবী ও তাবেয়ীদের একটি দল এ মত পোষণ করতেন। ইবন আব্বাস (রাঃ)-এর নামে দুজন তাফসীরকার ভিন্ন একটি কথা আনেন। বাগাভীর বর্ণনায় তিনি বলেছেন: তোমার সর্বোচ্চ রবের আদেশে নামাজ পড়ো। কুরতুবীও আবু সালিহের সূত্রে একই কথা আনেন, সঙ্গে ইবন আব্বাসের ব্যাখ্যা: তা হলো সুবহানা রাব্বিয়াল আ'লা বলা। কুরতুবী হাসান বসরীর কথাও আনেন: তোমার সর্বোচ্চ রবের জন্য নামাজ পড়ো।"
          },
          {
            "en": "Al-Qurtubi adds two readings under it is said. One: pray with the names of Allah, not as the idolaters prayed, with whistling and clapping. The other: raise your voice in the remembrance of your Lord, for which he cites a line of the poet Jarir in which the pilgrims sabbaha and cried Allahu akbar. As-Sa'di makes the command broad: a tasbih that includes remembering Him and worshipping Him, humbling oneself before His majesty and yielding to His greatness, a tasbih befitting His greatness.",
            "bn": "কুরতুবী 'বলা হয়' কথাটি দিয়ে আরও দুটি ব্যাখ্যা আনেন। একটি: আল্লাহর নামগুলো নিয়ে নামাজ পড়ো, মুশরিকদের মতো শিস আর হাততালি দিয়ে নয়। অন্যটি: রবের জিকিরে আওয়াজ উঁচু করো। এর পক্ষে তিনি কবি জারীরের একটি পঙক্তি উদ্ধৃত করেন, যেখানে হাজীরা তাসবীহ পড়ছে আর আল্লাহু আকবার বলছে। সা'দী আদেশটিকে ব্যাপক অর্থে নেন। তাঁর মতে এ এমন তাসবীহ, যার ভেতরে আছে তাঁর জিকির আর ইবাদত, তাঁর প্রতাপের সামনে নত হওয়া আর তাঁর মহত্ত্বের কাছে মাথা নোয়ানো। এমন তাসবীহ, যা তাঁর মহত্ত্বের উপযুক্ত।"
          },
          {
            "en": "The Muyassar compresses it into a single line: declare the name of your Lord, the Most High, free of any partner and of every deficiency, in a way that befits His greatness. Ma'arif al-Qur'an explains tasbih as to pronounce the purity, and the phrase as to honour the name of your Lord: when His name is said it should be with utmost humility and respect, and kept free of anything unbecoming to Him. They are kept side by side, and none is chosen.",
            "bn": "মুয়াসসার পুরো কথাটা এক লাইনে বলে: তোমার সর্বোচ্চ রবের নামকে সব শরীক আর সব ত্রুটি থেকে পবিত্র ঘোষণা কর, তাঁর মহত্ত্বের উপযোগী করে। মাআরিফুল কুরআন তাসবীহের অর্থ করে পবিত্রতা ঘোষণা। আর বাক্যটির অর্থ করে রবের নামকে সম্মান করা। তাঁর নাম যখন উচ্চারিত হবে, তখন হবে পূর্ণ বিনয় আর শ্রদ্ধার সঙ্গে, আর তাঁর মর্যাদার সঙ্গে বেমানান সবকিছু থেকে নামটি থাকবে মুক্ত। ব্যাখ্যাগুলো পাশাপাশি রাখা হলো, কোনোটিকে বেছে নেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Name or the One Named",
          "bn": "নাম, নাকি নামের মালিক"
        },
        "p": [
          {
            "en": "Why does the verse say glorify the name, and not simply glorify your Lord? The commentators answer in more than one way. Al-Qurtubi reports from Ibn 'Abbas and as-Suddi that it means magnify your Lord, the Most High, with the word name as a connective whose purpose is to magnify the One named. He cites a line of the poet Labid, then upon you both be the name of peace, as a case of the same connective name. Al-Baghawi reports a group who also took name as a connective: declare your Lord free of what the deviators ascribe to Him.",
            "bn": "আয়াতটি কেন বলছে নামের পবিত্রতা ঘোষণা কর, সরাসরি রবের পবিত্রতা নয়? তাফসীরকারেরা এর জবাব দিয়েছেন একাধিকভাবে। কুরতুবী ইবন আব্বাস (রাঃ) ও সুদ্দীর বরাতে বলেন, অর্থ হলো তোমার সর্বোচ্চ রবের মহিমা ঘোষণা কর। নাম শব্দটি এখানে সংযোগের শব্দ, উদ্দেশ্য নামের মালিককে মহিমান্বিত করা। প্রমাণ হিসেবে তিনি কবি লাবীদের পঙক্তি আনেন: তারপর তোমাদের দুজনের উপর সালামের নাম। সেখানেও নাম শব্দটি একইভাবে সংযোগের কাজ করছে। বাগাভীও এক দলের কথা আনেন, যারা নামকে সংযোগের শব্দ ধরেছেন: বিপথগামীরা তোমার রব সম্পর্কে যা বলে, তা থেকে তাঁকে পবিত্র ঘোষণা কর।"
          },
          {
            "en": "Al-Baghawi adds that this verse is used as evidence by those who hold the name and the Named to be one, since no one says glory to the name of Allah; people say glory to Allah. A second answer reads name as naming: keep your naming of your Lord pure by mentioning Him only in reverence, as at-Tabari, al-Baghawi and al-Qurtubi each report. Al-Qurtubi states his own preference after giving that view: the better reading is that the name is the Named. He reasons from the reports he cites: they said glory to my Lord, the Most High, and not glory to the name of your Lord.",
            "bn": "বাগাভী আরও বলেন, যাঁরা নাম আর নামের মালিককে একই ধরেন, তাঁরা এ আয়াতকে দলিল হিসেবে আনেন। কারণ কেউ বলে না সুবহানা ইসমিল্লাহ, আল্লাহর নামের পবিত্রতা। সবাই বলে সুবহানাল্লাহ, আল্লাহর পবিত্রতা। দ্বিতীয় জবাবে নাম মানে নাম নেওয়া: রবের নাম নেওয়াকে পবিত্র রাখো, শুধু সম্মানের সঙ্গে তাঁর জিকির করো। তাবারী, বাগাভী ও কুরতুবী তিনজনই এ মত উল্লেখ করেন। মতটি তুলে ধরার পর কুরতুবী নিজের পছন্দ জানান: নামই নামের মালিক, এ ব্যাখ্যাই উত্তম। তাঁর যুক্তি নিজের উদ্ধৃত বর্ণনাগুলো। সেখানে বলা হয়েছে সুবহানা রাব্বিয়াল আ'লা, আমার সর্বোচ্চ রবের পবিত্রতা। কেউ বলেননি তোমার রবের নামের পবিত্রতা।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing al-Qurtubi, says some commentators take ism here to mean not the name but the Being of Allah, that Arabic usage allows this, and that the instruction to say the tasbih in prostration as glory to my Lord points the same way. At-Tabari, as shown above, keeps name as a name, to be guarded from idols. The difference stands as the commentators left it.",
            "bn": "মাআরিফুল কুরআন কুরতুবীর বরাতে বলে, কিছু তাফসীরকার এখানে ইসম বলতে নাম নয়, আল্লাহর সত্তা বুঝেছেন। আরবি ভাষায় এমন প্রয়োগ চলে। সিজদায় তাসবীহ পড়ার যে নির্দেশ আছে, তা-ও এসেছে 'আমার রবের পবিত্রতা' বলে, আর এটিও একই দিকে ইঙ্গিত করে। অন্যদিকে তাবারী, আগেই যেমন দেখা গেছে, নামকে নাম হিসেবেই রাখেন, যাকে দেবদেবী থেকে বাঁচিয়ে রাখতে হবে। তাফসীরকারেরা মতভেদ যেভাবে রেখে গেছেন, সেভাবেই তা থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Only What They Said of al-A'la",
          "bn": "আল-আ'লা নিয়ে শুধু তাঁদের কথা"
        },
        "p": [
          {
            "en": "On the word al-a'la itself the commentaries consulted here say little. At-Tabari, in the first reading he reports, explains it by a clause: there is no lord higher than He, nor greater. As-Sa'di says the tasbih is to mention His most beautiful names, which are high above every name, with their good and great meaning. The Muyassar asks for a declaration of purity that befits His greatness. Ma'arif al-Qur'an renders the phrase your most exalted Lord.",
            "bn": "আল-আ'লা শব্দটি নিয়ে সংগৃহীত তাফসীরগুলো খুব কম কথা বলে। তাবারী প্রথম যে ব্যাখ্যাটি উল্লেখ করেন, তাতে শব্দটির ব্যাখ্যা একটি বাক্যে: তাঁর চেয়ে উঁচু কোনো রব নেই, তাঁর চেয়ে বড়ও নেই। সা'দী বলেন, তাসবীহ মানে তাঁর সুন্দরতম নামগুলোর জিকির, যে নামগুলো সব নামের ঊর্ধ্বে, তাদের সুন্দর ও মহান অর্থসহ। মুয়াসসার চায় এমন পবিত্রতা ঘোষণা, যা তাঁর মহত্ত্বের উপযোগী। মাআরিফুল কুরআন অর্থ করে: তোমার সর্বোচ্চ মর্যাদাবান রব।"
          },
          {
            "en": "Al-Qurtubi reports through Nafi' that Ibn 'Umar said: do not say the name of Allah has risen high, for the name of Allah is the Most High. That is the whole of what these texts offer on the word. They do not open a discussion of how He is Most High, and this article does not open such a discussion either, from memory or in its own voice. The verses that follow, from 87:2, go on to describe the Lord whose name is to be glorified; they are left to be read in their own place.",
            "bn": "কুরতুবী নাফে'র সূত্রে ইবন উমার (রাঃ)-এর কথা আনেন: বলো না যে আল্লাহর নাম উঁচু হয়েছে, কারণ আল্লাহর নামই সর্বোচ্চ। শব্দটি নিয়ে এ তাফসীরগুলোর কথা এখানেই শেষ। তিনি কীভাবে সর্বোচ্চ, সে আলোচনা তাঁরা এখানে তোলেননি। এ লেখাও স্মৃতি থেকে বা নিজের পক্ষ থেকে সে আলোচনায় যাবে না। ৮৭:২ থেকে পরের আয়াতগুলো সেই রবের পরিচয় দিতে থাকে, যাঁর নামের পবিত্রতা ঘোষণার আদেশ এসেছে। সেগুলোর আলোচনা তাদের নিজ নিজ জায়গায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Answering the Command Aloud",
          "bn": "আদেশের জবাব মুখে"
        },
        "p": [
          {
            "en": "Several Companions are reported to have answered the verse as they recited it. At-Tabari, Ibn Kathir and al-Qurtubi all give 'Ali (RA): he recited Sabbih isma rabbika al-a'la and said subhana rabbiya al-a'la. At-Tabari and Ibn Kathir give the same of Ibn 'Abbas, who also said, on reaching the end of al-Qiyamah, is He not able to give life to the dead (75:40), glory to You, and yes; at-Tabari's wording adds O Allah. At-Tabari adds Ibn 'Abbas doing so in the sunset prayer, and Ibn 'Umar reading the verse with the phrase, the report adding that it was so in the reading of Ubayy ibn Ka'b.",
            "bn": "কয়েকজন সাহাবী আয়াতটি পড়ার সময়ই তার জবাব দিতেন বলে বর্ণিত আছে। তাবারী, ইবন কাসীর ও কুরতুবী তিনজনই আলী (রাঃ)-এর কথা আনেন: তিনি সাব্বিহিসমা রাব্বিকাল আ'লা পড়ে বললেন সুবহানা রাব্বিয়াল আ'লা। তাবারী ও ইবন কাসীর ইবন আব্বাস (রাঃ)-এর বেলায়ও একই কথা আনেন। সূরা কিয়ামাহর শেষ আয়াত, তিনি কি মৃতকে জীবিত করতে সক্ষম নন (৭৫:৪০), পর্যন্ত পৌঁছে তিনি বলতেন: আপনি পবিত্র, হ্যাঁ, অবশ্যই। তাবারীর বর্ণনায় এর সঙ্গে হে আল্লাহ কথাটিও আছে। তাবারী আরও আনেন, ইবন আব্বাস মাগরিবের নামাজে এমন করেছেন। আর ইবন উমার (রাঃ) আয়াতটির সঙ্গে বাক্যটি জুড়ে পড়তেন। বর্ণনায় এও আছে যে উবাই ইবন কা'ব (রাঃ)-এর কিরাআতেও এমনই ছিল।"
          },
          {
            "en": "Al-Qurtubi guards the line between the answer and the text. He reports, through Abu Bakr al-Anbari, that 'Ali said it in prayer and was asked afterwards whether he was adding this to the Qur'an. He said no: we were commanded something, and I said it. Al-Qurtubi says one follows the Companions in saying it, not because subhana rabbiya al-a'la is part of the Qur'an, as some people of deviation claimed. Ma'arif al-Qur'an calls the response commendable, citing al-Qurtubi, and notes that this desirability is outside the prayer.",
            "bn": "জবাব আর কুরআনের পাঠের মাঝের সীমা কুরতুবী সতর্কভাবে আলাদা রাখেন। তিনি আবু বকর ইবনুল আনবারীর সূত্রে বর্ণনা করেন, আলী (রাঃ) নামাজে কথাটি বললেন। নামাজ শেষে তাঁকে জিজ্ঞেস করা হলো, আপনি কি কুরআনে এটা বাড়িয়ে দিচ্ছেন? তিনি বললেন, না। আমাদের একটা কিছুর আদেশ দেওয়া হয়েছে, আমি সেটাই বলেছি। কুরতুবী বলেন, কথাটি বলা হয় সাহাবীদের অনুসরণে। এ কারণে নয় যে সুবহানা রাব্বিয়াল আ'লা কুরআনের অংশ, যেমনটা কিছু বিপথগামী লোক দাবি করেছে। মাআরিফুল কুরআন কুরতুবীর বরাতে এ জবাবকে মুস্তাহাব বলে, তবে জানায় যে তা মুস্তাহাব নামাজের বাইরে।"
          },
          {
            "en": "From the Prophet ﷺ the act comes by two routes in these texts. At-Tabari and Ibn Kathir carry Qatada's words, it was mentioned to us that the Prophet of Allah, when he recited it, said subhana rabbiya al-a'la. Ibn Kathir also cites Ahmad and Abu Dawud from Ibn 'Abbas that the Prophet ﷺ said it on reciting the verse, then quotes Abu Dawud's own remark: Waki' was contradicted in this hadith, for Abu Waki' and Shu'bah narrated it from Ibn 'Abbas as his own words.",
            "bn": "নবী ﷺ থেকে কাজটি এ তাফসীরগুলোতে আসে দুই পথে। তাবারী ও ইবন কাসীর কাতাদার কথা আনেন: আমাদের কাছে উল্লেখ করা হয়েছে যে আল্লাহর নবী আয়াতটি পড়লে বলতেন সুবহানা রাব্বিয়াল আ'লা। ইবন কাসীর আহমাদ ও আবু দাউদ থেকে ইবন আব্বাস (রাঃ)-এর বর্ণনাও আনেন যে নবী ﷺ আয়াতটি পড়ে কথাটি বলতেন। তারপর তিনি আবু দাউদের নিজের মন্তব্য উদ্ধৃত করেন: এ হাদিসে অন্যরা ওয়াকী'র থেকে ভিন্নভাবে বর্ণনা করেছেন। আবু ওয়াকী' ও শু'বা এটিকে ইবন আব্বাসের নিজের কথা হিসেবে বর্ণনা করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Bowing, Then Prostration",
          "bn": "রুকুর পর সিজদা"
        },
        "p": [
          {
            "en": "Ibn Kathir, al-Qurtubi and Ma'arif al-Qur'an all bring the report of 'Uqba ibn 'Amir al-Juhani (RA), and Ibn Kathir names Ahmad, Abu Dawud and Ibn Majah for it. In Abu Dawud's wording in the published English: When \"Glorify the name of your mighty Lord\" was revealed, the Messenger of Allah (ﷺ) said: Use it when bowing, and when \"Glorify the name of your most high Lord\" was revealed, he said: Use it when prostrating yourself. (Sunan Abu Dawud 869)",
            "bn": "ইবন কাসীর, কুরতুবী ও মাআরিফুল কুরআন তিনটিই উকবা ইবন আমির জুহানী (রাঃ)-এর বর্ণনা আনে। ইবন কাসীর এর উৎস হিসেবে আহমাদ, আবু দাউদ ও ইবন মাজাহর নাম বলেন। আবু দাউদের ভাষ্যে: যখন নাজিল হলো, তোমার মহান রবের নামে পবিত্রতা ঘোষণা কর, আল্লাহর রাসূল ﷺ বললেন: এটি রুকুতে রাখো। আর যখন নাজিল হলো, তোমার সর্বোচ্চ রবের নামের পবিত্রতা ঘোষণা কর, তিনি বললেন: এটি সিজদায় রাখো। (সুনান আবু দাউদ ৮৬৯)"
          },
          {
            "en": "Ibn Majah records the same report (Sunan Ibn Majah 887). Neither text shows a grading for it, and none is supplied here. The earlier verse, by Ibn Kathir's reference, is fa-sabbih bi-smi rabbika al-'azim in al-Waqi'ah (56:74 and 56:96). The report pairs the two commands with the two postures: the Most Great for bowing, the Most High for prostration. The surah's place in the Eid and Friday prayers is treated in the entry on 87:14 to 87:17 and is not repeated here.",
            "bn": "ইবন মাজাহও একই বর্ণনা এনেছেন (সুনান ইবন মাজাহ ৮৮৭)। কোনো পাঠেই এর মান দেখানো নেই, তাই এখানেও কোনো মান দেওয়া হলো না। ইবন কাসীরের উল্লেখ অনুযায়ী আগের আয়াতটি হলো সূরা ওয়াকিআর ফাসাব্বিহ বিসমি রাব্বিকাল আযীম (৫৬:৭৪ ও ৫৬:৯৬)। বর্ণনাটি দুটি আদেশকে নামাজের দুটি অবস্থার সঙ্গে জোড়া দেয়: মহান রবের তাসবীহ রুকুতে, আর সর্বোচ্চ রবের তাসবীহ সিজদায়। ঈদ ও জুমার নামাজে এ সূরার স্থান নিয়ে আলোচনা আছে ৮৭:১৪ থেকে ৮৭:১৭ আয়াতের লেখায়, এখানে তা আর বলা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Names Kept for Him Alone",
          "bn": "যে নাম শুধু তাঁর"
        },
        "p": [
          {
            "en": "At-Tabari's second reading, keep His name from being given to anything else, sits close to a ruling that Ma'arif al-Qur'an gives, partly on al-Qurtubi's authority. Allah should be called by the names He has stated or taught the Prophet ﷺ, and no other. Some names belong to Allah alone, and calling a creature by them is contrary to declaring His purity. Ma'arif applies this to names such as 'Abdur-Rahman, 'Abdur-Razzaq, 'Abdul-Ghaffar and 'Abdul-Quddus, shortened in daily use to Rahman, Razzaq, Ghaffar or Quddus, and calls the habit a sin.",
            "bn": "তাবারীর দ্বিতীয় ব্যাখ্যা ছিল: তাঁর নাম অন্য কাউকে দিয়ো না। এর খুব কাছাকাছি একটি বিধান দেয় মাআরিফুল কুরআন, আংশিক কুরতুবীর বরাতে। আল্লাহকে ডাকতে হবে সেই নামে, যা তিনি নিজে বলেছেন বা নবী ﷺ-কে শিখিয়েছেন, অন্য কোনো নামে নয়। কিছু নাম শুধু আল্লাহর। কোনো সৃষ্টিকে সে নামে ডাকা তাঁর পবিত্রতা ঘোষণার বিপরীত। মাআরিফ এ কথা প্রয়োগ করে আবদুর রহমান, আবদুর রাযযাক, আবদুল গাফফার, আবদুল কুদ্দুসের মতো নামে। রোজকার ডাকে এগুলো ছোট হয়ে দাঁড়ায় রহমান, রাযযাক, গাফফার বা কুদ্দুস। মাআরিফ এ অভ্যাসকে গুনাহ বলে।"
          },
          {
            "en": "The other readings carry their own practice. Keeping the mention of His name humble asks how the name is said; the readings of prayer ask where it is said; the spoken reply asks that the command be answered on the tongue. At-Tabari's third reading points to 6:108, where insulting what others call on is forbidden lest they insult Allah in return; that verse has its own entry. Before any description of the Lord, the opening sets the manner in which His name is held.",
            "bn": "বাকি ব্যাখ্যাগুলো থেকেও আমলের কথা বেরিয়ে আসে। বিনয়ের সঙ্গে নাম নেওয়ার ব্যাখ্যা দেখে, নামটা কীভাবে নেওয়া হচ্ছে। নামাজের ব্যাখ্যাগুলো দেখে, কোথায় নেওয়া হচ্ছে। মুখের জবাবের ব্যাখ্যা চায়, আদেশের উত্তর জিহ্বায় আসুক। তাবারীর তৃতীয় ব্যাখ্যা ইঙ্গিত করে ৬:১০৮ আয়াতের দিকে। সেখানে অন্যরা যাদের ডাকে তাদের গালি দিতে নিষেধ করা হয়েছে, যাতে তারা পাল্টা আল্লাহকে গালি না দেয়। সে আয়াতের আলোচনা আলাদা লেখায় আছে। রবের কোনো পরিচয় আসার আগেই সূরার শুরু ঠিক করে দেয়, তাঁর নামকে কোন আদবে ধরে রাখতে হবে।"
          }
        ]
      }
    ]
  },
  "87:2": {
    "sections": [
      {
        "h": {
          "en": "Created, Then Made Even",
          "bn": "সৃষ্টি, তারপর সুষম গড়ন"
        },
        "p": [
          {
            "en": "Alladhi khalaqa fa-sawwa: who created, and proportioned. Three Arabic words, and the first of the clauses that tell the listener who the Lord of 87:1 is. The command there was to glorify the name of your Lord, the Most High; here the surah begins to describe Him by what He has done. As-Sa'di reads it so. Part of glorifying Him, he says, is to mention His acts, and among those acts is that He created the creatures and proportioned them.",
            "bn": "আল্লাযী খালাকা ফাসাওয়া: যিনি সৃষ্টি করেছেন, অতঃপর সুঠাম করেছেন। আরবিতে মাত্র তিনটি শব্দ। ৮৭:১ আয়াতে যে রবের কথা এসেছে, তিনি কে, সেই পরিচয় দেওয়া বাক্যগুলোর এটিই প্রথম। সেখানে হুকুম ছিল সুউচ্চ রবের নামের মহিমা ঘোষণার। এখানে সূরা তাঁর পরিচয় দিতে শুরু করে তাঁর কাজ দিয়ে। সা'দী আয়াতগুলো ঠিক এভাবেই পড়েন। তাঁর কথায়, রবের পবিত্রতা ঘোষণার মধ্যেই আছে তাঁর কাজগুলোর উল্লেখ। আর সেসব কাজের মধ্যে আছে এটাও যে তিনি সৃষ্টিকুলকে বানিয়েছেন, তারপর সেগুলোকে সুঠাম করেছেন।"
          },
          {
            "en": "The verb khalaqa has no object in the verse. It does not say whom He created or what He proportioned, and the commentators supply the missing word at different widths. At-Tabari writes: who created things, al-ashya'. Ibn Kathir, in his Arabic tafsir, writes that He created the whole of creation and proportioned every created thing. The Muyassar and as-Sa'di both say the creatures. Az-Zajjaj, as al-Baghawi reports him, narrows it to the human being, and al-Kalbi, in the same place, to every being that has a soul.",
            "bn": "আয়াতে খালাকা ক্রিয়ার কোনো কর্ম নেই। কাকে সৃষ্টি করলেন, কী সুঠাম করলেন, সে কথা বলা হয়নি। তাফসীরকারেরা ফাঁকটা পূরণ করেন, তবে একেকজন একেক মাপে। তাবারী লেখেন: যিনি বস্তুসমূহ (আল-আশইয়া) সৃষ্টি করেছেন। ইবন কাসীর তাঁর আরবি তাফসীরে বলেন, তিনি গোটা সৃষ্টিজগৎ বানিয়েছেন আর প্রতিটি সৃষ্ট জিনিসকে সুঠাম করেছেন। মুয়াসসার ও সা'দী দুজনেই বলেন সৃষ্টিকুল। বাগাভীর বর্ণনায় যাজ্জাজ পরিসরটা গুটিয়ে আনেন মানুষে। আর সেখানেই কালবী আনেন প্রাণ আছে এমন প্রতিটি সত্তায়।"
          },
          {
            "en": "These glosses do not cancel each other. A verse that names no object can hold all of them: the heavens and the grass, the animal that breathes, the person listening. What the readings share is the shape of the sentence. First comes the bringing into being, then the fashioning of what was brought, with the particle fa tying the second act to the first. The sections that follow take the two verbs in turn, as the fetched commentators explain them.",
            "bn": "পাশাপাশি রাখলে ব্যাখ্যাগুলো একটা আরেকটাকে বাতিল করে না। যে আয়াতে কর্মের নাম নেই, তাতে সবগুলোরই জায়গা হয়ে যায়: আকাশ আর ঘাস, শ্বাস নেওয়া প্রাণী, আর যে মানুষটি এখন শুনছে, সে-ও। সব ব্যাখ্যায় যা অভিন্ন, তা বাক্যের গড়ন। আগে অস্তিত্বে আনা, তারপর যা আনা হলো তাকে গড়ে তোলা। মাঝখানে 'ফা' অব্যয় দ্বিতীয় কাজটিকে প্রথমটির সঙ্গে বেঁধে দেয়। পরের অংশগুলো দুই ক্রিয়াকে একে একে দেখবে, এ আয়াতের জন্য সংগৃহীত তাফসীরগুলো যেভাবে ব্যাখ্যা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Out of Nothing at All",
          "bn": "শূন্য থেকে অস্তিত্বে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an, which reads 87:2 and 87:3 together, explains khalaqa as more than making. On its account the word does not simply mean to make or to manufacture. It means to bring something out of pure non-existence into the realm of existence, without the help of any pre-existing matter. It then adds a note on usage: if a thing is made with the help of some pre-existing matter, it cannot be called creation in the original sense of the word.",
            "bn": "মাআরিফুল কুরআন ৮৭:২ ও ৮৭:৩ আয়াত একসঙ্গে পড়ে, আর খালাকা শব্দকে নিছক বানানোর চেয়ে বেশি কিছু বলে ব্যাখ্যা করে। তার মতে শব্দটির মানে কেবল তৈরি করা বা নির্মাণ করা নয়। মানে হলো, আগে থেকে থাকা কোনো উপাদানের সাহায্য ছাড়াই কোনো কিছুকে নিখাদ অনস্তিত্ব থেকে অস্তিত্বের জগতে নিয়ে আসা। এরপর শব্দের ব্যবহার নিয়ে সে একটা কথা যোগ করে। আগে থেকে থাকা উপাদান দিয়ে যদি কিছু বানানো হয়, মূল অর্থে তাকে সৃষ্টি বলা যায় না।"
          },
          {
            "en": "This is Ma'arif's definition, and it is given here as his, not as the only sense the Arabic word can bear. None of the other commentaries fetched for this verse stops to define khalaqa at all; they pass straight to the second verb. Ma'arif draws a conclusion from its reading: this is not within the power of anyone else, for only the perfect power of Allah brings things into existence, whenever He wills, without the help of any pre-existing matter.",
            "bn": "সংজ্ঞাটি মাআরিফুল কুরআনের, আর এখানে তা তারই বলে উল্লেখ করা হলো। আরবি শব্দটির এটাই একমাত্র সম্ভাব্য অর্থ, এমন দাবি এখানে নেই। এ আয়াতের জন্য সংগৃহীত বাকি তাফসীরগুলোর কোনোটিই খালাকার সংজ্ঞা দিতে থামে না, সোজা চলে যায় দ্বিতীয় ক্রিয়ায়। নিজের ব্যাখ্যা থেকে মাআরিফ একটা সিদ্ধান্ত টানে: এ কাজ আর কারও সাধ্যে নেই। কেবল আল্লাহর পূর্ণ কুদরতই, যখন তিনি চান, পূর্ববর্তী কোনো উপাদান ছাড়া জিনিসকে অস্তিত্বে আনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Evenness and Excellence",
          "bn": "সমতা, আবার সৌকর্য"
        },
        "p": [
          {
            "en": "At-Tabari's comment on the second verb ends in a two-word definition: at-taswiya at-ta'dil, proportioning is making even. He reads the verse as: who created things, then proportioned their creation and made it even. Al-Qurtubi gives the same sense from the other side. He proportioned what He made, he writes, so that there was no tathbij, no disorder, in its making. Where at-Tabari names what the verb puts in, al-Qurtubi names what it keeps out, and the two glosses meet in the idea of balance.",
            "bn": "দ্বিতীয় ক্রিয়ার ব্যাখ্যা তাবারী শেষ করেন দুই শব্দের একটি সংজ্ঞায়: আত-তাসওয়িয়া আত-তা'দীল, অর্থাৎ সুঠাম করা মানে সমান ও সুষম করা। তাঁর পাঠে আয়াতের অর্থ: যিনি বস্তুসমূহ সৃষ্টি করেছেন, তারপর সেগুলোর গড়ন সুঠাম ও সুষম করেছেন। কুরতুবী একই কথা বলেন উল্টো দিক থেকে। তিনি যা বানিয়েছেন তা সুঠাম করেছেন, ফলে তার গড়নে কোনো তাসবীজ, কোনো এলোমেলো ভাব নেই। তাবারী বলেন ক্রিয়াটি কী যোগ করে, কুরতুবী বলেন কী বাদ রাখে। দুজনের কথা গিয়ে মেলে ভারসাম্যের ধারণায়।"
          },
          {
            "en": "A second group of glosses leans towards excellence. Ibn Kathir, in his Arabic tafsir, says He proportioned every created thing in the best of shapes. As-Sa'di explains the verb as: He perfected them and made their creation beautiful. The Muyassar, reading the passage as a whole, says almost the same: He created the creatures, then perfected their making and made it beautiful. Al-Qurtubi's report from Ibn 'Abbas (RA) runs the same way: He made beautiful what He created.",
            "bn": "আরেক দল ব্যাখ্যার ঝোঁক সৌকর্যের দিকে। ইবন কাসীর তাঁর আরবি তাফসীরে বলেন, তিনি প্রতিটি সৃষ্ট জিনিসকে সুন্দরতম আকৃতিতে সুঠাম করেছেন। সা'দীর ব্যাখ্যা: তিনি সেগুলোকে নিখুঁত করেছেন আর সুন্দর করে গড়েছেন। মুয়াসসার পুরো অংশটা একসঙ্গে পড়ে প্রায় একই কথা বলে: তিনি সৃষ্টিকুল বানিয়েছেন, তারপর তাদের গড়ন নিখুঁত ও সুন্দর করেছেন। কুরতুবী ইবন আব্বাস (রাঃ) থেকে যে বর্ণনা আনেন, তা-ও একই সুরে: তিনি যা সৃষ্টি করেছেন, তাকে সুন্দর করেছেন।"
          },
          {
            "en": "Ma'arif al-Qur'an joins the two strands. It says the word comes from taswiyah, which literally means to make well or equal, and takes the verse to mean that Allah made the constitution of everything symmetrical, consistent in its several parts: the body's structure, its shape and size, its limbs and organs. Evenness and excellence are not rival readings in these texts. Nothing in the fetched commentaries sets them against each other.",
            "bn": "মাআরিফুল কুরআন দুই ধারাকে এক জায়গায় আনে। তার মতে শব্দটি এসেছে তাসওয়িয়া থেকে, যার আক্ষরিক অর্থ ঠিকঠাক করা বা সমান করা। সে অনুযায়ী আয়াতের মানে: আল্লাহ প্রতিটি জিনিসের গঠনকে সুসমঞ্জস করেছেন, তার নানা অংশে মিল রেখেছেন। দেহের কাঠামো, আকার আর মাপ, অঙ্গ আর প্রত্যঙ্গ, সবখানে। এসব তাফসীরে সমতা আর সৌকর্য পরস্পরবিরোধী দুই পাঠ নয়। সংগৃহীত তাফসীরগুলোর কোথাও একটাকে আরেকটার বিপরীতে দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Six Answers in al-Qurtubi",
          "bn": "কুরতুবীর ছয়টি জবাব"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens by saying that the meaning of taswiya has already been explained at al-Infitar and elsewhere. Then, after his own gloss, he sets out what the proportioning touched, in six reports. From Ibn 'Abbas (RA): He made beautiful what He created. From az-Zajjaj: He made his stature balanced. From ad-Dahhak: He created Adam (AS) and proportioned his making. The first is the widest and speaks of whatever was created. The second brings the verse down to the human being, and the third to the first human.",
            "bn": "কুরতুবী শুরুতেই বলেন, তাসওয়িয়ার অর্থ সূরা ইনফিতারে ও অন্য জায়গায় আগেই ব্যাখ্যা করা হয়েছে। তারপর নিজের ব্যাখ্যার পর তিনি ছয়টি বর্ণনায় দেখান, সুঠাম করার কাজটা কীসের উপর পড়েছে। ইবন আব্বাস (রাঃ) থেকে: তিনি যা সৃষ্টি করেছেন, তাকে সুন্দর করেছেন। যাজ্জাজ থেকে: তিনি তার দেহের গড়ন সুষম করেছেন। দাহহাক থেকে: তিনি আদম (আঃ)-কে সৃষ্টি করেছেন, তারপর তাঁর গড়ন সুঠাম করেছেন। প্রথমটির পরিসর সবচেয়ে বড়, যা কিছু সৃষ্টি হয়েছে সবই তার আওতায়। দ্বিতীয়টি আয়াতকে নামিয়ে আনে মানুষে, তৃতীয়টি প্রথম মানুষে।"
          },
          {
            "en": "Three further readings come under qila, it is said, with no name attached. In the first, He created in the loins of the fathers and proportioned in the wombs of the mothers. In the second, He created the bodies and proportioned the understandings. In the third, He created the human being and made him ready for taklif, the bearing of religious obligation. Each moves the word to a new place: from the finished body to its forming before birth, from the body to the mind, and from the mind to responsibility.",
            "bn": "এরপর আরও তিনটি পাঠ আসে কীলা, অর্থাৎ 'বলা হয়' কথাটি দিয়ে, কারও নাম ছাড়া। প্রথমটিতে: তিনি সৃষ্টি করেছেন পিতাদের পৃষ্ঠদেশে, আর সুঠাম করেছেন মায়েদের গর্ভে। দ্বিতীয়টিতে: তিনি দেহ সৃষ্টি করেছেন, আর বোধশক্তিকে সুষম করেছেন। তৃতীয়টিতে: তিনি মানুষ সৃষ্টি করেছেন, আর তাকে তাকলীফের, মানে শরীয়তের দায়িত্ব বহনের উপযুক্ত করে তৈরি করেছেন। প্রতিটি পাঠ শব্দটিকে নতুন জায়গায় নিয়ে যায়। পূর্ণ দেহ থেকে জন্মের আগের গঠনে, দেহ থেকে বুদ্ধিতে, আর বুদ্ধি থেকে দায়িত্বে।"
          },
          {
            "en": "Al-Qurtubi lists the six and chooses none of them, and nothing in the other tafsirs fetched here decides between them. What the list does show is how much the commentators heard inside a single verb. The same word, sawwa, was taken by some as the shaping of limbs, by some as the forming of a child in the womb, by some as the forming of understanding, and by others as preparation for obligation.",
            "bn": "কুরতুবী ছয়টি পাঠই উল্লেখ করেন, কোনোটিকে বেছে নেন না। এখানে সংগৃহীত অন্য তাফসীরগুলোতেও এমন কিছু নেই যা এগুলোর মধ্যে মীমাংসা করে দেয়। তালিকাটা অন্তত এটুকু দেখায় যে একটিমাত্র ক্রিয়ার মধ্যে তাফসীরকারেরা কত কিছু শুনেছেন। সাওয়া শব্দটিকে কেউ নিয়েছেন অঙ্গের গড়ন হিসেবে, কেউ গর্ভে শিশুর গঠন হিসেবে, কেউ বোধশক্তির গঠন হিসেবে, আবার কেউ দায়িত্ব বহনের প্রস্তুতি হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hands, Feet and Eyes",
          "bn": "দুই হাত, দুই পা, দুই চোখ"
        },
        "p": [
          {
            "en": "Al-Baghawi gives two names on the verse. Al-Kalbi said: He created every being that has a soul, and proportioned the hands, the feet and the eyes. Az-Zajjaj said: He created the human being even, mustawiyan, and the meaning of sawwa is that He made his stature balanced. Al-Kalbi's reading reaches past humans to every creature with a soul, and then points to particular parts. Each of the three nouns he uses is in the Arabic dual: two hands, two feet, two eyes.",
            "bn": "বাগাভী এ আয়াতে দুজনের নাম আনেন। কালবী বলেছেন: তিনি প্রাণ আছে এমন প্রতিটি সত্তা সৃষ্টি করেছেন, আর হাত, পা ও চোখকে সুঠাম করেছেন। যাজ্জাজ বলেছেন: তিনি মানুষকে সোজা ও সুষম (মুসতাওয়িয়ান) করে সৃষ্টি করেছেন, আর সাওয়ার মানে, তিনি তার দেহের গড়ন সুষম করেছেন। কালবীর পাঠ মানুষ ছাড়িয়ে প্রাণবিশিষ্ট সব সৃষ্টির কাছে পৌঁছে যায়, তারপর দেখিয়ে দেয় নির্দিষ্ট কিছু অঙ্গ। তিনি যে তিনটি বিশেষ্য ব্যবহার করেন, আরবিতে সবগুলোই দ্বিবচন: দুই হাত, দুই পা, দুই চোখ।"
          },
          {
            "en": "Ma'arif al-Qur'an makes a similar point about the limbs. It says that man and every other animal is adapted to the requirements of wisdom, and that the hands and legs, the tips of the fingers and toes, have joints with different types of springy connective tissue that make it possible to bend and fold in different ways. It goes on to say that if we look at any other limb or organ of the human body, its symmetry and balance baffle the imagination. The description is Ma'arif's own.",
            "bn": "অঙ্গপ্রত্যঙ্গ নিয়ে মাআরিফুল কুরআনও কাছাকাছি কথা বলে। তার বক্তব্য, মানুষ আর অন্য প্রতিটি প্রাণীকে হিকমতের চাহিদা অনুযায়ী গড়া হয়েছে। হাত আর পা, হাত ও পায়ের আঙুলের ডগা পর্যন্ত, এমন গাঁট দিয়ে জোড়া যার ভেতরে নানা ধরনের স্থিতিস্থাপক সংযোজক কলা আছে। সেগুলোর কারণে অঙ্গগুলো নানাভাবে বাঁকানো ও ভাঁজ করা যায়। এরপর সে বলে, মানবদেহের অন্য যে-কোনো অঙ্গের দিকে তাকালেও তার সামঞ্জস্য আর ভারসাম্য কল্পনাকে হতবাক করে দেয়। বর্ণনাটি মাআরিফুল কুরআনের নিজস্ব।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Else Sawwa Appears",
          "bn": "সাওয়া আর কোথায় এসেছে"
        },
        "p": [
          {
            "en": "Al-Qurtubi's pointer to al-Infitar is worth following, though he gives no verse number. In that surah the word comes in 82:7, spoken to the human being directly: who created you, proportioned you, and balanced you. The same two verbs open the description, but there each carries the pronoun you, while here they stand with no object at all. Al-Infitar then adds a third verb, fa-'adalaka, and balanced you, which shares its root with ta'dil, the word at-Tabari uses to define taswiya.",
            "bn": "কুরতুবী সূরা ইনফিতারের দিকে যে ইঙ্গিত দেন, তা অনুসরণ করার মতো, যদিও তিনি আয়াত নম্বর বলেননি। সে সূরায় শব্দটি এসেছে ৮২:৭ আয়াতে, সরাসরি মানুষকে সম্বোধন করে: যিনি তোমাকে সৃষ্টি করেছেন, তোমাকে সুঠাম করেছেন, তোমাকে ভারসাম্যপূর্ণ করেছেন। বর্ণনার শুরুতে সেই দুটি ক্রিয়াই, তবে সেখানে প্রতিটির সঙ্গে 'তোমাকে' জুড়ে আছে, আর এখানে কোনো কর্মই নেই। এরপর ইনফিতার তৃতীয় একটি ক্রিয়া যোগ করে, ফা-আদালাকা, তোমাকে ভারসাম্যপূর্ণ করেছেন। এর ধাতু আর তা'দীলের ধাতু একই, যে শব্দ দিয়ে তাবারী তাসওয়িয়ার সংজ্ঞা দেন।"
          },
          {
            "en": "Elsewhere the verb follows the stages of a person's making. In 75:38 the clinging clot is created and proportioned, fa-khalaqa fa-sawwa, the very pair of 87:2. In 18:37 a believer asks his companion whether he has disbelieved in Him who created him from dust, then from a sperm-drop, then proportioned him as a man. In 32:9, after the proportioning, Allah breathes into the human being from the soul He created and makes for people hearing, sight and hearts, and the verse closes: little are you grateful.",
            "bn": "অন্য আয়াতে এই ক্রিয়া মানুষ গড়ে ওঠার ধাপগুলো ধরে এগোয়। ৭৫:৩৮ আয়াতে রক্তপিণ্ডকে সৃষ্টি করা হয় ও সুবিন্যস্ত করা হয়: ফাখালাকা ফাসাওয়া, হুবহু ৮৭:২ আয়াতের জোড়া। ১৮:৩৭ আয়াতে এক মুমিন তার সঙ্গীকে জিজ্ঞেস করে, তুমি কি তাঁকে অস্বীকার করছ যিনি তোমাকে মাটি থেকে, তারপর শুক্রবিন্দু থেকে সৃষ্টি করেছেন, তারপর পূর্ণাঙ্গ পুরুষ বানিয়েছেন? ৩২:৯ আয়াতে সুঠাম করার পর আল্লাহ মানুষের ভেতরে তাঁর সৃষ্ট রূহ ফুঁকে দেন, আর মানুষকে দেন শোনার কান, দেখার চোখ আর অন্তর। আয়াতের শেষ কথা: তোমরা খুব কমই শুকরিয়া আদায় কর।"
          },
          {
            "en": "In 91:7 the proportioning reaches the soul itself: by the soul and He who proportioned it. Set beside these verses, the breadth of al-Qurtubi's list has a precedent in the Qur'an's own usage. The word is used of the forming in the womb, of the grown man, and of the soul. None of the commentators fetched here draws these links for 87:2. They are simply the Qur'an's own uses of the word.",
            "bn": "৯১:৭ আয়াতে সুঠাম করার কথা পৌঁছে যায় নফস পর্যন্ত: শপথ নফসের, আর তাঁর, যিনি তাকে সুঠাম করেছেন। এ আয়াতগুলো পাশাপাশি রাখলে বোঝা যায়, কুরতুবীর তালিকা যত দূর ছড়ানো, কুরআনের নিজের ব্যবহারেও তত দূর ছড়ানোর নজির আছে। শব্দটি এসেছে গর্ভের গঠন নিয়ে, পূর্ণবয়স্ক মানুষ নিয়ে, আর নফস নিয়ে। এখানে সংগৃহীত কোনো তাফসীরকার ৮৭:২ আয়াতের আলোচনায় এই যোগসূত্রগুলো টানেননি। এগুলো শব্দটির কুরআনি ব্যবহার মাত্র।"
          }
        ]
      },
      {
        "h": {
          "en": "Before Measure and Guidance",
          "bn": "পরিমাপ ও পথনির্দেশের আগে"
        },
        "p": [
          {
            "en": "The next verse continues the description: wa-lladhi qaddara fa-hada, and who destined and then guided (87:3). The two verses are built alike, a relative pronoun followed by two verbs joined by fa. Ma'arif al-Qur'an reads them as four attributes in a row. Of the third, qaddara, it says the word is used here in the sense of to decree, and that the verse means nothing in the world was created without purpose: everything has been made for a specific purpose and given natural capacities to fit its function.",
            "bn": "পরের আয়াত বর্ণনাটি চালিয়ে যায়: ওয়াল্লাযী কাদ্দারা ফাহাদা, যিনি নির্ধারণ করেছেন, তারপর পথ দেখিয়েছেন (৮৭:৩)। দুই আয়াতের গড়ন এক রকম। শুরুতে সম্বন্ধবাচক সর্বনাম, তারপর 'ফা' দিয়ে জোড়া দুটি ক্রিয়া। মাআরিফুল কুরআন এগুলোকে পরপর চারটি গুণ হিসেবে পড়ে। তৃতীয় গুণ কাদ্দারা সম্পর্কে তার বক্তব্য, এখানে শব্দটি ফয়সালা করা অর্থে এসেছে। আয়াতের মানে, দুনিয়ার কোনো কিছুই উদ্দেশ্যহীনভাবে সৃষ্টি হয়নি। প্রতিটি জিনিস বানানো হয়েছে নির্দিষ্ট উদ্দেশ্যে, আর তার কাজের উপযোগী স্বভাবগত সামর্থ্য দিয়ে।"
          },
          {
            "en": "Ibn Kathir, in his English abridgement, sets a hadith under that next verse, not under this one. He cites Sahih Muslim from 'Abdullah ibn 'Amr (RA): Muslim 2653, on the measures of creation written long before the heavens and the earth were made. Its full wording is quoted in the reflection on 85:19 and is not repeated here. The report belongs with the measuring of 87:3, and Ibn Kathir places it there. None of the tafsirs read for 87:2 attaches a hadith to this verse itself.",
            "bn": "ইবন কাসীর তাঁর ইংরেজি সংক্ষিপ্ত সংস্করণে একটি হাদীস এনেছেন পরের আয়াতের নিচে, এ আয়াতের নিচে নয়। তিনি সহীহ মুসলিম থেকে আবদুল্লাহ ইবন আমর (রাঃ)-এর বর্ণনা উল্লেখ করেন: মুসলিম ২৬৫৩, যার বিষয় আসমান ও যমীন সৃষ্টির বহু আগেই সৃষ্টিকুলের পরিমাপ লিখে রাখা। এর পুরো ভাষ্য ৮৫:১৯ আয়াতের আলোচনায় উদ্ধৃত হয়েছে, এখানে আর পুনরাবৃত্তি করা হলো না। বর্ণনাটির জায়গা ৮৭:৩ আয়াতের পরিমাপ নির্ধারণের সঙ্গে, আর ইবন কাসীর সেখানেই এটি রেখেছেন। ৮৭:২ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এ আয়াতের সঙ্গে সরাসরি কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Frame Held in Trust",
          "bn": "আমানত হিসেবে পাওয়া দেহ"
        },
        "p": [
          {
            "en": "What the verse asks of a reader begins with noticing. As-Sa'di counts the mention of His acts as part of glorifying Him, and the act named here is close at hand. A finger bends at its joint; the eyes come as a pair; the body stands upright. To look at one's own frame and say, in effect, He made this and then made it even, is to give the command of the previous verse something concrete to rest on.",
            "bn": "আয়াতটি পাঠকের কাছে যা চায়, তার শুরু খেয়াল করা দিয়ে। সা'দীর হিসাবে রবের কাজগুলোর উল্লেখ তাঁর পবিত্রতা ঘোষণারই অংশ, আর এখানে যে কাজের কথা, তা একেবারে হাতের কাছে। আঙুল ভাঁজ হয় গাঁটে, চোখ আসে জোড়ায়, শরীর দাঁড়িয়ে থাকে সোজা হয়ে। নিজের দেহের দিকে তাকিয়ে মনে মনে বলা, এটা তিনি বানিয়েছেন, তারপর সুষম করেছেন, এতে আগের আয়াতের হুকুম দাঁড়ানোর মতো একটা শক্ত জমি পায়।"
          },
          {
            "en": "Two cautions are worth adding. Nothing in these readings ranks people's bodies against each other. The proportioning they describe is the Creator's work in every creature, not a standard by which people are to be measured, and a body that differs from the common shape is no less His making. And al-Qurtubi's unnamed reading, that the human being was made ready for taklif, turns the gift into a trust. On that reading, limbs and understanding were balanced so that they could carry obligation.",
            "bn": "এখানে দুটি সতর্কতা যোগ করা দরকার। এসব ব্যাখ্যার কোথাও মানুষের শরীরকে একটা আরেকটার সঙ্গে তুলনা করে উঁচু-নিচু করা হয়নি। যে সুঠাম গড়নের কথা তাফসীরকারেরা বলেন, তা প্রতিটি সৃষ্টিতে স্রষ্টার কাজ। মানুষকে মাপার কোনো মানদণ্ড নয়। যার শরীর সাধারণ গড়ন থেকে আলাদা, সে-ও তাঁর হাতেরই গড়া। আর কুরতুবীর নামহীন পাঠটি, যে মানুষকে তাকলীফের উপযুক্ত করে তৈরি করা হয়েছে, এই দানকে আমানতে পরিণত করে। সে পাঠ অনুযায়ী অঙ্গপ্রত্যঙ্গ আর বোধশক্তিকে সুষম করা হয়েছে, যাতে তারা দায়িত্বের ভার বইতে পারে।"
          },
          {
            "en": "The surah itself does not linger. In three words it names the making of everything, and the description moves on to measure, to guidance and to pasture. A reader may linger where the verse does not. Waking in the morning, washing for prayer, bending in ruku': each moves a body that its Creator also proportioned. The answer the surah has already asked for is glory to the Lord, the Most High, and with it a thanks that shows in what that body is used for.",
            "bn": "সূরা নিজে এখানে থামে না। তিনটি শব্দে সবকিছুর গড়ে ওঠার কথা বলে বর্ণনা এগিয়ে যায় পরিমাপে, পথনির্দেশে, চারণভূমিতে। আয়াত যেখানে থামে না, পাঠক সেখানে একটু থামতে পারেন। সকালে ঘুম থেকে ওঠা, নামাযের জন্য ওযু করা, রুকুতে ঝুঁকে পড়া, প্রতিটিতে নড়ে ওঠে এমন এক দেহ, যাকে যিনি সৃষ্টি করেছেন তিনিই সুঠাম করেছেন। সূরা আগেই যে জবাব চেয়ে রেখেছে, তা হলো সুউচ্চ রবের মহিমা ঘোষণা। সঙ্গে এমন শুকরিয়া, যা ফুটে ওঠে দেহটিকে কোন কাজে লাগানো হচ্ছে তাতে।"
          }
        ]
      }
    ]
  },
  "87:3": {
    "sections": [
      {
        "h": {
          "en": "Two Verbs With Nothing Named",
          "bn": "কী মাপলেন, কাকে দেখালেন"
        },
        "p": [
          {
            "en": "Wa-lladhi qaddara fa-hada: and who measured, then guided. Measured is only a working word here; the verb's other senses follow below. It is the second of the surah's clauses that say who the Lord of 87:1 is, after the creating and proportioning of 87:2. The word and could have carried the sentence on by itself. Ibn 'Ashur asks why alladhi, He who, is said again, here and in 87:4. His answer is that the repetition gives weight to each description, so that each is affirmed of Him in its own right.",
            "bn": "ওয়াল্লাযী কাদ্দারা ফাহাদা: আর যিনি মেপে দিয়েছেন, তারপর পথ দেখিয়েছেন। 'মেপে দেওয়া' এখানে শুধু কাজ চালানোর শব্দ, ক্রিয়াটির অন্য অর্থগুলো নিচে আসছে। ৮৭:১ আয়াতের রব কে, তা বলে দেওয়া বাক্যগুলোর মধ্যে এটি দ্বিতীয়। এর আগে ৮৭:২ আয়াতে এসেছে সৃষ্টি আর সুঠাম করার কথা। শুধু 'আর' দিয়েই বাক্যটা এগিয়ে যেতে পারত। তাহলে এখানে আর ৮৭:৪ আয়াতে 'আল্লাযী', অর্থাৎ 'যিনি', আবার কেন? ইবন আশূরের উত্তর: এই পুনরুক্তি প্রতিটি গুণকে আলাদা গুরুত্ব দেয়, যাতে প্রত্যেকটি নিজের জোরে তাঁর জন্য সাব্যস্ত হয়।"
          },
          {
            "en": "Neither verb has an object. Measured what? Guided whom, and to what? As-Sa'di fills the gap as widely as he can: a measuring that all measured things follow, and a guiding of all creatures to it. The Muyassar says He guided every creature to what suits it. Ibn 'Ashur explains the small fa between the verbs as joining an effect to its cause: each thing that was measured was guided to what had been measured for it.",
            "bn": "দুটি ক্রিয়ার কোনোটিরই কর্ম বলা নেই। কী মাপলেন? কাকে পথ দেখালেন, আর কীসের দিকে? সা'দী ফাঁকটা ভরেন যতটা সম্ভব চওড়া করে: এমন এক পরিমাপ যা সব পরিমিত বস্তু মেনে চলে, আর সে দিকেই সব সৃষ্টিকে পথ দেখানো। মুয়াসসার বলে, প্রতিটি সৃষ্টিকে তিনি তার উপযোগী জিনিসের পথ দেখিয়েছেন। দুই ক্রিয়ার মাঝের ছোট্ট 'ফা' নিয়ে ইবন আশূর বলেন, এটি কারণের সঙ্গে ফলকে জোড়ে: যার জন্য যা মাপা হলো, তাকে সে দিকেই পথ দেখানো হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Kisa'i's Lighter Dal",
          "bn": "কিসাঈর হালকা দাল"
        },
        "p": [
          {
            "en": "The first verb is recited in two ways. Al-Kisa'i read qadara, with a single dal, and the others qaddara, with the dal doubled; al-Qurtubi adds 'Ali (RA) and as-Sulami to those who read it light. At-Tabari says the readers of the great cities agreed on the doubled form, apart from al-Kisa'i, and he holds the doubled form to be the correct one because of that agreement. That judgement is reported here as his own. Al-Qurtubi and al-Baghawi record both readings, say that they have one meaning, and prefer neither.",
            "bn": "প্রথম ক্রিয়াটি দুভাবে পড়া হয়। কিসাঈ পড়েছেন 'কাদারা', এক দাল দিয়ে। অন্যরা পড়েছেন 'কাদ্দারা', দালে তাশদীদ দিয়ে। যাঁরা হালকা করে পড়েছেন, কুরতুবী তাঁদের মধ্যে আলী (রাঃ) ও সুলামীর নামও নেন। তাবারী বলেন, কিসাঈ ছাড়া বড় শহরগুলোর কারীরা তাশদীদের পাঠে একমত, আর সেই ঐকমত্যের কারণেই তিনি তাশদীদের পাঠকে সঠিক বলেন। এ রায় তাঁর নিজের, সেভাবেই এখানে বলা হলো। কুরতুবী ও বাগাভী দুটি পাঠই উল্লেখ করেন, বলেন দুটির অর্থ একই, আর কোনোটিকে এগিয়ে রাখেন না।"
          },
          {
            "en": "Yet al-Qurtubi leaves a second door open for the light reading. The doubled form is from taqdir, measuring out, as in 25:2, and no one disputes that. The light form may mean the same, or it may come from power and ownership: He owned all things, and guided whom He willed. Ar-Razi passes on a similar sense from al-Qaffal, that He owned what He created, dealt with it as He willed, and guided it to what benefits it. The reflection on 77:23 follows the same pair of readings at length.",
            "bn": "তবু হালকা পাঠের জন্য কুরতুবী আরেকটি দরজা খোলা রাখেন। তাশদীদের রূপটি তাকদীর থেকে, মানে মেপে দেওয়া, যেমন ২৫:২ আয়াতে। এতে কারও দ্বিমত নেই। হালকা রূপটির অর্থও তা-ই হতে পারে, আবার তা আসতে পারে ক্ষমতা ও মালিকানা থেকে: তিনি সব কিছুর মালিক হয়েছেন, আর যাকে চেয়েছেন পথ দেখিয়েছেন। রাযী কাফফাল থেকে কাছাকাছি একটি অর্থ আনেন: তিনি যা সৃষ্টি করেছেন তার মালিক, তাতে যেমন চেয়েছেন তেমন ব্যবস্থা করেছেন, আর তাকে তার উপকারের পথ দেখিয়েছেন। এই জোড়া পাঠের বিস্তারিত আছে ৭৭:২৩ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Provision, Term or Destiny",
          "bn": "রিজিক, মেয়াদ, না পরিণতি"
        },
        "p": [
          {
            "en": "What was measured? The answers differ, and each has its holder. Mujahid, in al-Qurtubi, says wretchedness and happiness. Muqatil and al-Kalbi, in al-Baghawi, say that He measured for each thing its path. As-Suddi thinks of the womb: He measured the child's time there, nine months, or less, or more. 'Ata' speaks of animals: He made for each what is good for it, and guided it there. Another view, which al-Qurtubi and al-Baghawi give without a name, is that He measured out their provisions.",
            "bn": "কী মাপা হলো? উত্তর নানা রকম, আর প্রতিটির আলাদা প্রবক্তা আছেন। কুরতুবীর বর্ণনায় মুজাহিদ বলেন, দুর্ভাগ্য আর সৌভাগ্য। বাগাভীর বর্ণনায় মুকাতিল ও কালবী বলেন, প্রতিটি জিনিসের জন্য তার চলার পথ। সুদ্দীর মনে আসে মাতৃগর্ভ: সেখানে সন্তানের থাকার সময় তিনি মেপে দিয়েছেন, ৯ মাস, কখনো কম, কখনো বেশি। আতা বলেন প্রাণীদের কথা: প্রতিটির জন্য যা ভালো, তিনি তা রেখেছেন, আর তাকে সে দিকে পথ দেখিয়েছেন। আরেকটি মত কুরতুবী ও বাগাভী নাম ছাড়াই উল্লেখ করেন: তিনি তাদের রিজিক মেপে দিয়েছেন।"
          },
          {
            "en": "Others explain the word itself. Ma'arif al-Qur'an lists several senses, among them to measure, to balance and to decree, and takes the last of these here: nothing was made without purpose, and each thing was given the capacities that fit its task. Ibn 'Ashur goes back to miqdar, the quantity of a thing as it is found by length, volume, weight or number. Here, he says, it is used for the ordered way in which creatures are made: outward parts such as the hands, inward ones such as the heart, and the powers of the mind.",
            "bn": "অন্যরা শব্দটিকেই খুলে দেখান। মাআরিফুল কুরআন এর কয়েকটি অর্থ বলে, তার মধ্যে আছে মাপা, ভারসাম্য দেওয়া আর ফয়সালা করা। এখানে সে নেয় শেষেরটি। কোনো কিছুই উদ্দেশ্য ছাড়া বানানো হয়নি, আর প্রতিটিকে দেওয়া হয়েছে তার কাজের উপযোগী সামর্থ্য। ইবন আশূর ফিরে যান 'মিকদার' শব্দে, অর্থাৎ কোনো জিনিসের সেই পরিমাণ যা দৈর্ঘ্য, আয়তন, ওজন বা সংখ্যা দিয়ে ধরা যায়। তিনি বলেন, এখানে শব্দটি এসেছে সৃষ্টির সুশৃঙ্খল গড়ন বোঝাতে: হাতের মতো বাইরের অঙ্গ, হৃদয়ের মতো ভেতরের অঙ্গ, আর বোধ-বুদ্ধির শক্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "Pasture, Mate and Milk",
          "bn": "চারণ, সঙ্গী আর দুধ"
        },
        "p": [
          {
            "en": "And guided to what? Mujahid's saying, which at-Tabari gives with its chains, has two halves: He guided the human being to wretchedness and happiness, and the cattle to their pastures. Others said He guided the male to the female; al-Qurtubi records this as related from Ibn 'Abbas (RA), as-Suddi, Muqatil and al-Kalbi. On as-Suddi's other view the child is guided out of the womb. On the view about provisions, people are guided to their livelihood and wild animals to their grazing. A further unnamed view says He placed benefits in things and guided people to draw them out.",
            "bn": "আর কীসের দিকে পথ দেখালেন? মুজাহিদের কথাটি তাবারী সনদসহ আনেন, তার দুটি ভাগ: মানুষকে তিনি দেখিয়েছেন দুর্ভাগ্য ও সৌভাগ্যের পথ, আর গবাদি পশুকে তাদের চারণভূমির পথ। অন্যরা বলেছেন, তিনি পুরুষকে স্ত্রীর পথ দেখিয়েছেন। কুরতুবী লেখেন, এটি ইবন আব্বাস (রাঃ), সুদ্দী, মুকাতিল ও কালবী থেকে বর্ণিত। সুদ্দীর অন্য মতে, শিশুকে গর্ভ থেকে বেরোনোর পথ দেখানো হয়। রিজিকের মতটি ধরলে মানুষ পথ পায় জীবিকার, বুনো প্রাণী পায় চারণের। নাম ছাড়া আরেকটি মত: তিনি জিনিসের ভেতরে উপকার রেখেছেন, আর তা বের করে নেওয়ার উপায় মানুষকে দেখিয়েছেন।"
          },
          {
            "en": "Ibn 'Ashur draws the picture closest to daily life. When Allah measured the cow for giving milk, He inspired her to graze and to be tender to her calf, so that her milk would flow. When He measured the bee for making honey, He inspired her to feed on blossoms and fruits and to build her six-sided cells. When He measured the human being for speech, knowledge and craft, He guided him to put his thinking to use. The reflection on 16:68 stays with the bee. Here she is one example of a rule that covers every creature with sense.",
            "bn": "রোজকার জীবনের সবচেয়ে কাছের ছবিটা আঁকেন ইবন আশূর। আল্লাহ যখন গাভীকে দুধের জন্য মেপে দিলেন, তখন তার মনে ঢেলে দিলেন চরে খাওয়ার বোধ আর বাছুরের প্রতি মায়া, যাতে দুধ নামে। মৌমাছিকে যখন মধুর জন্য মেপে দিলেন, তখন তাকে শেখালেন ফুল আর ফল থেকে খেতে, আর ছয়কোনা খোপ গড়তে। মানুষকে যখন কথা, জ্ঞান আর কারিগরির জন্য মেপে দিলেন, তখন তাকে দেখালেন চিন্তা কাজে লাগানোর পথ। মৌমাছির কথা বিস্তারিত আছে ১৬:৬৮ আয়াতের আলোচনায়। এখানে সে একটা উদাহরণ মাত্র, নিয়মটা বোধসম্পন্ন সব প্রাণীর জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "How Wide the Guiding Goes",
          "bn": "এ পথ দেখানো কতদূর"
        },
        "p": [
          {
            "en": "At-Tabari, having set out two of these views, declines to shut either out. Allah made the statement about His guiding general, he says, and singled out no one meaning. He has guided people to the path of good and of evil, and He has guided males to females. So the words stay as wide as they are until a report comes that is strong enough to prove they were meant narrowly. To us it reads as a modest rule: where Allah has not narrowed a sentence, the reader should be slow to do it for Him.",
            "bn": "তাবারী এর মধ্যে দুটি মত তুলে ধরেন, তারপর কোনোটিকেই বাদ দেন না। তিনি বলেন, আল্লাহ তাঁর পথ দেখানোর কথাটি সাধারণভাবে বলেছেন, কোনো একটি অর্থে বেঁধে দেননি। মানুষকে তিনি ভালো ও মন্দের পথ দেখিয়েছেন, আবার পুরুষকে স্ত্রীর পথও দেখিয়েছেন। তাই কথাটি যত চওড়া, তত চওড়াই থাকবে, যতক্ষণ না এমন কোনো মজবুত বর্ণনা আসে যা বিশেষ অর্থ প্রমাণ করে। আমাদের চোখে নিয়মটা বিনয়ের: আল্লাহ যে বাক্যকে সরু করেননি, পাঠক যেন তা সরু করতে তাড়াহুড়া না করেন।"
          },
          {
            "en": "Others do draw lines, and not the same ones. Ar-Razi sorts all the views into two, guidance in religion and guidance in worldly good, and finds the first stronger, since the verbs before it already cover worldly good. Ibn 'Ashur keeps the guiding for creatures that perceive and will: a tree's fruiting is measured, he says, but the tree is not guided. Ma'arif al-Qur'an goes the other way and includes the sky, the earth and the stars, which it says possess a sense of their own, lower than man's. The three stand side by side here.",
            "bn": "অন্যরা সীমা টানেন, তবে একই জায়গায় নয়। রাযী সব মতকে দুই ভাগে ফেলেন: দ্বীনের পথ দেখানো, আর দুনিয়ার কল্যাণের পথ দেখানো। তাঁর কাছে প্রথমটি বেশি মজবুত, কারণ আগের ক্রিয়াগুলোতেই দুনিয়ার কল্যাণ এসে গেছে। ইবন আশূর পথ দেখানোকে রাখেন শুধু সেই সব প্রাণীর জন্য, যাদের বোধ ও ইচ্ছা আছে। গাছের ফল ধরাও মাপা, তিনি বলেন, কিন্তু গাছকে পথ দেখানো হয় না। মাআরিফুল কুরআন যায় উল্টো দিকে। আসমান, জমিন আর তারাকেও সে এর মধ্যে ধরে, আর বলে এদেরও এক ধরনের বোধ আছে, মানুষের চেয়ে নিচু স্তরের। তিনটি মতই এখানে পাশাপাশি থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "An Answer Given to Pharaoh",
          "bn": "ফেরাউনকে দেওয়া জবাব"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the verse beside the words of Musa (AS) to Pharaoh in 20:50: our Lord is He who gave each thing its form, then guided it. At-Tabari, on that verse, relays from Ibn 'Abbas (RA) what such guiding covers: a creature's mating, its food, its drink, its dwelling and its birth. Mujahid's words there are that He made every animal's form even, then guided it to what is good for it and taught it that. As we see it, an answer given in a tyrant's court could be checked in any stable.",
            "bn": "ইবন কাসীর আয়াতটি পড়েন ২০:৫০ আয়াতের পাশে, যেখানে মূসা (আঃ) ফেরাউনকে বলেন: আমাদের রব তিনি, যিনি প্রতিটি জিনিসকে তার আকৃতি দিয়েছেন, তারপর পথ দেখিয়েছেন। ওই আয়াতের ব্যাখ্যায় তাবারী ইবন আব্বাস (রাঃ) থেকে আনেন, এই পথ দেখানোর মধ্যে কী কী পড়ে: প্রাণীর মিলন, খাবার, পানীয়, বাসা আর জন্ম। সেখানে মুজাহিদের কথা হলো, তিনি প্রতিটি প্রাণীর গড়ন সুষম করেছেন, তারপর তার যা ভালো সে দিকে পথ দেখিয়েছেন আর তাকে তা শিখিয়েছেন। আমাদের মনে হয়, জালিমের দরবারে দেওয়া জবাবটা যেকোনো গোয়ালঘরে গিয়েই মিলিয়ে দেখা যেত।"
          },
          {
            "en": "Ibn Kathir's own gloss is brief: He set a measure, and guided the creatures to it. He supports it with a report in Sahih Muslim (2653), from 'Abdullah ibn 'Amr (RA). In gist, Allah set down the measures of all creatures fifty thousand years before He made the heavens and the earth; the wording is in the reflection on 85:19. The hadith speaks of the measuring and does not mention this verse. Ibn Kathir brings the two together; none of the other commentaries read here attaches a hadith to the verse.",
            "bn": "ইবন কাসীরের নিজের ব্যাখ্যা ছোট: তিনি এক পরিমাপ ঠিক করেছেন, আর সৃষ্টিকে সে দিকে পথ দেখিয়েছেন। এর পক্ষে তিনি আনেন সহীহ মুসলিমের একটি বর্ণনা (২৬৫৩), আবদুল্লাহ ইবন আমর (রাঃ) থেকে। সারকথা, আসমান-জমিন সৃষ্টির পঞ্চাশ হাজার বছর আগে আল্লাহ সমস্ত সৃষ্টির পরিমাপ লিখে রেখেছেন। হাদীসের ভাষ্য আছে ৮৫:১৯ আয়াতের আলোচনায়। হাদীসটি পরিমাপের কথা বলে, এ আয়াতের উল্লেখ করে না। দুটিকে পাশাপাশি এনেছেন ইবন কাসীর। এখানে পড়া অন্য কোনো তাফসীর আয়াতটির সঙ্গে হাদীস জোড়েনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Being Shown Is Not Being Pushed",
          "bn": "দেখানো মানে ঠেলে দেওয়া নয়"
        },
        "p": [
          {
            "en": "Some of these readings touch a tender place. If wretchedness was measured, was my wrongdoing forced on me? Al-Farra' understood the verse as He guided and He led astray, with one of the pair left unsaid, as 16:81 names the heat and not its opposite. Al-Wasiti, in al-Baghawi, says Allah measured happiness and wretchedness, then eased each group along its path. These are their words, given as theirs. Neither of them says here that a sinner was driven to sin against his will, and we ask the reader not to hear it. How decree and choice meet is not settled on this page.",
            "bn": "এর কোনো কোনো মত মনের নরম জায়গায় গিয়ে লাগে। দুর্ভাগ্যও যদি মাপা থাকে, তবে আমার গুনাহ কি আমার উপর চাপিয়ে দেওয়া? ফাররা আয়াতটি বুঝেছেন এভাবে: তিনি পথ দেখিয়েছেন, পথভ্রষ্টও করেছেন, তবে জোড়ার একটি অনুক্ত। যেমন ১৬:৮১ আয়াতে পোশাকের কথায় গরমের উল্লেখ আছে, তার বিপরীতটির নেই। বাগাভীর বর্ণনায় ওয়াসিতী বলেন, আল্লাহ সৌভাগ্য ও দুর্ভাগ্য মেপে দিয়েছেন, তারপর প্রতিটি দলের জন্য তার পথে চলা সহজ করেছেন। কথাগুলো তাঁদের, তাঁদের নামেই বলা হলো। গুনাহগারকে তার ইচ্ছার বিরুদ্ধে গুনাহে ঠেলে দেওয়া হয়েছে, এ কথা এখানে তাঁদের কেউ বলেননি। পাঠকের কাছে আমাদের অনুরোধ, তা যেন শুনে না বসেন। তাকদীর আর মানুষের বেছে নেওয়া কীভাবে মেলে, এ পাতায় তার মীমাংসা করা হয়নি।"
          },
          {
            "en": "Ar-Razi passes on from Qatada, without a chain, a saying on this very word that speaks to the fear. Allah, he said, never compelled a servant to disobedience or to error, never approved it for him and never commanded it; He approved obedience, commanded it, and forbade disobedience. Ar-Razi also explains the reading about good and evil: the human being was made able to sense, to understand, and to step forward or hold back, and he cites 76:3. Al-Qurtubi records one more sense, that He guided may mean He called to faith, as in 42:52, and that call went out to everyone.",
            "bn": "ঠিক এই শব্দটি নিয়েই রাযী সনদ ছাড়া কাতাদার একটি কথা আনেন, যা ওই ভয়টা নিয়েই কথা বলে। কাতাদা বলেন, আল্লাহ কোনো বান্দাকে নাফরমানি বা পথভ্রষ্টতায় বাধ্য করেননি, তার জন্য তা পছন্দ করেননি, তার আদেশও দেননি। তিনি পছন্দ করেছেন আনুগত্য, আদেশ দিয়েছেন তারই, আর নিষেধ করেছেন নাফরমানি। ভালো ও মন্দের পথ দেখানোর মতটিও রাযী বুঝিয়ে দেন: মানুষকে এমন বানানো হয়েছে যে সে টের পায়, বোঝে, এগোতে পারে, আবার থেমেও যেতে পারে। তিনি ৭৬:৩ আয়াত উল্লেখ করেন। কুরতুবী আরেকটি অর্থও লিখেছেন: পথ দেখানো মানে হতে পারে ঈমানের দিকে ডাকা, যেমন ৪২:৫২ আয়াতে। আর সে ডাক পৌঁছেছে সবার কাছে।"
          },
          {
            "en": "The people around the Prophet ﷺ had the same worry. In a general narration, not tied to this verse, they asked him whether to lean on what was written and leave off work. In gist, he told them to keep working, for each would find the deeds of his destination made easy (Sahih al-Bukhari 4946; the wording is at 92:7). Our own reflection: what was written is hidden from me, and what I was shown is not. So I cannot blame the decree for my wrong, nor call any living person wretched. Nothing in these readings calls an illness or a loss a punishment. And I can turn back today.",
            "bn": "নবী ﷺ-এর পাশে থাকা মানুষদেরও একই দুশ্চিন্তা হয়েছিল। একটি সাধারণ বর্ণনায়, যা এ আয়াতের সঙ্গে যুক্ত নয়, তাঁরা তাঁকে জিজ্ঞেস করেন, যা লেখা আছে তার উপর ভরসা করে আমল ছেড়ে দেবেন কি না। সারকথা, তিনি আমল চালিয়ে যেতে বলেন, কারণ যার যে গন্তব্য, সেখানকার আমল তার জন্য সহজ হয়ে যায় (সহীহ বুখারী ৪৯৪৬; ভাষ্য আছে ৯২:৭ আয়াতের আলোচনায়)। এরপরের কথা আমাদের নিজেদের। কী লেখা আছে, তা আমার অজানা। আমাকে কী দেখানো হয়েছে, তা অজানা নয়। তাই নিজের গুনাহের দায় তাকদীরের উপর চাপাতে পারি না। জীবিত কাউকে হতভাগাও বলতে পারি না। এসব মতের কোনোটিতে অসুখ বা হারানোকে শাস্তি বলা হয়নি। আর আজই ফিরে আসতে পারি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wide Door of Wonder",
          "bn": "বিস্ময়ের খোলা দরজা"
        },
        "p": [
          {
            "en": "A further reading turns the guiding towards Allah Himself. He guided them, al-Qurtubi records, by His acts to His oneness, and to His being Knowing and Powerful. To our eyes, creatures that find their way then become signposts. Al-Qurtubi himself lingers over such guiding. What people are led to in their food and medicine, their worldly affairs and their religion, and what beasts, birds and crawling things are inspired to do, is a wide door that no describer can exhaust. Then he breaks into praise: so glory to my Lord, the Most High. That is the very glorifying 87:1 asks for.",
            "bn": "আরেকটি মত পথ দেখানোকে ঘুরিয়ে দেয় স্বয়ং আল্লাহর দিকে। কুরতুবী লেখেন: তিনি তাঁর কাজ দিয়ে তাদের দেখিয়েছেন তাঁর তাওহীদের পথ, দেখিয়েছেন যে তিনি সর্বজ্ঞ, সর্বশক্তিমান। আমাদের চোখে, পথ খুঁজে পাওয়া প্রাণীরাই তখন হয়ে ওঠে পথের নিশানা। এমন পথ দেখানোর কথায় কুরতুবী নিজেও একটু দাঁড়ান। খাবার ও ওষুধে, দুনিয়া ও দ্বীনের কাজে মানুষ যত পথ পায়, আর পশু, পাখি ও পোকামাকড়ের মনে যা ঢেলে দেওয়া হয়, তা এক চওড়া দরজা। কোনো বর্ণনাকারী তা বলে শেষ করতে পারে না। তারপর তাঁর কলমে প্রশংসা চলে আসে: অতএব পবিত্র আমার রব, যিনি সর্বোচ্চ। ৮৭:১ আয়াত তো এই তাসবীহই চেয়েছে।"
          },
          {
            "en": "He adds something he heard from one of his teachers: who created and proportioned, who measured and guided, is the explanation of the highness that befits Allah over all His creatures. On that hearing, these clauses tell us what the word al-A'la means. Ma'arif al-Qur'an brings the thought to human skill: people can put created things to use, yet the ability to do so is itself a gift. We would add that the verse is no forecast of any discovery. It asks the one who discovers to remember who gave the mind that did it.",
            "bn": "নিজের এক শিক্ষকের কাছে শোনা একটি কথাও তিনি যোগ করেন: যিনি সৃষ্টি করে সুঠাম করেছেন, মেপে দিয়ে পথ দেখিয়েছেন, এ কথাগুলোই সেই উচ্চতার ব্যাখ্যা, যা সমস্ত সৃষ্টির উপর আল্লাহর শানের উপযুক্ত। এভাবে শুনলে আল-আ'লা শব্দের মানে বলে দেয় এ বাক্যগুলোই। মাআরিফুল কুরআন কথাটা নিয়ে আসে মানুষের দক্ষতায়: মানুষ সৃষ্ট জিনিস কাজে লাগাতে পারে, কিন্তু সেই সামর্থ্যও দান। আমরা যোগ করি, আয়াতটি কোনো আবিষ্কারের আগাম খবর নয়। যে আবিষ্কার করে, তাকে সে মনে করিয়ে দেয়, আবিষ্কারের মেধাটা কে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Led Before I Could Ask",
          "bn": "চাওয়ার আগেই পাওয়া পথ"
        },
        "p": [
          {
            "en": "Ibn 'Ashur ties these verses to what the surah goes on to tell the Prophet ﷺ. He who shaped him to fit the message he was made to carry would not fail to ready him to keep what was revealed; so come 87:6 and 87:8. Our own thought: for the rest of us the order of the two verbs is a reason for trust. He who asks something of me has already given me the means to begin, and showed me much before I had words to ask.",
            "bn": "সূরা এরপর নবী ﷺ-কে যা বলে, ইবন আশূর এ আয়াতগুলোকে তার সঙ্গে জোড়েন। যিনি তাঁকে রিসালাতের ভার বইবার উপযোগী করে গড়েছেন, তিনি ওহী ধরে রাখার জন্যও তাঁকে প্রস্তুত করবেন। তাই আসে ৮৭:৬ ও ৮৭:৮ আয়াত। আমাদের নিজেদের ভাবনা: বাকি সবার জন্য ক্রিয়া দুটির এই ক্রম ভরসার কারণ। যিনি আমার কাছে কিছু চান, শুরু করার সামর্থ্য তিনি আগেই দিয়ে রেখেছেন। আর চাওয়ার ভাষা শেখার আগেই আমাকে কত কিছু দেখিয়ে দিয়েছেন।"
          },
          {
            "en": "And there is still asking to do. A general narration in Sahih Muslim (2725) has the Prophet ﷺ teach 'Ali (RA) to ask Allah for guidance and, while asking, to picture finding the road; its wording is in the reflection on 26:78. The cattle in Mujahid's saying are led to pasture. I was given a tongue as well, to ask with. So today I can thank Him for one thing I have always known how to do, and ask Him for help with one right thing I have been shown and keep putting off.",
            "bn": "তবু চাওয়ার কাজটা বাকি থাকে। সহীহ মুসলিমের একটি সাধারণ বর্ণনায় (২৭২৫) নবী ﷺ আলী (রাঃ)-কে শেখান আল্লাহর কাছে হিদায়াত চাইতে, আর চাওয়ার সময় পথ খুঁজে পাওয়ার ছবিটা মনে রাখতে। তার ভাষ্য আছে ২৬:৭৮ আয়াতের আলোচনায়। মুজাহিদের কথায় গবাদি পশু তার চারণভূমির পথ পায়। আমাকে চাওয়ার জন্য একটা জিহ্বাও দেওয়া হয়েছে। তাই আজ এমন একটা জিনিসের জন্য শুকরিয়া আদায় করতে পারি, যা আমি বরাবরই পারি। আর সাহায্য চাইতে পারি এমন একটা ভালো কাজে, যার পথ আমাকে দেখানো হয়েছে, অথচ আমি কেবলই পিছিয়ে দিচ্ছি।"
          }
        ]
      }
    ]
  },
  "87:4": {
    "sections": [
      {
        "h": {
          "en": "A Third Clause of Praise",
          "bn": "প্রশংসার তৃতীয় বাক্য"
        },
        "p": [
          {
            "en": "Wa-lladhi akhraja al-mar'a: and who brings out the pasture. Three Arabic words, and the third time the surah opens a clause with alladhi, the One who. The command in 87:1 was to glorify the name of your Lord, the Most High, and the clauses that follow say who that Lord is. He created and proportioned (87:2), He measured out and guided (87:3), and now He brings out the pasture. The line moves from the making of every creature to the food laid out for it, and every step of it describes Allah.",
            "bn": "ওয়াল্লাযী আখরাজাল মারআ: আর যিনি চারণভূমি বের করেছেন। আরবিতে মাত্র তিনটি শব্দ। সূরাটি এ নিয়ে তৃতীয়বার একটি বাক্য শুরু করল আল্লাযী দিয়ে, অর্থাৎ যিনি। ৮৭:১ আয়াতের হুকুম ছিল আপনার মহান রবের নামের পবিত্রতা ঘোষণা করা। এর পরের বাক্যগুলো জানিয়ে দেয়, সেই রব কে। তিনি সৃষ্টি করেছেন ও সুঠাম করেছেন (৮৭:২), তিনি পরিমাপ ঠিক করেছেন ও পথ দেখিয়েছেন (৮৭:৩), আর এখন তিনি চারণভূমি বের করেন। কথার ধারা এগোয় প্রতিটি সৃষ্টিকে বানানো থেকে তার জন্য সাজিয়ে রাখা খাবারের দিকে। আর এর প্রতিটি ধাপই আল্লাহর পরিচয়।"
          },
          {
            "en": "The noun al-mar'a comes from the root r-'-y, the root of grazing and tending flocks. Ma'arif al-Qur'an explains it as pasturage: land with grass growing on it, used for animals to graze. The same root gives the command in 20:54, kulu wa-r'aw an'amakum, eat and pasture your livestock. The verb and the noun of our verse stand together again in 79:31, akhraja minha ma'aha wa mar'aha, where the earth's water and its pasture are both said to be brought out of it. Here the word carries the article: the pasture, something every listener already knows.",
            "bn": "আল-মারআ শব্দের ধাতু র-আ-ই, যার সঙ্গে জড়িয়ে আছে পশু চরানো আর দেখাশোনার অর্থ। মাআরিফুল কুরআন এর ব্যাখ্যা দেয় চারণভূমি হিসেবে: যে জমিতে ঘাস গজায় আর পশুরা সেখানে চরে খায়। একই ধাতু থেকে এসেছে ২০:৫৪ আয়াতের হুকুম, কুলূ ওয়ারআও আনআমাকুম: তোমরা খাও আর তোমাদের পশু চরাও। আমাদের আয়াতের ক্রিয়া আর বিশেষ্য দুটো আবার একসঙ্গে এসেছে ৭৯:৩১ আয়াতে, আখরাজা মিনহা মাআহা ওয়া মারআহা। সেখানে বলা হয়েছে, পৃথিবী থেকে তার পানি আর তার চারণভূমি দুটোই বের করা হয়েছে। এখানে শব্দটি এসেছে নির্দিষ্ট রূপে: সেই চারণভূমি, যা প্রত্যেক শ্রোতার চেনা।"
          }
        ]
      },
      {
        "h": {
          "en": "How Far the Pasture Reaches",
          "bn": "চারণভূমির সীমা কতদূর"
        },
        "p": [
          {
            "en": "At-Tabari reads the verse with the herd in view: and who brought out of the earth the pasture of livestock, of the kinds of plants and the varieties of grasses. He says the people of interpretation said the same, and gives two early voices. Abu Razin answered with a single word: plants. Qatada said: plants, as you have seen, between yellow, red and white. Al-Baghawi keeps the grazing animals in his gloss as well: He grew the herbage and whatever the livestock graze on, green, yellow, red and white.",
            "bn": "তাবারী আয়াতটি পড়েন পশুর পালকে সামনে রেখে: আর যিনি মাটি থেকে বের করেছেন গবাদি পশুর চারণ, নানা জাতের উদ্ভিদ আর নানা রকমের ঘাস। তিনি বলেন, তাফসীরকারেরাও এ কথাই বলেছেন, আর প্রমাণ হিসেবে আনেন প্রথম যুগের দুজনের কথা। আবু রাযীন উত্তর দিয়েছিলেন এক শব্দে: উদ্ভিদ। কাতাদা বলেছিলেন: উদ্ভিদ, যেমনটা তোমরা দেখেছ, হলুদ, লাল আর সাদায় মেশানো। বাগাভীর ব্যাখ্যাতেও চরে খাওয়া পশুরা আছে: তিনি উদ্গত করেছেন ঘাস আর গবাদি পশু যা কিছু চরে খায়, সবুজ, হলুদ, লাল আর সাদা।"
          },
          {
            "en": "Other commentators draw the circle wider. Ibn Kathir, in his Arabic tafsir, gives a single line: from all kinds of plants and crops, so the fields that people sow fall within the word too. Al-Qurtubi says: the plants and green herbage. As-Sa'di widens it furthest. Allah sent down water from the sky, he writes, and grew with it many kinds of plants and abundant herbage, and people, beasts and every animal grazed in it. The Muyassar, reading 87:2 to 87:5 together, says simply: who grew the green pasture.",
            "bn": "অন্য তাফসীরকারেরা বৃত্তটা আরও বড় করে আঁকেন। ইবন কাসীর তাঁর আরবি তাফসীরে এক লাইনে বলেন: সব রকমের উদ্ভিদ আর ফসল থেকে। তাহলে মানুষের বোনা খেতও এ শব্দের ভেতরে পড়ে। কুরতুবী বলেন: উদ্ভিদ আর সবুজ ঘাস। সবচেয়ে বড় করে দেখেন সা'দী। তিনি লেখেন, আল্লাহ আকাশ থেকে পানি নামিয়েছেন, তা দিয়ে নানা জাতের উদ্ভিদ আর প্রচুর ঘাস জন্মিয়েছেন, আর তাতে চরে খেয়েছে মানুষ, পশু আর প্রতিটি প্রাণী। মুয়াসসার ৮৭:২ থেকে ৮৭:৫ একসঙ্গে পড়ে সংক্ষেপে বলে: যিনি জন্মিয়েছেন সবুজ চারণ।"
          },
          {
            "en": "So the same word is drawn at different widths. For at-Tabari and al-Baghawi it is what livestock graze; for Ibn Kathir it takes in every plant and crop; for as-Sa'di people as well as every animal feed from it. The fetched texts do not argue the point with one another. Each simply sets the line in a different place, and this article leaves each line where its author drew it. What all of them share is the verb: whatever the pasture includes, it is Allah who brings it out.",
            "bn": "একই শব্দের সীমা তাই একেকজনের কাছে একেক রকম। তাবারী আর বাগাভীর কাছে এটা গবাদি পশুর চারণ। ইবন কাসীরের কাছে এতে আছে সব উদ্ভিদ আর ফসল। সা'দীর কাছে এখান থেকে খায় মানুষও, প্রতিটি প্রাণীও। যে লেখাগুলো আমরা পড়েছি, সেখানে তাঁরা এ নিয়ে একে অপরের সঙ্গে তর্ক করেননি। প্রত্যেকে কেবল সীমারেখাটা টেনেছেন ভিন্ন জায়গায়, আর এই প্রবন্ধ প্রত্যেকের রেখা সেখানেই রেখে দিচ্ছে, যেখানে তিনি টেনেছেন। তবে সবার মধ্যে মিল ক্রিয়াটিতে। চারণভূমির ভেতরে যা-ই থাকুক, তা বের করে আনেন আল্লাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "As You Have Seen",
          "bn": "যেমনটা তোমরা দেখেছ"
        },
        "p": [
          {
            "en": "Qatada's gloss carries a small appeal inside it: kama ra'aytum, as you have seen. He does not so much define the pasture as send the listener to his own eyes. Plants between yellow, red and white are not a claim to be taken on trust; they are a hillside anyone can go and look at. That is how this part of the surah works. The glory owed to the Most High is tied, clause by clause, to things in plain view: a proportioned body, a creature finding its way, and a field.",
            "bn": "কাতাদার ব্যাখ্যার ভেতরে ছোট্ট একটা আহ্বান লুকিয়ে আছে: কামা রাআইতুম, যেমনটা তোমরা দেখেছ। তিনি চারণভূমির সংজ্ঞা দিতে বসেননি, বরং শ্রোতাকে পাঠিয়ে দিয়েছেন তার নিজের চোখের কাছে। হলুদ, লাল আর সাদায় মেশানো উদ্ভিদ এমন কোনো দাবি নয় যা না দেখে মেনে নিতে হয়। যে কেউ গিয়ে পাহাড়ের ঢালে তাকালেই দেখতে পায়। সূরার এ অংশটা এভাবেই কথা বলে। মহান রবের যে পবিত্রতা ঘোষণা করতে বলা হয়েছে, তা একটার পর একটা বাক্যে বাঁধা পড়েছে চোখের সামনের জিনিসের সঙ্গে: সুঠাম দেহ, পথ খুঁজে নেওয়া প্রাণী, আর একটা মাঠ।"
          },
          {
            "en": "The word was at home in the speech of the Arabs. Al-Qurtubi, after glossing it as plants and green herbage, quotes a line of verse in which it appears: pasture may grow over the dung-heaps of the soil, while the rancours of souls remain just as they were. The line is a witness to the word in use, the pasture as what springs up over old ground. It is quoted here for that alone. The verse of 87:4 speaks of a field, and nothing in this article is built on the poet's comparison with the heart.",
            "bn": "আরবদের মুখের ভাষায় শব্দটি খুব চেনা ছিল। কুরতুবী একে উদ্ভিদ আর সবুজ ঘাস বলে ব্যাখ্যা করার পর এক কবির একটি পঙক্তি উদ্ধৃত করেন, যেখানে শব্দটি এসেছে। তার ভাব এরকম: মাটির পুরোনো আবর্জনার স্তূপের উপরেও চারণ গজিয়ে ওঠে, অথচ মনের ভেতরের বিদ্বেষ যেমন ছিল তেমনই থেকে যায়। পঙক্তিটি সাক্ষ্য দেয়, শব্দটি ব্যবহার হতো পুরোনো মাটির উপর গজিয়ে ওঠা চারণ বোঝাতে। এখানে এটি আনা হয়েছে শুধু সেই কারণেই। ৮৭:৪ আয়াত কথা বলছে একটা মাঠের, আর কবির ওই মনের তুলনার উপর এই প্রবন্ধ কিছুই দাঁড় করায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Guidance That Feeds",
          "bn": "যে হিদায়াত মুখে খাবার তোলে"
        },
        "p": [
          {
            "en": "As-Sa'di explains why a field follows a verse about guidance. On 87:3 he writes that Allah measured out a measuring which every measured thing follows, and guided all creatures to it. His comment on 87:4 then opens: this is the general guidance, whose content is that He guided every creature to what is good for it, and in it His worldly blessings are mentioned. That, he says, is why the verse goes on: and who brings out the pasture. The pasture is the first worldly blessing the guidance reaches.",
            "bn": "মাঠের কথা কেন হিদায়াতের আয়াতের পরেই এল, সা'দী তা বুঝিয়ে দেন। ৮৭:৩ আয়াতে তিনি লেখেন, আল্লাহ এমন এক পরিমাপ ঠিক করেছেন যা মেনে চলে প্রতিটি পরিমিত বস্তু, আর সব সৃষ্টিকে তিনি সেই পথ দেখিয়েছেন। ৮৭:৪ আয়াতে তাঁর ব্যাখ্যা শুরু হয় এভাবে: এ হলো সাধারণ হিদায়াত, যার সারকথা হলো, তিনি প্রতিটি সৃষ্টিকে তার কল্যাণের পথ দেখিয়েছেন। আর এখানে তাঁর দুনিয়াবি নিয়ামতের কথা আসে। সা'দী বলেন, এ কারণেই আয়াতটি বলে: আর যিনি চারণভূমি বের করেছেন। হিদায়াত প্রথম যে দুনিয়াবি নিয়ামতে গিয়ে পৌঁছায়, তা এই চারণভূমি।"
          },
          {
            "en": "Ibn Kathir's English abridgement, on 87:3, gives Mujahid's words: He guided man to distress and happiness, and He guided the cattle to their pastures. Ibn Kathir sets beside that verse the words of Musa (AS) to Fir'awn in 20:50: our Lord is He who gave each thing its form and then guided it. Read in this order, 87:4 completes the picture from the other side. The animal is guided towards its grazing, and the grazing is brought out of the ground to meet it. Neither half is left to chance.",
            "bn": "ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণে ৮৭:৩ আয়াতের ব্যাখ্যায় মুজাহিদের কথা আছে: তিনি মানুষকে দেখিয়েছেন দুর্ভাগ্য আর সৌভাগ্যের পথ, আর গবাদি পশুকে দেখিয়েছেন তাদের চারণভূমির পথ। ইবন কাসীর ওই আয়াতের পাশে রাখেন ফিরআউনের প্রতি মূসা (আঃ)-এর কথা, ২০:৫০ আয়াতে: আমাদের রব তিনি, যিনি প্রতিটি বস্তুকে তার আকৃতি দিয়েছেন, তারপর পথ দেখিয়েছেন। এই ক্রমে পড়লে ৮৭:৪ আয়াত ছবিটা অন্য দিক থেকে পূর্ণ করে। পশুকে পথ দেখানো হয় তার চারণের দিকে, আর চারণকে মাটি থেকে বের করে আনা হয় তার সামনে। দুটোর কোনোটাই দৈবের হাতে ছাড়া নয়।"
          },
          {
            "en": "The Muyassar, reading the four verses as one passage, keeps the same chain in a single breath. He created the creatures and perfected their making, He measured out all that is measured and guided every creature to what suits it, and He grew the green pasture. Seen this way, provision is not a new subject that interrupts talk of guidance. It is guidance made visible. The bread, the milk and the vegetables on an ordinary table stand at the far end of that chain, however many hands they pass through.",
            "bn": "মুয়াসসার চারটি আয়াত এক অংশ হিসেবে পড়ে আর একই শিকল এক নিঃশ্বাসে ধরে রাখে। তিনি সৃষ্টিকুল বানিয়েছেন আর সুন্দর করে গড়েছেন, তিনি সব পরিমিত বস্তুর পরিমাপ ঠিক করেছেন আর প্রতিটি সৃষ্টিকে তার উপযোগী পথ দেখিয়েছেন, আর তিনি জন্মিয়েছেন সবুজ চারণ। এভাবে দেখলে রিজিক নতুন কোনো প্রসঙ্গ নয়, যা হিদায়াতের কথার মাঝে ঢুকে পড়েছে। রিজিক হলো চোখে দেখা হিদায়াত। সাধারণ এক দস্তরখানের রুটি, দুধ আর সবজি সেই শিকলেরই শেষ মাথায় দাঁড়িয়ে আছে, মাঝখানে যত হাত ঘুরেই আসুক না কেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Youth Measured Out",
          "bn": "মেপে দেওয়া যৌবন"
        },
        "p": [
          {
            "en": "As-Sa'di does not stop at the green. In the same comment on 87:4 he goes on: then, after it had completed the youth that was measured for it, its plants withered and its herbage dried. The word measured reaches back to 87:3. Even the length of the pasture's freshness belongs to the measuring with which this passage began. The Muyassar gives the whole arc in one line: He grew the green pasture, then afterwards made it dry, altered, broken stubble. The field is a gift, and it is also a lifetime.",
            "bn": "সা'দী সবুজে এসে থামেন না। ৮৭:৪ আয়াতের একই ব্যাখ্যায় তিনি আরও বলেন: তারপর তার জন্য যে যৌবন মেপে দেওয়া হয়েছিল তা পূর্ণ হলে তার গাছ নুয়ে পড়ে, ঘাস শুকিয়ে যায়। মেপে দেওয়া কথাটা ফিরে যায় ৮৭:৩ আয়াতের দিকে। চারণভূমি কতদিন তাজা থাকবে, সেটাও সেই পরিমাপেরই অংশ, যা দিয়ে এ অংশের শুরু। মুয়াসসার পুরো বৃত্তটা এক লাইনে বলে: তিনি সবুজ চারণ জন্মিয়েছেন, তারপর একে বানিয়েছেন শুকনো, বিবর্ণ, ভাঙা খড়কুটো। মাঠ তাই একটা দান, আবার একটা গোটা জীবনকালও।"
          },
          {
            "en": "The next verse, 87:5, completes the sentence: fa-ja'alahu ghutha'an ahwa, then makes it dark stubble. At-Tabari defines ghutha' as plants that have dried and withered so that the wind carries them off, and ahwa as a blackness after whiteness or green, from extreme dryness. Ibn 'Abbas said, in at-Tabari and Ibn Kathir: dry and altered. Mujahid said: black. Qatada said: it turns dry after being green. Al-Qurtubi adds that ghutha' is what a torrent throws up on the sides of a valley, and his comment closes: a parable Allah struck for the disbelievers, of this world passing after its bloom.",
            "bn": "পরের আয়াত ৮৭:৫ বাক্যটি শেষ করে: ফাজাআলাহু গুসাআন আহওয়া, তারপর তাকে বানান কালচে খড়কুটো। তাবারীর সংজ্ঞায় গুসা হলো সেই উদ্ভিদ যা শুকিয়ে মরে গেছে, ফলে বাতাস তাকে উড়িয়ে নেয়। আর আহওয়া হলো সাদা বা সবুজের পরে আসা কালচে রং, যা আসে প্রচণ্ড শুকিয়ে যাওয়া থেকে। ইবন আব্বাস বলেছেন, তাবারী ও ইবন কাসীরের বর্ণনায়: শুকনো, বদলে যাওয়া। মুজাহিদ বলেছেন: কালো। কাতাদা বলেছেন: সবুজের পর তা শুকনো হয়ে যায়। কুরতুবী যোগ করেন, গুসা হলো বানের পানি উপত্যকার দুই পাশে যা ছুড়ে ফেলে। তাঁর ব্যাখ্যা শেষ হয় এ কথায়: এটা আল্লাহর দেওয়া এক দৃষ্টান্ত, কাফিরদের জন্য, যে দুনিয়া তার সজীবতার পরে বিদায় নেয়।"
          },
          {
            "en": "One reading carries a word of 87:5 back into 87:4. At-Tabari reports that some scholars of Arabic took ahwa to describe the pasture as it is brought out: who brought out the pasture dark green, then made it stubble. They cited a line of Dhu r-Rumma in which a meadow is called hawwa'. At-Tabari rejects this, since the words make sound sense where they stand and the interpreters read them otherwise; Ibn Kathir relays his verdict. Al-Qurtubi records both without choosing: ahwa may describe the pasture, dark from its greenness, or the stubble after it. The disagreement stands.",
            "bn": "একটি পাঠ ৮৭:৫ আয়াতের একটি শব্দকে ৮৭:৪ আয়াতে টেনে আনে। তাবারী জানান, আরবি ভাষার কিছু পণ্ডিত মনে করতেন, আহওয়া শব্দটি বের হওয়ার মুহূর্তের চারণভূমির বর্ণনা। তখন অর্থ দাঁড়ায়: যিনি চারণভূমি বের করেছেন গাঢ় সবুজ রূপে, তারপর তাকে খড়কুটো বানিয়েছেন। তাঁরা প্রমাণ দিতেন যুর রুম্মার এক পঙক্তি থেকে, যেখানে একটি সবুজ বাগিচাকে বলা হয়েছে হাওয়া। তাবারী এ মত গ্রহণ করেননি। তাঁর যুক্তি, শব্দগুলো যেখানে আছে সেখানেই সঠিক অর্থ দেয়, আর তাফসীরকারেরা অন্যভাবে পড়েছেন। ইবন কাসীর তাঁর এ রায় উদ্ধৃত করেন। কুরতুবী কোনোটি বেছে না নিয়ে দুটোই উল্লেখ করেন: আহওয়া হতে পারে চারণের বর্ণনা, সবুজের গাঢ়তায় যা কালচে, অথবা পরের খড়কুটোর। মতভেদটি মতভেদ হিসেবেই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Your Own Body in the Field",
          "bn": "মাঠের ভেতরে নিজের শরীর"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an reads the two verses as a picture of divine power and wisdom in vegetation. He grows the green growth, then gradually turns it dark, and it loses its freshness. Then it turns the reader towards himself: this directs man's attention also to his own end. The body that radiates health, beauty, smartness and alertness is a gift from Allah, it says, but its term of life is limited, and in the end it will be over. The field becomes a mirror held up to whoever is looking at it.",
            "bn": "মাআরিফুল কুরআন আয়াত দুটিকে দেখে উদ্ভিদজগতে আল্লাহর কুদরত আর হিকমতের ছবি হিসেবে। তিনি সবুজ গাছপালা জন্মান, তারপর ধীরে ধীরে তাকে কালচে করে দেন, আর তার সজীবতা চলে যায়। এরপর মাআরিফুল কুরআন পাঠককে ফিরিয়ে আনে তার নিজের দিকে। এ আয়াত মানুষের চোখ ঘুরিয়ে দেয় তার নিজের পরিণতির দিকেও। সুস্বাস্থ্য, সৌন্দর্য, চটপটে ভাব আর সজাগ মন নিয়ে ঝলমলে যে শরীর, তা আল্লাহর দান। কিন্তু তার আয়ু বাঁধা, একদিন তা শেষ হবেই। যে মাঠের দিকে তাকায়, মাঠটা তার সামনেই আয়না হয়ে দাঁড়ায়।"
          },
          {
            "en": "The Qur'an draws the same picture at greater length elsewhere. In 18:45 the life of this world is like rain sent down from the sky; the plants of the earth mingle with it, and then it becomes hashim, dry fragments that the winds scatter. Hashim is the very word at-Tabari and the Muyassar use to explain the stubble of 87:5. In 57:20 and 39:21 the growth turns yellow and then becomes debris. Surat al-A'la gives the shortest form of the image: two verses, three words each, a whole season.",
            "bn": "কুরআন অন্য জায়গায় একই ছবি আরও বিস্তারে এঁকেছে। ১৮:৪৫ আয়াতে দুনিয়ার জীবন যেন আকাশ থেকে নামা বৃষ্টি। জমিনের গাছপালা তার সঙ্গে মিশে ঘন হয়ে ওঠে, তারপর হয়ে যায় হাশীম, শুকনো ভাঙা টুকরো, যা বাতাস উড়িয়ে নেয়। ৮৭:৫ আয়াতের খড়কুটো বোঝাতে তাবারী আর মুয়াসসার ঠিক এই হাশীম শব্দটিই ব্যবহার করেছেন। ৫৭:২০ ও ৩৯:২১ আয়াতে ফসল হলুদ হয়ে যায়, তারপর খড়কুটোয় পরিণত হয়। সূরা আল-আ'লা দিয়েছে এই ছবির সবচেয়ে ছোট রূপ: দুটি আয়াত, প্রতিটিতে তিনটি শব্দ, আর তাতেই একটা গোটা মৌসুম।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks With an Address",
          "bn": "শুকরিয়ার ঠিকানা"
        },
        "p": [
          {
            "en": "None of the tafsirs fetched for this verse attaches a hadith to it, so it is read here from its own words, its neighbours and its commentators. Its first demand is simple: to notice. The pasture is among the most ordinary things in the world, and for that very reason it is easy to stop seeing it. The milk, meat and bread that reach a home come, one way or another, from grazing land and sown fields. The verse names the One who brings them out, so that thanks has somewhere to go.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। তাই এখানে আয়াতটি পড়া হচ্ছে তার নিজের শব্দ, আশপাশের আয়াত আর তাফসীরকারদের কথা দিয়ে। এর প্রথম দাবিটা সহজ: খেয়াল করা। চারণভূমি দুনিয়ার সবচেয়ে সাধারণ জিনিসগুলোর একটি, আর ঠিক এ কারণেই একসময় তা আর চোখে পড়ে না। ঘরে যে দুধ, গোশত আর রুটি আসে, কোনো না কোনো পথে তা আসে চারণভূমি আর বোনা খেত থেকে। আয়াতটি নাম নিচ্ছে তাঁর, যিনি এগুলো বের করেন, যাতে শুকরিয়া তার ঠিকানা খুঁজে পায়।"
          },
          {
            "en": "That noticing can take a practical shape. Before a meal, the food can be traced back a step at a time to the ground, and from the ground to the One who brought it out. Walking past grass after rain, a believer can recognise one of the reasons the surah gives for glorifying his Lord. And since as-Sa'di's reading has people, beasts and every animal grazing in the pasture, the verse also widens the circle of mercy: the animals that feed us are themselves fed, by the same Lord.",
            "bn": "এই খেয়াল করার একটা বাস্তব রূপ আছে। খাওয়ার আগে খাবারটাকে ধাপে ধাপে পেছনে নিয়ে যাওয়া যায় মাটি পর্যন্ত, আর মাটি থেকে তাঁর কাছে, যিনি একে বের করে এনেছেন। বৃষ্টির পরে ঘাসের পাশ দিয়ে হাঁটার সময় একজন মুমিন চিনে নিতে পারেন, রবের পবিত্রতা ঘোষণার পেছনে সূরাটি যে কারণগুলো দিয়েছে, এ তার একটি। আর সা'দীর পাঠে যেহেতু মানুষ, পশু আর প্রতিটি প্রাণী এ চারণভূমিতে খায়, আয়াতটি রহমতের বৃত্তটাও বড় করে দেয়। যে পশুরা আমাদের খাওয়ায়, তাদেরও খাওয়ান সেই একই রব।"
          }
        ]
      },
      {
        "h": {
          "en": "Glory Spoken Over Grass",
          "bn": "ঘাসের উপর উচ্চারিত তাসবীহ"
        },
        "p": [
          {
            "en": "The passage began with a command to glorify the name of the Most High, and the Muyassar, reading the passage, explains the glorifying as declaring His name free of any partner and any shortcoming, in a way that befits His greatness. The pasture serves that command well. It has a youth that is measured and an end that arrives on time. The One who brings it out is described by neither. Every field that greens and fades is a small lesson in the difference between the gift and the Giver.",
            "bn": "অংশটি শুরু হয়েছিল মহান রবের নামের পবিত্রতা ঘোষণার হুকুম দিয়ে। মুয়াসসার এর ব্যাখ্যা দেয় এভাবে: তাঁর নামকে সব শরিক আর সব ত্রুটি থেকে পবিত্র ঘোষণা করা, তাঁর মহত্ত্বের উপযোগী করে। চারণভূমি এ হুকুমের খুব ভালো সহায়। তার একটা যৌবন আছে, যা মেপে দেওয়া, আর একটা শেষ আছে, যা ঠিক সময়ে আসে। যিনি একে বের করেন, তাঁর বেলায় এর কোনোটিই খাটে না। যে মাঠই সবুজ হয়ে আবার মলিন হয়, সেটাই দান আর দাতার পার্থক্যের এক ছোট্ট পাঠ।"
          },
          {
            "en": "As-Sa'di's note on 87:5 ends by pointing to His religious blessings, and 87:6 speaks of the recitation the Prophet ﷺ is taught. The order is worth keeping. The field feeds the body for a season; what follows feeds something that is not meant to wither. A reader can hold both truths at once: receive the green things gratefully, as His care, and hold them lightly, because the next verse has already said where they go. Gratitude without attachment is one way to answer it.",
            "bn": "৮৭:৫ আয়াতে সা'দীর ব্যাখ্যা শেষ হয় তাঁর দ্বীনি নিয়ামতের দিকে ইঙ্গিত করে। আর ৮৭:৬ আয়াত বলে সেই তিলাওয়াতের কথা, যা নবী ﷺ-কে শেখানো হয়। ক্রমটা মনে রাখার মতো। মাঠ শরীরকে খাওয়ায় এক মৌসুমের জন্য। এরপর যা আসে, তা খাওয়ায় এমন কিছুকে যার শুকিয়ে যাওয়ার কথা নয়। পাঠক দুটো সত্য একসঙ্গে ধরে রাখতে পারেন। সবুজ জিনিসগুলো গ্রহণ করুন কৃতজ্ঞ মনে, তাঁর যত্ন হিসেবে। আবার আঁকড়েও ধরবেন না, কারণ পরের আয়াত আগেই বলে দিয়েছে এগুলো কোথায় যায়। আসক্তি ছাড়া শুকরিয়া, এ আয়াতের জবাব দেওয়ার এটা একটা উপায়।"
          }
        ]
      }
    ]
  },
  "87:7": {
    "sections": [
      {
        "h": {
          "en": "Nine Words After a Promise",
          "bn": "প্রতিশ্রুতির পরে নয় শব্দ"
        },
        "p": [
          {
            "en": "Illa ma sha'a Allah, innahu ya'lamu al-jahra wa ma yakhfa: except what Allah wills; indeed, He knows what is declared and what is hidden. The verse is nine Arabic words, and it completes 87:6, sanuqri'uka fa-la tansa, We will make you recite, and you will not forget, three words addressed to the Prophet ﷺ. Its first four words qualify that promise, and its last five give a reason that reaches beyond it: the knowledge of Him who makes the promise.",
            "bn": "ইল্লা মা শা-আল্লাহ, ইন্নাহু ইয়া'লামুল জাহরা ওয়া মা ইয়াখফা: তবে আল্লাহ যা চান; নিশ্চয়ই তিনি জানেন যা প্রকাশ্য আর যা গোপন। আয়াতটি আরবিতে নয়টি শব্দের। এটি ৮৭:৬ আয়াতের কথা পূর্ণ করে: সানুকরিউকা ফালা তানসা, আমি তোমাকে পড়িয়ে দেব, ফলে তুমি ভুলবে না। নবী ﷺ-কে বলা তিনটি শব্দের প্রতিশ্রুতি। এ আয়াতের প্রথম চারটি শব্দ সেই প্রতিশ্রুতির সীমা টানে। শেষ পাঁচ শব্দ এমন এক কারণ দেখায়, যা প্রতিশ্রুতি ছাড়িয়েও যায়: যিনি কথা দিচ্ছেন, তাঁর জ্ঞান।"
          },
          {
            "en": "Al-Qurtubi first asks what kind of sentence precedes the exception. The la in fa-la tansa, he says, is a negation, not a prohibition: a statement that the Prophet ﷺ will not forget, not an order not to forget. Some, he records, took it as a prohibition, the final ya kept only for the rhyme. He prefers negation for two reasons: an exception from a prohibition is hardly ever anything but fixed in time and known, and the ya stands in every copy of the mushaf.",
            "bn": "ব্যতিক্রমটা মাপার আগে কুরতুবী দেখে নেন, তার আগের বাক্যটা কী ধরনের। তিনি বলেন, ফালা তানসা-র 'লা' নিষেধ নয়, না-বাচক সংবাদ। অর্থাৎ নবী ﷺ ভুলবেন না, এ এক ঘোষণা। ভুলো না, এমন হুকুম নয়। কেউ কেউ একে নিষেধ ধরেছেন, তাঁদের মতে শেষের 'ইয়া' রাখা হয়েছে শুধু আয়াতের ছন্দ মেলাতে। কুরতুবী না-বাচক অর্থটাই বেছে নেন, দুই কারণে। নিষেধ থেকে ব্যতিক্রম প্রায় সবসময় নির্দিষ্ট ও জানা সময়ের সঙ্গে বাঁধা থাকে। আর মুসহাফের প্রতিটি কপিতে ওই 'ইয়া' লেখা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Rehearsing for Fear of Loss",
          "bn": "হারানোর ভয়ে মনে মনে আওড়ানো"
        },
        "p": [
          {
            "en": "The promise answers a worry. At-Tabari reports from Mujahid, with his chain, that the Prophet ﷺ used to rehearse the Qur'an to himself for fear of forgetting it, and he sets the promise beside 75:16 and 75:17: do not move your tongue with it to hasten it; upon Us is its gathering and its recitation. Al-Baghawi and al-Qurtubi relay a fuller account from Mujahid and al-Kalbi as the verse's occasion. It is a Successors' report, not an established occasion, so the verse is read here from its placement.",
            "bn": "প্রতিশ্রুতিটি এক দুশ্চিন্তার জবাব। তাবারী নিজের সনদে মুজাহিদ থেকে বর্ণনা করেন: নবী ﷺ ভুলে যাওয়ার ভয়ে কুরআন মনে মনে আওড়াতেন। তাবারী এ প্রতিশ্রুতিকে ৭৫:১৬ ও ৭৫:১৭ আয়াতের পাশে রাখেন: তাড়াহুড়া করে তা আয়ত্ত করতে তোমার জিহ্বা নাড়িয়ো না; তা একত্র করা ও পাঠ করানো আমারই দায়িত্ব। বাগাভী ও কুরতুবী মুজাহিদ ও কালবী থেকে আরও বিস্তারিত এক বর্ণনা আনেন, আয়াত নাজিলের উপলক্ষ হিসেবে। তবে এটি তাবেয়িদের বর্ণনা, প্রতিষ্ঠিত শানে নুজুল নয়। তাই এখানে আয়াতটি পড়া হচ্ছে তার অবস্থান থেকে।"
          },
          {
            "en": "Al-Qurtubi calls the promise glad tidings and a clear sign: the Prophet ﷺ was unlettered, neither writing nor reading, yet Jibril (AS) would recite the revelation to him and he would keep it and not forget it. As-Sa'di likewise calls it great glad tidings from Allah to His servant and Messenger. Ma'arif al-Qur'an adds: he hurried to repeat lest anything be lost, and was assured that nothing would be. Into that assurance the exception comes.",
            "bn": "কুরতুবী এ প্রতিশ্রুতিকে বলেন সুসংবাদ, আর এক স্পষ্ট নিদর্শন। নবী ﷺ ছিলেন উম্মি, লিখতেও জানতেন না, পড়তেও না। তবু জিবরীল (আঃ) তাঁকে ওহি পড়ে শোনাতেন, আর তিনি তা মনে রাখতেন, ভুলতেন না। সা'দীও একে বলেন আল্লাহর পক্ষ থেকে তাঁর বান্দা ও রাসূলের জন্য বিরাট সুসংবাদ। মাআরিফুল কুরআন যোগ করে: কিছু যেন হারিয়ে না যায়, সেই ভয়ে তিনি তাড়াতাড়ি পুনরাবৃত্তি করতেন। তাঁকে নিশ্চয়তা দেওয়া হলো, কিছুই হারাবে না। এই নিশ্চয়তার ভেতরেই ব্যতিক্রমটা আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Forgotten Because Lifted",
          "bn": "তুলে নেওয়া হয়েছে বলে ভোলা"
        },
        "p": [
          {
            "en": "At-Tabari says the people of interpretation differed over the exception. Those who took the verse as news that Allah would teach and preserve the Qur'an for him read it as about forgetting itself: except what Allah wills you to forget and not remember, which, they said, is what Allah abrogated of the Qur'an, lifting both its ruling and its recitation. At-Tabari ends with his own preference: you will not forget, except that We will to make you forget it by abrogating and lifting it, as the most apparent meaning.",
            "bn": "তাবারী বলেন, এ ব্যতিক্রমের অর্থ নিয়ে তাফসীরকারদের মধ্যে মতভেদ হয়েছে। যাঁরা আয়াতটিকে এই সংবাদ হিসেবে পড়েছেন যে আল্লাহ তাঁকে কুরআন শেখাবেন ও তাঁর জন্য সংরক্ষণ করবেন, তাঁরা ব্যতিক্রমকে ভুলে যাওয়ার সঙ্গেই যুক্ত করেছেন। অর্থ দাঁড়ায়: তবে আল্লাহ যা তোমাকে ভুলিয়ে দিতে চান, যা আর মনে পড়বে না। তাঁদের মতে সেটা কুরআনের সেই অংশ যা আল্লাহ মানসুখ করেছেন, যার বিধান ও তিলাওয়াত দুটোই তুলে নিয়েছেন। শেষে তাবারী নিজের পছন্দ জানান: তুমি ভুলবে না, তবে আমি যদি মানসুখ করে ও তুলে নিয়ে তা ভুলিয়ে দিতে চাই। তাঁর মতে এটাই আয়াতের সবচেয়ে স্পষ্ট অর্থ।"
          },
          {
            "en": "Al-Baghawi gives the same reading in fewer words, what Allah abrogated of the Qur'an's recitation, and cites 2:106: whatever verse We abrogate or cause to be forgotten. Causing to forget, he adds, is a kind of abrogation. Ma'arif al-Qur'an explains it alike: Allah made the Prophet ﷺ remember all of the Qur'an, but certain verses He made him forget because they had been abrogated, by His command and not without reason, and it points to the same verse.",
            "bn": "বাগাভী একই ব্যাখ্যা দেন আরও সংক্ষেপে: আল্লাহ কুরআনের যে অংশের তিলাওয়াত মানসুখ করেছেন। তিনি ২:১০৬ আয়াত উদ্ধৃত করেন: আমি কোনো আয়াত রহিত করলে বা ভুলিয়ে দিলে। তাঁর কথায়, ভুলিয়ে দেওয়াও এক রকমের নাসখ। মাআরিফুল কুরআনের ব্যাখ্যাও এমনই। আল্লাহ নবী ﷺ-কে পুরো কুরআন মনে রাখিয়েছেন, তবে কিছু আয়াত তাঁকে ভুলিয়ে দিয়েছেন, কারণ সেগুলো মানসুখ হয়ে গিয়েছিল। এটা হয়েছে আল্লাহরই হুকুমে, অকারণে নয়। মাআরিফুল কুরআনও প্রমাণ হিসেবে ওই একই আয়াতের দিকে ইঙ্গিত করে।"
          },
          {
            "en": "The Muyassar and as-Sa'di put the same exception in terms of wisdom rather than abrogation: except what His wisdom required that He make you forget, for a benefit He knows, in the Muyassar's words, and for a far-reaching benefit, maslaha baligha, in as-Sa'di's. On each of these readings, what leaves the memory leaves it by decree and not by accident.",
            "bn": "মুয়াসসার ও সা'দী একই ব্যতিক্রমের কথা বলেন নাসখের ভাষায় নয়, হিকমতের ভাষায়। মুয়াসসারের ভাষ্যে: তবে আল্লাহর হিকমত যা ভুলিয়ে দেওয়ার দাবি করেছে, এমন কল্যাণের জন্য যা তিনি জানেন। সা'দীর ভাষ্যে কল্যাণটি সুদূরপ্রসারী, মাসলাহা বালিগা। এ সব ব্যাখ্যাতেই যা স্মৃতি থেকে সরে যায়, তা সরে যায় আল্লাহর ফয়সালায়, দৈবক্রমে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Leaving the Practice Behind",
          "bn": "আমল ছেড়ে দেওয়ার অর্থে"
        },
        "p": [
          {
            "en": "A second group reported by at-Tabari read nisyan, forgetting, as tark, leaving. On their reading the verse says: We will make you recite, O Muhammad, and you will not leave off acting on anything of it, except what Allah wills you to leave off acting on, of what We abrogate. Al-Qurtubi names the difference: this reading concerns the abrogation of practice, and the first concerns the abrogation of recitation.",
            "bn": "তাবারী আরেক দলের মত বর্ণনা করেন, যাঁরা নিসইয়ান বা ভুলে যাওয়াকে পড়েছেন তারক অর্থে, অর্থাৎ ছেড়ে দেওয়া। তাঁদের পাঠে আয়াতের কথা দাঁড়ায়: হে মুহাম্মাদ, আমি তোমাকে পড়িয়ে দেব, আর তুমি এর কোনো অংশের ওপর আমল ছেড়ে দেবে না। তবে আমি যা মানসুখ করি, তার যে অংশের আমল আল্লাহ তোমাকে ছাড়াতে চান, সেটা আলাদা। কুরতুবী পার্থক্যটা স্পষ্ট করে দেন: এটা আমলের নাসখ, আর আগেরটা তিলাওয়াতের নাসখ।"
          },
          {
            "en": "Al-Qurtubi also preserves a short exchange through al-Farghani. The grammarian Ibn Kaysan, who attended al-Junayd's gatherings, once asked him about sanuqri'uka fa-la tansa. Al-Junayd answered at once, as if prepared long before: you will not forget to act on it. Ibn Kaysan answered with a formula of praise. Ibn Kathir records a related reading that takes fa-la tansa as a request, with the exception covering what Allah lifts, so that there is no blame on him for leaving it.",
            "bn": "কুরতুবী ফারগানীর সূত্রে ছোট্ট এক কথোপকথনও সংরক্ষণ করেছেন। ব্যাকরণবিদ ইবন কাইসান জুনাইদের মজলিসে আসতেন। একদিন তিনি জুনাইদকে সানুকরিউকা ফালা তানসা সম্পর্কে জিজ্ঞেস করলেন। জুনাইদ সঙ্গে সঙ্গে জবাব দিলেন, যেন প্রশ্নটা অনেক আগেই তাঁর কাছে এসেছিল: তুমি এর ওপর আমল করতে ভুলবে না। ইবন কাইসান প্রশংসার এক বাক্যে সাড়া দিলেন। ইবন কাসীর কাছাকাছি আরেকটি ব্যাখ্যা উল্লেখ করেন, যেখানে ফালা তানসা আদেশসূচক। সেখানে ব্যতিক্রমটা আল্লাহ যা তুলে নেন তার জন্য, ফলে তা ছেড়ে দিলে তাঁর কোনো দোষ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "An Exception Never Used",
          "bn": "যে ব্যতিক্রম কখনো খাটেনি"
        },
        "p": [
          {
            "en": "A third reading holds that the exception was never exercised. At-Tabari gives it from some of the scholars of Arabic, and al-Qurtubi names al-Farra': Allah did not will that you forget anything. They compare the phrase in Hud, abiding therein as long as the heavens and the earth endure, except what your Lord wills (11:107 and 11:108), where, they say, He does not so will. In speech a man may say, I will give you all you asked except what I will, meaning never to withhold.",
            "bn": "তৃতীয় এক ব্যাখ্যা বলে, এ ব্যতিক্রম কখনো কার্যকর হয়নি। তাবারী এটা এনেছেন আরবি ভাষার কয়েকজন পণ্ডিতের কাছ থেকে, আর কুরতুবী নাম বলেছেন ফাররা-র: আল্লাহ চাননি যে তুমি কিছু ভুলে যাও। তাঁরা তুলনা টানেন সূরা হূদের এই বাক্যের সঙ্গে: সেখানে তারা থাকবে যতদিন আসমান ও জমিন থাকবে, তবে তোমার রব যা চান (১১:১০৭ ও ১১:১০৮)। তাঁদের মতে সেখানেও তিনি তা চান না। মানুষের কথাতেও এমন বলা চলে: তুমি যা চেয়েছ সবই দেব, তবে আমি যা চাই তা বাদে। অথচ বক্তার ইচ্ছা কিছুই আটকে না রাখা।"
          },
          {
            "en": "Early reports fit this reading. At-Tabari, al-Qurtubi and Ibn Kathir all give Qatada: the Prophet ﷺ did not forget anything, except what Allah willed. Al-Qurtubi adds, through Abu Salih from Ibn 'Abbas (RA), that after this verse he did not forget until he died, except what Allah willed; al-Baghawi, closing the account from Mujahid and al-Kalbi, says he forgot nothing after it. Al-Qurtubi sums these views up: except what Allah wills that he forget, but he forgot nothing of it after this verse.",
            "bn": "প্রথম যুগের কিছু বর্ণনা এ ব্যাখ্যার সঙ্গে মেলে। তাবারী, কুরতুবী ও ইবন কাসীর তিনজনই কাতাদার কথা আনেন: নবী ﷺ কিছুই ভুলতেন না, তবে আল্লাহ যা চাইতেন। কুরতুবী আবু সালিহের সূত্রে ইবন আব্বাস (রাঃ) থেকে যোগ করেন: এ আয়াত নাজিলের পর মৃত্যু পর্যন্ত তিনি আর ভোলেননি, তবে আল্লাহ যা চেয়েছেন। মুজাহিদ ও কালবীর বর্ণনা শেষ করতে গিয়ে বাগাভীও বলেন, এরপর তিনি কিছুই ভোলেননি। এসব মতের সারকথা কুরতুবী নিজেই বলে দেন: আল্লাহ যা চান তা তিনি ভুলতে পারেন, কিন্তু এ আয়াতের পর কুরআনের কিছুই তিনি ভোলেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Brought Back to Mind",
          "bn": "আবার মনে ফিরে আসা"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives one more reading, under it is said: except what Allah wills that he forget and then remember afterwards. On this view he may forget, but he recalls, and does not forget entirely. Ma'arif al-Qur'an ascribes the same view to some scholars: Allah may for a reason remove a verse from his memory for a time, and he may remember it again. Forgetting for a while and then remembering, Ma'arif adds, does not go against the promise; it is an exception from it.",
            "bn": "কুরতুবী 'বলা হয়' শব্দে আরও একটি ব্যাখ্যা আনেন: তবে আল্লাহ যা চান, তিনি তা ভুলে যাবেন, পরে আবার মনে পড়বে। এ মতে ভুলে যাওয়া ঘটতে পারে, কিন্তু তা মনে ফিরে আসে, পুরোপুরি হারিয়ে যায় না। মাআরিফুল কুরআন একে কিছু আলেমের মত হিসেবে উল্লেখ করে: কোনো কারণে আল্লাহ কোনো আয়াত কিছু সময়ের জন্য তাঁর স্মৃতি থেকে সরিয়ে দিতে পারেন, পরে তা আবার মনে পড়তে পারে। মাআরিফুল কুরআন যোগ করে, সাময়িক ভুলে আবার মনে পড়া প্রতিশ্রুতির বিরোধী নয়। এটা বরং প্রতিশ্রুতির ভেতরের ব্যতিক্রম।"
          },
          {
            "en": "Al-Qurtubi and Ma'arif al-Qur'an both support this view with a report about a verse left out while reciting in prayer and a Companion's question about it. Neither gives a chain or a grading, so it is only mentioned here and nothing is built on it. A related report does stand in al-Bukhari's Sahih. None of the commentaries consulted cites it under this verse, so it is given as a narration on the same subject, not as an explanation attached to the verse.",
            "bn": "কুরতুবী ও মাআরিফুল কুরআন দুজনেই এ মতের পক্ষে একটি বর্ণনা আনেন। বিষয়: নামাজে তিলাওয়াতের সময় একটি আয়াত বাদ পড়া, আর সে সম্পর্কে এক সাহাবির প্রশ্ন। কেউই এর সনদ বা মান উল্লেখ করেননি, তাই এখানে শুধু উল্লেখ করা হলো, এর ওপর কিছু দাঁড় করানো হলো না। তবে বুখারীর সহীহ গ্রন্থে কাছাকাছি একটি বর্ণনা আছে। এখানে দেখা কোনো তাফসীর এ আয়াতের অধীনে সেটা আনেনি। তাই একে আয়াতের ব্যাখ্যা হিসেবে নয়, একই বিষয়ের একটি বর্ণনা হিসেবে দেওয়া হলো।"
          },
          {
            "en": "In al-Bukhari's wording: Narrated Aisha: Allah's Messenger (ﷺ) heard a man reciting the Qur'an at night, and said, \"May Allah bestow His Mercy on him, as he has reminded me of such-and-such Verses of such-and-such Suras, which I was caused to forget.\" (Sahih al-Bukhari 5038) The Arabic verb in this wording, unsituha, is passive: I was caused to forget. The verses came back through a man's recitation at night, for which the Prophet ﷺ asked Allah's mercy on him.",
            "bn": "বুখারীর ভাষ্যে: আয়েশা (রাঃ) বলেন, রাসূলুল্লাহ ﷺ রাতে এক ব্যক্তিকে একটি সূরা তিলাওয়াত করতে শুনলেন। তিনি বললেন: \"আল্লাহ তার ওপর রহম করুন, সে আমাকে অমুক অমুক আয়াত মনে করিয়ে দিয়েছে, যা অমুক অমুক সূরা থেকে আমাকে ভুলিয়ে দেওয়া হয়েছিল।\" (সহীহ বুখারী ৫০৩৮) এ বর্ণনায় আরবি ক্রিয়াটি উনসীতুহা, কর্মবাচ্যে: আমাকে ভুলিয়ে দেওয়া হয়েছিল। আয়াতগুলো মনে ফিরে এসেছে এক ব্যক্তির রাতের তিলাওয়াতের মাধ্যমে, আর সেজন্য নবী ﷺ তার জন্য আল্লাহর রহমত চেয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Open Deeds, Hidden Hearts",
          "bn": "প্রকাশ্য আমল, গোপন অন্তর"
        },
        "p": [
          {
            "en": "Then the verse turns: innahu ya'lamu al-jahra wa ma yakhfa. Ibn Kathir reads it broadly: He knows what His servants declare and what they hide of their words and deeds, and nothing of it is hidden from Him. Al-Baghawi and the Muyassar gloss it as the open and the hidden of speech and action. Al-Qurtubi gives jahr as open speech and action and ma yakhfa as the secret, then adds Ibn 'Abbas (RA): what is in your heart and your self.",
            "bn": "এরপর আয়াত মোড় নেয়: ইন্নাহু ইয়া'লামুল জাহরা ওয়া মা ইয়াখফা। ইবন কাসীর একে পড়েন ব্যাপক অর্থে: বান্দারা কথায় ও কাজে যা প্রকাশ করে আর যা লুকায়, তিনি সবই জানেন, তার কিছুই তাঁর কাছে গোপন নয়। বাগাভী ও মুয়াসসার ব্যাখ্যা করেন কথা ও কাজের প্রকাশ্য ও গোপন দিক হিসেবে। কুরতুবী জাহর বলতে বোঝান প্রকাশ্য কথা ও কাজ, আর মা ইয়াখফা বলতে গোপন বিষয়। তারপর ইবন আব্বাস (রাঃ)-এর কথা যোগ করেন: তোমার অন্তরে ও মনে যা আছে।"
          },
          {
            "en": "At-Tabari keeps the address to the Prophet ﷺ: Allah knows, O Muhammad, what you have shown of your deeds and what you have hidden of them. Then he draws a warning: so beware lest He see you, in any of your states, acting otherwise than as He has permitted you. Al-Qurtubi records two narrower readings: Muhammad ibn Hatim's, that He knows charity given openly and in secret, and another under it is said, that the declared is what the Prophet ﷺ had memorised of the Qur'an and the hidden is what was abrogated from his heart.",
            "bn": "তাবারী সম্বোধনটা নবী ﷺ-এর দিকেই রাখেন: হে মুহাম্মাদ, তোমার আমলের যা তুমি প্রকাশ করেছ আর যা গোপন রেখেছ, আল্লাহ তার সবই জানেন। তারপর তিনি সতর্ক করেন: অতএব সাবধান, তিনি যেন তোমাকে কোনো অবস্থায় তাঁর অনুমতির বাইরে কিছু করতে না দেখেন। কুরতুবী আরও সীমিত দুটি ব্যাখ্যা উল্লেখ করেন। মুহাম্মাদ ইবন হাতিমের মতে, তিনি প্রকাশ্য ও গোপন সদকা দুটোই জানেন। আর 'বলা হয়' শব্দে আসা অন্য মতে, প্রকাশ্য হলো নবী ﷺ বুকে যা কুরআন মুখস্থ রেখেছিলেন, আর গোপন হলো তাঁর বুক থেকে যা মানসুখ হয়ে গেছে।"
          },
          {
            "en": "As-Sa'di ties the clause back to the exception. Part of His knowing the open and the hidden, he says, is that He knows what sets His servants right, and for that reason He legislates what He wills and rules as He wills. On this reading the second half explains the first: what is kept and what is lifted are both decided by One who sees what no servant sees.",
            "bn": "সা'দী এ অংশকে আবার ব্যতিক্রমের সঙ্গে জুড়ে দেন। তিনি বলেন, প্রকাশ্য ও গোপন জানার মধ্যে এটাও আছে যে বান্দাদের জন্য কী কল্যাণকর, তা তিনি জানেন। সে কারণেই তিনি যা চান বিধান দেন, যেভাবে চান ফয়সালা করেন। এ পাঠে আয়াতের দ্বিতীয় অর্ধেক প্রথম অর্ধেকের ব্যাখ্যা। কী থাকবে আর কী তুলে নেওয়া হবে, দুটোরই ফয়সালা করেন এমন একজন, যিনি দেখেন যা কোনো বান্দা দেখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "If It Benefits, or Always",
          "bn": "উপকার হলে, নাকি সবসময়"
        },
        "p": [
          {
            "en": "Two verses on, 87:9 gives the command, fa-dhakkir in nafa'ati adh-dhikra, so remind, if the reminder benefits, and the commentators read its if in several ways. At-Tabari makes the command general: remind the servants of Allah, O Muhammad, of His greatness, admonish them and warn them of His punishment. The condition, on his reading, points to those whose faith Allah had made him despair of: remind, if the reminder benefits them, and it does not.",
            "bn": "দুই আয়াত পরে ৮৭:৯ আয়াতে আসে আদেশ: ফাযাক্কির ইন নাফাআতিয যিকরা, অতএব উপদেশ দাও, যদি উপদেশ উপকারে আসে। এই 'যদি' তাফসীরকারেরা একাধিকভাবে পড়েছেন। তাবারী আদেশটিকে সবার জন্য ধরেন: হে মুহাম্মাদ, আল্লাহর বান্দাদের তাঁর মহিমার কথা মনে করিয়ে দাও, তাদের নসিহত করো, তাঁর শাস্তি সম্পর্কে সাবধান করো। তাঁর পাঠে শর্তটা ইঙ্গিত করে তাদের দিকে, যাদের ঈমানের ব্যাপারে আল্লাহ নবী ﷺ-কে নিরাশ করে দিয়েছিলেন। অর্থাৎ উপদেশ দাও, যদি তাদের উপকারে আসে, অথচ আসবে না।"
          },
          {
            "en": "Al-Baghawi reads a clause left unsaid: remind whether it benefits or not, the second case omitted as in 16:81, garments that protect you from the heat, where the cold is meant too. Al-Qurtubi reports the same from al-Jurjani, who states it as a ruling: reminding is obligatory even if it does not benefit. Al-Qurtubi also records al-Hasan, a reminder for the believer and a proof against the disbeliever, and Ibn Shajara, who takes in as ma, so that the sense is not conditional, since the reminder benefits in every case.",
            "bn": "বাগাভী এখানে একটি না-বলা অংশ ধরে পড়েন: উপকার হোক বা না হোক, উপদেশ দাও। দ্বিতীয় অবস্থাটা উহ্য, যেমন ১৬:৮১ আয়াতে: এমন পোশাক যা তোমাদের গরম থেকে রক্ষা করে, অথচ উদ্দেশ্য শীতও। কুরতুবী একই কথা জুরজানী থেকে আনেন, যিনি একে বিধান হিসেবেই বলেন: উপকার না হলেও উপদেশ দেওয়া ওয়াজিব। কুরতুবী হাসানের কথাও আনেন: মুমিনের জন্য এটা উপদেশ, কাফিরের বিরুদ্ধে প্রমাণ। আর ইবন শাজারার মত, এখানে 'ইন' মানে 'মা'। তাহলে বাক্যটা শর্তসূচক নয়, কারণ উপদেশ সব অবস্থাতেই উপকারী।"
          },
          {
            "en": "As-Sa'di keeps the condition and gives it force: remind as long as the reminder is accepted and the admonition heard, whether all or part of its aim is reached. If reminding would only increase evil or lessen good, he says, it is not commanded but forbidden. Ibn Kathir's reading, and Ma'arif al-Qur'an's emphatic sense, are given in the entry on 87:10. The texts leave these readings side by side, and so does this article.",
            "bn": "সা'দী শর্তটা বহাল রাখেন এবং তাকে জোর দেন: যতক্ষণ উপদেশ গ্রহণ করা হয় আর নসিহত শোনা হয়, ততক্ষণ উপদেশ দাও, এর উদ্দেশ্য পুরোপুরি পূরণ হোক বা আংশিক। তাঁর মতে, উপদেশ যদি কেবল মন্দ বাড়ায় বা ভালো কমায়, তবে তা আর আদিষ্ট নয়, বরং নিষিদ্ধ। ইবন কাসীরের ব্যাখ্যা আর মাআরিফুল কুরআনের জোরালো ঘোষণার পাঠ ৮৭:১০ আয়াতের আলোচনায় দেওয়া আছে। তাফসীরগুলো এসব মত পাশাপাশি রেখেছে, এ লেখাও তাই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Memory Held in Trust",
          "bn": "আমানত হয়ে থাকা স্মৃতি"
        },
        "p": [
          {
            "en": "Between the exception and the command stands 87:8, wa-nuyassiruka li-l-yusra, and We will ease you toward ease, which the English abridgement of Ibn Kathir reads as making good deeds and statements easy for him and giving him a law that is easy and just. Read in order, the passage moves from a promise about memory held under Allah's will, to His knowledge of the open and the hidden, to ease, and only then to the command to remind.",
            "bn": "ব্যতিক্রম আর আদেশের মাঝখানে আছে ৮৭:৮ আয়াত: ওয়া নুইয়াসসিরুকা লিল ইউসরা, আর আমি তোমার জন্য সহজ পথ সহজ করে দেব। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এর অর্থ করে: ভালো কাজ ও ভালো কথা তাঁর জন্য সহজ করে দেওয়া, আর তাঁকে এমন শরিয়ত দেওয়া যা সহজ ও ন্যায়সংগত। ক্রমানুসারে পড়লে অংশটা এভাবে এগোয়: প্রথমে আল্লাহর ইচ্ছার অধীন স্মৃতির প্রতিশ্রুতি, তারপর প্রকাশ্য ও গোপন সম্পর্কে তাঁর জ্ঞান, তারপর সহজতা। উপদেশ দেওয়ার আদেশ আসে তার পরেই।"
          },
          {
            "en": "The promise in 87:6 was made to the Prophet ﷺ, not to every reciter, yet what any of us memorises or understands stays by Allah's will, not by effort alone, and is better held as a trust. The second half asks for one life, not two. At-Tabari's warning, beware lest He see you acting otherwise than He permitted, was addressed to the Prophet ﷺ; no reader can hold himself to less. He knows what is declared and what is hidden.",
            "bn": "৮৭:৬ আয়াতের প্রতিশ্রুতি ছিল নবী ﷺ-এর জন্য, প্রত্যেক তিলাওয়াতকারীর জন্য নয়। তবু আমরা যা মুখস্থ করি বা বুঝি, তা টিকে থাকে আল্লাহর ইচ্ছায়, শুধু নিজের চেষ্টায় নয়। তাই একে আমানত হিসেবে ধরে রাখাই ভালো। আয়াতের দ্বিতীয় অর্ধেক চায় একটাই জীবন, দুটি নয়। তাবারীর সতর্কবাণী, সাবধান, তিনি যেন তোমাকে তাঁর অনুমতির বাইরে কিছু করতে না দেখেন, বলা হয়েছিল নবী ﷺ-কে। কোনো পাঠক নিজের জন্য এর চেয়ে কম মাপকাঠি রাখতে পারেন না। তিনি জানেন যা প্রকাশ্য আর যা গোপন।"
          }
        ]
      }
    ]
  },
  "87:8": {
    "sections": [
      {
        "h": {
          "en": "Two Words From One Root",
          "bn": "এক ধাতু থেকে দুটি শব্দ"
        },
        "p": [
          {
            "en": "Wa-nuyassiruka li-l-yusra: and We will ease you toward ease. The verse is two Arabic words long, and both come from one root, y-s-r, the root of ease. The first is a verb whose object is the Prophet ﷺ, the you fixed to its end. The second is the noun the verb leans toward, joined to it by the preposition li, toward or for. Ease is promised, and ease is where the promise leads. The verse says no more than this, and the commentators set out to name what that second ease is.",
            "bn": "ওয়া নুয়াসসিরুকা লিল ইউসরা: আর আমি তোমাকে সহজের দিকে সহজ করে দেব। আয়াতটি আরবিতে মাত্র দুটি শব্দ, আর দুটিরই মূল একই ধাতু, ই-স-র, যার অর্থ সহজতা। প্রথমটি ক্রিয়া। তার শেষে লাগানো 'কা' মানে তুমি, অর্থাৎ যাঁকে সহজ করা হবে তিনি নবী ﷺ নিজেই। দ্বিতীয়টি বিশেষ্য, ক্রিয়াটি যার দিকে ঝুঁকে আছে, আর দুটির মাঝে 'লি', যার অর্থ দিকে বা জন্য। প্রতিশ্রুতি সহজ করার, আর প্রতিশ্রুতির গন্তব্যও সহজ। আয়াত এর বেশি কিছু বলে না। দ্বিতীয় সহজটা আসলে কী, তাফসীরকারেরা সেটারই নাম দিতে চেয়েছেন।"
          },
          {
            "en": "At-Tabari gives the plain sense first: We will make you easy, O Muhammad, for doing good, and that is al-yusra. Then he adds a note on the word's form: al-yusra, he says, is the fu'la form from yusr, ease. Al-Qurtubi supplies the noun that the word describes. Li-l-yusra, he writes, means li-t-tariqa al-yusra, toward the easy way, and that way is doing good. Read through these two glosses, the verse promises that the doing of good will come easily to the one it addresses.",
            "bn": "তাবারী আগে সাদামাটা অর্থটা দেন: হে মুহাম্মাদ, আমি তোমাকে ভালো কাজের জন্য সহজ করে দেব, আর সেটাই আল-ইউসরা। তারপর শব্দের গড়ন নিয়ে ছোট্ট একটা টীকা জোড়েন: আল-ইউসরা হলো ইউসর, অর্থাৎ সহজতা থেকে বানানো ফু'লা রূপ। কুরতুবী শব্দটির সঙ্গে উহ্য বিশেষ্যটি জুড়ে দেন। তাঁর মতে লিল ইউসরা মানে লিত তারীকাতিল ইউসরা, সহজ পথের দিকে, আর সে পথ হলো ভালো কাজ। এ দুই ব্যাখ্যা মিলিয়ে পড়লে প্রতিশ্রুতিটা দাঁড়ায় এই: যাঁকে সম্বোধন করা হয়েছে, ভালো কাজ তাঁর কাছে সহজে আসবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fitted to the Way Itself",
          "bn": "পথের জন্য তাঁকেই উপযোগী করা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an pauses on the shape of the sentence. It takes the easiest way to mean the sacred laws of Islam, and then observes that the context might have led a reader to expect other words: We will make the Shari'ah easy for you. The Qur'an did not say that. It said: We will facilitate for you to reach the easiest way. In the grammar of the verse, the person being eased is the Prophet ﷺ himself, and the way is where he is being eased to.",
            "bn": "মাআরিফুল কুরআন বাক্যের গড়নে এসে থামে। সহজতম পথ বলতে সে বোঝে ইসলামের পবিত্র বিধান। তারপর লক্ষ করে, প্রসঙ্গ দেখে অন্য রকম কথা আশা করা যেত: আমি শরিয়তকে তোমার জন্য সহজ করে দেব। কুরআন তা বলেনি। বলেছে: সহজতম পথে পৌঁছার জন্য আমি তোমাকে সহজ করে দেব। আয়াতের ব্যাকরণে যাঁকে সহজ করা হচ্ছে তিনি নবী ﷺ নিজে, আর পথটা হলো যেদিকে তাঁকে এগিয়ে দেওয়া হচ্ছে।"
          },
          {
            "en": "Ma'arif offers a reason, and offers it with care, introducing it with the word probably. The wording, it suggests, shows that Allah will predispose him to the sacred laws, so that they become part of his nature and he becomes an embodiment of the Shari'ah. On this reading the promise is less about lightening a load than about fitting the one who carries it. Ma'arif claims no more certainty for the explanation than that probably allows, and this article claims no more either.",
            "bn": "এর একটা কারণও মাআরিফ দেখায়, তবে সাবধানে, 'সম্ভবত' শব্দটি দিয়ে শুরু করে। তার ধারণা, এ শব্দচয়ন বোঝায় যে আল্লাহ তাঁর স্বভাবকেই শরিয়তের অনুকূল করে গড়বেন। বিধানগুলো হয়ে যাবে তাঁর প্রকৃতির অংশ, আর তিনি নিজেই হয়ে উঠবেন শরিয়তের জীবন্ত রূপ। এ পাঠে প্রতিশ্রুতিটা বোঝা হালকা করার চেয়ে বেশি বোঝা বহনকারীকে উপযোগী করে তোলার। 'সম্ভবত' যতটুকু নিশ্চয়তা দেয়, মাআরিফ তার বেশি দাবি করে না, এ লেখাও করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Good Deeds, or the Garden",
          "bn": "নেক আমল, নাকি জান্নাত"
        },
        "p": [
          {
            "en": "The commentators do not agree on what al-yusra names, and their readings are worth taking one at a time. Al-Qurtubi reports Ibn 'Abbas (RA): We will make it easy for you to do good. Al-Baghawi reports Muqatil: We will make the deeds of the people of Paradise light for you. He adds that this is the meaning of what Ibn 'Abbas (RA) said, and follows it with the phrase al-Qurtubi gives from Ibn 'Abbas (RA): We will ease you to do good. On these readings, al-yusra is the good deed itself, and the ease lies in reaching it.",
            "bn": "আল-ইউসরা আসলে কীসের নাম, এ নিয়ে তাফসীরকারেরা একমত নন, তাই মতগুলো একটা একটা করে দেখা ভালো। কুরতুবী আনেন ইবন আব্বাস (রাঃ)-এর কথা: আমি তোমার জন্য ভালো কাজ করা সহজ করে দেব। বাগাভী আনেন মুকাতিলের কথা: জান্নাতবাসীদের আমল আমি তোমার জন্য হালকা করে দেব। সঙ্গে জানান, ইবন আব্বাস (রাঃ)-এর কথারও এই অর্থ। তারপর সেই বাক্যটিই আনেন, যা কুরতুবী ইবন আব্বাস (রাঃ) থেকে উদ্ধৃত করেছেন: আমি তোমাকে ভালো কাজ করার জন্য সহজ করে দেব। এসব পাঠে আল-ইউসরা হলো নেক আমল নিজেই, আর সহজতা সেখানে পৌঁছানোয়।"
          },
          {
            "en": "Al-Qurtubi then records a different answer from Ibn Mas'ud (RA): li-l-yusra, that is, toward Paradise. Here the ease is not the path but its end, and the verse promises an arrival. Muqatil's wording sits between the two, since it speaks of deeds, but of the deeds that belong to the people of Paradise. Al-Qurtubi sets the reading of Ibn 'Abbas (RA) beside that of Ibn Mas'ud (RA) without choosing between them. Neither commentator settles which is right, and this article does not settle it either.",
            "bn": "কুরতুবী এরপর ইবন মাসউদ (রাঃ) থেকে ভিন্ন এক জবাব উল্লেখ করেন: লিল ইউসরা, মানে জান্নাতের দিকে। এখানে সহজটা পথ নয়, পথের শেষ, আর আয়াতের প্রতিশ্রুতি পৌঁছে যাওয়ার। মুকাতিলের ভাষা দুইয়ের মাঝামাঝি। তিনি আমলের কথাই বলেন, তবে সেই আমল যা জান্নাতবাসীদের। কুরতুবী ইবন আব্বাস (রাঃ) আর ইবন মাসউদ (রাঃ)-এর মত পাশাপাশি রাখেন, কোনোটা বেছে নেন না। কোনটা ঠিক, দুই তাফসীরকারের কেউই তার মীমাংসা করেন না, এ লেখাও করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Law Without Hardship",
          "bn": "যে শরিয়তে কাঠিন্য নেই"
        },
        "p": [
          {
            "en": "A third reading moves the ease from the deed to the law. Al-Qurtubi introduces it with it is said, then names its author: We will grant you success with the easy Shari'a, which is al-hanifiyya as-samha as-sahla, the tolerant and easy upright way; ad-Dahhak, he says, gave this meaning. Al-Baghawi records the same reading, also under it is said and in nearly the same words, the easy Shari'a, which is the tolerant hanifiyya, but he does not say whose reading it is.",
            "bn": "তৃতীয় এক পাঠ সহজতাকে আমল থেকে সরিয়ে নিয়ে যায় বিধানে। কুরতুবী এটি শুরু করেন 'বলা হয়' দিয়ে, তবে বক্তার নামও দেন: আমি তোমাকে সহজ শরিয়তের তাওফীক দেব, আর তা হলো আল-হানীফিয়্যা আস-সামহা আস-সাহলা, উদার ও সহজ একনিষ্ঠ দ্বীন। তাঁর ভাষায়, এ অর্থ বলেছেন দাহহাক। বাগাভীও একই পাঠ আনেন, তিনিও 'বলা হয়' দিয়ে, প্রায় একই শব্দে: সহজ শরিয়ত, অর্থাৎ উদার হানীফিয়্যা। তবে মতটা কার, সে নাম তিনি দেন না।"
          },
          {
            "en": "Several commentators fold this sense into their own gloss rather than setting it against the first. The Muyassar ends its comment with it: and making your religion an ease in which there is no hardship. As-Sa'di closes the same way, saying that Allah makes His law and His religion easy. Ibn Kathir joins both readings in a single gloss, good deeds and words made easy and a law that is easy and just. The entry on 87:7 has already given that gloss, so it is not retold here.",
            "bn": "কয়েকজন তাফসীরকার এ অর্থকে প্রথম অর্থের বিপরীতে দাঁড় না করিয়ে নিজেদের ব্যাখ্যার ভেতরেই মিশিয়ে নেন। মুয়াসসার তার মন্তব্য শেষ করে এ কথায়: আর তোমার দ্বীনকে এমন সহজ করে দেওয়া, যাতে কোনো কাঠিন্য নেই। সা'দীও শেষ করেন একইভাবে: আল্লাহ তাঁর শরিয়ত ও দ্বীনকে সহজ করে দেন। ইবন কাসীর এক ব্যাখ্যাতেই দুটি পাঠ জুড়ে দেন, সহজ করে দেওয়া নেক কথা ও কাজ, আর সহজ ও ন্যায়নিষ্ঠ শরিয়ত। ৮৭:৭-এর লেখায় সে ব্যাখ্যা আগেই এসেছে, তাই এখানে আর বলা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Revelation Made Light",
          "bn": "ওহির ভার হালকা হবে"
        },
        "p": [
          {
            "en": "One more reading ties the verse to the promise about memory just before it. Al-Qurtubi gives it last, under it is said: We will make the revelation light upon you, until you keep it and act on it. Al-Baghawi gives it too, with one word different: until you keep it and know it. The difference is small but real. In one wording the ease ends in practice, in the other in knowledge, and in both it begins with holding the revelation in memory.",
            "bn": "আরেকটি পাঠ আয়াতটিকে ঠিক আগের, স্মৃতি নিয়ে দেওয়া প্রতিশ্রুতির সঙ্গে বেঁধে দেয়। কুরতুবী এটি আনেন সবশেষে, 'বলা হয়' দিয়ে: আমি তোমার উপর ওহি হালকা করে দেব, যাতে তুমি তা মুখস্থ রাখো আর সে অনুযায়ী আমল করো। বাগাভীও এটি আনেন, শুধু একটি শব্দ আলাদা: যাতে তুমি তা মুখস্থ রাখো আর জানো। পার্থক্য ছোট, কিন্তু আছে। এক ভাষ্যে সহজতার শেষ আমলে, অন্যটিতে জানায়। আর দুটোরই শুরু ওহিকে স্মৃতিতে ধরে রাখা দিয়ে।"
          },
          {
            "en": "This reading hears al-yusra against its setting. The surah has just said sanuqri'uka fa-la tansa, We will make you recite and you will not forget, and on this reading the ease of 87:8 is the ease of carrying what was recited. Neither al-Qurtubi nor al-Baghawi presents it as the main sense. Both bring it in after the reading about doing good, as a further view, and this article keeps it at that rank: a reading the texts record, set beside the others rather than above them.",
            "bn": "এ পাঠ আল-ইউসরাকে বোঝে তার আশপাশের আয়াতের আলোয়। সূরা এইমাত্র বলেছে সানুকরিউকা ফালা তানসা, আমি তোমাকে পড়িয়ে দেব, ফলে তুমি ভুলবে না। এ পাঠে ৮৭:৮-এর সহজতা হলো পড়ানো জিনিসটা বহন করার সহজতা। তবে কুরতুবী বা বাগাভী কেউই একে মূল অর্থ হিসেবে পেশ করেন না। দুজনেই এটি আনেন ভালো কাজের পাঠের পরে, বাড়তি একটি মত হিসেবে। এ লেখাও একে সেই জায়গাতেই রাখে: গ্রন্থে লেখা একটি পাঠ, বাকিগুলোর পাশে, উপরে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Sentence Joins",
          "bn": "বাক্যটি কোথায় গিয়ে জোড়ে"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens his comment with grammar. Wa-nuyassiruka, he says, is ma'tuf, joined by its and to sanuqri'uka in 87:6, and the words innahu ya'lamu al-jahra wa ma yakhfa, He knows the declared and the hidden, are an i'tirad, a parenthesis set inside the sentence. On this analysis the main line runs: We will make you recite and you will not forget, and We will ease you toward ease. The clause about Allah's knowledge stands in between without breaking the chain of promises.",
            "bn": "কুরতুবী তাঁর মন্তব্য শুরু করেন ব্যাকরণ দিয়ে। তাঁর মতে ওয়া নুয়াসসিরুকা মা'তূফ, অর্থাৎ 'ওয়া' দিয়ে ৮৭:৬-এর সানুকরিউকা-র সঙ্গে জোড়া। আর ইন্নাহু ইয়া'লামুল জাহরা ওয়া মা ইয়াখফা, তিনি প্রকাশ্য ও গোপন জানেন, এ অংশটা ই'তিরাদ, বাক্যের ভেতরে বসানো একটি বন্ধনী। এ বিশ্লেষণে মূল বাক্য দাঁড়ায়: আমি তোমাকে পড়িয়ে দেব, তুমি ভুলবে না, আর আমি তোমাকে সহজের দিকে সহজ করে দেব। আল্লাহর জ্ঞানের কথাটা মাঝখানে বসে থাকে, প্রতিশ্রুতির ধারা ভাঙে না।"
          },
          {
            "en": "Al-Baghawi records a reading, again under it is said, that links the verse to what precedes it in another way. On it, the declared is what the Prophet ﷺ recited to Jibril (AS) when the recitation was done, and the hidden is what he recited within himself for fear of forgetting. Then, al-Baghawi says, Allah gave him a promise: We will ease you toward ease, meaning We will make the revelation light on you until you keep it and know it. The fear is answered with an ease.",
            "bn": "বাগাভী আরেকটি পাঠ আনেন, এবারও 'বলা হয়' দিয়ে, যা আয়াতকে আগের কথার সঙ্গে ভিন্নভাবে জোড়ে। এ পাঠে প্রকাশ্য হলো, তিলাওয়াত শেষ হলে নবী ﷺ জিবরীল (আঃ)-কে যা পড়ে শোনাতেন। আর গোপন হলো, ভুলে যাওয়ার ভয়ে তিনি মনে মনে যা পড়তেন। বাগাভী বলেন, এরপর আল্লাহ তাঁকে প্রতিশ্রুতি দিলেন: আমি তোমাকে সহজের দিকে সহজ করে দেব, অর্থাৎ ওহি তোমার উপর হালকা করে দেব, যাতে তুমি তা মুখস্থ রাখো আর জানো। ভয়ের জবাব এল সহজতা দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ease in All His Affairs",
          "bn": "তাঁর সব কাজে সহজতা"
        },
        "p": [
          {
            "en": "Two commentators widen the promise beyond any single reading. The Muyassar glosses: We will ease you toward ease in all your affairs, and among that is making easy for you the receiving of the burdens of the message. Its word for burdens, a'ba', means heavy loads to be carried. Read with it, the verse does not deny that the message was heavy. It promises that the one who received it would be made able to bear it, and then the Muyassar adds the easy religion as one more part of that ease.",
            "bn": "দুজন তাফসীরকার প্রতিশ্রুতিটাকে কোনো একটি পাঠের চেয়ে বড় পরিসরে দেখেন। মুয়াসসার বলে: আমি তোমাকে তোমার সব কাজে সহজের দিকে সহজ করে দেব, আর তার মধ্যে আছে রিসালাতের বোঝা গ্রহণ করা তোমার জন্য সহজ করে দেওয়া। এখানে শব্দটা আ'বা, মানে বয়ে নেওয়ার মতো ভারী বোঝা। এ ব্যাখ্যায় আয়াত অস্বীকার করে না যে বার্তাটা ভারী ছিল। প্রতিশ্রুতি দেয়, যিনি তা গ্রহণ করবেন তাঁকে বহনের সামর্থ্য দেওয়া হবে। তারপর মুয়াসসার সহজ দ্বীনকে সে সহজতারই আরেকটি অংশ হিসেবে যোগ করে।"
          },
          {
            "en": "As-Sa'di calls the verse also a great glad tiding, bishara kabira, and the word also sets it beside the promise before it. Allah, he says, eases His Messenger ﷺ toward ease in all his affairs, and makes His law and His religion easy. As-Sa'di speaks of the Messenger ﷺ by title, while the Muyassar speaks to him directly. In both glosses the person eased is the Prophet ﷺ, and the good news is first of all his. The ease of the law comes after, as part of what he was given.",
            "bn": "সা'দী আয়াতটিকে বলেন 'এটাও এক বড় সুসংবাদ', বিশারা কাবীরা। 'এটাও' কথাটি একে আগের প্রতিশ্রুতির পাশে বসিয়ে দেয়। তিনি বলেন, আল্লাহ তাঁর রাসূল ﷺ-কে সব কাজে সহজের দিকে সহজ করে দেন, আর তাঁর শরিয়ত ও দ্বীনকে সহজ বানান। সা'দী রাসূল ﷺ-এর কথা বলেন তাঁর পদবি ধরে, আর মুয়াসসার কথা বলে সরাসরি তাঁকে সম্বোধন করে। দুই ব্যাখ্যাতেই যাঁকে সহজ করা হচ্ছে তিনি নবী ﷺ, আর সুসংবাদটা সবার আগে তাঁরই। শরিয়তের সহজতা আসে এর পরে, তাঁকে যা দেওয়া হয়েছে তারই অংশ হয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Easier of Two Matters",
          "bn": "দুটি বিষয়ের সহজতরটি"
        },
        "p": [
          {
            "en": "None of the tafsirs consulted for this verse attaches a hadith to it, and none gives an occasion of revelation for it, so the verse is read here from its words and its setting. Two narrations in Sahih al-Bukhari speak of ease in the Prophet's ﷺ own conduct and teaching. They are general, and none of these commentators attaches them to this verse. They are given here only because they show what the ease looked like when he lived it.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে কোনো হাদীস জোড়ে না, কোনো শানে নুযূলও দেয় না। তাই আয়াতটিকে এখানে পড়া হচ্ছে তার শব্দ আর অবস্থান থেকে। সহীহ বুখারীর দুটি বর্ণনা নবী ﷺ-এর নিজের আচরণ ও শিক্ষায় সহজতার কথা বলে। বর্ণনা দুটি সাধারণ, এই তাফসীরকারদের কেউই এগুলোকে এ আয়াতের সঙ্গে যুক্ত করেননি। এখানে আনা হলো শুধু এটুকু দেখাতে যে, তিনি নিজের জীবনে যে সহজতা যাপন করেছেন, তা দেখতে কেমন ছিল।"
          },
          {
            "en": "'Aisha (RA) reports, in Sahih al-Bukhari 3560, that whenever the Prophet ﷺ was given a choice between two matters he took the easier of them, unless it was sinful, and then he kept further from it than anyone. The narration is quoted in full in the entry on 42:36 to 42:38. Like the one that follows, it describes his conduct in general, and none of the commentators consulted here attaches it to 87:8.",
            "bn": "সহীহ বুখারী ৩৫৬০-এ আয়েশা (রাঃ) জানান, দুটি বিষয়ের মধ্যে একটি বেছে নেওয়ার সুযোগ পেলে নবী ﷺ সব সময় সহজতরটি নিতেন, যদি তা গুনাহ না হতো। গুনাহ হলে তিনি তা থেকে থাকতেন সবার চেয়ে দূরে। পুরো বর্ণনাটি উদ্ধৃত আছে ৪২:৩৬ ও ৪২:৩৮-এর লেখায়। পরের বর্ণনাটির মতো এটিও তাঁর সাধারণ আচরণের কথা, আর এখানে দেখা কোনো তাফসীরকারই একে ৮৭:৮-এর সঙ্গে যুক্ত করেননি।"
          },
          {
            "en": "Anas ibn Malik (RA) reports, in Sahih al-Bukhari 69, the Prophet's ﷺ instruction to make things easy for people and not hard, and to give them good news and not drive them away. Its full wording is quoted in the entry on 16:125, and it too is not attached to 87:8. The first narration shows how he chose for himself; the second, how he told others to deal with people. The first also carries its own limit: the easier of two matters, as long as it is not sinful.",
            "bn": "সহীহ বুখারী ৬৯-এ আনাস ইবন মালিক (রাঃ) নবী ﷺ-এর এক নির্দেশ বর্ণনা করেন: মানুষের জন্য সহজ করতে, কঠিন না করতে, সুসংবাদ দিতে আর তাদের দূরে সরিয়ে না দিতে। পুরো ভাষ্য উদ্ধৃত আছে ১৬:১২৫-এর লেখায়, আর এটিও ৮৭:৮-এর সঙ্গে যুক্ত নয়। প্রথম বর্ণনা দেখায়, নিজের বেলায় তিনি কীভাবে বেছে নিতেন। দ্বিতীয়টি দেখায়, মানুষের সঙ্গে আচরণে অন্যদের তিনি কী করতে বলতেন। প্রথমটির সঙ্গে তার সীমাও বাঁধা আছে: দুটির মধ্যে সহজতরটি, যতক্ষণ তা গুনাহ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Walking His Easy Way",
          "bn": "তাঁর সহজ পথে হাঁটা"
        },
        "p": [
          {
            "en": "The promise in this verse was made to the Prophet ﷺ, and every gloss above keeps it his: at-Tabari names him, O Muhammad, the Muyassar addresses him, and as-Sa'di speaks of His Messenger. No reader can claim it as a promise made to himself, that whatever he sets out to do will be made easy. What a reader can do is follow the way that was made easy for him ﷺ, and the readings above describe its shape: good deeds, a law without hardship, a revelation kept and acted on.",
            "bn": "এ আয়াতের প্রতিশ্রুতি দেওয়া হয়েছিল নবী ﷺ-কে, আর উপরের প্রতিটি ব্যাখ্যা তা তাঁরই রাখে। তাবারী নাম ধরে বলেন, হে মুহাম্মাদ। মুয়াসসার তাঁকে সরাসরি সম্বোধন করে, আর সা'দী বলেন তাঁর রাসূলের কথা। কোনো পাঠক একে নিজের প্রতি দেওয়া প্রতিশ্রুতি বলে দাবি করতে পারেন না, যেন তিনি যা-ই করতে চান সহজ হয়ে যাবে। পাঠক যা পারেন তা হলো, নবী ﷺ-এর জন্য যে পথ সহজ করা হয়েছিল সে পথ অনুসরণ করা। উপরের পাঠগুলো সে পথের চেহারাও দেখায়: নেক আমল, কাঠিন্যহীন শরিয়ত, মুখস্থ রাখা ও আমলে আনা ওহি।"
          },
          {
            "en": "Read that way, the verse raises practical questions. When two lawful choices are open, do I reach for the harder one to feel devout, when the one I follow chose the easier? When I teach or advise, do I make the religion heavier than its law, when he told people to make things easy? And when I ask Allah for ease, is it ease toward good, the sense most of these glosses give al-yusra, or only ease away from effort? Ease, in this verse, has a direction.",
            "bn": "এভাবে পড়লে আয়াতটি কিছু বাস্তব প্রশ্ন তোলে। দুটি হালাল পথ খোলা থাকলে আমি কি বেশি ধার্মিক বোধ করার জন্য কঠিনটার দিকে হাত বাড়াই, অথচ যাঁকে অনুসরণ করি তিনি সহজটা নিতেন? কাউকে শেখানো বা পরামর্শ দেওয়ার সময় আমি কি দ্বীনকে তার বিধানের চেয়ে ভারী করে তুলি, অথচ তিনি বলেছেন সহজ করো? আর আল্লাহর কাছে যখন সহজ চাই, তা কি ভালোর দিকে সহজ, যে অর্থ এখানকার বেশিরভাগ ব্যাখ্যা আল-ইউসরাকে দেয়, নাকি শুধু খাটুনি থেকে রেহাই? এ আয়াতে সহজতার একটা অভিমুখ আছে।"
          },
          {
            "en": "Nor is this ease a lowering of the law. The reading al-Qurtubi gives from ad-Dahhak calls it hanifiyya, the upright way, and the report of 'Aisha (RA) draws its limit: the easier of two matters, as long as it is not sinful. Whoever uses this verse to excuse what the law forbids has turned an ease toward good into an ease away from it. The Prophet ﷺ was promised the first, and following him means looking for the same.",
            "bn": "এ সহজতা মানে শরিয়তকে নিচে নামিয়ে আনাও নয়। কুরতুবী দাহহাকের যে পাঠ আনেন, তা একে বলে হানীফিয়্যা, একনিষ্ঠ সরল দ্বীন। আর আয়েশা (রাঃ)-এর বর্ণনা তার সীমা টেনে দেয়: দুটির মধ্যে সহজতরটি, যতক্ষণ তা গুনাহ নয়। শরিয়ত যা নিষেধ করেছে, তার অজুহাত হিসেবে যে এ আয়াত ব্যবহার করে, সে ভালোর দিকের সহজতাকে বানিয়ে ফেলে ভালো থেকে দূরে সরার সহজতা। নবী ﷺ-কে প্রতিশ্রুতি দেওয়া হয়েছিল প্রথমটির, আর তাঁকে অনুসরণ করা মানে সেটাই খোঁজা।"
          }
        ]
      }
    ]
  },
  "87:10": {
    "sections": [
      {
        "h": {
          "en": "A Promise in Three Words",
          "bn": "তিন শব্দের প্রতিশ্রুতি"
        },
        "p": [
          {
            "en": "Sa-yadhdhakkaru man yakhsha: he who fears will be reminded. The verse is three Arabic words long, and it arrives directly after a command of four words in 87:9, fa-dhakkir in nafa'ati adh-dhikra, so remind, if the reminder benefits. The command is addressed to the Prophet ﷺ, yet the verse that answers it does not describe the person who reminds. It describes the person who receives. Before anything else, the surah turns from the speaker to the listener, and asks what kind of heart the reminder needs.",
            "bn": "সাইয়াযযাক্কারু মান ইয়াখশা: যে ভয় করে, সে উপদেশ গ্রহণ করবে। আরবিতে আয়াতটির শব্দ মাত্র তিনটি। ঠিক আগে ৮৭:৯ আয়াতে চারটি শব্দের এক আদেশ: ফাযাক্কির ইন নাফাআতিয যিকরা, কাজেই উপদেশ দাও, যদি উপদেশ উপকার দেয়। আদেশটা নবী ﷺ-এর প্রতি। কিন্তু তার জবাবে যে আয়াত এল, তা উপদেশদাতার কথা বলে না। বলে গ্রহণকারীর কথা। বক্তা থেকে সূরা মুখ ফেরায় শ্রোতার দিকে, আর জানতে চায়, উপদেশ ধারণ করতে কেমন অন্তর লাগে।"
          },
          {
            "en": "The root dh-k-r carries the link. It appears twice in 87:9, in the command dhakkir and in the noun adh-dhikra, and once more here, in yadhdhakkaru. The reminder is given in the first verse and taken in the next. At-Tabari reads the connection in exactly those terms: whoever fears Allah will take the reminder, O Muhammad, when you remind those whom I have commanded you to remind. On his reading the verse is the other half of the command, telling the Prophet ﷺ where his reminding will bear fruit.",
            "bn": "দুই আয়াতকে জুড়ে রেখেছে যাল-কাফ-রা ধাতু। ৮৭:৯ আয়াতে তা এসেছে দুবার, আদেশ যাক্কির আর বিশেষ্য আয-যিকরা রূপে। এখানে আরেকবার, ইয়াযযাক্কারু শব্দে। এক আয়াতে উপদেশ দেওয়া হয়, পরের আয়াতে তা নেওয়া হয়। তাবারী সংযোগটা ঠিক এভাবেই পড়েন। আল্লাহ বলছেন: হে মুহাম্মাদ, যাদের উপদেশ দিতে তোমাকে আদেশ করেছি তাদের যখন উপদেশ দেবে, তখন তা গ্রহণ করবে সে, যে আল্লাহকে ভয় করে। তাঁর পাঠে আয়াতটি আদেশেরই বাকি অর্ধেক। নবী ﷺ-কে জানিয়ে দেয়, তাঁর উপদেশ কোথায় ফল দেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear Aimed at Allah",
          "bn": "ভয়ের লক্ষ্য আল্লাহ"
        },
        "p": [
          {
            "en": "The Arabic gives yakhsha no object. It says only man yakhsha, whoever fears, and leaves the reader to ask: fears what? Each commentator consulted for this verse answers, and the answers overlap without being identical. Al-Baghawi supplies the object in two words: Allah, Mighty and Majestic. The Muyassar says whoever fears his Lord. Al-Qurtubi glosses it with two verbs, whoever is mindful of Allah, yattaqi, and fears Him. In each of these the fear has Allah as its object.",
            "bn": "আরবিতে ইয়াখশা ক্রিয়ার কোনো কর্ম বলা নেই। শুধু মান ইয়াখশা, যে ভয় করে। পাঠকের মনে প্রশ্ন জাগে: কীসের ভয়? এ আয়াতের জন্য সংগৃহীত প্রতিটি তাফসীর এর উত্তর দেয়। উত্তরগুলো কাছাকাছি, তবে হুবহু এক নয়। বাগাভী দুই শব্দে কর্মটি বসিয়ে দেন: মহিমান্বিত ও মহান আল্লাহ। মুয়াসসার বলে, যে তার রবকে ভয় করে। কুরতুবী দুটি ক্রিয়া দিয়ে ব্যাখ্যা করেন: যে আল্লাহর তাকওয়া অবলম্বন করে, ইয়াত্তাকী, আর তাঁকে ভয় করে। এদের প্রত্যেকের কাছে ভয়ের লক্ষ্য আল্লাহ।"
          },
          {
            "en": "At-Tabari adds a second clause: whoever fears Allah and fears His punishment, yakhafu 'iqabahu. Ibn Kathir, in the Arabic and in the English abridgement alike, places the fear in the heart and pairs it with knowledge: a person whose heart fears Allah and who knows that he will meet Him. As-Sa'di pairs it with a different knowledge, the servant's knowledge that Allah will requite him for his deeds. So three readings add something to the bare fear: a punishment, a meeting, a recompense.",
            "bn": "তাবারী আরেকটি অংশ জুড়ে দেন: যে আল্লাহকে ভয় করে এবং তাঁর শাস্তিকে ভয় করে, ইয়াখাফু ইকাবাহু। ইবন কাসীর আরবি মূল আর ইংরেজি সংক্ষেপ দুই জায়গাতেই ভয়কে রাখেন অন্তরে, আর তার সঙ্গে জোড়েন এক জ্ঞান: যার অন্তর আল্লাহকে ভয় করে এবং যে জানে তাঁর সঙ্গে তার সাক্ষাৎ হবে। সা'দী জোড়েন ভিন্ন এক জ্ঞান। বান্দা জানে, আল্লাহ তার আমলের প্রতিদান দেবেন। ফলে তিনটি পাঠ খালি ভয়ের সঙ্গে কিছু যোগ করে: শাস্তি, সাক্ষাৎ, প্রতিদান।"
          },
          {
            "en": "None of these is set against the others in the texts, and this article does not choose among them. What they share is worth noticing. Not one commentator here defines the fear as a mood. Each ties it to Allah, and several tie it to something the one who fears knows: that a meeting is coming, that deeds will be answered. Read this way, the one who fears in 87:10 is first of all someone who has taken a fact seriously, and the feeling follows from the fact.",
            "bn": "তাফসীরগুলোতে এই পাঠগুলোকে পরস্পরের বিপরীতে দাঁড় করানো হয়নি, আর এ লেখাও এদের মধ্যে কোনোটা বেছে নেয় না। তবে এদের মিলটুকু খেয়াল করার মতো। এখানে কোনো মুফাসসিরই ভয়কে নিছক মনের অবস্থা বলেননি। প্রত্যেকে একে আল্লাহর সঙ্গে বেঁধেছেন। কয়েকজন আবার বেঁধেছেন এমন কিছুর সঙ্গে, যা ভয় করা মানুষটি জানে: সাক্ষাৎ আসছে, আমলের জবাব দিতে হবে। এভাবে পড়লে ৮৭:১০ আয়াতে যে ভয় করে, সে প্রথমত এমন একজন, যে একটি সত্যকে গুরুত্ব দিয়ে নিয়েছে। অনুভূতিটা আসে সেই সত্য থেকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "What Being Reminded Does",
          "bn": "উপদেশ নিলে কী হয়"
        },
        "p": [
          {
            "en": "Sa-yadhdhakkaru is glossed most often with one word. Ibn Kathir, al-Baghawi and the Muyassar all give sa-yatta'izu, he will take admonition, will be moved by the warning. Ibn Kathir names its source: he will take admonition from what you convey, O Muhammad. The reminder in this reading is not new information. It is a message already delivered, and the verse is about whether it is taken in. The English abridgement of Ibn Kathir has him receive admonition from what the Prophet ﷺ conveys to him.",
            "bn": "সাইয়াযযাক্কারু শব্দের ব্যাখ্যায় সবচেয়ে বেশি এসেছে একটি শব্দ। ইবন কাসীর, বাগাভী আর মুয়াসসার তিনজনই বলেন সাইয়াত্তাইযু: সে নসিহত গ্রহণ করবে, সতর্কবাণীতে নাড়া খাবে। ইবন কাসীর উৎসটাও বলে দেন। হে মুহাম্মাদ, তুমি যা পৌঁছে দাও, তা থেকেই সে নসিহত নেবে। এ পাঠে উপদেশ নতুন কোনো খবর নয়। বার্তা আগেই পৌঁছে গেছে, আয়াতের প্রশ্ন হলো তা ভেতরে নেওয়া হয় কি না। ইবন কাসীরের ইংরেজি সংক্ষেপেও আছে, নবী ﷺ যা পৌঁছে দেন, তা থেকে সে উপদেশ গ্রহণ করবে।"
          },
          {
            "en": "As-Sa'di opens his comment by naming the group: as for those who benefit, al-muntafi'un, He mentions them in His words, he who fears will be reminded. He then states what the benefit looks like. Fear of Allah, together with the servant's knowledge that Allah will requite his deeds, obliges the servant to hold back from sins and to strive in good works. For as-Sa'di, then, being reminded is measured in conduct: what a person stops doing, and what a person sets out to do.",
            "bn": "সা'দী তাঁর ব্যাখ্যা শুরু করেন দলটির নাম দিয়ে: যারা উপকৃত হয়, আল-মুনতাফিঊন, তাদের কথা আল্লাহ বলেছেন এই বাণীতে, যে ভয় করে সে উপদেশ গ্রহণ করবে। তারপর তিনি বলেন, উপকারটা কেমন হয়। আল্লাহর ভয় থাকলে, আর বান্দা যদি জানে যে আল্লাহ তার আমলের প্রতিদান দেবেন, এ দুটি মিলে তাকে গুনাহ থেকে বিরত থাকতে আর নেক কাজে চেষ্টা করতে বাধ্য করে। সা'দীর কাছে তাই উপদেশ নেওয়ার মাপকাঠি আচরণ: মানুষটি কী ছাড়ল, আর কী করতে শুরু করল।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Fear and Not Hope",
          "bn": "আশা নয়, ভয় কেন"
        },
        "p": [
          {
            "en": "Al-Qurtubi records an observation from al-Mawardi that meets a question a reader may well ask: why does the verse tie the reminder to fear? Al-Mawardi says that the one who hopes, man yarjuhu, may also be reminded. But the reminder of the one who fears is more effective, ablagh, than the reminder of the one who hopes, and so Allah attached it to fear rather than to hope, even though it attaches to both fear and hope.",
            "bn": "কুরতুবী মাওয়ারদীর একটি কথা উদ্ধৃত করেন, যা পাঠকের মনে স্বাভাবিকভাবে জাগা এক প্রশ্নের জবাব দেয়: আয়াত উপদেশকে ভয়ের সঙ্গেই বাঁধল কেন? মাওয়ারদী বলেন, যে আশা করে, মান ইয়ারজূহু, সেও উপদেশ গ্রহণ করতে পারে। তবে যে ভয় করে, তার উপদেশ নেওয়া যে আশা করে তার চেয়ে বেশি কার্যকর, আবলাগ। তাই আল্লাহ একে আশার বদলে ভয়ের সঙ্গে জুড়েছেন, যদিও উপদেশের সম্পর্ক ভয় আর আশা দুটোর সঙ্গেই।"
          },
          {
            "en": "Two things follow from his wording, and both are his, not this article's. First, hope is not excluded: the reminder can reach a hopeful heart too. Second, the choice of fear in the verse is a matter of which works more strongly, not of which alone is valid. Al-Mawardi does not say why fear reaches deeper, and the texts consulted here give no reason, so this article leaves the point where he left it.",
            "bn": "তাঁর কথা থেকে দুটি বিষয় বেরিয়ে আসে, আর দুটিই তাঁর, এ লেখার নয়। প্রথমত, আশাকে বাদ দেওয়া হয়নি। আশাবাদী অন্তরেও উপদেশ পৌঁছাতে পারে। দ্বিতীয়ত, আয়াতে ভয়কে বেছে নেওয়ার কারণ হলো কোনটা বেশি জোরে কাজ করে, কোনটা একমাত্র বৈধ তা নয়। ভয় কেন আরও গভীরে পৌঁছায়, মাওয়ারদী তা বলেননি। সংগৃহীত তাফসীরগুলোতেও কারণটা নেই। তাই এ লেখা বিষয়টা সেখানেই রেখে দেয়, যেখানে তিনি রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighing the Word If",
          "bn": "'যদি' শব্দটির ওজন"
        },
        "p": [
          {
            "en": "The verse before attaches a condition to the command: remind, in nafa'ati adh-dhikra, if the reminder benefits. This verse names who benefits, and the sources consulted for it read the relation in more than one way. Ibn Kathir, whose English abridgement treats 87:9 and 87:10 in one passage, reads the condition plainly: remind where reminding is beneficial. He draws from it the etiquette of spreading knowledge, that it should not be wasted upon those who are not suitable or worthy of it.",
            "bn": "আগের আয়াত আদেশের সঙ্গে একটি শর্ত জুড়েছে: উপদেশ দাও, ইন নাফাআতিয যিকরা, যদি উপদেশ উপকার দেয়। আর এ আয়াত জানায় উপকার পায় কে। দুই আয়াতের সম্পর্কটা সংগৃহীত সূত্রগুলো একাধিকভাবে পড়েছে। ইবন কাসীরের ইংরেজি সংক্ষেপে ৮৭:৯ ও ৮৭:১০ একই অংশে আলোচিত। তিনি শর্তটা সরাসরি পড়েন: যেখানে উপদেশ উপকারে আসে, সেখানে উপদেশ দাও। এ থেকে তিনি ইলম প্রচারের একটি আদব বের করেন। যারা এর উপযুক্ত বা যোগ্য নয়, তাদের পেছনে ইলম অপচয় করা উচিত নয়।"
          },
          {
            "en": "In support he cites two sayings of 'Ali (RA). In the abridgement's English, the first reads: \"You do not tell people any statement that their intellects do not grasp except that it will be a Fitnah (trial) for some of them.\" The second reads: \"Tell people that which they know. Would you like for Allah and His Messenger to be rejected\". These are a Companion's sayings that Ibn Kathir cites under 87:9; the passage gives no chain and no grading for them.",
            "bn": "সমর্থনে তিনি আলী (রাঃ)-এর দুটি উক্তি আনেন। প্রথমটির মর্ম: মানুষের বুদ্ধি যে কথা ধরতে পারে না, এমন কথা তাদের বললে তা তাদের কারও কারও জন্য ফিতনা, অর্থাৎ পরীক্ষা হয়ে দাঁড়ায়। দ্বিতীয়টির মর্ম: মানুষকে সেটুকুই বলো যা তারা জানে। তোমরা কি চাও আল্লাহ ও তাঁর রাসূলকে অস্বীকার করা হোক? এগুলো একজন সাহাবীর উক্তি, ইবন কাসীর ৮৭:৯ আয়াতের আলোচনায় এনেছেন। সেখানে এগুলোর কোনো সনদ বা মান উল্লেখ নেই।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the same particle differently. It says the verse contains the conditional particle in, if, which apparently makes the sentence a conditional statement, but that the command is not in fact meant to be conditional; it is an emphatic statement. The verse, on this reading, says that preaching truth and righteousness is certainly useful, and therefore the beneficial thing should never be abandoned at any time.",
            "bn": "মাআরিফুল কুরআন একই অব্যয়টি পড়ে ভিন্নভাবে। সেখানে বলা হয়েছে, আয়াতে শর্তবাচক অব্যয় ইন, যদি, আছে বলে বাক্যটিকে আপাতদৃষ্টিতে শর্তযুক্ত মনে হয়। কিন্তু আদেশটি আসলে শর্তসাপেক্ষ করা উদ্দেশ্য নয়, এটি জোর দিয়ে বলা কথা। এ পাঠে আয়াতের বক্তব্য হলো, সত্য ও সৎকাজের দাওয়াত নিশ্চয়ই উপকারী। তাই উপকারী এ কাজ কোনো সময়েই ছেড়ে দেওয়া উচিত নয়।"
          },
          {
            "en": "Al-Qurtubi, under 87:10, records a third view with the words wa-qila, it is said, and notes that al-Qushayri reported it: make the reminder and the admonition general, even though admonition benefits only the one who fears, for you still obtain the reward of calling. So one reading places the reminder where it will benefit, another holds that it always benefits, and a third has it given to all while only some take it. The texts set them side by side, and so does this article.",
            "bn": "কুরতুবী ৮৭:১০ আয়াতের আলোচনায় 'বলা হয়েছে', ওয়া কীলা, শব্দে তৃতীয় একটি মত আনেন, আর জানান কুশাইরী এটি বর্ণনা করেছেন। মতটি হলো: তুমি উপদেশ ও নসিহত সবার জন্য ব্যাপক করো। নসিহত যদিও কেবল যে ভয় করে তারই উপকারে আসে, তবু দাওয়াতের সওয়াব তুমি পাবেই। তাহলে এক পাঠে উপদেশ দিতে হবে যেখানে তা উপকারে আসে। আরেক পাঠে উপদেশ সব সময়ই উপকারী। তৃতীয় পাঠে উপদেশ সবাইকে দেওয়া হবে, নেবে কেউ কেউ। তাফসীরগুলো মতগুলোকে পাশাপাশি রেখেছে, এ লেখাও তাই রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verse That Follows",
          "bn": "ঠিক পরের আয়াত"
        },
        "p": [
          {
            "en": "The verse that follows, 87:11, names the other side: one who avoids the reminder. The Muyassar's comment under 87:10 already reads the two together. The one who fears his Lord will take admonition, it says, and the most wretched, al-ashqa, who does not fear his Lord, keeps away from the reminder. The contrast turns on fear of the same Lord: one fears his Lord, the other does not. What becomes of that one is the subject of the verses after, and this article leaves them to their own place.",
            "bn": "পরের আয়াত, ৮৭:১১, অন্য পক্ষের কথা বলে: যে উপদেশ এড়িয়ে চলে। মুয়াসসার ৮৭:১০ আয়াতের ব্যাখ্যাতেই দুটিকে একসঙ্গে পড়ে। সেখানে বলা হয়েছে, যে তার রবকে ভয় করে সে নসিহত নেবে, আর সবচেয়ে হতভাগা, আল-আশকা, যে তার রবকে ভয় করে না, সে উপদেশ থেকে দূরে সরে যায়। বৈপরীত্যটা রবের ভয়কে ঘিরে: একজন রবকে ভয় করে, অন্যজন করে না। তার পরিণতি কী হবে, সেটি পরের আয়াতগুলোর বিষয়। এ লেখা সেগুলোকে তাদের নিজের জায়গায় রেখে দেয়।"
          },
          {
            "en": "Because the pair is framed as two groups, one point needs saying plainly. The verse speaks only of what it names, one who fears and is reminded, set against one who avoids the reminder, and it licenses nothing against any living person or community. It hands no reader the right to sort the people around him into those who fear and those who do not. Ibn Kathir's gloss places the fear in the heart, and no one reading this verse is given sight of another person's heart.",
            "bn": "জোড়াটি যেহেতু দুই দলের ছবি হিসেবে এসেছে, একটি কথা সোজাসুজি বলা দরকার। আয়াতটি শুধু তা-ই বর্ণনা করে যা পাঠে আছে: একজন ভয় করে ও উপদেশ নেয়, অন্যজন উপদেশ এড়িয়ে চলে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আশপাশের মানুষদের ভয়কারী আর ভয়হীন বলে ভাগ করার অধিকারও কোনো পাঠককে দেয় না। ইবন কাসীরের ব্যাখ্যা ভয়কে রাখে অন্তরে। আর এ আয়াত পড়ে কেউ অন্যের অন্তর দেখার চোখ পায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Read From Its Placement",
          "bn": "অবস্থান থেকেই পাঠ"
        },
        "p": [
          {
            "en": "None of the tafsirs consulted for this verse attaches a sound hadith to it, and this article quotes none. The hadiths Ibn Kathir gathers in the same grouped passage concern the surah as a whole, its early recitation and its place in particular prayers, and another he cites belongs to a later verse. None is about 87:10, so none is used here. Nor does this article rely on an occasion of revelation for the verse. None is established in the sources consulted, so the verse is read here from its placement.",
            "bn": "এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদিস যুক্ত করেনি, এ লেখাও কোনো হাদিস উদ্ধৃত করে না। একই অংশে ইবন কাসীর যে হাদিসগুলো এনেছেন, সেগুলো পুরো সূরা নিয়ে: এর প্রথম দিকের তিলাওয়াত আর নির্দিষ্ট কিছু নামাজে এর স্থান। আরেকটি হাদিস পরের এক আয়াতের সঙ্গে সম্পর্কিত। কোনোটিই ৮৭:১০ আয়াত নিয়ে নয়, তাই এখানে কোনোটিই নেওয়া হয়নি। আয়াতটির কোনো শানে নুযূলের উপরও এ লেখা নির্ভর করে না। ব্যবহৃত সূত্রগুলোতে তেমন কিছু প্রতিষ্ঠিত নয়, তাই আয়াতটি এখানে পড়া হয়েছে তার অবস্থান থেকে।"
          },
          {
            "en": "That placement is itself a guide. The surah has just told the Prophet ﷺ that he will be made to recite and will not forget, and that he will be eased toward ease, in 87:6, 87:7 and 87:8; then it commands him to remind. The verses before speak of the reminder's carrier, and this verse of its receiver. Ma'arif al-Qur'an makes the first half of that move in its own words: the preceding verses described the facilities Allah created for the Holy Prophet in performing his prophetic obligation, and 87:9 commands him to perform it.",
            "bn": "অবস্থানটাই পথ দেখায়। ৮৭:৬, ৮৭:৭ ও ৮৭:৮ আয়াতে সূরা সবেমাত্র নবী ﷺ-কে জানিয়েছে, তাঁকে পড়িয়ে দেওয়া হবে আর তিনি ভুলবেন না, আর সহজ পথ তাঁর জন্য আরও সহজ করে দেওয়া হবে। তারপর আসে উপদেশ দেওয়ার আদেশ। আগের আয়াতগুলো উপদেশের বাহককে নিয়ে, আর এ আয়াত তার গ্রহীতাকে নিয়ে। মাআরিফুল কুরআন নিজের ভাষায় এর প্রথম অংশটুকু বলে। আগের আয়াতগুলোতে নবুওয়াতের দায়িত্ব পালনে আল্লাহ নবী ﷺ-এর জন্য যেসব সুবিধা দিয়েছেন তার বর্ণনা ছিল, আর ৮৭:৯ আয়াত তাঁকে সেই দায়িত্ব পালনের আদেশ দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Keeping the Meeting in View",
          "bn": "সাক্ষাতের কথা মনে রেখে"
        },
        "p": [
          {
            "en": "Read as a mirror, the verse asks a question about the reader, not about anyone else. Reminders reach most people constantly: a verse heard in prayer, a funeral, a word from a friend. The verse says the reminder will be taken by one who fears. If reminders keep passing over me without changing anything, the first place to look, on the verse's own terms, is not the reminder itself but the fear behind my listening, or its absence.",
            "bn": "আয়না হিসেবে পড়লে আয়াতটি প্রশ্ন করে পাঠককেই, অন্য কাউকে নয়। উপদেশ তো প্রায় সবার কাছে বারবার আসে: নামাজে শোনা কোনো আয়াত, কোনো জানাযা, বন্ধুর মুখের একটা কথা। আয়াত বলছে, উপদেশ নেবে সে, যে ভয় করে। উপদেশ যদি বারবার আমার উপর দিয়ে চলে যায় আর কিছুই না বদলায়, তবে আয়াতের নিজের হিসাবে প্রথমে দেখার জায়গা উপদেশটা নয়। দেখার জায়গা আমার শোনার পেছনের ভয়টুকু, কিংবা তার না থাকা।"
          },
          {
            "en": "The commentators give that fear a shape one can work with. Ibn Kathir's gloss pairs it with knowing that one will meet Allah; as-Sa'di's pairs it with knowing that deeds will be requited, and measures the reminder by sins left and good deeds sought. Neither describes a feeling to be manufactured. Both describe a fact to be kept in view. A reader who keeps the meeting in view at the hour of a decision has begun to take the reminder in the way their glosses describe.",
            "bn": "মুফাসসিরগণ এই ভয়কে এমন চেহারা দেন, যা জীবনে কাজে লাগানো যায়। ইবন কাসীরের ব্যাখ্যায় ভয়ের সঙ্গী এই জ্ঞান যে আল্লাহর সঙ্গে সাক্ষাৎ হবে। সা'দীর ব্যাখ্যায় এর সঙ্গী এই জ্ঞান যে আমলের প্রতিদান মিলবে। আর উপদেশ কতটা নেওয়া হলো, তা তিনি মাপেন ছেড়ে দেওয়া গুনাহ আর চেষ্টা করা নেক কাজ দিয়ে। কেউই জোর করে বানানো কোনো অনুভূতির কথা বলেন না। দুজনেই বলেন একটি সত্যের কথা, যা চোখের সামনে রাখতে হয়। সিদ্ধান্তের মুহূর্তে যে পাঠক সাক্ষাতের কথা মনে রাখে, সে তাঁদের ব্যাখ্যার ধারায় উপদেশ নিতে শুরু করেছে।"
          },
          {
            "en": "And for anyone who reminds others, the two verses together offer both caution and relief. Ibn Kathir's reading counsels care about where knowledge is offered and how much. Ma'arif al-Qur'an's reading, and the view al-Qurtubi records from al-Qushayri, counsel that it not be withheld. The verse itself places the taking of the reminder with whoever fears, and the view al-Qushayri reported adds that whoever reminds has the reward of calling either way.",
            "bn": "যিনি অন্যদের উপদেশ দেন, তাঁর জন্য দুই আয়াত মিলে সতর্কতাও দেয়, স্বস্তিও দেয়। ইবন কাসীরের পাঠ বলে, ইলম কোথায় আর কতটুকু দেওয়া হচ্ছে সে ব্যাপারে যত্নবান হতে। মাআরিফুল কুরআনের পাঠ আর কুশাইরী থেকে কুরতুবীর আনা মত বলে, উপদেশ আটকে রাখা যাবে না। আয়াত নিজেই বলে দেয়, উপদেশ নেবে সে, যে ভয় করে। আর কুশাইরীর বর্ণিত মত যোগ করে, যিনি উপদেশ দেন, ফল যা-ই হোক, দাওয়াতের সওয়াব তিনি পাবেন।"
          }
        ]
      }
    ]
  },
  "87:12": {
    "sections": [
      {
        "h": {
          "en": "Named by Where He Ends",
          "bn": "শেষ ঠিকানাই যার পরিচয়"
        },
        "p": [
          {
            "en": "Alladhi yasla an-nara al-kubra: the one who will burn in the greatest Fire. The verse is four Arabic words, and it does not stand as a sentence on its own. It opens with alladhi, the one who, and so it reaches back to the last word of 87:11, al-ashqa, the most wretched, who steps around the reminder. As-Sa'di reads the two verses as one statement. As for those who do not benefit, he writes, Allah mentioned them with His words, and he quotes 87:11 and 87:12 together without a break.",
            "bn": "আল্লাযী ইয়াসলান নারাল কুবরা: যে সবচেয়ে বড় আগুনে প্রবেশ করে দগ্ধ হবে। আয়াতটি আরবিতে চারটি শব্দের, আর একা দাঁড়ানো পূর্ণ বাক্য নয়। শুরু হয়েছে আল্লাযী দিয়ে, মানে যে। তাই এটি পেছনে ফিরে ধরে ৮৭:১১ আয়াতের শেষ শব্দটিকে: আল-আশকা, চরম হতভাগা, যে উপদেশ এড়িয়ে পাশ কাটায়। সা'দী দুটি আয়াতকে একটিই বক্তব্য হিসেবে পড়েন। তিনি লেখেন, যারা উপকৃত হয় না, আল্লাহ তাদের কথা বলেছেন এই বাণীতে। তারপর ৮৭:১১ ও ৮৭:১২ তিনি কোনো বিরতি ছাড়াই একসঙ্গে উদ্ধৃত করেন।"
          },
          {
            "en": "The order of the passage shapes how this verse is heard. In 87:9 the Prophet ﷺ is told to remind, and 87:10 says that the one who fears will take the reminder. Then comes the one who avoids it, and this verse gives him no name, no tribe and no history. He is marked by a single thing, the place where his avoiding ends. The surah describes him the way a road is described by its last stop, and leaves the rest of his life unsaid.",
            "bn": "অনুচ্ছেদটির ক্রমই ঠিক করে দেয় আয়াতটি কীভাবে কানে আসবে। ৮৭:৯ আয়াতে নবী ﷺ-কে উপদেশ দিতে বলা হয়েছে। ৮৭:১০ বলছে, যে ভয় করে সে উপদেশ গ্রহণ করবে। এরপর আসে সেই লোক, যে তা এড়িয়ে চলে। এ আয়াত তার নাম বলে না, গোত্র বলে না, অতীতও বলে না। তাকে চেনানো হয় একটিমাত্র জিনিস দিয়ে: তার এড়িয়ে চলা শেষে কোথায় গিয়ে ঠেকে। পথের পরিচয় যেমন দেওয়া হয় শেষ গন্তব্য দিয়ে, সূরাটি তাকেও তেমনি চেনায়। তার জীবনের বাকি সব কথা না বলাই থেকে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "To Arrive, Enter and Suffer",
          "bn": "পৌঁছানো, ঢোকা, সয়ে যাওয়া"
        },
        "p": [
          {
            "en": "The verb is yasla, from the root s-l-y, and the commentators fetched for this verse explain it with different words. At-Tabari glosses it with yarid: the one who comes to the fire of Jahannam, who arrives at it. Al-Muyassar uses two verbs where the Qur'an has one. He will enter, sa-yadkhulu, the immense fire of Jahannam, and he will suffer its heat, yuqasi harraha. The English rendering used here keeps both halves by adding a bracket: who will enter and burn.",
            "bn": "ক্রিয়াটি ইয়াসলা, স-ল-য় ধাতু থেকে। এ আয়াতের জন্য যে তাফসীরগুলো পড়া হয়েছে, সেগুলো একে ব্যাখ্যা করে ভিন্ন ভিন্ন শব্দে। তাবারী এর অর্থ দেন ইয়ারিদ: যে জাহান্নামের আগুনে এসে পৌঁছায়, সেখানে গিয়ে নামে। কুরআনে যেখানে একটি ক্রিয়া, মুয়াসসার সেখানে দুটি ক্রিয়া ব্যবহার করেন। সে জাহান্নামের বিশাল আগুনে ঢুকবে, সায়াদখুলু, আর তার উত্তাপ সয়ে যাবে, ইউকাসী হাররাহা। এখানে ব্যবহৃত ইংরেজি অনুবাদ বন্ধনী যোগ করে দুটো দিকই ধরে রেখেছে: যে প্রবেশ করবে এবং দগ্ধ হবে।"
          },
          {
            "en": "The same verb meets the same word in another surah. In 92:15 the Qur'an says la yaslaha illa al-ashqa, none will burn in it except the most wretched, and there too the next verse opens with alladhi. The commentators' notes on that pair, and on who al-ashqa is there, are set out under 92:14. The verb returns in 84:12, wa yasla sa'ira, and he will burn in a blaze, and in 88:4, tasla naran hamiya, they will burn in a fire intensely hot. Each time it names a person and a fire together.",
            "bn": "একই ক্রিয়া আরেক সূরায় একই শব্দের সঙ্গে দেখা দেয়। ৯২:১৫ আয়াতে কুরআন বলে, লা ইয়াসলাহা ইল্লাল আশকা: চরম হতভাগা ছাড়া কেউ তাতে প্রবেশ করবে না। সেখানেও পরের আয়াত শুরু হয় আল্লাযী দিয়ে। ওই জোড়া নিয়ে, আর সেখানে আল-আশকা কে, তা নিয়ে তাফসীরকারদের আলোচনা আছে ৯২:১৪ আয়াতের লেখায়। ক্রিয়াটি আবার আসে ৮৪:১২ আয়াতে: ওয়া ইয়াসলা সাঈরা, আর সে জ্বলন্ত আগুনে প্রবেশ করবে। আসে ৮৮:৪ আয়াতেও: তাসলা নারান হামিয়া, তারা প্রবেশ করবে প্রচণ্ড উত্তপ্ত আগুনে। প্রতিবারই ক্রিয়াটি একজন মানুষ আর একটি আগুনকে একসঙ্গে উচ্চারণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Greater, by Which Measure?",
          "bn": "বড়, কিন্তু কিসের মাপে?"
        },
        "p": [
          {
            "en": "Al-kubra is the feminine form of akbar, greater or greatest, agreeing with nar, fire, which is feminine in Arabic. A word of comparison invites a question: greater than what? The verse does not say, and the commentators supply the answer in different ways. At-Tabari answers from the Fire itself. It is the fire of Jahannam, he writes, and it is the greatest fire, and by the greatest he means it for the severity of its heat and pain. On his reading the word measures what the Fire does to the person inside it.",
            "bn": "আল-কুবরা হলো আকবার শব্দের স্ত্রীলিঙ্গ রূপ, যার অর্থ বড় বা সবচেয়ে বড়। আরবিতে নার, অর্থাৎ আগুন, স্ত্রীলিঙ্গ, তাই বিশেষণও সেই রূপ নিয়েছে। তুলনার শব্দ শুনলেই প্রশ্ন জাগে: কিসের চেয়ে বড়? আয়াত তা বলে না। তাফসীরকারেরা উত্তরটা দেন ভিন্ন ভিন্ন পথে। তাবারী উত্তর খোঁজেন আগুনের ভেতরেই। তিনি লেখেন, এটি জাহান্নামের আগুন, আর এটিই সবচেয়ে বড় আগুন। সবচেয়ে বড় বলতে তিনি বোঝান এর উত্তাপ ও যন্ত্রণার তীব্রতা। তাঁর পাঠে শব্দটি মাপছে, ভেতরে যে আছে তার উপর আগুন কী করে।"
          },
          {
            "en": "Al-Baghawi glosses al-kubra with two adjectives, al-'azima wa-l-fazi'a, the immense and the dreadful, and then gives a reason that names the comparison outright: because it is greater and fiercer in heat than the fire of this world. Al-Muyassar renders the phrase as the immense fire of Jahannam, with no comparison stated. Al-Qurtubi's note opens with a single word, al-'uzma, the immense, in a sentence he closes with al-Farra's name. So far the glosses agree that the word speaks of size and severity. They part ways when they come to name the smaller term.",
            "bn": "বাগাভী আল-কুবরার অর্থ দেন দুটি বিশেষণে: আল-আযীমা ওয়াল-ফাযীআ, বিশাল ও ভয়ংকর। তারপর একটা কারণ দেন, যাতে তুলনাটা সরাসরি নাম ধরে আসে: কারণ এটি দুনিয়ার আগুনের চেয়ে বড় এবং উত্তাপে বেশি প্রচণ্ড। মুয়াসসার শব্দবন্ধটি লেখেন জাহান্নামের বিশাল আগুন হিসেবে, কোনো তুলনা না টেনে। কুরতুবীর আলোচনা শুরু হয় একটিমাত্র শব্দে: আল-উযমা, বিশাল। যে বাক্যে শব্দটি আছে, তার শেষে তিনি ফাররার নাম দেন। এ পর্যন্ত সবাই একমত যে শব্দটি আকার আর তীব্রতার কথা বলছে। পথ আলাদা হয় তখন, যখন তুলনার ছোট দিকটার নাম বলতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Deeper Layer or Lesser Fire",
          "bn": "গভীর স্তর, নাকি ছোট আগুন"
        },
        "p": [
          {
            "en": "Al-Qurtubi then sets two answers side by side. The first is the rest of that sentence, which he credits to al-Farra': the greatest fire is the lowest of the layers of the Fire, as-sufla min atbaq an-nar. On this reading the comparison runs inside the Fire. It has layers, and the layer named here is the lowest of them, so al-kubra ranks a part of the Fire against the other parts. Al-Qurtubi gives this with al-Farra's name on it and adds no argument of his own for or against it.",
            "bn": "এরপর কুরতুবী দুটি উত্তর পাশাপাশি রাখেন। প্রথমটি ওই বাক্যেরই বাকি অংশ, যা তিনি ফাররার নামে দেন: সবচেয়ে বড় আগুন হলো জাহান্নামের স্তরগুলোর মধ্যে সবচেয়ে নিচেরটি, আস-সুফলা মিন আতবাকিন নার। এই পাঠে তুলনা চলে আগুনের ভেতরেই। আগুনের স্তর আছে, আর এখানে যার কথা বলা হচ্ছে সেটি সবার নিচের স্তর। তাই আল-কুবরা আগুনের এক অংশকে বাকি অংশের সঙ্গে মেপে দেখায়। কুরতুবী কথাটি ফাররার নামেই উল্লেখ করেন। এর পক্ষে বা বিপক্ষে নিজের কোনো যুক্তি যোগ করেন না।"
          },
          {
            "en": "The second answer he relays from al-Hasan, and he notes that Yahya ibn Sallam said it too: the greater fire is the fire of Jahannam, and the lesser, as-sughra, is the fire of this world. Here the comparison runs between two worlds. Every fire a person has ever seen is the small one, and the verse names the other by setting it against what the listener already knows. Al-Baghawi's reason, quoted in the section above, sits close to this second answer, though he does not use the word sughra.",
            "bn": "দ্বিতীয় উত্তরটি তিনি আনেন হাসান থেকে, আর জানান যে ইয়াহইয়া ইবন সাল্লামও একই কথা বলেছেন: বড় আগুন জাহান্নামের আগুন, আর ছোট আগুন, আস-সুগরা, দুনিয়ার আগুন। এখানে তুলনা চলে দুই জগতের মধ্যে। মানুষ জীবনে যত আগুন দেখেছে, সবই ওই ছোট আগুন। আয়াতটি অন্যটির পরিচয় দেয় শ্রোতার চেনা জিনিসের পাশে রেখে। আগের অংশে উদ্ধৃত বাগাভীর কারণটি এই দ্বিতীয় উত্তরের কাছাকাছি, যদিও তিনি সুগরা শব্দটি ব্যবহার করেননি।"
          },
          {
            "en": "Al-Qurtubi does not choose between the two, and this article does not either. One reading measures the Fire against itself and speaks of depth. The other measures it against the hearth and the lamp and speaks of degree. Both keep the full weight of the word, and the verse can carry either one. What neither reading does is soften the warning. On both of them, the fire named here lies beyond anything the listener has met or can picture.",
            "bn": "কুরতুবী দুটির কোনোটিকে বেছে নেন না, এ লেখাও নেয় না। একটি পাঠ আগুনকে মাপে আগুনেরই সঙ্গে, তাই কথা বলে গভীরতার। অন্যটি মাপে চুলা আর প্রদীপের আগুনের সঙ্গে, তাই কথা বলে মাত্রার। দুটিই শব্দটির পুরো ভার ধরে রাখে, আর আয়াত দুটোর যেকোনোটি বহন করতে পারে। কোনো পাঠই সতর্কবাণীকে হালকা করে না। দুই পাঠেই এখানে যে আগুনের কথা, শ্রোতা যা দেখেছে বা কল্পনা করতে পারে, তা তার সবকিছুর ঊর্ধ্বে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hearth as a Reminder",
          "bn": "চুলার আগুনও স্মারক"
        },
        "p": [
          {
            "en": "If the lesser fire is the fire of this world, the Qur'an has already said what that fire is for. In Surat al-Waqi'ah the listener is asked about the fire that you kindle (56:71), and then told: We have made it a reminder, tadhkira, and provision for the travellers (56:73). Tadhkira shares its root, dh-k-r, with adh-dhikra, the reminder, in 87:9, the very thing the most wretched steps around in 87:11. The link lies in the words themselves; no commentary fetched for this verse draws it, and it is offered here only as a reading.",
            "bn": "ছোট আগুন যদি দুনিয়ার আগুন হয়, তবে সেই আগুন কিসের জন্য, কুরআন আগেই বলে রেখেছে। সূরা ওয়াকিআয় শ্রোতাকে জিজ্ঞেস করা হয় সেই আগুনের কথা, যা তোমরা জ্বালাও (৫৬:৭১)। তারপর বলা হয়: আমি তাকে বানিয়েছি তাযকিরা, এক স্মারক, আর মুসাফিরদের জন্য উপকারের জিনিস (৫৬:৭৩)। তাযকিরা শব্দের ধাতু য-ক-র, আর ৮৭:৯ আয়াতের আয-যিকরা, উপদেশ, এসেছে একই ধাতু থেকে। ৮৭:১১ আয়াতে চরম হতভাগা ঠিক এই উপদেশটাই এড়িয়ে যায়। যোগসূত্রটা শব্দের ভেতরেই আছে। এ আয়াতের জন্য পড়া কোনো তাফসীর তা টানেনি, তাই এখানে কেবল একটি পাঠ হিসেবেই রাখা হলো।"
          },
          {
            "en": "A sound narration speaks to the same comparison, though no commentary fetched for this verse attaches it here. In al-Bukhari's Sahih (3265), Abu Hurayra reports the Prophet ﷺ saying that the fire people know is one part of seventy of the fire of Jahannam, and that each of the other parts is as hot as this one. Its full wording is quoted under 56:73. It is a general narration about the Fire, not an occasion of revelation for 87:12.",
            "bn": "একটি সহীহ হাদীস এই তুলনার কথাই বলে, যদিও এ আয়াতের জন্য পড়া কোনো তাফসীর হাদীসটিকে এখানে যুক্ত করেনি। বুখারী তাঁর সহীহ গ্রন্থে (৩২৬৫) বর্ণনা করেছেন, আবু হুরায়রা (রাঃ) জানান যে নবী ﷺ বলেছেন, মানুষের চেনা আগুন জাহান্নামের আগুনের সত্তর ভাগের এক ভাগ, আর বাকি প্রতিটি ভাগই একই রকম উত্তপ্ত। হাদীসটির পূর্ণ ভাষ্য উদ্ধৃত আছে ৫৬:৭৩ আয়াতের লেখায়। এটি জাহান্নাম সম্পর্কে একটি সাধারণ হাদীস, ৮৭:১২ আয়াত নাযিলের উপলক্ষ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Rising Over the Hearts",
          "bn": "হৃদয় পর্যন্ত যে আগুন"
        },
        "p": [
          {
            "en": "As-Sa'di adds a single clause to the verse and nothing more. The greatest Fire, he says, is an-nar al-muqada allati tattali'u 'ala al-af'ida, the kindled fire that mounts up over the hearts. He does not number the verse he is borrowing, but the wording is that of 104:6 and 104:7, where the Fire is called the fire of Allah, kindled, which mounts directed at the hearts. As-Sa'di uses the phrase as a description of al-kubra and draws no further point from it in his note on this verse.",
            "bn": "সা'দী আয়াতটির সঙ্গে একটিমাত্র বাক্যাংশ যোগ করেন, এর বেশি কিছু নয়। তিনি বলেন, সবচেয়ে বড় আগুন হলো আন-নারুল মূকাদা আল্লাতী তাত্তালিউ আলাল আফইদা: সেই প্রজ্বলিত আগুন, যা হৃদয়ের উপর চড়ে ওঠে। কোন আয়াত থেকে নিচ্ছেন, তিনি তার নম্বর দেন না। তবে শব্দগুলো ১০৪:৬ ও ১০৪:৭ আয়াতের, যেখানে আগুনকে বলা হয়েছে আল্লাহর প্রজ্বলিত আগুন, যা হৃদয় পর্যন্ত পৌঁছে যায়। সা'দী কথাটি আল-কুবরার বর্ণনা হিসেবেই ব্যবহার করেন। এ আয়াতের আলোচনায় এ থেকে আর কোনো সিদ্ধান্ত টানেন না।"
          },
          {
            "en": "A reader may still notice where his chosen words land. The passage began with a reminder that some take in, and 87:10 placed that taking in the one who fears, which is a state of the heart. As-Sa'di describes the end of the other path with a fire that reaches the heart. This is an observation on the passage and not his stated argument, so it should be held lightly. It does suggest why the verse is set beside the command to remind: what is at stake in the hearing is a heart.",
            "bn": "তবু পাঠক খেয়াল করতে পারেন, তাঁর বেছে নেওয়া শব্দগুলো কোথায় গিয়ে পড়ে। অনুচ্ছেদটি শুরু হয়েছিল এমন এক উপদেশ দিয়ে, যা কেউ কেউ গ্রহণ করে। ৮৭:১০ আয়াত সেই গ্রহণ করাকে রেখেছে ভয়কারীর কাছে, আর ভয় হৃদয়েরই অবস্থা। অন্য পথের শেষটা সা'দী বর্ণনা করেন এমন আগুন দিয়ে, যা হৃদয়ে পৌঁছায়। এটা অনুচ্ছেদ নিয়ে একটা পর্যবেক্ষণ, তাঁর বলা যুক্তি নয়, তাই একে হালকাভাবেই ধরা উচিত। তবু এ থেকে বোঝা যায়, আয়াতটি কেন উপদেশ দেওয়ার আদেশের পাশে বসানো। শোনার সময় যা বাজি থাকে, তা একটি হৃদয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Nearer Before the Greater",
          "bn": "বড়টির আগে কাছেরটি"
        },
        "p": [
          {
            "en": "The Qur'an pairs a lesser and a greater in the same way elsewhere. In 32:21 Allah says He will surely make them taste the nearer punishment, al-'adhab al-adna, short of the greater punishment, al-'adhab al-akbar, that perhaps they will return. There the smaller comes first and carries a purpose: it is meant to turn people back before the larger arrives. The next surah, al-Ghashiyah, closes its own warning with the same word as well: Allah will punish him with the greatest punishment, al-'adhab al-akbar (88:24).",
            "bn": "কুরআন অন্য জায়গাতেও এভাবে ছোট আর বড়কে জোড়া বাঁধে। ৩২:২১ আয়াতে আল্লাহ বলেন, বড় শাস্তি, আল-আযাবুল আকবার, আসার আগে তিনি তাদের অবশ্যই কাছের শাস্তি, আল-আযাবুল আদনা, আস্বাদন করাবেন, যাতে তারা ফিরে আসে। সেখানে ছোটটি আগে আসে, আর তার একটা উদ্দেশ্য আছে। বড়টি আসার আগেই মানুষকে ফিরিয়ে আনা। পরের সূরা গাশিয়াও নিজের সতর্কবাণী শেষ করে একই শব্দে: আল্লাহ তাকে দেবেন সবচেয়ে বড় শাস্তি, আল-আযাবুল আকবার (৮৮:২৪)।"
          },
          {
            "en": "Read beside those verses, al-kubra here does not stand alone. Whatever the smaller fire is taken to be, it belongs to the time in which turning back is still possible, and the reminder of 87:9 is spoken inside that time. The greater fire is named so that the listener weighs the two while the choice is still open. This is drawn from the wording of the verses quoted, not from a commentator on 87:12, and it is offered as reflection rather than as tafsir.",
            "bn": "ওই আয়াতগুলোর পাশে রেখে পড়লে এখানকার আল-কুবরা আর একা থাকে না। ছোট আগুন বলতে যা-ই বোঝানো হোক, তা সেই সময়ের জিনিস, যখন ফিরে আসা এখনো সম্ভব। ৮৭:৯ আয়াতের উপদেশও শোনানো হচ্ছে ঠিক সেই সময়ের ভেতরে। বড় আগুনের নাম নেওয়া হয়েছে, যাতে সিদ্ধান্তের দরজা খোলা থাকতেই শ্রোতা দুটিকে মেপে দেখে। কথাটা উদ্ধৃত আয়াতগুলোর শব্দ থেকে নেওয়া, ৮৭:১২ আয়াতের কোনো তাফসীরকারের কাছ থেকে নয়। তাই এটি তাফসীর হিসেবে নয়, চিন্তার খোরাক হিসেবে রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Then, Neither Death Nor Life",
          "bn": "তারপর, না মৃত্যু না জীবন"
        },
        "p": [
          {
            "en": "The burning is not the end of the description. The next verse opens with thumma, then: he will neither die in it nor live (87:13). The same words, la yamutu fiha wa la yahya, close 20:74, said of whoever comes to his Lord as a criminal. Al-Muyassar explains our verse and the next in one line: he will enter the immense fire of Jahannam and suffer its heat, then not die in it and find rest, nor live a life that benefits him. Ibn Kathir, commenting on 87:13, says the same in nearly the same words.",
            "bn": "দগ্ধ হওয়াতেই বর্ণনা শেষ হয় না। পরের আয়াত শুরু হয় সুম্মা দিয়ে, মানে তারপর: সে সেখানে মরবেও না, বাঁচবেও না (৮৭:১৩)। এই একই শব্দ, লা ইয়ামূতু ফীহা ওয়া লা ইয়াহইয়া, ২০:৭৪ আয়াতের শেষেও আছে, যে অপরাধী হয়ে রবের কাছে আসে তার সম্পর্কে। মুয়াসসার আমাদের আয়াত আর পরেরটি এক বাক্যে ব্যাখ্যা করেন: সে জাহান্নামের বিশাল আগুনে ঢুকবে আর তার উত্তাপ সইবে। তারপর সেখানে মরে বিশ্রামও পাবে না, আবার এমন জীবনও পাবে না যা তার উপকারে আসে। ইবন কাসীরও ৮৭:১৩ আয়াতের ব্যাখ্যায় প্রায় একই শব্দে একই কথা বলেন।"
          },
          {
            "en": "No commentary fetched for this verse attaches a hadith to 87:12 itself. Ibn Kathir's narrations come under 87:13. From Imam Ahmad, in a wording that Muslim also records (185), Abu Sa'id al-Khudri reports the Prophet ﷺ speaking of the people of the Fire who are its own people, and of others whom it touches for their sins and who are later brought out by intercession. That narration explains the words neither die nor live, so it belongs with the next verse, and this article leaves it there.",
            "bn": "এ আয়াতের জন্য পড়া কোনো তাফসীর খোদ ৮৭:১২ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। ইবন কাসীরের বর্ণনাগুলো এসেছে ৮৭:১৩ আয়াতের নিচে। ইমাম আহমাদ থেকে, আর এমন শব্দে যা মুসলিমও বর্ণনা করেছেন (১৮৫), আবু সাঈদ খুদরী (রাঃ) জানান, নবী ﷺ জাহান্নামের সেই অধিবাসীদের কথা বলেছেন যারা সেখানকারই লোক। আর বলেছেন আরেক দলের কথা, গুনাহের কারণে আগুন যাদের স্পর্শ করবে, পরে শাফাআতের মাধ্যমে যাদের বের করে আনা হবে। হাদীসটি না মরা আর না বাঁচার কথার ব্যাখ্যা দেয়। তাই এর জায়গা পরের আয়াতে, আর এ লেখা একে সেখানেই রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Describing a Path, Naming No One",
          "bn": "পথের বর্ণনা, কারও নাম নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes the one who avoids the reminder by the place where he ends, and it gives no name. It licenses nothing against any living person or community. No reader is given the right to point at a neighbour, a relative or a group and call them al-ashqa, the one who will burn in the greatest Fire. The verse speaks of where a path ends; it does not tell anyone listening who is walking that path to its end, and it names no one.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। যে উপদেশ এড়িয়ে চলে, আয়াতটি তার বর্ণনা দেয় তার শেষ ঠিকানা দিয়ে, কোনো নাম দেয় না। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। প্রতিবেশী, আত্মীয় বা কোনো দলের দিকে আঙুল তুলে তাকে আল-আশকা বলার, সবচেয়ে বড় আগুনে দগ্ধ হবে বলে দেওয়ার অধিকার কোনো পাঠককে দেওয়া হয়নি। আয়াতটি বলে একটা পথ কোথায় গিয়ে শেষ হয়। কে সেই পথ ধরে শেষ পর্যন্ত যাবে, তা কোনো শ্রোতাকে জানায় না, কারও নামও নেয় না।"
          },
          {
            "en": "What the verse does give is a direction for the one listening. It sits inside a passage about how a reminder is received, and the first person a reminder reaches is the one who hears it. So the question it leaves is not who else will burn. It is what I will do with the next reminder that comes to me, whether in a verse, a sermon or a friend's honest word: take it in, or step around it as though nothing had been said.",
            "bn": "আয়াতটি যা দেয়, তা শ্রোতার জন্য একটা দিকনির্দেশ। উপদেশ কীভাবে গ্রহণ করা হয়, এমন এক অনুচ্ছেদের ভেতরে আয়াতটির জায়গা। আর উপদেশ সবার আগে পৌঁছায় তার কাছে, যে তা শোনে। তাই প্রশ্নটা এই নয় যে আর কে দগ্ধ হবে। প্রশ্ন হলো, পরের উপদেশ যখন আমার কাছে আসবে, কোনো আয়াতে, কোনো খুতবায়, কিংবা বন্ধুর সৎ কথায়, তখন আমি কী করব। তা গ্রহণ করব, নাকি এমনভাবে পাশ কাটিয়ে যাব, যেন কিছুই বলা হয়নি।"
          }
        ]
      }
    ]
  },
  "87:13": {
    "sections": [
      {
        "h": {
          "en": "Six Words, Two Denials",
          "bn": "ছয় শব্দে দুটি না"
        },
        "p": [
          {
            "en": "Thumma la yamutu fiha wa la yahya: then he neither dies in it nor lives. The \"he\" is the most wretched of 87:11, who steps around the reminder, and \"it\" is the greatest Fire of 87:12. The verse describes him, and it licenses nothing against any living person or community. Ibn 'Ashur reads it as a second description hung on the same \"the one who\": he who burns in the greatest Fire, and who then neither dies there nor lives. With it the surah's warning ends. The next words, in 87:14, already speak of success.",
            "bn": "ছুম্মা লা ইয়ামূতু ফীহা ওয়া লা ইয়াহইয়া: তারপর সে সেখানে মরবেও না, বাঁচবেও না। এই 'সে' হলো ৮৭:১১ আয়াতের সবচেয়ে হতভাগা মানুষটি, যে উপদেশকে পাশ কাটিয়ে যায়। আর 'সেখানে' মানে ৮৭:১২ আয়াতের সবচেয়ে বড় আগুনে। আয়াতটি তারই বর্ণনা দেয়। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। ইবন আশূর আয়াতটিকে পড়েন একই মানুষের দ্বিতীয় পরিচয় হিসেবে: যে সবচেয়ে বড় আগুনে জ্বলবে, আর তারপর সেখানে মরবেও না, বাঁচবেও না। এখানেই এ সূরার সতর্কবাণী শেষ। ৮৭:১৪ আয়াতের প্রথম কথাটাই সাফল্যের।"
          },
          {
            "en": "The same denial closes 20:74, about whoever comes to his Lord as a criminal, and the reflection there explains its two halves, with a poet's line and the picture of a soul held at the throat. This verse has something 20:74 does not have: it opens with thumma, then. It also stands in another place, between a command to remind and a promise of success. This page stays with those two things, and with what the commentators say about this verse in particular.",
            "bn": "২০:৭৪ আয়াতের শেষেও এই একই কথা আছে, যে অপরাধী হয়ে রবের কাছে আসে তার ব্যাপারে। কথাটির দুই অংশের ব্যাখ্যা, এক কবির পঙ্‌ক্তি আর কণ্ঠনালিতে আটকে থাকা প্রাণের ছবি, সবই আছে সেই আয়াতের আলোচনায়। তবে এ আয়াতে এমন কিছু আছে, যা ২০:৭৪ আয়াতে নেই। এর শুরু 'ছুম্মা' দিয়ে, মানে তারপর। এর জায়গাটাও আলাদা: এক পাশে উপদেশ দেওয়ার হুকুম, অন্য পাশে সাফল্যের সুসংবাদ। এ লেখা থাকবে এই দুটি বিষয় নিয়ে, আর বিশেষ করে এ আয়াত নিয়ে তাফসীরকারেরা যা বলেছেন, তা নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "If You Are Hurting Today",
          "bn": "আজ যদি আপনার মন ভেঙে থাকে"
        },
        "p": [
          {
            "en": "If thoughts of ending your life are near you, please do not stay alone with them. Such thoughts are not a sin to be ashamed of, and they are no sign that Allah has left you. This verse is not about your pain. Tell someone close to you now, in plain words, and stay with that person until you feel safe. Contact a doctor, your local emergency service or a crisis line. Pain that seems fixed can change, and people can help you through it. Asking them for help does not take you away from Allah's mercy.",
            "bn": "নিজের জীবন শেষ করার চিন্তা যদি আপনার মনে আসে, দয়া করে তা নিয়ে একা থাকবেন না। এমন চিন্তা আসা লজ্জা পাওয়ার মতো কোনো গুনাহ নয়। আল্লাহ আপনাকে ছেড়ে গেছেন, এটা তার লক্ষণও নয়। এ আয়াত আপনার কষ্টের কথা বলছে না। কাছের কাউকে এখনই সোজা কথায় জানান, আর নিরাপদ বোধ না করা পর্যন্ত তাঁর সঙ্গেই থাকুন। ডাক্তার, আপনার এলাকার জরুরি সেবা বা সংকটকালীন হেল্পলাইনে যোগাযোগ করুন। যে কষ্ট অনড় মনে হয়, তাও বদলাতে পারে, আর তা পার হতে মানুষ আপনাকে সাহায্য করতে পারে। তাদের কাছে সাহায্য চাইলে আল্লাহর রহমত থেকে দূরে সরে যাওয়া হয় না।"
          },
          {
            "en": "And if you have lost someone this way, nothing here passes judgement on them. No reader can speak for their end, and this page does not try. Allah knows what they were carrying, and His mercy embraces all things (7:156). Please be gentle with yourself, and let others keep you company in your grief. The commentators' explanations begin in the next section, and they can wait until you are ready.",
            "bn": "আর এভাবে যদি আপনি কাউকে হারিয়ে থাকেন, এখানে তাঁর সম্পর্কে কোনো রায় নেই। তাঁর শেষ কেমন হলো, তা কোনো পাঠক বলতে পারে না, এ লেখাও সে চেষ্টা করে না। তিনি কী কষ্ট বয়ে বেড়াচ্ছিলেন, আল্লাহ তা জানেন, আর তাঁর রহমত সব কিছুকে ঘিরে আছে (৭:১৫৬)। নিজের প্রতি কোমল থাকুন, শোকের সময়টায় অন্যদের পাশে থাকতে দিন। তাফসীরকারদের ব্যাখ্যা শুরু হচ্ছে পরের অংশে। আপনি তৈরি না হওয়া পর্যন্ত তা অপেক্ষা করতে পারে।"
          },
          {
            "en": "There you will read that the man in this verse does not die and so find rest. The commentators are saying what is withheld from the most wretched, in the Fire, in the next life. They are not describing anyone's illness, grief or exhaustion now, and they do not teach that dying brings peace. If someone says of a hard month that they were neither living nor dead, they are not the person in this verse, and nobody should quote it at them.",
            "bn": "সেখানে পাবেন, আয়াতের মানুষটি মরবে না যে আরাম পাবে। তাফসীরকারেরা বোঝাচ্ছেন, আখিরাতের জাহান্নামে সবচেয়ে হতভাগা মানুষটিকে কী দেওয়া হবে না। এখন কারও অসুখ, শোক বা ক্লান্তির বর্ণনা তাঁরা দিচ্ছেন না। মরলে শান্তি মেলে, এমন শিক্ষাও দিচ্ছেন না। কঠিন একটা মাস পার করে কেউ যদি বলে, না বেঁচে ছিলাম, না মরে, সে এ আয়াতের মানুষ নয়। তাকে এ আয়াত শোনানোও কারও উচিত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Then: In Time or Degree?",
          "bn": "'তারপর' কি সময়ে, না মাত্রায়?"
        },
        "p": [
          {
            "en": "Thumma usually puts one event after another in time. Many commentators hear something else in it here. Ar-Razi says the word is used because this state is more dreadful and greater than the burning itself, so it comes after the burning in degrees of severity. Abu as-Su'ud gives the reason in a few words: wavering between death and life is more dreadful than the burning. Abu Hayyan, as-Samin and al-Alusi read it the same way, while az-Zamakhshari and an-Nasafi pass it on with \"it is said\".",
            "bn": "'ছুম্মা' সাধারণত সময়ের হিসাবে একটা ঘটনার পরে আরেকটাকে বসায়। এখানে অনেক তাফসীরকার তাতে অন্য কিছু শোনেন। রাযী বলেন, শব্দটা আনা হয়েছে কারণ এই অবস্থা আগুনে জ্বলার চেয়েও ভয়াবহ, আরও বড়। তাই কঠোরতার ধাপে এটি জ্বলার পরের ধাপ। আবুস সুঊদ কারণটা বলেন অল্প কথায়: মরা আর বাঁচার মাঝে দুলতে থাকা জ্বলার চেয়েও ভয়াবহ। আবু হাইয়ান, সামীন ও আলূসীও এভাবেই পড়েন। যামাখশারী ও নাসাফী কথাটা আনেন 'বলা হয়েছে' বলে।"
          },
          {
            "en": "Ibn 'Ashur works it out more slowly. The burning is already taking place, he says, and a further degree is added to it: no rest from it through death, and no way out of it through life. Al-Biqa'i hears awe in the same small word. A fire like this would, in the ordinary way of things, destroy very quickly. That it does not, he says, shows that no one knows how great its Ordainer's might is except Allah, and no one but Him knows how far this stage rises above the burning.",
            "bn": "ইবন আশূর কথাটা আরও ধীরে খোলেন। তিনি বলেন, জ্বলা তো চলছেই, তার উপর যোগ হলো আরও এক ধাপ: মরে গিয়ে সেখান থেকে আরাম নেই, বেঁচে থেকেও বেরোনোর পথ নেই। ছোট্ট এই শব্দেই বিকাঈ শোনেন বিস্ময়। সাধারণ নিয়মে এমন আগুন খুব দ্রুত সব শেষ করে দেয়। অথচ এখানে তা হয় না। তিনি বলেন, এতে বোঝা যায়, যিনি এটি নির্ধারণ করেছেন তাঁর মহত্ত্ব কত, তা আল্লাহ ছাড়া কেউ জানে না। আর এই ধাপ জ্বলার কত উপরে, সেটাও জানেন কেবল তিনি।"
          }
        ]
      },
      {
        "h": {
          "en": "What Each Half Withholds",
          "bn": "কোন 'না' কী আটকে রাখে"
        },
        "p": [
          {
            "en": "On the plain sense the commentaries agree closely. He does not die and so find rest: al-Baghawi, al-Qurtubi, Ibn Kathir and al-Muyassar all say so. Nor does he live, they continue, a life that benefits him. Others change one word. Al-Jalalayn has a pleasant life, as-Sam'ani a life with rest in it, at-Tantawi a good life with some ease in it. So what \"nor lives\" denies is not every kind of life, but a life with some good in it. As-Sa'di and ar-Razi set 35:36 beside the verse, and it has its own reflection.",
            "bn": "সোজা অর্থটায় তাফসীরগুলো প্রায় একমত। সে মরবে না যে আরাম পাবে: এ কথা বলেন বাগাভী, কুরতুবী, ইবন কাসীর, আর মুয়াসসারেও তা-ই আছে। তাঁরা সঙ্গে যোগ করেন, এমন জীবনও সে পাবে না যা তার কাজে আসে। অন্যরা একটা শব্দ বদলান। জালালাইনে আছে তৃপ্তির জীবন, সামআনী বলেন আরাম আছে এমন জীবন, তানতাবী বলেন কিছুটা স্বস্তি আছে এমন ভালো জীবন। তাই 'বাঁচবেও না' কথাটায় সব রকম জীবন নাকচ হয়নি, নাকচ হয়েছে এমন জীবন, যাতে কিছু ভালো আছে। সা'দী ও রাযী আয়াতটির পাশে ৩৫:৩৬ রাখেন, সে আয়াতের আলাদা আলোচনা আছে।"
          },
          {
            "en": "Is he alive, then? Ibn 'Atiyya answers directly: he is without doubt alive, but his is neither a death that gives rest nor a life that is pleasant. Ibn Kathir adds why even the life he has does him harm: through it he feels what he is punished with. Ibn 'Ashur says much the same from the other side. On his reading, \"he does not die\" means that feeling does not leave him. There is no need for us to dwell on the scene.",
            "bn": "তাহলে সে কি জীবিত? ইবন আতিয়্যা সরাসরি জবাব দেন: নিঃসন্দেহে সে জীবিত। তবে তার কপালে আরামের মৃত্যুও নেই, তৃপ্তির জীবনও নেই। যে জীবনটুকু তার আছে তাও কেন ক্ষতি, ইবন কাসীর তা বলে দেন: সেই জীবন দিয়েই সে শাস্তিটা টের পায়। ইবন আশূর একই কথা বলেন উল্টো দিক থেকে। তাঁর ব্যাখ্যায় 'মরবে না' মানে অনুভূতি তাকে ছেড়ে যাবে না। দৃশ্যটা নিয়ে আমাদের কথা বাড়ানোর দরকার নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Nor Lives Was Needed",
          "bn": "'বাঁচবেও না' কেন বলতে হলো"
        },
        "p": [
          {
            "en": "If he does not die, why add that he does not live? Ibn 'Ashur calls the addition a safeguard. Everyone knows that burning kills. Told only that this man does not die, listeners might suppose that the fire was a mild one, and people who were being warned could take comfort from that. The words \"nor lives\" close that door. He adds that this is not the Arabic habit of denying two things to describe a middle state, as in 24:35, \"neither of the east nor of the west\".",
            "bn": "সে যদি না-ই মরে, তবে 'বাঁচবেও না' বলার দরকার কী? ইবন আশূর বলেন, কথাটা যোগ হয়েছে ভুল ধারণা ঠেকাতে। সবাই জানে, আগুনে পুড়লে মানুষ মরে। শুধু 'সে মরবে না' শুনলে শ্রোতারা ভাবতে পারত, আগুনটা তাহলে হালকা। যাদের সতর্ক করা হচ্ছে তারা তাতে সান্ত্বনাও খুঁজে নিতে পারত। 'বাঁচবেও না' কথাটা সেই দরজা বন্ধ করে দেয়। তিনি আরও বলেন, দুটি জিনিস নাকচ করে মাঝামাঝি একটা অবস্থা বোঝানোর যে রীতি আরবিতে আছে, যেমন ২৪:৩৫ আয়াতে 'পূর্বেরও নয়, পশ্চিমেরও নয়', এখানে তা উদ্দেশ্য নয়।"
          },
          {
            "en": "Al-Biqa'i sees a different misunderstanding being shut out. When someone enters a fire and it does not kill him, that might be an honour, a break in the usual order of things made for his sake. \"Nor lives\" says that it is no such honour. Al-Biqa'i names no example, but a reader may think of Ibrahim (AS), for whom the fire was told to be coolness and safety in 21:69. That link is our own. There, being kept from harm was an honour. Here, on al-Biqa'i's reading, the words tell us that nothing of that kind is meant.",
            "bn": "বিকাঈ দেখেন, এখানে আরেকটা ভুল বোঝার পথ বন্ধ হচ্ছে। কেউ আগুনে ঢুকল অথচ মরল না, এটা তার সম্মানও হতে পারে, হতে পারে তার জন্যই সাধারণ নিয়ম ভাঙা হয়েছে। 'বাঁচবেও না' জানিয়ে দেয়, এখানে তেমন কোনো সম্মান নেই। বিকাঈ কোনো উদাহরণ দেন না। তবে পাঠকের মনে পড়তে পারে ইবরাহীম (আঃ)-এর কথা, ২১:৬৯ আয়াতে যাঁর জন্য আগুনকে শীতল ও নিরাপদ হতে বলা হয়েছিল। এই মিলটা আমাদের নিজেদের। সেখানে ক্ষতি থেকে বেঁচে যাওয়াটা ছিল সম্মান। এখানে, বিকাঈর ব্যাখ্যায়, কথাটা জানিয়ে দেয় যে তেমন কিছু বোঝানো হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Saying Already in Use",
          "bn": "আরবদের মুখের চেনা কথা"
        },
        "p": [
          {
            "en": "At-Tabari's own explanation is the soul caught in the throat, which the reflection on 20:74 describes. But on this verse he records another view, held by people he does not name. When the Arabs spoke of a man who had fallen into severe hardship, they would say: he is neither alive nor dead. So Allah addressed them, on this view, in the way their own speech already ran. Makki ibn Abi Talib passes on the same explanation, and ar-Razi joins the idiom to the plain sense about rest and benefit.",
            "bn": "তাবারীর নিজের ব্যাখ্যা হলো কণ্ঠনালিতে আটকে থাকা প্রাণ, ২০:৭৪ আয়াতের আলোচনায় তা আছে। তবে এ আয়াতে তিনি আরেকটি মতও লিখে রাখেন, কাদের মত তা বলেন না। কেউ কঠিন বিপদে পড়লে আরবরা তার সম্পর্কে বলত: সে জীবিতও নয়, মৃতও নয়। এই মতে, তাদের মুখে যেভাবে কথাটা চলত, আল্লাহ সেভাবেই তাদের সঙ্গে কথা বলেছেন। মাক্কী ইবন আবী তালিবও এই ব্যাখ্যা বর্ণনা করেন। আর আরাম ও উপকারের যে সোজা অর্থ, রাযী এই বাগ্‌ধারাকে তার সঙ্গেই জুড়ে দেন।"
          },
          {
            "en": "Al-Alusi relays one more suggestion, from 'Isam ad-Din: the words may be a way of saying that there is no escape. Deliverance from punishment comes through deeds, he argues, and deeds belong to an abode in which the doer dies and lives. Al-Alusi is not convinced and finds the hint hard to see. The suggestion stays a suggestion, yet it leaves a useful thought: the place where one dies and lives is the place where one can still act.",
            "bn": "আলূসী আরেকটি সম্ভাবনার কথা আনেন ইসামুদ্দীন থেকে: এ কথায় হয়তো বোঝানো হচ্ছে, মুক্তির কোনো উপায় নেই। তাঁর যুক্তি, শাস্তি থেকে মুক্তি মেলে আমল দিয়ে, আর আমলের জায়গা সেই ঘর, যেখানে মানুষ মরে ও বাঁচে। আলূসী এতে সন্তুষ্ট নন, ইঙ্গিতটা তাঁর কাছে স্পষ্ট লাগে না। সম্ভাবনাটা সম্ভাবনাই থাকল। তবু তা একটা কাজের ভাবনা দিয়ে যায়: যেখানে মানুষ মরে ও বাঁচে, সেখানেই এখনো কিছু করার সুযোগ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Said of Whom, Exactly",
          "bn": "কথাটা ঠিক কাদের নিয়ে"
        },
        "p": [
          {
            "en": "Ibn Kathir explains the verse with a hadith of Abu Sa'id al-Khudri (RA), which Muslim records in his Sahih (185). In it the Prophet ﷺ uses these very words of the people of the Fire who are truly its people. Then he speaks of others, whom the Fire touches for their sins. They are made to die in it, and later, when intercession is permitted, they are brought out and given life again by the rivers of Paradise. The full wording is in the reflection on 20:74. As the hadith words it, then, the sentence is not said of everyone who enters the Fire.",
            "bn": "ইবন কাসীর আয়াতটি বোঝান আবু সাঈদ খুদরী (রাঃ)-এর একটি হাদীস দিয়ে। মুসলিম তাঁর সহীহ গ্রন্থে এটি এনেছেন (১৮৫)। তাতে নবী ﷺ ঠিক এই কথাগুলোই বলেছেন জাহান্নামের আসল বাসিন্দাদের সম্পর্কে। এরপর বলেছেন অন্যদের কথা, গুনাহের কারণে আগুন যাদের স্পর্শ করবে। সেখানে তাদের মৃত্যু দেওয়া হবে। পরে যখন শাফাআতের অনুমতি মিলবে, তাদের বের করে আনা হবে, আর জান্নাতের নহরের পাশে তারা আবার জীবন পাবে। পুরো হাদীসটি আছে ২০:৭৪ আয়াতের আলোচনায়। তাহলে হাদীসের ভাষায়, আগুনে যে-ই ঢুকবে, এ কথা তাদের সবার ব্যাপারে বলা হয়নি।"
          },
          {
            "en": "Al-Qurtubi draws the same line from the same hadith, and al-Alusi says that more than one scholar has stated it plainly. Al-Qurtubi also reports an unnamed view that looks back to the word al-ashqa, the most wretched, in 87:11. People differ in their wretchedness, it says, and this threat is for the most wretched, even if there are others who are wretched and do not reach that degree. Both remarks narrow the sentence. Neither of them tells us which living person it will be true of.",
            "bn": "কুরতুবীও একই হাদীস থেকে একই সীমারেখা টানেন। আলূসী জানান, একাধিক আলেম কথাটা স্পষ্ট করেই বলেছেন। কুরতুবী নাম না বলে আরেকটি মতও আনেন, যার নজর ৮৭:১১ আয়াতের আল-আশকা, মানে সবচেয়ে হতভাগা, শব্দটির দিকে। এই মতে, হতভাগ্যেরও কমবেশি আছে। এই ভয় দেখানো হয়েছে সবচেয়ে হতভাগাকে, যদিও এমন হতভাগাও থাকতে পারে যে ওই স্তরে পৌঁছায় না। দুটি কথাই আয়াতের পরিধি ছোট করে আনে। জীবিত কোন মানুষটির বেলায় তা সত্যি হবে, তা কোনোটিই বলে না।"
          },
          {
            "en": "So the verse is not a tool for judging anyone. No one may tell a neighbour, a relative or a stranger that this will be their state, or say it of someone who has died, or treat anyone harshly as though carrying the verse out. Who belongs to which group in the hadith is known to Allah alone.",
            "bn": "তাই এ আয়াত কাউকে বিচার করার হাতিয়ার নয়। প্রতিবেশী, আত্মীয় বা অচেনা কাউকে কেউ বলতে পারে না যে তার এই দশা হবে। মারা গেছেন এমন কারও সম্পর্কেও তা বলা যায় না। আয়াত কার্যকর করছি ভেবে কারও সঙ্গে রূঢ় আচরণও করা যায় না। হাদীসের কোন দলে কে পড়বে, তা একা আল্লাহ জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Life One Was Made For",
          "bn": "যে জীবনের জন্য সৃষ্টি"
        },
        "p": [
          {
            "en": "Why should the recompense take this shape? In the remarks collected from Ibn al-Qayyim on this passage, the answer is that recompense is of the same kind as the deed. In the world this person did not live the true and beneficial life for which he was created, though he was not dead and without feeling either. His life in the Hereafter is then like that. It is one scholar's reflection, and he speaks of the person in the verse. It gives us no measure for guessing how alive another person's heart is.",
            "bn": "প্রতিদানটা এমন কেন? এ আয়াতগুলো নিয়ে ইবনুল কাইয়্যিমের যে কথাগুলো সংকলিত আছে, তাতে জবাবটা এই: প্রতিদান হয় আমলেরই ধরনের। যে সত্যিকারের উপকারী জীবনের জন্য তাকে সৃষ্টি করা হয়েছিল, দুনিয়ায় সে তা যাপন করেনি। আবার সে অনুভূতিহীন মৃতও ছিল না। তাই আখিরাতে তার জীবনও তেমনই। এ একজন আলেমের ভাবনা, আর তিনি বলছেন আয়াতের মানুষটির কথা। অন্য কারও মন কতটা জীবন্ত, তা আন্দাজ করার মাপকাঠি এতে নেই।"
          },
          {
            "en": "A general narration speaks of life in this sense. No commentary read here attaches it to 87:13; we set it here ourselves. Al-Bukhari records in his Sahih (6407), from Abu Musa (RA), that the Prophet ﷺ said: \"The example of the one who celebrates the Praises of his Lord (Allah) in comparison to the one who does not celebrate the Praises of his Lord, is that of a living creature compared to a dead one.\" It invites us to remember, and gives us no leave to call any living person dead. Two verses on, 87:15 praises the one who remembers the name of his Lord and prays.",
            "bn": "এই অর্থে জীবনের কথা আছে একটি সাধারণ হাদীসে। এখানে দেখা কোনো তাফসীর হাদীসটিকে ৮৭:১৩ আয়াতের সঙ্গে জোড়েনি, পাশে রাখছি আমরা নিজেরাই। বুখারী তাঁর সহীহ গ্রন্থে (৬৪০৭) আবু মূসা (রাঃ) থেকে এনেছেন, নবী ﷺ বলেছেন: \"যে তার রবকে স্মরণ করে আর যে স্মরণ করে না, তাদের উপমা জীবিত ও মৃতের মতো।\" (আমাদের অনুবাদ) হাদীসটি আমাদের স্মরণের দিকে ডাকে। জীবিত কাউকে মৃত বলার অনুমতি দেয় না। ঠিক দুই আয়াত পরে, ৮৭:১৫ আয়াতে, প্রশংসা করা হয়েছে সেই মানুষের, যে রবের নাম স্মরণ করে আর নামায পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Next Verse Speaks of Success",
          "bn": "পরের কথাটাই সাফল্যের"
        },
        "p": [
          {
            "en": "The surah does not leave its listener at \"nor lives\". Ar-Razi explains the turn to 87:14 in one view: having mentioned the threat to those who turn away, Allah followed it with the promise to those who purify themselves. Al-Biqa'i ties the two even closer. This man has no life that benefits him, he writes, because he did not purify himself, and so he neither affirmed the truth nor prayed. The next two verses name the other road: purifying oneself, remembering the Lord's name, praying. Their own reflection, on 87:14 to 87:17, tells more.",
            "bn": "'বাঁচবেও না' কথাটায় এসে সূরা শ্রোতাকে ফেলে রাখে না। ৮৭:১৪ আয়াতের দিকে এই মোড় ফেরাকে রাযী একটি মতে এভাবে বোঝান: যারা মুখ ফিরিয়ে নেয় তাদের সতর্ক করার পর আল্লাহ সুসংবাদ দিলেন তাকে, যে নিজেকে পবিত্র করে। বিকাঈ দুটোকে আরও কাছাকাছি আনেন। তিনি লেখেন, উপকারে আসে এমন জীবন এই মানুষটির নেই, কারণ সে নিজেকে পবিত্র করেনি, তাই সত্য বলে মানেনি, নামাযও পড়েনি। পরের দুই আয়াতে আছে অন্য পথটির কথা: নিজেকে পবিত্র করা, রবের নাম স্মরণ করা, নামায পড়া। ৮৭:১৪ থেকে ৮৭:১৭ আয়াতের আলোচনায় আরও আছে।"
          },
          {
            "en": "One more echo is our own observation. The verb yahya, he lives, closes this verse, and a noun from the same root comes in 87:16: you prefer al-hayat ad-dunya, the life of this world. The surah then calls the Hereafter better and more lasting. Heard together, the verses ask what we have been calling life. The answer can start very small. Before sleeping tonight, say His name slowly and mean it, put right one thing that has dirtied the heart, and pray the next prayer as someone who has been given time.",
            "bn": "আরেকটা প্রতিধ্বনি আমাদের নিজেদের চোখে পড়া। এ আয়াতের শেষ শব্দ ইয়াহইয়া, সে বাঁচে। একই মূলের একটি বিশেষ্য আসে ৮৭:১৬ আয়াতে: তোমরা আল-হায়াতাদ দুনিয়া, দুনিয়ার জীবনকে বেশি পছন্দ করো। এরপরই সূরা বলে, আখিরাত আরও ভালো, আরও স্থায়ী। একসঙ্গে শুনলে আয়াতগুলো জিজ্ঞেস করে, আমরা এতদিন কাকে জীবন বলে এসেছি? জবাবটা শুরু হতে পারে খুব ছোট করে। আজ ঘুমানোর আগে ধীরে ধীরে, মন দিয়ে তাঁর নাম নিন। মনকে ময়লা করেছে এমন একটা জিনিস শুধরে নিন। আর পরের নামাযটা পড়ুন এমন মানুষের মতো, যাকে এখনো সময় দেওয়া হয়েছে।"
          }
        ]
      }
    ]
  },
  "87:14-17": {
    "sections": [
      {
        "h": {
          "en": "Who Has Truly Succeeded",
          "bn": "সত্যিকারের সফল কে"
        },
        "p": [
          {
            "en": "Qad aflaha man tazakka: he has certainly succeeded who purifies himself. These verses answer the three before them (87:11 to 87:13), where the most wretched avoids the reminder and burns in the greatest Fire, neither dying there nor living. At-Tabari glosses aflaha as he has prospered and attained what he sought. Al-Qurtubi says he has reached lasting life in Paradise; as-Sa'di, that he has won and profited. The Muyassar's word is faza, he has triumphed.",
            "bn": "কাদ আফলাহা মান তাযাক্কা: নিশ্চয়ই সফল হলো সে, যে নিজেকে পরিশুদ্ধ করল। ঠিক আগের তিনটি আয়াতে (৮৭:১১ থেকে ৮৭:১৩) ছিল চরম হতভাগার কথা। সে উপদেশ এড়িয়ে চলে, সবচেয়ে বড় আগুনে জ্বলে, সেখানে না মরে, না বাঁচে। এই আয়াতগুলো তারই জবাব। তাবারী আফলাহার অর্থ করেন: সে কামিয়াব হলো, যা চাইছিল তা পেয়ে গেল। কুরতুবীর মতে, সে জান্নাতে চিরকাল থাকার ঠিকানা পেয়ে গেল। সা'দী বলেন, সে জিতল, লাভবান হলো। মুয়াসসারের শব্দ ফাযা, অর্থাৎ সে বিজয়ী হলো।"
          },
          {
            "en": "The passage moves in two pairs. The first describes whoever succeeds: he purifies himself, remembers the name of his Lord and prays. The second turns on the listeners: rather you prefer the life of this world, while the Hereafter is better and more lasting. The surah opened at 87:1 with the command to glorify the name of your Lord, and here the successful man remembers the name of his Lord. At 87:10, whoever fears is reminded. And 91:9 opens with the same words, qad aflaha, about the soul: he has succeeded who purifies it.",
            "bn": "অংশটি এগোয় দুই জোড়ায়। প্রথম জোড়া জানায় কে সফল: যে নিজেকে পরিশুদ্ধ করে, রবের নাম স্মরণ করে আর নামায পড়ে। দ্বিতীয় জোড়া ফেরে শ্রোতাদের দিকে: বরং তোমরা দুনিয়ার জীবনকেই প্রাধান্য দাও, অথচ আখিরাত উত্তম ও অধিক স্থায়ী। সূরাটি ৮৭:১ আয়াতে শুরু হয়েছিল তোমার রবের নামের তাসবীহের আদেশ দিয়ে, আর এখানে সফল মানুষটি স্মরণ করে তার রবের নাম। ৮৭:১০ আয়াতে আছে, যে ভয় করে সে-ই উপদেশ নেয়। ৯১:৯ আয়াতও খোলে একই কথায়, কাদ আফলাহা, তবে সেখানে কথা নফস নিয়ে: সফল হলো সে, যে তাকে পরিশুদ্ধ করল।"
          }
        ]
      },
      {
        "h": {
          "en": "Cleansed of What, Exactly",
          "bn": "পরিশুদ্ধি কীসের থেকে"
        },
        "p": [
          {
            "en": "Tazakka means he made himself pure. Ma'arif al-Qur'an traces it to zakah, whose first meaning is purity: the alms are so called because they purify the rest of a man's wealth. Here, it says, the word is general, covering purity of faith, of character and of wealth. At-Tabari's own gloss is that he cleansed himself of disbelief and of disobedience to Allah, acted on what Allah commanded him and fulfilled His obligations.",
            "bn": "তাযাক্কা মানে সে নিজেকে পবিত্র করল। মাআরিফুল কুরআন শব্দটিকে যাকাতের সঙ্গে মেলায়, যার মূল অর্থ পবিত্রতা। সম্পদের যাকাতকে এ নামে ডাকা হয়, কারণ তা মানুষের বাকি সম্পদকে পাক করে দেয়। মাআরিফুল কুরআনের মতে এখানে শব্দটি ব্যাপক অর্থে এসেছে: ঈমানের পবিত্রতা, চরিত্রের পবিত্রতা, সম্পদের পবিত্রতা, সবই এর ভেতরে। তাবারীর নিজের ব্যাখ্যা হলো, সে কুফর আর আল্লাহর নাফরমানি থেকে নিজেকে পাক করল, আল্লাহ যা আদেশ করেছেন সে অনুযায়ী আমল করল এবং তাঁর ফরযগুলো আদায় করল।"
          },
          {
            "en": "Behind that gloss at-Tabari lines up the early readings. From Ibn Abbas (RA): whoever cleansed himself of shirk. From Ikrimah: whoever said la ilaha illa Allah. From al-Hasan: whoever's deeds were pure. From Qatadah, through Ma'mar: he acts with scrupulous caution. Al-Qurtubi names Ata with Ibn Abbas and Ikrimah for cleansing from shirk through faith, pairs ar-Rabi' with al-Hasan, and gives their wording as deeds that were pure and growing.",
            "bn": "এই ব্যাখ্যার পেছনে তাবারী প্রথম যুগের মতগুলো সাজিয়ে দেন। ইবন আব্বাস (রাঃ) বলেন: যে শিরক থেকে নিজেকে পাক করল। ইকরিমা বলেন: যে লা ইলাহা ইল্লাল্লাহ বলল। হাসান বলেন: যার আমল ছিল পবিত্র। মা'মারের সূত্রে কাতাদা বলেন: সে আমল করে পরহেযগারির সঙ্গে, সাবধানে। কুরতুবী ঈমান দিয়ে শিরক থেকে পবিত্র হওয়ার মতে ইবন আব্বাস ও ইকরিমার সঙ্গে আতার নামও যোগ করেন। হাসানের সঙ্গে রাখেন রবী'কে, আর তাঁদের ভাষায় আমলটি পবিত্র এবং বেড়ে ওঠা।"
          },
          {
            "en": "The later commentators carry the cleansing from belief into character. As-Sa'di: he purified and cleared his soul of shirk, of wrongdoing and of bad character. Ibn Kathir: he purified himself of base traits and followed what Allah sent down to His Messenger ﷺ. The Muyassar names bad character alone. Read together, the washing reaches from belief to the habits that outlast it.",
            "bn": "পরের যুগের মুফাসসিরগণ পরিশুদ্ধিকে ঈমান থেকে চরিত্র পর্যন্ত টেনে নেন। সা'দী বলেন, সে নিজের নফসকে শিরক, যুলুম আর মন্দ স্বভাব থেকে পাক-সাফ করল। ইবন কাসীর বলেন, সে নীচ স্বভাব থেকে নিজেকে পবিত্র করল এবং আল্লাহ তাঁর রাসূল ﷺ-এর উপর যা নাযিল করেছেন তা মেনে চলল। মুয়াসসার শুধু মন্দ চরিত্রের কথা বলে। সব মিলিয়ে পড়লে এই ধোয়ামোছা বিশ্বাস থেকে পৌঁছে যায় সেই অভ্যাস পর্যন্ত, যা ঈমান ঠিক হওয়ার পরও ভেতরে থেকে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Giving Before Standing to Pray",
          "bn": "নামাযে দাঁড়ানোর আগে দান"
        },
        "p": [
          {
            "en": "Others, at-Tabari reports, took tazakka as paying the zakat of a person's wealth. Abu al-Ahwas said: whoever is able to give a little, let him do it, then stand and pray. Through another chain he said: if a beggar comes to you while you mean to pray, put your zakat before your prayer, for Allah says, he has succeeded who purifies himself, and remembers the name of his Lord and prays. Qatadah's line is that a man purified himself through his wealth and pleased his Creator.",
            "bn": "তাবারী জানান, কেউ কেউ তাযাক্কার অর্থ নিয়েছেন সম্পদের যাকাত আদায় করা। আবুল আহওয়াস বলেন: যে অল্প কিছু দিতে পারে, সে যেন দেয়, তারপর উঠে নামায পড়ে। আরেক সূত্রে তাঁর কথা: নামায পড়তে যাচ্ছেন, এমন সময় কোনো ভিক্ষুক এলে নামাযের আগে যাকাতটা দিয়ে দিন। কারণ আল্লাহ বলেছেন, সফল হলো সে, যে নিজেকে পরিশুদ্ধ করল, রবের নাম স্মরণ করল, তারপর নামায পড়ল। কাতাদার কথায়, লোকটি নিজের সম্পদ দিয়ে নিজেকে পাক করল আর তার স্রষ্টাকে সন্তুষ্ট করল।"
          },
          {
            "en": "Al-Qurtubi widens this to every charity: Ibn Jurayj asked Ata whether the verse meant the charity of the fast-breaking, and Ata said it is for all charities. Al-Baghawi records that Ibn Mas'ud (RA) used to say, may Allah have mercy on a man who gave charity and then prayed, and would then recite this verse. Al-Qurtubi also notes a view that it is the zakat of deeds, purity from showing off and shortfall, because of wealth the usual verb is zakka, not tazakka.",
            "bn": "কুরতুবী একে সব দানের দিকে বাড়িয়ে দেন। ইবন জুরাইজ আতাকে জিজ্ঞেস করেছিলেন, আয়াতটি কি ফিতরের সদকার কথা বলছে? আতা বললেন, এটা সব সদকার জন্য। বাগাভী জানান, ইবন মাসউদ (রাঃ) বলতেন: আল্লাহ রহম করুন সেই মানুষের উপর, যে দান করল, তারপর নামায পড়ল। এরপর তিনি এ আয়াত তিলাওয়াত করতেন। কুরতুবী আরেকটি মতও উল্লেখ করেন: এটা আমলের যাকাত, সম্পদের নয়। অর্থাৎ রিয়া আর ত্রুটি থেকে আমলকে পাক রাখা। কারণ সম্পদের বেলায় সাধারণত বলা হয় যাক্কা, তাযাক্কা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Morning of the Fast-Breaking",
          "bn": "ফিতরের দিনের ভোর"
        },
        "p": [
          {
            "en": "A further reading ties the verses to the end of Ramadan: tazakka is the zakat al-fitr, and the prayer is the Eid prayer. At-Tabari gives it through Abu Khaldah. Abu al-'Aliyah asked him to call by on his way to the Eid, then asked whether he had eaten, whether he had washed, and what he had done with his zakat. Told it was sent, he said that was all he wanted him for, recited the verses, and said the people of Madinah held no charity better than it and the giving of water.",
            "bn": "আরেকটি মত আয়াতগুলোকে রমযানের শেষের সঙ্গে মেলায়: তাযাক্কা মানে যাকাতুল ফিতর, আর নামায মানে ঈদের নামায। তাবারী এটি আনেন আবু খালদার সূত্রে। আবুল আলিয়া তাঁকে বলেছিলেন, কাল ঈদে যাওয়ার পথে আমার এখানে হয়ে যেও। তিনি গেলে আবুল আলিয়া জানতে চাইলেন, কিছু খেয়েছ? গোসল করেছ? যাকাতের কী করলে? পাঠিয়ে দিয়েছি শুনে বললেন, এ জন্যই তোমাকে ডেকেছিলাম। তারপর আয়াতগুলো পড়লেন এবং বললেন, মদীনার লোকেরা এর চেয়ে আর পানি পান করানোর চেয়ে উত্তম কোনো সদকা জানে না।"
          },
          {
            "en": "Al-Qurtubi reports it from Abu Sa'id al-Khudri and Ibn Umar (RA), and from Ibn Sirin, who said: he went out and prayed after he had paid. Al-Baghawi has Nafi' recall that on the Eid morning Ibn Umar would ask him whether he had given the charity; if not, he told him to give it then, saying this verse came down about this. Ibn Kathir reports that Umar ibn Abd al-Aziz would command people to give it, and recite this verse.",
            "bn": "কুরতুবী এটি বর্ণনা করেন আবু সাঈদ খুদরী ও ইবন উমর (রাঃ) থেকে, আর ইবন সীরীন থেকে, যিনি বলেছেন: আদায় করার পর সে বেরিয়ে গিয়ে নামায পড়ল। বাগাভীর বর্ণনায় নাফি' স্মরণ করেন, ঈদের সকালে ইবন উমর তাঁকে জিজ্ঞেস করতেন, সদকা দিয়েছ? না দিলে বলতেন, তাহলে এখনই দাও, এ আয়াত তো এ নিয়েই নাযিল হয়েছে। ইবন কাসীর জানান, উমর ইবন আবদুল আযীয মানুষকে ফিতরা আদায়ের আদেশ দিতেন আর এই আয়াত তিলাওয়াত করতেন।"
          },
          {
            "en": "The objection is recorded beside it. Al-Qurtubi notes that the surah is Makkan in the view of the majority, and Makkah had neither Eid nor zakat al-fitr. Al-Qushayri, in al-Qurtubi, answers that Allah may have praised in advance those who would obey a later command; al-Baghawi, that revelation may come before the ruling, as with 90:2 and 54:45. As-Sa'di's verdict: the Eid reading falls within the wording as a particular of it, but it is not the meaning on its own.",
            "bn": "এর পাশেই আপত্তিটাও লেখা আছে। কুরতুবী বলেন, অধিকাংশের মতে সূরাটি মাক্কী, আর মক্কায় তখন ঈদও ছিল না, ফিতরাও ছিল না। কুরতুবীর বর্ণনায় কুশাইরীর জবাব: হতে পারে আল্লাহ আগেভাগেই তাদের প্রশংসা করেছেন, যারা পরে আসা আদেশ মেনে চলবে। বাগাভীর জবাব: বিধান আসার আগেও আয়াত নাযিল হতে পারে, যেমন ৯০:২ ও ৫৪:৪৫ আয়াতে হয়েছে। সা'দীর সিদ্ধান্ত: ঈদের ব্যাখ্যা আয়াতের শব্দের ভেতরে পড়ে, তার একটি অংশ হিসেবে, কিন্তু কেবল সেটাই আয়াতের অর্থ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Name, Then the Prayer",
          "bn": "রবের নাম, তারপর নামায"
        },
        "p": [
          {
            "en": "Wa dhakara isma rabbihi fa-salla: and remembers the name of his Lord, and prays. At-Tabari records a difference over the remembrance. Ibn Abbas (RA) said: he affirmed the oneness of Allah. Others said: he remembered Allah, called on Him and turned to Him in longing. At-Tabari's choice joins them, since all of it is remembrance of Allah and Allah did not restrict His remembrance to any particular kind. As-Sa'di describes a heart dyed with remembrance, which drives a man to what pleases Allah, above all the prayer, the scale of faith.",
            "bn": "ওয়া যাকারাসমা রাব্বিহী ফাসাল্লা: আর সে তার রবের নাম স্মরণ করল, তারপর নামায পড়ল। এই স্মরণ নিয়ে তাবারী মতভেদের কথা লিখেছেন। ইবন আব্বাস (রাঃ) বলেন: সে আল্লাহর তাওহীদ মেনে নিল। অন্যরা বলেন: সে আল্লাহকে স্মরণ করল, তাঁকে ডাকল, আগ্রহ নিয়ে তাঁর দিকে ফিরল। তাবারী দুটো মতকেই একসঙ্গে নেন, কারণ এর সবই আল্লাহর জিকির, আর আল্লাহ তাঁর জিকিরকে কোনো বিশেষ ধরনে সীমিত করেননি। সা'দীর ছবিটা এমন: অন্তর জিকিরের রঙে রেঙে যায়, আর সেই রং মানুষকে টেনে নেয় আল্লাহর পছন্দের আমলের দিকে, বিশেষ করে নামাযের দিকে, যা ঈমানের মানদণ্ড।"
          },
          {
            "en": "On fa-salla at-Tabari records three views: the five prayers, from Ibn Abbas; the Eid prayer on the day of the fast-breaking; and supplication, since salah can mean du'a. His own choice is the prayers, with Allah remembered within them by praise, glorification and supplication. Ibn Kathir glosses that he established the prayer at its times, seeking Allah's pleasure, and notes that Ibn Abbas took it as the five prayers and Ibn Jarir chose that. Ma'arif al-Qur'an says it covers obligatory and voluntary prayer alike.",
            "bn": "ফাসাল্লা নিয়ে তাবারী তিনটি মত লেখেন: ইবন আব্বাসের মতে পাঁচ ওয়াক্ত নামায; কারও মতে ফিতরের দিনের ঈদের নামায; আর কারও মতে দোয়া, কারণ সালাতের এক অর্থ দোয়া। তাবারীর নিজের পছন্দ: নামাযগুলো, যার ভেতরে হামদ, মহিমা ঘোষণা আর দোয়ার মাধ্যমে আল্লাহর জিকির হয়। ইবন কাসীরের ব্যাখ্যা: সে ঠিক সময়ে নামায কায়েম করল, আল্লাহর সন্তুষ্টির খোঁজে। তিনি আরও জানান, ইবন আব্বাস একে পাঁচ ওয়াক্ত নামায বুঝেছেন এবং ইবন জারীর সেটাই গ্রহণ করেছেন। মাআরিফুল কুরআন বলে, ফরয ও নফল সব নামাযই এর ভেতরে আসে।"
          },
          {
            "en": "Al-Qurtubi gathers more readings of the remembrance: the opening takbir, without which the prayer does not begin, or the Eid takbirs, which ad-Dahhak placed on the road to the prayer ground. From the opening takbir some argued that it is obligatory and not part of the prayer, since the prayer is joined to it, a question on which, he says, the jurists differ. On the order, he reads fa-salla as he prayed and remembered: you honoured me, so you visited me, and you visited me, so you honoured me, come to the same.",
            "bn": "স্মরণের আরও কয়েকটি ব্যাখ্যা কুরতুবী জড়ো করেন। কারও মতে এটা নামাযের শুরুর তাকবীর, যা ছাড়া নামায শুরুই হয় না। কারও মতে ঈদের তাকবীর, যা দাহহাক রেখেছেন ঈদগাহে যাওয়ার পথে। শুরুর তাকবীর থেকে কেউ কেউ যুক্তি দেন যে তা ফরয, আবার নামাযের অংশ নয়, কারণ নামাযকে তার সঙ্গে জুড়ে দেওয়া হয়েছে। তিনি বলেন, এ নিয়ে ফকীহদের মতভেদ আছে। ক্রম প্রসঙ্গে তিনি ফাসাল্লার অর্থ করেন: সে নামায পড়ল এবং স্মরণ করল। তাঁর উদাহরণ: আপনি আমাকে সম্মান করলেন, তাই দেখা করলেন, আর দেখা করলেন, তাই সম্মান করলেন, দুটো কথায় কোনো তফাত নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "You, or They?",
          "bn": "তোমরা, নাকি তারা?"
        },
        "p": [
          {
            "en": "Bal tu'thiruna al-hayata ad-dunya: rather, you prefer the life of this world. Most reciters read tu'thiruna, you prefer. Abu Amr read yu'thiruna, they prefer; al-Baghawi names Ya'qub with him and al-Qurtubi Nasr ibn Asim. On that reading the subject is the most wretched of 87:11, whom al-Baghawi takes as a class, singular in form and plural in sense. At-Tabari keeps you, citing the agreement of the reciters, and he and al-Qurtubi both note Ubayy's reading, bal antum tu'thirun.",
            "bn": "বাল তু'সিরূনাল হায়াতাদ দুনইয়া: বরং তোমরা দুনিয়ার জীবনকেই প্রাধান্য দাও। অধিকাংশ কারী পড়েছেন তু'সিরূনা, তোমরা প্রাধান্য দাও। আবু আমর পড়েছেন ইউ'সিরূনা, তারা প্রাধান্য দেয়। বাগাভী তাঁর সঙ্গে ইয়াকূবের নাম বলেন, কুরতুবী বলেন নাসর ইবন আসিমের নাম। এই কিরাআতে কর্তা হলো ৮৭:১১ আয়াতের চরম হতভাগা। বাগাভী তাকে একটি শ্রেণি ধরেন: শব্দটি একবচন, কিন্তু অর্থ বহুবচন। তাবারী তোমরা পাঠই রাখেন, কারণ কারীগণ এতে একমত। তিনি ও কুরতুবী দুজনেই উবাই-এর কিরাআত উল্লেখ করেন: বাল আনতুম তু'সিরূন, বরং তোমরাই প্রাধান্য দাও।"
          },
          {
            "en": "Within the reading you, the address varies. At-Tabari makes it general: you, O people, prefer the adornment of this world to the Hereafter. Al-Qurtubi offers: you, O Muslims, prefer gathering more of this world to gathering more reward. Qatadah, in at-Tabari, says people chose the immediate, except whom Allah protected. Where the verse is read of the wretched, it describes whom it describes and licenses nothing against any living person or community; read as you, it turns the charge on every listener.",
            "bn": "তোমরা পাঠের ভেতরেও সম্বোধন নিয়ে ভিন্নতা আছে। তাবারী একে সবার জন্য ধরেন: হে মানুষ, তোমরা আখিরাতের চেয়ে দুনিয়ার জীবনের সাজসজ্জাকে বেশি পছন্দ করো। কুরতুবীর ব্যাখ্যা: হে মুসলিমগণ, তোমরা বেশি সওয়াব জমানোর চেয়ে বেশি দুনিয়া জমানোকে প্রাধান্য দাও। তাবারীর বর্ণনায় কাতাদা বলেন, মানুষ নগদটাই বেছে নিয়েছে, আল্লাহ যাকে রক্ষা করেছেন সে ছাড়া। আয়াতটি হতভাগাদের সম্পর্কে পড়া হলে তা কেবল তাদেরই বর্ণনা, যাদের কথা আয়াত বলছে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। আর তোমরা পাঠে অভিযোগটা ফেরে প্রত্যেক শ্রোতার দিকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibn Mas'ud Stops Reciting",
          "bn": "তিলাওয়াত থামালেন ইবন মাসউদ"
        },
        "p": [
          {
            "en": "At-Tabari and Ibn Kathir carry a report from Arfajah ath-Thaqafi. He asked Ibn Mas'ud (RA) to recite Sabbih isma rabbika al-a'la. When he reached rather, you prefer the life of this world, he stopped, turned to his companions and said: we have preferred this world to the Hereafter. The people fell silent. He went on: we preferred it because we saw its adornment, its women, its food and its drink, while the Hereafter was kept from us; so we chose this immediate thing and left the deferred.",
            "bn": "তাবারী ও ইবন কাসীর আরফাজা সাকাফীর একটি বর্ণনা আনেন। তিনি ইবন মাসউদ (রাঃ)-কে সাব্বিহিসমা রাব্বিকাল আ'লা পড়ে শোনাতে বলেছিলেন। পড়তে পড়তে যখন তিনি পৌঁছালেন, বরং তোমরা দুনিয়ার জীবনকেই প্রাধান্য দাও, তখন থেমে গেলেন। সঙ্গীদের দিকে ফিরে বললেন: আমরা আখিরাতের উপর দুনিয়াকে প্রাধান্য দিয়েছি। সবাই চুপ করে রইল। তিনি আবার বললেন: আমরা দুনিয়াকে প্রাধান্য দিয়েছি, কারণ আমরা তার সাজ দেখেছি, তার নারী, খাবার আর পানীয় দেখেছি। আখিরাত আমাদের চোখের আড়ালে রাখা হয়েছে। তাই আমরা নগদটা বেছে নিয়েছি, বাকিটা ছেড়ে দিয়েছি।"
          },
          {
            "en": "Ibn Kathir reads the confession two ways: as humility and self-effacement on Ibn Mas'ud's part, or as a statement about humankind as such. Al-Qurtubi adds a scene from Anas: on a journey Abu Musa asked him what held people back. Anas said: the world, Satan and desires. Abu Musa said: no, the world was brought near and the Hereafter hidden; by Allah, had they seen it, they would not have swerved.",
            "bn": "ইবন কাসীর এই স্বীকারোক্তির দুটি ব্যাখ্যা দেন: হয় এটা ইবন মাসউদের বিনয় আর নিজেকে ছোট করে দেখা, নয়তো সাধারণভাবে মানুষের স্বভাবের বর্ণনা। কুরতুবী আনাসের একটি দৃশ্য যোগ করেন। এক সফরে আবু মূসা তাঁকে জিজ্ঞেস করলেন, মানুষকে কীসে পিছিয়ে রেখেছে? আনাস বললেন: দুনিয়া, শয়তান আর কামনা। আবু মূসা বললেন: না, দুনিয়াকে সামনে এনে দেওয়া হয়েছে আর আখিরাতকে আড়াল করা হয়েছে। আল্লাহর কসম, তারা যদি তা চোখে দেখত, তবে বিচ্যুত হতো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Better, and Longer Lasting",
          "bn": "উত্তম, আর অধিক স্থায়ী"
        },
        "p": [
          {
            "en": "Wal-akhiratu khayrun wa abqa: while the Hereafter is better and more lasting. At-Tabari takes the two words separately, better in good and more lasting in duration, because this life passes away and the Hereafter remains, never running out. Al-Qurtubi takes the Hereafter here as the abode, that is Paradise. Ibn Kathir makes it the reward of Allah in the final abode, and asks how anyone of sense could prefer what perishes to what remains, or care for what will soon leave him.",
            "bn": "ওয়াল আখিরাতু খাইরুন ওয়া আবকা: অথচ আখিরাত উত্তম ও অধিক স্থায়ী। তাবারী শব্দ দুটি আলাদা করে পড়েন: কল্যাণে উত্তম, টিকে থাকায় স্থায়ী। কারণ দুনিয়ার জীবন ফুরিয়ে যায়, আর আখিরাত থেকে যায়, তার শেষ নেই। কুরতুবী এখানে আখিরাত বলতে বোঝেন পরকালের ঘর, অর্থাৎ জান্নাত। ইবন কাসীরের মতে এটা আখিরাতে আল্লাহর দেওয়া সওয়াব। তিনি প্রশ্ন করেন, বুদ্ধিমান মানুষ কীভাবে যা টিকবে তার বদলে যা ফুরিয়ে যাবে তাকে বেছে নেয়? যা দুদিন পরেই হাতছাড়া হবে, তা নিয়ে কীভাবে মাথা ঘামায়?"
          },
          {
            "en": "As-Sa'di says the Hereafter is better in every quality that is sought, and more lasting because it is the abode of permanence and purity. The sensible believer, he says, does not choose the worse over the better, or sell an hour's pleasure for endless grief, and love of this world and preferring it to the Hereafter is the head of every sin.",
            "bn": "সা'দী বলেন, মানুষ যা কিছু চায়, তার প্রতিটি গুণে আখিরাত উত্তম। আর তা অধিক স্থায়ী, কারণ সেটা চিরকাল থাকার ঘর, নির্মলতার ঘর। তাঁর ভাষায়, বুদ্ধিমান মুমিন ভালোর বদলে খারাপকে বেছে নেয় না, এক ঘণ্টার মজার বিনিময়ে চিরকালের দুঃখ কেনে না। দুনিয়ার মহব্বত আর আখিরাতের উপর তাকে প্রাধান্য দেওয়াই সব গুনাহের মূল।"
          },
          {
            "en": "Al-Qurtubi attaches a saying of the Prophet ﷺ, and Muslim records it in his Sahih (2858) from al-Mustawrid ibn Shaddad: By Allah, this world beside the Hereafter is only like one of you putting this finger of his into the sea; let him see what it brings back. Al-Qurtubi also gives Malik ibn Dinar's reckoning: were this world perishing gold and the Hereafter lasting pottery, the lasting pottery should be preferred. How then, when the Hereafter is lasting gold and this world perishing pottery?",
            "bn": "কুরতুবী এখানে নবী ﷺ-এর একটি বাণী জুড়ে দেন। মুসলিম তাঁর সহীহ গ্রন্থে (২৮৫৮) মুসতাওরিদ ইবন শাদ্দাদ থেকে তা বর্ণনা করেছেন: আল্লাহর কসম, আখিরাতের তুলনায় দুনিয়া এমনই, যেমন তোমাদের একজন তার এই আঙুলটি সমুদ্রে ডোবাল। সে দেখুক, আঙুল কী নিয়ে ফিরে আসে। কুরতুবী মালিক ইবন দীনারের হিসাবটিও উল্লেখ করেন: দুনিয়া যদি হতো ফুরিয়ে যাওয়া সোনা আর আখিরাত টিকে থাকা মাটির পাত্র, তবু টিকে থাকা মাটির পাত্রকেই বেছে নেওয়া উচিত হতো। তাহলে কেমন হয়, যখন আখিরাত টিকে থাকা সোনা আর দুনিয়া ফুরিয়ে যাওয়া মাটির পাত্র?"
          }
        ]
      },
      {
        "h": {
          "en": "Already in the First Scrolls",
          "bn": "আগের সহীফাতেই লেখা"
        },
        "p": [
          {
            "en": "Then 87:18 and 87:19: this is in the former scriptures, the scriptures of Ibrahim (AS) and Musa (AS). Ibn Kathir reports that at-Tabari took this to point back to the four verses, and he calls that view good and strong, adding that similar was reported from Qatadah and Ibn Zayd. Abu al-'Aliyah said the story of this surah is in the earlier scriptures. Ibn Kathir compares 53:36 to 53:42.",
            "bn": "তারপর ৮৭:১৮ ও ৮৭:১৯: নিশ্চয়ই এ কথা আছে আগের সহীফাগুলোতে, ইবরাহীম (আঃ) ও মূসা (আঃ)-এর সহীফায়। ইবন কাসীর জানান, তাবারীর মতে এ কথা বলতে বোঝানো হয়েছে ঠিক আগের চারটি আয়াত। ইবন কাসীর এ মতকে ভালো ও মজবুত বলেন, আর জানান, কাতাদা ও ইবন যায়দ থেকেও এমন বর্ণনা আছে। আবুল আলিয়া বলেন, এই সূরার কাহিনি আগের সহীফাগুলোতে আছে। ইবন কাসীর এর সঙ্গে তুলনা করেন ৫৩:৩৬ থেকে ৫৩:৪২ আয়াতের।"
          },
          {
            "en": "None of the commentaries fetched for these verses attaches the reports of the Prophet's ﷺ love for this surah or of his reciting it at the Eid and Friday prayers, so this article leaves them aside. What the verses leave with a reader is a sequence to check a day against: what has been washed out of the heart and the purse, whether the name of the Lord was remembered and the prayer kept at its time, and which way the hand reached when the immediate and the lasting were set side by side.",
            "bn": "এই আয়াতগুলোর জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ সূরার প্রতি নবী ﷺ-এর ভালোবাসা কিংবা ঈদ ও জুমার নামাযে তা পড়ার বর্ণনাগুলো এখানে জুড়ে দেয়নি। তাই এ লেখা সেগুলো বাদ রাখল। আয়াতগুলো পাঠকের হাতে যা রেখে যায়, তা দিয়ে নিজের দিনটা মেপে দেখা যায়। অন্তর আর টাকার থলে থেকে কী ধুয়ে ফেলা হলো? রবের নাম কি স্মরণ হলো, নামায কি ঠিক সময়ে পড়া হলো? আর নগদ ও স্থায়ী যখন পাশাপাশি রাখা ছিল, হাতটা গেল কোন দিকে?"
          }
        ]
      }
    ]
  },
  "87:18": {
    "sections": [
      {
        "h": {
          "en": "The Surah Looks Behind Itself",
          "bn": "সূরা এবার পেছনে তাকায়"
        },
        "p": [
          {
            "en": "Inna hadha la-fi s-suhufi l-ula: indeed, this is in the former scriptures. They are five Arabic words, and they send the listener backwards in time. Until now the surah has kept him looking at what is in front of him: his Lord's name, the pasture that dries and darkens, the reminder, the Fire, the life he prefers and the life that lasts. Now it tells him that this has been said before. The sentence opens with inna, indeed, and an emphatic lam is joined to fi, in, so it is spoken as something firm.",
            "bn": "ইন্না হাযা লাফিস সুহুফিল ঊলা: নিশ্চয়ই এ কথা আছে আগের কিতাবগুলোতে। আরবিতে পাঁচটি শব্দ, আর তাতেই শ্রোতার দৃষ্টি চলে যায় বহু পেছনের কালে। এতক্ষণ সূরা তাকে দেখাচ্ছিল চোখের সামনের জিনিস: তার রবের নাম, শুকিয়ে কালচে হয়ে যাওয়া ঘাস, উপদেশ, আগুন, যে জীবন সে বেছে নেয় আর যে জীবন টিকে থাকে। এবার জানাচ্ছে, এ কথা আগেও বলা হয়েছে। বাক্যের শুরুতে ইন্না, মানে নিশ্চয়ই। তার উপর 'ফী' শব্দের আগে বসেছে জোর দেওয়ার লাম। তাই কথাটা এসেছে দৃঢ় ঘোষণার সুরে।"
          },
          {
            "en": "The thought is completed in 87:19, which names whose scriptures they are, those of Ibrahim and Musa (AS), and there the surah ends. Ibn Kathir, al-Muyassar and Ma'arif al-Qur'an comment on the two verses together, and where a remark stands under 87:19 this article says so. What belongs to 87:18 is a small word with a large question inside it. Hadha, this, points at something. At-Tabari opens his comment by saying that the interpreters differed over what it points to, and the answers he and others record run from a single sentence to the whole Qur'an.",
            "bn": "কথাটা পূর্ণ হয় ৮৭:১৯ আয়াতে। সেখানে বলা হয় কিতাবগুলো কাদের: ইবরাহীম ও মূসা (আঃ)-এর। সূরাও সেখানেই শেষ। ইবন কাসীর, মুয়াসসার ও মাআরিফুল কুরআন দুটি আয়াতের ব্যাখ্যা একসঙ্গে করে। যে মন্তব্য ৮৭:১৯ আয়াতের নিচে এসেছে, এ আলোচনায় তা বলে দেওয়া হবে। ৮৭:১৮ আয়াতের নিজের বিষয় হলো ছোট্ট এক শব্দ, যার ভেতরে বড় এক প্রশ্ন। হাযা, মানে 'এটা', কোনো কিছুর দিকে ইশারা করে। তাবারী শুরুতেই বলেন, কীসের দিকে ইশারা, তা নিয়ে তাফসীরকারদের মত এক নয়। তিনি ও অন্যরা যেসব জবাব এনেছেন, তার কোনোটিতে ইশারা কেবল একটিমাত্র বাক্যের দিকে, কোনোটিতে গোটা কুরআনের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "When This Means Every Verse",
          "bn": "যদি গোটা সূরাই বোঝায়"
        },
        "p": [
          {
            "en": "At-Tabari first reports those who take this as the verses of the surah. Ikrimah said: the verses that are in Sabbihi sma rabbika l-a'la. Two more answers follow, and they lie close to it. Abu al-'Aliyah said that the story of this surah is in the former scriptures. Qatada, as Ma'mar passes it on from him, said: this which Allah has recounted in this surah. At-Tabari lists the three separately, each with its own chain. As we read them, all of them look at the surah as a whole.",
            "bn": "তাবারী প্রথমে আনেন তাঁদের কথা, যাঁদের মতে ইশারাটা এই সূরার আয়াতগুলোর দিকে। ইকরিমা বলেন, সাব্বিহিসমা রাব্বিকাল আ'লা সূরায় যে আয়াতগুলো আছে, সেগুলোই। এরপর আসে আরও দুটি জবাব, যা এর খুব কাছাকাছি। আবুল আলিয়া বলেন, এই সূরার কাহিনি আগের কিতাবগুলোতে আছে। মা'মারের বর্ণনায় কাতাদা বলেন, আল্লাহ এই সূরায় যা বর্ণনা করেছেন, তা-ই। তাবারী তিনটি কথা আলাদা করে সাজান, প্রতিটির সঙ্গে নিজস্ব সনদ। আমাদের পড়ায় তিনজনেরই চোখ গোটা সূরার দিকে।"
          },
          {
            "en": "Others speak in the same direction. Al-Qurtubi relays from Ibn 'Abbas (RA), through Ikrimah, simply: this surah. Al-Baghawi, under 87:19, has the same from Ikrimah and as-Suddi. Al-Muyassar, explaining both verses at once, says that what you were told in this surah is among the things whose meaning is established in the scriptures sent down before the Qur'an. As-Sa'di takes this as what has been mentioned to you in this blessed surah, of good commands and pleasing reports.",
            "bn": "একই দিকে আরও কয়েকজনের কথা আছে। কুরতুবী ইকরিমার সূত্রে ইবন আব্বাস (রাঃ) থেকে শুধু এটুকু আনেন: এই সূরা। বাগাভী ৮৭:১৯ আয়াতের নিচে একই কথা আনেন ইকরিমা ও সুদ্দী থেকে। মুয়াসসার আয়াত দুটির ব্যাখ্যা একসঙ্গে করে বলে, এই সূরায় তোমাদের যা জানানো হলো, তার অর্থ কুরআনের আগে নাযিল হওয়া সহীফাগুলোতেও প্রমাণিত আছে। সা'দীর ব্যাখ্যায়, 'এটা' মানে এই বরকতময় সূরায় তোমাদের সামনে যা বলা হয়েছে, এর সুন্দর আদেশগুলো আর মনোরম সংবাদগুলো।"
          },
          {
            "en": "On this view the reader can go back to the first verse and listen again. The gathering that follows is our own. The Lord's name glorified in 87:1, the creating and measuring of 87:2 and 87:3, the order to remind in 87:9, whoever takes the reminder and whoever avoids it: all of this would be older than the people who first heard the surah. As-Sa'di's pair, commands and reports, fits that width. The surah commands glorifying and reminding, and it reports where two kinds of listener end.",
            "bn": "এ মত ধরলে পাঠক প্রথম আয়াতে ফিরে গিয়ে আবার শুনতে পারেন। নিচের তালিকাটা আমাদের নিজেদের সাজানো। ৮৭:১ আয়াতে রবের নামের তাসবীহ, ৮৭:২ ও ৮৭:৩ আয়াতে সৃষ্টি আর পরিমাপ, ৮৭:৯ আয়াতে উপদেশ দেওয়ার হুকুম, তারপর যে উপদেশ নেয় আর যে এড়িয়ে যায়। এ সূরা যাঁরা প্রথম শুনেছিলেন, এ মতে এর সবই তাঁদের চেয়েও পুরোনো। সা'দীর জোড়া শব্দ, আদেশ আর সংবাদ, এই বিস্তারের সঙ্গে মানিয়ে যায়। সূরা আদেশ দেয় তাসবীহর আর উপদেশের, আর সংবাদ দেয় দুই রকম শ্রোতা কোথায় গিয়ে পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Points Nearby",
          "bn": "তাবারীর ইশারা কাছের দিকে"
        },
        "p": [
          {
            "en": "At-Tabari's own choice is narrower, and he gives it under 87:19. The soundest of the views, he says, is that the words from he has succeeded who purifies himself to the Hereafter is better and more lasting are in the former scriptures, those of Ibrahim, the close friend of the Most Merciful, and of Musa son of 'Imran (AS). That is 87:14 to 87:17. His reason is about how the word works. Hadha points to something present, so it is fitter for it to point to what stands near it than to anything else.",
            "bn": "তাবারীর নিজের পছন্দ আরও সীমিত, আর তা তিনি জানান ৮৭:১৯ আয়াতের নিচে। তাঁর কথায় মতগুলোর মধ্যে সবচেয়ে সঠিক হলো: 'সফল হয়েছে সে, যে নিজেকে পবিত্র করেছে' থেকে 'আখিরাতই উত্তম ও অধিক স্থায়ী' পর্যন্ত কথাগুলো আগের সহীফায় আছে। সেগুলো দয়াময়ের খলীল ইবরাহীম (আঃ)-এর সহীফা, আর ইমরানের পুত্র মূসা (আঃ)-এর সহীফা। অর্থাৎ ৮৭:১৪ থেকে ৮৭:১৭। তাঁর যুক্তি শব্দটির কাজ নিয়ে। হাযা ইশারা করে সামনে উপস্থিত জিনিসের দিকে। তাই অন্য কিছুর চেয়ে কাছের কথার দিকে ইশারা হওয়াই বেশি মানানসই।"
          },
          {
            "en": "Al-Baghawi also counts four verses, and he says what the former Books held of them: the success of the one who purifies himself and prays, people's preferring the life of this world to the Hereafter, and that the Hereafter is better and more lasting. Al-Qurtubi has a similar view from al-Kalbi, from he has succeeded to the end of the surah, and links it to a report from Abu Dharr (RA), named further below. What those four verses mean, and Ibn Kathir's opinion of at-Tabari's choice, are in the reflection that begins at 87:14.",
            "bn": "বাগাভীও চারটি আয়াতের কথা বলেন। আগের কিতাবে এগুলোর কী ছিল, তা-ও জানান: যে নিজেকে পবিত্র করে ও নামায পড়ে তার সাফল্য, আখিরাতের উপর মানুষের দুনিয়াকে প্রাধান্য দেওয়া, আর আখিরাতই উত্তম ও অধিক স্থায়ী হওয়া। কুরতুবী কাছাকাছি একটা মত আনেন কালবী থেকে: 'সফল হয়েছে' থেকে সূরার শেষ পর্যন্ত। এর সঙ্গে তিনি যুক্ত করেন আবু যার (রাঃ)-এর এক বর্ণনা, যার কথা নিচে আসছে। ওই চারটি আয়াতের অর্থ, আর তাবারীর পছন্দ নিয়ে ইবন কাসীরের মত, আছে ৮৭:১৪ থেকে শুরু হওয়া আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Or Only a Single Sentence",
          "bn": "নাকি শুধু একটিই বাক্য"
        },
        "p": [
          {
            "en": "A further answer comes down to 87:17 alone. Others held, at-Tabari says, that what is meant is the saying the Hereafter is better and more lasting. He reports from Qatada, this time through Sa'id: the Books of Allah have come in succession, as you hear, saying that the Hereafter is better and more lasting. Al-Qurtubi gives this for Qatada and Ibn Zayd together. Under 87:19 at-Tabari has Ibn Zayd's own words: in the scriptures that Allah sent down to Ibrahim and Musa (AS) is that the Hereafter is better than the first.",
            "bn": "আরেকটি জবাব এসে থামে শুধু ৮৭:১৭ আয়াতে। তাবারী জানান, কারও কারও মতে এখানে বোঝানো হয়েছে এই কথাটি: আখিরাতই উত্তম ও অধিক স্থায়ী। কাতাদা থেকে তিনি এবার সাঈদের সূত্রে আনেন: আল্লাহর কিতাবগুলো একের পর এক এসেছে, যেমন তোমরা শুনছ, এ কথাই নিয়ে যে আখিরাত উত্তম ও অধিক স্থায়ী। কুরতুবী কথাটি আনেন কাতাদা ও ইবন যায়দ, দুজনের নামে। ৮৭:১৯ আয়াতের নিচে তাবারীতে আছে ইবন যায়দের নিজের ভাষা: আল্লাহ ইবরাহীম ও মূসা (আঃ)-এর উপর যে সহীফা নাযিল করেছেন, তাতে আছে যে আখিরাত প্রথমটির চেয়ে উত্তম।"
          },
          {
            "en": "So Qatada's name stands in two places, beside the whole surah in Ma'mar's report and beside one sentence in Sa'id's. At-Tabari records both and does not reconcile them, and they are left that way here. Ma'arif al-Qur'an also leaves the question open: either all the themes of the surah, it says, or its last theme. Ibn Zayd's wording has a detail worth hearing, and the remark is ours. He calls this life al-ula, the first, and the verse calls the earlier scriptures by the same word.",
            "bn": "তাহলে কাতাদার নাম দাঁড়িয়ে আছে দুই জায়গায়। মা'মারের বর্ণনায় তিনি গোটা সূরার পক্ষে, সাঈদের বর্ণনায় একটিমাত্র বাক্যের পক্ষে। তাবারী দুটিই লিখে রাখেন, মেলানোর চেষ্টা করেন না। এখানেও সেভাবেই থাকল। মাআরিফুল কুরআনও প্রশ্নটা খোলা রাখে: হয় সূরার সব বিষয়, নয়তো এর শেষ বিষয়টি। ইবন যায়দের ভাষায় খেয়াল করার মতো একটা ব্যাপার আছে, আর এ মন্তব্য আমাদের নিজেদের। তিনি এই জীবনকে বলেন আল-ঊলা, মানে প্রথম। আয়াতে আগের কিতাবগুলোর জন্যও এসেছে এই একই শব্দ।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Books Came Earlier",
          "bn": "আগের কিতাব বলতে কোনগুলো"
        },
        "p": [
          {
            "en": "The other half of the verse is as-suhuf al-ula. Suhuf is the plural of sahifah, at-Tabari says under 87:19, and the Books of Ibrahim and Musa (AS) are meant. Al-Baghawi explains the phrase as the former Books that were sent down before the Qur'an. Al-Hasan, in al-Qurtubi, gives the widest gloss: the Books of Allah, all of them. The next verse then names two prophets. How the commentators describe what each of them was given belongs to that verse, and the word sahifah is taken up in the reflection on 53:36.",
            "bn": "আয়াতের বাকি অর্ধেক হলো আস-সুহুফুল ঊলা। তাবারী ৮৭:১৯ আয়াতের নিচে বলেন, সুহুফ হলো সহীফার বহুবচন, আর এখানে বোঝানো হয়েছে ইবরাহীম ও মূসা (আঃ)-এর কিতাব। বাগাভীর ব্যাখ্যায়, কুরআনের আগে নাযিল হওয়া পূর্ববর্তী কিতাবসমূহ। সবচেয়ে বিস্তৃত অর্থটি হাসানের, কুরতুবী তা এনেছেন: আল্লাহর কিতাব, সবগুলোই। পরের আয়াতে আসে দুজন নবীর নাম। তাঁদের কাকে কী দেওয়া হয়েছিল, সে বর্ণনা ওই আয়াতের বিষয়। আর সহীফা শব্দটি নিয়ে কথা আছে ৫৩:৩৬ আয়াতের আলোচনায়।"
          },
          {
            "en": "Ad-Dahhak's answer, also in al-Qurtubi, stretches this rather than the scriptures: this Qur'an is in the former scriptures, that is, the former Books. Al-Qurtubi passes it on without comment. A sentence of similar build stands at 26:196, where at-Tabari explains that the mention of the Qur'an and the news of it are in some of the Books sent down to some of the messengers. He says that about 26:196 and not about ad-Dahhak's words. We set it here only to show a way in which one Book can be spoken of as being in another.",
            "bn": "দাহহাকের জবাবও কুরতুবীতেই আছে। তিনি কিতাবের অর্থ নয়, 'এটা' শব্দের অর্থ বড় করেন: এই কুরআন আগের সহীফাগুলোতে আছে, মানে আগের কিতাবগুলোতে। কুরতুবী কথাটি আনেন কোনো মন্তব্য ছাড়াই। প্রায় একই গড়নের বাক্য আছে ২৬:১৯৬ আয়াতে। সেখানে তাবারী বোঝান, কোনো কোনো রাসূলের উপর নাযিল হওয়া কিছু কিতাবে কুরআনের উল্লেখ ও খবর আছে। এ কথা তিনি বলেছেন ২৬:১৯৬ নিয়ে, দাহহাকের কথা নিয়ে নয়। এক কিতাব আরেক কিতাবে আছে, এ কথা কীভাবে বলা যায়, শুধু সেটুকু দেখাতেই আমরা তা এখানে রাখলাম।"
          },
          {
            "en": "The exact phrase as-suhuf al-ula is found in only one other verse, 20:133. There the deniers ask why the Prophet ﷺ does not bring them a sign from his Lord, and they are asked in return whether the clear proof of what is in the former scriptures has not reached them. The reflection on that verse sets out what the commentators make of it. The phrase does different work in the two places, and this comparison is ours. In Ta-Ha it answers a demand. Here the surah mentions no demand, and the phrase comes at the close of a reminder.",
            "bn": "হুবহু আস-সুহুফুল ঊলা কথাটি আর মাত্র একটি আয়াতে আছে, ২০:১৩৩। সেখানে অস্বীকারকারীরা জানতে চায়, নবী ﷺ তাঁর রবের কাছ থেকে তাদের কাছে কোনো নিদর্শন আনেন না কেন। জবাবে তাদেরই জিজ্ঞেস করা হয়, আগের কিতাবগুলোতে যা আছে তার স্পষ্ট প্রমাণ কি তাদের কাছে পৌঁছায়নি? তাফসীরকারেরা এর কী অর্থ করেন, তা আছে ওই আয়াতের আলোচনায়। দুই জায়গায় কথাটির কাজ আলাদা, আর এ তুলনা আমাদের নিজেদের। সূরা ত্বহায় তা এক দাবির জবাব। এখানে সূরায় কোনো দাবির উল্লেখ নেই, কথাটি এসেছে উপদেশের শেষে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sense, Not the Syllables",
          "bn": "হুবহু শব্দ নয়, মর্মের মিল"
        },
        "p": [
          {
            "en": "Does the verse mean that these very sentences stood in the older scriptures? Al-Qurtubi answers under 87:19. It is not meant, he says, that these words themselves are in those scriptures. It is meant by way of meaning: the meaning of this speech is found there. Al-Muyassar builds the same point into its paraphrase when it says that the meaning is established in them. Ibn Kathir, explaining at-Tabari's choice, glosses this as the content of this speech, and Ma'arif al-Qur'an speaks of themes. Four books of tafsir, and none of them claims identical wording.",
            "bn": "তাহলে কি ঠিক এই বাক্যগুলোই আগের কিতাবে লেখা ছিল? কুরতুবী এর জবাব দেন ৮৭:১৯ আয়াতের নিচে। তিনি বলেন, হুবহু এই শব্দগুলো ওই সহীফায় আছে, এমন কথা বোঝানো হয়নি। বোঝানো হয়েছে অর্থের দিকটা: এ কথার মর্ম সেখানে এসেছে। মুয়াসসারও নিজের ব্যাখ্যায় একই দিক ধরে বলে, এর অর্থ সেখানে প্রমাণিত। তাবারীর পছন্দ বোঝাতে গিয়ে ইবন কাসীর 'এটা' শব্দের অর্থ করেন এ কথার বিষয়বস্তু। মাআরিফুল কুরআনও বলে বিষয়ের কথা। চারটি তাফসীরের কোনোটিই শব্দে শব্দে মিলের দাবি করে না।"
          },
          {
            "en": "That keeps the claim to its proper size. The verse speaks of what Allah sent down to messengers before. None of the commentaries read here uses it to describe a text that people hold today, and this article makes no claim about one. Nor does the verse license anything against any living person or community that follows an earlier scripture. What it states is a bond: a teaching recited by Muhammad ﷺ had been given to prophets before him, whom a Muslim loves and honours as well.",
            "bn": "এতে দাবিটা নিজের মাপের মধ্যেই থাকে। আয়াত বলছে সেই বাণীর কথা, যা আল্লাহ আগের রাসূলদের উপর নাযিল করেছিলেন। আজ মানুষের হাতে যে গ্রন্থ আছে, তার বর্ণনা দিতে এখানে দেখা কোনো তাফসীর এ আয়াতকে টেনে আনেনি। এ আলোচনাও তেমন কোনো দাবি করছে না। আগের কোনো কিতাবের অনুসারী জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতিও আয়াতে নেই। আয়াত জানায় এক বন্ধনের কথা। মুহাম্মাদ ﷺ যে শিক্ষা তিলাওয়াত করেছেন, তা দেওয়া হয়েছিল আগের নবীদেরও, মুসলিম যাঁদের একইভাবে ভালোবাসে ও সম্মান করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Mentioned, Nothing More",
          "bn": "উল্লেখ আছে, ভিত্তি করা হয়নি"
        },
        "p": [
          {
            "en": "Three narrations are brought near these verses. Ibn Kathir relays one from al-Bazzar, raised to the Prophet ﷺ, and one from an-Nasa'i, both through Ikrimah from Ibn 'Abbas (RA). Their topic is this surah and its closing verses. Al-Qurtubi, under 87:19, brings through al-Ajurri the long report of Abu Dharr (RA) to which he had linked al-Kalbi's view. Its topic is the scriptures of Ibrahim and Musa (AS), so it belongs with the next verse. The commentaries read here give no grade for any of the three. So they are only mentioned, their content is not repeated, and this article builds nothing on them.",
            "bn": "এ আয়াতগুলোর পাশে তিনটি বর্ণনা আনা হয়। ইবন কাসীর একটি আনেন বাযযার থেকে, যা নবী ﷺ পর্যন্ত পৌঁছানো, আর একটি নাসাঈ থেকে। দুটিই ইকরিমার সূত্রে ইবন আব্বাস (রাঃ) থেকে, আর বিষয় এই সূরা ও এর শেষ আয়াতগুলো। কুরতুবী ৮৭:১৯ আয়াতের নিচে আজুররীর সূত্রে আনেন আবু যার (রাঃ)-এর সেই দীর্ঘ বর্ণনা, যার সঙ্গে তিনি কালবীর মতটি যুক্ত করেছিলেন। এর বিষয় ইবরাহীম ও মূসা (আঃ)-এর সহীফা, তাই এর জায়গা পরের আয়াতে। তিনটির কোনোটিরই মান কী, এখানে দেখা তাফসীরগুলোতে তা বলা নেই। তাই শুধু উল্লেখ করা হলো। ভেতরের কথা তুলে ধরা হলো না, আর এ আলোচনা এগুলোর উপর কিছু দাঁড় করায় না।"
          },
          {
            "en": "One narration in Sahih al-Bukhari (6120) shares the theme. It is a general one: no commentary read here attaches it to this verse, and the link is ours. In it Abu Mas'ud (RA) reports the Prophet ﷺ passing on a word that people still had from the earliest prophethood, an-nubuwwa al-ula, with the same adjective as this verse. It is about the sense of shame that guards conduct, and its wording is in the reflection on 27:54. What we take from it here is only this: an old word can be handed on because it is still needed.",
            "bn": "সহীহ বুখারীর একটি হাদীসে (৬১২০) একই ভাবনা আছে। হাদীসটি সাধারণ: এখানে দেখা কোনো তাফসীর একে এ আয়াতের সঙ্গে জোড়েনি, যোগসূত্রটা আমাদের। এতে আবু মাসঊদ (রাঃ) জানান, নবী ﷺ এমন এক কথা শুনিয়েছেন, যা আগের নবুয়ত থেকে মানুষের কাছে রয়ে গেছে। আরবিতে আন-নুবুওয়াতুল ঊলা, এ আয়াতের সেই একই বিশেষণ। কথাটি লজ্জাবোধ নিয়ে, যা মানুষের আচরণকে পাহারা দেয়। এর ভাষা আছে ২৭:৫৪ আয়াতের আলোচনায়। এখান থেকে আমরা শুধু এটুকু নিচ্ছি: পুরোনো কথাও হাতে হাতে পৌঁছে দেওয়া হয়, কারণ তার দরকার ফুরায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "An Old Truth, Still Needed",
          "bn": "পুরোনো সত্য, আজও দরকারি"
        },
        "p": [
          {
            "en": "Why tell a listener that what he hears is old? As-Sa'di comes closest to an answer, under 87:19. These, he says, are commands in every law, because they go back to what is good for people in both abodes, and they are good in every time and place. We may draw a step from that. Age is not what makes the counsel true. Its return, in scripture after scripture, suggests that people never outgrew it. The surah's counsel is short: glorify your Lord, take the reminder, purify yourself, remember Him and pray, and do not trade what lasts for what passes.",
            "bn": "যা শুনছে তা পুরোনো, শ্রোতাকে এ কথা বলা কেন? জবাবের সবচেয়ে কাছে যান সা'দী, ৮৭:১৯ আয়াতের নিচে। তিনি বলেন, এগুলো প্রত্যেক শরীয়তেরই আদেশ। কারণ এগুলোর সম্পর্ক দুই জগতের কল্যাণের সঙ্গে, আর তা সব কালে সব জায়গায় কল্যাণকর। এখান থেকে আমরা আরেক পা এগোতে পারি। বয়স হয়েছে বলে উপদেশ সত্য হয় না। তবে একের পর এক কিতাবে এর ফিরে আসা থেকে মনে হয়, মানুষের কাছে এর প্রয়োজন কখনো ফুরায়নি। সূরার উপদেশ ছোট: রবের তাসবীহ করুন, উপদেশ গ্রহণ করুন, নিজেকে পবিত্র করুন, তাঁকে স্মরণ করে নামায পড়ুন, আর যা চলে যায় তার দামে যা থেকে যায় তা বিকিয়ে দেবেন না।"
          },
          {
            "en": "The answers about hadha were left side by side above, and no choice is made now. Yet something can be noticed, and the noticing is ours. Whichever of them is taken, 87:17 lies within what hadha points to. The whole surah contains it, the four verses end with it, and Qatada and Ibn Zayd name it by itself. Ad-Dahhak names the Qur'an, and this is a verse of it, though his words are about the Book and do not single the verse out. So a reader who cannot settle the question still has one sentence to hold on to: the Hereafter is better and more lasting.",
            "bn": "হাযা নিয়ে জবাবগুলো উপরে পাশাপাশি রাখা হয়েছে, এখনো কোনোটি বেছে নেওয়া হচ্ছে না। তবু একটা ব্যাপার চোখে পড়ে, আর এ পর্যবেক্ষণ আমাদের। যে জবাবই ধরা হোক, হাযা যেদিকে ইশারা করে, ৮৭:১৭ তার ভেতরে থাকে। গোটা সূরায় তা আছে। চারটি আয়াতের শেষটিই তা। কাতাদা ও ইবন যায়দ আলাদা করে তারই নাম নেন। দাহহাক বলেন কুরআনের কথা, আর এটি কুরআনেরই আয়াত। তবে তাঁর কথা গোটা কিতাব নিয়ে, এ আয়াতকে তিনি আলাদা করে দেখান না। প্রশ্নের মীমাংসা যিনি করতে পারছেন না, তিনিও তাই আঁকড়ে ধরার মতো একটি বাক্য পেয়ে যান: আখিরাতই উত্তম ও অধিক স্থায়ী।"
          },
          {
            "en": "That gives the verse a place in an ordinary evening. A reminder heard many times starts to sound worn, and we go looking for something fresher. This verse suggests trying the worn one again. Take the advice you have stopped hearing, perhaps about prayer, or money, or a grudge. Before sleeping, set beside each other a thing from today that will pass and a thing that will stay, and ask which of them had your better hours. People long before us had the same two to weigh. Tomorrow's first hour can go to the one that stays.",
            "bn": "এভাবে আয়াতটি জায়গা পায় সাধারণ একটা সন্ধ্যায়। বারবার শোনা উপদেশ একসময় জীর্ণ লাগে, আমরা তখন টাটকা কিছু খুঁজি। এ আয়াত মনে করায়, জীর্ণ লাগা কথাটাই আরেকবার নিয়ে দেখি। যে পরামর্শ আর কানে ঢোকে না, সেটাই হাতে নিন। হতে পারে তা নামায নিয়ে, টাকা নিয়ে, কিংবা মনে পুষে রাখা কোনো রাগ নিয়ে। ঘুমানোর আগে আজকের দিনের দুটি জিনিস পাশাপাশি রাখুন, একটা যা চলে যাবে, আরেকটা যা থেকে যাবে। তারপর নিজেকে জিজ্ঞেস করুন, দিনের সেরা সময়টা কে পেল? আমাদের বহু আগের মানুষদের সামনেও ছিল এই দুটিই। কালকের প্রথম ঘণ্টাটা যাক তার জন্য, যা থেকে যাবে।"
          }
        ]
      }
    ]
  }
});
