/**
 * Tadabbur long-form articles — surah 65.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "65:1": {
    "sections": [
      {
        "h": {
          "en": "One Man Called, All Addressed",
          "bn": "ডাক একজনকে, কথা সবার সঙ্গে"
        },
        "p": [
          {
            "en": "Ya ayyuha n-nabiyyu idha tallaqtumu n-nisa': O Prophet, when you divorce women. One man is called, and then the verb turns plural. Ibn Kathir explains the order as honour: the Prophet ﷺ is addressed first to dignify him, and his community is addressed after him. Al-Baghawi says much the same, that he is the leader placed in front, so the address to everyone goes with him, and he adds a second reading: O Prophet, say to your community, when you divorce. Al-Qurtubi also records that the plural itself may be a way of honouring him.",
            "bn": "ইয়া আইয়ুহান নাবিয়্যু ইযা তাল্লাকতুমুন নিসা: হে নবী, তোমরা যখন স্ত্রীদের তালাক দাও। ডাকা হলো একজনকে, অথচ ক্রিয়াটা এল বহুবচনে। ইবন কাসীর এর মধ্যে সম্মান দেখেন। নবী ﷺ-কে আগে সম্বোধন করা হয়েছে তাঁর মর্যাদার কারণে, তারপর তাঁর উম্মতকে। বাগাভীর কথাও কাছাকাছি: তিনি সবার সামনে থাকা নেতা, তাই সবাইকে বলা কথা তাঁর সঙ্গেই যায়। তিনি আরেকটি পাঠও দেন: হে নবী, আপনার উম্মতকে বলুন, তোমরা যখন তালাক দাও। কুরতুবী এ কথাও আনেন যে বহুবচনটাই হয়তো তাঁকে সম্মান জানানোর জন্য।"
          },
          {
            "en": "For al-Baghawi, when you divorce means when you intend to, just as when you recite the Qur'an in 16:98 means when you are about to recite. So the verse steps in before the word has been spoken. As-Sa'di draws out the counsel: look for the lawful way of doing it, and do not hurry to divorce the moment a reason appears, with no regard for Allah's command. The surah does not open by asking who was right in the quarrel. It opens by slowing the hand that is about to end a marriage.",
            "bn": "বাগাভীর মতে 'যখন তালাক দাও' মানে যখন তালাক দিতে চাও। ১৬:৯৮ আয়াতেও 'যখন কুরআন পড়ো' মানে যখন পড়তে যাচ্ছ। অর্থাৎ মুখ থেকে শব্দটা বেরোনোর আগেই আয়াত এসে সামনে দাঁড়ায়। সা'দী ভেতরের উপদেশটা খুলে বলেন: তালাকের শরিয়তসম্মত পথটা খোঁজো, আর কোনো কারণ দেখা দেওয়ামাত্র আল্লাহর হুকুমের পরোয়া না করে তালাক দিতে ছুটো না। ঝগড়ায় কে ঠিক ছিল, সে প্রশ্ন দিয়ে সূরা শুরু হয়নি। যে হাত একটা সংসার শেষ করতে যাচ্ছে, সূরা প্রথমে সেই হাতটাকে থামায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Household Came First?",
          "bn": "কার ঘর দিয়ে শুরু?"
        },
        "p": [
          {
            "en": "Did the verse come down over one particular divorce? Several commentators relay reports that it did, and the reports do not agree: they point to different households among the first Muslims. The verse itself names nobody, and this page leaves the names out too, since a family's private trouble is not its lesson. Al-Qurtubi quotes Ibn al-'Arabi, who does not rest the verse on any of these accounts. For him the soundest view is that it sets out a law newly given.",
            "bn": "আয়াতটি কি কোনো একটি নির্দিষ্ট তালাকের ঘটনায় নাযিল হয়েছিল? কয়েকজন তাফসীরকার এমন বর্ণনা আনেন, তবে বর্ণনাগুলো এক কথা বলে না। প্রথম যুগের মুসলিমদের একেক ঘরের দিকে একেকটি ইঙ্গিত করে। আয়াত নিজে কারও নাম নেয় না, এ লেখাতেও নামগুলো রাখা হলো না, কারণ কোনো পরিবারের একান্ত কষ্ট এর শিক্ষা নয়। কুরতুবী ইবনুল আরাবীর কথা তুলে ধরেন। তিনি আয়াতটিকে এসব বর্ণনার কোনোটির উপর দাঁড় করান না। তাঁর কাছে সবচেয়ে সঠিক মত হলো, আয়াতটি নতুন দেওয়া একটি বিধান জানাচ্ছে।"
          },
          {
            "en": "The way the sentence is built fits this. Al-Qurtubi relays the view that the Prophet ﷺ is the one addressed and his community is meant, and that such a change of address midway is eloquent Arabic. His example is 10:22, which starts with you, on board the ships, and goes on to speak of them. The Muyassar likewise hears the command as given to him and the believers together. So nobody has to settle whose case came first. The verse speaks to every household in which a divorce is being weighed.",
            "bn": "বাক্যের গড়নও এর সঙ্গে মেলে। কুরতুবী একটি মত আনেন: সম্বোধন নবী ﷺ-কে, উদ্দেশ্য তাঁর উম্মত, আর কথার মাঝখানে সম্বোধন এভাবে বদলে যাওয়া সাবলীল আরবি। তাঁর উদাহরণ ১০:২২ আয়াত। সেখানে কথা শুরু হয় নৌকায় থাকা 'তোমাদের' নিয়ে, তারপর বলা হয় 'তাদের' কথা। মুয়াসসারও একে নবী ﷺ ও মুমিনদের একসঙ্গে দেওয়া হুকুম হিসেবে পড়ে। তাই কার ঘটনা আগের, তা মীমাংসা করার দরকার পড়ে না। যে ঘরেই তালাকের কথা ভাবা হচ্ছে, আয়াতের কথা সেই ঘরের সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Date Chosen for Her Sake",
          "bn": "সময় বাছাই তারই স্বার্থে"
        },
        "p": [
          {
            "en": "Fa-talliquhunna li-'iddatihinna: divorce them for their waiting period. Ma'arif al-Qur'an notes that 'iddah carries the sense of counting, and names the term a divorced woman waits before she may marry again. At-Tabari explains the phrase as the purity she will count from, with no intimacy in it, and carries this from 'Abdullah, Ibn 'Abbas and Mujahid; from al-Hasan and Ibn Sirin he adds a clear pregnancy. Ibn 'Umar (RA) narrates the Prophet's ﷺ own explanation of the timing in al-Bukhari (4908) and Muslim (1471). The reflection on 2:228 gives one narration of it.",
            "bn": "ফাতাল্লিকূহুন্না লিইদ্দাতিহিন্না: তাদের তালাক দাও ইদ্দতের দিকে খেয়াল রেখে। মাআরিফুল কুরআন জানায়, ইদ্দত শব্দে গোনার অর্থ আছে। তালাকপ্রাপ্তা নারী আবার বিয়ে করার আগে যে সময়টুকু অপেক্ষা করেন, এ তারই নাম। তাবারীর ব্যাখ্যায় এর মানে সেই পবিত্রতার সময়, যেখান থেকে সে গোনা শুরু করবে, আর যার মধ্যে সহবাস হয়নি। এ কথা তিনি আনেন আবদুল্লাহ, ইবন আব্বাস ও মুজাহিদ থেকে। হাসান ও ইবন সীরীন থেকে যোগ করেন স্পষ্ট গর্ভাবস্থার কথা। সময়টির ব্যাখ্যা স্বয়ং নবী ﷺ দিয়েছেন, ইবন উমর (রাঃ)-এর বর্ণনায়, বুখারী (৪৯০৮) ও মুসলিমে (১৪৭১)। এর একটি বর্ণনা আছে ২:২২৮ আয়াতের আলোচনায়।"
          },
          {
            "en": "Why should the date matter so much? As-Sa'di answers from her side. If she is divorced during menstruation, that menstruation is not counted, and her waiting grows longer because of it. If the couple have been intimate in that purity, she may be pregnant, and it is not clear which waiting she must keep. Ma'arif al-Qur'an says the same: the rule stops her term from being stretched needlessly and causing her hardship, and it keeps divorce from becoming an outlet for anger or revenge. The husband is asked to look at the calendar through her eyes.",
            "bn": "তারিখ নিয়ে এত কথা কেন? সা'দী উত্তর দেন স্ত্রীর দিক থেকে। মাসিকের সময় তালাক দিলে সেই মাসিক গোনায় আসে না, ফলে তার অপেক্ষা লম্বা হয়ে যায়। আর যে পবিত্রতার সময়ে সহবাস হয়েছে, তখন তালাক দিলে সে গর্ভবতী হতে পারে, তাই কোন ইদ্দত তাকে পালন করতে হবে তা স্পষ্ট থাকে না। মাআরিফুল কুরআনও একই কথা বলে: এ নিয়মের কারণে তার ইদ্দত অকারণে লম্বা হয় না, তাকে কষ্টে পড়তে হয় না, আর তালাকও রাগ মেটানো বা প্রতিশোধ নেওয়ার উপায় হয়ে ওঠে না। স্বামীকে বলা হচ্ছে, দিনপঞ্জিটা একবার স্ত্রীর চোখ দিয়ে দেখো।"
          },
          {
            "en": "The jurists differ over what follows when this is ignored. Al-Baghawi holds that a divorce given on purpose during menstruation is a sin and still counts, while al-Qurtubi also records from Sa'id ibn al-Musayyib that it does not take effect. On three divorces given together, al-Baghawi reports that ash-Shafi'i and Ahmad do not call it an innovation, and that Malik and the jurists of opinion do. This page settles neither question. Anyone living through such a case needs a qualified scholar who can hear all of it, not an article.",
            "bn": "এ নিয়ম না মানলে কী হবে, তা নিয়ে ফকীহদের মধ্যে মতভেদ আছে। বাগাভীর মতে মাসিকের সময় ইচ্ছা করে তালাক দেওয়া গুনাহ, তবে তালাক পড়ে যায়। আর কুরতুবী সাঈদ ইবনুল মুসাইয়িব থেকে এ কথাও আনেন যে তা কার্যকর হয় না। একসঙ্গে তিনটি তালাকের ব্যাপারে বাগাভী জানান, শাফিঈ ও আহমাদ একে বিদআত বলেন না, কিন্তু মালিক ও আহলুর রায় ফকীহরা বলেন। এ দুই প্রশ্নের কোনোটির ফয়সালা এই লেখা দিচ্ছে না। কেউ বাস্তবে এমন অবস্থায় পড়লে তার দরকার একজন যোগ্য আলেম, যিনি পুরো ঘটনা শুনবেন। কোনো প্রবন্ধ সে কাজ করতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Keep an Honest Count",
          "bn": "দিন গোনায় সততা"
        },
        "p": [
          {
            "en": "Wa-ahsu l-'iddah: and keep count of the waiting period. Ibn Kathir says why: know its beginning and its end, so that the waiting is not drawn out for the woman and she is not held back from marrying. Al-Baghawi adds other uses of the count, knowing how much time remains for the husband to take her back, and minding her maintenance and housing. For as-Sa'di it pays what is due to Allah, to the husband, and to whoever may marry her afterwards.",
            "bn": "ওয়া আহসুল ইদ্দাহ: আর ইদ্দত গুনে রাখো। কেন, তা বলেন ইবন কাসীর: এর শুরু আর শেষ জেনে রাখো, যাতে নারীর অপেক্ষা লম্বা না হয়ে যায় আর তার বিয়ের পথ আটকে না থাকে। বাগাভী গোনার আরও উপকার দেখান। স্ত্রীকে ফিরিয়ে নেওয়ার আর কত সময় বাকি, তা জানা যায়, আর তার খরচ ও থাকার ব্যবস্থার দিকেও খেয়াল রাখা যায়। সা'দীর কাছে এ গোনার মধ্য দিয়ে হক আদায় হয়: আল্লাহর হক, স্বামীর হক, আর পরে যিনি তাকে বিয়ে করবেন তাঁর হক।"
          },
          {
            "en": "Who is told to count? Al-Qurtubi records three answers: the husbands, the wives, or the Muslims as a whole. Ibn al-'Arabi, whom he quotes, prefers the husbands, since you divorce, keep count and do not turn them out all run on one pattern, though the wives are included with them. Straight after the count comes wa-ttaqu llaha rabbakum, and fear Allah, your Lord, which as-Sa'di applies to the rights of the divorced wives. A date can be bent in front of people. It cannot be bent before Him.",
            "bn": "গুনবে কে? কুরতুবী তিনটি উত্তর আনেন: স্বামীরা, স্ত্রীরা, অথবা সব মুসলমান। তাঁর উদ্ধৃতিতে ইবনুল আরাবী স্বামীদের পক্ষে মত দেন, কারণ তালাক দাও, গুনে রাখো, বের করে দিয়ো না, সব কথা একই ধারায় তাদেরই বলা হচ্ছে। তবে স্ত্রীরাও এর মধ্যে শামিল। গোনার কথার ঠিক পরেই আসে ওয়াত্তাকুল্লাহা রাব্বাকুম: তোমাদের রব আল্লাহকে ভয় করো। সা'দী একে তালাকপ্রাপ্তা স্ত্রীদের হকের সঙ্গে মিলিয়ে পড়েন। মানুষের সামনে তারিখ এদিক-ওদিক করা যায়, আল্লাহর সামনে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verse Says Their Houses",
          "bn": "আয়াত বলছে, তাদের ঘর"
        },
        "p": [
          {
            "en": "La tukhrijuhunna min buyutihinna: do not turn them out of their houses. Al-Qurtubi explains their as a word of residence and not of ownership, as with your houses in 33:33 and 33:34. At-Tabari says these are the homes where the husbands had lodged them before the divorce, and that they stay until the term is over. Ma'arif al-Qur'an adds that letting her live there is no favour to her. It is one of a wife's basic rights, and it does not end with the divorce but runs until the waiting is complete.",
            "bn": "লা তুখরিজূহুন্না মিম বুয়ূতিহিন্না: তাদের ঘর থেকে তাদের বের করে দিয়ো না। কুরতুবী বলেন, 'তাদের ঘর' কথাটা বসবাসের অর্থে, মালিকানার অর্থে নয়, যেমন ৩৩:৩৩ ও ৩৩:৩৪ আয়াতে 'তোমাদের ঘর'। তাবারীর ব্যাখ্যায় এ হলো সেই ঘর, যেখানে তালাকের আগে স্বামী তাদের রেখেছিল। ইদ্দত শেষ না হওয়া পর্যন্ত তারা সেখানেই থাকবে। মাআরিফুল কুরআন যোগ করে, তাকে সেখানে থাকতে দেওয়া কোনো দয়া নয়। এ স্ত্রীর মৌলিক হকের একটি। তালাকেই এ হক ফুরিয়ে যায় না, ইদ্দত পূর্ণ হওয়া পর্যন্ত চলে।"
          },
          {
            "en": "Then the clause turns to her: wa-la yakhrujna, nor should they leave. Al-Qurtubi makes an exception for evident necessity, and al-Baghawi gives examples: if she fears that the house will collapse or flood, she may move to another. On leaving with the husband's consent, the early voices in at-Tabari differ. Ad-Dahhak says she does not go out except with his permission. 'Ata' says that if he allows her to spend the term with her own family, he shares with her in the sin.",
            "bn": "এরপর কথা ফেরে স্ত্রীর দিকে: ওয়া লা ইয়াখরুজনা, তারাও যেন বেরিয়ে না যায়। স্পষ্ট প্রয়োজনের ক্ষেত্রে কুরতুবী ছাড়ের কথা বলেন। বাগাভী উদাহরণ দেন: ঘর ধসে পড়ার বা পানিতে ডুবে যাওয়ার ভয় থাকলে সে অন্য ঘরে চলে যেতে পারে। স্বামীর সম্মতি নিয়ে বেরোনোর ব্যাপারে তাবারীর আনা প্রাচীন মতগুলো এক নয়। দাহহাক বলেন, স্বামীর অনুমতি ছাড়া সে বের হবে না। আতা বলেন, স্বামী যদি তাকে বাপের বাড়িতে ইদ্দত কাটানোর অনুমতি দেয়, তবে সেও ওই গুনাহে তার শরিক।"
          }
        ]
      },
      {
        "h": {
          "en": "An Aunt Among Her Palms",
          "bn": "খেজুরবাগানে এক খালা"
        },
        "p": [
          {
            "en": "Beside this clause al-Qurtubi sets a hadith from Sahih Muslim (1483). Jabir ibn 'Abdullah (RA) said: \"My maternal aunt was divorced, and she wanted to cut the fruit of her palms. A man rebuked her for going out, so she came to the Prophet ﷺ, and he said: Yes, cut the fruit of your palms, for perhaps you will give charity or do some good.\" (our translation) She had property, work and a question, and she carried the question to him herself. His answer looked ahead to the good that her harvest might do.",
            "bn": "এ কথার পাশে কুরতুবী সহীহ মুসলিমের (১৪৮৩) একটি হাদীস রাখেন। জাবির ইবন আবদুল্লাহ (রাঃ) বলেন: \"আমার খালাকে তালাক দেওয়া হলো। তিনি নিজের খেজুর গাছের ফল কাটতে চাইলেন। বাইরে বেরোনোয় এক লোক তাঁকে ধমক দিল। তিনি নবী ﷺ-এর কাছে এলেন। নবী ﷺ বললেন: হ্যাঁ, তোমার গাছের ফল কাটো, হয়তো তুমি সদকা করবে কিংবা কোনো ভালো কাজ করবে।\" (আমাদের অনুবাদ) তাঁর সম্পদ ছিল, কাজ ছিল, একটি প্রশ্নও ছিল, আর সে প্রশ্ন নিয়ে তিনি নিজেই নবী ﷺ-এর কাছে গেলেন। উত্তরে নবী ﷺ-এর নজর ছিল সেই ফসল থেকে যে ভালোটুকু হতে পারে তার দিকে।"
          },
          {
            "en": "The jurists draw the line in different places, as al-Qurtubi reports. Malik, ash-Shafi'i, Ibn Hanbal and al-Layth take the hadith as proof that a woman in her waiting period goes out by day for her needs and keeps to her home at night. Ash-Shafi'i limits this to the woman finally divorced. Abu Hanifah allows it to the widow and not to the divorced woman, and al-Qurtubi thinks the hadith answers him. What this means for a job, a journey or a class today is a question for a scholar.",
            "bn": "কুরতুবী জানান, ফকীহরা সীমাটা টানেন ভিন্ন ভিন্ন জায়গায়। মালিক, শাফিঈ, ইবন হাম্বল ও লাইস এ হাদীসকে দলিল ধরে বলেন, ইদ্দতে থাকা নারী প্রয়োজনে দিনে বের হতে পারেন, রাতে থাকবেন নিজের ঘরে। শাফিঈ এ সুযোগ রাখেন শুধু সেই নারীর জন্য, যার তালাক চূড়ান্ত হয়ে গেছে। আবু হানিফার মতে এ অনুমতি বিধবার, তালাকপ্রাপ্তার নয়। কুরতুবী মনে করেন, হাদীসটিই তাঁর কথার জবাব। আজকের চাকরি, সফর বা ক্লাসের বেলায় এর মানে কী দাঁড়ায়, সে প্রশ্ন আলেমের কাছে নিয়ে যাওয়ার।"
          }
        ]
      },
      {
        "h": {
          "en": "An Exception Kept Narrow",
          "bn": "ব্যতিক্রমের দরজা সরু"
        },
        "p": [
          {
            "en": "Illa an ya'tina bi-fahishatin mubayyinah: unless they commit a clear immorality. At-Tabari lists the early readings: unlawful relations, abusive speech towards the husband's family, any disobedience to Allah, nushuz towards the husband (Qatadah), or leaving the house itself (Ibn 'Umar and as-Suddi). He prefers the widest, any ugly act that oversteps its bound. Ibn al-'Arabi, in al-Qurtubi, objects that sins such as backbiting do not permit putting her out, and he accepts the reading of leaving without right. As-Sa'di looks for words or acts that harm the household if she stays.",
            "bn": "ইল্লা আন ইয়া'তীনা বিফাহিশাতিম মুবাইয়্যিনাহ: তবে তারা স্পষ্ট অশ্লীল কাজ করলে ভিন্ন কথা। তাবারী প্রাচীন মতগুলো সাজিয়ে দেন: অবৈধ সম্পর্ক, স্বামীর পরিবারের সঙ্গে কটু ভাষা, আল্লাহর যেকোনো নাফরমানি, স্বামীর প্রতি নুশূয (কাতাদা), অথবা ঘর ছেড়ে বেরিয়ে যাওয়াটাই (ইবন উমর ও সুদ্দী)। তিনি নিজে নেন সবচেয়ে ব্যাপক অর্থ: সীমা ছাড়ানো যেকোনো মন্দ কাজ। কুরতুবীর উদ্ধৃতিতে ইবনুল আরাবী আপত্তি তোলেন, গীবতের মতো গুনাহের কারণে তাকে বের করা বৈধ হয় না। তিনি মেনে নেন অন্যায়ভাবে বেরিয়ে যাওয়ার অর্থটি। সা'দী দেখেন এমন কথা বা কাজ, যার কারণে সে থাকলে ঘরের লোকের ক্ষতি হয়।"
          },
          {
            "en": "The word mubayyinah, clear, narrows the matter. At-Tabari explains it as an act that is plainly immoral to whoever saw it or came to know of it. Suspicion does not fit that description, and neither does rumour. The commentaries read here do not cite 24:4 at this point; as our own comparison, it demands four witnesses from anyone who accuses a chaste woman. So the clause gives nobody a licence to accuse a wife, or to put her out on his own word. Where such a claim is made, it belongs with people qualified to judge it, and her name is to be guarded.",
            "bn": "মুবাইয়্যিনাহ, মানে স্পষ্ট, শব্দটি বিষয়টাকে সরু করে আনে। তাবারীর ব্যাখ্যায় কাজটি এমন, যে দেখেছে বা জেনেছে তার কাছে এর অশ্লীলতা পরিষ্কার। সন্দেহ এ বর্ণনায় পড়ে না, কানাঘুষাও না। এখানে পড়া তাফসীরগুলোর কোনোটি এ জায়গায় ২৪:৪ আয়াত আনে না, তবে আমাদের নিজেদের তুলনা হিসেবে আয়াতটি পাশে রাখা যায়: সতী নারীর বিরুদ্ধে যে অভিযোগ তোলে, তার কাছে সেখানে চারজন সাক্ষী চাওয়া হয়েছে। তাই এ কথা কাউকে স্ত্রীর নামে অভিযোগ তোলার অনুমতি দেয় না, শুধু নিজের মুখের কথায় তাকে ঘর থেকে বের করার অনুমতিও দেয় না। এমন দাবি উঠলে তার বিচার করবেন যোগ্য লোকেরা, আর তার সম্মান রক্ষা করতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "The One He Really Wrongs",
          "bn": "জুলুম ফেরে নিজের দিকেই"
        },
        "p": [
          {
            "en": "Wa-tilka hududu llah: and those are the limits of Allah. At-Tabari gathers what the words cover here: divorcing for the waiting period, counting it, fearing Allah, and not putting the divorced wife out unless there is a clear immorality. Then comes the cost: whoever oversteps the limits of Allah has wronged himself. At-Tabari says he has earned himself a burden of sin. As-Sa'di says he has cheated himself of his share in keeping limits that are the good of this world and the next.",
            "bn": "ওয়া তিলকা হুদূদুল্লাহ: এগুলো আল্লাহর সীমা। এর ভেতরে কী কী পড়ে, তাবারী তা এক জায়গায় আনেন: ইদ্দতের দিকে খেয়াল রেখে তালাক, ইদ্দত গোনা, আল্লাহকে ভয় করা, আর স্পষ্ট অশ্লীল কাজ ছাড়া তালাকপ্রাপ্তা স্ত্রীকে ঘর থেকে বের না করা। তারপর আসে পরিণাম: যে আল্লাহর সীমা ডিঙায়, সে নিজের উপরই জুলুম করে। তাবারী বলেন, সে নিজের জন্য গুনাহের বোঝা কামিয়েছে। সা'দী বলেন, এসব সীমা মানার মধ্যে দুনিয়া ও আখিরাতের কল্যাণ, আর সে নিজেই নিজেকে তার ভাগ থেকে ঠকিয়েছে।"
          },
          {
            "en": "When a wife is put out, it is she who is left standing outside, yet the verse tells the man to look at what he has done to himself. Her hurt is not passed over. Ma'arif al-Qur'an says that a husband who divorces in order to harm his wife is answerable twice, for breaking Allah's limits and for his cruelty to her. It adds that whoever ignores these rules often pays in this world too, in bitter regret, above all when there are children.",
            "bn": "ঘর থেকে বের করে দিলে বাইরে দাঁড়িয়ে থাকে স্ত্রী, অথচ আয়াত স্বামীকে বলছে নিজের কী ক্ষতি করলে সেটা দেখো। স্ত্রীর কষ্টও এখানে চাপা পড়ে না। মাআরিফুল কুরআন বলে, যে স্বামী স্ত্রীকে কষ্ট দেওয়ার জন্য তালাক দেয়, তার জবাবদিহি দুই দিক থেকে: আল্লাহর সীমা ভাঙার জন্য, আর স্ত্রীর উপর নিষ্ঠুরতার জন্য। আরও বলে, এসব নিয়ম যে মানে না, দুনিয়াতেও তাকে প্রায়ই দাম দিতে হয় তীব্র অনুশোচনায়, বিশেষ করে সন্তান থাকলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Room Left for a Perhaps",
          "bn": "একটি 'হয়তো'র জন্য জায়গা"
        },
        "p": [
          {
            "en": "La tadri la'alla llaha yuhdithu ba'da dhalika amra: you do not know; perhaps Allah will bring about something new after that. The Muyassar hears it said to the man who divorced. Al-Qurtubi describes the new thing: Allah turns his heart from disliking her to loving her, and from resolve to regret, and he takes her back. Ibn Kathir reports that meaning, the return, from ash-Sha'bi, 'Ata', Qatadah and ad-Dahhak. As-Sa'di adds that the cause of the divorce may itself pass away during the waiting.",
            "bn": "লা তাদরী লাআল্লাল্লাহা ইউহদিসু বা'দা যালিকা আমরা: তুমি জানো না, হয়তো এরপর আল্লাহ নতুন কিছু ঘটাবেন। মুয়াসসারের মতে কথাটা বলা হচ্ছে তালাকদাতা স্বামীকে। নতুন কিছুটা কী, কুরতুবী তার ছবি আঁকেন: আল্লাহ তার মন অপছন্দ থেকে ভালোবাসার দিকে, তালাকের সংকল্প থেকে অনুতাপের দিকে ঘুরিয়ে দেন, আর সে স্ত্রীকে ফিরিয়ে নেয়। ইবন কাসীর শা'বী, আতা, কাতাদা ও দাহহাক থেকে এ অর্থই আনেন: ফিরিয়ে নেওয়া। সা'দী যোগ করেন, যে কারণে তালাক হয়েছিল, ইদ্দতের মধ্যে সে কারণটাই হয়তো দূর হয়ে যাবে।"
          },
          {
            "en": "So the house and the calendar both serve this perhaps. Ibn Kathir says she is kept in the husband's home during the term so that he may come to regret, and Allah may place the wish to return in his heart, which is then easier to act on. Fatimah bint Qays (RA) argued from these very words, as at-Tabari and al-Qurtubi relay: what new thing could come about after three divorces? The jurists' answers about housing after a final divorce are told at 65:6.",
            "bn": "ঘর আর দিন গোনা, দুটোই তাহলে এই 'হয়তো'র জন্য। ইবন কাসীর বলেন, ইদ্দতের সময় তাকে স্বামীর ঘরে রাখা হয় যাতে স্বামীর মনে অনুতাপ আসে, আল্লাহ তার অন্তরে ফিরিয়ে নেওয়ার ইচ্ছা জাগান, আর কাজটা তখন সহজ হয়। ফাতিমা বিনতে কায়স (রাঃ) ঠিক এ কথা থেকেই যুক্তি দিয়েছিলেন, তাবারী ও কুরতুবী তা আনেন: তিনটি তালাকের পর নতুন আর কী ঘটবে? চূড়ান্ত তালাকের পর থাকার জায়গা নিয়ে ফকীহদের উত্তর আছে ৬৫:৬ আয়াতের আলোচনায়।"
          },
          {
            "en": "One thing has to be said plainly. This verse sets limits on the one who divorces. It is no tool for trapping a wife, shaming her or driving her out, and it licenses nothing against any woman. The perhaps is not a threat held over her either: 2:228 ties taking her back to wanting reconciliation. It asks the man to leave room for what Allah may do, and to carry even an ending with taqwa. Whoever is in this situation should take the whole of it to a qualified scholar.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। এ আয়াত সীমা টানে তার জন্য, যে তালাক দেয়। স্ত্রীকে আটকে রাখা, অপমান করা বা তাড়িয়ে দেওয়ার হাতিয়ার এটি নয়, কোনো নারীর বিরুদ্ধে কিছু করার অনুমতিও এতে নেই। 'হয়তো' কথাটাও তার মাথার উপর ঝোলানো হুমকি নয়, কারণ ২:২২৮ আয়াত ফিরিয়ে নেওয়াকে বেঁধে দিয়েছে মিটমাটের ইচ্ছার সঙ্গে। আয়াত স্বামীকে বলছে, আল্লাহ যা ঘটাতে পারেন তার জন্য জায়গা রাখো, আর বিদায়টুকুও তাকওয়ার সঙ্গে পার করো। কেউ এ অবস্থায় থাকলে পুরো বিষয়টা নিয়ে একজন যোগ্য আলেমের কাছে যাবেন।"
          }
        ]
      }
    ]
  },
  "65:2-3": {
    "sections": [
      {
        "h": {
          "en": "Relief Inside a Rulebook",
          "bn": "বিধানের ভেতরে মুক্তির কথা"
        },
        "p": [
          {
            "en": "The verse many Muslims recite in hard times does not stand in a chapter on trust. It stands inside divorce law. 65:1 and 65:2 set the waiting period, forbid turning the woman out of her home, and, as the term nears its end, offer two paths: keep her on fair terms or part on fair terms, before two just witnesses. Ibn Kathir applies the witnessing to the taking back; al-Qurtubi records that jurists differ on whether it is required or recommended. The question here is why the promise stands among them.",
            "bn": "বিপদের দিনে যে আয়াত বারবার পড়া হয়, তার জায়গা তাওয়াক্কুলের কোনো অধ্যায়ে নয়, তালাকের বিধানের মাঝখানে। ৬৫:১ ও ৬৫:২ আয়াত ইদ্দতের হিসাব বেঁধে দেয়, স্ত্রীকে ঘর থেকে বের করে দিতে নিষেধ করে। তারপর মেয়াদ ফুরিয়ে আসার মুখে দুটি পথ খোলা রাখে: ভালোভাবে রেখে দেওয়া, নয়তো ভালোভাবে বিদায় দেওয়া, আর তাতে দুজন ন্যায়পরায়ণ সাক্ষী রাখা। ইবন কাসীর সাক্ষ্যের হুকুমকে স্ত্রীকে ফিরিয়ে নেওয়ার সঙ্গে যুক্ত করেন। কুরতুবী জানান, এটা ওয়াজিব না মুস্তাহাব, তা নিয়ে ফকীহদের মতভেদ আছে। এখানে প্রশ্নটা অন্য: প্রতিশ্রুতিটা এই বিধানগুলোর মাঝে কেন?"
          },
          {
            "en": "Then comes dhalikum yu'azu bihi: this is an admonition for whoever believes in Allah and the Last Day. Because divorce can throw a person into narrowness, distress and grief, as-Sa'di says, Allah commanded taqwa, and promised relief and a way out to whoever fears Him, in divorce and elsewhere. Ma'arif al-Qur'an notes that the surah keeps alternating rulings with the merits of taqwa, a style it says only seems disjointed.",
            "bn": "তারপর আসে যালিকুম ইউআযু বিহী: যে আল্লাহ ও আখিরাতের দিনে ঈমান রাখে, তার জন্য এ উপদেশ। সা'দী বলেন, তালাক মানুষকে সংকীর্ণতা, কষ্ট আর দুশ্চিন্তায় ফেলে দিতে পারে। তাই আল্লাহ তাকওয়ার আদেশ দিলেন, আর কথা দিলেন: তালাকে হোক বা অন্য কিছুতে, যে তাঁকে ভয় করে তার জন্য তিনি স্বস্তি আর বের হওয়ার পথ করে দেবেন। মাআরিফুল কুরআন লক্ষ করে, সূরাটি বারবার বিধানের ফাঁকে ফাঁকে তাকওয়ার ফজিলত গেঁথে দেয়। তার মতে এ ধরন দেখতে বিচ্ছিন্ন মনে হয়, আসলে তা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Kind of Exit?",
          "bn": "কিসের থেকে বেরোনোর পথ?"
        },
        "p": [
          {
            "en": "Wa man yattaqi Allaha yaj'al lahu makhraja: whoever fears Allah, He will make for him a way out. At-Tabari glosses the condition as doing what Allah commanded and avoiding what He forbade, and Ibn Kathir and the Muyassar say the same. A way out from what? Ibn Abbas, in Ali ibn Abi Talha's transmission, says rescue from every distress in this world and the next. Al-Rabi' ibn Khuthaym says from everything that has become narrow for people, and Abu al-'Aliya, in al-Qurtubi and al-Baghawi, from every hardship.",
            "bn": "ওয়া মাই ইয়াত্তাকিল্লাহা ইয়াজআল লাহূ মাখরাজা: যে আল্লাহকে ভয় করে, তিনি তার জন্য বের হওয়ার পথ করে দেন। তাবারীর ব্যাখ্যায় শর্তটা হলো আল্লাহর আদেশ মেনে চলা আর তাঁর নিষেধ থেকে দূরে থাকা। ইবন কাসীর ও মুয়াসসারও একই কথা বলেন। কিন্তু পথটা কিসের থেকে? আলী ইবন আবী তালহার বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, দুনিয়া ও আখিরাতের প্রতিটি বিপদ থেকে নাজাত। রাবী' ইবন খুসাইম বলেন, মানুষের জন্য যা কিছু সংকীর্ণ হয়ে আসে তার সবকিছু থেকে। কুরতুবী ও বাগাভীর বর্ণনায় আবুল আলিয়া বলেন, প্রতিটি কঠিন অবস্থা থেকে।"
          },
          {
            "en": "Other authorities name a narrower object. Qatada, in at-Tabari's chains, says from doubtful matters and from the distress at death. Al-Hasan says from what Allah has forbidden. Al-Qurtubi adds more: Ali ibn Salih's gloss, that Allah makes him content with what He provides; and al-Kalbi's, that whoever is patient under calamity is brought out of the Fire into the Garden. Ma'arif al-Qur'an's own answer is that the promise is general, covering the hardships of this world and the horrors of the next.",
            "bn": "কেউ কেউ লক্ষ্যটা আরও নির্দিষ্ট করে বলেন। তাবারীর সনদে কাতাদা বলেন, সন্দেহজনক বিষয়াদি থেকে আর মৃত্যুর সময়ের কষ্ট থেকে। হাসান বলেন, আল্লাহ যা নিষেধ করেছেন তা থেকে। কুরতুবী আরও ব্যাখ্যা যোগ করেন। আলী ইবন সালিহের মতে, আল্লাহ তাকে নিজের দেওয়া রিযিকেই সন্তুষ্ট করে দেন। কালবীর মতে, বিপদে যে সবর করে, তাকে জাহান্নাম থেকে বের করে জান্নাতে নেওয়া হয়। মাআরিফুল কুরআনের নিজের জবাব হলো, প্রতিশ্রুতিটা ব্যাপক: দুনিয়ার সব কষ্ট আর আখিরাতের সব ভয়াবহতা এর আওতায় পড়ে।"
          },
          {
            "en": "The most inward gloss comes from Ibn Mas'ud and Masruq. For Masruq, in at-Tabari's chain, the way out is that the servant knows Allah gives if He wills and withholds if He wills; Ibn Mas'ud says he knows it comes from Allah, who gives and withholds. Ibn Kathir also reports, through Ibn Abi Hatim, Ibn Mas'ud's saying that the most comprehensive verse in the Qur'an is 16:90, and the verse richest in relief is this verse.",
            "bn": "সবচেয়ে ভেতরের ব্যাখ্যাটা আসে ইবন মাসউদ (রাঃ) ও মাসরূকের কাছ থেকে। তাবারীর সনদে মাসরূক বলেন, বের হওয়ার পথ মানে বান্দা জেনে নেয় যে আল্লাহ চাইলে দেন, চাইলে দেন না। ইবন মাসউদ (রাঃ) বলেন, সে জানে সবকিছু আল্লাহর কাছ থেকে আসে, দেওয়া আর না দেওয়া তাঁরই হাতে। ইবন কাসীর ইবন আবী হাতিমের সূত্রে ইবন মাসউদের (রাঃ) আরেকটি উক্তি আনেন: কুরআনের সবচেয়ে ব্যাপক আয়াত ১৬:৯০, আর সবচেয়ে বেশি স্বস্তির আয়াত এটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Divorce Only, or Every Strait?",
          "bn": "শুধু তালাক, না সব সংকট?"
        },
        "p": [
          {
            "en": "Ikrima says whoever divorces as Allah commanded, Allah makes a way out for him, and Ibn Kathir reports the same from Ibn Abbas and ad-Dahhak. Al-Qurtubi names Ibn Abbas, ash-Sha'bi and ad-Dahhak as holding that it concerns divorce specifically: the way out is the chance to take her back within the waiting period, or to be one of her suitors after it. At-Tabari agrees: the man who divorced as Allah urged and let the term run out, then longed for her, can still propose again.",
            "bn": "ইকরিমা বলেন, যে আল্লাহর আদেশমতো তালাক দেয়, আল্লাহ তার জন্য পথ বের করে দেন। ইবন কাসীর জানান, ইবন আব্বাস (রাঃ) ও দাহহাক থেকেও একই কথা বর্ণিত। কুরতুবী ইবন আব্বাস (রাঃ), শা'বী ও দাহহাকের নাম নিয়ে বলেন, তাঁদের মতে আয়াতটি বিশেষভাবে তালাক নিয়েই। তখন পথ মানে ইদ্দতের ভেতরে স্ত্রীকে ফিরিয়ে নেওয়ার সুযোগ, কিংবা ইদ্দত শেষে প্রস্তাবদাতাদের একজন হয়ে আবার প্রস্তাব দেওয়ার সুযোগ। তাবারীও তা-ই বলেন: যে আল্লাহর দেখানো পথে তালাক দিয়ে মেয়াদ পার হতে দিল, পরে তার জন্য মন টানল, সে আবার বিয়ের প্রস্তাব দিতে পারে।"
          },
          {
            "en": "Others take the wording at its full width. As-Sa'di grants the verse's setting among rulings on divorce, then states that the lesson lies in the generality of the wording: whoever fears Allah and holds to His pleasure in every state is rewarded in this world and the next, and part of that reward is a way out of every hardship. Ma'arif al-Qur'an records a contextual reading, that the God-fearing spouse is given a compatible partner, then says the primary meaning covers every adversity.",
            "bn": "অন্যরা শব্দগুলোকে তাদের পুরো বিস্তারে নেন। সা'দী মানেন, আয়াতটি তালাকের বিধানের মাঝেই এসেছে। তারপর বলেন, শিক্ষা নেওয়া হয় শব্দের ব্যাপকতা থেকে। যে সব অবস্থায় আল্লাহকে ভয় করে আর তাঁর সন্তুষ্টি আঁকড়ে থাকে, আল্লাহ তাকে দুনিয়া ও আখিরাতে প্রতিদান দেন। সেই প্রতিদানেরই অংশ হলো প্রতিটি কষ্ট থেকে বের হওয়ার পথ। মাআরিফুল কুরআন প্রসঙ্গ ধরে একটি পাঠ উল্লেখ করে: মুত্তাকী স্বামী বা স্ত্রী মানানসই জীবনসঙ্গী পায়। তারপর বলে, আয়াতের মূল অর্থে সব ধরনের বিপদ শামিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Provision Beyond the Count",
          "bn": "হিসাবের বাইরের রিযিক"
        },
        "p": [
          {
            "en": "Wa yarzuqhu min haythu la yahtasib: and He will provide for him from where he does not expect. Ibn Kathir explains it as from a direction that never crosses his mind. At-Tabari says Allah arranges the means of provision for him from where he neither perceives nor knows. Qatada says from where he does not hope or expect. Al-Qurtubi records that Allah blesses him in what He has given, and Ibn Uyayna's gloss: baraka in provision. Ma'arif al-Qur'an widens rizq to every need, of this world or the next.",
            "bn": "ওয়া ইয়ারযুকহু মিন হাইসু লা ইয়াহতাসিব: আর তিনি তাকে রিযিক দেন এমন জায়গা থেকে, যা সে ধারণাও করে না। ইবন কাসীরের ব্যাখ্যা: এমন দিক থেকে, যা কখনো তার মনেও আসেনি। তাবারী বলেন, আল্লাহ তার জন্য রিযিকের উপায় তৈরি করে দেন এমনভাবে যে সে টেরও পায় না, জানেও না। কাতাদা বলেন, যেখান থেকে সে আশাও করে না, প্রত্যাশাও করে না। কুরতুবী উল্লেখ করেন, আল্লাহ তাকে যা দিয়েছেন তাতেই বরকত দেন, আর ইবন উয়াইনার ব্যাখ্যা আনেন: রিযিকে বরকত। মাআরিফুল কুরআন রিযিককে দুনিয়া ও আখিরাতের সব প্রয়োজন পর্যন্ত প্রসারিত করে।"
          },
          {
            "en": "Ibn Kathir quotes from Imam Ahmad's Musnad a narration of Abu Dharr (RA). The Prophet ﷺ began reciting this verse to him until he finished it, then said: Abu Dharr, if all the people took hold of it, it would suffice them. He kept repeating it until Abu Dharr grew drowsy. Ma'arif al-Qur'an cites the report from Ahmad, al-Hakim and others, and says al-Hakim graded its chain sahih. No number is given, since the Musnad could not be checked in a text read here.",
            "bn": "ইবন কাসীর ইমাম আহমাদের মুসনাদ থেকে আবু যার (রাঃ)-এর বর্ণনা আনেন। নবী ﷺ তাঁকে এ আয়াত তিলাওয়াত করে শোনাতে লাগলেন, শেষ করে বললেন: আবু যার, সব মানুষ যদি এটা আঁকড়ে ধরত, তবে এটাই তাদের জন্য যথেষ্ট হতো। তিনি বারবার আয়াতটি পড়তে থাকলেন, শেষে আবু যারের তন্দ্রা এসে গেল। মাআরিফুল কুরআন বর্ণনাটি আহমাদ, হাকিম ও অন্যদের সূত্রে আনে এবং জানায়, হাকিম এর সনদকে সহীহ বলেছেন। মুসনাদের পাঠ খুলে মিলিয়ে দেখা সম্ভব হয়নি, তাই কোনো নম্বর দেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Captive Son Comes Home",
          "bn": "বন্দী ছেলের ঘরে ফেরা"
        },
        "p": [
          {
            "en": "The commentators attach an occasion, in several forms. As-Suddi, in at-Tabari's chain and quoted by Ibn Kathir, introduces it with za'ama, he claimed: Awf ibn Malik al-Ashja'i (RA), a Companion, had a son whom the idolaters captured. The father kept complaining to the Prophet ﷺ of the boy's plight and his own need, and was told to be patient, for Allah would make a way out. Shortly after, the son slipped free, passed a flock belonging to the enemy, drove it home, and the verse came down.",
            "bn": "তাফসীরকারেরা এ আয়াতের সঙ্গে একটি ঘটনা জুড়ে দেন, তবে নানা রূপে। তাবারীর সনদে এবং ইবন কাসীরের উদ্ধৃতিতে সুদ্দী ঘটনাটা শুরু করেন 'যাআমা' শব্দে, অর্থাৎ তাঁর দাবি অনুযায়ী। আওফ ইবন মালিক আশজাঈ (রাঃ) ছিলেন একজন সাহাবী। তাঁর এক ছেলেকে মুশরিকরা বন্দী করে নিয়ে যায়। বাবা বারবার নবী ﷺ-এর কাছে এসে ছেলের দুর্দশা আর নিজের অভাবের কথা জানাতেন। তাঁকে সবর করতে বলা হতো, আল্লাহ পথ বের করে দেবেন। কিছুদিন পরই ছেলে ছাড়া পেয়ে গেল, পথে শত্রুদের একপাল ছাগল-ভেড়া পেয়ে হাঁকিয়ে ঘরে নিয়ে এল। তখন আয়াতটি নাজিল হয়।"
          },
          {
            "en": "A second version, from Muhammad ibn Ishaq, which Ibn Kathir says Ibn Abi Hatim narrated, names the father Malik al-Ashja'i and the captured son Awf. The Prophet ﷺ told the father to send word that the son should say often la hawla wa la quwwata illa billah, there is no might and no power except through Allah. The thong binding him fell away; he rode off on one of their she-camels, drove their grazing herd before him and filled the courtyard with camels. The Prophet ﷺ told the father to do with them as he wished, as with his own wealth.",
            "bn": "দ্বিতীয় রূপটি মুহাম্মাদ ইবন ইসহাকের, আর ইবন কাসীর জানান, এটি ইবন আবী হাতিম বর্ণনা করেছেন। এখানে বাবার নাম মালিক আশজাঈ, আর বন্দী ছেলের নাম আওফ। নবী ﷺ বাবাকে বললেন ছেলের কাছে খবর পাঠাতে, যেন সে বেশি বেশি পড়ে: লা হাওলা ওয়া লা কুওয়াতা ইল্লা বিল্লাহ, আল্লাহ ছাড়া কোনো শক্তি নেই, কোনো ক্ষমতা নেই। যে চামড়ার ফিতায় তাকে বাঁধা হয়েছিল তা খসে পড়ল। সে তাদের একটা উটনীতে চড়ে বসল, চারণের পুরো পাল সামনে হাঁকিয়ে আনল, আর উঠান ভরে গেল উটে। নবী ﷺ বাবাকে বললেন, নিজের সম্পদের মতোই এগুলো দিয়ে যা খুশি করতে।"
          },
          {
            "en": "Details move between tellings. Al-Qurtubi, citing ath-Tha'labi that most commentators link the verse to Awf, gives Jabir's account: the son was named Salim, the Prophet ﷺ said fear Allah and be patient and told husband and wife to say la hawla often, and the son drove home 4000 sheep. Al-Baghawi names the son Malik. Salim ibn Abi al-Ja'd's report in at-Tabari, which Ibn Kathir calls mursal, has only fear Allah and be patient. Ma'arif al-Qur'an traces its narratives to al-Kalbi. None of these tafsirs grades the story, and none cites it from the six hadith collections.",
            "bn": "বর্ণনাভেদে খুঁটিনাটি বদলায়। কুরতুবী সা'লাবীর বরাতে জানান, বেশিরভাগ মুফাসসির আয়াতটিকে আওফের সঙ্গে যুক্ত করেন। তারপর আনেন জাবির (রাঃ)-এর বর্ণনা: ছেলের নাম সালিম; নবী ﷺ বললেন, আল্লাহকে ভয় করো, সবর করো, আর স্বামী-স্ত্রীকে বেশি বেশি লা হাওলা পড়তে বললেন; ছেলে হাঁকিয়ে আনল ৪০০০ ছাগল-ভেড়া। বাগাভী ছেলের নাম বলেন মালিক। তাবারীতে সালিম ইবন আবিল জা'দের বর্ণনা, যাকে ইবন কাসীর মুরসাল বলেছেন, তাতে আছে শুধু: আল্লাহকে ভয় করো, সবর করো। মাআরিফুল কুরআন তার বর্ণনাগুলোর সূত্র দেখায় কালবী পর্যন্ত। এই তাফসীরগুলোর কোনোটিই ঘটনাটির মান নির্ণয় করেনি, ছয়টি হাদীসগ্রন্থের কোনোটি থেকে উদ্ধৃতও করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Reliance Comes to Rest",
          "bn": "ভরসা যেখানে গিয়ে থামে"
        },
        "p": [
          {
            "en": "Wa man yatawakkal 'ala Allahi fa-huwa hasbuh: whoever relies upon Allah, He is sufficient for him. At-Tabari joins the two halves: whoever fears Allah in his affairs and entrusts them to Him, He is his sufficer. As-Sa'di spells out the reliance, in religion and the world alike: leaning on Allah to bring benefit and repel harm. Ibn Mas'ud, in a report at-Tabari carries from Shutayr ibn Shakal and Masruq confirms, called this the greatest verse in the Qur'an for handing one's affairs to Allah, as at-Tabari's editor reads an unclear word.",
            "bn": "ওয়া মাই ইয়াতাওয়াক্কাল আলাল্লাহি ফাহুয়া হাসবুহ: যে আল্লাহর উপর ভরসা করে, তার জন্য তিনিই যথেষ্ট। তাবারী দুই অংশকে জুড়ে দেন: যে নিজের সব ব্যাপারে আল্লাহকে ভয় করে আর সেগুলো তাঁর হাতে সঁপে দেয়, তিনিই তার জন্য যথেষ্ট। সা'দী ভরসাটা খুলে বলেন, দ্বীন ও দুনিয়া দুই ক্ষেত্রেই: উপকার আনতে আর ক্ষতি ঠেকাতে আল্লাহর উপর নির্ভর করা। তাবারী শুতাইর ইবন শাকাল থেকে একটি বর্ণনা আনেন, যা মাসরূক সত্য বলে মেনে নেন: ইবন মাসউদ (রাঃ) বলতেন, সব কিছু আল্লাহর হাতে সঁপে দেওয়ার ব্যাপারে কুরআনের সবচেয়ে বড় আয়াত এটি। শব্দটি অস্পষ্ট, তাবারীর সম্পাদক এভাবেই পড়েছেন।"
          },
          {
            "en": "Sufficient in what sense? Al-Qurtubi gives two answers without choosing. On the first, Allah suffices whoever entrusts his affair to Him for whatever troubles him. On the second, introduced with it was said, the sufficiency is the reward of the Hereafter and not this world, since a person who relies may be struck by calamity, even killed. At-Tabari's chain from Ibn Mas'ud adds a related point: a man is not shown to rely on Allah by having his need met, and the merit of reliance is that his misdeeds are expiated and his reward made great.",
            "bn": "যথেষ্ট, কিন্তু কোন অর্থে? কুরতুবী দুটি জবাব দেন, কোনোটিকে বেছে নেন না। প্রথমটিতে, যে নিজের ব্যাপার আল্লাহর হাতে ছেড়ে দেয়, তার সব দুশ্চিন্তার জন্য আল্লাহই যথেষ্ট। দ্বিতীয়টি তিনি আনেন 'বলা হয়েছে' দিয়ে: এ যথেষ্টতা আখিরাতের প্রতিদানে, দুনিয়ায় নয়, কারণ ভরসাকারীও দুনিয়ায় বিপদে পড়তে পারে, এমনকি নিহতও হতে পারে। তাবারীর সনদে ইবন মাসউদ (রাঃ) আরেকটি কথা যোগ করেন। প্রয়োজন মিটে যাওয়াই কারও ভরসার প্রমাণ নয়; ভরসার ফজিলত হলো, তার গুনাহ মোচন হয় আর প্রতিদান বড় করা হয়।"
          },
          {
            "en": "Ibn Kathir attaches the counsel to the young Ibn Abbas (RA), at-Tirmidhi's hadith 2516, graded hasan sahih. Al-Baghawi, with we have narrated, and Ma'arif al-Qur'an, naming at-Tirmidhi and Ibn Majah, attach the hadith of the birds, treated under 29:60. At-Tirmidhi's wording, hadith 2344, from Umar ibn al-Khattab (RA): \"If you were to rely upon Allah with the required reliance, then He would provide for you just as a bird is provided for, it goes out in the morning empty, and returns full.\" At-Tirmidhi grades it hasan sahih. Ma'arif adds that reliance does not mean abandoning the means Allah has created.",
            "bn": "ইবন কাসীর এখানে কিশোর ইবন আব্বাস (রাঃ)-কে দেওয়া নবী ﷺ-এর উপদেশটি আনেন, যা তিরমিযীর হাদীস ২৫১৬, মান হাসান সহীহ। বাগাভী 'আমরা বর্ণনা করেছি' বলে, আর মাআরিফুল কুরআন তিরমিযী ও ইবন মাজাহর নাম নিয়ে পাখির হাদীসটি এখানে আনে; ২৯:৬০-এর আলোচনায় এর বিস্তারিত আছে। তিরমিযীর ভাষ্য, হাদীস ২৩৪৪, উমর ইবনুল খাত্তাব (রাঃ) থেকে: 'তোমরা যদি আল্লাহর উপর যথাযথভাবে ভরসা করতে, তবে তিনি তোমাদের রিযিক দিতেন যেভাবে পাখিকে রিযিক দেওয়া হয়; সকালে সে খালি পেটে বের হয়, আর ভরা পেটে ফেরে।' তিরমিযী একে হাসান সহীহ বলেছেন। মাআরিফ যোগ করে, ভরসা মানে আল্লাহর সৃষ্ট উপায়-উপকরণ ছেড়ে দেওয়া নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "His Command Reaches Its End",
          "bn": "তাঁর আদেশ লক্ষ্যে পৌঁছায়"
        },
        "p": [
          {
            "en": "Inna Allaha balighu amrih: Allah accomplishes His purpose. Ibn Kathir explains it as carrying out His decrees among His creation as He wills; the Muyassar says nothing escapes Him. The readers differ on the grammar. Al-Baghawi reports that Hafs from Asim and Talha ibn Musarrif read balighu amrihi, a possessive construction, and the others balighun amrahu, with His command as object. Al-Qurtubi adds al-Mufaddal's balighan amrahu and Dawud ibn Abi Hind's balighun amruhu, which al-Farra' glosses as: His command reaches.",
            "bn": "ইন্নাল্লাহা বালিগু আমরিহ: আল্লাহ নিজের কাজ পূর্ণ করেনই। ইবন কাসীরের ব্যাখ্যা: তিনি নিজের ইচ্ছামতো সৃষ্টির মধ্যে তাঁর ফয়সালাগুলো কার্যকর করেন। মুয়াসসার বলে, কোনো কিছুই তাঁর হাত ফসকে যায় না। ব্যাকরণ নিয়ে কারীদের পাঠে ভিন্নতা আছে। বাগাভী জানান, আসিম থেকে হাফস এবং তালহা ইবন মুসাররিফ পড়েছেন 'বালিগু আমরিহী', সম্বন্ধপদ হিসেবে। বাকিরা পড়েছেন 'বালিগুন আমরাহু', যেখানে আমর কর্ম। কুরতুবী যোগ করেন মুফাদ্দালের পাঠ 'বালিগান আমরাহু', আর দাউদ ইবন আবী হিন্দের পাঠ 'বালিগুন আমরুহু', যার অর্থ ফাররা করেন: তাঁর আদেশ পৌঁছে যায়।"
          },
          {
            "en": "At-Tabari says the clause is cut off from the preceding clause, meaning that Allah fulfils His command in every case, whether the servant relies on Him or not. He cites Masruq: whether a man relies or not, except that whoever relies has his misdeeds expiated and his reward made great. Al-Qurtubi records Abdullah ibn Rafi's report: when the reliance clause came down, Companions said they would then let go of what they had and not guard it; then came: Allah accomplishes His purpose, for you and against you.",
            "bn": "তাবারী বলেন, বাক্যটি আগের বাক্য থেকে বিচ্ছিন্ন। এর অর্থ, বান্দা ভরসা করুক বা না করুক, আল্লাহ সব অবস্থায় নিজের আদেশ পূর্ণ করেন। তিনি মাসরূকের কথা আনেন: কেউ ভরসা করুক বা না করুক, তবে যে ভরসা করে তার গুনাহ মোচন হয় আর প্রতিদান বড় হয়। কুরতুবী আবদুল্লাহ ইবন রাফি'র বর্ণনা আনেন। ভরসার আয়াত নাজিল হলে সাহাবীরা বললেন, তাহলে তো ভরসা করে আমরা যা আছে তা ছেড়ে দেব, আগলে রাখব না। তখন নাজিল হলো: আল্লাহ নিজের কাজ পূর্ণ করেনই, তোমাদের পক্ষে এবং তোমাদের বিপক্ষে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Term for Every Strait",
          "bn": "প্রতিটি সংকটের নির্ধারিত মেয়াদ"
        },
        "p": [
          {
            "en": "Qad ja'ala Allahu li-kulli shay'in qadra: Allah has set for everything a measure. At-Tabari keeps it close to the context: Allah has set for everything, divorce and the waiting period among them, a limit, a term and a measure at which it ends. Masruq glosses qadr as a term or an end-point; as-Suddi as the menstrual cycles within the waiting period. Al-Qurtubi and al-Baghawi widen it: for everything, hardship and ease alike, a term at which it ends. Ibn Kathir compares 13:8: everything with Him is by measure.",
            "bn": "কাদ জাআলাল্লাহু লিকুল্লি শাইয়িন কাদরা: আল্লাহ প্রতিটি জিনিসের জন্য একটা পরিমাপ ঠিক করে রেখেছেন। তাবারী একে প্রসঙ্গের কাছাকাছি রাখেন: তালাক, ইদ্দত আর অন্য সবকিছুর জন্য আল্লাহ একটা সীমা, মেয়াদ ও পরিমাপ রেখেছেন, যেখানে গিয়ে তা শেষ হয়। মাসরূক কাদরের অর্থ করেন মেয়াদ বা শেষ সীমা; সুদ্দী বলেন, ইদ্দতের ভেতরের হায়েযের হিসাব। কুরতুবী ও বাগাভী একে প্রসারিত করেন: কষ্ট হোক বা স্বচ্ছলতা, প্রতিটির একটা মেয়াদ আছে, যেখানে তা থামে। ইবন কাসীর তুলনা টানেন ১৩:৮ আয়াতের সঙ্গে: তাঁর কাছে প্রতিটি জিনিস নির্দিষ্ট পরিমাণে।"
          },
          {
            "en": "As-Sa'di reads the last two clauses as an answer to impatience. When the matter is in the care of the Rich, the Strong, the Merciful, he says, it is nearer to the servant than anything, yet wisdom may delay it to its fitting time; so Allah's decree must take effect, but He has set for everything a time and an amount it neither exceeds nor falls short of. Al-Qurtubi also records al-Rabi' ibn Khuthaym: Allah has bound Himself that whoever relies on Him He suffices, and he sets 64:11, 64:17, 3:101 and 2:186 beside this verse as the proof.",
            "bn": "শেষ দুই বাক্যকে সা'দী পড়েন অধৈর্যের জবাব হিসেবে। তিনি বলেন, বিষয়টা যখন ধনী, শক্তিমান, দয়াময় সত্তার জিম্মায়, তখন তা বান্দার সবচেয়ে কাছে। তবু হিকমতের দাবিতে কখনো তা পিছিয়ে যায় উপযুক্ত সময় পর্যন্ত। তাই আল্লাহর ফয়সালা কার্যকর হবেই, কিন্তু প্রতিটি জিনিসের জন্য তিনি একটা সময় ও পরিমাণ রেখেছেন, যার বেশিও হয় না, কমও না। কুরতুবী রাবী' ইবন খুসাইমের কথাও আনেন: আল্লাহ নিজের উপর অবধারিত করেছেন, যে তাঁর উপর ভরসা করে তার জন্য তিনিই যথেষ্ট। প্রমাণ হিসেবে তিনি এ আয়াতের পাশে রাখেন ৬৪:১১, ৬৪:১৭, ৩:১০১ ও ২:১৮৬।"
          },
          {
            "en": "65:4, after the waiting periods, says whoever fears Allah, He will make his matter easy; 65:5 says He will remove his misdeeds and make his reward great, the very words Masruq used of whoever relies; 65:7 promises that Allah will bring ease after hardship. 65:12 then lifts the surah's gaze to seven heavens and Allah's knowledge of every detail. The promise of the way out sits inside all of it: inside the waiting period, the witnesses and the measured term.",
            "bn": "৬৫:৪ আয়াত ইদ্দতের মেয়াদগুলোর পর বলে, যে আল্লাহকে ভয় করে, তিনি তার কাজ সহজ করে দেন। ৬৫:৫ বলে, তিনি তার গুনাহ মোচন করবেন আর প্রতিদান বড় করবেন; ভরসাকারীর বেলায় মাসরূক হুবহু এ শব্দগুলোই বলেছিলেন। ৬৫:৭ কথা দেয়, আল্লাহ কষ্টের পর স্বস্তি দেবেন। তারপর ৬৫:১২ সূরার দৃষ্টি তুলে নেয় সাতটি আসমানের দিকে, আর জানিয়ে দেয়, প্রতিটি খুঁটিনাটি আল্লাহর জ্ঞানে। বের হওয়ার পথের প্রতিশ্রুতি এ সবকিছুর ভেতরেই বসানো: ইদ্দতের ভেতরে, সাক্ষীদের ভেতরে, মাপা মেয়াদের ভেতরে।"
          }
        ]
      }
    ]
  },
  "65:4": {
    "sections": [
      {
        "h": {
          "en": "Women Still Awaiting Their Count",
          "bn": "যাঁদের হিসাব তখনো বাকি"
        },
        "p": [
          {
            "en": "The surah opens on divorce and says: keep count of the waiting period (65:1). For women who menstruate the count was already known, the three quru' of 2:228. But what of a woman whose cycle has ended, or one who is carrying a child? Al-Qurtubi explains the order: once divorce and taking back had been made clear for those who menstruate, this surah taught the waiting period of those who do not see the blood. As-Sa'di says the divorce Allah commands is one timed to the waiting period, so here He sets that period out.",
            "bn": "সূরাটি শুরু হয় তালাক দিয়ে, আর বলে: ইদ্দতের হিসাব রাখো (৬৫:১)। যাঁদের হায়েয হয়, তাঁদের হিসাব আগেই জানা ছিল: ২:২২৮ আয়াতের তিনটি কুরূ। কিন্তু যাঁর হায়েয বন্ধ হয়ে গেছে, কিংবা যাঁর গর্ভে একটি সন্তান, তাঁর কী হবে? কুরতুবী ধারাটা বুঝিয়ে দেন: যাঁদের হায়েয হয় তাঁদের তালাক ও ফিরিয়ে নেওয়ার কথা পরিষ্কার হওয়ার পর এ সূরা শেখাল তাঁদের ইদ্দত, যাঁরা রক্ত দেখেন না। সা'দী বলেন, আল্লাহ যে তালাকের আদেশ দিয়েছেন তা দিতে হয় ইদ্দতের দিকে খেয়াল রেখে, তাই এখানে তিনি সেই ইদ্দতের কথা খুলে বললেন।"
          },
          {
            "en": "The commentators relay that someone asked. At-Tabari and Ibn Kathir carry a report that Ubayy ibn Ka'b (RA) told the Prophet ﷺ some women had not been mentioned, and this verse came down. Al-Baghawi and al-Qurtubi relay from Muqatil that Khallad ibn an-Nu'man (RA) put the question, and al-Qurtubi adds, with it is said, Mu'adh ibn Jabal (RA). None of them grades these reports here, so nothing is built on them. The reflection on 5:101 tells how al-Qurtubi used this verse to show that a question born of need was never forbidden.",
            "bn": "তাফসীরকারেরা জানান, কেউ একজন প্রশ্নটা করেছিলেন। তাবারী ও ইবন কাসীর একটি বর্ণনা আনেন: উবাই ইবন কা'ব (রাঃ) নবী ﷺ-কে জানিয়েছিলেন যে কিছু নারীর কথা এখনো আসেনি, তারপর এ আয়াত নাযিল হয়। বাগাভী ও কুরতুবী মুকাতিলের সূত্রে বলেন, প্রশ্নটা তুলেছিলেন খাল্লাদ ইবন নু'মান (রাঃ)। 'বলা হয়' কথাটি জুড়ে কুরতুবী মুআয ইবন জাবাল (রাঃ)-এর নামও আনেন। এখানে তাঁরা কেউ এসব বর্ণনার মান জানাননি, তাই এগুলোর উপর কিছু দাঁড় করানো হচ্ছে না। প্রয়োজন থেকে জন্ম নেওয়া প্রশ্ন যে কখনো নিষিদ্ধ ছিল না, কুরতুবী তা এ আয়াত দিয়েই দেখান। সে কথা আছে ৫:১০১ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Months in Place of Cycles",
          "bn": "ঋতুর বদলে মাসের হিসাব"
        },
        "p": [
          {
            "en": "Wa-lla'i ya'isna mina l-mahid: those who have given up expecting menstruation. At-Tabari explains them as women whose hope of it has been lifted, so that they no longer expect it. Their waiting period is three months, in place of the three quru', and as-Sa'di gives the reasoning: a month set against each menstruation. He allows that the cycle may have stopped through age or something else, so long as its return is not hoped for. Ma'arif al-Qur'an mentions old age and illness.",
            "bn": "ওয়াল্লাঈ ইয়াইসনা মিনাল মাহীদ: যাঁরা হায়েযের আশা ছেড়ে দিয়েছেন। তাবারী বুঝিয়ে বলেন, এঁদের মন থেকে সে আশা উঠে গেছে, আবার হায়েয হবে বলে তাঁরা আর ভাবেন না। তাঁদের ইদ্দত তিন কুরূর বদলে ৩ মাস। সা'দী এর যুক্তিটা দেখান: প্রতিটি হায়েযের জায়গায় এক মাস। তিনি এও বলেন, হায়েয বন্ধ হতে পারে বয়সের কারণে, আবার অন্য কারণেও, যদি তা ফিরে আসার আশা না থাকে। মাআরিফুল কুরআন বার্ধক্য ও অসুস্থতার কথা উল্লেখ করে।"
          },
          {
            "en": "The same three months, the verse adds, are for those who have not menstruated: the commentators read here name the young whose menstruation has not begun, and as-Sa'di adds grown women who never had a cycle at all. The verse is counting a waiting period after divorce. Nothing in it permits anyone to marry a child, or to harm one, and any real case belongs with a qualified scholar and with the law.",
            "bn": "আয়াত এরপর জানায়, যাঁদের হায়েয হয়নি তাঁদের মেয়াদও ওই ৩ মাস: এখানে পড়া তাফসীরগুলো বলে, এরা সেই অল্পবয়সীরা যাদের হায়েয এখনো শুরু হয়নি, আর সা'দী যোগ করেন সেই প্রাপ্তবয়স্ক নারীদের, যাঁদের কখনোই হায়েয হয়নি। আয়াতটি তালাকের পরের ইদ্দত গুনছে। কোনো শিশুকে বিয়ে করার, কিংবা একটি শিশুরও ক্ষতি করার অনুমতি এতে কারও জন্য নেই। বাস্তবে এমন কিছু সামনে এলে তা যাবে যোগ্য আলেম ও আইনের কাছে।"
          },
          {
            "en": "Between the groups stands a woman whose cycle stops early. Al-Baghawi reports that most scholars have her wait until it returns and she counts by it, or until she reaches the age when it ends and counts by months. From 'Umar (RA) he relates nine months and then three, and al-Qurtubi gives Malik's answer as a year. These are the scholars' rulings, reported as theirs. A woman living with the question should take it, with her own details, to a scholar she trusts.",
            "bn": "এঁদের মাঝামাঝি আছেন আরেকজন: যাঁর হায়েয সময়ের আগেই থেমে গেছে। বাগাভী জানান, বেশির ভাগ আলেমের মতে তিনি অপেক্ষা করবেন হায়েয ফিরে আসা পর্যন্ত, তারপর সেই হিসাবে গুনবেন। না ফিরলে অপেক্ষা করবেন হায়েয বন্ধের বয়স পর্যন্ত, তারপর মাস গুনবেন। উমার (রাঃ) থেকে তিনি বর্ণনা করেন ৯ মাস, তারপর আরও ৩ মাস। কুরতুবী মালিকের মত জানান: এক বছর। এগুলো আলেমদের মত, তাঁদের মত হিসেবেই বলা। যাঁর জীবনে প্রশ্নটা সত্যিই এসেছে, তিনি নিজের অবস্থা খুলে বলে জেনে নেবেন ভরসা করার মতো কোনো আলেমের কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Doubt, and About What?",
          "bn": "সন্দেহ কার, আর কী নিয়ে?"
        },
        "p": [
          {
            "en": "Ini rtabtum: if you are in doubt. Some heard a question about blood. Ibn Kathir names Mujahid, az-Zuhri and Ibn Zayd: she sees blood, and it is unclear whether it is menstruation or another bleeding. In at-Tabari, 'Ikrimah, with Qatadah agreeing, thinks of a woman whose cycle will not settle, coming several times in a month, or once in several months.",
            "bn": "ইনিরতাবতুম: যদি তোমাদের সন্দেহ হয়। কেউ কেউ এখানে রক্তের প্রশ্ন শুনেছেন। ইবন কাসীর নাম নেন মুজাহিদ, যুহরী ও ইবন যায়দের: নারী রক্ত দেখলেন, কিন্তু তা হায়েয না অন্য রক্তক্ষরণ, বোঝা যাচ্ছে না। তাবারীর বর্ণনায় ইকরিমা ভাবেন সেই নারীর কথা, যাঁর হায়েয নিয়মে আসে না। কখনো এক মাসে কয়েকবার, কখনো কয়েক মাসে একবার। কাতাদাও তাঁর সঙ্গে একমত।"
          },
          {
            "en": "Others heard a question about the ruling. Ibn Kathir reports this from Sa'id ibn Jubayr and calls it the more evident meaning. At-Tabari argues for it at length. The verse speaks to men, he says; were the doubt about blood, the women themselves would be the ones in doubt, and the words would have been addressed to them. Besides, to despair is to stop hoping, and nobody hopes and stops hoping at the same moment. So: if you do not know their ruling, it is three months.",
            "bn": "অন্যরা শুনেছেন বিধানের প্রশ্ন। ইবন কাসীর এ মত আনেন সাঈদ ইবন জুবাইর থেকে, আর বলেন, অর্থের দিক থেকে এটাই বেশি স্পষ্ট। তাবারী এর পক্ষে লম্বা যুক্তি দেন। তিনি বলেন, আয়াতের সম্বোধন পুরুষদের প্রতি। সন্দেহটা রক্ত নিয়ে হলে সন্দেহে পড়তেন নারীরা নিজেরাই, কথাটাও বলা হতো তাঁদের। তা ছাড়া নিরাশ হওয়া মানেই তো আশা ফুরিয়ে যাওয়া। একই মুহূর্তে কেউ আশা করে আবার আশা ছেড়েও দেয়, তা হয় না। তাই অর্থ দাঁড়ায়: তাঁদের বিধান যদি তোমাদের জানা না থাকে, তবে তা ৩ মাস।"
          },
          {
            "en": "Al-Qurtubi casts wider. He relays that some took the word as its opposite, if you are certain, and he calls soundest a reading tied to the surah's opening: do not put them out of their homes if you are unsure whether the term has ended. Ma'arif al-Qur'an places the doubt with the women, unsure how to count without a cycle. The readings are left here side by side. Where there is doubt, each has an answer for her: a number, or a roof.",
            "bn": "কুরতুবী আরও দূর পর্যন্ত যান। তিনি জানান, কেউ কেউ শব্দটির উল্টো অর্থ নিয়েছেন: যদি তোমরা নিশ্চিত হও। আর তাঁর কাছে সবচেয়ে সঠিক সেই ব্যাখ্যা, যা কথাটাকে জুড়ে দেয় সূরার শুরুর সঙ্গে: ইদ্দত শেষ হয়েছে কি না সন্দেহ থাকলে তাঁদের ঘর থেকে বের করে দিয়ো না। মাআরিফুল কুরআন সন্দেহটা রাখে নারীদের মনে: হায়েয নেই, তবে গুনবেন কীভাবে? ব্যাখ্যাগুলো এখানে পাশাপাশিই রাখা হলো। সন্দেহ যেখানে আছে, সেখানে প্রতিটি ব্যাখ্যাতেই তাঁর জন্য একটা জবাব আছে: হয় নির্দিষ্ট মেয়াদ, নয়তো মাথার উপর ছাদ।"
          }
        ]
      },
      {
        "h": {
          "en": "Her Waiting Ends at Birth",
          "bn": "সন্তান এলেই অপেক্ষার শেষ"
        },
        "p": [
          {
            "en": "Wa-ulatu l-ahmali ajaluhunna an yada'na hamlahunna: and those who are pregnant, their term is that they deliver what they carry. No number is given now, because her waiting follows the child. As-Sa'di says it ends with all that is in her womb, one or more, and that neither months nor anything else is counted then. Qatadah, in at-Tabari, says that once she has delivered, her waiting period is complete, and that menstruation has no part in her case while she is pregnant.",
            "bn": "ওয়া উলাতুল আহমালি আজালুহুন্না আন ইয়াদা'না হামলাহুন্না: আর যাঁরা গর্ভবতী, তাঁদের মেয়াদ গর্ভের সন্তান প্রসব করা পর্যন্ত। এবার আর কোনো সংখ্যা নেই, কারণ তাঁর অপেক্ষা চলে সন্তানের সঙ্গে সঙ্গে। সা'দী বলেন, গর্ভে যা আছে, একজন হোক বা একাধিক, সবার জন্মে মেয়াদ শেষ হয়। তখন মাস বা অন্য কিছুর হিসাব আর চলে না। তাবারীর বর্ণনায় কাতাদা বলেন, প্রসব হয়ে গেলেই ইদ্দত পূর্ণ, আর গর্ভবতী থাকা অবস্থায় তাঁর ব্যাপারে হায়েযের কোনো ভূমিকাই নেই।"
          },
          {
            "en": "For a pregnant woman who has been divorced, at-Tabari reports the agreement of all the people of knowledge. Ma'arif al-Qur'an adds that the length makes no difference. In the view of most scholars, Ibn Kathir says, the birth ends her term even if it follows the divorce, or the husband's death, by no more than the brief pause in milking a camel. So the same rule may mean long months for one woman and a single day for another.",
            "bn": "তালাকপ্রাপ্তা গর্ভবতীর বেলায় তাবারী সব আলেমের ঐকমত্যের কথা জানান। মাআরিফুল কুরআন যোগ করে, সময় কম না বেশি, তাতে কিছু যায় আসে না। ইবন কাসীর বলেন, অধিকাংশ আলেমের মতে তালাক বা স্বামীর মৃত্যুর পর উটনী দোহনের মাঝে যতটুকু বিরতি পড়ে, ততটুকু সময়ের মধ্যে প্রসব হলেও মেয়াদ শেষ। একই বিধান তাই একজনের জন্য লম্বা কয়েকটা মাস, আরেকজনের জন্য মোটে এক দিন।"
          },
          {
            "en": "The clause names her by what she carries. It does not hand her a date to meet. And 65:6, two verses on, turns to the people around a divorced woman who is pregnant: house her, do her no harm, spend on her until she gives birth. The surah that ends her waiting at the birth also makes others answerable for the months before it.",
            "bn": "আয়াত তাঁর পরিচয় দেয় তিনি যা বহন করছেন তা দিয়ে। কোনো তারিখ তাঁর হাতে ধরিয়ে দেয় না। আর দুই আয়াত পরে ৬৫:৬ ফেরে তালাকপ্রাপ্তা গর্ভবতীর আশপাশের মানুষের দিকে: তাঁকে থাকার জায়গা দাও, কষ্ট দিয়ো না, প্রসব পর্যন্ত তাঁর খরচ চালাও। যে সূরা প্রসবে তাঁর অপেক্ষা শেষ করে, সেই সূরাই তার আগের মাসগুলোর দায় তুলে দেয় অন্যদের কাঁধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Kurayb Is Sent to Ask",
          "bn": "কুরাইব গেলেন উত্তর জানতে"
        },
        "p": [
          {
            "en": "And if the husband has died? 2:234 gives a widow four months and ten days; this verse gives a pregnant woman the birth. Most scholars, early and late, Ibn Kathir says, let the birth decide for the widow too. From 'Ali and Ibn 'Abbas (RA) it is reported that she waits for the later of the two terms. At-Tabari holds the clause general, since Allah did not single out the divorced. The reflection on 2:234 sets out both sides.",
            "bn": "আর যদি স্বামী মারা গিয়ে থাকেন? ২:২৩৪ বিধবার জন্য রেখেছে ৪ মাস ১০ দিন, আর এ আয়াত গর্ভবতীর জন্য রেখেছে প্রসব। ইবন কাসীর বলেন, আগের ও পরের যুগের অধিকাংশ আলেমের মতে বিধবার বেলাতেও প্রসবই শেষ কথা। আলী ও ইবন আব্বাস (রাঃ) থেকে বর্ণিত আছে, দুই মেয়াদের যেটি পরে শেষ হয়, তিনি অপেক্ষা করবেন সেটি পর্যন্ত। তাবারী আয়াতটিকে সবার জন্য ধরেন, কারণ আল্লাহ শুধু তালাকপ্রাপ্তাদের আলাদা করে বলেননি। দুই পক্ষের কথাই আছে ২:২৩৪ আয়াতের আলোচনায়।"
          },
          {
            "en": "Al-Bukhari (4909) lets us hear the question asked. A man came to Ibn 'Abbas, with Abu Hurayrah (RA) sitting by, about a woman who gave birth forty nights after her husband died. Ibn 'Abbas answered, in the Arabic, akhiru l-ajalayn, the later of the two terms. Abu Salamah, who tells the story, recited this verse to him, and Abu Hurayrah sided with Abu Salamah. Ibn 'Abbas did not leave it there. He sent Kurayb to ask Umm Salamah (RA).",
            "bn": "প্রশ্নটা কীভাবে উঠেছিল, বুখারী (৪৯০৯) তা আমাদের শোনান। ইবন আব্বাসের কাছে এক ব্যক্তি এলেন, পাশে বসা আবু হুরায়রা (রাঃ)। প্রশ্ন এক নারীকে নিয়ে, স্বামীর মৃত্যুর ৪০ রাত পর যাঁর সন্তান হয়েছে। ইবন আব্বাস বললেন, আখিরুল আজালাইন, অর্থাৎ দুই মেয়াদের যেটি পরে শেষ হয়। ঘটনাটি বলছেন আবু সালামা। তিনি তখন এ আয়াতটি পড়ে শোনালেন, আর আবু হুরায়রা আবু সালামার পক্ষ নিলেন। ইবন আব্বাস সেখানেই থেমে যাননি। কুরাইবকে পাঠালেন উম্মু সালামা (রাঃ)-এর কাছে জিজ্ঞেস করতে।"
          },
          {
            "en": "Her reply, in the published English: \"The husband of Subai'a al Aslamiya was killed while she was pregnant, and she delivered a baby forty days after his death. Then her hand was asked in marriage and Allah's Messenger (ﷺ) married her (to somebody). Abu As-Sanabil was one of those who asked for her hand in marriage\". Muslim's longer telling (1484), given at 2:234, says he died during the Farewell Pilgrimage. The details differ; the outcome does not: she was free to marry. A question about a mother's term was carried to a woman who knew.",
            "bn": "উম্মু সালামা জানালেন: \"সুবাইআ আল-আসলামিয়ার স্বামী নিহত হন, তখন তিনি গর্ভবতী। স্বামীর মৃত্যুর ৪০ দিন পর তাঁর সন্তান হলো। এরপর তাঁর কাছে বিয়ের প্রস্তাব এল, আর রাসূলুল্লাহ ﷺ (একজনের সঙ্গে) তাঁর বিয়ে দিলেন। যাঁরা তাঁকে বিয়ে করতে চেয়েছিলেন, আবুস সানাবিল তাঁদের একজন।\" মুসলিমের লম্বা বর্ণনাটি (১৪৮৪) আছে ২:২৩৪ আয়াতের আলোচনায়। সেখানে স্বামী মারা যান বিদায় হজের সময়। খুঁটিনাটিতে তফাত আছে, ফলাফলে নেই: তিনি বিয়ে করতে পেরেছিলেন। একজন মায়ের মেয়াদের প্রশ্ন নিয়ে যাওয়া হয়েছিল এমন এক নারীর কাছে, যাঁর জানা ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hard Side Only?",
          "bn": "শুধু কঠিন দিকটাই কেন?"
        },
        "p": [
          {
            "en": "Someone who had sat with Ibn Mas'ud (RA) was asked what he used to say of the pregnant widow. The answer, in al-Bukhari (4532, and again under 4910), was a question of his own: why lay the strict side on her, and not allow her the concession? His ground was the order of revelation. The shorter surah of women, his name for this surah, came down after the longer, al-Baqarah.",
            "bn": "ইবন মাসঊদ (রাঃ)-এর মজলিসে বসা এক ব্যক্তিকে জিজ্ঞেস করা হয়েছিল, গর্ভবতী বিধবার ব্যাপারে তিনি কী বলতেন। বুখারীতে (৪৫৩২, আবার ৪৯১০ নম্বরেও) যে উত্তর এসেছে, তা আসলে ইবন মাসঊদের পাল্টা প্রশ্ন: তাঁর উপর কঠোর দিকটা চাপাবে, অথচ ছাড়ের দিকটা দেবে না কেন? তাঁর যুক্তির ভিত্তি নাযিলের ক্রম। এ সূরাকে তিনি বলতেন নারীদের ছোট সূরা। তাঁর কথায়, এটি নাযিল হয়েছে বড়টির, অর্থাৎ বাকারার, পরে।"
          },
          {
            "en": "At-Tabari's telling shows the steps. Suppose, he asked those with him, that four months and ten days pass and she has not given birth: is she free? They said no. Then would you lay the hard part on her, he said, and not allow her the easy part? His argument rests on fairness: if the birth holds her when it comes late, it should release her when it comes early.",
            "bn": "তিনি কীভাবে সেখানে পৌঁছালেন, তাবারীর বর্ণনায় তা ধাপে ধাপে পাওয়া যায়। সঙ্গীদের তিনি জিজ্ঞেস করলেন, ধরো ৪ মাস ১০ দিন পার হয়ে গেল, কিন্তু সন্তান হলো না, তিনি কি মুক্ত? তাঁরা বললেন, না। তিনি বললেন, তাহলে কঠিনটা তাঁর উপর চাপাবে, আর সহজটা তাঁকে দেবে না? তাঁর যুক্তি দাঁড়িয়ে আছে ইনসাফের উপর: প্রসব দেরিতে হলে যদি তা তাঁকে আটকে রাখে, তবে আগে হলে তা তাঁকে মুক্তও করবে।"
          },
          {
            "en": "Whatever ruling a scholar gives, the question is worth keeping. It asks those with a say over a tired woman to notice when every rule they remember weighs against her. Her term here is tied to an event she does not control, and it ends there. The verse gives nobody a reason to add to it out of suspicion or custom.",
            "bn": "আলেম যে মতই দিন, প্রশ্নটা মনে রাখার মতো। ক্লান্ত এক নারীর ব্যাপারে যাঁদের কথার ওজন আছে, এ প্রশ্ন তাঁদের একবার থামায়: যত নিয়ম মনে পড়ছে, সবই কি তাঁর বিপক্ষে যাচ্ছে? এখানে তাঁর মেয়াদ বাঁধা এমন কিছুর সঙ্গে, যা তাঁর নিজের হাতে নেই, আর সেখানেই তার শেষ। সন্দেহ বা সামাজিক রীতির দোহাই দিয়ে সে মেয়াদ বাড়ানোর কোনো কারণ আয়াতটি কাউকে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ease, in Which Matter?",
          "bn": "সহজ হবে কোন কাজটা?"
        },
        "p": [
          {
            "en": "Wa-man yattaqi llaha yaj'al lahu min amrihi yusra: whoever fears Allah, He will make for him ease in his affair. At-Tabari says what that fear looks like here: keeping away from what Allah forbids, doing what He made a duty, and not going against His permission in divorcing. Then he finds the ease inside the divorce itself. If the man longs for her, returning to her is made easy while she waits, and once the term is over he can still propose.",
            "bn": "ওয়া মাই ইয়াত্তাকিল্লাহা ইয়াজআল লাহু মিন আমরিহী ইউসরা: যে আল্লাহকে ভয় করে, তিনি তার কাজ সহজ করে দেন। এখানে সেই ভয় কেমন, তাবারী তা বলেন: আল্লাহ যা নিষেধ করেছেন তা থেকে দূরে থাকা, যা ফরজ করেছেন তা আদায় করা, আর তালাক দেওয়ার বেলায় তাঁর অনুমতির বাইরে না যাওয়া। সহজটাও তিনি খুঁজে পান তালাকের ভেতরেই। মন যদি স্ত্রীর জন্য কাঁদে, ইদ্দত চলাকালে তাঁর কাছে ফেরা সহজ হয়। মেয়াদ ফুরিয়ে গেলেও আবার বিয়ের প্রস্তাব দেওয়া যায়।"
          },
          {
            "en": "Al-Qurtubi relays two early voices. Ad-Dahhak: whoever divorces according to the Sunnah is given ease in taking her back. Muqatil: whoever avoids disobedience is given ease by being helped to obey. Others open the promise out. Ibn Kathir speaks of an affair made light, relief close by and a quick way out. Al-Baghawi and Ma'arif al-Qur'an have it cover this world and the next, and as-Sa'di says every hard thing is made easy for him.",
            "bn": "কুরতুবী প্রথম যুগের দুজনের কথা আনেন। যাহহাক বলেন, যে সুন্নাহ মেনে তালাক দেয়, স্ত্রীকে ফিরিয়ে নেওয়া তার জন্য সহজ হয়। মুকাতিল বলেন, যে নাফরমানি থেকে বাঁচে, আনুগত্যের তাওফীক দিয়ে তার কাজ সহজ করা হয়। অন্যরা ওয়াদাটাকে আরও বড় করে দেখেন। ইবন কাসীরের কথায়, তার কাজ হালকা হয়, স্বস্তি কাছে আসে, বেরোনোর পথ দ্রুত মেলে। বাগাভী ও মাআরিফুল কুরআনের মতে এতে দুনিয়া ও আখিরাত দুটিই আছে। আর সা'দী বলেন, প্রতিটি কঠিন জিনিস তার জন্য সহজ করে দেওয়া হয়।"
          },
          {
            "en": "65:2 had promised a way out, told in the reflection on 65:2 and 65:3, and 65:7 will promise ease after hardship. Between them stand women counting months and a woman near her time. Read as widely as as-Sa'di reads it, the promise is hers too. None of the commentaries read here makes it a promise of painless labour, and a hard pregnancy is no sign of weak faith. What it promises is ease from Allah, in the form He chooses.",
            "bn": "বেরোনোর পথের ওয়াদা এসেছিল ৬৫:২ আয়াতে, তার কথা আছে ৬৫:২ ও ৬৫:৩ আয়াতের আলোচনায়। আর ৬৫:৭ ওয়াদা করবে কষ্টের পর স্বস্তির। এ দুইয়ের মাঝখানে আছেন মাস গুনতে থাকা নারীরা, আর প্রসবের কাছাকাছি এক মা। সা'দীর মতো ব্যাপক অর্থে পড়লে ওয়াদাটা তাঁরও। তবে এখানে পড়া কোনো তাফসীরই একে ব্যথাহীন প্রসবের ওয়াদা বানায়নি। গর্ভকাল কষ্টের হলে তা দুর্বল ঈমানের লক্ষণও নয়। ওয়াদাটা আল্লাহর কাছ থেকে সহজতার, আর তা কোন রূপে আসবে সে পছন্দ তাঁর।"
          }
        ]
      },
      {
        "h": {
          "en": "Kindness While She Waits",
          "bn": "অপেক্ষার দিনগুলোতে একটু যত্ন"
        },
        "p": [
          {
            "en": "The rulings above are reported from named scholars, and this reflection gives no fatwa. If you are divorced, widowed, pregnant or unsure of your dates, take your own case to a scholar you trust, and your health to a doctor. The count is there so that nobody has to guess, and so that no husband, in-law or neighbour can stretch a woman's waiting by their own feeling.",
            "bn": "ওপরের বিধানগুলো আলেমদের নামসহ তাঁদের মত হিসেবে বলা, এ লেখা কোনো ফতোয়া দিচ্ছে না। আপনি যদি তালাকপ্রাপ্তা, বিধবা বা গর্ভবতী হন, কিংবা তারিখ নিয়ে নিশ্চিত না হন, তবে নিজের অবস্থাটা নিয়ে যান ভরসা করার মতো আলেমের কাছে, আর শরীরের প্রশ্ন নিয়ে ডাক্তারের কাছে। হিসাবটা দেওয়াই হয়েছে যেন কাউকে আন্দাজ করতে না হয়, আর স্বামী, শ্বশুরবাড়ি বা প্রতিবেশী কেউ যেন নিজের মর্জিতে একজন নারীর অপেক্ষা টেনে লম্বা করতে না পারে।"
          },
          {
            "en": "For everyone else there is plenty to do. A pregnant woman whose marriage has ended may be counting the weeks alone. Ask what she needs before she has to ask you: a ride to the clinic, a cooked meal, help with the rent, someone in the next room at night. An older woman divorced after many years is in this verse too, named before anyone else. For someone waiting tonight, you may be part of how the promised ease arrives.",
            "bn": "বাকি সবার করার মতো কাজ অনেক। সংসার ভেঙে যাওয়া কোনো গর্ভবতী মা হয়তো একা একা সপ্তাহ গুনছেন। তিনি চাওয়ার আগেই জিজ্ঞেস করুন কী লাগবে: ক্লিনিকে পৌঁছে দেওয়া, রান্না করা খাবার, বাসাভাড়ায় একটু সাহায্য, রাতে পাশের ঘরে কেউ থাকা। বহু বছরের সংসারের পর তালাক পাওয়া বয়স্ক নারীর কথাও এ আয়াতে আছে, আর আছে সবার আগে। আজ রাতে যিনি অপেক্ষায় আছেন, তাঁর কাছে ওয়াদার সেই সহজটুকু হয়তো পৌঁছাবে আপনার হাত দিয়েই।"
          }
        ]
      }
    ]
  },
  "65:6": {
    "sections": [
      {
        "h": {
          "en": "A Roof Before Anything Else",
          "bn": "সবার আগে মাথার উপর ছাদ"
        },
        "p": [
          {
            "en": "Askinuhunna: lodge them. The verse opens on a command, and the women it means are divorced wives still in their waiting period. At-Tabari glosses it: lodge your divorced wives in the place where you yourselves dwell, from the means you find, until they complete their waiting periods. The Muyassar says the same in plain words: house the divorced women during their 'iddah as you house yourselves, according to your capacity and strength. Before money, wages or a child's milk come up, the verse settles where she will live.",
            "bn": "আসকিনূহুন্না: তাদের থাকতে দাও। আয়াত শুরু হয় একটি আদেশ দিয়ে, আর যাদের কথা বলা হচ্ছে তারা ইদ্দত পালনরত তালাকপ্রাপ্তা স্ত্রী। তাবারী এর ব্যাখ্যা করেন এভাবে: তোমরা নিজেরা যেখানে থাকো, তোমাদের সাধ্যমতো সেখানেই তালাকপ্রাপ্তা স্ত্রীদের থাকতে দাও, যতদিন না তাদের ইদ্দত পূর্ণ হয়। মুয়াসসার একই কথা বলে সাদামাটা ভাষায়: ইদ্দতের সময় তালাকপ্রাপ্তাদের থাকতে দাও নিজেদের থাকার মতোই, তোমাদের সামর্থ্য ও শক্তি অনুযায়ী। টাকাপয়সা, পারিশ্রমিক বা শিশুর দুধের প্রশ্ন ওঠার আগেই আয়াত ঠিক করে দেয়, সে থাকবে কোথায়।"
          },
          {
            "en": "As-Sa'di reads the verse against the surah's opening. Earlier, Allah forbade turning divorced women out of their houses (65:1); here He commands that they be housed, and measures that housing by what is customary: the kind of house in which one like him and one like her would live, by the husband's ease or hardship. Ma'arif al-Qur'an draws the same link, calling this the positive side of the rule against expulsion: the husband lets her live in some part of the residence where he lives, as his means allow.",
            "bn": "সা'দী আয়াতটি পড়েন সূরার শুরুর সঙ্গে মিলিয়ে। আগে আল্লাহ তালাকপ্রাপ্তাদের ঘর থেকে বের করে দিতে নিষেধ করেছেন (৬৫:১)। এখানে তিনি তাদের থাকার ব্যবস্থা করার আদেশ দিচ্ছেন, আর সেই ব্যবস্থার মাপ ঠিক করছেন প্রচলিত রীতি দিয়ে। অর্থাৎ স্বামীর সচ্ছলতা বা অভাব অনুযায়ী এমন ঘর, যেমন ঘরে তার মতো পুরুষ আর ওই নারীর মতো নারী সাধারণত থাকে। মাআরিফুল কুরআনও একই যোগসূত্র টানে। তার ভাষায়, বের না করার বিধানের এটাই ইতিবাচক দিক: স্বামী নিজে যে বাড়িতে থাকে, সামর্থ্য অনুযায়ী তার কোনো অংশে স্ত্রীকে থাকতে দেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Even a Corner of the House",
          "bn": "ঘরের এক কোণ হলেও"
        },
        "p": [
          {
            "en": "Min wujdikum: from your means. At-Tabari carries the gloss from your capacity through separate chains from Ibn 'Abbas, Mujahid and Qatadah, and Ibn Kathir names Ibn 'Abbas and Mujahid among others. Al-Qurtubi adds the language: wujd is wealth and ability. Ibn Kathir then gives Qatadah's practical line, which at-Tabari also carries: if you find only a side of your house, lodge her in it.",
            "bn": "মিন উজদিকুম: তোমাদের সামর্থ্য থেকে। 'তোমাদের সাধ্য অনুযায়ী', এই ব্যাখ্যা তাবারী আলাদা আলাদা সনদে এনেছেন ইবন আব্বাস (রাঃ), মুজাহিদ ও কাতাদা থেকে। ইবন কাসীর আরও কয়েকজনের সঙ্গে ইবন আব্বাস ও মুজাহিদের নাম নেন। কুরতুবী শব্দটির ভাষাগত দিক যোগ করেন। উজদ মানে সম্পদ ও সক্ষমতা। এরপর ইবন কাসীর কাতাদার একটি বাস্তব কথা আনেন, যা তাবারীতেও আছে: ঘরের এক পাশ ছাড়া আর কিছু না পেলে সেখানেই তাকে থাকতে দাও।"
          },
          {
            "en": "Al-Baghawi spells out the measure: a husband of means gives her room in lodging and maintenance, a poor one as far as he is able. For a woman in a revocable waiting period, he turns lodging into costs: if the house is the husband's, he moves out and leaves it to her; if rented, the rent is his; if lent and reclaimed, he must rent her another. Al-Qurtubi reports from Malik, through Ashhab, that the husband leaves and lets her stay, since were he still with her, the verse would not have said lodge them.",
            "bn": "বাগাভী মাপটা খুলে বলেন। সচ্ছল স্বামী থাকার জায়গায় ও খরচে তাকে প্রশস্ততা দেবে, আর গরিব স্বামী দেবে যতটুকু তার সাধ্যে কুলায়। রজঈ তালাকের ইদ্দত পালনকারিণীর বেলায় তিনি থাকার বিষয়টিকে খরচের হিসাবে নামিয়ে আনেন। বাড়ি স্বামীর নিজের হলে ইদ্দতের পুরো সময় তাকে বাড়ি ছেড়ে স্ত্রীর জন্য রেখে যেতে হবে। ভাড়াবাড়ি হলে ভাড়া স্বামীর। ধার করা বাড়ি হলে আর মালিক তা ফেরত নিলে, অন্য একটা বাড়ি ভাড়া করে দিতে হবে। কুরতুবী আশহাবের সূত্রে মালিক থেকে বর্ণনা করেন: স্বামী বেরিয়ে যাবে, স্ত্রীকে রেখে যাবে। কারণ স্বামী তার সঙ্গেই থাকলে আয়াত 'তাদের থাকতে দাও' বলত না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Squeezing Her Out",
          "bn": "চেপে ধরে তাড়ানো নয়"
        },
        "p": [
          {
            "en": "Wa-la tudarruhunna li-tudayyiqu 'alayhinna: do not harm them in order to straiten them. At-Tabari reads it as harm in the lodging itself: when you have ample room, do not seek to cramp her in the place you give her. Mujahid says simply: in the dwelling. As-Suddi, in at-Tabari, names the aim: to cramp their quarters until they leave. As-Sa'di widens the means to word and deed, harm meant to wear her down until she leaves before her waiting period ends, so that you become the ones who turned her out.",
            "bn": "ওয়া লা তুদাররূহুন্না লিতুদাইয়িকূ আলাইহিন্না: তাদের সংকটে ফেলার উদ্দেশ্যে কষ্ট দিয়ো না। তাবারী এখানে থাকার জায়গার কষ্টই বোঝেন। তোমার হাতে প্রশস্ত জায়গা থাকতেও তাকে যে ঘরে রেখেছ, সেটাকে সংকীর্ণ করে তোলার চেষ্টা কোরো না। মুজাহিদ ছোট্ট করে বলেন: থাকার জায়গায়। তাবারীর বর্ণনায় সুদ্দী উদ্দেশ্যটা খুলে বলেন: তাদের ঘর এত সংকীর্ণ করা যাতে তারা বেরিয়ে যায়। সা'দী উপায়ের পরিধি বাড়িয়ে কথা ও কাজ দুটোকেই ধরেন। এমন কষ্ট, যাতে বিরক্ত হয়ে সে ইদ্দত শেষ হওয়ার আগেই বেরিয়ে যায়। তখন আসলে তোমরাই তাকে বের করে দিলে।"
          },
          {
            "en": "Others locate the squeeze elsewhere. Al-Qurtubi gives Muqatil's reading, in maintenance, and notes it is also Abu Hanifah's. Ibn Kathir reports Muqatil ibn Hayyan: he pesters her so that she buys her release with her own wealth, or leaves his house. Abu ad-Duha, in both Ibn Kathir and al-Qurtubi, describes a game played with the calendar: he divorces her and, with two days of her term left, takes her back, and al-Qurtubi adds, then divorces her again. Ma'arif al-Qur'an lists taunts and the cutting of her needs. The readings name different tactics under the one prohibition.",
            "bn": "অন্যরা এই চাপের জায়গা দেখেন অন্যখানে। কুরতুবী মুকাতিলের ব্যাখ্যা আনেন: খরচের ব্যাপারে। তিনি জানান, এটা আবূ হানীফারও মত। ইবন কাসীর মুকাতিল ইবন হাইয়ানের কথা আনেন: স্বামী তাকে এমন জ্বালাতন করবে যাতে সে নিজের সম্পদ দিয়ে মুক্তি কিনে নেয়, অথবা তার ঘর ছেড়ে চলে যায়। ইবন কাসীর ও কুরতুবী দুজনেই আবুদ দুহা থেকে ক্যালেন্ডার নিয়ে এক খেলার কথা বলেন। স্বামী তালাক দেয়, তারপর ইদ্দতের দুদিন বাকি থাকতে ফিরিয়ে নেয়। কুরতুবী যোগ করেন, তারপর আবার তালাক দেয়। মাআরিফুল কুরআন খোঁটা দেওয়া আর প্রয়োজনীয় জিনিস কমিয়ে দেওয়ার কথা বলে। একই নিষেধের নিচে ব্যাখ্যাগুলো ভিন্ন ভিন্ন কৌশলের নাম নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Provision Until the Birth",
          "bn": "প্রসব পর্যন্ত ভরণপোষণ"
        },
        "p": [
          {
            "en": "Wa-in kunna ulati hamlin fa-anfiqu 'alayhinna hatta yada'na hamlahunna: and if they are pregnant, spend on them until they deliver. Al-Qurtubi states that the scholars do not differ over maintenance and lodging for a pregnant divorced woman, whether divorced three times or fewer, until she gives birth, and Ma'arif al-Qur'an likewise reports a consensus. 65:4 has already made delivery the close of a pregnant woman's term. As-Sa'di says whose need it meets: the child in her womb if she is irrevocably divorced, she and the child if the divorce is revocable.",
            "bn": "ওয়া ইন কুন্না উলাতি হামলিন ফাআনফিকূ আলাইহিন্না হাত্তা ইয়াদা'না হামলাহুন্না: তারা গর্ভবতী হলে প্রসব পর্যন্ত তাদের খরচ বহন করো। কুরতুবী বলেন, তালাকপ্রাপ্তা গর্ভবতী নারী, তিনবার তালাক হোক বা তার কম, প্রসব পর্যন্ত খরচ ও থাকার জায়গা পাবে, এ নিয়ে আলেমদের মধ্যে কোনো মতভেদ নেই। মাআরিফুল কুরআনও এ বিষয়ে ঐকমত্যের কথা জানায়। ৬৫:৪ আয়াত আগেই প্রসবকে গর্ভবতীর ইদ্দতের শেষ বলে ঠিক করে দিয়েছে। কার প্রয়োজন মেটানো হচ্ছে, সা'দী তা যোগ করেন। তালাক বায়েন হলে পেটের সন্তানের জন্য, আর রজঈ হলে মা ও সন্তান দুজনের জন্য।"
          },
          {
            "en": "Why name pregnancy at all? Ibn Kathir records two answers. Many scholars, among them Ibn 'Abbas and a group of the early generation, say the clause concerns the irrevocably divorced woman, since a revocably divorced one is owed maintenance pregnant or not. Others say the whole passage concerns revocable divorce, and pregnancy is named because it usually runs long, so that no one thinks support stops at the length of an ordinary waiting period. A further question carries two positions from ash-Shafi'i and others: is the maintenance hers because of the pregnancy, or the unborn child's alone?",
            "bn": "গর্ভের কথা আলাদা করে বলা হলো কেন? ইবন কাসীর দুটি উত্তর লিপিবদ্ধ করেন। ইবন আব্বাস (রাঃ)-সহ অনেক আলেম ও পূর্বসূরিদের একটি দল বলেন, এই অংশ বায়েন তালাকপ্রাপ্তার জন্য। কারণ রজঈ তালাকপ্রাপ্তা গর্ভবতী হোক বা না হোক, খরচ এমনিতেই পায়। অন্যরা বলেন, পুরো প্রসঙ্গটাই রজঈ তালাক নিয়ে। গর্ভের কথা আলাদা এসেছে, কারণ গর্ভকাল সাধারণত লম্বা হয়। কেউ যেন না ভাবে যে খরচ সাধারণ ইদ্দতের মেয়াদ পর্যন্তই। এরপর তিনি আরেকটি প্রশ্ন তোলেন, যাতে শাফেঈ ও অন্যদের থেকে দুটি মত বর্ণিত আছে: খরচটা কি গর্ভের কারণে মায়ের প্রাপ্য, নাকি শুধু গর্ভের সন্তানের?"
          }
        ]
      },
      {
        "h": {
          "en": "Three Answers from Jurists",
          "bn": "ফকীহদের তিন উত্তর"
        },
        "p": [
          {
            "en": "The sharpest question concerns the irrevocably divorced woman who is not pregnant. Al-Qurtubi sets out three positions on the woman divorced three times. Malik and ash-Shafi'i: she has lodging and no maintenance. Abu Hanifah and his companions: lodging and maintenance. Ahmad, Ishaq and Abu Thawr: neither, on the hadith of Fatimah bint Qays. Al-Baghawi records that some held maintenance due in every case, a view reported from Ibn Mas'ud and held by Ibrahim an-Nakha'i and ath-Thawri.",
            "bn": "সবচেয়ে কঠিন প্রশ্ন সেই নারীকে নিয়ে, যাকে বায়েন তালাক দেওয়া হয়েছে কিন্তু সে গর্ভবতী নয়। তিন তালাকপ্রাপ্তা নারী সম্পর্কে কুরতুবী তিনটি মত তুলে ধরেন। মালিক ও শাফেঈর মতে সে থাকার জায়গা পাবে, খরচ পাবে না। আবূ হানীফা ও তাঁর সঙ্গীদের মতে থাকার জায়গা ও খরচ দুটোই পাবে। আহমাদ, ইসহাক ও আবূ সাওরের মতে কোনোটাই পাবে না, আর তাঁদের ভিত্তি ফাতিমা বিনতে কায়স (রাঃ)-এর হাদীস। বাগাভী জানান, কেউ কেউ সব অবস্থায় খরচ প্রাপ্য বলেছেন। এ মত ইবন মাসঊদ (রাঃ) থেকে বর্ণিত, আর ইবরাহীম নাখঈ ও সাওরী এ মত পোষণ করতেন।"
          },
          {
            "en": "Each side argues from this verse. Al-Qurtubi quotes Ibn al-'Arabi: Allah left lodging unrestricted for every divorced woman, then tied maintenance to pregnancy, which shows that the irrevocably divorced woman has no maintenance. He gives Abu Hanifah's case from the same verse: do not harm them, and withholding maintenance is among the greatest of harms. He also reports Qatadah and Ibn Abi Layla holding that lodging belongs only to the revocably divorced, since lodge them returns to the surah's opening, with its promise that Allah may bring about a new matter.",
            "bn": "প্রত্যেক পক্ষ যুক্তি টানে এই আয়াত থেকেই। কুরতুবী ইবনুল আরাবীর কথা উদ্ধৃত করেন: আল্লাহ থাকার জায়গার কথা বলেছেন শর্তহীনভাবে, সব তালাকপ্রাপ্তার জন্য। তারপর খরচের কথা বলার সময় গর্ভের শর্ত জুড়েছেন। এতে বোঝা যায়, বায়েন তালাকপ্রাপ্তার খরচ প্রাপ্য নয়। একই আয়াত থেকে কুরতুবী আবূ হানীফার যুক্তিও আনেন: 'তাদের কষ্ট দিয়ো না', আর খরচ বন্ধ করে দেওয়া সবচেয়ে বড় কষ্টগুলোর একটি। তিনি কাতাদা ও ইবন আবী লাইলার মতও জানান: থাকার জায়গা কেবল রজঈ তালাকপ্রাপ্তার। কারণ 'তাদের থাকতে দাও' ফিরে যায় সূরার শুরুর দিকে, যেখানে বলা হয়েছে, আল্লাহ হয়তো এরপর নতুন কোনো পথ খুলে দেবেন।"
          },
          {
            "en": "At-Tabari states his own preference: no maintenance for a woman irrevocably divorced unless she is pregnant, because if pregnant and non-pregnant women were alike in this, singling out the pregnant would have no evident point. He also reports the opposing view by name. Through Ibrahim an-Nakha'i he records that 'Umar and 'Abdullah ibn Mas'ud gave the thrice-divorced woman lodging, maintenance and a parting gift. These are readings of one verse, each argued with care; this article reports them without choosing.",
            "bn": "তাবারী নিজের পছন্দের মত জানান: বায়েন তালাকপ্রাপ্তা গর্ভবতী না হলে খরচ পাবে না। কারণ গর্ভবতী আর অগর্ভবতী এ ব্যাপারে সমান হলে গর্ভবতীদের আলাদা করে উল্লেখ করার কোনো বোধগম্য কারণ থাকত না। বিপরীত মতটিও তিনি নাম ধরে জানান। ইবরাহীম নাখঈর সূত্রে তিনি বর্ণনা করেন, উমার (রাঃ) ও আবদুল্লাহ ইবন মাসঊদ (রাঃ) তিন তালাকপ্রাপ্তাকে থাকার জায়গা, খরচ ও বিদায়ী উপহার দিতেন। এগুলো একই আয়াতের ভিন্ন ভিন্ন পাঠ, প্রতিটিই যত্নের সঙ্গে যুক্তি দিয়ে সাজানো। এই লেখা কোনোটিকে বেছে না নিয়ে সবগুলো তুলে ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fatimah Brings Her Own Question",
          "bn": "নিজের প্রশ্ন নিয়ে ফাতিমা"
        },
        "p": [
          {
            "en": "Behind the dispute stands a woman who went to ask about her own right. Sahih Muslim gathers her narrations under number 1480. In one, her husband divorced her in the Prophet's ﷺ lifetime and sent her a meagre allowance; she resolved to tell the Messenger of Allah, and said that if anything was due to her she would take what sufficed her, and if not, she would take nothing from him. In the briefest version, ash-Sha'bi reports from her that the Prophet ﷺ said of the woman divorced three times: She has neither lodging nor maintenance.",
            "bn": "এই মতভেদের পেছনে আছেন একজন নারী, যিনি নিজের হক জানতে নিজেই গিয়েছিলেন। সহীহ মুসলিম তাঁর বর্ণনাগুলো ১৪৮০ নম্বরের অধীনে একত্র করেছে। একটি বর্ণনায় আছে, নবী ﷺ-এর জীবদ্দশায় তাঁর স্বামী তাঁকে তালাক দেন আর সামান্য কিছু খরচ পাঠান। তিনি ঠিক করলেন, আল্লাহর রাসূলকে বিষয়টা জানাবেন। বললেন, আমার কিছু প্রাপ্য থাকলে যতটুকু আমার চলার জন্য যথেষ্ট, ততটুকু নেব, আর প্রাপ্য না থাকলে তার কাছ থেকে কিছুই নেব না। সবচেয়ে সংক্ষিপ্ত বর্ণনায় শা'বী তাঁর থেকে জানান, তিনবার তালাকপ্রাপ্তা নারী সম্পর্কে নবী ﷺ বলেছেন: তার জন্য থাকার জায়গাও নেই, খরচও নেই।"
          },
          {
            "en": "The same number records the objection. When ash-Sha'bi related her report in the great mosque, Abu Ishaq recalls, al-Aswad ibn Yazid threw a handful of pebbles at him and cited 'Umar: We do not leave the Book of Allah and the Sunnah of our Prophet ﷺ for the word of a woman; we do not know whether she remembered or forgot. She has lodging and maintenance. Allah said: Do not turn them out of their houses, nor should they leave, unless they commit a clear immorality. 'Umar's stated grounds are 65:1 and a doubt about one report's retention.",
            "bn": "একই নম্বরে আপত্তিটাও লিপিবদ্ধ আছে। আবূ ইসহাক স্মরণ করেন, বড় মসজিদে শা'বী ফাতিমার এই বর্ণনা শোনালে আসওয়াদ ইবন ইয়াযীদ এক মুঠো কাঁকর তুলে তাঁর দিকে ছুড়ে মারলেন, আর উমার (রাঃ)-এর কথা উদ্ধৃত করলেন: আমরা এক নারীর কথার জন্য আল্লাহর কিতাব ও আমাদের নবী ﷺ-এর সুন্নাহ ছাড়ব না। আমরা জানি না, তিনি মনে রেখেছেন নাকি ভুলে গেছেন। তার জন্য থাকার জায়গা ও খরচ আছে। আল্লাহ বলেছেন: তাদের ঘর থেকে বের করে দিয়ো না, তারা নিজেরাও যেন বের না হয়, যদি না তারা স্পষ্ট অশ্লীলতায় লিপ্ত হয়। উমার (রাঃ) নিজে যে ভিত্তির কথা বলেছেন, তা হলো ৬৫:১ আয়াত আর একটি বর্ণনা স্মৃতিতে ঠিকঠাক আছে কি না, সেই সংশয়।"
          },
          {
            "en": "Her report was kept as well. Al-Qurtubi relays that al-Aswad urged ash-Sha'bi to retract, and that ash-Sha'bi answered he would retract nothing Fatimah bint Qays had told him from the Messenger of Allah ﷺ; al-Qurtubi comments, how excellent this is. Al-Baghawi, answering those who deny her lodging on the strength of her hadith, cites a report from 'A'ishah that Fatimah was in a desolate place, where there was fear for her. Muslim's narrations also show the Prophet ﷺ arranging for her to spend her term in the house of Ibn Umm Maktum. Every side argued with her report in view.",
            "bn": "তাঁর বর্ণনাও সযত্নে রক্ষা করা হয়েছে। কুরতুবী জানান, আসওয়াদ শা'বীকে কথাটা ফিরিয়ে নিতে বলেছিলেন। শা'বী উত্তর দিলেন, ফাতিমা বিনতে কায়স আল্লাহর রাসূল ﷺ থেকে আমাকে যা শুনিয়েছেন, তার কিছুই আমি ফিরিয়ে নেব না। কুরতুবী মন্তব্য করেন: কী চমৎকার কথা! বাগাভী বায়েন তালাকপ্রাপ্তাকে থাকার জায়গার হকদার মনে করেন। যারা ফাতিমার হাদীস দিয়ে দলিল দেন, তাদের জবাবে তিনি আয়েশা (রাঃ) থেকে একটি বর্ণনা আনেন: ফাতিমা ছিলেন এক নির্জন জায়গায়, তাঁর নিরাপত্তা নিয়ে ভয় ছিল। মুসলিমের বর্ণনাগুলোতে এটাও আছে যে নবী ﷺ তাঁর ইদ্দত পালনের ব্যবস্থা করেছিলেন ইবন উম্মে মাকতূমের বাড়িতে। প্রতিটি পক্ষই তাঁর বর্ণনা সামনে রেখে যুক্তি দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Her Wage for Nursing",
          "bn": "দুধ পান করানোর পারিশ্রমিক"
        },
        "p": [
          {
            "en": "Fa-in arda'na lakum fa-atuhunna ujurahunna: if they nurse for you, give them their wages. The wages are called theirs. Ibn Kathir explains the moment: once she has given birth while divorced, her waiting period is over, and she may nurse the child or decline, though only after giving the first milk, without which a newborn usually cannot thrive. If she nurses, she is owed the wage of women like her, and she may contract with the father or his guardian for whatever sum they agree. As-Sa'di: the named wage if a sum was fixed, otherwise the customary wage.",
            "bn": "ফাইন আরদা'না লাকুম ফাআতূহুন্না উজূরাহুন্না: তারা তোমাদের জন্য দুধ পান করালে তাদের পারিশ্রমিক দাও। পারিশ্রমিককে বলা হয়েছে তাদের নিজের। ইবন কাসীর মুহূর্তটা বুঝিয়ে বলেন। তালাকপ্রাপ্তা অবস্থায় সন্তান প্রসব করলে তার ইদ্দত শেষ। এখন সে চাইলে সন্তানকে দুধ পান করাতে পারে, চাইলে বিরত থাকতে পারে। তবে প্রথম দুধটুকু খাওয়ানোর পর, কারণ নবজাতক সাধারণত ওটা ছাড়া টিকতে পারে না। সে দুধ পান করালে তার মতো নারীদের প্রচলিত পারিশ্রমিক তার প্রাপ্য। বাবা বা তার অভিভাবকের সঙ্গে সে যে অঙ্কে একমত হয়, সে চুক্তিও করতে পারে। সা'দীর কথায়: নির্দিষ্ট পারিশ্রমিক ঠিক হয়ে থাকলে সেটা, নইলে প্রচলিত হার।"
          },
          {
            "en": "Ma'arif al-Qur'an explains why payment appears only here. While the marriage stands, and during the waiting period which resembles it, nursing is the mother's duty and the husband maintains her, so no fee is taken for it; once the birth ends her term, the verse permits a wage for the work. Al-Qurtubi states the obligation plainly: the fathers must give them the wage of their nursing.",
            "bn": "মজুরির কথা কেবল এখানে কেন এলো, মাআরিফুল কুরআন তা ব্যাখ্যা করে। বিয়ে টিকে থাকা পর্যন্ত, আর বিয়ের মতোই ইদ্দতের সময়েও, দুধ পান করানো মায়ের দায়িত্ব, আর স্বামী তার ভরণপোষণ দেয়। তাই তখন এর জন্য কোনো মজুরি নেওয়া হয় না। প্রসবের সঙ্গে ইদ্দত শেষ হলে আয়াতটি এই কাজের জন্য পারিশ্রমিক নেওয়ার অনুমতি দেয়। কুরতুবী দায়িত্বটা সোজাসুজি বলেন: বাবাদের কর্তব্য তাদের দুধ পান করানোর পারিশ্রমিক দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Taking Counsel with Decency",
          "bn": "ভদ্রতার সঙ্গে পরামর্শ"
        },
        "p": [
          {
            "en": "Wa'tamiru baynakum bi-ma'rufin: and confer among yourselves in a decent way. At-Tabari reads it as: let each of you accept from the other the good that the other urges. As-Suddi says: do what is decent between you; Sufyan: urge one another on. Al-Baghawi gives al-Kisa'i's gloss: consult each other. Al-Qurtubi addresses it to husbands and wives alike, and says what grace looks like on each side: from her, nursing the child without a fee; from him, being generous with the fee.",
            "bn": "ওয়া'তামিরূ বাইনাকুম বিমা'রূফ: আর নিজেদের মধ্যে ভদ্রভাবে পরামর্শ করো। তাবারী এর অর্থ করেন: তোমাদের একজন অন্যজনকে যে ভালো কাজের কথা বলে, প্রত্যেকে তা মেনে নাও। সুদ্দী বলেন: নিজেদের মধ্যে ভালো আচরণ করো। সুফইয়ানের কথায়: একে অপরকে উৎসাহ দাও। বাগাভী কিসাঈর ব্যাখ্যা আনেন: পরস্পর পরামর্শ করো। কুরতুবী বলেন, সম্বোধন স্বামী-স্ত্রী দুজনের প্রতি। প্রত্যেক দিকে উদারতা দেখতে কেমন, তাও বলেন। স্ত্রীর দিক থেকে বিনা পারিশ্রমিকে সন্তানকে দুধ পান করানো, আর স্বামীর দিক থেকে পারিশ্রমিক উদারভাবে দেওয়া।"
          },
          {
            "en": "As-Sa'di names why the counsel is needed. At separation, above all when a child is born to them, disputes over her maintenance and the child's are common, and a separation usually comes only from dislike, which leaves much bitterness behind. Each is therefore told to urge the other to good, to treat the other well, and to avoid strife and quarrelling. Ibn Kathir joins the clause to 2:233: no mother is to be harmed on account of her child, nor a father on account of his.",
            "bn": "পরামর্শের প্রয়োজন কেন, সা'দী তা বলেন। বিচ্ছেদের সময়, বিশেষ করে যখন তাদের সন্তান জন্ম নেয়, স্ত্রীর খরচ আর সন্তানের খরচ নিয়ে বিবাদ প্রায়ই হয়। আর বিচ্ছেদ সাধারণত আসে অপছন্দ থেকেই, যা পেছনে অনেক তিক্ততা রেখে যায়। তাই দুজনকেই বলা হয়েছে একে অপরকে ভালোর দিকে ডাকতে, ভালো ব্যবহার করতে, ঝগড়া-বিবাদ এড়িয়ে চলতে। ইবন কাসীর এই অংশকে ২:২৩৩ আয়াতের সঙ্গে মেলান: সন্তানের কারণে কোনো মাকে কষ্ট দেওয়া যাবে না, বাবাকেও না।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Two Cannot Agree",
          "bn": "দুজনে একমত না হলে"
        },
        "p": [
          {
            "en": "Wa-in ta'asartum fa-saturdi'u lahu ukhra: and if you make it hard for each other, another woman will nurse for him. At-Tabari: if she refuses to nurse, he has no way over her and may not compel her; he hires a nurse other than the mother. Ibn Kathir describes hard bargaining from either side, her asking too much or his offering too little, and adds that if the mother accepts what a stranger would be paid, she has more right to her child. As-Suddi, in at-Tabari, says that in that case the father should not take the child from her.",
            "bn": "ওয়া ইন তাআসারতুম ফাসাতুরদিউ লাহূ উখরা: আর তোমরা যদি একে অপরের জন্য কঠিন করে তোলো, তবে অন্য কোনো নারী তার সন্তানকে দুধ পান করাবে। তাবারী বলেন, মা দুধ পান করাতে অস্বীকার করলে তার উপর বাবার কোনো জোর খাটে না। তাকে বাধ্য করা যাবে না। বাবা মা ছাড়া অন্য কোনো ধাত্রী ভাড়া করবে। ইবন কাসীর দুদিক থেকেই কঠিন দর-কষাকষির ছবি আঁকেন: মা খুব বেশি চাইলেন, অথবা বাবা খুব কম দিতে চাইলেন। তিনি যোগ করেন, বাইরের ধাত্রী যা পেত, মা তাতে রাজি হলে সন্তানের উপর মায়েরই অধিকার বেশি। তাবারীর বর্ণনায় সুদ্দী বলেন, তখন বাবার উচিত নয় সন্তানকে মায়ের কাছ থেকে কেড়ে নেওয়া।"
          },
          {
            "en": "The infant is guarded too. Ad-Dahhak, in at-Tabari and al-Qurtubi, says that if the baby accepts no one else, the mother is required to nurse, and in al-Qurtubi's version, for a wage; as-Sa'di sets the same limit, with the customary wage. Ma'arif al-Qur'an adds that a hired nurse should feed the baby while it stays in the mother's custody, since separating mother and infant is not lawful in its account. The verse opened on a roof over a divorced woman's head and closes on a child's milk, and at each step it shuts a door on harm.",
            "bn": "শিশুটির দিকেও খেয়াল রাখা হয়েছে। তাবারী ও কুরতুবী দুজনেই দাহহাক থেকে বর্ণনা করেন, শিশু যদি অন্য কারও দুধ না নেয়, তবে মাকেই দুধ পান করাতে হবে। কুরতুবীর বর্ণনায়, পারিশ্রমিকের বিনিময়ে। সা'দীও একই সীমা টানেন, প্রচলিত পারিশ্রমিকসহ। মাআরিফুল কুরআন যোগ করে, ভাড়া করা ধাত্রী শিশুকে দুধ খাওয়াবে মায়ের হেফাজতে থাকা অবস্থায়, কারণ তার বর্ণনায় মা আর শিশুকে আলাদা করা জায়েয নয়। আয়াতটি শুরু হয়েছিল তালাকপ্রাপ্তা এক নারীর মাথার উপর ছাদের কথা দিয়ে, আর শেষ হলো শিশুর দুধের কথায়। প্রতিটি ধাপে এটি কষ্টের একেকটি দরজা বন্ধ করে।"
          }
        ]
      }
    ]
  },
  "65:7": {
    "sections": [
      {
        "h": {
          "en": "Two Purses, One Command",
          "bn": "দুই রকম সামর্থ্য, একটাই আদেশ"
        },
        "p": [
          {
            "en": "Li-yunfiq dhu sa'atin min sa'atihi, wa-man qudira 'alayhi rizquhu fal-yunfiq mimma atahu Allah: let the man of ample means spend from his ample means, and let him whose provision is narrowed spend from what Allah has given him. The previous verse gave a divorced woman lodging, provision through pregnancy and a wage for nursing (65:6). Those orders reach very different households. So 65:7 takes up the question every payment raises sooner or later: out of what, and how much?",
            "bn": "লিইউনফিক যূ সাআতিন মিন সাআতিহী, ওয়া মান কুদিরা আলাইহি রিযকুহূ ফালইউনফিক মিম্মা আতাহুল্লাহ: যার সামর্থ্য প্রশস্ত সে খরচ করুক তার প্রশস্ততা থেকে, আর যার রিযিক সংকুচিত সে খরচ করুক আল্লাহ তাকে যা দিয়েছেন তা থেকে। আগের আয়াত তালাকপ্রাপ্তা নারীর জন্য থাকার জায়গা, গর্ভকালের খরচ আর দুধ পান করানোর পারিশ্রমিক ঠিক করে দিয়েছে (৬৫:৬)। কিন্তু সব ঘরের অবস্থা এক নয়। তাই টাকার কথা উঠলেই যে প্রশ্ন আসে, ৬৫:৭ সেটাই ধরে: কোথা থেকে দেবে, আর কতটুকু দেবে?"
          },
          {
            "en": "Both men hear the same verb, let him spend. The wealthy man is not told to give whatever he pleases, and the poor man is not told to wait until he has more. What differs is the source each one draws on: the first spends from his sa'a, his ampleness, and the second from what Allah has given him.",
            "bn": "দুজনের জন্য ক্রিয়া একটাই: খরচ করুক। সচ্ছলকে বলা হয়নি, যা মন চায় দাও। অভাবীকেও বলা হয়নি, হাতে আরও আসুক, তারপর দেখা যাবে। আলাদা শুধু উৎসটা। প্রথমজন দেবে তার সাআ, অর্থাৎ প্রশস্ততা থেকে। দ্বিতীয়জন দেবে আল্লাহ তাকে যা দিয়েছেন তা থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Upkeep Is Meant?",
          "bn": "খরচটা কার জন্য?"
        },
        "p": [
          {
            "en": "The commentaries read here name the payer and the dependant in different ways. Al-Muyassar keeps to the setting of the surah: the husband spends on his divorced wife and on his child. Ma'arif al-Qur'an likewise treats the verse as a rule on the amount of a divorced woman's maintenance. Mujahid, in at-Tabari, narrows it further: it concerns the divorced woman when she nurses the man's child.",
            "bn": "কে খরচ করবে আর কার জন্য করবে, এখানে দেখা তাফসীরগুলো তা একভাবে বলে না। মুয়াসসার সূরার প্রসঙ্গেই থাকে: স্বামী খরচ করবে তার তালাকপ্রাপ্তা স্ত্রী ও সন্তানের জন্য। মাআরিফুল কুরআনও আয়াতটিকে তালাকপ্রাপ্তার খোরপোশের পরিমাণের বিধান হিসেবে পড়ে। তাবারীর বর্ণনায় মুজাহিদ পরিধিটা আরও ছোট করেন: এ কথা তালাকপ্রাপ্তা নারীর ব্যাপারে, যখন সে ওই পুরুষের সন্তানকে দুধ পান করায়।"
          },
          {
            "en": "Others look past the divorce. In al-Qurtubi's gloss the husband spends on his wife and his small child, and he does not limit this to a wife who has been divorced. Ibn Kathir puts the newborn at the centre: the father, or his guardian, spends on him according to his ability. At-Tabari, on the next clause, speaks of anyone whose upkeep binds a man through kinship. As-Sa'di applies the rule that no soul is charged beyond its means to maintenance and to other matters.",
            "bn": "অন্যরা তালাকের প্রসঙ্গ ছাড়িয়ে তাকান। কুরতুবীর ব্যাখ্যায় স্বামী খরচ করবে তার স্ত্রী ও ছোট সন্তানের জন্য। স্ত্রীকে তালাকপ্রাপ্তা হতে হবে, এমন শর্ত তিনি দেন না। ইবন কাসীরের কেন্দ্রে আছে নবজাতক: বাবা বা তার অভিভাবক সাধ্য অনুযায়ী তার জন্য খরচ করবে। পরের অংশে এসে তাবারী এমন সবার কথা বলেন, আত্মীয়তার কারণে যাদের খরচ একজন মানুষের উপর বর্তায়। সা'দীর মতে, সাধ্যের বেশি ভার না চাপানোর নিয়মটি খোরপোশের বাইরেও খাটে।"
          }
        ]
      },
      {
        "h": {
          "en": "When Provision Is Narrowed",
          "bn": "রিযিক যখন সংকুচিত"
        },
        "p": [
          {
            "en": "Dhu sa'a is the man with room to spare. As-Suddi, in at-Tabari, explains min sa'atihi as from the ampleness of what he has, and Sufyan as from his capacity. Al-Baghawi says: according to his wealth. As-Sa'di draws out the edge of the command: the rich man spends out of his riches, so he does not spend as the poor spend.",
            "bn": "যূ সাআ মানে যার হাতে প্রশস্ততা আছে। তাবারীর বর্ণনায় সুদ্দী 'মিন সাআতিহী' কথাটির অর্থ করেন: তার কাছে যা আছে তার প্রাচুর্য থেকে। সুফইয়ান বলেন: তার সামর্থ্য থেকে। বাগাভী বলেন: তার সচ্ছলতার মাপে। আদেশটির ধার কোথায়, সা'দী তা দেখিয়ে দেন। ধনী খরচ করবে তার ধন থেকে, গরিবের মতো খরচ সে করবে না।"
          },
          {
            "en": "Wa-man qudira 'alayhi rizquhu is the other man. As-Suddi glosses it as the man whose provision has been made scant, as-Sa'di as the man on whom it has been narrowed, and al-Muyassar says outright that he is the poor man. The verb is looked at more closely in the reflections on 13:26 and 89:16. Being poor does not take him out of the command. He spends from what Allah gave him, of wealth, al-Baghawi adds. What he holds may be little, yet the verse still calls it something Allah gave.",
            "bn": "ওয়া মান কুদিরা আলাইহি রিযকুহূ: এবার অন্য মানুষটি। সুদ্দীর ব্যাখ্যায়, যার রিযিক কমিয়ে দেওয়া হয়েছে। সা'দীর ভাষায়, যার উপর তা সংকীর্ণ করা হয়েছে। মুয়াসসার সোজা বলে দেয়, সে গরিব। ক্রিয়াটি নিয়ে বিস্তারিত আছে ১৩:২৬ ও ৮৯:১৬ আয়াতের আলোচনায়। গরিব বলে সে আদেশের বাইরে চলে যায় না। আল্লাহ যা দিয়েছেন সে তা থেকেই দেবে, আর বাগাভী যোগ করেন: সম্পদ থেকে। তার হাতে যা আছে তা সামান্য হতে পারে। কিন্তু আয়াত সেটুকুকেও বলছে আল্লাহর দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighing Need Against Means",
          "bn": "প্রয়োজন আর সাধ্যের হিসাব"
        },
        "p": [
          {
            "en": "How much is that in practice? The scholars differed, and this article sets out their answers without choosing. Al-Qurtubi's own answer is a judgement made case by case. Upkeep is assessed by the state of the payer and the need of the dependant, through reasoning that follows the ordinary custom of life. The mufti looks first at how much is needed, then at the payer's state. If that state can bear the amount, he applies it; if it cannot, he brings the amount down to what the payer can bear.",
            "bn": "বাস্তবে সেটা কত? আলেমদের মধ্যে এ নিয়ে মতভেদ আছে। এই লেখা কোনোটি বেছে না নিয়ে মতগুলো তুলে ধরছে। কুরতুবীর নিজের উত্তর: প্রতিটি ক্ষেত্র আলাদা করে বিচার করতে হবে। যে খরচ দেবে তার অবস্থা আর যার জন্য দেবে তার প্রয়োজন, দুটো মিলিয়ে সমাজের স্বাভাবিক রীতি ধরে ইজতিহাদ করে পরিমাণ ঠিক হবে। মুফতি আগে দেখবেন নির্ভরশীল মানুষটির কতটা দরকার, তারপর দেখবেন খরচদাতার অবস্থা। সে অবস্থায় কুলালে ওই পরিমাণই বহাল থাকবে। না কুলালে তিনি তা নামিয়ে আনবেন খরচদাতার সাধ্যের মাপে।"
          },
          {
            "en": "Al-Qurtubi finds support in 2:233, where mothers are owed food and clothing bi-l-ma'ruf, by what is recognised as fair. That word, he argues, concerns both the man and the woman, since the verse did not single out either of them. He adds that it is not part of ma'ruf for what suffices a rich woman to be the same as the upkeep of a poor woman.",
            "bn": "কুরতুবী দলিল দেন ২:২৩৩ থেকে, যেখানে মায়েদের খাবার ও কাপড় প্রাপ্য বলা হয়েছে বিল মা'রূফ, অর্থাৎ প্রচলিত ন্যায্যতার মাপে। তাঁর যুক্তি, আয়াতটি পুরুষ বা নারী কাউকে আলাদা করেনি, তাই মা'রূফ কথাটা দুজনের বেলাতেই খাটে। তিনি আরও বলেন, সচ্ছল নারীর যতটুকুতে চলে আর গরিব নারীর খরচ, দুটো সমান হয়ে যাওয়া মা'রূফের মধ্যে পড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Case for a Fixed Sum",
          "bn": "নির্দিষ্ট অঙ্কের পক্ষে যুক্তি"
        },
        "p": [
          {
            "en": "Al-Qurtubi reports a second answer, from ash-Shafi'i and his companions. Upkeep is a set amount, and neither judge nor mufti has room to estimate it. It follows the husband's state alone, his ease or hardship, and not the wife's circumstances or what would suffice her: the caliph's daughter, they said, is due what the watchman's daughter is due. A husband of means owes two mudds (a measure used for food), a man in the middle a mudd and a half, and a man in hardship one. They argue from this verse, and from the words of 2:236 on the wealthy and the straitened.",
            "bn": "কুরতুবী দ্বিতীয় একটি উত্তর আনেন শাফেঈ ও তাঁর সঙ্গীদের থেকে। তাঁদের মতে খোরপোশের পরিমাণ বাঁধা, এতে বিচারক বা মুফতির অনুমানের সুযোগ নেই। হিসাব হবে শুধু স্বামীর সচ্ছলতা বা অভাব দেখে। স্ত্রীর অবস্থা বা তার কতটুকুতে চলে, তা ধরা হবে না। তাঁদের কথায়, খলিফার মেয়ের যা প্রাপ্য, পাহারাদারের মেয়েরও তা-ই। সচ্ছল স্বামী দেবে দুই মুদ্দ (খাবার মাপার একটি পরিমাপ), মাঝারি অবস্থার স্বামী দেড় মুদ্দ, আর অভাবী এক মুদ্দ। দলিল হিসেবে তাঁরা এই আয়াত আনেন, সঙ্গে আনেন সচ্ছল ও অসচ্ছলের মাপ নিয়ে ২:২৩৬ আয়াতের কথা।"
          },
          {
            "en": "Their reason is practical. What suffices her cannot be known to a judge or to anyone else, so the matter would end in a quarrel: the husband claims she is asking for more than she needs, and she says it is exactly what she needs. A fixed amount cuts the quarrel off. Al-Qurtubi answers that the verse gives no more than a difference between a rich man's upkeep and a poor man's, which he grants. That the wife's state counts for nothing is not in it, and a fixed figure would need a text to set it, which this verse does not call for.",
            "bn": "তাঁদের কারণটা বাস্তব। স্ত্রীর ঠিক কতটুকুতে চলে, বিচারক বা অন্য কারও তা জানার উপায় নেই। তাই ব্যাপারটা ঝগড়ায় গড়াবে। স্বামী বলবে, সে দরকারের চেয়ে বেশি চাইছে। স্ত্রী বলবে, এটুকুই আমার দরকার। পরিমাণ বেঁধে দিলে সেই ঝগড়ার পথ বন্ধ হয়। কুরতুবী এর জবাব দেন। আয়াত থেকে কেবল এটুকু পাওয়া যায় যে ধনী আর গরিবের খরচ আলাদা, আর তা তিনি মেনে নেন। কিন্তু স্ত্রীর অবস্থা একেবারেই ধর্তব্য নয়, এ কথা আয়াতে নেই। আর নির্দিষ্ট অঙ্ক বেঁধে দিতে হলে আলাদা দলিল লাগবে, এ আয়াত তা দাবি করে না।"
          },
          {
            "en": "He also brings Hind's (RA) question about upkeep that fell short. As al-Qurtubi reads it, the Prophet ﷺ, knowing that her husband had ample means, referred her to what would suffice her and her child, by what is fair, and tied it to no fixed measure. The hadith stands in full in the reflection on 60:12. Ma'arif al-Qur'an records the ruling of Imam Abu Hanifah: the husband's means decide, even if the wife is wealthy, while other schools hold differing views.",
            "bn": "তিনি হিন্দ (রাঃ)-এর প্রশ্নও আনেন, যাঁর ঘরের খরচ প্রয়োজনের চেয়ে কম পড়ত। কুরতুবীর ব্যাখ্যায়, নবী ﷺ জানতেন তাঁর স্বামী সচ্ছল। তাই তাঁর ও সন্তানের ন্যায্যভাবে যতটুকুতে চলে, নবী ﷺ তাঁকে সেই মাপের কথাই বলেছেন। কোনো বাঁধা মাপ ঠিক করে দেননি। হাদীসটি পুরো আছে ৬০:১২ আয়াতের আলোচনায়। মাআরিফুল কুরআন ইমাম আবূ হানীফার মত জানায়: স্ত্রী ধনী হলেও হিসাব হবে স্বামীর সামর্থ্য দেখে। অন্য মাযহাবগুলোর মত এ থেকে আলাদা।"
          }
        ]
      },
      {
        "h": {
          "en": "What a Child Is Owed",
          "bn": "সন্তানের পাওনা যেখানে"
        },
        "p": [
          {
            "en": "Al-Qurtubi takes a further rule from the verse: it is a root for the father's duty, and not the mother's, to spend on the child. He notes that Muhammad ibn al-Mawwaz differed, placing it on both parents in proportion to their shares of inheritance, and that Ibn al-'Arabi thought he may have meant the mother's duty when there is no father.",
            "bn": "কুরতুবী আয়াতটি থেকে আরও একটি বিধান নেন। সন্তানের খরচ বাবার দায়িত্ব, মায়ের নয়, আর এ আয়াত তার মূল ভিত্তি। তিনি জানান, মুহাম্মাদ ইবনুল মাওয়াযের মত ভিন্ন: খরচ মা-বাবা দুজনের উপর, উত্তরাধিকারে যার যেমন অংশ সেই হারে। ইবনুল আরাবীর ধারণা, তিনি হয়তো বুঝিয়েছেন বাবা না থাকলে দায়িত্ব মায়ের।"
          },
          {
            "en": "A general narration in al-Bukhari, number 5355, speaks of this same duty: Narrated Abu Huraira: \"The Prophet (ﷺ) said, 'The best alms is that which is given when one is rich, and a giving hand is better than a taking one, and you should start first to support your dependents.' A wife says, 'You should either provide me with food or divorce me.' A slave says, 'Give me food and enjoy my service.\" A son says, \"Give me food; to whom do you leave me?\" The people said, \"O Abu Huraira! Did you hear that from Allah's Messenger (ﷺ) ?\" He said, \"No, it is from my own self.\"",
            "bn": "এই দায়িত্ব নিয়েই বুখারীতে একটি সাধারণ বর্ণনা আছে, নম্বর ৫৩৫৫: আবূ হুরায়রা (রাঃ) বলেন, নবী ﷺ বলেছেন, 'সর্বোত্তম সদকা সেটাই, যার পরও সচ্ছলতা থেকে যায়। উপরের হাত নিচের হাতের চেয়ে উত্তম। আর শুরু করো তাদের দিয়ে, যাদের ভরণপোষণ তোমার দায়িত্বে।' স্ত্রী বলে, 'হয় আমাকে খেতে দাও, নয়তো তালাক দাও।' দাস বলে, 'আমাকে খেতে দাও, আর আমাকে কাজে লাগাও।' ছেলে বলে, 'আমাকে খেতে দাও, কার কাছে আমাকে ছেড়ে যাচ্ছ?' লোকেরা বলল, 'হে আবূ হুরায়রা, আপনি কি এ কথা আল্লাহর রাসূল ﷺ-এর কাছে শুনেছেন?' তিনি বললেন, 'না, এটা আবূ হুরায়রার নিজের ঝুলি থেকে।' (আমাদের অনুবাদ)"
          },
          {
            "en": "So the report holds two voices. The Prophet ﷺ says that giving starts with the people who depend on you. The pleas of the wife, the slave and the son are, by Abu Hurayrah's (RA) own answer, his own words. The narration stands here for its subject. Its text does not mention 65:7, and it is not given as the occasion on which the verse came down.",
            "bn": "তাহলে বর্ণনাটিতে দুটি কণ্ঠ আছে। দান শুরু হবে নির্ভরশীলদের দিয়ে, এ কথা নবী ﷺ-এর। আর স্ত্রী, দাস ও ছেলের আবেদনগুলো, আবূ হুরায়রা (রাঃ)-এর নিজের জবাব অনুযায়ী, তাঁর নিজের কথা। বর্ণনাটি এখানে আনা হয়েছে বিষয়ের মিলের কারণে। এতে ৬৫:৭ আয়াতের উল্লেখ নেই, আর একে আয়াত নাযিলের উপলক্ষ হিসেবেও আনা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "No Soul Charged Past Its Gift",
          "bn": "দেওয়ার চেয়ে বেশি চাওয়া নয়"
        },
        "p": [
          {
            "en": "La yukallifu Allahu nafsan illa ma ataha: Allah does not charge a soul except with what He has given it. At-Tabari keeps the clause close to maintenance. For those whose upkeep binds him through kinship, nobody is charged beyond what Allah gave him: a man of ample means from his ampleness, a man of narrow provision from what he was given, as far as he is able. The poor man is not charged with the rich man's spending. As-Suddi, al-Qurtubi and al-Muyassar say the same in nearly the same words.",
            "bn": "লা ইউকাল্লিফুল্লাহু নাফসান ইল্লা মা আতাহা: আল্লাহ কাউকে যা দিয়েছেন, তার বেশি ভার তার উপর চাপান না। তাবারী কথাটা খরচের প্রসঙ্গেই রাখেন। আত্মীয়তার কারণে যাদের খরচ কারও উপর বর্তায়, তাদের জন্য তার কাছে আল্লাহর দেওয়ার বেশি কিছু চাওয়া হয় না। সচ্ছল দেবে তার প্রশস্ততা থেকে। যার রিযিক সংকুচিত, সে দেবে যা পেয়েছে তা থেকে, যতটা তার সাধ্যে কুলায়। ধনীর খরচ গরিবের উপর চাপানো হয় না। সুদ্দী, কুরতুবী ও মুয়াসসারও প্রায় একই ভাষায় একই কথা বলেন।"
          },
          {
            "en": "At-Tabari also carries shorter glosses. Sufyan: except what it is able to do. Hushaym: except what He has made obligatory on it. Ibn Zayd takes the clause beyond the household: Allah does not charge a person to give charity when he has nothing to give, nor to pay zakah when he has nothing to pay it from. Ibn Kathir sets beside it the words of 2:286, that Allah charges no soul beyond its capacity.",
            "bn": "তাবারী আরও কয়েকটি ছোট ব্যাখ্যা আনেন। সুফইয়ান বলেন: যতটুকু সে পারে। হুশাইম বলেন: যতটুকু তিনি তার উপর ফরয করেছেন। ইবন যায়দ কথাটাকে ঘরের বাইরেও নিয়ে যান। যার সদকা করার মতো কিছু নেই, আল্লাহ তাকে সদকার ভার দেন না। যার যাকাত দেওয়ার মতো কিছু নেই, তাকে যাকাতের ভারও দেন না। ইবন কাসীর এর পাশে রাখেন ২:২৮৬ আয়াতের কথা: আল্লাহ কারও উপর তার সাধ্যের বেশি ভার চাপান না।"
          },
          {
            "en": "As-Sa'di finds wisdom and mercy in the line: Allah set each person's duty by his own state and lightened it for whoever is in hardship, in maintenance and in other things. Notice too what the clause measures by. It says ma ataha, what He has given it, echoing atahu, gave him, in the clause before. What is asked of a person is weighed against what was first placed in his hands, and both times the giver is Allah.",
            "bn": "সা'দী এই বাক্যে আল্লাহর হিকমত ও রহমত দেখেন। তিনি প্রত্যেকের দায়িত্ব রেখেছেন তার অবস্থা অনুযায়ী, আর অভাবীর ভার হালকা করেছেন, খরচের বেলায়ও, অন্য ব্যাপারেও। মাপটা কী দিয়ে হচ্ছে, সেটাও খেয়াল করুন। বাক্যটি বলছে মা আতাহা, তাকে যা দিয়েছেন। আগের অংশেও ছিল আতাহু, তাকে দিয়েছেন। মানুষের কাছে যা চাওয়া হচ্ছে, তা মাপা হচ্ছে তার হাতে আগে যা তুলে দেওয়া হয়েছে তা দিয়ে। আর দুবারই দাতা আল্লাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Ease Promised After Hardship",
          "bn": "কষ্টের পরে স্বস্তির ওয়াদা"
        },
        "p": [
          {
            "en": "Sa-yaj'alu Allahu ba'da 'usrin yusra: Allah will bring about ease after hardship. Ibn Kathir calls this a promise from Him, a true promise that He does not break. As-Sa'di calls it good news for those in straits, that Allah will remove the severity from them and lift the difficulty. Both set it beside 94:5 and 94:6, where ease is with hardship; here the word is after, and the reflection on those verses takes up both words. Earlier in this surah, 65:4 spoke of ease for whoever fears Allah.",
            "bn": "সাইয়াজআলুল্লাহু বা'দা উসরিন ইউসরা: আল্লাহ কষ্টের পর স্বস্তি দেবেন। ইবন কাসীর বলেন, এটা আল্লাহর ওয়াদা, সত্য ওয়াদা, তিনি তা ভাঙেন না। সা'দী একে বলেন অভাবীদের জন্য সুসংবাদ: আল্লাহ তাদের উপর থেকে কঠিন অবস্থা সরিয়ে দেবেন, কষ্ট তুলে নেবেন। দুজনেই এর পাশে আনেন ৯৪:৫ ও ৯৪:৬ আয়াত। সেখানে স্বস্তি কষ্টের সঙ্গে, আর এখানে শব্দটা হলো পরে। দুটি শব্দ মিলিয়ে দেখা হয়েছে ওই আয়াত দুটির আলোচনায়। এই সূরাতেই একটু আগে, ৬৫:৪ আয়াতে, যে আল্লাহকে ভয় করে তার জন্য সহজতার কথা এসেছে।"
          },
          {
            "en": "What kind of ease? Al-Baghawi, al-Qurtubi and al-Muyassar speak of plenty after want, as-Sa'di of relief from severity. Ma'arif al-Qur'an keeps a poor husband bound to provide at his own level, and advises his wife to be content for now with what he can give, since ease and difficulty are in Allah's hands and poverty need not last. Citing Ruh al-Ma'ani, it sees here a sign of ease for husbands who do their best to provide what is due and do not make a habit of keeping their wives in want.",
            "bn": "স্বস্তিটা কেমন? বাগাভী, কুরতুবী ও মুয়াসসার বলেন অভাবের পর সচ্ছলতার কথা। সা'দী বলেন কঠিন অবস্থা থেকে মুক্তির কথা। মাআরিফুল কুরআনের কথায়, গরিব স্বামীকেও তার সাধ্যের মাপে খরচ দিতেই হবে। আর স্ত্রীকে এ তাফসীর পরামর্শ দেয়, স্বামী যতটুকু দিতে পারে আপাতত তাতেই সন্তুষ্ট থাকতে। কারণ সচ্ছলতা ও অভাব আল্লাহর হাতে, আর অভাব চিরকাল থাকবে এমন ভাবার কারণ নেই। রূহুল মাআনীর বরাতে এ তাফসীর আরও বলে, এখানে স্বস্তির ইঙ্গিত আছে সেই স্বামীদের জন্য, যারা ওয়াজিব খরচ দিতে সাধ্যমতো চেষ্টা করে এবং স্ত্রীকে অভাবে রাখাকে অভ্যাস বানায় না।"
          },
          {
            "en": "For someone counting what is left, the order of the verse is itself a comfort. Before it promises ease, it says that no more is asked of him than he was given. So he does not wait for relief under a demand he cannot meet: a little, given from a little, is what the command wants from him. Then comes the promise, and the One who makes it is the One who gave him what he has. When the ease comes, and in what shape, is left to Allah. But the hardship has an after, and it is Allah who says so.",
            "bn": "যে মানুষ গুনছে হাতে আর কত বাকি, আয়াতের কথাগুলোর ক্রমটাই তার জন্য সান্ত্বনা। স্বস্তির ওয়াদার আগেই আয়াত বলে দেয়, তাকে যা দেওয়া হয়েছে তার বেশি তার কাছে চাওয়া হয় না। তাই সাধ্যের বাইরের কোনো দাবি মাথায় নিয়ে তাকে স্বস্তির অপেক্ষা করতে হয় না। অল্প থেকে অল্প দেওয়া, আদেশ তার কাছে এটুকুই চায়। এরপর আসে ওয়াদা। যিনি ওয়াদা করছেন, তার হাতে যা আছে তা তাঁরই দেওয়া। স্বস্তি কবে আসবে, কোন রূপে আসবে, তা আল্লাহর হাতে। কিন্তু কষ্টের একটা 'পর' আছে, আর সে কথা বলছেন আল্লাহ নিজেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Excuse Nor Taunt",
          "bn": "অজুহাত নয়, খোঁটাও নয়"
        },
        "p": [
          {
            "en": "A verse about measure can be bent from either side, so this needs saying plainly. It gives no excuse to a man who withholds what he has and pleads hardship. It gives nobody leave to shame a husband who is poor and pays what he can. The upkeep due to a divorced woman or a child is their right, not a favour. How much is due in a real case is a question for a qualified scholar who hears both sides, and this article gives no ruling for any couple or court today.",
            "bn": "মাপের কথা বলা আয়াতকে দুদিক থেকেই বাঁকানো যায়। তাই সোজা কথাটা বলে রাখা দরকার। যে নিজের সম্পদ আটকে রেখে অভাবের দোহাই দেয়, এ আয়াত তার জন্য অজুহাত নয়। আবার যে স্বামী গরিব, কিন্তু যতটুকু পারে দেয়, তাকে লজ্জা দেওয়ার অনুমতিও এ আয়াত কাউকে দেয় না। তালাকপ্রাপ্তা নারী বা সন্তানের যে খরচ প্রাপ্য, তা তাদের হক, কারও দয়া নয়। বাস্তবে কার কত প্রাপ্য, সে প্রশ্ন যাবে যোগ্য আলেমের কাছে, যিনি দুই পক্ষের কথা শুনবেন। এই লেখা আজকের কোনো দম্পতি বা আদালতের জন্য কোনো ফয়সালা দিচ্ছে না।"
          },
          {
            "en": "What the verse asks of everyone is an honest account: from what Allah gave you, what have you spent on those who depend on you? If the answer is small because the means are small, the verse has already said that Allah asks no more than He gave. For that person its last word is yusra, ease.",
            "bn": "আয়াত সবার কাছে একটা সৎ হিসাব চায়: আল্লাহ যা দিয়েছেন, তা থেকে আপনার উপর নির্ভরশীলদের জন্য কতটুকু খরচ করলেন? সামর্থ্য অল্প বলেই যদি উত্তরটা অল্প হয়, আয়াত তো আগেই বলে দিয়েছে, আল্লাহ যা দিয়েছেন তার বেশি চান না। সেই মানুষের জন্য আয়াতের শেষ শব্দটি ইউসরা, স্বস্তি।"
          }
        ]
      }
    ]
  },
  "65:8": {
    "sections": [
      {
        "h": {
          "en": "Ruined Towns After Household Rules",
          "bn": "সংসারের বিধানের পর ধ্বংসের কথা"
        },
        "p": [
          {
            "en": "Wa ka-ayyin min qaryatin 'atat 'an amri rabbiha wa rusulihi, fa-hasabnaha hisaban shadidan wa 'adhdhabnaha 'adhaban nukra: and how many a town turned in disdain from the command of its Lord and His messengers, so We took it to a severe account and punished it with a terrible punishment. Fourteen Arabic words, and they come straight after the rulings of divorce. Seven verses have set the waiting period, the wife's lodging, provision during pregnancy and the wage for nursing. Now the surah looks back at towns.",
            "bn": "ওয়া কাআইয়্যিন মিন কারইয়াতিন আতাত আন আমরি রাব্বিহা ওয়া রুসুলিহি, ফাহাসাবনাহা হিসাবান শাদীদান ওয়া আযযাবনাহা আযাবান নুকরা: কত জনপদ তাদের রবের আর তাঁর রাসূলদের হুকুম থেকে অবজ্ঞাভরে মুখ ফিরিয়েছে, ফলে আমি তাদের কঠিন হিসাব নিয়েছি আর তাদের দিয়েছি ভয়ংকর শাস্তি। আরবিতে চৌদ্দটি শব্দ। এগুলো এসেছে তালাকের বিধানের ঠিক পরেই। আগের সাতটি আয়াতে ঠিক হয়েছে ইদ্দতের মেয়াদ, স্ত্রীর থাকার জায়গা, গর্ভকালের খরচ আর দুধ পান করানোর পারিশ্রমিক। এবার সূরাটি পেছনে ফিরে তাকায় পুরোনো জনপদগুলোর দিকে।"
          },
          {
            "en": "Al-Qurtubi names the move in one line: having mentioned the rulings, Allah warned against defying the command, and mentioned the insolence of a people and the punishment that came down on them. The wording carries the same link. Verse 65:5 closed a run of these rulings with dhalika amru Allah, that is the command of Allah which He sent down to you, and 65:1 called them the limits of Allah. Here a town turns from amri rabbiha, the command of its Lord. The reader has just been handed a command.",
            "bn": "কুরতুবী এক লাইনে ব্যাপারটা ধরিয়ে দেন: বিধানগুলো বলার পর আল্লাহ হুকুম অমান্য করা থেকে সাবধান করেছেন, আর এক জাতির ঔদ্ধত্য ও তাদের উপর নেমে আসা শাস্তির কথা উল্লেখ করেছেন। শব্দের মধ্যেও এই যোগসূত্র আছে। ৬৫:৫ আয়াত এ বিধানগুলোর একটি ধারা শেষ করেছে যালিকা আমরুল্লাহ বলে: এটা আল্লাহর হুকুম, যা তিনি তোমাদের প্রতি নাযিল করেছেন। ৬৫:১ আয়াত এগুলোকে বলেছে আল্লাহর সীমা। আর এখানে এক জনপদ মুখ ফিরিয়েছে আমরি রাব্বিহা থেকে, তার রবের হুকুম থেকে। পাঠকের হাতে সবে একটি হুকুম তুলে দেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Count Too Large to Give",
          "bn": "গুনে শেষ করা যায় না"
        },
        "p": [
          {
            "en": "Ka-ayyin is an Arabic way of saying how many, in the sense of a great many. Al-Qurtubi does not stop on it here; he says he has already discussed it in Al 'Imran, where it opens 3:146, wa ka-ayyin min nabiyyin, how many a prophet fought with many devoted men beside him. Al-Muyassar renders the phrase in this verse plainly as many of the towns. The same opening, ka-ayyin min qaryatin, also begins 22:45 and 22:48, where towns that did wrong are destroyed or given respite and then seized.",
            "bn": "কাআইয়্যিন মানে কত, অর্থাৎ অনেক। কুরতুবী এখানে এ শব্দে থামেন না। তিনি বলেন, আলে ইমরানে এ নিয়ে আগেই কথা বলেছেন। সেখানে ৩:১৪৬ আয়াত শুরু হয়েছে ওয়া কাআইয়্যিন মিন নাবিয়্যিন দিয়ে: কত নবী ছিলেন, যাঁদের সঙ্গে থেকে বহু আল্লাহওয়ালা লড়াই করেছেন। মুয়াসসার এই আয়াতের কথাটাকে সহজভাবে বলে: অনেক জনপদ। একই শুরু, কাআইয়্যিন মিন কারইয়াতিন, পাওয়া যায় ২২:৪৫ ও ২২:৪৮ আয়াতেও। সেখানে জুলুমকারী জনপদ কোথাও ধ্বংস হয়েছে, কোথাও অবকাশ পেয়ে পরে পাকড়াও হয়েছে।"
          },
          {
            "en": "The verse speaks of the town, but the commentators read through to its people. Al-Qurtubi says it outright: the town is named, and its people are meant. At-Tabari begins his gloss with the words the people of a town, and al-Muyassar says many towns whose people disobeyed. The Arabic keeps the town as its grammatical subject, so the verbs and pronouns that follow are feminine to match it. But houses and streets do not defy a command. People do, and it is people who are reckoned with.",
            "bn": "আয়াতটি জনপদের কথা বলে, কিন্তু তাফসীরকারেরা দেখেন তার মানুষগুলোকে। কুরতুবী সোজা বলে দেন: নাম নেওয়া হয়েছে জনপদের, উদ্দেশ্য তার অধিবাসীরা। তাবারী তাঁর ব্যাখ্যা শুরু করেন 'এক জনপদের অধিবাসীরা' কথাটি দিয়ে। মুয়াসসারও বলে, অনেক জনপদ, যার অধিবাসীরা নাফরমানি করেছে। আরবি বাক্যে জনপদই কর্তা, তাই পরের ক্রিয়া আর সর্বনামগুলো তার সঙ্গে মিলিয়ে স্ত্রীলিঙ্গে এসেছে। তবে ঘরবাড়ি আর রাস্তাঘাট হুকুম অমান্য করে না। অমান্য করে মানুষ, আর হিসাবও নেওয়া হয় মানুষেরই।"
          }
        ]
      },
      {
        "h": {
          "en": "What 'Atat Holds",
          "bn": "আতাত শব্দের ভেতরে"
        },
        "p": [
          {
            "en": "The verb 'atat is the hinge of the verse, and the commentators gloss it with a cluster of words. Ibn Kathir: it rebelled, transgressed and was too proud to follow the command of Allah and to follow His messengers. Al-Baghawi: it disobeyed and transgressed, and he reads the second object as the command of His messengers. Al-Qurtubi gives the bare sense, it disobeyed. Disobedience names the act, transgression the crossing of a line, pride the stance behind both.",
            "bn": "আয়াতের কেন্দ্রে আছে আতাত ক্রিয়াটি। তাফসীরকারেরা কয়েকটি শব্দ মিলিয়ে এর অর্থ খোলেন। ইবন কাসীর বলেন: বিদ্রোহ করেছে, সীমা ছাড়িয়েছে, আর আল্লাহর হুকুম মানতে ও তাঁর রাসূলদের অনুসরণ করতে অহংকার দেখিয়েছে। বাগাভী বলেন: নাফরমানি করেছে আর সীমা ছাড়িয়েছে। দ্বিতীয় অংশটিকে তিনি পড়েন 'তাঁর রাসূলদের হুকুম' হিসেবে। কুরতুবী দেন সবচেয়ে ছোট অর্থটি: নাফরমানি করেছে। নাফরমানি হলো কাজটা। সীমালঙ্ঘন হলো রেখা পার হওয়া। আর অহংকার হলো দুটোর পেছনের মনোভাব।"
          },
          {
            "en": "At-Tabari stretches the verb across time: the people of a town transgressed against their Lord's command and opposed it, and the command of His messengers, then persisted in their transgression and insolence and pressed on in their disbelief. He reports two early glosses. As-Suddi said: it altered and disobeyed. Ibn Zayd said that 'utuw here means disbelief and disobedience, and that 'atat 'an amri rabbiha means it left the command and did not accept it. On every gloss, the command had arrived and was refused.",
            "bn": "তাবারী ক্রিয়াটিকে সময়ের উপর ছড়িয়ে দেন। এক জনপদের লোকেরা তাদের রবের হুকুমের বিরুদ্ধে সীমা ছাড়িয়েছে, তা অমান্য করেছে, রবের রাসূলদের হুকুমও। তারপর নিজেদের সীমালঙ্ঘন আর ঔদ্ধত্যে লেগে থেকেছে, কুফরিতে আরও গভীরে ঢুকেছে। তিনি আগের যুগের দুটি ব্যাখ্যা উদ্ধৃত করেন। সুদ্দী বলেছেন: বদলে দিয়েছে আর নাফরমানি করেছে। ইবন যায়দ বলেছেন, এখানে উতুউ মানে কুফরি আর নাফরমানি। আর আতাত আন আমরি রাব্বিহা মানে, হুকুমটা ছেড়ে দিয়েছে, কবুল করেনি। যে ব্যাখ্যাই ধরুন, হুকুম তাদের কাছে পৌঁছেছিল, আর তারা তা ফিরিয়ে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Any Defiant People, or One?",
          "bn": "যেকোনো জাতি, নাকি নির্দিষ্ট একটি?"
        },
        "p": [
          {
            "en": "The main reading leaves the towns unnamed and general. Ibn Kathir says Allah here threatens whoever opposes His command, denies His messengers and follows a way other than what He laid down, by telling what befell earlier nations for doing the same. As-Sa'di says Allah is telling of His destruction of the insolent nations and the generations that denied the messengers. At-Tabari's own gloss is general too: the people of a town who transgressed against their Lord's command and that of His messengers.",
            "bn": "প্রধান ব্যাখ্যায় জনপদগুলোর নাম নেই, কথাটা সাধারণ। ইবন কাসীর বলেন, যে আল্লাহর হুকুমের বিরোধিতা করে, তাঁর রাসূলদের মিথ্যা বলে আর তাঁর দেওয়া পথ ছেড়ে অন্য পথ ধরে, আল্লাহ এখানে তাকে সতর্ক করছেন। সতর্ক করছেন আগের জাতিগুলোর পরিণতি শুনিয়ে, যারা ঠিক এ কাজই করেছিল। সা'দী বলেন, আল্লাহ এখানে জানাচ্ছেন কীভাবে তিনি উদ্ধত জাতিগুলো আর রাসূলদের অস্বীকারকারী প্রজন্মগুলোকে ধ্বংস করেছেন। তাবারীর নিজের ব্যাখ্যাও সাধারণ: এক জনপদের লোকেরা, যারা রবের হুকুম আর তাঁর রাসূলদের হুকুমের বিরুদ্ধে সীমা ছাড়িয়েছে।"
          },
          {
            "en": "At-Tabari then adds a narrower reading under the words it has been said: they were a people who opposed their Lord's command concerning divorce, and by telling of them Allah threatened this community that He would do to it what He did to them if it opposed His command in that. He gives a chain for it to 'Umar ibn Sulayman, who said of this verse: a town that was punished over divorce. Neither at-Tabari nor any other commentary fetched here names that town or tells its story.",
            "bn": "এরপর তাবারী 'বলা হয়েছে' কথাটি দিয়ে আরও সংকীর্ণ একটি ব্যাখ্যা আনেন। তারা ছিল এমন এক জাতি, যারা তালাকের ব্যাপারে রবের হুকুমের বিরোধিতা করেছিল। তাদের খবর শুনিয়ে আল্লাহ এই উম্মতকে সতর্ক করেছেন: এ ব্যাপারে তারাও যদি হুকুমের বিরোধিতা করে, তাদের সঙ্গেও তা-ই করা হবে, যা ওদের সঙ্গে করা হয়েছিল। এর জন্য তিনি উমর ইবন সুলায়মান পর্যন্ত একটি সনদ দেন, যিনি এ আয়াত সম্পর্কে বলেছেন: এক জনপদ, যাকে তালাকের কারণে শাস্তি দেওয়া হয়েছিল। তাবারী বা এখানে দেখা অন্য কোনো তাফসীর সেই জনপদের নাম বা কাহিনি বলে না।"
          },
          {
            "en": "The two readings differ in scope, and at-Tabari sets the second after his own without weighing them. For the reader of Surat at-Talaq they meet at one point. On the general reading, the rulings just given are part of the command of the Lord that such towns refused. On the narrower one, they are the very matter over which a town was punished. Either way, the verse is not changing the subject. It is telling the household what is at stake.",
            "bn": "দুটি ব্যাখ্যার পরিধি আলাদা। তাবারী নিজের ব্যাখ্যার পরে দ্বিতীয়টি রেখেছেন, দুটোকে পাল্লায় তুলে মাপেননি। তবে সূরা তালাকের পাঠকের জন্য দুটোই এক জায়গায় এসে মেলে। সাধারণ ব্যাখ্যায়, সবে যে বিধানগুলো দেওয়া হলো, সেগুলো রবের সেই হুকুমেরই অংশ, যা ওই জনপদগুলো প্রত্যাখ্যান করেছিল। সংকীর্ণ ব্যাখ্যায়, ঠিক এ বিষয়েই একটি জনপদ শাস্তি পেয়েছিল। যেভাবেই পড়ুন, আয়াতটি প্রসঙ্গ বদলাচ্ছে না। সংসারকে জানিয়ে দিচ্ছে, এখানে কী ঝুঁকি রয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Comes First, Here or There?",
          "bn": "কোনটা আগে, দুনিয়া না আখিরাত?"
        },
        "p": [
          {
            "en": "The real disagreement concerns when the account and the punishment fall. Al-Qurtubi's first reading: fa-hasabnaha means We repaid it with punishment in this world, and the terrible punishment is in the Hereafter. At-Tabari says the punishment that is nukr is the punishment of Hell. Al-Baghawi cites Muqatil: He reckoned with it by its deeds in this world and repaid it with punishment, and that is the punishment the verse names next. Al-Baghawi then glosses that punishment as horrid, and as the punishment of the Fire.",
            "bn": "আসল মতভেদ হলো, হিসাব আর শাস্তি কখন আসে। কুরতুবীর প্রথম ব্যাখ্যা: ফাহাসাবনাহা মানে, দুনিয়াতে আমি তাকে শাস্তি দিয়ে প্রতিফল দিয়েছি, আর ভয়ংকর শাস্তিটি আখিরাতে। তাবারী বলেন, নুকর শাস্তি মানে জাহান্নামের শাস্তি। বাগাভী মুকাতিলের কথা আনেন: দুনিয়াতে তার আমল দিয়ে তার হিসাব নিয়েছেন, তারপর শাস্তি দিয়ে প্রতিফল দিয়েছেন, আর আয়াতের পরের অংশে সেই শাস্তিরই কথা। এরপর বাগাভী নিজে সেই শাস্তির অর্থ করেন বীভৎস, আর বলেন এটা জাহান্নামের আগুনের শাস্তি।"
          },
          {
            "en": "Both al-Qurtubi and al-Baghawi then record, under the words it has been said, a reading that reverses the order. The verse, on this view, has a part brought forward and a part held back: We punished it in this world with hunger, drought and the sword, and took it to a severe account in the Hereafter. Al-Qurtubi's list goes on to swallowing by the earth, transformation and every other calamity; al-Baghawi closes his with all other trials. Both name this world for the punishment and the Hereafter for the account.",
            "bn": "কুরতুবী আর বাগাভী দুজনেই এরপর 'বলা হয়েছে' কথাটি দিয়ে এমন এক ব্যাখ্যা উল্লেখ করেন, যা ক্রম উল্টে দেয়। এ মতে আয়াতে একটি অংশ আগে আর একটি অংশ পরে এসেছে। অর্থ দাঁড়ায়: দুনিয়াতে আমি তাদের ক্ষুধা, দুর্ভিক্ষ আর তরবারি দিয়ে শাস্তি দিয়েছি, আর কঠিন হিসাব নিয়েছি আখিরাতে। কুরতুবীর তালিকায় আরও আছে মাটিতে ধসে যাওয়া, চেহারা বিকৃত হওয়া আর অন্য সব বিপদ। বাগাভী তালিকা শেষ করেন 'অন্য সব বিপদ-আপদ' বলে। দুজনের বর্ণনাতেই শাস্তি দুনিয়াতে, হিসাব আখিরাতে।"
          },
          {
            "en": "Al-Muyassar says: We took them to account for their deeds in this world with a severe account, and punished them with a great, abhorrent punishment. Its phrase in this world can be read with the account or with the deeds, and Muqatil's line has the same two edges. The commentators record these readings without one cancelling another, and this article leaves them there. None of them questions that the account was severe and the punishment terrible.",
            "bn": "মুয়াসসার বলে: আমি দুনিয়াতে তাদের আমলের কঠিন হিসাব নিয়েছি, আর তাদের দিয়েছি ভয়াবহ, ঘৃণ্য শাস্তি। আরবিতে 'দুনিয়াতে' কথাটি হিসাবের সঙ্গেও পড়া যায়, আমলের সঙ্গেও। মুকাতিলের কথাতেও একই দুই দিক আছে। তাফসীরকারেরা একটি দিয়ে অন্যটি বাতিল না করে এ ব্যাখ্যাগুলো উল্লেখ করেছেন। এ লেখাও এগুলোকে সেখানেই রেখে দিচ্ছে। তবে হিসাব যে কঠিন ছিল আর শাস্তি যে ভয়ংকর, তা নিয়ে কারও কোনো প্রশ্ন নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Past Verbs, Unfinished Story",
          "bn": "অতীতের ক্রিয়া, অসমাপ্ত কাহিনি"
        },
        "p": [
          {
            "en": "Both verbs, hasabna and 'adhdhabna, are in the past tense, and any reading that places the account or the punishment in the Hereafter must account for that. Al-Baghawi answers in a clause: their wording is past and their meaning is future. Ma'arif al-Qur'an, drawing on Ruh al-Ma'ani, reads the severe account and the terrible punishment as what will happen in the Hereafter, and explains the past tense as a way of showing that these events are as certain as if they had already taken place.",
            "bn": "হাসাবনা আর আযযাবনা, দুটি ক্রিয়াই অতীতকালে। তাই হিসাব বা শাস্তিকে যে ব্যাখ্যা আখিরাতে রাখে, তাকে এর কারণ বলতে হয়। বাগাভী এক বাক্যে উত্তর দেন: শব্দ দুটি অতীতের, অর্থ ভবিষ্যতের। মাআরিফুল কুরআন রূহুল মাআনীর বরাতে কঠিন হিসাব আর ভয়ংকর শাস্তিকে আখিরাতের ঘটনা হিসেবে পড়ে। অতীতকাল ব্যবহারের ব্যাখ্যা সেখানে এই: ঘটনাগুলো এতটাই নিশ্চিত, যেন ঘটে গেছে।"
          },
          {
            "en": "Ma'arif then offers two other ways in. Hisab here may not mean questioning at all but the fixing of the punishment, in which case it could refer to what the deniers met in this world. Or the severe account will indeed take place in the Hereafter, but it has already been recorded, and is being recorded day by day, in the register of deeds, which is why it is spoken of as done. On that reading the punishment is the destruction of past nations, and only 65:10 turns to the Hereafter.",
            "bn": "এরপর মাআরিফ আরও দুটি পথ দেখায়। এখানে হিসাব মানে হয়তো জিজ্ঞাসাবাদ নয়, বরং শাস্তি নির্ধারণ। তাহলে কথাটি দুনিয়াতেই অস্বীকারকারীদের উপর আসা শাস্তির দিকে ইঙ্গিত করতে পারে। অথবা কঠিন হিসাবটি হবে আখিরাতেই, কিন্তু আমলনামায় তা আগেই লেখা হয়ে গেছে, প্রতিদিন লেখা হচ্ছে। তাই একে সম্পন্ন কাজ হিসেবে বলা হয়েছে। এ ব্যাখ্যায় শাস্তি মানে পুরোনো জাতিগুলোর ধ্বংস, যারা আল্লাহ আর তাঁর রাসূলদের হুকুম অমান্য করেছিল। আখিরাতের কথা আসে কেবল ৬৫:১০ আয়াতে।"
          },
          {
            "en": "The next verses finish the warning. Verse 65:9 says the town tasted the evil result of its affair and its end was loss, and 65:10 says Allah has prepared for them a severe punishment. Ibn Kathir, in the English abridgement, translates the second verb of 65:8 as and We shall punish it, and reads the prepared punishment of 65:10 as being in the Hereafter, added to the torment sent down on them in this life.",
            "bn": "পরের আয়াতগুলোতে সতর্কবাণী শেষ হয়। ৬৫:৯ আয়াত বলে, জনপদটি তার কাজের মন্দ পরিণাম ভোগ করেছে, আর তার শেষটা ছিল ক্ষতি। ৬৫:১০ আয়াত বলে, আল্লাহ তাদের জন্য কঠিন শাস্তি প্রস্তুত রেখেছেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৬৫:৮ আয়াতের দ্বিতীয় ক্রিয়াটির অনুবাদ করেছে ভবিষ্যৎকালে: আর আমি তাকে শাস্তি দেব। আর ৬৫:১০ আয়াতের প্রস্তুত শাস্তিকে পড়েছে আখিরাতের শাস্তি হিসেবে, যা দুনিয়াতে নেমে আসা আযাবের উপর অতিরিক্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reckoning That Overlooks Nothing",
          "bn": "যে হিসাবে কিছুই ছাড় পায় না"
        },
        "p": [
          {
            "en": "What made the account severe? At-Tabari says: We took it to account for Our blessings upon it and for its gratitude, a reckoning in which We went into everything against them, pardoned them nothing and passed over nothing. He reports Ibn Zayd: We did not let it off; the severe account is that which has no pardon in it. Through 'Ali ibn Abi Talha he reports Ibn 'Abbas (RA): We did not show mercy. Al-Baghawi names the manner: by close scrutiny and going into every detail.",
            "bn": "হিসাবটা কঠিন হলো কেন? তাবারী বলেন: তাদের উপর আমার নিয়ামত আর সেই নিয়ামতের শুকরিয়ার হিসাব নিয়েছি। এমন হিসাব, যেখানে খুঁটিয়ে সব ধরা হয়েছে, কিছুই মাফ করা হয়নি, কিছুই এড়িয়ে যাওয়া হয়নি। তিনি ইবন যায়দের কথা আনেন: আমি তাকে ছাড় দিইনি। কঠিন হিসাব মানে সেই হিসাব, যাতে মাফের কিছুই নেই। আলী ইবন আবী তালহার সূত্রে তিনি ইবন আব্বাস (রাঃ)-এর কথা আনেন: আমি দয়া করিনি। বাগাভী এর ধরন বলে দেন: চুলচেরা যাচাই আর প্রতিটি খুঁটিনাটি ধরে।"
          },
          {
            "en": "At-Tabari's phrase repays attention. The account is over blessings and thanks. The towns were not only told what to do; they had been given much, and the reckoning asked what they had done with it. Ibn Zayd and Ibn 'Abbas describe the same account from its other side: what was withheld was pardon and mercy. A reckoning can be strict and still forgive. This one, on their reading, was strict and did not, because the people had refused the command that came with the gifts.",
            "bn": "তাবারীর কথাটা মনে রাখার মতো। হিসাবটা নিয়ামত আর শুকরিয়ার। জনপদগুলোকে শুধু হুকুম দেওয়া হয়নি, তাদের অনেক কিছু দেওয়াও হয়েছিল। হিসাবের প্রশ্ন ছিল, সেগুলো দিয়ে তারা কী করেছে। ইবন যায়দ আর ইবন আব্বাস (রাঃ) একই হিসাবকে দেখেন অন্য দিক থেকে: যা আটকে রাখা হয়েছিল, তা হলো মাফ আর দয়া। কড়া হিসাবেও ক্ষমা থাকতে পারে। কিন্তু তাঁদের ব্যাখ্যায় এ হিসাব ছিল কড়া, ক্ষমা ছিল না। কারণ উপহারের সঙ্গে যে হুকুম এসেছিল, লোকেরা সেটাই ফিরিয়ে দিয়েছিল।"
          },
          {
            "en": "Nukr is the second weight. Ibn Kathir and al-Baghawi gloss it as abhorrent and horrid; at-Tabari as great and abhorrent. Al-Qurtubi says an-nukr is al-munkar, that it has been read both light and heavy, nukr and nukur, and that he dealt with it in al-Kahf. There the same word appears in 18:74, and 18:87 has the very phrase 'adhaban nukra. As-Sa'di adds that their numbers and strength did not help them at all once the severe account came.",
            "bn": "দ্বিতীয় ভার হলো নুকর শব্দটি। ইবন কাসীর আর বাগাভী এর অর্থ করেন ঘৃণ্য ও বীভৎস। তাবারী বলেন, বিশাল আর ঘৃণ্য। কুরতুবী বলেন, আন-নুকর মানে আল-মুনকার। শব্দটি হালকা আর ভারী দুভাবেই পড়া হয়েছে, নুকর ও নুকুর, আর সূরা কাহফে তিনি এ নিয়ে আলোচনা করেছেন। সেখানে ১৮:৭৪ আয়াতে একই শব্দ আছে, আর ১৮:৮৭ আয়াতে হুবহু আযাবান নুকরা কথাটি। সা'দী যোগ করেন, কঠিন হিসাব যখন এল, তাদের লোকবল আর শক্তি তাদের কোনো কাজে আসেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Bringing the Warning Home",
          "bn": "সতর্কবাণী নিজের ঘরে"
        },
        "p": [
          {
            "en": "The verse tells of peoples who defied their Lord and His messengers, and of what came to them. It names no present-day town, nation or community, and it gives no reader a licence to aim it at any of them, or to turn it into a verdict on any living people. The commentators read it as a warning addressed to those who hear it. Ibn Kathir says Allah is threatening whoever opposes His command, and at-Tabari's narrower report makes it a threat to this community over its own conduct.",
            "bn": "আয়াতটি সেই জাতিগুলোর কথা বলে, যারা তাদের রব আর তাঁর রাসূলদের অমান্য করেছিল, আর বলে তাদের পরিণতির কথা। আজকের কোনো জনপদ, দেশ বা গোষ্ঠীর নাম এতে নেই। কাউকে আঙুল তুলে এ আয়াত কারও দিকে তাক করার অনুমতিও দেয় না, জীবিত কোনো জাতির ব্যাপারে রায় বানানোর অনুমতিও দেয় না। তাফসীরকারেরা একে পড়েছেন শ্রোতার প্রতি সতর্কবাণী হিসেবে। ইবন কাসীর বলেন, আল্লাহ সতর্ক করছেন তাকে, যে তাঁর হুকুমের বিরোধিতা করে। আর তাবারীর সংকীর্ণ বর্ণনায় সতর্কবাণীটা এই উম্মতের প্রতি, তার নিজের আচরণ নিয়ে।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and this article brings none. What it has instead is its setting. The command the towns turned from sits, for this reader, in the rulings just before it: count the waiting period, do not put her out of her home, do not harm her to make life narrow for her, spend on her through pregnancy, pay her for nursing. These are household matters. The verse sets them inside the Lord's command.",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, এ লেখাও কোনো হাদীস আনছে না। তার বদলে আছে আয়াতের প্রেক্ষাপট। জনপদগুলো যে হুকুম থেকে মুখ ফিরিয়েছিল, এ পাঠকের জন্য তা রয়েছে ঠিক আগের বিধানগুলোতে। ইদ্দত গুনে রাখো, স্ত্রীকে তার ঘর থেকে বের করে দিয়ো না, তাকে কষ্টে ফেলতে জ্বালাতন কোরো না, গর্ভকালে খরচ দাও, দুধ পান করালে পারিশ্রমিক দাও। এগুলো সংসারের ভেতরের ব্যাপার। আয়াতটি এগুলোকে রবের হুকুমের মধ্যেই রেখে দেয়।"
          },
          {
            "en": "Verse 65:10 draws the conclusion in its own words: so fear Allah, O people of understanding who have believed. Ibn Kathir, in the English abridgement, glosses it as do not be like them, or you will suffer what they suffered. The ruined towns are offered not as spectacle but as the end of a road that begins with a command treated as optional. The question the verse leaves is a private one: which command of my Lord am I leaving where it lies?",
            "bn": "৬৫:১০ আয়াত নিজের ভাষাতেই উপসংহার টানে: অতএব আল্লাহকে ভয় করো, হে বুদ্ধিমান লোকেরা, যারা ঈমান এনেছ। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এর অর্থ করে: তাদের মতো হয়ো না, হলে তারা যা ভোগ করেছে, তোমরাও তা ভোগ করবে। ধ্বংস হয়ে যাওয়া জনপদগুলোকে তামাশা হিসেবে নয়, দেখানো হয়েছে একটি পথের শেষ হিসেবে, যে পথের শুরু হুকুমকে ঐচ্ছিক ভাবা থেকে। আয়াতটি যে প্রশ্ন রেখে যায়, তা একান্ত নিজের: আমার রবের কোন হুকুম আমি যেখানে পড়ে আছে, সেখানেই ফেলে রেখেছি?"
          }
        ]
      }
    ]
  },
  "65:10": {
    "sections": [
      {
        "h": {
          "en": "From Their Fate to You",
          "bn": "তাদের পরিণতি থেকে আপনার দিকে"
        },
        "p": [
          {
            "en": "A'adda Allahu lahum 'adhaban shadida: Allah has prepared for them a severe punishment. In Arabic the verse runs to sixteen words, and it falls into three parts. The first completes the account of the towns in 65:8 and 65:9, which defied the command of their Lord and His messengers, tasted the evil result of their affair and ended in loss. The second turns to the listener with a command: so fear Allah, O people of understanding who have believed. The third gives the ground for obeying: Allah has sent down to you a reminder.",
            "bn": "আ'আদ্দাল্লাহু লাহুম 'আযাবান শাদীদা: আল্লাহ তাদের জন্য কঠিন শাস্তি প্রস্তুত করে রেখেছেন। আরবিতে আয়াতটি ষোলো শব্দের, আর তার ভেতরে তিনটি ভাগ। প্রথম ভাগে শেষ হয় ৬৫:৮ ও ৬৫:৯ আয়াতের জনপদগুলোর কথা। তারা নিজেদের রব ও তাঁর রাসূলদের হুকুম অমান্য করেছিল, নিজেদের কাজের মন্দ ফল ভোগ করেছিল, আর শেষে ক্ষতিই হয়েছিল তাদের পরিণাম। দ্বিতীয় ভাগে আয়াতটি শ্রোতার দিকে ফিরে হুকুম দেয়: অতএব আল্লাহকে ভয় করো, হে বোধসম্পন্ন মানুষেরা, যারা ঈমান এনেছ। তৃতীয় ভাগে আসে মেনে চলার ভিত্তি: আল্লাহ তোমাদের কাছে উপদেশ নাযিল করেছেন।"
          },
          {
            "en": "The pronouns carry the turn. Lahum, for them, still looks back at the towns; fa-ttaqu, so fear, and ilaykum, to you, speak to those who hear. The small word fa, so, presents the command as the conclusion of what came before. Then the verse closes on dhikran, a reminder, a word whose sense runs straight into the first word of 65:11, rasulan, a messenger. How those two words fit together is the one real disagreement the commentators record here, and this article gives it two sections near its end, leaving the promises of 65:11 to that verse.",
            "bn": "মোড়টা ঘোরে সর্বনামে। লাহুম, তাদের জন্য, তখনো পেছনের জনপদগুলোর দিকে তাকিয়ে। কিন্তু ফাত্তাকূ, অতএব ভয় করো, আর ইলাইকুম, তোমাদের কাছে, কথা বলে যারা শুনছে তাদের সঙ্গে। ছোট্ট ফা অব্যয়টি হুকুমটাকে আগের কথার উপসংহার বানিয়ে দেয়। তারপর আয়াত শেষ হয় যিকরান শব্দে, যার অর্থ উপদেশ। এ শব্দের অর্থ সোজা গিয়ে মেশে ৬৫:১১ আয়াতের প্রথম শব্দ রাসূলান, অর্থাৎ একজন রাসূল, এর সঙ্গে। দুই শব্দ কীভাবে জোড়া লাগে, এখানে তাফসীরকারদের আসল মতভেদ সেটাই। এ লেখার শেষ দিকের দুটি অংশ তার জন্য রাখা, আর ৬৫:১১-এর প্রতিশ্রুতিগুলো রইল সেই আয়াতের জন্যই।"
          }
        ]
      },
      {
        "h": {
          "en": "Readied Beyond This World",
          "bn": "দুনিয়ার ওপারে প্রস্তুত"
        },
        "p": [
          {
            "en": "Where is this punishment? Ibn Kathir, in his Arabic tafsir, answers: in the abode of the Hereafter, along with what was hastened for them in this world. The English abridgement gives the same line: in the Hereafter, added to the torment that was sent down on them in this life. As-Sa'di puts it the same way round: along with the punishment of this world, Allah has prepared for them in the Hereafter a severe punishment. At-Tabari names it outright: the punishment of the Fire, which Allah prepared for them on the Day of Resurrection.",
            "bn": "এ শাস্তি কোথায়? ইবন কাসীর তাঁর আরবি তাফসীরে উত্তর দেন: আখিরাতের ঘরে, দুনিয়াতে তাদের যা আগেভাগে দেওয়া হয়েছে তার সঙ্গে। ইংরেজি সংক্ষিপ্ত সংস্করণেও একই কথা: আখিরাতে, এ জীবনে তাদের উপর নেমে আসা শাস্তির উপরে। সা'দীও কথাটা একই ক্রমে বলেন: দুনিয়ার শাস্তির সঙ্গে সঙ্গে আল্লাহ আখিরাতে তাদের জন্য কঠিন শাস্তি প্রস্তুত করে রেখেছেন। তাবারী সরাসরি নাম বলে দেন: এটা আগুনের শাস্তি, যা আল্লাহ কিয়ামতের দিনের জন্য তাদের উদ্দেশে প্রস্তুত করেছেন।"
          },
          {
            "en": "Al-Qurtubi reads the verse as a gloss on the verse before it. Verse 65:9 ended on khusr, loss, and al-Qurtubi says 65:10 makes that loss clear: it is the punishment of Jahannam in the Hereafter. On this reading the loss is not left vague. Al-Muyassar describes the people again before it names the penalty: those who transgressed and went against His command and the command of His messengers. It then calls it a punishment of the utmost severity. At-Tabari, too, opens by naming them as the people who defied the command of their Lord and His messengers.",
            "bn": "কুরতুবী আয়াতটিকে পড়েন আগের আয়াতের ব্যাখ্যা হিসেবে। ৬৫:৯ আয়াত শেষ হয়েছিল খুসর শব্দে, মানে ক্ষতি। কুরতুবী বলেন, ৬৫:১০ সেই ক্ষতিকে খুলে বলে: তা হলো আখিরাতে জাহান্নামের শাস্তি। এ পাঠে ক্ষতিটা অস্পষ্ট থাকে না। মুয়াসসার শাস্তির নাম নেওয়ার আগে লোকগুলোর পরিচয় আরেকবার দেয়: যারা সীমা ছাড়িয়েছিল, আর তাঁর হুকুম ও তাঁর রাসূলদের হুকুমের বিরোধিতা করেছিল। তারপর শাস্তিটাকে বলে চরম কঠিন। তাবারীও শুরুতেই তাদের চিনিয়ে দেন: যারা নিজেদের রব ও তাঁর রাসূলদের হুকুম অমান্য করেছিল।"
          },
          {
            "en": "Whether the severe account and the terrible punishment of 65:8 fell in this world or the next is argued at that verse, and the article on 65:8 sets the readings out; they are not retold here. On 65:10 the commentators fetched for this verse point one way: what is prepared lies in the Hereafter, whatever the towns met before it. The verb a'adda stands in the past tense, so the verse speaks of the punishment as already made ready. The towns are gone; the reckoning that awaits them is spoken of as settled.",
            "bn": "৬৫:৮ আয়াতের কঠিন হিসাব আর ভয়ংকর শাস্তি দুনিয়াতে এসেছিল নাকি আখিরাতে আসবে, সে তর্ক সেই আয়াতেরই। ৬৫:৮-এর লেখায় মতগুলো সাজানো আছে, এখানে আবার বলা হলো না। ৬৫:১০ আয়াতে এ আয়াতের জন্য আনা তাফসীরগুলো একই দিকে ইশারা করে: জনপদগুলো আগে যা-ই ভোগ করুক, প্রস্তুত শাস্তিটা আখিরাতে। ক্রিয়া আ'আদ্দা অতীতকালে, তাই আয়াত শাস্তিটার কথা বলে আগেই তৈরি করে রাখা জিনিসের মতো। জনপদগুলো মুছে গেছে, কিন্তু তাদের সামনে যে হিসাব অপেক্ষা করছে, তার কথা বলা হয়েছে মীমাংসিত বিষয়ের মতো।"
          }
        ]
      },
      {
        "h": {
          "en": "Minds the Verse Summons",
          "bn": "যে বুদ্ধিকে ডাক দেওয়া হলো"
        },
        "p": [
          {
            "en": "Ya uli l-albab: O people of understanding. At-Tabari glosses it as O possessors of minds, using the plain word 'uqul, and supports the gloss with a report from as-Suddi giving the same words. Al-Qurtubi gives the same single word, minds. Ibn Kathir's phrase is upright understandings. Al-Muyassar speaks of people of weighty minds. The glosses differ in colour, but none of them makes the phrase mean learning or cleverness in general. Each points to a mind that judges soundly, and the verse is about to show what that judgement should conclude.",
            "bn": "ইয়া উলিল আলবাব: হে বোধসম্পন্ন মানুষেরা। তাবারী এর ব্যাখ্যা দেন সাধারণ শব্দ 'উকূল দিয়ে, অর্থাৎ হে বুদ্ধির অধিকারীরা। সুদ্দী থেকেও তিনি হুবহু এ কথাই বর্ণনা করেন। কুরতুবীও এক শব্দে বলেন: বুদ্ধি। ইবন কাসীরের ভাষায়, সঠিক বোধ। মুয়াসসার বলে ভারী বুদ্ধির মানুষদের কথা। ব্যাখ্যাগুলোর রং আলাদা, কিন্তু কোনোটিই শব্দটিকে সাধারণ বিদ্যা বা চালাকির অর্থে নেয় না। প্রতিটি ইশারা করে এমন বুদ্ধির দিকে, যা ঠিকঠাক বিচার করে। আর সেই বিচার কোন সিদ্ধান্তে পৌঁছাবে, আয়াত এখনই তা দেখাতে যাচ্ছে।"
          },
          {
            "en": "As-Sa'di says what such minds grasp. They are minds that understand from Allah His signs and His lessons, and understand that those who come after the generations destroyed for their denial are like them, with no difference between the two groups. The mind's work here is comparison: to see oneself in the people who went before. Ibn Kathir draws the same line as a warning: do not be like them, lest what struck them strike you. The article on 65:8 already closes on his words; here they show why understanding is the quality being addressed.",
            "bn": "এমন বুদ্ধি কী বোঝে, সা'দী তা বলে দেন। এ সেই বুদ্ধি, যা আল্লাহর পক্ষ থেকে তাঁর নিদর্শন আর শিক্ষাগুলো বোঝে। সে আরও বোঝে, অস্বীকারের কারণে যেসব জাতি ধ্বংস হয়েছে, তাদের পরে যারা আসে তারাও তাদেরই মতো, দুই দলের মধ্যে কোনো তফাত নেই। এখানে বুদ্ধির কাজ তুলনা করা: আগের লোকদের মধ্যে নিজেকে দেখতে পাওয়া। ইবন কাসীর একই কথা টানেন সতর্কবাণী হিসেবে: তাদের মতো হয়ো না, নইলে তাদের যা ঘটেছে তোমাদেরও তা ঘটবে। ৬৫:৮-এর লেখা তাঁর এ কথাতেই শেষ হয়েছে। এখানে কথাটা দেখায়, ডাকটা কেন বুদ্ধিকেই করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "The Wise Are the Believers",
          "bn": "বুদ্ধিমান মানে ঈমানদার"
        },
        "p": [
          {
            "en": "Alladhina amanu: who have believed. Al-Qurtubi gives the grammar in one line: the phrase is a substitute for uli l-albab, or a description of them. Either way the people of understanding and those who believe are one group in this address. He then paraphrases the whole: O people of understanding who have believed in Allah, fear Allah, who sent down the Qur'an to you. At-Tabari glosses the phrase as those who affirmed the truth of Allah and His messengers, and Ibn Kathir's Arabic has nearly the same words.",
            "bn": "আল্লাযীনা আমানূ: যারা ঈমান এনেছে। কুরতুবী ব্যাকরণটা এক বাক্যে বলে দেন: শব্দগুচ্ছটি উলিল আলবাবের বদল, অথবা তাদের বিশেষণ। যেভাবেই ধরা হোক, এ সম্বোধনে বোধসম্পন্ন মানুষ আর ঈমানদাররা একই দল। তারপর তিনি পুরো কথাটা নিজের ভাষায় বলেন: হে বোধসম্পন্ন মানুষেরা, যারা আল্লাহর প্রতি ঈমান এনেছ, সেই আল্লাহকে ভয় করো, যিনি তোমাদের কাছে কুরআন নাযিল করেছেন। তাবারীর ব্যাখ্যায় এরা হলো যারা আল্লাহ ও তাঁর রাসূলদের সত্য বলে মেনেছে। ইবন কাসীরের আরবি তাফসীরেও প্রায় একই শব্দ।"
          },
          {
            "en": "Al-Muyassar adds a clause the others leave implicit: those who affirmed the truth of Allah and His messengers and acted by His law. That addition fits the verse's order. The address names minds, then faith, and only then the command, as though the believing mind is expected to arrive at taqwa on its own once it has looked at the towns. Understanding in this verse is not measured by how much a person knows about the ruined peoples. It shows in whether the knowing ends in fear of Allah.",
            "bn": "অন্যরা যা উহ্য রেখেছেন, মুয়াসসার তা একটি বাক্যাংশে জুড়ে দেয়: যারা আল্লাহ ও তাঁর রাসূলদের সত্য বলে মেনেছে এবং তাঁর শরীয়ত অনুযায়ী আমল করেছে। এ সংযোজন আয়াতের ক্রমের সঙ্গে মেলে। সম্বোধনে আগে বুদ্ধি, তারপর ঈমান, তারপরই হুকুম। যেন ঈমানদার বুদ্ধি জনপদগুলোর দিকে একবার তাকালেই নিজে থেকে তাকওয়ায় পৌঁছে যাবে, এটাই প্রত্যাশা। এ আয়াতে বোধের মাপ এই নয় যে ধ্বংস হওয়া জাতিগুলো সম্পর্কে কেউ কত কিছু জানে। মাপ হলো, সেই জানা শেষ পর্যন্ত আল্লাহর ভয়ে গিয়ে থামে কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear Shown in Deeds",
          "bn": "আমলে ফুটে ওঠা ভয়"
        },
        "p": [
          {
            "en": "Fa-ttaqu Allah: so fear Allah. At-Tabari spells out what the command asks: fear Allah and beware His displeasure by carrying out what He has made obligatory and keeping away from disobeying Him. Al-Qurtubi's version is close: fear Him, act in obedience to Him and desist from disobeying Him. Al-Muyassar keeps the first half: fear Allah and beware His displeasure. None of them leaves taqwa as a feeling only. In the two fuller glosses it is a fear that shows itself in duties done and in wrongs left alone.",
            "bn": "ফাত্তাকুল্লাহ: অতএব আল্লাহকে ভয় করো। হুকুমটা কী চায়, তাবারী তা খুলে বলেন: আল্লাহকে ভয় করো, আর তাঁর ফরজগুলো পালন করে ও তাঁর নাফরমানি থেকে দূরে থেকে তাঁর অসন্তুষ্টি থেকে বাঁচো। কুরতুবীর কথাও কাছাকাছি: তাঁকে ভয় করো, তাঁর আনুগত্যে আমল করো, আর তাঁর নাফরমানি থেকে বিরত থাকো। মুয়াসসার প্রথম অংশটুকু রাখে: আল্লাহকে ভয় করো, তাঁর অসন্তুষ্টি থেকে সাবধান থাকো। কেউই তাকওয়াকে শুধু মনের অনুভূতি হিসেবে রেখে দেন না। বিস্তারিত দুই ব্যাখ্যায় এ এমন ভয়, যা ধরা পড়ে পালন করা দায়িত্বে আর ছেড়ে দেওয়া অন্যায়ে।"
          },
          {
            "en": "The surah gives that fear a setting. Its root has already appeared four times: fear Allah, your Lord, in 65:1, and whoever fears Allah in 65:2, 65:4 and 65:5, each time beside the rulings on divorce and the waiting period. Verse 65:10 is the fifth. Verse 65:5 also called those rulings the command of Allah which He sent down to you, and 65:10 uses the same verb with the same to you: He has sent down to you a reminder. The towns defied a command; the believers have been handed one.",
            "bn": "সূরাটি এ ভয়কে একটা প্রেক্ষাপট দেয়। এর মূল ধাতু এর আগেই চারটি আয়াতে এসেছে: ৬৫:১ আয়াতে, তোমাদের রব আল্লাহকে ভয় করো; আর ৬৫:২, ৬৫:৪ ও ৬৫:৫ আয়াতে, যে আল্লাহকে ভয় করে। প্রতিবারই পাশে আছে তালাক আর ইদ্দতের বিধান। ৬৫:১০ এ ধারায় পঞ্চম। ৬৫:৫ আয়াত ওই বিধানগুলোকে বলেছিল আল্লাহর হুকুম, যা তিনি তোমাদের কাছে নাযিল করেছেন। ৬৫:১০ ঠিক সেই ক্রিয়া আর সেই 'তোমাদের কাছে' ব্যবহার করে: তিনি তোমাদের কাছে উপদেশ নাযিল করেছেন। জনপদগুলো হুকুম অমান্য করেছিল, আর ঈমানদারদের হাতে তুলে দেওয়া হয়েছে হুকুম।"
          }
        ]
      },
      {
        "h": {
          "en": "What Was Sent Down?",
          "bn": "নাযিল হলো কী?"
        },
        "p": [
          {
            "en": "Qad anzala Allahu ilaykum dhikran: Allah has sent down to you a reminder. The next verse opens with rasulan, a messenger, and at-Tabari takes the two words together. He says plainly that the people of interpretation differed over what is meant here by the reminder and by the messenger. The first view he records comes from as-Suddi: the reminder is the Qur'an, and the messenger is Muhammad ﷺ. On this view the verse names two gifts, a book and the one who brings it, side by side.",
            "bn": "কাদ আনযালাল্লাহু ইলাইকুম যিকরা: আল্লাহ তোমাদের কাছে উপদেশ নাযিল করেছেন। পরের আয়াত শুরু হয় রাসূলান শব্দে, অর্থাৎ একজন রাসূল। তাবারী দুটি শব্দ একসঙ্গে ধরে আলোচনা করেন। তিনি সোজাসুজি জানান, এখানে উপদেশ আর রাসূল বলতে কী বোঝানো হয়েছে, তা নিয়ে ব্যাখ্যাকারদের মধ্যে মতভেদ আছে। প্রথম যে মত তিনি আনেন, তা সুদ্দীর: উপদেশ হলো কুরআন, আর রাসূল হলেন মুহাম্মাদ ﷺ। এ মতে আয়াতটি পাশাপাশি দুটি দানের নাম নেয়: একটি কিতাব, আর তা যিনি নিয়ে আসেন।"
          },
          {
            "en": "Ibn Zayd, also in at-Tabari, builds the case for the Qur'an from other verses. He said the Qur'an is a ruh, a spirit, from Allah, and recited 42:52. He recited this verse and said: the Qur'an. He recited 41:41, those who disbelieved in the reminder when it came to them, and said: in the Qur'an. He recited 15:9, We sent down the reminder, and said: the Qur'an. Then he summed up: it is the reminder, and it is the spirit. Al-Baghawi and Ibn Kathir's Arabic simply gloss the reminder as the Qur'an.",
            "bn": "ইবন যায়দ, তিনিও তাবারীর বর্ণনায়, অন্য আয়াত দিয়ে কুরআনের পক্ষে যুক্তি সাজান। তিনি বলেন, কুরআন আল্লাহর পক্ষ থেকে এক রূহ, আর পড়েন ৪২:৫২ আয়াত। তারপর এ আয়াত পড়ে বলেন: কুরআন। পড়েন ৪১:৪১, যারা উপদেশ আসার পর তা অস্বীকার করেছে, আর বলেন: কুরআনকে। পড়েন ১৫:৯, আমরাই উপদেশ নাযিল করেছি, আর বলেন: কুরআন। শেষে সারকথা টানেন: এটাই উপদেশ, এটাই রূহ। বাগাভী আর ইবন কাসীরের আরবি তাফসীর উপদেশের ব্যাখ্যা দেন সরাসরি কুরআন দিয়ে।"
          },
          {
            "en": "Ibn Kathir also cites 15:9 beside his gloss, and the English abridgement renders it as this Qur'an. Then at-Tabari records the second view in a single clause, under the words others said: the reminder is the Messenger himself. The English abridgement of Ibn Kathir, reaching 65:11, reports a related line: some said that the Messenger is the subject of what is being sent as a reminder, because the Messenger is the one that conveys the Dhikr. So one camp reads two things sent, and another reads one thing named twice.",
            "bn": "ইবন কাসীরও নিজের ব্যাখ্যার পাশে ১৫:৯ আয়াত উল্লেখ করেন, আর ইংরেজি সংক্ষিপ্ত সংস্করণে কথাটা দাঁড়ায়: এই কুরআন। এরপর তাবারী 'অন্যরা বলেছেন' বলে দ্বিতীয় মতটি এক বাক্যে আনেন: উপদেশ হলেন রাসূল নিজেই। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ ৬৫:১১-এ পৌঁছে কাছাকাছি একটি কথা জানায়: কেউ কেউ বলেছেন, উপদেশ হিসেবে যা পাঠানো হচ্ছে, রাসূলই তার বিষয়, কারণ যিকর তিনিই পৌঁছে দেন। তাহলে এক দল পড়েন দুটি পাঠানো জিনিস, অন্য দল পড়েন একই জিনিস, যার নাম এসেছে দুবার।"
          }
        ]
      },
      {
        "h": {
          "en": "One Gift Named Twice?",
          "bn": "এক দানের দুই নাম?"
        },
        "p": [
          {
            "en": "At-Tabari then gives his own choice. The correct view, he says, is that rasulan is a rendering of the reminder, an explanation of it, and that it is in the accusative because it refers back to the reminder by way of explanation. His paraphrase follows: Allah has sent down to you, O people of understanding, a reminder from Allah, by which He reminds you and alerts you to your share of faith in Allah and of acting in obedience to Him, a messenger who recites to you the verses of Allah.",
            "bn": "এরপর তাবারী নিজের পছন্দের মত জানান। তাঁর মতে সঠিক কথা হলো, রাসূলান শব্দটি উপদেশেরই তরজমা, তার ব্যাখ্যা। ব্যাখ্যা হিসেবে উপদেশের দিকেই ফিরে যায় বলে শব্দটি যবরযুক্ত। তারপর তিনি পুরো অর্থ নিজের ভাষায় বলেন: হে বোধসম্পন্ন মানুষেরা, আল্লাহ তোমাদের কাছে তাঁর পক্ষ থেকে উপদেশ নাযিল করেছেন। এর মাধ্যমে তিনি তোমাদের মনে করিয়ে দেন, আর আল্লাহর প্রতি ঈমান ও তাঁর আনুগত্যে আমলের ভাগ সম্পর্কে তোমাদের সজাগ করেন। সে উপদেশ একজন রাসূল, যিনি তোমাদের কাছে আল্লাহর আয়াত তিলাওয়াত করেন।"
          },
          {
            "en": "Al-Muyassar follows the same path in nearly the same words, and says it outright: this reminder is the Messenger, who recites to you the verses of Allah. The English abridgement of Ibn Kathir reports Ibn Jarir, that is at-Tabari, saying that what is correct is that the Messenger explains the reminder. Ma'arif al-Qur'an takes another road. It understands the verb arsala, sent, before rasulan, and calls this the simplest way to read the two verses: Allah has sent down to you a reminder, the Qur'an, and has also sent you a messenger.",
            "bn": "মুয়াসসার প্রায় একই শব্দে একই পথ ধরে, আর কথাটা সরাসরি বলে: এই উপদেশই রাসূল, যিনি তোমাদের কাছে আল্লাহর আয়াত পড়ে শোনান। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ ইবন জারীর, অর্থাৎ তাবারীর মত জানায়: সঠিক কথা হলো, রাসূল উপদেশের ব্যাখ্যা। মাআরিফুল কুরআন যায় অন্য পথে। রাসূলানের আগে সে উহ্য ধরে আরসালা ক্রিয়া, মানে পাঠিয়েছেন। তার মতে দুই আয়াত পড়ার এটাই সবচেয়ে সহজ উপায়: আল্লাহ তোমাদের কাছে উপদেশ, অর্থাৎ কুরআন নাযিল করেছেন, আর তোমাদের কাছে একজন রাসূলও পাঠিয়েছেন।"
          },
          {
            "en": "Ma'arif then reports, from Ruh al-Ma'ani, that some take the reminder to be the Prophet ﷺ himself, with messenger as its explanation, because his abundant remembrance of Allah made him remembrance in person. A footnote by Muhammad Taqi Usmani notes that this rests on dhikr meaning remembrance; read as reminder, messenger explains it easily, since the Prophet is a reminder to all mankind, and he says his translation follows that sense. The commentators leave these readings standing side by side, and this article does not choose between them.",
            "bn": "এরপর মাআরিফুল কুরআন রূহুল মাআনী থেকে জানায়, কেউ কেউ উপদেশ বলতে নবী ﷺ-কেই বোঝেন, আর রাসূল শব্দটি তার ব্যাখ্যা। কারণ আল্লাহর অজস্র জিকির তাঁকে বানিয়েছিল জিকিরের জীবন্ত রূপ। মুহাম্মাদ তাকী উসমানীর একটি পাদটীকা বলে, এ ব্যাখ্যা দাঁড়িয়ে আছে যিকর মানে আল্লাহর স্মরণ, এ ধারণার উপর। কিন্তু যিকরের আরেক অর্থ উপদেশ। সে অর্থে রাসূল শব্দটি সহজেই তার ব্যাখ্যা হয়, কেননা নবী ﷺ গোটা মানবজাতির জন্য উপদেশ। তিনি জানান, তাঁর অনুবাদ এ অর্থের উপরই দাঁড়ানো। তাফসীরকারেরা মতগুলো পাশাপাশি রেখে দিয়েছেন, এ লেখাও তাদের কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Turned Back on the Hearer",
          "bn": "ভেতরের দিকে ফেরানো সতর্কবাণী"
        },
        "p": [
          {
            "en": "The verse speaks of towns that defied the command of their Lord and His messengers, and of what Allah has prepared for them. It names no present-day town, nation or community, and it licenses nothing against any living person or people. Its command points the other way, at the believers themselves: so fear Allah. None of the commentaries fetched for this verse attaches a hadith to it, and this article brings none. The parallels Ibn Kathir draws on bringing people out of darkness into light belong to 65:11, and are left there.",
            "bn": "আয়াতটি বলে সেই জনপদগুলোর কথা, যারা নিজেদের রব ও তাঁর রাসূলদের হুকুম অমান্য করেছিল, আর আল্লাহ তাদের জন্য যা প্রস্তুত রেখেছেন তার কথা। এ আয়াত বর্তমানের কোনো শহর, জাতি বা সম্প্রদায়ের নাম নেয় না। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতিও দেয় না। এর হুকুম বরং উল্টো দিকে, ঈমানদারদের নিজেদের দিকে ফেরানো: অতএব আল্লাহকে ভয় করো। এ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, এ লেখাও কোনো হাদীস আনছে না। অন্ধকার থেকে আলোয় বের করে আনার প্রসঙ্গে ইবন কাসীর যেসব আয়াত টানেন, সেগুলো ৬৫:১১-এর, সেখানেই রইল।"
          },
          {
            "en": "What remains is a question about one's own mind. The towns did not lack messengers; 65:8 says they defied them. The believers addressed here have a reminder sent down to them, whether it is read as the Qur'an, as the Messenger, or as both. The verse calls them people of understanding before it gives the command, as if to say that understanding is proved by its answer. A reader can ask which command of Allah in his own house he knows well, and whether that knowing has yet become fear.",
            "bn": "বাকি থাকে নিজের বুদ্ধি নিয়ে একটি প্রশ্ন। জনপদগুলোর কাছে রাসূলের অভাব ছিল না। ৬৫:৮ আয়াত বলে, তারা রাসূলদের অমান্য করেছিল। এখানে যাদের ডাকা হচ্ছে, তাদের কাছে উপদেশ নাযিল হয়েছে, তা কুরআন হোক, রাসূল হোন, বা দুটোই। হুকুম দেওয়ার আগে আয়াত তাদের বোধসম্পন্ন বলে ডাকে, যেন বলতে চায়, বোধের প্রমাণ মেলে তার সাড়ায়। পাঠক নিজেকে জিজ্ঞেস করতে পারেন: নিজের ঘরে আল্লাহর কোন হুকুমটি আমি ভালো করেই জানি? আর সেই জানা কি এখনো ভয়ে পরিণত হয়েছে?"
          }
        ]
      }
    ]
  },
  "65:11": {
    "sections": [
      {
        "h": {
          "en": "Taqwa Asked in Return",
          "bn": "দানের জবাবে তাকওয়া"
        },
        "p": [
          {
            "en": "Rasulan yatlu 'alaykum ayati llah: a messenger reciting to you the verses of Allah. The verse opens in the middle of a sentence. Verse 65:10 told the believers to fear Allah and said that He has sent down to them a reminder; this first word carries that statement on. Ibn 'Ashur hears in the whole statement the reason for the command: the sending down of the Book is an immense benefit to them, and it deserves their thanks. So taqwa here answers a gift.",
            "bn": "রাসূলাই ইয়াতলূ আলাইকুম আয়াতিল্লাহ: একজন রাসূল, যিনি তোমাদের কাছে আল্লাহর আয়াত তিলাওয়াত করেন। আয়াতটি শুরু হয়েছে বাক্যের মাঝখান থেকে। ৬৫:১০ আয়াত মুমিনদের বলেছে আল্লাহকে ভয় করতে, আর জানিয়েছে যে তিনি তাদের প্রতি এক উপদেশ নাযিল করেছেন। এই প্রথম শব্দটি সে কথাকেই এগিয়ে নেয়। ইবন আশূর পুরো কথাটির মধ্যে আদেশের কারণ শোনেন: কিতাব নাযিল হওয়া তাদের জন্য বিরাট উপকার, আর সে জন্য তাদের শোকর পাওনা। তাকওয়া তাই এখানে চাওয়া হচ্ছে এক দানের জবাবে।"
          },
          {
            "en": "The 34 Arabic words then move in three steps. First comes what is happening, a recitation of clear verses. Next comes its aim, that those who believe and do righteous deeds be brought out of the darknesses into the light. Last comes a promise to anyone who believes and acts: Gardens, without end, and a provision made good. Ibn 'Ashur adds that the small word qad before the sending down, in 65:10, stirs people to look through this Book and to follow the Messenger's guidance.",
            "bn": "এরপর ৩৪টি আরবি শব্দ এগোয় তিনটি ধাপে। প্রথমে যা ঘটছে তার কথা: স্পষ্ট আয়াতের তিলাওয়াত। তারপর তার উদ্দেশ্য: যারা ঈমান আনে ও সৎকাজ করে, তাদের অন্ধকার থেকে আলোতে বের করে আনা। সবশেষে ওয়াদা, যে-ই ঈমান আনবে ও আমল করবে তার জন্য: অন্তহীন জান্নাত আর সুন্দর করে দেওয়া রিযিক। ইবন আশূর আরও বলেন, ৬৫:১০ আয়াতে নাযিলের কথার আগে বসা ছোট্ট শব্দ 'কাদ' মানুষকে নাড়া দেয়, যেন তারা এই কিতাব পাতা উল্টে দেখে আর রাসূল ﷺ-এর দেখানো পথে চলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Muhammad ﷺ, Jibril, or the Message",
          "bn": "কে এই রাসূল, তিনটি মত"
        },
        "p": [
          {
            "en": "How the messenger is joined to the reminder is treated in the reflection on 65:10. What this verse adds is the question of who the messenger is. Al-Qurtubi says that most take him to be Muhammad ﷺ, and Muqatil and Ibn 'Ashur say the same. Ibn 'Ashur explains the joining by how closely the two are bound: the messengership became a fact for him when the Qur'an came down to him. Ibn 'Atiyya, after listing many views, calls it the clearest to him that the reminder is the Qur'an and the messenger is Muhammad ﷺ.",
            "bn": "রাসূল শব্দটি উপদেশের সঙ্গে কীভাবে জুড়েছে, সে আলোচনা আছে ৬৫:১০ আয়াতের ভাবনায়। এ আয়াতে নতুন প্রশ্নটা হলো, এই রাসূল কে। কুরতুবী বলেন, অধিকাংশের মতে তিনি মুহাম্মাদ ﷺ। মুকাতিল আর ইবন আশূরও তা-ই বলেন। ইবন আশূর দুটির সম্পর্ক বোঝান ঘনিষ্ঠতা দিয়ে: তাঁর উপর কুরআন নাযিল হওয়ার সময়ই তাঁর রিসালাত বাস্তব রূপ পেয়েছে। ইবন আতিয়্যা অনেকগুলো মত সাজিয়ে শেষে বলেন, তাঁর কাছে সবচেয়ে স্পষ্ট এই যে উপদেশ হলো কুরআন আর রাসূল হলেন মুহাম্মাদ ﷺ।"
          },
          {
            "en": "A second view names the angel Jibril (AS). Al-Qurtubi and al-Mawardi report it from al-Kalbi, with the remark that both the reminder and the messenger are then things sent down. Az-Zamakhshari gives it first and explains: Jibril (AS) is described as reciting the verses of Allah, so sending him down amounts to sending down the reminder. Abu Hayyan does not accept the substitution, since the two words point to different realities. Ibn 'Ashur objects that Jibril (AS) is not fittingly described as reciting the verses to people. Al-Alusi records several ways of making the reading work.",
            "bn": "দ্বিতীয় মতে তিনি ফেরেশতা জিবরীল (আঃ)। কুরতুবী ও মাওয়ার্দী এটি কালবী থেকে বর্ণনা করেন, সঙ্গে এ কথাও যে তখন উপদেশ ও রাসূল দুটিই উপর থেকে নাযিল হওয়া। যামাখশারী এটিই আগে আনেন ও ব্যাখ্যা দেন: জিবরীল (আঃ)-এর পরিচয় দেওয়া হয়েছে আল্লাহর আয়াত তিলাওয়াতকারী হিসেবে, তাই তাঁকে নাযিল করা মানে উপদেশই নাযিল করা। আবু হাইয়ান এক শব্দের জায়গায় আরেকটিকে এভাবে বসানো মানেন না, কারণ দুটি শব্দ আলাদা দুই সত্তাকে বোঝায়। ইবন আশূরের আপত্তি হলো, জিবরীল (আঃ) মানুষের কাছে আয়াত তিলাওয়াত করেন, এমন বর্ণনা ঠিক খাটে না। আলূসী আবার এ মতকে দাঁড় করানোর কয়েকটি পথ উল্লেখ করেন।"
          },
          {
            "en": "A third view hears the word rasul as meaning a message, so that both words speak of the Qur'an. Ibn 'Atiyya reports it from a group of interpreters and says the usage exists in the speech of the Arabs. Abu Hayyan finds it weakened by what comes next, because reciting is ascribed to a message only as a figure of speech. Al-Qurtubi also allows the word to be a call: follow a messenger. No view is preferred here; in each, the verses of Allah are being recited to people.",
            "bn": "তৃতীয় মতে রাসূল শব্দের অর্থ এখানে বার্তা, ফলে দুটি শব্দই কুরআনের কথা বলছে। ইবন আতিয়্যা একদল তাফসীরকার থেকে এটি বর্ণনা করেন, আর বলেন, আরবদের কথায় এমন ব্যবহার আছে। আবু হাইয়ানের মতে পরের কথাটিই একে দুর্বল করে দেয়, কারণ বার্তা তিলাওয়াত করে, এ কথা কেবল রূপক অর্থেই বলা চলে। কুরতুবী আরেকটি সম্ভাবনাও রাখেন, শব্দটি এক আহ্বান: রাসূলকে অনুসরণ করো। এ লেখায় কোনো মতকে এগিয়ে রাখা হচ্ছে না; সব কটিতেই মানুষের সামনে আল্লাহর আয়াত তিলাওয়াত হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Verses Made Clear, Verses That Clarify",
          "bn": "স্পষ্ট আয়াত, স্পষ্টকারী আয়াত"
        },
        "p": [
          {
            "en": "One vowel divides the reciters here. Al-Qurtubi calls mubayyanat, with a fatha, the common reading: Allah has made the verses clear. Ibn 'Ashur names its reciters: Nafi', Ibn Kathir the reciter, Abu 'Amr, and Abu Bakr from 'Asim. Ibn 'Amir, Hafs, Hamza and al-Kisa'i read mubayyinat, with a kasra: verses that make clear to you the rulings you need. Al-Qurtubi adds that Abu 'Ubayd and Abu Hatim chose the first because of another verse, We have made the verses clear to you. Ibn 'Ashur says the two readings come to one meaning. We choose neither here.",
            "bn": "একটি স্বরচিহ্ন নিয়ে এখানে কারীদের পাঠ দুই রকম। কুরতুবী জানান, সাধারণ পাঠ মুবাইয়ানাত, যবর দিয়ে; অর্থ, আল্লাহ আয়াতগুলোকে স্পষ্ট করে দিয়েছেন। ইবন আশূর এ পাঠের কারীদের নাম দেন: নাফি, কারী ইবন কাসীর, আবু আমর, আর আসিম থেকে আবু বকর। ইবন আমির, হাফস, হামযা ও কিসাঈ পড়েন মুবাইয়িনাত, যের দিয়ে; অর্থ, যে আয়াত তোমাদের দরকারি বিধান তোমাদের কাছে স্পষ্ট করে দেয়। কুরতুবী আরও জানান, আবু উবাইদ ও আবু হাতিম প্রথম পাঠটি বেছে নিয়েছেন আরেক আয়াতের কারণে: আমি তোমাদের জন্য আয়াতগুলো স্পষ্ট করে দিয়েছি। ইবন আশূর বলেন, দুই পাঠ শেষে একই অর্থে গিয়ে মেলে। এ লেখায় কোনোটিকে বেছে নেওয়া হচ্ছে না।"
          },
          {
            "en": "What is such a recitation for? Tantawi, who takes the messenger to be the Prophet ﷺ, describes a recitation of reflection and understanding, followed by carrying out the rulings, manners and guidance the verses contain. Al-Biqa'i goes further into the person of the Prophet ﷺ: the Qur'an is his inward and he is its outward, for he has no word and no deed except by it. The answer 'A'isha (RA) gave about his character, recorded by Muslim (746), is quoted in the reflection on 68:4 and points the same way.",
            "bn": "এমন তিলাওয়াত কীসের জন্য? তানতাবী রাসূল বলতে নবী ﷺ-কেই বোঝেন। তাঁর বর্ণনায় এ তিলাওয়াত চিন্তা ও বোঝাপড়ার, যার পরে আসে আয়াতের বিধান, আদব ও হেদায়েত মেনে চলা। বিকাঈ নবী ﷺ-এর ব্যক্তিত্বের আরও ভেতরে যান: কুরআন তাঁর ভেতরের রূপ আর তিনি কুরআনের বাইরের রূপ, কারণ কুরআন ছাড়া তাঁর কোনো কথাও নেই, কাজও নেই। তাঁর চরিত্র নিয়ে আয়েশা (রাঃ) যে উত্তর দিয়েছিলেন, মুসলিমের বর্ণনায় (৭৪৬), তা উদ্ধৃত আছে ৬৮:৪ আয়াতের ভাবনায়। সেটিও একই দিকে ইশারা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Would Believers Need Bringing Out?",
          "bn": "মুমিনদের আবার অন্ধকার কীসের?"
        },
        "p": [
          {
            "en": "Those to be brought out are described as people who have already believed and done righteous deeds, so what darkness is left for them? Az-Zamakhshari answers by time. When the reminder was sent down they were not yet believers; they believed after it came and was conveyed. The purpose, then, was to gain for them the faith and good works they now have. Al-Alusi gives this answer too: people who were believers by the time this verse came down.",
            "bn": "যাদের বের করে আনা হবে, তাদের পরিচয়ই দেওয়া হয়েছে এমন মানুষ হিসেবে যারা আগেই ঈমান এনেছে আর সৎকাজ করেছে। তাহলে তাদের জন্য আর কোন অন্ধকার বাকি? যামাখশারী জবাব দেন সময়ের হিসাবে। উপদেশ যখন নাযিল হয়, তখনো তারা মুমিন হয়নি; তা আসার আর পৌঁছে দেওয়ার পরেই তারা ঈমান এনেছে। উদ্দেশ্য ছিল, আজ যে ঈমান ও নেক আমল তাদের আছে, তা যেন তারা পায়। আলূসীও এ জবাবটি আনেন: এরা সেই মানুষ, এ আয়াত নাযিলের সময় যারা মুমিন হয়ে গেছে।"
          },
          {
            "en": "Another answer looks to Allah's knowledge. Al-Qurtubi glosses the phrase as those for whom this had gone before in the knowledge of Allah, and az-Zamakhshari and al-Alusi allow the same: those known to be people who will believe. No reader can look into that knowledge, and nothing here tells anyone that the door is shut. Al-Qurtubi also relates from Ibn 'Abbas (RA) that the verse came down about the believers among the People of the Book, and al-Mawardi has this from al-Farra'. Neither gives a chain, so it is only mentioned here.",
            "bn": "আরেক জবাব তাকায় আল্লাহর জ্ঞানের দিকে। কুরতুবী কথাটির অর্থ করেন, আল্লাহর জ্ঞানে যাদের জন্য এটি আগেই স্থির ছিল। যামাখশারী ও আলূসীও এ অর্থের সুযোগ রাখেন: যাদের ব্যাপারে জানা ছিল যে তারা ঈমান আনবে। সে জ্ঞানে উঁকি দেওয়ার সাধ্য কোনো পাঠকের নেই, আর এখানে এমন কিছুই নেই যা কাউকে বলে তার দরজা বন্ধ। কুরতুবী ইবন আব্বাস (রাঃ) থেকে এ কথাও বর্ণনা করেন যে আয়াতটি নাযিল হয়েছে আহলে কিতাবের মুমিনদের ব্যাপারে; মাওয়ার্দী এটি এনেছেন ফাররা থেকে। দুজনের কেউই সনদ দেননি, তাই এখানে শুধু উল্লেখটুকুই থাকল।"
          },
          {
            "en": "Ibn 'Ashur adds a point about scope. The reminder was sent to bring all people out of the darknesses of unbelief and corrupt deeds. The believers are named because they are the ones who benefited, and naming them shows care for them; it does not limit the purpose to them. Al-Biqa'i sees work still to be done inside the believer: darknesses of the self and base traits of character, from which the Qur'an brings people as they take on its character. On his reading they have already walked out of unbelief, and the bringing out goes on.",
            "bn": "ইবন আশূর পরিধি নিয়ে একটি কথা যোগ করেন। উপদেশ নাযিল হয়েছে সব মানুষকে কুফর ও নষ্ট আমলের অন্ধকার থেকে বের করে আনতে। মুমিনদের নাম এসেছে কারণ উপকারটা তারাই নিয়েছে, আর নাম নেওয়ায় তাদের প্রতি যত্ন প্রকাশ পায়; উদ্দেশ্য এতে তাদের মধ্যে আটকে যায় না। বিকাঈ মুমিনের ভেতরেও কাজ বাকি দেখেন: নফসের অন্ধকার আর নিচু স্বভাব, যেখান থেকে মানুষ বেরিয়ে আসে কুরআনের চরিত্র নিজের মধ্যে ধারণ করতে করতে। তাঁর ব্যাখ্যায় কুফর থেকে তারা আগেই বেরিয়ে এসেছে, আর বের করে আনার কাজ এরপরও চলতে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Naming the Dark, Naming Light",
          "bn": "অন্ধকার ও আলোর নানা নাম"
        },
        "p": [
          {
            "en": "The commentators name this darkness in different words. At-Tabari says unbelief, and the light is faith. As-Sa'di sets unbelief, ignorance and disobedience against knowledge, faith and obedience. Al-Mawardi adds falsehood to truth, and a view about rulings replaced by later ones. None of them counts grief, depression or illness here. We would add that a reader in such a night has not failed in faith, and may ask for light in the words quoted below. Why the darknesses are plural and the light single is taken up in the reflections on 2:257 and 14:1.",
            "bn": "এই অন্ধকারের নাম তাফসীরকারেরা নানা শব্দে দেন। তাবারী বলেন কুফর, আর আলো হলো ঈমান। সা'দী কুফর, অজ্ঞতা ও নাফরমানির বিপরীতে রাখেন ইলম, ঈমান ও আনুগত্য। মাওয়ার্দী যোগ করেন বাতিল থেকে হক, আর আরেকটি মত, যা পরের বিধানে আগের বিধান বদলে যাওয়া নিয়ে। শোক, বিষণ্নতা বা অসুখকে তাঁদের কেউই এখানে অন্ধকার বলে গোনেননি। আমরা নিজেরা যোগ করি: এমন রাত যে পাঠকের যাচ্ছে, তাঁর ঈমান ব্যর্থ হয়নি, আর নিচে উদ্ধৃত দোয়ার কথায় তিনিও আলো চাইতে পারেন। অন্ধকার কেন বহুবচনে আর আলো কেন একবচনে, সে আলোচনা আছে ২:২৫৭ ও ১৪:১ আয়াতের ভাবনায়।"
          },
          {
            "en": "Who does the bringing out? Abu Hayyan says the pronoun may return to Allah, to the Messenger ﷺ, or to the reminder itself. Al-Qurtubi, who reads it of the Messenger, explains why the act can be ascribed to him: faith is gained by obeying him. Ibn Kathir turns to what was revealed. Allah called it a light because guidance comes through it, he says, just as He called it a spirit because hearts come to life through it, and he quotes 42:52, where both names meet.",
            "bn": "বের করে আনার কাজটি কার? আবু হাইয়ান বলেন, সর্বনামটি ফিরতে পারে আল্লাহর দিকে, রাসূল ﷺ-এর দিকে, কিংবা খোদ উপদেশের দিকে। কুরতুবী একে রাসূল ﷺ-এর কাজ হিসেবে পড়েন, আর কারণ দেখান কেন কাজটি তাঁর নামে বলা যায়: তাঁর আনুগত্যেই ঈমান মেলে। ইবন কাসীর ফেরেন নাযিল হওয়া ওহীর দিকে। তিনি বলেন, আল্লাহ একে নূর বলেছেন কারণ এর মাধ্যমে হেদায়েত আসে, যেমন একে রূহ বলেছেন কারণ এর মাধ্যমে অন্তর প্রাণ পায়। এরপর তিনি আনেন ৪২:৫২ আয়াত, যেখানে দুটি নামই একসঙ্গে আছে।"
          },
          {
            "en": "These are descriptions of states a person can be in and can leave. The verse points at no living person, family or community, and it licenses nothing against anyone. It gives a believer no lamp for searching out the darkness in other people. The means it names is a recitation that anyone may hear. A reader who recognises any of these darknesses within has recognised the very place this verse says people are brought out from.",
            "bn": "এগুলো মানুষের অবস্থার বর্ণনা, যে অবস্থায় মানুষ পড়ে, আবার ছেড়েও আসে। আয়াতটি জীবিত কোনো মানুষ, পরিবার বা সম্প্রদায়ের দিকে আঙুল তোলে না, কারও বিরুদ্ধে কোনো কিছুর অনুমতিও দেয় না। অন্যের ভেতরের অন্ধকার খুঁজে বেড়ানোর বাতি এটি মুমিনের হাতে তুলে দেয়নি। যে উপায়ের কথা এখানে বলা হয়েছে তা হলো তিলাওয়াত, যা যে কেউ শুনতে পারে। পাঠক যদি এসব অন্ধকারের কোনোটি নিজের মধ্যে চিনতে পারেন, তবে তিনি চিনেছেন ঠিক সেই জায়গা, যেখান থেকে মানুষকে বের করে আনার কথাই আয়াতটি বলছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer Taught Beside the Tashahhud",
          "bn": "তাশাহহুদের পাশে শেখানো এক দোয়া"
        },
        "p": [
          {
            "en": "None of the commentaries read here names a hadith for this verse, but its phrase lives in a supplication Abu Dawud records (969) as taught by the Prophet ﷺ, giving no grading. The reflection on 46:15 gives its gist; the link to this surah is our own. In the prayer, the request for light stands between mended relations and a blessing on wives and children. Surat at-Talaq speaks to a household being divided. Someone who cannot repair a marriage can still ask to be led out of the dark in speaking, paying, waiting and parting.",
            "bn": "এখানে পড়া তাফসীরগুলোর কোনোটিই এ আয়াতের জন্য কোনো হাদীসের নাম নেয়নি। তবে আয়াতের কথাটি বেঁচে আছে নবী ﷺ-এর শেখানো এক দোয়ায়, যা আবু দাউদ বর্ণনা করেছেন (৯৬৯), কোনো মান উল্লেখ না করে। এর সারকথা আছে ৪৬:১৫ আয়াতের ভাবনায়; এ সূরার সঙ্গে মিলটা আমাদের নিজেদের টানা। সেই দোয়ায় অন্ধকার থেকে আলোয় আসার আবেদনটি বসেছে ঠিক হওয়া সম্পর্ক আর স্ত্রী-সন্তানের বরকতের মাঝখানে। সূরা তালাক কথা বলে ভাগ হতে থাকা এক সংসারের সঙ্গে। যিনি দাম্পত্য জোড়া লাগাতে পারছেন না, তিনিও চাইতে পারেন, কথায়, খরচে, অপেক্ষায় আর বিদায়ে তিনি যেন অন্ধকার থেকে বেরিয়ে আসেন।"
          },
          {
            "en": "After an opening on sitting in prayer, left out here, Ibn Mas'ud (RA) says: \"He used to teach us also some other words, but he did not teach them as he taught us the tashahhud: O Allah, join our hearts, mend our social relationship, guide us to the path of peace, bring us from darkness to light, save us from obscenities, outward or inward, and bless our ears, our eyes, our hearts, our wives, our children, and relent toward us; Thou art the Relenting, the Merciful. And make us grateful for Thy blessing and make us praise it while accepting it and give it to us in full.\"",
            "bn": "শুরুতে নামাযে বসা নিয়ে কিছু কথা আছে, তা এখানে বাদ রাখা হলো; এরপর ইবন মাসউদ (রাঃ) বলেন: \"তিনি আমাদের আরও কিছু কথা শেখাতেন, তবে তাশাহহুদ যেভাবে শেখাতেন সেভাবে নয়: হে আল্লাহ, আমাদের অন্তরগুলো জুড়ে দিন, আমাদের পরস্পরের সম্পর্ক ঠিক করে দিন, আমাদের শান্তির পথগুলো দেখান, অন্ধকার থেকে আলোতে এনে আমাদের বাঁচান, প্রকাশ্য ও গোপন সব অশ্লীলতা থেকে আমাদের দূরে রাখুন। বরকত দিন আমাদের কানে, চোখে, অন্তরে, আমাদের স্ত্রীদের মধ্যে ও সন্তানদের মধ্যে। আমাদের তওবা কবুল করুন, নিশ্চয় আপনিই তওবা কবুলকারী, পরম দয়ালু। আমাদের আপনার নিয়ামতের শোকরগুজার বানান, যেন আমরা তার প্রশংসা করি ও তা গ্রহণ করি, আর তা আমাদের উপর পূর্ণ করে দিন\" (আমাদের অনুবাদ)।"
          }
        ]
      },
      {
        "h": {
          "en": "Entering Singly, Staying Together",
          "bn": "ঢোকা একা একা, থাকা সবাই মিলে"
        },
        "p": [
          {
            "en": "Wa man yu'min billahi wa ya'mal salihan: and whoever believes in Allah and does righteousness. Salihan is indefinite, and Ibn 'Ashur reads it as general: all the righteous deeds firmly commanded. As-Sa'di includes the obligatory and the recommended. The verb that follows is read two ways: al-Qurtubi notes that Nafi' and Ibn 'Amir have nudkhilhu, We shall admit him, and the rest yudkhilhu, He will admit him. Either way, the admitting is His.",
            "bn": "ওয়া মাই ইউ'মিম বিল্লাহি ওয়া ইয়া'মাল সালিহান: আর যে আল্লাহর প্রতি ঈমান আনে ও সৎকাজ করে। সালিহান শব্দটি অনির্দিষ্ট, ইবন আশূর তাই একে ব্যাপক অর্থে পড়েন: দৃঢ়ভাবে আদেশ করা সব নেক আমল। সা'দী ফরয-ওয়াজিব আর মুস্তাহাব দুটিই এর মধ্যে ধরেন। পরের ক্রিয়াটির পাঠ দুই রকম। কুরতুবী জানান, নাফি ও ইবন আমির পড়েন নুদখিলহু, 'আমরা তাকে প্রবেশ করাব', বাকিরা পড়েন ইউদখিলহু, 'তিনি তাকে প্রবেশ করাবেন'। যেভাবেই পড়া হোক, প্রবেশ করান তিনিই।"
          },
          {
            "en": "Then the number shifts. The believer is one, him; those abiding are many, khalidin; and the provision is again for one, lahu. Abu Hayyan explains it by the word man, singular in form and able to carry a plural sense. Al-Biqa'i adds that the singular shows that nobody's faith or reward waits on a partner, and the plural is good news that those who enter are many. At-Tabari says of abadan that they do not die there and never leave. The caller's announcement in Muslim (2837), quoted at 44:56, likewise promises life without death.",
            "bn": "এরপর বচন বদলায়। যে ঈমান আনে সে একজন; যারা থাকবে তারা অনেক, খালিদীন; আবার রিযিক একজনের জন্য, লাহু। আবু হাইয়ান এর ব্যাখ্যা দেন 'মান' শব্দ দিয়ে, যা রূপে একবচন অথচ বহুবচনের অর্থও ধরতে পারে। বিকাঈ এতে আরও কিছু শোনেন: একবচন দেখায়, কারও ঈমান বা প্রতিদান কোনো সঙ্গীর অপেক্ষায় আটকে থাকে না, আর বহুবচন সুসংবাদ দেয় যে প্রবেশকারীরা সংখ্যায় অনেক। 'আবাদান' শব্দে তাবারী বলেন, সেখানে তারা মরবে না, কখনো বেরও হবে না। মুসলিমের হাদীসে (২৮৩৭) ঘোষণাকারীর যে ডাক ৪৪:৫৬ আয়াতের ভাবনায় উদ্ধৃত, তাতেও আছে মৃত্যুহীন জীবনের ওয়াদা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Provision Called Good",
          "bn": "যে রিযিক আল্লাহ সুন্দর করেছেন"
        },
        "p": [
          {
            "en": "Qad ahsana llahu lahu rizqan: Allah has made good for him a provision. At-Tabari explains it as provision made wide for him in the Gardens, the food and drink there and all else prepared for His friends, and made pleasant for them. Al-Baghawi says it is the Garden whose bliss is never cut off. Ar-Razi records, as something said, that it is obedience in this world and reward in the next, and compares the prayer of 2:201 for good in both.",
            "bn": "কাদ আহসানাল্লাহু লাহু রিযকা: আল্লাহ তার জন্য রিযিক সুন্দর করে রেখেছেন। তাবারী এর অর্থ করেন, জান্নাতে তার জন্য রিযিক প্রশস্ত করা হয়েছে: সেখানকার খাবার, পানীয় আর তাঁর বন্ধুদের জন্য তৈরি বাকি সবকিছু, যা তাদের জন্য মনোরম করে দেওয়া হয়েছে। বাগাভী বলেন, এ হলো সেই জান্নাত যার নিয়ামত কখনো ফুরায় না। রাযী 'বলা হয়েছে' বলে আরেক মত উল্লেখ করেন: দুনিয়ায় আনুগত্য আর আখিরাতে সওয়াব। তুলনা টানেন ২:২০১ আয়াতের সেই দোয়ার সঙ্গে, যেখানে দুই জায়গারই কল্যাণ চাওয়া হয়।"
          },
          {
            "en": "Ibn 'Ashur and Tantawi define provision as everything a person benefits from, and take its indefinite form as a sign of greatness. Az-Zamakhshari hears wonder in the sentence, a magnifying of what the believer is given. Al-Biqa'i quotes al-Qushayri on what makes provision good: it is enough, neither so short that a person's affairs stall nor so much that greed for it keeps him from enjoying what he has. Hearts have such a provision too, al-Qushayri says, a state they can carry without falling short or being put at risk.",
            "bn": "ইবন আশূর ও তানতাবীর সংজ্ঞায় রিযিক হলো মানুষ যা কিছু থেকে উপকার পায়, আর শব্দটির অনির্দিষ্ট রূপে তাঁরা দেখেন বড়ত্বের ইশারা। যামাখশারী বাক্যটিতে বিস্ময় শোনেন, মুমিনকে যা দেওয়া হলো তাকে বড় করে দেখানো। রিযিক কীসে সুন্দর হয়, তা নিয়ে বিকাঈ কুশাইরীর কথা আনেন: যা যথেষ্ট। এত কম নয় যে কাজকর্ম থেমে যায়, এত বেশিও নয় যে লোভের টানে হাতের জিনিসটাই ভোগ করা হয় না। কুশাইরী বলেন, অন্তরেরও এমন রিযিক আছে: এমন এক অবস্থা, যা সে বইতে পারে, ঘাটতিতেও পড়ে না, ঝুঁকিতেও না।"
          },
          {
            "en": "The surah has used this root before. In 65:3 Allah provides for the one who fears Him from where he does not expect, and 65:7 speaks to the man whose provision has been narrowed. Here, near the close, the provision is good and the home has no end. Someone counting out a small maintenance payment, or waiting for one, is not told that money does not matter. As we read it, the passage says where the recited verses lead. What can be done tonight is small: hear one clear verse, and do the next right thing it asks.",
            "bn": "সূরাটিতে এ শব্দের মূল আগেও এসেছে। ৬৫:৩ আয়াতে আল্লাহ তাঁকে ভয় করা মানুষকে রিযিক দেন এমন জায়গা থেকে, যা সে ভাবেওনি। ৬৫:৭ কথা বলে সেই মানুষকে নিয়ে, যার রিযিক সংকীর্ণ করা হয়েছে। আর এখানে, সূরার শেষ প্রান্তে, রিযিকটি সুন্দর আর ঘরটির শেষ নেই। যিনি গুনে গুনে সামান্য খোরপোশ দিচ্ছেন, কিংবা তার অপেক্ষায় আছেন, তাঁকে বলা হচ্ছে না যে টাকার কোনো দাম নেই। আমরা যেভাবে বুঝি, বলা হচ্ছে তিলাওয়াত করা এ আয়াতগুলো কোথায় নিয়ে যায়। আজ রাতে তাঁর করার কাজটুকু ছোট: একটি স্পষ্ট আয়াত শোনা, আর তা যে পরের সঠিক কাজটি চায়, সেটি করা।"
          }
        ]
      }
    ]
  },
  "65:12": {
    "sections": [
      {
        "h": {
          "en": "Where the Surah Lifts Its Gaze",
          "bn": "সূরা যেখানে চোখ তুলে তাকায়"
        },
        "p": [
          {
            "en": "Allahu alladhi khalaqa sab'a samawatin wa mina al-ardi mithlahunna: it is Allah who created seven heavens, and of the earth their like. This is the last verse of Surat at-Talaq, coming after rulings on divorce, the waiting period, housing, maintenance and nursing. Ibn Kathir opens his comment by saying that Allah is here informing of His complete power and immense dominion, so that this becomes a motive to revere the upright religion He has legislated. On his reading, the verse about the heavens stands in the service of the rulings before it.",
            "bn": "আল্লাহুল্লাযী খালাকা সাব‘আ সামাওয়াতিন ওয়া মিনাল আরদি মিসলাহুন্না: আল্লাহই সাতটি আসমান সৃষ্টি করেছেন, আর যমীন থেকেও সেগুলোর মতো। সূরা তালাকের এটিই শেষ আয়াত। এর আগে এসেছে তালাক, ইদ্দত, থাকার ব্যবস্থা, খরচ আর শিশুকে দুধ খাওয়ানোর বিধান। ইবন কাসীর তাঁর ব্যাখ্যা শুরু করেন এই বলে যে, আল্লাহ এখানে নিজের পূর্ণ কুদরত আর বিশাল রাজত্বের খবর দিচ্ছেন, যাতে মানুষ তাঁর দেওয়া সরল দীনকে সম্মান করতে উদ্বুদ্ধ হয়। তাঁর পাঠে আসমানের এই আয়াত আগের বিধানগুলোরই কাজে লাগে।"
          },
          {
            "en": "The other commentators frame the opening differently. At-Tabari hears a contrast: it is Allah who created seven heavens, not the gods and idols the polytheists worship, which cannot create anything. Al-Qurtubi says the verse shows the perfection of His power, and that He is able to raise the dead and bring them to account. Ibn Kathir sets two verses beside the first clause: the words of Nuh (AS) in 71:15, do you not see how Allah created seven heavens in layers, and 17:44, the seven heavens and the earth and whoever is in them glorify Him.",
            "bn": "অন্য তাফসীরকারেরা শুরুটা পড়েন অন্যভাবে। তাবারী এখানে একটা তুলনা শোনেন: সাতটি আসমান সৃষ্টি করেছেন আল্লাহ, মুশরিকরা যেসব দেবতা আর মূর্তির পূজা করে সেগুলো নয়, কারণ ওরা কিছুই সৃষ্টি করতে পারে না। কুরতুবী বলেন, আয়াতটি তাঁর কুদরতের পূর্ণতা দেখায়, আর দেখায় যে তিনি মৃতকে আবার উঠিয়ে হিসাব নিতে সক্ষম। প্রথম বাক্যাংশের পাশে ইবন কাসীর দুটি আয়াত রাখেন। একটি ৭১:১৫, যেখানে নূহ (আঃ) তাঁর কওমকে বলেন: তোমরা কি দেখো না, আল্লাহ কীভাবে স্তরে স্তরে সাত আসমান বানিয়েছেন? অন্যটি ১৭:৪৪: সাত আসমান, যমীন আর এগুলোর ভেতরে যারা আছে, সবাই তাঁর তাসবীহ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Like: Number or Arrangement?",
          "bn": "মিসলাহুন্না: সংখ্যায়, না বিন্যাসে?"
        },
        "p": [
          {
            "en": "Al-Qurtubi starts from what is agreed. There is no disagreement, he says, that the heavens are seven, each above the next, as the hadith of the Night Journey and other reports show. Wa mina al-ardi mithlahunna then means seven earths. On how they are arranged he records two views. The first, which he gives as the view of the majority, is seven earths in layers, each above the next, with a distance between every two earths like the distance between two heavens, and inhabitants from Allah's creation on each.",
            "bn": "কুরতুবী শুরু করেন সর্বসম্মত কথা দিয়ে। তিনি বলেন, আসমান যে সাতটি এবং একটির উপর আরেকটি, এ নিয়ে কোনো মতভেদ নেই। মি‘রাজের হাদিস ও অন্যান্য বর্ণনা তা-ই দেখায়। তাহলে ওয়া মিনাল আরদি মিসলাহুন্না মানে সাতটি যমীন। এগুলোর বিন্যাস নিয়ে তিনি দুই মত উল্লেখ করেন। প্রথম মতকে তিনি জমহুর বা অধিকাংশের মত বলেন। সে মতে সাতটি যমীন স্তরে স্তরে সাজানো, প্রতিটি আরেকটির উপরে। দুই আসমানের মাঝে যতটা দূরত্ব, দুই যমীনের মাঝেও ততটা, আর প্রতিটি যমীনে আল্লাহর সৃষ্টির মধ্য থেকে বাসিন্দা আছে।"
          },
          {
            "en": "The second view is ad-Dahhak's: seven earths, but laid upon each other with no gaps between them, unlike the heavens. Al-Qurtubi judges the first view sounder, because reports in at-Tirmidhi, an-Nasa'i and others point to it. He then adds a third view, which al-Kalbi relates from Abu Salih from Ibn Abbas (RA): seven earths spread out, not stacked, with seas dividing them and the sky shading them all. He records al-Mawardi weighing whether, on each picture, the call of Islam would bind anyone on the other earths, and closes: Allah knows best what He has kept to Himself.",
            "bn": "দ্বিতীয় মতটি দাহহাকের। যমীন সাতটিই, তবে একটির উপর আরেকটি এমনভাবে চাপানো যে মাঝে কোনো ফাঁক নেই, আসমানের মতো নয়। কুরতুবী প্রথম মতকে বেশি সঠিক মনে করেন, কারণ তিরমিযী, নাসাঈ ও অন্যান্য গ্রন্থের বর্ণনা সেদিকেই ইঙ্গিত করে। এরপর তিনি তৃতীয় একটি মত আনেন, যা কালবী আবু সালিহের সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন। সে মতে সাতটি যমীন পাশাপাশি বিছানো, স্তূপ করা নয়। সাগর এগুলোকে আলাদা করে রেখেছে, আর আকাশ সবগুলোর উপর ছায়া দেয়। প্রতিটি ছবিতে অন্য যমীনের কারও উপর ইসলামের দাওয়াত বর্তায় কি না, মাওয়ার্দীর সেই বিচারও তিনি তুলে আনেন। শেষে বলেন: আল্লাহ যা নিজের জ্ঞানে রেখে দিয়েছেন, তা তিনিই ভালো জানেন।"
          },
          {
            "en": "Others place the likeness elsewhere. Al-Baghawi glosses mithlahunna with a two-word addition: in number. At-Tabari locates it in what the earths contain: He created of the earth their like, because in each of them there is creation as there is in the heavens. Ibn Kathir reads it as seven as well, and rejects a further reading. Whoever took the seven to mean seven climes, he says, went far from the mark, strained the sense, and went against the Qur'an and the hadith without support. The Muyassar keeps to the plain gloss that He created seven earths.",
            "bn": "কেউ কেউ সাদৃশ্যটা খোঁজেন অন্য জায়গায়। বাগাভী মিসলাহুন্না শব্দের পাশে দুই শব্দের একটা ব্যাখ্যা জুড়ে দেন: সংখ্যায়। তাবারী সাদৃশ্য দেখেন যমীনগুলোর ভেতরের জিনিসে। তাঁর মতে আল্লাহ যমীন থেকেও আসমানের মতো সৃষ্টি করেছেন, কারণ আসমানে যেমন সৃষ্টি আছে, প্রতিটি যমীনেও তেমনি আছে। ইবন কাসীরও একে সাতটিই পড়েন, আর আরেকটি পাঠ নাকচ করেন। তাঁর ভাষায়, যে এই সাতকে সাতটি ভূখণ্ড বা ইকলীম ধরেছে, সে লক্ষ্য থেকে অনেক দূরে সরে গেছে, অর্থ টেনে বাড়িয়েছে, আর কোনো দলিল ছাড়াই কুরআন ও হাদিসের বিরোধিতা করেছে। মুয়াসসার সোজা কথায় থামে: তিনি সাতটি যমীন সৃষ্টি করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions the Text Leaves Open",
          "bn": "যে প্রশ্ন আয়াত খোলা রাখে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an asks what a curious reader would ask. Are the earths stacked in layers or separate, with distance between them as between the heavens? Do creatures live on each, with air and atmosphere? The Qur'an, it answers, is silent on these questions. Traditions exist, but the leading hadith authorities disagree about them: some scholars authenticated them, others graded them fabricated. None of our religious or worldly needs depends on settling this, and nobody will be questioned about it in the grave or at the Resurrection.",
            "bn": "মাআরিফুল কুরআন সেই প্রশ্নগুলোই তোলে, যা কৌতূহলী পাঠকের মনে আসে। যমীনগুলো কি স্তরে স্তরে সাজানো, নাকি আলাদা আলাদা? আসমানের মতো এগুলোর মাঝেও কি দূরত্ব আছে? প্রতিটিতে কি আলাদা প্রাণী থাকে, সেখানে কি বাতাস আর আবহমণ্ডল আছে? তার জবাব হলো, এসব প্রশ্নে কুরআন নীরব। এ বিষয়ে কিছু বর্ণনা আছে, তবে হাদিসের শীর্ষ ইমামেরা সেগুলোর বিশুদ্ধতা নিয়ে একমত নন। কেউ সেগুলোকে সহীহ বলেছেন, কেউ বানোয়াট বলেছেন। আমাদের দীন বা দুনিয়ার কোনো প্রয়োজন এর মীমাংসার উপর নির্ভর করে না। কবরে বা কিয়ামতে এ নিয়ে কাউকে প্রশ্নও করা হবে না।"
          },
          {
            "en": "So it names what it calls the safest position: to believe that there are seven earths as there are seven heavens, created by Allah's power, since that much the Qur'an mentions. It credits the pious predecessors with a rule: leave unexplained what Allah has left unexplained, where no ruling or need is at stake. The earliest reports show the same reserve. At-Tabari and Ibn Kathir both relate, through Mujahid, that Ibn Abbas (RA) said of this verse: were I to tell you its interpretation you would disbelieve, and your disbelief would be your denying it.",
            "bn": "তাই মাআরিফুল কুরআন যাকে সবচেয়ে নিরাপদ অবস্থান বলে, তা হলো এই বিশ্বাস রাখা যে, যেমন সাতটি আসমান আছে, তেমনি সাতটি যমীনও আছে, আল্লাহ নিজের কুদরতে সেগুলো বানিয়েছেন। কুরআন এটুকুই বলেছে। পূর্বসূরি নেককারদের একটা নীতিও সে উল্লেখ করে: আল্লাহ যা অস্পষ্ট রেখেছেন, তা অস্পষ্টই থাকতে দাও। তবে তা সেখানেই, যেখানে কোনো বিধান বা প্রয়োজন জড়িত নয়। একই রকম সংযম দেখা যায় একেবারে প্রথম যুগের বর্ণনায়। তাবারী ও ইবন কাসীর দুজনেই মুজাহিদের সূত্রে বর্ণনা করেন, ইবন আব্বাস (রাঃ) এ আয়াত সম্পর্কে বলেছিলেন: আমি যদি তোমাদের এর ব্যাখ্যা বলি, তোমরা কুফরি করবে, আর তোমাদের কুফরি হবে একে অস্বীকার করা।"
          },
          {
            "en": "At-Tabari also relies on a report through Abu ad-Duha from Ibn Abbas (RA): in every earth there is the like of Ibrahim (AS), and the like of the creation on this earth. Ibn Kathir gives a fuller version from al-Bayhaqi, with al-Bayhaqi's own verdict: its chain to Ibn Abbas is sound, yet it is highly anomalous, and he knew of no corroboration for Abu ad-Duha in it. Ibn Kathir also brings a report from Ibn Abi ad-Dunya about a white land in the west, and calls it mursal and very munkar.",
            "bn": "তাবারী আবুদ দুহার সূত্রে ইবন আব্বাস (রাঃ) থেকে আরেকটি বর্ণনার উপরও ভর দেন: প্রতিটি যমীনে ইবরাহীম (আঃ)-এর মতো কেউ আছেন, আর এই যমীনের সৃষ্টির মতো সৃষ্টি আছে। ইবন কাসীর বায়হাকী থেকে এর আরও বিস্তারিত রূপ আনেন, তারপর বায়হাকীর নিজের রায়ও উদ্ধৃত করেন। রায়টি এই: ইবন আব্বাস পর্যন্ত এর সনদ সহীহ, কিন্তু বর্ণনাটি একেবারেই শায, আর এ বিষয়ে আবুদ দুহার কোনো সমর্থক বর্ণনাকারী তাঁর জানা নেই। পশ্চিমের এক সাদা ভূমি নিয়ে ইবন আবিদ দুনইয়ার একটি বর্ণনাও ইবন কাসীর আনেন, এবং একে মুরসাল ও অত্যন্ত মুনকার বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hand-Span Down to Seven",
          "bn": "এক বিঘত থেকে সাত যমীন"
        },
        "p": [
          {
            "en": "For the number itself, Ibn Kathir points to a hadith he says is in both Sahihs. Al-Bukhari records it in his Sahih (2453), and this is its wording. Abu Salama had a dispute with some people over land, and he mentioned it to Aisha (RA). She said: O Abu Salama, keep away from the land, for the Prophet ﷺ said: whoever wrongfully takes a hand-span of land will have it put around his neck from seven earths. Al-Bukhari also records, from Ibn Umar (RA) (2454): whoever takes any of the land without right will be sunk on the Day of Resurrection down to seven earths.",
            "bn": "সংখ্যার পক্ষে ইবন কাসীর এমন একটি হাদিসের দিকে ইঙ্গিত করেন, যা তাঁর ভাষায় দুই সহীহ গ্রন্থেই আছে। বুখারী তাঁর সহীহ গ্রন্থে (২৪৫৩) তা বর্ণনা করেছেন, আর তার ভাষ্য এই। আবু সালামার সঙ্গে কিছু লোকের জমি নিয়ে বিবাদ ছিল। তিনি আয়েশা (রাঃ)-কে তা জানালেন। আয়েশা (রাঃ) বললেন: হে আবু সালামা, জমি থেকে দূরে থাকো, কারণ নবী ﷺ বলেছেন: যে অন্যায়ভাবে এক বিঘত জমি নেয়, সাতটি যমীন পর্যন্ত তা তার গলায় পরিয়ে দেওয়া হবে। বুখারী ইবন উমার (রাঃ) থেকেও বর্ণনা করেছেন (২৪৫৪): যে অন্যায়ভাবে জমির কোনো অংশ নেয়, কিয়ামতের দিন তাকে সাতটি যমীন পর্যন্ত ধসিয়ে দেওয়া হবে।"
          },
          {
            "en": "Al-Qurtubi cites the same warning from Sahih Muslim through Sa'id ibn Zayd, mentions a like report from Aisha (RA), and calls a wording from Abu Hurayra clearer than both. The hadith itself does not mention this verse; the commentators bring it as evidence that the earths, like the heavens, are seven. Yet it also hands the reader of a vast verse a small and exact warning. The scale it uses is not the heavens but a hand-span of someone else's ground, and the punishment it names reaches through all the earths the verse has just counted.",
            "bn": "কুরতুবী একই সতর্কবাণী সহীহ মুসলিম থেকে সাঈদ ইবন যায়দের সূত্রে উদ্ধৃত করেন। আয়েশা (রাঃ)-এর অনুরূপ বর্ণনার কথাও বলেন, আর আবু হুরায়রার একটি ভাষ্যকে দুটির চেয়েও স্পষ্ট বলেন। হাদিসটিতে এ আয়াতের উল্লেখ নেই। তাফসীরকারেরা একে আনেন এ কথার প্রমাণ হিসেবে যে, আসমানের মতো যমীনও সাতটি। তবু বিশাল এক আয়াতের পাঠকের হাতে হাদিসটি তুলে দেয় ছোট ও নিখুঁত এক সতর্কবাণী। এর মাপকাঠি আসমান নয়, অন্যের জমির এক বিঘত। আর যে শাস্তির কথা বলে, তা আয়াতে গোনা সবগুলো যমীন পর্যন্ত পৌঁছে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Command Descending Among Them",
          "bn": "তাদের মাঝে নেমে আসা আদেশ"
        },
        "p": [
          {
            "en": "Yatanazzalu al-amru baynahunna: the command descends among them. At-Tabari explains it as the command of Allah coming down between the seventh heaven and the seventh earth, and he cites Mujahid for the same span, between the seventh earth and the seventh heaven. Al-Qurtubi gives Mujahid's line as the command descending from the seven heavens to the seven earths, and adds al-Hasan's: between every two heavens there is an earth and a command. Al-Baghawi says it comes down with revelation, from the seventh heaven to the lowest earth.",
            "bn": "ইয়াতানাযযালুল আমরু বাইনাহুন্না: সেগুলোর মাঝে আদেশ নেমে আসে। তাবারী ব্যাখ্যা করেন, আল্লাহর আদেশ সপ্তম আসমান থেকে সপ্তম যমীনের মাঝখানে নেমে আসে। একই বিস্তারের কথা তিনি মুজাহিদ থেকেও আনেন: সপ্তম যমীন থেকে সপ্তম আসমান পর্যন্ত। কুরতুবী মুজাহিদের কথাটি আনেন এভাবে: সাতটি আসমান থেকে সাতটি যমীনে আদেশ নামে। সঙ্গে হাসানের কথাও জুড়ে দেন: প্রতি দুই আসমানের মাঝে একটি যমীন আর একটি আদেশ আছে। বাগাভী বলেন, আদেশ নামে ওহি নিয়ে, সপ্তম আসমান থেকে সবচেয়ে নিচের যমীন পর্যন্ত।"
          },
          {
            "en": "What is the amr here? Al-Qurtubi sets out the answers and shows how the answer changes the span of baynahunna. In the view of Muqatil and others the amr is revelation; then among them points to the space between this uppermost earth, the nearest, and the seventh heaven, the highest. Another view, which he calls the view of most scholars, takes it as decree and destiny, al-qada' wa al-qadar; then the span runs from the lowest earth, the farthest, up to the seventh heaven. He records both and does not settle between them.",
            "bn": "এখানে আমর বলতে কী বোঝানো হয়েছে? কুরতুবী উত্তরগুলো সাজিয়ে দেখান, উত্তর বদলালে বাইনাহুন্না বা মাঝখানের বিস্তারও বদলে যায়। মুকাতিল ও আরও কারও মতে আমর মানে ওহি। তাহলে মাঝখান বলতে বোঝায় আমাদের এই সবচেয়ে উপরের, সবচেয়ে কাছের যমীন থেকে সবচেয়ে উঁচু সপ্তম আসমান পর্যন্ত। আরেক মতকে তিনি অধিকাংশের মত বলেন। সে মতে আমর মানে কাযা ও কদর, অর্থাৎ ফয়সালা ও তাকদীর। তখন বিস্তারটা হয় সবচেয়ে নিচের, সবচেয়ে দূরের যমীন থেকে সপ্তম আসমান পর্যন্ত। তিনি দুটিই উল্লেখ করেন, কোনোটির পক্ষে রায় দেন না।"
          },
          {
            "en": "He lists further glosses. The command comes down with the life of some and the death of others, the wealth of some people and the poverty of others. Or it is the wonder of His management within them: He sends down rain, brings out plants, brings night and day, summer and winter, and creates animals of every kind and form, moving them from state to state. Ibn Kaysan, he notes, says this rests on the breadth of the language, as death is called the amr of Allah, and so are wind and cloud.",
            "bn": "কুরতুবী আরও কিছু ব্যাখ্যা উল্লেখ করেন। আদেশ নামে কারও জীবন আর কারও মৃত্যু নিয়ে, কোনো জাতির সচ্ছলতা আর কোনো জাতির অভাব নিয়ে। অথবা এর মানে এগুলোর ভেতরে তাঁর বিস্ময়কর ব্যবস্থাপনা। তিনি বৃষ্টি নামান, গাছপালা উদ্গত করেন, রাত-দিন আর গ্রীষ্ম-শীত আনেন। নানা জাত ও আকৃতির প্রাণী সৃষ্টি করেন, আর এক অবস্থা থেকে আরেক অবস্থায় নিয়ে যান। কুরতুবী জানান, ইবন কাইসানের মতে এ ব্যাখ্যা ভাষার প্রশস্ততার উপর দাঁড়িয়ে। মৃত্যুকেও আল্লাহর আমর বলা হয়, বাতাস আর মেঘকেও।"
          }
        ]
      },
      {
        "h": {
          "en": "Law and Decree in Tandem",
          "bn": "শরীয়ত আর তাকদীর পাশাপাশি"
        },
        "p": [
          {
            "en": "Some commentators hold the readings together. As-Sa'di says the amr Allah sent down is the laws and religious rulings He revealed to His messengers to remind and admonish His servants, and likewise the cosmic commands of decree by which He manages creation. The Muyassar says it briefly: what He revealed to His messengers and that by which He manages His creation. Qatada, reported by both at-Tabari and al-Baghawi, says that in every earth and every heaven of His there is a creation of His, a command of His and a decree of His.",
            "bn": "কোনো কোনো তাফসীরকার ব্যাখ্যাগুলোকে একসঙ্গে ধরেন। সা'দী বলেন, আল্লাহ আমর নাজিল করেছেন। তা হলো সেই শরীয়ত ও দীনি বিধান, যা তিনি রাসূলদের কাছে ওহি করেছেন বান্দাদের মনে করিয়ে দিতে ও নসীহত করতে। সেই সঙ্গে আছে তাকদীরের সেই সৃষ্টিগত আদেশ, যা দিয়ে তিনি সৃষ্টিজগৎ পরিচালনা করেন। মুয়াসসার সংক্ষেপে একই কথা বলে: তিনি নাজিল করেছেন রাসূলদের কাছে পাঠানো ওহি, আর যা দিয়ে তিনি সৃষ্টিকে পরিচালনা করেন। তাবারী ও বাগাভী দুজনেই কাতাদা থেকে আনেন: তাঁর প্রতিটি যমীন আর প্রতিটি আসমানে আছে তাঁর এক সৃষ্টি, তাঁর এক আদেশ আর তাঁর এক ফয়সালা।"
          },
          {
            "en": "Ma'arif al-Qur'an gives the pairing names. Tashri'i commands are the laws prescribed for those obliged to keep them, brought by angels to the prophets and passed on to humans and jinn. Takwini commands are the decrees by which the universe is brought into being, grows, is depleted and replenished, with life and death among them, and these cover the whole creation. So even if some creature lived between two earths without being bound by the Shari'ah, it says, the verse would still apply.",
            "bn": "মাআরিফুল কুরআন এই জোড়ার দুটি নাম দেয়। তাশরীয়ী আদেশ হলো সেই বিধান, যা পালন করা যাদের উপর ফরজ তাদের জন্য নির্ধারিত। ফেরেশতারা তা নবীদের কাছে আনেন, আর নবীরা মানুষ ও জিনের কাছে পৌঁছে দেন। তাকবীনী আদেশ হলো সেই ফয়সালা, যা দিয়ে মহাবিশ্ব অস্তিত্বে আসে, বেড়ে ওঠে, ক্ষয় হয় আর আবার পূর্ণ হয়। জীবন ও মৃত্যুও এরই অংশ, আর তা গোটা সৃষ্টিকে ঘিরে আছে। তাই মাআরিফুল কুরআন বলে, দুই যমীনের মাঝে যদি এমন কোনো প্রাণী থেকেও থাকে যার উপর শরীয়তের দায় নেই, আয়াতের কথা তার বেলায়ও খাটবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Verse Says Know",
          "bn": "কেন বলা হলো: যেন জানো"
        },
        "p": [
          {
            "en": "Li-ta'lamu anna Allaha 'ala kulli shay'in qadir: so that you may know that Allah has power over all things. At-Tabari ties this to the descent: His decree and command come down between them so that people may know the full extent of His power and dominion, and that nothing He wills is beyond Him. Al-Qurtubi argues from the greater to the lesser: whoever made this immense dominion is all the more able over the creation between them, and over pardon and retribution, though all of it is equal within His power.",
            "bn": "লিতা‘লামূ আন্নাল্লাহা ‘আলা কুল্লি শাইয়িন কাদীর: যাতে তোমরা জানো, আল্লাহ সব কিছুর উপর ক্ষমতাবান। তাবারী এই উদ্দেশ্যবাচক অংশকে আদেশ নামার সঙ্গে জুড়ে দেন। তাঁর ব্যাখ্যায়, আল্লাহর ফয়সালা ও আদেশ এগুলোর মাঝে নামে, যাতে মানুষ তাঁর কুদরত আর রাজত্বের পুরো গভীরতা জানতে পারে, আর জানে যে তিনি যা ইচ্ছা করেন তা তাঁর সাধ্যের বাইরে নয়। কুরতুবী বড় থেকে ছোটর দিকে যুক্তি টানেন। যিনি এত বিশাল রাজত্ব বানিয়েছেন, এগুলোর মাঝের সৃষ্টির উপর তাঁর ক্ষমতা আরও বেশি, ক্ষমা আর শাস্তির উপরও। যদিও তাঁর কুদরতের সামনে এর সবই সমান।"
          },
          {
            "en": "Wa anna Allaha qad ahata bi-kulli shay'in 'ilma: and that Allah has encompassed all things in knowledge. At-Tabari says not an atom's weight escapes Him in the earth or in the heavens. Then he draws out a warning: fear His punishment, you who go against your Lord's command, and He encompasses your deeds, counting them against you to repay you on the day every soul is repaid for what it earned. Al-Qurtubi notes the grammar: 'ilman is a confirming verbal noun, because ahata here carries the meaning of knew.",
            "bn": "ওয়া আন্নাল্লাহা কাদ আহাতা বিকুল্লি শাইয়িন ‘ইলমা: আর আল্লাহ জ্ঞানে সব কিছুকে ঘিরে রেখেছেন। তাবারী বলেন, যমীন বা আসমানে অণু পরিমাণ কিছুও তাঁর অগোচরে থাকে না, তারপর তিনি এ থেকে সতর্কবাণী বের করেন। যারা রবের আদেশের বিরোধিতা করো, তাঁর শাস্তিকে ভয় করো। তোমাদের আমলও তিনি ঘিরে রেখেছেন, সেগুলো গুনে রাখছেন, যাতে সেদিন প্রতিদান দেন, যেদিন প্রত্যেকে তার উপার্জনের প্রতিদান পাবে। কুরতুবী ব্যাকরণের দিকটি দেখান: ‘ইলমান শব্দটি জোর দেওয়ার জন্য মাসদার, কারণ এখানে আহাতা মানে জেনেছেন।"
          },
          {
            "en": "As-Sa'di carries the purpose further. All of it, the creation and the command, is so that the servants know Him and know that His power and His knowledge take in everything. When they know Him by His holy attributes and His beautiful names, they worship Him, love Him and fulfil His right. That, he says, is the intended goal of creation and command: knowing Allah and worshipping Him. Those of His righteous servants granted success took it up; the wrongdoers turned away from it.",
            "bn": "সা'দী উদ্দেশ্যটিকে আরও এক ধাপ এগিয়ে নেন। সৃষ্টি আর আদেশ, সবই এজন্য যে বান্দারা তাঁকে চিনবে, আর জানবে যে তাঁর কুদরত ও তাঁর জ্ঞান সব কিছুকে ঘিরে আছে। যখন তারা তাঁর পবিত্র গুণাবলি আর সুন্দর নামগুলোর মাধ্যমে তাঁকে চেনে, তখন তাঁর ইবাদত করে, তাঁকে ভালোবাসে আর তাঁর হক আদায় করে। সা'দীর ভাষায়, সৃষ্টি ও আদেশের আসল লক্ষ্য এটাই: আল্লাহকে চেনা আর তাঁর ইবাদত করা। তাঁর নেক বান্দাদের মধ্যে যারা তাওফীক পেয়েছে, তারা তা পালন করেছে। আর জালিমরা মুখ ফিরিয়ে নিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Back Inside the House",
          "bn": "আবার সেই ঘরের ভেতরে"
        },
        "p": [
          {
            "en": "The verse does not hand the reader a map of the earths, and the commentary keeps its gathered detail beside Ibn Abbas's reserve. What the verse hands over is something to know. The husband deciding where a divorced wife may live, the father settling a nursing wage, the person tempted to cut corners on a waiting period or on a hand-span of land: all act before a power nothing escapes and a knowledge that takes everything in. The promise of 65:2 and 65:3, a way out and provision from where one does not reckon, comes from this same Lord.",
            "bn": "আয়াতটি পাঠকের হাতে যমীনগুলোর কোনো মানচিত্র তুলে দেয় না। তাফসীরও তার সংগৃহীত খুঁটিনাটির পাশেই রেখে দেয় ইবন আব্বাসের সংযম। আয়াত যা তুলে দেয়, তা হলো জানার একটা বিষয়। তালাকপ্রাপ্তা স্ত্রী কোথায় থাকবে তা ঠিক করছেন যে স্বামী, দুধ খাওয়ানোর পারিশ্রমিক মেটাচ্ছেন যে বাবা, ইদ্দত বা এক বিঘত জমির বেলায় ফাঁকি দিতে প্রলুব্ধ যে মানুষ, সবাই এমন এক কুদরতের সামনে, যার হাত থেকে কিছুই ফসকায় না, আর এমন জ্ঞানের সামনে, যা সব কিছু ঘিরে আছে। ৬৫:২ ও ৬৫:৩ আয়াতের প্রতিশ্রুতি, বেরোনোর পথ আর অভাবনীয় উৎস থেকে রিযক, আসে এই একই রবের কাছ থেকে।"
          }
        ]
      }
    ]
  }
});
