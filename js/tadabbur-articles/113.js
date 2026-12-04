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
            "en": "Ibn Kathir opens the surah with Ubayy ibn Ka'b's answer about it, and notes that al-Bukhari records it through Qutayba. In the quranx English of Sahih al-Bukhari 4976: Narrated Zirr bin Hubaish: I asked Ubai bin Ka`b regarding the two Muwwidhat (Surats of taking refuge with Allah). He said, \"I asked the Prophet (ﷺ) about them, He said, 'These two Surats have been recited to me and I have recited them (and are present in the Qur'an).' So, we say as Allah's Messenger (ﷺ) said (i.e., they are part of the Qur'an.\"",
            "bn": "ইবন কাসীর সূরাটির আলোচনা শুরু করেন এ বিষয়ে উবাই ইবন কা'ব (রাঃ)-এর জবাব দিয়ে, আর জানান যে বুখারী তা বর্ণনা করেছেন কুতাইবার সূত্রে। সহীহ বুখারী ৪৯৭৬-এর কুরানএক্স ইংরেজির অনুবাদ: যির ইবন হুবাইশ বর্ণনা করেন, আমি উবাই ইবন কা'বকে দুই মুআওয়িযা (আল্লাহর আশ্রয় চাওয়ার দুটি সূরা) সম্পর্কে জিজ্ঞেস করলাম। তিনি বললেন, \"আমি নবী ﷺ-কে এ দুটি সম্পর্কে জিজ্ঞেস করেছিলাম। তিনি বললেন, 'এ দুটি সূরা আমাকে পড়ে শোনানো হয়েছে, আর আমি তা পড়েছি (এবং এ দুটি কুরআনে আছে)।' তাই আল্লাহর রাসূল ﷺ যেমন বলেছেন, আমরাও তেমনই বলি (অর্থাৎ এ দুটি কুরআনের অংশ)।\""
          },
          {
            "en": "The page's Arabic is plainer than its English: qila li, fa-qultu, it was said to me, so I said. The English above gives it as recited to me and I have recited them. Either way, the Prophet's ﷺ answer in this report is given as something said to him and then said by him. The article reads nothing further into the difference between the two renderings.",
            "bn": "পাতার আরবি পাঠ ইংরেজির চেয়ে সাদামাটা: কীলা লী, ফাকুলতু, আমাকে বলা হয়েছে, তাই আমি বলেছি। ওপরের ইংরেজিতে আছে, আমার কাছে তিলাওয়াত করা হয়েছে আর আমি তিলাওয়াত করেছি। যেভাবেই পড়ি, এ বর্ণনায় নবী ﷺ-এর জবাবটা একই রকম: কথাটা আগে তাঁকে বলা হয়েছে, তারপর তিনি নিজে বলেছেন। দুই অনুবাদের পার্থক্য থেকে এ লেখা আর কিছু টেনে আনে না।"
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
            "en": "Among the reports Ibn Kathir gathers on the surah's standing is Uqba ibn Amir's, which, he notes, Muslim records by more than one chain. In the quranx English of Sahih Muslim 814b: 'Uqba b. 'Amir reported: The Messenger of Allah (ﷺ) said to me: There have been sent down to me verses the like of which had never been seen before. They are the Mu'awwadhatain.",
            "bn": "সূরাটির মর্যাদা নিয়ে ইবন কাসীর যেসব বর্ণনা একত্র করেন, তার একটি উকবা ইবন আমির (রাঃ)-এর। ইবন কাসীর জানান, মুসলিম এটি একটির বেশি সূত্রে এনেছেন। সহীহ মুসলিম ৮১৪খ-এর কুরানএক্স ইংরেজির অনুবাদ: উকবা ইবন আমির (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ আমাকে বললেন: আমার উপর এমন কিছু আয়াত নাজিল হয়েছে, যার মতো আয়াত আগে কখনো দেখা যায়নি। সেগুলো হলো মুআওয়িযাতাইন।"
          },
          {
            "en": "Ibn Kathir also points back to A'isha's report of the Prophet's ﷺ practice at night, which the reflection on 2:102 in this module already gives. In the quranx English of Sahih al-Bukhari 5017: Narrated 'Aisha: Whenever the Prophet (ﷺ) went to bed every night, he used to cup his hands together and blow over it after reciting Surat Al-Ikhlas, Surat Al-Falaq and Surat An-Nas, and then rub his hands over whatever parts of his body he was able to rub, starting with his head, face and front of his body. He used to do that three times.",
            "bn": "রাতে নবী ﷺ কী করতেন, আয়েশা (রাঃ)-এর সে বর্ণনার দিকেও ইবন কাসীর ইঙ্গিত করেন। এ মডিউলে ২:১০২ আয়াতের আলোচনায় বর্ণনাটি আগেই এসেছে। সহীহ বুখারী ৫০১৭-এর কুরানএক্স ইংরেজির অনুবাদ: আয়েশা (রাঃ) বর্ণনা করেন, প্রতি রাতে নবী ﷺ যখন বিছানায় যেতেন, দুই হাতের তালু একত্র করতেন এবং সূরা ইখলাস, সূরা ফালাক ও সূরা নাস পড়ে তাতে ফুঁ দিতেন। তারপর শরীরের যতটুকু পারতেন, দুই হাত বুলিয়ে নিতেন, শুরু করতেন মাথা, মুখমণ্ডল আর শরীরের সামনের দিক থেকে। এমনটি তিনি করতেন তিনবার।"
          },
          {
            "en": "On recitation after prayer, Ibn Kathir cites Uqba's report through Ali ibn Rabah, which at-Tirmidhi also records. In the quranx English of Jami' at-Tirmidhi 2903: Narrated 'Uqbah bin 'Amir: \"The Messenger of Allah (ﷺ) ordered me to recite Al-Mu'awwidhatain at the end of every Salat.\" The page gives at-Tirmidhi's verdict as hasan gharib; Ibn Kathir reports him calling it gharib. The verse itself ends at the Lord of al-falaq. What refuge is sought from begins in 113:2, and the companion surah opens with the same two words.",
            "bn": "নামাজের পরে পড়া নিয়ে ইবন কাসীর আনেন আলী ইবন রাবাহের সূত্রে উকবা (রাঃ)-এর বর্ণনা, যা তিরমিযীও বর্ণনা করেছেন। জামি তিরমিযী ২৯০৩-এর কুরানএক্স ইংরেজির অনুবাদ: উকবা ইবন আমির (রাঃ) বর্ণনা করেন, \"আল্লাহর রাসূল ﷺ আমাকে প্রত্যেক নামাজের শেষে আল-মুআওয়িযাতাইন পড়ার আদেশ দিয়েছেন।\" পাতাটিতে তিরমিযীর রায় হাসান গরীব। ইবন কাসীর জানান, তিরমিযী একে গরীব বলেছেন। আয়াতটি নিজে থামে ফালাকের রবে এসে। কিসের অনিষ্ট থেকে আশ্রয়, সে কথা শুরু হয় ১১৩:২-এ। আর সঙ্গী সূরাটিও শুরু হয় একই দুটি শব্দে।"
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
            "en": "The moon reading has a hadith behind it. In the quranx text of Jami' at-Tirmidhi 3366, 'A'isha narrates that the Prophet ﷺ looked at the moon and said: \"O 'A'isha, seek refuge with Allah from the evil of this, for this is the ghasiq when it waqaba.\" At-Tirmidhi grades it hasan sahih. Ibn Kathir calls this narration the mainstay of those who hold the moon view, and notes that at-Tirmidhi and an-Nasa'i carry it in the tafsir books of their Sunans.",
            "bn": "চাঁদের ব্যাখ্যার পেছনে একটি হাদীস আছে। কুরআনএক্স-এ জামে তিরমিযীর ৩৩৬৬ নম্বর হাদীসে আয়েশা (রাঃ) বর্ণনা করেন, নবী ﷺ চাঁদের দিকে তাকিয়ে বললেন: \"হে আয়েশা, এর অনিষ্ট থেকে আল্লাহর কাছে আশ্রয় চাও। কারণ এটাই সেই গাসিক, যখন তা ওয়াকাব করে।\" তিরমিযী হাদীসটিকে হাসান সহীহ বলেছেন। ইবন কাসীরের ভাষায়, যাঁরা চাঁদের মত ধরেন, এই বর্ণনাই তাঁদের মূল ভরসা। তিনি আরও জানান, তিরমিযী ও নাসাঈ নিজ নিজ সুনানের তাফসীর অধ্যায়ে এটি এনেছেন।"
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
  }
});
