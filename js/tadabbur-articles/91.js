/**
 * Tadabbur long-form articles — surah 91.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "91:1": {
    "sections": [
      {
        "h": {
          "en": "The Surah's First Light",
          "bn": "সূরার প্রথম আলো"
        },
        "p": [
          {
            "en": "Wa-sh-shamsi wa duhaha: by the sun and its brightness. Two Arabic words open Surah ash-Shams, which is named for the first of them. Al-Qurtubi records that it is Makki by agreement and fifteen verses long, and Ibn Kathir and al-Baghawi also mark it as Makki. The verse is the first of seven oaths, 91:1 to 91:7. Ma'arif al-Qur'an says that Allah swears in those verses by objects and phenomena, which gives these creations an added significance and draws man's attention to them.",
            "bn": "ওয়াশ শামসি ওয়া দুহাহা: শপথ সূর্যের আর তার উজ্জ্বল কিরণের। মাত্র দুটি আরবি শব্দে সূরা আশ-শামসের শুরু, আর সূরার নামও এসেছে প্রথম শব্দটি থেকে। কুরতুবী লিখেছেন, সূরাটি সর্বসম্মতভাবে মাক্কী, আয়াত পনেরোটি। ইবন কাসীর ও বাগাভীও একে মাক্কী বলেছেন। ৯১:১ থেকে ৯১:৭ পর্যন্ত সাতটি শপথ পরপর এসেছে, এটি তার প্রথমটি। মাআরিফুল কুরআন বলে, এ আয়াতগুলোতে আল্লাহ নানা বস্তু ও প্রাকৃতিক ঘটনার শপথ করেছেন। এতে এসব সৃষ্টির মর্যাদা বাড়ে, আর মানুষের মনোযোগ সেদিকে টেনে আনা হয়।"
          },
          {
            "en": "At-Tabari states the sense of the clause before he discusses any word in it: an oath that our Lord swore by the sun and its duha, and the meaning of the speech is, I swear by the sun, and by the duha of the sun. That paraphrase settles the small pronoun at the end of duhaha: the -ha returns to the sun itself. The Muyassar reads it the same way, in a single line: Allah swore by the sun, and its daytime, and its shining at the forenoon.",
            "bn": "কোনো শব্দ নিয়ে আলোচনায় যাওয়ার আগে তাবারী গোটা বাক্যের অর্থটা বলে দেন: এ হলো আমাদের রবের শপথ, সূর্যের আর তার দুহার। কথাটার মানে দাঁড়ায়: আমি শপথ করছি সূর্যের, আর সূর্যের দুহার। এই ব্যাখ্যাতেই দুহাহা শব্দের শেষের ছোট্ট সর্বনামটির মীমাংসা হয়ে যায়: শেষের 'হা' ফিরেছে সূর্যের দিকেই। মুয়াসসারও এক লাইনে একই কথা বলে: আল্লাহ শপথ করেছেন সূর্যের, তার দিনের, আর পূর্বাহ্ণে তার ঝলমলে আলোর।"
          }
        ]
      },
      {
        "h": {
          "en": "Its Light, or Its Whole Day",
          "bn": "তার আলো, নাকি গোটা দিন"
        },
        "p": [
          {
            "en": "Then at-Tabari reports that the people of interpretation differed over wa-duhaha. Some said the meaning is the sun and the daytime, holding that the duha is the whole of the day; with his chain to Qatada he gives the gloss, this daytime. Others said it means its light; with his chains through Ibn Abi Najih to Mujahid he gives the one word, its light. The two glosses are not far apart, but they are not the same: one names a stretch of time, the other the thing that fills it.",
            "bn": "এরপর তাবারী জানান, দুহাহা শব্দের অর্থ নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। কারও মতে এর মানে সূর্য আর দিন, তাঁদের কাছে দুহা মানে পুরো দিনটাই। নিজের সনদে তিনি কাতাদার ব্যাখ্যা আনেন: এই দিন। অন্যরা বলেছেন, এর মানে সূর্যের আলো। ইবন আবী নাজীহ হয়ে মুজাহিদ পর্যন্ত পৌঁছানো সনদে তিনি একটিমাত্র শব্দ আনেন: তার আলো। দুই ব্যাখ্যা খুব দূরের নয়, আবার এক জিনিসও নয়। একটি বলছে সময়ের একটা পরিসরের কথা, অন্যটি বলছে সেই জিনিসের কথা, যা ওই সময়টাকে ভরে রাখে।"
          },
          {
            "en": "At-Tabari then gives his own verdict. The correct thing to say, he writes, is that Allah swore by the sun and its daytime, because the manifest light of the sun is the daytime. He does not discard either report; he joins them, since the day is the sun's light made visible. Ibn Kathir, in his Arabic tafsir, repeats Mujahid, Qatada and Ibn Jarir's verdict in nearly the same words, and the English abridgement of Ibn Kathir does likewise. For these two the duha is daylight, owed to the sun.",
            "bn": "তারপর তাবারী নিজের মত জানান। তাঁর ভাষায়, সঠিক কথা হলো: আল্লাহ শপথ করেছেন সূর্যের আর তার দিনের, কারণ সূর্যের প্রকাশ্য আলোই তো দিন। কোনো বর্ণনাই তিনি বাদ দেন না, বরং দুটিকে মিলিয়ে দেন। দিন তো সূর্যেরই আলো, যা চোখে দেখা যায়। ইবন কাসীর তাঁর আরবি তাফসীরে মুজাহিদ, কাতাদা আর ইবন জারীরের এই সিদ্ধান্ত প্রায় একই শব্দে তুলে দেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণেও তা-ই আছে। এই দুজনের কাছে দুহা মানে দিনের আলো, যার উৎস সূর্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Splendour, Warmth and Spreading",
          "bn": "দীপ্তি, উষ্ণতা আর বিস্তার"
        },
        "p": [
          {
            "en": "Al-Qurtubi gathers more glosses than anyone else consulted here. Mujahid: its light and its shining. Qatada: its splendour, which differs from the report at-Tabari carries from Qatada, so the two transmissions are kept side by side here as each mufassir gives them. Al-Suddi: its heat. Ad-Dahhak from Ibn Abbas: He placed light in it and made it hot. Al-Yazidi: its spreading out. Each word catches a different side of the same morning sun.",
            "bn": "এখানে যত তাফসীর দেখা হয়েছে, তার মধ্যে সবচেয়ে বেশি ব্যাখ্যা জড়ো করেছেন কুরতুবী। মুজাহিদ বলেছেন: তার আলো ও ঝলমলে দীপ্তি। কাতাদা বলেছেন: তার সৌন্দর্যের ছটা। তাবারী কাতাদা থেকে যা এনেছেন, এটা তার থেকে আলাদা। তাই দুই বর্ণনাই এখানে পাশাপাশি রাখা হলো, যে মুফাসসির যেভাবে এনেছেন সেভাবে। সুদ্দী বলেছেন: তার তাপ। দাহহাক ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেছেন: আল্লাহ তাতে আলো রেখেছেন আর তাকে উত্তপ্ত করেছেন। ইয়াযীদী বলেছেন: তার ছড়িয়ে পড়া। প্রতিটি শব্দ সকালের একই সূর্যের আলাদা একটা দিক ধরেছে।"
          },
          {
            "en": "Al-Qurtubi adds one wider reading, introduced with it was said and attributed to al-Mawardi: the duha is whatever of every created thing becomes visible by the sun, so that the oath would be by the sun and by all the creatures of the earth together. He then records al-Farra's view that the duha is the daytime, like Qatada's, and states that the meaning known among the Arabs is that the duha is the whole day, because the sun's light lasts through it.",
            "bn": "কুরতুবী আরও একটি বিস্তৃত ব্যাখ্যা আনেন 'বলা হয়েছে' কথাটি দিয়ে, আর জানান যে মাওয়ার্দী এটি বর্ণনা করেছেন। এ মতে দুহা হলো সূর্যের আলোয় প্রকাশ পাওয়া সব সৃষ্টি। তাহলে শপথটা হবে সূর্যের, আর তার সঙ্গে পৃথিবীর সব সৃষ্টির। এরপর তিনি ফাররার মত উল্লেখ করেন: দুহা মানে দিন, কাতাদার কথার মতো। তিনি আরও বলেন, আরবদের কাছে পরিচিত অর্থ হলো দুহা মানে পুরো দিন। কারণ সারা দিন ধরেই সূর্যের আলো টিকে থাকে।"
          },
          {
            "en": "Al-Baghawi is briefer. Mujahid and al-Kalbi: its light. The duha, he explains, is when the sun rises and its light becomes clear. Qatada: the whole day. Muqatil: its heat. As-Sa'di gives a two-part gloss: its light, and the benefit that issues from it. So the tafsirs consulted here name, between them, light, shining, splendour, heat, spreading, the clearing of the light after sunrise, the whole day, and the benefit the light brings. This article lists them and chooses none.",
            "bn": "বাগাভী সংক্ষেপে বলেন। মুজাহিদ ও কালবীর মতে: তার আলো। তিনি ব্যাখ্যা করেন, দুহা হলো সেই সময়, যখন সূর্য ওঠে আর তার আলো পরিষ্কার হয়ে আসে। কাতাদার মতে: পুরো দিন। মুকাতিলের মতে: তার তাপ। সা'দী দুই ভাগে অর্থ করেন: তার আলো, আর তা থেকে আসা উপকার। সব মিলিয়ে এই তাফসীরগুলো যা যা বলেছে: আলো, দীপ্তি, সৌন্দর্যের ছটা, তাপ, ছড়িয়ে পড়া, সূর্য ওঠার পর আলোর পরিষ্কার হয়ে আসা, পুরো দিন, আর আলোর উপকার। এ লেখা সবগুলো তুলে ধরে, কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Heat, or the Gentle Forenoon",
          "bn": "তাপ, নাকি কোমল পূর্বাহ্ণ"
        },
        "p": [
          {
            "en": "The reading of duha as heat has a Qur'anic witness in two of the tafsirs. Al-Baghawi, reporting Muqatil, compares the phrase in Surah Ta-Ha, wa la tadha, at 20:119, which he explains as: the heat will not harm you. Al-Qurtubi says that those who held the duha to be the sun's heat drew on the same verse. He then joins the two sides: whoever said the duha is the sun's light or its heat should note that the sun's light is never without its heat.",
            "bn": "দুহা মানে তাপ, এ মতের পক্ষে দুটি তাফসীর কুরআনেরই একটি আয়াতকে সাক্ষী হিসেবে আনে। বাগাভী মুকাতিলের মত উল্লেখ করে সূরা ত্বা-হার ২০:১১৯ আয়াতের 'ওয়া লা তাদহা' কথাটির সঙ্গে তুলনা করেন। তাঁর ব্যাখ্যায় এর মানে: রোদের তাপ তোমাকে কষ্ট দেবে না। কুরতুবী বলেন, যাঁরা দুহাকে সূর্যের তাপ বলেছেন, তাঁরা এই আয়াত থেকেই দলিল নিয়েছেন। তারপর তিনি দুই পক্ষকে মিলিয়ে দেন। কেউ দুহাকে সূর্যের আলো বলুন বা তাপ, মনে রাখতে হবে যে সূর্যের আলো কখনো তার তাপ ছাড়া আসে না।"
          },
          {
            "en": "Ma'arif al-Qur'an puts the stress elsewhere. The word duha, it says, is that part of the day when the sun rises early in the morning and goes up slightly higher, and its light spreads on the earth; man observes it near to himself and observes it fully on account of lack of heat. For Ma'arif, then, the forenoon is the hour of full light and little heat, while al-Suddi and Muqatil take the word to name the heat itself. The difference is kept here as a difference.",
            "bn": "মাআরিফুল কুরআন জোর দেয় অন্য জায়গায়। তার ব্যাখ্যায় দুহা হলো দিনের সেই অংশ, যখন সূর্য ভোরে উঠে খানিকটা ওপরে চড়ে আর তার আলো পৃথিবীতে ছড়িয়ে পড়ে। মানুষ তখন সূর্যকে নিজের কাছাকাছি দেখে, আর তাপ কম থাকায় পুরোপুরি দেখতে পায়। মাআরিফের কাছে তাই পূর্বাহ্ণ মানে আলো পূর্ণ, তাপ অল্প। অথচ সুদ্দী ও মুকাতিলের কাছে শব্দটা তাপকেই বোঝায়। এই পার্থক্যটা এখানে পার্থক্য হিসেবেই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Rooted in Sunlight",
          "bn": "যে শব্দের শিকড় রোদে"
        },
        "p": [
          {
            "en": "Al-Qurtubi also stops on the word itself. He explains that the duha is attached to the sun by possession, its duha, because it only comes about through the sun's rising high. He notes that the word is feminine, as in the saying the duha has risen, and is sometimes treated as masculine. Those who make it feminine, he says, take it as the plural of dahwa; and as a time word it behaves like sahar, so that when you mean the forenoon of your own day you say, I met him duha, without the ending tanwin.",
            "bn": "কুরতুবী শব্দটার ওপরও থামেন। তিনি বলেন, দুহাকে সূর্যের সঙ্গে জুড়ে 'তার দুহা' বলা হয়েছে, কারণ সূর্য ওপরে না উঠলে দুহা হয়ই না। তিনি উল্লেখ করেন, শব্দটি স্ত্রীলিঙ্গ, যেমন বলা হয় 'দুহা চড়ে গেছে'। কখনো আবার পুংলিঙ্গেও ব্যবহৃত হয়। যাঁরা স্ত্রীলিঙ্গ ধরেন, তাঁরা একে দাহওয়া শব্দের বহুবচন মনে করেন। সময় বোঝাতে শব্দটা আচরণ করে সাহার শব্দের মতো। তাই নিজের দিনেরই পূর্বাহ্ণ বোঝাতে চাইলে বলা হয়, তার সঙ্গে দুহায় দেখা হয়েছে, শেষে তানভীন ছাড়া।"
          },
          {
            "en": "Two authorities on the language in al-Qurtubi's passage trace the word to its source. Al-Mubarrad says the origin of duha is ad-dihh, which is the light of the sun, the alif at its end being changed from the second ha. Abu al-Haytham defines ad-dihh as the opposite of shade: the sun's light lying on the face of the earth. So on this account the word at the root of the oath is sunlight where it touches the ground, the brightness a person stands in when they step out of the shade.",
            "bn": "কুরতুবীর আলোচনায় ভাষার দুজন বিশেষজ্ঞ শব্দটির মূল খুঁজে দেখান। মুবাররাদ বলেন, দুহার মূল হলো 'আদ-দিহ্‌হ', মানে সূর্যের আলো। শব্দের শেষের আলিফটি আসলে দ্বিতীয় 'হা' বদলে তৈরি। আবুল হাইসাম 'আদ-দিহ্‌হ'-এর সংজ্ঞা দেন ছায়ার উল্টো হিসেবে: পৃথিবীর বুকে পড়ে থাকা সূর্যের আলো। এ হিসাবে শপথের এই শব্দের শিকড়ে আছে মাটিতে এসে পড়া রোদ। ছায়া থেকে বেরিয়ে এলে মানুষ যে আলোর মধ্যে দাঁড়ায়, সেটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "One Oath, or Two",
          "bn": "শপথ একটি, নাকি দুটি"
        },
        "p": [
          {
            "en": "Is the brightness sworn by in its own right, or does it describe the sun? Al-Qurtubi, straight after Mujahid's gloss, adds three words: wa huwa qasamun thanin, and it is a second oath. On that reading the verse holds two things sworn by, the sun and its duha. At-Tabari's paraphrase points the same way in form, since it repeats the preposition: I swear by the sun, and by the duha of the sun. The Muyassar's line goes further and lists the sun, its daytime and its shining.",
            "bn": "উজ্জ্বল কিরণের শপথ কি আলাদাভাবে করা হয়েছে, নাকি তা সূর্যেরই বিশেষণ? মুজাহিদের ব্যাখ্যার ঠিক পরেই কুরতুবী তিনটি শব্দ যোগ করেন: ওয়া হুয়া কাসামুন সানিন, আর এটি দ্বিতীয় শপথ। এ পাঠে আয়াতে শপথের বিষয় দুটি: সূর্য, আর তার দুহা। তাবারীর ব্যাখ্যাও গঠনের দিক থেকে একই দিকে যায়, কারণ তিনি অব্যয়টা দুবার বলেন: আমি শপথ করছি সূর্যের, আর সূর্যের দুহার। মুয়াসসার আরও এগিয়ে সূর্য, তার দিন আর তার ঝলমলে আলো, তিনটির কথাই বলে।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the grammar otherwise. The phrase and his broad light, it says, is joined to by the sun with the particle and, yet the context indicates that it stands in an adjectival position qualifying the sun, as if to say: I swear by the sun when it is in the time of forenoon. Here there is one thing sworn by, the sun, held at one hour of the day. The two readings are set down side by side, and neither is preferred here.",
            "bn": "মাআরিফুল কুরআন ব্যাকরণটা অন্যভাবে পড়ে। তার মতে, 'ও তার উজ্জ্বল আলো' কথাটি 'সূর্যের শপথ'-এর সঙ্গে 'ও' অব্যয় দিয়ে যুক্ত হলেও প্রসঙ্গ বলে দেয়, এটি আসলে সূর্যের বিশেষণের জায়গায় বসেছে। যেন বলা হচ্ছে: আমি শপথ করছি সূর্যের, যখন তা পূর্বাহ্ণের সময়ে থাকে। এখানে শপথের বিষয় একটিই, সূর্য, যাকে দিনের একটি নির্দিষ্ট প্রহরে ধরা হয়েছে। দুই পাঠই এখানে পাশাপাশি রাখা হলো, কোনোটিকে প্রাধান্য দেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Sworn Over the Soul's Outcome",
          "bn": "নফসের পরিণতি নিয়ে শপথ"
        },
        "p": [
          {
            "en": "An oath is sworn over something, and three of the tafsirs consulted here say what. As-Sa'di opens: Allah swore by these great signs over the successful soul and the other souls, the wicked ones. The English abridgement of Ibn Kathir heads the passage: Allah swears by His creation that the person who purifies himself will be successful and the person who corrupts himself will fail. The Muyassar, whose paraphrase covers 91:1 to 91:10 as a single group, runs from the sun straight on to he has succeeded who purified it.",
            "bn": "শপথ করা হয় কোনো কথার ওপর, আর এখানে দেখা তিনটি তাফসীর বলে দেয় সেই কথাটা কী। সা'দী শুরুতেই বলেন: আল্লাহ এই মহান নিদর্শনগুলোর শপথ করেছেন সফল নফস আর অন্যান্য পাপাচারী নফসের ব্যাপারে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে আলোচনার শিরোনাম: আল্লাহ তাঁর সৃষ্টির শপথ করে বলছেন, যে নিজেকে পবিত্র করে সে সফল হবে, আর যে নিজেকে কলুষিত করে সে ব্যর্থ হবে। মুয়াসসার ৯১:১ থেকে ৯১:১০ একসঙ্গে ব্যাখ্যা করে, সূর্য থেকে সোজা চলে যায় 'সে সফল হলো, যে তাকে পবিত্র করল' পর্যন্ত।"
          },
          {
            "en": "These three place the answer in 91:9 and 91:10, the success of whoever purifies the soul and, in the Muyassar's words, the loss of whoever hides it away in acts of disobedience; and the article on 91:9 treats that answer. None of the texts consulted for this verse discusses how the oath is joined to it in grammar, so nothing is said about that here. Between this verse and the answer stand six more oaths; the next is 91:2, by the moon when it follows it.",
            "bn": "এই তিনটি তাফসীর জবাবটা রাখে ৯১:৯ ও ৯১:১০ আয়াতে। যে নফসকে পবিত্র করে তার সাফল্য, আর মুয়াসসারের ভাষায়, যে নিজেকে গুনাহের মধ্যে লুকিয়ে ফেলে তার ক্ষতি। সেই জবাব নিয়ে আলোচনা আছে ৯১:৯ আয়াতের লেখায়। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই বলে না ব্যাকরণের দিক থেকে শপথটা জবাবের সঙ্গে কীভাবে জুড়েছে। তাই সে বিষয়ে এখানে কিছু বলা হলো না। এই আয়াত আর জবাবের মাঝে আরও ছয়টি শপথ আছে। পরেরটি ৯১:২: চাঁদের শপথ, যখন তা সূর্যের পেছনে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "For Those Praying Behind",
          "bn": "পেছনের মুসল্লিদের কথা ভেবে"
        },
        "p": [
          {
            "en": "Ibn Kathir opens the surah with the hadith of Jabir, which he places in the two Sahihs. Al-Bukhari's wording (705) reads, in the published English: \"Narrated Jabir bin `Abdullah Al-Ansari: Once a man was driving two Nadihas (camels used for agricultural purposes) and night had fallen. He found Mu`adh praying so he made his camel kneel and joined Mu`adh in the prayer. The latter recited Surat 'Al-Baqara\" or Surat \"An-Nisa\", (so) the man left the prayer and went away. When he came to know that Mu`adh had criticized him, he went to the Prophet, and complained against Mu`adh.",
            "bn": "ইবন কাসীর সূরাটির আলোচনা শুরু করেন জাবির (রাঃ)-এর হাদিস দিয়ে, আর বলেন এটি দুই সহীহ গ্রন্থেই আছে। বুখারীর বর্ণনায় (৭০৫) কথাটা এরকম: জাবির ইবন আবদুল্লাহ আল-আনসারী (রাঃ) বর্ণনা করেন, এক ব্যক্তি চাষের কাজে ব্যবহৃত দুটি উট হাঁকিয়ে আসছিল, তখন রাত নেমে এসেছে। সে মুআয (রাঃ)-কে নামাজ পড়তে দেখে উট বসিয়ে তাঁর সঙ্গে নামাজে শামিল হলো। মুআয (রাঃ) সূরা আল-বাকারা অথবা সূরা আন-নিসা পড়লেন, ফলে লোকটি নামাজ ছেড়ে চলে গেল। পরে সে জানতে পারল, মুআয (রাঃ) তার সমালোচনা করেছেন। তখন সে নবী ﷺ-এর কাছে গিয়ে মুআযের বিরুদ্ধে অভিযোগ করল।"
          },
          {
            "en": "The narration continues: \"The Prophet said thrice, \"O Mu`adh ! Are you putting the people to trial?\" It would have been better if you had recited \"Sabbih Isma Rabbika-l-A`la (87)\", Wash-shamsi wa duhaha (91)\", or \"Wal-laili idha yaghsha (92)\", for the old, the weak and the needy pray behind you.\" Jabir said that Mu`adh recited Sura Al-Baqara in the `Isha' prayer.\" Al-Bukhari placed the report in his Sahih. Ibn Kathir's citation words it differently; only al-Bukhari's wording is quoted here. The reason the Prophet ﷺ gives is the people behind the imam.",
            "bn": "এরপর বর্ণনাটি বলে: নবী ﷺ তিনবার বললেন, 'হে মুআয! তুমি কি লোকদের ফিতনায় ফেলছ?' তুমি যদি সাব্বিহিসমা রাব্বিকাল আ'লা (৮৭), ওয়াশ শামসি ওয়া দুহাহা (৯১) অথবা ওয়াল লাইলি ইযা ইয়াগশা (৯২) পড়তে, তবে ভালো হতো। কারণ তোমার পেছনে বৃদ্ধ, দুর্বল আর অভাবী মানুষেরা নামাজ পড়ে। জাবির (রাঃ) বলেন, মুআয (রাঃ) ইশার নামাজে সূরা আল-বাকারা পড়েছিলেন। বুখারী বর্ণনাটি তাঁর সহীহ গ্রন্থে রেখেছেন। ইবন কাসীরের উদ্ধৃতির শব্দ খানিকটা আলাদা, এখানে কেবল বুখারীর শব্দই নেওয়া হয়েছে। নবী ﷺ কারণ হিসেবে দেখিয়েছেন ইমামের পেছনে দাঁড়ানো মানুষগুলোকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Looking Up Before Looking In",
          "bn": "ভেতরে তাকানোর আগে ওপরে"
        },
        "p": [
          {
            "en": "Read in its place, the verse does something before it teaches anything. The surah will close its run of oaths at the soul and then speak of success and loss, yet it begins at the sun. Ma'arif al-Qur'an draws the lesson in its own words: man ought to reflect on these phenomena and try to appreciate their value and the purpose of their creation. Morning light is the most ordinary of them all, and for that very reason the easiest to stop seeing.",
            "bn": "নিজের জায়গায় রেখে পড়লে দেখা যায়, আয়াতটি কিছু শেখানোর আগেই একটা কাজ করে ফেলে। সূরার শপথের সারি শেষ হবে নফসে গিয়ে, তারপর আসবে সাফল্য আর ক্ষতির কথা। অথচ শুরুটা সূর্য দিয়ে। মাআরিফুল কুরআন নিজের ভাষায় শিক্ষাটা বের করে আনে: এসব প্রাকৃতিক ঘটনা নিয়ে মানুষের ভাবা উচিত, এদের মূল্য আর সৃষ্টির উদ্দেশ্য বোঝার চেষ্টা করা উচিত। সকালের আলো এদের মধ্যে সবচেয়ে সাধারণ। ঠিক সে কারণেই তাকে খেয়াল না করাটা সবচেয়ে সহজ।"
          },
          {
            "en": "As-Sa'di's gloss gives that reflection a direction: its light, and the benefit that issues from it. Light, warmth, the day itself: in every reading the commentators give, the duha is something the listener lives inside and did not make. Before the surah asks what a person has done with his own soul, it shows him a sun he did not light and a morning he did not earn. Gratitude for those is a fair place to begin the reckoning.",
            "bn": "সা'দীর ব্যাখ্যা এই ভাবনাকে একটা দিক দেখায়: সূর্যের আলো, আর তা থেকে আসা উপকার। আলো হোক, উষ্ণতা হোক কিংবা পুরো দিনটা, তাফসীরকারদের যেকোনো ব্যাখ্যায় দুহা এমন জিনিস, শ্রোতা যার ভেতরে বেঁচে থাকে, অথচ যা সে নিজে বানায়নি। মানুষ নিজের নফসের সঙ্গে কী করেছে, সে প্রশ্ন তোলার আগে সূরাটি তাকে দেখায় এমন এক সূর্য, যা সে জ্বালায়নি, আর এমন এক সকাল, যা সে কামাই করেনি। হিসাব-নিকাশ শুরু করার জন্য এসবের শুকরিয়া আদায়ই যথার্থ সূচনা।"
          }
        ]
      }
    ]
  },
  "91:2": {
    "sections": [
      {
        "h": {
          "en": "Three Words for the Moon",
          "bn": "চাঁদের জন্য তিনটি শব্দ"
        },
        "p": [
          {
            "en": "Wa-l-qamari idha talaha: and by the moon when it follows her. Three Arabic words make the surah's second oath, straight after the sun and its brightness in 91:1. The verb tala is masculine, for the moon; the pronoun -ha at its end is feminine and points back to the sun. Most of the glosses consulted here read it that way, so that the moon is sworn by in its relation to the sun. One early report, taken up below, names the day as what the moon follows instead.",
            "bn": "ওয়াল কামারি ইযা তালাহা: শপথ চাঁদের, যখন তা সূর্যের পেছনে আসে। তিনটি আরবি শব্দে সূরার দ্বিতীয় শপথ, ৯১:১ আয়াতের সূর্য আর তার কিরণের ঠিক পরেই। ক্রিয়া তালা পুংলিঙ্গ, চাঁদের জন্য। তার শেষে জুড়ে থাকা -হা সর্বনামটি স্ত্রীলিঙ্গ, আর তা ফিরে যায় সূর্যের দিকে। এখানে দেখা ব্যাখ্যাগুলোর বেশির ভাগ এভাবেই পড়ে: চাঁদের শপথ সূর্যের সঙ্গে তার সম্পর্কে। তবে প্রথম যুগের একটি বর্ণনা, যা নিচে আসছে, বলে চাঁদ যাকে অনুসরণ করে তা সূর্য নয়, দিন।"
          },
          {
            "en": "Al-Qurtubi gives the word its plain sense first: talaha, that is, it followed her, and he adds the usage behind it: talawtu fulanan, I followed so-and-so. The verse does not swear by the moon at any hour it happens to be in the sky, but idha, when it follows. So the commentators spend their words on a single question: when, and in what way, does the moon follow the sun? Their answers fall into two broad families, following in time and following in likeness, and this article takes them in turn.",
            "bn": "কুরতুবী আগে শব্দটির সরল অর্থ দেন: তালাহা মানে সে তার পেছনে এল। সঙ্গে আরবদের ব্যবহারও দেখান: তালাওতু ফুলানান, অর্থাৎ আমি অমুকের পিছু নিলাম। আকাশে চাঁদ যখন-তখন থাকলেই এ শপথ নয়। শপথ ইযা দিয়ে বাঁধা, যখন সে অনুসরণ করে। তাই তাফসীরকারেরা তাঁদের কথা খরচ করেন একটিমাত্র প্রশ্নে: চাঁদ কখন, আর কোন অর্থে সূর্যের পেছনে আসে? তাঁদের উত্তর মোটা দাগে দুই ধরনের। এক দল দেখেন সময়ের ক্রম, আরেক দল দেখেন আলোর মিল। এই লেখা দুটোকেই পালা করে দেখবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Mujahid's Plain Gloss",
          "bn": "মুজাহিদের সরল ব্যাখ্যা"
        },
        "p": [
          {
            "en": "At-Tabari carries the simplest gloss by two chains back to Mujahid. In the first, through Ibn Abi Najih, Mujahid says: tabi'aha, it followed her. In the second, through Qays ibn Sa'd, he turns the phrase round to make the subject plain: it means the sun, when the moon follows it. Ibn Kathir opens his Arabic passage on the verse with the same word from Mujahid, and the English abridgement of Ibn Kathir keeps it: it follows it, meaning the sun. As-Sa'di uses the same verb and says what is followed: it follows her in the stations and in the light.",
            "bn": "সবচেয়ে সরল ব্যাখ্যাটি তাবারী মুজাহিদ পর্যন্ত দুটি সনদে বর্ণনা করেন। প্রথমটি ইবন আবী নাজীহের সূত্রে, সেখানে মুজাহিদ বলেন: তাবিআহা, সে তার পেছনে এল। দ্বিতীয়টি কায়স ইবন সা'দের সূত্রে। সেখানে তিনি বাক্যটা ঘুরিয়ে কর্তাকে স্পষ্ট করেন: এর মানে সূর্য, যখন চাঁদ তার পেছনে আসে। ইবন কাসীর আরবি তাফসীরে আয়াতের আলোচনা শুরুই করেন মুজাহিদের এই শব্দ দিয়ে। ইবন কাসীরের ইংরেজি সংক্ষেপেও তা আছে: সে তার পেছনে আসে, অর্থাৎ সূর্যের। সা'দী একই ক্রিয়া ব্যবহার করেন এবং কীসে অনুসরণ, তাও বলেন: মনযিলগুলোতে আর আলোতে সে তার পেছনে চলে।"
          },
          {
            "en": "Al-Muyassar, which covers 91:1 to 91:10 in a single running paraphrase, gives the moon one clause: and by the moon when it follows her in rising and in setting. That is all it says, and it marks the plain line every gloss above shares. Where the tafsirs part is in filling out the picture. For some, the following is a matter of the clock: the moon comes up after the sun goes down, or the crescent shows once she has set. For others, it is a matter of light, the moon taking from the sun and growing like her.",
            "bn": "মুয়াসসার ৯১:১ থেকে ৯১:১০ পর্যন্ত টানা একটি ভাবার্থে বলে গেছে। চাঁদের জন্য সেখানে একটিমাত্র বাক্যাংশ: আর শপথ চাঁদের, যখন তা ওঠায় আর অস্ত যাওয়ায় সূর্যের পেছনে আসে। এর বেশি কিছু সেখানে নেই। ওপরের সব ব্যাখ্যা যে সরল রেখায় একমত, এটুকুই তা দেখিয়ে দেয়। তাফসীরগুলো আলাদা হয় ছবিটা ভরাট করতে গিয়ে। কারও কাছে এই অনুসরণ সময়ের ব্যাপার: সূর্য ডুবলে চাঁদ ওঠে, কিংবা সূর্য অস্ত গেলে নতুন চাঁদ দেখা দেয়। কারও কাছে এটা আলোর ব্যাপার: চাঁদ সূর্যের কাছ থেকে নেয়, আর বেড়ে উঠে তার মতো হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Rising as She Sets",
          "bn": "সূর্য ডোবে, চাঁদ ওঠে"
        },
        "p": [
          {
            "en": "At-Tabari's own paraphrase sets the scene in time. The meaning, he says, is: and the moon when it follows the sun, and that is in the first half of the month: when the sun has set, the moon follows her, rising. His picture is the evening of the waxing month, the moon coming up as the sun goes down. He then lists the reports of those who said this, from Ibn 'Abbas, Mujahid, Qatada and Ibn Zayd, though, as the next sections show, their wordings do not all match his placing.",
            "bn": "তাবারীর নিজের ভাবার্থ দৃশ্যটাকে সময়ের ভেতরে বসায়। তিনি বলেন, অর্থ হলো: আর চাঁদ, যখন তা সূর্যের পেছনে আসে। এটা মাসের প্রথম অর্ধেকে ঘটে। সূর্য অস্ত গেলে চাঁদ উদিত হয়ে তার পেছনে আসে। তাঁর ছবিটা বাড়ন্ত মাসের সন্ধ্যার: সূর্য নামছে, চাঁদ উঠছে। এরপর তিনি যাঁরা এ কথা বলেছেন তাঁদের বর্ণনা সাজান: ইবন আব্বাস (রাঃ), মুজাহিদ, কাতাদা আর ইবন যায়দ। তবে পরের অংশগুলোতে দেখা যাবে, তাঁদের সবার ভাষ্য তাঁর এই সময়-নির্ধারণের সঙ্গে হুবহু মেলে না।"
          },
          {
            "en": "Al-Baghawi gives the same placing and adds a word about light. It followed her, he writes, and that is in the first half of the month: when the sun sets, the moon follows her in giving light, and comes after her in illumination, khalafaha fi n-nur. His sentence holds both halves of the evening at once. The sun's light goes down, and the moon's light takes up the work of lighting, so that on his wording the following is not only a matter of position in the sky but of the light each gives in turn.",
            "bn": "বাগাভীও একই সময় বলেন, সঙ্গে আলোর কথা যোগ করেন। তিনি লেখেন, সে তার পেছনে এল, আর তা মাসের প্রথম অর্ধেকে। সূর্য অস্ত গেলে চাঁদ আলো দেওয়ায় তার অনুসরণ করে, আর ঔজ্জ্বল্যে তার পরে আসে: খালাফাহা ফিন নূর। তাঁর এক বাক্যে সন্ধ্যার দুই দিকই ধরা আছে। সূর্যের আলো নেমে যায়, আর আলো দেওয়ার কাজটা হাতে নেয় চাঁদের আলো। তাই বাগাভীর ভাষায় এই অনুসরণ শুধু আকাশে কে কোথায় আছে তার ব্যাপার নয়, পালা করে কে আলো দেয় তারও ব্যাপার।"
          },
          {
            "en": "Ma'arif al-Qur'an's first meaning is close to this but places it differently. The moon following the sun, it says, is seen clearly in the middle of the lunar month, when the full moon rises to dominate the sky with its radiance after sunset. So the two placings differ: at-Tabari and al-Baghawi speak of the first half of the month, Ma'arif of its middle. The verse itself names no night of the month, and nothing here settles one placing against the other. What all of them hold is the order: the sun first, then the moon.",
            "bn": "মাআরিফুল কুরআনের প্রথম অর্থ এর কাছাকাছি, তবে সময়টা আলাদা জায়গায় বসায়। সেখানে বলা হয়েছে, চাঁদের সূর্যের পেছনে আসা স্পষ্ট দেখা যায় চান্দ্রমাসের মাঝামাঝি, যখন সূর্যাস্তের পর পূর্ণিমার চাঁদ উঠে নিজের দীপ্তিতে আকাশ ছেয়ে ফেলে। ফলে দুটি সময়-নির্ধারণ মেলে না। তাবারী ও বাগাভী বলেন মাসের প্রথম অর্ধেকের কথা, মাআরিফ বলে মাঝামাঝির কথা। আয়াত নিজে মাসের কোনো রাতের নাম নেয়নি। এখানে কোনো একটিকে অন্যটির ওপর জিতিয়ে দেওয়ার কিছু নেই। সবাই যা ধরে রাখেন, তা হলো ক্রম: আগে সূর্য, তারপর চাঁদ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Night of the Crescent",
          "bn": "নতুন চাঁদের রাত"
        },
        "p": [
          {
            "en": "Qatada narrows the moment to a single evening. Al-Qurtubi gives his words as: that is only the night of the hilal, the new crescent: when the sun has dropped, the crescent is seen. Ibn Kathir has the same report without the word only: when it follows her, the night of the hilal; when the sun drops, the crescent is seen. Al-Qurtubi folds this sense into his own opening gloss as well: it followed her, and that is when she has dropped and the crescent is seen.",
            "bn": "কাতাদা মুহূর্তটাকে একটিমাত্র সন্ধ্যায় এনে দাঁড় করান। কুরতুবীর বর্ণনায় তাঁর কথা: এটা কেবল হিলালের রাত, অর্থাৎ নতুন চাঁদের রাত। সূর্য ঢলে পড়লে নতুন চাঁদ দেখা যায়। ইবন কাসীর একই বর্ণনা আনেন, তবে কেবল শব্দটি ছাড়া: যখন তার পেছনে আসে, হিলালের রাত; সূর্য ঢলে পড়লে নতুন চাঁদ দেখা যায়। কুরতুবী নিজের শুরুর ব্যাখ্যাতেও এই অর্থ মিশিয়ে দেন: সে তার পেছনে এল, আর তা হয় যখন সূর্য ঢলে পড়ে এবং নতুন চাঁদ দেখা যায়।"
          },
          {
            "en": "At-Tabari carries Qatada by two chains, and their wordings are not identical. Through Sa'id the report reads: yatluha subhata al-hilal, and when the sun drops the crescent is seen. Through Ma'mar it reads: when it follows her, on the night of the crescent. The first chain does not use the word night, the second does, and both end at the same sight, the thin crescent seen once the sun has gone. Set beside at-Tabari's own first half of the month, Qatada's report narrows the following to a single evening; Ibn Zayd, next, widens it to the whole month.",
            "bn": "তাবারী কাতাদার কথা দুটি সনদে আনেন, আর দুই বর্ণনার ভাষা হুবহু এক নয়। সাঈদের সূত্রে বর্ণনাটি এমন: ইয়াতলূহা সুবহাতাল হিলাল, আর সূর্য ঢলে পড়লে নতুন চাঁদ দেখা যায়। মা'মারের সূত্রে: যখন তার পেছনে আসে, হিলালের রাতে। প্রথম সনদে রাত শব্দটি নেই, দ্বিতীয়টিতে আছে। তবে দুটোই শেষ হয় একই দৃশ্যে: সূর্য চলে যাওয়ার পর দেখা দেওয়া সরু নতুন চাঁদ। তাবারীর নিজের বলা মাসের প্রথম অর্ধেকের পাশে রাখলে কাতাদার বর্ণনা অনুসরণকে নামিয়ে আনে একটিমাত্র সন্ধ্যায়। আর ইবন যায়দ, যাঁর কথা এরপর, তা ছড়িয়ে দেন গোটা মাসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Behind Her, Then Ahead",
          "bn": "কখনো পেছনে, কখনো সামনে"
        },
        "p": [
          {
            "en": "Ibn Zayd reads the verse across the whole month. In at-Tabari's report he begins: this is an oath. Then he explains: the moon follows the sun through the first half of the month, and she follows it through the other half. In the first half he follows her; she is in front and he is behind. When the other half comes, he is in front of her, going before her, and she follows him. Ibn Kathir gives the report more briefly: he follows her in the first half of the month, then she follows him, and he goes before her in the last half.",
            "bn": "ইবন যায়দ আয়াতটিকে পড়েন গোটা মাস জুড়ে। তাবারীর বর্ণনায় তিনি শুরু করেন এভাবে: এটা শপথ। তারপর ব্যাখ্যা দেন: মাসের প্রথম অর্ধেক চাঁদ সূর্যের পেছনে চলে, আর বাকি অর্ধেক সূর্য চলে চাঁদের পেছনে। প্রথম অর্ধেকে চাঁদ তার অনুসারী, সূর্য সামনে আর চাঁদ পেছনে। শেষ অর্ধেক এলে চাঁদ তার সামনে চলে যায়, আগে আগে চলে, আর সূর্য তার পেছনে আসে। ইবন কাসীর একই বর্ণনা আরও সংক্ষেপে দেন: মাসের প্রথম অর্ধেকে চাঁদ তার পেছনে আসে, তারপর সূর্য তার পেছনে আসে, আর শেষ অর্ধেকে চাঁদ তার আগে আগে চলে।"
          },
          {
            "en": "Al-Qurtubi's form of Ibn Zayd's words is different. When the sun sets in the first half of the month, he reports, the moon follows her by rising; and at the end of the month, it follows her by setting. In this transmission the moon stays the follower in both parts of the month, by rising early in it and by setting late in it, where at-Tabari and Ibn Kathir have the two change places in the second half. The two forms are kept side by side here, each as its mufassir gives it, without choosing between them.",
            "bn": "কুরতুবীর বর্ণনায় ইবন যায়দের কথার রূপ আলাদা। তিনি বলেন, মাসের প্রথম অর্ধেকে সূর্য অস্ত গেলে চাঁদ উদিত হয়ে তার পেছনে আসে। আর মাসের শেষে চাঁদ তার পেছনে আসে অস্ত যাওয়ার মাধ্যমে। এই বর্ণনায় মাসের দুই অংশেই চাঁদ অনুসারী থাকে: শুরুতে ওঠায়, শেষে ডোবায়। অথচ তাবারী ও ইবন কাসীরের বর্ণনায় দ্বিতীয় অর্ধেকে দুজনের জায়গা বদলে যায়। দুটি রূপই এখানে পাশাপাশি রাখা হলো, যে মুফাসসির যেভাবে এনেছেন ঠিক সেভাবে। কোনটি ঠিক, সে বিচার এখানে করা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Day, and Qadr",
          "bn": "দিন, আর কদরের রাত"
        },
        "p": [
          {
            "en": "Two shorter reports point elsewhere. Through a chain that at-Tabari gives by way of Muhammad ibn Sa'd and that Ibn Kathir calls al-'Awfi's, Ibn 'Abbas says of the verse: yatlu an-nahar, it follows the day. On this report, what the moon follows is the day itself rather than the sun. At-Tabari nevertheless lists it among those who support his own reading, and the English abridgement of Ibn Kathir keeps the same words: it follows the day. Neither mufassir adds an explanation of how the moon follows the day.",
            "bn": "আরও দুটি ছোট বর্ণনা অন্য দিকে ইঙ্গিত করে। একটি সনদ তাবারী আনেন মুহাম্মাদ ইবন সা'দের পথ ধরে, আর ইবন কাসীর সেটিকে বলেন আওফীর সনদ। সেই সূত্রে ইবন আব্বাস (রাঃ) আয়াতটি সম্পর্কে বলেন: ইয়াতলুন নাহার, সে দিনের পেছনে আসে। এ বর্ণনায় চাঁদ যার অনুসরণ করে, তা সূর্য নয়, খোদ দিন। তবু তাবারী একে নিজের পাঠের পক্ষের বর্ণনাগুলোর মধ্যেই রাখেন। ইবন কাসীরের ইংরেজি সংক্ষেপেও একই কথা: সে দিনের পেছনে আসে। চাঁদ কীভাবে দিনের পেছনে আসে, তার ব্যাখ্যা দুই মুফাসসিরের কেউই যোগ করেননি।"
          },
          {
            "en": "Ibn Kathir's Arabic text closes its passage with the briefest report of all: Malik, from Zayd ibn Aslam: when it follows her, laylat al-qadr, the Night of Decree. Ibn Kathir gives it without comment, and none of the other tafsirs consulted here carries it. This article reports it as he does and does not try to work out how the Night of Decree would fit the words of the verse.",
            "bn": "ইবন কাসীরের আরবি তাফসীরে আলোচনাটি শেষ হয় সবচেয়ে ছোট বর্ণনা দিয়ে: মালিক, যায়দ ইবন আসলাম থেকে: যখন তার পেছনে আসে, অর্থাৎ লাইলাতুল কদর, কদরের রাত। ইবন কাসীর কোনো মন্তব্য ছাড়াই এটি দেন। এখানে দেখা অন্য কোনো তাফসীরে এ বর্ণনা নেই। এই লেখাও তাঁর মতোই এটি তুলে ধরছে। কদরের রাত আয়াতের শব্দের সঙ্গে কীভাবে মেলে, তা খুঁজে বের করার চেষ্টা এখানে করা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Like Her in Light",
          "bn": "আলোয় তারই মতো"
        },
        "p": [
          {
            "en": "The second family of readings hears tala less as coming after and more as taking from or matching. Al-Qurtubi reports al-Farra': talaha, akhadha minha, it took from her, and explains that al-Farra' holds that the moon takes from the light of the sun. On this reading the moon follows the sun the way a student follows a teacher, by drawing on what the teacher has. Al-Qurtubi records it in a single line and does not weigh it against the other readings, and nothing further on the point appears in the texts consulted here.",
            "bn": "দ্বিতীয় ধরনের পাঠে তালা শব্দে পেছনে আসার চেয়ে বেশি শোনা যায় নেওয়া বা মিলে যাওয়ার অর্থ। কুরতুবী ফাররার কথা আনেন: তালাহা মানে আখাযা মিনহা, সে তার কাছ থেকে নিল। কুরতুবী বুঝিয়ে দেন, ফাররার মত হলো চাঁদ সূর্যের আলো থেকে নেয়। এ পাঠে চাঁদ সূর্যের অনুসরণ করে যেমন ছাত্র শিক্ষকের অনুসরণ করে, শিক্ষকের কাছে যা আছে তা থেকে নিয়ে। কুরতুবী কথাটা এক লাইনে লিখে রাখেন, অন্য পাঠগুলোর সঙ্গে ওজন করে দেখেন না। এখানে দেখা লেখাগুলোতে এ বিষয়ে এর বেশি কিছু নেই।"
          },
          {
            "en": "Az-Zajjaj takes the likeness further. Al-Qurtubi introduces the reading with 'a group said': when the moon has become level and round, it is like her in brightness and light, and he adds that az-Zajjaj said it. Al-Baghawi gives az-Zajjaj in a fuller form: that is when it has become round, meaning its light is complete, following the sun in giving light, and that is in al-layali al-bid, the white nights. On this reading the moon follows the sun most fully when it is full, shining as she shines.",
            "bn": "যাজ্জাজ মিলের কথাটা আরও এগিয়ে নেন। কুরতুবী পাঠটি আনেন 'একদল বলেছেন' কথা দিয়ে: চাঁদ যখন পূর্ণ হয়ে গোল হয়, তখন দীপ্তি আর আলোয় সে সূর্যের মতো হয়। সঙ্গে জানান, যাজ্জাজও এ কথা বলেছেন। বাগাভী যাজ্জাজের কথা আরও খুলে আনেন: এটা তখন, যখন চাঁদ গোল হয়ে যায়, মানে তার আলো পূর্ণ হয়, আলো দেওয়ায় সে সূর্যের অনুসারী। আর তা হয় আল-লায়ালিল বীযে, শুভ্র রাতগুলোতে। এ পাঠে চাঁদ সূর্যের অনুসরণ সবচেয়ে পূর্ণভাবে করে তখনই, যখন সে নিজে পূর্ণ, সূর্যের মতোই জ্বলজ্বলে।"
          },
          {
            "en": "As-Sa'di's short gloss carries both ideas in two nouns: it follows her in the stations and in the light. Ma'arif al-Qur'an's second meaning sits close to az-Zajjaj: just as the sun is seen in full in broad light, so the moon, following the sun, becomes full. The difference between the families is kept here as the commentators leave it. Some read the following as order in time, others as likeness in light, and none of the texts consulted here sets the two families against each other or rules between them.",
            "bn": "সা'দীর ছোট ব্যাখ্যা দুটি বিশেষ্যে দুই ভাবনাই ধরে রাখে: মনযিলগুলোতে আর আলোতে সে তার পেছনে চলে। মাআরিফুল কুরআনের দ্বিতীয় অর্থ যাজ্জাজের কাছাকাছি: দিনের আলোয় সূর্য যেমন পুরোপুরি দেখা যায়, তেমনি সূর্যের অনুসারী চাঁদও পূর্ণ হয়ে ওঠে। দুই ধরনের পাঠের এই পার্থক্য এখানে সেভাবেই রাখা হলো, যেভাবে তাফসীরকারেরা রেখে গেছেন। কেউ অনুসরণকে পড়েন সময়ের ক্রম হিসেবে, কেউ আলোর মিল হিসেবে। এখানে দেখা কোনো লেখাই এ দুই ধরনকে একে অন্যের মুখোমুখি দাঁড় করায়নি, কোনটি ঠিক সে রায়ও দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Light Carried Forward",
          "bn": "পাওয়া আলো, এগিয়ে দেওয়া"
        },
        "p": [
          {
            "en": "None of the tafsirs consulted for this verse attaches a hadith to it. The surah's report about recitation in prayer belongs with 91:1, and its oaths run on to the soul and its outcome, treated at 91:7 and 91:9. The next oath, by the day when it displays her, is 91:3, and the night that covers her in 91:4 has its own place. Here the moon is sworn by not for its size or beauty but for the way it follows.",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি। নামাজে এ সূরা পড়ার বর্ণনাটির জায়গা ৯১:১ আয়াতের আলোচনায়। আর শপথগুলো এগিয়ে যায় প্রাণ ও তার পরিণতির দিকে, যার আলোচনা ৯১:৭ ও ৯১:৯ আয়াতে। পরের শপথ দিনের, যখন তা সূর্যকে উদ্ভাসিত করে: ৯১:৩। আর যে রাত সূর্যকে ঢেকে নেয়, ৯১:৪ আয়াতে তার আলাদা জায়গা। এখানে চাঁদের শপথ তার আকার বা সৌন্দর্যের জন্য নয়, তার অনুসরণের ধরনের জন্য।"
          },
          {
            "en": "Almost every reading in this article honours the moon for a relation. It comes up behind the sun at sunset, or shows as the crescent once she has gone, or trades places with her across the month, or takes from her light and grows like her when full. The moon is not praised for standing alone. For the reader there is a quiet lesson in that. The light a believer carries is also received, from revelation and from those who taught it, and its worth lies in being carried faithfully into the dark hours of others.",
            "bn": "এই লেখার প্রায় প্রতিটি পাঠ চাঁদকে সম্মান দেয় একটা সম্পর্কের কারণে। সূর্যাস্তে সে সূর্যের পেছনে ওঠে, কিংবা সূর্য চলে গেলে নতুন চাঁদ হয়ে দেখা দেয়, কিংবা মাস জুড়ে তার সঙ্গে জায়গা বদল করে, কিংবা তার আলো থেকে নিয়ে পূর্ণ হয়ে তারই মতো হয়ে ওঠে। একা দাঁড়িয়ে থাকার জন্য চাঁদের প্রশংসা হয়নি। পাঠকের জন্য এখানে চুপচাপ একটা শিক্ষা আছে। মুমিন যে আলো বয়ে বেড়ান, তাও পাওয়া আলো: ওহী থেকে, আর যাঁরা তা শিখিয়েছেন তাঁদের কাছ থেকে। তার মূল্য হলো সেই আলো বিশ্বস্তভাবে অন্যের অন্ধকার সময়ে পৌঁছে দেওয়া।"
          },
          {
            "en": "The verse also asks to be looked at. The moon rising after sunset, the crescent on its first evening, the full moon of the white nights: each reading the commentators give sends the listener outside, to watch the sky and see the order they describe. Allah swears by it, and a few verses on, the surah tells of a soul shown its wickedness and its righteousness in 91:8. To notice the moon keeping its place behind the sun, evening after evening, is a fitting way to begin thinking about where your own soul is keeping its place.",
            "bn": "আয়াতটি তাকিয়ে দেখারও আহ্বান জানায়। সূর্যাস্তের পর ওঠা চাঁদ, প্রথম সন্ধ্যার নতুন চাঁদ, শুভ্র রাতগুলোর পূর্ণিমা: তাফসীরকারদের প্রতিটি পাঠ শ্রোতাকে বাইরে পাঠায়, আকাশে তাকিয়ে তাঁদের বলা বিন্যাসটা নিজের চোখে দেখতে। আল্লাহ এর শপথ করেছেন। আর কয়েক আয়াত পরে, ৯১:৮ আয়াতে, সূরাটি বলে এমন প্রাণের কথা, যাকে তার অসৎকর্ম ও সৎকর্ম চিনিয়ে দেওয়া হয়েছে। সন্ধ্যার পর সন্ধ্যা চাঁদকে সূর্যের পেছনে নিজের জায়গায় থাকতে দেখা, নিজের প্রাণ কোথায় দাঁড়িয়ে আছে তা ভাবা শুরু করার ভালো একটা উপায়।"
          }
        ]
      }
    ]
  },
  "91:4": {
    "sections": [
      {
        "h": {
          "en": "Night Joins the Oaths",
          "bn": "শপথে এবার রাত"
        },
        "p": [
          {
            "en": "Wal-layli idha yaghshaha: and by the night when it covers it. Three Arabic words make one of the surah's opening oaths, and Ma'arif al-Qur'an introduces the verse in plain terms: the fourth oath is taken thus. The first three verses have held up the sun and its brightness, the moon when it follows it, and the day when it displays it. This verse brings the last of the four, the night, and with it the first darkness in a surah that opened in full light.",
            "bn": "ওয়াল লাইলি ইযা ইয়াগশাহা: শপথ রাতের, যখন তা ঢেকে নেয়। আরবিতে মাত্র তিনটি শব্দ, আর তাতেই সূরার শুরুর শপথগুলোর একটি। মাআরিফুল কুরআন আয়াতটি পরিচয় করিয়ে দেয় সোজা কথায়: চতুর্থ শপথটি এভাবে। প্রথম তিন আয়াতে এসেছে সূর্য ও তার কিরণ, তার পেছনে আসা চাঁদ, আর তাকে উদ্ভাসিত করা দিন। এবার আসে চারটির শেষটি, রাত। পূর্ণ আলোয় শুরু হওয়া সূরায় এই প্রথম অন্ধকার নামে।"
          },
          {
            "en": "The verse keeps the surah's sound. Like every verse from 91:1 to 91:10, it ends on -ha, a feminine pronoun that can mean her or it. So the question each commentator must answer here is small and exact: to what does the -ha of yaghshaha return? What is it that the night covers? The tafsirs fetched for this verse give two answers. The sections below set out each answer with the names that hold it, and leave the choice between them where the commentators leave it.",
            "bn": "আয়াতটি সূরার ধ্বনি ধরে রাখে। ৯১:১ থেকে ৯১:১০ পর্যন্ত প্রতিটি আয়াতের মতো এটিও শেষ হয় -হা দিয়ে, যা স্ত্রীলিঙ্গ সর্বনাম। তাই এখানে প্রত্যেক মুফাসসিরকে ছোট্ট অথচ সুনির্দিষ্ট এক প্রশ্নের জবাব দিতে হয়: ইয়াগশাহার -হা কার দিকে ফেরে? রাত আসলে ঢাকে কাকে? এ আয়াতের জন্য আনা তাফসীরগুলো দুটি উত্তর দেয়। নিচের অংশগুলোতে প্রতিটি উত্তর তার প্রবক্তাদের নামসহ রাখা হলো। কোনটি গ্রহণীয়, সে সিদ্ধান্ত যেখানে মুফাসসিরেরা খোলা রেখেছেন, এখানেও খোলা থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Covering the Setting Sun",
          "bn": "ডুবন্ত সূর্যের উপর পর্দা"
        },
        "p": [
          {
            "en": "At-Tabari paraphrases the verse in one line, speaking for its Author: and the night, when it covers the sun until it sets, and the horizons grow dark. On his reading the -ha is the sun of 91:1, the very thing the surah began with. The night does not arrive over nothing in particular; it comes over the light the listener was first asked to look at, and the sign that it has come is the darkening of the horizons all around.",
            "bn": "তাবারী আয়াতটির অর্থ একটিমাত্র বাক্যে বলে দেন, আল্লাহর কথার ভাষ্য হিসেবে: শপথ রাতের, যখন তা সূর্যকে ঢেকে নেয়, যতক্ষণ না সূর্য অস্ত যায় আর দিগন্ত অন্ধকার হয়ে আসে। তাঁর পাঠে -হা হলো ৯১:১-এর সেই সূর্য, যা দিয়ে সূরাটি শুরু হয়েছিল। রাত কোনো অনির্দিষ্ট কিছুর উপর নামে না। শ্রোতাকে প্রথমে যে আলোর দিকে তাকাতে বলা হয়েছিল, রাত আসে ঠিক তারই উপর। আর রাত যে এসে গেছে, তার চিহ্ন হলো চারপাশের দিগন্তে নেমে আসা আঁধার।"
          },
          {
            "en": "Al-Baghawi says nearly the same in fewer words: it covers the sun when it sets, and the horizons grow dark. Ibn Kathir gives the same gloss, but he opens it with qalu, they said, presenting it as what the commentators held rather than as a ruling of his own. The English abridgement of his tafsir keeps that framing: and they have said, meaning when it covers the sun, which takes place when the sun disappears and the horizons become dark.",
            "bn": "বাগাভী প্রায় একই কথা বলেন আরও কম শব্দে: সূর্য যখন অস্ত যায়, রাত তাকে ঢেকে নেয়, আর দিগন্ত অন্ধকার হয়ে যায়। ইবন কাসীরও একই ব্যাখ্যা দেন, তবে শুরু করেন 'কালূ' বলে, অর্থাৎ 'তাঁরা বলেছেন'। মানে কথাটি তিনি নিজের রায় হিসেবে নয়, তাফসীরকারদের মত হিসেবে পেশ করেন। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণেও এই ভঙ্গি রয়ে গেছে: তাঁরা বলেছেন, অর্থাৎ যখন তা সূর্যকে ঢেকে নেয়, আর তা ঘটে যখন সূর্য অদৃশ্য হয় এবং দিগন্ত অন্ধকার হয়ে আসে।"
          },
          {
            "en": "At-Tabari also gives, with his chain through Bishr, Yazid and Sa'id, the comment of Qatada on the verse. It is a single clause: idha ghashshaha al-layl, when the night has covered her. Qatada restates the verse with the night named as the one doing the covering, and adds nothing to the pronoun. At-Tabari places the report straight after his own sun reading, but the clause itself does not name the sun or anything else; it leaves the -ha as the verse leaves it.",
            "bn": "তাবারী বিশর, ইয়াযীদ ও সাঈদের সূত্রে এ আয়াত নিয়ে কাতাদার মন্তব্যও আনেন। মন্তব্যটি একটিমাত্র বাক্যাংশ: ইযা গাশশাহাল লাইল, যখন রাত তাকে ঢেকে ফেলেছে। কাতাদা আয়াতটিকেই আবার বলেন, শুধু ঢেকে দেওয়ার কাজটি যে রাতের, সেটা নাম ধরে স্পষ্ট করে দেন। সর্বনামের সঙ্গে কিছু যোগ করেন না। তাবারী বর্ণনাটি নিজের সূর্য-ব্যাখ্যার ঠিক পরেই রাখেন। কিন্তু কাতাদার বাক্যে সূর্যের নাম নেই, অন্য কিছুরও নেই। আয়াত -হা-কে যেমন রেখেছে, তিনিও তেমনই রাখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Its Light Taken Away",
          "bn": "কেড়ে নেওয়া আলো"
        },
        "p": [
          {
            "en": "What does it mean for the night to cover the sun? Two of the tafsirs answer by saying what the covering actually is. Al-Qurtubi gives the sun reading in a fuller clause and names its source: it covers the sun and takes away its light at its setting, a view he attributes to Mujahid and others. The word he uses for the setting, suqut, is the ordinary word for falling. The covering, on this account, is the loss of the sun's light as it drops from view.",
            "bn": "রাত সূর্যকে ঢেকে নেয়, এর মানে কী? দুটি তাফসীর এর জবাব দেয় ঢেকে নেওয়াটা আসলে কী, তা বলে দিয়ে। কুরতুবী সূর্য-ব্যাখ্যাটি একটু বিস্তারিত বাক্যে দেন, আর উৎসেরও নাম বলেন: রাত সূর্যকে ঢেকে নেয় এবং অস্ত যাওয়ার সময় তার আলো নিয়ে যায়। মতটি তিনি মুজাহিদ ও অন্যদের বলে উল্লেখ করেন। অস্ত যাওয়া বোঝাতে তিনি যে শব্দ ব্যবহার করেন, সুকূত, তা পড়ে যাওয়ার সাধারণ শব্দ। এই ব্যাখ্যায় ঢেকে নেওয়া মানে চোখের আড়ালে নেমে যাওয়া সূর্যের আলো হারিয়ে যাওয়া।"
          },
          {
            "en": "Ma'arif al-Qur'an says the same thing from the watcher's side. Its rendering speaks of the night when it envelops him, meaning the sun, and its gloss reads: when it sets in, the brightness of the sun is concealed and only darkness prevails. Again the thing hidden is the brightness. On both accounts the verse points at something any listener could watch on any evening: the light withdrawn from the sky, the dark taking its place, and no hand but Allah's in the change.",
            "bn": "মাআরিফুল কুরআন একই কথা বলে দর্শকের দিক থেকে। তার অনুবাদে আছে, রাত যখন তাকে, অর্থাৎ সূর্যকে, আচ্ছন্ন করে। আর ব্যাখ্যায় বলে: রাত যখন নেমে আসে, সূর্যের উজ্জ্বলতা আড়াল হয়ে যায়, থাকে শুধু অন্ধকার। এখানেও যা লুকিয়ে যায়, তা হলো উজ্জ্বলতা। দুই ব্যাখ্যাতেই আয়াতটি এমন এক দৃশ্যের দিকে ইশারা করে, যা যেকোনো শ্রোতা যেকোনো সন্ধ্যায় দেখতে পারেন: আকাশ থেকে আলো সরে যায়, তার জায়গা নেয় অন্ধকার, আর এই বদলে আল্লাহর হাত ছাড়া আর কারও হাত নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Or the Darkened Earth",
          "bn": "নাকি আঁধারে ঢাকা জমিন"
        },
        "p": [
          {
            "en": "Al-Qurtubi does not stop at the sun. He adds a second reading, introduced with wa qila, and it was said: it covers ad-dunya, the world, with darkness, so that the horizons grow dark. Then he names what that reading costs in grammar, in one short sentence: fal-kinayatu tarji'u ila ghayri madhkur, so the pronoun returns to something not mentioned. The world has not been named in the surah by this point; on this reading the listener supplies it from the scene itself.",
            "bn": "কুরতুবী সূর্যে থেমে থাকেন না। 'ওয়া কীলা', অর্থাৎ 'আরও বলা হয়েছে', বলে তিনি দ্বিতীয় একটি ব্যাখ্যা আনেন: রাত দুনিয়াকে অন্ধকারে ঢেকে দেয়, ফলে দিগন্ত কালো হয়ে আসে। তারপর এক ছোট বাক্যে জানিয়ে দেন, ব্যাকরণে এ ব্যাখ্যার দাম কী: ফাল কিনায়াতু তারজিউ ইলা গাইরি মাযকূর, অর্থাৎ সর্বনামটি তখন এমন কিছুর দিকে ফেরে, যার উল্লেখ আগে হয়নি। সূরায় এ পর্যন্ত দুনিয়ার নাম আসেনি। এই পাঠে শ্রোতা দৃশ্যটি থেকেই তা বুঝে নেন।"
          },
          {
            "en": "As-Sa'di takes this second line as his only gloss: it covers the face of the earth, so that whatever is on it is dark. The Muyassar, which paraphrases 91:1 to 91:10 as one passage, says nearly the same: and by the night when it covers the earth, so that what is on it becomes dark. Neither names the sun at this point, and neither comments on the pronoun. For both, the night's work is seen from below, on the ground and on everything the dark settles over.",
            "bn": "সা'দী এই দ্বিতীয় ধারাটিকেই একমাত্র ব্যাখ্যা হিসেবে নেন: রাত জমিনের উপরিভাগ ঢেকে দেয়, ফলে তার উপর যা কিছু আছে সব অন্ধকারে ডুবে যায়। মুয়াসসার ৯১:১ থেকে ৯১:১০ একসঙ্গে এক অনুচ্ছেদে ব্যাখ্যা করে, আর সেখানে প্রায় একই কথা বলে: শপথ রাতের, যখন তা জমিন ঢেকে দেয়, ফলে তার উপরের সবকিছু অন্ধকার হয়ে যায়। এখানে দুজনের কেউই সূর্যের নাম নেন না, সর্বনাম নিয়েও কিছু বলেন না। দুজনের চোখেই রাতের কাজ দেখা হয় নিচ থেকে, মাটির উপর, আর যা কিছুর উপর আঁধার নেমে আসে তার উপর।"
          },
          {
            "en": "So the tafsirs consulted here divide. At-Tabari, al-Baghawi and Ibn Kathir, with al-Qurtubi's report from Mujahid and with Ma'arif al-Qur'an, read the -ha as the sun. Al-Qurtubi's second reading takes it as the world, and as-Sa'di and the Muyassar take it as the earth and what is on it. Al-Qurtubi records both without ranking them in the text fetched here. The two readings describe the same nightfall, one from the sun's side and one from the ground's, and the pronoun is left open here as they leave it.",
            "bn": "তাহলে এখানে দেখা তাফসীরগুলো দুই ভাগে ভাগ হয়ে যায়। তাবারী, বাগাভী ও ইবন কাসীর, সঙ্গে মুজাহিদ থেকে কুরতুবীর বর্ণনা এবং মাআরিফুল কুরআন, -হা বলতে সূর্য বোঝেন। কুরতুবীর দ্বিতীয় ব্যাখ্যায় তা দুনিয়া, আর সা'দী ও মুয়াসসারের মতে জমিন ও তার উপরের সবকিছু। এখানে আনা পাঠে কুরতুবী দুটিই লিখে রাখেন, কোনোটিকে অগ্রাধিকার দেন না। দুই ব্যাখ্যা একই সন্ধ্যার বর্ণনা দেয়, একটি সূর্যের দিক থেকে, অন্যটি মাটির দিক থেকে। মুফাসসিরেরা সর্বনামটি যেমন খোলা রেখেছেন, এখানেও তেমনই খোলা থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "One Verb Opens al-Layl",
          "bn": "সূরা লাইলের প্রথম ক্রিয়া"
        },
        "p": [
          {
            "en": "The next surah opens with the same verb: wal-layli idha yaghsha, by the night when it covers, at 92:1. There no pronoun follows the verb, so the question of what is covered stands wider still. At-Tabari answers there that the night covers the day with its darkness, taking away its light. Al-Baghawi says the same: it covers the day with darkness and takes away its light. The Muyassar on 92:1 has it cover the earth and what is on it, and as-Sa'di says it spreads its darkness over all creation.",
            "bn": "পরের সূরাটি খোলে একই ক্রিয়া দিয়ে: ওয়াল লাইলি ইযা ইয়াগশা, শপথ রাতের, যখন তা ঢেকে নেয়, ৯২:১। সেখানে ক্রিয়ার পরে কোনো সর্বনাম নেই, তাই কী ঢাকা পড়ে, প্রশ্নটা আরও খোলা। তাবারী সেখানে বলেন, রাত তার অন্ধকার দিয়ে দিনকে ঢেকে দেয় আর দিনের আলো নিয়ে যায়। বাগাভীও একই কথা বলেন: অন্ধকার দিয়ে দিনকে ঢেকে তার আলো নিয়ে যায়। ৯২:১-এ মুয়াসসার বলে, রাত জমিন ও তার উপরের সবকিছু ঢেকে দেয়। আর সা'দী বলেন, রাত তার অন্ধকার সমস্ত সৃষ্টির উপর ছড়িয়ে দেয়।"
          },
          {
            "en": "Set side by side, the two verses show the readings shifting with the words around them. In 91:4, where a pronoun follows the verb and the sun was named in 91:1, at-Tabari and al-Baghawi read the sun. In 92:1, where no pronoun follows and the day is named in the very next verse, 92:2, they read the day. The Muyassar gives the earth in both places, and as-Sa'di gives the face of the earth here and all creation there. The verb is shared; the object moves with the text.",
            "bn": "দুই আয়াত পাশাপাশি রাখলে দেখা যায়, আশপাশের শব্দের সঙ্গে ব্যাখ্যাও সরে যায়। ৯১:৪-এ ক্রিয়ার পরে সর্বনাম আছে, আর সূর্যের নাম এসেছে ৯১:১-এ। এখানে তাবারী ও বাগাভী বোঝেন সূর্য। ৯২:১-এ কোনো সর্বনাম নেই, আর দিনের নাম আসে ঠিক পরের আয়াত ৯২:২-এ। সেখানে তাঁরা বোঝেন দিন। মুয়াসসার দুই জায়গাতেই বলে জমিন। সা'দী এখানে বলেন জমিনের উপরিভাগ, আর সেখানে সমস্ত সৃষ্টি। ক্রিয়া একই, কিন্তু কী ঢাকা পড়ে, তা বদলায় পাঠের সঙ্গে সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Uncovered, Then Covered Again",
          "bn": "উন্মোচনের পরে আবরণ"
        },
        "p": [
          {
            "en": "Within its own surah the verse answers the one before it. Wan-nahari idha jallaha, by the day when it displays it, at 91:3; wal-layli idha yaghshaha, by the night when it covers it, at 91:4. The Muyassar's paraphrase makes the pair plain: the day when it clears away the darkness and uncovers it, and the night when it covers the earth so that what is on it is dark. One uncovers, the other covers, and the two are sworn by side by side.",
            "bn": "নিজের সূরার ভেতরে আয়াতটি তার আগের আয়াতের জবাব দেয়। ৯১:৩-এ ওয়ান নাহারি ইযা জাল্লাহা, শপথ দিনের, যখন তা তাকে উদ্ভাসিত করে। ৯১:৪-এ ওয়াল লাইলি ইযা ইয়াগশাহা, শপথ রাতের, যখন তা তাকে ঢেকে নেয়। মুয়াসসারের ব্যাখ্যায় জোড়াটি স্পষ্ট: দিন, যখন তা অন্ধকার সরিয়ে দিয়ে তা উন্মোচন করে, আর রাত, যখন তা জমিন ঢেকে দেয়, ফলে তার উপরের সবকিছু অন্ধকার হয়ে যায়। একটি খুলে দেয়, অন্যটি ঢেকে দেয়। আর দুটিরই শপথ আসে পাশাপাশি।"
          },
          {
            "en": "Mujahid, in the English abridgement of Ibn Kathir, glosses jallaha as when it illuminates, and sets it beside 92:2, by the day as it tajalla. One difference of form is plain on the page: tala in 91:2 and jalla in 91:3 are past forms, while yaghsha in 91:4 is a present form. None of the commentaries fetched for this verse remarks on the change, so no reason for it is offered here. The text simply holds the two together, and the oaths then move straight on to the sky in 91:5.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে মুজাহিদ জাল্লাহার অর্থ বলেন, যখন তা আলোকিত করে। আর এটিকে তিনি মিলিয়ে দেখান ৯২:২-এর সঙ্গে, শপথ দিনের, যখন তা তাজাল্লা করে। আরবি পাঠে একটি পার্থক্য চোখে পড়ে: ৯১:২-এর তালা আর ৯১:৩-এর জাল্লা অতীতকালের রূপ, কিন্তু ৯১:৪-এর ইয়াগশা বর্তমানকালের। এ আয়াতের জন্য আনা কোনো তাফসীরই এ বদল নিয়ে কিছু বলে না, তাই এখানেও কোনো কারণ দাঁড় করানো হলো না। পাঠ শুধু দুটিকে একসঙ্গে রাখে, তারপর শপথগুলো সোজা চলে যায় ৯১:৫-এর আকাশে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Near the Verse",
          "bn": "আয়াতের কাছাকাছি বর্ণনা"
        },
        "p": [
          {
            "en": "No tafsir consulted here attaches a sound hadith to this verse. Ibn Kathir opens the surah with the hadith of Jabir, which he places in the two Sahihs, in which the Prophet ﷺ named Surah ash-Shams and Surah al-Layl, with Surah al-A'la, as recitations that would have suited Mu'adh's 'Isha' prayer. That report concerns the surah as a whole, not this verse in particular, and the article on 91:1 quotes al-Bukhari's wording from the text it was checked against.",
            "bn": "এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করে না। ইবন কাসীর সূরাটি শুরু করেন জাবির (রাঃ)-এর হাদীস দিয়ে, যা তিনি দুই সহীহ গ্রন্থের বলে উল্লেখ করেন। সেখানে নবী ﷺ সূরা আ'লার সঙ্গে সূরা শামস ও সূরা লাইলের নাম বলেছিলেন, মুআয (রাঃ)-এর ইশার নামাজে যেগুলো পড়া মানানসই হতো। বর্ণনাটি পুরো সূরা নিয়ে, বিশেষ করে এ আয়াত নিয়ে নয়। ৯১:১-এর প্রবন্ধে যাচাই করা পাঠ থেকে বুখারীর ভাষ্য উদ্ধৃত আছে।"
          },
          {
            "en": "Ibn Kathir's Arabic tafsir does relay one report at this verse. Through Baqiyya ibn al-Walid and Safwan it is traced to Yazid ibn Dhi Hamama, and Ibn Kathir notes that Ibn Abi Hatim recorded it. Its topic is nightfall and the fear the night stirs, and it is framed as words of the Lord. It is Yazid's report, not raised to the Prophet ﷺ, no grading accompanies it in the text fetched for this verse, and nothing in this article is built on it.",
            "bn": "তবে ইবন কাসীরের আরবি তাফসীরে এ আয়াতের কাছে একটি বর্ণনা আছে। বাকিয়্যা ইবনুল ওয়ালীদ ও সাফওয়ানের সূত্রে তা পৌঁছায় ইয়াযীদ ইবন যী হামামা পর্যন্ত, আর ইবন কাসীর জানান, ইবন আবী হাতিম এটি বর্ণনা করেছেন। এর বিষয় রাতের আগমন আর রাত যে ভয় জাগায় তা, এবং কথাগুলো রবের বাণী হিসেবে পেশ করা। বর্ণনাটি ইয়াযীদের, নবী ﷺ পর্যন্ত পৌঁছায় না। এ আয়াতের জন্য আনা পাঠে এর কোনো মান নির্ণয়ও নেই। তাই এ প্রবন্ধের কোনো কথা এর উপর দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Darkness That Keeps Time",
          "bn": "সময় মেনে আসা আঁধার"
        },
        "p": [
          {
            "en": "As-Sa'di does not end his comment at the gloss. He goes on: the succession of darkness and light, and of the sun and the moon, over this world, with order and precision, and in upholding what benefits Allah's servants, is the greatest proof that Allah knows all things and has power over all things, and that He alone is the One worshipped, every other object of worship being false. A verse about nightfall becomes, in his hands, an argument for worshipping Allah alone.",
            "bn": "সা'দী শুধু শব্দের ব্যাখ্যা দিয়ে থামেন না। তিনি আরও বলেন: এই দুনিয়ার উপর অন্ধকার ও আলো, সূর্য ও চাঁদের পালাক্রমে আসা-যাওয়া, শৃঙ্খলা ও নিখুঁত নিয়মে, বান্দাদের কল্যাণ রক্ষা করে, এ হলো সবচেয়ে বড় প্রমাণ যে আল্লাহ সবকিছু জানেন, সবকিছুর উপর ক্ষমতাবান, আর একমাত্র তিনিই ইবাদতের যোগ্য, তিনি ছাড়া আর যার ইবাদত করা হয় সবই বাতিল। রাত নামার একটি আয়াত তাঁর হাতে হয়ে ওঠে একমাত্র আল্লাহর ইবাদতের পক্ষে যুক্তি।"
          },
          {
            "en": "His argument rests on features he names: order, precision and benefit. The night that covers comes each evening at its time, gives way to the day in turn, and serves those who live under it. From those features as-Sa'di draws his conclusions: knowledge, power, and the right to be worshipped alone. He does not pair each feature with one conclusion, and none is paired for him here. His point stands without that: the regular coming of the dark is itself evidence, there to be read on any evening by anyone who looks.",
            "bn": "তাঁর যুক্তি দাঁড়িয়ে আছে কয়েকটি বৈশিষ্ট্যের উপর, যেগুলোর নাম তিনি নিজেই বলেন: শৃঙ্খলা, নিখুঁততা আর কল্যাণ। ঢেকে দেওয়া রাত প্রতি সন্ধ্যায় নিজের সময়ে আসে, পালা এলে দিনের জন্য জায়গা ছেড়ে দেয়, আর তার নিচে যারা থাকে তাদের কাজে লাগে। এসব থেকে সা'দী তাঁর সিদ্ধান্তগুলো টানেন: জ্ঞান, ক্ষমতা, আর একক ইবাদতের অধিকার। প্রতিটি বৈশিষ্ট্যের সঙ্গে একটি করে সিদ্ধান্ত তিনি আলাদা করে মেলান না, এখানেও মেলানো হলো না। তাঁর মূল কথা তাতে দুর্বল হয় না: নিয়ম মেনে আঁধারের আসাটাই প্রমাণ, যে কেউ যেকোনো সন্ধ্যায় তা পড়ে নিতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Lamps Come On",
          "bn": "যখন বাতি জ্বলে ওঠে"
        },
        "p": [
          {
            "en": "The verse asks little of its listener except attention. Many people now meet nightfall through a switch: the lamps come on and the change passes almost unnoticed. The surah instead swears by it, setting the coming of the dark among the signs it holds up before it turns to the soul in 91:7 and to success and failure in 91:9 and 91:10. Whether the -ha is the sun or the earth, the scene is the same: light withdrawn, horizons darkening, everything on the ground under one cover.",
            "bn": "আয়াতটি শ্রোতার কাছে মনোযোগ ছাড়া প্রায় কিছুই চায় না। আজ অনেকের কাছে সন্ধ্যা আসে একটি সুইচের মাধ্যমে। বাতি জ্বলে ওঠে, আর বদলটা প্রায় চোখেই পড়ে না। সূরাটি অথচ এরই শপথ করে। ৯১:৭-এ আত্মার কথায় আর ৯১:৯ ও ৯১:১০-এ সফলতা ও ব্যর্থতার কথায় যাওয়ার আগে অন্ধকারের আগমনকে সে রাখে নিদর্শনগুলোর সারিতে। -হা সূর্য হোক বা জমিন, দৃশ্য একই: আলো সরে যায়, দিগন্ত কালো হয়, আর মাটির উপরের সবকিছু একই আবরণের নিচে চলে আসে।"
          },
          {
            "en": "As-Sa'di's reading gives that attention somewhere to go. If the ordered succession of night and day is the greatest proof of Allah's knowledge and power, then every evening makes the case afresh, and the answer it asks for is worship of Him alone. A small practice follows from it: to stop at sunset, before reaching for any light, and see in the dark that arrives on time the order of the One who sends it, and then to pray as one who has seen it.",
            "bn": "সা'দীর ব্যাখ্যা এই মনোযোগকে একটা গন্তব্য দেয়। রাত-দিনের নিয়মিত পালাবদল যদি আল্লাহর জ্ঞান ও ক্ষমতার সবচেয়ে বড় প্রমাণ হয়, তাহলে প্রতিটি সন্ধ্যা সেই প্রমাণ নতুন করে হাজির করে। আর এর যে জবাব চাওয়া হয়, তা হলো কেবল তাঁরই ইবাদত। এ থেকে একটা ছোট অভ্যাস গড়ে নেওয়া যায়। সূর্যাস্তের সময় বাতি জ্বালানোর আগে একটু থামুন। ঠিক সময়ে আসা অন্ধকারে দেখুন তাঁর নিয়ম, যিনি তা পাঠান। তারপর নামাজে দাঁড়ান এমন মানুষের মতো, যিনি তা দেখে এসেছেন।"
          }
        ]
      }
    ]
  },
  "91:6": {
    "sections": [
      {
        "h": {
          "en": "The Ground Beneath the Oaths",
          "bn": "শপথের নিচে মাটি"
        },
        "p": [
          {
            "en": "Wal-ardi wa ma tahaha: and by the earth and what spread it. Three Arabic words make the sixth oath of Surah ash-Shams. After four oaths by light and darkness, and a fifth in 91:5 by the sky and what built it, the eye comes down from above to the ground underfoot. At-Tabari opens his comment by saying that this verse is a counterpart of the verse before it, and they do read as a pair: the sky and its building, the earth and its spreading.",
            "bn": "ওয়াল আরদি ওয়া মা তাহাহা: শপথ যমীনের আর যা তাকে বিছিয়েছে। আরবিতে মাত্র তিনটি শব্দ, আর এটিই সূরা আশ-শামসের ষষ্ঠ শপথ। আলো আর অন্ধকারের চারটি শপথের পর ৯১:৫ আয়াতে এসেছে পঞ্চম শপথ, আকাশ আর যা তাকে বানিয়েছে। এবার দৃষ্টি উপর থেকে নেমে আসে পায়ের নিচের মাটিতে। তাবারী তাঁর আলোচনা শুরুই করেন এই বলে যে, এ আয়াত আগেরটিরই জোড়া। পড়লেও তা-ই মনে হয়: একদিকে আকাশ ও তার নির্মাণ, অন্যদিকে যমীন ও তার বিস্তার।"
          },
          {
            "en": "Al-Muyassar, which explains 91:1 to 91:10 in a single paragraph, gives this verse only a few words: and by the earth and its spreading. The next oath, in 91:7, turns to the soul and what proportioned it, and from there the surah reaches the statement it has been swearing towards, in 91:9 and 91:10: success for whoever purifies the soul, failure for whoever buries it. The earth stands one step before that turn inward, the last thing outside a person that the surah names before it names the person.",
            "bn": "মুয়াসসার ৯১:১ থেকে ৯১:১০ পর্যন্ত পুরো অংশটা একটিমাত্র অনুচ্ছেদে ব্যাখ্যা করেছে। এ আয়াতের ভাগে সেখানে পড়েছে অল্প কয়েকটি শব্দ: শপথ যমীনের ও তার বিস্তারের। পরের শপথ, ৯১:৭ আয়াতে, প্রাণ আর যা তাকে সুবিন্যস্ত করেছে তার। সেখান থেকে সূরা পৌঁছে যায় সেই কথায়, যার জন্য এতগুলো শপথ: ৯১:৯ ও ৯১:১০ আয়াতে বলা হয়েছে, যে প্রাণকে পবিত্র করল সে সফল, যে তাকে চাপা দিল সে ব্যর্থ। ভেতরের দিকে সেই মোড় নেওয়ার ঠিক আগের ধাপে যমীনের অবস্থান। মানুষের কথা তোলার আগে মানুষের বাইরের যে শেষ জিনিসটির নাম সূরা নেয়, সেটি এই মাটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Its Spreader, or Its Spreading",
          "bn": "বিছানেওয়ালা, নাকি বিছানো"
        },
        "p": [
          {
            "en": "The small word ma raises the same question here that it raises at 91:5 and 91:7, and the article on 91:7 sets that question out with the names the commentators give at 91:5. For this verse, as fetched, the picture is short. At-Tabari reads ma as man, who: the meaning of the words, he says, is and the earth and the One who spread it. Al-Qurtubi puts the verbal noun first, and its spreading, and then gives under it is said the other reading, and the One who spread it, referring back to what he has just set out.",
            "bn": "ছোট্ট শব্দ মা এখানে সেই একই প্রশ্ন তোলে, যা তোলে ৯১:৫ ও ৯১:৭ আয়াতে। ৯১:৭-এর প্রবন্ধে প্রশ্নটি খুলে বলা হয়েছে, ৯১:৫ আয়াতে তাফসীরকারেরা যাঁদের নাম দেন তাঁদের নামসহ। এ আয়াতে, যা পাওয়া গেছে তার ভিত্তিতে, ছবিটা সংক্ষিপ্ত। তাবারী মা-কে পড়েন মান অর্থে, অর্থাৎ যিনি। তাঁর ভাষায় কথাটির মানে: শপথ যমীনের আর তাঁর, যিনি একে বিছিয়েছেন। কুরতুবী প্রথমে রাখেন ক্রিয়াবাচক বিশেষ্যের অর্থ: আর তার বিছানো। তারপর 'বলা হয়েছে' বলে আনেন অন্য পাঠটি: আর যিনি তাকে বিছিয়েছেন। এখানে তিনি ঠিক আগে যা বলেছেন, সেদিকেই ইশারা করেন।"
          },
          {
            "en": "Ma'arif al-Qur'an takes ma as a verbal-noun particle, giving by the earth and its expanse. It reports that Qatada and others held this reading and that al-Kashshaf, al-Baydawi and al-Qurtubi preferred it. It adds that some commentators take ma as man, who, referring it to Allah, so that among oaths by created things an oath by their Maker stands in between. Ibn Kathir, on 91:5, calls the two views interrelated. Here they are simply set side by side, and the verse is left to carry both.",
            "bn": "মাআরিফুল কুরআন মা-কে ধরে ক্রিয়াবাচক বিশেষ্য গঠনের অব্যয় হিসেবে। তাতে অর্থ দাঁড়ায়: শপথ যমীনের ও তার বিস্তৃতির। বইটি জানায়, কাতাদা ও আরও কেউ কেউ এ ব্যাখ্যা দিয়েছেন, আর কাশশাফ, বায়যাবী ও কুরতুবী একে অগ্রাধিকার দিয়েছেন। সঙ্গে এ-ও বলে যে কিছু তাফসীরকার মা-কে 'যিনি' অর্থে নিয়ে আল্লাহর দিকে ফিরিয়েছেন। তাহলে সৃষ্টির নামে করা শপথগুলোর মাঝখানে স্রষ্টার নামেও শপথ এসে পড়ে। ইবন কাসীর ৯১:৫ আয়াতে দুই মতকে পরস্পর জড়িত বলেছেন। এখানে দুটিকে কেবল পাশাপাশি রাখা হলো, আয়াত দুটি অর্থই ধারণ করুক।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Interpreters Parted",
          "bn": "তাহাহা নিয়ে মতভেদ"
        },
        "p": [
          {
            "en": "The verse's real dispute is over the verb itself. At-Tabari first gives his own gloss: tahaha means He spread it out, to the right and to the left and on every side. Then he says plainly that the people of interpretation differed over its meaning, and records three answers, each with its chain. The first is a report from Ibn 'Abbas, one that Ibn Kathir gives through al-'Awfi: and the earth and what He created in it. On this report the phrase points to what was made within the earth.",
            "bn": "আয়াতের আসল মতভেদ ক্রিয়াপদটি নিয়েই। তাবারী প্রথমে নিজের ব্যাখ্যা দেন: তাহাহা মানে তিনি একে ডানে, বাঁয়ে, সবদিকে বিছিয়ে দিয়েছেন। তারপর সোজাসুজি জানান, ব্যাখ্যাকারেরা এর অর্থ নিয়ে ভিন্নমত পোষণ করেছেন। তিনটি জবাব তিনি এনেছেন, প্রতিটি সনদসহ। প্রথমটি ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা, ইবন কাসীর যা আনেন আওফীর সূত্রে: শপথ যমীনের আর তাতে তিনি যা সৃষ্টি করেছেন তার। এ বর্ণনা অনুযায়ী কথাটা ইশারা করে যমীনের ভেতরে যা বানানো হয়েছে, তার দিকে।"
          },
          {
            "en": "The second answer is spreading. At-Tabari gives it from Mujahid, through Ibn Abi Najih, as dahaha, the verb that 79:30 uses of the earth: and after that He spread the earth. He gives it again from Ibn Zayd as basataha, He spread it out. The third answer is Ibn 'Abbas again, now through 'Ali, whom Ibn Kathir names in full as 'Ali ibn Abi Talha: qasamaha, He divided it. At-Tabari records all three here without ruling between them, beyond the gloss of spreading that he opened with.",
            "bn": "দ্বিতীয় জবাব হলো বিছানো। তাবারী মুজাহিদ থেকে ইবন আবী নাজীহের সূত্রে এটি আনেন দাহাহা শব্দে। যমীনের প্রসঙ্গে ৭৯:৩০ আয়াতেও এই ক্রিয়াই এসেছে: অতঃপর তিনি যমীনকে বিস্তীর্ণ করেছেন। ইবন যায়দ থেকেও তিনি একই অর্থ আনেন বাসাতাহা শব্দে, অর্থাৎ তিনি একে মেলে দিয়েছেন। তৃতীয় জবাব আবার ইবন আব্বাস (রাঃ)-এর, এবার আলীর সূত্রে, যাঁর পুরো নাম ইবন কাসীর দেন আলী ইবন আবী তালহা: কাসামাহা, তিনি একে ভাগ করেছেন। শুরুতে বিছানোর যে ব্যাখ্যা তাবারী দিয়েছিলেন, তার বাইরে এখানে তিনটির মধ্যে তিনি কোনো ফয়সালা দেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Spread, Divided, or Created",
          "bn": "বিস্তার, বণ্টন, না সৃষ্টি"
        },
        "p": [
          {
            "en": "Ibn Kathir gives the same three and fills in the names. Mujahid: dahaha. Ibn 'Abbas through al-'Awfi: what He created in it. Ibn 'Abbas through 'Ali ibn Abi Talha: qasamaha. Then a list for spreading: Mujahid, Qatada, ad-Dahhak, as-Suddi, ath-Thawri, Abu Salih and Ibn Zayd. Unlike at-Tabari in this passage, he weighs them. Spreading, he says, is the best known of the sayings, the view most commentators hold, and the sense known among the scholars of language; he quotes al-Jawhari: tahawtuhu is like dahawtuhu, that is, I spread it out.",
            "bn": "ইবন কাসীরও এই তিনটি মত আনেন, আর নামগুলো পূর্ণ করে দেন। মুজাহিদ: দাহাহা। আওফীর সূত্রে ইবন আব্বাস (রাঃ): তাতে তিনি যা সৃষ্টি করেছেন। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ): কাসামাহা। এরপর বিছানোর পক্ষে নামের তালিকা: মুজাহিদ, কাতাদা, দাহহাক, সুদ্দী, সাওরী, আবূ সালিহ ও ইবন যায়দ। তাবারী এ জায়গায় যা করেননি, ইবন কাসীর তা করেন: মতগুলো ওজন করেন। তাঁর কথায়, বিছানোর অর্থটিই সবচেয়ে প্রসিদ্ধ, অধিকাংশ তাফসীরকার এ মতেই, আর ভাষাবিদদের কাছেও এটিই পরিচিত। প্রমাণ হিসেবে তিনি জাওহারীকে উদ্ধৃত করেন: তাহাওতুহু আর দাহাওতুহু একই রকম, অর্থাৎ আমি একে বিছিয়ে দিয়েছি।"
          },
          {
            "en": "A note on the second Ibn 'Abbas report. A widely read English abridgement of Ibn Kathir renders it as He proportioned it. The Arabic in both Ibn Kathir and at-Tabari is qasamaha, from the word for dividing and sharing out: He divided it, He apportioned it. Proportioning belongs to the very next verse, wa nafsin wa ma sawwaha, where the verb is sawwa. Keeping the two apart matters, because the surah itself keeps them apart: it gives the earth its own verb and the soul another.",
            "bn": "ইবন আব্বাস (রাঃ)-এর দ্বিতীয় বর্ণনা নিয়ে একটু সতর্কতা দরকার। ইবন কাসীরের বহুল পঠিত এক ইংরেজি সংক্ষেপে এর অনুবাদ করা হয়েছে: তিনি একে সুবিন্যস্ত করেছেন। অথচ ইবন কাসীর ও তাবারী, দুজনের আরবি পাঠেই শব্দটি কাসামাহা, যার মূলে আছে ভাগ করা ও বণ্টন করা। মানে দাঁড়ায়: তিনি একে ভাগ করেছেন, অংশে অংশে বণ্টন করেছেন। সুবিন্যস্ত করার কথা আসে ঠিক পরের আয়াতে, ওয়া নাফসিন ওয়া মা সাওওয়াহা, যেখানে ক্রিয়াটি হলো সাওওয়া। দুটিকে আলাদা রাখা জরুরি, কারণ সূরা নিজেই এদের আলাদা রেখেছে। যমীনের জন্য এক ক্রিয়া, প্রাণের জন্য আরেক।"
          },
          {
            "en": "Al-Qurtubi widens the field. He says the general body of commentators read tahaha as He spread it, like dahaha, and that al-Hasan, Mujahid and others said tahaha and dahaha are the same, spread out on every side. He too gives qasamaha from Ibn 'Abbas. Then, under it is said, he adds created it, with a line of poetry as witness: wa ma tadri Jadhimatu man tahaha, Jadhima does not know who made it. And he reports a possibility raised by al-Mawardi: that the word points to what comes out of the earth, plants, springs and treasures, since these are life for what was created upon it.",
            "bn": "কুরতুবী আলোচনার পরিসর আরও বাড়ান। তিনি বলেন, তাফসীরকারদের প্রায় সবাই তাহাহা পড়েছেন 'বিছিয়েছেন' অর্থে, দাহাহার মতোই। হাসান, মুজাহিদ ও অন্যরা বলেছেন, তাহাহা আর দাহাহা একই কথা: চারদিক থেকে মেলে দেওয়া। ইবন আব্বাস (রাঃ) থেকে কাসামাহার অর্থও তিনি আনেন। তারপর 'বলা হয়েছে' বলে যোগ করেন আরেকটি অর্থ, সৃষ্টি করেছেন। সাক্ষী হিসেবে আনেন কবিতার একটি চরণ: ওয়া মা তাদরী জাযীমাতু মান তাহাহা, জাযীমা জানে না কে একে বানিয়েছেন। মাওয়ারদীর একটি সম্ভাবনার কথাও তিনি উল্লেখ করেন: শব্দটি হয়তো ইঙ্গিত করে যমীন থেকে যা বেরিয়ে আসে তার দিকে, গাছপালা, ঝরনা আর গুপ্তধন। কারণ এগুলোই যমীনের উপর সৃষ্ট সবকিছুর জীবন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb of Going Far",
          "bn": "দূরে চলে যাওয়ার ক্রিয়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi also records how the word lives in ordinary Arabic, and the uses he collects share a sense of stretching out and going far. At-tahw is spreading, and the verb has more than a single form. From Abu 'Amr he gives tahaytu, I lay down on my side, and taha ar-rajul, the man went off into the land, as in the saying: I do not know where he has wandered off to. And it is said taha bihi qalbuhu, his heart carried him away, when a man's heart takes him off into everything.",
            "bn": "সাধারণ আরবিতে শব্দটি কীভাবে চলে, কুরতুবী তা-ও লিখে রাখেন। তাঁর জড়ো করা ব্যবহারগুলোতে একটা মিল আছে: ছড়িয়ে পড়া, দূরে চলে যাওয়া। আত-তাহউ মানে বিছানো, আর ক্রিয়াটির রূপও একাধিক। আবূ আমর থেকে তিনি আনেন তাহাইতু, আমি কাত হয়ে শুয়ে পড়লাম। আরও আনেন তাহার রাজুল, লোকটি দেশান্তরে চলে গেল। যেমন লোকে বলে: জানি না সে কোথায় হারিয়ে গেল! আবার বলা হয় তাহা বিহী কালবুহু, তার মন তাকে টেনে নিয়ে গেল। মন যখন মানুষকে সবকিছুর পেছনে ছুটিয়ে বেড়ায়, তখন এ কথা বলা হয়।"
          },
          {
            "en": "He quotes the poet 'Alqama for that last sense: a heart eager for beauty carried you off, shortly after youth, at the time when grey hair had come. And he notes an Arab oath, la wal-qamari t-tahi, no, by the tahi moon, meaning the moon that is high, overlooking and shining. These are witnesses to a word, not comment on the verse, and they settle nothing about its meaning. They do show the range the word carries for an Arab ear: something stretched out, raised, extended, reaching wide.",
            "bn": "শেষ অর্থটির সাক্ষী হিসেবে তিনি কবি আলকামার চরণ আনেন: সুন্দরের পেছনে ছুটে চলা এক মন তোমাকে টেনে নিয়ে গেছে, যৌবন সবে পেরিয়েছে, চুলে পাক ধরার সময় এসে গেছে। সঙ্গে উল্লেখ করেন আরবদের একটি শপথ: লা ওয়াল কামারিত তাহী, না, তাহী চাঁদের কসম। অর্থাৎ উঁচুতে থাকা, সবকিছুর উপর আলো ফেলা উজ্জ্বল চাঁদ। এগুলো একটা শব্দের সাক্ষী, আয়াতের ব্যাখ্যা নয়। আয়াতের অর্থ এগুলো দিয়ে নির্ধারিত হয় না। তবে আরবের কানে শব্দটা কতদূর পৌঁছায়, তার আন্দাজ এতে মেলে: টেনে মেলে দেওয়া, উঁচু করা, বহুদূর ছড়িয়ে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Ground Made Ready to Use",
          "bn": "ব্যবহারের জন্য তৈরি মাটি"
        },
        "p": [
          {
            "en": "As-Sa'di keeps to the plain meaning and adds its purpose. Tahaha, he says, means He stretched it out and made it wide, so that creatures were then able to benefit from it in every way of benefiting. Al-Baghawi gives the bare verb, basataha, He spread it out, and al-Muyassar the noun, its spreading. None of the commentators fetched for this verse uses it to discuss the overall shape of the earth. Their interest is the earth as a place laid open and made usable for those who live on it.",
            "bn": "সা'দী সরল অর্থেই থাকেন, তবে সঙ্গে এর উদ্দেশ্যটাও বলে দেন। তাঁর মতে তাহাহা মানে তিনি একে টেনে লম্বা করেছেন, প্রশস্ত করেছেন। ফলে সৃষ্টিকুল সব রকম উপায়ে এ থেকে উপকার নিতে পেরেছে। বাগাভী দেন শুধু ক্রিয়াটি, বাসাতাহা, তিনি একে বিছিয়েছেন। মুয়াসসার দেয় বিশেষ্যটি: তার বিস্তার। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এখানে পৃথিবীর সামগ্রিক আকৃতি নিয়ে আলোচনা করেনি। তাঁদের মনোযোগ যমীনের সেই দিকে, যেখানে তা খুলে মেলে রাখা এক জায়গা, এর বাসিন্দাদের কাজে লাগার উপযোগী করে তৈরি।"
          },
          {
            "en": "Ibn Kathir links the verse to a passage he quotes on the sky just before it, 51:47 and 51:48: and the heaven We constructed with strength, and indeed We are its expander; and the earth We have spread out, and excellent is the preparer. Mujahid's gloss, dahaha, is the very verb of 79:30: and after that He spread the earth. Three passages and three verbs give a single picture, of ground laid out and made ready, and made ready not by those who live on it.",
            "bn": "ইবন কাসীর আয়াতটিকে জুড়ে দেন ঠিক আগে আকাশ প্রসঙ্গে উদ্ধৃত ৫১:৪৭ ও ৫১:৪৮ আয়াতের সঙ্গে: আকাশ আমি বানিয়েছি নিজ শক্তিতে, আর আমিই তার প্রসারণকারী; আর যমীন, তাকে আমিই বিছিয়েছি, কত সুন্দর প্রস্তুতকারী আমি! মুজাহিদের ব্যাখ্যা দাহাহা হুবহু ৭৯:৩০ আয়াতের ক্রিয়া: অতঃপর তিনি যমীনকে বিস্তীর্ণ করেছেন। তিনটি জায়গা, তিনটি ক্রিয়া, অথচ ছবি একটিই। মাটি মেলে দেওয়া হয়েছে, বসবাসের উপযোগী করা হয়েছে। আর সে কাজ এর বাসিন্দারা করেনি।"
          },
          {
            "en": "As-Sa'di's phrase is wide: every way of benefiting. Walking, building, sowing, drawing water, travelling and burying the dead all depend on ground stretched out enough to hold them. Al-Mawardi's possibility, which al-Qurtubi reports, looks at the same gift from below, to the plants, springs and treasures that come out of the earth as life for what lives upon it. Read with these, the oath is about more than extent. It points to provision laid out before anyone thought to ask for it.",
            "bn": "সা'দীর কথাটা অনেক বড় পরিসরের: সব রকম উপায়ে উপকার নেওয়া। হাঁটা, ঘর তোলা, বীজ বোনা, পানি তোলা, সফর করা, মৃতকে কবর দেওয়া, সবকিছুর জন্যই চাই এমন মাটি, যা এগুলো ধরে রাখার মতো করে মেলে দেওয়া। কুরতুবী মাওয়ারদীর যে সম্ভাবনার কথা জানান, তা একই দানকে দেখে নিচের দিক থেকে: যমীন থেকে বেরিয়ে আসা গাছপালা, ঝরনা আর গুপ্তধন, যা এর উপরের বাসিন্দাদের জীবন। এসবের আলোয় পড়লে শপথটা কেবল বিস্তারের কথা থাকে না। তা দেখিয়ে দেয় সেই রিযিক, যা কেউ চাওয়ার কথা ভাবার আগেই বিছিয়ে রাখা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sky, Ground, Then Soul",
          "bn": "আকাশ, মাটি, তারপর প্রাণ"
        },
        "p": [
          {
            "en": "The order of the oaths repays attention. The surah moves from the lights of the sky, to the sky itself and what built it, to the earth and what spread it, and then in 91:7 to a soul and what proportioned it. The sequence comes down from far overhead to the ground underfoot, and then goes inward. Whichever reading of ma a reader follows, each of these oaths holds up something made, and all of them lead to the statement the surah swears to in 91:9 and 91:10.",
            "bn": "শপথগুলোর ক্রম খেয়াল করার মতো। সূরা শুরু করে আকাশের আলো দিয়ে। তারপর আকাশ নিজে ও যা তাকে বানিয়েছে, তারপর যমীন ও যা তাকে বিছিয়েছে। এরপর ৯১:৭ আয়াতে প্রাণ ও যা তাকে সুবিন্যস্ত করেছে। ক্রমটা মাথার অনেক উপর থেকে নেমে আসে পায়ের নিচের মাটিতে, তারপর ঢুকে যায় ভেতরে। মা শব্দের যে পাঠই কেউ গ্রহণ করুন, প্রতিটি শপথ সামনে তুলে ধরে কোনো না কোনো বানানো জিনিস। আর সবগুলোই গিয়ে মেলে ৯১:৯ ও ৯১:১০ আয়াতের সেই কথায়, যার জন্য শপথ করা হয়েছে।"
          },
          {
            "en": "That statement, and the people of Thamud whose story begins at 91:11, belong to other verses and are taken up there. For this verse it is enough to see where it stands: a step before the turn inward. The ground is spread before the soul is named. As for hadith, none of the tafsirs fetched for this verse attaches a narration to it, so this article quotes none. The verse is carried here by its words, the commentators' readings of them, and the verses the commentators set beside it.",
            "bn": "সেই কথা আর ৯১:১১ থেকে শুরু হওয়া সামূদ জাতির কাহিনি অন্য আয়াতের বিষয়, সেখানেই এদের আলোচনা। এ আয়াতের বেলায় এটুকু দেখাই যথেষ্ট যে এর জায়গা কোথায়: ভেতরে মোড় নেওয়ার ঠিক এক ধাপ আগে। প্রাণের নাম আসার আগেই মাটি বিছানো হয়ে গেছে। হাদীসের কথা বললে, এ আয়াতের জন্য দেখা কোনো তাফসীরই এর সঙ্গে কোনো বর্ণনা যুক্ত করেনি। তাই এ প্রবন্ধেও কোনো হাদীস উদ্ধৃত হয়নি। এখানে আয়াতটিকে বহন করছে তার নিজের শব্দ, সেগুলোর তাফসীরকারদের পাঠ, আর তাঁরা যে আয়াতগুলো এর পাশে রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Standing on a Gift",
          "bn": "দানের উপর দাঁড়িয়ে"
        },
        "p": [
          {
            "en": "The earth is the sign in this list that people almost never look at. The sun is watched as it rises and the new moon is searched for at the start of the month, but the ground is simply walked on. The oath asks for a second look. Every reading the commentators give returns to something done for us: spread out on every side, divided, filled with what was created in it, made wide so that creatures could benefit from it in every way. None of it was our doing.",
            "bn": "এই তালিকায় যমীনই সেই নিদর্শন, যার দিকে মানুষ প্রায় কখনো তাকায় না। সূর্য ওঠার সময় আমরা তাকিয়ে দেখি, মাসের শুরুতে নতুন চাঁদ খুঁজি, অথচ মাটির উপর দিয়ে কেবল হেঁটে যাই। শপথটি বলে, আরেকবার তাকান। তাফসীরকারদের প্রতিটি পাঠ শেষ পর্যন্ত এমন কিছুর কথা বলে, যা আমাদের জন্য করা হয়েছে। চারদিকে মেলে দেওয়া, ভাগ করে দেওয়া, ভেতরে নানা সৃষ্টি রেখে দেওয়া, এমন প্রশস্ত করা যাতে সৃষ্টিকুল সব রকমে এর উপকার নিতে পারে। এর কোনোটাই আমাদের হাতের কাজ নয়।"
          },
          {
            "en": "The surah does not stop at gratitude for the ground. It moves straight on to the soul, and the order invites a connection: the One who laid out the earth is the One who shaped the soul that walks on it. A practical answer can be small. Notice the floor beneath you as given. Use the room you were given without spoiling it for the other creatures it was spread for. Then let that noticing turn inward, to the soul the next verse names, and to what you are making of it.",
            "bn": "মাটির জন্য শুকরিয়াতেই সূরা থেমে যায় না, সোজা চলে যায় প্রাণের কথায়। এই ক্রম একটা যোগসূত্রের দিকে ডাকে: যিনি যমীন বিছিয়েছেন, তিনিই গড়েছেন সেই প্রাণ, যা এর উপর হেঁটে বেড়ায়। এর বাস্তব জবাব ছোট হতে পারে। পায়ের নিচের মাটিকে দান হিসেবে খেয়াল করুন। যে জায়গা আপনাকে দেওয়া হয়েছে, তা ব্যবহার করুন এমনভাবে, যাতে অন্য যে সৃষ্টিদের জন্যও তা বিছানো হয়েছে, তাদের ক্ষতি না হয়। তারপর এই খেয়াল করাটাকে ভেতরের দিকে ফেরান, পরের আয়াত যে প্রাণের নাম নেয় তার দিকে, আর আপনি তাকে কী বানাচ্ছেন তার দিকে।"
          }
        ]
      }
    ]
  },
  "91:7": {
    "sections": [
      {
        "h": {
          "en": "The Last Oath Turns Inward",
          "bn": "শেষ শপথ ফেরে ভেতরের দিকে"
        },
        "p": [
          {
            "en": "Wa nafsin wa ma sawwaha: and by a soul and what proportioned it. These three Arabic words close the run of oaths that opened at 91:1. The sun, the moon, the day, the night, the sky and the earth have been called as witnesses, and now the oath turns to the self that lives among them. Al-Qurtubi notes that all these nouns stand in the genitive of the oath, and gives a reason for the series: Allah swore by His creation for the wonders of craftsmanship in it that point to Him.",
            "bn": "ওয়া নাফসিঁও ওয়া মা সাওয়াহা: শপথ প্রাণের, আর যা তাকে সুঠাম করেছে তার। আরবিতে তিনটি শব্দ, আর এখানেই শেষ হয় ৯১:১ থেকে শুরু হওয়া শপথের সারি। সূর্য, চাঁদ, দিন, রাত, আকাশ আর পৃথিবীকে সাক্ষী হিসেবে ডাকা হয়েছে। এবার শপথ ফেরে সেই সত্তার দিকে, যে এদের মাঝে বাস করে। কুরতুবী লক্ষ করেন, এই সব বিশেষ্যই শপথের কারণে যের-যুক্ত। সারিটির একটা কারণও তিনি দেন: আল্লাহ নিজের সৃষ্টির শপথ করেছেন, কারণ তাতে নির্মাণের এমন বিস্ময় আছে যা তাঁর দিকেই ইশারা করে।"
          },
          {
            "en": "Unlike the sky and the earth, nafs comes here without the definite article, and the commentators ask which soul is meant. The Muyassar, reading 91:1 to 91:10 as a single passage, answers: every soul, with Allah completing its creation so that it can carry out its task. The verdict these oaths reach in 91:9 and 91:10 has its own article and is not retold here. This article stays with the soul, its making, and 91:8.",
            "bn": "আকাশ আর পৃথিবীর মতো নয়, এখানে নাফস এসেছে নির্দিষ্টবাচক আল ছাড়া। তাই তাফসীরকারেরা প্রশ্ন তোলেন, কোন প্রাণের কথা? মুয়াসসার ৯১:১ থেকে ৯১:১০ পর্যন্ত এক অনুচ্ছেদ হিসেবে পড়ে। তার জবাব: প্রতিটি প্রাণ, যার সৃষ্টি আল্লাহ পূর্ণ করেছেন, যাতে সে নিজের দায়িত্ব পালন করতে পারে। এই শপথগুলো ৯১:৯ ও ৯১:১০ আয়াতে যে রায়ে পৌঁছায়, তার আলাদা প্রবন্ধ আছে, এখানে তা আবার বলা হবে না। এ লেখা থাকবে প্রাণ, তার গড়ন আর ৯১:৮ আয়াত নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Proportioner or the Proportioning",
          "bn": "গড়নদাতা, নাকি গড়ন"
        },
        "p": [
          {
            "en": "Every commentator fetched for this verse stops on the small word ma. At-Tabari reads it as Allah Himself, since it is He who proportioned the soul, created it and balanced its make: ma, usually what, has been put in the place of man, who. He then allows a second sense, in which ma turns the verb into a verbal noun: by a soul and its proportioning. The oath then falls on the soul and on the act of making it level.",
            "bn": "এ আয়াতের জন্য সংগৃহীত প্রত্যেক তাফসীরকার ছোট্ট শব্দ মা-তে এসে থামেন। তাবারী একে আল্লাহ নিজেই বলে পড়েন, কারণ তিনিই প্রাণকে সুঠাম করেছেন, সৃষ্টি করেছেন আর তার গড়নে ভারসাম্য এনেছেন। মা সাধারণত বোঝায় 'যা', কিন্তু এখানে বসেছে মান, অর্থাৎ 'যিনি', এর জায়গায়। এরপর তিনি দ্বিতীয় অর্থের সুযোগও রাখেন: মা ক্রিয়াটিকে ক্রিয়াবাচক বিশেষ্যে পরিণত করতে পারে। তখন অর্থ দাঁড়ায়, শপথ প্রাণের আর তার সুঠাম গড়নের। শপথ তখন পড়ে প্রাণ আর তাকে সমান করে গড়ার কাজটির উপর।"
          },
          {
            "en": "Al-Qurtubi gives both readings here without names, each under it is said, the verbal noun first. The names come at 91:5, wa-s-sama'i wa ma banaha, the same construction with the sky. There he gives and its building to Qatadah, a reading al-Mubarrad chose, and and the One who built it to al-Hasan and Mujahid, adding that at-Tabari chose it. Ibn Kathir, on 91:5, likewise gives the verbal noun to Qatadah and the Builder to Mujahid.",
            "bn": "কুরতুবী এখানে দুটি পাঠই দেন কোনো নাম ছাড়া, প্রতিটির আগে 'বলা হয়েছে' জুড়ে, আর ক্রিয়াবাচক বিশেষ্যের পাঠটি রাখেন আগে। নামগুলো আসে ৯১:৫ আয়াতে, ওয়াস সামায়ি ওয়া মা বানাহা, আকাশ নিয়ে হুবহু একই গঠন। সেখানে তিনি 'আর তার নির্মাণ' পাঠটি কাতাদার বলে উল্লেখ করেন, মুবাররাদও এটিই বেছে নিয়েছেন। আর 'যিনি তা নির্মাণ করেছেন' পাঠটি দেন হাসান ও মুজাহিদের নামে, সঙ্গে জানান, তাবারীর পছন্দও এটি। ইবন কাসীরও ৯১:৫ আয়াতে ক্রিয়াবাচক বিশেষ্যের পাঠ দেন কাতাদাকে, আর নির্মাতার পাঠ দেন মুজাহিদকে।"
          },
          {
            "en": "Al-Baghawi's names on 91:5 differ again: al-Kalbi and Ata for the One who built it, al-Farra and az-Zajjaj for its building, with 36:27, bima ghafara li rabbi, my Lord's forgiving of me, as their parallel. Ma'arif al-Qur'an says on 91:5 that the context most clearly suggests the verbal noun, though its translation follows Maulana Thanawi in taking ma as the One who. Ibn Kathir joins rather than chooses: the two readings are mutalazim, each entailing the other, since to swear by a soul's proportioning already points to its Proportioner.",
            "bn": "৯১:৫ আয়াতে বাগাভীর নামগুলো আবার আলাদা। 'যিনি নির্মাণ করেছেন' পাঠে কালবী ও আতা। 'তার নির্মাণ' পাঠে ফাররা ও যাজ্জাজ, আর তাঁদের সাক্ষী ৩৬:২৭, বিমা গাফারা লী রাব্বী, আমার রব আমাকে যে ক্ষমা করেছেন। মাআরিফুল কুরআন ৯১:৫ আয়াতে বলে, প্রসঙ্গ সবচেয়ে স্পষ্টভাবে ক্রিয়াবাচক বিশেষ্যের দিকেই ইঙ্গিত করে, যদিও তার অনুবাদ মাওলানা থানভীর অনুসরণে মা-কে 'যিনি' অর্থে নিয়েছে। ইবন কাসীর কোনোটি বাছেন না, দুটিকে জুড়ে দেন। তাঁর ভাষায় পাঠ দুটি মুতালাযিম, একটি অন্যটিকে অনিবার্য করে। প্রাণের সুঠাম গড়নের শপথ করলেই ইশারা যায় তার গড়নদাতার দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Soul, Levelled How",
          "bn": "কোন প্রাণ, কেমন গড়ন"
        },
        "p": [
          {
            "en": "On which soul is meant, al-Qurtubi records two views: Adam, or every soul brought into being, kull nafsin manfusa. Al-Baghawi reports Ata: Allah means all that He created of jinn and humankind. As-Sa'di frames it as two possibilities: the souls of all living creatures, which the general wording would support, or the soul of the accountable human being, given what follows in the next verses. He does not settle it, and moves straight on to why any soul deserves an oath at all.",
            "bn": "কোন প্রাণের কথা, এ নিয়ে কুরতুবী দুটি মত লেখেন: আদম (আঃ), অথবা অস্তিত্বে আসা প্রতিটি প্রাণ, কুল্লু নাফসিন মানফূসা। বাগাভী আতার কথা জানান: জিন ও মানুষের মধ্যে আল্লাহ যা কিছু সৃষ্টি করেছেন, সবই এর উদ্দেশ্য। সা'দী বিষয়টিকে দুই সম্ভাবনা হিসেবে সাজান। হতে পারে সব প্রাণীর প্রাণ, শব্দের ব্যাপকতা যার পক্ষে। আবার হতে পারে দায়িত্বপ্রাপ্ত মানুষের প্রাণ, পরের আয়াতগুলো যার দিকে ইঙ্গিত দেয়। তিনি কোনোটি চূড়ান্ত করেন না। সোজা চলে যান অন্য প্রশ্নে: কোনো প্রাণ শপথের যোগ্য হয় কেন?"
          },
          {
            "en": "The verb sawwa gathers several glosses. Al-Qurtubi gives hayya'a, He prepared it, and reports Mujahid: He made its creation level and balanced. At-Tabari pairs the same ideas. Al-Baghawi makes it bodily: He balanced its creation and made its limbs even. Ma'arif al-Qur'an defines taswiyah as proportioning, balancing and perfecting, and the Muyassar ties it to a task. Together they describe a soul not only finished but fitted for something.",
            "bn": "সাওয়া ক্রিয়াকে ঘিরে কয়েকটি ব্যাখ্যা জড়ো হয়। কুরতুবী অর্থ দেন হাইয়াআ, তিনি তাকে প্রস্তুত করেছেন, আর মুজাহিদের কথা আনেন: তিনি তার সৃষ্টিকে সমান ও সুষম করেছেন। তাবারীর ব্যাখ্যাতেও একই কথার জোড়া। বাগাভী ব্যাখ্যাটি দেহের দিকে নেন: তিনি তার সৃষ্টিতে ভারসাম্য দিয়েছেন, অঙ্গপ্রত্যঙ্গ সমান করেছেন। মাআরিফুল কুরআনের মতে তাসবিয়া মানে মাপমতো গড়া, ভারসাম্য আনা আর পূর্ণ করা, আর মুয়াসসার একে একটি দায়িত্বের সঙ্গে বাঁধে। সব মিলিয়ে ছবিটা এমন প্রাণের, যাকে শুধু বানিয়ে শেষ করা হয়নি, কোনো কাজের উপযোগী করে গড়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Without It, a Statue",
          "bn": "প্রাণ না থাকলে মূর্তি"
        },
        "p": [
          {
            "en": "As-Sa'di answers that question directly. Whichever soul is meant, he says, it is a great sign among Allah's signs, truly worthy to be sworn by. He describes it as extremely subtle and light, quick to shift and move, quick to change and to be affected, the seat of the inner movements: concern, will, intention, love and hatred. Were it not for the soul, he writes, the body would be a mere statue with no benefit in it, and the levelling of the soul in this form is one of Allah's great signs.",
            "bn": "সা'দী সেই প্রশ্নের জবাব দেন সরাসরি। যে প্রাণই উদ্দেশ্য হোক, তাঁর মতে তা আল্লাহর বড় নিদর্শনগুলোর একটি, শপথের সত্যিকার যোগ্য। তিনি প্রাণের বর্ণনা দেন এভাবে: অতি সূক্ষ্ম ও হালকা, দ্রুত এক অবস্থা থেকে আরেক অবস্থায় যায়, দ্রুত বদলায় আর প্রভাবিত হয়। ভেতরের সব নড়াচড়া তারই: দুশ্চিন্তা, ইচ্ছা, সংকল্প, ভালোবাসা আর ঘৃণা। তিনি লেখেন, প্রাণ না থাকলে দেহ হতো নিছক এক মূর্তি, যাতে কোনো উপকার নেই। আর প্রাণকে এই আকারে সুঠাম করে গড়া আল্লাহর মহান নিদর্শনগুলোর একটি।"
          },
          {
            "en": "The sky of 91:5 is seen from outside; the soul is known only from within, and even then in glimpses. Its traffic of worries, wishes and attachments runs all day without being designed or ordered by the person who has it. Set beside the sky and the earth, it is a sign that needs no journey to reach, because the faculty doing the looking is itself among the things sworn by.",
            "bn": "৯১:৫ আয়াতের আকাশ দেখা যায় বাইরে থেকে। প্রাণকে চেনা যায় কেবল ভেতর থেকে, তাও মাঝে মাঝে এক ঝলক। দুশ্চিন্তা, আকাঙ্ক্ষা আর টানের আনাগোনা সারা দিন চলে, অথচ যার প্রাণ, সে এর নকশা করেনি, সাজিয়েও দেয়নি। আকাশ আর পৃথিবীর পাশে বসানো প্রাণ তাই এমন এক নিদর্শন, যার কাছে পৌঁছাতে কোথাও যেতে হয় না। কারণ যে চোখ দিয়ে দেখা হচ্ছে, সেটাই শপথের বিষয়গুলোর একটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Set Level Upon the Fitrah",
          "bn": "ফিতরাতের উপর সোজা করে গড়া"
        },
        "p": [
          {
            "en": "Ibn Kathir reads sawwaha as more than physical make: Allah created the soul sound and upright upon the straight fitrah, and he sets beside it 30:30, the fitrah of Allah upon which He originated people. He then brings a hadith he says al-Bukhari and Muslim both recorded from Abu Hurayrah (RA). It is al-Bukhari 1385, and its wording is in the reflection on 7:172. Its gist is that every newborn is born upon the fitrah, that his parents then bring him into another religion, and that he is like the young of an animal, which is born with nothing cut away.",
            "bn": "ইবন কাসীর সাওয়াহা-কে কেবল দেহের গড়ন হিসেবে পড়েন না। তাঁর ব্যাখ্যায় আল্লাহ প্রাণকে সৃষ্টি করেছেন নিখুঁত ও সোজা করে, সঠিক ফিতরাতের উপর। পাশে রাখেন ৩০:৩০ আয়াত: আল্লাহর ফিতরাত, যার উপর তিনি মানুষকে সৃষ্টি করেছেন। তারপর আনেন একটি হাদীস, যা তাঁর ভাষ্যমতে বুখারী ও মুসলিম দুজনেই আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেছেন। হাদীসটি সহীহ বুখারীর ১৩৮৫ নম্বর, আর তার ভাষ্য আছে ৭:১৭২ আয়াতের আলোচনায়। সারকথা হলো, প্রতিটি নবজাতক ফিতরাতের উপর জন্মায়, পরে তার বাবা-মা তাকে অন্য ধর্মে নিয়ে যায়। সে যেন পশুর সেই বাচ্চার মতো, যার জন্মের সময় কোনো অঙ্গ কাটা থাকে না।"
          },
          {
            "en": "The newborn animal is whole in every part; a mutilation is something done to it afterwards. Ibn Kathir sets this beside the verse to show what proportioned means for a soul: it begins level, and what bends it comes later. He adds a report from Muslim's Sahih through 'Iyad ibn Himar on the same theme, not checked in a hadith collection here and so only mentioned. That leads into 91:8, where this soul receives its wickedness and its righteousness, in a sense the commentators dispute.",
            "bn": "সদ্যোজাত পশুর প্রতিটি অঙ্গ অক্ষত থাকে। অঙ্গহানি ঘটে পরে, কেউ ঘটায়। আয়াতের পাশে ইবন কাসীর হাদীসটি রাখেন এটা দেখাতে যে প্রাণের বেলায় সুঠাম করার অর্থ কী: শুরুতে প্রাণ থাকে সোজা, তাকে বাঁকায় যা পরে আসে। একই বিষয়ে তিনি সহীহ মুসলিম থেকে ইয়াদ ইবন হিমারের সূত্রে আরেকটি বর্ণনা আনেন। এখানে তা কোনো হাদীস-সংকলনে মেলানো হয়নি, তাই শুধু উল্লেখ করা হলো। এখান থেকেই আসে ৯১:৮, যেখানে এই প্রাণ পায় তার অসৎ পথ আর তার তাকওয়া। কোন অর্থে পায়, তা নিয়ে তাফসীরকারদের মতভেদ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Made Known, or Placed Within",
          "bn": "চিনিয়ে দেওয়া, নাকি ভেতরে রাখা"
        },
        "p": [
          {
            "en": "91:8 follows with fa: fa-alhamaha fujuraha wa taqwaha, then He inspired it with its wickedness and its righteousness. Ma'arif al-Qur'an defines ilham as casting into the heart and fujur as open transgression. At-Tabari's own gloss is that Allah made clear to the soul what it ought to do or leave, of good or evil, obedience or disobedience. He says the people of interpretation held the like, and quotes Ibn Abbas (RA): He made clear the good and the evil; and by another chain, He taught it obedience and disobedience.",
            "bn": "৯১:৮ আসে ফা দিয়ে: ফাআলহামাহা ফুজূরাহা ওয়া তাকওয়াহা, অতঃপর তিনি তাকে তার অসৎ পথ ও তার তাকওয়া ইলহাম করেছেন। মাআরিফুল কুরআনের সংজ্ঞায় ইলহাম মানে অন্তরে ঢেলে দেওয়া, আর ফুজূর মানে প্রকাশ্য সীমালঙ্ঘন। তাবারীর নিজের ব্যাখ্যা: প্রাণের কী করা উচিত আর কী ছাড়া উচিত, ভালো হোক বা মন্দ, আনুগত্য হোক বা নাফরমানি, আল্লাহ তা তার কাছে স্পষ্ট করে দিয়েছেন। তিনি বলেন, তাফসীরের আলেমরাও এমনই বলেছেন। প্রমাণে আনেন ইবন আব্বাস (রাঃ)-এর কথা: তিনি ভালো আর মন্দ স্পষ্ট করে দিয়েছেন। আরেক সূত্রে: তিনি তাকে আনুগত্য আর নাফরমানি শিখিয়েছেন।"
          },
          {
            "en": "At-Tabari adds Mujahid, 'arrafaha, He made it know; Qatadah and ad-Dahhak, He made clear; and Sufyan, He informed it. Al-Qurtubi adds al-Farra: He made known the road of good and the road of evil, as in 90:10, wa hadaynahu an-najdayn, and We guided him to the two high roads. On this line ilham is knowledge given: the soul is made aware of what wickedness is and what righteousness is, and the doing comes after.",
            "bn": "এই ধারায় তাবারী আরও আনেন মুজাহিদকে: আররাফাহা, তাকে চিনিয়ে দিয়েছেন। কাতাদা ও দাহহাক বলেন: স্পষ্ট করে দিয়েছেন। সুফিয়ান বলেন: তাকে জানিয়ে দিয়েছেন। কুরতুবী যোগ করেন ফাররার ব্যাখ্যা: ভালোর পথ আর মন্দের পথ চিনিয়ে দিয়েছেন, যেমন ৯০:১০ আয়াতে, ওয়া হাদাইনাহুন নাজদাইন, আর আমি তাকে দুটি উঁচু পথ দেখিয়েছি। এই ধারায় ইলহাম মানে জ্ঞান দান। অসৎ পথ কী আর তাকওয়া কী, প্রাণকে তা জানিয়ে দেওয়া হয়েছে। কাজটা আসে তার পরে।"
          },
          {
            "en": "At-Tabari then opens a second line with wa qala akharun, and others said: the meaning is that Allah placed that within the soul. His witness is Ibn Zayd: He set in it its wickedness and its righteousness. Al-Baghawi explains Ibn Zayd's words as Allah's granting the soul success towards taqwa and His leaving it unaided towards wickedness. He reports that az-Zajjaj chose this view, and his text adds that this shows Allah created taqwa in the believer and wickedness in the disbeliever.",
            "bn": "এরপর তাবারী দ্বিতীয় ধারা খোলেন ওয়া কালা আখারূন বলে, অর্থাৎ অন্যরা বলেছেন: আল্লাহ এগুলো প্রাণের ভেতরেই রেখে দিয়েছেন। সাক্ষী হিসেবে আনেন ইবন যায়দকে: তিনি তার ভেতরে তার অসৎ পথ ও তাকওয়া রেখেছেন। বাগাভী ইবন যায়দের কথার ব্যাখ্যা দেন এভাবে: তাকওয়ার দিকে আল্লাহ প্রাণকে তাওফীক দেন, আর অসৎ পথের দিকে তাকে সাহায্যহীন ছেড়ে দেন। তিনি জানান, যাজ্জাজ এই মতটিই বেছে নিয়েছেন। তাঁর লেখায় এরপর আছে: এ থেকে বোঝা যায়, আল্লাহ মুমিনের ভেতরে তাকওয়া আর কাফিরের ভেতরে অসৎ পথ সৃষ্টি করেছেন।"
          },
          {
            "en": "Al-Qurtubi relays two reports in the same direction. Muhammad ibn Ka'b: when Allah wills good for His servant He inspires him with good and he acts on it, and when He wills ill for him, inspires him with evil and he acts on it. Ad-Dahhak from Ibn Abbas: He inspired the believer his taqwa and the sinner his wickedness. Yet after listing these, al-Qurtubi says the meaning is close. Ibn Kathir joins the two lines: He made them clear to the soul and guided it to what was decreed for it.",
            "bn": "কুরতুবী একই দিকের আরও দুটি বর্ণনা আনেন। মুহাম্মাদ ইবন কা'ব বলেন: আল্লাহ বান্দার কল্যাণ চাইলে তার মনে ভালো ঢেলে দেন, আর সে তা করে। আর তার অকল্যাণ চাইলে মনে মন্দ ঢেলে দেন, আর সে তা করে। দাহহাক ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: তিনি মুমিনকে তার তাকওয়া আর পাপাচারীকে তার অসৎ পথ ইলহাম করেছেন। তবু এসব সাজিয়ে কুরতুবী বলেন, অর্থগুলো কাছাকাছি। ইবন কাসীর দুই ধারাকে জুড়ে দেন: তিনি প্রাণের কাছে এ দুটি স্পষ্ট করেছেন, আর তার জন্য যা নির্ধারিত, সেদিকে তাকে চালিত করেছেন।"
          },
          {
            "en": "Sa'id ibn Jubayr's words reach the tafsirs in two forms: alhamaha, He inspired it with good and evil, in Ibn Kathir, and alzamaha, He bound it to its wickedness and its righteousness, in al-Baghawi. Ma'arif al-Qur'an reads the verse as a capacity built into human make-up to tell right from wrong and to choose freely, for which a person is rewarded or punished. The sources set these readings side by side, and this article leaves them there.",
            "bn": "সাঈদ ইবন জুবায়রের কথা তাফসীরে এসেছে দুই রূপে। ইবন কাসীরে আছে আলহামাহা, তিনি তাকে ভালো ও মন্দ ইলহাম করেছেন। বাগাভীতে আছে আলযামাহা, তিনি তাকে তার অসৎ পথ ও তাকওয়ার সঙ্গে বেঁধে দিয়েছেন। মাআরিফুল কুরআন আয়াতটি পড়ে মানুষের গড়নে রাখা এক সামর্থ্য হিসেবে: ঠিক-বেঠিক চেনার আর স্বাধীনভাবে পথ বেছে নেওয়ার সামর্থ্য, যার জন্য সে পুরস্কার বা শাস্তি পাবে। উৎসগুলো এই পাঠগুলো পাশাপাশি রেখেছে, এ প্রবন্ধও সেখানেই রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Imran's Testing Question",
          "bn": "ইমরানের যাচাইয়ের প্রশ্ন"
        },
        "p": [
          {
            "en": "These two verses entered the discussion of decree through a report that at-Tabari, al-Qurtubi, Ibn Kathir and al-Baghawi all bring. In Muslim's Sahih (2650), Abu al-Aswad ad-Du'ali relates that 'Imran ibn Husayn (RA) asked him whether what people do today and toil at is something decreed for them, gone forth from a decree that came before, or something they meet from what their prophet brought them, with the proof established against them. Abu al-Aswad said it was decreed. Then, said 'Imran, would that not be an injustice?",
            "bn": "তাকদীরের আলোচনায় এ দুটি আয়াত ঢুকেছে একটি বর্ণনার মাধ্যমে, যা তাবারী, কুরতুবী, ইবন কাসীর ও বাগাভী সবাই আনেন। সহীহ মুসলিমে (২৬৫০) আবুল আসওয়াদ দুয়ালী বর্ণনা করেন, ইমরান ইবন হুসাইন (রাঃ) তাঁকে জিজ্ঞেস করলেন: মানুষ আজ যা করছে, যার পেছনে খাটছে, তা কি আগেই তাদের উপর ফয়সালা হয়ে গেছে, পূর্বনির্ধারিত তাকদীর থেকে কার্যকর হয়েছে? নাকি নবী যা নিয়ে এসেছেন আর যার দ্বারা তাদের বিরুদ্ধে প্রমাণ প্রতিষ্ঠিত হয়েছে, সেখান থেকে সামনে আসছে? আবুল আসওয়াদ বললেন, আগেই ফয়সালা হয়ে গেছে। ইমরান বললেন: তাহলে কি তা জুলুম হয়ে যায় না?"
          },
          {
            "en": "Abu al-Aswad was badly shaken and answered: everything is Allah's creation and the possession of His hand; He is not asked about what He does, while they are asked, the words of 21:23. 'Imran said: May Allah have mercy on you, I asked only to gauge your understanding. Two men of Muzaynah came to the Messenger of Allah ﷺ with this question, and he said (our translation): No, rather it is something decreed upon them and gone forth in them, and the confirmation of that is in the Book of Allah, Mighty and Majestic: wa nafsin wa ma sawwaha, fa-alhamaha fujuraha wa taqwaha.",
            "bn": "আবুল আসওয়াদ ভীষণ ঘাবড়ে গেলেন। জবাব দিলেন: সব কিছুই আল্লাহর সৃষ্টি আর তাঁর হাতের মালিকানা। তিনি যা করেন সে বিষয়ে তাঁকে জিজ্ঞেস করা হবে না, বরং তাদেরকেই জিজ্ঞেস করা হবে। এটি ২১:২৩ আয়াতের ভাষা। ইমরান বললেন: আল্লাহ আপনাকে রহম করুন, আমি শুধু আপনার বুদ্ধি যাচাই করতে চেয়েছিলাম। মুযাইনা গোত্রের দুজন লোক রাসূলুল্লাহ ﷺ-এর কাছে এসে এই একই প্রশ্ন করেছিল। তিনি বলেছিলেন (আমাদের অনুবাদ): না, বরং তা এমন বিষয়, যা তাদের উপর ফয়সালা হয়ে গেছে এবং তাদের মধ্যে কার্যকর হয়েছে। আর এর সত্যায়ন আছে মহিমান্বিত আল্লাহর কিতাবে: ওয়া নাফসিঁও ওয়া মা সাওয়াহা, ফাআলহামাহা ফুজূরাহা ওয়া তাকওয়াহা।"
          },
          {
            "en": "At-Tabari's and Ibn Kathir's chains name one man, of Muzaynah or Juhaynah, and add a further exchange; this article keeps to Muslim's wording. Al-Baghawi sets a second report here, which Muslim's Sahih (2648) records from Jabir (RA) without mention of this verse. Suraqa ibn Malik asked whether deeds lay in what the pens have dried upon and the decrees have run with, or in what lies ahead. The Prophet ﷺ said: No, rather in what the pens have dried upon and the decrees have run with. Suraqa asked: then why the deeds? He said: Act, for each is eased.",
            "bn": "তাবারী ও ইবন কাসীরের সনদে আছে একজন লোকের কথা, মুযাইনা বা জুহাইনা গোত্রের, আর সেখানে আরও এক দফা প্রশ্নোত্তর আছে। এ প্রবন্ধ মুসলিমের ভাষাই রাখছে। বাগাভী এখানে আরেকটি বর্ণনা রাখেন, যা সহীহ মুসলিমে (২৬৪৮) জাবির (রাঃ) থেকে এসেছে, তবে সেখানে এ আয়াতের উল্লেখ নেই। সুরাকা ইবন মালিক জিজ্ঞেস করলেন, আমল কি সেই বিষয়ে, যা লিখে কলম শুকিয়ে গেছে আর তাকদীর চালু হয়ে গেছে, নাকি সামনে যা আসছে তাতে? নবী ﷺ বললেন: না, বরং যা লিখে কলম শুকিয়ে গেছে আর তাকদীর চালু হয়ে গেছে, তাতে। সুরাকা বললেন: তাহলে আমল কেন? তিনি বললেন: আমল করে যাও, কারণ প্রত্যেকের জন্য সহজ করে দেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Soul Received, Then Used",
          "bn": "পাওয়া প্রাণ, তারপর তার কাজ"
        },
        "p": [
          {
            "en": "Al-Qurtubi and Ma'arif al-Qur'an relay reports, from Abu Hurayrah and Ibn Abbas (RA), that the Prophet ﷺ answered his recitation of 91:8 with a supplication. None is graded in the texts read here or confirmed in a hadith collection, so they are only mentioned. Muslim's Sahih (2722) does record a supplication of his, from Zayd ibn Arqam (RA), that uses taqwaha and zakkaha; it is not tied there to this verse, and the article on 91:9 quotes it in full.",
            "bn": "কুরতুবী ও মাআরিফুল কুরআন আবু হুরায়রা ও ইবন আব্বাস (রাঃ) থেকে কিছু বর্ণনা আনেন যে, ৯১:৮ তিলাওয়াত করে নবী ﷺ একটি দোয়া করতেন। সংগৃহীত কোনো লেখাই এসব বর্ণনার মান নির্ণয় করেনি, কোনো হাদীস-সংকলনেও তা মেলানো যায়নি। তাই এখানে কেবল উল্লেখ করা হলো। তবে সহীহ মুসলিমে (২৭২২) যায়দ ইবন আরকাম (রাঃ) থেকে নবী ﷺ-এর একটি দোয়া আছে, যাতে তাকওয়াহা ও যাক্কাহা শব্দ দুটি এসেছে। সেখানে দোয়াটি এ আয়াতের সঙ্গে যুক্ত নয়। ৯১:৯ আয়াতের প্রবন্ধে দোয়াটি পুরোটা উদ্ধৃত আছে।"
          },
          {
            "en": "Read together, 91:7 and 91:8 describe a soul received rather than self-made: levelled by its Maker, then given its wickedness and its righteousness, as knowledge on one reading and as something placed within it on another. 'Imran's report shows the question of what this means for human action being asked in the first generation. Yet the answer given to Suraqa did not end with the decree; it ended with an instruction to act. The soul proportioned with such care is still the one that must be put to work.",
            "bn": "৯১:৭ আর ৯১:৮ একসঙ্গে পড়লে ছবিটা দাঁড়ায় এমন এক প্রাণের, যা মানুষ নিজে বানায়নি, পেয়েছে। তার স্রষ্টা তাকে সুঠাম করেছেন, তারপর তাকে দিয়েছেন তার অসৎ পথ আর তার তাকওয়া। একটি পাঠে তা জ্ঞান হিসেবে, আরেক পাঠে তার ভেতরে রাখা কিছু হিসেবে। মানুষের আমলের বেলায় এর অর্থ কী, সে প্রশ্ন যে প্রথম প্রজন্মেই উঠেছিল, ইমরানের বর্ণনা তা দেখায়। তবু সুরাকাকে দেওয়া জবাব তাকদীরের কথায় থামেনি, থেমেছে আমল করার নির্দেশে। এত যত্নে সুঠাম করা এই প্রাণকেই কাজে লাগাতে হবে।"
          }
        ]
      }
    ]
  },
  "91:9": {
    "sections": [
      {
        "h": {
          "en": "Where Seven Oaths Land",
          "bn": "সাত শপথ যেখানে গিয়ে থামে"
        },
        "p": [
          {
            "en": "Surah ash-Shams swears seven times before it states anything: by the sun and its forenoon light, by the moon when it follows, by the day when it displays it, by the night when it covers it, by the sky and what built it, by the earth and what spread it, and by a soul and what proportioned it. The Muyassar folds 91:1 to 91:10 into a single paragraph and reads the last oath as Allah swearing by every soul and by His completing of its creation for the task it was made to carry out.",
            "bn": "সূরা শামস কোনো কথা বলার আগে সাতটি শপথ করে। শপথ সূর্যের ও তার পূর্বাহ্ণের আলোর, চাঁদের যখন সে সূর্যের পেছনে আসে, দিনের যখন তা সূর্যকে উজ্জ্বল করে, রাতের যখন তা ঢেকে দেয়, আকাশের ও যিনি তা গড়েছেন তাঁর, পৃথিবীর ও যিনি তা বিছিয়েছেন তাঁর, আর এক প্রাণের ও যিনি তাকে সুঠাম করেছেন তাঁর। মুয়াসসার ৯১:১ থেকে ৯১:১০ পর্যন্ত এক অনুচ্ছেদে বুঝিয়েছে। শেষ শপথটি তার পাঠে এরকম: আল্লাহ শপথ করছেন প্রতিটি প্রাণের, আর যে দায়িত্ব পালনের জন্য তাকে বানানো হয়েছে সে দায়িত্বের উপযোগী করে তার সৃষ্টি পূর্ণ করে দেওয়ার।"
          },
          {
            "en": "Then the movement outward stops. 91:8 stays with that same soul, fa-alhamaha fujuraha wa taqwaha, and inspired it with its wickedness and its righteousness, and 91:9 gives the verdict in four Arabic words: qad aflaha man zakkaha, he has succeeded who purifies it. The neighbouring article on 91:1 looks at the sun that opens the run; this article stands where the run was heading. The Muyassar's paragraph ends on two outcomes: whoever purified the soul and made it grow with good has won, and whoever hid it in sins has lost.",
            "bn": "এরপর বাইরের দিকে চলা থেমে যায়। ৯১:৮ সেই প্রাণের কাছেই থাকে: ফাআলহামাহা ফুজূরাহা ওয়া তাকওয়াহা, অতঃপর তাকে তার পাপ ও তার তাকওয়ার জ্ঞান দিয়েছেন। আর ৯১:৯ রায় দেয় চারটি আরবি শব্দে: কাদ আফলাহা মান যাক্কাহা, সে-ই সফল হয়েছে যে তাকে পবিত্র করেছে। পাশের ৯১:১ আয়াতের প্রবন্ধ দেখে সেই সূর্যকে, যা দিয়ে শপথের সারি শুরু। এ প্রবন্ধ দাঁড়ায় সারিটা যেখানে গিয়ে পৌঁছায় সেখানে। মুয়াসসারের অনুচ্ছেদ শেষ হয় দুই পরিণতিতে: যে প্রাণকে পবিত্র করেছে আর কল্যাণ দিয়ে বাড়িয়ে তুলেছে, সে জিতেছে। আর যে তাকে গুনাহের ভেতর লুকিয়ে ফেলেছে, সে হেরেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Oath Falls",
          "bn": "শপথের জবাব কোথায়"
        },
        "p": [
          {
            "en": "Most of the sources fetched for this verse treat it as the thing the oaths were sworn over. At-Tabari, after his glosses, writes: wa hadha huwa mawdi' al-qasam, and this is the place of the oath, and supports it with Qatadah's words: the oath has fallen here. Al-Baghawi opens with the same phrase. Ma'arif al-Qur'an calls 91:9 and 91:10 together the subject of the seven oaths. At-Tabari adds that he has already set out what the Arabic grammarians say about such constructions at earlier parallels, so he does not repeat it.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার বেশিরভাগ একে ধরে শপথগুলোর আসল বক্তব্য হিসেবে। তাবারী নিজের ব্যাখ্যার পর লেখেন: ওয়া হাযা হুয়া মাওদিউল কাসাম, এটাই শপথের জায়গা। সমর্থনে আনেন কাতাদার কথা: শপথ এসে পড়েছে এখানেই। বাগাভীও শুরু করেন একই কথা দিয়ে। মাআরিফুল কুরআন ৯১:৯ ও ৯১:১০ দুটিকে একসঙ্গে সাতটি শপথের বিষয়বস্তু বলে। তাবারী এটুকুও জানিয়ে দেন যে এ ধরনের বাক্যগঠন নিয়ে আরবি ব্যাকরণবিদেরা কী বলেন, তা তিনি আগের সমজাতীয় আয়াতগুলোতে বলে এসেছেন, তাই এখানে আর বলছেন না।"
          },
          {
            "en": "Al-Qurtubi does give the grammar. He calls the verse the answer to the oath, in the sense of la-qad aflaha, he has indeed succeeded, and cites az-Zajjaj: the lam was dropped because the speech had grown long, and the length stood in for it. Then he reports other views. One, introduced with it is said, makes the answer implied: by the sun and the rest, you will surely be raised. Az-Zamakhshari supplies la-yudamdimanna Allahu 'alayhim, Allah will surely bring ruin upon them, meaning the people of Makkah for denying the Messenger of Allah ﷺ, as He did to Thamud for denying Salih (AS).",
            "bn": "ব্যাকরণের আলোচনাটা কুরতুবী করেন। তাঁর মতে আয়াতটিই শপথের জবাব, অর্থ লাকাদ আফলাহা, নিশ্চয়ই সে সফল হয়েছে। তিনি যাজ্জাজের কথা আনেন: কথা দীর্ঘ হয়ে গিয়েছিল বলে লাম অক্ষরটি বাদ পড়েছে, আর দৈর্ঘ্যটাই তার জায়গা পূরণ করেছে। এরপর তিনি অন্য মতগুলো উল্লেখ করেন। 'বলা হয়' দিয়ে আনা একটি মতে জবাবটা উহ্য: সূর্য ও বাকিগুলোর শপথ, তোমাদের অবশ্যই আবার ওঠানো হবে। যামাখশারী উহ্য জবাব ধরেন লাইউদামদিমান্নাল্লাহু আলাইহিম, আল্লাহ অবশ্যই তাদের ধ্বংস নামিয়ে আনবেন। অর্থাৎ মক্কাবাসীর উপর, রাসূলুল্লাহ ﷺ-কে অস্বীকার করার কারণে, যেমন সালিহ (আঃ)-কে অস্বীকার করায় সামূদের উপর এনেছিলেন।"
          },
          {
            "en": "On az-Zamakhshari's reading, qad aflaha man zakkaha is no part of the answer: it is speech that follows on from fa-alhamaha fujuraha wa taqwaha by way of digression. A last view, again introduced with it is said, takes the passage as reordered with nothing omitted: he has succeeded who purifies it, and he has failed who buries it, by the sun and its forenoon. Al-Qurtubi leads with the first view and reports the others after it. Even the digression reading ties the verse to 91:8, so the soul stays at the centre.",
            "bn": "যামাখশারীর পাঠে কাদ আফলাহা মান যাক্কাহা জবাবের অংশই নয়। এটা ফাআলহামাহা ফুজূরাহা ওয়া তাকওয়াহা-র পিছু পিছু আসা কথা, প্রসঙ্গক্রমে বলা। শেষ মতটিও 'বলা হয়' দিয়ে আনা। এ মতে কিছুই উহ্য নেই, শুধু কথার আগপিছ বদলানো: সে-ই সফল যে তাকে পবিত্র করেছে, আর সে-ই ব্যর্থ যে তাকে চাপা দিয়েছে, শপথ সূর্যের ও তার পূর্বাহ্ণের। কুরতুবী প্রথম মতটি আগে রাখেন, বাকিগুলো পরে বর্ণনা করেন। প্রসঙ্গক্রমের পাঠেও আয়াতটি ৯১:৮-এর সঙ্গে বাঁধা, তাই প্রাণই থাকে কেন্দ্রে।"
          }
        ]
      },
      {
        "h": {
          "en": "Shown Both Roads First",
          "bn": "আগে দুই পথই দেখানো"
        },
        "p": [
          {
            "en": "The verdict presupposes the two verses before it. On 91:7 Ibn Kathir explains sawwaha as creating the soul sound and well proportioned upon the fitrah, and sets beside it 30:30, Allah's fitrah upon which He created mankind. On 91:8 he says alhamaha means that Allah showed the soul its wickedness and its taqwa, made that clear to it, and guided it to what had been ordained for it. He reports Ibn Abbas (RA): He explained the good and the evil to it, and says Mujahid, Qatadah, ad-Dahhak and ath-Thawri said the same.",
            "bn": "রায়টা দাঁড়িয়ে আছে আগের দুই আয়াতের উপর। ৯১:৭-এর সাওয়াহা শব্দের ব্যাখ্যায় ইবন কাসীর বলেন, আল্লাহ প্রাণকে সুস্থ ও সুসমঞ্জস করে ফিতরাতের উপর সৃষ্টি করেছেন। পাশে রাখেন ৩০:৩০, আল্লাহর ফিতরাত, যার উপর তিনি মানুষকে সৃষ্টি করেছেন। ৯১:৮-এর আলহামাহা সম্পর্কে তিনি বলেন, আল্লাহ প্রাণকে তার পাপ ও তার তাকওয়া দেখিয়েছেন, তার কাছে বিষয়টা স্পষ্ট করেছেন, আর তার জন্য যা নির্ধারিত তার দিকে তাকে পথ দেখিয়েছেন। তিনি ইবন আব্বাস (রাঃ)-এর কথা আনেন: তিনি তাকে ভালো ও মন্দ বুঝিয়ে দিয়েছেন। মুজাহিদ, কাতাদা, দাহহাক ও সাওরীও একই কথা বলেছেন বলে জানান।"
          },
          {
            "en": "Two further glosses in Ibn Kathir shift the image. Sa'id ibn Jubayr: He gave it inspiration to see good and evil. Ibn Zayd: He placed its wickedness and its taqwa inside it. The Muyassar keeps to the plain line: He made clear to it the path of evil and the path of good. Read this way, nothing in 91:9 comes as a surprise to the soul. The road was lit before the outcome was announced, and the verdict on purifying arrives only after the knowledge of what purifies and what defiles has already been given.",
            "bn": "ইবন কাসীরে আরও দুটি ব্যাখ্যা ছবিটা একটু ঘুরিয়ে দেয়। সাঈদ ইবন জুবাইর বলেন, ভালো ও মন্দ চেনার প্রেরণা তিনি তাকে দিয়েছেন। ইবন যায়দ বলেন, তার পাপ আর তার তাকওয়া তিনি তার ভেতরেই রেখে দিয়েছেন। মুয়াসসার থাকে সোজা কথায়: তিনি তার সামনে মন্দের পথ আর ভালোর পথ স্পষ্ট করে দিয়েছেন। এভাবে পড়লে ৯১:৯-এর কোনো কিছুই প্রাণের কাছে অচেনা নয়। পরিণতি ঘোষণার আগেই পথে আলো ফেলা হয়েছে। কী পবিত্র করে আর কী কলুষিত করে, সে জ্ঞান আগে দেওয়া হয়েছে, পবিত্রতার রায় এসেছে তার পরে।"
          },
          {
            "en": "Ibn Kathir also attaches a hadith to these two verses, which he says Ahmad and Muslim recorded. In Muslim's Sahih (2650), two men of Muzaynah ask the Prophet ﷺ whether what people do and strive for is already decreed for them, or something they meet only once their prophet's message reaches them and the proof stands against them. He answers that it has been decreed for them, and names 91:7 and 91:8 as the confirmation of it in the Book of Allah. Muslim placed it in his Sahih, and the full wording is in the reflection on 91:7.",
            "bn": "এই দুই আয়াতের সঙ্গে ইবন কাসীর একটি হাদীসও যুক্ত করেন, যা তাঁর কথায় আহমাদ ও মুসলিম বর্ণনা করেছেন। সহীহ মুসলিমে (২৬৫০) মুযাইনা গোত্রের দুজন লোক নবী ﷺ-কে জিজ্ঞেস করে: মানুষ যা করে আর যার জন্য খাটে, তা কি তাদের জন্য আগে থেকেই নির্ধারিত, নাকি নবীর বার্তা পৌঁছানোর পর তাদের বিরুদ্ধে প্রমাণ দাঁড়িয়ে গেলে তবেই তা সামনে আসে? তিনি জবাব দেন, তা তাদের জন্য আগেই নির্ধারিত। আল্লাহর কিতাবে এর সত্যায়ন হিসেবে তিনি ৯১:৭ ও ৯১:৮ আয়াতের কথা বলেন। মুসলিম এটিকে তাঁর সহীহ গ্রন্থে রেখেছেন। পুরো ভাষ্য আছে ৯১:৭ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Hand Purifies",
          "bn": "পবিত্র করে কার হাত"
        },
        "p": [
          {
            "en": "The verse does not name who does the purifying, and the sources divide. One line makes it the person purifying his own soul. Ibn Kathir gives this first: whoever purifies himself through obedience to Allah, as Qatadah said, and cleanses it of base character and vices, with the like reported from Mujahid, Ikrimah and Sa'id ibn Jubayr. At-Tabari reports Qatadah: he has succeeded who purified his soul with righteous work. As-Sa'di and the Muyassar gloss the verse this way too, and Ma'arif al-Qur'an makes it its main explanation.",
            "bn": "পবিত্র কে করে, আয়াত তা বলে না, আর এখানে তাফসীরগুলো দুই ভাগ হয়ে যায়। এক ধারায় মানুষ নিজেই নিজের প্রাণকে পবিত্র করে। ইবন কাসীর এ মতটি আগে আনেন: যে আল্লাহর আনুগত্যের মাধ্যমে নিজেকে পবিত্র করেছে, যেমন কাতাদা বলেছেন, আর হীন স্বভাব ও দোষ থেকে তাকে সাফ করেছে। একই রকম কথা মুজাহিদ, ইকরিমা ও সাঈদ ইবন জুবাইর থেকেও বর্ণিত। তাবারী কাতাদার কথা আনেন: সে-ই সফল, যে নেক আমল দিয়ে নিজের প্রাণকে পবিত্র করেছে। সা'দী ও মুয়াসসারও এভাবেই ব্যাখ্যা করে, আর মাআরিফুল কুরআনের মূল ব্যাখ্যাও এটাই।"
          },
          {
            "en": "The other line makes Allah the one who purifies the soul He wills. At-Tabari reports, through Ali ibn Abi Talhah, from Ibn Abbas (RA): he has succeeded whose soul Allah has purified, and the same words from Ibn Zayd. Ibn Kathir gives it as a second possibility, he has succeeded whose soul Allah purifies and failed whose soul Allah corrupts, reported by al-Awfi and Ali ibn Abi Talhah from Ibn Abbas. Al-Baghawi glosses: a soul that Allah purified has won and been made happy. Ma'arif al-Qur'an notes that some commentators refer the verbs of 91:9 and 91:10 to Allah.",
            "bn": "অন্য ধারায় পবিত্র করেন আল্লাহ, যে প্রাণকে তিনি চান। তাবারী আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: সে-ই সফল, আল্লাহ যার প্রাণকে পবিত্র করেছেন। ইবন যায়দ থেকেও একই কথা আনেন। ইবন কাসীর এটিকে দ্বিতীয় সম্ভাবনা হিসেবে রাখেন: সফল সে, আল্লাহ যার প্রাণ পবিত্র করেন, আর ব্যর্থ সে, আল্লাহ যার প্রাণ কলুষিত করেন। আওফী ও আলী ইবন আবী তালহা এটি ইবন আব্বাস থেকে বর্ণনা করেছেন। বাগাভীর ব্যাখ্যা: আল্লাহ যে প্রাণকে পবিত্র করেছেন, সে জিতেছে, সৌভাগ্যবান হয়েছে। মাআরিফুল কুরআন জানায়, কোনো কোনো তাফসীরকার ৯১:৯ ও ৯১:১০-এর ক্রিয়া দুটিকে আল্লাহর দিকে ফেরান।"
          },
          {
            "en": "At-Tabari's own gloss belongs with the second line: he has succeeded whose soul Allah has purified, increasing its cleansing from disbelief and sins and setting it right with righteous deeds. Yet under the words and the people of interpretation said the like, he files Qatadah's report, which names the man's own deed, beside those from Ibn Abbas and Ibn Zayd, and one from Mujahid, Sa'id ibn Jubayr and Ikrimah saying only: whoever set it right. Al-Qurtubi's closing gloss also names Allah as the purifier, through obedience. Each reading has named holders, and this article leaves the question where they leave it.",
            "bn": "তাবারীর নিজের ব্যাখ্যা দ্বিতীয় ধারার: সে-ই সফল, আল্লাহ যার প্রাণকে পবিত্র করেছেন, কুফর ও গুনাহ থেকে তাকে বারবার সাফ করেছেন, আর নেক আমল দিয়ে তাকে শুধরে দিয়েছেন। অথচ 'তাফসীরবিদেরাও এমনই বলেছেন' কথার নিচে তিনি কাতাদার বর্ণনাও রাখেন, যেখানে মানুষের নিজের আমলের কথা, ইবন আব্বাস ও ইবন যায়দের বর্ণনার পাশেই। মুজাহিদ, সাঈদ ইবন জুবাইর ও ইকরিমা থেকেও একটি বর্ণনা আনেন, যাতে শুধু এটুকু: যে তাকে শুধরে নিয়েছে। কুরতুবীর শেষ ব্যাখ্যাতেও পবিত্রকারী আল্লাহ, আনুগত্যের মাধ্যমে। দুই পাঠেরই নামধারী সমর্থক আছেন। এ প্রবন্ধ প্রশ্নটা সেখানেই রাখছে, যেখানে তাঁরা রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Cleansing That Also Grows",
          "bn": "যে সাফাই বাড়িয়েও তোলে"
        },
        "p": [
          {
            "en": "Whoever is taken as the subject, the sources describe the work in similar terms. As-Sa'di uses four verbs: he purified it from sins, cleansed it of faults, raised it through obedience to Allah, and elevated it with beneficial knowledge and righteous action. The Muyassar pairs two: tahharaha wa nammaha bi-l-khayr, he purified it and made it grow with good. Al-Baghawi has Allah setting the soul right, purifying it of sins and granting it success in obedience. Ma'arif al-Qur'an gives the root sense of tazkiyah as inner cleanliness, meaning a person who obeyed Allah and purified his inner and outer self.",
            "bn": "কর্তা যাকেই ধরা হোক, কাজটার বর্ণনা তাফসীরগুলোতে কাছাকাছি। সা'দী চারটি ক্রিয়া ব্যবহার করেন: গুনাহ থেকে তাকে পবিত্র করেছে, দোষ থেকে সাফ করেছে, আল্লাহর আনুগত্যে তাকে উপরে তুলেছে, আর উপকারী ইলম ও নেক আমলে তাকে উঁচু করেছে। মুয়াসসার জোড়া বাঁধে দুটি ক্রিয়ায়: তাহহারাহা ওয়া নাম্মাহা বিলখাইর, তাকে পবিত্র করেছে আর কল্যাণে বাড়িয়ে তুলেছে। বাগাভীর বর্ণনায় আল্লাহ প্রাণকে শুধরে দেন, গুনাহ থেকে পবিত্র করেন, আনুগত্যের তাওফীক দেন। মাআরিফুল কুরআনের মতে তাযকিয়ার মূল অর্থ ভেতরের পরিচ্ছন্নতা: যে আল্লাহর আনুগত্য করেছে এবং ভেতর ও বাহির দুটোই পবিত্র করেছে।"
          },
          {
            "en": "The word for success gets glosses of its own. Al-Qurtubi says aflaha means faza, he won; the Muyassar uses the same verb, and al-Baghawi doubles it, fazat wa sa'idat, the soul won and was made happy. Ibn Kathir, in the Arabic, sets beside the verse 87:14 and 87:15, qad aflaha man tazakka, he has succeeded who purified himself and remembered the name of his Lord and prayed; that verse has its own article. The purifying in all these glosses removes and adds at once: sins and faults go out, obedience, knowledge and good deeds come in.",
            "bn": "সফলতার শব্দটিরও আলাদা ব্যাখ্যা আছে। কুরতুবী বলেন, আফলাহা মানে ফাযা, সে জিতেছে। মুয়াসসারও একই ক্রিয়া ব্যবহার করে, আর বাগাভী দুটি ক্রিয়া জুড়ে দেন: ফাযাত ওয়া সাইদাত, প্রাণটি জিতেছে, সৌভাগ্যবান হয়েছে। আরবি তাফসীরে ইবন কাসীর আয়াতটির পাশে রাখেন ৮৭:১৪ ও ৮৭:১৫: কাদ আফলাহা মান তাযাক্কা, সফল সে, যে নিজেকে পবিত্র করেছে, তার রবের নাম স্মরণ করেছে এবং নামায পড়েছে। সে আয়াতের জন্য আলাদা প্রবন্ধ আছে। এসব ব্যাখ্যায় পবিত্র করা মানে একসঙ্গে সরানো আর যোগ করা। গুনাহ আর দোষ বেরিয়ে যায়, ঢোকে আনুগত্য, ইলম আর নেক আমল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Soul Pushed Under",
          "bn": "মাটিচাপা দেওয়া প্রাণ"
        },
        "p": [
          {
            "en": "91:10 completes the pair: wa qad khaba man dassaha, and he has failed who buries it. Ma'arif al-Qur'an derives dassa from dass, to bury in the ground, the verb of 16:59, where a father debates whether to keep his newborn daughter in humiliation or bury her in the dust. The verse, it says, means that he who made his soul sink in the swamp of sins will be deprived. The Muyassar's gloss is close: he has lost who hid his soul away in acts of disobedience.",
            "bn": "৯১:১০ জোড়াটা পূর্ণ করে: ওয়া কাদ খাবা মান দাসসাহা, আর সে-ই ব্যর্থ যে তাকে চাপা দিয়েছে। মাআরিফুল কুরআন দাসসা শব্দটিকে দাসস থেকে এনেছে, যার মানে মাটিতে পুঁতে ফেলা। ১৬:৫৯ আয়াতে এই ক্রিয়াই এসেছে, যেখানে এক বাবা ভাবছে, সদ্যজাত মেয়েকে অপমান সয়ে রেখে দেবে, নাকি মাটিতে পুঁতে ফেলবে। মাআরিফুল কুরআনের মতে আয়াতটির অর্থ: যে নিজের প্রাণকে গুনাহের জলাভূমিতে ডুবিয়ে দিয়েছে, সে বঞ্চিত হবে। মুয়াসসারের ব্যাখ্যাও কাছাকাছি: সে হেরেছে, যে নিজেকে নাফরমানির ভেতর লুকিয়ে ফেলেছে।"
          },
          {
            "en": "Ibn Kathir explains dassaha as concealing the soul: making it dull and neglecting it, keeping it from receiving guidance, until its owner commits acts of disobedience and abandons obedience to Allah. The dispute over 91:9 carries into this verse. On the reading Ibn Kathir reports from Ibn Abbas, the failure belongs to the one whose soul Allah corrupts, and Ma'arif al-Qur'an says the same of the commentators who refer both verbs to Allah. On the first reading, the two outcomes are a soul raised and a soul hidden by its own owner.",
            "bn": "ইবন কাসীর দাসসাহা-র ব্যাখ্যা দেন প্রাণকে লুকিয়ে রাখা হিসেবে: তাকে নিস্তেজ করে ফেলা, অবহেলা করা, হিদায়াত গ্রহণ করতে না দেওয়া। শেষে মালিক নিজেই নাফরমানিতে জড়ায়, আল্লাহর আনুগত্য ছেড়ে দেয়। ৯১:৯-এর মতভেদ এ আয়াতেও গড়ায়। ইবন কাসীর ইবন আব্বাস থেকে যে পাঠ বর্ণনা করেন, তাতে ব্যর্থ সে, আল্লাহ যার প্রাণকে কলুষিত করেন। যে তাফসীরকারেরা দুটি ক্রিয়াই আল্লাহর দিকে ফেরান, তাঁদের সম্পর্কে মাআরিফুল কুরআনও একই কথা বলে। প্রথম পাঠে দুই পরিণতি হলো: একটি প্রাণ উপরে উঠেছে, আরেকটিকে তার মালিক নিজেই চাপা দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verse Inside a Prayer",
          "bn": "দোয়ার ভেতরে আয়াতের শব্দ"
        },
        "p": [
          {
            "en": "In Muslim's Sahih (2722), Zayd ibn Arqam (RA) says: I say to you only what the Messenger of Allah ﷺ used to say. He used to say: O Allah, I seek refuge in You from incapacity and laziness, cowardice and miserliness, decrepitude and the punishment of the grave. O Allah, give my soul its taqwa and purify it, You are the best of those who purify it, You are its Protector and its Master. O Allah, I seek refuge in You from knowledge that does not benefit, a heart that is not humble, a soul that is not sated, and a supplication that is not answered. (our translation)",
            "bn": "সহীহ মুসলিমে (২৭২২) যায়দ ইবন আরকাম (রাঃ) বলেন: রাসূলুল্লাহ ﷺ যা বলতেন, আমি তোমাদের তা-ই বলছি। তিনি বলতেন: ‘হে আল্লাহ, আমি তোমার কাছে আশ্রয় চাই অক্ষমতা ও অলসতা থেকে, ভীরুতা ও কৃপণতা থেকে, অতি বার্ধক্য ও কবরের আযাব থেকে। হে আল্লাহ, আমার প্রাণকে তার তাকওয়া দাও এবং তাকে পবিত্র করো, তুমিই তাকে পবিত্রকারীদের মধ্যে শ্রেষ্ঠ, তুমিই তার অভিভাবক ও মনিব। হে আল্লাহ, আমি তোমার কাছে আশ্রয় চাই এমন ইলম থেকে যা উপকারে আসে না, এমন অন্তর থেকে যা বিনয়ী হয় না, এমন প্রাণ থেকে যা তৃপ্ত হয় না, আর এমন দোয়া থেকে যা কবুল হয় না।’ (আমাদের অনুবাদ)"
          },
          {
            "en": "Ibn Kathir brings this supplication through Imam Ahmad and adds that Muslim recorded it; Muslim placed it in his Sahih. Its middle line takes the words of 91:8 and 91:9, taqwaha and zakkaha, and turns them into a request, with khayru man zakkaha, the best of those who purify it, addressed to Allah. Ibn Kathir cites it after setting out both readings of the verse and does not use it to choose between them. What it gives the reader is a form of words: the one who asks Allah to purify his soul is, in that same act, doing something with it.",
            "bn": "ইবন কাসীর এ দোয়াটি ইমাম আহমাদের সূত্রে আনেন এবং জানান, মুসলিমও এটি বর্ণনা করেছেন। মুসলিম এটিকে তাঁর সহীহ গ্রন্থে রেখেছেন। দোয়ার মাঝের অংশে ৯১:৮ ও ৯১:৯-এর শব্দ দুটি, তাকওয়াহা আর যাক্কাহা, প্রার্থনা হয়ে এসেছে। খাইরু মান যাক্কাহা, তাকে পবিত্রকারীদের মধ্যে শ্রেষ্ঠ, কথাটি বলা হয়েছে আল্লাহকে সম্বোধন করে। ইবন কাসীর আয়াতের দুই পাঠ বলার পরে এটি আনেন, আর দুইয়ের মধ্যে কোনোটিকে বেছে নিতে এটি ব্যবহার করেন না। পাঠকের হাতে এটি দেয় চাওয়ার ভাষা। যে আল্লাহর কাছে নিজের প্রাণের পবিত্রতা চায়, সে ঠিক সেই চাওয়ার মধ্যেই প্রাণটিকে নিয়ে কিছু একটা করছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Thamud, the Worked Example",
          "bn": "সামূদ, চোখের সামনে উদাহরণ"
        },
        "p": [
          {
            "en": "91:11 to 91:15 follow at once: Thamud denied in their transgression, their most wretched rose up, the messenger of Allah, Salih (AS), warned them about Allah's she-camel and her drink, and they hamstrung her and were levelled. Ma'arif al-Qur'an reads this as an example of the unsuccessful group of 91:10, punished in part in this world, and points to the full story elsewhere, as in 7:73 to 7:79. The neighbouring article on 91:13 takes up the warning itself.",
            "bn": "৯১:১১ থেকে ৯১:১৫ আসে সঙ্গে সঙ্গে: সামূদ সীমালঙ্ঘন করে অস্বীকার করল, তাদের সবচেয়ে হতভাগা লোকটি উঠে দাঁড়াল, আল্লাহর রাসূল সালিহ (আঃ) আল্লাহর উটনি ও তার পানির পালা নিয়ে সতর্ক করলেন, তারা উটনির পায়ের রগ কেটে দিল, আর তাদের মাটির সঙ্গে মিশিয়ে দেওয়া হলো। মাআরিফুল কুরআন একে ৯১:১০-এর ব্যর্থ দলের উদাহরণ হিসেবে পড়ে, যাদের শাস্তির একটা অংশ দুনিয়াতেই এসেছে। পুরো কাহিনির জন্য অন্য জায়গা দেখিয়ে দেয়, যেমন ৭:৭৩ থেকে ৭:৭৯। সতর্কবাণীটি নিয়ে আলোচনা আছে পাশের ৯১:১৩ আয়াতের প্রবন্ধে।"
          },
          {
            "en": "These verses describe what they describe: one people of the past, a messenger rejected, a camel killed, and a judgement that belonged to Allah. They license nothing against any living person or community, and they give no one the right to name another person as a soul buried. The verdict of 91:9 and 91:10 is for each listener to read about one soul only, his own, the one he was shown both roads for.",
            "bn": "এ আয়াতগুলো যা বর্ণনা করে, ঠিক তা-ই বর্ণনা করে: অতীতের একটি জাতি, প্রত্যাখ্যাত একজন রাসূল, মেরে ফেলা একটি উটনি, আর এমন এক ফয়সালা যা ছিল কেবল আল্লাহর। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো কিছুর অনুমতি দেয় না। কাউকে চাপা পড়া প্রাণ বলে চিহ্নিত করার অধিকারও কাউকে দেয় না। ৯১:৯ ও ৯১:১০-এর রায় প্রত্যেক শ্রোতা পড়বেন কেবল একটি প্রাণ নিয়ে, নিজের প্রাণ, যাকে দুই পথই দেখানো হয়েছে।"
          }
        ]
      }
    ]
  },
  "91:10": {
    "sections": [
      {
        "h": {
          "en": "The Verdict's Other Half",
          "bn": "রায়ের বাকি অর্ধেক"
        },
        "p": [
          {
            "en": "Wa-qad khaba man dassaha: and he has failed who buries it. Four Arabic words answer the four of 91:9, and the two verses are built alike: qad, a verb of outcome, then man, whoever, and what he did with his soul. The reflection on 91:9 follows the seven oaths to the place where they land and sets out the pair together. This one stays with the second half, and above all with its last word, dassaha, which the Qur'an uses only here.",
            "bn": "ওয়া কাদ খাবা মান দাসসাহা: আর সে-ই ব্যর্থ, যে তাকে চাপা দিয়েছে। ৯১:৯-এর চারটি আরবি শব্দের জবাবে এখানেও চারটি শব্দ, আর দুই আয়াতের গড়ন একই রকম: কাদ, তারপর পরিণতির ক্রিয়া, তারপর মান, অর্থাৎ যে, আর শেষে নিজের আত্মার সঙ্গে সে কী করেছে। সাতটি শপথ কোথায় গিয়ে থামে, আর জোড়াটা একসঙ্গে কী বলে, তা আছে ৯১:৯ আয়াতের আলোচনায়। এ লেখা থাকছে দ্বিতীয় অর্ধেকের সঙ্গে, বিশেষ করে তার শেষ শব্দ দাসসাহা-র সঙ্গে, কুরআনে যা শুধু এখানেই এসেছে।"
          },
          {
            "en": "Khaba is a word about seeking. At-Tabari explains it here as failing in one's quest: the man did not reach the good he had sought for his own soul. Al-Qurtubi, al-Baghawi and the Muyassar use a plainer verb, khasira, to lose. The same opening, wa-qad khaba man, comes in two other verses, a link made here: 20:61, of whoever invents a lie, and 20:111, of whoever carries wrongdoing. At-Tabari's wording keeps the sad part in view. This person did want something good, and wanted it for the very soul that ended up buried.",
            "bn": "খাবা শব্দের ভেতরে আছে চাওয়ার কথা। তাবারী এখানে এর অর্থ করেন চাওয়ায় ব্যর্থ হওয়া: নিজের আত্মার জন্য যে কল্যাণ সে খুঁজেছিল, তার নাগাল পায়নি। কুরতুবী, বাগাভী ও মুয়াসসার নেন আরও সোজা একটি ক্রিয়া, খাসিরা, ক্ষতিগ্রস্ত হওয়া। ওয়া কাদ খাবা মান, এই একই শুরু আরও দুই আয়াতে আছে, মিলটা এ লেখার দেখানো: ২০:৬১-এ, যে মিথ্যা বানায় তার কথায়, আর ২০:১১১-এ, যে যুলম বয়ে আনে তার কথায়। তাবারীর কথায় দুঃখের দিকটা চোখে পড়ে। লোকটা ভালো কিছুই চেয়েছিল, আর চেয়েছিল সেই আত্মার জন্যই, যা শেষে চাপা পড়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Letter Tucked Away",
          "bn": "আড়ালে যাওয়া একটি অক্ষর"
        },
        "p": [
          {
            "en": "The word has a small history. Its older form, say at-Tabari, al-Qurtubi and al-Baghawi, is dassasaha, crowded with the letter s. One s was turned into a ya', and dassaha is what remains; al-Baghawi specifies that it was the second. At-Tabari adds that the Arabs do this often with a doubled letter, changing part of it sometimes to a ya' and sometimes to a waw, so the change is a habit of the language.",
            "bn": "শব্দটির ছোট্ট একটা ইতিহাস আছে। তাবারী, কুরতুবী ও বাগাভী বলেন, এর আগের রূপ দাসসাসাহা, যাতে সীন অক্ষরের ভিড়। একটি সীন বদলে ইয়া হয়ে গেছে, রয়ে গেছে দাসসাহা। বাগাভী নির্দিষ্ট করে বলেন, বদলেছে দ্বিতীয় সীনটি। তাবারী যোগ করেন, দ্বিত্ব অক্ষরের বেলায় আরবরা এমন প্রায়ই করে, তার একাংশ কখনো ইয়া, কখনো ওয়াও বানিয়ে নেয়। তাই বদলটা ভাষারই অভ্যাস।"
          },
          {
            "en": "The examples come from poetry and from daily talk. At-Tabari quotes the poet al-'Ajjaj, who has taqaddi for taqaddud in a line about a falcon, and the everyday tazannaytu for tazannantu, I supposed. Al-Qurtubi's example is humbler still: people say qassaytu azfari, I clipped my nails, where the older form is qassastu. A listener new to dassaha may well have met the same change already, in talk of falcons, guesses and fingernails.",
            "bn": "উদাহরণগুলো এসেছে কবিতা থেকে, আবার ঘরোয়া কথা থেকেও। তাবারী কবি আজ্জাজের একটি পঙ্‌ক্তি আনেন, যেখানে বাজপাখির কথায় তাকাদ্দুদ-এর জায়গায় এসেছে তাকাদ্দী। আনেন রোজকার কথাও: তাযান্নানতু-র জায়গায় তাযান্নাইতু, আমি ধারণা করেছি। কুরতুবীর উদাহরণ আরও সাদামাটা। লোকে বলে কাসসাইতু আযফারী, আমি নখ কেটেছি, অথচ আগের রূপ কাসসাসতু। দাসসাহা শব্দটি যে শ্রোতার কাছে নতুন, এই একই বদল হয়তো সে আগেই শুনেছে, বাজপাখি, ধারণা আর নখের কথায়।"
          },
          {
            "en": "What matters most is the noun behind the verb. Tadsis, say al-Qurtubi and al-Baghawi in the same words, is ikhfa' ash-shay', hiding a thing. So the word names no particular sin. It tells us what has become of the soul: it has been put out of sight. The reflection on 91:9 gives the related verb from Ma'arif al-Qur'an, to bury in the ground, with 16:59. There a father thinks of hiding a child in the dust; here what goes out of sight is a person's own soul.",
            "bn": "সবচেয়ে জরুরি হলো ক্রিয়াটির পেছনের বিশেষ্য। কুরতুবী ও বাগাভী হুবহু একই কথায় বলেন, তাদসীস মানে ইখফাউশ শাই, কোনো জিনিস লুকিয়ে ফেলা। শব্দটি তাই নির্দিষ্ট কোনো গুনাহের নাম নেয় না। বলে আত্মার কী দশা হয়েছে: তাকে চোখের আড়ালে সরিয়ে দেওয়া হয়েছে। এর কাছাকাছি ক্রিয়াটি, মাটিতে পুঁতে ফেলা, মাআরিফুল কুরআন থেকে ১৬:৫৯ সহ এসেছে ৯১:৯ আয়াতের আলোচনায়। সেখানে এক বাবা সন্তানকে মাটিতে লুকিয়ে ফেলার কথা ভাবে। এখানে চোখের আড়ালে যায় মানুষের নিজেরই আত্মা।"
          }
        ]
      },
      {
        "h": {
          "en": "One Word for the Damage",
          "bn": "ক্ষতির জন্য একটি করে শব্দ"
        },
        "p": [
          {
            "en": "The early reports in at-Tabari are very short. Through Khusayf, from Mujahid and Sa'id ibn Jubayr: one of them said aghwaha, misled it, and the other adallaha, led it astray. The reports differ over who said which. A second through Khusayf gives adallaha to Mujahid and aghwaha to Sa'id, while one through Ibn Abi Najih has aghwaha from Mujahid. The two words lie close together. Each report gives its verb and stops there, without naming who did it.",
            "bn": "তাবারীতে প্রথম যুগের বর্ণনাগুলো খুবই ছোট। খুসাইফের সূত্রে মুজাহিদ ও সাঈদ ইবন জুবাইর থেকে: একজন বলেছেন আগওয়াহা, তাকে বিপথে নিয়েছে, অন্যজন বলেছেন আদাল্লাহা, তাকে পথ হারিয়ে দিয়েছে। কোনটি কার কথা, তা নিয়ে বর্ণনায় ফারাক আছে। খুসাইফের আরেক বর্ণনায় আদাল্লাহা মুজাহিদের, আগওয়াহা সাঈদের। আবার ইবন আবী নাজীহের বর্ণনায় মুজাহিদের কথাই আগওয়াহা। শব্দ দুটি কাছাকাছি। প্রতিটি বর্ণনা নিজের ক্রিয়াটি বলেই থেমে যায়, কাজটা কার, তার নাম নেয় না।"
          },
          {
            "en": "Two more reports look towards the verses on either side. Qatadah says aththamaha wa afjaraha, made it sinful and made it wicked, and afjara has the same root letters as fujuraha, its wickedness, in 91:8. By the chain of Muhammad ibn Sa'd, Ibn Abbas (RA) explains the word as takdhibaha, its denial, and the next verse opens on that root: kadhdhabat, Thamud denied. Both links are observations made here; the reports give only the words.",
            "bn": "আরও দুটি বর্ণনা যেন দুপাশের আয়াতের দিকে তাকিয়ে আছে। কাতাদা বলেন, আসসামাহা ওয়া আফজারাহা, তাকে গুনাহগার করেছে, পাপাচারী বানিয়েছে। আফজারা-র মূল অক্ষর আর ৯১:৮-এর ফুজূরাহা-র, অর্থাৎ 'তার পাপাচার' কথাটির, মূল অক্ষর এক। মুহাম্মাদ ইবন সা'দের সনদে ইবন আব্বাস (রাঃ) শব্দটির ব্যাখ্যা করেন তাকযীবাহা, তার অস্বীকার। পরের আয়াত শুরুই হয় সে মূল দিয়ে: কাযযাবাত, সামূদ অস্বীকার করেছিল। দুটি মিলই এ লেখার পর্যবেক্ষণ, বর্ণনায় আছে শুধু শব্দগুলো।"
          },
          {
            "en": "Al-Qurtubi supports the gloss misled with a line of poetry he leaves unattributed. It accuses someone: you are the one who did this to 'Amr, dassayta 'Amran, and now his wives are widows with nobody to care for them. The verse warns me about my own soul. The poem adds, from outside the verse, that one person can do this to another, and that a whole household may pay for it.",
            "bn": "'বিপথে নিয়েছে' অর্থের পক্ষে কুরতুবী কবিতার একটি পঙ্‌ক্তি আনেন, কবির নাম বলেন না। পঙ্‌ক্তিটি একজনকে দোষ দিচ্ছে: তুমিই তো আমরের এই দশা করেছ, দাসসাইতা আমরান, আর এখন তার স্ত্রীরা বিধবা, দেখার কেউ নেই। আয়াত আমাকে সাবধান করে আমার নিজের আত্মা নিয়ে। আয়াতের বাইরে থেকে কবিতা যোগ করে, একজন মানুষ অন্যের সঙ্গেও এমন করতে পারে, আর তার দাম দিতে হতে পারে গোটা একটা সংসারকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Dimmed First, Then Disobedient",
          "bn": "আগে নিভে আসা, পরে নাফরমানি"
        },
        "p": [
          {
            "en": "At-Tabari's own explanation is fuller, and it has an order. The soul is made obscure and brought low, akhmalaha wa wada'a minha, by being left without help towards guidance, until its owner commits acts of disobedience and gives up obeying Allah. Ibn Kathir's Arabic says almost the same in almost the same words. In both, the sins stand at the end of the sentence, after until. As this article reads it, something had gone quiet inside before anything showed outside.",
            "bn": "তাবারীর নিজের ব্যাখ্যা আরও বিস্তারিত, আর তাতে একটা ক্রম আছে। আত্মাকে অখ্যাত আর নিচু করে ফেলা হয়, আখমালাহা ওয়া ওয়াদাআ মিনহা। হিদায়াতের পথে সে আর সাহায্য পায় না। শেষ পর্যন্ত তার মালিক নাফরমানি করে বসে, আল্লাহর আনুগত্য ছেড়ে দেয়। ইবন কাসীরের আরবি তাফসীরেও প্রায় একই শব্দে একই কথা। দুজনের বাক্যেই গুনাহ আসে সবার শেষে, 'শেষ পর্যন্ত' কথাটির পরে। এ লেখার পাঠে, বাইরে কিছু দেখা দেওয়ার আগেই ভেতরে কিছু একটা চুপ হয়ে গিয়েছিল।"
          },
          {
            "en": "Al-Baghawi brings a gloss from al-Hasan that takes the pair together. He has succeeded who purified his soul, set it right and urged it to obey Allah; he has failed who ruined it, led it astray and urged it to disobedience. Al-Baghawi adds that al-Hasan gives the act to the soul itself. The Arabic has one verb on both sides, hamalaha, he urged it. On his reading, as this article hears it, a soul can be carried towards obedience or away from it, and the small daily pushes count.",
            "bn": "বাগাভী হাসানের একটি ব্যাখ্যা আনেন, যা জোড়াটিকে একসঙ্গে ধরে। সফল সে, যে নিজের আত্মাকে পবিত্র করেছে, ঠিক করেছে, আল্লাহর আনুগত্যের দিকে চালিয়েছে। ব্যর্থ সে, যে তাকে ধ্বংস করেছে, পথ হারিয়ে দিয়েছে, নাফরমানির দিকে চালিয়েছে। বাগাভী যোগ করেন, হাসান কাজটিকে আত্মার নিজের বলেই ধরেছেন। আরবিতে দুদিকেই একই ক্রিয়া, হামালাহা, তাকে চালিয়েছে। এ লেখা তাতে যা শোনে তা হলো, হাসানের পাঠে আত্মাকে আনুগত্যের দিকেও নেওয়া যায়, উল্টো দিকেও, আর রোজকার ছোট ছোট ঠেলাগুলোও হিসাবে আসে।"
          },
          {
            "en": "Who does the burying is answered in two ways. At-Tabari names Allah, who leaves the soul without help. So do Ibn Abbas (RA) through Ali ibn Abi Talhah, Ibn Zayd, and the opening glosses of al-Qurtubi and al-Baghawi. Al-Hasan in al-Baghawi, Qatadah in al-Qurtubi, as-Sa'di and the Muyassar name the person himself. The reflection on 91:9 lays out both readings with those who hold them, and nothing is settled here. Both end on the same word, khaba.",
            "bn": "চাপা দেয় কে, তার জবাব এসেছে দুভাবে। তাবারী বলেন আল্লাহর কথা, যিনি সেই আত্মাকে সাহায্য ছাড়া ছেড়ে দেন। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) আর ইবন যায়দও আল্লাহর কথাই বলেন, কুরতুবী ও বাগাভীর শুরুর ব্যাখ্যাতেও তা-ই। আবার বাগাভীতে হাসান, কুরতুবীতে কাতাদা, আর সা'দী ও মুয়াসসার বলেন মানুষটির নিজের কথা। কে কোন পাঠের পক্ষে, তা ৯১:৯ আয়াতের আলোচনায় সাজানো আছে, এখানে কোনো ফয়সালা দেওয়া হচ্ছে না। দুই পাঠই শেষ হয় একই শব্দে: খাবা, সে ব্যর্থ।"
          }
        ]
      },
      {
        "h": {
          "en": "Fires on the High Ground",
          "bn": "উঁচু টিলায় জ্বালানো আগুন"
        },
        "p": [
          {
            "en": "Al-Qurtubi next looks back at zakkaha, whose root he gives as growth and increase: a crop is said to do it when its yield is plentiful, and a judge's tazkiyah of a witness raises the man by vouching for him and speaking well of him. Whoever does kindness and hurries to works of piety, he writes, has made his soul known and lifted it up.",
            "bn": "এরপর কুরতুবী ফিরে তাকান যাক্কাহা শব্দের দিকে। এর মূল অর্থ তিনি বলেন বৃদ্ধি ও বাড়তি। ফসলের ফলন বেশি হলে এ শব্দ বলা হয়। বিচারক সাক্ষীর তাযকিয়া করলে তার পক্ষে সাক্ষ্য দিয়ে, তার সুনাম করে তাকে উপরে তোলেন। কুরতুবী লেখেন, যে উপকার করে আর নেক কাজে এগিয়ে যায়, সে নিজের আত্মাকে পরিচিত করেছে, উপরে তুলেছে।"
          },
          {
            "en": "Then comes the picture. The generous among the Arabs used to camp on hills and raised ground, so that people in need would know the place, and at night they lit fires for travellers arriving in the dark. The mean camped in valley bends, at the edges and in low hollows, so that those who came asking would not find them. The first, al-Qurtubi says, raised their souls and purified them; the second hid their souls and buried them.",
            "bn": "তারপর আসে ছবিটা। আরবের দানশীলেরা তাঁবু ফেলতেন টিলায়, উঁচু জমিতে, যাতে অভাবী মানুষ জায়গাটা চেনে। রাতে আগুন জ্বালাতেন, অন্ধকারে এসে পড়া মুসাফিরের জন্য। আর কৃপণেরা তাঁবু ফেলত উপত্যকার বাঁকে, একপাশে, নিচু খাদে, যাতে যারা চাইতে আসে তারা খুঁজে না পায়। কুরতুবী বলেন, প্রথম দল নিজেদের আত্মাকে উপরে তুলেছে, পবিত্র করেছে। দ্বিতীয় দল নিজেদের আত্মাকে লুকিয়েছে, চাপা দিয়েছে।"
          },
          {
            "en": "The picture needs one caution, which is this article's own. In al-Qurtubi's telling the fire is lit for the guest, and the height serves whoever is hungry or lost, so it is no invitation to show off; 2:271 praises charity given openly and calls it better when it is hidden and given to the poor. The hollow deserves a second look too. The man who camped there harmed nobody that anyone could point to. He had only arranged not to be asked.",
            "bn": "ছবিটা নিয়ে একটা সাবধানতা দরকার, কথাটা এ লেখার নিজের। কুরতুবীর বর্ণনায় আগুন জ্বলে মেহমানের জন্য, আর উঁচু জায়গা কাজে লাগে ক্ষুধার্ত বা পথহারা মানুষের। তাই এ ছবি লোক দেখানোর ডাক নয়। ২:২৭১ আয়াত প্রকাশ্য দানকেও ভালো বলে, আর গোপনে গরিবের হাতে পৌঁছে দেওয়াকে বলে আরও ভালো। নিচু খাদটার দিকেও আরেকবার তাকানো যায়। সেখানে যে তাঁবু ফেলেছিল, সে কারও এমন ক্ষতি করেনি যা আঙুল দিয়ে দেখানো যায়। সে শুধু এমন ব্যবস্থা করেছিল, যাতে কেউ তার কাছে চাইতে না পারে।"
          },
          {
            "en": "Al-Qurtubi carries the image into character. The wicked person, he says, is always hidden in his place, thin in manly honour, obscure as a person, his head hung low by the sins he commits. Set beside 91:7, a link made here, the contrast is sharp: there the surah swore by a soul that had been set level, and here a soul is bent down, out of sight.",
            "bn": "কুরতুবী ছবিটাকে চরিত্রের ভেতরে নিয়ে যান। তিনি বলেন, পাপাচারী মানুষের জায়গা সব সময় আড়ালে, তার মর্যাদাবোধ ক্ষীণ, ব্যক্তিত্ব অস্পষ্ট, আর যে গুনাহ সে করে চলেছে তার ভারে মাথা নিচু। ৯১:৭-এর পাশে রাখলে তফাতটা স্পষ্ট, মিলটা এ লেখার দেখানো: সেখানে সূরা শপথ করেছিল সোজা করে গড়া এক প্রাণের, আর এখানে এক আত্মা নুয়ে আছে, চোখের আড়ালে।"
          }
        ]
      },
      {
        "h": {
          "en": "Slipped In Among the Good",
          "bn": "ভালো মানুষের ভিড়ে লুকানো"
        },
        "p": [
          {
            "en": "Al-Qurtubi closes with a reading from Ibn al-A'rabi that turns the hiding round: he has failed who slipped himself in among the company of the righteous while he is not one of them. Nothing is said here of open sin. The soul is out of sight behind good people, its real state covered by the company it keeps. Next to the earlier picture, a link made here, the low hollow has become a respected gathering, and the man in it is just as hard to find.",
            "bn": "কুরতুবী শেষ করেন ইবনুল আ'রাবীর একটি পাঠ দিয়ে, যা লুকানোর ছবিটা ঘুরিয়ে দেয়: ব্যর্থ সে, যে নেককারদের দলে নিজেকে ঢুকিয়ে দিয়েছে, অথচ সে তাঁদের একজন নয়। এখানে প্রকাশ্য গুনাহের কোনো কথা নেই। আত্মা আড়ালে আছে ভালো মানুষের পেছনে, তার আসল অবস্থা ঢাকা পড়েছে তাঁদের সঙ্গে থাকায়। আগের ছবির পাশে রাখলে, মিলটা এ লেখার দেখানো, নিচু খাদটা হয়ে গেছে সম্মানিত এক মজলিস। সেখানেও মানুষটাকে খুঁজে পাওয়া ঠিক ততটাই কঠিন।"
          },
          {
            "en": "This line is a mirror for oneself, and a mirror it must stay. Nor is it a reason to leave good company: whoever sits with the righteous hoping to become better is seeking, not hiding. 4:49 and 53:32, set beside it here, turn people away from claiming purity even for themselves, and 53:32 says Allah knows best who is mindful of Him. So nobody may use 91:10 to call a living person, or any community, a buried soul or a pretender among the righteous. The verse describes whoever buries his own soul. It hands no reader a verdict on someone else's, and licenses nothing against anyone.",
            "bn": "কথাটা নিজের জন্য আয়না, আর আয়নাই থাকতে হবে। ভালো মানুষের সঙ্গ ছেড়ে দেওয়ার কারণও এটা নয়: আরও ভালো হওয়ার আশায় যে নেককারদের পাশে বসে, সে খুঁজছে, লুকাচ্ছে না। এ লেখা পাশে রাখছে ৪:৪৯ ও ৫৩:৩২, যা মানুষকে নিজের পবিত্রতার দাবি করা থেকেও ফিরিয়ে দেয়, আর ৫৩:৩২ বলে, কে আল্লাহকে ভয় করে চলে তা তিনিই ভালো জানেন। তাই ৯১:১০ দেখিয়ে কোনো জীবিত মানুষকে বা কোনো সম্প্রদায়কে চাপা পড়া আত্মা কিংবা নেককার সেজে থাকা লোক বলার অধিকার কারও নেই। আয়াত বর্ণনা করে তাকে, যে নিজের আত্মাকে চাপা দেয়। অন্যের আত্মা নিয়ে কোনো রায় তা পাঠকের হাতে তুলে দেয় না, কারও বিরুদ্ধে কোনো কিছুর অনুমতিও দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Too Noble to Press Down",
          "bn": "চেপে রাখার মতো তুচ্ছ নয়"
        },
        "p": [
          {
            "en": "As-Sa'di's single sentence on the verse begins with the worth of what is lost. The man has hidden nafsahu al-karimah, his noble soul, which did not deserve to be pressed down and hidden. Nothing in this says the soul was cheap and so ended up underground. It was precious and was put there all the same, and that, as this article hears it, is what makes failure the right word for it.",
            "bn": "আয়াতটি নিয়ে সা'দীর একটিমাত্র বাক্য শুরু হয় যা হারিয়েছে তার দাম দিয়ে। মানুষটি লুকিয়ে ফেলেছে নাফসাহুল কারীমাহ, তার সম্মানিত আত্মাকে, যাকে দমিয়ে রাখা বা লুকিয়ে ফেলা মানায় না। আত্মাটা সস্তা ছিল বলে মাটির নিচে গেছে, এমন কথা এখানে নেই। সেটা দামি ছিল, তবু সেখানেই রাখা হয়েছে। এ লেখার চোখে এ কারণেই এর জন্য ব্যর্থতা শব্দটা এত মানানসই।"
          },
          {
            "en": "Then he lists how it is done: staining the soul with low habits, drawing near to faults, committing sins, leaving what would complete it and make it grow, and using what disfigures and buries it. Of these five, one is the sin itself. Another is only nearness, and another is an absence, the good that was never done. The examples are this article's: a soul can also go under quietly, through a good deed kept for later, an apology never made, a fault kept close by.",
            "bn": "তারপর তিনি বলেন কাজটা কীভাবে হয়: নিচু স্বভাবে আত্মাকে নোংরা করা, দোষের কাছাকাছি যাওয়া, গুনাহ করা, যা তাকে পূর্ণ করে আর বাড়ায় তা ছেড়ে দেওয়া, আর যা তাকে কুৎসিত করে ও চাপা দেয় তা কাজে লাগানো। পাঁচটির মধ্যে একটি সরাসরি গুনাহ। আরেকটি শুধু কাছে যাওয়া। আরেকটি এক শূন্যতা, যে ভালো কাজ করাই হয়নি। উদাহরণগুলো এ লেখার: আত্মা চুপচাপও চাপা পড়তে পারে, 'পরে করব' বলে রাখা ভালো কাজে, কখনো না চাওয়া ক্ষমায়, হাতের কাছে রেখে দেওয়া কোনো দোষে।"
          }
        ]
      },
      {
        "h": {
          "en": "While It Can Be Uncovered",
          "bn": "মাটি সরানোর সময় থাকতে"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a hadith that explains dassaha. What Ibn Kathir and al-Baghawi both place under this verse is the supplication Zayd ibn Arqam (RA) passed on from the Prophet ﷺ, which Muslim records (2722). It asks for refuge from failings that include laziness and miserliness, and asks Allah to give the soul its taqwa and purify it. Its full wording is in the reflection on 91:9. Set beside al-Qurtubi's picture, a link made here, it is a request to be moved out of the hollow.",
            "bn": "দাসসাহা-র ব্যাখ্যা দেয় এমন কোনো হাদীস এখানে পড়া তাফসীরগুলোর কোনোটিই যুক্ত করেনি। এ আয়াতের নিচে ইবন কাসীর ও বাগাভী দুজনেই রেখেছেন সেই দোয়া, যা যায়দ ইবন আরকাম (রাঃ) নবী ﷺ থেকে পৌঁছে দিয়েছেন আর মুসলিম বর্ণনা করেছেন (২৭২২)। তাতে আশ্রয় চাওয়া হয় এমন কিছু দুর্বলতা থেকে, যার মধ্যে অলসতা আর কৃপণতাও আছে। চাওয়া হয়, আল্লাহ যেন আত্মাকে তার তাকওয়া দেন, তাকে পবিত্র করেন। পুরো দোয়াটি আছে ৯১:৯ আয়াতের আলোচনায়। কুরতুবীর ছবির পাশে রাখলে, মিলটা এ লেখার দেখানো, এ যেন নিচু খাদ থেকে তুলে আনার আবেদন।"
          },
          {
            "en": "What follows is this article's own reading, and no commentary read here says it. The verse announces an outcome, and a person still breathing has not reached his. Whoever feels buried need not take it as a sentence already passed on him: 39:53 tells those who went to excess against their own souls not to despair of Allah's mercy. As-Sa'di's list can be walked backwards while there is time: leave the low habit, step away from the fault, turn back from the sin, take up again whatever completes the soul. With Allah's help, what was laid on by habit can be lifted off by habit.",
            "bn": "এরপরের কথাটা এ লেখার নিজের পাঠ, এখানে পড়া কোনো তাফসীরে তা নেই। আয়াত একটা পরিণতির ঘোষণা দেয়, আর যে মানুষ এখনো শ্বাস নিচ্ছে সে তার পরিণতিতে পৌঁছায়নি। যার মনে হয় সে চাপা পড়ে গেছে, সে যেন একে নিজের উপর হয়ে যাওয়া রায় ভেবে না বসে: যারা নিজেদের উপর বাড়াবাড়ি করেছে, ৩৯:৫৩ তাদের বলে আল্লাহর রহমত থেকে নিরাশ না হতে। সময় থাকতে সা'দীর তালিকা ধরে উল্টো দিকে হাঁটা যায়: নিচু অভ্যাস ছাড়া, দোষের কাছ থেকে সরে আসা, গুনাহ থেকে তওবা করা, যা আত্মাকে পূর্ণ করে তা আবার হাতে নেওয়া। যে মাটি অভ্যাসে জমেছে, আল্লাহর সাহায্যে অভ্যাসেই তা সরানো যায়।"
          },
          {
            "en": "It can start small, and nobody else needs to know. I can let one person who needs me find me today. I can go back to one good practice that lapsed. I can name to Allah, alone, the thing I have been keeping out of sight, since He has seen it all along. The generous man on the hill lit his fire for somebody else on the road. On al-Qurtubi's telling, his own soul was raised by the same act.",
            "bn": "শুরুটা ছোট হতে পারে, কারও জানারও দরকার নেই। আমাকে যার দরকার, আজ তাকে আমার নাগাল পেতে দিতে পারি। ছুটে যাওয়া একটা ভালো আমলে ফিরতে পারি। যে জিনিসটা আড়াল করে রেখেছি, একা বসে আল্লাহর কাছে তার নাম নিতে পারি। তিনি তো শুরু থেকেই তা দেখছেন। টিলার উপরের দানশীল মানুষটি আগুন জ্বালাতেন পথের অন্য কারও জন্য। কুরতুবীর বর্ণনায়, সেই একই কাজে উপরে উঠেছে তাঁর নিজের আত্মা।"
          }
        ]
      }
    ]
  },
  "91:11": {
    "sections": [
      {
        "h": {
          "en": "Three Words After the Verdict",
          "bn": "রায়ের পরে তিনটি শব্দ"
        },
        "p": [
          {
            "en": "Kadhdhabat Thamudu bi-taghwaha: Thamud denied, in their taghwa. The verse is three Arabic words long, and it comes straight after the verdict of 91:9 and 91:10, success for the one who purifies the soul and failure for the one who buries it. Ma'arif al-Qur'an, commenting on 91:9 to 91:13 together, says the surah here cites an example of the failing group, and points to the fuller telling of Thamud's story elsewhere, as in 69:4 and 69:5. The neighbouring article on 91:9 has already traced that link, so this one stays with the three words.",
            "bn": "কাযযাবাত সামূদু বিতাগওয়াহা: সামূদ অস্বীকার করেছিল, তাদের তাগওয়ায়। আরবিতে আয়াতটি মাত্র তিন শব্দের। এটি আসে ৯১:৯ ও ৯১:১০ আয়াতের রায়ের ঠিক পরে: যে আত্মাকে পবিত্র করে সে সফল, যে তাকে চাপা দেয় সে ব্যর্থ। মাআরিফুল কুরআন ৯১:৯ থেকে ৯১:১৩ একসঙ্গে আলোচনা করে বলে, সূরা এখানে ব্যর্থ দলের একটি উদাহরণ টেনেছে। সামূদের পুরো কাহিনির জন্য সে অন্য জায়গার দিকে ইঙ্গিত করে, যেমন ৬৯:৪ ও ৬৯:৫। ৯১:৯-এর প্রতিবেশী প্রবন্ধ এই যোগসূত্র আগেই দেখিয়েছে। তাই এ প্রবন্ধ থাকবে এই তিনটি শব্দের সঙ্গেই।"
          },
          {
            "en": "The verb kadhdhabat carries no stated object. Who or what did Thamud deny? Ibn Kathir supplies it in his first sentence: Thamud denied their messenger. Al-Muyassar says the same with a different noun: Thamud denied their prophet. The English translation shown with the verse adds the words in brackets for the same reason. But the third word, taghwaha, turns out to be the place where the commentators part ways, and how it is read changes what the denial was about. At-Tabari says it outright: the people of interpretation differed over this verse.",
            "bn": "কাযযাবাত ক্রিয়ার কোনো কর্ম আয়াতে বলা নেই। সামূদ কাকে বা কী অস্বীকার করেছিল? ইবন কাসীর প্রথম বাক্যেই তা পূরণ করে দেন: সামূদ তাদের রাসূলকে অস্বীকার করেছিল। মুয়াসসার একই কথা বলে অন্য শব্দে: তারা তাদের নবীকে অস্বীকার করেছিল। আয়াতের সঙ্গে দেওয়া অনুবাদও এ কারণেই বন্ধনীতে কথাটা যোগ করেছে। কিন্তু তৃতীয় শব্দ তাগওয়াহা-তে এসেই তাফসীরকারদের পথ আলাদা হয়ে যায়। আর শব্দটা কীভাবে পড়া হবে, তার উপর নির্ভর করে অস্বীকারটা আসলে কীসের ছিল। তাবারী খোলাখুলি বলেন, এ আয়াতের ব্যাখ্যায় ব্যাখ্যাকারদের মধ্যে মতভেদ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Going Past the Bound",
          "bn": "সীমা ছাড়িয়ে যাওয়া"
        },
        "p": [
          {
            "en": "The first reading takes taghwa as tughyan, transgression. Al-Qurtubi defines it as going out beyond the limit in disobedience, and attributes this to Mujahid, Qatada and others. At-Tabari's chains give the early wording. From Mujahid, through Ibn Abi Najih: its disobedience. From Ibn Zayd: their wrongdoing and their disobedience. On this reading the verse names the state Thamud were in when they denied. They had already made a practice of overstepping, and the denial grew out of that practice rather than out of any lack of a message.",
            "bn": "প্রথম ব্যাখ্যায় তাগওয়া মানে তুগইয়ান, অর্থাৎ সীমালঙ্ঘন। কুরতুবী এর সংজ্ঞা দেন: নাফরমানিতে সীমার বাইরে চলে যাওয়া। এই মত তিনি মুজাহিদ, কাতাদা ও অন্যদের বলে উল্লেখ করেন। পুরোনো যুগের শব্দগুলো পাওয়া যায় তাবারীর সনদে। ইবন আবী নাজীহের সূত্রে মুজাহিদ বলেন: তার নাফরমানি। ইবন যায়দ বলেন: তাদের জুলুম আর তাদের নাফরমানি। এ ব্যাখ্যায় আয়াতটি জানায়, অস্বীকারের সময় সামূদ কোন অবস্থায় ছিল। সীমা ডিঙানো তাদের আগেই অভ্যাসে পরিণত হয়েছিল। বার্তার অভাব থেকে নয়, সেই অভ্যাস থেকেই অস্বীকার জন্ম নিয়েছিল।"
          },
          {
            "en": "The later commentators who take this reading each add a shade. Al-Baghawi pairs tughyan with 'udwan, aggression. As-Sa'di widens it to three things: their transgression, their holding themselves above the truth, and their insolence toward the messengers of Allah. Al-Muyassar puts it as Thamud reaching the furthest point in disobedience. Ibn Kathir opens with the same idea: they denied their messenger because of the transgression and wrongdoing they were living in. Across all four, the cause of the denial lies inside Thamud themselves, in what they had become, not in anything missing from the call.",
            "bn": "পরের যুগের যাঁরা এই ব্যাখ্যা নিয়েছেন, তাঁরা প্রত্যেকে একটু করে রং যোগ করেন। বাগাভী তুগইয়ানের সঙ্গে জুড়ে দেন উদওয়ান, মানে আগ্রাসন। সাদী একে তিনটি দিকে ছড়িয়ে দেন: তাদের সীমালঙ্ঘন, সত্যের ঊর্ধ্বে নিজেদের তুলে ধরা, আর আল্লাহর রাসূলদের প্রতি ঔদ্ধত্য। মুয়াসসারের ভাষায়, নাফরমানিতে সামূদ শেষ সীমায় পৌঁছে গিয়েছিল। ইবন কাসীরও শুরু করেন একই ভাবনা দিয়ে: যে সীমালঙ্ঘন ও জুলুমের মধ্যে তারা ডুবে ছিল, তার কারণেই তারা রাসূলকে অস্বীকার করেছিল। চারজনের কাছেই অস্বীকারের কারণ সামূদের নিজেদের ভেতরে, তারা যা হয়ে উঠেছিল তাতে। দাওয়াতে কোনো ঘাটতি ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Punishment That Overwhelmed",
          "bn": "যে আজাব তাদের ছাপিয়ে গেল"
        },
        "p": [
          {
            "en": "At-Tabari reads the verse another way, and he puts this reading first, as his own. Thamud denied bi-tughyaniha, he writes, meaning their punishment, which Salih (AS) had promised them. That punishment was itself taghi: it overstepped all bounds upon them. He supports it from 69:5, fa-amma Thamudu fa-uhliku bi-t-taghiya, as for Thamud, they were destroyed by at-taghiya, the overwhelming. On this reading, what Thamud denied was the warning itself: they were told what was coming, and they called it a lie.",
            "bn": "তাবারী আয়াতটিকে অন্যভাবে পড়েন, আর নিজের মত হিসেবে এই ব্যাখ্যাই আগে রাখেন। তিনি লেখেন, সামূদ অস্বীকার করেছিল বিতুগইয়ানিহা, মানে তাদের আজাবকে, যার প্রতিশ্রুতি সালিহ (আঃ) তাদের দিয়েছিলেন। সেই আজাব নিজেই ছিল তাগী: তাদের উপর তা সব সীমা ছাড়িয়ে গিয়েছিল। এর পক্ষে তিনি আনেন ৬৯:৫ আয়াত: ফাআম্মা সামূদু ফাউহলিকূ বিত্তাগিয়াহ, সামূদকে ধ্বংস করা হয়েছিল সীমা ছাড়ানো সেই আজাবে। এ ব্যাখ্যায় সামূদ যা অস্বীকার করেছিল তা হলো সতর্কবাণীটাই। কী আসছে, তা তাদের জানানো হয়েছিল, আর তারা তাকে মিথ্যা বলে উড়িয়ে দিয়েছিল।"
          },
          {
            "en": "His evidence is a report through 'Ata' al-Khurasani from Ibn 'Abbas (RA): at-taghwa was the name of the punishment that came to them, so the verse means Thamud denied their punishment. Al-Qurtubi relays the same from Ibn 'Abbas, adding the reason for the name: the punishment was called at-taghwa because it overwhelmed them. At-Tabari gives the chain without grading it, and al-Qurtubi gives the words without a chain. What can be said is where each places the report. At-Tabari makes it his headline; al-Qurtubi lists it second, after Mujahid and Qatada.",
            "bn": "তাঁর দলিল আতা আল-খুরাসানীর সূত্রে ইবন আব্বাস (রাঃ) থেকে একটি বর্ণনা: তাগওয়া ছিল সেই আজাবের নাম, যা তাদের উপর এসেছিল। তাই আয়াতের অর্থ, সামূদ তাদের আজাবকে অস্বীকার করেছিল। কুরতুবীও ইবন আব্বাস থেকে একই কথা আনেন, সঙ্গে নামের কারণটাও: আজাবটির নাম তাগওয়া, কারণ তা তাদের উপর ছাপিয়ে পড়েছিল। তাবারী সনদ দেন, কিন্তু তার মান নিয়ে কিছু বলেন না। কুরতুবী কথাটা আনেন সনদ ছাড়াই। বলা যায় শুধু, কে বর্ণনাটিকে কোথায় রেখেছেন। তাবারীর কাছে এটাই প্রধান ব্যাখ্যা। কুরতুবী এটাকে রাখেন দ্বিতীয় স্থানে, মুজাহিদ ও কাতাদার পরে।"
          },
          {
            "en": "One detail in at-Tabari's arrangement deserves notice. Among those who agree with him he lists Qatada, whose gloss is only two words: ay at-tughyan, that is, the transgression. He then introduces Mujahid and Ibn Zayd with the words: others said, Thamud denied by their disobedience to Allah. Al-Qurtubi and Ibn Kathir, by contrast, name Qatada beside Mujahid for the first reading. The same short gloss is counted on both sides, which is a reminder of how much a single word can be asked to carry.",
            "bn": "তাবারীর সাজানোয় একটি খুঁটিনাটি লক্ষ করার মতো। যাঁরা তাঁর সঙ্গে একমত, তাঁদের তালিকায় তিনি রাখেন কাতাদাকে। কাতাদার ব্যাখ্যা মাত্র দুই শব্দের: আই আত্তুগইয়ান, মানে সীমালঙ্ঘন। এরপর মুজাহিদ ও ইবন যায়দকে তিনি পরিচয় করান এই বলে: অন্যরা বলেছেন, সামূদ আল্লাহর নাফরমানি করে অস্বীকার করেছিল। অথচ কুরতুবী ও ইবন কাসীর প্রথম ব্যাখ্যার পক্ষে কাতাদার নাম নেন মুজাহিদের পাশেই। একই ছোট্ট ব্যাখ্যা দুই পক্ষেই গোনা হয়েছে। একটিমাত্র শব্দের উপর কতটা ভার চাপানো যায়, এ তারই এক নমুনা।"
          }
        ]
      },
      {
        "h": {
          "en": "All of Them Together",
          "bn": "সবাই মিলে একজোট"
        },
        "p": [
          {
            "en": "A third reading is short and stands apart. Muhammad ibn Ka'b al-Qurazi said bi-taghwaha means bi-ajma'iha: all of it, the whole of Thamud. At-Tabari records it through two chains, both by way of 'Umara ibn Ghaziyya and Muhammad ibn Rifa'a, and introduces it as: others said, rather the meaning is all of them. Al-Qurtubi and Ibn Kathir both mention it. On this reading the word tells us not why Thamud denied, nor what they denied, but how many of them did: the denial was the whole people's.",
            "bn": "তৃতীয় ব্যাখ্যাটি ছোট, আর আলাদা ধাঁচের। মুহাম্মাদ ইবন কা'ব আল-কুরাযী বলেছেন, বিতাগওয়াহা মানে বিআজমাইহা: পুরোটা মিলে, গোটা সামূদ জাতি। তাবারী এটি এনেছেন দুটি সনদে, দুটিই উমারা ইবন গাযিয়্যা ও মুহাম্মাদ ইবন রিফাআর পথ ধরে। শুরুতে তিনি বলেন: অন্যরা বলেছেন, বরং এর অর্থ তাদের সবাই। কুরতুবী ও ইবন কাসীরও মতটি উল্লেখ করেন। এ ব্যাখ্যায় শব্দটি জানায় না সামূদ কেন অস্বীকার করল বা কী অস্বীকার করল। জানায়, কতজন করল: অস্বীকারটা ছিল গোটা জাতির।"
          },
          {
            "en": "Ibn Kathir weighs it directly. After quoting Muhammad ibn Ka'b, he writes: the first is more fitting, and it is what Mujahid, Qatada and others said. His preference is for transgression over all of them. He does not take up Ibn 'Abbas's report about a punishment named taghwa at all. So the two great commentators lead with different readings, at-Tabari with the punishment and Ibn Kathir with the transgression, and neither engages the other's choice head on. This article does not settle between them; the three readings are laid out as they stand.",
            "bn": "ইবন কাসীর মতটিকে সরাসরি মেপে দেখেন। মুহাম্মাদ ইবন কা'বের কথা উদ্ধৃত করার পর তিনি লেখেন: প্রথম মতটিই বেশি উপযুক্ত, আর এটাই মুজাহিদ, কাতাদা ও অন্যদের কথা। অর্থাৎ 'সবাই মিলে'-র চেয়ে তিনি সীমালঙ্ঘনকেই অগ্রাধিকার দেন। তাগওয়া নামের আজাব নিয়ে ইবন আব্বাসের বর্ণনাটি তিনি আলোচনাতেই আনেন না। ফলে দুই বড় তাফসীরকার দুই ভিন্ন ব্যাখ্যাকে সামনে রাখেন: তাবারী আজাবকে, ইবন কাসীর সীমালঙ্ঘনকে। কেউই অন্যজনের পছন্দের সঙ্গে সরাসরি তর্কে নামেন না। এ প্রবন্ধ তাঁদের মধ্যে ফয়সালা করছে না। তিনটি ব্যাখ্যা যেমন আছে, তেমনই রাখা হলো।"
          },
          {
            "en": "Laid side by side, the three readings change what the short verse reports. On the first, Thamud denied their messenger, and their transgression is the cause. On at-Tabari's, they denied the punishment Salih (AS) warned them of, and taghwa is the name of that punishment. On Muhammad ibn Ka'b's, the word tells us that they denied as one body. The Arabic carries all three without strain, which is why the commentators could hold them at once. Each also opens a different question for the reader to put to himself.",
            "bn": "তিনটি ব্যাখ্যা পাশাপাশি রাখলে ছোট্ট আয়াতটির খবরই বদলে যায়। প্রথমটিতে সামূদ তাদের রাসূলকে অস্বীকার করেছিল, আর কারণ ছিল তাদের সীমালঙ্ঘন। তাবারীর ব্যাখ্যায় তারা অস্বীকার করেছিল সেই আজাবকে, যার ব্যাপারে সালিহ (আঃ) তাদের সতর্ক করেছিলেন। তাগওয়া সেখানে ওই আজাবেরই নাম। মুহাম্মাদ ইবন কা'বের ব্যাখ্যায় শব্দটি জানায়, তারা অস্বীকার করেছিল একজোট হয়ে। আরবি শব্দটি টানাটানি ছাড়াই তিনটি অর্থই বহন করতে পারে। তাই তাফসীরকারেরা তিনটিকে একসঙ্গে উল্লেখ করতে পেরেছেন। প্রতিটি ব্যাখ্যা পাঠকের সামনে নিজেকে করার মতো আলাদা একটি প্রশ্নও খুলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Small Ba' Carries",
          "bn": "ছোট্ট বা অক্ষরের ভার"
        },
        "p": [
          {
            "en": "On the reading most of the commentators adopt, the little preposition bi- at the front of taghwaha does the main work. Al-Baghawi spells it out: transgression carried them to denial. As-Sa'di opens with bi-sababi, because of. In both, transgression is not a description added beside the denial; it is the force that pushed Thamud into it. On this reading, the order matters. They did not first weigh Salih's (AS) message, find it wanting, and then turn rebellious. The rebellion came first, and the denial was where it led.",
            "bn": "বেশির ভাগ তাফসীরকার যে ব্যাখ্যা নিয়েছেন, তাতে তাগওয়াহা-র শুরুর ছোট্ট অব্যয় 'বি' আসল কাজটা করে। বাগাভী খুলে বলেন: সীমালঙ্ঘনই তাদের অস্বীকারের দিকে ঠেলে নিয়ে গিয়েছিল। সাদী শুরু করেন 'বিসাবাবি' দিয়ে, মানে কারণে। দুজনের কাছেই সীমালঙ্ঘন অস্বীকারের পাশে বসানো কোনো বিশেষণ নয়। এটাই সেই শক্তি, যা সামূদকে অস্বীকারের মধ্যে ঠেলে দিয়েছিল। এ ব্যাখ্যায় ক্রমটা গুরুত্বপূর্ণ। তারা আগে সালিহ (আঃ)-এর বার্তা যাচাই করে ত্রুটি খুঁজে পেয়ে তারপর বিদ্রোহী হয়নি। বিদ্রোহ এসেছিল আগে, আর অস্বীকার ছিল তার গন্তব্য।"
          },
          {
            "en": "Ibn Kathir adds a further step. Their transgression, he says, left behind in their hearts a denial of the guidance and certainty that their messenger had brought them. The Arabic verb a'qabahum suggests something that follows on as a consequence. Read beside 91:10, where failure belongs to whoever buries his soul, the picture is consistent: a soul pushed down under its own wrongdoing loses the ability to take in what would lift it. The message was guidance and certainty; what failed was the place where it had to land.",
            "bn": "ইবন কাসীর আরও এক ধাপ যোগ করেন। তাঁর ভাষায়, এই সীমালঙ্ঘনের পরিণামে তাদের অন্তরে জন্ম নিল অস্বীকার, সেই হিদায়াত ও ইয়াকীনের প্রতি, যা তাদের রাসূল নিয়ে এসেছিলেন। আরবি ক্রিয়া আকাবাহুম এমন কিছু বোঝায়, যা পরিণাম হিসেবে পেছনে পেছনে আসে। ৯১:১০ আয়াতের পাশে রেখে পড়লে ছবিটা মিলে যায়। সেখানে ব্যর্থতা তার, যে নিজের আত্মাকে চাপা দেয়। নিজের অন্যায়ের নিচে চাপা পড়া আত্মা আর সেই জিনিস গ্রহণ করতে পারে না, যা তাকে টেনে তুলত। বার্তায় ছিল হিদায়াত আর ইয়াকীন। ব্যর্থ হয়েছিল সেই জমিন, যেখানে বার্তাটার পৌঁছানোর কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Shaped to the Rhyme",
          "bn": "ছন্দের মাপে গড়া শব্দ"
        },
        "p": [
          {
            "en": "Why taghwa and not the commoner tughyan? Every verse of the surah so far has closed on the same long vowel and the suffix -ha: duhaha, talaha, jallaha, and on to dassaha. At-Tabari and al-Qurtubi both report, under the words it was said, that taghwa is a verbal noun given this form so that it matches the verse-endings. At-Tabari offers a parallel from elsewhere in the Qur'an, wa akhiru da'wahum in 10:10, where da'wa stands for du'a', their supplication. On this account the meaning is ordinary transgression, and the shape is the surah's.",
            "bn": "সাধারণ শব্দ তুগইয়ান না এসে তাগওয়া কেন? সূরার এ পর্যন্ত প্রতিটি আয়াত শেষ হয়েছে একই দীর্ঘ স্বর আর 'হা' প্রত্যয়ে: দুহাহা, তালাহা, জাল্লাহা, এভাবে দাসসাহা পর্যন্ত। তাবারী ও কুরতুবী দুজনেই 'বলা হয়েছে' কথাটি দিয়ে একটি মত উল্লেখ করেন। মতটি হলো, তাগওয়া একটি ক্রিয়াবাচক বিশেষ্য, যাকে এই রূপ দেওয়া হয়েছে আয়াতের শেষাংশগুলোর সঙ্গে মেলানোর জন্য। তাবারী কুরআনের অন্য জায়গা থেকে একটি তুলনা দেন: ১০:১০ আয়াতে ওয়া আখিরু দা'ওয়াহুম, যেখানে দা'ওয়া মানে দুআ। এ ব্যাখ্যায় অর্থটা সাধারণ সীমালঙ্ঘনই, রূপটা সূরার।"
          },
          {
            "en": "Al-Qurtubi adds two more points of grammar and reading, again without choosing. Some held that the original was taghya, and that in nouns of this pattern built on the letter ya', the ya' is turned into a waw to keep the noun distinct from the adjective. As for recitation, the general reading has fatha on the ta', taghwa; al-Hasan, al-Jahdari and Hammad ibn Salama read tughwa, with damma, as a verbal noun like ruj'a and husna. Al-Qurtubi closes by noting a view that the two are simply two dialect forms.",
            "bn": "কুরতুবী ব্যাকরণ ও কিরাআত নিয়ে আরও দুটি কথা যোগ করেন, এবারও কোনো পক্ষ না নিয়ে। কারও মতে মূল শব্দ ছিল তাগইয়া। এই ওযনের যেসব বিশেষ্যের মূলে 'ইয়া' অক্ষর থাকে, সেখানে বিশেষ্যকে বিশেষণ থেকে আলাদা রাখতে 'ইয়া' বদলে 'ওয়াও' করা হয়। আর তিলাওয়াতের দিক থেকে, সাধারণ কিরাআতে 'তা' অক্ষরে যবর: তাগওয়া। হাসান, জাহদারী ও হাম্মাদ ইবন সালামা পড়েছেন পেশ দিয়ে, তুগওয়া, রুজআ ও হুসনার মতো ক্রিয়াবাচক বিশেষ্য হিসেবে। শেষে কুরতুবী একটি মত উল্লেখ করেন: এ দুটি আসলে একই শব্দের দুটি আঞ্চলিক রূপ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sermon Belongs Next Door",
          "bn": "খুতবাটি পরের আয়াতের"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to 91:11 itself. The one narration Ibn Kathir brings in this passage belongs to the next verse. He relays, from 'Abd Allah ibn Zam'a (RA), a sermon in which the Prophet ﷺ recited 91:12 and spoke of the man who went forth against the she-camel, and he names its sources as Ahmad, al-Bukhari, Muslim, at-Tirmidhi and an-Nasa'i. It appears in Sahih al-Bukhari as number 4942, where the Prophet ﷺ recites 91:12, and it is left for that verse. Ibn Kathir also names the man Qudar ibn Salif, a name that comes from him and not from the hadith.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই ৯১:১১ আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেয়নি। এই অংশে ইবন কাসীর যে একটিমাত্র বর্ণনা আনেন, তা পরের আয়াতের। আবদুল্লাহ ইবন যাম'আ (রাঃ) থেকে তিনি একটি খুতবার কথা আনেন, যেখানে নবী ﷺ ৯১:১২ আয়াত তিলাওয়াত করে উটনির বিরুদ্ধে বেরিয়ে পড়া লোকটির কথা বলেছিলেন। এর উৎস হিসেবে তিনি আহমাদ, বুখারী, মুসলিম, তিরমিযী ও নাসাঈর নাম দেন। সহীহ বুখারীতে এটি আছে ৪৯৪২ নম্বরে, যেখানে নবী ﷺ ৯১:১২ আয়াত তিলাওয়াত করছেন। তাই হাদীসটি সেই আয়াতের জন্য রেখে দেওয়া হলো। ইবন কাসীর লোকটির নামও বলেন, কুদার ইবন সালিফ। নামটি তাঁর দেওয়া, হাদীসে নেই।"
          },
          {
            "en": "This verse describes what it describes: one people of the past who denied a messenger of Allah, and a judgement that belonged to Allah alone. It licenses nothing against any living person or community, and it gives no one the right to name another people as today's Thamud. Nor does it reflect on Salih (AS), who delivered the message in full; the failure the verse names is Thamud's own, and at-Tabari's reading even has them denying a warning he had given them. The only soul the surah asks each listener to examine is his own.",
            "bn": "আয়াতটি যা বলে, শুধু তা-ই বলে: অতীতের একটি জাতি আল্লাহর এক রাসূলকে অস্বীকার করেছিল, আর বিচারটা ছিল একমাত্র আল্লাহর। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের কোনো জাতিকে সামূদ বলে দাগিয়ে দেওয়ার অধিকারও কাউকে দেয় না। সালিহ (আঃ)-এর ব্যাপারেও এতে কোনো কথা নেই। তিনি বার্তা পুরোপুরি পৌঁছে দিয়েছিলেন। আয়াত যে ব্যর্থতার কথা বলে, তা সামূদের নিজের। তাবারীর ব্যাখ্যায় তো তারা এমন এক সতর্কবাণীকেই অস্বীকার করেছিল, যা তিনি তাদের দিয়েছিলেন। সূরা প্রত্যেক শ্রোতাকে একটি আত্মাই পরীক্ষা করতে বলে, তার নিজেরটা।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Denial, the Drift",
          "bn": "অস্বীকারের আগে ধীরে সরে যাওয়া"
        },
        "p": [
          {
            "en": "On the two readings that most occupy the commentators, the verse sets denial beside taghwa, and taghwa is about bounds. On the first reading the bounds were crossed in conduct before they were rejected in belief. On at-Tabari's reading, the punishment they had refused to believe in came and overstepped every bound upon them. Either way, a limit stands at the centre. For a listener today the question the verse leaves is a modest one: which limits do I keep loosely now, and what would it take for that looseness to become an argument against the reminder?",
            "bn": "তাফসীরকারেরা যে দুটি ব্যাখ্যা নিয়ে সবচেয়ে বেশি কথা বলেছেন, দুটিতেই আয়াত অস্বীকারকে রাখে তাগওয়ার পাশে, আর তাগওয়া মানেই সীমার প্রশ্ন। প্রথম ব্যাখ্যায় বিশ্বাসে প্রত্যাখ্যানের আগে আচরণে সীমা ডিঙানো হয়েছিল। তাবারীর ব্যাখ্যায়, যে আজাবকে তারা বিশ্বাসই করেনি, সেটাই এসে তাদের উপর সব সীমা ছাড়িয়ে গিয়েছিল। দুই পথেই কেন্দ্রে দাঁড়িয়ে আছে একটি সীমা। আজকের শ্রোতার জন্য আয়াত একটি সাদামাটা প্রশ্ন রেখে যায়। কোন সীমাগুলো আমি এখন ঢিলেঢালাভাবে মানছি? আর সেই ঢিলেমি কতদূর গেলে উপদেশের বিরুদ্ধেই যুক্তি হয়ে দাঁড়াবে?"
          },
          {
            "en": "The surah has just named the two roads in 91:9 and 91:10, and here it shows what the second road looked like in a whole people, in three words. The remedy it pointed to was tazkiya, purifying the soul, and the commentators' own glosses suggest where that work begins: with disobedience, wrongdoing and the habit of holding oneself above the truth. To keep small limits faithfully is to keep the heart able to hear. That is the lesson a listener can take from Thamud without judging anyone but himself.",
            "bn": "৯১:৯ ও ৯১:১০ আয়াতে সূরা এইমাত্র দুটি পথের কথা বলেছে। আর এখানে তিনটি শব্দে দেখিয়ে দিল, দ্বিতীয় পথটা গোটা একটি জাতির জীবনে কেমন চেহারা নিয়েছিল। সূরা যে প্রতিকারের দিকে ইঙ্গিত করেছিল, তা তাযকিয়া, আত্মাকে পবিত্র করা। কাজটা কোথা থেকে শুরু, তাফসীরকারদের নিজেদের ব্যাখ্যাই তা দেখিয়ে দেয়: নাফরমানি, জুলুম আর সত্যের ঊর্ধ্বে নিজেকে তুলে ধরার অভ্যাস থেকে। ছোট ছোট সীমা যত্নে মেনে চলা মানে অন্তরকে শোনার উপযোগী রাখা। নিজেকে ছাড়া আর কাউকে বিচার না করে সামূদের কাছ থেকে শ্রোতা এই শিক্ষাটুকুই নিতে পারে।"
          }
        ]
      }
    ]
  },
  "91:13": {
    "sections": [
      {
        "h": {
          "en": "The Messenger's Whole Message",
          "bn": "রাসূলের পুরো বার্তা"
        },
        "p": [
          {
            "en": "Fa-qala lahum rasulu Allahi naqata Allahi wa-suqyaha: so the messenger of Allah said to them, the she-camel of Allah, and her drink. The verse has 7 Arabic words. Fa-qala is so he said; lahum is to them; rasulu Allahi is the messenger of Allah. Then his whole message follows: naqata Allahi, the she-camel of Allah, and wa-suqyaha, and her drink. The name Allah appears twice in this short verse: with the speaker, and with the animal he speaks about.",
            "bn": "ফাকালা লাহুম রাসূলুল্লাহি নাকাতাল্লাহি ওয়া সুকইয়াহা: তখন আল্লাহর রাসূল তাদের বললেন, আল্লাহর উটনি, আর তার পানি পান। আয়াতে আরবি শব্দ ৭টি। ফাকালা মানে তখন তিনি বললেন। লাহুম মানে তাদের। রাসূলুল্লাহি মানে আল্লাহর রাসূল। এরপর তাঁর গোটা বার্তা: নাকাতাল্লাহি, আল্লাহর উটনি, আর ওয়া সুকইয়াহা, এবং তার পানি পান। এত ছোট আয়াতে আল্লাহর নাম এসেছে দুবার। যিনি কথা বলছেন তাঁর সঙ্গে, আর যে প্রাণীর কথা বলা হচ্ছে তার সঙ্গে।"
          },
          {
            "en": "The verse sits inside a short telling. Before it, 91:11 says that Thamud denied out of their transgression, and 91:12 says: when the most wretched of them rose up. After it, 91:14 and 91:15 tell how they answered and what followed. This article stays with the words of 91:13 and names those verses only as its frame. The Muyassar, whose comment covers 91:12 to 91:15 together, places the warning at the moment the most wretched of the tribe rose up to hamstring the she-camel.",
            "bn": "আয়াতটা একটা ছোট বৃত্তান্তের ভেতরে বসানো। আগে ৯১:১১ বলে, সামূদ সীমালঙ্ঘনের কারণে অস্বীকার করেছিল। আর ৯১:১২ বলে, যখন তাদের সবচেয়ে হতভাগা লোকটি উঠে দাঁড়াল। পরে ৯১:১৪ ও ৯১:১৫ জানায় তারা কী জবাব দিল আর তারপর কী ঘটল। এই লেখা ৯১:১৩ আয়াতের শব্দগুলোর সঙ্গেই থাকবে, আশপাশের আয়াতগুলোকে শুধু কাঠামো হিসেবে উল্লেখ করবে। মুয়াসসার ৯১:১২ থেকে ৯১:১৫ পর্যন্ত একসঙ্গে ব্যাখ্যা করে। তার বর্ণনায় সতর্কবাণীটা আসে ঠিক তখন, যখন গোত্রের সবচেয়ে হতভাগা লোকটি উটনির পায়ের রগ কাটতে উঠে দাঁড়িয়েছে।"
          },
          {
            "en": "The verse gives the speaker a title rather than a name, and every commentary consulted for it supplies the name. At-Tabari writes that by this Allah means Salih, the messenger of Allah; Ibn Kathir, al-Qurtubi, al-Baghawi, as-Sa'di and the Muyassar all say the same, Salih (AS). The abridged English Ibn Kathir also says the phrase refers to Salih. As-Sa'di adds one word about the manner of his speaking: he said it muhadhdhiran, as a warning. That word leads straight into the grammar of the rest of the verse.",
            "bn": "আয়াত বক্তার নাম বলে না, দেয় তাঁর উপাধি। এ আয়াতের জন্য যত তাফসীর আনা হয়েছে, প্রত্যেকটি নামটা জানিয়ে দেয়। তাবারী লেখেন, এখানে আল্লাহ বুঝিয়েছেন আল্লাহর রাসূল সালিহকে। ইবন কাসীর, কুরতুবী, বাগাভী, সাদী আর মুয়াসসারও একই কথা বলেন: তিনি সালিহ (আঃ)। সংক্ষিপ্ত ইংরেজি ইবন কাসীরও বলে, কথাটা সালিহের দিকেই ইঙ্গিত করে। সাদী তাঁর বলার ধরন নিয়ে একটি শব্দ যোগ করেন: তিনি বলেছিলেন মুহাযযিরান, অর্থাৎ সাবধান করে। এই শব্দটাই আমাদের নিয়ে যায় আয়াতের বাকি অংশের ব্যাকরণে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name Spoken as a Warning",
          "bn": "সতর্কবাণী হয়ে আসা একটি নাম"
        },
        "p": [
          {
            "en": "Naqata stands in the accusative, with no verb beside it to explain why. Al-Qurtubi names the construction: it is in the accusative of warning, at-tahdhir, as when one says al-asad al-asad, the lion, the lion, or as-sabiyy as-sabiyy, the child, the child, or al-hidhar al-hidhar, caution, caution. The bare noun, repeated or alone, carries the alarm by itself. Al-Qurtubi then supplies the sense: beware the she-camel of Allah, meaning beware of hamstringing her. At-Tabari spells out the same implied verb: ihdharu, beware the she-camel of Allah and her drink.",
            "bn": "নাকাতা শব্দটা মানসূব, পাশে এমন কোনো ক্রিয়া নেই যা কারণটা বলে দেয়। কুরতুবী গঠনটার নাম বলেন: এ হলো সতর্ক করার মানসূব, তাহযীর। যেমন কেউ বলে আল-আসাদ আল-আসাদ, সিংহ, সিংহ! কিংবা আস-সাবিয়্যা আস-সাবিয়্যা, বাচ্চাটা, বাচ্চাটা! কিংবা আল-হিযার আল-হিযার, সাবধান, সাবধান! শুধু বিশেষ্যটা উচ্চারণ করলেই বিপদের ঘণ্টা বেজে যায়। তারপর কুরতুবী অর্থটা খুলে বলেন: আল্লাহর উটনি থেকে সাবধান, মানে তার পায়ের রগ কাটা থেকে সাবধান। তাবারীও একই উহ্য ক্রিয়াটা স্পষ্ট করে দেন: ইহযারূ, আল্লাহর উটনি আর তার পানি পানের ব্যাপারে সাবধান হও।"
          },
          {
            "en": "What exactly they were to beware of is phrased in two ways. Ibn Kathir writes: beware of touching the she-camel of Allah with any harm, an tamassuha bi-su'. The Muyassar uses the same words, beware of touching her with harm. As-Sa'di and al-Baghawi name one act instead: beware of 'aqr, hamstringing the she-camel of Allah, and al-Qurtubi's gloss above is the same. The first wording covers any injury at all; the second names the very deed that 91:14 will report. Both stay inside the warning, and this article does not rank them.",
            "bn": "ঠিক কোন জিনিস থেকে সাবধান থাকতে হবে, সে কথা দুইভাবে বলা হয়েছে। ইবন কাসীর লেখেন: আল্লাহর উটনিকে কোনো রকম কষ্ট দিয়ে ছোঁয়া থেকে সাবধান, আন তামাসসূহা বিসূ। মুয়াসসারও একই কথা বলে, তাকে মন্দ উদ্দেশ্যে ছোঁয়া থেকে সাবধান। সাদী আর বাগাভী বরং একটা নির্দিষ্ট কাজের নাম নেন: আকর, অর্থাৎ আল্লাহর উটনির পায়ের রগ কাটা থেকে সাবধান। ওপরে কুরতুবীর ব্যাখ্যাও তাই। প্রথম ভাষ্য যেকোনো আঘাতকেই ঢেকে নেয়। দ্বিতীয়টা ঠিক সেই কাজের নাম নেয়, যার খবর দেবে ৯১:১৪। দুটোই সতর্কবাণীর ভেতরে থাকে, আর এই লেখা কোনোটাকে অন্যটার উপরে রাখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Or Simply: Leave Her Be",
          "bn": "নাকি সোজা কথায়: ছেড়ে দাও"
        },
        "p": [
          {
            "en": "The accusative has a second explanation, and two of the commentators record it. Al-Qurtubi introduces it with wa-qila, and it is said: dharu naqata Allahi, leave the she-camel of Allah alone. He supports it from an earlier telling of the same story and quotes it: this is the she-camel of Allah, a sign for you, so leave her to graze in Allah's land and do not touch her with harm, or a painful punishment will seize you. Those are the words of 7:73. Al-Baghawi gives the same parsing and names the grammarian az-Zajjaj as its holder.",
            "bn": "মানসূব হওয়ার আরেকটা ব্যাখ্যাও আছে, আর দুজন তাফসীরকার তা লিখে রেখেছেন। কুরতুবী তা আনেন ওয়া কীলা দিয়ে, অর্থাৎ বলা হয়: যারূ নাকাতাল্লাহ, আল্লাহর উটনিকে ছেড়ে দাও। এর সমর্থনে তিনি একই কাহিনির আগের এক বর্ণনা উদ্ধৃত করেন: এ আল্লাহর উটনি, তোমাদের জন্য নিদর্শন। তাকে আল্লাহর জমিনে চরে খেতে দাও, মন্দ উদ্দেশ্যে তাকে ছুঁয়ো না, নইলে যন্ত্রণাদায়ক শাস্তি তোমাদের পাকড়াও করবে। এগুলো ৭:৭৩ আয়াতের শব্দ। বাগাভীও একই বিশ্লেষণ দেন, আর এর প্রবক্তা হিসেবে ব্যাকরণবিদ যাজ্জাজের নাম বলেন।"
          },
          {
            "en": "On this reading the second noun follows the first under the same implied verb. Al-Qurtubi glosses wa-suqyaha as dharuha wa-shurbaha, leave her and her drinking. In al-Baghawi's text the gloss runs straight on from az-Zajjaj: leave the she-camel of Allah, and leave her drinking of the water, so do not interfere with the water on the day of her drinking. So the verse can be heard as an alarm, beware, or as a command, leave her. Al-Qurtubi gives the warning first and the command after wa-qila; al-Baghawi gives the warning and then az-Zajjaj's leave. Neither settles it, and this article keeps both.",
            "bn": "এই পাঠে দ্বিতীয় বিশেষ্যটাও একই উহ্য ক্রিয়ার অধীনে আসে। কুরতুবী ওয়া সুকইয়াহার ব্যাখ্যা দেন যারূহা ওয়া শুরবাহা দিয়ে: তাকে আর তার পানি পান ছেড়ে দাও। বাগাভীর লেখায় যাজ্জাজের কথার পরেই ব্যাখ্যাটা চলতে থাকে: আল্লাহর উটনিকে ছেড়ে দাও, পানি থেকে তার পান করাটাও ছেড়ে দাও, তার পান করার দিনে পানির দিকে হাত বাড়িয়ো না। তাহলে আয়াতটা শোনা যায় দুইভাবে। হয় বিপদের ডাক, সাবধান! নয়তো আদেশ, তাকে ছেড়ে দাও। কুরতুবী আগে সতর্কবাণী দেন, আদেশটা আনেন ওয়া কীলার পরে। বাগাভী আগে সতর্কবাণী দেন, তারপর যাজ্জাজের ছেড়ে দেওয়ার কথা। কেউ চূড়ান্ত রায় দেননি, এই লেখাও দুটোই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Share Allah Apportioned",
          "bn": "আল্লাহর বেঁধে দেওয়া ভাগ"
        },
        "p": [
          {
            "en": "Why warn them about her drink at all? At-Tabari answers directly. Salih warned them about the she-camel's suqya because he had already told them, by Allah's command, that she had the drinking of a day and they the drinking of another day, a day other than hers; at-Tabari says he explained this earlier in his commentary. He then cites Qatada for the word itself: wa-suqyaha means the share Allah apportioned to her of this water, qism Allah alladhi qasama laha. On this reading her drink is a portion Allah fixed.",
            "bn": "তার পানি পানের ব্যাপারে আলাদা করে সাবধান করার দরকার পড়ল কেন? তাবারী সরাসরি জবাব দেন। সালিহ উটনির সুকইয়া নিয়ে তাদের সাবধান করেছিলেন, কারণ আল্লাহর আদেশে তিনি আগেই তাদের জানিয়ে দিয়েছিলেন: এক দিনের পানি উটনির, আরেক দিনের পানি তাদের, আর সে দিন উটনির দিন থেকে আলাদা। তাবারী বলেন, এ কথা তিনি তাফসীরের আগের অংশে ব্যাখ্যা করেছেন। তারপর শব্দটার অর্থে তিনি কাতাদার কথা আনেন: ওয়া সুকইয়াহা মানে এই পানি থেকে আল্লাহ তার জন্য যে ভাগ বেঁধে দিয়েছেন, কিসমুল্লাহিল্লাযী কাসামা লাহা। এই পাঠে তার পানি পান আল্লাহর ঠিক করে দেওয়া এক হিস্যা।"
          },
          {
            "en": "Ibn Kathir puts the same terms as a prohibition: do not transgress against her in her drinking, for she has the drinking of a day and you have the drinking of a known day. The Muyassar repeats the sentence almost word for word, and adds before it that she is a sign Allah sent to them. The abridged English Ibn Kathir reads: do not transgress against her in her drinking, for she has been allocated a day to drink and you have been allocated a day to drink, as is known to you.",
            "bn": "ইবন কাসীর একই শর্তকে নিষেধের ভাষায় বলেন: তার পানি পানে তার উপর বাড়াবাড়ি কোরো না। কারণ এক দিনের পানি তার, আর নির্দিষ্ট এক দিনের পানি তোমাদের। মুয়াসসার বাক্যটা প্রায় হুবহু দোহরায়, আর তার আগে জুড়ে দেয় যে উটনি আল্লাহর পাঠানো এক নিদর্শন। সংক্ষিপ্ত ইংরেজি ইবন কাসীরের ভাষ্যও তাই: পানি পানে তার উপর সীমা ছাড়িয়ো না, তার জন্য পান করার একটা দিন বরাদ্দ, তোমাদের জন্যও একটা দিন, যা তোমাদের জানা।"
          },
          {
            "en": "Al-Qurtubi points the reader back to his fuller treatment in Surat ash-Shu'ara and Surat al-Qamar, and adds one line: when they demanded the she-camel and he brought her out for them from the rock, they were given a day's drinking from their well and she a day's drinking in its place, and fa-shaqqa dhalika 'alayhim, that weighed hard on them. The Muyassar has the same phrase after the terms. The articles on 26:155 and 54:27 take up the rota and the test at length, so this one does not repeat them.",
            "bn": "কুরতুবী পাঠককে ফেরত পাঠান সূরা শুআরা আর সূরা কামারে তাঁর বিস্তারিত আলোচনায়। এখানে শুধু একটা কথা যোগ করেন: তারা যখন উটনি চাইল আর তিনি পাথর থেকে তাকে বের করে আনলেন, তখন তাদের কূপ থেকে এক দিনের পানি দেওয়া হলো তাদের, আর তার বদলে এক দিনের পানি উটনির। ফাশাক্কা যালিকা আলাইহিম, ব্যাপারটা তাদের কাছে ভারী ঠেকল। মুয়াসসারও শর্তগুলোর পরে একই কথা বলে। ২৬:১৫৫ আর ৫৪:২৭ আয়াতের লেখায় পালার ব্যবস্থা আর পরীক্ষার কথা বিস্তারিত এসেছে, তাই এখানে আর তার পুনরাবৃত্তি নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "As-Sa'di Turns to the Milk",
          "bn": "সাদীর চোখে দুধের নিয়ামত"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse differently, and the difference is worth keeping. He writes: beware of hamstringing the she-camel of Allah, which He made for you a mighty sign, aya 'azima, and do not repay Allah's favour to you, bi-saqyi labaniha, the drinking of her milk, by hamstringing her. His gloss never mentions the day of water. Where the verse has suqyaha, his sentence speaks of saqy, her milk given them to drink. The other commentators read suqyaha as her own drinking at the well; as-Sa'di's sentence points to her milk.",
            "bn": "সাদী আয়াতটা পড়েন একটু অন্যভাবে, আর এই পার্থক্যটা ধরে রাখার মতো। তিনি লেখেন: আল্লাহর উটনির পায়ের রগ কাটা থেকে সাবধান, যাকে তিনি তোমাদের জন্য বানিয়েছেন এক মহা নিদর্শন, আয়াতুন আযীমা। তার দুধ পান করানোর মাধ্যমে আল্লাহ তোমাদের যে নিয়ামত দিচ্ছেন, বিসাকয়ি লাবানিহা, তার জবাবে তার রগ কেটো না। তাঁর ব্যাখ্যায় পানির পালার কথা একবারও নেই। আয়াতে যেখানে সুকইয়াহা, তাঁর বাক্যে সেখানে আছে সাকয়, অর্থাৎ উটনির দুধ, যা তাদের পান করতে দেওয়া হতো। অন্য তাফসীরকারেরা সুকইয়াহা পড়েন কূপে উটনির নিজের পান করা হিসেবে, আর সাদীর বাক্য ইঙ্গিত করে তার দুধের দিকে।"
          },
          {
            "en": "The two readings ask the same thing of Thamud, and both rest on the word of Allah in naqata Allahi. As-Sa'di calls her a mighty sign Allah made for them; the Muyassar calls her a sign Allah sent them, pointing to the truthfulness of their prophet. On the water reading, the people were asked to give up a turn; on as-Sa'di's, they were asked not to answer a gift with a blade. Either way, a great favour came with one small limit, and the verse is the limit spoken aloud.",
            "bn": "দুই পাঠই সামূদের কাছে একই জিনিস চায়, আর দুটোরই ভিত্তি নাকাতাল্লাহি কথার ভেতরের আল্লাহ শব্দটা। সাদী উটনিকে বলেন আল্লাহর বানানো মহা নিদর্শন। মুয়াসসার বলে, আল্লাহর পাঠানো নিদর্শন, যা তাদের নবীর সত্যবাদিতার প্রমাণ। পানির পাঠে মানুষের কাছে চাওয়া হয়েছিল একটা পালা ছেড়ে দিতে। সাদীর পাঠে চাওয়া হয়েছিল, দানের জবাব যেন ছুরি দিয়ে না হয়। যেভাবেই পড়ি, বিশাল এক নিয়ামতের সঙ্গে এসেছিল ছোট্ট একটা সীমা। আয়াতটা সেই সীমারই উচ্চারণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Thamud in a Surah of Souls",
          "bn": "আত্মার সূরায় সামূদের কথা"
        },
        "p": [
          {
            "en": "Why does this story appear here at all? Ma'arif al-Qur'an, commenting on 91:9 to 91:13 together, reads 91:9 and 91:10 as dividing mankind into two groups, the successful and the unsuccessful. An example of the second group, it says, is then cited, to show how it rejected Allah's message and how Allah destroyed it; sometimes, it adds, an instalment of punishment is given in this world, as with Thamud. The article on 91:9 treats those two verses and the purifying of the soul; this verse belongs to the example that follows them.",
            "bn": "এই কাহিনি এখানে এল কেন? মাআরিফুল কুরআন ৯১:৯ থেকে ৯১:১৩ একসঙ্গে ব্যাখ্যা করে। তার পাঠে ৯১:৯ ও ৯১:১০ গোটা মানবজাতিকে দুই দলে ভাগ করে: সফল আর ব্যর্থ। তারপর, মাআরিফ বলে, দ্বিতীয় দলের একটা দৃষ্টান্ত আনা হয়েছে, যেন দেখা যায় তারা কীভাবে আল্লাহর বার্তা প্রত্যাখ্যান করল আর আল্লাহ কীভাবে তাদের ধ্বংস করলেন। কখনো কখনো, মাআরিফ যোগ করে, শাস্তির একটা কিস্তি দুনিয়াতেই দেওয়া হয়, যেমন সামূদের বেলায়। ৯১:৯ আয়াতের লেখায় সেই দুই আয়াত আর আত্মা পবিত্র করার কথা এসেছে। এই আয়াত তার পরের দৃষ্টান্তের অংশ।"
          },
          {
            "en": "Ma'arif notes that the story is told fully elsewhere and lists the places: 7:73 to 7:79, 11:61 to 11:68, 26:141 to 26:159, 27:45 to 27:53, 41:17 and 41:18, 54:23 to 54:32, and 69:4 and 69:5. Here, it says, only a brief reference is made. That brevity shows in this verse. Of everything Salih said to his people across those tellings, the surah keeps only two nouns, the she-camel of Allah and her drink. Whatever else the warning held, this is the part that stands between the rising-up of 91:12 and the denial of 91:14.",
            "bn": "মাআরিফ জানায়, কাহিনিটা পুরোপুরি বলা হয়েছে অন্য জায়গায়, আর জায়গাগুলোর তালিকাও দেয়: ৭:৭৩ থেকে ৭:৭৯, ১১:৬১ থেকে ১১:৬৮, ২৬:১৪১ থেকে ২৬:১৫৯, ২৭:৪৫ থেকে ২৭:৫৩, ৪১:১৭ ও ৪১:১৮, ৫৪:২৩ থেকে ৫৪:৩২, আর ৬৯:৪ ও ৬৯:৫। এখানে, মাআরিফের ভাষায়, শুধু সংক্ষিপ্ত ইঙ্গিত দেওয়া হয়েছে। সেই সংক্ষেপ এই আয়াতেই চোখে পড়ে। ওইসব বর্ণনায় সালিহ (আঃ) নিজের কওমকে যত কথা বলেছেন, তার মধ্যে সূরাটি রেখেছে শুধু দুটি বিশেষ্য: আল্লাহর উটনি আর তার পানি পান। সতর্কবাণীতে আর যা-ই থাকুক, ৯১:১২ আয়াতের উঠে দাঁড়ানো আর ৯১:১৪ আয়াতের অস্বীকারের মাঝখানে দাঁড়িয়ে আছে এই অংশটুকুই।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Nouns Held Up to Me",
          "bn": "দুটি বিশেষ্য, আমার সামনে"
        },
        "p": [
          {
            "en": "This must be said plainly. Thamud are named in the Qur'an among the peoples who denied their messenger, and the verses after this one tell of their end. But the verse speaks only of what it names: a warning given to one ancient people about one sign. It licenses nothing against any living person or community. It is no judgement on the people of any land today, and no warrant to point at anyone. Salih (AS) appears here only as the verse names him, the messenger of Allah, delivering the warning he was given.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। কুরআন সামূদের নাম নেয় সেই জাতিগুলোর মধ্যে, যারা নিজেদের রাসূলকে অস্বীকার করেছিল। এই আয়াতের পরের আয়াতগুলো তাদের পরিণতির কথা বলে। কিন্তু আয়াতটা শুধু তা-ই বলে, যা পাঠ বলে: প্রাচীন এক জাতিকে একটি নিদর্শনের ব্যাপারে দেওয়া এক সতর্কবাণী। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। আজকের কোনো ভূখণ্ডের মানুষ নিয়ে এটা কোনো রায় নয়, কারও দিকে আঙুল তোলার সনদও নয়। সালিহ (আঃ) এখানে আছেন ঠিক যেভাবে আয়াত তাঁকে চেনায়: আল্লাহর রাসূল, যিনি তাঁকে দেওয়া সতর্কবাণী পৌঁছে দিচ্ছেন।"
          },
          {
            "en": "So the verse is handed to the reader as a mirror. A favour from Allah arrived with a single small condition, and the condition was spoken in two nouns. Most of what we are given comes the same way: health with a limit, wealth with a share that belongs to others, a trust with a boundary around it. The question the verse leaves is not about Thamud. It is whether, when the gift is large and the limit is small, I keep the limit, or treat it as the one thing in my way.",
            "bn": "তাই আয়াতটা পাঠকের হাতে আসে আয়না হয়ে। আল্লাহর এক নিয়ামত এসেছিল একটিমাত্র ছোট শর্ত নিয়ে, আর শর্তটা বলা হয়েছিল দুটি বিশেষ্যে। আমরা যা পাই, তার বেশির ভাগই আসে এভাবে। সুস্থতা আসে সীমা নিয়ে, সম্পদ আসে অন্যের হক নিয়ে, আমানত আসে চারপাশে বেড়া নিয়ে। আয়াত যে প্রশ্ন রেখে যায়, তা সামূদকে নিয়ে নয়। প্রশ্নটা আমাকে নিয়ে: দান যখন বিশাল আর সীমা ছোট, আমি কি সীমাটা মেনে চলি? নাকি ভাবি, আমার পথে ওটাই একমাত্র বাধা?"
          }
        ]
      }
    ]
  },
  "91:14": {
    "sections": [
      {
        "h": {
          "en": "Four Verbs and One Letter",
          "bn": "চার ক্রিয়া, এক অক্ষর"
        },
        "p": [
          {
            "en": "Fa-kadhdhabuhu fa-'aqaruha fa-damdama 'alayhim rabbuhum bi-dhanbihim fa-sawwaha. They denied him and they hamstrung her; then, for their sin, their Lord did to them what two more verbs describe, damdama and sawwaha. The verse has 7 Arabic words, and four of them are verbs, each opening with the same small letter, fa: and so, and then. A story that other surahs unfold over many verses is told here in four quick steps. The first two belong to the people. The last two belong to their Lord, and over their meaning the commentators differ.",
            "bn": "ফাকাযযাবূহু ফাআকারূহা ফাদামদামা আলাইহিম রাব্বুহুম বিযামবিহিম ফাসাওওয়াহা। তারা তাঁকে অস্বীকার করল, উটনির পায়ের রগ কেটে দিল। তারপর তাদের পাপের কারণে তাদের রব তাদের সঙ্গে যা করলেন, তা বলছে আরও দুটি ক্রিয়া: দামদামা আর সাওওয়াহা। আয়াতে আরবি শব্দ ৭টি। এর মধ্যে চারটিই ক্রিয়া, আর চারটিরই শুরুতে একই ছোট্ট অক্ষর, ফা: তাই, তারপর। যে কাহিনি অন্য সূরায় বহু আয়াত জুড়ে খুলে বলা হয়েছে, এখানে তা শেষ হয় চারটি দ্রুত পদক্ষেপে। প্রথম দুটি সেই জাতির কাজ। শেষ দুটি তাদের রবের, আর এ দুটির অর্থ নিয়েই তাফসীরকারদের মতভেদ।"
          },
          {
            "en": "The pronouns lean on the verse before. Him is Salih (AS), as at-Tabari, al-Qurtubi and al-Baghawi all say, and her is the she-camel. What Salih (AS) warned them of, in two nouns, is read in the reflection on 91:13, and the next verse is read at 91:15. Here the questions are three: what exactly was denied, what the last two verbs mean, and why the words for their sin are spoken aloud.",
            "bn": "সর্বনামগুলো দাঁড়িয়ে আছে আগের আয়াতের উপর। 'তাঁকে' মানে সালিহ (আঃ)-কে। তাবারী, কুরতুবী ও বাগাভী তিনজনেই তা বলেন। আর যার রগ কাটা হলো, সে সেই উটনি। সালিহ (আঃ) দুটি বিশেষ্যে কী সতর্ক করেছিলেন, তা পড়া হয়েছে ৯১:১৩ আয়াতের আলোচনায়। পরের আয়াতের কথা আছে ৯১:১৫-এ। এখানে প্রশ্ন তিনটি: ঠিক কী অস্বীকার করা হলো, শেষ দুটি ক্রিয়ার মানে কী, আর 'তাদের পাপের কারণে' কথাটা মুখ ফুটে বলা হলো কেন?"
          }
        ]
      },
      {
        "h": {
          "en": "Denied a Second Time",
          "bn": "দ্বিতীয়বারের অস্বীকার"
        },
        "p": [
          {
            "en": "The passage opened, at 91:11, by saying that Thamud denied. Why say it again? Ibn 'Ashur answers that this is a second denial. The first was of the messenger; this is of the threat inside his warning. Strictly, he notes, a warning is not a statement that can be called false. What they could call false was the notice it carried, that punishment would come if they harmed her, and he points to 7:73, where that notice is given in words. He also allows that the opening tells the story in brief and these verses tell it in detail.",
            "bn": "প্রসঙ্গটা শুরু হয়েছিল ৯১:১১ আয়াতে, সেখানেই বলা হয়েছে সামূদ অস্বীকার করেছিল। তাহলে আবার বলা কেন? ইবন আশূরের জবাব, এটা দ্বিতীয় অস্বীকার। প্রথমবার তারা অস্বীকার করেছিল রাসূলকে। এবার অস্বীকার করল তাঁর সতর্কবাণীর ভেতরের শাস্তির খবরকে। তিনি খেয়াল করান, 'সাবধান' কথাটাকে তো আর মিথ্যা বলা যায় না। মিথ্যা বলা যায় তার ভেতরের খবরটাকে: উটনির ক্ষতি করলে শাস্তি আসবে। খবরটা যেখানে স্পষ্ট ভাষায় আছে, সেই ৭:৭৩ আয়াত তিনি দেখিয়ে দেন। আরেকভাবে সাজানোর সুযোগও তিনি রাখেন: শুরুতে কাহিনিটা সংক্ষেপে বলা হলো, আর এ আয়াতগুলোতে এল তার বিস্তার।"
          },
          {
            "en": "Others describe what was denied in their own ways. Al-Qurtubi: his words to them that they would be punished if they hamstrung her. At-Tabari: his report that Allah had given her a day to drink and them a known day, and that Allah would bring His vengeance down on them if they hamstrung her. Ibn Kathir keeps it widest: they denied him in what he brought them. Al-Alusi adds a view he sees no harm in: Salih (AS) was speaking as a messenger and passing on Allah's own words, so it was that message they called a lie.",
            "bn": "কী অস্বীকার করা হয়েছিল, অন্যরা তা নিজের নিজের ভাষায় বলেন। কুরতুবী: উটনির রগ কাটলে তোমাদের শাস্তি দেওয়া হবে, তাঁর এই কথা। তাবারী: তাঁর দেওয়া এই খবর যে আল্লাহ উটনির জন্য পানির এক দিন আর তাদের জন্য জানা এক দিন ঠিক করে দিয়েছেন, আর রগ কাটলে আল্লাহ তাদের উপর তাঁর শাস্তি নামাবেন। সবচেয়ে ব্যাপক কথা ইবন কাসীরের: তিনি যা নিয়ে এসেছিলেন, তাতেই তারা তাঁকে অস্বীকার করল। আলূসী আরেকটি মত আনেন, যাতে তিনি আপত্তির কিছু দেখেন না: সালিহ (আঃ) কথা বলছিলেন রাসূল হিসেবে, আল্লাহর কথাই পৌঁছে দিচ্ছিলেন। তারা মিথ্যা বলেছিল সেই বার্তাকেই।"
          },
          {
            "en": "At-Tabari then opens another door. The denial may have been the hamstringing itself. In that case either verb could come first, as one may say I gave and so did good, or I did good and so gave, because the giving is the good. On this hearing the blade did not follow their disbelief; it was their disbelief, acted out. He also reports that some took they denied him as a sentence complete in itself, and they hamstrung her as the answer to 91:12, when the most wretched of them rose up.",
            "bn": "এরপর তাবারী আরেকটা দরজা খোলেন। হতে পারে রগ কাটাটাই ছিল অস্বীকার। তাহলে দুটি ক্রিয়ার যেকোনোটি আগে আসতে পারে। যেমন বলা যায়, আমি দিলাম, তাই ভালো করলাম; আবার বলা যায়, আমি ভালো করলাম, তাই দিলাম। দেওয়াটাই তো এখানে ভালো কাজ। এভাবে শুনলে ছুরিটা তাদের অবিশ্বাসের পরে আসেনি, ছুরিটাই ছিল অবিশ্বাসের কাজে-করা রূপ। তিনি আরও জানান, কেউ কেউ 'তারা তাঁকে অস্বীকার করল' কথাটাকে আলাদা একটা পূর্ণ বাক্য ধরেছেন, আর 'রগ কেটে দিল' কথাটাকে জুড়েছেন ৯১:১২ আয়াতের সঙ্গে, যখন তাদের সবচেয়ে হতভাগা লোকটি উঠে দাঁড়াল।"
          }
        ]
      },
      {
        "h": {
          "en": "An Agreement They Walked Back",
          "bn": "মেনে নিয়ে পিছিয়ে আসা"
        },
        "p": [
          {
            "en": "At-Tabari puts a fair question to the verse. How can it say that they denied him and then hamstrung her, when before her killing they had accepted the terms, a day of water for her and a day for them? The report that has come, he answers, is that after accepting this they agreed together to keep her from drinking and were content that she be killed. With the consent of them all, her killer killed her, and that is why both the denial and the hamstringing are ascribed to all of them.",
            "bn": "আয়াতটির সামনে তাবারী একটা ন্যায্য প্রশ্ন রাখেন। উটনিকে মারার আগে তারা তো শর্ত মেনেই নিয়েছিল: এক দিন পানি তার, আরেক দিন তাদের। তাহলে কী করে বলা হলো, তারা অস্বীকার করল, তারপর রগ কাটল? তাঁর জবাব, যে খবর এসেছে তাতে আছে, মেনে নেওয়ার পরে তারা একজোট হয়ে ঠিক করল উটনিকে পানি খেতে দেবে না, আর তার মৃত্যুতেও তারা রাজি হলো। সবার সম্মতি নিয়েই হত্যাকারী তাকে মারল। এ কারণেই অস্বীকার আর রগ কাটা দুটোই তাদের সবার নামে এসেছে।"
          },
          {
            "en": "So the verb is plural though the hand was not. Al-Qurtubi writes that the most wretched of them did it, and that it was ascribed to all because they were pleased with his act. Ar-Razi says a deed may be credited to the one who carries it out, as in 54:29, and to a group because they approved of what that one did. Qatada's report of how old and young, men and women, went along with the killer is attached to this verse too; it is told in the reflection on 7:77.",
            "bn": "তাই হাত বহুজনের না হলেও ক্রিয়াটা বহুবচন। কুরতুবী লেখেন, কাজটা করেছিল তাদের সবচেয়ে হতভাগা লোকটি, আর তা সবার নামে এসেছে কারণ তার কাজে তারা খুশি ছিল। রাযী বলেন, কাজ তার নামে বলা যায় যে নিজের হাতে তা করে, যেমন ৫৪:২৯ আয়াতে। আবার একটা দলের নামেও যেতে পারে, কারণ সেই একজনের কাজে তারা রাজি ছিল। ছোট-বড়, নারী-পুরুষ কীভাবে হত্যাকারীর সঙ্গে একমত হয়েছিল, কাতাদার সেই বর্ণনা এ আয়াতের সঙ্গেও এসেছে। সেটি বলা আছে ৭:৭৭ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearing the Word Damdama",
          "bn": "দামদামা শব্দটি কান পেতে"
        },
        "p": [
          {
            "en": "Damdama comes nowhere else in the Qur'an, and the commentators reach for its meaning from several sides. One is covering. Az-Zajjaj, quoted by ar-Razi and Ibn al-Jawzi, says it means He closed the punishment over them: the word is used when a thing is covered, and then covered again. A she-camel clothed in fat, the passage in ar-Razi adds, is called madmuma. Ibn 'Ashur reports that most commentators read it as the earth being closed over them.",
            "bn": "দামদামা শব্দটি কুরআনে আর কোথাও আসেনি। তাফসীরকারেরা এর অর্থ খোঁজেন কয়েক দিক থেকে। একটা দিক ঢেকে ফেলার। রাযী ও ইবনুল জাওযীর উদ্ধৃতিতে যাজ্জাজ বলেন, এর মানে তিনি তাদের উপর শাস্তি চেপে দিলেন। কোনো কিছু ঢেকে দিয়ে আবার ঢাকলে এই শব্দটা বলা হয়। রাযীর ওই অংশে আরও আছে, চর্বিতে মোড়া উটনিকে বলা হয় মাদমূমা। ইবন আশূর জানান, বেশির ভাগ তাফসীরকার এর অর্থ করেছেন তাদের উপর মাটি চেপে দেওয়া।"
          },
          {
            "en": "Another side is ruin. Al-Qurtubi relays through ad-Dahhak from Ibn 'Abbas (RA) that it means He destroyed them, and at-Tabari glosses it so. Mu'arrij, in al-Baghawi and al-Qurtubi, is sharper: a destruction that uproots. A third side is anger. Ibn al-Anbari, in al-Qurtubi, takes the verb as He was angry, and says damdama is speech that alarms a man. Ibn Kathir joins ruin to anger: He was angry with them, and so He destroyed them.",
            "bn": "আরেকটা দিক ধ্বংসের। দাহহাকের সূত্রে ইবন আব্বাস (রাঃ) থেকে কুরতুবী আনেন, এর মানে তিনি তাদের ধ্বংস করে দিলেন। তাবারীও অর্থটা এভাবেই দেন। বাগাভী ও কুরতুবীর উদ্ধৃতিতে মুআররিজের কথা আরও ধারালো: এমন ধ্বংস, যা শিকড়সুদ্ধ উপড়ে ফেলে। তৃতীয় দিকটা ক্রোধের। কুরতুবীর উদ্ধৃতিতে ইবনুল আম্বারী ক্রিয়াটার অর্থ করেন তিনি ক্রুদ্ধ হলেন, আর বলেন, দামদামা হলো এমন কথা যা মানুষকে বিচলিত করে দেয়। ইবন কাসীর দুটোকে এক করেন: তিনি তাদের উপর ক্রুদ্ধ হলেন, তাই তাদের ধ্বংস করলেন।"
          },
          {
            "en": "Then there is sound and shaking. Al-Farra', in al-Qurtubi and ar-Razi, hears a quake in it. Ibn 'Ashur explains it as a cry of anger: the noise of the thunderbolt and the quake that destroyed them, ascribed to Allah because He created that cry. Al-Qurtubi says the word properly means doubling the punishment and repeating it, and Ma'arif al-Qur'an likewise speaks of a scourge let loose again and again until it crushes completely. No meaning is chosen here.",
            "bn": "এরপর আছে শব্দ আর কাঁপুনি। কুরতুবী ও রাযীর উদ্ধৃতিতে ফাররা এতে শোনেন ভূকম্পন। ইবন আশূর ব্যাখ্যা করেন ক্রোধের এক প্রচণ্ড ধ্বনি হিসেবে: যে বজ্র আর কম্পনে তারা ধ্বংস হলো, তার আওয়াজ। তা আল্লাহর নামে বলা হয়েছে, কারণ সেই আওয়াজ তাঁরই সৃষ্টি। কুরতুবীর মতে শব্দটার আসল অর্থ শাস্তিকে দ্বিগুণ করা, বারবার ফিরিয়ে আনা। মাআরিফুল কুরআনও বলে এমন আযাবের কথা, যা বারবার এসে শেষ পর্যন্ত পুরোপুরি পিষে দেয়। এখানে কোনো একটি অর্থ বেছে নেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Levelled, but What Was Levelled?",
          "bn": "সমান হলো কোন জিনিস?"
        },
        "p": [
          {
            "en": "Fa-sawwaha: and He made it level, or made them level. Everything turns on the small ha at the end. For many it is the blow itself. At-Tabari: He spread the damdama evenly over them all, and not one of them escaped. Ibn Kathir: He made the punishment come down on them alike. Az-Zamakhshari first refers the pronoun to the damdama, shared among them so that neither small nor great slipped away. As-Sa'di and al-Muyassar also speak of a punishment that was equal for them.",
            "bn": "ফাসাওওয়াহা: তিনি সেটাকে সমান করে দিলেন, কিংবা তাদের সমান করে দিলেন। সবকিছু ঘোরে শেষের ছোট্ট 'হা'-কে ঘিরে। অনেকের কাছে এটা সেই আঘাতটাই। তাবারী: তিনি দামদামাকে তাদের সবার উপর সমানভাবে ছড়িয়ে দিলেন, তাদের একজনও রেহাই পেল না। ইবন কাসীর: তিনি শাস্তিকে তাদের উপর সমানভাবে নামালেন। যামাখশারী প্রথমে বলেন, সর্বনামটা দামদামার, যা তাদের মধ্যে এমনভাবে ভাগ হলো যে ছোট-বড় কেউ ফসকে যায়নি। সা'দী আর মুয়াসসারও বলেন এমন শাস্তির কথা, যা তাদের জন্য ছিল সমান।"
          },
          {
            "en": "For others it is the people. Al-Farra', in al-Baghawi, says He levelled the nation, sending the punishment on its small and its great, and a like view in al-Qurtubi adds the lowly and the noble. Az-Zamakhshari leaves room for this, and so does al-Alusi, since a tribe can take a feminine pronoun. For others again it is the ground. Al-Qurtubi gives He levelled the earth over them. Ibn 'Ashur explains that on this view it was made so even that neither their bodies nor their land showed, and he compares 4:42.",
            "bn": "কারও কারও কাছে 'হা' মানে সেই জাতি। বাগাভীর উদ্ধৃতিতে ফাররা বলেন, তিনি জাতিটাকে সমান করে দিলেন, শাস্তি নামালেন তাদের ছোট-বড় সবার উপর। কুরতুবীর আনা একই রকম একটা মতে যোগ হয় নীচু আর সম্ভ্রান্তের কথাও। যামাখশারী এ অর্থের সুযোগ রাখেন, আলূসীও রাখেন, কারণ গোত্রের জন্য স্ত্রীলিঙ্গের সর্বনাম আসতে পারে। আবার কারও কাছে এটা মাটি। কুরতুবী আনেন, তিনি তাদের উপর জমিন সমান করে দিলেন। ইবন আশূর বুঝিয়ে দেন, এই মতে মাটি এমন সমান হয়ে গেল যে তাদের দেহ বা তাদের জনপদ কিছুই আর চোখে পড়ে না। তুলনায় তিনি আনেন ৪:৪২ আয়াত।"
          },
          {
            "en": "Ar-Razi shows how the two verbs lean on each other, and al-Qurtubi pairs them in much the same way. If damdama is covering, then sawwaha says the covering reached every one of them equally. If damdama is levelling, as when earth is smoothed over the dead, then sawwaha says the ground was made flat above them. Tantawi reads it as the earth closed over them and levelled, and adds what the verse leaves unsaid: that Allah, by His favour and mercy, saved Salih (AS) and those who believed with him.",
            "bn": "দুটি ক্রিয়া কীভাবে একে অন্যের উপর ভর দেয়, রাযী তা দেখান। কুরতুবীও প্রায় একইভাবে দুটিকে জোড়া দেন। দামদামা যদি হয় ঢেকে ফেলা, তাহলে সাওওয়াহা বলছে, সেই ঢাকনা তাদের প্রত্যেকের কাছে সমানভাবে পৌঁছেছে। আর দামদামা যদি হয় সমান করা, যেমন মৃতের উপর মাটি সমান করা হয়, তাহলে সাওওয়াহা বলছে, তাদের উপরের জমিন সমতল হয়ে গেছে। তানতাবী পড়েন, জমিন তাদের উপর চেপে সমান করে দেওয়া হলো। আয়াত যা মুখে বলেনি, তিনি তা যোগ করেন: আল্লাহ নিজের অনুগ্রহ ও রহমতে সালিহ (আঃ) আর তাঁর সঙ্গী মুমিনদের রক্ষা করেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Sawwaha at Both Ends",
          "bn": "দুই প্রান্তে সাওওয়াহা"
        },
        "p": [
          {
            "en": "The surah has used this verb already. In 91:7 the oath was by the soul and the One who sawwaha, who formed it evenly and well. Ibn 'Ashur points out the echo: between that sawwaha and this one there is a complete jinas, the same sound carrying a different sense. What follows is our own reflection and not his. The surah uses one verb for a soul set right at its beginning and for the end of a people who buried theirs. The first levelling was a gift given before anyone had chosen anything. The second came after a warning, and after a choice.",
            "bn": "এই সূরার পাঠক ক্রিয়াটা আগেই একবার দেখেছেন। ৯১:৭ আয়াতে কসম ছিল আত্মার, আর তাঁর, যিনি সাওওয়াহা, যিনি তাকে সুন্দর ও সুসমভাবে গড়েছেন। প্রতিধ্বনিটা ইবন আশূর ধরিয়ে দেন: সেই সাওওয়াহা আর এই সাওওয়াহার মধ্যে আছে পূর্ণ জিনাস, একই আওয়াজ কিন্তু অর্থ আলাদা। এরপরের কথাটুকু আমাদের নিজের ভাবনা, তাঁর নয়। শুরুতে একটি আত্মাকে ঠিকঠাক গড়ে দেওয়া, আর যারা নিজের আত্মাকে চাপা দিয়েছিল তাদের শেষ, দুটোর জন্যই সূরাটি একই ক্রিয়া আনে। প্রথমটা ছিল উপহার, কেউ কিছু বেছে নেওয়ারও আগে পাওয়া। দ্বিতীয়টা এসেছে সতর্কবাণীর পরে, আর একটা সিদ্ধান্তের পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reason Said Out Loud",
          "bn": "কারণটা মুখ ফুটে বলা"
        },
        "p": [
          {
            "en": "Bi-dhanbihim: for their sin. The letter fa had already tied the blow to the deed, so the phrase could have been left out. Abu as-Su'ud and al-Alusi both notice this and give the same reason for it: the sin is named outright to warn of where sin ends, so that every sinner may take heed. Az-Zamakhshari had said it before them: here is a tremendous warning about the outcome of sin. The word is singular. Al-Baghawi fills it with two things, their denial of the messenger and their hamstringing of the she-camel; al-Qurtubi names three, disbelief, denial and the hamstringing.",
            "bn": "বিযামবিহিম: তাদের পাপের কারণে। আঘাতটাকে কাজের সঙ্গে আগেই বেঁধে দিয়েছে ফা অক্ষরটা। কথাটা তাই বাদও দেওয়া যেত। আবুস সুঊদ আর আলূসী দুজনেরই তা চোখে পড়ে, আর দুজনেই একই কারণ বলেন: পাপের নাম স্পষ্ট করে নেওয়া হয়েছে পাপের পরিণাম সম্পর্কে সতর্ক করতে, যাতে প্রত্যেক গুনাহগার শিক্ষা নেয়। যামাখশারী তাঁদের আগেই বলে গেছেন, এখানে পাপের পরিণাম নিয়ে বিরাট এক সতর্কবাণী আছে। শব্দটা একবচন। বাগাভী এর ভেতরে দেখেন দুটি জিনিস: রাসূলকে অস্বীকার করা আর উটনির রগ কাটা। কুরতুবী নাম নেন তিনটির: কুফর, অস্বীকার আর রগ কাটা।"
          },
          {
            "en": "Notice, too, who acts. The verse says rabbuhum, their Lord. This is our own observation: their Judge is named by His bond with them, the Lord who had sent them a messenger, a sign and a clear warning before anything fell. Whoever hears this verse alive is still standing where Thamud stood at the end of 91:13, with the warning spoken and the next step not yet taken. For him the door of tawba is open, and the next verb is still his to choose.",
            "bn": "কাজটা কে করছেন, সেটাও খেয়াল করার মতো। আয়াত বলছে রাব্বুহুম, তাদের রব। এ আমাদের নিজের পর্যবেক্ষণ: যিনি তাদের বিচার করলেন, তাঁর নাম এসেছে তাদের সঙ্গে তাঁর সম্পর্ক ধরে। কিছু নেমে আসার আগে এই রবই তাদের কাছে পাঠিয়েছিলেন রাসূল, নিদর্শন আর স্পষ্ট সতর্কবাণী। যে বেঁচে থেকে এ আয়াত শুনছে, সে এখনো দাঁড়িয়ে আছে ৯১:১৩ আয়াতের শেষে সামূদ যেখানে ছিল সেখানে। সতর্কবাণী বলা হয়ে গেছে, পরের পা এখনো পড়েনি। তার জন্য তওবার দরজা খোলা, আর পরের ক্রিয়াটা বেছে নেওয়া এখনো তারই হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Agreeing Begins",
          "bn": "সায় দেওয়ার শুরু যেখানে"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a hadith to this verse itself. A general one, not about Thamud, helps with its plural verb. In Abu Dawud's Sunan (4345), al-'Urs ibn 'Amirah al-Kindi (RA) narrates from the Prophet ﷺ that whoever is there when a sin is done and dislikes it is like someone who was absent, while whoever was absent and is pleased with it is like someone who was there. Abu Dawud gives it no grading of his own, and its wording is in the reflection on 3:181.",
            "bn": "এখানে পড়া তাফসীরগুলোর কোনোটিই খোদ এ আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেয়নি। তবে সাধারণ একটি হাদীস, যা সামূদকে নিয়ে নয়, আয়াতের বহুবচন ক্রিয়াটা বুঝতে সাহায্য করে। সুনানে আবু দাউদে (৪৩৪৫) উরস ইবন আমীরা আল-কিন্দী (রাঃ) নবী ﷺ থেকে বর্ণনা করেন: গুনাহের সময় উপস্থিত থেকেও যে তা অপছন্দ করে, সে অনুপস্থিত মানুষের মতো। আর অনুপস্থিত থেকেও যে তাতে খুশি হয়, সে উপস্থিত মানুষের মতো। আবু দাউদ নিজে এর কোনো মান উল্লেখ করেননি। হাদীসটির ভাষ্য আছে ৩:১৮১ আয়াতের আলোচনায়।"
          },
          {
            "en": "That matters for anyone who has watched a wrong they had no power to stop. What al-Qurtubi and ar-Razi count against Thamud is that they were pleased. But this is said of Thamud, whose story Allah Himself has told us. It makes no whole people of today guilty of what one person did. Who is secretly pleased with a wrong is known to Allah, not to us. And 6:164 says that no bearer of burdens bears the burden of another, so it is not for us to punish anyone for someone else's act.",
            "bn": "চোখের সামনে অন্যায় ঘটতে দেখেছেন অথচ থামানোর ক্ষমতা ছিল না, এমন মানুষের জন্য কথাটা জরুরি। কুরতুবী ও রাযী সামূদের বিরুদ্ধে যা ধরেন, তা হলো তাদের খুশি হওয়া। তবে এ কথা সামূদকে নিয়ে, যাদের কাহিনি আল্লাহ নিজেই আমাদের জানিয়েছেন। একজনের কাজের জন্য আজকের কোনো গোটা জাতি এতে অপরাধী হয়ে যায় না। কোনো অন্যায়ে কে মনে মনে খুশি, তা আল্লাহ জানেন, আমরা জানি না। আর ৬:১৬৪ আয়াত বলে, কোনো ভারবাহী অন্যের ভার বইবে না। তাই একজনের কাজের জন্য আরেকজনকে শাস্তি দেওয়ার অধিকার আমাদের নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "No Verdict on Anyone's Ruins",
          "bn": "কারও ধ্বংসস্তূপ নিয়ে রায় নয়"
        },
        "p": [
          {
            "en": "This must be said plainly. The verse describes a people of the distant past, and it licenses nothing against any living person or community. We know why Thamud fell only because Allah says for their sin. No verse has come down to tell us why an earthquake flattened this town or a flood took another, so no one may say these words over its dead. The Prophet ﷺ counted among the martyrs a person who dies under a fallen building (al-Bukhari 2829); the wording is at 3:169. What people in ruins are owed is rescue, bread, company and du'a.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বহু আগের এক জাতির কথা বলে। আজকের জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি এতে নেই। সামূদ কেন ধ্বংস হলো, তা আমরা জানি শুধু এ কারণে যে আল্লাহ নিজেই বলেছেন, তাদের পাপের কারণে। কোন শহর কেন ভূমিকম্পে মিশে গেল, কোনটা কেন বন্যায় ভেসে গেল, তা জানিয়ে কোনো আয়াত নাযিল হয়নি। তাই সেখানকার মৃতদের উপর এ কথা বসানোর অধিকার কারও নেই। ভবন ধসে যে মারা যায়, নবী ﷺ তাকে শহীদদের মধ্যে গণ্য করেছেন (বুখারী ২৮২৯)। সেই ভাষ্য আছে ৩:১৬৯ আয়াতের আলোচনায়। ধ্বংসস্তূপের মানুষের পাওনা হলো উদ্ধার, খাবার, পাশে থাকা আর দোয়া।"
          },
          {
            "en": "A tender question remains. Ma'arif al-Qur'an says the scourge overtook men, women and children. What of the children? A narration in al-Bukhari, given in the reflection on 7:91, says that when a punishment descends it takes in all who are there, and that they are then raised and judged by their own deeds. The end of a town in this world is not the last word on each soul in it. For the reader the lesson stays close to home: to believe a warning while it is still a sentence, before it needs a second verb.",
            "bn": "একটা কোমল প্রশ্ন থেকে যায়। মাআরিফুল কুরআন বলে, আযাব ধরেছিল নারী, পুরুষ, শিশু সবাইকে। তাহলে শিশুদের কী হবে? ৭:৯১ আয়াতের আলোচনায় বুখারীর একটি বর্ণনা আছে। তাতে বলা হয়েছে, শাস্তি নামলে সেখানকার সবাইকেই তা ধরে, তারপর তাদের ওঠানো হয় আর বিচার হয় যার যার আমল অনুযায়ী। দুনিয়ায় একটি জনপদের শেষ মানে তার প্রতিটি মানুষের ব্যাপারে শেষ কথা নয়। পাঠকের জন্য শিক্ষাটা ঘরের কাছেই থাকে: সতর্কবাণী যতক্ষণ কেবল একটা বাক্য, দ্বিতীয় কোনো ক্রিয়ার দরকার পড়ার আগেই, তা বিশ্বাস করা।"
          }
        ]
      }
    ]
  },
  "91:15": {
    "sections": [
      {
        "h": {
          "en": "Three Words, Then Silence",
          "bn": "তিন শব্দ, তারপর নীরবতা"
        },
        "p": [
          {
            "en": "Wa-la yakhafu 'uqbaha: and He does not fear its outcome. The verse has 3 Arabic words, and it is the last verse of the surah; at-Tabari and Ibn Kathir both close their commentary on ash-Shams with it. The verse before it told the end of Thamud in a single breath: they denied him and hamstrung her, so their Lord crushed them for their sin and levelled it over them. This verse adds no new event. It speaks about the deed once it is done, and raises a question the reader may not have thought to ask.",
            "bn": "ওয়া লা ইয়াখাফু উকবাহা: আর তিনি এর পরিণতির ভয় করেন না। আয়াতটিতে আরবি শব্দ ৩টি, আর এটিই সূরার শেষ আয়াত। তাবারী ও ইবন কাসীর দুজনেই এ আয়াত দিয়ে সূরা আশ-শামসের তাফসীর শেষ করেন। আগের আয়াতটি এক নিঃশ্বাসে সামূদের পরিণতি বলে দিয়েছে: তারা রাসূলকে অস্বীকার করল, উটনির পায়ের রগ কেটে দিল, তারপর তাদের পাপের কারণে তাদের রব তাদের পিষে ফেললেন এবং সবাইকে সমান করে দিলেন। এ আয়াতে নতুন কোনো ঘটনা নেই। কাজটি ঘটে যাওয়ার পর আয়াতটি তার সম্পর্কে কথা বলে, আর এমন এক প্রশ্ন সামনে আনে, যা পাঠকের মনে হয়তো আসেনি।"
          },
          {
            "en": "The question is who does not fear, and the outcome of what. The verb yakhafu carries no named subject, and the -ha in 'uqbaha points back to something the verse does not name either. The commentaries fetched for this verse give three answers to the first part, and a fourth matter, one small letter at the start of the verse, divided the early copies of the mushaf. This article follows each answer to its source and leaves the disagreement standing where the commentators left it.",
            "bn": "প্রশ্নটা হলো, কে ভয় করে না, আর কীসের পরিণতি? ইয়াখাফু ক্রিয়ার সঙ্গে কর্তার নাম বলা নেই। উকবাহা শব্দের শেষে যে হা, সেটিও এমন কিছুর দিকে ইশারা করে, যার নাম আয়াতে নেই। এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলোতে প্রথম প্রশ্নের তিনটি জবাব পাওয়া যায়। এর বাইরে চতুর্থ একটি বিষয়ও আছে: আয়াতের শুরুর ছোট্ট একটি অক্ষর নিয়ে প্রথম যুগের মুসহাফগুলো আলাদা হয়েছিল। এ লেখায় প্রতিটি জবাবকে তার উৎস পর্যন্ত অনুসরণ করা হবে। তাফসীরকারেরা মতভেদটা যেখানে রেখে গেছেন, এখানেও তা সেখানেই থাকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word for What Follows",
          "bn": "কাজের পিছু পিছু যা আসে"
        },
        "p": [
          {
            "en": "Al-Baghawi glosses 'uqbaha with a single word, 'aqibataha, its outcome, a word from the same root. As-Sa'di glosses it differently, as tabi'ataha, and the early reports on the verse lean on the same word, tabi'a: the consequence that follows a deed and comes back on the doer. The Muyassar puts the two ideas together: He, exalted be His power, does not fear the tabi'a of the severe punishment He sent down on them.",
            "bn": "বাগাভী উকবাহা শব্দের অর্থ দেন এক শব্দে: আকিবাতাহা, এর পরিণাম। দুটি শব্দ একই ধাতু থেকে। সা'দী অর্থ দেন অন্যভাবে: তাবিআতাহা। আয়াতটি নিয়ে প্রথম যুগের বর্ণনাগুলোও এই তাবিআ শব্দের উপরেই ভর করে। তাবিআ মানে সেই ফল, যা কাজের পেছনে পেছনে আসে এবং কর্তার ঘাড়ে ফিরে পড়ে। মুয়াসসার দুটি ভাবনাকে একসঙ্গে জুড়ে দেয়: তাঁর ক্ষমতা মহিমান্বিত, তাদের উপর যে কঠিন শাস্তি তিনি নামিয়েছেন, তার কোনো তাবিআর ভয় তিনি করেন না।"
          },
          {
            "en": "The two glosses differ, and the difference matters. An outcome is simply what a thing leads to. A tabi'a is what a deed leaves hanging over its doer: someone may come after him for it, demand a price, or take revenge. Qatadah's wording in at-Tabari makes that picture plain: He does not fear being pursued for anything He did to them. The verse, on this reading, says that for Allah there is no such pursuer.",
            "bn": "দুটি ব্যাখ্যার মধ্যে পার্থক্য আছে, আর পার্থক্যটা গুরুত্বপূর্ণ। পরিণাম মানে শুধু কোনো কিছু শেষ পর্যন্ত যেখানে গিয়ে দাঁড়ায়। তাবিআ তার চেয়ে বেশি কিছু। কাজটা করার পর যে দায় কর্তার মাথার উপর ঝুলে থাকে, সেটাই তাবিআ। কেউ হয়তো এর জন্য তার পিছু নেবে, দাম চাইবে, বা প্রতিশোধ নেবে। তাবারীর উদ্ধৃত কাতাদার ভাষায় ছবিটা পরিষ্কার: তাদের সঙ্গে তিনি যা করেছেন, তার কোনো কিছুর জন্য তাঁর পিছু নেওয়া হবে, এমন ভয় তিনি করেন না। এই পাঠে আয়াতের কথা হলো, আল্লাহর পিছু নেওয়ার মতো কেউ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "No Pursuer Against Him",
          "bn": "তাঁর পিছু নেওয়ার কেউ নেই"
        },
        "p": [
          {
            "en": "The first reading makes Allah the subject. At-Tabari opens by saying that the people of interpretation differed, and gives this view first: He does not fear the tabi'a of His crushing them. He supports it from Ibn 'Abbas, through 'Ali ibn Abi Talha: Allah does not fear a tabi'a from anyone. Al-Baghawi names the same chain for the same meaning. From al-Hasan, at-Tabari brings several reports: that is our Lord, blessed and exalted, who does not fear a tabi'a for what He did to them; and, in another, He does not fear their tabi'a.",
            "bn": "প্রথম পাঠে কর্তা আল্লাহ। তাবারী শুরুতেই বলেন, তাফসীরকারেরা এর অর্থে মতভেদ করেছেন। প্রথমে তিনি এই মতটি আনেন: তাদের পিষে ফেলার কোনো তাবিআর ভয় তিনি করেন না। এর পক্ষে তিনি আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর কথা আনেন: আল্লাহ কারও কাছ থেকে কোনো তাবিআর ভয় করেন না। বাগাভীও একই অর্থের জন্য এই সূত্রের নাম নেন। হাসান বসরী থেকে তাবারী কয়েকটি বর্ণনা আনেন। একটিতে আছে: তিনি আমাদের রব, বরকতময় ও মহান, তাদের সঙ্গে যা করেছেন তার জন্য কোনো তাবিআর ভয় তিনি করেন না। আরেকটিতে: তাদের তাবিআর ভয় তিনি করেন না।"
          },
          {
            "en": "Qatadah's report has already been quoted. Mujahid, in two transmissions, says simply that Allah does not fear its outcome, and Bakr ibn 'Abdullah al-Muzani that Allah does not fear the tabi'a. Ibn Kathir lists Ibn 'Abbas, Mujahid, al-Hasan, Bakr al-Muzani and others on this side. Al-Qurtubi gives the gloss as: Allah did that to them without fearing that a consequence of the crushing would reach Him from anyone, and names Ibn 'Abbas, al-Hasan, Qatadah and Mujahid for it.",
            "bn": "কাতাদার বর্ণনা আগেই এসেছে। মুজাহিদ থেকে দুটি সূত্রে আসে সোজা কথা: আল্লাহ এর পরিণতির ভয় করেন না। বকর ইবন আব্দুল্লাহ আল-মুযানী বলেন: আল্লাহ তাবিআর ভয় করেন না। ইবন কাসীর এই মতের পক্ষে নাম দেন ইবন আব্বাস (রাঃ), মুজাহিদ, হাসান বসরী, বকর আল-মুযানী এবং আরও কয়েকজনের। কুরতুবী ব্যাখ্যাটা দেন এভাবে: আল্লাহ তাদের সঙ্গে এটা করেছেন, অথচ এই ধ্বংসের কোনো দায় কারও পক্ষ থেকে তাঁর কাছে পৌঁছাবে, এমন ভয় তাঁর ছিল না। এ মতের জন্য তিনি ইবন আব্বাস (রাঃ), হাসান বসরী, কাতাদা ও মুজাহিদের নাম নেন।"
          }
        ]
      },
      {
        "h": {
          "en": "He Struck Without Fear",
          "bn": "ভয়হীন হাতে আঘাত"
        },
        "p": [
          {
            "en": "The second reading makes the hamstringer the subject. At-Tabari gives it as the view of others: the one who hamstrung her did not fear the outcome of the deed he did. He brings it from ad-Dahhak and from as-Suddi in the same words, and adds a second wording from as-Suddi: the one who did it does not fear the outcome of what he did. Ibn Kathir names ad-Dahhak and as-Suddi for this view. Al-Baghawi lists ad-Dahhak, as-Suddi and al-Kalbi; al-Qurtubi names the same three, and adds that Ibn 'Abbas said it too.",
            "bn": "দ্বিতীয় পাঠে কর্তা সেই লোক, যে উটনির পায়ের রগ কেটেছিল। তাবারী এটিকে অন্য একদল আলিমের মত হিসেবে আনেন: যে তাকে মেরেছিল, সে নিজের কাজের পরিণতির ভয় করেনি। দাহহাক ও সুদ্দী থেকে তিনি একই ভাষায় এটি বর্ণনা করেন। সুদ্দী থেকে আরেকটি ভাষ্যও আনেন: যে কাজটা করেছে, সে তার করা কাজের পরিণতির ভয় করে না। ইবন কাসীর এ মতের জন্য দাহহাক ও সুদ্দীর নাম নেন। বাগাভী নাম দেন দাহহাক, সুদ্দী ও কালবীর। কুরতুবীও এই তিনজনের নাম নেন, আর যোগ করেন যে ইবন আব্বাস (রাঃ)-ও এ কথা বলেছেন।"
          },
          {
            "en": "Read this way, the sentence needs a small rearrangement, and al-Qurtubi and al-Baghawi both say so: there is taqdim wa ta'khir in it, something brought forward and something held back. The sense runs back to 91:12: when the most wretched of them rose up, and did not fear its outcome. The phrase then belongs to the moment he set out, not to the destruction that followed. On this reading the surah closes on a picture of recklessness: a man going to do a grave thing with no thought of where it would end.",
            "bn": "এভাবে পড়লে বাক্যটিকে একটু সাজিয়ে নিতে হয়। কুরতুবী ও বাগাভী দুজনেই সেটা বলেন: এখানে তাকদীম ও তা'খীর আছে, কোনো অংশ আগে এসেছে, কোনো অংশ পরে। অর্থটা ফিরে যায় ৯১:১২ আয়াতে: যখন তাদের সবচেয়ে হতভাগা লোকটি উঠে দাঁড়াল, আর সে এর পরিণতির ভয় করল না। তখন কথাটা জুড়ে যায় তার রওনা হওয়ার মুহূর্তের সঙ্গে, পরের ধ্বংসের সঙ্গে নয়। এই পাঠে সূরার শেষ ছবিটা বেপরোয়া এক মানুষের। ভয়ংকর একটা কাজ করতে সে বেরিয়ে পড়েছে, অথচ এর শেষ কোথায়, সে কথা একবারও ভাবেনি।"
          },
          {
            "en": "Verse 91:14 stands between 91:12 and this verse: they denied him, hamstrung her, and their Lord crushed them and levelled it over them. Qatadah's remark there, that the whole tribe pledged itself to the killer before he acted, belongs to that verse. On the second reading, the outcome the hamstringer did not fear is the very crushing that verse has just described. On the first, that same crushing is the act whose consequence Allah does not fear.",
            "bn": "৯১:১২ আর এ আয়াতের মাঝখানে আছে ৯১:১৪: তারা রাসূলকে অস্বীকার করল, উটনির রগ কাটল, আর তাদের রব তাদের পিষে ফেলে সবাইকে সমান করে দিলেন। পুরো গোত্র হত্যাকারীর হাতে আগেই বাইআত দিয়েছিল, কাতাদার এই মন্তব্য ওই আয়াতেরই আলোচনা। দ্বিতীয় পাঠে হত্যাকারী যে পরিণতির ভয় করেনি, তা ঠিক সেই ধ্বংস, যার বর্ণনা ওই আয়াত এইমাত্র দিল। প্রথম পাঠে সেই একই ধ্বংস হলো আল্লাহর সেই কাজ, যার পরিণতির ভয় তিনি করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Messenger Already Warned Them",
          "bn": "সতর্ক করে দায়মুক্ত রাসূল"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a third reading, introduced with qila, it was said: the subject is the messenger of Allah, Salih (AS). He did not fear the outcome of his people's destruction, nor dread any harm coming back on him from their punishment, because he had already warned them, and Allah saved him when He destroyed them. Of the commentaries fetched for this verse, only al-Qurtubi carries this reading, and he gives no name for whoever held it.",
            "bn": "কুরতুবী তৃতীয় একটি পাঠও উল্লেখ করেন, 'বলা হয়' কথাটি দিয়ে। এ পাঠে কর্তা আল্লাহর রাসূল সালিহ (আঃ)। নিজের কওমের ধ্বংসের পরিণতির ভয় তিনি করেননি। তাদের শাস্তি থেকে কোনো ক্ষতি ঘুরে তাঁর উপর এসে পড়বে, সে আশঙ্কাও তাঁর ছিল না। কারণ তিনি আগেই তাদের সতর্ক করে দিয়েছিলেন, আর আল্লাহ যখন তাদের ধ্বংস করলেন, তখন তাঁকে বাঁচিয়ে দিলেন। এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলোর মধ্যে শুধু কুরতুবীই এই পাঠটি এনেছেন। কে এ মত দিয়েছিলেন, তার নাম তিনি বলেননি।"
          },
          {
            "en": "How do the commentators weigh the readings? In the fetched texts, Ibn Kathir alone states a preference on the meaning: the first view is more fitting, he says, because the context points to it, and he ends with wa Allahu a'lam, and Allah knows best. At-Tabari sets out the two main views with their reports and gives no ruling between them; his ruling comes on the reading instead. The Muyassar and as-Sa'di explain the verse on the first view without discussing the others. Al-Qurtubi lists all three.",
            "bn": "তাফসীরকারেরা পাঠগুলোকে কীভাবে মেপেছেন? সংগ্রহ করা লেখাগুলোর মধ্যে অর্থ নিয়ে স্পষ্ট পছন্দ জানান কেবল ইবন কাসীর। তাঁর মতে প্রথম মতটিই বেশি উপযুক্ত, কারণ প্রসঙ্গ সেদিকেই ইঙ্গিত করে। শেষে তিনি বলেন, ওয়াল্লাহু আ'লাম, আল্লাহই ভালো জানেন। তাবারী দুটি প্রধান মত তাদের বর্ণনাসহ সাজিয়ে দেন, কিন্তু এ দুয়ের মধ্যে কোনো রায় দেন না। তাঁর রায় আসে কিরাআত নিয়ে। মুয়াসসার ও সা'দী আয়াতের ব্যাখ্যা দেন প্রথম মত অনুযায়ী, অন্য মতগুলো নিয়ে আলোচনা করেন না। কুরতুবী তিনটি মতই তুলে ধরেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Fa-la or Wa-la",
          "bn": "ফালা নাকি ওয়ালা"
        },
        "p": [
          {
            "en": "The fourth matter is the first letter. At-Tabari reports that the general body of readers of the Hijaz and Sham read fa-la yakhafu, with fa, and that it is so in their mushafs, while the general body of readers of Iraq, in its two cities, read wa-la, with waw, as in their mushafs. His ruling: these are two well-known readings that do not differ in meaning, and whichever a reader recites, he is right. Al-Baghawi has fa for the people of Madina and Sham, and waw for the rest, again matching their mushafs.",
            "bn": "চতুর্থ বিষয়টি প্রথম অক্ষর নিয়ে। তাবারী জানান, হিজায ও শামের অধিকাংশ কারী পড়েছেন ফালা ইয়াখাফু, ফা দিয়ে, আর তাঁদের মুসহাফেও এভাবেই লেখা। ইরাকের দুই শহরের অধিকাংশ কারী পড়েছেন ওয়ালা, ওয়াও দিয়ে, যেমন আছে তাঁদের মুসহাফে। তাবারীর রায়: দুটিই সুপরিচিত কিরাআত, অর্থে কোনো পার্থক্য নেই। কারী যেটাই পড়ুন, ঠিক পড়েছেন। বাগাভীর বর্ণনায় মদীনা ও শামের লোকেরা পড়েন ফা দিয়ে, বাকিরা ওয়াও দিয়ে। এখানেও প্রত্যেকের পাঠ তাদের মুসহাফের সঙ্গে মেলে।"
          },
          {
            "en": "Al-Qurtubi names the readers: Nafi' and Ibn 'Amir read fa-la. He calls it the better reading, because it goes back to the first meaning: so Allah does not fear the outcome of destroying them. The waw of the rest, he says, is closer to the second meaning: and the disbeliever does not fear the outcome of what he did. So where at-Tabari sees no difference in sense, al-Qurtubi hears each letter leaning towards a different reading. Both views are recorded here, and neither is settled.",
            "bn": "কুরতুবী কারীদের নাম বলেন: নাফি' ও ইবন আমির পড়েছেন ফালা। তাঁর মতে এটিই উত্তম পাঠ, কারণ এটি প্রথম অর্থের দিকে ফেরে: তাই আল্লাহ তাদের ধ্বংস করার পরিণতির ভয় করেন না। বাকিদের ওয়াও দ্বিতীয় অর্থের বেশি কাছাকাছি: আর কাফির লোকটি নিজের কাজের পরিণতির ভয় করেনি। অর্থাৎ তাবারী অর্থে কোনো পার্থক্য দেখেন না। কুরতুবী কিন্তু দেখেন, প্রতিটি অক্ষর একেকটি ব্যাখ্যার দিকে ঝুঁকে আছে। দুটি দৃষ্টিভঙ্গিই এখানে রাখা হলো, কোনোটির পক্ষে রায় দেওয়া হলো না।"
          },
          {
            "en": "Al-Qurtubi adds a report through Ibn Wahb and Ibn al-Qasim: Malik brought out to them a mushaf of his grandfather's, saying it was written in the days of 'Uthman ibn 'Affan, when the mushafs were written, and in it was wa-la, with waw. Al-Qurtubi says it is with waw in the mushafs of Makkah and the Iraqis too, and that Abu 'Ubayd and Abu Hatim chose it, following their mushaf. At-Tabari follows the readings with a long passage on how reciters incline the long vowels at verse ends, which lies beyond this article.",
            "bn": "কুরতুবী ইবন ওয়াহব ও ইবনুল কাসিমের সূত্রে একটি বর্ণনাও আনেন। ইমাম মালিক তাঁদের সামনে তাঁর দাদার একটি মুসহাফ বের করে আনেন। তাঁর ভাষ্য, উসমান ইবন আফফান (রাঃ)-এর সময়ে যখন মুসহাফগুলো লেখা হচ্ছিল, তখনই এটি লেখা হয়েছিল। তাতে ছিল ওয়ালা, ওয়াও দিয়ে। কুরতুবী বলেন, মক্কা ও ইরাকের মুসহাফেও ওয়াও আছে, আর আবু উবায়দ ও আবু হাতিম নিজেদের মুসহাফ অনুসরণ করে এটিই বেছে নিয়েছেন। কিরাআতের আলোচনার পর তাবারী আয়াতের শেষে দীর্ঘ স্বর হেলিয়ে পড়া নিয়ে লম্বা আলোচনা করেন। সে প্রসঙ্গ এ লেখার বাইরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Like an Earthly Conqueror",
          "bn": "দুনিয়ার বিজেতার মতো নন"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an draws the contrast that gives the first reading its force. A tyrant king who destroys a people on a large scale fears for his life, lest the survivors or the supporters of those he destroyed take revenge on him or rise against him. Whoever destroys others, it says, is himself in danger of revenge, and those who attack others must bear a counter-attack, except Allah. When a people incur His punishment and are destroyed, Allah has no fear from anyone.",
            "bn": "মাআরিফুল কুরআন একটি তুলনা টানে, যাতে প্রথম পাঠের জোরটা ধরা পড়ে। দুনিয়ার কোনো জালিম রাজা যখন ব্যাপক হারে কোনো জাতিকে ধ্বংস করে, তখন সে নিজের প্রাণের ভয়ে থাকে। বেঁচে যাওয়া লোকেরা বা নিহতদের সমর্থকেরা হয়তো প্রতিশোধ নেবে, হয়তো তার বিরুদ্ধে বিদ্রোহ করবে। মাআরিফুল কুরআন বলে, যে অন্যকে ধ্বংস করে, সে নিজেও প্রতিশোধের ঝুঁকিতে থাকে। যে আক্রমণ করে, পাল্টা আক্রমণ তাকে সইতেই হয়, একমাত্র আল্লাহ ছাড়া। কোনো জাতি তাঁর শাস্তির উপযুক্ত হয়ে ধ্বংস হলে আল্লাহর কারও কাছ থেকে কোনো ভয় নেই।"
          },
          {
            "en": "As-Sa'di asks the question that closes the matter for him: how would He fear, who is al-Qahir, the Subduer, from whose subduing and disposal no creature goes out, the Wise in everything He has decreed and legislated? He pairs two descriptions. The first speaks of power: no one stands outside His reach to come after Him. The second speaks of wisdom in what He decrees. The verse denies Allah any fear of consequences; it does not describe Him with fear or need of any kind, and neither do the commentators.",
            "bn": "সা'দী একটি প্রশ্ন তোলেন, আর তাঁর কাছে সেখানেই বিষয়টির মীমাংসা: যিনি কাহির, সবার উপর প্রবল, যাঁর কর্তৃত্ব ও নিয়ন্ত্রণের বাইরে কোনো সৃষ্টি যেতে পারে না, যিনি নিজের প্রতিটি ফয়সালা ও বিধানে প্রজ্ঞাময়, তিনি কীভাবে ভয় করবেন? এখানে তিনি দুটি গুণ পাশাপাশি রাখেন। প্রথমটি ক্ষমতার কথা: তাঁর নাগালের বাইরে দাঁড়িয়ে কেউ তাঁর পিছু নিতে পারে না। দ্বিতীয়টি তাঁর ফয়সালার প্রজ্ঞার কথা। আয়াতটি আল্লাহর জন্য পরিণতির ভয়কে অস্বীকার করে। এতে তাঁকে কোনো রকম ভয় বা প্রয়োজনের সঙ্গে যুক্ত করা হয়নি, তাফসীরকারেরাও তা করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading It Back on Ourselves",
          "bn": "নিজের দিকে ফিরে পড়া"
        },
        "p": [
          {
            "en": "Thamud were a people destroyed long ago, and this verse describes what the text describes: their denial, the killing of the she-camel, the punishment that levelled them, and Allah's freedom from any consequence for it. It licenses nothing against any living person or community. It gives no one a right to call a people of today Thamud, or anyone the most wretched of them. The act the verse speaks of is Allah's own, and it hands no human being a share in it.",
            "bn": "সামূদ বহু আগে ধ্বংস হয়ে যাওয়া এক জাতি। আয়াতটি কেবল তা-ই বর্ণনা করে, যা আয়াতে আছে: তাদের অস্বীকার, উটনিকে হত্যা, তাদের মাটির সঙ্গে মিশিয়ে দেওয়া শাস্তি, আর সেই শাস্তির কোনো দায় থেকে আল্লাহর মুক্ত থাকা। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের কোনো জাতিকে সামূদ বলার, বা কাউকে তাদের সবচেয়ে হতভাগা বলে দাগানোর অধিকারও কাউকে দেয় না। আয়াত যে কাজের কথা বলে, তা আল্লাহর নিজের কাজ। কোনো মানুষকে তাতে ভাগ দেওয়া হয়নি।"
          },
          {
            "en": "Both main readings still speak to whoever recites them. On the first, the verse steadies the believer: He who judged Thamud answers to no one, and nothing can overturn what He decrees. On the second, it warns: the hamstringer went out without a thought for where his deed would end, and the end came all the same. The surah has already said, in 91:9 and 91:10, who succeeds and who fails with the soul. Its last verse asks whether I weigh the outcome of what I do before I do it.",
            "bn": "তবু দুটি প্রধান পাঠই তিলাওয়াতকারীর সঙ্গে কথা বলে। প্রথম পাঠে আয়াতটি মুমিনকে স্থির করে: যিনি সামূদের বিচার করেছেন, তিনি কারও কাছে জবাবদিহি করেন না, তাঁর ফয়সালা কেউ উল্টাতে পারে না। দ্বিতীয় পাঠে আয়াতটি সতর্ক করে: লোকটি বেরিয়ে পড়েছিল কাজের শেষ কোথায় তা না ভেবেই, তবু শেষটা ঠিকই এসেছিল। আত্মা নিয়ে কে সফল আর কে ব্যর্থ, সূরাটি তা আগেই বলে দিয়েছে ৯১:৯ ও ৯১:১০ আয়াতে। শেষ আয়াতটি আমাকে জিজ্ঞেস করে, কোনো কাজ করার আগে আমি কি তার পরিণাম মেপে দেখি?"
          }
        ]
      }
    ]
  }
});
