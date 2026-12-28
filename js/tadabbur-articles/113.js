/**
 * Tadabbur long-form articles — surah 113.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "113:1": {
    "sections": [
      {
        "h": {
          "en": "An Order to Speak First",
          "bn": "আগে মুখে বলার আদেশ"
        },
        "p": [
          {
            "en": "Qul a'udhu bi-rabbi al-falaq: say, I seek refuge in the Lord of the daybreak. In Arabic the verse is four words, and the first is an order to speak. The Muyassar opens its gloss by naming the addressee: say, O Messenger. At-Tabari spells the sentence out as Allah's instruction to His Prophet ﷺ: say, O Muhammad, I seek protection with the Lord of al-falaq from the evil of what He created. That evil is named in the verse that follows, 113:2; this article stays with the first four words.",
            "bn": "কুল আঊযু বিরাব্বিল ফালাক: বলো, আমি আশ্রয় চাই ভোরের রবের কাছে। আরবিতে আয়াতটি চার শব্দের, আর প্রথম শব্দটাই কথা বলার আদেশ। মুয়াসসার ব্যাখ্যার শুরুতেই বলে দেয় কাকে বলা হচ্ছে: হে রাসূল, বলুন। তাবারী পুরো বাক্যটা খুলে বলেন তাঁর নবী ﷺ-এর প্রতি আল্লাহর নির্দেশ হিসেবে: হে মুহাম্মাদ, বলুন, তিনি যা সৃষ্টি করেছেন তার অনিষ্ট থেকে আমি ফালাকের রবের কাছে সুরক্ষা চাই। সে অনিষ্টের কথা আসে পরের আয়াত ১১৩:২-এ। এ লেখা থাকবে প্রথম চারটি শব্দের সঙ্গেই।"
          },
          {
            "en": "Ibn Kathir opens the surah with Ubayy ibn Ka'b's answer about it, and notes that al-Bukhari records it through Qutayba. In the published English of Sahih al-Bukhari 4976: Narrated Zirr bin Hubaish: I asked Ubai bin Ka`b regarding the two Muwwidhat (Surats of taking refuge with Allah). He said, \"I asked the Prophet (ﷺ) about them, He said, 'These two Surats have been recited to me and I have recited them (and are present in the Qur'an).' So, we say as Allah's Messenger (ﷺ) said (i.e., they are part of the Qur'an.\"",
            "bn": "ইবন কাসীর সূরাটির আলোচনা শুরু করেন এ বিষয়ে উবাই ইবন কা'ব (রাঃ)-এর জবাব দিয়ে, আর জানান যে বুখারী তা বর্ণনা করেছেন কুতাইবার সূত্রে। সহীহ বুখারী ৪৯৭৬-এর প্রকাশিত ইংরেজির অনুবাদ: যির ইবন হুবাইশ বর্ণনা করেন, আমি উবাই ইবন কা'বকে দুই মুআওয়িযা (আল্লাহর আশ্রয় চাওয়ার দুটি সূরা) সম্পর্কে জিজ্ঞেস করলাম। তিনি বললেন, \"আমি নবী ﷺ-কে এ দুটি সম্পর্কে জিজ্ঞেস করেছিলাম। তিনি বললেন, 'এ দুটি সূরা আমাকে পড়ে শোনানো হয়েছে, আর আমি তা পড়েছি (এবং এ দুটি কুরআনে আছে)।' তাই আল্লাহর রাসূল ﷺ যেমন বলেছেন, আমরাও তেমনই বলি (অর্থাৎ এ দুটি কুরআনের অংশ)।\""
          },
          {
            "en": "The Arabic is plainer than the published English: qila li, fa-qultu, it was said to me, so I said. The English above gives it as recited to me and I have recited them. Either way, the Prophet's ﷺ answer in this report is given as something said to him and then said by him. The article reads nothing further into the difference between the two renderings.",
            "bn": "আরবি পাঠ প্রকাশিত ইংরেজির চেয়ে সাদামাটা: কীলা লী, ফাকুলতু, আমাকে বলা হয়েছে, তাই আমি বলেছি। ওপরের ইংরেজিতে আছে, আমার কাছে তিলাওয়াত করা হয়েছে আর আমি তিলাওয়াত করেছি। যেভাবেই পড়ি, এ বর্ণনায় নবী ﷺ-এর জবাবটা একই রকম: কথাটা আগে তাঁকে বলা হয়েছে, তারপর তিনি নিজে বলেছেন। দুই অনুবাদের পার্থক্য থেকে এ লেখা আর কিছু টেনে আনে না।"
          }
        ]
      },
      {
        "h": {
          "en": "I Take Shelter, I Hold Fast",
          "bn": "আশ্রয় নিই, আঁকড়ে ধরি"
        },
        "p": [
          {
            "en": "A'udhu is the speaker's own verb, and the commentators gloss it with near-synonyms rather than a single word. The Muyassar pairs it with a'tasimu, I hold fast. As-Sa'di reads qul as say it while seeking refuge, then glosses a'udhu with three verbs: alja'u, aludhu, a'tasimu, I take shelter, I turn for cover, I hold fast. At-Tabari's paraphrase uses astajiru, I seek protection.",
            "bn": "আঊযু বক্তার নিজের ক্রিয়া। তাফসীরকারেরা একে একটিমাত্র প্রতিশব্দে বাঁধেন না, কাছাকাছি কয়েকটি শব্দ পাশাপাশি রাখেন। মুয়াসসার এর সঙ্গে জোড়ে আ'তাসিমু, আমি আঁকড়ে ধরি। সা'দী 'কুল'-এর অর্থ করেন আশ্রয় চেয়ে বলো। তারপর আঊযুর ব্যাখ্যায় আনেন তিনটি ক্রিয়া: আলজাউ, আলূযু, আ'তাসিমু। অর্থাৎ আশ্রয় নিই, আড়াল খুঁজি, আঁকড়ে ধরি। তাবারীর ভাষ্যে শব্দটি আস্তাজীরু, আমি সুরক্ষা চাই।"
          },
          {
            "en": "Ma'arif al-Qur'an sets the verb inside what it calls a settled doctrine of every believer: Allah is the intrinsic cause of every gain and loss, in this world and the next. So, it says, the only fortification against physical and spiritual harm is for a person to place himself under Allah's protection, and by his actions try to make himself fit to enter that shelter. It adds that this surah teaches refuge from worldly calamities, and the companion surah refuge from those of the Hereafter.",
            "bn": "মাআরিফুল কুরআন এ ক্রিয়াটিকে দেখে এমন এক আকীদার আলোয়, যাকে সে বলে প্রত্যেক মুমিনের সুপ্রতিষ্ঠিত বিশ্বাস: দুনিয়া ও আখিরাতের সব লাভ-ক্ষতির আসল কারণ আল্লাহ। তাই তার মতে শারীরিক ও আত্মিক সব ক্ষতি থেকে বাঁচার একমাত্র দুর্গ হলো নিজেকে আল্লাহর হেফাজতে সঁপে দেওয়া, আর নিজের আমল দিয়ে সেই আশ্রয়ে ঢোকার যোগ্য হওয়ার চেষ্টা করা। সে আরও বলে, এ সূরা শেখায় দুনিয়ার বিপদ থেকে আশ্রয় চাইতে, আর এর সঙ্গী সূরাটি শেখায় আখিরাতের বিপদ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Clearer Than the Morning",
          "bn": "ভোরের আলোর চেয়েও স্পষ্ট"
        },
        "p": [
          {
            "en": "Most of the named authorities read al-falaq as the daybreak. At-Tabari gives it from Ibn Abbas, by the chain Ibn Kathir and al-Baghawi call al-Awfi's, and from al-Hasan, Sa'id ibn Jubayr, Jabir ibn Abdullah and Mujahid; Qatada says the falaq of the day, or of the morning. Al-Baghawi calls it the view of most commentators, and the Muyassar gives the gloss in a short clause: wa-huwa al-subh, and it is the morning.",
            "bn": "নাম ধরে যাঁদের মত পাওয়া যায়, তাঁদের বেশির ভাগ আল-ফালাক বুঝেছেন ভোর হিসেবে। তাবারী এ মত আনেন ইবন আব্বাস (রাঃ) থেকে, যে সূত্রকে ইবন কাসীর ও বাগাভী বলেন আওফীর বর্ণনা। আরও আনেন হাসান, সাঈদ ইবন জুবাইর, জাবির ইবন আবদুল্লাহ (রাঃ) ও মুজাহিদ থেকে। কাতাদার ভাষায়, দিনের ফালাক, বা ভোরের ফালাক। বাগাভী বলেন, এটাই অধিকাংশ তাফসীরকারের মত। আর মুয়াসসার ছোট্ট এক বাক্যে বলে দেয়: ওয়া হুয়াস সুবহ, আর তা হলো ভোর।"
          },
          {
            "en": "Two kinds of support are offered. At-Tabari says falaq in Arab speech is the cleaving of morning, and quotes the saying: clearer than the falaq of morning. When Ibn Zayd was asked whether it meant the falaq of morning, he said yes and recited faliqu al-isbah, Cleaver of the daybreak, who made the night for rest, from 6:96. Ibn Kathir reports al-Qurazi, Ibn Zayd and Ibn Jarir (at-Tabari) saying our verse is like that one; al-Baghawi offers it as proof, and Ma'arif al-Qur'an sets the same verse beside ours.",
            "bn": "এ মতের পক্ষে দুই ধরনের সমর্থন আসে। তাবারী বলেন, আরবদের কথায় ফালাক মানে ভোরের ফাটল, আর তিনি প্রবাদটি উদ্ধৃত করেন: ভোরের ফালাকের চেয়েও স্পষ্ট। ইবন যায়দকে যখন জিজ্ঞেস করা হলো, এর মানে কি ভোরের ফালাক, তিনি বললেন হ্যাঁ, তারপর পড়লেন ৬:৯৬ আয়াতের ফালিকুল ইসবাহ: তিনি প্রভাত চিরে আনেন, আর রাতকে বানিয়েছেন বিশ্রামের সময়। ইবন কাসীর জানান, কুরাযী, ইবন যায়দ ও ইবন জারীর (তাবারী) বলেছেন, আমাদের আয়াত ওই আয়াতেরই মতো। বাগাভী একে প্রমাণ হিসেবে পেশ করেন, আর মাআরিফুল কুরআনও একই আয়াত আমাদের আয়াতের পাশে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Place Inside the Fire",
          "bn": "আগুনের ভেতরের এক স্থান"
        },
        "p": [
          {
            "en": "Another group reads al-falaq as a place in Hell, named differently. At-Tabari gives a prison in Hell from Ibn Abbas, by two chains that each pass through an unnamed narrator; al-Qurtubi assigns the prison to Ibn Abbas, and al-Baghawi reports it with the words it is narrated. A pit in Hell is as-Suddi's word in at-Tabari and Sa'id ibn Jubayr's in al-Qurtubi, and Ibn Kathir has it from Zayd ibn Ali through his forefathers: a covered pit at the bottom of Hell. Al-Kalbi, in al-Baghawi and al-Qurtubi, says a valley in Hell.",
            "bn": "আরেক দল আল-ফালাক বুঝেছেন জাহান্নামের এক স্থান হিসেবে, যদিও নাম দেন ভিন্ন ভিন্ন। তাবারী ইবন আব্বাস (রাঃ) থেকে আনেন জাহান্নামের এক কারাগারের কথা, দুটি সূত্রে, যার প্রতিটিতে একজন বর্ণনাকারীর নাম নেই। কুরতুবী কারাগারের মতটি ইবন আব্বাসের বলে উল্লেখ করেন, আর বাগাভী আনেন 'বর্ণিত আছে' বলে। জাহান্নামের এক কূপ, এ কথা তাবারীর বর্ণনায় সুদ্দীর, কুরতুবীর বর্ণনায় সাঈদ ইবন জুবাইরের। ইবন কাসীর এটা আনেন যায়দ ইবন আলী থেকে, তাঁর পূর্বপুরুষদের সূত্রে: জাহান্নামের তলদেশে ঢাকনা দেওয়া এক কূপ। বাগাভী ও কুরতুবীর বর্ণনায় কালবী বলেন, জাহান্নামের এক উপত্যকা।"
          },
          {
            "en": "A house in Hell whose opening makes the people of the Fire cry out: at-Tabari has it from an unnamed Companion and from Ka'b, whom Ibn Kathir names Ka'b al-Ahbar; al-Qurtubi gives it to Ubayy ibn Ka'b. Abu Abd al-Rahman al-Hubuli calls al-falaq one of the names of Hell; Abdullah ibn Umar, in al-Qurtubi, says a tree in the Fire. At-Tabari also carries a saying attributed to the Prophet ﷺ, through Abu Hurayra, that al-falaq is a covered pit in Hell. Ibn Kathir calls it munkar, its chain gharib, its attribution to the Prophet ﷺ not sound.",
            "bn": "জাহান্নামের এমন এক ঘর, যা খোলা হলে আগুনের অধিবাসীরা চিৎকার করে ওঠে। তাবারী এটা আনেন নাম-না-জানা এক সাহাবী থেকে, আর কা'ব থেকে, যাঁকে ইবন কাসীর বলেন কা'ব আল-আহবার। কুরতুবী অবশ্য কথাটা উবাই ইবন কা'ব (রাঃ)-এর বলে উল্লেখ করেন। আবু আবদির রহমান আল-হুবুলী বলেন, আল-ফালাক জাহান্নামের নামগুলোর একটি। কুরতুবীর বর্ণনায় আবদুল্লাহ ইবন উমর (রাঃ) বলেন, আগুনের ভেতরের এক গাছ। তাবারী আবু হুরাইরা (রাঃ)-এর সূত্রে নবী ﷺ-এর নামে একটি কথাও আনেন: আল-ফালাক জাহান্নামের ঢাকা এক কূপ। ইবন কাসীর একে মুনকার বলেন, এর সনদকে গরীব বলেন, আর নবী ﷺ-এর কথা হিসেবে একে সহীহ মানেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whatever Breaks Open",
          "bn": "যা কিছু ফেটে বেরোয়"
        },
        "p": [
          {
            "en": "A third reading widens the word to everything. Ali ibn Abi Talha reports from Ibn Abbas that al-falaq is al-khalq, creation, so that the verse means: I seek refuge in the Lord of creation. At-Tabari gives it, Ibn Kathir too, and al-Baghawi calls it al-Walibi's report from Ibn Abbas. Ibn Kathir gives ad-Dahhak's version: Allah commanded His Prophet to seek refuge from all of creation.",
            "bn": "তৃতীয় পাঠ শব্দটিকে ছড়িয়ে দেয় সবকিছুর উপর। আলী ইবন আবী তালহা ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, আল-ফালাক মানে আল-খালক, সৃষ্টি। তাহলে আয়াতের অর্থ দাঁড়ায়: আমি সৃষ্টির রবের কাছে আশ্রয় চাই। তাবারী এ বর্ণনা আনেন, ইবন কাসীরও আনেন, আর বাগাভী একে বলেন ইবন আব্বাস থেকে ওয়ালিবীর বর্ণনা। ইবন কাসীর দাহহাকের ভাষ্য দেন এভাবে: আল্লাহ তাঁর নবীকে গোটা সৃষ্টি থেকে আশ্রয় চাইতে আদেশ করেছেন।"
          },
          {
            "en": "Others name what splits. Al-Qurazi, in at-Tabari, reads the verse as Cleaver of the grain and the date-stone, Cleaver of the daybreak, and as-Sa'di's entire gloss is those two phrases. Al-Qurtubi lists more: mountains and rocks that split open with water; the womb that splits open with living things; and everything that splits open from all He created, animals, morning, grain, date-stones and plants, which he gives from al-Hasan and others. Then, in his own voice: this view is supported by the word's derivation, for falaq is splitting.",
            "bn": "অন্যেরা নাম ধরে বলেন কী কী ফেটে বের হয়। তাবারীর বর্ণনায় কুরাযী আয়াতটি পড়েন এভাবে: শস্যদানা ও খেজুরের আঁটি চিরে অঙ্কুর বের করেন যিনি, প্রভাত চিরে আনেন যিনি। সা'দীর পুরো ব্যাখ্যাই এই দুটি কথা। কুরতুবী তালিকা আরও লম্বা করেন: পাহাড় ও পাথর, যা ফেটে পানি বের হয়; মাতৃগর্ভ, যা ফেটে প্রাণী বের হয়; আর সৃষ্টির যা কিছু ফেটে বের হয় তার সবই, যেমন প্রাণী, ভোর, শস্যদানা, আঁটি আর উদ্ভিদ। এ মত তিনি আনেন হাসান ও অন্যদের থেকে। তারপর নিজের কথায় বলেন, শব্দের মূল এ মতের পক্ষে সাক্ষ্য দেয়, কারণ ফালাক মানেই চিরে ফেলা।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Each Weighing Lands",
          "bn": "কে কোন মতে থামেন"
        },
        "p": [
          {
            "en": "Those who weigh the readings do not settle in one place. Al-Baghawi says the first, the morning, is the well-known view. Ibn Kathir quotes Ibn Jarir (at-Tabari) as holding the first view correct, that it is the falaq of morning, and adds: this is what is correct, and it is the choice of al-Bukhari in his Sahih. Al-Qurtubi, as seen, finds the derivation on the side of all that splits.",
            "bn": "যাঁরা মতগুলো ওজন করেছেন, তাঁরা সবাই একই জায়গায় থামেননি। বাগাভী বলেন, প্রথম মতটি, অর্থাৎ ভোর, এটাই প্রসিদ্ধ। ইবন কাসীর ইবন জারীর (তাবারী)-এর বরাতে বলেন, প্রথম মতটিই সঠিক, অর্থাৎ ভোরের ফালাক। তারপর যোগ করেন: এটাই সঠিক, আর বুখারী তাঁর সহীহ গ্রন্থে এটাই বেছে নিয়েছেন। আর কুরতুবী, আগেই যেমন দেখা গেছে, শব্দমূলকে পান সেই মতের পক্ষে, যেখানে ফালাক মানে ফেটে বের হওয়া সবকিছু।"
          },
          {
            "en": "The closing paragraph of the at-Tabari text consulted for this verse deserves to be heard in full. He says that falaq in Arab speech is the cleaving of morning, and that it is possible Hell holds a prison named falaq. Since Allah set no sign that He meant one thing called falaq rather than another, and He is Lord of everything He created, the verse must mean everything that bears the name, for He is Lord of all of it.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা তাবারীর পাঠের শেষ অনুচ্ছেদটি পুরোটা শোনার মতো। তিনি বলেন, আরবদের কথায় ফালাক মানে ভোরের ফাটল। আবার জাহান্নামে ফালাক নামে কোনো কারাগার থাকাও অসম্ভব নয়। ফালাক নামের জিনিসগুলোর মধ্যে আল্লাহ বিশেষ একটিকেই বুঝিয়েছেন, অন্যগুলোকে নয়, এমন কোনো আলামত তিনি রাখেননি। আর তিনি তো নিজের সৃষ্ট সবকিছুর রব। তাই আয়াতে ফালাক নামের সবকিছুই বোঝানো হয়েছে, কারণ সবকিছুরই রব তিনি।"
          },
          {
            "en": "Why is Allah named here as Lord of al-falaq? At-Tabari's answer is the one just given: He is Lord of everything the word names. Ma'arif al-Qur'an, citing Mazhari, offers a reason it marks with presumably: the darkness of night often brings evils and difficulties, and daylight removes them, so the attribute points to the fact that whoever seeks protection in Allah, He will remove afflictions from him. Neither answer is set above the other here; each stands as its author gives it.",
            "bn": "এখানে আল্লাহকে কেন ফালাকের রব বলে ডাকা হলো? তাবারীর জবাব এইমাত্র দেখা গেল: শব্দটি যা কিছু বোঝায়, তিনি সে সবকিছুর রব। মাআরিফুল কুরআন মাযহারীর বরাতে একটি কারণ দেয়, তবে 'সম্ভবত' বলে: রাতের অন্ধকার প্রায়ই অনিষ্ট আর বিপদ ডেকে আনে, দিনের আলো সেগুলো সরিয়ে দেয়। তাই এ গুণটি ইঙ্গিত করে, যে আল্লাহর কাছে আশ্রয় চায়, তিনি তার বিপদ দূর করে দেন। এ লেখা কোনো জবাবকে অন্যটির ওপরে রাখে না। প্রত্যেকটি রইল তার লেখক যেভাবে দিয়েছেন, সেভাবেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Report Tied to the Surah",
          "bn": "সূরার সঙ্গে জোড়া এক বর্ণনা"
        },
        "p": [
          {
            "en": "Al-Qurtubi, al-Baghawi and Ma'arif al-Qur'an tie this surah and the companion surah to a report that the Prophet ﷺ was affected by magic worked by a man named Labid ibn al-A'sam; Ibn Kathir's abridged English also discusses it. Al-Qurtubi says it is established in the two Sahihs, from A'isha, that it reached the point where it seemed to him he was doing a thing he was not doing. Then he told her Allah had answered him: two angels named the man, the comb, the hair and the well, and he went and took it out.",
            "bn": "কুরতুবী, বাগাভী ও মাআরিফুল কুরআন এ সূরা আর তার সঙ্গী সূরাটিকে জুড়ে দেন একটি বর্ণনার সঙ্গে: লাবীদ ইবনুল আ'সাম নামের এক ব্যক্তি নবী ﷺ-এর উপর জাদু করেছিল, আর তার প্রভাব তাঁর উপর পড়েছিল। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও এ প্রসঙ্গ আলোচনা করে। কুরতুবী বলেন, আয়েশা (রাঃ)-এর বর্ণনায় দুই সহীহ গ্রন্থে প্রমাণিত যে প্রভাবটা এমন পর্যায়ে পৌঁছেছিল যে তাঁর মনে হতো তিনি কোনো কাজ করছেন, অথচ তা করছিলেন না। পরে তিনি আয়েশাকে জানান, আল্লাহ তাঁর প্রশ্নের জবাব দিয়েছেন। দুজন ফেরেশতা লোকটির নাম, চিরুনি, চুল আর কূপের কথা বলে দেন। তিনি গিয়ে জিনিসটা বের করে আনেন।"
          },
          {
            "en": "Al-Qurtubi marks where the Sahih wording ends. What follows he gives from Ibn Abbas: the well was drained, a string was found tied in eleven knots pierced with needles, and Allah revealed these two surahs, eleven verses for the eleven knots; as each verse was recited a knot came loose. Al-Baghawi reports from Ibn Abbas and A'isha that the two surahs were revealed about this, and gives the eleven knots from Muqatil and al-Kalbi. Ma'arif al-Qur'an gives the knots in a further narration and says these narratives are adapted from Ibn Kathir.",
            "bn": "সহীহের পাঠ কোথায় শেষ, কুরতুবী তা চিহ্নিত করে দেন। এরপরের অংশ তিনি আনেন ইবন আব্বাস (রাঃ) থেকে: কূপের পানি সেঁচে ফেলা হলো, পাওয়া গেল সুতায় বাঁধা ১১টি গিঁট, প্রতিটিতে সুঁই গাঁথা। তখন আল্লাহ এ দুটি সূরা নাজিল করলেন, যার আয়াত-সংখ্যা ১১, গিঁটের সংখ্যার সমান। এক একটি আয়াত পড়া হতো, আর একটি করে গিঁট খুলে যেত। বাগাভী ইবন আব্বাস ও আয়েশা (রাঃ) থেকে বর্ণনা করেন যে সূরা দুটি এ ঘটনা উপলক্ষে নাজিল হয়েছিল, আর ১১টি গিঁটের কথা আনেন মুকাতিল ও কালবী থেকে। মাআরিফুল কুরআন গিঁটের কথা আনে আরেকটি বর্ণনায়, আর জানায় এসব বর্ণনা ইবন কাসীর থেকে নেওয়া।"
          },
          {
            "en": "On where it came down, al-Qurtubi says it is Makkan in the view of al-Hasan, Ikrima, Ata and Jabir ibn Zayd, and Madinan in one of Ibn Abbas's two views and in Qatada's; al-Baghawi and the Arabic Ibn Kathir call it Madinan. Inside the report, when A'isha asked why he had not brought the thing out, in al-Baghawi, or the Companions asked to kill the man, in al-Qurtubi, the Prophet ﷺ answered that Allah had cured him and that he disliked stirring up evil among people.",
            "bn": "সূরাটি কোথায় নাজিল, তা নিয়ে মতভেদ আছে। কুরতুবী বলেন, হাসান, ইকরিমা, আতা ও জাবির ইবন যায়দের মতে এটি মাক্কী। আর ইবন আব্বাস (রাঃ)-এর দুটি মতের একটি অনুযায়ী এবং কাতাদার মতে এটি মাদানী। বাগাভী ও আরবি ইবন কাসীর একে মাদানী বলেন। বর্ণনার ভেতরে আরেকটি কথা আছে। বাগাভীর বর্ণনায় আয়েশা (রাঃ) জানতে চান, জিনিসটা তিনি বের করলেন না কেন। কুরতুবীর বর্ণনায় সাহাবীরা লোকটিকে হত্যার অনুমতি চান। দুই জায়গাতেই নবী ﷺ-এর জবাব: আল্লাহ তাঁকে আরোগ্য দিয়েছেন, আর মানুষের মধ্যে অনিষ্ট উসকে দেওয়া তিনি অপছন্দ করেন।"
          },
          {
            "en": "On what magic is, al-Qurtubi refers the reader to his discussion under al-Baqara and declines to repeat it. Ma'arif al-Qur'an treats the episode as an illness acting through physical causes, from which it says no prophet was immune, and also refers to its al-Baqara volume. This article adds no view of its own on either question. The report names one man of the past, and this verse licenses nothing against any living person or community; the refuge it teaches is sought from evil, not from a people.",
            "bn": "জাদু আসলে কী, এ প্রশ্নে কুরতুবী পাঠককে পাঠিয়ে দেন সূরা বাকারায় তাঁর আলোচনায়, এখানে আর তা পুনরাবৃত্তি করেন না। মাআরিফুল কুরআনের চোখে ঘটনাটি এক অসুস্থতা, যা কাজ করেছে শারীরিক কারণের পথ ধরে। তার মতে এমন অসুখ থেকে কোনো নবীই মুক্ত ছিলেন না। সেও বিস্তারিত জানতে বাকারার খণ্ড দেখতে বলে। এ দুই প্রশ্নের কোনোটিতেই এ লেখা নিজের কোনো মত যোগ করে না। বর্ণনাটি অতীতের একজন মানুষের নাম নেয়। জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। এ আয়াত যে আশ্রয় শেখায়, তা অনিষ্ট থেকে, কোনো জনগোষ্ঠী থেকে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Recited at Night and After Prayer",
          "bn": "রাতে ও নামাজের পরে পাঠ"
        },
        "p": [
          {
            "en": "Among the reports Ibn Kathir gathers on the surah's standing is Uqba ibn Amir's, which, he notes, Muslim records by more than one chain. In the published English of Sahih Muslim 814b: 'Uqba b. 'Amir reported: The Messenger of Allah (ﷺ) said to me: There have been sent down to me verses the like of which had never been seen before. They are the Mu'awwadhatain.",
            "bn": "সূরাটির মর্যাদা নিয়ে ইবন কাসীর যেসব বর্ণনা একত্র করেন, তার একটি উকবা ইবন আমির (রাঃ)-এর। ইবন কাসীর জানান, মুসলিম এটি একটির বেশি সূত্রে এনেছেন। সহীহ মুসলিম ৮১৪খ-এর প্রকাশিত ইংরেজির অনুবাদ: উকবা ইবন আমির (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ আমাকে বললেন: আমার উপর এমন কিছু আয়াত নাজিল হয়েছে, যার মতো আয়াত আগে কখনো দেখা যায়নি। সেগুলো হলো মুআওয়িযাতাইন।"
          },
          {
            "en": "Ibn Kathir also points back to A'isha's report of the Prophet's ﷺ practice at night, which the reflection on 2:102 in this module already gives. In the published English of Sahih al-Bukhari 5017: Narrated 'Aisha: Whenever the Prophet (ﷺ) went to bed every night, he used to cup his hands together and blow over it after reciting Surat Al-Ikhlas, Surat Al-Falaq and Surat An-Nas, and then rub his hands over whatever parts of his body he was able to rub, starting with his head, face and front of his body. He used to do that three times.",
            "bn": "রাতে নবী ﷺ কী করতেন, আয়েশা (রাঃ)-এর সে বর্ণনার দিকেও ইবন কাসীর ইঙ্গিত করেন। এ মডিউলে ২:১০২ আয়াতের আলোচনায় বর্ণনাটি আগেই এসেছে। সহীহ বুখারী ৫০১৭-এর প্রকাশিত ইংরেজির অনুবাদ: আয়েশা (রাঃ) বর্ণনা করেন, প্রতি রাতে নবী ﷺ যখন বিছানায় যেতেন, দুই হাতের তালু একত্র করতেন এবং সূরা ইখলাস, সূরা ফালাক ও সূরা নাস পড়ে তাতে ফুঁ দিতেন। তারপর শরীরের যতটুকু পারতেন, দুই হাত বুলিয়ে নিতেন, শুরু করতেন মাথা, মুখমণ্ডল আর শরীরের সামনের দিক থেকে। এমনটি তিনি করতেন তিনবার।"
          },
          {
            "en": "On recitation after prayer, Ibn Kathir cites Uqba's report through Ali ibn Rabah, which at-Tirmidhi also records. In the published English of Jami' at-Tirmidhi 2903: Narrated 'Uqbah bin 'Amir: \"The Messenger of Allah (ﷺ) ordered me to recite Al-Mu'awwidhatain at the end of every Salat.\" The published text gives at-Tirmidhi's verdict as hasan gharib; Ibn Kathir reports him calling it gharib. The verse itself ends at the Lord of al-falaq. What refuge is sought from begins in 113:2, and the companion surah opens with the same two words.",
            "bn": "নামাজের পরে পড়া নিয়ে ইবন কাসীর আনেন আলী ইবন রাবাহের সূত্রে উকবা (রাঃ)-এর বর্ণনা, যা তিরমিযীও বর্ণনা করেছেন। জামি তিরমিযী ২৯০৩-এর প্রকাশিত ইংরেজির অনুবাদ: উকবা ইবন আমির (রাঃ) বর্ণনা করেন, \"আল্লাহর রাসূল ﷺ আমাকে প্রত্যেক নামাজের শেষে আল-মুআওয়িযাতাইন পড়ার আদেশ দিয়েছেন।\" প্রকাশিত পাঠে তিরমিযীর রায় হাসান গরীব। ইবন কাসীর জানান, তিরমিযী একে গরীব বলেছেন। আয়াতটি নিজে থামে ফালাকের রবে এসে। কিসের অনিষ্ট থেকে আশ্রয়, সে কথা শুরু হয় ১১৩:২-এ। আর সঙ্গী সূরাটিও শুরু হয় একই দুটি শব্দে।"
          }
        ]
      }
    ]
  },
  "113:3": {
    "sections": [
      {
        "h": {
          "en": "One Evil Named From Many",
          "bn": "সবকিছুর পরে একটির নাম"
        },
        "p": [
          {
            "en": "Wa-min sharri ghasiqin idha waqab: and from the evil of a ghasiq when it waqaba. The verse before it, 113:2, had already asked refuge from the evil of all that He created. As-Sa'di marks what happens next in a short phrase: he specified after he had made it general. The surah now names particular evils inside that whole, and this verse is the first of them. The two that follow, the blowers on knots in 113:4 and the envier in 113:5, have their own pages.",
            "bn": "ওয়া মিন শাররি গাসিকিন ইযা ওয়াকাব: আর গাসিকের অনিষ্ট থেকে, যখন তা ওয়াকাব করে। আগের আয়াত, ১১৩:২, আল্লাহর সৃষ্ট সবকিছুর অনিষ্ট থেকে আশ্রয় চেয়ে ফেলেছে। এরপর কী ঘটে, সা'দী তা ছোট্ট এক কথায় ধরিয়ে দেন: সাধারণভাবে বলার পর তিনি নির্দিষ্ট করলেন। সূরাটি এবার সেই সমগ্রের ভেতর থেকে আলাদা আলাদা অনিষ্টের নাম নেয়, আর এ আয়াতে আসে প্রথমটি। পরের দুটি, ১১৩:৪ আয়াতে গিরায় ফুঁক দেওয়া জাদুকারিণীরা আর ১১৩:৫ আয়াতে হিংসুক, তাদের আলোচনা নিজ নিজ পাতায়।"
          },
          {
            "en": "Ma'arif al-Qur'an makes the same observation at more length. It says the general verse would have been sufficient to guard against all mischief, yet three particular forms of evil are singled out because they often bring calamity. It adds a detail about their shape: the first and the third carry a limiting clause. The dark is named with idha waqab, when it settles, and the envier with idha hasad, when he envies, while the blowers on knots are left without one. What that limit means is taken up further on.",
            "bn": "মাআরিফুল কুরআন একই কথা আরেকটু বিস্তারে বলে। তার মতে সাধারণ আয়াতটিই সব অনিষ্ট থেকে রক্ষার জন্য যথেষ্ট ছিল। তবু তিনটি বিশেষ অনিষ্ট আলাদা করে বলা হয়েছে, কারণ বিপদ প্রায়ই এগুলো থেকেই আসে। গড়ন নিয়েও সে একটি খুঁটিনাটি যোগ করে। প্রথম আর তৃতীয়টির সঙ্গে একটি শর্ত জোড়া আছে। আঁধারের সঙ্গে ইযা ওয়াকাব, যখন তা ছেয়ে যায়; হিংসুকের সঙ্গে ইযা হাসাদ, যখন সে হিংসা করে। গিরায় ফুঁক দেওয়ার বেলায় এমন কোনো শর্ত নেই। শর্তটির অর্থ কী, সে আলোচনা সামনে আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Darkness That Comes In",
          "bn": "যে আঁধার ভেতরে ঢোকে"
        },
        "p": [
          {
            "en": "At-Tabari opens with a paraphrase: from the evil of something dark when it enters and falls upon us with its darkness. He gives the verb in use: ghasaqa al-layl yaghsiqu ghusuqan, said of the night when it has grown dark. Al-Qurtubi defines al-ghasaq as the first darkness of the night, quotes two lines of poetry in which the night has turned ghasiq, and adds that anything black is ghasaq. The noun meets the reader again in 17:78, where the prayer runs to the ghasaq of the night.",
            "bn": "তাবারী শুরু করেন অর্থ খুলে বলে: অন্ধকার কোনো কিছুর অনিষ্ট থেকে, যখন তা ঢুকে পড়ে আর নিজের আঁধার নিয়ে আমাদের ওপর চড়াও হয়। ক্রিয়াটির ব্যবহারও তিনি দেখান: গাসাকাল লাইলু ইয়াগসিকু গুসূকান, রাত অন্ধকার হয়ে এলে আরবরা এভাবে বলে। কুরতুবীর সংজ্ঞায় গাসাক হলো রাতের প্রথম অন্ধকার। রাত গাসিক হয়ে এসেছে, এমন দুটি কবিতার চরণ তিনি উদ্ধৃত করেন। সঙ্গে বলেন, কালো যেকোনো জিনিসই গাসাক। শব্দটি পাঠকের সামনে আবার আসে ১৭:৭৮ আয়াতে, যেখানে নামাজের সময় গিয়ে ঠেকে রাতের গাসাক পর্যন্ত।"
          },
          {
            "en": "The second word, waqab, drew more answers. Al-Qurtubi lists them: it darkened, from Ibn 'Abbas; it entered, from ad-Dahhak; it went, from Qatada; it became still, from Yaman ibn Ri'ab; and, under the words it is said, it descended, as in the phrase the punishment waqaba upon the unbelievers. At-Tabari has Mujahid saying idha dakhala, when it enters, and Ibn 'Abbas, by another chain, idha aqbal, when it comes on. Ma'arif al-Qur'an takes the root to mean darkness spreading over everything, completely and intensely.",
            "bn": "দ্বিতীয় শব্দ ওয়াকাব নিয়ে উত্তর এসেছে বেশি। কুরতুবী সেগুলো সাজিয়ে দেন। ইবন আব্বাস (রাঃ) বলেন, অন্ধকার হলো। যাহহাক বলেন, ঢুকল। কাতাদা বলেন, চলে গেল। ইয়ামান ইবন রিআব বলেন, স্থির হলো। আর 'বলা হয়' কথাটি দিয়ে আনা আরেক মত: নেমে এল, যেমন বলা হয় কাফিরদের ওপর আযাব ওয়াকাব করল। তাবারীর বর্ণনায় মুজাহিদ বলেন ইযা দাখালা, যখন ঢোকে। আরেক সূত্রে ইবন আব্বাস (রাঃ) বলেন ইযা আকবালা, যখন এগিয়ে আসে। মাআরিফুল কুরআনের মতে ধাতুটির অর্থ অন্ধকার পুরোপুরি ও গাঢ়ভাবে সবকিছু ছেয়ে ফেলা।"
          },
          {
            "en": "One gloss met an objection. At-Tabari reports Qatada's when it goes and answers it in his own voice: he does not know that sense of the word in the speech of the Arabs, where the known meaning of waqaba is entered. Al-Qurtubi, as shown below, prefers a related report from Qatada, when it disappears, and gives a reason. The two scholars do not settle the word the same way, and their difference is kept here as each of them states it.",
            "bn": "একটি ব্যাখ্যা আপত্তির মুখে পড়েছে। তাবারী কাতাদার 'চলে গেল' অর্থটি বর্ণনা করে নিজেই তার জবাব দেন। আরবদের ভাষায় শব্দটির এমন অর্থ তাঁর জানা নেই। তাদের কথায় ওয়াকাবের পরিচিত অর্থ ঢুকে পড়া। অন্যদিকে কুরতুবী, যেমনটা সামনে আসবে, কাতাদার কাছাকাছি আরেকটি বর্ণনা, 'অদৃশ্য হলো', বেছে নেন এবং তার কারণও বলেন। দুই আলেম শব্দটির মীমাংসা একভাবে করেননি। তাঁদের মতভেদ এখানে রাখা হলো, যিনি যেভাবে বলেছেন সেভাবেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Night Advancing From the East",
          "bn": "পুব দিক থেকে এগোনো রাত"
        },
        "p": [
          {
            "en": "The largest group takes the ghasiq to be the night. At-Tabari gives it with chains: Ibn 'Abbas said, the night; al-Hasan said, the first of the night when it grows dark, and in other reports, the night when it comes on; Mujahid said, the night, and for when it waqaba, when it enters. Ibn Kathir adds names in a single line: Ibn 'Abbas, Muhammad ibn Ka'b al-Qurazi, ad-Dahhak, Khusayf, al-Hasan and Qatada said it is the night when it advances with its darkness. Al-Qurtubi names Ibn 'Abbas, ad-Dahhak, Qatada and as-Suddi, among others.",
            "bn": "সবচেয়ে বড় দলটির মতে গাসিক মানে রাত। তাবারী সনদসহ তা উল্লেখ করেন। ইবন আব্বাস (রাঃ) বলেন, রাত। হাসান বলেন, রাতের শুরু, যখন অন্ধকার নামে; অন্য বর্ণনায়, রাত যখন এগিয়ে আসে। মুজাহিদ বলেন, রাত; আর ইযা ওয়াকাব মানে যখন ঢোকে। ইবন কাসীর এক লাইনে আরও নাম যোগ করেন: ইবন আব্বাস (রাঃ), মুহাম্মাদ ইবন কা'ব কুরাযী, যাহহাক, খুসাইফ, হাসান ও কাতাদা বলেন, এ হলো রাত, যখন তা নিজের আঁধার নিয়ে এগিয়ে আসে। কুরতুবী অন্যদের সঙ্গে ইবন আব্বাস (রাঃ), যাহহাক, কাতাদা ও সুদ্দীর নাম নেন।"
          },
          {
            "en": "Inside that reading, Mujahid fixes a moment. Ibn Kathir reports him: ghasiq is the night, and idha waqab is the setting of the sun, and notes that al-Bukhari mentions this from him. Al-Baghawi gives Ibn 'Abbas a fuller picture: the night when it comes on with its darkness from the east, enters everything and grows dark. Muqatil, in al-Baghawi, speaks of the night's blackness entering the light of day. Al-Muyassar puts it simply: a night of intense darkness when it enters and penetrates, together with the evils and harmful things in it.",
            "bn": "এই ব্যাখ্যার ভেতরেও মুজাহিদ একটি নির্দিষ্ট মুহূর্ত ধরেন। ইবন কাসীর তাঁর কথা বর্ণনা করেন: গাসিক হলো রাত, আর ইযা ওয়াকাব হলো সূর্য ডোবা। সঙ্গে জানান, বুখারী তাঁর এ কথা উল্লেখ করেছেন। বাগাভীর বর্ণনায় ইবন আব্বাস (রাঃ)-এর ছবিটা আরও পূর্ণ: রাত যখন পুব দিক থেকে আঁধার নিয়ে এগিয়ে আসে, সবকিছুর ভেতরে ঢুকে পড়ে আর অন্ধকার হয়ে যায়। বাগাভীতে মুকাতিল বলেন, রাতের কালো দিনের আলোর ভেতরে ঢুকে পড়ার কথা। মুয়াসসার সহজ করে বলে: গাঢ় অন্ধকার রাত, যখন তা ঢুকে গভীরে ছড়িয়ে পড়ে, আর তার ভেতরের সব অনিষ্ট ও কষ্টদায়ক জিনিস।"
          }
        ]
      },
      {
        "h": {
          "en": "Sunset, a Star, a Serpent",
          "bn": "সূর্যাস্ত, তারা আর সাপ"
        },
        "p": [
          {
            "en": "A second group places the ghasiq at the edge of the day. Ibn Kathir reports az-Zuhri: the sun when it sets; al-Qurtubi gives the same from Ibn Shihab. At-Tabari has two reports from Muhammad ibn Ka'b al-Qurazi: the day when it enters the night, and the setting of the sun when the night comes. These stay close to the night reading. They simply fix the dark at the moment it begins, when the light is going and the night has not yet fully come in.",
            "bn": "দ্বিতীয় দলটি গাসিককে রাখে দিনের কিনারায়। ইবন কাসীর যুহরীর কথা বর্ণনা করেন: সূর্য, যখন তা অস্ত যায়। কুরতুবী একই কথা আনেন ইবন শিহাবের সূত্রে। তাবারী মুহাম্মাদ ইবন কা'ব কুরাযী থেকে দুটি বর্ণনা দেন: দিন, যখন তা রাতের ভেতরে ঢোকে; আর সূর্য ডোবা, যখন রাত আসে। এগুলো রাতের ব্যাখ্যা থেকে খুব দূরে যায় না। শুধু আঁধারকে বেঁধে দেয় তার শুরুর মুহূর্তে, যখন আলো সরে যাচ্ছে অথচ রাত এখনো পুরো নামেনি।"
          },
          {
            "en": "A third group says a star. At-Tabari gives Abu Hurayra, through Abu l-Muhazzim: a star. Ibn Zayd reports a belief: the Arabs used to say the ghasiq is the setting of the Pleiades, and that sickness and plague increased when it set and lifted when it rose. Ibn Kathir, al-Qurtubi and al-Baghawi relay the same. It is given here as what the Arabs said, and nothing in it is endorsed. At-Tabari also carries a chain that raises the words the star is the ghasiq to the Prophet ﷺ; Ibn Kathir says its raising to him is not sound.",
            "bn": "তৃতীয় দলটি বলে, তারা। তাবারী আবুল মুহায্যিমের সূত্রে আবু হুরাইরা (রাঃ)-এর কথা আনেন: একটি তারা। ইবন যায়দ একটি বিশ্বাসের কথা বর্ণনা করেন। আরবরা বলত, গাসিক হলো সুরাইয়া নক্ষত্রপুঞ্জের অস্ত যাওয়া। তাদের ধারণা ছিল, তা অস্ত গেলে রোগ আর মহামারি বাড়ে, উদিত হলে কমে যায়। ইবন কাসীর, কুরতুবী ও বাগাভী একই কথা উল্লেখ করেন। কথাটি এখানে আরবদের ধারণা হিসেবেই আনা হলো, এর কোনো কিছুকে সমর্থন করা হচ্ছে না। তাবারী এমন একটি সনদও আনেন, যা 'তারাই গাসিক' কথাটিকে নবী ﷺ পর্যন্ত পৌঁছে দেয়। ইবন কাসীর বলেন, নবী ﷺ পর্যন্ত এর পৌঁছানো সহীহ নয়।"
          },
          {
            "en": "Al-Qurtubi gathers the remaining views, each under the words it is said. The first makes the ghasiq a snake when it bites: its fang is the ghasiq, because venom ghasaqa, flows, from it, and waqaba is the fang entering the person bitten. Another makes it any attacker that does harm, whatever it may be, taken from ghasaqat al-qarha, the wound ran with pus. And al-Qutabi reads it as the moon: when the moon waqaba, it enters its sahur, a kind of sheath around it, and that is when it is eclipsed.",
            "bn": "বাকি মতগুলো কুরতুবী একত্র করেন, প্রতিটির আগে 'বলা হয়' কথাটি জুড়ে। এক মতে গাসিক হলো সাপ, যখন তা কামড়ায়। তার বিষদাঁতই গাসিক, কারণ বিষ সেখান থেকে গাসাকা করে, মানে ঝরে পড়ে। আর ওয়াকাব মানে দাঁতটি দংশিত মানুষের দেহে ঢুকে যাওয়া। আরেক মতে গাসিক হলো ক্ষতি করে এমন যেকোনো আক্রমণকারী, সে যা-ই হোক। এ অর্থ এসেছে গাসাকাতিল কারহা কথাটি থেকে, অর্থাৎ ক্ষত থেকে পুঁজ গড়াল। আর কুতাবী একে চাঁদ বলে পড়েন। চাঁদ যখন ওয়াকাব করে, তখন সে ঢুকে পড়ে তার সাহূরে, যা তার চারপাশে খাপের মতো। আর সেটাই চাঁদগ্রহণের সময়।"
          }
        ]
      },
      {
        "h": {
          "en": "Looking Up at the Moon",
          "bn": "চাঁদের দিকে চোখ তুলে"
        },
        "p": [
          {
            "en": "The moon reading has a hadith behind it. In Jami' at-Tirmidhi 3366, 'A'isha narrates that the Prophet ﷺ looked at the moon and said: \"O 'A'isha, seek refuge with Allah from the evil of this, for this is the ghasiq when it waqaba.\" At-Tirmidhi grades it hasan sahih. Ibn Kathir calls this narration the mainstay of those who hold the moon view, and notes that at-Tirmidhi and an-Nasa'i carry it in the tafsir books of their Sunans.",
            "bn": "চাঁদের ব্যাখ্যার পেছনে একটি হাদীস আছে। জামে তিরমিযীর ৩৩৬৬ নম্বর হাদীসে আয়েশা (রাঃ) বর্ণনা করেন, নবী ﷺ চাঁদের দিকে তাকিয়ে বললেন: \"হে আয়েশা, এর অনিষ্ট থেকে আল্লাহর কাছে আশ্রয় চাও। কারণ এটাই সেই গাসিক, যখন তা ওয়াকাব করে।\" তিরমিযী হাদীসটিকে হাসান সহীহ বলেছেন। ইবন কাসীরের ভাষায়, যাঁরা চাঁদের মত ধরেন, এই বর্ণনাই তাঁদের মূল ভরসা। তিনি আরও জানান, তিরমিযী ও নাসাঈ নিজ নিজ সুনানের তাফসীর অধ্যায়ে এটি এনেছেন।"
          },
          {
            "en": "The wording differs from chain to chain, so one version is quoted above and the others are only described. Ibn Kathir quotes Imam Ahmad's report, in which she says he took her hand and showed her the moon as it rose. At-Tabari gives several versions with his chains, one opening with a question: do you know what this is? Al-Baghawi brings it with his own chain and draws the meaning: on this report the moon is intended when it is eclipsed and turns black, and waqaba means it enters the eclipse, begins to disappear and grows dark.",
            "bn": "সনদভেদে হাদীসটির শব্দ আলাদা। তাই ওপরে একটি পাঠই উদ্ধৃত হয়েছে, বাকিগুলোর শুধু বিবরণ দেওয়া হলো। ইবন কাসীর ইমাম আহমাদের বর্ণনা আনেন। সেখানে আয়েশা (রাঃ) বলেন, তিনি আমার হাত ধরে উদিত চাঁদটি আমাকে দেখালেন। তাবারী নিজের সনদে কয়েকটি পাঠ দেন। তার একটি শুরু হয় প্রশ্ন দিয়ে: তুমি কি জানো এটা কী? বাগাভী নিজের সনদে হাদীসটি এনে অর্থ বের করেন। এ বর্ণনা অনুযায়ী উদ্দেশ্য চাঁদ, যখন তার গ্রহণ লাগে আর তা কালো হয়ে যায়। আর ওয়াকাব মানে চাঁদ গ্রহণের ভেতরে ঢুকে পড়ে, আড়ালে যেতে শুরু করে, অন্ধকার হয়ে আসে।"
          },
          {
            "en": "Al-Qurtubi adds a gloss on the hadith that Tha'lab gives from Ibn al-A'rabi: people of suspicion watch for the moment the moon sets. On that explanation the concern reaches past the moon itself, to the dark that follows its setting and to those who wait for that dark. Al-Qurtubi gives it without comment, as one explanation among others. The 113:1 article already covers a different report from 'A'isha, about the Prophet's ﷺ recitation at bedtime, and it is not repeated here.",
            "bn": "কুরতুবী হাদীসটির একটি ব্যাখ্যা যোগ করেন, যা সা'লাব বর্ণনা করেন ইবনুল আ'রাবী থেকে: সন্দেহজনক লোকেরা চাঁদ ডোবার মুহূর্তের অপেক্ষায় থাকে। এ ব্যাখ্যায় চিন্তাটা চাঁদ পেরিয়ে আরও দূরে যায়। চাঁদ ডোবার পরের আঁধার, আর যারা সেই আঁধারের অপেক্ষায় থাকে, তারাও এর ভেতরে আসে। কুরতুবী মন্তব্য ছাড়াই এটি আনেন, নানা ব্যাখ্যার একটি হিসেবে। ঘুমানোর আগে নবী ﷺ-এর তিলাওয়াত নিয়ে আয়েশা (রাঃ)-এর ভিন্ন একটি বর্ণনা ১১৩:১ আয়াতের প্রবন্ধে আছে, এখানে তার পুনরাবৃত্তি হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Ways of Settling It",
          "bn": "মীমাংসার তিন পথ"
        },
        "p": [
          {
            "en": "At-Tabari declines to choose among the candidates. The soundest view to him is this: Allah commanded His Prophet ﷺ to seek refuge from the evil of a ghasiq, that which grows dark, when it enters into its darkness. The night when it enters its darkness is a ghasiq, a star when it sets is a ghasiq, and the moon is a ghasiq when it waqaba. Allah did not single out any of these but made the command general, so the Prophet ﷺ was commanded to seek refuge from the evil of every ghasiq when it waqaba.",
            "bn": "তাবারী প্রার্থীদের কোনো একটিকে বেছে নেন না। তাঁর কাছে সবচেয়ে সঠিক কথা এই: আল্লাহ তাঁর নবী ﷺ-কে আদেশ দিয়েছেন গাসিকের অনিষ্ট থেকে আশ্রয় চাইতে। গাসিক মানে যা অন্ধকার হয়ে আসে, আর ওয়াকাব মানে যখন তা নিজের আঁধারে ঢুকে পড়ে। রাত যখন আঁধারে ঢোকে, তা গাসিক। তারা যখন অস্ত যায়, তা গাসিক। চাঁদও গাসিক, যখন তা ওয়াকাব করে। আল্লাহ এগুলোর কোনোটিকে আলাদা করেননি, আদেশটিকে রেখেছেন ব্যাপক। তাই নবী ﷺ-কে আদেশ দেওয়া হয়েছে প্রতিটি গাসিকের অনিষ্ট থেকে আশ্রয় চাইতে, যখন তা ওয়াকাব করে।"
          },
          {
            "en": "Ibn Kathir records how those who hold the night view answer the hadith: it does not contradict them, because the moon is the sign of the night and has its power only in it, and the stars too shine only at night, so it comes back to what they said. Al-Qurtubi goes a different way. After listing the senses of waqaba he gives Qatada's report, when it disappears, and calls it more correct, because of the hadith in at-Tirmidhi. The three positions differ, and each stands here as its author put it.",
            "bn": "রাতের মত যাঁরা ধরেন, হাদীসটির জবাবে তাঁরা কী বলেন, ইবন কাসীর তা লিখে রাখেন। তাঁদের কথা, এতে আমাদের মতের সঙ্গে কোনো বিরোধ নেই। চাঁদ রাতের নিদর্শন, তার প্রতাপ শুধু রাতেই। তারারাও আলো দেয় কেবল রাতে। ফলে কথাটা আমাদের মতেই ফিরে আসে। কুরতুবী হাঁটেন ভিন্ন পথে। ওয়াকাবের অর্থগুলো গোনানোর পর তিনি কাতাদার বর্ণনা আনেন, যখন তা অদৃশ্য হয়, আর একে বলেন অধিক সঠিক। কারণ, তিরমিযীতে বর্ণিত হাদীস। তিনটি অবস্থান আলাদা, আর প্রত্যেকটি এখানে আছে তার প্রবক্তার ভাষাতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Dark Is Singled Out",
          "bn": "আঁধারকে আলাদা করার কারণ"
        },
        "p": [
          {
            "en": "Why name the dark at all? As-Sa'di explains the verse as the evil of what happens in the night, when it covers people and many harmful spirits and harmful animals spread through it. Al-Qurtubi relays from az-Zajjaj that the night is called ghasiq, it is said, because it is colder than the day, ghasaq meaning cold; and because at night beasts of prey leave their thickets, crawling pests leave their holes, and the people of evil are roused to mischief and corruption. Al-Baghawi has the explanation from cold too, under the words it is said.",
            "bn": "আঁধারের নাম আলাদা করে নেওয়া কেন? সা'দীর ব্যাখ্যায় আয়াতটি রাতে যা ঘটে তার অনিষ্টের কথা বলে। রাত তখন মানুষকে ঢেকে ফেলে, আর তার ভেতরে ছড়িয়ে পড়ে অনেক অনিষ্টকর আত্মা ও কষ্টদায়ক প্রাণী। কুরতুবী যাজ্জাজ থেকে আনেন, বলা হয় রাতকে গাসিক বলা হয় কারণ তা দিনের চেয়ে ঠান্ডা, আর গাসাক মানে ঠান্ডা। আরেক কারণ, রাতে হিংস্র পশু ঝোপ ছেড়ে বেরোয়, পোকামাকড় গর্ত ছেড়ে আসে, আর মন্দ লোকেরা ফাসাদ ও অপকর্মে নামে। বাগাভীতেও ঠান্ডার ব্যাখ্যাটি আছে, 'বলা হয়' কথাটি দিয়ে।"
          },
          {
            "en": "Ma'arif al-Qur'an, closing the passage with Ibn al-Qayyim's name, gives a similar list: night is when jinn, devils, harmful insects and animals appear, when thieves and robbers go out to their crimes, and when enemies attack, and black magic has its worst effect when the night is intensely dark. As soon as dawn approaches, it says, the effects of all these fade away. That closing line meets the surah's first verse, where refuge is sought in the Lord of the daybreak.",
            "bn": "মাআরিফুল কুরআন প্রায় একই রকম তালিকা দেয়, আর অংশটির শেষে ইবনুল কাইয়িমের নাম রাখে। রাতেই জিন, শয়তান, কষ্টদায়ক পোকামাকড় ও প্রাণী বেরিয়ে আসে। চোর-ডাকাত অপরাধ করতে নামে, শত্রুরা হামলা করে। আর রাত যখন গাঢ় অন্ধকার, জাদুর প্রভাবও তখন সবচেয়ে খারাপ। ভোর ঘনিয়ে এলেই, সে বলে, এসবের প্রভাব মিলিয়ে যায়। শেষ কথাটি গিয়ে মেলে সূরার প্রথম আয়াতের সঙ্গে, যেখানে আশ্রয় চাওয়া হয় ভোরের রবের কাছে।"
          },
          {
            "en": "Ma'arif al-Qur'an also explains the limit noted at the start. The harm of darkness, it says, is felt when light is wholly absent and the night has sunk into utter dark; hence the restriction idha waqab. It sets this beside the envier, whose envy harms another only once he acts on it in word or deed. The wording of the verse fits this reading: refuge is sought from the evil of a dark thing at the time it settles, not from every hour of the evening.",
            "bn": "শুরুতে যে শর্তের কথা এসেছিল, মাআরিফুল কুরআন তারও ব্যাখ্যা দেয়। তার মতে আঁধারের ক্ষতি টের পাওয়া যায় তখন, যখন আলো একেবারেই থাকে না আর রাত ডুবে যায় নিকষ অন্ধকারে। সে কারণেই ইযা ওয়াকাব শর্তটি। এর পাশে সে রাখে হিংসুককে। তার হিংসা অন্যের ক্ষতি করে কেবল তখনই, যখন সে কথা বা কাজে তা কার্যকর করে। আয়াতের শব্দও এ পাঠের সঙ্গে মেলে। আশ্রয় চাওয়া হচ্ছে অন্ধকার জিনিসের অনিষ্ট থেকে, যখন তা ছেয়ে যায়; সন্ধ্যার প্রতিটি প্রহর থেকে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Taking These Words Into Evening",
          "bn": "সন্ধ্যায় এই কথাগুলো সঙ্গে নিয়ে"
        },
        "p": [
          {
            "en": "What may a reader take from this? First, what the verse does not say. It does not call the night evil, nor the moon, nor any star; it asks refuge from the evil of a ghasiq when it waqaba. The belief about the Pleiades and plague is reported in the commentaries as something the Arabs used to say, and nothing here builds on it. The command is to seek refuge with Allah, the Lord of what He created, and not to read the sky for signs of harm.",
            "bn": "পাঠক এখান থেকে কী নিতে পারেন? প্রথমে দেখা যাক আয়াতটি কী বলে না। সে রাতকে মন্দ বলে না, চাঁদকেও না, কোনো তারাকেও না। সে আশ্রয় চায় গাসিকের অনিষ্ট থেকে, যখন তা ওয়াকাব করে। সুরাইয়া আর মহামারি নিয়ে যে ধারণা, তাফসীরে তা এসেছে আরবদের মুখের কথা হিসেবে। এখানে তার ওপর কিছুই দাঁড় করানো হয়নি। আদেশটি হলো আল্লাহর কাছে আশ্রয় চাওয়া, যিনি সবকিছুর স্রষ্টা ও রব। আকাশের দিকে তাকিয়ে অমঙ্গলের আলামত খোঁজা নয়।"
          },
          {
            "en": "Second, the verse gives words to something most people know. Some harms grow easier after dark, and a vague fear grows larger at night. The surah asks the reader to deny neither. It gives a sentence to say, addressed to the Lord of the daybreak, and the article on 113:1 sets out how the Prophet ﷺ recited these surahs at night. Whichever reading one follows, night, sunset, star or moon, the One in whom refuge is sought stays the same, and so do the words.",
            "bn": "দ্বিতীয়ত, আয়াতটি এমন এক অভিজ্ঞতাকে ভাষা দেয়, যা প্রায় সবার চেনা। কিছু ক্ষতি আঁধার নামলে সহজ হয়ে যায়, আর অস্পষ্ট ভয় রাতে আরও বড় হয়ে ওঠে। সূরাটি পাঠককে এর কোনোটিই অস্বীকার করতে বলে না। বরং মুখে বলার মতো একটি বাক্য দেয়, যা ভোরের রবের উদ্দেশে বলা। নবী ﷺ রাতে এই সূরাগুলো কীভাবে পড়তেন, ১১৩:১ আয়াতের প্রবন্ধে তা আছে। গাসিক বলতে কেউ রাত বুঝুন, সূর্যাস্ত, তারা বা চাঁদ, যাঁর কাছে আশ্রয় চাওয়া হয় তিনি একই থাকেন, কথাগুলোও একই থাকে।"
          }
        ]
      }
    ]
  },
  "113:4": {
    "sections": [
      {
        "h": {
          "en": "Between the Dark and the Envier",
          "bn": "আঁধার আর হিংসুকের মাঝখানে"
        },
        "p": [
          {
            "en": "Wa-min sharri an-naffathati fi al-'uqad: and from the evil of the blowers on knots. In Arabic the verse is five words. The surah has already asked refuge from the evil of all that Allah created, and now it is naming particular evils. The dark of 113:3 comes over everyone, and anyone can see it coming. The envier of 113:5 closes the list. Between them stands a harm that somebody chooses to do, often unseen.",
            "bn": "ওয়া মিন শাররিন নাফফাসাতি ফিল উকাদ: আর গিঁটে ফুঁ দেয় যারা, তাদের অনিষ্ট থেকে। আরবিতে আয়াতটি পাঁচ শব্দের। আল্লাহ যা কিছু সৃষ্টি করেছেন তার সবকিছুর অনিষ্ট থেকে আশ্রয় চাওয়া আগেই হয়ে গেছে, এখন সূরাটি এক এক করে বিশেষ কিছু অনিষ্টের নাম নিচ্ছে। ১১৩:৩-এর আঁধার সবার উপর নামে, তাকে আসতে দেখা যায়। ১১৩:৫-এর হিংসুক দিয়ে তালিকা শেষ। মাঝখানে আছে এমন এক ক্ষতি, যা কেউ জেনেবুঝে করে, প্রায়ই চোখের আড়ালে।"
          },
          {
            "en": "Ma'arif al-Qur'an takes naffathat from nafth, to blow, and 'uqad as the plural of 'uqda, a knot. As the reflection on 113:3 sets out, the dark and the envier each carry a limiting clause, while the blowers carry none. Ma'arif gives the reason in a few words: the harm of witchcraft is general. So the plea here is not tied to one moment. It asks for shelter from this evil whenever it is done.",
            "bn": "মাআরিফুল কুরআন বলে, নাফফাসাত এসেছে নাফস থেকে, অর্থ ফুঁ দেওয়া। আর উকাদ হলো উকদার বহুবচন, উকদা মানে গিঁট। ১১৩:৩-এর আলোচনায় আছে, আঁধার আর হিংসুক দুইয়ের সঙ্গেই একটি করে শর্ত জোড়া, কিন্তু গিঁটে ফুঁ দেয় যারা, তাদের বেলায় কোনো শর্ত নেই। মাআরিফ কারণটা বলে অল্প কথায়: জাদুর ক্ষতি ব্যাপক। তাই এখানকার আরজি কোনো একটি মুহূর্তে বাঁধা নয়। এ কাজ যখনই হোক, তার অনিষ্ট থেকে আশ্রয় চাওয়া হচ্ছে।"
          },
          {
            "en": "What is feared is neither breath nor thread. As-Sa'di says these are women magicians who use the blowing as a help for their magic, and the Muyassar adds the motive: with the aim of magic. This reflection describes the craft no further than the verse does. The verse teaches a person how to ask for shelter from it, and nothing about the thing itself is worth learning.",
            "bn": "ভয়টা নিঃশ্বাসকে নয়, সুতাকেও নয়। সা'দী বলেন, এরা জাদুকর নারী, নিজেদের জাদুর কাজে ফুঁকে সহায় বানায়। মুয়াসসার উদ্দেশ্যটাও বলে দেয়: জাদু করার নিয়তে। কাজটির বিবরণে এ লেখা আয়াতের চেয়ে এক পা-ও এগোবে না। আয়াত শেখায় এর অনিষ্ট থেকে কীভাবে আশ্রয় চাইতে হয়। আসল জিনিসটার ভেতরে শেখার মতো কিছু নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Word Points To",
          "bn": "শব্দটি কাদের দিকে ইশারা করে"
        },
        "p": [
          {
            "en": "The commentaries read here mostly take the word as women. At-Tabari says so in his own voice, the women magicians who blow on knots, then writes that the interpreters said the like and lists their reports. Ibn Zayd's words there are almost the same. Al-Baghawi, al-Qurtubi, as-Sa'di and the Muyassar also say women magicians. Ibn Kathir gives that meaning in one line from Mujahid, 'Ikrima, al-Hasan, Qatada and ad-Dahhak.",
            "bn": "এখানে পড়া তাফসীরগুলো বেশির ভাগই শব্দটিকে নারী অর্থে নেয়। তাবারী নিজের কথাতেই তা বলেন: জাদুকর নারীরা, যারা গিঁটে ফুঁ দেয়। এরপর লেখেন, তাফসীরবিদেরাও এমনটাই বলেছেন, আর তাঁদের বর্ণনাগুলো একে একে আনেন। সেখানে ইবন যায়দের কথাও প্রায় একই। বাগাভী, কুরতুবী, সা'দী ও মুয়াসসারও জাদুকর নারীই বলেন। ইবন কাসীর একটি বাক্যেই এ অর্থ দেন মুজাহিদ, ইকরিমা, হাসান, কাতাদা ও দাহহাক থেকে।"
          },
          {
            "en": "Around that reading stand a narrower one and a wider one. Al-Baghawi relays from Abu 'Ubayda that these are the daughters of Labid ibn al-A'sam, the man named in the report told on 113:1, and al-Qurtubi mentions the same with no more than it is said. At-Tabari has al-Hasan answering more widely, with two words, as-sawahir wa-s-sahara, the women magicians and the magicians. The second word is the one the Qur'an uses in 7:120 for the magicians of Pharaoh.",
            "bn": "এর এক পাশে আছে আরও সরু পাঠ, অন্য পাশে আরও চওড়া পাঠ। একটি সরু পাঠ বাগাভী আনেন আবু উবাইদা থেকে: এরা লাবীদ ইবনুল আ'সামের মেয়েরা। ১১৩:১-এর আলোচনায় যে বর্ণনা আছে, লাবীদ সেখানকার সেই লোক। কুরতুবীও কথাটা আনেন, তবে শুধু 'বলা হয়' বলে। চওড়া পাঠটি তাবারীর গ্রন্থে হাসানের। তিনি জবাব দেন দুই শব্দে, আস-সাওয়াহির ওয়াস-সাহারা: জাদুকর নারীরা এবং জাদুকরেরা। দ্বিতীয় শব্দটিই কুরআন ৭:১২০ আয়াতে ফেরাউনের জাদুকরদের জন্য এনেছে।"
          },
          {
            "en": "Ma'arif al-Qur'an raises one more possibility. The noun behind the adjective may be nufus, souls, so that the verse speaks of evil souls who blow on knots, men and women alike. It does not rest there, though: it thinks womenfolk the more probable noun. No other commentary read here mentions souls. At-Tabari's own wording stays with women magicians, though he lists al-Hasan's wider answer among those who said the like. All of these are reported here, and none is chosen.",
            "bn": "মাআরিফুল কুরআন আরেকটি সম্ভাবনার কথা তোলে। বিশেষণটির পেছনে উহ্য শব্দ হতে পারে নুফুস, অর্থাৎ আত্মা। তখন আয়াতের কথা দাঁড়ায় সেই মন্দ আত্মাদের নিয়ে, যারা গিঁটে ফুঁ দেয়, নারী হোক বা পুরুষ। তবে সে এখানেই থামে না, তার কাছে 'নারীরা' শব্দটি উহ্য থাকার সম্ভাবনাই বেশি। এখানে পড়া অন্য কোনো তাফসীর আত্মার কথা তোলেনি। তাবারীর নিজের ভাষ্য জাদুকর নারীতেই থাকে, যদিও হাসানের চওড়া জবাবটিও তিনি একই তালিকায় রাখেন। এ লেখা সব মতই জানাল, কোনোটি বেছে নিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "An Act, Not Womankind",
          "bn": "দায় কাজের, নারী জাতির নয়"
        },
        "p": [
          {
            "en": "Even on the reading most of them give, what the verse names is a deed. It speaks of those who blow on knots for magic, and a woman who does no such thing is not in it. Nor does the Qur'an tie magic to women elsewhere. The magicians who faced Musa (AS) came at Pharaoh's call, and an early report given on 7:116 counts them as men. The reflection on 113:5 shows at-Tabari counting bewitchment among the acts of any envier at all. And the refuge of 113:2 has already covered the evil of everything created.",
            "bn": "বেশির ভাগ তাফসীরকারের পাঠ ধরলেও আয়াত নাম নিচ্ছে একটি কাজের। কথাটা তাদের নিয়ে, যারা জাদুর জন্য গিঁটে ফুঁ দেয়। যে নারী এমন কিছু করেন না, তিনি এ কথার মধ্যে নেই। কুরআনের অন্য জায়গাতেও জাদু নারীদের সঙ্গে বাঁধা নয়। মূসা (আঃ)-এর মুখোমুখি জাদুকরেরা এসেছিল ফেরাউনের ডাকে, আর ৭:১১৬ আয়াতের আলোচনায় আনা এক পুরোনো বর্ণনায় তাদের পুরুষ বলেই গোনা হয়েছে। ১১৩:৫-এর আলোচনায় আছে, তাবারী জাদু করাকে যেকোনো হিংসুকের কাজের মধ্যেই ধরেন। আর ১১৩:২-এর আশ্রয় তো আগেই সৃষ্টির সবকিছুর অনিষ্টকে ঘিরে নিয়েছে।"
          },
          {
            "en": "So, plainly: the verse describes what it describes, and it licenses nothing against any living person or community. It makes no woman a suspect: not a mother-in-law, not a daughter-in-law, not the widow at the end of the lane. Talk of magic can shame a person, break a family and put someone in danger, and nothing in these five words helps whoever starts such talk. A verse that sends me running to Allah cannot be used to send a crowd to someone's door.",
            "bn": "তাই কথাটা সোজাসুজি বলা দরকার। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। জীবিত কোনো মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কোনো নারীকে সে সন্দেহের পাত্র বানায় না: শাশুড়িকে নয়, ছেলের বউকে নয়, গলির শেষ মাথার বিধবাকেও নয়। জাদুর গুজব একজন মানুষকে অপমানিত করতে পারে, সংসার ভাঙতে পারে, কাউকে বিপদে ফেলতে পারে। এ গুজব যে ছড়ায়, এই পাঁচ শব্দে তার পক্ষে কিছুই নেই। যে আয়াত আমাকে আল্লাহর দিকে ছুটতে বলে, তাকে দিয়ে কারও দরজায় ভিড় পাঠানো চলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "When Magic Enters the Words",
          "bn": "কথার ভেতরে যখন জাদু মেশে"
        },
        "p": [
          {
            "en": "Several of the early reports in at-Tabari look past the person to the words being used. Ibn 'Abbas (RA) explained the verse as ma khalata as-sihra min ar-ruqa, the charms that magic has mixed into. Qatada recited it and said: beware of whatever magic has mixed into among these charms. Al-Hasan, whenever he passed the verse, would say much the same: beware of what magic has mixed into. So the verse is heard as a warning as well as a plea.",
            "bn": "তাবারীর আনা কয়েকটি পুরোনো বর্ণনা মানুষটিকে ছাড়িয়ে তাকায় মুখের কথাগুলোর দিকে। ইবন আব্বাস (রাঃ) আয়াতের ব্যাখ্যায় বলেন, মা খালাতাস সিহরা মিনার রুকা: যেসব ঝাড়ফুঁকের মধ্যে জাদু মিশেছে। কাতাদা আয়াতটি তিলাওয়াত করে বলেছিলেন, এসব ঝাড়ফুঁকের মধ্যে যাতে জাদু মিশেছে, তা থেকে সাবধান। হাসানও আয়াতটি পার হওয়ার সময় প্রায় একই কথা বলতেন: যাতে জাদু মিশেছে, তা থেকে সাবধান। তাই আয়াতটি যেমন আরজি, তেমনি সতর্কবার্তাও।"
          },
          {
            "en": "That warning is worth hearing when fear sends a person out to look for help. Someone frightened may be handed words he does not understand, and mixed is the telling word in all three reports: what is wrong can come wrapped in something that sounds pious. Heard this way, the verse guards whoever seeks help as well as whoever has been harmed. Fear can lead a person into the very thing he is fleeing.",
            "bn": "ভয় যখন মানুষকে সাহায্যের খোঁজে বের করে, তখন এ সতর্কবার্তা শোনার মতো। ভীত মানুষের হাতে এমন কথা ধরিয়ে দেওয়া হতে পারে, যা সে বোঝে না। তিনটি বর্ণনাতেই আসল শব্দটি হলো 'মিশেছে'। ভুল জিনিসও ধার্মিক শোনায় এমন কিছুতে মোড়া থাকতে পারে। এভাবে শুনলে আয়াতটি যার ক্ষতি হয়েছে তাকে যেমন আগলে রাখে, যে সাহায্য খুঁজছে তাকেও তেমনি। মানুষ যা থেকে পালাচ্ছে, ভয় তাকে ঠিক সেখানেই নিয়ে ফেলতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Kinds of Breath",
          "bn": "দুই রকমের ফুঁ"
        },
        "p": [
          {
            "en": "What, then, of someone who recites the Qur'an over the sick and blows lightly? Al-Qurtubi opens this question under the verse and says people differed. 'Ikrima held that the reciter should not blow, nor wipe, nor tie a knot, and Ibrahim said they used to dislike blowing in ruqya. Ad-Dahhak, in pain, let a visitor seek refuge for him but asked him not to blow, and the visitor recited the two surahs of refuge over him.",
            "bn": "তাহলে যে মানুষ অসুস্থের উপর কুরআন পড়ে হালকা ফুঁ দেয়, তার কী হবে? কুরতুবী এ আয়াতের নিচেই প্রশ্নটি তোলেন আর জানান, এতে মতভেদ আছে। ইকরিমার মতে, যে পড়বে সে ফুঁ দেবে না, হাত বোলাবে না, গিঁটও দেবে না। ইবরাহীম বলেন, রুকইয়ায় ফুঁ দেওয়া তাঁরা অপছন্দ করতেন। দাহহাক একবার ব্যথায় কাতর। যিনি দেখতে এসেছিলেন, তাঁকে তিনি আশ্রয়ের দোয়া পড়তে দেন, তবে ফুঁ দিতে মানা করেন। তিনি তখন আশ্রয়ের দুটি সূরা পড়ে দেন।"
          },
          {
            "en": "Others allowed it. 'Ata' first said to recite without it, then said: blow if you wish. Ibn Sirin knew of no harm in it. When people differ, the text goes on, the Sunnah judges between them, and 'A'isha (RA) reported that the Prophet ﷺ used to blow in ruqya. Al-Qurtubi then answers 'Ikrima: that blowing on knots is blamed does not make blowing without knots blamed. The first is meant as harmful magic, the second is for the body's good, and what benefits is not measured by what harms.",
            "bn": "অন্যেরা এর অনুমতি দেন। আতা প্রথমে ফুঁ ছাড়াই পড়তে বলেন, পরে বলেন, চাইলে ফুঁ দাও। ইবন সীরীন এতে কোনো দোষ দেখেননি। এরপর কুরতুবীর পাঠে আসে: মানুষ যখন মতভেদ করে, তখন ফয়সালা করবে সুন্নাহ। আর আয়েশা (রাঃ) বর্ণনা করেছেন, নবী ﷺ রুকইয়ায় ফুঁ দিতেন। কুরতুবী তারপর ইকরিমার কথার জবাব দেন। গিঁটে ফুঁ দেওয়া নিন্দনীয় বলেই গিঁট ছাড়া ফুঁ নিন্দনীয় হয়ে যায় না। প্রথমটির উদ্দেশ্য ক্ষতিকর জাদু, দ্বিতীয়টির উদ্দেশ্য শরীরের ভালো। যা উপকার করে, তাকে যা ক্ষতি করে তার মাপে মাপা চলে না।"
          },
          {
            "en": "Such a report is in Sahih al-Bukhari 5016. In the published English: \"Narrated `Aisha: Whenever Allah's Messenger (ﷺ) became sick, he would recite Mu'awwidhat (Surat Al-Falaq and Surat An- Nas) and then blow his breath over his body. When he became seriously ill, I used to recite (these two Suras) and rub his hands over his body hoping for its blessings.\" So the surah that names an evil breath was itself recited with a gentle breath.",
            "bn": "এমন একটি বর্ণনা আছে সহীহ বুখারী ৫০১৬-তে। প্রকাশিত ইংরেজির অনুবাদ: \"আয়েশা (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ যখনই অসুস্থ হতেন, মুআওয়িযাত (সূরা ফালাক ও সূরা নাস) পড়তেন, তারপর নিজের শরীরে ফুঁ দিতেন। যখন তাঁর অসুস্থতা গুরুতর হলো, আমি (এ দুটি সূরা) পড়তাম আর তাঁর হাত দুটি তাঁর শরীরে বুলিয়ে দিতাম, এর বরকতের আশায়।\" যে সূরা এক মন্দ ফুঁয়ের নাম নেয়, সেই সূরাই তাহলে পড়া হতো কোমল এক ফুঁয়ের সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "How He Answered the Harm",
          "bn": "তিনি যেভাবে সে ক্ষতির জবাব দিলেন"
        },
        "p": [
          {
            "en": "The report that magic was worked against the Prophet ﷺ is told on 113:1. Here is only its gist, as 'A'isha (RA) narrates it in Sahih al-Bukhari 5763 and Sahih Muslim 2189. He called on Allah, and went on calling. Allah let him know what had been done and by whom, and cured him. When she asked why he had not done more about it, he answered that Allah had cured him and that he disliked stirring up evil among people.",
            "bn": "নবী ﷺ-এর বিরুদ্ধে জাদু করা হয়েছিল, এ বর্ণনাটি আছে ১১৩:১-এর আলোচনায়। এখানে শুধু সারকথা, সহীহ বুখারী ৫৭৬৩ ও সহীহ মুসলিম ২১৮৯-এ আয়েশা (রাঃ) যেমন বর্ণনা করেছেন। তিনি আল্লাহকে ডাকলেন, ডেকেই চললেন। কী করা হয়েছে আর কে করেছে, আল্লাহ তাঁকে তা জানিয়ে দিলেন এবং আরোগ্য দিলেন। আয়েশা (রাঃ) জানতে চাইলেন, এ নিয়ে তিনি আরও কিছু করলেন না কেন। জবাবে তিনি বললেন, আল্লাহ তাঁকে আরোগ্য দিয়েছেন, আর মানুষের মধ্যে অনিষ্ট উসকে দেওয়া তিনি অপছন্দ করেন।"
          },
          {
            "en": "Neither of those two hadiths mentions this surah; how the commentators connect them is also told on 113:1. What stays with a reader is his conduct ﷺ. He turned to Allah, credited the cure to Allah, and let the matter end. Ibn Kathir writes that he did not reproach the man for it on any day; Allah was enough, and He healed and gave well-being. Someone truly wronged, who knew by whom, chose that his healing should not become a quarrel among people. Whoever only suspects has far less reason to start a quarrel.",
            "bn": "ওই দুই হাদীসের কোনোটিতেই এ সূরার উল্লেখ নেই। তাফসীরকারেরা কীভাবে সম্পর্ক জোড়েন, তা-ও আছে ১১৩:১-এর আলোচনায়। পাঠকের মনে যা থেকে যায়, তা তাঁর আচরণ ﷺ। তিনি আল্লাহর দিকে ফিরেছেন, আরোগ্যকে আল্লাহর দান বলেছেন, তারপর ব্যাপারটা সেখানেই শেষ হতে দিয়েছেন। ইবন কাসীর লেখেন, তিনি কোনোদিনই লোকটিকে এ নিয়ে তিরস্কার করেননি। আল্লাহই যথেষ্ট হয়েছেন, তিনিই আরোগ্য ও সুস্থতা দিয়েছেন। যাঁর উপর সত্যিই অন্যায় হয়েছিল, আর কে করেছে তা যিনি জানতেন, তিনি চাননি তাঁর সেরে ওঠা মানুষের মধ্যে ঝগড়া হয়ে উঠুক। যে শুধু সন্দেহ করছে, তার ঝগড়া শুরু করার কারণ তো আরও অনেক কম।"
          }
        ]
      },
      {
        "h": {
          "en": "Sickness Needs a Doctor Too",
          "bn": "অসুখে ডাক্তারও লাগে"
        },
        "p": [
          {
            "en": "A long fever, a marriage in trouble, a sadness that does not lift: none of these is proof of magic, and this verse accuses nobody of it. It gives no sign for telling who has been harmed or who has done the harming. It recommends no healer, no amulet and no paid cure, and neither does this reflection. It sends the reader to the Lord of the daybreak, and that door asks for no fee and no go-between.",
            "bn": "অনেক দিনের জ্বর, টানাপোড়েনের সংসার, কাটতে না চাওয়া মনখারাপ: এর কোনোটিই জাদুর প্রমাণ নয়, আর এ আয়াত কাউকে জাদুর দায়ে অভিযুক্ত করে না। কার ক্ষতি হয়েছে বা কে ক্ষতি করেছে, তা চেনার কোনো আলামতও সে দেয় না। কোনো ওঝা-কবিরাজ, কোনো তাবিজ, পয়সা দিয়ে কেনা কোনো প্রতিকারের পরামর্শ সে দেয় না, এ লেখাও দেয় না। পাঠককে সে পাঠায় ভোরের রবের কাছে। সে দরজায় টাকা লাগে না, মাঝখানে কাউকে ধরতেও হয় না।"
          },
          {
            "en": "Prayer does not replace treatment. A general hadith, not attached to this verse, is in Jami' at-Tirmidhi 2038, narrated by Usama ibn Sharik (RA), and at-Tirmidhi grades it hasan sahih. In gist, some Bedouins asked whether they should seek treatment. The Prophet ﷺ said yes and told them to use remedies, since Allah has made a cure for every disease except one, old age. The reflection on 10:107 gives another hadith on this, from al-Bukhari, and says more about help that comes through human hands.",
            "bn": "দোয়া চিকিৎসার জায়গা নেয় না। এ আয়াতের সঙ্গে জোড়া নয়, এমন একটি সাধারণ হাদীস আছে জামি তিরমিযী ২০৩৮-এ। বর্ণনা করেছেন উসামা ইবন শারীক (রাঃ), আর তিরমিযী একে হাসান সহীহ বলেছেন। সারকথা, কয়েকজন বেদুইন জানতে চাইলেন, তাঁরা চিকিৎসা নেবেন কি না। নবী ﷺ হ্যাঁ বললেন, চিকিৎসা নিতে বললেন, কারণ আল্লাহ একটি ছাড়া সব রোগেরই নিরাময় দিয়েছেন। সেই একটি হলো বার্ধক্য। এ বিষয়ে বুখারীর আরেকটি হাদীস আছে ১০:১০৭ আয়াতের আলোচনায়। মানুষের হাত ধরে যে সাহায্য আসে, তার কথাও সেখানে আরও আছে।"
          },
          {
            "en": "So the two go together. Pain in the body is taken to a doctor, and so is distress in the mind, without embarrassment. The same person may recite these surahs at the bedside, asking Him who made the cure to let it work. What faith closes here is a third path, which begins with a frightened guess and ends with a neighbour's name.",
            "bn": "তাই দুটি চলে পাশাপাশি। শরীরের ব্যথা নিয়ে ডাক্তারের কাছে যেতে হয়, মনের কষ্ট নিয়েও, কোনো সংকোচ না করে। সেই মানুষটিই বিছানার পাশে এই সূরাগুলো পড়তে পারে, আর নিরাময় যিনি সৃষ্টি করেছেন তাঁর কাছে চাইতে পারে, চিকিৎসায় যেন কাজ হয়। ঈমান এখানে যে পথটা বন্ধ করে, সেটা তৃতীয় পথ। তার শুরু ভয় থেকে করা এক অনুমানে, আর শেষ কোনো প্রতিবেশীর নামে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear Changes Hands",
          "bn": "ভয়ের হাতবদল"
        },
        "p": [
          {
            "en": "Two verses keep this fear in its proper size. In 2:102 the Qur'an says of those who learned such things that they harm no one by it except by permission of Allah. In 20:69 it says that the magician does not succeed, wherever he comes. So the harm is real enough to ask refuge from, and never outside Allah's will. The surah does not tell me to hunt for the thing. It tells me whose shelter to enter.",
            "bn": "এ ভয়কে তার ঠিক মাপে রাখে দুটি আয়াত। ২:১০২ আয়াতে কুরআন এসব যারা শিখেছিল তাদের সম্পর্কে বলে, আল্লাহর অনুমতি ছাড়া তারা এ দিয়ে কারও ক্ষতি করতে পারে না। ২০:৬৯ আয়াতে বলে, জাদুকর যেখানেই আসুক, সফল হয় না। তাহলে ক্ষতিটা এতটুকু সত্যি যে তা থেকে আশ্রয় চাইতে হয়, কিন্তু কখনোই আল্লাহর ইচ্ছার বাইরে নয়। সূরাটি আমাকে জিনিসটা খুঁজে বেড়াতে বলে না। বলে দেয় কার আশ্রয়ে ঢুকতে হবে।"
          },
          {
            "en": "Among the reports Ibn Kathir gathers on the two surahs is one that an-Nasa'i records as hadith 5432, giving no grading. In gist, the Prophet ﷺ offered to tell Ibn 'Abis al-Juhani the best thing by which people seek refuge with Allah, and then named these two surahs. It speaks of both surahs whole, not of this line alone.",
            "bn": "সূরা দুটি নিয়ে ইবন কাসীর যেসব বর্ণনা একত্র করেন, তার একটি নাসাঈর ৫৪৩২ নম্বর হাদীস। নাসাঈ সেখানে কোনো মান উল্লেখ করেননি। সারকথা, মানুষ যা দিয়ে আল্লাহর কাছে আশ্রয় চায় তার মধ্যে সবচেয়ে ভালোটি কী, নবী ﷺ ইবন আবিস আল-জুহানী (রাঃ)-কে তা জানাতে চাইলেন, তারপর এ দুটি সূরার নাম নিলেন। কথাটি গোটা দুই সূরা নিয়ে, শুধু এই আয়াত নিয়ে নয়।"
          },
          {
            "en": "How the Prophet ﷺ recited them at night is told on 113:1, and 114:1 says why Allah is called the Lord of mankind. What this verse adds is a way to put one particular fear down. Name it to Him, leave it with Him, and look at the faces around you again without suspicion. He is the Lord of the daybreak, and no knot tied in the dark is hidden from Him.",
            "bn": "রাতে নবী ﷺ এগুলো কীভাবে পড়তেন, তা আছে ১১৩:১-এর আলোচনায়। আর আল্লাহকে কেন মানুষের রব বলা হলো, তা আছে ১১৪:১-এর আলোচনায়। এ আয়াত যোগ করে একটি বিশেষ ভয় নামিয়ে রাখার পথ। তাঁর কাছেই তার নাম বলুন, তাঁর কাছেই রেখে দিন, আর চারপাশের মুখগুলোর দিকে আবার তাকান সন্দেহ ছাড়া। তিনি ভোরের রব। আঁধারে বাঁধা কোনো গিঁটই তাঁর কাছে লুকানো নয়।"
          }
        ]
      }
    ]
  },
  "113:5": {
    "sections": [
      {
        "h": {
          "en": "Where the Refuge Closes",
          "bn": "আশ্রয়ের শেষ কথা"
        },
        "p": [
          {
            "en": "Wa-min sharri hasidin idha hasad: and from the evil of an envier when he envies. This is the last verse of the surah. After 113:2 has asked refuge from the evil of all that He created, three particular evils are named: the dark when it settles in 113:3, the blowers on knots in 113:4, and now the envier. As-Sa'di sums up the result in a phrase: the surah contains seeking refuge from every kind of evil, in general and in particular. The envier comes without the definite article, an envier, and the clause that limits him is his own act.",
            "bn": "ওয়া মিন শাররি হাসিদিন ইযা হাসাদ: আর হিংসুকের অনিষ্ট থেকে, যখন সে হিংসা করে। এটি সূরার শেষ আয়াত। ১১৩:২ আয়াতে আল্লাহর সৃষ্ট সবকিছুর অনিষ্ট থেকে আশ্রয় চাওয়া হয়ে গেছে। তারপর আলাদা করে তিনটি অনিষ্টের নাম এসেছে: ১১৩:৩ আয়াতে ছেয়ে আসা অন্ধকার, ১১৩:৪ আয়াতে গিরায় ফুঁকদানকারীরা, আর এখানে হিংসুক। সা'দী গোটা ব্যাপারটা এক কথায় গুছিয়ে বলেন: সূরাটিতে সব রকমের অনিষ্ট থেকে আশ্রয় চাওয়া আছে, সাধারণভাবেও, আলাদা করেও। আরবিতে হাসিদ শব্দটি এসেছে নির্দিষ্টবাচক আল ছাড়া, অর্থাৎ যে-কোনো এক হিংসুক। আর তাকে যে শর্তে বাঁধা হয়েছে, সেটা তার নিজেরই কাজ।"
          },
          {
            "en": "Al-Qurtubi asks why the list ends here. Allah ordered His Prophet ﷺ to seek refuge from all evils, he says, opening with the evil of what He created, and He made envy the seal of the list to draw attention to how great it is and how much harm it does. Ma'arif al-Qur'an ties the choice to the surah's setting: the magic worked on the Prophet ﷺ, it says, was worked out of envy. That account is told on 113:1. As-Sa'di draws a further point from the whole surah: magic has a reality whose harm is to be feared, and refuge from it is sought in Allah.",
            "bn": "তালিকাটা এখানে এসে কেন থামল, কুরতুবী সে প্রশ্ন তোলেন। তাঁর ব্যাখ্যা: আল্লাহ তাঁর নবী ﷺ-কে সব অনিষ্ট থেকে আশ্রয় চাইতে আদেশ করেছেন, শুরু করেছেন তাঁর সৃষ্টির অনিষ্ট দিয়ে। আর শেষে রেখেছেন হিংসাকে, যাতে বোঝা যায় এর ভয়াবহতা কত বড় আর ক্ষতি কত বেশি। মাআরিফুল কুরআন এই বাছাইকে সূরার প্রেক্ষাপটের সঙ্গে জোড়ে। তার বক্তব্য, নবী ﷺ-এর উপর যে জাদু করা হয়েছিল, তার মূলে ছিল হিংসা। সেই ঘটনার বিবরণ ১১৩:১ আয়াতের পাতায় আছে। সা'দী পুরো সূরা থেকে আরও একটি কথা বের করেন: জাদুর বাস্তবতা আছে, তার ক্ষতিকে ভয় করতে হয়, আর তা থেকে আশ্রয় চাইতে হয় আল্লাহর কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wanting the Gift Gone",
          "bn": "নিয়ামত চলে যাক, এই কামনা"
        },
        "p": [
          {
            "en": "What is hasad? Al-Qurtubi refers back to his discussion in Surah an-Nisa and gives the definition in one line: envy is wishing that the blessing of the envied person should cease, even if the envier gains nothing like it. Its neighbour he calls munafasa, wishing for the like of it without its ceasing. Envy is an evil that is blamed; munafasa is permitted, and that is ghibta. The line between the two is not whether you want something good. It is whether you need the other person to lose it.",
            "bn": "হাসাদ আসলে কী? কুরতুবী সূরা নিসায় তাঁর আগের আলোচনার কথা মনে করিয়ে দিয়ে এক বাক্যে সংজ্ঞা দেন। হিংসা হলো যাকে হিংসা করা হচ্ছে, তার নিয়ামত চলে যাওয়ার কামনা, হিংসুক নিজে তেমন কিছু না পেলেও। এর কাছাকাছি আরেকটি জিনিসকে তিনি বলেন মুনাফাসা: অন্যেরটা না সরিয়ে নিজের জন্য তার মতো একটা চাওয়া। হিংসা নিন্দনীয় মন্দ কাজ, আর মুনাফাসা জায়েজ, একেই বলে গিবতা। তাহলে এই দুটির তফাত ভালো কিছু চাওয়া বা না চাওয়ায় নয়। তফাত হলো, অন্যজনের হাত থেকে সেটা খসে পড়া আপনার দরকার কি না।"
          },
          {
            "en": "The others describe the envier at work. As-Sa'di defines him as the one who loves the blessing to leave the envied person and strives to remove it by whatever means he is able to use. The Muyassar adds the attitude behind it: an envier who hates people, envying them for the blessings Allah has given them, wanting those blessings gone from them and harm brought down on them. Ma'arif al-Qur'an calls such envy totally forbidden and a major sin, while ghibta, desiring the same blessing for oneself with no thought of the other losing it, it calls not only permissible but desirable.",
            "bn": "অন্য তাফসীরকারেরা কাজে নামা হিংসুকের ছবি আঁকেন। সা'দীর সংজ্ঞায় হিংসুক সেই লোক, যে চায় অন্যের নিয়ামত তার কাছ থেকে চলে যাক, আর সাধ্যে যত উপায় আছে সব দিয়ে তা সরানোর চেষ্টা করে। মুয়াসসার এর পেছনের মনোভাবটা যোগ করে। সে মানুষকে অপছন্দ করে, আল্লাহ তাদের যে নিয়ামত দিয়েছেন তার জন্য তাদের হিংসা করে, চায় নিয়ামতগুলো চলে যাক আর তাদের উপর কষ্ট নেমে আসুক। মাআরিফুল কুরআন এমন হিংসাকে সম্পূর্ণ হারাম ও কবীরা গুনাহ বলে। আর গিবতা, অর্থাৎ অন্যের ক্ষতির কোনো ভাবনা ছাড়াই নিজের জন্য একই নিয়ামত চাওয়া, তার মতে শুধু জায়েজই নয়, কাম্যও।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Envier or One Group",
          "bn": "সব হিংসুক, নাকি এক দল"
        },
        "p": [
          {
            "en": "Which envier is meant? At-Tabari opens by saying that the people of interpretation differed over the envier from whose evil the Prophet ﷺ was told to seek refuge. Some said it is every envier, and that he was told to seek refuge from the evil of his eye and his soul. At-Tabari gives this from Qatada, with the same reported from 'Ata' al-Khurasani. Others said that by this verse he was told to seek refuge from the evil of the Jews who envied him. Ibn Zayd's words were brief: the Jews; nothing kept them from believing in him but their envy.",
            "bn": "কোন হিংসুকের কথা বলা হচ্ছে? তাবারী শুরুতেই জানান, যে হিংসুকের অনিষ্ট থেকে নবী ﷺ-কে আশ্রয় চাইতে বলা হয়েছে, তাকে নিয়ে তাফসীরবিদদের মধ্যে মতভেদ আছে। একদলের মতে, এখানে প্রত্যেক হিংসুকই উদ্দেশ্য, আর তাঁকে আশ্রয় চাইতে বলা হয়েছে তার চোখ ও তার মনের অনিষ্ট থেকে। তাবারী এ কথা আনেন কাতাদা থেকে, আর জানান আতা আল-খুরাসানীও একই কথা বলেছেন। আরেক দল বলেন, এ আয়াতে তাঁকে আশ্রয় চাইতে বলা হয়েছে সেই ইহুদিদের অনিষ্ট থেকে, যারা তাঁকে হিংসা করত। ইবন যায়দের কথা ছোট: ইহুদিরা; হিংসা ছাড়া আর কিছুই তাদের তাঁর উপর ঈমান আনা থেকে আটকায়নি।"
          },
          {
            "en": "Al-Baghawi gives the second reading alone: it means the Jews, for they used to envy the Prophet ﷺ. Ma'arif al-Qur'an widens the circle to the Jews and the hypocrites, who could not bear to see Islam's rapid progress. At-Tabari, though, weighs the two and prefers the first. Of the two sayings, he writes, the nearer to correct is that the Prophet ﷺ was told to seek refuge from the evil of every envier when he envies, and then faults him, bewitches him or seeks harm for him. His reason: Allah did not single out one envier from another in the verse, but made the command general, so it stays general.",
            "bn": "বাগাভী শুধু দ্বিতীয় মতটাই আনেন: এখানে ইহুদিদের কথা বলা হয়েছে, কারণ তারা নবী ﷺ-কে হিংসা করত। মাআরিফুল কুরআন পরিধিটা আরেকটু বড় করে, ইহুদিদের সঙ্গে মুনাফিকদেরও ধরে। ইসলামের দ্রুত প্রসার তাদের সহ্য হচ্ছিল না। তাবারী অবশ্য দুই মত পাশাপাশি রেখে প্রথমটিকে অগ্রাধিকার দেন। তাঁর কথায়, দুই মতের মধ্যে সঠিকের বেশি কাছে এই মত: নবী ﷺ-কে আশ্রয় চাইতে বলা হয়েছে প্রত্যেক হিংসুকের অনিষ্ট থেকে, যখন সে হিংসা করে, তারপর দোষ ধরে, জাদু করে বা ক্ষতি করতে চায়। কারণ হিসেবে তিনি বলেন, আল্লাহ এ আয়াতে একজন হিংসুককে বাদ দিয়ে আরেকজনকে আলাদা করেননি। আদেশটা ব্যাপক রেখেছেন, তাই তা ব্যাপকই থাকবে।"
          },
          {
            "en": "That ruling matters for how the verse is read today. Those who name a group are speaking of particular people who opposed the Prophet ﷺ in his own lifetime, and the verse describes what it describes. It licenses nothing against any living person or community, Jewish or otherwise, and gives no one a reason to treat a whole people as enviers. In at-Tabari's preferred reading, the envier is whoever envies and then acts on it, and the first person a reader can check against that description is the reader.",
            "bn": "আজ আয়াতটা কীভাবে পড়া হবে, তাবারীর এই সিদ্ধান্ত সেখানে গুরুত্বপূর্ণ। যাঁরা একটি দলের নাম নেন, তাঁরা নবী ﷺ-এর জীবদ্দশায় তাঁর বিরোধিতাকারী নির্দিষ্ট কিছু মানুষের কথা বলছেন। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে, ইহুদি হোক বা অন্য কেউ, এ আয়াত কিছুরই অনুমতি দেয় না। কোনো গোটা জাতিকে হিংসুক ধরে নেওয়ার কারণও কাউকে দেয় না। তাবারীর পছন্দের ব্যাখ্যায় হিংসুক হলো সে-ই, যে হিংসা করে আর তারপর সে অনুযায়ী কাজ করে। আর এই বর্ণনার সঙ্গে পাঠক সবার আগে মিলিয়ে দেখতে পারেন নিজেকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Only Once It Acts",
          "bn": "কাজে নামলে তবেই"
        },
        "p": [
          {
            "en": "The verse does not stop at hasid; it adds idha hasad, when he envies. Al-Qurtubi explains the addition under the words: the scholars said. The envier, they said, does no harm unless his envy shows itself in a deed or a word, when envy drives him to bring evil on the person he envies, so that he goes after his failings and seeks out his slips. On this reading the refuge is sought from the moment envy leaves the chest and enters the world, as a remark, a rumour, or a search for something to hold against another.",
            "bn": "আয়াতটি শুধু হাসিদ বলে থামেনি, সঙ্গে জুড়েছে ইযা হাসাদ, যখন সে হিংসা করে। কুরতুবী এই সংযোজনের ব্যাখ্যা দেন 'আলেমরা বলেছেন' বলে। তাঁদের কথা, হিংসুক কারও ক্ষতি করতে পারে না, যতক্ষণ না তার হিংসা কোনো কাজে বা কথায় প্রকাশ পায়। হিংসা তাকে যখন যাকে হিংসা করে তার অনিষ্ট ঘটাতে ঠেলে দেয়, তখন সে লোকটির দোষত্রুটির পেছনে লাগে, তার পদস্খলন খুঁজে বেড়ায়। এই ব্যাখ্যায় আশ্রয় চাওয়া হচ্ছে সেই মুহূর্ত থেকে, যখন হিংসা বুকের ভেতর থেকে বেরিয়ে বাইরের জগতে আসে। কখনো তা একটা খোঁচা, কখনো গুজব, কখনো কারও বিরুদ্ধে কিছু একটা খুঁজে বের করার চেষ্টা।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the limit the same way, as the page on 113:3 has noted beside the dark, and adds a line of its own: until the envier takes a practical step, his unhappiness may harm himself, but not the other person. It also says envy gives the envier restless days and sleepless nights, so that he is always after some loss to the one he envies. As-Sa'di's striving by whatever means and the Muyassar's wanting harm brought down on people describe the same turning point from inside the envier.",
            "bn": "মাআরিফুল কুরআনও শর্তটা একইভাবে পড়ে, ১১৩:৩ আয়াতের পাতায় অন্ধকারের পাশে যা উল্লেখ করা হয়েছে। সঙ্গে নিজের একটি কথা যোগ করে: হিংসুক বাস্তবে কোনো পদক্ষেপ না নেওয়া পর্যন্ত তার মনের অশান্তি হয়তো তার নিজেরই ক্ষতি করে, অন্যজনের নয়। মাআরিফ আরও বলে, হিংসা হিংসুকের দিনকে অস্থির আর রাতকে নির্ঘুম করে দেয়। ফলে যাকে সে হিংসা করে, সারাক্ষণ তার কোনো না কোনো ক্ষতির পেছনে লেগে থাকে। সা'দী যে 'সাধ্যমতো সব উপায়ে চেষ্টার' কথা বলেছেন, আর মুয়াসসার যে 'মানুষের উপর কষ্ট নামিয়ে আনার কামনার' কথা বলেছে, দুটোই হিংসুকের ভেতর থেকে দেখা সেই একই মোড়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Eye Inside Envy",
          "bn": "হিংসার ভেতরের নজর"
        },
        "p": [
          {
            "en": "Qatada's gloss named two channels for the envier's evil: his eye and his soul. As-Sa'di makes the link explicit. The one who strikes with the evil eye, al-'a'in, is included under the word envier, he says, because the eye comes only from an envier of evil nature and foul soul. From this he draws the need the verse answers: refuge in Allah from the envier's evil, and the undoing of his plot. The envier, on this view, does not always need a plan or a tool. A look sent with envy behind it is already one of his ways.",
            "bn": "কাতাদার ব্যাখ্যায় হিংসুকের অনিষ্টের দুটি পথের কথা ছিল: তার চোখ আর তার মন। সা'দী সম্পর্কটা খোলাখুলি বলেন। তাঁর মতে, বদনজর যে লাগায়, সেই আয়িনও হিংসুক শব্দের ভেতরে পড়ে। কারণ নজর লাগে কেবল এমন হিংসুকের কাছ থেকেই, যার স্বভাব মন্দ আর মন নোংরা। এখান থেকেই তিনি সেই প্রয়োজনের কথা বলেন, যার জবাব এই আয়াত: হিংসুকের অনিষ্ট থেকে আল্লাহর আশ্রয় চাওয়া, আর তার চক্রান্ত ব্যর্থ করে দেওয়ার প্রার্থনা। এ দৃষ্টিতে হিংসুকের সবসময় কোনো পরিকল্পনা বা হাতিয়ার লাগে না। হিংসা নিয়ে তাকানো একটা চাহনিও তার অস্ত্রগুলোর একটি।"
          },
          {
            "en": "At-Tabari, right after Qatada, adds a saying through Ma'mar from Ibn Tawus, from his father: the eye is real; if anything were to outrun the decree, the eye would outrun it; and when one of you is asked to wash, let him wash. In this chain the words are Tawus's own, not raised to the Prophet ﷺ, and they are given here as his. Ibn Kathir, writing on the knots in 113:4, relays under the words in another hadith a ruqya on illness, envy and the eye; he names no collector and no chain, so this page only mentions it.",
            "bn": "কাতাদার ঠিক পরেই তাবারী মা'মারের সূত্রে ইবন তাউস থেকে, তিনি তাঁর পিতা থেকে একটি উক্তি আনেন: নজর সত্য। কোনো কিছু যদি তাকদীরকে ছাড়িয়ে যেতে পারত, তবে নজরই ছাড়িয়ে যেত। আর তোমাদের কাউকে যদি গোসল করতে বলা হয়, সে যেন গোসল করে। এই সনদে কথাগুলো তাউসের নিজের, নবী ﷺ পর্যন্ত পৌঁছানো নয়। তাই এখানেও তা তাঁর কথা হিসেবেই আনা হলো। ইবন কাসীর ১১৩:৪ আয়াতে গিরার আলোচনায় 'আরেক হাদীসে' বলে অসুখ, হিংসা আর নজর নিয়ে একটি রুকইয়ার কথা আনেন। তিনি কোনো সংকলক বা সনদের নাম দেননি, তাই এ পাতা শুধু তার উল্লেখটুকু করছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Oldest Sin, Twice Over",
          "bn": "প্রথম গুনাহ, দুই জায়গায়"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives envy a history. It was, he says, the first sin by which Allah was disobeyed in heaven and the first by which He was disobeyed on earth: Iblis envied Adam (AS), and Qabil envied Habil. Ma'arif al-Qur'an repeats this, naming al-Qurtubi as its source. The Qur'an tells both stories, the first in 2:34 and the second in 5:27 to 5:30, though without these names for the two brothers. In each, a gift given to someone else came first, and what followed grew out of the resentment it stirred.",
            "bn": "কুরতুবী হিংসার একটা ইতিহাস তুলে ধরেন। তাঁর মতে, আসমানে আল্লাহর নাফরমানি যে গুনাহ দিয়ে প্রথম হয়েছিল, তা হিংসা। জমিনেও প্রথম নাফরমানি হয়েছিল এই হিংসা দিয়েই। ইবলিস হিংসা করেছিল আদম (আঃ)-কে, আর কাবিল হিংসা করেছিল হাবিলকে। মাআরিফুল কুরআনও কুরতুবীর নাম দিয়ে কথাটা উদ্ধৃত করে। কুরআনে দুটো ঘটনাই আছে, প্রথমটি ২:৩৪ আয়াতে, দ্বিতীয়টি ৫:২৭ থেকে ৫:৩০ আয়াতে, যদিও দুই ভাইয়ের এই নাম কুরআনে নেই। দুই ঘটনাতেই আগে এসেছে অন্য কাউকে দেওয়া কোনো অনুগ্রহ। তারপর যা ঘটেছে, তা জন্ম নিয়েছে সেই অনুগ্রহ ঘিরে জেগে ওঠা ক্ষোভ থেকে।"
          },
          {
            "en": "He then describes the envier's standing in hard words: detested, hated, driven away, accursed. And he quotes a line of verse that he praises as well said: say to the envier, when he breathes out a stab, O wrongdoer who looks as though he were the one wronged. The line catches something the definitions do not. Envy rarely sees itself as aggression. It feels like grievance, as if another's blessing were an injury done to me, and the line of poetry names that feeling for what it is.",
            "bn": "এরপর কুরতুবী কঠিন ভাষায় হিংসুকের অবস্থান বর্ণনা করেন: সে ঘৃণিত, অপছন্দের পাত্র, বিতাড়িত, অভিশপ্ত। তারপর একটি কবিতার চরণ উদ্ধৃত করে বলেন, কবি বেশ বলেছেন। চরণটির ভাব এমন: হিংসুক যখন নিঃশ্বাসে খোঁচা ছাড়ে, তাকে বলো, ওহে জালিম, তোমাকে দেখে মনে হয় যেন তুমিই মজলুম। সংজ্ঞা যা ধরতে পারে না, এই চরণ তা ধরে ফেলে। হিংসা নিজেকে সাধারণত আক্রমণ বলে মনে করে না। তার কাছে এটা অভিযোগের মতো লাগে, যেন অন্যের নিয়ামতটা আমার প্রতি করা কোনো অন্যায়। কবিতার চরণটি সেই অনুভূতিকে তার আসল নামে ডাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Quarrel With the Giver",
          "bn": "দাতার সঙ্গে বিবাদ"
        },
        "p": [
          {
            "en": "Al-Qurtubi then relays from some of the sages that the envier openly contends with his Lord in five ways. First, he hates every blessing that appears on someone else. Second, he is displeased with his Lord's apportioning, as if saying: why did You divide it this way? Third, he sets himself against what Allah does, for Allah gives His bounty to whom He wills, and the envier begrudges that bounty. Fourth, he lets Allah's friends down, or wants them let down and their blessing gone. Fifth, he helps his own enemy, Iblis.",
            "bn": "এরপর কুরতুবী কয়েকজন জ্ঞানী ব্যক্তির উক্তি আনেন: হিংসুক পাঁচভাবে প্রকাশ্যে তার রবের মোকাবিলায় নামে। এক, অন্যের উপর প্রকাশ পাওয়া প্রতিটি নিয়ামতকে সে অপছন্দ করে। দুই, রব যেভাবে বণ্টন করেছেন, তাতে সে অসন্তুষ্ট, যেন বলছে: এভাবে কেন ভাগ করলেন? তিন, আল্লাহর কাজের বিরুদ্ধে সে দাঁড়ায়। আল্লাহ যাকে চান তাঁর অনুগ্রহ দেন, আর হিংসুক সেই অনুগ্রহ নিয়েই কার্পণ্য করে। চার, আল্লাহর প্রিয় বান্দাদের সে বিপদে ফেলে রাখে, কিংবা চায় তারা অসহায় হয়ে পড়ুক আর তাদের নিয়ামত চলে যাক। পাঁচ, সে সাহায্য করে নিজেরই শত্রু ইবলিসকে।"
          },
          {
            "en": "A further saying, which he introduces with it is said, follows the envier from place to place. In gatherings he gains only regret; from the angels only curse and loathing; when alone, only anxiety and grief; in the Hereafter only sorrow and burning; and from Allah only distance and displeasure. Neither list is a hadith, and al-Qurtubi presents neither as such. They are the reflections of people who watched envy closely, and they turn attention away from the envied and towards the envier, whose losses, on this account, come first.",
            "bn": "এরপর 'বলা হয়' বলে তিনি আরেকটি উক্তি আনেন, যা হিংসুককে এক জায়গা থেকে আরেক জায়গায় অনুসরণ করে। মজলিসে সে পায় শুধু লজ্জা আর আফসোস। ফেরেশতাদের কাছ থেকে পায় শুধু লানত আর ঘৃণা। একা থাকলে পায় শুধু অস্থিরতা আর দুশ্চিন্তা। আখিরাতে পায় শুধু দুঃখ আর জ্বালা। আর আল্লাহর কাছ থেকে পায় শুধু দূরত্ব আর অসন্তোষ। এই দুই তালিকার কোনোটিই হাদীস নয়, কুরতুবীও এগুলোকে হাদীস হিসেবে পেশ করেননি। এগুলো এমন মানুষদের ভাবনা, যাঁরা হিংসাকে খুব কাছ থেকে দেখেছেন। এগুলো মনোযোগ সরিয়ে আনে যাকে হিংসা করা হয় তার থেকে হিংসুকের দিকে, এই বর্ণনায় ক্ষতিটা যার আগে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Rivalry Worth Having",
          "bn": "যে প্রতিযোগিতা প্রশংসনীয়"
        },
        "p": [
          {
            "en": "No tafsir read for this verse attaches a sound hadith to it. Al-Qurtubi cites one from the two Sahihs that is general, not tied to the verse, on there being no envy except in two cases, and he adds that it means no ghibta except in two. Its wording is quoted on 2:109 from Muslim (815a), narrated by Ibn 'Umar (RA), and on 28:79 from al-Bukhari (73), narrated by 'Abdullah ibn Mas'ud (RA). In gist, the two are a person given the Qur'an or wisdom who lives by it and teaches it, and a person given wealth who spends it in the right way.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। কুরতুবী দুই সহীহ গ্রন্থ থেকে একটি হাদীস আনেন, যা সাধারণ, এ আয়াতের সঙ্গে বাঁধা নয়। বিষয়: দুই ক্ষেত্র ছাড়া হিংসা নেই। তিনি যোগ করেন, এর অর্থ দুই ক্ষেত্র ছাড়া গিবতা নেই। হাদীসটির মূল ভাষ্য ২:১০৯ আয়াতের পাতায় আছে মুসলিম (৮১৫a) থেকে, ইবন উমর (রাঃ)-এর বর্ণনায়। আর ২৮:৭৯ আয়াতের পাতায় আছে বুখারী (৭৩) থেকে, আব্দুল্লাহ ইবন মাসউদ (রাঃ)-এর বর্ণনায়। সারকথা: দুজন মানুষ, একজনকে কুরআন বা প্রজ্ঞা দেওয়া হয়েছে, সে তা মেনে চলে ও শেখায়। আরেকজনকে সম্পদ দেওয়া হয়েছে, সে তা সঠিক পথে খরচ করে।"
          },
          {
            "en": "Al-Qurtubi also gives three sayings raised to the Prophet ﷺ with the words it is related or with no source at all, naming no collector and no grading: one on the believer and the hypocrite, one on what to do when envy arises, and one on supplications that go unanswered. This page mentions them only and builds nothing on them. The sound core lies in what the definitions already showed. To wish for the like of another's gift is allowed, and the hadith on the two cases even points to where such wishing is best spent.",
            "bn": "কুরতুবী আরও তিনটি উক্তি আনেন, যেগুলো নবী ﷺ-এর দিকে সম্পর্কিত। কোনোটির আগে বলেন 'বর্ণিত আছে', কোনোটির কোনো সূত্রই দেননি। কোনো সংকলকের নাম বা মান নির্ণয়ও উল্লেখ করেননি। একটি মুমিন ও মুনাফিক প্রসঙ্গে, একটি হিংসা জাগলে কী করণীয় সে প্রসঙ্গে, আর একটি কবুল না হওয়া দোয়া প্রসঙ্গে। এ পাতা শুধু এগুলোর উল্লেখ করছে, এগুলোর উপর কিছুই দাঁড় করাচ্ছে না। নির্ভরযোগ্য মূল কথা সংজ্ঞাগুলোতেই পাওয়া গেছে। অন্যের নিয়ামতের মতো কিছু নিজের জন্য চাওয়া জায়েজ। আর দুই ক্ষেত্রের হাদীসটি দেখিয়ে দেয়, এমন চাওয়া সবচেয়ে ভালোভাবে কোথায় খাটানো যায়।"
          },
          {
            "en": "So the last verse of al-Falaq teaches in two directions. Outwardly, it gives words for a harm a person cannot always see or answer: the envier's eye, his tongue, his plotting. As-Sa'di's phrase is that refuge is needed from his evil and the undoing of his plot, and it is Allah who is asked to undo it, not the frightened person. Inwardly, the definitions become a test. When someone else is given what I hoped for, do I ask for its like, or wish theirs gone? The first is ghibta; the second is the evil this verse names.",
            "bn": "তাই সূরা ফালাকের শেষ আয়াত দুই দিকে শিক্ষা দেয়। বাইরের দিকে, এমন এক ক্ষতির জন্য ভাষা দেয়, যা সবসময় চোখে পড়ে না, যার জবাবও সবসময় দেওয়া যায় না: হিংসুকের নজর, তার জিভ, তার চক্রান্ত। সা'দীর কথায়, প্রয়োজন হলো তার অনিষ্ট থেকে আশ্রয় আর তার চক্রান্ত ব্যর্থ হওয়া। আর যাঁর কাছে তা ব্যর্থ করার আরজি, তিনি আল্লাহ, ভীত মানুষটি নিজে নয়। ভেতরের দিকে, সংজ্ঞাগুলো হয়ে ওঠে পরীক্ষা। আমি যা আশা করেছিলাম, তা অন্য কেউ পেলে আমি কি নিজের জন্য তেমনটা চাই, নাকি চাই তারটা চলে যাক? প্রথমটা গিবতা, দ্বিতীয়টাই সেই অনিষ্ট, যার নাম এ আয়াতে এসেছে।"
          }
        ]
      }
    ]
  }
});
