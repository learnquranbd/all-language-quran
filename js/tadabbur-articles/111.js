/**
 * Tadabbur long-form articles — surah 111.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "111:1": {
    "sections": [
      {
        "h": {
          "en": "One Verb, Said Twice",
          "bn": "একই ক্রিয়া, দুইবার"
        },
        "p": [
          {
            "en": "Tabbat yada Abi Lahab wa-tabb: may the hands of Abu Lahab be ruined, and ruined is he. The verse has five Arabic words: tabbat, yada, Abi, Lahab and wa-tabb. The same verb comes twice. First it falls on the hands, yada, a pair of them; then on the man himself. Al-Baghawi defines the noun of the root, at-tabab, as loss and destruction, and Ma'arif al-Qur'an gives the verb's sense as to perish.",
            "bn": "তাব্বাত ইয়াদা আবী লাহাবিওঁ ওয়া তাব্ব: আবু লাহাবের দুই হাত ধ্বংস হোক, আর ধ্বংস হয়েছে সে নিজেও। আয়াতে আরবি শব্দ পাঁচটি: তাব্বাত, ইয়াদা, আবী, লাহাব আর ওয়া-তাব্ব। একই ক্রিয়া আসে দুইবার। প্রথমবার তা পড়ে হাতের উপর, ইয়াদা মানে এক জোড়া হাত। দ্বিতীয়বার পড়ে লোকটির নিজের উপর। বাগাভী এই ধাতুর বিশেষ্য আত-তাবাবের অর্থ বলেন ক্ষতি আর ধ্বংস। মাআরিফুল কুরআন ক্রিয়াটির অর্থ দেয় বিনাশ হওয়া।"
          },
          {
            "en": "At-Tabari's paraphrase keeps both verbs in the language of loss: the hands of Abu Lahab lost, and he lost. He adds what the hands stand for: what is meant is that his work came to ruin. The Muyassar ties the loss to its cause, his harming the Messenger of Allah ﷺ, and ends: the loss of Abu Lahab has come true. As-Sa'di introduces the man before the words. He was the Prophet's ﷺ uncle, fierce in enmity and harm towards him, with neither religion in him nor any zeal for his own kin.",
            "bn": "তাবারীর ব্যাখ্যায় দুটি ক্রিয়াই ক্ষতির ভাষায়: আবু লাহাবের দুই হাত ক্ষতিগ্রস্ত হলো, আর ক্ষতিগ্রস্ত হলো সে নিজেও। হাত বলতে কী বোঝানো হয়েছে, তাও তিনি বলে দেন: উদ্দেশ্য হলো, তার আমল বরবাদ হয়ে গেল। মুয়াসসার ক্ষতির কারণটাও জুড়ে দেয়: রাসূলুল্লাহ ﷺ-কে কষ্ট দেওয়ার কারণে সে হতভাগা হলো। তারপর শেষ করে এই বলে: আবু লাহাবের ক্ষতি বাস্তবে ঘটে গেছে। সা'দী শব্দে যাওয়ার আগে লোকটির পরিচয় দেন। সে ছিল নবী ﷺ-এর চাচা, তাঁর প্রতি তীব্র শত্রুতা রাখত, তাঁকে কষ্ট দিত। তার ভেতরে দ্বীনও ছিল না, আত্মীয়ের জন্য টানও ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Lost, Failed, Gone Astray",
          "bn": "হারাল, ব্যর্থ হলো, পথ হারাল"
        },
        "p": [
          {
            "en": "Al-Qurtubi lists what the early authorities said tabbat means, each with a name. Lost, said Qatada; failed, said Ibn 'Abbas; went astray, said 'Ata'; perished, said Sa'id ibn Jubayr. At-Tabari carries Qatada by two chains with the same word, lost, and Ibn Zayd in at-Tabari defines at-tabb outright as khusran, loss. Al-Baghawi joins two of the senses, failed and lost.",
            "bn": "তাব্বাত শব্দের অর্থ নিয়ে পূর্বসূরিরা কে কী বলেছেন, কুরতুবী নাম ধরে ধরে তার তালিকা দেন। কাতাদা বলেন, ক্ষতিগ্রস্ত হলো। ইবন আব্বাস (রাঃ) বলেন, ব্যর্থ হলো। আতা বলেন, পথ হারাল। সাঈদ ইবন জুবাইর বলেন, ধ্বংস হলো। তাবারী দুটি সনদে কাতাদার একই শব্দ আনেন, ক্ষতিগ্রস্ত হলো। তাবারীর বর্ণনায় ইবন যায়েদ সরাসরি বলেন, তাব্ব মানে খুসরান, ক্ষতি। বাগাভী দুটি অর্থ একসঙ্গে রাখেন: ব্যর্থ হলো, ক্ষতিগ্রস্ত হলো।"
          },
          {
            "en": "Ibn Kathir's Arabic widens the loss from the hands to all they did: lost and failed, and his deeds and his striving went astray. As-Sa'di reads the two verbs as two outcomes: his hands lost and he became wretched, and then, for wa-tabb, he made no profit. The glosses do not compete. Each shows one face of the same ruin. Together they say that nothing this man set his hands to reached the end he wanted.",
            "bn": "ইবন কাসীরের আরবি ভাষ্যে ক্ষতিটা হাত ছাড়িয়ে তার সব কাজে ছড়িয়ে যায়: ক্ষতিগ্রস্ত হলো, ব্যর্থ হলো, তার আমল আর তার চেষ্টা পথ হারাল। সা'দী দুটি ক্রিয়াকে পড়েন দুটি পরিণতি হিসেবে। প্রথমটিতে তার হাত ক্ষতিগ্রস্ত হলো আর সে হতভাগা হলো। দ্বিতীয়টি, ওয়া-তাব্ব, মানে সে কোনো লাভ পেল না। এসব ব্যাখ্যা একে অন্যের প্রতিদ্বন্দ্বী নয়। প্রতিটি একই ধ্বংসের একেকটি দিক দেখায়। সব মিলিয়ে কথা একটাই: এই লোকটি যে কাজে হাত দিয়েছিল, তার কোনোটিই সে যেখানে পৌঁছাতে চেয়েছিল সেখানে পৌঁছায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Curse and Its Answer",
          "bn": "বদদোয়া, তারপর তার জবাব"
        },
        "p": [
          {
            "en": "Why say it twice? Al-Qurtubi and al-Baghawi both report al-Farra': the first is a prayer against him and the second is a report, as one says, may Allah destroy him, and He has done so. At-Tabari records the same view from some of the people of Arabic without naming them, and Ibn Kathir states it in his own words: the first is a supplication against him, the second information about him. At-Tabari's own paraphrase, given before that view, uses the plain past for both verbs, so the prayer reading reaches him as a report from others.",
            "bn": "একই কথা দুইবার কেন? কুরতুবী আর বাগাভী দুজনেই ফাররার মত উল্লেখ করেন: প্রথমটি তার বিরুদ্ধে বদদোয়া, দ্বিতীয়টি সংবাদ। যেমন কেউ বলে, আল্লাহ তাকে ধ্বংস করুন, আর তিনি তা করেও ফেলেছেন। তাবারী একই মত আনেন কয়েকজন আরবি ভাষাবিদের নামে, তাঁদের নাম বলেন না। ইবন কাসীর মতটি নিজের ভাষায় বলেন: প্রথমটি তার বিরুদ্ধে দোয়া, দ্বিতীয়টি তার সম্পর্কে খবর। তবে তাবারীর নিজের ব্যাখ্যা, যা এই মতের আগে আসে, দুটি ক্রিয়াকেই সাধারণ অতীতকালে রাখে। বদদোয়ার ব্যাখ্যাটি তাই তাঁর কাছে অন্যদের মত হিসেবেই আসে।"
          },
          {
            "en": "A reading supports the split. At-Tabari mentions that in 'Abd Allah's reading the verse runs wa-qad tabb, and he has indeed perished, and the argument he records is that qad marks a report. Al-Baghawi gives the same reading from 'Abd Allah, and al-Qurtubi from 'Abd Allah and Ubayy. Al-A'mash recited it so, at-Tabari and al-Qurtubi note, and the Arabic of Sahih al-Bukhari 4971 ends the same way: thus al-A'mash read it that day. The recited text is wa-tabb.",
            "bn": "একটি পাঠ এই ভাগকে সমর্থন করে। তাবারী উল্লেখ করেন, আবদুল্লাহ (রাঃ)-এর পাঠে আয়াতটি এভাবে: ওয়া কাদ তাব্ব, আর সে সত্যিই ধ্বংস হয়ে গেছে। তাবারী যে যুক্তিটি তুলে ধরেন তা হলো, কাদ শব্দটি বোঝায় এটি সংবাদ। বাগাভীও এ পাঠ আনেন আবদুল্লাহ (রাঃ) থেকে, আর কুরতুবী আনেন আবদুল্লাহ ও উবাই (রাঃ) থেকে। তাবারী ও কুরতুবী জানান, আ'মাশ এভাবেই পড়তেন। সহীহ বুখারীর ৪৯৭১ নম্বর হাদীসের আরবিও শেষ হয় একই কথায়: সেদিন আ'মাশ এভাবেই পড়েছিলেন। তিলাওয়াতের পাঠে আছে ওয়া-তাব্ব।"
          },
          {
            "en": "Ma'arif al-Qur'an explains what the pairing does. The first sentence invokes destruction on Abu Lahab; the second declares the result. The prayer, it says, answered the indignation of the Muslims: Abu Lahab had called down ruin on the Prophet ﷺ, and they wished the same to be called down on him. Allah granted that wish and told them in the same breath that the invocation had taken effect. On this reading the five words hold the curse and its fulfilment together, the answer given in the same breath as the prayer.",
            "bn": "জোড়াটা কী কাজ করছে, মাআরিফুল কুরআন তা বুঝিয়ে বলে। প্রথম বাক্য আবু লাহাবের উপর ধ্বংস কামনা করে, দ্বিতীয়টি ফলাফল ঘোষণা করে। মাআরিফ বলে, এই বদদোয়া ছিল মুসলমানদের ক্ষোভের জবাব। আবু লাহাব নবী ﷺ-এর জন্য ধ্বংস কামনা করেছিল, তাই তাঁদের মনের ইচ্ছা ছিল, তার বিরুদ্ধেও একই বদদোয়া হোক। আল্লাহ সেই ইচ্ছা পূরণ করলেন, আর একই সঙ্গে জানিয়ে দিলেন যে বদদোয়া কার্যকর হয়ে গেছে। এভাবে পড়লে পাঁচটি শব্দের মধ্যেই বদদোয়া আর তার পূর্ণতা একসঙ্গে ধরা আছে। দোয়া আর তার জবাব এসেছে একই নিঃশ্বাসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Hands Come First",
          "bn": "আগে কেন হাতের কথা"
        },
        "p": [
          {
            "en": "Why the hands, and not the man alone? Al-Qurtubi's first answer comes from ordinary life: the hands are singled out because most work is done with them. Then, under the words it is said, he takes the hands to mean the man himself, citing bima qaddamat yadaka, for what your hands have sent ahead, which he glosses as yourself; Ma'arif al-Qur'an cites the same phrase at 22:10. This is the way of Arabic, al-Qurtubi says, to name part of a thing for the whole: the hand of time struck him, the hand of calamities and of death.",
            "bn": "শুধু লোকটির কথা না বলে হাতের কথা কেন? কুরতুবীর প্রথম উত্তর রোজকার জীবন থেকে: মানুষের বেশির ভাগ কাজ হয় হাত দিয়ে, তাই হাতকে আলাদা করে বলা হয়েছে। তারপর 'বলা হয়' কথাটি দিয়ে তিনি আরেকটি অর্থ আনেন: হাত মানে লোকটি নিজেই। প্রমাণ হিসেবে আনেন বিমা কাদ্দামাত ইয়াদাক, তোমার হাত যা আগে পাঠিয়েছে, আর ব্যাখ্যা করেন, অর্থাৎ তুমি নিজে। মাআরিফুল কুরআন একই বাক্যাংশ উল্লেখ করে ২২:১০ আয়াত থেকে। কুরতুবী বলেন, আরবি ভাষার রীতিই হলো অংশের নাম দিয়ে পুরোটাকে বোঝানো। যেমন বলা হয়, কালের হাত তাকে আঘাত করল, বিপদের হাত, মৃত্যুর হাত।"
          },
          {
            "en": "Al-Baghawi sets out three views and does not choose. The first matches al-Qurtubi's second: the verse speaks of the hands but means the whole self, as the Arabs name a part for the whole. The second, under it is said, makes yad an extra word, a sila, as in the hand of time and the hand of calamities. The third takes the hand as wealth and possessions, as one says of a poor man that little is in his hand. So one idiom, the hand of time, serves al-Qurtubi for part and whole, and al-Baghawi for an extra word.",
            "bn": "বাগাভী তিনটি মত সাজিয়ে দেন, কোনোটিকে বেছে নেন না। প্রথমটি কুরতুবীর দ্বিতীয় মতের সঙ্গে মেলে: আয়াত হাতের কথা বলে, কিন্তু বোঝায় পুরো মানুষটিকে, যেমন আরবরা অংশের নামে পুরোটাকে বোঝায়। দ্বিতীয়টি তিনি আনেন 'বলা হয়' দিয়ে: ইয়াদ শব্দটি এখানে বাড়তি, সিলা। যেমন বলা হয় কালের হাত, বিপদের হাত। তৃতীয় মতে হাত মানে ধন-সম্পদ আর মালিকানা। গরিব লোক সম্পর্কে যেমন বলা হয়, তার হাতে সামান্যই আছে। তাহলে একই কথা, কালের হাত, কুরতুবীর কাছে অংশ দিয়ে পুরোটা বোঝানোর উদাহরণ, আর বাগাভীর কাছে বাড়তি শব্দের উদাহরণ।"
          },
          {
            "en": "Ma'arif al-Qur'an also relays, through al-Bayhaqi, a report from Ibn 'Abbas that links the word hands to something Abu Lahab said about his own hands. It gives no grading for it, so it is only mentioned here, and nothing is built on it. The explanations above stand without it. On any of them the verse speaks first of what the man did and held, and only then of the man.",
            "bn": "মাআরিফুল কুরআন বাইহাকীর সূত্রে ইবন আব্বাস (রাঃ) থেকে আরেকটি বর্ণনা আনে, যা হাত শব্দটিকে নিজের হাত নিয়ে আবু লাহাবের বলা এক কথার সঙ্গে জোড়ে। মাআরিফ এর কোনো মান উল্লেখ করেনি, তাই এখানে শুধু এর উল্লেখটুকুই থাকল, এর উপর কিছু দাঁড় করানো হলো না। ওপরের ব্যাখ্যাগুলো এটি ছাড়াই দাঁড়িয়ে থাকে। যে ব্যাখ্যাই ধরা হোক, আয়াত আগে বলে লোকটি কী করেছে আর কী ধরে রেখেছে, তারপর বলে লোকটির কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Kunya, Not a Name",
          "bn": "নামের বদলে কুনিয়াত"
        },
        "p": [
          {
            "en": "Ibn Kathir, al-Baghawi and al-Qurtubi give his name as 'Abd al-'Uzza ibn 'Abd al-Muttalib, and the article on 111:3 in this series gives the background to the kunya Abu Lahab, so it is not retold. Al-Qurtubi asks a further question: why does the Qur'an use a kunya for him at all? Some, he says, thought this showed that an idolater may be given a kunya, and he calls that false. Then he gives four reasons, which he attributes to the scholars, for why Allah called him Abu Lahab.",
            "bn": "ইবন কাসীর, বাগাভী আর কুরতুবী তার নাম বলেন আবদুল উযযা ইবন আবদুল মুত্তালিব। আবু লাহাব কুনিয়াতের পটভূমি এই সিরিজে ১১১:৩ আয়াতের লেখায় আছে, তাই এখানে আর বলা হচ্ছে না। কুরতুবী আরেকটি প্রশ্ন তোলেন: কুরআন আদৌ তার জন্য কুনিয়াত ব্যবহার করল কেন? তিনি বলেন, কেউ কেউ ভেবেছে, এ থেকে প্রমাণ হয় যে মুশরিককে কুনিয়াত দিয়ে ডাকা যায়। কুরতুবী এ ধারণাকে বাতিল বলেন। তারপর আলেমদের বরাতে চারটি কারণ দেন, কেন আল্লাহ তাকে আবু লাহাব বলে উল্লেখ করেছেন।"
          },
          {
            "en": "First, his name was 'Abd al-'Uzza, servant of al-'Uzza, an idol, and Allah never in His Book joined servitude to an idol. Second, he was better known by the kunya than by his name. Third, a name is nobler than a kunya, so Allah lowered him from the nobler to the lesser, since he had to be mentioned; that, al-Qurtubi says, is why Allah calls the prophets by their names. Fourth, Allah meant to make the ascription true by putting him in the Fire, so that he would be its father in fact.",
            "bn": "প্রথম কারণ: তার নাম ছিল আবদুল উযযা, অর্থাৎ উযযার দাস। উযযা একটি মূর্তি, আর আল্লাহ তাঁর কিতাবে কোথাও দাসত্বকে কোনো মূর্তির সঙ্গে জোড়েননি। দ্বিতীয় কারণ: নামের চেয়ে কুনিয়াতেই সে বেশি পরিচিত ছিল। তৃতীয় কারণ: কুনিয়াতের চেয়ে নাম বেশি মর্যাদার। তার উল্লেখ যখন করতেই হবে, আল্লাহ তাকে বেশি মর্যাদার জায়গা থেকে নামিয়ে কম মর্যাদায় রাখলেন। কুরতুবী বলেন, এ কারণেই আল্লাহ নবীদের ডেকেছেন তাঁদের নাম ধরে। চতুর্থ কারণ: আল্লাহ চেয়েছেন তাকে আগুনে প্রবেশ করিয়ে এই সম্বন্ধকে সত্যি করে দিতে, যাতে সে সত্যিকার অর্থেই আগুনের পিতা হয়।"
          },
          {
            "en": "Ma'arif al-Qur'an gives two of these in brief: the real name smacked of paganism, and lahab links to the flame of Hell. On how the word was read, al-Baghawi reports that Ibn Kathir, the reader and not the commentator, recited Abi Lahb with the h unvoiced, and al-Qurtubi adds Mujahid, Humayd and Ibn Muhaysin. Both say that no one read dhati lahab in 111:3 that way: there the h is voiced by all, al-Baghawi says, to match the verse-endings, and al-Qurtubi says they kept to the endings of the verses.",
            "bn": "মাআরিফুল কুরআন এর দুটি কারণ সংক্ষেপে দেয়: আসল নামে পৌত্তলিকতার গন্ধ ছিল, আর লাহাব শব্দের সঙ্গে জাহান্নামের শিখার যোগ আছে। শব্দটির উচ্চারণ নিয়ে বাগাভী জানান, ইবন কাসীর, এখানে তাফসীরকার নন, কারী ইবন কাসীর, পড়তেন আবী লাহব, হা অক্ষরে সাকিন দিয়ে। কুরতুবী এই তালিকায় মুজাহিদ, হুমাইদ আর ইবন মুহাইসিনের নাম যোগ করেন। দুজনেই বলেন, ১১১:৩ আয়াতের যাতা লাহাব কেউ এভাবে পড়েননি। সেখানে সবাই হা-তে যবর দিয়ে পড়েছেন। বাগাভীর কারণ আয়াতের শেষের মিল রক্ষা, আর কুরতুবীও বলেন, তাঁরা আয়াতের শেষগুলোর দিকে খেয়াল রেখেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Accounts of the Occasion",
          "bn": "নাযিলের উপলক্ষ, চার বর্ণনা"
        },
        "p": [
          {
            "en": "The best-known occasion is the scene on as-Safa after 26:214 came down, which Ibn Kathir gives from al-Bukhari and al-Qurtubi from the two Sahihs in Muslim's wording; it is told in this series under 26:214 and pointed to under 111:2. Al-Bukhari's Sahih also has a short form of the same report, number 4973, which keeps only Abu Lahab's retort to the warning and the revelation that followed. Its fuller form, Sahih al-Bukhari 4971, is quoted in the article on 7:184 in this series, and the wording is left to that page.",
            "bn": "নাযিলের সবচেয়ে পরিচিত উপলক্ষ হলো ২৬:২১৪ আয়াত নাযিলের পর সাফা পাহাড়ের ঘটনা। ইবন কাসীর এটি আনেন বুখারী থেকে, আর কুরতুবী আনেন দুই সহীহ থেকে, মুসলিমের শব্দে। এই সিরিজে ঘটনাটি বলা হয়েছে ২৬:২১৪ আয়াতের লেখায়, আর ১১১:২ আয়াতের লেখায় তার দিকে ইশারা আছে। সহীহ বুখারীতে একই বর্ণনার একটি ছোট রূপ আছে, ৪৯৭৩ নম্বরে। তাতে শুধু সতর্কবাণীর জবাবে আবু লাহাবের কটুক্তি আর তারপর আয়াত নাযিলের কথাটুকু আছে। এর পূর্ণ রূপ, সহীহ বুখারী ৪৯৭১, এই সিরিজে ৭:১৮৪ আয়াতের লেখায় উদ্ধৃত হয়েছে। হাদীসের শব্দগুলো সেখানেই দেখে নিন।"
          },
          {
            "en": "Al-Qurtubi gives a second account from 'Abd al-Rahman ibn Zayd, which at-Tabari also carries from Ibn Zayd: Abu Lahab asked what he would gain by believing, and cursed a religion that would make him and the Muslims equal; so the verse came down. A third, from 'Abd al-Rahman ibn Kaysan, has him meeting the delegations who came to the Prophet ﷺ and turning them away by calling him a liar and a sorcerer, until the Prophet ﷺ was grieved by it. A fourth, introduced with it is said, has him meaning to throw a stone at the Prophet ﷺ, until Allah stopped him.",
            "bn": "কুরতুবী দ্বিতীয় বর্ণনা আনেন আবদুর রহমান ইবন যায়েদ থেকে, তাবারীও ইবন যায়েদ থেকে এটি আনেন। তাতে আছে, ঈমান আনলে সে কী পাবে, আবু লাহাব তা জানতে চেয়েছিল। তারপর যে দ্বীন তাকে আর মুসলমানদের সমান করে দেয়, সেই দ্বীনকে সে অভিশাপ দিয়েছিল। তখন আয়াত নাযিল হয়। তৃতীয় বর্ণনা আবদুর রহমান ইবন কাইসান থেকে। নবী ﷺ-এর খোঁজে যেসব প্রতিনিধিদল আসত, আবু লাহাব তাদের সঙ্গে দেখা করে তাঁকে মিথ্যাবাদী আর জাদুকর বলত, আর তারা ফিরে যেত। এতে নবী ﷺ ব্যথিত হয়েছিলেন। চতুর্থ বর্ণনা আসে 'বলা হয়' দিয়ে: সে নবী ﷺ-এর দিকে পাথর ছুঁড়তে চেয়েছিল, আল্লাহ তাকে থামিয়ে দেন।"
          },
          {
            "en": "No grading is given for these three. Ma'arif al-Qur'an puts a stone into the as-Safa scene itself, saying Abu Lahab picked one up to hit him. Al-Qurtubi also relays, with no chain, the account of Tariq ibn 'Abd Allah al-Muharibi, who saw a man calling people at the market of Dhu l-Majaz while another behind him pelted him until his legs bled and calling him a liar; he was told the second man was his uncle Abu Lahab. A similar report from Rabi'a ibn 'Abbad is noted under 111:3.",
            "bn": "এই তিনটির কোনো মান উল্লেখ করা হয়নি। মাআরিফুল কুরআন সাফার ঘটনাতেই পাথরের কথা আনে: আবু লাহাব তাঁকে মারার জন্য পাথর তুলে নিয়েছিল। কুরতুবী সনদ ছাড়া তারিক ইবন আবদুল্লাহ আল-মুহারিবীর একটি বর্ণনাও আনেন। যুল মাজাযের বাজারে তিনি দেখেছিলেন, এক ব্যক্তি মানুষকে ডাকছেন, আর আরেকজন তাঁর পেছন থেকে তাঁকে লক্ষ্য করে ছুঁড়ে মারছে, এমনকি তাঁর পা থেকে রক্ত ঝরছে, আর বলছে, সে মিথ্যাবাদী। জিজ্ঞেস করে তিনি জানলেন, দ্বিতীয় লোকটি তাঁর চাচা আবু লাহাব। রবীআ ইবন আব্বাদের একই রকম বর্ণনার উল্লেখ আছে ১১১:৩ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Written Before He Was Born",
          "bn": "জন্মের আগেই লেখা"
        },
        "p": [
          {
            "en": "Al-Qurtubi's third question concerns decree. He relays from Ibn 'Abbas a narration about the creation of the Pen that places this verse among what was written; he gives it no chain or grading, so it is only mentioned here. He then reports that al-Hasan was asked whether the verse was in the Mother of the Book, and whether Abu Lahab was able not to burn in the Fire. Al-Hasan swore that he was not able, and that it was in the Book of Allah before Abu Lahab and his parents were created.",
            "bn": "কুরতুবীর তৃতীয় আলোচনা তাকদীর নিয়ে। তিনি ইবন আব্বাস (রাঃ) থেকে কলম সৃষ্টির একটি বর্ণনা আনেন, যা এই আয়াতকে লিখে রাখা বিষয়গুলোর মধ্যে রাখে। তিনি এর কোনো সনদ বা মান উল্লেখ করেননি, তাই এখানে শুধু উল্লেখটুকুই থাকল। এরপর তিনি জানান, হাসানকে জিজ্ঞেস করা হয়েছিল, এ আয়াত কি উম্মুল কিতাবে ছিল, আর আবু লাহাবের কি আগুনে না জ্বলার সামর্থ্য ছিল? হাসান কসম করে বললেন, সে সামর্থ্য তার ছিল না। আবু লাহাব আর তার বাবা-মাকে সৃষ্টির আগেই কথাটি আল্লাহর কিতাবে ছিল।"
          },
          {
            "en": "Al-Qurtubi supports this with the hadith of the argument between Adam (AS) and Musa (AS), which he says has passed earlier; it is named here and not quoted. This is al-Qurtubi's discussion, reported as his. It touches the question of how what Allah has written meets what a person chooses, and this article takes no side in it. What the article keeps is narrower: the commentators read the verse as a settled word about one named man, which is exactly why no reader may repeat it over anyone else.",
            "bn": "কুরতুবী এর পক্ষে আদম (আঃ) ও মূসা (আঃ)-এর বিতর্কের হাদীসটি আনেন, আর বলেন, এর আলোচনা আগেই হয়ে গেছে। এখানে হাদীসটির শুধু নাম নেওয়া হলো, উদ্ধৃতি নয়। আলোচনাটি কুরতুবীর, আর তাঁর আলোচনা হিসেবেই তা তুলে ধরা হলো। আল্লাহর লিখে রাখা আর মানুষের বেছে নেওয়া কীভাবে মেলে, প্রশ্নটি সেদিকে যায়, আর এই লেখা সে প্রশ্নে কোনো পক্ষ নেয় না। এখান থেকে লেখাটি যা নেয় তা আরও সীমিত। তাফসীরকারেরা আয়াতটিকে পড়েন নাম ধরে বলা একজন মানুষ সম্পর্কে চূড়ান্ত কথা হিসেবে। ঠিক এ কারণেই কোনো পাঠক অন্য কারও উপর এ কথা আওড়াতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ruin That Came to Pass",
          "bn": "যে ধ্বংস সত্যি হলো"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an, having said that wa-tabb announced the prayer had taken effect, gives an account of his end and names its source as Bayan ul-Qur'an, from Ruh. Seven days after the battle of Badr, it says, he fell ill with plague; people avoided him for fear of contagion and kept him in a house apart, where he died. His body lay untouched for three days, until people taunted his sons; labourers were hired, who pushed the body into a pit with a stick and covered it with stones.",
            "bn": "মাআরিফুল কুরআন বলেছে, ওয়া-তাব্ব জানিয়ে দিয়েছে যে বদদোয়া কার্যকর হয়েছে। এরপর সে তার মৃত্যুর একটি বিবরণ দেয়, সূত্র হিসেবে লেখে: বয়ানুল কুরআন, রূহ থেকে। মাআরিফ বলে, বদর যুদ্ধের ৭ দিন পর সে প্লেগে আক্রান্ত হয়। ছোঁয়াচে রোগের ভয়ে লোকেরা তাকে এড়িয়ে চলত, তাকে আলাদা এক ঘরে রেখে দিয়েছিল, আর সেখানেই সে মারা যায়। ৩ দিন তার লাশ কেউ ছোঁয়নি। শেষে লোকেরা তার ছেলেদের খোঁটা দিতে লাগল। তখন মজুর ভাড়া করা হলো। তারা লাঠি দিয়ে লাশটি একটি গর্তে ঠেলে ফেলে পাথর দিয়ে ঢেকে দিল।"
          },
          {
            "en": "This is Ma'arif's report, given with the source it names and no grading, and it is told here once. It describes one man's end as a commentator records it. It licenses nothing against any living person or community, and it gives no ground for any statement about his descendants, his relatives, or any family or clan today, the Prophet's ﷺ own clan included. The ruin the verse names is the ruin of one man's work against the message, and the Qur'an named him; no reader is given the right to pronounce it over anyone else.",
            "bn": "এটি মাআরিফের বর্ণনা। যে সূত্রের নাম মাআরিফ নিয়েছে তা সহ এখানে দেওয়া হলো, কোনো মান উল্লেখ ছাড়া, আর একবারই বলা হলো। এতে একজন মানুষের পরিণতির কথা আছে, যেমনটা একজন তাফসীরকার লিখে রেখেছেন। জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ বর্ণনা কিছুরই অনুমতি দেয় না। তার বংশধর, আত্মীয়স্বজন, কিংবা আজকের কোনো পরিবার বা গোত্র, এমনকি নবী ﷺ-এর নিজের গোত্র সম্পর্কেও কোনো কথা বলার ভিত্তি এতে নেই। আয়াত যে ধ্বংসের কথা বলে, তা বার্তার বিরুদ্ধে একজন মানুষের সব চেষ্টার ধ্বংস। তার নাম নিয়েছে কুরআন। অন্য কারও উপর সে রায় দেওয়ার অধিকার কোনো পাঠককে দেওয়া হয়নি।"
          }
        ]
      }
    ]
  },
  "111:2": {
    "sections": [
      {
        "h": {
          "en": "Six Words, One Man",
          "bn": "ছয় শব্দ, একজন মানুষ"
        },
        "p": [
          {
            "en": "Ma aghna 'anhu maluhu wa ma kasab: his wealth did not avail him, nor what he earned. The verse has six Arabic words: ma, aghna, 'anhu, maluhu, wa-ma and kasab. Maluhu is his wealth, and kasab is a past verb, he earned or gained. Aghna 'anhu is the hinge, and al-Qurtubi explains it by what it failed to do: what he gathered of wealth did not push the punishment of Allah away from him. At-Tabari pairs the same two ideas, availing him and warding off the displeasure of Allah.",
            "bn": "মা আগনা আনহু মালুহু ওয়া মা কাসাব: তার ধন-সম্পদ তার কোনো কাজে আসেনি, আর সে যা অর্জন করেছিল তাও না। আয়াতে আরবি শব্দ ছয়টি: মা, আগনা, আনহু, মালুহু, ওয়া-মা আর কাসাব। মালুহু মানে তার সম্পদ, আর কাসাব অতীতকালের ক্রিয়া, সে উপার্জন করেছিল। আয়াতের মূল কথাটা দাঁড়িয়ে আছে আগনা আনহু-র উপর। কুরতুবী এর ব্যাখ্যা দেন, সম্পদ কী করতে পারেনি তা দেখিয়ে: সে যে সম্পদ জমিয়েছিল, তা আল্লাহর আযাব তার উপর থেকে সরাতে পারেনি। তাবারীও একই দুটি কথা পাশাপাশি রাখেন: তার কাজে আসা, আর তার উপর থেকে আল্লাহর অসন্তোষ ঠেকানো।"
          },
          {
            "en": "The man is the one named in 111:1, Abu Lahab, whom Ibn Kathir describes as one of the uncles of the Messenger of Allah ﷺ who often caused him harm. The verse sits between 111:1, which calls down ruin on his hands and on him, and 111:3 to 111:5, which turn to what awaits him and his wife. This article stays with the middle verse and names the neighbours only to place it. Its subject is narrow: two things a man of standing would have called his strength, and the flat statement that neither held.",
            "bn": "লোকটি আবু লাহাব, ১১১:১ আয়াতে যার নাম এসেছে। ইবন কাসীর তাকে রাসূলুল্লাহ ﷺ-এর চাচাদের একজন বলে পরিচয় দেন, যে প্রায়ই তাঁকে কষ্ট দিত। আয়াতটির আগে ১১১:১, যেখানে তার দুই হাত আর তার নিজের ধ্বংসের কথা এসেছে। পরে ১১১:৩ থেকে ১১১:৫, যেখানে কথা গেছে তার আর তার স্ত্রীর পরিণতির দিকে। এই লেখা মাঝের আয়াতটিতেই থাকবে। পাশের আয়াতগুলোর নাম আসবে শুধু জায়গাটা চেনাতে। বিষয়ও তাই সীমিত: প্রভাবশালী একজন মানুষ যে দুটি জিনিসকে নিজের শক্তি ভাবত, আর আয়াতের সাফ কথা যে কোনোটাই টেকেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Denial or Question",
          "bn": "অস্বীকার, নাকি প্রশ্ন"
        },
        "p": [
          {
            "en": "The first ma can be read two ways, and al-Qurtubi names both without choosing. It may be a negation: his wealth did not avail him. Or it may be a question: what thing did his wealth avail him? At-Tabari writes his paraphrase in the question form: what thing did his wealth avail him, and what did it ward off of Allah's displeasure towards him? Al-Baghawi gives the negation first, glossing it as ma yughni, it does not avail, and then, under the words it is said, the question: what thing will his wealth avail him?",
            "bn": "প্রথম মা দুইভাবে পড়া যায়, আর কুরতুবী দুটোরই উল্লেখ করেন, কোনোটিকে বেছে নেন না। হতে পারে এটি না-বাচক: তার সম্পদ তার কাজে আসেনি। আবার হতে পারে প্রশ্ন: তার সম্পদ তার কী কাজে এসেছে? তাবারী নিজের ব্যাখ্যা লেখেন প্রশ্নের আকারে: তার সম্পদ তার কী উপকার করেছে, আর তার উপর আল্লাহর যে অসন্তোষ, তার কতটুকু ঠেকিয়েছে? বাগাভী আগে না-বাচক অর্থটি দেন, ব্যাখ্যা করেন মা ইউগনী দিয়ে, অর্থাৎ কাজে আসে না। তারপর 'বলা হয়' কথাটি দিয়ে প্রশ্নের অর্থ আনেন: তার সম্পদ তার কী কাজে আসবে?"
          },
          {
            "en": "The second ma, in wa ma kasab, also carries two readings in al-Qurtubi. It may mean that which, so the verse speaks of the things he earned; or, joined to the verb, it may stand for the act itself, so that the sense is his wealth and his earning did not avail him. Al-Qurtubi also reports that al-A'mash read wa ma iktasab, from a longer form of the same root, and narrated that reading from Ibn Mas'ud; the recited text reads kasab. On every reading he lists, the sentence arrives at the same empty hand.",
            "bn": "ওয়া মা কাসাব-এর দ্বিতীয় মা নিয়েও কুরতুবী দুটি সম্ভাবনার কথা বলেন। এর অর্থ হতে পারে 'যা', তখন আয়াত বলছে সে যেসব জিনিস উপার্জন করেছিল তার কথা। আবার ক্রিয়ার সঙ্গে মিলে এটি কাজটিকেই বোঝাতে পারে, তখন অর্থ দাঁড়ায়: তার সম্পদ আর তার উপার্জন তার কাজে আসেনি। কুরতুবী আরও জানান, আ'মাশ পড়তেন ওয়া মা ইকতাসাব, একই ধাতুর একটু লম্বা রূপে, আর এই পাঠ তিনি বর্ণনা করতেন ইবন মাসউদ (রাঃ) থেকে। তিলাওয়াতের পাঠে আছে কাসাব। কুরতুবীর বলা যে পাঠই ধরা হোক, বাক্য শেষে হাত খালিই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Kasab Takes In",
          "bn": "কাসাব শব্দের পরিধি"
        },
        "p": [
          {
            "en": "What did he earn? The most widely carried answer is his children. Ibn Kathir says that Ibn 'Abbas and others took wa ma kasab to mean his children, and that the like is reported from 'A'isha, Mujahid, 'Ata', al-Hasan and Ibn Sirin. 'Ata' appears there only as a name in that list; no words of his own are given. At-Tabari makes the reading his own, they are his children, adds that this is what the people of interpretation said, and gives Mujahid by several chains: his children are of his earning.",
            "bn": "সে কী উপার্জন করেছিল? সবচেয়ে বেশি যে উত্তর বর্ণিত হয়েছে, তা হলো তার সন্তান। ইবন কাসীর বলেন, ইবন আব্বাস (রাঃ) ও অন্যরা ওয়া মা কাসাব-এর অর্থ নিয়েছেন তার সন্তান। আয়েশা (রাঃ), মুজাহিদ, আতা, হাসান আর ইবন সীরীন থেকেও একই কথা বর্ণিত। আতার নাম সেখানে শুধু তালিকায় আছে, তাঁর নিজের কোনো বাক্য উদ্ধৃত হয়নি। তাবারী এই অর্থকেই নিজের মত হিসেবে নেন: তারা তার সন্তান। তিনি যোগ করেন, তাফসীরকারেরা এ কথাই বলেছেন। তারপর কয়েকটি সনদে মুজাহিদের উক্তি আনেন: তার সন্তানেরা তার উপার্জনেরই অংশ।"
          },
          {
            "en": "Not every commentator leads with children. Al-Qurtubi opens with a different pair: what he gathered of wealth, and what he earned of standing, the word jah, rank among people; only then does he bring Mujahid's view of children. Ma'arif al-Qur'an gives two meanings: the profits that came to him from investing his wealth in trade, or his children. Al-Baghawi brings children with the words it is said. The Muyassar folds the gloss into its paraphrase, his wealth and his children. As-Sa'di leaves it as what he earned, unspecified.",
            "bn": "সব তাফসীরকার সন্তান দিয়ে শুরু করেন না। কুরতুবী শুরু করেন অন্য এক জোড়া দিয়ে: সে যে সম্পদ জমিয়েছিল, আর যে প্রভাব অর্জন করেছিল। এখানে শব্দটি জাহ, মানুষের মাঝে মর্যাদা। এর পরেই তিনি সন্তান নিয়ে মুজাহিদের মত আনেন। মাআরিফুল কুরআন দুটি অর্থ দেয়: ব্যবসায় সম্পদ খাটিয়ে সে যে মুনাফা পেয়েছিল, অথবা তার সন্তান। বাগাভী সন্তানের অর্থটি আনেন 'বলা হয়' কথাটি দিয়ে। মুয়াসসার ব্যাখ্যাটি নিজের সরল ভাষ্যের ভেতরেই মিশিয়ে দেয়: তার সম্পদ আর তার সন্তান। সা'দী কথাটি যেমন আছে তেমনই রাখেন: সে যা উপার্জন করেছিল। আলাদা করে কিছু বলেন না।"
          },
          {
            "en": "At-Tabari also carries two reports in which Ibn 'Abbas stepped between Abu Lahab's sons as they quarrelled. In one, through an unnamed man of Banu Makhzum, he says: these are of what he earned. The other, through Abu al-Tufayl, notes that his sight had gone by then, and al-Qurtubi carries it too. The commentators bring these scenes for one purpose, to show how the word kasab was understood by the generation that heard it. They are evidence about a word's meaning among men of that time, and they say nothing about anyone born since.",
            "bn": "তাবারী আরও দুটি বর্ণনা আনেন, যেখানে আবু লাহাবের ছেলেরা ঝগড়া করছিল আর ইবন আব্বাস (রাঃ) তাদের মাঝে গিয়ে দাঁড়িয়েছিলেন। একটি বর্ণনা এসেছে বনু মাখযূমের এক অজ্ঞাতনামা লোকের মাধ্যমে। তাতে তিনি বলেন: এরা তার উপার্জনের অংশ। অন্যটি এসেছে আবুত তুফাইলের সূত্রে। তাতে বলা আছে, ততদিনে তাঁর দৃষ্টিশক্তি চলে গিয়েছিল। কুরতুবীও এ বর্ণনাটি আনেন। তাফসীরকারেরা এসব দৃশ্য আনেন একটিমাত্র উদ্দেশ্যে: যে প্রজন্ম আয়াতটি শুনেছিল, তারা কাসাব শব্দটি কীভাবে বুঝত, তা দেখাতে। সে যুগের মানুষ শব্দটিকে কী অর্থে বুঝত, এগুলো তারই সাক্ষ্য। পরে জন্ম নেওয়া কারও ব্যাপারে এগুলো কিছুই বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Child Counted as Earning",
          "bn": "সন্তানও যখন উপার্জন"
        },
        "p": [
          {
            "en": "Why would earning mean children? Al-Qurtubi and al-Baghawi answer with a saying of the Prophet ﷺ from 'A'isha, and al-Qurtubi says Abu Dawud recorded it. Sunan Abu Dawud 3528, in the published English, reads in full: Narrated Aisha, Ummul Mu'minin: The aunt of Umarah ibn Umayr asked Aisha: I have an orphan in my guardianship. May I enjoy from his property? She said: The Messenger of Allah (ﷺ) said: The pleasantest things a man enjoys come from what he earns, and his child comes from what he earns.",
            "bn": "উপার্জন মানে সন্তান হবে কেন? কুরতুবী আর বাগাভী এর জবাবে আয়েশা (রাঃ) থেকে নবী ﷺ-এর একটি বাণী আনেন। কুরতুবী বলেন, আবু দাউদ এটি বর্ণনা করেছেন। সুনানে আবু দাউদ ৩৫২৮-এর পুরো প্রকাশিত ইংরেজি পাঠের বাংলা দাঁড়ায় এমন: উম্মুল মু'মিনীন আয়েশা (রাঃ) থেকে বর্ণিত। উমারা ইবন উমাইরের ফুফু আয়েশাকে জিজ্ঞেস করলেন: আমার তত্ত্বাবধানে এক এতিম আছে। আমি কি তার সম্পদ থেকে ভোগ করতে পারি? তিনি বললেন: রাসূলুল্লাহ ﷺ বলেছেন: মানুষ যা ভোগ করে, তার মধ্যে সবচেয়ে উত্তম হলো তার নিজের উপার্জন, আর তার সন্তানও তার উপার্জন থেকে।"
          },
          {
            "en": "Three things need saying about it. It is a general narration about a parent's share in a child's means, not attached to this verse; the commentators cite it only to show that the language counts a child as a man's earning. The published text shows no grading from Abu Dawud, and none is added here. And its wording differs slightly from the form al-Qurtubi and al-Baghawi quote, so the published English is given as it stands. Ma'arif al-Qur'an quotes the same saying through al-Qurtubi and draws the same linguistic point from it.",
            "bn": "এ নিয়ে তিনটি কথা বলা দরকার। প্রথমত, বর্ণনাটি সাধারণ: সন্তানের সম্পদে মা-বাবার কতটা অংশ, সে বিষয়ে। এ আয়াতের সঙ্গে এর সরাসরি যোগ নেই। তাফসীরকারেরা এটি আনেন শুধু এটুকু দেখাতে যে আরবি ভাষায় সন্তানকে মানুষের উপার্জন বলা হয়। দ্বিতীয়ত, প্রকাশিত পাঠে আবু দাউদের দেওয়া কোনো মান উল্লেখ নেই, আমরাও এখানে কোনো মান যোগ করিনি। তৃতীয়ত, কুরতুবী ও বাগাভী যে রূপে বাণীটি উদ্ধৃত করেন, তার সঙ্গে এর শব্দে সামান্য পার্থক্য আছে। তাই প্রকাশিত ইংরেজি পাঠ যেমন আছে তেমনই দেওয়া হলো। মাআরিফুল কুরআনও কুরতুবীর সূত্রে একই বাণী এনে একই ভাষাগত কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ransomed With Wealth and Sons",
          "bn": "সম্পদ ও সন্তান দিয়ে মুক্তিপণ"
        },
        "p": [
          {
            "en": "Several commentators attach a report to this verse. In the English abridgement of Ibn Kathir it reads: It has been mentioned from Ibn Mas'ud that when the Messenger of Allah ﷺ called his people to faith, Abu Lahab said, \"Even if what my nephew says is true, I will ransom myself (i.e., save myself) from the painful torment on the Day of Judgement with my wealth and my children.\" Thus, Allah revealed this verse. The Arabic text of Ibn Kathir opens the report with dhukira, it has been mentioned, and gives no chain for it.",
            "bn": "কয়েকজন তাফসীরকার এ আয়াতের সঙ্গে একটি বর্ণনা জুড়ে দেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে আছে: ইবন মাসউদ (রাঃ) থেকে উল্লেখ করা হয়েছে, রাসূলুল্লাহ ﷺ যখন নিজের লোকদের ঈমানের দিকে ডাকলেন, আবু লাহাব বলল: আমার ভাতিজা যা বলছে তা সত্য হলেও কিয়ামতের দিন আমি আমার সম্পদ আর সন্তান দিয়ে নিজেকে যন্ত্রণাদায়ক আযাব থেকে ছাড়িয়ে নেব। তখন আল্লাহ এ আয়াত নাজিল করলেন। ইবন কাসীরের আরবি পাঠে বর্ণনাটি শুরু হয় যুকিরা দিয়ে, অর্থাৎ উল্লেখ করা হয়েছে। এর কোনো সনদ তিনি দেন না।"
          },
          {
            "en": "The others carry the same scene with small differences. Al-Baghawi gives it on the authority of Ibn Mas'ud, set when the Prophet ﷺ called his near relatives to Allah, and in his wording Abu Lahab offers himself, his wealth and his children as ransom. Al-Qurtubi gives it on the authority of Ibn 'Abbas, set when the Prophet ﷺ warned his clan of the Fire. Ma'arif al-Qur'an also gives it from Ibn 'Abbas. None of the four, Ibn Kathir included, supplies a chain or a grading, so it is offered here as a report they carry.",
            "bn": "অন্যরাও একই দৃশ্য আনেন, সামান্য পার্থক্যসহ। বাগাভী এটি আনেন ইবন মাসউদ (রাঃ)-এর বরাতে। তাঁর বর্ণনায় নবী ﷺ নিজের নিকটাত্মীয়দের আল্লাহর দিকে ডাকছিলেন, আর আবু লাহাব নিজেকে, নিজের সম্পদ আর সন্তানকে মুক্তিপণ হিসেবে দেওয়ার কথা বলে। কুরতুবী আনেন ইবন আব্বাস (রাঃ)-এর বরাতে, যখন নবী ﷺ নিজের গোত্রকে জাহান্নামের ব্যাপারে সতর্ক করছিলেন। মাআরিফুল কুরআনও এটি আনে ইবন আব্বাস (রাঃ) থেকে। ইবন কাসীরসহ এই চারটি উৎসের কোনোটিই সনদ বা মান উল্লেখ করেনি। তাই এখানে এটি আনা হলো শুধু তাঁদের উদ্ধৃত একটি বর্ণনা হিসেবে।"
          },
          {
            "en": "The scene on as-Safa, which the commentators place behind the whole surah, is a different matter: al-Bukhari records it from Ibn 'Abbas, and it is told in this series under 26:214. In the Arabic of Sahih al-Bukhari 4770, the revelation it reports runs from 111:1 into this very verse. That narration is too long to quote whole here, and it is not clipped. The ransom report, by contrast, speaks to this verse's two nouns directly: it names wealth and children as the very things he meant to buy his safety with.",
            "bn": "সাফা পাহাড়ের দৃশ্যটি অবশ্য ভিন্ন ব্যাপার। তাফসীরকারেরা সেটিকেই পুরো সূরার পটভূমি ধরেন। বুখারী তা ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেছেন, আর এই ধারায় ২৬:২১৪ আয়াতের লেখায় তা এসেছে। সহীহ বুখারী ৪৭৭০-এর আরবি পাঠে যে নাজিলের কথা আছে, তা ১১১:১ থেকে শুরু হয়ে ঠিক এই আয়াত পর্যন্ত যায়। বর্ণনাটি এত দীর্ঘ যে এখানে পুরোটা উদ্ধৃত করা যায় না, আর কেটে-ছেঁটে আংশিক উদ্ধৃতিও দেওয়া হচ্ছে না। মুক্তিপণের বর্ণনাটি বরং সরাসরি এ আয়াতের দুটি শব্দের কথাই বলে: সম্পদ আর সন্তান, ঠিক যা দিয়ে সে নিজের নিরাপত্তা কিনতে চেয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Then, Now or Hereafter",
          "bn": "তখন, এখন, না পরকালে"
        },
        "p": [
          {
            "en": "Aghna is a past verb, and the commentators do not agree on where the failure it reports takes place. Ma'arif al-Qur'an reads it of this world: when the Divine torment seized him here, neither his wealth nor his children benefited him. The Muyassar turns it to the future: they will not ward off anything of Allah's punishment from him when it comes down on him. As-Sa'di keeps the past: it did not ward off anything of Allah's punishment when that came down on him, and he says the wealth had made him overstep.",
            "bn": "আগনা অতীতকালের ক্রিয়া। কিন্তু এই ব্যর্থতা কোথায় ঘটে, তা নিয়ে তাফসীরকারেরা একমত নন। মাআরিফুল কুরআন একে দুনিয়ার কথা হিসেবে পড়ে: এখানে যখন আল্লাহর আযাব তাকে ধরল, তখন তার সম্পদ বা সন্তান কোনোটাই তার উপকারে আসেনি। মুয়াসসার একে ভবিষ্যতের দিকে ঘুরিয়ে দেয়: আল্লাহর আযাব যখন তার উপর নামবে, এ দুটি তার উপর থেকে কিছুই ঠেকাতে পারবে না। সা'দী অতীতকালই রাখেন: আযাব যখন নামল, তখন সম্পদ তার উপর থেকে কিছুই ঠেকায়নি। তিনি এও বলেন, এই সম্পদই তাকে সীমালঙ্ঘনে ঠেলে দিয়েছিল।"
          },
          {
            "en": "Al-Baghawi glosses the past verb with a present-tense form, ma yughni, it does not avail. Ibn Kathir's report sets Abu Lahab's own boast on the Day of Judgement, and al-Qurtubi speaks of the punishment of Allah without naming a time. The difference is real, and this article keeps it without choosing a side. Whichever time is in view, the claim each of them makes is the same: what he relied on did not stand between him and the punishment of Allah, whenever that punishment reached him.",
            "bn": "বাগাভী অতীতের ক্রিয়াটিকে বর্তমানকাল দিয়ে ব্যাখ্যা করেন: মা ইউগনী, অর্থাৎ কাজে আসে না। ইবন কাসীরের বর্ণনায় আবু লাহাবের নিজের দম্ভটা ছিল কিয়ামতের দিন নিয়ে। আর কুরতুবী সময়ের নাম না নিয়েই আল্লাহর আযাবের কথা বলেন। মতপার্থক্যটা সত্যিকারের, আর এই লেখা কোনো পক্ষ না নিয়ে সেটি রেখে দিচ্ছে। যে সময়ই ধরা হোক, প্রত্যেকের কথার সারাংশ এক: সে যার উপর ভরসা করেছিল, তা তার আর আল্লাহর আযাবের মাঝে আড়াল হয়ে দাঁড়াতে পারেনি, সেই আযাব যখনই তার কাছে পৌঁছাক।"
          }
        ]
      },
      {
        "h": {
          "en": "That Man and No Other",
          "bn": "শুধু সেই লোকটি"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse concerns one man, Abu Lahab, who lived and died in the Prophet's own time, and it speaks only of what it names. It licenses nothing against any living person or community. It gives no ground for any statement about his descendants, his relatives, or any family or clan today, the Prophet's own clan included. The reports above about his sons are carried by the commentators as evidence for the meaning of one word; they are not a judgement on anyone born since, and this article passes none.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি একজন মানুষকে নিয়ে: আবু লাহাব। সে নবী ﷺ-এর নিজের যুগেই বেঁচে ছিল, সে যুগেই মারা গেছে। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। তার বংশধর বা আত্মীয়স্বজন নিয়ে, কিংবা আজকের কোনো পরিবার বা গোত্র নিয়ে কোনো মন্তব্য করার ভিত্তিও এ আয়াতে নেই, নবী ﷺ-এর নিজের গোত্রের ব্যাপারেও না। তার ছেলেদের নিয়ে উপরের বর্ণনাগুলো তাফসীরকারেরা এনেছেন একটি শব্দের অর্থের প্রমাণ হিসেবে। পরে জন্ম নেওয়া কারও উপর সেগুলো কোনো রায় নয়, আর এই লেখাও কোনো রায় দেয় না।"
          },
          {
            "en": "What the sources say of him is theirs, and it is reported as theirs. Ibn Kathir describes a man who hated and scorned the Prophet ﷺ and his religion and often caused him harm; Ma'arif al-Qur'an calls him an inveterate enemy and persecutor. The article adds nothing to that, and it does not tell his story from memory. 111:3 to 111:5, which speak of his end and of his wife, belong to their own pages. Here the subject is narrower: two possessions, and what they could not do.",
            "bn": "উৎসগুলো তার ব্যাপারে যা বলে, তা তাদেরই কথা, আর তাদের কথা হিসেবেই এখানে আনা হয়েছে। ইবন কাসীর এমন এক লোকের বর্ণনা দেন, যে নবী ﷺ আর তাঁর দ্বীনকে ঘৃণা ও অবজ্ঞা করত এবং প্রায়ই তাঁকে কষ্ট দিত। মাআরিফুল কুরআন তাকে বলে চরম শত্রু ও নির্যাতনকারী। এই লেখা এর সঙ্গে কিছু যোগ করে না, স্মৃতি থেকে তার কাহিনিও বলে না। ১১১:৩ থেকে ১১১:৫ তার পরিণতি আর তার স্ত্রীর কথা বলে, সেগুলোর আলোচনা সেগুলোর নিজের জায়গায়। এখানে বিষয় আরও সীমিত: দুটি সম্পদ, আর সে দুটি যা করতে পারেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Leaning on the Wrong Wall",
          "bn": "ভুল দেয়ালে হেলান"
        },
        "p": [
          {
            "en": "Set the glosses side by side and a picture forms: wealth, children, profit, standing. These are the things a person of any age reaches for when asked what makes them safe. Ma'arif al-Qur'an says Allah had granted Abu Lahab abundant wealth and many children, and that these led him to be ungrateful, proud and arrogant. As-Sa'di says his wealth made him overstep. The verse does not mock the possessions. It tells what they could not do for a man who had leaned his whole weight on them.",
            "bn": "ব্যাখ্যাগুলো পাশাপাশি রাখলে একটা ছবি ফুটে ওঠে: সম্পদ, সন্তান, মুনাফা, মর্যাদা। যেকোনো যুগের মানুষকে যদি জিজ্ঞেস করা হয় কিসে সে নিরাপদ, সে এগুলোর দিকেই হাত বাড়ায়। মাআরিফুল কুরআন বলে, আল্লাহ আবু লাহাবকে প্রচুর সম্পদ আর অনেক সন্তান দিয়েছিলেন, আর এ দুটিই তাকে অকৃতজ্ঞ, দাম্ভিক ও অহংকারী করে তোলে। সা'দী বলেন, তার সম্পদ তাকে সীমালঙ্ঘনে ঠেলে দিয়েছিল। আয়াত এসব জিনিসকে বিদ্রূপ করে না। বলে দেয়, যে মানুষ এগুলোর উপর নিজের পুরো ভার ছেড়ে দিয়েছিল, তার জন্য এগুলো কী করতে পারেনি।"
          },
          {
            "en": "Nothing here makes wealth or children a fault. The very narration the commentators bring counts a child among a man's earnings and sets it beside the best of what he enjoys. The failure the verse names is reliance: treating money and family as a wall that will hold when Allah's judgement comes. The ransom report gives that reliance a voice, the voice of a man sure that whatever the warning, he could pay his way out of it. The verse is the answer to that sentence.",
            "bn": "এখানে সম্পদ বা সন্তানকে দোষের কিছু বলা হয়নি। তাফসীরকারেরা যে বর্ণনাটি আনেন, সেটিই সন্তানকে মানুষের উপার্জনের মধ্যে গণ্য করে, আর তার ভোগ করা সবচেয়ে উত্তম জিনিসের পাশে রাখে। আয়াত যে ব্যর্থতার কথা বলে, তা হলো ভরসা রাখার ভুল। টাকা আর পরিবারকে এমন দেয়াল ভাবা, যা আল্লাহর ফয়সালা এলেও টিকে থাকবে। মুক্তিপণের বর্ণনা এই ভরসাকে মুখের ভাষা দেয়। সেই লোকের ভাষা, যে নিশ্চিত ছিল, সতর্কবাণী যা-ই হোক, টাকা দিয়ে সে বেরিয়ে আসতে পারবে। আয়াতটি সেই বাক্যেরই জবাব।"
          },
          {
            "en": "So the verse turns back on its reader. I will not be asked to ransom myself with money, but I may still be counting on it, or on my children, my name or the people who owe me favours, to stand in for what only faith and deeds can carry. The article on 26:214 in this series, where the Prophet ﷺ begins his warning with his own kin, makes the same point from the other side: nearness by blood is no shield. The question this verse leaves is not about a man long gone. It is about what I am building on, and whether it will hold.",
            "bn": "তাই আয়াতটি পাঠকের দিকেই ফিরে আসে। টাকা দিয়ে নিজেকে ছাড়িয়ে নেওয়ার প্রস্তাব আমাকে হয়তো কখনো দিতে হবে না। তবু হয়তো আমি মনে মনে টাকার উপর, সন্তানের উপর, নিজের নামের উপর, কিংবা যারা আমার কাছে ঋণী তাদের উপর ভরসা করে বসে আছি। ভাবছি, এগুলোই সেই ভার বইবে, যা কেবল ঈমান আর আমল বইতে পারে। এই ধারায় ২৬:২১৪ আয়াতের লেখাটিও একই কথা বলে, তবে উল্টো দিক থেকে। সেখানে নবী ﷺ সতর্ক করা শুরু করেন নিজের আত্মীয়দের দিয়েই। কথাটা হলো: রক্তের সম্পর্ক কোনো ঢাল নয়। এ আয়াত যে প্রশ্ন রেখে যায়, তা বহু আগে বিদায় নেওয়া কোনো লোককে নিয়ে নয়। প্রশ্নটা হলো, আমি কিসের উপর ঘর তুলছি, আর তা টিকবে কি না।"
          }
        ]
      }
    ]
  },
  "111:3": {
    "sections": [
      {
        "h": {
          "en": "Four Words After the Wealth",
          "bn": "সম্পদের পরে চার শব্দ"
        },
        "p": [
          {
            "en": "Sa-yasla naran dhata lahab: he will burn in a fire of flame. The verse has four Arabic words. Sa-yasla is a verb carrying sa-, the Arabic prefix that turns a verb towards the future. Naran is a fire, left without the definite article, and dhata lahab, possessing flame, describes it. The man in view is the one named in 111:1. At-Tabari's entire comment on the verse does no more than name him: Abu Lahab will burn in a fire of flame. He adds no explanation, report or reading beyond that sentence.",
            "bn": "সাইয়াসলা নারান যাতা লাহাব: অচিরেই সে লেলিহান শিখার আগুনে জ্বলবে। আয়াতে আরবি শব্দ চারটি। সাইয়াসলা একটি ক্রিয়া, যার শুরুতে আছে সা। আরবিতে এই উপসর্গ ক্রিয়াকে ভবিষ্যতের দিকে ঘুরিয়ে দেয়। নারান মানে আগুন, নির্দিষ্টবাচক চিহ্ন ছাড়া। আর যাতা লাহাব, অর্থাৎ শিখাওয়ালা, আগুনটির বিশেষণ। এখানে যার কথা হচ্ছে, তার নাম এসেছে ১১১:১ আয়াতে। আয়াতটির উপর তাবারীর পুরো মন্তব্য শুধু নামটাই বসিয়ে দেয়: আবু লাহাব শিখাওয়ালা আগুনে জ্বলবে। এর বাইরে তিনি কোনো ব্যাখ্যা, বর্ণনা বা ভিন্ন পাঠ আনেন না।"
          },
          {
            "en": "Al-Baghawi marks the turn in the surah with one clause: then He threatened him with the Fire. The verse before, 111:2, had said that his wealth and what he earned did not avail him; this one says where he is going. The Muyassar paraphrases: he will enter the fire of Jahannam, of blazing flame, and it folds in his wife, who used to carry thorns and throw them in the Prophet's ﷺ path. She belongs to 111:4 and 111:5, which speak of her in their own words. This article stays with the four words of 111:3.",
            "bn": "সূরার এই মোড়টা বাগাভী ধরিয়ে দেন একটি বাক্যে: তারপর তিনি তাকে আগুনের হুমকি দিলেন। আগের আয়াত ১১১:২ বলেছিল, তার সম্পদ আর তার উপার্জন তার কোনো কাজে আসেনি। এ আয়াত বলছে, সে যাচ্ছে কোথায়। মুয়াসসারের সরল ভাষ্য: সে জাহান্নামের জ্বলন্ত শিখার আগুনে প্রবেশ করবে। সঙ্গে তার স্ত্রীকেও জুড়ে দেয়, যে কাঁটা বয়ে এনে নবী ﷺ-এর পথে ফেলে রাখত। তার কথা ১১১:৪ ও ১১১:৫ আয়াতের, সেখানে নিজস্ব ভাষায় তার বর্ণনা এসেছে। এই লেখা থাকবে ১১১:৩ আয়াতের চারটি শব্দের সঙ্গেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Voicings of Yasla",
          "bn": "ইয়াসলা পড়ার তিন ধরন"
        },
        "p": [
          {
            "en": "Al-Qurtubi records three ways the first word was read. The reading of the generality is sa-yasla, with the ya voiced with a. Abu Raja' and al-A'mash read sa-yusla, the ya voiced with u. He adds that this second reading was transmitted by Mahbub from Isma'il from Ibn Kathir, here the reader and not the commentator quoted below, and by Husayn from Abu Bakr from 'Asim, and that it was also reported from al-Hasan. A third reading, sa-yusalla, with the lam doubled, he gives from Ashhab al-'Uqayli, Abu Sammal al-'Adawi and one further reader.",
            "bn": "প্রথম শব্দটি কয়েকভাবে পড়া হয়েছে, কুরতুবী তিনটি পাঠের কথা লিখে রাখেন। সর্বসাধারণের পাঠ সাইয়াসলা, ইয়া হরফে যবর দিয়ে। আবু রাজা আর আ'মাশ পড়তেন সাইউসলা, ইয়া হরফে পেশ দিয়ে। কুরতুবী জানান, এই দ্বিতীয় পাঠ মাহবূব বর্ণনা করেছেন ইসমাঈল থেকে, তিনি ইবন কাসীর থেকে। এই ইবন কাসীর কিরাআতের ইমাম, নিচে উদ্ধৃত তাফসীরকার নন। হুসাইনও এটি বর্ণনা করেছেন আবু বকর থেকে, তিনি আসিম থেকে। হাসান থেকেও পাঠটি বর্ণিত। তৃতীয় পাঠ সাইউসাল্লা, লাম হরফে তাশদীদ দিয়ে। এটি তিনি আনেন আশহাব আল-উকাইলী, আবু সাম্মাল আল-আদাবী আর আরও একজন কারী থেকে।"
          },
          {
            "en": "He then explains each. Sa-yusalla comes from tasliya, and its sense is that Allah will make him burn, as in wa tasliyatu jahim, and burning in Hellfire, in 56:94. Sa-yusla comes from isla', again meaning Allah will make him burn, as in fa-sawfa nuslihi naran, We will make him burn in a fire, in 4:30. The first reading is preferred, he says, because the people are agreed on it, and it comes from illa man huwa sali al-jahim, except him who is to burn in Hellfire, in 37:163.",
            "bn": "তারপর তিনি প্রতিটির ব্যাখ্যা দেন। সাইউসাল্লা এসেছে তাসলিয়া থেকে। এর অর্থ, আল্লাহ তাকে আগুনে জ্বালাবেন, যেমন ৫৬:৯৪ আয়াতে আছে ওয়া তাসলিয়াতু জাহীম, আর জাহান্নামে দগ্ধ হওয়া। সাইউসলা এসেছে ইসলা থেকে। এরও অর্থ, আল্লাহ তাকে আগুনে জ্বালাবেন, যেমন ৪:৩০ আয়াতে ফাসাওফা নুসলীহি নারান, আমি তাকে আগুনে জ্বালাব। আর প্রথম পাঠটিই গ্রহণযোগ্য, কুরতুবী বলেন, কারণ মানুষ এর উপর একমত। এর উৎস ৩৭:১৬৩ আয়াতের ইল্লা মান হুয়া সালিল জাহীম, তবে সে ছাড়া, যে জাহান্নামে জ্বলবে।"
          },
          {
            "en": "Two things follow. The recited text is sa-yasla; the other two are readings al-Qurtubi reports, and they are set out here to show how the verb was heard, not to replace what is recited. And the difference between them is one of angle. In sa-yasla the man is the subject: he himself will burn. In the other two, by al-Qurtubi's own gloss, Allah is the one who makes him burn. Either way, the verse ends at the same fire, and no reading he lists softens it or moves it away.",
            "bn": "এখান থেকে দুটি কথা বেরিয়ে আসে। তিলাওয়াতের পাঠ সাইয়াসলা। বাকি দুটি কুরতুবীর বর্ণনা করা পাঠ। এখানে সেগুলো আনা হয়েছে ক্রিয়াটি সে যুগে কীভাবে শোনা হতো তা দেখাতে, তিলাওয়াতের পাঠের বদলে বসাতে নয়। আর পাঠগুলোর পার্থক্য মূলত দেখার কোণের। সাইয়াসলা পাঠে লোকটি নিজেই কর্তা, সে নিজে জ্বলবে। অন্য দুটিতে, কুরতুবীর নিজের ব্যাখ্যা অনুযায়ী, আল্লাহই তাকে জ্বালাবেন। যে পাঠই ধরা হোক, আয়াত শেষ হয় একই আগুনে। তাঁর উল্লেখ করা কোনো পাঠ সেই আগুনকে হালকা করে না, দূরেও সরায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Sparks, Blaze and Encircling Fire",
          "bn": "স্ফুলিঙ্গ, শিখা আর ঘেরা আগুন"
        },
        "p": [
          {
            "en": "Dhata lahab is where the commentators spend most of their few words. Al-Qurtubi glosses it as possessing kindling and flaring, ishti'al and talahhub, and says the discussion of the word has already passed in Surat al-Mursalat, sending the reader back there rather than repeating it. Al-Baghawi gives a fire that flares over him, and the small preposition matters: the flame is not only in the fire but rises upon the man. The Muyassar names it al-lahab al-mushta'il, the flame that is alight, and places that fire in Jahannam.",
            "bn": "যাতা লাহাব শব্দ দুটিতেই তাফসীরকারেরা তাঁদের অল্প কথার বেশিটা খরচ করেন। কুরতুবী এর ব্যাখ্যা দেন: প্রজ্বলন আর শিখায় ভরা, তাঁর শব্দে ইশতিআল ও তালাহহুব। তিনি জানান, শব্দটির আলোচনা সূরা মুরসালাতে আগেই হয়ে গেছে। পুনরাবৃত্তি না করে তিনি পাঠককে সেখানে ফেরত পাঠান। বাগাভী বলেন, এমন আগুন যা তার উপর লেলিয়ে ওঠে। ছোট্ট 'উপর' শব্দটার ওজন আছে: শিখা শুধু আগুনের ভেতরে নয়, লোকটির উপর চড়াও হয়ে ওঠে। মুয়াসসার একে বলে আল-লাহাবুল মুশতাইল, জ্বলন্ত শিখা, আর সেই আগুনের জায়গা ঠিক করে দেয় জাহান্নামে।"
          },
          {
            "en": "Ibn Kathir's Arabic is three nouns in a row: possessing sharar, lahab and severe burning, that is, sparks, flame and a fierce scorching. The abridged English translation of his tafsir renders the first of these as evil, which reads the word differently; the Arabic edition fetched for this verse has sharar, sparks. As-Sa'di takes another angle altogether. His gloss is not about the flame's look but its reach: the fire will surround him from every side. At-Tabari, as noted, says nothing about the flame beyond repeating the verse.",
            "bn": "ইবন কাসীরের আরবি ব্যাখ্যায় পরপর তিনটি বিশেষ্য: শারার, লাহাব আর কঠিন দহন, অর্থাৎ স্ফুলিঙ্গ, শিখা আর তীব্র পোড়ানো। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি অনুবাদ প্রথম শব্দটিকে করেছে 'মন্দ', মানে শব্দটিকে অন্যভাবে পড়েছে। এই আয়াতের জন্য যে আরবি পাঠ আনা হয়েছে, তাতে আছে শারার, স্ফুলিঙ্গ। সা'দী একেবারে ভিন্ন দিক থেকে দেখেন। তাঁর ব্যাখ্যা শিখার চেহারা নিয়ে নয়, তার নাগাল নিয়ে: আগুন তাকে চারদিক থেকে ঘিরে ফেলবে। আর তাবারী, আগেই বলা হয়েছে, আয়াতটি আবার বলা ছাড়া শিখা নিয়ে কিছুই বলেন না।"
          },
          {
            "en": "Set side by side, the glosses do not compete; they stress different parts of one picture. Al-Qurtubi and the Muyassar stress the burning itself, al-Baghawi the flame rising over the man, Ibn Kathir the sparks and the severity, and as-Sa'di the fact that there is no side without it. None of them softens the phrase, and none of them adds a narration to it. The verse is short, and the commentators keep their comments short, leaving the weight on the two words the Qur'an chose.",
            "bn": "ব্যাখ্যাগুলো পাশাপাশি রাখলে দেখা যায়, এদের মধ্যে কোনো বিরোধ নেই। একই ছবির ভিন্ন ভিন্ন অংশে তাঁরা জোর দেন। কুরতুবী আর মুয়াসসার জোর দেন জ্বলে ওঠার উপর। বাগাভী জোর দেন লোকটির উপর লেলিয়ে ওঠা শিখায়। ইবন কাসীর স্ফুলিঙ্গ আর তীব্রতায়। আর সা'দী জোর দেন এই কথায় যে আগুনহীন কোনো দিক থাকবে না। তাঁদের কেউ কথাটিকে হালকা করেন না, কেউ এর সঙ্গে কোনো বর্ণনাও জোড়েন না। আয়াত ছোট, তাফসীরকারেরাও তাঁদের কথা ছোট রাখেন। ভারটা থেকে যায় কুরআনের বেছে নেওয়া দুটি শব্দের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Abu Lahab, Dhat Lahab",
          "bn": "আবু লাহাব, যাতা লাহাব"
        },
        "p": [
          {
            "en": "The same word, lahab, sits in the man's name and in the fire's description. Ibn Kathir gives the background. His name was 'Abd al-'Uzza ibn 'Abd al-Muttalib, and his kunya was Abu 'Utayba; he was called Abu Lahab, father of flame, only because of the brightness of his face. So the name by which the surah calls him was not an insult his enemies coined. It was what his own people called him, a nickname drawn from his looks, the kind of name a man of standing carries with ease.",
            "bn": "একই শব্দ, লাহাব, বসে আছে লোকটির নামে, আবার আগুনের বর্ণনাতেও। পটভূমিটা দেন ইবন কাসীর। তার নাম ছিল আবদুল উযযা ইবন আবদুল মুত্তালিব, আর কুনিয়াত আবু উতাইবা। তাকে আবু লাহাব, অর্থাৎ শিখার পিতা, বলা হতো শুধু তার চেহারার উজ্জ্বলতার কারণে। তাহলে যে নামে সূরা তাকে ডাকছে, সেটা শত্রুদের বানানো কোনো গালি ছিল না। তার নিজের লোকেরাই তাকে এ নামে ডাকত। চেহারা দেখে দেওয়া ডাকনাম, প্রভাবশালী মানুষ যেমন নাম অনায়াসে বয়ে বেড়ায়।"
          },
          {
            "en": "Ma'arif al-Qur'an points to the link in one line: there is a rhetorical relationship between Abu Lahab and dhata lahab, full of flames. It names the connection and leaves it there, and this article does the same. It does not claim the name caused his end, or that the verse is playing with his face. What it notes is simpler. A word his people used for a bright face is the word the Qur'an uses for the fire that awaits him, and the reader hears both at once in a verse of four words.",
            "bn": "মাআরিফুল কুরআন একটি লাইনে সম্পর্কটির দিকে ইশারা করে: আবু লাহাব আর যাতা লাহাব, অর্থাৎ শিখায় ভরা, এ দুইয়ের মধ্যে অলংকারগত সম্পর্ক আছে। সম্পর্কটির নাম বলেই মাআরিফ থেমে যায়, এই লেখাও সেখানেই থামবে। নামটাই তার পরিণতির কারণ, বা আয়াত তার চেহারা নিয়ে খেলছে, এমন দাবি এখানে নেই। যা দেখার, তা আরও সরল। উজ্জ্বল চেহারার জন্য তার লোকেরা যে শব্দ ব্যবহার করত, কুরআন সেই শব্দই ব্যবহার করে তার জন্য অপেক্ষমাণ আগুনের বর্ণনায়। চারটি শব্দের এক আয়াতে পাঠক দুটোই একসঙ্গে শোনে।"
          }
        ]
      },
      {
        "h": {
          "en": "In the Grave or at Judgement",
          "bn": "কবরে, নাকি কিয়ামতের দিন"
        },
        "p": [
          {
            "en": "When does the burning begin? Ma'arif al-Qur'an answers with two possibilities and does not choose between them: either on the Day of Judgement, or immediately after his death, while in the grave, he will be pushed into the blazing fire. The other commentators fetched for this verse do not take the question up. This article keeps both of Ma'arif's options open. The article on 111:2 in this series sets out a separate disagreement about the timing of that verse; it is not repeated here, and this verse's own gloss is the one given above.",
            "bn": "জ্বলা শুরু হবে কখন? মাআরিফুল কুরআন দুটি সম্ভাবনার কথা বলে, কোনোটিকে বেছে নেয় না: হয় কিয়ামতের দিন, নয়তো মৃত্যুর ঠিক পরেই, কবরে থাকা অবস্থায়, তাকে জ্বলন্ত আগুনে ঠেলে দেওয়া হবে। এই আয়াতের জন্য আনা অন্য তাফসীরগুলো প্রশ্নটি তোলেই না। এই লেখাও মাআরিফের দুটি সম্ভাবনাই খোলা রাখে। এই সিরিজে ১১১:২ আয়াতের লেখায় সেই আয়াতের সময় নিয়ে আলাদা একটি মতভেদের আলোচনা আছে। সেটা এখানে আর বলা হচ্ছে না। এ আয়াতের নিজের ব্যাখ্যা ওপরে যা দেওয়া হলো, সেটুকুই।"
          },
          {
            "en": "What the others do give is the direction of time, not its date. At-Tabari keeps the future verb, he will burn. The Muyassar writes sa-yadkhul, he will enter. As-Sa'di uses the future as well: the fire will surround him. Al-Baghawi calls the verse a threat, aw'adahu, a word for warning of what is to come. Each of them keeps the verse pointing ahead, as its sa- does, and none of them fixes the moment. The verse states the end and does not name its hour, and the commentators here leave the hour unnamed as well.",
            "bn": "অন্যরা যা দেন, তা সময়ের দিক, নির্দিষ্ট তারিখ নয়। তাবারী ভবিষ্যৎ ক্রিয়াটিই রাখেন: সে জ্বলবে। মুয়াসসার লেখে সাইয়াদখুল, সে প্রবেশ করবে। সা'দীও ভবিষ্যৎ কাল ব্যবহার করেন: আগুন তাকে ঘিরে ফেলবে। বাগাভী আয়াতটিকে বলেন হুমকি, তাঁর শব্দ আওআদাহু, যা আসন্ন বিপদের সতর্কবাণী বোঝায়। আয়াতের সা উপসর্গের মতোই তাঁরা সবাই কথাটিকে সামনের দিকে রাখেন, কিন্তু কেউই মুহূর্তটা নির্দিষ্ট করেন না। আয়াত পরিণতিটা জানিয়ে দেয়, তার সময়ের নাম বলে না। এখানকার তাফসীরকারেরাও সময়টা অনির্দিষ্টই রেখে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Narrations Reach",
          "bn": "বর্ণনাগুলোর নাগাল কতদূর"
        },
        "p": [
          {
            "en": "No hadith in the tafsir texts fetched for this verse is about 111:3 itself, and this article does not borrow one to fill the space. Ibn Kathir opens the surah with a report he gives from al-Bukhari, from Ibn 'Abbas, about the Prophet's ﷺ public warning to Quraysh from a mountain and Abu Lahab's reply, after which the surah was revealed. That report concerns the opening of the surah, 111:1, and the articles on 111:2 and 26:214 in this series already deal with it. It is not retold here.",
            "bn": "এই আয়াতের জন্য আনা তাফসীরগুলোতে এমন কোনো হাদীস নেই, যা সরাসরি ১১১:৩ নিয়ে। ফাঁক ভরাতে এই লেখা অন্য কোথাও থেকে হাদীস ধার করে আনবে না। ইবন কাসীর সূরাটি শুরু করেন একটি বর্ণনা দিয়ে, যা তিনি আনেন বুখারী থেকে, ইবন আব্বাস (রাঃ)-এর সূত্রে। বিষয়: পাহাড়ে উঠে কুরাইশকে নবী ﷺ-এর প্রকাশ্য সতর্কবাণী আর আবু লাহাবের জবাব, যার পর সূরাটি নাযিল হয়। সে বর্ণনা সূরার শুরু, ১১১:১ আয়াতের সঙ্গে জড়িত। এই সিরিজে ১১১:২ ও ২৬:২১৪ আয়াতের লেখায় তা নিয়ে আগেই আলোচনা হয়েছে, তাই এখানে আবার বলা হচ্ছে না।"
          },
          {
            "en": "Ibn Kathir also relays, from Imam Ahmad, a report from a man named Rabi'a ibn 'Abbad about Abu Lahab's conduct towards the Prophet ﷺ at the market of Dhul-Majaz, and he notes that Ahmad alone recorded it. Ibn Kathir gives it no grading in the text fetched here, and it is not attached to this verse, so the article only mentions that it exists and builds nothing on it. What the commentators do say of the man is brief: Ibn Kathir describes him as a man who often harmed the Messenger of Allah ﷺ and hated and scorned him and his religion.",
            "bn": "ইবন কাসীর ইমাম আহমাদ থেকে আরেকটি বর্ণনা আনেন। বর্ণনাকারী রাবীআ ইবন আব্বাদ নামের এক ব্যক্তি, আর বিষয় যুল-মাজায বাজারে নবী ﷺ-এর সঙ্গে আবু লাহাবের আচরণ। ইবন কাসীর জানান, এটি শুধু আহমাদই বর্ণনা করেছেন। এখানে আনা পাঠে তিনি এর কোনো মান উল্লেখ করেননি, আর বর্ণনাটি এই আয়াতের সঙ্গে জোড়াও নয়। তাই এই লেখা শুধু এর অস্তিত্বের কথা জানায়, এর উপর কিছু দাঁড় করায় না। লোকটি সম্পর্কে তাফসীরকারেরা যা বলেন তা সংক্ষিপ্ত। ইবন কাসীরের বর্ণনায় সে প্রায়ই রাসূলুল্লাহ ﷺ-কে কষ্ট দিত, তাঁকে আর তাঁর দ্বীনকে ঘৃণা ও অবজ্ঞা করত।"
          }
        ]
      },
      {
        "h": {
          "en": "One Man of That Time",
          "bn": "সে যুগের একজন মানুষ"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse names one man who lived in the Prophet's ﷺ own time, and it speaks only of him. It licenses nothing against any living person or community. It gives no ground for any statement about his descendants, his relatives, or any family or clan today, including the Prophet's ﷺ own clan, to which he belonged. It is not a pattern for declaring that this or that person alive now is bound for the fire. The Qur'an named him; no reader is given the right to name anyone else in his place.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নবী ﷺ-এর যুগের একজন মানুষের নাম নেয়, আর কথা বলে শুধু তার সম্পর্কেই। আজ বেঁচে থাকা কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। তার বংশধর, তার আত্মীয়, কিংবা আজকের কোনো পরিবার বা গোত্র সম্পর্কে কোনো মন্তব্যেরও ভিত্তি দেয় না। নবী ﷺ-এর নিজের গোত্র, যার সদস্য সে নিজেও ছিল, সেটাও এর বাইরে নয়। এখনকার অমুক বা তমুক জাহান্নামে যাবে, এমন রায় দেওয়ার কোনো নমুনাও এ আয়াত নয়। কুরআন তার নাম নিয়েছে। তার জায়গায় অন্য কারও নাম বসানোর অধিকার কোনো পাঠককে দেওয়া হয়নি।"
          },
          {
            "en": "The commentators fetched for this verse say what is reported above: a threat of a fire of flame, its sparks and its reach, and the two possible times of its beginning. They do not take up other questions here, such as what the verse might imply about the rest of his life, and this article leaves those questions alone rather than answer them from elsewhere. What the sources say of him is theirs and is reported as theirs. The article adds nothing to it, and it does not retell his story from memory.",
            "bn": "এই আয়াতের জন্য আনা তাফসীরগুলো যা বলে, তা ওপরে এসেছে: শিখাওয়ালা আগুনের হুমকি, তার স্ফুলিঙ্গ আর নাগাল, আর শুরু হওয়ার দুটি সম্ভাব্য সময়। অন্য কোনো প্রশ্ন তারা এখানে তোলে না, যেমন তার বাকি জীবন সম্পর্কে আয়াতটি কী ইঙ্গিত দেয়। অন্য কোথাও থেকে উত্তর এনে সেসব প্রশ্নের মীমাংসা এই লেখা করবে না, সেগুলো যেমন আছে তেমনই থাকবে। লোকটি সম্পর্কে সূত্রগুলো যা বলে, তা তাদেরই কথা, আর তাদের কথা হিসেবেই এখানে এসেছে। এই লেখা তাতে কিছু যোগ করে না, স্মৃতি থেকে তার কাহিনিও শোনায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Threat Read Inward",
          "bn": "নিজের দিকে ফেরানো হুমকি"
        },
        "p": [
          {
            "en": "Al-Baghawi calls this verse a threat, and a threat in the Qur'an reaches every reader, not only the man it names. The verse before it, 111:2, said that what Abu Lahab relied on did not avail him. This verse shows where that reliance ended. The reader is not asked to watch the fire from a safe distance, as though it concerned someone else's story. The question it leaves is turned back on whoever reads it: what am I relying on, and would it hold if the warning were about me?",
            "bn": "বাগাভী এ আয়াতকে বলেন হুমকি। কুরআনের হুমকি শুধু যার নাম এসেছে তার কাছে নয়, প্রত্যেক পাঠকের কাছে পৌঁছায়। আগের আয়াত ১১১:২ বলেছিল, আবু লাহাব যার উপর ভরসা করেছিল, তা তার কাজে আসেনি। এ আয়াত দেখায়, সেই ভরসা তাকে শেষে কোথায় নিয়ে গেল। পাঠককে নিরাপদ দূরত্বে দাঁড়িয়ে আগুন দেখতে বলা হচ্ছে না, যেন এটা অন্য কারও গল্প। আয়াত যে প্রশ্ন রেখে যায়, তা ফিরে আসে পাঠকের নিজের দিকেই: আমি কিসের উপর ভরসা করে আছি? সতর্কবাণীটা যদি আমাকে নিয়ে হতো, সে ভরসা কি টিকত?"
          },
          {
            "en": "Ibn Kathir counts him among the uncles of the Messenger of Allah ﷺ. Few people stood nearer to the Prophet ﷺ by blood, and the surah names him all the same. The article on 26:214, where the Prophet ﷺ is told to warn his nearest kin, makes the same point from the other side: nearness by blood is no shield. His people's name for him came from a bright face, and he had wealth and standing besides. The verse sets all of it beside a fire of flame and lets the reader weigh which lasts.",
            "bn": "ইবন কাসীর তাকে গণ্য করেন রাসূলুল্লাহ ﷺ-এর চাচাদের একজন হিসেবে। রক্তের সম্পর্কে নবী ﷺ-এর এর চেয়ে কাছের মানুষ কমই ছিল, তবু সূরা তার নাম নিয়েছে। ২৬:২১৪ আয়াতে নবী ﷺ-কে নিকটাত্মীয়দের সতর্ক করতে বলা হয়েছে। সেই আয়াতের লেখা উল্টো দিক থেকে একই কথা বলে: রক্তের আত্মীয়তা কাউকে বাঁচায় না। তার লোকেরা তাকে যে নামে ডাকত, তা এসেছিল উজ্জ্বল চেহারা থেকে। তার উপর ছিল সম্পদ আর প্রভাব। আয়াতটি এসব কিছু শিখাওয়ালা আগুনের পাশে রেখে দেয়। কোনটা টেকে, পাঠক নিজেই মেপে দেখুক।"
          },
          {
            "en": "The commentators describe the fire with sparks, flame and an encircling reach, and that description has a purpose. It is not there to give anyone a picture to hold over others. It is there to move a heart while there is still time to move. The right response to a verse like this is not to ask who else belongs in it, but to look at what I am building on and to turn to Allah now, with faith and deeds, while the warning is still a warning and not yet the thing it warns of.",
            "bn": "তাফসীরকারেরা আগুনের বর্ণনা দেন স্ফুলিঙ্গ, শিখা আর চারদিক ঘিরে ধরা নাগাল দিয়ে। এই বর্ণনার একটা উদ্দেশ্য আছে। অন্যদের মাথার উপর ঝুলিয়ে রাখার মতো কোনো ছবি কাউকে দেওয়া এর কাজ নয়। এর কাজ হৃদয়কে নাড়া দেওয়া, যতক্ষণ নড়ার সময় আছে। এমন আয়াতের সঠিক জবাব এই প্রশ্ন নয় যে আর কে এর মধ্যে পড়ে। সঠিক জবাব হলো নিজের ভিতটা দেখে নেওয়া, আর এখনই ঈমান ও আমল নিয়ে আল্লাহর দিকে ফেরা। সতর্কবাণী যতক্ষণ সতর্কবাণী আছে, যে বিপদের কথা সে বলে তা এখনো আসেনি, ততক্ষণই সেই সুযোগ।"
          }
        ]
      }
    ]
  },
  "111:4": {
    "sections": [
      {
        "h": {
          "en": "A Second Person Enters",
          "bn": "সূরায় এবার দ্বিতীয়জন"
        },
        "p": [
          {
            "en": "Wa-mra'atuhu hammalata al-hatab: and his wife, the carrier of firewood. The verse has three Arabic words: wa-mra'atuhu, and his wife; hammalata, carrier; and al-hatab, firewood. Until now the surah has spoken of one man, his hands, his wealth and his fire. Here a second person enters, and she is not named. She is placed by two things only: whose wife she is, and what she carries. The commentators spend most of their words on the second, because firewood can be a thing in the arms or a figure of speech.",
            "bn": "ওয়ামরাআতুহু হাম্মালাতাল হাতাব: আর তার স্ত্রী, যে লাকড়ি বহন করে। আয়াতে আরবি শব্দ তিনটি। ওয়ামরাআতুহু মানে আর তার স্ত্রী, হাম্মালাতা বহনকারিণী, আল-হাতাব লাকড়ি। এতক্ষণ সূরার কথা ছিল একজন পুরুষকে নিয়ে: তার হাত, তার সম্পদ, তার আগুন। এবার আসে দ্বিতীয় একজন, তবে নাম ছাড়া। তাকে চেনানো হয় শুধু দুটি কথায়: সে কার স্ত্রী, আর সে কী বয়ে বেড়ায়। তাফসীরকারেরা বেশি কথা বলেছেন দ্বিতীয়টি নিয়ে। কারণ লাকড়ি হাতে ধরা জিনিসও হতে পারে, আবার কথার উপমাও হতে পারে।"
          },
          {
            "en": "They tell us who she was. Al-Baghawi calls her Umm Jamil, daughter of Harb ibn Umayya and sister of Abu Sufyan (RA). Ibn Kathir gives her name as Arwa and counts her among the leading women of Quraysh, then adds the line that matters for this verse: she was a help to her husband in his disbelief, his denial and his obstinacy. As-Sa'di describes a partnership. She too was severe in harming the Messenger of Allah ﷺ, and she and her husband helped each other in sin and aggression.",
            "bn": "সে কে ছিল, তাফসীরকারেরা তা জানান। বাগাভী বলেন, সে উম্মু জামীল, হারব ইবন উমাইয়ার মেয়ে, আবু সুফিয়ান (রাঃ)-এর বোন। ইবন কাসীর তার নাম দেন আরওয়া, আর তাকে গণ্য করেন কুরাইশের নেতৃস্থানীয় নারীদের মধ্যে। তারপর এ আয়াতের জন্য জরুরি কথাটি বলেন: স্বামীর কুফর, অস্বীকার আর জেদে সে ছিল তার সহায়। সা'দী আঁকেন দুজনের জোট বাঁধার ছবি। রাসূলুল্লাহ ﷺ-কে কষ্ট দেওয়ায় সে-ও ছিল কঠোর, আর গুনাহ ও সীমালঙ্ঘনে স্বামী-স্ত্রী একে অন্যকে সাহায্য করত।"
          }
        ]
      },
      {
        "h": {
          "en": "Joined to Him or Standing Alone",
          "bn": "আগের বাক্যের সঙ্গে, না আলাদা"
        },
        "p": [
          {
            "en": "How does this verse hang on 111:3? At-Tabari reads straight across: Abu Lahab and his wife, the carrier of firewood, will burn in a fire of flame. The Muyassar does the same: he will enter a blazing fire, he and his wife. Al-Qurtubi allows this, and allows another reading in which a new sentence begins with her. Its news is then either that she is the carrier of firewood, or that a rope is on her neck, as 111:5 says.",
            "bn": "১১১:৩-এর সঙ্গে এ আয়াতের যোগ কোথায়? তাবারী একটানে পড়েন: আবু লাহাব আর তার লাকড়ি বহনকারিণী স্ত্রী শিখাময় আগুনে জ্বলবে। মুয়াসসারও তাই বলে: সে জ্বলন্ত আগুনে ঢুকবে, সে আর তার স্ত্রী। কুরতুবী এ পাঠের সুযোগ রাখেন, আবার আরেকটি পাঠও দেখান, যেখানে স্ত্রীকে দিয়ে শুরু হয় নতুন বাক্য। তখন তার খবরটা হয় এই যে সে লাকড়ি বহন করে, নয়তো এই যে তার গলায় দড়ি, যেমনটা ১১১:৫ বলে।"
          },
          {
            "en": "The middle word was read two ways. With the ending u, hammalatu, it describes her or gives the news about her; al-Qurtubi calls this the reading of the generality, and al-Baghawi gives it to all the readers except 'Asim. With the ending a, hammalata, as it is written above, both give it to 'Asim and explain it as an expression of blame. Al-Qurtubi spells out the effect: it is as though she had become known for it, so the description comes to blame her and not merely to identify her. Both compare the word mal'unin, accursed, in 33:61.",
            "bn": "মাঝের শব্দটি দুভাবে পড়া হয়েছে। শেষে পেশ দিয়ে হাম্মালাতু পড়লে তা তার বিবরণ, কিংবা তার সম্পর্কে খবর। কুরতুবী একে বলেন অধিকাংশের পাঠ, আর বাগাভীর মতে আসিম ছাড়া বাকি সব কারী এভাবে পড়েছেন। শেষে যবর দিয়ে হাম্মালাতা, যেমনটা উপরে লেখা আছে, দুজনেই আসিমের পাঠ বলে জানান, আর বলেন এতে নিন্দা প্রকাশ পায়। এর প্রভাবটা কুরতুবী খুলে বলেন: যেন এ কাজের জন্যই সে পরিচিত হয়ে গিয়েছিল। তাই কথাটা এসেছে নিন্দা করতে, শুধু চিনিয়ে দিতে নয়। তুলনায় দুজনেই আনেন ৩৩:৬১ আয়াতের মালঊনীন, অর্থাৎ অভিশপ্ত, শব্দটি।"
          },
          {
            "en": "At-Tabari reports the same two endings and says that both were related from 'Asim. For the a-ending he too gives blame as the reason, with a second, grammatical possibility beside it. His own preference was for the u-ending, which he judged the more eloquent and the one on which the readers agreed. That is his own weighing; al-Baghawi and al-Qurtubi pass on the a-ending without any objection. What shifts between the two is the tone. One tells us what she is, and the other says it as a reproach.",
            "bn": "তাবারীও এই দুই পাঠের কথা বলেন, আর জানান আসিম থেকে দুটিই বর্ণিত। যবরের কারণ হিসেবে তিনিও নিন্দার কথা বলেন, পাশে ব্যাকরণের আরেকটি সম্ভাবনাও রাখেন। তাঁর নিজের পছন্দ পেশের পাঠ। তাঁর বিচারে সেটি বেশি প্রাঞ্জল, আর কারীরা সেটির উপর একমত। এ তাঁর নিজের বিবেচনা। বাগাভী আর কুরতুবী যবরের পাঠটি কোনো আপত্তি ছাড়াই বর্ণনা করেন। দুই পাঠে বদলায় কেবল সুর। একটিতে জানা যায় সে কী, অন্যটিতে সেই কথাই আসে তিরস্কার হয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Thorns Laid by Night",
          "bn": "রাতের আঁধারে বিছানো কাঁটা"
        },
        "p": [
          {
            "en": "The first explanation takes the wood as real. Al-Baghawi gives it from Ibn Zayd and ad-Dahhak: she used to carry thorns and thorny branches and throw them in the path of the Messenger of Allah ﷺ and his Companions, to wound them. He adds that this is also 'Atiyya's narration from Ibn 'Abbas (RA). In at-Tabari, Ibn Zayd says she did it at night, and at-Tabari's own summary of the view gives the purpose: that the thorns should enter his foot when he went out to pray. The Muyassar builds the same act into its paraphrase.",
            "bn": "প্রথম ব্যাখ্যায় কাঠটা সত্যিকারের। বাগাভী এটি আনেন ইবন যায়দ আর দাহহাক থেকে: সে কাঁটা আর কাঁটাওয়ালা ডাল বয়ে এনে রাসূলুল্লাহ ﷺ ও তাঁর সাহাবীদের পথে ফেলত, যাতে তাঁরা জখম হন। তিনি যোগ করেন, ইবন আব্বাস (রাঃ) থেকে আতিয়্যার বর্ণনাও এটাই। তাবারীর কাছে ইবন যায়দ বলেন, কাজটা সে করত রাতে। আর মতটির সারকথা বলতে গিয়ে তাবারী উদ্দেশ্যটাও জানান: তিনি নামাজে বের হলে যেন কাঁটা তাঁর পায়ে বেঁধে। মুয়াসসারও তার ভাষ্যে এই কাজের কথাই রাখে।"
          },
          {
            "en": "Others add detail. Al-Qurtubi quotes Murra al-Hamdani: every day she came with a bundle of thorns and threw it on the path of the Muslims. At-Tabari carries from 'Atiyya al-Jadali that it was as though the Prophet ﷺ were treading on a heap of sand, and al-Qurtubi has ar-Rabi' say that he trod on it as if on silk. Neither names anyone who saw it, so these are passed on as sayings of early scholars and no more. At-Tabari also relays from Yazid ibn Zayd that the surah came down over these thorns, with no grading; the better-known occasions are set out at 111:1.",
            "bn": "আরও কিছু খুঁটিনাটি আসে অন্যদের কথায়। কুরতুবী মুররা আল-হামদানীর কথা আনেন: প্রতিদিন সে এক বোঝা কাঁটা এনে মুসলিমদের পথে ফেলত। তাবারী আতিয়্যা আল-জাদালী থেকে বর্ণনা করেন, নবী ﷺ যেন বালির ঢিবির উপর পা ফেলতেন। কুরতুবীর কাছে রবী' বলেন, তিনি তার উপর পা রাখতেন রেশমে পা রাখার মতো। নিজের চোখে দেখেছেন এমন কারও নাম দুজনের কেউ বলেন না। তাই এগুলো প্রথম যুগের আলেমদের উক্তি হিসেবেই এখানে এল, তার বেশি নয়। ইয়াযীদ ইবন যায়দ থেকে তাবারী আরও বর্ণনা করেন, এই কাঁটার ঘটনাতেই সূরাটি নাজিল হয়। তার মান তিনি বলেননি। বেশি পরিচিত প্রেক্ষাপটগুলো আছে ১১১:১ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Kindling Carried Between People",
          "bn": "মানুষের মাঝে আগুনের কাঠ"
        },
        "p": [
          {
            "en": "The second explanation takes the wood as talk. Al-Baghawi gives it from Qatada, Mujahid and as-Suddi: she went about with tale-bearing, carried people's talk, cast enmity among them and lit its fire as a fire is lit. At-Tabari carries tale-bearing from 'Ikrima, Mujahid, Qatada and Sufyan, and in one of Qatada's wordings she gathered talk as one gathers firewood. Al-Qurtubi and al-Baghawi both quote the Arab idiom behind it, so-and-so gathers wood against so-and-so, which is said when someone stirs up trouble against another.",
            "bn": "দ্বিতীয় ব্যাখ্যায় কাঠ মানে কথা। বাগাভী এটি আনেন কাতাদা, মুজাহিদ আর সুদ্দী থেকে: সে চোগলখুরি করে বেড়াত, একের কথা অন্যের কাছে নিত, মানুষের মধ্যে শত্রুতা ঢুকিয়ে দিত, আর আগুন জ্বালানোর মতো করে সেই শত্রুতা জ্বালিয়ে তুলত। তাবারী চোগলখুরির অর্থটি বর্ণনা করেন ইকরিমা, মুজাহিদ, কাতাদা ও সুফিয়ান থেকে। কাতাদার একটি বর্ণনায় আছে, সে কথা কুড়াত, যেমন লোকে লাকড়ি কুড়ায়। এর পেছনে আরবদের যে বাগধারা, কুরতুবী আর বাগাভী দুজনেই তা উদ্ধৃত করেন: অমুক অমুকের বিরুদ্ধে লাকড়ি কুড়াচ্ছে। কেউ কারও বিরুদ্ধে উসকানি দিলে এ কথা বলা হয়।"
          },
          {
            "en": "Al-Qurtubi adds a line of verse about a woman who never walked among the clan with moist wood. It means, he says, that she did not go about with tales, and the wood is called moist to suggest smoke, which is a further evil. He also passes on the advice of Aktham ibn Sayfi to his sons: beware of tale-bearing, for it is a burning fire, and the tale-bearer does in an hour what a sorcerer does not do in a month. Ma'arif al-Qur'an says what this woman carried: private matters of the Prophet ﷺ and his Companions, in order to stir up trouble.",
            "bn": "কুরতুবী কবিতার একটি পঙ্‌ক্তিও আনেন, এমন এক নারীকে নিয়ে যে গোত্রের মধ্যে কখনো ভেজা কাঠ নিয়ে হাঁটেনি। তিনি বলেন, এর মানে সে চোগলখুরি করে বেড়াত না। আর কাঠকে ভেজা বলা হয়েছে ধোঁয়া বোঝাতে, যা অনিষ্টের উপর আরও অনিষ্ট। ছেলেদের প্রতি আকসাম ইবন সাইফীর উপদেশও তিনি শোনান: চোগলখুরি থেকে দূরে থেকো, কারণ তা জ্বালিয়ে দেওয়া আগুন। জাদুকর এক মাসে যা পারে না, চোগলখোর তা এক ঘণ্টায় করে ফেলে। এই নারী কী বয়ে বেড়াত, মাআরিফুল কুরআন তা বলে দেয়: নবী ﷺ ও সাহাবীদের ব্যক্তিগত ব্যাপার, গোলমাল বাধানোর জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "One Name in Two Lists",
          "bn": "যে নাম দুই দলেই"
        },
        "p": [
          {
            "en": "The two lists of names are not as separate as they look. Al-Qurtubi puts Ibn 'Abbas (RA) first among those who said tale-bearing, and further down puts him with those who said thorns. At-Tabari's chain to Ibn 'Abbas holds both in one report: she threw thorns on the Prophet's ﷺ path to wound him and his Companions, and then, and it is said: one who carries talk about. Qatada also appears twice in al-Qurtubi, once for tale-bearing and once for a taunt about poverty, which comes below.",
            "bn": "নামের দুই তালিকা দেখতে যতটা আলাদা, আসলে ততটা নয়। যাঁরা চোগলখুরির কথা বলেছেন, কুরতুবী তাঁদের সবার আগে রাখেন ইবন আব্বাস (রাঃ)-কে। আবার কিছুটা পরে তাঁকেই রাখেন কাঁটার মতের সঙ্গে। তাবারীর সনদে ইবন আব্বাসের একই বর্ণনায় দুটো কথাই আছে: নবী ﷺ ও তাঁর সাহাবীদের জখম করতে সে তাঁর পথে কাঁটা ফেলত। তারপর আছে: আর বলা হয়, যে কথা বয়ে বেড়ায়। কুরতুবীর কাছে কাতাদার নামও আসে দুবার, একবার চোগলখুরিতে, আরেকবার দারিদ্র্য নিয়ে খোঁটার কথায়, যা একটু পরেই আসছে।"
          },
          {
            "en": "At-Tabari chooses. Nearest to correct, in his view, is that she carried thorns and threw them in the Prophet's ﷺ path, because that is the most apparent meaning of the words. Ibn Kathir, in his comment on 111:5, lists those who said tale-bearing, among them Mujahid, 'Ikrima and al-Hasan, then those who said thorns, then the taunt about poverty, and ends: the sound one is the first, and Allah knows best. Ma'arif al-Qur'an gives the two main groups without choosing. The difference is left standing here.",
            "bn": "তাবারী একটি মত বেছে নেন। তাঁর কাছে বেশি সঠিক হলো, সে কাঁটা বয়ে এনে নবী ﷺ-এর পথে ফেলত, কারণ শব্দগুলোর সবচেয়ে প্রকাশ্য অর্থ এটাই। ইবন কাসীর ১১১:৫-এর আলোচনায় আগে বলেন চোগলখুরির মতের লোকদের কথা, যাঁদের মধ্যে আছেন মুজাহিদ, ইকরিমা ও হাসান। তারপর আনেন কাঁটার মত, তারপর দারিদ্র্যের খোঁটা। শেষে বলেন: প্রথমটিই সঠিক, আর আল্লাহই ভালো জানেন। মাআরিফুল কুরআন প্রধান দুই দলের কথা জানায়, কোনোটি বেছে নেয় না। মতভেদটি এখানেও যেমন আছে তেমনই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Taunt, a Load, a Fuel",
          "bn": "খোঁটা, বোঝা আর জ্বালানি"
        },
        "p": [
          {
            "en": "Three more readings are recorded. In the first, from Qatada and others in al-Qurtubi, she used to taunt the Prophet ﷺ with poverty; then, for all her wealth, she carried firewood on her own back out of miserliness, and was reproached for that. At-Tabari knows a form of it from some he does not name: she taunted him with poverty and used to gather wood, so she was reproached with gathering it.",
            "bn": "আরও তিনটি ব্যাখ্যা পাওয়া যায়। প্রথমটি কুরতুবী আনেন কাতাদা ও অন্যদের থেকে। সে নবী ﷺ-কে দারিদ্র্যের খোঁটা দিত। অথচ এত সম্পদ থাকতেও কৃপণতার কারণে নিজের পিঠে লাকড়ি বইত, তাই কৃপণতার কথা তুলেই তাকে লজ্জা দেওয়া হলো। এর একটি রূপ তাবারীও জানান, কারও নাম না বলে: সে তাঁকে দারিদ্র্যের খোঁটা দিত, আর নিজে লাকড়ি কুড়াত, তাই লাকড়ি কুড়ানোর কথা বলেই তাকে লজ্জা দেওয়া হলো।"
          },
          {
            "en": "Sa'id ibn Jubayr heard a different load: carrier of sins. Al-Baghawi and al-Qurtubi both give the proof from 6:31, they carry their burdens on their backs, and al-Qurtubi adds the saying, so-and-so gathers wood on his own back. As-Sa'di describes her in the same way when he reaches 111:5, heaping burdens on her back like someone gathering firewood. Here the wood is piled up against no one but its carrier.",
            "bn": "সাঈদ ইবন জুবাইর শুনেছেন অন্য এক বোঝার কথা: গুনাহ বহনকারিণী। এর দলিল হিসেবে বাগাভী ও কুরতুবী দুজনেই দেন ৬:৩১ আয়াতের কথা, তারা নিজেদের বোঝা পিঠে বহন করে। কুরতুবী সঙ্গে আনেন আরবদের একটি কথা: অমুক নিজের পিঠে লাকড়ি জড়ো করছে। ১১১:৫-এ এসে সা'দীও তার ছবি এভাবেই আঁকেন। লাকড়ি কুড়ানো মানুষের মতো সে পিঠে গুনাহের বোঝা জমাচ্ছে। এ অর্থে কাঠ জমছে অন্য কারও বিরুদ্ধে নয়, যে বইছে তারই বিরুদ্ধে।"
          },
          {
            "en": "The last reading looks ahead. Ibn Kathir says that because she helped her husband in his disbelief, she will help in his punishment on the Day of Resurrection: she will carry the wood and throw it on him, to add to what he is in. Al-Baghawi allows this sense for the u-ending, carrier of firewood in the Fire as well. Al-Qurtubi records it and calls it far-fetched. As-Sa'di keeps it as an alternative at 111:5.",
            "bn": "শেষ ব্যাখ্যাটি তাকায় সামনের দিকে। ইবন কাসীর বলেন, স্বামীর কুফরে সে সহায় ছিল, তাই কিয়ামতের দিন তার আযাবেও সে সহায় হবে। সে কাঠ বয়ে এনে তার উপর ফেলবে, যাতে তার শাস্তি আরও বাড়ে। পেশের পাঠে বাগাভী এ অর্থের সুযোগ রাখেন: আগুনেও সে লাকড়ি বহনকারিণী। কুরতুবী মতটি উল্লেখ করেন, তবে বলেন এটি দূরবর্তী অর্থ। সা'দী ১১১:৫-এ একে বিকল্প হিসেবে রাখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Hadith on Carried Talk",
          "bn": "বয়ে বেড়ানো কথা নিয়ে হাদিস"
        },
        "p": [
          {
            "en": "In the commentaries read here, no saying of the Prophet ﷺ explains this verse. What al-Qurtubi and Ma'arif al-Qur'an bring is a general warning, not about this woman: that the tale-bearer will not enter Paradise. Ma'arif places it in the two Sahihs, and it stands in Sahih Muslim 105 and Sahih al-Bukhari 6056 from Hudhayfah (RA). The reflection on 68:11 quotes it, along with the hadith of the two graves, and the wording is left to that page.",
            "bn": "এখানে পড়া তাফসীরগুলোতে নবী ﷺ-এর এমন কোনো বাণী নেই, যা এ আয়াতের ব্যাখ্যা দেয়। কুরতুবী ও মাআরিফুল কুরআন যা আনেন তা সাধারণ সতর্কবাণী, এই নারীকে নিয়ে নয়: চোগলখোর জান্নাতে যাবে না। মাআরিফ বলে এটি দুই সহীহ গ্রন্থে আছে। হুযাইফা (রাঃ) থেকে হাদিসটি আছে সহীহ মুসলিমের ১০৫ ও সহীহ বুখারীর ৬০৫৬ নম্বরে। ৬৮:১১ আয়াতের আলোচনায় এটি দুই কবরের হাদিসসহ উদ্ধৃত হয়েছে, তাই পূর্ণ ভাষ্য সেই পাতার জন্যই থাকল।"
          },
          {
            "en": "One more narration, also general and not attached to this verse, says what such talk is. In Sahih Muslim 2606, 'Abdullah ibn Mas'ud (RA) said: \"Muhammad ﷺ said: Shall I not tell you what al-'adh is? It is tale-bearing, the talk passed between people. And Muhammad ﷺ said: A man speaks the truth until he is written down as truthful, and he lies until he is written down as a liar.\" (our translation) Its first half names the very act that the second explanation finds in this verse: talk carried from one person to the next.",
            "bn": "আরেকটি হাদিস জানায় এমন কথা আসলে কী। এটিও সাধারণ বর্ণনা, এ আয়াতের সঙ্গে জুড়ে দেওয়া নয়। সহীহ মুসলিমের ২৬০৬ নম্বরে আবদুল্লাহ ইবন মাসঊদ (রাঃ) বলেন: \"মুহাম্মাদ ﷺ বলেছেন: আমি কি তোমাদের জানাব না, আল-আদহ কী? তা হলো চোগলখুরি, মানুষের মধ্যে চালাচালি করা কথা। আর মুহাম্মাদ ﷺ বলেছেন: মানুষ সত্য বলতে থাকে, একসময় তাকে সত্যবাদী লেখা হয়। আর সে মিথ্যা বলতে থাকে, একসময় তাকে মিথ্যাবাদী লেখা হয়।\" (আমাদের অনুবাদ) দ্বিতীয় ব্যাখ্যা এ আয়াতে যে কাজটি দেখে, হাদিসের প্রথম অংশ ঠিক তারই নাম দেয়: একজনের কথা আরেকজনের কাছে বয়ে নেওয়া।"
          },
          {
            "en": "Al-Qurtubi also tells how 'Ata' ibn as-Sa'ib asked ash-Sha'bi about a report on the tale-bearer, given there without a source and so only mentioned here. Ash-Sha'bi answered with a question: is blood shed, is wealth plundered, are great troubles stirred up, except because of tale-bearing? That is an early scholar's remark and not a hadith. It shows why firewood suits the act. The one who carries the stick may walk away, and the house still burns.",
            "bn": "কুরতুবী আরও জানান, চোগলখোর সম্পর্কে একটি বর্ণনা নিয়ে আতা ইবনুস সাইব শা'বীকে প্রশ্ন করেছিলেন। বর্ণনাটির কোনো উৎস সেখানে দেওয়া নেই, তাই এখানে শুধু উল্লেখ করা হলো। শা'বী জবাব দেন পাল্টা প্রশ্নে: চোগলখুরি ছাড়া আর কিসের জন্য রক্ত ঝরে, সম্পদ লুট হয়, বড় বড় গোলমাল বাধে? এ প্রথম যুগের একজন আলেমের কথা, হাদিস নয়। লাকড়ির উপমা এ কাজে কেন মানায়, তা এতে বোঝা যায়। যে কাঠি বয়ে আনে সে হয়তো চলে যায়, কিন্তু ঘরটা পুড়তেই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Her Own Deeds, Nobody Else's",
          "bn": "কাজ তার, দায়ও তারই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes one woman of the Prophet's ﷺ own time, and it describes only what the text describes. It licenses nothing against any living person or community. It is no charge against women or wives, no judgement on her kin or descendants, and no name to hang on a neighbour who talks. The idiom the commentators quote is said of a man, and the tale-bearer described in 68:11 is a man. The fault belongs to neither sex.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নবী ﷺ-এর সময়ের একজন নারীর কথা বলে, আর যা বলে শুধু তা-ই বলে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। এটি নারীদের বা স্ত্রীদের বিরুদ্ধে অভিযোগ নয়, তার আত্মীয় বা বংশধরদের সম্পর্কে রায়ও নয়। পাশের বাড়ির যে মানুষটি বেশি কথা বলে, তার গায়ে সেঁটে দেওয়ার মতো কোনো নামও এটি নয়। তাফসীরকারেরা যে বাগধারা আনেন, তা বলা হয় পুরুষকে নিয়ে। ৬৮:১১ আয়াতে বর্ণিত চোগলখোরও একজন পুরুষ। দোষটা নারীরও নয়, পুরুষেরও নয়, দোষ কাজটার।"
          },
          {
            "en": "Nor do the commentators blame her simply for being his wife; they give her deeds of her own. The Qur'an shows the same rule from other sides. In 66:10 the wives of Nuh (AS) and Lut (AS) gain nothing from righteous husbands, and in 66:11 the wife of Pharaoh is an example for those who believe. And 6:164 says it outright: no bearer of burdens bears the burden of another. Marriage neither saves nor condemns. Each person comes with what he or she has carried.",
            "bn": "শুধু তার স্ত্রী বলেই তাফসীরকারেরা তাকে দোষী করেন না, তাঁরা তার নিজের কাজের কথা বলেন। কুরআন এই নিয়ম অন্য দিক থেকেও দেখায়। ৬৬:১০ আয়াতে নূহ (আঃ) ও লূত (আঃ)-এর স্ত্রীরা নেককার স্বামী পেয়েও কোনো উপকার পায়নি। আবার ৬৬:১১ আয়াতে ফিরআউনের স্ত্রী মুমিনদের জন্য দৃষ্টান্ত। আর ৬:১৬৪ সরাসরি বলে দেয়: কোনো বোঝা বহনকারী অন্যের বোঝা বইবে না। বিয়ে কাউকে বাঁচায় না, কাউকে ডোবায়ও না। প্রত্যেকে আসবে সে নিজে যা বয়েছে তা নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Putting the Stick Down",
          "bn": "হাতের কাঠিটা নামিয়ে রাখা"
        },
        "p": [
          {
            "en": "Set side by side, most of these readings share one habit: leaving hurt where another person will meet it. A thorn laid in the dark, a remark carried to the wrong ear, a taunt about what someone lacks. Few of us will ever lay thorns on a road. Many of us have repeated a sentence that did the same work.",
            "bn": "পাশাপাশি রাখলে দেখা যায়, বেশির ভাগ ব্যাখ্যায় স্বভাবটা একই: অন্য মানুষ যেখানে পা ফেলবে, সেখানে কষ্ট রেখে আসা। আঁধারে বিছানো কাঁটা, ভুল কানে পৌঁছে দেওয়া কথা, কারও অভাব নিয়ে খোঁটা। পথে কাঁটা বিছানোর মানুষ আমাদের মধ্যে কমই আছে। কিন্তু এমন কথা আমরা অনেকেই অন্যের কানে তুলেছি, যা কাঁটার কাজই করেছে।"
          },
          {
            "en": "There is also the matter of helping. Ibn Kathir's word for her is 'awn, a help, and what she helped was a wrong. As-Sa'di's phrase, sin and aggression, is the phrase of 5:2, which forbids helping each other in exactly that and commands helping each other in goodness and mindfulness of Allah. So a home can ask what its people help each other to do. And before the next remark is passed on, I can ask what it is for, and put the stick down.",
            "bn": "আছে সাহায্যের প্রশ্নটাও। ইবন কাসীর তার জন্য যে শব্দ আনেন তা আওন, অর্থাৎ সহায়। আর সে সহায় হয়েছিল অন্যায়ের। সা'দীর কথায় আছে গুনাহ ও সীমালঙ্ঘন, যা ৫:২ আয়াতেরই শব্দ। সেখানে ঠিক এ দুই কাজে একে অন্যকে সাহায্য করতে নিষেধ করা হয়েছে, আর আদেশ এসেছে নেকি ও তাকওয়ায় পরস্পরের সহায় হতে। তাই যেকোনো ঘরের মানুষ নিজেদের জিজ্ঞেস করতে পারে, আমরা একে অন্যকে কিসে সাহায্য করছি। আর পরের কথাটা কারও কানে তোলার আগে আমিও ভাবতে পারি, এটা কেন বলছি, তারপর হাতের কাঠিটা নামিয়ে রাখতে পারি।"
          }
        ]
      }
    ]
  },
  "111:5": {
    "sections": [
      {
        "h": {
          "en": "Five Words on Her Neck",
          "bn": "তার গলায় পাঁচটি শব্দ"
        },
        "p": [
          {
            "en": "Fi jidiha hablun min masad: on her neck, a rope of masad. The verse has five Arabic words: fi, on or in; jidiha, her neck; hablun, a rope; min, of; and masad, the word the commentators argue over. At-Tabari glosses jid as the neck and notes that the Arabs call the neck jid, citing a line of Dhu r-Rumma. Al-Qurtubi does the same with a line of Imru' al-Qays that likens a woman's neck to the neck of a white gazelle. Ibn Zayd, in at-Tabari's chain, uses the everyday word: fi raqabatiha, on her neck.",
            "bn": "ফী জীদিহা হাবলুম মিম মাসাদ: তার গলায় মাসাদের একটি দড়ি। আয়াতে আরবি শব্দ পাঁচটি। ফী মানে উপরে বা ভেতরে, জীদিহা তার গলা, হাবলুন দড়ি, মিন অর্থ থেকে বা দিয়ে তৈরি, আর মাসাদ। তাফসীরকারদের মতভেদ এই শেষ শব্দটিকে ঘিরে। তাবারী জীদ-এর অর্থ করেন গলা, আর বলেন আরবরা গলাকে জীদ বলে। সাক্ষী হিসেবে আনেন যুর-রুম্মার একটি পঙ্‌ক্তি। কুরতুবীও একই কাজ করেন ইমরুল কায়সের এক পঙ্‌ক্তি দিয়ে, যেখানে এক নারীর গলাকে তুলনা করা হয়েছে সাদা হরিণের গলার সঙ্গে। তাবারীর সনদে ইবন যায়দ ব্যবহার করেন রোজকার শব্দটি: ফী রাকাবাতিহা, তার গলায়।"
          },
          {
            "en": "The woman is the one named in the verse before. 111:4 reads: and his wife, the carrier of firewood, and 111:5 completes the sentence by saying what hangs on her neck. Ibn Kathir names her: Umm Jamil, 'Arwa bint Harb ibn Umayya, the sister of Abu Sufyan, one of the leading women of Quraysh, who supported her husband in his disbelief, rejection and obstinacy. What carrier of firewood means is the business of 111:4, and the occasion of the surah belongs to 111:1. This article stays with the rope: what it is made of, and when it is tied.",
            "bn": "নারীটি সেই, যার কথা আগের আয়াতে এসেছে। ১১১:৪ বলে: আর তার স্ত্রী, যে লাকড়ি বহন করে। ১১১:৫ সেই বাক্যটিই শেষ করে, তার গলায় কী ঝুলছে তা জানিয়ে। ইবন কাসীর তার পরিচয় দেন। তার নাম উম্মু জামীল, আরওয়া বিনতে হারব ইবন উমাইয়া, আবু সুফিয়ানের বোন। কুরাইশের নেতৃস্থানীয় নারীদের একজন, যে কুফর, অস্বীকার আর জেদে স্বামীর পাশে দাঁড়িয়েছিল। লাকড়ি বহনের অর্থ কী, তা ১১১:৪ আয়াতের আলোচনা। আর সূরা নাজিলের প্রেক্ষাপট ১১১:১ আয়াতের বিষয়। এ লেখা থাকবে দড়িটা নিয়েই: তা কী দিয়ে তৈরি, আর কখন বাঁধা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Fibre, Tree or Iron Chain",
          "bn": "আঁশ, গাছ, না লোহার শিকল"
        },
        "p": [
          {
            "en": "The first answer is palm fibre. Ibn Kathir quotes at-Tabari's chain to ash-Sha'bi: al-masad is al-lif, fibre. Al-Baghawi gives the same from ash-Sha'bi and Muqatil, and al-Qurtubi's own first gloss is of fibre, backed by a line of an-Nabigha. Al-Qurtubi adds that such a rope may also be made of camel hides or camel hair, and reports Abu 'Ubayda's view that it is a rope of wool. Al-Jawhari, quoted by Ibn Kathir, defines masad as fibre and also as a rope of fibre or palm leaves.",
            "bn": "প্রথম উত্তর খেজুর গাছের আঁশ। ইবন কাসীর তাবারীর সনদে শা'বী থেকে উদ্ধৃত করেন: আল-মাসাদ হলো আল-লীফ, অর্থাৎ আঁশ। বাগাভী একই কথা আনেন শা'বী ও মুকাতিল থেকে। কুরতুবী নিজেও প্রথমে অর্থ করেন আঁশ, আর তার পক্ষে আনেন নাবিগার একটি পঙ্‌ক্তি। তিনি যোগ করেন, এমন দড়ি উটের চামড়া বা উটের পশম দিয়েও হতে পারে। আবু উবাইদার মতও তিনি জানান: পশমের দড়ি। ইবন কাসীরের উদ্ধৃতিতে জাওহারী বলেন, মাসাদ মানে আঁশ, আবার আঁশ বা খেজুর পাতার দড়িও।"
          },
          {
            "en": "A second group ties the word to place and plant. At-Tabari's chain through al-'Awfi has Ibn 'Abbas saying: they are ropes found at Makka. Ad-Dahhak, in the same chapter, says: a rope of trees, the rope she used to gather firewood with. Ibn Zayd speaks of ropes from a tree that grows in Yemen and has masad, which used to be twisted; al-Baghawi reports him with a tree in Yemen called masad, and al-Qurtubi gives the Yemeni tree to al-Hasan. The same report then adds, each with it is said, two more sayings: masad is the stick in a pulley, and masad is a necklace of cowrie shells.",
            "bn": "দ্বিতীয় একদল শব্দটিকে জুড়ে দেন জায়গা আর গাছের সঙ্গে। আওফীর সূত্রে তাবারীর সনদে ইবন আব্বাস বলেন: এগুলো মক্কায় পাওয়া যায় এমন দড়ি। একই অধ্যায়ে দাহহাক বলেন: গাছের দড়ি, সেই দড়ি যা দিয়ে সে লাকড়ি কুড়াত। ইবন যায়দ বলেন ইয়ামানে জন্মানো এক গাছের দড়ির কথা, যার মাসাদ আছে আর যা পাকানো হতো। বাগাভীর বর্ণনায় ইবন যায়দ বলেন, ইয়ামানের একটি গাছ, যার নাম মাসাদ। আর কুরতুবী ইয়ামানের গাছের কথাটি দেন হাসানের নামে। একই বর্ণনায় এরপর 'বলা হয়' দিয়ে আরও দুটি কথা আসে: মাসাদ হলো কপিকলের লাঠি, আবার মাসাদ হলো কড়ির মালা।"
          },
          {
            "en": "The third group hears iron. 'Urwa ibn az-Zubayr, in three of at-Tabari's chains, says: a chain whose length is seventy cubits, and in one of them, a chain of iron. Mujahid, through al-A'mash, says simply: of iron. Through other chains Mujahid makes it the iron rod of a pulley, and 'Ikrima the iron in the middle of the pulley. Ibn Kathir has Mujahid call it a collar of iron, asking: do you not see that the Arabs call the pulley masad? Al-Baghawi gives the seventy-cubit chain to Ibn 'Abbas and 'Urwa, entering at her mouth and leaving below, the rest of it around her neck.",
            "bn": "তৃতীয় দল শব্দটির মধ্যে শোনেন লোহার আওয়াজ। তাবারীর তিনটি সনদে উরওয়া ইবনুয যুবাইর বলেন: এমন শিকল, যার দৈর্ঘ্য সত্তর হাত। এর একটিতে আছে, লোহার শিকল। আ'মাশের সূত্রে মুজাহিদ শুধু বলেন: লোহার তৈরি। অন্য সনদগুলোতে মুজাহিদ একে বলেন কপিকলের লোহার দণ্ড, আর ইকরিমা বলেন কপিকলের মাঝখানের লোহা। ইবন কাসীরের বর্ণনায় মুজাহিদ একে বলেন লোহার বেড়ি, আর প্রশ্ন রাখেন: আরবরা কপিকলকে মাসাদ বলে, দেখো না? বাগাভী সত্তর হাতের শিকলের কথাটি দেন ইবন আব্বাস ও উরওয়ার নামে। তা তার মুখ দিয়ে ঢুকে নিচ দিয়ে বের হবে, আর বাকিটা জড়ানো থাকবে গলায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Twisted From Many Strands",
          "bn": "নানা আঁশে পাকানো দড়ি"
        },
        "p": [
          {
            "en": "At-Tabari does not leave the list hanging. The most correct of these sayings to him is that it is a rope gathered from different kinds, and that, he says, is why the people of interpretation differed over it. His evidence is a rajaz line about a masad twisted from she-camels: the poet made its twisting from various things. So too the masad on the neck of Abu Lahab's wife, he says, was twisted from various things, of fibre, iron and bark, and set on her neck as a collar like a necklace of cowries.",
            "bn": "তাবারী তালিকাটা ঝুলিয়ে রেখে যান না। তাঁর কাছে সবচেয়ে সঠিক কথা হলো, এটি নানা রকম জিনিস মিলিয়ে তৈরি দড়ি। তিনি বলেন, এ কারণেই ব্যাখ্যাকারেরা এর অর্থে ভিন্ন ভিন্ন কথা বলেছেন। প্রমাণ হিসেবে আনেন রাজায ছন্দের একটি পঙ্‌ক্তি, যেখানে উটনীর চামড়া থেকে পাকানো মাসাদের কথা আছে। কবি তার পাক দিয়েছেন নানা জিনিস থেকে। তাবারী বলেন, আবু লাহাবের স্ত্রীর গলার মাসাদও তেমনি পাকানো হয়েছে নানা জিনিসে: আঁশ, লোহা আর গাছের বাকল দিয়ে। আর তা তার গলায় পরানো হয়েছে কড়ির মালার মতো বেড়ি করে।"
          },
          {
            "en": "The root supports his reading. Al-Qurtubi, giving al-Jawhari, explains masad as twisting: masada hablahu is said of a man who twists his rope well, and a beast is mamsud when its frame is tightly knit. Al-Baghawi says masad is whatever is twisted and made firm, of any material, so that the chain on her neck was twisted firmly out of iron. Ma'arif al-Qur'an, citing al-Qamus, separates masd, with a still s, the act of twisting rope tightly, from masad, fibres, and lists ropes of palm fibre beside a coil formed by winding iron strands together.",
            "bn": "শব্দের মূলও তাঁর পড়াকে সমর্থন করে। কুরতুবী জাওহারীর বরাতে বলেন, মাসাদ মানে পাকানো। কেউ নিজের দড়ি ভালো করে পাকালে বলা হয় মাসাদা হাবলাহু। আর যে পশুর শরীর মজবুত করে গাঁথা, তাকে বলা হয় মামসূদ। বাগাভী বলেন, যেকোনো জিনিস দিয়ে পাকিয়ে মজবুত করা হয়েছে এমন সবকিছুই মাসাদ। তাই তার গলার শিকলটি লোহা দিয়ে শক্ত করে পাকানো। মাআরিফুল কুরআন কামূসের বরাতে দুটি শব্দ আলাদা করে। সাকিন দিয়ে মাসদ মানে দড়ি শক্ত করে পাকানোর কাজ, আর মাসাদ মানে আঁশ। তালিকায় খেজুর-আঁশের দড়ির পাশেই আছে লোহার তার পেঁচিয়ে বানানো কুণ্ডলী।"
          }
        ]
      },
      {
        "h": {
          "en": "A Necklace Spent Against Him",
          "bn": "যে হার খরচ হতো তাঁর বিরুদ্ধে"
        },
        "p": [
          {
            "en": "Some early readers heard in the word not a rope but an ornament. Qatada, in two of at-Tabari's chains, says: a necklace of cowries. Al-Qurtubi explains wada' as white beads that come out of the sea, varying in size. Al-Hasan, in al-Qurtubi, says it was only beads on her neck, and al-Baghawi reports him as speaking of costly beads. At-Tabari folds this view into his own: the twisted rope is set on her as a collar like a necklace of cowries. The neck the poets praised and the beads it carried are the setting into which the verse puts its rope.",
            "bn": "প্রথম যুগের কেউ কেউ শব্দটির মধ্যে দড়ি নয়, অলংকার দেখেছেন। তাবারীর দুটি সনদে কাতাদা বলেন: কড়ির মালা। কুরতুবী বুঝিয়ে দেন, ওয়াদা' হলো সমুদ্র থেকে ওঠা সাদা পুঁতি, ছোট-বড় নানা আকারের। কুরতুবীর বর্ণনায় হাসান বলেন, তার গলায় ছিল শুধু কিছু পুঁতি। বাগাভী তাঁর কথা আনেন দামি পুঁতি হিসেবে। তাবারী এ মতটিকে নিজের মতের ভেতরে টেনে নেন: পাকানো দড়িটি তার গলায় পরানো হয় কড়ির মালার মতো বেড়ি করে। কবিরা যে গলার প্রশংসা করেছেন, আর সে গলায় যে পুঁতি ঝুলত, আয়াত তার দড়িটা রাখে ঠিক সেখানেই।"
          },
          {
            "en": "Sa'id ibn al-Musayyab tells why. She had a splendid necklace, al-Qurtubi adds of jewels, and she said: I will spend it in enmity to Muhammad. In al-Qurtubi she swears by al-Lat and al-'Uzza. Ibn Kathir explains the saying: so Allah gave her in its place a rope on her neck of the masad of the Fire. Al-Qurtubi puts it as a punishment on her neck on the Day of Resurrection. In this reading the verse answers an act. The thing she meant to wear and spend against the Prophet ﷺ is replaced, at the very place she wore it, by a rope.",
            "bn": "কেন, তা বলেন সাঈদ ইবনুল মুসাইয়িব। তার একটা চমৎকার হার ছিল, কুরতুবী যোগ করেন যে তা ছিল জহরতের। সে বলেছিল: এটা আমি মুহাম্মাদের শত্রুতায় খরচ করব। কুরতুবীর বর্ণনায় সে লাত আর উযযার কসম খায়। ইবন কাসীর কথাটির ব্যাখ্যা দেন এভাবে: ফলে আল্লাহ তার বদলে তার গলায় দিলেন আগুনের মাসাদের এক দড়ি। কুরতুবী বলেন, কিয়ামতের দিন সেটাই হবে তার গলার শাস্তি। এই পড়ায় আয়াতটি একটি কাজের জবাব। যে জিনিস সে পরত আর নবী ﷺ-এর বিরুদ্ধে খরচ করতে চেয়েছিল, যেখানে সে তা পরত ঠিক সেখানেই তার জায়গা নেয় একটি দড়ি।"
          }
        ]
      },
      {
        "h": {
          "en": "Tied Here or in the Fire",
          "bn": "এখানেই বাঁধা, না আগুনে"
        },
        "p": [
          {
            "en": "One answer ties the rope in this life. Al-Qurtubi reports ad-Dahhak and others: she gathered firewood with a rope of fibre that she put on her neck, and Allah strangled her with it; in the Hereafter it is a rope of fire. Al-Baghawi tells how: one day, carrying a bundle, she tired, sat on a stone to rest, and an angel pulled her from behind and so destroyed her. Ma'arif al-Qur'an, through Mazhari, gives a version to ash-Sha'bi and Muqatil, then sets it aside: such conduct was hardly conceivable in that wealthy household, so most commentators preferred the Hereafter sense.",
            "bn": "এক উত্তরে দড়িটা বাঁধা হয় এই জীবনেই। কুরতুবী দাহহাক ও অন্যদের কথা আনেন: সে আঁশের দড়ি দিয়ে লাকড়ি কুড়াত, দড়িটা থাকত তার গলায়, আর আল্লাহ সেই দড়ি দিয়েই তার শ্বাস রোধ করেন। আখিরাতে তা আগুনের দড়ি। কীভাবে, তা বাগাভী বলেন। একদিন লাকড়ির বোঝা নিয়ে সে ক্লান্ত হয়ে একটা পাথরে জিরোতে বসে, আর একজন ফেরেশতা পেছন থেকে তাকে টেনে ধরে তার জীবন শেষ করে দেন। মাআরিফুল কুরআন মাজহারীর বরাতে এর একটি রূপ দেয় শা'বী ও মুকাতিলের নামে। তারপর তা সরিয়ে রাখে: অমন ধনী ঘরে এমন আচরণ প্রায় অকল্পনীয়, তাই বেশির ভাগ তাফসীরকার আখিরাতের অর্থটিকেই অগ্রাধিকার দিয়েছেন।"
          },
          {
            "en": "The other answer ties it in the Fire. Ibn Kathir reports Mujahid and 'Urwa: of the masad of the Fire, and Ibn Zayd, in at-Tabari, calls it a rope of fire on her neck. The Muyassar describes a tightly twisted rope of coarse, strong fibre by which she is raised in the fire of Jahannam and then flung to its bottom. Ibn Kathir gives the same picture from some scholars: raised by it to the brink, flung to the bottom, and so on, always. His own opening gloss ties 111:4 to this verse: she will carry firewood and throw it on her husband, to add to what he is in.",
            "bn": "অন্য উত্তরে দড়িটা বাঁধা হয় আগুনে। ইবন কাসীর মুজাহিদ ও উরওয়ার কথা আনেন: আগুনের মাসাদ দিয়ে তৈরি। তাবারীর বর্ণনায় ইবন যায়দ একে বলেন তার গলায় আগুনের দড়ি। মুয়াসসার বর্ণনা দেয় খসখসে, শক্ত আঁশের মজবুত করে পাকানো এক দড়ির। তা দিয়ে তাকে জাহান্নামের আগুনে ওপরে তোলা হবে, তারপর ছুড়ে ফেলা হবে তলায়। ইবন কাসীর একই ছবি আনেন কিছু আলেমের নামে: তা দিয়ে তাকে কিনারা পর্যন্ত তোলা হবে, তলায় ছুড়ে ফেলা হবে, আর এভাবেই চলতে থাকবে, সবসময়। তাঁর নিজের শুরুর ব্যাখ্যা ১১১:৪ আয়াতকে এ আয়াতের সঙ্গে জোড়ে: সে লাকড়ি বয়ে এনে স্বামীর উপর ফেলবে, যাতে তার শাস্তি আরও বাড়ে।"
          },
          {
            "en": "As-Sa'di gives two readings and settles neither. In one, she gathers sins on her back as one gathers firewood, a rope of fibre ready for her neck; in the other, she carries firewood onto her husband in the Fire, the rope on her neck. Al-Qurtubi asks how a rope she gathered wood with could last in the Fire, and answers that Allah can renew it each time it burns. He also relays, under it is said, that the rope figures being forsaken, held back from faith by the wretchedness gone before for her; that touches decree, and this article settles nothing on it.",
            "bn": "সা'দী দুটি পড়া দেন, কোনোটিকে চূড়ান্ত করেন না। একটিতে সে পিঠে গুনাহ জড়ো করে, যেমন কেউ লাকড়ি জড়ো করে, আর তার গলার জন্য আঁশের দড়ি তৈরি হয়ে আছে। অন্যটিতে সে আগুনের ভেতরে স্বামীর উপর লাকড়ি বয়ে আনে, তার গলায় ঝোলানো মাসাদের দড়ি। কুরতুবী একটি আপত্তি তোলেন: যে দড়ি দিয়ে সে লাকড়ি কুড়াত, তা আগুনে টিকবে কীভাবে? তাঁর জবাব, প্রতিবার পুড়ে গেলে আল্লাহ তা নতুন করে দিতে সক্ষম। তিনি 'বলা হয়' দিয়ে আরও একটি মত আনেন: দড়িটা আসলে খিযলান, অর্থাৎ পরিত্যক্ত হওয়ার প্রতীক। আগে থেকে তার জন্য যে দুর্ভাগ্য স্থির ছিল, তা তাকে ঈমান থেকে বেঁধে রেখেছে। এটি তাকদীরের প্রশ্ন ছুঁয়ে যায়, আর এ লেখা সে বিষয়ে কোনো মীমাংসা করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Foretold While Both Still Lived",
          "bn": "দুজন জীবিত থাকতেই ভবিষ্যদ্বাণী"
        },
        "p": [
          {
            "en": "Three commentators close the surah on the same point. Ibn Kathir reports that the scholars said: in this surah is a manifest miracle and a clear proof of prophethood, for since it came down and told of the wretchedness of the two and their not believing, neither was brought to believe, not outwardly or inwardly, not in secret or openly. As-Sa'di makes it a dazzling sign: the surah came down while Abu Lahab and his wife had not yet died, said they would be punished in the Fire without fail, which meant they would not accept Islam, and it happened as the Knower of the unseen had told.",
            "bn": "তিনজন তাফসীরকার সূরাটি শেষ করেন একই কথায়। ইবন কাসীর জানান, আলেমরা বলেছেন: এ সূরায় আছে প্রকাশ্য মুজিযা আর নবুওয়াতের স্পষ্ট প্রমাণ। কারণ এটি নাজিল হয়ে যখন দুজনের দুর্ভাগ্য আর ঈমান না আনার খবর দিল, তখন থেকে তাদের কেউই ঈমান আনার সুযোগ পায়নি। বাইরে নয়, ভেতরেও নয়, গোপনেও নয়, প্রকাশ্যেও নয়। সা'দী একে বলেন এক বিস্ময়কর নিদর্শন। সূরাটি যখন নাজিল হয়, আবু লাহাব আর তার স্ত্রী তখনো বেঁচে। সূরা জানাল, তাদের আগুনে শাস্তি হবেই, আর এর অনিবার্য অর্থ তারা ইসলাম গ্রহণ করবে না। অদৃশ্য ও দৃশ্যের জ্ঞানী যেমন জানিয়েছিলেন, ঠিক তেমনই ঘটল।"
          },
          {
            "en": "Al-Qurtubi frames it with a condition: the ruling that the two remain in the Fire depends on their remaining in disbelief until death; when they died disbelieving, the report about them proved true, and in that is a miracle for the Prophet ﷺ. The three agree on the outcome and differ on how they state the link. The proof rests on a surah about two living people, who could have contradicted it with one word of faith. Neither did, and Ibn Kathir stresses not even outwardly. Al-Qurtubi then tells how each died; Abu Lahab's end belongs to the husband's verses.",
            "bn": "কুরতুবী বিষয়টি দাঁড় করান একটি শর্ত দিয়ে। তিনি বলেন, দুজন আগুনে থাকবে, এই রায় শর্তযুক্ত: মৃত্যু পর্যন্ত কুফরের উপর থাকা। তারা যখন কুফরের উপরই মারা গেল, তাদের সম্পর্কে দেওয়া খবর সত্য প্রমাণিত হলো। এতেই নবী ﷺ-এর মুজিযা। ফলাফলে তিনজন একমত, পার্থক্য কেবল যোগসূত্রটা বলার ধরনে। খেয়াল করুন, প্রমাণটা কিসের উপর দাঁড়িয়ে। দুজন জীবিত মানুষকে নিয়ে একটি সূরা, যারা ঈমানের একটিমাত্র কথা বলেই একে মিথ্যা প্রমাণ করতে পারত। কেউই বলেনি, ইবন কাসীর জোর দিয়ে বলেন, বাইরে দেখানোর জন্যও নয়। কুরতুবী এরপর জানান দুজনের মৃত্যু কীভাবে হলো। আবু লাহাবের পরিণতি অবশ্য স্বামীর আয়াতগুলোর বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports That Stay at the Edge",
          "bn": "যে বর্ণনাগুলো কিনারায় থাকে"
        },
        "p": [
          {
            "en": "No hadith in the tafsir texts fetched for this verse explains the rope, and this article does not borrow one. Ibn Kathir relays from Ibn Abi Hatim a report from Asma' bint Abi Bakr about Umm Jamil coming, stone in hand, after the surah came down, to where the Prophet ﷺ sat with Abu Bakr, and not seeing him; he cites 17:45 beside it. He relays a similar report from al-Bazzar, from Ibn 'Abbas, noting al-Bazzar's remark that he knows it by no better chain. Neither is graded in the text, so both are only mentioned here.",
            "bn": "এ আয়াতের জন্য সংগৃহীত তাফসীরগুলোতে এমন কোনো হাদীস নেই যা দড়িটির ব্যাখ্যা দেয়, আর এ লেখাও অন্য জায়গা থেকে ধার করে আনে না। ইবন কাসীর ইবন আবি হাতিমের সূত্রে আসমা বিনতে আবি বকর (রাঃ)-এর একটি বর্ণনা আনেন। সূরা নাজিলের পর উম্মু জামীল হাতে পাথর নিয়ে সেখানে আসে, যেখানে নবী ﷺ আবু বকর (রাঃ)-এর সঙ্গে বসে ছিলেন, অথচ তাঁকে দেখতে পায়নি। পাশে তিনি ১৭:৪৫ আয়াত উল্লেখ করেন। বাযযারের সূত্রে ইবন আব্বাস থেকে একই ধরনের একটি বর্ণনাও তিনি আনেন, সঙ্গে বাযযারের মন্তব্য: এর চেয়ে ভালো সনদে তিনি এটি জানেন না। লেখায় কোনোটিরই মান নির্ধারণ নেই, তাই এখানে কেবল উল্লেখ করা হলো।"
          },
          {
            "en": "What carrier of firewood means, whether spreading tales or laying thorns in the Prophet's ﷺ path, is the subject of 111:4, and Ibn Kathir lists names for each view. The sayings gathered above come from early scholars and lexicographers, not from the Prophet ﷺ, and each is given here under the name that carries it. Where they differ, on the material of the rope and on when it is tied, the difference is left standing.",
            "bn": "লাকড়ি বহনের অর্থ কী, কথা লাগানো, নাকি নবী ﷺ-এর পথে কাঁটা বিছানো, তা ১১১:৪ আয়াতের আলোচনা। কোন মতের পক্ষে কারা, ইবন কাসীর নাম ধরে জানান। ওপরে যে উক্তিগুলো জড়ো করা হলো, সেগুলো প্রথম যুগের আলেম আর ভাষাবিদদের কথা, নবী ﷺ-এর বাণী নয়। প্রতিটি এখানে এসেছে যার নামে তা বর্ণিত, তার নামেই। দড়ির উপাদান আর তা বাঁধার সময় নিয়ে যেখানে তাঁরা ভিন্নমত, সেই ভিন্নমত যেমন ছিল তেমনই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Her Rope, Not Ours to Tie",
          "bn": "তার দড়ি, আমাদের বাঁধার নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes one named woman of the Prophet's ﷺ own time and what the text says of her, and it licenses nothing against any living person or community. It is no ground for any judgement on women, on her kin, or on any family or clan today. It does not license calling anyone a carrier of firewood or hanging this rope on anyone's neck. The Qur'an named her; no reader is given the right to name another in her place, and this article adds nothing to what the sources say.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নবী ﷺ-এর সময়ের একজন নির্দিষ্ট নারীর কথা বলে, আর তার সম্পর্কে আয়াতে যা আছে, শুধু তা-ই। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। নারীদের সম্পর্কে, তার আত্মীয়দের সম্পর্কে, কিংবা আজকের কোনো পরিবার বা গোত্র সম্পর্কে কোনো রায়ের ভিত্তিও এটি নয়। কাউকে লাকড়ি বহনকারী বলা, বা কারও গলায় এই দড়ি ঝোলানোর অনুমতিও এতে নেই। কুরআন তার নাম নিয়েছে। কোনো পাঠককে তার জায়গায় অন্য কারও নাম বসানোর অধিকার দেওয়া হয়নি। আর উৎসগুলো যা বলে, এ লেখা তার সঙ্গে কিছুই যোগ করে না।"
          },
          {
            "en": "The verse can still be read inward. As-Sa'di's first reading turns the firewood into a load of sins and the rope into what waits for whoever carries it. Sa'id ibn al-Musayyab's report turns an ornament set against the truth into the very thing that binds. Neither needs a name attached to be heard. Every reader carries something on the back and wears something at the neck, and the surah asks, by its last image, what those are. The rope belongs to her; the question belongs to each of us.",
            "bn": "তবু আয়াতটি নিজের দিকে ফিরিয়ে পড়া যায়। সা'দীর প্রথম পড়ায় লাকড়ি হয়ে যায় গুনাহর বোঝা, আর দড়ি হয়ে যায় সেই জিনিস, যা বোঝা বহনকারীর জন্য অপেক্ষা করে। সাঈদ ইবনুল মুসাইয়িবের বর্ণনায় সত্যের বিরুদ্ধে কাজে লাগানো অলংকারই হয়ে ওঠে বাঁধন। এ দুটি শুনতে কারও নাম জুড়ে দেওয়ার দরকার পড়ে না। প্রত্যেক পাঠকের পিঠে কিছু না কিছু বোঝা আছে, গলায় কিছু না কিছু ঝোলে। শেষ ছবিটি দিয়ে সূরা জানতে চায়, সেগুলো কী। দড়িটা তার, প্রশ্নটা আমাদের প্রত্যেকের।"
          }
        ]
      }
    ]
  }
});
